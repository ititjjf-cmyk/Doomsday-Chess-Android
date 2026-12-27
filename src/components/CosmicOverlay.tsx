import React from 'react';
import { createPortal } from 'react-dom';
import { MapTheme, SquareCoord } from '../game/chessTypes';
import {
  CosmicBurnTrail,
  CosmicCinematicEvent,
  CosmicCrater,
  CosmicSkeletonRemains,
} from '../game/cosmicEntities';
import { getCharacterQuote } from '../game/characterVoices';
import { ChessPieceDisc } from './ChessPieceDisc';
import { HeroEmblem } from './HeroEmblem';
import { getLocalizedCosmic, useI18n } from '../game/i18n';
import {
  SculptedSigilRing,
} from './spectacleGeometry';

interface CosmicFieldMarksProps {
  craters: CosmicCrater[];
  burnTrails: CosmicBurnTrail[];
  skeletonRemains?: CosmicSkeletonRemains[];
  flipped: boolean;
}

interface CosmicBoardEffectsProps {
  event: CosmicCinematicEvent | null;
  flipped: boolean;
  mapTheme?: MapTheme;
}

function getSquarePercent(coord: SquareCoord, flipped: boolean): { x: number; y: number } {
  const vr = flipped ? 7 - coord.row : coord.row;
  const vc = flipped ? 7 - coord.col : coord.col;
  return { x: vc * 12.5 + 6.25, y: vr * 12.5 + 6.25 };
}

const STAR_SEEDS = [
  { x: 11, y: 14, s: 2.2, d: 0 },
  { x: 24, y: 8, s: 1.6, d: 120 },
  { x: 38, y: 19, s: 2.8, d: 60 },
  { x: 52, y: 9, s: 1.8, d: 210 },
  { x: 67, y: 16, s: 2.5, d: 90 },
  { x: 82, y: 11, s: 2.0, d: 150 },
  { x: 91, y: 24, s: 2.4, d: 30 },
  { x: 8, y: 39, s: 1.7, d: 260 },
  { x: 29, y: 46, s: 2.0, d: 180 },
  { x: 74, y: 41, s: 2.6, d: 110 },
  { x: 88, y: 58, s: 1.9, d: 240 },
  { x: 16, y: 69, s: 2.3, d: 140 },
  { x: 34, y: 82, s: 2.0, d: 80 },
  { x: 58, y: 76, s: 2.7, d: 200 },
  { x: 79, y: 85, s: 1.8, d: 50 },
  { x: 93, y: 72, s: 2.2, d: 170 },
];

const CinemaLetterbox: React.FC<{ durationMs: number; accentColor: string }> = () => null;

const CosmicScreenEclipse: React.FC<{
  className: string;
  background: string;
  animationDuration?: string;
}> = ({ className, background, animationDuration }) => {
  const style: React.CSSProperties = animationDuration
    ? { background, animationDuration }
    : { background };
  return (
    <>
      <div className={`absolute inset-0 ${className} pointer-events-none`} style={style} />
      {typeof document !== 'undefined' &&
        createPortal(
          <div className={`fixed inset-0 z-[9] ${className} pointer-events-none`} style={style} />,
          document.body
        )}
    </>
  );
};

export const CosmicFieldMarks: React.FC<CosmicFieldMarksProps> = React.memo(
  ({ craters, burnTrails, skeletonRemains = [], flipped }) => {
    if (
      craters.length === 0 &&
      burnTrails.length === 0 &&
      skeletonRemains.length === 0
    ) {
      return null;
    }

    return (
      <div className="absolute inset-0 pointer-events-none z-[7] overflow-hidden">
        {/* Persistent 10-second Cosmic Craters left by Galactus */}
        {craters.map((crater) => {
          const pt = getSquarePercent(crater.coord, flipped);
          return (
            <div
              key={`crater-${crater.id}`}
              className="absolute w-[18%] h-[18%] cosmic-crater-fade"
              style={{
                left: `${pt.x}%`,
                top: `${pt.y}%`,
              }}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                <defs>
                  <radialGradient id={`cg-${crater.id}`} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#04010a" stopOpacity="0.98" />
                    <stop offset="48%" stopColor="#2e1065" stopOpacity="0.86" />
                    <stop offset="78%" stopColor="#9333ea" stopOpacity="0.54" />
                    <stop offset="100%" stopColor="#9333ea" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id={`cg-rim-${crater.id}`} cx="38%" cy="34%" r="60%">
                    <stop offset="0%" stopColor="#f5d0fe" stopOpacity="0.55" />
                    <stop offset="55%" stopColor="#7e22ce" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.88" />
                  </radialGradient>
                </defs>
                <circle cx="50" cy="50" r="49" fill={`url(#cg-${crater.id})`} />
                {/* 3D sculpted fractured crater rim */}
                <polygon
                  points="50,15 68,20 82,34 86,52 77,72 60,84 40,84 22,72 14,52 19,32 33,20"
                  fill={`url(#cg-rim-${crater.id})`}
                  stroke="#c084fc"
                  strokeWidth="1.8"
                  strokeOpacity="0.85"
                />
                <ellipse cx="50" cy="50" rx="26" ry="23" fill="rgba(5, 1, 12, 0.94)" stroke="#a855f7" strokeWidth="2.1" />
                <ellipse cx="50" cy="50" rx="15" ry="13" fill="#020006" stroke="#e9d5ff" strokeWidth="1.2" strokeDasharray="5 3" />
                {/* Branching glowing tectonic fissures */}
                <g fill="none" strokeLinecap="round">
                  <path d="M50 50 L26 22 L10 14 M26 22 L18 32" stroke="#c084fc" strokeWidth="2.2" />
                  <path d="M50 50 L75 24 L94 14 M75 24 L84 35" stroke="#e879f9" strokeWidth="2.0" />
                  <path d="M50 50 L79 74 L95 86 M79 74 L68 86" stroke="#a855f7" strokeWidth="2.2" />
                  <path d="M50 50 L22 77 L6 89 M22 77 L34 88" stroke="#d8b4fe" strokeWidth="1.9" />
                  <path d="M50 50 L50 15 L43 4 M50 15 L58 6" stroke="#f3e8ff" strokeWidth="1.6" />
                  <path d="M50 50 L53 84 L59 95" stroke="#a855f7" strokeWidth="1.8" />
                  <path d="M50 50 L14 48 L3 52" stroke="#f3e8ff" strokeWidth="1.5" />
                  <path d="M50 50 L85 48 L97 44" stroke="#f3e8ff" strokeWidth="1.5" />
                </g>
                {/* Floating pulverized rock crumbs */}
                <polygon points="18,18 22,16 24,21 19,23" fill="#e9d5ff" opacity="0.85" />
                <polygon points="82,22 86,20 87,24 83,26" fill="#c084fc" opacity="0.85" />
                <polygon points="78,80 83,78 84,83 79,84" fill="#d8b4fe" opacity="0.8" />
                <polygon points="20,76 24,74 25,79 19,80" fill="#a855f7" opacity="0.8" />
              </svg>
            </div>
          );
        })}

        {/* Persistent 10-second Scorched Burn Trails left by God Emperor Doom's spinning beam */}
        {burnTrails.map((trail) => {
          const fromPt = getSquarePercent(trail.fromCoord, flipped);
          const toPt = getSquarePercent(trail.toCoord, flipped);
          const dx = toPt.x - fromPt.x;
          const dy = toPt.y - fromPt.y;
          const dist = Math.max(8, Math.hypot(dx, dy));
          const steps = Math.max(5, Math.round(dist / 9));
          const burnSpots = Array.from({ length: steps }, (_, i) => {
            const t = (i + 1) / (steps + 0.35);
            const perp = (i % 2 === 0 ? 1 : -1) * 1.15;
            const nx = dist > 0 ? -dy / dist : 0;
            const ny = dist > 0 ? dx / dist : 0;
            return {
              x: fromPt.x + dx * t + nx * perp,
              y: fromPt.y + dy * t + ny * perp,
              r: 2.1 + (i % 3) * 0.72,
            };
          });

          return (
            <svg
              key={`burn-${trail.id}`}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full cosmic-burn-fade"
            >
              <line
                x1={fromPt.x}
                y1={fromPt.y}
                x2={toPt.x}
                y2={toPt.y}
                stroke="rgba(6, 4, 10, 0.85)"
                strokeWidth="6.2"
                strokeLinecap="round"
              />
              <line
                x1={fromPt.x}
                y1={fromPt.y}
                x2={toPt.x}
                y2={toPt.y}
                stroke="#6ee7b7"
                strokeWidth="2.4"
                strokeDasharray="5 3.5"
                strokeLinecap="round"
                opacity="0.7"
              />
              <line
                x1={fromPt.x}
                y1={fromPt.y}
                x2={toPt.x}
                y2={toPt.y}
                stroke="#ffffff"
                strokeWidth="1.0"
                strokeDasharray="2.5 5"
                strokeLinecap="round"
                opacity="0.82"
              />
              {burnSpots.map((spot, idx) => (
                <g key={idx}>
                  <circle cx={spot.x} cy={spot.y} r={spot.r * 1.38} fill="rgba(8, 12, 16, 0.76)" />
                  <circle cx={spot.x} cy={spot.y} r={spot.r * 0.65} fill="rgba(110, 231, 183, 0.65)" />
                </g>
              ))}
              <circle cx={toPt.x} cy={toPt.y} r="6.2" fill="rgba(4, 6, 10, 0.88)" stroke="#6ee7b7" strokeWidth="1.3" />
              <circle cx={toPt.x} cy={toPt.y} r="2.9" fill="rgba(255, 255, 255, 0.82)" />
            </svg>
          );
        })}

        {/* Persistent 10-second Fallen Bones left on the spot by God Emperor Doom's Reality Rip */}
        {skeletonRemains.map((rem) => {
          const pt = getSquarePercent(rem.coord, flipped);
          return (
            <div
              key={`bones-${rem.id}`}
              className="absolute w-[15%] h-[15%] cosmic-bones-drop"
              style={{
                left: `${pt.x}%`,
                top: `${pt.y}%`,
              }}
            >
              <svg viewBox="0 0 110 110" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id={`bone-g-${rem.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="55%" stopColor="#e2e8f0" />
                    <stop offset="100%" stopColor="#94a3b8" />
                  </linearGradient>
                  <radialGradient id={`bone-aura-${rem.id}`} cx="50%" cy="62%" r="48%">
                    <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.24" />
                    <stop offset="65%" stopColor="#0f172a" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {/* Soft contact shadow (zero burn marks) */}
                <ellipse cx="55" cy="74" rx="42" ry="18" fill={`url(#bone-aura-${rem.id})`} />
                <ellipse cx="55" cy="78" rx="34" ry="9" fill="rgba(2, 6, 12, 0.58)" />

                {/* Sculpted fallen Femur #1 (with rounded condyles) */}
                <g transform="translate(20, 72) rotate(-22)">
                  <path d="M4 -3 L44 -2.5 L44 2.5 L4 3 Z" fill={`url(#bone-g-${rem.id})`} stroke="#475569" strokeWidth="0.9" />
                  <circle cx="3" cy="-2.8" r="3.4" fill="#f8fafc" stroke="#64748b" strokeWidth="0.8" />
                  <circle cx="3" cy="2.8" r="3.2" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.8" />
                  <circle cx="45" cy="-2.4" r="3.2" fill="#f8fafc" stroke="#64748b" strokeWidth="0.8" />
                  <circle cx="45" cy="2.6" r="3.0" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.8" />
                </g>

                {/* Sculpted fallen Femur #2 */}
                <g transform="translate(46, 80) rotate(-14)">
                  <path d="M4 -2.6 L42 -2.2 L42 2.2 L4 2.6 Z" fill={`url(#bone-g-${rem.id})`} stroke="#475569" strokeWidth="0.9" />
                  <circle cx="3" cy="-2.5" r="3.1" fill="#f8fafc" stroke="#64748b" strokeWidth="0.8" />
                  <circle cx="3" cy="2.5" r="3.0" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.8" />
                  <circle cx="43" cy="-2.3" r="3.1" fill="#f8fafc" stroke="#64748b" strokeWidth="0.8" />
                  <circle cx="43" cy="2.3" r="2.9" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.8" />
                </g>

                {/* Broken rib cage arcs & spine vertebrae fragments */}
                <g fill="none" stroke={`url(#bone-g-${rem.id})`} strokeLinecap="round">
                  <path d="M32 62 Q48 48 64 60" strokeWidth="3.2" />
                  <path d="M37 68 Q51 56 66 66" strokeWidth="2.8" />
                  <path d="M44 74 Q56 65 68 73" strokeWidth="2.4" />
                  <path d="M72 64 Q82 54 90 66" strokeWidth="2.5" />
                </g>
                {/* Pelvis wing fragment */}
                <path
                  d="M66 64 C72 56 86 58 88 68 C86 73 76 74 71 71 Z"
                  fill={`url(#bone-g-${rem.id})`}
                  stroke="#64748b"
                  strokeWidth="0.9"
                />
                <ellipse cx="78" cy="65" rx="3" ry="2.2" fill="#1e293b" opacity="0.72" />

                {/* Detailed Anatomically Shaded Fallen Skull tilted on its cheek */}
                <g transform="translate(30, 18) rotate(-14)">
                  {/* Subtle emerald rim glow behind skull */}
                  <ellipse cx="22" cy="24" rx="22" ry="21" fill="#6ee7b7" opacity="0.16" />
                  {/* Cranium + Cheekbones + Maxilla */}
                  <path
                    d="M22 3 C9 3 2 12 3 23 C3.5 29 6.5 32 9 34 L8 39 L12 43 L14 49 L30 49 L32 43 L36 39 L35 34 C37.5 32 40.5 29 41 23 C42 12 35 3 22 3 Z"
                    fill={`url(#bone-g-${rem.id})`}
                    stroke="#6ee7b7"
                    strokeWidth="1.4"
                  />
                  {/* Temporal shade contour & cranium highlight */}
                  <path d="M8 14 C10 7 18 5 25 6 C17 9 12 13 11 20 Z" fill="#ffffff" opacity="0.75" />
                  <path d="M5 24 C7 29 10 31 13 31" fill="none" stroke="#94a3b8" strokeWidth="1.3" strokeLinecap="round" />
                  <path d="M39 24 C37 29 34 31 31 31" fill="none" stroke="#94a3b8" strokeWidth="1.3" strokeLinecap="round" />
                  {/* Hairline crack on cranium */}
                  <path d="M27 8 L24 14 L26 18" fill="none" stroke="#64748b" strokeWidth="0.9" strokeLinecap="round" />
                  {/* Deep recessed eye sockets with brow shadow */}
                  <ellipse cx="14.5" cy="23" rx="4.8" ry="5.4" fill="#0f172a" />
                  <ellipse cx="29.5" cy="23" rx="4.8" ry="5.4" fill="#0f172a" />
                  <ellipse cx="13.8" cy="22.4" rx="1.2" ry="1.4" fill="#6ee7b7" opacity="0.5" />
                  <ellipse cx="28.8" cy="22.4" rx="1.2" ry="1.4" fill="#6ee7b7" opacity="0.5" />
                  {/* Nasal aperture */}
                  <path d="M22 28 L18.5 35 L22 34 L25.5 35 Z" fill="#0f172a" />
                  {/* Teeth & jaw line */}
                  <path d="M13 40 H31" stroke="#475569" strokeWidth="1.2" />
                  <path d="M16 40 V48 M19.5 40 V48 M23 40 V48 M26.5 40 V48 M30 40 V47" stroke="#334155" strokeWidth="1.2" />
                </g>
              </svg>
            </div>
          );
        })}
      </div>
    );
  }
);

export const CosmicBoardEffects: React.FC<CosmicBoardEffectsProps> = ({
  event,
  flipped,
  mapTheme = 'classic',
}) => {
  if (!event) return null;
  const targetPt = getSquarePercent(event.targetCoord, flipped);
  const isSpaceMap = mapTheme === 'space';

  const lokiPos = {
    x: targetPt.x > 50 ? 22 : 78,
    y: targetPt.y > 50 ? 28 : 72,
  };

  const cutMid =
    event.entityId === 'loki-god-of-stories'
      ? {
          x: (lokiPos.x + targetPt.x) / 2,
          y: (lokiPos.y + targetPt.y) / 2,
        }
      : null;

  return (
    <div className="absolute inset-0 pointer-events-none z-50 overflow-visible">
      {/* 1. GALACTUS (3600ms): Cosmic Eclipse -> Towering Horned Silhouette -> Meteor Slam -> 2s Stand -> Event Horizon Portal */}
      {event.entityId === 'galactus' && (
        <React.Fragment key={`gal-${event.id}`}>
          {/* Full-screen deep interstellar violet-black eclipse */}
          <CosmicScreenEclipse
            className="cosmic-eclipse-bg"
            background="radial-gradient(circle at 50% 50%, rgba(147,51,234,0.42) 0%, rgba(28,8,52,0.72) 52%, rgba(4,1,12,0.88) 100%)"
            animationDuration="3600ms"
          />

          {/* Shimmering cosmic starfield */}
          {STAR_SEEDS.map((st, i) => (
            <span
              key={`gal-star-${i}`}
              className="absolute rounded-full bg-white cosmic-star-twinkle"
              style={{
                left: `${st.x}%`,
                top: `${st.y}%`,
                width: `${st.s}px`,
                height: `${st.s}px`,
                boxShadow: '0 0 8px #e9d5ff',
                animationDelay: `${st.d}ms`,
              }}
            />
          ))}

          {/* Towering Sculpted Armored Galactus Silhouette watching from the void above */}
          <div
            className="absolute w-[66%] h-[60%] left-1/2 top-[2%] -translate-x-1/2 cosmic-galactus-titan"
          >
            <svg viewBox="0 0 280 220" className="w-full h-full overflow-visible">
              <defs>
                <radialGradient id={`gt-aura-${event.id}`} cx="50%" cy="46%" r="50%">
                  <stop offset="0%" stopColor="#d946ef" stopOpacity="0.34" />
                  <stop offset="58%" stopColor="#6b21a8" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#0f0321" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`gt-helm-${event.id}`} x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#e879f9" stopOpacity="0.92" />
                  <stop offset="45%" stopColor="#7e22ce" stopOpacity="0.86" />
                  <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id={`gt-armor-${event.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.55" />
                  <stop offset="50%" stopColor="#581c87" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#090316" stopOpacity="0.05" />
                </linearGradient>
              </defs>
              {/* Soft cosmic nebula halo */}
              <ellipse cx="140" cy="108" rx="134" ry="102" fill={`url(#gt-aura-${event.id})`} />
              {/* Towering armored shoulders & collar plates */}
              <path
                d="M28 214 L48 166 L98 152 L140 168 L182 152 L232 166 L252 214 Z"
                fill={`url(#gt-armor-${event.id})`}
                stroke="#a855f7"
                strokeWidth="1.6"
                strokeOpacity="0.5"
              />
              <path d="M96 154 L140 198 L184 154" fill="none" stroke="#e879f9" strokeWidth="2.2" strokeOpacity="0.65" />
              {/* Outer giant faceted Galactus horns */}
              <path
                d="M140 16 L168 42 L248 6 L232 82 L192 108 L198 158 L140 190 L82 158 L88 108 L48 82 L32 6 L112 42 Z"
                fill={`url(#gt-helm-${event.id})`}
                stroke="#f5d0fe"
                strokeWidth="2.2"
                strokeOpacity="0.78"
              />
              {/* Horn metallic bevel ridges */}
              <path d="M40 14 L88 74 L106 86 M240 14 L192 74 L174 86" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.5" />
              <path d="M62 24 L112 48 M218 24 L168 48" fill="none" stroke="#38bdf8" strokeWidth="1.4" strokeOpacity="0.55" />
              {/* Center helmet crest jewel */}
              <polygon points="140,26 154,54 140,80 126,54" fill="#c084fc" stroke="#f5d0fe" strokeWidth="1.4" />
              {/* Chin/faceplate dark armored visor */}
              <path
                d="M102 80 L178 80 L172 138 L140 160 L108 138 Z"
                fill="rgba(7,2,18,0.92)"
                stroke="#a855f7"
                strokeWidth="1.6"
              />
              {/* Cheekplate seams */}
              <path d="M108 122 L128 130 M172 122 L152 130 M130 148 H150" fill="none" stroke="#6b21a8" strokeWidth="1.6" />
              {/* Blazing glowing cosmic eyes with cross flare */}
              <ellipse cx="121" cy="110" rx="18" ry="8" fill="#e879f9" opacity="0.34" />
              <ellipse cx="159" cy="110" rx="18" ry="8" fill="#e879f9" opacity="0.34" />
              <polygon points="107,104 134,108 128,116 109,112" fill="#f5d0fe" />
              <polygon points="173,104 146,108 152,116 171,112" fill="#f5d0fe" />
              <line x1="94" y1="110" x2="140" y2="110" stroke="#ffffff" strokeWidth="1.2" opacity="0.7" />
              <line x1="140" y1="110" x2="186" y2="110" stroke="#ffffff" strokeWidth="1.2" opacity="0.7" />
              <circle cx="122" cy="110" r="2.8" fill="#ffffff" />
              <circle cx="158" cy="110" r="2.8" fill="#ffffff" />
            </svg>
          </div>

          {/* Vertical descent gravity streak (no blur filter — smooth gradient cone) */}
          <div
            className="absolute top-0 w-[11%] h-[55%] cosmic-galactus-streak"
            style={{
              left: `${targetPt.x}%`,
              background:
                'linear-gradient(180deg, rgba(168,85,247,0) 0%, rgba(192,132,252,0.52) 55%, rgba(255,255,255,0.92) 100%)',
            }}
          />

          {/* Pulsing target gravity lock ring */}
          <div
            className="absolute w-[24%] h-[24%] rounded-full border-2 cosmic-target-lock"
            style={{
              left: `${targetPt.x}%`,
              top: `${targetPt.y}%`,
              borderColor: '#e879f9',
              boxShadow: '0 0 24px rgba(192,132,252,0.85), inset 0 0 18px rgba(168,85,247,0.55)',
            }}
          />

          {/* Crushed target piece underneath */}
          <div
            className="absolute w-[12.5%] h-[12.5%] flex items-center justify-center cosmic-galactus-crush"
            style={{ left: `${targetPt.x}%`, top: `${targetPt.y}%` }}
          >
            <ChessPieceDisc
              characterId={event.victim.characterId}
              side={event.victim.side}
              type={event.victim.type}
              size="board"
              showRoleBadge={false}
            />
          </div>

          {/* Detailed Accretion-Disk Event Horizon Exit Portal */}
          <div
            className="absolute w-[36%] h-[36%] cosmic-galactus-portal"
            style={{
              left: `${targetPt.x}%`,
              top: `${targetPt.y}%`,
            }}
          >
            <svg viewBox="0 0 160 160" className="w-full h-full overflow-visible">
              <defs>
                <radialGradient id={`gp-${event.id}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#030008" />
                  <stop offset="40%" stopColor="#2e1065" />
                  <stop offset="68%" stopColor="#c026d3" stopOpacity="0.88" />
                  <stop offset="86%" stopColor="#e879f9" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="transparent" />
                </radialGradient>
              </defs>
              <circle cx="80" cy="80" r="76" fill={`url(#gp-${event.id})`} />
              {/* Spiraling vortex plasma arms */}
              <path d="M80 12 C128 16 148 56 132 96" fill="none" stroke="#f5d0fe" strokeWidth="3.2" strokeLinecap="round" opacity="0.82" />
              <path d="M80 148 C32 144 12 104 28 64" fill="none" stroke="#e879f9" strokeWidth="3.2" strokeLinecap="round" opacity="0.82" />
              <path d="M18 80 C24 38 62 18 104 28" fill="none" stroke="#38bdf8" strokeWidth="2.0" strokeLinecap="round" opacity="0.7" />
              <circle cx="80" cy="80" r="62" fill="none" stroke="#f5d0fe" strokeWidth="3.0" strokeDasharray="18 8 4 8" />
              <circle cx="80" cy="80" r="46" fill="none" stroke="#e879f9" strokeWidth="2.4" strokeDasharray="12 6" />
              <circle cx="80" cy="80" r="30" fill="#030008" stroke="#ffffff" strokeWidth="1.8" strokeDasharray="8 5" />
            </svg>
          </div>

          {/* Galactus Cosmic Piece slamming down & standing menacingly */}
          <div
            className="absolute w-[16%] h-[16%] flex items-center justify-center cosmic-galactus-piece"
            style={{
              left: `${targetPt.x}%`,
              top: `${targetPt.y}%`,
            }}
          >
            <ChessPieceDisc
              characterId="galactus"
              side={event.side}
              type="k"
              size="board"
              showRoleBadge={false}
            />
          </div>

          <CinemaLetterbox durationMs={3600} accentColor="rgba(192,132,252,0.72)" />
        </React.Fragment>
      )}

      {/* 2. SILVER SURFER (SHALLA-BAL, 2500ms): Interstellar Warp -> Curved Silky S-Wave Ride -> Silver Snatch Flash -> Hyperspace Exit */}
      {event.entityId === 'shalla-bal' && (
        <React.Fragment key={`surfer-${event.id}`}>
          {/* Deep cosmic indigo night backdrop */}
          <CosmicScreenEclipse
            className="cosmic-eclipse-bg"
            background="linear-gradient(180deg, rgba(6,14,34,0.84) 0%, rgba(12,38,76,0.52) 50%, rgba(4,9,24,0.86) 100%)"
            animationDuration="2800ms"
          />

          {/* Horizontal hyperspace warp speed lines rushing across the field */}
          {[14, 28, 42, 56, 70, 84].map((topPct, i) => (
            <span
              key={`warp-${i}`}
              className="absolute h-[2px] rounded-full cosmic-warp-line"
              style={{
                top: `${topPct}%`,
                width: `${28 + (i % 3) * 14}%`,
                background: i % 2 === 0
                  ? 'linear-gradient(90deg, transparent, #ffffff, #38bdf8, transparent)'
                  : 'linear-gradient(90deg, transparent, #7dd3fc, #e2e8f0, transparent)',
                animationDelay: `${i * 75}ms`,
              }}
            />
          ))}

          {/* Snatched victim piece */}
          <div
            className="absolute w-[12.5%] h-[12.5%] flex items-center justify-center cosmic-surfer-victim"
            style={
              {
                top: `${targetPt.y}%`,
                '--target-x': `${targetPt.x}%`,
              } as React.CSSProperties
            }
          >
            <ChessPieceDisc
              characterId={event.victim.characterId}
              side={event.victim.side}
              type={event.victim.type}
              size="board"
              showRoleBadge={false}
            />
          </div>

          {/* Shalla-Bal riding her gleaming sculpted liquid-chrome surfboard */}
          <div
            className="absolute w-[24%] h-[19%] flex flex-col items-center justify-center cosmic-surfer-ride"
            style={
              {
                top: `${targetPt.y}%`,
                '--target-x': `${targetPt.x}%`,
              } as React.CSSProperties
            }
          >
            <div className="w-[62%] aspect-square -mb-2 z-10">
              <ChessPieceDisc
                characterId="shalla-bal"
                side={event.side}
                type="q"
                size="board"
                showRoleBadge={false}
              />
            </div>
            <svg viewBox="0 0 180 46" className="w-full h-[32%] overflow-visible">
              <defs>
                <linearGradient id={`sb-${event.id}`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="30%" stopColor="#f1f5f9" />
                  <stop offset="62%" stopColor="#94a3b8" />
                  <stop offset="86%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#e0f2fe" />
                </linearGradient>
                <linearGradient id={`sb-trail-${event.id}`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
                  <stop offset="40%" stopColor="#7dd3fc" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Soft outer cosmic glow halo */}
              <ellipse cx="82" cy="24" rx="82" ry="14" fill="#38bdf8" opacity="0.22" />
              {/* Billowing plasma slipstream ribbons */}
              <path d="M126 16 Q168 6 226 12 Q178 18 128 24 Z" fill={`url(#sb-trail-${event.id})`} />
              <path d="M126 24 Q174 34 220 30 Q168 24 126 20 Z" fill={`url(#sb-trail-${event.id})`} opacity="0.78" />
              <line x1="132" y1="12" x2="218" y2="6" stroke="#ffffff" strokeWidth="2.0" strokeLinecap="round" opacity="0.88" />
              <line x1="134" y1="30" x2="216" y2="33" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" opacity="0.82" />
              {/* Sleek sculpted chrome surfboard with dorsal fin & beveled reflection */}
              <path
                d="M2 23 C26 4 108 3 150 20 C114 38 28 38 2 23 Z"
                fill={`url(#sb-${event.id})`}
                stroke="#ffffff"
                strokeWidth="2.2"
              />
              <path d="M16 21 C44 10 96 10 132 19 C96 23 44 23 16 21 Z" fill="#ffffff" opacity="0.82" />
              <path d="M36 27 C62 32 102 31 128 24" fill="none" stroke="#0284c7" strokeWidth="1.8" opacity="0.6" />
              {/* Stabilizer fins */}
              <path d="M104 31 L122 44 L90 32 Z" fill="#bae6fd" stroke="#ffffff" strokeWidth="1" />
              <path d="M114 14 L126 6 L102 12 Z" fill="#e0f2fe" opacity="0.88" />
              {/* Nose star gleam */}
              <polygon points="4,23 12,21 15,14 18,21 26,23 18,25 15,32 12,25" fill="#ffffff" opacity="0.92" />
            </svg>
          </div>

          <CinemaLetterbox durationMs={2500} accentColor="rgba(125,211,252,0.72)" />
        </React.Fragment>
      )}

      {/* 3. LOKI GOD OF STORIES (3000ms): End of Time Void -> Luminous Yggdrasil Tree -> Razor Severance -> Temporal Dust Unravel */}
      {event.entityId === 'loki-god-of-stories' && cutMid && (
        <React.Fragment key={`loki-${event.id}`}>
          <CosmicScreenEclipse
            className="cosmic-eclipse-bg"
            background={`radial-gradient(circle at ${lokiPos.x}% ${lokiPos.y}%, rgba(34,197,94,0.46) 0%, rgba(5,32,20,0.82) 52%, rgba(2,8,6,0.92) 100%)`}
            animationDuration="3200ms"
          />

          {/* Floating golden-emerald End-of-Time rune dust */}
          {STAR_SEEDS.slice(0, 14).map((st, i) => (
            <span
              key={`loki-mote-${i}`}
              className="absolute rounded-full vfx-ember-rise"
              style={{
                left: `${st.x}%`,
                top: `${st.y}%`,
                width: `${st.s + 2}px`,
                height: `${st.s + 2}px`,
                background: i % 2 === 0 ? '#4ade80' : '#facc15',
                boxShadow: `0 0 10px ${i % 2 === 0 ? '#22c55e' : '#fde047'}`,
                animationDelay: `${st.d * 1.4}ms`,
                animationDuration: '2400ms',
              }}
            />
          ))}

          {/* Luminous Yggdrasil Multiverse Tree & Severed Target Timeline */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full cosmic-loki-branches"
          >
            {/* Glowing tree halo */}
            {[
              `M ${lokiPos.x} ${lokiPos.y} Q ${(lokiPos.x + 8) / 2} 14, 6 4`,
              `M ${lokiPos.x} ${lokiPos.y} Q ${(lokiPos.x + 92) / 2} 12, 94 6`,
              `M ${lokiPos.x} ${lokiPos.y} Q ${(lokiPos.x + 12) / 2} 88, 8 95`,
              `M ${lokiPos.x} ${lokiPos.y} Q ${(lokiPos.x + 88) / 2} 86, 94 94`,
              `M ${lokiPos.x} ${lokiPos.y} Q 50 ${lokiPos.y > 50 ? 18 : 82}, ${lokiPos.x > 50 ? 4 : 96} 48`,
              `M ${lokiPos.x} ${lokiPos.y} Q ${lokiPos.x + (lokiPos.x > 50 ? -18 : 18)} 50, ${lokiPos.x > 50 ? 8 : 92} 26`,
            ].map((d, idx) => (
              <g key={`tree-b-${idx}`}>
                <path d={d} fill="none" stroke={idx % 2 === 0 ? '#22c55e' : '#16a34a'} strokeWidth="2.8" opacity="0.38" />
                <path d={d} fill="none" stroke={idx % 3 === 0 ? '#fde047' : '#86efac'} strokeWidth="1.2" opacity="0.88" />
              </g>
            ))}

            {/* Target timeline branch: illuminates gold-white before getting sliced */}
            <path
              d={`M ${lokiPos.x} ${lokiPos.y} Q ${cutMid.x + 6} ${cutMid.y - 7}, ${targetPt.x} ${targetPt.y}`}
              fill="none"
              stroke="#16a34a"
              strokeWidth="6.2"
              strokeLinecap="round"
              opacity="0.45"
              pathLength={100}
              className="cosmic-loki-cut-branch"
            />
            <path
              d={`M ${lokiPos.x} ${lokiPos.y} Q ${cutMid.x + 6} ${cutMid.y - 7}, ${targetPt.x} ${targetPt.y}`}
              fill="none"
              stroke="#4ade80"
              strokeWidth="3.2"
              strokeLinecap="round"
              pathLength={100}
              className="cosmic-loki-cut-branch"
            />
            <path
              d={`M ${lokiPos.x} ${lokiPos.y} Q ${cutMid.x + 6} ${cutMid.y - 7}, ${targetPt.x} ${targetPt.y}`}
              fill="none"
              stroke="#fef9c3"
              strokeWidth="1.2"
              strokeLinecap="round"
              pathLength={100}
              className="cosmic-loki-cut-branch"
            />

          </svg>

          {/* Ornate Golden Horned Halo radiating behind Loki */}
          <div
            className="absolute w-[34%] h-[34%] vfx-portal-spin"
            style={{
              left: `${lokiPos.x}%`,
              top: `${lokiPos.y}%`,
              animationDuration: '3200ms',
            }}
          >
            <svg viewBox="0 0 140 140" className="w-full h-full overflow-visible">
              <circle cx="70" cy="70" r="64" fill="#22c55e" opacity="0.16" />
              <circle cx="70" cy="70" r="56" fill="none" stroke="#facc15" strokeWidth="2.6" strokeDasharray="12 5 2 5" />
              <circle cx="70" cy="70" r="44" fill="none" stroke="#4ade80" strokeWidth="2.0" />
              {/* Sculpted twin curved Loki crown horns */}
              <path d="M30 88 C20 44 38 14 70 46 C102 14 120 44 110 88 C98 58 84 52 70 60 C56 52 42 58 30 88 Z" fill="rgba(250,204,21,0.28)" stroke="#fde047" strokeWidth="2.4" />
              <path d="M38 78 C32 48 44 28 70 50 C96 28 108 48 102 78" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.7" />
              <circle cx="70" cy="36" r="4" fill="#4ade80" stroke="#fef08a" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Victim piece unraveling into glowing timeline dust */}
          <div
            className="absolute w-[12.5%] h-[12.5%] flex items-center justify-center cosmic-loki-erase"
            style={{
              left: `${targetPt.x}%`,
              top: `${targetPt.y}%`,
            }}
          >
            <ChessPieceDisc
              characterId={event.victim.characterId}
              side={event.victim.side}
              type={event.victim.type}
              size="board"
              showRoleBadge={false}
            />
          </div>

          {/* Loki God of Stories piece */}
          <div
            className="absolute w-[15.5%] h-[15.5%] flex items-center justify-center cosmic-loki-piece"
            style={{
              left: `${lokiPos.x}%`,
              top: `${lokiPos.y}%`,
            }}
          >
            <ChessPieceDisc
              characterId="loki-god-of-stories"
              side={event.side}
              type="k"
              size="board"
              showRoleBadge={false}
            />
          </div>

          <CinemaLetterbox durationMs={3000} accentColor="rgba(74,222,128,0.72)" />
        </React.Fragment>
      )}

      {/* 4A. BASE DOOM — GOD EMPEROR DOOM ASCENSION BEAM (3800ms): Obsidian Eclipse -> Sacred Beyonder Crown -> Canvas Prism Beam */}
      {event.entityId === 'god-emperor-doom' && (() => {
        if (!event.actorCoord) return null;
        const actorPt = getSquarePercent(event.actorCoord, flipped);

        return (
          <React.Fragment key={`ged-beam-${event.id}`}>
            {/* Deep Battleworld eclipse shifting to blinding white-emerald power */}
            <CosmicScreenEclipse
              className="cosmic-doom-eclipse"
              background={`radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(255,255,255,0.68) 0%, rgba(110,231,183,0.34) 26%, rgba(8,14,18,0.88) 72%, rgba(2,4,6,0.94) 100%)`}
            />

            {/* Charge-up implosion ring snapping into Doom before the 850ms beam shot */}
            <div
              className="absolute w-[38%] h-[38%] rounded-full border-2 cosmic-doom-charge-ring"
              style={{
                left: `${actorPt.x}%`,
                top: `${actorPt.y}%`,
                borderColor: '#ffffff',
                boxShadow: '0 0 28px rgba(110,231,183,0.95), inset 0 0 24px rgba(255,255,255,0.6)',
              }}
            />

            {/* Sacred rotating Beyonder Crown & Ornate Sigil around God Emperor Doom */}
            <SculptedSigilRing
              x={actorPt.x}
              y={actorPt.y}
              sizePct={38}
              primary="#6ee7b7"
              secondary="#ffffff"
              core="#ffffff"
              fillTint="rgba(255,255,255,0.14)"
              variant="rune"
              className="cosmic-doom-aura-spin"
            />

            {/* Target victim being engulfed and shattered (beam, helices, flare, rings & shards live in Canvas 2D) */}
            <div
              className="absolute w-[12.5%] h-[12.5%] flex items-center justify-center cosmic-doom-obliterate"
              style={{ left: `${targetPt.x}%`, top: `${targetPt.y}%` }}
            >
              <ChessPieceDisc
                characterId={event.victim.characterId}
                side={event.victim.side}
                type={event.victim.type}
                size="board"
                showRoleBadge={false}
              />
            </div>

            {/* Base Dr. Doom transformed into God Emperor Doom piece radiating pure white ascension */}
            <div
              className="absolute w-[16%] h-[16%] flex items-center justify-center cosmic-doom-ascend"
              style={{ left: `${actorPt.x}%`, top: `${actorPt.y}%` }}
            >
              <ChessPieceDisc
                characterId="god-emperor-doom"
                side={event.side}
                type="k"
                size="board"
                showRoleBadge={false}
              />
            </div>

            <CinemaLetterbox durationMs={3800} accentColor="rgba(255,255,255,0.78)" />
          </React.Fragment>
        );
      })()}

      {/* 4B. PLAYABLE GOD EMPEROR DOOM — REALITY RIP (3800ms): Battleworld Eclipse -> Reality Tether Pull -> Furthest Piece Rip & Falling Bones */}
      {event.entityId === 'god-doom-reality-rip' && (() => {
        if (!event.actorCoord) return null;
        const actorPt = getSquarePercent(event.actorCoord, flipped);
        const pulledPt = getSquarePercent(event.pulledToCoord ?? event.targetCoord, flipped);

        return (
          <React.Fragment key={`ged-rip-${event.id}`}>
            {/* Shining Battleworld Reality Eclipse */}
            <CosmicScreenEclipse
              className="cosmic-doom-eclipse"
              background={`radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(255,255,255,0.72) 0%, rgba(110,231,183,0.36) 28%, rgba(8,14,18,0.88) 72%, rgba(2,4,6,0.95) 100%)`}
            />

            {/* Charge-up reality ring around Doom */}
            <div
              className="absolute w-[38%] h-[38%] rounded-full border-2 cosmic-doom-charge-ring"
              style={{
                left: `${actorPt.x}%`,
                top: `${actorPt.y}%`,
                borderColor: '#ffffff',
                boxShadow: '0 0 28px rgba(110,231,183,0.95), inset 0 0 24px rgba(255,255,255,0.65)',
              }}
            />

            {/* Sacred rotating Beyonder Crown & Halo around God Emperor Doom */}
            <SculptedSigilRing
              x={actorPt.x}
              y={actorPt.y}
              sizePct={38}
              primary="#6ee7b7"
              secondary="#ffffff"
              core="#ffffff"
              fillTint="rgba(255,255,255,0.14)"
              variant="hex"
              className="cosmic-doom-aura-spin"
            />

            {/* Target victim yanked across the board from targetPt to pulledPt (tether bolt lives in Canvas 2D) */}
            <div
              className="absolute w-[12.5%] h-[12.5%] flex items-center justify-center cosmic-doom-pull-victim"
              style={
                {
                  '--from-x': `${targetPt.x}%`,
                  '--from-y': `${targetPt.y}%`,
                  '--to-x': `${pulledPt.x}%`,
                  '--to-y': `${pulledPt.y}%`,
                } as React.CSSProperties
              }
            >
              <ChessPieceDisc
                characterId={event.victim.characterId}
                side={event.victim.side}
                type={event.victim.type}
                size="board"
                showRoleBadge={false}
              />
            </div>

            {/* Detailed Anatomically Sculpted Skeleton (Skull + Zygomatic Cheeks + Ribcage + Spine + Pelvis) ripped out at pulledPt! */}
            <div
              className="absolute w-[22%] h-[27%] cosmic-doom-skeleton-rip"
              style={{
                left: `${pulledPt.x}%`,
                top: `${pulledPt.y}%`,
              }}
            >
              <svg viewBox="0 0 120 156" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id={`rip-bone-${event.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="60%" stopColor="#e2e8f0" />
                    <stop offset="100%" stopColor="#94a3b8" />
                  </linearGradient>
                  <radialGradient id={`rip-glow-${event.id}`} cx="50%" cy="42%" r="48%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
                    <stop offset="52%" stopColor="#34d399" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {/* Luminous rip aura */}
                <ellipse cx="60" cy="70" rx="54" ry="70" fill={`url(#rip-glow-${event.id})`} />
                {/* Spine vertebral column */}
                {[70, 79, 88, 97, 106, 115, 124, 132].map((vy, idx) => (
                  <rect
                    key={vy}
                    x={60 - (5 - idx * 0.15)}
                    y={vy}
                    width={10 - idx * 0.3}
                    height="6"
                    rx="2"
                    fill={`url(#rip-bone-${event.id})`}
                    stroke="#059669"
                    strokeWidth="0.9"
                  />
                ))}
                {/* Curved anatomical ribcage pairs */}
                <g fill="none" stroke={`url(#rip-bone-${event.id})`} strokeLinecap="round">
                  <path d="M54 78 C36 74 28 84 42 90" strokeWidth="4.4" />
                  <path d="M66 78 C84 74 92 84 78 90" strokeWidth="4.4" />
                  <path d="M54 90 C34 88 26 98 44 104" strokeWidth="4.0" />
                  <path d="M66 90 C86 88 94 98 76 104" strokeWidth="4.0" />
                  <path d="M54 102 C38 102 32 110 46 115" strokeWidth="3.6" />
                  <path d="M66 102 C82 102 88 110 74 115" strokeWidth="3.6" />
                  <path d="M55 113 C44 114 40 120 49 124" strokeWidth="3.0" />
                  <path d="M65 113 C76 114 80 120 71 124" strokeWidth="3.0" />
                </g>
                {/* Sternum plate */}
                <path d="M56 76 H64 L62 106 H58 Z" fill="#f8fafc" stroke="#34d399" strokeWidth="1.0" />
                {/* Sculpted Pelvis Wing */}
                <path
                  d="M44 126 C34 122 30 134 40 144 C48 148 56 142 60 138 C64 142 72 148 80 144 C90 134 86 122 76 126 C68 128 64 126 60 128 C56 126 52 128 44 126 Z"
                  fill={`url(#rip-bone-${event.id})`}
                  stroke="#34d399"
                  strokeWidth="1.3"
                />
                <ellipse cx="45" cy="136" rx="4.5" ry="3.2" fill="#064e3b" />
                <ellipse cx="75" cy="136" rx="4.5" ry="3.2" fill="#064e3b" />
                {/* Detailed Skull Cranium + Cheekbones + Jaw */}
                <path
                  d="M60 10 C38 10 26 26 28 44 C29 52 34 57 38 61 L37 68 L44 74 L76 74 L83 68 L82 61 C86 57 91 52 92 44 C94 26 82 10 60 10 Z"
                  fill={`url(#rip-bone-${event.id})`}
                  stroke="#6ee7b7"
                  strokeWidth="2.0"
                />
                {/* Specular brow & temporal contours */}
                <path d="M40 24 C44 16 54 14 64 15 C52 18 44 24 42 32 Z" fill="#ffffff" opacity="0.82" />
                <path d="M35 46 C40 52 45 55 48 55 M85 46 C80 52 75 55 72 55" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
                {/* Glowing emerald hollowed eye sockets */}
                <ellipse cx="46" cy="42" rx="7.8" ry="8.8" fill="#022c22" stroke="#34d399" strokeWidth="1.1" />
                <ellipse cx="74" cy="42" rx="7.8" ry="8.8" fill="#022c22" stroke="#34d399" strokeWidth="1.1" />
                <circle cx="46" cy="42" r="2.8" fill="#a7f3d0" opacity="0.88" />
                <circle cx="74" cy="42" r="2.8" fill="#a7f3d0" opacity="0.88" />
                {/* Nasal cavity & teeth */}
                <path d="M60 49 L54 59 L60 57 L66 59 Z" fill="#022c22" />
                <path d="M44 65 H76" stroke="#065f46" strokeWidth="1.5" />
                <path d="M48 65 V73 M53 65 V73 M58 65 V73 M63 65 V73 M68 65 V73 M73 65 V72" stroke="#065f46" strokeWidth="1.4" />
              </svg>
            </div>

            {/* Reality Rip impact vortex at pulledPt (rings, flare & shards live in Canvas 2D) */}
            <SculptedSigilRing
              x={pulledPt.x}
              y={pulledPt.y}
              sizePct={34}
              primary="#6ee7b7"
              secondary="#ffffff"
              core="#ffffff"
              fillTint="rgba(167,243,208,0.18)"
              variant="star"
              className="cosmic-doom-vortex-target"
            />

            {/* God Emperor Doom piece radiating pure white ascension */}
            <div
              className="absolute w-[16%] h-[16%] flex items-center justify-center cosmic-doom-ascend"
              style={{ left: `${actorPt.x}%`, top: `${actorPt.y}%` }}
            >
              <ChessPieceDisc
                characterId="god-emperor-doom"
                side={event.side}
                type="k"
                size="board"
                showRoleBadge={false}
              />
            </div>

            <CinemaLetterbox durationMs={3800} accentColor="rgba(255,255,255,0.78)" />
          </React.Fragment>
        );
      })()}

      {/* 5. THANOS — THE SNAP (3900ms): Power-up -> Infinity Gauntlet Snap -> Map-Aware Dust Wash (Wind on Classic, Zero-G on Space) */}
      {event.entityId === 'thanos-snap' && (() => {
        const actorPt = event.actorCoord ? getSquarePercent(event.actorCoord, flipped) : { x: 50, y: 50 };

        return (
          <React.Fragment key={`snap-${event.id}`}>
            {/* Deep purple-gold Infinity Titan backdrop */}
            <CosmicScreenEclipse
              className="cosmic-eclipse-bg"
              background={`radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(168,85,247,0.44) 0%, rgba(250,204,21,0.18) 32%, rgba(8,4,18,0.88) 76%, rgba(3,1,10,0.94) 100%)`}
              animationDuration="3700ms"
            />

            {/* Thanos Power-Up Surge + Six Infinity Stones around Thanos piece */}
            <div
              className="absolute w-[28%] h-[28%] rounded-full cosmic-thanos-power"
              style={{
                left: `${actorPt.x}%`,
                top: `${actorPt.y}%`,
                background:
                  'radial-gradient(circle, rgba(250,204,21,0.72) 0%, rgba(168,85,247,0.52) 48%, transparent 76%)',
                boxShadow: '0 0 36px rgba(250,204,21,0.85)',
              }}
            />
            {event.actorCoord && (
              <div
                className="absolute w-[15%] h-[15%] flex items-center justify-center cosmic-doom-ascend"
                style={{ left: `${actorPt.x}%`, top: `${actorPt.y}%`, animationDuration: '3700ms' }}
              >
                <ChessPieceDisc
                  characterId="thanos"
                  side={event.side}
                  type="k"
                  size="board"
                  showRoleBadge={false}
                />
              </div>
            )}

            {/* Anatomically Sculpted Armored Infinity Gauntlet Snapping Fingers right above the target */}
            <div
              className="absolute w-[31%] h-[31%] cosmic-gauntlet-enter"
              style={{
                left: `${Math.min(82, Math.max(18, targetPt.x))}%`,
                top: `${Math.max(19, targetPt.y - 8)}%`,
              }}
            >
              <svg viewBox="0 0 140 140" className="w-full h-full overflow-visible">
                <defs>
                  <radialGradient id={`ig-halo-${event.id}`} cx="50%" cy="48%" r="48%">
                    <stop offset="0%" stopColor="#fde047" stopOpacity="0.46" />
                    <stop offset="56%" stopColor="#a855f7" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id={`ig-${event.id}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fef08a" />
                    <stop offset="32%" stopColor="#f59e0b" />
                    <stop offset="72%" stopColor="#b45309" />
                    <stop offset="100%" stopColor="#78350f" />
                  </linearGradient>
                  <linearGradient id={`ig-plate-${event.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fde047" />
                    <stop offset="58%" stopColor="#d97706" />
                    <stop offset="100%" stopColor="#713f12" />
                  </linearGradient>
                </defs>
                {/* Soft cosmic halo */}
                <circle cx="70" cy="68" r="66" fill={`url(#ig-halo-${event.id})`} />
                {/* Sculpted flared Uru forearm cuff with beveled gold flutes */}
                <path
                  d="M42 86 L98 86 L108 130 L32 130 Z"
                  fill={`url(#ig-${event.id})`}
                  stroke="#fef08a"
                  strokeWidth="2.2"
                />
                <path d="M52 88 L46 128 M70 88 L70 129 M88 88 L94 128" stroke="#78350f" strokeWidth="1.6" opacity="0.65" />
                <path d="M38 98 Q70 92 102 98 M35 118 Q70 125 105 118" fill="none" stroke="#fef08a" strokeWidth="1.8" opacity="0.82" />
                {/* Armored metacarpal palm plate */}
                <path
                  d="M38 56 C38 48 48 44 70 44 C92 44 102 48 102 58 L98 88 C86 92 54 92 42 88 Z"
                  fill={`url(#ig-${event.id})`}
                  stroke="#fef08a"
                  strokeWidth="2.2"
                />
                <path d="M44 68 Q70 76 96 68" fill="none" stroke="#78350f" strokeWidth="1.4" opacity="0.7" />
                {/* Articulated curled pinky, ring, and index armored fingers */}
                <g stroke="#fef08a" strokeWidth="1.6">
                  <path d="M84 44 C85 35 96 35 98 44 L97 59 C93 62 87 62 84 59 Z" fill={`url(#ig-plate-${event.id})`} />
                  <path d="M70 40 C71 30 82 30 84 40 L84 57 C79 60 73 60 70 57 Z" fill={`url(#ig-plate-${event.id})`} />
                  <path d="M40 36 C41 25 53 25 55 36 L55 56 C50 59 44 59 40 56 Z" fill={`url(#ig-plate-${event.id})`} />
                </g>
                {/* Joint armor bands */}
                <path d="M86 50 H96 M72 47 H82 M42 44 H53" stroke="#fef08a" strokeWidth="1.4" opacity="0.75" />
                {/* Animated snapping articulated middle finger */}
                <g className="cosmic-gauntlet-snap-finger">
                  <path
                    d="M55 12 C56 4 68 4 70 12 L71 52 C66 56 58 56 54 52 Z"
                    fill={`url(#ig-plate-${event.id})`}
                    stroke="#ffffff"
                    strokeWidth="2.0"
                  />
                  <path d="M56 26 H69 M56 38 H69" stroke="#fef08a" strokeWidth="1.5" />
                </g>
                {/* Animated articulated thumb */}
                <g className="cosmic-gauntlet-thumb">
                  <path
                    d="M24 62 C18 54 24 44 34 48 L52 56 C54 64 50 70 42 70 Z"
                    fill={`url(#ig-plate-${event.id})`}
                    stroke="#ffffff"
                    strokeWidth="2.0"
                  />
                  <path d="M35 51 L33 65" stroke="#fef08a" strokeWidth="1.4" />
                </g>
                {/* Faceted Glowing Six Infinity Stones with Star Glint Rays */}
                {[
                  { cx: 70, cy: 71, r: 7.4, fill: '#facc15', glow: '#fef08a' }, // Mind
                  { cx: 47, cy: 56, r: 4.6, fill: '#a855f7', glow: '#e9d5ff' }, // Power
                  { cx: 61, cy: 53, r: 4.6, fill: '#38bdf8', glow: '#bae6fd' }, // Space
                  { cx: 76, cy: 53, r: 4.6, fill: '#ef4444', glow: '#fecaca' }, // Reality
                  { cx: 90, cy: 56, r: 4.6, fill: '#fb923c', glow: '#fed7aa' }, // Soul
                  { cx: 38, cy: 66, r: 4.8, fill: '#4ade80', glow: '#bbf7d0' }, // Time
                ].map((s, idx) => (
                  <g key={idx}>
                    <circle cx={s.cx} cy={s.cy} r={s.r * 1.9} fill={s.fill} opacity="0.34" />
                    <circle cx={s.cx} cy={s.cy} r={s.r} fill={s.fill} stroke="#ffffff" strokeWidth="1.4" />
                    <ellipse cx={s.cx - s.r * 0.25} cy={s.cy - s.r * 0.25} rx={s.r * 0.34} ry={s.r * 0.24} fill={s.glow} />
                  </g>
                ))}
              </svg>
            </div>

            {/* Snap flash burst right at 31% (~1200ms) */}
            <div
              className="absolute w-[42%] h-[42%] rounded-full cosmic-impact-flash-delayed"
              style={{
                left: `${targetPt.x}%`,
                top: `${targetPt.y}%`,
                background:
                  'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(250,204,21,0.88) 32%, rgba(168,85,247,0.48) 64%, transparent 80%)',
                animationDelay: '1150ms',
              }}
            />

            {/* Target victim disintegrating into dust */}
            <div
              className="absolute w-[12.5%] h-[12.5%] flex items-center justify-center cosmic-thanos-victim-dust"
              style={{ left: `${targetPt.x}%`, top: `${targetPt.y}%` }}
            >
              <ChessPieceDisc
                characterId={event.victim.characterId}
                side={event.victim.side}
                type={event.victim.type}
                size="board"
                showRoleBadge={false}
              />
            </div>

            {/* Map-aware wind streaks (only on Classic map; 110 high-res ash flakes live in Canvas 2D) */}
            {!isSpaceMap &&
              [-6, 0, 6].map((dyPct, idx) => (
                <span
                  key={`wind-streak-${idx}`}
                  className="absolute h-[2px] w-[28%] rounded-full cosmic-wind-streak"
                  style={{
                    left: `${targetPt.x}%`,
                    top: `${targetPt.y + dyPct}%`,
                    background:
                      'linear-gradient(90deg, transparent, rgba(226,232,240,0.75), rgba(250,204,21,0.55), transparent)',
                    animationDelay: `${1180 + idx * 140}ms`,
                  }}
                />
              ))}

            <CinemaLetterbox durationMs={3900} accentColor="rgba(250,204,21,0.78)" />
          </React.Fragment>
        );
      })()}

      {/* 6. INFINITY ULTRON — SUPERNOVA PROTOCOL (3600ms): Six-Stone Ascend -> Supernova Explosion & Knockback Wave */}
      {event.entityId === 'infinity-ultron-cosmic' && (() => {
        const actorPt = event.actorCoord ? getSquarePercent(event.actorCoord, flipped) : { x: 50, y: 50 };
        const pushedList = event.pushedPieces ?? [];

        return (
          <React.Fragment key={`iuc-${event.id}`}>
            {/* Incandescent gold-crimson eclipse */}
            <CosmicScreenEclipse
              className="cosmic-eclipse-bg"
              background={`radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(254,240,138,0.58) 0%, rgba(239,68,68,0.34) 36%, rgba(12,4,8,0.88) 76%, rgba(4,1,6,0.95) 100%)`}
              animationDuration="3500ms"
            />

            {/* Supernova detonation core erupting at Infinity Ultron */}
            <div
              className="absolute w-[34%] h-[34%] rounded-full cosmic-supernova-core"
              style={{
                left: `${actorPt.x}%`,
                top: `${actorPt.y}%`,
                background:
                  'radial-gradient(circle, rgba(255,255,255,0.96) 0%, rgba(250,204,21,0.84) 35%, rgba(239,68,68,0.48) 68%, transparent 82%)',
                boxShadow: '0 0 42px rgba(250,204,21,0.95)',
              }}
            />

            {/* Animated knockback pieces sliding smoothly 1 square outward (shockwave rings live in Canvas 2D) */}
            {pushedList.map((push, idx) => {
              const fromPt = getSquarePercent(push.from, flipped);
              const toPt = getSquarePercent(push.to, flipped);
              return (
                <div
                  key={`pushed-${idx}`}
                  className="absolute w-[12.5%] h-[12.5%] flex items-center justify-center cosmic-pushed-piece"
                  style={
                    {
                      '--from-x': `${fromPt.x}%`,
                      '--from-y': `${fromPt.y}%`,
                      '--to-x': `${toPt.x}%`,
                      '--to-y': `${toPt.y}%`,
                    } as React.CSSProperties
                  }
                >
                  <ChessPieceDisc
                    characterId={push.piece.characterId}
                    side={push.piece.side}
                    type={push.piece.type}
                    size="board"
                    showRoleBadge={false}
                  />
                </div>
              );
            })}

            {/* Orbiting Six-Stone Containment Ring around Infinity Ultron */}
            <SculptedSigilRing
              x={actorPt.x}
              y={actorPt.y}
              sizePct={38}
              primary="#f59e0b"
              secondary="#ef4444"
              core="#ffffff"
              fillTint="rgba(250,204,21,0.14)"
              variant="hex"
              durationMs={3200}
            />

            {/* Star-core Supernova explosion engulfing random non-K/Q victim (shards & flare live in Canvas 2D) */}
            <div
              className="absolute w-[12.5%] h-[12.5%] flex items-center justify-center cosmic-doom-obliterate"
              style={{ left: `${targetPt.x}%`, top: `${targetPt.y}%` }}
            >
              <ChessPieceDisc
                characterId={event.victim.characterId}
                side={event.victim.side}
                type={event.victim.type}
                size="board"
                showRoleBadge={false}
              />
            </div>

            {/* Infinity Ultron ascending with 6-Stone armor flare */}
            <div
              className="absolute w-[16%] h-[16%] flex items-center justify-center cosmic-ultron-ascend"
              style={{
                left: `${actorPt.x}%`,
                top: `${actorPt.y}%`,
              }}
            >
              <ChessPieceDisc
                characterId="infinity-ultron"
                side={event.side}
                type="k"
                size="board"
                showRoleBadge={false}
              />
            </div>

            <CinemaLetterbox durationMs={3600} accentColor="rgba(250,204,21,0.82)" />
          </React.Fragment>
        );
      })()}
    </div>
  );
};

export const CosmicCutinBanner: React.FC<{
  event: CosmicCinematicEvent | null;
  compact?: boolean;
}> = ({ event, compact = false }) => {
  const { language, isRtl, t } = useI18n();
  if (!event) return null;
  const { entity, detail } = event;
  const loc = getLocalizedCosmic(entity.id, entity, language);
  const quote = getCharacterQuote(entity.id);

  return (
    <div key={`cosmic-banner-${event.id}`} className="w-full" aria-live="polite" dir={isRtl ? 'rtl' : 'ltr'}>
      <div
        className={`relative overflow-hidden rounded-xl border shadow-2xl hud-alert-enter flex items-center ${
          compact ? 'px-2.5 py-1.5 gap-2.5' : 'px-3.5 py-2.5 gap-3.5'
        }`}
        style={{
          background:
            'linear-gradient(115deg, rgba(8,4,20,0.97) 0%, rgba(16,12,34,0.96) 52%, rgba(4,18,16,0.96) 100%)',
          borderColor: entity.primary,
          boxShadow: `0 10px 30px rgba(0,0,0,0.62), 0 0 24px ${entity.glow}, inset 0 1px 0 rgba(255,255,255,0.22)`,
        }}
      >
        {/* Dramatic animated light sweep */}
        <div
          className="absolute inset-y-0 left-0 w-28 pointer-events-none vfx-shine-sweep opacity-35"
          style={{
            background: `linear-gradient(90deg, transparent, ${entity.secondary}, transparent)`,
          }}
        />
        {/* Radial emblem spotlight */}
        <div
          className="absolute -left-6 top-1/2 -translate-y-1/2 w-28 h-28 rounded-full pointer-events-none opacity-45"
          style={{
            background: `radial-gradient(circle, ${entity.glow} 0%, transparent 72%)`,
          }}
        />

        <div
          className={`relative rounded-full shrink-0 flex items-center justify-center border-2 shadow-lg bg-[#050712] ${
            compact ? 'w-8 h-8' : 'w-11 h-11'
          }`}
          style={{
            borderColor: entity.secondary,
            boxShadow: `0 0 16px ${entity.glow}`,
          }}
        >
          <div className={compact ? 'w-5.5 h-5.5' : 'w-8 h-8'}>
            <HeroEmblem characterId={entity.id} />
          </div>
        </div>

        <div className="min-w-0 flex-1 relative z-10">
          <div className="flex items-center gap-1.5 min-w-0 text-[10px] font-semibold tracking-wide" style={{ color: entity.secondary }}>
            <span className="shrink-0">{t('cosmic_label')}</span>
            <span aria-hidden="true" className="opacity-60">·</span>
            <span className="truncate opacity-90">{loc.title}</span>
          </div>
          <div className="flex items-baseline gap-2 min-w-0">
            <span
              className={`font-[var(--font-display)] font-bold text-white leading-tight shrink-0 tracking-wide ${
                compact ? 'text-xs' : 'text-[15px]'
              }`}
              style={{ textShadow: `0 0 12px ${entity.glow}` }}
            >
              {loc.name} — {loc.attackName}
            </span>
            <span className="text-[11px] italic text-slate-100/90 truncate">
              {quote ? `"${quote}"` : detail}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
