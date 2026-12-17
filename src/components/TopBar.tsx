import React from 'react';
import { BookOpen, Languages, Map as MapIcon, Volume2, VolumeX } from 'lucide-react';
import { ScreenState } from '../types/game';
import { playClick } from '../utils/audio';

interface TopBarProps {
  screen: ScreenState;
  soundEnabled: boolean;
  isBilingual: boolean;
  onToggleSound: () => void;
  onToggleLanguage: () => void;
  onOpenCreativeCorner: () => void;
  onGoMap?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  screen,
  soundEnabled,
  isBilingual,
  onToggleSound,
  onToggleLanguage,
  onOpenCreativeCorner,
  onGoMap,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b-2 border-emerald-100 px-4 sm:px-6 py-3">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Brand Title */}
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
            <circle cx="20" cy="20" r="18" fill="#10B981" />
            <path d="M10 27 L16 14 L22 23 L27 12 L32 27 Z" fill="#ECFDF5" />
            <circle cx="29" cy="10" r="3.5" fill="#FBBF24" />
          </svg>
          <div>
            <h1 className="font-display font-bold text-lg sm:text-xl text-emerald-950 leading-tight whitespace-nowrap">
              Du khách Nhí Xanh Quảng Ninh
            </h1>
            {isBilingual && (
              <p className="text-xs font-semibold text-teal-700 leading-tight">
                Quang Ninh Junior Green Tourist
              </p>
            )}
          </div>
        </div>

        {/* Interactive Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {(screen === 'STAGE' || screen === 'CERTIFICATE') && onGoMap && (
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                onGoMap();
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 font-bold text-sm border-2 border-sky-200 transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <MapIcon className="w-4 h-4 shrink-0" />
              <span>Bản đồ</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onToggleLanguage();
            }}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-bold text-sm border-2 transition-transform active:scale-95 cursor-pointer whitespace-nowrap ${
              isBilingual
                ? 'bg-indigo-600 text-white border-indigo-700 hover:bg-indigo-700'
                : 'bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200'
            }`}
            title="Chuyển chế độ Tiếng Việt / Song ngữ Việt–Anh"
          >
            <Languages className="w-4 h-4 shrink-0" />
            <span>{isBilingual ? 'Song ngữ Việt–Anh' : 'Tiếng Việt'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-bold text-sm border-2 transition-transform active:scale-95 cursor-pointer whitespace-nowrap ${
              soundEnabled
                ? 'bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700'
                : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
            }`}
            aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 shrink-0" /> : <VolumeX className="w-4 h-4 shrink-0" />}
            <span>{soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onOpenCreativeCorner();
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-extrabold text-sm border-2 border-amber-500 shadow-sm transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Sổ tay & Góc Sáng tạo</span>
          </button>
        </div>
      </div>
    </header>
  );
};
