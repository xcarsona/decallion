/* DECA's high school competitive events that have a written exam: the 34 events an event guide can be built for.
   Data only. Names, codes and district areas are facts about how DECA runs the season, checked against DECA's own
   2026-27 documents; every description here is written in our own words. No DECA wording, logo or artwork.

   A guide is built in waves. `guide` is true once an event's guide has shipped; the others are listed as coming later.
   `reviewedBy` is set only when a person (an advisor or an experienced competitor) has read the guide. */
import type { ClusterId } from "@/types";

/** The season every fact in lib/events describes. Change it in one place when a new DECA Guide comes out. */
export const SEASON = "2026-27";

export type EventFamily = "principles" | "series" | "team" | "pfl" | "selling" | "campaign";
/** Which written exam the event takes: the Business Administration Core, a cluster exam or Personal Financial Literacy. */
export type ExamId = "core" | ClusterId | "pfl";

export interface DecaEvent {
  /** DECA's short code, for example "PMK". */
  code: string;
  name: string;
  family: EventFamily;
  /** The cluster the event is shown under. Personal Financial Literacy sits in "fin". */
  cluster: ClusterId;
  exam: ExamId;
  /** Series events only: the career pathway the role-plays also draw on. */
  pathway?: string;
  /** One line, in our own words, on the kind of business the event is set in. */
  setting?: string;
  /** The instructional area of each district-level role-play or case study this season. Empty when DECA lists none. */
  districtAreas: string[];
  /** True only when the row was read from DECA's district table without doubt. An unconfirmed area is never shown
      to players and is not used to build an event test. */
  districtConfirmed: boolean;
  /** Selling events: this season's scenario, in our own words. */
  topic?: string;
  decaUrl: string;
  /** True once the guide has shipped. */
  guide: boolean;
  /** Set by a person, never by a tool. */
  reviewedBy?: string;
}

const BASE = "https://www.deca.org/compete/";

type Row = [code: string, name: string, family: EventFamily, cluster: ClusterId, exam: ExamId, pathway: string, districtAreas: string[], slug: string];

/* District areas: read from DECA's "District Instructional Areas, High School Division 2026-2027" table on
   2 December 2026. Every row with an area was legible in the rendered page, so all are confirmed. Series events list
   two areas, one per role-play, in order. Selling and campaign events have no district area. */
const ROWS: Row[] = [
  ["PMK", "Principles of Marketing", "principles", "mkt", "core", "", ["Customer Relations"], "principles-of-marketing"],
  ["AAM", "Apparel and Accessories Marketing", "series", "mkt", "mkt", "Merchandising", ["Product/Service Management", "Customer Relations"], "apparel-and-accessories-marketing-series"],
  ["ASM", "Automotive Services Marketing", "series", "mkt", "mkt", "Marketing Management", ["Economics", "Customer Relations"], "automotive-services-marketing-series"],
  ["BSM", "Business Services Marketing", "series", "mkt", "mkt", "Marketing Management", ["Marketing-Information Management", "Operations"], "business-services-marketing-series"],
  ["FMS", "Food Marketing", "series", "mkt", "mkt", "Marketing Management", ["Economics", "Promotion"], "food-marketing-series"],
  ["MCS", "Marketing Communications", "series", "mkt", "mkt", "Marketing Communications", ["Promotion", "Promotion"], "marketing-communications-series"],
  ["RMS", "Retail Merchandising", "series", "mkt", "mkt", "Merchandising", ["Market Planning", "Marketing"], "retail-merchandising-series"],
  ["SEM", "Sports and Entertainment Marketing", "series", "mkt", "mkt", "Marketing Management", ["Market Planning", "Promotion"], "sports-and-entertainment-marketing-series"],
  ["BTDM", "Buying and Merchandising", "team", "mkt", "mkt", "", ["Economics"], "buying-and-merchandising-team-decision-making"],
  ["MTDM", "Marketing Management", "team", "mkt", "mkt", "", ["Marketing"], "marketing-management-team-decision-making"],
  ["STDM", "Sports and Entertainment Marketing", "team", "mkt", "mkt", "", ["Market Planning"], "sports-and-entertainment-marketing-team-decision-making"],
  ["PSE", "Professional Selling", "selling", "mkt", "mkt", "", [], "professional-selling"],
  ["IMCE", "Integrated Marketing Campaign: Event", "campaign", "mkt", "mkt", "", [], "integrated-marketing-campaign-event"],
  ["IMCP", "Integrated Marketing Campaign: Product", "campaign", "mkt", "mkt", "", [], "integrated-marketing-campaign-product"],
  ["IMCS", "Integrated Marketing Campaign: Service", "campaign", "mkt", "mkt", "", [], "integrated-marketing-campaign-service"],
  ["PHT", "Principles of Hospitality and Tourism", "principles", "ht", "core", "", ["Communication Skills"], "principles-of-hospitality"],
  ["HLM", "Hotel and Lodging Management", "series", "ht", "ht", "Lodging", ["Customer Relations", "Selling"], "hotel-and-lodging-management-series"],
  ["QSRM", "Quick Serve Restaurant Management", "series", "ht", "ht", "Restaurant Management", ["Selling", "Product/Service Management"], "quick-serve-restaurant-management-series"],
  ["RFSM", "Restaurant and Food Service Management", "series", "ht", "ht", "Restaurant Management", ["Communication Skills", "Product/Service Management"], "restaurant-and-food-service-management-series"],
  ["HTDM", "Hospitality Services", "team", "ht", "ht", "", ["Economics"], "hospitality-services-team-decision-making"],
  ["TTDM", "Travel and Tourism", "team", "ht", "ht", "", ["Promotion"], "travel-and-tourism-team-decision-making"],
  ["HTPS", "Hospitality and Tourism Professional Selling", "selling", "ht", "ht", "", [], "hospitality-and-tourism-professional-selling"],
  ["PFN", "Principles of Finance", "principles", "fin", "core", "", ["Professional Development"], "principles-of-finance"],
  ["ACT", "Accounting Applications", "series", "fin", "fin", "Accounting", ["Financial Analysis", "Professional Development"], "accounting-applications-series"],
  ["BFS", "Business Finance", "series", "fin", "fin", "Corporate Finance", ["Risk Management", "Professional Development"], "business-finance-series"],
  ["FTDM", "Financial Services", "team", "fin", "fin", "", ["Economics"], "financial-services-team-decision-making"],
  ["FCE", "Financial Consulting", "selling", "fin", "fin", "", [], "financial-consulting"],
  ["PFL", "Personal Financial Literacy", "pfl", "fin", "pfl", "", ["Managing Risk"], "personal-financial-literacy"],
  ["PBM", "Principles of Business Management and Administration", "principles", "bma", "core", "", ["Professional Development"], "principles-of-business-management-and-administration"],
  ["HRM", "Human Resources Management", "series", "bma", "bma", "Human Resources Management", ["Human Resources Management", "Emotional Intelligence"], "human-resources-management-series"],
  ["BLTDM", "Business Law and Ethics", "team", "bma", "bma", "", ["Operations"], "business-law-and-ethics-team-decision-making"],
  ["PEN", "Principles of Entrepreneurship", "principles", "ent", "core", "", ["Financial Analysis"], "principles-of-entrepreneurship"],
  ["ENT", "Entrepreneurship", "series", "ent", "ent", "", ["Promotion", "Entrepreneurship"], "entrepreneurship-series"],
  ["ETDM", "Entrepreneurship", "team", "ent", "ent", "", ["Market Planning"], "entrepreneurship-team-decision-making"],
];

/* What each Principles event is set in, in our own words. Checked against the career definitions in DECA's
   2026-27 Principles of Business Administration guidelines. */
const SETTINGS: Record<string, string> = {
  PMK: "Marketing jobs: advertising and promotion, running marketing, researching customers, choosing what a store sells, and selling.",
  PHT: "Hotels, restaurants, and travel and tourism businesses.",
  PFN: "Money jobs: accounting, banking, business finance, insurance and investing.",
  PBM: "Running an organization: office support, business information, general management, human resources and operations.",
  PEN: "The ideas that matter to someone who starts or owns a small business.",
};

/* This season's fixed selling scenarios, in our own words. */
const TOPICS: Record<string, string> = {
  PSE: "Selling an AI customer-service and retail analytics platform to a regional retail chain.",
  HTPS: "A tour wholesaler selling experience-based group travel to a travel agency.",
  FCE: "Advising a business owner in their late 50s on retirement and handing the business on.",
};

/* The events whose guide has shipped. */
const GUIDES = new Set(["PMK", "PHT", "PFN", "PBM", "PEN"]);

/* Who has read each guide. Set only on the word of a person who has read it, never by the AI that wrote it.
   3 December 2026: the site owner reported that their chapter's advisor read all five guides and found them good.
   The advisor is not named, at the owner's choice. */
const ADVISOR = "a DECA chapter advisor";
const REVIEWED_BY: Record<string, string> = { PMK: ADVISOR, PHT: ADVISOR, PFN: ADVISOR, PBM: ADVISOR, PEN: ADVISOR };

export const EVENTS: DecaEvent[] =ROWS.map(([code, name, family, cluster, exam, pathway, districtAreas, slug]) => ({
  code,
  name,
  family,
  cluster,
  exam,
  ...(pathway ? { pathway } : {}),
  ...(SETTINGS[code] ? { setting: SETTINGS[code] } : {}),
  districtAreas,
  districtConfirmed: districtAreas.length > 0,
  ...(TOPICS[code] ? { topic: TOPICS[code] } : {}),
  decaUrl: BASE + slug,
  guide: GUIDES.has(code),
  ...(REVIEWED_BY[code] ? { reviewedBy: REVIEWED_BY[code] } : {}),
}));

/** The event with this code, in any letter case, or undefined. */
export function eventByCode(code: string): DecaEvent | undefined {
  const wanted = String(code).toUpperCase();
  return EVENTS.find((e) => e.code === wanted);
}

/** The district areas that may be shown to players and used by an event test: none unless the row is confirmed. */
export function confirmedDistrictAreas(event: DecaEvent): string[] {
  return event.districtConfirmed ? event.districtAreas : [];
}
