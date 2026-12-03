import type { MetadataRoute } from "next";
import { SITE_URL } from "./site-info";
import { GUIDE_EVENTS, guideUnits } from "@/lib/guides";

/* Guide pages are listed; the event test screens are not (they are the game, with nothing to read). */
const GUIDES = GUIDE_EVENTS.flatMap((e) => [`/guides/${e.code.toLowerCase()}`, ...guideUnits(e).map((u) => `/guides/${e.code.toLowerCase()}/${u.id}`)]);
const PATHS = ["/", "/log", "/study", "/leaderboard", "/guides", ...GUIDES, "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}`, changeFrequency: path === "/" || path === "/leaderboard" ? "daily" : "monthly", priority: path === "/" ? 1 : 0.5 }));
}
