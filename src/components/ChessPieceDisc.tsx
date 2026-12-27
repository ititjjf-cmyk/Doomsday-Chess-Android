import React from 'react';
import { Lock, Shield, Snowflake, Zap } from 'lucide-react';
import { PieceEffectKind, PieceType, Side } from '../game/chessTypes';
import { getPieceColorForSide, usePieceColors } from '../game/pieceColors';
import {
  PieceSkinId,
  getPieceSkinDef,
  getPieceSkinForSide,
  usePieceSkins,
} from '../game/pieceSkins';
import { ChessRoleGlyph, HeroEmblem } from './HeroEmblem';

interface ChessPieceDiscProps {
  characterId: string;
  side: Side;
  type: PieceType;
  size?: 'xs' | 'sm' | 'board' | 'lg' | 'xl';
  selected?: boolean;
  isRecent?: boolean;
  showRoleBadge?: boolean;
  showLabel?: boolean;
  label?: string;
  hasUnusedAbility?: boolean;
  effectKinds?: PieceEffectKind[];
  skinOverride?: PieceSkinId;
  className?: string;
}

const EMPTY_EFFECTS: PieceEffectKind[] = [];

const PieceSkinOrnament: React.FC<{
  skinId: PieceSkinId;
  isLight: boolean;
  isKing: boolean;
}> = React.memo(({ skinId, isLight, isKing }) => {
  const metal = isLight ? '#d4af37' : '#fde68a';
  const hi = isLight ? '#ffffff' : '#fef9c3';
  const ink = isLight ? 'rgba(15, 23, 42, 0.34)' : 'rgba(255, 255, 255, 0.28)';

  switch (skinId) {
    case 'obsidian-hex':
      return (
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
          <polygon
            points="29,2.5 71,2.5 97.5,29 97.5,71 71,97.5 29,97.5 2.5,71 2.5,29"
            fill="none"
            stroke={metal}
            strokeWidth="2.4"
            opacity="0.92"
          />
          <polygon
            points="31,7 69,7 93,31 93,69 69,93 31,93 7,69 7,31"
            fill="none"
            stroke={hi}
            strokeWidth="1"
            opacity="0.55"
          />
          {/* Corner tactical rivets */}
          {[
            [30, 5.5],
            [70, 5.5],
            [94.5, 30],
            [94.5, 70],
            [70, 94.5],
            [30, 94.5],
            [5.5, 70],
            [5.5, 30],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="1.6" fill={hi} opacity="0.9" />
          ))}
          {isKing && (
            <path d="M36 9 L50 3.5 L64 9" fill="none" stroke="#facc15" strokeWidth="2.2" strokeLinecap="round" />
          )}
        </svg>
      );

    case 'arcane-halo':
      return (
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
          <circle cx="50" cy="50" r="48" fill="none" stroke={metal} strokeWidth="2.2" opacity="0.9" />
          <circle
            cx="50"
            cy="50"
            r="44.2"
            fill="none"
            stroke={hi}
            strokeWidth="1.2"
            strokeDasharray="3.5 3.5"
            opacity="0.72"
          />
          {/* 4-point compass stars at cardinal points */}
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 50 50)`}>
              <polygon points="50,1 52,5.5 50,10 48,5.5" fill={hi} opacity="0.95" />
            </g>
          ))}
          {isKing && (
            <circle cx="50" cy="50" r="46" fill="none" stroke="#fde047" strokeWidth="1.8" opacity="0.7" />
          )}
        </svg>
      );

    case 'prism-diamond':
      return (
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
          <polygon
            points="50,2 87,19 98,50 87,81 50,98 13,81 2,50 13,19"
            fill="none"
            stroke={hi}
            strokeWidth="2.5"
            opacity="0.95"
          />
          <polygon
            points="50,7 83,22 93,50 83,78 50,93 17,78 7,50 17,22"
            fill="none"
            stroke={metal}
            strokeWidth="1.3"
            opacity="0.8"
          />
          {/* Facet bevel lines */}
          <path
            d="M50 2 L50 8 M87 19 L82 23 M98 50 L92 50 M87 81 L82 77 M50 98 L50 92 M13 81 L18 77 M2 50 L8 50 M13 19 L18 23"
            stroke={hi}
            strokeWidth="1.3"
            opacity="0.75"
          />
          {/* Upper-left glass refraction */}
          <polygon points="16,22 48,8 28,36" fill="rgba(255,255,255,0.18)" />
        </svg>
      );

    case 'royal-shield':
      return (
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
          <polygon
            points="10,6.5 50,2 90,6.5 93.5,48 77.5,78.5 50,98 22.5,78.5 6.5,48"
            fill="none"
            stroke={metal}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <polygon
            points="14,10 50,6 86,10 89,47 74.5,75 50,93 25.5,75 11,47"
            fill="none"
            stroke={hi}
            strokeWidth="1.1"
            opacity="0.65"
          />
          {/* Crown finial rivets along top arch */}
          <circle cx="14" cy="10" r="1.8" fill={hi} />
          <circle cx="50" cy="6" r="2.2" fill="#facc15" />
          <circle cx="86" cy="10" r="1.8" fill={hi} />
          {isKing && (
            <path d="M36 6 L43 1 L50 5 L57 1 L64 6" fill="none" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
          )}
        </svg>
      );

    case 'cyber-tek':
      return (
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
          {/* Corner hard-light Tek bracket clamps */}
          <path
            d="M8 26 L8 10 Q8 8 10 8 L26 8 M74 8 L90 8 Q92 8 92 10 L92 26 M92 74 L92 90 Q92 92 90 92 L74 92 M26 92 L10 92 Q8 92 8 90 L8 74"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.6"
            strokeLinecap="round"
            opacity="0.92"
          />
          {/* Segmented circular core ring */}
          <circle
            cx="50"
            cy="50"
            r="43"
            fill="none"
            stroke={hi}
            strokeWidth="1.4"
            strokeDasharray="16 8"
            opacity="0.65"
          />
          {isKing && (
            <polygon points="50,3 54,8 46,8" fill="#38bdf8" />
          )}
        </svg>
      );

    case 'imperial-crest':
    default:
      return (
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 w-full h-full" aria-hidden="true">
          <circle cx="50" cy="50" r="48.2" fill="none" stroke={ink} strokeWidth="1.4" />
          <circle cx="50" cy="50" r="45.2" fill="none" stroke={metal} strokeWidth="1.5" opacity="0.85" />
          {/* Precision 12-hour filigree ticks */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="50"
              y1="2.4"
              x2="50"
              y2={deg % 90 === 0 ? '6.6' : '4.6'}
              stroke={deg % 90 === 0 ? hi : metal}
              strokeWidth={deg % 90 === 0 ? '1.8' : '1.1'}
              strokeLinecap="round"
              opacity={deg % 90 === 0 ? '0.95' : '0.68'}
              transform={`rotate(${deg} 50 50)`}
            />
          ))}
          {isKing && (
            <path
              d="M36 6.5 L42.5 2 L50 5.5 L57.5 2 L64 6.5"
              fill="none"
              stroke="#fde047"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      );
  }
});

export const ChessPieceDisc: React.FC<ChessPieceDiscProps> = React.memo(({
  characterId,
  side,
  type,
  size = 'board',
  selected = false,
  isRecent = false,
  showRoleBadge = true,
  showLabel = false,
  label,
  hasUnusedAbility = false,
  effectKinds = EMPTY_EFFECTS,
  skinOverride,
  className = '',
}) => {
  const pieceColors = usePieceColors();
  const pieceSkins = usePieceSkins();
  const colorDef = getPieceColorForSide(pieceColors, side);
  const skinDef = skinOverride
    ? getPieceSkinDef(skinOverride)
    : getPieceSkinForSide(pieceSkins, side);

  const isShielded = effectKinds.includes('shield') || effectKinds.includes('bulwark');
  const isFrozen = effectKinds.includes('freeze');
  const isCounter = effectKinds.includes('counter');
  const isLocked = effectKinds.includes('lock');

  const sizeClasses: Record<string, string> = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    board: 'h-[88%] max-w-[88%] aspect-square',
    lg: 'w-12 h-12',
    xl: 'w-20 h-20',
  };

  const badgeSizes: Record<string, string> = {
    xs: 'w-3 h-3 -bottom-0.5 -right-0.5',
    sm: 'w-3.5 h-3.5 -bottom-0.5 -right-0.5',
    board: 'w-[28%] h-[28%] max-w-[21px] max-h-[21px] -bottom-[3%] -right-[3%]',
    lg: 'w-4 h-4 -bottom-0.5 -right-0.5',
    xl: 'w-6 h-6 bottom-0 right-0',
  };

  const isCircleSkin = skinDef.frameClass === 'rounded-full';
  const effectGlow = isShielded
    ? '[filter:drop-shadow(0_0_8px_rgba(56,189,248,0.88))]'
    : isFrozen
    ? '[filter:drop-shadow(0_0_8px_rgba(147,197,253,0.85))]'
    : isCounter
    ? '[filter:drop-shadow(0_0_8px_rgba(245,158,11,0.85))]'
    : isLocked
    ? '[filter:drop-shadow(0_0_8px_rgba(192,132,252,0.85))]'
    : selected
    ? 'scale-[1.07] [filter:drop-shadow(0_0_10px_rgba(250,204,21,0.85))]'
    : type === 'k'
    ? '[filter:drop-shadow(0_0_5px_rgba(250,204,21,0.42))]'
    : isCircleSkin
    ? ''
    : '[filter:drop-shadow(0_4px_6px_rgba(0,0,0,0.55))]';

  const ringHighlight = isCircleSkin
    ? isShielded
      ? 'ring-[2.5px] ring-[#38bdf8]'
      : isFrozen
      ? 'ring-[2.5px] ring-[#93c5fd]'
      : isCounter
      ? 'ring-[2.5px] ring-[#f59e0b]'
      : isLocked
      ? 'ring-[2.5px] ring-[#c084fc]'
      : selected
      ? 'ring-2 ring-[#fde047] ring-offset-1 ring-offset-[#081a10]'
      : type === 'k'
      ? colorDef.kingRingClass
      : ''
    : '';

  const glyphCounterRotate = skinDef.badgeShapeClass.includes('rotate-45') ? '-rotate-45' : '';

  return (
    <div
      className={`relative flex items-center justify-center select-none transition-all duration-200 ease-out ${
        sizeClasses[size]
      } ${effectGlow} ${isRecent ? 'piece-drop' : ''} ${className}`}
    >
      {/* Sculpted Collector Medallion Chassis */}
      <div
        className={`relative w-full h-full flex items-center justify-center overflow-hidden ${
          skinDef.frameClass
        } ${colorDef.discClass} ${ringHighlight}`}
      >
        {/* Engraved Inner Bezel + Character Artwork */}
        <div
          className={`relative w-[84%] h-[84%] overflow-hidden flex items-center justify-center shrink-0 ${
            skinDef.innerFrameClass
          } ${colorDef.innerClass} ${isFrozen ? 'opacity-80 saturate-50' : ''}`}
        >
          <HeroEmblem
            characterId={characterId}
            className="w-[96%] h-[96%] block shrink-0"
          />
          {/* Studio glass lens reflection */}
          <span
            className="pointer-events-none absolute inset-0 piece-glass-dome"
            aria-hidden="true"
          />
          {/* Overhead metallic bevel catchlight */}
          <span
            className={`pointer-events-none absolute inset-[2%] border-t ${skinDef.innerFrameClass} ${colorDef.glintClass}`}
            aria-hidden="true"
          />
        </div>

        {/* Crisp Skin Ornament SVG Frame */}
        <PieceSkinOrnament
          skinId={skinDef.id}
          isLight={colorDef.isLight}
          isKing={type === 'k'}
        />
      </div>

      {/* Unused signature ability spark indicator (top-left) */}
      {hasUnusedAbility && size === 'board' && (
        <span
          className={`absolute -top-[3%] -left-[3%] w-[21%] h-[21%] max-w-[14px] max-h-[14px] rounded-full flex items-center justify-center border shadow-sm pointer-events-none ${
            colorDef.sparkClass
          }`}
          aria-hidden="true"
        >
          <Zap className="w-[70%] h-[70%] fill-current" />
        </span>
      )}

      {/* Active Status Corner Indicator (top-right) */}
      {(isShielded || isFrozen || isLocked) && size === 'board' && (
        <span
          className={`absolute -top-[3%] -right-[3%] w-[25%] h-[25%] max-w-[18px] max-h-[18px] rounded-full flex items-center justify-center border shadow-md pointer-events-none ${
            isShielded
              ? 'bg-[#0284c7] border-[#e0f2fe] text-white'
              : isFrozen
              ? 'bg-[#1d4ed8] border-[#dbeafe] text-[#e0f2fe]'
              : 'bg-[#7e22ce] border-[#f3e8ff] text-white'
          }`}
          aria-hidden="true"
        >
          {isShielded ? (
            <Shield className="w-[65%] h-[65%]" />
          ) : isFrozen ? (
            <Snowflake className="w-[65%] h-[65%]" />
          ) : (
            <Lock className="w-[65%] h-[65%]" />
          )}
        </span>
      )}

      {/* Chess Role Corner Crest Badge */}
      {showRoleBadge && (
        <span
          className={`absolute flex items-center justify-center shadow-md border ${
            skinDef.badgeShapeClass
          } ${badgeSizes[size]} ${colorDef.badgeClass}`}
          aria-hidden="true"
        >
          <ChessRoleGlyph type={type} className={`w-[68%] h-[68%] ${glyphCounterRotate}`} />
        </span>
      )}

      {/* Optional micro-label directly beneath on larger cards */}
      {showLabel && label && (
        <span
          className={`absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold tracking-tight px-1 rounded ${
            colorDef.labelClass
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
});
