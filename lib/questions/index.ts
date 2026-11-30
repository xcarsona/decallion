/* Decallion question bank. Data only: add, edit or remove prompts in lib/questions/bank/ and no game code needs
   to change. Two files per career cluster: the main list, and <cluster>-easy.ts with
   prompts a first-year member can answer from daily life (each ends with one example answer).

   id       unique id (topic prefix + number)
   cluster  bma, ent, fin, ht or mkt (see clusters.ts). Must match the file the prompt is in.
   topic    sub-topic inside the cluster, for example 'Accounting' inside Finance
   area     DECA instructional area the prompt belongs to
   diff     1 easy, 2 medium, 3 hard
   q        the prompt. It must have many correct answers.
   why      one-line explanation shown in the round review
   a        answer board: [display answer, level, ...accepted aliases]
            level 1 Roll Call (what most people say) ... 6 DECA Glass (the curated rarest answer)

   Levels are editorial estimates of how rarely a room of competitors would give the answer.
   `npm test` checks the bank for duplicate ids, unknown clusters, clashing aliases, thin answer boards and prompts
   with no answer at one of the top two levels. */
import type { ClusterChoice, ClusterId, Question } from "@/types";
import { BMA } from "./bank/bma";
import { BMA_EASY } from "./bank/bma-easy";
import { ENT } from "./bank/ent";
import { ENT_EASY } from "./bank/ent-easy";
import { FIN } from "./bank/fin";
import { FIN_EASY } from "./bank/fin-easy";
import { HT } from "./bank/ht";
import { HT_EASY } from "./bank/ht-easy";
import { MKT } from "./bank/mkt";
import { MKT_EASY } from "./bank/mkt-easy";
import { CLUSTER_IDS } from "./clusters";

export * from "./clusters";

/* The easy prompts come last in each cluster: the order is part of how a daily round is drawn. */
export const BANK: Record<ClusterId, Question[]> = {
  bma: [...BMA, ...BMA_EASY],
  ent: [...ENT, ...ENT_EASY],
  fin: [...FIN, ...FIN_EASY],
  ht: [...HT, ...HT_EASY],
  mkt: [...MKT, ...MKT_EASY],
};
export const QUESTIONS: Question[] = CLUSTER_IDS.flatMap((c) => BANK[c]);

/** Topics in a cluster (or in the whole bank), in the order they first appear. */
export function topicsOf(choice: ClusterChoice, questions: Question[] = QUESTIONS): string[] {
  return [...new Set(questions.filter((q) => choice === "all" || q.cluster === choice).map((q) => q.topic))];
}
