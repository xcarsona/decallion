/* Safety net: the daily rounds that have already been played must never change. The fixture holds the prompt ids
   dailyRound() gave for every cluster choice on 14 days (19 November to 2 December 2026), taken from main before the
   event guides were added. If this fails, a change has altered rounds players already saw: fix the change, not the
   fixture. */
import { describe, expect, it } from "vitest";
import { dailyRound } from "@/lib/game-engine";
import { QUESTIONS } from "@/lib/questions";
import type { ClusterChoice } from "@/types";
import fixture from "./fixtures/daily-rounds.json";

describe("daily rounds already played", () => {
  const days = Object.entries(fixture as Record<string, Record<string, string[]>>);
  it("covers 14 days and all six cluster choices", () => {
    expect(days.length).toBe(14);
    for (const [, rounds] of days) expect(Object.keys(rounds).sort()).toEqual(["all", "bma", "ent", "fin", "ht", "mkt"]);
  });
  it.each(days)("are unchanged on %s", (day, rounds) => {
    for (const [cluster, ids] of Object.entries(rounds)) {
      expect(dailyRound(QUESTIONS, cluster as ClusterChoice, Number(day)).map((q) => q.id), cluster + " " + day).toEqual(ids);
    }
  });
});
