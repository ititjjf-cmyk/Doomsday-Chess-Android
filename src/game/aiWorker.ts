import { ABILITY_CHARGE_COST, AbilityHint, evaluateAiAbilityHint } from './abilities';
import { ScoredBestMove, chooseBestMoveWithScore } from './chessAI';
import { Difficulty, GameSnapshot, RulesVariant } from './chessTypes';

export interface AiWorkerRequest {
  reqId: number;
  snapshot: GameSnapshot;
  difficulty: Difficulty;
  rulesVariant: RulesVariant;
}

export interface AiWorkerResponse {
  reqId: number;
  bestMoveRes: ScoredBestMove | null;
  bestAbility: AbilityHint | null;
}

self.onmessage = (event: MessageEvent<AiWorkerRequest>) => {
  const { reqId, snapshot, difficulty, rulesVariant } = event.data;
  const bestMoveRes = chooseBestMoveWithScore(snapshot, difficulty, 'green');
  let bestAbility: AbilityHint | null = null;

  if (
    !bestMoveRes?.isCheckmate &&
    rulesVariant === 'abilities' &&
    snapshot.charges.green >= ABILITY_CHARGE_COST
  ) {
    bestAbility = evaluateAiAbilityHint(snapshot, difficulty);
  }

  const reply: AiWorkerResponse = {
    reqId,
    bestMoveRes,
    bestAbility,
  };
  self.postMessage(reply);
};
