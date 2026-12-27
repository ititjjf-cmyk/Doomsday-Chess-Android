import React from 'react';
import { BoardGrid, GameSection, PieceType, Side } from '../game/chessTypes';
import { getBoardPromotionChoices } from '../game/roster';
import { ChessPieceDisc } from './ChessPieceDisc';
import { useI18n } from '../game/i18n';

interface PromotionModalProps {
  side: Side;
  board: BoardGrid;
  pawnCharacterId?: string;
  section?: GameSection;
  onSelect: (type: PieceType, characterId: string) => void;
  onCancel: () => void;
}

export const PromotionModal: React.FC<PromotionModalProps> = ({
  side,
  board,
  pawnCharacterId,
  section = 'marvel',
  onSelect,
  onCancel,
}) => {
  const { t, isRtl, getChar, getRole } = useI18n();
  const choices = getBoardPromotionChoices(board, side, pawnCharacterId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('promote_aria')}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="w-full max-w-lg max-h-[92%] overflow-y-auto rounded-xl bg-[#08160e] border border-[#22c55e]/35 shadow-2xl p-4 sm:p-6">
        <div className="mb-5">
          <p className="text-xs text-[#86efac]/75 mb-1">
            {section === 'anime'
              ? side === 'white'
                ? t('promote_sub_anime_w')
                : t('promote_sub_anime_g')
              : section === 'chaos'
              ? side === 'white'
                ? t('promote_sub_chaos_w')
                : t('promote_sub_chaos_g')
              : section === 'ark'
              ? side === 'white'
                ? t('promote_sub_ark_w')
                : t('promote_sub_ark_g')
              : side === 'white'
              ? t('promote_sub_marvel_w')
              : t('promote_sub_marvel_g')}
          </p>
          <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#e9f5ee] tracking-wide">
            {t('promote_your_piece')}
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            {section === 'anime'
              ? t('promote_desc_anime')
              : section === 'chaos'
              ? t('promote_desc_chaos')
              : section === 'ark'
              ? t('promote_desc_ark')
              : side === 'white'
              ? t('promote_desc_marvel')
              : t('promote_desc_doom')}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {choices.map((choice) => {
            const char = getChar(choice.characterId);
            return (
              <button
                key={`${choice.type}-${choice.characterId}`}
                type="button"
                onClick={() => onSelect(choice.type, choice.characterId)}
                className="flex flex-col items-center gap-2 rounded-lg border border-[#1d452e] bg-[#0c2115] hover:bg-[#133321] hover:border-[#facc15]/70 p-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
              >
                <ChessPieceDisc
                  characterId={choice.characterId}
                  side={side}
                  type={choice.type}
                  size="lg"
                />
                <div className="text-center">
                  <div className="text-sm font-semibold text-[#eef2f5] leading-tight">
                    {char.shortName}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {getRole(choice.type)}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-slate-700/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t('cancel')}
          </button>
        </div>
      </div>
    </div>
  );
};
