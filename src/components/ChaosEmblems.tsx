import React from 'react';

/**
 * Custom high-contrast SVG emblems for all 39 Chaos Chess characters.
 * Scoped gradient IDs via `uid` ensure zero gradient collisions across medallions.
 */
export function renderChaosHeroEmblem(
  characterId: string,
  uid: string,
  className: string
): React.ReactElement | null {
  switch (characterId) {
    // ===== SPEEDSTERS =====
    case 'chaos-sonic':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-snc`} cx="45%" cy="40%" r="58%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="58%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </radialGradient>
            <linearGradient id={`${uid}-rng`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="24" fill="none" stroke={`url(#${uid}-rng)`} strokeWidth="5" />
          <circle cx="32" cy="32" r="19" fill={`url(#${uid}-snc)`} stroke="#93c5fd" strokeWidth="1.2" />
          <path d="M18 22 L42 15 L36 27 L48 25 L34 36 L44 40 L20 44 L26 32 Z" fill="#1d4ed8" stroke="#e0f2fe" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M22 30 Q30 22 40 28 Q35 34 26 34 Z" fill="#f8fafc" />
          <circle cx="33" cy="29" r="3" fill="#10b981" />
          <circle cx="34" cy="29" r="1.4" fill="#020617" />
        </svg>
      );

    case 'chaos-shadow':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-shd`} cx="50%" cy="42%" r="56%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="48%" stopColor="#450a0a" />
              <stop offset="100%" stopColor="#09090b" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="25" fill={`url(#${uid}-shd)`} stroke="#dc2626" strokeWidth="2.4" />
          <path d="M14 20 L28 24 L20 12 L34 21 L44 10 L38 25 L52 22 L40 34 L48 44 L34 38 L32 52 L26 38 L14 44 L22 32 Z" fill="#09090b" stroke="#ef4444" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="32,20 40,28 36,38 28,38 24,28" fill="#22c55e" stroke="#bbf7d0" strokeWidth="1.5" />
          <polygon points="32,22 37,28 32,33 27,28" fill="#dcfce7" opacity="0.6" />
          <path d="M22 28 L30 30 L28 33 Z M42 28 L34 30 L36 33 Z" fill="#ef4444" />
        </svg>
      );

    case 'chaos-neo-metal-sonic':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-nms`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="45%" stopColor="#1e40af" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="25" fill="#020617" stroke="#3b82f6" strokeWidth="2.2" />
          <path d="M12 24 L28 18 L24 10 L38 18 L52 14 L42 28 L52 38 L38 36 L32 52 L26 36 L14 40 L22 28 Z" fill={`url(#${uid}-nms)`} stroke="#e2e8f0" strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="20" y="25" width="24" height="9" rx="3" fill="#09090b" stroke="#60a5fa" strokeWidth="1.2" />
          <polygon points="23,28 30,29 24,32" fill="#ef4444" />
          <polygon points="41,28 34,29 40,32" fill="#ef4444" />
          <line x1="32" y1="24" x2="32" y2="36" stroke="#facc15" strokeWidth="1.6" />
        </svg>
      );

    // ===== KAIJU =====
    case 'chaos-godzilla':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-gz`} cx="50%" cy="55%" r="55%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#0369a1" />
              <stop offset="100%" stopColor="#0c1524" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="25" fill={`url(#${uid}-gz)`} stroke="#7dd3fc" strokeWidth="2" />
          <path d="M14 46 L18 32 L22 36 L25 18 L30 28 L34 10 L39 27 L44 20 L46 35 L51 33 L49 46 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M26 42 L29 26 L32 32 L34 15 L37 31 L41 25 L42 42 Z" fill="#bae6fd" opacity="0.92" />
          <path d="M16 48 Q32 42 48 48" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'chaos-king-ghidorah':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-kg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="25" fill="#1c1204" stroke="#facc15" strokeWidth="2.2" />
          <path d="M10 38 Q16 18 26 24 Q20 34 16 46 Z M54 38 Q48 18 38 24 Q44 34 48 46 Z" fill={`url(#${uid}-kg)`} stroke="#fef9c3" strokeWidth="1" />
          {/* Three dragon heads */}
          <path d="M32 48 L32 22 M32 42 L18 22 M32 42 L46 22" stroke={`url(#${uid}-kg)`} strokeWidth="5" strokeLinecap="round" fill="none" />
          <polygon points="32,12 37,22 27,22" fill="#facc15" stroke="#fff" strokeWidth="1" />
          <polygon points="15,14 23,21 15,24" fill="#facc15" stroke="#fff" strokeWidth="1" />
          <polygon points="49,14 41,21 49,24" fill="#facc15" stroke="#fff" strokeWidth="1" />
          <path d="M14 22 L10 10 M32 14 L32 7 M50 22 L54 10" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'chaos-destoroyah':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-dst`} cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="52%" stopColor="#881337" />
              <stop offset="100%" stopColor="#1f030d" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="25" fill={`url(#${uid}-dst)`} stroke="#fb7185" strokeWidth="2.2" />
          <path d="M10 30 L24 22 L18 44 Z M54 30 L40 22 L46 44 Z" fill="#4c0519" stroke="#f43f5e" strokeWidth="1.4" />
          <polygon points="32,9 39,28 32,34 25,28" fill="#ffe4e6" stroke="#f43f5e" strokeWidth="1.6" />
          <path d="M22 36 Q32 52 42 36 L36 32 L32 38 L28 32 Z" fill="#180209" stroke="#fda4af" strokeWidth="1.4" />
          <circle cx="27" cy="34" r="2.2" fill="#facc15" />
          <circle cx="37" cy="34" r="2.2" fill="#facc15" />
        </svg>
      );

    case 'chaos-spacegodzilla':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-sgz`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f5d0fe" />
              <stop offset="48%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#3b0764" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="25" fill="#130521" stroke="#c084fc" strokeWidth="2.2" />
          <polygon points="16,44 10,18 22,26 24,44" fill={`url(#${uid}-sgz)`} stroke="#fae8ff" strokeWidth="1.2" />
          <polygon points="48,44 54,18 42,26 40,44" fill={`url(#${uid}-sgz)`} stroke="#fae8ff" strokeWidth="1.2" />
          <polygon points="32,10 38,24 32,32 26,24" fill="#facc15" stroke="#fef9c3" strokeWidth="1.3" />
          <path d="M24 46 L26 30 L32 35 L38 30 L40 46 Z" fill="#312e81" stroke="#e879f9" strokeWidth="1.6" />
          <circle cx="28" cy="38" r="1.8" fill="#f472b6" />
          <circle cx="36" cy="38" r="1.8" fill="#f472b6" />
        </svg>
      );

    // ===== GOD OF WAR =====
    case 'chaos-kratos-gow3':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#1c0a0a" stroke="#ef4444" strokeWidth="2.4" />
          <path d="M18 46 H26 V40 A14 14 0 1 1 38 40 V46 H46 V50 H34 V38 A9 9 0 1 0 30 38 V50 H18 Z" fill="#dc2626" stroke="#fed7aa" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M15 18 L28 32 L18 40" stroke="#f97316" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M49 18 L36 32 L46 40" stroke="#f97316" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'chaos-kratos-ragnarok':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#07131e" stroke="#38bdf8" strokeWidth="2.4" />
          <path d="M18 46 H26 V40 A13 13 0 1 1 38 40 V46 H46 V50 H34 V39 A8 8 0 1 0 30 39 V50 H18 Z" fill="#b91c1c" stroke="#fca5a5" strokeWidth="1.2" />
          {/* Leviathan Axe diagonal */}
          <line x1="20" y1="48" x2="42" y2="14" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
          <path d="M36 12 Q52 14 48 30 Q39 27 34 21 Z" fill="#bae6fd" stroke="#0ea5e9" strokeWidth="1.6" />
          <path d="M41 18 L45 22" stroke="#f8fafc" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    // ===== COMICS & SCI-FI =====
    case 'chaos-spawn':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#050806" stroke="#22c55e" strokeWidth="2.2" />
          <path d="M12 14 L52 50 M52 14 L12 50" stroke="#64748b" strokeWidth="2.4" strokeDasharray="4 3" />
          <path d="M19 20 C19 11 45 11 45 20 L48 44 L32 54 L16 44 Z" fill="#09090b" stroke="#f8fafc" strokeWidth="1.6" />
          <path d="M26 16 L32 28 L38 16" stroke="#f8fafc" strokeWidth="2" fill="none" />
          <polygon points="21,29 30,32 23,37" fill="#4ade80" />
          <polygon points="43,29 34,32 41,37" fill="#4ade80" />
        </svg>
      );

    case 'chaos-the-qu':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-qu`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="55%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="25" fill="#180d03" stroke="#f59e0b" strokeWidth="2" />
          {/* Insectoid wings */}
          <path d="M32 30 Q14 14 10 26 Q16 36 30 34 Z" fill="#fbbf24" opacity="0.65" stroke="#fef3c7" strokeWidth="1" />
          <path d="M32 30 Q50 14 54 26 Q48 36 34 34 Z" fill="#fbbf24" opacity="0.65" stroke="#fef3c7" strokeWidth="1" />
          {/* Elongated alien body & tail */}
          <path d="M32 14 L36 30 L32 44 L39 52" stroke={`url(#${uid}-qu)`} strokeWidth="4.2" strokeLinecap="round" fill="none" />
          <circle cx="32" cy="18" r="5" fill="#0f172a" stroke="#facc15" strokeWidth="1.5" />
          <circle cx="30" cy="17" r="1.4" fill="#ef4444" />
          <circle cx="34" cy="17" r="1.4" fill="#ef4444" />
          <circle cx="32" cy="20" r="1.4" fill="#38bdf8" />
        </svg>
      );

    case 'chaos-homelander':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#1e3a8a" stroke="#facc15" strokeWidth="2.4" />
          <path d="M12 18 L52 18 L46 48 L32 54 L18 48 Z" fill="#991b1b" stroke="#f8fafc" strokeWidth="1.4" />
          <polygon points="32,14 38,24 26,24" fill="#facc15" />
          <circle cx="24" cy="32" r="4" fill="#fef2f2" />
          <circle cx="40" cy="32" r="4" fill="#fef2f2" />
          <path d="M24 32 L10 48 M40 32 L54 48" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M24 32 L10 48 M40 32 L54 48" stroke="#fecaca" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'chaos-omni-man':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#f8fafc" stroke="#dc2626" strokeWidth="3" />
          <circle cx="32" cy="32" r="19" fill="none" stroke="#b91c1c" strokeWidth="2" />
          <circle cx="32" cy="32" r="12" fill="#dc2626" />
          <rect x="14" y="29" width="36" height="6" fill="#f8fafc" />
          <circle cx="32" cy="32" r="6" fill="#991b1b" stroke="#f8fafc" strokeWidth="1.8" />
        </svg>
      );

    // ===== JURASSIC =====
    case 'chaos-rexy':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#1c1209" stroke="#d97706" strokeWidth="2.4" />
          <path d="M16 44 L18 22 L38 14 L50 22 L48 30 L32 30 L42 38 L40 44 L26 38 L22 46 Z" fill="#b45309" stroke="#fef3c7" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M32 30 L35 26 L38 30 L41 26 L44 30" stroke="#fff" strokeWidth="1.6" fill="none" />
          <circle cx="29" cy="21" r="2.2" fill="#facc15" />
          <circle cx="29" cy="21" r="1" fill="#000" />
        </svg>
      );

    case 'chaos-spinosaurus':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#062229" stroke="#14b8a6" strokeWidth="2.2" />
          {/* Iconic massive dorsal sail */}
          <path d="M14 40 Q24 10 42 16 Q48 26 48 40 Z" fill="#0d9488" stroke="#99f6e4" strokeWidth="1.8" />
          <path d="M22 38 V21 M29 38 V15 M36 38 V17 M43 38 V24" stroke="#ccfbf1" strokeWidth="1.6" />
          <path d="M10 42 L54 42 L48 48 L16 48 Z" fill="#991b1b" />
        </svg>
      );

    case 'chaos-indominus-rex':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#18181b" stroke="#e2e8f0" strokeWidth="2.2" />
          <path d="M16 46 L20 22 L40 16 L50 24 L46 31 L31 30 L44 40 L38 46 L26 39 Z" fill="#e2e8f0" stroke="#ef4444" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M18 16 L24 22 L28 14 M34 30 L38 25 L42 30" stroke="#f8fafc" strokeWidth="1.8" fill="none" />
          <circle cx="29" cy="22" r="2.6" fill="#dc2626" />
        </svg>
      );

    case 'chaos-indoraptor':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#050507" stroke="#facc15" strokeWidth="2.2" />
          <path d="M12 46 Q28 32 52 28" stroke="#facc15" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M16 40 L22 22 L44 18 L52 24 L44 30 L28 28 L38 42 Z" fill="#18181b" stroke="#fde047" strokeWidth="1.4" />
          <path d="M22 44 L14 50 M28 44 L22 52" stroke="#facc15" strokeWidth="2" strokeLinecap="round" />
          <circle cx="33" cy="23" r="2.2" fill="#ef4444" />
        </svg>
      );

    case 'chaos-giganotosaurus':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#101c13" stroke="#84cc16" strokeWidth="2.2" />
          <path d="M13 44 L18 28 L24 18 L34 15 L44 20 L52 26 L46 33 L30 31 L42 40 L36 46 L22 40 Z" fill="#3f6212" stroke="#bef264" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M18 32 L22 22 L28 19 L34 17 L40 21" stroke="#facc15" strokeWidth="2" fill="none" />
          <circle cx="31" cy="23" r="2.2" fill="#f97316" />
        </svg>
      );

    case 'chaos-d-rex':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-drx`} cx="50%" cy="38%" r="55%">
              <stop offset="0%" stopColor="#991b1b" />
              <stop offset="60%" stopColor="#270808" />
              <stop offset="100%" stopColor="#090305" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="25" fill={`url(#${uid}-drx)`} stroke="#f87171" strokeWidth="2.2" />
          {/* Bulbous beluga-like mutant skull */}
          <path d="M18 28 Q22 10 38 12 Q48 16 46 28 L52 34 L34 36 L44 44 L24 46 Z" fill="#3f3f46" stroke="#fca5a5" strokeWidth="1.4" />
          {/* Twin gorilla-like extra forelimbs */}
          <path d="M18 34 L10 46 L18 50 M44 34 L54 46 L46 50" stroke="#71717a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="34" cy="21" r="2.5" fill="#fef08a" />
          <path d="M36 33 L39 29 L42 33 L45 29" stroke="#fff" strokeWidth="1.4" fill="none" />
        </svg>
      );

    // ===== KAIJU / NORSE / STAR WARS REPLACEMENTS =====
    case 'chaos-mothra':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#17142b" stroke="#fbbf24" strokeWidth="2.2" />
          <path d="M32 30 Q18 10 8 24 Q14 40 30 36 Z" fill="#f59e0b" stroke="#fde68a" strokeWidth="1.4" />
          <path d="M32 30 Q46 10 56 24 Q50 40 34 36 Z" fill="#f59e0b" stroke="#fde68a" strokeWidth="1.4" />
          <circle cx="18" cy="25" r="4" fill="#38bdf8" stroke="#fef08a" strokeWidth="1.2" />
          <circle cx="46" cy="25" r="4" fill="#38bdf8" stroke="#fef08a" strokeWidth="1.2" />
          <ellipse cx="32" cy="34" rx="4.5" ry="12" fill="#fef3c7" stroke="#b45309" strokeWidth="1.2" />
          <path d="M29 22 L25 14 M35 22 L39 14" stroke="#fde047" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'chaos-kong':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#1b1108" stroke="#d97706" strokeWidth="2.2" />
          <path d="M20 48 L22 28 Q32 20 42 28 L44 48 Z" fill="#57534e" stroke="#a8a29e" strokeWidth="1.3" />
          <path d="M26 28 Q32 24 38 28 L36 38 L28 38 Z" fill="#292524" />
          <circle cx="29" cy="30" r="1.7" fill="#fef08a" />
          <circle cx="35" cy="30" r="1.7" fill="#fef08a" />
          {/* Charged Godzilla-plate Battle Axe */}
          <line x1="16" y1="50" x2="48" y2="16" stroke="#a16207" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M36 16 L50 12 L46 28 L38 22 Z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.4" />
        </svg>
      );

    case 'chaos-mechagodzilla':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#12141a" stroke="#ef4444" strokeWidth="2.2" />
          <path d="M18 46 L22 18 L42 16 L46 32 L34 34 L44 46 Z" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="18,24 12,18 22,19" fill="#94a3b8" />
          <rect x="28" y="21" width="12" height="4.5" rx="1.5" fill="#ef4444" />
          <line x1="40" y1="23.5" x2="56" y2="23.5" stroke="#fca5a5" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M22 36 L34 36" stroke="#ef4444" strokeWidth="2" />
        </svg>
      );

    case 'chaos-odin-gow':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#0d0e1c" stroke="#818cf8" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="16" fill="none" stroke="#c084fc" strokeWidth="1.4" strokeDasharray="4 3" />
          {/* Gungnir spear + Ravens */}
          <line x1="32" y1="10" x2="32" y2="54" stroke="#fde047" strokeWidth="2.8" strokeLinecap="round" />
          <polygon points="32,7 27,18 37,18" fill="#fef08a" stroke="#a855f7" strokeWidth="1.2" />
          <path d="M14 26 Q22 20 28 28 Q20 30 14 26 Z" fill="#1e1b4b" stroke="#a5b4fc" strokeWidth="1.2" />
          <path d="M50 26 Q42 20 36 28 Q44 30 50 26 Z" fill="#1e1b4b" stroke="#a5b4fc" strokeWidth="1.2" />
        </svg>
      );

    case 'chaos-thor-gow':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#091526" stroke="#38bdf8" strokeWidth="2.2" />
          {/* Mjolnir */}
          <line x1="32" y1="30" x2="32" y2="54" stroke="#92400e" strokeWidth="4.2" strokeLinecap="round" />
          <polygon points="15,17 49,17 52,24 49,31 15,31 12,24" fill="#64748b" stroke="#bae6fd" strokeWidth="1.5" />
          <path d="M22 20 L30 24 L25 28 M42 20 L35 24 L40 28" stroke="#38bdf8" strokeWidth="1.8" fill="none" />
        </svg>
      );

    case 'chaos-luke-skywalker':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#051c10" stroke="#22c55e" strokeWidth="2.2" />
          <line x1="16" y1="48" x2="26" y2="38" stroke="#94a3b8" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="25" y1="39" x2="49" y2="15" stroke="#22c55e" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
          <line x1="25" y1="39" x2="49" y2="15" stroke="#dcfce7" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="32" cy="32" r="18" fill="none" stroke="#86efac" strokeWidth="1" strokeDasharray="3 4" opacity="0.7" />
        </svg>
      );

    case 'chaos-ahsoka':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#0c1524" stroke="#e2e8f0" strokeWidth="2.2" />
          <line x1="14" y1="46" x2="48" y2="18" stroke="#f8fafc" strokeWidth="4.2" strokeLinecap="round" />
          <line x1="50" y1="46" x2="16" y2="18" stroke="#bae6fd" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M24 14 Q32 22 40 14 L44 30 L32 24 L20 30 Z" fill="#f97316" stroke="#fed7aa" strokeWidth="1.2" opacity="0.9" />
        </svg>
      );

    case 'chaos-kylo-ren':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#09090b" stroke="#dc2626" strokeWidth="2.2" />
          {/* Crossguard saber */}
          <line x1="32" y1="11" x2="32" y2="42" stroke="#ef4444" strokeWidth="4.4" strokeLinecap="round" />
          <line x1="32" y1="11" x2="32" y2="42" stroke="#fecaca" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="18" y1="42" x2="46" y2="42" stroke="#ef4444" strokeWidth="3.6" strokeLinecap="round" />
          <rect x="29" y="40" width="6" height="14" rx="1.5" fill="#3f3f46" stroke="#94a3b8" strokeWidth="1" />
        </svg>
      );

    // ===== MYTH / DEATH =====
    case 'chaos-grim-reaper':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#09090b" stroke="#94a3b8" strokeWidth="2.2" />
          <path d="M16 20 Q34 8 52 18 Q36 22 24 30 Z" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.2" />
          <line x1="20" y1="18" x2="44" y2="52" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M22 48 C22 30 42 30 42 48" fill="#18181b" stroke="#64748b" strokeWidth="1.4" />
          <circle cx="29" cy="36" r="2" fill="#f87171" />
          <circle cx="35" cy="36" r="2" fill="#f87171" />
        </svg>
      );

    case 'chaos-hydra':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#05211a" stroke="#10b981" strokeWidth="2.2" />
          <path d="M32 50 Q24 38 18 24 M32 50 L32 16 M32 50 Q40 38 46 24" stroke="#059669" strokeWidth="4.6" strokeLinecap="round" fill="none" />
          <polygon points="32,10 38,20 26,20" fill="#6ee7b7" />
          <polygon points="15,16 23,22 16,27" fill="#6ee7b7" />
          <polygon points="49,16 41,22 48,27" fill="#6ee7b7" />
          <path d="M20 48 Q32 42 44 48" stroke="#34d399" strokeWidth="2" fill="none" />
        </svg>
      );

    // ===== ANGRY BIRDS SPACE =====
    case 'chaos-red-space':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#090d1f" stroke="#ef4444" strokeWidth="2.2" />
          <circle cx="32" cy="34" r="16" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.5" />
          <path d="M16 30 L32 24 L48 30 L45 36 L32 32 L19 36 Z" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.2" />
          <polygon points="32,34 40,40 32,45 24,40" fill="#facc15" stroke="#713f12" strokeWidth="1" />
          <path d="M21 24 L32 30 L43 24" stroke="#09090b" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'chaos-chuck-space':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#1c0629" stroke="#e879f9" strokeWidth="2.2" />
          <polygon points="32,12 50,46 14,46" fill="#a855f7" stroke="#f5d0fe" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M18 32 H46" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
          <path d="M20 32 H44" stroke="#fef08a" strokeWidth="1.6" strokeLinecap="round" />
          <polygon points="32,34 38,42 26,42" fill="#f97316" />
        </svg>
      );

    case 'chaos-bomb-space':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#1a0903" stroke="#f97316" strokeWidth="2.4" />
          <circle cx="32" cy="35" r="15" fill="#18181b" stroke="#fb923c" strokeWidth="1.8" />
          <path d="M32 20 Q34 11 40 12" stroke="#facc15" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <circle cx="42" cy="12" r="3.2" fill="#fef08a" stroke="#ef4444" strokeWidth="1.4" />
          <circle cx="32" cy="35" r="6" fill="none" stroke="#f97316" strokeWidth="2" strokeDasharray="3 2" />
          <path d="M24 30 L32 34 L40 30" stroke="#f8fafc" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );

    // ===== STAR WARS =====
    case 'chaos-anakin':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#071529" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="16" y1="48" x2="26" y2="38" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <line x1="25" y1="39" x2="48" y2="14" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
          <line x1="25" y1="39" x2="48" y2="14" stroke="#f0f9ff" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="48" cy="14" r="3.2" fill="#e0f2fe" />
        </svg>
      );

    case 'chaos-obi-wan':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#081a2b" stroke="#60a5fa" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="19" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1="32" y1="50" x2="32" y2="36" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
          <line x1="32" y1="36" x2="32" y2="12" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" />
          <line x1="32" y1="36" x2="32" y2="12" stroke="#e0f2fe" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'chaos-darth-vader':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#09090b" stroke="#dc2626" strokeWidth="2.4" />
          <path d="M16 48 L18 26 C18 14 46 14 46 26 L48 48 L38 44 L32 50 L26 44 Z" fill="#18181b" stroke="#64748b" strokeWidth="1.6" />
          <path d="M22 30 Q26 26 30 30 Q26 34 22 30 Z M42 30 Q38 26 34 30 Q38 34 42 30 Z" fill="#09090b" stroke="#ef4444" strokeWidth="1.2" />
          <polygon points="32,33 38,44 26,44" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
          <line x1="12" y1="50" x2="52" y2="14" stroke="#ef4444" strokeWidth="3.5" opacity="0.85" strokeLinecap="round" />
          <line x1="12" y1="50" x2="52" y2="14" stroke="#fecaca" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'chaos-darth-sidious':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#0d071c" stroke="#a855f7" strokeWidth="2.2" />
          <path d="M16 50 C14 26 22 10 32 10 C42 10 50 26 48 50" fill="#111827" stroke="#6d28d9" strokeWidth="1.6" />
          <path d="M12 24 L26 30 L18 36 L30 42" stroke="#c084fc" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M52 24 L38 30 L46 36 L34 42" stroke="#c084fc" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="28" cy="24" r="2" fill="#facc15" />
          <circle cx="36" cy="24" r="2" fill="#facc15" />
        </svg>
      );

    case 'chaos-darth-maul':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#120404" stroke="#dc2626" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="16" fill="#b91c1c" stroke="#09090b" strokeWidth="2" />
          <path d="M22 20 L32 32 L42 20 M20 32 H44 M24 44 L32 36 L40 44" stroke="#09090b" strokeWidth="3.2" fill="none" />
          {/* Double-bladed lightsaber */}
          <line x1="8" y1="54" x2="56" y2="10" stroke="#ef4444" strokeWidth="4.2" strokeLinecap="round" />
          <line x1="25" y1="38" x2="39" y2="26" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <circle cx="27" cy="29" r="2" fill="#facc15" />
          <circle cx="37" cy="29" r="2" fill="#facc15" />
        </svg>
      );

    case 'chaos-mace-windu':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#1a0729" stroke="#a855f7" strokeWidth="2.2" />
          <line x1="16" y1="48" x2="26" y2="38" stroke="#facc15" strokeWidth="5" strokeLinecap="round" />
          <line x1="25" y1="39" x2="48" y2="14" stroke="#a855f7" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="25" y1="39" x2="48" y2="14" stroke="#faf5ff" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'chaos-yoda':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#052110" stroke="#22c55e" strokeWidth="2.2" />
          {/* Iconic silhouette ears */}
          <path d="M8 26 L22 28 L20 34 Z M56 26 L42 28 L44 34 Z" fill="#4ade80" stroke="#14532d" strokeWidth="1.2" />
          <circle cx="32" cy="32" r="11" fill="#22c55e" stroke="#bbf7d0" strokeWidth="1.2" />
          <line x1="20" y1="50" x2="44" y2="14" stroke="#4ade80" strokeWidth="4.2" strokeLinecap="round" />
          <line x1="20" y1="50" x2="44" y2="14" stroke="#ecfdf5" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    default:
      return null;
  }
}
