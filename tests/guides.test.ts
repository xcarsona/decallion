/* Event guides: the units, their prompts, the event test, checkpoints and saved progress. */
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { eventByCode, EVENTS } from "@/lib/events/registry";
import { EVENT_RECIPES, ROUND_SIZE, dailyIds, dailyRound, eventRound, match, twins, validate } from "@/lib/game-engine";
import { GUIDE_EVENTS, guideEvent, guideUnit, guideUnits, unitNote } from "@/lib/guides";
import { FORMAT_PROMPTS } from "@/lib/guides/format-prompts";
import { CORE_GROUPS, CORE_UNIT_IDS, FORMAT_UNIT, districtUnits, examShare, groupOfUnit, pathFor, settingUnit } from "@/lib/guides/path";
import { ALL_PROMPTS, CHECKPOINT_MAX_DIFF, GUIDE_PROMPTS, checkpointRound, unitPrompts } from "@/lib/guides/prompts";
import {
  CHECKPOINT_PASS, CHECKPOINT_SIZE, TESTS_CAP, blank, clearUnit, eventProgress, isCleared, needsReview, passes, pathProgress, recordTest, sanitize, unitsToRevisit,
  type TestResult,
} from "@/lib/guides/progress";
import { UNIT_TITLES } from "@/lib/guides/titles";
import { cardFor, isExample, wordCount } from "@/lib/guides/types";
import { UNITS, unitById } from "@/lib/guides/units";
import { MODES, makeRound, sanitize as sanitizeLog } from "@/lib/log";
import { BANK, CLUSTER_IDS, QUESTIONS } from "@/lib/questions";
import { BMA_GUIDES } from "@/lib/questions/bank/bma-guides";
import { ENT_GUIDES } from "@/lib/questions/bank/ent-guides";
import { FIN_GUIDES } from "@/lib/questions/bank/fin-guides";
import { HT_GUIDES } from "@/lib/questions/bank/ht-guides";
import { MKT_GUIDES } from "@/lib/questions/bank/mkt-guides";
import { PROMOTED } from "@/lib/questions/bank/promoted";
import guideDefs from "@/lib/questions/defs/guide.json";
import { UNIT_TAGS } from "@/lib/questions/units";
import fixture from "./fixtures/daily-rounds.json";

const PMK = eventByCode("PMK")!;
const NEW_BANK = [...BMA_GUIDES, ...ENT_GUIDES, ...FIN_GUIDES, ...HT_GUIDES, ...MKT_GUIDES];
const map = fs.readFileSync("docs/pi-map/core.csv", "utf8").trim().split(/\r?\n/).slice(1).map((line) => {
  const cells = [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].map((m) => m[1].replace(/^"|"$/g, ""));
  return { code: cells[0], level: cells[2], unit: cells[4], covered: cells[5] };
});
/** A random source that always gives the same numbers, so a failing draw can be found again. */
function seeded(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}
const FIXTURE_DAYS = Object.keys(fixture as Record<string, unknown>).map(Number).filter((n) => n > 20000000);

describe("guide units", () => {
  it("has written every unit on the path of every shipped guide", () => {
    expect(GUIDE_EVENTS.map((e) => e.code)).toEqual(["PMK", "PHT", "PFN", "PBM", "PEN"]);
    for (const event of GUIDE_EVENTS) {
      expect(pathFor(event).filter((id) => !unitById(id)), event.code).toEqual([]);
      expect(guideUnits(event).map((u) => u.id)).toEqual(pathFor(event));
    }
    expect(pathFor(PMK)).toEqual([settingUnit(PMK), ...CORE_UNIT_IDS, FORMAT_UNIT]);
    expect(pathFor(PMK).length).toBe(15);
  });
  it("gives each unit five to seven cards of at most 80 words, one of them a worked example", () => {
    const off: string[] = [];
    for (const u of UNITS) {
      if (u.cards.length < 5 || u.cards.length > 7) off.push(`${u.id}: ${u.cards.length} cards`);
      if (u.cards.filter(isExample).length !== 1) off.push(`${u.id}: needs exactly one worked example`);
      if (!u.title || !u.summary || wordCount(u.summary) > 30) off.push(`${u.id}: title and a summary of at most 30 words`);
      if (UNIT_TITLES[u.id] !== u.title) off.push(`${u.id}: lib/guides/titles.ts does not match`);
      const kind = u.id.startsWith("core-") ? "core" : u.id.startsWith("set-") ? "setting" : "format";
      if (u.kind !== kind) off.push(`${u.id}: kind ${u.kind}`);
      for (const [i, card] of u.cards.entries()) {
        const versions = isExample(card) ? Object.values(card.example) : [card];
        if (!versions.length) off.push(`${u.id} card ${i + 1}: an example with no version`);
        for (const v of versions) {
          if (!v.title || wordCount(v.title) > 9) off.push(`${u.id} card ${i + 1}: title of at most 9 words`);
          const words = wordCount(v.text);
          if (words > 80 || words < 20) off.push(`${u.id} card ${i + 1}: ${words} words`);
          if (/!/.test(v.text)) off.push(`${u.id} card ${i + 1}: exclamation mark`);
          // One exception, decided by the site owner: the seven marketing functions (MK:002) are DECA's own grouping,
          // and other sources list them differently, so that card must say whose list it is.
          const decaList = !isExample(card) && card.codes.includes("MK:002") && /^DECA groups marketing into seven functions\./.test(v.text);
          if (u.kind !== "format" && !decaList && /\bDECA\b/.test(v.title + v.text)) off.push(`${u.id} card ${i + 1}: a lesson card does not mention DECA`);
          if (decaList && /\bDECA\b/.test(v.text.slice(4))) off.push(`${u.id} card ${i + 1}: DECA is named once, as the owner of the list`);
          // the numbers of an event (minutes, indicators, points) are shown from lib/events, never written on a card
          if (u.kind === "format" && /\d/.test(v.title + v.text)) off.push(`${u.id} card ${i + 1}: a digit on a format card`);
        }
      }
    }
    expect(off).toEqual([]);
    expect(Object.keys(UNIT_TITLES).sort()).toEqual(UNITS.map((u) => u.id).sort());
  });
  it("shows each guide a worked example set in its own cluster", () => {
    for (const event of GUIDE_EVENTS) {
      for (const u of guideUnits(event)) {
        const example = u.cards.find(isExample)!;
        expect(example.example[event.cluster], `${event.code} ${u.id}`).toBeTruthy();
        expect(cardFor(example, event.cluster)).toMatchObject({ isExample: true, title: example.example[event.cluster]!.title });
      }
    }
  });
  it("puts only indicators below specialist level on cards, each on a card of its own unit", () => {
    const off: string[] = [];
    for (const u of UNITS) {
      for (const code of u.cards.flatMap((c) => c.codes)) {
        const row = map.find((r) => r.code === code);
        if (!row) off.push(`${u.id}: ${code} is not a Core indicator`);
        else if (row.level === "SP") off.push(`${u.id}: ${code} is a specialist indicator`);
        else if (u.kind === "core" && row.unit !== u.id) off.push(`${u.id}: ${code} belongs to ${row.unit}`);
      }
    }
    expect(off).toEqual([]);
  });
  it("teaches every indicator the map plans, which is at least nine tenths of those below specialist level", () => {
    const onCard = new Map(UNITS.filter((u) => u.kind === "core").map((u) => [u.id, new Set(u.cards.flatMap((c) => c.codes))]));
    const planned = map.filter((r) => r.covered === "planned");
    expect(planned.filter((r) => !onCard.get(r.unit)?.has(r.code)).map((r) => r.code)).toEqual([]);
    // and nothing is on a card that the map says is skipped or held back
    const plannedCodes = new Set(planned.map((r) => r.code));
    expect(UNITS.filter((u) => u.kind === "core").flatMap((u) => u.cards.flatMap((c) => c.codes)).filter((c) => !plannedCodes.has(c))).toEqual([]);
    const taught = map.filter((r) => r.level !== "SP");
    expect(planned.length / taught.length).toBeGreaterThanOrEqual(0.9);
  });
  it("uses key terms that are answers on the unit's own boards", () => {
    const off: string[] = [];
    for (const u of UNITS) {
      if (u.keyTerms.length < 4 || u.keyTerms.length > 8) off.push(`${u.id}: ${u.keyTerms.length} key terms`);
      const mine = unitPrompts(u.id);
      for (const k of u.keyTerms) {
        const q = mine.find((p) => p.id === k.promptId);
        if (!q) off.push(`${u.id}: ${k.promptId} is not one of the unit's prompts`);
        else if (!q.a.some((r) => r[0] === k.answer)) off.push(`${u.id}: '${k.answer}' is not on the board of ${k.promptId}`);
      }
    }
    expect(off).toEqual([]);
  });
  it("describes a Core unit by its area and share of the exam", () => {
    expect(unitNote(unitById("core-emotional-intelligence-2")!)).toBe("Emotional Intelligence, part 2 of 3 · 22 of 100 district exam questions for the whole area");
    expect(unitNote(unitById("core-economics")!)).toBe("Economics · 7 of 100 district exam questions");
    expect(unitNote(unitById("set-pmk")!)).toBeUndefined();
    expect(CORE_GROUPS.reduce((n, g) => n + examShare(g), 0)).toBe(100);
  });
  it("finds a guide only at its own lower-case address", () => {
    expect(guideEvent("pmk")?.code).toBe("PMK");
    expect(guideEvent("PMK")).toBeUndefined();
    expect(guideEvent("pht")?.code).toBe("PHT");
    expect(guideEvent("pse")).toBeUndefined(); // not shipped yet
    expect(guideUnit(PMK, "set-pht")).toBeUndefined();
    expect(guideUnit(PMK, "core-economics")?.id).toBe("core-economics");
  });
});

describe("guide prompts", () => {
  it("tags only prompts and units that exist", () => {
    const ids = new Set(QUESTIONS.map((q) => q.id));
    for (const [unit, tags] of Object.entries(UNIT_TAGS)) {
      expect(unitById(unit), unit).toBeTruthy();
      expect(tags.filter((id) => !ids.has(id)), unit).toEqual([]);
      expect(new Set(tags).size, unit).toBe(tags.length);
    }
    for (const q of ALL_PROMPTS) for (const u of q.units ?? []) expect(unitById(u), `${q.id} ${u}`).toBeTruthy();
    // a tag adds `units` and changes nothing else
    const tagged = QUESTIONS.find((q) => q.id === UNIT_TAGS["core-economics"][0])!;
    expect(tagged.units).toContain("core-economics");
  });
  it("gives every unit at least 11 easy or medium prompts", () => {
    for (const u of UNITS) expect(unitPrompts(u.id).filter((q) => q.diff <= 2).length, u.id).toBeGreaterThanOrEqual(11);
  });
  it("holds every new prompt to the easy-prompt gates", () => {
    const off: string[] = [];
    const check = (q: (typeof QUESTIONS)[number], minRows: number, minLow: number) => {
      const m = /^(.*\S)\s+\(like ([^()]+)\)$/.exec(q.q);
      const example = m ? match(q, m[2]) : null;
      if (!m || !example || example[1] > 2) off.push(`${q.id}: must end with an example that is a common answer on the board`);
      if (m && wordCount(m[1]) > 14) off.push(`${q.id}: more than 14 words before the example`);
      if (q.diff !== 1 && q.diff !== 2) off.push(`${q.id}: difficulty 1 or 2`);
      if (q.a.length < minRows) off.push(`${q.id}: ${q.a.length} answers`);
      if (q.a.filter((r) => r[1] <= 2).length < minLow) off.push(`${q.id}: too few answers at the two easiest levels`);
      if (q.a.filter((r) => r[1] >= 5).length > q.a.length * 0.35) off.push(`${q.id}: too many answers at the two rarest levels`);
      if (q.a.some((r) => r[0].length > 40)) off.push(`${q.id}: an answer over 40 characters`);
      if (/\b(types? of|terms?)\b/i.test(q.q)) off.push(`${q.id}: asks for types or terms`);
      if (!q.units?.length) off.push(`${q.id}: belongs to no unit`);
    };
    expect(NEW_BANK.length).toBeGreaterThan(0);
    for (const q of NEW_BANK) {
      check(q, 20, 6);
      if (q.since !== undefined) off.push(`${q.id}: a guide-only prompt has no start day (see bank/promoted.ts)`);
    }
    for (const q of FORMAT_PROMPTS) {
      check(q, 12, 4);
      if (q.cluster !== "bma" || !q.units?.includes(FORMAT_UNIT) || q.since) off.push(`${q.id}: a format prompt is in bma, in the format unit, with no start day`);
    }
    expect(off).toEqual([]);
    expect(validate(ALL_PROMPTS)).toEqual([]);
  });
  it("keeps the guide prompts out of the bank, and a promoted one last in its cluster with a start day", () => {
    const banked = new Set(QUESTIONS.map((q) => q.id));
    expect(GUIDE_PROMPTS.filter((q) => banked.has(q.id)).map((q) => q.id)).toEqual([]);
    expect(GUIDE_PROMPTS.length).toBe(NEW_BANK.length + FORMAT_PROMPTS.length);
    expect(ALL_PROMPTS.length).toBe(QUESTIONS.length + GUIDE_PROMPTS.length);
    // a promoted prompt is in the game from its start day: it has one, it sits after the older prompts of its
    // cluster, and it has left the guides file
    const guideOnly = new Set(GUIDE_PROMPTS.map((q) => q.id));
    expect(PROMOTED.filter((q) => !q.since || !q.units?.length || guideOnly.has(q.id)).map((q) => q.id)).toEqual([]);
    for (const c of CLUSTER_IDS) {
      const mine = PROMOTED.filter((q) => q.cluster === c).map((q) => q.id);
      expect(BANK[c].slice(BANK[c].length - mine.length).map((q) => q.id), c).toEqual(mine);
    }
  });
  it("keeps every new prompt out of the daily rounds until its start day", () => {
    const fresh = new Set([...NEW_BANK, ...GUIDE_PROMPTS].map((q) => q.id));
    for (const day of FIXTURE_DAYS) expect([...dailyIds(QUESTIONS, day)].filter((id) => fresh.has(id)), String(day)).toEqual([]);
  });
  it("defines every answer of the guide prompts, with nothing left over", () => {
    const defs = guideDefs as Record<string, Record<string, string>>;
    const mine = [...GUIDE_PROMPTS, ...PROMOTED];
    expect(Object.keys(defs).sort()).toEqual(mine.map((q) => q.id).sort());
    for (const q of mine) {
      expect(Object.keys(defs[q.id]).sort(), q.id).toEqual(q.a.map((r) => r[0]).sort());
      for (const [answer, text] of Object.entries(defs[q.id])) {
        expect(text.length, `${q.id} ${answer}`).toBeGreaterThanOrEqual(25);
        expect(text.length, `${q.id} ${answer}`).toBeLessThanOrEqual(240);
        expect(text, `${q.id} ${answer}`).toMatch(/\.$/);
      }
    }
  });
});

describe("event test", () => {
  const groupsOf = (round: typeof QUESTIONS) => new Set(round.flatMap((q) => (q.units ?? []).map((u) => groupOfUnit(u)).filter(Boolean)));
  it("has at least 60 easy or medium prompts to draw on for every guide", () => {
    for (const event of GUIDE_EVENTS) {
      const path = pathFor(event);
      const pool = ALL_PROMPTS.filter((q) => q.diff <= 2 && q.units?.some((u) => path.includes(u)));
      expect(pool.length, event.code).toBeGreaterThanOrEqual(60);
      // the setting unit can fill its own slot, and a checkpoint, without help
      expect(pool.filter((q) => q.units!.includes(settingUnit(event))).length, event.code).toBeGreaterThanOrEqual(11);
    }
  });
  it("draws seven prompts by the recipe: easy or medium, no repeats or near-copies, easiest first", () => {
    expect(EVENT_RECIPES.principles!.reduce((n, s) => n + s.count, 0)).toBe(ROUND_SIZE);
    expect(districtUnits(PMK)).toEqual(["core-customer-relations"]);
    for (const event of GUIDE_EVENTS) for (let seed = 1; seed <= 300; seed++) {
      const path = pathFor(event);
      const district = districtUnits(event);
      expect(district.length, event.code).toBeGreaterThan(0);
      const round = eventRound(ALL_PROMPTS, event, { rand: seeded(seed) });
      const where = `${event.code} seed ${seed}: ${round.map((q) => q.id).join(" ")}`;
      expect(round.length, where).toBe(ROUND_SIZE);
      expect(new Set(round.map((q) => q.id)).size, where).toBe(ROUND_SIZE);
      expect(round.every((q) => q.diff <= 2 && q.units?.some((u) => path.includes(u))), where).toBe(true);
      expect(round.map((q) => q.diff), where).toEqual(round.map((q) => q.diff).slice().sort());
      for (const [i, a] of round.entries()) for (const b of round.slice(i + 1)) expect(twins(a, b), `${where}: ${a.id} and ${b.id}`).toBe(false);
      expect(round.some((q) => q.units!.includes(settingUnit(event))), where).toBe(true);
      expect(round.some((q) => q.units!.some((u) => district.includes(u))), where).toBe(true);
      // five Core prompts from five different areas
      expect(groupsOf(round).size, where).toBeGreaterThanOrEqual(5);
    }
  });
  it("draws the Core areas in proportion to the exam blueprint", () => {
    const seen = new Map<string, number>();
    for (let seed = 1; seed <= 400; seed++) {
      for (const g of groupsOf(eventRound(ALL_PROMPTS, PMK, { rand: seeded(seed * 7) }))) seen.set(g!.units[0], (seen.get(g!.units[0]) ?? 0) + 1);
    }
    const count = (unit: string) => seen.get(unit) ?? 0;
    expect(count("core-emotional-intelligence-1")).toBeGreaterThan(count("core-economics"));
    expect(count("core-financial-analysis-1")).toBeGreaterThan(count("core-foundations"));
    expect(count("core-economics")).toBeGreaterThan(0);
  });
  it("gives everyone the same event round on one day, and a different one the next", () => {
    const ids = (day: number) => eventRound(ALL_PROMPTS, PMK, { day }).map((q) => q.id);
    expect(ids(20261202)).toEqual(ids(20261202));
    expect(ids(20261202).length).toBe(ROUND_SIZE);
    expect(ids(20261203)).not.toEqual(ids(20261202));
    // the order of the bank does not matter
    expect(eventRound(ALL_PROMPTS.slice().reverse(), PMK, { day: 20261202 }).map((q) => q.id)).toEqual(ids(20261202));
  });
  it("never uses a prompt from that day's daily rounds", () => {
    for (const day of FIXTURE_DAYS) {
      const avoid = dailyIds(QUESTIONS, day);
      expect(avoid.size).toBeGreaterThanOrEqual(ROUND_SIZE);
      for (const cluster of ["all", ...CLUSTER_IDS] as const) for (const q of dailyRound(QUESTIONS, cluster, day)) expect(avoid.has(q.id)).toBe(true);
      for (const event of GUIDE_EVENTS) {
        const round = eventRound(ALL_PROMPTS, event, { day, avoid });
        expect(round.length, event.code + " " + day).toBe(ROUND_SIZE);
        expect(round.filter((q) => avoid.has(q.id)), event.code + " " + day).toEqual([]);
      }
    }
  });
  it("draws nothing for an event whose family has no recipe, or when the prompts run out", () => {
    expect(eventRound(ALL_PROMPTS, eventByCode("AAM")!, { day: 20261202 })).toEqual([]);
    expect(eventRound(ALL_PROMPTS.filter((q) => !q.units?.includes(settingUnit(PMK))), PMK, { day: 20261202 })).toEqual([]);
    expect(eventRound([], PMK)).toEqual([]);
  });
  it("leaves the daily rounds as they were", () => {
    // the fixture test pins them; here, the same rounds come out with or without any promoted guide prompts
    const before = QUESTIONS.filter((q) => !PROMOTED.includes(q));
    for (const day of FIXTURE_DAYS.slice(-3)) {
      for (const cluster of ["all", ...CLUSTER_IDS] as const) {
        expect(dailyRound(QUESTIONS, cluster, day).map((q) => q.id)).toEqual(dailyRound(before, cluster, day).map((q) => q.id));
      }
    }
  });
});

describe("checkpoints", () => {
  it("draws three easy or medium prompts of the unit, none a near-copy of another", () => {
    for (const u of UNITS) {
      for (let seed = 1; seed <= 40; seed++) {
        const round = checkpointRound(u.id, CHECKPOINT_SIZE, { rand: seeded(seed) });
        expect(round.length, u.id).toBe(CHECKPOINT_SIZE);
        expect(round.every((q) => q.diff <= CHECKPOINT_MAX_DIFF && q.units!.includes(u.id)), u.id).toBe(true);
        for (const [i, a] of round.entries()) for (const b of round.slice(i + 1)) expect(twins(a, b), `${u.id}: ${a.id} ${b.id}`).toBe(false);
      }
    }
  });
  it("still has three prompts for every unit on a day when the daily rounds are left out", () => {
    for (const day of FIXTURE_DAYS) {
      const avoid = dailyIds(QUESTIONS, day);
      for (const u of UNITS) {
        const round = checkpointRound(u.id, CHECKPOINT_SIZE, { avoid, rand: seeded(day) });
        expect(round.length, `${u.id} on ${day}`).toBe(CHECKPOINT_SIZE);
        expect(round.filter((q) => avoid.has(q.id))).toEqual([]);
      }
    }
  });
  it("clears a unit on two of three", () => {
    expect([CHECKPOINT_SIZE, CHECKPOINT_PASS]).toEqual([3, 2]);
    expect([0, 1, 2, 3].map(passes)).toEqual([false, false, true, true]);
  });
});

describe("guide progress", () => {
  const test = (flagged: string[], at = "2026-12-02T15:00:00.000Z"): TestResult => ({ at, day: 20261202, score: 300, credit: 5, total: 7, shared: false, flagged });
  const path = pathFor(PMK);
  it("clears a unit once, in every guide", () => {
    let p = clearUnit(blank(), "core-economics");
    p = clearUnit(p, "core-economics");
    expect(p.cleared).toEqual(["core-economics"]);
    expect(isCleared(p, "core-economics")).toBe(true);
    expect(isCleared(p, "core-operations")).toBe(false);
  });
  it("sends the player back to the units of the prompts that got no credit, in path order", () => {
    const missed = [{ units: ["core-economics", "set-pht"] }, { units: ["set-pmk", "core-foundations"] }, {}];
    expect(unitsToRevisit(missed, path)).toEqual(["set-pmk", "core-economics", "core-foundations"]);
    expect(unitsToRevisit([], path)).toEqual([]);
  });
  it("keeps a review flag until the unit's checkpoint is cleared again", () => {
    let p = clearUnit(blank(), "core-economics");
    p = recordTest(p, "PMK", test(["core-economics", "set-pmk"]));
    expect(needsReview(p, "PMK", "core-economics")).toBe(true);
    expect(isCleared(p, "core-economics")).toBe(true); // flagged, not un-cleared
    expect(needsReview(p, "PHT", "core-economics")).toBe(false);
    expect(pathProgress(p, "PMK", path)).toEqual({ cleared: 1, total: 15, review: ["set-pmk", "core-economics"], next: "set-pmk" });
    p = recordTest(p, "PMK", test(["set-pmk"], "2026-12-02T16:00:00.000Z"));
    expect(eventProgress(p, "PMK").flagged).toEqual(["core-economics", "set-pmk"]);
    expect(eventProgress(p, "PMK").tests.map((t) => t.at)).toEqual(["2026-12-02T16:00:00.000Z", "2026-12-02T15:00:00.000Z"]);
    p = clearUnit(p, "set-pmk");
    p = clearUnit(p, "core-economics");
    expect(eventProgress(p, "PMK").flagged).toEqual([]);
    expect(pathProgress(p, "PMK", path).next).toBe("core-emotional-intelligence-1");
  });
  it("works through the path in order and ends with nothing next", () => {
    expect(pathProgress(blank(), "PMK", path)).toEqual({ cleared: 0, total: 15, review: [], next: "set-pmk" });
    const all = path.reduce(clearUnit, blank());
    expect(pathProgress(all, "PMK", path)).toEqual({ cleared: 15, total: 15, review: [], next: null });
  });
  it("keeps only the newest test results", () => {
    let p = blank();
    for (let i = 0; i < TESTS_CAP + 5; i++) p = recordTest(p, "PMK", test([], new Date(Date.UTC(2026, 11, 2, 0, i)).toISOString()));
    expect(eventProgress(p, "PMK").tests.length).toBe(TESTS_CAP);
    expect(eventProgress(p, "PMK").tests[0].at).toBe(new Date(Date.UTC(2026, 11, 2, 0, TESTS_CAP + 4)).toISOString());
  });
  it("reads damaged saves without failing", () => {
    expect(sanitize(null)).toEqual(blank());
    expect(sanitize("x")).toEqual(blank());
    expect(sanitize({ cleared: ["core-economics", 5, "core-economics", "<script>"], events: [] })).toEqual({ cleared: ["core-economics"], events: {} });
    const saved = sanitize({
      cleared: ["set-pmk"],
      events: { PMK: { flagged: ["core-economics", null], tests: [test(["set-pmk"]), { at: "never" }, { at: "2026-12-02T15:00:00.000Z", credit: 99, total: 7, score: -4 }] }, "bad code": { flagged: [], tests: [] }, PHT: 7 },
    });
    expect(Object.keys(saved.events)).toEqual(["PMK"]);
    expect(saved.events.PMK.flagged).toEqual(["core-economics"]);
    expect(saved.events.PMK.tests.length).toBe(2);
    expect(saved.events.PMK.tests[1]).toMatchObject({ credit: 0, total: 7, score: 0, shared: false, flagged: [] }); // an impossible number reads as 0
    expect(sanitize(JSON.parse(JSON.stringify(saved)))).toEqual(saved);
  });
});

describe("event tests in the training log", () => {
  it("logs an event test under its own mode, with the event's code, and never as counted", () => {
    expect(MODES).toContain("event");
    const round = makeRound({ at: new Date("2026-12-02T15:00:00Z"), day: 20261202, cluster: "mkt", mode: "event", score: 120, counted: false, log: [], event: "PMK", id: "r1" });
    expect(round).toMatchObject({ mode: "event", event: "PMK", counted: false });
    expect(sanitizeLog(JSON.parse(JSON.stringify([round])))).toEqual([round]);
    expect(sanitizeLog([{ ...round, event: "not a code" }])[0].event).toBeUndefined();
    // an ordinary round carries no event
    expect("event" in makeRound({ at: new Date(), day: 20261202, cluster: "mkt", mode: "daily", score: 1, counted: true, log: [] })).toBe(false);
  });
  it("lists no guide for an event until it ships", () => {
    expect(EVENTS.filter((e) => e.guide && !pathFor(e).length)).toEqual([]);
  });
});
