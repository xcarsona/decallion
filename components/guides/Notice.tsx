import type { DecaEvent } from "@/lib/events/registry";

export const UNOFFICIAL = "Unofficial study aid. Not affiliated with or endorsed by DECA Inc.";
export const NOT_CHECKED = "Written with AI and not yet checked by an advisor.";

/** The two lines every guide page shows. The second goes away only when a person has read the guide: `reviewedBy`
    in lib/events/registry.ts is set on that person’s word, never by a tool on its own. The page still says it was written with AI. */
export function GuideNotice({ event, className }: { event?: Pick<DecaEvent, "reviewedBy">; className?: string }) {
  return (
    <p className={`guidenote${className ? ` ${className}` : ""}`} data-guide-notice>
      <span>{UNOFFICIAL}</span>{" "}
      {event?.reviewedBy ? <span>Written with AI and read by {event.reviewedBy}.</span> : <span className="warn">{NOT_CHECKED}</span>}
    </p>
  );
}
