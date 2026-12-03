"use client";
import Link from "next/link";
import { GuideNotice } from "./Notice";
import { ClusterIcon } from "@/components/game/ClusterIcon";
import { ROUND_SIZE, SECONDS } from "@/lib/game-engine";
import type { DecaEvent } from "@/lib/events/registry";

/** The card an event test starts from. Nothing is drawn and no clock runs until Start is pressed. */
export function EventReady({ event, shared, short, onStart }: { event: DecaEvent; shared: boolean; short: boolean; onStart: () => void }) {
  const guide = `/guides/${event.code.toLowerCase()}`;
  return (
    <div className="view">
      <div className="vbody">
        <div className="panel tall" id="eventReady">
          <div className="lbl endlbl"><ClusterIcon cluster={event.cluster} size={24} />{event.code} · {shared ? "Today's event round" : "Event test"}</div>
          <h2>{event.name}</h2>
          <p>{ROUND_SIZE} prompts from the units of this guide, easiest first. {SECONDS} seconds each.</p>
          <p>{shared ? "Everyone studying this event gets the same prompts today." : "The prompts are drawn fresh each time."} A prompt you get no credit on sends you back to its unit.</p>
          <p className="mute">An event test is saved in your training log. It does not change your stats, streaks or the leaderboard.</p>
          {short && <p className="warn" id="eventShort">There are not enough prompts to build a test right now. Try again tomorrow.</p>}
          <GuideNotice event={event} className="mute" />
        </div>
      </div>
      <div className="dock wrapok">
        <button type="button" id="eventStart" autoFocus onClick={onStart}>Start</button>
        <Link className="btnlink ghost" href={guide}>Back to guide</Link>
      </div>
    </div>
  );
}
