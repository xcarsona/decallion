import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/app/site-info";
import { ClusterIcon } from "@/components/game/ClusterIcon";
import { GuidePath, type PathSection } from "@/components/guides/GuidePath";
import { GuideNotice } from "@/components/guides/Notice";
import { EventRules } from "@/components/guides/Rules";
import { GUIDE_EVENTS, guideEvent, guideUnits, unitNote } from "@/lib/guides";
import { clusterInfo } from "@/lib/questions/clusters";

type Params = { params: Promise<{ code: string }> };

export function generateStaticParams() {
  return GUIDE_EVENTS.map((e) => ({ code: e.code.toLowerCase() }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const event = guideEvent((await params).code);
  return event ? pageMetadata(`${event.name} guide`, `/guides/${event.code.toLowerCase()}`) : {};
}

export default async function GuidePage({ params }: Params) {
  const event = guideEvent((await params).code);
  if (!event) notFound();
  const units = guideUnits(event);
  const rows = (kind: string) => units.filter((u) => u.kind === kind).map((u) => ({ id: u.id, title: u.title, summary: u.summary, note: unitNote(u) }));
  const sections: PathSection[] = [
    { heading: "Your event", blurb: "The kind of business your role-play is set in, and the jobs people do there.", rows: rows("setting") },
    { heading: "Business basics", blurb: "The exam and the role-play draw on these areas. The areas with the most exam questions come first.", rows: rows("core") },
    { heading: "The role-play", blurb: "What happens in the room with the judge, and how to use your time.", rows: rows("format") },
  ].filter((s) => s.rows.length > 0);
  return (
    <div className="guidepage" id="guide" data-event={event.code} style={{ "--cc": clusterInfo(event.cluster).color } as React.CSSProperties}>
      <section className="card">
        <p className="crumbs"><Link href="/guides">Event guides</Link></p>
        <h2 className="clname"><ClusterIcon cluster={event.cluster} size={24} />{event.name}</h2>
        <p className="tag">{event.code} · a guide for first-year members</p>
        {event.setting && <p>{event.setting}</p>}
        <GuideNotice event={event} />
      </section>
      <EventRules event={event} />
      <GuidePath code={event.code} sections={sections} />
    </div>
  );
}
