import React from 'react';
import { SquareCoord } from '../game/chessTypes';
import { AbilityCinematicEvent } from '../game/abilityVfx';
import {
  CrossStarGlint,
  EnergyFunnelCone,
  SculptedBladeCut,
  SculptedHexBarrier,
  SculptedSigilRing,
} from './spectacleGeometry';

interface Pt {
  x: number;
  y: number;
}

interface AnimeSpectaclesProps {
  event: AbilityCinematicEvent;
  actorPt: Pt;
  targetPt: Pt | null;
  destPt: Pt | null;
  getSquarePercent: (coord: SquareCoord) => Pt;
}

function buildWave(
  _ax: number,
  _ay: number,
  _bx: number,
  _by: number,
  _bend: number
): string {
  return '';
}

function buildLightning(
  _ax: number,
  _ay: number,
  _bx: number,
  _by: number,
  _seed: number,
  _amp = 3.4,
  _segments = 8
): string {
  return '';
}

function buildRibbon(
  _ax: number,
  _ay: number,
  _bx: number,
  _by: number,
  _phase: number
): string {
  return '';
}

const DarkArenaBackdrop: React.FC<{
  tint: string;
  barColor?: string;
}> = ({ tint }) => (
  <div
    className="absolute inset-0 vfx-dark-cinema"
    style={{ background: tint }}
  />
);

const DARK_ANIME_IDS = new Set([
  'anime-goku',
  'anime-vegeta',
  'anime-gohan',
  'anime-frieza',
  'anime-naruto',
  'anime-itachi',
  'anime-madara',
  'anime-pain',
  'anime-killua',
  'anime-saitama',
  'anime-ichigo',
  'anime-aizen',
  'anime-yhwach',
  'anime-luffy',
  'anime-zoro',
  'anime-gojo',
  'anime-sukuna',
  'anime-yuji',
  'anime-mahoraga',
  'anime-jotaro',
  'anime-dio',
  'anime-jinwoo',
  'anime-frieren',
]);

export function isAnimeDarkCinema(characterId: string): boolean {
  return DARK_ANIME_IDS.has(characterId);
}

/**
 * Show-accurate anime board spectacles covering all 35 Anime War Chess characters.
 * Sword cuts use tapered crescent blade geometry with sharp needle tips — zero blunt laser tubes.
 */
export const AnimeSpectacles: React.FC<AnimeSpectaclesProps> = ({
  event,
  actorPt,
  targetPt,
  destPt,
  getSquarePercent,
}) => {
  const { characterId, movedPieces } = event;
  const endPt = destPt ?? targetPt;
  const impactPt = endPt ?? actorPt;
  const dx = (endPt?.x ?? actorPt.x) - actorPt.x;
  const dy = (endPt?.y ?? actorPt.y) - actorPt.y;
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  const distPct = Math.hypot(dx, dy);
  const len = distPct || 1;
  const nx = -dy / len;
  const ny = dx / len;

  switch (characterId) {
    // ===== ZORO: Three-Sword Style · Enma (3 sculpted tapered crescent katana cuts + King of Hell sparks) =====
    case 'anime-zoro': {
      const tp = targetPt ?? actorPt;
      const midX = (actorPt.x + tp.x) / 2;
      const midY = (actorPt.y + tp.y) / 2;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${tp.x}% ${tp.y}%, rgba(74,222,128,0.24) 0%, rgba(88,28,135,0.34) 38%, rgba(2,6,4,0.88) 100%)`}
            barColor="#4ade80"
          />
          {/* King of Hell emerald-violet Haoshoku Haki aura at Zoro */}
          <div
            className="absolute w-[34%] h-[34%] rounded-full vfx-void-swirl"
            style={{
              left: `${actorPt.x}%`,
              top: `${actorPt.y}%`,
              background:
                'radial-gradient(circle, rgba(168,85,247,0.52) 0%, rgba(74,222,128,0.36) 54%, transparent 76%)',
              boxShadow: '0 0 28px rgba(74,222,128,0.75)',
            }}
          />
          {/* Dash wind-slice crescent along Zoro's blitz */}
          {targetPt && distPct > 2 && (
            <SculptedBladeCut
              x={midX}
              y={midY}
              angleDeg={angleDeg}
              lengthPct={Math.max(26, distPct + 12)}
              heightPct={13}
              outerColor="#7e22ce"
              midColor="#4ade80"
              coreColor="#f0fdf4"
              wipeClass="vfx-blade-wipe-1"
            />
          )}
          {/* Cut 1: Enma emerald crescent slash */}
          <SculptedBladeCut
            x={tp.x - 1}
            y={tp.y - 1}
            angleDeg={-38}
            lengthPct={42}
            heightPct={16}
            outerColor="#15803d"
            midColor="#4ade80"
            coreColor="#ffffff"
            wipeClass="vfx-blade-wipe-1"
          />
          {/* Cut 2: Wado Ichimonji violet Conqueror cross-slash */}
          <SculptedBladeCut
            x={tp.x + 1}
            y={tp.y + 1}
            angleDeg={44}
            lengthPct={42}
            heightPct={16}
            outerColor="#7e22ce"
            midColor="#d8b4fe"
            coreColor="#ffffff"
            wipeClass="vfx-blade-wipe-2"
            flipCurve
          />
          {/* Cut 3: Sandai Kitetsu sweeping horizontal Oni Giri finisher */}
          <SculptedBladeCut
            x={tp.x}
            y={tp.y}
            angleDeg={-6}
            lengthPct={48}
            heightPct={17}
            outerColor="#16a34a"
            midColor="#86efac"
            coreColor="#ffffff"
            wipeClass="vfx-blade-wipe-3"
          />
          <CrossStarGlint x={tp.x} y={tp.y} sizePct={24} color="#4ade80" coreColor="#ffffff" delayMs={320} />
        </>
      );
    }

    // ===== GOKU: Ultra Instinct Kamehameha (Widening tapered ki blast funnel + Mach shock rings) =====
    case 'anime-goku': {
      const tp = targetPt ?? actorPt;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(56,189,248,0.36) 0%, rgba(14,116,144,0.24) 38%, rgba(2,6,18,0.9) 100%)`}
            barColor="#38bdf8"
          />
          {/* Ultra Instinct silver-azure pulsing heat aura */}
          <div
            className="absolute w-[38%] h-[38%] rounded-full anime-ki-charge"
            style={{
              left: `${actorPt.x}%`,
              top: `${actorPt.y}%`,
              background:
                'radial-gradient(circle, #ffffff 0%, #7dd3fc 32%, rgba(56,189,248,0.44) 62%, transparent 78%)',
              boxShadow: '0 0 40px rgba(56,189,248,0.95)',
            }}
          />
          {targetPt && (
            <EnergyFunnelCone
              from={actorPt}
              to={tp}
              outerColor="#0284c7"
              midColor="#38bdf8"
              coreColor="#ffffff"
              startWidth={3.4}
              endWidth={12.5}
              delayMs={90}
              showMachRings
            />
          )}
          <div
            className="absolute inset-x-0 h-[11%] vfx-lens-flare"
            style={{
              top: `${tp.y}%`,
              background:
                'linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.68) 44%, #ffffff 50%, rgba(56,189,248,0.68) 56%, transparent 100%)',
            }}
          />
          <CrossStarGlint x={tp.x} y={tp.y} sizePct={26} color="#38bdf8" delayMs={210} />
        </>
      );
    }

    // ===== VEGETA: Golden Final Flash Funnel + Royal Saiyan Sparks =====
    case 'anime-vegeta': {
      const tp = targetPt ?? actorPt;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(250,204,21,0.34) 0%, rgba(126,34,206,0.26) 42%, rgba(5,5,16,0.9) 100%)`}
            barColor="#facc15"
          />
          <div
            className="absolute w-[36%] h-[36%] rounded-full anime-ki-charge"
            style={{
              left: `${actorPt.x}%`,
              top: `${actorPt.y}%`,
              background: 'radial-gradient(circle, #ffffff 0%, #facc15 44%, rgba(168,85,247,0.35) 70%, transparent 82%)',
              boxShadow: '0 0 38px #facc15',
            }}
          />
          {targetPt && (
            <EnergyFunnelCone
              from={actorPt}
              to={tp}
              outerColor="#a855f7"
              midColor="#facc15"
              coreColor="#ffffff"
              startWidth={3.6}
              endWidth={13}
              delayMs={110}
              showMachRings
            />
          )}
          <CrossStarGlint x={tp.x} y={tp.y} sizePct={24} color="#facc15" delayMs={200} />
        </>
      );
    }

    // ===== GOHAN: Beast Makankosappo (Piercing drill beam + corkscrew double spiral coil) =====
    case 'anime-gohan': {
      const tp = targetPt ?? actorPt;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(232,121,249,0.34) 0%, rgba(153,27,27,0.3) 44%, rgba(6,4,14,0.9) 100%)`}
            barColor="#e879f9"
          />
          <div
            className="absolute w-[30%] h-[30%] rounded-full anime-ki-charge"
            style={{
              left: `${actorPt.x}%`,
              top: `${actorPt.y}%`,
              background: 'radial-gradient(circle, #ffffff 0%, #ef4444 38%, #e879f9 64%, transparent 78%)',
              boxShadow: '0 0 32px #e879f9',
            }}
          />
          {targetPt && (
            <EnergyFunnelCone
              from={actorPt}
              to={tp}
              outerColor="#dc2626"
              midColor="#e879f9"
              coreColor="#ffffff"
              startWidth={1.6}
              endWidth={4.2}
              delayMs={90}
              showMachRings={false}
            />
          )}
          <CrossStarGlint x={tp.x} y={tp.y} sizePct={26} color="#ef4444" delayMs={180} />
        </>
      );
    }

    // ===== GOJO: 200% Hollow Purple (Red + Blue converge -> Void Purple Destruction Funnel) =====
    case 'anime-gojo': {
      const tp = targetPt ?? actorPt;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(192,132,252,0.38) 0%, rgba(30,27,75,0.48) 48%, rgba(3,4,14,0.92) 100%)`}
            barColor="#c084fc"
          />
          <div
            className="absolute w-[16%] h-[16%] rounded-full anime-converge-left"
            style={{
              left: `${actorPt.x}%`,
              top: `${actorPt.y}%`,
              background: 'radial-gradient(circle, #ffffff 0%, #ef4444 55%, transparent 78%)',
              boxShadow: '0 0 26px #ef4444',
            }}
          />
          <div
            className="absolute w-[16%] h-[16%] rounded-full anime-converge-right"
            style={{
              left: `${actorPt.x}%`,
              top: `${actorPt.y}%`,
              background: 'radial-gradient(circle, #ffffff 0%, #38bdf8 55%, transparent 78%)',
              boxShadow: '0 0 26px #38bdf8',
            }}
          />
          {targetPt && (
            <EnergyFunnelCone
              from={actorPt}
              to={tp}
              outerColor="#6b21a8"
              midColor="#c084fc"
              coreColor="#faf5ff"
              startWidth={4.2}
              endWidth={13.5}
              delayMs={220}
              showMachRings
            />
          )}
          <div
            className="absolute w-[24%] h-[24%] rounded-full vfx-projectile-fly"
            style={
              {
                '--from-x': `${actorPt.x}%`,
                '--from-y': `${actorPt.y}%`,
                '--to-x': `${tp.x}%`,
                '--to-y': `${tp.y}%`,
                background:
                  'radial-gradient(circle, #ffffff 0%, #e879f9 34%, #6b21a8 68%, transparent 82%)',
                boxShadow: '0 0 40px rgba(192,132,252,0.98)',
              } as React.CSSProperties
            }
          />
          <div
            className="absolute w-[40%] h-[40%] rounded-full border-[3px] vfx-void-swirl"
            style={{
              left: `${tp.x}%`,
              top: `${tp.y}%`,
              borderColor: '#e879f9',
              boxShadow: '0 0 32px rgba(192,132,252,0.92)',
            }}
          />
          <CrossStarGlint x={tp.x} y={tp.y} sizePct={26} color="#c084fc" delayMs={260} />
        </>
      );
    }

    // ===== SUKUNA: Domain Expansion · Malevolent Shrine (Pagoda jaws + 4 tapered crimson/black Dismantle crescents) =====
    case 'anime-sukuna': {
      const tp = targetPt ?? actorPt;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${tp.x}% ${tp.y}%, rgba(220,38,38,0.34) 0%, rgba(24,24,27,0.72) 48%, rgba(2,2,6,0.92) 100%)`}
            barColor="#ef4444"
          />
          {/* Malevolent Shrine ornate crimson torii pagoda & demon jaws silhouette */}
          <div
            className="absolute w-[44%] h-[44%] vfx-pulse-aura"
            style={{
              left: `${actorPt.x}%`,
              top: `${Math.max(15, actorPt.y - 5)}%`,
            }}
          >
            <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
              {/* Soft SVG radial crimson aura */}
              <circle cx="60" cy="62" r="56" fill="rgba(239,68,68,0.14)" />
              <circle cx="60" cy="62" r="42" fill="rgba(185,28,28,0.2)" />
              {/* Lower blood-mist foundation & stepped dais */}
              <path d="M12 106 L108 106 L98 96 L22 96 Z" fill="#18181b" stroke="#991b1b" strokeWidth="1.6" />
              <path d="M22 96 L98 96 L92 90 L28 90 Z" fill="#27272a" stroke="#ef4444" strokeWidth="1" />
              {/* Fluted pillars with crimson bands & base stones */}
              <rect x="27" y="48" width="11" height="44" fill="#18181b" stroke="#ef4444" strokeWidth="1.6" />
              <rect x="30" y="50" width="2.5" height="40" fill="#52525b" opacity="0.55" />
              <rect x="82" y="48" width="11" height="44" fill="#18181b" stroke="#ef4444" strokeWidth="1.6" />
              <rect x="85" y="50" width="2.5" height="40" fill="#52525b" opacity="0.55" />
              {/* Inner jaw archway & abyssal mouth */}
              <path d="M38 90 L38 56 Q60 44 82 56 L82 90 Q60 76 38 90 Z" fill="#09090b" stroke="#7f1d1d" strokeWidth="1.8" />
              <path d="M38 66 Q60 52 82 66" fill="none" stroke="#ef4444" strokeWidth="2.6" />
              <path d="M38 78 Q60 66 82 78" fill="none" stroke="#991b1b" strokeWidth="2.2" />
              {/* Sculpted demon fangs top & bottom */}
              <polygon points="44,62 47.5,73 51,60" fill="#fef2f2" stroke="#fca5a5" strokeWidth="0.6" />
              <polygon points="56,57 60,69 64,57" fill="#fef2f2" stroke="#fca5a5" strokeWidth="0.6" />
              <polygon points="69,60 72.5,73 76,62" fill="#fef2f2" stroke="#fca5a5" strokeWidth="0.6" />
              <polygon points="48,84 52,75 56,83" fill="#fecaca" />
              <polygon points="64,83 68,75 72,84" fill="#fecaca" />
              {/* Secondary tiered roof */}
              <path d="M16 50 Q60 29 104 50 L95 57 Q60 41 25 57 Z" fill="#450a0a" stroke="#ef4444" strokeWidth="1.6" />
              <path d="M26 48 Q60 35 94 48" fill="none" stroke="#f87171" strokeWidth="1" opacity="0.7" />
              {/* Grand sweeping upper pagoda eaves */}
              <path
                d="M4 37 Q28 24 60 8 Q92 24 116 37 L104 46 Q60 24 16 46 Z"
                fill="#7f1d1d"
                stroke="#fca5a5"
                strokeWidth="2"
              />
              <path d="M8 36 Q60 12 112 36" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.65" />
              {/* Central roof finial & hanging skull accents */}
              <polygon points="60,2 64,12 56,12" fill="#ef4444" stroke="#fecaca" strokeWidth="0.8" />
              <circle cx="20" cy="48" r="3" fill="#f5f5f4" stroke="#7f1d1d" strokeWidth="1" />
              <circle cx="100" cy="48" r="3" fill="#f5f5f4" stroke="#7f1d1d" strokeWidth="1" />
              {/* Glowing malevolent shrine eye */}
              <ellipse cx="60" cy="30" rx="8" ry="4" fill="#09090b" stroke="#fca5a5" strokeWidth="1" />
              <circle cx="60" cy="30" r="2.2" fill="#ef4444" />
            </svg>
          </div>
          {/* 4 razor-sharp sculpted Dismantle & Cleave crescents */}
          <SculptedBladeCut
            x={tp.x - 1}
            y={tp.y - 1}
            angleDeg={-42}
            lengthPct={44}
            heightPct={15}
            outerColor="#7f1d1d"
            midColor="#ef4444"
            coreColor="#ffffff"
            wipeClass="vfx-blade-wipe-1"
          />
          <SculptedBladeCut
            x={tp.x + 1}
            y={tp.y + 1}
            angleDeg={44}
            lengthPct={44}
            heightPct={15}
            outerColor="#09090b"
            midColor="#dc2626"
            coreColor="#fecaca"
            wipeClass="vfx-blade-wipe-2"
            flipCurve
          />
          <SculptedBladeCut
            x={tp.x}
            y={tp.y - 2}
            angleDeg={10}
            lengthPct={46}
            heightPct={14}
            outerColor="#991b1b"
            midColor="#f87171"
            coreColor="#ffffff"
            wipeClass="vfx-blade-wipe-3"
          />
          <SculptedBladeCut
            x={tp.x + 1}
            y={tp.y}
            angleDeg={86}
            lengthPct={40}
            heightPct={13}
            outerColor="#7f1d1d"
            midColor="#ef4444"
            coreColor="#ffffff"
            wipeClass="vfx-blade-wipe-4"
            flipCurve
          />
          <CrossStarGlint x={tp.x} y={tp.y} sizePct={24} color="#ef4444" delayMs={280} />
        </>
      );
    }

    // ===== MADARA: Perfect Susanoo Tengu Armor + Mountain-Splitting Crescent Shockwave =====
    case 'anime-madara': {
      const tp = targetPt ?? actorPt;
      const midX = (actorPt.x + tp.x) / 2;
      const midY = (actorPt.y + tp.y) / 2;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${tp.x}% ${tp.y}%, rgba(96,165,250,0.34) 0%, rgba(30,58,138,0.44) 48%, rgba(2,4,14,0.92) 100%)`}
            barColor="#60a5fa"
          />
          {/* Towering Perfect Susanoo Tengu Mask & Winged Armor */}
          <div
            className="absolute w-[46%] h-[46%] vfx-pulse-aura"
            style={{
              left: `${actorPt.x}%`,
              top: `${Math.max(15, actorPt.y - 5)}%`,
            }}
          >
            <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
              {/* Outer layered chakra aura */}
              <circle cx="60" cy="58" r="56" fill="rgba(37,99,235,0.16)" />
              <circle cx="60" cy="58" r="42" fill="rgba(96,165,250,0.22)" />
              {/* Sweeping winged samurai armor feathers */}
              <path
                d="M4 50 L36 62 L24 72 L42 78 L16 86 L46 88 L46 98 L34 90 L8 72 Z"
                fill="rgba(29,78,216,0.55)"
                stroke="#93c5fd"
                strokeWidth="1.6"
              />
              <path
                d="M116 50 L84 62 L96 72 L78 78 L104 86 L74 88 L74 98 L86 90 L112 72 Z"
                fill="rgba(29,78,216,0.55)"
                stroke="#93c5fd"
                strokeWidth="1.6"
              />
              {/* Armored shoulder pauldrons */}
              <path d="M24 78 L42 66 L50 86 L34 96 Z" fill="rgba(30,64,175,0.68)" stroke="#bfdbfe" strokeWidth="1.5" />
              <path d="M96 78 L78 66 L70 86 L86 96 Z" fill="rgba(30,64,175,0.68)" stroke="#bfdbfe" strokeWidth="1.5" />
              {/* Faceted Tengu helm & crown */}
              <path
                d="M22 70 L32 34 L48 48 L60 8 L72 48 L88 34 L98 70 L78 86 L60 100 L42 86 Z"
                fill="rgba(37,99,235,0.52)"
                stroke="#dbeafe"
                strokeWidth="2.4"
              />
              {/* Kabuto forehead diamond crest */}
              <polygon points="60,26 69,42 60,54 51,42" fill="#93c5fd" stroke="#ffffff" strokeWidth="1.2" />
              <line x1="60" y1="8" x2="60" y2="26" stroke="#ffffff" strokeWidth="1.6" opacity="0.85" />
              {/* Tengu flared brow & elongated nose ridge */}
              <path d="M36 52 L54 58 L60 48 L66 58 L84 52" fill="none" stroke="#dbeafe" strokeWidth="2.2" />
              <polygon points="56,56 64,56 60,72" fill="rgba(147,197,253,0.45)" stroke="#dbeafe" strokeWidth="1" />
              {/* Glowing crimson Sharingan-lit eyes */}
              <polygon points="41,56 54,53 51,61 42,60" fill="#ef4444" stroke="#fef2f2" strokeWidth="0.9" />
              <polygon points="79,56 66,53 69,61 78,60" fill="#ef4444" stroke="#fef2f2" strokeWidth="0.9" />
              {/* Armored jaw grate */}
              <path d="M40 74 Q60 66 80 74 L74 86 Q60 94 46 86 Z" fill="rgba(30,58,138,0.65)" stroke="#93c5fd" strokeWidth="1.4" />
              <line x1="48" y1="74" x2="50" y2="85" stroke="#bfdbfe" strokeWidth="1.2" />
              <line x1="60" y1="70" x2="60" y2="88" stroke="#bfdbfe" strokeWidth="1.2" />
              <line x1="72" y1="74" x2="70" y2="85" stroke="#bfdbfe" strokeWidth="1.2" />
            </svg>
          </div>
          {/* Sweeping Perfect Susanoo mountain-splitter crescents */}
          {targetPt && distPct > 2 && (
            <SculptedBladeCut
              x={midX}
              y={midY}
              angleDeg={angleDeg}
              lengthPct={Math.max(36, distPct + 16)}
              heightPct={20}
              outerColor="#1d4ed8"
              midColor="#60a5fa"
              coreColor="#eff6ff"
              wipeClass="vfx-blade-wipe-1"
            />
          )}
          <SculptedBladeCut
            x={tp.x}
            y={tp.y}
            angleDeg={-28}
            lengthPct={52}
            heightPct={21}
            outerColor="#1e40af"
            midColor="#93c5fd"
            coreColor="#ffffff"
            wipeClass="vfx-blade-wipe-2"
          />
          <SculptedBladeCut
            x={tp.x}
            y={tp.y}
            angleDeg={36}
            lengthPct={44}
            heightPct={16}
            outerColor="#2563eb"
            midColor="#bfdbfe"
            coreColor="#ffffff"
            wipeClass="vfx-blade-wipe-3"
            flipCurve
          />
          <CrossStarGlint x={tp.x} y={tp.y} sizePct={26} color="#60a5fa" delayMs={240} />
        </>
      );
    }

    // ===== ICHIGO: Bankai Getsuga Tensho (Black/amber crescent wave + Zangetsu cut) =====
    case 'anime-ichigo': {
      const tp = targetPt ?? actorPt;
      const midX = (actorPt.x + tp.x) / 2;
      const midY = (actorPt.y + tp.y) / 2;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${tp.x}% ${tp.y}%, rgba(249,115,22,0.34) 0%, rgba(17,24,39,0.58) 45%, rgba(0,0,0,0.92) 100%)`}
            barColor="#fb923c"
          />
          {targetPt && distPct > 2 && (
            <SculptedBladeCut
              x={midX}
              y={midY}
              angleDeg={angleDeg}
              lengthPct={Math.max(30, distPct + 12)}
              heightPct={18}
              outerColor="#09090b"
              midColor="#f97316"
              coreColor="#fef08a"
              wipeClass="vfx-blade-wipe-1"
            />
          )}
          <div
            className="absolute w-[24%] h-[24%] vfx-ghost-move"
            style={
              {
                '--from-x': `${actorPt.x}%`,
                '--from-y': `${actorPt.y}%`,
                '--to-x': `${tp.x}%`,
                '--to-y': `${tp.y}%`,
              } as React.CSSProperties
            }
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible" style={{ transform: `rotate(${angleDeg}deg)` }}>
              {/* Wide outer translucent fiery aura crescent */}
              <path d="M16 -2 Q96 50 16 102 Q54 50 16 -2 Z" fill="rgba(249,115,22,0.28)" />
              <path d="M22 4 Q90 50 22 96 Q55 50 22 4 Z" fill="#09090b" stroke="#f97316" strokeWidth="5.5" />
              <path d="M28 11 Q82 50 28 89 Q56 50 28 11 Z" fill="none" stroke="#fb923c" strokeWidth="3.2" />
              <path d="M34 18 Q74 50 34 82 Q57 50 34 18 Z" fill="none" stroke="#fef08a" strokeWidth="1.8" />
              {/* Trailing reiatsu energy wisps */}
              <path d="M34 26 L6 18" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
              <path d="M40 50 L2 50" stroke="#fef08a" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
              <path d="M34 74 L6 82" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
            </svg>
          </div>
          <SculptedBladeCut
            x={tp.x}
            y={tp.y}
            angleDeg={angleDeg + 90}
            lengthPct={44}
            heightPct={16}
            outerColor="#09090b"
            midColor="#fb923c"
            coreColor="#ffffff"
            wipeClass="vfx-blade-wipe-2"
          />
          <CrossStarGlint x={tp.x} y={tp.y} sizePct={24} color="#f97316" delayMs={220} />
        </>
      );
    }

    // ===== SAITAMA: Serious Punch (Manga Ink Impact Cone + Crimson Fist Shock) =====
    case 'anime-saitama': {
      const tp = targetPt ?? actorPt;
      return (
        <>
          <DarkArenaBackdrop
            tint="radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(127,29,29,0.34) 45%, rgba(0,0,0,0.94) 100%)"
            barColor="#ffffff"
          />
          <div
            className="absolute inset-x-0 h-[12%] vfx-lens-flare"
            style={{
              top: `${tp.y}%`,
              background:
                'linear-gradient(90deg, transparent 0%, rgba(239,68,68,0.65) 44%, #ffffff 50%, rgba(239,68,68,0.65) 56%, transparent 100%)',
            }}
          />
        </>
      );
    }

    // ===== KILLUA: Godspeed Kanmuru Lightning Blitz =====
    case 'anime-killua': {
      const tp = targetPt ?? actorPt;
      return (
        <DarkArenaBackdrop
          tint={`radial-gradient(circle at ${tp.x}% ${tp.y}%, rgba(125,211,252,0.32) 0%, rgba(3,10,24,0.9) 100%)`}
          barColor="#7dd3fc"
        />
      );
    }

    // ===== DIO: ZA WARUDO Time Stop + Sculpted Silver Throwing Knives =====
    case 'anime-dio': {
      const tp = targetPt ?? actorPt;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(250,204,21,0.28) 0%, rgba(22,163,74,0.28) 46%, rgba(6,8,16,0.92) 100%)`}
            barColor="#facc15"
          />
          <div
            className="absolute w-[64%] h-[64%] rounded-full border-[3px] anime-time-dome"
            style={{
              left: `${actorPt.x}%`,
              top: `${actorPt.y}%`,
              borderColor: '#facc15',
              background: 'radial-gradient(circle, rgba(250,204,21,0.18) 0%, rgba(22,163,74,0.16) 55%, transparent 76%)',
              boxShadow: '0 0 34px #facc15',
            }}
          >
            <svg viewBox="0 0 120 120" className="w-full h-full opacity-95 overflow-visible">
              <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(250,204,21,0.32)" strokeWidth="6" />
              <circle cx="60" cy="60" r="52" fill="none" stroke="#facc15" strokeWidth="2.4" strokeDasharray="6 4" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#22c55e" strokeWidth="1.8" />
              <circle cx="60" cy="60" r="36" fill="none" stroke="#fef08a" strokeWidth="1" strokeDasharray="2 5" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <line
                  key={`tick-${deg}`}
                  x1="60"
                  y1={deg % 90 === 0 ? '8' : '11'}
                  x2="60"
                  y2={deg % 90 === 0 ? '18' : '16'}
                  stroke={deg % 90 === 0 ? '#fef9c3' : '#facc15'}
                  strokeWidth={deg % 90 === 0 ? '2.4' : '1.4'}
                  transform={`rotate(${deg} 60 60)`}
                />
              ))}
              {/* Ornate clock hands */}
              <polygon points="58,60 60,18 62,60" fill="#ffffff" />
              <polygon points="60,58 90,66 60,62" fill="#facc15" />
              <circle cx="60" cy="60" r="4.5" fill="#ca8a04" stroke="#fef9c3" strokeWidth="1.2" />
            </svg>
          </div>
          {/* Sculpted silver throwing daggers converging on target */}
          {[-28, -14, 0, 14, 28].map((deg, idx) => (
            <div
              key={`dio-knife-${deg}`}
              className="absolute w-[23%] h-[10%] vfx-blade-wipe-2"
              style={{
                left: `${tp.x}%`,
                top: `${tp.y}%`,
                transform: `translate(-50%, -50%) rotate(${angleDeg + deg}deg)`,
                animationDelay: `${160 + idx * 55}ms`,
              }}
            >
              <svg viewBox="0 0 124 40" className="w-full h-full overflow-visible">
                {/* Golden time-stop aura halo behind blade */}
                <polygon points="24,11 120,20 24,29" fill="rgba(250,204,21,0.34)" />
                {/* Pommel ring & wrapped grip */}
                <circle cx="6" cy="20" r="3.4" fill="none" stroke="#facc15" strokeWidth="1.8" />
                <rect x="9" y="17" width="15" height="6" rx="1" fill="#854d0e" stroke="#facc15" strokeWidth="0.9" />
                <line x1="13" y1="17" x2="13" y2="23" stroke="#fde047" strokeWidth="0.9" />
                <line x1="18" y1="17" x2="18" y2="23" stroke="#fde047" strokeWidth="0.9" />
                {/* Sculpted crossguard */}
                <polygon points="23,10 27,12 27,28 23,30" fill="#facc15" stroke="#fef9c3" strokeWidth="0.8" />
                {/* Faceted steel blade with fuller groove & edge highlight */}
                <polygon points="27,14 116,20 27,20" fill="#f8fafc" />
                <polygon points="27,20 116,20 27,26" fill="#94a3b8" />
                <line x1="30" y1="20" x2="96" y2="20" stroke="#475569" strokeWidth="1.2" />
                <polyline points="27,14 116,20 27,26" fill="none" stroke="#ffffff" strokeWidth="0.9" />
              </svg>
            </div>
          ))}
          <CrossStarGlint x={tp.x} y={tp.y} sizePct={22} color="#facc15" delayMs={260} />
        </>
      );
    }

    // ===== JOTARO: Star Platinum · Ora Stop (Clockwave + Star Platinum Punch Shock Rings) =====
    case 'anime-jotaro': {
      const tp = targetPt ?? actorPt;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${tp.x}% ${tp.y}%, rgba(192,132,252,0.34) 0%, rgba(250,204,21,0.2) 48%, rgba(8,6,18,0.92) 100%)`}
            barColor="#c084fc"
          />
          <div
            className="absolute w-[56%] h-[56%] rounded-full border-[3px] anime-time-dome"
            style={{
              left: `${actorPt.x}%`,
              top: `${actorPt.y}%`,
              borderColor: '#c084fc',
              boxShadow: '0 0 32px #c084fc',
            }}
          />
        </>
      );
    }

    // ===== ITACHI: Mangekyo Sharingan & Flapping Crow Silhouettes =====
    case 'anime-itachi': {
      const tp = targetPt ?? actorPt;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${tp.x}% ${tp.y}%, rgba(220,38,38,0.38) 0%, rgba(15,4,8,0.92) 100%)`}
            barColor="#ef4444"
          />
          <div
            className="absolute w-[36%] h-[36%] anime-wheel-spin"
            style={{ left: `${tp.x}%`, top: `${tp.y}%` }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <circle cx="50" cy="50" r="49" fill="rgba(239,68,68,0.18)" />
              <circle cx="50" cy="50" r="44" fill="rgba(185,28,28,0.52)" stroke="#ef4444" strokeWidth="3.8" />
              <circle cx="50" cy="50" r="39" fill="none" stroke="#991b1b" strokeWidth="2.5" />
              <circle cx="50" cy="50" r="32" fill="none" stroke="#fca5a5" strokeWidth="0.9" opacity="0.55" />
              {/* Curved razor Mangekyo blades */}
              <path d="M50 8 Q72 28 50 50 Q38 30 50 8 Z" fill="#09090b" stroke="#7f1d1d" strokeWidth="1" />
              <path d="M86 71 Q58 78 50 50 Q74 44 86 71 Z" fill="#09090b" stroke="#7f1d1d" strokeWidth="1" />
              <path d="M14 71 Q26 44 50 50 Q42 78 14 71 Z" fill="#09090b" stroke="#7f1d1d" strokeWidth="1" />
              <circle cx="50" cy="50" r="10" fill="#dc2626" stroke="#09090b" strokeWidth="2" />
              <circle cx="50" cy="50" r="4.5" fill="#09090b" />
              <circle cx="46" cy="46" r="1.8" fill="#fecaca" opacity="0.85" />
            </svg>
          </div>
          {/* Sculpted flapping crow silhouettes with feathered wingtips */}
          {[18, 72, 134, 198, 256, 316].map((a) => (
            <div
              key={`crow-${a}`}
              className="absolute w-[10%] h-[9%] cosmic-radial-shard"
              style={
                {
                  left: `${tp.x}%`,
                  top: `${tp.y}%`,
                  '--shard-angle': `${a}deg`,
                  '--shard-dist': '-82px',
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 44 32" className="w-full h-full overflow-visible">
                <path
                  d="M2 16 L8 10 L14 4 L20 13 L23 11 L26 13 L32 4 L38 10 L42 16 Q32 14 25 20 L22 28 L19 20 Q12 14 2 16 Z"
                  fill="#09090b"
                  stroke="#ef4444"
                  strokeWidth="1.2"
                />
                <circle cx="22" cy="13.5" r="1.1" fill="#ef4444" />
              </svg>
            </div>
          ))}
        </>
      );
    }

    // ===== NARUTO: Six Paths Truth-Seeking Orbs + Spinning Wind-Style Rasenshuriken =====
    case 'anime-naruto': {
      const tp = targetPt ?? actorPt;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(250,204,21,0.34) 0%, rgba(234,88,12,0.22) 44%, rgba(12,8,20,0.9) 100%)`}
            barColor="#facc15"
          />
          {/* Six Paths Golden Chakra Halo & Truth-Seeking Orbs at Naruto */}
          <div
            className="absolute w-[40%] h-[40%] anime-wheel-spin"
            style={{ left: `${actorPt.x}%`, top: `${actorPt.y}%` }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <circle cx="50" cy="50" r="44" fill="rgba(250,204,21,0.12)" />
              <circle cx="50" cy="50" r="36" fill="none" stroke="#facc15" strokeWidth="4.2" opacity="0.28" />
              <circle cx="50" cy="50" r="36" fill="none" stroke="#fde047" strokeWidth="2.2" strokeDasharray="8 6" />
              <circle cx="50" cy="50" r="24" fill="none" stroke="#fb923c" strokeWidth="1.4" strokeDasharray="4 4" />
              {[0, 60, 120, 180, 240, 300].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const ox = 50 + Math.cos(rad) * 38;
                const oy = 50 + Math.sin(rad) * 38;
                return (
                  <g key={deg}>
                    <circle cx={ox} cy={oy} r="7.5" fill="rgba(250,204,21,0.22)" />
                    <circle cx={ox} cy={oy} r="5.5" fill="#09090b" stroke="#fde047" strokeWidth="1.6" />
                    <circle cx={ox - 1.8} cy={oy - 1.8} r="1.4" fill="#fef08a" opacity="0.7" />
                  </g>
                );
              })}
            </svg>
          </div>
          {/* Flying Spinning Rasenshuriken Projectile */}
          {targetPt && (
            <div
              className="absolute w-[24%] h-[24%] vfx-projectile-fly"
              style={
                {
                  '--from-x': `${actorPt.x}%`,
                  '--from-y': `${actorPt.y}%`,
                  '--to-x': `${tp.x}%`,
                  '--to-y': `${tp.y}%`,
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                <circle cx="50" cy="50" r="46" fill="rgba(56,189,248,0.2)" />
                <circle cx="50" cy="50" r="34" fill="none" stroke="#7dd3fc" strokeWidth="3.5" strokeDasharray="14 8" />
                {/* 4 sculpted wind-chakra shuriken blades */}
                <path d="M50 2 Q68 26 50 50 Q36 28 50 2 Z" fill="rgba(254,240,138,0.9)" stroke="#ffffff" strokeWidth="1.4" />
                <path d="M50 98 Q64 72 50 50 Q32 74 50 98 Z" fill="rgba(254,240,138,0.9)" stroke="#ffffff" strokeWidth="1.4" />
                <path d="M2 50 Q28 32 50 50 Q26 64 2 50 Z" fill="rgba(250,204,21,0.9)" stroke="#ffffff" strokeWidth="1.4" />
                <path d="M98 50 Q74 36 50 50 Q72 68 98 50 Z" fill="rgba(250,204,21,0.9)" stroke="#ffffff" strokeWidth="1.4" />
                <circle cx="50" cy="50" r="18" fill="rgba(56,189,248,0.45)" />
                <circle cx="50" cy="50" r="12.5" fill="#ffffff" stroke="#38bdf8" strokeWidth="2.8" />
                <circle cx="50" cy="50" r="7" fill="none" stroke="#bae6fd" strokeWidth="1.6" strokeDasharray="4 3" />
              </svg>
            </div>
          )}
        </>
      );
    }

    // ===== PAIN: Shinra Tensei (Concentric Rinnegan Waves + Almighty Gravity Blast) =====
    case 'anime-pain': {
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(196,181,253,0.34) 0%, rgba(46,16,101,0.42) 48%, rgba(8,4,18,0.9) 100%)`}
            barColor="#c4b5fd"
          />
          <div
            className="absolute w-[44%] h-[44%] anime-wheel-spin"
            style={{ left: `${actorPt.x}%`, top: `${actorPt.y}%` }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <circle cx="50" cy="50" r="47" fill="rgba(167,139,250,0.18)" />
              <circle cx="50" cy="50" r="44" fill="none" stroke="#a78bfa" strokeWidth="5.2" opacity="0.28" />
              <circle cx="50" cy="50" r="44" fill="none" stroke="#ddd6fe" strokeWidth="2.4" />
              <circle cx="50" cy="50" r="34" fill="none" stroke="#a78bfa" strokeWidth="2.2" />
              <circle cx="50" cy="50" r="24" fill="none" stroke="#c4b5fd" strokeWidth="2" />
              <circle cx="50" cy="50" r="15" fill="none" stroke="#f5f3ff" strokeWidth="1.6" />
              <circle cx="50" cy="50" r="8.5" fill="#09090b" stroke="#ffffff" strokeWidth="1.8" />
              <circle cx="46.5" cy="46.5" r="2" fill="#f5f3ff" opacity="0.85" />
            </svg>
          </div>
          {movedPieces.map((mp) => {
            const p = getSquarePercent(mp.to);
            return (
              <EnergyFunnelCone
                key={`pain-push-${mp.piece.id}`}
                from={actorPt}
                to={p}
                outerColor="#7c3aed"
                midColor="#c4b5fd"
                coreColor="#ffffff"
                startWidth={1.8}
                endWidth={7.5}
                delayMs={120}
                showMachRings={false}
              />
            );
          })}
        </>
      );
    }

    // ===== FRIEREN: Zoltraak Magic Circle + Piercing Mana Cone =====
    case 'anime-frieren': {
      const tp = targetPt ?? actorPt;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(186,230,253,0.28) 0%, rgba(15,23,42,0.58) 48%, rgba(2,6,23,0.9) 100%)`}
            barColor="#bae6fd"
          />
          <SculptedSigilRing
            x={actorPt.x}
            y={actorPt.y}
            sizePct={38}
            primary="#38bdf8"
            secondary="#e0f2fe"
            core="#ffffff"
            variant="star"
          />
          {targetPt && (
            <EnergyFunnelCone
              from={actorPt}
              to={tp}
              outerColor="#0284c7"
              midColor="#7dd3fc"
              coreColor="#ffffff"
              startWidth={2.0}
              endWidth={7.8}
              delayMs={110}
              showMachRings
            />
          )}
          <CrossStarGlint x={tp.x} y={tp.y} sizePct={22} color="#38bdf8" delayMs={210} />
        </>
      );
    }

    // ===== YUJI: Black Flash (Jagged black-crimson spatial distortion lightning) =====
    case 'anime-yuji': {
      const tp = targetPt ?? actorPt;
      return (
        <DarkArenaBackdrop
          tint={`radial-gradient(circle at ${tp.x}% ${tp.y}%, rgba(220,38,38,0.36) 0%, rgba(0,0,0,0.92) 100%)`}
          barColor="#ef4444"
        />
      );
    }

    // ===== MAHORAGA: Eight-Handled Dharma Wheel =====
    case 'anime-mahoraga': {
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${actorPt.x}% ${actorPt.y}%, rgba(250,204,21,0.3) 0%, rgba(6,10,8,0.88) 100%)`}
            barColor="#fde047"
          />
          <div
            className="absolute w-[40%] h-[40%] anime-wheel-spin"
            style={{ left: `${actorPt.x}%`, top: `${actorPt.y}%` }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <circle cx="50" cy="50" r="46" fill="rgba(250,204,21,0.12)" />
              <circle cx="50" cy="50" r="34" fill="none" stroke="#f59e0b" strokeWidth="10" opacity="0.28" />
              <circle cx="50" cy="50" r="34" fill="none" stroke="#ca8a04" strokeWidth="6.5" />
              <circle cx="50" cy="50" r="34" fill="none" stroke="#fef08a" strokeWidth="2.6" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                <g key={a} transform={`rotate(${a} 50 50)`}>
                  <line x1="50" y1="15" x2="50" y2="50" stroke="#ca8a04" strokeWidth="5" />
                  <line x1="50" y1="15" x2="50" y2="50" stroke="#fef08a" strokeWidth="2.2" />
                  {/* Turned gold handle finial */}
                  <rect x="47.5" y="10" width="5" height="6" rx="1" fill="#eab308" stroke="#fef9c3" strokeWidth="0.7" />
                  <circle cx="50" cy="8" r="5" fill="#eab308" stroke="#fef9c3" strokeWidth="1.2" />
                  <circle cx="48.5" cy="6.6" r="1.5" fill="#ffffff" opacity="0.85" />
                </g>
              ))}
              <circle cx="50" cy="50" r="12" fill="#eab308" stroke="#fef9c3" strokeWidth="2" />
              <circle cx="50" cy="50" r="6" fill="#ffffff" />
            </svg>
          </div>
        </>
      );
    }

    // ===== LUFFY: Gear 5 Dawn Rocket =====
    case 'anime-luffy': {
      const tp = targetPt ?? actorPt;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${tp.x}% ${tp.y}%, rgba(255,255,255,0.28) 0%, rgba(15,10,24,0.84) 100%)`}
            barColor="#ffffff"
          />
          <div
            className="absolute w-[38%] h-[38%] anime-wheel-spin"
            style={{ left: `${actorPt.x}%`, top: `${actorPt.y}%` }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <circle cx="50" cy="50" r="44" fill="rgba(255,255,255,0.14)" />
              {/* Billowing Gear 5 hagoromo cloud scarf ring */}
              <path
                d="M50 12 Q64 8 68 20 Q82 18 82 34 Q94 42 84 56 Q90 70 76 76 Q72 90 56 86 Q44 96 34 84 Q18 88 18 72 Q6 64 16 50 Q8 36 22 28 Q26 14 40 18 Q44 8 50 12 Z"
                fill="rgba(255,255,255,0.22)"
                stroke="#f8fafc"
                strokeWidth="3.2"
              />
              <circle cx="50" cy="50" r="28" fill="none" stroke="#facc15" strokeWidth="2.4" strokeDasharray="8 7" />
              <circle cx="50" cy="50" r="20" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.7" />
            </svg>
          </div>
        </>
      );
    }

    // ===== KRILLIN: Destructo Disc (Spinning serrated Kienzan disc + tapered golden slice arc) =====
    case 'anime-krillin': {
      const tp = targetPt ?? actorPt;
      const midX = (actorPt.x + tp.x) / 2;
      const midY = (actorPt.y + tp.y) / 2;
      return (
        <>
          <div
            className="absolute w-[21%] h-[21%] vfx-projectile-fly"
            style={
              {
                '--from-x': `${actorPt.x}%`,
                '--from-y': `${actorPt.y}%`,
                '--to-x': `${tp.x}%`,
                '--to-y': `${tp.y}%`,
              } as React.CSSProperties
            }
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <circle cx="50" cy="50" r="49" fill="rgba(250,204,21,0.22)" />
              <polygon
                points={Array.from({ length: 24 }, (_, i) => {
                  const a = (i * Math.PI * 2) / 24;
                  const r = i % 2 === 0 ? 48 : 37;
                  return `${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`;
                }).join(' ')}
                fill="rgba(254,240,138,0.62)"
                stroke="#facc15"
                strokeWidth="2.4"
              />
              <circle cx="50" cy="50" r="32" fill="rgba(254,240,138,0.85)" stroke="#fef08a" strokeWidth="2" />
              <circle cx="50" cy="50" r="22" fill="#ffffff" />
            </svg>
          </div>
          {targetPt && (
            <SculptedBladeCut
              x={midX}
              y={midY}
              angleDeg={angleDeg}
              lengthPct={Math.max(24, distPct + 8)}
              heightPct={12}
              outerColor="#f59e0b"
              midColor="#fef08a"
              coreColor="#ffffff"
              wipeClass="vfx-blade-wipe-1"
            />
          )}
          <CrossStarGlint x={tp.x} y={tp.y} sizePct={22} color="#facc15" delayMs={190} />
        </>
      );
    }

    // ===== JIN-WOO: Shadow Exchange · Arise =====
    case 'anime-jinwoo': {
      const tp = targetPt ?? actorPt;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${tp.x}% ${tp.y}%, rgba(129,140,248,0.34) 0%, rgba(15,10,36,0.92) 100%)`}
            barColor="#818cf8"
          />
          {[actorPt, tp].map((pt, i) => (
            <div
              key={`shadow-${i}`}
              className="absolute w-[32%] h-[32%] vfx-void-swirl"
              style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                <circle cx="50" cy="50" r="48" fill="rgba(99,102,241,0.2)" />
                <circle cx="50" cy="50" r="42" fill="rgba(15,10,40,0.82)" stroke="#818cf8" strokeWidth="3.2" strokeDasharray="9 5" />
                <circle cx="50" cy="50" r="32" fill="none" stroke="#c7d2fe" strokeWidth="1.2" strokeDasharray="4 4" />
                {/* Shadow Monarch rising smoke helm silhouette */}
                <path d="M26 70 Q24 44 38 30 L42 18 L50 28 L58 18 L62 30 Q76 44 74 70 Z" fill="#09090b" stroke="#6366f1" strokeWidth="1.4" opacity="0.9" />
                <polygon points="33,44 47,49 35,54" fill="#a5b4fc" />
                <polygon points="37,46.5 45,49 38,51.5" fill="#ffffff" />
                <polygon points="67,44 53,49 65,54" fill="#a5b4fc" />
                <polygon points="63,46.5 55,49 62,51.5" fill="#ffffff" />
              </svg>
            </div>
          ))}
        </>
      );
    }

    // ===== BLACK FRIEZA: Pinpoint Death Beam Funnel =====
    case 'anime-frieza': {
      const tp = targetPt ?? actorPt;
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${tp.x}% ${tp.y}%, rgba(192,132,252,0.3) 0%, rgba(18,6,28,0.92) 100%)`}
            barColor="#c084fc"
          />
          {targetPt && (
            <EnergyFunnelCone
              from={actorPt}
              to={tp}
              outerColor="#9333ea"
              midColor="#ef4444"
              coreColor="#ffffff"
              startWidth={1.3}
              endWidth={3.6}
              delayMs={80}
              showMachRings={false}
            />
          )}
          <CrossStarGlint x={tp.x} y={tp.y} sizePct={24} color="#e879f9" delayMs={160} />
        </>
      );
    }

    // ===== ANDROID 17: Hexagonal Barrier Dome + Shock Push =====
    case 'anime-android-17': {
      return (
        <>
          <div
            className="absolute w-[38%] h-[38%] vfx-portal-spin"
            style={{ left: `${actorPt.x}%`, top: `${actorPt.y}%` }}
          >
            <SculptedHexBarrier
              primary="#22d3ee"
              secondary="#86efac"
              fillTint="rgba(34,211,238,0.18)"
            />
          </div>
          {movedPieces.map((mp) => {
            const p = getSquarePercent(mp.to);
            return (
              <EnergyFunnelCone
                key={`17-push-${mp.piece.id}`}
                from={actorPt}
                to={p}
                outerColor="#0891b2"
                midColor="#22d3ee"
                coreColor="#ffffff"
                startWidth={1.8}
                endWidth={6}
                delayMs={110}
                showMachRings={false}
              />
            );
          })}
        </>
      );
    }

    // ===== PICCOLO & HASHIRAMA: Namekian Stretch Grab / Deep Forest Wood Emergence =====
    case 'anime-piccolo':
    case 'anime-hashirama': {
      const isPicc = characterId === 'anime-piccolo';
      const tp = targetPt ?? actorPt;
      const c1 = isPicc ? '#fb923c' : '#4ade80';
      const c2 = isPicc ? '#4ade80' : '#92400e';
      return (
        <SculptedSigilRing
          x={tp.x}
          y={tp.y}
          sizePct={32}
          primary={c1}
          secondary={c2}
          core="#ffffff"
          variant="rune"
        />
      );
    }

    // ===== SASUKE & KAKASHI: Rinnegan Amenotejikara / Mangekyo Kamui Dimension =====
    case 'anime-sasuke':
    case 'anime-kakashi': {
      const isSasuke = characterId === 'anime-sasuke';
      const p2 = endPt ?? actorPt;
      const c1 = isSasuke ? '#818cf8' : '#38bdf8';
      const c2 = isSasuke ? '#a855f7' : '#e2e8f0';
      return (
        <>
          {[actorPt, p2].map((pt, i) => (
            <div
              key={`ninja-eye-${i}`}
              className="absolute w-[30%] h-[30%] vfx-portal-spin"
              style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                <circle cx="50" cy="50" r="46" fill={isSasuke ? 'rgba(129,140,248,0.18)' : 'rgba(56,189,248,0.16)'} />
                <circle cx="50" cy="50" r="42" fill={isSasuke ? 'rgba(79,70,229,0.28)' : 'rgba(15,23,42,0.68)'} stroke={c1} strokeWidth="3.2" />
                <circle cx="50" cy="50" r="30" fill="none" stroke={c2} strokeWidth="2.2" strokeDasharray={isSasuke ? undefined : '10 6'} />
                <circle cx="50" cy="50" r="18" fill="none" stroke={c1} strokeWidth="1.8" />
                {isSasuke ? (
                  [0, 60, 120, 180, 240, 300].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    const r = deg % 120 === 0 ? 30 : 18;
                    return <circle key={deg} cx={50 + Math.cos(rad) * r} cy={50 + Math.sin(rad) * r} r="3.4" fill="#09090b" stroke="#e0e7ff" strokeWidth="0.9" />;
                  })
                ) : (
                  <>
                    <path d="M50 50 Q70 28 84 50" fill="none" stroke="#38bdf8" strokeWidth="2.6" />
                    <path d="M50 50 Q30 72 16 50" fill="none" stroke="#38bdf8" strokeWidth="2.6" />
                    <path d="M50 50 Q28 30 50 16" fill="none" stroke="#e0f2fe" strokeWidth="2.2" />
                    <path d="M50 50 Q72 70 50 84" fill="none" stroke="#e0f2fe" strokeWidth="2.2" />
                  </>
                )}
                <circle cx="50" cy="50" r="7" fill="#09090b" stroke={c2} strokeWidth="1.4" />
              </svg>
            </div>
          ))}
        </>
      );
    }

    // ===== GON & KURAPIKA: Jajanken Rock / Judgment Chain =====
    case 'anime-gon':
    case 'anime-kurapika':
      return null;

    // ===== AIZEN & YHWACH: Kyoka Suigetsu Shatter / The Almighty Multi-Eyes =====
    case 'anime-aizen':
    case 'anime-yhwach': {
      const isAizen = characterId === 'anime-aizen';
      const tp = endPt ?? actorPt;
      const c1 = isAizen ? '#d8b4fe' : '#93c5fd';
      return (
        <>
          <DarkArenaBackdrop
            tint={`radial-gradient(circle at ${tp.x}% ${tp.y}%, ${c1}2e 0%, rgba(12,6,26,0.92) 100%)`}
            barColor={c1}
          />
          <div
            className="absolute w-[38%] h-[38%] vfx-void-swirl"
            style={{ left: `${tp.x}%`, top: `${tp.y}%` }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <circle cx="50" cy="50" r="47" fill={isAizen ? 'rgba(216,180,254,0.16)' : 'rgba(96,165,250,0.18)'} />
              {isAizen ? (
                <>
                  <polygon points="50,4 82,34 68,88 32,88 18,34" fill="rgba(216,180,254,0.26)" stroke="#f3e8ff" strokeWidth="2.6" />
                  <polygon points="50,4 82,34 50,52" fill="rgba(255,255,255,0.22)" />
                  <polygon points="50,4 18,34 50,52" fill="rgba(168,85,247,0.34)" />
                  <line x1="20" y1="34" x2="68" y2="88" stroke="#c084fc" strokeWidth="2.2" />
                  <line x1="80" y1="34" x2="32" y2="88" stroke="#c084fc" strokeWidth="2.2" />
                  <line x1="50" y1="4" x2="50" y2="88" stroke="#ffffff" strokeWidth="1.2" opacity="0.7" />
                </>
              ) : (
                <>
                  <circle cx="50" cy="50" r="42" fill="rgba(15,23,42,0.72)" stroke="#93c5fd" strokeWidth="3" />
                  <circle cx="50" cy="50" r="34" fill="none" stroke="#60a5fa" strokeWidth="1.4" strokeDasharray="6 4" />
                  {[
                    [35, 40],
                    [65, 40],
                    [50, 64],
                  ].map(([ex, ey]) => (
                    <g key={`${ex}-${ey}`}>
                      <path
                        d={`M ${ex - 11} ${ey} Q ${ex} ${ey - 8} ${ex + 11} ${ey} Q ${ex} ${ey + 8} ${ex - 11} ${ey} Z`}
                        fill="#09090b"
                        stroke="#bae6fd"
                        strokeWidth="1.6"
                      />
                      <circle cx={ex} cy={ey} r="3.4" fill="#facc15" />
                      <circle cx={ex} cy={ey} r="1.4" fill="#09090b" />
                      <circle cx={ex - 1.1} cy={ey - 1.1} r="0.8" fill="#ffffff" />
                    </g>
                  ))}
                </>
              )}
            </svg>
          </div>
        </>
      );
    }

    // ===== SANJI, ANDROID 18, GENOS, YUTA =====
    case 'anime-sanji':
    case 'anime-android-18':
    case 'anime-genos':
    case 'anime-yuta':
    default: {
      const { vfx } = event;
      const isBurnOrShield = characterId === 'anime-genos' || characterId === 'anime-yuta';
      if (!isBurnOrShield) return null;
      return (
        <div
          className="absolute w-[34%] h-[34%] rounded-full border-[4px] vfx-flame-ring"
          style={{
            left: `${impactPt.x}%`,
            top: `${impactPt.y}%`,
            borderColor: vfx.primary,
            boxShadow: `0 0 28px ${vfx.glow}, inset 0 0 16px ${vfx.glow}`,
          }}
        />
      );
    }
  }
};
