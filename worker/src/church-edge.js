// Church pages from the database (Dec 4 2026). /churches/<slug> is rebuilt at the edge from D1 (ce_* tables) and the
// Squarespace page keeps only the site chrome around it. The page's CSS and JS are shared files (/rtt/s/<hash>.css|js,
// cached for a year), so each church's HTML holds just its own content and its JSON-LD. One template, any number of
// churches: adding a church is adding rows, not building a page.
//
// Safety: a church is rendered here only when ce_churches.design = 'edge1' (or the URL carries ?rtt-edge=1 for a
// preview, which is served noindex). Anything that goes wrong, or a page without the expected markup, returns the
// original Squarespace page untouched.
import { renderChurch, renderPending, CHURCH_CSS, CHURCH_JS, fm, hav, miles } from "./church-page.js";
import { churchFromPage, CHURCH_PATH } from "./eve-from-page.js";
import { withVideos } from "./church-videos.js";

export const EDGE_DESIGN = "edge1";
export const EVE = "2026-12-24";
const SEASON = 2026;
export const TZ_LABEL = {
  "America/New_York": "Eastern", "America/Chicago": "Central", "America/Denver": "Mountain", "America/Phoenix": "Mountain",
  "America/Los_Angeles": "Pacific", "America/Anchorage": "Alaska", "Pacific/Honolulu": "Hawaii",
  "America/Detroit": "Eastern", "America/Indiana/Indianapolis": "Eastern", "America/Boise": "Mountain",
};
const DENOMINATION = {
  episcopal: "Episcopal", anglican: "Anglican", catholic: "Catholic", presbyterian: "Presbyterian", methodist: "Methodist",
  baptist: "Baptist", lutheran: "Lutheran", orthodox: "Orthodox", pentecostal: "Pentecostal", nondenominational: "Nondenominational",
  "non-denominational": "Nondenominational", "church-of-christ": "Church of Christ", evangelical: "Evangelical",
};

// The hierarchy above a church, built from ce_cities (region, country) so every city gets it without a per-church list:
// hub > United States > state > city. The state page is /christmas-eve-services/<state-name>. Outside the US only the hub and the city are listed.
export const US_STATES = { AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut", DE: "Delaware", DC: "District of Columbia", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming" };
export function crumbsFor(city) {
  const out = [{ name: "Christmas Eve services", path: "/christmas-eve-services-near-me" }];
  if (!city.country || city.country === "US") {
    out.push({ name: "United States", path: "/christmas-eve-services/united-states" });
    const st = US_STATES[city.region];
    if (st) out.push({ name: st, path: "/christmas-eve-services/" + st.toLowerCase().replace(/ /g, "-") });
  }
  out.push({ name: city.name, path: city.guide_path });
  return out;
}
// The Christmas events nearest a church (city profile events carry lat/lng): each church gets its own three, not the city's first three.
export function nearestEvents(events, ch, n = 3) {
  const list = events || [];
  if (!list.some((e) => e.lat != null)) return list;
  return list.filter((e) => e.lat != null && e.lng != null)
    .map((e) => Object.assign({}, e, { km: hav({ lat: ch.lat, lng: ch.lng }, { lat: e.lat, lng: e.lng }) })).sort((a, b) => a.km - b.km).slice(0, n)
    .map((e) => { const o = Object.assign({}, e); delete o.lat; delete o.lng; delete o.km; return o; });
}

async function sha24(text) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(d)].slice(0, 12).map((x) => x.toString(16).padStart(2, "0")).join("");
}
const SEEN = new Set();
// The two shared files, named by their content. Same KV store and URL prefix as the other page files (serveAsset).
export async function churchAssets(kv) {
  const css = await sha24(CHURCH_CSS), js = await sha24(CHURCH_JS);
  const out = { css: "/rtt/s/" + css + ".css", js: "/rtt/s/" + js + ".js" };
  if (!kv) return null;
  for (const [k, v] of [[css + ".css", CHURCH_CSS], [js + ".js", CHURCH_JS]]) {
    if (SEEN.has(k)) continue;
    try {
      if ((await kv.get(k, { cacheTtl: 3600 })) === null) await kv.put(k, v, { expirationTtl: 60 * 60 * 24 * 45 });
      SEEN.add(k);
    } catch (e) { console.log("church asset", k, e && e.message); return null; }
  }
  return out;
}

// UTC offset (minutes) of an IANA zone on a date, from Intl (no zone tables to keep).
export function tzOffsetMinutes(tz, dateStr) {
  const d = new Date(dateStr + "T12:00:00Z");
  const p = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "longOffset" }).formatToParts(d).find((x) => x.type === "timeZoneName");
  const m = p && /GMT([+-])(\d{2}):?(\d{2})?/.exec(p.value);
  if (!m) return 0;
  return (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3] || 0));
}
const offsetStr = (min) => (min < 0 ? "-" : "+") + String(Math.floor(Math.abs(min) / 60)).padStart(2, "0") + ":" + String(Math.abs(min) % 60).padStart(2, "0");
const langName = (code) => { try { return new Intl.DisplayNames(["en"], { type: "language" }).of(code) || code; } catch (e) { return code; } };
const hostLabel = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return "the church's website"; } };
const parseJson = (t) => { try { return t ? JSON.parse(t) : {}; } catch (e) { return {}; } };

// D1 rows -> the renderer's input. Returns null when this church has nothing to show (no verified Dec 24 service).
export async function loadChurchInput(db, churchId, opt = {}) {
  const ch = await db.prepare(
    "SELECT c.*, ci.name AS city_name, ci.guide_path AS guide_path, ci.tz AS city_tz, ci.region AS city_region, ci.country AS city_country FROM ce_churches c JOIN ce_cities ci ON ci.city_id = c.city_id WHERE c.church_id = ?1 AND c.status = 'live'").bind(churchId).first();
  if (!ch || !ch.page_path || ch.lat == null) return null;
  const [svcR, strR, profR, nearR, srcR] = await db.batch([
    db.prepare("SELECT s.*, src.url AS src_url, src.checked_on AS src_checked FROM ce_services s LEFT JOIN ce_sources src ON src.source_id = s.source_id WHERE s.church_id = ?1 AND s.season = ?2 AND s.service_date = ?3 AND s.status = 'live' AND s.verified = 1 AND s.start_time IS NOT NULL ORDER BY s.start_time").bind(churchId, SEASON, EVE),
    db.prepare("SELECT * FROM ce_streams WHERE church_id = ?1 ORDER BY christmas_eve_confirmed DESC, stream_id LIMIT 1").bind(churchId),
    db.prepare("SELECT profile_id, json FROM ce_profiles WHERE profile_id IN (?1, ?2)").bind(churchId, "city:" + ch.city_id),
    db.prepare("SELECT c.church_id, c.name, c.lat, c.lng, c.page_path, group_concat(s.start_time) AS times FROM ce_churches c JOIN ce_services s ON s.church_id = c.church_id AND s.season = ?4 AND s.status = 'live' AND s.verified = 1 AND s.service_date = ?3 AND s.start_time IS NOT NULL WHERE c.city_id = ?1 AND c.church_id <> ?2 AND c.status = 'live' AND c.indexable = 1 AND c.page_path IS NOT NULL AND c.lat IS NOT NULL GROUP BY c.church_id").bind(ch.city_id, churchId, EVE, SEASON),
    db.prepare("SELECT url, checked_on FROM ce_sources WHERE church_id = ?1 AND kind IN ('church_site','church_calendar') ORDER BY checked_on DESC LIMIT 1").bind(churchId),
  ]);
  const rows = svcR.results || [];
  // a church that has not posted this year's times yet: only when asked for (opt.pending), so the page can say so honestly
  if (!rows.length && !opt.pending) return null;
  const profiles = {}; for (const r of profR.results || []) profiles[r.profile_id] = parseJson(r.json);
  const cityP = profiles["city:" + ch.city_id] || {}, churchP = profiles[churchId] || {};
  const tz = ch.city_tz || "America/New_York", off = tzOffsetMinutes(tz, EVE);
  const checked = rows.map((r) => r.verified_on || r.src_checked).filter(Boolean).sort().pop() || ch.last_verified || EVE.slice(0, 4) + "-12-01";
  const eng = (c) => !c || c === "en";
  const services = rows.map((r) => ({
    date: r.service_date, time: r.start_time, end: r.end_time || undefined,
    name: r.title || (r.candlelight ? "Candlelight service" : r.family ? "Family service" : "Christmas Eve service"),
    tags: [r.family ? "family" : "", r.candlelight ? "candlelight" : "", r.communion ? "communion" : "", r.kind || ""].filter(Boolean),
    note: r.venue_note || "", lang: eng(r.language) ? undefined : langName(r.language), online: !!r.online,
  }));
  const langs = ["English"].concat([...new Set(services.map((s) => s.lang).filter(Boolean))]);
  const src = srcR.results && srcR.results[0];
  const site = ch.website || (src && src.url) || "";
  const stream = strR.results && strR.results[0];
  const prof = Object.assign({
    city_id: ch.city_id, city_name: ch.city_name, city_path: ch.guide_path,
    tradition: DENOMINATION[ch.denomination] || (ch.denomination ? ch.denomination.replace(/\b\w/g, (m) => m.toUpperCase()) : "Christian"),
    area: ch.area || ch.locality, tzid: tz, tz_label: TZ_LABEL[tz] || tz.split("/").pop().replace(/_/g, " "), tz_hours: off / 60, tz_offset: offsetStr(off),
    languages: langs, church_page: site, website_label: hostLabel(site), transit: "",
    nearby_events: churchP.nearby_events || nearestEvents(cityP.events, ch), crumbs: crumbsFor({ name: cityP.crumb_name || ch.city_name, guide_path: ch.guide_path, region: ch.city_region, country: ch.city_country }).concat((cityP.boroughs || {})[ch.locality] ? [(cityP.boroughs || {})[ch.locality]] : []), trains: churchP.trains || cityP.trains || [], hubs: churchP.hubs || cityP.hubs || [],
  }, cityP.defaults || {}, churchP);
  if (!prof.stream && stream && (stream.channel_id || stream.channel_url)) {
    prof.stream = {
      channel_id: stream.channel_id || "", channel_url: stream.channel_url || "", videos_url: stream.channel_url || "",
      services: [], basis: stream.christmas_eve_confirmed ? ch.name + " says it will stream Christmas Eve." : "",
      regular: stream.streams_live ? ch.name + " streams its regular services live." : "",
    };
    if (!stream.channel_id) delete prof.stream.channel_id;
  }
  if (prof.stream && !prof.stream.channel_id) delete prof.stream.channel_id;
  if (prof.stream && stream && stream.channel_name) prof.stream.channel_name = stream.channel_name;
  // videos the page can play in place. Kept out of the batch above so a database without the table yet still renders the page.
  try {
    const vr = await db.prepare("SELECT video_id, title, description, published_at, duration_sec, kind, christmas_year, note FROM ce_videos WHERE church_id = ?1 AND status = 'live' ORDER BY rank, published_at DESC LIMIT 6").bind(churchId).all();
    prof.videos = (vr.results || []).map((v) => ({ id: v.video_id, title: v.title, description: v.description || "", published: v.published_at, seconds: v.duration_sec, kind: v.kind, year: v.christmas_year, note: v.note || "" }));
  } catch (e) { prof.videos = []; }
  const near = (nearR.results || []).map((n) => ({
    slug: n.church_id, name: n.name, page: n.page_path, km: hav({ lat: ch.lat, lng: ch.lng }, { lat: n.lat, lng: n.lng }),
    times: String(n.times).split(",").sort().map(fm),
  })).sort((a, b) => a.km - b.km).slice(0, 3);
  return {
    churchId, prof, checked, near,
    ch: { name: ch.name, short_name: ch.short_name, phone: ch.phone || undefined, street: ch.street, locality: ch.locality, region: ch.region, postal: ch.postal_code, lat: ch.lat, lng: ch.lng, slug: churchId },
    ov: { services },
    design: ch.design,
  };
}

// The rendered content for one church: { block, head, svc } or null. Cached at the edge for 5 minutes.
export async function renderChurchPage(env, churchId, opt = {}) {
  const input = withVideos(await loadChurchInput(env.EVENTS_DB, churchId, { pending: true }));
  if (!input) return null;
  const assets = await churchAssets(env.RTT_ASSETS);
  // no confirmed times this year: the same design, saying so, and never indexed (see churchLayer)
  if (!input.ov.services.length) { const p = renderPending(Object.assign(input, { assets })); return { block: p.block, head: p.head, svc: 0, h1: p.h1, design: input.design, inline: !assets, pending: true }; }
  const r = renderChurch(Object.assign(input, { assets }));
  return { block: r.block, head: r.head, svc: r.svc, h1: r.h1, design: input.design, inline: !assets };
}

const attrEsc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
// Put the rendered content into the Squarespace page. Returns null (caller keeps the original) when the markup is not the shape we expect.
export function applyChurchPage(html, r, xh) {
  const open = /<div class="blog-item-content e-content"[^>]*>/.exec(html);
  if (!open) return null;
  const startAt = open.index + open[0].length;
  const comments = html.indexOf('<section class="blog-item-comments">', startAt);
  if (comments < 0) return null;
  const closeAt = html.lastIndexOf("</div>", comments);
  if (closeAt < startAt || html.slice(closeAt + 6, comments).trim() !== "") return null;
  // The night-sky banner (and the live-stream strip) is drawn by a style and a script that sit inside the old Squarespace item body, which is replaced here:
  // carry them over, with a hidden .cev2 .ch marker that the script looks for before it adds body.xh-cev
  const oldBody = html.slice(startAt, closeAt);
  const xhCss = /<style id="rtt-xh-css"[^>]*>[\s\S]*?<\/style>/.exec(oldBody), xhJs = /<script id="rtt-xh-js-cev"[^>]*>[\s\S]*?<\/script>/.exec(oldBody);
  const code = xhCss && xhJs ? xhCss[0].replace(/^<style[^>]*>/, '<style id="rtt-xh-css">') + xhJs[0].replace(/^<script[^>]*>/, '<script id="rtt-xh-js-cev">') : (xh || "");
  // the script starts only when its page marker exists (.cev2.c2q on city guides, .cev2 .ch on the old church items): it is pointed at this page's own .cp card instead
  const banner = code.replace(/'\.cev2(?:\.c2q| \.ch)'/g, "'.cp'");
  // The site-wide footer schema carries VideoObject nodes for the book's own videos. Those videos are not on a church page, so on
  // these pages they are removed (only top-level VideoObject nodes of other blocks, and bare references to them): the page's
  // video schema is then exactly the videos a visitor can play here.
  const noSiteVideos = (seg) => seg.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, j, c) => {
    if (j.indexOf("VideoObject") < 0) return m;
    try {
      const d = JSON.parse(j), g = d && d["@graph"];
      if (!Array.isArray(g)) return m;
      const ids = new Set(g.filter((n) => n && n["@type"] === "VideoObject" && n["@id"]).map((n) => n["@id"]));
      if (!g.some((n) => n && n["@type"] === "VideoObject")) return m;
      const isRef = (v) => v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === 1 && ids.has(v["@id"]);
      const clean = (v) => Array.isArray(v) ? v.filter((x) => !isRef(x)).map(clean) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).filter(([, x]) => !isRef(x) && !(Array.isArray(x) && x.length && x.every(isRef))).map(([k, x]) => [k, clean(x)])) : v;
      d["@graph"] = g.filter((n) => !(n && n["@type"] === "VideoObject")).map(clean);
      return a + JSON.stringify(d).replace(/</g, "\\u003c") + c;
    } catch (e) { return m; }
  });
  let out = noSiteVideos(html.slice(0, startAt)) + r.block + banner + noSiteVideos(html.slice(closeAt));
  out = dropPostHeader(out, r.h1);
  const setMeta = (re, build) => { out = out.replace(re, build); };
  setMeta(/<title>[^<]*<\/title>/, () => "<title>" + attrEsc(r.head.title).replace(/&quot;/g, '"') + "</title>");
  setMeta(/(<meta\s+name="description"\s+content=")[^"]*(")/i, (m, a, b) => a + attrEsc(r.head.description) + b);
  setMeta(/(<meta\s+property="og:title"\s+content=")[^"]*(")/i, (m, a, b) => a + attrEsc(r.head.title) + b);
  setMeta(/(<meta\s+property="og:description"\s+content=")[^"]*(")/i, (m, a, b) => a + attrEsc(r.head.description) + b);
  setMeta(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/i, (m, a, b) => a + attrEsc(r.head.title) + b);
  setMeta(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/i, (m, a, b) => a + attrEsc(r.head.description) + b);
  setMeta(/(<link\s+rel="canonical"\s+href=")[^"]*(")/i, (m, a, b) => a + attrEsc(r.head.canonical) + b);
  // a share image: replace the page's own, or add one (church pages had none, so the large card had no picture)
  if (r.head.image) {
    out = out.replace(/<meta\s+(property="og:image(?::[a-z]+)?"|name="twitter:image(?::[a-z]+)?"|itemprop="image")\s+content="[^"]*"\s*\/?>/gi, "");
    out = out.replace(/<\/title>/, () => '</title><meta property="og:image" content="' + attrEsc(r.head.image) + '"><meta name="twitter:image" content="' + attrEsc(r.head.image) + '">');
  }
  return out;
}

// The Squarespace post header (its own title and the "Nov 20 / Written by" line) and the Previous / Next footer are removed: the page has its own h1 and
// says the date from its data. Squarespace's BlogPosting JSON-LD (author, published date of the post) is dropped too,
// because this page's own graph (WebPage, Church, Events) describes it. Each step leaves the page alone if the markup differs.
export function dropPostHeader(html, h1) {
  const start = html.indexOf('<div class="blog-item-top-wrapper">');
  if (start >= 0) {
    let depth = 0, end = -1;
    const re = /<div\b|<\/div>/g; re.lastIndex = start;
    for (let m; (m = re.exec(html)); ) {
      depth += m[0] === "</div>" ? -1 : 1;
      if (depth === 0) { end = m.index + 6; break; }
    }
    const seg = end > 0 ? html.slice(start, end) : "";
    if (seg && seg.includes('<h1 class="entry-title') && !seg.includes("blog-item-content")) {
      // keep the site's night-sky banner (the same header the city guides carry) with this page's own title in it; the date and author line go
      const bannerH1 = h1 ? '<div class="blog-item-top-wrapper"><div class="blog-item-title"><h1 class="entry-title entry-title--large p-name" itemprop="headline" data-content-field="title">' + attrEsc(h1).replace(/&quot;/g, '"') + "</h1></div></div>" : "";
      html = html.slice(0, start) + bannerH1 + html.slice(end);
    }
  }
  html = html.replace(/<script type="application\/ld\+json">(\{[\s\S]*?\})<\/script>/g, (all, j) => {
    try { const o = JSON.parse(j); return o && o["@type"] === "Article" && o.author ? "" : all; } catch (e) { return all; }
  });
  // the blog's Previous / Next links at the foot of the post (they pointed at the next two churches in the list, with the post titles): the page links its own nearby churches
  html = html.replace(/<section\s+id="itemPagination"[\s\S]*?<\/section>/, "");
  // full-width post, so the page's own layout (max 900 px, centred) is not squeezed into the narrow blog column
  return html.replace('data-content-width="narrow"', 'data-content-width="full"').replace("--blog-item-custom-width: 60%;", "--blog-item-custom-width: 100%;");
}

// The banner's style and script are not stored per church: they are read from the New York City guide page (which carries the same banner), kept for six hours,
// and the last good copy is used if that page cannot be read
const XH_SRC = "/christmas-eve-services/new-york-ny";
export let bannerNote = "";
export async function bannerCode(du, cache, ctx) {
  bannerNote = "none";
  const key = "https://rtt-church.internal/xh-banner?v=1", lastKey = "https://rtt-church.internal/xh-banner?v=last";
  try { const hit = cache && await cache.match(key); if (hit) { bannerNote = "cache"; return await hit.text(); } } catch (e) { }
  try {
    const res = await fetch(new URL(XH_SRC, du.origin).href, { headers: { "x-rtt-raw": "1", "user-agent": "Mozilla/5.0 (compatible; RallyTakesTheTrain-edge/1.0; +https://www.rallytakesthetrain.com)", accept: "text/html" } });
    const t = res.ok ? await res.text() : "";
    bannerNote = "fetch " + res.status + " " + t.length;
    const css = /<style id="rtt-xh-css"[^>]*>[\s\S]*?<\/style>/.exec(t), js = /<script id="rtt-xh-js-cev"[^>]*>([\s\S]*?)<\/script>/.exec(t);
    if (css && js) {
      // Cloudflare's Rocket Loader rewrites the script's type in that response; it is written back as a plain script
      const code = css[0].replace(/^<style[^>]*>/, '<style id="rtt-xh-css">') + '<script id="rtt-xh-js-cev">' + js[1] + "</script>";
      if (cache && ctx) {
        ctx.waitUntil(cache.put(key, new Response(code, { headers: { "cache-control": "public, max-age=21600" } })).catch(() => { }));
        ctx.waitUntil(cache.put(lastKey, new Response(code, { headers: { "cache-control": "public, max-age=2592000" } })).catch(() => { }));
      }
      return code;
    }
  } catch (e) { bannerNote = "error " + (e && e.message); console.log("banner code", e && e.message); }
  try { const hit = cache && await cache.match(lastKey); if (hit) return await hit.text(); } catch (e) { }
  return "";
}
const CACHE_TTL = 300;
// The pipeline entry: html is the Squarespace page; returns { html, how } (how: edge | page-edge | skip | error).
// A church the database does not build is read from its own page body and rendered in the same design (eve-from-page.js).
export async function churchLayer(html, du, env, ctx, version) {
  const r = await dbChurchLayer(html, du, env, ctx, version);
  const m = CHURCH_PATH.exec(du.pathname);
  if (!m || r.how !== "skip" || du.searchParams.get("rtt-old") === "1") return r;
  try {
    const p = await churchFromPage(html, m[2], env, m[1]);
    if (!p) return r;
    let cache = null; try { cache = caches.default; } catch (e) { }
    const out = applyChurchPage(html, p, await bannerCode(du, cache, ctx));
    return out ? { html: out, how: "page-edge" } : r;
  } catch (e) { console.log("church from page", m[2], e && e.message); return r; }
}
async function dbChurchLayer(html, du, env, ctx, version) {
  const m = /^\/churches\/([a-z0-9-]+)\/?$/.exec(du.pathname);
  if (!m || !env || !env.EVENTS_DB) return { html, how: "skip" };
  const id = m[1], preview = du.searchParams.get("rtt-edge") === "1";
  const key = "https://rtt-church.internal/" + id + "?v=" + (version || "dev"), lastKey = "https://rtt-church.internal/" + id + "?v=last";
  let cache = null; try { cache = caches.default; } catch (e) { }
  // D1 and the first request after a deploy occasionally throw: every database step is tried twice before the page falls back
  const twice = async (fn) => { try { return await fn(); } catch (e) { console.log("church step retry", id, e && e.message); await new Promise((z) => setTimeout(z, 200)); return await fn(); } };
  let hidden = false;
  try {
    if (!preview) {
      const row = await twice(() => env.EVENTS_DB.prepare("SELECT design, indexable FROM ce_churches WHERE church_id = ?1 AND status = 'live'").bind(id).first());
      if (!row || row.design !== EDGE_DESIGN) return { html, how: "skip" };
      // a new page waits for review: built from the database like any other, but served noindex until indexable = 1
      if (row.indexable === 0) hidden = true;
    }
    let r = null;
    try { const hit = !preview && cache && await cache.match(key); if (hit) r = await hit.json(); } catch (e) { }
    if (!r) {
      r = await twice(() => renderChurchPage(env, id));
      if (!r) return { html, how: "skip" };
      if (!preview && cache && ctx) ctx.waitUntil(Promise.all([cache.put(key, new Response(JSON.stringify(r), { headers: { "cache-control": "public, max-age=" + CACHE_TTL } })), cache.put(lastKey, new Response(JSON.stringify(r), { headers: { "cache-control": "public, max-age=86400" } }))]).catch(() => { }));
    }
    if (r.pending) hidden = true;   // no confirmed times yet: served, never indexed
    const out = applyChurchPage(html, r, await bannerCode(du, cache, ctx));
    if (!out) return { html, how: "skip" };
    return { html: out, how: preview ? "edge-preview" : r.pending ? "edge-pending" : hidden ? "edge-review" : "edge", preview: preview || hidden };
  } catch (e) {
    console.log("church layer", id, e && e.message);
    const err = String(e && e.message || e).replace(/[^\x20-\x7e]/g, "?").slice(0, 120);
    // the last good copy of this church's database page (up to a day old) beats the old Squarespace page
    try { const hit = !preview && cache && await cache.match(lastKey); if (hit) { const r = await hit.json(); const out = applyChurchPage(html, r, await bannerCode(du, cache, ctx)); if (out) return { html: out, how: "edge-stale", err, preview: hidden }; } } catch (e2) { }
    return { html, how: "error", err };
  }
}
