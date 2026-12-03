/* The event registry, the family rules and the exam blueprint. */
import { describe, expect, it } from "vitest";
import { CORE_DISTRICT, sameArea } from "@/lib/events/blueprints";
import { FAMILIES, shownRules } from "@/lib/events/families";
import { EVENTS, SEASON, confirmedDistrictAreas, eventByCode } from "@/lib/events/registry";
import { CLUSTER_IDS } from "@/lib/questions";

const count = <T,>(list: T[], key: (x: T) => string) => list.reduce<Record<string, number>>((n, x) => ({ ...n, [key(x)]: (n[key(x)] ?? 0) + 1 }), {});

describe("event registry", () => {
  it("lists 34 events with unique codes", () => {
    expect(EVENTS.length).toBe(34);
    expect(new Set(EVENTS.map((e) => e.code)).size).toBe(34);
    for (const e of EVENTS) expect(e.code, e.code).toMatch(/^[A-Z]{3,5}$/);
  });
  it("has the right number of events in each family and cluster", () => {
    expect(count(EVENTS, (e) => e.family)).toEqual({ principles: 5, series: 14, team: 8, pfl: 1, selling: 3, campaign: 3 });
    expect(count(EVENTS, (e) => e.cluster)).toEqual({ mkt: 15, ht: 7, fin: 6, bma: 3, ent: 3 });
    for (const e of EVENTS) expect(CLUSTER_IDS).toContain(e.cluster);
  });
  it("gives each family the exam it takes", () => {
    for (const e of EVENTS) {
      if (e.family === "principles") expect(e.exam, e.code).toBe("core");
      else if (e.family === "pfl") expect(e.exam, e.code).toBe("pfl");
      else expect(e.exam, e.code).toBe(e.cluster);
    }
  });
  it("gives every event a DECA link, and the five Principles events a setting", () => {
    for (const e of EVENTS) expect(e.decaUrl, e.code).toMatch(/^https:\/\/www\.deca\.org\/compete\/[a-z-]+$/);
    expect(new Set(EVENTS.map((e) => e.decaUrl)).size).toBe(34);
    for (const e of EVENTS.filter((x) => x.family === "principles")) expect(e.setting, e.code).toBeTruthy();
  });
  it("lists district areas the way each family is run", () => {
    for (const e of EVENTS) {
      const n = e.districtAreas.length;
      if (e.family === "series") expect(n, e.code).toBe(2);
      else if (e.family === "selling" || e.family === "campaign") expect(n, e.code).toBe(0);
      else expect(n, e.code).toBe(1);
      if (e.family === "selling") expect(e.topic, e.code).toBeTruthy();
      if (e.family === "series" && e.code !== "ENT") expect(e.pathway, e.code).toBeTruthy();
    }
  });
  it("never uses a district area that is not confirmed", () => {
    for (const e of EVENTS) {
      expect(confirmedDistrictAreas({ ...e, districtConfirmed: false })).toEqual([]);
      if (!e.districtAreas.length) expect(e.districtConfirmed, e.code).toBe(false);
    }
    // a Principles event's district area is an area of the Core exam
    for (const e of EVENTS.filter((x) => x.family === "principles")) {
      for (const area of e.districtAreas) expect(Object.keys(CORE_DISTRICT).some((a) => sameArea(a, area)), e.code + " " + area).toBe(true);
    }
  });
  it("has shipped only the five wave 1 guides, each read by an advisor on the owner's word", () => {
    // Update this test when a wave ships. `reviewedBy` is only ever set by a person.
    expect(EVENTS.filter((e) => e.guide).map((e) => e.code)).toEqual(["PMK", "PHT", "PFN", "PBM", "PEN"]);
    // recorded on 3 December 2026 at the owner's instruction; a guide that has not shipped is never marked as read
    expect(EVENTS.filter((e) => e.reviewedBy).map((e) => e.code)).toEqual(["PMK", "PHT", "PFN", "PBM", "PEN"]);
    expect(EVENTS.filter((e) => e.reviewedBy && !e.guide)).toEqual([]);
  });
  it("finds an event by code in any case", () => {
    expect(eventByCode("pmk")?.name).toBe("Principles of Marketing");
    expect(eventByCode("nope")).toBeUndefined();
    expect(SEASON).toBe("2026-27");
  });
});

describe("family rules", () => {
  it("has a row for every family in the registry", () => {
    for (const e of EVENTS) expect(FAMILIES[e.family].family, e.code).toBe(e.family);
  });
  it("shows players only rows checked against DECA's guidelines", () => {
    expect(shownRules("principles")).toMatchObject({ scored: { count: 4, what: "indicators" }, prepMinutes: 10, judgeMinutes: 10, examQuestions: 100, judgedMax: 100 });
    for (const family of ["series", "team", "pfl", "selling", "campaign"] as const) expect(shownRules(family), family).toBeUndefined();
  });
});

describe("Core exam blueprint", () => {
  it("adds to 100 over thirteen areas", () => {
    expect(Object.keys(CORE_DISTRICT).length).toBe(13);
    expect(Object.values(CORE_DISTRICT).reduce((a, b) => a + b, 0)).toBe(100);
  });
  it("treats the two spellings of the communication area as one", () => {
    expect(sameArea("Communications", "Communication Skills")).toBe(true);
    expect(sameArea("Economics", "Operations")).toBe(false);
  });
});
