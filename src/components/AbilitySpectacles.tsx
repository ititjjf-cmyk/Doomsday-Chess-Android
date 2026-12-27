import React from 'react';
import {
  CrossStarGlint,
  EnergyFunnelCone,
  SculptedBladeCut,
  SculptedClawScar,
  SculptedImpactNova,
  SculptedSigilRing,
  SculptedSmokeCloud,
} from './spectacleGeometry';

interface Point {
  x: number;
  y: number;
}

const EMBER_SEEDS = [
  { x: -28, y: 14, delay: 0, size: 5.5, dur: 1550 },
  { x: -20, y: 20, delay: 90, size: 4.2, dur: 1680 },
  { x: -12, y: 10, delay: 40, size: 6.5, dur: 1480 },
  { x: -4, y: 18, delay: 160, size: 4.8, dur: 1720 },
  { x: 6, y: 12, delay: 75, size: 5.8, dur: 1600 },
  { x: 15, y: 21, delay: 200, size: 4.4, dur: 1760 },
  { x: 24, y: 12, delay: 125, size: 5.4, dur: 1540 },
  { x: -32, y: 3, delay: 240, size: 3.8, dur: 1580 },
  { x: 32, y: 4, delay: 280, size: 3.8, dur: 1620 },
  { x: -17, y: -6, delay: 190, size: 4.8, dur: 1440 },
  { x: 17, y: -7, delay: 260, size: 4.8, dur: 1480 },
  { x: -7, y: -15, delay: 320, size: 4.2, dur: 1400 },
  { x: 7, y: -16, delay: 340, size: 4.2, dur: 1400 },
  { x: 0, y: 2, delay: 20, size: 7.5, dur: 1360 },
  { x: -24, y: -10, delay: 380, size: 3.6, dur: 1520 },
  { x: 24, y: -11, delay: 410, size: 3.6, dur: 1520 },
  { x: -9, y: 25, delay: 290, size: 5.0, dur: 1640 },
  { x: 11, y: 24, delay: 310, size: 5.0, dur: 1660 },
];

const SHARD_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

const HeroLetterbox: React.FC<{ durationMs: number; accent: string }> = () => null;

/**
 * Jean Grey — Dramatic Phoenix Force awakening: darkened molten eclipse, widescreen letterbox,
 * blazing solar lens flare, giant rising multi-layered Fiery Phoenix with double wingbeat,
 * flame-link arc to the lifted ally, and 18 rising solar embers.
 */
export const PhoenixSpectacle: React.FC<{ actorPt: Point; targetPt: Point | null; destPt: Point | null }> = ({
  actorPt,
  targetPt,
  destPt,
}) => {
  const focusPt = targetPt ?? actorPt;
  const phxX = Math.min(76, Math.max(24, actorPt.x));
  const phxY = Math.min(74, Math.max(38, actorPt.y - 2));
  return (
    <>
      {/* Dramatic darkened ember eclipse so the fiery Phoenix blazes like cinema */}
      <div
        className="absolute inset-0 vfx-dark-cinema"
        style={{
          background: `radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(251,146,60,0.48) 0%, rgba(154,52,18,0.62) 40%, rgba(12,3,2,0.88) 100%)`,
          animationDuration: '2150ms',
        }}
      />

      {/* Horizontal anamorphic solar lens flare streaking across Jean Grey */}
      <div
        className="absolute inset-x-0 h-[10%] vfx-lens-flare"
        style={{
          top: `${actorPt.y}%`,
          background:
            'linear-gradient(90deg, transparent 0%, rgba(249,115,22,0.34) 24%, rgba(254,240,138,0.84) 50%, rgba(249,115,22,0.34) 76%, transparent 100%)',
        }}
      />

      {/* Expanding molten solar halo behind Jean Grey */}
      <div
        className="absolute w-[68%] h-[68%] rounded-full vfx-phoenix-halo"
        style={{
          left: `${actorPt.x}%`,
          top: `${actorPt.y}%`,
          background:
            'radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(253,224,71,0.68) 24%, rgba(249,115,22,0.4) 50%, transparent 74%)',
        }}
      />

      {/* Giant Rising Fiery Phoenix Bird */}
      <div
        className="absolute w-[78%] aspect-[1.28/1] vfx-phoenix-rise"
        style={{
          left: `${phxX}%`,
          top: `${phxY}%`,
        }}
      >
        <svg viewBox="0 0 320 250" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="phx-wing-outer" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7f1d1d" />
              <stop offset="30%" stopColor="#ea580c" />
              <stop offset="68%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#fffbeb" />
            </linearGradient>
            <linearGradient id="phx-wing-inner" x1="50%" y1="100%" x2="50%" y2="0%">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="52%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
            <linearGradient id="phx-body" x1="50%" y1="100%" x2="50%" y2="0%">
              <stop offset="0%" stopColor="#ea580c" />
              <stop offset="45%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
            <linearGradient id="phx-tail" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="46%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Streaming Tail Plumes */}
          <g className="vfx-phoenix-tail" style={{ transformOrigin: '160px 140px' }}>
            <path
              d="M160 134 C144 166, 128 194, 108 234 C128 216, 146 196, 160 168 C174 196, 192 216, 212 234 C192 194, 176 166, 160 134 Z"
              fill="url(#phx-tail)"
              opacity="0.94"
            />
            <path
              d="M160 138 C153 178, 150 212, 160 248 C170 212, 167 178, 160 138 Z"
              fill="url(#phx-wing-inner)"
            />
            <path
              d="M150 150 C132 180, 100 204, 70 220 C106 196, 134 174, 152 142 Z"
              fill="#f97316"
              opacity="0.86"
            />
            <path
              d="M170 150 C188 180, 220 204, 250 220 C214 196, 186 174, 168 142 Z"
              fill="#f97316"
              opacity="0.86"
            />
          </g>

          {/* Left Swept Wing */}
          <g className="vfx-phoenix-wing-left" style={{ transformOrigin: '154px 116px' }}>
            <path
              d="M156 126 C126 112, 90 84, 54 32 C40 12, 22 8, 4 18 C24 32, 34 46, 16 48 C40 58, 52 72, 30 78 C56 84, 70 96, 46 106 C74 108, 92 114, 68 130 C102 128, 128 134, 156 138 Z"
              fill="url(#phx-wing-outer)"
              opacity="0.98"
            />
            <path
              d="M152 124 C124 108, 94 82, 62 40 C52 28, 40 24, 26 28 C46 42, 60 60, 44 66 C70 76, 86 92, 74 100 C98 106, 120 116, 150 128 Z"
              fill="url(#phx-wing-inner)"
              opacity="0.95"
            />
            <path
              d="M148 122 C122 104, 98 76, 74 46 C96 76, 118 98, 146 116 Z"
              fill="#ffffff"
              opacity="0.9"
            />
          </g>

          {/* Right Swept Wing */}
          <g className="vfx-phoenix-wing-right" style={{ transformOrigin: '166px 116px' }}>
            <path
              d="M164 126 C194 112, 230 84, 266 32 C280 12, 298 8, 316 18 C296 32, 286 46, 304 48 C280 58, 268 72, 290 78 C264 84, 250 96, 274 106 C246 108, 228 114, 252 130 C218 128, 192 134, 164 138 Z"
              fill="url(#phx-wing-outer)"
              opacity="0.98"
            />
            <path
              d="M168 124 C196 108, 226 82, 258 40 C268 28, 280 24, 294 28 C274 42, 260 60, 276 66 C250 76, 234 92, 246 100 C222 106, 200 116, 170 128 Z"
              fill="url(#phx-wing-inner)"
              opacity="0.95"
            />
            <path
              d="M172 122 C198 104, 222 76, 246 46 C224 76, 202 98, 174 116 Z"
              fill="#ffffff"
              opacity="0.9"
            />
          </g>

          {/* Central Body, Neck, Head & Flame Crest */}
          <path
            d="M160 156 C142 132, 144 96, 152 68 C148 54, 150 38, 160 22 C170 38, 172 54, 168 68 C176 96, 178 132, 160 156 Z"
            fill="url(#phx-body)"
          />
          <path
            d="M160 44 C146 28, 140 16, 144 3 C150 15, 156 26, 160 32 C164 26, 170 15, 176 3 C180 16, 174 28, 160 44 Z"
            fill="#facc15"
          />
          <path d="M160 54 C154 44, 154 34, 160 25 C166 34, 166 44, 160 54 Z" fill="#ffffff" />
          <circle cx="160" cy="108" r="14.5" fill="#ffffff" opacity="0.96" />
          <circle cx="160" cy="108" r="24" fill="#fef08a" opacity="0.48" />
          <circle cx="155.5" cy="48" r="1.9" fill="#ea580c" />
          <circle cx="164.5" cy="48" r="1.9" fill="#ea580c" />
          <polygon points="157,54 163,54 160,62" fill="#991b1b" />
        </svg>
      </div>

      {/* Telekinetic fiery wing-sweep ring around lifted ally */}
      {focusPt && (
        <SculptedSigilRing
          x={focusPt.x}
          y={focusPt.y}
          sizePct={30}
          primary="#f97316"
          secondary="#fde047"
          core="#ffffff"
          fillTint="rgba(251,146,60,0.12)"
          variant="star"
          className="vfx-flame-ring"
        />
      )}

      {/* Landing burst flare */}
      {destPt && (
        <div
          className="absolute w-[32%] h-[32%] rounded-full vfx-impact-flash"
          style={{
            left: `${destPt.x}%`,
            top: `${destPt.y}%`,
            background:
              'radial-gradient(circle, #ffffff 0%, #fde047 36%, rgba(249,115,22,0.72) 64%, transparent 80%)',
          }}
        />
      )}

      <HeroLetterbox durationMs={2150} accent="rgba(251,146,60,0.78)" />
    </>
  );
};

/**
 * Thanos — Golden Infinity Gauntlet Snap with 6 converging blazing Infinity Stones,
 * chromatic white-gold snap flash, and sweeping disintegration ash particles.
 */
export const ThanosSpectacle: React.FC<{ actorPt: Point; targetPt: Point | null }> = ({
  actorPt,
  targetPt,
}) => {
  const stones = [
    { color: '#a855f7', angle: 0 },
    { color: '#38bdf8', angle: 60 },
    { color: '#ef4444', angle: 120 },
    { color: '#f97316', angle: 180 },
    { color: '#22c55e', angle: 240 },
    { color: '#facc15', angle: 300 },
  ];
  const hitPt = targetPt ?? actorPt;
  return (
    <>
      <div
        className="absolute inset-0 vfx-dark-cinema"
        style={{
          background: `radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(168,85,247,0.52) 0%, rgba(46,16,101,0.68) 44%, rgba(10,3,22,0.9) 100%)`,
          animationDuration: '1950ms',
        }}
      />
      {/* Blinding chromatic snap flash */}
      <div
        className="absolute w-[56%] h-[56%] rounded-full cosmic-impact-flash-delayed"
        style={{
          left: `${actorPt.x}%`,
          top: `${actorPt.y}%`,
          background:
            'radial-gradient(circle, rgba(255,255,255,0.96) 0%, rgba(250,204,21,0.78) 28%, rgba(168,85,247,0.5) 56%, transparent 78%)',
          animationDelay: '220ms',
        }}
      />
      {/* Orbiting Faceted Six Infinity Stone Constellation */}
      <div
        className="absolute w-[48%] h-[48%] vfx-portal-spin"
        style={{
          left: `${actorPt.x}%`,
          top: `${actorPt.y}%`,
          animationDuration: '1900ms',
        }}
      >
        <svg viewBox="0 0 140 140" className="w-full h-full overflow-visible">
          <circle cx="70" cy="70" r="62" fill="#a855f7" opacity="0.14" />
          <circle cx="70" cy="70" r="56" fill="none" stroke="#facc15" strokeWidth="2.8" strokeDasharray="14 5 3 5" />
          <circle cx="70" cy="70" r="42" fill="none" stroke="#c084fc" strokeWidth="2.0" />
          <polygon points="70,18 114,44 114,96 70,122 26,96 26,44" fill="none" stroke="#fde047" strokeWidth="1.5" opacity="0.7" />
          {stones.map((s) => {
            const rad = (s.angle * Math.PI) / 180;
            const sx = 70 + Math.cos(rad) * 52;
            const sy = 70 + Math.sin(rad) * 52;
            return (
              <g key={s.color}>
                <circle cx={sx} cy={sy} r="13" fill={s.color} opacity="0.32" />
                <polygon
                  points={`${sx},${sy - 8} ${sx + 6},${sy} ${sx},${sy + 8} ${sx - 6},${sy}`}
                  fill={s.color}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <circle cx={sx - 1.5} cy={sy - 2} r="1.8" fill="#ffffff" />
              </g>
            );
          })}
          <polygon points="70,34 78,62 106,70 78,78 70,106 62,78 34,70 62,62" fill="#fef9c3" opacity="0.92" />
        </svg>
      </div>
      {/* Widening Infinity Stone blast funnel when Thanos attacks a distant enemy */}
      {targetPt && (targetPt.x !== actorPt.x || targetPt.y !== actorPt.y) && (
        <EnergyFunnelCone
          from={actorPt}
          to={targetPt}
          outerColor="#a855f7"
          midColor="#facc15"
          coreColor="#ffffff"
          startWidth={3.4}
          endWidth={11.0}
          delayMs={120}
        />
      )}
      <HeroLetterbox durationMs={1950} accent="rgba(250,204,21,0.75)" />
    </>
  );
};

/**
 * Infinity Ultron — Blazing Six-Stone chest constellation + golden-cyan Galaxy Maw blast & Cosmic Lance slash.
 */
export const InfinityUltronSpectacle: React.FC<{ actorPt: Point; targetPt: Point | null }> = ({
  actorPt,
  targetPt,
}) => {
  const focus = targetPt ?? actorPt;
  const stones = [
    { color: '#a855f7', angle: 0 },
    { color: '#38bdf8', angle: 60 },
    { color: '#ef4444', angle: 120 },
    { color: '#f97316', angle: 180 },
    { color: '#22c55e', angle: 240 },
    { color: '#facc15', angle: 300 },
  ];
  return (
    <>
      <div
        className="absolute inset-0 vfx-dark-cinema"
        style={{
          background: `radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(245,158,11,0.48) 0%, rgba(14,116,144,0.42) 44%, rgba(6,8,20,0.92) 100%)`,
          animationDuration: '1950ms',
        }}
      />
      <div
        className="absolute w-[44%] h-[44%] vfx-portal-spin"
        style={{
          left: `${actorPt.x}%`,
          top: `${actorPt.y}%`,
          animationDuration: '1950ms',
        }}
      >
        <svg viewBox="0 0 140 140" className="w-full h-full overflow-visible">
          <circle cx="70" cy="70" r="62" fill="#f59e0b" opacity="0.16" />
          <circle cx="70" cy="70" r="56" fill="none" stroke="#f59e0b" strokeWidth="3.0" strokeDasharray="16 6" />
          <circle cx="70" cy="70" r="42" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
          <polygon points="70,18 114,44 114,96 70,122 26,96 26,44" fill="none" stroke="#fef08a" strokeWidth="1.6" />
          {stones.map((s) => {
            const rad = (s.angle * Math.PI) / 180;
            const sx = 70 + Math.cos(rad) * 52;
            const sy = 70 + Math.sin(rad) * 52;
            return (
              <g key={s.color}>
                <circle cx={sx} cy={sy} r="12" fill={s.color} opacity="0.32" />
                <polygon points={`${sx},${sy - 7.5} ${sx + 5.5},${sy} ${sx},${sy + 7.5} ${sx - 5.5},${sy}`} fill={s.color} stroke="#ffffff" strokeWidth="1.4" />
              </g>
            );
          })}
        </svg>
      </div>
      {targetPt && (targetPt.x !== actorPt.x || targetPt.y !== actorPt.y) && (
        <EnergyFunnelCone
          from={actorPt}
          to={targetPt}
          outerColor="#ea580c"
          midColor="#facc15"
          coreColor="#e0f2fe"
          startWidth={3.6}
          endWidth={11.5}
          delayMs={110}
        />
      )}
      <SculptedBladeCut
        x={focus.x}
        y={focus.y}
        angleDeg={-42}
        lengthPct={42}
        heightPct={15}
        outerColor="#ea580c"
        midColor="#facc15"
        coreColor="#ffffff"
      />
      <SculptedBladeCut
        x={focus.x}
        y={focus.y}
        angleDeg={44}
        lengthPct={38}
        heightPct={14}
        outerColor="#0284c7"
        midColor="#38bdf8"
        coreColor="#ffffff"
        wipeClass="vfx-blade-wipe-2"
        flipCurve
      />
      <HeroLetterbox durationMs={1950} accent="rgba(245,158,11,0.8)" />
    </>
  );
};

/**
 * God Emperor Doom — Blinding pure-white Beyonder halo + Battleworld emerald-white reality bolt.
 */
export const GodEmperorDoomSpectacle: React.FC<{ actorPt: Point; targetPt: Point | null }> = ({
  actorPt,
  targetPt,
}) => {
  const focus = targetPt ?? actorPt;
  return (
    <>
      <div
        className="absolute inset-0 vfx-dark-cinema"
        style={{
          background: `radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(255,255,255,0.58) 0%, rgba(16,185,129,0.34) 44%, rgba(2,6,8,0.94) 100%)`,
          animationDuration: '1950ms',
        }}
      />
      <SculptedSigilRing
        x={actorPt.x}
        y={actorPt.y}
        sizePct={44}
        primary="#6ee7b7"
        secondary="#ffffff"
        core="#ffffff"
        fillTint="rgba(255,255,255,0.14)"
        variant="rune"
        durationMs={1950}
      />
      {targetPt && (targetPt.x !== actorPt.x || targetPt.y !== actorPt.y) && (
        <EnergyFunnelCone
          from={actorPt}
          to={targetPt}
          outerColor="#10b981"
          midColor="#a7f3d0"
          coreColor="#ffffff"
          startWidth={3.6}
          endWidth={11.0}
          delayMs={110}
        />
      )}
      <HeroLetterbox durationMs={1950} accent="rgba(255,255,255,0.85)" />
    </>
  );
};

/**
 * Wolverine — Triple razor-sharp adamantium claw slashes rendered exclusively in Canvas 2D.
 */
export const WolverineSpectacle: React.FC<{ targetPt: Point }> = () => null;

/**
 * Hela — Dark Helheim eclipse with 7 razor-sharp obsidian-emerald Nightswords converging!
 */
export const HelaSpectacle: React.FC<{ actorPt: Point; targetPt: Point }> = ({
  actorPt,
  targetPt,
}) => (
  <>
    <div
      className="absolute inset-0 vfx-dark-cinema"
      style={{
        background: `radial-gradient(circle at ${targetPt.x}% ${targetPt.y}%, rgba(16,185,129,0.48) 0%, rgba(4,24,16,0.78) 48%, rgba(1,6,4,0.9) 100%)`,
        animationDuration: '1850ms',
      }}
    />
    <div
      className="absolute w-[48%] h-[48%] vfx-impact-flash"
      style={{
        left: `${targetPt.x}%`,
        top: `${targetPt.y}%`,
      }}
    >
      <svg viewBox="0 0 140 140" className="w-full h-full overflow-visible">
        <circle cx="70" cy="70" r="62" fill="#10b981" opacity="0.2" />
        {[-66, -44, -22, 0, 22, 44, 66].map((deg) => (
          <g key={`blade-${deg}`} transform={`rotate(${deg} 70 70)`}>
            {/* Ornate serrated Necrosword blade */}
            <path d="M70 2 L77 36 L74 44 L79 52 L70 84 L61 52 L66 44 L63 36 Z" fill="#064e3b" stroke="#6ee7b7" strokeWidth="1.8" />
            <path d="M70 12 L73 50 L70 74 L67 50 Z" fill="#d1fae5" />
            <path d="M62 72 H78" stroke="#34d399" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        ))}
        <circle cx="70" cy="70" r="18" fill="#022c22" stroke="#34d399" strokeWidth="3.0" />
        <circle cx="70" cy="70" r="9" fill="#6ee7b7" opacity="0.82" />
      </svg>
    </div>
    <div
      className="absolute w-[30%] h-[30%] vfx-portal-spin"
      style={{
        left: `${actorPt.x}%`,
        top: `${actorPt.y}%`,
      }}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        <circle cx="60" cy="60" r="52" fill="#065f46" opacity="0.2" />
        {/* Sculpted branching Hela antler crown */}
        <path d="M16 86 C8 48 24 12 46 28 L34 10 L58 46 L62 46 L86 10 L74 28 C96 12 112 48 104 86 C90 62 76 58 60 66 C44 58 30 62 16 86 Z" fill="rgba(16,185,129,0.28)" stroke="#6ee7b7" strokeWidth="2.2" />
        <circle cx="60" cy="60" r="42" fill="none" stroke="#34d399" strokeWidth="1.8" strokeDasharray="10 6" />
      </svg>
    </div>
    <HeroLetterbox durationMs={1850} accent="rgba(52,211,153,0.75)" />
  </>
);

/**
 * Storm — Rolling storm canopy, blinding triple sky-lightning bolts, and double cyclone vortex.
 */
export const StormSpectacle: React.FC<{ actorPt: Point }> = ({ actorPt }) => (
  <>
    <div
      className="absolute inset-0 vfx-dark-cinema"
      style={{
        background: `linear-gradient(180deg, rgba(6,12,28,0.92) 0%, rgba(30,58,138,0.42) 52%, rgba(8,14,28,0.68) 100%)`,
        animationDuration: '1850ms',
      }}
    />
    <div
      className="absolute w-[50%] h-[50%] vfx-void-swirl"
      style={{
        left: `${actorPt.x}%`,
        top: `${actorPt.y}%`,
      }}
    >
      <svg viewBox="0 0 140 140" className="w-full h-full overflow-visible">
        <circle cx="70" cy="70" r="64" fill="#3b82f6" opacity="0.16" />
        <path d="M70 10 C112 10 132 48 118 82 C102 60 88 52 70 60" fill="none" stroke="#dbeafe" strokeWidth="5.0" strokeLinecap="round" />
        <path d="M130 70 C130 112 92 132 58 118 C80 102 88 88 80 70" fill="none" stroke="#60a5fa" strokeWidth="4.2" strokeLinecap="round" strokeDasharray="18 8" />
        <path d="M70 130 C28 130 8 92 22 58 C38 80 52 88 70 80" fill="none" stroke="#ffffff" strokeWidth="4.6" strokeLinecap="round" />
        <path d="M10 70 C10 28 48 8 82 22 C60 38 52 52 60 70" fill="none" stroke="#93c5fd" strokeWidth="4.0" strokeLinecap="round" strokeDasharray="18 8" />
        <circle cx="70" cy="70" r="14" fill="rgba(219,234,254,0.34)" stroke="#ffffff" strokeWidth="1.8" />
      </svg>
    </div>
    <HeroLetterbox durationMs={1850} accent="rgba(147,197,253,0.75)" />
  </>
);

/**
 * Odin — Blinding golden Bifrost pillar slamming straight down from Asgard + spinning Norse rune wheel.
 */
export const OdinSpectacle: React.FC<{ actorPt: Point; targetPt: Point | null }> = ({
  actorPt,
  targetPt,
}) => {
  const focus = targetPt ?? actorPt;
  return (
    <>
      <div
        className="absolute inset-0 vfx-dark-cinema"
        style={{
          background: `radial-gradient(circle at ${focus.x}% ${focus.y}%, rgba(251,191,36,0.52) 0%, rgba(28,14,2,0.82) 55%, rgba(8,4,0,0.92) 100%)`,
          animationDuration: '1900ms',
        }}
      />
      <div
        className="absolute top-0 bottom-0 w-[24%] vfx-pillar-slam"
        style={{
          left: `${focus.x}%`,
          transform: 'translateX(-50%)',
          background:
            'linear-gradient(90deg, transparent 0%, rgba(251,191,36,0.44) 22%, rgba(255,251,235,0.96) 50%, rgba(251,191,36,0.44) 78%, transparent 100%)',
        }}
      />
      <SculptedSigilRing
        x={focus.x}
        y={focus.y}
        sizePct={46}
        primary="#fbbf24"
        secondary="#fef3c7"
        core="#ffffff"
        fillTint="rgba(251,191,36,0.14)"
        variant="hex"
      />
      <HeroLetterbox durationMs={1900} accent="rgba(251,191,36,0.8)" />
    </>
  );
};

/**
 * America Chavez — Iconic glowing five-pointed Star Portals tearing between universes.
 */
export const StarPortalSpectacle: React.FC<{ actorPt: Point; targetPt: Point | null }> = ({
  actorPt,
  targetPt,
}) => (
  <>
    {[actorPt, targetPt]
      .filter((pt): pt is Point => Boolean(pt))
      .map((pt, idx) => (
        <div
          key={`star-portal-${idx}`}
          className="absolute w-[36%] h-[36%] vfx-portal-spin"
          style={{
            left: `${pt.x}%`,
            top: `${pt.y}%`,
          }}
        >
          <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
            <defs>
              <radialGradient id={`sp-v-${idx}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="52%" stopColor="#1d4ed8" stopOpacity="0.85" />
                <stop offset="82%" stopColor="#f43f5e" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="60" cy="60" r="56" fill={`url(#sp-v-${idx})`} />
            <polygon
              points="60,4 74,44 116,44 82,68 95,110 60,84 25,110 38,68 4,44 46,44"
              fill="rgba(56,189,248,0.34)"
              stroke="#ffffff"
              strokeWidth="3.2"
            />
            <polygon
              points="60,20 70,48 100,48 76,65 85,94 60,76 35,94 44,65 20,48 50,48"
              fill="rgba(244,63,94,0.36)"
              stroke="#7dd3fc"
              strokeWidth="2.0"
            />
            <polygon
              points="60,36 66,54 84,54 69,64 75,82 60,71 45,82 51,64 36,54 54,54"
              fill="#e0f2fe"
              opacity="0.82"
            />
          </svg>
        </div>
      ))}
  </>
);

/**
 * Iron Man — Glowing triangular Arc Reactor flare + blazing cyan/gold Unibeam.
 */
export const IronManSpectacle: React.FC<{ actorPt: Point; targetPt: Point | null }> = ({
  actorPt,
  targetPt,
}) => (
  <>
    <div
      className="absolute w-[30%] h-[30%] vfx-impact-flash"
      style={{
        left: `${actorPt.x}%`,
        top: `${actorPt.y}%`,
      }}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        <circle cx="60" cy="60" r="56" fill="#38bdf8" opacity="0.22" />
        {/* Mark-85 Hexagonal Gold Armor Frame */}
        <polygon points="60,8 106,34 106,86 60,112 14,86 14,34" fill="rgba(14,165,233,0.22)" stroke="#f59e0b" strokeWidth="4.2" />
        <circle cx="60" cy="60" r="40" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeDasharray="8 5" />
        {/* Inner glowing coil triangular Arc Reactor */}
        <polygon points="60,24 92,80 28,80" fill="rgba(224,242,254,0.78)" stroke="#38bdf8" strokeWidth="3.6" />
        <polygon points="60,34 83,75 37,75" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.6" />
        <line x1="60" y1="24" x2="60" y2="56" stroke="#ffffff" strokeWidth="2.2" />
        <line x1="28" y1="80" x2="54" y2="62" stroke="#ffffff" strokeWidth="2.2" />
        <line x1="92" y1="80" x2="66" y2="62" stroke="#ffffff" strokeWidth="2.2" />
        <circle cx="60" cy="61" r="11" fill="#ffffff" stroke="#38bdf8" strokeWidth="2.2" />
      </svg>
    </div>
    {targetPt && (
      <EnergyFunnelCone
        from={actorPt}
        to={targetPt}
        outerColor="#0284c7"
        midColor="#38bdf8"
        coreColor="#ffffff"
        startWidth={3.4}
        endWidth={9.8}
        delayMs={90}
      />
    )}
  </>
);

/**
 * Deadpool — Dual crossed sculpted katanas with hilts/tsubas + crimson comic starburst.
 */
export const DeadpoolSpectacle: React.FC<{ actorPt: Point; targetPt: Point | null }> = ({
  actorPt,
  targetPt,
}) => {
  const focus = targetPt ?? actorPt;
  return (
    <>
      <SculptedImpactNova
        x={focus.x}
        y={focus.y}
        sizePct={40}
        outer="#dc2626"
        mid="#ef4444"
        core="#fecaca"
      />
      <SculptedBladeCut x={focus.x} y={focus.y} angleDeg={-45} lengthPct={40} heightPct={14} outerColor="#dc2626" midColor="#e2e8f0" coreColor="#ffffff" />
      <SculptedBladeCut x={focus.x} y={focus.y} angleDeg={45} lengthPct={40} heightPct={14} outerColor="#dc2626" midColor="#f1f5f9" coreColor="#ffffff" wipeClass="vfx-blade-wipe-2" flipCurve />
      <CrossStarGlint x={focus.x} y={focus.y} sizePct={20} color="#ef4444" delayMs={120} />
    </>
  );
};

/**
 * Spider-Man — Curved organic web lines shooting across the board + Spider-Sense tingle waves.
 */
export const SpiderManSpectacle: React.FC<{ actorPt: Point; targetPt: Point | null }> = ({
  actorPt,
}) => (
  <>
    <div
      className="absolute w-[34%] h-[34%] vfx-impact-flash"
      style={{
        left: `${actorPt.x}%`,
        top: `${actorPt.y}%`,
      }}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        <circle cx="60" cy="60" r="52" fill="rgba(248,250,252,0.1)" />
        {/* Radial silk spokes */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <line key={a} x1="60" y1="60" x2="60" y2="8" stroke="#f8fafc" strokeWidth="2.0" transform={`rotate(${a} 60 60)`} />
        ))}
        {/* Curved organic scalloped web arcs */}
        {[24, 38, 50].map((r) => (
          <g key={r}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <path
                key={`${r}-${a}`}
                d={`M60 ${60 - r} Q${60 + r * 0.28} ${60 - r * 0.78} ${60 + r * 0.707} ${60 - r * 0.707}`}
                fill="none"
                stroke="#f8fafc"
                strokeWidth="1.7"
                transform={`rotate(${a} 60 60)`}
              />
            ))}
          </g>
        ))}
        {/* Jagged crimson Spider-Sense crown */}
        <path d="M16 32 L26 20 L34 30 L44 16" fill="none" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M104 32 L94 20 L86 30 L76 16" fill="none" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </div>
  </>
);

/**
 * Nightcrawler — Billowing layered volumetric indigo-violet brimstone "BAMF!" smoke clouds.
 */
export const NightcrawlerSpectacle: React.FC<{ actorPt: Point; targetPt: Point | null }> = ({
  actorPt,
  targetPt,
}) => (
  <>
    {[actorPt, targetPt]
      .filter((pt): pt is Point => Boolean(pt))
      .map((pt, idx) => (
        <div
          key={`bamf-${idx}`}
          className="absolute w-[34%] h-[34%] vfx-void-swirl"
          style={{
            left: `${pt.x}%`,
            top: `${pt.y}%`,
          }}
        >
          <SculptedSmokeCloud
            darkColor="#1e1b4b"
            midColor="#4f46e5"
            highlightColor="#c4b5fd"
            sparkColor="#fde047"
          />
        </div>
      ))}
  </>
);

/**
 * Ultron — Menacing sculpted crimson Encephalo EnergyFunnelCone + metallic visor jaw reticle.
 */
export const UltronSpectacle: React.FC<{ actorPt: Point; targetPt: Point | null }> = ({
  actorPt,
  targetPt,
}) => (
  <>
    {targetPt && (
      <EnergyFunnelCone
        from={actorPt}
        to={targetPt}
        outerColor="#7f1d1d"
        midColor="#ef4444"
        coreColor="#fef2f2"
        startWidth={3.6}
        endWidth={10.5}
        delayMs={90}
      />
    )}
    <div
      className="absolute w-[30%] h-[30%] vfx-reticle-lock"
      style={{
        left: `${(targetPt ?? actorPt).x}%`,
        top: `${(targetPt ?? actorPt).y}%`,
      }}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        <circle cx="60" cy="60" r="54" fill="#ef4444" opacity="0.16" />
        <polygon points="60,8 106,34 106,86 60,112 14,86 14,34" fill="rgba(127,29,29,0.28)" stroke="#ef4444" strokeWidth="3.2" />
        {/* Sculpted Ultron helmet visor & mandible */}
        <path d="M36 48 L56 54 L36 60 Z M84 48 L64 54 L84 60 Z" fill="#fca5a5" stroke="#ffffff" strokeWidth="1" />
        <path d="M34 72 L46 68 L60 76 L74 68 L86 72 L80 86 L60 92 L40 86 Z" fill="rgba(239,68,68,0.42)" stroke="#fecaca" strokeWidth="1.6" />
        <path d="M46 70 V86 M54 73 V89 M66 73 V89 M74 70 V86" stroke="#ffffff" strokeWidth="1.3" opacity="0.8" />
      </svg>
    </div>
  </>
);

/**
 * Quicksilver — Tapered supersonic cyan-white chevron slipstream arcs ripping across the board.
 */
export const QuicksilverSpectacle: React.FC<{ actorPt: Point; targetPt: Point | null }> = () => null;

/**
 * Black Panther — Kinetic purple vibranium hex sigil (claw slashes & shockwaves live in Canvas 2D).
 */
export const BlackPantherSpectacle: React.FC<{ actorPt: Point }> = ({ actorPt }) => (
  <SculptedSigilRing
    x={actorPt.x}
    y={actorPt.y}
    sizePct={38}
    primary="#a855f7"
    secondary="#e9d5ff"
    core="#ffffff"
    fillTint="rgba(168,85,247,0.18)"
    variant="hex"
    className="vfx-impact-flash"
  />
);

/**
 * Arrow Projectile (Clint Barton / Kate Bishop) — crisp broadhead silhouette (streak & sparks live in Canvas 2D).
 */
export const ArrowSpectacle: React.FC<{ actorPt: Point; targetPt: Point; color: string }> = ({
  actorPt,
  targetPt,
  color,
}) => {
  const dx = targetPt.x - actorPt.x;
  const dy = targetPt.y - actorPt.y;
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <>
      {/* Broadhead tip silhouette */}
      <div
        className="absolute w-[12%] h-[12%] pointer-events-none vfx-impact-flash"
        style={{
          left: `${targetPt.x}%`,
          top: `${targetPt.y}%`,
          transform: `translate(-50%, -50%) rotate(${angle}deg)`,
        }}
      >
        <svg viewBox="0 0 80 80" className="w-full h-full overflow-visible">
          <polygon points="78,40 42,22 50,40 42,58" fill="#fef9c3" stroke={color} strokeWidth="2.2" />
          <line x1="8" y1="40" x2="54" y2="40" stroke={color} strokeWidth="3.2" />
          <polygon points="10,40 0,28 18,34" fill={color} />
          <polygon points="10,40 0,52 18,46" fill={color} />
        </svg>
      </div>
      <SculptedImpactNova x={targetPt.x} y={targetPt.y} sizePct={28} outer={color} mid="#fef9c3" core="#ffffff" className="vfx-reticle-lock" />
    </>
  );
};

/**
 * Monica Rambeau — Prismatic Rainbow Photon Streak splitting the light spectrum.
 */
export const PhotonSpectacle: React.FC<{ actorPt: Point; targetPt: Point | null }> = ({
  actorPt,
  targetPt,
}) =>
  targetPt ? (
    <>
      <EnergyFunnelCone
        from={actorPt}
        to={targetPt}
        outerColor="#f43f5e"
        midColor="#facc15"
        coreColor="#38bdf8"
        startWidth={3.2}
        endWidth={9.8}
        delayMs={90}
      />
      <CrossStarGlint x={targetPt.x} y={targetPt.y} sizePct={24} color="#38bdf8" delayMs={120} />
    </>
  ) : null;
