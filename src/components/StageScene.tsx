import React from 'react';
import { StageId } from '../types/game';

interface StageSceneProps {
  stageId: StageId;
  ecosystemMood: 'healthy' | 'polluted';
  greenIndex: number;
  trashLevel: number;
  customBgUrl?: string;
  children?: React.ReactNode;
}

export const StageScene: React.FC<StageSceneProps> = ({
  stageId,
  ecosystemMood,
  greenIndex,
  trashLevel,
  customBgUrl,
  children,
}) => {
  const isPolluted = ecosystemMood === 'polluted';
  const showRichLife = !isPolluted && greenIndex >= 50;
  const showExtraTrash = isPolluted || trashLevel >= 40;

  return (
    <div className="relative w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] rounded-3xl overflow-hidden border-3 border-emerald-200 shadow-md bg-sky-100 select-none">
      {/* Custom hand-drawn artwork background if uploaded by student */}
      {customBgUrl && (
        <img
          src={customBgUrl}
          alt="Tranh vẽ nền của em"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
      )}

      {/* Real-time SVG Ecosystem Stage */}
      <svg
        viewBox="0 0 900 460"
        preserveAspectRatio="xMidYMid slice"
        className={`relative z-10 w-full h-full block transition-all duration-700 ${
          customBgUrl ? 'opacity-85' : 'opacity-100'
        }`}
        aria-label={`Khung cảnh ${stageId}`}
      >
        <defs>
          <linearGradient id="skyHealthy" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
          <linearGradient id="skyPolluted" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="waterHealthy" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2DD4BF" />
            <stop offset="55%" stopColor="#0D9488" />
            <stop offset="100%" stopColor="#0F766E" />
          </linearGradient>
          <linearGradient id="waterPolluted" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="55%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>

        {/* SKY BACKDROP (hidden if student uploaded custom drawing) */}
        {!customBgUrl && (
          <rect width="900" height="460" fill={isPolluted ? 'url(#skyPolluted)' : 'url(#skyHealthy)'} />
        )}

        {/* SUN OR GLOOMY CLOUDS */}
        {!isPolluted ? (
          <g className="transition-opacity duration-700">
            <circle cx="790" cy="78" r="42" fill="#FDE047" />
            <circle cx="790" cy="78" r="56" fill="#FEF08A" opacity="0.4" />
            {/* Happy fluffy clouds */}
            <g fill="#FFFFFF" opacity="0.92" className="animate-float-slow">
              <ellipse cx="160" cy="78" rx="48" ry="20" />
              <circle cx="145" cy="68" r="22" />
              <circle cx="176" cy="68" r="18" />
              <ellipse cx="470" cy="64" rx="55" ry="21" />
              <circle cx="455" cy="54" r="24" />
              <circle cx="492" cy="56" r="19" />
            </g>
            {/* Soaring birds */}
            <g stroke="#0F172A" strokeWidth="2.5" fill="none" strokeLinecap="round" className="animate-swim">
              <path d="M260 95 Q270 86 280 95 Q290 86 300 95" />
              <path d="M585 80 Q593 72 601 80 Q609 72 617 80" />
            </g>
          </g>
        ) : (
          <g fill="#64748B" opacity="0.88" className="transition-opacity duration-700">
            <ellipse cx="180" cy="80" rx="75" ry="26" />
            <circle cx="155" cy="66" r="28" />
            <circle cx="205" cy="68" r="25" />
            <ellipse cx="520" cy="74" rx="85" ry="28" />
            <circle cx="490" cy="58" r="30" />
            <circle cx="550" cy="60" r="26" />
            <ellipse cx="765" cy="86" rx="68" ry="24" />
          </g>
        )}

        {/* ==================== STAGE 1: HA LONG BAY ==================== */}
        {stageId === 'halong' && (
          <>
            {!customBgUrl && (
              <>
                {/* Distant limestone karsts */}
                <path
                  d="M40 250 L95 140 L145 205 L195 115 L260 250 Z"
                  fill={isPolluted ? '#475569' : '#115E59'}
                  opacity="0.7"
                />
                <path
                  d="M570 250 L635 125 L690 190 L755 110 L840 250 Z"
                  fill={isPolluted ? '#475569' : '#0F766E'}
                  opacity="0.8"
                />
                {/* Famous Hon Trong Mai (Kissing Rocks) silhouette */}
                <g transform="translate(360, 148)">
                  <path d="M0 102 L18 28 Q35 14 48 34 L58 102 Z" fill={isPolluted ? '#334155' : '#047857'} />
                  <path d="M62 102 L72 36 Q88 18 105 34 L120 102 Z" fill={isPolluted ? '#334155' : '#059669'} />
                </g>

                {/* Sparkling or polluted Bay Water */}
                <rect
                  x="0"
                  y="245"
                  width="900"
                  height="215"
                  fill={isPolluted ? 'url(#waterPolluted)' : 'url(#waterHealthy)'}
                />
              </>
            )}

            {/* Water sparkles */}
            {!isPolluted && (
              <g stroke="#CCFBF1" strokeWidth="3" strokeLinecap="round" opacity="0.75">
                <line x1="90" y1="280" x2="150" y2="280" />
                <line x1="310" y1="305" x2="380" y2="305" />
                <line x1="640" y1="285" x2="720" y2="285" />
                <line x1="500" y1="340" x2="565" y2="340" />
              </g>
            )}

            {/* Traditional Wooden Tourist Boat */}
            <g transform="translate(520, 195)" className="animate-float-slow">
              <path d="M10 48 L175 48 L155 74 L26 74 Z" fill="#92400E" stroke="#451A03" strokeWidth="3" strokeLinejoin="round" />
              <rect x="42" y="25" width="95" height="23" rx="5" fill="#FEF3C7" stroke="#78350F" strokeWidth="2.5" />
              <path d="M36 25 L144 25 L134 10 L46 10 Z" fill="#B45309" stroke="#451A03" strokeWidth="2.5" />
              {/* Sails */}
              <path d="M72 10 L72 -42 L106 8 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
              <circle cx="62" cy="36" r="4.5" fill="#38BDF8" />
              <circle cx="88" cy="36" r="4.5" fill="#38BDF8" />
              <circle cx="114" cy="36" r="4.5" fill="#38BDF8" />
            </g>

            {/* Vibrant Coral Reef & Marine Life when Healthy */}
            {showRichLife && (
              <>
                {/* Corals at bottom */}
                <g transform="translate(0, 390)">
                  <path d="M60 70 Q50 30 75 20 Q85 40 95 25 Q110 45 100 70 Z" fill="#FB7185" />
                  <path d="M140 70 Q135 35 160 32 Q170 50 185 38 Q195 55 180 70 Z" fill="#FBBF24" />
                  <path d="M710 70 Q705 28 730 22 Q745 45 760 28 Q775 48 765 70 Z" fill="#A78BFA" />
                  <path d="M790 70 Q795 38 820 35 Q835 55 830 70 Z" fill="#34D399" />
                </g>

                {/* Jumping Dolphin */}
                <g transform="translate(185, 250)" className="animate-float-slow">
                  <path
                    d="M0 32 Q38 -18 84 18 Q64 26 52 24 Q35 20 20 38 Z"
                    fill="#38BDF8"
                    stroke="#0369A1"
                    strokeWidth="2.5"
                  />
                  <circle cx="62" cy="14" r="2.5" fill="#0F172A" />
                </g>

                {/* Swimming Fish */}
                <g transform="translate(270, 355)" className="animate-swim">
                  <ellipse cx="26" cy="14" rx="20" ry="11" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
                  <polygon points="6,14 -8,5 -8,23" fill="#FB923C" stroke="#9A3412" strokeWidth="2" />
                  <circle cx="36" cy="11" r="2.5" fill="#0F172A" />
                </g>
                <g transform="translate(560, 370)" className="animate-swim">
                  <ellipse cx="24" cy="12" rx="18" ry="10" fill="#FACC15" stroke="#854D0E" strokeWidth="2" />
                  <polygon points="6,12 -7,4 -7,20" fill="#FDE047" stroke="#854D0E" strokeWidth="2" />
                  <circle cx="33" cy="10" r="2.2" fill="#0F172A" />
                </g>
              </>
            )}

            {/* Floating Foam & Plastic Trash when Polluted */}
            {showExtraTrash && (
              <g className="animate-float-slow">
                <rect x="130" y="305" width="26" height="16" rx="4" fill="#F8FAFC" stroke="#64748B" strokeWidth="2" transform="rotate(-10 130 305)" />
                <rect x="330" y="330" width="20" height="14" rx="3" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" transform="rotate(14 330 330)" />
                <rect x="640" y="315" width="32" height="14" rx="5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" transform="rotate(-12 640 315)" />
                <path d="M450 365 Q468 355 480 370 L476 392 L448 388 Z" fill="#FCE7F3" stroke="#DB2777" strokeWidth="2" />
              </g>
            )}
          </>
        )}

        {/* ==================== STAGE 2: CO TO ISLAND ==================== */}
        {stageId === 'coto' && (
          <>
            {!customBgUrl && (
              <>
                {/* Distant Sea */}
                <rect
                  x="0"
                  y="215"
                  width="900"
                  height="135"
                  fill={isPolluted ? 'url(#waterPolluted)' : 'url(#waterHealthy)'}
                />
                {/* Co To Lighthouse Cliff */}
                <path d="M0 245 L0 155 Q70 140 135 205 L180 245 Z" fill={isPolluted ? '#475569' : '#15803D'} />
                {/* Co To Lighthouse */}
                <g transform="translate(55, 72)">
                  <polygon points="10,90 18,22 34,22 42,90" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
                  <rect x="15" y="45" width="22" height="12" fill="#EF4444" />
                  <rect x="13" y="12" width="26" height="12" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
                  <polygon points="10,12 26,-2 42,12" fill="#DC2626" />
                </g>

                {/* Sandy Beach Foreground */}
                <path
                  d="M0 325 Q260 285 560 315 Q750 335 900 305 L900 460 L0 460 Z"
                  fill={isPolluted ? '#CBD5E1' : '#FDE68A'}
                />
                {/* Gentle foam wave */}
                <path
                  d="M0 322 Q260 282 560 312 Q750 332 900 302"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="6"
                  opacity="0.8"
                />
              </>
            )}

            {/* Turtle Nesting Safe Rope Barrier */}
            <g transform="translate(520, 315)">
              <line x1="0" y1="30" x2="0" y2="68" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
              <line x1="120" y1="26" x2="120" y2="64" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
              <line x1="240" y1="32" x2="240" y2="70" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
              <path d="M0 38 Q60 48 120 34 Q180 48 240 40" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="6 4" />
            </g>

            {/* Vibrant Corals & Swimming Sea Turtle when Healthy */}
            {showRichLife && (
              <>
                <g transform="translate(260, 235)" className="animate-swim">
                  <ellipse cx="40" cy="24" rx="26" ry="16" fill="#059669" stroke="#064E3B" strokeWidth="2.5" />
                  <circle cx="68" cy="24" r="9" fill="#34D399" stroke="#064E3B" strokeWidth="2" />
                  <ellipse cx="26" cy="40" rx="10" ry="5" fill="#34D399" />
                  <ellipse cx="52" cy="40" rx="10" ry="5" fill="#34D399" />
                </g>
                {/* Beach Starfish & Corals */}
                <path
                  d="M150 375 L157 390 L174 392 L162 403 L165 419 L150 411 L135 419 L138 403 L126 392 L143 390 Z"
                  fill="#FB923C"
                  stroke="#C2410C"
                  strokeWidth="2"
                />
                <circle cx="240" cy="405" r="14" fill="#F472B6" opacity="0.85" />
                <circle cx="264" cy="412" r="11" fill="#FBBF24" opacity="0.9" />
              </>
            )}

            {/* Beach Litter when Polluted */}
            {showExtraTrash && (
              <g>
                <rect x="210" y="365" width="34" height="15" rx="5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" transform="rotate(12 210 365)" />
                <path d="M405 375 L438 370 L442 404 L402 400 Z" fill="#FCE7F3" stroke="#DB2777" strokeWidth="2" />
                <rect x="640" y="395" width="28" height="16" rx="4" fill="#F8FAFC" stroke="#64748B" strokeWidth="2" />
              </g>
            )}
          </>
        )}

        {/* ==================== STAGE 3: BINH LIEU DINOSAUR SPINE ==================== */}
        {stageId === 'binhlieu' && (
          <>
            {!customBgUrl && (
              <>
                {/* Distant Mountain Ranges */}
                <path
                  d="M0 300 Q140 165 290 250 Q450 135 640 245 Q770 155 900 220 L900 460 L0 460 Z"
                  fill={isPolluted ? '#64748B' : '#15803D'}
                />
                {/* Foreground Rolling Dinosaur Spine Ridge */}
                <path
                  d="M0 355 Q190 240 420 295 Q660 190 900 285 L900 460 L0 460 Z"
                  fill={isPolluted ? '#94A3B8' : '#22C55E'}
                />
                {/* Iconic Stone Hiking Trail along the ridge */}
                <path
                  d="M80 460 Q280 340 430 305 Q570 270 720 235"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="26"
                  strokeLinecap="round"
                />
                <path
                  d="M80 460 Q280 340 430 305 Q570 270 720 235"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="2"
                  strokeDasharray="10 8"
                />
              </>
            )}

            {/* White Reed Grass (Hoa Cỏ Lau) swaying */}
            {[
              { x: 110, y: 360 },
              { x: 165, y: 345 },
              { x: 245, y: 390 },
              { x: 560, y: 335 },
              { x: 640, y: 350 },
              { x: 760, y: 320 },
              { x: 820, y: 365 },
            ].map((reed, i) => (
              <g
                key={i}
                transform={`translate(${reed.x}, ${reed.y}) ${isPolluted ? 'rotate(24)' : ''}`}
                className={!isPolluted ? 'animate-sway' : ''}
              >
                <path d="M0 60 Q-4 28 4 0" fill="none" stroke={isPolluted ? '#78716C' : '#166534'} strokeWidth="3.5" />
                <path d="M0 60 Q10 34 16 12" fill="none" stroke={isPolluted ? '#78716C' : '#15803D'} strokeWidth="3" />
                {/* Fluffy reed plumes */}
                <ellipse cx="4" cy="0" rx="7" ry="15" fill={isPolluted ? '#CBD5E1' : '#FFFBEB'} stroke="#E2E8F0" strokeWidth="1.5" />
                <ellipse cx="16" cy="12" rx="6" ry="13" fill={isPolluted ? '#CBD5E1' : '#FEF3C7'} stroke="#E2E8F0" strokeWidth="1.5" />
              </g>
            ))}

            {/* Butterflies when healthy */}
            {showRichLife && (
              <g className="animate-float-slow">
                <g transform="translate(320, 225)">
                  <ellipse cx="-6" cy="0" rx="7" ry="5" fill="#FBBF24" />
                  <ellipse cx="6" cy="0" rx="7" ry="5" fill="#FBBF24" />
                  <line x1="0" y1="-6" x2="0" y2="6" stroke="#78350F" strokeWidth="2" />
                </g>
                <g transform="translate(610, 210)">
                  <ellipse cx="-6" cy="0" rx="6" ry="4" fill="#F472B6" />
                  <ellipse cx="6" cy="0" rx="6" ry="4" fill="#F472B6" />
                  <line x1="0" y1="-5" x2="0" y2="5" stroke="#831843" strokeWidth="2" />
                </g>
              </g>
            )}

            {/* Litter along mountain grass when polluted */}
            {showExtraTrash && (
              <g>
                <rect x="290" y="375" width="24" height="14" rx="3" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" transform="rotate(-15 290 375)" />
                <rect x="490" y="355" width="28" height="14" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" transform="rotate(10 490 355)" />
                <path d="M700 390 L725 385 L730 412 L702 408 Z" fill="#FCE7F3" stroke="#DB2777" strokeWidth="2" />
              </g>
            )}
          </>
        )}

        {/* ==================== STAGE 4: YEN TU SCENIC AREA ==================== */}
        {stageId === 'yentu' && (
          <>
            {!customBgUrl && (
              <>
                {/* Sacred Misty Peaks */}
                <path
                  d="M0 290 L165 135 L330 250 L500 105 L690 245 L830 145 L900 225 L900 460 L0 460 Z"
                  fill={isPolluted ? '#475569' : '#065F46'}
                  opacity="0.82"
                />
                {/* Ancient Pagoda Roof Silhouette on Peak */}
                <g transform="translate(465, 65)">
                  <path d="M0 40 Q35 28 70 40 L60 22 Q35 16 10 22 Z" fill="#B45309" stroke="#78350F" strokeWidth="2" />
                  <rect x="16" y="40" width="38" height="22" fill="#FEF3C7" stroke="#78350F" strokeWidth="2" />
                </g>

                {/* Lush Forest Floor & Stone Steps */}
                <path
                  d="M0 320 Q280 285 560 325 Q760 300 900 330 L900 460 L0 460 Z"
                  fill={isPolluted ? '#64748B' : '#16A34A'}
                />
                {/* Stone Pathway */}
                <path d="M250 460 L370 320 L485 320 L600 460 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="3" />
                <line x1="335" y1="360" x2="520" y2="360" stroke="#94A3B8" strokeWidth="2.5" />
                <line x1="305" y1="400" x2="550" y2="400" stroke="#94A3B8" strokeWidth="2.5" />
                <line x1="275" y1="438" x2="580" y2="438" stroke="#94A3B8" strokeWidth="2.5" />
              </>
            )}

            {/* Tall Yen Tu Bamboo Stalks */}
            {[85, 145, 210, 695, 760, 825].map((bx, idx) => (
              <g key={bx} transform={`translate(${bx}, 145)`} className={!isPolluted ? 'animate-sway' : ''}>
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="245"
                  stroke={isPolluted ? '#A8A29E' : idx % 2 === 0 ? '#15803D' : '#22C55E'}
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <line x1="-7" y1="55" x2="7" y2="55" stroke="#14532D" strokeWidth="3" />
                <line x1="-7" y1="125" x2="7" y2="125" stroke="#14532D" strokeWidth="3" />
                <line x1="-7" y1="190" x2="7" y2="190" stroke="#14532D" strokeWidth="3" />
                {/* Bamboo leaves */}
                <path
                  d="M0 40 Q-26 26 -30 44 Q-14 52 0 40 Z"
                  fill={isPolluted ? '#D6D3D1' : '#4ADE80'}
                />
                <path
                  d="M0 95 Q28 80 32 98 Q14 106 0 95 Z"
                  fill={isPolluted ? '#D6D3D1' : '#86EFAC'}
                />
              </g>
            ))}

            {/* Sprouting young bamboo shoots when healthy */}
            {showRichLife && (
              <g>
                <path d="M270 390 L282 342 L294 390 Z" fill="#84CC16" stroke="#3F6212" strokeWidth="2" />
                <path d="M615 385 L627 338 L639 385 Z" fill="#84CC16" stroke="#3F6212" strokeWidth="2" />
              </g>
            )}

            {/* Litter on Yen Tu stone steps when polluted */}
            {showExtraTrash && (
              <g>
                <rect x="380" y="380" width="28" height="16" rx="4" fill="#F8FAFC" stroke="#64748B" strokeWidth="2" />
                <rect x="460" y="415" width="28" height="14" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
              </g>
            )}
          </>
        )}
      </svg>

      {/* Interactive Mini-Game Overlay Slot */}
      {children && <div className="absolute inset-0 z-20">{children}</div>}
    </div>
  );
};
