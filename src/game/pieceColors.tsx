import React, { createContext, useContext } from 'react';
import { Side } from './chessTypes';

export type PieceColorId =
  | 'white'
  | 'emerald'
  | 'red'
  | 'black'
  | 'blue'
  | 'yellow'
  | 'purple'
  | 'silver'
  | 'gold'
  | 'grey'
  | 'light-green'
  | 'dark-green'
  | 'platinum'
  | 'brown'
  | 'pink'
  | 'dark-gold'
  | 'bronze'
  | 'navy-blue'
  | 'crimson';

export interface PieceColors {
  white: PieceColorId;
  green: PieceColorId;
}

export interface PieceColorDef {
  id: PieceColorId;
  label: string;
  isLight: boolean;
  discClass: string;
  swatchClass: string;
  innerClass: string;
  glintClass: string;
  kingRingClass: string;
  badgeClass: string;
  sparkClass: string;
  labelClass: string;
}

export const DEFAULT_PIECE_COLORS: PieceColors = {
  white: 'white',
  green: 'emerald',
};

export const PIECE_COLORS: PieceColorDef[] = [
  {
    id: 'white',
    label: 'White',
    isLight: true,
    discClass: 'disc-color-white',
    swatchClass: 'bg-[#e8f0ec] border-[#b8c9c0]',
    innerClass:
      'ring-1 ring-[#64748b]/45 bg-gradient-to-b from-white/80 to-[#d5e3dc]/60 shadow-[inset_0_2px_4px_rgba(255,255,255,0.85)]',
    glintClass: 'border-white/80',
    kingRingClass: 'ring-1 ring-[#eab308]/55',
    badgeClass: 'bg-[#07150e] text-[#f8fafc] border-[#cbd5e1]',
    sparkClass: 'bg-[#facc15] border-[#713f12] text-[#422006]',
    labelClass: 'bg-[#07150e]/92 text-[#f1f5f9]',
  },
  {
    id: 'emerald',
    label: 'Green Emerald',
    isLight: false,
    discClass: 'disc-color-emerald',
    swatchClass: 'bg-[#145331] border-[#419d69]',
    innerClass:
      'ring-1 ring-[#4ade80]/45 bg-gradient-to-b from-[#0b3820]/85 to-[#04180d]/95 shadow-[inset_0_2px_5px_rgba(74,222,128,0.22)]',
    glintClass: 'border-[#86efac]/35',
    kingRingClass: 'ring-1 ring-[#4ade80]/65',
    badgeClass: 'bg-[#e6f9ef] text-[#052e16] border-[#22c55e]',
    sparkClass: 'bg-[#4ade80] border-[#052e16] text-[#052e16]',
    labelClass: 'bg-[#052e16]/92 text-[#dcfce7]',
  },
  {
    id: 'red',
    label: 'Red',
    isLight: false,
    discClass: 'disc-color-red',
    swatchClass: 'bg-[#dc2626] border-[#f87171]',
    innerClass:
      'ring-1 ring-[#fca5a5]/50 bg-gradient-to-b from-[#7f1d1d]/85 to-[#450a0a]/95 shadow-[inset_0_2px_5px_rgba(248,113,113,0.25)]',
    glintClass: 'border-[#fecaca]/45',
    kingRingClass: 'ring-1 ring-[#f87171]/70',
    badgeClass: 'bg-[#fef2f2] text-[#7f1d1d] border-[#ef4444]',
    sparkClass: 'bg-[#f87171] border-[#450a0a] text-[#450a0a]',
    labelClass: 'bg-[#450a0a]/92 text-[#fee2e2]',
  },
  {
    id: 'crimson',
    label: 'Crimson',
    isLight: false,
    discClass: 'disc-color-crimson',
    swatchClass: 'bg-[#881337] border-[#fb7185]',
    innerClass:
      'ring-1 ring-[#fda4af]/45 bg-gradient-to-b from-[#5c0d24]/88 to-[#2d0511]/95 shadow-[inset_0_2px_5px_rgba(251,113,133,0.22)]',
    glintClass: 'border-[#fda4af]/35',
    kingRingClass: 'ring-1 ring-[#fb7185]/65',
    badgeClass: 'bg-[#fff1f2] text-[#4c0519] border-[#e11d48]',
    sparkClass: 'bg-[#fb7185] border-[#4c0519] text-[#4c0519]',
    labelClass: 'bg-[#3b0615]/92 text-[#ffe4e6]',
  },
  {
    id: 'black',
    label: 'Black',
    isLight: false,
    discClass: 'disc-color-black',
    swatchClass: 'bg-[#18181b] border-[#52525b]',
    innerClass:
      'ring-1 ring-[#a1a1aa]/35 bg-gradient-to-b from-[#27272a]/90 to-[#09090b]/96 shadow-[inset_0_2px_5px_rgba(255,255,255,0.12)]',
    glintClass: 'border-[#e4e4e7]/30',
    kingRingClass: 'ring-1 ring-[#a1a1aa]/65',
    badgeClass: 'bg-[#f4f4f5] text-[#09090b] border-[#71717a]',
    sparkClass: 'bg-[#e4e4e7] border-[#18181b] text-[#09090b]',
    labelClass: 'bg-[#09090b]/95 text-[#f4f4f5]',
  },
  {
    id: 'blue',
    label: 'Blue',
    isLight: false,
    discClass: 'disc-color-blue',
    swatchClass: 'bg-[#2563eb] border-[#60a5fa]',
    innerClass:
      'ring-1 ring-[#93c5fd]/45 bg-gradient-to-b from-[#1e3a8a]/85 to-[#0f1f4d]/95 shadow-[inset_0_2px_5px_rgba(96,165,250,0.25)]',
    glintClass: 'border-[#bfdbfe]/45',
    kingRingClass: 'ring-1 ring-[#60a5fa]/70',
    badgeClass: 'bg-[#eff6ff] text-[#1e3a8a] border-[#3b82f6]',
    sparkClass: 'bg-[#60a5fa] border-[#172554] text-[#172554]',
    labelClass: 'bg-[#172554]/92 text-[#dbeafe]',
  },
  {
    id: 'navy-blue',
    label: 'Navy Blue',
    isLight: false,
    discClass: 'disc-color-navy-blue',
    swatchClass: 'bg-[#172554] border-[#3b82f6]',
    innerClass:
      'ring-1 ring-[#60a5fa]/40 bg-gradient-to-b from-[#0f1e45]/90 to-[#060d24]/96 shadow-[inset_0_2px_5px_rgba(59,130,246,0.2)]',
    glintClass: 'border-[#93c5fd]/35',
    kingRingClass: 'ring-1 ring-[#93c5fd]/60',
    badgeClass: 'bg-[#e0e7ff] text-[#172554] border-[#4f46e5]',
    sparkClass: 'bg-[#93c5fd] border-[#0c1430] text-[#0c1430]',
    labelClass: 'bg-[#0a122a]/92 text-[#dbeafe]',
  },
  {
    id: 'yellow',
    label: 'Yellow',
    isLight: true,
    discClass: 'disc-color-yellow',
    swatchClass: 'bg-[#facc15] border-[#fde047]',
    innerClass:
      'ring-1 ring-[#a16207]/45 bg-gradient-to-b from-[#fef9c3]/85 to-[#eab308]/65 shadow-[inset_0_2px_4px_rgba(255,255,255,0.72)]',
    glintClass: 'border-[#fefce8]/80',
    kingRingClass: 'ring-1 ring-[#fef08a]/85',
    badgeClass: 'bg-[#422006] text-[#fef9c3] border-[#facc15]',
    sparkClass: 'bg-[#fef08a] border-[#713f12] text-[#422006]',
    labelClass: 'bg-[#422006]/92 text-[#fef9c3]',
  },
  {
    id: 'purple',
    label: 'Purple',
    isLight: false,
    discClass: 'disc-color-purple',
    swatchClass: 'bg-[#7e22ce] border-[#c084fc]',
    innerClass:
      'ring-1 ring-[#d8b4fe]/45 bg-gradient-to-b from-[#4c1d95]/85 to-[#240b4a]/95 shadow-[inset_0_2px_5px_rgba(192,132,252,0.25)]',
    glintClass: 'border-[#e9d5ff]/40',
    kingRingClass: 'ring-1 ring-[#c084fc]/70',
    badgeClass: 'bg-[#faf5ff] text-[#4c1d95] border-[#a855f7]',
    sparkClass: 'bg-[#c084fc] border-[#2e1065] text-[#2e1065]',
    labelClass: 'bg-[#2e1065]/92 text-[#f3e8ff]',
  },
  {
    id: 'silver',
    label: 'Silver',
    isLight: true,
    discClass: 'disc-color-silver',
    swatchClass: 'bg-[#cbd5e1] border-[#94a3b8]',
    innerClass:
      'ring-1 ring-[#64748b]/45 bg-gradient-to-b from-[#f8fafc]/80 to-[#94a3b8]/60 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8)]',
    glintClass: 'border-white/75',
    kingRingClass: 'ring-1 ring-[#f8fafc]/70',
    badgeClass: 'bg-[#0f172a] text-[#f1f5f9] border-[#cbd5e1]',
    sparkClass: 'bg-[#e2e8f0] border-[#334155] text-[#0f172a]',
    labelClass: 'bg-[#0f172a]/92 text-[#f1f5f9]',
  },
  {
    id: 'platinum',
    label: 'Platinum',
    isLight: true,
    discClass: 'disc-color-platinum',
    swatchClass: 'bg-[#e2e8f0] border-[#cbd5e1]',
    innerClass:
      'ring-1 ring-[#64748b]/40 bg-gradient-to-b from-white/88 to-[#cbd5e1]/68 shadow-[inset_0_2px_5px_rgba(255,255,255,0.92)]',
    glintClass: 'border-white/88',
    kingRingClass: 'ring-1 ring-[#e0f2fe]/80',
    badgeClass: 'bg-[#1e293b] text-[#f8fafc] border-[#e2e8f0]',
    sparkClass: 'bg-[#f1f5f9] border-[#334155] text-[#0f172a]',
    labelClass: 'bg-[#1e293b]/92 text-[#f8fafc]',
  },
  {
    id: 'gold',
    label: 'Gold',
    isLight: true,
    discClass: 'disc-color-gold',
    swatchClass: 'bg-[#d4af37] border-[#fde68a]',
    innerClass:
      'ring-1 ring-[#92400e]/45 bg-gradient-to-b from-[#fef3c7]/80 to-[#b4831a]/65 shadow-[inset_0_2px_4px_rgba(255,250,220,0.75)]',
    glintClass: 'border-[#fef3c7]/80',
    kingRingClass: 'ring-1 ring-[#fde68a]/80',
    badgeClass: 'bg-[#3b2504] text-[#fef3c7] border-[#f59e0b]',
    sparkClass: 'bg-[#fde68a] border-[#78350f] text-[#451a03]',
    labelClass: 'bg-[#3b2504]/92 text-[#fef3c7]',
  },
  {
    id: 'dark-gold',
    label: 'Dark Gold',
    isLight: false,
    discClass: 'disc-color-dark-gold',
    swatchClass: 'bg-[#926812] border-[#ca8a04]',
    innerClass:
      'ring-1 ring-[#fde047]/35 bg-gradient-to-b from-[#5e420b]/88 to-[#2e1e03]/95 shadow-[inset_0_2px_5px_rgba(250,204,21,0.22)]',
    glintClass: 'border-[#fde047]/35',
    kingRingClass: 'ring-1 ring-[#eab308]/65',
    badgeClass: 'bg-[#fef9c3] text-[#422006] border-[#ca8a04]',
    sparkClass: 'bg-[#eab308] border-[#422006] text-[#422006]',
    labelClass: 'bg-[#2c1c03]/92 text-[#fef3c7]',
  },
  {
    id: 'bronze',
    label: 'Bronze',
    isLight: false,
    discClass: 'disc-color-bronze',
    swatchClass: 'bg-[#a05a2c] border-[#d9915d]',
    innerClass:
      'ring-1 ring-[#fdba74]/40 bg-gradient-to-b from-[#6b391a]/88 to-[#381b09]/95 shadow-[inset_0_2px_5px_rgba(251,146,60,0.22)]',
    glintClass: 'border-[#fed7aa]/38',
    kingRingClass: 'ring-1 ring-[#fb923c]/60',
    badgeClass: 'bg-[#fff7ed] text-[#431407] border-[#c2410c]',
    sparkClass: 'bg-[#fdba74] border-[#431407] text-[#431407]',
    labelClass: 'bg-[#361908]/92 text-[#ffedd5]',
  },
  {
    id: 'brown',
    label: 'Brown',
    isLight: false,
    discClass: 'disc-color-brown',
    swatchClass: 'bg-[#5c3a21] border-[#9a6b49]',
    innerClass:
      'ring-1 ring-[#d6a982]/35 bg-gradient-to-b from-[#3f2514]/90 to-[#1f1108]/96 shadow-[inset_0_2px_5px_rgba(214,169,130,0.18)]',
    glintClass: 'border-[#e7c5a5]/32',
    kingRingClass: 'ring-1 ring-[#d6a982]/60',
    badgeClass: 'bg-[#f5ebe0] text-[#2b170b] border-[#8b5a2b]',
    sparkClass: 'bg-[#d6a982] border-[#2b170b] text-[#2b170b]',
    labelClass: 'bg-[#261409]/92 text-[#f5ebe0]',
  },
  {
    id: 'grey',
    label: 'Grey',
    isLight: false,
    discClass: 'disc-color-grey',
    swatchClass: 'bg-[#52525b] border-[#a1a1aa]',
    innerClass:
      'ring-1 ring-[#d4d4d8]/35 bg-gradient-to-b from-[#3f3f46]/88 to-[#1f1f23]/95 shadow-[inset_0_2px_5px_rgba(255,255,255,0.18)]',
    glintClass: 'border-[#e4e4e7]/35',
    kingRingClass: 'ring-1 ring-[#d4d4d8]/65',
    badgeClass: 'bg-[#f4f4f5] text-[#18181b] border-[#71717a]',
    sparkClass: 'bg-[#d4d4d8] border-[#18181b] text-[#18181b]',
    labelClass: 'bg-[#1f1f23]/92 text-[#f4f4f5]',
  },
  {
    id: 'light-green',
    label: 'Light Green',
    isLight: true,
    discClass: 'disc-color-light-green',
    swatchClass: 'bg-[#4ade80] border-[#86efac]',
    innerClass:
      'ring-1 ring-[#166534]/40 bg-gradient-to-b from-[#dcfce7]/82 to-[#4ade80]/62 shadow-[inset_0_2px_4px_rgba(255,255,255,0.72)]',
    glintClass: 'border-[#f0fdf4]/78',
    kingRingClass: 'ring-1 ring-[#bbf7d0]/80',
    badgeClass: 'bg-[#052e16] text-[#dcfce7] border-[#4ade80]',
    sparkClass: 'bg-[#bbf7d0] border-[#14532d] text-[#052e16]',
    labelClass: 'bg-[#052e16]/92 text-[#dcfce7]',
  },
  {
    id: 'dark-green',
    label: 'Dark Green',
    isLight: false,
    discClass: 'disc-color-dark-green',
    swatchClass: 'bg-[#062d1b] border-[#15803d]',
    innerClass:
      'ring-1 ring-[#22c55e]/35 bg-gradient-to-b from-[#062c1a]/90 to-[#02120b]/96 shadow-[inset_0_2px_5px_rgba(34,197,94,0.16)]',
    glintClass: 'border-[#4ade80]/28',
    kingRingClass: 'ring-1 ring-[#22c55e]/60',
    badgeClass: 'bg-[#dcfce7] text-[#052e16] border-[#16a34a]',
    sparkClass: 'bg-[#22c55e] border-[#02120b] text-[#02120b]',
    labelClass: 'bg-[#031a0f]/94 text-[#bbf7d0]',
  },
  {
    id: 'pink',
    label: 'Pink',
    isLight: true,
    discClass: 'disc-color-pink',
    swatchClass: 'bg-[#f472b6] border-[#f9a8d4]',
    innerClass:
      'ring-1 ring-[#9d174d]/40 bg-gradient-to-b from-[#fce7f3]/84 to-[#ec4899]/58 shadow-[inset_0_2px_4px_rgba(255,255,255,0.75)]',
    glintClass: 'border-[#fdf2f8]/80',
    kingRingClass: 'ring-1 ring-[#fbcfe8]/80',
    badgeClass: 'bg-[#500724] text-[#fce7f3] border-[#f472b6]',
    sparkClass: 'bg-[#fbcfe8] border-[#831843] text-[#500724]',
    labelClass: 'bg-[#500724]/92 text-[#fce7f3]',
  },
];

const PIECE_COLOR_MAP = new Map<PieceColorId, PieceColorDef>(
  PIECE_COLORS.map((c) => [c.id, c])
);

export function isValidPieceColorId(value: unknown): value is PieceColorId {
  return typeof value === 'string' && PIECE_COLOR_MAP.has(value as PieceColorId);
}

export function getPieceColorDef(id: PieceColorId): PieceColorDef {
  return PIECE_COLOR_MAP.get(id) ?? PIECE_COLORS[0];
}

export function getPieceColorForSide(colors: PieceColors, side: Side): PieceColorDef {
  return getPieceColorDef(side === 'white' ? colors.white : colors.green);
}

const PieceColorsContext = createContext<PieceColors>(DEFAULT_PIECE_COLORS);

export const PieceColorsProvider: React.FC<{
  value: PieceColors;
  children: React.ReactNode;
}> = ({ value, children }) => (
  <PieceColorsContext.Provider value={value}>{children}</PieceColorsContext.Provider>
);

export function usePieceColors(): PieceColors {
  return useContext(PieceColorsContext);
}
