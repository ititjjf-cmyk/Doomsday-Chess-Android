import React from 'react';

export interface SpectaclePoint {
  x: number;
  y: number;
}

/**
 * Shared high-detail, GPU-smooth SVG primitives for ability & cosmic spectacles.
 * Zero CSS `filter: drop-shadow(...)` stacks — all glows are rendered via crisp
 * layered translucent vector fills/strokes and SVG gradients for silky 60fps.
 */

/**
 * Tapered curved sword / katana crescent slash.
 * Pinches cleanly to 0px needle tips at both ends with a sweeping metallic/Haki edge,
 * outer aura wake, and crisp directional wipe animation (never looks like a blunt laser line).
 */
export const SculptedBladeCut: React.FC<{
  x: number;
  y: number;
  angleDeg: number;
  lengthPct?: number;
  heightPct?: number;
  outerColor: string;
  midColor: string;
  coreColor?: string;
  wipeClass?: 'vfx-blade-wipe-1' | 'vfx-blade-wipe-2' | 'vfx-blade-wipe-3' | 'vfx-blade-wipe-4';
  flipCurve?: boolean;
  delayMs?: number;
}> = () => null;

/**
 * Handled exclusively by the high-resolution additive Canvas 2D engine (no duplicate SVG claw scars).
 */
export const SculptedClawScar: React.FC<{
  x: number;
  y: number;
  angleDeg?: number;
  sizePct?: number;
  outerColor: string;
  coreColor?: string;
}> = () => null;

/**
 * Handled exclusively by the high-resolution additive Canvas 2D engine (no duplicate SVG star glints).
 */
export const CrossStarGlint: React.FC<{
  x: number;
  y: number;
  sizePct?: number;
  color: string;
  coreColor?: string;
  delayMs?: number;
}> = () => null;

/**
 * Handled exclusively by the high-resolution additive Canvas 2D engine (no duplicate SVG energy cones).
 */
export const EnergyFunnelCone: React.FC<{
  from: SpectaclePoint;
  to: SpectaclePoint;
  outerColor: string;
  midColor: string;
  coreColor?: string;
  startWidth?: number;
  endWidth?: number;
  delayMs?: number;
  showMachRings?: boolean;
}> = () => null;

/**
 * Ornate multi-ring arcane / mystic sigil with compass tick marks, interlocking polygons,
 * inner glyph arcs, and glowing center aperture (zero CSS drop-shadow).
 */
export const SculptedSigilRing: React.FC<{
  x: number;
  y: number;
  sizePct: number;
  primary: string;
  secondary: string;
  core?: string;
  fillTint?: string;
  variant?: 'square' | 'hex' | 'star' | 'rune';
  className?: string;
  durationMs?: number;
}> = ({
  x,
  y,
  sizePct,
  primary,
  secondary,
  core = '#ffffff',
  fillTint = 'rgba(255,255,255,0.06)',
  variant = 'square',
  className = 'vfx-portal-spin',
  durationMs,
}) => (
  <div
    className={`absolute pointer-events-none ${className}`}
    style={{
      left: `${x}%`,
      top: `${y}%`,
      width: `${sizePct}%`,
      height: `${sizePct}%`,
      ...(durationMs ? { animationDuration: `${durationMs}ms` } : {}),
    }}
  >
    <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
      {/* Soft radial glow disk */}
      <circle cx="60" cy="60" r="56" fill={primary} opacity="0.16" />
      <circle cx="60" cy="60" r="52" fill={fillTint} stroke={primary} strokeWidth="2.8" strokeDasharray="10 4 2 4" />
      <circle cx="60" cy="60" r="45" fill="none" stroke={secondary} strokeWidth="1.8" opacity="0.92" />
      {/* 12 compass rune ticks */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1="60"
          y1="8"
          x2="60"
          y2={deg % 90 === 0 ? '16' : '12.5'}
          stroke={deg % 90 === 0 ? core : secondary}
          strokeWidth={deg % 90 === 0 ? '2.2' : '1.4'}
          strokeLinecap="round"
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
      {variant === 'square' && (
        <>
          <rect x="28" y="28" width="64" height="64" fill="none" stroke={primary} strokeWidth="2.2" />
          <rect x="28" y="28" width="64" height="64" fill="none" stroke={secondary} strokeWidth="2" transform="rotate(45 60 60)" />
        </>
      )}
      {variant === 'hex' && (
        <>
          <polygon points="60,14 99,37 99,83 60,106 21,83 21,37" fill="none" stroke={primary} strokeWidth="2.4" />
          <polygon points="60,22 93,80 27,80" fill="none" stroke={secondary} strokeWidth="2" />
          <polygon points="60,98 27,40 93,40" fill="none" stroke={core} strokeWidth="1.6" opacity="0.9" />
        </>
      )}
      {variant === 'star' && (
        <>
          <polygon points="60,14 71,44 103,44 77,63 87,94 60,75 33,94 43,63 17,44 49,44" fill={fillTint} stroke={primary} strokeWidth="2.2" />
          <polygon points="60,26 67,48 90,48 72,61 78,84 60,70 42,84 48,61 30,48 53,48" fill="none" stroke={core} strokeWidth="1.5" />
        </>
      )}
      {variant === 'rune' && (
        <>
          <polygon points="60,16 96,38 96,82 60,104 24,82 24,38" fill="none" stroke={primary} strokeWidth="2.2" strokeDasharray="12 4" />
          <path d="M60 22 L76 60 L60 98 L44 60 Z" fill={fillTint} stroke={secondary} strokeWidth="1.8" />
          <path d="M22 60 L60 44 L98 60 L60 76 Z" fill="none" stroke={core} strokeWidth="1.5" opacity="0.85" />
        </>
      )}
      {/* Inner jewel core */}
      <circle cx="60" cy="60" r="18" fill={primary} opacity="0.22" stroke={core} strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="60" cy="60" r="8" fill={core} opacity="0.9" />
      {[0, 90, 180, 270].map((deg) => (
        <circle
          key={`n-${deg}`}
          cx="60"
          cy="15"
          r="2.6"
          fill={core}
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
    </svg>
  </div>
);

/**
 * Rich multi-layered starburst impact nova with sharp primary & secondary spikes and core corona.
 */
export const SculptedImpactNova: React.FC<{
  x: number;
  y: number;
  sizePct: number;
  outer: string;
  mid: string;
  core?: string;
  className?: string;
  delayMs?: number;
}> = ({ x, y, sizePct, outer, mid, core = '#ffffff', className = 'vfx-impact-flash', delayMs }) => (
  <div
    className={`absolute pointer-events-none ${className}`}
    style={{
      left: `${x}%`,
      top: `${y}%`,
      width: `${sizePct}%`,
      height: `${sizePct}%`,
      ...(delayMs !== undefined ? { animationDelay: `${delayMs}ms` } : {}),
    }}
  >
    <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
      <circle cx="60" cy="60" r="54" fill={outer} opacity="0.24" />
      <polygon
        points="60,2 68,40 100,18 78,48 118,60 78,72 100,102 68,80 60,118 52,80 20,102 42,72 2,60 42,48 20,18 52,40"
        fill={outer}
        opacity="0.72"
      />
      <polygon
        points="60,14 66,46 92,30 74,52 106,60 74,68 92,90 66,74 60,106 54,74 28,90 46,68 14,60 46,52 28,30 54,46"
        fill={mid}
        opacity="0.92"
      />
      <polygon
        points="60,28 65,52 88,60 65,68 60,92 55,68 32,60 55,52"
        fill={core}
      />
      <circle cx="60" cy="60" r="10" fill={core} />
    </svg>
  </div>
);

/**
 * Beveled metallic star shield crest (Captain America / Bucky / Red Guardian / US Agent).
 */
export const SculptedArmorShield: React.FC<{
  outerRing: string;
  midRing: string;
  innerRing: string;
  coreFill: string;
  starFill: string;
  rimHighlight?: string;
}> = ({ outerRing, midRing, innerRing, coreFill, starFill, rimHighlight = '#ffffff' }) => (
  <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
    <circle cx="50" cy="50" r="49" fill={outerRing} opacity="0.28" />
    <circle cx="50" cy="50" r="45" fill={outerRing} stroke={rimHighlight} strokeWidth="1.8" />
    <circle cx="50" cy="50" r="35" fill={midRing} stroke="rgba(15,23,42,0.45)" strokeWidth="1.2" />
    <circle cx="50" cy="50" r="25" fill={innerRing} />
    <circle cx="50" cy="50" r="16" fill={coreFill} stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
    <polygon
      points="50,34 53.8,45.2 65.5,45.2 56,52.2 59.5,63.2 50,56.5 40.5,63.2 44,52.2 34.5,45.2 46.2,45.2"
      fill={starFill}
      stroke="rgba(15,23,42,0.28)"
      strokeWidth="0.9"
    />
    {/* Metallic curved specular gleam */}
    <path d="M18 36 A36 36 0 0 1 68 18" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" opacity="0.6" />
    <path d="M22 44 A32 32 0 0 1 42 22" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" opacity="0.82" />
  </svg>
);

/**
 * Swirling volumetric layered smoke cloud (Nightcrawler BAMF, stealth puffs, dust clouds).
 */
export const SculptedSmokeCloud: React.FC<{
  darkColor: string;
  midColor: string;
  highlightColor: string;
  sparkColor?: string;
}> = ({ darkColor, midColor, highlightColor, sparkColor = '#e0e7ff' }) => (
  <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
    {/* Outer wispy dark cloud lobes */}
    <path
      d="M28 74 C12 72 8 52 24 44 C20 26 42 14 58 26 C72 10 98 20 96 42 C114 48 112 74 92 80 C90 98 66 106 52 94 C36 104 18 90 28 74 Z"
      fill={darkColor}
      opacity="0.86"
    />
    {/* Mid swirling plumes */}
    <path
      d="M34 68 C22 64 22 46 36 42 C36 28 54 22 64 34 C76 22 92 32 88 48 C100 54 96 72 80 74 C76 86 58 92 48 82 C36 86 28 78 34 68 Z"
      fill={midColor}
      opacity="0.78"
    />
    {/* Inner glowing swirl curls */}
    <path
      d="M42 62 C38 48 52 38 64 46 C76 42 82 58 70 68 C58 76 44 72 42 62 Z"
      fill={highlightColor}
      opacity="0.58"
    />
    <path d="M24 58 Q38 44 56 54" fill="none" stroke={highlightColor} strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
    <path d="M94 56 Q78 44 62 60" fill="none" stroke={sparkColor} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    {/* Brimstone ember sparks */}
    <polygon points="24,26 27,31 24,36 21,31" fill={sparkColor} opacity="0.9" />
    <polygon points="94,28 96.5,32 94,36 91.5,32" fill={sparkColor} opacity="0.85" />
    <polygon points="88,88 90.5,92 88,96 85.5,92" fill={highlightColor} opacity="0.85" />
  </svg>
);

/**
 * Faceted hexagonal energy dome with inner lattice & curved specular rim highlight.
 */
export const SculptedHexBarrier: React.FC<{
  primary: string;
  secondary: string;
  fillTint?: string;
}> = ({ primary, secondary, fillTint = 'rgba(103,232,249,0.22)' }) => (
  <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
    <circle cx="60" cy="60" r="56" fill={primary} opacity="0.18" />
    <polygon points="60,4 106,30 106,90 60,116 14,90 14,30" fill={fillTint} stroke={primary} strokeWidth="3.6" />
    <polygon points="60,14 98,35 98,85 60,106 22,85 22,35" fill="none" stroke={secondary} strokeWidth="1.8" opacity="0.82" />
    <polygon points="60,30 82,43 82,77 60,90 38,77 38,43" fill={fillTint} stroke={secondary} strokeWidth="1.6" />
    {/* Facet ribs */}
    <path d="M60 4 V30 M106 30 L82 43 M106 90 L82 77 M60 116 V90 M14 90 L38 77 M14 30 L38 43" stroke={secondary} strokeWidth="1.3" opacity="0.7" />
    {/* Curved specular shield glint */}
    <path d="M24 38 L58 18 L84 32" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.75" />
  </svg>
);
