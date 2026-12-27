import React, { createContext, useContext } from 'react';
import { Side } from './chessTypes';

export type PieceSkinId =
  | 'imperial-crest'
  | 'obsidian-hex'
  | 'arcane-halo'
  | 'prism-diamond'
  | 'royal-shield'
  | 'cyber-tek';

export interface PieceSkins {
  white: PieceSkinId;
  green: PieceSkinId;
}

export interface PieceSkinDef {
  id: PieceSkinId;
  i18nKey: string;
  label: string;
  desc: string;
  frameClass: string;
  innerFrameClass: string;
  badgeShapeClass: string;
}

export const DEFAULT_PIECE_SKINS: PieceSkins = {
  white: 'imperial-crest',
  green: 'imperial-crest',
};

export const PIECE_SKINS: PieceSkinDef[] = [
  {
    id: 'imperial-crest',
    i18nKey: 'skin_imperial_crest',
    label: 'Imperial Seal',
    desc: 'Multi-beveled luxury medallion with engraved filigree & glass dome sheen',
    frameClass: 'rounded-full',
    innerFrameClass: 'rounded-full',
    badgeShapeClass: 'rounded-full',
  },
  {
    id: 'obsidian-hex',
    i18nKey: 'skin_obsidian_hex',
    label: 'Obsidian Hex',
    desc: 'Chamfered armored octagon with tactical corner rivets & precision frame',
    frameClass: 'piece-shape-hex',
    innerFrameClass: 'piece-shape-hex',
    badgeShapeClass: 'rounded-md rotate-45',
  },
  {
    id: 'arcane-halo',
    i18nKey: 'skin_arcane_halo',
    label: 'Arcane Halo',
    desc: 'Celestial engraved rune seal with 4-point compass stars & double trim',
    frameClass: 'rounded-full',
    innerFrameClass: 'rounded-full',
    badgeShapeClass: 'rounded-md rotate-45',
  },
  {
    id: 'prism-diamond',
    i18nKey: 'skin_prism_diamond',
    label: 'Prism Crystal',
    desc: 'Faceted crystalline jewel cut with sharp refraction & gem emblem',
    frameClass: 'piece-shape-prism',
    innerFrameClass: 'piece-shape-prism',
    badgeShapeClass: 'rounded-sm rotate-45',
  },
  {
    id: 'royal-shield',
    i18nKey: 'skin_royal_shield',
    label: 'Royal Shield',
    desc: 'Heraldic heater-shield crest with sculpted trim & riveted border',
    frameClass: 'piece-shape-shield',
    innerFrameClass: 'piece-shape-shield',
    badgeShapeClass: 'rounded-t-md rounded-b-xl',
  },
  {
    id: 'cyber-tek',
    i18nKey: 'skin_cyber_tek',
    label: 'Tek Holo-Core',
    desc: 'Segmented hard-light reactor chassis with corner clamps & holo lens',
    frameClass: 'rounded-[24%]',
    innerFrameClass: 'rounded-[20%]',
    badgeShapeClass: 'rounded-md',
  },
];

const PIECE_SKIN_MAP = new Map<PieceSkinId, PieceSkinDef>(
  PIECE_SKINS.map((s) => [s.id, s])
);

export function isValidPieceSkinId(value: unknown): value is PieceSkinId {
  return typeof value === 'string' && PIECE_SKIN_MAP.has(value as PieceSkinId);
}

export function getPieceSkinDef(id: PieceSkinId): PieceSkinDef {
  return PIECE_SKIN_MAP.get(id) ?? PIECE_SKINS[0];
}

export function getPieceSkinForSide(skins: PieceSkins, side: Side): PieceSkinDef {
  return getPieceSkinDef(side === 'white' ? skins.white : skins.green);
}

const PieceSkinsContext = createContext<PieceSkins>(DEFAULT_PIECE_SKINS);

export const PieceSkinsProvider: React.FC<{
  value: PieceSkins;
  children: React.ReactNode;
}> = ({ value, children }) => (
  <PieceSkinsContext.Provider value={value}>{children}</PieceSkinsContext.Provider>
);

export function usePieceSkins(): PieceSkins {
  return useContext(PieceSkinsContext);
}
