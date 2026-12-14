// Dec 14 2026 (Matt): visitors and link scanners landing on /$s-events/best-christmas-activities.
// "$s" is the loop variable of a shell command written for Matt in PR #1227's description
// (for s in arizona california ...; do curl ".../$s-events/best-christmas-activities"; done). The command works in a
// terminal, but the repo is public and its notification email shows the URL with a bare "$s", so scanners and people
// followed it to a 404. Nothing on the site links there. This answers any such address with a 301: to the state guide
// of the page the visitor came from when the referer names one, otherwise to the events hub. The redirect is never
// cached (it depends on the referer) and carries noindex.
import { FLAGSHIP_PAGES } from "./flagship-pages.js";

export const PLACEHOLDER_HUB = "/christmas-events-for-kids";

// /$s-events..., /%24s-events..., /${s}-events... (and %7Bs%7D), with or without the rest of the path
const PLACEHOLDER_RE = /^\/(?:\$|%24)(?:\{|%7b)?s(?:\}|%7d)?-events(?:\/|$)/i;

const STATE_GUIDES = new Set(FLAGSHIP_PAGES.filter((p) => /^\/[a-z]+(?:-[a-z]+)*-events\/best-christmas-activities$/.test(p)));

export function isPlaceholderPath(path) { return PLACEHOLDER_RE.test(String(path || "").split(/[?#]/)[0]); }

// The state guide for the page in a referer on this site, or null
export function stateGuideFromReferer(referer) {
  let u;
  try { u = new URL(String(referer || "")); } catch (e) { return null; }
  if (!/^(?:www\.)?rallytakesthetrain\.com$/i.test(u.hostname)) return null;
  const m = u.pathname.match(/^\/([a-z]+(?:-[a-z]+)*)-events(?:\/|$)/);
  if (!m) return null;
  const guide = "/" + m[1] + "-events/best-christmas-activities";
  return STATE_GUIDES.has(guide) ? guide : null;
}

// The address a placeholder URL should go to, or null when the path is not one
export function placeholderTarget(path, referer) {
  if (!isPlaceholderPath(path)) return null;
  return stateGuideFromReferer(referer) || PLACEHOLDER_HUB;
}

export function placeholderRedirect(request) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const u = new URL(request.url);
  const to = placeholderTarget(u.pathname, request.headers.get("referer"));
  if (!to) return null;
  return new Response(null, { status: 301, headers: { location: new URL(to, u.origin).toString(), "cache-control": "private, no-store", "x-robots-tag": "noindex", "vary": "referer", "x-rtt-redirect": "placeholder" } });
}
