import {
  applyMoveToBoard,
  checkKingCapturedOutcome,
  findKing,
  getLegalMoves,
  inBounds,
  isInCheck,
  isSquareAttacked,
  oppositeSide,
  serializePositionKey,
  updateCastlingRights,
} from './chessEngine';
import {
  BoardEffects,
  BoardGrid,
  CastlingRights,
  ChessMove,
  Difficulty,
  GameSnapshot,
  Piece,
  PieceType,
  RulesVariant,
  Side,
  SquareCoord,
} from './chessTypes';
import { getBoardPromotionChoices, getCharacter, PIECE_VALUES } from './roster';

const BASE_VALUES: Record<PieceType, number> = {
  p: 100,
  n: 325,
  b: 335,
  r: 505,
  q: 940,
  k: 20000,
};

// Piece-square tables oriented from White's perspective (row 0 = rank 8)
const PAWN_PST = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [60, 64, 68, 72, 72, 68, 64, 60],
  [30, 36, 44, 52, 52, 44, 36, 30],
  [16, 22, 30, 40, 40, 30, 22, 16],
  [8, 12, 22, 32, 32, 22, 12, 8],
  [4, 4, 10, 14, 14, 10, 4, 4],
  [2, 6, 4, -8, -8, 4, 6, 2],
  [0, 0, 0, 0, 0, 0, 0, 0],
];

const KNIGHT_PST = [
  [-50, -38, -28, -28, -28, -28, -38, -50],
  [-38, -18, 0, 4, 4, 0, -18, -38],
  [-28, 4, 14, 20, 20, 14, 4, -28],
  [-28, 8, 20, 26, 26, 20, 8, -28],
  [-28, 4, 18, 24, 24, 18, 4, -28],
  [-28, 6, 12, 18, 18, 12, 6, -28],
  [-38, -18, 0, 6, 6, 0, -18, -38],
  [-50, -38, -28, -28, -28, -28, -38, -50],
];

const BISHOP_PST = [
  [-20, -10, -10, -10, -10, -10, -10, -20],
  [-10, 4, 0, 2, 2, 0, 4, -10],
  [-10, 2, 8, 14, 14, 8, 2, -10],
  [-10, 6, 10, 16, 16, 10, 6, -10],
  [-10, 4, 12, 14, 14, 12, 4, -10],
  [-10, 10, 12, 12, 12, 12, 10, -10],
  [-10, 8, 2, 2, 2, 2, 8, -10],
  [-20, -10, -10, -10, -10, -10, -10, -20],
];

const ROOK_PST = [
  [4, 6, 8, 10, 10, 8, 6, 4],
  [12, 18, 18, 18, 18, 18, 18, 12],
  [-4, 0, 2, 4, 4, 2, 0, -4],
  [-4, 0, 2, 4, 4, 2, 0, -4],
  [-4, 0, 2, 4, 4, 2, 0, -4],
  [-4, 0, 2, 4, 4, 2, 0, -4],
  [-4, 0, 2, 4, 4, 2, 0, -4],
  [0, 2, 6, 10, 10, 6, 2, 0],
];

const QUEEN_PST = [
  [-18, -10, -8, -4, -4, -8, -10, -18],
  [-10, 0, 4, 4, 4, 4, 0, -10],
  [-8, 2, 6, 8, 8, 6, 2, -8],
  [-4, 0, 6, 8, 8, 6, 0, -4],
  [-2, 0, 6, 8, 8, 6, 0, -4],
  [-8, 4, 6, 6, 6, 6, 2, -8],
  [-10, 0, 4, 2, 2, 0, 0, -10],
  [-18, -10, -8, -4, -4, -8, -10, -18],
];

const KING_MG_PST = [
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-20, -30, -30, -40, -40, -30, -30, -20],
  [-10, -20, -20, -20, -20, -20, -20, -10],
  [20, 20, 0, 0, 0, 0, 20, 20],
  [20, 32, 12, 0, 0, 12, 32, 20],
];

const KING_EG_PST = [
  [-40, -25, -20, -15, -15, -20, -25, -40],
  [-25, -10, 0, 8, 8, 0, -10, -25],
  [-20, 0, 16, 24, 24, 16, 0, -20],
  [-15, 8, 24, 34, 34, 24, 8, -15],
  [-15, 8, 24, 34, 34, 24, 8, -15],
  [-20, 0, 16, 24, 24, 16, 0, -20],
  [-25, -10, 0, 8, 8, 0, -10, -25],
  [-40, -25, -20, -15, -15, -20, -25, -40],
];

// Bonus by pawn advancement rank (index = 0..7 from own side's back rank)
const PASSED_PAWN_BONUS = [0, 10, 18, 32, 56, 92, 148, 0];

function getPstBonus(
  type: PieceType,
  row: number,
  col: number,
  side: Side,
  egBlend: number
): number {
  const r = side === 'white' ? row : 7 - row;
  switch (type) {
    case 'p':
      return PAWN_PST[r][col];
    case 'n':
      return KNIGHT_PST[r][col];
    case 'b':
      return BISHOP_PST[r][col];
    case 'r':
      return ROOK_PST[r][col];
    case 'q':
      return QUEEN_PST[r][col];
    case 'k':
      return Math.round(KING_MG_PST[r][col] * (1 - egBlend) + KING_EG_PST[r][col] * egBlend);
  }
}

/**
 * Rich, allocation-light positional & tactical evaluator.
 * Positive score favors White; negative score favors Green.
 */
export function evaluateBoard(board: BoardGrid): number {
  let score = 0;
  let whiteBishops = 0;
  let greenBishops = 0;
  let nonPawnMaterial = 0;

  // Per-file pawn counts and most/least advanced ranks (bitmasks avoid heap allocs)
  const wPawnsPerFile = [0, 0, 0, 0, 0, 0, 0, 0];
  const gPawnsPerFile = [0, 0, 0, 0, 0, 0, 0, 0];
  let wKingR = -1;
  let wKingC = -1;
  let gKingR = -1;
  let gKingC = -1;

  // Pass 1: count material, pawns per file, king squares
  for (let r = 0; r < 8; r++) {
    const row = board[r];
    for (let c = 0; c < 8; c++) {
      const p = row[c];
      if (!p) continue;
      if (p.type === 'p') {
        if (p.side === 'white') wPawnsPerFile[c]++;
        else gPawnsPerFile[c]++;
      } else if (p.type === 'k') {
        if (p.side === 'white') {
          wKingR = r;
          wKingC = c;
        } else {
          gKingR = r;
          gKingC = c;
        }
      } else {
        nonPawnMaterial += BASE_VALUES[p.type];
        if (p.type === 'b') {
          if (p.side === 'white') whiteBishops++;
          else greenBishops++;
        }
      }
    }
  }

  // Missing king hard guard
  if (wKingR === -1) return -200000;
  if (gKingR === -1) return 200000;

  // Tapered phase: 0 = full middlegame (~6200+), 1 = endgame (<=1800)
  const egBlend = Math.max(0, Math.min(1, (5400 - nonPawnMaterial) / 3800));

  // Bishop pair bonus
  if (whiteBishops >= 2) score += 38;
  if (greenBishops >= 2) score -= 38;

  // Doubled & isolated pawn structure
  for (let c = 0; c < 8; c++) {
    const wc = wPawnsPerFile[c];
    if (wc > 0) {
      if (wc > 1) score -= (wc - 1) * 16;
      const wLeft = c > 0 ? wPawnsPerFile[c - 1] : 0;
      const wRight = c < 7 ? wPawnsPerFile[c + 1] : 0;
      if (wLeft === 0 && wRight === 0) score -= 14;
    }
    const gc = gPawnsPerFile[c];
    if (gc > 0) {
      if (gc > 1) score += (gc - 1) * 16;
      const gLeft = c > 0 ? gPawnsPerFile[c - 1] : 0;
      const gRight = c < 7 ? gPawnsPerFile[c + 1] : 0;
      if (gLeft === 0 && gRight === 0) score += 14;
    }
  }

  // Pass 2: piece-square values, passed pawns, rook files, knight outposts, pawn chains
  for (let r = 0; r < 8; r++) {
    const row = board[r];
    for (let c = 0; c < 8; c++) {
      const p = row[c];
      if (!p) continue;

      const isW = p.side === 'white';
      const sign = isW ? 1 : -1;
      let val = BASE_VALUES[p.type] + getPstBonus(p.type, r, c, p.side, egBlend);

      if (p.type === 'p') {
        const rankProgress = isW ? 7 - r : r;
        // Passed pawn check (no enemy pawn ahead on same or adjacent files)
        let passed = true;
        const cStart = c > 0 ? c - 1 : 0;
        const cEnd = c < 7 ? c + 1 : 7;
        if (isW) {
          for (let pr = r - 1; pr >= 1 && passed; pr--) {
            for (let pc = cStart; pc <= cEnd; pc++) {
              const occ = board[pr][pc];
              if (occ && occ.side === 'green' && occ.type === 'p') {
                passed = false;
                break;
              }
            }
          }
        } else {
          for (let pr = r + 1; pr <= 6 && passed; pr++) {
            for (let pc = cStart; pc <= cEnd; pc++) {
              const occ = board[pr][pc];
              if (occ && occ.side === 'white' && occ.type === 'p') {
                passed = false;
                break;
              }
            }
          }
        }
        if (passed) {
          val += Math.round(PASSED_PAWN_BONUS[rankProgress] * (0.85 + egBlend * 0.55));
        }

        // Connected pawn chain defense
        const supportRow = isW ? r + 1 : r - 1;
        if (supportRow >= 0 && supportRow <= 7) {
          if (
            (c > 0 && board[supportRow][c - 1]?.side === p.side && board[supportRow][c - 1]?.type === 'p') ||
            (c < 7 && board[supportRow][c + 1]?.side === p.side && board[supportRow][c + 1]?.type === 'p')
          ) {
            val += 8;
          }
        }
      } else if (p.type === 'r') {
        const ownPawns = isW ? wPawnsPerFile[c] : gPawnsPerFile[c];
        const enemyPawns = isW ? gPawnsPerFile[c] : wPawnsPerFile[c];
        if (ownPawns === 0 && enemyPawns === 0) val += 24;
        else if (ownPawns === 0) val += 12;
        if ((isW && r === 1) || (!isW && r === 6)) val += 20;
      } else if (p.type === 'n') {
        // Outpost: knight deep in center/enemy territory supported by friendly pawn
        const ownRank = isW ? 7 - r : r;
        if (ownRank >= 3 && ownRank <= 5 && c >= 2 && c <= 5) {
          const supportRow = isW ? r + 1 : r - 1;
          if (
            supportRow >= 0 &&
            supportRow <= 7 &&
            ((c > 0 && board[supportRow][c - 1]?.side === p.side && board[supportRow][c - 1]?.type === 'p') ||
              (c < 7 && board[supportRow][c + 1]?.side === p.side && board[supportRow][c + 1]?.type === 'p'))
          ) {
            val += 18;
          }
        }
      } else if (p.type === 'q') {
        // Mild penalty for queen venturing out too early while lots of material remains
        const ownRank = isW ? 7 - r : r;
        if (egBlend < 0.25 && ownRank >= 3) {
          val -= 10;
        }
      }

      score += sign * val;
    }
  }

  // Middlegame King Safety: pawn shield + open file exposure
  if (egBlend < 0.78) {
    const safetyWeight = 1 - egBlend;
    // White king shield
    let wShield = 0;
    const wShieldR = wKingR - 1;
    if (wShieldR >= 0) {
      for (let dc = -1; dc <= 1; dc++) {
        const sc = wKingC + dc;
        if (sc >= 0 && sc <= 7) {
          if (board[wShieldR][sc]?.side === 'white' && board[wShieldR][sc]?.type === 'p') {
            wShield += 13;
          } else if (wShieldR - 1 >= 0 && board[wShieldR - 1][sc]?.side === 'white' && board[wShieldR - 1][sc]?.type === 'p') {
            wShield += 7;
          }
          if (wPawnsPerFile[sc] === 0 && gPawnsPerFile[sc] === 0) {
            wShield -= 16;
          }
        }
      }
    }
    // Green king shield
    let gShield = 0;
    const gShieldR = gKingR + 1;
    if (gShieldR <= 7) {
      for (let dc = -1; dc <= 1; dc++) {
        const sc = gKingC + dc;
        if (sc >= 0 && sc <= 7) {
          if (board[gShieldR][sc]?.side === 'green' && board[gShieldR][sc]?.type === 'p') {
            gShield += 13;
          } else if (gShieldR + 1 <= 7 && board[gShieldR + 1][sc]?.side === 'green' && board[gShieldR + 1][sc]?.type === 'p') {
            gShield += 7;
          }
          if (wPawnsPerFile[sc] === 0 && gPawnsPerFile[sc] === 0) {
            gShield -= 16;
          }
        }
      }
    }
    score += Math.round((wShield - gShield) * safetyWeight);
  }

  return score;
}

const MAX_TT_SIZE = 48000;
const TT_EXACT = 0;
const TT_LOWER = 1;
const TT_UPPER = 2;

interface TTEntry {
  depth: number;
  score: number;
  flag: number;
  bestMoveKey: number;
}

interface SearchContext {
  tt: Map<string, TTEntry>;
  killers: number[][];
  nodes: number;
  deadlineMs: number;
  aborted: boolean;
  effects?: BoardEffects;
}

function encodeMoveKey(m: ChessMove): number {
  return (m.from.row << 9) | (m.from.col << 6) | (m.to.row << 3) | m.to.col;
}

function createSearchContext(maxMs: number, effects?: BoardEffects): SearchContext {
  return {
    tt: new Map(),
    killers: Array.from({ length: 12 }, () => [0, 0]),
    nodes: 0,
    deadlineMs: performance.now() + maxMs,
    aborted: false,
    effects,
  };
}

function scoreMoveOrder(
  move: ChessMove,
  ttMoveKey = 0,
  killerRow?: number[]
): number {
  const key = encodeMoveKey(move);
  if (ttMoveKey && key === ttMoveKey) return 1_000_000;

  let score = 0;
  if (move.captured) {
    // MVV-LVA (Most Valuable Victim - Least Valuable Attacker)
    score += 100_000 + BASE_VALUES[move.captured.type] * 12 - BASE_VALUES[move.piece.type];
  }
  if (move.promotionType) {
    score += 90_000 + BASE_VALUES[move.promotionType] * 8;
  }
  if (killerRow) {
    if (key === killerRow[0]) score += 80_000;
    else if (key === killerRow[1]) score += 70_000;
  }
  if (move.isCastleKingside || move.isCastleQueenside) {
    score += 160;
  }
  const centerDist = Math.abs(move.to.row - 3.5) + Math.abs(move.to.col - 3.5);
  score += (7 - centerDist) * 4;
  return score;
}

function quiescence(
  board: BoardGrid,
  side: Side,
  castling: CastlingRights,
  enPassantTarget: SquareCoord | null,
  qDepth: number,
  alpha: number,
  beta: number,
  ctx: SearchContext
): number {
  if ((++ctx.nodes & 255) === 0 && performance.now() >= ctx.deadlineMs) {
    ctx.aborted = true;
    return evaluateBoard(board);
  }

  const kingOutcome = checkKingCapturedOutcome(board);
  if (kingOutcome) {
    if (kingOutcome.winner === 'white') return 200000;
    if (kingOutcome.winner === 'green') return -200000;
    return 0;
  }

  const standPat = evaluateBoard(board);
  if (qDepth <= 0) return standPat;

  const isMax = side === 'white';
  if (isMax) {
    if (standPat >= beta) return beta;
    if (standPat > alpha) alpha = standPat;
  } else {
    if (standPat <= alpha) return alpha;
    if (standPat < beta) beta = standPat;
  }

  const moves = getLegalMoves(board, side, castling, enPassantTarget, ctx.effects);
  const captures = moves
    .filter(
      (m) =>
        (Boolean(m.captured) || m.promotionType === 'q') &&
        (!m.promotionType || m.promotionType === 'q')
    )
    .sort((a, b) => scoreMoveOrder(b) - scoreMoveOrder(a));

  const DELTA_MARGIN = 1100;

  if (isMax) {
    for (const move of captures) {
      if (move.captured && standPat + BASE_VALUES[move.captured.type] + DELTA_MARGIN < alpha && !move.promotionType) {
        continue;
      }
      const nextBoard = applyMoveToBoard(board, move);
      const ev = quiescence(
        nextBoard,
        'green',
        updateCastlingRights(castling, move),
        null,
        qDepth - 1,
        alpha,
        beta,
        ctx
      );
      if (ctx.aborted) return alpha;
      if (ev > alpha) alpha = ev;
      if (beta <= alpha) break;
    }
    return alpha;
  } else {
    for (const move of captures) {
      if (move.captured && standPat - BASE_VALUES[move.captured.type] - DELTA_MARGIN > beta && !move.promotionType) {
        continue;
      }
      const nextBoard = applyMoveToBoard(board, move);
      const ev = quiescence(
        nextBoard,
        'white',
        updateCastlingRights(castling, move),
        null,
        qDepth - 1,
        alpha,
        beta,
        ctx
      );
      if (ctx.aborted) return beta;
      if (ev < beta) beta = ev;
      if (beta <= alpha) break;
    }
    return beta;
  }
}

function minimax(
  board: BoardGrid,
  side: Side,
  castling: CastlingRights,
  enPassantTarget: SquareCoord | null,
  depth: number,
  ply: number,
  alpha: number,
  beta: number,
  useQuiescence: boolean,
  ctx: SearchContext
): number {
  if ((++ctx.nodes & 255) === 0 && performance.now() >= ctx.deadlineMs) {
    ctx.aborted = true;
    return evaluateBoard(board);
  }

  const kingOutcome = checkKingCapturedOutcome(board);
  if (kingOutcome) {
    if (kingOutcome.winner === 'white') return 200000 - ply;
    if (kingOutcome.winner === 'green') return -200000 + ply;
    return 0;
  }

  const origAlpha = alpha;
  const origBeta = beta;
  const posKey = serializePositionKey(board, side, castling, enPassantTarget);
  const ttHit = ctx.tt.get(posKey);
  if (ttHit && ttHit.depth >= depth) {
    if (ttHit.flag === TT_EXACT) return ttHit.score;
    if (ttHit.flag === TT_LOWER && ttHit.score > alpha) alpha = ttHit.score;
    else if (ttHit.flag === TT_UPPER && ttHit.score < beta) beta = ttHit.score;
    if (alpha >= beta) return ttHit.score;
  }

  const legal = getLegalMoves(board, side, castling, enPassantTarget, ctx.effects);
  if (legal.length === 0) {
    if (isInCheck(board, side, ctx.effects)) {
      return side === 'white' ? -100000 + ply : 100000 - ply;
    }
    return 0; // Stalemate
  }

  if (depth <= 0) {
    return useQuiescence
      ? quiescence(board, side, castling, enPassantTarget, 3, alpha, beta, ctx)
      : evaluateBoard(board);
  }

  const killerRow = ply < ctx.killers.length ? ctx.killers[ply] : undefined;
  const ttMoveKey = ttHit?.bestMoveKey ?? 0;

  const ordered = legal
    .filter((m) => !m.promotionType || m.promotionType === 'q')
    .sort((a, b) => scoreMoveOrder(b, ttMoveKey, killerRow) - scoreMoveOrder(a, ttMoveKey, killerRow));

  let bestMoveKey = 0;

  if (side === 'white') {
    let maxEval = -Infinity;
    for (const move of ordered) {
      const nextBoard = applyMoveToBoard(board, move);
      const nextCastling = updateCastlingRights(castling, move);
      const nextEp =
        move.piece.type === 'p' && Math.abs(move.to.row - move.from.row) === 2
          ? { row: (move.from.row + move.to.row) / 2, col: move.from.col }
          : null;
      const ev = minimax(
        nextBoard,
        'green',
        nextCastling,
        nextEp,
        depth - 1,
        ply + 1,
        alpha,
        beta,
        useQuiescence,
        ctx
      );
      if (ctx.aborted) break;
      if (ev > maxEval) {
        maxEval = ev;
        bestMoveKey = encodeMoveKey(move);
      }
      if (ev > alpha) alpha = ev;
      if (beta <= alpha) {
        if (!move.captured && killerRow) {
          const mk = encodeMoveKey(move);
          if (killerRow[0] !== mk) {
            killerRow[1] = killerRow[0];
            killerRow[0] = mk;
          }
        }
        break;
      }
    }
    if (!ctx.aborted && maxEval > -Infinity) {
      if (ctx.tt.size >= MAX_TT_SIZE) ctx.tt.clear();
      const flag = maxEval <= origAlpha ? TT_UPPER : maxEval >= origBeta ? TT_LOWER : TT_EXACT;
      ctx.tt.set(posKey, { depth, score: maxEval, flag, bestMoveKey });
    }
    return maxEval > -Infinity ? maxEval : evaluateBoard(board);
  } else {
    let minEval = Infinity;
    for (const move of ordered) {
      const nextBoard = applyMoveToBoard(board, move);
      const nextCastling = updateCastlingRights(castling, move);
      const nextEp =
        move.piece.type === 'p' && Math.abs(move.to.row - move.from.row) === 2
          ? { row: (move.from.row + move.to.row) / 2, col: move.from.col }
          : null;
      const ev = minimax(
        nextBoard,
        'white',
        nextCastling,
        nextEp,
        depth - 1,
        ply + 1,
        alpha,
        beta,
        useQuiescence,
        ctx
      );
      if (ctx.aborted) break;
      if (ev < minEval) {
        minEval = ev;
        bestMoveKey = encodeMoveKey(move);
      }
      if (ev < beta) beta = ev;
      if (beta <= alpha) {
        if (!move.captured && killerRow) {
          const mk = encodeMoveKey(move);
          if (killerRow[0] !== mk) {
            killerRow[1] = killerRow[0];
            killerRow[0] = mk;
          }
        }
        break;
      }
    }
    if (!ctx.aborted && minEval < Infinity) {
      if (ctx.tt.size >= MAX_TT_SIZE) ctx.tt.clear();
      const flag = minEval <= origAlpha ? TT_UPPER : minEval >= origBeta ? TT_LOWER : TT_EXACT;
      ctx.tt.set(posKey, { depth, score: minEval, flag, bestMoveKey });
    }
    return minEval < Infinity ? minEval : evaluateBoard(board);
  }
}

/**
 * Fast tactical evaluation of an arbitrary resulting board (used by ability scoring & hints).
 * Returns centipawn score oriented for `forSide` (higher = better for `forSide`).
 */
export function evaluatePositionForSide(
  board: BoardGrid,
  sideToMove: Side,
  forSide: Side,
  castling: CastlingRights,
  enPassantTarget: SquareCoord | null,
  effects?: BoardEffects,
  depth = 0,
  maxMs = 10
): number {
  const ctx = createSearchContext(maxMs, effects);
  const raw =
    depth <= 0
      ? quiescence(board, sideToMove, castling, enPassantTarget, 2, -Infinity, Infinity, ctx)
      : minimax(board, sideToMove, castling, enPassantTarget, depth, 0, -Infinity, Infinity, true, ctx);
  return forSide === 'white' ? raw : -raw;
}

export interface ScoredBestMove {
  move: ChessMove;
  score: number; // oriented for `forSide` (centipawns, higher = better)
  isCheckmate: boolean;
}

export function chooseBestMoveWithScore(
  snapshot: GameSnapshot,
  difficulty: Difficulty,
  forSide: Side = snapshot.turn
): ScoredBestMove | null {
  const legal = getLegalMoves(
    snapshot.board,
    forSide,
    snapshot.castling,
    snapshot.enPassantTarget,
    snapshot.effects
  ).filter((m) => !m.promotionType || m.promotionType === 'q');

  if (legal.length === 0) return null;

  const sign = forSide === 'white' ? 1 : -1;
  const maxDepth = difficulty === 'recruit' ? 2 : difficulty === 'tactician' ? 3 : 4;
  const budgetMs = difficulty === 'recruit' ? 75 : difficulty === 'tactician' ? 190 : 360;
  const useQ = difficulty !== 'recruit';

  const ctx = createSearchContext(budgetMs, snapshot.effects);
  let ordered = [...legal].sort((a, b) => scoreMoveOrder(b) - scoreMoveOrder(a));
  let bestScored: { move: ChessMove; score: number }[] = ordered.map((m) => ({
    move: m,
    score: -Infinity,
  }));

  // Iterative deepening: finish each full depth cleanly before trusting it
  for (let depth = 1; depth <= maxDepth; depth++) {
    const iterScored: { move: ChessMove; score: number }[] = [];
    let alpha = -Infinity;
    let beta = Infinity;
    let completed = true;

    for (const move of ordered) {
      const nextBoard = applyMoveToBoard(snapshot.board, move);
      const nextCastling = updateCastlingRights(snapshot.castling, move);
      const nextEp =
        move.piece.type === 'p' && Math.abs(move.to.row - move.from.row) === 2
          ? { row: (move.from.row + move.to.row) / 2, col: move.from.col }
          : null;
      const raw = minimax(
        nextBoard,
        oppositeSide(forSide),
        nextCastling,
        nextEp,
        depth - 1,
        1,
        alpha,
        beta,
        useQ,
        ctx
      );
      if (ctx.aborted) {
        completed = false;
        break;
      }

      const nextPosKey = serializePositionKey(nextBoard, oppositeSide(forSide), nextCastling, nextEp);
      const seenCount = snapshot.positionCounts[nextPosKey] ?? 0;
      const isAdvancing = forSide === 'white' ? move.to.row < move.from.row : move.to.row > move.from.row;
      const progressAdjust = (isAdvancing && !move.captured ? 4 : 0) - seenCount * 55;
      const orientedScore = raw * sign + progressAdjust;

      iterScored.push({ move, score: orientedScore });
      if (forSide === 'white' && raw > alpha) alpha = raw;
      if (forSide === 'green' && raw < beta) beta = raw;
    }

    if (completed && iterScored.length === ordered.length) {
      iterScored.sort((a, b) => b.score - a.score);
      bestScored = iterScored;
      ordered = iterScored.map((s) => s.move);
      // Instant exit on forced checkmate found
      if (bestScored[0].score > 90000) break;
    } else {
      break;
    }
  }

  // Ensure sane fallback if even depth 1 aborted
  if (bestScored[0].score === -Infinity) {
    bestScored = ordered
      .map((move) => {
        const nextBoard = applyMoveToBoard(snapshot.board, move);
        return { move, score: evaluateBoard(nextBoard) * sign };
      })
      .sort((a, b) => b.score - a.score);
  }

  // Small human-like variety only when scores are near-equal
  let chosen = bestScored[0];
  if (difficulty === 'recruit' && bestScored.length > 2) {
    if (Math.random() < 0.35 && bestScored[1].score > bestScored[0].score - 140) {
      chosen = bestScored[1];
    }
  } else if (difficulty === 'tactician' && bestScored.length > 1) {
    const closePool = bestScored.filter((s) => s.score >= bestScored[0].score - 14);
    if (closePool.length > 1) {
      chosen = closePool[Math.floor(Math.random() * Math.min(2, closePool.length))];
    }
  }

  const finalMove = assignAiPromotionCharacter(chosen.move, forSide, snapshot.board);
  const checkBoard = applyMoveToBoard(snapshot.board, finalMove);
  const enemy = oppositeSide(forSide);
  const enemyAfterMoves = getLegalMoves(
    checkBoard,
    enemy,
    updateCastlingRights(snapshot.castling, finalMove),
    null,
    snapshot.effects
  );
  const isCheckmate = isInCheck(checkBoard, enemy, snapshot.effects) && enemyAfterMoves.length === 0;

  return {
    move: finalMove,
    score: chosen.score,
    isCheckmate,
  };
}

export function chooseBestMove(
  snapshot: GameSnapshot,
  difficulty: Difficulty,
  forSide: Side = snapshot.turn
): ChessMove | null {
  return chooseBestMoveWithScore(snapshot, difficulty, forSide)?.move ?? null;
}

function assignAiPromotionCharacter(
  move: ChessMove,
  side: Side,
  board: BoardGrid
): ChessMove {
  if (!move.promotionType) return move;
  const choices = getBoardPromotionChoices(board, side, move.piece.characterId);
  const matchingRole = choices.find((c) => c.type === move.promotionType);
  return {
    ...move,
    promotionCharacterId: (matchingRole ?? choices[0]).characterId,
  };
}

export type HintStrategy = 'attack' | 'defense';

export interface StrategicMoveHint {
  move: ChessMove;
  strategy: HintStrategy;
  tag: string;
  reason: string;
  score: number; // oriented centipawn score (higher = better for `forSide`)
}

function getPseudoAttackTargetsFromSquare(
  board: BoardGrid,
  sq: SquareCoord,
  piece: Piece
): SquareCoord[] {
  const targets: SquareCoord[] = [];
  const enemy = oppositeSide(piece.side);

  if (piece.type === 'p') {
    const dir = piece.side === 'white' ? -1 : 1;
    for (const dc of [-1, 1]) {
      const nr = sq.row + dir;
      const nc = sq.col + dc;
      if (inBounds(nr, nc) && board[nr][nc]?.side === enemy) {
        targets.push({ row: nr, col: nc });
      }
    }
    return targets;
  }

  if (piece.type === 'n') {
    const offs = [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1],
    ];
    for (const [dr, dc] of offs) {
      const nr = sq.row + dr;
      const nc = sq.col + dc;
      if (inBounds(nr, nc) && board[nr][nc]?.side === enemy) {
        targets.push({ row: nr, col: nc });
      }
    }
    return targets;
  }

  if (piece.type === 'k') {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = sq.row + dr;
        const nc = sq.col + dc;
        if (inBounds(nr, nc) && board[nr][nc]?.side === enemy) {
          targets.push({ row: nr, col: nc });
        }
      }
    }
    return targets;
  }

  const dirs: [number, number][] = [];
  if (piece.type === 'b' || piece.type === 'q') {
    dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
  }
  if (piece.type === 'r' || piece.type === 'q') {
    dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
  }
  for (const [dr, dc] of dirs) {
    let nr = sq.row + dr;
    let nc = sq.col + dc;
    while (inBounds(nr, nc)) {
      const occ = board[nr][nc];
      if (occ) {
        if (occ.side === enemy) targets.push({ row: nr, col: nc });
        break;
      }
      nr += dr;
      nc += dc;
    }
  }
  return targets;
}

function isPassedPawnMove(boardAfter: BoardGrid, to: SquareCoord, side: Side): boolean {
  const p = boardAfter[to.row][to.col];
  if (!p || p.type !== 'p') return false;
  const enemy = oppositeSide(side);
  const cStart = Math.max(0, to.col - 1);
  const cEnd = Math.min(7, to.col + 1);
  if (side === 'white') {
    for (let r = to.row - 1; r >= 1; r--) {
      for (let c = cStart; c <= cEnd; c++) {
        if (boardAfter[r][c]?.side === enemy && boardAfter[r][c]?.type === 'p') return false;
      }
    }
    return to.row <= 4;
  } else {
    for (let r = to.row + 1; r <= 6; r++) {
      for (let c = cStart; c <= cEnd; c++) {
        if (boardAfter[r][c]?.side === enemy && boardAfter[r][c]?.type === 'p') return false;
      }
    }
    return to.row >= 3;
  }
}

function isOpenFileForRook(boardAfter: BoardGrid, col: number, side: Side): boolean {
  for (let r = 0; r < 8; r++) {
    const p = boardAfter[r][col];
    if (p && p.type === 'p' && p.side === side) return false;
  }
  return true;
}

function getAllAttackedFriendlyCount(board: BoardGrid, side: Side, effects: GameSnapshot['effects']): number {
  const enemy = oppositeSide(side);
  let threatScore = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p || p.side !== side || p.type === 'k') continue;
      if (isSquareAttacked(board, { row: r, col: c }, enemy, effects)) {
        const defended = isSquareAttacked(board, { row: r, col: c }, side, effects);
        threatScore += defended ? PIECE_VALUES[p.type] * 0.45 : PIECE_VALUES[p.type] * 1.1;
      }
    }
  }
  return threatScore;
}

function countProtectedThreatenedAllies(
  boardBefore: BoardGrid,
  boardAfter: BoardGrid,
  side: Side,
  effects: GameSnapshot['effects']
): { count: number; topAllyName: string | null } {
  const enemy = oppositeSide(side);
  let count = 0;
  let bestVal = 0;
  let topAllyName: string | null = null;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = boardAfter[r][c];
      if (!p || p.side !== side || p.type === 'k') continue;
      const sq = { row: r, col: c };
      const attackedBefore =
        boardBefore[r][c]?.id === p.id && isSquareAttacked(boardBefore, sq, enemy, effects);
      const defendedBefore =
        boardBefore[r][c]?.id === p.id && isSquareAttacked(boardBefore, sq, side, effects);
      const attackedAfter = isSquareAttacked(boardAfter, sq, enemy, effects);
      const defendedAfter = isSquareAttacked(boardAfter, sq, side, effects);

      if (attackedBefore && !attackedAfter) {
        count++;
        if (PIECE_VALUES[p.type] >= bestVal) {
          bestVal = PIECE_VALUES[p.type];
          topAllyName = getCharacter(p.characterId).shortName;
        }
      } else if (attackedBefore && !defendedBefore && defendedAfter) {
        count++;
        if (PIECE_VALUES[p.type] >= bestVal) {
          bestVal = PIECE_VALUES[p.type];
          topAllyName = getCharacter(p.characterId).shortName;
        }
      }
    }
  }
  return { count, topAllyName };
}

/**
 * Computes a curated, ranked list of smart, tactically verified Chess Move hints
 * using multi-stage iterative deepening with alpha-beta, TT, and quiescence search.
 * Runs within a strict ~135ms budget so hints are genuinely strong without freezing the UI.
 */
export function suggestMoveHints(
  snapshot: GameSnapshot,
  forSide: Side = snapshot.turn,
  rulesVariant: RulesVariant = 'abilities'
): StrategicMoveHint[] {
  const legal = getLegalMoves(
    snapshot.board,
    forSide,
    snapshot.castling,
    snapshot.enPassantTarget,
    snapshot.effects
  ).filter((m) => !m.promotionType || m.promotionType === 'q');

  if (legal.length === 0) return [];

  const enemy = oppositeSide(forSide);
  const sign = forSide === 'white' ? 1 : -1;
  const currentlyInCheck = isInCheck(snapshot.board, forSide, snapshot.effects);
  const threatBefore = getAllAttackedFriendlyCount(snapshot.board, forSide, snapshot.effects);
  const enemyKingSq = findKing(snapshot.board, enemy);

  const sorted = [...legal].sort((a, b) => scoreMoveOrder(b) - scoreMoveOrder(a));
  const ctx = createSearchContext(135, snapshot.effects);

  // Stage 1: Evaluate EVERY legal move with depth 1 + quiescence (prevents hanging/missed tactics)
  const baseScores = new Map<ChessMove, number>();
  const boardCache = new Map<ChessMove, BoardGrid>();
  const castlingCache = new Map<ChessMove, CastlingRights>();
  const epCache = new Map<ChessMove, SquareCoord | null>();

  for (const move of sorted) {
    const nextBoard = applyMoveToBoard(snapshot.board, move);
    const nextCastling = updateCastlingRights(snapshot.castling, move);
    const nextEp =
      move.piece.type === 'p' && Math.abs(move.to.row - move.from.row) === 2
        ? { row: (move.from.row + move.to.row) / 2, col: move.from.col }
        : null;
    boardCache.set(move, nextBoard);
    castlingCache.set(move, nextCastling);
    epCache.set(move, nextEp);

    const raw = ctx.aborted
      ? evaluateBoard(nextBoard)
      : minimax(nextBoard, enemy, nextCastling, nextEp, 0, 1, -Infinity, Infinity, true, ctx);
    const nextPosKey = serializePositionKey(nextBoard, enemy, nextCastling, nextEp);
    const seenCount = snapshot.positionCounts[nextPosKey] ?? 0;
    baseScores.set(move, raw * sign - seenCount * 50);
  }

  // Stage 2: Deepen top 14 candidates to depth 2 (full 2-ply opponent reply + quiescence!)
  const stage2Candidates = [...sorted]
    .sort((a, b) => (baseScores.get(b) ?? -Infinity) - (baseScores.get(a) ?? -Infinity))
    .slice(0, 14);

  if (!ctx.aborted) {
    for (const move of stage2Candidates) {
      const nextBoard = boardCache.get(move)!;
      const nextCastling = castlingCache.get(move)!;
      const nextEp = epCache.get(move)!;
      const raw = minimax(nextBoard, enemy, nextCastling, nextEp, 1, 1, -Infinity, Infinity, true, ctx);
      if (ctx.aborted) break;
      const nextPosKey = serializePositionKey(nextBoard, enemy, nextCastling, nextEp);
      const seenCount = snapshot.positionCounts[nextPosKey] ?? 0;
      baseScores.set(move, raw * sign - seenCount * 50);
    }
  }

  // Stage 3: Deepen top 6 candidates to depth 3 (catches forks, discovered checks, mates in 2!)
  if (!ctx.aborted) {
    const stage3Candidates = [...stage2Candidates]
      .sort((a, b) => (baseScores.get(b) ?? -Infinity) - (baseScores.get(a) ?? -Infinity))
      .slice(0, 6);
    for (const move of stage3Candidates) {
      const nextBoard = boardCache.get(move)!;
      const nextCastling = castlingCache.get(move)!;
      const nextEp = epCache.get(move)!;
      const raw = minimax(nextBoard, enemy, nextCastling, nextEp, 2, 1, -Infinity, Infinity, true, ctx);
      if (ctx.aborted) break;
      const nextPosKey = serializePositionKey(nextBoard, enemy, nextCastling, nextEp);
      const seenCount = snapshot.positionCounts[nextPosKey] ?? 0;
      baseScores.set(move, raw * sign - seenCount * 50);
    }
  }

  interface EvaluatedCandidate {
    move: ChessMove;
    engineScore: number;
    attackFit: number;
    defenseFit: number;
    attackTag: string;
    attackReason: string;
    defenseTag: string;
    defenseReason: string;
    preferred: HintStrategy;
  }

  const evaluated: EvaluatedCandidate[] = [];

  for (const rawMove of sorted) {
    const move = assignAiPromotionCharacter(rawMove, forSide, snapshot.board);
    const nextBoard = boardCache.get(rawMove)!;
    const nextCastling = castlingCache.get(rawMove)!;
    const nextEp = epCache.get(rawMove)!;
    const engineScore = baseScores.get(rawMove) ?? evaluateBoard(nextBoard) * sign;

    const enemyLegalAfter = getLegalMoves(nextBoard, enemy, nextCastling, nextEp, snapshot.effects);
    const givesCheck = isInCheck(nextBoard, enemy, snapshot.effects);
    const givesCheckmate = givesCheck && enemyLegalAfter.length === 0;

    // Attack diagnostics
    let attackFit = 0;
    let attackTag = 'Attack · Advance';
    let attackReason = 'Claims space & improves attack';

    const movedAfter = nextBoard[move.to.row][move.to.col] ?? move.piece;
    const toAttacked = isSquareAttacked(nextBoard, move.to, enemy, snapshot.effects);
    const toDefended = isSquareAttacked(nextBoard, move.to, forSide, snapshot.effects);
    const destIsSafe = !toAttacked || toDefended;

    const newTargets = getPseudoAttackTargetsFromSquare(nextBoard, move.to, movedAfter);
    const highTargets = newTargets.filter((sq) => {
      const occ = nextBoard[sq.row][sq.col];
      return (
        occ &&
        (occ.type === 'k' ||
          occ.type === 'q' ||
          occ.type === 'r' ||
          occ.type === 'b' ||
          occ.type === 'n' ||
          !isSquareAttacked(nextBoard, sq, enemy, snapshot.effects))
      );
    });

    if (givesCheckmate) {
      attackFit += 1500;
      attackTag = 'Attack · Checkmate';
      attackReason = 'Checkmate!';
    } else if (engineScore > 90000) {
      attackFit += 1100;
      attackTag = 'Attack · Forced Mate';
      attackReason = 'Forces Checkmate sequence!';
    } else if (move.promotionType) {
      attackFit += 280;
      attackTag = 'Attack · Promotion';
      attackReason = 'Promotes to Queen!';
    } else if (givesCheck) {
      attackFit += 170;
      attackTag = 'Attack · Check';
      attackReason = 'Delivers Check & forces King to respond!';
    }

    if (move.captured) {
      const enemyName = getCharacter(move.captured.characterId).shortName;
      const val = PIECE_VALUES[move.captured.type];
      attackFit += 125 + val * 19;
      if (!givesCheckmate && !givesCheck && engineScore <= 90000) {
        attackTag = 'Attack · Capture';
        attackReason = `Wins ${enemyName} (+${val})!`;
      }
    } else if (highTargets.length >= 2 && destIsSafe) {
      const names = highTargets
        .slice(0, 2)
        .map((sq) => getCharacter(nextBoard[sq.row][sq.col]!.characterId).shortName)
        .join(' & ');
      attackFit += 165;
      if (!givesCheck && engineScore <= 90000) {
        attackTag = 'Attack · Fork';
        attackReason = `Double Attack (Fork) on ${names}!`;
      }
    } else if (isPassedPawnMove(nextBoard, move.to, forSide) && destIsSafe) {
      attackFit += 95;
      if (!givesCheck && engineScore <= 90000) {
        attackTag = 'Attack · Passed Pawn';
        attackReason = 'Advances an unstoppable passed pawn!';
      }
    } else if (highTargets.length >= 1 && destIsSafe) {
      const topSq = highTargets[0];
      const topTarget = nextBoard[topSq.row][topSq.col]!;
      const tVal = PIECE_VALUES[topTarget.type];
      if (tVal >= 3) {
        attackFit += 78 + tVal * 9;
        if (!givesCheck && engineScore <= 90000) {
          attackTag = 'Attack · Threat';
          attackReason = `Targets ${getCharacter(topTarget.characterId).shortName}`;
        }
      }
    } else if (
      move.piece.type === 'r' &&
      isOpenFileForRook(nextBoard, move.to.col, forSide) &&
      destIsSafe
    ) {
      attackFit += 68;
      if (!givesCheck && engineScore <= 90000) {
        attackTag = 'Attack · Open File';
        attackReason = 'Seizes an open file with the Rook!';
      }
    }

    if (enemyKingSq && !givesCheckmate && engineScore <= 90000) {
      const distBefore =
        Math.abs(enemyKingSq.row - move.from.row) + Math.abs(enemyKingSq.col - move.from.col);
      const distAfter =
        Math.abs(enemyKingSq.row - move.to.row) + Math.abs(enemyKingSq.col - move.to.col);
      if (distAfter < distBefore && distAfter <= 3 && destIsSafe && move.piece.type !== 'k') {
        attackFit += 42;
        if (attackFit < 62) {
          attackTag = 'Attack · King Assault';
          attackReason = 'Closes in toward the enemy King';
        }
      }
    }

    if (
      attackFit < 35 &&
      move.to.row >= 3 &&
      move.to.row <= 4 &&
      move.to.col >= 2 &&
      move.to.col <= 5
    ) {
      attackFit += 38;
      attackTag = 'Attack · Center Control';
      attackReason = 'Controls key central squares';
    } else if (
      attackFit < 28 &&
      (move.piece.type === 'n' || move.piece.type === 'b' || move.piece.type === 'p')
    ) {
      attackFit += 24;
      attackTag = move.piece.type === 'p' ? 'Attack · Space' : 'Attack · Develop';
      attackReason =
        move.piece.type === 'p'
          ? 'Advances & opens attack lanes'
          : 'Develops piece actively toward the center';
    }

    // Defense diagnostics
    let defenseFit = 0;
    let defenseTag = 'Defense · Solidify';
    let defenseReason = 'Strengthens your defense';

    const threatAfter = getAllAttackedFriendlyCount(nextBoard, forSide, snapshot.effects);
    const threatReduced = threatBefore - threatAfter;
    const rescuedInfo = countProtectedThreatenedAllies(
      snapshot.board,
      nextBoard,
      forSide,
      snapshot.effects
    );

    const movedWasThreatened =
      move.piece.type !== 'k' &&
      isSquareAttacked(snapshot.board, move.from, enemy, snapshot.effects) &&
      (!isSquareAttacked(snapshot.board, move.from, forSide, snapshot.effects) ||
        move.piece.type === 'q' ||
        move.piece.type === 'r');

    if (currentlyInCheck) {
      defenseFit += 950;
      defenseTag = 'Defense · Escape Check';
      defenseReason = 'Resolves Check cleanly!';
    } else if (move.isCastleKingside || move.isCastleQueenside) {
      defenseFit += 195;
      defenseTag = 'Defense · Castle Guard';
      defenseReason = 'Castles to shield your King & activate Rook';
    } else if (movedWasThreatened && !toAttacked) {
      defenseFit += 170 + PIECE_VALUES[move.piece.type] * 15;
      defenseTag = 'Defense · Piece Rescue';
      defenseReason = `Saves ${getCharacter(move.piece.characterId).shortName} from capture!`;
    } else if (rescuedInfo.count > 0 && rescuedInfo.topAllyName && destIsSafe) {
      defenseFit += 135 + rescuedInfo.count * 26;
      defenseTag = 'Defense · Guard Ally';
      defenseReason =
        threatReduced > 0.6
          ? `Blocks enemy line & protects ${rescuedInfo.topAllyName}`
          : `Backs up threatened ${rescuedInfo.topAllyName}`;
    } else if (move.captured && threatReduced > 0.8) {
      defenseFit += 120;
      defenseTag = 'Defense · Remove Threat';
      defenseReason = `Eliminates attacker ${getCharacter(move.captured.characterId).shortName}`;
    } else if (threatReduced > 0.5) {
      defenseFit += 90;
      defenseTag = 'Defense · Block Line';
      defenseReason = 'Reduces enemy pressure on your ranks';
    } else if (
      move.piece.type === 'p' &&
      destIsSafe &&
      ((forSide === 'white' && move.to.row >= 4) || (forSide === 'green' && move.to.row <= 3))
    ) {
      defenseFit += 38;
      defenseTag = 'Defense · Pawn Shield';
      defenseReason = 'Reinforces pawn structure & closes entry lanes';
    } else if (destIsSafe) {
      defenseFit += 22;
      defenseTag = 'Defense · Safe Hold';
      defenseReason = 'Holds key squares safely';
    }

    const chargeNote =
      rulesVariant === 'abilities' && snapshot.charges[forSide] < 3
        ? ` (+${move.captured ? 2 : 1}⚡)`
        : '';

    const preferred: HintStrategy = defenseFit > attackFit + 18 ? 'defense' : 'attack';

    evaluated.push({
      move,
      engineScore,
      attackFit,
      defenseFit,
      attackTag,
      attackReason: `${attackReason}${chargeNote}`,
      defenseTag,
      defenseReason: `${defenseReason}${chargeNote}`,
      preferred,
    });
  }

  evaluated.sort((a, b) => b.engineScore - a.engineScore);
  const bestEngine = evaluated[0].engineScore;

  // Strict blunder guard: only recommend genuinely strong moves within 110cp of the best move
  const soundPool = evaluated.filter(
    (c, idx) => idx === 0 || c.engineScore >= bestEngine - 110
  );

  const picked: StrategicMoveHint[] = [];
  const usedKeys = new Set<string>();
  const keyOf = (m: ChessMove) => `${m.from.row},${m.from.col}->${m.to.row},${m.to.col}`;

  const addCandidate = (c: EvaluatedCandidate, strategy: HintStrategy) => {
    const k = keyOf(c.move);
    if (usedKeys.has(k)) return;
    usedKeys.add(k);
    picked.push({
      move: c.move,
      strategy,
      tag: strategy === 'attack' ? c.attackTag : c.defenseTag,
      reason: strategy === 'attack' ? c.attackReason : c.defenseReason,
      score: c.engineScore,
    });
  };

  // 1. Absolute strongest engine-verified tactical move
  const top = soundPool[0];
  addCandidate(top, top.preferred);

  // 2. Strongest sound move of the opposite strategy (Attack vs Defense)
  const oppStrategy: HintStrategy = top.preferred === 'attack' ? 'defense' : 'attack';
  const oppMatches = soundPool
    .filter((c) => !usedKeys.has(keyOf(c.move)))
    .sort((a, b) =>
      oppStrategy === 'defense'
        ? b.defenseFit + b.engineScore * 0.45 - (a.defenseFit + a.engineScore * 0.45)
        : b.attackFit + b.engineScore * 0.45 - (a.attackFit + a.engineScore * 0.45)
    );
  if (oppMatches.length > 0) {
    addCandidate(oppMatches[0], oppStrategy);
  }

  // 3. Alternate sound Attack move (preferring a different piece)
  const altAttack = soundPool
    .filter((c) => !usedKeys.has(keyOf(c.move)))
    .sort((a, b) => {
      const aDiffPiece = a.move.from.row !== top.move.from.row || a.move.from.col !== top.move.from.col ? 20 : 0;
      const bDiffPiece = b.move.from.row !== top.move.from.row || b.move.from.col !== top.move.from.col ? 20 : 0;
      return b.attackFit + bDiffPiece + b.engineScore * 0.4 - (a.attackFit + aDiffPiece + a.engineScore * 0.4);
    })[0];
  if (altAttack) {
    addCandidate(altAttack, 'attack');
  }

  // 4. Alternate sound Defense / Control move (preferring a different piece)
  const altDefense = soundPool
    .filter((c) => !usedKeys.has(keyOf(c.move)))
    .sort((a, b) => {
      const aDiffPiece = a.move.from.row !== top.move.from.row || a.move.from.col !== top.move.from.col ? 20 : 0;
      const bDiffPiece = b.move.from.row !== top.move.from.row || b.move.from.col !== top.move.from.col ? 20 : 0;
      return b.defenseFit + bDiffPiece + b.engineScore * 0.4 - (a.defenseFit + aDiffPiece + a.engineScore * 0.4);
    })[0];
  if (altDefense) {
    addCandidate(altDefense, 'defense');
  }

  return picked;
}
