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
const gstate = { at: 0, data: null, p: null };
export async function getGlobe(ctx) {
  if (gstate.data && Date.now() - gstate.at < 10 * 60 * 1e3) return gstate.data;
  if (gstate.p) return gstate.p;
  gstate.p = (async () => {
    try {
      const r = await fetch(LIVE_API, { cf: { cacheTtl: 600, cacheEverything: true } });
      if (r.ok) { const j = await r.json(); const g = globeIndex(j); if (g) { gstate.data = g; gstate.at = Date.now(); } }
    } catch (e) { console.log("globe", e && e.message); }
    finally { gstate.p = null; }
    return gstate.data;
  })();
  if (gstate.data) { if (ctx && ctx.waitUntil) ctx.waitUntil(gstate.p); return gstate.data; }   // stale is fine while it refreshes
  return gstate.p;
}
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
export function homeFind(html, N) {
  const out = String(html || "");
  if (!out || out.includes('class="rtt-fb"')) return out;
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
export function liveGifts(html) {
  const out = String(html);
  if (out.includes('id="rtt-live-gifts"')) return out;
  const m = /<header id="rlg-top">[\s\S]{0,20000}?<\/header>/.exec(out);
  if (!m) return out;
  const at = m.index + m[0].length;
  // the ad goes between the gift card and its script (what follows that script, up to the globe, is hidden)
  // Dec 12 2026 (Matt: "take the two ads at top and put them between the two main sections"): the Audible and Prime cards
  // are no longer added here; liveBelow puts them between Matt's story and the rest of the page.
  const block = LIVE_GIFTS_HTML;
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
/* The story behind Christmas Live (Dec 11 2026, Matt: "add a story behind how it was built and add pictures to gain trust",
   "store images on R2"). Matt's own family photos, his captions and links. The pictures are in R2 (TR_PHOTOS,
   rally-event-images) under extra/, served by serveExtraImg at /rtt/img/extra/, 1200 and 640 px WebP with every bit of
   metadata (EXIF, GPS) stripped. Matt asked for Holden and Clara by name on this page; their ages are left out. */
const LIVE_IMG = (name, w, h, alt, cap) => `<figure class="rlg-story__f"><img src="/rtt/img/extra/live-story-${name}-1200.webp" srcset="/rtt/img/extra/live-story-${name}-640.webp 640w, /rtt/img/extra/live-story-${name}-1200.webp 1200w" sizes="(max-width: 640px) 92vw, 420px" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${alt}"><figcaption>${cap}</figcaption></figure>`;
/* Dec 11 2026 (Matt: "put the story behind Christmas Live below the globe, it is the most powerful part of the page", his
   own words for the intro, "make the wording flow better", then "how it works below that"): the story and How the globe
   works go right under the globe, before the More Christmas cards (#rlg-ctas); the globe itself is not touched. */
export const LIVE_X_CSS = `<style id="rlg-x-css">section.rlg-x--top{max-width:860px;margin:48px auto 0;padding:0 16px;color:#2b2622;font-family:Nunito,system-ui,sans-serif;line-height:1.65}section.rlg-x--top h2{font-family:Fraunces,Georgia,serif;font-weight:600;font-size:clamp(1.4rem,2.6vw,1.8rem);margin:30px 0 10px}section.rlg-x--top a{color:#b8443a;font-weight:700}.rlg-x h3{font-family:Nunito,system-ui,sans-serif;font-size:1.05rem;font-weight:800;letter-spacing:0;text-transform:none;color:#2b2622;margin:22px 0 4px}.rlg-x p{margin:0 0 10px}.rlg-x ol,.rlg-x ul{margin:6px 0 10px;padding-left:22px}.rlg-x ol li,.rlg-x ul li{margin:0 0 8px}.rlg-x h2+p{margin-top:0}.rlg-story{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin:16px 0 8px}.rlg-story__f{margin:0}.rlg-story__f img{display:block;width:100%;height:auto;border-radius:14px;background:#efe7dc}.rlg-story__f figcaption{font-size:.95rem;line-height:1.5;color:#4a423c;margin:8px 2px 0}.rlg-story__f a{color:#b8443a;font-weight:700}.rlg-story__fb{margin:18px 0 0;padding:14px 16px;border-radius:14px;background:#fbf4ea;border:1px solid #f0dcc0}@media(max-width:640px){.rlg-story{grid-template-columns:1fr}}.rlg-x--top{scroll-margin-top:90px}section.rlg-x--top+section.rlg-x--top{margin-top:64px}.rlg-ey{display:block;margin:0 0 6px;font:800 .82rem/1.3 Nunito,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#b8443a}section.rlg-x--top .rlg-ey+h2{margin-top:0}.rlg-lead{font-size:1.08rem;color:#4a423c;max-width:720px}.rlg-sign{display:flex;align-items:center;gap:12px;margin:22px 0 0}.rlg-sign b{display:block;font:600 1.15rem/1.2 Fraunces,Georgia,serif;color:#2b2622}.rlg-sign small{display:block;font-size:.88rem;color:#6b625b}.rlg-sign i{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#0b1530;color:#f2c14e;font:600 1.1rem/1 Fraunces,Georgia,serif;font-style:normal}.rlg-x--top{box-sizing:border-box}section.rlg-x--top.rlg-panel{padding:30px 28px;border-radius:24px;background:#fbf6ec;border:1px solid #efe3cf}.rlg-x .rlg-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin:18px 0 4px;padding:0;list-style:none}.rlg-x .rlg-cards>li{margin:0}.rlg-card{padding:18px 18px 16px;border-radius:18px;background:#fff;border:1px solid #efe3cf;box-shadow:0 10px 24px -22px rgba(43,38,34,.5)}.rlg-x .rlg-card h3{margin:0 0 6px;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:1.12rem;line-height:1.3}.rlg-x .rlg-card p{margin:0;font-size:.97rem;line-height:1.6;color:#4a423c}.rlg-how{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:32px;align-items:start;margin-top:18px}.rlg-how .rlg-yt{margin:0;max-width:none;position:sticky;top:96px}.rlg-x ol.rlg-steps{margin:0;padding:0;list-style:none;counter-reset:rs}.rlg-x ol.rlg-steps>li{position:relative;margin:0 0 18px;padding:0 0 0 54px;counter-increment:rs}.rlg-steps>li:before{content:counter(rs);position:absolute;left:0;top:0;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#0b1530;color:#f2c14e;font:600 1.05rem/1 Fraunces,Georgia,serif;box-shadow:0 0 0 4px #fbf0dc}.rlg-steps strong{display:block;font:600 1.12rem/1.3 Fraunces,Georgia,serif;color:#2b2622;margin:6px 0 4px}.rlg-x .rlg-eve{position:relative;overflow:hidden;padding:34px 30px;border-radius:26px;background:radial-gradient(120% 120% at 0% 0%,#1d3470 0%,#0b1530 60%);color:#fff;box-shadow:0 28px 50px -30px rgba(11,21,48,.8)}.rlg-eve .rlg-ey{color:#f2c14e}.rlg-x .rlg-eve h2,.rlg-x .rlg-eve h3{color:#fff}.rlg-x .rlg-eve p,.rlg-x .rlg-eve li{color:rgba(255,255,255,.86)}.rlg-x .rlg-eve a{color:#f2c14e}.rlg-eve__g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,280px);gap:30px;align-items:center}.rlg-eve .rlg-yt{margin:0;max-width:none}.rlg-eve .rlg-yt iframe{box-shadow:0 0 0 2px rgba(242,193,78,.6),0 0 40px rgba(242,193,78,.25)}.rlg-eve .rlg-yt figcaption{color:rgba(255,255,255,.75)}.rlg-x .rlg-eve ul{padding-left:0;list-style:none}.rlg-x .rlg-eve ul li{position:relative;padding-left:28px}.rlg-eve ul li:before{content:"\\2605";position:absolute;left:0;top:0;color:#f2c14e}.rlg-btn{display:inline-flex;align-items:center;gap:8px;margin-top:10px;padding:12px 20px;border-radius:999px;background:#f2c14e;color:#0b1530!important;font-weight:900!important;text-decoration:none!important;box-shadow:0 12px 26px -14px rgba(242,193,78,.9)}.rlg-btn:hover{background:#ffd76a}#rlg-now ul,#rlg-trust ul,#rlg-app ul{columns:auto;column-count:auto}section.rlg-x--top .rlg-card h3,section.rlg-x--top .rlg-eve h3{text-transform:none;letter-spacing:0;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:1.12rem;line-height:1.3;color:#2b2622}section.rlg-x--top .rlg-eve h3{color:#fff;font-size:1.2rem;margin:20px 0 6px}#rlg-now .rlg-card h3,#rlg-now .rlg-eve h3{font-family:Fraunces,Georgia,serif;font-weight:600;font-size:1.12rem;line-height:1.3;letter-spacing:0;text-transform:none;color:#2b2622;margin:0 0 6px}#rlg-now .rlg-eve h3{color:#fff;font-size:1.2rem;margin:20px 0 6px}#rlg-now .rlg-eve a:not(.rlg-btn){color:#f2c14e}#rlg-app .rlg-cards{grid-template-columns:repeat(2,minmax(0,1fr))}#rlg-now .rlg-cards{grid-template-columns:repeat(6,minmax(0,1fr))}#rlg-now .rlg-cards>li{grid-column:span 2}#rlg-now .rlg-cards>li:nth-child(n+4){grid-column:span 3}#rlg-trust .rlg-cards{grid-template-columns:repeat(3,minmax(0,1fr))}@media(max-width:900px){#rlg-trust .rlg-cards{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:760px){#rlg-app .rlg-cards,#rlg-now .rlg-cards,#rlg-trust .rlg-cards{grid-template-columns:1fr}#rlg-now .rlg-cards>li,#rlg-now .rlg-cards>li:nth-child(n+4){grid-column:auto}.rlg-how,.rlg-eve__g{grid-template-columns:1fr}.rlg-how .rlg-yt{position:static;max-width:300px;margin:0 auto}.rlg-eve .rlg-yt{max-width:280px;margin:0 auto}section.rlg-x--top.rlg-panel,.rlg-x .rlg-eve{padding:24px 18px}}</style>`;
export const LIVE_STORY_HTML = `<section id="rlg-story" class="rlg-x rlg-x--top" aria-labelledby="rlg-story-h">`
  + `<span class="rlg-ey">From the dad who built it</span>`
  + `<h2 id="rlg-story-h">The story behind Christmas Live</h2>`
  + `<p>Hi, Matt here, CTO of Rally Takes the Train and creator of Christmas Live. A few months ago I had a crazy idea: a more educational version of Santa's trip around the world on Christmas Eve. It grew into Christmas Live, one live feed of Christmas events from around the world: events that are coming up, events happening right now and events that already happened this year.</p>`
  + `<p>That means you can see exactly what an event looks like before you go, and if you can't travel to one, you can still experience it from home. On Christmas Eve and Christmas Day, my hope is that families everywhere will travel the world together and relive the best moments of the season, with the grand finale on <a href="/christmas-eve-tracker">Rally's Christmas Eve Express</a>.</p>`
  + `<p>I built Christmas Live with my kids sitting next to me. It has strong parental controls, and before it went live we put it in front of Holden and Clara for hours to make sure it was easy to use and something we would approve of as parents. I also review the videos before they go live on the globe.</p>`
  + `<p>Christmas starts on November 1 in our house, so we are well over a month in, with two Christmas trees up. Christmas Live is built by a family, for families. Here are a few pictures from our own Christmas this year.</p>`
  + `<div class="rlg-story">`
  + LIVE_IMG("holden-christmas-train-lake-san-marcos", 1200, 1600, "Holden smiling from the window of a red Christmas train decorated with green garland at Lakehouse Winter Wonderland at Lake San Marcos",
    `Our son Holden at <a href="/christmas-events/lakehouse-winter-wonderland-at-lake-san-marcos-ca">Lakehouse Winter Wonderland at Lake San Marcos</a> 2026, on the <a href="/christmas-train-rides">Christmas train</a> he loves riding every year.`)
  + LIVE_IMG("family-lightscape-encinitas", 1200, 1600, "The Cecil family in matching red and green Christmas sweaters inside a tunnel of white lights at Lightscape Encinitas",
    `Holden, Clara, Kelsey, author of <a href="https://www.amazon.com/dp/B0BLJG8VKL" target="_blank" rel="noopener">Rally Takes the Train</a>, and Matt, CTO of Rally Takes the Train, who built Christmas Live, at <a href="/christmas-events/lightscape-encinitas-ca">Lightscape Encinitas</a> 2026.`)
  + LIVE_IMG("qa-with-our-kids", 1200, 1255, "Clara tapping through Christmas Live on a laptop at the coffee table while Holden watches",
    `Doing quality assurance with our own kids. We put Christmas Live in front of Holden and Clara for hours to make sure it was easy to use and that we, as parents, would approve.`)
  + LIVE_IMG("matt-content-moderation", 1200, 1596, "Matt on the couch with two laptops next to the Christmas tree, reviewing videos for the globe",
    `Matt, CTO of Rally Takes the Train, doing content moderation before videos go live on the globe.`)
  + `</div>`
  + `<p>Personal note: my favorite song I listened to while building Christmas Live was We Are the World, the one Michael Jackson wrote with Lionel Richie. Listen to it now on <a href="https://www.amazon.com/music/prime?tag=rallytakesthe-20" target="_blank" rel="sponsored noopener">Amazon Music Prime</a> (shameless Amazon Associate plug: we get $3 if you sign up, yay).</p>`
  + `<p class="rlg-story__fb">If you have any feedback, please email me at <a href="mailto:hello@rallytakesthetrain.com">hello@rallytakesthetrain.com</a>. I'd love to hear your feedback, good or bad.</p>`
  + `<div class="rlg-sign"><i aria-hidden="true">M</i><span><b>Matt Cecil</b><small>CTO of Rally Takes the Train and creator of Christmas Live</small></span></div>`
  + `</section>`;
/* Dec 11 2026, Matt: "keep some of this but i feel like it is spammy, especially with the country links. focus on linking
   to hubs. let's redesign this page so it tells the story, builds trust, explains how it works, and then has internal
   links to Christmas trains, Christmas events". New order under the globe (the globe is not touched):
   the story, Made by parents (trust), How the globe works, At a glance (kept from the page), the Christmas Eve finale,
   tips, Questions families ask, then one block of hub links. Gone: the city by city list (and its ItemList), the
   webcams section (its point lives in the trust list and the glance) and What is Christmas Live (the glance, the story
   and How it works say it). */
/* Dec 11 2026, Matt: "use these videos on the page to embed". Two YouTube Shorts, privacy-enhanced (youtube-nocookie),
   lazy, 9:16 and no wider than a phone so they never push the page around. */
const LIVE_YT = (id, title, cap) => `<figure class="rlg-yt"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&amp;playsinline=1" title="${title}" width="315" height="560" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><figcaption>${cap}</figcaption></figure>`;
const LIVE_YT_CSS = `<style id="rlg-yt-css">.rlg-yt{margin:14px auto 20px;max-width:330px}.rlg-yt iframe{display:block;width:100%;height:auto;aspect-ratio:9/16;border:0;border-radius:16px;background:#0b1530;box-shadow:0 14px 30px -18px rgba(11,21,48,.6)}.rlg-yt figcaption{font-size:.95rem;line-height:1.5;color:#4a423c;margin:8px 2px 0;text-align:center}</style>`;
// Dec 12 2026, Matt: "remove all emojis". The first argument (the old icon) is ignored.
const CARD = (ic, t, d) => `<li class="rlg-card"><h3>${t}</h3><p>${d}</p></li>`;
/* Dec 12 2026, Matt: "make it more authentic and written by me who built it". First person, Matt's voice, only what he has
   told us is true; no new anecdotes. */
export const LIVE_TRUST_HTML = `<section id="rlg-trust" class="rlg-x rlg-x--top rlg-panel" aria-labelledby="rlg-trust-h">`
  + `<span class="rlg-ey">Why I let my own kids use it</span>`
  + `<h2 id="rlg-trust-h">Made by parents, safe for kids</h2>`
  + `<p class="rlg-lead">I built Christmas Live for Holden and Clara first, so every rule on it is one I wanted as a dad.</p>`
  + `<ul class="rlg-cards">`
  + CARD("🎬", "I review the videos", "A video only reaches the globe when its caption is about Christmas. News and media accounts, store sales and promotions, and anything grown up stay off, and I review the videos myself before they go live.")
  + CARD("🚩", "One tap takes it down", "If anything ever slips through, Report this video in the player takes it down right away.")
  + CARD("📍", "Real events, credited", "Every video comes from the public Instagram account of the event that filmed it and is credited to them. It plays right here, so kids never have to leave for Instagram.")
  + CARD("📺", "Not a webcam, and I won't pretend it is", "You are watching recent videos, refreshed every few minutes all season. The one live broadcast is <a href=\"/christmas-eve-tracker\">Rally's Christmas Eve Express</a> on December 24.")
  + CARD("🎟️", "Free, with no sign-up", "No account, no app store and nothing to download. Your passport of visited cities saves in your own browser.")
  + CARD("🧒", "Tested by Holden and Clara", "They spent hours on it before launch, and it only went live once it was easy for them and something we were happy with as parents.")
  + `</ul></section>`;
export const LIVE_HOW_HTML = `<section id="rlg-how" class="rlg-x rlg-x--top" aria-labelledby="rlg-how-h">`
  + `<span class="rlg-ey">How it works</span>`
  + `<h2 id="rlg-how-h">How the globe works</h2>`
  + LIVE_YT_CSS
  + `<p class="rlg-lead">Here is the short version. Watch the tour, then give it a spin on the globe above.</p>`
  + `<div class="rlg-how">`
  + LIVE_YT("IoDVHeMEajg", "What is Christmas Live? A short tour of the live Christmas globe", "What is Christmas Live?")
  + `<ol class="rlg-steps">`
  + `<li><strong>Click a city and travel there.</strong> Tap any glowing light, search for a city by name or press Hop on Rally's train and let Rally the corgi carry you from city to city. At each stop he shares a Christmas fact about that city, and every city you visit adds a stamp to your Christmas passport.</li>`
  + `<li><strong>Watch Christmas as it happens.</strong> When an event posts a Christmas video on its public Instagram account, it shows up on the globe and on that city's page within minutes. The newest cities pulse as their videos arrive, and the shaded half of the globe follows the real night side of the Earth right now.</li>`
  + `<li><strong>Preview an event before you go.</strong> This was the part I wanted most as a parent. Events that have not happened yet share video from past years, so you can see the lights, the crowd and the setting before you load everyone into the car.</li>`
  + `<li><strong>Add it to your Christmas plan.</strong> Every video links to that city's guide, with dates, times, prices and the host's own page, so an event you like can go straight onto your family's Christmas plan.</li>`
  + `<li><strong>Come back tomorrow.</strong> New videos arrive every few minutes from late November through the first week of January, and each one stays for three days before making room for new ones.</li>`
  + `</ol></div></section>`;
/* Dec 11 2026, Matt: "add that you can download it as a desktop app, get browser notifications daily, and download it as a
   web app on your phone to add to home screen ... add calendar invites too". True to what is built: /rtl-manifest.webmanifest
   (standalone, icons) makes Install and Add to Home Screen work; the bell and Remind me every day send one notification a
   day at 6 pm local through Dec 25 (iPhone only from the Home Screen app) or save a daily 6 pm calendar reminder. */
export const LIVE_APP_HTML = `<section id="rlg-app" class="rlg-x rlg-x--top" aria-labelledby="rlg-app-h">`
  + `<span class="rlg-ey">Take it with you</span>`
  + `<h2 id="rlg-app-h">Take Christmas Live with you</h2>`
  + `<p class="rlg-lead">I wanted it to feel like an app without sending anyone to an app store, so I built it as a web app. Save it once and it opens in its own window with Rally's icon.</p>`
  + `<ul class="rlg-cards">`
  + CARD("💻", "On your computer", "In Chrome or Edge, click the install icon at the right end of the address bar, or choose Install from the browser menu. On a Mac in Safari, choose File, then Add to Dock. It then opens from your dock, taskbar or Start menu like any other app.")
  + CARD("📱", "On your phone's home screen", "On iPhone and iPad, open this page in Safari, tap Share, then Add to Home Screen. On Android, open it in Chrome, tap the menu, then Add to Home screen or Install app. It opens full screen, just like an app.")
  + CARD("🔔", "A notification every day", "Press Get notifications at the top of the page, or Remind me every day under the globe, and allow it when your browser asks. You get one a day at 6:00 pm through December 25 when new videos arrive, and you can turn them off any time. On iPhone and iPad they work from the Home Screen app, so add it there first and press the bell.")
  + CARD("📅", "Or a calendar invite", "Rather have it in your calendar? Press Remind me every day, or the bell, and choose a calendar reminder. Google Calendar opens ready to save, and Apple Calendar and Outlook get a file to open. It reminds you at 6:00 pm every day until Christmas Day.")
  + `</ul></section>`;
export const LIVE_TOP_HTML = LIVE_X_CSS + LIVE_STORY_HTML + LIVE_TRUST_HTML + LIVE_HOW_HTML + LIVE_APP_HTML;
/* The Christmas Eve finale (Dec 11 2026, Matt: "we are doing a grand finale on Christmas Eve on Rally's Christmas Express
   ... it is more than just a video, it is an educational resource"). "The first year of Christmas Live" (Matt: "dont use
   the superlative"). A navy panel like the globe, the preview Short beside it. */
export const LIVE_FINALE_HTML = `<div class="rlg-eve"><span class="rlg-ey">December 24</span>`
  + `<h2 id="rlg-finale-h">The grand finale: Rally's Christmas Eve Express</h2>`
  + `<div class="rlg-eve__g"><div>`
  + `<p>This is the first year of Christmas Live, and everything I built leads to Christmas Eve. On December 24, Rally rides his Christmas train around the whole world delivering presents, and you can follow along live on the <a href="/christmas-eve-tracker">Christmas Eve tracker</a> and on YouTube.</p>`
  + `<h3>More than videos: a Christmas lesson about the world</h3>`
  + `<p>I wanted kids to come away knowing a little more about the world. Along the way they can:</p>`
  + `<ul>`
  + `<li>learn to say Merry Christmas in more than 100 languages with our <a href="/merry-christmas-in-different-languages">Merry Christmas in 100+ languages guide</a>, and hear how it sounds;</li>`
  + `<li>fill a passport stamp book with every city they visit, climbing from Passenger toward Christmas Legend;</li>`
  + `<li>learn a Christmas fact about every city Rally travels to, on the globe now and on the tracker on December 24.</li>`
  + `</ul>`
  + `<a class="rlg-btn" href="/christmas-eve-tracker">See the Christmas Eve tracker <span aria-hidden="true">→</span></a>`
  + `</div>`
  + LIVE_YT("8sVoLDLMmd8", "Preview of Rally's Christmas Eve Express", "A preview of Rally's Christmas Eve Express.")
  + `</div></div>`;
export const LIVE_BELOW_HTML = `<section id="rlg-now" class="rlg-tips rlg-x rlg-x--top" aria-labelledby="rlg-finale-h">`
  + LIVE_FINALE_HTML
  + `<span class="rlg-ey" style="margin-top:56px">From our house</span>`
  + `<h2 id="rlg-tips-h">How we use Christmas Live at home</h2>`
  + `<p class="rlg-lead">We made this for nights at home with our own kids. Here is what works for us.</p>`
  + `<ul class="rlg-cards">`
  + CARD("🌙", "Watch when it is evening somewhere", "Tree lightings, markets and parades happen after dark, so new videos come from wherever evening has just fallen. From the United States, Europe's Christmas markets are in full swing during your morning, and American cities fill in from late afternoon on the East Coast through the evening on the West Coast.")
  + CARD("🛏️", "A trip around the world before bed", "A handful of stops on Rally's train makes a good bedtime trip. Every city adds a stamp to the Christmas passport, kids move up from Passenger toward Christmas Legend, and the passport is still there the next night.")
  + CARD("🗺️", "Turn it into a geography lesson", "Spin to a country, find it together on a paper map, learn how to say Merry Christmas there, then watch what Christmas looks like in that city. Teachers can pair it with our <a href=\"/for-educators\">free train lesson plans</a>.")
  + CARD("🎄", "Let the kids pick the outings", "Watch a few previews together, let the kids choose what they want to see in person, and add those events to your Christmas plan. If what they love is far away, look for one close to home with the guides at the bottom of this page.")
  + CARD("⏰", "Come back every day", "The globe looks different every time you open it. Press Remind me every day or bookmark the page, and on December 24 watch Rally deliver presents around the world.")
  + `</ul></section>`;
/* The one block of internal links, at the end: the hubs only (Christmas events, Christmas trains in the US and in
   Europe first, as Matt asked), no city or country lists. It keeps the page's own card styling (#rlg-ctas, .shop). */
const HUB = (href, t, d, shop) => `<a href="${href}"${shop ? ' class="shop"' : ""}><b>${t}</b>${d}</a>`;
export const LIVE_HUBS_HTML = `<section id="rlg-hubs" class="rlg-x rlg-x--top" aria-labelledby="rlg-hubs-h">`
  + `<style id="rlg-hubs-css">/* Dec 12 2026, Matt: "fix this gap": the Squarespace block grid kept empty rows (74px) and the section its bottom padding (133px) under the hub cards */.fluid-engine:has(#rlg-hubs){display:block!important}.page-section:has(#rlg-hubs) .content-wrapper{padding-bottom:24px!important}#rlg-hubs{max-width:1240px;margin:48px auto 0;padding:0 16px;box-sizing:border-box}#rlg-hubs>h2,#rlg-hubs>p{max-width:828px;margin-left:auto;margin-right:auto}#rlg-hubs #rlg-ctas{margin:18px auto 0;max-width:1120px;grid-template-columns:repeat(3,minmax(0,1fr))}@media(max-width:900px){#rlg-hubs #rlg-ctas{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){#rlg-hubs #rlg-ctas{grid-template-columns:1fr}}</style>`
  + `<span class="rlg-ey" style="text-align:center">Keep exploring</span>`
  + `<h2 id="rlg-hubs-h" style="text-align:center">Plan your own Christmas outings</h2>`
  + `<p style="text-align:center">Found something your kids loved on the globe? These are the guides we use to plan our own family's Christmas outings.</p>`
  + `<nav id="rlg-ctas" aria-label="Christmas guides from Rally">`
  + HUB("/christmas-events-for-kids", "Christmas events near you", "Tree lightings, light shows, parades and Santa visits, checked against the hosts.")
  + HUB("/christmas-train-rides", "Christmas train rides", "Santa trains and holiday train rides across the United States, with dates and prices.")
  + HUB("/christmas-trains-europe", "Christmas trains in Europe", "Santa trains and Christmas market rides in France, Germany, Austria, Switzerland and Italy.")
  + HUB("/christmas-eve-tracker", "Rally's Christmas Eve Express", "Watch Rally deliver presents around the world, live on December 24.")
  + HUB("/merry-christmas-in-different-languages", "Say Merry Christmas", "Learn to say it in 100+ languages, then find it on the globe.")
  + HUB("/corgi-childrens-book", "The book behind it all", "Rally Takes the Train, the corgi picture book by Kelsey Cecil that inspired Christmas Live.")
  + HUB("/best-christmas-gifts-for-kids", "Best Christmas gifts", "120 picks for ages 1 to 10: trains, books, STEM, art and stocking stuffers.<br><span>See the gift guide →</span>", 1)
  + HUB("/gift-guides/best-christmas-decorations", "Best Christmas decorations", "100+ top-rated picks for every room: trees, lights, wreaths, villages and trains.<br><span>See the decorations guide →</span>", 1)
  + HUB("/list-your-christmas-event", "Running an event?", "List your Christmas event free and get your videos on the live globe.")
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
  ["How does the video player work?", "Videos play full screen, one after another, and carry on from city to city by themselves. Swipe up or use the arrows for the next video, and tap for sound. Under each video you can follow the event on Instagram, press Plan a visit to open that event's page, or press Report this video."],
  ["How does Rally's Christmas passport work?", "Every city you visit adds a stamp, and kids move up from Passenger to Junior Conductor, Conductor, Chief Engineer, World Traveler and Christmas Legend as the stamps add up. The bar shows how many cities you have visited, and tapping a stamp takes you back to that city. Stamps save in your browser on that device."],
  ["Can I share a city with family and friends?", "Yes. Press Share to send a link to any city, or save a story image to post on Instagram, TikTok or Snapchat. You can also press Bookmark this page to come back easily."],
  ["What languages is Christmas Live in?", "Seven: English, French, German, Spanish, Italian, Dutch and Portuguese."],
];
const LIVE_FAQ_CSS = `<style id="rlg-faq-css">#rlg-about .rlg-faq{margin:0 0 10px;border:1px solid #efe3cf;border-radius:14px;background:#fbf6ec;transition:background .2s,box-shadow .2s}#rlg-about .rlg-faq[open]{background:#fff;box-shadow:0 10px 24px -18px rgba(43,38,34,.45)}#rlg-about .rlg-faq summary{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 16px;list-style:none;cursor:pointer;border-radius:14px}#rlg-about .rlg-faq summary::-webkit-details-marker{display:none}#rlg-about .rlg-faq summary h3{margin:0;font-family:Fraunces,Georgia,serif;font-size:1.1rem;font-weight:600;line-height:1.35;color:#2b2622}#rlg-about .rlg-faq summary:hover h3{color:#b8443a}#rlg-about .rlg-faq summary:after{content:"+";flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#b8443a;color:#fff;font:800 1.15rem/1 Nunito,system-ui,sans-serif;transition:transform .2s}#rlg-about .rlg-faq[open] summary:after{content:"\\2212"}#rlg-about .rlg-faq summary:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}#rlg-about .rlg-faq>p{margin:0;padding:0 16px 16px}#rlg-about h2+style+.rlg-faq{margin-top:16px}@media(prefers-reduced-motion:reduce){#rlg-about .rlg-faq,#rlg-about .rlg-faq summary:after{transition:none}}</style>`;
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
export const LIVE_INTRO_HI = `<style id="rlg-hi-css">#rlg-top .rlg-hi{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:860px;margin:18px auto 4px;padding:0;list-style:none}#rlg-top .rlg-hi a{color:inherit!important;text-decoration:underline;text-decoration-color:#b8443a;text-underline-offset:3px}#rlg-top .rlg-hi a:hover{color:#b8443a!important}#rlg-top .rlg-hi a:focus-visible{outline:3px solid #f2c14e;outline-offset:3px;border-radius:6px}#rlg-top .rlg-hi li{text-align:left;display:inline-flex;align-items:center;gap:8px;margin:0;padding:10px 18px;border-radius:999px;background:#fbf6ec;border:1px solid #efe3cf;color:#0b1530;font:800 .95rem/1.25 Nunito,system-ui,sans-serif;box-shadow:0 8px 18px -16px rgba(43,38,34,.6)}@media(max-width:600px){#rlg-top .rlg-hi{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:14px 0 4px}#rlg-top .rlg-hi li{padding:9px 12px;justify-content:center;text-align:center;border-radius:16px;font-size:.86rem}}</style>`
  + `<ul class="rlg-hi" aria-label="What you can do on Christmas Live">`
  + `<li>Preview events before you go</li>`
  + `<li>Watch from home as it happens</li>`
  + `<li>Explore the world on Christmas Eve</li>`
  + `<li><a href="#rlg-story">Built by parents, kid safe</a></li>`
  + `</ul>`;
export function liveIntro(html) {
  const out = String(html);
  if (out.includes(LIVE_INTRO_P)) return out;
  return out.replace(/(<header id="rlg-top">\s*<h1>[\s\S]*?<\/h1>\s*)<p>[\s\S]*?<\/p>/, (m, head) => head + LIVE_INTRO_P + LIVE_INTRO_HI);
}
/* Dec 12 2026, Matt: "update the SEO title and description for this page based on what is going to get the best results
   and what it is". Title (60 characters) keeps the words people search ("watch Christmas live around the world") and the
   page's H1, and adds who it is for. Description (151) says what it is: preview before you go, watch from home, what
   you see, built by parents, free. Set here so <title>, og, twitter and itemprop all match; Squarespace's own SEO
   fields should say the same. */
export const LIVE_SEO_TITLE = "Watch Christmas Live Around the World (2026) | Free for Kids";
export const LIVE_SEO_DESC = "Preview Christmas events before you go or watch from home: tree lightings, markets, parades and Santa visits worldwide. Built by parents. Free, no app.";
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
  // 3. under the globe: the story, the trust list, How the globe works, then the glance
  const top = LIVE_TOP_HTML + glance;
  if (ctas > 0) out = out.slice(0, ctas) + top + out.slice(ctas);
  else out = out.replace(LIVE_BELOW_HTML, top + LIVE_BELOW_HTML);
  // 3b. the Audible and Prime cards (LIVE_AD_HTML), moved from the top of the page: between Matt's story and the rest
  if (!out.includes('id="rtt-live-ad"')) {
    const st = out.indexOf('<section id="rlg-story"'), se = st > 0 ? out.indexOf("</section>", st) : -1;
    if (se > 0) out = out.slice(0, se + 10) + '<div class="rlg-adwrap" style="max-width:860px;margin:48px auto 0;padding:0 16px;box-sizing:border-box"><style>.rlg-adwrap aside.rtt-ad--lf{margin:0 auto}</style>' + LIVE_AD_HTML + "</div>" + out.slice(se + 10);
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
      sec = sec.replace(/(<h2 id="rlg-about-h">[\s\S]*?<\/h2>)/, "$1" + LIVE_FAQ_CSS);
      out = out.slice(0, a) + sec + out.slice(ae);
    }
  }
  // 5. the hub links close the page, after the questions (or after the tips if the questions are gone)
  const ab = out.indexOf('<section id="rlg-about"');
  const at = ab > 0 ? out.indexOf("</section>", ab) : out.indexOf("</section>", out.indexOf('<section id="rlg-now"'));
  if (at > 0) out = out.slice(0, at + 10) + LIVE_HUBS_HTML + out.slice(at + 10);
  // 6. the schema: the FAQPage loses the same two questions and gets the same answer fix, and the ItemLists of the two
  //    removed city lists (#glowing, "Cities with Christmas videos on the globe", and #cities, "Christmas around the
  //    world, city by city") go with every reference to them, so the markup matches the page
  out = out.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (all, o, js, c) => {
    if (!js.includes('"FAQPage"') && !js.includes("#glowing") && !js.includes("#cities")) return all;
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
    return hit ? o + JSON.stringify(J).replace(/<\//g, "<\\/") + c : all;
  });
  return out;
}
