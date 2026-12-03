/* The prompts the guides draw on: the whole bank plus the guide-only prompts, and how a unit's checkpoint is drawn
   from them. Importing this file loads every guide prompt and its accepted phrasings, so only guide pages, the event
   test, the training log and the study list import it. The home page and the game modes do not. */
import { FORMAT_PROMPTS } from "./format-prompts";
import { twins } from "@/lib/game-engine";
import { QUESTIONS } from "@/lib/questions";
import { BMA_GUIDES } from "@/lib/questions/bank/bma-guides";
import { ENT_GUIDES } from "@/lib/questions/bank/ent-guides";
import { FIN_GUIDES } from "@/lib/questions/bank/fin-guides";
import { HT_GUIDES } from "@/lib/questions/bank/ht-guides";
import { MKT_GUIDES } from "@/lib/questions/bank/mkt-guides";
import type { Question } from "@/types";

/** Prompts used by the guides only: those written for the units, then those about how a role-play runs. They are
    never in a daily, unlimited or practice round. */
export const GUIDE_PROMPTS: Question[] = [...BMA_GUIDES, ...ENT_GUIDES, ...FIN_GUIDES, ...HT_GUIDES, ...MKT_GUIDES, ...FORMAT_PROMPTS];
/** Every prompt a guide, the training log or the study list may need to look up. */
export const ALL_PROMPTS: Question[] = [...QUESTIONS, ...GUIDE_PROMPTS];

/** The hardest prompt a checkpoint uses: easy and medium only. */
export const CHECKPOINT_MAX_DIFF = 2;

/** The prompts tagged to a unit, in bank order. */
export function unitPrompts(unit: string, prompts: Question[] = ALL_PROMPTS): Question[] {
  return prompts.filter((q) => q.units?.includes(unit));
}

/** A unit's checkpoint: `size` easy or medium prompts tagged to the unit, no near-copies, easiest first. Prompts in
    `avoid` (today's daily rounds) are never used. Returns fewer than `size` only when the unit has too few prompts. */
export function checkpointRound(unit: string, size: number, opts: { avoid?: Iterable<string>; rand?: () => number; prompts?: Question[] } = {}): Question[] {
  const rand = opts.rand ?? Math.random;
  const avoid = new Set(opts.avoid ?? []);
  const pool = unitPrompts(unit, opts.prompts).filter((q) => q.diff <= CHECKPOINT_MAX_DIFF && !avoid.has(q.id));
  const picked: Question[] = [];
  while (picked.length < size) {
    const free = pool.filter((q) => !picked.some((p) => twins(p, q)));
    if (!free.length) break;
    picked.push(free[Math.floor(rand() * free.length)]);
  }
  return picked.map((q, i) => ({ q, i })).sort((a, b) => a.q.diff - b.q.diff || a.i - b.i).map((x) => x.q);
}
