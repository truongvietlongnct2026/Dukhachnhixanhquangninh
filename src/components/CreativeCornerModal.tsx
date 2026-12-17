import React, { useState } from 'react';
import { BookOpen, ImagePlus, Trash2, Volume2, X } from 'lucide-react';
import { HANDBOOK_TIPS, STAGES } from '../data/gameData';
import { CustomBackgrounds, StageId } from '../types/game';
import { playClick, playSuccess, speakDialogue } from '../utils/audio';
import { StageBadgeSvg } from './Avatars';

interface CreativeCornerModalProps {
  isOpen: boolean;
  isBilingual: boolean;
  soundEnabled: boolean;
  customBackgrounds: CustomBackgrounds;
  onUploadBackground: (stageId: StageId, dataUrl: string) => void;
  onRemoveBackground: (stageId: StageId) => void;
  onClose: () => void;
}

export const CreativeCornerModal: React.FC<CreativeCornerModalProps> = ({
  isOpen,
  isBilingual,
  soundEnabled,
  customBackgrounds,
  onUploadBackground,
  onRemoveBackground,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'handbook' | 'drawing'>('handbook');

  if (!isOpen) return null;

  const handleFileChange = (stageId: StageId, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        playSuccess(soundEnabled);
        onUploadBackground(stageId, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Sổ tay và Góc sáng tạo"
    >
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col border-3 border-emerald-300 shadow-2xl overflow-hidden animate-pop-in">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-5 sm:px-6 py-4 text-white flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-xl sm:text-2xl">
              Góc Tùy Chỉnh Sáng Tạo & Sổ Tay Xanh
            </h2>
            {isBilingual && (
              <p className="text-xs sm:text-sm text-emerald-100 font-semibold">
                Green Tourism Handbook & Hand-Drawn Backdrop Studio
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onClose();
            }}
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer transition-colors shrink-0"
            aria-label="Đóng"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Segmented Tab Switch */}
        <div className="px-5 sm:px-6 pt-4 pb-2 border-b border-slate-200 flex gap-2">
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              setActiveTab('handbook');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl font-display font-bold text-sm sm:text-base cursor-pointer transition-colors ${
              activeTab === 'handbook'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Sổ tay Du lịch Xanh (8 thông điệp)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              setActiveTab('drawing');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl font-display font-bold text-sm sm:text-base cursor-pointer transition-colors ${
              activeTab === 'drawing'
                ? 'bg-amber-500 text-amber-950 shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <ImagePlus className="w-4 h-4" />
            <span>Tải ảnh vẽ tay của em làm nền</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 bg-emerald-50/35">
          {activeTab === 'handbook' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {HANDBOOK_TIPS.map((tip) => (
                <div
                  key={tip.id}
                  className="bg-white rounded-2xl p-4 border-2 border-emerald-200 shadow-xs flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-extrabold text-teal-700">
                        Thông điệp {tip.id} · {tip.placeVi}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          speakDialogue(
                            `${tip.titleVi}. ${tip.messageVi}`,
                            `${tip.titleEn}. ${tip.messageEn}`,
                            isBilingual,
                            true
                          )
                        }
                        className="w-8 h-8 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 flex items-center justify-center cursor-pointer"
                        title="Nghe đọc thông điệp"
                        aria-label={`Nghe thông điệp ${tip.id}`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-emerald-950 leading-snug">
                      {tip.titleVi}
                    </h3>
                    <p className="text-sm font-semibold text-slate-700 mt-1 leading-snug">
                      {tip.messageVi}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-emerald-100">
                    <p className="text-xs font-extrabold text-indigo-700">{tip.titleEn}</p>
                    <p className="text-xs font-semibold text-slate-600 mt-0.5 leading-snug">
                      {tip.messageEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-4 border-2 border-amber-200 text-slate-800">
                <p className="font-bold text-sm sm:text-base">
                  Em hãy chụp ảnh bức tranh vẽ tay cảnh đẹp Quảng Ninh của mình và tải lên làm hình nền cho từng chặng nhé!
                </p>
                {isBilingual && (
                  <p className="text-xs font-semibold text-teal-700 mt-1">
                    Upload your own hand-drawn artwork as the custom scene background for any stage (saved in this play session).
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {STAGES.map((stage) => {
                  const uploadedUrl = customBackgrounds[stage.id];
                  return (
                    <div
                      key={stage.id}
                      className="bg-white rounded-2xl p-4 border-2 border-emerald-200 shadow-xs space-y-3"
                    >
                      <div className="flex items-center gap-3">
                        <StageBadgeSvg stageId={stage.id} earned={true} className="w-12 h-12 shrink-0" />
                        <div>
                          <div className="text-xs font-extrabold text-teal-700">Chặng {stage.order}</div>
                          <h4 className="font-display font-bold text-lg text-emerald-950">
                            {stage.titleVi}
                          </h4>
                        </div>
                      </div>

                      {uploadedUrl ? (
                        <div className="relative rounded-xl overflow-hidden border-2 border-emerald-400 h-36 bg-slate-100">
                          <img
                            src={uploadedUrl}
                            alt={`Hình nền tự vẽ ${stage.titleVi}`}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              playClick(soundEnabled);
                              onRemoveBackground(stage.id);
                            }}
                            className="absolute top-2 right-2 px-2.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center gap-1 shadow cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Xóa nền
                          </button>
                        </div>
                      ) : (
                        <div className="h-36 rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/60 flex flex-col items-center justify-center p-3 text-center">
                          <ImagePlus className="w-8 h-8 text-emerald-600 mb-1.5" />
                          <span className="text-xs font-bold text-emerald-900">
                            Chưa có tranh vẽ riêng (đang dùng cảnh SVG mặc định)
                          </span>
                        </div>
                      )}

                      <label className="block w-full text-center py-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm cursor-pointer transition-colors">
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => handleFileChange(stage.id, e)}
                        />
                        {uploadedUrl ? 'Đổi ảnh vẽ khác' : 'Chọn ảnh vẽ tay từ máy'}
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
