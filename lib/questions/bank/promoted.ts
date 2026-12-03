/* Guide prompts that have been promoted into the game. Data only. The format is described in lib/questions/index.ts.

   The prompts in <cluster>-guides.ts are used by the event guides only. To put one in Daily, Practice and Unlimited
   as well, cut its whole entry from that file and paste it here, then give it a `since` day: the day after the
   deploy, as a number, for example `since:20270115`. Keep earlier entries where they are and add new ones at the
   end. The prompt keeps its `units`, so the guides go on using it. `npm test` fails if a prompt here has no `since`
   or is still in a guides file. */
import type { Question } from "@/types";

export const PROMOTED: Question[] = [];
