import React, { useEffect, useRef } from 'react';
import { Award, Download, RotateCcw, Trash2, TreePine } from 'lucide-react';
import { STAGES } from '../data/gameData';
import { AvatarType, StageId } from '../types/game';
import { playApplause, playClick, speakDialogue } from '../utils/audio';
import { StageBadgeSvg } from './Avatars';

interface CertificateScreenProps {
  playerName: string;
  avatar: AvatarType;
  greenIndex: number;
  trashCleaned: number;
  completedStages: StageId[];
  isBilingual: boolean;
  soundEnabled: boolean;
  onRestart: () => void;
}

export const CertificateScreen: React.FC<CertificateScreenProps> = ({
  playerName,
  avatar,
  greenIndex,
  trashCleaned,
  completedStages,
  isBilingual,
  soundEnabled,
  onRestart,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const rank =
    greenIndex >= 85
      ? { vi: 'Đại sứ Kim Cương', en: 'Diamond Ambassador', color: '#0284C7', bg: '#E0F2FE' }
      : greenIndex >= 70
      ? { vi: 'Đại sứ Vàng', en: 'Gold Ambassador', color: '#D97706', bg: '#FEF3C7' }
      : { vi: 'Đại sứ Xanh', en: 'Green Ambassador', color: '#059669', bg: '#D1FAE5' };

  const today = new Date();
  const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(
    today.getMonth() + 1
  ).padStart(2, '0')}/${today.getFullYear()}`;

  useEffect(() => {
    playApplause(soundEnabled);
    speakDialogue(
      `Chúc mừng ${playerName} đã trở thành ${rank.vi} Du lịch Xanh Nhí Quảng Ninh!`,
      `Congratulations ${playerName}, you are now a Quang Ninh Junior Green Tourism ${rank.en}!`,
      isBilingual,
      soundEnabled
    );
    // Only trigger applause once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1200;
    const H = 800;

    // 1. Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#ECFDF5');
    bgGrad.addColorStop(0.5, '#FFFFFF');
    bgGrad.addColorStop(1, '#E0F2FE');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Subtle sky sun glow
    ctx.save();
    const sunGrad = ctx.createRadialGradient(1040, 120, 10, 1040, 120, 170);
    sunGrad.addColorStop(0, 'rgba(253, 224, 71, 0.55)');
    sunGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(850, 0, 350, 300);
    ctx.restore();

    // 3. Scenic Ha Long Bay karsts & sailboat (Bottom Left)
    ctx.save();
    ctx.fillStyle = '#0F766E';
    ctx.beginPath();
    ctx.moveTo(40, 690);
    ctx.lineTo(95, 560);
    ctx.lineTo(148, 635);
    ctx.lineTo(205, 535);
    ctx.lineTo(275, 690);
    ctx.closePath();
    ctx.fill();

    // Bay water wave band
    const bayGrad = ctx.createLinearGradient(0, 675, 0, 765);
    bayGrad.addColorStop(0, '#2DD4BF');
    bayGrad.addColorStop(1, '#0D9488');
    ctx.fillStyle = bayGrad;
    ctx.beginPath();
    ctx.moveTo(35, 690);
    ctx.quadraticCurveTo(320, 668, 610, 694);
    ctx.quadraticCurveTo(880, 718, 1165, 686);
    ctx.lineTo(1165, 765);
    ctx.lineTo(35, 765);
    ctx.closePath();
    ctx.fill();

    // Sailboat on Ha Long Bay
    ctx.fillStyle = '#92400E';
    ctx.beginPath();
    ctx.moveTo(270, 678);
    ctx.lineTo(350, 678);
    ctx.lineTo(336, 695);
    ctx.lineTo(282, 695);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(306, 676);
    ctx.lineTo(306, 618);
    ctx.lineTo(342, 672);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 4. Scenic Yen Tu Bamboo Forest (Bottom Right)
    ctx.save();
    const bambooXs = [975, 1025, 1075, 1120];
    bambooXs.forEach((bx, idx) => {
      ctx.strokeStyle = idx % 2 === 0 ? '#15803D' : '#16A34A';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx, 745);
      ctx.lineTo(bx + (idx % 2 === 0 ? -6 : 6), 515 + idx * 14);
      ctx.stroke();

      // Leaves
      ctx.fillStyle = '#4ADE80';
      ctx.beginPath();
      ctx.ellipse(bx - 16, 560 + idx * 16, 16, 6, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(bx + 18, 610 + idx * 14, 16, 6, 0.4, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    // 5. Outer & Inner Decorative Borders
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 12;
    ctx.strokeRect(24, 24, W - 48, H - 48);

    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 4;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    // 6. Top Golden Crest Emblem
    ctx.save();
    ctx.fillStyle = '#FBBF24';
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(W / 2, 108, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#065F46';
    ctx.font = '900 32px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', W / 2, 110);
    ctx.restore();

    // 7. Certificate Main Titles
    ctx.textAlign = 'center';
    ctx.fillStyle = '#065F46';
    ctx.font = '800 36px Quicksand, Nunito, sans-serif';
    ctx.fillText('ĐẠI SỨ DU LỊCH XANH NHÍ QUẢNG NINH', W / 2, 192);

    ctx.fillStyle = '#0F766E';
    ctx.font = '700 22px Nunito, sans-serif';
    ctx.fillText('Quang Ninh Junior Green Tourism Ambassador', W / 2, 230);

    // Divider line
    ctx.strokeStyle = '#A7F3D0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(310, 255);
    ctx.lineTo(890, 255);
    ctx.stroke();

    // 8. Awarded To & Player Name
    ctx.fillStyle = '#475569';
    ctx.font = '700 22px Nunito, sans-serif';
    ctx.fillText('Trân trọng vinh danh Du khách nhí:', W / 2, 298);

    ctx.fillStyle = '#0F172A';
    ctx.font = '900 54px Quicksand, Nunito, sans-serif';
    ctx.fillText(playerName || 'Du khách nhí', W / 2, 362);

    // Rank Pill Badge drawn on Canvas
    const pillW = 540;
    const pillH = 54;
    const pillX = (W - pillW) / 2;
    const pillY = 398;
    ctx.fillStyle = rank.bg;
    ctx.strokeStyle = rank.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, 27);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = rank.color;
    ctx.font = '800 25px Nunito, sans-serif';
    ctx.fillText(`Xếp hạng: ${rank.vi} (${rank.en})`, W / 2, pillY + 34);

    // 9. Stats & Completion Date
    ctx.fillStyle = '#1E293B';
    ctx.font = '700 22px Nunito, sans-serif';
    ctx.fillText(
      `Chỉ số Xanh: ${greenIndex}%   ·   Rác đã dọn: ${trashCleaned} món   ·   Ngày hoàn thành: ${formattedDate}`,
      W / 2,
      496
    );

    ctx.fillStyle = '#047857';
    ctx.font = '700 19px Nunito, sans-serif';
    ctx.fillText(
      `Nhân vật: ${avatar === 'girl' ? 'Bé gái đội mũ tai bèo' : 'Bé trai đội mũ tai bèo'} · Đã chinh phục ${completedStages.length}/4 điểm đến di sản`,
      W / 2,
      534
    );

    // 10. 4 Destination Stamp Seals
    const stamps = ['Vịnh Hạ Long', 'Đảo Cô Tô', 'Bình Liêu', 'Yên Tử'];
    const startX = 365;
    stamps.forEach((label, idx) => {
      const sx = startX + idx * 155;
      const sy = 605;
      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(sx, sy, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#059669';
      ctx.font = '800 20px Nunito, sans-serif';
      ctx.fillText('✓', sx, sy + 6);

      ctx.fillStyle = '#064E3B';
      ctx.font = '800 15px Nunito, sans-serif';
      ctx.fillText(label, sx, sy + 54);
      ctx.restore();
    });
  }, [playerName, avatar, greenIndex, trashCleaned, completedStages.length, rank.bg, rank.color, rank.en, rank.vi, formattedDate]);

  const handleDownloadPng = () => {
    playClick(soundEnabled);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = 'the-dai-su-du-lich-xanh-quang-ninh.png';
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Celebration Summary Banner */}
      <div className="bg-white rounded-3xl p-6 border-2 border-emerald-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 border-2 border-amber-300">
            <Award className="w-10 h-10" />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-emerald-950">
              Vinh danh Đại sứ Du lịch Xanh Nhí!
            </h2>
            <p className="text-slate-700 font-bold mt-0.5">
              Chúc mừng <span className="text-emerald-700">{playerName}</span> đạt danh hiệu{' '}
              <span className="text-amber-700">{rank.vi}</span>!
            </p>
            {isBilingual && (
              <p className="text-xs font-semibold text-teal-700 mt-0.5">
                Congratulations {playerName} on earning the {rank.en} certificate!
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-emerald-50 px-4 py-2.5 rounded-2xl border border-emerald-200 flex items-center gap-2">
            <TreePine className="w-5 h-5 text-emerald-600" />
            <div>
              <div className="text-xs font-bold text-emerald-800">Chỉ số Xanh</div>
              <div className="font-extrabold text-lg text-emerald-950 tabular-nums">{greenIndex}%</div>
            </div>
          </div>

          <div className="bg-sky-50 px-4 py-2.5 rounded-2xl border border-sky-200 flex items-center gap-2">
            <Trash2 className="w-5 h-5 text-sky-600" />
            <div>
              <div className="text-xs font-bold text-sky-800">Rác đã dọn</div>
              <div className="font-extrabold text-lg text-sky-950 tabular-nums">{trashCleaned} món</div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Earned Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {STAGES.map((stage) => {
          const earned = completedStages.includes(stage.id);
          return (
            <div
              key={stage.id}
              className="bg-white rounded-2xl p-3.5 border-2 border-emerald-200 flex items-center gap-3 shadow-xs"
            >
              <StageBadgeSvg stageId={stage.id} earned={earned} className="w-12 h-12 shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-emerald-700">Chặng {stage.order}</div>
                <div className="font-display font-bold text-sm text-emerald-950 truncate">
                  {stage.titleVi}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* HTML5 Canvas Ambassador Certificate */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-amber-300 shadow-md">
        <div className="rounded-2xl overflow-hidden border border-slate-200 bg-emerald-50">
          <canvas
            ref={canvasRef}
            width={1200}
            height={800}
            className="w-full h-auto block"
            aria-label="Thẻ Đại sứ Du lịch Xanh Nhí Quảng Ninh"
          />
        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-lg shadow-md flex items-center justify-center gap-2.5 cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-95"
          >
            <Download className="w-5 h-5" />
            <span>Tải thẻ về máy (PNG)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onRestart();
            }}
            className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-display font-bold text-lg border-2 border-amber-500 shadow-sm flex items-center justify-center gap-2.5 cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-95"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Chơi lại hành trình</span>
          </button>
        </div>
      </div>
    </div>
  );
};
