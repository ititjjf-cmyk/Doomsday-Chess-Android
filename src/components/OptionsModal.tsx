import React, { useEffect, useRef } from 'react';
import { Anchor, Castle, CloudRain, Globe, Music, Orbit, Pause, Play, RotateCw, SlidersHorizontal, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { Difficulty, GameMode, MapTheme, RulesVariant } from '../game/chessTypes';
import {
  MUSIC_TRACKS,
  MusicMixLevel,
  MusicPlayMode,
} from '../game/musicLibrary';
import { SmoothSlider } from './SmoothSlider';
import { Language, useI18n } from '../game/i18n';

interface OptionsModalProps {
  isOpen: boolean;
  isWide?: boolean;
  isRotated?: boolean;
  isViewportLandscape: boolean;
  forceWide: boolean;
  rulesVariant: RulesVariant;
  mode: GameMode;
  difficulty: Difficulty;
  musicEnabled: boolean;
  musicTrackId: string;
  musicPlayMode: MusicPlayMode;
  musicMixLevel: MusicMixLevel;
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  menuPreviewing: boolean;
  language?: Language;
  mapTheme: MapTheme;
  oceanStorm: boolean;
  onChangeLanguage?: (lang: Language) => void;
  onChangeMapTheme: (theme: MapTheme) => void;
  onToggleOceanStorm: () => void;
  onChangeRulesVariant: (v: RulesVariant) => void;
  onChangeMode: (m: GameMode) => void;
  onChangeDifficulty: (d: Difficulty) => void;
  onToggleMusicEnabled: () => void;
  onToggleMenuPreview: () => void;
  onSelectTrack: (trackId: string) => void;
  onChangePlayMode: (mode: MusicPlayMode) => void;
  onChangeMixLevel: (level: MusicMixLevel) => void;
  onChangeMusicVolume: (val: number) => void;
  onChangeSfxVolume: (val: number) => void;
  onToggleMuted: () => void;
  onToggleWideScreen: () => void;
  onClose: () => void;
}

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

export const OptionsModal: React.FC<OptionsModalProps> = ({
  isOpen,
  isWide = false,
  isRotated = false,
  isViewportLandscape,
  forceWide,
  rulesVariant,
  mode,
  difficulty,
  musicEnabled,
  musicTrackId,
  musicPlayMode,
  musicMixLevel,
  musicVolume,
  sfxVolume,
  muted,
  menuPreviewing,
  language: propLanguage,
  mapTheme,
  oceanStorm,
  onChangeLanguage,
  onChangeMapTheme,
  onToggleOceanStorm,
  onChangeRulesVariant,
  onChangeMode,
  onChangeDifficulty,
  onToggleMusicEnabled,
  onToggleMenuPreview,
  onSelectTrack,
  onChangePlayMode,
  onChangeMixLevel,
  onChangeMusicVolume,
  onChangeSfxVolume,
  onToggleMuted,
  onToggleWideScreen,
  onClose,
}) => {
  const i18n = useI18n();
  const currentLang = propLanguage ?? i18n.language;
  const isRtl = currentLang === 'ar';
  const t = (key: string, params?: Record<string, string | number>) => i18n.t(key, params);

  const handleSetLanguage = (lang: Language) => {
    if (onChangeLanguage) {
      onChangeLanguage(lang);
    }
    i18n.setLanguage(lang);
  };

  const scrollRef = useRef<HTMLDivElement | null>(null);
  useRotatedTouchScroll(scrollRef, isRotated, isOpen);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-[4px] p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={t('options_settings')}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div
        className={`w-full ${
          isWide ? 'max-w-2xl' : 'max-w-lg'
        } max-h-[92%] flex flex-col rounded-2xl bg-[#051009]/92 border border-[#22c55e]/35 shadow-2xl overflow-hidden text-[#e9f5ee]`}
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-[#163624]">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#4ade80]" />
            <h2 className="font-[var(--font-display)] text-lg font-bold text-[#e9f5ee]">
              {t('options_settings')}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('done')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#1f4931] bg-[#0b2316] hover:bg-[#143925] text-xs font-semibold text-[#e9f5ee] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>{t('done')}</span>
          </button>
        </div>

        {/* Body */}
        <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-4">
          {/* Language Selector (English / Arabic) */}
          <div className="p-3 rounded-xl bg-[#030b06]/95 border border-[#22c55e]/40 shadow-inner">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#86efac]">
                <Globe className="w-4 h-4 text-[#4ade80]" />
                <span>{t('language')}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">
                {currentLang === 'ar' ? 'العربية نشطة' : 'English Active'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-[#07170e] border border-[#193d28]">
              <button
                type="button"
                onClick={() => handleSetLanguage('en')}
                aria-pressed={currentLang === 'en'}
                className={`py-2 px-3 text-xs font-bold rounded-md transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 ${
                  currentLang === 'en'
                    ? 'bg-[#22c55e] text-[#052e16] shadow-md ring-1 ring-[#86efac]'
                    : 'text-slate-300 hover:text-white hover:bg-[#0c2417]'
                }`}
              >
                <span>🇬🇧</span>
                <span>English</span>
              </button>
              <button
                type="button"
                onClick={() => handleSetLanguage('ar')}
                aria-pressed={currentLang === 'ar'}
                className={`py-2 px-3 text-xs font-bold rounded-md transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 ${
                  currentLang === 'ar'
                    ? 'bg-[#22c55e] text-[#052e16] shadow-md ring-1 ring-[#86efac]'
                    : 'text-slate-300 hover:text-white hover:bg-[#0c2417]'
                }`}
              >
                <span>🌐</span>
                <span>العربية</span>
              </button>
            </div>
          </div>

          {/* Arena Map Selector (Classic Castle / Space Asteroids / Ocean Fleet) */}
          <div className="p-3 rounded-xl bg-[#030b06]/95 border border-[#38bdf8]/35 shadow-inner">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#7dd3fc]">
                <Orbit className="w-4 h-4 text-[#38bdf8]" />
                <span>{t('map_theme')}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">
                {mapTheme === 'space'
                  ? t('map_space_short')
                  : mapTheme === 'ocean'
                  ? t('map_ocean_short')
                  : t('map_classic_short')}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onChangeMapTheme('classic')}
                aria-pressed={mapTheme === 'classic'}
                className={`p-2 rounded-lg border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                  mapTheme === 'classic'
                    ? 'bg-[#0e2e1b] border-[#4ade80] ring-1 ring-[#86efac] shadow-md'
                    : 'bg-[#07140d] border-[#193d28] hover:border-[#22c55e]/60'
                }`}
              >
                {/* Mini Classic Board Swatch */}
                <div className="w-9 h-9 rounded shrink-0 grid grid-cols-2 grid-rows-2 overflow-hidden border border-[#22c55e]/50 shadow-inner">
                  <span className="bg-[#d3e1d8]" />
                  <span className="bg-[#0e2c1c]" />
                  <span className="bg-[#0e2c1c]" />
                  <span className="bg-[#d3e1d8]" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1 text-xs font-bold text-[#e9f5ee] truncate">
                    <Castle className="w-3 h-3 text-[#4ade80] shrink-0" />
                    <span className="truncate">{t('map_classic')}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 leading-tight mt-0.5 line-clamp-2">
                    {t('map_classic_desc')}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onChangeMapTheme('space')}
                aria-pressed={mapTheme === 'space'}
                className={`p-2 rounded-lg border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                  mapTheme === 'space'
                    ? 'bg-[#0c1630] border-[#38bdf8] ring-1 ring-[#7dd3fc] shadow-md shadow-[#38bdf8]/15'
                    : 'bg-[#07101d] border-[#1e2f4a] hover:border-[#38bdf8]/60'
                }`}
              >
                {/* Mini Space Asteroid Swatch */}
                <div className="w-9 h-9 rounded shrink-0 grid grid-cols-2 grid-rows-2 gap-[2px] p-[2px] bg-[#02040a] border border-[#38bdf8]/50 relative overflow-hidden">
                  <span className="rounded-[2px] bg-[#cbd5e1] shadow-inner" />
                  <span className="rounded-[2px] bg-[#1e293b] shadow-inner" />
                  <span className="rounded-[2px] bg-[#1e293b] shadow-inner" />
                  <span className="rounded-[2px] bg-[#cbd5e1] shadow-inner" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1 text-xs font-bold text-[#e0f2fe] truncate">
                    <Orbit className="w-3 h-3 text-[#38bdf8] shrink-0" />
                    <span className="truncate">{t('map_space')}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 leading-tight mt-0.5 line-clamp-2">
                    {t('map_space_desc')}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onChangeMapTheme('ocean')}
                aria-pressed={mapTheme === 'ocean'}
                className={`p-2 rounded-lg border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                  mapTheme === 'ocean'
                    ? 'bg-[#112427] border-[#7aa0a2] ring-1 ring-[#b8d0d1] shadow-md shadow-[#1d3b3e]/35'
                    : 'bg-[#091517] border-[#1c3438] hover:border-[#7aa0a2]/60'
                }`}
              >
                {/* Mini Stormy Ocean Fleet Swatch (dark slate-teal sea + center carrier deck) */}
                <div className="w-9 h-9 rounded shrink-0 p-[2px] bg-[#16282b] border border-[#7aa0a2]/50 relative overflow-hidden flex items-center justify-between gap-[2px]">
                  <span className="w-[6px] h-[20px] rounded-[1px] bg-[#5e6e72] shadow-inner" />
                  <span className="flex-1 h-[30px] rounded-[1px] bg-[#232d30] grid grid-cols-2 grid-rows-3 overflow-hidden relative shadow-inner">
                    <span className="bg-[#829194]" />
                    <span className="bg-[#232d30]" />
                    <span className="bg-[#232d30]" />
                    <span className="bg-[#829194]" />
                    <span className="bg-[#829194]" />
                    <span className="bg-[#232d30]" />
                    <span className="absolute inset-y-0 left-[1px] w-[1px] bg-[#eab308]/85" />
                    <span className="absolute inset-y-0 right-[1px] w-[1px] bg-[#eab308]/85" />
                  </span>
                  <span className="w-[6px] h-[20px] rounded-[1px] bg-[#5e6e72] shadow-inner" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1 text-xs font-bold text-[#d8e6e7] truncate">
                    <Anchor className="w-3 h-3 text-[#7aa0a2] shrink-0" />
                    <span className="truncate">{t('map_ocean')}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 leading-tight mt-0.5 line-clamp-2">
                    {t('map_ocean_desc')}
                  </div>
                </div>
              </button>
            </div>

            {/* Ocean Fleet Rain & Storm Toggle */}
            <div className="mt-2.5 pt-2.5 border-t border-[#1e3538]/80 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                {oceanStorm ? (
                  <CloudRain className="w-4 h-4 text-[#9cc2c6] shrink-0" />
                ) : (
                  <Sun className="w-4 h-4 text-slate-400 shrink-0" />
                )}
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#d8e6e7] truncate">
                    {t('ocean_storm')}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">
                    {t('ocean_storm_desc')}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleOceanStorm}
                aria-pressed={oceanStorm}
                className={`px-3 py-1.5 rounded-lg border text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  oceanStorm
                    ? 'bg-[#1b3a3f] border-[#7aa0a2] text-[#e0f2f4] ring-1 ring-[#9cc2c6]/60 shadow-sm'
                    : 'bg-[#091517] border-[#1f3438] text-slate-400 hover:text-slate-200 hover:border-[#7aa0a2]/50'
                }`}
              >
                {oceanStorm ? t('storm_on') : t('storm_off')}
              </button>
            </div>
          </div>

          {/* Match Setup */}
          <div className="space-y-3">
            <div>
              <div className="text-xs font-medium text-slate-300 mb-1.5">{t('ruleset')}</div>
              <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#030b06] border border-[#193d28]">
                <button
                  type="button"
                  onClick={() => onChangeRulesVariant('abilities')}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    rulesVariant === 'abilities'
                      ? 'bg-[#facc15] text-[#1e1b04]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {t('abilities_variant')}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeRulesVariant('classic')}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    rulesVariant === 'classic'
                      ? 'bg-[#eef2f5] text-[#0f172a]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {t('classic_variant')}
                </button>
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-slate-300 mb-1.5">{t('game_mode')}</div>
              <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#030b06] border border-[#193d28]">
                <button
                  type="button"
                  onClick={() => onChangeMode('ai')}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'ai'
                      ? 'bg-[#eef2f5] text-[#0f172a]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {t('mode_ai')}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeMode('local')}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'local'
                      ? 'bg-[#eef2f5] text-[#0f172a]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {t('mode_local')}
                </button>
              </div>
            </div>

            {mode === 'ai' && (
              <div>
                <div className="text-xs font-medium text-slate-300 mb-1.5">{t('ai_difficulty')}</div>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[#030b06] border border-[#193d28]">
                  {(['recruit', 'tactician', 'doom'] as Difficulty[]).map((lvl) => {
                    const label =
                      lvl === 'recruit'
                        ? t('diff_recruit')
                        : lvl === 'tactician'
                        ? t('diff_tactician')
                        : t('diff_doom');
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => onChangeDifficulty(lvl)}
                        className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          difficulty === lvl
                            ? 'bg-[#1f6b43] text-white'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Background Music & Sound Effects */}
          <div className="rounded-xl bg-[#030b06]/90 border border-[#193d28] p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#e9f5ee]">
                <Music className="w-4 h-4 text-[#22c55e]" />
                <span>{t('audio_music')}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onToggleMenuPreview}
                  title={menuPreviewing ? t('stop') : t('preview')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    menuPreviewing
                      ? 'bg-[#facc15] border-[#fde047] text-[#1e1b04]'
                      : 'bg-[#0b2316] border-[#1f4931] text-slate-200 hover:text-white'
                  }`}
                >
                  {menuPreviewing ? (
                    <>
                      <Pause className="w-3 h-3" />
                      <span>{t('stop')}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3" />
                      <span>{t('preview')}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onToggleMusicEnabled}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    musicEnabled
                      ? 'bg-[#22c55e] text-[#052e16]'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  {musicEnabled ? t('music_on') : t('music_off')}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {MUSIC_TRACKS.map((track, idx) => {
                const selected = track.id === musicTrackId;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onSelectTrack(track.id)}
                    className={`text-left px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer min-w-0 ${
                      selected
                        ? 'bg-[#123822] border-[#22c55e] text-[#eef2f5]'
                        : 'bg-[#07140d] border-[#163624] text-slate-300 hover:border-[#22c55e]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className="truncate">
                        {idx + 1}. {track.title}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono shrink-0">
                        {track.duration}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[#07140d] border border-[#163624]">
              {(
                [
                  { id: 'repeat', label: t('repeat') },
                  { id: 'once', label: t('play_once') },
                  { id: 'auto', label: t('auto_next') },
                ] as { id: MusicPlayMode; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangePlayMode(opt.id)}
                  className={`py-1.5 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    musicPlayMode === opt.id
                      ? 'bg-[#1f6b43] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#07140d] border border-[#163624]">
              {(
                [
                  { id: 'faint', label: t('faint_bg') },
                  { id: 'normal', label: t('normal_vol') },
                ] as { id: MusicMixLevel; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeMixLevel(opt.id)}
                  className={`py-1.5 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    musicMixLevel === opt.id
                      ? 'bg-[#1f6b43] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="space-y-2.5 pt-1">
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-300 w-24 shrink-0">{t('music_vol')}</span>
                <SmoothSlider
                  value={musicVolume}
                  onChange={onChangeMusicVolume}
                  ariaLabel="Background music volume"
                  accentColor="#22c55e"
                  isRotated={isRotated}
                />
                <span className="text-xs text-slate-200 font-mono w-9 text-right tabular-nums shrink-0">
                  {Math.round(musicVolume * 100)}%
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-300 w-24 shrink-0">{t('sound_fx')}</span>
                <SmoothSlider
                  value={sfxVolume}
                  onChange={onChangeSfxVolume}
                  ariaLabel="Game sound effects volume"
                  accentColor="#38bdf8"
                  isRotated={isRotated}
                />
                <span className="text-xs text-slate-200 font-mono w-9 text-right tabular-nums shrink-0">
                  {Math.round(sfxVolume * 100)}%
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#163624]">
              <button
                type="button"
                onClick={onToggleMuted}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                  muted
                    ? 'border-[#dc2626]/60 bg-[#2a1214] text-[#fca5a5]'
                    : 'border-[#1f4931] bg-[#0b2316] text-[#bbf7d0] hover:bg-[#143925]'
                }`}
              >
                {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{muted ? t('sfx_muted') : t('sfx_active')}</span>
              </button>

              {(!isViewportLandscape || forceWide) && (
                <button
                  type="button"
                  onClick={onToggleWideScreen}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    forceWide
                      ? 'bg-[#facc15] border-[#fde047] text-[#1e1b04]'
                      : 'border-[#22c55e]/50 bg-[#0b2316] hover:bg-[#143925] text-[#bbf7d0]'
                  }`}
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>{forceWide ? t('portrait_mode') : t('widescreen_mode')}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

