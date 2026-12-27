import React, { useDeferredValue, useEffect, useState } from 'react';
import { ArrowLeft, ArrowLeftRight, Check, Search, Sparkles } from 'lucide-react';
import { GameSection, PieceType } from '../game/chessTypes';
import { ALL_COSMIC_ENTITIES, COSMIC_KILL_COST } from '../game/cosmicEntities';
import {
  getGreenUniqueIds,
  getWhiteHeroIds,
} from '../game/roster';
import { ChessPieceDisc } from './ChessPieceDisc';
import { ChessRoleGlyph, HeroEmblem } from './HeroEmblem';
import { Language, getLocalizedCosmic, useI18n } from '../game/i18n';
import doomsdayHeroImg from '../assets/images/doomsday_board_hero_1798128474145.jpg';

type GuideTab = 'all' | 'rules' | 'characters' | 'cosmic';

interface GuideViewProps {
  section?: GameSection;
  language?: Language;
  whiteBackRank: string[];
  whitePawns: string[];
  canSwap: boolean;
  returnLabel: string;
  onSwapHero: (reserveId: string, boardCharId: string) => void;
  onReturn: () => void;
}

const ROLE_GUIDE: { type: PieceType; title: string; white: string; green: string; rule: string }[] = [
  {
    type: 'k',
    title: 'King',
    white: 'Captain America',
    green: 'Doctor Doom',
    rule: 'Moves 1 square in any direction. Can castle once with an unmoved Rook when neither is in check or passes through attack.',
  },
  {
    type: 'q',
    title: 'Queen',
    white: 'Sentry',
    green: 'Scarlet Witch',
    rule: 'Slides any number of unobstructed squares horizontally, vertically, or diagonally.',
  },
  {
    type: 'r',
    title: 'Rook',
    white: 'Thor, The Thing',
    green: 'Hulk, Alioth',
    rule: 'Slides any number of unobstructed squares along ranks or files.',
  },
  {
    type: 'b',
    title: 'Bishop',
    white: 'Professor X, Magneto',
    green: 'Doctor Strange, Clea',
    rule: 'Slides any number of unobstructed squares diagonally on its starting square color.',
  },
  {
    type: 'n',
    title: 'Knight',
    white: 'Reed Richards, Sue Storm',
    green: 'Captain Marvel, Wong',
    rule: 'Leaps in an L-shape (two squares plus one perpendicular) and jumps cleanly over other pieces.',
  },
  {
    type: 'p',
    title: 'Pawn',
    white: 'Cyclops, Sam Wilson, Bucky, Ant-Man, Shang-Chi, Gambit, Yelena, Mystique',
    green: 'Sylvie, Haazareth Emerald, Heliodor, Amethyst, 4 Sentinels',
    rule: 'Advances 1 square forward (or 2 from its starting rank), captures diagonally, supports en passant, and promotes on the far rank.',
  },
];

const ANIME_ROLE_GUIDE: { type: PieceType; title: string; white: string; green: string; rule: string }[] = [
  {
    type: 'k',
    title: 'King',
    white: 'Son Goku',
    green: 'Madara Uchiha',
    rule: 'Moves 1 square in any direction. Can castle once with an unmoved Rook when neither is in check or passes through attack.',
  },
  {
    type: 'q',
    title: 'Queen',
    white: 'Naruto Uzumaki (Reserves: Yuta Okkotsu)',
    green: 'Ryomen Sukuna',
    rule: 'Slides any number of unobstructed squares horizontally, vertically, or diagonally.',
  },
  {
    type: 'r',
    title: 'Rook',
    white: 'Luffy, Saitama (Reserves: Jotaro Kujo)',
    green: 'Black Frieza, Mahoraga',
    rule: 'Slides any number of unobstructed squares along ranks or files.',
  },
  {
    type: 'b',
    title: 'Bishop',
    white: 'Frieren, Satoru Gojo',
    green: 'Sosuke Aizen, Yhwach',
    rule: 'Slides any number of unobstructed squares diagonally on its starting square color.',
  },
  {
    type: 'n',
    title: 'Knight',
    white: 'Zoro, Killua (Reserves: Sanji)',
    green: 'DIO, Itachi Uchiha',
    rule: 'Leaps in an L-shape (two squares plus one perpendicular) and jumps cleanly over other pieces.',
  },
  {
    type: 'p',
    title: 'Pawn',
    white: 'Gohan, Krillin, Kakashi, Gon, Kurapika, Genos, Ichigo, Yuji',
    green: 'Pain, Sasuke, Vegeta, Android 17, Android 18, Jin-Woo, Piccolo, Hashirama',
    rule: 'Advances 1 square forward (or 2 from its starting rank), captures diagonally, supports en passant, and promotes on the far rank.',
  },
];

export const GuideView: React.FC<GuideViewProps> = ({
  section: gameSection = 'marvel',
  language: propLanguage,
  whiteBackRank,
  whitePawns,
  canSwap,
  returnLabel,
  onSwapHero,
  onReturn,
}) => {
  const i18n = useI18n();
  const currentLang = propLanguage ?? i18n.language;
  const isRtl = currentLang === 'ar';
  const t = (k: string, p?: Record<string, string | number>) => i18n.t(k, p);
  const getChar = (id: string) => i18n.getChar(id);
  const getRole = (r: PieceType) => i18n.getRole(r);
  const getRoleAbility = (cId: string, r: PieceType) => i18n.getRoleAbility(cId, r);

  const [guideTab, setGuideTab] = useState<GuideTab>('all');
  const [selectedReserve, setSelectedReserve] = useState<string | null>(null);
  const [expandedPowers, setExpandedPowers] = useState<Record<string, boolean>>({});
  const [creatureQuery, setCreatureQuery] = useState<string>('');
  const deferredQuery = useDeferredValue(creatureQuery);
  const [whiteBatchLimit, setWhiteBatchLimit] = useState<number>(36);
  const [greenBatchLimit, setGreenBatchLimit] = useState<number>(36);

  useEffect(() => {
    setWhiteBatchLimit(36);
    setGreenBatchLimit(36);
  }, [gameSection, deferredQuery]);

  const togglePowerDetails = (charId: string) => {
    setExpandedPowers((prev) => ({
      ...prev,
      [charId]: !prev[charId],
    }));
  };

  const isAnime = gameSection === 'anime';
  const isChaos = gameSection === 'chaos';
  const isArk = gameSection === 'ark';
  const isMarvel = gameSection === 'marvel';
  const deployedSet = new Set([...whiteBackRank, ...whitePawns]);
  const whiteIds = getWhiteHeroIds(gameSection);
  const greenIds = getGreenUniqueIds(gameSection);
  const activeRoleGuide = isAnime ? ANIME_ROLE_GUIDE : ROLE_GUIDE;

  const normalizedQuery = deferredQuery.trim().toLowerCase();
  const matchesQuery = (id: string) => {
    if (!normalizedQuery) return true;
    const c = getChar(id);
    return (
      c.name.toLowerCase().includes(normalizedQuery) ||
      c.shortName.toLowerCase().includes(normalizedQuery) ||
      c.faction.toLowerCase().includes(normalizedQuery) ||
      c.epithet.toLowerCase().includes(normalizedQuery)
    );
  };
  const filteredWhiteIds = whiteIds.filter(matchesQuery);
  const filteredGreenIds = greenIds.filter(matchesQuery);
  const visibleWhiteIds = filteredWhiteIds.slice(0, whiteBatchLimit);
  const visibleGreenIds = filteredGreenIds.slice(0, greenBatchLimit);

  const localizedRoleTeams = (type: PieceType): { white: string; green: string } => {
    const whiteList = isAnime
      ? {
          k: ['anime-goku'],
          q: ['anime-naruto', 'anime-yuta'],
          r: ['anime-luffy', 'anime-saitama', 'anime-jotaro'],
          b: ['anime-frieren', 'anime-gojo'],
          n: ['anime-zoro', 'anime-killua', 'anime-sanji'],
          p: ['anime-gohan', 'anime-krillin', 'anime-kakashi', 'anime-gon', 'anime-kurapika', 'anime-genos', 'anime-ichigo', 'anime-yuji'],
        }[type]
      : isChaos
      ? {
          k: ['chaos-yoda'],
          q: ['chaos-kratos-ragnarok'],
          r: ['chaos-mothra', 'chaos-godzilla'],
          b: ['chaos-obi-wan', 'chaos-mace-windu'],
          n: ['chaos-sonic', 'chaos-chuck-space'],
          p: ['chaos-red-space', 'chaos-bomb-space', 'chaos-anakin', 'chaos-kratos-gow3', 'chaos-rexy', 'chaos-kong', 'chaos-luke-skywalker', 'chaos-ahsoka'],
        }[type]
      : isArk
      ? {
          k: ['ark-yutyrannus'],
          q: ['ark-giganotosaurus'],
          r: ['ark-phoenix', 'ark-mosasaurus'],
          b: ['ark-lightning-wyvern', 'ark-snow-owl'],
          n: ['ark-shadowmane', 'ark-rock-drake'],
          p: ['ark-rex', 'ark-spinosaurus', 'ark-therizinosaurus', 'ark-rhyniognatha', 'ark-fire-wyvern', 'ark-ice-wyvern', 'ark-griffin', 'ark-magmasaur'],
        }[type]
      : {
          k: ['captain-america'],
          q: ['sentry'],
          r: ['thor', 'the-thing'],
          b: ['professor-x', 'magneto'],
          n: ['reed-richards', 'sue-storm'],
          p: ['cyclops', 'sam-wilson', 'bucky-barnes', 'ant-man', 'shang-chi', 'gambit', 'yelena', 'mystique'],
        }[type];

    const greenList = isAnime
      ? {
          k: ['anime-madara'],
          q: ['anime-sukuna'],
          r: ['anime-frieza', 'anime-mahoraga'],
          b: ['anime-aizen', 'anime-yhwach'],
          n: ['anime-dio', 'anime-itachi'],
          p: ['anime-pain', 'anime-sasuke', 'anime-vegeta', 'anime-android-17', 'anime-android-18', 'anime-jinwoo', 'anime-piccolo', 'anime-hashirama'],
        }[type]
      : isChaos
      ? {
          k: ['chaos-odin-gow'],
          q: ['chaos-king-ghidorah'],
          r: ['chaos-destoroyah', 'chaos-spacegodzilla'],
          b: ['chaos-darth-sidious', 'chaos-darth-vader'],
          n: ['chaos-shadow', 'chaos-neo-metal-sonic'],
          p: ['chaos-darth-maul', 'chaos-homelander', 'chaos-omni-man', 'chaos-spawn', 'chaos-the-qu', 'chaos-grim-reaper', 'chaos-indominus-rex', 'chaos-mechagodzilla'],
        }[type]
      : isArk
      ? {
          k: ['ark-king-titan'],
          q: ['ark-dragon'],
          r: ['ark-broodmother', 'ark-rockwell'],
          b: ['ark-manticore', 'ark-overseer'],
          n: ['ark-reaper', 'ark-voidwyrm'],
          p: ['ark-carcharodontosaurus', 'ark-poison-wyvern', 'ark-deathworm', 'ark-basilisk', 'ark-velonasaur', 'ark-tusoteuthis', 'ark-karkinos', 'ark-bloodstalker'],
        }[type]
      : {
          k: ['dr-doom'],
          q: ['scarlet-witch'],
          r: ['hulk', 'alioth'],
          b: ['dr-strange', 'clea'],
          n: ['captain-marvel', 'wong'],
          p: ['sylvie', 'witch-emerald', 'witch-heliodor', 'witch-amethyst', 'sentinel'],
        }[type];

    const sep = isRtl ? '، ' : ', ';
    return {
      white: whiteList.map((id) => getChar(id).shortName).join(sep),
      green: greenList
        .map((id) => (id === 'sentinel' ? `${getChar(id).shortName} ×4` : getChar(id).shortName))
        .join(sep),
    };
  };

  const deployedRoleOf = (charId: string): PieceType | null => {
    const backTypes: PieceType[] = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
    const bIdx = whiteBackRank.indexOf(charId);
    if (bIdx >= 0) return backTypes[bIdx];
    if (whitePawns.includes(charId)) return 'p';
    return null;
  };

  const showRules = guideTab === 'all' || guideTab === 'rules';
  const showCharacters = guideTab === 'all' || guideTab === 'characters';
  const showCosmic = isMarvel && (guideTab === 'all' || guideTab === 'cosmic');

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8 space-y-8"
    >
      {/* Top Bar & Section Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#193d28] pb-5">
        <div>
          <h1 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#e9f5ee] tracking-wide">
            {t('guide_title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            {t('guide_subtitle')}
          </p>
        </div>
        <button
          type="button"
          onClick={onReturn}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-[#e9f5ee] text-[#052e16] hover:bg-white transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
        >
          <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
          <span>{returnLabel}</span>
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'all', label: t('guide_tab_all') },
            { id: 'rules', label: t('guide_tab_rules') },
            {
              id: 'characters',
              label: isAnime
                ? t('guide_tab_anime_chars')
                : isChaos
                ? t('guide_tab_chaos_chars')
                : isArk
                ? t('guide_tab_ark_chars')
                : t('guide_tab_characters'),
            },
            ...(isMarvel ? [{ id: 'cosmic' as GuideTab, label: t('guide_tab_cosmic') }] : []),
          ] as { id: GuideTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setGuideTab(tab.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
              guideTab === tab.id
                ? 'bg-[#22c55e] border-[#4ade80] text-[#052e16]'
                : 'bg-[#08170f] border-[#1c422c] text-slate-300 hover:text-white hover:border-[#22c55e]/55'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* SECTION 1: RULES & CHESS PIECES */}
      {showRules && (
        <section className="space-y-8">
          <div className="relative rounded-2xl overflow-hidden border border-[#22c55e]/30 bg-[#08160e]">
            <img
              src={doomsdayHeroImg}
              alt={t('guide_hero_img_alt')}
              referrerPolicy="no-referrer"
              className="w-full h-48 sm:h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#040b07] via-[#040b07]/72 to-transparent flex flex-col justify-end p-5 sm:p-7">
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#e9f5ee] tracking-wide">
                {isAnime
                  ? t('how_anime_plays')
                  : isChaos
                  ? t('how_chaos_plays')
                  : isArk
                  ? t('how_ark_plays')
                  : t('how_doomsday_plays')}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 mt-1.5 max-w-2xl">
                {t('guide_banner_sub')}
              </p>
            </div>
          </div>

          <div className={`grid grid-cols-1 ${!isMarvel ? 'md:grid-cols-2' : 'md:grid-cols-3'} gap-6`}>
            <div className="space-y-2 border-t border-[#1d452e] pt-4">
              <h3 className="text-sm font-bold text-[#eef2f5]">{t('momentum_charge_title')}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t('guide_momentum_desc_full')}
              </p>
            </div>
            {isMarvel && (
              <div className="space-y-2 border-t border-[#1d452e] pt-4">
                <h3 className="text-sm font-bold text-[#eef2f5]">{t('cosmic_entities_title')}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {t('guide_cosmic_desc_full')}
                </p>
              </div>
            )}
            <div className="space-y-2 border-t border-[#1d452e] pt-4">
              <h3 className="text-sm font-bold text-[#eef2f5]">{t('signals_safety_title')}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t('guide_signals_desc_full')}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-[var(--font-display)] text-lg font-bold text-[#e9f5ee]">
              {t('chess_movement_title')}
            </h3>
            <div className="divide-y divide-[#163624] border border-[#1d452e] rounded-xl bg-[#07150d]">
              {activeRoleGuide.map((item) => {
                const teams = localizedRoleTeams(item.type);
                return (
                  <div key={item.type} className="grid grid-cols-1 md:grid-cols-[150px_1fr_1fr] gap-4 p-4 sm:p-5">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-full bg-[#0e2618] border border-[#22c55e]/45 flex items-center justify-center text-[#f8fafc] shrink-0">
                        <ChessRoleGlyph type={item.type} className="w-5 h-5" />
                      </span>
                      <span className="text-sm font-bold text-[#e9f5ee]">{getRole(item.type)}</span>
                    </div>
                    <div className="text-xs text-slate-300 space-y-1">
                      <div>
                        <span className="text-slate-400">
                          {isAnime
                            ? t('heroes_label')
                            : isChaos
                            ? `${t('chaos_white_label')}: `
                            : isArk
                            ? `${t('ark_white_label')}: `
                            : t('alliance_label')}
                        </span>
                        <span className="text-[#eef2f5] font-medium">{teams.white}</span>
                      </div>
                      <div>
                        <span className="text-slate-400">
                          {isAnime
                            ? t('rivals_label')
                            : isChaos
                            ? `${t('chaos_green_label')}: `
                            : isArk
                            ? `${t('ark_green_label')}: `
                            : t('doom_army_label')}
                        </span>
                        <span className="text-[#86efac] font-medium">{teams.green}</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{t(`rule_${item.type}`)}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 pt-4">
            <h3 className="font-[var(--font-display)] text-lg font-bold text-[#e9f5ee]">
              {t('role_dynamic_title')}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t('role_dynamic_desc')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {(['k', 'q', 'r', 'b', 'n', 'p'] as PieceType[]).map((role) => (
                <div key={role} className="p-3.5 rounded-xl bg-[#08170f] border border-[#1d452e] space-y-1">
                  <div className="text-xs font-bold text-[#facc15]">
                    {getRole(role)} ({role})
                  </div>
                  <div className="text-[11px] text-slate-300">
                    {t(`role_${role}_desc`)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 2: 5-POINT COSMIC ABILITIES (Marvel only) */}
      {showCosmic && (
        <section className="space-y-4 pt-2 border-t border-[#193d28]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-[var(--font-display)] text-xl font-bold text-[#e9f5ee] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#c084fc]" />
              <span>{t('cosmic_captures_title', { count: COSMIC_KILL_COST })}</span>
            </h2>
            <p className="text-xs text-slate-400">
              {t('free_action_cosmic')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ALL_COSMIC_ENTITIES.map((entity) => {
              const loc = getLocalizedCosmic(entity.id, entity, currentLang);
              return (
                <div
                  key={entity.id}
                  className="flex items-start gap-4 rounded-xl p-4 bg-[#07130d] border border-[#244a34]"
                >
                  <div
                    className="w-12 h-12 rounded-full shrink-0 flex items-center justify-center border-2 bg-[#050814] p-1.5"
                    style={{
                      borderColor: entity.primary,
                      boxShadow: `0 0 14px ${entity.glow}`,
                    }}
                  >
                    <HeroEmblem characterId={entity.id} className="w-full h-full" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#eef2f5] truncate">{loc.name}</h3>
                      <span className="text-[11px] font-mono text-[#c084fc] whitespace-nowrap shrink-0">
                        {t('kills_label', { count: COSMIC_KILL_COST })}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {loc.title} · {loc.attackName}
                    </p>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">{loc.summary}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION 3: CHARACTERS & SIGNATURE ABILITIES */}
      {showCharacters && (
        <section className="space-y-8 pt-2 border-t border-[#193d28]">
          {/* White / Alliance & Reserves */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-[var(--font-display)] text-xl font-bold text-[#eef2f5]">
                  {isAnime
                    ? t('guide_heroes_reserves_anime')
                    : isChaos
                    ? t('guide_heroes_reserves_chaos')
                    : isArk
                    ? t('guide_heroes_reserves_ark')
                    : t('guide_heroes_reserves_marvel')}{' '}
                  · {t('guide_chars_count', { count: whiteIds.length })}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {canSwap ? t('guide_swap_hint') : t('guide_reset_swap_hint')}
                </p>
              </div>
              <div className="relative w-full sm:w-72 shrink-0">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={creatureQuery}
                  onChange={(e) => setCreatureQuery(e.target.value)}
                  placeholder={t('search_creatures_placeholder')}
                  className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#08170f] border border-[#1f4d34] focus:border-[#4ade80] text-xs text-[#e9f5ee] placeholder-slate-400 outline-none"
                />
              </div>
            </div>

            {selectedReserve && canSwap && (
              <div className="flex items-center justify-between gap-4 rounded-lg bg-[#1c2834] border border-[#facc15]/50 px-4 py-3 text-sm text-[#fef9c3]">
                <span>
                  {t('guide_swap_banner', { name: getChar(selectedReserve).name })}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedReserve(null)}
                  className="text-xs font-medium text-slate-300 hover:text-white underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t('cancel')}
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleWhiteIds.map((id) => {
                const char = getChar(id);
                const activeRole = deployedRoleOf(id);
                const isDeployed = deployedSet.has(id);
                const isSelectedReserve = selectedReserve === id;
                const isKing = activeRole === 'k';
                const canClickAsTarget = Boolean(selectedReserve && isDeployed && !isKing && canSwap);
                const canClickAsReserve = Boolean(!isDeployed && canSwap);
                const isExpanded = Boolean(expandedPowers[id]);

                return (
                  <div
                    key={id}
                    onClick={() => {
                      if (canClickAsReserve) {
                        setSelectedReserve(isSelectedReserve ? null : id);
                      } else if (canClickAsTarget && selectedReserve) {
                        onSwapHero(selectedReserve, id);
                        setSelectedReserve(null);
                      }
                    }}
                    className={`flex items-start gap-4 rounded-xl p-4 border transition-colors ${
                      isSelectedReserve
                        ? 'bg-[#123321] border-[#facc15]'
                        : canClickAsTarget
                        ? 'bg-[#0e291b] border-[#38bdf8]/60 hover:border-[#facc15] cursor-pointer'
                        : canClickAsReserve
                        ? 'bg-[#0b2115] border-[#1f4d34] hover:border-[#facc15]/70 cursor-pointer'
                        : 'bg-[#08170f] border-[#163624]'
                    }`}
                  >
                    <div className="shrink-0 pt-0.5">
                      <ChessPieceDisc
                        characterId={id}
                        side="white"
                        type={activeRole ?? char.defaultRole}
                        size="lg"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                          <h3 className="text-sm font-bold text-[#e9f5ee] truncate">{char.name}</h3>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              togglePowerDetails(id);
                            }}
                            className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors border cursor-pointer inline-flex items-center gap-1 ${
                              isExpanded
                                ? 'bg-[#15803d] border-[#4ade80] text-white shadow-sm'
                                : 'bg-[#102b1c] hover:bg-[#19422a] border-[#22c55e]/50 text-[#86efac]'
                            }`}
                          >
                            <Sparkles className="w-2.5 h-2.5 text-[#facc15]" />
                            <span>{isExpanded ? t('hide_details') : t('power_details')}</span>
                          </button>
                        </div>
                        {canClickAsReserve ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#facc15] whitespace-nowrap shrink-0">
                            <ArrowLeftRight className="w-3 h-3" />
                            {isSelectedReserve ? t('selected') : t('swap_in')}
                          </span>
                        ) : !isDeployed ? (
                          <span className="text-[11px] text-slate-400 whitespace-nowrap shrink-0">
                            {t('reserve')}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 whitespace-nowrap shrink-0">
                            <Check className="w-3 h-3 text-[#22c55e]" />
                            {getRole(activeRole ?? char.defaultRole)}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {char.faction} · {char.epithet}
                      </p>
                      <p className="text-xs text-slate-300/90 mt-2 leading-relaxed">{char.lore}</p>
                      {isExpanded && (
                        <div className="mt-2.5 pt-2 border-t border-[#163624] space-y-1.5 text-[11px]">
                          <div className="text-[10px] font-bold text-[#facc15] tracking-wider">
                            {t('role_based_abilities_header', { name: char.shortName })}
                          </div>
                          <div className="space-y-1 bg-[#05110a] p-2 rounded border border-[#143121] text-[10px]">
                            {(['k', 'q', 'r', 'b', 'n', 'p'] as PieceType[]).map((r) => {
                              const rAb = getRoleAbility(id, r);
                              const isCurrent = activeRole === r || (!activeRole && char.defaultRole === r);
                              return (
                                <div
                                  key={`${id}-${r}`}
                                  className={`leading-snug p-1 rounded ${
                                    isCurrent ? `bg-[#122e1e] ${isRtl ? 'border-r-2' : 'border-l-2'} border-[#facc15]` : ''
                                  }`}
                                >
                                  <span className="font-semibold text-slate-300">
                                    {t('if_selected_as')} <span className="text-[#86efac] font-bold">{getRole(r)}</span>:
                                  </span>{' '}
                                  <span className="font-bold text-white">({rAb.name})</span>{' '}
                                  <span className="text-slate-400">{t('which_can')} {rAb.shortDesc}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            {filteredWhiteIds.length > visibleWhiteIds.length && (
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setWhiteBatchLimit((n) => n + 48)}
                  className="px-4 py-2 rounded-lg border border-[#22c55e]/50 bg-[#0b2316] hover:bg-[#143925] text-xs font-semibold text-[#bbf7d0] cursor-pointer"
                >
                  {isRtl ? `عرض المزيد (${visibleWhiteIds.length}/${filteredWhiteIds.length})` : `Show More (${visibleWhiteIds.length}/${filteredWhiteIds.length})`}
                </button>
                <button
                  type="button"
                  onClick={() => setWhiteBatchLimit(filteredWhiteIds.length)}
                  className="px-4 py-2 rounded-lg border border-[#1f4931] bg-[#07150d] hover:bg-[#102b1c] text-xs font-medium text-slate-300 cursor-pointer"
                >
                  {isRtl ? `عرض الكل (${filteredWhiteIds.length})` : `Show All (${filteredWhiteIds.length})`}
                </button>
              </div>
            )}
          </div>

          {/* Green / Doctor Doom Forces */}
          <div className="space-y-4 pt-4 border-t border-[#193d28]">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-[var(--font-display)] text-xl font-bold text-[#dcfce7]">
                {isAnime
                  ? t('guide_rivals_title')
                  : isChaos
                  ? t('guide_chaos_titans_title')
                  : isArk
                  ? t('guide_ark_bosses_title')
                  : t('guide_doom_title')}
              </h2>
              <p className="text-xs text-slate-400">
                {isAnime
                  ? t('guide_rivals_sub', { count: greenIds.length })
                  : isChaos
                  ? t('guide_chaos_titans_sub', { count: greenIds.length })
                  : isArk
                  ? t('guide_ark_bosses_sub', { count: greenIds.length })
                  : t('guide_doom_sub')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleGreenIds.map((id) => {
                const char = getChar(id);
                const countLabel = id === 'sentinel' ? ' × 4' : '';
                const isExpanded = Boolean(expandedPowers[id]);
                return (
                  <div
                    key={id}
                    className="flex items-start gap-4 rounded-xl p-4 bg-[#091c12] border border-[#225036]"
                  >
                    <div className="shrink-0 pt-0.5">
                      <ChessPieceDisc
                        characterId={id}
                        side="green"
                        type={char.defaultRole}
                        size="lg"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                          <h3 className="text-sm font-bold text-[#ecfdf5] truncate">{char.name}</h3>
                          <button
                            type="button"
                            onClick={() => togglePowerDetails(id)}
                            className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors border cursor-pointer inline-flex items-center gap-1 ${
                              isExpanded
                                ? 'bg-[#15803d] border-[#4ade80] text-white shadow-sm'
                                : 'bg-[#102b1c] hover:bg-[#19422a] border-[#22c55e]/50 text-[#86efac]'
                            }`}
                          >
                            <Sparkles className="w-2.5 h-2.5 text-[#facc15]" />
                            <span>{isExpanded ? t('hide_details') : t('power_details')}</span>
                          </button>
                        </div>
                        <span className="text-[11px] text-[#86efac]/90 whitespace-nowrap shrink-0">
                          {getRole(char.defaultRole)}
                          {countLabel}
                        </span>
                      </div>
                      <p className="text-xs text-[#86efac]/75 mt-0.5">
                        {char.faction} · {char.epithet}
                      </p>
                      <p className="text-xs text-slate-300/90 mt-2 leading-relaxed">{char.lore}</p>
                      {isExpanded && (
                        <div className="mt-2.5 pt-2 border-t border-[#1e382b] space-y-1.5 text-[11px]">
                          <div className="text-[10px] font-bold text-[#4ade80] tracking-wider">
                            {t('role_based_abilities_header', { name: char.shortName })}
                          </div>
                          <div className="space-y-1 bg-[#040e08] p-2 rounded border border-[#143121] text-[10px]">
                            {(['k', 'q', 'r', 'b', 'n', 'p'] as PieceType[]).map((r) => {
                              const rAb = getRoleAbility(id, r);
                              const isCurrent = char.defaultRole === r;
                              return (
                                <div
                                  key={`${id}-${r}`}
                                  className={`leading-snug p-1 rounded ${
                                    isCurrent ? `bg-[#122e1e] ${isRtl ? 'border-r-2' : 'border-l-2'} border-[#4ade80]` : ''
                                  }`}
                                >
                                  <span className="font-semibold text-slate-300">
                                    {t('if_selected_as')} <span className="text-[#86efac] font-bold">{getRole(r)}</span>:
                                  </span>{' '}
                                  <span className="font-bold text-white">({rAb.name})</span>{' '}
                                  <span className="text-slate-400">{t('which_can')} {rAb.shortDesc}</span>
                                </div>
                              );
                            })}
                            {id === 'dr-doom' && (
                              <div className="text-[#bbf7d0]/90 pt-1 border-t border-[#143121]">
                                <span className="font-semibold text-amber-300">
                                  {t('backup_label')} ({t('doom_backup_name')}):
                                </span>{' '}
                                {t('doom_backup_desc')}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            {filteredGreenIds.length > visibleGreenIds.length && (
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setGreenBatchLimit((n) => n + 48)}
                  className="px-4 py-2 rounded-lg border border-[#22c55e]/50 bg-[#0b2316] hover:bg-[#143925] text-xs font-semibold text-[#bbf7d0] cursor-pointer"
                >
                  {isRtl ? `عرض المزيد (${visibleGreenIds.length}/${filteredGreenIds.length})` : `Show More (${visibleGreenIds.length}/${filteredGreenIds.length})`}
                </button>
                <button
                  type="button"
                  onClick={() => setGreenBatchLimit(filteredGreenIds.length)}
                  className="px-4 py-2 rounded-lg border border-[#1f4931] bg-[#07150d] hover:bg-[#102b1c] text-xs font-medium text-slate-300 cursor-pointer"
                >
                  {isRtl ? `عرض الكل (${filteredGreenIds.length})` : `Show All (${filteredGreenIds.length})`}
                </button>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
