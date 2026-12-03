/* What the guide pages need, in one place: which guides have shipped and what is on their paths. Loads the lesson
   cards, so the game engine imports lib/guides/path.ts instead. */
import { EVENTS, eventByCode, type DecaEvent } from "@/lib/events/registry";
import { FORMAT_UNIT, examShare, groupOfUnit, pathFor, settingUnit } from "./path";
import type { GuideUnit } from "./types";
import { UNITS, unitById } from "./units";

/** The events whose guide has shipped, in registry order. */
export const GUIDE_EVENTS: DecaEvent[] = EVENTS.filter((e) => e.guide);

/** The event behind a guide address such as /guides/pmk, or undefined when it has no guide. */
export function guideEvent(code: string): DecaEvent | undefined {
  const event = eventByCode(code);
  return event?.guide && code === event.code.toLowerCase() ? event : undefined;
}

/** The units of an event's guide, in path order. A unit that has not been written is left out. */
export function guideUnits(event: DecaEvent): GuideUnit[] {
  return pathFor(event).map(unitById).filter((u): u is GuideUnit => !!u);
}

/** A unit of this event's guide, or undefined. */
export function guideUnit(event: DecaEvent, id: string): GuideUnit | undefined {
  return pathFor(event).includes(id) ? unitById(id) : undefined;
}

/** "Emotional Intelligence · 22 of 100 exam questions" for a Core unit; a unit that shares an area says so. */
export function unitNote(unit: GuideUnit): string | undefined {
  const group = groupOfUnit(unit.id);
  if (!group) return undefined;
  const share = examShare(group);
  const part = group.units.length > 1 ? `part ${group.units.indexOf(unit.id) + 1} of ${group.units.length}` : "";
  const area = unit.area ?? "Business Law, Marketing and three more areas";
  return `${area}${part ? `, ${part}` : ""} · ${share} of 100 district exam questions${group.units.length > 1 ? " for the whole area" : ""}`;
}

export { FORMAT_UNIT, settingUnit, UNITS };
