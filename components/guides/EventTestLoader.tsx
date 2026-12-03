"use client";
import dynamic from "next/dynamic";

/* The game is canvas, sound and browser storage, so it renders in the browser only. */
const Game = dynamic(() => import("@/components/game/Game"), {
  ssr: false,
  loading: () => <div className="screen" aria-busy="true" />,
});

/** The game screen running an event test. `shared` starts with the day's shared event round. */
export default function EventTestLoader({ code, shared }: { code: string; shared: boolean }) {
  return <Game event={{ code, shared }} />;
}
