export type Side = 'white' | 'green';

export type PieceType = 'k' | 'q' | 'r' | 'b' | 'n' | 'p';

export type Difficulty = 'recruit' | 'tactician' | 'doom';

export type GameMode = 'ai' | 'local';

export type RulesVariant = 'abilities' | 'classic';

export type GamePhase = 'title' | 'playing' | 'gameover';

export type ActiveTab = 'board' | 'guide';

export type GameSection = 'marvel' | 'anime' | 'chaos' | 'ark';

export type MapTheme = 'classic' | 'space' | 'ocean';

export type CosmicEntityId =
  | 'galactus'
  | 'shalla-bal'
  | 'loki-god-of-stories'
  | 'god-emperor-doom'
  | 'god-doom-reality-rip'
  | 'thanos-snap'
  | 'infinity-ultron-cosmic';

export interface CharacterDef {
  id: string;
  name: string;
  shortName: string;
  side: Side;
  defaultRole: PieceType;
  faction: string;
  accent: string;
  accentSecondary: string;
  epithet: string;
  lore: string;
  isReserve?: boolean;
}

export interface Piece {
  id: string;
  characterId: string;
  side: Side;
  type: PieceType;
  hasMoved: boolean;
}

export interface SquareCoord {
  row: number; // 0 = rank 8 (Green back rank), 7 = rank 1 (White back rank)
  col: number; // 0 = file a, 7 = file h
}

export interface ChessMove {
  from: SquareCoord;
  to: SquareCoord;
  piece: Piece;
  captured?: Piece;
  promotionType?: PieceType;
  promotionCharacterId?: string;
  isCastleKingside?: boolean;
  isCastleQueenside?: boolean;
  isEnPassant?: boolean;
}

export interface RecordedMove {
  ply: number;
  side: Side;
  san: string;
  from: SquareCoord;
  to: SquareCoord;
  pieceType: PieceType;
  characterId: string;
  capturedCharacterId?: string;
  isCheck: boolean;
  isCheckmate: boolean;
  isCapture: boolean;
  isCastle: boolean;
  isPromotion: boolean;
  isAbility?: boolean;
  isCosmic?: boolean;
  abilityName?: string;
}

export interface CastlingRights {
  whiteKingSide: boolean;
  whiteQueenSide: boolean;
  greenKingSide: boolean;
  greenQueenSide: boolean;
}

export type BoardGrid = (Piece | null)[][];

export type DrawReason =
  | 'stalemate'
  | 'fifty-move'
  | 'repetition'
  | 'insufficient-material';

export interface GameOutcome {
  winner: Side | null;
  reason: 'checkmate' | 'king-captured' | 'resign' | DrawReason;
}

export type PieceEffectKind = 'shield' | 'bulwark' | 'freeze' | 'counter' | 'lock';

export interface ActivePieceEffect {
  pieceId: string;
  kind: PieceEffectKind;
  /** Whose turn must end (actually start back to owner) before clearing. Expires when `expiresOnTurn` begins. */
  expiresOnSide: Side;
}

export interface ForceFieldTile {
  row: number;
  col: number;
  owner: Side;
  expiresOnSide: Side;
}

export interface HeatRingEffect {
  centerRow: number;
  centerCol: number;
  owner: Side;
  expiresOnSide: Side;
}

export interface BoardEffects {
  pieceEffects: ActivePieceEffect[];
  forceFields: ForceFieldTile[];
  heatRings: HeatRingEffect[];
}

export interface AbilityDef {
  characterId: string;
  name: string;
  shortDesc: string;
  kind: 'instant' | 'single-target' | 'two-step';
}

export interface AbilityAction {
  actorSquare: SquareCoord;
  actorPiece: Piece;
  ability: AbilityDef;
  targetSquare?: SquareCoord;
  destinationSquare?: SquareCoord;
}

export interface GameSnapshot {
  board: BoardGrid;
  turn: Side;
  castling: CastlingRights;
  enPassantTarget: SquareCoord | null;
  halfMoveClock: number;
  fullMoveNumber: number;
  positionCounts: Record<string, number>;
  history: RecordedMove[];
  capturedByWhite: Piece[];
  capturedByGreen: Piece[];
  lastMove: { from: SquareCoord; to: SquareCoord } | null;
  outcome: GameOutcome | null;
  charges: { white: number; green: number };
  cosmicKills: { white: number; green: number };
  usedAbilityKeys: Record<string, boolean>;
  effects: BoardEffects;
  lastAbilityBanner: { side: Side; characterId: string; abilityName: string; detail: string } | null;
}

export interface PlayerStats {
  wins: number;
  losses: number;
  draws: number;
  bestWinMoves: number | null;
}
