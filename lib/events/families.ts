/* How each family of DECA events is run this season (see SEASON in registry.ts). Numbers live here and nowhere else:
   lesson cards never contain a number of minutes, indicators or a weighting, so a new season is one edit.

   `checked` says whether the row has been compared with DECA's own guidelines for this season. Only checked rows may
   be shown to players. The Principles row was checked against DECA's 2026-27 Principles of Business Administration
   guidelines on 2 December 2026. The other rows come from a first reading and are checked when their guides are built. */
import type { EventFamily } from "./registry";

export interface FamilyRules {
  family: EventFamily;
  /** Plain name of the family, for headings. */
  label: string;
  /** Which written exam the family takes. */
  exam: string;
  /** Questions on the written exam. */
  examQuestions: number;
  /** The part scored by a judge. */
  judged: string;
  /** What finalists do in addition, if anything. */
  finalists: string;
  /** How many things the judge scores, and what they are called. */
  scored: { count: number; what: "indicators" | "criteria" };
  /** Minutes to prepare on the day. Null when the work is prepared before the conference. */
  prepMinutes: number | null;
  /** Minutes with the judge. */
  judgeMinutes: number;
  /** Most points a judge can give. */
  judgedMax: number;
  /** How the judged part and the exam are combined. */
  weighting: string;
  checked: boolean;
}

export const FAMILIES: Record<EventFamily, FamilyRules> = {
  principles: {
    family: "principles", label: "Principles of Business Administration", exam: "Business Administration Core", examQuestions: 100,
    judged: "One role-play", finalists: "A second role-play", scored: { count: 4, what: "indicators" },
    prepMinutes: 10, judgeMinutes: 10, judgedMax: 100, weighting: "The role-play counts twice as much as the exam.", checked: true,
  },
  series: {
    family: "series", label: "Individual Series", exam: "Career cluster exam", examQuestions: 100,
    judged: "Two role-plays", finalists: "A third role-play", scored: { count: 5, what: "indicators" },
    prepMinutes: 10, judgeMinutes: 10, judgedMax: 100, weighting: "In the first round the exam and each role-play count one third each.", checked: false,
  },
  team: {
    family: "team", label: "Team Decision Making", exam: "Career cluster exam, the two members' scores averaged", examQuestions: 100,
    judged: "One case study", finalists: "A second case study", scored: { count: 5, what: "indicators" },
    prepMinutes: 30, judgeMinutes: 15, judgedMax: 100, weighting: "The case study counts twice as much as the exam.", checked: false,
  },
  pfl: {
    family: "pfl", label: "Personal Financial Literacy", exam: "Personal Financial Literacy exam", examQuestions: 100,
    judged: "One role-play", finalists: "A second role-play", scored: { count: 3, what: "indicators" },
    prepMinutes: 10, judgeMinutes: 10, judgedMax: 100, weighting: "The role-play counts twice as much as the exam.", checked: false,
  },
  selling: {
    family: "selling", label: "Professional Selling and Consulting", exam: "Career cluster exam", examQuestions: 100,
    judged: "A sales presentation on this season's scenario", finalists: "", scored: { count: 10, what: "criteria" },
    prepMinutes: null, judgeMinutes: 15, judgedMax: 100, weighting: "The presentation counts twice as much as the exam.", checked: false,
  },
  campaign: {
    family: "campaign", label: "Integrated Marketing Campaign", exam: "Marketing exam, the team's scores averaged", examQuestions: 100,
    judged: "A pitch deck and presentation by one to three members", finalists: "", scored: { count: 12, what: "criteria" },
    prepMinutes: null, judgeMinutes: 15, judgedMax: 100, weighting: "The presentation counts twice as much as the exam.", checked: false,
  },
};

/** The rules that may be shown to players: undefined until the row has been checked against DECA's guidelines. */
export function shownRules(family: EventFamily): FamilyRules | undefined {
  return FAMILIES[family].checked ? FAMILIES[family] : undefined;
}
