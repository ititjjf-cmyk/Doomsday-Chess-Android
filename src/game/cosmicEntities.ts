import {
  cloneBoard,
  findKing,
  getLegalMoves,
  inBounds,
  isInCheck,
  isInsufficientMaterial,
  oppositeSide,
  reconcileCastlingRights,
  serializePositionKey,
  toAlgebraic,
} from './chessEngine';
import {
  BoardGrid,
  CosmicEntityId,
  GameOutcome,
  GameSnapshot,
  Piece,
  RecordedMove,
  Side,
  SquareCoord,
} from './chessTypes';
import { getCharacter } from './roster';

export const COSMIC_KILL_COST = 5;
export const MAX_COSMIC_EQUIPPED = 5;
export const GALACTUS_CRATER_MS = 10000;
export const DOOM_BURN_TRAIL_MS = 10000;
export const DOOM_SKELETON_MS = 10000;

export interface CosmicEntityDef {
  id: CosmicEntityId;
  name: string;
  shortName: string;
  title: string;
  attackName: string;
  summary: string;
  primary: string;
  secondary: string;
  glow: string;
  durationMs: number;
}

export const COSMIC_ENTITIES: CosmicEntityDef[] = [
  {
    id: 'galactus',
    name: 'Galactus',
    shortName: 'Galactus',
    title: 'Devourer of Worlds',
    attackName: 'Cosmic Descent',
    summary:
      'Slams onto a random non-King/Queen foe, stands 2s, exits via purple portal, and leaves a 10s crater.',
    primary: '#a855f7',
    secondary: '#f3e8ff',
    glow: 'rgba(168, 85, 247, 0.7)',
    durationMs: 3600,
  },
  {
    id: 'shalla-bal',
    name: 'Silver Surfer',
    shortName: 'Shalla-Bal',
    title: 'Herald of the Silver Board',
    attackName: 'Cosmic Snatch',
    summary:
      'Rides in from the right on her silver board, snatches a random non-King/Queen foe, and carries it out.',
    primary: '#e2e8f0',
    secondary: '#38bdf8',
    glow: 'rgba(226, 232, 240, 0.72)',
    durationMs: 2800,
  },
  {
    id: 'loki-god-of-stories',
    name: 'Loki',
    shortName: 'Loki',
    title: 'God of Stories',
    attackName: 'Timeline Severance',
    summary:
      'Manifests before Yggdrasil timeline branches and cuts one branch to erase a random non-King/Queen foe.',
    primary: '#22c55e',
    secondary: '#facc15',
    glow: 'rgba(34, 197, 94, 0.68)',
    durationMs: 3200,
  },
];

export const DOOM_COSMIC_ENTITY: CosmicEntityDef = {
  id: 'god-emperor-doom',
  name: 'God Emperor Doom',
  shortName: 'God Doom',
  title: 'Sovereign of Battleworld',
  attackName: 'Beyonder Annihilation',
  summary:
    'Requires Dr. Doom: Transforms into God Emperor Doom and fires a blinding Beyonder Beam at a random non-King/Queen foe, leaving scorched burn marks.',
  primary: '#f8fafc',
  secondary: '#6ee7b7',
  glow: 'rgba(248, 250, 252, 0.85)',
  durationMs: 3600,
};

export const REALITY_RIP_COSMIC_ENTITY: CosmicEntityDef = {
  id: 'god-doom-reality-rip',
  name: 'God Emperor Doom',
  shortName: 'Reality Rip',
  title: 'Omnipotent Emperor',
  attackName: 'Reality Rip',
  summary:
    'Requires God Emperor Doom: Rewrites reality to yank the furthest random non-King/Queen foe close and rip it apart, dropping glowing bones on the spot.',
  primary: '#ffffff',
  secondary: '#34d399',
  glow: 'rgba(110, 231, 183, 0.88)',
  durationMs: 3600,
};

export const THANOS_COSMIC_ENTITY: CosmicEntityDef = {
  id: 'thanos-snap',
  name: 'Thanos',
  shortName: 'Snap',
  title: 'The Infinity Snap',
  attackName: 'Infinity Snap',
  summary:
    'Requires Thanos: Powers up all six Infinity Stones, snaps the Infinity Gauntlet, and turns a random non-King/Queen foe into dust swept by wind or space gravity.',
  primary: '#facc15',
  secondary: '#a855f7',
  glow: 'rgba(250, 204, 21, 0.86)',
  durationMs: 3700,
};

export const INFINITY_ULTRON_COSMIC_ENTITY: CosmicEntityDef = {
  id: 'infinity-ultron-cosmic',
  name: 'Infinity Ultron',
  shortName: 'Supernova',
  title: 'Multiverse Breaker',
  attackName: 'Galaxy Supernova',
  summary:
    'Requires Infinity Ultron: Unleashes a blinding Supernova explosion that vaporizes a random non-King/Queen foe and pushes adjacent enemies away.',
  primary: '#f59e0b',
  secondary: '#38bdf8',
  glow: 'rgba(245, 158, 11, 0.88)',
  durationMs: 3500,
};

export const ALL_COSMIC_ENTITIES: CosmicEntityDef[] = [
  ...COSMIC_ENTITIES,
  DOOM_COSMIC_ENTITY,
  REALITY_RIP_COSMIC_ENTITY,
  THANOS_COSMIC_ENTITY,
  INFINITY_ULTRON_COSMIC_ENTITY,
];

export const DEFAULT_COSMIC_LOADOUT: Record<Side, CosmicEntityId[]> = {
  white: ['galactus', 'shalla-bal', 'loki-god-of-stories'],
  green: ['god-emperor-doom'],
};

export function findCharacterOnSide(
  board: BoardGrid,
  side: Side,
  characterIds: string[]
): SquareCoord | null {
  for (const targetCharId of characterIds) {
    let fallback: SquareCoord | null = null;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p && p.side === side && p.characterId === targetCharId) {
          if (p.type === 'k') return { row: r, col: c };
          if (!fallback) fallback = { row: r, col: c };
        }
      }
    }
    if (fallback) return fallback;
  }
  return null;
}

export function findDoctorDoom(board: BoardGrid, side: Side): SquareCoord | null {
  return findCharacterOnSide(board, side, ['dr-doom']);
}

export function sideHasDoctorDoom(board: BoardGrid, side: Side): boolean {
  return findDoctorDoom(board, side) !== null;
}

export function findGodEmperorDoom(board: BoardGrid, side: Side): SquareCoord | null {
  return findCharacterOnSide(board, side, ['god-emperor-doom']);
}

export function sideHasGodEmperorDoom(board: BoardGrid, side: Side): boolean {
  return findGodEmperorDoom(board, side) !== null;
}

export function sideHasThanos(board: BoardGrid, side: Side): boolean {
  return findCharacterOnSide(board, side, ['thanos']) !== null;
}

export function sideHasInfinityUltron(board: BoardGrid, side: Side): boolean {
  return findCharacterOnSide(board, side, ['infinity-ultron']) !== null;
}

export function isCosmicEntityUnlocked(
  board: BoardGrid,
  side: Side,
  entityId: CosmicEntityId
): boolean {
  if (entityId === 'god-emperor-doom') return sideHasDoctorDoom(board, side);
  if (entityId === 'god-doom-reality-rip') return sideHasGodEmperorDoom(board, side);
  if (entityId === 'thanos-snap') return sideHasThanos(board, side);
  if (entityId === 'infinity-ultron-cosmic') return sideHasInfinityUltron(board, side);
  return true;
}

export function findCosmicActorCoord(
  board: BoardGrid,
  side: Side,
  entityId: CosmicEntityId
): SquareCoord | null {
  if (entityId === 'god-emperor-doom') {
    return findCharacterOnSide(board, side, ['dr-doom']);
  }
  if (entityId === 'god-doom-reality-rip') {
    return findCharacterOnSide(board, side, ['god-emperor-doom']);
  }
  if (entityId === 'thanos-snap') {
    return findCharacterOnSide(board, side, ['thanos']);
  }
  if (entityId === 'infinity-ultron-cosmic') {
    return findCharacterOnSide(board, side, ['infinity-ultron']);
  }
  return findKing(board, side);
}

export function getCosmicEntitiesForSide(
  side: Side,
  customLoadout?: Record<Side, CosmicEntityId[]>,
  board?: BoardGrid
): CosmicEntityDef[] {
  const ids = customLoadout?.[side];
  if (ids) {
    const uniqueIds = Array.from(new Set(ids))
      .filter((id) => (board ? isCosmicEntityUnlocked(board, side, id) : true))
      .slice(0, MAX_COSMIC_EQUIPPED);
    return uniqueIds.map((id) => getCosmicEntity(id));
  }
  if (side === 'green') {
    const list: CosmicEntityDef[] = [];
    if (board && sideHasDoctorDoom(board, side)) list.push(DOOM_COSMIC_ENTITY);
    if (board && sideHasGodEmperorDoom(board, side)) list.push(REALITY_RIP_COSMIC_ENTITY);
    return list;
  }
  return COSMIC_ENTITIES;
}

export function getCosmicEntity(id: CosmicEntityId): CosmicEntityDef {
  return ALL_COSMIC_ENTITIES.find((e) => e.id === id) ?? COSMIC_ENTITIES[0];
}

export interface CosmicCinematicEvent {
  id: number;
  entityId: CosmicEntityId;
  entity: CosmicEntityDef;
  side: Side;
  actorCoord?: SquareCoord;
  targetCoord: SquareCoord;
  pulledToCoord?: SquareCoord;
  pushedPieces?: { from: SquareCoord; to: SquareCoord; piece: Piece }[];
  victim: Piece;
  detail: string;
}

export interface CosmicCrater {
  id: number;
  coord: SquareCoord;
  createdAt: number;
}

export interface CosmicBurnTrail {
  id: number;
  fromCoord: SquareCoord;
  toCoord: SquareCoord;
  createdAt: number;
}

export interface CosmicSkeletonRemains {
  id: number;
  coord: SquareCoord;
  createdAt: number;
}

export function getCosmicTargets(board: BoardGrid, attackerSide: Side): SquareCoord[] {
  const enemy = oppositeSide(attackerSide);
  const targets: SquareCoord[] = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (piece && piece.side === enemy && piece.type !== 'k' && piece.type !== 'q') {
        targets.push({ row: r, col: c });
      }
    }
  }
  return targets;
}

export function canSummonCosmicEntity(
  snapshot: GameSnapshot,
  side: Side,
  allowedEntityIds?: CosmicEntityId[]
): boolean {
  if (snapshot.outcome) return false;
  if (allowedEntityIds) {
    const usable = allowedEntityIds.filter((id) =>
      isCosmicEntityUnlocked(snapshot.board, side, id)
    );
    if (usable.length === 0) return false;
  } else if (
    side === 'green' &&
    !sideHasDoctorDoom(snapshot.board, side) &&
    !sideHasGodEmperorDoom(snapshot.board, side)
  ) {
    return false;
  }
  const kills = snapshot.cosmicKills?.[side] ?? 0;
  if (kills < COSMIC_KILL_COST) return false;
  return getCosmicTargets(snapshot.board, side).length > 0;
}

function findPullAdjacentSquare(
  board: BoardGrid,
  actorCoord: SquareCoord,
  targetCoord: SquareCoord
): SquareCoord {
  const idealRow = actorCoord.row + Math.sign(targetCoord.row - actorCoord.row);
  const idealCol = actorCoord.col + Math.sign(targetCoord.col - actorCoord.col);
  if (inBounds(idealRow, idealCol) && !board[idealRow][idealCol]) {
    return { row: idealRow, col: idealCol };
  }

  const candidates: SquareCoord[] = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = actorCoord.row + dr;
      const nc = actorCoord.col + dc;
      if (inBounds(nr, nc) && !board[nr][nc]) {
        candidates.push({ row: nr, col: nc });
      }
    }
  }
  if (candidates.length > 0) {
    candidates.sort(
      (a, b) =>
        Math.hypot(a.row - targetCoord.row, a.col - targetCoord.col) -
        Math.hypot(b.row - targetCoord.row, b.col - targetCoord.col)
    );
    return candidates[0];
  }
  return inBounds(idealRow, idealCol) ? { row: idealRow, col: idealCol } : actorCoord;
}

export function executeCosmicSummon(
  snapshot: GameSnapshot,
  entityId: CosmicEntityId,
  actorSide: Side,
  allowedEntityIds?: CosmicEntityId[]
): {
  nextSnapshot: GameSnapshot;
  targetCoord: SquareCoord;
  actorCoord?: SquareCoord;
  pulledToCoord?: SquareCoord;
  pushedPieces?: { from: SquareCoord; to: SquareCoord; piece: Piece }[];
  victim: Piece;
} | null {
  if (snapshot.outcome) return null;
  if (!isCosmicEntityUnlocked(snapshot.board, actorSide, entityId)) {
    return null;
  }

  if (allowedEntityIds) {
    if (!allowedEntityIds.includes(entityId)) return null;
  } else {
    if (
      actorSide === 'green' &&
      entityId !== 'god-emperor-doom' &&
      entityId !== 'god-doom-reality-rip'
    ) {
      return null;
    }
    if (
      actorSide === 'white' &&
      (entityId === 'god-emperor-doom' || entityId === 'god-doom-reality-rip')
    ) {
      return null;
    }
  }

  const currentKills = snapshot.cosmicKills?.[actorSide] ?? 0;
  if (currentKills < COSMIC_KILL_COST) return null;

  const targets = getCosmicTargets(snapshot.board, actorSide);
  if (targets.length === 0) return null;

  const requiredActorCoord = findCosmicActorCoord(snapshot.board, actorSide, entityId);
  if (
    (entityId === 'god-emperor-doom' ||
      entityId === 'god-doom-reality-rip' ||
      entityId === 'thanos-snap' ||
      entityId === 'infinity-ultron-cosmic') &&
    !requiredActorCoord
  ) {
    return null;
  }

  const actorCoord = requiredActorCoord ?? findKing(snapshot.board, actorSide) ?? undefined;

  let chosenPool = targets;
  if (entityId === 'god-doom-reality-rip' && actorCoord) {
    let maxDist = -1;
    for (const t of targets) {
      const d = Math.hypot(t.row - actorCoord.row, t.col - actorCoord.col);
      if (d > maxDist) maxDist = d;
    }
    const furthest = targets.filter(
      (t) => Math.hypot(t.row - actorCoord.row, t.col - actorCoord.col) >= maxDist - 1e-6
    );
    if (furthest.length > 0) chosenPool = furthest;
  }

  const targetCoord = chosenPool[Math.floor(Math.random() * chosenPool.length)];
  const victim = snapshot.board[targetCoord.row][targetCoord.col];
  if (!victim) return null;

  const pulledToCoord =
    entityId === 'god-doom-reality-rip' && actorCoord
      ? findPullAdjacentSquare(snapshot.board, actorCoord, targetCoord)
      : undefined;

  const entity = getCosmicEntity(entityId);
  const board = cloneBoard(snapshot.board);
  board[targetCoord.row][targetCoord.col] = null;

  const enemy = oppositeSide(actorSide);
  const pushedPieces: { from: SquareCoord; to: SquareCoord; piece: Piece }[] = [];
  if (entityId === 'infinity-ultron-cosmic' && actorCoord) {
    // Push every adjacent enemy (range of zero block around Infinity Ultron) 1 square outward if empty
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = actorCoord.row + dr;
        const nc = actorCoord.col + dc;
        if (!inBounds(nr, nc)) continue;
        const adj = board[nr][nc];
        if (!adj || adj.side !== enemy || adj.type === 'k') continue;
        const pushRow = nr + dr;
        const pushCol = nc + dc;
        if (!inBounds(pushRow, pushCol) || board[pushRow][pushCol] !== null) continue;
        const movedPiece: Piece = { ...adj, hasMoved: true };
        board[pushRow][pushCol] = movedPiece;
        board[nr][nc] = null;
        pushedPieces.push({
          from: { row: nr, col: nc },
          to: { row: pushRow, col: pushCol },
          piece: movedPiece,
        });
      }
    }
  }

  const capturedByWhite =
    actorSide === 'white'
      ? [...snapshot.capturedByWhite, victim]
      : [...snapshot.capturedByWhite];
  const capturedByGreen =
    actorSide === 'green'
      ? [...snapshot.capturedByGreen, victim]
      : [...snapshot.capturedByGreen];

  const nextEffects = {
    pieceEffects: snapshot.effects.pieceEffects.filter((e) => e.pieceId !== victim.id),
    forceFields: [...snapshot.effects.forceFields],
    heatRings: [...snapshot.effects.heatRings],
  };

  // Free action: turn, fullMoveNumber, charges, and enPassant stay intact!
  const currentTurn = snapshot.turn;
  const enemyOfTurn = oppositeSide(currentTurn);
  const nextCastling = reconcileCastlingRights(board, snapshot.castling);
  const posKey = serializePositionKey(
    board,
    currentTurn,
    nextCastling,
    snapshot.enPassantTarget
  );
  const nextPositionCounts = {
    ...snapshot.positionCounts,
    [posKey]: (snapshot.positionCounts[posKey] ?? 0) + 1,
  };

  const enemyInCheck = isInCheck(board, enemy, nextEffects);
  const turnSideLegal = getLegalMoves(
    board,
    currentTurn,
    nextCastling,
    snapshot.enPassantTarget,
    nextEffects
  );
  const turnSideInCheck = isInCheck(board, currentTurn, nextEffects);
  const isCheckmate = turnSideInCheck && turnSideLegal.length === 0;

  let outcome: GameOutcome | null = null;
  if (isCheckmate) {
    outcome = { winner: enemyOfTurn, reason: 'checkmate' };
  } else if (turnSideLegal.length === 0) {
    outcome = { winner: null, reason: 'stalemate' };
  } else if (isInsufficientMaterial(board)) {
    outcome = { winner: null, reason: 'insufficient-material' };
  }

  const victimName = getCharacter(victim.characterId).shortName;
  const sqLabel = toAlgebraic(targetCoord).toUpperCase();
  const verb =
    entityId === 'galactus'
      ? 'Crushed'
      : entityId === 'shalla-bal'
      ? 'Snatched'
      : entityId === 'god-emperor-doom'
      ? 'Obliterated'
      : entityId === 'god-doom-reality-rip'
      ? 'Ripped Apart'
      : entityId === 'thanos-snap'
      ? 'Dusted'
      : entityId === 'infinity-ultron-cosmic'
      ? 'Supernova Vaporized'
      : 'Erased';
  const pushNote =
    pushedPieces.length > 0
      ? ` & pushed ${pushedPieces.length} ${pushedPieces.length === 1 ? 'foe' : 'foes'}`
      : '';
  const detail = `${verb} ${victimName} (${sqLabel})${pushNote} · Free Action`;

  const recorded: RecordedMove = {
    ply: snapshot.history.length + 1,
    side: actorSide,
    san: `${entity.shortName}*x${sqLabel}${enemyInCheck ? '+' : ''}`,
    from: actorCoord ?? targetCoord,
    to: targetCoord,
    pieceType: victim.type,
    characterId: entity.id,
    capturedCharacterId: victim.characterId,
    isCheck: enemyInCheck,
    isCheckmate,
    isCapture: true,
    isCastle: false,
    isPromotion: false,
    isAbility: true,
    isCosmic: true,
    abilityName: entity.attackName,
  };

  const nextKills = {
    white: snapshot.cosmicKills?.white ?? 0,
    green: snapshot.cosmicKills?.green ?? 0,
  };
  nextKills[actorSide] = Math.max(0, nextKills[actorSide] - COSMIC_KILL_COST);

  const nextSnapshot: GameSnapshot = {
    ...snapshot,
    board,
    castling: nextCastling,
    halfMoveClock: 0,
    positionCounts: nextPositionCounts,
    history: [...snapshot.history, recorded],
    capturedByWhite,
    capturedByGreen,
    outcome,
    cosmicKills: nextKills,
    effects: nextEffects,
    lastAbilityBanner: {
      side: actorSide,
      characterId: entity.id,
      abilityName: entity.name,
      detail,
    },
  };

  return {
    nextSnapshot,
    targetCoord,
    actorCoord,
    pulledToCoord,
    pushedPieces: pushedPieces.length > 0 ? pushedPieces : undefined,
    victim,
  };
}
