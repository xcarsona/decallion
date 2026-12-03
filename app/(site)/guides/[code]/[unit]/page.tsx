import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/app/site-info";
import { Checkpoint } from "@/components/guides/Checkpoint";
import { KeyTerms } from "@/components/guides/KeyTerms";
import { GuideNotice } from "@/components/guides/Notice";
import { EventRules } from "@/components/guides/Rules";
import { GUIDE_EVENTS, guideEvent, guideUnit, guideUnits, unitNote } from "@/lib/guides";
import { cardFor } from "@/lib/guides/types";
import { clusterInfo } from "@/lib/questions/clusters";

type Params = { params: Promise<{ code: string; unit: string }> };

export function generateStaticParams() {
  return GUIDE_EVENTS.flatMap((e) => guideUnits(e).map((u) => ({ code: e.code.toLowerCase(), unit: u.id })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { code, unit: id } = await params;
  const event = guideEvent(code);
  const unit = event && guideUnit(event, id);
  return event && unit ? pageMetadata(`${unit.title} · ${event.code} guide`, `/guides/${code}/${unit.id}`) : {};
}

export default async function UnitPage({ params }: Params) {
  const { code, unit: id } = await params;
  const event = guideEvent(code);
  const unit = event && guideUnit(event, id);
  if (!event || !unit) notFound();
  const base = `/guides/${code}`;
  const units = guideUnits(event);
  const at = units.findIndex((u) => u.id === unit.id);
  const next = units[at + 1];
  const note = unitNote(unit);
  return (
    <div className="guidepage" id="unit" data-unit={unit.id} style={{ "--cc": clusterInfo(event.cluster).color } as React.CSSProperties}>
      <section className="card">
        <p className="crumbs"><Link href="/guides">Event guides</Link> / <Link href={base}>{event.name}</Link></p>
        <p className="lbl">Unit {at + 1} of {units.length}</p>
        <h2>{unit.title}</h2>
        {note && <p className="tag">{note}</p>}
        <p>{unit.summary}</p>
        <GuideNotice event={event} />
      </section>

      <ol className="lesson">
        {unit.cards.map((raw, i) => {
          const card = cardFor(raw, event.cluster);
          return (
            <li className={`card lcard${card.isExample ? " example" : ""}`} key={i}>
              <span className="lbl">{card.isExample ? "Worked example" : `Card ${i + 1} of ${unit.cards.length}`}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              {card.isExample && <p className="mute">The business in this example is made up.</p>}
            </li>
          );
        })}
      </ol>

      {unit.kind === "format" && <EventRules event={event} />}
      <KeyTerms terms={unit.keyTerms} />
      <Checkpoint unit={unit.id} nextHref={next ? `${base}/${next.id}` : base} nextLabel={next ? `Next unit: ${next.title}` : "Back to the guide"} />

      <nav className="unitnav" aria-label="Units">
        {at > 0 ? <Link href={`${base}/${units[at - 1].id}`}>← {units[at - 1].title}</Link> : <span />}
        <Link href={base}>All units</Link>
        {next ? <Link href={`${base}/${next.id}`}>{next.title} →</Link> : <span />}
      </nav>
    </div>
  );
}
