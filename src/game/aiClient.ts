import { ABILITY_CHARGE_COST, AbilityHint, evaluateAiAbilityHint } from './abilities';
import { ScoredBestMove, chooseBestMoveWithScore } from './chessAI';
import { Difficulty, GameSnapshot, RulesVariant } from './chessTypes';
import type { AiWorkerRequest, AiWorkerResponse } from './aiWorker';

export interface AiTurnResult {
  bestMoveRes: ScoredBestMove | null;
  bestAbility: AbilityHint | null;
}

let sharedWorker: Worker | null = null;
let workerFailed = false;
let nextReqId = 1;
const pendingResolvers = new Map<
  number,
  { resolve: (res: AiTurnResult) => void; reject: (err: unknown) => void }
>();

function getAiWorker(): Worker | null {
  if (workerFailed || typeof Worker === 'undefined') return null;
  if (sharedWorker) return sharedWorker;

  try {
    const worker = new Worker(new URL('./aiWorker.ts', import.meta.url), {
      type: 'module',
    });
    worker.onmessage = (event: MessageEvent<AiWorkerResponse>) => {
      const { reqId, bestMoveRes, bestAbility } = event.data;
      const entry = pendingResolvers.get(reqId);
      if (entry) {
        pendingResolvers.delete(reqId);
        entry.resolve({ bestMoveRes, bestAbility });
      }
    };
    worker.onerror = () => {
      workerFailed = true;
      for (const [, entry] of pendingResolvers) {
        entry.reject(new Error('AI Worker failed'));
      }
      pendingResolvers.clear();
      try {
        worker.terminate();
      } catch {
        // ignore terminate failure
      }
      sharedWorker = null;
    };
    sharedWorker = worker;
    return worker;
  } catch {
    workerFailed = true;
    return null;
  }
}

function runSyncFallback(
  snapshot: GameSnapshot,
  difficulty: Difficulty,
  rulesVariant: RulesVariant
): AiTurnResult {
  const bestMoveRes = chooseBestMoveWithScore(snapshot, difficulty, 'green');
  let bestAbility: AbilityHint | null = null;
  if (
    !bestMoveRes?.isCheckmate &&
    rulesVariant === 'abilities' &&
    snapshot.charges.green >= ABILITY_CHARGE_COST
  ) {
    bestAbility = evaluateAiAbilityHint(snapshot, difficulty);
  }
  return { bestMoveRes, bestAbility };
}

/**
 * Computes Green AI's move and ability decision cleanly off the main thread in a Web Worker,
 * keeping 60fps animations (Ocean storm, Space asteroids, etc.) completely smooth even on Hard difficulty.
 */
export function computeAiTurnAsync(
  snapshot: GameSnapshot,
  difficulty: Difficulty,
  rulesVariant: RulesVariant
): Promise<AiTurnResult> {
  const worker = getAiWorker();
  if (!worker) {
    return new Promise((resolve) => {
      window.setTimeout(() => {
        resolve(runSyncFallback(snapshot, difficulty, rulesVariant));
      }, 0);
    });
  }

  const reqId = nextReqId++;
  return new Promise((resolve) => {
    const timer = window.setTimeout(() => {
      if (pendingResolvers.has(reqId)) {
        pendingResolvers.delete(reqId);
        resolve(runSyncFallback(snapshot, difficulty, rulesVariant));
      }
    }, 6000);

    pendingResolvers.set(reqId, {
      resolve: (res) => {
        window.clearTimeout(timer);
        resolve(res);
      },
      reject: () => {
        window.clearTimeout(timer);
        resolve(runSyncFallback(snapshot, difficulty, rulesVariant));
      },
    });

    const msg: AiWorkerRequest = {
      reqId,
      snapshot,
      difficulty,
      rulesVariant,
    };
    worker.postMessage(msg);
  });
}
