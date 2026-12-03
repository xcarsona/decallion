import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/app/site-info";
import { ClusterIcon } from "@/components/game/ClusterIcon";
import { GuideNotice } from "@/components/guides/Notice";
import { EVENTS, SEASON } from "@/lib/events/registry";
import { GUIDE_EVENTS, guideUnits } from "@/lib/guides";

export const metadata: Metadata = pageMetadata("Event guides", "/guides");

export default function GuidesPage() {
  const later = EVENTS.filter((e) => !e.guide && e.family === "principles");
  return (
    <div className="guidepage" id="guides">
      <section className="card">
        <h2>Event guides</h2>
        <p>A guide is a path of short units for one DECA event. Read a unit&apos;s cards, clear its three-prompt checkpoint, then take an event test to see what to review.</p>
        <p className="mute">The guides are written for first-year members and follow the {SEASON} season.</p>
        {/* the list speaks for every guide on it: it says "read" only when all of them have been */}
        <GuideNotice event={GUIDE_EVENTS.every((e) => e.reviewedBy === GUIDE_EVENTS[0]?.reviewedBy) ? GUIDE_EVENTS[0] : undefined} />
      </section>
      <section className="card">
        <h3>Ready now</h3>
        <ul className="glist">
          {GUIDE_EVENTS.map((e) => (
            <li key={e.code}>
              <ClusterIcon cluster={e.cluster} size={24} />
              <div className="gmain">
                <Link href={`/guides/${e.code.toLowerCase()}`}>{e.name}</Link>
                <span className="tag">{e.code} · {guideUnits(e).length} units</span>
                {e.setting && <span className="gsum">{e.setting}</span>}
              </div>
            </li>
          ))}
        </ul>
      </section>
      {later.length > 0 && (
        <section className="card">
          <h3>Coming next</h3>
          <ul className="glist">
            {later.map((e) => (
              <li key={e.code}>
                <ClusterIcon cluster={e.cluster} size={24} />
                <div className="gmain"><span>{e.name}</span><span className="tag">{e.code}</span></div>
              </li>
            ))}
          </ul>
          <p className="mute">Guides for the other events will follow.</p>
        </section>
      )}
    </div>
  );
}
