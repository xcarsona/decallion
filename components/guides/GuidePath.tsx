"use client";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { dayIso } from "@/lib/game-engine";
import { clearProgress, eventProgress, isCleared, isProgressPersistent, needsReview, pathProgress, progressSnapshot, serverProgress, subscribeProgress } from "@/lib/guides/progress";
import { ft } from "@/lib/scoring";

export interface PathRow {
  id: string;
  title: string;
  summary: string;
  /** A line under the title: the instructional area and its share of the exam. */
  note?: string;
}
export interface PathSection {
  heading: string;
  blurb: string;
  rows: PathRow[];
}

const shortDate = (day: number) => new Date(dayIso(day) + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/** A guide's units in order, with the player's progress (kept in this browser), the event tests and their results. */
export function GuidePath({ code, sections }: { code: string; sections: PathSection[] }) {
  const progress = useSyncExternalStore(subscribeProgress, progressSnapshot, serverProgress);
  const base = `/guides/${code.toLowerCase()}`;
  const path = sections.flatMap((s) => s.rows.map((r) => r.id));
  const at = pathProgress(progress, code, path);
  const titles = new Map(sections.flatMap((s) => s.rows.map((r) => [r.id, r.title] as const)));
  const tests = eventProgress(progress, code).tests;
  const [armed, setArmed] = useState(false);
  const started = progress.cleared.length > 0 || Object.keys(progress.events).length > 0;
  const reset = () => {
    if (!armed) {
      setArmed(true);
      setTimeout(() => setArmed(false), 4000);
      return;
    }
    clearProgress();
    setArmed(false);
  };
  return (
    <>
      <section className="card" id="guideProgress">
        <div className="headrow">
          <h3>Your progress</h3>
          <span className="mute" id="guideCount">{at.cleared} of {at.total} units cleared</span>
        </div>
        <div className="gbar" role="img" aria-label={`${at.cleared} of ${at.total} units cleared`}><i style={{ width: `${(at.cleared / Math.max(1, at.total)) * 100}%` }} /></div>
        {at.next
          ? <p>{at.review.length ? "An event test sent you back to" : at.cleared ? "Next unit:" : "Start with"} <Link id="guideNext" href={`${base}/${at.next}`}>{titles.get(at.next)}</Link>.</p>
          : <p className="cleared">Every unit is cleared. Keep taking event tests to stay sharp.</p>}
        <p className="mute">{isProgressPersistent() ? "Progress is saved in this browser only." : "This browser is blocking storage, so progress lasts only until you close the page."}</p>
        {started && <div><button type="button" className="ghost mini" id="guideReset" onClick={reset}>{armed ? "Tap again to erase" : "Clear guide progress"}</button></div>}
      </section>

      {sections.map((s) => (
        <section className="card" key={s.heading}>
          <h3>{s.heading}</h3>
          <p className="mute">{s.blurb}</p>
          <ol className="gpath">
            {s.rows.map((r) => {
              const n = path.indexOf(r.id) + 1;
              const review = needsReview(progress, code, r.id);
              const cleared = isCleared(progress, r.id);
              const state = review ? "review" : cleared ? "cleared" : "open";
              return (
                <li key={r.id} data-unit={r.id} data-state={state}>
                  <span className="gnum" aria-hidden="true">{n}</span>
                  <div className="gmain">
                    <Link href={`${base}/${r.id}`}>{r.title}</Link>
                    {r.note && <span className="tag">{r.note}</span>}
                    <span className="gsum">{r.summary}</span>
                  </div>
                  <span className={`gstate ${state}`}>{review ? "Review" : cleared ? "Cleared" : "Not cleared"}</span>
                </li>
              );
            })}
          </ol>
        </section>
      ))}

      <section className="card" id="guideTests">
        <h3>Event test</h3>
        <p>Seven prompts from across the units, 25 seconds each, like a daily round. A prompt you get no credit on marks its unit for review. You can take a test at any time, even before you clear a unit.</p>
        <div className="row left">
          <Link className="btnlink" id="guideToday" href={`${base}/today`}>Today&apos;s event round</Link>
          <Link className="btnlink ghost" id="guideTest" href={`${base}/test`}>New event test</Link>
        </div>
        <p className="mute">Today&apos;s event round is the same for everyone studying this event. Event tests do not change your stats, streaks or the leaderboard.</p>
        {tests.length > 0 && (
          <div className="tablewrap">
            <table id="guideResults">
              <thead><tr><th>Date</th><th>Test</th><th className="num">Credit</th><th className="num">Altitude</th></tr></thead>
              <tbody>
                {tests.slice(0, 5).map((t) => (
                  <tr key={t.at}><td>{shortDate(t.day)}</td><td>{t.shared ? "Event round" : "Event test"}</td><td className="num">{t.credit} of {t.total}</td><td className="num">{ft(t.score)} ft</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
