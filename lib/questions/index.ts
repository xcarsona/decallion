/* Decallion question bank. Data only: add, edit or remove prompts in lib/questions/bank/ and no game code needs
   to change. Two files per career cluster: the main list, and <cluster>-easy.ts with
   prompts a first-year member can answer from daily life (each ends with one example answer). A third file,
   <cluster>-guides.ts, holds the prompts written for the event guides. Those are not part of this bank: the guides
   load them (lib/guides/prompts.ts) and the game does not, unless a prompt is promoted (bank/promoted.ts).

   id       unique id (topic prefix + number)
   cluster  bma, ent, fin, ht or mkt (see clusters.ts). Must match the file the prompt is in.
   topic    sub-topic inside the cluster, for example 'Accounting' inside Finance
   area     DECA instructional area the prompt belongs to
   diff     1 easy, 2 medium, 3 hard
   q        the prompt. It must have many correct answers.
   why      one-line explanation shown in the round review
   a        answer board: [display answer, level, ...accepted aliases]
   since    optional: the first day the prompt may be in a daily round (a day key such as 20261201)
   units    optional: the guide units the prompt belongs to. For prompts that were in the bank before the guides,
            this is filled in from units.ts.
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
import { PROMOTED } from "./bank/promoted";
import { CLUSTER_IDS } from "./clusters";
import { UNIT_TAGS } from "./units";

export * from "./clusters";

/** prompt id -> the guide units it is tagged to in units.ts */
const UNITS_OF = new Map<string, string[]>();
for (const [unit, ids] of Object.entries(UNIT_TAGS)) for (const id of ids) UNITS_OF.set(id, [...(UNITS_OF.get(id) ?? []), unit]);
/** Adds the unit tags to the prompts that have any. Nothing else about a prompt changes. */
function tagged(list: Question[]): Question[] {
  return list.map((q) => {
    const units = [...new Set([...(q.units ?? []), ...(UNITS_OF.get(q.id) ?? [])])];
    return units.length ? { ...q, units } : q;
  });
}

/** The promoted guide prompts of one cluster, in the order they were promoted. */
const promoted = (c: ClusterId) => PROMOTED.filter((q) => q.cluster === c);

/* The order is part of how a daily round is drawn: the main list, then the easy prompts, then promoted guide prompts. */
export const BANK: Record<ClusterId, Question[]> = {
  bma: tagged([...BMA, ...BMA_EASY, ...promoted("bma")]),
  ent: tagged([...ENT, ...ENT_EASY, ...promoted("ent")]),
  fin: tagged([...FIN, ...FIN_EASY, ...promoted("fin")]),
  ht: tagged([...HT, ...HT_EASY, ...promoted("ht")]),
  mkt: tagged([...MKT, ...MKT_EASY, ...promoted("mkt")]),
};
export const QUESTIONS: Question[] = CLUSTER_IDS.flatMap((c) => BANK[c]);

/** Topics in a cluster (or in the whole bank), in the order they first appear. */
export function topicsOf(choice: ClusterChoice, questions: Question[] = QUESTIONS): string[] {
  return [...new Set(questions.filter((q) => choice === "all" || q.cluster === choice).map((q) => q.topic))];
}
