import React, { useDeferredValue, useEffect, useRef, useState } from 'react';
import {
  Search,
} from 'lucide-react';
import { ArrowLeft, Check, Crown, Layers, Palette, Save, Shuffle, Sparkles } from 'lucide-react';
import {
  ANIME_DEFAULT_COSMIC_LOADOUT,
  ANIME_GREEN_BACK_RANK,
  ANIME_GREEN_PAWNS,
  ANIME_WHITE_BACK_RANK,
  ANIME_WHITE_PAWNS,
} from '../game/animeRoster';
import {
  ARK_DEFAULT_COSMIC_LOADOUT,
  ARK_GREEN_BACK_RANK,
  ARK_GREEN_PAWNS,
  ARK_WHITE_BACK_RANK,
  ARK_WHITE_PAWNS,
} from '../game/arkRoster';
import {
  CHAOS_DEFAULT_COSMIC_LOADOUT,
  CHAOS_GREEN_BACK_RANK,
  CHAOS_GREEN_PAWNS,
  CHAOS_WHITE_BACK_RANK,
  CHAOS_WHITE_PAWNS,
} from '../game/chaosRoster';
import {
  getAllCharacterIds,
  getCharacter,
  PIECE_ROLE_LABELS,
} from '../game/roster';
import {
  ALL_COSMIC_ENTITIES,
  DEFAULT_COSMIC_LOADOUT,
  MAX_COSMIC_EQUIPPED,
} from '../game/cosmicEntities';
import {
  DEFAULT_PIECE_COLORS,
  PIECE_COLORS,
  PieceColorId,
  PieceColors,
  PieceColorsProvider,
  getPieceColorDef,
} from '../game/pieceColors';
import {
  DEFAULT_PIECE_SKINS,
  PIECE_SKINS,
  PieceSkinId,
  PieceSkins,
  PieceSkinsProvider,
  getPieceSkinDef,
} from '../game/pieceSkins';
import { ChessPieceDisc } from './ChessPieceDisc';
import { HeroEmblem } from './HeroEmblem';
import { CosmicEntityId, GameSection, PieceType, Side } from '../game/chessTypes';
import { getRoleBasedAbility } from '../game/abilities';
import { Language, getLocalizedCosmic, useI18n } from '../game/i18n';

interface BoardEditorModalProps {
  isOpen: boolean;
  section?: GameSection;
  isWide?: boolean;
  isRotated?: boolean;
  language?: Language;
  initialWhiteBack: string[];
  initialWhitePawns: string[];
  initialGreenBack: string[];
  initialGreenPawns: string[];
  initialCosmicLoadout: Record<Side, CosmicEntityId[]>;
  initialPieceColors: PieceColors;
  initialPieceSkins: PieceSkins;
  onSwitchSection?: (section: GameSection) => void;
  onSaveOnly: (
    whiteBack: string[],
    whitePawns: string[],
    greenBack: string[],
    greenPawns: string[],
    cosmicLoadout: Record<Side, CosmicEntityId[]>,
    pieceColors: PieceColors,
    pieceSkins: PieceSkins
  ) => void;
  onSave: (
    whiteBack: string[],
    whitePawns: string[],
    greenBack: string[],
    greenPawns: string[],
    cosmicLoadout: Record<Side, CosmicEntityId[]>,
    pieceColors: PieceColors,
    pieceSkins: PieceSkins
  ) => void;
  onClose: () => void;
}

/**
 * Enables smooth vertical touch-scrolling inside a CSS rotate(90deg) container.
 * In 90° clockwise rotation, physical viewport +X maps to visual UP (so +dx scrolls down).
 */
function useRotatedTouchScroll(
  ref: React.RefObject<HTMLDivElement | null>,
  enabled: boolean,
  active: boolean
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || !active) return;

    let tracking = false;
    let dragged = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      tracking = true;
      dragged = false;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      lastX = startX;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!tracking || e.touches.length !== 1) return;
      const curX = e.touches[0].clientX;
      const curY = e.touches[0].clientY;
      const dx = curX - lastX;
      const totalDx = Math.abs(curX - startX);
      const totalDy = Math.abs(curY - startY);

      if (totalDx > 5 && totalDx >= totalDy) {
        dragged = true;
      }
      if (dragged) {
        el.scrollTop += dx;
        if (e.cancelable) e.preventDefault();
      }
      lastX = curX;
    };

    const onTouchEnd = () => {
      tracking = false;
      dragged = false;
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [ref, enabled, active]);
}

export const BoardEditorModal: React.FC<BoardEditorModalProps> = ({
  isOpen,
  section = 'marvel',
  isWide = false,
  isRotated = false,
  language: propLanguage,
  initialWhiteBack,
  initialWhitePawns,
  initialGreenBack,
  initialGreenPawns,
  initialCosmicLoadout,
  initialPieceColors,
  initialPieceSkins,
  onSwitchSection,
  onSaveOnly,
  onSave,
  onClose,
}) => {
  const i18n = useI18n();
  const currentLang = propLanguage ?? i18n.language;
  const isRtl = currentLang === 'ar';
  const t = (k: string, p?: Record<string, string | number>) => i18n.t(k, p);
  const getChar = (id: string) => i18n.getChar(id);
  const getRole = (r: PieceType) => i18n.getRole(r);
  const getPieceColor = (cId: PieceColorId, defLabel: string) => i18n.getPieceColor(cId, defLabel);
  const getRoleAbility = (cId: string, r: PieceType) => i18n.getRoleAbility(cId, r);

  const [activeSide, setActiveSide] = useState<'white' | 'green'>('white');
  const [whiteBack, setWhiteBack] = useState<string[]>([...initialWhiteBack]);
  const [whitePawns, setWhitePawns] = useState<string[]>([...initialWhitePawns]);
  const [greenBack, setGreenBack] = useState<string[]>([...initialGreenBack]);
  const [greenPawns, setGreenPawns] = useState<string[]>([...initialGreenPawns]);
  const [cosmicLoadout, setCosmicLoadout] = useState<Record<Side, CosmicEntityId[]>>({
    white: [...initialCosmicLoadout.white],
    green: [...initialCosmicLoadout.green],
  });
  const [pieceColors, setPieceColors] = useState<PieceColors>({ ...initialPieceColors });
  const [pieceSkins, setPieceSkins] = useState<PieceSkins>({ ...initialPieceSkins });
  const [justSaved, setJustSaved] = useState<boolean>(false);

  const [editingSlot, setEditingSlot] = useState<{
    side: 'white' | 'green';
    group: 'back' | 'pawns';
    index: number;
  } | null>(null);
  const [pickerSearch, setPickerSearch] = useState<string>('');
  const deferredPickerSearch = useDeferredValue(pickerSearch);
  const [pickerBatchLimit, setPickerBatchLimit] = useState<number>(36);

  const [expandedPowers, setExpandedPowers] = useState<Record<string, boolean>>({});

  const togglePowerDetails = (charId: string) => {
    setExpandedPowers((prev) => ({
      ...prev,
      [charId]: !prev[charId],
    }));
  };

  const mainScrollRef = useRef<HTMLDivElement | null>(null);
  const pickerScrollRef = useRef<HTMLDivElement | null>(null);

  useRotatedTouchScroll(mainScrollRef, isRotated, isOpen && !editingSlot);
  useRotatedTouchScroll(pickerScrollRef, isRotated, isOpen && Boolean(editingSlot));

  useEffect(() => {
    setPickerBatchLimit(36);
  }, [section, editingSlot, deferredPickerSearch]);

  useEffect(() => {
    if (isOpen) {
      setWhiteBack([...initialWhiteBack]);
      setWhitePawns([...initialWhitePawns]);
      setGreenBack([...initialGreenBack]);
      setGreenPawns([...initialGreenPawns]);
      setCosmicLoadout({
        white: [...initialCosmicLoadout.white],
        green: [...initialCosmicLoadout.green],
      });
      setPieceColors({ ...initialPieceColors });
      setPieceSkins({ ...initialPieceSkins });
      setJustSaved(false);
      setEditingSlot(null);
      setPickerSearch('');
      setPickerBatchLimit(36);
      if (mainScrollRef.current) {
        mainScrollRef.current.scrollTop = 0;
      }
    }
  }, [
    isOpen,
    section,
    initialWhiteBack,
    initialWhitePawns,
    initialGreenBack,
    initialGreenPawns,
    initialCosmicLoadout,
    initialPieceColors,
    initialPieceSkins,
  ]);

  if (!isOpen) return null;

  const rawPickerCharacterIds = getAllCharacterIds(section);
  const normalizedPickerSearch = deferredPickerSearch.trim().toLowerCase();
  const pickerCharacterIds = normalizedPickerSearch
    ? rawPickerCharacterIds.filter((charId) => {
        const c = getChar(charId);
        return (
          c.name.toLowerCase().includes(normalizedPickerSearch) ||
          c.shortName.toLowerCase().includes(normalizedPickerSearch) ||
          c.faction.toLowerCase().includes(normalizedPickerSearch) ||
          c.epithet.toLowerCase().includes(normalizedPickerSearch)
        );
      })
    : rawPickerCharacterIds;
  const visiblePickerIds = pickerCharacterIds.slice(0, pickerBatchLimit);
  const roleTypes: PieceType[] = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];

  const handleSelectCharacterForSlot = (charId: string) => {
    if (!editingSlot) return;
    const { side, group, index } = editingSlot;
    if (side === 'white') {
      if (group === 'back') {
        const next = [...whiteBack];
        next[index] = charId;
        setWhiteBack(next);
      } else {
        const next = [...whitePawns];
        next[index] = charId;
        setWhitePawns(next);
      }
    } else {
      if (group === 'back') {
        const next = [...greenBack];
        next[index] = charId;
        setGreenBack(next);
      } else {
        const next = [...greenPawns];
        next[index] = charId;
        setGreenPawns(next);
      }
    }
    setJustSaved(false);
    setEditingSlot(null);
  };

  // Gate character-exclusive Cosmic Entities to teams that actually field them
  const teamHasAny = (
    back: string[],
    pawns: string[],
    requiredIds: readonly string[]
  ) => requiredIds.some((id) => back.includes(id) || pawns.includes(id));

  const isCosmicUnlockedForLists = (
    entityId: CosmicEntityId,
    back: string[],
    pawns: string[]
  ): boolean => {
    if (entityId === 'god-emperor-doom') {
      return teamHasAny(back, pawns, ['dr-doom']);
    }
    if (entityId === 'god-doom-reality-rip') {
      return teamHasAny(back, pawns, ['god-emperor-doom']);
    }
    if (entityId === 'thanos-snap') {
      return teamHasAny(back, pawns, ['thanos']);
    }
    if (entityId === 'infinity-ultron-cosmic') {
      return teamHasAny(back, pawns, ['infinity-ultron']);
    }
    return true;
  };

  const getCosmicLockKey = (entityId: CosmicEntityId): string => {
    if (entityId === 'god-doom-reality-rip') return 'needs_god_emperor_doom';
    if (entityId === 'thanos-snap') return 'needs_thanos';
    if (entityId === 'infinity-ultron-cosmic') return 'needs_infinity_ultron';
    return 'needs_dr_doom';
  };

  const isSideCosmicUnlocked = (side: Side, entityId: CosmicEntityId) =>
    side === 'white'
      ? isCosmicUnlockedForLists(entityId, whiteBack, whitePawns)
      : isCosmicUnlockedForLists(entityId, greenBack, greenPawns);

  const sanitizeLoadout = (
    loadout: Record<Side, CosmicEntityId[]>,
    wBack = whiteBack,
    wPawns = whitePawns,
    gBack = greenBack,
    gPawns = greenPawns
  ): Record<Side, CosmicEntityId[]> => ({
    white: Array.from(new Set(loadout.white))
      .filter((id) => isCosmicUnlockedForLists(id, wBack, wPawns))
      .slice(0, MAX_COSMIC_EQUIPPED),
    green: Array.from(new Set(loadout.green))
      .filter((id) => isCosmicUnlockedForLists(id, gBack, gPawns))
      .slice(0, MAX_COSMIC_EQUIPPED),
  });

  const handlePresetFair = () => {
    setWhiteBack([
      'thor',
      'reed-richards',
      'professor-x',
      'sentry',
      'captain-america',
      'magneto',
      'sue-storm',
      'the-thing',
    ]);
    setWhitePawns([
      'cyclops',
      'sam-wilson',
      'bucky-barnes',
      'ant-man',
      'shang-chi',
      'gambit',
      'yelena',
      'mystique',
    ]);
    setGreenBack([
      'hulk',
      'captain-marvel',
      'dr-strange',
      'scarlet-witch',
      'dr-doom',
      'clea',
      'wong',
      'alioth',
    ]);
    setGreenPawns([
      'sentinel',
      'sentinel',
      'witch-emerald',
      'sylvie',
      'witch-heliodor',
      'witch-amethyst',
      'sentinel',
      'sentinel',
    ]);
    setCosmicLoadout({
      white: [...DEFAULT_COSMIC_LOADOUT.white],
      green: [...DEFAULT_COSMIC_LOADOUT.green],
    });
    setJustSaved(false);
  };

  const handlePresetUnfairDoomTeam = () => {
    setWhiteBack([
      'thanos',
      'ultron',
      'cassandra-nova',
      'hela',
      'dr-doom',
      'scarlet-witch',
      'hulk',
      'alioth',
    ]);
    setWhitePawns([
      'sentinel',
      'sentinel',
      'sentinel',
      'sentinel',
      'witch-emerald',
      'witch-heliodor',
      'witch-amethyst',
      'sylvie',
    ]);
    // Include God Emperor Doom right alongside Galactus, Silver Surfer, and Loki when playing Team Doom
    setCosmicLoadout((prev) => ({
      white: ['galactus', 'shalla-bal', 'loki-god-of-stories', 'god-emperor-doom'],
      green: [...prev.green],
    }));
    setJustSaved(false);
  };

  const handlePresetAvengersAssembled = () => {
    setWhiteBack([
      'ironman',
      'black-panther',
      'the-ancient-one',
      'sentry',
      'captain-america',
      'thor',
      'vision',
      'wolverine',
    ]);
    setWhitePawns([
      'spider-man',
      'quicksilver',
      'black-widow',
      'clint-barton',
      'kate-bishop',
      'america-chavez',
      'storm',
      'jean-grey',
    ]);
    setCosmicLoadout((prev) => ({
      white: ['galactus', 'shalla-bal', 'loki-god-of-stories'],
      green: [...prev.green],
    }));
    setJustSaved(false);
  };

  const handlePresetAnimeStandard = () => {
    setWhiteBack([...ANIME_WHITE_BACK_RANK]);
    setWhitePawns([...ANIME_WHITE_PAWNS]);
    setGreenBack([...ANIME_GREEN_BACK_RANK]);
    setGreenPawns([...ANIME_GREEN_PAWNS]);
    setCosmicLoadout({
      white: [...ANIME_DEFAULT_COSMIC_LOADOUT.white],
      green: [...ANIME_DEFAULT_COSMIC_LOADOUT.green],
    });
    setJustSaved(false);
  };

  const handlePresetAnimeRivals = () => {
    setWhiteBack([...ANIME_GREEN_BACK_RANK]);
    setWhitePawns([...ANIME_GREEN_PAWNS]);
    setGreenBack([...ANIME_WHITE_BACK_RANK]);
    setGreenPawns([...ANIME_WHITE_PAWNS]);
    setCosmicLoadout({
      white: [...ANIME_DEFAULT_COSMIC_LOADOUT.white],
      green: [...ANIME_DEFAULT_COSMIC_LOADOUT.green],
    });
    setJustSaved(false);
  };

  const handlePresetAnimeAllStar = () => {
    setWhiteBack([
      'anime-jotaro',
      'anime-sanji',
      'anime-gojo',
      'anime-yuta',
      'anime-goku',
      'anime-frieren',
      'anime-zoro',
      'anime-saitama',
    ]);
    setWhitePawns([
      'anime-ichigo',
      'anime-gohan',
      'anime-yuji',
      'anime-killua',
      'anime-kurapika',
      'anime-kakashi',
      'anime-gon',
      'anime-luffy',
    ]);
    setCosmicLoadout({
      white: [...ANIME_DEFAULT_COSMIC_LOADOUT.white],
      green: [...ANIME_DEFAULT_COSMIC_LOADOUT.green],
    });
    setJustSaved(false);
  };

  const handlePresetChaosStandard = () => {
    setWhiteBack([...CHAOS_WHITE_BACK_RANK]);
    setWhitePawns([...CHAOS_WHITE_PAWNS]);
    setGreenBack([...CHAOS_GREEN_BACK_RANK]);
    setGreenPawns([...CHAOS_GREEN_PAWNS]);
    setCosmicLoadout({
      white: [...CHAOS_DEFAULT_COSMIC_LOADOUT.white],
      green: [...CHAOS_DEFAULT_COSMIC_LOADOUT.green],
    });
    setJustSaved(false);
  };

  const handlePresetChaosTitans = () => {
    setWhiteBack([...CHAOS_GREEN_BACK_RANK]);
    setWhitePawns([...CHAOS_GREEN_PAWNS]);
    setGreenBack([...CHAOS_WHITE_BACK_RANK]);
    setGreenPawns([...CHAOS_WHITE_PAWNS]);
    setCosmicLoadout({
      white: [...CHAOS_DEFAULT_COSMIC_LOADOUT.white],
      green: [...CHAOS_DEFAULT_COSMIC_LOADOUT.green],
    });
    setJustSaved(false);
  };

  const handlePresetChaosJedi = () => {
    setWhiteBack([
      'chaos-godzilla',
      'chaos-sonic',
      'chaos-obi-wan',
      'chaos-kratos-ragnarok',
      'chaos-yoda',
      'chaos-mace-windu',
      'chaos-shadow',
      'chaos-odin-gow',
    ]);
    setWhitePawns([
      'chaos-anakin',
      'chaos-red-space',
      'chaos-chuck-space',
      'chaos-bomb-space',
      'chaos-rexy',
      'chaos-spinosaurus',
      'chaos-mothra',
      'chaos-kratos-gow3',
    ]);
    setCosmicLoadout({
      white: [...CHAOS_DEFAULT_COSMIC_LOADOUT.white],
      green: [...CHAOS_DEFAULT_COSMIC_LOADOUT.green],
    });
    setJustSaved(false);
  };

  const handlePresetArkStandard = () => {
    setWhiteBack([...ARK_WHITE_BACK_RANK]);
    setWhitePawns([...ARK_WHITE_PAWNS]);
    setGreenBack([...ARK_GREEN_BACK_RANK]);
    setGreenPawns([...ARK_GREEN_PAWNS]);
    setCosmicLoadout({
      white: [...ARK_DEFAULT_COSMIC_LOADOUT.white],
      green: [...ARK_DEFAULT_COSMIC_LOADOUT.green],
    });
    setJustSaved(false);
  };

  const handlePresetArkBosses = () => {
    setWhiteBack([...ARK_GREEN_BACK_RANK]);
    setWhitePawns([...ARK_GREEN_PAWNS]);
    setGreenBack([...ARK_WHITE_BACK_RANK]);
    setGreenPawns([...ARK_WHITE_PAWNS]);
    setCosmicLoadout({
      white: [...ARK_DEFAULT_COSMIC_LOADOUT.white],
      green: [...ARK_DEFAULT_COSMIC_LOADOUT.green],
    });
    setJustSaved(false);
  };

  const handlePresetArkApex = () => {
    setWhiteBack([
      'ark-titanosaur',
      'ark-managarmr',
      'ark-voidwyrm',
      'ark-giganotosaurus',
      'ark-dragon',
      'ark-lightning-wyvern',
      'ark-shadowmane',
      'ark-carcharodontosaurus',
    ]);
    setWhitePawns([
      'ark-rex',
      'ark-spinosaurus',
      'ark-fire-wyvern',
      'ark-ice-wyvern',
      'ark-poison-wyvern',
      'ark-astrocetus',
      'ark-reaper',
      'ark-magmasaur',
    ]);
    setCosmicLoadout({
      white: [...ARK_DEFAULT_COSMIC_LOADOUT.white],
      green: [...ARK_DEFAULT_COSMIC_LOADOUT.green],
    });
    setJustSaved(false);
  };

  const handleRandomizeTeams = () => {
    const pool = [...getAllCharacterIds(section)];
    if (pool.length === 0) return;

    const shuffleIds = (arr: string[]) => {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    // Build a 32-card deck of shuffled characters from the active section so every role gets randomized legends
    let deck = shuffleIds(pool);
    while (deck.length < 32) {
      deck = deck.concat(shuffleIds(pool));
    }

    const nextWBack = deck.slice(0, 8);
    const nextWPawns = deck.slice(8, 16);
    const nextGBack = deck.slice(16, 24);
    const nextGPawns = deck.slice(24, 32);

    setWhiteBack(nextWBack);
    setWhitePawns(nextWPawns);
    setGreenBack(nextGBack);
    setGreenPawns(nextGPawns);
    setCosmicLoadout((prev) =>
      sanitizeLoadout(prev, nextWBack, nextWPawns, nextGBack, nextGPawns)
    );
    setEditingSlot(null);
    setJustSaved(false);
  };

  const handleToggleCosmicEntity = (side: Side, entityId: CosmicEntityId) => {
    if (!isSideCosmicUnlocked(side, entityId)) return;
    setCosmicLoadout((prev) => {
      const list = prev[side];
      if (list.includes(entityId)) {
        return {
          ...prev,
          [side]: list.filter((id) => id !== entityId),
        };
      }
      if (list.length >= MAX_COSMIC_EQUIPPED) {
        return prev;
      }
      return {
        ...prev,
        [side]: [...list, entityId],
      };
    });
    setJustSaved(false);
  };

  const allCosmicIds = ALL_COSMIC_ENTITIES.map((e) => e.id);
  const allowedCosmicForSide = (side: Side) =>
    allCosmicIds
      .filter((id) => isSideCosmicUnlocked(side, id))
      .slice(0, MAX_COSMIC_EQUIPPED);
  const sameIdSet = (a: CosmicEntityId[], b: CosmicEntityId[]) =>
    a.length === b.length && a.every((id) => b.includes(id));

  const isPlayerOnlyCosmic =
    cosmicLoadout.white.length > 0 && cosmicLoadout.green.length === 0;
  const isAllForBothCosmic =
    sameIdSet(cosmicLoadout.white, allowedCosmicForSide('white')) &&
    sameIdSet(cosmicLoadout.green, allowedCosmicForSide('green'));
  const isBothShareCosmic =
    !isAllForBothCosmic &&
    cosmicLoadout.white.length > 0 &&
    sameIdSet(
      cosmicLoadout.white.filter((id) => isSideCosmicUnlocked('green', id)),
      cosmicLoadout.green.filter((id) => isSideCosmicUnlocked('white', id))
    );

  const handleCosmicPlayerOnly = () => {
    setCosmicLoadout((prev) =>
      sanitizeLoadout({
        white: prev.white.length > 0 ? [...prev.white] : [...DEFAULT_COSMIC_LOADOUT.white],
        green: [],
      })
    );
    setJustSaved(false);
  };

  const handleGiveAllCosmicToBoth = () => {
    setCosmicLoadout(
      sanitizeLoadout({
        white: [...allCosmicIds],
        green: [...allCosmicIds],
      })
    );
    setJustSaved(false);
  };

  const handleCopyCosmicToOpponent = () => {
    setCosmicLoadout((prev) => {
      const shared = prev.white.length > 0 ? [...prev.white] : [...DEFAULT_COSMIC_LOADOUT.white];
      return sanitizeLoadout({
        white: shared,
        green: [...shared],
      });
    });
    setJustSaved(false);
  };

  const handleSelectPieceColor = (side: Side, colorId: PieceColorId) => {
    setPieceColors((prev) => ({ ...prev, [side]: colorId }));
    setJustSaved(false);
  };

  const handleSelectPieceSkin = (side: Side, skinId: PieceSkinId) => {
    setPieceSkins((prev) => ({ ...prev, [side]: skinId }));
    setJustSaved(false);
  };

  const handleApplySkinToBoth = () => {
    const activeSkin = pieceSkins[activeSide];
    setPieceSkins({ white: activeSkin, green: activeSkin });
    setJustSaved(false);
  };

  const isClassicColors =
    pieceColors.white === DEFAULT_PIECE_COLORS.white &&
    pieceColors.green === DEFAULT_PIECE_COLORS.green;

  const isDefaultSkins =
    pieceSkins.white === DEFAULT_PIECE_SKINS.white &&
    pieceSkins.green === DEFAULT_PIECE_SKINS.green;

  const isMatchingSkins = pieceSkins.white === pieceSkins.green;

  const whiteColorDef = getPieceColorDef(pieceColors.white);
  const greenColorDef = getPieceColorDef(pieceColors.green);
  const activeColorDef = activeSide === 'white' ? whiteColorDef : greenColorDef;
  const activeSkinDef = getPieceSkinDef(pieceSkins[activeSide]);
  const previewKingId = (activeSide === 'white' ? whiteBack : greenBack)[4] ?? whiteBack[0];

  return (
    <PieceColorsProvider value={pieceColors}>
      <PieceSkinsProvider value={pieceSkins}>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 backdrop-blur-md p-2 overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-label={t('board_editor')}
        dir={isRtl ? 'rtl' : 'ltr'}
      >
      <div className="relative w-full max-w-4xl h-[94%] rounded-2xl bg-[#06140c] border border-[#22c55e]/40 shadow-2xl flex flex-col overflow-hidden text-[#e9f5ee]">
        {/* Pinned Header (Back + Save + Apply & Start) */}
        <div className="shrink-0 z-20 flex items-center justify-between gap-2 px-3 py-2 border-b border-[#1b3d29] bg-[#041008]/95">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onClose}
              aria-label={t('back')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#22c55e]/45 bg-[#0b2316] hover:bg-[#143925] text-[#e9f5ee] text-xs font-semibold cursor-pointer transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t('back')}</span>
            </button>
            <Sparkles className="w-4 h-4 text-[#facc15] shrink-0 hidden sm:block" />
            <h2 className="font-[var(--font-display)] text-sm sm:text-lg font-bold text-[#eef2f5] truncate">
              {section === 'anime'
                ? `${t('app_title_anime')} · ${t('board_editor')}`
                : section === 'chaos'
                ? `${t('app_title_chaos')} · ${t('board_editor')}`
                : section === 'ark'
                ? `${t('app_title_ark')} · ${t('board_editor')}`
                : t('board_editor')}
            </h2>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                onSaveOnly(
                  whiteBack,
                  whitePawns,
                  greenBack,
                  greenPawns,
                  sanitizeLoadout(cosmicLoadout),
                  pieceColors,
                  pieceSkins
                );
                setJustSaved(true);
              }}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                justSaved
                  ? 'bg-[#14532d] border-[#4ade80] text-[#dcfce7]'
                  : 'bg-[#0b2316] hover:bg-[#143925] border-[#4ade80]/55 text-[#e9f5ee]'
              }`}
            >
              {justSaved ? <Check className="w-3.5 h-3.5 text-[#4ade80]" /> : <Save className="w-3.5 h-3.5" />}
              <span>{justSaved ? t('saved') : t('save')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onSave(
                  whiteBack,
                  whitePawns,
                  greenBack,
                  greenPawns,
                  sanitizeLoadout(cosmicLoadout),
                  pieceColors,
                  pieceSkins
                );
                onClose();
              }}
              className="px-3.5 py-1.5 rounded-lg bg-[#22c55e] hover:bg-[#16a34a] text-[#052e16] text-xs font-bold shadow cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              {t('apply_and_start')}
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div
          ref={mainScrollRef}
          className={`flex-1 min-h-0 overflow-y-scroll overscroll-contain ${
            isWide ? 'p-2.5 space-y-2.5' : 'p-3.5 space-y-4'
          }`}
        >
          {/* Game Section Switcher */}
          {onSwitchSection && (
            <div className="space-y-2 rounded-xl bg-[#040c07] border border-[#22c55e]/35 p-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Layers className="w-3.5 h-3.5 text-[#facc15] shrink-0" />
                  <span className="text-[11px] font-bold text-[#eef2f5] leading-tight">
                    {t('game_section')}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400">
                  {t('section_desc')}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {(
                  [
                    {
                      id: 'marvel',
                      label: t('section_editor_marvel'),
                      activeCls: 'bg-[#14532d] border-[#4ade80] text-[#dcfce7] ring-1 ring-[#4ade80]/60',
                      dotCls: 'bg-[#4ade80]',
                    },
                    {
                      id: 'anime',
                      label: t('section_editor_anime'),
                      activeCls: 'bg-[#3b0764] border-[#c084fc] text-[#f3e8ff] ring-1 ring-[#c084fc]/60',
                      dotCls: 'bg-[#c084fc]',
                    },
                    {
                      id: 'chaos',
                      label: t('section_editor_chaos'),
                      activeCls: 'bg-[#4c0519] border-[#fb7185] text-[#ffe4e6] ring-1 ring-[#fb7185]/60',
                      dotCls: 'bg-[#fb7185]',
                    },
                    {
                      id: 'ark',
                      label: t('section_editor_ark'),
                      activeCls: 'bg-[#451a03] border-[#f59e0b] text-[#fef3c7] ring-1 ring-[#fbbf24]/60',
                      dotCls: 'bg-[#fbbf24]',
                    },
                  ] as const
                ).map((sec) => {
                  const isSelected = section === sec.id;
                  return (
                    <button
                      key={`editor-section-${sec.id}`}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onSwitchSection(sec.id)}
                      className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? `${sec.activeCls} shadow-md`
                          : 'bg-[#08150d] hover:bg-[#10291b] border-[#1b3a27] text-slate-300'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full shrink-0 ${sec.dotCls}`} />
                      <span className="truncate">{sec.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-[#081c10] border border-[#1b3d29]">
            <span className="text-[11px] font-semibold text-[#86efac] mr-0.5">{t('presets')}</span>
            {section === 'anime' ? (
              <>
                <button
                  type="button"
                  onClick={handlePresetAnimeStandard}
                  className="px-2 py-1 rounded-lg bg-[#112e1e] hover:bg-[#1a442d] border border-[#23583a] text-[11px] font-medium text-white cursor-pointer transition-colors"
                >
                  {t('preset_anime_standard')}
                </button>
                <button
                  type="button"
                  onClick={handlePresetAnimeRivals}
                  className="px-2 py-1 rounded-lg bg-[#2a1719] hover:bg-[#3d2024] border border-[#7f1d1d] text-[11px] font-medium text-[#fca5a5] cursor-pointer transition-colors"
                >
                  {t('preset_anime_rivals')}
                </button>
                <button
                  type="button"
                  onClick={handlePresetAnimeAllStar}
                  className="px-2 py-1 rounded-lg bg-[#0c2340] hover:bg-[#173863] border border-[#1e40af] text-[11px] font-medium text-[#bae6fd] cursor-pointer transition-colors"
                >
                  {t('preset_anime_all_star')}
                </button>
              </>
            ) : section === 'chaos' ? (
              <>
                <button
                  type="button"
                  onClick={handlePresetChaosStandard}
                  className="px-2 py-1 rounded-lg bg-[#112e1e] hover:bg-[#1a442d] border border-[#23583a] text-[11px] font-medium text-white cursor-pointer transition-colors"
                >
                  {t('preset_chaos_standard')}
                </button>
                <button
                  type="button"
                  onClick={handlePresetChaosTitans}
                  className="px-2 py-1 rounded-lg bg-[#2a1719] hover:bg-[#3d2024] border border-[#7f1d1d] text-[11px] font-medium text-[#fca5a5] cursor-pointer transition-colors"
                >
                  {t('preset_chaos_titans')}
                </button>
                <button
                  type="button"
                  onClick={handlePresetChaosJedi}
                  className="px-2 py-1 rounded-lg bg-[#0c2340] hover:bg-[#173863] border border-[#1e40af] text-[11px] font-medium text-[#bae6fd] cursor-pointer transition-colors"
                >
                  {t('preset_chaos_jedi')}
                </button>
              </>
            ) : section === 'ark' ? (
              <>
                <button
                  type="button"
                  onClick={handlePresetArkStandard}
                  className="px-2 py-1 rounded-lg bg-[#112e1e] hover:bg-[#1a442d] border border-[#23583a] text-[11px] font-medium text-white cursor-pointer transition-colors"
                >
                  {t('preset_ark_standard')}
                </button>
                <button
                  type="button"
                  onClick={handlePresetArkBosses}
                  className="px-2 py-1 rounded-lg bg-[#2a1719] hover:bg-[#3d2024] border border-[#7f1d1d] text-[11px] font-medium text-[#fca5a5] cursor-pointer transition-colors"
                >
                  {t('preset_ark_bosses')}
                </button>
                <button
                  type="button"
                  onClick={handlePresetArkApex}
                  className="px-2 py-1 rounded-lg bg-[#2b2009] hover:bg-[#44330f] border border-[#b45309] text-[11px] font-medium text-[#fde68a] cursor-pointer transition-colors"
                >
                  {t('preset_ark_apex')}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handlePresetFair}
                  className="px-2 py-1 rounded-lg bg-[#112e1e] hover:bg-[#1a442d] border border-[#23583a] text-[11px] font-medium text-white cursor-pointer transition-colors"
                >
                  {t('preset_fair')}
                </button>
                <button
                  type="button"
                  onClick={handlePresetUnfairDoomTeam}
                  className="px-2 py-1 rounded-lg bg-[#2a1719] hover:bg-[#3d2024] border border-[#7f1d1d] text-[11px] font-medium text-[#fca5a5] cursor-pointer transition-colors"
                >
                  {t('preset_team_doom')}
                </button>
                <button
                  type="button"
                  onClick={handlePresetAvengersAssembled}
                  className="px-2 py-1 rounded-lg bg-[#0c2340] hover:bg-[#173863] border border-[#1e40af] text-[11px] font-medium text-[#bae6fd] cursor-pointer transition-colors"
                >
                  {t('preset_all_star_avengers')}
                </button>
              </>
            )}
            <button
              type="button"
              onClick={handleRandomizeTeams}
              className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#581c87] to-[#7e22ce] hover:from-[#6b21a8] hover:to-[#9333ea] border border-[#c084fc]/60 text-[11px] font-bold text-[#faf5ff] shadow cursor-pointer transition-all active:scale-95"
            >
              <Shuffle className="w-3 h-3" />
              <span>{t('random_btn')}</span>
            </button>
          </div>

          {/* Side Selector Tabs */}
          <div className="flex rounded-xl bg-[#040c07] p-1 border border-[#193d28]">
            <button
              type="button"
              onClick={() => setActiveSide('white')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                activeSide === 'white'
                  ? 'bg-[#22c55e] text-[#052e16]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-full border ${whiteColorDef.swatchClass}`} />
              <span>{getPieceColor(pieceColors.white, whiteColorDef.label)} ({t('player')})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSide('green')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                activeSide === 'green'
                  ? 'bg-[#1f6b43] text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-full border ${greenColorDef.swatchClass}`} />
              <span>{getPieceColor(pieceColors.green, greenColorDef.label)} ({t('opponent')})</span>
            </button>
          </div>

          {/* Piece Skins Selector (6 Sculpted Collector Frames with Live Preview) */}
          <div className="space-y-2 rounded-xl bg-[#040c07] border border-[#1b3d29] p-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <Crown className="w-3.5 h-3.5 text-[#facc15] shrink-0" />
                <div className="text-[11px] font-bold text-[#eef2f5] leading-tight truncate">
                  {t('piece_skin')} · {activeSide === 'white' ? t('player') : t('opponent')}:{' '}
                  <span className="text-[#fde047]">{t(activeSkinDef.i18nKey)}</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleApplySkinToBoth}
                  className={`px-2 py-1 rounded-lg border text-[10px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                    isMatchingSkins
                      ? 'bg-[#1f422d] border-[#86efac] text-[#dcfce7]'
                      : 'bg-[#0b2316] hover:bg-[#143925] border-[#23583a] text-[#bbf7d0]'
                  }`}
                >
                  {t('apply_both_sides')}
                </button>
                <button
                  type="button"
                  onClick={() => setPieceSkins({ ...DEFAULT_PIECE_SKINS })}
                  className={`px-2 py-1 rounded-lg border text-[10px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                    isDefaultSkins
                      ? 'bg-[#145331] border-[#4ade80] text-[#dcfce7]'
                      : 'bg-[#0b2316] hover:bg-[#143925] border-[#23583a] text-[#bbf7d0]'
                  }`}
                >
                  {t('default_skin_reset')}
                </button>
              </div>
            </div>
            <div className={`grid gap-1.5 ${isWide ? 'grid-cols-3 sm:grid-cols-6' : 'grid-cols-2 sm:grid-cols-3'}`}>
              {PIECE_SKINS.map((skin) => {
                const isSelected = pieceSkins[activeSide] === skin.id;
                const skinLabel = t(skin.i18nKey);
                return (
                  <button
                    key={`skin-${activeSide}-${skin.id}`}
                    type="button"
                    onClick={() => handleSelectPieceSkin(activeSide, skin.id)}
                    aria-pressed={isSelected}
                    title={`${skinLabel}: ${skin.desc}`}
                    className={`flex items-center gap-2 px-2 py-1.5 rounded-lg border text-left transition-all cursor-pointer min-w-0 ${
                      isSelected
                        ? 'bg-[#143b25] border-[#fde047] ring-1 ring-[#fde047]/65 text-white shadow-md'
                        : 'bg-[#08150d] hover:bg-[#10291b] border-[#1b3a27] text-slate-300'
                    }`}
                  >
                    <div className="shrink-0 flex items-center justify-center">
                      <ChessPieceDisc
                        characterId={previewKingId}
                        side={activeSide}
                        type="k"
                        size="sm"
                        skinOverride={skin.id}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-bold truncate leading-tight">
                        {skinLabel}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Piece Colors Selector (19 Colors + Classic Reset) */}
          <div className="space-y-2 rounded-xl bg-[#040c07] border border-[#1b3d29] p-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <Palette className="w-3.5 h-3.5 text-[#86efac] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#eef2f5] leading-tight">
                    {t('piece_color')} · {activeSide === 'white' ? t('player') : t('opponent')}:{' '}
                    <span className="text-[#86efac]">{getPieceColor(activeColorDef.id, activeColorDef.label)}</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPieceColors({ ...DEFAULT_PIECE_COLORS })}
                className={`px-2 py-1 rounded-lg border text-[10px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  isClassicColors
                    ? 'bg-[#145331] border-[#4ade80] text-[#dcfce7]'
                    : 'bg-[#0b2316] hover:bg-[#143925] border-[#23583a] text-[#bbf7d0]'
                }`}
              >
                {t('classic_white_emerald')}
              </button>
            </div>
            <div
              className={`grid gap-1.5 ${
                isWide ? 'grid-cols-5 sm:grid-cols-10' : 'grid-cols-4 sm:grid-cols-6'
              }`}
            >
              {PIECE_COLORS.map((color) => {
                const isSelected = pieceColors[activeSide] === color.id;
                const localizedColorLabel = getPieceColor(color.id, color.label);
                return (
                  <button
                    key={`color-${activeSide}-${color.id}`}
                    type="button"
                    onClick={() => handleSelectPieceColor(activeSide, color.id)}
                    aria-pressed={isSelected}
                    title={`${localizedColorLabel} (${activeSide === 'white' ? t('player') : t('opponent')})`}
                    className={`flex items-center gap-1.5 px-1.5 py-1 rounded-lg border text-left transition-all cursor-pointer min-w-0 ${
                      isSelected
                        ? 'bg-[#133824] border-[#fde047] ring-1 ring-[#fde047]/60 text-white'
                        : 'bg-[#08150d] hover:bg-[#10291b] border-[#1b3a27] text-slate-300'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${color.swatchClass}`}
                    >
                      {isSelected && (
                        <Check
                          className={`w-2.5 h-2.5 stroke-[3] ${
                            color.isLight ? 'text-[#052e16]' : 'text-white'
                          }`}
                        />
                      )}
                    </span>
                    <span className="text-[10px] font-medium truncate leading-tight">
                      {localizedColorLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Roster Grid Editor */}
          <div className="space-y-3 rounded-xl bg-[#040c07] border border-[#1b3d29] p-2.5">
            {/* Back Rank */}
            <div>
              <div className="text-[11px] text-slate-400 mb-1.5 font-medium">
                {getPieceColor(activeColorDef.id, activeColorDef.label)} {t('back_rank')} ({t('tap_to_swap')})
              </div>
              <div className={`grid gap-1.5 ${isWide ? 'grid-cols-8' : 'grid-cols-4 sm:grid-cols-8'}`}>
                {(activeSide === 'white' ? whiteBack : greenBack).map((charId, idx) => {
                  const char = getChar(charId);
                  const role = roleTypes[idx];
                  return (
                    <button
                      key={`back-${activeSide}-${idx}`}
                      type="button"
                      onClick={() =>
                        setEditingSlot({ side: activeSide, group: 'back', index: idx })
                      }
                      className="flex flex-col items-center p-1.5 rounded-lg bg-[#0b1f14] hover:bg-[#153825] border border-[#1e442d] hover:border-[#4ade80] transition-all cursor-pointer text-center min-w-0"
                    >
                      <span className="text-[9px] font-mono text-[#86efac] leading-tight">
                        {getRole(role)}
                      </span>
                      <div className="my-1 flex items-center justify-center">
                        <ChessPieceDisc
                          characterId={charId}
                          side={activeSide}
                          type={role}
                          size={isWide ? 'sm' : 'lg'}
                        />
                      </div>
                      <span className="text-[10px] font-semibold text-[#eef2f5] truncate w-full leading-tight">
                        {char.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pawns */}
            <div className="pt-2 border-t border-[#132c1e]">
              <div className="text-[11px] text-slate-400 mb-1.5 font-medium">
                {getPieceColor(activeColorDef.id, activeColorDef.label)} {t('pawns')} ({t('tap_to_swap')})
              </div>
              <div className={`grid gap-1.5 ${isWide ? 'grid-cols-8' : 'grid-cols-4 sm:grid-cols-8'}`}>
                {(activeSide === 'white' ? whitePawns : greenPawns).map((charId, idx) => {
                  const char = getChar(charId);
                  return (
                    <button
                      key={`pawn-${activeSide}-${idx}`}
                      type="button"
                      onClick={() =>
                        setEditingSlot({ side: activeSide, group: 'pawns', index: idx })
                      }
                      className="flex flex-col items-center p-1.5 rounded-lg bg-[#0b1f14] hover:bg-[#153825] border border-[#1e442d] hover:border-[#4ade80] transition-all cursor-pointer text-center min-w-0"
                    >
                      <span className="text-[9px] font-mono text-slate-400 leading-tight">
                        {t('slot')} {idx + 1}
                      </span>
                      <div className="my-1 flex items-center justify-center">
                        <ChessPieceDisc
                          characterId={charId}
                          side={activeSide}
                          type="p"
                          size={isWide ? 'sm' : 'lg'}
                        />
                      </div>
                      <span className="text-[10px] font-semibold text-[#eef2f5] truncate w-full leading-tight">
                        {char.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Cosmic Entities Editor */}
          {section === 'marvel' && (() => {
            const activeCosmicCount = cosmicLoadout[activeSide].length;
            return (
            <div className="space-y-2 rounded-xl bg-[#040c07] border border-[#6b21a8]/55 p-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-[#e9d5ff]">
                  {t('cosmic_entities')} · {getPieceColor(activeColorDef.id, activeColorDef.label)} ({activeSide === 'white' ? t('player') : t('opponent')}) ·{' '}
                  <span className={activeCosmicCount >= MAX_COSMIC_EQUIPPED ? 'text-[#facc15]' : 'text-[#86efac]'}>
                    {activeCosmicCount}/{MAX_COSMIC_EQUIPPED}
                  </span>
                </div>
                <div className="text-[10px] text-slate-400">
                  {t('cosmic_entities_desc')}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCosmicPlayerOnly}
                  className={`px-2 py-1 rounded-lg border text-[10px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                    isPlayerOnlyCosmic
                      ? 'bg-[#22c55e] border-[#4ade80] text-[#052e16]'
                      : 'bg-[#0b2316] hover:bg-[#143925] border-[#1f4931] text-[#bbf7d0]'
                  }`}
                >
                  {t('player_only')}
                </button>
                <button
                  type="button"
                  onClick={handleCopyCosmicToOpponent}
                  className={`px-2 py-1 rounded-lg border text-[10px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                    isBothShareCosmic
                      ? 'bg-[#9333ea] border-[#c084fc] text-white'
                      : 'bg-[#1a1030] hover:bg-[#2a184d] border-[#9333ea]/60 text-[#e9d5ff]'
                  }`}
                >
                  {t('both_share')}
                </button>
                <button
                  type="button"
                  onClick={handleGiveAllCosmicToBoth}
                  className={`px-2 py-1 rounded-lg border text-[10px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                    isAllForBothCosmic
                      ? 'bg-[#38bdf8] border-[#7dd3fc] text-[#082f49]'
                      : 'bg-[#0c2340] hover:bg-[#163861] border-[#38bdf8]/55 text-[#bae6fd]'
                  }`}
                >
                  {t('all_for_both')}
                </button>
              </div>
            </div>

            <div className={`grid gap-1.5 ${isWide ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-3'}`}>
              {ALL_COSMIC_ENTITIES.map((entity) => {
                const isGodDoom = entity.id === 'god-emperor-doom';
                const isRealityRip = entity.id === 'god-doom-reality-rip';
                const isThanosSnap = entity.id === 'thanos-snap';
                const isUltronCosmic = entity.id === 'infinity-ultron-cosmic';
                const locked = !isSideCosmicUnlocked(activeSide, entity.id);
                const lockKey = getCosmicLockKey(entity.id);
                const equipped = !locked && cosmicLoadout[activeSide].includes(entity.id);
                const atCap = !locked && !equipped && activeCosmicCount >= MAX_COSMIC_EQUIPPED;
                const cosmicLocalized = getLocalizedCosmic(entity.id, entity, currentLang);
                return (
                  <button
                    key={`cosmic-edit-${activeSide}-${entity.id}`}
                    type="button"
                    disabled={locked || atCap}
                    title={
                      locked
                        ? t(lockKey)
                        : atCap
                        ? t('max_cosmic_cap')
                        : `${cosmicLocalized.name}: ${cosmicLocalized.summary}`
                    }
                    onClick={() => handleToggleCosmicEntity(activeSide, entity.id)}
                    className={`flex items-center gap-2 p-1.5 rounded-lg border text-left transition-all min-w-0 ${
                      locked || atCap
                        ? 'bg-[#070f0b] border-[#1a2e22] text-slate-500 opacity-50 cursor-not-allowed'
                        : equipped
                        ? isGodDoom
                          ? 'bg-[#1f2937] border-white shadow-[0_0_10px_rgba(255,255,255,0.3)] text-white cursor-pointer'
                          : isRealityRip
                          ? 'bg-[#0c2620] border-[#6ee7b7] shadow-[0_0_10px_rgba(52,211,153,0.35)] text-[#ecfdf5] cursor-pointer'
                          : isThanosSnap
                          ? 'bg-[#2a173b] border-[#facc15] shadow-[0_0_10px_rgba(250,204,21,0.3)] text-[#fef08a] cursor-pointer'
                          : isUltronCosmic
                          ? 'bg-[#2e1018] border-[#f87171] shadow-[0_0_10px_rgba(239,68,68,0.35)] text-[#fee2e2] cursor-pointer'
                          : 'bg-[#1f1238] border-[#c084fc] shadow-[0_0_10px_rgba(168,85,247,0.3)] text-[#f5f3ff] cursor-pointer'
                        : 'bg-[#08130e] border-[#1b3626] text-slate-400 opacity-65 hover:opacity-100 cursor-pointer'
                    }`}
                  >
                    <div className="w-7 h-7 rounded-full shrink-0">
                      <HeroEmblem characterId={entity.id} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-bold truncate leading-tight">
                        {cosmicLocalized.name}
                      </div>
                      <div
                        className={`text-[9px] font-semibold leading-tight truncate ${
                          locked
                            ? 'text-amber-400/80'
                            : atCap
                            ? 'text-slate-500'
                            : equipped
                            ? isGodDoom
                              ? 'text-white'
                              : isRealityRip
                              ? 'text-[#6ee7b7]'
                              : isThanosSnap
                              ? 'text-[#fde047]'
                              : isUltronCosmic
                              ? 'text-[#fca5a5]'
                              : 'text-[#d8b4fe]'
                            : 'text-slate-500'
                        }`}
                      >
                        {locked
                          ? t(lockKey)
                          : atCap
                          ? t('max_cosmic_cap')
                          : equipped
                          ? t('equipped')
                          : t('off')}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
            );
          })()}
        </div>

        {/* Character Selector Sub-Modal (ONE Back button) */}
        {editingSlot && (
          <div className="fixed inset-0 z-[60] bg-black/82 backdrop-blur-sm flex items-center justify-center p-2 overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
            <div className="w-full max-w-3xl h-[92%] rounded-2xl bg-[#07190f] border border-[#22c55e]/50 flex flex-col overflow-hidden">
              <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-[#1b3d29] bg-[#041008]/95">
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => setEditingSlot(null)}
                    aria-label={t('back')}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#22c55e]/45 bg-[#0b2316] hover:bg-[#143925] text-[#e9f5ee] text-xs font-semibold cursor-pointer shrink-0"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{t('back')}</span>
                  </button>
                  <div className="min-w-0">
                    <h3 className="font-[var(--font-display)] text-sm font-bold text-[#eef2f5] truncate">
                      {editingSlot.side === 'white'
                        ? `${getPieceColor(pieceColors.white, whiteColorDef.label)} (${t('player')})`
                        : `${getPieceColor(pieceColors.green, greenColorDef.label)} (${t('opponent')})`}{' '}
                      · {editingSlot.group === 'back' ? t('back_rank') : t('pawns')} #{editingSlot.index + 1}
                    </h3>
                    <p className="text-[10px] text-slate-400 truncate">
                      {t('tap_character_to_assign')}
                    </p>
                  </div>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={pickerSearch}
                    onChange={(e) => setPickerSearch(e.target.value)}
                    placeholder={t('search_creatures_placeholder')}
                    className="w-full pl-8 pr-2.5 py-1.5 rounded-lg bg-[#0b2115] border border-[#1e4630] focus:border-[#4ade80] text-xs text-[#eef2f5] placeholder-slate-400 outline-none"
                  />
                </div>
              </div>

              <div
                ref={pickerScrollRef}
                className="flex-1 min-h-0 overflow-y-scroll overscroll-contain p-2.5"
              >
                <div className={`grid gap-2 ${isWide ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
                  {visiblePickerIds.map((charId) => {
                    const char = getChar(charId);
                    const slotRole = editingSlot.group === 'back' ? roleTypes[editingSlot.index] : 'p';
                    const currentAb = getRoleAbility(charId, slotRole);
                    const allRoleKeys: PieceType[] = ['k', 'q', 'r', 'b', 'n', 'p'];
                    const isExpanded = Boolean(expandedPowers[charId]);

                    return (
                      <div
                        key={`select-${charId}`}
                        className="flex flex-col gap-2 p-2.5 rounded-xl bg-[#0b2115] border border-[#1e4630] hover:border-[#4ade80] transition-all text-left min-w-0"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0 flex-1">
                            <ChessPieceDisc
                              characterId={charId}
                              side={editingSlot.side}
                              type={slotRole}
                              size="sm"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-xs font-bold text-[#eef2f5] truncate">
                                  {char.name}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => togglePowerDetails(charId)}
                                  aria-expanded={isExpanded}
                                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors border cursor-pointer inline-flex items-center gap-1 ${
                                    isExpanded
                                      ? 'bg-[#15803d] border-[#4ade80] text-white shadow-sm'
                                      : 'bg-[#102b1c] hover:bg-[#1a422a] border-[#22c55e]/50 text-[#86efac]'
                                  }`}
                                >
                                  <Sparkles className="w-2.5 h-2.5 text-[#facc15]" />
                                  <span>{isExpanded ? t('hide_details') : t('power_details')}</span>
                                </button>
                              </div>
                              <div className="text-[10px] text-slate-400 truncate mt-0.5">
                                {char.faction} · {t('slot')}: <span className="text-[#86efac] font-semibold">{getRole(slotRole)}</span>
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSelectCharacterForSlot(charId)}
                            className="px-3.5 py-1.5 rounded-lg bg-[#22c55e] hover:bg-[#16a34a] text-[#052e16] text-xs font-bold shadow-md transition-transform active:scale-95 shrink-0 cursor-pointer"
                          >
                            {t('select')}
                          </button>
                        </div>

                        {/* Collapsible Abilities Explanation - Only shows when Power Details is clicked */}
                        {isExpanded && (
                          <div className="space-y-2 pt-2 border-t border-[#163624]">
                            {/* Highlighted Current Slot Role Ability */}
                            <div className="p-2.5 rounded-lg bg-[#143924] border border-[#22c55e]/70 shadow-sm">
                              <div className="text-[11px] leading-relaxed">
                                <span className="font-bold text-[#86efac]">
                                  {t('if_select_role', { name: char.shortName, role: getRole(slotRole) })}
                                </span>{' '}
                                <span className="font-bold text-white underline decoration-[#facc15] decoration-2">
                                  ({currentAb.name})
                                </span>{' '}
                                <span className="text-[#e2e8f0]">{t('which_can')} {currentAb.shortDesc}</span>
                              </div>
                            </div>

                            {/* All 6 Role Explanations */}
                            <div className="space-y-1.5 bg-[#06120b] p-2.5 rounded-lg border border-[#163624] text-[10px] leading-snug">
                              <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                                {t('all_role_abilities_for', { name: char.shortName })}
                              </div>
                              {allRoleKeys.map((rKey) => {
                                const rAb = getRoleAbility(charId, rKey);
                                const isCurrent = rKey === slotRole;
                                return (
                                  <div
                                    key={`${charId}-role-${rKey}`}
                                    className={`p-1.5 rounded transition-colors ${
                                      isCurrent
                                        ? 'bg-[#153a25] text-white font-medium border-l-2 border-[#facc15]'
                                        : 'text-slate-300'
                                    }`}
                                  >
                                    <span className={isCurrent ? 'text-[#facc15] font-bold' : 'text-slate-400 font-semibold'}>
                                      {t('if_select_role', { name: char.shortName, role: getRole(rKey) })}
                                    </span>{' '}
                                    <span className="text-white font-bold">({rAb.name})</span>{' '}
                                    <span className="text-slate-300">{t('which_can')} {rAb.shortDesc}</span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                {pickerCharacterIds.length > visiblePickerIds.length && (
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-3 pb-1">
                    <button
                      type="button"
                      onClick={() => setPickerBatchLimit((n) => n + 48)}
                      className="px-4 py-1.5 rounded-lg border border-[#22c55e]/55 bg-[#0b2316] hover:bg-[#143925] text-xs font-semibold text-[#bbf7d0] cursor-pointer"
                    >
                      {isRtl ? `عرض المزيد (${visiblePickerIds.length}/${pickerCharacterIds.length})` : `Show More (${visiblePickerIds.length}/${pickerCharacterIds.length})`}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickerBatchLimit(pickerCharacterIds.length)}
                      className="px-4 py-1.5 rounded-lg border border-[#1e4630] bg-[#07150d] hover:bg-[#102b1c] text-xs font-medium text-slate-300 cursor-pointer"
                    >
                      {isRtl ? `عرض الكل (${pickerCharacterIds.length})` : `Show All (${pickerCharacterIds.length})`}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
      </PieceSkinsProvider>
    </PieceColorsProvider>
  );
};
