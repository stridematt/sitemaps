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
  return { list, by };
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
  if (!G || out.includes('class="rtt-golive"')) return out;
  // English pages only (the card's words), and only a city page (its agenda names the city) or an event page
  const ev = out.includes('id="rvx"');
  if (!/<html[^>]*\blang="en/i.test(out.slice(0, 3000))) return out;
  if (!ev && !/class="rtt-ag\b[^"]*"[^>]*data-city="/.test(out)) return out;   // city pages and their today-and-this-weekend pages
  const q = Object.assign(pagePlace(out, path), extra || {}), L = liveFor(G, q); if (!L) return out;
  out = liveLinks(out, L, G);
  const card = liveCardHtml(L, q.name || (L.near ? "" : L.city), ev ? "event_top" : /\/this-weekend\/?$/.test(path) ? "today_top" : "city_top");
  let k = -1;
  if (ev) { const m = out.search(/<p class="rvx-micro"[^>]*>/); if (m > 0) { const e = out.indexOf("</p>", m); if (e > 0) k = e + 4; } }
  else { const m = out.search(/<p class="rtt-post__lede"[^>]*>/); if (m > 0) { const e = out.indexOf("</p>", m); if (e > 0) k = e + 4; } }
  if (k < 0 && !ev) { const m = out.search(/<p class="rtt-ag__sum"[^>]*>/); if (m > 0) { const e = out.indexOf("</p>", m); if (e > 0) k = e + 4; } }   // a today-and-this-weekend page
  if (k > 0) out = out.slice(0, k) + card + out.slice(k);
  const hd = out.indexOf("</head>"); if (hd > 0) out = out.slice(0, hd) + LIVE_CSS + out.slice(hd);
  const b = out.lastIndexOf("</body>"); if (b > 0) out = out.slice(0, b) + LIVE_CLICK_JS + out.slice(b);
  return out;
}
