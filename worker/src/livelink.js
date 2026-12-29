import { adSpot } from "./adspot.js";
import { joinFlight, flightLive } from "./crossreq.js";   // Dec 14 2026: promises shared between requests
import { liveAds } from "./liveads.js";   // Dec 16 2026: an AdSense unit between videos in the Christmas Live player
import { livePlayerBar } from "./playerbar.js";   // Dec 18 2026: Mediavine's bottom banner stays in view under the player
import { liveWheels } from "./livewheels.js";   // Dec 18 2026: carriage wheels stop with the train
import { liveDeep } from "./livedeep.js";   // Dec 18 2026: a ?city= link opens on the globe
import { liveQuiet } from "./livequiet.js";   // Dec 18 2026: the page goes quiet behind the player
import { liveApp } from "./liveapp.js";   // Dec 18 2026: Get the app in the player
import { liveCalm } from "./livecalm.js";
import { liveSearch } from "./livesearch.js";   // Dec 18 2026: Search events in the player (the Christmas plan no longer loads here)
import { liveRails } from "./liverails.js";   // side banners beside the page on wide screens (Dec 16 2026: the Christmas Lifetime Pass; were Viator)
/* Dec 4 2026 (Matt, watching Christmas Live in his kitchen: "what if when someone clicked from an Encinitas event or
   city guide it could say Watch Christmas happen live in Encinitas, and took them to their city ... I want to transport
   people into that experience from city pages, event pages and the hub").
   Christmas Live (rally-social) already opens on a city with ?city=<hub> (its share links). A hub is the city guide's own
   slug (encinitas-ca), so a city page, an event page (its city in the breadcrumb) or a place on the hub's search maps to
   the globe city with the same slug when that city has videos, or else to the closest city with videos within 40 miles
   ("Watch Christmas live near Encinitas, in Del Mar").
   - liveFor(G, {slug, lat, lng}): the globe city to open
   - liveCardHtml(L, place, cta): the card ("Watch Christmas happen live in Encinitas")
   - liveLinks(html, L): every link on the page to Christmas Live opens on that city
   - livePage(html, path, G): all of it for a city or event page */
export const LIVE_API = "https://rally-social.billowing-wave-c5de.workers.dev/api/globe";
export const LIVE_PATH = "/christmas-live-around-the-world";
const RTT = "https://www.rallytakesthetrain.com";
const NEAR_MI = 40;
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const miles = (a, b) => { const R = 3958.8, r = Math.PI / 180, dl = (b.lat - a.lat) * r, dg = (b.lng - a.lng) * r;
  const x = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dg / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };

// the globe's cities, read at most once every 10 minutes per data centre
/* Dec 14 2026 (Workers Logs: "live page This promise was created by a request that has since ended, so it can never
   settle"): the read in flight is one request's promise (src/crossreq.js). A stale globe is served while any read is in
   flight; a request with no globe at all waits for another request's read at most GLOBE_WAIT_MS, then reads it itself;
   a read older than FLIGHT_MS (its request ended, so its finally never ran) is replaced. */
const gstate = { at: 0, data: null, f: null };
const GLOBE_WAIT_MS = 5e3;
function globeRead() {
  const f = { at: Date.now(), p: null };
  f.p = (async () => {
    try {
      const r = await fetch(LIVE_API, { cf: { cacheTtl: 600, cacheEverything: true } });
      if (r.ok) { const j = await r.json(); const g = globeIndex(j); if (g) { gstate.data = g; gstate.at = Date.now(); } }
    } catch (e) { console.log("globe", e && e.message); }
    finally { if (gstate.f === f) gstate.f = null; }
    return gstate.data;
  })();
  gstate.f = f;
  return f;
}
export async function getGlobe(ctx) {
  if (gstate.data && Date.now() - gstate.at < 10 * 60 * 1e3) return gstate.data;
  const mine = !flightLive(gstate.f), f = mine ? globeRead() : gstate.f;
  if (gstate.data) { if (mine && ctx && ctx.waitUntil) ctx.waitUntil(f.p); return gstate.data; }   // stale is fine while it refreshes
  if (mine) return f.p;
  const j = await joinFlight(f.p, GLOBE_WAIT_MS);
  if (j.ok) return j.v;
  return gstate.data || globeRead().p;
}
export const _globeState = gstate;   // tests
export function globeIndex(j) {
  const list = ((j && j.cities) || []).filter((c) => c && c.hub && c.n > 0 && c.lat != null && c.lng != null);
  if (!list.length) return null;
  const by = new Map(); for (const c of list) by.set(c.hub, c);
  // Dec 8 2026: the newest videos and the totals ride along, for the notification bell's card (src/bell/index.js bellLive)
  return { list, by, latest: ((j && j.latest) || []).filter((x) => x && x.id && x.hub), totals: (j && j.totals) || {} };
}
export function liveFor(G, q) {
  if (!G || !q) return null;
  let own = q.slug && G.by.get(q.slug);
  if (!own && q.evslug) { const t = q.evslug.split("-"); for (let k = 2; k <= Math.min(5, t.length - 1) && !own; k++) own = G.by.get(t.slice(-k).join("-")); }
  if (own) return { hub: own.hub, city: own.city, n: own.n, near: false, mi: 0 };
  if (q.lat == null || q.lng == null || isNaN(+q.lat) || isNaN(+q.lng)) return null;
  const p = { lat: +q.lat, lng: +q.lng }; let best = null, bd = Infinity;
  for (const c of G.list) { const d = miles(p, c); if (d < bd || (d === bd && c.n > best.n)) { bd = d; best = c; } }
  if (!best || bd > NEAR_MI) return null;
  return { hub: best.hub, city: best.city, n: best.n, near: bd >= 3, mi: Math.round(bd) };
}
export const liveUrl = (L) => `${LIVE_PATH}?city=${encodeURIComponent(L.hub)}`;

export const LIVE_CSS = `<style id="rtt-golive-css">a.rtt-golive{box-sizing:border-box;display:flex!important;align-items:center;gap:12px;max-width:760px;margin:18px 0;padding:12px 14px 12px 16px;border-radius:18px;background:#0b1530!important;color:#fff!important;text-decoration:none!important;font:600 15px/1.35 "Nunito",system-ui,sans-serif;box-shadow:0 6px 18px rgba(11,21,48,.18)}a.rtt-golive:hover{background:#13224a!important}.rtt-golive__dot{flex:0 0 auto;width:10px;height:10px;border-radius:50%;background:#ff5a4d;box-shadow:0 0 0 0 rgba(255,90,77,.7);animation:rtt-golive 2s ease-out infinite}@keyframes rtt-golive{0%{box-shadow:0 0 0 0 rgba(255,90,77,.6)}70%{box-shadow:0 0 0 10px rgba(255,90,77,0)}100%{box-shadow:0 0 0 0 rgba(255,90,77,0)}}.rtt-golive__t{flex:1 1 auto;min-width:0}.rtt-golive__t b{display:block;font:800 17px/1.3 "Nunito",system-ui,sans-serif;color:#fff}.rtt-golive__t small{display:block;margin-top:2px;font:600 13px/1.4 "Nunito",system-ui,sans-serif;color:rgba(255,255,255,.75)}.rtt-golive__go{flex:0 0 auto;padding:9px 14px;border-radius:999px;background:#fff;color:#0b1530;font:800 14px/1 "Nunito",system-ui,sans-serif;white-space:nowrap}@media(prefers-reduced-motion:reduce){.rtt-golive__dot{animation:none}}</style>`;

export function liveCardHtml(L, place, cta) {
  if (!L) return "";
  const pl = L.near && place && place !== L.city ? place : "";   // a city with its own videos, or one within 3 miles: "in <city>"
  const head = pl ? `Watch Christmas happen live near ${esc(pl)}` : `Watch Christmas happen live in ${esc(L.city)}`;
  const sub = `${pl ? `In ${esc(L.city)}${L.mi ? `, ${L.mi} mi away` : ""}: ` : ""}${L.n === 1 ? "a video" : `${L.n} videos`} of tree lightings, markets and Santa, filmed by the people who run them. Free, on Rally&rsquo;s globe.`;
  return `<a class="rtt-golive" href="${liveUrl(L)}" data-rtt-live-cta="${esc(cta)}" data-rtt-live-hub="${esc(L.hub)}"><span class="rtt-golive__dot" aria-hidden="true"></span><span class="rtt-golive__t"><b>${head}</b><small>${sub}</small></span><span class="rtt-golive__go">Watch <span aria-hidden="true">&rarr;</span></span></a>`;
}
/* The find row (Dec 7 2026, Matt: "put a search bar in the page itself ... make it better and more mobile friendly and
   ada compliant, make the ux next level"). On city guides (under the title) and event pages (under the main button)
   the Live card becomes one row: a large search field scoped to the place, with the Christmas Live button attached to
   its end. It takes less room than the card did, and search is the first thing after the title or the main button.
   - The field is a link to the events hub's search for the place, so it works before any script loads; with the
     header search loaded (sitesearch.js) a tap opens the search sheet already showing the place's results, keyboard up.
   - The Live button keeps the card's link, its click tracking (data-rtt-live-cta) and the city, video count and
     distance the planner reads (data-rtt-live-*).
   - Accessible: a search landmark named for the place, the field announced as a button that opens a dialog, visible
     focus rings on the dark hero, 48px+ targets, text at 7:1 contrast, no motion when the visitor asks for none, and
     outlines in Windows high contrast. */
export const FIND_CSS = `<style id="rtt-find-css">
.rtt-find{box-sizing:border-box;display:flex;align-items:center;gap:6px;width:100%;max-width:760px;margin:22px 0 16px;padding:6px;border-radius:999px;background:#fff;box-shadow:0 14px 34px rgba(4,10,30,.32),0 0 0 1px rgba(255,255,255,.1);font-family:Nunito,system-ui,-apple-system,"Segoe UI",sans-serif;position:relative;z-index:3}
.rtt-find *{box-sizing:border-box}
.rtt-find__q{flex:1;min-width:0;display:flex;align-items:center;gap:12px;min-height:56px;padding:0 14px 0 18px;border-radius:999px;color:#14213d!important;text-decoration:none!important;-webkit-tap-highlight-color:transparent;cursor:text}
.rtt-find__q:hover .rtt-find__t{color:#14213d}
.rtt-find__q:focus-visible,.rtt-find__live:focus-visible{outline:3px solid #f2c14e;outline-offset:4px}
.rtt-find__i{flex:none;width:22px;height:22px;color:#b8443a}
.rtt-find__t{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:18px;line-height:1.2;font-weight:600;color:#3f475a}
.rtt-find__t b{font-weight:800;color:#14213d}
.rtt-find__k{flex:none;display:inline-grid;place-items:center;min-width:26px;height:26px;border:1px solid #cfd5e1;border-radius:7px;background:#f4f6fa;font:700 13px/1 system-ui,sans-serif;color:#4a5266}
.rtt-find__live{flex:none;display:inline-flex;align-items:center;gap:9px;min-height:52px;padding:0 20px 0 17px;border-radius:999px;background:#d11f17;color:#fff!important;text-decoration:none!important;font-weight:800;font-size:15px;line-height:1;letter-spacing:.04em;text-transform:uppercase;box-shadow:0 6px 16px rgba(209,31,23,.35);-webkit-tap-highlight-color:transparent;white-space:nowrap}
.rtt-find__live:hover{background:#b31a13}
.rtt-find__d{width:9px;height:9px;border-radius:50%;background:#fff;box-shadow:0 0 0 0 rgba(255,255,255,.7);animation:rttfd 1.6s ease-out infinite}
.rtt-find__n{display:inline-grid;place-items:center;min-width:24px;height:22px;padding:0 7px;border-radius:999px;background:rgba(255,255,255,.2);font-size:13px;letter-spacing:0;text-transform:none}
@keyframes rttfd{0%{box-shadow:0 0 0 0 rgba(255,255,255,.7)}80%,100%{box-shadow:0 0 0 7px rgba(255,255,255,0)}}
@media (max-width:640px){.rtt-find{margin:18px 0 14px;padding:5px;gap:5px}.rtt-find__q{min-height:52px;gap:10px;padding:0 8px 0 15px}.rtt-find__t{font-size:17px}.rtt-find__s,.rtt-find__k,.rtt-find__n{display:none}.rtt-find__live{min-height:48px;padding:0 14px 0 13px;gap:7px;font-size:14px}}
@media (max-width:360px){.rtt-find__w{display:none}.rtt-find__q{padding-left:13px}}
@media (prefers-reduced-motion:reduce){.rtt-find__d{animation:none}}
@media (forced-colors:active){.rtt-find{border:2px solid CanvasText}.rtt-find__live{border:2px solid ButtonText}}
@media print{.rtt-find{display:none}}
</style>`;
export const SEARCH_ICON = '<svg class="rtt-find__i" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><circle cx="11" cy="11" r="6.8"/><path d="m16.2 16.2 4.3 4.3"/></svg>';
/* Christmas Live: a search bar above the globe (Dec 18 2026). Matt: "add a sitewide search for find christmas events
   and christmas experiences near you above the globe o people hitting the page can easily search faster".
   The site's own search field (.rtt-find, the one on the homepage and the city guides) under a one-line label, between
   the intro and the globe. The whole bar is one link: a tap opens the site-wide search sheet ([data-rtt-ss-open], empty
   query, so the search's own typed examples run in it); without script it goes to the events hub. It is left out on a
   ?city= link (src/livedeep.js), where the visitor is taken straight to the globe.
   It is a button in a small form, not a link, on purpose. The site loads a Travelpayouts script (emrldco.com, in the
   Squarespace header, not in this repo) that reacts to taps on links: in testing, a tap on this bar built as a link
   opened the link's address in a new tab and sent the tab the visitor was on to a Klook affiliate page (5 runs of 5).
   A button is not a link, so that script leaves it alone and the search opens. */
export const LIVE_FIND_LABEL = "Find Christmas events and Christmas experiences near you";
export const LIVE_FIND_CSS = '<style id="rlg-find-css">'
  + ".rlg-find-w{box-sizing:border-box;max-width:800px;margin:0 auto;padding:6px 20px 26px;text-align:center}"
  + ".rlg-find-w .rlg-find-l{margin:0 0 12px;font:800 1.06rem/1.35 Nunito,system-ui,-apple-system,'Segoe UI',sans-serif;color:#0b1530;text-wrap:balance}"
  + ".rlg-find-w .rtt-find{margin:0 auto;text-align:left;border:1.5px solid #d6dcea;box-shadow:0 12px 28px rgba(11,21,48,.12)}"
  + ".rlg-find-w .rlg-find-f{display:flex;flex:1;min-width:0;margin:0}"
  + ".rlg-find-w button.rtt-find__q{width:100%;border:0;background:none;font:inherit;text-align:left;cursor:pointer;-webkit-appearance:none;appearance:none}"
  // The words in the field are this page's own (.rlg-find__t, not the shared .rtt-find__t), so the search's typing
  // effect leaves them alone: its first typed line is "Ready for some Christmas magic?", and this page does not use
  // that word; the typed lines are also longer than a phone's field and were cut off. QA, Dec 18 2026.
  + ".rlg-find-w .rlg-find__t{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:18px;line-height:1.2;font-weight:600;color:#3f475a}"
  + ".rlg-find-w .rtt-find__q:hover .rlg-find__t{color:#14213d}"
  + ".rlg-find-w .rlg-find__go{flex:none;display:inline-flex;align-items:center;min-height:44px;padding:0 20px;border-radius:999px;background:#0b1530;color:#fff;font:800 15px/1 Nunito,system-ui,sans-serif}"
  + ".rlg-find-w .rtt-find__q:hover .rlg-find__go{background:#16254d}"
  + "@media (max-width:640px){.rlg-find-w{padding:2px 16px 22px}.rlg-find-w .rlg-find-l{font-size:1rem}.rlg-find-w .rtt-find__q{padding-right:5px}.rlg-find-w .rlg-find__t{font-size:17px}.rlg-find-w .rlg-find__go{min-height:42px;padding:0 16px;font-size:14px}}"
  // the narrowest phones (320 to 360px): at 17px "Search a city or event" was cut to "Search a city or ev..." on a 320px screen
  + "@media (max-width:360px){.rlg-find-w .rtt-find__q{gap:8px;padding-left:12px}.rlg-find-w .rtt-find__i{width:20px;height:20px}.rlg-find-w .rlg-find__t{font-size:15px}.rlg-find-w .rlg-find__go{padding:0 13px;font-size:13.5px}}"
  + "@media print{.rlg-find-w{display:none}}"
  + "</style>";
export const LIVE_FIND_HTML = '<div class="rlg-find-w" id="rlg-find"><p class="rlg-find-l" id="rlg-find-l">' + LIVE_FIND_LABEL + '</p>'
  + '<div class="rtt-find" role="search" aria-labelledby="rlg-find-l">'
  + '<form class="rlg-find-f" action="/christmas-events-for-kids" method="get"><button type="submit" class="rtt-find__q" aria-haspopup="dialog" data-rtt-ss-open data-rtt-ss-q="" data-rtt-ss-how="live_top" aria-label="' + LIVE_FIND_LABEL + '">'
  + SEARCH_ICON + '<span class="rlg-find__t" aria-hidden="true">Search a city or event</span><span class="rlg-find__go" aria-hidden="true">Search</span></button></form></div></div>';
export function liveFind(html) {
  const out = String(html);
  if (out.includes('id="rlg-find"')) return out;
  const m = /<header id="rlg-top">[\s\S]{0,20000}?<\/header>/.exec(out);
  if (!m) return out;
  const at = m.index + m[0].length;
  let o = out.slice(0, at) + "\n" + LIVE_FIND_HTML + out.slice(at);
  const hd = o.indexOf("</head>");
  if (hd > 0) o = o.slice(0, hd) + (o.includes('id="rtt-find-css"') ? "" : FIND_CSS) + LIVE_FIND_CSS + o.slice(hd);
  return o;
}

export function findRowHtml(L, place, cta) {
  let city = String(place || (L && L.city) || "").split(",")[0].trim();
  if (L && L.city && city.length > L.city.length && city.startsWith(L.city)) city = L.city;   // "New York City" reads as "New York"
  if (!city) return "";
  const q = `/christmas-events-for-kids?q=${encodeURIComponent(city)}`;
  const field = `<a class="rtt-find__q" href="${q}" role="button" aria-haspopup="dialog" data-rtt-ss-open data-rtt-ss-q="${esc(city)}" data-rtt-ss-how="${esc(cta)}" aria-label="Search Christmas events, trains and things to book in ${esc(city)}">${SEARCH_ICON}<span class="rtt-find__t" aria-hidden="true"><span class="rtt-find__w">Search </span><b>${esc(city)}</b><span class="rtt-find__s">: Santa, lights, trains, things to book</span></span><kbd class="rtt-find__k" aria-hidden="true">/</kbd></a>`;
  const live = L ? `<a class="rtt-find__live" href="${liveUrl(L)}" data-rtt-live-cta="${esc(cta)}" data-rtt-live-hub="${esc(L.hub)}" data-rtt-live-city="${esc(L.city)}" data-rtt-live-n="${L.n || 0}"${L.near && L.mi ? ` data-rtt-live-mi="${L.mi}"` : ""} aria-label="Watch Christmas live in ${esc(L.city)}${L.n ? `, ${L.n === 1 ? "1 video" : `${L.n} videos`}` : ""}, on Christmas Live"><span class="rtt-find__d" aria-hidden="true"></span>Live${L.n ? `<span class="rtt-find__n" aria-hidden="true">${L.n}</span>` : ""}</a>` : "";
  return `<div class="rtt-find" role="search" aria-label="Search Christmas in ${esc(city)}">${field}${live}</div>`;
}
/* The home page's find band (Dec 7 2026, Matt chose "above the book"): a navy band right under the header with
   "Find Christmas near you", the find row (no place: the sheet opens on its featured card and shortcuts) with the
   general Christmas Live button, and five popular links. It sits inside the page's first section, at the start of its
   content, so Squarespace's room for the fixed header stays above it and nothing hides under the header. */
const HOME_CSS = `<style id="rtt-fb-css">
.rtt-fb{position:relative;box-sizing:border-box;width:100vw;margin:0 calc(50% - 50vw) 28px;padding:30px 20px 32px;background:radial-gradient(120% 160% at 85% 0%,#2a4793 0%,#13224a 45%,#0b1530 100%);color:#fff;text-align:center;overflow:hidden;font-family:Nunito,system-ui,-apple-system,"Segoe UI",sans-serif}
.rtt-fb:before{content:"";position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 12% 30%,rgba(255,255,255,.7),transparent),radial-gradient(1.2px 1.2px at 28% 70%,rgba(255,255,255,.55),transparent),radial-gradient(1.6px 1.6px at 46% 18%,rgba(255,255,255,.6),transparent),radial-gradient(1.2px 1.2px at 64% 62%,rgba(255,255,255,.5),transparent),radial-gradient(1.5px 1.5px at 82% 26%,rgba(255,255,255,.65),transparent),radial-gradient(1.2px 1.2px at 92% 74%,rgba(255,255,255,.5),transparent);pointer-events:none}
.rtt-fb__in{position:relative;max-width:820px;margin:0 auto}
.rtt-fb__k{margin:0 0 6px;font-size:12.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#f2c14e}
.rtt-fb__h{margin:0;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:34px;line-height:1.15;color:#fff;letter-spacing:-.01em}
.rtt-fb__h em{font-style:italic;color:#f2c14e}
.rtt-fb__p{margin:8px 0 0;font-size:16px;line-height:1.45;color:#d7deef}
.rtt-fb .rtt-find{margin:20px auto 0;text-align:left}
.rtt-fb__chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:14px 0 0;padding:0;list-style:none}
.rtt-fb__chips li{margin:0;padding:0}
.rtt-fb__chips a{display:inline-flex;align-items:center;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.07);color:#fff!important;font-size:14.5px;font-weight:700;white-space:nowrap;text-decoration:none!important;-webkit-tap-highlight-color:transparent}
.rtt-fb__chips a:hover{background:rgba(255,255,255,.15)}.rtt-fb__chips a:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}
@media (max-width:640px){.rtt-fb{padding:22px 16px 22px;margin-bottom:20px}.rtt-fb__h{font-size:26px}.rtt-fb__p{font-size:14.5px}.rtt-fb .rtt-find{margin-top:16px}.rtt-fb__chips{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;margin:12px -16px 0;padding:0 16px 2px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.rtt-fb__chips::-webkit-scrollbar{display:none}.rtt-fb__chips li{flex:none}}
/* the book hero slides its watercolor up under the header on phones and tablets (margin-top: -var(--rh-top)); with the band
   in that spot, the art starts right under the band instead of over it */
@media (max-width:900px){.rtt-fb{margin-bottom:0}.rh-hero__art{margin-top:0!important}}
@media (max-width:640px){.rtt-fb__x{display:none}}
@media (forced-colors:active){.rtt-fb__chips a{border-color:ButtonText}}
@media print{.rtt-fb{display:none}}
</style>`;
const HOME_BAND = `<section class="rtt-fb" aria-labelledby="rtt-fb-h"><div class="rtt-fb__in"><p class="rtt-fb__k">Christmas 2026</p><h2 class="rtt-fb__h" id="rtt-fb-h">Find Christmas <em>near you</em></h2><p class="rtt-fb__p">@@LINE@@</p>`
  + `<div class="rtt-find" role="search" aria-label="Search Christmas events, trains and things to book"><a class="rtt-find__q" href="/christmas-events-for-kids" role="button" aria-haspopup="dialog" data-rtt-ss-open data-rtt-ss-q="" data-rtt-ss-how="home_top" aria-label="Search Christmas events, trains and things to book by city, ZIP or kind">${SEARCH_ICON}<span class="rtt-find__t" aria-hidden="true"><span class="rtt-find__w">Search </span><b>a city or ZIP</b><span class="rtt-find__s">, or Santa, lights, trains</span></span><kbd class="rtt-find__k" aria-hidden="true">/</kbd></a>`
  + `<a class="rtt-find__live" href="/christmas-live-around-the-world?utm_source=site&amp;utm_medium=home_find&amp;utm_campaign=christmas-live" data-rtt-live-cta="home_top" aria-label="Watch Christmas live around the world on Christmas Live"><span class="rtt-find__d" aria-hidden="true"></span>Live</a></div>`
  + `<ul class="rtt-fb__chips" aria-label="Popular searches"><li><a href="/christmas-train-rides">Christmas trains</a></li><li><a href="/christmas-events-for-kids?q=santa">Santa near me</a></li><li><a href="/christmas-events-for-kids?q=lights">Christmas lights</a></li><li><a href="/christmas-eve-services-near-me">Christmas Eve services</a></li><li><a href="/best-christmas-gifts-for-kids">Gifts for kids</a></li></ul></div></section>`;
// the line under the heading: the hub's own live numbers (netData), rounded down so the "+" stays true all day
const fbDown = (n, s) => Math.floor(n / s) * s;
export function homeLine(N) {
  const e = Number(N && N.events) || 0, c = Number(N && N.cities) || 0, k = Number(N && N.countries) || 0;
  if (e < 1000 || c < 100 || k < 10) return "Christmas events, Christmas trains and experiences to book, around the world.";
  const fmt = (n) => n.toLocaleString("en-US");
  return `${fmt(fbDown(e, 1000))}+ Christmas events in ${fmt(fbDown(c, 100))}+ cities and ${k} countries<span class="rtt-fb__x">, plus Christmas trains and experiences to book</span>.`;
}
// Dec 28 2026 (Matt: Christmas is over, the site goes back to trains): the band is off. Set to true to bring it back for
// Christmas 2027, and update the year in HOME_BAND.
export const HOME_FIND_ON = false;
export function homeFind(html, N, on = HOME_FIND_ON) {
  const out = String(html || "");
  if (!on || !out || out.includes('class="rtt-fb"')) return out;
  const r = out.indexOf('id="page-regions"'); if (r < 0) return out;
  const m = /<div\s+class="content"\s*>/.exec(out.slice(r)); if (!m) return out;
  const k = r + m.index + m[0].length;
  let o = out.slice(0, k) + HOME_BAND.replace("@@LINE@@", homeLine(N)) + out.slice(k);
  const hd = o.indexOf("</head>"); if (hd > 0) o = o.slice(0, hd) + FIND_CSS + HOME_CSS + o.slice(hd);
  return o;
}
// every link to Christmas Live on the page opens on a city: an event row's own "Watch live" / preview link opens on that
// event's town (its slug ends with the town, "...-pasadena-tx") when the globe has it, everything else on the page's city
// (Dec 4 2026, Matt: "all live links in today sections and city pages ... link to their place on the globe")
const ROW_LIVE = /\b(?:rtt-ag__w|rtt-mdl|rtt-tr__lvl)\b|data-md-live/;
export function liveLinks(html, L, G) {
  if (!L) return html;
  const src = String(html), u = liveUrl(L);
  return src.replace(/<a\b([^>]*?)href="(?:https:\/\/www\.rallytakesthetrain\.com)?\/christmas-live-around-the-world\/?(#[^"]*)?"/g, (all, pre, h, at) => {
    let url = u;
    if (G && ROW_LIVE.test(all + src.slice(at + all.length, at + all.length + 200).split(">")[0])) {
      const back = src.slice(Math.max(0, at - 1500), at), evs = [...back.matchAll(/href="\/christmas-events\/([a-z0-9-]+)"/g)];
      const ev = evs.length ? evs[evs.length - 1][1] : "";
      const L2 = ev ? liveFor(G, { evslug: ev }) : null; if (L2) url = liveUrl(L2);
    }
    return `<a${pre}href="${url}${h || ""}"`;
  });
}
export const LIVE_CLICK_JS = `<script data-cfasync="false" id="rtt-golive-js">document.addEventListener("click",function(e){var l=e.target.closest&&e.target.closest("a[href*='/christmas-live-around-the-world?city=']");if(!l)return;try{window.gtag&&window.gtag("event","live_promo_click",{page_type:document.getElementById("rvx")?"event":"city",cta:l.getAttribute("data-rtt-live-cta")||"page_link",city:(l.href.match(/city=([a-z0-9-]+)/)||[])[1]||"",page_path:location.pathname})}catch(x){}});</script>`;

// the page's own place: its slug (city pages), its breadcrumb city (event pages), the first coordinates it states
export function pagePlace(html, path) {
  const h = String(html), q = {};
  const ev = h.includes('id="rvx"');
  if (!ev) { const m = /^\/christmas-events\/([a-z0-9-]+)(?:\/this-weekend)?\/?$/.exec(path); if (m) q.slug = m[1]; }
  else {
    // an event page: its own slug ends with its city's ("lightscape-encinitas-ca"); the database adds its coordinates
    const m = /^\/christmas-events\/([a-z0-9-]+)\/?$/.exec(path); if (m) q.evslug = m[1];
  }
  const g = h.match(/"geo":\s*\{\s*"@type":\s*"GeoCoordinates",\s*"latitude":\s*(-?[\d.]+),\s*"longitude":\s*(-?[\d.]+)/);
  if (g) { q.lat = +g[1]; q.lng = +g[2]; }
  if (!q.name && !ev) { const n = h.match(/class="rtt-ag\b[^"]*"[^>]*data-city="([^"]+)"/) || h.match(/data-city="([^"]+)"/); if (n) q.name = n[1]; }
  return q;
}
// a city or event page: the card near the top, and every Christmas Live link opening on that city
export function livePage(html, path, G, extra) {
  let out = String(html);
  if (!G || out.includes('class="rtt-golive"') || out.includes('class="rtt-find"')) return out;
  // English pages only (the card's words), and only a city page (its agenda names the city) or an event page
  const ev = out.includes('id="rvx"');
  if (!/<html[^>]*\blang="en/i.test(out.slice(0, 3000))) return out;
  if (!ev && !/class="rtt-ag\b[^"]*"[^>]*data-city="/.test(out)) return out;   // city pages and their today-and-this-weekend pages
  const q = Object.assign(pagePlace(out, path), extra || {}), L = liveFor(G, q); if (!L) return out;
  out = liveLinks(out, L, G);
  const cta = ev ? "event_top" : /\/this-weekend\/?$/.test(path) ? "today_top" : "city_top";
  const card = findRowHtml(L, q.name || L.city, cta) || liveCardHtml(L, q.name || (L.near ? "" : L.city), cta);
  let k = -1;
  // a city guide: right under its title, in the hero
  if (!ev) { const h = out.search(/<h1 class="entry-title[^"]*"[^>]*>/); if (h > 0) { const e = out.indexOf("</h1>", h); if (e > 0) k = e + 5; } }
  if (k < 0 && ev) { const m = out.search(/<p class="rvx-micro"[^>]*>/); if (m > 0) { const e = out.indexOf("</p>", m); if (e > 0) k = e + 4; } }
  else if (k < 0) { const m = out.search(/<p class="rtt-post__lede"[^>]*>/); if (m > 0) { const e = out.indexOf("</p>", m); if (e > 0) k = e + 4; } }
  if (k < 0 && !ev) { const m = out.search(/<p class="rtt-ag__sum"[^>]*>/); if (m > 0) { const e = out.indexOf("</p>", m); if (e > 0) k = e + 4; } }   // a today-and-this-weekend page
  if (k > 0) out = out.slice(0, k) + card + out.slice(k);
  // only the styles the page uses: the find row's, or the old card's where a page still gets the card
  const hd = out.indexOf("</head>"); if (hd > 0) out = out.slice(0, hd) + (card.startsWith('<div class="rtt-find"') ? FIND_CSS : LIVE_CSS) + out.slice(hd);
  const b = out.lastIndexOf("</body>"); if (b > 0) out = out.slice(0, b) + LIVE_CLICK_JS + out.slice(b);
  return out;
}

/* Dec 4 2026 (Matt: "swap this ad on the top of Christmas Live and put a super mobile friendly, enticing CTA button to
   drive people to the gift guides"). On the Christmas Live page only: the top ad slot (the house banner or the Google
   banner that the site's ad script puts under the page header) is hidden, and this card takes its place, in the page's
   HTML so nothing moves. The house banner script renames the slot's classes, so the slot is also matched by
   position: whatever sits between this card and the globe is hidden. One tap on an age opens the gift finder already showing gifts for that age. Ad-free pass
   holders do not see it (html.rtt-adfree). */
export const LIVE_GIFTS_HTML = `<style id="rtt-live-gifts-css">
aside.rtt-ad.rtt-ad--top,#rtt-live-gifts-js+:not(.rally-globe),#rtt-live-gifts-js+:not(.rally-globe)+:not(.rally-globe){display:none!important}
#rtt-live-gifts{box-sizing:border-box;max-width:900px;margin:18px auto 22px;padding:18px 20px 20px;border-radius:22px;background:radial-gradient(120% 140% at 100% 0%,#24376b 0%,#16244a 62%);color:#fff;font-family:Nunito,system-ui,-apple-system,sans-serif;text-align:left;box-shadow:0 10px 26px rgba(15,20,45,.22)}
#rtt-live-gifts *{box-sizing:border-box}
html.rtt-adfree #rtt-live-gifts{display:none}
#rtt-live-gifts .lg-top{display:flex;align-items:center;gap:14px}
#rtt-live-gifts .lg-ic{flex:none;width:52px;height:52px;border-radius:50%;background:#f2c14e;color:#16244a;display:flex;align-items:center;justify-content:center}
#rtt-live-gifts .lg-k{margin:0 0 2px;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#f2c14e}
#rtt-live-gifts .lg-h{margin:0;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:24px;line-height:1.2;color:#fff}
#rtt-live-gifts .lg-h em{font-style:italic;color:#f2c14e}
#rtt-live-gifts .lg-p{margin:10px 0 0;font-size:16px;line-height:1.5;color:#dfe5f3}
#rtt-live-gifts .lg-q{margin:14px 0 8px;font-size:14px;font-weight:800;color:#fff}
#rtt-live-gifts .lg-ages{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin:0;padding:0;list-style:none}
#rtt-live-gifts .lg-ages a{display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:14px;border:2px solid rgba(255,255,255,.35);background:rgba(255,255,255,.06);color:#fff!important;font-weight:800;font-size:18px;text-decoration:none!important;-webkit-tap-highlight-color:transparent}
#rtt-live-gifts .lg-ages a:hover,#rtt-live-gifts .lg-ages a:focus-visible{background:#f2c14e;border-color:#f2c14e;color:#16244a!important;outline:0}
#rtt-live-gifts .lg-go{display:flex;align-items:center;justify-content:center;gap:8px;min-height:54px;margin:14px 0 0;padding:12px 20px;border-radius:999px;background:#f2c14e;color:#16244a!important;font-weight:800;font-size:17px;text-decoration:none!important;box-shadow:0 6px 16px rgba(242,193,78,.28)}
#rtt-live-gifts .lg-go:hover{background:#ffd56a}
#rtt-live-gifts .lg-go:focus-visible{outline:3px solid #fff;outline-offset:3px}
@media(min-width:940px){#rtt-live-gifts .lg-ages{grid-template-columns:repeat(10,minmax(0,1fr));gap:6px}}
@media(min-width:760px){#rtt-live-gifts{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.3fr);gap:8px 32px;align-items:center;padding:22px 28px}#rtt-live-gifts .lg-r .lg-q{margin-top:0}#rtt-live-gifts .lg-h{font-size:26px}}
@media(max-width:759px){#rtt-live-gifts{margin:14px 12px 18px}#rtt-live-gifts .lg-h{font-size:22px}}
@media(max-width:480px){#rtt-live-gifts .lg-p{display:none}#rtt-live-gifts .lg-q{margin-top:12px}}
</style>
<aside id="rtt-live-gifts" aria-label="Christmas gift guides" data-nosnippet>
<div class="lg-l"><div class="lg-top"><span class="lg-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 6h19v3h-19zM12 6v14M12 6c-1.500-3-5-3.500-5-1.200C7 6 9.500 6 12 6zm0 0c1.500-3 5-3.500 5-1.200C17 6 14.500 6 12 6z"/></svg></span>
<div><p class="lg-k">Christmas gift guides<span id="rtt-live-gifts-d"></span></p><p class="lg-h">Find the perfect gift in <em>one tap</em></p></div></div>
<p class="lg-p">Kelsey&rsquo;s picks for every age from 1 to 10: trains, books, games and STEM. Save the ones you like to a list.</p></div>
<div class="lg-r"><p class="lg-q" id="rtt-live-gifts-q">How old are they?</p>
<ul class="lg-ages" aria-labelledby="rtt-live-gifts-q">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<li><a href="/best-christmas-gifts-for-kids?q=gifts&amp;age=${n}" data-lg="${n}" aria-label="Gifts for age ${n}">${n}</a></li>`).join("")}</ul>
<a class="lg-go" href="/best-christmas-gifts-for-kids" data-lg="all">See all the gift guides <span aria-hidden="true">&rarr;</span></a></div>
</aside>
<script data-cfasync="false" id="rtt-live-gifts-js">(function(){try{var b=document.getElementById('rtt-live-gifts');if(!b)return;var n=new Date(),x=new Date(n.getFullYear(),11,25),d=Math.ceil((x-n)/864e5),e=document.getElementById('rtt-live-gifts-d');if(e&&d>0&&d<=45)e.textContent=' \\u00b7 '+d+(d===1?' day':' days')+' to go';b.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('[data-lg]');if(!a)return;try{sessionStorage.setItem('rgs_from','live')}catch(x){}if(typeof gtag==='function')gtag('event','live_gift_cta',{age:a.getAttribute('data-lg')})})}catch(e){}})();</script>`;
/* Dec 11 2026 (Matt: "put the audible house ad above christmas live where the current google ad is. the audible ad that is
   on guides"). The spot between the gift finder and the globe (Dec 9: a Google in-feed ad, unit 8923300643) now shows the
   guides' Audible card instead: the same words, the same link and tag (amazon.com/hz/audible/mlp, rallytakesthe-20), the
   same look and the same GA4 events (amazon_ad_view, amazon_ad_click, format audible, ctx live). The guides draw it with
   the site's own book-ads script (Squarespace code injection, served as an /rtt/s/ file); that script picks a card per
   slot from the event above and cannot be asked for one, so this card is written here, with its own copy of the styles,
   scoped to #rtt-live-ad. If the Audible offer changes in that script, change the words here too.
   Dec 11 2026 (Matt): the offer is now 4 months of Audible Standard for $0.99 a month + $20 Audible bonus.
   Dec 11 2026 (Matt: "also see if we can add a get free amazon prime trial too: https://www.amazon.com/prime"): a compact
   Prime free trial card under the Audible card, same slot and disclosure, linking to amazon.com/prime?tag=rallytakesthe-20,
   GA4 format prime_trial. Each card sends its own view (half on screen, once) and click.
   Dec 11 2026 (Matt: "make the cards as wide as the gift one on this page"): the spot has the gift card's width (up to
   900px, centred; 12px in from each side under 760px).
   It is in the page from the start, so nothing jumps when it appears (the Google ad needed 120px kept for it). Hidden for
   Ad-Free pass holders and in the kids view, like every ad. The class stays rtt-ad--lf: the site's ad code leaves it alone. */
export const LIVE_AD_HTML = `<style id="rtt-live-ad-css">#rtt-live-ad .rtt-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}aside.rtt-ad--lf{display:block;box-sizing:border-box;max-width:900px;min-height:0;margin:0 auto 22px;padding:0;border:0;text-align:left}@media(max-width:759px){aside.rtt-ad--lf{margin:0 12px 18px}}html.rtt-adfree aside.rtt-ad--lf,html.rtt-kids-mode aside.rtt-ad--lf,aside.rtt-ad--lf[hidden]{display:none!important}@media print{aside.rtt-ad--lf{display:none!important}}#rtt-live-ad .rtt-au{position:relative;display:flex;gap:22px;align-items:center;padding:26px;border-radius:20px;overflow:hidden;background:radial-gradient(120% 140% at 0% 0%,#4a3526 0%,#3b2a1e 45%,#2b2622 100%);border:1px solid rgba(246,194,122,.45);box-shadow:0 24px 48px -30px rgba(43,38,34,.7);transition:transform .2s ease,box-shadow .2s ease;text-decoration:none!important;color:#fff!important}#rtt-live-ad .rtt-au:hover,#rtt-live-ad .rtt-au:focus-visible{transform:translateY(-3px);box-shadow:0 28px 52px -28px rgba(238,123,108,.6)}#rtt-live-ad .rtt-au:focus-visible{outline:3px solid #f6c27a;outline-offset:3px}#rtt-live-ad .rtt-au:before{content:"";position:absolute;inset:-40% -10% auto auto;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle,rgba(246,194,122,.25),rgba(246,194,122,0) 65%);pointer-events:none}#rtt-live-ad .rtt-au__icon{position:relative;flex:0 0 auto;width:108px;height:108px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#f6c27a,#ee7b6c 60%,#e0665b);box-shadow:0 0 0 8px rgba(246,194,122,.14),0 0 0 18px rgba(246,194,122,.07),0 10px 24px rgba(0,0,0,.35)}#rtt-live-ad .rtt-au__icon svg{width:54px;height:54px;color:#2b2622}#rtt-live-ad .rtt-au__b{position:relative;display:flex;flex-direction:column;gap:8px;min-width:0}#rtt-live-ad .rtt-au__k{font:800 12px/1.4 Nunito,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#f6c27a}#rtt-live-ad .rtt-au__t{font:600 26px/1.15 Fraunces,Georgia,serif;color:#fff}#rtt-live-ad .rtt-au__t em{font-style:italic;color:#f6c27a}#rtt-live-ad .rtt-au__p{font:500 16px/1.5 Nunito,system-ui,sans-serif;color:rgba(255,255,255,.82)}#rtt-live-ad .rtt-au__wave{display:flex;align-items:flex-end;gap:3px;height:18px;margin:2px 0}#rtt-live-ad .rtt-au__wave i{display:block;width:4px;height:18px;border-radius:2px;background:#ee7b6c;opacity:.95;transform-origin:50% 50%;animation:rttLiveWave 1.1s ease-in-out infinite}#rtt-live-ad .rtt-au__wave i:nth-child(2n){animation-delay:-.3s}#rtt-live-ad .rtt-au__wave i:nth-child(3n){animation-delay:-.6s}#rtt-live-ad .rtt-au__wave i:nth-child(5n){animation-delay:-.85s}@keyframes rttLiveWave{0%,100%{transform:scaleY(.22)}50%{transform:scaleY(1)}}#rtt-live-ad .rtt-au__deal{align-self:flex-start;display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:999px;background:rgba(246,194,122,.14);border:1px solid rgba(246,194,122,.5);color:#f6c27a;font:800 14px/1.2 Nunito,system-ui,sans-serif}#rtt-live-ad .rtt-au__deal b{color:#fffaf2;font-weight:900}#rtt-live-ad .rtt-au__btn{align-self:flex-start;margin-top:6px;display:inline-flex;align-items:center;gap:8px;padding:13px 24px;border-radius:999px;background:#ee7b6c;color:#2b2622;font:800 16px/1 Nunito,system-ui,sans-serif;box-shadow:0 14px 30px -14px rgba(238,123,108,.8)}#rtt-live-ad .rtt-au:hover .rtt-au__btn{background:#e0665b}#rtt-live-ad .rtt-au__n{font:500 12px/1.4 Nunito,system-ui,sans-serif;color:rgba(255,255,255,.55)}#rtt-live-ad .rtt-bk__d{margin:8px 0 0;font:500 12px/1.5 Nunito,system-ui,sans-serif;color:#6b625b;text-align:center}@media(max-width:520px){#rtt-live-ad .rtt-au{gap:16px;padding:20px 18px;align-items:flex-start}#rtt-live-ad .rtt-au__icon{width:72px;height:72px;box-shadow:0 0 0 6px rgba(246,194,122,.14),0 8px 18px rgba(0,0,0,.35)}#rtt-live-ad .rtt-au__icon svg{width:36px;height:36px}#rtt-live-ad .rtt-au__t{font-size:22px}#rtt-live-ad .rtt-au__p{font-size:15px}#rtt-live-ad .rtt-au__btn{font-size:15px;padding:12px 20px}}@media(prefers-reduced-motion:reduce){#rtt-live-ad .rtt-au__wave i{animation:none;transform:scaleY(.55)}#rtt-live-ad .rtt-au{transition:none}}#rtt-live-ad .rtt-pr{position:relative;display:grid;grid-template-columns:auto 1fr;gap:6px 16px;align-items:center;margin-top:14px;padding:18px 20px;border-radius:20px;overflow:hidden;background:radial-gradient(120% 140% at 100% 0%,#1d4f6e 0%,#123247 50%,#0b2131 100%);border:1px solid rgba(110,200,240,.45);box-shadow:0 24px 48px -30px rgba(11,33,49,.7);transition:transform .2s ease,box-shadow .2s ease;text-decoration:none!important;color:#fff!important}#rtt-live-ad .rtt-pr:hover,#rtt-live-ad .rtt-pr:focus-visible{transform:translateY(-3px);box-shadow:0 28px 52px -28px rgba(110,200,240,.55)}#rtt-live-ad .rtt-pr:focus-visible{outline:3px solid #6ec8f0;outline-offset:3px}#rtt-live-ad .rtt-pr__icon{grid-row:1/span 2;width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#8fdcff,#3fa9dc);box-shadow:0 0 0 6px rgba(110,200,240,.14),0 8px 18px rgba(0,0,0,.35)}#rtt-live-ad .rtt-pr__icon svg{width:32px;height:32px;color:#0b2131}#rtt-live-ad .rtt-pr__k{font:800 12px/1.4 Nunito,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#8fdcff}#rtt-live-ad .rtt-pr__t{font:600 22px/1.15 Fraunces,Georgia,serif;color:#fff}#rtt-live-ad .rtt-pr__t em{font-style:italic;color:#8fdcff}#rtt-live-ad .rtt-pr__p{grid-column:1/-1;font:500 15px/1.5 Nunito,system-ui,sans-serif;color:rgba(255,255,255,.82)}#rtt-live-ad .rtt-pr__btn{grid-column:1/-1;justify-self:start;display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border-radius:999px;background:#6ec8f0;color:#0b2131;font:800 15px/1 Nunito,system-ui,sans-serif;box-shadow:0 14px 30px -14px rgba(110,200,240,.8)}#rtt-live-ad .rtt-pr:hover .rtt-pr__btn{background:#8fdcff}#rtt-live-ad .rtt-pr__n{grid-column:1/-1;font:500 12px/1.4 Nunito,system-ui,sans-serif;color:rgba(255,255,255,.55)}@media(min-width:760px){#rtt-live-ad .rtt-pr{grid-template-columns:auto 1fr auto;column-gap:20px;padding:20px 26px}#rtt-live-ad .rtt-pr__icon{grid-column:1;grid-row:1/span 4}#rtt-live-ad .rtt-pr__k,#rtt-live-ad .rtt-pr__t,#rtt-live-ad .rtt-pr__p,#rtt-live-ad .rtt-pr__n{grid-column:2}#rtt-live-ad .rtt-pr__btn{grid-column:3;grid-row:1/span 4;align-self:center}}@media(max-width:520px){#rtt-live-ad .rtt-pr{padding:16px 18px}#rtt-live-ad .rtt-pr__icon{width:52px;height:52px}#rtt-live-ad .rtt-pr__icon svg{width:26px;height:26px}#rtt-live-ad .rtt-pr__t{font-size:20px}}@media(prefers-reduced-motion:reduce){#rtt-live-ad .rtt-pr{transition:none}}</style>
<aside class="rtt-ad rtt-ad--lf" id="rtt-live-ad" aria-label="Amazon deals: Audible and a free Prime trial"><a class="rtt-au" data-book-ad="audible" href="https://www.amazon.com/hz/audible/mlp?tag=rallytakesthe-20" target="_blank" rel="sponsored noopener"><span class="rtt-au__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg></span><span class="rtt-au__b"><span class="rtt-au__k">This season&#39;s biggest Audible deal<span id="rtt-live-ad-d"></span></span><span class="rtt-au__t">Driving out to see the lights? Make it <em>story time</em></span><span class="rtt-au__wave" aria-hidden="true"><i style="animation-duration:0.8s"></i><i style="animation-duration:0.9s"></i><i style="animation-duration:1s"></i><i style="animation-duration:1.1s"></i><i style="animation-duration:1.2s"></i><i style="animation-duration:1.3s"></i><i style="animation-duration:1.4s"></i><i style="animation-duration:1.5s"></i><i style="animation-duration:1.6s"></i><i style="animation-duration:0.8s"></i><i style="animation-duration:0.9s"></i><i style="animation-duration:1s"></i><i style="animation-duration:1.1s"></i><i style="animation-duration:1.2s"></i></span><span class="rtt-au__deal"><b>4 months of Audible Standard for $0.99 a month</b> + $20 Audible bonus</span><span class="rtt-au__p">Biggest deal of the season is now even better: save over 80% plus a $20 Audible bonus. Load up on stories, chapter books and holiday classics for every car ride to the Christmas lights.</span><span class="rtt-au__btn">Claim the $0.99 deal <span aria-hidden="true">&rarr;</span></span><span class="rtt-au__n">Bonus notice arrives by email. Offer terms on Audible.</span></span><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"> (opens Amazon in a new tab)</span><span class="rtt-sr"> (opens Amazon in a new tab)</span></a><a class="rtt-pr" data-book-ad="prime_trial" href="https://www.amazon.com/prime?tag=rallytakesthe-20" target="_blank" rel="sponsored noopener"><span class="rtt-pr__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/></svg></span><span class="rtt-pr__k">Free for 30 days</span><span class="rtt-pr__t">Try Amazon Prime <em>free</em></span><span class="rtt-pr__p">Fast, free delivery on the rest of your Christmas list.</span><span class="rtt-pr__btn">Start your free trial <span aria-hidden="true">&rarr;</span></span><span class="rtt-pr__n">Trial terms on Amazon.</span><span class="rtt-sr"> (opens Amazon in a new tab)</span></a><p class="rtt-bk__d">As an Amazon Associate we earn from qualifying purchases.</p></aside>
<script data-cfasync="false" id="rtt-live-ad-js">(function(w,d){var b=d.getElementById("rtt-live-ad");if(!b)return;
try{var n=new Date(),x=new Date(n.getFullYear(),11,25),k=Math.ceil((x-n)/864e5),e=d.getElementById("rtt-live-ad-d");if(e&&k>0&&k<=45)e.textContent=" \u00b7 "+k+(k===1?" day":" days")+" to Christmas"}catch(z){}
function ev(name,o){try{w.gtag&&w.gtag("event",name,o)}catch(z){}}
var cards=b.querySelectorAll("a[data-book-ad]");
function base(a){return{format:a.getAttribute("data-book-ad"),ctx:"live",slot:"live_top",page_path:location.pathname}}
for(var j=0;j<cards.length;j++)(function(a){a.addEventListener("click",function(){ev("amazon_ad_click",base(a))});
if(w.IntersectionObserver){var seen=0,io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++)if(es[i].isIntersecting&&!seen){seen=1;io.disconnect();ev("amazon_ad_view",base(a))}},{threshold:.5});io.observe(a)}})(cards[j]);
})(window,document);</script>`;
const LIVE_GIFTS_AT = '</aside>\n<script data-cfasync="false" id="rtt-live-gifts-js">';
/* Dec 12 2026, Matt: "add this ad below the christmas gift section and below the globe", with the AdSense code for the
   site's in-feed unit (fluid, slot 8923300643). Both spots are made by adSpot (src/adspot.js), so they follow the site's
   rules: an "Advertisement" label, room held from the first paint, the ad asked for only when the spot is near the
   screen, never for ad-free pass holders or the kids view, and the room given back if Google sends nothing. */
export const LIVE_AD_GIFTS = adSpot({ id: "rtt-live-ad1", cls: "rtt-ad--lg1", css: "max-width:900px;margin:18px auto 0;padding:0 12px", event: "live_gifts_ad" });
export const LIVE_AD_GLOBE = adSpot({ id: "rtt-live-ad2", cls: "rtt-ad--lg2", css: "max-width:1120px;margin:36px auto 0;padding:0 20px", event: "live_globe_ad" });
/* Dec 18 2026 (Matt, with a screenshot of the card: "can you remove this gift ad from above crhismtas live for now?").
   The gift card is off: LIVE_GIFTS_ON = false. What stays in its place is only what the page still needs there: the
   rule that hides the old house banner above the globe, the Mediavine slot that sat under the card, and the empty
   marker that rule counts from. Nothing else on the page changes. true brings the card back exactly as it was. */
export const LIVE_GIFTS_ON = false;
export const LIVE_GIFTS_OFF_HTML = '<style id="rtt-live-gifts-css">aside.rtt-ad.rtt-ad--top,#rtt-live-gifts-js+:not(.rally-globe),#rtt-live-gifts-js+:not(.rally-globe)+:not(.rally-globe){display:none!important}</style>\n'
  + LIVE_AD_GIFTS + '<script data-cfasync="false" id="rtt-live-gifts-js"></script>';
export function liveGifts(html, on = LIVE_GIFTS_ON) {
  const out = String(html);
  if (out.includes('id="rtt-live-gifts-css"')) return out;
  if (!on) {
    const m0 = /<header id="rlg-top">[\s\S]{0,20000}?<\/header>/.exec(out);
    return m0 ? out.slice(0, m0.index + m0[0].length) + "\n" + LIVE_GIFTS_OFF_HTML + out.slice(m0.index + m0[0].length) : out;
  }
  const m = /<header id="rlg-top">[\s\S]{0,20000}?<\/header>/.exec(out);
  if (!m) return out;
  const at = m.index + m[0].length;
  // the ad goes between the gift card and its script (what follows that script, up to the globe, is hidden)
  // Dec 12 2026 (Matt: "take the two ads at top and put them between the two main sections"): the Audible and Prime cards
  // are no longer added here; liveBelow puts them between Matt's story and the rest of the page.
  // Dec 12 2026 (Matt: "add this ad below the christmas gift section and below the globe"): the site's in-feed Google
  // unit, right after the gift card and before its script, so the rule that hides what follows that script leaves it alone
  const block = LIVE_GIFTS_HTML.includes(LIVE_GIFTS_AT) ? LIVE_GIFTS_HTML.replace(LIVE_GIFTS_AT, "</aside>\n" + LIVE_AD_GIFTS + LIVE_GIFTS_AT.slice(8)) : LIVE_GIFTS_HTML;
  return out.slice(0, at) + "\n" + block + out.slice(at);
}

/* Christmas Live on a phone (Dec 9 2026, Matt: "make sure https://www.rallytakesthetrain.com/christmas-live-around-the-world
   is perfect on mobile"). Measured at 390px wide: scrolling was already clean (layout shift 0.0004, nothing rewritten while
   scrolling, nothing wider than the screen). What this fixes:
   - stray dots: the globe's star canvas (.rally-globe canvas.rs, behind the content) showed through the see-through
     panels, so a star sat under "Christmas videos" like a stray "·" and beside a "Just posted" time like a ".". Each panel
     keeps its tint, now over the globe's solid navy (#0b1530), so no star shows through it;
   - text under 12px in the globe (the stat labels, "Tap a carriage to watch!", the video tags and places, the "Just
     posted" places and times, Play motion, ad labels) is 12px on phones, the site's floor (MIN_TEXT_CSS in index.js);
   - "Just posted": a title that wrapped had a 22px gap between its lines (line-height 1.35 now), and each row is at
     least 44px tall to tap;
   - the 184 city links in "Christmas around the world, city by city" were 22px tall: each now takes 4px above and below
     for its tap area (30px, the gap between links is 10px) without moving anything.
   The globe is a Squarespace code block; its class names are matched as they are, and a rule that no longer matches does
   nothing. test/livemobile.test.mjs */
const LIVE_NAVY = "#0b1530";
const tint = (c) => `linear-gradient(${c},${c}) ${LIVE_NAVY}`;
export const LIVE_MOBILE_CSS = `<style id="rtt-live-mobile">`
  + `.rally-globe .stats>.stat{background:${tint("rgba(255,255,255,.07)")}}`
  + `.rally-globe .top>.ytc{background:${tint("rgba(255,255,255,.08)")}}`
  + `.rally-globe .wrap>.keep{background:${tint("rgba(242,193,78,.08)")}}`
  + `.rally-globe .wrap>.pass,.rally-globe .wrap>.tick{background:${tint("rgba(255,255,255,.06)")}}`
  + `.rally-globe .latest button{min-height:44px;line-height:1.35}`
  + `@media (max-width:799px){`
  + `.rally-globe .stat>span,.rally-globe .engw .say,.rally-globe .tile .tag,.rally-globe .tile .mt,.rally-globe .rk small,.rally-globe .nxs>span,.rally-globe small,.rally-globe button.mo,.rtt-ad .rtt-ad__label{font-size:12px!important}`
  + `#rlg-cities ul a,#rlg-now ul a{display:inline-block;padding:4px 0;margin:-4px 0}`
  + `}</style>`;
export function liveMobile(html) {
  const out = String(html);
  if (out.includes('id="rtt-live-mobile"')) return out;
  const hd = out.indexOf("</head>");
  return hd < 0 ? out : out.slice(0, hd) + LIVE_MOBILE_CSS + out.slice(hd);
}

/* Christmas Live, below the globe (Dec 11 2026, Matt: "improve the content below the app/globe, DO NOT TOUCH the globe, so
   that it is a helpful and useful page" and "I want to add sections on what the globe is and how it works"). The globe
   and everything above it are left exactly as Squarespace serves them.
   - "Cities with Christmas videos on the globe" (#rlg-now) was a bare list of about 157 city links. Google's spam policy
     names "blocks of text that list cities and regions that a web page is trying to rank for" as keyword stuffing, and the
     hand-picked "Christmas around the world, city by city" list above it already sends families to the city guides. In
     its place go three sections: What is Christmas Live Around the World?, How the globe works (step by step) and How to
     get the most out of it (when to watch, a bedtime trip, a geography lesson, a family plan, coming back daily). The
     wrapper keeps the id rlg-now so the page's own styles still apply (no script on the page reads it, only CSS).
   - The FAQ section (#rlg-about) was headed "How the live Christmas globe works" with two intro paragraphs that the new
     How it works section now covers: the heading becomes "Questions families ask" and the two paragraphs go.
   - Two FAQs said what other parts of the page already say ("Are these live Christmas webcams?" repeats the webcam
     section; "How can we watch Christmas around the world for free?" repeats "Where can I watch Christmas live around the
     world?"). Both leave the visible FAQ and the FAQPage schema, so the two still match question for question.
   Every fact here is one the page already states. Voice: Matt and Kelsey; no dashes, no exclamation marks, no "magic".
   test/livebelow.test.mjs */
/* Christmas Live outside the globe: the design (Dec 12 2026, Matt: "you are an expert designer. make this look way
   better ... DO NOT touch the globe. make this 10/10"). One system for everything under the globe:
   - a 1120px page column, generous space between sections, Fraunces headings, Nunito body
   - the site's own colors: navy #0b1530, gold #f2c14e, red #b8443a, cream #fbf6ec, ink #2b2622
   - a rhythm of white, cream and navy bands so no two neighbours look alike
   - Matt's story as a letter: heading and signature on the left, his words on the right, the family photos as prints
   - line icons drawn in SVG (Matt: "remove all emojis"), hidden from screen readers
   The words are Matt's own and are not changed here. The photos are in R2 (TR_PHOTOS, rally-event-images) under
   extra/, served at /rtt/img/extra/, with EXIF and GPS stripped; Holden and Clara are named as Matt asked, never aged. */
/* Dec 18 2026 (Matt: "lets speed up the experienec and contineu to mobile optimize"). On a phone the photos are drawn
   at 74% of the screen (about 289px), and with sizes saying 74vw a 3x screen asked for 866px and took the 1200px files:
   690 KB for the four, two of them fetched in the first two seconds because the page is still short before the globe
   arrives. sizes now says 40vw on phones, so every phone takes the 640px files (292 KB for the four), still more than
   two image pixels for each screen pixel. Computers are unchanged (260px: the 640px file). */
const LIVE_IMG = (name, w, h, alt, cap) => `<figure class="rlg-story__f"><img src="/rtt/img/extra/live-story-${name}-1200.webp" srcset="/rtt/img/extra/live-story-${name}-640.webp 640w, /rtt/img/extra/live-story-${name}-1200.webp 1200w" sizes="(max-width: 760px) 40vw, 260px" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${alt}"><figcaption>${cap}</figcaption></figure>`;
const SVG = (d) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
const ICON = {
  check: SVG('<path d="M5 12.5l4.2 4.2L19 7"/>'),
  computer: SVG('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
  phone: SVG('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
  bell: SVG('<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>'),
  calendar: SVG('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
  music: SVG('<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>'),
  mail: SVG('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>'),
  arrow: SVG('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  up: SVG('<path d="M12 19V5M6 11l6-6 6 6"/>'),
};
export const LIVE_X_CSS = '<style id="rlg-x-css">' + [
  // the page column and type
  "section.rlg-x--top,section#rlg-now.rlg-x--top{box-sizing:border-box;max-width:1120px;margin:96px auto 0;padding:0 20px;color:#2b2622;font-family:Nunito,system-ui,sans-serif;font-size:1.03rem;line-height:1.7;scroll-margin-top:96px}",
  "section.rlg-x--top *{box-sizing:border-box}",
  "section.rlg-x--top h2{margin:0 0 14px;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:clamp(1.75rem,3.4vw,2.5rem);line-height:1.12;letter-spacing:-.01em;color:#2b2622}",
  ".rlg-x h3,#rlg-now.rlg-x h3{margin:0 0 6px;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:1.18rem;line-height:1.3;letter-spacing:0;text-transform:none;color:#2b2622}",
  ".rlg-x p{margin:0 0 14px}",
  "section.rlg-x--top a{color:#b8443a;font-weight:700;text-underline-offset:3px}",
  "section.rlg-x--top a:focus-visible,section.rlg-x--top [tabindex]:focus-visible{outline:3px solid #b8443a;outline-offset:3px;border-radius:6px}",
  ".rlg-x ul,.rlg-x ol,#rlg-now.rlg-x ul{margin:0;padding:0;list-style:none;columns:auto}",
  ".rlg-x li{margin:0}",
  ".rlg-ey{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:800 .8rem/1.3 Nunito,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#b8443a}",
  ".rlg-ey:before{content:'';flex:none;width:28px;height:2px;border-radius:2px;background:#f2c14e}",
  ".rlg-hd{max-width:720px;margin:0 0 36px}",
  ".rlg-hd--c{margin-left:auto;margin-right:auto;text-align:center}.rlg-hd--c .rlg-ey{justify-content:center}",
  ".rlg-lead{margin:0;font-size:1.15rem;line-height:1.6;color:#5a5049}",
  ".rlg-panel{padding:56px;border-radius:32px;background:#fbf6ec;border:1px solid #efe3cf}",
  ".rlg-btn{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:12px 24px;border-radius:999px;background:#f2c14e;color:#0b1530!important;font:900 1rem/1.2 Nunito,system-ui,sans-serif;text-decoration:none!important;box-shadow:0 14px 28px -16px rgba(242,193,78,.95);transition:transform .2s,background .2s}",
  ".rlg-btn:hover{background:#ffd76a;transform:translateY(-2px)}.rlg-btn svg{width:18px;height:18px}",
  ".rlg-btn--navy{background:#0b1530;color:#fff!important;box-shadow:0 14px 28px -16px rgba(11,21,48,.8)}.rlg-btn--navy:hover{background:#1d3470}",
  // on this page
  ".rlg-toc{box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;max-width:1120px;margin:36px auto 0;padding:0 20px;font-family:Nunito,system-ui,sans-serif}",
  ".rlg-toc span{margin-right:6px;font:800 .78rem/1.3 Nunito,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#5a5049}",
  ".rlg-toc a{box-sizing:border-box;display:inline-flex;align-items:center;height:40px;margin:0;padding:0 16px!important;border-radius:999px;background:#fbf6ec;border:1px solid #efe3cf;color:#0b1530;font:800 .92rem/1.2 Nunito,system-ui,sans-serif;text-decoration:none;white-space:nowrap;transition:background .15s,color .15s,border-color .15s}",
  ".rlg-toc a:hover{background:#0b1530;border-color:#0b1530;color:#f2c14e}.rlg-toc a:focus-visible{outline:3px solid #b8443a;outline-offset:2px}",
  "section.rlg-x--top:first-of-type,.rlg-toc+section.rlg-x--top{margin-top:72px}",
  "section#rlg-about,section#rlg-glance{scroll-margin-top:96px}",
  // a soft rise as blocks scroll into view, only where the browser can tie it to scrolling, never for reduced motion
  "@media(prefers-reduced-motion:no-preference){@supports(animation-timeline:view()){.rlg-hd,.rlg-panel,.rlg-eve,.rlg-tiles li,.rlg-ps__c,.rlg-steps>li,#rlg-hubs #rlg-ctas a{animation:rlgrise linear both;animation-timeline:view();animation-range:entry 0% entry 35%}}}",
  "@keyframes rlgrise{from{opacity:.001;translate:0 26px}to{opacity:1;translate:0 0}}",
  // a filled Mediavine slot between sections gets the same breathing room as a section
  "aside.rtt-ad.rtt-ad--mv.rlg-mv:has(*){margin-top:56px}@media(max-width:760px){aside.rtt-ad.rtt-ad--mv.rlg-mv:has(*){margin-top:40px}}",
  // Matt's letter
  ".rlg-letter{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:24px 64px;align-items:start}",
  ".rlg-letter__hd{position:sticky;top:110px}",
  ".rlg-letter__bd p{font-size:1.08rem;line-height:1.75;color:#3a322d}",
  ".rlg-letter__bd p.rlg-drop{font-family:Fraunces,Georgia,serif;font-size:clamp(1.25rem,2vw,1.5rem);line-height:1.45;color:#2b2622}",
  ".rlg-letter__bd p:last-child{margin-bottom:0}",
  ".rlg-sign{display:flex;align-items:center;gap:14px;margin:26px 0 0;padding:18px 0 0;border-top:1px solid #efe3cf}",
  ".rlg-sign i{flex:none;display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#0b1530;color:#f2c14e;font:italic 600 1.4rem/1 Fraunces,Georgia,serif;box-shadow:0 0 0 4px #fbf0dc}",
  ".rlg-sign__p{flex:none;display:block;width:88px;height:88px;border-radius:50%;object-fit:cover;background:#0b1530;box-shadow:0 0 0 3px #fff,0 0 0 5px #f2c14e}",
  ".rlg-x .rlg-pull{margin:30px 0 0;padding:4px 0 4px 20px;border-left:3px solid #f2c14e;font:italic 500 clamp(1.3rem,2.2vw,1.7rem)/1.3 Fraunces,Georgia,serif;color:#b8443a}",
  ".rlg-sign b{display:block;font:600 1.2rem/1.2 Fraunces,Georgia,serif;color:#2b2622}",
  ".rlg-sign small{display:block;margin-top:2px;font-size:.92rem;line-height:1.4;color:#5a5049}",
  // the family photos, as prints
  ".rlg-story{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px;margin:56px 0 0;padding:6px 0 10px}",
  ".rlg-story__f{margin:0;padding:10px 10px 16px;border-radius:6px;background:#fff;border:1px solid #efe6d8;box-shadow:0 22px 40px -26px rgba(43,38,34,.55),0 2px 6px rgba(43,38,34,.06);transition:transform .25s ease,box-shadow .25s ease}",
  ".rlg-story__f:nth-child(odd){transform:rotate(-1.3deg)}.rlg-story__f:nth-child(even){transform:rotate(1.1deg) translateY(10px)}",
  ".rlg-story__f:hover{transform:rotate(0) translateY(-4px);box-shadow:0 30px 50px -26px rgba(43,38,34,.6),0 2px 6px rgba(43,38,34,.06)}",
  ".rlg-story__f img{display:block;width:100%;height:auto;aspect-ratio:3/4;object-fit:cover;border-radius:3px;background:#efe7dc}",
  ".rlg-story__f figcaption{margin:12px 4px 0;font-size:.9rem;line-height:1.5;color:#4a423c}",
  // the personal note and the feedback line
  ".rlg-swipe{display:none}",
  ".rlg-ps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin:48px 0 0}",
  ".rlg-ps__c{display:flex;gap:16px;align-items:flex-start;padding:22px 24px;border-radius:20px;background:#fbf6ec;border:1px solid #efe3cf}",
  ".rlg-ps__c p{margin:0;font-size:1rem;line-height:1.6}",
  ".rlg-tile{flex:none;display:grid;place-items:center;width:48px;height:48px;border-radius:14px;background:#0b1530;color:#f2c14e}",
  ".rlg-adwrap{max-width:860px;margin:72px auto 0;padding:0 20px;box-sizing:border-box}.rlg-adwrap aside.rtt-ad--lf{margin:0 auto}",
  // trust
  ".rlg-checks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:34px 40px}",
  ".rlg-checks li{display:flex;gap:14px;align-items:flex-start}",
  ".rlg-checks p,.rlg-tiles p,.rlg-nums p{margin:0;font-size:.98rem;line-height:1.6;color:#4a423c}",
  ".rlg-ck{flex:none;display:grid;place-items:center;width:30px;height:30px;margin-top:1px;border-radius:50%;background:#f2c14e;color:#0b1530}.rlg-ck svg{width:17px;height:17px;stroke-width:2.6}",
  // how it works
  ".rlg-how{display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:64px;align-items:start}",
  ".rlg-yt{margin:0}.rlg-yt iframe{display:block;width:100%;height:auto;aspect-ratio:9/16;border:0;border-radius:22px;background:#0b1530}",
  ".rlg-yt figcaption{margin:12px 0 0;font-size:.92rem;line-height:1.5;color:#5a5049;text-align:center}",
  ".rlg-phone{position:sticky;top:110px;padding:10px;border-radius:32px;background:#0b1530;box-shadow:0 34px 60px -34px rgba(11,21,48,.85),0 0 0 1px rgba(242,193,78,.35)}",
  ".rlg-phone figcaption{margin:10px 0 4px;color:rgba(255,255,255,.82)}",
  ".rlg-steps{counter-reset:rs}",
  ".rlg-x .rlg-steps>li{position:relative;padding:0 0 34px 72px;counter-increment:rs;font-size:1.02rem;line-height:1.7;color:#4a423c}",
  ".rlg-steps>li:last-child{padding-bottom:0}",
  ".rlg-steps>li:before{content:counter(rs);position:absolute;left:0;top:0;z-index:1;display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:#0b1530;color:#f2c14e;font:600 1.25rem/1 Fraunces,Georgia,serif;box-shadow:0 0 0 6px #fff}",
  ".rlg-steps>li:after{content:'';position:absolute;left:23px;top:48px;bottom:0;width:2px;background:repeating-linear-gradient(#e9d9bb 0 6px,transparent 6px 12px)}",
  ".rlg-steps>li:last-child:after{display:none}",
  ".rlg-steps strong{display:block;margin:0 0 4px;padding-top:9px;font:600 1.25rem/1.3 Fraunces,Georgia,serif;color:#2b2622}",
  // Christmas Eve
  ".rlg-eve{position:relative;overflow:hidden;padding:64px 56px;border-radius:32px;color:#fff;background:" + [[8, 14], [19, 62], [31, 9], [44, 78], [57, 22], [68, 88], [76, 12], [88, 40], [94, 72], [50, 50], [14, 88], [83, 6]].map(([x, y], i) => `radial-gradient(${i % 3 ? 1.5 : 2}px ${i % 3 ? 1.5 : 2}px at ${x}% ${y}%,rgba(255,255,255,${i % 2 ? ".55" : ".8"}) 50%,transparent 52%)`).join(",") + ",radial-gradient(90% 120% at 100% 0%,rgba(242,193,78,.16) 0%,transparent 55%),radial-gradient(120% 140% at 0% 0%,#1d3470 0%,#0b1530 60%);box-shadow:0 40px 70px -40px rgba(11,21,48,.9)}",
  ".rlg-eve__g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,290px);gap:56px;align-items:center}",
  ".rlg-eve .rlg-ey{color:#f2c14e}.rlg-x .rlg-eve h2{color:#fff;font-size:clamp(1.9rem,3.8vw,2.9rem)}.rlg-x .rlg-eve h3{margin-top:26px;color:#fff}",
  ".rlg-x .rlg-eve p,.rlg-x .rlg-eve li{color:rgba(255,255,255,.88)}.rlg-eve p.rlg-eve__l{font-size:1.15rem;line-height:1.6}",
  ".rlg-x .rlg-eve a:not(.rlg-btn){color:#f2c14e}",
  ".rlg-x .rlg-eve ul{margin:0 0 26px}.rlg-x .rlg-eve ul li{position:relative;margin:0 0 10px;padding-left:28px}",
  ".rlg-eve ul li:before{content:'';position:absolute;left:4px;top:.62em;width:9px;height:9px;border-radius:2px;background:#f2c14e;transform:rotate(45deg)}",
  ".rlg-eve .rlg-yt iframe{box-shadow:0 0 0 2px rgba(242,193,78,.7),0 0 50px rgba(242,193,78,.28)}.rlg-eve .rlg-yt figcaption{color:rgba(255,255,255,.82)}",
  // take it with you
  ".rlg-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}",
  ".rlg-tiles li{display:flex;gap:18px;align-items:flex-start;padding:28px;border-radius:24px;background:#fff;border:1px solid #efe3cf;box-shadow:0 20px 40px -34px rgba(43,38,34,.55);transition:transform .2s,box-shadow .2s,border-color .2s}",
  ".rlg-tiles li:hover{transform:translateY(-3px);border-color:#f2c14e;box-shadow:0 26px 44px -30px rgba(43,38,34,.55)}",
  // at home
  ".rlg-nums{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:36px 40px;counter-reset:rn}",
  ".rlg-nums li{grid-column:span 2;padding-top:18px;border-top:2px solid #0b1530;counter-increment:rn}.rlg-nums li:nth-child(n+4){grid-column:span 3}",
  ".rlg-nums li:before{content:'0' counter(rn);display:block;margin:0 0 8px;font:italic 600 2rem/1 Fraunces,Georgia,serif;color:#b8443a}",
  ".rlg-more{margin:40px 0 0;text-align:center}",
  // at a glance (the page's own section, restyled as a fact sheet)
  "section#rlg-glance{box-sizing:border-box;max-width:1120px;margin:96px auto 0;padding:0 20px}",
  "#rlg-glance dl>div:last-child{grid-column:1/-1}#rlg-glance h2{color:#2b2622;margin:0 0 18px;font-size:clamp(1.4rem,2.4vw,1.75rem);line-height:1.2}",
  "#rlg-glance dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 56px;margin:0;border-top:2px solid #0b1530}",
  "#rlg-glance dl>div{display:grid;grid-template-columns:150px minmax(0,1fr);gap:18px;align-items:baseline;margin:0;padding:15px 0!important;border:0!important;border-bottom:1px solid #efe3cf!important;border-radius:0!important;background:none!important;box-shadow:none!important}",
  "#rlg-glance dt{margin:0;font-size:.78rem;color:#5a5049}#rlg-glance dd{font-size:1rem;line-height:1.55}",
  // the guides
  "#rlg-hubs #rlg-ctas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;max-width:none;margin:0;padding:0}",
  "#rlg-hubs #rlg-ctas a{position:relative;display:flex;flex-direction:column;padding:22px 24px;border-radius:20px;background:#fbf6ec;border:1px solid #efe3cf;color:#4a423c;font-weight:500;font-size:.98rem;line-height:1.55;text-decoration:none;transition:transform .2s,border-color .2s,box-shadow .2s}",
  "#rlg-hubs #rlg-ctas a b{display:block;margin:0 0 4px;font:600 1.2rem/1.3 Fraunces,Georgia,serif;color:#b8443a}",
  "#rlg-hubs #rlg-ctas a:hover{transform:translateY(-3px);border-color:#b8443a;box-shadow:0 20px 36px -28px rgba(43,38,34,.6)}",
  "#rlg-hubs #rlg-ctas a.rlg-feat{display:flex;flex-direction:column;min-height:230px;padding:30px 28px;border:0;border-radius:26px;background:radial-gradient(120% 140% at 0% 0%,#1d3470 0%,#0b1530 62%);color:rgba(255,255,255,.86);box-shadow:0 30px 50px -34px rgba(11,21,48,.9)}",
  "#rlg-hubs #rlg-ctas a.rlg-feat small{display:block;margin:0 0 10px;font:800 .78rem/1.3 Nunito,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#f2c14e}",
  "#rlg-hubs #rlg-ctas a.rlg-feat b{margin:0 0 8px;font-size:1.6rem;line-height:1.15;color:#fff}",
  "#rlg-hubs #rlg-ctas a.rlg-feat span{display:inline-flex;align-items:center;gap:8px;margin-top:auto;padding-top:18px;font-weight:900;color:#f2c14e}",
  "#rlg-hubs #rlg-ctas a.rlg-feat span svg{width:18px;height:18px;transition:transform .2s}#rlg-hubs #rlg-ctas a.rlg-feat:hover span svg{transform:translateX(4px)}",
  "#rlg-hubs #rlg-ctas a.rlg-feat:hover{box-shadow:0 34px 54px -30px rgba(11,21,48,.95),0 0 0 2px #f2c14e}",
  "#rlg-hubs #rlg-ctas a span{display:inline-flex;align-items:center;gap:8px;margin-top:auto;padding-top:14px;font-weight:800;color:#b8443a}#rlg-hubs #rlg-ctas a span svg{width:17px;height:17px;transition:transform .2s}#rlg-hubs #rlg-ctas a:hover span svg{transform:translateX(4px)}",
  // Squarespace kept empty grid rows and 133px of padding under the last block (Matt: "fix this gap")
  ".fluid-engine:has(#rlg-hubs){display:block!important}.page-section:has(#rlg-hubs) .content-wrapper{padding-bottom:40px!important}",
  // tablets
  "@media(max-width:980px){.rlg-letter{grid-template-columns:1fr}.rlg-checks{grid-template-columns:repeat(2,minmax(0,1fr))}.rlg-letter__hd{position:static}.rlg-panel{padding:40px 32px}.rlg-eve{padding:48px 36px}.rlg-how{grid-template-columns:minmax(0,260px) minmax(0,1fr);gap:36px}.rlg-eve__g{grid-template-columns:minmax(0,1fr) minmax(0,240px);gap:32px}.rlg-nums li,.rlg-nums li:nth-child(n+4){grid-column:span 3}.rlg-nums li:last-child{grid-column:span 6}#rlg-glance dl{grid-template-columns:1fr}}",
  // phones
  "@media(max-width:760px){.rlg-toc{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;margin-top:24px;padding:4px 16px 8px;scrollbar-width:none}.rlg-toc::-webkit-scrollbar{display:none}.rlg-toc span{display:none}.rlg-toc+section.rlg-x--top{margin-top:48px}.rlg-x .rlg-pull{margin-top:24px}section.rlg-x--top,section#rlg-now.rlg-x--top,section#rlg-glance{margin-top:64px;padding:0 16px}.rlg-hd{margin-bottom:26px}",
  ".rlg-story{display:flex;gap:14px;margin:36px -16px 0;padding:10px 16px 22px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none}.rlg-story::-webkit-scrollbar{display:none}",
  ".rlg-story__f,.rlg-story__f:nth-child(odd),.rlg-story__f:nth-child(even){flex:0 0 74%;transform:none;scroll-snap-align:center}",
  ".rlg-swipe{display:flex;align-items:center;justify-content:center;gap:8px;margin:0 0 4px;font:800 .9rem/1.3 Nunito,system-ui,sans-serif;color:#5a5049}.rlg-swipe svg{width:18px;height:18px;color:#b8443a;animation:rlgswipe 1.6s ease-in-out infinite}@keyframes rlgswipe{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}",
  ".rlg-ps,.rlg-checks,.rlg-tiles,.rlg-how,.rlg-eve__g{grid-template-columns:1fr}.rlg-ps{margin-top:22px;gap:12px}.rlg-ps__c{padding:18px}",
  ".rlg-panel{padding:30px 20px;border-radius:24px}.rlg-eve{padding:38px 22px;border-radius:24px}.rlg-checks{gap:22px}",
  ".rlg-how{gap:30px}.rlg-phone{position:static;max-width:300px;margin:0 auto}.rlg-eve .rlg-yt{max-width:270px;margin:0 auto}",
  ".rlg-x .rlg-steps>li{padding-left:60px;padding-bottom:28px}.rlg-steps>li:before{width:42px;height:42px;font-size:1.1rem}.rlg-steps>li:after{left:20px;top:42px}.rlg-steps strong{padding-top:7px;font-size:1.15rem}",
  ".rlg-tiles li{padding:22px 20px;gap:14px}.rlg-nums{grid-template-columns:1fr;gap:26px}.rlg-nums li,.rlg-nums li:nth-child(n+4),.rlg-nums li:last-child{grid-column:auto}",
  "#rlg-glance dl>div{grid-template-columns:1fr;gap:2px}",
  "#rlg-hubs #rlg-ctas{grid-template-columns:1fr;gap:12px}#rlg-hubs #rlg-ctas a.rlg-feat{min-height:0;padding:26px 22px}.rlg-btn{width:100%;justify-content:center}}",
  "@media(prefers-reduced-motion:reduce){.rlg-swipe svg{animation:none}.rlg-story__f,.rlg-story__f:nth-child(odd),.rlg-story__f:nth-child(even){transform:none;transition:none}.rlg-btn,.rlg-tiles li,#rlg-hubs #rlg-ctas a,#rlg-hubs #rlg-ctas a.rlg-feat span svg{transition:none;transform:none}}",
].join("") + "</style>";
const HD = (ey, id, h2, lead, cls) => `<div class="rlg-hd${cls ? " " + cls : ""}"><span class="rlg-ey">${ey}</span><h2 id="${id}">${h2}</h2>${lead ? `<p class="rlg-lead">${lead}</p>` : ""}</div>`;
/* Dec 12 2026, Matt: "for the M icon for the dad who built it, replace with this in a circle icon ... make sure me and
   Clara are in it, to make it more authentic". His photo, cropped square around the two of them, 192px WebP with all
   metadata stripped, inlined (10 KB) so it needs no upload. */
const LIVE_MATT_IMG = `<img class="rlg-sign__p" src="data:image/webp;base64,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" width="88" height="88" decoding="async" alt="Matt in a Santa hat with Clara on his shoulders in front of Christmas lights">`;
export const LIVE_STORY_HTML = `<section id="rlg-story" class="rlg-x rlg-x--top" aria-labelledby="rlg-story-h">`
  + `<div class="rlg-letter"><div class="rlg-letter__hd">`
  + `<span class="rlg-ey">From the dad who built it</span>`
  + `<h2 id="rlg-story-h">The story behind Christmas Live</h2>`
  + `<div class="rlg-sign">${LIVE_MATT_IMG}<span><b>Matt Cecil</b><small>CTO of Rally Takes the Train and creator of Christmas Live</small></span></div>`
  + `<p class="rlg-pull" aria-hidden="true">Built by a family, for families.</p>`
  + `</div><div class="rlg-letter__bd">`
  + `<p class="rlg-drop">Hi, Matt here, CTO of Rally Takes the Train and creator of Christmas Live. A few months ago I had a crazy idea: a more educational version of Santa's trip around the world on Christmas Eve.</p>`
  + `<p>It grew into Christmas Live, one live feed of Christmas events from around the world: events that are coming up, events happening right now and events that already happened this year.</p>`
  + `<p>That means you can see exactly what an event looks like before you go, and if you can't travel to one, you can still experience it from home. On Christmas Eve and Christmas Day, my hope is that families everywhere will travel the world together and relive the best moments of the season, with the grand finale on <a href="/christmas-eve-tracker">Rally's Christmas Eve Express</a>.</p>`
  + `<p>I built Christmas Live with my kids sitting next to me. It has strong parental controls, and before it went live we put it in front of Holden and Clara for hours to make sure it was easy to use and something we would approve of as parents. I also review the videos before they go live on the globe.</p>`
  + `<p>Christmas starts on November 1 in our house, so we are well over a month in, with two Christmas trees up. Christmas Live is built by a family, for families. Here are a few pictures from our own Christmas this year.</p>`
  + `</div></div>`
  + `<div class="rlg-story" role="group" aria-label="Pictures from our own Christmas this year" tabindex="0">`
  + LIVE_IMG("holden-christmas-train-lake-san-marcos", 1200, 1600, "Holden smiling from the window of a red Christmas train decorated with green garland at Lakehouse Winter Wonderland at Lake San Marcos",
    `Our son Holden at <a href="/christmas-events/lakehouse-winter-wonderland-at-lake-san-marcos-ca">Lakehouse Winter Wonderland at Lake San Marcos</a> 2026, on the <a href="/christmas-train-rides">Christmas train</a> he loves riding every year.`)
  + LIVE_IMG("family-lightscape-encinitas", 1200, 1600, "The Cecil family in matching red and green Christmas sweaters inside a tunnel of white lights at Lightscape Encinitas",
    `Holden, Clara, Kelsey, author of <a href="https://www.amazon.com/dp/B0BLJG8VKL" target="_blank" rel="noopener">Rally Takes the Train</a>, and Matt, CTO of Rally Takes the Train, who built Christmas Live, at <a href="/christmas-events/lightscape-encinitas-ca">Lightscape Encinitas</a> 2026.`)
  + LIVE_IMG("qa-with-our-kids", 1200, 1255, "Clara tapping through Christmas Live on a laptop at the coffee table while Holden watches",
    `Doing quality assurance with our own kids. We put Christmas Live in front of Holden and Clara for hours to make sure it was easy to use and that we, as parents, would approve.`)
  + LIVE_IMG("matt-content-moderation", 1200, 1596, "Matt on the couch with two laptops next to the Christmas tree, reviewing videos for the globe",
    `Matt, CTO of Rally Takes the Train, doing content moderation before videos go live on the globe.`)
  + `</div>`
  + `<p class="rlg-swipe">Swipe to see all four photos ${ICON.arrow}</p>`
  + `<div class="rlg-ps">`
  + `<div class="rlg-ps__c"><span class="rlg-tile">${ICON.music}</span><p><b>Personal note:</b> my favorite song I listened to while building Christmas Live was We Are the World, the one Michael Jackson wrote with Lionel Richie. Listen to it now on <a href="https://www.amazon.com/music/prime?tag=rallytakesthe-20" target="_blank" rel="sponsored noopener">Amazon Music Prime</a> (shameless Amazon Associate plug: we get $3 if you sign up, yay).</p></div>`
  + `<div class="rlg-ps__c"><span class="rlg-tile">${ICON.mail}</span><p class="rlg-story__fb">If you have any feedback, please email me at <a href="mailto:hello@rallytakesthetrain.com">hello@rallytakesthetrain.com</a>. I'd love to hear your feedback, good or bad.</p></div>`
  + `</div></section>`;
/* Two YouTube Shorts (Matt: "use these videos on the page to embed"), privacy-enhanced (youtube-nocookie) and lazy. */
const LIVE_YT = (id, title, cap, cls) => `<figure class="rlg-yt${cls ? " " + cls : ""}"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&amp;playsinline=1" title="${title}" width="315" height="560" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><figcaption>${cap}</figcaption></figure>`;
const CHECK = (t, d) => `<li><span class="rlg-ck">${ICON.check}</span><div><h3>${t}</h3><p>${d}</p></div></li>`;
const TILE = (ic, t, d) => `<li><span class="rlg-tile">${ICON[ic]}</span><div><h3>${t}</h3><p>${d}</p></div></li>`;
const NUM = (t, d) => `<li><h3>${t}</h3><p>${d}</p></li>`;
/* Matt's voice (Dec 12 2026: "make it more authentic and written by me who built it"): first person, only what he has
   told us is true. */
export const LIVE_TRUST_HTML = `<section id="rlg-trust" class="rlg-x rlg-x--top" aria-labelledby="rlg-trust-h"><div class="rlg-panel">`
  + HD("Why I let my own kids use it", "rlg-trust-h", "Made by parents, safe for kids", "I built Christmas Live for Holden and Clara first, so every rule on it is one I wanted as a dad.")
  + `<ul class="rlg-checks" role="list">`
  + CHECK("I review the videos", "A video only reaches the globe when its caption is about Christmas. News and media accounts, store sales and promotions, and anything grown up stay off, and I review the videos myself before they go live.")
  + CHECK("One tap takes it down", "If anything ever slips through, Report this video in the player takes it down right away.")
  + CHECK("Real events, credited", "Every video comes from the public Instagram account of the event that filmed it and is credited to them. It plays right here, so kids never have to leave for Instagram.")
  + CHECK("Not a webcam, and I won't pretend it is", "You are watching recent videos, refreshed every few minutes all season. The one live broadcast is <a href=\"/christmas-eve-tracker\">Rally's Christmas Eve Express</a> on December 24.")
  + CHECK("Free, with no sign-up", "No account, no app store and nothing to download. Your passport of visited cities saves in your own browser.")
  + CHECK("Tested by Holden and Clara", "They spent hours on it before launch, and it only went live once it was easy for them and something we were happy with as parents.")
  + `</ul></div></section>`;
export const LIVE_HOW_HTML = `<section id="rlg-how" class="rlg-x rlg-x--top" aria-labelledby="rlg-how-h">`
  + HD("How it works", "rlg-how-h", "How the globe works", "Here is the short version. Watch the tour, then give it a spin on the globe above.")
  + `<div class="rlg-how">`
  + LIVE_YT("IoDVHeMEajg", "What is Christmas Live? A short tour of the live Christmas globe", "What is Christmas Live?", "rlg-phone")
  + `<ol class="rlg-steps" role="list">`
  + `<li><strong>Click a city and travel there.</strong> Tap any glowing light, search for a city by name or press Hop on Rally's train and let Rally the corgi carry you from city to city. At each stop he shares a Christmas fact about that city, and every city you visit adds a stamp to your Christmas passport.</li>`
  + `<li><strong>Watch Christmas as it happens.</strong> When an event posts a Christmas video on its public Instagram account, it shows up on the globe and on that city's page within minutes. The newest cities pulse as their videos arrive, and the shaded half of the globe follows the real night side of the Earth right now.</li>`
  + `<li><strong>Preview an event before you go.</strong> This was the part I wanted most as a parent. Events that have not happened yet share video from past years, so you can see the lights, the crowd and the setting before you load everyone into the car.</li>`
  + `<li><strong>Find one near you.</strong> Every video links to that city's guide, with dates, times, prices and the host's own page, and Search events under each video looks up Christmas trains, events and cities close to home.</li>`
  + `<li><strong>Come back tomorrow.</strong> New videos arrive every few minutes from late November through the first week of January, and each one stays for three days before making room for new ones.</li>`
  + `</ol></div></section>`;
/* The Christmas Eve finale (Matt: "we are doing a grand finale on Christmas Eve on Rally's Christmas Express ... it is more
   than just a video, it is an educational resource"; "dont use the superlative"). Navy, like the globe. */
export const LIVE_FINALE_HTML = `<section id="rlg-eve" class="rlg-x rlg-x--top" aria-labelledby="rlg-finale-h"><div class="rlg-eve"><div class="rlg-eve__g"><div>`
  + `<span class="rlg-ey">December 24</span>`
  + `<h2 id="rlg-finale-h">The grand finale: Rally's Christmas Eve Express</h2>`
  + `<p class="rlg-eve__l">This is the first year of Christmas Live, and everything I built leads to Christmas Eve. On December 24, Rally rides his Christmas train around the whole world delivering presents, and you can follow along live on the <a href="/christmas-eve-tracker">Christmas Eve tracker</a> and on YouTube.</p>`
  + `<h3>More than videos: a Christmas lesson about the world</h3>`
  + `<p>I wanted kids to come away knowing a little more about the world. Along the way they can:</p>`
  + `<ul role="list">`
  + `<li>learn to say Merry Christmas in more than 100 languages with our <a href="/merry-christmas-in-different-languages">Merry Christmas in 100+ languages guide</a>, and hear how it sounds;</li>`
  + `<li>fill a passport stamp book with every city they visit, climbing from Passenger toward Christmas Legend;</li>`
  + `<li>learn a Christmas fact about every city Rally travels to, on the globe now and on the tracker on December 24.</li>`
  + `</ul>`
  + `<a class="rlg-btn" href="/christmas-eve-tracker">See the Christmas Eve tracker ${ICON.arrow}</a>`
  + `</div>`
  + LIVE_YT("8sVoLDLMmd8", "Preview of Rally's Christmas Eve Express", "A preview of Rally's Christmas Eve Express.")
  + `</div></div></section>`;
/* True to what is built: /rtl-manifest.webmanifest (standalone, icons) makes Install and Add to Home Screen work; the bell
   and Remind me every day send one notification a day at 6 pm local through Dec 25 (iPhone only from the Home Screen
   app) or save a daily 6 pm calendar reminder. */
export const LIVE_APP_HTML = `<section id="rlg-app" class="rlg-x rlg-x--top" aria-labelledby="rlg-app-h">`
  + HD("Take it with you", "rlg-app-h", "Take Christmas Live with you", "I wanted it to feel like an app without sending anyone to an app store, so I built it as a web app. Save it once and it opens in its own window with Rally's icon.")
  + `<ul class="rlg-tiles" role="list">`
  + TILE("computer", "On your computer", "In Chrome or Edge, click the install icon at the right end of the address bar, or choose Install from the browser menu. On a Mac in Safari, choose File, then Add to Dock. It then opens from your dock, taskbar or Start menu like any other app.")
  + TILE("phone", "On your phone's home screen", "On iPhone and iPad, open this page in Safari, tap Share, then Add to Home Screen. On Android, open it in Chrome, tap the menu, then Add to Home screen or Install app. It opens full screen, just like an app.")
  + TILE("bell", "A notification every day", "Press Get notifications at the top of the page, or Remind me every day under the globe, and allow it when your browser asks. You get one a day at 6:00 pm through December 25 when new videos arrive, and you can turn them off any time. On iPhone and iPad they work from the Home Screen app, so add it there first and press the bell.")
  + TILE("calendar", "Or a calendar invite", "Rather have it in your calendar? Press Remind me every day, or the bell, and choose a calendar reminder. Google Calendar opens ready to save, and Apple Calendar and Outlook get a file to open. It reminds you at 6:00 pm every day until Christmas Day.")
  + `</ul></section>`;
// under the globe, in order: the letter, why it is safe, how it works, Christmas Eve, take it with you
/* Dec 12 2026, Matt: "can you do better?" A row of jump links right under the globe, because the page is long. */
export const LIVE_TOC_HTML = `<nav class="rlg-toc" aria-label="On this page"><span>On this page</span>`
  + [["rlg-story", "Our story"], ["rlg-trust", "Safe for kids"], ["rlg-how", "How it works"], ["rlg-eve", "Christmas Eve"], ["rlg-app", "Get the app"], ["rlg-now", "Tips"], ["rlg-about", "Questions"], ["rlg-hubs", "Guides"]].map(([id, t]) => `<a href="#${id}">${t}</a>`).join("")
  + `</nav>`;
/* Mediavine slots between the sections (Dec 18 2026, Matt, Mediavine launch day: "can you optimize media vine placements
   on this page"). A scan of the live page on a computer found three in-content ads on a page 14,000px tall: under the
   gift card, under the globe and after At a glance, with 7,600px of sections between the last two and nothing from the
   questions to the end. Three of the site's Mediavine slots (the kind Mediavine's launch team reviewed) go between
   sections, never inside one: after Made by parents, after Christmas Eve and after the questions. With them no stretch
   of the page is longer than about 3,400px without an ad, and none is closer than about 1,800px to the next. Tried on
   the live page: Mediavine filled all three within two seconds of each coming near the screen. An empty slot takes no
   room, pass holders and the kids view get none (src/mediavine.js), and nothing sits beside Matt's story or the family
   photos, which already have the Audible and Prime cards under them. */
export const LIVE_MV = (n) => `<aside class="rtt-ad rtt-ad--mv mv-ad-slot rlg-mv" id="rlg-mv${n}" aria-label="Advertisement"></aside>`;
export const LIVE_TOP_HTML = LIVE_X_CSS + LIVE_TOC_HTML + LIVE_STORY_HTML + LIVE_TRUST_HTML + LIVE_MV(1) + LIVE_HOW_HTML + LIVE_FINALE_HTML + LIVE_MV(2) + LIVE_APP_HTML;
// in place of the old city list (#rlg-now): how the family uses it
export const LIVE_BELOW_HTML = `<section id="rlg-now" class="rlg-tips rlg-x rlg-x--top" aria-labelledby="rlg-tips-h"><div class="rlg-panel">`
  + HD("From our house", "rlg-tips-h", "How we use Christmas Live at home", "We made this for nights at home with our own kids. Here is what works for us.")
  + `<ol class="rlg-nums" role="list">`
  + NUM("Watch when it is evening somewhere", "Tree lightings, markets and parades happen after dark, so new videos come from wherever evening has just fallen. From the United States, Europe's Christmas markets are in full swing during your morning, and American cities fill in from late afternoon on the East Coast through the evening on the West Coast. Holden loves to watch Christmas Live (and I love it too sometimes) while we are busy having adult conversations. If you need entertainment for your kids during Christmas, this is it.")
  + NUM("A trip around the world before bed", "A handful of stops on Rally's train makes a good bedtime trip. Every city adds a stamp to the Christmas passport, kids move up from Passenger toward Christmas Legend, and the passport is still there the next night.")
  + NUM("Turn it into a geography lesson", "Spin to a country, find it together on a paper map, learn how to say Merry Christmas there, then watch what Christmas looks like in that city. Teachers can pair it with our <a href=\"/for-educators\">free train lesson plans</a>.")
  + NUM("Let the kids pick the outings", "Watch a few previews together, let the kids choose what they want to see in person, then press Search events under the video to find it. If what they love is far away, look for one close to home with the guides at the bottom of this page.")
  + NUM("Come back every day", "The globe looks different every time you open it. Press Remind me every day or bookmark the page, and on December 24 watch Rally deliver presents around the world.")
  + `</ol>`
  + `<p class="rlg-more"><a class="rlg-btn rlg-btn--navy" href="#rlg-top">Back to the globe ${ICON.up}</a></p>`
  + `</div></section>`;
/* The one block of internal links, at the end: hubs only, no city or country lists (Matt: "focus on linking to hubs").
   Christmas events and the two Christmas train hubs lead, as he asked. */
const FEAT = (href, tag, t, d) => `<a class="rlg-feat" href="${href}"><small>${tag}</small><b>${t}</b>${d}<span>Explore ${ICON.arrow}</span></a>`;
// Dec 12 2026, Matt (screenshot): "these boxes dont really match". All six are one card now: title, one line, a link line.
const HUB = (href, t, d, go) => `<a href="${href}"><b>${t}</b>${d}<span>${go} ${ICON.arrow}</span></a>`;
export const LIVE_HUBS_HTML = `<section id="rlg-hubs" class="rlg-x rlg-x--top" aria-labelledby="rlg-hubs-h">`
  + HD("Keep exploring", "rlg-hubs-h", "Plan your own Christmas outings", "Found something your kids loved on the globe? These are the guides we use to plan our own family's Christmas outings.", "rlg-hd--c")
  + `<nav id="rlg-ctas" aria-label="Christmas guides from Rally">`
  + FEAT("/christmas-events-for-kids", "Near you", "Christmas events near you", "Tree lightings, light shows, parades and Santa visits, checked against the hosts.")
  + FEAT("/christmas-train-rides", "All aboard", "Christmas train rides", "Santa trains and holiday train rides across the United States, with dates and prices.")
  + FEAT("/christmas-trains-europe", "Across the Atlantic", "Christmas trains in Europe", "Santa trains and Christmas market rides in France, Germany, Austria, Switzerland and Italy.")
  + HUB("/christmas-eve-tracker", "Rally's Christmas Eve Express", "Watch Rally deliver presents around the world, live on December 24.", "Open the tracker")
  + HUB("/merry-christmas-in-different-languages", "Say Merry Christmas", "Learn to say it in 100+ languages, then find it on the globe.", "See the languages")
  + HUB("/corgi-childrens-book", "The book behind it all", "Rally Takes the Train, the corgi picture book by Kelsey Cecil that inspired Christmas Live.", "Meet Rally")
  + HUB("/best-christmas-gifts-for-kids", "Best Christmas gifts", "120 picks for ages 1 to 10: trains, books, STEM, art and stocking stuffers.", "See the gift guide")
  + HUB("/gift-guides/best-christmas-decorations", "Best Christmas decorations", "100+ top-rated picks for every room: trees, lights, wreaths, villages and trains.", "See the decorations guide")
  + HUB("/list-your-christmas-event", "Running an event?", "List your Christmas event free and get your videos on the live globe.", "List your event")
  + `</nav></section>`;
const LIVE_DROP_FAQ = ["Are these live Christmas webcams?", "How can we watch Christmas around the world for free?"];
const LIVE_FAQ_FIX = [["Tap a star on the globe or pick a city from the list, then", "Tap a star on the globe or search for a city by name, then"],
  ["to help families find holiday magic close to home", "to help families find Christmas fun close to home"]];   // "magic" is not in the site voice
// cut one <tag id="id" ...>...</tag> (no nesting of the same tag inside); returns [page without it, the block]
// the two new questions, the same words on the page and in the FAQPage schema
const LIVE_ADD_FAQ = [
  // Dec 12 2026, Matt. "650 train museums", not "verified": Museum Verified is the badge for a smaller set; the museums page
  // itself says 650 train museums. The trips page covers all 42 Amtrak routes. Third item: the page's version, with links.
  ["Can my kids watch Christmas Live over winter break?", "Yes, and it is a great thing for kids to watch while they are out of school. They can also explore 650 train museums across the country on our website. And if you have ever thought about a once in a lifetime trip with the kids this winter break, we have mapped all 42 Amtrak routes, with what to do at every stop.",
    `Yes, and it is a great thing for kids to watch while they are out of school. They can also explore <a href="/train-museums">650 train museums</a> across the country on our website. And if you have ever thought about a once in a lifetime trip with the kids this winter break, we have mapped <a href="/train-trips-with-kids">all 42 Amtrak routes, with what to do at every stop</a>.`],
  ["Can I download Christmas Live as an app?", "Yes, for free. On a computer, open this page in Chrome or Edge and click the install icon in the address bar, or choose Install from the browser menu; on a Mac in Safari, choose File, then Add to Dock. On iPhone and iPad, open it in Safari, tap Share, then Add to Home Screen. On Android, open it in Chrome, tap the menu, then Add to Home screen or Install app. It then opens in its own window like any other app."],
  ["How do Christmas Live notifications work?", "Press Get notifications at the top of the page, or Remind me every day under the globe, and allow it when your browser asks. You get one notification a day, at 6:00 pm your time, through December 25 when new videos arrive, and you can turn them off any time. On iPhone and iPad, notifications work from the Home Screen app, so add Christmas Live to your Home Screen first and press the bell there."],
  ["Can I get a calendar invite instead of notifications?", "Yes. Press Remind me every day under the globe, or the bell, and choose a calendar reminder. Google Calendar opens with the reminder ready to save, and Apple Calendar and Outlook get a calendar file to open. It reminds you at 6:00 pm every day until Christmas Day, with a link back to the globe."],
  ["What do the numbers at the top of the globe mean?", "They count the Christmas videos on the globe right now, the cities glowing with at least one video, and the sleeps left until Christmas."],
  ["What is the YouTube card at the top of the globe?", "It counts down to Christmas Eve, when Rally rides his train around the whole world live on YouTube. Press it to subscribe so you get the ride when it starts."],
  ["What are the train carriages under the heading?", "Each carriage is one of the newest Christmas videos, with the event and the city on it. Tap a carriage to watch, use the arrows to see more, or press Watch all the videos to play them one after another."],
  ["How do I move around the globe?", "Drag to spin it and tap any glowing light to visit that city. The shaded side is where it is night right now. Zoom with the + and \u2212 buttons, pinch on a phone, or hold Ctrl (Command on a Mac) and scroll."],
  ["How do I find a city or country?", "Type a city in Find a city, or pick one from Choose a city. Next to the Just posted list, the country buttons show only the newest videos from that country, and Everywhere shows them all again."],
  ["What happens when I pick a city?", "A card opens with a Christmas fact about that city, a button to watch its videos and a link to that city's Christmas guide with dates, prices and events. If a city has no videos yet, it points you to Christmas events near you instead."],
  ["How does the video player work?", "Videos play full screen, one after another, and carry on from city to city by themselves. Swipe up or use the arrows for the next video, and tap for sound. Under each video you can follow the event on Instagram, press Search events to look up Christmas trains, events and cities, press Plan a visit to open that event's page, or press Report this video."],
  ["How does Rally's Christmas passport work?", "Every city you visit adds a stamp, and kids move up from Passenger to Junior Conductor, Conductor, Chief Engineer, World Traveler and Christmas Legend as the stamps add up. The bar shows how many cities you have visited, and tapping a stamp takes you back to that city. Stamps save in your browser on that device."],
  ["Can I share a city with family and friends?", "Yes. Press Share to send a link to any city, or save a story image to post on Instagram, TikTok or Snapchat. You can also press Bookmark this page to come back easily."],
  ["What languages is Christmas Live in?", "Seven: English, French, German, Spanish, Italian, Dutch and Portuguese."],
];
const LIVE_FAQ_CSS = '<style id="rlg-faq-css">' + [
  "section#rlg-about{box-sizing:border-box;display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);column-gap:64px;align-items:start;max-width:1120px;margin:96px auto 0;padding:0 20px}",
  "#rlg-about .rlg-faq__hd{grid-column:1;grid-row:1/span 60;position:sticky;top:110px}",
  "#rlg-about h2{color:#2b2622;margin:0 0 14px;font-size:clamp(1.75rem,3.4vw,2.5rem);line-height:1.12;letter-spacing:-.01em}",
  "#rlg-about .rlg-faq__hd p{margin:0 0 20px;font-size:1.1rem;line-height:1.6;color:#5a5049}",
  "#rlg-about .rlg-faq__ask{display:block;padding:20px 22px;border-radius:20px;background:#fbf6ec;border:1px solid #efe3cf;font-size:1rem;line-height:1.55;color:#4a423c}#rlg-about .rlg-faq__ask b{display:block;margin:0 0 4px;font:600 1.15rem/1.3 Fraunces,Georgia,serif;color:#2b2622}",
  "#rlg-about .rlg-faq{grid-column:2;margin:0;border-bottom:1px solid #efe3cf}#rlg-about .rlg-faq:first-of-type{border-top:2px solid #0b1530}",
  "@media(max-width:980px){section#rlg-about{display:block;max-width:900px}#rlg-about .rlg-faq__hd{position:static;margin:0 0 26px}}",
  "#rlg-about .rlg-faq summary{display:flex;align-items:center;justify-content:space-between;gap:18px;min-height:48px;padding:18px 4px;list-style:none;cursor:pointer}",
  "#rlg-about .rlg-faq summary::-webkit-details-marker{display:none}",
  "#rlg-about .rlg-faq summary h3{margin:0;font-family:Fraunces,Georgia,serif;font-size:1.2rem;font-weight:600;line-height:1.35;color:#2b2622;transition:color .15s}",
  "#rlg-about .rlg-faq summary:hover h3,#rlg-about .rlg-faq[open] summary h3{color:#b8443a}",
  "#rlg-about .rlg-faq summary:after{content:'+';flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;border:1.5px solid #b8443a;color:#b8443a;font:700 1.25rem/1 Nunito,system-ui,sans-serif;transition:background .15s,color .15s}",
  "#rlg-about .rlg-faq[open] summary:after{content:'\u2212';background:#b8443a;color:#fff}",
  "#rlg-about .rlg-faq summary:focus-visible{outline:3px solid #b8443a;outline-offset:2px;border-radius:8px}",
  "#rlg-about .rlg-faq>p{margin:0;padding:0 54px 22px 4px;font-size:1.03rem;line-height:1.7;color:#4a423c}",
  "@media(max-width:760px){section#rlg-about{margin-top:64px;padding:0 16px}#rlg-about .rlg-faq>p{padding-right:8px}#rlg-about .rlg-faq summary h3{font-size:1.08rem}}",
  "@media(prefers-reduced-motion:reduce){#rlg-about .rlg-faq summary h3,#rlg-about .rlg-faq summary:after{transition:none}}",
].join("") + "</style>";
const cutBlock = (s, tag, id) => {
  const i = s.indexOf(`<${tag} id="${id}"`);
  if (i < 0) return [s, ""];
  const e = s.indexOf(`</${tag}>`, i);
  if (e < 0) return [s, ""];
  return [s.slice(0, i) + s.slice(e + tag.length + 3), s.slice(i, e + tag.length + 3)];
};
/* Dec 12 2026, Matt: "improve this section above the globe to be more aligned with what it is: watch an event before you go
   so you know what to expect, if you can't go to an event watch it happen in real time, and on Christmas Eve and Christmas
   Day explore Christmas all around the world. Built by parents with strong parental controls. P.S. this is a great thing
   for kids to watch while they are out of school on Christmas break." One paragraph, because the page clamps it behind
   Read more, so the first sentence carries the pitch. "As it happens" is honest: new videos reach the globe within
   minutes; the true live broadcast is the Christmas Eve Express. */
export const LIVE_INTRO_P = `<p>See any Christmas event before you go, so you know exactly what to expect, and if you can't make it there, watch it as it happens from home, with new videos arriving within minutes. Every golden light on the globe is a city sharing Christmas this season: tree lightings, Christmas markets, parades and Santa visits. On Christmas Eve and Christmas Day, explore how the whole world celebrates with Rally the corgi, and follow <a href="/christmas-eve-tracker">Rally's Christmas Eve Express</a> live on December 24. <a href="#rlg-story">Built by parents</a>, with strong parental controls, and free on any phone, tablet or computer with nothing to download. P.S. It is a great thing for kids to watch while they are out of school on Christmas break.</p>`;
/* Dec 12 2026, Matt: "make it pop and impactful". Four highlights under the intro, always visible (the paragraph itself
   is clamped behind Read more on phones), in the site's cream, navy and red. A plain list, so screen readers hear four items. */
export const LIVE_INTRO_HI = '<style id="rlg-hi-css">' + [
  "#rlg-top .rlg-hi{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:900px;margin:22px auto 6px;padding:0;list-style:none}",
  "#rlg-top .rlg-hi li{display:inline-flex;align-items:center;gap:10px;margin:0;padding:10px 18px 10px 14px;border-radius:999px;background:#fff;border:1px solid #efe3cf;color:#0b1530;font:800 .95rem/1.25 Nunito,system-ui,sans-serif;text-align:left;box-shadow:0 10px 22px -18px rgba(43,38,34,.7)}",
  "#rlg-top .rlg-hi li:before{content:'';flex:none;width:9px;height:9px;border-radius:2px;background:#f2c14e;transform:rotate(45deg)}",
  "#rlg-top .rlg-hi a{display:inline-block;padding:4px 0;margin:-4px 0;color:inherit!important;text-decoration:underline;text-decoration-color:#b8443a;text-underline-offset:3px}#rlg-top .rlg-hi a:hover{color:#b8443a!important}",
  "#rlg-top .rlg-hi a:focus-visible{outline:3px solid #b8443a;outline-offset:3px;border-radius:6px}",
  "@media(min-width:900px){#rlg-top .rlg-hi{flex-wrap:nowrap;gap:8px}#rlg-top .rlg-hi li{padding:9px 14px 9px 12px;font-size:.88rem;white-space:nowrap}}",
  "@media(max-width:600px){#rlg-top .rlg-hi{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:16px 0 6px}#rlg-top .rlg-hi li{padding:10px 12px;border-radius:16px;font-size:.86rem}}",
].join("") + "</style>"
  + `<ul class="rlg-hi" aria-label="What you can do on Christmas Live">`
  + `<li>Preview events before you go</li>`
  + `<li>Watch from home as it happens</li>`
  + `<li>Explore the world on Christmas Eve</li>`
  + `<li><a href="#rlg-story">Built by parents, kid safe</a></li>`
  + `</ul>`;
/* Dec 12 2026 (Matt: "can you qa the christmas live page now", after watching a visitor struggle to tap on a phone).
   Four things moved or hid under a thumb:
   1. The page's script clamps this intro to two lines and adds Read more about two seconds after load, so the whole page
      jumped up about 200px. It starts at two lines now, with Read more's space kept (59px, 65px on wider screens) until
      the script takes over (it adds .rtl-intro, and removes .rtl-clamp when opened, so :not(.rtl-intro) only covers the
      first paint).
   2. "Scroll down for the live globe" (a.rg-sc) slid in exactly behind the Christmas plan bar; it sits above the bar.
   3. Phones: the four highlights ran to the screen edges; 12px each side.
   4. On the globe, the city fact card covered Zoom out and its close button sat against Zoom in; the zoom buttons hide
      while a card is open (back when it closes), and the close button gets a 44px tap area. */
export const LIVE_TAP_CSS = '<style id="rlg-tap-css">' + [
  "#rlg-top > p:not(.rtl-intro){display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:59px}",
  "@media (min-width:768px){#rlg-top > p:not(.rtl-intro){margin-bottom:65px}}",
  // Dec 18 2026: with no plan bar the pill sat at 18px, behind Mediavine's bottom banner (50px on a phone). It rides
  // above the banner now (--rtt-anch is the banner's height, written by mv-anchor.js; 0 when there is no banner).
  "a.rg-sc{bottom:calc(18px + var(--rtt-anch,0px) + var(--rtt-anch-gap,0px))!important}",
  "body:has(.rpl-bar.is-on) a.rg-sc{bottom:calc(84px + var(--rtt-anch,0px) + var(--rtt-anch-gap,0px))!important}",
  "@media (max-width:767px){html body #rlg-top ul.rlg-hi{padding-left:12px;padding-right:12px;box-sizing:border-box}}",
  ".rally-globe .gbox:has(> .fact.in:not([hidden])) > .zm{opacity:0;visibility:hidden;pointer-events:none}",
  ".rally-globe .fact .fc::after{content:\"\";position:absolute;inset:-8px}",
].join("") + "</style>";
export function liveIntro(html) {
  const out = String(html);
  if (out.includes(LIVE_INTRO_P)) return out;
  return out.replace(/(<header id="rlg-top">\s*<h1>[\s\S]*?<\/h1>\s*)<p>[\s\S]*?<\/p>/, (m, head) => head + LIVE_INTRO_P + LIVE_INTRO_HI + LIVE_TAP_CSS);
}
/* Dec 12 2026, Matt: "update the SEO title and description for this page based on what is going to get the best results
   and what it is". Title (60 characters) keeps the words people search ("watch Christmas live around the world") and the
   page's H1, and adds who it is for. Description (151) says what it is: preview before you go, watch from home, what
   you see, built by parents, free. Set here so <title>, og, twitter and itemprop all match; Squarespace's own SEO
   fields should say the same. */
export const LIVE_SEO_TITLE = "Watch Christmas Live Around the World (2026) | Free for Kids";
export const LIVE_SEO_DESC = "Watch Christmas around the world from home: tree lightings, markets, parades and Santa visits from hundreds of cities. Preview events before you go. Free.";
export function liveMeta(html) {
  let out = String(html);
  const T = esc(LIVE_SEO_TITLE), D = esc(LIVE_SEO_DESC);
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${T}</title>`);
  out = out.replace(/(<meta (?:property="og:title"|name="twitter:title"|itemprop="name") content=")[^"]*(")/g, `$1${T}$2`);
  out = out.replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description"|itemprop="description") content=")[^"]*(")/g, `$1${D}$2`);
  return out;
}
export function liveBelow(html) {
  let out = liveIntro(liveMeta(html));
  if (out.includes('id="rlg-trust-h"')) return out;
  // 1. the bare city list (#rlg-now) becomes the finale and the tips
  const h = out.indexOf('id="rlg-now-h"');
  if (h < 0) return out;   // the page changed: leave it alone rather than guess
  const s = out.lastIndexOf("<section", h), e = out.indexOf("</section>", h);
  if (s < 0 || e < h) return out;
  out = out.slice(0, s) + LIVE_BELOW_HTML + out.slice(e + 10);
  // 2. out: the city by city list, the webcams section and the old cards; the glance is kept and moved
  let glance;
  [out] = cutBlock(out, "section", "rlg-cities");
  [out] = cutBlock(out, "section", "rlg-webcams");
  [out, glance] = cutBlock(out, "section", "rlg-glance");
  const ctas = out.indexOf('<nav id="rlg-ctas"');
  if (ctas > 0) out = cutBlock(out, "nav", "rlg-ctas")[0];
  // 3. under the globe: the letter, trust, How it works, Christmas Eve, take it with you; the glance goes after the tips
  if (ctas > 0) out = out.slice(0, ctas) + LIVE_AD_GLOBE + LIVE_TOP_HTML + out.slice(ctas);
  else out = out.replace(LIVE_BELOW_HTML, LIVE_AD_GLOBE + LIVE_TOP_HTML + LIVE_BELOW_HTML);
  out = out.replace(LIVE_BELOW_HTML, LIVE_BELOW_HTML + glance);
  // 3b. between Matt's story and the rest: a Mediavine slot. Until Dec 29 2026 the Audible and Prime cards (LIVE_AD_HTML)
  // sat here (Matt: no house ads anywhere, Mediavine in their place)
  if (!out.includes('id="rlg-mv0"')) {
    const st = out.indexOf('<section id="rlg-story"'), se = st > 0 ? out.indexOf("</section>", st) : -1;
    if (se > 0) out = out.slice(0, se + 10) + LIVE_MV(0) + out.slice(se + 10);
  }
  // 4. the FAQ section: new heading, its two intro paragraphs go (How the globe works covers them), the repeated FAQs go
  const a = out.indexOf('id="rlg-about"');
  if (a > 0) {
    const ae = out.indexOf("</section>", a);
    if (ae > a) {
      let sec = out.slice(a, ae);
      sec = sec.replace(/(<h2 id="rlg-about-h">)How the live Christmas globe works(<\/h2>)/, "$1Questions families ask$2");
      const hEnd = sec.indexOf("</h2>"), firstQ = sec.indexOf("<h3>");
      if (hEnd > 0 && firstQ > hEnd && /^\s*<p>[\s\S]*?<\/p>\s*<p>[\s\S]*?<\/p>\s*$/.test(sec.slice(hEnd + 5, firstQ))) sec = sec.slice(0, hEnd + 5) + " " + sec.slice(firstQ);
      for (const q of LIVE_DROP_FAQ) {
        const i = sec.indexOf("<h3>" + q + "</h3>");
        if (i < 0) continue;
        const pe = sec.indexOf("</p>", i);
        if (pe < 0) continue;
        sec = sec.slice(0, i) + sec.slice(pe + 4).replace(/^\s*/, "");
      }
      for (const [x, y] of LIVE_FAQ_FIX) sec = sec.replace(x, y);
      sec = sec.replace(/\s*$/, "") + " " + LIVE_ADD_FAQ.map(([q, ans, html]) => `<h3>${q}</h3> <p>${html || ans}</p>`).join(" ") + " ";
      // Dec 11 2026, Matt: "make the FAQ questions expandable so they can click on the question and expand it, match the
      // design of the site". Each question becomes a <details> card (the glance cards' cream, border and radius; the
      // site's Fraunces heading and red accent). The answers stay in the HTML, so the FAQPage schema still matches.
      sec = sec.replace(/<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g, '<details class="rlg-faq"><summary><h3>$1</h3></summary><p>$2</p></details>');
      sec = sec.replace(/(<h2 id="rlg-about-h">[\s\S]*?<\/h2>)/, '<div class="rlg-faq__hd"><span class="rlg-ey">Good to know</span>$1<p>Everything parents ask us about Christmas Live, in one place.</p><div class="rlg-faq__ask"><b>Still have a question?</b>Email me at <a href="mailto:hello@rallytakesthetrain.com">hello@rallytakesthetrain.com</a> and I will answer it myself. Matt</div></div>' + LIVE_FAQ_CSS);
      out = out.slice(0, a) + sec + out.slice(ae);
    }
  }
  // 5. the hub links close the page, after the questions (or after the tips if the questions are gone)
  const ab = out.indexOf('<section id="rlg-about"');
  const at = ab > 0 ? out.indexOf("</section>", ab) : out.indexOf("</section>", out.indexOf('<section id="rlg-now"'));
  if (at > 0) out = out.slice(0, at + 10) + LIVE_MV(3) + LIVE_HUBS_HTML + out.slice(at + 10);
  // 6. the schema: the FAQPage loses the same two questions and gets the same answer fix, and the ItemLists of the two
  //    removed city lists (#glowing, "Cities with Christmas videos on the globe", and #cities, "Christmas around the
  //    world, city by city") go with every reference to them, so the markup matches the page
  out = out.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (all, o, js, c) => {
    if (!js.includes('"FAQPage"') && !js.includes("#glowing") && !js.includes("#cities") && !js.includes(LIVE_PATH + "#page")) return all;
    let J; try { J = JSON.parse(js); } catch (err) { return all; }
    let hit = false;
    const graph = Array.isArray(J) ? J : J["@graph"] || [J];
    for (const n of graph) {
      if (!n || n["@type"] !== "FAQPage" || !Array.isArray(n.mainEntity)) continue;
      const keep = n.mainEntity.filter((q) => !LIVE_DROP_FAQ.includes(q && q.name));
      if (keep.length !== n.mainEntity.length) { n.mainEntity = keep; hit = true; }
      for (const q of n.mainEntity) {
        const A = q && q.acceptedAnswer;
        if (!A || typeof A.text !== "string") continue;
        for (const [x, y] of LIVE_FAQ_FIX) if (A.text.includes(x)) { A.text = A.text.replace(x, y); hit = true; }
      }
      for (const [q, ans] of LIVE_ADD_FAQ) if (!n.mainEntity.some((m) => m && m.name === q)) { n.mainEntity.push({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: ans } }); hit = true; }
    }
    const gone = new Set(graph.filter((n) => n && n["@type"] === "ItemList" && /#(?:glowing|cities)$/.test(String(n["@id"] || ""))).map((n) => n["@id"]));
    if (gone.size) {
      hit = true;
      const kept = graph.filter((n) => !(n && gone.has(n["@id"])));
      const unref = (v) => {
        if (Array.isArray(v)) return v.filter((x) => !(x && typeof x === "object" && gone.has(x["@id"]) && Object.keys(x).length === 1)).map(unref);
        if (v && typeof v === "object") { for (const k of Object.keys(v)) { if (v[k] && typeof v[k] === "object" && !Array.isArray(v[k]) && gone.has(v[k]["@id"]) && Object.keys(v[k]).length === 1) delete v[k]; else v[k] = unref(v[k]); } }
        return v;
      };
      if (Array.isArray(J)) J = unref(kept); else if (J["@graph"]) J["@graph"] = unref(kept); else J = unref(J);
    }
    if (liveSchema(J)) hit = true;
    return hit ? o + JSON.stringify(J).replace(/<\//g, "<\\/") + c : all;
  });
  return liveDeep(liveWheels(liveQuiet(liveApp(liveCalm(liveSearch(livePlayerBar(liveAds(liveRails(liveFind(out))))))))));   // liveCalm, Dec 18 2026: fewer things floating over this page (src/livecalm.js) //   // Dec 18 2026: Search events in the player, in place of the Christmas plan (src/livesearch.js)
  // (Dec 16 2026: liveAds is the ad between videos in the player, src/liveads.js)
}
/* Structured data audit (Dec 12 2026, Matt: "audit the structured data for this page so that it ranks"). What was missing
   or stale in the page's own graph, added here so the markup says what the page now shows:
   - WebPage: the description matches the meta description; dateModified; author (Matt); hasPart lists the FAQ, the
     Christmas Eve event and the two videos
   - Person #matt: who built it (the page's story section is his), linked from the page and the app as author/creator
   - WebApplication: creator, isFamilyFriendly, audience
   - VideoObject x2: the two YouTube Shorts embedded on the page, with the name, thumbnail, upload date and duration
     YouTube itself reports for them (read from youtube.com on Dec 12 2026)
   Nothing is claimed that the page does not show: no ratings, no reviews. */
const LIVE_URL = RTT + LIVE_PATH;
const LIVE_VIDEOS = [
  { id: "IoDVHeMEajg", name: "Watch Christmas Live Around the World 2026 | Christmas Markets, Tree Lightings & Parades, Free", description: "A short tour of Christmas Live Around the World: a free globe of Christmas markets, tree lightings, light displays, parades and Santa visits from hundreds of cities.", uploadDate: "2026-12-01T11:32:48-08:00", duration: "PT38S" },
  { id: "8sVoLDLMmd8", name: "Rally's Christmas Eve Tracker: Christmas Around the World, Facts, Merry Christmas in 100+ Languages", description: "A preview of Rally's Christmas Eve Express: on December 24, Rally the corgi rides his train around the world delivering presents, with a Christmas fact in every city.", uploadDate: "2026-12-01T11:28:44-08:00", duration: "PT41S" },
];
export function liveSchema(J) {
  const graph = J && Array.isArray(J["@graph"]) ? J["@graph"] : null;
  if (!graph) return false;
  const page = graph.find((n) => n && n["@id"] === LIVE_URL + "#page");
  if (!page || graph.some((n) => n && n["@id"] === RTT + "/#matt")) return false;
  const ref = (id) => ({ "@id": id }), org = ref(RTT + "/#org"), matt = ref(RTT + "/#matt");
  const vids = LIVE_VIDEOS.map((v) => ({ "@type": "VideoObject", "@id": `${LIVE_URL}#video-${v.id}`, name: v.name, description: v.description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/hq2.jpg`, `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`], uploadDate: v.uploadDate, duration: v.duration,
    url: `https://www.youtube.com/shorts/${v.id}`, embedUrl: `https://www.youtube.com/embed/${v.id}`, inLanguage: "en", isFamilyFriendly: true, publisher: org, isPartOf: ref(LIVE_URL + "#page") }));
  page.description = LIVE_SEO_DESC;
  page.dateModified = "2026-12-12";
  page.author = matt;
  const parts = Array.isArray(page.hasPart) ? page.hasPart : page.hasPart ? [page.hasPart] : [];
  for (const id of [LIVE_URL + "#faq", LIVE_URL + "#eve-live", ...vids.map((v) => v["@id"])])
    if (graph.concat(vids).some((n) => n && n["@id"] === id) && !parts.some((x) => x && x["@id"] === id)) parts.push(ref(id));
  page.hasPart = parts;
  const app = graph.find((n) => n && n["@id"] === LIVE_URL + "#app");
  if (app) {
    app.creator = matt; app.publisher = org; app.isFamilyFriendly = true;
    app.audience = { "@type": "PeopleAudience", audienceType: "Families with children" };
    app.subjectOf = ref(vids[0]["@id"]);
  }
  const eve = graph.find((n) => n && n["@id"] === LIVE_URL + "#eve-live");
  if (eve) eve.subjectOf = ref(vids[1]["@id"]);
  graph.push({ "@type": "Person", "@id": RTT + "/#matt", name: "Matt Cecil", jobTitle: "CTO", description: "CTO of Rally Takes the Train and creator of Christmas Live.", url: LIVE_URL + "#rlg-story", worksFor: org }, ...vids);
  return true;
}
