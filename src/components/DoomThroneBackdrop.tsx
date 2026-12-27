import React from 'react';
import { GameSection } from '../game/chessTypes';

interface DoomThroneBackdropProps {
  compact?: boolean;
  section?: GameSection;
}

const DOOM_THRONE_IMAGE_SRC = '/assets/aistudio/1NnaPgPrxzR6jdYVaCtsr96hC7I1Tr5PDqsNbhHB_be16ae61.webp';

/**
 * Full-bleed menu backdrop showcasing Doctor Doom seated in shadow on his obsidian throne,
 * fitted cleanly across portrait and widescreen viewports without clipping Doom or the cathedral arches.
 */
export const DoomThroneBackdrop: React.FC<DoomThroneBackdropProps> = ({
  compact = false,
  section = 'marvel',
}) => {
  const isAnime = section === 'anime';
  const isChaos = section === 'chaos';
  const isArk = section === 'ark';

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#020604]"
      aria-hidden="true"
    >
      {/* Ambient feathered fill so ultra-wide screens blend seamlessly without harsh side bars */}
      {!compact && (
        <img
          src={DOOM_THRONE_IMAGE_SRC}
          alt=""
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-45 select-none transition-all duration-500 ${
            isAnime
              ? 'hue-rotate-[210deg] saturate-125 brightness-75'
              : isChaos
              ? 'hue-rotate-[-135deg] saturate-150 brightness-75'
              : isArk
              ? 'hue-rotate-[-28deg] saturate-150 brightness-75'
              : 'brightness-65'
          }`}
        />
      )}

      {/* Primary throne artwork fitted cleanly for portrait vs landscape/wide */}
      <div
        className={`absolute inset-0 flex items-center ${
          compact ? 'justify-center' : 'justify-end md:pr-[4%] lg:pr-[7%]'
        }`}
      >
        <img
          src={DOOM_THRONE_IMAGE_SRC}
          alt=""
          referrerPolicy="no-referrer"
          style={
            !compact
              ? {
                  WebkitMaskImage:
                    'linear-gradient(90deg, transparent 0%, black 16%, black 88%, transparent 100%)',
                  maskImage:
                    'linear-gradient(90deg, transparent 0%, black 16%, black 88%, transparent 100%)',
                }
              : undefined
          }
          className={`select-none transition-all duration-500 ${
            compact
              ? 'w-full h-full object-cover object-center'
              : 'h-full w-auto max-w-full object-contain object-center'
          } ${
            isAnime
              ? 'hue-rotate-[195deg] saturate-125 brightness-90'
              : isChaos
              ? 'hue-rotate-[-130deg] saturate-150 brightness-90'
              : isArk
              ? 'hue-rotate-[-24deg] saturate-140 brightness-90'
              : 'brightness-95'
          }`}
        />
      </div>

      {/* Section atmosphere tint */}
      {isAnime && (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(ellipse 70% 70% at 68% 45%, rgba(99, 102, 241, 0.22) 0%, rgba(220, 38, 38, 0.14) 48%, rgba(5, 6, 18, 0.72) 100%)',
          }}
        />
      )}
      {isChaos && (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(ellipse 72% 70% at 68% 45%, rgba(220, 38, 38, 0.28) 0%, rgba(126, 34, 206, 0.2) 48%, rgba(10, 4, 14, 0.76) 100%)',
          }}
        />
      )}
      {isArk && (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(ellipse 72% 70% at 68% 45%, rgba(245, 158, 11, 0.24) 0%, rgba(16, 185, 129, 0.18) 48%, rgba(5, 12, 8, 0.76) 100%)',
          }}
        />
      )}

      {/* Contrast scrim so clear transparent menu text & buttons remain crisp without covering Doom */}
      <div
        className="absolute inset-0"
        style={{
          background: compact
            ? isAnime
              ? 'linear-gradient(180deg, rgba(6,7,18,0.58) 0%, rgba(6,7,18,0.48) 55%, rgba(4,5,14,0.82) 100%)'
              : isChaos
              ? 'linear-gradient(180deg, rgba(16,4,10,0.58) 0%, rgba(12,4,18,0.48) 55%, rgba(8,2,10,0.84) 100%)'
              : isArk
              ? 'linear-gradient(180deg, rgba(10,12,4,0.58) 0%, rgba(4,12,8,0.46) 55%, rgba(3,8,5,0.84) 100%)'
              : 'linear-gradient(180deg, rgba(2,6,4,0.54) 0%, rgba(2,6,4,0.42) 55%, rgba(2,6,4,0.78) 100%)'
            : isAnime
            ? 'linear-gradient(90deg, rgba(5,6,16,0.88) 0%, rgba(5,6,16,0.58) 38%, rgba(5,6,16,0.12) 72%, rgba(5,6,16,0.52) 100%)'
            : isChaos
            ? 'linear-gradient(90deg, rgba(14,4,8,0.9) 0%, rgba(14,4,14,0.58) 38%, rgba(10,2,8,0.12) 72%, rgba(12,4,16,0.54) 100%)'
            : isArk
            ? 'linear-gradient(90deg, rgba(8,10,4,0.9) 0%, rgba(6,12,6,0.56) 38%, rgba(4,10,6,0.12) 72%, rgba(6,12,8,0.54) 100%)'
            : 'linear-gradient(90deg, rgba(2,6,4,0.86) 0%, rgba(2,6,4,0.54) 38%, rgba(2,6,4,0.08) 72%, rgba(2,6,4,0.48) 100%)',
        }}
      />
    </div>
  );
};
