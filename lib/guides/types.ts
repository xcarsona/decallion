/* Event guides: the shape of a lesson unit. Units are data only; see lib/guides/units. */
import type { ClusterId } from "@/types";

/** The text of one lesson card: a title and at most 80 words, one idea. */
export interface CardText {
  title: string;
  text: string;
}

/** An ordinary lesson card. `codes` are the DECA indicator codes it covers (see docs/pi-map). */
export interface LessonCard extends CardText {
  codes: string[];
}

/** The unit's worked example, set in an invented business. A unit shared by several guides carries one version per
    career cluster, and each guide shows its own: a store in the Marketing guide, a hotel in the Hospitality guide. */
export interface ExampleCard {
  example: Partial<Record<ClusterId, CardText>>;
  codes: string[];
}

export type UnitCard = LessonCard | ExampleCard;

/** An answer on one of the unit's prompt boards, shown as a key term with its definition. */
export interface KeyTerm {
  promptId: string;
  /** The answer exactly as it is displayed on the board. */
  answer: string;
}

export type UnitKind = "setting" | "core" | "format";

export interface GuideUnit {
  id: string;
  kind: UnitKind;
  /** Plain title a first-year understands. */
  title: string;
  /** One sentence on what the unit teaches. */
  summary: string;
  /** Core units: the instructional area of the Business Administration Core the unit teaches. */
  area?: string;
  /** Five to seven cards, one of them the worked example. */
  cards: UnitCard[];
  keyTerms: KeyTerm[];
}

export function isExample(card: UnitCard): card is ExampleCard {
  return "example" in card;
}

/** The card as a guide in this cluster shows it: an example card resolves to that cluster's version, falling back to
    any version the unit has. */
export function cardFor(card: UnitCard, cluster: ClusterId): CardText & { codes: string[]; isExample: boolean } {
  if (!isExample(card)) return { ...card, isExample: false };
  const text = card.example[cluster] ?? Object.values(card.example)[0] ?? { title: "", text: "" };
  return { ...text, codes: card.codes, isExample: true };
}

/** Words in a card's text, counted the way the 80-word limit is checked. */
export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
