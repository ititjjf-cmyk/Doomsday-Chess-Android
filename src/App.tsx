import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpDown,
  BookOpen,
  Flag,
  Home,
  Lightbulb,
  Music,
  Palette,
  RotateCcw,
  RotateCw,
  ShieldAlert,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  Swords,
  Undo2,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import castleWindowsGreenBg from './assets/images/castle_windows_green_1798145879419.jpg';
import { BackgroundMusicPlayer } from './components/BackgroundMusicPlayer';
import { AbilityCutinBanner } from './components/AbilityCinematicOverlay';
import {
  DEFAULT_PIECE_COLORS,
  PieceColors,
  PieceColorsProvider,
  isValidPieceColorId,
} from './game/pieceColors';
import {
  DEFAULT_PIECE_SKINS,
  PieceSkins,
  PieceSkinsProvider,
  isValidPieceSkinId,
} from './game/pieceSkins';
import { ChessBoard } from './components/ChessBoard';
import { ChessPieceDisc } from './components/ChessPieceDisc';
import { CosmicCutinBanner } from './components/CosmicOverlay';
import { DoomThroneBackdrop } from './components/DoomThroneBackdrop';
import { SpaceVoidBackdrop } from './components/SpaceVoidBackdrop';
import { OceanFleetBackdrop } from './components/OceanFleetBackdrop';
import { HollowMenuScreen } from './components/HollowMenuScreen';
import { GuideView } from './components/GuideView';
import { HeroEmblem } from './components/HeroEmblem';
import { BoardEditorModal } from './components/BoardEditorModal';
import { OptionsModal } from './components/OptionsModal';
import { PromotionModal } from './components/PromotionModal';
import { getLocalizedCosmic, useI18n } from './game/i18n';
import {
  DEFAULT_MUSIC_MIX_LEVEL,
  DEFAULT_MUSIC_PLAY_MODE,
  DEFAULT_MUSIC_TRACK_ID,
  DEFAULT_MUSIC_VOLUME,
  FAINT_MUSIC_MULTIPLIER,
  MUSIC_TRACKS,
  MusicMixLevel,
  MusicPlayMode,
  getMusicTrackById,
  getNextMusicTrackId,
} from './game/musicLibrary';
import {
  AbilityCinematicEvent,
  diffBoardsForCinematic,
  getAbilityVfx,
} from './game/abilityVfx';
import {
  ABILITY_CHARGE_COST,
  AbilityHint,
  executeAbility,
  getAbilityAvailability,
  getAbilityDef,
  getAbilityTargetSquares,
  getEffectiveAbilityDef,
  suggestAbilityHints,
} from './game/abilities';
import { computeAiTurnAsync } from './game/aiClient';
import {
  COSMIC_KILL_COST,
  CosmicBurnTrail,
  CosmicCinematicEvent,
  CosmicCrater,
  CosmicSkeletonRemains,
  DEFAULT_COSMIC_LOADOUT,
  DOOM_BURN_TRAIL_MS,
  DOOM_SKELETON_MS,
  GALACTUS_CRATER_MS,
  MAX_COSMIC_EQUIPPED,
  canSummonCosmicEntity,
  executeCosmicSummon,
  getCosmicEntitiesForSide,
  getCosmicEntity,
  getCosmicTargets,
  isCosmicEntityUnlocked,
} from './game/cosmicEntities';
import {
  StrategicMoveHint,
  suggestMoveHints,
} from './game/chessAI';
import {
  createInitialSnapshot,
  executeMove,
  findKing,
  getLegalMovesFromSquare,
  getMaterialScore,
  isInCheck,
  oppositeSide,
  sameSquare,
  toAlgebraic,
} from './game/chessEngine';
import {
  ActiveTab,
  ChessMove,
  CosmicEntityId,
  Difficulty,
  GameMode,
  GamePhase,
  GameSection,
  GameSnapshot,
  MapTheme,
  PieceType,
  PlayerStats,
  RulesVariant,
  Side,
  SquareCoord,
} from './game/chessTypes';
import {
  ANIME_DEFAULT_COSMIC_LOADOUT,
  ANIME_GREEN_BACK_RANK,
  ANIME_GREEN_PAWNS,
  ANIME_WHITE_BACK_RANK,
  ANIME_WHITE_PAWNS,
} from './game/animeRoster';
import {
  ARK_DEFAULT_COSMIC_LOADOUT,
  ARK_GREEN_BACK_RANK,
  ARK_GREEN_PAWNS,
  ARK_WHITE_BACK_RANK,
  ARK_WHITE_PAWNS,
} from './game/arkRoster';
import {
  CHAOS_DEFAULT_COSMIC_LOADOUT,
  CHAOS_GREEN_BACK_RANK,
  CHAOS_GREEN_PAWNS,
  CHAOS_WHITE_BACK_RANK,
  CHAOS_WHITE_PAWNS,
} from './game/chaosRoster';
import {
  DEFAULT_WHITE_BACK_RANK,
  DEFAULT_WHITE_PAWNS,
  GREEN_BACK_RANK,
  GREEN_PAWNS,
  getCharacter,
  isValidCharacterId,
  PIECE_ROLE_LABELS,
  PIECE_VALUES,
} from './game/roster';
import {
  playAbilitySound,
  playCaptureSound,
  playCastleSound,
  playCheckSound,
  playCosmicSound,
  playGameOverSound,
  playMoveSound,
  playPromotionSound,
  setSfxVolume as applySfxVolume,
} from './game/sound';

const STATS_STORAGE_KEY = 'doomsday_chess_stats_v1';
const SETTINGS_STORAGE_KEY = 'doomsday_chess_settings_v1';
const CONFIGS_STORAGE_KEY = 'doomsday_chess_configs_v1';

interface SectionBoardConfig {
  whiteBackRank: string[];
  whitePawns: string[];
  greenBackRank: string[];
  greenPawns: string[];
  cosmicLoadout: Record<Side, CosmicEntityId[]>;
  pieceColors: PieceColors;
  pieceSkins?: PieceSkins;
}

interface SavedConfigsStore {
  section: GameSection;
  marvel: SectionBoardConfig;
  anime: SectionBoardConfig;
  chaos: SectionBoardConfig;
  ark: SectionBoardConfig;
}

const VALID_COSMIC_IDS = new Set<CosmicEntityId>([
  'galactus',
  'shalla-bal',
  'loki-god-of-stories',
  'god-emperor-doom',
  'god-doom-reality-rip',
  'thanos-snap',
  'infinity-ultron-cosmic',
]);

function makeDefaultSectionConfig(
  section: GameSection,
  colors: PieceColors,
  skins: PieceSkins
): SectionBoardConfig {
  if (section === 'anime') {
    return {
      whiteBackRank: [...ANIME_WHITE_BACK_RANK],
      whitePawns: [...ANIME_WHITE_PAWNS],
      greenBackRank: [...ANIME_GREEN_BACK_RANK],
      greenPawns: [...ANIME_GREEN_PAWNS],
      cosmicLoadout: {
        white: [...ANIME_DEFAULT_COSMIC_LOADOUT.white],
        green: [...ANIME_DEFAULT_COSMIC_LOADOUT.green],
      },
      pieceColors: { ...colors },
      pieceSkins: { ...skins },
    };
  }
  if (section === 'chaos') {
    return {
      whiteBackRank: [...CHAOS_WHITE_BACK_RANK],
      whitePawns: [...CHAOS_WHITE_PAWNS],
      greenBackRank: [...CHAOS_GREEN_BACK_RANK],
      greenPawns: [...CHAOS_GREEN_PAWNS],
      cosmicLoadout: {
        white: [...CHAOS_DEFAULT_COSMIC_LOADOUT.white],
        green: [...CHAOS_DEFAULT_COSMIC_LOADOUT.green],
      },
      pieceColors: { ...colors },
      pieceSkins: { ...skins },
    };
  }
  if (section === 'ark') {
    return {
      whiteBackRank: [...ARK_WHITE_BACK_RANK],
      whitePawns: [...ARK_WHITE_PAWNS],
      greenBackRank: [...ARK_GREEN_BACK_RANK],
      greenPawns: [...ARK_GREEN_PAWNS],
      cosmicLoadout: {
        white: [...ARK_DEFAULT_COSMIC_LOADOUT.white],
        green: [...ARK_DEFAULT_COSMIC_LOADOUT.green],
      },
      pieceColors: { ...colors },
      pieceSkins: { ...skins },
    };
  }
  return {
    whiteBackRank: [...DEFAULT_WHITE_BACK_RANK],
    whitePawns: [...DEFAULT_WHITE_PAWNS],
    greenBackRank: [...GREEN_BACK_RANK],
    greenPawns: [...GREEN_PAWNS],
    cosmicLoadout: {
      white: [...DEFAULT_COSMIC_LOADOUT.white],
      green: [...DEFAULT_COSMIC_LOADOUT.green],
    },
    pieceColors: { ...colors },
    pieceSkins: { ...skins },
  };
}

function sanitizeCharacterLineup(raw: unknown, fallback: string[]): string[] {
  if (!Array.isArray(raw) || raw.length !== fallback.length) return [...fallback];
  return raw.map((item, idx) =>
    typeof item === 'string' && isValidCharacterId(item) ? item : fallback[idx]
  );
}

function sanitizeCosmicList(raw: unknown, fallback: CosmicEntityId[]): CosmicEntityId[] {
  if (!Array.isArray(raw)) return [...fallback].slice(0, MAX_COSMIC_EQUIPPED);
  return Array.from(
    new Set(
      raw.filter(
        (item): item is CosmicEntityId =>
          typeof item === 'string' && VALID_COSMIC_IDS.has(item as CosmicEntityId)
      )
    )
  ).slice(0, MAX_COSMIC_EQUIPPED);
}

function sanitizeSectionConfig(
  raw: unknown,
  fallback: SectionBoardConfig
): SectionBoardConfig {
  if (!raw || typeof raw !== 'object') return fallback;
  const obj = raw as Partial<SectionBoardConfig>;
  const rawColors = obj.pieceColors as { white?: unknown; green?: unknown } | undefined;
  const rawSkins = obj.pieceSkins as { white?: unknown; green?: unknown } | undefined;
  const fallbackSkins = fallback.pieceSkins ?? DEFAULT_PIECE_SKINS;
  return {
    whiteBackRank: sanitizeCharacterLineup(obj.whiteBackRank, fallback.whiteBackRank),
    whitePawns: sanitizeCharacterLineup(obj.whitePawns, fallback.whitePawns),
    greenBackRank: sanitizeCharacterLineup(obj.greenBackRank, fallback.greenBackRank),
    greenPawns: sanitizeCharacterLineup(obj.greenPawns, fallback.greenPawns),
    cosmicLoadout: {
      white: sanitizeCosmicList(obj.cosmicLoadout?.white, fallback.cosmicLoadout.white),
      green: sanitizeCosmicList(obj.cosmicLoadout?.green, fallback.cosmicLoadout.green),
    },
    pieceColors: {
      white: isValidPieceColorId(rawColors?.white)
        ? rawColors!.white
        : fallback.pieceColors.white,
      green: isValidPieceColorId(rawColors?.green)
        ? rawColors!.green
        : fallback.pieceColors.green,
    },
    pieceSkins: {
      white: isValidPieceSkinId(rawSkins?.white)
        ? rawSkins!.white
        : fallbackSkins.white,
      green: isValidPieceSkinId(rawSkins?.green)
        ? rawSkins!.green
        : fallbackSkins.green,
    },
  };
}

function loadSavedConfigs(fallbackColors: PieceColors, fallbackSkins: PieceSkins): SavedConfigsStore {
  const defaultMarvel = makeDefaultSectionConfig('marvel', fallbackColors, fallbackSkins);
  const defaultAnime = makeDefaultSectionConfig('anime', fallbackColors, fallbackSkins);
  const defaultChaos = makeDefaultSectionConfig('chaos', fallbackColors, fallbackSkins);
  const defaultArk = makeDefaultSectionConfig('ark', fallbackColors, fallbackSkins);
  try {
    const raw = localStorage.getItem(CONFIGS_STORAGE_KEY);
    if (!raw) {
      return {
        section: 'marvel',
        marvel: defaultMarvel,
        anime: defaultAnime,
        chaos: defaultChaos,
        ark: defaultArk,
      };
    }
    const parsed = JSON.parse(raw) as Partial<SavedConfigsStore>;
    const sec: GameSection =
      parsed.section === 'ark'
        ? 'ark'
        : parsed.section === 'chaos'
        ? 'chaos'
        : parsed.section === 'anime'
        ? 'anime'
        : 'marvel';
    return {
      section: sec,
      marvel: sanitizeSectionConfig(parsed.marvel, defaultMarvel),
      anime: sanitizeSectionConfig(parsed.anime, defaultAnime),
      chaos: sanitizeSectionConfig(parsed.chaos, defaultChaos),
      ark: sanitizeSectionConfig(parsed.ark, defaultArk),
    };
  } catch {
    return {
      section: 'marvel',
      marvel: defaultMarvel,
      anime: defaultAnime,
      chaos: defaultChaos,
      ark: defaultArk,
    };
  }
}

function persistSavedConfigs(store: SavedConfigsStore): void {
  try {
    localStorage.setItem(CONFIGS_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage errors
  }
}

const DEFAULT_STATS: PlayerStats = {
  wins: 0,
  losses: 0,
  draws: 0,
  bestWinMoves: null,
};

function loadStats(): PlayerStats {
  try {
    const raw = localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return DEFAULT_STATS;
    const parsed = JSON.parse(raw) as Partial<PlayerStats>;
    return {
      wins: typeof parsed.wins === 'number' ? parsed.wins : 0,
      losses: typeof parsed.losses === 'number' ? parsed.losses : 0,
      draws: typeof parsed.draws === 'number' ? parsed.draws : 0,
      bestWinMoves: typeof parsed.bestWinMoves === 'number' ? parsed.bestWinMoves : null,
    };
  } catch {
    return DEFAULT_STATS;
  }
}

function loadSettings(): {
  difficulty: Difficulty;
  muted: boolean;
  rulesVariant: RulesVariant;
  musicEnabled: boolean;
  musicTrackId: string;
  musicPlayMode: MusicPlayMode;
  musicMixLevel: MusicMixLevel;
  musicVolume: number;
  sfxVolume: number;
  pieceColors: PieceColors;
  pieceSkins: PieceSkins;
  mapTheme: MapTheme;
  oceanStorm: boolean;
} {
  const defaults = {
    difficulty: 'tactician' as Difficulty,
    muted: false,
    rulesVariant: 'abilities' as RulesVariant,
    musicEnabled: true,
    musicTrackId: DEFAULT_MUSIC_TRACK_ID,
    musicPlayMode: DEFAULT_MUSIC_PLAY_MODE,
    musicMixLevel: DEFAULT_MUSIC_MIX_LEVEL,
    musicVolume: DEFAULT_MUSIC_VOLUME,
    sfxVolume: 0.8,
    pieceColors: { ...DEFAULT_PIECE_COLORS },
    pieceSkins: { ...DEFAULT_PIECE_SKINS },
    mapTheme: 'classic' as MapTheme,
    oceanStorm: true,
  };
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as {
      difficulty?: Difficulty;
      muted?: boolean;
      rulesVariant?: RulesVariant;
      musicEnabled?: boolean;
      musicTrackId?: string;
      musicPlayMode?: MusicPlayMode;
      musicMixLevel?: MusicMixLevel;
      musicVolume?: number;
      sfxVolume?: number;
      pieceColors?: { white?: unknown; green?: unknown };
      pieceSkins?: { white?: unknown; green?: unknown };
      mapTheme?: MapTheme;
      oceanStorm?: boolean;
    };
    const diff =
      parsed.difficulty === 'recruit' ||
      parsed.difficulty === 'tactician' ||
      parsed.difficulty === 'doom'
        ? parsed.difficulty
        : 'tactician';
    const rv: RulesVariant = parsed.rulesVariant === 'classic' ? 'classic' : 'abilities';
    const validTrackId = MUSIC_TRACKS.some((t) => t.id === parsed.musicTrackId)
      ? (parsed.musicTrackId as string)
      : DEFAULT_MUSIC_TRACK_ID;
    const validPlayMode: MusicPlayMode =
      parsed.musicPlayMode === 'repeat' ||
      parsed.musicPlayMode === 'once' ||
      parsed.musicPlayMode === 'auto'
        ? parsed.musicPlayMode
        : DEFAULT_MUSIC_PLAY_MODE;
    const validMixLevel: MusicMixLevel =
      parsed.musicMixLevel === 'normal' ? 'normal' : 'faint';
    const validVolume =
      typeof parsed.musicVolume === 'number' && Number.isFinite(parsed.musicVolume)
        ? Math.max(0, Math.min(1, parsed.musicVolume))
        : DEFAULT_MUSIC_VOLUME;
    const validSfxVolume =
      typeof parsed.sfxVolume === 'number' && Number.isFinite(parsed.sfxVolume)
        ? Math.max(0, Math.min(1, parsed.sfxVolume))
        : 0.8;
    const validPieceColors: PieceColors = {
      white: isValidPieceColorId(parsed.pieceColors?.white)
        ? parsed.pieceColors!.white
        : DEFAULT_PIECE_COLORS.white,
      green: isValidPieceColorId(parsed.pieceColors?.green)
        ? parsed.pieceColors!.green
        : DEFAULT_PIECE_COLORS.green,
    };
    const validPieceSkins: PieceSkins = {
      white: isValidPieceSkinId(parsed.pieceSkins?.white)
        ? parsed.pieceSkins!.white
        : DEFAULT_PIECE_SKINS.white,
      green: isValidPieceSkinId(parsed.pieceSkins?.green)
        ? parsed.pieceSkins!.green
        : DEFAULT_PIECE_SKINS.green,
    };
    const validMapTheme: MapTheme =
      parsed.mapTheme === 'space' || parsed.mapTheme === 'ocean'
        ? parsed.mapTheme
        : 'classic';
    return {
      difficulty: diff,
      muted: Boolean(parsed.muted),
      rulesVariant: rv,
      musicEnabled: parsed.musicEnabled === undefined ? true : Boolean(parsed.musicEnabled),
      musicTrackId: validTrackId,
      musicPlayMode: validPlayMode,
      musicMixLevel: validMixLevel,
      musicVolume: validVolume,
      sfxVolume: validSfxVolume,
      pieceColors: validPieceColors,
      pieceSkins: validPieceSkins,
      mapTheme: validMapTheme,
      oceanStorm: parsed.oceanStorm === undefined ? true : Boolean(parsed.oceanStorm),
    };
  } catch {
    return defaults;
  }
}

export default function App() {
  const { language, setLanguage, isRtl, t, getChar, getRole, getRoleAbility } = useI18n();
  const initialSettings = useMemo(() => loadSettings(), []);
  const initialConfigs = useMemo(
    () => loadSavedConfigs(initialSettings.pieceColors, initialSettings.pieceSkins),
    [initialSettings.pieceColors, initialSettings.pieceSkins]
  );
  const initialActiveCfg = initialConfigs[initialConfigs.section];

  const [savedConfigs, setSavedConfigs] = useState<SavedConfigsStore>(initialConfigs);
  const [gameSection, setGameSection] = useState<GameSection>(initialConfigs.section);
  const [phase, setPhase] = useState<GamePhase>('title');
  const [activeTab, setActiveTab] = useState<ActiveTab>('board');
  const [mode, setMode] = useState<GameMode>('ai');
  const [rulesVariant, setRulesVariant] = useState<RulesVariant>(initialSettings.rulesVariant);
  const [difficulty, setDifficulty] = useState<Difficulty>(initialSettings.difficulty);
  const [muted, setMuted] = useState<boolean>(initialSettings.muted);
  const [musicEnabled, setMusicEnabled] = useState<boolean>(initialSettings.musicEnabled);
  const [musicTrackId, setMusicTrackId] = useState<string>(initialSettings.musicTrackId);
  const [musicPlayMode, setMusicPlayMode] = useState<MusicPlayMode>(initialSettings.musicPlayMode);
  const [musicMixLevel, setMusicMixLevel] = useState<MusicMixLevel>(initialSettings.musicMixLevel);
  const [musicVolume, setMusicVolume] = useState<number>(initialSettings.musicVolume);
  const [sfxVolume, setSfxVolume] = useState<number>(initialSettings.sfxVolume);
  const [mapTheme, setMapTheme] = useState<MapTheme>(initialSettings.mapTheme);
  const [oceanStorm, setOceanStorm] = useState<boolean>(initialSettings.oceanStorm);
  const [pieceColors, setPieceColors] = useState<PieceColors>(initialActiveCfg.pieceColors);
  const [pieceSkins, setPieceSkins] = useState<PieceSkins>(
    initialActiveCfg.pieceSkins ?? initialSettings.pieceSkins
  );
  const [menuPreviewing, setMenuPreviewing] = useState<boolean>(false);
  const [musicRestartToken, setMusicRestartToken] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);
  const [showEndModal, setShowEndModal] = useState<boolean>(false);

  const [whiteBackRank, setWhiteBackRank] = useState<string[]>([...initialActiveCfg.whiteBackRank]);
  const [whitePawns, setWhitePawns] = useState<string[]>([...initialActiveCfg.whitePawns]);
  const [greenBackRank, setGreenBackRank] = useState<string[]>([...initialActiveCfg.greenBackRank]);
  const [greenPawns, setGreenPawns] = useState<string[]>([...initialActiveCfg.greenPawns]);
  const [cosmicLoadout, setCosmicLoadout] = useState<Record<Side, CosmicEntityId[]>>({
    white: [...initialActiveCfg.cosmicLoadout.white],
    green: [...initialActiveCfg.cosmicLoadout.green],
  });
  const [showBoardEditorModal, setShowBoardEditorModal] = useState<boolean>(false);
  const [showOptionsModal, setShowOptionsModal] = useState<boolean>(false);
  const [showTitleGuide, setShowTitleGuide] = useState<boolean>(false);

  const [snapshot, setSnapshot] = useState<GameSnapshot>(() =>
    createInitialSnapshot(
      initialActiveCfg.whiteBackRank,
      initialActiveCfg.whitePawns,
      initialActiveCfg.greenBackRank,
      initialActiveCfg.greenPawns
    )
  );
  const [pastSnapshots, setPastSnapshots] = useState<GameSnapshot[]>([]);

  const [selectedSquare, setSelectedSquare] = useState<SquareCoord | null>(null);
  const [inspectedSquare, setInspectedSquare] = useState<SquareCoord | null>(null);
  const [hoveredPiece, setHoveredPiece] = useState<{
    characterId: string;
    type: PieceType;
    side: 'white' | 'green';
  } | null>(null);
  const [abilityTargeting, setAbilityTargeting] = useState<{
    actorSquare: SquareCoord;
    firstTarget: SquareCoord | null;
  } | null>(null);
  const [pendingPromotion, setPendingPromotion] = useState<{
    from: SquareCoord;
    to: SquareCoord;
    baseMove: ChessMove;
  } | null>(null);
  const [hintMove, setHintMove] = useState<{ from: SquareCoord; to: SquareCoord } | null>(null);
  const [abilityHint, setAbilityHint] = useState<AbilityHint | null>(null);
  const [moveHintText, setMoveHintText] = useState<string | null>(null);
  const [aiThinking, setAiThinking] = useState<boolean>(false);
  const [abilityCinematic, setAbilityCinematic] = useState<AbilityCinematicEvent | null>(null);
  const [cosmicCinematic, setCosmicCinematic] = useState<CosmicCinematicEvent | null>(null);
  const [craters, setCraters] = useState<CosmicCrater[]>([]);
  const [burnTrails, setBurnTrails] = useState<CosmicBurnTrail[]>([]);
  const [skeletonRemains, setSkeletonRemains] = useState<CosmicSkeletonRemains[]>([]);
  const [stats, setStats] = useState<PlayerStats>(() => loadStats());
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1024,
    height: typeof window !== 'undefined' ? window.innerHeight : 768,
  }));
  const [forceWide, setForceWide] = useState<boolean>(false);

  const aiTimerRef = useRef<number | null>(null);
  const cinematicTimerRef = useRef<number | null>(null);
  const cosmicTimerRef = useRef<number | null>(null);
  const cosmicSoundTimerRef = useRef<number | null>(null);
  const endModalTimerRef = useRef<number | null>(null);
  const craterTimersRef = useRef<number[]>([]);
  const burnTimersRef = useRef<number[]>([]);
  const skeletonTimersRef = useRef<number[]>([]);
  const cinematicSeqRef = useRef<number>(1);
  const cinematicEndsAtRef = useRef<number>(0);
  const hintCacheRef = useRef<{
    snapshot: GameSnapshot;
    rulesVariant: RulesVariant;
    items: (
      | { kind: 'ability'; abilityHint: AbilityHint; strategy: 'attack' | 'defense' }
      | { kind: 'move'; moveHint: StrategicMoveHint; strategy: 'attack' | 'defense' }
    )[];
    index: number;
  } | null>(null);
  const recordedOutcomeRef = useRef<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify({
          difficulty,
          muted,
          rulesVariant,
          musicEnabled,
          musicTrackId,
          musicPlayMode,
          musicMixLevel,
          musicVolume,
          sfxVolume,
          pieceColors,
          pieceSkins,
          mapTheme,
          oceanStorm,
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [
    difficulty,
    muted,
    rulesVariant,
    musicEnabled,
    musicTrackId,
    musicPlayMode,
    musicMixLevel,
    musicVolume,
    sfxVolume,
    pieceColors,
    pieceSkins,
    mapTheme,
    oceanStorm,
  ]);

  useEffect(() => {
    applySfxVolume(sfxVolume);
  }, [sfxVolume]);

  const handleAdvanceMusicTrack = useCallback(() => {
    setMusicTrackId((prev) => getNextMusicTrackId(prev));
    setMusicRestartToken((t) => t + 1);
  }, []);

  const handleMenuPreviewEnded = useCallback(() => {
    setMenuPreviewing(false);
  }, []);

  const activeMusicTrack = useMemo(() => getMusicTrackById(musicTrackId), [musicTrackId]);
  const shouldPlayMusic =
    phase === 'playing' ? musicEnabled : menuPreviewing;
  const effectiveMusicVolume =
    musicMixLevel === 'faint' ? musicVolume * FAINT_MUSIC_MULTIPLIER : musicVolume;

  const clearAiTimer = useCallback(() => {
    if (aiTimerRef.current !== null) {
      window.clearTimeout(aiTimerRef.current);
      aiTimerRef.current = null;
    }
    setAiThinking(false);
  }, []);

  useEffect(() => () => clearAiTimer(), [clearAiTimer]);

  useEffect(() => {
    const readViewport = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    let delayedTimer: number | null = null;
    const handleOrientation = () => {
      readViewport();
      if (delayedTimer !== null) window.clearTimeout(delayedTimer);
      delayedTimer = window.setTimeout(readViewport, 150);
    };
    window.addEventListener('resize', readViewport);
    window.addEventListener('orientationchange', handleOrientation);
    const screenOri = window.screen?.orientation;
    screenOri?.addEventListener?.('change', handleOrientation);
    return () => {
      window.removeEventListener('resize', readViewport);
      window.removeEventListener('orientationchange', handleOrientation);
      screenOri?.removeEventListener?.('change', handleOrientation);
      if (delayedTimer !== null) window.clearTimeout(delayedTimer);
    };
  }, []);

  const isViewportLandscape = viewport.width > viewport.height;
  const isWideLayout = forceWide || isViewportLandscape || viewport.width >= 768;
  const needsCssRotation = forceWide && !isViewportLandscape;
  const effectiveWidth = needsCssRotation ? viewport.height : viewport.width;
  const effectiveHeight = needsCssRotation ? viewport.width : viewport.height;
  const isTallPortrait = !isWideLayout && effectiveHeight >= 740;
  const isShortWide = isWideLayout && effectiveHeight < 500;

  const handleToggleWideScreen = useCallback(async () => {
    const nextWide = !forceWide;
    setForceWide(nextWide);

    if (nextWide) {
      try {
        const docEl = document.documentElement as HTMLElement & {
          webkitRequestFullscreen?: () => Promise<void>;
        };
        if (!document.fullscreenElement) {
          if (docEl.requestFullscreen) {
            await docEl.requestFullscreen();
          } else if (docEl.webkitRequestFullscreen) {
            await docEl.webkitRequestFullscreen();
          }
        }
      } catch {
        // Fullscreen may be restricted in mobile webviews/iOS — CSS 90deg rotation still engages
      }
      try {
        const ori = window.screen?.orientation as ScreenOrientation & {
          lock?: (orientation: string) => Promise<void>;
        };
        if (ori?.lock) {
          await ori.lock('landscape');
        }
      } catch {
        // Hardware orientation lock unsupported — CSS 90deg rotation handles wide layout
      }
    } else {
      try {
        const ori = window.screen?.orientation as ScreenOrientation & {
          unlock?: () => void;
        };
        ori?.unlock?.();
      } catch {
        // ignore
      }
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        }
      } catch {
        // ignore
      }
    }
  }, [forceWide]);

  const legalMovesForSelected = useMemo(() => {
    if (!selectedSquare || snapshot.outcome || phase !== 'playing' || abilityTargeting) return [];
    return getLegalMovesFromSquare(snapshot, selectedSquare);
  }, [selectedSquare, snapshot, phase, abilityTargeting]);

  const abilityTargetSquares = useMemo(() => {
    if (!abilityTargeting || rulesVariant !== 'abilities') return [];
    const actorPiece = snapshot.board[abilityTargeting.actorSquare.row][abilityTargeting.actorSquare.col];
    if (!actorPiece) return [];
    const ability = getEffectiveAbilityDef(snapshot.board, actorPiece);
    if (!ability) return [];

    const raw = getAbilityTargetSquares(
      snapshot,
      abilityTargeting.actorSquare,
      abilityTargeting.firstTarget
    );

    // Filter out targets that would leave the actor's own King in check
    return raw.filter((t) => {
      if (ability.kind === 'two-step' && !abilityTargeting.firstTarget) {
        const dests = getAbilityTargetSquares(snapshot, abilityTargeting.actorSquare, t);
        return dests.some((d) => {
          const sim = executeAbility(snapshot, {
            actorSquare: abilityTargeting.actorSquare,
            actorPiece,
            ability,
            targetSquare: t,
            destinationSquare: d,
          });
          return !isInCheck(sim.board, actorPiece.side, sim.effects);
        });
      }
      const sim = executeAbility(snapshot, {
        actorSquare: abilityTargeting.actorSquare,
        actorPiece,
        ability,
        targetSquare: abilityTargeting.firstTarget ?? t,
        destinationSquare: abilityTargeting.firstTarget ? t : undefined,
      });
      return !isInCheck(sim.board, actorPiece.side, sim.effects);
    });
  }, [abilityTargeting, rulesVariant, snapshot]);

  const material = useMemo(() => getMaterialScore(snapshot.board), [snapshot.board]);
  const whiteInCheck = useMemo(
    () => isInCheck(snapshot.board, 'white', snapshot.effects),
    [snapshot.board, snapshot.effects]
  );
  const greenInCheck = useMemo(
    () => isInCheck(snapshot.board, 'green', snapshot.effects),
    [snapshot.board, snapshot.effects]
  );

  const commitMove = useCallback(
    (move: ChessMove) => {
      setPastSnapshots((prev) => [...prev, snapshot]);
      const next = executeMove(snapshot, move, rulesVariant);
      setSnapshot(next);
      setSelectedSquare(null);
      setInspectedSquare(null);
      setAbilityTargeting(null);
      setHintMove(null);
      setAbilityHint(null);
      setMoveHintText(null);
      setPendingPromotion(null);

      const lastRec = next.history[next.history.length - 1];
      if (next.outcome) {
        const whiteWon =
          next.outcome.winner === 'white' ? true : next.outcome.winner === 'green' ? false : null;
        playGameOverSound(muted, whiteWon);
      } else if (lastRec?.isCheck) {
        playCheckSound(muted);
      } else if (move.promotionType) {
        playPromotionSound(muted);
      } else if (move.isCastleKingside || move.isCastleQueenside) {
        playCastleSound(muted);
      } else if (move.captured) {
        playCaptureSound(muted);
      } else {
        playMoveSound(muted);
      }
    },
    [snapshot, rulesVariant, muted]
  );

  const commitAbility = useCallback(
    (
      actorSquare: SquareCoord,
      targetSquare?: SquareCoord,
      destinationSquare?: SquareCoord
    ) => {
      const actorPiece = snapshot.board[actorSquare.row][actorSquare.col];
      if (!actorPiece) return;
      const ability = getEffectiveAbilityDef(snapshot.board, actorPiece);
      if (!ability) return;

      setPastSnapshots((prev) => [...prev, snapshot]);
      const next = executeAbility(snapshot, {
        actorSquare,
        actorPiece,
        ability,
        targetSquare,
        destinationSquare,
      });
      setSnapshot(next);
      setSelectedSquare(null);
      setInspectedSquare(null);
      setAbilityTargeting(null);
      setHintMove(null);
      setAbilityHint(null);
      setMoveHintText(null);
      setPendingPromotion(null);

      if (cosmicTimerRef.current !== null) {
        window.clearTimeout(cosmicTimerRef.current);
        cosmicTimerRef.current = null;
      }
      if (cosmicSoundTimerRef.current !== null) {
        window.clearTimeout(cosmicSoundTimerRef.current);
        cosmicSoundTimerRef.current = null;
      }
      setCosmicCinematic(null);

      // Build cinematic board diff + cut-in scene
      const vfx = getAbilityVfx(actorPiece.characterId, actorPiece.side);
      const { movedPieces, removedSquares, revivedSquares } = diffBoardsForCinematic(
        snapshot.board,
        next.board
      );
      const lastRec = next.history[next.history.length - 1];
      const charInfo = getCharacter(actorPiece.characterId);
      const effectiveTarget =
        targetSquare ??
        (next.lastMove &&
        (next.lastMove.to.row !== actorSquare.row || next.lastMove.to.col !== actorSquare.col)
          ? next.lastMove.to
          : undefined);
      const eventId = cinematicSeqRef.current++;
      if (cinematicTimerRef.current !== null) {
        window.clearTimeout(cinematicTimerRef.current);
      }
      setAbilityCinematic({
        id: eventId,
        characterId: actorPiece.characterId,
        characterName: charInfo.name,
        abilityName: ability.name,
        side: actorPiece.side,
        pieceType: actorPiece.type,
        actorSquare,
        targetSquare: effectiveTarget,
        destinationSquare,
        vfx,
        movedPieces,
        removedSquares,
        revivedSquares,
        detail: lastRec?.isCheckmate
          ? 'Checkmate!'
          : lastRec?.isCheck
          ? `Check! · ${ability.shortDesc}`
          : ability.shortDesc,
      });
      cinematicEndsAtRef.current = Date.now() + vfx.durationMs;
      cinematicTimerRef.current = window.setTimeout(() => {
        setAbilityCinematic((prev) => (prev && prev.id === eventId ? null : prev));
        cinematicTimerRef.current = null;
      }, vfx.durationMs);

      if (next.outcome) {
        const whiteWon =
          next.outcome.winner === 'white' ? true : next.outcome.winner === 'green' ? false : null;
        playGameOverSound(muted, whiteWon);
      } else {
        playAbilitySound(muted, actorPiece.side === 'white', vfx.kind);
      }
    },
    [snapshot, muted]
  );

  const clearCosmicEffects = useCallback(() => {
    if (cosmicTimerRef.current !== null) {
      window.clearTimeout(cosmicTimerRef.current);
      cosmicTimerRef.current = null;
    }
    if (cosmicSoundTimerRef.current !== null) {
      window.clearTimeout(cosmicSoundTimerRef.current);
      cosmicSoundTimerRef.current = null;
    }
    craterTimersRef.current.forEach((tid) => window.clearTimeout(tid));
    craterTimersRef.current = [];
    burnTimersRef.current.forEach((tid) => window.clearTimeout(tid));
    burnTimersRef.current = [];
    skeletonTimersRef.current.forEach((tid) => window.clearTimeout(tid));
    skeletonTimersRef.current = [];
    setCosmicCinematic(null);
    setCraters([]);
    setBurnTrails([]);
    setSkeletonRemains([]);
  }, []);

  useEffect(() => {
    return () => {
      if (cinematicTimerRef.current !== null) {
        window.clearTimeout(cinematicTimerRef.current);
      }
      if (cosmicTimerRef.current !== null) {
        window.clearTimeout(cosmicTimerRef.current);
      }
      if (cosmicSoundTimerRef.current !== null) {
        window.clearTimeout(cosmicSoundTimerRef.current);
      }
      if (endModalTimerRef.current !== null) {
        window.clearTimeout(endModalTimerRef.current);
      }
      craterTimersRef.current.forEach((tid) => window.clearTimeout(tid));
      burnTimersRef.current.forEach((tid) => window.clearTimeout(tid));
      skeletonTimersRef.current.forEach((tid) => window.clearTimeout(tid));
      if (hintOuterTimerRef.current !== null) {
        window.clearTimeout(hintOuterTimerRef.current);
      }
      if (hintInnerTimerRef.current !== null) {
        window.clearTimeout(hintInnerTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!snapshot.outcome || recordedOutcomeRef.current) return;
    recordedOutcomeRef.current = true;
    setPhase('gameover');

    if (endModalTimerRef.current !== null) {
      window.clearTimeout(endModalTimerRef.current);
      endModalTimerRef.current = null;
    }
    const remaining = Math.max(0, cinematicEndsAtRef.current - Date.now());
    if (remaining > 60) {
      endModalTimerRef.current = window.setTimeout(() => {
        setShowEndModal(true);
        endModalTimerRef.current = null;
      }, remaining);
    } else {
      setShowEndModal(true);
    }

    if (mode === 'ai') {
      const winner = snapshot.outcome.winner;
      const moveCount = Math.ceil(snapshot.history.length / 2);
      setStats((prev) => {
        const next: PlayerStats = {
          wins: prev.wins + (winner === 'white' ? 1 : 0),
          losses: prev.losses + (winner === 'green' ? 1 : 0),
          draws: prev.draws + (winner === null ? 1 : 0),
          bestWinMoves:
            winner === 'white'
              ? prev.bestWinMoves === null
                ? moveCount
                : Math.min(prev.bestWinMoves, moveCount)
              : prev.bestWinMoves,
        };
        try {
          localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    }
  }, [snapshot.outcome, snapshot.history.length, mode]);

  const triggerCosmicSummon = useCallback(
    (entityId: CosmicEntityId, actorSide: Side) => {
      if (rulesVariant !== 'abilities') return;
      const result = executeCosmicSummon(snapshot, entityId, actorSide, cosmicLoadout[actorSide]);
      if (!result) return;

      setPastSnapshots((prev) => [...prev, snapshot]);
      setSnapshot(result.nextSnapshot);
      setSelectedSquare(null);
      setInspectedSquare(null);
      setAbilityTargeting(null);
      setHintMove(null);
      setAbilityHint(null);
      setMoveHintText(null);
      setPendingPromotion(null);

      if (cinematicTimerRef.current !== null) {
        window.clearTimeout(cinematicTimerRef.current);
        cinematicTimerRef.current = null;
      }
      setAbilityCinematic(null);

      const entity = getCosmicEntity(entityId);
      const eventId = cinematicSeqRef.current++;
      if (cosmicTimerRef.current !== null) {
        window.clearTimeout(cosmicTimerRef.current);
      }
      if (cosmicSoundTimerRef.current !== null) {
        window.clearTimeout(cosmicSoundTimerRef.current);
        cosmicSoundTimerRef.current = null;
      }
      const victimName = getCharacter(result.victim.characterId).name;
      const sqLabel = toAlgebraic(result.targetCoord).toUpperCase();
      setCosmicCinematic({
        id: eventId,
        entityId,
        entity,
        side: actorSide,
        actorCoord: result.actorCoord,
        targetCoord: result.targetCoord,
        pulledToCoord: result.pulledToCoord,
        pushedPieces: result.pushedPieces,
        victim: result.victim,
        detail: `${victimName} at ${sqLabel} obliterated · Free Action`,
      });
      cinematicEndsAtRef.current = Date.now() + entity.durationMs;
      cosmicTimerRef.current = window.setTimeout(() => {
        setCosmicCinematic((prev) => (prev && prev.id === eventId ? null : prev));
        cosmicTimerRef.current = null;
      }, entity.durationMs);

      if (entityId === 'galactus') {
        const craterId = eventId;
        setCraters((prev) => [
          ...prev,
          { id: craterId, coord: result.targetCoord, createdAt: Date.now() },
        ]);
        const tid = window.setTimeout(() => {
          setCraters((prev) => prev.filter((c) => c.id !== craterId));
          craterTimersRef.current = craterTimersRef.current.filter((id) => id !== tid);
        }, GALACTUS_CRATER_MS);
        craterTimersRef.current.push(tid);
      } else if (entityId === 'god-emperor-doom') {
        const trailId = eventId;
        const fromCoord = result.actorCoord ?? result.targetCoord;
        setBurnTrails((prev) => [
          ...prev,
          { id: trailId, fromCoord, toCoord: result.targetCoord, createdAt: Date.now() },
        ]);
        const tid = window.setTimeout(() => {
          setBurnTrails((prev) => prev.filter((b) => b.id !== trailId));
          burnTimersRef.current = burnTimersRef.current.filter((id) => id !== tid);
        }, DOOM_BURN_TRAIL_MS);
        burnTimersRef.current.push(tid);
      } else if (entityId === 'god-doom-reality-rip') {
        // No burn marks — drop the shattered skeleton bones on the spot right after the rip, staying 10 seconds
        const bonesId = eventId;
        const spotCoord = result.pulledToCoord ?? result.targetCoord;
        const dropDelayTid = window.setTimeout(() => {
          skeletonTimersRef.current = skeletonTimersRef.current.filter((id) => id !== dropDelayTid);
          setSkeletonRemains((prev) => [
            ...prev,
            { id: bonesId, coord: spotCoord, createdAt: Date.now() },
          ]);
          const clearTid = window.setTimeout(() => {
            setSkeletonRemains((prev) => prev.filter((s) => s.id !== bonesId));
            skeletonTimersRef.current = skeletonTimersRef.current.filter((id) => id !== clearTid);
          }, DOOM_SKELETON_MS);
          skeletonTimersRef.current.push(clearTid);
        }, 1950);
        skeletonTimersRef.current.push(dropDelayTid);
      }

      if (entityId === 'god-emperor-doom') {
        // Brief lead-in so "Hell answers to me!" quote banner lands before the spinning beam sound
        cosmicSoundTimerRef.current = window.setTimeout(() => {
          cosmicSoundTimerRef.current = null;
          if (result.nextSnapshot.outcome) {
            const whiteWon =
              result.nextSnapshot.outcome.winner === 'white'
                ? true
                : result.nextSnapshot.outcome.winner === 'green'
                ? false
                : null;
            playGameOverSound(muted, whiteWon);
          } else {
            playCosmicSound(muted, entityId);
          }
        }, 850);
      } else if (result.nextSnapshot.outcome) {
        const whiteWon =
          result.nextSnapshot.outcome.winner === 'white'
            ? true
            : result.nextSnapshot.outcome.winner === 'green'
            ? false
            : null;
        playGameOverSound(muted, whiteWon);
      } else {
        playCosmicSound(muted, entityId);
      }
    },
    [rulesVariant, snapshot, muted, cosmicLoadout]
  );

  const handleSelectSquare = useCallback((sq: SquareCoord | null) => {
    setSelectedSquare(sq);
    setInspectedSquare(sq);
  }, []);

  // AI automatic turn (runs search off the main thread in a Web Worker so Hard difficulty never freezes UI)
  useEffect(() => {
    if (
      phase !== 'playing' ||
      mode !== 'ai' ||
      snapshot.turn !== 'green' ||
      snapshot.outcome ||
      pendingPromotion
    ) {
      return;
    }

    let isCancelled = false;
    setAiThinking(true);
    const lastRec =
      snapshot.history.length > 0 ? snapshot.history[snapshot.history.length - 1] : null;
    const hasActiveEffects =
      snapshot.effects.pieceEffects.length > 0 ||
      snapshot.effects.forceFields.length > 0 ||
      snapshot.effects.heatRings.length > 0;
    const remainingCinematic = Math.max(0, cinematicEndsAtRef.current - Date.now());
    const baseDelay = lastRec?.isCosmic
      ? getCosmicEntity(lastRec.characterId as CosmicEntityId).durationMs + 80
      : lastRec?.isAbility
      ? 1560
      : hasActiveEffects
      ? 1450
      : difficulty === 'doom'
      ? 360
      : 380;
    const delay = Math.max(baseDelay, remainingCinematic > 0 ? remainingCinematic + 160 : 0);

    aiTimerRef.current = window.setTimeout(async () => {
      aiTimerRef.current = null;
      if (isCancelled) return;

      if (
        rulesVariant === 'abilities' &&
        gameSection === 'marvel' &&
        canSummonCosmicEntity(snapshot, 'green', cosmicLoadout.green)
      ) {
        const aiPool = cosmicLoadout.green.filter((id) =>
          isCosmicEntityUnlocked(snapshot.board, 'green', id)
        );
        if (aiPool.length > 0) {
          let whiteNonKingCount = 0;
          let whiteQueenAlive = false;
          let whiteMajorCount = 0;
          for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
              const p = snapshot.board[r][c];
              if (p && p.side === 'white' && p.type !== 'k') {
                whiteNonKingCount++;
                if (p.type === 'q') whiteQueenAlive = true;
                if (p.type === 'q' || p.type === 'r') whiteMajorCount++;
              }
            }
          }
          const targets = getCosmicTargets(snapshot.board, 'green');
          const maxVal =
            targets.length === 0
              ? 0
              : Math.max(
                  ...targets.map((sq) => {
                    const tp = snapshot.board[sq.row][sq.col];
                    return tp ? (tp.type === 'q' ? 9 : tp.type === 'r' ? 5 : tp.type === 'b' || tp.type === 'n' ? 3 : 1) : 0;
                  })
                );
          const scoreCosmic = (id: string): number => {
            if (targets.length === 0) return -100;
            let s = maxVal * 12;
            if (id === 'thanos-snap' && whiteNonKingCount >= 5) s += 26;
            if (id === 'infinity-ultron-cosmic' && whiteNonKingCount >= 6) s += 22;
            if ((id === 'god-emperor-doom' || id === 'god-doom-reality-rip') && whiteMajorCount >= 2) s += 20;
            if (id === 'galactus' && whiteQueenAlive) s += 16;
            if (id === 'loki-god-of-stories') s += 10;
            return s + (difficulty === 'recruit' ? Math.random() * 25 : 0);
          };
          const rankedCosmic = [...aiPool].sort((a, b) => scoreCosmic(b) - scoreCosmic(a));
          if (rankedCosmic[0] && scoreCosmic(rankedCosmic[0]) > 0) {
            setAiThinking(false);
            triggerCosmicSummon(rankedCosmic[0], 'green');
            return;
          }
        }
      }

      // Compute best normal chess move & reply-verified ability cleanly off-thread
      const { bestMoveRes, bestAbility } = await computeAiTurnAsync(
        snapshot,
        difficulty,
        rulesVariant
      );
      if (isCancelled) return;
      setAiThinking(false);

      // Never waste an ability when a normal move delivers Checkmate!
      if (bestMoveRes?.isCheckmate) {
        commitMove(bestMoveRes.move);
        return;
      }

      if (rulesVariant === 'abilities' && bestAbility) {
        const abilityWinsGame =
          (bestAbility.evalScore ?? -Infinity) > 90000 || bestAbility.score >= 1100;
        const abilityBeatsMove =
          bestMoveRes === null ||
          bestAbility.evalScore === undefined ||
          (difficulty === 'doom'
            ? bestAbility.evalScore >= bestMoveRes.score + 15
            : difficulty === 'tactician'
            ? bestAbility.evalScore >= bestMoveRes.score - 25
            : bestAbility.score >= 95);

        if (abilityWinsGame || abilityBeatsMove) {
          commitAbility(
            bestAbility.actorSquare,
            bestAbility.targetSquare,
            bestAbility.destinationSquare
          );
          return;
        }
      }

      if (bestMoveRes) {
        commitMove(bestMoveRes.move);
      }
    }, delay);

    return () => {
      isCancelled = true;
      if (aiTimerRef.current !== null) {
        window.clearTimeout(aiTimerRef.current);
        aiTimerRef.current = null;
      }
    };
  }, [
    phase,
    mode,
    snapshot,
    difficulty,
    rulesVariant,
    gameSection,
    pendingPromotion,
    commitMove,
    commitAbility,
    triggerCosmicSummon,
    cosmicLoadout,
  ]);

  const startNewGame = useCallback(
    (
      arg1: string[] | boolean = whiteBackRank,
      arg2: string[] = whitePawns,
      arg3: string[] | boolean = greenBackRank,
      arg4: string[] = greenPawns,
      goToPlaying = true
    ) => {
      let nextWhiteBack = whiteBackRank;
      let nextWhitePawnList = whitePawns;
      let nextGreenBack = greenBackRank;
      let nextGreenPawnList = greenPawns;
      let doGoToPlaying = true;

      if (typeof arg1 === 'boolean') {
        doGoToPlaying = arg1;
      } else if (Array.isArray(arg1)) {
        nextWhiteBack = arg1;
        if (Array.isArray(arg2)) nextWhitePawnList = arg2;
        if (Array.isArray(arg3)) {
          nextGreenBack = arg3;
          if (Array.isArray(arg4)) nextGreenPawnList = arg4;
        } else if (typeof arg3 === 'boolean') {
          doGoToPlaying = arg3;
        }
      }

      clearAiTimer();
      recordedOutcomeRef.current = false;
      setSnapshot(
        createInitialSnapshot(nextWhiteBack, nextWhitePawnList, nextGreenBack, nextGreenPawnList)
      );
      setPastSnapshots([]);
      setSelectedSquare(null);
      setInspectedSquare(null);
      setAbilityTargeting(null);
      setHintMove(null);
      setAbilityHint(null);
      setMoveHintText(null);
      setPendingPromotion(null);
      if (endModalTimerRef.current !== null) {
        window.clearTimeout(endModalTimerRef.current);
        endModalTimerRef.current = null;
      }
      if (cinematicTimerRef.current !== null) {
        window.clearTimeout(cinematicTimerRef.current);
        cinematicTimerRef.current = null;
      }
      cinematicEndsAtRef.current = 0;
      setAbilityCinematic(null);
      clearCosmicEffects();
      setShowEndModal(false);
      setMenuPreviewing(false);
      if (doGoToPlaying) {
        if (phase === 'title') {
          setMusicRestartToken((t) => t + 1);
        }
        setPhase('playing');
        setActiveTab('board');
      }
    },
    [clearAiTimer, clearCosmicEffects, phase, whiteBackRank, whitePawns, greenBackRank, greenPawns]
  );

  const handleReturnToMenu = useCallback(() => {
    clearAiTimer();
    if (endModalTimerRef.current !== null) {
      window.clearTimeout(endModalTimerRef.current);
      endModalTimerRef.current = null;
    }
    setAbilityTargeting(null);
    setPendingPromotion(null);
    setShowEndModal(false);
    setShowOptionsModal(false);
    setShowTitleGuide(false);
    setMenuPreviewing(false);
    setActiveTab('board');
    setPhase('title');
  }, [clearAiTimer]);

  const handleSaveSectionConfig = useCallback(
    (
      wBack: string[],
      wPawns: string[],
      gBack: string[],
      gPawns: string[],
      nextCosmic: Record<Side, CosmicEntityId[]>,
      nextColors: PieceColors,
      nextSkins: PieceSkins,
      startImmediately: boolean
    ) => {
      const cfg: SectionBoardConfig = {
        whiteBackRank: [...wBack],
        whitePawns: [...wPawns],
        greenBackRank: [...gBack],
        greenPawns: [...gPawns],
        cosmicLoadout: {
          white: [...nextCosmic.white],
          green: [...nextCosmic.green],
        },
        pieceColors: { ...nextColors },
        pieceSkins: { ...nextSkins },
      };

      setWhiteBackRank(cfg.whiteBackRank);
      setWhitePawns(cfg.whitePawns);
      setGreenBackRank(cfg.greenBackRank);
      setGreenPawns(cfg.greenPawns);
      setCosmicLoadout(cfg.cosmicLoadout);
      setPieceColors(cfg.pieceColors);
      setPieceSkins(cfg.pieceSkins ?? { ...DEFAULT_PIECE_SKINS });

      setSavedConfigs((prev) => {
        const nextStore: SavedConfigsStore = {
          ...prev,
          section: gameSection,
          [gameSection]: cfg,
        };
        persistSavedConfigs(nextStore);
        return nextStore;
      });

      if (startImmediately) {
        startNewGame(cfg.whiteBackRank, cfg.whitePawns, cfg.greenBackRank, cfg.greenPawns, true);
      } else if (phase === 'title' || snapshot.history.length === 0) {
        startNewGame(cfg.whiteBackRank, cfg.whitePawns, cfg.greenBackRank, cfg.greenPawns, false);
      }
    },
    [gameSection, phase, snapshot.history.length, startNewGame]
  );

  const handleSwitchSection = useCallback(
    (nextSection: GameSection) => {
      if (nextSection === gameSection) return;
      clearAiTimer();
      recordedOutcomeRef.current = false;
      if (endModalTimerRef.current !== null) {
        window.clearTimeout(endModalTimerRef.current);
        endModalTimerRef.current = null;
      }
      if (cinematicTimerRef.current !== null) {
        window.clearTimeout(cinematicTimerRef.current);
        cinematicTimerRef.current = null;
      }
      cinematicEndsAtRef.current = 0;
      setAbilityCinematic(null);
      clearCosmicEffects();
      setSelectedSquare(null);
      setInspectedSquare(null);
      setAbilityTargeting(null);
      setHintMove(null);
      setAbilityHint(null);
      setMoveHintText(null);
      setPendingPromotion(null);
      setShowEndModal(false);

      const nextCfg = savedConfigs[nextSection];
      setGameSection(nextSection);
      setWhiteBackRank([...nextCfg.whiteBackRank]);
      setWhitePawns([...nextCfg.whitePawns]);
      setGreenBackRank([...nextCfg.greenBackRank]);
      setGreenPawns([...nextCfg.greenPawns]);
      setCosmicLoadout({
        white: [...nextCfg.cosmicLoadout.white],
        green: [...nextCfg.cosmicLoadout.green],
      });
      setPieceColors({ ...nextCfg.pieceColors });
      setPieceSkins({ ...(nextCfg.pieceSkins ?? DEFAULT_PIECE_SKINS) });
      setSnapshot(
        createInitialSnapshot(
          nextCfg.whiteBackRank,
          nextCfg.whitePawns,
          nextCfg.greenBackRank,
          nextCfg.greenPawns
        )
      );
      setPastSnapshots([]);

      setSavedConfigs((prev) => {
        const nextStore: SavedConfigsStore = { ...prev, section: nextSection };
        persistSavedConfigs(nextStore);
        return nextStore;
      });
    },
    [gameSection, savedConfigs, clearAiTimer, clearCosmicEffects]
  );

  const handleSwapReserveHero = useCallback(
    (reserveId: string, boardCharId: string) => {
      if (snapshot.history.length > 0 && phase === 'playing') return;

      const nextBack = [...whiteBackRank];
      const nextPawns = [...whitePawns];

      const backIdx = nextBack.indexOf(boardCharId);
      const pawnIdx = nextPawns.indexOf(boardCharId);
      if (backIdx >= 0 && backIdx !== 4) {
        nextBack[backIdx] = reserveId;
      } else if (pawnIdx >= 0) {
        nextPawns[pawnIdx] = reserveId;
      } else {
        return;
      }

      setWhiteBackRank(nextBack);
      setWhitePawns(nextPawns);
      setSnapshot(createInitialSnapshot(nextBack, nextPawns, greenBackRank, greenPawns));
      setSelectedSquare(null);
      setInspectedSquare(null);
      setAbilityTargeting(null);
      setHintMove(null);
      setAbilityHint(null);
      setMoveHintText(null);

      setSavedConfigs((prev) => {
        const currentCfg = prev[gameSection];
        const nextStore: SavedConfigsStore = {
          ...prev,
          [gameSection]: {
            ...currentCfg,
            whiteBackRank: nextBack,
            whitePawns: nextPawns,
          },
        };
        persistSavedConfigs(nextStore);
        return nextStore;
      });
    },
    [snapshot.history.length, phase, whiteBackRank, whitePawns, greenBackRank, greenPawns, gameSection]
  );

  const isBoardInteractive =
    phase === 'playing' &&
    !snapshot.outcome &&
    !aiThinking &&
    !pendingPromotion &&
    (mode === 'local' || snapshot.turn === 'white');

  const tryExecuteMove = useCallback(
    (from: SquareCoord, to: SquareCoord) => {
      if (!isBoardInteractive || abilityTargeting) return;
      const legal = getLegalMovesFromSquare(snapshot, from);
      const matches = legal.filter((m) => sameSquare(m.to, to));
      if (matches.length === 0) return;

      const isPromo = matches.some((m) => Boolean(m.promotionType));
      if (isPromo) {
        setPendingPromotion({ from, to, baseMove: matches[0] });
        return;
      }
      commitMove(matches[0]);
    },
    [isBoardInteractive, abilityTargeting, snapshot, commitMove]
  );

  const handleSquareClick = useCallback(
    (coord: SquareCoord) => {
      if (!isBoardInteractive) return;

      const clickedPiece = snapshot.board[coord.row][coord.col];

      if (selectedSquare) {
        if (sameSquare(selectedSquare, coord)) {
          setSelectedSquare(null);
          return;
        }
        const legal = getLegalMovesFromSquare(snapshot, selectedSquare);
        if (legal.some((m) => sameSquare(m.to, coord))) {
          tryExecuteMove(selectedSquare, coord);
          return;
        }
      }

      if (clickedPiece && clickedPiece.side === snapshot.turn) {
        setSelectedSquare(coord);
        setInspectedSquare(coord);
      } else if (clickedPiece) {
        // Clicking an opponent piece lets you read its name & ability right away
        setSelectedSquare(null);
        setInspectedSquare(coord);
      } else {
        setSelectedSquare(null);
        setInspectedSquare(null);
      }
    },
    [isBoardInteractive, snapshot, selectedSquare, tryExecuteMove]
  );

  const handleActivateSelectedAbility = useCallback(() => {
    if (!isBoardInteractive || rulesVariant !== 'abilities') return;
    if (abilityTargeting) {
      setAbilityTargeting(null);
      return;
    }

    let targetSquare = selectedSquare;
    let avail = targetSquare ? getAbilityAvailability(snapshot, targetSquare) : null;

    if (!avail?.canUse || !avail.ability) {
      const selectedPiece = targetSquare
        ? snapshot.board[targetSquare.row][targetSquare.col]
        : null;
      const isSelectedFriendly = Boolean(selectedPiece && selectedPiece.side === snapshot.turn);

      // If the player explicitly selected a friendly hero (e.g. Naruto), never hijack
      // another hero's ability (e.g. Kakashi) when the selected hero isn't ready yet.
      if (isSelectedFriendly) {
        if (avail?.reason) {
          setMoveHintText(avail.reason);
        } else if (snapshot.charges[snapshot.turn] < ABILITY_CHARGE_COST) {
          setMoveHintText(
            `Need ${ABILITY_CHARGE_COST} Charge (${snapshot.charges[snapshot.turn]}/${ABILITY_CHARGE_COST})`
          );
        }
        return;
      }

      // Only auto-pick the first ready hero when NO friendly piece is currently selected
      let foundSq: SquareCoord | null = null;
      let foundAvail: ReturnType<typeof getAbilityAvailability> | null = null;
      if (snapshot.charges[snapshot.turn] >= ABILITY_CHARGE_COST) {
        for (let r = 0; r < 8 && !foundSq; r++) {
          for (let c = 0; c < 8 && !foundSq; c++) {
            const p = snapshot.board[r][c];
            if (!p || p.side !== snapshot.turn) continue;
            const sq = { row: r, col: c };
            const cand = getAbilityAvailability(snapshot, sq);
            if (cand.canUse && cand.ability) {
              foundSq = sq;
              foundAvail = cand;
            }
          }
        }
      }

      if (!foundSq || !foundAvail?.ability) {
        if (snapshot.charges[snapshot.turn] < ABILITY_CHARGE_COST) {
          setMoveHintText(
            `Need ${ABILITY_CHARGE_COST} Charge (${snapshot.charges[snapshot.turn]}/${ABILITY_CHARGE_COST})`
          );
        }
        return;
      }

      targetSquare = foundSq;
      avail = foundAvail;
      setSelectedSquare(foundSq);
      setInspectedSquare(foundSq);
    }

    if (!targetSquare || !avail?.ability) return;

    if (avail.ability.kind === 'instant') {
      commitAbility(targetSquare);
    } else {
      setHintMove(null);
      setAbilityHint(null);
      setMoveHintText(null);
      setAbilityTargeting({ actorSquare: targetSquare, firstTarget: null });
    }
  }, [selectedSquare, isBoardInteractive, rulesVariant, abilityTargeting, snapshot, commitAbility]);

  const handleAbilityTargetClick = useCallback(
    (coord: SquareCoord) => {
      if (!abilityTargeting) return;
      const isValid = abilityTargetSquares.some((t) => sameSquare(t, coord));
      if (!isValid) {
        setAbilityTargeting(null);
        return;
      }

      const actorPiece =
        snapshot.board[abilityTargeting.actorSquare.row][abilityTargeting.actorSquare.col];
      if (!actorPiece) {
        setAbilityTargeting(null);
        return;
      }
      const ability = getEffectiveAbilityDef(snapshot.board, actorPiece);
      if (!ability) {
        setAbilityTargeting(null);
        return;
      }

      if (ability.kind === 'two-step' && !abilityTargeting.firstTarget) {
        setAbilityTargeting({
          actorSquare: abilityTargeting.actorSquare,
          firstTarget: coord,
        });
        return;
      }

      commitAbility(
        abilityTargeting.actorSquare,
        abilityTargeting.firstTarget ?? coord,
        abilityTargeting.firstTarget ? coord : undefined
      );
    },
    [abilityTargeting, abilityTargetSquares, snapshot, commitAbility]
  );

  const handlePromotionSelect = useCallback(
    (type: PieceType, characterId: string) => {
      if (!pendingPromotion) return;
      commitMove({
        ...pendingPromotion.baseMove,
        promotionType: type,
        promotionCharacterId: characterId,
      });
    },
    [pendingPromotion, commitMove]
  );

  const handleUndo = useCallback(() => {
    if (pastSnapshots.length === 0 || phase === 'title') return;
    clearAiTimer();
    recordedOutcomeRef.current = false;
    if (endModalTimerRef.current !== null) {
      window.clearTimeout(endModalTimerRef.current);
      endModalTimerRef.current = null;
    }
    setShowEndModal(false);
    setHintMove(null);
    setAbilityHint(null);
    setMoveHintText(null);
    setSelectedSquare(null);
    setInspectedSquare(null);
    setAbilityTargeting(null);
    setPendingPromotion(null);
    if (cinematicTimerRef.current !== null) {
      window.clearTimeout(cinematicTimerRef.current);
      cinematicTimerRef.current = null;
    }
    cinematicEndsAtRef.current = 0;
    setAbilityCinematic(null);
    clearCosmicEffects();

    if (mode === 'ai') {
      // Step back to White's turn cleanly even when abilities happened without ending turns
      let targetIndex = pastSnapshots.length - 1;
      while (targetIndex > 0 && pastSnapshots[targetIndex].turn === 'green') {
        targetIndex--;
      }
      setSnapshot(pastSnapshots[targetIndex]);
      setPastSnapshots(pastSnapshots.slice(0, targetIndex));
    } else {
      const prev = pastSnapshots[pastSnapshots.length - 1];
      setSnapshot(prev);
      setPastSnapshots(pastSnapshots.slice(0, -1));
    }
    setPhase('playing');
  }, [pastSnapshots, phase, clearAiTimer, clearCosmicEffects, mode]);

  const cosmicActorSide = mode === 'ai' ? 'white' : snapshot.turn;
  const displayedCosmicEntities = useMemo(
    () => getCosmicEntitiesForSide(cosmicActorSide, cosmicLoadout, snapshot.board),
    [cosmicActorSide, cosmicLoadout, snapshot.board]
  );
  const cosmicKillsForPlayer = snapshot.cosmicKills?.[cosmicActorSide] ?? 0;
  const doomCosmicKills = snapshot.cosmicKills?.green ?? 0;
  const doomCosmicPips = doomCosmicKills >= COSMIC_KILL_COST ? COSMIC_KILL_COST : doomCosmicKills % COSMIC_KILL_COST;
  const cosmicChargesReady = Math.floor(cosmicKillsForPlayer / COSMIC_KILL_COST);
  const cosmicMeterPips = cosmicChargesReady > 0 ? COSMIC_KILL_COST : cosmicKillsForPlayer % COSMIC_KILL_COST;
  const cosmicTargetsCount = useMemo(
    () => getCosmicTargets(snapshot.board, cosmicActorSide).length,
    [snapshot.board, cosmicActorSide]
  );
  const canUseCosmicNow =
    isBoardInteractive &&
    rulesVariant === 'abilities' &&
    canSummonCosmicEntity(snapshot, cosmicActorSide, cosmicLoadout[cosmicActorSide]);

  const handleSummonCosmicEntity = useCallback(
    (entityId: CosmicEntityId) => {
      if (!isBoardInteractive) return;
      triggerCosmicSummon(entityId, cosmicActorSide);
    },
    [isBoardInteractive, cosmicActorSide, triggerCosmicSummon]
  );

  const applyStrategicHintItem = useCallback(
    (
      item:
        | { kind: 'ability'; abilityHint: AbilityHint; strategy: 'attack' | 'defense' }
        | { kind: 'move'; moveHint: StrategicMoveHint; strategy: 'attack' | 'defense' },
      idx: number,
      total: number
    ) => {
      const counterTag = total > 1 ? ` (${idx + 1}/${total})` : '';
      if (item.kind === 'ability') {
        setHintMove(null);
        setMoveHintText(null);
        setAbilityHint({
          ...item.abilityHint,
          tag: `${item.abilityHint.tag}${counterTag}`,
        });
        setSelectedSquare(item.abilityHint.actorSquare);
        setInspectedSquare(item.abilityHint.actorSquare);
        return;
      }

      const { moveHint } = item;
      const suggestion = moveHint.move;
      setAbilityHint(null);
      setHintMove({ from: suggestion.from, to: suggestion.to });
      setSelectedSquare(suggestion.from);
      setInspectedSquare(suggestion.from);

      const mover = snapshot.board[suggestion.from.row][suggestion.from.col];
      const moverName = mover ? getCharacter(mover.characterId).shortName : 'Piece';
      const fromSq = toAlgebraic(suggestion.from).toUpperCase();
      const toSq = toAlgebraic(suggestion.to).toUpperCase();
      const cosmicReadyNote =
        idx === 0 &&
        rulesVariant === 'abilities' &&
        canSummonCosmicEntity(snapshot, snapshot.turn, cosmicLoadout[snapshot.turn])
          ? ' · Cosmic Entity Ready!'
          : '';

      setMoveHintText(
        `[${moveHint.tag}${counterTag}] ${moverName} ${fromSq}→${toSq} · ${moveHint.reason}${cosmicReadyNote}`
      );
    },
    [snapshot, rulesVariant, cosmicLoadout]
  );

  const hintReqRef = useRef<number>(0);
  const hintOuterTimerRef = useRef<number | null>(null);
  const hintInnerTimerRef = useRef<number | null>(null);

  const handleHint = useCallback(() => {
    if (!isBoardInteractive) return;
    setAbilityTargeting(null);

    const cached = hintCacheRef.current;
    if (
      cached &&
      cached.snapshot === snapshot &&
      cached.rulesVariant === rulesVariant &&
      cached.items.length > 0
    ) {
      const nextIdx = (cached.index + 1) % cached.items.length;
      cached.index = nextIdx;
      applyStrategicHintItem(cached.items[nextIdx], nextIdx, cached.items.length);
      return;
    }

    const reqId = ++hintReqRef.current;
    if (hintOuterTimerRef.current !== null) {
      window.clearTimeout(hintOuterTimerRef.current);
      hintOuterTimerRef.current = null;
    }
    if (hintInnerTimerRef.current !== null) {
      window.clearTimeout(hintInnerTimerRef.current);
      hintInnerTimerRef.current = null;
    }
    const snapRef = snapshot;
    const rvRef = rulesVariant;

    hintOuterTimerRef.current = window.setTimeout(() => {
      hintOuterTimerRef.current = null;
      if (hintReqRef.current !== reqId) return;
      const canAbilities =
        rvRef === 'abilities' &&
        snapRef.charges[snapRef.turn] >= ABILITY_CHARGE_COST;
      const abilityList = canAbilities ? suggestAbilityHints(snapRef, snapRef.turn) : [];

      hintInnerTimerRef.current = window.setTimeout(() => {
        hintInnerTimerRef.current = null;
        if (hintReqRef.current !== reqId) return;
        const moveList = suggestMoveHints(snapRef, snapRef.turn, rvRef);

        type QueueItem =
          | { kind: 'ability'; abilityHint: AbilityHint; strategy: 'attack' | 'defense'; weight: number }
          | { kind: 'move'; moveHint: StrategicMoveHint; strategy: 'attack' | 'defense'; weight: number };

        // Compare Abilities & Regular Moves on the SAME true centipawn scale so Hints always lead with the strongest play
        const bestMoveEval = moveList[0]?.score ?? -99999;
        const pool: QueueItem[] = [
          ...abilityList.map((a, i) => {
            const evalCp = a.evalScore ?? bestMoveEval + (a.score - 105) * 2.2;
            const mateBoost = evalCp > 90000 || a.score >= 1100 ? 150000 : 0;
            return {
              kind: 'ability' as const,
              abilityHint: a,
              strategy: a.strategy,
              weight: mateBoost + evalCp - i * 18,
            };
          }),
          ...moveList.map((m, i) => {
            const mateBoost =
              m.tag.includes('Checkmate') || m.tag.includes('Forced Mate') || m.score > 90000
                ? 150000
                : 0;
            return {
              kind: 'move' as const,
              moveHint: m,
              strategy: m.strategy,
              weight: mateBoost + m.score - i * 14,
            };
          }),
        ];

        if (pool.length === 0) {
          setHintMove(null);
          setMoveHintText(null);
          setAbilityHint(null);
          return;
        }

        // Always pick the absolute highest-value play first, then interleave strong Attack/Defense alternatives
        const rankedPool = [...pool].sort((a, b) => b.weight - a.weight);
        const ordered: QueueItem[] = [];
        const used = new Set<QueueItem>();

        const first = rankedPool[0];
        ordered.push(first);
        used.add(first);

        let desiredStrategy: 'attack' | 'defense' =
          first.strategy === 'attack' ? 'defense' : 'attack';

        while (ordered.length < 5 && used.size < rankedPool.length) {
          const nextOpp = rankedPool.find(
            (p) => !used.has(p) && p.strategy === desiredStrategy && p.weight >= first.weight - 190
          );
          const nextAny = rankedPool.find((p) => !used.has(p));
          const pick = nextOpp ?? nextAny;
          if (!pick) break;
          ordered.push(pick);
          used.add(pick);
          desiredStrategy = pick.strategy === 'attack' ? 'defense' : 'attack';
        }

        hintCacheRef.current = {
          snapshot: snapRef,
          rulesVariant: rvRef,
          items: ordered,
          index: 0,
        };
        applyStrategicHintItem(ordered[0], 0, ordered.length);
      }, 0);
    }, 0);
  }, [isBoardInteractive, snapshot, rulesVariant, applyStrategicHintItem]);

  const handleFollowAbilityHint = useCallback(() => {
    if (!abilityHint || !isBoardInteractive) return;
    const { actorSquare, ability, targetSquare, destinationSquare } = abilityHint;
    setSelectedSquare(actorSquare);
    setInspectedSquare(actorSquare);
    setAbilityHint(null);
    setHintMove(null);
    setMoveHintText(null);

    if (ability.kind === 'instant') {
      commitAbility(actorSquare);
    } else if (ability.kind === 'two-step' && targetSquare && destinationSquare) {
      commitAbility(actorSquare, targetSquare, destinationSquare);
    } else if (ability.kind === 'single-target' && targetSquare) {
      commitAbility(actorSquare, targetSquare);
    } else {
      setAbilityTargeting({ actorSquare, firstTarget: null });
    }
  }, [abilityHint, isBoardInteractive, commitAbility]);

  const handleResign = useCallback(() => {
    if (phase !== 'playing' || snapshot.outcome) return;
    clearAiTimer();
    setAbilityTargeting(null);
    setPendingPromotion(null);
    const winner: Side =
      mode === 'ai' ? 'green' : snapshot.turn === 'white' ? 'green' : 'white';
    setSnapshot((prev) => ({
      ...prev,
      outcome: { winner, reason: 'resign' },
    }));
  }, [phase, mode, snapshot.outcome, snapshot.turn, clearAiTimer]);

  const inspectedPiece = useMemo(() => {
    if (abilityTargeting) {
      const p = snapshot.board[abilityTargeting.actorSquare.row][abilityTargeting.actorSquare.col];
      if (p) return { characterId: p.characterId, type: p.type, side: p.side };
    }
    // Always prioritize the clicked/selected piece so its name & ability never flicker on hover!
    if (selectedSquare) {
      const p = snapshot.board[selectedSquare.row][selectedSquare.col];
      if (p) return { characterId: p.characterId, type: p.type, side: p.side };
    }
    if (inspectedSquare) {
      const p = snapshot.board[inspectedSquare.row][inspectedSquare.col];
      if (p) return { characterId: p.characterId, type: p.type, side: p.side };
    }
    if (hoveredPiece) return hoveredPiece;
    if (snapshot.lastMove) {
      const p = snapshot.board[snapshot.lastMove.to.row][snapshot.lastMove.to.col];
      if (p) return { characterId: p.characterId, type: p.type, side: p.side };
    }
    return snapshot.turn === 'white'
      ? {
          characterId:
            whiteBackRank[4] ||
            (gameSection === 'anime'
              ? 'anime-goku'
              : gameSection === 'chaos'
              ? 'chaos-yoda'
              : gameSection === 'ark'
              ? 'ark-yutyrannus'
              : 'captain-america'),
          type: 'k' as PieceType,
          side: 'white' as const,
        }
      : {
          characterId:
            greenBackRank[4] ||
            (gameSection === 'anime'
              ? 'anime-madara'
              : gameSection === 'chaos'
              ? 'chaos-odin-gow'
              : gameSection === 'ark'
              ? 'ark-king-titan'
              : 'dr-doom'),
          type: 'k' as PieceType,
          side: 'green' as const,
        };
  }, [
    abilityTargeting,
    selectedSquare,
    inspectedSquare,
    hoveredPiece,
    snapshot,
    whiteBackRank,
    greenBackRank,
    gameSection,
  ]);

  const inspectedChar = getChar(inspectedPiece.characterId);
  const inspectedDisplayName = inspectedChar.name;
  const inspectedRawAbility = useMemo(
    () =>
      getEffectiveAbilityDef(snapshot.board, {
        id: 'inspected-piece',
        characterId: inspectedPiece.characterId,
        type: inspectedPiece.type,
        side: inspectedPiece.side,
        hasMoved: true,
      }) ?? getAbilityDef(inspectedPiece.characterId),
    [snapshot.board, inspectedPiece.characterId, inspectedPiece.type, inspectedPiece.side]
  );
  const inspectedAbility = useMemo(() => {
    if (!inspectedRawAbility) return null;
    if (isRtl) {
      if (inspectedPiece.characterId === 'dr-doom' && inspectedRawAbility.name === 'Latverian Doomblast') {
        return {
          ...inspectedRawAbility,
          name: t('doom_backup_name'),
          shortDesc: t('doom_backup_desc'),
        };
      }
      const loc = getRoleAbility(inspectedPiece.characterId, inspectedPiece.type);
      return {
        ...inspectedRawAbility,
        name: loc.name,
        shortDesc: loc.shortDesc,
      };
    }
    return inspectedRawAbility;
  }, [inspectedRawAbility, isRtl, inspectedPiece.characterId, inspectedPiece.type, getRoleAbility, t]);
  const selectedPieceObj = selectedSquare
    ? snapshot.board[selectedSquare.row][selectedSquare.col]
    : null;
  const selectedAbilityStatus = useMemo(() => {
    if (!selectedSquare || rulesVariant !== 'abilities') return null;
    return getAbilityAvailability(snapshot, selectedSquare);
  }, [selectedSquare, rulesVariant, snapshot]);

  const firstUsableAbilitySquare = useMemo<SquareCoord | null>(() => {
    if (rulesVariant !== 'abilities' || !isBoardInteractive) return null;
    if (snapshot.charges[snapshot.turn] < ABILITY_CHARGE_COST) return null;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = snapshot.board[r][c];
        if (!p || p.side !== snapshot.turn) continue;
        const coord = { row: r, col: c };
        if (getAbilityAvailability(snapshot, coord).canUse) return coord;
      }
    }
    return null;
  }, [rulesVariant, isBoardInteractive, snapshot]);

  const isSelectedFriendlyTurnPiece = Boolean(
    selectedPieceObj && selectedPieceObj.side === snapshot.turn
  );

  const canActivateAbilityButton =
    abilityTargeting !== null ||
    (isSelectedFriendlyTurnPiece
      ? Boolean(selectedAbilityStatus?.canUse)
      : Boolean(firstUsableAbilitySquare));

  const abilityDisabledShortLabel = useMemo(() => {
    if (snapshot.charges[snapshot.turn] < ABILITY_CHARGE_COST) {
      return `${snapshot.charges[snapshot.turn]}/${ABILITY_CHARGE_COST}⚡`;
    }
    const reason =
      selectedPieceObj && selectedPieceObj.side === snapshot.turn
        ? selectedAbilityStatus?.reason ?? ''
        : '';
    if (reason === 'Stunned this turn') return t('frozen_short');
    if (reason.startsWith('Locked')) return t('locked_short');
    if (reason === 'Escape check first') return t('in_check_short');
    if (reason === 'No valid target') return t('no_target_short');
    if (reason === 'Ability already used') return t('used_short');
    return t('no_target_short');
  }, [snapshot.charges, snapshot.turn, selectedPieceObj, selectedAbilityStatus, t]);

  const whiteLeaderChar = useMemo(() => {
    const k = findKing(snapshot.board, 'white');
    const id =
      (k ? snapshot.board[k.row][k.col]?.characterId : undefined) ??
      whiteBackRank[4] ??
      (gameSection === 'anime'
        ? 'anime-goku'
        : gameSection === 'chaos'
        ? 'chaos-yoda'
        : gameSection === 'ark'
        ? 'ark-yutyrannus'
        : 'captain-america');
    return getChar(id);
  }, [snapshot.board, whiteBackRank, gameSection, getChar]);

  const greenLeaderChar = useMemo(() => {
    const k = findKing(snapshot.board, 'green');
    const id =
      (k ? snapshot.board[k.row][k.col]?.characterId : undefined) ??
      greenBackRank[4] ??
      (gameSection === 'anime'
        ? 'anime-madara'
        : gameSection === 'chaos'
        ? 'chaos-odin-gow'
        : gameSection === 'ark'
        ? 'ark-king-titan'
        : 'dr-doom');
    return getChar(id);
  }, [snapshot.board, greenBackRank, gameSection, getChar]);

  const whiteSideTitle =
    whiteLeaderChar.id === 'captain-america' && gameSection === 'marvel'
      ? t('white_alliance')
      : whiteLeaderChar.name;

  const turnStatusLabel = useMemo(() => {
    if (snapshot.outcome) {
      if (snapshot.outcome.winner === 'white') return t('leader_wins', { name: whiteSideTitle });
      if (snapshot.outcome.winner === 'green') return t('leader_wins', { name: greenLeaderChar.name });
      return t('match_drawn');
    }
    if (abilityTargeting) {
      return abilityTargeting.firstTarget
        ? t('select_dest_tile')
        : t('select_ability_target');
    }
    if (aiThinking) return t('leader_thinking', { name: greenLeaderChar.name });
    if (snapshot.turn === 'white') {
      return whiteInCheck ? t('check_white_to_move') : t('white_to_move');
    }
    return greenInCheck ? t('check_green_to_move') : t('green_to_move');
  }, [
    snapshot.outcome,
    snapshot.turn,
    abilityTargeting,
    aiThinking,
    whiteInCheck,
    greenInCheck,
    whiteSideTitle,
    greenLeaderChar.name,
    t,
  ]);

  const outcomeDetailLabel = useMemo(() => {
    if (!snapshot.outcome) return '';
    switch (snapshot.outcome.reason) {
      case 'checkmate':
        return t('by_checkmate');
      case 'king-captured':
        return t('by_king_captured');
      case 'resign':
        return t('by_resign');
      case 'stalemate':
        return t('by_stalemate');
      case 'fifty-move':
        return t('by_fifty_move');
      case 'repetition':
        return t('by_repetition');
      case 'insufficient-material':
        return t('insufficient_material');
    }
  }, [snapshot.outcome, t]);

  const topPlayerSide = flipped ? 'white' : 'green';
  const bottomPlayerSide = flipped ? 'green' : 'white';

  const renderCapturedStrip = (side: 'white' | 'green') => {
    const isGreen = side === 'green';
    const captured = isGreen ? snapshot.capturedByGreen : snapshot.capturedByWhite;
    const adv = isGreen ? -material.advantage : material.advantage;
    const isChecked = isGreen ? greenInCheck : whiteInCheck;
    const isActiveTurn = phase === 'playing' && !snapshot.outcome && snapshot.turn === side;
    const charge = snapshot.charges[side];
    const isReady = charge >= ABILITY_CHARGE_COST;
    const kingCoord = findKing(snapshot.board, side);
    const kingCharId =
      (kingCoord ? snapshot.board[kingCoord.row][kingCoord.col]?.characterId : undefined) ??
      (isGreen ? greenBackRank[4] || 'dr-doom' : whiteBackRank[4] || 'captain-america');
    const sideLabel =
      kingCharId === 'dr-doom'
        ? getChar('dr-doom').name
        : kingCharId === 'captain-america' && !isGreen
        ? t('white_alliance')
        : getChar(kingCharId).name;

    return (
      <div
        className={`${
          isTallPortrait ? 'h-8 px-2.5' : 'h-7 px-2'
        } flex items-center justify-between gap-2 rounded-lg max-w-[840px] w-full mx-auto shrink-0 ${
          isActiveTurn
            ? 'bg-[#0b1f14]/94 ring-1 ring-[#22c55e]/45'
            : 'bg-[#07140d]/88 ring-1 ring-[#163623]/80'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <ChessPieceDisc
            characterId={kingCharId}
            side={side}
            type="k"
            size="xs"
            showRoleBadge={false}
          />
          <span className="text-xs font-bold text-[#eef2f5] truncate">{sideLabel}</span>
          {isChecked && !snapshot.outcome && (
            <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#fca5a5] whitespace-nowrap">
              <ShieldAlert className="w-3 h-3" />
              {t('check_badge')}
            </span>
          )}
          {isGreen && mode === 'ai' && aiThinking && (
            <span className="text-[10px] text-[#86efac] whitespace-nowrap">{t('thinking_badge')}</span>
          )}
          {rulesVariant === 'abilities' && (
            <div className="flex items-center gap-1.5 ml-1">
              <div className="flex items-center gap-0.5" aria-label={`Momentum Charge ${charge} of 3`}>
                {[0, 1, 2].map((idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 w-3.5 rounded-full transition-colors ${
                      idx < charge
                        ? isGreen
                          ? 'bg-[#4ade80]'
                          : 'bg-[#facc15]'
                        : 'bg-slate-700/80'
                    }`}
                  />
                ))}
              </div>
              <span
                className={`font-mono text-[10px] tabular-nums whitespace-nowrap ${
                  isReady
                    ? isGreen
                      ? 'text-[#4ade80] font-semibold'
                      : 'text-[#facc15] font-semibold'
                    : 'text-slate-400'
                }`}
              >
                {isReady ? t('ready') : `${charge}/3`}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {captured.length > 0 && effectiveWidth >= 360 && (
            <div
              className={`flex items-center -space-x-2 overflow-hidden pr-0.5 ${
                effectiveWidth >= 560 ? 'max-w-[160px]' : 'max-w-[96px]'
              }`}
            >
              {captured.slice(effectiveWidth >= 560 ? -8 : -5).map((cap) => (
                <div
                  key={cap.id}
                  title={`${getChar(cap.characterId).name} (${getRole(cap.type)})`}
                >
                  <ChessPieceDisc
                    characterId={cap.characterId}
                    side={cap.side}
                    type={cap.type}
                    size="xs"
                    showRoleBadge={false}
                  />
                </div>
              ))}
            </div>
          )}
          {adv > 0 && (
            <span className="font-mono text-[11px] font-semibold tabular-nums text-[#facc15] whitespace-nowrap">
              +{adv}
            </span>
          )}
        </div>
      </div>
    );
  };

  const gameStage = (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`${
        needsCssRotation
          ? activeTab === 'board' && !(phase === 'title' && showTitleGuide)
            ? 'overflow-hidden'
            : 'overflow-y-auto'
          : `${
              activeTab === 'board' && !(phase === 'title' && showTitleGuide)
                ? 'h-[100dvh] overflow-hidden'
                : 'min-h-[100dvh]'
            } w-full relative pt-[env(safe-area-inset-top)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)]`
      } flex flex-col bg-[#030b06] text-[#e9f5ee]`}
      style={{
        ...(needsCssRotation
          ? {
              position: 'fixed',
              top: '50%',
              left: '50%',
              width: `${viewport.height}px`,
              height: `${viewport.width}px`,
              transform: 'translate(-50%, -50%) rotate(90deg)',
              transformOrigin: 'center center',
            }
          : {}),
        ...(phase === 'title'
          ? {
              backgroundColor:
                mapTheme === 'space'
                  ? '#020309'
                  : mapTheme === 'ocean'
                  ? '#0e1b1d'
                  : '#020604',
            }
          : mapTheme === 'space'
          ? { backgroundColor: '#020309' }
          : mapTheme === 'ocean'
          ? { backgroundColor: '#0e1b1d' }
          : {
              backgroundImage: `radial-gradient(circle at 50% 42%, rgba(22, 101, 52, 0.2) 0%, rgba(2, 9, 5, 0.62) 78%), linear-gradient(180deg, rgba(2,11,6,0.58) 0%, rgba(4,18,10,0.46) 46%, rgba(2,9,5,0.74) 100%), url('${castleWindowsGreenBg}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }),
      }}
    >
      {/* Full-bleed Space Map Cosmic Void & Stars backdrop during gameplay */}
      {phase !== 'title' && mapTheme === 'space' && <SpaceVoidBackdrop />}
      {/* Full-bleed Stormy Ocean Fleet backdrop during gameplay */}
      {phase !== 'title' && mapTheme === 'ocean' && (
        <OceanFleetBackdrop stormEnabled={oceanStorm} />
      )}

      {/* Top Bar Contract: touch-friendly compact sticky header */}
      {phase !== 'title' && (
      <header
        className={`sticky top-0 shrink-0 z-40 border-b flex items-center justify-between ${
          mapTheme === 'space'
            ? 'border-[#38bdf8]/25 bg-[#040711]/95'
            : mapTheme === 'ocean'
            ? 'border-[#7aa0a2]/30 bg-[#0b1619]/95'
            : 'border-[#22c55e]/25 bg-[#041008]/95'
        } ${
          isShortWide
            ? 'h-8 px-2.5 gap-2'
            : effectiveWidth >= 640
            ? 'h-10 px-4 gap-3'
            : 'h-10 px-2 gap-1.5'
        }`}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setActiveTab('board');
          }}
          className={`font-[var(--font-display)] font-bold tracking-wider text-[#eef2f5] whitespace-nowrap min-w-0 truncate ${
            effectiveWidth >= 640
              ? 'text-base'
              : effectiveWidth < 460
              ? 'text-[13px] max-w-[96px]'
              : 'text-sm max-w-[160px]'
          }`}
        >
          {effectiveWidth < 460
            ? gameSection === 'anime'
              ? 'Anime War'
              : gameSection === 'chaos'
              ? 'Chaos Chess'
              : gameSection === 'ark'
              ? 'ARK Chess'
              : 'Doomsday'
            : gameSection === 'anime'
            ? t('app_title_anime')
            : gameSection === 'chaos'
            ? t('app_title_chaos')
            : gameSection === 'ark'
            ? t('app_title_ark')
            : t('app_title_marvel')}
        </a>

        <nav className={`flex items-center shrink-0 font-medium ${effectiveWidth < 460 ? 'gap-2.5 text-[11px]' : 'gap-3.5 sm:gap-5 text-xs'}`}>
          {(
            [
              { id: 'board', label: t('board') },
              { id: 'guide', label: t('rules_roster') },
            ] as { id: ActiveTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative h-full min-h-[30px] flex items-center transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'text-[#eef2f5] font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#22c55e] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {phase === 'playing' && (
            <button
              type="button"
              onClick={() => setMusicEnabled((on) => !on)}
              title={musicEnabled ? t('turn_music_off') : t('turn_music_on')}
              aria-label={musicEnabled ? t('turn_music_off') : t('turn_music_on')}
              className={`inline-flex items-center justify-center rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isShortWide ? 'w-7 h-7' : 'w-8 h-8'
              } ${
                musicEnabled
                  ? 'border-[#22c55e]/55 bg-[#0e2e1b] hover:bg-[#143925] text-[#86efac]'
                  : 'border-[#1f4931] bg-[#08160e] hover:bg-[#143925] text-slate-400'
              }`}
            >
              <Music className="w-3.5 h-3.5" />
            </button>
          )}
          {phase === 'playing' && musicEnabled && (
            <button
              type="button"
              onClick={handleAdvanceMusicTrack}
              title={`${t('next_track')} (${activeMusicTrack.title})`}
              aria-label={`${t('next_track')}: ${activeMusicTrack.title}`}
              className={`inline-flex items-center justify-center gap-1 px-1.5 text-[11px] font-medium rounded-md border border-[#1f4931] bg-[#0b2316] hover:bg-[#143925] text-[#bbf7d0] whitespace-nowrap shrink-0 cursor-pointer ${
                isShortWide ? 'min-w-[28px] h-7' : 'min-w-[32px] h-8'
              }`}
            >
              <SkipForward className="w-3.5 h-3.5" />
              {effectiveWidth >= 900 && (
                <span className="max-w-[92px] truncate text-[10px]">
                  {activeMusicTrack.title}
                </span>
              )}
            </button>
          )}
          {(!isViewportLandscape || forceWide) && (
            <button
              type="button"
              onClick={handleToggleWideScreen}
              title={forceWide ? t('portrait_mode') : t('widescreen_mode')}
              className={`inline-flex items-center justify-center gap-1 px-2 text-[11px] font-bold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isShortWide ? 'h-7' : 'h-8'
              } ${
                forceWide
                  ? 'bg-[#facc15] border-[#fde047] text-[#1e1b04]'
                  : 'bg-[#0b2316] hover:bg-[#143925] border-[#22c55e]/45 text-[#bbf7d0]'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>{forceWide ? t('portrait_short') : t('wide_short')}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowOptionsModal(true)}
            title={t('options_settings')}
            aria-label={t('options_settings')}
            className={`inline-flex items-center justify-center rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mapTheme === 'space'
                ? 'border-[#38bdf8]/45 bg-[#091529] hover:bg-[#102447] text-[#7dd3fc]'
                : mapTheme === 'ocean'
                ? 'border-[#7aa0a2]/45 bg-[#102226] hover:bg-[#183338] text-[#b8d0d1]'
                : 'border-[#22c55e]/40 bg-[#0b2316] hover:bg-[#143925] text-[#bbf7d0]'
            } ${isShortWide ? 'w-7 h-7' : 'w-8 h-8'}`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleReturnToMenu}
            title={t('back_to_menu')}
            aria-label={t('back_to_menu')}
            className={`inline-flex items-center justify-center gap-1 px-2 text-[11px] font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mapTheme === 'space'
                ? 'border-[#38bdf8]/35 bg-[#091529] hover:bg-[#102447] text-[#e0f2fe]'
                : mapTheme === 'ocean'
                ? 'border-[#7aa0a2]/35 bg-[#102226] hover:bg-[#183338] text-[#d8e6e7]'
                : 'border-[#22c55e]/40 bg-[#0b2316] hover:bg-[#143925] text-[#e9f5ee]'
            } ${isShortWide ? 'min-w-[28px] h-7' : 'min-w-[32px] h-8'}`}
          >
            <Home className="w-3.5 h-3.5" />
            {effectiveWidth >= 520 && <span>{t('menu')}</span>}
          </button>
          {effectiveWidth >= 680 && (
            <button
              type="button"
              onClick={() =>
                startNewGame(whiteBackRank, whitePawns, greenBackRank, greenPawns, true)
              }
              className={`inline-flex items-center justify-center gap-1 px-2.5 text-[11px] font-bold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-[#22c55e] hover:bg-[#16a34a] text-[#052e16] ${
                isShortWide ? 'h-7' : 'h-8'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t('play_again')}
            </button>
          )}
        </div>
      </header>
      )}

      {/* Main Content */}
      <main className="relative z-10 flex-1 min-h-0 flex flex-col">
        {phase === 'title' ? (
          showTitleGuide ? (
            <div className="flex-1 min-h-0 overflow-y-auto bg-[#030b06]">
              <GuideView
                section={gameSection}
                language={language}
                whiteBackRank={whiteBackRank}
                whitePawns={whitePawns}
                canSwap={snapshot.history.length === 0}
                returnLabel={t('back_to_menu')}
                onSwapHero={handleSwapReserveHero}
                onReturn={() => setShowTitleGuide(false)}
              />
            </div>
          ) : (
            <div className="relative flex-1 min-h-0 w-full overflow-hidden flex items-center justify-center">
              {mapTheme === 'space' ? (
                <SpaceVoidBackdrop menuMode />
              ) : mapTheme === 'ocean' ? (
                <OceanFleetBackdrop menuMode stormEnabled={oceanStorm} />
              ) : (
                <DoomThroneBackdrop compact={!isWideLayout} section={gameSection} />
              )}

              <HollowMenuScreen
                title={
                  gameSection === 'anime'
                    ? t('app_title_anime')
                    : gameSection === 'chaos'
                    ? t('app_title_chaos')
                    : gameSection === 'ark'
                    ? t('app_title_ark')
                    : t('app_title_marvel')
                }
                subtitle={
                  gameSection === 'anime'
                    ? t('app_sub_anime')
                    : gameSection === 'chaos'
                    ? t('app_sub_chaos')
                    : gameSection === 'ark'
                    ? t('app_sub_ark')
                    : t('app_sub_marvel')
                }
                statusLine={`${
                  mode === 'ai'
                    ? `${t('vs_label', { name: greenLeaderChar.name })} · ${
                        difficulty === 'recruit'
                          ? t('diff_recruit_short')
                          : difficulty === 'tactician'
                          ? t('diff_tactician_short')
                          : t('diff_doom_short')
                      }`
                    : t('local_2p_short')
                } · ${rulesVariant === 'abilities' ? t('abilities_short') : t('classic_short')} · ${stats.wins} ${t('wins')} · ${stats.draws} ${t('draws')} · ${stats.losses} ${t('losses')}`}
                gameSection={gameSection}
                isShortWide={isShortWide}
                isTallPortrait={isTallPortrait}
                isRtl={isRtl}
                startLabel={t('start_game')}
                editorLabel={t('board_editor')}
                optionsLabel={t('options_settings')}
                guideLabel={t('rules_pieces_abilities')}
                onStart={() =>
                  startNewGame(whiteBackRank, whitePawns, greenBackRank, greenPawns, true)
                }
                onOpenEditor={() => setShowBoardEditorModal(true)}
                onOpenOptions={() => setShowOptionsModal(true)}
                onOpenGuide={() => setShowTitleGuide(true)}
              />
            </div>
          )
        ) : activeTab === 'guide' ? (
          <GuideView
            section={gameSection}
            language={language}
            whiteBackRank={whiteBackRank}
            whitePawns={whitePawns}
            canSwap={snapshot.history.length === 0}
            returnLabel={t('back_to_board')}
            onSwapHero={handleSwapReserveHero}
            onReturn={() => setActiveTab('board')}
          />
        ) : (
          <div
            className={`relative flex-1 min-h-0 flex flex-col w-full max-w-[1600px] mx-auto overflow-hidden ${
              isWideLayout
                ? 'gap-1 px-1 sm:px-2 py-0.5'
                : isTallPortrait
                ? 'gap-2 px-2 py-2'
                : effectiveWidth >= 640
                ? 'gap-1.5 px-2.5 py-1'
                : 'gap-1 px-1.5 py-1'
            }`}
          >
            {/* Play Arena: Giant Centered Chessboard + Slim Right Cosmic Entities Rail (Wide Screen) */}
            <div className="flex-1 min-h-0 flex items-stretch gap-1 sm:gap-1.5 overflow-hidden">
              {/* Left balance spacer only on extra-wide displays so smaller wide screens stay maximally wide */}
              {isWideLayout && rulesVariant === 'abilities' && effectiveWidth >= 1024 && (
                <div className="w-14 shrink-0 hidden sm:block" aria-hidden="true" />
              )}

              {/* Center Focal Anchor: Maximum-Size Chessboard */}
              <div className="flex-1 min-w-0 min-h-0 flex flex-col gap-1 items-center justify-center">
                {!isWideLayout && renderCapturedStrip(topPlayerSide)}

                <div className="board-stage-box flex-1 min-h-0 w-full flex items-center justify-center">
                  <ChessBoard
                    snapshot={snapshot}
                    rulesVariant={rulesVariant}
                    selectedSquare={selectedSquare}
                    inspectedSquare={inspectedSquare}
                    legalMovesForSelected={legalMovesForSelected}
                    abilityModeActive={Boolean(abilityTargeting)}
                    abilityTargetSquares={abilityTargetSquares}
                    abilityStepTwoOrigin={abilityTargeting?.firstTarget ?? null}
                    flipped={flipped}
                    interactive={isBoardInteractive}
                    hintMove={hintMove}
                    abilityHint={abilityHint}
                    abilityCinematic={abilityCinematic}
                    cosmicCinematic={cosmicCinematic}
                    craters={craters}
                    burnTrails={burnTrails}
                    skeletonRemains={skeletonRemains}
                    rotated90={needsCssRotation}
                    wideLayout={isWideLayout}
                    mapTheme={mapTheme}
                    oceanStorm={oceanStorm}
                    onSquareClick={handleSquareClick}
                    onSelectSquare={handleSelectSquare}
                    onAbilityTargetClick={handleAbilityTargetClick}
                    onPieceDrop={tryExecuteMove}
                    onHoverPiece={setHoveredPiece}
                  />
                </div>

                {!isWideLayout && renderCapturedStrip(bottomPlayerSide)}
              </div>

              {/* Tiny Right-Side Cosmic Entities Strip (Wide Screen, Abilities Mode) — only 56px wide */}
              {isWideLayout && rulesVariant === 'abilities' && gameSection === 'marvel' && (
                <aside
                  aria-label={t('cosmic_entities')}
                  className={`${
                    isShortWide ? 'w-[58px] py-1 px-1 gap-1' : 'w-16 py-2 px-1.5 gap-1.5'
                  } shrink-0 self-center max-h-full overflow-y-auto rounded-xl bg-[#070b15]/95 border border-[#3b2566]/70 flex flex-col items-center shadow-xl`}
                >
                  <div className="text-center leading-none">
                    <div className="flex items-center justify-center gap-0.5 text-[8px] font-bold tracking-wider text-[#d8b4fe]">
                      <Sparkles className="w-2.5 h-2.5 text-[#c084fc]" />
                      <span>{t('cosmic_label')}</span>
                    </div>
                    <div
                      className={`font-mono text-[9px] font-bold tabular-nums mt-0.5 ${
                        cosmicChargesReady > 0 ? 'text-[#e879f9]' : 'text-slate-300'
                      }`}
                    >
                      {cosmicChargesReady > 0
                        ? cosmicTargetsCount > 0
                          ? `${cosmicChargesReady}x`
                          : t('no_kq')
                        : `${cosmicKillsForPlayer}/${COSMIC_KILL_COST}`}
                    </div>
                  </div>

                  {/* 5-Kill Power Meter */}
                  <div
                    className="grid grid-cols-5 gap-0.5 w-full px-0.5"
                    aria-label={`${cosmicKillsForPlayer}/${COSMIC_KILL_COST}`}
                  >
                    {[0, 1, 2, 3, 4].map((idx) => {
                      const lit = idx < cosmicMeterPips;
                      return (
                        <span
                          key={`w-cosmic-pip-${idx}`}
                          className={`h-1 rounded-full transition-all ${
                            lit
                              ? cosmicChargesReady > 0
                                ? 'bg-gradient-to-r from-[#a855f7] via-[#e879f9] to-[#38bdf8] shadow-[0_0_6px_rgba(192,132,252,0.8)]'
                                : 'bg-[#38bdf8]'
                              : 'bg-[#12202b]'
                          }`}
                        />
                      );
                    })}
                  </div>

                  {/* Clickable Cosmic Entity Symbols */}
                  <div className="flex flex-col items-center gap-1 w-full">
                    {displayedCosmicEntities.length === 0 ? (
                      <div className="text-[8px] text-slate-500 text-center py-2">{t('none')}</div>
                    ) : (
                      displayedCosmicEntities.map((entity) => {
                        const loc = getLocalizedCosmic(entity.id, entity, language);
                        return (
                          <button
                            key={`w-${entity.id}`}
                            type="button"
                            disabled={!canUseCosmicNow}
                            onClick={() => handleSummonCosmicEntity(entity.id)}
                            title={`${loc.name} — ${loc.summary}`}
                            aria-label={t('summon_aria', { name: loc.name })}
                            className={`group w-full flex flex-col items-center gap-0.5 py-0.5 px-0.5 rounded-lg border transition-all ${
                              canUseCosmicNow
                                ? entity.id === 'god-emperor-doom'
                                  ? 'bg-[#1f2937] hover:bg-[#334155] border-[#ffffff]/90 shadow-[0_0_12px_rgba(255,255,255,0.45)] cursor-pointer active:scale-95'
                                  : 'bg-[#161029] hover:bg-[#221740] border-[#a855f7]/80 hover:border-[#e879f9] shadow-[0_0_12px_rgba(168,85,247,0.4)] cursor-pointer active:scale-95'
                                : 'bg-[#08130e]/85 border-[#173222] opacity-55 cursor-not-allowed'
                            }`}
                          >
                            <div
                              className={`rounded-full ${
                                displayedCosmicEntities.length >= 4 ? 'w-6 h-6' : 'w-7 h-7'
                              }`}
                            >
                              <HeroEmblem characterId={entity.id} />
                            </div>
                            <span className="text-[7.5px] font-bold text-[#eef2f5] leading-none truncate w-full text-center">
                              {entity.shortName}
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>

                  {/* Opponent's Cosmic Kill Tracker in AI Mode */}
                  {mode === 'ai' && (
                    <div
                      className="w-full pt-1 border-t border-[#243b2e]/80 text-center"
                      title={`${greenLeaderChar.name} kills: ${doomCosmicKills}/${COSMIC_KILL_COST} to unleash a Cosmic strike`}
                    >
                      <div className="text-[7px] font-bold uppercase tracking-wider text-[#bbf7d0] leading-none truncate px-0.5">
                        {greenLeaderChar.shortName} {doomCosmicKills}/{COSMIC_KILL_COST}
                      </div>
                      <div className="grid grid-cols-5 gap-0.5 w-full px-0.5 mt-0.5">
                        {[0, 1, 2, 3, 4].map((idx) => (
                          <span
                            key={`w-doom-pip-${idx}`}
                            className={`h-1 rounded-full ${
                              idx < doomCosmicPips
                                ? doomCosmicKills >= COSMIC_KILL_COST
                                  ? 'bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)]'
                                  : 'bg-[#4ade80]'
                                : 'bg-[#0e1f16]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </aside>
              )}
            </div>

            {/* WIDE-SCREEN SMALL LOWER PANEL: ONLY Notifications (Abilities, Cosmic, Hints, Turn) + Game Buttons */}
            {isWideLayout && (
              <div
                className={`shrink-0 w-full ${
                  isShortWide ? 'h-[50px] px-2' : 'h-[54px] px-2.5'
                } rounded-xl bg-[#041008]/95 border border-[#22c55e]/30 flex items-center justify-between gap-2 shadow-xl`}
              >
                {/* Left/Center: Notifications Slot (Fixed height — never shifts the chessboard) */}
                <div className="min-w-0 flex-1 h-[40px] flex items-center overflow-hidden">
                  {cosmicCinematic ? (
                    <CosmicCutinBanner event={cosmicCinematic} compact />
                  ) : abilityCinematic ? (
                    <AbilityCutinBanner event={abilityCinematic} compact />
                  ) : abilityHint ? (
                    <div className="w-full h-full rounded-lg bg-[#191f0d]/95 border border-[#facc15]/75 px-2 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0 flex-1">
                        <Lightbulb className="w-3.5 h-3.5 shrink-0 text-[#facc15]" />
                        <span className="text-[11px] font-medium text-[#fef08a] truncate">
                          [{abilityHint.tag}] {abilityHint.headline} · {abilityHint.stepByStep}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={handleFollowAbilityHint}
                          className="px-2 py-0.5 rounded bg-[#facc15] hover:bg-[#eab308] text-[#1e1b04] text-[10px] font-bold cursor-pointer whitespace-nowrap"
                        >
                          {t('use_now')}
                        </button>
                        <button
                          type="button"
                          onClick={handleHint}
                          className="px-1.5 py-0.5 rounded border border-slate-600 text-slate-200 hover:text-white text-[10px] cursor-pointer whitespace-nowrap"
                        >
                          {t('next')}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAbilityHint(null);
                            setHintMove(null);
                            setMoveHintText(null);
                          }}
                          aria-label={t('dismiss_hint')}
                          className="p-0.5 text-slate-400 hover:text-white cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ) : hintMove && moveHintText ? (
                    <div className="w-full h-full rounded-lg bg-[#082022]/95 border border-[#38bdf8]/70 px-2 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0 flex-1">
                        <Lightbulb className="w-3.5 h-3.5 shrink-0 text-[#38bdf8]" />
                        <span className="text-[11px] text-[#bae6fd] truncate">{moveHintText}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setHintMove(null);
                          setMoveHintText(null);
                        }}
                        aria-label={t('dismiss_hint')}
                        className="p-0.5 text-slate-400 hover:text-white cursor-pointer shrink-0"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <div className="w-full h-full rounded-lg bg-[#06160d]/95 border border-[#183b27] px-2 flex items-center gap-2 min-w-0">
                      <div className="shrink-0">
                        <ChessPieceDisc
                          characterId={inspectedPiece.characterId}
                          side={inspectedPiece.side}
                          type={inspectedPiece.type}
                          size="xs"
                          showRoleBadge={false}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 text-[10px] leading-tight min-w-0">
                          <span
                            className={`font-bold shrink-0 ${
                              snapshot.outcome
                                ? 'text-[#facc15]'
                                : abilityTargeting
                                ? 'text-[#38bdf8]'
                                : (whiteInCheck && snapshot.turn === 'white') ||
                                  (greenInCheck && snapshot.turn === 'green')
                                ? 'text-[#f87171]'
                                : snapshot.turn === 'green'
                                ? 'text-[#86efac]'
                                : 'text-[#eef2f5]'
                            }`}
                          >
                            {turnStatusLabel}
                          </span>
                          {rulesVariant === 'abilities' && (
                            <span className="font-mono text-[9px] text-slate-300 shrink-0">
                              · {t('w_charge_label')} {snapshot.charges.white}/3⚡ · {t('g_charge_label')} {snapshot.charges.green}/3⚡
                            </span>
                          )}
                          {snapshot.lastAbilityBanner && (
                            <span className="text-[#bbf7d0] truncate">
                              · {t('last_label')}: {getChar(snapshot.lastAbilityBanner.characterId).shortName}
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-300 truncate leading-tight">
                          <span className="font-semibold text-[#eef2f5]">{inspectedDisplayName}</span>
                          {rulesVariant === 'abilities' && inspectedAbility
                            ? ` — ${inspectedAbility.name}: ${inspectedAbility.shortDesc}`
                            : ` · ${inspectedChar.faction}`}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right: Touch-Friendly Game Buttons */}
                <div className="flex items-center gap-1 sm:gap-1.5 shrink-0 overflow-x-auto">
                  {snapshot.outcome ? (
                    <button
                      type="button"
                      onClick={() =>
                        startNewGame(whiteBackRank, whitePawns, greenBackRank, greenPawns, true)
                      }
                      className="min-h-[36px] px-3 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1.5 whitespace-nowrap bg-[#22c55e] hover:bg-[#16a34a] text-[#052e16] cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      {t('play_again')}
                    </button>
                  ) : (
                    rulesVariant === 'abilities' && (
                      <button
                        type="button"
                        onClick={handleActivateSelectedAbility}
                        disabled={!canActivateAbilityButton}
                        title={
                          abilityTargeting
                            ? t('cancel_targeting')
                            : selectedAbilityStatus?.canUse && selectedAbilityStatus.ability
                            ? t('use_named_ability', { name: selectedAbilityStatus.ability.name })
                            : isSelectedFriendlyTurnPiece
                            ? selectedAbilityStatus?.reason ?? t('ability_not_ready')
                            : firstUsableAbilitySquare
                            ? t('pick_ready_hero')
                            : t('no_ability_ready')
                        }
                        className={`min-h-[36px] px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 whitespace-nowrap max-w-[190px] transition-colors cursor-pointer ${
                          abilityTargeting
                            ? 'bg-[#1a3a27] hover:bg-[#224b33] text-white'
                            : canActivateAbilityButton
                            ? snapshot.turn === 'white'
                              ? 'bg-[#facc15] hover:bg-[#eab308] text-[#1e1b04]'
                              : 'bg-[#22c55e] hover:bg-[#16a34a] text-[#052e16]'
                            : 'bg-[#0b1f14] text-slate-400 border border-[#1d422c] cursor-not-allowed'
                        }`}
                      >
                        {abilityTargeting ? (
                          <>
                            <X className="w-4 h-4 shrink-0" />
                            <span>{t('cancel')}</span>
                          </>
                        ) : (
                          <>
                            <Zap className="w-4 h-4 shrink-0" />
                            <span className="truncate">
                              {selectedAbilityStatus?.canUse && selectedAbilityStatus.ability
                                ? effectiveWidth >= 820
                                  ? t('use_named_ability', { name: isRtl ? inspectedAbility?.name ?? selectedAbilityStatus.ability.name : selectedAbilityStatus.ability.name })
                                  : t('use_ability')
                                : isSelectedFriendlyTurnPiece
                                ? abilityDisabledShortLabel
                                : firstUsableAbilitySquare
                                ? t('use_ability')
                                : abilityDisabledShortLabel}
                            </span>
                          </>
                        )}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    onClick={handleUndo}
                    disabled={pastSnapshots.length === 0}
                    title={t('undo')}
                    aria-label={t('undo')}
                    className="inline-flex items-center justify-center gap-1 min-h-[36px] min-w-[36px] px-2 py-1.5 rounded-lg border border-[#1f4931] bg-[#0c2115] hover:bg-[#133321] text-slate-200 disabled:opacity-40 text-[11px] font-medium whitespace-nowrap cursor-pointer"
                  >
                    <Undo2 className="w-4 h-4" />
                    {effectiveWidth >= 800 && <span>{t('undo')}</span>}
                  </button>
                  <button
                    type="button"
                    onClick={handleHint}
                    disabled={!isBoardInteractive}
                    title={t('smart_hint')}
                    aria-label={t('hint')}
                    className="inline-flex items-center justify-center gap-1 min-h-[36px] min-w-[36px] px-2.5 py-1.5 rounded-lg border border-[#38bdf8]/55 bg-[#0b2324] hover:bg-[#103234] text-[#e0f2fe] disabled:opacity-40 text-[11px] font-semibold whitespace-nowrap cursor-pointer"
                  >
                    <Lightbulb className="w-4 h-4 text-[#38bdf8]" />
                    {effectiveWidth >= 680 && <span>{t('hint')}</span>}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFlipped((f) => !f)}
                    title={t('flip_board')}
                    aria-label={t('flip_board')}
                    className="inline-flex items-center justify-center gap-1 min-h-[36px] min-w-[36px] px-2 py-1.5 rounded-lg border border-[#1f4931] bg-[#0c2115] hover:bg-[#133321] text-slate-200 text-[11px] font-medium whitespace-nowrap cursor-pointer"
                  >
                    <ArrowUpDown className="w-4 h-4" />
                    {effectiveWidth >= 800 && <span>{t('flip')}</span>}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    title={muted ? t('unmute_sound') : t('mute_sound')}
                    aria-label={muted ? t('unmute_sound') : t('mute_sound')}
                    className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] p-1.5 rounded-lg border border-[#1f4931] bg-[#0c2115] hover:bg-[#133321] text-slate-200 cursor-pointer"
                  >
                    {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleResign}
                    disabled={phase !== 'playing' || Boolean(snapshot.outcome)}
                    title={t('resign')}
                    aria-label={t('resign')}
                    className="inline-flex items-center justify-center gap-1 min-h-[36px] min-w-[36px] px-2 py-1.5 rounded-lg border border-[#1f4931] bg-[#0c2115] hover:bg-[#2a1719] hover:border-[#dc2626]/60 text-slate-200 disabled:opacity-40 text-[11px] font-medium whitespace-nowrap cursor-pointer"
                  >
                    <Flag className="w-4 h-4" />
                    {effectiveWidth >= 1024 && <span>{t('resign')}</span>}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      startNewGame(whiteBackRank, whitePawns, greenBackRank, greenPawns, true)
                    }
                    title={t('new_game')}
                    aria-label={t('play_again')}
                    className="inline-flex items-center justify-center gap-1 min-h-[36px] min-w-[36px] px-2.5 py-1.5 rounded-lg bg-[#22c55e] hover:bg-[#16a34a] text-[#052e16] text-[11px] font-bold whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    {effectiveWidth >= 720 && <span>{t('again')}</span>}
                  </button>
                </div>
              </div>
            )}

            {/* Portrait-Only Off-Board Notification + Cosmic Entities Strip */}
            {!isWideLayout && (
            <div className={`shrink-0 ${isTallPortrait ? 'space-y-2' : 'space-y-1'}`}>
              <div className={`${isTallPortrait ? 'min-h-[52px]' : 'h-[42px]'} flex items-center overflow-hidden`}>
                {cosmicCinematic ? (
                  <CosmicCutinBanner event={cosmicCinematic} compact />
                ) : abilityCinematic ? (
                  <AbilityCutinBanner event={abilityCinematic} compact />
                ) : (
                  <div
                    className={`w-full h-full rounded-xl border px-2.5 ${isTallPortrait ? 'py-1.5' : 'py-1'} flex items-center justify-between gap-2 ${
                      abilityHint
                        ? 'bg-[#171d0e]/95 border-[#facc15]/80'
                        : hintMove
                        ? 'bg-[#0a1f1b]/95 border-[#38bdf8]/75'
                        : 'bg-[#05130b]/95 border-[#1f4931]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <ChessPieceDisc
                        characterId={inspectedPiece.characterId}
                        side={inspectedPiece.side}
                        type={inspectedPiece.type}
                        size="xs"
                        showRoleBadge={false}
                      />
                      <div className={`min-w-0 flex-1 ${isTallPortrait ? 'text-[11px] leading-snug line-clamp-2' : 'truncate text-[10px]'}`}>
                        {abilityHint ? (
                          <span className="font-semibold text-[#fef08a]">
                            [{abilityHint.tag}] {abilityHint.headline} · {abilityHint.stepByStep}
                          </span>
                        ) : hintMove && moveHintText ? (
                          <span className="text-[#bae6fd]">{moveHintText}</span>
                        ) : (
                          <>
                            <span className="font-bold text-[#eef2f5]">{inspectedDisplayName}</span>
                            {rulesVariant === 'abilities' && inspectedAbility && (
                              <span className="text-slate-300"> · {inspectedAbility.shortDesc}</span>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                    {abilityHint ? (
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={handleFollowAbilityHint}
                          className={`${isTallPortrait ? 'px-2.5 py-1.5 text-[11px]' : 'px-2 py-0.5 text-[10px]'} rounded-lg bg-[#facc15] text-[#1e1b04] font-bold cursor-pointer`}
                        >
                          {t('use_now')}
                        </button>
                        <button
                          type="button"
                          onClick={handleHint}
                          className={`${isTallPortrait ? 'px-2 py-1.5 text-[11px]' : 'px-1.5 py-0.5 text-[10px]'} rounded-lg border border-slate-600 text-slate-200 cursor-pointer`}
                        >
                          {t('next')}
                        </button>
                      </div>
                    ) : snapshot.lastAbilityBanner ? (
                      <span className="text-[10px] text-[#86efac] shrink-0 max-w-[115px] truncate">
                        {getChar(snapshot.lastAbilityBanner.characterId).shortName}
                      </span>
                    ) : null}
                  </div>
                )}
              </div>

              {rulesVariant === 'abilities' && gameSection === 'marvel' && (
                <div className={`rounded-xl border border-[#2c1d4a] bg-[#080a14]/90 ${isTallPortrait ? 'px-3 py-2' : 'px-2 py-1'} flex items-center justify-between gap-2`}>
                  <div className="min-w-0 flex items-center gap-2.5">
                    <div className="min-w-0">
                      <div className={`flex items-center gap-1 font-bold text-[#d8b4fe] ${isTallPortrait ? 'text-[11px]' : 'text-[10px]'}`}>
                        <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#c084fc]" />
                        <span>{t('entities')}</span>
                        <span className="font-mono text-[10px] text-slate-300">
                          {cosmicChargesReady > 0
                            ? `${cosmicChargesReady} ${t('ready')}`
                            : `${cosmicKillsForPlayer}/${COSMIC_KILL_COST}`}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        {[0, 1, 2, 3, 4].map((idx) => (
                          <span
                            key={`m-cp-${idx}`}
                            className={`h-1.5 ${isTallPortrait ? 'w-3.5' : 'w-3'} rounded-full ${
                              idx < cosmicMeterPips
                                ? cosmicChargesReady > 0
                                  ? 'bg-[#c084fc]'
                                  : 'bg-[#38bdf8]'
                                : 'bg-slate-700/80'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    {mode === 'ai' && (
                      <div className={`${isRtl ? 'pr-2 border-r' : 'pl-2 border-l'} border-slate-700/70`}>
                        <div className="text-[10px] font-semibold text-[#86efac] leading-tight">
                          {greenLeaderChar.shortName} {doomCosmicKills}/{COSMIC_KILL_COST}
                        </div>
                        <div className="flex items-center gap-0.5 mt-1">
                          {[0, 1, 2, 3, 4].map((idx) => (
                            <span
                              key={`m-doom-cp-${idx}`}
                              className={`h-1.5 ${isTallPortrait ? 'w-2.5' : 'w-2'} rounded-full ${
                                idx < doomCosmicPips
                                  ? doomCosmicKills >= COSMIC_KILL_COST
                                    ? 'bg-white'
                                    : 'bg-[#4ade80]'
                                  : 'bg-slate-700/80'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {displayedCosmicEntities.map((ent) => {
                      const loc = getLocalizedCosmic(ent.id, ent, language);
                      return (
                        <button
                          key={`m-${ent.id}`}
                          type="button"
                          disabled={!canUseCosmicNow}
                          onClick={() => handleSummonCosmicEntity(ent.id)}
                          title={`${loc.name}: ${loc.summary}`}
                          aria-label={t('summon_aria', { name: loc.name })}
                          className={`${isTallPortrait ? 'w-9 h-9' : 'w-7 h-7'} rounded-full p-0.5 border transition-all flex items-center justify-center ${
                            canUseCosmicNow
                              ? ent.id === 'god-emperor-doom'
                                ? 'bg-[#1f2937] border-white shadow-[0_0_10px_rgba(255,255,255,0.6)] cursor-pointer active:scale-95'
                                : 'bg-[#1a1030] border-[#c084fc] shadow-[0_0_10px_rgba(168,85,247,0.45)] cursor-pointer active:scale-95'
                              : 'bg-[#0c141d] border-slate-700/80 opacity-45 cursor-not-allowed'
                          }`}
                        >
                          <HeroEmblem characterId={ent.id} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            )}

            {/* PORTRAIT-ONLY LOWER VIDEO-GAME COMMAND DOCK — roomy 3x2 grid on tall S24 Ultra screens */}
            {!isWideLayout && (
            <div className={`shrink-0 w-full ${isTallPortrait ? 'pt-0.5 pb-1' : ''}`}>
              <div className={`flex flex-col ${isTallPortrait ? 'gap-2' : 'gap-1'}`}>
                {rulesVariant === 'abilities' && (
                  <button
                    type="button"
                    onClick={handleActivateSelectedAbility}
                    disabled={!canActivateAbilityButton}
                    className={`w-full ${
                      isTallPortrait ? 'h-12 px-4 text-sm rounded-xl shadow-lg' : 'h-9 px-3 text-xs rounded-lg'
                    } font-bold flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.99] ${
                      abilityTargeting
                        ? 'bg-slate-700 text-white'
                        : canActivateAbilityButton
                        ? snapshot.turn === 'white'
                          ? 'bg-[#facc15] text-[#1e1b04]'
                          : 'bg-[#22c55e] text-[#052e16]'
                        : 'bg-[#0b1f14] text-slate-400 border border-[#1f4931] cursor-not-allowed'
                    }`}
                  >
                    <Zap className={`${isTallPortrait ? 'w-4 h-4' : 'w-3.5 h-3.5'} shrink-0`} />
                    <span className="truncate">
                      {abilityTargeting
                        ? t('cancel_targeting')
                        : selectedAbilityStatus?.canUse && selectedAbilityStatus.ability
                        ? t('use_named_ability', { name: isRtl ? inspectedAbility?.name ?? selectedAbilityStatus.ability.name : selectedAbilityStatus.ability.name })
                        : isSelectedFriendlyTurnPiece && selectedAbilityStatus
                        ? abilityDisabledShortLabel
                        : firstUsableAbilitySquare
                        ? t('pick_ready_hero')
                        : t('abilities_charge_label', { charge: snapshot.charges[snapshot.turn], cost: ABILITY_CHARGE_COST })}
                    </span>
                  </button>
                )}

                <div className={isTallPortrait ? 'grid grid-cols-3 gap-2' : 'grid grid-cols-6 gap-1'}>
                  <button
                    type="button"
                    onClick={handleUndo}
                    disabled={pastSnapshots.length === 0}
                    className={`flex items-center justify-center border border-[#1f4931] bg-[#0c2115] active:bg-[#143925] text-slate-200 disabled:opacity-40 cursor-pointer ${
                      isTallPortrait
                        ? 'flex-row gap-2 min-h-[48px] px-2 py-2 rounded-xl text-xs font-semibold'
                        : 'flex-col gap-0.5 min-h-[40px] py-1.5 rounded-lg text-[9.5px] font-medium'
                    }`}
                  >
                    <Undo2 className={isTallPortrait ? 'w-4 h-4 shrink-0' : 'w-3.5 h-3.5'} />
                    <span className="truncate">{t('undo')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleHint}
                    disabled={!isBoardInteractive}
                    className={`flex items-center justify-center border border-[#38bdf8]/60 bg-[#0b2324] active:bg-[#103234] text-[#e0f2fe] disabled:opacity-40 cursor-pointer ${
                      isTallPortrait
                        ? 'flex-row gap-2 min-h-[48px] px-2 py-2 rounded-xl text-xs font-semibold'
                        : 'flex-col gap-0.5 min-h-[40px] py-1.5 rounded-lg text-[9.5px] font-semibold'
                    }`}
                  >
                    <Lightbulb className={`${isTallPortrait ? 'w-4 h-4 shrink-0' : 'w-3.5 h-3.5'} text-[#38bdf8]`} />
                    <span className="truncate">{t('hint')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFlipped((f) => !f)}
                    className={`flex items-center justify-center border border-[#1f4931] bg-[#0c2115] active:bg-[#143925] text-slate-200 cursor-pointer ${
                      isTallPortrait
                        ? 'flex-row gap-2 min-h-[48px] px-2 py-2 rounded-xl text-xs font-semibold'
                        : 'flex-col gap-0.5 min-h-[40px] py-1.5 rounded-lg text-[9.5px] font-medium'
                    }`}
                  >
                    <ArrowUpDown className={isTallPortrait ? 'w-4 h-4 shrink-0' : 'w-3.5 h-3.5'} />
                    <span className="truncate">{t('flip')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResign}
                    disabled={phase !== 'playing' || Boolean(snapshot.outcome)}
                    className={`flex items-center justify-center border border-[#1f4931] bg-[#0c2115] active:bg-[#2a1719] text-slate-200 disabled:opacity-40 cursor-pointer ${
                      isTallPortrait
                        ? 'flex-row gap-2 min-h-[48px] px-2 py-2 rounded-xl text-xs font-semibold'
                        : 'flex-col gap-0.5 min-h-[40px] py-1.5 rounded-lg text-[9.5px] font-medium'
                    }`}
                  >
                    <Flag className={isTallPortrait ? 'w-4 h-4 shrink-0' : 'w-3.5 h-3.5'} />
                    <span className="truncate">{t('resign')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? t('unmute_sound') : t('mute_sound')}
                    className={`flex items-center justify-center border border-[#1f4931] bg-[#0c2115] active:bg-[#143925] text-slate-200 cursor-pointer ${
                      isTallPortrait
                        ? 'flex-row gap-2 min-h-[48px] px-2 py-2 rounded-xl text-xs font-semibold'
                        : 'flex-col gap-0.5 min-h-[40px] py-1.5 rounded-lg text-[9.5px] font-medium'
                    }`}
                  >
                    {muted ? (
                      <VolumeX className={isTallPortrait ? 'w-4 h-4 shrink-0' : 'w-3.5 h-3.5'} />
                    ) : (
                      <Volume2 className={isTallPortrait ? 'w-4 h-4 shrink-0' : 'w-3.5 h-3.5'} />
                    )}
                    <span className="truncate">{t('sound')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      startNewGame(whiteBackRank, whitePawns, greenBackRank, greenPawns, true)
                    }
                    className={`flex items-center justify-center bg-[#22c55e] active:bg-[#16a34a] text-[#052e16] cursor-pointer font-bold ${
                      isTallPortrait
                        ? 'flex-row gap-2 min-h-[48px] px-2 py-2 rounded-xl text-xs'
                        : 'flex-col gap-0.5 min-h-[40px] py-1.5 rounded-lg text-[9.5px]'
                    }`}
                  >
                    <RotateCcw className={isTallPortrait ? 'w-4 h-4 shrink-0' : 'w-3.5 h-3.5'} />
                    <span className="truncate">{t('again')}</span>
                  </button>
                </div>
              </div>
            </div>
            )}

            {/* Promotion Modal */}
            {pendingPromotion && (
              <PromotionModal
                side={snapshot.turn}
                board={snapshot.board}
                pawnCharacterId={pendingPromotion.baseMove.piece.characterId}
                section={gameSection}
                onSelect={handlePromotionSelect}
                onCancel={() => setPendingPromotion(null)}
              />
            )}

            {/* Game Over Summary Modal */}
            {showEndModal &&
              snapshot.outcome &&
              (() => {
                const winnerSide: Side = snapshot.outcome.winner === 'green' ? 'green' : 'white';
                const winnerKingCoord = findKing(snapshot.board, winnerSide);
                const winnerCharId =
                  (winnerKingCoord
                    ? snapshot.board[winnerKingCoord.row][winnerKingCoord.col]?.characterId
                    : undefined) ??
                  (winnerSide === 'green'
                    ? greenBackRank[4] || 'dr-doom'
                    : whiteBackRank[4] || 'captain-america');
                const winnerHeadline =
                  snapshot.outcome.winner === null
                    ? t('standoff_drawn')
                    : winnerCharId === 'dr-doom'
                    ? t('doctor_doom_prevails')
                    : winnerCharId === 'captain-america' && winnerSide === 'white'
                    ? t('white_alliance_victory')
                    : t('name_prevails', { name: getChar(winnerCharId).name });

                return (
                  <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/68 backdrop-blur-sm p-3"
                    role="dialog"
                    aria-modal="true"
                    aria-label={t('match_drawn')}
                  >
                    <div
                      className={`w-full max-w-md max-h-[92%] overflow-y-auto rounded-2xl bg-[#07150d] border border-[#22c55e]/35 shadow-2xl text-center ${
                        effectiveHeight < 500 ? 'p-4' : 'p-6'
                      }`}
                    >
                      <div className="flex justify-center mb-3">
                        <ChessPieceDisc
                          characterId={winnerCharId}
                          side={winnerSide}
                          type="k"
                          size="lg"
                        />
                      </div>
                      <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#eef2f5]">
                        {winnerHeadline}
                      </h2>
                      <p className="text-sm text-slate-300 mt-1">
                        {outcomeDetailLabel} · {t('moves_count', { count: Math.ceil(snapshot.history.length / 2) })}
                      </p>
                      <div className="mt-3 py-2.5 border-y border-slate-800 flex items-center justify-center gap-6 text-xs text-slate-300 font-mono tabular-nums">
                        <span>{t('wins')} {stats.wins}</span>
                        <span>{t('draws')} {stats.draws}</span>
                        <span>{t('losses')} {stats.losses}</span>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            startNewGame(
                              whiteBackRank,
                              whitePawns,
                              greenBackRank,
                              greenPawns,
                              true
                            )
                          }
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#22c55e] hover:bg-[#16a34a] text-[#052e16] font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4" />
                          {t('play_again')}
                        </button>
                        <button
                          type="button"
                          onClick={handleReturnToMenu}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#22c55e]/45 bg-[#0b2316] hover:bg-[#143925] text-[#e9f5ee] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Home className="w-4 h-4" />
                          {t('menu')}
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowEndModal(false)}
                          className="px-4 py-2.5 rounded-lg border border-slate-600 hover:border-slate-400 text-slate-200 hover:text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {t('view_board')}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}
          </div>
        )}
      </main>

      {/* Board & Roster Editor Modal (accessible from Start Menu) */}
      <BoardEditorModal
        isOpen={showBoardEditorModal}
        section={gameSection}
        isWide={isWideLayout}
        isRotated={needsCssRotation}
        language={language}
        initialWhiteBack={whiteBackRank}
        initialWhitePawns={whitePawns}
        initialGreenBack={greenBackRank}
        initialGreenPawns={greenPawns}
        initialCosmicLoadout={cosmicLoadout}
        initialPieceColors={pieceColors}
        initialPieceSkins={pieceSkins}
        onSwitchSection={handleSwitchSection}
        onSaveOnly={(wBack, wPawns, gBack, gPawns, nextCosmic, nextColors, nextSkins) => {
          handleSaveSectionConfig(wBack, wPawns, gBack, gPawns, nextCosmic, nextColors, nextSkins, false);
        }}
        onSave={(wBack, wPawns, gBack, gPawns, nextCosmic, nextColors, nextSkins) => {
          handleSaveSectionConfig(wBack, wPawns, gBack, gPawns, nextCosmic, nextColors, nextSkins, true);
        }}
        onClose={() => setShowBoardEditorModal(false)}
      />

      {/* Options & Settings Modal (accessible from Start Menu) */}
      <OptionsModal
        isOpen={showOptionsModal}
        isWide={isWideLayout}
        isRotated={needsCssRotation}
        isViewportLandscape={isViewportLandscape}
        forceWide={forceWide}
        language={language}
        mapTheme={mapTheme}
        oceanStorm={oceanStorm}
        onChangeLanguage={setLanguage}
        onChangeMapTheme={setMapTheme}
        onToggleOceanStorm={() => setOceanStorm((v) => !v)}
        rulesVariant={rulesVariant}
        mode={mode}
        difficulty={difficulty}
        musicEnabled={musicEnabled}
        musicTrackId={musicTrackId}
        musicPlayMode={musicPlayMode}
        musicMixLevel={musicMixLevel}
        musicVolume={musicVolume}
        sfxVolume={sfxVolume}
        muted={muted}
        menuPreviewing={menuPreviewing}
        onChangeRulesVariant={setRulesVariant}
        onChangeMode={setMode}
        onChangeDifficulty={setDifficulty}
        onToggleMusicEnabled={() => {
          setMusicEnabled((on) => {
            if (on) setMenuPreviewing(false);
            return !on;
          });
        }}
        onToggleMenuPreview={() => setMenuPreviewing((p) => !p)}
        onSelectTrack={(trackId) => {
          setMusicTrackId(trackId);
          setMusicRestartToken((t) => t + 1);
          if (!musicEnabled) setMusicEnabled(true);
        }}
        onChangePlayMode={setMusicPlayMode}
        onChangeMixLevel={setMusicMixLevel}
        onChangeMusicVolume={setMusicVolume}
        onChangeSfxVolume={(val) => {
          setSfxVolume(val);
          if (val > 0.01 && muted) setMuted(false);
        }}
        onToggleMuted={() => setMuted((m) => !m)}
        onToggleWideScreen={handleToggleWideScreen}
        onClose={() => setShowOptionsModal(false)}
      />
    </div>
  );

  return (
    <PieceColorsProvider value={pieceColors}>
      <PieceSkinsProvider value={pieceSkins}>
      <BackgroundMusicPlayer
        trackId={musicTrackId}
        playMode={musicPlayMode}
        volume={effectiveMusicVolume}
        shouldPlay={shouldPlayMusic}
        restartToken={musicRestartToken}
        onAdvanceTrack={handleAdvanceMusicTrack}
        onOnceEnded={handleMenuPreviewEnded}
      />
      {needsCssRotation ? (
        <div className="fixed inset-0 overflow-hidden bg-[#030b06]">{gameStage}</div>
      ) : (
        gameStage
      )}
      </PieceSkinsProvider>
    </PieceColorsProvider>
  );
}
