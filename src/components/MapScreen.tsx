import React from 'react';
import { Award, CheckCircle2, Lock, Play, Trash2, TreePine } from 'lucide-react';
import { STAGES } from '../data/gameData';
import { AvatarType, StageId } from '../types/game';
import { playClick } from '../utils/audio';
import { ExplorerAvatar, StageBadgeSvg } from './Avatars';

interface MapScreenProps {
  playerName: string;
  avatar: AvatarType;
  completedStages: StageId[];
  greenIndex: number;
  trashCleaned: number;
  isBilingual: boolean;
  soundEnabled: boolean;
  onSelectStage: (stageId: StageId) => void;
  onGoCertificate: () => void;
}

export const MapScreen: React.FC<MapScreenProps> = ({
  playerName,
  avatar,
  completedStages,
  greenIndex,
  trashCleaned,
  isBilingual,
  soundEnabled,
  onSelectStage,
  onGoCertificate,
}) => {
  const allCompleted = completedStages.length === STAGES.length;
  const activeStageIndex = Math.min(completedStages.length, STAGES.length - 1);

  const isStageUnlocked = (idx: number) => {
    if (idx === 0) return true;
    return completedStages.includes(STAGES[idx - 1].id) || completedStages.includes(STAGES[idx].id);
  };

  // Coordinates on SVG map (viewBox 0 0 900 420)
  const nodes: Array<{ id: StageId; x: number; y: number; labelY: number }> = [
    { id: 'halong', x: 165, y: 285, labelY: 350 },
    { id: 'coto', x: 400, y: 315, labelY: 380 },
    { id: 'binhlieu', x: 695, y: 125, labelY: 192 },
    { id: 'yentu', x: 325, y: 115, labelY: 182 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Explorer Summary Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-emerald-200 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <ExplorerAvatar type={avatar} className="w-16 h-16 shrink-0" />
          <div>
            <p className="text-xs font-bold text-teal-700">Du khách nhí</p>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-emerald-950">{playerName}</h2>
            {isBilingual && (
              <p className="text-xs font-semibold text-slate-600">Quang Ninh Adventure Map</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2.5 bg-emerald-50 px-4 py-2.5 rounded-2xl border border-emerald-200">
            <TreePine className="w-5 h-5 text-emerald-600" />
            <div>
              <div className="text-xs font-bold text-emerald-800">Chỉ số Xanh</div>
              <div className="font-extrabold text-lg text-emerald-950 tabular-nums">{greenIndex}%</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-sky-50 px-4 py-2.5 rounded-2xl border border-sky-200">
            <Trash2 className="w-5 h-5 text-sky-600" />
            <div>
              <div className="text-xs font-bold text-sky-800">Rác đã dọn</div>
              <div className="font-extrabold text-lg text-sky-950 tabular-nums">{trashCleaned} món</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-amber-50 px-4 py-2.5 rounded-2xl border border-amber-200">
            <Award className="w-5 h-5 text-amber-600" />
            <div>
              <div className="text-xs font-bold text-amber-800">Huy hiệu</div>
              <div className="font-extrabold text-lg text-amber-950 tabular-nums">
                {completedStages.length}/4
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All Completed Banner */}
      {allCompleted && (
        <div className="bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400 rounded-3xl p-5 sm:p-6 mb-6 shadow-md border-2 border-amber-500 flex flex-col sm:flex-row items-center justify-between gap-4 animate-pop-in">
          <div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-emerald-950">
              Chúc mừng {playerName} đã hoàn thành cả 4 điểm đến Quảng Ninh!
            </h3>
            {isBilingual && (
              <p className="text-sm font-bold text-emerald-900">
                Congratulations! You completed all 4 green destinations in Quang Ninh!
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onGoCertificate();
            }}
            className="px-6 py-3.5 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white font-display font-bold text-lg shadow-md flex items-center gap-2.5 transition-transform hover:scale-103 active:scale-95 cursor-pointer shrink-0 whitespace-nowrap"
          >
            <Award className="w-6 h-6 text-amber-300" />
            <span>Nhận Thẻ Đại Sứ Xanh</span>
          </button>
        </div>
      )}

      {/* Main Map + Cards Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Stylized SVG Map of Quang Ninh */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-4 sm:p-5 border-2 border-sky-200 shadow-sm">
          <div className="flex items-center justify-between mb-3 px-1">
            <div>
              <h3 className="font-display font-bold text-xl text-emerald-950">
                Bản đồ Hành trình Xanh Quảng Ninh
              </h3>
              {isBilingual && (
                <p className="text-xs font-semibold text-teal-700">
                  Click a glowing destination to begin your eco-mission
                </p>
              )}
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border-2 border-sky-100 bg-sky-100">
            <svg viewBox="0 0 900 430" className="w-full h-auto block select-none" aria-label="Bản đồ hành trình Quảng Ninh">
              {/* Ocean background */}
              <defs>
                <linearGradient id="qnSea" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#BAE6FD" />
                  <stop offset="55%" stopColor="#7DD3FC" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
                <linearGradient id="qnLand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#BBF7D0" />
                  <stop offset="100%" stopColor="#86EFAC" />
                </linearGradient>
              </defs>
              <rect width="900" height="430" fill="url(#qnSea)" />

              {/* Decorative waves */}
              <path d="M40 370 Q70 360 100 370 T160 370" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.55" strokeLinecap="round" />
              <path d="M610 355 Q645 345 680 355 T750 355" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.55" strokeLinecap="round" />
              <path d="M740 280 Q775 270 810 280" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.55" strokeLinecap="round" />

              {/* Stylized Quang Ninh Mainland Shape */}
              <path
                d="M70 190 Q110 105 220 75 Q330 45 470 58 Q610 42 745 78 Q830 105 845 180 Q795 220 715 215 Q630 210 560 225 Q470 250 370 235 Q270 265 185 240 Q105 245 70 190 Z"
                fill="url(#qnLand)"
                stroke="#16A34A"
                strokeWidth="4"
                strokeLinejoin="round"
              />

              {/* Mountain silhouettes in mainland */}
              <path d="M235 120 L270 72 L305 120 Z" fill="#4ADE80" opacity="0.65" />
              <path d="M585 115 L635 60 L685 115 Z" fill="#4ADE80" opacity="0.65" />
              <path d="M645 120 L690 70 L735 120 Z" fill="#22C55E" opacity="0.55" />

              {/* Ha Long Bay limestone islets */}
              <path d="M120 278 L138 242 L156 278 Z" fill="#0F766E" />
              <path d="M190 292 L212 250 L232 292 Z" fill="#0D9488" />
              <path d="M245 272 L260 248 L275 272 Z" fill="#14B8A6" />

              {/* Co To Island */}
              <ellipse cx="400" cy="316" rx="46" ry="22" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
              <ellipse cx="395" cy="312" rx="28" ry="12" fill="#4ADE80" />

              {/* Dashed Journey Path: Ha Long -> Co To -> Binh Lieu -> Yen Tu */}
              <path
                d="M165 285 Q280 328 400 315 Q570 270 695 125 Q515 70 325 115"
                fill="none"
                stroke="#F97316"
                strokeWidth="5"
                strokeDasharray="12 10"
                strokeLinecap="round"
              />

              {/* Compass Rose */}
              <g transform="translate(825, 355)">
                <circle cx="0" cy="0" r="28" fill="#FFFFFF" opacity="0.88" stroke="#0284C7" strokeWidth="2.5" />
                <polygon points="0,-20 6,0 0,20 -6,0" fill="#EF4444" />
                <polygon points="-20,0 0,-6 20,0 0,6" fill="#0284C7" />
                <text x="0" y="-22" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F172A">B</text>
              </g>

              {/* 4 Destination Nodes */}
              {nodes.map((node, idx) => {
                const stage = STAGES[idx];
                const isDone = completedStages.includes(stage.id);
                const unlocked = isStageUnlocked(idx);
                const isCurrent = idx === activeStageIndex && !allCompleted;

                return (
                  <g
                    key={stage.id}
                    className={unlocked ? 'cursor-pointer' : 'cursor-not-allowed'}
                    onClick={() => {
                      if (!unlocked) return;
                      playClick(soundEnabled);
                      onSelectStage(stage.id);
                    }}
                  >
                    {/* Pulse ring on current stage */}
                    {isCurrent && (
                      <circle cx={node.x} cy={node.y} r="44" fill="#FBBF24" opacity="0.35">
                        <animate attributeName="r" values="36;48;36" dur="2s" repeatCount="indefinite" />
                      </circle>
                    )}

                    {/* Node circle */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="34"
                      fill={isDone ? '#DCFCE7' : unlocked ? '#FFFFFF' : '#E2E8F0'}
                      stroke={isDone ? '#16A34A' : unlocked ? '#F59E0B' : '#94A3B8'}
                      strokeWidth="4.5"
                    />

                    {/* Embedded mini badge */}
                    <g transform={`translate(${node.x - 24}, ${node.y - 24})`}>
                      <svg viewBox="0 0 90 90" width="48" height="48">
                        <circle cx="45" cy="45" r="36" fill={unlocked ? '#ECFDF5' : '#F1F5F9'} />
                        {stage.id === 'halong' && (
                          <path d="M20 60 L34 30 L46 50 L58 24 L72 60 Z" fill={unlocked ? '#0D9488' : '#94A3B8'} />
                        )}
                        {stage.id === 'coto' && (
                          <>
                            <ellipse cx="45" cy="47" rx="18" ry="13" fill={unlocked ? '#059669' : '#94A3B8'} />
                            <circle cx="65" cy="47" r="7" fill={unlocked ? '#34D399' : '#CBD5E1'} />
                          </>
                        )}
                        {stage.id === 'binhlieu' && (
                          <path d="M18 62 Q38 26 52 48 Q64 32 74 62 Z" fill={unlocked ? '#65A30D' : '#94A3B8'} />
                        )}
                        {stage.id === 'yentu' && (
                          <>
                            <line x1="34" y1="22" x2="34" y2="66" stroke={unlocked ? '#16A34A' : '#94A3B8'} strokeWidth="6" strokeLinecap="round" />
                            <line x1="50" y1="18" x2="50" y2="66" stroke={unlocked ? '#22C55E' : '#94A3B8'} strokeWidth="6" strokeLinecap="round" />
                          </>
                        )}
                      </svg>
                    </g>

                    {/* Order number badge */}
                    <circle
                      cx={node.x - 24}
                      cy={node.y - 24}
                      r="13"
                      fill={isDone ? '#16A34A' : unlocked ? '#F97316' : '#64748B'}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <text
                      x={node.x - 24}
                      y={node.y - 19}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="900"
                      fill="#FFFFFF"
                    >
                      {isDone ? '✓' : idx + 1}
                    </text>

                    {/* Label pill box */}
                    <rect
                      x={node.x - 78}
                      y={node.labelY - 22}
                      width="156"
                      height="32"
                      rx="10"
                      fill="#FFFFFF"
                      stroke={isDone ? '#16A34A' : unlocked ? '#0284C7' : '#94A3B8'}
                      strokeWidth="2.5"
                    />
                    <text
                      x={node.x}
                      y={node.labelY - 1}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="800"
                      fill="#0F292E"
                    >
                      {stage.id === 'binhlieu' ? 'Bình Liêu' : stage.titleVi}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right List: 4 Stage Cards */}
        <div className="lg:col-span-5 space-y-3.5">
          {STAGES.map((stage, idx) => {
            const isDone = completedStages.includes(stage.id);
            const unlocked = isStageUnlocked(idx);
            const isCurrent = idx === activeStageIndex && !allCompleted;

            return (
              <div
                key={stage.id}
                className={`rounded-3xl p-4 border-2 transition-all flex items-center gap-4 ${
                  isDone
                    ? 'bg-emerald-50/90 border-emerald-400 shadow-sm'
                    : isCurrent
                    ? 'bg-amber-50 border-amber-400 shadow-md'
                    : unlocked
                    ? 'bg-white border-sky-200 shadow-sm'
                    : 'bg-slate-100 border-slate-200 opacity-80'
                }`}
              >
                <StageBadgeSvg stageId={stage.id} earned={isDone || unlocked} className="w-16 h-16 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-teal-800">
                    <span>Chặng {stage.order}</span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        · <CheckCircle2 className="w-3.5 h-3.5" /> Đã hoàn thành
                      </span>
                    )}
                  </div>
                  <h4 className="font-display font-bold text-lg text-emerald-950 leading-snug">
                    {stage.titleVi}
                  </h4>
                  {isBilingual && (
                    <p className="text-xs font-bold text-teal-700">{stage.titleEn}</p>
                  )}
                  <p className="text-xs sm:text-sm text-slate-700 font-semibold mt-0.5 line-clamp-2">
                    {stage.shortDescVi}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!unlocked}
                  onClick={() => {
                    playClick(soundEnabled);
                    onSelectStage(stage.id);
                  }}
                  className={`px-4 py-3 rounded-2xl font-display font-bold text-sm flex items-center gap-1.5 shrink-0 transition-transform ${
                    unlocked
                      ? isDone
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer active:scale-95'
                        : 'bg-amber-500 hover:bg-amber-600 text-amber-950 cursor-pointer active:scale-95 shadow-sm'
                      : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {unlocked ? (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>{isDone ? 'Chơi lại' : 'Khám phá'}</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Khóa</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
