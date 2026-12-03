import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/app/site-info";
import EventTestLoader from "@/components/guides/EventTestLoader";
import { GUIDE_EVENTS, guideEvent } from "@/lib/guides";

type Params = { params: Promise<{ code: string }> };

export function generateStaticParams() {
  return GUIDE_EVENTS.map((e) => ({ code: e.code.toLowerCase() }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const event = guideEvent((await params).code);
  return event ? pageMetadata(`${event.code} event round`, `/guides/${event.code.toLowerCase()}/today`) : {};
}

export default async function EventTestPage({ params }: Params) {
  const event = guideEvent((await params).code);
  if (!event) notFound();
  return <EventTestLoader code={event.code} shared={true} />;
}
