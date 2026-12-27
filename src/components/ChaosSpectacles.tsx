import React from 'react';
import { SquareCoord } from '../game/chessTypes';
import { AbilityCinematicEvent } from '../game/abilityVfx';
import {
  CrossStarGlint,
  EnergyFunnelCone,
  SculptedBladeCut,
  SculptedClawScar,
  SculptedImpactNova,
} from './spectacleGeometry';

interface Pt {
  x: number;
  y: number;
}

interface ChaosSpectaclesProps {
  event: AbilityCinematicEvent;
  actorPt: Pt;
  targetPt: Pt | null;
  destPt: Pt | null;
  getSquarePercent: (coord: SquareCoord) => Pt;
}

function buildLightning(
  _ax: number,
  _ay: number,
  _bx: number,
  _by: number,
  _seed: number,
  _amp = 3.5,
  _segments = 8
): string {
  return '';
}

function buildHelix(
  _ax: number,
  _ay: number,
  _bx: number,
  _by: number,
  _phase: number,
  _amp = 5.4,
  _turns = 3
): string {
  return '';
}

function buildCurvedArc(
  _ax: number,
  _ay: number,
  _bx: number,
  _by: number,
  _bend: number
): string {
  return '';
}

const ChaosDarkBackdrop: React.FC<{ tint: string; barColor: string; flashColor?: string }> = ({
  tint,
  flashColor,
}) => (
  <>
    <div className="absolute inset-0 vfx-dark-cinema" style={{ background: tint }} />
    {flashColor && (
      <div
        className="absolute inset-0 pointer-events-none chaos-impact-flash"
        style={{ background: flashColor }}
      />
    )}
  </>
);

const ChargeAura: React.FC<{ x: number; y: number; color: string; core?: string; sizePct?: number }> = ({
  x,
  y,
  color,
  core = '#ffffff',
  sizePct = 24,
}) => (
  <div
    className="absolute pointer-events-none chaos-breath-charge"
    style={{
      left: `${x}%`,
      top: `${y}%`,
      width: `${sizePct}%`,
      aspectRatio: '1 / 1',
      background: `radial-gradient(circle, ${core} 0%, ${color}dd 26%, ${color}66 50%, ${color}22 68%, transparent 82%)`,
    }}
  />
);


const TrueRing: React.FC<{
  x: number;
  y: number;
  sizePct: number;
  color: string;
  widthPx?: number;
  dashed?: boolean;
  choke?: boolean;
  delayMs?: number;
}> = ({ x, y, sizePct, color, widthPx = 2.4, dashed = false, choke = false, delayMs = 0 }) => {
  if (!choke) return null;
  return (
    <div
      className="absolute pointer-events-none rounded-full chaos-true-choke-tighten"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${sizePct}%`,
        aspectRatio: "1 / 1",
        border: `${widthPx}px ${dashed ? "dashed" : "solid"} ${color}`,
        animationDelay: delayMs ? `${delayMs}ms` : undefined,
      }}
    />
  );
};

/**
 * All 39 Chaos Chess characters trigger dramatic letterboxed cinematics.
 */
export function isChaosDarkCinema(characterId: string): boolean {
  return characterId.startsWith('chaos-');
}

export const ChaosSpectacles: React.FC<ChaosSpectaclesProps> = ({
  event,
  actorPt,
  targetPt,
  destPt,
}) => {
  const { characterId, vfx, pieceType } = event;
  const tPt = targetPt ?? destPt ?? actorPt;
  const resolvedSq = event.targetSquare ?? event.destinationSquare ?? event.actorSquare;
  const sqDist = Math.max(
    Math.abs(resolvedSq.row - event.actorSquare.row),
    Math.abs(resolvedSq.col - event.actorSquare.col)
  );
  const isCloseRange = sqDist <= 1;
  const primary = vfx.primary;
  const secondary = vfx.secondary;
  const slashAngle = (Math.atan2(tPt.y - actorPt.y, tPt.x - actorPt.x) * 180) / Math.PI || 28;

  // =========================================================================
  // 1. GODZILLA — Dorsal spine blue charge -> Spiral Atomic Breath + shock rings
  // =========================================================================
  if (characterId === 'chaos-godzilla') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(14,165,233,0.34) 0%, rgba(2,8,24,0.86) 80%)"
          barColor="#38bdf8"
          flashColor="#bae6fd"
        />
        <ChargeAura x={actorPt.x} y={actorPt.y} color="#0ea5e9" core="#f0f9ff" sizePct={30} />
        <EnergyFunnelCone
          from={actorPt}
          to={tPt}
          outerColor="#0284c7"
          midColor="#38bdf8"
          coreColor="#f8fafc"
          startWidth={3.8}
          endWidth={15.5}
          delayMs={150}
          showMachRings
        />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Dorsal plate charge fins behind actor */}
          {[-14, -7, 0, 7, 14].map((off, i) => (
            <polygon
              key={`fin-${off}`}
              points={`${actorPt.x + off - 2},${actorPt.y - 3} ${actorPt.x + off},${actorPt.y - 12 - (2 - Math.abs(i - 2)) * 3} ${actorPt.x + off + 2},${actorPt.y - 3}`}
              fill={i === 2 ? '#e0f2fe' : '#38bdf8'}
              stroke="#7dd3fc"
              strokeWidth="0.5"
              className="chaos-rise-float"
              style={{ animationDelay: `${i * 55}ms` }}
            />
          ))}
          {/* Dual counter-rotating atomic plasma helixes */}
          <path d={buildHelix(actorPt.x, actorPt.y, tPt.x, tPt.y, 0, 5.8, 4)} fill="none" stroke="#e0f2fe" strokeWidth="1.4" pathLength={100} className="vfx-beam-bolt" />
          <path d={buildHelix(actorPt.x, actorPt.y, tPt.x, tPt.y, Math.PI, 5.8, 4)} fill="none" stroke="#38bdf8" strokeWidth="1.4" pathLength={100} className="vfx-beam-bolt" />
          {/* Nuclear shock rings blasting off target */}
        </svg>
        <TrueRing x={tPt.x} y={tPt.y} sizePct={20.0} color="#f0f9ff" widthPx={2.4} />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={32.0} color="#38bdf8" widthPx={1.8} delayMs={110} />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={44.0} color="#0284c7" widthPx={1.2} delayMs={220} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={32} color="#38bdf8" coreColor="#f8fafc" delayMs={180} />
      </>
    );
  }

  // =========================================================================
  // 2. KING GHIDORAH — Golden Category-6 Hurricane + 3 converging Gravity Beams
  // =========================================================================
  if (characterId === 'chaos-king-ghidorah') {
    const heads = [
      { ox: -7, oy: -5, seed: 1.2, col: '#fef08a' },
      { ox: 0, oy: -8, seed: 3.4, col: '#ffffff' },
      { ox: 7, oy: -5, seed: 5.9, col: '#f59e0b' },
    ];
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(234,179,8,0.34) 0%, rgba(28,16,2,0.88) 78%)"
          barColor="#facc15"
          flashColor="#fef08a"
        />
        <ChargeAura x={actorPt.x} y={actorPt.y} color="#eab308" core="#fef9c3" sizePct={34} />
        <EnergyFunnelCone
          from={actorPt}
          to={tPt}
          outerColor="#b45309"
          midColor="#facc15"
          coreColor="#fffbeb"
          startWidth={4.2}
          endWidth={18}
          delayMs={160}
          showMachRings
        />
        {/* Golden hurricane vortex swirling behind impact */}
        <div
          className="absolute pointer-events-none chaos-spiral-rotate"
          style={{ left: `${tPt.x}%`, top: `${tPt.y}%`, width: '40%', aspectRatio: '1 / 1' }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            <circle cx="50" cy="50" r="34" fill="none" stroke="#facc15" strokeWidth="2.2" strokeDasharray="18 10" opacity="0.85" />
            <circle cx="50" cy="50" r="24" fill="none" stroke="#fef08a" strokeWidth="1.6" strokeDasharray="12 8" opacity="0.9" />
            <circle cx="50" cy="50" r="44" fill="none" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="24 14" opacity="0.65" />
          </svg>
        </div>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {heads.map((h) => (
            <React.Fragment key={h.seed}>
              <path
                d={buildLightning(actorPt.x + h.ox, actorPt.y + h.oy, tPt.x, tPt.y, h.seed, 5.4, 11)}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.8"
                className="chaos-strobe-bolt"
              />
              <path
                d={buildLightning(actorPt.x + h.ox, actorPt.y + h.oy, tPt.x, tPt.y, h.seed + 0.5, 4.2, 11)}
                fill="none"
                stroke={h.col}
                strokeWidth="1.25"
                className="chaos-strobe-bolt"
              />
            </React.Fragment>
          ))}
        </svg>
        <TrueRing x={tPt.x} y={tPt.y} sizePct={28.0} color="#fef08a" widthPx={2.2} />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={44.0} color="#f59e0b" widthPx={1.4} delayMs={130} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={34} color="#facc15" coreColor="#fefce8" delayMs={160} />
      </>
    );
  }

  // =========================================================================
  // 3. DESTOROYAH — Micro-Oxygen Beam + colossal magenta Variable Slicer Horn
  // =========================================================================
  if (characterId === 'chaos-destoroyah') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(225,29,72,0.38) 0%, rgba(24,2,12,0.88) 78%)"
          barColor="#f43f5e"
          flashColor="#fda4af"
        />
        <EnergyFunnelCone
          from={actorPt}
          to={tPt}
          outerColor="#9f1239"
          midColor="#f43f5e"
          coreColor="#fdf2f8"
          startWidth={3.4}
          endWidth={13}
          delayMs={100}
          showMachRings
        />
        <SculptedBladeCut
          x={tPt.x}
          y={tPt.y}
          angleDeg={slashAngle - 18}
          lengthPct={52}
          heightPct={20}
          outerColor="#be123c"
          midColor="#fb7185"
          coreColor="#fff1f2"
          wipeClass="vfx-blade-wipe-1"
        />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Rising Oxygen Destroyer bubbles */}
          {[-12, -5, 2, 9, 14, -8, 6].map((ox, i) => (
            <circle
              key={`oxy-${i}`}
              cx={tPt.x + ox}
              cy={tPt.y + 8 - (i % 3) * 6}
              r={1.6 + (i % 3) * 0.9}
              fill="none"
              stroke={i % 2 === 0 ? '#fda4af' : '#f43f5e'}
              strokeWidth="0.9"
              className="chaos-rise-float"
              style={{ animationDelay: `${i * 75}ms` }}
            />
          ))}
        </svg>
        <TrueRing x={tPt.x} y={tPt.y} sizePct={26.0} color="#f43f5e" widthPx={2.2} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={28} color="#f43f5e" coreColor="#fff1f2" />
      </>
    );
  }

  // =========================================================================
  // 4. SPACEGODZILLA — 4 floating purple crystal pylons + Corona Beam
  // =========================================================================
  if (characterId === 'chaos-spacegodzilla') {
    const pylons = [
      { x: actorPt.x - 10, y: actorPt.y - 8 },
      { x: actorPt.x + 10, y: actorPt.y - 8 },
      { x: tPt.x - 12, y: tPt.y - 9 },
      { x: tPt.x + 12, y: tPt.y - 9 },
    ];
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(168,85,247,0.38) 0%, rgba(18,4,36,0.88) 78%)"
          barColor="#c084fc"
          flashColor="#f0abfc"
        />
        <EnergyFunnelCone
          from={actorPt}
          to={tPt}
          outerColor="#7e22ce"
          midColor="#d946ef"
          coreColor="#fdf4ff"
          startWidth={3.6}
          endWidth={13}
          showMachRings
        />
        {/* Rotating crystal shard ring */}
        <div
          className="absolute pointer-events-none chaos-spiral-rotate"
          style={{ left: `${tPt.x}%`, top: `${tPt.y}%`, width: '36%', aspectRatio: '1 / 1' }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const cx = 50 + Math.cos(rad) * 34;
              const cy = 50 + Math.sin(rad) * 34;
              return (
                <polygon
                  key={deg}
                  points={`${cx},${cy - 7} ${cx + 3.5},${cy} ${cx},${cy + 7} ${cx - 3.5},${cy}`}
                  fill="#e879f9"
                  stroke="#fdf4ff"
                  strokeWidth="0.9"
                />
              );
            })}
          </svg>
        </div>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d={buildLightning(actorPt.x, actorPt.y, tPt.x, tPt.y, 2.7, 5.2, 10)} fill="none" stroke="#f0abfc" strokeWidth="1.9" className="chaos-strobe-bolt" />
          {pylons.map((p, i) => (
            <g key={`pylon-${i}`} className="chaos-rise-float" style={{ animationDelay: `${i * 60}ms` }}>
              <polygon
                points={`${p.x},${p.y - 8} ${p.x + 3.2},${p.y} ${p.x},${p.y + 6} ${p.x - 3.2},${p.y}`}
                fill="#c084fc"
                stroke="#fdf4ff"
                strokeWidth="0.7"
              />
              <line x1={p.x} y1={p.y} x2={tPt.x} y2={tPt.y} stroke="#e879f9" strokeWidth="0.8" strokeDasharray="3 2" opacity="0.7" />
            </g>
          ))}
        </svg>
        <TrueRing x={tPt.x} y={tPt.y} sizePct={28.0} color="#e879f9" widthPx={2.0} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={30} color="#d946ef" coreColor="#fdf4ff" />
      </>
    );
  }

  // =========================================================================
  // 5. SONIC THE HEDGEHOG — Spin Dash cobalt vortex + golden rings bursting
  // =========================================================================
  if (characterId === 'chaos-sonic') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(37,99,235,0.34) 0%, rgba(4,12,32,0.84) 78%)"
          barColor="#3b82f6"
          flashColor="#bfdbfe"
        />
        <EnergyFunnelCone
          from={actorPt}
          to={tPt}
          outerColor="#1d4ed8"
          midColor="#38bdf8"
          coreColor="#f0f9ff"
          startWidth={3.2}
          endWidth={11}
          delayMs={60}
          showMachRings
        />
        {/* Cobalt Spin Dash vortex sphere */}
        <div
          className="absolute pointer-events-none chaos-spiral-rotate"
          style={{ left: `${tPt.x}%`, top: `${tPt.y}%`, width: '28%', aspectRatio: '1 / 1' }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            <circle cx="50" cy="50" r="36" fill="rgba(37,99,235,0.28)" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="24 10" />
            <circle cx="50" cy="50" r="24" fill="none" stroke="#f0f9ff" strokeWidth="2.8" strokeDasharray="16 8" />
          </svg>
        </div>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Bursting golden Super-Rings at impact */}
          {[-45, 0, 45, 135, 180, -135].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={`burst-${deg}`}
                cx={tPt.x + Math.cos(rad) * 12}
                cy={tPt.y + Math.sin(rad) * 12}
                r="2.8"
                fill="none"
                stroke="#fde047"
                strokeWidth="1.4"
                className="chaos-rise-float"
                style={{ animationDelay: `${100 + i * 45}ms` }}
              />
            );
          })}
        </svg>
        {[0.18, 0.36, 0.54, 0.72, 0.9].map((t, i) => {
          const rx = actorPt.x + (tPt.x - actorPt.x) * t;
          const ry = actorPt.y + (tPt.y - actorPt.y) * t + (i % 2 === 0 ? -3.5 : 3.5);
          return (
            <TrueRing
              key={`sonic-ring-${t}`}
              x={rx}
              y={ry}
              sizePct={8.4}
              color="#facc15"
              widthPx={1.8}
              delayMs={i * 55}
            />
          );
        })}
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={28} color="#facc15" coreColor="#fefce8" />
      </>
    );
  }

  // =========================================================================
  // 6. SHADOW THE HEDGEHOG — Chaos Control time-stop dome + 5 crimson Chaos Spears
  // =========================================================================
  if (characterId === 'chaos-shadow') {
    const spears = [
      { ox: -16, oy: -20, d: 80 },
      { ox: -8, oy: -24, d: 130 },
      { ox: 0, oy: -26, d: 180 },
      { ox: 8, oy: -24, d: 230 },
      { ox: 16, oy: -20, d: 280 },
    ];
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(16,185,129,0.28) 0%, rgba(12,2,4,0.88) 78%)"
          barColor="#ef4444"
          flashColor="#4ade80"
        />
        {/* Emerald-red Chaos Control time-stop dome */}
        <div
          className="absolute pointer-events-none chaos-time-invert"
          style={{ left: `${tPt.x}%`, top: `${tPt.y}%`, width: '56%', aspectRatio: '1 / 1' }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            <circle cx="50" cy="50" r="46" fill="rgba(16,185,129,0.14)" stroke="#22c55e" strokeWidth="1.8" strokeDasharray="6 4" />
            <circle cx="50" cy="50" r="36" fill="none" stroke="#ef4444" strokeWidth="1.4" strokeDasharray="4 6" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={`tick-${deg}`}
                  x1={50 + Math.cos(rad) * 40}
                  y1={50 + Math.sin(rad) * 40}
                  x2={50 + Math.cos(rad) * 46}
                  y2={50 + Math.sin(rad) * 46}
                  stroke="#86efac"
                  strokeWidth="1.2"
                />
              );
            })}
          </svg>
        </div>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d={buildLightning(actorPt.x, actorPt.y, tPt.x, tPt.y, 1.8, 4.4, 9)} fill="none" stroke="#ef4444" strokeWidth="2.1" className="chaos-strobe-bolt" />
          {/* 5 converging crimson Chaos Spears */}
          {spears.map((s, i) => (
            <g key={`spear-${i}`} className="chaos-spear-strike" style={{ animationDelay: `${s.d}ms` }}>
              <line
                x1={tPt.x + s.ox}
                y1={tPt.y + s.oy}
                x2={tPt.x}
                y2={tPt.y}
                stroke="#ef4444"
                strokeWidth="2.6"
              />
              <line
                x1={tPt.x + s.ox}
                y1={tPt.y + s.oy}
                x2={tPt.x}
                y2={tPt.y}
                stroke="#fef2f2"
                strokeWidth="1.0"
              />
            </g>
          ))}
        </svg>
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={30} color="#ef4444" coreColor="#fef2f2" delayMs={210} />
      </>
    );
  }

  // =========================================================================
  // 7. NEO METAL SONIC — Bio-data hex reticle + V. Maximum Overdrive beam
  // =========================================================================
  if (characterId === 'chaos-neo-metal-sonic') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(29,78,216,0.34) 0%, rgba(6,6,20,0.88) 78%)"
          barColor="#ef4444"
          flashColor="#93c5fd"
        />
        <EnergyFunnelCone
          from={actorPt}
          to={tPt}
          outerColor="#1e40af"
          midColor="#60a5fa"
          coreColor="#f8fafc"
          startWidth={3.2}
          endWidth={12}
          showMachRings
        />
        <div
          className="absolute pointer-events-none chaos-spiral-rotate"
          style={{ left: `${tPt.x}%`, top: `${tPt.y}%`, width: '28%', aspectRatio: '1 / 1' }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            <polygon
              points="50,8 88,29 88,71 50,92 12,71 12,29"
              fill="none"
              stroke="#ef4444"
              strokeWidth="2.4"
              strokeDasharray="10 6"
            />
            <polygon
              points="50,20 76,35 76,65 50,80 24,65 24,35"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.6"
            />
          </svg>
        </div>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d={buildLightning(actorPt.x, actorPt.y, tPt.x, tPt.y, 2.3, 4.0, 9)} fill="none" stroke="#93c5fd" strokeWidth="1.8" className="chaos-strobe-bolt" />
          <path d={buildLightning(actorPt.x, actorPt.y, tPt.x, tPt.y, 4.9, 3.0, 8)} fill="none" stroke="#ef4444" strokeWidth="1.1" className="chaos-strobe-bolt" />
        </svg>
        <TrueRing x={tPt.x} y={tPt.y} sizePct={24.0} color="#ef4444" widthPx={1.8} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={26} color="#38bdf8" coreColor="#f8fafc" />
      </>
    );
  }

  // =========================================================================
  // 8. KRATOS (GoW 3) — Blade of Olympus pillar + fiery Blades of Exile chains
  // =========================================================================
  if (characterId === 'chaos-kratos-gow3') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(220,38,38,0.4) 0%, rgba(24,4,4,0.88) 78%)"
          barColor="#dc2626"
          flashColor="#fef08a"
        />
        {/* Vertical golden Blade of Olympus divine pillar */}
        <EnergyFunnelCone
          from={{ x: tPt.x, y: 0 }}
          to={{ x: tPt.x, y: Math.min(98, tPt.y + 8) }}
          outerColor="#b45309"
          midColor="#facc15"
          coreColor="#fffbeb"
          startWidth={3.6}
          endWidth={12}
          delayMs={70}
          showMachRings
        />
        {!isCloseRange && (
          <EnergyFunnelCone
            from={actorPt}
            to={tPt}
            outerColor="#991b1b"
            midColor="#f97316"
            coreColor="#fef08a"
            startWidth={2.0}
            endWidth={8.5}
            delayMs={20}
            showMachRings={false}
          />
        )}
        <SculptedBladeCut
          x={tPt.x}
          y={tPt.y}
          angleDeg={42}
          lengthPct={48}
          heightPct={19}
          outerColor="#b91c1c"
          midColor="#f97316"
          coreColor="#fef3c7"
          wipeClass="vfx-blade-wipe-1"
        />
        <SculptedBladeCut
          x={tPt.x}
          y={tPt.y}
          angleDeg={-42}
          lengthPct={48}
          heightPct={19}
          outerColor="#dc2626"
          midColor="#fb923c"
          coreColor="#fffbeb"
          wipeClass="vfx-blade-wipe-2"
          flipCurve
          delayMs={90}
        />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Twin fiery chain whips from actor to target */}
          <path d={buildCurvedArc(actorPt.x, actorPt.y, tPt.x, tPt.y, 18)} fill="none" stroke="#f97316" strokeWidth="2.2" className="chaos-chain-whip" />
          <path d={buildCurvedArc(actorPt.x, actorPt.y, tPt.x, tPt.y, -18)} fill="none" stroke="#dc2626" strokeWidth="2.2" className="chaos-chain-whip" style={{ animationDelay: '70ms' }} />
        </svg>
        <TrueRing x={tPt.x} y={tPt.y} sizePct={28.0} color="#facc15" widthPx={2.2} />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={44.0} color="#dc2626" widthPx={1.5} delayMs={120} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={32} color="#facc15" coreColor="#fffbeb" />
      </>
    );
  }

  // =========================================================================
  // 9. KRATOS (RAGNAROK) — Close Leviathan cleave vs Thrown Axe & Draupnir Spears
  // =========================================================================
  if (characterId === 'chaos-kratos-ragnarok') {
    const useDraupnirRanged = !isCloseRange && (pieceType === 'q' || sqDist >= 3);
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(56,189,248,0.34) 0%, rgba(6,16,30,0.88) 78%)"
          barColor={useDraupnirRanged ? '#facc15' : '#38bdf8'}
          flashColor={useDraupnirRanged ? '#fef08a' : '#bae6fd'}
        />
        {/* Frosty Norse crystalline snowflake bloom */}
        <div
          className="absolute pointer-events-none chaos-frost-bloom"
          style={{ left: `${tPt.x}%`, top: `${tPt.y}%`, width: '34%', aspectRatio: '1 / 1' }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            <circle cx="50" cy="50" r="36" fill="none" stroke="#7dd3fc" strokeWidth="1.4" strokeDasharray="6 4" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <g key={`axe-f-${deg}`} transform={`rotate(${deg} 50 50)`}>
                <line x1="50" y1="50" x2="50" y2="8" stroke="#e0f2fe" strokeWidth="2.2" />
                <line x1="50" y1="22" x2="40" y2="14" stroke="#38bdf8" strokeWidth="1.6" />
                <line x1="50" y1="22" x2="60" y2="14" stroke="#38bdf8" strokeWidth="1.6" />
              </g>
            ))}
          </svg>
        </div>
        {isCloseRange ? (
          <>
            <SculptedBladeCut
              x={tPt.x}
              y={tPt.y}
              angleDeg={slashAngle + 14}
              lengthPct={44}
              heightPct={16}
              outerColor="#0284c7"
              midColor="#7dd3fc"
              coreColor="#f0f9ff"
              wipeClass="vfx-blade-wipe-1"
            />
            <SculptedBladeCut
              x={tPt.x}
              y={tPt.y}
              angleDeg={slashAngle - 34}
              lengthPct={40}
              heightPct={14}
              outerColor="#d97706"
              midColor="#fde047"
              coreColor="#fffbeb"
              wipeClass="vfx-blade-wipe-2"
              flipCurve
              delayMs={100}
            />
          </>
        ) : (
          <>
            {/* Ranged frost/wind launch trail + spinning thrown Leviathan Axe */}
            <EnergyFunnelCone
              from={actorPt}
              to={tPt}
              outerColor={useDraupnirRanged ? '#b45309' : '#0284c7'}
              midColor={useDraupnirRanged ? '#fde047' : '#7dd3fc'}
              coreColor="#ffffff"
              startWidth={2.0}
              endWidth={9.5}
              delayMs={40}
              showMachRings
            />
            {!useDraupnirRanged && (
              <div
                className="absolute w-[12%] h-[12%] vfx-projectile-fly pointer-events-none"
                style={
                  {
                    '--from-x': `${actorPt.x}%`,
                    '--from-y': `${actorPt.y}%`,
                    '--to-x': `${tPt.x}%`,
                    '--to-y': `${tPt.y}%`,
                  } as React.CSSProperties
                }
              >
                <svg viewBox="0 0 64 64" className="w-full h-full overflow-visible">
                  <circle cx="32" cy="26" r="26" fill="rgba(56,189,248,0.18)" />
                  {/* Curved hickory shaft with leather grip wraps & gold pommel */}
                  <path d="M29 10 L35 10 L34 56 Q32 58 30 56 Z" fill="#78350f" stroke="#451a03" strokeWidth="1.2" />
                  <line x1="29.5" y1="36" x2="34.5" y2="38" stroke="#92400e" strokeWidth="1.6" />
                  <line x1="29.5" y1="42" x2="34.5" y2="44" stroke="#92400e" strokeWidth="1.6" />
                  <line x1="30" y1="48" x2="34" y2="50" stroke="#92400e" strokeWidth="1.6" />
                  <polygon points="29,55 35,55 33.5,60 30.5,60" fill="#ca8a04" stroke="#fef08a" strokeWidth="0.6" />
                  {/* Bearded frost-rune Leviathan blade */}
                  <path d="M8 14 Q28 10 31 19 L31 30 Q20 38 6 28 Q10 21 8 14 Z" fill="#bae6fd" stroke="#38bdf8" strokeWidth="1.8" />
                  <path d="M8 14 Q14 21 6 28 L12 26 Q18 20 13 15 Z" fill="#ffffff" opacity="0.85" />
                  <path d="M16 19 L25 22 L19 26" fill="none" stroke="#0284c7" strokeWidth="1.2" />
                  {/* Counter-head forged steel poll */}
                  <polygon points="33,16 48,15 47,28 33,26" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.2" />
                  <rect x="28" y="18" width="8" height="7" rx="1" fill="#ca8a04" stroke="#fef08a" strokeWidth="0.7" />
                </svg>
              </div>
            )}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* 3 Draupnir wind spears launching from actor to target */}
              {[-6, 0, 6].map((off, i) => (
                <path
                  key={`draup-${off}`}
                  d={buildCurvedArc(actorPt.x, actorPt.y, tPt.x, tPt.y, off)}
                  fill="none"
                  stroke={i === 1 ? '#fffbeb' : '#fde047'}
                  strokeWidth={i === 1 ? '2.2' : '1.6'}
                  pathLength={100}
                  className="vfx-beam-core"
                  style={{ animationDelay: `${60 + i * 65}ms` }}
                />
              ))}
            </svg>
          </>
        )}
        <TrueRing x={tPt.x} y={tPt.y} sizePct={32.0} color={useDraupnirRanged ? '#fde047' : '#38bdf8'} widthPx={2.2} delayMs={90} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={28} color="#38bdf8" coreColor="#f8fafc" delayMs={110} />
      </>
    );
  }

  // =========================================================================
  // 10. SPAWN — 4 corner living Hell-Chains + emerald Necroplasm ring
  // =========================================================================
  if (characterId === 'chaos-spawn') {
    const corners = [
      { x: 0, y: 0, d: 0 },
      { x: 100, y: 0, d: 60 },
      { x: 0, y: 100, d: 110 },
      { x: 100, y: 100, d: 160 },
    ];
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(16,185,129,0.28) 0%, rgba(2,6,4,0.92) 76%)"
          barColor="#10b981"
          flashColor="#dc2626"
        />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {corners.map((c, i) => (
            <React.Fragment key={`chain-${i}`}>
              <path
                d={buildCurvedArc(c.x, c.y, tPt.x, tPt.y, i % 2 === 0 ? 12 : -12)}
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="2.4"
                className="chaos-chain-whip"
                style={{ animationDelay: `${c.d}ms` }}
              />
              <path
                d={buildCurvedArc(c.x, c.y, tPt.x, tPt.y, i % 2 === 0 ? 12 : -12)}
                fill="none"
                stroke="#10b981"
                strokeWidth="0.9"
                className="chaos-chain-whip"
                style={{ animationDelay: `${c.d}ms` }}
              />
            </React.Fragment>
          ))}
        </svg>
        <TrueRing x={tPt.x} y={tPt.y} sizePct={26.0} color="#10b981" widthPx={2.6} />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={40.0} color="#dc2626" widthPx={1.5} delayMs={120} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={30} color="#10b981" coreColor="#d1fae5" />
      </>
    );
  }

  // =========================================================================
  // 11. THE QU — Golden DNA double-helix + orbiting matter-rewrite nodes
  // =========================================================================
  if (characterId === 'chaos-the-qu') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(245,158,11,0.34) 0%, rgba(24,14,2,0.88) 78%)"
          barColor="#f59e0b"
          flashColor="#fef08a"
        />
        <div
          className="absolute pointer-events-none chaos-spiral-rotate"
          style={{ left: `${tPt.x}%`, top: `${tPt.y}%`, width: '36%', aspectRatio: '1 / 1' }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            <circle cx="50" cy="50" r="38" fill="none" stroke="#fbbf24" strokeWidth="1.3" strokeDasharray="4 6" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <rect
                  key={`qu-node-${deg}`}
                  x={50 + Math.cos(rad) * 36 - 2.5}
                  y={50 + Math.sin(rad) * 36 - 2.5}
                  width="5"
                  height="5"
                  fill="#fef08a"
                  transform={`rotate(45 ${50 + Math.cos(rad) * 36} ${50 + Math.sin(rad) * 36})`}
                />
              );
            })}
          </svg>
        </div>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d={buildHelix(actorPt.x, actorPt.y, tPt.x, tPt.y, 0, 5.5, 5)} fill="none" stroke="#f59e0b" strokeWidth="2.4" pathLength={100} className="vfx-beam-core" />
          <path d={buildHelix(actorPt.x, actorPt.y, tPt.x, tPt.y, Math.PI, 5.5, 5)} fill="none" stroke="#fef08a" strokeWidth="2" pathLength={100} className="vfx-beam-bolt" />
        </svg>
        <TrueRing x={tPt.x} y={tPt.y} sizePct={28.0} color="#fbbf24" widthPx={2.0} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={28} color="#f59e0b" coreColor="#fefce8" />
      </>
    );
  }

  // =========================================================================
  // 12. HOMELANDER — Twin razor-thin blazing crimson Heat Vision lasers
  // =========================================================================
  if (characterId === 'chaos-homelander') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(239,68,68,0.34) 0%, rgba(6,16,38,0.88) 78%)"
          barColor="#ef4444"
          flashColor="#fecaca"
        />
        <ChargeAura x={actorPt.x - 1.5} y={actorPt.y} color="#ef4444" core="#ffffff" sizePct={16} />
        <ChargeAura x={actorPt.x + 1.5} y={actorPt.y} color="#ef4444" core="#ffffff" sizePct={16} />
        {/* Twin heat-vision lasers rendered exclusively in Canvas 2D */}
        <TrueRing x={tPt.x} y={tPt.y} sizePct={26.0} color="#f97316" widthPx={2.2} />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={40.0} color="#ef4444" widthPx={1.4} delayMs={90} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={30} color="#ef4444" coreColor="#ffffff" />
      </>
    );
  }

  // =========================================================================
  // 13. OMNI-MAN — Supersonic Mach cone streak + Viltrumite knifehand chop + craters
  // =========================================================================
  if (characterId === 'chaos-omni-man') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(220,38,38,0.34) 0%, rgba(18,18,22,0.88) 78%)"
          barColor="#f8fafc"
          flashColor="#fee2e2"
        />
        {!isCloseRange && (
          <EnergyFunnelCone
            from={actorPt}
            to={tPt}
            outerColor="#b91c1c"
            midColor="#f8fafc"
            coreColor="#ffffff"
            startWidth={2.8}
            endWidth={16}
            delayMs={40}
            showMachRings
          />
        )}
        <SculptedBladeCut
          x={tPt.x}
          y={tPt.y}
          angleDeg={slashAngle}
          lengthPct={44}
          heightPct={16}
          outerColor="#dc2626"
          midColor="#f8fafc"
          coreColor="#ffffff"
          wipeClass="vfx-blade-wipe-1"
          delayMs={isCloseRange ? 20 : 80}
        />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[0, 52, 108, 165, 224, 285, 332].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const dx = tPt.x + Math.cos(rad) * 14;
            const dy = tPt.y + Math.sin(rad) * 14;
            return (
              <polygon
                key={`debris-${deg}`}
                points={`${dx},${dy - 2.4} ${dx + 2.8},${dy + 1} ${dx - 1.5},${dy + 2.2}`}
                fill="#e2e8f0"
                className="chaos-rise-float"
                style={{ animationDelay: `${i * 45}ms` }}
              />
            );
          })}
        </svg>
        <TrueRing x={tPt.x} y={tPt.y} sizePct={22.0} color="#f8fafc" widthPx={2.8} />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={38.0} color="#ef4444" widthPx={2.2} delayMs={90} />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={56.0} color="#fca5a5" widthPx={1.4} delayMs={180} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={32} color="#ef4444" coreColor="#ffffff" />
      </>
    );
  }

  // =========================================================================
  // 14. KAIJU & NORSE REPLACEMENTS (Mothra, Kong, Mechagodzilla, Odin, Thor, Kylo Ren)
  // =========================================================================
  if (characterId === 'chaos-mothra') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(251,191,36,0.34) 0%, rgba(16,12,28,0.88) 78%)"
          barColor="#fbbf24"
          flashColor="#fef08a"
        />
        <EnergyFunnelCone
          from={actorPt}
          to={tPt}
          outerColor="#f59e0b"
          midColor="#fef08a"
          coreColor="#ffffff"
          startWidth={3.2}
          endWidth={18}
          showMachRings
        />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={28.0} color="#fef08a" widthPx={2.4} />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={46.0} color="#38bdf8" widthPx={1.5} delayMs={110} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={32} color="#fbbf24" coreColor="#ffffff" />
      </>
    );
  }

  if (characterId === 'chaos-kong') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(56,189,248,0.34) 0%, rgba(18,10,4,0.88) 78%)"
          barColor="#38bdf8"
          flashColor="#e0f2fe"
        />
        <SculptedBladeCut
          x={tPt.x}
          y={tPt.y}
          angleDeg={-34}
          lengthPct={52}
          heightPct={16}
          outerColor="#0284c7"
          midColor="#38bdf8"
          coreColor="#ffffff"
          wipeClass="vfx-blade-wipe-1"
        />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={28.0} color="#f59e0b" widthPx={2.6} />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={48.0} color="#38bdf8" widthPx={1.8} delayMs={110} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={30} color="#38bdf8" coreColor="#ffffff" />
      </>
    );
  }

  if (characterId === 'chaos-mechagodzilla') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(239,68,68,0.4) 0%, rgba(8,8,12,0.92) 78%)"
          barColor="#ef4444"
          flashColor="#fecaca"
        />
        <EnergyFunnelCone
          from={actorPt}
          to={tPt}
          outerColor="#991b1b"
          midColor="#ef4444"
          coreColor="#ffffff"
          startWidth={3.0}
          endWidth={16}
          showMachRings
        />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={26.0} color="#ef4444" widthPx={2.6} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={34} color="#ef4444" coreColor="#ffffff" />
      </>
    );
  }

  if (characterId === 'chaos-odin-gow' || characterId === 'chaos-thor-gow') {
    const isThor = characterId === 'chaos-thor-gow';
    return (
      <>
        <ChaosDarkBackdrop
          tint={
            isThor
              ? 'radial-gradient(circle at 50% 50%, rgba(56,189,248,0.4) 0%, rgba(4,12,26,0.92) 78%)'
              : 'radial-gradient(circle at 50% 50%, rgba(99,102,241,0.42) 0%, rgba(6,4,18,0.92) 78%)'
          }
          barColor={primary}
          flashColor={secondary}
        />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[1.3, 3.1, 4.9, 6.7].map((seed, i) => (
            <path
              key={`norse-${i}`}
              d={buildLightning(actorPt.x, actorPt.y, tPt.x, tPt.y, seed, 5.4 - i * 0.7, 9)}
              fill="none"
              stroke={i % 2 === 0 ? primary : secondary}
              strokeWidth={i === 0 ? '2.6' : '1.4'}
              className="chaos-strobe-bolt"
            />
          ))}
        </svg>
        <TrueRing x={tPt.x} y={tPt.y} sizePct={28.0} color={primary} widthPx={2.4} />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={46.0} color={secondary} widthPx={1.5} delayMs={120} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={30} color={primary} coreColor="#ffffff" />
      </>
    );
  }

  if (characterId === 'chaos-kylo-ren') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(220,38,38,0.38) 0%, rgba(4,4,8,0.92) 78%)"
          barColor="#dc2626"
          flashColor="#fca5a5"
        />
        <SculptedBladeCut
          x={tPt.x}
          y={tPt.y}
          angleDeg={slashAngle}
          lengthPct={48}
          heightPct={15}
          outerColor="#991b1b"
          midColor="#ef4444"
          coreColor="#ffffff"
          wipeClass="vfx-blade-wipe-1"
        />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={26.0} color="#ef4444" widthPx={2.8} choke />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={42.0} color="#fca5a5" widthPx={1.5} dashed choke delayMs={90} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={28} color="#ef4444" coreColor="#ffffff" />
      </>
    );
  }

  // =========================================================================
  // 15. JURASSIC APEX — Snapping glowing predator jaws + Claw Scar + leap lunge
  // =========================================================================
  if (
    characterId === 'chaos-rexy' ||
    characterId === 'chaos-spinosaurus' ||
    characterId === 'chaos-indominus-rex' ||
    characterId === 'chaos-indoraptor' ||
    characterId === 'chaos-giganotosaurus' ||
    characterId === 'chaos-d-rex'
  ) {
    const isIndo = characterId === 'chaos-indominus-rex';
    const isRaptor = characterId === 'chaos-indoraptor';
    return (
      <>
        <ChaosDarkBackdrop
          tint={`radial-gradient(circle at 50% 50%, ${primary}44 0%, rgba(10,6,2,0.88) 78%)`}
          barColor={primary}
          flashColor={secondary}
        />
        {isIndo && (
          <div
            className="absolute pointer-events-none chaos-time-invert"
            style={{ left: `${tPt.x}%`, top: `${tPt.y}%`, width: '48%', aspectRatio: '1 / 1' }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#cbd5e1" strokeWidth="1.6" strokeDasharray="3 5" opacity="0.7" />
              <circle cx="50" cy="50" r="30" fill="none" stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="6 4" opacity="0.65" />
            </svg>
          </div>
        )}
        <SculptedClawScar x={tPt.x} y={tPt.y} angleDeg={32} sizePct={44} outerColor={primary} coreColor="#fef3c7" />
        {isRaptor && (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1={actorPt.x} y1={actorPt.y} x2={tPt.x} y2={tPt.y} stroke="#ef4444" strokeWidth="1" strokeDasharray="3 2" opacity="0.8" />
            <circle cx={tPt.x} cy={tPt.y} r="7.5" fill="none" stroke="#ef4444" strokeWidth="1.2" />
            <circle cx={tPt.x} cy={tPt.y} r="1.8" fill="#ef4444" />
          </svg>
        )}
      </>
    );
  }

  // =========================================================================
  // 19. GRIM REAPER — Monochrome fog + colossal silver crescent Scythe + souls
  // =========================================================================
  if (characterId === 'chaos-grim-reaper') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(148,163,184,0.28) 0%, rgba(2,2,4,0.94) 74%)"
          barColor="#e2e8f0"
          flashColor="#dc2626"
        />
        <SculptedBladeCut
          x={tPt.x}
          y={tPt.y}
          angleDeg={-22}
          lengthPct={56}
          heightPct={22}
          outerColor="#475569"
          midColor="#cbd5e1"
          coreColor="#f8fafc"
          wipeClass="vfx-blade-wipe-1"
          delayMs={isCloseRange ? 20 : 80}
        />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {!isCloseRange && (
            <>
              <path d={buildCurvedArc(actorPt.x, actorPt.y, tPt.x, tPt.y, -13)} fill="none" stroke="#e2e8f0" strokeWidth="1.9" pathLength={100} className="vfx-beam-core" />
              <path d={buildCurvedArc(actorPt.x, actorPt.y, tPt.x, tPt.y, 13)} fill="none" stroke="#dc2626" strokeWidth="1.3" pathLength={100} className="vfx-beam-bolt" />
            </>
          )}
          {[-10, 0, 10].map((ox, i) => (
            <circle
              key={`soul-${i}`}
              cx={tPt.x + ox}
              cy={tPt.y + 8}
              r="2.2"
              fill="#dc2626"
              opacity="0.8"
              className="chaos-rise-float"
              style={{ animationDelay: `${i * 110}ms` }}
            />
          ))}
        </svg>
        <TrueRing x={tPt.x} y={tPt.y} sizePct={30.0} color="#e2e8f0" widthPx={1.8} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={28} color="#dc2626" coreColor="#f8fafc" />
      </>
    );
  }

  // =========================================================================
  // 20. HYDRA — Triple-headed serpentine fang lunge & corrosive venom bite
  // =========================================================================
  if (characterId === 'chaos-hydra') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(16,185,129,0.34) 0%, rgba(4,16,8,0.88) 78%)"
          barColor="#10b981"
          flashColor="#a3e635"
        />
        <SculptedClawScar x={tPt.x} y={tPt.y} angleDeg={slashAngle} sizePct={42} outerColor="#16a34a" coreColor="#fef08a" />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[-10, 0, 10].map((ox, i) => (
            <path
              key={`hyd-${i}`}
              d={buildHelix(actorPt.x + ox * 0.6, actorPt.y - 3, tPt.x, tPt.y, i * 2.1, isCloseRange ? 2.8 : 5.2, isCloseRange ? 2 : 3)}
              fill="none"
              stroke={i === 1 ? '#fde047' : '#22c55e'}
              strokeWidth={i === 1 ? '2.4' : '1.9'}
              pathLength={100}
              className="vfx-beam-core"
            />
          ))}
        </svg>
        <TrueRing x={tPt.x} y={tPt.y} sizePct={30.0} color="#a3e635" widthPx={2.2} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={28} color="#22c55e" coreColor="#fef08a" />
      </>
    );
  }

  // =========================================================================
  // 21. ANGRY BIRDS SPACE — Red Sling-Scope / Chuck Lazer / Bomb Supernova
  // =========================================================================
  if (characterId === 'chaos-red-space') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(239,68,68,0.34) 0%, rgba(4,6,22,0.88) 78%)"
          barColor="#ef4444"
          flashColor="#fecaca"
        />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d={buildCurvedArc(actorPt.x, actorPt.y, tPt.x, tPt.y, -16)} fill="none" stroke="#f8fafc" strokeWidth="1.6" strokeDasharray="3 3" className="chaos-chain-whip" />
          <line x1={tPt.x - 10} y1={tPt.y} x2={tPt.x + 10} y2={tPt.y} stroke="#ffffff" strokeWidth="0.9" />
          <line x1={tPt.x} y1={tPt.y - 10} x2={tPt.x} y2={tPt.y + 10} stroke="#ffffff" strokeWidth="0.9" />
        </svg>
        <TrueRing x={tPt.x} y={tPt.y} sizePct={28.0} color="#38bdf8" widthPx={1.4} dashed />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={20.0} color="#ef4444" widthPx={2.4} delayMs={100} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={28} color="#ef4444" coreColor="#ffffff" />
      </>
    );
  }

  if (characterId === 'chaos-chuck-space') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(168,85,247,0.38) 0%, rgba(8,4,24,0.88) 78%)"
          barColor="#a855f7"
          flashColor="#e9d5ff"
        />
        <EnergyFunnelCone
          from={actorPt}
          to={tPt}
          outerColor="#7e22ce"
          midColor="#c084fc"
          coreColor="#ffffff"
          startWidth={2.4}
          endWidth={9.5}
          delayMs={50}
          showMachRings
        />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <circle cx={tPt.x} cy={tPt.y} r="10" fill="none" stroke="#a855f7" strokeWidth="1.6" />
          <line x1={tPt.x - 12} y1={tPt.y} x2={tPt.x + 12} y2={tPt.y} stroke="#e9d5ff" strokeWidth="1" />
          <line x1={tPt.x} y1={tPt.y - 12} x2={tPt.x} y2={tPt.y + 12} stroke="#e9d5ff" strokeWidth="1" />
        </svg>
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={30} color="#c084fc" coreColor="#ffffff" />
      </>
    );
  }

  if (characterId === 'chaos-bomb-space') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(249,115,22,0.44) 0%, rgba(14,4,2,0.9) 78%)"
          barColor="#f97316"
          flashColor="#fef08a"
        />
        <ChargeAura x={tPt.x} y={tPt.y} color="#f97316" core="#fffbeb" sizePct={46} />
        <SculptedImpactNova
          x={tPt.x}
          y={tPt.y}
          sizePct={48}
          outer="#dc2626"
          mid="#f97316"
          core="#fffbeb"
        />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={24.0} color="#fffbeb" widthPx={3.2} />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={44.0} color="#f97316" widthPx={2.8} delayMs={80} />
        <TrueRing x={tPt.x} y={tPt.y} sizePct={64.0} color="#ef4444" widthPx={1.8} delayMs={160} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={38} color="#f97316" coreColor="#fffbeb" />
      </>
    );
  }

  // =========================================================================
  // 22. STAR WARS — Signature movie/show VFX for every Jedi & Sith!
  // =========================================================================
  if (characterId === 'chaos-darth-sidious') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(168,85,247,0.42) 0%, rgba(6,2,18,0.92) 78%)"
          barColor="#a855f7"
          flashColor="#e9d5ff"
        />
        <ChargeAura x={actorPt.x} y={actorPt.y} color="#a855f7" core="#f5f3ff" sizePct={26} />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[1.1, 2.3, 3.7, 5.1, 6.4, 7.8].map((seed, i) => (
            <path
              key={`sid-${i}`}
              d={buildLightning(actorPt.x, actorPt.y, tPt.x, tPt.y, seed, 6.5 - (i % 3) * 1.1, 11)}
              fill="none"
              stroke={i % 3 === 0 ? '#a855f7' : i % 3 === 1 ? '#38bdf8' : '#f5f3ff'}
              strokeWidth={i === 0 ? '3.0' : '1.35'}
              className="chaos-strobe-bolt"
            />
          ))}
        </svg>
        <TrueRing x={tPt.x} y={tPt.y} sizePct={28.0} color="#c084fc" widthPx={2.2} />
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={32} color="#a855f7" coreColor="#f8fafc" />
      </>
    );
  }

  if (characterId === 'chaos-darth-vader') {
    const isSaberThrow = !isCloseRange && pieceType === 'n';
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(220,38,38,0.38) 0%, rgba(2,2,4,0.94) 76%)"
          barColor="#dc2626"
          flashColor="#dc2626"
        />
        {isCloseRange ? (
          <>
            {/* Rogue One Hallway close-range crimson lightsaber cleave */}
            <SculptedBladeCut
              x={tPt.x}
              y={tPt.y}
              angleDeg={slashAngle}
              lengthPct={48}
              heightPct={15}
              outerColor="#991b1b"
              midColor="#ef4444"
              coreColor="#ffffff"
              wipeClass="vfx-blade-wipe-1"
            />
            <TrueRing x={tPt.x} y={tPt.y} sizePct={24.0} color="#ef4444" widthPx={2.4} />
          </>
        ) : isSaberThrow ? (
          <>
            {/* Knight Saber Throw: spinning crimson blade flying across empty squares */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d={buildCurvedArc(actorPt.x, actorPt.y, tPt.x, tPt.y, 12)} fill="none" stroke="#ef4444" strokeWidth="2.2" pathLength={100} className="vfx-beam-core" />
            </svg>
            <div
              className="absolute w-[18%] h-[18%] vfx-projectile-fly pointer-events-none"
              style={
                {
                  '--from-x': `${actorPt.x}%`,
                  '--from-y': `${actorPt.y}%`,
                  '--to-x': `${tPt.x}%`,
                  '--to-y': `${tPt.y}%`,
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                <circle cx="50" cy="50" r="36" fill="none" stroke="rgba(220,38,38,0.28)" strokeWidth="11" strokeDasharray="36 14" />
                <circle cx="50" cy="50" r="36" fill="none" stroke="#ef4444" strokeWidth="4.2" strokeDasharray="34 16" opacity="0.82" />
                <line x1="4" y1="50" x2="96" y2="50" stroke="rgba(239,68,68,0.34)" strokeWidth="16" strokeLinecap="round" />
                <line x1="8" y1="50" x2="92" y2="50" stroke="#ef4444" strokeWidth="7.8" strokeLinecap="round" />
                <line x1="12" y1="50" x2="88" y2="50" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
                {/* Darth Vader durasteel ribbed hilt + control box + shroud */}
                <rect x="42" y="45.5" width="16" height="9" rx="1.5" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.2" />
                <rect x="47" y="44" width="6" height="12" rx="0.8" fill="#1e293b" stroke="#64748b" strokeWidth="0.9" />
                <circle cx="50" cy="50" r="1.4" fill="#ef4444" />
              </svg>
            </div>
            <TrueRing x={tPt.x} y={tPt.y} sizePct={28.0} color="#ef4444" widthPx={2.2} delayMs={180} />
          </>
        ) : (
          <>
            {/* Ranged Force Choke: dark crimson Force tendrils + triple constricting rings */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d={buildCurvedArc(actorPt.x, actorPt.y, tPt.x, tPt.y, -8)} fill="none" stroke="#b91c1c" strokeWidth="1.9" pathLength={100} className="vfx-beam-core" />
              <path d={buildCurvedArc(actorPt.x, actorPt.y, tPt.x, tPt.y, 8)} fill="none" stroke="#ef4444" strokeWidth="1.4" pathLength={100} className="vfx-beam-bolt" />
            </svg>
            <TrueRing x={tPt.x} y={tPt.y} sizePct={24.0} color="#dc2626" widthPx={3.0} choke />
            <TrueRing x={tPt.x} y={tPt.y} sizePct={36.0} color="#fca5a5" widthPx={1.6} dashed choke delayMs={90} />
            <TrueRing x={tPt.x} y={tPt.y} sizePct={48.0} color="#991b1b" widthPx={1.2} choke delayMs={170} />
          </>
        )}
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={26} color="#dc2626" coreColor="#ffffff" delayMs={isCloseRange ? 20 : 120} />
      </>
    );
  }

  if (characterId === 'chaos-darth-maul') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(220,38,38,0.36) 0%, rgba(10,2,2,0.9) 78%)"
          barColor="#ef4444"
          flashColor="#fca5a5"
        />
        {isCloseRange ? (
          <>
            {/* Adjacent: Spinning double-bladed crimson lightsaber cyclone directly on target */}
            <div
              className="absolute pointer-events-none chaos-spiral-rotate"
              style={{ left: `${tPt.x}%`, top: `${tPt.y}%`, width: '42%', aspectRatio: '1 / 1' }}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(220,38,38,0.28)" strokeWidth="9" strokeDasharray="24 10" />
                <line x1="2" y1="50" x2="98" y2="50" stroke="rgba(239,68,68,0.34)" strokeWidth="15" strokeLinecap="round" />
                <line x1="6" y1="50" x2="94" y2="50" stroke="#ef4444" strokeWidth="7.4" strokeLinecap="round" />
                <line x1="8" y1="50" x2="92" y2="50" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
                <rect x="39" y="45" width="22" height="10" rx="1.6" fill="#09090b" stroke="#94a3b8" strokeWidth="1.2" />
                <circle cx="44" cy="50" r="1.4" fill="#ef4444" />
                <circle cx="56" cy="50" r="1.4" fill="#ef4444" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#dc2626" strokeWidth="2" strokeDasharray="20 12" />
              </svg>
            </div>
            <SculptedBladeCut
              x={tPt.x}
              y={tPt.y}
              angleDeg={slashAngle}
              lengthPct={44}
              heightPct={14}
              outerColor="#b91c1c"
              midColor="#ef4444"
              coreColor="#ffffff"
              wipeClass="vfx-blade-wipe-1"
            />
          </>
        ) : (
          <>
            {/* Ranged Saber Throw / Telekinetic Hurricane: spinning double-bladed saber flying from actor to target */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d={buildCurvedArc(actorPt.x, actorPt.y, tPt.x, tPt.y, -10)} fill="none" stroke="#dc2626" strokeWidth="2.2" pathLength={100} className="vfx-beam-core" />
              <path d={buildCurvedArc(actorPt.x, actorPt.y, tPt.x, tPt.y, 10)} fill="none" stroke="#fca5a5" strokeWidth="1.2" pathLength={100} className="vfx-beam-bolt" />
            </svg>
            <div
              className="absolute w-[22%] h-[22%] vfx-projectile-fly pointer-events-none"
              style={
                {
                  '--from-x': `${actorPt.x}%`,
                  '--from-y': `${actorPt.y}%`,
                  '--to-x': `${tPt.x}%`,
                  '--to-y': `${tPt.y}%`,
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                <circle cx="50" cy="50" r="39" fill="none" stroke="rgba(220,38,38,0.28)" strokeWidth="11" strokeDasharray="34 14" />
                <circle cx="50" cy="50" r="38" fill="none" stroke="#dc2626" strokeWidth="4.6" strokeDasharray="34 14" opacity="0.82" />
                <line x1="2" y1="50" x2="98" y2="50" stroke="rgba(239,68,68,0.34)" strokeWidth="16" strokeLinecap="round" />
                <line x1="4" y1="50" x2="96" y2="50" stroke="#ef4444" strokeWidth="8.2" strokeLinecap="round" />
                <line x1="7" y1="50" x2="93" y2="50" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
                {/* Extended twin-emitter Sith saberstaff hilt */}
                <rect x="38" y="45" width="24" height="10" rx="1.8" fill="#09090b" stroke="#94a3b8" strokeWidth="1.4" />
                <circle cx="43.5" cy="50" r="1.4" fill="#ef4444" />
                <circle cx="56.5" cy="50" r="1.4" fill="#ef4444" />
                <line x1="50" y1="45" x2="50" y2="55" stroke="#475569" strokeWidth="1.2" />
              </svg>
            </div>
            <TrueRing x={tPt.x} y={tPt.y} sizePct={30.0} color="#ef4444" widthPx={2.2} delayMs={170} />
          </>
        )}
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={28} color="#ef4444" coreColor="#ffffff" delayMs={isCloseRange ? 20 : 140} />
      </>
    );
  }

  if (characterId === 'chaos-mace-windu') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(168,85,247,0.38) 0%, rgba(12,4,22,0.9) 78%)"
          barColor="#c084fc"
          flashColor="#e9d5ff"
        />
        {isCloseRange ? (
          <>
            {/* Adjacent: Vaapad twin amethyst Lightsaber cross-slash */}
            <SculptedBladeCut
              x={tPt.x}
              y={tPt.y}
              angleDeg={slashAngle}
              lengthPct={46}
              heightPct={15}
              outerColor="#7e22ce"
              midColor="#c084fc"
              coreColor="#ffffff"
              wipeClass="vfx-blade-wipe-1"
            />
            <SculptedBladeCut
              x={tPt.x}
              y={tPt.y}
              angleDeg={slashAngle + 76}
              lengthPct={38}
              heightPct={12}
              outerColor="#6b21a8"
              midColor="#e9d5ff"
              coreColor="#ffffff"
              wipeClass="vfx-blade-wipe-2"
              flipCurve
              delayMs={80}
            />
            <TrueRing x={tPt.x} y={tPt.y} sizePct={28.0} color="#a855f7" widthPx={2.2} />
          </>
        ) : (
          <>
            {/* Ranged Force Crush (Queen 2-3 sq) / Shatterpoint Surge — NO melee sword cut across empty tiles */}
            <EnergyFunnelCone
              from={actorPt}
              to={tPt}
              outerColor="#6b21a8"
              midColor="#c084fc"
              coreColor="#f5f3ff"
              startWidth={2.4}
              endWidth={12}
              delayMs={35}
              showMachRings
            />
            <TrueRing x={tPt.x} y={tPt.y} sizePct={26.0} color="#c084fc" widthPx={3.0} choke delayMs={80} />
            <TrueRing x={tPt.x} y={tPt.y} sizePct={42.0} color="#9333ea" widthPx={2.0} dashed choke delayMs={150} />
          </>
        )}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Shatterpoint amethyst fracture web rays */}
          {[0, 48, 102, 148, 204, 258, 316].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={`shat-${deg}`}
                x1={tPt.x}
                y1={tPt.y}
                x2={tPt.x + Math.cos(rad) * (16 + (i % 2) * 7)}
                y2={tPt.y + Math.sin(rad) * (16 + (i % 2) * 7)}
                stroke="#e9d5ff"
                strokeWidth="1.35"
                className={isCloseRange ? 'chaos-ring-pulse' : 'chaos-choke-tighten'}
              />
            );
          })}
        </svg>
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={28} color="#c084fc" coreColor="#ffffff" delayMs={isCloseRange ? 20 : 110} />
      </>
    );
  }

  if (characterId === 'chaos-yoda') {
    return (
      <>
        <ChaosDarkBackdrop
          tint="radial-gradient(circle at 50% 50%, rgba(34,197,94,0.34) 0%, rgba(2,14,8,0.88) 78%)"
          barColor="#22c55e"
          flashColor="#bbf7d0"
        />
        {isCloseRange ? (
          <>
            {/* Adjacent: Ataru emerald whirlwind + twin emerald Lightsaber cuts */}
            <div
              className="absolute pointer-events-none chaos-spiral-rotate"
              style={{ left: `${tPt.x}%`, top: `${tPt.y}%`, width: '36%', aspectRatio: '1 / 1' }}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                <circle cx="50" cy="50" r="42" fill="rgba(74,222,128,0.14)" />
                <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(34,197,94,0.32)" strokeWidth="7" strokeDasharray="18 10" />
                <circle cx="50" cy="50" r="38" fill="none" stroke="#4ade80" strokeWidth="2.8" strokeDasharray="18 10" />
                <circle cx="50" cy="50" r="28" fill="none" stroke="#86efac" strokeWidth="1.8" strokeDasharray="10 8" />
                <path d="M50 8 Q78 24 88 50" fill="none" stroke="#f0fdf4" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
                <path d="M50 92 Q22 76 12 50" fill="none" stroke="#f0fdf4" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
              </svg>
            </div>
            <SculptedBladeCut
              x={tPt.x}
              y={tPt.y}
              angleDeg={25}
              lengthPct={38}
              heightPct={12}
              outerColor="#16a34a"
              midColor="#4ade80"
              coreColor="#f0fdf4"
              wipeClass="vfx-blade-wipe-1"
            />
            <SculptedBladeCut
              x={tPt.x}
              y={tPt.y}
              angleDeg={-55}
              lengthPct={36}
              heightPct={11}
              outerColor="#15803d"
              midColor="#86efac"
              coreColor="#f0fdf4"
              wipeClass="vfx-blade-wipe-2"
              flipCurve
              delayMs={80}
            />
          </>
        ) : (
          <>
            {/* Ranged: Grand Master emerald Force Repulse wave + cascading Force ripples */}
            <EnergyFunnelCone
              from={actorPt}
              to={tPt}
              outerColor="#15803d"
              midColor="#4ade80"
              coreColor="#f0fdf4"
              startWidth={2.8}
              endWidth={15.5}
              delayMs={35}
              showMachRings
            />
            <TrueRing x={tPt.x} y={tPt.y} sizePct={26.0} color="#86efac" widthPx={2.6} delayMs={60} />
            <TrueRing x={tPt.x} y={tPt.y} sizePct={42.0} color="#22c55e" widthPx={1.8} delayMs={140} />
            <TrueRing x={tPt.x} y={tPt.y} sizePct={58.0} color="#4ade80" widthPx={1.2} dashed delayMs={210} />
          </>
        )}
        <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={26} color="#4ade80" coreColor="#ffffff" delayMs={isCloseRange ? 20 : 100} />
      </>
    );
  }

  // Anakin Skywalker & Obi-Wan Kenobi (Close: Form V/Soresu dual X-slash; Ranged: Force Push / Repulse shockwave)
  return (
    <>
      <ChaosDarkBackdrop
        tint={`radial-gradient(circle at 50% 50%, ${primary}44 0%, rgba(2,6,18,0.88) 78%)`}
        barColor={primary}
        flashColor={secondary}
      />
      {isCloseRange ? (
        <>
          <SculptedBladeCut
            x={tPt.x}
            y={tPt.y}
            angleDeg={slashAngle}
            lengthPct={46}
            heightPct={15}
            outerColor={primary}
            midColor={secondary}
            coreColor="#ffffff"
            wipeClass="vfx-blade-wipe-1"
          />
          <SculptedBladeCut
            x={tPt.x}
            y={tPt.y}
            angleDeg={slashAngle + 86}
            lengthPct={40}
            heightPct={13}
            outerColor={primary}
            midColor="#e0f2fe"
            coreColor="#ffffff"
            wipeClass="vfx-blade-wipe-2"
            flipCurve
            delayMs={90}
          />
        </>
      ) : (
        <>
          <EnergyFunnelCone
            from={actorPt}
            to={tPt}
            outerColor={primary}
            midColor={secondary}
            coreColor="#f0f9ff"
            startWidth={2.6}
            endWidth={14.5}
            delayMs={35}
            showMachRings
          />
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d={buildCurvedArc(actorPt.x, actorPt.y, tPt.x, tPt.y, -9)} fill="none" stroke={secondary} strokeWidth="2.0" pathLength={100} className="vfx-beam-core" />
            <path d={buildCurvedArc(actorPt.x, actorPt.y, tPt.x, tPt.y, 9)} fill="none" stroke="#ffffff" strokeWidth="1.2" pathLength={100} className="vfx-beam-bolt" />
          </svg>
        </>
      )}
      <TrueRing x={tPt.x} y={tPt.y} sizePct={30.0} color={primary} widthPx={2.2} delayMs={isCloseRange ? 10 : 80} />
      <TrueRing x={tPt.x} y={tPt.y} sizePct={44.0} color={secondary} widthPx={1.2} delayMs={isCloseRange ? 100 : 160} />
      <CrossStarGlint x={tPt.x} y={tPt.y} sizePct={28} color={primary} coreColor="#ffffff" delayMs={isCloseRange ? 20 : 100} />
    </>
  );
};
