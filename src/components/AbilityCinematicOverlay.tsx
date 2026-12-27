import React from 'react';
import { createPortal } from 'react-dom';
import { SquareCoord } from '../game/chessTypes';
import { AbilityCinematicEvent } from '../game/abilityVfx';
import { getCharacterQuote } from '../game/characterVoices';
import { HeroEmblem } from './HeroEmblem';
import { ChessPieceDisc } from './ChessPieceDisc';
import { CoreHeroSpectacles, EldritchMandala } from './CoreHeroSpectacles';
import {
  PhoenixSpectacle,
  ThanosSpectacle,
  InfinityUltronSpectacle,
  GodEmperorDoomSpectacle,
  WolverineSpectacle,
  HelaSpectacle,
  StormSpectacle,
  OdinSpectacle,
  StarPortalSpectacle,
  IronManSpectacle,
  DeadpoolSpectacle,
  SpiderManSpectacle,
  NightcrawlerSpectacle,
  UltronSpectacle,
  QuicksilverSpectacle,
  BlackPantherSpectacle,
  ArrowSpectacle,
  PhotonSpectacle,
} from './AbilitySpectacles';
import { AnimeSpectacles, isAnimeDarkCinema } from './AnimeSpectacles';
import { ChaosSpectacles, isChaosDarkCinema } from './ChaosSpectacles';
import { ArkSpectacles, isArkDarkCinema } from './ArkSpectacles';
import { KnullSpectacle, VenomSpectacle } from './SymbioteSpectacles';
import {
  SculptedArmorShield,
  SculptedSigilRing,
} from './spectacleGeometry';
import { useI18n } from '../game/i18n';

interface AbilityBoardEffectsProps {
  event: AbilityCinematicEvent | null;
  flipped: boolean;
}

function getSquarePercent(coord: SquareCoord, flipped: boolean): { x: number; y: number } {
  const vr = flipped ? 7 - coord.row : coord.row;
  const vc = flipped ? 7 - coord.col : coord.col;
  return { x: vc * 12.5 + 6.25, y: vr * 12.5 + 6.25 };
}

/**
 * Rendered inside the chessboard grid container so every beam, portal,
 * projectile, shield, flame ring, reticle, and gliding piece trail locks accurately onto squares.
 */
export const AbilityBoardEffects: React.FC<AbilityBoardEffectsProps> = ({ event, flipped }) => {
  if (!event) return null;

  const {
    characterId,
    vfx,
    actorSquare,
    targetSquare,
    destinationSquare,
    movedPieces,
    removedSquares,
    revivedSquares,
  } = event;
  const resolvedTarget = targetSquare ?? removedSquares[0]?.coord ?? movedPieces[0]?.to;
  const actorPt = getSquarePercent(actorSquare, flipped);
  const targetPt = resolvedTarget ? getSquarePercent(resolvedTarget, flipped) : null;
  const destPt = destinationSquare ? getSquarePercent(destinationSquare, flipped) : null;

  const isEldritch = characterId === 'dr-strange' || characterId === 'wong';
  const isThor = characterId === 'thor';
  const isCyclops = characterId === 'cyclops';
  const isGambit = characterId === 'gambit';
  const isCap = characterId === 'captain-america';
  const isScarlet = characterId === 'scarlet-witch';
  const isDoom = characterId === 'dr-doom';
  const isTorch = characterId === 'human-torch';
  const isXavier = characterId === 'professor-x';
  const isMagneto = characterId === 'magneto';
  const isShangChi = characterId === 'shang-chi';
  const isAlioth = characterId === 'alioth';
  const isMarvel = characterId === 'captain-marvel';
  const isHulk = characterId === 'hulk';
  const isSentry = characterId === 'sentry';
  // Expanded Marvel roster (26)
  const isJeanGrey = characterId === 'jean-grey';
  const isThanos = characterId === 'thanos';
  const isWolverine = characterId === 'wolverine';
  const isHela = characterId === 'hela';
  const isStorm = characterId === 'storm';
  const isOdin = characterId === 'odin';
  const isAmericaChavez = characterId === 'america-chavez';
  const isIronMan = characterId === 'ironman';
  const isDeadpool = characterId === 'deadpool';
  const isSpiderMan = characterId === 'spider-man';
  const isNightcrawler = characterId === 'nightcrawler';
  const isUltron = characterId === 'ultron';
  const isQuicksilver = characterId === 'quicksilver';
  const isBlackPanther = characterId === 'black-panther';
  const isClint = characterId === 'clint-barton';
  const isKate = characterId === 'kate-bishop';
  const isMonica = characterId === 'monica-rambeau';
  const isVision = characterId === 'vision';
  const isBlackWidow = characterId === 'black-widow';
  const isCassandra = characterId === 'cassandra-nova';
  const isAncientOne = characterId === 'the-ancient-one';
  const isLokiNormal = characterId === 'loki-normal';
  const isRedGuardian = characterId === 'red-guardian';
  const isUsAgent = characterId === 'us-agent';
  const isGhost = characterId === 'ghost';
  const isBeast = characterId === 'beast';
  const isKnull = characterId === 'knull';
  const isVenom = characterId === 'venom';
  const isInfinityUltron = characterId === 'infinity-ultron';
  const isGodEmperorDoom = characterId === 'god-emperor-doom';
  const isAnimeHero = characterId.startsWith('anime-');
  const isChaosHero = characterId.startsWith('chaos-');
  const isArkHero = characterId.startsWith('ark-');

  const hasDarkCinema =
    isJeanGrey ||
    isThanos ||
    isInfinityUltron ||
    isGodEmperorDoom ||
    isHela ||
    isKnull ||
    isVenom ||
    isStorm ||
    isOdin ||
    isDoom ||
    isScarlet ||
    isThor ||
    isCyclops ||
    isSentry ||
    isHulk ||
    isAlioth ||
    isTorch ||
    isEldritch ||
    isMarvel ||
    isMagneto ||
    isXavier ||
    isShangChi ||
    isAnimeDarkCinema(characterId) ||
    isChaosDarkCinema(characterId) ||
    isArkDarkCinema(characterId);

  const hasBespokeExpanded =
    isJeanGrey ||
    isThanos ||
    isInfinityUltron ||
    isGodEmperorDoom ||
    isWolverine ||
    isHela ||
    isKnull ||
    isVenom ||
    isStorm ||
    isOdin ||
    isAmericaChavez ||
    isIronMan ||
    isDeadpool ||
    isSpiderMan ||
    isNightcrawler ||
    isUltron ||
    isQuicksilver ||
    isBlackPanther ||
    isClint ||
    isKate ||
    isMonica ||
    isVision ||
    isBlackWidow ||
    isCassandra ||
    isAncientOne ||
    isLokiNormal ||
    isRedGuardian ||
    isUsAgent ||
    isGhost ||
    isBeast;

  return (
    <div key={event.id} className="absolute inset-0 pointer-events-none z-50 overflow-visible">
      {/* Full-viewport power tint flash so abilities energize the entire screen */}
      {!hasDarkCinema &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            key={`vignette-${event.id}`}
            className="fixed inset-0 z-[70] vfx-vignette-flash pointer-events-none"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${vfx.glow} 0%, transparent 72%)`,
            }}
          />,
          document.body
        )}


      {/* ===== SIGNATURE FLYING PROPS ===== */}
      {/* Thor: Spinning Detailed Stormbreaker Axe */}
      {isThor && targetPt && (
        <div
          className="absolute w-[13%] h-[13%] vfx-projectile-fly"
          style={
            {
              '--from-x': `${actorPt.x}%`,
              '--from-y': `${actorPt.y}%`,
              '--to-x': `${targetPt.x}%`,
              '--to-y': `${targetPt.y}%`,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 64 64" className="w-full h-full overflow-visible">
            <circle cx="32" cy="24" r="22" fill="#38bdf8" opacity="0.22" />
            <path d="M29 10 L35 10 L34 54 Q32 58 29 54 Z" fill="#78350f" stroke="#451a03" strokeWidth="1.4" />
            <path d="M10 14 Q29 10 31 20 L31 30 Q18 35 8 25 Z" fill="#e2e8f0" stroke="#38bdf8" strokeWidth="1.8" />
            <path d="M12 16 Q20 14 25 18" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.85" />
            <path d="M33 16 L49 15 Q52 22 48 29 L33 28 Z" fill="#94a3b8" stroke="#38bdf8" strokeWidth="1.5" />
          </svg>
        </div>
      )}

      {/* Gambit: Tumbling Glowing Magenta Ace Card */}
      {isGambit && targetPt && (
        <div
          className="absolute w-[10%] h-[12%] vfx-projectile-fly"
          style={
            {
              '--from-x': `${actorPt.x}%`,
              '--from-y': `${actorPt.y}%`,
              '--to-x': `${targetPt.x}%`,
              '--to-y': `${targetPt.y}%`,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 48 64" className="w-full h-full overflow-visible">
            <rect x="0" y="0" width="48" height="64" rx="8" fill="#f472b6" opacity="0.28" />
            <rect x="4" y="4" width="40" height="56" rx="5" fill="#fdf2f8" stroke="#ec4899" strokeWidth="3.0" />
            <path d="M24 16 L34 32 L24 48 L14 32 Z" fill="#db2777" stroke="#f9a8d4" strokeWidth="1.2" />
            <circle cx="24" cy="32" r="4" fill="#ffffff" opacity="0.85" />
          </svg>
        </div>
      )}

      {/* Captain America: Spinning Beveled Red-White-Blue Star Shield gliding to protected ally */}
      {isCap && targetPt && (
        <div
          className="absolute w-[13%] h-[13%] vfx-shield-lock"
          style={
            {
              '--from-x': `${actorPt.x}%`,
              '--from-y': `${actorPt.y}%`,
              '--to-x': `${targetPt.x}%`,
              '--to-y': `${targetPt.y}%`,
            } as React.CSSProperties
          }
        >
          <SculptedArmorShield
            outerRing="#dc2626"
            midRing="#f8fafc"
            innerRing="#dc2626"
            coreFill="#1d4ed8"
            starFill="#ffffff"
          />
        </div>
      )}

      {/* ===== CORE LAUNCH ROSTER CINEMATIC SPECTACLES (ALL 31 MARVEL) ===== */}
      {!hasBespokeExpanded && !isAnimeHero && !isChaosHero && !isArkHero && (
        <CoreHeroSpectacles
          event={event}
          actorPt={actorPt}
          targetPt={targetPt}
          destPt={destPt}
          getSquarePercent={(coord) => getSquarePercent(coord, flipped)}
        />
      )}

      {/* ===== ANIME WAR CHESS SHOW-ACCURATE SPECTACLES (ALL 35) ===== */}
      {isAnimeHero && (
        <AnimeSpectacles
          event={event}
          actorPt={actorPt}
          targetPt={targetPt}
          destPt={destPt}
          getSquarePercent={(coord) => getSquarePercent(coord, flipped)}
        />
      )}

      {/* ===== CHAOS CHESS DRAMATIC SPECTACLES ===== */}
      {isChaosHero && (
        <ChaosSpectacles
          event={event}
          actorPt={actorPt}
          targetPt={targetPt}
          destPt={destPt}
          getSquarePercent={(coord) => getSquarePercent(coord, flipped)}
        />
      )}

      {/* ===== ARK SURVIVAL EVOLVED / ASCENDED SPECTACLES (ALL 136 CREATURES) ===== */}
      {isArkHero && (
        <ArkSpectacles
          event={event}
          actorPt={actorPt}
          targetPt={targetPt}
          destPt={destPt}
          getSquarePercent={(coord) => getSquarePercent(coord, flipped)}
        />
      )}

      {/* ===== EXPANDED MARVEL ROSTER CINEMATIC SPECTACLES ===== */}
      {(() => {
        const sqDist = resolvedTarget
          ? Math.max(
              Math.abs(resolvedTarget.row - actorSquare.row),
              Math.abs(resolvedTarget.col - actorSquare.col)
            )
          : 0;
        const isCloseRange = sqDist <= 1;
        return (
          <>
            {isJeanGrey && (
              <PhoenixSpectacle actorPt={actorPt} targetPt={targetPt} destPt={destPt} />
            )}
            {isThanos && <ThanosSpectacle actorPt={actorPt} targetPt={targetPt} />}
            {isInfinityUltron && <InfinityUltronSpectacle actorPt={actorPt} targetPt={targetPt} />}
            {isGodEmperorDoom && <GodEmperorDoomSpectacle actorPt={actorPt} targetPt={targetPt} />}
            {isWolverine && <WolverineSpectacle targetPt={targetPt ?? actorPt} />}
            {isHela && <HelaSpectacle actorPt={actorPt} targetPt={targetPt ?? actorPt} />}
            {isKnull && (
              <KnullSpectacle
                actorPt={actorPt}
                targetPt={targetPt ?? actorPt}
                isCloseRange={isCloseRange}
              />
            )}
            {isStorm && <StormSpectacle actorPt={actorPt} />}
            {isOdin && <OdinSpectacle actorPt={actorPt} targetPt={targetPt} />}
            {isAmericaChavez && <StarPortalSpectacle actorPt={actorPt} targetPt={targetPt} />}
            {isIronMan && <IronManSpectacle actorPt={actorPt} targetPt={targetPt} />}
            {isDeadpool && <DeadpoolSpectacle actorPt={actorPt} targetPt={targetPt} />}
            {isSpiderMan && <SpiderManSpectacle actorPt={actorPt} targetPt={targetPt} />}
            {isVenom && (
              <VenomSpectacle
                actorPt={actorPt}
                targetPt={targetPt}
                isCloseRange={isCloseRange}
              />
            )}
          </>
        );
      })()}
      {isNightcrawler && <NightcrawlerSpectacle actorPt={actorPt} targetPt={targetPt} />}
      {isUltron && <UltronSpectacle actorPt={actorPt} targetPt={targetPt} />}
      {isQuicksilver && <QuicksilverSpectacle actorPt={actorPt} targetPt={targetPt} />}
      {isBlackPanther && <BlackPantherSpectacle actorPt={actorPt} />}
      {isClint && targetPt && (
        <ArrowSpectacle actorPt={actorPt} targetPt={targetPt} color="#c084fc" />
      )}
      {isKate && targetPt && (
        <ArrowSpectacle actorPt={actorPt} targetPt={targetPt} color="#e879f9" />
      )}
      {isMonica && <PhotonSpectacle actorPt={actorPt} targetPt={destPt ?? targetPt} />}

      {/* Remaining Expanded Characters: Crisp bespoke sigils, shards, and streaks */}
      {isAncientOne && (
        <EldritchMandala color="#f59e0b" secondary="#fef08a" sizePct={34} x={actorPt.x} y={actorPt.y} />
      )}
      {isCassandra && (
        <div
          className="absolute w-[32%] h-[32%] vfx-cerebro-ripple rounded-full border-[2.5px]"
          style={{
            left: `${(targetPt ?? actorPt).x}%`,
            top: `${(targetPt ?? actorPt).y}%`,
            borderColor: '#e879f9',
            boxShadow: '0 0 22px rgba(232,121,249,0.75), inset 0 0 18px rgba(244,114,182,0.45)',
          }}
        />
      )}
      {isLokiNormal && (
        <>
          {[actorPt, targetPt]
            .filter((pt): pt is { x: number; y: number } => Boolean(pt))
            .map((pt, idx) => (
              <div
                key={`loki-ill-${idx}`}
                className="absolute w-[28%] h-[28%] vfx-portal-spin"
                style={{
                  left: `${pt.x}%`,
                  top: `${pt.y}%`,
                }}
              >
                <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
                  <circle cx="60" cy="60" r="50" fill="#22c55e" opacity="0.18" />
                  <circle cx="60" cy="60" r="40" fill="rgba(34,197,94,0.16)" stroke="#4ade80" strokeWidth="2.4" strokeDasharray="10 5" />
                  <path d="M24 80 C16 40 34 14 60 42 C86 14 104 40 96 80 C84 54 72 48 60 56 C48 48 36 54 24 80 Z" fill="rgba(250,204,21,0.34)" stroke="#fde047" strokeWidth="2.2" />
                </svg>
              </div>
            ))}
        </>
      )}
      {isBlackWidow && targetPt && (
        <div
          className="absolute w-[22%] h-[22%] vfx-impact-flash"
          style={{
            left: `${targetPt.x}%`,
            top: `${targetPt.y}%`,
          }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            <circle cx="50" cy="50" r="44" fill="#ef4444" opacity="0.2" />
            <polygon points="32,12 68,12 52,50 68,88 32,88 48,50" fill="#ef4444" stroke="#fef08a" strokeWidth="2.2" />
            <polygon points="40,22 60,22 50,45 60,78 40,78 50,55" fill="#dc2626" opacity="0.7" />
          </svg>
        </div>
      )}
      {isVision && (
        <SculptedSigilRing
          x={actorPt.x}
          y={actorPt.y}
          sizePct={28}
          primary="#facc15"
          secondary="#22c55e"
          core="#fef9c3"
          variant="rune"
          className="vfx-impact-flash"
        />
      )}
      {(isRedGuardian || isUsAgent) && (
        <div
          className="absolute w-[26%] h-[26%] vfx-impact-flash"
          style={{
            left: `${actorPt.x}%`,
            top: `${actorPt.y}%`,
          }}
        >
          <SculptedArmorShield
            outerRing={isRedGuardian ? '#dc2626' : '#0f172a'}
            midRing="#f8fafc"
            innerRing={isRedGuardian ? '#dc2626' : '#dc2626'}
            coreFill={isRedGuardian ? '#991b1b' : '#1e293b'}
            starFill={isRedGuardian ? '#facc15' : '#f8fafc'}
          />
        </div>
      )}
      {isGhost && (
        <>
          {[actorPt, destPt ?? targetPt]
            .filter((pt): pt is { x: number; y: number } => Boolean(pt))
            .map((pt, idx) => (
              <SculptedSigilRing
                key={`ghost-phase-${idx}`}
                x={pt.x}
                y={pt.y}
                sizePct={28}
                primary="#f43f5e"
                secondary="#e2e8f0"
                core="#fda4af"
                fillTint="rgba(226,232,240,0.16)"
                variant="hex"
                className="vfx-void-swirl"
              />
            ))}
        </>
      )}



      {/* Gliding Piece Ghost Trails for every piece moved/pushed/pulled/swapped/teleported */}
      {movedPieces.map((mp) => {
        const fromPt = getSquarePercent(mp.from, flipped);
        const toPt = getSquarePercent(mp.to, flipped);
        return (
          <div
            key={`ghost-${mp.piece.id}`}
            className="absolute w-[12.5%] h-[12.5%] flex items-center justify-center vfx-ghost-move"
            style={
              {
                '--from-x': `${fromPt.x}%`,
                '--from-y': `${fromPt.y}%`,
                '--to-x': `${toPt.x}%`,
                '--to-y': `${toPt.y}%`,
              } as React.CSSProperties
            }
          >
            <ChessPieceDisc
              characterId={mp.piece.characterId}
              side={mp.piece.side}
              type={mp.piece.type}
              size="board"
              showRoleBadge={false}
            />
          </div>
        );
      })}

      {/* Vanishing captured piece afterimage */}
      {removedSquares.map((rem) => {
        const pt = getSquarePercent(rem.coord, flipped);
        return (
          <div
            key={`rem-${rem.piece.id}`}
            className="absolute w-[12.5%] h-[12.5%] flex items-center justify-center vfx-piece-vanish"
            style={{
              left: `${pt.x}%`,
              top: `${pt.y}%`,
            }}
          >
            <ChessPieceDisc
              characterId={rem.piece.characterId}
              side={rem.piece.side}
              type={rem.piece.type}
              size="board"
              showRoleBadge={false}
            />
          </div>
        );
      })}

      {/* Revived piece materialize burst */}
      {revivedSquares.map((rev) => {
        const pt = getSquarePercent(rev.coord, flipped);
        return (
          <React.Fragment key={`rev-${rev.piece.id}`}>
            <div
              className="absolute w-[12.5%] h-[12.5%] flex items-center justify-center vfx-piece-revive"
              style={{
                left: `${pt.x}%`,
                top: `${pt.y}%`,
              }}
            >
              <ChessPieceDisc
                characterId={rev.piece.characterId}
                side={rev.piece.side}
                type={rev.piece.type}
                size="board"
                showRoleBadge={false}
              />
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

interface AbilityCutinBannerProps {
  event: AbilityCinematicEvent | null;
  compact?: boolean;
}

/**
 * Off-board HUD notification card displaying the hero emblem, character name,
 * and power unleashed without ever covering the chessboard.
 */
export const AbilityCutinBanner: React.FC<AbilityCutinBannerProps> = ({
  event,
  compact = false,
}) => {
  const { isRtl } = useI18n();
  if (!event) return null;

  const { vfx, characterId, abilityName, side, detail } = event;
  const displayCharName = event.characterName;
  const isWhite = side === 'white';
  const quote = getCharacterQuote(characterId);

  return (
    <div key={event.id} className="w-full" aria-live="polite" dir={isRtl ? 'rtl' : 'ltr'}>
      <div
        className={`relative overflow-hidden rounded-xl border shadow-2xl hud-alert-enter flex items-center ${
          compact ? 'px-2.5 py-1.5 gap-2.5' : 'px-3.5 py-2.5 gap-3.5'
        }`}
        style={{
          background: isWhite
            ? 'linear-gradient(115deg, rgba(10,18,34,0.97) 0%, rgba(12,26,24,0.95) 100%)'
            : 'linear-gradient(115deg, rgba(4,32,18,0.97) 0%, rgba(8,20,18,0.95) 100%)',
          borderColor: vfx.primary,
          boxShadow: `0 10px 28px rgba(0,0,0,0.56), 0 0 20px ${vfx.glow}, inset 0 1px 0 rgba(255,255,255,0.18)`,
        }}
      >
        <div
          className="absolute inset-y-0 left-0 w-24 pointer-events-none vfx-shine-sweep opacity-35"
          style={{
            background: `linear-gradient(90deg, transparent, ${vfx.secondary}, transparent)`,
          }}
        />
        <div
          className="absolute -left-5 top-1/2 -translate-y-1/2 w-24 h-24 rounded-full pointer-events-none opacity-40"
          style={{
            background: `radial-gradient(circle, ${vfx.glow} 0%, transparent 72%)`,
          }}
        />

        <div
          className={`relative rounded-full shrink-0 flex items-center justify-center border-2 shadow-lg ${
            compact ? 'w-8 h-8' : 'w-11 h-11'
          }`}
          style={{
            background: isWhite
              ? 'radial-gradient(circle at 35% 30%, #ffffff, #cbd5e1)'
              : 'radial-gradient(circle at 35% 30%, #2d7d52, #092416)',
            borderColor: vfx.primary,
            boxShadow: `0 0 14px ${vfx.glow}`,
          }}
        >
          <div className={compact ? 'w-5 h-5' : 'w-7 h-7'}>
            <HeroEmblem characterId={characterId} />
          </div>
        </div>

        <div className="min-w-0 flex-1 relative z-10">
          <div className="flex items-center gap-1.5 min-w-0 text-[10px] font-semibold tracking-wide">
            <span className="shrink-0" style={{ color: vfx.primary }}>
              {displayCharName}
            </span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span className="text-slate-300/90 truncate">{vfx.bannerSubtitle}</span>
          </div>
          <div className="flex items-baseline gap-2 min-w-0">
            <span
              className={`font-[var(--font-display)] font-bold text-white leading-tight shrink-0 tracking-wide ${
                compact ? 'text-xs' : 'text-[15px]'
              }`}
              style={{ textShadow: `0 0 10px ${vfx.glow}` }}
            >
              {abilityName}
            </span>
            <span className="text-[11px] italic text-slate-200/90 truncate">
              {quote ? `"${quote}"` : detail}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

