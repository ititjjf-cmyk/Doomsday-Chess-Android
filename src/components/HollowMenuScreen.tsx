import React, { useMemo, useState } from 'react';
import { GameSection } from '../game/chessTypes';

interface HollowMenuScreenProps {
  title: string;
  subtitle: string;
  statusLine: string;
  gameSection: GameSection;
  isShortWide: boolean;
  isTallPortrait: boolean;
  isRtl: boolean;
  startLabel: string;
  editorLabel: string;
  optionsLabel: string;
  guideLabel: string;
  onStart: () => void;
  onOpenEditor: () => void;
  onOpenOptions: () => void;
  onOpenGuide: () => void;
}

/** Delicate symmetrical Hollow Knight-style crest pointer flanking the active menu button */
const HollowPointer: React.FC<{ side: 'left' | 'right'; active: boolean }> = ({
  side,
  active,
}) => (
  <svg
    viewBox="0 0 28 16"
    className={`w-6 h-3.5 sm:w-7 sm:h-4 shrink-0 pointer-events-none transition-all duration-200 ${
      side === 'right' ? 'scale-x-[-1]' : ''
    } ${
      active
        ? 'opacity-100 translate-x-0'
        : side === 'left'
        ? 'opacity-0 -translate-x-2'
        : 'opacity-0 translate-x-2'
    }`}
    aria-hidden="true"
  >
    {/* Tapered pale-white knight flourish pointing inward toward label */}
    <path
      d="M2 8 L12 8 M12 8 Q17 3 22 2 Q18 6 19 8 Q18 10 22 14 Q17 13 12 8 Z"
      fill="#f8fafc"
    />
    <path d="M1 8 L5 5.5 L4 8 L5 10.5 Z" fill="#e2e8f0" />
    <circle cx="9" cy="8" r="1.35" fill="#ffffff" />
  </svg>
);

/** Subtle ornamental divider line beneath the serif title */
const HollowDivider: React.FC<{ accentColor: string }> = ({ accentColor }) => (
  <svg
    viewBox="0 0 360 22"
    className="w-full max-w-[290px] sm:max-w-[340px] h-5 mx-auto pointer-events-none opacity-85"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="hk-div-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f8fafc" stopOpacity="0" />
        <stop offset="30%" stopColor="#e2e8f0" stopOpacity="0.65" />
        <stop offset="50%" stopColor="#ffffff" stopOpacity="0.98" />
        <stop offset="70%" stopColor="#e2e8f0" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#f8fafc" stopOpacity="0" />
      </linearGradient>
    </defs>
    <line x1="12" y1="11" x2="162" y2="11" stroke="url(#hk-div-grad)" strokeWidth="1.2" />
    <line x1="198" y1="11" x2="348" y2="11" stroke="url(#hk-div-grad)" strokeWidth="1.2" />
    {/* Graceful curved horn curls flanking the center diamond */}
    <path
      d="M168 11 Q174 3 180 4 Q186 3 192 11 Q186 19 180 18 Q174 19 168 11 Z"
      fill="none"
      stroke="#f8fafc"
      strokeWidth="1.2"
    />
    <polygon points="180,6 185,11 180,16 175,11" fill={accentColor} stroke="#ffffff" strokeWidth="0.9" />
    <circle cx="152" cy="11" r="1.4" fill="#f8fafc" opacity="0.75" />
    <circle cx="208" cy="11" r="1.4" fill="#f8fafc" opacity="0.75" />
  </svg>
);

function seeded(n: number): number {
  const x = Math.sin(n * 91.7 + 14.3) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Hollow Knight-inspired minimal, atmospheric Start Menu:
 * borderless floating serif typography, animated flanking white pointer crests,
 * quiet drifting soul-motes, and clean horizontal section tabs.
 */
export const HollowMenuScreen: React.FC<HollowMenuScreenProps> = ({
  title,
  subtitle,
  statusLine,
  gameSection,
  isShortWide,
  isTallPortrait,
  isRtl,
  startLabel,
  editorLabel,
  optionsLabel,
  guideLabel,
  onStart,
  onOpenEditor,
  onOpenOptions,
  onOpenGuide,
}) => {
  const [activeItem, setActiveItem] = useState<'start' | 'editor' | 'options' | 'guide'>('start');

  // Lightweight ambient drifting pale spores (transform + opacity only for silky 120fps)
  const motes = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${6 + seeded(i * 3 + 1) * 88}%`,
        top: `${15 + seeded(i * 3 + 2) * 80}%`,
        size: seeded(i * 5 + 4) > 0.7 ? 3 : 2,
        dur: `${8 + seeded(i * 7 + 2) * 8}s`,
        delay: `${seeded(i * 11 + 3) * 6}s`,
      })),
    []
  );

  const sectionAccent =
    gameSection === 'anime'
      ? '#c084fc'
      : gameSection === 'chaos'
      ? '#fb7185'
      : gameSection === 'ark'
      ? '#fbbf24'
      : '#86efac';

  const items = [
    { id: 'start' as const, label: startLabel, onClick: onStart, primary: true },
    { id: 'editor' as const, label: editorLabel, onClick: onOpenEditor, primary: false },
    { id: 'options' as const, label: optionsLabel, onClick: onOpenOptions, primary: false },
    { id: 'guide' as const, label: guideLabel, onClick: onOpenGuide, primary: false },
  ];

  return (
    <div
      className={`relative z-10 w-full h-full flex flex-col items-center justify-between px-4 sm:px-8 select-none ${
        isShortWide ? 'py-2.5' : isTallPortrait ? 'py-8' : 'py-5'
      }`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Subtle pale atmospheric motes gently rising through the dark */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {motes.map((m) => (
          <span
            key={m.id}
            className="absolute rounded-full bg-white/70 hk-mote-rise"
            style={{
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              animationDuration: m.dur,
              animationDelay: m.delay,
            }}
          />
        ))}
      </div>

      {/* Center Stage: Ornate Title + Frameless Flanking-Crest Menu Buttons */}
      <div
        className={`relative z-10 w-full max-w-[540px] flex flex-col items-center text-center ${
          isShortWide ? 'gap-2.5 my-auto' : isTallPortrait ? 'gap-7 my-auto' : 'gap-4 sm:gap-5 my-auto'
        }`}
      >
        <div className={isShortWide ? 'space-y-1' : 'space-y-2'}>
          <h1
            className={`font-[var(--font-display)] font-bold text-[#f8fafc] tracking-[0.1em] leading-tight hk-title-glow ${
              isShortWide
                ? 'text-2xl sm:text-3xl'
                : isTallPortrait
                ? 'text-3xl sm:text-5xl'
                : 'text-3xl sm:text-4xl'
            }`}
          >
            {title}
          </h1>
          <HollowDivider accentColor={sectionAccent} />
          {!isShortWide && (
            <p className="text-xs sm:text-[13px] text-slate-200/75 leading-relaxed max-w-[400px] mx-auto px-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              {subtitle}
            </p>
          )}
        </div>

        {/* Pure Hollow Knight Menu Stack — zero pill borders, pure luminous serif + flanking crests */}
        <nav
          aria-label="Start Menu"
          className={`flex flex-col items-center w-full ${
            isShortWide ? 'gap-1' : isTallPortrait ? 'gap-2.5' : 'gap-1.5 sm:gap-2'
          }`}
        >
          {items.map((item) => {
            const isActive = activeItem === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveItem(item.id)}
                onFocus={() => setActiveItem(item.id)}
                onTouchStart={() => setActiveItem(item.id)}
                onClick={item.onClick}
                className={`group flex items-center justify-center gap-3 sm:gap-4 px-5 bg-transparent border-0 cursor-pointer transition-all duration-200 active:scale-95 focus:outline-none ${
                  isShortWide
                    ? 'py-1.5 min-h-[34px]'
                    : isTallPortrait
                    ? 'py-2.5 min-h-[48px]'
                    : 'py-2 min-h-[42px]'
                }`}
              >
                <HollowPointer side="left" active={isActive} />
                <span
                  className={`font-[var(--font-display)] tracking-[0.14em] uppercase transition-all duration-200 whitespace-nowrap ${
                    item.primary
                      ? isShortWide
                        ? 'text-sm sm:text-base font-bold'
                        : isTallPortrait
                        ? 'text-lg sm:text-xl font-bold'
                        : 'text-base sm:text-lg font-bold'
                      : isShortWide
                      ? 'text-xs sm:text-sm font-medium'
                      : isTallPortrait
                      ? 'text-[15px] sm:text-base font-medium'
                      : 'text-sm sm:text-[15px] font-medium'
                  } ${
                    isActive
                      ? 'text-[#ffffff] hk-btn-glow scale-[1.04]'
                      : 'text-slate-200/72 hover:text-white'
                  }`}
                >
                  {item.label}
                </span>
                <HollowPointer side="right" active={isActive} />
              </button>
            );
          })}
        </nav>
      </div>

      {/* Subtle Bottom Match Record Line */}
      <p className="relative z-10 text-[10px] sm:text-[11px] font-mono tabular-nums tracking-wider text-slate-300/65 text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
        {statusLine}
      </p>
    </div>
  );
};
