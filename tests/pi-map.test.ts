/* The indicator map: one row per Business Administration Core indicator, with a topic in our own words. */
import fs from "node:fs";
import { describe, expect, it } from "vitest";

const rows = fs.readFileSync("docs/pi-map/core.csv", "utf8").trim().split(/\r?\n/).slice(1).map((line) => {
  // code, area, level come first and never hold a comma; topic and covered may be quoted
  const cells = [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].map((m) => m[1].replace(/^"|"$/g, "").replace(/""/g, '"'));
  return { code: cells[0], area: cells[1], level: cells[2], topic: cells[3], unit: cells[4], covered: cells[5] };
});
const PREFIX: Record<string, string> = {
  BL: "Business Law", CO: "Communication Skills", CR: "Customer Relations", EC: "Economics", EI: "Emotional Intelligence", EN: "Entrepreneurship", FI: "Financial Analysis",
  HR: "Human Resources Management", MK: "Marketing", NF: "Information Management", OP: "Operations", PD: "Professional Development", SM: "Strategic Management",
};

describe("Core indicator map", () => {
  it("has one row for each of the 367 indicators", () => {
    expect(rows.length).toBe(367);
    expect(new Set(rows.map((r) => r.code)).size).toBe(367);
    const levels = rows.reduce<Record<string, number>>((n, r) => ({ ...n, [r.level]: (n[r.level] ?? 0) + 1 }), {});
    expect(levels).toEqual({ PQ: 71, CS: 152, SP: 144 });
  });
  it("puts every code in its own area and in a Core unit", () => {
    for (const r of rows) {
      expect(r.code, r.code).toMatch(/^[A-Z]{2}:\d{3}$/);
      expect(r.area, r.code).toBe(PREFIX[r.code.slice(0, 2)]);
      expect(r.unit, r.code).toMatch(/^core-[a-z-]+$/);
      expect(r.topic.split(/\s+/).length, r.code + " topic").toBeGreaterThanOrEqual(2);
      expect(r.topic.split(/\s+/).length, r.code + " topic").toBeLessThanOrEqual(12);
    }
    expect(new Set(rows.map((r) => r.unit)).size).toBe(10);
  });
  it("holds specialist indicators for later and plans or skips every other one", () => {
    for (const r of rows) {
      if (r.level === "SP") expect(r.covered, r.code).toBe("later");
      else expect(r.covered, r.code).toMatch(/^(planned|skip: .{10,})$/);
    }
    const taught = rows.filter((r) => r.level !== "SP");
    expect(taught.filter((r) => r.covered === "planned").length / taught.length).toBeGreaterThanOrEqual(0.9);
  });
});
