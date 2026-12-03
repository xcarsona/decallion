/* Guide progress: which units a player has cleared, which are flagged for review, and their event test results. Kept
   in this browser's storage only, like the training log and the study list. Pure functions first, storage after.

   A unit is cleared by getting credit on two of the three prompts of its checkpoint. Core units are shared by every
   guide, so a cleared unit is cleared in all of them. An event test flags the units of each prompt that got no credit;
   a flag stays until that unit's checkpoint is cleared again. */

export const GUIDES_KEY = "decallion-guides-v1";
/** Event test results kept per event, newest first. */
export const TESTS_CAP = 20;
/** Credit needed on a checkpoint's prompts to clear a unit. */
export const CHECKPOINT_SIZE = 3;
export const CHECKPOINT_PASS = 2;

export interface TestResult {
  /** When the test finished, ISO date-time (UTC). */
  at: string;
  /** The date (Eastern Time) it was started, as a day key. */
  day: number;
  score: number;
  /** Prompts that got credit, and prompts in the test. */
  credit: number;
  total: number;
  /** True for the day's shared event round, false for a freshly drawn event test. */
  shared: boolean;
  /** Units flagged for review by this test. */
  flagged: string[];
}
export interface EventProgress {
  /** Units flagged for review, in the order they were flagged. */
  flagged: string[];
  tests: TestResult[];
}
export interface GuideProgress {
  /** Units whose checkpoint has been cleared, in any guide. */
  cleared: string[];
  /** By event code. */
  events: Record<string, EventProgress>;
}

export const blank = (): GuideProgress => ({ cleared: [], events: {} });
export const eventProgress = (p: GuideProgress, code: string): EventProgress => p.events[code] ?? { flagged: [], tests: [] };
export const isCleared = (p: GuideProgress, unit: string) => p.cleared.includes(unit);
/** True when an event test has sent the player back to this unit. */
export const needsReview = (p: GuideProgress, code: string, unit: string) => eventProgress(p, code).flagged.includes(unit);
export const passes = (credit: number) => credit >= CHECKPOINT_PASS;

/** A cleared checkpoint: the unit is cleared, and its review flag is lifted in every guide. */
export function clearUnit(p: GuideProgress, unit: string): GuideProgress {
  const events: GuideProgress["events"] = {};
  for (const [code, e] of Object.entries(p.events)) events[code] = { ...e, flagged: e.flagged.filter((u) => u !== unit) };
  return { cleared: p.cleared.includes(unit) ? p.cleared : [...p.cleared, unit], events };
}

/** The units an event test sends the player back to: for each prompt with no credit, the units it is tagged to that
    are on this event's path, in path order. */
export function unitsToRevisit(missed: { units?: string[] }[], path: string[]): string[] {
  const hit = new Set(missed.flatMap((q) => q.units ?? []));
  return path.filter((u) => hit.has(u));
}

/** A finished event test: saved newest first, and its units flagged for review. */
export function recordTest(p: GuideProgress, code: string, result: TestResult): GuideProgress {
  const e = eventProgress(p, code);
  const flagged = [...e.flagged, ...result.flagged.filter((u) => !e.flagged.includes(u))];
  return { cleared: p.cleared, events: { ...p.events, [code]: { flagged, tests: [result, ...e.tests].slice(0, TESTS_CAP) } } };
}

/** How far along a path the player is. */
export function pathProgress(p: GuideProgress, code: string, path: string[]): { cleared: number; total: number; review: string[]; next: string | null } {
  const review = path.filter((u) => needsReview(p, code, u));
  return { cleared: path.filter((u) => isCleared(p, u)).length, total: path.length, review, next: review[0] ?? path.find((u) => !isCleared(p, u)) ?? null };
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const count = (v: unknown, max: number) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max ? v : 0);
const unitIds = (v: unknown): string[] => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string" && /^[a-z][a-z0-9-]{2,60}$/.test(x)))].slice(0, 200) : []);

/** Reads whatever was saved and keeps only well-formed progress. */
export function sanitize(raw: unknown): GuideProgress {
  if (!isObject(raw)) return blank();
  const out: GuideProgress = { cleared: unitIds(raw.cleared), events: {} };
  if (!isObject(raw.events)) return out;
  for (const [code, e] of Object.entries(raw.events)) {
    if (!/^[A-Z]{3,5}$/.test(code) || !isObject(e)) continue;
    const tests: TestResult[] = [];
    for (const t of Array.isArray(e.tests) ? e.tests : []) {
      if (!isObject(t) || typeof t.at !== "string" || Number.isNaN(Date.parse(t.at))) continue;
      const total = count(t.total, 50);
      tests.push({ at: t.at, day: count(t.day, 29991231), score: count(t.score, 100000), credit: Math.min(count(t.credit, 50), total), total, shared: t.shared === true, flagged: unitIds(t.flagged) });
    }
    out.events[code] = { flagged: unitIds(e.flagged), tests: tests.slice(0, TESTS_CAP) };
  }
  return out;
}

/* ---------- storage ---------- */

/* `persistent` is false while storage cannot be read or the last save did not reach it. Until a save works again,
   the copy in memory is the newest one and is what loadProgress() returns. */
let persistent = true;
let memory: GuideProgress | null = null;
export const isProgressPersistent = () => persistent;

/** The saved progress, read fresh from storage every time (another tab may have changed it). */
export function loadProgress(): GuideProgress {
  if (!persistent && memory) return memory;
  let raw: string | null;
  try {
    raw = localStorage.getItem(GUIDES_KEY);
  } catch {
    persistent = false;
    return memory ?? blank();
  }
  if (!raw) return blank();
  try {
    return sanitize(JSON.parse(raw));
  } catch {
    return blank(); // a damaged save is not a storage problem: the next change saved replaces it
  }
}
function saveProgress(p: GuideProgress): GuideProgress {
  memory = p;
  try {
    localStorage.setItem(GUIDES_KEY, JSON.stringify(p));
    persistent = true;
  } catch {
    persistent = false;
  }
  changed();
  return p;
}

/* A store React can subscribe to (useSyncExternalStore). */
let cached: GuideProgress | null = null;
let watching = false;
const listeners = new Set<() => void>();
const EMPTY = blank();
function changed() {
  cached = null;
  listeners.forEach((fn) => fn());
}
/** The saved progress. Returns the same object until it changes in this tab or in another one. */
export function progressSnapshot(): GuideProgress {
  return (cached ??= loadProgress());
}
/** What the server renders, and the first paint in the browser: nothing cleared. */
export const serverProgress = () => EMPTY;
export function subscribeProgress(fn: () => void): () => void {
  if (!watching && typeof window !== "undefined") {
    watching = true;
    // fires when another tab saves or clears; `key` is null when all storage is cleared
    window.addEventListener("storage", (e) => {
      if (e.key === null || e.key === GUIDES_KEY) changed();
    });
  }
  listeners.add(fn);
  return () => void listeners.delete(fn);
}

/* Each of these reads storage again first, so a change made in another tab is not overwritten. */
export function saveCleared(unit: string): GuideProgress {
  return saveProgress(clearUnit(loadProgress(), unit));
}
export function saveTest(code: string, result: TestResult): GuideProgress {
  return saveProgress(recordTest(loadProgress(), code, result));
}
export function clearProgress(): GuideProgress {
  return saveProgress(blank());
}
