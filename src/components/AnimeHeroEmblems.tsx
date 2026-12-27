import React from 'react';

export function renderAnimeHeroEmblem(
  characterId: string,
  uid: string,
  className = 'w-full h-full'
): React.ReactElement | null {
  switch (characterId) {
    case 'anime-goku':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`goku-aura-${uid}`} cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="55%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0f172a" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="29" fill={`url(#goku-aura-${uid})`} stroke="#bae6fd" strokeWidth="2" />
          <path
            d="M15 39 L10 24 L21 27 L24 12 L32 22 L40 12 L43 27 L54 24 L49 39 Z"
            fill="#f8fafc"
            stroke="#0284c7"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="40" r="10" fill="#fb923c" stroke="#fef08a" strokeWidth="2" />
          <path d="M27 40 L32 34 L37 40 L32 46 Z" fill="#f8fafc" />
        </svg>
      );

    case 'anime-vegeta':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#1e0b36" stroke="#c084fc" strokeWidth="2" />
          <path
            d="M18 44 L16 17 L27 25 L32 10 L37 25 L48 17 L46 44 Z"
            fill="#581c87"
            stroke="#e879f9"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M23 30 L32 38 L41 30 L32 50 Z" fill="#facc15" />
          <circle cx="32" cy="33" r="4" fill="#fff" />
        </svg>
      );

    case 'anime-gohan':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#1f102e" stroke="#e879f9" strokeWidth="2" />
          <path d="M16 42 L24 12 L32 26 L44 10 L48 42 Z" fill="#e2e8f0" stroke="#c084fc" strokeWidth="2" strokeLinejoin="round" />
          <path d="M19 36 L29 36 L26 42 Z" fill="#ef4444" />
          <path d="M45 36 L35 36 L38 42 Z" fill="#ef4444" />
          <path d="M14 48 L50 48" stroke="#f0abfc" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'anime-piccolo':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#14331d" stroke="#fb923c" strokeWidth="2" />
          <path d="M16 24 C16 14 48 14 48 24 L44 48 L20 48 Z" fill="#f97316" stroke="#fde047" strokeWidth="1.8" />
          <path d="M18 19 L46 19 L43 27 L21 27 Z" fill="#f8fafc" />
          <circle cx="32" cy="23" r="3" fill="#ef4444" />
          <path d="M23 36 L32 45 L41 36" fill="none" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'anime-krillin':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#3b1d06" stroke="#facc15" strokeWidth="2" />
          <circle cx="32" cy="34" r="16" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
          <circle cx="28" cy="25" r="1.7" fill="#7c2d12" />
          <circle cx="36" cy="25" r="1.7" fill="#7c2d12" />
          <circle cx="28" cy="30" r="1.7" fill="#7c2d12" />
          <circle cx="36" cy="30" r="1.7" fill="#7c2d12" />
          <circle cx="28" cy="35" r="1.7" fill="#7c2d12" />
          <circle cx="36" cy="35" r="1.7" fill="#7c2d12" />
          <ellipse cx="32" cy="14" rx="20" ry="5" fill="#fef08a" stroke="#f59e0b" strokeWidth="2" />
        </svg>
      );

    case 'anime-android-17':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#06292e" stroke="#22d3ee" strokeWidth="2" />
          <polygon points="32,10 52,22 52,42 32,54 12,42 12,22" fill="#0891b2" fillOpacity="0.32" stroke="#67e8f9" strokeWidth="2.2" />
          <path d="M18 42 C24 34 40 34 46 42 L42 50 L22 50 Z" fill="#f97316" />
          <text x="32" y="34" textAnchor="middle" fill="#ecfeff" fontSize="15" fontWeight="900">17</text>
        </svg>
      );

    case 'anime-android-18':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0c2340" stroke="#38bdf8" strokeWidth="2" />
          <path d="M14 26 Q32 10 50 26 L46 46 Q32 54 18 46 Z" fill="#facc15" fillOpacity="0.24" stroke="#fde047" strokeWidth="2" />
          <path d="M18 32 L46 32" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
          <text x="32" y="42" textAnchor="middle" fill="#e0f2fe" fontSize="16" fontWeight="900">18</text>
        </svg>
      );

    case 'anime-frieza':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0b0818" stroke="#c084fc" strokeWidth="2" />
          <path d="M16 44 C12 28 18 14 32 14 C46 14 52 28 48 44 Z" fill="#1e1b4b" stroke="#a855f7" strokeWidth="2" />
          <ellipse cx="32" cy="24" rx="11" ry="8" fill="#7e22ce" stroke="#e9d5ff" strokeWidth="1.6" />
          <path d="M21 38 L29 36 L25 41 Z" fill="#ef4444" />
          <path d="M43 38 L35 36 L39 41 Z" fill="#ef4444" />
          <circle cx="32" cy="48" r="4" fill="#d8b4fe" />
        </svg>
      );

    case 'anime-naruto':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#3d1e04" stroke="#facc15" strokeWidth="2" />
          <circle cx="32" cy="32" r="20" fill="#f59e0b" fillOpacity="0.28" stroke="#fde047" strokeWidth="2" />
          <path
            d="M32 14 C42 14 48 22 48 32 C48 42 40 48 32 48 C24 48 18 42 18 34 C18 26 24 22 30 22 C36 22 40 26 40 31 C40 36 36 39 32 39"
            fill="none"
            stroke="#fef08a"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path d="M13 28 L21 30 M13 33 L21 33 M13 38 L21 36" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" />
          <path d="M51 28 L43 30 M51 33 L43 33 M51 38 L43 36" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'anime-sasuke':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#181230" stroke="#818cf8" strokeWidth="2" />
          <circle cx="32" cy="32" r="19" fill="#6d28d9" stroke="#c4b5fd" strokeWidth="1.8" />
          <circle cx="32" cy="32" r="14" fill="none" stroke="#1e1b4b" strokeWidth="1.6" />
          <circle cx="32" cy="32" r="9" fill="none" stroke="#1e1b4b" strokeWidth="1.6" />
          <circle cx="32" cy="32" r="4" fill="#1e1b4b" />
          <circle cx="32" cy="18" r="2.2" fill="#0f172a" />
          <circle cx="44" cy="25" r="2.2" fill="#0f172a" />
          <circle cx="44" cy="39" r="2.2" fill="#0f172a" />
          <circle cx="32" cy="46" r="2.2" fill="#0f172a" />
          <circle cx="20" cy="39" r="2.2" fill="#0f172a" />
          <circle cx="20" cy="25" r="2.2" fill="#0f172a" />
        </svg>
      );

    case 'anime-itachi':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#140709" stroke="#ef4444" strokeWidth="2" />
          <circle cx="32" cy="32" r="20" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.5" />
          <path
            d="M32 32 C28 22 36 12 44 18 C38 22 35 28 32 32 Z M32 32 C42 30 48 42 40 48 C39 41 36 36 32 32 Z M32 32 C26 42 14 40 16 30 C22 32 28 33 32 32 Z"
            fill="#09090b"
          />
          <circle cx="32" cy="32" r="4" fill="#dc2626" stroke="#09090b" strokeWidth="1.5" />
        </svg>
      );

    case 'anime-kakashi':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0c1b2a" stroke="#38bdf8" strokeWidth="2" />
          <path d="M16 26 L36 10 L39 20 L50 15 L44 30 Z" fill="#cbd5e1" />
          <path d="M14 27 L48 22 L46 32 L16 36 Z" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.4" />
          <path d="M16 38 L46 36 L44 52 L18 52 Z" fill="#0f172a" />
          <circle cx="37" cy="37" r="6" fill="#dc2626" stroke="#09090b" strokeWidth="1.5" />
          <line x1="37" y1="24" x2="37" y2="48" stroke="#fca5a5" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'anime-madara':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#1f070a" stroke="#dc2626" strokeWidth="2" />
          <path d="M32 10 C45 10 52 21 50 32 C48 41 40 44 36 46 L36 55 L28 55 L28 46 C24 44 16 41 14 32 C12 21 19 10 32 10 Z" fill="#991b1b" stroke="#f8fafc" strokeWidth="2" />
          <path d="M14 32 L50 32" stroke="#f8fafc" strokeWidth="2" />
          <circle cx="32" cy="24" r="6" fill="#dc2626" stroke="#09090b" strokeWidth="1.6" />
          <circle cx="32" cy="24" r="2" fill="#09090b" />
        </svg>
      );

    case 'anime-hashirama':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#102916" stroke="#4ade80" strokeWidth="2" />
          <path d="M14 48 L50 48 L48 36 L16 36 Z" fill="#78350f" stroke="#d97706" strokeWidth="1.5" />
          <path d="M32 12 C22 20 22 32 32 36 C42 32 42 20 32 12 Z" fill="#22c55e" stroke="#bbf7d0" strokeWidth="1.8" />
          <path d="M21 20 C14 26 16 34 25 36" fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />
          <path d="M43 20 C50 26 48 34 39 36" fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="24" r="3" fill="#dc2626" />
        </svg>
      );

    case 'anime-pain':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#1b122c" stroke="#a78bfa" strokeWidth="2" />
          <circle cx="32" cy="32" r="20" fill="#a78bfa" stroke="#ede9fe" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="14" fill="none" stroke="#2e1065" strokeWidth="1.8" />
          <circle cx="32" cy="32" r="8" fill="none" stroke="#2e1065" strokeWidth="1.8" />
          <circle cx="32" cy="32" r="3" fill="#2e1065" />
          <path d="M12 16 L22 24 M52 16 L42 24 M12 48 L22 40 M52 48 L42 40" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'anime-gon':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0d2b15" stroke="#4ade80" strokeWidth="2" />
          <path d="M18 32 L14 14 L26 20 L32 8 L38 20 L50 14 L46 32 Z" fill="#14532d" stroke="#22c55e" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="32" cy="40" r="11" fill="#facc15" stroke="#fef08a" strokeWidth="2" />
          <path d="M26 40 L32 33 L38 40 L32 47 Z" fill="#f97316" />
        </svg>
      );

    case 'anime-killua':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0a2033" stroke="#7dd3fc" strokeWidth="2" />
          <polygon points="36,8 18,35 30,35 26,56 46,29 34,29" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 20 L20 24 M52 20 L44 24 M12 44 L20 40 M52 44 L44 40" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'anime-kurapika':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#241a06" stroke="#facc15" strokeWidth="2" />
          <ellipse cx="32" cy="30" rx="16" ry="11" fill="#dc2626" stroke="#fef08a" strokeWidth="2" />
          <circle cx="32" cy="30" r="5" fill="#18181b" />
          <path d="M18 46 H46 M32 38 V55 M24 46 L32 53 L40 46" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'anime-saitama':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#422006" stroke="#facc15" strokeWidth="2" />
          <circle cx="32" cy="32" r="21" fill="#facc15" stroke="#fef08a" strokeWidth="1.8" />
          <path d="M22 25 L42 25 L44 43 L20 43 Z" fill="#dc2626" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
          <line x1="27" y1="25" x2="27" y2="35" stroke="#7f1d1d" strokeWidth="2" />
          <line x1="32" y1="25" x2="32" y2="35" stroke="#7f1d1d" strokeWidth="2" />
          <line x1="37" y1="25" x2="37" y2="35" stroke="#7f1d1d" strokeWidth="2" />
        </svg>
      );

    case 'anime-genos':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#1e293b" stroke="#fb923c" strokeWidth="2" />
          <circle cx="32" cy="32" r="18" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
          <circle cx="32" cy="32" r="10" fill="#fb923c" stroke="#fef08a" strokeWidth="2" />
          <circle cx="32" cy="32" r="4" fill="#ffffff" />
          <path d="M32 10 V18 M32 46 V54 M10 32 H18 M46 32 H54" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'anime-ichigo':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#1f1108" stroke="#f97316" strokeWidth="2" />
          <path d="M16 48 C26 16 48 12 52 14 C38 22 30 34 26 52 Z" fill="#111827" stroke="#fb923c" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M14 34 C22 24 38 18 48 20" fill="none" stroke="#fed7aa" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="24" cy="22" r="6" fill="#f8fafc" stroke="#ef4444" strokeWidth="1.5" />
        </svg>
      );

    case 'anime-aizen':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#1b102e" stroke="#d8b4fe" strokeWidth="2" />
          <path d="M14 26 C22 18 28 24 32 32 C28 40 20 44 14 36 Z" fill="#f8fafc" fillOpacity="0.85" />
          <path d="M50 26 C42 18 36 24 32 32 C36 40 44 44 50 36 Z" fill="#f8fafc" fillOpacity="0.85" />
          <circle cx="32" cy="32" r="9" fill="#a855f7" stroke="#f5f3ff" strokeWidth="2" />
          <circle cx="32" cy="32" r="4" fill="#ffffff" />
        </svg>
      );

    case 'anime-yhwach':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#091326" stroke="#60a5fa" strokeWidth="2" />
          <path d="M32 10 V54 M12 32 H52 M18 18 L46 46 M46 18 L18 46" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="32" cy="32" rx="14" ry="8" fill="#0f172a" stroke="#93c5fd" strokeWidth="2" />
          <circle cx="26" cy="32" r="2.2" fill="#e0f2fe" />
          <circle cx="32" cy="32" r="2.6" fill="#ffffff" />
          <circle cx="38" cy="32" r="2.2" fill="#e0f2fe" />
        </svg>
      );

    case 'anime-luffy':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#2b0c12" stroke="#f8fafc" strokeWidth="2" />
          <path d="M18 34 C18 20 46 20 46 34 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="1.8" />
          <rect x="18" y="29" width="28" height="5" fill="#dc2626" />
          <ellipse cx="32" cy="36" rx="22" ry="6" fill="#fde047" stroke="#ca8a04" strokeWidth="1.8" />
          <path d="M16 45 C22 40 42 40 48 45" fill="none" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'anime-zoro':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#092114" stroke="#4ade80" strokeWidth="2" />
          <line x1="16" y1="48" x2="48" y2="16" stroke="#e2e8f0" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="48" y1="48" x2="16" y2="16" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="14" y1="32" x2="50" y2="32" stroke="#c084fc" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="32" cy="32" r="6" fill="#14532d" stroke="#86efac" strokeWidth="1.8" />
        </svg>
      );

    case 'anime-sanji':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0b1f38" stroke="#38bdf8" strokeWidth="2" />
          <path d="M20 48 C18 34 26 24 34 14 C36 22 44 24 44 36 C44 44 38 50 30 50 Z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.8" />
          <path d="M27 46 C26 38 30 32 34 26 C36 32 38 36 37 44 Z" fill="#fbbf24" />
          <path d="M20 22 Q26 16 32 22 T42 22" fill="none" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'anime-gojo':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#08142b" stroke="#60a5fa" strokeWidth="2" />
          <circle cx="24" cy="32" r="10" fill="#38bdf8" fillOpacity="0.45" stroke="#7dd3fc" strokeWidth="2" />
          <circle cx="40" cy="32" r="10" fill="#ef4444" fillOpacity="0.45" stroke="#fca5a5" strokeWidth="2" />
          <circle cx="32" cy="32" r="7" fill="#a855f7" stroke="#f5d0fe" strokeWidth="2" />
          <path d="M16 32 C16 24 28 24 32 32 C36 40 48 40 48 32 C48 24 36 24 32 32 C28 40 16 40 16 32 Z" fill="none" stroke="#ffffff" strokeWidth="2" />
        </svg>
      );

    case 'anime-sukuna':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#18080a" stroke="#ef4444" strokeWidth="2" />
          <path d="M12 22 H52 M18 28 H46 M22 22 V50 M42 22 V50" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M22 36 L30 39 L24 42 Z" fill="#fca5a5" />
          <path d="M42 36 L34 39 L40 42 Z" fill="#fca5a5" />
          <path d="M25 16 H39" stroke="#f8fafc" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'anime-yuji':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#1c0b10" stroke="#fb7185" strokeWidth="2" />
          <polygon points="32,10 38,26 54,32 38,38 32,54 26,38 10,32 26,26" fill="#09090b" stroke="#ef4444" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="6" fill="#ef4444" />
          <circle cx="32" cy="32" r="2.5" fill="#ffffff" />
        </svg>
      );

    case 'anime-yuta':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#18122b" stroke="#c084fc" strokeWidth="2" />
          <circle cx="32" cy="32" r="17" fill="none" stroke="#a855f7" strokeWidth="3" />
          <circle cx="32" cy="32" r="11" fill="#09090b" stroke="#e9d5ff" strokeWidth="1.8" />
          <line x1="20" y1="46" x2="46" y2="18" stroke="#f8fafc" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="32" cy="32" r="4" fill="#c084fc" />
        </svg>
      );

    case 'anime-mahoraga':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#1f1a0a" stroke="#fde047" strokeWidth="2" />
          <circle cx="32" cy="32" r="15" fill="none" stroke="#facc15" strokeWidth="3.2" />
          <circle cx="32" cy="32" r="5" fill="#fde047" />
          <path d="M32 10 V54 M10 32 H54 M16 16 L48 48 M48 16 L16 48" stroke="#facc15" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="32" cy="11" r="2.8" fill="#fef08a" />
          <circle cx="32" cy="53" r="2.8" fill="#fef08a" />
          <circle cx="11" cy="32" r="2.8" fill="#fef08a" />
          <circle cx="53" cy="32" r="2.8" fill="#fef08a" />
        </svg>
      );

    case 'anime-frieren':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0f2136" stroke="#bae6fd" strokeWidth="2" />
          <circle cx="32" cy="24" r="11" fill="none" stroke="#facc15" strokeWidth="2.4" />
          <circle cx="32" cy="24" r="5" fill="#ef4444" stroke="#fca5a5" strokeWidth="1.2" />
          <line x1="32" y1="35" x2="32" y2="54" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
          <polygon points="32,8 35,16 32,20 29,16" fill="#7dd3fc" />
        </svg>
      );

    case 'anime-jotaro':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#1b102c" stroke="#c084fc" strokeWidth="2" />
          <path d="M16 30 C18 16 46 16 48 30 L52 38 L12 38 Z" fill="#1e1b4b" stroke="#a855f7" strokeWidth="2" />
          <polygon points="32,18 34.5,24 41,24 36,28 38,34 32,30 26,34 28,28 23,24 29.5,24" fill="#facc15" />
          <path d="M22 44 H42 L38 52 H26 Z" fill="#facc15" />
        </svg>
      );

    case 'anime-dio':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#292107" stroke="#facc15" strokeWidth="2" />
          <circle cx="32" cy="32" r="18" fill="#ca8a04" fillOpacity="0.32" stroke="#fde047" strokeWidth="2.5" strokeDasharray="5 3" />
          <path d="M32 36 C26 30 20 26 20 20 C20 15 26 14 32 20 C38 14 44 15 44 20 C44 26 38 30 32 36 Z" fill="#16a34a" stroke="#fde047" strokeWidth="2" />
          <line x1="32" y1="32" x2="32" y2="21" stroke="#fef08a" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="32" y1="32" x2="40" y2="36" stroke="#fef08a" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'anime-jinwoo':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#09071a" stroke="#818cf8" strokeWidth="2" />
          <path d="M16 42 L20 20 L28 28 L32 12 L36 28 L44 20 L48 42 Z" fill="#312e81" stroke="#a5b4fc" strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 46 L44 46" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 34 L29 36 L26 38 Z" fill="#38bdf8" />
          <path d="M40 34 L35 36 L38 38 Z" fill="#38bdf8" />
        </svg>
      );

    default:
      return null;
  }
}
