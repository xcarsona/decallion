/* Originality: nothing written for the guides may repeat DECA's wording. This test compares every guide text with
   the DECA files kept in .cache/deca (the guidelines, the indicator list, the sample exam, sample role-plays), which
   is not in the repository. Where that folder is missing, as on a fresh clone or in CI, the test is skipped: run it
   on a machine that has the files before merging guide content.

   A text fails when it shares a run of RUN consecutive words with any DECA file. Runs that are ordinary English with
   no business content ("at the end of the day") would be noise, so a run only counts when it holds at least two
   words that are not on the short list of common words below. It also fails when it names a company from a DECA
   sample event. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { EVENTS } from "@/lib/events/registry";
import { FORMAT_PROMPTS } from "@/lib/guides/format-prompts";
import { isExample } from "@/lib/guides/types";
import { UNITS } from "@/lib/guides/units";
import { QUESTIONS } from "@/lib/questions";
import { GUIDES_SINCE } from "@/lib/questions/bank/since";
import bma from "@/lib/questions/defs/bma.json";
import ent from "@/lib/questions/defs/ent.json";
import fin from "@/lib/questions/defs/fin.json";
import guide from "@/lib/questions/defs/guide.json";
import ht from "@/lib/questions/defs/ht.json";
import mkt from "@/lib/questions/defs/mkt.json";

const CACHE = ".cache/deca";
const RUN = 5;
const COMMON = new Set(("a an the of and to for in on or at by with from as is are was were be been it its this that these those you your they their them he she we our " +
  "do does did not no can could will would should may might must have has had if then than so but when what who how why which there here all any each every one two " +
  "more most some such other into out up down over under about after before during while also only very much many just like get make take give use need want").split(" "));

const words = (text: string) => text.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean);
function runs(text: string): string[] {
  const w = words(text);
  const out: string[] = [];
  for (let i = 0; i + RUN <= w.length; i++) {
    const run = w.slice(i, i + RUN);
    if (run.filter((x) => !COMMON.has(x)).length >= 2) out.push(run.join(" "));
  }
  return out;
}
function cached(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? cached(path.join(dir, e.name)) : /\.(txt|json)$/.test(e.name) ? [path.join(dir, e.name)] : []));
}
const files = cached(CACHE);

/** Every text written for the guides, with where it is. */
function guideTexts(): [string, string][] {
  const out: [string, string][] = [];
  for (const u of UNITS) {
    out.push([`${u.id} title`, u.title], [`${u.id} summary`, u.summary]);
    for (const [i, card] of u.cards.entries()) {
      for (const v of isExample(card) ? Object.values(card.example) : [card]) out.push([`${u.id} card ${i + 1}`, `${v.title}. ${v.text}`]);
    }
  }
  const defs: Record<string, Record<string, string>> = { ...bma, ...ent, ...fin, ...ht, ...mkt, ...guide };
  for (const q of [...QUESTIONS.filter((p) => p.since === GUIDES_SINCE), ...FORMAT_PROMPTS]) {
    out.push([`${q.id} prompt`, q.q], [`${q.id} why`, q.why]);
    for (const row of q.a) out.push([`${q.id} answer`, row[0]]);
    for (const [answer, text] of Object.entries(defs[q.id] ?? {})) out.push([`${q.id} definition of ${answer}`, text]);
  }
  for (const line of fs.readFileSync("docs/pi-map/core.csv", "utf8").trim().split(/\r?\n/).slice(1)) {
    const cells = line.split(",");
    out.push([`indicator map ${cells[0]}`, cells[3]]);
  }
  for (const doc of ["docs/guide-review", "docs/pi-map"]) {
    if (!fs.existsSync(doc)) continue;
    for (const f of fs.readdirSync(doc).filter((n) => n.endsWith(".md"))) {
      // sentence by sentence, so a report names the place; URLs are not prose
      for (const [i, line] of fs.readFileSync(path.join(doc, f), "utf8").split(/\r?\n/).entries()) out.push([`${doc}/${f} line ${i + 1}`, line.replace(/https?:\/\/\S+/g, " ")]);
    }
  }
  return out;
}

describe.skipIf(files.length === 0)("originality against DECA's own documents", () => {
  const deca = new Map<string, string>();
  for (const f of files) {
    const raw = fs.readFileSync(f, "utf8");
    // the indicator list is JSON: only its wording is compared
    const text = f.endsWith(".json") ? (JSON.parse(raw) as { text?: string }[]).map((r) => r.text ?? "").join(" . ") : raw;
    for (const run of runs(text)) if (!deca.has(run)) deca.set(run, path.basename(f));
  }
  it("has the DECA files to compare with", () => {
    const names = files.map((f) => path.basename(f));
    for (const needed of ["pba-guidelines.txt", "core-district-sample-exam.txt", "core-indicators.json", "pi-marketing.txt"]) expect(names).toContain(needed);
    expect(names.filter((n) => /District_Event/.test(n)).length, "sample role-plays").toBeGreaterThanOrEqual(1);
    expect(deca.size).toBeGreaterThan(10000);
  });
  it(`shares no run of ${RUN} words with them`, () => {
    const hits: string[] = [];
    for (const [where, text] of guideTexts()) {
      const seen = new Set<string>();
      for (const run of runs(text)) {
        const from = deca.get(run);
        if (from && !seen.has(run)) {
          seen.add(run);
          hits.push(`${where}: "${run}" (${from})`);
        }
      }
    }
    console.info(hits.length ? `Shared runs: ${hits.length}\n${hits.join("\n")}` : "No shared runs.");
    expect(hits).toEqual([]);
  });
  it("names no company from a DECA sample event", () => {
    // business names in the sample role-plays: capitalised runs that the event text itself puts in capitals
    const names = new Set<string>();
    for (const f of files.filter((n) => /District_Event/.test(n))) {
      for (const m of fs.readFileSync(f, "utf8").matchAll(/\b[A-Z][A-Z&’']{2,}(?: [A-Z][A-Z&’']{2,}){1,3}\b/g)) names.add(m[0].toLowerCase());
    }
    const generic = /^(event situation|judge|participant|instructions|performance indicators?|career cluster|instructional area|principles of|century skills|did the participant|judges? (role|instructions|evaluation)|total score|exceeds expectations|meets expectations|below expectations|little\/no value|participant instructions|business administration core|district event|sample event)/;
    // An event title is printed in capitals too, sometimes across a line break, so a piece of it can look like a
    // company name. A run that is part of an event’s own official name (from the registry) is not one. The owner
    // approved this exception on 3 December 2026; every other capitalised run is still checked.
    const official = EVENTS.map((e) => " " + words(e.name).join(" ") + " ");
    const ofAnEventName = (n: string) => official.some((name) => name.includes(" " + words(n).join(" ") + " "));
    const made = [...names].filter((n) => !generic.test(n) && !ofAnEventName(n));
    const hits: string[] = [];
    for (const [where, text] of guideTexts()) {
      const flat = " " + words(text).join(" ") + " ";
      for (const n of made) if (words(n).length >= 2 && flat.includes(" " + words(n).join(" ") + " ")) hits.push(`${where}: ${n}`);
    }
    console.info(`Capitalised names found in the sample events: ${made.join("; ") || "none"}`);
    expect(hits).toEqual([]);
  });
});
