import React, { useMemo } from 'react';
import spaceVoidImg from '../assets/images/space_void_backdrop.webp';

interface SpaceVoidBackdropProps {
  /** Slightly stronger dimming scrim for menu readability */
  menuMode?: boolean;
}

interface TwinkleStar {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

/** Deterministic pseudo-random helper so stars never jitter across re-renders */
function seededRand(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Lightweight deep-space void backdrop optimized for 60–120fps on mobile:
 * uses a compressed 74 KB WebP starfield, minimal opacity-only twinkling stars,
 * subtle static outer rock accents, and occasional crisp shooting stars.
 */
export const SpaceVoidBackdrop: React.FC<SpaceVoidBackdropProps> = ({
  menuMode = false,
}) => {
  const stars = useMemo<TwinkleStar[]>(() => {
    const palette = ['#ffffff', '#e0f2fe', '#c7d2fe', '#bae6fd', '#f5d0fe'];
    return Array.from({ length: 20 }, (_, i) => {
      const r1 = seededRand(i * 3 + 1);
      const r2 = seededRand(i * 3 + 2);
      const r3 = seededRand(i * 3 + 3);
      return {
        id: i,
        x: r1 * 100,
        y: r2 * 100,
        size: r3 > 0.78 ? 2.6 : 1.7,
        color: palette[Math.floor(r3 * palette.length)],
        duration: 2.8 + seededRand(i * 7 + 5) * 4.0,
        delay: seededRand(i * 11 + 9) * 5,
      };
    });
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#020309]"
      aria-hidden="true"
    >
      {/* Compressed WebP cosmic void & starfield artwork — zero continuous scaling repaint */}
      <img
        src={spaceVoidImg}
        alt=""
        decoding="async"
        className={`absolute inset-0 w-full h-full object-cover object-center select-none ${
          menuMode ? 'opacity-90 brightness-90' : 'opacity-95'
        }`}
      />

      {/* Deep indigo / cyan nebula atmosphere framing the center arena */}
      <div
        className="absolute inset-0"
        style={{
          background: menuMode
            ? 'radial-gradient(ellipse 68% 68% at 50% 48%, rgba(56,189,248,0.1) 0%, rgba(49,46,129,0.16) 44%, rgba(2,3,10,0.74) 100%)'
            : 'radial-gradient(ellipse 62% 60% at 50% 50%, rgba(56,189,248,0.08) 0%, rgba(49,46,129,0.12) 48%, rgba(2,3,10,0.58) 100%)',
        }}
      />

      {/* Lightweight opacity-only twinkling stars (no box-shadow/scale overhead) */}
      <div className="absolute inset-0">
        {stars.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full space-star-twinkle"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              backgroundColor: s.color,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Occasional crisp shooting stars */}
      <span
        className="space-shooting-star"
        style={{ top: '16%', left: '74%', animationDelay: '1.5s' }}
      />
      <span
        className="space-shooting-star"
        style={{ top: '64%', left: '84%', animationDelay: '7.5s' }}
      />
    </div>
  );
};
