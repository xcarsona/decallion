/* The order of units in an event guide, and how the units group into instructional areas. Ids and numbers only: the
   lesson cards live in lib/guides/units, which this file does not import, so the game engine and the server can use
   the path without loading any card text. */
import { CORE_DISTRICT, sameArea } from "@/lib/events/blueprints";
import { confirmedDistrictAreas, type DecaEvent } from "@/lib/events/registry";

export interface CoreGroup {
  /** The instructional areas of the Business Administration Core this group teaches. */
  areas: string[];
  /** The group's units, in the order they are studied. A large area is split over several units. */
  units: string[];
}

/* Largest share of the Core exam first. The four smallest areas and Business Law share one unit. */
export const CORE_GROUPS: CoreGroup[] = [
  { areas: ["Emotional Intelligence"], units: ["core-emotional-intelligence-1", "core-emotional-intelligence-2", "core-emotional-intelligence-3"] },
  { areas: ["Financial Analysis"], units: ["core-financial-analysis-1", "core-financial-analysis-2"] },
  { areas: ["Communication Skills"], units: ["core-communication-1", "core-communication-2"] },
  { areas: ["Operations"], units: ["core-operations"] },
  { areas: ["Professional Development"], units: ["core-professional-development"] },
  { areas: ["Information Management"], units: ["core-information-management"] },
  { areas: ["Economics"], units: ["core-economics"] },
  { areas: ["Customer Relations"], units: ["core-customer-relations"] },
  { areas: ["Business Law", "Marketing", "Human Resources Management", "Strategic Management", "Entrepreneurship"], units: ["core-foundations"] },
];

export const CORE_UNIT_IDS: string[] = CORE_GROUPS.flatMap((g) => g.units);
export const FORMAT_UNIT = "fmt-roleplay";

/** The setting unit of a Principles event: "set-pmk" for PMK. */
export const settingUnit = (event: Pick<DecaEvent, "code">) => "set-" + event.code.toLowerCase();

/** Questions out of 100 on the district Core exam for a group of areas. */
export function examShare(group: CoreGroup): number {
  return group.areas.reduce((sum, area) => sum + (Object.entries(CORE_DISTRICT).find(([name]) => sameArea(name, area))?.[1] ?? 0), 0);
}

/** The group that teaches an instructional area, or undefined. */
export function groupOfArea(area: string): CoreGroup | undefined {
  return CORE_GROUPS.find((g) => g.areas.some((a) => sameArea(a, area)));
}
export function groupOfUnit(unit: string): CoreGroup | undefined {
  return CORE_GROUPS.find((g) => g.units.includes(unit));
}

/** The units of an event's guide, in order: the setting unit, the Core units, then the role-play format unit.
    Empty for a family whose guides are not built yet. */
export function pathFor(event: DecaEvent): string[] {
  if (event.family !== "principles") return [];
  return [settingUnit(event), ...CORE_UNIT_IDS, FORMAT_UNIT];
}

/** The Core units that teach this season's district instructional area. Empty when the area is not confirmed. */
export function districtUnits(event: DecaEvent): string[] {
  return confirmedDistrictAreas(event).flatMap((area) => groupOfArea(area)?.units ?? []);
}
