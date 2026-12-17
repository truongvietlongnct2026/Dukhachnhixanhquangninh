import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import { BACKPACK_ITEMS } from '../data/gameData';
import { AvatarType, BackpackItem } from '../types/game';
import { playClick, playError, playSuccess, speakDialogue } from '../utils/audio';
import { BackpackItemSvg, ExplorerAvatar, MascotGuide } from './Avatars';

interface BackpackScreenProps {
  playerName: string;
  avatar: AvatarType;
  packedIds: string[];
  greenIndex: number;
  isBilingual: boolean;
  soundEnabled: boolean;
  onChangeName: (name: string) => void;
  onChangeAvatar: (avatar: AvatarType) => void;
  onPackEcoItem: (itemId: string) => void;
  onStartJourney: () => void;
}

export const BackpackScreen: React.FC<BackpackScreenProps> = ({
  playerName,
  avatar,
  packedIds,
  greenIndex,
  isBilingual,
  soundEnabled,
  onChangeName,
  onChangeAvatar,
  onPackEcoItem,
  onStartJourney,
}) => {
  const [feedback, setFeedback] = useState<{
    isGood: boolean;
    vi: string;
    en: string;
  } | null>(null);
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [nameError, setNameError] = useState(false);

  const isBackpackReady = packedIds.length === 3;

  const handleSelectItem = (item: BackpackItem) => {
    if (packedIds.includes(item.id)) return;

    if (item.isEco) {
      playSuccess(soundEnabled);
      onPackEcoItem(item.id);
      setFeedback({
        isGood: true,
        vi: item.tipVi,
        en: item.tipEn,
      });
      speakDialogue(item.tipVi, item.tipEn, isBilingual, soundEnabled);
    } else {
      playError(soundEnabled);
      setShakingId(item.id);
      setTimeout(() => setShakingId(null), 450);
      setFeedback({
        isGood: false,
        vi: item.tipVi,
        en: item.tipEn,
      });
      speakDialogue(item.tipVi, item.tipEn, isBilingual, soundEnabled);
    }
  };

  const handleContinue = () => {
    if (!playerName.trim()) {
      setNameError(true);
      playError(soundEnabled);
      return;
    }
    playClick(soundEnabled);
    onStartJourney();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg mb-6 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-emerald-100 font-bold text-sm sm:text-base mb-1">
              Hành trình khám phá di sản xanh · Lớp 4 & Lớp 5
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-4xl leading-snug text-balance">
              Chào mừng Du khách Nhí đến với Quảng Ninh!
            </h2>
            {isBilingual && (
              <p className="text-sky-100 font-semibold text-base sm:text-lg mt-1">
                Welcome Junior Green Tourist to Quang Ninh!
              </p>
            )}
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl px-5 py-3.5 border border-white/25 shrink-0">
            <div className="text-xs font-bold text-emerald-100">Chỉ số Xanh khởi đầu</div>
            <div className="text-3xl font-extrabold tabular-nums mt-0.5">{greenIndex}%</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Name + Avatar + Backpack visualization */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border-2 border-emerald-200 shadow-sm space-y-6">
          <div>
            <label htmlFor="player-name" className="block font-display font-bold text-lg text-emerald-950 mb-2">
              1. Nhập tên Du khách nhí của em
            </label>
            {isBilingual && (
              <p className="text-xs font-semibold text-teal-700 mb-2">Enter your explorer name</p>
            )}
            <input
              id="player-name"
              type="text"
              maxLength={28}
              value={playerName}
              onChange={(e) => {
                setNameError(false);
                onChangeName(e.target.value);
              }}
              placeholder="Ví dụ: Minh Anh, Gia Bảo..."
              className={`w-full px-4 py-3.5 rounded-2xl text-lg font-bold bg-emerald-50/60 border-2 outline-none transition-colors ${
                nameError
                  ? 'border-rose-500 bg-rose-50 text-rose-900'
                  : 'border-emerald-200 focus:border-emerald-500 text-emerald-950'
              }`}
            />
            {nameError && (
              <p className="text-rose-600 text-sm font-bold mt-1.5">
                Em hãy nhập tên trước khi lên đường nhé!
              </p>
            )}
          </div>

          <div>
            <p className="font-display font-bold text-lg text-emerald-950 mb-2">
              2. Chọn nhân vật đồng hành
            </p>
            {isBilingual && (
              <p className="text-xs font-semibold text-teal-700 mb-2">Choose your explorer character</p>
            )}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  onChangeAvatar('boy');
                }}
                className={`flex flex-col items-center p-3.5 rounded-2xl border-3 transition-transform hover:-translate-y-0.5 cursor-pointer ${
                  avatar === 'boy'
                    ? 'bg-sky-50 border-sky-500 shadow-md'
                    : 'bg-slate-50 border-slate-200 hover:border-sky-300'
                }`}
              >
                <ExplorerAvatar type="boy" className="w-20 h-20" />
                <span className="font-bold text-slate-900 mt-2">Bé trai năng động</span>
                {isBilingual && <span className="text-xs text-slate-600">Active Boy</span>}
              </button>

              <button
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  onChangeAvatar('girl');
                }}
                className={`flex flex-col items-center p-3.5 rounded-2xl border-3 transition-transform hover:-translate-y-0.5 cursor-pointer ${
                  avatar === 'girl'
                    ? 'bg-amber-50 border-amber-500 shadow-md'
                    : 'bg-slate-50 border-slate-200 hover:border-amber-300'
                }`}
              >
                <ExplorerAvatar type="girl" className="w-20 h-20" />
                <span className="font-bold text-slate-900 mt-2">Bé gái năng động</span>
                {isBilingual && <span className="text-xs text-slate-600">Active Girl</span>}
              </button>
            </div>
          </div>

          {/* Illustrated Green Backpack */}
          <div className="bg-emerald-50 rounded-2xl p-4 border-2 border-emerald-200">
            <div className="flex items-center justify-between mb-3">
              <span className="font-display font-bold text-emerald-950">
                Ba lô Xanh của em ({packedIds.length}/3)
              </span>
              {isBackpackReady && (
                <span className="inline-flex items-center gap-1 text-emerald-700 font-extrabold text-sm">
                  <CheckCircle2 className="w-4 h-4" /> Đã sẵn sàng!
                </span>
              )}
            </div>

            <div className="flex items-center gap-4">
              {/* Cute SVG Backpack */}
              <svg viewBox="0 0 110 120" className="w-24 h-24 shrink-0" aria-hidden="true">
                <path d="M36 26 C36 12 74 12 74 26" fill="none" stroke="#065F46" strokeWidth="6" strokeLinecap="round" />
                <rect x="20" y="28" width="70" height="78" rx="20" fill="#10B981" stroke="#065F46" strokeWidth="4" />
                <path d="M22 46 Q55 60 88 46" fill="none" stroke="#047857" strokeWidth="4" />
                <rect x="30" y="64" width="50" height="30" rx="10" fill="#34D399" stroke="#065F46" strokeWidth="3" />
                <circle cx="55" cy="52" r="7" fill="#FBBF24" stroke="#92400E" strokeWidth="2.5" />
                <path d="M49 79 Q55 71 61 79 Q55 87 49 79 Z" fill="#ECFDF5" />
              </svg>

              {/* 3 Packed Slots */}
              <div className="grid grid-cols-3 gap-2 flex-1">
                {[0, 1, 2].map((slotIdx) => {
                  const itemId = packedIds[slotIdx];
                  const item = BACKPACK_ITEMS.find((i) => i.id === itemId);
                  return (
                    <div
                      key={slotIdx}
                      className={`h-20 rounded-xl border-2 flex flex-col items-center justify-center p-1.5 text-center transition-all ${
                        item
                          ? 'bg-white border-emerald-500 shadow-sm animate-pop-in'
                          : 'bg-emerald-100/50 border-dashed border-emerald-300'
                      }`}
                    >
                      {item ? (
                        <>
                          <BackpackItemSvg id={item.id} className="w-10 h-10" />
                          <span className="text-[11px] font-bold text-emerald-950 leading-tight line-clamp-2">
                            {item.nameVi}
                          </span>
                        </>
                      ) : (
                        <span className="text-xs font-bold text-emerald-600/70">Ô {slotIdx + 1}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Mini-game "Xếp Ba lô Xanh" */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border-2 border-emerald-200 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-emerald-950">
                3. Thử thách khởi động: Xếp Ba lô Xanh
              </h3>
              <p className="text-slate-700 font-semibold mt-1">
                Hãy chọn đúng <span className="text-emerald-700 font-extrabold">3 món đồ thân thiện môi trường</span> bỏ vào ba lô nhé!
              </p>
              {isBilingual && (
                <p className="text-sm font-semibold text-teal-700 mt-0.5">
                  Pick 3 eco-friendly items to pack into your green backpack!
                </p>
              )}
            </div>
          </div>

          {/* 6 Items Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 mb-5">
            {BACKPACK_ITEMS.map((item) => {
              const isPacked = packedIds.includes(item.id);
              const isShaking = shakingId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isPacked}
                  onClick={() => handleSelectItem(item)}
                  className={`group relative flex flex-col items-center justify-center p-4 rounded-2xl border-3 transition-all cursor-pointer min-h-[146px] ${
                    isPacked
                      ? 'bg-emerald-50 border-emerald-500 opacity-75 cursor-default'
                      : isShaking
                      ? 'bg-rose-50 border-rose-500 -translate-x-1'
                      : 'bg-sky-50/50 border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/60 hover:-translate-y-1 active:scale-95 shadow-sm'
                  }`}
                >
                  <BackpackItemSvg id={item.id} className="w-16 h-16 transition-transform group-hover:scale-105" />
                  <span className="font-bold text-sm sm:text-base text-slate-900 mt-2 text-center leading-snug">
                    {item.nameVi}
                  </span>
                  {isBilingual && (
                    <span className="text-xs font-semibold text-teal-700 text-center mt-0.5">
                      {item.nameEn}
                    </span>
                  )}
                  {isPacked && (
                    <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" /> Đã xếp
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Mascot Tip Box */}
          {feedback && (
            <div
              className={`rounded-2xl p-4 mb-5 border-2 flex items-center gap-4 animate-pop-in ${
                feedback.isGood
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-amber-50 border-amber-300 text-amber-950'
              }`}
            >
              <MascotGuide
                mascot="turtle"
                mood={feedback.isGood ? 'happy' : 'worried'}
                className="w-16 h-16 shrink-0"
              />
              <div className="flex-1">
                <div className="flex items-center gap-1.5 font-extrabold text-sm mb-0.5">
                  {feedback.isGood ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Tuyệt vời! (+5% Chỉ số Xanh)
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-600" /> Chú Rùa Xanh nhắc nhỏ:
                    </>
                  )}
                </div>
                <p className="font-bold text-sm sm:text-base leading-snug">{feedback.vi}</p>
                {isBilingual && (
                  <p className="text-xs sm:text-sm font-semibold opacity-85 mt-0.5">{feedback.en}</p>
                )}
              </div>
            </div>
          )}

          {/* Start Journey CTA */}
          <button
            type="button"
            disabled={!isBackpackReady}
            onClick={handleContinue}
            className={`w-full py-4 px-6 rounded-2xl font-display font-bold text-lg sm:text-xl flex items-center justify-center gap-3 transition-all ${
              isBackpackReady
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg hover:-translate-y-0.5 active:scale-98 cursor-pointer'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            <Sparkles className="w-6 h-6" />
            <span>
              {isBackpackReady
                ? 'Bắt đầu hành trình khám phá Quảng Ninh!'
                : `Hãy chọn đủ 3 món đồ xanh (${packedIds.length}/3)`}
            </span>
            <ArrowRight className="w-6 h-6" />
          </button>
          {isBilingual && isBackpackReady && (
            <p className="text-center text-xs font-bold text-teal-700 mt-1.5">
              Start your Quang Ninh Green Journey!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
