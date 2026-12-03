import { shownRules } from "@/lib/events/families";
import { SEASON, confirmedDistrictAreas, type DecaEvent } from "@/lib/events/registry";

/** How the event runs this season. Every number comes from lib/events (checked against DECA's own guidelines), never
    from a lesson card. Renders nothing for a family whose rules have not been checked. */
export function EventRules({ event }: { event: DecaEvent }) {
  const rules = shownRules(event.family);
  if (!rules) return null;
  const areas = confirmedDistrictAreas(event);
  return (
    <section className="card" id="eventRules">
      <div className="headrow">
        <h3>How the event runs</h3>
        <span className="mute">{SEASON} season</span>
      </div>
      <dl className="rules">
        <div><dt>Written exam</dt><dd>{rules.exam}, {rules.examQuestions} multiple-choice questions</dd></div>
        <div><dt>With a judge</dt><dd>{rules.judged}{rules.finalists ? `. Finalists: ${rules.finalists.toLowerCase()}` : ""}</dd></div>
        {rules.prepMinutes !== null && <div><dt>Time to prepare</dt><dd>{rules.prepMinutes} minutes</dd></div>}
        <div><dt>Time with the judge</dt><dd>{rules.judgeMinutes} minutes</dd></div>
        <div><dt>What the judge scores</dt><dd>{rules.scored.count} {rules.scored.what}, up to {rules.judgedMax} points in all</dd></div>
        <div><dt>How it adds up</dt><dd>{rules.weighting}</dd></div>
        {areas.length > 0 && <div><dt>District role-play area</dt><dd>{areas.join(", then ")}</dd></div>}
      </dl>
      <p className="mute">
        From DECA&apos;s {SEASON} guidelines. Districts and chartered associations can run things differently, so check with your advisor.{" "}
        <a href={event.decaUrl} rel="noopener noreferrer" target="_blank">This event on deca.org</a>
      </p>
    </section>
  );
}
