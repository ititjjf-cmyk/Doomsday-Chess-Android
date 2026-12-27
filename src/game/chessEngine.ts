import {
  BoardEffects,
  BoardGrid,
  CastlingRights,
  ChessMove,
  DrawReason,
  GameOutcome,
  GameSnapshot,
  Piece,
  PieceType,
  RecordedMove,
  RulesVariant,
  Side,
  SquareCoord,
} from './chessTypes';
import {
  DEFAULT_WHITE_BACK_RANK,
  DEFAULT_WHITE_PAWNS,
  GREEN_BACK_RANK,
  GREEN_PAWNS,
  PIECE_VALUES,
} from './roster';

export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;

const EMPTY_EFFECTS: BoardEffects = {
  pieceEffects: [],
  forceFields: [],
  heatRings: [],
};

function isFrozen(effects: BoardEffects | undefined, pieceId: string): boolean {
  if (!effects) return false;
  return effects.pieceEffects.some((e) => e.pieceId === pieceId && e.kind === 'freeze');
}

function isProtected(effects: BoardEffects | undefined, pieceId: string): boolean {
  if (!effects) return false;
  return effects.pieceEffects.some(
    (e) => e.pieceId === pieceId && (e.kind === 'shield' || e.kind === 'bulwark')
  );
}

function hasCounter(effects: BoardEffects | undefined, pieceId: string): boolean {
  if (!effects) return false;
  return effects.pieceEffects.some((e) => e.pieceId === pieceId && e.kind === 'counter');
}

function isForceFieldBlocked(effects: BoardEffects | undefined, row: number, col: number, side: Side): boolean {
  if (!effects) return false;
  return effects.forceFields.some((f) => f.row === row && f.col === col && f.owner !== side);
}

function isHeatBlockedForPawn(effects: BoardEffects | undefined, row: number, col: number, side: Side): boolean {
  if (!effects) return false;
  return effects.heatRings.some(
    (h) =>
      h.owner !== side &&
      Math.abs(h.centerRow - row) <= 1 &&
      Math.abs(h.centerCol - col) <= 1 &&
      !(h.centerRow === row && h.centerCol === col)
  );
}

function pruneEffects(effects: BoardEffects, nextTurn: Side): BoardEffects {
  return {
    pieceEffects: effects.pieceEffects.filter((e) => e.expiresOnSide !== nextTurn),
    forceFields: effects.forceFields.filter((f) => f.expiresOnSide !== nextTurn),
    heatRings: effects.heatRings.filter((h) => h.expiresOnSide !== nextTurn),
  };
}

export function oppositeSide(side: Side): Side {
  return side === 'white' ? 'green' : 'white';
}

export function inBounds(row: number, col: number): boolean {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
}

export function toAlgebraic(coord: SquareCoord): string {
  return `${FILES[coord.col]}${8 - coord.row}`;
}

export function sameSquare(a: SquareCoord | null, b: SquareCoord | null): boolean {
  if (!a || !b) return false;
  return a.row === b.row && a.col === b.col;
}

export function cloneBoard(board: BoardGrid): BoardGrid {
  return board.map((row) => row.map((cell) => (cell ? { ...cell } : null)));
}

export function createInitialBoard(
  whiteBackRank: string[] = DEFAULT_WHITE_BACK_RANK,
  whitePawns: string[] = DEFAULT_WHITE_PAWNS,
  greenBackRank: string[] = GREEN_BACK_RANK,
  greenPawns: string[] = GREEN_PAWNS
): BoardGrid {
  const backTypes: PieceType[] = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
  const board: BoardGrid = Array.from({ length: 8 }, () => Array<Piece | null>(8).fill(null));

  greenBackRank.forEach((charId, col) => {
    board[0][col] = {
      id: `g-back-${charId}-${col}`,
      characterId: charId,
      side: 'green',
      type: backTypes[col],
      hasMoved: false,
    };
  });

  greenPawns.forEach((charId, col) => {
    board[1][col] = {
      id: `g-pawn-${charId}-${col}`,
      characterId: charId,
      side: 'green',
      type: 'p',
      hasMoved: false,
    };
  });

  whitePawns.forEach((charId, col) => {
    board[6][col] = {
      id: `w-pawn-${charId}-${col}`,
      characterId: charId,
      side: 'white',
      type: 'p',
      hasMoved: false,
    };
  });

  whiteBackRank.forEach((charId, col) => {
    board[7][col] = {
      id: `w-back-${charId}-${col}`,
      characterId: charId,
      side: 'white',
      type: backTypes[col],
      hasMoved: false,
    };
  });

  return board;
}

export function serializePositionKey(
  board: BoardGrid,
  turn: Side,
  castling: CastlingRights,
  enPassantTarget: SquareCoord | null
): string {
  const rows: string[] = [];
  for (let r = 0; r < 8; r++) {
    let empty = 0;
    let rowStr = '';
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) {
        empty++;
      } else {
        if (empty > 0) {
          rowStr += String(empty);
          empty = 0;
        }
        rowStr += p.side === 'white' ? p.type.toUpperCase() : p.type;
      }
    }
    if (empty > 0) rowStr += String(empty);
    rows.push(rowStr);
  }
  const cStr =
    [
      castling.whiteKingSide ? 'K' : '',
      castling.whiteQueenSide ? 'Q' : '',
      castling.greenKingSide ? 'k' : '',
      castling.greenQueenSide ? 'q' : '',
    ].join('') || '-';
  const epStr = enPassantTarget ? toAlgebraic(enPassantTarget) : '-';
  return `${rows.join('/')} ${turn === 'white' ? 'w' : 'b'} ${cStr} ${epStr}`;
}

export function createInitialSnapshot(
  whiteBackRank: string[] = DEFAULT_WHITE_BACK_RANK,
  whitePawns: string[] = DEFAULT_WHITE_PAWNS,
  greenBackRank: string[] = GREEN_BACK_RANK,
  greenPawns: string[] = GREEN_PAWNS
): GameSnapshot {
  const board = createInitialBoard(whiteBackRank, whitePawns, greenBackRank, greenPawns);
  const castling: CastlingRights = {
    whiteKingSide: true,
    whiteQueenSide: true,
    greenKingSide: true,
    greenQueenSide: true,
  };
  const key = serializePositionKey(board, 'white', castling, null);
  return {
    board,
    turn: 'white',
    castling,
    enPassantTarget: null,
    halfMoveClock: 0,
    fullMoveNumber: 1,
    positionCounts: { [key]: 1 },
    history: [],
    capturedByWhite: [],
    capturedByGreen: [],
    lastMove: null,
    outcome: null,
    charges: { white: 0, green: 0 },
    cosmicKills: { white: 0, green: 0 },
    usedAbilityKeys: {},
    effects: { ...EMPTY_EFFECTS, pieceEffects: [], forceFields: [], heatRings: [] },
    lastAbilityBanner: null,
  };
}

export function findKing(board: BoardGrid, side: Side): SquareCoord | null {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.side === side && p.type === 'k') {
        return { row: r, col: c };
      }
    }
  }
  return null;
}

export function isSquareAttacked(
  board: BoardGrid,
  target: SquareCoord,
  bySide: Side,
  effects?: BoardEffects
): boolean {
  const { row, col } = target;

  if (!isHeatBlockedForPawn(effects, row, col, bySide)) {
    const pawnDir = bySide === 'white' ? 1 : -1;
    const pr = row + pawnDir;
    if (inBounds(pr, col - 1)) {
      const p = board[pr][col - 1];
      if (p && p.side === bySide && p.type === 'p' && !isFrozen(effects, p.id)) return true;
    }
    if (inBounds(pr, col + 1)) {
      const p = board[pr][col + 1];
      if (p && p.side === bySide && p.type === 'p' && !isFrozen(effects, p.id)) return true;
    }
  }

  const knightOffsets = [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1],
  ];
  for (const [dr, dc] of knightOffsets) {
    const nr = row + dr;
    const nc = col + dc;
    if (!inBounds(nr, nc)) continue;
    const p = board[nr][nc];
    if (p && p.side === bySide && p.type === 'n' && !isFrozen(effects, p.id)) return true;
  }

  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = row + dr;
      const nc = col + dc;
      if (!inBounds(nr, nc)) continue;
      const p = board[nr][nc];
      if (p && p.side === bySide && p.type === 'k' && !isFrozen(effects, p.id)) return true;
    }
  }

  const orthoDirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  for (const [dr, dc] of orthoDirs) {
    let nr = row + dr;
    let nc = col + dc;
    while (inBounds(nr, nc)) {
      if (isForceFieldBlocked(effects, nr, nc, bySide)) break;
      const p = board[nr][nc];
      if (p) {
        if (
          p.side === bySide &&
          (p.type === 'r' || p.type === 'q') &&
          !isFrozen(effects, p.id)
        ) {
          return true;
        }
        break;
      }
      nr += dr;
      nc += dc;
    }
  }

  const diagDirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  for (const [dr, dc] of diagDirs) {
    let nr = row + dr;
    let nc = col + dc;
    while (inBounds(nr, nc)) {
      if (isForceFieldBlocked(effects, nr, nc, bySide)) break;
      const p = board[nr][nc];
      if (p) {
        if (
          p.side === bySide &&
          (p.type === 'b' || p.type === 'q') &&
          !isFrozen(effects, p.id)
        ) {
          return true;
        }
        break;
      }
      nr += dr;
      nc += dc;
    }
  }

  return false;
}

export function checkKingCapturedOutcome(board: BoardGrid): GameOutcome | null {
  const whiteKing = findKing(board, 'white');
  const greenKing = findKing(board, 'green');
  if (!whiteKing && !greenKing) {
    return { winner: null, reason: 'king-captured' };
  }
  if (!greenKing) {
    return { winner: 'white', reason: 'king-captured' };
  }
  if (!whiteKing) {
    return { winner: 'green', reason: 'king-captured' };
  }
  return null;
}

export function isInCheck(board: BoardGrid, side: Side, effects?: BoardEffects): boolean {
  const king = findKing(board, side);
  if (!king) return false;
  const kingPiece = board[king.row][king.col];
  if (kingPiece && isProtected(effects, kingPiece.id)) return false;
  return isSquareAttacked(board, king, oppositeSide(side), effects);
}

function generatePseudoLegalMoves(
  board: BoardGrid,
  side: Side,
  castling: CastlingRights,
  enPassantTarget: SquareCoord | null,
  effects?: BoardEffects
): ChessMove[] {
  const moves: ChessMove[] = [];
  const forward = side === 'white' ? -1 : 1;
  const startRow = side === 'white' ? 6 : 1;
  const promoRow = side === 'white' ? 0 : 7;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (!piece || piece.side !== side) continue;
      if (isFrozen(effects, piece.id)) continue;

      const from: SquareCoord = { row: r, col: c };

      if (piece.type === 'p') {
        const oneStep = r + forward;
        if (
          inBounds(oneStep, c) &&
          !board[oneStep][c] &&
          !isHeatBlockedForPawn(effects, oneStep, c, side)
        ) {
          if (oneStep === promoRow) {
            moves.push({ from, to: { row: oneStep, col: c }, piece, promotionType: 'q' });
            moves.push({ from, to: { row: oneStep, col: c }, piece, promotionType: 'r' });
            moves.push({ from, to: { row: oneStep, col: c }, piece, promotionType: 'b' });
            moves.push({ from, to: { row: oneStep, col: c }, piece, promotionType: 'n' });
          } else {
            moves.push({ from, to: { row: oneStep, col: c }, piece });
            const twoStep = r + forward * 2;
            if (
              r === startRow &&
              inBounds(twoStep, c) &&
              !board[twoStep][c] &&
              !isHeatBlockedForPawn(effects, twoStep, c, side)
            ) {
              moves.push({ from, to: { row: twoStep, col: c }, piece });
            }
          }
        }
        for (const dc of [-1, 1]) {
          const nc = c + dc;
          const nr = r + forward;
          if (!inBounds(nr, nc)) continue;
          if (isHeatBlockedForPawn(effects, nr, nc, side)) continue;
          const target = board[nr][nc];
          if (target && target.side !== side && !isProtected(effects, target.id)) {
            if (nr === promoRow) {
              moves.push({ from, to: { row: nr, col: nc }, piece, captured: target, promotionType: 'q' });
              moves.push({ from, to: { row: nr, col: nc }, piece, captured: target, promotionType: 'r' });
              moves.push({ from, to: { row: nr, col: nc }, piece, captured: target, promotionType: 'b' });
              moves.push({ from, to: { row: nr, col: nc }, piece, captured: target, promotionType: 'n' });
            } else {
              moves.push({ from, to: { row: nr, col: nc }, piece, captured: target });
            }
          } else if (enPassantTarget && enPassantTarget.row === nr && enPassantTarget.col === nc) {
            const epPawn = board[r][nc];
            if (
              epPawn &&
              epPawn.side !== side &&
              epPawn.type === 'p' &&
              !isProtected(effects, epPawn.id)
            ) {
              moves.push({
                from,
                to: { row: nr, col: nc },
                piece,
                captured: epPawn,
                isEnPassant: true,
              });
            }
          }
        }
      } else if (piece.type === 'n') {
        const offsets = [
          [-2, -1], [-2, 1], [-1, -2], [-1, 2],
          [1, -2], [1, 2], [2, -1], [2, 1],
        ];
        for (const [dr, dc] of offsets) {
          const nr = r + dr;
          const nc = c + dc;
          if (!inBounds(nr, nc)) continue;
          const target = board[nr][nc];
          if (!target) {
            moves.push({ from, to: { row: nr, col: nc }, piece });
          } else if (target.side !== side && !isProtected(effects, target.id)) {
            moves.push({ from, to: { row: nr, col: nc }, piece, captured: target });
          }
        }
      } else if (piece.type === 'b' || piece.type === 'r' || piece.type === 'q') {
        const dirs: [number, number][] = [];
        if (piece.type === 'b' || piece.type === 'q') {
          dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
        }
        if (piece.type === 'r' || piece.type === 'q') {
          dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
        }
        for (const [dr, dc] of dirs) {
          let nr = r + dr;
          let nc = c + dc;
          while (inBounds(nr, nc)) {
            if (isForceFieldBlocked(effects, nr, nc, side)) break;
            const target = board[nr][nc];
            if (!target) {
              moves.push({ from, to: { row: nr, col: nc }, piece });
            } else {
              if (target.side !== side && !isProtected(effects, target.id)) {
                moves.push({ from, to: { row: nr, col: nc }, piece, captured: target });
              }
              break;
            }
            nr += dr;
            nc += dc;
          }
        }
      } else if (piece.type === 'k') {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = r + dr;
            const nc = c + dc;
            if (!inBounds(nr, nc)) continue;
            const target = board[nr][nc];
            if (!target) {
              moves.push({ from, to: { row: nr, col: nc }, piece });
            } else if (target.side !== side && !isProtected(effects, target.id)) {
              moves.push({ from, to: { row: nr, col: nc }, piece, captured: target });
            }
          }
        }

        const homeRow = side === 'white' ? 7 : 0;
        const enemy = oppositeSide(side);
        if (
          r === homeRow &&
          c === 4 &&
          !piece.hasMoved &&
          !isSquareAttacked(board, from, enemy, effects)
        ) {
          const canKS = side === 'white' ? castling.whiteKingSide : castling.greenKingSide;
          const canQS = side === 'white' ? castling.whiteQueenSide : castling.greenQueenSide;
          const ksRook = board[homeRow][7];
          const qsRook = board[homeRow][0];

          if (
            canKS &&
            !board[homeRow][5] &&
            !board[homeRow][6] &&
            ksRook?.type === 'r' &&
            ksRook.side === side &&
            !ksRook.hasMoved &&
            !isFrozen(effects, ksRook.id) &&
            !isForceFieldBlocked(effects, homeRow, 5, side) &&
            !isForceFieldBlocked(effects, homeRow, 6, side) &&
            !isSquareAttacked(board, { row: homeRow, col: 5 }, enemy, effects) &&
            !isSquareAttacked(board, { row: homeRow, col: 6 }, enemy, effects)
          ) {
            moves.push({
              from,
              to: { row: homeRow, col: 6 },
              piece,
              isCastleKingside: true,
            });
          }

          if (
            canQS &&
            !board[homeRow][1] &&
            !board[homeRow][2] &&
            !board[homeRow][3] &&
            qsRook?.type === 'r' &&
            qsRook.side === side &&
            !qsRook.hasMoved &&
            !isFrozen(effects, qsRook.id) &&
            !isForceFieldBlocked(effects, homeRow, 1, side) &&
            !isForceFieldBlocked(effects, homeRow, 2, side) &&
            !isForceFieldBlocked(effects, homeRow, 3, side) &&
            !isSquareAttacked(board, { row: homeRow, col: 3 }, enemy, effects) &&
            !isSquareAttacked(board, { row: homeRow, col: 2 }, enemy, effects)
          ) {
            moves.push({
              from,
              to: { row: homeRow, col: 2 },
              piece,
              isCastleQueenside: true,
            });
          }
        }
      }
    }
  }

  return moves;
}

export function applyMoveToBoard(board: BoardGrid, move: ChessMove): BoardGrid {
  const next = cloneBoard(board);
  const moving = next[move.from.row][move.from.col];
  if (!moving) return next;

  next[move.from.row][move.from.col] = null;

  if (move.isEnPassant) {
    next[move.from.row][move.to.col] = null;
  }

  const updatedPiece: Piece = {
    ...moving,
    hasMoved: true,
    type: move.promotionType ?? moving.type,
    characterId: move.promotionCharacterId ?? moving.characterId,
  };

  next[move.to.row][move.to.col] = updatedPiece;

  if (move.isCastleKingside) {
    const rook = next[move.from.row][7];
    if (rook) {
      next[move.from.row][5] = { ...rook, hasMoved: true };
      next[move.from.row][7] = null;
    }
  } else if (move.isCastleQueenside) {
    const rook = next[move.from.row][0];
    if (rook) {
      next[move.from.row][3] = { ...rook, hasMoved: true };
      next[move.from.row][0] = null;
    }
  }

  return next;
}

export function getLegalMoves(
  board: BoardGrid,
  side: Side,
  castling: CastlingRights,
  enPassantTarget: SquareCoord | null,
  effects?: BoardEffects
): ChessMove[] {
  const pseudo = generatePseudoLegalMoves(board, side, castling, enPassantTarget, effects);
  return pseudo.filter((move) => {
    const testBoard = applyMoveToBoard(board, move);
    return !isInCheck(testBoard, side, effects);
  });
}

export function getLegalMovesFromSquare(
  snapshot: GameSnapshot,
  square: SquareCoord
): ChessMove[] {
  const piece = snapshot.board[square.row][square.col];
  if (!piece || piece.side !== snapshot.turn) return [];
  return getLegalMoves(
    snapshot.board,
    snapshot.turn,
    snapshot.castling,
    snapshot.enPassantTarget,
    snapshot.effects
  ).filter((m) => m.from.row === square.row && m.from.col === square.col);
}

export function isInsufficientMaterial(board: BoardGrid): boolean {
  const pieces: { piece: Piece; row: number; col: number }[] = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p) pieces.push({ piece: p, row: r, col: c });
    }
  }
  if (pieces.length <= 2) return true;
  if (pieces.length === 3) {
    const nonKing = pieces.find((x) => x.piece.type !== 'k');
    return nonKing ? nonKing.piece.type === 'b' || nonKing.piece.type === 'n' : false;
  }
  if (pieces.length === 4) {
    const bishops = pieces.filter((x) => x.piece.type === 'b');
    if (bishops.length === 2 && bishops[0].piece.side !== bishops[1].piece.side) {
      const color0 = (bishops[0].row + bishops[0].col) % 2;
      const color1 = (bishops[1].row + bishops[1].col) % 2;
      return color0 === color1;
    }
  }
  return false;
}

function buildSan(
  move: ChessMove,
  allLegalMoves: ChessMove[],
  givesCheck: boolean,
  isCheckmate: boolean
): string {
  let san = '';
  if (move.isCastleKingside) {
    san = 'O-O';
  } else if (move.isCastleQueenside) {
    san = 'O-O-O';
  } else if (move.piece.type === 'p') {
    if (move.captured) {
      san += `${FILES[move.from.col]}x`;
    }
    san += toAlgebraic(move.to);
    if (move.promotionType) {
      san += `=${move.promotionType.toUpperCase()}`;
    }
  } else {
    san += move.piece.type.toUpperCase();
    const rivals = allLegalMoves.filter(
      (m) =>
        m.piece.type === move.piece.type &&
        m.to.row === move.to.row &&
        m.to.col === move.to.col &&
        !(m.from.row === move.from.row && m.from.col === move.from.col)
    );
    if (rivals.length > 0) {
      const sameFile = rivals.some((m) => m.from.col === move.from.col);
      const sameRank = rivals.some((m) => m.from.row === move.from.row);
      if (!sameFile) {
        san += FILES[move.from.col];
      } else if (!sameRank) {
        san += String(8 - move.from.row);
      } else {
        san += toAlgebraic(move.from);
      }
    }
    if (move.captured) san += 'x';
    san += toAlgebraic(move.to);
  }

  if (isCheckmate) san += '#';
  else if (givesCheck) san += '+';
  return san;
}

export function updateCastlingRights(
  castling: CastlingRights,
  move: ChessMove
): CastlingRights {
  const next = { ...castling };
  if (move.piece.side === 'white' && move.piece.type === 'k') {
    next.whiteKingSide = false;
    next.whiteQueenSide = false;
  }
  if (move.piece.side === 'green' && move.piece.type === 'k') {
    next.greenKingSide = false;
    next.greenQueenSide = false;
  }
  if ((move.from.row === 7 && move.from.col === 7) || (move.to.row === 7 && move.to.col === 7)) {
    next.whiteKingSide = false;
  }
  if ((move.from.row === 7 && move.from.col === 0) || (move.to.row === 7 && move.to.col === 0)) {
    next.whiteQueenSide = false;
  }
  if ((move.from.row === 0 && move.from.col === 7) || (move.to.row === 0 && move.to.col === 7)) {
    next.greenKingSide = false;
  }
  if ((move.from.row === 0 && move.from.col === 0) || (move.to.row === 0 && move.to.col === 0)) {
    next.greenQueenSide = false;
  }
  return next;
}

export function reconcileCastlingRights(
  board: BoardGrid,
  castling: CastlingRights
): CastlingRights {
  const whiteKing = board[7][4];
  const greenKing = board[0][4];
  const whiteKingOk = Boolean(
    whiteKing && whiteKing.side === 'white' && whiteKing.type === 'k' && !whiteKing.hasMoved
  );
  const greenKingOk = Boolean(
    greenKing && greenKing.side === 'green' && greenKing.type === 'k' && !greenKing.hasMoved
  );
  const whiteKSRook = board[7][7];
  const whiteQSRook = board[7][0];
  const greenKSRook = board[0][7];
  const greenQSRook = board[0][0];

  return {
    whiteKingSide:
      castling.whiteKingSide &&
      whiteKingOk &&
      Boolean(
        whiteKSRook && whiteKSRook.side === 'white' && whiteKSRook.type === 'r' && !whiteKSRook.hasMoved
      ),
    whiteQueenSide:
      castling.whiteQueenSide &&
      whiteKingOk &&
      Boolean(
        whiteQSRook && whiteQSRook.side === 'white' && whiteQSRook.type === 'r' && !whiteQSRook.hasMoved
      ),
    greenKingSide:
      castling.greenKingSide &&
      greenKingOk &&
      Boolean(
        greenKSRook && greenKSRook.side === 'green' && greenKSRook.type === 'r' && !greenKSRook.hasMoved
      ),
    greenQueenSide:
      castling.greenQueenSide &&
      greenKingOk &&
      Boolean(
        greenQSRook && greenQSRook.side === 'green' && greenQSRook.type === 'r' && !greenQSRook.hasMoved
      ),
  };
}

export function executeMove(
  snapshot: GameSnapshot,
  move: ChessMove,
  rulesVariant: RulesVariant = 'abilities'
): GameSnapshot {
  const allLegalBefore = getLegalMoves(
    snapshot.board,
    snapshot.turn,
    snapshot.castling,
    snapshot.enPassantTarget,
    snapshot.effects
  );

  const nextBoard = applyMoveToBoard(snapshot.board, move);
  const nextCastling = updateCastlingRights(snapshot.castling, move);

  let capturedByWhite =
    move.captured && snapshot.turn === 'white'
      ? [...snapshot.capturedByWhite, move.captured]
      : [...snapshot.capturedByWhite];
  let capturedByGreen =
    move.captured && snapshot.turn === 'green'
      ? [...snapshot.capturedByGreen, move.captured]
      : [...snapshot.capturedByGreen];

  let counterTriggered = false;
  // Bucky Barnes' Vibranium Counter: if an enemy pawn or knight captures him, both fall!
  if (
    rulesVariant === 'abilities' &&
    move.captured &&
    hasCounter(snapshot.effects, move.captured.id) &&
    (move.piece.type === 'p' || move.piece.type === 'n')
  ) {
    counterTriggered = true;
    const attacker = nextBoard[move.to.row][move.to.col];
    nextBoard[move.to.row][move.to.col] = null;
    if (attacker) {
      if (move.captured.side === 'white') {
        capturedByWhite.push(attacker);
      } else {
        capturedByGreen.push(attacker);
      }
    }
  }

  let nextEnPassant: SquareCoord | null = null;
  if (move.piece.type === 'p' && Math.abs(move.to.row - move.from.row) === 2) {
    nextEnPassant = {
      row: (move.from.row + move.to.row) / 2,
      col: move.from.col,
    };
  }

  const nextTurn = oppositeSide(snapshot.turn);
  const nextEffects = pruneEffects(snapshot.effects, nextTurn);

  const nextHalfMove = move.piece.type === 'p' || move.captured ? 0 : snapshot.halfMoveClock + 1;
  const nextFullMove =
    snapshot.turn === 'green' ? snapshot.fullMoveNumber + 1 : snapshot.fullMoveNumber;

  const posKey = serializePositionKey(nextBoard, nextTurn, nextCastling, nextEnPassant);
  const nextPositionCounts = {
    ...snapshot.positionCounts,
    [posKey]: (snapshot.positionCounts[posKey] ?? 0) + 1,
  };

  const kingOutcome = checkKingCapturedOutcome(nextBoard);
  const nextLegal = kingOutcome
    ? []
    : getLegalMoves(nextBoard, nextTurn, nextCastling, nextEnPassant, nextEffects);
  const givesCheck = kingOutcome ? false : isInCheck(nextBoard, nextTurn, nextEffects);
  const isCheckmate = !kingOutcome && givesCheck && nextLegal.length === 0;

  let outcome: GameOutcome | null = kingOutcome;
  if (!outcome) {
    if (isCheckmate) {
      outcome = { winner: snapshot.turn, reason: 'checkmate' };
    } else if (nextLegal.length === 0) {
      outcome = { winner: null, reason: 'stalemate' as DrawReason };
    } else if (nextHalfMove >= 100) {
      outcome = { winner: null, reason: 'fifty-move' as DrawReason };
    } else if (nextPositionCounts[posKey] >= 3) {
      outcome = { winner: null, reason: 'repetition' as DrawReason };
    } else if (isInsufficientMaterial(nextBoard)) {
      outcome = { winner: null, reason: 'insufficient-material' as DrawReason };
    }
  }

  // Momentum Charge gain (+1 move, +2 capture, +1 bonus for check, capped at 3)
  let nextCharges = { ...snapshot.charges };
  if (rulesVariant === 'abilities') {
    const gain = 1 + (givesCheck ? 1 : 0);
    nextCharges[snapshot.turn] = Math.min(3, nextCharges[snapshot.turn] + gain);
  }

  // Cosmic Entity kill counter (+1 per enemy piece killed)
  const nextCosmicKills = {
    white: snapshot.cosmicKills?.white ?? 0,
    green: snapshot.cosmicKills?.green ?? 0,
  };
  if (move.captured) {
    nextCosmicKills[snapshot.turn] += 1;
  }
  if (counterTriggered && move.captured) {
    nextCosmicKills[move.captured.side] += 1;
  }

  const san = buildSan(move, allLegalBefore, givesCheck, isCheckmate);

  const recorded: RecordedMove = {
    ply: snapshot.history.length + 1,
    side: snapshot.turn,
    san,
    from: move.from,
    to: move.to,
    pieceType: move.piece.type,
    characterId: move.piece.characterId,
    capturedCharacterId: move.captured?.characterId,
    isCheck: givesCheck,
    isCheckmate,
    isCapture: Boolean(move.captured),
    isCastle: Boolean(move.isCastleKingside || move.isCastleQueenside),
    isPromotion: Boolean(move.promotionType),
  };

  return {
    board: nextBoard,
    turn: nextTurn,
    castling: nextCastling,
    enPassantTarget: nextEnPassant,
    halfMoveClock: nextHalfMove,
    fullMoveNumber: nextFullMove,
    positionCounts: nextPositionCounts,
    history: [...snapshot.history, recorded],
    capturedByWhite,
    capturedByGreen,
    lastMove: { from: move.from, to: move.to },
    outcome,
    charges: nextCharges,
    cosmicKills: nextCosmicKills,
    usedAbilityKeys: snapshot.usedAbilityKeys,
    effects: nextEffects,
    lastAbilityBanner: counterTriggered
      ? {
          side: move.captured!.side,
          characterId: move.captured!.characterId,
          abilityName: 'Vibranium Counter',
          detail: 'Countered the attacker—both pieces fell!',
        }
      : null,
  };
}

export function getMaterialScore(board: BoardGrid): {
  white: number;
  green: number;
  advantage: number;
} {
  let white = 0;
  let green = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      if (p.side === 'white') white += PIECE_VALUES[p.type];
      else green += PIECE_VALUES[p.type];
    }
  }
  return { white, green, advantage: white - green };
}
