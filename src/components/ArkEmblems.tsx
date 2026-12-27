import React from 'react';
import { ARK_META, ARK_ROSTER, ArkAnatomyGroup } from '../game/arkRoster';

/**
 * Richly detailed, distinct vector emblems for all 136 ARK: Survival Evolved & Ascended creatures.
 * Uses signature bespoke silhouettes for bosses/titans/wyverns/headliners + anatomy-specific
 * species portraits parameterized by each creature's authentic ARK palette.
 */
export function renderArkHeroEmblem(
  characterId: string,
  uid: string,
  className = 'w-full h-full'
): React.ReactElement | null {
  switch (characterId) {
    // ===== TRANSPORTED 8 ARK ICONS =====
    case 'ark-king-titan':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-kt`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e879f9" />
              <stop offset="50%" stopColor="#7e22ce" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="25" fill="#0d0417" stroke="#d946ef" strokeWidth="2.4" />
          <path d="M14 48 L12 24 L22 30 L26 10 L32 22 L38 10 L42 30 L52 24 L50 48 Z" fill={`url(#${uid}-kt)`} stroke="#f5d0fe" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="32" cy="36" r="5" fill="#f0abfc" stroke="#fff" strokeWidth="1.2" />
          <path d="M24 28 L29 30 M40 28 L35 30" stroke="#fef08a" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'ark-phoenix':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#2a0d04" stroke="#facc15" strokeWidth="2.2" />
          <path d="M8 28 Q20 12 32 26 Q44 12 56 28 Q42 36 32 32 Q22 36 8 28 Z" fill="#f97316" stroke="#fef08a" strokeWidth="1.4" />
          <path d="M32 14 Q38 24 32 48 Q26 24 32 14 Z" fill="#fde047" />
          <path d="M22 44 L32 52 L42 44" stroke="#fb923c" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'ark-dragon':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#1c0a04" stroke="#f97316" strokeWidth="2.2" />
          <path d="M10 34 L22 14 L32 26 L42 14 L54 34 L42 32 L32 48 L22 32 Z" fill="#b91c1c" stroke="#fdba74" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M28 28 L32 18 L36 28 L32 38 Z" fill="#facc15" />
        </svg>
      );

    case 'ark-fire-wyvern':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#240b03" stroke="#fb923c" strokeWidth="2.2" />
          <path d="M32 10 Q48 26 42 42 Q32 52 22 42 Q16 26 32 10 Z" fill="#ea580c" stroke="#fed7aa" strokeWidth="1.4" />
          <path d="M32 20 Q40 30 36 42 Q32 46 28 42 Q24 30 32 20 Z" fill="#fef08a" />
          <path d="M12 24 L24 30 M52 24 L40 30" stroke="#fdba74" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'ark-ice-wyvern':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#082032" stroke="#7dd3fc" strokeWidth="2.2" />
          <path d="M32 10 V54 M10 32 H54 M17 17 L47 47 M47 17 L17 47" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
          <polygon points="32,20 42,32 32,44 22,32" fill="#38bdf8" stroke="#f0f9ff" strokeWidth="1.5" />
        </svg>
      );

    case 'ark-lightning-wyvern':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#171033" stroke="#c084fc" strokeWidth="2.2" />
          <polygon points="37,9 18,34 31,34 26,55 46,28 33,28" fill="#a855f7" stroke="#f5d0fe" strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="35,16 24,31 32,31 29,46 40,31 32,31" fill="#e0f2fe" />
        </svg>
      );

    case 'ark-poison-wyvern':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#0a1f0a" stroke="#84cc16" strokeWidth="2.2" />
          <path d="M32 12 C20 26 16 34 16 40 A16 16 0 0 0 48 40 C48 34 44 26 32 12 Z" fill="#4d7c0f" stroke="#bef264" strokeWidth="1.6" />
          <circle cx="27" cy="39" r="3" fill="#d9f99d" />
          <circle cx="37" cy="34" r="2" fill="#d9f99d" />
          <circle cx="34" cy="45" r="2.4" fill="#d9f99d" />
        </svg>
      );

    case 'ark-mosasaurus':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#041c2c" stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M8 38 Q20 26 32 34 Q44 42 56 30 L56 50 L8 50 Z" fill="#0284c7" opacity="0.8" />
          <path d="M16 32 Q32 14 48 26 L36 30 L46 36 Q30 34 16 32 Z" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.4" />
          <path d="M34 26 L38 22 L42 26" stroke="#0f172a" strokeWidth="1.6" fill="none" />
        </svg>
      );

    // ===== SIGNATURE ARK BOSSES & APEX CREATURES =====
    case 'ark-yutyrannus':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#18202c" stroke="#f59e0b" strokeWidth="2.2" />
          {/* Feathered snow-mane crest */}
          <path d="M12 46 L16 26 L22 30 L24 14 L32 22 L38 14 L46 22 L52 28 L38 33 L48 40 L34 45 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M32 26 L44 27 L38 32" fill="#f59e0b" />
          <circle cx="36" cy="24" r="2" fill="#f59e0b" />
          <path d="M14 44 L22 38 M17 48 L26 42" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'ark-giganotosaurus':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#141e09" stroke="#84cc16" strokeWidth="2.2" />
          <path d="M14 48 L18 22 L44 16 L54 24 L36 30 L50 38 L34 42 L26 48 Z" fill="#4d7c0f" stroke="#bef264" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="38" cy="22" r="2.6" fill="#ef4444" />
          <path d="M36 30 L39 26 L42 30 L45 26 L48 30 M38 38 L41 34 L44 38 L47 34" stroke="#fff" strokeWidth="1.3" fill="none" />
        </svg>
      );

    case 'ark-shadowmane':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#071324" stroke="#06b6d4" strokeWidth="2.2" />
          {/* Lionfish venomous spines + glowing feline mask */}
          <path d="M12 24 L22 28 L16 14 L26 22 L32 10 L38 22 L48 14 L42 28 L52 24 L42 46 L32 50 L22 46 Z" fill="#164e63" stroke="#67e8f9" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M25 32 L30 34 M39 32 L34 34" stroke="#c084fc" strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="32,36 29,42 35,42" fill="#22d3ee" />
        </svg>
      );

    case 'ark-rock-drake':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#130b24" stroke="#a855f7" strokeWidth="2.2" />
          {/* Feathered crest plumes */}
          <path d="M12 22 L28 24 L18 14 L34 22 L26 12 L42 26 L52 34 L36 38 L22 48 Z" fill="#6d28d9" stroke="#5eead4" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="38" cy="29" r="2.2" fill="#2dd4bf" />
          <path d="M18 32 Q26 40 36 42" stroke="#2dd4bf" strokeWidth="2" fill="none" />
        </svg>
      );

    case 'ark-reaper':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#12061e" stroke="#a3e635" strokeWidth="2.2" />
          <path d="M16 26 Q32 10 52 24 L42 34 L50 40 L30 42 L20 48 Z" fill="#3b0764" stroke="#c084fc" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M40 33 L44 29 L48 33" stroke="#a3e635" strokeWidth="1.8" fill="none" />
          <path d="M18 44 Q12 30 22 18" stroke="#a3e635" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'ark-broodmother':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#0d1706" stroke="#a3e635" strokeWidth="2.2" />
          <path d="M22 28 L10 18 M20 34 L8 34 M22 40 L12 48 M42 28 L54 18 M44 34 L56 34 M42 40 L52 48" stroke="#84cc16" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="32" cy="36" rx="11" ry="13" fill="#365314" stroke="#bef264" strokeWidth="1.5" />
          <circle cx="28" cy="24" r="2.2" fill="#d9f99d" />
          <circle cx="36" cy="24" r="2.2" fill="#d9f99d" />
          <circle cx="32" cy="21" r="1.8" fill="#d9f99d" />
        </svg>
      );

    case 'ark-megapithecus':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2.2" />
          <path d="M18 48 L16 30 Q32 14 48 30 L46 48 Z" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.4" />
          <path d="M24 28 Q32 22 40 28 L38 40 L26 40 Z" fill="#334155" />
          <circle cx="28" cy="31" r="2" fill="#38bdf8" />
          <circle cx="36" cy="31" r="2" fill="#38bdf8" />
          <path d="M28 24 L32 18 L36 24" stroke="#38bdf8" strokeWidth="1.8" fill="none" />
        </svg>
      );

    case 'ark-overseer':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#061224" stroke="#38bdf8" strokeWidth="2.2" />
          <polygon points="32,9 46,24 42,48 32,55 22,48 18,24" fill="#0f172a" stroke="#7dd3fc" strokeWidth="1.6" />
          <circle cx="32" cy="30" r="8" fill="#0284c7" stroke="#e0f2fe" strokeWidth="1.5" />
          <circle cx="32" cy="30" r="3" fill="#ffffff" />
          <path d="M14 20 L20 28 M50 20 L44 28 M14 42 L22 38 M50 42 L42 38" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'ark-rockwell':
    case 'ark-rockwell-prime':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#170624" stroke="#e879f9" strokeWidth="2.2" />
          <path d="M14 46 Q20 34 26 42 M50 46 Q44 34 38 42 M16 20 Q24 28 28 22 M48 20 Q40 28 36 22" stroke="#c026d3" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <circle cx="32" cy="32" r="10" fill="#701a75" stroke="#f5d0fe" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="4" fill="#f0abfc" />
        </svg>
      );

    case 'ark-oasisaur':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#071f24" stroke="#2dd4bf" strokeWidth="2.2" />
          {/* Floating island-turtle with glowing desert palm crest */}
          <ellipse cx="32" cy="38" rx="18" ry="8" fill="#0f766e" stroke="#99f6e4" strokeWidth="1.4" />
          <path d="M18 35 Q32 18 46 35 Z" fill="#a16207" stroke="#fde68a" strokeWidth="1.2" />
          <path d="M32 28 V16 M32 16 Q24 12 20 18 M32 16 Q40 12 44 18" stroke="#22c55e" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );

    default:
      break;
  }

  // Anatomy-group parametric renderer so ALL 136 ARK species look crisp, distinct, and true to species!
  const char = ARK_ROSTER[characterId];
  const meta = ARK_META[characterId];
  if (!char || !meta) return null;

  const p1 = char.accent;
  const p2 = char.accentSecondary ?? '#f8fafc';
  const anatomy: ArkAnatomyGroup = meta.anatomy;

  const renderShape = () => {
    switch (anatomy) {
      case 'titan':
        return (
          <>
            <path d="M14 48 L16 20 L25 28 L32 11 L39 28 L48 20 L50 48 Z" fill={p1} stroke={p2} strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="32" cy="34" r="5" fill={p2} />
            <path d="M24 26 L29 29 M40 26 L35 29" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      case 'wyvern':
      case 'drake':
        return (
          <>
            <path d="M10 24 L24 28 L32 12 L40 28 L54 24 L42 40 L32 50 L22 40 Z" fill={p1} stroke={p2} strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M27 28 L32 22 L37 28 L32 39 Z" fill={p2} />
            <circle cx="28" cy="27" r="1.6" fill="#fff" />
            <circle cx="36" cy="27" r="1.6" fill="#fff" />
          </>
        );
      case 'dragon':
      case 'phoenix':
        return (
          <>
            <path d="M9 32 L22 14 L32 25 L42 14 L55 32 L40 34 L32 50 L24 34 Z" fill={p1} stroke={p2} strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="32,16 36,28 32,38 28,28" fill={p2} />
          </>
        );
      case 'theropod':
        return (
          <>
            <path d="M16 48 L20 22 L44 16 L52 24 L36 30 L48 38 L32 42 L26 48 Z" fill={p1} stroke={p2} strokeWidth="1.4" strokeLinejoin="round" />
            <circle cx="37" cy="22" r="2.2" fill={p2} />
            <path d="M36 30 L40 27 L44 30 L48 27" stroke="#fff" strokeWidth="1.4" fill="none" />
          </>
        );
      case 'spino':
        return (
          <>
            <path d="M12 42 Q26 10 42 26 L54 24 L44 34 L50 38 L24 44 Z" fill={p1} stroke={p2} strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M20 34 Q28 16 36 28" stroke={p2} strokeWidth="2.4" fill="none" />
            <circle cx="43" cy="27" r="1.8" fill="#fef08a" />
          </>
        );
      case 'raptor':
        return (
          <>
            <path d="M18 46 L22 24 L44 18 L52 25 L36 32 L28 46 Z" fill={p1} stroke={p2} strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M30 40 C38 38 44 42 46 50" stroke={p2} strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <circle cx="40" cy="23" r="2" fill="#fef08a" />
          </>
        );
      case 'croc':
        return (
          <>
            <path d="M12 38 L22 26 L52 26 L44 35 L52 40 L20 44 Z" fill={p1} stroke={p2} strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M28 35 L32 31 L36 35 L40 31 L44 35 L48 31" stroke="#fff" strokeWidth="1.4" fill="none" />
            <circle cx="29" cy="28" r="2" fill={p2} />
          </>
        );
      case 'sauropod':
        return (
          <>
            <path d="M14 48 Q16 34 28 34 L38 14 L48 16 L40 34 L48 48 Z" fill={p1} stroke={p2} strokeWidth="1.4" strokeLinejoin="round" />
            <circle cx="42" cy="17" r="1.8" fill={p2} />
            <path d="M12 46 Q24 42 36 46" stroke={p2} strokeWidth="2" fill="none" />
          </>
        );
      case 'ceratops':
        return (
          <>
            <path d="M16 42 Q20 14 36 18 Q44 26 52 34 L38 42 L20 46 Z" fill={p1} stroke={p2} strokeWidth="1.5" strokeLinejoin="round" />
            <line x1="36" y1="22" x2="54" y2="16" stroke={p2} strokeWidth="2.6" strokeLinecap="round" />
            <line x1="44" y1="30" x2="54" y2="26" stroke={p2} strokeWidth="2" strokeLinecap="round" />
            <circle cx="35" cy="28" r="2" fill="#fff" />
          </>
        );
      case 'stego':
        return (
          <>
            <polygon points="18,32 24,18 30,30 34,14 40,28 46,18 48,34" fill={p2} />
            <path d="M14 42 Q32 24 50 38 L46 46 L18 46 Z" fill={p1} stroke={p2} strokeWidth="1.4" />
          </>
        );
      case 'ankylo':
        return (
          <>
            <path d="M14 42 Q32 20 50 36 L44 46 L18 46 Z" fill={p1} stroke={p2} strokeWidth="1.6" />
            <polygon points="22,28 26,20 30,28" fill={p2} />
            <polygon points="32,26 36,18 40,26" fill={p2} />
            <circle cx="14" cy="42" r="5" fill={p2} stroke={p1} strokeWidth="1.4" />
          </>
        );
      case 'flyer':
      case 'bat':
        return (
          <>
            <path d="M8 28 Q20 14 32 28 Q44 14 56 28 L42 36 L32 48 L22 36 Z" fill={p1} stroke={p2} strokeWidth="1.4" strokeLinejoin="round" />
            <polygon points="32,16 36,28 28,28" fill={p2} />
            <circle cx="32" cy="29" r="2" fill="#fff" />
          </>
        );
      case 'mammal-predator':
        return (
          <>
            <polygon points="18,24 22,12 29,20 35,20 42,12 46,24 42,42 32,48 22,42" fill={p1} stroke={p2} strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M26 38 L28 45 M38 38 L36 45" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="27" cy="28" r="2" fill={p2} />
            <circle cx="37" cy="28" r="2" fill={p2} />
          </>
        );
      case 'bear-sloth':
      case 'ape':
        return (
          <>
            <path d="M18 48 L18 28 Q32 14 46 28 L46 48 Z" fill={p1} stroke={p2} strokeWidth="1.4" />
            <circle cx="21" cy="22" r="5" fill={p1} stroke={p2} strokeWidth="1.2" />
            <circle cx="43" cy="22" r="5" fill={p1} stroke={p2} strokeWidth="1.2" />
            <circle cx="28" cy="30" r="2" fill={p2} />
            <circle cx="36" cy="30" r="2" fill={p2} />
          </>
        );
      case 'mammal-tank':
        return (
          <>
            <path d="M16 44 Q18 20 36 22 L50 28 L46 44 Z" fill={p1} stroke={p2} strokeWidth="1.5" />
            <path d="M44 28 Q52 20 50 14 M38 26 Q44 18 42 12" stroke={p2} strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <circle cx="40" cy="29" r="2" fill="#fef08a" />
          </>
        );
      case 'golem':
        return (
          <>
            <polygon points="18,46 16,24 28,14 40,14 48,26 46,46" fill={p1} stroke={p2} strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M24 28 L30 30 M40 28 L34 30" stroke="#fde047" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M26 38 L32 35 L38 38" stroke={p2} strokeWidth="2" fill="none" />
          </>
        );
      case 'arachnid':
        return (
          <>
            <path d="M22 28 L10 18 M20 34 L8 34 M22 40 L12 48 M42 28 L54 18 M44 34 L56 34 M42 40 L52 48" stroke={p2} strokeWidth="2.3" strokeLinecap="round" />
            <ellipse cx="32" cy="35" rx="10" ry="12" fill={p1} stroke={p2} strokeWidth="1.4" />
            <circle cx="29" cy="25" r="2" fill="#fff" />
            <circle cx="35" cy="25" r="2" fill="#fff" />
          </>
        );
      case 'serpent':
        return (
          <>
            <path d="M22 48 Q16 32 32 24 Q44 18 36 12" stroke={p1} strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M22 48 Q16 32 32 24 Q44 18 36 12" stroke={p2} strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" fill="none" />
            <polygon points="32,10 44,15 36,23" fill={p1} stroke={p2} strokeWidth="1.3" />
          </>
        );
      case 'ocean-leviathan':
        return (
          <>
            <path d="M12 36 Q26 16 48 26 L38 32 L48 38 Q28 42 12 36 Z" fill={p1} stroke={p2} strokeWidth="1.5" />
            <polygon points="26,22 30,12 36,22" fill={p2} />
            <circle cx="38" cy="27" r="2" fill="#fff" />
          </>
        );
      case 'squid':
        return (
          <>
            <ellipse cx="32" cy="24" rx="11" ry="13" fill={p1} stroke={p2} strokeWidth="1.5" />
            <path d="M22 34 Q18 46 14 50 M28 36 Q26 48 24 52 M36 36 Q38 48 40 52 M42 34 Q46 46 50 50" stroke={p2} strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <circle cx="28" cy="25" r="2" fill="#fef08a" />
            <circle cx="36" cy="25" r="2" fill="#fef08a" />
          </>
        );
      case 'crab-turtle':
        return (
          <>
            <ellipse cx="32" cy="34" rx="16" ry="11" fill={p1} stroke={p2} strokeWidth="1.6" />
            <path d="M16 26 L10 16 L18 18 M48 26 L54 16 L46 18 M16 40 L10 48 M48 40 L54 48" stroke={p2} strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </>
        );
      case 'tek':
        return (
          <>
            <polygon points="32,12 46,24 44,44 32,50 20,44 18,24" fill="#0f172a" stroke={p1} strokeWidth="1.8" />
            <polygon points="32,20 40,29 32,38 24,29" fill={p1} stroke={p2} strokeWidth="1.2" />
            <circle cx="32" cy="29" r="3" fill="#ffffff" />
          </>
        );
    }
  };

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-ark`} cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor={p1} stopOpacity="0.34" />
          <stop offset="100%" stopColor="#070a0f" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="25" fill={`url(#${uid}-ark)`} stroke={p1} strokeWidth="2.2" />
      <circle cx="32" cy="32" r="21.5" fill="none" stroke={p2} strokeWidth="0.7" strokeOpacity="0.45" />
      {renderShape()}
    </svg>
  );
}
