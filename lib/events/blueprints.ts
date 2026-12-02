/* How many questions out of 100 each instructional area gets on a written exam, at district level, this season
   (see SEASON in registry.ts). Checked against DECA's 2026-27 exam blueprints on 2 December 2026. DECA notes that
   actual counts may vary slightly. Only the Business Administration Core is here; cluster exams come with their guides. */
import type { ExamId } from "./registry";

export type Blueprint = Record<string, number>;

export const CORE_DISTRICT: Blueprint = {
  "Emotional Intelligence": 22,
  "Financial Analysis": 16,
  "Communication Skills": 15,
  "Operations": 11,
  "Professional Development": 11,
  "Information Management": 10,
  "Economics": 7,
  "Customer Relations": 5,
  "Business Law": 1,
  "Human Resources Management": 1,
  "Marketing": 1,
  "Entrepreneurship": 0,
  "Strategic Management": 0,
};

export const DISTRICT_BLUEPRINTS: Partial<Record<ExamId, Blueprint>> = { core: CORE_DISTRICT };

/** DECA spells one area two ways ("Communications" on the blueprint, "Communication Skills" on the indicator list),
    and so does the question bank. They are the same area. */
export function sameArea(a: string, b: string): boolean {
  const key = (s: string) => {
    const k = s.trim().toLowerCase().replace(/\s+/g, " ");
    return k === "communications" ? "communication skills" : k === "human resource management" ? "human resources management" : k;
  };
  return key(a) === key(b);
}
