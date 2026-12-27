import {
  AbilityAction,
  AbilityDef,
  BoardEffects,
  BoardGrid,
  Difficulty,
  GameOutcome,
  GameSnapshot,
  Piece,
  PieceEffectKind,
  PieceType,
  RecordedMove,
  Side,
  SquareCoord,
} from './chessTypes';
import { evaluateBoard, evaluatePositionForSide } from './chessAI';
import {
  checkKingCapturedOutcome,
  cloneBoard,
  findKing,
  getLegalMoves,
  inBounds,
  isInCheck,
  isInsufficientMaterial,
  isSquareAttacked,
  oppositeSide,
  reconcileCastlingRights,
  sameSquare,
  serializePositionKey,
  toAlgebraic,
} from './chessEngine';
import { getCharacter, PIECE_VALUES } from './roster';
import {
  ANIME_ABILITIES,
  ANIME_MECHANIC_MAP,
  ANIME_MOVEMENT_ABILITY_IDS,
} from './animeRoster';
import { CHAOS_ABILITIES } from './chaosRoster';
import { ARK_ABILITIES, ARK_META } from './arkRoster';

export const ABILITY_CHARGE_COST = 3;

export const EMPTY_EFFECTS: BoardEffects = {
  pieceEffects: [],
  forceFields: [],
  heatRings: [],
};

export const CHARACTER_ABILITIES: Record<string, AbilityDef> = {
  // ===== WHITE ALLIANCE (18) =====
  'captain-america': {
    characterId: 'captain-america',
    name: 'Vibranium Shield',
    shortDesc: 'Protect self or 1 adjacent ally from capture for 1 turn.',
    kind: 'single-target',
  },
  sentry: {
    characterId: 'sentry',
    name: 'Golden Flare',
    shortDesc: 'Push every adjacent enemy non-King 1 square away if open.',
    kind: 'instant',
  },
  thor: {
    characterId: 'thor',
    name: 'Stormbreaker Toss',
    shortDesc: 'Capture an enemy pawn, knight, or bishop within 2 tiles orthogonally (Ends turn).',
    kind: 'single-target',
  },
  'the-thing': {
    characterId: 'the-thing',
    name: 'Clobbering Bulwark',
    shortDesc: 'Become immune to capture and knockback for 1 turn.',
    kind: 'instant',
  },
  'professor-x': {
    characterId: 'professor-x',
    name: 'Telepathic Freeze',
    shortDesc: 'Freeze 1 enemy non-King anywhere for 1 turn.',
    kind: 'single-target',
  },
  magneto: {
    characterId: 'magneto',
    name: 'Polar Pull',
    shortDesc: 'Pull 1 enemy non-King within 3 tiles orthogonally 1 square closer.',
    kind: 'single-target',
  },
  'reed-richards': {
    characterId: 'reed-richards',
    name: 'Elastic Reach',
    shortDesc: 'Leap in an extended 3×1 jump over blockers (Ends turn).',
    kind: 'single-target',
  },
  'sue-storm': {
    characterId: 'sue-storm',
    name: 'Invisible Force Field',
    shortDesc: 'Shield 1 empty square within 2 tiles so sliders cannot cross it.',
    kind: 'single-target',
  },
  cyclops: {
    characterId: 'cyclops',
    name: 'Optic Blast',
    shortDesc: 'Remove the first enemy pawn within 3 squares straight ahead (Ends turn).',
    kind: 'instant',
  },
  'sam-wilson': {
    characterId: 'sam-wilson',
    name: 'Winged Lift',
    shortDesc: 'Hop 1 empty square diagonally forward without capturing (Ends turn).',
    kind: 'single-target',
  },
  'bucky-barnes': {
    characterId: 'bucky-barnes',
    name: 'Vibranium Counter',
    shortDesc: 'If an enemy pawn or knight captures him next turn, both fall.',
    kind: 'instant',
  },
  'ant-man': {
    characterId: 'ant-man',
    name: 'Pym Particle Slip',
    shortDesc: 'Shrink past 1 blocking piece directly ahead onto the open tile behind (Ends turn).',
    kind: 'instant',
  },
  'shang-chi': {
    characterId: 'shang-chi',
    name: 'Ten Rings Sweep',
    shortDesc: 'Strike an enemy non-King within 2 squares: shatter its shield and push it back or freeze it.',
    kind: 'single-target',
  },
  gambit: {
    characterId: 'gambit',
    name: 'Kinetic Card',
    shortDesc: 'Capture diagonally 2 squares ahead through an empty middle tile (Ends turn).',
    kind: 'single-target',
  },
  yelena: {
    characterId: 'yelena',
    name: "Widow's Bite",
    shortDesc: 'Stun 1 adjacent enemy non-King so it cannot move next turn.',
    kind: 'single-target',
  },
  mystique: {
    characterId: 'mystique',
    name: 'Shapeshift',
    shortDesc: 'Move up to 2 tiles straight or diagonally like a Queen (Ends turn).',
    kind: 'single-target',
  },
  'human-torch': {
    characterId: 'human-torch',
    name: 'Flame On',
    shortDesc: 'Block enemy pawns from entering adjacent squares for 1 turn.',
    kind: 'instant',
  },
  namor: {
    characterId: 'namor',
    name: 'Tidal Surge',
    shortDesc: 'Slide 1 adjacent ally 1 empty square forward or sideways.',
    kind: 'two-step',
  },

  // ===== GREEN: DOCTOR DOOM'S FORCES (13 UNIQUE) =====
  'dr-doom': {
    characterId: 'dr-doom',
    name: 'Coven Decoy',
    shortDesc: 'Swap places with any surviving Haazareth Witch (can escape check).',
    kind: 'single-target',
  },
  'scarlet-witch': {
    characterId: 'scarlet-witch',
    name: 'Chaos Rewrite',
    shortDesc: 'Swap places with any friendly non-King piece.',
    kind: 'single-target',
  },
  hulk: {
    characterId: 'hulk',
    name: 'Gamma Seismic Smash',
    shortDesc: 'Hurl 1 adjacent enemy non-King up to 2 squares away if open behind.',
    kind: 'single-target',
  },
  alioth: {
    characterId: 'alioth',
    name: 'Void Tempest',
    shortDesc: 'Consume 1 adjacent enemy pawn right off the board (Ends turn).',
    kind: 'single-target',
  },
  'dr-strange': {
    characterId: 'dr-strange',
    name: 'Sling-Ring Portal',
    shortDesc: 'Teleport 1 adjacent ally to an empty tile within 2 squares (Ends turn).',
    kind: 'two-step',
  },
  clea: {
    characterId: 'clea',
    name: 'Dark Dimension Step',
    shortDesc: 'Hop 1 empty square orthogonally to change diagonal color (Ends turn).',
    kind: 'single-target',
  },
  'captain-marvel': {
    characterId: 'captain-marvel',
    name: 'Photon Rush',
    shortDesc: 'Fly over 1 blocking piece up to 3 squares straight to an empty tile (Ends turn).',
    kind: 'single-target',
  },
  wong: {
    characterId: 'wong',
    name: 'Sanctum Ward',
    shortDesc: 'Shield 1 adjacent ally from capture and stun for 1 turn.',
    kind: 'single-target',
  },
  sylvie: {
    characterId: 'sylvie',
    name: 'Enchant',
    shortDesc: 'Force 1 adjacent enemy pawn to step 1 empty tile sideways.',
    kind: 'single-target',
  },
  sentinel: {
    characterId: 'sentinel',
    name: 'Target Lock',
    shortDesc: 'Shared: Lock 1 enemy non-King ability for 1 turn.',
    kind: 'single-target',
  },
  'witch-emerald': {
    characterId: 'witch-emerald',
    name: 'Verdant Bind',
    shortDesc: 'Freeze 1 enemy pawn within 2 tiles for 1 turn.',
    kind: 'single-target',
  },
  'witch-heliodor': {
    characterId: 'witch-heliodor',
    name: 'Heliodor Shift',
    shortDesc: 'Swap places with 1 adjacent friendly non-King piece.',
    kind: 'single-target',
  },
  'witch-amethyst': {
    characterId: 'witch-amethyst',
    name: 'Amethyst Bolt',
    shortDesc: 'Blast 1 enemy pawn diagonally 2 tiles ahead through an open tile (Ends turn).',
    kind: 'single-target',
  },

  // ===== 26 EXPANDED MARVEL HEROES & VILLAINS (BALANCED) =====
  thanos: {
    characterId: 'thanos',
    name: 'Power & Space Obliteration',
    shortDesc: 'Unleashes the Six Infinity Stones with a role-tailored power.',
    kind: 'single-target',
  },
  ultron: {
    characterId: 'ultron',
    name: 'System Override',
    shortDesc: 'Freeze AND lock the ability of 1 enemy non-King within 2 squares in any direction.',
    kind: 'single-target',
  },
  ironman: {
    characterId: 'ironman',
    name: 'Chest Unibeam',
    shortDesc: 'Blast 1 enemy non-King within 3 orthogonal tiles: shatter shields and push 1 tile back or stun.',
    kind: 'single-target',
  },
  'black-panther': {
    characterId: 'black-panther',
    name: 'Kinetic Discharge',
    shortDesc: 'Shield self for 1 turn and push adjacent enemy non-Kings 1 tile back.',
    kind: 'instant',
  },
  nightcrawler: {
    characterId: 'nightcrawler',
    name: 'Brimstone Bamf',
    shortDesc: 'Teleport to any empty tile within 2 squares in any direction (Ends turn).',
    kind: 'single-target',
  },
  'kate-bishop': {
    characterId: 'kate-bishop',
    name: 'Trick Arrow',
    shortDesc: 'Freeze 1 enemy pawn, knight, or bishop within 3 tiles straight or diagonally for 1 turn.',
    kind: 'single-target',
  },
  'america-chavez': {
    characterId: 'america-chavez',
    name: 'Star Portal Leap',
    shortDesc: 'Jump over blockers to an empty square 2 tiles ahead or diagonal (Ends turn).',
    kind: 'single-target',
  },
  'red-guardian': {
    characterId: 'red-guardian',
    name: 'Soviet Vanguard',
    shortDesc: 'Cleanse stun and grant capture immunity to self and all adjacent friendly pawns.',
    kind: 'instant',
  },
  ghost: {
    characterId: 'ghost',
    name: 'Quantum Phase',
    shortDesc: 'Phase 2 tiles orthogonally through blockers onto an empty tile (Ends turn).',
    kind: 'single-target',
  },
  'us-agent': {
    characterId: 'us-agent',
    name: 'Shield Bash',
    shortDesc: 'Freeze 1 adjacent enemy non-King and push it 1 tile back if open.',
    kind: 'single-target',
  },
  beast: {
    characterId: 'beast',
    name: 'Acrobatic Bound',
    shortDesc: 'L-leap to an empty tile or capture an unprotected enemy pawn (Ends turn).',
    kind: 'single-target',
  },
  'the-ancient-one': {
    characterId: 'the-ancient-one',
    name: 'Mirror Mandala',
    shortDesc: 'Seal 1 empty tile within 3 squares against sliders and shield self for 1 turn.',
    kind: 'single-target',
  },
  'cassandra-nova': {
    characterId: 'cassandra-nova',
    name: 'Psychic Fracture',
    shortDesc: 'Within 3 squares, shatter any Shield, freeze, AND lock an enemy non-King for 1 turn.',
    kind: 'single-target',
  },
  quicksilver: {
    characterId: 'quicksilver',
    name: 'Supersonic Dash',
    shortDesc: 'Sprint 2 squares forward or sideways onto an empty tile (Ends turn).',
    kind: 'single-target',
  },
  'black-widow': {
    characterId: 'black-widow',
    name: "Widow's Sting",
    shortDesc: 'Freeze 1 adjacent enemy non-King and arm counter stance on self.',
    kind: 'single-target',
  },
  'clint-barton': {
    characterId: 'clint-barton',
    name: 'Precision Shot',
    shortDesc: 'Remove 1 unprotected enemy pawn within 3 tiles orthogonally (Ends turn).',
    kind: 'single-target',
  },
  'spider-man': {
    characterId: 'spider-man',
    name: 'Web Snare Yank',
    shortDesc: 'Yank 1 enemy non-King 2–3 tiles straight or diagonally 1 square closer and web-stun it.',
    kind: 'single-target',
  },
  'monica-rambeau': {
    characterId: 'monica-rambeau',
    name: 'Photon Shift',
    shortDesc: 'Phase 2 or 3 tiles orthogonally onto an empty square (Ends turn).',
    kind: 'single-target',
  },
  vision: {
    characterId: 'vision',
    name: 'Density Strike',
    shortDesc: 'Phase through 1 blocker orthogonally to remove a pawn behind it (Ends turn).',
    kind: 'single-target',
  },
  wolverine: {
    characterId: 'wolverine',
    name: 'Adamantium Slash',
    shortDesc: 'Capture 1 adjacent unprotected enemy pawn or knight (Ends turn).',
    kind: 'single-target',
  },
  deadpool: {
    characterId: 'deadpool',
    name: 'Fourth-Wall Switch',
    shortDesc: 'Swap positions with any friendly pawn on the board.',
    kind: 'single-target',
  },
  hela: {
    characterId: 'hela',
    name: 'Necrosword Spike',
    shortDesc: 'Impale 1 unprotected enemy pawn within 3 tiles diagonally (Ends turn).',
    kind: 'single-target',
  },
  odin: {
    characterId: 'odin',
    name: 'All-Father Guard',
    shortDesc: 'Shield self and all adjacent allies from capture for 1 turn.',
    kind: 'instant',
  },
  'loki-normal': {
    characterId: 'loki-normal',
    name: 'Mischief Decoy',
    shortDesc: 'Swap positions with 1 adjacent non-King ally or unprotected foe.',
    kind: 'single-target',
  },
  storm: {
    characterId: 'storm',
    name: 'Lightning Tempest',
    shortDesc: 'Push every enemy non-King within 2 tiles 1 square away if open behind.',
    kind: 'instant',
  },
  'jean-grey': {
    characterId: 'jean-grey',
    name: 'Phoenix Ascension',
    shortDesc: 'Cleanse stun and fly 1 friendly non-King up to 3 tiles away onto any open square within 2 tiles of it (Ends turn).',
    kind: 'two-step',
  },
  knull: {
    characterId: 'knull',
    name: 'All-Black Necrosword Cleave',
    shortDesc: 'Sweeps the god-slaying Necrosword up to 4 squares in any queen direction to fell an enemy piece (Ends turn).',
    kind: 'single-target',
  },
  venom: {
    characterId: 'venom',
    name: 'Web-Swing Ambush Leap',
    shortDesc: 'Launches across the board in an L-shape over blockers to slam down on an enemy piece (Ends turn).',
    kind: 'single-target',
  },
  'infinity-ultron': {
    characterId: 'infinity-ultron',
    name: 'Galaxy-Biting Maw Blast',
    shortDesc: 'Channels all six Infinity Stones with a role-tailored multiversal ability.',
    kind: 'single-target',
  },
  'god-emperor-doom': {
    characterId: 'god-emperor-doom',
    name: "Beyonders' Omega Decree",
    shortDesc: 'Wields the Beyonders’ omnipotence with a Battleworld role-tailored ability.',
    kind: 'single-target',
  },
};

export const HAAZARETH_WITCH_IDS = new Set([
  'witch-emerald',
  'witch-heliodor',
  'witch-amethyst',
]);

export const MOVEMENT_ABILITY_IDS = new Set([
  'reed-richards',
  'mystique',
  'sam-wilson',
  'ant-man',
  'clea',
  'captain-marvel',
  'dr-strange',
  'nightcrawler',
  'america-chavez',
  'ghost',
  'beast',
  'quicksilver',
  'monica-rambeau',
  'vision',
  'jean-grey',
]);

type ChaosArchetype =
  | 'beam-pierce'
  | 'time-warp'
  | 'force-choke'
  | 'meteor-titan'
  | 'genetic-rewrite'
  | 'apex-predator'
  | 'elemental-wyvern'
  | 'sling-scope';

const CHAOS_ARCHETYPE: Record<string, ChaosArchetype> = {
  'chaos-godzilla': 'beam-pierce',
  'chaos-king-ghidorah': 'beam-pierce',
  'chaos-destoroyah': 'beam-pierce',
  'chaos-spacegodzilla': 'beam-pierce',
  'chaos-mechagodzilla': 'beam-pierce',
  'chaos-homelander': 'beam-pierce',
  'chaos-darth-sidious': 'beam-pierce',
  'chaos-neo-metal-sonic': 'beam-pierce',
  'chaos-thor-gow': 'beam-pierce',
  'chaos-chuck-space': 'beam-pierce',

  'chaos-sonic': 'time-warp',
  'chaos-shadow': 'time-warp',
  'chaos-obi-wan': 'time-warp',
  'chaos-luke-skywalker': 'time-warp',
  'chaos-ahsoka': 'time-warp',
  'chaos-yoda': 'time-warp',
  'chaos-indominus-rex': 'time-warp',
  'chaos-indoraptor': 'time-warp',

  'chaos-darth-vader': 'force-choke',
  'chaos-anakin': 'force-choke',
  'chaos-darth-maul': 'force-choke',
  'chaos-kylo-ren': 'force-choke',
  'chaos-mace-windu': 'force-choke',
  'chaos-spawn': 'force-choke',
  'chaos-grim-reaper': 'force-choke',

  'chaos-odin-gow': 'meteor-titan',
  'chaos-omni-man': 'meteor-titan',
  'chaos-bomb-space': 'meteor-titan',
  'chaos-kratos-gow3': 'meteor-titan',
  'chaos-kratos-ragnarok': 'meteor-titan',
  'chaos-d-rex': 'meteor-titan',

  'chaos-the-qu': 'genetic-rewrite',
  'chaos-hydra': 'genetic-rewrite',

  'chaos-rexy': 'apex-predator',
  'chaos-kong': 'apex-predator',
  'chaos-spinosaurus': 'apex-predator',
  'chaos-giganotosaurus': 'apex-predator',

  'chaos-mothra': 'elemental-wyvern',

  'chaos-red-space': 'sling-scope',
};

function getChaosArchetype(characterId: string): ChaosArchetype {
  return CHAOS_ARCHETYPE[characterId] ?? 'meteor-titan';
}

export type CombatRangeTier = 'melee' | 'saber' | 'hybrid' | 'ranged';

const CHAOS_COMBAT_RANGE: Record<string, CombatRangeTier> = {
  // Pure close-range melee titans, dinosaurs & brawlers (strictly adjacent 1 square)
  'chaos-rexy': 'melee',
  'chaos-kong': 'melee',
  'chaos-spinosaurus': 'melee',
  'chaos-indominus-rex': 'melee',
  'chaos-indoraptor': 'melee',
  'chaos-giganotosaurus': 'melee',
  'chaos-d-rex': 'melee',
  'chaos-hydra': 'melee',
  'chaos-grim-reaper': 'melee',
  'chaos-omni-man': 'melee',
  'chaos-kratos-gow3': 'melee',

  // Jedi & Sith saberists: close-range Lightsaber duels (1 sq) + mid-range Force / Saber Throw (Queen 2-3 sq)
  'chaos-anakin': 'saber',
  'chaos-obi-wan': 'saber',
  'chaos-luke-skywalker': 'saber',
  'chaos-ahsoka': 'saber',
  'chaos-darth-vader': 'saber',
  'chaos-darth-maul': 'saber',
  'chaos-kylo-ren': 'saber',
  'chaos-mace-windu': 'saber',
  'chaos-yoda': 'saber',

  // Hybrid fighters (thrown weapons, Chaos Spears, Necro-chains, Asgardian magic)
  'chaos-kratos-ragnarok': 'hybrid',
  'chaos-odin-gow': 'hybrid',
  'chaos-sonic': 'hybrid',
  'chaos-shadow': 'hybrid',
  'chaos-spawn': 'hybrid',

  // True long-range beam, atomic breath, heat vision, Force Lightning & artillery specialists
  'chaos-godzilla': 'ranged',
  'chaos-king-ghidorah': 'ranged',
  'chaos-destoroyah': 'ranged',
  'chaos-spacegodzilla': 'ranged',
  'chaos-mothra': 'ranged',
  'chaos-mechagodzilla': 'ranged',
  'chaos-thor-gow': 'ranged',
  'chaos-neo-metal-sonic': 'ranged',
  'chaos-homelander': 'ranged',
  'chaos-the-qu': 'ranged',
  'chaos-red-space': 'ranged',
  'chaos-chuck-space': 'ranged',
  'chaos-bomb-space': 'ranged',
  'chaos-darth-sidious': 'ranged',
};

export function getChaosCombatRange(characterId: string): CombatRangeTier {
  return CHAOS_COMBAT_RANGE[characterId] ?? 'hybrid';
}

export function resolveMechanicId(characterId: string): string {
  if (characterId.startsWith('chaos-')) return 'chaos-role';
  if (characterId.startsWith('ark-')) return 'ark-role';
  return ANIME_MECHANIC_MAP[characterId] ?? characterId;
}

export function isAbilityTurnEnding(
  characterId: string,
  isCapture: boolean,
  abilityEndsTurn = false
): boolean {
  return (
    isCapture ||
    abilityEndsTurn ||
    MOVEMENT_ABILITY_IDS.has(characterId) ||
    ANIME_MOVEMENT_ABILITY_IDS.has(characterId)
  );
}

export const DOOM_BACKUP_ABILITY: AbilityDef = {
  characterId: 'dr-doom',
  name: 'Latverian Doomblast',
  shortDesc: 'Backup (witches fallen): Vaporize 1 enemy non-King within 2 squares (can break check).',
  kind: 'single-target',
};

export function hasLivingFriendlyWitch(board: BoardGrid, side: Side): boolean {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.side === side && HAAZARETH_WITCH_IDS.has(p.characterId)) {
        return true;
      }
    }
  }
  return false;
}

export { getRoleBasedAbility } from './roleAbilities';
import { getRoleBasedAbility } from './roleAbilities';

export function getAbilityDef(characterId: string): AbilityDef | null {
  return (
    CHARACTER_ABILITIES[characterId] ??
    ANIME_ABILITIES[characterId] ??
    CHAOS_ABILITIES[characterId] ??
    ARK_ABILITIES[characterId] ??
    null
  );
}

export function getEffectiveAbilityDef(board: BoardGrid, piece: Piece): AbilityDef | null {
  if (piece.characterId === 'dr-doom' && !hasLivingFriendlyWitch(board, piece.side)) {
    return DOOM_BACKUP_ABILITY;
  }
  return getRoleBasedAbility(piece.characterId, piece.type);
}

/**
 * Shared key for the Sentinel legion so identical minion pawns share one team key.
 */
export function getAbilityUsageKey(piece: Piece): string {
  if (piece.characterId === 'sentinel') return `${piece.side}-shared-sentinel`;
  return piece.id;
}

function maybeAutoPromote(piece: Piece, destRow: number): Piece {
  const promoRow = piece.side === 'white' ? 0 : 7;
  if (piece.type !== 'p' || destRow !== promoRow) return piece;
  const isAnime = piece.characterId.startsWith('anime-');
  const isChaos = piece.characterId.startsWith('chaos-');
  const isArk = piece.characterId.startsWith('ark-');
  return {
    ...piece,
    type: 'q',
    characterId:
      piece.side === 'white'
        ? isAnime
          ? 'anime-naruto'
          : isChaos
          ? 'chaos-kratos-ragnarok'
          : isArk
          ? 'ark-giganotosaurus'
          : 'sentry'
        : isAnime
        ? 'anime-sukuna'
        : isChaos
        ? 'chaos-king-ghidorah'
        : isArk
        ? 'ark-dragon'
        : 'scarlet-witch',
  };
}

export function hasPieceEffect(
  effects: BoardEffects,
  pieceId: string,
  kind: PieceEffectKind
): boolean {
  return effects.pieceEffects.some((e) => e.pieceId === pieceId && e.kind === kind);
}

export function isPieceProtected(effects: BoardEffects, pieceId: string): boolean {
  return hasPieceEffect(effects, pieceId, 'shield') || hasPieceEffect(effects, pieceId, 'bulwark');
}

export function isPieceFrozen(effects: BoardEffects, pieceId: string): boolean {
  return hasPieceEffect(effects, pieceId, 'freeze');
}

export function isPieceLocked(effects: BoardEffects, pieceId: string): boolean {
  return hasPieceEffect(effects, pieceId, 'lock');
}

export function isForceFieldTile(effects: BoardEffects, row: number, col: number): boolean {
  return effects.forceFields.some((f) => f.row === row && f.col === col);
}

export function isEnemyPawnBlockedByHeat(
  effects: BoardEffects,
  row: number,
  col: number,
  pawnSide: Side
): boolean {
  return effects.heatRings.some(
    (h) =>
      h.owner !== pawnSide &&
      Math.abs(h.centerRow - row) <= 1 &&
      Math.abs(h.centerCol - col) <= 1 &&
      !(h.centerRow === row && h.centerCol === col)
  );
}

export function pruneEffectsForTurn(effects: BoardEffects, nextTurn: Side): BoardEffects {
  return {
    pieceEffects: effects.pieceEffects.filter((e) => e.expiresOnSide !== nextTurn),
    forceFields: effects.forceFields.filter((f) => f.expiresOnSide !== nextTurn),
    heatRings: effects.heatRings.filter((h) => h.expiresOnSide !== nextTurn),
  };
}

function getPushDest(from: SquareCoord, target: SquareCoord): SquareCoord | null {
  const dr = Math.sign(target.row - from.row);
  const dc = Math.sign(target.col - from.col);
  const nr = target.row + dr;
  const nc = target.col + dc;
  return inBounds(nr, nc) ? { row: nr, col: nc } : null;
}

function getCyclopsVictim(
  board: BoardGrid,
  from: SquareCoord,
  side: Side,
  effects: BoardEffects = EMPTY_EFFECTS
): SquareCoord | null {
  const forward = side === 'white' ? -1 : 1;
  const enemy = oppositeSide(side);
  for (let step = 1; step <= 3; step++) {
    const nr = from.row + forward * step;
    if (!inBounds(nr, from.col)) break;
    const occ = board[nr][from.col];
    if (!occ) continue;
    if (occ.side === enemy && occ.type === 'p' && !isPieceProtected(effects, occ.id)) {
      return { row: nr, col: from.col };
    }
    break;
  }
  return null;
}

function getAntManLand(board: BoardGrid, from: SquareCoord, side: Side): SquareCoord | null {
  const forward = side === 'white' ? -1 : 1;
  const midR = from.row + forward;
  const landR = from.row + forward * 2;
  if (!inBounds(midR, from.col) || !inBounds(landR, from.col)) return null;
  if (board[midR][from.col] && !board[landR][from.col]) {
    return { row: landR, col: from.col };
  }
  return null;
}

function getPullStep(from: SquareCoord, target: SquareCoord): SquareCoord | null {
  const dr = Math.sign(from.row - target.row);
  const dc = Math.sign(from.col - target.col);
  const nr = target.row + dr;
  const nc = target.col + dc;
  return inBounds(nr, nc) ? { row: nr, col: nc } : null;
}

/**
 * Computes valid raw target squares for a piece's signature ability.
 * For `two-step` abilities (Strange, Namor), pass `firstTarget` to retrieve step-2 destination tiles.
 */
export function getAbilityTargetSquares(
  snapshot: GameSnapshot,
  actorSquare: SquareCoord,
  firstTarget?: SquareCoord | null
): SquareCoord[] {
  const piece = snapshot.board[actorSquare.row][actorSquare.col];
  if (!piece) return [];
  const { board, effects } = snapshot;
  const enemy = oppositeSide(piece.side);
  const forward = piece.side === 'white' ? -1 : 1;

  const isTargetableEnemyNonKing = (r: number, c: number) => {
    const p = board[r][c];
    return Boolean(p && p.side === enemy && p.type !== 'k' && !isPieceProtected(effects, p.id));
  };

  const mechId = resolveMechanicId(piece.characterId);
  switch (mechId) {
    case 'captain-america': {
      const targets: SquareCoord[] = [actorSquare];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (inBounds(nr, nc) && board[nr][nc]?.side === piece.side) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'wong': {
      const targets: SquareCoord[] = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (inBounds(nr, nc) && board[nr][nc]?.side === piece.side) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'thor': {
      const maxRange = piece.characterId === 'anime-frieza' ? 4 : 2;
      const targets: SquareCoord[] = [];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        for (let step = 1; step <= maxRange; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (
            p.side === enemy &&
            (p.type === 'p' || p.type === 'n' || p.type === 'b') &&
            !isPieceProtected(effects, p.id)
          ) {
            targets.push({ row: nr, col: nc });
          }
          break;
        }
      }
      return targets;
    }

    case 'professor-x':
    case 'sentinel': {
      const targets: SquareCoord[] = [];
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          if (isTargetableEnemyNonKing(r, c)) {
            targets.push({ row: r, col: c });
          }
        }
      }
      return targets;
    }

    case 'yelena': {
      const targets: SquareCoord[] = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (inBounds(nr, nc) && isTargetableEnemyNonKing(nr, nc)) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'magneto': {
      const targets: SquareCoord[] = [];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        for (let step = 2; step <= 3; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (
            p.side === enemy &&
            p.type !== 'k' &&
            !isPieceProtected(effects, p.id)
          ) {
            const pull = getPullStep(actorSquare, { row: nr, col: nc });
            if (pull && !board[pull.row][pull.col]) {
              targets.push({ row: nr, col: nc });
            }
          }
          break;
        }
      }
      return targets;
    }

    case 'reed-richards': {
      const targets: SquareCoord[] = [];
      const offsets = [
        [-3, -1], [-3, 1], [3, -1], [3, 1],
        [-1, -3], [-1, 3], [1, -3], [1, 3],
      ];
      for (const [dr, dc] of offsets) {
        const nr = actorSquare.row + dr;
        const nc = actorSquare.col + dc;
        if (!inBounds(nr, nc)) continue;
        const p = board[nr][nc];
        if (!p || isTargetableEnemyNonKing(nr, nc)) {
          targets.push({ row: nr, col: nc });
        }
      }
      return targets;
    }

    case 'sue-storm': {
      const targets: SquareCoord[] = [];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (inBounds(nr, nc) && !board[nr][nc]) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'sam-wilson': {
      const targets: SquareCoord[] = [];
      for (const dc of [-1, 1]) {
        const nr = actorSquare.row + forward;
        const nc = actorSquare.col + dc;
        if (inBounds(nr, nc) && !board[nr][nc]) {
          targets.push({ row: nr, col: nc });
        }
      }
      return targets;
    }

    case 'shang-chi': {
      const targets: SquareCoord[] = [];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === enemy && p.type !== 'k') {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'hulk': {
      const targets: SquareCoord[] = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          if (isTargetableEnemyNonKing(nr, nc)) {
            const dest = getPushDest(actorSquare, { row: nr, col: nc });
            if (dest && !board[dest.row][dest.col]) {
              targets.push({ row: nr, col: nc });
            }
          }
        }
      }
      return targets;
    }

    case 'gambit': {
      const targets: SquareCoord[] = [];
      for (const dc of [-1, 1]) {
        const midR = actorSquare.row + forward;
        const midC = actorSquare.col + dc;
        const nr = actorSquare.row + forward * 2;
        const nc = actorSquare.col + dc * 2;
        if (
          inBounds(nr, nc) &&
          !board[midR][midC] &&
          isTargetableEnemyNonKing(nr, nc)
        ) {
          targets.push({ row: nr, col: nc });
        }
      }
      return targets;
    }

    case 'mystique': {
      const targets: SquareCoord[] = [];
      const dirs = [
        [-1, 0], [1, 0], [0, -1], [0, 1],
        [-1, -1], [-1, 1], [1, -1], [1, 1],
      ];
      for (const [dr, dc] of dirs) {
        for (let step = 1; step <= 2; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const occ = board[nr][nc];
          if (!occ) {
            targets.push({ row: nr, col: nc });
          } else {
            if (isTargetableEnemyNonKing(nr, nc)) {
              targets.push({ row: nr, col: nc });
            }
            break;
          }
        }
      }
      return targets;
    }

    case 'dr-doom': {
      const witchTargets: SquareCoord[] = [];
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = board[r][c];
          if (p && p.side === piece.side && HAAZARETH_WITCH_IDS.has(p.characterId)) {
            witchTargets.push({ row: r, col: c });
          }
        }
      }
      if (witchTargets.length > 0) {
        return witchTargets;
      }
      // Backup ability (Latverian Doomblast) when all Haazareth Witches are dead:
      // target any unprotected enemy non-King within Chebyshev distance 2.
      const blastTargets: SquareCoord[] = [];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (inBounds(nr, nc) && isTargetableEnemyNonKing(nr, nc)) {
            blastTargets.push({ row: nr, col: nc });
          }
        }
      }
      return blastTargets;
    }

    case 'scarlet-witch': {
      const targets: SquareCoord[] = [];
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          if (r === actorSquare.row && c === actorSquare.col) continue;
          const p = board[r][c];
          if (p && p.side === piece.side && p.type !== 'k') {
            targets.push({ row: r, col: c });
          }
        }
      }
      return targets;
    }

    case 'alioth': {
      const targets: SquareCoord[] = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === enemy && p.type === 'p' && !isPieceProtected(effects, p.id)) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'clea': {
      const targets: SquareCoord[] = [];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        const nr = actorSquare.row + dr;
        const nc = actorSquare.col + dc;
        if (inBounds(nr, nc) && !board[nr][nc]) {
          targets.push({ row: nr, col: nc });
        }
      }
      return targets;
    }

    case 'captain-marvel': {
      const targets: SquareCoord[] = [];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        let blockers = 0;
        for (let step = 1; step <= 3; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          if (board[nr][nc]) {
            blockers++;
            if (blockers > 1) break;
          } else if (blockers === 1) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'sylvie': {
      const targets: SquareCoord[] = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === enemy && p.type === 'p' && !isPieceProtected(effects, p.id)) {
            if (
              (inBounds(nr, nc - 1) && !board[nr][nc - 1]) ||
              (inBounds(nr, nc + 1) && !board[nr][nc + 1])
            ) {
              targets.push({ row: nr, col: nc });
            }
          }
        }
      }
      return targets;
    }

    case 'witch-emerald': {
      const targets: SquareCoord[] = [];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === enemy && p.type === 'p' && !isPieceProtected(effects, p.id)) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'witch-heliodor': {
      const targets: SquareCoord[] = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === piece.side && p.type !== 'k') {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'witch-amethyst': {
      const targets: SquareCoord[] = [];
      for (const dc of [-1, 1]) {
        const midR = actorSquare.row + forward;
        const midC = actorSquare.col + dc;
        const nr = actorSquare.row + forward * 2;
        const nc = actorSquare.col + dc * 2;
        if (
          inBounds(midR, midC) &&
          inBounds(nr, nc) &&
          !board[midR][midC] &&
          board[nr][nc]?.side === enemy &&
          board[nr][nc]?.type === 'p' &&
          !isPieceProtected(effects, board[nr][nc]!.id)
        ) {
          targets.push({ row: nr, col: nc });
        }
      }
      return targets;
    }

    case 'namor': {
      if (!firstTarget) {
        const targets: SquareCoord[] = [];
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = actorSquare.row + dr;
            const nc = actorSquare.col + dc;
            const p = inBounds(nr, nc) ? board[nr][nc] : null;
            if (!p || p.side !== piece.side) continue;
            const canSlide = [
              [forward, 0],
              [0, -1],
              [0, 1],
            ].some(([sdr, sdc]) => {
              const sr = nr + sdr;
              const sc = nc + sdc;
              return inBounds(sr, sc) && !board[sr][sc];
            });
            if (canSlide) targets.push({ row: nr, col: nc });
          }
        }
        return targets;
      } else {
        const dests: SquareCoord[] = [];
        for (const [sdr, sdc] of [[forward, 0], [0, -1], [0, 1]]) {
          const sr = firstTarget.row + sdr;
          const sc = firstTarget.col + sdc;
          if (inBounds(sr, sc) && !board[sr][sc]) {
            dests.push({ row: sr, col: sc });
          }
        }
        return dests;
      }
    }

    case 'dr-strange': {
      if (!firstTarget) {
        const targets: SquareCoord[] = [];
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = actorSquare.row + dr;
            const nc = actorSquare.col + dc;
            if (inBounds(nr, nc) && board[nr][nc]?.side === piece.side) {
              targets.push({ row: nr, col: nc });
            }
          }
        }
        return targets;
      } else {
        const dests: SquareCoord[] = [];
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = actorSquare.row + dr;
            const nc = actorSquare.col + dc;
            if (inBounds(nr, nc) && !board[nr][nc]) {
              dests.push({ row: nr, col: nc });
            }
          }
        }
        return dests;
      }
    }

    case 'thanos':
    case 'infinity-ultron':
    case 'god-emperor-doom':
    case 'knull':
    case 'venom': {
      const isVenom = mechId === 'venom';
      const qRange = isVenom ? 1 : 4;
      const bRange = isVenom ? 2 : 3;
      const pRange = isVenom ? 1 : 2;
      const targets: SquareCoord[] = [];
      switch (piece.type) {
        case 'k': {
          targets.push(actorSquare);
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue;
              const nr = actorSquare.row + dr;
              const nc = actorSquare.col + dc;
              if (inBounds(nr, nc) && board[nr][nc]?.side === piece.side) {
                targets.push({ row: nr, col: nc });
              }
            }
          }
          return targets;
        }
        case 'q': {
          const dirs = [
            [-1, 0], [1, 0], [0, -1], [0, 1],
            [-1, -1], [-1, 1], [1, -1], [1, 1],
          ];
          for (const [dr, dc] of dirs) {
            for (let step = 1; step <= qRange; step++) {
              const nr = actorSquare.row + dr * step;
              const nc = actorSquare.col + dc * step;
              if (!inBounds(nr, nc)) break;
              const p = board[nr][nc];
              if (!p) continue;
              if (isTargetableEnemyNonKing(nr, nc)) {
                targets.push({ row: nr, col: nc });
              }
              break;
            }
          }
          return targets;
        }
        case 'r': {
          return [];
        }
        case 'b': {
          const diagDirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
          for (const [dr, dc] of diagDirs) {
            for (let step = 1; step <= bRange; step++) {
              const nr = actorSquare.row + dr * step;
              const nc = actorSquare.col + dc * step;
              if (!inBounds(nr, nc)) break;
              const p = board[nr][nc];
              if (!p) continue;
              if (isTargetableEnemyNonKing(nr, nc)) {
                targets.push({ row: nr, col: nc });
              }
              break;
            }
          }
          return targets;
        }
        case 'n': {
          const jumps = [
            [-2, -1], [-2, 1], [-1, -2], [-1, 2],
            [1, -2], [1, 2], [2, -1], [2, 1],
          ];
          for (const [dr, dc] of jumps) {
            const nr = actorSquare.row + dr;
            const nc = actorSquare.col + dc;
            if (inBounds(nr, nc) && isTargetableEnemyNonKing(nr, nc)) {
              targets.push({ row: nr, col: nc });
            }
          }
          return targets;
        }
        case 'p': {
          const ignoreShield = mechId === 'infinity-ultron';
          for (let step = 1; step <= pRange; step++) {
            const nr = actorSquare.row + forward * step;
            const nc = actorSquare.col;
            if (!inBounds(nr, nc)) break;
            const p = board[nr][nc];
            if (!p) continue;
            if (p.side === enemy && p.type !== 'k' && (ignoreShield || !isPieceProtected(effects, p.id))) {
              targets.push({ row: nr, col: nc });
            }
            break;
          }
          return targets;
        }
      }
    }

    case 'ultron': {
      const targets: SquareCoord[] = [];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (inBounds(nr, nc) && isTargetableEnemyNonKing(nr, nc)) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'ironman': {
      const targets: SquareCoord[] = [];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        for (let step = 1; step <= 3; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (p.side === enemy && p.type !== 'k') {
            targets.push({ row: nr, col: nc });
          }
          break;
        }
      }
      return targets;
    }

    case 'nightcrawler': {
      const targets: SquareCoord[] = [];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (inBounds(nr, nc) && !board[nr][nc]) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'kate-bishop': {
      const targets: SquareCoord[] = [];
      const dirs = [
        [-1, 0], [1, 0], [0, -1], [0, 1],
        [-1, -1], [-1, 1], [1, -1], [1, 1],
      ];
      for (const [dr, dc] of dirs) {
        for (let step = 1; step <= 3; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (
            p.side === enemy &&
            (p.type === 'p' || p.type === 'n' || p.type === 'b') &&
            !isPieceProtected(effects, p.id)
          ) {
            targets.push({ row: nr, col: nc });
          }
          break;
        }
      }
      return targets;
    }

    case 'america-chavez': {
      const targets: SquareCoord[] = [];
      const dests = [
        [forward * 2, 0],
        [forward * 2, -2],
        [forward * 2, 2],
      ];
      for (const [dr, dc] of dests) {
        const nr = actorSquare.row + dr;
        const nc = actorSquare.col + dc;
        if (inBounds(nr, nc) && !board[nr][nc]) {
          targets.push({ row: nr, col: nc });
        }
      }
      return targets;
    }

    case 'red-guardian': {
      return [];
    }

    case 'ghost': {
      const targets: SquareCoord[] = [];
      const dirs = [[-2, 0], [2, 0], [0, -2], [0, 2]];
      for (const [dr, dc] of dirs) {
        const nr = actorSquare.row + dr;
        const nc = actorSquare.col + dc;
        if (inBounds(nr, nc) && !board[nr][nc]) {
          targets.push({ row: nr, col: nc });
        }
      }
      return targets;
    }

    case 'us-agent':
    case 'black-widow': {
      const targets: SquareCoord[] = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (inBounds(nr, nc) && isTargetableEnemyNonKing(nr, nc)) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'beast': {
      const targets: SquareCoord[] = [];
      const offsets = [
        [-2, -1], [-2, 1], [-1, -2], [-1, 2],
        [1, -2], [1, 2], [2, -1], [2, 1],
      ];
      for (const [dr, dc] of offsets) {
        const nr = actorSquare.row + dr;
        const nc = actorSquare.col + dc;
        if (!inBounds(nr, nc)) continue;
        const p = board[nr][nc];
        if (!p || (p.side === enemy && p.type === 'p' && !isPieceProtected(effects, p.id))) {
          targets.push({ row: nr, col: nc });
        }
      }
      return targets;
    }

    case 'the-ancient-one': {
      const targets: SquareCoord[] = [];
      for (let dr = -3; dr <= 3; dr++) {
        for (let dc = -3; dc <= 3; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (inBounds(nr, nc) && !board[nr][nc]) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'cassandra-nova': {
      const targets: SquareCoord[] = [];
      for (let dr = -3; dr <= 3; dr++) {
        for (let dc = -3; dc <= 3; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === enemy && p.type !== 'k') {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'quicksilver': {
      const targets: SquareCoord[] = [];
      const sprints = [
        [forward * 2, 0],
        [0, -2],
        [0, 2],
      ];
      for (const [dr, dc] of sprints) {
        const nr = actorSquare.row + dr;
        const nc = actorSquare.col + dc;
        const midR = actorSquare.row + Math.sign(dr);
        const midC = actorSquare.col + Math.sign(dc);
        if (inBounds(nr, nc) && !board[midR][midC] && !board[nr][nc]) {
          targets.push({ row: nr, col: nc });
        }
      }
      return targets;
    }

    case 'clint-barton': {
      const targets: SquareCoord[] = [];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        for (let step = 1; step <= 3; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (p.side === enemy && p.type === 'p' && !isPieceProtected(effects, p.id)) {
            targets.push({ row: nr, col: nc });
          }
          break;
        }
      }
      return targets;
    }

    case 'spider-man': {
      const targets: SquareCoord[] = [];
      const dirs = [
        [-1, 0], [1, 0], [0, -1], [0, 1],
        [-1, -1], [-1, 1], [1, -1], [1, 1],
      ];
      for (const [dr, dc] of dirs) {
        for (let step = 2; step <= 3; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (isTargetableEnemyNonKing(nr, nc)) {
            const pull = getPullStep(actorSquare, { row: nr, col: nc });
            if (pull && !board[pull.row][pull.col]) {
              targets.push({ row: nr, col: nc });
            }
          }
          break;
        }
      }
      return targets;
    }

    case 'monica-rambeau': {
      const targets: SquareCoord[] = [];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        for (let step = 2; step <= 3; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (inBounds(nr, nc) && !board[nr][nc]) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'vision': {
      const targets: SquareCoord[] = [];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        const midR = actorSquare.row + dr;
        const midC = actorSquare.col + dc;
        const nr = actorSquare.row + dr * 2;
        const nc = actorSquare.col + dc * 2;
        if (inBounds(nr, nc) && board[midR]?.[midC]) {
          const p = board[nr][nc];
          if (p && p.side === enemy && p.type === 'p' && !isPieceProtected(effects, p.id)) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'wolverine': {
      const targets: SquareCoord[] = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (
            p &&
            p.side === enemy &&
            (p.type === 'p' || p.type === 'n') &&
            !isPieceProtected(effects, p.id)
          ) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'deadpool': {
      const targets: SquareCoord[] = [];
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          if (r === actorSquare.row && c === actorSquare.col) continue;
          const p = board[r][c];
          if (p && p.side === piece.side && p.type === 'p') {
            targets.push({ row: r, col: c });
          }
        }
      }
      return targets;
    }

    case 'hela': {
      const targets: SquareCoord[] = [];
      const diagDirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
      for (const [dr, dc] of diagDirs) {
        for (let step = 1; step <= 3; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (p.side === enemy && p.type === 'p' && !isPieceProtected(effects, p.id)) {
            targets.push({ row: nr, col: nc });
          }
          break;
        }
      }
      return targets;
    }

    // knull & venom handled together with thanos, infinity-ultron, god-emperor-doom above

    case 'chaos-role': {
      const arch = getChaosArchetype(piece.characterId);
      const rangeTier = getChaosCombatRange(piece.characterId);
      const piercesShield =
        arch === 'beam-pierce' ||
        arch === 'apex-predator' ||
        arch === 'force-choke' ||
        arch === 'time-warp' ||
        arch === 'sling-scope';
      const canHitChaos = (r: number, c: number) => {
        const p = board[r][c];
        if (!p || p.side !== enemy || p.type === 'k') return false;
        return piercesShield || !isPieceProtected(effects, p.id);
      };
      // Strictly canonical combat ranges:
      // - melee: 1-square close-quarters bites, claws, fists, scythes, blades
      // - saber: 1-square Lightsaber duels (b/p) + up to 3-square pure Force/Saber Throw (q)
      // - hybrid: mid-range thrown axes/spears/chains/meteors (with 1-square close claws/shield where canon)
      // - ranged: beams, atomic breath, heat vision, Force Lightning & artillery
      const charId = piece.characterId;
      const qRange =
        rangeTier === 'ranged'
          ? 6
          : rangeTier === 'hybrid'
          ? charId === 'chaos-kratos-ragnarok'
            ? 3
            : 4
          : rangeTier === 'saber'
          ? 3
          : 1;
      const bRange =
        rangeTier === 'ranged'
          ? 4
          : rangeTier === 'melee' || rangeTier === 'saber' || charId === 'chaos-odin-gow'
          ? 1
          : charId === 'chaos-kratos-ragnarok'
          ? 2
          : 3;
      const pRange =
        rangeTier === 'ranged'
          ? 3
          : rangeTier === 'melee' ||
            rangeTier === 'saber' ||
            charId === 'chaos-kratos-ragnarok' ||
            charId === 'chaos-sonic'
          ? 1
          : 2;
      const maxBlockers = arch === 'sling-scope' ? 1 : 0;
      const targets: SquareCoord[] = [];
      switch (piece.type) {
        case 'k': {
          targets.push(actorSquare);
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue;
              const nr = actorSquare.row + dr;
              const nc = actorSquare.col + dc;
              if (inBounds(nr, nc) && board[nr][nc]?.side === piece.side) {
                targets.push({ row: nr, col: nc });
              }
            }
          }
          return targets;
        }
        case 'q': {
          const dirs = [
            [-1, 0], [1, 0], [0, -1], [0, 1],
            [-1, -1], [-1, 1], [1, -1], [1, 1],
          ];
          for (const [dr, dc] of dirs) {
            let blockers = 0;
            for (let step = 1; step <= qRange; step++) {
              const nr = actorSquare.row + dr * step;
              const nc = actorSquare.col + dc * step;
              if (!inBounds(nr, nc)) break;
              const p = board[nr][nc];
              if (!p) continue;
              if (canHitChaos(nr, nc)) {
                targets.push({ row: nr, col: nc });
              }
              blockers++;
              if (blockers > maxBlockers) break;
            }
          }
          return targets;
        }
        case 'r': {
          return [];
        }
        case 'b': {
          const diagDirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
          for (const [dr, dc] of diagDirs) {
            let blockers = 0;
            for (let step = 1; step <= bRange; step++) {
              const nr = actorSquare.row + dr * step;
              const nc = actorSquare.col + dc * step;
              if (!inBounds(nr, nc)) break;
              const p = board[nr][nc];
              if (!p) continue;
              if (canHitChaos(nr, nc)) {
                targets.push({ row: nr, col: nc });
              }
              blockers++;
              if (blockers > maxBlockers) break;
            }
          }
          return targets;
        }
        case 'n': {
          const jumps = [
            [-2, -1], [-2, 1], [-1, -2], [-1, 2],
            [1, -2], [1, 2], [2, -1], [2, 1],
          ];
          for (const [dr, dc] of jumps) {
            const nr = actorSquare.row + dr;
            const nc = actorSquare.col + dc;
            if (inBounds(nr, nc) && canHitChaos(nr, nc)) {
              targets.push({ row: nr, col: nc });
            }
          }
          return targets;
        }
        case 'p': {
          for (let step = 1; step <= pRange; step++) {
            const nr = actorSquare.row + forward * step;
            const nc = actorSquare.col;
            if (!inBounds(nr, nc)) break;
            const p = board[nr][nc];
            if (!p) continue;
            if (canHitChaos(nr, nc)) {
              targets.push({ row: nr, col: nc });
            }
            break;
          }
          return targets;
        }
      }
    }

    case 'ark-role': {
      const meta = ARK_META[piece.characterId];
      const arch = meta?.archetype ?? 'apex-jaws';
      const rangeTier = meta?.range ?? 'melee';
      const targets: SquareCoord[] = [];
      const addFriendlyCluster = (maxRadius: number, includeSelf: boolean, excludeKing = false) => {
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const d = Math.max(Math.abs(r - actorSquare.row), Math.abs(c - actorSquare.col));
            if (d > maxRadius) continue;
            if (!includeSelf && d === 0) continue;
            const p = board[r][c];
            if (p && p.side === piece.side && (!excludeKing || p.type !== 'k')) {
              targets.push({ row: r, col: c });
            }
          }
        }
      };

      // ===== 1. PURE HEALERS, PURIFIERS & OASISAUR REVIVER =====
      if (arch === 'healer-sanctuary') {
        switch (piece.type) {
          case 'k':
            addFriendlyCluster(1, true);
            return targets;
          case 'q': {
            if (piece.characterId === 'ark-oasisaur') {
              const lostPool = (
                piece.side === 'white' ? snapshot.capturedByGreen : snapshot.capturedByWhite
              ).filter((p) => p.type !== 'k');
              if (lostPool.length > 0) {
                for (let dr = -2; dr <= 2; dr++) {
                  for (let dc = -2; dc <= 2; dc++) {
                    if (dr === 0 && dc === 0) continue;
                    const nr = actorSquare.row + dr;
                    const nc = actorSquare.col + dc;
                    if (inBounds(nr, nc) && !board[nr][nc]) {
                      targets.push({ row: nr, col: nc });
                    }
                  }
                }
              }
              addFriendlyCluster(5, true);
              return targets;
            }
            addFriendlyCluster(7, true);
            return targets;
          }
          case 'r':
            return [];
          case 'b': {
            addFriendlyCluster(piece.characterId === 'ark-snow-owl' ? 5 : 4, true);
            if (piece.characterId === 'ark-snow-owl') {
              for (let r = 0; r < 8; r++) {
                for (let c = 0; c < 8; c++) {
                  const d = Math.max(Math.abs(r - actorSquare.row), Math.abs(c - actorSquare.col));
                  if (d === 0 || d > 4) continue;
                  if (isTargetableEnemyNonKing(r, c)) {
                    targets.push({ row: r, col: c });
                  }
                }
              }
            }
            return targets;
          }
          case 'n':
            addFriendlyCluster(4, false, true);
            return targets;
          case 'p':
            addFriendlyCluster(1, true);
            return targets;
        }
      }

      // ===== 2. CARRIERS, GLIDERS & SONAR SCOUTS =====
      if (arch === 'carrier-transport') {
        switch (piece.type) {
          case 'k':
            addFriendlyCluster(1, true);
            return targets;
          case 'q': {
            if (!firstTarget) {
              for (let dr = -4; dr <= 4; dr++) {
                for (let dc = -4; dc <= 4; dc++) {
                  if (dr === 0 && dc === 0) continue;
                  const r = actorSquare.row + dr;
                  const c = actorSquare.col + dc;
                  if (!inBounds(r, c)) continue;
                  const p = board[r][c];
                  if (!p || p.side !== piece.side || p.type === 'k') continue;
                  let hasEmpty = false;
                  for (let odr = -2; odr <= 2 && !hasEmpty; odr++) {
                    for (let odc = -2; odc <= 2; odc++) {
                      if (odr === 0 && odc === 0) continue;
                      const nr = r + odr;
                      const nc = c + odc;
                      if (
                        inBounds(nr, nc) &&
                        !board[nr][nc] &&
                        !isForceFieldTile(effects, nr, nc)
                      ) {
                        hasEmpty = true;
                        break;
                      }
                    }
                  }
                  if (hasEmpty) targets.push({ row: r, col: c });
                }
              }
              return targets;
            }
            for (let dr = -2; dr <= 2; dr++) {
              for (let dc = -2; dc <= 2; dc++) {
                if (dr === 0 && dc === 0) continue;
                const nr = firstTarget.row + dr;
                const nc = firstTarget.col + dc;
                if (
                  inBounds(nr, nc) &&
                  !board[nr][nc] &&
                  !isForceFieldTile(effects, nr, nc)
                ) {
                  targets.push({ row: nr, col: nc });
                }
              }
            }
            return targets;
          }
          case 'r':
            return [];
          case 'b':
            addFriendlyCluster(4, false, true);
            return targets;
          case 'n': {
            const jumps = [
              [-2, -1], [-2, 1], [-1, -2], [-1, 2],
              [1, -2], [1, 2], [2, -1], [2, 1],
            ];
            for (const [dr, dc] of jumps) {
              const nr = actorSquare.row + dr;
              const nc = actorSquare.col + dc;
              if (
                inBounds(nr, nc) &&
                !board[nr][nc] &&
                !isForceFieldTile(effects, nr, nc)
              ) {
                targets.push({ row: nr, col: nc });
              }
            }
            return targets;
          }
          case 'p': {
            addFriendlyCluster(1, true);
            const isSonarScout =
              piece.characterId === 'ark-parasaur' || piece.characterId === 'ark-tek-parasaur';
            if (isSonarScout) {
              for (let dr = -2; dr <= 2; dr++) {
                for (let dc = -2; dc <= 2; dc++) {
                  if (dr === 0 && dc === 0) continue;
                  const nr = actorSquare.row + dr;
                  const nc = actorSquare.col + dc;
                  if (inBounds(nr, nc) && isTargetableEnemyNonKing(nr, nc)) {
                    targets.push({ row: nr, col: nc });
                  }
                }
              }
            } else {
              for (let step = 1; step <= 2; step++) {
                const nr = actorSquare.row + forward * step;
                if (!inBounds(nr, actorSquare.col)) break;
                const p = board[nr][actorSquare.col];
                if (!p) continue;
                if (isTargetableEnemyNonKing(nr, actorSquare.col)) {
                  targets.push({ row: nr, col: actorSquare.col });
                }
                break;
              }
            }
            return targets;
          }
        }
      }

      // ===== 3. LIVING FORTRESSES, BARRICADE BUILDERS & 0-DAMAGE SHOVERS =====
      if (arch === 'fortress-bastion') {
        switch (piece.type) {
          case 'k':
            addFriendlyCluster(1, true);
            return targets;
          case 'q': {
            for (let dr = -4; dr <= 4; dr++) {
              for (let dc = -4; dc <= 4; dc++) {
                if (dr === 0 && dc === 0) continue;
                const nr = actorSquare.row + dr;
                const nc = actorSquare.col + dc;
                if (
                  inBounds(nr, nc) &&
                  !board[nr][nc] &&
                  !isForceFieldTile(effects, nr, nc)
                ) {
                  targets.push({ row: nr, col: nc });
                }
              }
            }
            return targets;
          }
          case 'r':
            return [];
          case 'b': {
            for (let dr = -3; dr <= 3; dr++) {
              for (let dc = -3; dc <= 3; dc++) {
                if (dr === 0 && dc === 0) continue;
                const nr = actorSquare.row + dr;
                const nc = actorSquare.col + dc;
                if (
                  inBounds(nr, nc) &&
                  !board[nr][nc] &&
                  !isForceFieldTile(effects, nr, nc)
                ) {
                  targets.push({ row: nr, col: nc });
                }
              }
            }
            return targets;
          }
          case 'n':
            addFriendlyCluster(3, false, true);
            return targets;
          case 'p': {
            for (let step = 1; step <= 2; step++) {
              const nr = actorSquare.row + forward * step;
              if (!inBounds(nr, actorSquare.col)) break;
              const p = board[nr][actorSquare.col];
              if (!p) continue;
              if (isTargetableEnemyNonKing(nr, actorSquare.col)) {
                targets.push({ row: nr, col: actorSquare.col });
              }
              break;
            }
            for (const dc of [-1, 1]) {
              const nr = actorSquare.row + forward;
              const nc = actorSquare.col + dc;
              if (
                inBounds(nr, nc) &&
                !board[nr][nc] &&
                !isForceFieldTile(effects, nr, nc)
              ) {
                targets.push({ row: nr, col: nc });
              }
            }
            return targets;
          }
        }
      }

      // ===== 4. TORPOR, NARCOTIC & PHEROMONE CROWD-CONTROL PACIFIERS =====
      if (arch === 'torpor-control') {
        const canControlEnemy = (r: number, c: number, pierce: boolean) => {
          const p = board[r][c];
          if (!p || p.side !== enemy || p.type === 'k') return false;
          return pierce || !isPieceProtected(effects, p.id);
        };
        switch (piece.type) {
          case 'k':
            addFriendlyCluster(1, true);
            return targets;
          case 'q': {
            for (let dr = -5; dr <= 5; dr++) {
              for (let dc = -5; dc <= 5; dc++) {
                if (dr === 0 && dc === 0) continue;
                const nr = actorSquare.row + dr;
                const nc = actorSquare.col + dc;
                if (inBounds(nr, nc) && canControlEnemy(nr, nc, true)) {
                  targets.push({ row: nr, col: nc });
                }
              }
            }
            return targets;
          }
          case 'r':
            return [];
          case 'b': {
            for (let dr = -4; dr <= 4; dr++) {
              for (let dc = -4; dc <= 4; dc++) {
                if (dr === 0 && dc === 0) continue;
                const nr = actorSquare.row + dr;
                const nc = actorSquare.col + dc;
                if (inBounds(nr, nc) && canControlEnemy(nr, nc, true)) {
                  targets.push({ row: nr, col: nc });
                }
              }
            }
            return targets;
          }
          case 'n': {
            const seen = new Set<string>();
            const jumps = [
              [-2, -1], [-2, 1], [-1, -2], [-1, 2],
              [1, -2], [1, 2], [2, -1], [2, 1],
            ];
            for (const [dr, dc] of jumps) {
              const nr = actorSquare.row + dr;
              const nc = actorSquare.col + dc;
              if (inBounds(nr, nc) && canControlEnemy(nr, nc, false)) {
                seen.add(`${nr},${nc}`);
                targets.push({ row: nr, col: nc });
              }
            }
            for (let dr = -2; dr <= 2; dr++) {
              for (let dc = -2; dc <= 2; dc++) {
                if (dr === 0 && dc === 0) continue;
                const nr = actorSquare.row + dr;
                const nc = actorSquare.col + dc;
                const k = `${nr},${nc}`;
                if (!seen.has(k) && inBounds(nr, nc) && canControlEnemy(nr, nc, false)) {
                  seen.add(k);
                  targets.push({ row: nr, col: nc });
                }
              }
            }
            return targets;
          }
          case 'p': {
            const maxStep = rangeTier === 'ranged' ? 3 : rangeTier === 'hybrid' ? 2 : 1;
            const seen = new Set<string>();
            for (let step = 1; step <= maxStep; step++) {
              const nr = actorSquare.row + forward * step;
              if (!inBounds(nr, actorSquare.col)) break;
              const p = board[nr][actorSquare.col];
              if (!p) continue;
              if (canControlEnemy(nr, actorSquare.col, false)) {
                seen.add(`${nr},${actorSquare.col}`);
                targets.push({ row: nr, col: actorSquare.col });
              }
              break;
            }
            for (const dc of [-1, 1]) {
              const nr = actorSquare.row + forward;
              const nc = actorSquare.col + dc;
              const k = `${nr},${nc}`;
              if (!seen.has(k) && inBounds(nr, nc) && canControlEnemy(nr, nc, false)) {
                targets.push({ row: nr, col: nc });
              }
            }
            return targets;
          }
        }
      }

      // ===== 5. BATTLE / APEX PREDATORS & COMMANDER HYBRIDS =====
      const piercesShield =
        arch === 'dragonfire' ||
        arch === 'lightning-storm' ||
        arch === 'apex-jaws' ||
        arch === 'stealth-pounce' ||
        arch === 'tek-artillery' ||
        arch === 'titan-meteor';
      const canHitArk = (r: number, c: number) => {
        const p = board[r][c];
        if (!p || p.side !== enemy || p.type === 'k') return false;
        return piercesShield || !isPieceProtected(effects, p.id);
      };
      const qRange = rangeTier === 'ranged' ? 6 : rangeTier === 'hybrid' ? 4 : 1;
      const bRange =
        rangeTier === 'ranged'
          ? 4
          : rangeTier === 'melee' || piece.characterId === 'ark-king-titan'
          ? 1
          : 3;
      const pRange = rangeTier === 'ranged' ? 3 : rangeTier === 'hybrid' ? 2 : 1;
      switch (piece.type) {
        case 'k': {
          addFriendlyCluster(1, true);
          return targets;
        }
        case 'q': {
          const dirs = [
            [-1, 0], [1, 0], [0, -1], [0, 1],
            [-1, -1], [-1, 1], [1, -1], [1, 1],
          ];
          for (const [dr, dc] of dirs) {
            for (let step = 1; step <= qRange; step++) {
              const nr = actorSquare.row + dr * step;
              const nc = actorSquare.col + dc * step;
              if (!inBounds(nr, nc)) break;
              const p = board[nr][nc];
              if (!p) continue;
              if (canHitArk(nr, nc)) {
                targets.push({ row: nr, col: nc });
              }
              break;
            }
          }
          return targets;
        }
        case 'r':
          return [];
        case 'b': {
          const diagDirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
          for (const [dr, dc] of diagDirs) {
            for (let step = 1; step <= bRange; step++) {
              const nr = actorSquare.row + dr * step;
              const nc = actorSquare.col + dc * step;
              if (!inBounds(nr, nc)) break;
              const p = board[nr][nc];
              if (!p) continue;
              if (canHitArk(nr, nc)) {
                targets.push({ row: nr, col: nc });
              }
              break;
            }
          }
          return targets;
        }
        case 'n': {
          const jumps = [
            [-2, -1], [-2, 1], [-1, -2], [-1, 2],
            [1, -2], [1, 2], [2, -1], [2, 1],
          ];
          for (const [dr, dc] of jumps) {
            const nr = actorSquare.row + dr;
            const nc = actorSquare.col + dc;
            if (inBounds(nr, nc) && canHitArk(nr, nc)) {
              targets.push({ row: nr, col: nc });
            }
          }
          return targets;
        }
        case 'p': {
          for (let step = 1; step <= pRange; step++) {
            const nr = actorSquare.row + forward * step;
            const nc = actorSquare.col;
            if (!inBounds(nr, nc)) break;
            const p = board[nr][nc];
            if (!p) continue;
            if (canHitArk(nr, nc)) {
              targets.push({ row: nr, col: nc });
            }
            break;
          }
          return targets;
        }
      }
    }

    case 'loki-normal': {
      const targets: SquareCoord[] = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (!p || p.type === 'k') continue;
          if (p.side === piece.side || !isPieceProtected(effects, p.id)) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'jean-grey': {
      if (!firstTarget) {
        const targets: SquareCoord[] = [];
        for (let dr = -3; dr <= 3; dr++) {
          for (let dc = -3; dc <= 3; dc++) {
            if (dr === 0 && dc === 0) continue;
            const r = actorSquare.row + dr;
            const c = actorSquare.col + dc;
            if (!inBounds(r, c)) continue;
            const p = board[r][c];
            if (!p || p.side !== piece.side || p.type === 'k') continue;
            let hasEmpty = false;
            for (let odr = -2; odr <= 2 && !hasEmpty; odr++) {
              for (let odc = -2; odc <= 2; odc++) {
                if (odr === 0 && odc === 0) continue;
                const nr = r + odr;
                const nc = c + odc;
                if (inBounds(nr, nc) && !board[nr][nc]) {
                  hasEmpty = true;
                  break;
                }
              }
            }
            if (hasEmpty) targets.push({ row: r, col: c });
          }
        }
        return targets;
      } else {
        const dests: SquareCoord[] = [];
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = firstTarget.row + dr;
            const nc = firstTarget.col + dc;
            if (inBounds(nr, nc) && !board[nr][nc]) {
              dests.push({ row: nr, col: nc });
            }
          }
        }
        return dests;
      }
    }

    // ===== DISTINCT ANIME WAR CHESS TARGETS =====
    case 'anime-kamehameha': {
      const targets: SquareCoord[] = [];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        for (let step = 1; step <= 4; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (
            p.side === enemy &&
            (p.type === 'p' || p.type === 'n' || p.type === 'b') &&
            !isPieceProtected(effects, p.id)
          ) {
            targets.push({ row: nr, col: nc });
          }
          break;
        }
      }
      return targets;
    }

    case 'anime-final-flash': {
      const targets: SquareCoord[] = [];
      const dirs = [
        [forward, 0],
        [forward, -1],
        [forward, 1],
      ];
      for (const [dr, dc] of dirs) {
        for (let step = 1; step <= 3; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (p.side === enemy && (p.type === 'p' || p.type === 'n') && !isPieceProtected(effects, p.id)) {
            targets.push({ row: nr, col: nc });
          }
          break;
        }
      }
      return targets;
    }

    case 'anime-makankosappo': {
      const targets: SquareCoord[] = [];
      let blockers = 0;
      for (let step = 1; step <= 4; step++) {
        const nr = actorSquare.row + forward * step;
        const nc = actorSquare.col;
        if (!inBounds(nr, nc)) break;
        const p = board[nr][nc];
        if (!p) continue;
        if (p.side === enemy && (p.type === 'p' || p.type === 'n') && !isPieceProtected(effects, p.id)) {
          targets.push({ row: nr, col: nc });
        }
        blockers++;
        if (blockers >= 2) break;
      }
      return targets;
    }

    case 'anime-piccolo-grab': {
      const targets: SquareCoord[] = [];
      const dirs = [
        [-1, 0], [1, 0], [0, -1], [0, 1],
        [-1, -1], [-1, 1], [1, -1], [1, 1],
      ];
      for (const [dr, dc] of dirs) {
        for (let step = 2; step <= 3; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (isTargetableEnemyNonKing(nr, nc)) {
            const pull = getPullStep(actorSquare, { row: nr, col: nc });
            if (pull && !board[pull.row][pull.col]) {
              targets.push({ row: nr, col: nc });
            }
          }
          break;
        }
      }
      return targets;
    }

    case 'anime-kienzan': {
      const targets: SquareCoord[] = [];
      for (const dc of [-1, 1]) {
        const nr = actorSquare.row + forward * 2;
        const nc = actorSquare.col + dc * 2;
        if (inBounds(nr, nc)) {
          const p = board[nr][nc];
          if (p && p.side === enemy && (p.type === 'p' || p.type === 'n') && !isPieceProtected(effects, p.id)) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'anime-blitz-18': {
      const targets: SquareCoord[] = [];
      const dirs = [
        [forward, -1],
        [forward, 1],
        [forward, 0],
        [0, -1],
        [0, 1],
      ];
      for (const [dr, dc] of dirs) {
        const nr = actorSquare.row + dr;
        const nc = actorSquare.col + dc;
        if (inBounds(nr, nc) && !board[nr][nc]) {
          targets.push({ row: nr, col: nc });
        }
      }
      return targets;
    }

    case 'anime-rasenshuriken': {
      const targets: SquareCoord[] = [];
      const dirs = [
        [-1, 0], [1, 0], [0, -1], [0, 1],
        [-1, -1], [-1, 1], [1, -1], [1, 1],
      ];
      for (const [dr, dc] of dirs) {
        for (let step = 1; step <= 3; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (isTargetableEnemyNonKing(nr, nc)) {
            targets.push({ row: nr, col: nc });
          }
          break;
        }
      }
      return targets;
    }

    case 'anime-amenotejikara': {
      const targets: SquareCoord[] = [];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (!p || p.type === 'k') continue;
          if (p.side === piece.side || !isPieceProtected(effects, p.id)) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'anime-tsukuyomi': {
      const targets: SquareCoord[] = [];
      for (let dr = -3; dr <= 3; dr++) {
        for (let dc = -3; dc <= 3; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (inBounds(nr, nc) && isTargetableEnemyNonKing(nr, nc)) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'anime-kamui': {
      if (!firstTarget) {
        const targets: SquareCoord[] = [];
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = actorSquare.row + dr;
            const nc = actorSquare.col + dc;
            const p = inBounds(nr, nc) ? board[nr][nc] : null;
            if (!p || p.side !== piece.side) continue;
            let hasDest = false;
            for (let odr = -2; odr <= 2 && !hasDest; odr++) {
              for (let odc = -2; odc <= 2; odc++) {
                if (odr === 0 && odc === 0) continue;
                const sr = nr + odr;
                const sc = nc + odc;
                if (inBounds(sr, sc) && !board[sr][sc]) {
                  hasDest = true;
                  break;
                }
              }
            }
            if (hasDest) targets.push({ row: nr, col: nc });
          }
        }
        return targets;
      } else {
        const dests: SquareCoord[] = [];
        for (let odr = -2; odr <= 2; odr++) {
          for (let odc = -2; odc <= 2; odc++) {
            if (odr === 0 && odc === 0) continue;
            const sr = firstTarget.row + odr;
            const sc = firstTarget.col + odc;
            if (inBounds(sr, sc) && !board[sr][sc]) {
              dests.push({ row: sr, col: sc });
            }
          }
        }
        return dests;
      }
    }

    case 'anime-susanoo': {
      const targets: SquareCoord[] = [];
      const dirs = [
        [-1, 0], [1, 0], [0, -1], [0, 1],
        [-1, -1], [-1, 1], [1, -1], [1, 1],
      ];
      for (const [dr, dc] of dirs) {
        for (let step = 1; step <= 3; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (
            p.side === enemy &&
            (p.type === 'p' || p.type === 'n' || p.type === 'b') &&
            !isPieceProtected(effects, p.id)
          ) {
            targets.push({ row: nr, col: nc });
          }
          break;
        }
      }
      return targets;
    }

    case 'anime-shrine-cleave': {
      const targets: SquareCoord[] = [];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (
            p &&
            p.side === enemy &&
            (p.type === 'p' || p.type === 'n' || p.type === 'b') &&
            !isPieceProtected(effects, p.id)
          ) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'anime-wood-style': {
      const targets: SquareCoord[] = [];
      for (let dr = -3; dr <= 3; dr++) {
        for (let dc = -3; dc <= 3; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (inBounds(nr, nc) && !board[nr][nc]) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'anime-judgment-chain':
    case 'anime-kyoka': {
      const targets: SquareCoord[] = [];
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = board[r][c];
          if (p && p.side === enemy && p.type !== 'k') {
            targets.push({ row: r, col: c });
          }
        }
      }
      return targets;
    }

    case 'anime-almighty': {
      if (!firstTarget) {
        const hasOpenNearYhwach = (() => {
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              if (dr === 0 && dc === 0) continue;
              const nr = actorSquare.row + dr;
              const nc = actorSquare.col + dc;
              if (inBounds(nr, nc) && !board[nr][nc]) return true;
            }
          }
          return false;
        })();
        if (!hasOpenNearYhwach) return [];
        const targets: SquareCoord[] = [];
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            if (r === actorSquare.row && c === actorSquare.col) continue;
            const p = board[r][c];
            if (p && p.side === piece.side && p.type !== 'k') {
              targets.push({ row: r, col: c });
            }
          }
        }
        return targets;
      } else {
        const dests: SquareCoord[] = [];
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = actorSquare.row + dr;
            const nc = actorSquare.col + dc;
            if (inBounds(nr, nc) && !board[nr][nc]) {
              dests.push({ row: nr, col: nc });
            }
          }
        }
        return dests;
      }
    }

    case 'anime-dawn-rocket': {
      const targets: SquareCoord[] = [];
      const offsets = [
        [-3, -1], [-3, 1], [3, -1], [3, 1],
        [-1, -3], [-1, 3], [1, -3], [1, 3],
      ];
      for (const [dr, dc] of offsets) {
        const nr = actorSquare.row + dr;
        const nc = actorSquare.col + dc;
        if (!inBounds(nr, nc)) continue;
        const p = board[nr][nc];
        if (!p || (p.side === enemy && (p.type === 'p' || p.type === 'n' || p.type === 'b') && !isPieceProtected(effects, p.id))) {
          targets.push({ row: nr, col: nc });
        }
      }
      return targets;
    }

    case 'anime-santoryu': {
      const targets: SquareCoord[] = [];
      const dirs = [
        [-1, 0], [1, 0], [0, -1], [0, 1],
        [-1, -1], [-1, 1], [1, -1], [1, 1],
      ];
      for (const [dr, dc] of dirs) {
        for (let step = 1; step <= 2; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const occ = board[nr][nc];
          if (!occ) {
            targets.push({ row: nr, col: nc });
          } else {
            if (
              occ.side === enemy &&
              (occ.type === 'p' || occ.type === 'n' || occ.type === 'b') &&
              !isPieceProtected(effects, occ.id)
            ) {
              targets.push({ row: nr, col: nc });
            }
            break;
          }
        }
      }
      return targets;
    }

    case 'anime-sky-walk': {
      const targets: SquareCoord[] = [];
      const dirs = [
        [-1, 0], [1, 0], [0, -1], [0, 1],
        [forward, -1], [forward, 1],
      ];
      for (const [dr, dc] of dirs) {
        const maxStep = dr !== 0 && dc !== 0 ? 2 : 3;
        let blockers = 0;
        for (let step = 1; step <= maxStep; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          if (board[nr][nc]) {
            blockers++;
            if (blockers > 1) break;
          } else if (blockers === 1) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'anime-hollow-purple': {
      const targets: SquareCoord[] = [];
      const diagDirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
      for (const [dr, dc] of diagDirs) {
        let blockers = 0;
        for (let step = 1; step <= 4; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (
            p.side === enemy &&
            (p.type === 'p' || p.type === 'n' || p.type === 'b') &&
            !isPieceProtected(effects, p.id)
          ) {
            targets.push({ row: nr, col: nc });
          }
          blockers++;
          if (blockers >= 2) break;
        }
      }
      return targets;
    }

    case 'anime-godspeed': {
      const targets: SquareCoord[] = [];
      const dirs = [
        [-1, 0], [1, 0], [0, -1], [0, 1],
        [-1, -1], [-1, 1], [1, -1], [1, 1],
      ];
      for (const [dr, dc] of dirs) {
        for (let step = 1; step <= 2; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          if (board[nr][nc]) break;
          targets.push({ row: nr, col: nc });
        }
      }
      return targets;
    }

    case 'anime-serious-punch': {
      const targets: SquareCoord[] = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (!p || p.side !== enemy || p.type === 'k' || isPieceProtected(effects, p.id)) {
            continue;
          }
          if (p.type === 'p' || p.type === 'n' || p.type === 'b') {
            targets.push({ row: nr, col: nc });
          } else {
            const dest = getPushDest(actorSquare, { row: nr, col: nc });
            if (dest && !board[dest.row][dest.col]) {
              targets.push({ row: nr, col: nc });
            }
          }
        }
      }
      return targets;
    }

    case 'anime-getsuga': {
      const targets: SquareCoord[] = [];
      const rays: Array<[number, number, number]> = [
        [forward, 0, 3],
        [forward, -1, 2],
        [forward, 1, 2],
      ];
      for (const [dr, dc, maxStep] of rays) {
        for (let step = 1; step <= maxStep; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (
            p.side === enemy &&
            (p.type === 'p' || p.type === 'n') &&
            !isPieceProtected(effects, p.id)
          ) {
            targets.push({ row: nr, col: nc });
          }
          break;
        }
      }
      return targets;
    }

    case 'anime-rika-domain': {
      const targets: SquareCoord[] = [actorSquare];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (inBounds(nr, nc) && board[nr][nc]?.side === piece.side) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'anime-zoltraak': {
      const targets: SquareCoord[] = [];
      const dirs = [
        [forward, 0],
        [forward, -1],
        [forward, 1],
      ];
      for (const [dr, dc] of dirs) {
        for (let step = 1; step <= 4; step++) {
          const nr = actorSquare.row + dr * step;
          const nc = actorSquare.col + dc * step;
          if (!inBounds(nr, nc)) break;
          const p = board[nr][nc];
          if (!p) continue;
          if (p.side === enemy && (p.type === 'p' || p.type === 'n') && !isPieceProtected(effects, p.id)) {
            targets.push({ row: nr, col: nc });
          }
          break;
        }
      }
      return targets;
    }

    case 'anime-star-platinum': {
      // Canonically a 2-meter close-range power stand: strikes any adjacent foe (8 directions)
      const targets: SquareCoord[] = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === enemy && p.type !== 'k') {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'anime-za-warudo': {
      const targets: SquareCoord[] = [];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (inBounds(nr, nc) && isTargetableEnemyNonKing(nr, nc)) {
            targets.push({ row: nr, col: nc });
          }
        }
      }
      return targets;
    }

    case 'anime-shadow-exchange': {
      const targets: SquareCoord[] = [];
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          if (r === actorSquare.row && c === actorSquare.col) continue;
          const p = board[r][c];
          if (p && p.side === piece.side && (p.type === 'p' || p.type === 'n' || p.type === 'b')) {
            targets.push({ row: r, col: c });
          }
        }
      }
      return targets;
    }

    default:
      return [];
  }
}

export function getAbilityAvailability(
  snapshot: GameSnapshot,
  actorSquare: SquareCoord
): { canUse: boolean; reason: string | null; ability: AbilityDef | null } {
  const piece = snapshot.board[actorSquare.row][actorSquare.col];
  if (!piece) return { canUse: false, reason: 'No piece selected', ability: null };
  const ability = getEffectiveAbilityDef(snapshot.board, piece);
  if (!ability) return { canUse: false, reason: 'No ability', ability: null };

  if (snapshot.outcome) return { canUse: false, reason: 'Match ended', ability };
  if (piece.side !== snapshot.turn) return { canUse: false, reason: 'Wait for your turn', ability };

  if (isPieceFrozen(snapshot.effects, piece.id)) {
    return { canUse: false, reason: 'Stunned this turn', ability };
  }
  if (isPieceLocked(snapshot.effects, piece.id)) {
    return { canUse: false, reason: 'Locked by Sentinel', ability };
  }

  const charge = snapshot.charges[piece.side];
  if (charge < ABILITY_CHARGE_COST) {
    return {
      canUse: false,
      reason: `Need ${ABILITY_CHARGE_COST - charge} more Charge (${charge}/${ABILITY_CHARGE_COST})`,
      ability,
    };
  }

  const inCheckNow = isInCheck(snapshot.board, piece.side, snapshot.effects);

  // Instant checks
  if (ability.kind === 'instant') {
    const mechId = resolveMechanicId(piece.characterId);
    if (mechId === 'sentry' || mechId === 'storm' || mechId === 'anime-shinra-tensei') {
      const radius = mechId === 'storm' ? 2 : 1;
      let canPushAny = false;
      for (let dr = -radius; dr <= radius; dr++) {
        for (let dc = -radius; dc <= radius; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = snapshot.board[nr][nc];
          if (p && p.side !== piece.side && p.type !== 'k' && !isPieceProtected(snapshot.effects, p.id)) {
            const dest = getPushDest(actorSquare, { row: nr, col: nc });
            if (dest && !snapshot.board[dest.row][dest.col]) {
              canPushAny = true;
            }
          }
        }
      }
      if (!canPushAny) {
        return {
          canUse: false,
          reason: mechId === 'storm' ? 'No enemy within 2 tiles to push' : 'No adjacent enemy to push',
          ability,
        };
      }
    } else if (mechId === 'cyclops') {
      if (!getCyclopsVictim(snapshot.board, actorSquare, piece.side, snapshot.effects)) {
        return { canUse: false, reason: 'No enemy pawn in front (3 tiles)', ability };
      }
    } else if (mechId === 'ant-man') {
      if (!getAntManLand(snapshot.board, actorSquare, piece.side)) {
        return { canUse: false, reason: 'Need blocker + open square ahead', ability };
      }
    }

    if (inCheckNow) {
      const sim = executeAbility(snapshot, {
        actorSquare,
        actorPiece: piece,
        ability,
      });
      if (isInCheck(sim.board, piece.side, sim.effects)) {
        return { canUse: false, reason: 'Escape check first', ability };
      }
    }
    return { canUse: true, reason: null, ability };
  }

  const rawTargets = getAbilityTargetSquares(snapshot, actorSquare);
  if (rawTargets.length === 0) {
    return { canUse: false, reason: 'No valid target', ability };
  }

  // Ensure at least one target leaves our King out of check (handles pinned swaps/airlifts too!)
  const hasLegalTarget = rawTargets.some((t) => {
    if (ability.kind === 'two-step') {
      const dests = getAbilityTargetSquares(snapshot, actorSquare, t);
      return dests.some((d) => {
        const sim = executeAbility(snapshot, {
          actorSquare,
          actorPiece: piece,
          ability,
          targetSquare: t,
          destinationSquare: d,
        });
        return !isInCheck(sim.board, piece.side, sim.effects);
      });
    }
    const sim = executeAbility(snapshot, {
      actorSquare,
      actorPiece: piece,
      ability,
      targetSquare: t,
    });
    return !isInCheck(sim.board, piece.side, sim.effects);
  });
  if (!hasLegalTarget) {
    return {
      canUse: false,
      reason: inCheckNow ? 'Escape check first' : 'No valid target',
      ability,
    };
  }

  return { canUse: true, reason: null, ability };
}

export function executeAbility(snapshot: GameSnapshot, action: AbilityAction): GameSnapshot {
  const { actorSquare, actorPiece, ability, targetSquare, destinationSquare } = action;
  const board = cloneBoard(snapshot.board);
  const side = actorPiece.side;
  const nextTurn = oppositeSide(side);
  const enemy = nextTurn;

  let capturedByWhite = [...snapshot.capturedByWhite];
  let capturedByGreen = [...snapshot.capturedByGreen];
  let capturedCharId: string | undefined;
  let abilityKillCount = 0;
  let abilityEndsTurn = false;
  let lastFrom = actorSquare;
  let lastTo = targetSquare ?? actorSquare;
  let detail = '';

  // Start with pruned effects for the opponent's upcoming turn
  const nextEffects: BoardEffects = {
    pieceEffects: [...snapshot.effects.pieceEffects],
    forceFields: [...snapshot.effects.forceFields],
    heatRings: [...snapshot.effects.heatRings],
  };

  const recordCapture = (victim: Piece) => {
    capturedCharId = victim.characterId;
    abilityKillCount += 1;
    if (side === 'white') capturedByWhite.push(victim);
    else capturedByGreen.push(victim);
  };

  const mechId = resolveMechanicId(actorPiece.characterId);
  switch (mechId) {
    case 'captain-america':
    case 'wong': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          if (mechId === 'wong') {
            nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
              (e) => !(e.pieceId === target.id && e.kind === 'freeze')
            );
          }
          nextEffects.pieceEffects.push({
            pieceId: target.id,
            kind: 'shield',
            expiresOnSide: side,
          });
          detail = `Shielded ${getCharacter(target.characterId).shortName}`;
        }
      }
      break;
    }

    case 'the-thing': {
      nextEffects.pieceEffects.push({
        pieceId: actorPiece.id,
        kind: 'bulwark',
        expiresOnSide: side,
      });
      detail = 'Immune to capture for 1 turn';
      break;
    }

    case 'bucky-barnes': {
      nextEffects.pieceEffects.push({
        pieceId: actorPiece.id,
        kind: 'counter',
        expiresOnSide: side,
      });
      detail = 'Armed counter stance';
      break;
    }

    case 'human-torch': {
      nextEffects.heatRings.push({
        centerRow: actorSquare.row,
        centerCol: actorSquare.col,
        owner: side,
        expiresOnSide: side,
      });
      detail = 'Blazing heat ring active';
      break;
    }

    case 'sentry': {
      let pushedCount = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === enemy && p.type !== 'k' && !isPieceProtected(snapshot.effects, p.id)) {
            const dest = getPushDest(actorSquare, { row: nr, col: nc });
            if (dest && !board[dest.row][dest.col]) {
              board[dest.row][dest.col] = maybeAutoPromote({ ...p, hasMoved: true }, dest.row);
              board[nr][nc] = null;
              pushedCount++;
            }
          }
        }
      }
      detail = pushedCount === 1 ? 'Pushed 1 enemy back' : `Pushed ${pushedCount} enemies back`;
      break;
    }

    case 'thor': {
      if (targetSquare) {
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) {
          recordCapture(victim);
          board[targetSquare.row][targetSquare.col] = null;
          detail = `Struck ${getCharacter(victim.characterId).shortName}`;
        }
      }
      break;
    }

    case 'professor-x':
    case 'yelena':
    case 'witch-emerald': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          nextEffects.pieceEffects.push({
            pieceId: target.id,
            kind: 'freeze',
            expiresOnSide: side,
          });
          detail = `Bound ${getCharacter(target.characterId).shortName}`;
        }
      }
      break;
    }

    case 'sentinel': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          nextEffects.pieceEffects.push({
            pieceId: target.id,
            kind: 'lock',
            expiresOnSide: side,
          });
          detail = `Locked ${getCharacter(target.characterId).shortName}`;
        }
      }
      break;
    }

    case 'magneto': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        const pull = getPullStep(actorSquare, targetSquare);
        if (target && pull && !board[pull.row][pull.col]) {
          board[pull.row][pull.col] = maybeAutoPromote({ ...target, hasMoved: true }, pull.row);
          board[targetSquare.row][targetSquare.col] = null;
          lastFrom = targetSquare;
          lastTo = pull;
          detail = `Pulled ${getCharacter(target.characterId).shortName}`;
        }
      }
      break;
    }

    case 'reed-richards':
    case 'mystique':
    case 'gambit':
    case 'sam-wilson':
    case 'clea':
    case 'captain-marvel': {
      if (targetSquare) {
        const moving = board[actorSquare.row][actorSquare.col];
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) recordCapture(victim);
        if (moving) {
          board[targetSquare.row][targetSquare.col] = maybeAutoPromote(
            { ...moving, hasMoved: true },
            targetSquare.row
          );
          board[actorSquare.row][actorSquare.col] = null;
          detail = victim
            ? `Captured ${getCharacter(victim.characterId).shortName}`
            : `Moved to ${toAlgebraic(targetSquare)}`;
        }
      }
      break;
    }

    case 'sue-storm': {
      if (targetSquare) {
        nextEffects.forceFields.push({
          row: targetSquare.row,
          col: targetSquare.col,
          owner: side,
          expiresOnSide: side,
        });
        detail = `Barrier on ${toAlgebraic(targetSquare)}`;
      }
      break;
    }

    case 'cyclops': {
      const vicSq = getCyclopsVictim(board, actorSquare, side, nextEffects);
      if (vicSq) {
        const victim = board[vicSq.row][vicSq.col];
        if (victim) {
          recordCapture(victim);
          board[vicSq.row][vicSq.col] = null;
          lastTo = vicSq;
          detail = `Blasted ${getCharacter(victim.characterId).shortName}`;
        }
      }
      break;
    }

    case 'ant-man': {
      const land = getAntManLand(board, actorSquare, side);
      const moving = board[actorSquare.row][actorSquare.col];
      if (land && moving) {
        board[land.row][land.col] = maybeAutoPromote({ ...moving, hasMoved: true }, land.row);
        board[actorSquare.row][actorSquare.col] = null;
        lastTo = land;
        detail = `Slipped to ${toAlgebraic(land)}`;
      }
      break;
    }

    case 'shang-chi':
    case 'ironman': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
            (e) => !(e.pieceId === target.id && (e.kind === 'shield' || e.kind === 'bulwark'))
          );
          const dest = getPushDest(actorSquare, targetSquare);
          if (dest && !board[dest.row][dest.col]) {
            board[dest.row][dest.col] = maybeAutoPromote({ ...target, hasMoved: true }, dest.row);
            board[targetSquare.row][targetSquare.col] = null;
            lastFrom = targetSquare;
            lastTo = dest;
            detail = `Shattered shield & blasted ${getCharacter(target.characterId).shortName} back`;
          } else {
            nextEffects.pieceEffects.push({
              pieceId: target.id,
              kind: 'freeze',
              expiresOnSide: side,
            });
            detail = `Shattered shield & stunned ${getCharacter(target.characterId).shortName}`;
          }
        }
      }
      break;
    }

    case 'hulk': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          const dr = Math.sign(targetSquare.row - actorSquare.row);
          const dc = Math.sign(targetSquare.col - actorSquare.col);
          const r1 = targetSquare.row + dr;
          const c1 = targetSquare.col + dc;
          const r2 = targetSquare.row + dr * 2;
          const c2 = targetSquare.col + dc * 2;
          let dest: SquareCoord | null = null;
          if (inBounds(r1, c1) && !board[r1][c1]) {
            dest =
              inBounds(r2, c2) && !board[r2][c2]
                ? { row: r2, col: c2 }
                : { row: r1, col: c1 };
          }
          if (dest) {
            board[dest.row][dest.col] = maybeAutoPromote({ ...target, hasMoved: true }, dest.row);
            board[targetSquare.row][targetSquare.col] = null;
            lastFrom = targetSquare;
            lastTo = dest;
            detail = `Smashed ${getCharacter(target.characterId).shortName} to ${toAlgebraic(dest)}`;
          }
        }
      }
      break;
    }

    case 'dr-doom': {
      if (targetSquare) {
        const a = board[actorSquare.row][actorSquare.col];
        const b = board[targetSquare.row][targetSquare.col];
        if (a && b) {
          if (b.side === a.side) {
            // Primary ability: Coven Decoy swap with surviving Haazareth Witch
            board[actorSquare.row][actorSquare.col] = maybeAutoPromote(
              { ...b, hasMoved: true },
              actorSquare.row
            );
            board[targetSquare.row][targetSquare.col] = maybeAutoPromote(
              { ...a, hasMoved: true },
              targetSquare.row
            );
            detail = `Swapped with ${getCharacter(b.characterId).shortName}`;
          } else {
            // Backup ability: Latverian Doomblast vaporizes enemy non-King within 2 squares
            recordCapture(b);
            board[targetSquare.row][targetSquare.col] = null;
            lastTo = targetSquare;
            detail = `Doomblasted ${getCharacter(b.characterId).shortName}`;
          }
        }
      }
      break;
    }

    case 'scarlet-witch':
    case 'witch-heliodor':
    case 'deadpool':
    case 'loki-normal':
    case 'anime-amenotejikara':
    case 'anime-shadow-exchange': {
      if (targetSquare) {
        const a = board[actorSquare.row][actorSquare.col];
        const b = board[targetSquare.row][targetSquare.col];
        if (a && b) {
          board[actorSquare.row][actorSquare.col] = maybeAutoPromote(
            { ...b, hasMoved: true },
            actorSquare.row
          );
          board[targetSquare.row][targetSquare.col] = maybeAutoPromote(
            { ...a, hasMoved: true },
            targetSquare.row
          );
          detail = `Swapped with ${getCharacter(b.characterId).shortName}`;
        }
      }
      break;
    }

    case 'alioth':
    case 'clint-barton':
    case 'hela':
    case 'wolverine': {
      if (targetSquare) {
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) {
          recordCapture(victim);
          board[targetSquare.row][targetSquare.col] = null;
          lastTo = targetSquare;
          detail = `Eliminated ${getCharacter(victim.characterId).shortName}`;
        }
      }
      break;
    }

    case 'thanos':
    case 'infinity-ultron':
    case 'god-emperor-doom':
    case 'knull':
    case 'venom': {
      const label =
        mechId === 'knull'
          ? 'Void'
          : mechId === 'venom'
          ? 'Symbiote'
          : mechId === 'thanos'
          ? 'Infinity Stone'
          : mechId === 'infinity-ultron'
          ? 'Six-Stone'
          : 'Battleworld';
      if (actorPiece.type === 'r') {
        nextEffects.pieceEffects.push({
          pieceId: actorPiece.id,
          kind: 'bulwark',
          expiresOnSide: side,
        });
        detail = `${label} bastion active (1 turn immune)`;
      } else if (actorPiece.type === 'k') {
        const protectedNames: string[] = [];
        const baseTargets = [actorSquare];
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = actorSquare.row + dr;
            const nc = actorSquare.col + dc;
            if (inBounds(nr, nc) && board[nr][nc]?.side === side) {
              baseTargets.push({ row: nr, col: nc });
            }
          }
        }
        for (const sq of baseTargets) {
          const ally = board[sq.row][sq.col];
          if (ally) {
            nextEffects.pieceEffects.push({
              pieceId: ally.id,
              kind: 'shield',
              expiresOnSide: side,
            });
            protectedNames.push(getCharacter(ally.characterId).shortName);
          }
        }
        detail = `${label} ward shielded ${protectedNames.slice(0, 3).join(', ')}`;
      } else if (actorPiece.type === 'p' && targetSquare) {
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) {
          if (mechId === 'infinity-ultron') {
            nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
              (e) => !(e.pieceId === victim.id && (e.kind === 'shield' || e.kind === 'bulwark'))
            );
          }
          if (mechId === 'thanos') {
            nextEffects.pieceEffects.push({
              pieceId: victim.id,
              kind: 'freeze',
              expiresOnSide: side,
            });
          }
          const pushDir = side === 'white' ? -1 : 1;
          let dest: SquareCoord | null = null;
          for (let s = 2; s >= 1; s--) {
            const pr = targetSquare.row + pushDir * s;
            if (inBounds(pr, targetSquare.col) && !board[pr][targetSquare.col]) {
              dest = { row: pr, col: targetSquare.col };
              break;
            }
          }
          if (dest) {
            board[dest.row][dest.col] = maybeAutoPromote({ ...victim, hasMoved: true }, dest.row);
            board[targetSquare.row][targetSquare.col] = null;
            lastFrom = targetSquare;
            lastTo = dest;
            detail = `${label} wave drove ${getCharacter(victim.characterId).shortName} back`;
          } else {
            if (mechId !== 'thanos') {
              nextEffects.pieceEffects.push({
                pieceId: victim.id,
                kind: 'freeze',
                expiresOnSide: side,
              });
            }
            detail = `${label} pulse froze ${getCharacter(victim.characterId).shortName}`;
          }
        }
      } else if (targetSquare) {
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) {
          recordCapture(victim);
          board[targetSquare.row][targetSquare.col] = null;
          lastTo = targetSquare;
          detail = `${label} eliminated ${getCharacter(victim.characterId).shortName}`;
        }
      }
      break;
    }

    case 'chaos-role': {
      const charId = actorPiece.characterId;
      const arch = getChaosArchetype(charId);
      const label = getCharacter(charId).shortName;
      const enemySide = oppositeSide(side);
      const applyEffect = (pieceId: string, kind: PieceEffectKind) => {
        nextEffects.pieceEffects.push({
          pieceId,
          kind,
          expiresOnSide: side,
        });
      };
      const pushOutwardFrom = (center: SquareCoord, maxRadius = 1): number => {
        let pushed = 0;
        for (let dr = -maxRadius; dr <= maxRadius; dr++) {
          for (let dc = -maxRadius; dc <= maxRadius; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = center.row + dr;
            const nc = center.col + dc;
            if (!inBounds(nr, nc)) continue;
            const adj = board[nr][nc];
            if (!adj || adj.side !== enemySide || adj.type === 'k') continue;
            const pr = nr + Math.sign(dr);
            const pc = nc + Math.sign(dc);
            if (inBounds(pr, pc) && !board[pr][pc]) {
              board[pr][pc] = maybeAutoPromote({ ...adj, hasMoved: true }, pr);
              board[nr][nc] = null;
              pushed++;
            } else {
              applyEffect(adj.id, 'freeze');
            }
          }
        }
        return pushed;
      };
      const affectAdjacentEnemies = (
        center: SquareCoord,
        kind: PieceEffectKind,
        radius = 1,
        limit = 8
      ): number => {
        let count = 0;
        for (let dr = -radius; dr <= radius && count < limit; dr++) {
          for (let dc = -radius; dc <= radius && count < limit; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = center.row + dr;
            const nc = center.col + dc;
            if (!inBounds(nr, nc)) continue;
            const adj = board[nr][nc];
            if (adj && adj.side === enemySide && adj.type !== 'k') {
              applyEffect(adj.id, kind);
              count++;
            }
          }
        }
        return count;
      };
      const shieldAdjacentAllies = (center: SquareCoord, includeSelf = true): string[] => {
        const names: string[] = [];
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (!includeSelf && dr === 0 && dc === 0) continue;
            const nr = center.row + dr;
            const nc = center.col + dc;
            if (!inBounds(nr, nc)) continue;
            const ally = board[nr][nc];
            if (ally && ally.side === side) {
              applyEffect(ally.id, 'shield');
              names.push(getCharacter(ally.characterId).shortName);
            }
          }
        }
        return names;
      };

      if (actorPiece.type === 'k') {
        const names = shieldAdjacentAllies(actorSquare, true);
        detail = `${label} ward shielded ${names.slice(0, 3).join(', ')}`;
      } else if (actorPiece.type === 'r') {
        applyEffect(actorPiece.id, 'bulwark');
        if (arch === 'time-warp') {
          const cnt = affectAdjacentEnemies(actorSquare, 'lock', 2, 4);
          detail = `${label} locked ${cnt} nearby foe${cnt === 1 ? '' : 's'} (1 turn immune)`;
        } else if (arch === 'force-choke') {
          const cnt = affectAdjacentEnemies(actorSquare, 'freeze', 1);
          detail = `${label} froze ${cnt} adjacent foe${cnt === 1 ? '' : 's'} (1 turn immune)`;
        } else if (arch === 'genetic-rewrite') {
          const names = shieldAdjacentAllies(actorSquare, false);
          detail = `${label} immune · shielded ${names.slice(0, 2).join(', ') || 'self'}`;
        } else if (arch === 'elemental-wyvern') {
          const names = shieldAdjacentAllies(actorSquare, false);
          detail = `${label} radiant cocoon shielded ${names.slice(0, 2).join(', ') || 'self'}`;
        } else {
          const pushed = pushOutwardFrom(actorSquare, 1);
          detail = `${label} shockwave blasted ${pushed} adjacent foe${pushed === 1 ? '' : 's'}`;
        }
      } else if (actorPiece.type === 'p' && targetSquare) {
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) {
          const pushDir = side === 'white' ? -1 : 1;
          let dest: SquareCoord | null = null;
          for (let s = 2; s >= 1; s--) {
            const pr = targetSquare.row + pushDir * s;
            if (inBounds(pr, targetSquare.col) && !board[pr][targetSquare.col]) {
              dest = { row: pr, col: targetSquare.col };
              break;
            }
          }
          if (dest) {
            board[dest.row][dest.col] = maybeAutoPromote({ ...victim, hasMoved: true }, dest.row);
            board[targetSquare.row][targetSquare.col] = null;
            lastFrom = targetSquare;
            lastTo = dest;
            if (arch === 'time-warp' || arch === 'sling-scope') {
              applyEffect(victim.id, 'freeze');
              detail = `${label} blasted & froze ${getCharacter(victim.characterId).shortName}`;
            } else if (arch === 'force-choke' || arch === 'genetic-rewrite') {
              applyEffect(victim.id, 'lock');
              detail = `${label} shoved & locked ${getCharacter(victim.characterId).shortName}`;
            } else if (arch === 'meteor-titan') {
              applyEffect(victim.id, 'freeze');
              detail = `${label} staggered ${getCharacter(victim.characterId).shortName} back`;
            } else if (charId === 'chaos-mothra') {
              applyEffect(actorPiece.id, 'shield');
              detail = `${label} drove ${getCharacter(victim.characterId).shortName} back + ward`;
            } else {
              detail = `${label} drove ${getCharacter(victim.characterId).shortName} back`;
            }
          } else {
            applyEffect(victim.id, 'freeze');
            detail = `${label} froze ${getCharacter(victim.characterId).shortName}`;
          }
        }
      } else if (targetSquare) {
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) {
          recordCapture(victim);
          board[targetSquare.row][targetSquare.col] = null;
          lastTo = targetSquare;
          const victimName = getCharacter(victim.characterId).shortName;
          if (arch === 'meteor-titan') {
            const pushed = pushOutwardFrom(targetSquare, 1);
            detail = `${label} obliterated ${victimName} & blasted ${pushed} nearby`;
          } else if (arch === 'apex-predator') {
            const pushed = pushOutwardFrom(targetSquare, 1);
            detail = `${label} crushed ${victimName} (shield pierce · ${pushed} knocked)`;
          } else if (arch === 'time-warp' || arch === 'force-choke') {
            const frozen = affectAdjacentEnemies(targetSquare, 'freeze', 1, 1);
            detail = `${label} felled ${victimName}${frozen ? ' & froze a neighbor' : ''}`;
          } else if (arch === 'genetic-rewrite') {
            const locked = affectAdjacentEnemies(targetSquare, 'lock', 1);
            detail = `${label} rewrote ${victimName} & locked ${locked} nearby`;
          } else if (arch === 'elemental-wyvern') {
            const names = shieldAdjacentAllies(actorSquare, false);
            detail = `${label} illuminated ${victimName} · shielded ${names.length} allies`;
          } else if (arch === 'beam-pierce') {
            detail = `${label} vaporized ${victimName} (SHIELD PIERCE)`;
          } else {
            detail = `${label} sniped ${victimName}`;
          }
        }
      }
      break;
    }

    case 'ark-role': {
      const charId = actorPiece.characterId;
      const arch = ARK_META[charId]?.archetype ?? 'apex-jaws';
      const label = getCharacter(charId).shortName;
      const enemySide = oppositeSide(side);
      const applyEffect = (pieceId: string, kind: PieceEffectKind) => {
        nextEffects.pieceEffects.push({
          pieceId,
          kind,
          expiresOnSide: side,
        });
      };
      const cleansePiece = (pieceId: string): boolean => {
        const before = nextEffects.pieceEffects.length;
        nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
          (e) => !(e.pieceId === pieceId && (e.kind === 'freeze' || e.kind === 'lock'))
        );
        return nextEffects.pieceEffects.length < before;
      };
      const stripShields = (pieceId: string) => {
        nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
          (e) => !(e.pieceId === pieceId && (e.kind === 'shield' || e.kind === 'bulwark'))
        );
      };
      const pushOutwardFrom = (center: SquareCoord, maxRadius = 1, freezeIfBlocked = true): number => {
        let pushed = 0;
        for (let dr = -maxRadius; dr <= maxRadius; dr++) {
          for (let dc = -maxRadius; dc <= maxRadius; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = center.row + dr;
            const nc = center.col + dc;
            if (!inBounds(nr, nc)) continue;
            const adj = board[nr][nc];
            if (!adj || adj.side !== enemySide || adj.type === 'k') continue;
            if (isPieceProtected(snapshot.effects, adj.id)) continue;
            const pr = nr + Math.sign(dr);
            const pc = nc + Math.sign(dc);
            if (inBounds(pr, pc) && !board[pr][pc]) {
              board[pr][pc] = maybeAutoPromote({ ...adj, hasMoved: true }, pr);
              board[nr][nc] = null;
              pushed++;
            } else if (freezeIfBlocked) {
              applyEffect(adj.id, 'freeze');
            }
          }
        }
        return pushed;
      };
      const affectEnemiesInRadius = (
        center: SquareCoord,
        kinds: PieceEffectKind[],
        radius = 1,
        limit = 8,
        ignoreShields = false
      ): number => {
        let count = 0;
        for (let dr = -radius; dr <= radius && count < limit; dr++) {
          for (let dc = -radius; dc <= radius && count < limit; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = center.row + dr;
            const nc = center.col + dc;
            if (!inBounds(nr, nc)) continue;
            const adj = board[nr][nc];
            if (adj && adj.side === enemySide && adj.type !== 'k') {
              if (!ignoreShields && isPieceProtected(snapshot.effects, adj.id)) continue;
              if (ignoreShields) stripShields(adj.id);
              for (const k of kinds) applyEffect(adj.id, k);
              count++;
            }
          }
        }
        return count;
      };
      const shieldAdjacentAllies = (center: SquareCoord, includeSelf = true, alsoCleanse = false): string[] => {
        const names: string[] = [];
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (!includeSelf && dr === 0 && dc === 0) continue;
            const nr = center.row + dr;
            const nc = center.col + dc;
            if (!inBounds(nr, nc)) continue;
            const ally = board[nr][nc];
            if (ally && ally.side === side) {
              if (alsoCleanse) cleansePiece(ally.id);
              applyEffect(ally.id, 'shield');
              names.push(getCharacter(ally.characterId).shortName);
            }
          }
        }
        return names;
      };
      const swapFriendly = (aSq: SquareCoord, bSq: SquareCoord) => {
        const a = board[aSq.row][aSq.col];
        const b = board[bSq.row][bSq.col];
        if (!a || !b) return null;
        board[aSq.row][aSq.col] = maybeAutoPromote({ ...b, hasMoved: true }, aSq.row);
        board[bSq.row][bSq.col] = maybeAutoPromote({ ...a, hasMoved: true }, bSq.row);
        return { movedActor: board[bSq.row][bSq.col]!, movedAlly: board[aSq.row][aSq.col]! };
      };

      // ===== 1. PURE HEALERS, PURIFIERS & OASISAUR REVIVER =====
      if (arch === 'healer-sanctuary') {
        if (actorPiece.type === 'k') {
          const focus = targetSquare ?? actorSquare;
          const focusPiece = board[focus.row][focus.col];
          cleansePiece(actorPiece.id);
          applyEffect(actorPiece.id, 'shield');
          if (focusPiece && focusPiece.side === side) {
            cleansePiece(focusPiece.id);
            applyEffect(focusPiece.id, 'shield');
          }
          const names = shieldAdjacentAllies(focus, true, true);
          detail = `${label} sanctuary cleansed & shielded ${names.slice(0, 3).join(', ') || 'allies'}`;
        } else if (actorPiece.type === 'r') {
          cleansePiece(actorPiece.id);
          applyEffect(actorPiece.id, 'bulwark');
          const names = shieldAdjacentAllies(actorSquare, false, true);
          nextEffects.heatRings.push({
            centerRow: actorSquare.row,
            centerCol: actorSquare.col,
            owner: side,
            expiresOnSide: side,
          });
          detail = `${label} Sanctuary Dome warded ${names.length + 1} allies & blocked enemy pawns`;
        } else if (actorPiece.type === 'q' && targetSquare) {
          const targetOcc = board[targetSquare.row][targetSquare.col];
          if (!targetOcc && charId === 'ark-oasisaur') {
            const pool = side === 'white' ? capturedByGreen : capturedByWhite;
            let bestIdx = -1;
            let bestVal = -1;
            for (let i = 0; i < pool.length; i++) {
              const cp = pool[i];
              if (cp.type === 'k') continue;
              const v = PIECE_VALUES[cp.type];
              if (v > bestVal) {
                bestVal = v;
                bestIdx = i;
              }
            }
            if (bestIdx >= 0) {
              const [revived] = pool.splice(bestIdx, 1);
              nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
                (e) => e.pieceId !== revived.id
              );
              board[targetSquare.row][targetSquare.col] = { ...revived, hasMoved: true };
              applyEffect(revived.id, 'shield');
              lastTo = targetSquare;
              abilityEndsTurn = true;
              detail = `${label} revived ${getCharacter(revived.characterId).shortName} with Sanctuary Shield`;
            }
          } else if (targetOcc && targetOcc.side === side) {
            const names = shieldAdjacentAllies(targetSquare, true, true);
            lastTo = targetSquare;
            detail = `${label} healed & shielded ${names.length} ${names.length === 1 ? 'ally' : 'allies'} around ${getCharacter(targetOcc.characterId).shortName}`;
          }
        } else if (actorPiece.type === 'b' && targetSquare) {
          const targetOcc = board[targetSquare.row][targetSquare.col];
          if (targetOcc && targetOcc.side === enemySide) {
            applyEffect(targetOcc.id, 'freeze');
            lastTo = targetSquare;
            detail = `${label} cryo-encased ${getCharacter(targetOcc.characterId).shortName} (1 turn freeze)`;
          } else if (targetOcc && targetOcc.side === side) {
            const names = shieldAdjacentAllies(targetSquare, true, true);
            nextEffects.heatRings.push({
              centerRow: targetSquare.row,
              centerCol: targetSquare.col,
              owner: side,
              expiresOnSide: side,
            });
            lastTo = targetSquare;
            detail = `${label} purified & shielded ${getCharacter(targetOcc.characterId).shortName}${names.length > 1 ? ` + ${names.length - 1} allies` : ''}`;
          }
        } else if (actorPiece.type === 'n' && targetSquare) {
          const swapped = swapFriendly(actorSquare, targetSquare);
          if (swapped) {
            cleansePiece(swapped.movedActor.id);
            cleansePiece(swapped.movedAlly.id);
            applyEffect(swapped.movedAlly.id, 'shield');
            applyEffect(swapped.movedActor.id, 'shield');
            lastTo = targetSquare;
            detail = `${label} cleansed & rescue-swapped with ${getCharacter(swapped.movedAlly.characterId).shortName}`;
          }
        } else if (actorPiece.type === 'p' && targetSquare) {
          const targetOcc = board[targetSquare.row][targetSquare.col];
          if (targetOcc && targetOcc.side === side) {
            cleansePiece(targetOcc.id);
            cleansePiece(actorPiece.id);
            applyEffect(targetOcc.id, 'shield');
            applyEffect(actorPiece.id, 'shield');
            nextEffects.heatRings.push({
              centerRow: actorSquare.row,
              centerCol: actorSquare.col,
              owner: side,
              expiresOnSide: side,
            });
            lastTo = targetSquare;
            detail = `${label} warmed & shielded ${getCharacter(targetOcc.characterId).shortName} (+pawn barrier)`;
          }
        }
      }
      // ===== 2. CARRIERS, GLIDERS & SONAR SCOUTS =====
      else if (arch === 'carrier-transport') {
        if (actorPiece.type === 'k') {
          const focus = targetSquare ?? actorSquare;
          const names = shieldAdjacentAllies(focus, true, true);
          let locked = 0;
          if (charId === 'ark-parasaur' || charId === 'ark-tek-parasaur') {
            locked = affectEnemiesInRadius(actorSquare, ['lock'], 2, 3, false);
          }
          detail = `${label} convoy shielded ${names.length} allies${locked > 0 ? ` & sonar-locked ${locked}` : ''}`;
        } else if (actorPiece.type === 'q' && targetSquare && destinationSquare) {
          const ally = board[targetSquare.row][targetSquare.col];
          if (ally && ally.side === side && !board[destinationSquare.row][destinationSquare.col]) {
            cleansePiece(ally.id);
            board[destinationSquare.row][destinationSquare.col] = maybeAutoPromote(
              { ...ally, hasMoved: true },
              destinationSquare.row
            );
            board[targetSquare.row][targetSquare.col] = null;
            applyEffect(ally.id, 'shield');
            lastFrom = targetSquare;
            lastTo = destinationSquare;
            abilityEndsTurn = true;
            detail = `${label} airlifted ${getCharacter(ally.characterId).shortName} safely to ${toAlgebraic(destinationSquare)} (+shield)`;
          }
        } else if (actorPiece.type === 'r') {
          cleansePiece(actorPiece.id);
          applyEffect(actorPiece.id, 'bulwark');
          const names = shieldAdjacentAllies(actorSquare, false, true);
          const locked = affectEnemiesInRadius(actorSquare, ['lock'], 3, 4, false);
          detail = `${label} escorted ${names.length + 1} allies & sonar-locked ${locked} threats`;
        } else if (actorPiece.type === 'b' && targetSquare) {
          const swapped = swapFriendly(actorSquare, targetSquare);
          if (swapped) {
            cleansePiece(swapped.movedActor.id);
            cleansePiece(swapped.movedAlly.id);
            applyEffect(swapped.movedAlly.id, 'shield');
            lastTo = targetSquare;
            detail = `${label} relay-swapped & shielded ${getCharacter(swapped.movedAlly.characterId).shortName}`;
          }
        } else if (actorPiece.type === 'n' && targetSquare && !board[targetSquare.row][targetSquare.col]) {
          const moving = board[actorSquare.row][actorSquare.col];
          if (moving) {
            board[targetSquare.row][targetSquare.col] = maybeAutoPromote(
              { ...moving, hasMoved: true },
              targetSquare.row
            );
            board[actorSquare.row][actorSquare.col] = null;
            const names = shieldAdjacentAllies(targetSquare, false, true);
            const locked = affectEnemiesInRadius(targetSquare, ['lock'], 1, 4, false);
            lastFrom = actorSquare;
            lastTo = targetSquare;
            abilityEndsTurn = true;
            detail = `${label} glided to ${toAlgebraic(targetSquare)}${names.length ? ` · shielded ${names.length}` : ''}${locked ? ` · locked ${locked}` : ''}`;
          }
        } else if (actorPiece.type === 'p' && targetSquare) {
          const targetOcc = board[targetSquare.row][targetSquare.col];
          if (targetOcc && targetOcc.side === side) {
            cleansePiece(targetOcc.id);
            cleansePiece(actorPiece.id);
            applyEffect(targetOcc.id, 'shield');
            applyEffect(actorPiece.id, 'shield');
            lastTo = targetSquare;
            detail = `${label} escorted & shielded ${getCharacter(targetOcc.characterId).shortName}`;
          } else if (targetOcc && targetOcc.side === enemySide) {
            applyEffect(targetOcc.id, 'lock');
            applyEffect(targetOcc.id, 'freeze');
            lastTo = targetSquare;
            detail = `${label} sonar-locked & halted ${getCharacter(targetOcc.characterId).shortName}`;
          }
        }
      }
      // ===== 3. LIVING FORTRESSES, BARRICADE BUILDERS & 0-DAMAGE SHOVERS =====
      else if (arch === 'fortress-bastion') {
        if (actorPiece.type === 'k') {
          const focus = targetSquare ?? actorSquare;
          const focusPiece = board[focus.row][focus.col];
          cleansePiece(actorPiece.id);
          applyEffect(actorPiece.id, 'bulwark');
          if (focusPiece && focusPiece.side === side) {
            cleansePiece(focusPiece.id);
            applyEffect(focusPiece.id, 'bulwark');
          }
          const names = shieldAdjacentAllies(focus, false, true);
          detail = `${label} ironclad bastion shielded ${names.length + 1} allies`;
        } else if (actorPiece.type === 'q' && targetSquare && !board[targetSquare.row][targetSquare.col]) {
          nextEffects.forceFields.push({
            row: targetSquare.row,
            col: targetSquare.col,
            owner: side,
            expiresOnSide: side,
          });
          const names = shieldAdjacentAllies(targetSquare, false, true);
          const pushed = pushOutwardFrom(targetSquare, 1, false);
          lastTo = targetSquare;
          detail = `${label} raised Bastion Wall at ${toAlgebraic(targetSquare)}${names.length ? ` · shielded ${names.length}` : ''}${pushed ? ` · repelled ${pushed}` : ''}`;
        } else if (actorPiece.type === 'r') {
          cleansePiece(actorPiece.id);
          applyEffect(actorPiece.id, 'bulwark');
          applyEffect(actorPiece.id, 'counter');
          const names = shieldAdjacentAllies(actorSquare, false, true);
          nextEffects.heatRings.push({
            centerRow: actorSquare.row,
            centerCol: actorSquare.col,
            owner: side,
            expiresOnSide: side,
          });
          const pushed = pushOutwardFrom(actorSquare, 1, false);
          detail = `${label} Phalanx Shell shielded ${names.length + 1} allies${pushed ? ` & pushed ${pushed} back` : ''}`;
        } else if (actorPiece.type === 'b' && targetSquare && !board[targetSquare.row][targetSquare.col]) {
          nextEffects.forceFields.push({
            row: targetSquare.row,
            col: targetSquare.col,
            owner: side,
            expiresOnSide: side,
          });
          applyEffect(actorPiece.id, 'shield');
          lastTo = targetSquare;
          detail = `${label} placed protective barricade on ${toAlgebraic(targetSquare)} (+self shield)`;
        } else if (actorPiece.type === 'n' && targetSquare) {
          const swapped = swapFriendly(actorSquare, targetSquare);
          if (swapped) {
            cleansePiece(swapped.movedAlly.id);
            applyEffect(swapped.movedActor.id, 'bulwark');
            applyEffect(swapped.movedAlly.id, 'shield');
            lastTo = targetSquare;
            detail = `${label} bodyguard-interposed for ${getCharacter(swapped.movedAlly.characterId).shortName}`;
          }
        } else if (actorPiece.type === 'p' && targetSquare) {
          const targetOcc = board[targetSquare.row][targetSquare.col];
          if (!targetOcc) {
            nextEffects.forceFields.push({
              row: targetSquare.row,
              col: targetSquare.col,
              owner: side,
              expiresOnSide: side,
            });
            applyEffect(actorPiece.id, 'shield');
            lastTo = targetSquare;
            detail = `${label} fortified ${toAlgebraic(targetSquare)} & shielded self`;
          } else if (targetOcc.side === enemySide) {
            const pushDir = side === 'white' ? -1 : 1;
            let dest: SquareCoord | null = null;
            for (let s = 2; s >= 1; s--) {
              const pr = targetSquare.row + pushDir * s;
              if (inBounds(pr, targetSquare.col) && !board[pr][targetSquare.col]) {
                dest = { row: pr, col: targetSquare.col };
                break;
              }
            }
            if (dest) {
              board[dest.row][dest.col] = maybeAutoPromote({ ...targetOcc, hasMoved: true }, dest.row);
              board[targetSquare.row][targetSquare.col] = null;
              lastFrom = targetSquare;
              lastTo = dest;
              detail = `${label} harmlessly shoved ${getCharacter(targetOcc.characterId).shortName} to ${toAlgebraic(dest)}`;
            } else {
              applyEffect(targetOcc.id, 'freeze');
              detail = `${label} staggered ${getCharacter(targetOcc.characterId).shortName}`;
            }
          }
        }
      }
      // ===== 4. TORPOR, NARCOTIC & PHEROMONE CROWD-CONTROL PACIFIERS =====
      else if (arch === 'torpor-control') {
        if (actorPiece.type === 'k') {
          const focus = targetSquare ?? actorSquare;
          const names = shieldAdjacentAllies(focus, true, false);
          const locked = affectEnemiesInRadius(actorSquare, ['lock'], 1, 8, false);
          detail = `${label} screen shielded ${names.length} allies${locked ? ` & locked ${locked}` : ''}`;
        } else if (actorPiece.type === 'r') {
          applyEffect(actorPiece.id, 'bulwark');
          const cnt = affectEnemiesInRadius(actorSquare, ['freeze', 'lock'], 2, 4, false);
          detail = `${label} tranquil cloud froze & locked ${cnt} nearby foe${cnt === 1 ? '' : 's'}`;
        } else if (actorPiece.type === 'q' && targetSquare) {
          const victim = board[targetSquare.row][targetSquare.col];
          if (victim && victim.side === enemySide) {
            stripShields(victim.id);
            applyEffect(victim.id, 'freeze');
            applyEffect(victim.id, 'lock');
            const splash = affectEnemiesInRadius(targetSquare, ['freeze'], 1, 2, false);
            const pull = getPullStep(actorSquare, targetSquare);
            if (
              pull &&
              !board[pull.row][pull.col] &&
              (charId === 'ark-equus' || charId === 'ark-beelzebufo' || charId === 'ark-baryonyx')
            ) {
              board[pull.row][pull.col] = maybeAutoPromote({ ...victim, hasMoved: true }, pull.row);
              board[targetSquare.row][targetSquare.col] = null;
              lastFrom = targetSquare;
              lastTo = pull;
            } else {
              lastTo = targetSquare;
            }
            detail = `${label} torpor-locked ${getCharacter(victim.characterId).shortName}${splash ? ` + ${splash} nearby` : ''}`;
          }
        } else if (actorPiece.type === 'b' && targetSquare) {
          const victim = board[targetSquare.row][targetSquare.col];
          if (victim && victim.side === enemySide) {
            stripShields(victim.id);
            applyEffect(victim.id, 'freeze');
            applyEffect(victim.id, 'lock');
            lastTo = targetSquare;
            detail = `${label} tranquilized & locked ${getCharacter(victim.characterId).shortName}`;
          }
        } else if (actorPiece.type === 'n' && targetSquare) {
          const victim = board[targetSquare.row][targetSquare.col];
          if (victim && victim.side === enemySide) {
            applyEffect(victim.id, 'freeze');
            applyEffect(victim.id, 'lock');
            const pull = getPullStep(actorSquare, targetSquare);
            const push = getPushDest(actorSquare, targetSquare);
            const displace =
              pull && !board[pull.row][pull.col]
                ? pull
                : push && !board[push.row][push.col]
                ? push
                : null;
            if (displace) {
              board[displace.row][displace.col] = maybeAutoPromote(
                { ...victim, hasMoved: true },
                displace.row
              );
              board[targetSquare.row][targetSquare.col] = null;
              lastFrom = targetSquare;
              lastTo = displace;
              detail = `${label} stunned & displaced ${getCharacter(victim.characterId).shortName}`;
            } else {
              lastTo = targetSquare;
              detail = `${label} stunned & locked ${getCharacter(victim.characterId).shortName}`;
            }
          }
        } else if (actorPiece.type === 'p' && targetSquare) {
          const victim = board[targetSquare.row][targetSquare.col];
          if (victim && victim.side === enemySide) {
            applyEffect(victim.id, 'freeze');
            applyEffect(victim.id, 'lock');
            const push = getPushDest(actorSquare, targetSquare);
            if (push && !board[push.row][push.col]) {
              board[push.row][push.col] = maybeAutoPromote({ ...victim, hasMoved: true }, push.row);
              board[targetSquare.row][targetSquare.col] = null;
              lastFrom = targetSquare;
              lastTo = push;
              detail = `${label} torpor-pushed & locked ${getCharacter(victim.characterId).shortName}`;
            } else {
              lastTo = targetSquare;
              detail = `${label} torpor-locked ${getCharacter(victim.characterId).shortName}`;
            }
          }
        }
      }
      // ===== 5. BATTLE / APEX PREDATORS & COMMANDER HYBRIDS =====
      else if (actorPiece.type === 'k') {
        const focus = targetSquare ?? actorSquare;
        const names = shieldAdjacentAllies(focus, true);
        if (focus.row !== actorSquare.row || focus.col !== actorSquare.col) {
          applyEffect(actorPiece.id, 'shield');
        }
        detail = `${label} primal ward shielded ${names.slice(0, 3).join(', ')}`;
      } else if (actorPiece.type === 'r') {
        applyEffect(actorPiece.id, 'bulwark');
        if (arch === 'frost-breath') {
          const cnt = affectEnemiesInRadius(actorSquare, ['freeze'], 1);
          detail = `${label} cryo burst froze ${cnt} foe${cnt === 1 ? '' : 's'} (1 turn immune)`;
        } else if (arch === 'venom-acid' || arch === 'grapple-snare') {
          const cnt = affectEnemiesInRadius(actorSquare, ['lock'], 1);
          detail = `${label} ensnared & locked ${cnt} foe${cnt === 1 ? '' : 's'}`;
        } else if (arch === 'stealth-pounce') {
          const cnt = affectEnemiesInRadius(actorSquare, ['lock'], 2, 4);
          detail = `${label} camo cloak locked ${cnt} nearby foe${cnt === 1 ? '' : 's'}`;
        } else if (arch === 'pack-roar') {
          const names = shieldAdjacentAllies(actorSquare, false);
          const pushed =
            charId === 'ark-yutyrannus' ? pushOutwardFrom(actorSquare, 1, false) : 0;
          detail = `${label} courage ward shielded ${names.slice(0, 2).join(', ') || 'self'}${pushed > 0 ? ` & fear-pushed ${pushed}` : ''}`;
        } else {
          const pushed = pushOutwardFrom(actorSquare, 1);
          detail = `${label} shockwave blasted ${pushed} adjacent foe${pushed === 1 ? '' : 's'}`;
        }
      } else if (actorPiece.type === 'p' && targetSquare) {
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) {
          const pushDir = side === 'white' ? -1 : 1;
          let dest: SquareCoord | null = null;
          for (let s = 2; s >= 1; s--) {
            const pr = targetSquare.row + pushDir * s;
            if (inBounds(pr, targetSquare.col) && !board[pr][targetSquare.col]) {
              dest = { row: pr, col: targetSquare.col };
              break;
            }
          }
          if (dest) {
            board[dest.row][dest.col] = maybeAutoPromote({ ...victim, hasMoved: true }, dest.row);
            board[targetSquare.row][targetSquare.col] = null;
            lastFrom = targetSquare;
            lastTo = dest;
            if (arch === 'frost-breath' || arch === 'stealth-pounce' || arch === 'titan-meteor' || arch === 'seismic-stomp') {
              applyEffect(victim.id, 'freeze');
              detail = `${label} blasted & froze ${getCharacter(victim.characterId).shortName}`;
            } else if (arch === 'venom-acid' || arch === 'grapple-snare') {
              applyEffect(victim.id, 'lock');
              detail = `${label} shoved & locked ${getCharacter(victim.characterId).shortName}`;
            } else if (arch === 'pack-roar') {
              applyEffect(actorPiece.id, 'shield');
              detail = `${label} drove ${getCharacter(victim.characterId).shortName} back + ward`;
            } else {
              detail = `${label} drove ${getCharacter(victim.characterId).shortName} back`;
            }
          } else {
            applyEffect(victim.id, 'freeze');
            detail = `${label} froze ${getCharacter(victim.characterId).shortName}`;
          }
        }
      } else if (targetSquare) {
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) {
          recordCapture(victim);
          board[targetSquare.row][targetSquare.col] = null;
          lastTo = targetSquare;
          const victimName = getCharacter(victim.characterId).shortName;
          if (arch === 'titan-meteor' || arch === 'seismic-stomp') {
            const pushed = pushOutwardFrom(targetSquare, 1);
            detail = `${label} obliterated ${victimName} & blasted ${pushed} nearby`;
          } else if (arch === 'apex-jaws') {
            const pushed = pushOutwardFrom(targetSquare, 1);
            detail = `${label} crushed ${victimName} (shield pierce · ${pushed} knocked)`;
          } else if (arch === 'frost-breath') {
            const cnt = affectEnemiesInRadius(targetSquare, ['freeze'], 1);
            detail = `${label} shattered ${victimName} & froze ${cnt} nearby`;
          } else if (arch === 'stealth-pounce') {
            const frozen = affectEnemiesInRadius(targetSquare, ['freeze'], 1, 1);
            detail = `${label} ambushed ${victimName}${frozen ? ' & froze a neighbor' : ''}`;
          } else if (arch === 'venom-acid' || arch === 'grapple-snare') {
            const cnt = affectEnemiesInRadius(targetSquare, ['lock'], 1);
            detail = `${label} dissolved ${victimName} & locked ${cnt} nearby`;
          } else if (arch === 'pack-roar') {
            const names = shieldAdjacentAllies(actorSquare, false);
            detail = `${label} felled ${victimName} · shielded ${names.length} allies`;
          } else {
            detail = `${label} vaporized ${victimName} (SHIELD PIERCE)`;
          }
        }
      }
      break;
    }

    case 'sylvie': {
      if (targetSquare) {
        const pawn = board[targetSquare.row][targetSquare.col];
        if (pawn) {
          const left = { row: targetSquare.row, col: targetSquare.col - 1 };
          const right = { row: targetSquare.row, col: targetSquare.col + 1 };
          const dest =
            inBounds(left.row, left.col) && !board[left.row][left.col] ? left : right;
          if (inBounds(dest.row, dest.col) && !board[dest.row][dest.col]) {
            board[dest.row][dest.col] = { ...pawn, hasMoved: true };
            board[targetSquare.row][targetSquare.col] = null;
            lastFrom = targetSquare;
            lastTo = dest;
            detail = `Shifted ${getCharacter(pawn.characterId).shortName}`;
          }
        }
      }
      break;
    }

    case 'witch-amethyst': {
      if (targetSquare) {
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) {
          recordCapture(victim);
          board[targetSquare.row][targetSquare.col] = null;
          detail = `Blasted ${getCharacter(victim.characterId).shortName}`;
        }
      }
      break;
    }

    case 'namor':
    case 'dr-strange':
    case 'jean-grey':
    case 'anime-kamui':
    case 'anime-almighty': {
      if (targetSquare && destinationSquare) {
        const ally = board[targetSquare.row][targetSquare.col];
        if (ally && !board[destinationSquare.row][destinationSquare.col]) {
          if (mechId === 'jean-grey') {
            nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
              (e) => !(e.pieceId === ally.id && (e.kind === 'freeze' || e.kind === 'lock'))
            );
          }
          board[destinationSquare.row][destinationSquare.col] = maybeAutoPromote(
            { ...ally, hasMoved: true },
            destinationSquare.row
          );
          board[targetSquare.row][targetSquare.col] = null;
          lastFrom = targetSquare;
          lastTo = destinationSquare;
          detail = `Moved ${getCharacter(ally.characterId).shortName} to ${toAlgebraic(destinationSquare)}`;
        }
      }
      break;
    }

    case 'ultron':
    case 'anime-tsukuyomi': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          nextEffects.pieceEffects.push(
            { pieceId: target.id, kind: 'freeze', expiresOnSide: side },
            { pieceId: target.id, kind: 'lock', expiresOnSide: side }
          );
          detail = `Overrode & locked ${getCharacter(target.characterId).shortName}`;
        }
      }
      break;
    }

    case 'cassandra-nova': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
            (e) => !(e.pieceId === target.id && (e.kind === 'shield' || e.kind === 'bulwark'))
          );
          nextEffects.pieceEffects.push(
            { pieceId: target.id, kind: 'freeze', expiresOnSide: side },
            { pieceId: target.id, kind: 'lock', expiresOnSide: side }
          );
          detail = `Psychic-fractured ${getCharacter(target.characterId).shortName}`;
        }
      }
      break;
    }

    case 'kate-bishop': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          nextEffects.pieceEffects.push({
            pieceId: target.id,
            kind: 'freeze',
            expiresOnSide: side,
          });
          detail = `Stunned ${getCharacter(target.characterId).shortName}`;
        }
      }
      break;
    }

    case 'black-panther': {
      nextEffects.pieceEffects.push({
        pieceId: actorPiece.id,
        kind: 'shield',
        expiresOnSide: side,
      });
      let pushed = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === enemy && p.type !== 'k' && !isPieceProtected(snapshot.effects, p.id)) {
            const dest = getPushDest(actorSquare, { row: nr, col: nc });
            if (dest && !board[dest.row][dest.col]) {
              board[dest.row][dest.col] = maybeAutoPromote({ ...p, hasMoved: true }, dest.row);
              board[nr][nc] = null;
              pushed++;
            }
          }
        }
      }
      detail = `Vibranium Shield active${pushed > 0 ? ` · Repelled ${pushed}` : ''}`;
      break;
    }

    case 'red-guardian': {
      nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
        (e) => !(e.pieceId === actorPiece.id && (e.kind === 'freeze' || e.kind === 'lock'))
      );
      nextEffects.pieceEffects.push({
        pieceId: actorPiece.id,
        kind: 'shield',
        expiresOnSide: side,
      });
      let vanguardCount = 1;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === side && p.type === 'p') {
            nextEffects.pieceEffects.push({
              pieceId: p.id,
              kind: 'shield',
              expiresOnSide: side,
            });
            vanguardCount++;
          }
        }
      }
      detail = `Shielded self & ${vanguardCount - 1} allied ${vanguardCount - 1 === 1 ? 'pawn' : 'pawns'}`;
      break;
    }

    case 'us-agent': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          nextEffects.pieceEffects.push({
            pieceId: target.id,
            kind: 'freeze',
            expiresOnSide: side,
          });
          const dest = getPushDest(actorSquare, targetSquare);
          if (dest && !board[dest.row][dest.col]) {
            board[dest.row][dest.col] = maybeAutoPromote({ ...target, hasMoved: true }, dest.row);
            board[targetSquare.row][targetSquare.col] = null;
            lastFrom = targetSquare;
            lastTo = dest;
          }
          detail = `Shield bashed ${getCharacter(target.characterId).shortName}`;
        }
      }
      break;
    }

    case 'the-ancient-one':
    case 'anime-wood-style': {
      if (targetSquare) {
        nextEffects.forceFields.push({
          row: targetSquare.row,
          col: targetSquare.col,
          owner: side,
          expiresOnSide: side,
        });
        nextEffects.pieceEffects.push({
          pieceId: actorPiece.id,
          kind: 'shield',
          expiresOnSide: side,
        });
        detail = `Sealed ${toAlgebraic(targetSquare)} & shielded self`;
      }
      break;
    }

    case 'black-widow': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          nextEffects.pieceEffects.push({
            pieceId: target.id,
            kind: 'freeze',
            expiresOnSide: side,
          });
          nextEffects.pieceEffects.push({
            pieceId: actorPiece.id,
            kind: 'counter',
            expiresOnSide: side,
          });
          detail = `Stunned ${getCharacter(target.characterId).shortName} & armed counter`;
        }
      }
      break;
    }

    case 'spider-man': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        const pull = getPullStep(actorSquare, targetSquare);
        if (target && pull && !board[pull.row][pull.col]) {
          board[pull.row][pull.col] = maybeAutoPromote({ ...target, hasMoved: true }, pull.row);
          board[targetSquare.row][targetSquare.col] = null;
          nextEffects.pieceEffects.push({
            pieceId: target.id,
            kind: 'freeze',
            expiresOnSide: side,
          });
          lastFrom = targetSquare;
          lastTo = pull;
          detail = `Web-yanked & stunned ${getCharacter(target.characterId).shortName}`;
        }
      }
      break;
    }

    case 'odin': {
      nextEffects.pieceEffects.push({
        pieceId: actorPiece.id,
        kind: 'shield',
        expiresOnSide: side,
      });
      let shielded = 1;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === side) {
            nextEffects.pieceEffects.push({
              pieceId: p.id,
              kind: 'shield',
              expiresOnSide: side,
            });
            shielded++;
          }
        }
      }
      detail = `Asgardian guard on ${shielded} ${shielded === 1 ? 'ally' : 'allies'}`;
      break;
    }

    case 'storm': {
      let pushed = 0;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === enemy && p.type !== 'k' && !isPieceProtected(snapshot.effects, p.id)) {
            const dest = getPushDest(actorSquare, { row: nr, col: nc });
            if (dest && !board[dest.row][dest.col]) {
              board[dest.row][dest.col] = maybeAutoPromote({ ...p, hasMoved: true }, dest.row);
              board[nr][nc] = null;
              pushed++;
            }
          }
        }
      }
      detail = pushed === 1 ? 'Tempest pushed 1 enemy back' : `Tempest pushed ${pushed} enemies back`;
      break;
    }

    case 'nightcrawler':
    case 'america-chavez':
    case 'ghost':
    case 'beast':
    case 'quicksilver':
    case 'monica-rambeau':
    case 'vision':
    case 'anime-blitz-18':
    case 'anime-sky-walk':
    case 'anime-godspeed': {
      if (targetSquare) {
        const moving = board[actorSquare.row][actorSquare.col];
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) recordCapture(victim);
        if (moving) {
          board[targetSquare.row][targetSquare.col] = maybeAutoPromote(
            { ...moving, hasMoved: true },
            targetSquare.row
          );
          board[actorSquare.row][actorSquare.col] = null;
          detail = victim
            ? `Captured ${getCharacter(victim.characterId).shortName}`
            : `Moved to ${toAlgebraic(targetSquare)}`;
        }
      }
      break;
    }

    // ===== DISTINCT ANIME WAR CHESS EXECUTIONS =====
    case 'anime-kamehameha':
    case 'anime-final-flash':
    case 'anime-makankosappo':
    case 'anime-kienzan':
    case 'anime-hollow-purple':
    case 'anime-getsuga':
    case 'anime-zoltraak': {
      if (targetSquare) {
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) {
          recordCapture(victim);
          board[targetSquare.row][targetSquare.col] = null;
          lastTo = targetSquare;
          detail = `Obliterated ${getCharacter(victim.characterId).shortName}`;
        }
      }
      break;
    }

    case 'anime-susanoo': {
      if (targetSquare) {
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) {
          recordCapture(victim);
          board[targetSquare.row][targetSquare.col] = null;
          lastTo = targetSquare;
          let scattered = 0;
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue;
              const nr = targetSquare.row + dr;
              const nc = targetSquare.col + dc;
              if (!inBounds(nr, nc)) continue;
              const p = board[nr][nc];
              if (p && p.side === enemy && p.type === 'p' && !isPieceProtected(nextEffects, p.id)) {
                const dest = getPushDest(targetSquare, { row: nr, col: nc });
                if (dest && !board[dest.row][dest.col]) {
                  board[dest.row][dest.col] = maybeAutoPromote({ ...p, hasMoved: true }, dest.row);
                  board[nr][nc] = null;
                  scattered++;
                }
              }
            }
          }
          detail =
            scattered > 0
              ? `Cleaved ${getCharacter(victim.characterId).shortName} & scattered ${scattered}`
              : `Cleaved ${getCharacter(victim.characterId).shortName}`;
        }
      }
      break;
    }

    case 'anime-shrine-cleave': {
      if (targetSquare) {
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) {
          recordCapture(victim);
          board[targetSquare.row][targetSquare.col] = null;
          lastTo = targetSquare;
          let frozenAdj = 0;
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue;
              const nr = targetSquare.row + dr;
              const nc = targetSquare.col + dc;
              if (!inBounds(nr, nc)) continue;
              const p = board[nr][nc];
              if (p && p.side === enemy && p.type === 'p' && !isPieceProtected(nextEffects, p.id)) {
                nextEffects.pieceEffects.push({
                  pieceId: p.id,
                  kind: 'freeze',
                  expiresOnSide: side,
                });
                frozenAdj++;
              }
            }
          }
          detail =
            frozenAdj > 0
              ? `Dismantled ${getCharacter(victim.characterId).shortName} & slashed ${frozenAdj}`
              : `Dismantled ${getCharacter(victim.characterId).shortName}`;
        }
      }
      break;
    }

    case 'anime-rasenshuriken': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          if (target.type === 'p' || target.type === 'n' || target.type === 'b') {
            recordCapture(target);
            board[targetSquare.row][targetSquare.col] = null;
            lastTo = targetSquare;
            detail = `Sliced ${getCharacter(target.characterId).shortName}`;
          } else {
            nextEffects.pieceEffects.push({
              pieceId: target.id,
              kind: 'freeze',
              expiresOnSide: side,
            });
            const dest = getPushDest(actorSquare, targetSquare);
            if (dest && !board[dest.row][dest.col]) {
              board[dest.row][dest.col] = maybeAutoPromote({ ...target, hasMoved: true }, dest.row);
              board[targetSquare.row][targetSquare.col] = null;
              lastFrom = targetSquare;
              lastTo = dest;
            }
            detail = `Vortex-stunned ${getCharacter(target.characterId).shortName}`;
          }
        }
      }
      break;
    }

    case 'anime-santoryu': {
      if (targetSquare) {
        const moving = board[actorSquare.row][actorSquare.col];
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) recordCapture(victim);
        if (moving) {
          board[targetSquare.row][targetSquare.col] = maybeAutoPromote(
            { ...moving, hasMoved: true },
            targetSquare.row
          );
          board[actorSquare.row][actorSquare.col] = null;
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue;
              const nr = targetSquare.row + dr;
              const nc = targetSquare.col + dc;
              if (!inBounds(nr, nc)) continue;
              const adj = board[nr][nc];
              if (adj && adj.side === enemy) {
                nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
                  (e) => !(e.pieceId === adj.id && (e.kind === 'shield' || e.kind === 'bulwark'))
                );
              }
            }
          }
          detail = victim
            ? `Santoryu cut ${getCharacter(victim.characterId).shortName}`
            : `Blitzed to ${toAlgebraic(targetSquare)}`;
        }
      }
      break;
    }

    case 'anime-dawn-rocket': {
      if (targetSquare) {
        const moving = board[actorSquare.row][actorSquare.col];
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) recordCapture(victim);
        if (moving) {
          board[targetSquare.row][targetSquare.col] = maybeAutoPromote(
            { ...moving, hasMoved: true },
            targetSquare.row
          );
          board[actorSquare.row][actorSquare.col] = null;
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue;
              const nr = targetSquare.row + dr;
              const nc = targetSquare.col + dc;
              if (!inBounds(nr, nc)) continue;
              const adj = board[nr][nc];
              if (adj && adj.side === enemy && adj.type === 'p' && !isPieceProtected(nextEffects, adj.id)) {
                const dest = getPushDest(targetSquare, { row: nr, col: nc });
                if (dest && !board[dest.row][dest.col]) {
                  board[dest.row][dest.col] = maybeAutoPromote({ ...adj, hasMoved: true }, dest.row);
                  board[nr][nc] = null;
                }
              }
            }
          }
          detail = victim
            ? `Dawn Rocket smashed ${getCharacter(victim.characterId).shortName}`
            : `Rubber-vaulted to ${toAlgebraic(targetSquare)}`;
        }
      }
      break;
    }

    case 'anime-piccolo-grab': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        const pull = getPullStep(actorSquare, targetSquare);
        if (target && pull && !board[pull.row][pull.col]) {
          board[pull.row][pull.col] = maybeAutoPromote({ ...target, hasMoved: true }, pull.row);
          board[targetSquare.row][targetSquare.col] = null;
          lastFrom = targetSquare;
          lastTo = pull;
          detail = `Grabbed ${getCharacter(target.characterId).shortName} closer`;
        }
      }
      break;
    }

    case 'anime-judgment-chain': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
            (e) => !(e.pieceId === target.id && (e.kind === 'shield' || e.kind === 'bulwark'))
          );
          nextEffects.pieceEffects.push({
            pieceId: target.id,
            kind: 'lock',
            expiresOnSide: side,
          });
          detail = `Chain-locked ${getCharacter(target.characterId).shortName}`;
        }
      }
      break;
    }

    case 'anime-kyoka': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
            (e) => !(e.pieceId === target.id && (e.kind === 'shield' || e.kind === 'bulwark'))
          );
          nextEffects.pieceEffects.push({
            pieceId: target.id,
            kind: 'freeze',
            expiresOnSide: side,
          });
          detail = `Hypnotized ${getCharacter(target.characterId).shortName}`;
        }
      }
      break;
    }

    case 'anime-rika-domain': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
            (e) => !(e.pieceId === target.id && (e.kind === 'freeze' || e.kind === 'lock'))
          );
          nextEffects.pieceEffects.push({
            pieceId: target.id,
            kind: 'shield',
            expiresOnSide: side,
          });
          detail = `Rika guarded ${getCharacter(target.characterId).shortName}`;
        }
      }
      break;
    }

    case 'anime-barrier-17': {
      nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
        (e) => !(e.pieceId === actorPiece.id && (e.kind === 'freeze' || e.kind === 'lock'))
      );
      nextEffects.pieceEffects.push({
        pieceId: actorPiece.id,
        kind: 'shield',
        expiresOnSide: side,
      });
      let pushed = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === enemy && p.type !== 'k' && !isPieceProtected(snapshot.effects, p.id)) {
            const dest = getPushDest(actorSquare, { row: nr, col: nc });
            if (dest && !board[dest.row][dest.col]) {
              board[dest.row][dest.col] = maybeAutoPromote({ ...p, hasMoved: true }, dest.row);
              board[nr][nc] = null;
              pushed++;
            }
          }
        }
      }
      detail = `Android Barrier${pushed > 0 ? ` · Repelled ${pushed}` : ''}`;
      break;
    }

    case 'anime-shinra-tensei': {
      let pushed = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === enemy && p.type !== 'k' && !isPieceProtected(snapshot.effects, p.id)) {
            const r1 = nr + dr;
            const c1 = nc + dc;
            const r2 = nr + dr * 2;
            const c2 = nc + dc * 2;
            let dest: SquareCoord | null = null;
            if (inBounds(r1, c1) && !board[r1][c1]) {
              dest =
                inBounds(r2, c2) && !board[r2][c2]
                  ? { row: r2, col: c2 }
                  : { row: r1, col: c1 };
            }
            if (dest) {
              board[dest.row][dest.col] = maybeAutoPromote({ ...p, hasMoved: true }, dest.row);
              board[nr][nc] = null;
              pushed++;
            }
          }
        }
      }
      detail = `Shinra Tensei blasted ${pushed} ${pushed === 1 ? 'enemy' : 'enemies'}`;
      break;
    }

    case 'anime-incinerate': {
      nextEffects.heatRings.push({
        centerRow: actorSquare.row,
        centerCol: actorSquare.col,
        owner: side,
        expiresOnSide: side,
      });
      let pushedPawns = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = actorSquare.row + dr;
          const nc = actorSquare.col + dc;
          if (!inBounds(nr, nc)) continue;
          const p = board[nr][nc];
          if (p && p.side === enemy && p.type === 'p' && !isPieceProtected(snapshot.effects, p.id)) {
            const dest = getPushDest(actorSquare, { row: nr, col: nc });
            if (dest && !board[dest.row][dest.col]) {
              board[dest.row][dest.col] = maybeAutoPromote({ ...p, hasMoved: true }, dest.row);
              board[nr][nc] = null;
              pushedPawns++;
            }
          }
        }
      }
      detail = `Incinerate ring active${pushedPawns > 0 ? ` · Repelled ${pushedPawns}` : ''}`;
      break;
    }

    case 'anime-star-platinum': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          nextEffects.pieceEffects = nextEffects.pieceEffects.filter(
            (e) => !(e.pieceId === target.id && (e.kind === 'shield' || e.kind === 'bulwark'))
          );
          nextEffects.pieceEffects.push({
            pieceId: target.id,
            kind: 'freeze',
            expiresOnSide: side,
          });
          const dest = getPushDest(actorSquare, targetSquare);
          if (dest && !board[dest.row][dest.col]) {
            board[dest.row][dest.col] = maybeAutoPromote({ ...target, hasMoved: true }, dest.row);
            board[targetSquare.row][targetSquare.col] = null;
            lastFrom = targetSquare;
            lastTo = dest;
          }
          detail = `ORA barrage stunned ${getCharacter(target.characterId).shortName}`;
        }
      }
      break;
    }

    case 'anime-za-warudo': {
      if (targetSquare) {
        const target = board[targetSquare.row][targetSquare.col];
        if (target) {
          if (target.type === 'p') {
            recordCapture(target);
            board[targetSquare.row][targetSquare.col] = null;
            lastTo = targetSquare;
            detail = `Knife-stopped ${getCharacter(target.characterId).shortName}`;
          } else {
            nextEffects.pieceEffects.push({
              pieceId: target.id,
              kind: 'freeze',
              expiresOnSide: side,
            });
            const dest = getPushDest(actorSquare, targetSquare);
            if (dest && !board[dest.row][dest.col]) {
              board[dest.row][dest.col] = maybeAutoPromote({ ...target, hasMoved: true }, dest.row);
              board[targetSquare.row][targetSquare.col] = null;
              lastFrom = targetSquare;
              lastTo = dest;
            }
            detail = `Time-stopped ${getCharacter(target.characterId).shortName}`;
          }
        }
      }
      break;
    }

    case 'anime-serious-punch': {
      if (targetSquare) {
        const victim = board[targetSquare.row][targetSquare.col];
        if (victim) {
          if (victim.type === 'p' || victim.type === 'n' || victim.type === 'b') {
            recordCapture(victim);
            board[targetSquare.row][targetSquare.col] = null;
            lastTo = targetSquare;
            detail = `One-punched ${getCharacter(victim.characterId).shortName}`;
          } else {
            const dest = getPushDest(actorSquare, targetSquare);
            if (dest && !board[dest.row][dest.col]) {
              board[dest.row][dest.col] = maybeAutoPromote(
                { ...victim, hasMoved: true },
                dest.row
              );
              board[targetSquare.row][targetSquare.col] = null;
              lastFrom = targetSquare;
              lastTo = dest;
              detail = `Blasted ${getCharacter(victim.characterId).shortName} back`;
            }
          }
        }
      }
      break;
    }
  }

  const nextCharges = {
    ...snapshot.charges,
    [side]: Math.max(0, snapshot.charges[side] - ABILITY_CHARGE_COST),
  };

  // Abilities stay reusable whenever your team has 3 Charge again
  const nextUsedKeys = { ...snapshot.usedAbilityKeys };

  // Any ability that captures, kills, moves a piece via movement/airlift, or revives consumes the turn!
  const endsTurn = isAbilityTurnEnding(
    actorPiece.characterId,
    Boolean(capturedCharId),
    abilityEndsTurn
  );
  const nextCastling = reconcileCastlingRights(board, snapshot.castling);
  const finalEffects = endsTurn ? pruneEffectsForTurn(nextEffects, nextTurn) : nextEffects;
  const finalTurn: Side = endsTurn ? nextTurn : side;
  const finalEnPassant: SquareCoord | null = endsTurn ? null : snapshot.enPassantTarget;
  const finalFullMove =
    endsTurn && side === 'green' ? snapshot.fullMoveNumber + 1 : snapshot.fullMoveNumber;

  const posKey = serializePositionKey(board, finalTurn, nextCastling, finalEnPassant);
  const nextPositionCounts = {
    ...snapshot.positionCounts,
    [posKey]: (snapshot.positionCounts[posKey] ?? 0) + 1,
  };

  const kingOutcome = checkKingCapturedOutcome(board);
  const givesCheck = kingOutcome ? false : isInCheck(board, enemy, finalEffects);
  const enemyLegal = kingOutcome
    ? []
    : getLegalMoves(board, enemy, nextCastling, finalEnPassant, finalEffects);
  const isCheckmate = !kingOutcome && givesCheck && enemyLegal.length === 0;

  let outcome: GameOutcome | null = kingOutcome;
  if (!outcome) {
    if (isCheckmate) {
      outcome = { winner: side, reason: 'checkmate' };
    } else if (endsTurn && enemyLegal.length === 0) {
      outcome = { winner: null, reason: 'stalemate' };
    } else if (!endsTurn) {
      const ownLegal = getLegalMoves(board, side, nextCastling, finalEnPassant, finalEffects);
      if (ownLegal.length === 0) {
        outcome = isInCheck(board, side, finalEffects)
          ? { winner: enemy, reason: 'checkmate' }
          : { winner: null, reason: 'stalemate' };
      }
    }
    if (!outcome && isInsufficientMaterial(board)) {
      outcome = { winner: null, reason: 'insufficient-material' };
    }
  }

  const recorded: RecordedMove = {
    ply: snapshot.history.length + 1,
    side,
    san: `${ability.name.split(' ')[0]}*${capturedCharId ? 'x' : ''}${givesCheck ? (isCheckmate ? '#' : '+') : ''}`,
    from: lastFrom,
    to: lastTo,
    pieceType: actorPiece.type,
    characterId: actorPiece.characterId,
    capturedCharacterId: capturedCharId,
    isCheck: givesCheck,
    isCheckmate,
    isCapture: Boolean(capturedCharId),
    isCastle: false,
    isPromotion: false,
    isAbility: true,
    abilityName: ability.name,
  };

  const nextCosmicKills = {
    white: snapshot.cosmicKills?.white ?? 0,
    green: snapshot.cosmicKills?.green ?? 0,
  };
  if (abilityKillCount > 0) {
    nextCosmicKills[side] += abilityKillCount;
  }

  return {
    board,
    turn: finalTurn,
    castling: nextCastling,
    enPassantTarget: finalEnPassant,
    halfMoveClock: capturedCharId || actorPiece.type === 'p' ? 0 : snapshot.halfMoveClock,
    fullMoveNumber: finalFullMove,
    positionCounts: nextPositionCounts,
    history: [...snapshot.history, recorded],
    capturedByWhite,
    capturedByGreen,
    lastMove: { from: lastFrom, to: lastTo },
    outcome,
    charges: nextCharges,
    cosmicKills: nextCosmicKills,
    usedAbilityKeys: nextUsedKeys,
    effects: finalEffects,
    lastAbilityBanner: {
      side,
      characterId: actorPiece.characterId,
      abilityName: ability.name,
      detail: endsTurn
        ? `${detail || ability.shortDesc} · Turn ended`
        : `${detail || ability.shortDesc} · Still ${side === 'white' ? 'White' : 'Green'}'s turn`,
    },
  };
}

/**
 * Picks a smart, tactically verified signature ability for the Green AI
 * using the full reply-checked ability hint engine.
 */
export function evaluateAiAbilityHint(
  snapshot: GameSnapshot,
  difficulty: Difficulty = 'tactician'
): AbilityHint | null {
  if (snapshot.turn !== 'green' || snapshot.charges.green < ABILITY_CHARGE_COST) return null;
  const hints = suggestAbilityHints(snapshot, 'green');
  if (hints.length === 0) return null;

  const minScore = difficulty === 'recruit' ? 88 : difficulty === 'tactician' ? 102 : 112;
  const viable = hints.filter((h) => h.score >= minScore);
  if (viable.length === 0) return null;

  if (difficulty === 'recruit' && viable.length > 1 && Math.random() < 0.35) {
    return viable[1];
  }
  return viable[0];
}

export function chooseAiAbilityAction(
  snapshot: GameSnapshot,
  difficulty: Difficulty = 'tactician'
): AbilityAction | null {
  const hint = evaluateAiAbilityHint(snapshot, difficulty);
  if (!hint) return null;
  return {
    actorSquare: hint.actorSquare,
    actorPiece: hint.actorPiece,
    ability: hint.ability,
    targetSquare: hint.targetSquare,
    destinationSquare: hint.destinationSquare,
  };
}

export interface AbilityHint {
  actorSquare: SquareCoord;
  actorPiece: Piece;
  ability: AbilityDef;
  targetSquare?: SquareCoord;
  destinationSquare?: SquareCoord;
  targetPiece?: Piece | null;
  strategy: 'attack' | 'defense';
  tag: string;
  headline: string;
  stepByStep: string;
  reason: string;
  score: number;
  evalScore?: number; // oriented centipawns for `side` after opponent tactical reply check
}

function findInstantAffectedSquare(
  snapshot: GameSnapshot,
  actorSquare: SquareCoord,
  actorPiece: Piece,
  simBoard: BoardGrid
): { targetSquare?: SquareCoord; targetPiece?: Piece | null; removedCount: number; movedCount: number } {
  const enemy = oppositeSide(actorPiece.side);
  let targetSquare: SquareCoord | undefined;
  let targetPiece: Piece | null = null;
  let removedCount = 0;
  let movedCount = 0;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const prev = snapshot.board[r][c];
      const next = simBoard[r][c];
      if (prev && prev.side === enemy && (!next || next.id !== prev.id)) {
        if (!targetPiece || PIECE_VALUES[prev.type] > PIECE_VALUES[targetPiece.type]) {
          targetSquare = { row: r, col: c };
          targetPiece = prev;
        }
        let survived = false;
        for (let nr = 0; nr < 8 && !survived; nr++) {
          for (let nc = 0; nc < 8; nc++) {
            if (simBoard[nr][nc]?.id === prev.id) {
              survived = true;
              break;
            }
          }
        }
        if (survived) movedCount++;
        else removedCount++;
      }
    }
  }

  if (!targetSquare) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (simBoard[r][c]?.id === actorPiece.id && (r !== actorSquare.row || c !== actorSquare.col)) {
          targetSquare = { row: r, col: c };
          break;
        }
      }
    }
  }

  return { targetSquare, targetPiece, removedCount, movedCount };
}

function countAttackedMaterial(
  board: BoardGrid,
  side: Side,
  effects: GameSnapshot['effects']
): number {
  const enemy = oppositeSide(side);
  let risk = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p || p.side !== side || p.type === 'k') continue;
      if (isSquareAttacked(board, { row: r, col: c }, enemy, effects)) {
        const defended = isSquareAttacked(board, { row: r, col: c }, side, effects);
        risk += defended ? PIECE_VALUES[p.type] * 0.45 : PIECE_VALUES[p.type] * 1.15;
      }
    }
  }
  return risk;
}

function isBlockingKingOrQueenLine(
  board: BoardGrid,
  tile: SquareCoord,
  side: Side
): boolean {
  const enemy = oppositeSide(side);
  const dirs = [
    [-1, 0], [1, 0], [0, -1], [0, 1],
    [-1, -1], [-1, 1], [1, -1], [1, 1],
  ];
  for (let i = 0; i < dirs.length; i++) {
    const [dr, dc] = dirs[i];
    let seesHighValueAlly = false;
    let seesEnemySlider = false;
    let r = tile.row + dr;
    let c = tile.col + dc;
    while (inBounds(r, c)) {
      const p = board[r][c];
      if (p) {
        if (p.side === side && (p.type === 'k' || p.type === 'q' || p.type === 'r')) {
          seesHighValueAlly = true;
        }
        break;
      }
      r += dr;
      c += dc;
    }
    r = tile.row - dr;
    c = tile.col - dc;
    while (inBounds(r, c)) {
      const p = board[r][c];
      if (p) {
        const isOrtho = dr === 0 || dc === 0;
        if (
          p.side === enemy &&
          (p.type === 'q' || (isOrtho && p.type === 'r') || (!isOrtho && p.type === 'b'))
        ) {
          seesEnemySlider = true;
        }
        break;
      }
      r -= dr;
      c -= dc;
    }
    if (seesHighValueAlly && seesEnemySlider) return true;
  }
  return false;
}

function buildHintCopy(
  actorPiece: Piece,
  actorSquare: SquareCoord,
  ability: AbilityDef,
  reason: string,
  targetSquare?: SquareCoord,
  targetPiece?: Piece | null,
  destinationSquare?: SquareCoord
): { headline: string; stepByStep: string } {
  const actorName = getCharacter(actorPiece.characterId).name;
  const actorSqLabel = toAlgebraic(actorSquare);
  const targetSqLabel = targetSquare ? toAlgebraic(targetSquare) : null;
  const destSqLabel = destinationSquare ? toAlgebraic(destinationSquare) : null;
  const targetName = targetPiece ? getCharacter(targetPiece.characterId).name : null;

  if (ability.kind === 'instant') {
    if (targetName && targetSqLabel) {
      return {
        headline: `${actorName}: ${ability.name} on ${targetName} (${targetSqLabel})`,
        stepByStep: `${reason} Click "Use Ability" to trigger instantly.`,
      };
    }
    if (destSqLabel || targetSqLabel) {
      const sq = destSqLabel ?? targetSqLabel;
      return {
        headline: `${actorName}: ${ability.name} → ${sq}`,
        stepByStep: `${reason} Select ${actorName} (${actorSqLabel}) and click "Use Ability".`,
      };
    }
    return {
      headline: `${actorName}: ${ability.name}`,
      stepByStep: `${reason} Click "Use Ability" with ${actorName} (${actorSqLabel}).`,
    };
  }

  if (ability.kind === 'two-step' && targetSqLabel && destSqLabel) {
    return {
      headline: `${actorName}: ${ability.name} (${targetName ?? targetSqLabel} → ${destSqLabel})`,
      stepByStep: `${reason} 1. Use Ability  2. ${targetName ?? targetSqLabel} (${targetSqLabel})  3. ${destSqLabel}.`,
    };
  }

  if (targetName && targetSqLabel) {
    const isEnemy = targetPiece && targetPiece.side !== actorPiece.side;
    const prep = isEnemy ? 'on' : 'on ally';
    return {
      headline: `${actorName}: ${ability.name} ${prep} ${targetName} (${targetSqLabel})`,
      stepByStep: `${reason} 1. Use Ability  2. Click ${targetName} (${targetSqLabel}).`,
    };
  }

  if (targetSqLabel) {
    return {
      headline: `${actorName}: ${ability.name} → ${targetSqLabel}`,
      stepByStep: `${reason} 1. Use Ability  2. Click ${targetSqLabel}.`,
    };
  }

  return {
    headline: `${actorName}: ${ability.name}`,
    stepByStep: `${reason} Select ${actorName} (${actorSqLabel}) and click "Use Ability".`,
  };
}

/**
 * Evaluates all legal ability plays across both Attack and Defense strategies
 * (check escapes, free captures, hanging-ally saves, slider barriers, stun lockdowns,
 * push/pull traps, and safe repositions) and returns top distinct options.
 */
export function suggestAbilityHints(
  snapshot: GameSnapshot,
  side: Side = snapshot.turn
): AbilityHint[] {
  if (snapshot.turn !== side || snapshot.charges[side] < ABILITY_CHARGE_COST) return [];
  const enemy = oppositeSide(side);
  const currentlyInCheck = isInCheck(snapshot.board, side, snapshot.effects);
  const riskBefore = countAttackedMaterial(snapshot.board, side, snapshot.effects);
  const enemyKingSq = findKing(snapshot.board, enemy);
  const enemyCaptureOriginsBefore = new Set<number>();
  for (const m of getLegalMoves(
    snapshot.board,
    enemy,
    snapshot.castling,
    snapshot.enPassantTarget,
    snapshot.effects
  )) {
    if (m.captured) {
      enemyCaptureOriginsBefore.add(m.from.row * 8 + m.from.col);
    }
  }

  const candidates: AbilityHint[] = [];

  const consider = (
    actorSquare: SquareCoord,
    actorPiece: Piece,
    ability: AbilityDef,
    targetSquare?: SquareCoord,
    destinationSquare?: SquareCoord
  ) => {
    const action: AbilityAction = {
      actorSquare,
      actorPiece,
      ability,
      targetSquare,
      destinationSquare,
    };
    const sim = executeAbility(snapshot, action);
    if (isInCheck(sim.board, side, sim.effects)) return;

    const riskAfter = countAttackedMaterial(sim.board, side, sim.effects);
    const riskSaved = riskBefore - riskAfter;

    let score = 0;
    let strategy: 'attack' | 'defense' = 'attack';
    let tag = 'Attack · Power';
    let reason = 'Creates a tactical edge.';
    let displayTarget = targetSquare;
    let displayTargetPiece: Piece | null = targetSquare
      ? snapshot.board[targetSquare.row][targetSquare.col]
      : null;

    if (sim.outcome?.winner === side) {
      score += 1200;
      strategy = 'attack';
      tag = 'Attack · Checkmate';
      reason = 'Delivers Checkmate!';
    } else if (currentlyInCheck) {
      score += 360;
      strategy = 'defense';
      tag = 'Defense · Check Escape';
      reason = 'Escapes Check immediately!';
    } else if (isInCheck(sim.board, enemy, sim.effects)) {
      score += 160;
      strategy = 'attack';
      tag = 'Attack · Check';
      reason = 'Puts enemy King in Check!';
    }

    const mechId = resolveMechanicId(actorPiece.characterId);

    if (ability.kind === 'instant') {
      const impact = findInstantAffectedSquare(snapshot, actorSquare, actorPiece, sim.board);
      if (impact.targetSquare) displayTarget = impact.targetSquare;
      if (impact.targetPiece) displayTargetPiece = impact.targetPiece;

      if (impact.removedCount > 0 && impact.targetPiece) {
        const val = PIECE_VALUES[impact.targetPiece.type];
        score += 130 + val * 30 * impact.removedCount;
        strategy = 'attack';
        tag = 'Attack · Free Strike';
        reason = `Free removal (+${val} material)!`;
      } else if (impact.movedCount > 0 && impact.targetPiece) {
        score += 66 + impact.movedCount * 24 + Math.max(0, riskSaved * 14);
        strategy = riskSaved > 0.8 ? 'defense' : 'attack';
        tag = riskSaved > 0.8 ? 'Defense · Repel' : 'Attack · Disrupt';
        reason =
          riskSaved > 0.8
            ? `Pushes attackers back & saves material!`
            : `Knocks back ${impact.movedCount} adjacent ${impact.movedCount === 1 ? 'enemy' : 'enemies'}.`;
      } else if (mechId === 'ant-man' && impact.targetSquare) {
        const safe = !isSquareAttacked(sim.board, impact.targetSquare, enemy, sim.effects);
        score += safe ? 58 : 14;
        strategy = 'attack';
        tag = 'Attack · Slip';
        reason = safe
          ? 'Slips past blocker safely to attack.'
          : 'Aggressive slip (watch enemy counters).';
      } else if (mechId === 'ark-role') {
        const newlyShieldedThreatened: string[] = [];
        let newlyShieldedCount = 0;
        let cleansedCount = 0;
        let newlyFrozenThreatValue = 0;
        let newlyLockedThreatValue = 0;
        let threateningEnemyStopped = false;
        let threatenedAllySavedByShield = false;

        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const pAfter = sim.board[r][c];
            if (!pAfter) continue;
            if (pAfter.side === side) {
              const wasProtected = isPieceProtected(snapshot.effects, pAfter.id);
              const isProtectedNow = isPieceProtected(sim.effects, pAfter.id);
              if (!wasProtected && isProtectedNow) {
                newlyShieldedCount++;
                const sq = { row: r, col: c };
                if (isSquareAttacked(snapshot.board, sq, enemy, snapshot.effects)) {
                  threatenedAllySavedByShield = true;
                  newlyShieldedThreatened.push(getCharacter(pAfter.characterId).shortName);
                }
              }
              const wasDebuffed =
                isPieceFrozen(snapshot.effects, pAfter.id) ||
                isPieceLocked(snapshot.effects, pAfter.id);
              const isDebuffedNow =
                isPieceFrozen(sim.effects, pAfter.id) || isPieceLocked(sim.effects, pAfter.id);
              if (wasDebuffed && !isDebuffedNow) {
                cleansedCount++;
              }
            } else {
              const wasDisabled =
                isPieceFrozen(snapshot.effects, pAfter.id) ||
                isPieceLocked(snapshot.effects, pAfter.id);
              const isFrozenNow = isPieceFrozen(sim.effects, pAfter.id);
              const isLockedNow = isPieceLocked(sim.effects, pAfter.id);
              if (!wasDisabled && (isFrozenNow || isLockedNow)) {
                const v = PIECE_VALUES[pAfter.type];
                if (isFrozenNow) newlyFrozenThreatValue += v;
                else newlyLockedThreatValue += v;
                if (enemyCaptureOriginsBefore.has(r * 8 + c)) {
                  threateningEnemyStopped = true;
                }
              }
            }
          }
        }

        const heatAdded = sim.effects.heatRings.length > snapshot.effects.heatRings.length;
        const threatened = isSquareAttacked(snapshot.board, actorSquare, enemy, snapshot.effects);

        if (newlyFrozenThreatValue > 0 || newlyLockedThreatValue > 0) {
          strategy = threateningEnemyStopped || threatenedAllySavedByShield ? 'defense' : 'attack';
          tag = threateningEnemyStopped ? 'Defense · Lockdown' : 'Attack · Disrupt';
          score +=
            56 +
            (newlyFrozenThreatValue + newlyLockedThreatValue * 0.75) * 14 +
            (threateningEnemyStopped ? 52 : 0) +
            (threatenedAllySavedByShield ? 48 : 0) +
            cleansedCount * 22;
          reason = threateningEnemyStopped
            ? 'Freezes/locks dangerous attackers & protects allies!'
            : 'Disables adjacent enemies while bracing.';
        } else if (threatenedAllySavedByShield || threatened) {
          strategy = 'defense';
          tag = newlyShieldedCount > 1 ? 'Defense · Sanctuary' : 'Defense · Bastion';
          score += 104 + newlyShieldedThreatened.length * 30 + cleansedCount * 24 + (heatAdded ? 12 : 0);
          reason =
            newlyShieldedThreatened.length > 0
              ? `Shields ${newlyShieldedThreatened.slice(0, 2).join(', ')} from capture!`
              : `Braces ${getCharacter(actorPiece.characterId).shortName} against incoming attack!`;
        } else {
          strategy = 'defense';
          tag = 'Defense · Ward';
          score += 30 + newlyShieldedCount * 10 + cleansedCount * 24 + (heatAdded ? 12 : 0);
          reason =
            cleansedCount > 0
              ? 'Cleanses stun/lock effects & shields allies.'
              : 'Raises protective ward (best when allies are threatened).';
        }
      } else if (
        mechId === 'the-thing' ||
        mechId === 'bucky-barnes' ||
        mechId === 'black-panther' ||
        mechId === 'red-guardian' ||
        mechId === 'anime-barrier-17' ||
        mechId === 'odin' ||
        (actorPiece.type === 'r' &&
          (mechId === 'thanos' ||
            mechId === 'infinity-ultron' ||
            mechId === 'god-emperor-doom' ||
            mechId === 'knull' ||
            mechId === 'venom'))
      ) {
        const threatened = isSquareAttacked(snapshot.board, actorSquare, enemy, snapshot.effects);
        strategy = 'defense';
        tag =
          mechId === 'bucky-barnes'
            ? 'Defense · Counter Trap'
            : mechId === 'odin'
            ? 'Defense · Royal Aegis'
            : 'Defense · Shield';
        if (threatened) {
          score += 102 + PIECE_VALUES[actorPiece.type] * 14;
          reason = `Protects ${getCharacter(actorPiece.characterId).shortName} from attack!`;
        } else {
          score += mechId === 'odin' || mechId === 'red-guardian' ? 44 : 24;
          reason = 'Defensive brace (better when threatened).';
        }
      } else if (mechId === 'human-torch' || mechId === 'anime-incinerate') {
        let nearbyPawns = 0;
        let urgentPawn = false;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const nr = actorSquare.row + dr;
            const nc = actorSquare.col + dc;
            if (inBounds(nr, nc)) {
              const p = snapshot.board[nr][nc];
              if (p && p.side === enemy && p.type === 'p') {
                nearbyPawns++;
                if ((enemy === 'green' && nr >= 5) || (enemy === 'white' && nr <= 2)) {
                  urgentPawn = true;
                }
              }
            }
          }
        }
        strategy = 'defense';
        tag = 'Defense · Flame Barrier';
        score += 26 + nearbyPawns * 20 + (urgentPawn ? 30 : 0);
        reason = urgentPawn
          ? 'Blocks an advancing pawn near promotion!'
          : nearbyPawns > 0
          ? `Blocks ${nearbyPawns} nearby enemy pawn${nearbyPawns > 1 ? 's' : ''}!`
          : 'Controls adjacent pawn lanes.';
      }
    } else if (ability.kind === 'two-step' && targetSquare && destinationSquare) {
      const ally = snapshot.board[targetSquare.row][targetSquare.col];
      const allyThreatenedBefore = isSquareAttacked(snapshot.board, targetSquare, enemy, snapshot.effects);
      const allyThreatenedAfter = isSquareAttacked(sim.board, destinationSquare, enemy, sim.effects);
      const destAdvance = side === 'white' ? 7 - destinationSquare.row : destinationSquare.row;

      if (ally && allyThreatenedBefore && !allyThreatenedAfter) {
        score += 116 + PIECE_VALUES[ally.type] * 18;
        strategy = 'defense';
        tag = 'Defense · Rescue';
        reason = `Rescues ${getCharacter(ally.characterId).shortName} from capture!`;
      } else if (!allyThreatenedAfter) {
        score += 48 + destAdvance * 6 + Math.max(0, riskSaved * 10);
        strategy = 'attack';
        tag = 'Attack · Reposition';
        if (enemyKingSq) {
          const distBefore =
            Math.abs(enemyKingSq.row - targetSquare.row) +
            Math.abs(enemyKingSq.col - targetSquare.col);
          const distAfter =
            Math.abs(enemyKingSq.row - destinationSquare.row) +
            Math.abs(enemyKingSq.col - destinationSquare.col);
          if (distAfter < distBefore) {
            score += 18;
            reason = `Moves ${ally ? getCharacter(ally.characterId).shortName : 'ally'} closer to enemy King safely.`;
          } else {
            reason = `Repositions ${ally ? getCharacter(ally.characterId).shortName : 'ally'} to a stronger tile.`;
          }
        }
      } else {
        score += 12;
        strategy = 'attack';
        tag = 'Attack · Risky Leap';
        reason = 'Aggressive reposition (landing tile is attacked).';
      }
    } else {
      const victim = targetSquare ? snapshot.board[targetSquare.row][targetSquare.col] : null;
      const isEnemyTarget = Boolean(victim && victim.side === enemy);

      if (isEnemyTarget && victim) {
        let survived = false;
        let newTargetSq: SquareCoord | null = null;
        for (let r = 0; r < 8 && !survived; r++) {
          for (let c = 0; c < 8; c++) {
            if (sim.board[r][c]?.id === victim.id) {
              survived = true;
              newTargetSq = { row: r, col: c };
              break;
            }
          }
        }
        const val = PIECE_VALUES[victim.type];
        if (!survived) {
          score += 138 + val * 32;
          strategy = 'attack';
          tag = 'Attack · Eliminate';
          reason = `Captures ${getCharacter(victim.characterId).shortName} (+${val}) — ends turn!`;
        } else if (
          mechId === 'professor-x' ||
          mechId === 'yelena' ||
          mechId === 'sentinel' ||
          mechId === 'witch-emerald' ||
          mechId === 'ultron' ||
          mechId === 'kate-bishop' ||
          mechId === 'us-agent' ||
          mechId === 'cassandra-nova' ||
          mechId === 'black-widow' ||
          mechId === 'anime-tsukuyomi' ||
          mechId === 'anime-judgment-chain' ||
          mechId === 'anime-kyoka' ||
          mechId === 'anime-star-platinum' ||
          mechId === 'anime-za-warudo' ||
          mechId === 'anime-rasenshuriken' ||
          (mechId === 'ark-role' &&
            (isPieceFrozen(sim.effects, victim.id) || isPieceLocked(sim.effects, victim.id)))
        ) {
          const victimCanAttackUs = enemyCaptureOriginsBefore.has(
            targetSquare!.row * 8 + targetSquare!.col
          );
          const victimUndefended = !isSquareAttacked(
            snapshot.board,
            targetSquare!,
            enemy,
            snapshot.effects
          );
          const weAttackVictim = isSquareAttacked(
            snapshot.board,
            targetSquare!,
            side,
            snapshot.effects
          );
          score +=
            68 +
            val * 16 +
            (victimCanAttackUs ? 55 : 0) +
            (victimUndefended && weAttackVictim ? 24 : 0);
          strategy = victimCanAttackUs ? 'defense' : 'attack';
          tag = victimCanAttackUs ? 'Defense · Lockdown' : 'Attack · Freeze';
          reason = victimCanAttackUs
            ? `Stops ${getCharacter(victim.characterId).shortName}'s capture threat!`
            : `Shuts down high-value ${getCharacter(victim.characterId).shortName}!`;
        } else {
          // Push / pull / enchant — check if displaced onto a square we attack!
          const exposedTrap =
            Boolean(newTargetSq) &&
            isSquareAttacked(sim.board, newTargetSq!, side, sim.effects) &&
            !isSquareAttacked(sim.board, newTargetSq!, enemy, sim.effects);
          score += 50 + val * 12 + Math.max(0, riskSaved * 18) + (exposedTrap ? 48 : 0);
          strategy = riskSaved > 0.8 && !exposedTrap ? 'defense' : 'attack';
          tag = exposedTrap
            ? 'Attack · Trap Pull'
            : riskSaved > 0.8
            ? 'Defense · Disrupt'
            : 'Attack · Displace';
          reason = exposedTrap
            ? `Pulls ${getCharacter(victim.characterId).shortName} into free capture range!`
            : riskSaved > 0.8
            ? `Disrupts ${getCharacter(victim.characterId).shortName} & saves material!`
            : `Forces ${getCharacter(victim.characterId).shortName} out of position.`;
        }
      } else if (
        mechId === 'ark-role' &&
        targetSquare &&
        !victim &&
        sim.board[targetSquare.row][targetSquare.col] &&
        sim.board[targetSquare.row][targetSquare.col]!.id !== actorPiece.id
      ) {
        // Oasisaur Revive onto empty square!
        const revived = sim.board[targetSquare.row][targetSquare.col]!;
        strategy = 'defense';
        tag = 'Defense · Oasis Revival';
        score += 145 + PIECE_VALUES[revived.type] * 28;
        reason = `Revives fallen ${getCharacter(revived.characterId).shortName} with Sanctuary Shield!`;
      } else if (
        mechId === 'ark-role' &&
        targetSquare &&
        victim &&
        victim.side === side &&
        sim.board[actorSquare.row][actorSquare.col]?.id !== actorPiece.id
      ) {
        // ARK Rescue / Bodyguard / Relay Swap with friendly piece!
        const actorAttacked = isSquareAttacked(snapshot.board, actorSquare, enemy, snapshot.effects);
        const allyAttacked = isSquareAttacked(snapshot.board, targetSquare, enemy, snapshot.effects);
        const allySafeAfter = !isSquareAttacked(sim.board, actorSquare, enemy, sim.effects);
        const actorSafeAfter = !isSquareAttacked(sim.board, targetSquare, enemy, sim.effects);
        const isFortress = ARK_META[actorPiece.characterId]?.archetype === 'fortress-bastion';
        if (allyAttacked && (allySafeAfter || isFortress)) {
          strategy = 'defense';
          tag = isFortress ? 'Defense · Bodyguard' : 'Defense · Rescue Swap';
          score += 118 + PIECE_VALUES[victim.type] * 18;
          reason = isFortress
            ? `Takes the hit in Bulwark shell to rescue ${getCharacter(victim.characterId).shortName}!`
            : `Swaps ${getCharacter(victim.characterId).shortName} out of capture & shields it!`;
        } else if (actorAttacked && actorSafeAfter) {
          strategy = 'defense';
          tag = 'Defense · Safe Swap';
          score += 106 + PIECE_VALUES[actorPiece.type] * 14;
          reason = `Escapes capture by swapping with ${getCharacter(victim.characterId).shortName}!`;
        } else {
          strategy = 'defense';
          tag = 'Defense · Shield Swap';
          score += 42;
          reason = `Repositions & shields ${getCharacter(victim.characterId).shortName}.`;
        }
      } else if (
        mechId === 'ark-role' &&
        targetSquare &&
        victim &&
        victim.side === side
      ) {
        // ARK Healer / Sanctuary / Convoy / Fortress Ward on ally (may shield cluster + cleanse!)
        let threatenedSavedCount = 0;
        let savedVal = 0;
        let cleansedCount = 0;
        let shieldedCount = 0;
        const savedNames: string[] = [];
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const pAfter = sim.board[r][c];
            if (!pAfter || pAfter.side !== side) continue;
            if (!isPieceProtected(snapshot.effects, pAfter.id) && isPieceProtected(sim.effects, pAfter.id)) {
              shieldedCount++;
              if (isSquareAttacked(snapshot.board, { row: r, col: c }, enemy, snapshot.effects)) {
                threatenedSavedCount++;
                savedVal += PIECE_VALUES[pAfter.type];
                savedNames.push(getCharacter(pAfter.characterId).shortName);
              }
            }
            const wasDebuffed =
              isPieceFrozen(snapshot.effects, pAfter.id) || isPieceLocked(snapshot.effects, pAfter.id);
            const isDebuffedNow =
              isPieceFrozen(sim.effects, pAfter.id) || isPieceLocked(sim.effects, pAfter.id);
            if (wasDebuffed && !isDebuffedNow) cleansedCount++;
          }
        }
        strategy = 'defense';
        tag = shieldedCount > 1 ? 'Defense · Sanctuary Heal' : 'Defense · Shield Ward';
        if (threatenedSavedCount > 0) {
          score += 108 + savedVal * 18 + cleansedCount * 22;
          reason = `Shields threatened ${savedNames.slice(0, 2).join(' & ')} from capture!`;
        } else if (cleansedCount > 0) {
          score += 82 + cleansedCount * 22;
          reason = `Cleanses freeze/lock & shields ${getCharacter(victim.characterId).shortName}!`;
        } else {
          score += 24 + shieldedCount * 8 + PIECE_VALUES[victim.type] * 4;
          reason = `Shields ${getCharacter(victim.characterId).shortName}${shieldedCount > 1 ? ` + ${shieldedCount - 1} allies` : ''} next turn.`;
        }
      } else if (
        (mechId === 'sue-storm' ||
          mechId === 'the-ancient-one' ||
          mechId === 'anime-wood-style' ||
          (mechId === 'ark-role' &&
            sim.effects.forceFields.length > snapshot.effects.forceFields.length)) &&
        targetSquare
      ) {
        const blocksThreat = isBlockingKingOrQueenLine(snapshot.board, targetSquare, side);
        strategy = 'defense';
        tag = 'Defense · Barricade';
        score += blocksThreat ? 124 : 42;
        reason = blocksThreat
          ? 'Raises barricade blocking an enemy slider line toward your King/Queen!'
          : 'Shuts down an enemy sliding lane with a barricade.';
      } else if (
        mechId === 'captain-america' ||
        mechId === 'wong' ||
        mechId === 'anime-rika-domain'
      ) {
        strategy = 'defense';
        tag = 'Defense · Shield';
        if (victim && targetSquare) {
          const isThreatened = isSquareAttacked(
            snapshot.board,
            targetSquare,
            enemy,
            snapshot.effects
          );
          if (isThreatened) {
            score += 112 + PIECE_VALUES[victim.type] * 20;
            reason = `Saves ${getCharacter(victim.characterId).shortName} from capture!`;
          } else {
            score += 28 + PIECE_VALUES[victim.type] * 5;
            reason = `Guards ${getCharacter(victim.characterId).shortName} next turn.`;
          }
        }
      } else if (
        mechId === 'dr-doom' &&
        targetSquare &&
        snapshot.board[targetSquare.row][targetSquare.col]?.side === enemy
      ) {
        const victim = snapshot.board[targetSquare.row][targetSquare.col]!;
        strategy = 'attack';
        tag = currentlyInCheck ? 'Defense · Doomblast Escape' : 'Attack · Doomblast';
        score += (currentlyInCheck ? 360 : 85) + PIECE_VALUES[victim.type] * 18;
        reason = currentlyInCheck
          ? `Witches fallen — Doomblast eliminates ${getCharacter(victim.characterId).shortName} to break Check!`
          : `Witches fallen — Doomblast vaporizes ${getCharacter(victim.characterId).shortName} within 2 squares.`;
      } else if (
        mechId === 'dr-doom' ||
        mechId === 'scarlet-witch' ||
        mechId === 'witch-heliodor' ||
        mechId === 'deadpool' ||
        mechId === 'loki-normal' ||
        mechId === 'anime-amenotejikara' ||
        mechId === 'anime-shadow-exchange'
      ) {
        const actorAttacked = isSquareAttacked(snapshot.board, actorSquare, enemy, snapshot.effects);
        if (currentlyInCheck) {
          score += 340;
          strategy = 'defense';
          tag = 'Defense · Swap Escape';
          reason = 'Escapes Check cleanly!';
        } else if (
          actorAttacked &&
          targetSquare &&
          !isSquareAttacked(sim.board, targetSquare, enemy, sim.effects)
        ) {
          score += 118;
          strategy = 'defense';
          tag = 'Defense · Safe Swap';
          reason = `Escapes attack by swapping to safety!`;
        } else {
          score += 26;
          strategy = 'attack';
          tag = 'Attack · Ambush Swap';
          reason = 'Repositions your piece for a surprise attack.';
        }
      } else if (targetSquare) {
        const actorAttackedBefore = isSquareAttacked(
          snapshot.board,
          actorSquare,
          enemy,
          snapshot.effects
        );
        const destAttackedAfter = isSquareAttacked(sim.board, targetSquare, enemy, sim.effects);
        const advance = side === 'white' ? 7 - targetSquare.row : targetSquare.row;
        const centerBonus =
          4 - (Math.abs(3.5 - targetSquare.col) + Math.abs(3.5 - targetSquare.row)) * 0.5;

        if (actorAttackedBefore && !destAttackedAfter) {
          score += 104 + PIECE_VALUES[actorPiece.type] * 14;
          strategy = 'defense';
          tag = 'Defense · Escape Leap';
          reason = `Escapes danger safely to ${toAlgebraic(targetSquare)} — ends turn!`;
        } else if (!destAttackedAfter) {
          score += 44 + advance * 5 + centerBonus * 4 + Math.max(0, riskSaved * 10);
          strategy = 'attack';
          tag = 'Attack · Strike Leap';
          reason = `Takes a strong, safe square on ${toAlgebraic(targetSquare)} — ends turn.`;
        } else {
          score += 10;
          strategy = 'attack';
          tag = 'Attack · Risky Leap';
          reason = 'Warning: landing tile is attacked.';
        }
      }
    }

    if (score < 38) return;

    const { headline, stepByStep } = buildHintCopy(
      actorPiece,
      actorSquare,
      ability,
      reason,
      displayTarget,
      displayTargetPiece,
      destinationSquare
    );
    candidates.push({
      actorSquare,
      actorPiece,
      ability,
      targetSquare: displayTarget,
      destinationSquare,
      targetPiece: displayTargetPiece,
      strategy,
      tag,
      headline,
      stepByStep,
      reason,
      score,
    });
  };

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = snapshot.board[r][c];
      if (!p || p.side !== side) continue;
      const actorSquare = { row: r, col: c };
      const avail = getAbilityAvailability(snapshot, actorSquare);
      if (!avail.canUse || !avail.ability) continue;

      if (avail.ability.kind === 'instant') {
        consider(actorSquare, p, avail.ability);
      } else if (avail.ability.kind === 'two-step') {
        const firstTargets = getAbilityTargetSquares(snapshot, actorSquare);
        for (const ft of firstTargets) {
          const secondTargets = getAbilityTargetSquares(snapshot, actorSquare, ft);
          for (const st of secondTargets) {
            consider(actorSquare, p, avail.ability, ft, st);
          }
        }
      } else {
        const targets = getAbilityTargetSquares(snapshot, actorSquare);
        for (const t of targets) {
          consider(actorSquare, p, avail.ability, t);
        }
      }
    }
  }

  if (candidates.length === 0) return [];

  // Phase 2: Real opponent-reply tactical verification on top 24 candidates (bounded ~75ms budget)
  // Catches blundering abilities that leave our Queen/Rook hanging or actually win huge material!
  candidates.sort((a, b) => b.score - a.score);
  const sign = side === 'white' ? 1 : -1;
  const baselineEval = evaluateBoard(snapshot.board) * sign;
  const evalDeadline = performance.now() + 75;
  const topToVerify = candidates.slice(0, 24);

  for (const c of topToVerify) {
    if (performance.now() >= evalDeadline) break;
    const sim = executeAbility(snapshot, {
      actorSquare: c.actorSquare,
      actorPiece: c.actorPiece,
      ability: c.ability,
      targetSquare: c.targetSquare,
      destinationSquare: c.destinationSquare,
    });
    if (sim.outcome?.winner === side) {
      c.evalScore = 200000;
      c.score = Math.max(c.score, 1500);
      continue;
    }

    const nextCastling = reconcileCastlingRights(sim.board, snapshot.castling);
    // Run quiescence from the opponent's turn to catch free recaptures & hanging Queens/Rooks!
    const afterReplyEval = evaluatePositionForSide(
      sim.board,
      enemy,
      side,
      nextCastling,
      null,
      sim.effects,
      0,
      6
    );
    const immediateBoardDelta = evaluateBoard(sim.board) * sign - baselineEval;
    const replyDelta = afterReplyEval - baselineEval;
    c.evalScore = afterReplyEval;

    // Reward true material/positional gain after opponent's best capture reply; penalize blunders
    if (afterReplyEval > 90000) {
      c.score += 900;
      c.tag = 'Attack · Forced Mate';
      c.reason = 'Forces a winning Checkmate threat!';
    } else if (!currentlyInCheck && replyDelta < -220 && immediateBoardDelta > -80) {
      // Leaves a piece hanging or walks into a devastating capture!
      c.score -= Math.min(260, Math.round(Math.abs(replyDelta) * 0.42));
      if (c.reason && !c.reason.includes('risky')) {
        c.reason = `${c.reason} (caution: exposes material)`;
      }
    } else if (replyDelta > 90) {
      const gainBonus = Math.min(180, Math.round(replyDelta * 0.24));
      c.score += gainBonus;
    } else if (replyDelta < -90 && !currentlyInCheck) {
      c.score -= Math.min(90, Math.round(Math.abs(replyDelta) * 0.22));
    }

    // Recompute copy only if tag/reason changed meaningfully
    if (afterReplyEval > 90000 || (!currentlyInCheck && replyDelta < -220 && immediateBoardDelta > -80)) {
      const updated = buildHintCopy(
        c.actorPiece,
        c.actorSquare,
        c.ability,
        c.reason,
        c.targetSquare,
        c.targetPiece,
        c.destinationSquare
      );
      c.headline = updated.headline;
      c.stepByStep = updated.stepByStep;
    }
  }

  candidates.sort((a, b) => b.score - a.score);

  // Drop clearly suicidal plays unless we are forced to escape check
  const filtered = currentlyInCheck
    ? candidates
    : candidates.filter((c) => c.score >= 42);
  const sourceList = filtered.length > 0 ? filtered : candidates;

  // Deduplicate by actorPiece.id + strategy so each hint suggests a genuinely distinct hero tactic
  const picked: AbilityHint[] = [];
  const seenKey = new Set<string>();
  for (const c of sourceList) {
    const k = `${c.actorPiece.id}:${c.strategy}`;
    if (seenKey.has(k)) continue;
    seenKey.add(k);
    picked.push(c);
    if (picked.length >= 6) break;
  }
  return picked;
}

export function suggestAbilityHint(
  snapshot: GameSnapshot,
  side: Side = snapshot.turn
): AbilityHint | null {
  return suggestAbilityHints(snapshot, side)[0] ?? null;
}

