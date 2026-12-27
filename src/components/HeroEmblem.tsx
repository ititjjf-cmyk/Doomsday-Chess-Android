import React, { useId } from 'react';
import { PieceType } from '../game/chessTypes';
import { renderAnimeHeroEmblem } from './AnimeHeroEmblems';
import { renderChaosHeroEmblem } from './ChaosEmblems';
import { renderArkHeroEmblem } from './ArkEmblems';

interface HeroEmblemProps {
  characterId: string;
  className?: string;
}

/**
 * High-contrast, richly shaded top-down emblem artwork for every chess piece.
 * Uses scoped gradient IDs via useId() so multiple pieces never collide when rendered together.
 */
export const HeroEmblem: React.FC<HeroEmblemProps> = React.memo(({ characterId, className = 'w-full h-full' }) => {
  const uid = useId().replace(/:/g, '');

  if (characterId.startsWith('anime-')) {
    const animeEl = renderAnimeHeroEmblem(characterId, uid, className);
    if (animeEl) return animeEl;
  }

  if (characterId.startsWith('chaos-')) {
    const chaosEl = renderChaosHeroEmblem(characterId, uid, className);
    if (chaosEl) return chaosEl;
  }

  if (characterId.startsWith('ark-')) {
    const arkEl = renderArkHeroEmblem(characterId, uid, className);
    if (arkEl) return arkEl;
  }

  switch (characterId) {
    // ===== GREEN: DOCTOR DOOM'S FORCES =====
    case 'dr-doom':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-hood`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#166534" />
              <stop offset="55%" stopColor="#052e16" />
              <stop offset="100%" stopColor="#02140a" />
            </linearGradient>
            <linearGradient id={`${uid}-steel`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="45%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
          </defs>
          {/* Latverian armored cloak & deep hood */}
          <path
            d="M32 5 C14 5 9 19 10 37 C11 50 20 57 32 59 C44 57 53 50 54 37 C55 19 50 5 32 5 Z"
            fill={`url(#${uid}-hood)`}
            stroke="#4ade80"
            strokeWidth="1.6"
          />
          <path
            d="M32 9 C18 9 14 21 15 36 C16 46 23 52 32 54 C41 52 48 46 49 36 C50 21 46 9 32 9 Z"
            fill="#021c0e"
          />
          {/* Angular brushed iron faceplate */}
          <path
            d="M20 19 L32 16 L44 19 L43 37 C41.5 44.5 37 49.5 32 50.5 C27 49.5 22.5 44.5 21 37 Z"
            fill={`url(#${uid}-steel)`}
            stroke="#1e293b"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Chiseled brow & cheek bevel seams */}
          <path d="M20.5 24.5 L32 27.2 L43.5 24.5" stroke="#334155" strokeWidth="1.8" fill="none" />
          <path d="M22 36 L26 39 M42 36 L38 39" stroke="#64748b" strokeWidth="1.1" />
          {/* Menacing glowing emerald eyes */}
          <path d="M22.8 28.5 L30.2 30 L28.5 33.4 L23.5 32 Z" fill="#020617" />
          <path d="M41.2 28.5 L33.8 30 L35.5 33.4 L40.5 32 Z" fill="#020617" />
          <circle cx="26.8" cy="30.9" r="1.35" fill="#4ade80" />
          <circle cx="37.2" cy="30.9" r="1.35" fill="#4ade80" />
          {/* Center ridge & vented mouthplate */}
          <path d="M32 27 L30.2 36 L33.8 36 Z" fill="#94a3b8" />
          <rect x="25.2" y="38.5" width="13.6" height="6.8" rx="1.8" fill="#334155" stroke="#1e293b" strokeWidth="1" />
          <line x1="27.8" y1="38.5" x2="27.8" y2="45.3" stroke="#e2e8f0" strokeWidth="1.1" />
          <line x1="30.6" y1="38.5" x2="30.6" y2="45.3" stroke="#e2e8f0" strokeWidth="1.1" />
          <line x1="33.4" y1="38.5" x2="33.4" y2="45.3" stroke="#e2e8f0" strokeWidth="1.1" />
          <line x1="36.2" y1="38.5" x2="36.2" y2="45.3" stroke="#e2e8f0" strokeWidth="1.1" />
          {/* Gold cloak medallions & chain */}
          <path d="M18 49 Q32 54 46 49" stroke="#facc15" strokeWidth="1.6" fill="none" />
          <circle cx="16.5" cy="48.5" r="3.5" fill="#eab308" stroke="#fef9c3" strokeWidth="1" />
          <circle cx="47.5" cy="48.5" r="3.5" fill="#eab308" stroke="#fef9c3" strokeWidth="1" />
        </svg>
      );

    case 'scarlet-witch':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-chaos`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#7f1d1d" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#2a0404" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-crown`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="50%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="33" r="24" fill={`url(#${uid}-chaos)`} />
          <circle cx="32" cy="33" r="19" fill="none" stroke="#fda4af" strokeWidth="1.2" strokeDasharray="4 3" />
          {/* Hex energy wisps */}
          <path d="M11 29 C7 21 13 13 20 12" stroke="#f43f5e" strokeWidth="2.1" fill="none" strokeLinecap="round" />
          <path d="M53 29 C57 21 51 13 44 12" stroke="#f43f5e" strokeWidth="2.1" fill="none" strokeLinecap="round" />
          {/* Chthonic Scarlet Crown */}
          <path
            d="M11 42 L17.5 18 L25 31 L32 8.5 L39 31 L46.5 18 L53 42 L42 38.5 L32 48 L22 38.5 Z"
            fill={`url(#${uid}-crown)`}
            stroke="#ffe4e6"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <polygon points="32,19 37.5,33 32,43 26.5,33" fill="#4c0519" stroke="#fda4af" strokeWidth="1.2" />
          <circle cx="32" cy="32" r="3.4" fill="#ffe4e6" />
        </svg>
      );

    case 'hulk':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-gamma`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a3e635" />
              <stop offset="55%" stopColor="#65a30d" />
              <stop offset="100%" stopColor="#365314" />
            </linearGradient>
          </defs>
          <path
            d="M10 38 C9 19 18 10 32 10 C46 10 55 19 54 38 L48 53 L16 53 Z"
            fill={`url(#${uid}-gamma)`}
            stroke="#d9f99d"
            strokeWidth="1.6"
          />
          <path d="M17 21 C20 12 27 10 32 11 C37 10 44 12 47 21 C40 17 24 17 17 21 Z" fill="#1a2e05" />
          {/* Heavy Gamma Fist */}
          <rect x="17" y="28.5" width="30" height="20.5" rx="6" fill="#84cc16" stroke="#1a2e05" strokeWidth="1.7" />
          <line x1="24.5" y1="28.5" x2="24.5" y2="41" stroke="#365314" strokeWidth="2.1" />
          <line x1="32" y1="28.5" x2="32" y2="42" stroke="#365314" strokeWidth="2.1" />
          <line x1="39.5" y1="28.5" x2="39.5" y2="41" stroke="#365314" strokeWidth="2.1" />
          <rect x="19" y="42" width="26" height="5" rx="2.5" fill="#bef264" stroke="#365314" strokeWidth="1.2" />
          {/* Gamma surge fissure lines */}
          <path d="M13 46 L19 42 M51 46 L45 42 M32 16 L32 24" stroke="#ecfccb" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case 'alioth':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-void`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6b21a8" />
              <stop offset="65%" stopColor="#1e1b4b" />
              <stop offset="100%" stopColor="#090314" />
            </radialGradient>
          </defs>
          <path
            d="M14 43 C6 41 6 29 14 25 C15 15 25 10 34 14 C42 9 54 16 52 28 C58 32 56 44 46 46 C40 54 24 54 18 46 Z"
            fill={`url(#${uid}-void)`}
            stroke="#c084fc"
            strokeWidth="1.6"
          />
          <path d="M19 36 Q28 24 37 33 T49 28" stroke="#d8b4fe" strokeWidth="2.1" fill="none" strokeLinecap="round" />
          <path d="M17 29 Q27 38 35 28" stroke="#4ade80" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.7" />
          <path d="M21 29.5 L29.5 33 L24 35.5 Z" fill="#f5d0fe" />
          <path d="M43 29.5 L34.5 33 L40 35.5 Z" fill="#f5d0fe" />
          <path d="M27 46 L31 39 L35 43 L39 38" stroke="#e9d5ff" strokeWidth="1.7" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'dr-strange':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="22.5" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="6 2.5" />
          <rect x="19" y="19" width="26" height="26" transform="rotate(45 32 32)" fill="none" stroke="#fde047" strokeWidth="1.4" />
          <rect x="19" y="19" width="26" height="26" fill="none" stroke="#ea580c" strokeWidth="1.2" opacity="0.85" />
          <path
            d="M10.5 32 C17 20 47 20 53.5 32 C47 44 17 44 10.5 32 Z"
            fill={`url(#${uid}-gold)`}
            stroke="#fef9c3"
            strokeWidth="1.5"
          />
          <circle cx="32" cy="32" r="7.8" fill="#022c22" stroke="#fde047" strokeWidth="1.4" />
          <circle cx="32" cy="32" r="4.6" fill="#22c55e" />
          <circle cx="30.2" cy="30.2" r="1.5" fill="#ecfdf5" />
        </svg>
      );

    case 'clea':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-dim`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a21caf" />
              <stop offset="100%" stopColor="#3b0764" />
            </linearGradient>
          </defs>
          <path
            d="M32 6 L43 23 L55 32 L43 41 L32 58 L21 41 L9 32 L21 23 Z"
            fill={`url(#${uid}-dim)`}
            stroke="#f5d0fe"
            strokeWidth="1.6"
          />
          <circle cx="32" cy="32" r="13.5" fill="#2e0238" stroke="#e879f9" strokeWidth="1.5" />
          <path
            d="M32 15 C39 23.5 42 29 38.5 36.5 C36 42 28 42 25.5 36.5 C22 29 25 23.5 32 15 Z"
            fill="#d946ef"
            stroke="#fae8ff"
            strokeWidth="1.2"
          />
          <path d="M32 23 C35.5 28 36 32.5 34 36.5 C32.5 38.5 31.5 38.5 30 36.5 C28 32.5 28.5 28 32 23 Z" fill="#fef08a" />
        </svg>
      );

    case 'captain-marvel':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-kree`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e40af" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="22" fill={`url(#${uid}-kree)`} stroke="#fde047" strokeWidth="1.8" />
          <path d="M12 36 A21 21 0 0 0 52 36 L44 36 L32 42 L20 36 Z" fill="#dc2626" />
          <polygon
            points="32,7.5 36,24 52,18 39,30 56.5,32 39,34 52,46 36,40 32,56.5 28,40 12,46 25,34 7.5,32 25,30 12,18 28,24"
            fill="#fde047"
            stroke="#ffffff"
            strokeWidth="0.9"
          />
          <circle cx="32" cy="32" r="4" fill="#ffffff" />
        </svg>
      );

    case 'wong':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="21" fill="#14110f" stroke="#f97316" strokeWidth="3.2" strokeDasharray="5 2.5" />
          <circle cx="32" cy="32" r="14.5" fill="none" stroke="#fde047" strokeWidth="1.6" />
          <path d="M32 13 C22 23 22 41 32 51 C42 41 42 23 32 13 Z" fill="none" stroke="#fb923c" strokeWidth="2.4" />
          <path d="M13 32 C23 22 41 22 51 32 C41 42 23 42 13 32 Z" fill="none" stroke="#ea580c" strokeWidth="2.4" />
          <circle cx="32" cy="32" r="3.8" fill="#fef08a" />
        </svg>
      );

    case 'sylvie':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="34" r="20.5" fill="#064e3b" stroke="#4ade80" strokeWidth="1.6" />
          <path
            d="M17.5 39 L14.5 26 C13.5 17 20 10 27 9 L26 20 C23 22 23 29 24 34 Z"
            fill="#facc15"
            stroke="#fef9c3"
            strokeWidth="1.2"
          />
          <path
            d="M46.5 39 L49.5 26 C50.5 20 47 14 43 12 L39 18 C42 22 41 29 40 34 Z"
            fill="#ca8a04"
            stroke="#fef9c3"
            strokeWidth="1.2"
          />
          <path d="M17 37 Q32 45 47 37 L45 43 Q32 50 19 43 Z" fill="#facc15" stroke="#713f12" strokeWidth="1.2" />
          <polygon points="32,26 36.5,36 32,41.5 27.5,36" fill="#4ade80" stroke="#fef9c3" strokeWidth="1" />
        </svg>
      );

    case 'sentinel':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-sent`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6d28d9" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
          </defs>
          <polygon
            points="21,11 43,11 51,24 47,45 37,53 27,53 17,45 13,24"
            fill={`url(#${uid}-sent)`}
            stroke="#c084fc"
            strokeWidth="1.8"
          />
          <path d="M21.5 13 L21.5 48 M42.5 13 L42.5 48" stroke="#38bdf8" strokeWidth="2.4" opacity="0.9" />
          {/* Glowing hunter scanner visor eyes */}
          <rect x="19.5" y="25" width="9.5" height="4.8" rx="1.2" fill="#f43f5e" stroke="#ffe4e6" strokeWidth="0.7" />
          <rect x="35" y="25" width="9.5" height="4.8" rx="1.2" fill="#f43f5e" stroke="#ffe4e6" strokeWidth="0.7" />
          <rect x="26" y="38" width="12" height="7" rx="1.5" fill="#0f172a" stroke="#a855f7" strokeWidth="1" />
          <line x1="26" y1="41.5" x2="38" y2="41.5" stroke="#c084fc" strokeWidth="1.2" />
          <polygon points="32,14 36.5,21 27.5,21" fill="#60a5fa" />
        </svg>
      );

    case 'witch-emerald':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-we`} cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="65%" stopColor="#065f46" />
              <stop offset="100%" stopColor="#022c22" />
            </radialGradient>
          </defs>
          <path d="M32 5 L12 24 L15 50 L32 59 L49 50 L52 24 Z" fill={`url(#${uid}-we)`} stroke="#6ee7b7" strokeWidth="1.7" />
          <path d="M16 20 C22 10 42 10 48 20" stroke="#a7f3d0" strokeWidth="1.5" fill="none" />
          <polygon points="32,12 43,31 32,50 21,31" fill="#022c22" stroke="#34d399" strokeWidth="1.6" />
          <polygon points="32,18 39,31 32,44 25,31" fill="#10b981" stroke="#ecfdf5" strokeWidth="1.1" />
          <circle cx="32" cy="31" r="3.6" fill="#d1fae5" />
          <path d="M18 35 Q32 41 46 35" stroke="#6ee7b7" strokeWidth="1.4" fill="none" />
        </svg>
      );

    case 'witch-heliodor':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-wh`} cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="65%" stopColor="#a16207" />
              <stop offset="100%" stopColor="#422006" />
            </radialGradient>
          </defs>
          <path d="M32 5 L12 24 L15 50 L32 59 L49 50 L52 24 Z" fill={`url(#${uid}-wh)`} stroke="#fef08a" strokeWidth="1.7" />
          <path d="M16 20 C22 10 42 10 48 20" stroke="#fef9c3" strokeWidth="1.5" fill="none" />
          <polygon points="32,12 43,31 32,50 21,31" fill="#422006" stroke="#facc15" strokeWidth="1.6" />
          <polygon points="32,18 39,31 32,44 25,31" fill="#eab308" stroke="#fefce8" strokeWidth="1.1" />
          <circle cx="32" cy="31" r="3.6" fill="#fef9c3" />
          <path d="M18 35 Q32 41 46 35" stroke="#fde047" strokeWidth="1.4" fill="none" />
        </svg>
      );

    case 'witch-amethyst':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-wa`} cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="65%" stopColor="#581c87" />
              <stop offset="100%" stopColor="#2e1065" />
            </radialGradient>
          </defs>
          <path d="M32 5 L12 24 L15 50 L32 59 L49 50 L52 24 Z" fill={`url(#${uid}-wa)`} stroke="#e9d5ff" strokeWidth="1.7" />
          <path d="M16 20 C22 10 42 10 48 20" stroke="#f3e8ff" strokeWidth="1.5" fill="none" />
          <polygon points="32,12 43,31 32,50 21,31" fill="#2e1065" stroke="#a855f7" strokeWidth="1.6" />
          <polygon points="32,18 39,31 32,44 25,31" fill="#9333ea" stroke="#faf5ff" strokeWidth="1.1" />
          <circle cx="32" cy="31" r="3.6" fill="#f3e8ff" />
          <path d="M18 35 Q32 41 46 35" stroke="#d8b4fe" strokeWidth="1.4" fill="none" />
        </svg>
      );

    // ===== WHITE: AVENGERS, X-MEN, THUNDERBOLTS & FANTASTIC FOUR =====
    case 'captain-america':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-capred`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="24" fill={`url(#${uid}-capred)`} stroke="#7f1d1d" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="19" fill="#f8fafc" />
          <circle cx="32" cy="32" r="14" fill={`url(#${uid}-capred)`} />
          <circle cx="32" cy="32" r="9.5" fill="#1d4ed8" />
          <polygon
            points="32,23 34.4,29.5 41.2,29.9 35.9,34.2 37.7,40.7 32,37 26.3,40.7 28.1,34.2 22.8,29.9 29.6,29.5"
            fill="#ffffff"
          />
          <path d="M14 23 A21 21 0 0 1 43 13" stroke="#ffffff" strokeWidth="1.8" fill="none" opacity="0.6" strokeLinecap="round" />
        </svg>
      );

    case 'sentry':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="23" fill="#090d16" stroke="#facc15" strokeWidth="2.2" />
          <polygon
            points="32,6.5 36.2,21 50.5,14 40,26 57.5,32 40,38 50.5,50 36.2,43 32,57.5 27.8,43 13.5,50 24,38 6.5,32 24,26 13.5,14 27.8,21"
            fill="#facc15"
          />
          <circle cx="32" cy="32" r="11" fill="#0f172a" stroke="#fef08a" strokeWidth="1.8" />
          <text
            x="32"
            y="38"
            textAnchor="middle"
            fontFamily="Cinzel, serif"
            fontWeight="800"
            fontSize="16"
            fill="#fde047"
          >
            S
          </text>
        </svg>
      );

    case 'thor':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-uru`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="60%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="22" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.8" />
          <path d="M15 14 L23.5 26 L17.5 28 L26.5 42" stroke="#0284c7" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M49 16 L41.5 28 L46.5 30 L38.5 44" stroke="#0ea5e9" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="29.5" y="31" width="5" height="22" rx="2" fill="#78350f" stroke="#451a03" strokeWidth="1.1" />
          <rect x="18.5" y="15.5" width="27" height="17.5" rx="3" fill={`url(#${uid}-uru)`} stroke="#0f172a" strokeWidth="1.8" />
          <rect x="22" y="18.5" width="20" height="4.5" rx="1" fill="#f8fafc" opacity="0.82" />
          <circle cx="32" cy="25.5" r="2.3" fill="#38bdf8" />
        </svg>
      );

    case 'the-thing':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon points="32,7 53,18.5 53,45.5 32,57 11,45.5 11,18.5" fill="#c2410c" stroke="#431407" strokeWidth="1.8" />
          <polygon points="32,11.5 46.5,19.5 38.5,30 24,28.5 17.5,19.5" fill="#ea580c" stroke="#7c2d12" strokeWidth="1.3" />
          <polygon points="15.5,24 24,30 26,44.5 14.5,41.5" fill="#fb923c" stroke="#7c2d12" strokeWidth="1.3" />
          <polygon points="48.5,24 39,31 38,44.5 49.5,41.5" fill="#9a3412" stroke="#431407" strokeWidth="1.3" />
          <polygon points="27,32 37,32 38,49 26,49" fill="#f97316" stroke="#7c2d12" strokeWidth="1.3" />
          <rect x="21.5" y="21" width="7.5" height="3.6" rx="1" fill="#bae6fd" />
          <rect x="35" y="21" width="7.5" height="3.6" rx="1" fill="#bae6fd" />
        </svg>
      );

    case 'professor-x':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="23" fill="#0c1524" stroke="#38bdf8" strokeWidth="1.8" />
          <circle cx="32" cy="32" r="17.5" fill="none" stroke="#0ea5e9" strokeWidth="1.6" strokeDasharray="6 3" />
          <circle cx="32" cy="32" r="13.5" fill="#facc15" stroke="#1e293b" strokeWidth="1.6" />
          <path d="M22 22 L42 42 M42 22 L22 42" stroke="#0f172a" strokeWidth="5.4" strokeLinecap="round" />
          <circle cx="32" cy="32" r="3.2" fill="#38bdf8" />
        </svg>
      );

    case 'magneto':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#450a0a" stroke="#94a3b8" strokeWidth="1.8" />
          <path
            d="M15 36 C15 19.5 22 10.5 32 10.5 C42 10.5 49 19.5 49 36 L45 49.5 L38 44 L38 30 C38 25 35 23 32 23 C29 23 26 25 26 30 L26 44 L19 49.5 Z"
            fill="#991b1b"
            stroke="#e2e8f0"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M29 11.5 L35 11.5 L34 25 L30 25 Z" fill="#e2e8f0" />
          <path d="M11.5 24 C7.5 30 7.5 36 11.5 42" stroke="#c084fc" strokeWidth="1.9" fill="none" strokeLinecap="round" />
          <path d="M52.5 24 C56.5 30 56.5 36 52.5 42" stroke="#c084fc" strokeWidth="1.9" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'reed-richards':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#1d4ed8" stroke="#e2e8f0" strokeWidth="2.4" />
          <ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(-28 32 32)" fill="none" stroke="#93c5fd" strokeWidth="2" />
          <circle cx="32" cy="32" r="13.5" fill="#0f172a" stroke="#f8fafc" strokeWidth="1.8" />
          <text
            x="32"
            y="40"
            textAnchor="middle"
            fontFamily="Manrope, sans-serif"
            fontWeight="800"
            fontSize="22"
            fill="#f8fafc"
          >
            4
          </text>
        </svg>
      );

    case 'sue-storm':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="23" fill="#e0f2fe" stroke="#0ea5e9" strokeWidth="1.8" />
          <circle cx="32" cy="32" r="18" fill="none" stroke="#7dd3fc" strokeWidth="2.5" strokeDasharray="10 4" />
          <circle cx="32" cy="32" r="12.5" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" opacity="0.88" />
          <path d="M18 22 A16 16 0 0 1 36 14" stroke="#ffffff" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <text
            x="32"
            y="38.5"
            textAnchor="middle"
            fontFamily="Manrope, sans-serif"
            fontWeight="800"
            fontSize="18"
            fill="#0c4a6e"
          >
            4
          </text>
        </svg>
      );

    case 'cyclops':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#1e3a8a" stroke="#facc15" strokeWidth="2" />
          <path d="M11 26 L53 26 L50 38 L14 38 Z" fill="#facc15" stroke="#1e293b" strokeWidth="1.5" />
          <rect x="14" y="29" width="36" height="6" rx="2" fill="#dc2626" />
          <line x1="16" y1="32" x2="48" y2="32" stroke="#fecaca" strokeWidth="2.1" />
          <circle cx="32" cy="32" r="4.5" fill="#fee2e2" opacity="0.92" />
        </svg>
      );

    case 'sam-wilson':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M32 46 L7 21 L19 21 L28 32 L32 13 L36 32 L45 21 L57 21 Z"
            fill="#b91c1c"
            stroke="#f8fafc"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M15 25 L29 37 M49 25 L35 37" stroke="#f8fafc" strokeWidth="2.1" strokeLinecap="round" />
          <polygon points="32,26 36.5,38 32,46.5 27.5,38" fill="#1e3a8a" stroke="#f8fafc" strokeWidth="1.4" />
          <circle cx="32" cy="36" r="2.4" fill="#f8fafc" />
        </svg>
      );

    case 'bucky-barnes':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-buck`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="22" fill={`url(#${uid}-buck)`} stroke="#eab308" strokeWidth="2" />
          <path d="M12 24 L52 24 M12 40 L52 40" stroke="#facc15" strokeWidth="1.5" opacity="0.7" />
          <polygon
            points="32,14.5 36.5,26.8 48.5,27.5 39,35.2 42,47 32,40 22,47 25,35.2 15.5,27.5 27.5,26.8"
            fill="#f8fafc"
            stroke="#eab308"
            strokeWidth="1.7"
          />
          <circle cx="32" cy="32" r="3.8" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.2" />
        </svg>
      );

    case 'ant-man':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M17 44 L17 24 C17 15 24 11 32 11 C40 11 47 15 47 24 L47 44 L38 52 L26 52 Z"
            fill="#475569"
            stroke="#0f172a"
            strokeWidth="1.8"
          />
          <path d="M27 12 L37 12 L35 50 L29 50 Z" fill="#dc2626" />
          <ellipse cx="24" cy="29" rx="4.5" ry="3.2" transform="rotate(-12 24 29)" fill="#f87171" stroke="#7f1d1d" strokeWidth="1.2" />
          <ellipse cx="40" cy="29" rx="4.5" ry="3.2" transform="rotate(12 40 29)" fill="#f87171" stroke="#7f1d1d" strokeWidth="1.2" />
          <path d="M20 20 L13 10 M44 20 L51 10" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="25" y="40" width="14" height="7" rx="2" fill="#cbd5e1" stroke="#334155" strokeWidth="1.2" />
        </svg>
      );

    case 'shang-chi':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#7f1d1d" stroke="#f59e0b" strokeWidth="1.8" />
          {Array.from({ length: 10 }).map((_, i) => {
            const angle = (i * 36 * Math.PI) / 180;
            const cx = 32 + Math.cos(angle) * 14.5;
            const cy = 32 + Math.sin(angle) * 14.5;
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="4.2"
                fill="none"
                stroke="#fde047"
                strokeWidth="2.2"
              />
            );
          })}
          <circle cx="32" cy="32" r="5" fill="#fbbf24" />
        </svg>
      );

    case 'gambit':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#3b0764" stroke="#f472b6" strokeWidth="1.8" />
          <g transform="rotate(-14 32 32)">
            <rect x="20" y="12" width="24" height="40" rx="3.5" fill="#fdf2f8" stroke="#ec4899" strokeWidth="2.2" />
            <polygon points="32,21 39,32 32,43 25,32" fill="#ec4899" />
            <circle cx="24.5" cy="17" r="1.8" fill="#be185d" />
            <circle cx="39.5" cy="47" r="1.8" fill="#be185d" />
          </g>
          <path d="M13 22 L17 20 M51 42 L47 44 M46 14 L49 11" stroke="#f9a8d4" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    case 'yelena':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#111827" stroke="#e11d48" strokeWidth="1.8" />
          <line x1="16" y1="16" x2="48" y2="48" stroke="#94a3b8" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="48" y1="16" x2="16" y2="48" stroke="#94a3b8" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="22,16 42,16 32,32 42,48 22,48 32,32" fill="#e11d48" stroke="#ffe4e6" strokeWidth="1.4" />
        </svg>
      );

    case 'mystique':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#1e40af" stroke="#f59e0b" strokeWidth="2" />
          <path d="M18 24 L29 27 L20 30 Z" fill="#fde047" />
          <path d="M46 24 L35 27 L44 30 Z" fill="#fde047" />
          <path d="M15 22 C24 10 42 10 49 20 C38 15 26 16 15 22 Z" fill="#b91c1c" />
          <circle cx="32" cy="39" r="7.5" fill="#fef3c7" stroke="#92400e" strokeWidth="1.3" />
          <circle cx="29.5" cy="38.5" r="1.6" fill="#0f172a" />
          <circle cx="34.5" cy="38.5" r="1.6" fill="#0f172a" />
          <rect x="29" y="43" width="6" height="3.5" rx="1" fill="#fef3c7" />
        </svg>
      );

    case 'human-torch':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-flame`} cx="50%" cy="60%" r="55%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="55%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#7c2d12" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="22" fill={`url(#${uid}-flame)`} stroke="#fde047" strokeWidth="1.9" />
          <path
            d="M32 6 C41 18 50 25 48 38 C46 49 39 55 32 55 C25 55 18 49 16 38 C14 25 23 18 32 6 Z"
            fill="#ea580c"
            stroke="#fef9c3"
            strokeWidth="1.5"
          />
          <path d="M32 16 C38 25 43 31 41 39 C39 46 35 49 32 49 C29 49 25 46 23 39 C21 31 26 25 32 16 Z" fill="#fde047" />
          <text
            x="32"
            y="43"
            textAnchor="middle"
            fontFamily="Manrope, sans-serif"
            fontWeight="800"
            fontSize="15"
            fill="#7c2d12"
          >
            4
          </text>
        </svg>
      );

    case 'namor':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#0f766e" stroke="#facc15" strokeWidth="1.8" />
          <path d="M12 40 L22 34 L20 44 Z" fill="#f8fafc" />
          <path d="M52 40 L42 34 L44 44 Z" fill="#f8fafc" />
          <line x1="32" y1="12" x2="32" y2="54" stroke="#facc15" strokeWidth="3.6" strokeLinecap="round" />
          <path
            d="M19 16 L19 27 C19 32 25 34 32 34 C39 34 45 32 45 27 L45 16"
            fill="none"
            stroke="#fde047"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <polygon points="32,8 36,17 28,17" fill="#fef08a" />
          <polygon points="19,11 22,18 16,18" fill="#fef08a" />
          <polygon points="45,11 48,18 42,18" fill="#fef08a" />
        </svg>
      );

    // ===== COSMIC ENTITIES =====
    case 'galactus':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-gal-bg`} cx="50%" cy="46%" r="52%">
              <stop offset="0%" stopColor="#7e22ce" />
              <stop offset="65%" stopColor="#3b0764" />
              <stop offset="100%" stopColor="#140324" />
            </radialGradient>
            <linearGradient id={`${uid}-gal-helm`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f0abfc" />
              <stop offset="45%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#4c1d95" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="24" fill={`url(#${uid}-gal-bg)`} stroke="#c084fc" strokeWidth="1.8" />
          {/* Iconic flared twin Galactus helmet horns */}
          <path
            d="M19 32 L9 14 L18 11 L24 23 L32 16 L40 23 L46 11 L55 14 L45 32 L42 48 L32 54 L22 48 Z"
            fill={`url(#${uid}-gal-helm)`}
            stroke="#f5d0fe"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Helmet cheek recesses & brow crown */}
          <path d="M23 27 L32 22 L41 27 L39 45 L32 50 L25 45 Z" fill="#1e0a3c" stroke="#e879f9" strokeWidth="1.2" />
          {/* Piercing glowing cosmic eyes */}
          <polygon points="24,33 30,35.5 25.5,38" fill="#e0f2fe" />
          <polygon points="40,33 34,35.5 38.5,38" fill="#e0f2fe" />
          {/* Chin armor & Power Cosmic brow gem */}
          <rect x="28" y="42" width="8" height="4.5" rx="1.2" fill="#a855f7" stroke="#f5d0fe" strokeWidth="0.9" />
          <circle cx="32" cy="24" r="2.2" fill="#fdf4ff" />
        </svg>
      );

    case 'shalla-bal':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-surfer-bg`} cx="50%" cy="50%" r="52%">
              <stop offset="0%" stopColor="#0e7490" />
              <stop offset="55%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020617" />
            </radialGradient>
            <linearGradient id={`${uid}-board`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="24" fill={`url(#${uid}-surfer-bg)`} stroke="#7dd3fc" strokeWidth="1.8" />
          {/* Cosmic starlight speed wakes */}
          <path d="M12 24 L26 19 M42 46 L53 41 M10 41 L21 37" stroke="#38bdf8" strokeWidth="1.7" strokeLinecap="round" opacity="0.85" />
          {/* Sleek silver cosmic surfboard */}
          <path
            d="M11 45 C19 36 33 27 53 20 C47 32 34 42 14 48 Z"
            fill={`url(#${uid}-board)`}
            stroke="#f8fafc"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Shalla-Bal gleaming metallic herald silhouette */}
          <circle cx="35" cy="18.5" r="4.2" fill={`url(#${uid}-board)`} stroke="#bae6fd" strokeWidth="1" />
          <path
            d="M34 22.5 L26 31 L29 38.5 L35.5 34.5 L42 29 L38 23 Z"
            fill={`url(#${uid}-board)`}
            stroke="#ffffff"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          {/* Cosmic gleam star */}
          <circle cx="48" cy="22" r="2" fill="#e0f2fe" />
        </svg>
      );

    case 'loki-god-of-stories':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-loki-bg`} cx="50%" cy="55%" r="52%">
              <stop offset="0%" stopColor="#15803d" />
              <stop offset="65%" stopColor="#052e16" />
              <stop offset="100%" stopColor="#021208" />
            </radialGradient>
            <linearGradient id={`${uid}-loki-gold`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#854d0e" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="24" fill={`url(#${uid}-loki-bg)`} stroke="#facc15" strokeWidth="1.8" />
          {/* Yggdrasil glowing timeline branches behind Loki */}
          <path d="M32 50 V14 M32 37 C23 32 17 24 14 17 M32 37 C41 32 47 24 50 17 M32 29 C25 22 23 15 24 10 M32 29 C39 22 41 15 40 10" fill="none" stroke="#4ade80" strokeWidth="2.1" strokeLinecap="round" opacity="0.9" />
          <path d="M32 37 C23 32 17 24 14 17 M32 37 C41 32 47 24 50 17" fill="none" stroke="#fef08a" strokeWidth="1" strokeLinecap="round" opacity="0.85" />
          {/* Sweeping God of Stories Golden Crown */}
          <path
            d="M19 42 L15 27 C14 16 20 11 25 13 C23 19 24 27 27 33 L32 29 L37 33 C40 27 41 19 39 13 C44 11 50 16 49 27 L45 42 Q32 48 19 42 Z"
            fill={`url(#${uid}-loki-gold)`}
            stroke="#fef9c3"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Emerald story-nexus jewel */}
          <polygon points="32,33 37,40.5 32,47 27,40.5" fill="#22c55e" stroke="#fef9c3" strokeWidth="1.2" />
          <circle cx="32" cy="40" r="2.2" fill="#dcfce7" />
        </svg>
      );

    case 'god-doom-reality-rip':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-gdrr-bg`} cx="50%" cy="50%" r="54%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="52%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#0f172a" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="28" fill={`url(#${uid}-gdrr-bg)`} opacity="0.28" />
          <circle cx="32" cy="32" r="26" fill="none" stroke="#6ee7b7" strokeWidth="1.8" strokeDasharray="5 3" />
          {/* Reality-shatter spikes */}
          <polygon points="32,3 35,13 32,16 29,13" fill="#ffffff" />
          <polygon points="61,32 51,35 48,32 51,29" fill="#6ee7b7" />
          <polygon points="32,61 29,51 32,48 35,51" fill="#ffffff" />
          <polygon points="3,32 13,29 16,32 13,35" fill="#6ee7b7" />
          {/* Glowing ripped skull & spine motif */}
          <path
            d="M32 13 C22 13 17 20 18 30 C18.5 34.5 21 37 23.5 39.5 L24.5 44.5 L39.5 44.5 L40.5 39.5 C43 37 45.5 34.5 46 30 C47 20 42 13 32 13 Z"
            fill="#f8fafc"
            stroke="#34d399"
            strokeWidth="1.7"
          />
          <ellipse cx="26.5" cy="28" rx="3.2" ry="3.8" fill="#064e3b" />
          <ellipse cx="37.5" cy="28" rx="3.2" ry="3.8" fill="#064e3b" />
          <polygon points="32,31.5 29.8,36.5 34.2,36.5" fill="#064e3b" />
          <path d="M27 40 V44.5 M30.3 40 V44.5 M33.7 40 V44.5 M37 40 V44.5" stroke="#065f46" strokeWidth="1.3" />
          {/* Spinal vertebrae below skull */}
          <line x1="32" y1="45" x2="32" y2="57" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          <path d="M23 49 Q32 52.5 41 49 M24 53.5 Q32 56.5 40 53.5" fill="none" stroke="#6ee7b7" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'god-emperor-doom':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-ged-aura`} cx="50%" cy="50%" r="54%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#6ee7b7" />
            </radialGradient>
            <linearGradient id={`${uid}-ged-hood`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="58%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
            <linearGradient id={`${uid}-ged-mask`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="48%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>
          {/* Radiant Beyonder white cosmic energy corona */}
          <circle cx="32" cy="32" r="26" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeDasharray="5 3" opacity="0.9" />
          <circle cx="32" cy="32" r="23" fill={`url(#${uid}-ged-aura)`} opacity="0.32" />
          {/* Pure White Battleworld Emperor Hood & Cloak */}
          <path
            d="M32 5 C14 5 9 19 10 37 C11 50 20 57 32 59 C44 57 53 50 54 37 C55 19 50 5 32 5 Z"
            fill={`url(#${uid}-ged-hood)`}
            stroke="#ffffff"
            strokeWidth="1.7"
          />
          <path
            d="M32 9 C18 9 14 21 15 36 C16 46 23 52 32 54 C41 52 48 46 49 36 C50 21 46 9 32 9 Z"
            fill="#1e293b"
          />
          {/* Gleaming white-platinum faceplate */}
          <path
            d="M20 19 L32 16 L44 19 L43 37 C41.5 44.5 37 49.5 32 50.5 C27 49.5 22.5 44.5 21 37 Z"
            fill={`url(#${uid}-ged-mask)`}
            stroke="#64748b"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M20.5 24.5 L32 27.2 L43.5 24.5" stroke="#475569" strokeWidth="1.6" fill="none" />
          {/* Blazing white-cyan Beyonder energy eyes */}
          <path d="M22.8 28.5 L30.2 30 L28.5 33.4 L23.5 32 Z" fill="#0f172a" />
          <path d="M41.2 28.5 L33.8 30 L35.5 33.4 L40.5 32 Z" fill="#0f172a" />
          <circle cx="26.8" cy="30.9" r="1.8" fill="#ffffff" />
          <circle cx="37.2" cy="30.9" r="1.8" fill="#ffffff" />
          <circle cx="26.8" cy="30.9" r="3" fill="#6ee7b7" opacity="0.45" />
          <circle cx="37.2" cy="30.9" r="3" fill="#6ee7b7" opacity="0.45" />
          {/* Center ridge & platinum mouthplate */}
          <path d="M32 27 L30.2 36 L33.8 36 Z" fill="#cbd5e1" />
          <rect x="25.2" y="38.5" width="13.6" height="6.8" rx="1.8" fill="#475569" stroke="#1e293b" strokeWidth="1" />
          <line x1="27.8" y1="38.5" x2="27.8" y2="45.3" stroke="#ffffff" strokeWidth="1.1" />
          <line x1="30.6" y1="38.5" x2="30.6" y2="45.3" stroke="#ffffff" strokeWidth="1.1" />
          <line x1="33.4" y1="38.5" x2="33.4" y2="45.3" stroke="#ffffff" strokeWidth="1.1" />
          <line x1="36.2" y1="38.5" x2="36.2" y2="45.3" stroke="#ffffff" strokeWidth="1.1" />
          {/* Celestial gold Emperor clasps */}
          <path d="M18 49 Q32 54 46 49" stroke="#fde047" strokeWidth="1.8" fill="none" />
          <circle cx="16.5" cy="48.5" r="3.6" fill="#facc15" stroke="#ffffff" strokeWidth="1.1" />
          <circle cx="47.5" cy="48.5" r="3.6" fill="#facc15" stroke="#ffffff" strokeWidth="1.1" />
        </svg>
      );

     case 'thanos':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#78350f" stroke="#f59e0b" strokeWidth="2" />
           <path d="M16 46 L22 36 L42 36 L48 46 Z" fill="#451a03" />
           <rect x="22" y="16" width="20" height="20" rx="5" fill="#92400e" stroke="#fde047" strokeWidth="1.6" />
           <circle cx="32" cy="24" r="3" fill="#f59e0b" />
         </svg>
       );

     case 'ultron':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
           <rect x="18" y="24" width="28" height="16" rx="4" fill="#64748b" stroke="#e2e8f0" strokeWidth="1.5" />
           <rect x="22" y="28" width="8" height="4" fill="#f43f5e" />
           <rect x="34" y="28" width="8" height="4" fill="#f43f5e" />
         </svg>
       );

     case 'ironman':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#b91c1c" stroke="#facc15" strokeWidth="2" />
           <path d="M20 20 L32 14 L44 20 L42 44 L32 50 L22 44 Z" fill="#dc2626" stroke="#fef08a" strokeWidth="1.5" />
           <polygon points="32,22 38,32 32,42 26,32" fill="#facc15" />
           <circle cx="32" cy="32" r="3" fill="#ffffff" />
         </svg>
       );

     case 'black-panther':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
           <path d="M20 22 L32 16 L44 22 L40 44 L32 50 L24 44 Z" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
           <path d="M24 28 L32 34 L40 28" stroke="#f8fafc" strokeWidth="2" fill="none" />
         </svg>
       );

     case 'nightcrawler':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#1e1b4b" stroke="#c084fc" strokeWidth="2" />
           <circle cx="32" cy="32" r="14" fill="#3b0764" stroke="#e9d5ff" strokeWidth="1.5" />
           <path d="M12 40 Q32 52 52 40" stroke="#c084fc" strokeWidth="2" fill="none" />
         </svg>
       );

     case 'kate-bishop':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#14532d" stroke="#84cc16" strokeWidth="2" />
           <line x1="16" y1="16" x2="48" y2="48" stroke="#f8fafc" strokeWidth="3" />
           <circle cx="32" cy="32" r="6" fill="#84cc16" />
         </svg>
       );

     case 'america-chavez':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#0369a1" stroke="#facc15" strokeWidth="2" />
           <polygon points="32,12 37,26 52,26 40,35 44,50 32,41 20,50 24,35 12,26 27,26" fill="#facc15" />
         </svg>
       );

     case 'red-guardian':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#991b1b" stroke="#f8fafc" strokeWidth="2" />
           <circle cx="32" cy="32" r="15" fill="#f8fafc" />
           <polygon points="32,20 35,28 44,28 37,33 40,41 32,36 24,41 27,33 20,28 29,28" fill="#dc2626" />
         </svg>
       );

     case 'ghost':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#334155" stroke="#94a3b8" strokeWidth="2" opacity="0.8" />
           <path d="M20 44 C20 26 44 26 44 44 Z" fill="#94a3b8" opacity="0.75" />
         </svg>
       );

     case 'us-agent':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#1e3a8a" stroke="#dc2626" strokeWidth="2" />
           <circle cx="32" cy="32" r="16" fill="#0f172a" stroke="#dc2626" strokeWidth="2" />
           <rect x="28" y="20" width="8" height="24" fill="#dc2626" />
         </svg>
       );

     case 'beast':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="2" />
           <circle cx="32" cy="32" r="14" fill="#1e40af" />
           <path d="M22 24 L32 18 L42 24" stroke="#93c5fd" strokeWidth="2" fill="none" />
         </svg>
       );

     case 'the-ancient-one':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#b45309" stroke="#fbbf24" strokeWidth="2" />
           <rect x="20" y="20" width="24" height="24" transform="rotate(45 32 32)" fill="none" stroke="#fef08a" strokeWidth="2" />
           <circle cx="32" cy="32" r="5" fill="#fef08a" />
         </svg>
       );

     case 'cassandra-nova':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#831843" stroke="#ec4899" strokeWidth="2" />
           <path d="M22 22 L42 42 M42 22 L22 42" stroke="#fbcfe8" strokeWidth="3" />
         </svg>
       );

     case 'quicksilver':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#0369a1" stroke="#38bdf8" strokeWidth="2" />
           <path d="M14 32 L50 24 M14 38 L50 30" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
         </svg>
       );

     case 'black-widow':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#030712" stroke="#e11d48" strokeWidth="2" />
           <circle cx="32" cy="32" r="15" fill="#111827" stroke="#e11d48" strokeWidth="1.5" />
           <circle cx="32" cy="32" r="4" fill="#e11d48" />
         </svg>
       );

     case 'clint-barton':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#451a03" stroke="#f59e0b" strokeWidth="2" />
           <path d="M20 44 L44 20" stroke="#fef08a" strokeWidth="3" />
           <circle cx="32" cy="32" r="5" fill="#f59e0b" />
         </svg>
       );

     case 'spider-man':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#991b1b" stroke="#3b82f6" strokeWidth="2" />
           <path d="M12 32 Q32 12 52 32 Q32 52 12 32" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
           <circle cx="32" cy="32" r="5" fill="#3b82f6" />
         </svg>
       );

     case 'monica-rambeau':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#713f12" stroke="#facc15" strokeWidth="2" />
           <polygon points="32,12 40,28 56,32 40,36 32,52 24,36 8,32 24,28" fill="#facc15" />
         </svg>
       );

     case 'vision':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#c2410c" stroke="#22c55e" strokeWidth="2" />
           <circle cx="32" cy="24" r="5" fill="#facc15" stroke="#1e293b" strokeWidth="1.5" />
           <rect x="22" y="32" width="20" height="14" rx="4" fill="#15803d" />
         </svg>
       );

     case 'wolverine':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#78350f" stroke="#facc15" strokeWidth="2" />
           <path d="M22 16 L22 48 M32 16 L32 48 M42 16 L42 48" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
         </svg>
       );

     case 'deadpool':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#7f1d1d" stroke="#0f172a" strokeWidth="2" />
           <circle cx="24" cy="32" r="7" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
           <circle cx="40" cy="32" r="7" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
         </svg>
       );

     case 'hela':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
           <path d="M16 36 L12 14 L24 24 L32 10 L40 24 L52 14 L48 36 Z" fill="#022c22" stroke="#34d399" strokeWidth="1.5" />
         </svg>
       );

     case 'odin':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#78350f" stroke="#facc15" strokeWidth="2" />
           <path d="M22 20 L42 20 L32 48 Z" fill="#facc15" />
           <circle cx="32" cy="20" r="4" fill="#fef08a" />
         </svg>
       );

     case 'loki-normal':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#14532d" stroke="#facc15" strokeWidth="2" />
           <path d="M18 42 L24 16 L32 28 L40 16 L46 42 Z" fill="#facc15" stroke="#1e293b" strokeWidth="1.5" />
         </svg>
       );

     case 'storm':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#0369a1" stroke="#e2e8f0" strokeWidth="2" />
           <path d="M32 14 L26 30 L38 30 L28 50" stroke="#facc15" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
         </svg>
       );

     case 'jean-grey':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#9a3412" stroke="#f97316" strokeWidth="2" />
           <path d="M16 42 C20 24 44 24 48 42 C40 30 24 30 16 42 Z" fill="#facc15" />
         </svg>
       );

     case 'knull':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#09090b" stroke="#dc2626" strokeWidth="2.2" />
           <circle cx="32" cy="32" r="14" fill="none" stroke="#dc2626" strokeWidth="2.4" strokeDasharray="10 4" />
           <path
             d="M32 16 C40 16 46 23 43 32 C41 38 35 41 29 39 C23 37 21 31 24 26 C27 22 33 21 36 25 C39 29 36 34 32 33"
             fill="none"
             stroke="#ef4444"
             strokeWidth="3"
             strokeLinecap="round"
           />
           <path d="M22 44 L32 36 L42 44 L32 50 Z" fill="#dc2626" />
         </svg>
       );

     case 'venom':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="23" fill="#020617" stroke="#e2e8f0" strokeWidth="2.2" />
           <ellipse cx="32" cy="30" rx="6" ry="9" fill="#f8fafc" />
           <ellipse cx="32" cy="40" rx="4.5" ry="6" fill="#f8fafc" />
           <path
             d="M27 27 L17 18 L20 26 M26 32 L14 29 L18 35 M27 36 L16 44 L22 42 M37 27 L47 18 L44 26 M38 32 L50 29 L46 35 M37 36 L48 44 L42 42"
             fill="none"
             stroke="#f8fafc"
             strokeWidth="2.4"
             strokeLinecap="round"
             strokeLinejoin="round"
           />
         </svg>
       );

     case 'infinity-ultron':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="24" fill="#1e1b4b" stroke="#f59e0b" strokeWidth="2" />
           {/* Vibranium-gold Ultron helmet + Mind Stone brow crest */}
           <path d="M18 22 L32 10 L46 22 L43 44 L32 52 L21 44 Z" fill="#cbd5e1" stroke="#f59e0b" strokeWidth="1.8" strokeLinejoin="round" />
           <polygon points="32,14 35,20 32,26 29,20" fill="#facc15" stroke="#ffffff" strokeWidth="0.9" />
           {/* Glowing red-gold Ultron eyes & mouth grill */}
           <polygon points="22,28 29,31 24,33" fill="#ef4444" />
           <polygon points="42,28 35,31 40,33" fill="#ef4444" />
           <path d="M25 39 H39 L36 45 H28 Z" fill="#0f172a" stroke="#f59e0b" strokeWidth="1" />
           {/* Five Infinity Stones orbiting chestplate arc */}
           <circle cx="15" cy="42" r="2.6" fill="#a855f7" stroke="#fff" strokeWidth="0.8" />
           <circle cx="22" cy="50" r="2.6" fill="#38bdf8" stroke="#fff" strokeWidth="0.8" />
           <circle cx="32" cy="53" r="2.6" fill="#ef4444" stroke="#fff" strokeWidth="0.8" />
           <circle cx="42" cy="50" r="2.6" fill="#f97316" stroke="#fff" strokeWidth="0.8" />
           <circle cx="49" cy="42" r="2.6" fill="#22c55e" stroke="#fff" strokeWidth="0.8" />
         </svg>
       );

     case 'infinity-ultron-cosmic':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <defs>
             <radialGradient id={`${uid}-iu-nova`} cx="50%" cy="50%" r="54%">
               <stop offset="0%" stopColor="#ffffff" />
               <stop offset="40%" stopColor="#fbbf24" />
               <stop offset="78%" stopColor="#ea580c" />
               <stop offset="100%" stopColor="#0f172a" />
             </radialGradient>
           </defs>
           <circle cx="32" cy="32" r="24" fill={`url(#${uid}-iu-nova)`} stroke="#fde047" strokeWidth="2" />
           {/* Supernova star rays */}
           <polygon
             points="32,5 36,24 54,14 40,29 59,32 40,35 54,50 36,40 32,59 28,40 10,50 24,35 5,32 24,29 10,14 28,24"
             fill="rgba(255,255,255,0.42)"
           />
           <path d="M23 23 L32 15 L41 23 L39 40 L32 46 L25 40 Z" fill="#1e293b" stroke="#fde047" strokeWidth="1.6" />
           <polygon points="32,18 34.5,23 32,27 29.5,23" fill="#facc15" />
           <polygon points="25,29 30,31.5 26,33" fill="#38bdf8" />
           <polygon points="39,29 34,31.5 38,33" fill="#38bdf8" />
         </svg>
       );

     case 'thanos-snap':
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <defs>
             <linearGradient id={`${uid}-gauntlet`} x1="0" y1="0" x2="1" y2="1">
               <stop offset="0%" stopColor="#fef08a" />
               <stop offset="55%" stopColor="#f59e0b" />
               <stop offset="100%" stopColor="#92400e" />
             </linearGradient>
           </defs>
           <circle cx="32" cy="32" r="24" fill="#2e1065" stroke="#facc15" strokeWidth="2" />
           {/* Snap starburst sparks at fingertips */}
           <path d="M18 14 L23 19 M14 23 L20 24 M27 10 L28 16" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" />
           {/* Golden Infinity Gauntlet Silhouette */}
           <path
             d="M22 52 L22 36 L17 29 L21 25 L26 30 L27 18 L31.5 18 L32 29 L35 16 L39.5 17 L38 30 L42 20 L46 22 L43 37 L41 52 Z"
             fill={`url(#${uid}-gauntlet)`}
             stroke="#fef9c3"
             strokeWidth="1.2"
             strokeLinejoin="round"
           />
           {/* Six Infinity Stones */}
           <circle cx="28.5" cy="34" r="2.2" fill="#a855f7" stroke="#fff" strokeWidth="0.7" />
           <circle cx="33.5" cy="33" r="2.2" fill="#38bdf8" stroke="#fff" strokeWidth="0.7" />
           <circle cx="38.5" cy="34" r="2.2" fill="#ef4444" stroke="#fff" strokeWidth="0.7" />
           <circle cx="42.5" cy="36" r="2.1" fill="#f97316" stroke="#fff" strokeWidth="0.7" />
           <circle cx="24" cy="39" r="2.2" fill="#22c55e" stroke="#fff" strokeWidth="0.7" />
           <circle cx="33.5" cy="40.5" r="3" fill="#facc15" stroke="#fff" strokeWidth="0.8" />
         </svg>
       );

     default:
       return (
         <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
           <circle cx="32" cy="32" r="20" fill="#14532d" stroke="#86efac" strokeWidth="2" />
           <circle cx="32" cy="32" r="8" fill="#ecfdf5" />
         </svg>
       );
   }
});

/**
 * Refined chess-role glyphs shown in the corner badge of each piece medallion
 * so players always recognize King, Queen, Rook, Bishop, Knight, and Pawn instantly.
 */
export const ChessRoleGlyph: React.FC<{ type: PieceType; className?: string }> = React.memo(({
  type,
  className = 'w-3 h-3',
}) => {
  switch (type) {
    case 'k':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M10.8 2h2.4v2.8H16v2.1h-2.8v2.2c2.9.6 5.1 2.8 5.1 5.9 0 2.5-1.4 4.3-2.9 5.4V22H8.6v-1.6C7.1 19.3 5.7 17.5 5.7 15c0-3.1 2.2-5.3 5.1-5.9V6.9H8V4.8h2.8V2z" />
        </svg>
      );
    case 'q':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M4.5 18.5L2.5 8.5l5 4 4.5-8.5 4.5 8.5 5-4-2 10h-15zm0 2h15V22h-15v-1.5z" />
        </svg>
      );
    case 'r':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M5 3h3v2.8h2.5V3h3v2.8H16V3h3v5.8l-2 2v7.2l2 2V22H5v-2l2-2v-7.2l-2-2V3z" />
        </svg>
      );
    case 'b':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2a2.4 2.4 0 0 1 2 3.7L16.5 9c1.3 1.8 1.6 4.2.7 6.2L15 19h2v2H7v-2h2l-2.2-3.8c-.9-2-.6-4.4.7-6.2L10 5.7A2.4 2.4 0 0 1 12 2zm0 8.2L9.8 12.4 12 14.6l2.2-2.2L12 10.2z" />
        </svg>
      );
    case 'n':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M17.5 20.5H5.5v-2l3.2-4.2-2.7-1.6c-.7-2 .5-4.7 2.6-6.5L7.8 3l4.2 2c3.7 0 6.2 2.6 6.2 6.2v5l1.1 2.2v2.1h-1.8z" />
        </svg>
      );
    case 'p':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 3.8a3.6 3.6 0 0 1 2.7 6c1.2.8 2 2.2 2 3.7 0 1.5-.7 2.7-1.8 3.5l1.8 3.3H7.3l1.8-3.3c-1.1-.8-1.8-2-1.8-3.5 0-1.5.8-2.9 2-3.7a3.6 3.6 0 0 1 2.7-6z" />
        </svg>
      );
  }
});
