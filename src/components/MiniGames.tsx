import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Droplets, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { SORTING_ITEMS, SortingItemData } from '../data/gameData';
import { StageId } from '../types/game';
import { playClick, playError, playSuccess, playWater } from '../utils/audio';

interface MiniGameProps {
  stageId: StageId;
  durationSec: number;
  isBilingual: boolean;
  soundEnabled: boolean;
  onComplete: (result: { cleanedCount: number; greenBonus: number }) => void;
}

/* ==================== MINI GAME 1: HA LONG BAY SCOOP TRASH ==================== */
interface FloatingEntity {
  id: string;
  kind: 'foam' | 'bottle' | 'fish';
  x: number; // %
  y: number; // %
  speedX: number;
  removed: boolean;
}

const HaLongMiniGame: React.FC<MiniGameProps> = ({ durationSec, isBilingual, soundEnabled, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(durationSec);
  const [entities, setEntities] = useState<FloatingEntity[]>(() => [
    { id: 't1', kind: 'foam', x: 12, y: 60, speedX: 0.35, removed: false },
    { id: 't2', kind: 'bottle', x: 34, y: 74, speedX: -0.28, removed: false },
    { id: 't3', kind: 'foam', x: 56, y: 58, speedX: 0.32, removed: false },
    { id: 't4', kind: 'bottle', x: 78, y: 68, speedX: -0.35, removed: false },
    { id: 't5', kind: 'foam', x: 24, y: 83, speedX: 0.26, removed: false },
    { id: 't6', kind: 'bottle', x: 65, y: 82, speedX: -0.3, removed: false },
    { id: 't7', kind: 'foam', x: 86, y: 59, speedX: -0.25, removed: false },
    { id: 'f1', kind: 'fish', x: 20, y: 66, speedX: 0.45, removed: false },
    { id: 'f2', kind: 'fish', x: 52, y: 78, speedX: -0.42, removed: false },
    { id: 'f3', kind: 'fish', x: 74, y: 62, speedX: 0.4, removed: false },
  ]);
  const [cleaned, setCleaned] = useState(0);
  const [warningMsg, setWarningMsg] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;
    const moveTimer = window.setInterval(() => {
      setEntities((prev) =>
        prev.map((ent) => {
          if (ent.removed) return ent;
          let nx = ent.x + ent.speedX;
          let ns = ent.speedX;
          if (nx < 6) {
            nx = 6;
            ns = Math.abs(ns);
          } else if (nx > 92) {
            nx = 92;
            ns = -Math.abs(ns);
          }
          return { ...ent, x: nx, speedX: ns };
        })
      );
    }, 45);
    return () => window.clearInterval(moveTimer);
  }, [finished]);

  useEffect(() => {
    if (finished) return;
    if (timeLeft <= 0) {
      setFinished(true);
      return;
    }
    const t = window.setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [timeLeft, finished]);

  useEffect(() => {
    if (cleaned === 7 && !finished) {
      setFinished(true);
    }
  }, [cleaned, finished]);

  const handleTap = (ent: FloatingEntity) => {
    if (finished || ent.removed) return;
    if (ent.kind === 'fish') {
      playError(soundEnabled);
      setWarningMsg(
        isBilingual
          ? 'Đừng bấm nhầm chú cá nhé! (Do not tap the fish!)'
          : 'Đừng bấm nhầm chú cá nhé!'
      );
      window.setTimeout(() => setWarningMsg(null), 1300);
      return;
    }
    playWater(soundEnabled);
    setEntities((prev) => prev.map((e) => (e.id === ent.id ? { ...e, removed: true } : e)));
    setCleaned((c) => c + 1);
  };

  return (
    <div className="relative w-full h-full">
      {/* HUD inside mini-game */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
        <div className="bg-white/95 px-3.5 py-1.5 rounded-xl border-2 border-teal-300 shadow-sm font-extrabold text-sm text-teal-950 flex items-center gap-2">
          <Trash2 className="w-4 h-4 text-teal-600" />
          <span className="tabular-nums">Đã vớt: {cleaned}/7</span>
        </div>
        <div className="bg-white/95 px-3.5 py-1.5 rounded-xl border-2 border-amber-300 shadow-sm font-extrabold text-sm text-amber-950 flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-amber-600" />
          <span className="tabular-nums">{timeLeft}s</span>
        </div>
      </div>

      {warningMsg && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 bg-rose-600 text-white px-4 py-1.5 rounded-xl font-bold text-sm shadow-md animate-pop-in pointer-events-none whitespace-nowrap">
          {warningMsg}
        </div>
      )}

      {/* Interactive targets */}
      {!finished &&
        entities.map((ent) => {
          if (ent.removed) return null;
          return (
            <button
              key={ent.id}
              type="button"
              onClick={() => handleTap(ent)}
              style={{ left: `${ent.x}%`, top: `${ent.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-14 h-14 flex items-center justify-center rounded-full hover:scale-115 active:scale-90 transition-transform cursor-pointer focus:outline-none"
              aria-label={ent.kind === 'fish' ? 'Cá bơi' : 'Rác nổi'}
            >
              {ent.kind === 'foam' && (
                <svg viewBox="0 0 50 50" className="w-11 h-11 drop-shadow">
                  <polygon points="10,16 28,10 42,20 35,38 14,36" fill="#F8FAFC" stroke="#475569" strokeWidth="2.5" />
                  <circle cx="24" cy="24" r="3" fill="#CBD5E1" />
                </svg>
              )}
              {ent.kind === 'bottle' && (
                <svg viewBox="0 0 50 50" className="w-12 h-12 drop-shadow">
                  <g transform="rotate(-25 25 25)">
                    <rect x="20" y="6" width="10" height="5" rx="2" fill="#EF4444" />
                    <rect x="15" y="11" width="20" height="30" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.2" />
                    <rect x="15" y="21" width="20" height="9" fill="#38BDF8" />
                  </g>
                </svg>
              )}
              {ent.kind === 'fish' && (
                <svg
                  viewBox="0 0 54 36"
                  className="w-12 h-9 drop-shadow"
                  style={{ transform: ent.speedX < 0 ? 'scaleX(-1)' : 'none' }}
                >
                  <ellipse cx="28" cy="18" rx="16" ry="10" fill="#FB923C" stroke="#9A3412" strokeWidth="2" />
                  <polygon points="12,18 2,9 2,27" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
                  <circle cx="36" cy="15" r="2.2" fill="#0F172A" />
                </svg>
              )}
            </button>
          );
        })}

      {finished && (
        <MiniGameEndCard
          titleVi={cleaned === 7 ? 'Tuyệt vời! Vịnh Hạ Long sạch bóng!' : 'Hết giờ! Em đã dọn rất giỏi!'}
          subtitleVi={`Em đã vớt được ${cleaned}/7 mảnh rác trôi nổi.`}
          isBilingual={isBilingual}
          subtitleEn={`You scooped ${cleaned}/7 floating litter pieces.`}
          onConfirm={() => {
            playClick(soundEnabled);
            onComplete({ cleanedCount: cleaned, greenBonus: Math.max(8, cleaned * 3) });
          }}
        />
      )}
    </div>
  );
};

/* ==================== MINI GAME 2: CO TO BABY TURTLE PATH ==================== */
const CoToMiniGame: React.FC<MiniGameProps> = ({ durationSec, isBilingual, soundEnabled, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(durationSec);
  const [trashItems, setTrashItems] = useState([
    { id: 'c1', x: 28, y: 74, kind: 'bottle', cleared: false },
    { id: 'c2', x: 40, y: 79, kind: 'bag', cleared: false },
    { id: 'c3', x: 52, y: 72, kind: 'foam', cleared: false },
    { id: 'c4', x: 64, y: 78, kind: 'bottle', cleared: false },
    { id: 'c5', x: 75, y: 73, kind: 'bag', cleared: false },
    { id: 'c6', x: 85, y: 77, kind: 'foam', cleared: false },
  ]);
  const [finished, setFinished] = useState(false);

  const clearedCount = trashItems.filter((t) => t.cleared).length;
  const turtleX = 14 + (clearedCount / trashItems.length) * 74;

  useEffect(() => {
    if (finished) return;
    if (timeLeft <= 0) {
      setFinished(true);
      return;
    }
    const t = window.setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [timeLeft, finished]);

  useEffect(() => {
    if (clearedCount === trashItems.length && !finished) {
      playSuccess(soundEnabled);
      const t = window.setTimeout(() => setFinished(true), 600);
      return () => window.clearTimeout(t);
    }
  }, [clearedCount, trashItems.length, finished, soundEnabled]);

  const handleClear = (id: string) => {
    if (finished) return;
    playWater(soundEnabled);
    setTrashItems((prev) => prev.map((item) => (item.id === id ? { ...item, cleared: true } : item)));
  };

  return (
    <div className="relative w-full h-full">
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
        <div className="bg-white/95 px-3.5 py-1.5 rounded-xl border-2 border-sky-300 shadow-sm font-extrabold text-sm text-sky-950 flex items-center gap-2">
          <Trash2 className="w-4 h-4 text-sky-600" />
          <span className="tabular-nums">Đã dọn đường: {clearedCount}/6</span>
        </div>
        <div className="bg-white/95 px-3.5 py-1.5 rounded-xl border-2 border-amber-300 shadow-sm font-extrabold text-sm text-amber-950 flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-amber-600" />
          <span className="tabular-nums">{timeLeft}s</span>
        </div>
      </div>

      {/* Beach path lane */}
      <div
        className="absolute left-[10%] right-[8%] top-[68%] h-20 rounded-2xl border-2 border-dashed border-amber-500/70 bg-amber-100/45 pointer-events-none"
        aria-hidden="true"
      />

      {/* Ocean finish wave on right */}
      <div className="absolute right-[4%] top-[69%] bg-sky-500/90 text-white font-extrabold text-xs px-2.5 py-1.5 rounded-xl shadow pointer-events-none">
        Biển xanh →
      </div>

      {/* Crawling Baby Turtle */}
      <div
        style={{ left: `${turtleX}%`, top: '75%' }}
        className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 pointer-events-none"
      >
        <svg viewBox="0 0 70 50" className="w-16 h-12 drop-shadow-md">
          <ellipse cx="30" cy="25" rx="16" ry="12" fill="#10B981" stroke="#065F46" strokeWidth="2.5" />
          <circle cx="49" cy="25" r="7" fill="#6EE7B7" stroke="#065F46" strokeWidth="2" />
          <circle cx="51" cy="23" r="1.8" fill="#0F172A" />
          <ellipse cx="22" cy="12" rx="6" ry="4" fill="#34D399" />
          <ellipse cx="22" cy="38" rx="6" ry="4" fill="#34D399" />
        </svg>
      </div>

      {/* Trash Obstacles */}
      {!finished &&
        trashItems.map((item) => {
          if (item.cleared) return null;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleClear(item.id)}
              style={{ left: `${item.x}%`, top: `${item.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-14 h-14 flex items-center justify-center rounded-full bg-white/75 hover:bg-white border-2 border-rose-400 shadow hover:scale-110 active:scale-90 transition-transform cursor-pointer"
              aria-label="Dọn rác trên bãi cát"
            >
              {item.kind === 'bottle' && (
                <svg viewBox="0 0 40 40" className="w-9 h-9">
                  <rect x="14" y="6" width="12" height="28" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
                  <rect x="16" y="3" width="8" height="4" fill="#EF4444" />
                </svg>
              )}
              {item.kind === 'bag' && (
                <svg viewBox="0 0 40 40" className="w-9 h-9">
                  <path d="M10 14 L30 14 L33 34 L7 34 Z" fill="#FCE7F3" stroke="#DB2777" strokeWidth="2" />
                </svg>
              )}
              {item.kind === 'foam' && (
                <svg viewBox="0 0 40 40" className="w-9 h-9">
                  <polygon points="8,14 26,8 34,24 14,32" fill="#F8FAFC" stroke="#64748B" strokeWidth="2" />
                </svg>
              )}
            </button>
          );
        })}

      {finished && (
        <MiniGameEndCard
          titleVi={
            clearedCount === 6
              ? 'Hoan hô! Rùa con đã bò ra biển an toàn!'
              : 'Hết giờ! Cảm ơn em đã giúp rùa con!'
          }
          subtitleVi={`Em đã dọn ${clearedCount}/6 chướng ngại vật rác nhựa.`}
          isBilingual={isBilingual}
          subtitleEn={`You cleared ${clearedCount}/6 plastic obstacles on the beach.`}
          onConfirm={() => {
            playClick(soundEnabled);
            onComplete({ cleanedCount: clearedCount, greenBonus: Math.max(8, clearedCount * 3) });
          }}
        />
      )}
    </div>
  );
};

/* ==================== MINI GAME 3: BINH LIEU WASTE SORTING ==================== */
const BinhLieuMiniGame: React.FC<MiniGameProps> = ({ durationSec, isBilingual, soundEnabled, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(durationSec);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const items: SortingItemData[] = SORTING_ITEMS;
  const activeItem = items[currentIdx];

  useEffect(() => {
    if (finished) return;
    if (timeLeft <= 0) {
      setFinished(true);
      return;
    }
    const t = window.setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [timeLeft, finished]);

  const handleSort = (binCategory: 'organic' | 'recycle' | 'residual') => {
    if (finished || !activeItem) return;
    const isCorrect = activeItem.category === binCategory;
    if (isCorrect) {
      playSuccess(soundEnabled);
      setCorrectCount((c) => c + 1);
      setFeedback({ ok: true, text: 'Chính xác! +1' });
    } else {
      playError(soundEnabled);
      setFeedback({ ok: false, text: 'Chưa đúng thùng rồi!' });
    }

    if (currentIdx + 1 >= items.length) {
      window.setTimeout(() => setFinished(true), 450);
    } else {
      setCurrentIdx((idx) => idx + 1);
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 bg-slate-900/20 backdrop-blur-[2px]">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="bg-white/95 px-3.5 py-1.5 rounded-xl border-2 border-emerald-300 shadow-sm font-extrabold text-sm text-emerald-950">
          <span className="tabular-nums">Món {Math.min(currentIdx + 1, items.length)}/5 · Đúng: {correctCount}</span>
        </div>
        <div className="bg-white/95 px-3.5 py-1.5 rounded-xl border-2 border-amber-300 shadow-sm font-extrabold text-sm text-amber-950 flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-amber-600" />
          <span className="tabular-nums">{timeLeft}s</span>
        </div>
      </div>

      {/* Active Trash Item Card */}
      {!finished && activeItem && (
        <div className="flex flex-col items-center justify-center my-auto">
          <div className="bg-white rounded-3xl px-7 py-4 border-3 border-amber-400 shadow-lg text-center animate-pop-in">
            <div className="w-16 h-16 mx-auto flex items-center justify-center">
              <SortingItemSvg type={activeItem.emojiType} />
            </div>
            <div className="font-display font-bold text-xl text-slate-900 mt-1">{activeItem.nameVi}</div>
            {isBilingual && <div className="text-xs font-bold text-teal-700">{activeItem.nameEn}</div>}
          </div>
          {feedback && (
            <div
              className={`mt-2 px-3 py-1 rounded-xl text-xs font-extrabold text-white ${
                feedback.ok ? 'bg-emerald-600' : 'bg-rose-600'
              }`}
            >
              {feedback.text}
            </div>
          )}
        </div>
      )}

      {/* 3 Waste Bins */}
      {!finished && (
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
          <button
            type="button"
            onClick={() => handleSort('organic')}
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl p-3 border-3 border-emerald-200 shadow-md transition-transform hover:-translate-y-1 active:scale-95 cursor-pointer flex flex-col items-center"
          >
            <span className="font-display font-bold text-sm sm:text-base">Rác hữu cơ</span>
            <span className="text-[11px] text-emerald-100 font-semibold">Thức ăn thừa, vỏ quả</span>
          </button>

          <button
            type="button"
            onClick={() => handleSort('recycle')}
            className="bg-sky-600 hover:bg-sky-700 text-white rounded-2xl p-3 border-3 border-sky-200 shadow-md transition-transform hover:-translate-y-1 active:scale-95 cursor-pointer flex flex-col items-center"
          >
            <span className="font-display font-bold text-sm sm:text-base">Rác tái chế</span>
            <span className="text-[11px] text-sky-100 font-semibold">Chai nhựa, lon, giấy</span>
          </button>

          <button
            type="button"
            onClick={() => handleSort('residual')}
            className="bg-amber-600 hover:bg-amber-700 text-white rounded-2xl p-3 border-3 border-amber-200 shadow-md transition-transform hover:-translate-y-1 active:scale-95 cursor-pointer flex flex-col items-center"
          >
            <span className="font-display font-bold text-sm sm:text-base">Rác còn lại</span>
            <span className="text-[11px] text-amber-100 font-semibold">Túi nilon bẩn, xốp</span>
          </button>
        </div>
      )}

      {finished && (
        <MiniGameEndCard
          titleVi="Hoàn thành phân loại rác Bình Liêu!"
          subtitleVi={`Em phân loại đúng ${correctCount}/5 món rác.`}
          isBilingual={isBilingual}
          subtitleEn={`You sorted ${correctCount}/5 waste items correctly.`}
          onConfirm={() => {
            playClick(soundEnabled);
            onComplete({ cleanedCount: correctCount, greenBonus: Math.max(8, correctCount * 4) });
          }}
        />
      )}
    </div>
  );
};

const SortingItemSvg: React.FC<{ type: SortingItemData['emojiType'] }> = ({ type }) => {
  switch (type) {
    case 'banana':
      return (
        <svg viewBox="0 0 60 60" className="w-14 h-14">
          <path d="M14 40 Q30 48 48 22 Q40 16 32 14 Q28 30 14 40 Z" fill="#FACC15" stroke="#854D0E" strokeWidth="2.5" />
          <path d="M32 14 L36 9" stroke="#713F12" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'bottle':
      return (
        <svg viewBox="0 0 60 60" className="w-14 h-14">
          <rect x="24" y="6" width="12" height="6" rx="2" fill="#0284C7" />
          <rect x="19" y="12" width="22" height="40" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <rect x="19" y="25" width="22" height="12" fill="#38BDF8" />
        </svg>
      );
    case 'can':
      return (
        <svg viewBox="0 0 60 60" className="w-14 h-14">
          <rect x="17" y="12" width="26" height="38" rx="5" fill="#F97316" stroke="#9A3412" strokeWidth="2.5" />
          <ellipse cx="30" cy="12" rx="13" ry="3.5" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
          <path d="M22 30 L38 30" stroke="#FEF3C7" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'foam':
      return (
        <svg viewBox="0 0 60 60" className="w-14 h-14">
          <polygon points="10,20 34,12 50,28 42,46 14,42" fill="#F8FAFC" stroke="#64748B" strokeWidth="2.5" />
          <line x1="20" y1="26" x2="36" y2="34" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 60 60" className="w-14 h-14">
          <path d="M18 14 L42 14 L48 48 L12 48 Z" fill="#FCE7F3" stroke="#DB2777" strokeWidth="2.5" />
          <circle cx="28" cy="34" r="4" fill="#A16207" opacity="0.6" />
        </svg>
      );
  }
};

/* ==================== MINI GAME 4: YEN TU BAMBOO CARE ==================== */
interface BambooTask {
  id: string;
  kind: 'bamboo' | 'litter';
  x: number;
  y: number;
  done: boolean;
}

const YenTuMiniGame: React.FC<MiniGameProps> = ({ durationSec, isBilingual, soundEnabled, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(durationSec);
  const [tasks, setTasks] = useState<BambooTask[]>([
    { id: 'b1', kind: 'bamboo', x: 22, y: 74, done: false },
    { id: 'b2', kind: 'bamboo', x: 35, y: 66, done: false },
    { id: 'b3', kind: 'bamboo', x: 64, y: 68, done: false },
    { id: 'b4', kind: 'bamboo', x: 78, y: 75, done: false },
    { id: 'l1', kind: 'litter', x: 44, y: 80, done: false },
    { id: 'l2', kind: 'litter', x: 54, y: 72, done: false },
    { id: 'l3', kind: 'litter', x: 48, y: 89, done: false },
    { id: 'l4', kind: 'litter', x: 69, y: 85, done: false },
  ]);
  const [finished, setFinished] = useState(false);

  const doneCount = tasks.filter((t) => t.done).length;

  useEffect(() => {
    if (finished) return;
    if (timeLeft <= 0) {
      setFinished(true);
      return;
    }
    const t = window.setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [timeLeft, finished]);

  useEffect(() => {
    if (doneCount === tasks.length && !finished) {
      playSuccess(soundEnabled);
      const t = window.setTimeout(() => setFinished(true), 500);
      return () => window.clearTimeout(t);
    }
  }, [doneCount, tasks.length, finished, soundEnabled]);

  const handleTask = (id: string, kind: 'bamboo' | 'litter') => {
    if (finished) return;
    if (kind === 'bamboo') playWater(soundEnabled);
    else playSuccess(soundEnabled);
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: true } : t)));
  };

  return (
    <div className="relative w-full h-full">
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
        <div className="bg-white/95 px-3.5 py-1.5 rounded-xl border-2 border-emerald-300 shadow-sm font-extrabold text-sm text-emerald-950 flex items-center gap-2">
          <Droplets className="w-4 h-4 text-sky-600" />
          <span className="tabular-nums">Đã chăm sóc & dọn dẹp: {doneCount}/8</span>
        </div>
        <div className="bg-white/95 px-3.5 py-1.5 rounded-xl border-2 border-amber-300 shadow-sm font-extrabold text-sm text-amber-950 flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-amber-600" />
          <span className="tabular-nums">{timeLeft}s</span>
        </div>
      </div>

      {!finished &&
        tasks.map((task) => {
          if (task.kind === 'litter' && task.done) return null;
          return (
            <button
              key={task.id}
              type="button"
              disabled={task.done}
              onClick={() => handleTask(task.id, task.kind)}
              style={{ left: `${task.x}%`, top: `${task.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center transition-all ${
                task.done ? 'cursor-default' : 'hover:scale-110 active:scale-90 cursor-pointer'
              }`}
              aria-label={task.kind === 'bamboo' ? 'Tưới nước cho mầm trúc' : 'Dọn rác bỏ quên'}
            >
              {task.kind === 'bamboo' ? (
                <div className="flex flex-col items-center">
                  <svg viewBox="0 0 60 72" className="w-14 h-16 drop-shadow">
                    {task.done ? (
                      <>
                        <rect x="25" y="10" width="10" height="58" rx="4" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
                        <path d="M25 25 Q8 16 8 28 Q18 33 25 25 Z" fill="#4ADE80" stroke="#14532D" strokeWidth="1.8" />
                        <path d="M35 35 Q52 26 52 38 Q42 43 35 35 Z" fill="#4ADE80" stroke="#14532D" strokeWidth="1.8" />
                      </>
                    ) : (
                      <>
                        <path d="M22 68 L30 34 L38 68 Z" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
                        <circle cx="30" cy="20" r="9" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
                        <path d="M30 14 L34 22 L26 22 Z" fill="#FFFFFF" />
                      </>
                    )}
                  </svg>
                  {!task.done && (
                    <span className="bg-sky-600 text-white text-[11px] font-extrabold px-2 py-0.5 rounded-lg shadow">
                      Tưới nước
                    </span>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <div className="w-11 h-11 rounded-full bg-white/90 border-2 border-rose-500 flex items-center justify-center shadow">
                    <svg viewBox="0 0 36 36" className="w-7 h-7">
                      <rect x="7" y="10" width="22" height="16" rx="3" fill="#F8FAFC" stroke="#64748B" strokeWidth="2" />
                      <line x1="11" y1="15" x2="25" y2="21" stroke="#EF4444" strokeWidth="2.5" />
                    </svg>
                  </div>
                  <span className="bg-rose-600 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-md mt-0.5 shadow">
                    Dọn bỏ
                  </span>
                </div>
              )}
            </button>
          );
        })}

      {finished && (
        <MiniGameEndCard
          titleVi={doneCount === 8 ? 'Tuyệt vời! Rừng trúc Yên Tử xanh tươi!' : 'Hết giờ! Rừng trúc rất cảm ơn em!'}
          subtitleVi={`Em đã hoàn thành ${doneCount}/8 nhiệm vụ chăm sóc & dọn rác.`}
          isBilingual={isBilingual}
          subtitleEn={`You completed ${doneCount}/8 bamboo care and cleanup tasks.`}
          onConfirm={() => {
            playClick(soundEnabled);
            onComplete({
              cleanedCount: tasks.filter((t) => t.kind === 'litter' && t.done).length,
              greenBonus: Math.max(8, doneCount * 2),
            });
          }}
        />
      )}
    </div>
  );
};

/* ==================== SHARED MINI-GAME FINISH OVERLAY ==================== */
const MiniGameEndCard: React.FC<{
  titleVi: string;
  subtitleVi: string;
  subtitleEn: string;
  isBilingual: boolean;
  onConfirm: () => void;
}> = ({ titleVi, subtitleVi, subtitleEn, isBilingual, onConfirm }) => (
  <div className="absolute inset-0 bg-emerald-950/55 backdrop-blur-xs flex items-center justify-center p-4 animate-pop-in">
    <div className="bg-white rounded-3xl p-6 max-w-md w-full text-center border-3 border-emerald-400 shadow-xl">
      <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
        <CheckCircle2 className="w-9 h-9" />
      </div>
      <h4 className="font-display font-bold text-xl text-emerald-950">{titleVi}</h4>
      <p className="font-bold text-slate-700 mt-1.5">{subtitleVi}</p>
      {isBilingual && <p className="text-xs font-semibold text-teal-700 mt-0.5">{subtitleEn}</p>}
      <button
        type="button"
        onClick={onConfirm}
        className="mt-5 w-full py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-lg shadow-md flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
      >
        <Sparkles className="w-5 h-5" />
        <span>Nhận huy hiệu chặng này!</span>
      </button>
    </div>
  </div>
);

export const StageMiniGame: React.FC<MiniGameProps> = (props) => {
  const [gameRunKey, setGameRunKey] = useState(0);

  return (
    <div className="w-full h-full relative">
      <button
        type="button"
        onClick={() => {
          playClick(props.soundEnabled);
          setGameRunKey((k) => k + 1);
        }}
        title="Chơi lại thử thách"
        className="absolute bottom-3 right-3 z-30 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 hover:bg-white text-slate-800 font-bold text-xs border border-slate-300 shadow-sm cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Làm lại</span>
      </button>

      {props.stageId === 'halong' && <HaLongMiniGame key={gameRunKey} {...props} />}
      {props.stageId === 'coto' && <CoToMiniGame key={gameRunKey} {...props} />}
      {props.stageId === 'binhlieu' && <BinhLieuMiniGame key={gameRunKey} {...props} />}
      {props.stageId === 'yentu' && <YenTuMiniGame key={gameRunKey} {...props} />}
    </div>
  );
};
