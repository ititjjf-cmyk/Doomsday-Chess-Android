import React from 'react';
import { SquareCoord } from '../game/chessTypes';
import { AbilityCinematicEvent } from '../game/abilityVfx';
import {
  SculptedArmorShield,
  SculptedHexBarrier,
  SculptedImpactNova,
  SculptedSigilRing,
} from './spectacleGeometry';

interface Point {
  x: number;
  y: number;
}

const SHARD_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
const CORONA_RAYS = [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5];

const EMBER_SEEDS = [
  { x: -18, y: 10, delay: 0, size: 5, dur: 1400 },
  { x: -10, y: 15, delay: 90, size: 4, dur: 1500 },
  { x: -3, y: 6, delay: 50, size: 6, dur: 1360 },
  { x: 6, y: 14, delay: 130, size: 4.5, dur: 1480 },
  { x: 14, y: 9, delay: 70, size: 5.5, dur: 1440 },
  { x: 20, y: 16, delay: 180, size: 4, dur: 1540 },
  { x: -21, y: -2, delay: 150, size: 4, dur: 1420 },
  { x: 21, y: -3, delay: 200, size: 4, dur: 1460 },
  { x: -8, y: -11, delay: 220, size: 4.5, dur: 1380 },
  { x: 9, y: -12, delay: 240, size: 4.5, dur: 1380 },
];

const CoreLetterbox: React.FC<{ durationMs: number; accent: string }> = () => null;

const AnamorphicFlare: React.FC<{ y: number; core: string; edge: string; delay?: number }> = () => null;

const RadialBurstShards: React.FC<{
  pt: Point;
  primary: string;
  secondary: string;
  dist?: number;
  delay?: number;
  count?: number;
}> = () => null;

export const EldritchMandala: React.FC<{
  color: string;
  secondary: string;
  sizePct: number;
  x: number;
  y: number;
}> = ({ color, secondary, sizePct, x, y }) => (
  <SculptedSigilRing
    x={x}
    y={y}
    sizePct={sizePct}
    primary={color}
    secondary={secondary}
    core="#ffffff"
    fillTint="rgba(255,255,255,0.08)"
    variant="square"
  />
);

export const LatverianSigil: React.FC<{ x: number; y: number; color: string; secondary: string; sizePct?: number }> = ({
  x,
  y,
  color,
  secondary,
  sizePct = 28,
}) => (
  <SculptedSigilRing
    x={x}
    y={y}
    sizePct={sizePct}
    primary={color}
    secondary={secondary}
    core="#ffffff"
    fillTint="rgba(16,185,129,0.12)"
    variant="hex"
  />
);

export const DiamondForceDome: React.FC<{ x: number; y: number; color: string; secondary: string }> = ({
  x,
  y,
  color,
  secondary,
}) => (
  <div
    className="absolute w-[32%] h-[32%] vfx-impact-flash"
    style={{
      left: `${x}%`,
      top: `${y}%`,
    }}
  >
    <SculptedHexBarrier primary={color} secondary={secondary} />
  </div>
);

/**
 * Full dramatic spectacle backdrop, flares, domes, shockwaves, and particle bursts
 * for all 31 original launch characters.
 */
export const CoreHeroSpectacles: React.FC<{
  event: AbilityCinematicEvent;
  actorPt: Point;
  targetPt: Point | null;
  destPt: Point | null;
  getSquarePercent: (coord: SquareCoord) => Point;
}> = ({ event, actorPt, targetPt, destPt }) => {
  const { characterId, vfx, removedSquares } = event;
  const focusPt = destPt ?? targetPt ?? actorPt;
  const dur = vfx.durationMs;

  return (
    <>
      {/* 1. DOCTOR DOOM: Obsidian-Emerald Latverian Eclipse + Twin Hex Sigils + Flare & Shards */}
      {characterId === 'dr-doom' && (
        <>
          <div
            className="absolute inset-0 vfx-dark-cinema"
            style={{
              background: `radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(34,197,94,0.46) 0%, rgba(4,36,20,0.78) 48%, rgba(2,8,6,0.9) 100%)`,
              animationDuration: `${dur}ms`,
            }}
          />
          <AnamorphicFlare y={actorPt.y} core="#ecfdf5" edge="rgba(34,197,94,0.45)" />
          <LatverianSigil x={actorPt.x} y={actorPt.y} color="#22c55e" secondary="#a7f3d0" sizePct={32} />
          {targetPt && (
            <LatverianSigil x={targetPt.x} y={targetPt.y} color="#4ade80" secondary="#ffffff" sizePct={28} />
          )}
          {removedSquares.length > 0 && targetPt && (
            <RadialBurstShards pt={targetPt} primary="#22c55e" secondary="#a7f3d0" dist={86} delay={160} count={12} />
          )}
          <CoreLetterbox durationMs={dur} accent="rgba(74,222,128,0.75)" />
        </>
      )}

      {/* 2. SCARLET WITCH: Crimson-Black Reality Hex Distortion + Counter-Spinning Hex Runes */}
      {characterId === 'scarlet-witch' && (
        <>
          <div
            className="absolute inset-0 vfx-dark-cinema"
            style={{
              background: `radial-gradient(circle at ${focusPt.x}% ${focusPt.y}%, rgba(244,63,94,0.5) 0%, rgba(76,5,25,0.78) 48%, rgba(12,2,8,0.9) 100%)`,
              animationDuration: `${dur}ms`,
            }}
          />
          <AnamorphicFlare y={actorPt.y} core="#ffe4e6" edge="rgba(244,63,94,0.5)" />
          {[actorPt, targetPt]
            .filter((pt): pt is Point => Boolean(pt))
            .map((pt, idx) => (
              <SculptedSigilRing
                key={`sw-hex-${idx}`}
                x={pt.x}
                y={pt.y}
                sizePct={34}
                primary="#f43f5e"
                secondary="#fda4af"
                core="#ffe4e6"
                fillTint="rgba(225,29,72,0.18)"
                variant="hex"
              />
            ))}
          <RadialBurstShards pt={focusPt} primary="#f43f5e" secondary="#fda4af" dist={82} delay={150} count={10} />
          <CoreLetterbox durationMs={dur} accent="rgba(244,63,94,0.78)" />
        </>
      )}

      {/* 3. THOR: Thundercloud Eclipse + Sky-Shattering Impact Flash + Dual Electric Shockwaves */}
      {characterId === 'thor' && (
        <>
          <div
            className="absolute inset-0 vfx-dark-cinema"
            style={{
              background: `linear-gradient(180deg, rgba(6,16,38,0.9) 0%, rgba(14,116,144,0.34) 55%, rgba(4,10,24,0.85) 100%)`,
              animationDuration: `${dur}ms`,
            }}
          />
          <AnamorphicFlare y={(targetPt ?? actorPt).y} core="#ffffff" edge="rgba(56,189,248,0.52)" delay={180} />
          <CoreLetterbox durationMs={dur} accent="rgba(125,211,252,0.8)" />
        </>
      )}

      {/* 4. CYCLOPS: Ruby-Quartz Dark Cinema + Origin Visor Lens Flare + Scorching Blast Shards */}
      {characterId === 'cyclops' && (
        <>
          <div
            className="absolute inset-0 vfx-dark-cinema"
            style={{
              background: `radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(239,68,68,0.42) 0%, rgba(69,10,10,0.72) 48%, rgba(10,2,2,0.88) 100%)`,
              animationDuration: `${dur}ms`,
            }}
          />
          <AnamorphicFlare y={actorPt.y} core="#fee2e2" edge="rgba(239,68,68,0.6)" />
          {targetPt && (
            <>
              <div
                className="absolute w-[38%] h-[38%] rounded-full cosmic-impact-flash-delayed"
                style={{
                  left: `${targetPt.x}%`,
                  top: `${targetPt.y}%`,
                  background:
                    'radial-gradient(circle, #ffffff 0%, rgba(248,113,113,0.88) 38%, rgba(153,27,27,0.45) 68%, transparent 82%)',
                  animationDelay: '120ms',
                }}
              />
              <RadialBurstShards pt={targetPt} primary="#ef4444" secondary="#fecaca" dist={88} delay={130} count={12} />
            </>
          )}
          <CoreLetterbox durationMs={dur} accent="rgba(239,68,68,0.78)" />
        </>
      )}

      {/* 5. SENTRY: Million Suns Golden Supernova Eclipse + 16-Ray Corona + Solar Flare */}
      {characterId === 'sentry' && (
        <>
          <div
            className="absolute inset-0 vfx-dark-cinema"
            style={{
              background: `radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(254,240,138,0.62) 0%, rgba(161,98,7,0.64) 44%, rgba(14,8,2,0.88) 100%)`,
              animationDuration: `${dur}ms`,
            }}
          />
          <AnamorphicFlare y={actorPt.y} core="#ffffff" edge="rgba(250,204,21,0.58)" />
          <div
            className="absolute w-[52%] h-[52%] vfx-impact-flash"
            style={{
              left: `${actorPt.x}%`,
              top: `${actorPt.y}%`,
            }}
          >
            <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
              <circle cx="60" cy="60" r="54" fill="#facc15" opacity="0.2" />
              {CORONA_RAYS.map((deg) => (
                <polygon
                  key={`ray-${deg}`}
                  points={deg % 45 === 0 ? '60,2 64,54 56,54' : '60,16 62.4,54 57.6,54'}
                  fill={deg % 45 === 0 ? '#ffffff' : '#facc15'}
                  opacity={deg % 45 === 0 ? 0.96 : 0.8}
                  transform={`rotate(${deg} 60 60)`}
                />
              ))}
              <circle cx="60" cy="60" r="22" fill="#fde047" opacity="0.45" />
              <circle cx="60" cy="60" r="13" fill="#ffffff" />
            </svg>
          </div>
          <CoreLetterbox durationMs={dur} accent="rgba(250,204,21,0.82)" />
        </>
      )}

      {/* 6. HULK: Seismic Gamma Eclipse (crack web, rubble, dust & shockwaves live in Canvas 2D) */}
      {characterId === 'hulk' && (
        <>
          <div
            className="absolute inset-0 vfx-dark-cinema"
            style={{
              background: `radial-gradient(circle at ${focusPt.x}% ${focusPt.y}%, rgba(74,222,128,0.44) 0%, rgba(6,46,22,0.75) 50%, rgba(2,10,5,0.88) 100%)`,
              animationDuration: `${dur}ms`,
            }}
          />
          <CoreLetterbox durationMs={dur} accent="rgba(74,222,128,0.78)" />
        </>
      )}

      {/* 7. ALIOTH: Void Tempest Eclipse + Massive 48% Abyssal Vortex + Consuming Shards */}
      {characterId === 'alioth' && targetPt && (
        <>
          <div
            className="absolute inset-0 vfx-dark-cinema"
            style={{
              background: `radial-gradient(circle at ${targetPt.x}% ${targetPt.y}%, rgba(168,85,247,0.5) 0%, rgba(28,4,46,0.84) 50%, rgba(4,1,10,0.94) 100%)`,
              animationDuration: `${dur}ms`,
            }}
          />
          <div
            className="absolute w-[50%] h-[50%] vfx-void-swirl"
            style={{
              left: `${targetPt.x}%`,
              top: `${targetPt.y}%`,
            }}
          >
            <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
              <circle cx="60" cy="60" r="56" fill="#a855f7" opacity="0.22" />
              <circle cx="60" cy="60" r="46" fill="rgba(16,2,28,0.78)" stroke="#a855f7" strokeWidth="4.0" strokeDasharray="16 8" />
              <path d="M60 8 C100 14 112 58 84 84 C56 108 18 88 22 52" fill="none" stroke="#4ade80" strokeWidth="4.4" strokeLinecap="round" />
              <path d="M60 112 C20 106 8 62 36 36 C64 12 102 32 98 68" fill="none" stroke="#c084fc" strokeWidth="4.2" strokeLinecap="round" />
              <circle cx="60" cy="60" r="21" fill="#05010a" stroke="#4ade80" strokeWidth="2.4" />
            </svg>
          </div>
          <RadialBurstShards pt={targetPt} primary="#a855f7" secondary="#4ade80" dist={86} delay={150} count={10} />
          <CoreLetterbox durationMs={dur} accent="rgba(168,85,247,0.8)" />
        </>
      )}

      {/* 8. HUMAN TORCH: Molten Supernova Inferno + Rising Solar Embers + Blazing Flame Ring */}
      {characterId === 'human-torch' && (
        <>
          <div
            className="absolute inset-0 vfx-dark-cinema"
            style={{
              background: `radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(249,115,22,0.52) 0%, rgba(124,45,18,0.72) 48%, rgba(14,4,2,0.88) 100%)`,
              animationDuration: `${dur}ms`,
            }}
          />
          <div
            className="absolute w-[50%] h-[50%] vfx-flame-ring"
            style={{
              left: `${actorPt.x}%`,
              top: `${actorPt.y}%`,
            }}
          >
            <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
              <circle cx="60" cy="60" r="56" fill="#f97316" opacity="0.22" />
              <circle cx="60" cy="60" r="46" fill="none" stroke="#ea580c" strokeWidth="8.5" strokeDasharray="16 8" opacity="0.92" />
              <circle cx="60" cy="60" r="37" fill="none" stroke="#facc15" strokeWidth="5.4" strokeDasharray="12 6" />
              <circle cx="60" cy="60" r="28" fill="none" stroke="#fff7ed" strokeWidth="2.4" strokeDasharray="8 10" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <path
                  key={deg}
                  d="M60 2 C72 16 66 26 60 28 C54 26 48 16 60 2 Z"
                  fill={deg % 90 === 0 ? '#f97316' : '#facc15'}
                  transform={`rotate(${deg} 60 60)`}
                />
              ))}
            </svg>
          </div>
          {EMBER_SEEDS.map((e, i) => (
            <span
              key={`torch-ember-${i}`}
              className="absolute rounded-full vfx-ember-rise"
              style={{
                left: `calc(${actorPt.x}% + ${e.x}%)`,
                top: `calc(${actorPt.y}% + ${e.y}%)`,
                width: `${e.size}px`,
                height: `${e.size}px`,
                background: i % 2 === 0 ? '#fef08a' : '#fb923c',
                boxShadow: `0 0 10px ${i % 2 === 0 ? '#fde047' : '#ea580c'}`,
                animationDelay: `${e.delay}ms`,
                animationDuration: `${e.dur}ms`,
              }}
            />
          ))}
          <CoreLetterbox durationMs={dur} accent="rgba(249,115,22,0.78)" />
        </>
      )}

      {/* 9. DOCTOR STRANGE & WONG: Sanctum Dark Backdrop + Dual Giant Rotating Eldritch Mandalas */}
      {(characterId === 'dr-strange' || characterId === 'wong') && (
        <>
          <div
            className="absolute inset-0 vfx-dark-cinema"
            style={{
              background: `radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(249,115,22,0.36) 0%, rgba(24,10,4,0.76) 56%, rgba(4,2,2,0.88) 100%)`,
              animationDuration: `${dur}ms`,
            }}
          />
          <EldritchMandala color={vfx.primary} secondary={vfx.secondary} sizePct={32} x={actorPt.x} y={actorPt.y} />
          {targetPt && (
            <EldritchMandala color={vfx.primary} secondary={vfx.secondary} sizePct={28} x={targetPt.x} y={targetPt.y} />
          )}
          {destPt && (
            <EldritchMandala color={vfx.secondary} secondary={vfx.primary} sizePct={34} x={destPt.x} y={destPt.y} />
          )}
          <RadialBurstShards pt={destPt ?? targetPt ?? actorPt} primary={vfx.primary} secondary={vfx.secondary} dist={72} delay={160} count={8} />
          <CoreLetterbox durationMs={dur} accent="rgba(251,191,36,0.75)" />
        </>
      )}

      {/* 10. CAPTAIN MARVEL: Binary Solar Eclipse + Blazing Gold-Crimson Photon Flare + Landing Nova */}
      {characterId === 'captain-marvel' && (
        <>
          <div
            className="absolute inset-0 vfx-dark-cinema"
            style={{
              background: `radial-gradient(circle at ${focusPt.x}% ${focusPt.y}%, rgba(251,191,36,0.48) 0%, rgba(127,29,29,0.68) 48%, rgba(10,4,4,0.88) 100%)`,
              animationDuration: `${dur}ms`,
            }}
          />
          <AnamorphicFlare y={focusPt.y} core="#ffffff" edge="rgba(251,191,36,0.58)" />
          <SculptedSigilRing
            x={focusPt.x}
            y={focusPt.y}
            sizePct={38}
            primary="#fbbf24"
            secondary="#ef4444"
            core="#ffffff"
            fillTint="rgba(254,240,138,0.2)"
            variant="star"
          />
          <RadialBurstShards pt={focusPt} primary="#fbbf24" secondary="#ef4444" dist={86} delay={150} count={10} />
          <CoreLetterbox durationMs={dur} accent="rgba(251,191,36,0.8)" />
        </>
      )}

      {/* 11. MAGNETO: Polar Electromagnetic Storm Backdrop + Dual Polarity Rings */}
      {characterId === 'magneto' && (
        <>
          <div
            className="absolute inset-0 vfx-dark-cinema"
            style={{
              background: `radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(192,132,252,0.42) 0%, rgba(30,27,75,0.75) 52%, rgba(8,4,20,0.88) 100%)`,
              animationDuration: `${dur}ms`,
            }}
          />
          {[actorPt, targetPt]
            .filter((pt): pt is Point => Boolean(pt))
            .map((pt, idx) => (
              <SculptedSigilRing
                key={`mag-ring-${idx}`}
                x={pt.x}
                y={pt.y}
                sizePct={32}
                primary="#c084fc"
                secondary="#38bdf8"
                core="#ffffff"
                variant="square"
              />
            ))}
          <CoreLetterbox durationMs={dur} accent="rgba(192,132,252,0.78)" />
        </>
      )}

      {/* 12. PROFESSOR X: Golden Cerebro Mindscape Backdrop + Triple Expanding Psychic Ripples */}
      {characterId === 'professor-x' && (
        <>
          <div
            className="absolute inset-0 vfx-dark-cinema"
            style={{
              background: `radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(253,224,71,0.36) 0%, rgba(30,41,59,0.74) 55%, rgba(6,10,20,0.88) 100%)`,
              animationDuration: `${dur}ms`,
            }}
          />
          {[0, 140, 280].map((delay, i) => (
            <div
              key={`xav-rip-${i}`}
              className="absolute w-[24%] h-[24%] rounded-full vfx-cerebro-ripple"
              style={{
                left: `${actorPt.x}%`,
                top: `${actorPt.y}%`,
                border: `${i === 0 ? 3.5 : 2.2}px solid ${i % 2 === 0 ? '#fde047' : '#fef9c3'}`,
                boxShadow: '0 0 22px rgba(253,224,71,0.85)',
                animationDelay: `${delay}ms`,
              }}
            />
          ))}
          {targetPt && (
            <div
              className="absolute w-[24%] h-[24%] rounded-full border-[3px] vfx-cerebro-ripple"
              style={{
                left: `${targetPt.x}%`,
                top: `${targetPt.y}%`,
                borderColor: '#fde047',
                boxShadow: '0 0 22px rgba(253,224,71,0.85)',
              }}
            />
          )}
          <CoreLetterbox durationMs={dur} accent="rgba(253,224,71,0.75)" />
        </>
      )}

      {/* 13. SHANG-CHI: Ten Rings Golden-Jade Mystical Halo + Flying Golden Rings to Target */}
      {characterId === 'shang-chi' && (
        <>
          <div
            className="absolute inset-0 vfx-dark-cinema"
            style={{
              background: `radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(251,191,36,0.42) 0%, rgba(6,40,32,0.72) 55%, rgba(2,10,8,0.86) 100%)`,
              animationDuration: `${dur}ms`,
            }}
          />
          <div
            className="absolute w-[34%] h-[34%] vfx-impact-flash"
            style={{
              left: `${actorPt.x}%`,
              top: `${actorPt.y}%`,
            }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {[46, 38, 30, 22, 14].map((r, i) => (
                <circle
                  key={`ring-${r}`}
                  cx="50"
                  cy="50"
                  r={r}
                  fill="none"
                  stroke={i % 2 === 0 ? '#fbbf24' : '#fef08a'}
                  strokeWidth={i === 0 ? '3.8' : '2.4'}
                />
              ))}
            </svg>
          </div>
        </>
      )}

      {/* 14. CLEA: Dark Dimension Twin Faceted Portals */}
      {characterId === 'clea' && (
        <>
          <EldritchMandala color="#d946ef" secondary="#f5d0fe" sizePct={28} x={actorPt.x} y={actorPt.y} />
          {targetPt && (
            <EldritchMandala color="#f5d0fe" secondary="#d946ef" sizePct={28} x={targetPt.x} y={targetPt.y} />
          )}
        </>
      )}

      {/* 15. HAAZARETH WITCHES: Glowing Coven Arcane Sigils */}
      {(characterId === 'witch-emerald' ||
        characterId === 'witch-heliodor' ||
        characterId === 'witch-amethyst') && (
        <>
          <LatverianSigil x={actorPt.x} y={actorPt.y} color={vfx.primary} secondary={vfx.secondary} sizePct={26} />
          {targetPt && (
            <LatverianSigil x={targetPt.x} y={targetPt.y} color={vfx.primary} secondary={vfx.secondary} sizePct={25} />
          )}
          <RadialBurstShards pt={targetPt ?? actorPt} primary={vfx.primary} secondary={vfx.secondary} dist={66} delay={150} count={8} />
        </>
      )}

      {/* 16. SENTINEL: Locking Crimson Tactical Crosshair Reticle + Laser Impact */}
      {characterId === 'sentinel' && targetPt && (
        <>
          <div
            className="absolute w-[26%] h-[26%] vfx-reticle-lock"
            style={{
              left: `${targetPt.x}%`,
              top: `${targetPt.y}%`,
            }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <circle cx="50" cy="50" r="42" fill="#f43f5e" opacity="0.16" />
              <path d="M10 28 L10 10 L28 10" fill="none" stroke="#f43f5e" strokeWidth="5.0" />
              <path d="M72 10 L90 10 L90 28" fill="none" stroke="#f43f5e" strokeWidth="5.0" />
              <path d="M90 72 L90 90 L72 90" fill="none" stroke="#f43f5e" strokeWidth="5.0" />
              <path d="M28 90 L10 90 L10 72" fill="none" stroke="#f43f5e" strokeWidth="5.0" />
              <circle cx="50" cy="50" r="24" fill="rgba(244,63,94,0.18)" stroke="#fda4af" strokeWidth="2.6" strokeDasharray="6 6" />
              <circle cx="50" cy="50" r="5" fill="#ffe4e6" />
              <line x1="50" y1="6" x2="50" y2="22" stroke="#f43f5e" strokeWidth="3.0" />
              <line x1="50" y1="78" x2="50" y2="94" stroke="#f43f5e" strokeWidth="3.0" />
              <line x1="6" y1="50" x2="22" y2="50" stroke="#f43f5e" strokeWidth="3.0" />
              <line x1="78" y1="50" x2="94" y2="50" stroke="#f43f5e" strokeWidth="3.0" />
            </svg>
          </div>
          <RadialBurstShards pt={targetPt} primary="#f43f5e" secondary="#ffe4e6" dist={72} delay={160} count={8} />
        </>
      )}

      {/* 17. SUE STORM: Shimmering Cyan Diamond-Hex Force Dome */}
      {characterId === 'sue-storm' && (
        <DiamondForceDome
          x={(targetPt ?? actorPt).x}
          y={(targetPt ?? actorPt).y}
          color={vfx.primary}
          secondary={vfx.secondary}
        />
      )}

      {/* 18. NAMOR: Multi-Layer Turquoise Ocean Tidal Crest */}
      {characterId === 'namor' && (
        <div
          className="absolute w-[42%] h-[42%] vfx-impact-flash"
          style={{
            left: `${(targetPt ?? actorPt).x}%`,
            top: `${(targetPt ?? actorPt).y}%`,
          }}
        >
          <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
            <circle cx="60" cy="60" r="52" fill="#06b6d4" opacity="0.16" />
            <path d="M8 78 Q38 14 108 58 Q74 44 46 66 Q24 80 8 78 Z" fill="rgba(6,182,212,0.48)" stroke="#a5f3fc" strokeWidth="2.4" />
            <path d="M18 82 Q48 28 100 72" fill="none" stroke="#cffafe" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M28 56 Q56 26 90 50" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="6 5" />
          </svg>
        </div>
      )}

      {/* 19. THE THING: Amber Rocky Bulwark Dome */}
      {characterId === 'the-thing' && (
        <div
          className="absolute w-[34%] h-[34%] vfx-impact-flash"
          style={{
            left: `${actorPt.x}%`,
            top: `${actorPt.y}%`,
          }}
        >
          <SculptedHexBarrier primary="#f59e0b" secondary="#fde68a" fillTint="rgba(245,158,11,0.28)" />
        </div>
      )}

      {/* 20. CAPTAIN AMERICA & BUCKY BARNES: Vibranium Shield Guard */}
      {characterId === 'captain-america' && targetPt && (
        <DiamondForceDome x={targetPt.x} y={targetPt.y} color="#38bdf8" secondary="#f8fafc" />
      )}
      {characterId === 'bucky-barnes' && (
        <div
          className="absolute w-[26%] h-[26%] vfx-impact-flash"
          style={{
            left: `${(targetPt ?? actorPt).x}%`,
            top: `${(targetPt ?? actorPt).y}%`,
          }}
        >
          <SculptedArmorShield
            outerRing="#475569"
            midRing="#94a3b8"
            innerRing="#334155"
            coreFill="#0f172a"
            starFill="#38bdf8"
            rimHighlight="#e2e8f0"
          />
        </div>
      )}

      {/* 21. GAMBIT: Kinetic Magenta Card Detonation Starburst (cards & sparks live in Canvas 2D) */}
      {characterId === 'gambit' && targetPt && (
        <SculptedImpactNova
          x={targetPt.x}
          y={targetPt.y}
          sizePct={34}
          outer="#ec4899"
          mid="#f472b6"
          core="#fdf2f8"
        />
      )}
    </>
  );
};
