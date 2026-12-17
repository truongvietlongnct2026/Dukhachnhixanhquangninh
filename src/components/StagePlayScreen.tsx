import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Leaf,
  RefreshCw,
  Trash2,
  Volume2,
} from 'lucide-react';
import { STAGE_MAP, STAGES } from '../data/gameData';
import { CustomBackgrounds, ScenarioChoice, StageId } from '../types/game';
import {
  playApplause,
  playClick,
  playError,
  playSuccess,
  speakDialogue,
  stopSpeaking,
} from '../utils/audio';
import { MascotGuide, StageBadgeSvg } from './Avatars';
import { StageMiniGame } from './MiniGames';
import { StageScene } from './StageScene';

interface StagePlayScreenProps {
  stageId: StageId;
  greenIndex: number;
  trashLevel: number;
  customBackgrounds: CustomBackgrounds;
  isBilingual: boolean;
  soundEnabled: boolean;
  onUpdateMeters: (deltaGreen: number, deltaTrash: number, deltaCleaned?: number) => void;
  onCompleteStage: (stageId: StageId) => void;
  onGoMap: () => void;
  onGoNextStage: (nextId: StageId) => void;
  onGoCertificate: () => void;
  allStagesDoneAfterThis: boolean;
}

type StagePhase = 'SCENARIO_1' | 'SCENARIO_2' | 'MINI_GAME' | 'STAGE_COMPLETE';

export const StagePlayScreen: React.FC<StagePlayScreenProps> = ({
  stageId,
  greenIndex,
  trashLevel,
  customBackgrounds,
  isBilingual,
  soundEnabled,
  onUpdateMeters,
  onCompleteStage,
  onGoMap,
  onGoNextStage,
  onGoCertificate,
  allStagesDoneAfterThis,
}) => {
  const stage = STAGE_MAP[stageId];
  const [phase, setPhase] = useState<StagePhase>('SCENARIO_1');
  const [ecosystemMood, setEcosystemMood] = useState<'healthy' | 'polluted'>('healthy');
  const [selectedChoice, setSelectedChoice] = useState<ScenarioChoice | null>(null);
  const [hasCorrectedError, setHasCorrectedError] = useState(false);

  // Reset state whenever stageId changes
  useEffect(() => {
    setPhase('SCENARIO_1');
    setEcosystemMood('healthy');
    setSelectedChoice(null);
    setHasCorrectedError(false);
    stopSpeaking();
  }, [stageId]);

  const currentScenario =
    phase === 'SCENARIO_1'
      ? stage.scenarios[0]
      : phase === 'SCENARIO_2'
      ? stage.scenarios[1]
      : null;

  const handleChoose = (choice: ScenarioChoice) => {
    if (selectedChoice) return;
    setSelectedChoice(choice);

    if (choice.isGreen) {
      playSuccess(soundEnabled);
      setEcosystemMood('healthy');
      onUpdateMeters(hasCorrectedError ? 6 : 8, -10, 0);
      speakDialogue(choice.feedbackVi, choice.feedbackEn, isBilingual, soundEnabled);
    } else {
      playError(soundEnabled);
      setEcosystemMood('polluted');
      onUpdateMeters(-8, 18, 0);
      speakDialogue(choice.feedbackVi, choice.feedbackEn, isBilingual, soundEnabled);
    }
  };

  const handleFixMistake = () => {
    playClick(soundEnabled);
    setEcosystemMood('healthy');
    onUpdateMeters(8, -18, 0);
    setSelectedChoice(null);
    setHasCorrectedError(true);
  };

  const handleNextScenario = () => {
    playClick(soundEnabled);
    stopSpeaking();
    setSelectedChoice(null);
    setHasCorrectedError(false);
    if (phase === 'SCENARIO_1') {
      setPhase('SCENARIO_2');
    } else if (phase === 'SCENARIO_2') {
      setPhase('MINI_GAME');
      speakDialogue(
        stage.miniGameInstructionVi,
        stage.miniGameInstructionEn,
        isBilingual,
        soundEnabled
      );
    }
  };

  const handleMiniGameComplete = (result: { cleanedCount: number; greenBonus: number }) => {
    onUpdateMeters(result.greenBonus, -18, result.cleanedCount);
    onCompleteStage(stageId);
    setEcosystemMood('healthy');
    setPhase('STAGE_COMPLETE');
    playApplause(soundEnabled);
    speakDialogue(
      `Chúc mừng em đã hoàn thành chặng ${stage.titleVi}!`,
      `Congratulations on completing ${stage.titleEn}!`,
      isBilingual,
      soundEnabled
    );
  };

  const nextStage = STAGES.find((s) => s.order === stage.order + 1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5 space-y-4">
      {/* TOP HUD: Stage info + 2 Smooth Progress Bars */}
      <div className="bg-white rounded-3xl p-4 border-2 border-emerald-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              stopSpeaking();
              onGoMap();
            }}
            className="w-11 h-11 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="Quay lại bản đồ"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="text-xs font-extrabold text-teal-700">
              Chặng {stage.order}/4 ·{' '}
              {phase === 'SCENARIO_1'
                ? 'Tình huống 1'
                : phase === 'SCENARIO_2'
                ? 'Tình huống 2'
                : phase === 'MINI_GAME'
                ? 'Thử thách nhanh'
                : 'Hoàn thành chặng'}
            </div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-emerald-950 leading-tight">
              {stage.titleVi}
              {isBilingual && (
                <span className="text-sm sm:text-base font-bold text-teal-700 ml-2">
                  ({stage.titleEn})
                </span>
              )}
            </h2>
          </div>
        </div>

        {/* Two Real-Time Animated Meters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 lg:w-[540px]">
          {/* Meter 1: Chỉ số Xanh (0-100%) */}
          <div className="bg-emerald-50 rounded-2xl px-4 py-2.5 border border-emerald-200">
            <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-emerald-950 mb-1.5">
              <span className="inline-flex items-center gap-1.5">
                <Leaf className="w-4 h-4 text-emerald-600" />
                Chỉ số Xanh
              </span>
              <span className="tabular-nums text-emerald-700">{greenIndex}%</span>
            </div>
            <div className="w-full h-3.5 bg-emerald-200/70 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500"
                style={{ width: `${greenIndex}%` }}
              />
            </div>
          </div>

          {/* Meter 2: Mức độ Rác thải */}
          <div className="bg-amber-50 rounded-2xl px-4 py-2.5 border border-amber-200">
            <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-amber-950 mb-1.5">
              <span className="inline-flex items-center gap-1.5">
                <Trash2 className="w-4 h-4 text-amber-700" />
                Mức độ Rác thải
              </span>
              <span className="tabular-nums text-amber-800">
                {trashLevel}% · {trashLevel <= 25 ? 'Sạch đẹp' : trashLevel <= 55 ? 'Cần dọn' : 'Ô nhiễm'}
              </span>
            </div>
            <div className="w-full h-3.5 bg-amber-200/70 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  trashLevel <= 25
                    ? 'bg-emerald-500'
                    : trashLevel <= 55
                    ? 'bg-amber-500'
                    : 'bg-rose-500'
                }`}
                style={{ width: `${trashLevel}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* MAIN TWO-ZONE STAGE: 60% Interactive SVG Scene + 40% Action/Choice Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* 60% Interactive SVG Scene (7 cols on 12-col grid ≈ 58-60%) */}
        <div className="lg:col-span-7 flex flex-col">
          <StageScene
            stageId={stageId}
            ecosystemMood={ecosystemMood}
            greenIndex={greenIndex}
            trashLevel={trashLevel}
            customBgUrl={customBackgrounds[stageId]}
          >
            {phase === 'MINI_GAME' && (
              <StageMiniGame
                stageId={stageId}
                durationSec={stage.miniGameDurationSec}
                isBilingual={isBilingual}
                soundEnabled={soundEnabled}
                onComplete={handleMiniGameComplete}
              />
            )}
          </StageScene>
        </div>

        {/* 40% Interactive Scenario & Guide Panel (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border-2 border-emerald-200 shadow-sm flex flex-col justify-between">
          {currentScenario && (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-extrabold text-teal-700">
                    Phần A · Tình huống thực tế {phase === 'SCENARIO_1' ? '1/2' : '2/2'}
                  </span>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-emerald-950 mt-1 leading-snug">
                    {currentScenario.promptVi}
                  </h3>
                  {isBilingual && (
                    <p className="text-sm font-semibold text-teal-700 mt-1 leading-snug line-clamp-2">
                      {currentScenario.promptEn}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    speakDialogue(
                      currentScenario.promptVi,
                      currentScenario.promptEn,
                      isBilingual,
                      true
                    )
                  }
                  className="w-11 h-11 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-800 flex items-center justify-center shrink-0 cursor-pointer transition-transform active:scale-95"
                  title="Đọc lời thoại"
                  aria-label="Đọc tình huống"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Choice Buttons */}
              <div className="space-y-3">
                {currentScenario.choices.map((choice) => {
                  const isPicked = selectedChoice?.id === choice.id;
                  const isDisabled = Boolean(selectedChoice);

                  return (
                    <button
                      key={choice.id}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => handleChoose(choice)}
                      className={`w-full text-left p-4 rounded-2xl border-3 transition-all ${
                        isPicked
                          ? choice.isGreen
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-950 shadow-sm'
                            : 'bg-rose-50 border-rose-500 text-rose-950 shadow-sm'
                          : isDisabled
                          ? 'bg-slate-50 border-slate-200 text-slate-400 opacity-60 cursor-default'
                          : 'bg-sky-50/50 hover:bg-emerald-50 border-slate-200 hover:border-emerald-400 text-slate-900 cursor-pointer hover:-translate-y-0.5 active:scale-98 shadow-xs'
                      }`}
                    >
                      <div className="font-bold text-base leading-snug">{choice.labelVi}</div>
                      {isBilingual && (
                        <div className="text-xs font-semibold text-teal-700 mt-1 line-clamp-2">
                          {choice.labelEn}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Mascot Guide Reaction */}
              {selectedChoice && (
                <div
                  className={`rounded-2xl p-4 border-2 animate-pop-in ${
                    selectedChoice.isGreen
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : 'bg-amber-50 border-rose-400 text-rose-950'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <MascotGuide
                      mascot={currentScenario.mascot}
                      mood={selectedChoice.isGreen ? 'happy' : 'worried'}
                      className="w-16 h-16 shrink-0"
                    />
                    <div className="flex-1">
                      <p className="font-bold text-sm sm:text-base leading-snug">
                        {selectedChoice.feedbackVi}
                      </p>
                      {isBilingual && (
                        <p className="text-xs font-semibold opacity-85 mt-1 leading-snug line-clamp-2">
                          {selectedChoice.feedbackEn}
                        </p>
                      )}
                    </div>
                  </div>

                  {selectedChoice.isGreen ? (
                    <button
                      type="button"
                      onClick={handleNextScenario}
                      className="mt-3.5 w-full py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-base flex items-center justify-center gap-2 shadow cursor-pointer transition-transform active:scale-95"
                    >
                      <span>{phase === 'SCENARIO_1' ? 'Sang tình huống tiếp theo' : 'Vào thử thách nhanh!'}</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleFixMistake}
                      className="mt-3.5 w-full py-3 px-5 rounded-xl bg-amber-500 hover:bg-amber-600 text-amber-950 font-display font-extrabold text-base flex items-center justify-center gap-2 shadow cursor-pointer transition-transform active:scale-95"
                    >
                      <RefreshCw className="w-5 h-5" />
                      <span>Sửa sai để cứu thiên nhiên</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Mini-Game Side Guide */}
          {phase === 'MINI_GAME' && (
            <div className="flex flex-col justify-between h-full space-y-4">
              <div>
                <span className="text-xs font-extrabold text-amber-700">
                  Phần B · Thử thách tương tác ({stage.miniGameDurationSec} giây)
                </span>
                <h3 className="font-display font-bold text-2xl text-emerald-950 mt-1">
                  {stage.miniGameTitleVi}
                </h3>
                {isBilingual && (
                  <p className="text-sm font-bold text-teal-700 mt-0.5">{stage.miniGameTitleEn}</p>
                )}
                <p className="text-base font-bold text-slate-700 mt-3 leading-relaxed">
                  {stage.miniGameInstructionVi}
                </p>
                {isBilingual && (
                  <p className="text-sm font-semibold text-teal-700 mt-1 leading-snug">
                    {stage.miniGameInstructionEn}
                  </p>
                )}
              </div>

              <div className="bg-emerald-50 rounded-2xl p-4 border-2 border-emerald-200 flex items-center gap-3.5">
                <MascotGuide mascot={stage.mascot} mood="happy" className="w-16 h-16 shrink-0" />
                <p className="text-sm font-bold text-emerald-900 leading-snug">
                  Hãy nhìn vào khung cảnh bên trái và chạm thật nhanh để giúp thiên nhiên Quảng Ninh nhé!
                </p>
              </div>
            </div>
          )}

          {/* Stage Complete Celebration */}
          {phase === 'STAGE_COMPLETE' && (
            <div className="flex flex-col items-center text-center justify-center h-full space-y-4 animate-pop-in">
              <StageBadgeSvg stageId={stageId} earned={true} className="w-24 h-24" />
              <div>
                <div className="inline-flex items-center gap-1.5 text-emerald-700 font-extrabold text-sm">
                  <CheckCircle2 className="w-5 h-5" /> Hoàn thành xuất sắc!
                </div>
                <h3 className="font-display font-bold text-2xl text-emerald-950 mt-1">
                  {stage.badgeTitleVi}
                </h3>
                {isBilingual && (
                  <p className="text-sm font-bold text-teal-700 mt-0.5">{stage.badgeTitleEn}</p>
                )}
              </div>

              <div className="w-full space-y-2.5 pt-2">
                {allStagesDoneAfterThis ? (
                  <button
                    type="button"
                    onClick={() => {
                      playClick(soundEnabled);
                      stopSpeaking();
                      onGoCertificate();
                    }}
                    className="w-full py-4 px-6 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-display font-extrabold text-lg shadow-md flex items-center justify-center gap-2.5 cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-95"
                  >
                    <Award className="w-6 h-6" />
                    <span>Vinh danh & Nhận Thẻ Đại Sứ!</span>
                  </button>
                ) : (
                  nextStage && (
                    <button
                      type="button"
                      onClick={() => {
                        playClick(soundEnabled);
                        stopSpeaking();
                        onGoNextStage(nextStage.id);
                      }}
                      className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-lg shadow-md flex items-center justify-center gap-2 cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-95"
                    >
                      <span>Đến chặng {nextStage.order}: {nextStage.titleVi}</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  )
                )}

                <button
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    stopSpeaking();
                    onGoMap();
                  }}
                  className="w-full py-3 px-5 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-900 font-bold text-base border-2 border-sky-200 cursor-pointer transition-colors"
                >
                  Quay về Bản đồ hành trình
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
