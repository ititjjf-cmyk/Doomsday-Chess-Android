import React from 'react';
import { SquareCoord } from '../game/chessTypes';
import { AbilityCinematicEvent } from '../game/abilityVfx';
import { ARK_META } from '../game/arkRoster';
import {
  CrossStarGlint,
  EnergyFunnelCone,
  SculptedBladeCut,
  SculptedClawScar,
} from './spectacleGeometry';

interface Pt {
  x: number;
  y: number;
}

interface ArkSpectaclesProps {
  event: AbilityCinematicEvent;
  actorPt: Pt;
  targetPt: Pt | null;
  destPt: Pt | null;
  getSquarePercent: (coord: SquareCoord) => Pt;
}

export function isArkDarkCinema(characterId: string): boolean {
  return characterId.startsWith('ark-');
}

export const ArkSpectacles: React.FC<ArkSpectaclesProps> = ({
  event,
  actorPt,
  targetPt,
  destPt,
}) => {
  const { characterId, vfx } = event;
  const tPt = targetPt ?? destPt ?? actorPt;
  const primary = vfx.primary;
  const secondary = vfx.secondary;
  const meta = ARK_META[characterId];
  const arch = meta?.archetype ?? 'apex-jaws';
  const slashAngle = (Math.atan2(tPt.y - actorPt.y, tPt.x - actorPt.x) * 180) / Math.PI || 28;

  const backdropTint =
    arch === 'titan-meteor'
      ? 'radial-gradient(circle at 50% 50%, rgba(168,85,247,0.42) 0%, rgba(12,2,22,0.92) 78%)'
      : arch === 'frost-breath'
      ? 'radial-gradient(circle at 50% 50%, rgba(56,189,248,0.38) 0%, rgba(4,16,30,0.9) 78%)'
      : arch === 'dragonfire'
      ? 'radial-gradient(circle at 50% 50%, rgba(249,115,22,0.42) 0%, rgba(22,6,2,0.9) 78%)'
      : arch === 'venom-acid'
      ? 'radial-gradient(circle at 50% 50%, rgba(132,204,22,0.34) 0%, rgba(6,16,6,0.9) 78%)'
      : arch === 'lightning-storm'
      ? 'radial-gradient(circle at 50% 50%, rgba(129,140,248,0.4) 0%, rgba(8,6,24,0.92) 78%)'
      : arch === 'healer-sanctuary'
      ? 'radial-gradient(circle at 50% 50%, rgba(52,211,153,0.34) 0%, rgba(4,20,18,0.86) 78%)'
      : arch === 'carrier-transport'
      ? 'radial-gradient(circle at 50% 50%, rgba(56,189,248,0.34) 0%, rgba(6,18,32,0.86) 78%)'
      : arch === 'fortress-bastion'
      ? 'radial-gradient(circle at 50% 50%, rgba(245,158,11,0.32) 0%, rgba(18,12,6,0.88) 78%)'
      : arch === 'torpor-control'
      ? 'radial-gradient(circle at 50% 50%, rgba(168,85,247,0.34) 0%, rgba(14,6,24,0.88) 78%)'
      : `radial-gradient(circle at 50% 50%, ${primary}3d 0%, rgba(4,8,12,0.9) 78%)`;

  const landingPt = destPt ?? tPt;

  return (
    <>
      <div className="absolute inset-0 vfx-dark-cinema" style={{ background: backdropTint }} />
      <div
        className="absolute inset-0 pointer-events-none chaos-impact-flash"
        style={{ background: secondary }}
      />

      {/* Healer Sanctuary glowing halo rings + rising sanctuary motes */}
      {arch === 'healer-sanctuary' && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <circle
            cx={landingPt.x}
            cy={landingPt.y}
            r="14"
            fill="none"
            stroke={primary}
            strokeWidth="1.4"
            strokeDasharray="4 2.5"
            opacity="0.88"
          />
          <circle
            cx={landingPt.x}
            cy={landingPt.y}
            r="9"
            fill={`${primary}22`}
            stroke="#fef3c7"
            strokeWidth="1.1"
          />
          {[-6, -2, 2, 6].map((ox, i) => (
            <path
              key={`ark-heal-${i}`}
              d={`M ${landingPt.x + ox} ${landingPt.y - 3 - (i % 2) * 3} v 3 M ${landingPt.x + ox - 1.5} ${landingPt.y - 1.5 - (i % 2) * 3} h 3`}
              stroke="#fef08a"
              strokeWidth="1.1"
              strokeLinecap="round"
              className="chaos-rise-float"
              style={{ animationDelay: `${i * 80}ms` }}
            />
          ))}
        </svg>
      )}

      {/* Carrier Transport sky portal ring + glide path */}
      {arch === 'carrier-transport' && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line
            x1={actorPt.x}
            y1={actorPt.y}
            x2={landingPt.x}
            y2={landingPt.y}
            stroke={secondary}
            strokeWidth="1.6"
            strokeDasharray="3 2"
            opacity="0.82"
          />
          <circle cx={tPt.x} cy={tPt.y} r="10.5" fill="none" stroke={primary} strokeWidth="1.4" opacity="0.85" />
          <circle cx={landingPt.x} cy={landingPt.y} r="13.5" fill={`${primary}1a`} stroke="#e0f2fe" strokeWidth="1.5" />
        </svg>
      )}

      {/* Fortress Bastion hexagonal barricade dome */}
      {arch === 'fortress-bastion' && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon
            points={[0, 1, 2, 3, 4, 5]
              .map((k) => {
                const a = (k * Math.PI) / 3 - Math.PI / 6;
                return `${tPt.x + Math.cos(a) * 12},${tPt.y + Math.sin(a) * 12}`;
              })
              .join(' ')}
            fill={`${primary}28`}
            stroke={secondary}
            strokeWidth="1.6"
          />
          <circle cx={actorPt.x} cy={actorPt.y} r="9" fill="none" stroke={primary} strokeWidth="1.2" opacity="0.85" />
        </svg>
      )}

      {/* Frost bloom crystals */}
      {arch === 'frost-breath' && (
        <div
          className="absolute pointer-events-none chaos-frost-bloom"
          style={{ left: `${tPt.x}%`, top: `${tPt.y}%`, width: '36%', aspectRatio: '1 / 1' }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <g key={`ark-ice-${deg}`} transform={`rotate(${deg} 50 50)`}>
                <line x1="50" y1="50" x2="50" y2="6" stroke="#e0f2fe" strokeWidth="2.4" />
                <line x1="50" y1="20" x2="39" y2="12" stroke="#38bdf8" strokeWidth="1.6" />
                <line x1="50" y1="20" x2="61" y2="12" stroke="#38bdf8" strokeWidth="1.6" />
              </g>
            ))}
          </svg>
        </div>
      )}

      {/* Stealth pounce / apex jaw claw scars */}
      {(arch === 'apex-jaws' || arch === 'stealth-pounce') && (
        <>
          <SculptedClawScar
            x={tPt.x}
            y={tPt.y}
            angleDeg={slashAngle}
            sizePct={44}
            outerColor={primary}
            coreColor="#fef3c7"
          />
          {arch === 'stealth-pounce' && (
            <SculptedBladeCut
              x={tPt.x}
              y={tPt.y}
              angleDeg={slashAngle + 74}
              lengthPct={42}
              heightPct={12}
              outerColor={primary}
              midColor={secondary}
              coreColor="#ffffff"
              wipeClass="vfx-blade-wipe-2"
              delayMs={70}
            />
          )}
        </>
      )}

      {/* Tek artillery / Dragonfire directional cone highlight */}
      {(arch === 'tek-artillery' || arch === 'dragonfire') && (
        <EnergyFunnelCone
          from={actorPt}
          to={tPt}
          outerColor={primary}
          midColor={secondary}
          coreColor="#ffffff"
          startWidth={3.2}
          endWidth={15.5}
          showMachRings
        />
      )}

      {/* Venom acid & Torpor narcotic mist */}
      {(arch === 'venom-acid' || arch === 'torpor-control') && (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[-11, -4, 3, 10, -7, 7].map((ox, i) => (
            <circle
              key={`ark-acid-${i}`}
              cx={tPt.x + ox}
              cy={tPt.y + (i % 2 === 0 ? -4 : 5)}
              r={2.8 + (i % 3) * 1.2}
              fill={arch === 'torpor-control' ? 'rgba(168,85,247,0.34)' : 'rgba(132,204,22,0.34)'}
              stroke={arch === 'torpor-control' ? '#e9d5ff' : '#bef264'}
              strokeWidth="1.1"
              className="chaos-rise-float"
              style={{ animationDelay: `${i * 65}ms` }}
            />
          ))}
        </svg>
      )}

      {/* Grapple / Tek / Torpor reticle lock */}
      {(arch === 'grapple-snare' || arch === 'tek-artillery' || arch === 'torpor-control') && (
        <div
          className="absolute pointer-events-none rounded-full chaos-true-choke-tighten"
          style={{
            left: `${tPt.x}%`,
            top: `${tPt.y}%`,
            width: '34%',
            aspectRatio: '1 / 1',
            border: `2.4px dashed ${secondary}`,
          }}
        />
      )}

      <CrossStarGlint x={landingPt.x} y={landingPt.y} sizePct={28} color={primary} coreColor="#ffffff" />
    </>
  );
};
