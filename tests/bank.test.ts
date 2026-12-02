/* Checks on the question bank only. Run alone with: npx vitest run tests/bank.test.ts */
import { describe, expect, it } from "vitest";
import { BANK, CLUSTERS, CLUSTER_IDS, QUESTIONS, topicsOf } from "@/lib/questions";
import { DAILY_MIN, countByCluster, dailyEnabled, match, validate } from "@/lib/game-engine";
import { BMA_EASY } from "@/lib/questions/bank/bma-easy";
import { ENT_EASY } from "@/lib/questions/bank/ent-easy";
import { FIN_EASY } from "@/lib/questions/bank/fin-easy";
import { HT_EASY } from "@/lib/questions/bank/ht-easy";
import { MKT_EASY } from "@/lib/questions/bank/mkt-easy";

describe("question bank", () => {
  it("has no data problems", () => {
    expect(validate(QUESTIONS)).toEqual([]);
  });
  it("keeps every prompt in the file for its cluster", () => {
    for (const c of CLUSTER_IDS) expect(BANK[c].filter((q) => q.cluster !== c).map((q) => q.id)).toEqual([]);
  });
  it("reports how many prompts each cluster has", () => {
    const counts = countByCluster(QUESTIONS);
    const lines = CLUSTER_IDS.map((c) => {
      const daily = dailyEnabled(QUESTIONS, c) ? "on" : "off until " + DAILY_MIN;
      return "  " + c.padEnd(4) + String(counts[c]).padStart(4) + "  " + CLUSTERS[c].name + " (" + topicsOf(c).length + " topics, daily " + daily + ")";
    });
    console.info(["Prompts per cluster:", ...lines, "  all " + String(QUESTIONS.length).padStart(4)].join("\n"));
    expect(Object.values(counts).reduce((a, b) => a + b, 0)).toBe(QUESTIONS.length);
    for (const c of CLUSTER_IDS) expect(counts[c]).toBeGreaterThanOrEqual(125);
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(625);
  });
  it("opens the daily round in every cluster", () => {
    for (const c of CLUSTER_IDS) expect(dailyEnabled(QUESTIONS, c)).toBe(true);
    expect(dailyEnabled(QUESTIONS, "all")).toBe(true);
  });
  it("gives every prompt added since the original bank at least 8 answers", () => {
    // Prompts from the original 39 that may stay shorter: they are near-closed sets.
    const original = new Set(["BMA-01", "ECO-01", "ECO-02", "POB-01", "POB-03", "LAW-01", "LAW-02", "LAW-03", "PFL-02", "ACC-02", "MKT-02", "MKT-05", "SEL-03"]);
    const off = QUESTIONS.filter((q) => !original.has(q.id) && q.a.length < 8).map((q) => q.id + ": " + q.a.length);
    expect(off).toEqual([]);
  });
  it("keeps the easy prompts easy: an example on the board, a wide board, plenty of common answers", () => {
    const off: string[] = [];
    // chosen by file, not by id: the SPE- prompts in ht.ts also end in "E-" and two digits
    const easy = [...BMA_EASY, ...ENT_EASY, ...FIN_EASY, ...HT_EASY, ...MKT_EASY];
    expect(easy.length).toBe(250);
    for (const q of easy) {
      if (!/E-\d\d$/.test(q.id)) off.push(q.id + ": an easy prompt's id ends in E- and two digits");
      const m = /\(like ([^()]+)\)$/.exec(q.q);
      const example = m ? match(q, m[1]) : null;
      if (!example || example[1] > 2) off.push(q.id + ": the example is not a common answer on the board");
      if (q.diff !== 1 || !q.since) off.push(q.id + ": must be difficulty 1 with a start day");
      if (q.a.length < 20) off.push(q.id + ": fewer than 20 answers");
      if (q.a.filter((r) => r[1] <= 2).length < 6) off.push(q.id + ": fewer than 6 answers at the two easiest levels");
    }
    expect(off).toEqual([]);
    for (const c of CLUSTER_IDS) expect(BANK[c].filter((q) => q.diff === 1).length / BANK[c].length, c).toBeGreaterThan(0.5);
  });
  it("spreads each cluster over several topics and all three difficulties", () => {
    for (const c of CLUSTER_IDS) {
      const topics = topicsOf(c);
      expect(topics.length).toBeGreaterThanOrEqual(5);
      for (const t of topics) expect(BANK[c].filter((q) => q.topic === t).length, c + " " + t).toBeGreaterThanOrEqual(4);
      for (const d of [1, 2, 3]) expect(BANK[c].filter((q) => q.diff === d).length, c + " difficulty " + d).toBeGreaterThanOrEqual(5);
    }
  });
});
