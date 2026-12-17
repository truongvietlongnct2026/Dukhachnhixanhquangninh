import React from 'react';
import { AvatarType, StageId } from '../types/game';

interface ExplorerAvatarProps {
  type: AvatarType;
  className?: string;
}

export const ExplorerAvatar: React.FC<ExplorerAvatarProps> = ({ type, className = 'w-24 h-24' }) => {
  const isGirl = type === 'girl';
  return (
    <svg viewBox="0 0 120 120" className={className} aria-label={isGirl ? 'Bé gái du khách nhí' : 'Bé trai du khách nhí'}>
      {/* Background circle */}
      <circle cx="60" cy="60" r="56" fill={isGirl ? '#FFF3D6' : '#E0F7FA'} stroke={isGirl ? '#F59E0B' : '#0EA5E9'} strokeWidth="4" />

      {/* Shoulders / Explorer vest */}
      <path d="M26 108 C28 84 44 76 60 76 C76 76 92 84 94 108 Z" fill="#10B981" stroke="#065F46" strokeWidth="3" strokeLinejoin="round" />
      <path d="M46 78 L60 95 L74 78" fill="#FEF3C7" stroke="#065F46" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Green leaf pin */}
      <circle cx="77" cy="92" r="5" fill="#FBBF24" stroke="#92400E" strokeWidth="2" />

      {/* Neck & Face */}
      <rect x="52" y="65" width="16" height="14" rx="6" fill="#FDBA8C" />
      {isGirl && (
        <>
          {/* Girl pigtails */}
          <path d="M30 56 C22 65 23 80 34 82 C36 74 36 62 34 56 Z" fill="#3B2314" />
          <path d="M90 56 C98 65 97 80 86 82 C84 74 84 62 86 56 Z" fill="#3B2314" />
          <circle cx="33" cy="57" r="4" fill="#F43F5E" />
          <circle cx="87" cy="57" r="4" fill="#F43F5E" />
        </>
      )}
      <circle cx="60" cy="52" r="24" fill="#FFD3B0" stroke="#7C4A2D" strokeWidth="2.5" />

      {/* Hair bangs */}
      {isGirl ? (
        <path d="M37 46 C40 34 54 32 60 36 C66 32 80 34 83 46 C76 41 67 42 60 44 C53 42 44 41 37 46 Z" fill="#3B2314" />
      ) : (
        <path d="M37 45 C40 33 56 31 62 34 C72 31 82 36 83 45 C75 40 65 40 58 43 C50 40 42 41 37 45 Z" fill="#291A12" />
      )}

      {/* Eyes & rosy cheeks */}
      <circle cx="51" cy="53" r="3.4" fill="#1E293B" />
      <circle cx="69" cy="53" r="3.4" fill="#1E293B" />
      <circle cx="52.2" cy="51.8" r="1.2" fill="#FFFFFF" />
      <circle cx="70.2" cy="51.8" r="1.2" fill="#FFFFFF" />
      <ellipse cx="44" cy="59" rx="4" ry="2.2" fill="#FB7185" opacity="0.55" />
      <ellipse cx="76" cy="59" rx="4" ry="2.2" fill="#FB7185" opacity="0.55" />

      {/* Happy smile */}
      <path d="M53 62 Q60 69 67 62" fill="none" stroke="#9A3412" strokeWidth="2.8" strokeLinecap="round" />

      {/* Explorer Bucket Hat (Mũ tai bèo năng động) */}
      <path d="M24 41 Q60 31 96 41 Q92 47 60 44 Q28 47 24 41 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M35 38 C36 20 46 16 60 16 C74 16 84 20 85 38 Z" fill="#FBBF24" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Green band on hat */}
      <path d="M35 34 Q60 30 85 34 L85 38 Q60 34 35 38 Z" fill="#059669" />
      {/* Cute leaf emblem on hat */}
      <path d="M56 26 Q62 19 67 25 Q61 31 56 26 Z" fill="#10B981" stroke="#065F46" strokeWidth="1.5" />
    </svg>
  );
};

interface MascotGuideProps {
  mascot: 'turtle' | 'starfish';
  mood?: 'happy' | 'worried';
  className?: string;
}

export const MascotGuide: React.FC<MascotGuideProps> = ({ mascot, mood = 'happy', className = 'w-20 h-20' }) => {
  if (mascot === 'starfish') {
    return (
      <svg viewBox="0 0 110 110" className={className} aria-label="Bạn Sao Biển">
        <path
          d="M55 10 L67 37 L96 40 L74 60 L81 90 L55 74 L29 90 L36 60 L14 40 L43 37 Z"
          fill="#FB923C"
          stroke="#C2410C"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Texture dots */}
        <circle cx="55" cy="26" r="2.2" fill="#FDBA74" />
        <circle cx="34" cy="46" r="2.2" fill="#FDBA74" />
        <circle cx="76" cy="46" r="2.2" fill="#FDBA74" />
        {/* Eyes */}
        <circle cx="46" cy="50" r="3.8" fill="#1E293B" />
        <circle cx="64" cy="50" r="3.8" fill="#1E293B" />
        <circle cx="47.2" cy="48.5" r="1.3" fill="#FFFFFF" />
        <circle cx="65.2" cy="48.5" r="1.3" fill="#FFFFFF" />
        <ellipse cx="40" cy="56" rx="3.8" ry="2.2" fill="#F43F5E" opacity="0.5" />
        <ellipse cx="70" cy="56" rx="3.8" ry="2.2" fill="#F43F5E" opacity="0.5" />
        {mood === 'happy' ? (
          <path d="M47 60 Q55 68 63 60" fill="none" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
        ) : (
          <path d="M48 64 Q55 58 62 64" fill="none" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 110" className={className} aria-label="Chú Rùa Xanh">
      {/* Flippers */}
      <ellipse cx="28" cy="74" rx="14" ry="8" transform="rotate(-25 28 74)" fill="#34D399" stroke="#065F46" strokeWidth="2.8" />
      <ellipse cx="92" cy="74" rx="14" ry="8" transform="rotate(25 92 74)" fill="#34D399" stroke="#065F46" strokeWidth="2.8" />
      {/* Shell */}
      <path d="M26 68 C26 36 42 22 60 22 C78 22 94 36 94 68 Z" fill="#059669" stroke="#064E3B" strokeWidth="3" />
      <path d="M44 30 L60 24 L76 30 L72 48 L48 48 Z" fill="#10B981" stroke="#064E3B" strokeWidth="2" />
      <path d="M32 52 L48 48 L44 65 L28 65 Z" fill="#34D399" stroke="#064E3B" strokeWidth="2" />
      <path d="M72 48 L88 52 L92 65 L76 65 Z" fill="#34D399" stroke="#064E3B" strokeWidth="2" />
      {/* Belly rim */}
      <rect x="23" y="65" width="74" height="10" rx="5" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" />
      {/* Turtle head */}
      <circle cx="60" cy="74" r="19" fill="#6EE7B7" stroke="#065F46" strokeWidth="2.8" />
      {/* Eyes */}
      <circle cx="52" cy="71" r="3.4" fill="#0F172A" />
      <circle cx="68" cy="71" r="3.4" fill="#0F172A" />
      <circle cx="53" cy="69.8" r="1.2" fill="#FFFFFF" />
      <circle cx="69" cy="69.8" r="1.2" fill="#FFFFFF" />
      <ellipse cx="45" cy="77" rx="3.5" ry="2" fill="#FB7185" opacity="0.55" />
      <ellipse cx="75" cy="77" rx="3.5" ry="2" fill="#FB7185" opacity="0.55" />
      {mood === 'happy' ? (
        <path d="M53 81 Q60 87 67 81" fill="none" stroke="#064E3B" strokeWidth="2.8" strokeLinecap="round" />
      ) : (
        <path d="M54 84 Q60 79 66 84" fill="none" stroke="#064E3B" strokeWidth="2.8" strokeLinecap="round" />
      )}
    </svg>
  );
};

export const BackpackItemSvg: React.FC<{ id: string; className?: string }> = ({ id, className = 'w-16 h-16' }) => {
  switch (id) {
    case 'bottle_reusable':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="31" y="10" width="18" height="8" rx="3" fill="#0F766E" stroke="#134E4A" strokeWidth="2.2" />
          <path d="M35 10 Q40 4 45 10" fill="none" stroke="#134E4A" strokeWidth="2.5" />
          <rect x="25" y="19" width="30" height="50" rx="9" fill="#14B8A6" stroke="#115E59" strokeWidth="2.5" />
          <path d="M33 43 Q40 35 45 43 Q40 52 33 43 Z" fill="#A7F3D0" />
          <rect x="29" y="25" width="4" height="36" rx="2" fill="#FFFFFF" opacity="0.4" />
        </svg>
      );
    case 'tote_bag':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path d="M28 28 C28 13 52 13 52 28" fill="none" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
          <path d="M18 28 L62 28 L66 68 L14 68 Z" rx="6" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M32 48 Q40 38 48 48 Q40 58 32 48 Z" fill="#10B981" stroke="#065F46" strokeWidth="1.8" />
          <line x1="40" y1="42" x2="40" y2="55" stroke="#065F46" strokeWidth="1.8" />
        </svg>
      );
    case 'bamboo_straw':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <g transform="rotate(-25 40 40)">
            <rect x="34" y="10" width="12" height="60" rx="4" fill="#84CC16" stroke="#3F6212" strokeWidth="2.5" />
            <line x1="33" y1="28" x2="47" y2="28" stroke="#3F6212" strokeWidth="3" />
            <line x1="33" y1="49" x2="47" y2="49" stroke="#3F6212" strokeWidth="3" />
            <ellipse cx="40" cy="11" rx="6" ry="2.5" fill="#D9F99D" stroke="#3F6212" strokeWidth="1.8" />
          </g>
          <path d="M53 26 Q65 18 62 32 Q54 34 53 26 Z" fill="#22C55E" stroke="#166534" strokeWidth="2" />
        </svg>
      );
    case 'plastic_bottle':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="33" y="10" width="14" height="7" rx="2" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <path d="M27 25 L33 17 L47 17 L53 25 L53 66 Q53 70 48 70 L32 70 Q27 70 27 66 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.3" />
          <rect x="27" y="37" width="26" height="14" fill="#38BDF8" opacity="0.6" />
          <line x1="32" y1="27" x2="32" y2="62" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
        </svg>
      );
    case 'foam_box':
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <rect x="14" y="32" width="52" height="32" rx="5" fill="#F8FAFC" stroke="#64748B" strokeWidth="2.5" />
          <path d="M12 32 L20 20 L60 20 L68 32 Z" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="16" y1="45" x2="64" y2="45" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      );
    default:
      // plastic_bag
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path
            d="M24 18 C24 12 32 12 32 22 L32 28 L48 28 L48 22 C48 12 56 12 56 18 L62 64 Q62 68 56 68 L24 68 Q18 68 18 64 Z"
            fill="#FCE7F3"
            stroke="#DB2777"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M30 42 Q40 50 50 42" fill="none" stroke="#F472B6" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
};

export const StageBadgeSvg: React.FC<{ stageId: StageId; earned?: boolean; className?: string }> = ({
  stageId,
  earned = true,
  className = 'w-16 h-16',
}) => {
  const palette: Record<StageId, { bg: string; ring: string }> = {
    halong: { bg: '#CCFBF1', ring: '#0D9488' },
    coto: { bg: '#E0F2FE', ring: '#0284C7' },
    binhlieu: { bg: '#FEF3C7', ring: '#D97706' },
    yentu: { bg: '#DCFCE7', ring: '#16A34A' },
  };
  const colors = earned ? palette[stageId] : { bg: '#F1F5F9', ring: '#94A3B8' };

  return (
    <svg viewBox="0 0 90 90" className={className} style={{ opacity: earned ? 1 : 0.6 }}>
      <circle cx="45" cy="45" r="40" fill={colors.bg} stroke={colors.ring} strokeWidth="4" />
      <circle cx="45" cy="45" r="33" fill="none" stroke={colors.ring} strokeWidth="1.5" strokeDasharray="4 3" />
      {stageId === 'halong' && (
        <>
          <path d="M22 58 L33 34 L43 52 L53 28 L68 58 Z" fill={earned ? '#0F766E' : '#94A3B8'} />
          <path d="M18 58 Q45 66 72 58 L68 65 Q45 72 22 65 Z" fill={earned ? '#06B6D4' : '#CBD5E1'} />
          <path d="M46 47 L53 36 L58 47 Z" fill={earned ? '#F59E0B' : '#CBD5E1'} />
        </>
      )}
      {stageId === 'coto' && (
        <>
          <ellipse cx="45" cy="48" rx="18" ry="13" fill={earned ? '#059669' : '#94A3B8'} />
          <circle cx="65" cy="47" r="7" fill={earned ? '#34D399' : '#CBD5E1'} />
          <path d="M18 62 Q45 68 72 62" fill="none" stroke={earned ? '#0284C7' : '#94A3B8'} strokeWidth="4" strokeLinecap="round" />
        </>
      )}
      {stageId === 'binhlieu' && (
        <>
          <path d="M16 62 Q35 28 50 48 Q62 32 74 62 Z" fill={earned ? '#65A30D' : '#94A3B8'} />
          <path d="M44 46 L48 25 M50 48 L56 27 M38 48 L34 29" stroke={earned ? '#FEF3C7' : '#E2E8F0'} strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {stageId === 'yentu' && (
        <>
          <line x1="33" y1="22" x2="33" y2="66" stroke={earned ? '#15803D' : '#94A3B8'} strokeWidth="5" strokeLinecap="round" />
          <line x1="45" y1="18" x2="45" y2="66" stroke={earned ? '#16A34A' : '#94A3B8'} strokeWidth="5" strokeLinecap="round" />
          <line x1="57" y1="24" x2="57" y2="66" stroke={earned ? '#22C55E' : '#94A3B8'} strokeWidth="5" strokeLinecap="round" />
          <path d="M33 34 Q24 27 23 36 Q30 40 33 34 Z" fill={earned ? '#4ADE80' : '#CBD5E1'} />
          <path d="M57 38 Q67 31 68 40 Q60 44 57 38 Z" fill={earned ? '#4ADE80' : '#CBD5E1'} />
        </>
      )}
    </svg>
  );
};
