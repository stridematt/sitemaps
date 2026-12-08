/* Dec 8 2026 (Matt): event pages move under their city guide.
   /christmas-events/holiday-train-show-bronx-ny -> /new-york-events/new-york-city/best-christmas-activities/holiday-train-show-at-the-new-york-botanical-garden
   The page itself still lives in Squarespace at its old address. The Worker answers the new address with it (canonical,
   sharing tags, structured data and its own links all say the new address), the old address answers 301 to the new one,
   and every link on the site, in the sitemaps and in the plain-text copies points at the new one. The list is
   event-moves.js (tools/evmoves/build.py), one city at a time, NYC first. */
import { EVENT_MOVES } from "./event-moves.js";

export const EV_TO = new Map(Object.entries(EVENT_MOVES));
export const EV_FROM = new Map([...EV_TO].map(([a, b]) => [b, a]));
// the request header that marks the Worker's own request for the old address (it must not be redirected)
export const EV_INTERNAL = "x-rtt-evmove";

const ENC = /%2Fchristmas-events%2F([a-z0-9-]+)(?=[&"'#%\s<]|$)/gi;

// every link to a moved event page, relative or absolute, in markup, JSON-LD, sitemaps and encoded share links
export function evMoveLinks(text) {
  if (!EV_TO.size || !text) return text;
  let s = String(text);
  if (!s.includes("christmas-events")) return s;
  s = s.replace(/\/christmas-events\/[a-z0-9-]+(?=["'#?<\s\\),&]|$)/g, (p) => EV_TO.get(p) || p);
  return s.replace(ENC, (m, slug) => { const to = EV_TO.get("/christmas-events/" + slug.toLowerCase()); return to ? encodeURIComponent(to) : m; });
}

/* what to do with a request: { to } for a 301, { from } to serve the new address from the old page, else null */
export function evMoveRoute(path, headers) {
  if (!EV_TO.size) return null;
  const p = String(path || "").replace(/\/+$/, "") || "/";
  const from = EV_FROM.get(p);
  if (from) return { from, to: p };
  const to = EV_TO.get(p);
  if (to && !(headers && headers.get && headers.get(EV_INTERNAL))) return { redirect: to };
  return null;
}
