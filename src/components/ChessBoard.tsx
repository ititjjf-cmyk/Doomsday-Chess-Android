import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Shield } from 'lucide-react';
import { AbilityHint, getAbilityDef, getAbilityUsageKey } from '../game/abilities';
import { FILES, findKing, isInCheck, sameSquare } from '../game/chessEngine';
import {
  ChessMove,
  GameSnapshot,
  MapTheme,
  Piece,
  PieceEffectKind,
  PieceType,
  RulesVariant,
  Side,
  SquareCoord,
} from '../game/chessTypes';
import { AbilityCinematicEvent } from '../game/abilityVfx';
import {
  CosmicBurnTrail,
  CosmicCinematicEvent,
  CosmicCrater,
  CosmicSkeletonRemains,
} from '../game/cosmicEntities';
import { getCharacter, PIECE_ROLE_LABELS } from '../game/roster';
import { AbilityBoardEffects } from './AbilityCinematicOverlay';
import { CosmicBoardEffects, CosmicFieldMarks } from './CosmicOverlay';
import { AbilityCanvasVfx } from './AbilityCanvasVfx';
import { ChessPieceDisc } from './ChessPieceDisc';
import { OceanFleetShips } from './OceanFleetShips';
import { useI18n } from '../game/i18n';
import asteroidLightImg from '../assets/images/asteroid_tile_light.webp';
import asteroidDarkImg from '../assets/images/asteroid_tile_dark.webp';

const ASTEROID_SHAPES = [
  'polygon(8% 3%, 88% 1%, 98% 14%, 97% 84%, 84% 96%, 12% 97%, 2% 82%, 3% 14%)',
  'polygon(14% 2%, 91% 4%, 99% 21%, 94% 87%, 79% 98%, 16% 94%, 1% 76%, 4% 18%)',
  'polygon(6% 5%, 83% 1%, 97% 17%, 98% 79%, 88% 97%, 11% 95%, 2% 85%, 1% 22%)',
  'polygon(12% 1%, 86% 6%, 98% 24%, 95% 89%, 74% 98%, 9% 93%, 3% 71%, 2% 12%)',
  'polygon(10% 4%, 92% 2%, 97% 19%, 96% 81%, 82% 97%, 19% 96%, 2% 79%, 5% 15%)',
  'polygon(7% 2%, 81% 3%, 98% 12%, 95% 85%, 86% 98%, 14% 94%, 1% 81%, 4% 20%)',
  'polygon(15% 3%, 89% 2%, 98% 22%, 93% 88%, 78% 96%, 10% 98%, 2% 74%, 3% 16%)',
  'polygon(5% 6%, 87% 1%, 96% 16%, 99% 82%, 83% 98%, 17% 95%, 3% 84%, 2% 17%)',
];

interface ChessBoardProps {
  snapshot: GameSnapshot;
  rulesVariant: RulesVariant;
  selectedSquare: SquareCoord | null;
  inspectedSquare?: SquareCoord | null;
  legalMovesForSelected: ChessMove[];
  abilityModeActive: boolean;
  abilityTargetSquares: SquareCoord[];
  abilityStepTwoOrigin: SquareCoord | null;
  flipped: boolean;
  interactive: boolean;
  hintMove: { from: SquareCoord; to: SquareCoord } | null;
  abilityHint?: AbilityHint | null;
  abilityCinematic?: AbilityCinematicEvent | null;
  cosmicCinematic?: CosmicCinematicEvent | null;
  craters?: CosmicCrater[];
  burnTrails?: CosmicBurnTrail[];
  skeletonRemains?: CosmicSkeletonRemains[];
  rotated90?: boolean;
  wideLayout?: boolean;
  mapTheme?: MapTheme;
  oceanStorm?: boolean;
  onSquareClick: (coord: SquareCoord) => void;
  onSelectSquare: (coord: SquareCoord | null) => void;
  onAbilityTargetClick: (coord: SquareCoord) => void;
  onPieceDrop: (from: SquareCoord, to: SquareCoord) => void;
  onHoverPiece: (
    charInfo: { characterId: string; type: PieceType; side: Side } | null
  ) => void;
}

interface ActiveDrag {
  from: SquareCoord;
  piece: Piece;
  squareSize: number;
  startX: number;
  startY: number;
}

const DRAG_THRESHOLD_PX = 4;
const EMPTY_TRAILS: CosmicBurnTrail[] = [];
const EMPTY_EFFECTS: PieceEffectKind[] = [];

export const ChessBoard: React.FC<ChessBoardProps> = React.memo(({
  snapshot,
  rulesVariant,
  selectedSquare,
  inspectedSquare = null,
  legalMovesForSelected,
  abilityModeActive,
  abilityTargetSquares,
  abilityStepTwoOrigin,
  flipped,
  interactive,
  hintMove,
  abilityHint = null,
  abilityCinematic = null,
  cosmicCinematic = null,
  craters = [],
  burnTrails = EMPTY_TRAILS,
  skeletonRemains = [],
  rotated90 = false,
  wideLayout = false,
  mapTheme = 'classic',
  oceanStorm = true,
  onSquareClick,
  onSelectSquare,
  onAbilityTargetClick,
  onPieceDrop,
  onHoverPiece,
}) => {
  const isSpace = mapTheme === 'space';
  const isOcean = mapTheme === 'ocean';
  const { t, getChar, getRole } = useI18n();
  const boardFrameRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const ghostRef = useRef<HTMLDivElement | null>(null);

  const dragSessionRef = useRef<{
    from: SquareCoord;
    piece: Piece;
    squareSize: number;
    startX: number;
    startY: number;
    active: boolean;
    wasAlreadySelected: boolean;
    pointerId: number;
  } | null>(null);
  const suppressNextClickRef = useRef<boolean>(false);
  const suppressTimerRef = useRef<number | null>(null);

  const [activeDrag, setActiveDrag] = useState<ActiveDrag | null>(null);
  const [dragOver, setDragOver] = useState<SquareCoord | null>(null);

  const whiteKingSq = useMemo(
    () =>
      isInCheck(snapshot.board, 'white', snapshot.effects)
        ? findKing(snapshot.board, 'white')
        : null,
    [snapshot.board, snapshot.effects]
  );
  const greenKingSq = useMemo(
    () =>
      isInCheck(snapshot.board, 'green', snapshot.effects)
        ? findKing(snapshot.board, 'green')
        : null,
    [snapshot.board, snapshot.effects]
  );

  const forceFieldKeys = useMemo(() => {
    const s = new Set<number>();
    for (const f of snapshot.effects.forceFields) {
      s.add(f.row * 8 + f.col);
    }
    return s;
  }, [snapshot.effects.forceFields]);

  const heatTileKeys = useMemo(() => {
    const s = new Set<number>();
    for (const h of snapshot.effects.heatRings) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const r = h.centerRow + dr;
          const c = h.centerCol + dc;
          if (r >= 0 && r < 8 && c >= 0 && c < 8) {
            s.add(r * 8 + c);
          }
        }
      }
    }
    return s;
  }, [snapshot.effects.heatRings]);

  const pieceEffectsMap = useMemo(() => {
    const map = new Map<string, PieceEffectKind[]>();
    for (const ef of snapshot.effects.pieceEffects) {
      const list = map.get(ef.pieceId);
      if (list) list.push(ef.kind);
      else map.set(ef.pieceId, [ef.kind]);
    }
    return map;
  }, [snapshot.effects.pieceEffects]);

  const legalMoveMap = useMemo(() => {
    const map = new Map<number, ChessMove>();
    if (!abilityModeActive) {
      for (const m of legalMovesForSelected) {
        map.set(m.to.row * 8 + m.to.col, m);
      }
    }
    return map;
  }, [abilityModeActive, legalMovesForSelected]);

  const abilityTargetSet = useMemo(() => {
    const s = new Set<number>();
    if (abilityModeActive) {
      for (const t of abilityTargetSquares) {
        s.add(t.row * 8 + t.col);
      }
    }
    return s;
  }, [abilityModeActive, abilityTargetSquares]);

  const rowOrder = flipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
  const colOrder = flipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];

  const getVisualCoord = (sq: SquareCoord) => ({
    x: (flipped ? 7 - sq.col : sq.col) * 12.5 + 6.25,
    y: (flipped ? 7 - sq.row : sq.row) * 12.5 + 6.25,
  });

  const updateGhostPosition = useCallback(
    (clientX: number, clientY: number, squareSize: number) => {
      const frame = boardFrameRef.current;
      const ghost = ghostRef.current;
      if (!frame || !ghost) return;
      const rect = frame.getBoundingClientRect();
      const half = squareSize / 2;
      const localX = rotated90 ? clientY - rect.top : clientX - rect.left;
      const localY = rotated90 ? rect.right - clientX : clientY - rect.top;
      ghost.style.transform = `translate3d(${localX - half}px, ${localY - half}px, 0)`;
    },
    [rotated90]
  );

  const pointToSquare = useCallback(
    (clientX: number, clientY: number): SquareCoord | null => {
      const grid = gridRef.current;
      if (!grid) return null;
      const rect = grid.getBoundingClientRect();
      if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      ) {
        return null;
      }
      const rx = (clientX - rect.left) / rect.width;
      const ry = (clientY - rect.top) / rect.height;
      const visualCol = rotated90
        ? Math.min(7, Math.max(0, Math.floor(ry * 8)))
        : Math.min(7, Math.max(0, Math.floor(rx * 8)));
      const visualRow = rotated90
        ? Math.min(7, Math.max(0, Math.floor((1 - rx) * 8)))
        : Math.min(7, Math.max(0, Math.floor(ry * 8)));
      return {
        row: flipped ? 7 - visualRow : visualRow,
        col: flipped ? 7 - visualCol : visualCol,
      };
    },
    [flipped, rotated90]
  );

  useEffect(() => {
    if (!activeDrag) return;
    updateGhostPosition(activeDrag.startX, activeDrag.startY, activeDrag.squareSize);
  }, [activeDrag, updateGhostPosition]);

  useEffect(() => {
    if ((!interactive || abilityModeActive) && dragSessionRef.current) {
      dragSessionRef.current = null;
      setActiveDrag(null);
      setDragOver(null);
    }
  }, [interactive, abilityModeActive]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const session = dragSessionRef.current;
      if (!session || e.pointerId !== session.pointerId) return;

      const dist = Math.hypot(e.clientX - session.startX, e.clientY - session.startY);
      if (!session.active && dist >= DRAG_THRESHOLD_PX) {
        session.active = true;
        setActiveDrag({
          from: session.from,
          piece: session.piece,
          squareSize: session.squareSize,
          startX: e.clientX,
          startY: e.clientY,
        });
      }

      if (session.active) {
        updateGhostPosition(e.clientX, e.clientY, session.squareSize);
        const sq = pointToSquare(e.clientX, e.clientY);
        setDragOver((prev) => (sameSquare(prev, sq) ? prev : sq));
      }
    };

    const finishDrag = (e: PointerEvent, cancelled: boolean) => {
      const session = dragSessionRef.current;
      if (!session || e.pointerId !== session.pointerId) return;

      dragSessionRef.current = null;

      if (suppressTimerRef.current !== null) {
        window.clearTimeout(suppressTimerRef.current);
        suppressTimerRef.current = null;
      }

      if (session.active) {
        suppressNextClickRef.current = true;
        suppressTimerRef.current = window.setTimeout(() => {
          suppressNextClickRef.current = false;
          suppressTimerRef.current = null;
        }, 60);

        const dropSq = cancelled ? null : pointToSquare(e.clientX, e.clientY);
        setActiveDrag(null);
        setDragOver(null);

        if (dropSq && !sameSquare(dropSq, session.from)) {
          onPieceDrop(session.from, dropSq);
        }
      } else {
        if (!session.wasAlreadySelected && !cancelled) {
          suppressNextClickRef.current = true;
          suppressTimerRef.current = window.setTimeout(() => {
            suppressNextClickRef.current = false;
            suppressTimerRef.current = null;
          }, 60);
        }
        setActiveDrag(null);
        setDragOver(null);
      }
    };

    const onUp = (e: PointerEvent) => finishDrag(e, false);
    const onCancel = (e: PointerEvent) => finishDrag(e, true);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      if (suppressTimerRef.current !== null) {
        window.clearTimeout(suppressTimerRef.current);
        suppressTimerRef.current = null;
      }
    };
  }, [pointToSquare, updateGhostPosition, onPieceDrop]);

  const handleSquarePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    coord: SquareCoord,
    piece: Piece | null
  ) => {
    if (!interactive || abilityModeActive) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    if (!piece || piece.side !== snapshot.turn) return;

    const isFrozen = snapshot.effects.pieceEffects.some(
      (ef) => ef.pieceId === piece.id && ef.kind === 'freeze'
    );
    const grid = gridRef.current;
    const gridRect = grid?.getBoundingClientRect();
    const squareSize = gridRect ? Math.min(gridRect.width, gridRect.height) / 8 : 64;

    const wasAlreadySelected = sameSquare(selectedSquare, coord);
    if (!wasAlreadySelected) {
      onSelectSquare(coord);
    }

    onHoverPiece({
      characterId: piece.characterId,
      type: piece.type,
      side: piece.side,
    });

    if (isFrozen) return;

    dragSessionRef.current = {
      from: coord,
      piece,
      squareSize,
      startX: e.clientX,
      startY: e.clientY,
      active: false,
      wasAlreadySelected,
      pointerId: e.pointerId,
    };
  };

  const hintFromPt = hintMove ? getVisualCoord(hintMove.from) : null;
  const hintToPt = hintMove ? getVisualCoord(hintMove.to) : null;
  const abHintActorPt = abilityHint ? getVisualCoord(abilityHint.actorSquare) : null;
  const abHintTargetPt = abilityHint?.targetSquare ? getVisualCoord(abilityHint.targetSquare) : null;
  const abHintDestPt = abilityHint?.destinationSquare
    ? getVisualCoord(abilityHint.destinationSquare)
    : null;

  return (
    <div
      ref={boardFrameRef}
      dir="ltr"
      className={`${isSpace ? 'board-frame-space' : isOcean ? 'board-frame-ocean' : 'board-frame'} relative rounded-xl p-[3px] select-none ${
        activeDrag ? 'cursor-grabbing' : ''
      } ${
        cosmicCinematic
          ? 'board-cosmic-punch'
          : abilityCinematic?.vfx.shake
          ? 'board-shake'
          : abilityCinematic
          ? 'board-soft-pulse'
          : ''
      }`}
      style={
        wideLayout
          ? {
              width: 'min(100cqw, calc(100cqh * 1.32), 1180px)',
              height: 'min(100cqh, calc(100cqw / 1.32), 894px)',
            }
          : {
              width: 'min(100cqw, 100cqh, 960px)',
              height: 'min(100cqw, 100cqh, 960px)',
            }
      }
    >
      <div
        className={`relative w-full h-full rounded-md ${
          isSpace
            ? 'p-[2px] border border-[#38bdf8]/20 bg-transparent'
            : isOcean
            ? 'py-[7%] px-[3.2%] border-0 bg-transparent'
            : 'p-[2px] border border-[#22c55e]/30 bg-[#07130c]'
        }`}
      >
        <div
          ref={gridRef}
          className={`relative w-full h-full rounded-sm touch-none ${
            isSpace
              ? 'overflow-hidden bg-transparent'
              : isOcean
              ? 'overflow-visible bg-transparent'
              : 'overflow-hidden shadow-inner ring-1 ring-[#22c55e]/30'
          }`}
        >
            {/* Unified high-graphics floating Aircraft Carrier & 4 Battleships (Ocean Map) */}
            {isOcean && <OceanFleetShips stormEnabled={oceanStorm} />}

            <div
              className={`relative z-10 grid grid-cols-8 grid-rows-8 w-full h-full ${
                isSpace ? 'gap-[3px] sm:gap-[4px] p-[2px]' : ''
              }`}
            >
              {rowOrder.map((r) =>
                colOrder.map((c) => {
                  const coord: SquareCoord = { row: r, col: c };
                  const isLight = (r + c) % 2 === 0;
                  const piece = snapshot.board[r][c];
                  const isSelected = sameSquare(selectedSquare, coord);
                  const isDragSource = sameSquare(activeDrag?.from ?? null, coord);
                  const isLastFrom = sameSquare(snapshot.lastMove?.from ?? null, coord);
                  const isLastTo = sameSquare(snapshot.lastMove?.to ?? null, coord);
                  const sqKey = r * 8 + c;
                  const isCheckSq =
                    sameSquare(whiteKingSq, coord) || sameSquare(greenKingSq, coord);
                  const isAbilityTarget = abilityTargetSet.has(sqKey);
                  const isStepTwoOrigin = sameSquare(abilityStepTwoOrigin, coord);
                  const targetMove = legalMoveMap.get(sqKey);
                  const isLegalTarget = Boolean(targetMove);
                  const isCaptureTarget = Boolean(targetMove?.captured);
                  const isDragHover = Boolean(activeDrag && sameSquare(dragOver, coord));
                  const isJustMoved = isLastTo && Boolean(piece) && !isDragSource;
                  const canPickUp =
                    interactive &&
                    !abilityModeActive &&
                    Boolean(piece && piece.side === snapshot.turn);

                  const isForceField = forceFieldKeys.has(sqKey);
                  const isHeatTile = heatTileKeys.has(sqKey);

                  const effectKinds = piece
                    ? pieceEffectsMap.get(piece.id) ?? EMPTY_EFFECTS
                    : EMPTY_EFFECTS;
                  const hasUnusedAbility =
                    rulesVariant === 'abilities' && piece
                      ? Boolean(getAbilityDef(piece.characterId)) &&
                        !snapshot.usedAbilityKeys[getAbilityUsageKey(piece)]
                      : false;

                  const charDef = piece ? getChar(piece.characterId) : null;
                  const ariaLabel =
                    piece && charDef
                      ? `${FILES[c]}${8 - r}: ${piece.side === 'white' ? t('white_label') : t('green_label')} ${charDef.name} (${getRole(piece.type)})${isAbilityTarget ? ` ${t('ability_target_aria')}` : ''}`
                      : `${FILES[c]}${8 - r}${isAbilityTarget ? ` ${t('ability_target_aria')}` : isLegalTarget ? ` ${t('legal_move_aria')}` : ''}`;

                  const visRow = flipped ? 7 - r : r;
                  const visCol = flipped ? 7 - c : c;

                  return (
                    <button
                      key={`${r}-${c}`}
                      type="button"
                      aria-label={ariaLabel}
                      onPointerDown={(e) => handleSquarePointerDown(e, coord, piece)}
                      onDragStart={(e) => e.preventDefault()}
                      onClick={() => {
                        if (suppressNextClickRef.current) {
                          suppressNextClickRef.current = false;
                          return;
                        }
                        if (abilityModeActive) {
                          onAbilityTargetClick(coord);
                          return;
                        }
                        onSquareClick(coord);
                      }}
                      onMouseEnter={() => {
                        if (activeDrag) return;
                        if (piece) {
                          onHoverPiece({
                            characterId: piece.characterId,
                            type: piece.type,
                            side: piece.side,
                          });
                        } else {
                          onHoverPiece(null);
                        }
                      }}
                      onMouseLeave={() => {
                        if (!activeDrag) onHoverPiece(null);
                      }}
                      className={`relative flex items-center justify-center w-full h-full min-w-0 min-h-0 focus:outline-none focus-visible:z-20 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#facc15] ${
                        isSpace
                          ? 'bg-transparent space-asteroid-float'
                          : isOcean
                          ? 'bg-transparent'
                          : isLight
                          ? 'square-light'
                          : 'square-dark'
                      } ${isCheckSq ? 'square-in-check rounded-lg' : ''} ${
                        activeDrag
                          ? 'cursor-grabbing'
                          : isAbilityTarget
                          ? 'cursor-crosshair'
                          : canPickUp
                          ? 'cursor-grab'
                          : interactive
                          ? 'cursor-pointer'
                          : 'cursor-default'
                      }`}
                      style={
                        isSpace
                          ? {
                              animationDuration: `${(13.5 + ((r * 7 + c * 11) % 7) * 1.15).toFixed(2)}s`,
                              animationDelay: `${-(((r * 13 + c * 5) % 14) * 1.45).toFixed(2)}s`,
                            }
                          : undefined
                      }
                    >
                      {/* Lightweight single-layer 3D floating asteroid rock slab (Space Map) */}
                      {isSpace && (() => {
                        const shape = ASTEROID_SHAPES[(r * 5 + c * 3) % ASTEROID_SHAPES.length];
                        const posX = (r * 29 + c * 47) % 100;
                        const posY = (r * 53 + c * 19) % 100;
                        return (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 pointer-events-none"
                            style={{
                              clipPath: shape,
                              backgroundImage: `url(${isLight ? asteroidLightImg : asteroidDarkImg})`,
                              backgroundSize: '185% 185%',
                              backgroundPosition: `${posX}% ${posY}%`,
                              borderBottom: isLight
                                ? '4px solid #334155'
                                : '4px solid #05070e',
                              boxShadow: isLight
                                ? 'inset 0 2px 3px rgba(248,250,252,0.55), inset 0 -4px 7px rgba(15,23,42,0.52)'
                                : 'inset 0 2px 3px rgba(148,163,184,0.3), inset 0 -5px 8px rgba(0,0,0,0.82)',
                            }}
                          />
                        );
                      })()}

                      {/* High-visibility clear checkerboard grid lines revealing the bold warships beneath */}
                      {isOcean && (() => {
                        const isChannelEdgeLeft = visCol === 2 || visCol === 6;
                        const isChannelEdgeRight = visCol === 1 || visCol === 5;
                        const isShipSplitBottom = (visCol < 2 || visCol > 5) && visRow === 3;
                        const isShipSplitTop = (visCol < 2 || visCol > 5) && visRow === 4;
                        return (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute"
                            style={{
                              top: isShipSplitTop ? '3px' : '0px',
                              bottom: isShipSplitBottom ? '3px' : '0px',
                              left: isChannelEdgeLeft ? '3px' : '0px',
                              right: isChannelEdgeRight ? '3px' : '0px',
                              background: isLight
                                ? 'rgba(224, 236, 240, 0.2)'
                                : 'rgba(6, 14, 18, 0.24)',
                              border: isLight
                                ? '1px solid rgba(241, 248, 250, 0.44)'
                                : '1px solid rgba(164, 192, 200, 0.28)',
                            }}
                          />
                        );
                      })()}

                      {/* In-square edge coordinates (saves outer border width) */}
                      {visCol === 0 && (
                        <span
                          className={`absolute top-1 left-1 z-10 text-[9px] sm:text-[10px] font-mono font-bold leading-none pointer-events-none select-none ${
                            isSpace || isOcean
                              ? isLight
                                ? 'text-[#0f172a]/90 drop-shadow-[0_1px_1px_rgba(255,255,255,0.65)]'
                                : 'text-[#e0f2fe]/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]'
                              : isLight
                              ? 'text-[#0a2918]/75'
                              : 'text-[#bbf7d0]/75'
                          }`}
                          aria-hidden="true"
                        >
                          {8 - r}
                        </span>
                      )}
                      {visRow === 7 && (
                        <span
                          className={`absolute bottom-1 right-1 z-10 text-[9px] sm:text-[10px] font-mono font-bold leading-none pointer-events-none select-none ${
                            isSpace || isOcean
                              ? isLight
                                ? 'text-[#0f172a]/90 drop-shadow-[0_1px_1px_rgba(255,255,255,0.65)]'
                                : 'text-[#e0f2fe]/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]'
                              : isLight
                              ? 'text-[#0a2918]/75'
                              : 'text-[#bbf7d0]/75'
                          }`}
                          aria-hidden="true"
                        >
                          {FILES[c]}
                        </span>
                      )}

                      {/* Last move warm gold wash */}
                      {(isLastFrom || isLastTo) && !isCheckSq && (
                        <span
                          className="absolute inset-0 bg-[#f59e0b]/28 pointer-events-none"
                          aria-hidden="true"
                        />
                      )}

                      {/* Human Torch heat ring overlay */}
                      {isHeatTile && (
                        <span
                          className="absolute inset-0 bg-[#f97316]/24 ring-1 ring-inset ring-[#fb923c]/55 pointer-events-none"
                          aria-hidden="true"
                        />
                      )}

                      {/* Sue Storm Force Field tile overlay */}
                      {isForceField && (
                        <span
                          className="absolute inset-1 rounded-md bg-[#38bdf8]/28 border-2 border-[#7dd3fc] flex items-center justify-center text-[#e0f2fe] pointer-events-none z-10 shadow-[inset_0_0_12px_rgba(56,189,248,0.55)]"
                          aria-hidden="true"
                        >
                          <Shield className="w-5 h-5 opacity-80" />
                        </span>
                      )}

                      {/* Hint square wash */}
                      {(sameSquare(hintMove?.from ?? null, coord) ||
                        sameSquare(hintMove?.to ?? null, coord)) && (
                        <span
                          className="absolute inset-0 bg-[#38bdf8]/28 ring-2 ring-inset ring-[#38bdf8]/80 pointer-events-none"
                          aria-hidden="true"
                        />
                      )}

                      {/* Ability Hint hero & opponent target highlights */}
                      {abilityHint && sameSquare(abilityHint.actorSquare, coord) && (
                        <span
                          className="absolute inset-0 bg-[#facc15]/26 ring-[3px] ring-inset ring-[#facc15] shadow-[inset_0_0_14px_rgba(250,204,21,0.5)] pointer-events-none z-15"
                          aria-hidden="true"
                        />
                      )}
                      {abilityHint &&
                        abilityHint.targetSquare &&
                        sameSquare(abilityHint.targetSquare, coord) && (
                          <span
                            className="absolute inset-[3%] rounded-md bg-[#f59e0b]/28 ring-[3px] ring-inset ring-[#facc15] shadow-[0_0_14px_rgba(250,204,21,0.65)] pointer-events-none z-20"
                            aria-hidden="true"
                          />
                        )}
                      {abilityHint &&
                        abilityHint.destinationSquare &&
                        sameSquare(abilityHint.destinationSquare, coord) && (
                          <span
                            className="absolute inset-[5%] rounded-md bg-[#c084fc]/28 ring-[3px] ring-inset ring-[#d8b4fe] shadow-[0_0_12px_rgba(192,132,252,0.6)] pointer-events-none z-20"
                            aria-hidden="true"
                          />
                        )}

                      {/* Selected square frame */}
                      {(isSelected || isStepTwoOrigin) && (
                        <span
                          className={`absolute inset-0 pointer-events-none ${
                            isStepTwoOrigin
                              ? 'bg-[#a855f7]/28 ring-2 ring-inset ring-[#c084fc]'
                              : 'bg-[#facc15]/22 ring-2 ring-inset ring-[#facc15]'
                          }`}
                          aria-hidden="true"
                        />
                      )}

                      {/* Ability Target Square Reticle */}
                      {isAbilityTarget && (
                        <span
                          className="absolute inset-[4%] z-25 rounded-md bg-[#38bdf8]/24 ring-[3px] ring-inset ring-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.55)] pointer-events-none"
                          aria-hidden="true"
                        />
                      )}

                      {/* Active drag snap ring under lifted piece */}
                      {isDragHover && (
                        <span
                          className={`absolute inset-0 pointer-events-none z-20 ${
                            isLegalTarget
                              ? isCaptureTarget
                                ? 'bg-[#ef4444]/24 ring-3 ring-inset ring-[#ef4444]'
                                : 'bg-[#22c55e]/22 ring-3 ring-inset ring-[#4ade80]'
                              : 'bg-white/14 ring-2 ring-inset ring-white/75'
                          }`}
                          aria-hidden="true"
                        />
                      )}

                      {/* Quiet legal move indicator dot */}
                      {isLegalTarget && !isCaptureTarget && (
                        <span
                          className={`relative z-10 h-[26%] max-w-[26%] aspect-square rounded-full pointer-events-none shadow-sm transition-transform duration-100 ${
                            isDragHover ? 'scale-125' : ''
                          } ${
                            isSpace
                              ? isLight
                                ? 'bg-[#0284c7]/75 ring-2 ring-white/80 shadow-[0_0_8px_rgba(56,189,248,0.6)]'
                                : 'bg-[#7dd3fc]/85 ring-2 ring-[#0f172a]/70 shadow-[0_0_10px_rgba(125,211,252,0.7)]'
                              : isLight
                              ? 'bg-[#064e3b]/55 ring-2 ring-white/55'
                              : 'bg-[#86efac]/70 ring-2 ring-[#052e16]/55'
                          }`}
                          aria-hidden="true"
                        />
                      )}

                      {/* Capture target reticle */}
                      {isCaptureTarget && (
                        <span
                          className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
                          aria-hidden="true"
                        >
                          <span className="h-[88%] max-w-[88%] aspect-square rounded-full border-[3px] border-[#ef4444]/90 shadow-[0_0_0_2px_rgba(0,0,0,0.35)]" />
                        </span>
                      )}

                      {/* Top-down Piece Disc */}
                      {piece && (
                        <div
                          className={`relative z-10 flex items-center justify-center w-full h-full pointer-events-none transition-opacity duration-100 ${
                            isDragSource ? 'opacity-28 scale-95' : 'opacity-100'
                          }`}
                        >
                          <ChessPieceDisc
                            characterId={piece.characterId}
                            side={piece.side}
                            type={piece.type}
                            size="board"
                            selected={isSelected && !isDragSource}
                            isRecent={isJustMoved}
                            hasUnusedAbility={hasUnusedAbility}
                            effectKinds={effectKinds}
                          />
                        </div>
                      )}

                      {/* Crisp Nameplate Badge on Selected or Clicked Piece */}
                      {piece &&
                        charDef &&
                        !isDragSource &&
                        (isSelected || sameSquare(inspectedSquare, coord)) && (() => {
                          const horizAlign =
                            visCol === 0
                              ? 'left-0.5'
                              : visCol === 7
                              ? 'right-0.5'
                              : 'left-1/2 -translate-x-1/2';
                          const vertAlign =
                            visRow === 0 ? 'top-[calc(100%-2px)]' : 'bottom-[calc(100%-2px)]';
                          return (
                            <span
                              className={`absolute ${horizAlign} ${vertAlign} z-40 px-1.5 py-0.5 rounded text-[10px] font-bold tracking-tight whitespace-nowrap shadow-lg pointer-events-none border ${
                                piece.side === 'white'
                                  ? 'bg-[#0f172a]/95 text-[#f8fafc] border-[#facc15]/80'
                                  : 'bg-[#052e16]/95 text-[#dcfce7] border-[#4ade80]/80'
                              }`}
                            >
                              {charDef.name}
                            </span>
                          );
                        })()}
                    </button>
                  );
                })
              )}
            </div>

            {hintFromPt && hintToPt && (
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none z-30"
                aria-hidden="true"
              >
                <defs>
                  <marker
                    id="hint-arrowhead"
                    markerWidth="4.2"
                    markerHeight="4.2"
                    refX="3.6"
                    refY="2.1"
                    orient="auto"
                  >
                    <polygon points="0 0, 4.2 2.1, 0 4.2" fill="#38bdf8" />
                  </marker>
                </defs>
                <circle
                  cx={hintFromPt.x}
                  cy={hintFromPt.y}
                  r="1.4"
                  fill="#38bdf8"
                  opacity="0.85"
                />
                <line
                  x1={hintFromPt.x}
                  y1={hintFromPt.y}
                  x2={hintToPt.x}
                  y2={hintToPt.y}
                  stroke="#38bdf8"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  markerEnd="url(#hint-arrowhead)"
                  opacity="0.92"
                />
                <circle
                  cx={hintToPt.x}
                  cy={hintToPt.y}
                  r="1.8"
                  fill="#38bdf8"
                  stroke="#0f172a"
                  strokeWidth="0.45"
                  opacity="0.95"
                />
              </svg>
            )}

            {abHintActorPt && abHintTargetPt && (
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none z-30"
                aria-hidden="true"
              >
                <defs>
                  <marker
                    id="ability-hint-arrowhead"
                    markerWidth="4.4"
                    markerHeight="4.4"
                    refX="3.7"
                    refY="2.2"
                    orient="auto"
                  >
                    <polygon points="0 0, 4.4 2.2, 0 4.4" fill="#facc15" />
                  </marker>
                  <marker
                    id="ability-hint-step2-arrowhead"
                    markerWidth="4.2"
                    markerHeight="4.2"
                    refX="3.6"
                    refY="2.1"
                    orient="auto"
                  >
                    <polygon points="0 0, 4.2 2.1, 0 4.2" fill="#d8b4fe" />
                  </marker>
                </defs>
                {/* Glow halo */}
                <line
                  x1={abHintActorPt.x}
                  y1={abHintActorPt.y}
                  x2={abHintTargetPt.x}
                  y2={abHintTargetPt.y}
                  stroke="#f59e0b"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  opacity="0.32"
                />
                <line
                  x1={abHintActorPt.x}
                  y1={abHintActorPt.y}
                  x2={abHintTargetPt.x}
                  y2={abHintTargetPt.y}
                  stroke="#facc15"
                  strokeWidth="1.9"
                  strokeDasharray="3.2 2"
                  strokeLinecap="round"
                  markerEnd="url(#ability-hint-arrowhead)"
                  opacity="0.98"
                />
                <circle
                  cx={abHintTargetPt.x}
                  cy={abHintTargetPt.y}
                  r="1.9"
                  fill="#facc15"
                  stroke="#0f172a"
                  strokeWidth="0.45"
                  opacity="0.96"
                />
                {abHintDestPt && (
                  <>
                    <line
                      x1={abHintTargetPt.x}
                      y1={abHintTargetPt.y}
                      x2={abHintDestPt.x}
                      y2={abHintDestPt.y}
                      stroke="#d8b4fe"
                      strokeWidth="1.8"
                      strokeDasharray="2.6 1.8"
                      strokeLinecap="round"
                      markerEnd="url(#ability-hint-step2-arrowhead)"
                      opacity="0.96"
                    />
                    <circle
                      cx={abHintDestPt.x}
                      cy={abHintDestPt.y}
                      r="1.8"
                      fill="#d8b4fe"
                      stroke="#0f172a"
                      strokeWidth="0.45"
                      opacity="0.96"
                    />
                  </>
                )}
              </svg>
            )}

            <CosmicFieldMarks
              craters={craters}
              burnTrails={burnTrails}
              skeletonRemains={skeletonRemains}
              flipped={flipped}
            />
            <AbilityBoardEffects event={abilityCinematic} flipped={flipped} />
            <CosmicBoardEffects
              event={cosmicCinematic}
              flipped={flipped}
              mapTheme={mapTheme}
            />
            <AbilityCanvasVfx
              abilityEvent={abilityCinematic}
              cosmicEvent={cosmicCinematic}
              flipped={flipped}
              mapTheme={mapTheme}
              boardRef={gridRef}
              rotated90={rotated90}
            />
            {(cosmicCinematic || abilityCinematic?.vfx.shake) &&
              typeof document !== 'undefined' &&
              createPortal(
                <div
                  key={`flash-${cosmicCinematic?.id ?? abilityCinematic?.id}`}
                  className="fixed inset-0 pointer-events-none z-[71] board-impact-flash"
                  style={{
                    background: cosmicCinematic
                      ? `radial-gradient(circle, rgba(255,255,255,0.52) 0%, ${cosmicCinematic.entity.primary}3d 48%, transparent 82%)`
                      : `radial-gradient(circle, rgba(255,255,255,0.38) 0%, ${abilityCinematic?.vfx.primary ?? '#38bdf8'}2d 50%, transparent 82%)`,
                  }}
                />,
                document.body
              )}
        </div>
      </div>

      {/* Floating lifted piece disc following cursor or finger at 60fps */}
      {activeDrag && (
        <div
          ref={ghostRef}
          className="absolute top-0 left-0 z-[100] pointer-events-none flex items-center justify-center will-change-transform"
          style={{
            width: `${activeDrag.squareSize}px`,
            height: `${activeDrag.squareSize}px`,
          }}
        >
          <div className="w-full h-full flex items-center justify-center scale-[1.15] drop-shadow-[0_14px_20px_rgba(0,0,0,0.65)]">
            <ChessPieceDisc
              characterId={activeDrag.piece.characterId}
              side={activeDrag.piece.side}
              type={activeDrag.piece.type}
              size="board"
              selected={false}
            />
          </div>
        </div>
      )}
    </div>
  );
});
