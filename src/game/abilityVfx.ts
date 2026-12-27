import { Piece, Side, SquareCoord } from './chessTypes';

export type AbilityVfxKind =
  | 'beam'
  | 'lightning'
  | 'shockwave'
  | 'portal'
  | 'swap'
  | 'shield'
  | 'dash'
  | 'void';

export interface AbilityVfxProfile {
  kind: AbilityVfxKind;
  primary: string;
  secondary: string;
  glow: string;
  shake: boolean;
  bannerSubtitle: string;
  durationMs: number;
}

export interface MovedPieceTrail {
  piece: Piece;
  from: SquareCoord;
  to: SquareCoord;
}

export interface AbilityCinematicEvent {
  id: number;
  characterId: string;
  characterName: string;
  abilityName: string;
  side: Side;
  pieceType: Piece['type'];
  actorSquare: SquareCoord;
  targetSquare?: SquareCoord;
  destinationSquare?: SquareCoord;
  vfx: AbilityVfxProfile;
  movedPieces: MovedPieceTrail[];
  removedSquares: Array<{ coord: SquareCoord; piece: Piece }>;
  revivedSquares: Array<{ coord: SquareCoord; piece: Piece }>;
  detail: string;
}

const DEFAULT_WHITE_VFX: AbilityVfxProfile = {
  kind: 'shockwave',
  primary: '#facc15',
  secondary: '#ffffff',
  glow: 'rgba(250, 204, 21, 0.55)',
  shake: false,
  bannerSubtitle: 'Alliance Power Unleashed',
  durationMs: 1500,
};

const DEFAULT_GREEN_VFX: AbilityVfxProfile = {
  kind: 'shockwave',
  primary: '#22c55e',
  secondary: '#a7f3d0',
  glow: 'rgba(34, 197, 94, 0.55)',
  shake: true,
  bannerSubtitle: "Doom's Will Invoked",
  durationMs: 1500,
};

export const ABILITY_VFX_MAP: Record<string, AbilityVfxProfile> = {
  // ===== WHITE ALLIANCE =====
  'captain-america': {
    kind: 'shield',
    primary: '#38bdf8',
    secondary: '#ef4444',
    glow: 'rgba(56, 189, 248, 0.55)',
    shake: false,
    bannerSubtitle: 'Vibranium Barrier Deployed',
    durationMs: 1500,
  },
  sentry: {
    kind: 'shockwave',
    primary: '#facc15',
    secondary: '#fef08a',
    glow: 'rgba(250, 204, 21, 0.72)',
    shake: true,
    bannerSubtitle: 'Power of a Million Suns',
    durationMs: 1750,
  },
  thor: {
    kind: 'lightning',
    primary: '#7dd3fc',
    secondary: '#e0f2fe',
    glow: 'rgba(125, 211, 252, 0.78)',
    shake: true,
    bannerSubtitle: 'Lightning Strikes the Field',
    durationMs: 1750,
  },
  'the-thing': {
    kind: 'shield',
    primary: '#f59e0b',
    secondary: '#fde68a',
    glow: 'rgba(245, 158, 11, 0.58)',
    shake: true,
    bannerSubtitle: "It's Clobberin' Time",
    durationMs: 1550,
  },
  'professor-x': {
    kind: 'beam',
    primary: '#fde047',
    secondary: '#fef9c3',
    glow: 'rgba(253, 224, 71, 0.58)',
    shake: false,
    bannerSubtitle: 'Psychic Lock Engaged',
    durationMs: 1700,
  },
  magneto: {
    kind: 'beam',
    primary: '#c084fc',
    secondary: '#38bdf8',
    glow: 'rgba(192, 132, 252, 0.62)',
    shake: true,
    bannerSubtitle: 'Magnetic Field Surge',
    durationMs: 1700,
  },
  'reed-richards': {
    kind: 'dash',
    primary: '#38bdf8',
    secondary: '#e0f2fe',
    glow: 'rgba(56, 189, 248, 0.55)',
    shake: false,
    bannerSubtitle: 'Elastic Trajectory Vault',
    durationMs: 1500,
  },
  'sue-storm': {
    kind: 'shield',
    primary: '#67e8f9',
    secondary: '#cffafe',
    glow: 'rgba(103, 232, 249, 0.6)',
    shake: false,
    bannerSubtitle: 'Invisible Barrier Raised',
    durationMs: 1500,
  },
  cyclops: {
    kind: 'beam',
    primary: '#ef4444',
    secondary: '#fca5a5',
    glow: 'rgba(239, 68, 68, 0.78)',
    shake: true,
    bannerSubtitle: 'Ruby Quartz Optic Blast',
    durationMs: 1700,
  },
  'sam-wilson': {
    kind: 'dash',
    primary: '#e2e8f0',
    secondary: '#facc15',
    glow: 'rgba(226, 232, 240, 0.58)',
    shake: false,
    bannerSubtitle: 'Aerial Repositioning',
    durationMs: 1500,
  },
  'bucky-barnes': {
    kind: 'shield',
    primary: '#94a3b8',
    secondary: '#38bdf8',
    glow: 'rgba(148, 163, 184, 0.58)',
    shake: false,
    bannerSubtitle: 'Counter-Strike Stance Set',
    durationMs: 1500,
  },
  'ant-man': {
    kind: 'dash',
    primary: '#f43f5e',
    secondary: '#fecdd3',
    glow: 'rgba(244, 63, 94, 0.6)',
    shake: false,
    bannerSubtitle: 'Quantum Shrink Slip',
    durationMs: 1500,
  },
  'shang-chi': {
    kind: 'shockwave',
    primary: '#fbbf24',
    secondary: '#fef08a',
    glow: 'rgba(251, 191, 36, 0.68)',
    shake: true,
    bannerSubtitle: 'Ten Rings Shockwave',
    durationMs: 1650,
  },
  gambit: {
    kind: 'beam',
    primary: '#f472b6',
    secondary: '#f0abfc',
    glow: 'rgba(244, 114, 182, 0.72)',
    shake: true,
    bannerSubtitle: 'Charged Ace Detonation',
    durationMs: 1500,
  },
  yelena: {
    kind: 'lightning',
    primary: '#60a5fa',
    secondary: '#dbeafe',
    glow: 'rgba(96, 165, 250, 0.66)',
    shake: false,
    bannerSubtitle: 'High-Voltage Takedown',
    durationMs: 1500,
  },
  mystique: {
    kind: 'dash',
    primary: '#3b82f6',
    secondary: '#facc15',
    glow: 'rgba(59, 130, 246, 0.62)',
    shake: false,
    bannerSubtitle: 'Metamorphic Shift',
    durationMs: 1500,
  },
  'human-torch': {
    kind: 'shockwave',
    primary: '#f97316',
    secondary: '#fde047',
    glow: 'rgba(249, 115, 22, 0.74)',
    shake: true,
    bannerSubtitle: 'Supernova Perimeter',
    durationMs: 1750,
  },
  namor: {
    kind: 'shockwave',
    primary: '#06b6d4',
    secondary: '#a5f3fc',
    glow: 'rgba(6, 182, 212, 0.65)',
    shake: false,
    bannerSubtitle: 'Tidal Current Surge',
    durationMs: 1500,
  },

  // ===== GREEN: DOCTOR DOOM'S FORCES =====
  'dr-doom': {
    kind: 'swap',
    primary: '#22c55e',
    secondary: '#a7f3d0',
    glow: 'rgba(34, 197, 94, 0.76)',
    shake: true,
    bannerSubtitle: 'Coven Decoy Protocol',
    durationMs: 1750,
  },
  'scarlet-witch': {
    kind: 'swap',
    primary: '#f43f5e',
    secondary: '#fb7185',
    glow: 'rgba(244, 63, 94, 0.78)',
    shake: true,
    bannerSubtitle: 'Reality Hex Rewritten',
    durationMs: 1750,
  },
  hulk: {
    kind: 'shockwave',
    primary: '#4ade80',
    secondary: '#bbf7d0',
    glow: 'rgba(74, 222, 128, 0.76)',
    shake: true,
    bannerSubtitle: 'Seismic Gamma Impact',
    durationMs: 1750,
  },
  alioth: {
    kind: 'void',
    primary: '#a855f7',
    secondary: '#4ade80',
    glow: 'rgba(168, 85, 247, 0.76)',
    shake: true,
    bannerSubtitle: 'Consumed by the Void',
    durationMs: 1800,
  },
  'dr-strange': {
    kind: 'portal',
    primary: '#f97316',
    secondary: '#fde047',
    glow: 'rgba(249, 115, 22, 0.74)',
    shake: false,
    bannerSubtitle: 'Eldritch Gateway Opened',
    durationMs: 1750,
  },
  clea: {
    kind: 'portal',
    primary: '#d946ef',
    secondary: '#f5d0fe',
    glow: 'rgba(217, 70, 239, 0.68)',
    shake: false,
    bannerSubtitle: 'Dark Dimension Fold',
    durationMs: 1600,
  },
  'captain-marvel': {
    kind: 'dash',
    primary: '#fbbf24',
    secondary: '#ef4444',
    glow: 'rgba(251, 191, 36, 0.76)',
    shake: true,
    bannerSubtitle: 'Binary Photon Surge',
    durationMs: 1750,
  },
  wong: {
    kind: 'shield',
    primary: '#f59e0b',
    secondary: '#4ade80',
    glow: 'rgba(245, 158, 11, 0.62)',
    shake: false,
    bannerSubtitle: 'Kamar-Taj Ward Sealed',
    durationMs: 1500,
  },
  sylvie: {
    kind: 'beam',
    primary: '#10b981',
    secondary: '#facc15',
    glow: 'rgba(16, 185, 129, 0.65)',
    shake: false,
    bannerSubtitle: 'Timeline Mind Enchanted',
    durationMs: 1500,
  },
  sentinel: {
    kind: 'beam',
    primary: '#f43f5e',
    secondary: '#fda4af',
    glow: 'rgba(244, 63, 94, 0.66)',
    shake: false,
    bannerSubtitle: 'Mutant Target Acquired',
    durationMs: 1500,
  },
  'witch-emerald': {
    kind: 'beam',
    primary: '#10b981',
    secondary: '#a7f3d0',
    glow: 'rgba(16, 185, 129, 0.72)',
    shake: false,
    bannerSubtitle: 'Verdant Coven Hex',
    durationMs: 1500,
  },
  'witch-heliodor': {
    kind: 'swap',
    primary: '#facc15',
    secondary: '#fef08a',
    glow: 'rgba(250, 204, 21, 0.74)',
    shake: false,
    bannerSubtitle: 'Heliodor Fortune Shift',
    durationMs: 1500,
  },
  'witch-amethyst': {
    kind: 'lightning',
    primary: '#a855f7',
    secondary: '#e9d5ff',
    glow: 'rgba(168, 85, 247, 0.76)',
    shake: true,
    bannerSubtitle: 'Amethyst Shadow Bolt',
    durationMs: 1500,
  },

  // ===== EXPANDED MARVEL ROSTER (26) =====
  thanos: {
    kind: 'shockwave',
    primary: '#a855f7',
    secondary: '#facc15',
    glow: 'rgba(168, 85, 247, 0.85)',
    shake: true,
    bannerSubtitle: 'Six Infinity Stones Unleashed',
    durationMs: 1950,
  },
  'infinity-ultron': {
    kind: 'beam',
    primary: '#f59e0b',
    secondary: '#38bdf8',
    glow: 'rgba(245, 158, 11, 0.86)',
    shake: true,
    bannerSubtitle: 'Six-Stone Multiverse Judgment',
    durationMs: 1950,
  },
  'god-emperor-doom': {
    kind: 'beam',
    primary: '#f8fafc',
    secondary: '#6ee7b7',
    glow: 'rgba(248, 250, 252, 0.88)',
    shake: true,
    bannerSubtitle: 'Beyonder Reality Rewrite',
    durationMs: 1950,
  },
  ultron: {
    kind: 'beam',
    primary: '#ef4444',
    secondary: '#cbd5e1',
    glow: 'rgba(239, 68, 68, 0.76)',
    shake: true,
    bannerSubtitle: 'Encephalo Beam Lock',
    durationMs: 1600,
  },
  ironman: {
    kind: 'beam',
    primary: '#f59e0b',
    secondary: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.78)',
    shake: true,
    bannerSubtitle: 'Unibeam Repulsor Fired',
    durationMs: 1750,
  },
  'black-panther': {
    kind: 'shockwave',
    primary: '#a855f7',
    secondary: '#e9d5ff',
    glow: 'rgba(168, 85, 247, 0.72)',
    shake: true,
    bannerSubtitle: 'Kinetic Vibranium Burst',
    durationMs: 1500,
  },
  nightcrawler: {
    kind: 'portal',
    primary: '#6366f1',
    secondary: '#c4b5fd',
    glow: 'rgba(99, 102, 241, 0.7)',
    shake: false,
    bannerSubtitle: 'Brimstone Bamf Teleport',
    durationMs: 1500,
  },
  'kate-bishop': {
    kind: 'beam',
    primary: '#a855f7',
    secondary: '#f5d0fe',
    glow: 'rgba(168, 85, 247, 0.68)',
    shake: false,
    bannerSubtitle: 'Trick Arrow Snare',
    durationMs: 1500,
  },
  'america-chavez': {
    kind: 'portal',
    primary: '#38bdf8',
    secondary: '#f43f5e',
    glow: 'rgba(56, 189, 248, 0.76)',
    shake: false,
    bannerSubtitle: 'Star Portal Opened',
    durationMs: 1500,
  },
  'red-guardian': {
    kind: 'shield',
    primary: '#ef4444',
    secondary: '#fef08a',
    glow: 'rgba(239, 68, 68, 0.62)',
    shake: false,
    bannerSubtitle: 'Soviet Shield Guard Raised',
    durationMs: 1500,
  },
  ghost: {
    kind: 'dash',
    primary: '#cbd5e1',
    secondary: '#f43f5e',
    glow: 'rgba(203, 213, 225, 0.64)',
    shake: false,
    bannerSubtitle: 'Quantum Phase Shift',
    durationMs: 1500,
  },
  'us-agent': {
    kind: 'shockwave',
    primary: '#dc2626',
    secondary: '#e2e8f0',
    glow: 'rgba(220, 38, 38, 0.66)',
    shake: true,
    bannerSubtitle: 'Tactical Shield Slam',
    durationMs: 1500,
  },
  beast: {
    kind: 'dash',
    primary: '#3b82f6',
    secondary: '#93c5fd',
    glow: 'rgba(59, 130, 246, 0.66)',
    shake: false,
    bannerSubtitle: 'Acrobatic Vault Strike',
    durationMs: 1500,
  },
  'the-ancient-one': {
    kind: 'shield',
    primary: '#f59e0b',
    secondary: '#fde68a',
    glow: 'rgba(245, 158, 11, 0.72)',
    shake: false,
    bannerSubtitle: 'Mirror Dimension Ward',
    durationMs: 1500,
  },
  'cassandra-nova': {
    kind: 'beam',
    primary: '#f472b6',
    secondary: '#e879f9',
    glow: 'rgba(244, 114, 182, 0.74)',
    shake: true,
    bannerSubtitle: 'Telepathic Mind Crush',
    durationMs: 1500,
  },
  quicksilver: {
    kind: 'dash',
    primary: '#38bdf8',
    secondary: '#e0f2fe',
    glow: 'rgba(56, 189, 248, 0.78)',
    shake: false,
    bannerSubtitle: 'Supersonic Blitz',
    durationMs: 1500,
  },
  'black-widow': {
    kind: 'lightning',
    primary: '#f97316',
    secondary: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.72)',
    shake: false,
    bannerSubtitle: "Widow's Bite Shock",
    durationMs: 1500,
  },
  'clint-barton': {
    kind: 'beam',
    primary: '#c084fc',
    secondary: '#facc15',
    glow: 'rgba(192, 132, 252, 0.72)',
    shake: true,
    bannerSubtitle: 'Hawkeye Deadeye Shot',
    durationMs: 1500,
  },
  'spider-man': {
    kind: 'swap',
    primary: '#ef4444',
    secondary: '#e2e8f0',
    glow: 'rgba(239, 68, 68, 0.68)',
    shake: false,
    bannerSubtitle: 'Web Yank Intercept',
    durationMs: 1500,
  },
  'monica-rambeau': {
    kind: 'dash',
    primary: '#fef08a',
    secondary: '#38bdf8',
    glow: 'rgba(254, 240, 138, 0.78)',
    shake: false,
    bannerSubtitle: 'Photon Light-Speed Leap',
    durationMs: 1500,
  },
  vision: {
    kind: 'dash',
    primary: '#facc15',
    secondary: '#22c55e',
    glow: 'rgba(250, 204, 21, 0.74)',
    shake: false,
    bannerSubtitle: 'Density Phase Strike',
    durationMs: 1500,
  },
  wolverine: {
    kind: 'shield',
    primary: '#facc15',
    secondary: '#e2e8f0',
    glow: 'rgba(250, 204, 21, 0.7)',
    shake: true,
    bannerSubtitle: 'Adamantium Guard & Factor',
    durationMs: 1500,
  },
  deadpool: {
    kind: 'swap',
    primary: '#ef4444',
    secondary: '#1e293b',
    glow: 'rgba(239, 68, 68, 0.74)',
    shake: true,
    bannerSubtitle: 'Fourth-Wall Chaos Swap',
    durationMs: 1500,
  },
  hela: {
    kind: 'void',
    primary: '#10b981',
    secondary: '#6ee7b7',
    glow: 'rgba(16, 185, 129, 0.8)',
    shake: true,
    bannerSubtitle: 'Nightsword Execution',
    durationMs: 1850,
  },
  odin: {
    kind: 'lightning',
    primary: '#fbbf24',
    secondary: '#fef3c7',
    glow: 'rgba(251, 191, 36, 0.82)',
    shake: true,
    bannerSubtitle: 'Odinforce Decree Unleashed',
    durationMs: 1900,
  },
  'loki-normal': {
    kind: 'swap',
    primary: '#22c55e',
    secondary: '#facc15',
    glow: 'rgba(34, 197, 94, 0.72)',
    shake: false,
    bannerSubtitle: 'Illusion Trickster Swap',
    durationMs: 1600,
  },
  storm: {
    kind: 'lightning',
    primary: '#93c5fd',
    secondary: '#ffffff',
    glow: 'rgba(147, 197, 253, 0.82)',
    shake: true,
    bannerSubtitle: 'Tempest Gale & Bolt',
    durationMs: 1850,
  },
  knull: {
    kind: 'void',
    primary: '#dc2626',
    secondary: '#0f172a',
    glow: 'rgba(220, 38, 38, 0.88)',
    shake: true,
    bannerSubtitle: 'All-Black Abyssal Void',
    durationMs: 1950,
  },
  venom: {
    kind: 'void',
    primary: '#f8fafc',
    secondary: '#1e293b',
    glow: 'rgba(148, 163, 184, 0.82)',
    shake: true,
    bannerSubtitle: 'Lethal Symbiote Surge',
    durationMs: 1750,
  },
  'jean-grey': {
    kind: 'portal',
    primary: '#f97316',
    secondary: '#fde047',
    glow: 'rgba(249, 115, 22, 0.8)',
    shake: true,
    bannerSubtitle: 'Phoenix Telekinetic Lift',
    durationMs: 2150,
  },
};

import { ANIME_ABILITY_VFX } from './animeRoster';
import { CHAOS_ABILITY_VFX } from './chaosRoster';
import { ARK_ABILITY_VFX } from './arkRoster';

export function getAbilityVfx(characterId: string, side: Side): AbilityVfxProfile {
  const base =
    ABILITY_VFX_MAP[characterId] ??
    ANIME_ABILITY_VFX[characterId] ??
    CHAOS_ABILITY_VFX[characterId] ??
    ARK_ABILITY_VFX[characterId] ??
    (side === 'white' ? DEFAULT_WHITE_VFX : DEFAULT_GREEN_VFX);
  const extendedMs = Math.min(2400, Math.max(1850, Math.round(base.durationMs * 1.12)));
  return { ...base, durationMs: extendedMs };
}

/**
 * Diffs two boards so every pushed, pulled, swapped, teleported, dashed,
 * removed, or revived piece gets an exact animated trail in the cinematic.
 */
export function diffBoardsForCinematic(
  prevBoard: (Piece | null)[][],
  nextBoard: (Piece | null)[][]
): {
  movedPieces: MovedPieceTrail[];
  removedSquares: Array<{ coord: SquareCoord; piece: Piece }>;
  revivedSquares: Array<{ coord: SquareCoord; piece: Piece }>;
} {
  const prevMap = new Map<string, { coord: SquareCoord; piece: Piece }>();
  const nextMap = new Map<string, { coord: SquareCoord; piece: Piece }>();

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = prevBoard[r][c];
      if (p) prevMap.set(p.id, { coord: { row: r, col: c }, piece: p });
      const n = nextBoard[r][c];
      if (n) nextMap.set(n.id, { coord: { row: r, col: c }, piece: n });
    }
  }

  const movedPieces: MovedPieceTrail[] = [];
  const removedSquares: Array<{ coord: SquareCoord; piece: Piece }> = [];
  const revivedSquares: Array<{ coord: SquareCoord; piece: Piece }> = [];

  for (const [id, prev] of prevMap.entries()) {
    const next = nextMap.get(id);
    if (!next) {
      removedSquares.push(prev);
    } else if (next.coord.row !== prev.coord.row || next.coord.col !== prev.coord.col) {
      movedPieces.push({ piece: next.piece, from: prev.coord, to: next.coord });
    }
  }

  for (const [id, next] of nextMap.entries()) {
    if (!prevMap.has(id)) {
      revivedSquares.push(next);
    }
  }

  return { movedPieces, removedSquares, revivedSquares };
}
