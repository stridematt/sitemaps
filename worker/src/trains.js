import { FHDN_RIDES, fhdnLink } from "./fhdn.js";
import { trSheet, trSheetHero } from "./trainsheet.js";
import { MUSEUM_XMAS } from "./museum-xmas.js";
import { getGlobe, liveFor } from "./livelink.js";
import { XN_Z3 } from "./hubsearch.js";
import { BK_TRACK } from "./bktrack.js";
import { TR_NIGHT_CSS, TR_NIGHT_SCENE, TR_NIGHT_STILL, TR_NIGHT_STAMP, TR_NIGHT_ICONS, TR_NIGHT_JS } from "./trains-night.js";
import { sharedRows } from "./dbcache.js";
import { adSpot } from "./adspot.js";
// Christmas trains (Dec 1 2026): one dataset for every Christmas train page on the site.
//
// Source of truth: tools/trains/trains.json (built from the 50 state guides by tools/trains/build_trains.py every 3 hours),
// read from GitHub like live.json, with the D1 tables rtt_trains / rtt_train_runs layered on top when they exist (a ride
// marked sold out or hidden in D1 wins). Every count on a train page comes from here.
//
// Pages:
//   /blog/christmas-train-ride-<state>              state guide: the city-page format on top of the Squarespace post
//   /christmas-train-rides/<state>/this-weekend     Christmas trains running today and this weekend in a state (built here)
//   /christmas-train-rides/<state>/<ride>           a ride without an event page (built here)
//   /christmas-events/<event>                       a ride's event page: train facts, nearby trains, train structured data
//   /christmas-train-rides                          the hub: live counts, running this weekend, trains near you
//   /christmas-events-for-kids                      the kids' events page: Christmas trains this weekend and Watch live
//   /christmas-events/<city> (city pages)           "Christmas trains near <city>"
//   /christmas-train-rides/near.json                nearest rides to the visitor (Cloudflare location, no permission prompt)
//   /sitemap-train-pages.xml                        the pages built here, listed in the sitemap index
//
// Never breaks a page: every layer returns the page unchanged on any error.

var TR_SITE = "https://www.rallytakesthetrain.com";
var TR_HUB = "/christmas-train-rides";
var TR_SOURCES = [
  "https://raw.githubusercontent.com/stridematt/sitemaps/main/tools/trains/trains.json",
  "https://sitemaps.rallytakesthetrain.com/tools/trains/trains.json"
];
var TR_SAVED = "https://rtt-hreflang.internal/trains.json";
var TR_REFRESH = 5 * 60 * 1e3;
var TR_SITEMAP = "/sitemap-train-pages.xml";
var TR_YEAR = 2026;
var TR_STATE_NAMES = { AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut", DE: "Delaware", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming" };
var trState = { data: null, text: null, at: 0, refreshing: null, ix: null, db: null, dbAt: 0 };

/* ---------- data ---------- */
function trRefresh(ctx) {
  if (trState.refreshing) return trState.refreshing;
  trState.refreshing = (async () => {
    try {
      let text = null, fresh = false;
      for (const src of TR_SOURCES) {
        try { const r = await fetch(src, { cf: { cacheTtl: 300, cacheEverything: true } }); if (r.ok) { text = await r.text(); fresh = true; break; } } catch (e) { }
      }
      if (!text) { try { const r = await caches.default.match(TR_SAVED); if (r) text = await r.text(); } catch (e) { } }
      if (text && text !== trState.text) {
        const d = JSON.parse(text);
        if (d && d.trains && d.trains.length) {
          trState.data = d; trState.text = text; trState.ix = null;
          if (fresh && ctx) ctx.waitUntil(caches.default.put(TR_SAVED, new Response(text, { headers: { "cache-control": "public, max-age=2592000" } })).catch(() => { }));
        }
      }
    } catch (e) { } finally { trState.at = Date.now(); trState.refreshing = null; }
  })();
  return trState.refreshing;
}
// D1 overlay (rtt_trains): sold out, few left, hidden, ticket link and prices as updated in the database. Ten minutes.
async function trDb(env, ctx) {
  if (!env || !env.EVENTS_DB) return null;
  if (trState.db !== undefined && Date.now() - trState.dbAt < 10 * 60 * 1e3) return trState.db;
  const SQL = [
    `SELECT train_id, status, sold_out, few_left, ticket_url, price_low, price_high, event_slug FROM rtt_trains WHERE season=?`,
    `SELECT train_id, run_date, run_time, sold_out FROM rtt_train_departures WHERE season=? ORDER BY train_id, run_date, run_time`,
    `SELECT train_id, ord, label, price, note FROM rtt_train_offers WHERE season=? ORDER BY train_id, ord`,
    `SELECT train_id, source_url, checked_at, fee_note, minutes FROM rtt_train_schedule WHERE season=?`];
  const q = (sql) => env.EVENTS_DB.prepare(sql).bind(TR_YEAR).all().then((r) => r.results || []).catch(() => []);
  try {
    // Dec 6 2026: one shared copy in KV for every copy of the Worker (src/dbcache.js), refreshed every 5 minutes; the
    // departures alone were read about 60,000 times a day. A query that fails is not shared; the old per-copy path runs.
    let all;
    try {
      all = await sharedRows(env, `trains:${TR_YEAR}`, 5 * 60 * 1e3,
        () => Promise.all(SQL.map((s) => env.EVENTS_DB.prepare(s).bind(TR_YEAR).all().then((r) => r.results || []))));
    } catch (e) { all = await Promise.all(SQL.map(q)); }
    const [rows, deps, offs, meta] = all;
    const m = new Map(); for (const x of rows) m.set(x.train_id, x);
    // every departure from the train database: { train_id: { sched: { date: [times] }, sold: [dates] } }
    m.sched = new Map();
    for (const x of deps) {
      let s = m.sched.get(x.train_id); if (!s) m.sched.set(x.train_id, s = { sched: {}, sold: new Set() });
      (s.sched[x.run_date] = s.sched[x.run_date] || []); if (x.run_time) s.sched[x.run_date].push(x.run_time);
      if (x.sold_out) s.sold.add(x.run_date);
    }
    m.tiers = new Map(); for (const x of offs) { if (!m.tiers.has(x.train_id)) m.tiers.set(x.train_id, []); m.tiers.get(x.train_id).push([x.label, x.price, x.note || ""]); }
    m.meta = new Map(meta.map((x) => [x.train_id, x]));
    trState.db = m.size || m.sched.size || m.tiers.size ? m : null;
  } catch (e) { trState.db = null; }
  trState.dbAt = Date.now();
  return trState.db;
}
async function getTrains(ctx, env) {
  if (!trState.data) await trRefresh(ctx);
  else if (Date.now() - trState.at > TR_REFRESH && ctx) ctx.waitUntil(trRefresh(ctx));
  if (!trState.data) return null;
  const db = await trDb(env, ctx);
  await trFhLoad(env);
  if (!trState.ix || trState.ix.db !== db || trState.ix.fhv !== trFh.v) { trState.ix = trIndex(trState.data, db); trState.ix.fhv = trFh.v; }
  return trState.ix;
}
// Dec 7 2026 (Matt: the Colorado guide offered Book instantly on rides FareHarbor showed no December dates for): a
// railroad can keep its seats off FareHarbor's referral channel (asn=fhdn) while still selling them on its own site.
// The cron checks each FareHarbor ride's calendar through the referral channel, and through the railroad's own channel
// when the referral one has nothing, and keeps the result in KV (tr-fh-avail). A ride is then:
//   fh > 0            seats through Rally's link: Book instantly
//   fh 0, direct > 0  seats only on the railroad's own page: the ride books there (no commission, no Book instantly)
//   fh 0, direct 0    sold out for this season: the 2027 alert gate
// A check older than TR_FH_MAX is ignored, and rides never checked keep the ride data's own status.
var trFh = { v: 0, at: 0, rides: null }, TR_FH_KEY = "tr-fh-avail", TR_FH_MAX = 6 * 36e5, TR_FH_BATCH = 20;
async function trFhLoad(env) {
  if (!env || !env.RTT_ASSETS || Date.now() - trFh.at < 3e5) return;
  trFh.at = Date.now();
  try { const j = await env.RTT_ASSETS.get(TR_FH_KEY, "json"); if (j && j.rides) { const v = j.v || 0; if (v !== trFh.v) { trFh.rides = j.rides; trFh.v = v; } } } catch (e) { }
}
function trFhMonths(day, end) {
  const out = []; let y = +day.slice(0, 4), m = +day.slice(5, 7); const last = (end && end > day ? end : day).slice(0, 7);
  for (let i = 0; i < 3; i++) { const k = `${y}-${String(m).padStart(2, "0")}`; if (k > last) break; out.push([y, m]); m++; if (m > 12) { m = 1; y++; } }
  return out;
}
async function trFhDays(co, item, ym, day, ref, f) {
  const u = `https://fareharbor.com/api/v1/companies/${co}/items/${item}/calendar/${ym[0]}/${String(ym[1]).padStart(2, "0")}/${ref ? "?asn=fhdn&asn-ref=rallytakesthetrain-usd" : ""}`;
  const r = await f(u, { headers: { accept: "application/json" }, cf: { cacheTtl: 300 } });
  if (!r.ok) throw new Error(`fareharbor ${r.status}`);
  const j = await r.json(), out = [];
  for (const w of (j.calendar && j.calendar.weeks) || []) for (const d of w.days || []) if (d.at >= day && d.is_bookable && (d.availabilities || []).some((a) => !a.is_sold_out && !a.is_bookable_only_by_phone)) out.push(d.at);
  return out;
}
async function trFhCheck(t, f, now) {
  const fh = FHDN_RIDES[t.id]; if (!fh) return null;
  const day = trLocal(t.tz, now).day, items = Array.isArray(fh[1]) ? fh[1] : [fh[1]], months = trFhMonths(day, t.end);
  const run = async (ref) => { const s = new Set(); for (const it of items) for (const ym of months) for (const d of await trFhDays(fh[0], it, ym, day, ref, f)) s.add(d); return [...s].sort(); };
  const a = await run(true), b = a.length ? null : await run(false);
  return { at: now, fh: a.length, fh_next: a[0] || null, dir: b ? b.length : null, dir_next: b && b[0] || null };
}
// one batch a cron run: rides in season never checked first, then the oldest checks
async function trFhTick(env, now, f) {
  if (!env || !env.RTT_ASSETS) return null;
  f = f || fetch; now = now || Date.now();
  if (!trState.data) await trRefresh(null);
  if (!trState.data) return null;
  let st = null; try { st = await env.RTT_ASSETS.get(TR_FH_KEY, "json"); } catch (e) { }
  st = st && st.rides ? st : { v: 0, rides: {} };
  const rides = trState.data.trains.filter((t) => !t.dup_of && FHDN_RIDES[t.id] && t.status !== "cancelled" && t.status !== "postponed" && (!t.end || t.end >= trLocal(t.tz, now).day));
  rides.sort((a, b) => ((st.rides[a.id] || {}).at || 0) - ((st.rides[b.id] || {}).at || 0));
  const out = { checked: 0, errors: 0 };
  // Dec 8 2026: the cron run is shared with other jobs and is sometimes cut short, which lost the whole batch (the
  // commission check saw the seat data go 50 to 70 minutes stale), so the results are saved halfway through as well
  const batch = rides.slice(0, TR_FH_BATCH), half = Math.ceil(batch.length / 2);
  for (let i = 0; i < batch.length; i++) {
    const t = batch[i];
    try { const r = await trFhCheck(t, f, now); if (r) { st.rides[t.id] = r; out.checked++; } } catch (e) { out.errors++; }
    if (i + 1 === half && out.checked) { st.v = now; st.at = now; try { await env.RTT_ASSETS.put(TR_FH_KEY, JSON.stringify(st)); } catch (e) { } }
  }
  st.v = now; st.at = now;
  await env.RTT_ASSETS.put(TR_FH_KEY, JSON.stringify(st));
  return out;
}
// Dec 4 2026 (Matt): never post an organizer's phone number or email. Same rules as scrub() in tools/trains/build_trains.py;
// here they also clean the ride cards on the state guides, whose text is stored on Squarespace.
var TR_PH = "(?:1-)?\\(?\\b\\d{3}\\)?[-.\\s]\\d{3}[-.\\s]\\d{4}\\b", TR_EM = "[\\w.+-]+@[\\w-]+\\.[a-z]{2,}";
var TR_SCRUB = [[new RegExp("\\s*\\((?:call )?" + TR_PH + "[^)]*\\)", "g"), ""], [new RegExp("[^.;>]*\\b(?:line|number) is " + TR_PH + "\\.\\s*", "g"), ""],
  [new RegExp("\\b([Cc])all(ing)? " + TR_PH, "g"), (m, c, ing) => `${c}all${ing || ""} the railroad`], [new RegExp(",? at " + TR_PH, "g"), ""], [new RegExp("[:,] " + TR_PH, "g"), ""],
  [new RegExp(TR_PH, "g"), "the railroad's phone line"], [new RegExp(TR_EM, "gi"), "the railroad"]];
function trScrub(v) {
  if (Array.isArray(v)) return v.map(trScrub);
  if (typeof v !== "string" || !/\d{3}[-.\s)]\s?\d{3}[-.\s]\d{4}|@/.test(v)) return v;
  for (const [re, to] of TR_SCRUB) v = v.replace(re, to);
  return v.replace(/ {2,}/g, " ").trim();
}
// the text between tags only, so links and attributes are never touched
function trScrubHtml(h) { return h.replace(/<section class="rtt-pe-ride[\s\S]*?<\/section>/g, (sec) => /\d{3}[-.\s)]\s?\d{3}[-.\s]\d{4}|@/.test(sec) ? sec.replace(/>([^<]+)</g, (m, x) => { const y = trScrub(x); return y === x ? m : `>${/^\s/.test(x) ? " " : ""}${y}${/\s$/.test(x) ? " " : ""}<`; }) : sec); }
function trIndex(d, db) {
  const list = [];
  for (const t00 of d.trains) {
    const t0 = { ...t00, about: trScrub(t00.about), tickets: trScrub(t00.tickets) };
    const o = db && db.get(t0.id);
    if (o && o.status && o.status !== "live") continue;
    const off0 = t0.status === "postponed" || t0.status === "cancelled";
    const key = t0.dup_of || t0.id, s = db && db.sched && db.sched.get(key), tiers = db && db.tiers && db.tiers.get(key), meta = db && db.meta && db.meta.get(key);
    // Dec 3 2026: the newer check wins. The JSON carries the day a ride was last checked (status.json, schedules.json);
    // D1 is only reloaded by hand, so a JSON check on or after D1's own check date keeps its sold-out flags and dates.
    const jsonAt = [t0.status_checked, t0.sched_checked].filter(Boolean).sort().pop() || "", dbAt = String((meta && meta.checked_at) || "").slice(0, 10);
    const jsonNewer = !!jsonAt && (!dbAt || jsonAt >= dbAt);
    let t = o && !jsonNewer ? { ...t0, sold_out: !!o.sold_out, few_left: !!o.few_left, book: o.ticket_url || t0.book, price_low: o.price_low ?? t0.price_low, price_high: o.price_high ?? t0.price_high } : t0;
    // otherwise the train database's departures and prices win over the JSON (the same research, updated without a deploy)
    if ((s || tiers || meta) && !off0 && !jsonNewer) {
      t = { ...t };
      if (s && Object.keys(s.sched).length) {
        const dates = Object.keys(s.sched).sort();
        t.sched = Object.fromEntries(dates.map((d) => [d, s.sched[d]])); t.dates = dates; t.exact = true; t.dated = true;
        t.start = dates[0]; t.end = dates[dates.length - 1]; t.sold_dates = [...s.sold].sort();
        const ts = [...new Set(dates.flatMap((d) => s.sched[d]))].sort(); if (ts.length) t.times = ts;
      }
      if (tiers && tiers.length) t.tiers = tiers;
      if (meta) { if (meta.fee_note) t.fee_note = meta.fee_note; if (meta.source_url) t.sched_src = meta.source_url; if (meta.checked_at) t.sched_checked = meta.checked_at; if (meta.minutes && !t.minutes) t.minutes = meta.minutes; }
    }
    // Dec 7 2026 (QA, Willits): a calendar that gives times for some days lists the others with none because nothing
    // runs then; those days are not running days ("Runs today" and "next train" were naming days with no train)
    if (t.sched && Object.values(t.sched).some((v) => v && v.length) && Object.values(t.sched).some((v) => !v || !v.length)) {
      const sc = Object.fromEntries(Object.entries(t.sched).filter(([, v]) => v && v.length)), dates = Object.keys(sc).sort();
      t = { ...t, sched: sc, dates, start: dates[0], end: dates[dates.length - 1], sold_dates: (t.sold_dates || []).filter((d) => sc[d]) };
    }
    if (t.free && t.price && !/^\s*free\b/i.test(t.price)) t = { ...t, free: false };
    if (t.tickets) { const tk = trTicketsNow(t, trLocal(t.tz).day); if (tk !== t.tickets) t = { ...t, tickets: tk }; }
    // Dec 4 2026: the lowest price a family pays for a seat, not a lap baby's, a fee or an add-on (trFromPrice). It only
    // ever raises price_low, so cards, the Under $30 filter, sorting and the Offer all show a real seat price
    { const fp = trFromPrice(t); if (fp > 0 && t.price_low != null && fp > t.price_low) t = { ...t, price_low: fp, price_high: t.price_high != null && t.price_high < fp ? fp : t.price_high }; 
      // Dec 7 2026 (QA, Thomaston): when the cheapest seats are sold as pairs or pods there is no honest per-seat "from"
      // price, so none is shown ("From $74.20" was two coach seats)
      else if (fp === 0 && !t.free && (t.tiers || []).some((x) => x[1] > 0 && /groups? of|includes? \d|\d people|\bpair\b|for (?:two|\d)|\btable\b|\bguests\b/i.test(x[0])) && t.price_low != null && (t.tiers || []).some((x) => x[1] === t.price_low && /groups? of|includes? \d|\d people|\bpair\b|for (?:two|\d)|\btable\b|\bguests\b/i.test(x[0]))) t = { ...t, price_low: null }; }
    // Dec 4 2026: a ride that FareHarbor sells through its affiliate network (FHDN) books through Rally's referral link;
    // the railroad's own link is kept for matching its old links on the guides
    // Dec 7 2026 (Matt: "we should be earning on every page and link"): on those rides the railroad's name books through
    // the same referral link (it opens FareHarbor like every ticket button), so no link on the page sends a family to the
    // railroad's own ticket page; the railroad's home page stays the Organization's url in the schema (railroad_home)
    { const fh = FHDN_RIDES[t.dup_of || t.id]; if (fh && t.status !== "cancelled") { const bk = fhdnLink(fh[0], fh[1]); let home = "";
      if (t.railroad_url) { try { const u = new URL(t.railroad_url); if (!/(^|\.)fareharbor\.com$/.test(u.hostname)) home = u.origin + "/"; } catch (e) { } }
      t = { ...t, book_direct: t.book, book: bk, fhdn: true, ...(t.railroad_url ? { railroad_url: bk, railroad_home: home, railroad_url_direct: t.railroad_url } : {}) }; } }
    t = trAge(t);
    // what FareHarbor's referral channel actually has for sale (trFhTick): newer than any seat check, so it goes last
    if (t.fhdn) { const av = trFh.rides && trFh.rides[t.dup_of || t.id];
      if (av && Date.now() - av.at < TR_FH_MAX) {
        if (av.fh > 0) t = { ...t, fh_open: av.fh, fh_next: av.fh_next, fh_at: av.at };
        else if (av.dir > 0) t = { ...t, book: t.book_direct || t.book, fhdn: false, fh_block: true, ...(t.railroad_url_direct ? { railroad_url: t.railroad_url_direct } : {}) };
        else if (av.dir === 0) t = { ...t, sold_out: true, few_left: false, was_sold_out: false, fh_sold: true };
      } }
    list.push(t);
  }
  const byState = new Map(), byPage = new Map(), byId = new Map();
  for (const t of list) {
    if (!byState.has(t.state)) byState.set(t.state, []);
    byState.get(t.state).push(t);
    byPage.set(t.page, t); byId.set(t.id, t);
  }
  const uniq = list.filter((t) => !t.dup_of);
  return { db, list, uniq, byState, byPage, byId, links: d.state_links || {}, cityNear: d.city_near || {}, cityPages: new Set(d.city_pages || []), generated: d.generated, source: db ? "d1+json" : "json" };
}

// Dec 4 2026: the research notes on seats ("as of Nov 2, 2026 the booking calendar shows seats on ...") go stale within a
// week. Clauses dated more than a week ago, and the seat details that follow them, come out; what is left keeps the
// lasting facts (advance online only, member presale, the railway opens a year ahead). When nothing is left, the line
// says where tickets stand from the ride's own status and departures.
function trTicketsNow(t, day) {
  const s = String(t.tickets || ""); if (!s || !day) return s;
  const out = []; let stale = false;
  for (const p of s.split(/;\s*/)) {
    const m = /\bas of ((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? \d{1,2})(?:,? (\d{4}))?/.exec(p);
    if (m) { const d = new Date(`${m[1]}, ${m[2] || TR_YEAR} 12:00 UTC`); if (!isNaN(d) && trAddDays(d.toISOString().slice(0, 10), 7) < day) { stale = true; continue; } }
    if (stale && /\b(?:seats?|sold|calendar|left|available|limited|gone|booked|no trains?)\b/i.test(p)) continue;
    out.push(p.trim());
  }
  if (!stale) return s;
  let r = out.filter(Boolean).filter((p) => !(trCmpState(t, day)[0] >= 2 && /^on sale\b/i.test(p))).join("; ");
  if (!r) { const st = trCmpState(t, day), left = t.exact ? trDeps(t).filter((x) => x[0] >= day && !(t.sold_dates || []).includes(x[0])).length : 0; r = `${st[1]}${left && st[0] <= 1 ? `; ${trPlural(left, "departure")} left` : ""}`; }
  return r.charAt(0).toUpperCase() + r.slice(1).replace(/[.;,\s]+$/, "");
}
/* ---------- small helpers ---------- */
var trEsc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var trJson = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var MO3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var WDN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
function trOff(tz) { const m = /^([+-])(\d\d):(\d\d)$/.exec(tz || "-05:00"); return m ? (m[1] === "-" ? -1 : 1) * (+m[2] * 60 + +m[3]) : -300; }
// local date and minutes for a UTC offset (Christmas season: standard time everywhere except Arizona, which never changes)
function trLocal(tz, now) { const t = new Date((now || Date.now()) + trOff(tz) * 6e4); return { day: t.toISOString().slice(0, 10), mins: t.getUTCHours() * 60 + t.getUTCMinutes(), wd: t.getUTCDay() }; }
function trAddDays(day, n) { const t = new Date(day + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); }
function trWd(day) { return new Date(day + "T12:00:00Z").getUTCDay(); }
function trDateLong(day) { const t = new Date(day + "T12:00:00Z"); return `${WDN[t.getUTCDay()]}, ${MON[t.getUTCMonth()]} ${t.getUTCDate()}`; }
function trDateShort(day) { const t = new Date(day + "T12:00:00Z"); return `${MO3[t.getUTCMonth()]} ${t.getUTCDate()}`; }
function trTime(hm) { if (!hm) return ""; let [h, m] = hm.split(":").map(Number); const pm = h >= 12; h = h % 12 || 12; return m ? `${h}:${String(m).padStart(2, "0")} ${pm ? "pm" : "am"}` : (h === 12 && pm ? "noon" : `${h} ${pm ? "pm" : "am"}`); }
function trSpan(t) { if (!t.start && !t.end) return ""; if (t.start === t.end) return trDateShort(t.start); const ny = t.start && t.end && t.end.slice(0, 4) > t.start.slice(0, 4) ? `, ${t.end.slice(0, 4)}` : ""; return `${t.start ? trDateShort(t.start) : "Late Nov"} to ${t.end ? trDateShort(t.end) : "Dec"}${ny}`; }
function trMoney(n) { return n == null ? "" : n === 0 ? "Free" : "$" + (Number.isInteger(n) ? n : n.toFixed(2)); }
function trPrice(t) { if (t.free) return "Free"; if (t.price_low == null) return ""; return t.price_high && t.price_high !== t.price_low ? `${trMoney(t.price_low)} to ${trMoney(t.price_high)}` : `From ${trMoney(t.price_low)}`; }
function trMiles(a, b) { if (a.lat == null || b.lat == null) return Infinity; const R = 3958.8, r = Math.PI / 180, dl = (b.lat - a.lat) * r, dg = (b.lng - a.lng) * r; const x = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dg / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); }
function trShortName(t) {
  let n = String(t.name || "").replace(/THE POLAR EXPRESS\u2122?/g, "The Polar Express");
  const rr = String(t.railroad || "").replace(/\s*\(.*?\)/g, "").trim();
  if (rr && n.length > 30) { const i = n.toLowerCase().lastIndexOf(" at " + rr.toLowerCase().split(" ")[0]); if (i > 8) n = n.slice(0, i); }
  n = n.replace(/\s+at\s+(?:the\s+)?$/i, "").replace(/!/g, "").trim();
  return n.charAt(0).toUpperCase() + n.slice(1);
}
function trStateName(t) { return TR_STATE_NAMES[t.st] || t.state; }
function trGuideUrl(st) { return `/blog/christmas-train-ride-${st}`; }
function trWkUrl(st) { return `${TR_HUB}/${st}/this-weekend`; }
function trClip(s, n) { s = String(s || ""); if (s.length <= n) return s; const c = s.slice(0, n - 1); return c.slice(0, Math.max(c.lastIndexOf(" "), n - 20)).replace(/[,;:.\s]+$/, "") + "…"; }

// What a ride is doing on a given local day: "runs" (a known running day), "season" (inside its season span, days not
// listed exactly), "ended", "soon" or "" (no dates).
function trDayState(t, day) {
  if (t.exact && t.dates && t.dates.length) return t.dates.includes(day) ? "runs" : day > t.dates[t.dates.length - 1] ? "ended" : day < t.dates[0] ? "soon" : "off";
  if (t.end && day > t.end) return "ended";
  if (t.start && day < t.start) return "soon";
  if (t.start || t.end) return "season";
  return "";
}
function trNextRun(t, day) { if (t.exact && t.dates) return t.dates.find((d) => d >= day) || null; if (t.start && day < t.start) return t.start; if (t.end && day <= t.end) return day; return null; }
// the weekend to show: today's if it is Saturday or Sunday, else the coming one
function trWeekend(day) { const w = trWd(day); if (w === 6) return [day, trAddDays(day, 1)]; if (w === 0) return [day]; return [trAddDays(day, 6 - w), trAddDays(day, 7 - w)]; }
function trRunsOn(t, days) { return days.filter((d) => trDayState(t, d) === "runs"); }
// Dec 7 2026 (QA, Elizabethtown): today's trains have all left, by the ride's own clock. "Runs today", "This weekend"
// and "next train" skip a day that is over, as the picker already does.
function trDayOver(t, day) {
  const L = trLocal(t.tz); if (day !== L.day) return false;
  const ts = (t.sched && t.sched[day]) || t.times || [];
  return ts.length > 0 && ts.every((hm) => { const [h, m] = String(hm).split(":").map(Number); return h * 60 + m < L.mins; });
}
function trStatus(t, day) {
  if (t.status === "postponed" || t.status === "cancelled") return { k: "post", l: `${t.status === "postponed" ? "Postponed" : "Cancelled"} for ${TR_YEAR}` };
  const s = trDayState(t, day), over = s === "runs" && trDayOver(t, day);
  if (s === "ended" || (over && t.exact && t.dates && !t.dates.some((d) => d > day))) return { k: "ended", l: "Season over" };
  if (t.sold_out) return { k: "sold", l: "Sold out" };
  if (t.was_sold_out) return { k: "few", l: `Sold out on ${trDateShort(t.stale)}` };
  if (s === "runs" && !over) return { k: "today", l: "Runs today" };
  const wk = trWeekend(day).filter((d) => !(over && d === day)); if (trRunsOn(t, wk).length) return { k: "wk", l: "This weekend" };
  if (t.few_left) return { k: "few", l: "Few seats left" };
  if (s === "soon") return { k: "soon", l: `Starts ${trDateShort(t.start)}` };
  return { k: "", l: "" };
}
// Dec 7 2026 (Matt): seat status ages on its own, in the Worker, with no reads from the booking site. Once the last
// check is TR_STALE_DAYS old, a full day or departure is no longer shown as certain: it stays bookable, marked "full on
// Dec 7", since returned seats are common; a sold-out ride reads "Sold out on Dec 7" and asks people to check; the
// few-left flag is kept only as LimitedAvailability in the schema. Fresh checks are shown exactly as recorded.
var TR_STALE_DAYS = 3;
function trCheckedAt(t) { return [t.status_checked, t.sched_checked].filter(Boolean).map((x) => String(x).slice(0, 10)).sort().pop() || ""; }
function trAgeDays(t, day) { const c = trCheckedAt(t); return c ? Math.round((Date.parse(day) - Date.parse(c)) / 864e5) : 0; }
function trAge(t, now) {
  const day = trLocal(t.tz, now).day, chk = trCheckedAt(t);
  if (!chk || trAgeDays(t, day) < TR_STALE_DAYS) return t;
  const was = (t.sold_dates || []).filter((d) => d >= day), wasT = t.sold_times || {};
  if (!was.length && !Object.keys(wasT).length && !t.sold_out && !t.few_left) return { ...t, stale: chk };
  return { ...t, stale: chk, was_full: was, was_full_times: wasT, was_sold_out: !!t.sold_out, sold_dates: (t.sold_dates || []).filter((d) => d < day), sold_times: {}, sold_out: false };
}
// every departure of a ride: [date, time|null, soldOut] from its schedule (per-date times), or its dates x times
// Dec 7 2026: sold_times ({day: [times]}) marks single departures full on a day that still has others
function trDeps(t) {
  const sold = new Set(t.sold_dates || []), st = t.sold_times || {}, out = [];
  if (t.sched) { for (const d of Object.keys(t.sched).sort()) { const ts = t.sched[d] && t.sched[d].length ? t.sched[d] : [null]; for (const hm of ts) out.push([d, hm, sold.has(d) || !!t.sold_out || (!!hm && (st[d] || []).includes(hm))]); } return out; }
  if (t.exact && t.dates) for (const d of t.dates) for (const hm of (t.times && t.times.length ? t.times : [null])) out.push([d, hm, sold.has(d) || !!t.sold_out]);
  return out;
}
function trCounts(list, day) {
  const wk = trWeekend(day);
  const deps = list.map(trDeps);
  return {
    departures: deps.reduce((a, d) => a + d.length, 0), departuresLeft: deps.reduce((a, d) => a + d.filter((x) => x[0] >= day).length, 0),
    departuresToday: deps.reduce((a, d) => a + d.filter((x) => x[0] === day).length, 0), departuresWeekend: deps.reduce((a, d) => a + d.filter((x) => wk.includes(x[0])).length, 0),
    trains: list.length, licensed: list.filter((t) => t.licensed).length, santa: list.filter((t) => t.santa).length,
    steam: list.filter((t) => t.steam).length, evening: list.filter((t) => t.evening).length,
    dinner: list.filter((t) => t.dinner).length, sensory: list.filter((t) => t.sensory).length,
    today: list.filter((t) => trDayState(t, day) === "runs").length,
    weekend: list.filter((t) => trRunsOn(t, wk).length).length,
    running: list.filter((t) => ["runs", "season", "off"].includes(trDayState(t, day))).length,
    low: Math.min(...list.map((t) => (t.free ? 0 : t.price_low)).filter((x) => x != null && x > 0)),
    first: list.map((t) => t.start).filter(Boolean).sort()[0] || null,
    last: list.map((t) => t.end).filter(Boolean).sort().slice(-1)[0] || null
  };
}
function trNum(n) { return ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] || String(n); }
function trPlural(n, one, many) { return `${n} ${n === 1 ? one : many || one + "s"}`; }
/* The weekend glance panel's line under each day's train count (Dec 9 2026, Kansas weekend QA): one time reads "2 pm",
   not "2 pm to 2 pm"; when a train that day has no times listed the count says "timed", so "2 trains" over "1 timed
   departure" adds up; no times at all points to the ride pages. x is a day from trWeekendPage: deps are [time or null, train]. */
export function trGlanceDeps(x) {
  const n = x.deps.filter((y) => y[0]).length, a = x.first && trTime(x.first[0]), z = x.last && trTime(x.last[0]);
  if (!n) return "times on each ride page";
  return `${trPlural(n, x.deps.some((y) => !y[0]) ? "timed departure" : "departure")}${a === z ? `, ${a}` : `, ${a} to ${z}`}`;
}

/* ---------- structured data ---------- */
var TR_ORG = TR_SITE + "/#org";
function trRailroadId(t) { return t.museum ? TR_SITE + t.museum + "#railroad" : TR_SITE + t.page + "#railroad"; }
// The boarding address: the station's own (stations.json), else the event page's, else the railroad's office or museum
// address, but only when it is in the ride's own town (Cape Cod Central's office is in Hyannis, its ride boards in
// Buzzards Bay; a street address in the wrong town is worse than none).
function trSameTown(a, t) { const n = (s) => String(s || "").toLowerCase().replace(/[^a-z]/g, ""); const town = n(String(t.town || "").split(" to ")[0]); return !!a && (!town || n(a.addressLocality) === town || n(t.station).includes(n(a.addressLocality))); }
function trAddress(t) {
  const a = t.station_address || t.address || (trSameTown(t.museum_address, t) ? t.museum_address : null);
  const out = { "@type": "PostalAddress", addressLocality: (a && a.addressLocality) || String(t.town || "").split(" to ")[0], addressRegion: t.st, addressCountry: "US" };
  if (a && a.streetAddress) out.streetAddress = a.streetAddress;
  if (a && a.postalCode) out.postalCode = a.postalCode;
  return out;
}
function trPlace(t) {
  const p = { "@type": ["Place", "TrainStation"], "@id": TR_SITE + t.page + "#station", name: t.station || `${t.railroad}, ${t.town}`, address: trAddress(t),
    containedInPlace: { "@type": "State", name: trStateName(t), address: { "@type": "PostalAddress", addressRegion: t.st, addressCountry: "US" } } };
  if (t.lat != null) p.geo = { "@type": "GeoCoordinates", latitude: t.lat, longitude: t.lng };
  if (t.lat != null) p.hasMap = `https://www.google.com/maps/search/?api=1&query=${t.lat},${t.lng}`;
  const am = [];
  if (/heated|warm/i.test(t.included + " " + (t.about || []).join(" "))) am.push("Heated coaches");
  if (/restroom|bathroom/i.test((t.about || []).join(" "))) am.push("Restrooms");
  if (/wheelchair|accessible|ada\b/i.test((t.about || []).join(" "))) am.push("Wheelchair accessible");
  if (am.length) p.amenityFeature = am.map((n) => ({ "@type": "LocationFeatureSpecification", name: n, value: true }));
  return p;
}
function trRailroad(t) {
  const o = { "@type": "Organization", "@id": trRailroadId(t), name: t.railroad || "", address: trAddress(t) };
  if (t.railroad_home || (t.railroad_url && !t.fhdn)) o.url = t.railroad_home || t.railroad_url;
  if (t.museum) o.sameAs = [TR_SITE + t.museum];
  if (t.railroad_home || (t.railroad_url && !t.fhdn)) o.sameAs = [...(o.sameAs || []), t.railroad_home || t.railroad_url];
  return o;
}
var TR_ADDON = /parking|snack|add-on|fast-pass|carousel|souvenir|cab ride|photo|\bdogs?\b|\bpets?\b/i;
function trOffer(t, day, soldDay) {
  // a postponed or cancelled ride sells nothing: no offer, so no "in stock" for a train that is not running
  if (t.status === "postponed" || t.status === "cancelled") return null;
  const avail = soldDay || t.sold_out ? "https://schema.org/SoldOut" : t.few_left || t.was_sold_out || (t.was_full || []).length ? "https://schema.org/LimitedAvailability" : trDayState(t, day) === "ended" ? "https://schema.org/SoldOut" : "https://schema.org/InStock";
  const url = t.book || TR_SITE + t.page, base = { priceCurrency: "USD", availability: avail, url, validFrom: `${TR_YEAR}-09-01` };
  const tiers = (t.tiers || []).filter((x) => x[1] != null && !TR_ADDON.test(x[0]));
  if (tiers.length) {
    const ps = tiers.map((x) => +x[1]), pos = ps.filter((x) => x > 0);
    return { "@type": "AggregateOffer", lowPrice: pos.length ? Math.min(...pos) : 0, highPrice: Math.max(...ps), offerCount: tiers.length, ...base,
      offers: tiers.map(([label, price, note]) => ({ "@type": "Offer", name: label, price: +price, ...base, ...(note ? { description: note } : {}) })) };
  }
  if (t.free) return { "@type": "Offer", price: 0, ...base };
  if (t.price_low == null) return null; // an Offer without a price is flagged by Google; better none
  // one known price is an Offer; a range only when the railroad gives a top price above the lowest
  if (t.price_high == null || +t.price_high <= +t.price_low) return { "@type": "Offer", price: +t.price_low, ...base };
  return { "@type": "AggregateOffer", lowPrice: +t.price_low, highPrice: +t.price_high, ...base };
}
function trAudience(t) {
  const a = [{ "@type": "PeopleAudience", audienceType: "Kids", ...(t.ages ? { suggestedMinAge: t.ages[0], suggestedMaxAge: t.ages[1] } : {}) }, { "@type": "PeopleAudience", audienceType: "Families" }];
  if (t.evening || t.dinner || /lights|wine|dinner|adult/i.test(t.name + " " + t.included)) a.push({ "@type": "PeopleAudience", audienceType: "Couples" });
  return a;
}
function trIso(day, hm, tz) { return hm ? `${day}T${hm}:00${tz}` : day; }
function trEndIso(day, hm, t) { if (!hm || !t.minutes) return day; const [h, m] = hm.split(":").map(Number); const e = h * 60 + m + t.minutes; return e >= 1440 ? day : `${day}T${String(Math.floor(e / 60)).padStart(2, "0")}:${String(e % 60).padStart(2, "0")}:00${t.tz}`; }
// The season as one Event, each known departure as a subEvent (Google lists dated events, not schedule rules), and
// the weekly pattern as eventSchedule. Every departure comes from the railroad's own page (tools/trains/schedules.py).
var TR_TZ = { "-05:00": "America/New_York", "-06:00": "America/Chicago", "-07:00": "America/Denver", "-08:00": "America/Los_Angeles", "-09:00": "America/Anchorage", "-10:00": "Pacific/Honolulu" };
var TR_WDS = ["https://schema.org/Sunday", "https://schema.org/Monday", "https://schema.org/Tuesday", "https://schema.org/Wednesday", "https://schema.org/Thursday", "https://schema.org/Friday", "https://schema.org/Saturday"];
function trSchedules(t) {
  const deps = trDeps(t); if (deps.length < 3) return null;
  const by = new Map();
  for (const [d, hm] of deps) { const k = hm || ""; if (!by.has(k)) by.set(k, []); by.get(k).push(d); }
  const tz = t.st === "AZ" ? "America/Phoenix" : TR_TZ[t.tz] || "America/New_York";
  return [...by.entries()].map(([hm, ds]) => ({ "@type": "Schedule", startDate: ds[0], endDate: ds[ds.length - 1], byDay: [...new Set(ds.map((d) => TR_WDS[trWd(d)]))],
    repeatFrequency: "P1W", ...(hm ? { startTime: hm + ":00" } : {}), ...(hm && t.minutes ? { duration: `PT${t.minutes}M` } : {}), scheduleTimezone: tz }));
}
// Page titles always carry the town (and the state when it fits): 30+ rides are all "The Polar Express Train Ride",
// and a title without the town is the same title on every one of them.
// ride titles lead with how people search: "Polar Express Hood River, OR 2026" for licensed rides, "<Town> Christmas Train
// 2026: <Ride>" for the rest (Search Console: "boone iowa christmas train", "christmas train boone iowa", Dec 3 2026)
// the lowest price a family actually pays for a seat: price_low can be a lap baby, a fee, a member or a park-entry
// price, so the seat tiers come first, then the first price the railroad lists; last year's prices are never used
// words that mark a price as not a seat: a lap baby, a fee, parking, a member or resident rate, an add-on or a discount
var TR_NOSEAT = /\bdogs?\b|\bpets?\b|lap|infant|babe|toddler|member|military|resident|fee|parking|park entry|carousel|carload|per car|drive|cab ride|private|add-?on|on top of|\bmore\b|\boff\b(?!-?peak)|save|discount|extra/i;
// a baby's age band ("2 and under", "under 3", "ages 0 to 2"), but not "children under 12"
var TR_BABY = /\b[0-3] and under\b|\bunder [1-3]\b|\bunder 24 months|\bages? 0\b|\bages? [0-2] (?:to|-) ?[0-2]\b/i;
function trFromPrice(t) {
  if (t.free) return 0;
  const txt = String(t.price || "");
  if (/\bin 20(?:1\d|2[0-5])\b/i.test(txt)) return 0;
  const num = (x) => Number(String(x).replace(/,/g, ""));
  // each price in the railroad's wording, judged by the words around it: back to the last separator, on to the next
  const all = [], ok = []; let prevBad = false;
  // "$2,500" is one price; the comma after "$17," is not part of it
  for (const m of txt.matchAll(/\$(\d{1,3}(?:,\d{3})+(?:\.\d\d)?|\d+(?:\.\d\d)?)/g)) {
    const n = num(m[1]); all.push(n);
    const lead = txt.slice(0, m.index), before = lead.split(/[;,(]|\$\d[\d,.]*/).pop();
    const after = txt.slice(m.index + m[0].length).split(/[;,)]|\$/)[0];
    // "Park entry $3 weekdays, $5 weekends" and "lap children $16 to $18": the second price belongs with the first
    const cont = /^\s*(?:to|or|-)?\s*$/i.test(before) && /(?:,|\bto|\bor|-)\s*$/i.test(lead) && all.length > 1;
    // its own words count first ("$5 toddlers 3 and under"); a continuation also takes the first price's reading
    const own = TR_NOSEAT.test(before + " " + after) || TR_BABY.test(before + " " + after);
    const bad = own || (cont && prevBad);
    if (!bad) ok.push(n);
    prevBad = bad;
  }
  // a tier counts unless it is a baby's or a fee: "Child (3 and up; 2 and under free)" is a child's seat
  // a price for a pair, a group or a whole table is not a price per seat
  const seat = (l) => { const main = String(l).replace(/\([^)]*\)/g, ""); return !TR_NOSEAT.test(main) && !/groups? of|includes? \d|\d people|table for|\btable\b|\bguests\b|whole car|private car|\bsection\b|\bpair\b|for (?:two|four|\d)|\(\d+\)/i.test(String(l)) && !(TR_BABY.test(main) && !/child|kid|adult|youth|senior|person|guest/i.test(main)); };
  const tiers = (t.tiers || []).filter((x) => x[1] > 0 && seat(x[0])).map((x) => x[1]);
  // the lower of the wording and the seat tiers; a tier the wording contradicts (names no such price) is left out
  const tmin = tiers.length ? Math.min(...tiers) : 0, wmin = ok.length ? Math.min(...ok) : 0;
  const tOk = tmin && (!wmin || all.includes(tmin)) ? tmin : 0, cands = [tOk, wmin].filter((x) => x > 0);
  // labelled seat tiers beat loose wording: "First Class $37.10, $21.20 and $5.30" hides which price is the lap baby's
  const n = tOk && (t.tiers || []).length >= 3 ? tOk : cands.length ? Math.min(...cands) : 0;
  // seats sold in pairs or groups that cost less than that: no single "from" price is honest, so none
  const grp = (t.tiers || []).filter((x) => x[1] > 0 && /groups? of|includes? \d|\d people|\bpair\b|\(\d+\)|for (?:two|\d)|\btable\b|\bguests\b/i.test(x[0])).map((x) => x[1]);
  if (grp.length && Math.min(...grp) <= n) return 0;
  return n >= 1 ? n : 0;
}
function trTitleOpts(nm, t) {
  const town = /^closest from /i.test(t.town || "") ? "" : String(t.town || "").split(" to ")[0], st = t.st, Y = TR_YEAR;
  let sh = nm.replace(/\s+(?:at|on)\s+.*$/i, "").replace(/!/g, "").trim();
  if (/^(?:the )?(?:christmas|holiday|santa)$/i.test(sh)) sh = "";
  const sn = TR_STATE_NAMES[st] || st, kind = /trolley/i.test(nm) ? "Christmas Trolley" : t.santa && !t.evening ? "Santa Train" : "Christmas Train";
  const o = [];
  if (town && t.licensed) o.push(`Polar Express ${town}, ${st} ${Y}: Dates, Tickets & Prices`, `Polar Express ${town}, ${sn} ${Y}: Dates & Tickets`, `Polar Express ${town}, ${st} ${Y}: Dates & Tickets`, `Polar Express ${town} ${Y}: Dates & Tickets`);
  else if (town && !sh) o.push(`${town}, ${st} ${t.santa && !t.evening ? "Santa Train" : "Christmas Train"} ${Y}: Dates, Tickets & Prices`, `${town}, ${st} ${t.santa && !t.evening ? "Santa Train" : "Christmas Train"} ${Y}: Dates & Tickets`);
  else if (town && (sh.toLowerCase().includes(town.toLowerCase()) || /^(?:the )?(?:santa|christmas|holiday) (?:train|express|trolley|special)s?$/i.test(sh))) {
    const lead = sh.toLowerCase().includes(town.toLowerCase()) ? `${sh}, ${st}` : `${town}, ${st} ${sh.replace(/^the /i, "")}`;
    o.push(`${lead} ${Y}: Dates, Tickets & Prices`, `${lead} ${Y}: Dates & Tickets`);
  } else if (town) o.push(`${town}, ${st} ${kind} ${Y}: ${sh} Dates & Tickets`, `${town} ${kind} ${Y}: ${sh} Dates & Tickets`, `${sh}, ${town} ${st} ${Y}: Dates & Tickets`, `${town}, ${st} ${kind} ${Y}: ${sh}`, `${sh} ${town}, ${st} ${Y}: Dates & Tickets`, `${sh} ${town} ${Y}: Dates & Tickets`);
  if (town) o.push(`${town}, ${st} ${kind} ${Y}: Dates & Tickets`, `${town} ${kind} ${Y}: Dates & Tickets`);
  const all = [...o, `${nm} ${Y}: Dates, Tickets & Prices`];
  // Dec 4 2026 (Search Console: town ride pages sit at 7 to 9 with few clicks): a real price in the title says what the
  // page answers. The priced forms go first; the plain forms stay as the fallback when the price doesn't fit
  const fp = trFromPrice(t), pr = t.free ? "Free Rides" : fp ? `Tickets from ${fp >= 1000 ? "$" + fp.toLocaleString("en-US") : trMoney(fp)}` : "";
  const priced = pr ? all.flatMap((x) => /: Dates, Tickets & Prices$/.test(x) ? [x.replace(/: Dates, Tickets & Prices$/, `: ${pr}, Dates & Times`), x.replace(/: Dates, Tickets & Prices$/, `: ${pr} & Dates`)] : /: Dates & Tickets$/.test(x) ? [x.replace(/: Dates & Tickets$/, `: ${pr} & Dates`)] : []) : [];
  if (pr && t.licensed && town) priced.splice(1, 0, `Polar Express ${town} ${Y}: ${pr}, Dates & Times`);
  return [...priced, ...all, `${trClip(sh || nm, 45)} ${town} ${Y}`.replace(/\s+/g, " ")];
}
function trEvent(t, day, url, eventId) {
  const id = eventId || url + "#event";
  const runs = trDeps(t).filter(([d]) => d >= day);
  const ev = {
    "@type": "Event", "@id": id, name: t.name, url,
    description: trClip(trLede(t) || `${t.name} in ${t.town}, ${t.st}: a Christmas train ride for kids, families and couples.`, 300),
    eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@id": TR_SITE + t.page + "#station" }, organizer: { "@id": trRailroadId(t) }, performer: { "@id": trRailroadId(t) },
    audience: trAudience(t), isAccessibleForFree: !!t.free, inLanguage: "en-US",
    keywords: [t.licensed ? "THE POLAR EXPRESS Train Ride" : null, t.santa ? "Santa train" : null, t.steam ? "steam train" : null, "Christmas train ride", `Christmas train ${t.town}`, `Christmas train near ${t.town}, ${t.st}`].filter(Boolean).join(", ")
  };
  const first = trDeps(t)[0];
  if (t.start) ev.startDate = trIso(t.start, first && first[0] === t.start && first[1] || (t.exact && t.times && t.times[0]) || null, t.tz);
  if (t.end) ev.endDate = t.end;
  if (!ev.startDate && t.ev_start) ev.startDate = t.ev_start;
  // a ride that is not running this season says so, with the dates that had been announced (schema.org eventStatus)
  if (t.status === "postponed" || t.status === "cancelled") {
    ev.eventStatus = t.status === "postponed" ? "https://schema.org/EventPostponed" : "https://schema.org/EventCancelled";
    if (!ev.startDate && t.orig_start) ev.startDate = trIso(t.orig_start, null, t.tz);
    if (!ev.endDate && t.orig_end) ev.endDate = t.orig_end;
  }
  if (t.minutes) ev.duration = `PT${Math.floor(t.minutes / 60) ? Math.floor(t.minutes / 60) + "H" : ""}${t.minutes % 60 ? (t.minutes % 60) + "M" : ""}`;
  const off = trOffer(t, day); if (off) ev.offers = off;
  if (t.image) ev.image = [t.image];
  // a postponed or cancelled ride lists no departures (the train database can still hold the old ones)
  const offSeason = t.status === "postponed" || t.status === "cancelled";
  const sch = offSeason ? null : trSchedules(t); if (sch) ev.eventSchedule = sch;
  // the next 10 departures as dated events. With more, Google's Rich Results Test gives up on the whole page when the
  // live-video block (24 VideoObjects, added in the browser) is there too: Golden with 15+ departures showed "No items
  // detected", with 8 it read everything (Dec 2 2026). The full season is in eventSchedule and on the page.
  if (runs.length > 1 && !offSeason) ev.subEvent = runs.slice(0, 10).map(([d, hm, sold]) => {
    const o = sold ? trOffer(t, day, true) : off;
    return { "@type": "Event", "@id": `${id}-${d}${hm ? "-" + hm.replace(":", "") : ""}`, name: `${t.name}, ${trDateLong(d)}${hm ? " at " + trTime(hm) : ""}`,
      description: trClip(`${t.name} in ${t.town}, ${t.st}: one departure of the ${TR_YEAR} season. ${trLede(t) || ""}`, 200),
      performer: { "@id": trRailroadId(t) },
      startDate: trIso(d, hm, t.tz), endDate: trEndIso(d, hm, t), url, eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", location: { "@id": TR_SITE + t.page + "#station" },
      organizer: { "@id": trRailroadId(t) }, superEvent: { "@id": id }, ...(o ? { offers: o.offers ? { ...o, offers: undefined } : o } : {}), ...(t.image ? { image: [t.image] } : {}) };
  });
  return ev;
}
function trTrip(t, url) {
  return { "@type": "TouristTrip", "@id": url + "#trip", name: t.name, description: trClip(trLede(t) || t.included || t.name, 300),
    touristType: ["Families with kids", "Couples", "Train lovers"], provider: { "@id": trRailroadId(t) },
    itinerary: { "@type": "ItemList", itemListElement: [{ "@type": "ListItem", position: 1, item: { "@id": TR_SITE + t.page + "#station" } }] },
    subjectOf: { "@id": url + "#event" }, ...(trOffer(t, trLocal(t.tz).day) ? { offers: trOffer(t, trLocal(t.tz).day) } : {}) };
}
function trFaq(t, day) {
  const q = [];
  const nm = trShortName(t);
  if (t.season) q.push([`When does ${nm} run in ${TR_YEAR}?`, t.season + "."]);
  if (t.price) q.push([`How much are tickets for ${nm}?`, t.price + (t.tickets ? ` Tickets: ${t.tickets}` : "")]);
  if (t.length) q.push([`How long is the ride?`, t.length + "."]);
  if (t.station) q.push([`Where does ${nm} board?`, `${t.station}${t.town && !t.station.includes(t.town) ? ", " + t.town : ""}, ${trStateName(t)}.`]);
  if (t.best_ages) q.push([`What ages is it best for?`, t.best_ages + "."]);
  if (t.included) q.push([`What is included?`, t.included + "."]);
  if (t.licensed) q.push([`Is this the official Polar Express train ride?`, `Yes. It is one of the licensed THE POLAR EXPRESS™ Train Rides, run by ${t.railroad} under license.`]);
  return q.map(([a, b]) => [a, b.replace(/\.\.$/, ".")]);
}
function trBreadcrumb(url, items) {
  return { "@type": "BreadcrumbList", "@id": url + "#trains-breadcrumb", itemListElement: items.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: TR_SITE + u })) };
}

/* ---------- styles (the New York city-page look) ---------- */
/* The weekend breadcrumb (Dec 10 2026, Los Angeles weekend QA). The same rules go into the moved weekend pages'
   own CSS (index.js WK_MOBILE_CSS), which loads before the breadcrumb: TR_CSS loads further down those pages, with the
   trains section, and used to restyle the breadcrumb on arrival (68px to 80px, every element below moved 12px). */
export const TR_WK_BC_CSS = `.rtt-post .rtt-wk__bc{align-items:center;column-gap:8px;row-gap:4px;font:700 14px/1.4 "Nunito",sans-serif!important;color:#6b625b}
.rtt-post .rtt-wk__bc>a,.rtt-post .rtt-wk__bc>span{display:inline-flex;align-items:center;min-height:32px;margin:0!important;font:inherit!important;line-height:1.4!important;vertical-align:middle}
.rtt-post .rtt-wk__bc>span[aria-hidden]{color:#c9bfb6}
.rtt-post .rtt-wk__bc>span[aria-current]{color:#2b2622}
.rtt-post .rtt-wk__bc>a:hover{text-decoration:underline!important}
.rtt-post .rtt-wk__bc a.rtt-wk__wk{min-height:30px;margin:0 0 0 4px!important;padding:0 12px;border-radius:999px;background:#fbf3e6;border:1px solid rgba(184,68,58,.25);color:#b8443a!important;font:800 13px/1 "Nunito",sans-serif!important}
.rtt-post .rtt-wk__bc a.rtt-wk__wk:hover{background:#b8443a;color:#fff!important;text-decoration:none!important}
`;
var TR_CSS = `<style id="rtt-tr-css">.rtt-tr__day em{display:block;font-style:normal;font-size:11px;font-weight:600;color:#9a1f2b;margin-top:2px;line-height:1.3}.rtt-tr__day.is-sold{opacity:.55;text-decoration:line-through}.rtt-tr__px{width:100%;border-collapse:collapse;margin:8px 0 6px;font-size:15px}.rtt-tr__px th,.rtt-tr__px td{padding:9px 10px;border-bottom:1px solid #eadfcf;text-align:left;vertical-align:top}.rtt-tr__px thead th{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:#6b5b4b}.rtt-tr__px td{text-align:right;font-weight:700;white-space:nowrap}.rtt-tr__px small{display:block;font-weight:400;color:#6b5b4b;font-size:12.5px}
.rtt-tr{box-sizing:border-box;margin:0 0 26px;padding:22px 20px 18px;border-radius:20px;background:#fbf8f2;border:1px solid rgba(43,38,34,.08);font:400 16px/1.55 "Nunito",sans-serif;color:#2b2622}
.rtt-tr *{box-sizing:border-box}
.rtt-tr-sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}
.rtt-tr__bc{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px;font:700 13px/1.4 "Nunito",sans-serif;color:#6b625b}
.rtt-post .rtt-tr__bc a,.rtt-tr__bc a{display:inline-flex;align-items:center;min-height:32px;padding:0 2px;color:#b8443a!important;text-decoration:none!important}
.rtt-tr__bc span{display:inline-flex;align-items:center;min-height:32px}
${TR_WK_BC_CSS}.rtt-tr__lede{margin:0 0 12px!important;font:400 17px/1.6 "Nunito",sans-serif!important;color:#2b2622}
.rtt-tr__lede b{font-weight:800}
.rtt-tr__who{display:grid;gap:8px;margin:0 0 14px!important;padding:0!important;list-style:none!important}
.rtt-tr__who li{margin:0!important;padding:10px 14px!important;border-radius:14px;background:#fff;border:1px solid rgba(43,38,34,.08);font:400 15px/1.5 "Nunito",sans-serif}
.rtt-tr__who li::before{display:none!important;content:none!important}
.rtt-tr__who b{display:inline-block;min-width:150px;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#7a5643}
.rtt-tr__h2{margin:18px 0 6px!important;font:600 clamp(21px,3.4vw,26px)/1.2 "Fraunces",Georgia,serif!important;color:#2b2622}
.rtt-tr__h2 span{font:600 .62em "Nunito",sans-serif;color:#6b625b}
.rtt-tr__chips{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 4px}
.rtt-tr__chip{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:7px 14px;border-radius:999px;background:#fff;border:1px solid rgba(43,38,34,.16);color:#2b2622!important;font:800 13px/1 "Nunito",sans-serif;text-decoration:none!important;cursor:pointer}
.rtt-tr__chip b{font-weight:900;color:#b8443a}
.rtt-tr__chip[aria-pressed="true"]{background:#24553f;border-color:#24553f;color:#fff!important}.rtt-tr__chip[aria-pressed="true"] b{color:#fff}
.rtt-tr__list{list-style:none!important;margin:8px 0 0!important;padding:0!important;display:grid;gap:10px}
.rtt-tr__list li{margin:0!important;padding:0!important}.rtt-tr__list li::before{display:none!important;content:none!important}
.rtt-tr__row{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;padding:12px 14px;border-radius:16px;background:#fff;border:1px solid rgba(43,38,34,.1);color:#2b2622!important;text-decoration:none!important;transition:border-color .15s,transform .15s,box-shadow .15s}
.rtt-tr__row:hover{border-color:#b8443a;transform:translateY(-1px);box-shadow:0 14px 28px -22px rgba(43,38,34,.6)}
.rtt-tr__nm{grid-column:1;font:600 17px/1.3 "Fraunces",Georgia,serif;color:#2b2622}
.rtt-tr__mt{grid-column:1;font:700 13px/1.45 "Nunito",sans-serif;color:#6b625b}
.rtt-tr__go{grid-column:2;grid-row:1/span 2;align-self:center;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#fbf8f2;color:#b8443a;font-size:16px}
.rtt-tr__tags{grid-column:1;display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.rtt-tr__tag{display:inline-flex;align-items:center;padding:3px 9px;border-radius:999px;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.02em;background:#f3ede4;color:#5a4636}
.rtt-tr__tag--note{background:#eef1f6;color:#33415a;border:1px dashed #b9c3d3}.rtt-tr__tag--ok{background:#e4f1e8;color:#1f6b45}.rtt-tr__tag--today,.rtt-tr__tag--wk{background:#fde8d4;color:#8a3b12}
.rtt-tr__tag--sold,.rtt-tr__tag--ended,.rtt-tr__tag--post{background:#f1e4e2;color:#8c2f26}.rtt-tr__tag--few{background:#fff3cf;color:#6b4e00}.rtt-tr__tag--lic{background:#e8ecf7;color:#2b3d73}
.rtt-tr__all{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:14px 0 0;padding:14px 18px;border-radius:999px;background:#b8443a;color:#fff!important;font:800 15px/1.2 "Nunito",sans-serif;text-decoration:none!important}
.rtt-tr__all:hover{background:#9c3830}
.rtt-tr__all--ghost{background:#fff;color:#2b2622!important;border:2px solid rgba(43,38,34,.16)}.rtt-tr__all--ghost:hover{background:#fff;border-color:#2b2622}
.rtt-tr__facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin:12px 0 0!important}
.rtt-tr__facts div{padding:12px 14px;border-radius:14px;background:#fff;border:1px solid rgba(43,38,34,.08)}
.rtt-tr__facts dt{margin:0!important;font:800 11.5px/1.3 "Nunito",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#7a5643}
.rtt-tr__facts dd{margin:2px 0 0!important;font:600 15px/1.45 "Nunito",sans-serif;color:#2b2622}
.rtt-tr__facts dd a{display:inline-flex;align-items:center;min-height:32px;color:#b8443a!important}
.rtt-tr__book{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;margin:14px 8px 0 0;padding:11px 20px;border-radius:999px;background:#24553f;color:#fff!important;font:800 15px/1.1 "Nunito",sans-serif;text-decoration:none!important;box-shadow:0 2px 0 #173a2b}
.rtt-tr__book:hover{background:#1d4a35}
.rtt-tr__book--ghost{background:#fff;color:#2b2622!important;border:2px solid rgba(43,38,34,.18);box-shadow:none}
.rtt-tr__note{margin:10px 0 0!important;font:600 13px/1.5 "Nunito",sans-serif;color:#6b625b}
.rtt-tr__cal{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}
.rtt-tr__day{display:inline-flex;flex-direction:column;align-items:center;min-width:64px;padding:7px 8px;border-radius:12px;background:#fff;border:1px solid rgba(43,38,34,.12);font:800 13px/1.2 "Nunito",sans-serif;color:#2b2622}
.rtt-tr__day i{font-style:normal;font-weight:700;font-size:11px;color:#6b625b}.rtt-tr__day.is-today{border-color:#b8443a;background:#fde8d4}
.rtt-ride-cta{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 4px}
.rtt-ride-cta a{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:9px 16px;border-radius:999px;font:800 14px/1.1 "Nunito",sans-serif;text-decoration:none!important}
.rtt-ride-cta .rtt-ride-cta__go{background:#b8443a;color:#fff!important;box-shadow:0 2px 0 #8c2f26}.rtt-post a.rtt-pe-ride__hl{color:inherit!important;text-decoration:none!important}.rtt-post a.rtt-pe-ride__hl:hover{text-decoration:underline!important;text-underline-offset:3px}.rtt-ride-cta .rtt-ride-cta__go:hover{background:#9c3830}
.rtt-ride-tags{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px}
section.rtt-pe-ride.is-hid{display:none!important}
.rtt-tr__live{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px;margin:10px 0 0;min-height:230px}
.rtt-tr__live a{display:flex;flex-direction:column;gap:6px;color:#2b2622!important;text-decoration:none!important;font:800 13px/1.3 "Nunito",sans-serif}
.rtt-tr__live img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:14px;background:#e9e4dc}
.rtt-tr__live i{font-style:normal;font-weight:700;font-size:12px;color:#6b625b}
.rtt-tr__lv{position:relative;display:block}.rtt-tr__lv b{position:absolute;top:8px;left:8px;padding:3px 8px;border-radius:999px;background:#b8443a;color:#fff;font:900 11px/1.2 "Nunito",sans-serif;letter-spacing:.04em;text-transform:uppercase}
.rtt-tr__now{list-style:none!important;margin:8px 0 0!important;padding:0!important;display:grid;gap:8px}
.rtt-tr__now li{margin:0!important;padding:0!important}.rtt-tr__now li::before{display:none!important;content:none!important}
.rtt-tr__cities{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0}
@media (max-width:760px){.rtt-tr__live{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;min-height:min(440px,118vw)}.rtt-tr__live a{font-size:12px}}
@media (max-width:560px){.rtt-tr{padding:18px 14px 14px;border-radius:16px}.rtt-tr__who b{display:block;min-width:0}.rtt-tr__all{border-radius:18px}}
</style>`;

/* ---------- pieces of markup ---------- */
function trTags(t, day, withState) {
  // "Confirmed" only when we have checked this season's dates against the railroad (or the ride has a verified page)
  const st = trStatus(t, day), out = !t.status && (t.sched_checked || t.event || t.museum_verified) ? [`<span class="rtt-tr__tag rtt-tr__tag--ok"><span aria-hidden="true">✓ </span>Confirmed</span>`] : [];
  if (st.k) out.push(`<span class="rtt-tr__tag rtt-tr__tag--${st.k}">${st.l}</span>`);
  if (t.licensed) out.push(`<span class="rtt-tr__tag rtt-tr__tag--lic">Licensed Polar Express</span>`);
  // Dec 11 2026 (Matt, Holiday Hoedown): santa_visit = families visit Santa after the ride, he is not on the train
  else if (t.santa) out.push(`<span class="rtt-tr__tag">${t.santa_visit ? "Santa visit" : "Santa on board"}</span>`);
  if (t.steam) out.push(`<span class="rtt-tr__tag">Steam</span>`);
  if (t.free) out.push(`<span class="rtt-tr__tag">Free</span>`);
  if (withState) out.push(`<span class="rtt-tr__tag">${trEsc(trStateName(t))}</span>`);
  return out.join("");
}
function trRow(t, day, o = {}) {
  const meta = [t.town ? `${t.town}, ${t.st}` : t.st, o.miles != null && isFinite(o.miles) ? `about ${Math.max(5, Math.round(o.miles / 5) * 5)} miles away` : null,
    o.when || trSpan(t), trPrice(t)].filter(Boolean).join(" · ");
  const bi = trBookBtn(t, day, o.from || "list_row"), so = bi ? "" : trSoldBtn(t, day, o.from || "list_row");
  return `<li data-tr="${trEsc(t.id)}"${bi ? " data-bi" : so ? " data-so" : ""} data-lic="${t.licensed ? 1 : 0}" data-santa="${t.santa ? 1 : 0}" data-steam="${t.steam ? 1 : 0}" data-eve="${t.evening ? 1 : 0}" data-low="${t.price_low ?? ""}"><a class="rtt-tr__row" href="${trEsc(t.page)}" data-tr-go><span class="rtt-tr__nm">${trEsc(trShortName(t))}</span><span class="rtt-tr__mt">${trEsc(meta)}</span><span class="rtt-tr__tags">${trTags(t, day, o.withState)}</span><span class="rtt-tr__go" aria-hidden="true">→</span></a>${bi || so}</li>`;
}
function trPickAudience(list, day) {
  const dated = list.filter((t) => trDayState(t, day) !== "ended" && (t.start || t.end));
  const pool = dated.length ? dated : list;
  const kids = pool.find((t) => t.licensed) || pool.find((t) => t.santa && t.ages) || pool.find((t) => t.santa) || pool[0];
  const fam = pool.find((t) => t !== kids && !t.licensed && (t.steam || (t.minutes && t.minutes >= 60))) || pool.find((t) => t !== kids && !t.licensed) || pool.find((t) => t !== kids) || null;
  const cpl = pool.find((t) => t !== kids && t !== fam && (t.dinner || /lights|lantern|wine|night|evening|starlight|dinner/i.test(t.name))) || pool.find((t) => t !== kids && t !== fam && t.evening) || null;
  return { kids, fam, cpl };
}
function trLink(t) { return `<a href="${trEsc(t.page)}">${trEsc(trShortName(t))}</a>${t.town ? ` in ${trEsc(t.town)}` : ""}`; }

/* ---------- state guide (/blog/christmas-train-ride-<state>) ---------- */
// Dec 3 2026 (Search Console): state guides sit at positions 5 to 9 for "christmas train <state>", "polar express <state>"
// and "polar express <town>" with low click rates. Titles and descriptions now name the towns with the licensed Polar
// Express (or, without one, the state's best-known Christmas train towns) and say what is still on sale and when checked.
function trTownList(list, n) {
  const lic = [...new Set(list.filter((t) => t.licensed && t.town).map((t) => String(t.town).split(" to ")[0]))];
  const rest = [...new Set(list.filter((t) => !t.licensed && t.town).sort((a, b) => (b.steam - a.steam) || (b.departures || 0) - (a.departures || 0) || a.name.localeCompare(b.name)).map((t) => String(t.town).split(" to ")[0]))];
  return { lic: lic.slice(0, n), rest: rest.filter((x) => !lic.includes(x)).slice(0, n) };
}
function trJoin(a) { return a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} & ${a[a.length - 1]}`; }
function trTitleState(sn, c, list) {
  const L = list ? trTownList(list, 3) : { lic: [], rest: [] }, Y = TR_YEAR;
  const opts = [];
  if (c.licensed && L.lic.length) {
    for (let k = Math.min(3, L.lic.length); k >= 1; k--) {
      const tw = trJoin(L.lic.slice(0, k));
      opts.push(`${sn} Christmas Trains & Polar Express ${Y}: ${tw}`, `Polar Express ${sn} ${Y}: ${tw} + ${c.trains - c.licensed} Santa Trains`, `${sn} Polar Express & Christmas Trains ${Y}: ${tw}`);
    }
  }
  if (!c.licensed && L.rest.length) for (let k = Math.min(3, L.rest.length); k >= 1; k--) { const tw = L.rest.slice(0, k).join(", "); opts.push(`${sn} Christmas Train Rides ${Y}: ${tw} & More`, `${sn} Christmas Trains ${Y}: ${tw} & More`); }
  if (c.licensed) opts.push(`${sn} Christmas Train Rides ${Y}: Polar Express & ${c.trains - c.licensed} More`, `${sn} Christmas Trains ${Y}: Polar Express & More`);
  opts.push(`${sn} Christmas Train Rides ${Y}: ${c.trains} for Kids, Families & Couples`, `${sn} Christmas Trains ${Y}: ${c.trains} Rides Near You`);
  if (c.licensed && c.trains === c.licensed) opts.unshift(`${sn} Polar Express Train Rides ${Y}: ${trJoin(L.lic.slice(0, 2))}`);
  return opts.find((x) => x.length <= 65 && x.length >= 30) || opts.find((x) => x.length <= 65) || opts[opts.length - 1];
}
function trDescState(sn, c, list, day) {
  const L = list ? trTownList(list, 3) : { lic: [], rest: [] };
  const open = list && day ? list.filter((t) => trCmpState(t, day)[0] <= 1).length : null;
  const ck = list ? list.map(trChecked).filter(Boolean).sort().pop() : "";
  const lead = c.licensed && L.lic.length ? `The Polar Express in ${trJoin(L.lic)}, plus ${c.trains - c.licensed} more ${sn} Christmas trains` : c.trains === 1 && L.rest.length ? `${sn}'s Christmas train in ${L.rest[0]}` : `${c.trains} ${sn} Christmas trains${L.rest.length ? ` in ${trJoin(L.rest)} and more` : ""}`;
  // the lowest seat price, not a lap baby's or a fee (trFromPrice)
  const lows = list ? list.map(trFromPrice).filter((n) => n > 0) : [], low = lows.length ? Math.min(...lows) : c.low;
  const tail = [open == null ? "" : open ? `${open} still on sale` : "sold out for now", isFinite(low) ? `from ${trMoney(low)}` : "", ck ? `checked ${trMonDay(ck)}` : ""].filter(Boolean).join(", ");
  // Dec 4 2026: what runs this weekend leads, because that is what a searcher wants to know first
  const wkN = list && day ? list.filter((t) => !t.dup_of && trRunsOn(t, trWeekend(day)).length).length : 0;
  const wkLead = !wkN ? "" : c.trains === 1 ? "It runs this weekend. " : wkN === c.trains ? `All ${wkN} run this weekend. ` : `${trPlural(wkN, "train")} ${wkN === 1 ? "runs" : "run"} this weekend. `;
  const opts = [...(wkLead ? [`${lead} for ${TR_YEAR}. ${wkLead}Dates, times and prices${tail ? `, ${tail}` : ""}.`, `${lead} for ${TR_YEAR}. ${wkLead}Dates, prices and tickets${isFinite(low) ? ` from ${trMoney(low)}` : ""}.`,
    `${c.trains} ${sn} Christmas trains for ${TR_YEAR}${c.licensed ? ", the Polar Express included" : ""}. ${wkLead}Dates, prices and tickets${isFinite(low) ? ` from ${trMoney(low)}` : ""}.`] : []),
    `${lead} for ${TR_YEAR}: dates, times, prices and sold-out days${tail ? `, ${tail}` : ""}.`,
    `${lead} for ${TR_YEAR}: dates, prices and tickets${tail ? `, ${tail}` : ""}.`,
    `${lead}: ${TR_YEAR} dates, prices and tickets.`,
    `${c.trains} Christmas train rides in ${sn} for ${TR_YEAR}: dates, prices and tickets for kids, families and couples.`];
  return opts.find((x) => x.length <= 160) || trClip(opts[opts.length - 1], 158);
}
function trGuideHero(st, list, day, U, T0) {
  const sn = TR_STATE_NAMES[list[0].st] || st, c = trCounts(list, day), wk = trWeekend(day);
  const A = trPickAudience(list, day);
  const wkList = list.filter((t) => trRunsOn(t, wk).length).sort((a, b) => (trBk(b) - trBk(a)) || a.sold_out - b.sold_out).slice(0, 6);
  const todayL = list.filter((t) => trDayState(t, day) === "runs");
  const lede = `Rally found <b>${trPlural(c.trains, "Christmas train ride")}</b> in ${trEsc(sn)} for ${TR_YEAR}${c.licensed ? `, including <b>${trPlural(c.licensed, "licensed Polar Express ride")}</b>` : ""}${c.santa ? `, and ${c.santa === c.trains ? "every one has" : `${c.santa} ${c.santa === 1 ? "has" : "have"}`} Santa on board or at the station` : ""}. Each ride below was checked against the railroad's own page${c.first && c.last ? `, and the season runs from ${trDateShort(c.first)} to ${trDateShort(c.last)}` : ""}.${c.today ? ` <b>${trPlural(c.today, "train")} ${c.today === 1 ? "runs" : "run"} today.</b>` : ""}`;
  const who = [
    A.kids ? `<li><b>With kids</b>${trLink(A.kids)}${A.kids.best_ages ? `: ${trEsc(trClip(A.kids.best_ages.toLowerCase(), 70))}` : ""}.</li>` : "",
    A.fam ? `<li><b>With the whole family</b>${trLink(A.fam)}${A.fam.length ? `, ${trEsc(A.fam.length.split(/[,;(]/)[0].replace(/^About /, "about ").trim())}` : ""}${A.fam.steam ? " behind a steam engine" : ""}.</li>` : "",
    A.cpl ? `<li><b>As a couple</b>${trLink(A.cpl)}${A.cpl.evening ? ", an evening ride" : ""}.</li>` : ""
  ].join("");
  const chips = [
    ["all", `All <b>${c.trains}</b>`, 1], ["lic", `Polar Express <b>${c.licensed}</b>`, c.licensed], ["santa", `Santa on board <b>${c.santa}</b>`, c.santa && c.santa < c.trains],
    ["steam", `Steam <b>${c.steam}</b>`, c.steam], ["eve", `Evening rides <b>${c.evening}</b>`, c.evening], ["wk", `This weekend <b>${c.weekend}</b>`, c.weekend]
  ].filter((x) => x[2]).map(([k, l], i) => `<button type="button" class="rtt-tr__chip" data-tr-f="${k}" aria-pressed="${i ? "false" : "true"}">${l}</button>`).join("");
  return `${TR_CSS}<section class="rtt-tr" id="rtt-tr-guide" aria-labelledby="tr-top" data-tr-state="${trEsc(st)}">
<nav class="rtt-tr__bc" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="${TR_HUB}">Christmas Train Rides</a><span aria-hidden="true">/</span><span>${trEsc(sn)}</span></nav>
<p class="rtt-tr__lede" data-tr-lede>${lede}</p>
<ul class="rtt-tr__who" role="list">${who}</ul>
<h2 class="rtt-tr__h2" id="tr-top">Find your ${trEsc(sn)} Christmas train</h2>
<div class="rtt-tr__chips" role="group" aria-label="Filter the rides">${chips}</div>
<p class="rtt-tr__note" data-tr-n aria-live="polite"></p>
${wkList.length ? `<h2 class="rtt-tr__h2" id="tr-wk">Running this weekend <span>${wk.map(trDateLong).join(" and ")}</span></h2><ul class="rtt-tr__list" role="list">${wkList.map((t) => trRow(t, day, { when: trRunsOn(t, wk).map((d) => WDN[trWd(d)]).join(" and ") + (t.times && t.times.length ? `, ${t.times.map(trTime).join(", ")}` : "") })).join("")}</ul>` : ""}
<a class="rtt-tr__all" href="${trWkUrl(st)}"><span>Christmas trains in ${trEsc(sn)} today and this weekend</span><span aria-hidden="true">→</span></a>
${U && U.length ? `<h2 class="rtt-tr__h2" id="tr-line">Just over the state line</h2><div class="rtt-tr__chips">${U.map(([o, k]) => `<a class="rtt-tr__chip" href="${trGuideUrl(o)}">${trEsc(TR_STATE_NAMES[T0(o)] || o)} <b>${k}</b></a>`).join("")}</div>` : ""}
<a class="rtt-tr__all rtt-tr__all--ghost" href="${TR_HUB}"><span>Christmas train rides near me, in every state</span><span aria-hidden="true">→</span></a>
</section>`;
}
var TR_GUIDE_JS = `<script id="rtt-tr-js">(function(){var r=document.getElementById("rtt-tr-guide");if(!r)return;var n=r.querySelector("[data-tr-n]");
var cards=[].slice.call(document.querySelectorAll("section.rtt-pe-ride[data-tr]"));
function go(k){var shown=0;cards.forEach(function(c){var ok=k==="all"||c.getAttribute("data-"+k)==="1";c.classList.toggle("is-hid",!ok);if(ok)shown++;});
r.querySelectorAll("[data-tr-f]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-tr-f")===k?"true":"false");});
n.textContent=k==="all"?"":shown+" ride"+(shown===1?"":"s")+" below match.";if(k!=="all"&&cards[0]){var f=cards.filter(function(c){return !c.classList.contains("is-hid")})[0];if(f)f.scrollIntoView({behavior:"smooth",block:"start"});}
try{if(window.gtag)window.gtag("event","train_filter",{filter:k,state:r.getAttribute("data-tr-state")});}catch(e){}}
r.addEventListener("click",function(e){var b=e.target.closest("[data-tr-f]");if(b)go(b.getAttribute("data-tr-f"));});
document.addEventListener("click",function(e){var a=e.target.closest("a[data-tr-go]");if(a)try{if(window.gtag)window.gtag("event","train_page_click",{href:a.getAttribute("href"),from:location.pathname});}catch(x){}});})();</script>`;
/* ---------- state guide upgrade (Dec 3 2026, Matt): one comparison table, the glance panel and the FAQ from the data ---------- */
// the day a ride was last checked: the newest of its status, schedule and story checks
function trChecked(t) { return [t.status_checked, t.sched_checked, t.story && t.story.checked].filter(Boolean).map((x) => String(x).slice(0, 10)).sort().pop() || ""; }
// two adults and two children, from the first adult and child fares the railroad lists (no guess when either is missing)
function trFamily4(t) {
  const tiers = t.tiers || [], a = tiers.find((x) => /\badults?\b/i.test(x[0]) && x[1] > 0), k = tiers.find((x) => /\b(?:child|children|kids?|youth)\b/i.test(x[0]) && x[1] != null);
  return a && k ? Math.round((2 * a[1] + 2 * k[1]) * 100) / 100 : null;
}
function trNoteKeys(t) { return new Set((t.notes || []).map((n) => n[0])); }
function trMinLabel(m) { if (!m) return ""; const h = Math.floor(m / 60), r = m % 60; return h ? `${h} hr${r ? ` ${r} min` : ""}` : `${m} min`; }
// where a ride stands today, in a few words, and a sort group (open first, then sold out, then over)
function trCmpState(t, day) {
  const s = trDayState(t, day);
  if (t.status === "postponed" || t.status === "cancelled") return [3, t.status === "postponed" ? "Postponed" : "Cancelled", "post"];
  if (s === "ended") return [3, `Over for ${TR_YEAR}`, "ended"];
  if (t.sold_out) return [2, "Sold out", "sold"];
  if (t.was_sold_out) return [1, `Sold out on ${trDateShort(t.stale)}`, "few"];
  if (t.few_left) return [1, "Few seats left", "few"];
  return [0, t.free ? "Free" : "On sale", "open"];
}
function trCmpNext(t, day) {
  if (trDayState(t, day) === "ended") return `Ended ${t.end ? trDateShort(t.end) : ""}`.trim();
  if (t.exact && t.dates && t.dates.length) {
    const sold = new Set(t.sold_dates || []), left = t.dates.filter((d) => d >= day), open = left.filter((d) => !sold.has(d));
    const n = (t.sold_out ? left : open)[0] || left[0];
    if (!n) return "";
    return `${n === day ? "Today" : trDateShort(n)}${left.length > 1 ? `<small>${trPlural(left.length, "day")} left</small>` : ""}`;
  }
  if (t.start && day < t.start) return `Starts ${trDateShort(t.start)}`;
  return t.end ? `Through ${trDateShort(t.end)}` : "";
}
// a ride a guide lists from across the state line (dup_of) is shown as its home-state ride, with that state named
function trHomeRides(list, byId) { const seen = new Set(), out = []; for (const t0 of list) { const t = t0.dup_of && byId ? byId.get(t0.dup_of) || t0 : t0; if (!seen.has(t.id)) { seen.add(t.id); out.push(t); } } return out; }
// Rally's picks for a state, from its own data: each pick a different ride, with the number that earns it
function trPicks(rows, day) {
  const open = rows.filter((r) => r.s[0] <= 1).map((r) => r.t), used = new Set(), out = [];
  const add = (k, ic, label, t, why) => { if (t && !used.has(t.id) && out.length < 4) { used.add(t.id); out.push({ k, ic, label, t, why }); } };
  const by = (f, cmp) => open.filter(f).sort(cmp)[0];
  const lic = by((t) => t.licensed, (a, b) => (trNextRun(a, day) || "").localeCompare(trNextRun(b, day) || ""));
  add("lic", "ticket", "The licensed Polar Express", lic, lic && `${trDateShort(trNextRun(lic, day) || lic.start)} onward`);
  const val = by((t) => trFamily4(t) != null, (a, b) => trFamily4(a) - trFamily4(b));
  add("val", "coin", "Best value for a family", val, val && `${trMoney(trFamily4(val))} for 2 adults and 2 kids`);
  const short = by((t) => t.minutes >= 15, (a, b) => a.minutes - b.minutes);
  add("short", "clock", "Shortest ride for little ones", short, short && `About ${trMinLabel(short.minutes)}`);
  const seat = by((t) => trNoteKeys(t).has("santa_seat"), (a, b) => (trNextRun(a, day) || "").localeCompare(trNextRun(b, day) || ""));
  add("seat", "star", "Santa visits every family", seat, seat && "Santa comes to your seat");
  const steam = by((t) => t.steam, () => 0);
  add("steam", "steam", "Behind a steam engine", steam, steam && (steam.minutes ? `${trMinLabel(steam.minutes)} of steam` : "A real steam locomotive"));
  const late = by((t) => (t.end || "") > `${TR_YEAR}-12-25`, (a, b) => b.end.localeCompare(a.end));
  add("late", "moon", "Still running after Christmas", late, late && `Through ${trDateShort(late.end)}`);
  const eve = by((t) => t.evening, () => 0);
  add("eve", "moon", "An evening ride under the lights", eve, eve && (eve.times && eve.times.length ? `Last train ${trTime(eve.times[eve.times.length - 1])}` : "Evening departures"));
  return out;
}
var TR_CMP_IC = {
  ticket: '<path d="M4 8a2 2 0 0 0 0 4v4h16v-4a2 2 0 0 0 0-4V4H4z"/><path d="M10 4v12" stroke-dasharray="2 2"/>',
  coin: '<circle cx="12" cy="12" r="8"/><path d="M14.5 9.5c-.5-1-1.4-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1.1 0-2-.5-2.5-1.5M12 6.5v11"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  star: '<path d="m12 4 2.4 5 5.3.6-4 3.6 1.1 5.3L12 15.8 7.2 18.5l1.1-5.3-4-3.6 5.3-.6z"/>',
  steam: '<path d="M4 17h12l3-4h1v4"/><circle cx="7" cy="19" r="1.5"/><circle cx="13" cy="19" r="1.5"/><path d="M6 13V9h6v4M8 6c0-1.5 2-1.5 2-3M12 6c0-1.5 2-1.5 2-3"/>',
  moon: '<path d="M18 14.5A7 7 0 0 1 9.5 6 7 7 0 1 0 18 14.5z"/>'
};
var TR_CMP_CSS = `<style id="rtt-cmp-css">
.rtt-cmp{--nv:#152033;--nv2:#1d2b44;--cr:#fbf5ea;--gd:#f2c14e;--co:#ee7b6c;--gr:#7fc79b;margin:26px 0 30px;color:var(--cr);background:radial-gradient(120% 90% at 50% 0%,#22324a 0%,var(--nv) 72%);border-radius:24px;padding:22px 20px 16px;box-shadow:0 18px 40px -22px rgba(21,32,51,.7);position:relative;overflow:hidden}
.rtt-cmp::before{content:"";position:absolute;inset:0;background-image:radial-gradient(1.3px 1.3px at 12% 18%,#fff8 50%,transparent 51%),radial-gradient(1px 1px at 38% 9%,#fff6 50%,transparent 51%),radial-gradient(1.2px 1.2px at 71% 14%,#fff7 50%,transparent 51%),radial-gradient(1px 1px at 88% 30%,#fff5 50%,transparent 51%);pointer-events:none}
.rtt-cmp>*{position:relative}
.rtt-post .rtt-cmp .rtt-cmp__k{margin:0 0 4px!important;font:800 12px/1.3 "Nunito",sans-serif!important;letter-spacing:.18em;text-transform:uppercase;color:var(--gd)!important}
.rtt-post .rtt-cmp .rtt-cmp__h{margin:0 0 6px!important;font:600 clamp(22px,3vw,28px)/1.2 "Fraunces",Georgia,serif!important;color:#fff!important}
.rtt-post .rtt-cmp .rtt-cmp__p{margin:0 0 16px!important;font:500 15px/1.55 "Nunito",sans-serif!important;color:#c9d2e0!important;max-width:60ch}
.rtt-cmp__p b{color:#fff}
.rtt-cmp__picks{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:10px;margin:0 0 18px!important;padding:0!important;list-style:none}
.rtt-post .rtt-cmp__picks li{display:grid;margin:0!important;padding:0!important}
.rtt-post .rtt-cmp__picks li::before{content:none!important}
.rtt-cmp__pick{display:grid;grid-template-columns:auto 1fr;gap:3px 12px;align-items:start;padding:14px 16px 13px;border-radius:16px;background:var(--cr);color:#2b2622!important;text-decoration:none!important;border:2px solid transparent;transition:transform .15s,border-color .15s}
.rtt-cmp__pick:hover,.rtt-cmp__pick:focus-visible{transform:translateY(-2px);border-color:var(--gd);outline:none}
.rtt-cmp__pick svg{grid-row:span 3;width:34px;height:34px;padding:6px;border-radius:50%;background:#152033;color:var(--gd);fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.rtt-cmp .rtt-cmp__pick small{display:block;margin:0;font:800 11px/1.3 "Nunito",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#b4441a}
.rtt-cmp__pick b{font:700 16px/1.25 "Fraunces",Georgia,serif;color:#2b2622}
.rtt-cmp__pick span{font:600 13.5px/1.4 "Nunito",sans-serif;color:#5f5650}
.rtt-cmp__f{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.rtt-cmp__f button{padding:7px 14px;border-radius:999px;border:1.5px solid #ffffff40;background:transparent;color:var(--cr);font:800 13px/1.2 "Nunito",sans-serif;cursor:pointer}
.rtt-cmp__f button[aria-pressed="true"]{background:var(--gd);border-color:var(--gd);color:#152033}
.rtt-cmp__board{border-radius:16px;background:var(--nv2);overflow:hidden;border:1px solid #ffffff14}
.rtt-cmp table{width:100%;border-collapse:collapse;table-layout:fixed;margin:0!important;font:600 14px/1.45 "Nunito",sans-serif;color:var(--cr)}
.rtt-cmp__n i{white-space:normal!important}.rtt-cmp .rtt-cmp__nx{white-space:normal;font-size:13.5px}.rtt-cmp .rtt-cmp__s{white-space:normal;align-items:flex-start}.rtt-cmp .rtt-cmp__s::before{flex:none;margin-top:4px}.rtt-cmp tbody th a{overflow-wrap:anywhere}
.rtt-cmp__calc{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:0 0 12px;font:700 13.5px/1.3 "Nunito",sans-serif;color:#c9d2e0}
.rtt-cmp__st{display:inline-flex;align-items:center;gap:6px}.rtt-cmp__st button{width:30px;height:30px;border-radius:50%;border:1.5px solid #ffffff40;background:transparent;color:var(--cr);font:800 16px/1 "Nunito",sans-serif;cursor:pointer}.rtt-cmp__st button:hover{border-color:var(--gd)}.rtt-cmp__st output{min-width:18px;text-align:center;color:#fff;font-weight:800}
.rtt-cmp__me{padding:7px 14px;border-radius:999px;border:1.5px solid var(--gd);background:transparent;color:var(--gd);font:800 13px/1.2 "Nunito",sans-serif;cursor:pointer}.rtt-cmp__me[aria-pressed="true"]{background:var(--gd);color:#152033}
.rtt-cmp__mi{display:none;margin-top:4px;font:800 12px/1.3 "Nunito",sans-serif;color:var(--gd)}.rtt-cmp.is-near .rtt-cmp__mi{display:block}
.rtt-cmp thead th{padding:10px 12px;font:800 11px/1.3 "Nunito",sans-serif;letter-spacing:.14em;text-transform:uppercase;text-align:left;color:var(--gd);background:#0f1828;border:0}
.rtt-cmp tbody tr{border-top:1px solid #ffffff12}
.rtt-cmp tbody th,.rtt-cmp tbody td{padding:12px 10px;vertical-align:top;text-align:left;border:0;background:none;color:var(--cr)}
.rtt-cmp tbody th a{font:700 16px/1.25 "Fraunces",Georgia,serif;color:#fff!important;text-decoration:underline;text-decoration-color:#ffffff40;text-underline-offset:3px}
.rtt-cmp tbody th a:hover{text-decoration-color:var(--gd)}
.rtt-cmp table small{display:block;margin-top:2px;font:600 12.5px/1.35 "Nunito",sans-serif;color:#a9b4c6}
.rtt-cmp .rtt-cmp__lic{display:inline-block;white-space:nowrap;margin-top:4px;padding:1px 7px;border-radius:999px;background:var(--co);color:#2b2622;font:800 10.5px/1.6 "Nunito",sans-serif;letter-spacing:.06em;text-transform:uppercase}
.rtt-cmp__pr{white-space:nowrap}.rtt-cmp__nx{font:700 14.5px/1.25 ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace;letter-spacing:.02em;color:var(--gd);white-space:nowrap}
.rtt-cmp__s{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;font:800 13px/1.3 "Nunito",sans-serif}
.rtt-cmp__s::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--gr);box-shadow:0 0 0 3px #7fc79b2e,0 0 10px #7fc79b}
.rtt-cmp__s--few::before{background:var(--gd);box-shadow:0 0 0 3px #f2c14e2e,0 0 10px var(--gd)}
.rtt-cmp__s--sold::before{background:var(--co);box-shadow:0 0 0 3px #ee7b6c2e,0 0 10px var(--co)}
.rtt-cmp__s--ended::before,.rtt-cmp__s--post::before{background:#7b8698;box-shadow:none}
.rtt-cmp__n{display:flex;flex-wrap:wrap;gap:5px}
.rtt-cmp__n i{font-style:normal;padding:2px 8px;border-radius:8px;background:#ffffff12;color:#e5ebf4;font:700 12px/1.5 "Nunito",sans-serif;white-space:nowrap}
.rtt-cmp tr[data-tr-cmp="ended"]{opacity:.6}
.rtt-cmp tr.is-hid{display:none}
.rtt-post .rtt-cmp .rtt-cmp__fine{margin:12px 2px 0!important;font:500 12.5px/1.5 "Nunito",sans-serif!important;color:#a9b4c6!important}
@media (max-width:720px){
.rtt-cmp{padding:18px 12px 12px;border-radius:20px}
.rtt-cmp thead{display:none}
.rtt-cmp table,.rtt-cmp tbody,.rtt-cmp tr,.rtt-cmp th,.rtt-cmp td{display:block}
.rtt-cmp tbody tr{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px;padding:14px 14px 12px;border-top:1px solid #ffffff14}
.rtt-cmp tbody th{grid-column:1/-1;padding:0}
.rtt-cmp tbody td{padding:0}
.rtt-cmp tbody td::before{content:attr(data-l);display:block;margin-bottom:1px;font:800 10.5px/1.3 "Nunito",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#8e9ab0}
.rtt-cmp tbody td[data-l="Good to know"]{grid-column:1/-1}
.rtt-cmp tbody td:empty{display:none}
.rtt-cmp__picks{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:84%;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:4px!important;-webkit-overflow-scrolling:touch}
.rtt-post .rtt-cmp__picks li{scroll-snap-align:start}
}
@media (prefers-reduced-motion:reduce){.rtt-cmp__pick{transition:none}}
</style>`;
var TR_CMP_JS = `<script id="rtt-cmp-js">(function(){var r=document.getElementById("compare");if(!r)return;var rows=[].slice.call(r.querySelectorAll("tbody tr"));
r.addEventListener("click",function(e){var b=e.target.closest("[data-cmp-f]");if(!b)return;var k=b.getAttribute("data-cmp-f");
r.querySelectorAll("[data-cmp-f]").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
rows.forEach(function(tr){var on=k==="all"||(" "+tr.getAttribute("data-f")+" ").indexOf(" "+k+" ")>=0;tr.classList.toggle("is-hid",!on)});
try{if(window.gtag)gtag("event","train_compare_filter",{filter:k})}catch(x){}});
var fam={a:2,k:2};function money(n){return "$"+(Math.round(n*100)/100).toLocaleString("en-US",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})}
function reprice(){rows.forEach(function(tr){var a=+tr.getAttribute("data-pa"),k=+tr.getAttribute("data-pk"),s=tr.querySelector(".rtt-cmp__fam");if(!s||!tr.hasAttribute("data-pa"))return;s.textContent=money(fam.a*a+fam.k*k)+" for "+fam.a+" adult"+(fam.a===1?"":"s")+(fam.k?", "+fam.k+" kid"+(fam.k===1?"":"s"):"")})}
[].forEach.call(r.querySelectorAll(".rtt-cmp__st"),function(g){var key=g.getAttribute("data-st"),bs=g.querySelectorAll("button"),o=g.querySelector("output");function set(v){fam[key]=Math.max(key==="a"?1:0,Math.min(10,v));o.textContent=fam[key];reprice()}bs[0].addEventListener("click",function(){set(fam[key]-1)});bs[1].addEventListener("click",function(){set(fam[key]+1)})});
var me=r.querySelector(".rtt-cmp__me");function km(a,b,c,d){var R=3958.8,p=Math.PI/180,x=Math.sin((c-a)*p/2),y=Math.sin((d-b)*p/2),h=x*x+Math.cos(a*p)*Math.cos(c*p)*y*y;return 2*R*Math.asin(Math.sqrt(h))}
function sortBy(lat,lng,where){var tb=r.querySelector("tbody");rows.forEach(function(tr){var la=tr.getAttribute("data-lat");tr._d=la?km(lat,lng,+la,+tr.getAttribute("data-lng")):1e9;var m=tr.querySelector("[data-mi]");if(m)m.textContent=tr._d<1e9?Math.max(1,Math.round(tr._d))+" miles from "+(where||"you"):""});
rows.slice().sort(function(a,b){return a._d-b._d}).forEach(function(tr){tb.appendChild(tr)});r.classList.add("is-near");me.setAttribute("aria-pressed","true");me.textContent="Sorted by distance";
var secs=[].slice.call(document.querySelectorAll("section.rtt-pe-ride[data-lat]"));if(secs.length>1){secs.forEach(function(s){s._d=km(lat,lng,+s.getAttribute("data-lat"),+s.getAttribute("data-lng"))});var first=secs[0],par=first.parentNode;secs.sort(function(a,b){return a._d-b._d});var mark=document.createComment("rides");par.insertBefore(mark,first);secs.forEach(function(s){par.insertBefore(s,mark)})}
try{window.gtag&&gtag("event","train_compare_near",{where:where?"ip":"gps"})}catch(x){}}
function viaIp(){fetch("/christmas-train-rides/near.json",{credentials:"omit"}).then(function(x){return x.json()}).then(function(j){if(j&&j.lat!=null)sortBy(j.lat,j.lng,j.where);else{me.textContent="Location unavailable"}}).catch(function(){me.textContent="Location unavailable"})}
if(me)me.addEventListener("click",function(){me.textContent="Finding you…";if(navigator.geolocation)navigator.geolocation.getCurrentPosition(function(p){sortBy(p.coords.latitude,p.coords.longitude,"")},viaIp,{timeout:8000,maximumAge:6e5});else viaIp()});
})();</script>`;
function trCompare(st, list, day, byId) {
  const sn = TR_STATE_NAMES[list[0].st] || st;
  const rows = trHomeRides(list, byId).map((t) => ({ t, s: trCmpState(t, day), n: trNextRun(t, day) || "9999" }))
    .sort((a, b) => a.s[0] - b.s[0] || a.n.localeCompare(b.n) || trShortName(a.t).localeCompare(trShortName(b.t)));
  const k = (g) => rows.filter((r) => r.s[2] === g).length, open = k("open") + k("few"), checked = rows.map((r) => trChecked(r.t)).filter(Boolean).sort();
  const sum = [open ? `<b>${open} of ${rows.length}</b> still on sale${k("few") ? `, ${k("few")} of them nearly full` : ""}` : `<b>None of the ${rows.length}</b> still on sale`, k("sold") ? `<b>${k("sold")}</b> sold out` : "", k("ended") ? `<b>${k("ended")}</b> over for ${TR_YEAR}` : ""].filter(Boolean).join(" · ");
  const picks = rows.length > 1 ? trPicks(rows, day) : [];
  const ic = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${TR_CMP_IC[n]}</svg>`;
  const pk = picks.length ? `<ul class="rtt-cmp__picks" role="list">${picks.map((p) => `<li><a class="rtt-cmp__pick" href="${trEsc(p.t.page)}" data-tr-go>${ic(p.ic)}<small>${trEsc(p.label)}</small><b>${trEsc(trShortName(p.t))}${p.t.town ? `, ${trEsc(p.t.town)}` : ""}</b><span>${trEsc(p.why || "")}</span></a></li>`).join("")}</ul>` : "";
  const tr = rows.map(({ t, s }) => {
    const ks = trNoteKeys(t), f4 = trFamily4(t), ck = trChecked(t), price = trPrice(t);
    const santa = ks.has("no_santa") || t.santa === false ? "No" : ks.has("santa_seat") ? "At your seat" : t.santa ? "Yes" : "";
    const notes = (t.notes || []).filter((n) => !/^(?:santa_seat|no_santa)$/.test(n[0])).map((n) => n[1]);
    const f = [s[0] <= 1 ? "open" : "", ks.has("santa_seat") ? "seat" : "", t.minutes && t.minutes <= 60 ? "short" : "", t.evening ? "eve" : "", t.steam ? "steam" : ""].filter(Boolean).join(" ");
    const tz = t.tiers || [], ta = tz.find((x) => /\badults?\b/i.test(x[0]) && x[1] > 0), tk = tz.find((x) => /\b(?:child|children|kids?|youth)\b/i.test(x[0]) && x[1] != null);
    return `<tr data-tr-cmp="${trEsc(s[2])}" data-f="${f}"${ta && tk ? ` data-pa="${ta[1]}" data-pk="${tk[1]}"` : ""}${t.lat != null ? ` data-lat="${t.lat}" data-lng="${t.lng}"` : ""}><th scope="row"><a href="${trEsc(t.page)}" data-tr-go>${trEsc(trShortName(t))}</a><small>${trEsc(t.town || "")}${t.state !== st ? `, ${trEsc(t.st)}` : ""}</small>${t.licensed ? '<span class="rtt-cmp__lic">Polar Express</span>' : ""}<span class="rtt-cmp__mi" data-mi></span></th>`
      + `<td data-l="Next train">${((nx) => { const i = nx.indexOf("<small>"); return `<span class="rtt-cmp__nx">${i < 0 ? nx || "&mdash;" : nx.slice(0, i)}</span>${i < 0 ? "" : nx.slice(i)}`; })(trCmpNext(t, day))}</td>`
      + `<td data-l="Tickets"><span class="rtt-cmp__s rtt-cmp__s--${s[2]}">${trEsc(s[1])}</span></td>`
      + `<td data-l="Price">${price ? `<span class="rtt-cmp__pr">${trEsc(price)}</span>` : f4 != null ? "" : "See ride"}${f4 != null ? `<small class="rtt-cmp__fam">${trMoney(f4)} for 2 adults, 2 kids</small>` : ""}</td>`
      + `<td data-l="Length">${trEsc(trMinLabel(t.minutes))}</td>`
      + `<td data-l="Santa">${trEsc(santa)}</td>`
      + `<td data-l="Good to know">${notes.length ? `<span class="rtt-cmp__n">${notes.map((n) => `<i>${trEsc(n)}</i>`).join("")}</span>` : ""}</td></tr>`;
  }).join("");
  const has = (f) => rows.filter((r) => new RegExp(`(?:^| )${f}(?: |$)`).test([r.s[0] <= 1 ? "open" : "", trNoteKeys(r.t).has("santa_seat") ? "seat" : "", r.t.minutes && r.t.minutes <= 60 ? "short" : "", r.t.evening ? "eve" : "", r.t.steam ? "steam" : ""].join(" "))).length;
  const fl = [["all", "All", rows.length], ["open", "Still on sale", has("open")], ["seat", "Santa at your seat", has("seat")], ["short", "An hour or less", has("short")], ["eve", "Evening", has("eve")], ["steam", "Steam", has("steam")]]
    .filter(([key, , n]) => key === "all" || (n && n < rows.length));
  const filters = rows.length > 3 && fl.length > 1 ? `<div class="rtt-cmp__f" role="group" aria-label="Show rides">${fl.map(([key, l, n], i) => `<button type="button" data-cmp-f="${key}" aria-pressed="${i ? "false" : "true"}">${trEsc(l)} ${n}</button>`).join("")}</div>` : "";
  return `${TR_CMP_CSS}<div class="rtt-cmp" id="compare" data-tr-compare>
<p class="rtt-cmp__k">Departures board · ${trEsc(sn)}</p><p class="rtt-cmp__h">Every ${trEsc(sn)} Christmas train, side by side</p>
<p class="rtt-cmp__p">${sum}.</p>
${pk}${filters}${rows.length > 1 ? `<div class="rtt-cmp__calc"><span>Your family:</span><span class="rtt-cmp__st" data-st="a"><button type="button" aria-label="One fewer adult">−</button><output aria-live="polite">2</output> adults<button type="button" aria-label="One more adult">+</button></span><span class="rtt-cmp__st" data-st="k"><button type="button" aria-label="One fewer child">−</button><output aria-live="polite">2</output> kids<button type="button" aria-label="One more child">+</button></span><button type="button" class="rtt-cmp__me" aria-pressed="false">Sort by distance from me</button></div>` : ""}<div class="rtt-cmp__board" tabindex="0" role="region" aria-label="${trEsc(sn)} Christmas trains compared"><table><colgroup><col style="width:21%"><col style="width:14%"><col style="width:14%"><col style="width:15%"><col style="width:9%"><col style="width:8%"><col></colgroup><thead><tr><th scope="col">Ride</th><th scope="col">Next train</th><th scope="col">Tickets</th><th scope="col">Price</th><th scope="col">Length</th><th scope="col">Santa</th><th scope="col">Good to know</th></tr></thead><tbody>${tr}</tbody></table></div>
<p class="rtt-cmp__fine">Checked against each railroad's own page${checked.length ? `, most recently ${trMonDay(checked[checked.length - 1])}` : ""}. Family prices use the railroad's adult and child fares, before fees. Ticket status can change by the hour; each ride's page has its latest dates.</p>
</div>${TR_CMP_JS}`;
}
// the "at a glance" panel, from today's data instead of the November text
function trGlanceFacts(st, list, day, byId) {
  const live = trHomeRides(list, byId), c = trCounts(live, day), lic = live.filter((t) => t.licensed).map((t) => t.town).filter(Boolean);
  const cheap = live.filter((t) => !t.free && t.price_low > 0 && trDayState(t, day) !== "ended" && !t.sold_out).sort((a, b) => a.price_low - b.price_low)[0];
  const late = live.filter((t) => (t.end || "") > `${TR_YEAR}-12-25` && trDayState(t, day) !== "ended");
  const ck = live.map(trChecked).filter(Boolean).sort().pop();
  const open = live.filter((t) => trCmpState(t, day)[0] <= 1).length, sold = live.filter((t) => trCmpState(t, day)[2] === "sold").length;
  const dl = [["Holiday trains", `${live.length} for ${TR_YEAR}`], ["Licensed Polar Express", lic.length ? lic.join(", ") : "None this year"],
    ["Season", c.first && c.last ? `${trMonDay(c.first)} to ${trMonDay(c.last)}, ${TR_YEAR}` : ""], ["Still on sale", `${open} of ${live.length}${sold ? `; ${sold} sold out` : ""}`],
    ["Lowest fare still on sale", cheap ? `${trPrice(cheap)} (${trShortName(cheap)}${cheap.town ? `, ${cheap.town}` : ""})` : ""], ["After Christmas", late.length ? late.map((t) => `${trShortName(t)}${t.town ? `, ${t.town}` : ""} (to ${trDateShort(t.end)})`).join("; ") : "None"],
    ["Last checked", ck ? `<time datetime="${ck}">${trMonDay(ck)}, ${ck.slice(0, 4)}</time>` : ""]].filter((x) => x[1]);
  return dl.map(([a, b]) => `<dt>${trEsc(a)}</dt><dd>${/^<time/.test(b) ? b : trEsc(b)}</dd>`).join("");
}
// repeated template sentences in the FAQ (Dec 3 2026): drop the "compare before they drive" line everywhere and keep the
// events-guide pointer once, in the visible answers and in the FAQPage alike, so the two still match word for word
var TR_FAQ_DROP = / Each [A-Z][A-Za-z .]+ ride on this page lists dates, prices and the booking link, so [^.<"]+? families can compare before they drive\./g;
var TR_FAQ_ONCE = / For (?:Santa )?story times and breakfasts with Santa in [^.<"]+?, see our (?:<a href="[^"]+">)?Christmas events for kids in [^.<"]+? guide(?:<\/a>)?\./g;
function trTidyGuide(html) {
  const parts = html.split(/(<script\b[^>]*>[\s\S]*?<\/script>)/);
  let seenHtml = false;
  return parts.map((p, i) => {
    if (i % 2) { if (!/FAQPage/.test(p)) return p; let seen = false; return p.replace(TR_FAQ_DROP, "").replace(TR_FAQ_ONCE, (m) => (seen ? "" : (seen = true, m))); }
    return p.replace(TR_FAQ_DROP, "").replace(TR_FAQ_ONCE, (m) => (seenHtml ? "" : (seenHtml = true, m)))
      // one book promo per guide: the flipbook stays; the buy boxes after the essay and in the closing card go
      .replace(/<div class="rtt-post__cta">(?:(?!<\/div>)[\s\S])*?<a class="rtt-post__btn" href="https:\/\/www\.amazon\.com\/[^"]*"[\s\S]*?<\/a><\/div>/g, "")
      .replace(/<div class="rtt-pf__buy">[\s\S]*?<\/a>\s*<\/div>/g, "");
  }).join("");
}
/* ---------- state guide drop-downs with an ad when opened, and the train gift guides (Dec 3 2026, Matt) ---------- */
// The reference sections after the rides (which train to pick, drive times, the state's notes) fold into drop-downs,
// and so do the sources. Each heading stays in the page (inside its summary) for search and the table of contents.
// The first time a drop-down opens it gets one in-feed AdSense unit, at most 3 a page, none for ad-free visitors.
// Its card is marked rtt-ad so the site-wide auto ad note leaves it alone (the card has its own label). If the unit
// was pushed before AdSense was ready it is pushed once more after 4 seconds.
// The "Have a train lover aged 1 to 10?" gift guides from the ride pages sit after the rides.
function trFoldPeek(body) {
  const p = /<p\b[^>]*>([\s\S]*?)<\/p>/.exec(body);
  const t = p ? trUnEnt(p[1].replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim() : "";
  if (t) return trClip(t, 120);
  const rows = (body.match(/<tr\b/g) || []).length;
  return rows > 1 ? `A table, ${rows - 1} rows` : "";
}
function trFold(key, h2, body) {
  const pk = trFoldPeek(body);
  return `<details class="rtt-fold" data-fold="${trEsc(key)}"><summary class="rtt-fold__sum">${h2}${pk ? `<span class="rtt-fold__peek">${trEsc(pk)}</span>` : ""}<span class="rtt-fold__chev" aria-hidden="true"></span></summary><div class="rtt-fold__body">${body}</div></details>`;
}
function trGuideGifts(st, sn) {
  const tags = Array.from({ length: 10 }, (_, i) => i + 1).map((n) => `<li><a class="rtt-gf__tag" href="${TR_GIFT_URL(n)}" data-gift-age="${n}" aria-label="Christmas train gifts for ${n === 1 ? "1 year olds" : n + " year olds"}"><span class="rtt-gf__n">${n}</span><span class="rtt-gf__l" data-l="${n === 1 ? "year old" : "year olds"}"></span></a></li>`).join("");
  return `<section class="rtt-gf" aria-labelledby="tr-gifts"><div class="rtt-gf__bow" aria-hidden="true"></div><p class="rtt-rp__eb rtt-gf__eb">Rally's train gift guides for ${trEsc(sn)} families</p><h2 class="rtt-gf__h" id="tr-gifts">Have a train lover aged 1 to 10?</h2><p class="rtt-gf__p">Pick an age. Each one has its own guide, from first wooden trains for the youngest riders to sets to build and run after your Christmas train ride in ${trEsc(sn)}.</p><ul class="rtt-gf__ages" role="list" aria-label="Christmas train gift guides by age">${tags}</ul></section><script id="rtt-gf-js">(function(){var g=document.querySelector(".rtt-gf");g&&g.addEventListener("click",function(e){var a=e.target.closest("a[data-gift-age]");if(a)try{window.gtag&&gtag("event","gift_guide_click",{age:+a.getAttribute("data-gift-age"),place:"state_guide",state:${JSON.stringify(st)}})}catch(x){}})})();</script>`;
}
var TR_GF_CSS = () => `<style id="rtt-gf-css">.rtt-gf .rtt-rp__eb{font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.14em;text-transform:uppercase}
${TR_RP_CSS.split("\n").filter((l) => /^\.rtt-gf|^@media[^{]*\{\.rtt-gf/.test(l)).join("\n")}
.rtt-gf a:focus-visible{outline-color:#f2c14e!important}
.rtt-post .rtt-gf .rtt-gf__eb{font-size:12px!important;line-height:1.35!important}.rtt-post .rtt-gf .rtt-gf__p{font-size:15.5px!important;line-height:1.55!important}.rtt-post .rtt-gf .rtt-gf__h{line-height:1.15!important}</style>`;
var TR_FOLD_CSS = `<style id="rtt-fold-css">
.rtt-post details.rtt-fold{margin:22px 0 0!important;padding:0!important;background:#fff;border:1px solid rgba(43,38,34,.1);border-radius:20px;overflow:hidden;transition:box-shadow .2s}
.rtt-post details.rtt-fold[open]{box-shadow:0 18px 36px -28px rgba(23,34,53,.55)}
.rtt-post .rtt-fold__sum{position:relative;display:block;padding:18px 58px 16px 20px;cursor:pointer;list-style:none;-webkit-tap-highlight-color:transparent}
.rtt-post .rtt-fold__sum::-webkit-details-marker{display:none}.rtt-post .rtt-fold__sum::marker{content:""}
.rtt-post .rtt-fold__sum:hover{background:#fffaf2}
.rtt-post .rtt-fold__sum:focus-visible{outline:3px solid #b8443a;outline-offset:-3px;border-radius:20px}
.rtt-post .rtt-fold__sum h2{margin:0!important;padding:0!important;font-size:clamp(20px,2.8vw,25px)!important;line-height:1.2!important}
.rtt-post .rtt-fold__peek{display:block;margin:6px 0 0;font:500 14.5px/1.5 "Nunito",sans-serif;color:#6b5f55}
.rtt-post details.rtt-fold[open] .rtt-fold__peek{display:none}
.rtt-fold__chev{position:absolute;right:18px;top:20px;width:30px;height:30px;border-radius:50%;background:#152033;transition:transform .25s}
.rtt-fold__chev::before{content:"";position:absolute;left:10px;top:8px;width:8px;height:8px;border:solid #f2c14e;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}
details.rtt-fold[open] .rtt-fold__chev{transform:rotate(180deg)}
.rtt-post .rtt-fold__body{padding:4px 20px 20px;animation:rtt-fold-open .3s ease-out}
.rtt-post .rtt-fold__body::after{content:"";display:table;clear:both}
@keyframes rtt-fold-open{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.rtt-post .rtt-post__box details.rtt-fold{margin:0 0 10px!important;background:transparent;border:0;border-radius:0;box-shadow:none!important}
.rtt-post .rtt-post__box .rtt-fold__sum{padding:4px 44px 4px 0}.rtt-post .rtt-post__box .rtt-fold__sum:hover{background:transparent}
.rtt-post .rtt-post__box .rtt-fold__chev{top:2px;right:0;width:26px;height:26px}.rtt-post .rtt-post__box .rtt-fold__chev::before{left:8.5px;top:6.5px}
.rtt-post .rtt-post__box .rtt-fold__body{padding:6px 0 0}
.rtt-fold__ad{margin:20px 0 0;padding:14px 14px 12px;border-radius:16px;background:linear-gradient(180deg,#fbf5ea,#fff);border:1px dashed rgba(43,38,34,.18);min-height:140px;animation:rtt-fold-open .4s ease-out}
.rtt-fold__adl{display:flex;align-items:center;justify-content:center;gap:8px;margin:0 0 8px;font:800 10.5px/1.2 "Nunito",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#6b5f55}
.rtt-fold__adl::before,.rtt-fold__adl::after{content:"";flex:0 1 38px;height:1px;background:rgba(43,38,34,.18)}
.rtt-post__faq details>.rtt-fold__ad{margin:6px 0 14px}
.rtt-post details.rtt-fold--ride{margin:4px 0 16px!important;border-radius:14px;background:#f5f8fc;border-color:#dfe7f1;box-shadow:none!important}
.rtt-post .rtt-fold--ride .rtt-fold__sum{padding:12px 52px 12px 16px}
.rtt-post .rtt-fold--ride .rtt-fold__sum:hover{background:#eef3fa}
.rtt-fold__lbl{display:block;font:800 15px/1.35 "Nunito",sans-serif;color:#152033}
.rtt-post .rtt-fold--ride .rtt-fold__peek{margin-top:2px;font-size:13.5px}
.rtt-post .rtt-fold--ride .rtt-fold__chev{top:50%;margin-top:-13px;right:14px;width:26px;height:26px}
.rtt-post .rtt-fold--ride .rtt-fold__chev::before{left:8.5px;top:6.5px}
.rtt-post .rtt-fold--ride[open] .rtt-fold__chev{transform:rotate(180deg)}
.rtt-post .rtt-fold--ride .rtt-fold__body{padding:0 16px 14px}
.rtt-post .rtt-fold--ride dl{margin:0!important;padding:4px 0 0!important;background:transparent!important;border-top:1px solid #dfe7f1;border-radius:0!important}
.rtt-post .rtt-fold--ride .rtt-ride-near{margin:12px 0 0!important}
.rtt-post .rtt-pe-ride .rtt-pe-ride__teaser{margin-bottom:12px!important}
.rtt-post .rtt-fold--plan .rtt-fold__k{margin:0 0 4px!important;font:800 12px/1.3 "Nunito",sans-serif!important;letter-spacing:.14em;text-transform:uppercase;color:#b8443a!important}
.rtt-post .rtt-fold--plan .rtt-fold__h{margin:0!important;font:600 clamp(20px,2.8vw,25px)/1.2 "Fraunces",Georgia,serif!important;color:#2b2622!important}
.rtt-post .rtt-fold--plan .rtt-plan{margin:0!important;padding:0!important;border:0!important;background:transparent!important}
.rtt-post .rtt-plan--find{margin:12px 0 28px!important}
@media (max-width:560px){.rtt-post .rtt-fold__sum{padding:16px 52px 14px 16px}.rtt-post .rtt-fold__body{padding:2px 16px 16px}.rtt-fold__chev{right:14px;top:16px}.rtt-post .rtt-fold--ride .rtt-fold__sum{padding:11px 48px 11px 14px}.rtt-post .rtt-fold--ride .rtt-fold__body{padding:0 14px 12px}.rtt-post .rtt-fold--ride .rtt-fold__chev{right:12px;top:50%}.rtt-post .rtt-pe-ride h3{font-size:22px!important;line-height:1.2!important}}
@media (prefers-reduced-motion:reduce){.rtt-post .rtt-fold__body,.rtt-fold__ad{animation:none}.rtt-fold__chev{transition:none}}
</style>`;
var TR_FOLD_JS = () => `<script id="rtt-fold-js">(function(){
function noAds(){try{if(window.rttNoAds||document.documentElement.classList.contains("rtt-adfree")||localStorage.getItem("rtt-adfree")||sessionStorage.getItem("rtt-af-v")==="1")return true}catch(e){}return false}
var asked=false,n=0,MAX=3,faq=false;
function lib(){if(asked||document.querySelector('script[src*="adsbygoogle.js"]')){asked=true;return}asked=true;var s=document.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${TR_AD.client}";document.head.appendChild(s)}
function ad(box,isFaq){if(noAds()||n>=MAX||box.querySelector(".rtt-fold__ad")||(isFaq&&faq))return;n++;if(isFaq)faq=true;var w=document.createElement("aside");w.className="rtt-fold__ad rtt-ad";w.setAttribute("aria-label","Advertisement");w.innerHTML='<span class="rtt-fold__adl">Advertisement</span><ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="${TR_AD.layout}" data-ad-client="${TR_AD.client}" data-ad-slot="${TR_AD.slot}"></ins>';(box.querySelector(".rtt-fold__adslot")||box).appendChild(w);lib();var go=function(){try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}};go();setTimeout(function(){var i=w.querySelector("ins");if(i&&!i.getAttribute("data-adsbygoogle-status"))go()},4000)}
function seen(d,k){if(d.getAttribute("data-seen"))return;d.setAttribute("data-seen","1");try{window.gtag&&gtag("event","guide_section_open",{section:k})}catch(e){}}
[].forEach.call(document.querySelectorAll("details.rtt-fold"),function(d){d.addEventListener("toggle",function(){if(!d.open)return;seen(d,d.getAttribute("data-fold"));ad(d.querySelector(".rtt-fold__body"),false)})});
[].forEach.call(document.querySelectorAll(".rtt-post__faq details"),function(d){d.addEventListener("toggle",function(){if(d.open)ad(d,true)})});
function openTo(h){if(!h)return;var t=document.getElementById(h);var d=t&&(t.closest("details.rtt-fold")||t.querySelector&&t.querySelector(":scope>details.rtt-fold"));if(d&&!d.open){d.open=true}}
openTo(location.hash.slice(1));window.addEventListener("hashchange",function(){openTo(location.hash.slice(1))});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(a)openTo(a.getAttribute("href").slice(1))},true);
})();</script>`;
function trUnEnt(x) { return String(x || "").replace(/&rsquo;|&#8217;/g, "’").replace(/&lsquo;/g, "‘").replace(/&ldquo;/g, "“").replace(/&rdquo;/g, "”").replace(/&nbsp;/g, " ").replace(/&middot;/g, "·").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, "&"); }
// end of the element that opens at i (same tag, nesting counted); -1 if unbalanced
function trElEnd(html, i) {
  const tag = (/^<([a-z0-9]+)/i.exec(html.slice(i)) || [])[1]; if (!tag) return -1;
  const re = new RegExp(`<${tag}\\b|</${tag}>`, "gi"); re.lastIndex = i; let d = 0, m;
  while ((m = re.exec(html))) { d += m[0][1] === "/" ? -1 : 1; if (!d) return m.index + m[0].length; }
  return -1;
}
function trCut(html, re) { const m = re.exec(html); if (!m) return [html, ""]; const e = trElEnd(html, m.index); return e < 0 ? [html, ""] : [html.slice(0, m.index) + html.slice(e), html.slice(m.index, e)]; }
// one breadcrumb per guide (Dec 3 2026): Squarespace's post data names "Christmas Train Rides by State" as the parent and the
// Worker's names the hub; two BreadcrumbLists left Google to choose. The hub path stays, matching the visible breadcrumb.
function trOneBreadcrumb(html, url) {
  return html.replace(/<script type="application\/ld\+json"(?![^>]*id="rtt-tr-ld")([^>]*)>([\s\S]*?)<\/script>/g, (m, attrs, body) => {
    if (!body.includes('"BreadcrumbList"')) return m;
    try {
      const j = JSON.parse(body), g = j["@graph"]; if (!Array.isArray(g)) return m;
      const drop = new Set(g.filter((n) => n && n["@type"] === "BreadcrumbList").map((n) => n["@id"]).filter(Boolean));
      if (!drop.size) return m;
      j["@graph"] = g.filter((n) => !(n && n["@type"] === "BreadcrumbList"));
      const fix = (o) => { if (Array.isArray(o)) o.forEach(fix); else if (o && typeof o === "object") for (const k of Object.keys(o)) { const v = o[k]; if (k === "breadcrumb" && v && drop.has(v["@id"])) o[k] = { "@id": url + "#trains-breadcrumb" }; else fix(v); } };
      fix(j["@graph"]);
      return `<script type="application/ld+json"${attrs}>${trJson(j)}</script>`;
    } catch (e) { return m; }
  });
}
/* ---------- state guide usability round (Dec 3 2026, Matt: "do it all") ---------- */
// a/an before the state names that start with a vowel sound ("an Ohio Christmas train"), the real last-checked date in
// the fine print, the "short version" list out (the departures board says it all), a jump bar on phones, each ride's
// photo, a nearby ride that still has seats when one is sold out or over, and an add-to-calendar link for its next date.
var TR_AN = /\b([Aa]) (?=(?:Alabama|Alaska|Arizona|Arkansas|Idaho|Illinois|Indiana|Iowa|Ohio|Oklahoma|Oregon)\b)/g;
async function trRideImages(env, rides) {
  const m = new Map(); if (!env) return m;
  await Promise.all(rides.map(async (t) => { try { const v = await trImage(env, `trains/ride/${t.id}`) || (t.event ? await trImage(env, t.event.split("/").pop()) : null); if (v) m.set(t.id, v); } catch (e) { } }));
  return m;
}
function trRideAlt(t, T, day) {
  const s = trCmpState(t, day); if (s[0] < 2 || t.lat == null) return null;
  const alt = (T.uniq || []).filter((x) => x.id !== t.id && x.lat != null && trCmpState(x, day)[0] <= 1 && trDayState(x, day) !== "ended")
    .map((x) => [x, trMiles(t, x)]).filter(([, d]) => d <= 150).sort((a, b) => a[1] - b[1])[0];
  return alt ? { s, x: alt[0], mi: Math.max(5, Math.round(alt[1] / 5) * 5) } : null;
}
function trIcsHref(t, day) {
  const sold = new Set(t.sold_dates || []), d = (t.dates || []).find((x) => x >= day && !sold.has(x) && !(x === day && trDayOver(t, x))) || (t.exact ? null : (t.start > day ? t.start : null));
  if (!d) return null;
  const tm = ((t.sched && t.sched[d]) || t.times || [])[0], ymd = d.replace(/-/g, ""), nm = `${trShortName(t)}${t.town ? `, ${t.town}` : ""}`;
  const esc = (x) => String(x || "").replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  let when;
  if (tm) { const [h, mi] = tm.split(":").map(Number), end = h * 60 + mi + (t.minutes || 60); const f = (v) => String(v).padStart(2, "0"); when = `DTSTART:${ymd}T${f(h)}${f(mi)}00\r\nDTEND:${ymd}T${f(Math.min(23, Math.floor(end / 60)))}${f(end >= 1440 ? 59 : end % 60)}00`; }
  else { const n = new Date(Date.parse(d) + 864e5).toISOString().slice(0, 10).replace(/-/g, ""); when = `DTSTART;VALUE=DATE:${ymd}\r\nDTEND;VALUE=DATE:${n}`; }
  const ics = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Rally Takes the Train//Christmas trains//EN\r\nBEGIN:VEVENT\r\nUID:${t.id}-${ymd}@rallytakesthetrain.com\r\nDTSTAMP:${ymd}T000000Z\r\n${when}\r\nSUMMARY:${esc(nm)}\r\nLOCATION:${esc(t.station || t.town || "")}\r\nDESCRIPTION:${esc(`Dates, times and tickets: ${TR_SITE}${t.page}`)}\r\nURL:${TR_SITE}${t.page}\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n`;
  return { href: "data:text/calendar;charset=utf-8," + encodeURIComponent(ics), d, file: `${t.id}-${d}.ics` };
}
var TR_UX_CSS = `<style id="rtt-ux-css">
.rtt-post .rtt-ride-ph{margin:-2px 0 14px!important;border-radius:14px;overflow:hidden;aspect-ratio:16/9;background:#f3e7d3}
.rtt-post .rtt-ride-ph img{display:block;width:100%;height:100%;object-fit:cover;margin:0!important}
.rtt-post .rtt-ride-alt{margin:0 0 12px!important;padding:10px 14px;border-radius:12px;background:#fff4ec;border:1px solid #f3c9b6;font:600 14.5px/1.5 "Nunito",sans-serif!important;color:#5f3a2a!important}
.rtt-post .rtt-ride-alt b{color:#b8443a}.rtt-post .rtt-ride-alt a{font-weight:800}
.rtt-post .rtt-ride-cta{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px}
.rtt-post a.rtt-ride-cal{display:inline-flex;align-items:center;gap:6px;font:800 14px/1.3 "Nunito",sans-serif;color:#152033!important;text-decoration:none!important;padding:8px 2px}
.rtt-post a.rtt-ride-cal:hover{text-decoration:underline!important}
.rtt-ride-cal svg{width:18px;height:18px;fill:none;stroke:#b8443a;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.rtt-cmp .rtt-cmp__alt{display:block;margin-top:4px;font:700 12.5px/1.35 "Nunito",sans-serif;color:#f2c14e!important;text-decoration:underline!important;text-underline-offset:2px}
.rtt-post .rtt-gift{background:#fff!important;border:1px solid rgba(43,38,34,.1)!important;box-shadow:0 18px 36px -30px rgba(23,34,53,.5)}
.rtt-post .rtt-gift .rtt-gift__item{background:#fbf5ea!important}
.rtt-jump{position:fixed;left:0;right:0;z-index:999;display:none;gap:6px;overflow-x:auto;padding:8px 12px;background:rgba(251,245,234,.97);border-bottom:1px solid rgba(43,38,34,.12);box-shadow:0 8px 18px -14px rgba(23,34,53,.5);-webkit-overflow-scrolling:touch;scrollbar-width:none;transform:translateY(-120%);visibility:hidden;transition:transform .25s,visibility 0s .25s}
.rtt-jump::-webkit-scrollbar{display:none}
.rtt-jump.is-on{transform:none;visibility:visible;transition:transform .25s}
.rtt-jump a{flex:none;padding:7px 13px;border-radius:999px;background:#fff;border:1px solid #eadfcf;color:#2b2622!important;text-decoration:none!important;font:800 13px/1.2 "Nunito",sans-serif;white-space:nowrap}
.rtt-jump a.is-here{background:#152033;border-color:#152033;color:#f2c14e!important}
@media (max-width:760px){.rtt-jump{display:flex}}
@media (prefers-reduced-motion:reduce){.rtt-jump{transition:none}}
</style>`;
/* Dec 9 2026 (Matt: "qa this page", /blog/christmas-train-ride-pennsylvania at 390px). Two fixes to the phone jump row:
   - "hidden" (scrolled less than 700px) only slid it up by its own height, but it sits under the announcement bar and the
     header (top 108px at the top of the page), so it stayed at 50 to 98px, over the header's logo and search (z-index 999
     against the header's 10): every phone visitor saw the section pills where the logo should be. It is now also
     visibility:hidden until it is on (.is-on), after its slide;
   - it measured what is pinned above it on every scroll frame (hiding itself, probing the screen up to four times,
     three style writes: about 1,550 writes in one scroll down the page). It now measures on load, on resize, once a
     second and as it comes on, and writes its top only when that changes. */
var TR_JUMP_JS = `<script id="rtt-jump-js">(function(){var n=document.querySelector(".rtt-jump");if(!n)return;var a=[].slice.call(n.querySelectorAll("a")),t=a.map(function(x){return document.getElementById(x.getAttribute("href").slice(1))});
function fx(el){while(el&&el!==document.body){if(n.contains(el))return null;var p=getComputedStyle(el).position;if(p==="fixed"||p==="sticky")return el;el=el.parentElement}return null}
function top(){var y=0;for(var i=0;i<4;i++){var e=document.elementFromPoint(innerWidth/2,y+2),f=fx(e);if(!f)break;var r=f.getBoundingClientRect();if(r.top>y+24||r.bottom<=y||r.height>160)break;y=r.bottom+(r.top>y?r.top-y:0)}return Math.min(y,160)}
var off=-1;function on(m){var s=scrollY>700;if(m||off<0||(s&&!n.classList.contains("is-on"))){n.style.visibility="hidden";off=top();n.style.visibility=""}if(n.style.top!==off+"px")n.style.top=off+"px";n.classList.toggle("is-on",s);var cur=-1;t.forEach(function(el,i){if(el&&el.getBoundingClientRect().top<off+120)cur=i});a.forEach(function(x,i){x.classList.toggle("is-here",i===cur)});var h=a[cur];if(h&&n.scrollWidth>n.clientWidth){var l=h.offsetLeft-12;if(Math.abs(n.scrollLeft-l)>40)n.scrollLeft=l}}
var q=0;window.addEventListener("scroll",function(){if(!q)q=requestAnimationFrame(function(){q=0;on()})},{passive:true});window.addEventListener("resize",on);on();setInterval(function(){if(!document.hidden)on(1)},1000);
n.addEventListener("click",function(e){var x=e.target.closest("a");if(x)try{window.gtag&&gtag("event","guide_jump",{to:x.getAttribute("href")})}catch(z){}});})();</script>`;
function trGuideUX(html, st, list, day, T, imgs) {
  if (!html || html.includes('class="rtt-jump"')) return html;
  let out = html;
  const rides = trHomeRides(list, T.byId), byPage = new Map(rides.map((t) => [t.page, t]));
  // a/an (visible text and structured data alike)
  out = out.replace(TR_AN, (m, a) => (a === "A" ? "An " : "an "));
  // the real last-checked date
  const ck = rides.map(trChecked).filter(Boolean).sort().pop();
  if (ck) out = out.replace(/(<p class="rtt-pe-fine">Checked against each railroad(?:&rsquo;|’|')s own pages on )<time datetime="[^"]*">[^<]*<\/time>/, `$1<time datetime="${ck}">${trMonDay(ck)}, ${ck.slice(0, 4)}</time>`);
  // accessibility: one breadcrumb (the hero's), and the state map holds links, so it is a group, not an image
  out = trCut(out, /<nav class="rtt-route-crumb"[^>]*>/)[0];
  out = out.replace(/(<svg viewBox="[^"]*") role="img"( aria-label="Map of [^"]*"[^>]*>)(?=[\s\S]{0,40000}?<a\b[\s\S]*?<\/svg>)/, (m, a1, a2) => `${a1} role="group"${a2}`);
  // the short version list
  out = trCut(out, /<div class="rtt-post__tldr"[^>]*>/)[0];
  out = out.replace(/"\.rtt-post__tldr"/g, '".rtt-cmp__p"');
  // rides: position, photo, a ride that still has seats, add to calendar
  const cal = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M12 13v4M10 15h4"/></svg>';
  out = out.replace(/<section class="rtt-pe-ride"([^>]*)data-tr="([^"]+)"([^>]*)>([\s\S]*?)<\/section>/g, (m, a1, id, a2, inner) => {
    const t0 = T.byId.get(id), t = t0 && t0.dup_of ? T.byId.get(t0.dup_of) || t0 : t0; if (!t) return m;
    let x = inner;
    const im = imgs && imgs.get(t.id);
    if (im) x = x.replace(/(<h3\b)/, `<figure class="rtt-ride-ph"><img src="${trEsc(im.wide)}" alt="${trEsc(im.alt || trShortName(t))}" width="1200" height="675" loading="lazy" decoding="async"></figure>$1`);
    const alt = trRideAlt(t, T, day);
    if (alt) { const p = `<p class="rtt-ride-alt"><b>${trEsc(alt.s[1])}.</b> Still has seats nearby: <a href="${trEsc(alt.x.page)}" data-tr-go>${trEsc(trShortName(alt.x))}${alt.x.town ? `, ${trEsc(alt.x.town)}` : ""}${alt.x.state !== t.state ? `, ${trEsc(alt.x.st)}` : ""}</a>, about ${alt.mi} miles away.</p>`;
      x = /<p class="rtt-pe-ride__teaser">[\s\S]*?<\/p>/.test(x) ? x.replace(/(<p class="rtt-pe-ride__teaser">[\s\S]*?<\/p>)/, `$1${p}`) : x.replace(/(<\/div>)/, `$1${p}`); }
    const ics = trCmpState(t, day)[0] <= 1 ? trIcsHref(t, day) : null;
    if (ics) x = x.replace(/(<div class="rtt-ride-cta">[\s\S]*?<\/a>)/, `$1<a class="rtt-ride-cal" href="${ics.href}" download="${ics.file}" data-tr-cal>${cal}Add ${trDateShort(ics.d)} to calendar<span class="rtt-tr-sr"> for ${trEsc(trShortName(t))}</span></a>`);
    return `<section class="rtt-pe-ride"${a1}data-tr="${id}"${a2}${t.lat != null ? ` data-lat="${t.lat}" data-lng="${t.lng}"` : ""}>${x}</section>`;
  });
  // the board: a nearby ride for sold-out and finished rows
  out = out.replace(/(<tr data-tr-cmp="(?:sold|ended|post)"[^>]*><th scope="row"><a href="([^"]+)"[\s\S]*?<td data-l="Tickets"><span class="rtt-cmp__s[^"]*">[^<]*<\/span>)/g, (m, all, pg) => {
    const t = byPage.get(pg), alt = t && trRideAlt(t, T, day);
    return alt ? `${all}<a class="rtt-cmp__alt" href="${trEsc(alt.x.page)}" data-tr-go>Try ${trEsc(trShortName(alt.x))}, ${alt.mi} mi</a>` : m;
  });
  // the jump bar (phones)
  out = out.replace(/<figure class="rtt-smap"/, '<figure id="map" class="rtt-smap"');
  const j = [["compare", "Compare"], [/<section class="rtt-pe-ride"[^>]*id="([^"]+)"/.exec(out)?.[1], "Rides"], [out.includes('id="tr-wk"') ? "tr-wk" : "", "This weekend"], [out.includes('id="map"') ? "map" : "", "Map"], [out.includes('id="day-out"') ? "day-out" : "", "Things to do"], [out.includes('id="faq"') ? "faq" : "", "Questions"]].filter((x) => x[0]);
  j.sort((x, y) => out.indexOf(`id="${x[0]}"`) - out.indexOf(`id="${y[0]}"`));
  if (j.length > 2) {
    const nav = `<nav class="rtt-jump" aria-label="Jump to a section">${j.map(([h, l]) => `<a href="#${trEsc(h)}">${l}</a>`).join("")}</nav>`;
    const b = out.lastIndexOf("</body>"); if (b > 0) out = out.slice(0, b) + nav + TR_JUMP_JS + out.slice(b);
  }
  return out.replace("</head>", TR_UX_CSS + "</head>");
}
/* ---------- state guide flow (Dec 3 2026, Matt: "make the rides collapsable, remove the book, make it flow more naturally
   and optimize it for mobile") ---------- */
// 1. The book comes out: the Look Inside flip book, the watercolor book pages, Rally's book section and its contents
//    entry, the "Explore the book" box.
// 2. The Black Friday row (the sale is over) comes out.
// 3. The season planner folds into a drop-down; its town search stays open under it.
// 4. "Make a day of it" moves from between the departures board and the rides to right after the rides.
// 5. Each ride keeps its heading, tags, two-line summary and ticket button; the facts (operator, season, price, tickets,
//    ages) and the nearby links fold into a drop-down, which gets the same ad-on-first-open as the other drop-downs.
function trGuideFlow(html) {
  if (!html || html.includes('data-tr-flow')) return html;
  let out = html;
  // 1. the book
  out = trCut(out, /<section class="rtt-s1"[^>]*>/)[0];
  out = out.replace(/<style>\s*\.rtt-s1 \{[^<]*<\/style>/, (m) => (/\.[a-z][\w-]*/.test(m.replace(/\.(?:rtt-(?:s1|pg|book|leaf|peel)|is-)[\w-]*/g, "")) ? m : ""));
  out = out.replace(/<script>\s*\(function \(\) \{\s*var root = document\.getElementById\('rtt-look-inside'\)[\s\S]*?<\/script>/, "");
  out = trCut(out, /<aside class="rtt-pf"[^>]*>/)[0];
  out = out.replace(/<li><a href="#rally">[\s\S]*?<\/li>/, "");
  out = out.replace(/<h2 id="rally"[\s\S]*?(?=<div class="rtt-route-more"|<div class="rtt-post__box"|<h2 id="faq")/, "");
  // the watercolor book pages placed through the guide (with the book's own lines on them)
  for (let k = 0; k < 20; k++) { const r = trCut(out, /<figure class="rtt-art\b[^"]*"[^>]*>/); if (!r[1]) break; out = r[0]; }
  for (let k = 0; k < 5; k++) { const r = trCut(out, /<figure>(?=\s*<img src="https:\/\/res\.cloudinary\.com\/hxoymedx\/)/); if (!r[1]) break; out = r[0]; }
  // 2. Black Friday row
  out = out.replace(/<!--rtt-bf-row-->[\s\S]*?<!--\/rtt-bf-row-->/, "");
  // 3. planner
  { const i = out.search(/<div class="rtt-plan"[^>]*>/), e = i >= 0 ? trElEnd(out, i) : -1;
    if (e > 0) {
      let blk = out.slice(i, e); const form = (/<form class="rtt-plan__find"[\s\S]*?<\/form>/.exec(blk) || [""])[0];
      if (form) blk = blk.replace(form, "");
      const h = (/<p class="rtt-plan__h"[^>]*>([\s\S]*?)<\/p>/.exec(blk) || [])[1] || "When each Christmas train runs";
      const pk = trUnEnt(((/<p class="rtt-plan__p">([\s\S]*?)<\/p>/.exec(blk) || [])[1] || "").replace(/<[^>]+>/g, ""));
      const body = blk.replace(/^<div[^>]*>/, "").replace(/<\/div>$/, "").replace(/<p class="rtt-plan__k">[\s\S]*?<\/p>\s*<p class="rtt-plan__h"[^>]*>[\s\S]*?<\/p>/, "");
      out = out.slice(0, i) + `<details class="rtt-fold rtt-fold--plan" data-fold="planner" id="planner"><summary class="rtt-fold__sum"><p class="rtt-fold__k">Plan your date</p><h2 class="rtt-fold__h">${h}</h2>${pk ? `<span class="rtt-fold__peek">${trEsc(trClip(pk, 120))}</span>` : ""}<span class="rtt-fold__chev" aria-hidden="true"></span></summary><div class="rtt-fold__body"><div class="rtt-plan">${body}</div></div></details>${form ? `<div class="rtt-plan rtt-plan--find">${form}</div>` : ""}` + out.slice(e);
    } }
  // 5. rides: facts fold
  out = out.replace(/(<section class="rtt-pe-ride"[^>]*>)([\s\S]*?)(<\/section>)/g, (m, a, inner, z) => {
    const nm = (/<h3[^>]*>([\s\S]*?)<\/h3>/.exec(inner) || [])[1] || "";
    return a + inner.replace(/(<dl>[\s\S]*?<\/dl>)(\s*<p class="rtt-ride-near">[\s\S]*?<\/p>)?/, (mm, dl, near) => {
      const dd = (k) => trUnEnt(((new RegExp(`<dt>${k}</dt><dd>([\\s\\S]*?)</dd>`).exec(dl) || [])[1] || "").replace(/<[^>]+>/g, "").trim());
      const pk = [trClip(dd("Price"), 48), trClip(dd("Ride length"), 30)].filter(Boolean).join(" · ");
      return `<details class="rtt-fold rtt-fold--ride" data-fold="ride"><summary class="rtt-fold__sum"><span class="rtt-fold__lbl">Price, season and what's included<span class="rtt-tr-sr"> for ${nm.replace(/<[^>]+>/g, "")}</span></span>${pk ? `<span class="rtt-fold__peek">${trEsc(pk)}</span>` : ""}<span class="rtt-fold__chev" aria-hidden="true"></span></summary><div class="rtt-fold__body">${dl}${near || ""}</div></details>`;
    }) + z;
  });
  // 4. "Make a day of it" after the rides
  { const css = (/<style id="rtt-dx-css">[\s\S]*?<\/style>/.exec(out) || [""])[0]; let dx;
    [out, dx] = trCut(out, /<section class="rtt-dx"[^>]*>/);
    if (dx) { if (css) out = out.replace(css, ""); const rides = [...out.matchAll(/<section class="rtt-pe-ride"[\s\S]*?<\/section>/g)]; const l = rides[rides.length - 1];
      const at = l ? l.index + l[0].length : out.indexOf('<h2 id="faq"'); if (at > 0) out = out.slice(0, at) + css + dx + out.slice(at); } }
  return out.replace("<body", '<body data-tr-flow="1"');
}
function trGuideFolds(html, sn, st) {
  if (!html || html.includes('class="rtt-fold"')) return html;
  let out = html;
  // the reference sections between the last ride and "rally" (the book's own section): which to pick, drive times, notes
  const rides = [...out.matchAll(/<section class="rtt-pe-ride"[\s\S]*?<\/section>/g)];
  const stop = out.search(/<h2 id="(?:rally|faq)"|<div class="rtt-route-more"|<div class="rtt-post__box"/);
  let gifts = false;
  if (rides.length && stop > 0) {
    const last = rides[rides.length - 1], from = last.index + last[0].length;
    if (from < stop) {
      const seg = out.slice(from, stop);
      const parts = seg.split(/(?=<h2 id="[^"]+")/);
      const head = parts[0].startsWith("<h2") ? "" : parts.shift();
      const folded = parts.map((p) => {
        const m = /^(<h2 id="([^"]+)"[^>]*>[\s\S]*?<\/h2>)([\s\S]*)$/.exec(p); if (!m) return p;
        // only reference sections fold; sections about more rides or events (CPKC Holiday Train, "more" rides) stay open
        if (!/^which-|^drive-times$|notes$/.test(m[2])) return p;
        // printables and the "more for train families" box stay open, after the drop-down
        const cut = m[3].search(/<div class="rtt-(?:free|route-more)"/);
        const body = cut >= 0 ? m[3].slice(0, cut) : m[3], rest = cut >= 0 ? m[3].slice(cut) : "";
        return trFold(m[2], m[1], body.trim()) + rest;
      }).join("");
      // the gift guides go right after "Make a day of it" when it is there, else right after the rides
      const dxAt = head.search(/<section class="rtt-dx"/), dxEnd = dxAt >= 0 ? trElEnd(head, dxAt) : -1;
      const hd = dxEnd > 0 ? head.slice(0, dxEnd) + trGuideGifts(st, sn) + head.slice(dxEnd) : trGuideGifts(st, sn) + head;
      out = out.slice(0, from) + hd + folded + out.slice(stop);
      gifts = true;
    }
  }
  if (!gifts && !out.includes('class="rtt-gf"')) { const f = out.indexOf('<h2 id="faq"'); if (f > 0) { out = out.slice(0, f) + trGuideGifts(st, sn) + out.slice(f); gifts = true; } }
  // sources
  out = out.replace(/<p class="rtt-post__box-k">Sources<\/p>\s*(<ul>[\s\S]*?<\/ul>)/, (m, ul) => {
    const n = (ul.match(/<li\b/g) || []).length;
    return `<details class="rtt-fold" data-fold="sources"><summary class="rtt-fold__sum"><p class="rtt-post__box-k" style="margin:0">Sources (${n})</p><span class="rtt-fold__chev" aria-hidden="true"></span></summary><div class="rtt-fold__body">${ul}</div></details>`;
  });
  if (!out.includes('class="rtt-fold"')) return out;
  out = out.replace("</head>", TR_FOLD_CSS + (gifts ? TR_GF_CSS() : "") + "</head>");
  const b = out.lastIndexOf("</body>"); if (b > 0) out = out.slice(0, b) + TR_FOLD_JS() + out.slice(b);
  return out;
}
/* ---------- "Make a day of it": internal links from each state guide (Dec 3 2026, Matt) ---------- */
// The state's Christmas events guide and its biggest town guides (near the trains first), the train museum guide and
// the railroads' own museum pages, and Christmas Live. Built from trains.json state_links (counts from the counts job).
var TR_LIVE_PATH = "/christmas-live-around-the-world";
function trNumFmt(n) { return Number(n || 0).toLocaleString("en-US"); }
// the big-city pages that include this state's rides (Chicago lists Illinois, Indiana and Wisconsin rides)
function trGuideMetros(st, list, T) {
  const ms = TR_METROS.filter((m) => trMetroOk(m, T) && trMetroLive(m, T).some((x) => x.t.state === st));
  if (!ms.length) return "";
  const sn = TR_STATE_NAMES[list[0].st] || st;
  return `<section class="rtt-wk__sec" id="near-cities" aria-labelledby="tr-nc"><h2 class="rtt-wk__h2" id="tr-nc">Driving from a city?</h2><p class="rtt-wk__a">The ${trEsc(sn)} rides within about 2.5 hours of ${trList(ms.map((m) => trEsc(trMetroTitleName(m))))}, with drive times and the trains across state lines too:</p>${trMetroChips(T, ms, (m) => `Christmas trains near ${trMetroTitleName(m)}`)}</section>`;
}
function trDayOutLinks(st, list, L) {
  const sn = TR_STATE_NAMES[list[0].st] || st; if (!L) return "";
  const ev = L.events, cities = L.cities || [], mus = L.museums || [];
  const ic = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const evCard = ev ? `<div class="rtt-dx__c"><p class="rtt-dx__k">${ic('<path d="M12 3l2.6 5.4 5.9.9-4.3 4.1 1 5.9L12 16.6 6.8 19.3l1-5.9-4.3-4.1 5.9-.9z"/>')}Christmas events in ${trEsc(sn)}</p>
<p class="rtt-dx__h"><a href="${trEsc(ev[0])}">${trNumFmt(ev[1])} events in ${trNumFmt(ev[3])} towns</a></p><p class="rtt-dx__p">${trNumFmt(ev[2])} of them free: Santa visits, tree lightings, markets, parades and lights, each with its dates and times.</p>
${cities.length ? `<ul class="rtt-dx__l" role="list">${cities.map(([u, n, c]) => `<li><a href="${trEsc(u)}">${trEsc(n)}<b>${c}</b></a></li>`).join("")}</ul>` : ""}<a class="rtt-dx__go" href="${trEsc(ev[0])}">All Christmas events in ${trEsc(sn)}<span aria-hidden="true"> →</span></a></div>` : "";
  const muCard = L.museum_guide || mus.length ? `<div class="rtt-dx__c"><p class="rtt-dx__k">${ic('<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>')}Train museums in ${trEsc(sn)}</p>
<p class="rtt-dx__h">${L.museum_guide ? `<a href="${trEsc(L.museum_guide)}">${L.museum_count ? `${L.museum_count} railroad museums and heritage lines` : `Railroad museums in ${trEsc(sn)}`}</a>` : `The railroads on this page`}</p><p class="rtt-dx__p">The places that run these Christmas trains, with their year-round rides, exhibits and visiting hours.</p>
${mus.length ? `<ul class="rtt-dx__l rtt-dx__l--m" role="list">${mus.map(([u, n]) => `<li><a href="${trEsc(u)}">${trEsc(n)}</a></li>`).join("")}</ul>` : ""}${L.museum_guide ? `<a class="rtt-dx__go" href="${trEsc(L.museum_guide)}">Every train museum in ${trEsc(sn)}<span aria-hidden="true"> →</span></a>` : `<a class="rtt-dx__go" href="/train-museums">Train museums in every state<span aria-hidden="true"> →</span></a>`}</div>` : "";
  const liveCard = `<div class="rtt-dx__c rtt-dx__c--live"><p class="rtt-dx__k">${ic('<circle cx="12" cy="12" r="3"/><path d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7"/>')}Christmas Live</p>
<p class="rtt-dx__h"><a href="${TR_LIVE_PATH}">Watch Christmas around the world</a></p><p class="rtt-dx__p">Tree lightings, markets, parades and Santa, filmed by their own organizers and free to watch from ${trEsc(sn)}. On Christmas Eve, follow Rally's train around the world live.</p>
<a class="rtt-dx__go" href="${TR_LIVE_PATH}">Open Christmas Live<span aria-hidden="true"> →</span></a></div>`;
  return `<style id="rtt-dx-css">.rtt-dx{margin:8px 0 30px}.rtt-post .rtt-dx .rtt-dx__k0{margin:0 0 2px!important;font:800 12px/1.3 "Nunito",sans-serif!important;letter-spacing:.16em;text-transform:uppercase;color:#b4441a!important}.rtt-post .rtt-dx .rtt-dx__h0{margin:0 0 12px!important;font:600 clamp(22px,3vw,26px)/1.2 "Fraunces",Georgia,serif!important;color:#2b2622!important}
.rtt-dx__g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px}
.rtt-dx__c{display:flex;flex-direction:column;padding:16px 16px 14px;border-radius:18px;background:#fff;border:2px solid #f0dcc2;box-shadow:0 8px 22px -16px rgba(59,36,18,.35)}
.rtt-dx__c--live{background:radial-gradient(120% 100% at 50% 0%,#22324a 0%,#152033 75%);border-color:#152033}
.rtt-post .rtt-dx .rtt-dx__k{display:flex;align-items:center;gap:8px;margin:0 0 8px!important;font:800 12px/1.3 "Nunito",sans-serif!important;letter-spacing:.12em;text-transform:uppercase;color:#b4441a!important}
.rtt-dx__k svg{width:26px;height:26px;padding:4px;border-radius:50%;background:#152033;color:#f2c14e;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
.rtt-dx__c--live .rtt-dx__k svg{background:#f2c14e;color:#152033}
.rtt-post .rtt-dx .rtt-dx__c--live .rtt-dx__k{color:#f2c14e!important}
.rtt-post .rtt-dx .rtt-dx__h{margin:0 0 4px!important;font:600 19px/1.25 "Fraunces",Georgia,serif!important}
.rtt-post .rtt-dx .rtt-dx__h a{color:#2b2622!important;text-decoration:none!important}.rtt-post .rtt-dx .rtt-dx__h a:hover{text-decoration:underline!important}
.rtt-post .rtt-dx .rtt-dx__c--live .rtt-dx__h a{color:#fff!important}
.rtt-post .rtt-dx .rtt-dx__p{margin:0 0 10px!important;font:500 14.5px/1.5 "Nunito",sans-serif!important;color:#5f5650!important}
.rtt-post .rtt-dx .rtt-dx__c--live .rtt-dx__p{color:#c9d2e0!important}
.rtt-post ul.rtt-dx__l{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px!important;padding:0!important;list-style:none}
.rtt-post ul.rtt-dx__l li{margin:0!important;padding:0!important}.rtt-post ul.rtt-dx__l li::before{content:none!important}
.rtt-post .rtt-dx__l a{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:#fbf5ea;border:1px solid #eadfcf;color:#2b2622!important;text-decoration:none!important;font:700 13px/1.3 "Nunito",sans-serif}
.rtt-post .rtt-dx__l a:hover{border-color:#e9b98a;background:#fff4e6}
.rtt-dx__l b{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:#152033;color:#f2c14e;font:800 12px/1 "Nunito",sans-serif}
.rtt-post .rtt-dx__l--m a{border-radius:10px}
.rtt-post .rtt-dx .rtt-dx__go{margin-top:auto;display:inline-flex;gap:4px;font:800 14.5px/1.3 "Nunito",sans-serif;color:#b4441a!important;text-decoration:none!important}
.rtt-dx__go{position:relative}.rtt-dx__go:after{content:"";position:absolute;left:0;right:0;top:-8px;bottom:-8px}
.rtt-post .rtt-dx .rtt-dx__c--live .rtt-dx__go{color:#f2c14e!important}
.rtt-post .rtt-dx .rtt-dx__go:hover{text-decoration:underline!important}
.rtt-post .rtt-ride-near{margin:10px 0 0!important;font:600 14px/1.5 "Nunito",sans-serif!important;color:#5f5650!important}.rtt-post .rtt-ride-near a{font-weight:800}</style>
<section class="rtt-dx" id="day-out" aria-labelledby="dx-h"><p class="rtt-dx__k0">Make a day of it</p><h2 class="rtt-dx__h0" id="dx-h">More Christmas in ${trEsc(sn)}, around the train</h2><div class="rtt-dx__g">${evCard}${muCard}${liveCard}</div></section>`;
}
// one line under a ride card: Christmas events in the closest town guide, and the railroad's own museum page
function trRideNear(t) {
  const out = [];
  if (t.near_city) out.push(`<a href="${trEsc(t.near_city[0])}">Christmas events in ${trEsc(t.near_city[1])}</a> (${trPlural(t.near_city[2], "event")})`);
  if (t.museum) out.push(`<a href="${trEsc(t.museum)}">${trEsc(String(t.railroad || "").replace(/\s*\(.*?\)/g, "").trim() || "The railroad")}, year-round</a>`);
  if (!out.length) return "";
  return `<p class="rtt-ride-near">Near this train: ${out.join(" · ")}</p>`;
}
// each ride card: its status, a button to its own page, and filter flags
function trGuideCards(html, list, day) {
  const by = new Map(list.map((t) => [t.anchor, t])), wk = trWeekend(day);
  return html.replace(/<section class="rtt-pe-ride([^"]*)" id="([^"]+)"([^>]*)>([\s\S]*?)<\/section>/g, (m, cls, id, attrs, inner) => {
    const t = by.get(id); if (!t || /data-tr=/.test(attrs)) return m;
    const flags = ` data-tr="${trEsc(t.id)}" data-lic="${t.licensed ? 1 : 0}" data-santa="${t.santa ? 1 : 0}" data-steam="${t.steam ? 1 : 0}" data-eve="${t.evening ? 1 : 0}" data-wk="${trRunsOn(t, wk).length ? 1 : 0}"`;
    const tags = `<div class="rtt-ride-tags">${trTags(t, day)}${(t.notes || []).map((n) => `<span class="rtt-tr__tag rtt-tr__tag--note">${trEsc(n[1])}</span>`).join("")}</div>`;
    // Dec 3 2026 (Search Console): "polar express huntsville al" and the like land on the state guide at position 7 to 10,
    // not on the ride's own page; the guide now links each ride page with its town and name, in the heading and the button
    const anc = t.licensed && t.town ? `${t.town} Polar Express` : `${trShortName(t)}${t.town && !trShortName(t).includes(t.town) ? ` in ${t.town}` : ""}`;
    const cta = `<div class="rtt-ride-cta"><a class="rtt-ride-cta__go" href="${trEsc(t.page)}" data-tr-go>${trEsc(anc)}: ${t.exact ? "dates, times" : "dates"} and prices<span aria-hidden="true"> →</span></a></div>`;
    if (t.story && t.story.teaser) inner = trTeaserCard(inner, t.story.teaser);
    inner = inner.replace(/(<h3\b[^>]*>)([\s\S]*?)(<\/h3>)/, (h, a, x, z) => /<a\b/.test(x) ? h : `${a}<a class="rtt-pe-ride__hl" href="${trEsc(t.page)}" data-tr-go>${x}</a>${z}`);
    inner = inner.replace(/(<\/h3>)/, `$1${tags}`).replace(/(<a class="rtt-pe-ride__book")/, `${cta}$1`);
    if (!inner.includes("rtt-ride-cta")) inner += cta;
    if (!inner.includes("rtt-ride-near")) inner = inner.replace(/(<div class="rtt-ride-cta">)/, `${trRideNear(t)}$1`);
    return `<section class="rtt-pe-ride${cls}" id="${id}"${attrs}${flags}>${inner}</section>`;
  });
}
function trSetMeta(html, o) {
  const T = trEsc(o.title), D = trEsc(o.desc);
  let out = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${T}</title>`)
    .replace(/(<meta (?:property="og:title"|name="twitter:title"|itemprop="name"|itemprop="headline") content=")[^"]*/g, (m, k) => k + T)
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description"|itemprop="description") content=")[^"]*/g, (m, k) => k + D);
  if (o.img) {
    out = out.replace(/(<meta (?:property="og:image"|name="twitter:image"|itemprop="image"|itemprop="thumbnailUrl") content=")[^"]*/g, (m, k) => k + o.img.social)
      .replace(/(<meta property="og:image:width" content=")\d+/, "$11200").replace(/(<meta property="og:image:height" content=")\d+/, "$1800");
    if (!/<meta property="og:image"/.test(out)) out = out.replace("</head>", `<meta property="og:image" content="${o.img.social}"/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="800"/></head>`);
    if (!/<meta name="twitter:image"/.test(out)) out = out.replace("</head>", `<meta name="twitter:image" content="${o.img.social}"/></head>`);
    out = out.replace(/<meta name="twitter:card" content="[^"]*"/, '<meta name="twitter:card" content="summary_large_image"');
  }
  return out;
}
// image captions: no long dashes, and a season that crosses New Year says both years ("Nov 20, 2026 to Jan 2, 2027")
function trAlt(s) { return String(s || "").replace(/\(([A-Z][a-z]{2} \d{1,2})\s*[\u2013\u2014-]\s*(Jan \d{1,2}), (\d{4})\)/, (m, a, b, y) => `(${a}, ${y} to ${b}, ${+y + 1})`).replace(/\s*[\u2013\u2014]\s*/g, " to "); }
function trImgSet(file, alt) { alt = trAlt(alt); const b = `${TR_SITE}/img/events/${file}`; return { social: b + ".jpg", wide: b + "-16x9.jpg", file, alt, objs: [["1x1", 1200, 1200], ["4x3", 1200, 900], ["16x9", 1200, 675]].map(([k, w, h]) => ({ "@type": "ImageObject", url: `${b}-${k}.jpg`, contentUrl: `${b}-${k}.jpg`, width: w, height: h, caption: alt, creditText: "Rally Takes the Train", copyrightNotice: `© ${TR_YEAR} Rally Takes the Train`, license: `${TR_SITE}/terms-of-use`, acquireLicensePage: `${TR_SITE}/terms-of-use`, creator: { "@id": TR_ORG }, ...(k === "16x9" ? { representativeOfPage: true } : {}) })) }; }
// image records (rtt_event_images) for train pages: slug trains/<state>, trains/<state>/this-weekend, trains/hub, trains/ride/<id>
async function trImage(env, slug) {
  if (!env || !env.EVENTS_DB) return null;
  const k = "img:" + slug, hit = trState[k];
  if (hit && hit.exp > Date.now()) return hit.v;
  let v = null;
  try { const r = await env.EVENTS_DB.prepare("SELECT file, alt FROM rtt_event_images WHERE slug=?").bind(slug).first(); if (r && r.file) v = trImgSet(r.file, r.alt || ""); } catch (e) { v = null; }
  trState[k] = { v, exp: Date.now() + 10 * 60 * 1e3 };
  return v;
}
function trGuideLd(url, st, list, day, img) {
  const sn = TR_STATE_NAMES[list[0].st] || st, c = trCounts(list, day);
  const g = [];
  // the Event nodes the guide's own ItemList points at (#event-<ride>), which the page never defined
  for (const t of list) {
    const id = `${url}#event-${t.anchor.replace(/^ride-/, "")}`;
    const ev = trEvent(t, day, TR_SITE + t.page, id);
    delete ev.subEvent;
    ev.sameAs = TR_SITE + t.page; ev.mainEntityOfPage = TR_SITE + t.page;
    if (ev.startDate) g.push(ev);
    g.push(trPlace(t), trRailroad(t));
  }
  g.push({ "@type": "CollectionPage", "@id": url + "#trains", url, name: `Christmas Train Rides in ${sn} (${TR_YEAR})`, isPartOf: { "@id": TR_SITE + "/#website" },
    about: [{ "@type": "Thing", name: "Christmas train rides" }, { "@type": "State", name: sn }],
    spatialCoverage: { "@type": "State", name: sn, address: { "@type": "PostalAddress", addressRegion: list[0].st, addressCountry: "US" } },
    audience: [{ "@type": "PeopleAudience", audienceType: "Kids" }, { "@type": "PeopleAudience", audienceType: "Families" }, { "@type": "PeopleAudience", audienceType: "Couples" }],
    mainEntity: { "@id": url + "#rides" }, hasPart: [{ "@type": "WebPage", "@id": TR_SITE + trWkUrl(st), url: TR_SITE + trWkUrl(st), name: `Christmas trains in ${sn} today and this weekend` }],
    significantLink: [TR_SITE + TR_HUB, TR_SITE + trWkUrl(st), ...list.map((t) => TR_SITE + t.page)], dateModified: new Date().toISOString(), ...(img ? { primaryImageOfPage: img.objs[2], image: img.objs } : {}),
    keywords: `Christmas train rides ${sn}, Christmas train near me, Santa train ${sn}, ${c.licensed ? `Polar Express train ride ${sn}, ` : ""}holiday train ${TR_YEAR}` });
  g.push(trBreadcrumb(url, [["Home", "/"], ["Christmas Train Rides", TR_HUB], [sn, trGuideUrl(st)]]));
  return `<script type="application/ld+json" id="rtt-tr-ld">${trJson({ "@context": "https://schema.org", "@graph": g })}</script>`;
}
function trFixGuideItemList(html, url, list) {
  // the guide's ItemList: each ride's item gets its page url, and the count matches the cards
  return html.replace(/<script type="application\/ld\+json"([^>]*)>([\s\S]*?)<\/script>/g, (m, a, body) => {
    if (!/"ItemList"/.test(body) || !/#event-/.test(body)) return m;
    try {
      const j = JSON.parse(body), g = j["@graph"] || [j];
      for (const n of g) {
        if (n["@type"] !== "ItemList") continue;
        for (const li of n.itemListElement || []) { const ref = ((li.item || {})["@id"] || "").split("#event-")[1]; const t = list.find((x) => x.anchor === "ride-" + ref); if (t) li.url = TR_SITE + t.page; }
        n.numberOfItems = (n.itemListElement || []).length;
      }
      return `<script type="application/ld+json"${a}>${trJson(j)}</script>`;
    } catch (e) { return m; }
  });
}
async function trGuideLayer(html, st, T, env) {
  const list = T.byState.get(st); if (!list || !list.length) return null;
  const url = TR_SITE + trGuideUrl(st), day = trLocal(list[0].tz).day, sn = TR_STATE_NAMES[list[0].st];
  const c = trCounts(list, day), img = await trImage(env, `trains/${st}`);
  let out = trSetMeta(html, { title: trTitleState(sn, c, list), desc: trDescState(sn, c, list, day), img });
  // the stored closing line links the hub as "Type your town...": the hub's own search words read better as the anchor
  out = out.replace(/(<a href="\/christmas-train-rides">)Type your town to find the nearest Christmas train(<\/a>)/g, "$1Find Christmas train rides near me$2");
  out = out.replace(/(<h1 class="entry-title[^"]*"[^>]*>)[\s\S]*?(<\/h1>)/, `$1Christmas Train Rides in ${trEsc(sn)} for Kids, Families and Couples (${TR_YEAR})$2`);
  const at = out.search(/<div class="rtt-post" id="rtt-post-christmas-train-ride-/);
  if (at < 0) return null;
  const open = out.indexOf(">", at) + 1;
  let ins = open;
  const svg = out.slice(open, open + 400).match(/^\s*<svg class="rtt-lights"/);
  if (svg) { const e = out.indexOf("</svg>", open); if (e > 0 && e - open < 20000) ins = e + 6; }
  // neighbouring states: another state's ride within 75 miles of one of this state's rides
  const nb = new Map();
  for (const t of list) for (const o of T.uniq) if (o.state !== st && o.lat != null && t.lat != null && trMiles(t, o) <= 75) nb.set(o.state, (nb.get(o.state) || new Set()).add(o.id));
  const U = [...nb.entries()].map(([o, ids]) => [o, (T.byState.get(o) || []).length]).sort((a, b) => b[1] - a[1]).slice(0, 6);
  out = out.slice(0, ins) + trGuideHero(st, list, day, U, (o) => (T.byState.get(o) || [{}])[0].st) + out.slice(ins);
  out = trScrubHtml(out);
  out = trGuideCards(out, list, day);
  // the November comparison table and glance panel are replaced by today's data; template FAQ lines and repeat book promos go
  let cmpDone = false;
  out = out.replace(/<p class="rtt-pe-glance-k">[\s\S]*?<\/p>\s*<div class="rtt-post__tablewrap"[^>]*>\s*<table class="rtt-post__table">[\s\S]*?<\/table>\s*<\/div>/, () => { cmpDone = true; return trCompare(st, list, day, T.byId); });
  if (!cmpDone) { const p = out.search(/<section class="rtt-pe-ride/); if (p > 0) out = out.slice(0, p) + trCompare(st, list, day, T.byId) + out.slice(p); }
  out = out.replace(/(<script id="rtt-cmp-js">[\s\S]*?<\/script>)/, (m) => m + trDayOutLinks(st, list, T.links && T.links[st]) + trGuideMetros(st, list, T));
  out = out.replace(/(<div class="rtt-route-facts">\s*<p class="rtt-route-facts__k">[^<]*<\/p>\s*<dl>)[\s\S]*?(<\/dl>)/, (m, a, b) => a + trGlanceFacts(st, list, day, T.byId) + b);
  out = trTidyGuide(out);
  out = trGuideFlow(out);
  out = trOneBreadcrumb(out, url);
  out = trGuideUX(out, st, list, day, T, await trRideImages(env, trHomeRides(list, T.byId)));
  out = trGuideFolds(out, TR_STATE_NAMES[list[0].st] || st, st);
  out = trNoOutbound(out, list.concat(T.list));
  out = trFixGuideItemList(out, url, list);
  out = out.replace("</head>", trGuideLd(url, st, list, day, img) + "</head>");
  out = trAddNextUp(out);
  try { out = trGuideRideAcc(out, T, day); } catch (e) { console.log("guide rides", e && e.message); }
  try { out = trGuideRebuild(out, st, list, day, T); } catch (e) { console.log("guide rebuild", e && e.message); }
  try { out = trGuideTop(out, st, list, day); } catch (e) { console.log("guide top", e && e.message); }
  const b = out.lastIndexOf("</body>"); if (b > 0) out = out.slice(0, b) + TR_GUIDE_JS + out.slice(b);
  return out;
}
/* ---------- ride cards fold (Dec 4 2026, Matt: "find a way to make these collapsable, I hate how it looks with the picture
   showing. Input an ad when they open and drive them to the most useful page") ----------
   Each ride on a state guide is one drop-down. Closed: the name, the tags and one line (next train, price, tickets), about
   a fifth of the old height, no card art. Open: the summary, the nearby ride with seats, the facts, an ad (the guide's
   drop-down ad, same cap), then the button. The button goes where the family is best served: the ride's own page while it
   has tickets; for a ride that is sold out or over, the nearest ride with seats first, and this ride's page second. */
var TR_RA_CSS = `<style id="rtt-ra-css">
.rtt-post section.rtt-pe-ride[data-ra]{padding:0!important;overflow:hidden}
.rtt-post details.rtt-ra__d{margin:0!important;padding:0!important;border:0!important;background:none!important}
.rtt-post .rtt-ra__sum{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 14px;align-items:start;padding:16px 18px!important;cursor:pointer;list-style:none}
.rtt-post .rtt-ra__sum::-webkit-details-marker{display:none}
.rtt-post .rtt-ra__sum>*{grid-column:1}
.rtt-post .rtt-ra__sum h3{margin:0!important;font-size:clamp(18px,2.4vw,21px)!important;line-height:1.25!important}
.rtt-post .rtt-ra__sum .rtt-ride-tags{margin:4px 0 0!important}
.rtt-post details.rtt-ra__d:not([open])>.rtt-ra__sum .rtt-tr__tag--note{display:none}
.rtt-post .rtt-ra__where{display:block;margin-top:3px;font:700 13.5px/1.35 "Nunito",sans-serif;color:#6b625b;letter-spacing:0}
.rtt-post .rtt-ra__sum h3 .rtt-mv-badge{vertical-align:2px}
.rtt-post .rtt-ra__line{margin:2px 0 0!important;font:700 14px/1.45 "Nunito",sans-serif!important;color:#4a423c!important}
.rtt-post .rtt-ra__line b{color:#24553f}.rtt-post .rtt-ra__line b.is-sold,.rtt-post .rtt-ra__line b.is-ended,.rtt-post .rtt-ra__line b.is-post{color:#8c2f26}.rtt-post .rtt-ra__line b.is-few{color:#8a5a00}
.rtt-post .rtt-ra__chev{grid-column:2;grid-row:1/span 3;align-self:center;width:34px;height:34px;border-radius:50%;background:#152033;position:relative;flex:none}
.rtt-post .rtt-ra__chev::after{content:"";position:absolute;left:12px;top:10px;width:8px;height:8px;border-right:2.5px solid #f2c14e;border-bottom:2.5px solid #f2c14e;transform:rotate(45deg);transition:transform .15s}
.rtt-post details[open]>.rtt-ra__sum .rtt-ra__chev::after{transform:rotate(-135deg);top:14px}
.rtt-post .rtt-ra__body{padding:0 18px 18px!important}
.rtt-post .rtt-ra__body .rtt-ra__facts{margin:12px 0 0;padding:12px 14px;border-radius:14px;background:#f6f7fb}
.rtt-post .rtt-ra__body .rtt-ra__facts dl{margin:0!important}
.rtt-post .rtt-ra__body .rtt-fold__adslot:empty{display:none}
.rtt-post .rtt-ra__body .rtt-fold__adslot{margin:14px 0 0}
.rtt-post .rtt-ride-cta .rtt-ride-cta__go.rtt-ra__alt{background:#24553f;box-shadow:0 2px 0 #173b2b}
.rtt-post .rtt-ride-cta .rtt-ride-cta__go.rtt-ra__alt:hover{background:#1c4433}
.rtt-post .rtt-ride-cta .rtt-ra__sec{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:10px 16px;border-radius:999px;border:2px solid rgba(43,38,34,.16);color:#2b2622!important;font:800 14px/1.25 "Nunito",sans-serif;text-decoration:none!important}
.rtt-post .rtt-ride-cta .rtt-ra__sec:hover{border-color:#b8443a;color:#b8443a!important}
@media (prefers-reduced-motion:reduce){.rtt-post .rtt-ra__chev::after{transition:none}}
</style>`;
function trGuideRideAcc(html, T, day) {
  if (!html || html.includes('class="rtt-ra__d"')) return html;
  let n = 0, fh = 0;
  const out = html.replace(/<section class="rtt-pe-ride"([^>]*)data-tr="([^"]+)"([^>]*)>([\s\S]*?)<\/section>/g, (m, a1, id, a2, inner) => {
    const t0 = T.byId.get(id), t = t0 && t0.dup_of ? T.byId.get(t0.dup_of) || t0 : t0; if (!t) return m;
    let x = inner.replace(/<figure class="rtt-ride-ph"[\s\S]*?<\/figure>/, "");
    const h3 = (/<h3\b[\s\S]*?<\/h3>/.exec(x) || [""])[0], tags = (/<div class="rtt-ride-tags">[\s\S]*?<\/div>/.exec(x) || [""])[0];
    if (!h3) return m;
    const nm = trShortName(t);
    x = x.replace(h3, "").replace(tags, "");
    // the heading reads as the ride's short name, with the town and railroad on a line under it (the old headings ran
    // to four lines on a phone: "Hood River: THE POLAR EXPRESS Train Ride on the Mount Hood Railroad")
    const rr = String(t.railroad || "").replace(/\s*\(.*?\)/g, "").trim(), where = [t.town, rr].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(" · ");
    const badge = (/<span class="rtt-mv-badge">[\s\S]*?<\/span>(?=\s*<\/h3>)/.exec(h3) || [""])[0];
    const h3c = h3.replace(/(<h3\b[^>]*>)[\s\S]*?(<\/h3>)/, (mm, o, z) => `${o}${trEsc(nm)}${badge ? ` ${badge}` : ""}${where ? `<span class="rtt-ra__where">${trEsc(where)}</span>` : ""}${z}`);
    // the facts drop-down opens into plain facts inside the card
    x = x.replace(/<details class="rtt-fold rtt-fold--ride"[^>]*>\s*<summary[\s\S]*?<\/summary>\s*<div class="rtt-fold__body">([\s\S]*?)<\/div>\s*<\/details>/, '<div class="rtt-ra__facts">$1</div>');
    const s = trCmpState(t, day), nx = trUnEnt(trCmpNext(t, day).replace(/<small>[\s\S]*$/, "")), pr = trPrice(t);
    const line = [nx && !/^Ended/.test(nx) ? (/^(?:Through|Starts) /.test(nx) ? nx : `Next: ${nx}`) : "", pr && s[0] < 3 && pr !== s[1] ? pr : "", `<b class="is-${s[2]}">${trEsc(s[1])}</b>`].filter(Boolean).join(" · ");
    // the most useful page: the ride with seats nearby when this one is sold out or over
    const alt = trRideAlt(t, T, day);
    const line2 = alt ? `<b class="is-${s[2]}">${trEsc(s[1])}</b> · seats left at ${trEsc(trShortName(alt.x))}, ${trEsc(alt.x.town || trStateName(alt.x))} (${alt.mi} mi)` : line;
    if (alt) x = x.replace(/<p class="rtt-ride-alt">[\s\S]*?<\/p>/, "");
    if (alt) x = x.replace(/<a class="rtt-ride-cta__go" href="[^"]*"[^>]*>[\s\S]*?<\/a>/, (go) => `<a class="rtt-ride-cta__go rtt-ra__alt" href="${trEsc(alt.x.page)}" data-tr-go>Seats left: ${trEsc(trShortName(alt.x))}, ${trEsc(alt.x.town || trStateName(alt.x))}<span aria-hidden="true"> →</span></a>` + go.replace('class="rtt-ride-cta__go"', 'class="rtt-ra__sec"').replace(/>See every date, time and prices(<span aria-hidden="true"> →<\/span>)?/, `>${s[2] === "ended" ? "How it works, for next year" : `${trEsc(nm)} dates`}`));
    x = x.includes('<div class="rtt-ride-cta">') ? x.replace('<div class="rtt-ride-cta">', '<div class="rtt-fold__adslot"></div><div class="rtt-ride-cta">') : x + '<div class="rtt-fold__adslot"></div>';
    n++;
    // Dec 7 2026 (Matt: book from the guide itself): a FareHarbor ride gets its ticket button on the card, outside the
    // drop-down, opening FareHarbor's booking overlay on wider screens
    const buy = trBuyRow(t, day, "ra", "guide_card"); if (buy) fh++;
    const bk = trBk(t);
    return `<section class="rtt-pe-ride"${a1}data-tr="${id}"${a2} data-ra="1"${bk ? " data-bk" : ""}><details class="rtt-fold rtt-ra__d" data-fold="ride-card"><summary class="rtt-ra__sum">${h3c}${bk ? '<span class="rtt-bk__k" style="margin:6px 0 4px!important">Book instantly on Rally Takes the Train</span>' : ""}${tags}<p class="rtt-ra__line">${line2}</p><span class="rtt-ra__chev" aria-hidden="true"></span></summary><div class="rtt-fold__body rtt-ra__body">${x}</div></details>${buy}</section>`;
  });
  return n ? trBuyAssets(out.replace("</head>", TR_RA_CSS + "</head>")) : html;
}
/* ---------- museum pages of railroads whose Christmas train books instantly (Dec 8 2026, Matt) ---------- */
// For each page in MUSEUM_XMAS (src/museum-xmas.js), during the season: a search title, description and H1 written
// from the page's Search Console queries; the opener (the post's lede) rewritten about the Christmas train, with its
// dates from the ride data, and the old lede kept as the next paragraph; right under it a Book instantly card for each
// Christmas train; a sticky bar, once that card has scrolled away, that books the main train by name; and the two
// "Rally Takes the Train" book sections (the look-inside flipbook and "Bring Rally along") taken out.
// Returns null when the page is not one of these or nothing on it could be placed, so the page goes out as it was.
// Dec 8 2026 (Matt: "no Rally ads" on the museum pages): the Rally Takes the Train book sections come off every museum
// guide, in and out of the Christmas season: the look-inside flip book (section.rtt-s1 with its style and page-turner
// script), the "Put Rally under the tree" buy band, "Bring Rally along: a train book for the drive"
// (section.rtt-mp-rally, the Amazon and Barnes & Noble cards are inside it) and its line in the contents. The kids'
// version, Museum Verified blocks, the ads, the ad-free pass, the Christmas block and the next-stop box are not touched.
function trMuseumNoBook(html) {
  let out = html;
  try { out = trKidsNoBook(out); } catch (e) { }
  for (let k = 0; k < 4; k++) {
    const m = /<section class="[^"]*\brtt-mp-rally\b[^"]*"/.exec(out); if (!m) break;
    const e = trBlock(out, m.index, "section"); if (!e) break;
    out = out.slice(0, e[0]) + out.slice(e[1]);
  }
  return out.replace(/<li><a href="#rally">[\s\S]*?<\/a><\/li>/, "");
}
// Dec 8 2026 (Matt: no Rally book store links on the museum pages): the site chrome's store links come off every
// /museums/ page (guides and the train-museums-* state lists): the footer's "Buy on Amazon" and "Get a Signed Copy"
// buttons (and their row, so no gap is left) and a "Signed Copy" item in the header menu, desktop and phone. Matched
// by link (amazon.com, the signed copy product page) or label, only inside the site <header> and <footer class="rtt-ft">,
// so scripts, styles, the post body and every other menu and footer link are left alone. A small script does the same
// for a menu swapped in after load (the member menu swap fills the header from a stored copy).
// Dec 8 2026 (Matt: "remove the flip book and all Rally ads" on museum pages): also the book box with its "Buy on
// Amazon" button in the post body (div.rtt-post__cta, on the state lists) and, in the sign-up gate, the book preview,
// the store tiles and the Amazon cart button. The gate keeps working: sign-up, city and volunteer leads unchanged.
const TR_STORE_HREF = /href="(?:https?:\/\/(?:www\.)?amazon\.[a-z.]+\/[^"]*|[^"]*\/shop\/p\/author-signed-copy[^"]*)"/i;
const TR_STORE_LABEL = /^(?:buy (?:it )?on amazon|(?:get an? )?signed copy)$/i;
function trStoreLink(a) {
  const text = a.replace(/<span[^>]*data-t="newtab"[\s\S]*?<\/span>|<span class="rtt-sr">[\s\S]*?<\/span>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return TR_STORE_HREF.test(a.slice(0, a.indexOf(">") + 1)) || TR_STORE_LABEL.test(text);
}
const TR_MU_NOSTORE_JS = `<script id="rtt-mu-nostore">(function(d){function f(){[].forEach.call(d.querySelectorAll('#header a[href*="author-signed-copy"],.header-menu a[href*="author-signed-copy"]'),function(a){var it=a.closest('.header-nav-item,.header-menu-nav-item,.header-nav-folder-item');(it||a).remove()})}f();try{new MutationObserver(f).observe(d.getElementById('header')||d.body,{childList:true,subtree:true})}catch(e){}})(document);</script>`;
function trMuseumNoStore(html) {
  let out = html;
  // footer: the store buttons, then their row when nothing else is left in it
  const fs = out.search(/<footer class="rtt-ft"/), fe = fs >= 0 ? out.indexOf("</footer>", fs) : -1;
  if (fs >= 0 && fe > fs) {
    let ft = out.slice(fs, fe);
    ft = ft.replace(/<a\b[^>]*>[\s\S]*?<\/a>/g, (a) => (trStoreLink(a) ? "" : a));
    ft = ft.replace(/<p class="rtt-ft__buy">\s*<\/p>\s*/g, "");
    out = out.slice(0, fs) + ft + out.slice(fe);
  }
  // header: the whole menu item (desktop .header-nav-item, phone .header-menu-nav-item) whose only link is the store
  const hs = out.search(/<header\b/), he = hs >= 0 ? out.indexOf("</header>", hs) : -1;
  if (hs >= 0 && he > hs) {
    let hd = out.slice(hs, he);
    const cuts = [];
    for (const m of hd.matchAll(/<div\b[^>]*class="[^"]*\b(?:header-nav-item|header-menu-nav-item|header-nav-folder-item)\b[^"]*"[^>]*>/g)) {
      const e = trBlock(hd, m.index, "div"); if (!e) continue;
      const links = hd.slice(e[0], e[1]).match(/<a\b[^>]*>[\s\S]*?<\/a>/g) || [];
      if (links.length === 1 && trStoreLink(links[0])) cuts.push(e);
    }
    for (const [a, b] of cuts.reverse()) if (!cuts.some(([x, y]) => (x < a && y >= b))) hd = hd.slice(0, a) + hd.slice(b);
    out = out.slice(0, hs) + hd + out.slice(he);
  }
  // post body: the book box with its Amazon button (div.rtt-post__cta, on the train-museums-* state lists)
  for (let k = 0; k < 6; k++) {
    let hit = null;
    for (const m of out.matchAll(/<div class="rtt-post__cta"/g)) {
      const e = trBlock(out, m.index, "div"); if (!e) continue;
      if ((out.slice(e[0], e[1]).match(/<a\b[^>]*>[\s\S]*?<\/a>/g) || []).some(trStoreLink)) { hit = e; break; }
    }
    if (!hit) break;
    out = out.slice(0, hit[0]) + out.slice(hit[1]);
  }
  // sign-up gate (ke-gate): the store tiles leave the markup; the book preview ("Take a look inside") and the book
  // offer (#ke-gate-gift: what happens in the book, the store list and "Add Rally Takes the Train to your Amazon
  // cart") stay in the template, because the site script reads those elements without checks, but never show. The
  // form, the city, the volunteer box, the thank-you screen and the author's story are untouched.
  const ts = out.indexOf('<template id="ke-gate-tpl">'), te = ts >= 0 ? out.indexOf("</template>", out.indexOf('id="ke-gate-gift"', ts)) : -1;
  if (ts >= 0 && te > ts) {
    const tp = out.slice(ts, te).replace(/<li>\s*<a class="ke-gate__st[^"]*"[^>]*>[\s\S]*?<\/a>\s*<\/li>\s*/g, "")
      .replace(/(<a\b[^>]*\bid="ke-gate-amz"[^>]*\bhref=")[^"]*"/, '$1#"').replace(/(<a\b[^>]*\bhref=")[^"]*("[^>]*\bid="ke-gate-amz")/, '$1#$2');
    out = out.slice(0, ts) + tp + out.slice(te);
  }
  // structured data: no Amazon in any ld+json block (the post body's Book node and the site-wide graph alike)
  out = trNoAmazonLd(out);
  // the site-wide "We're sorry about the ads" house card (Remove ads for $1) stays off the upgraded museum pages
  // (Matt, Dec 8): its header script exits before it reserves room under the top ad or loads the card's script, and
  // the card itself is hidden should it arrive another way. Other pages keep it.
  if (out.includes("amx-page")) {
    out = out.replace('d.classList.add("rtt-ha-ftop");', "return;");
    if (!out.includes('id="rtt-mu-nohouse"')) out = out.replace(/<\/head>/, () => '<style id="rtt-mu-nohouse">.rtt-house-ad{display:none!important}</style></head>');
  }
  // kids coloring card: no Rally book watercolor (Matt, Dec 8); the card's words take the full width
  out = out.replace(/<div class="kz-rally">\s*<img\b[^>]*Rally_Takes_The_Train(?:_Page_\d+)?\.(?:png|jpe?g)[^>]*>/g, '<div class="kz-rally" style="grid-template-columns:minmax(0,1fr)">');
  if (out.includes('id="ke-gate-tpl"') && !out.includes('id="rtt-mu-nobook-gate"')) out = out.replace(/<\/head>/, () => TR_MU_GATE_CSS + "</head>");
  if (out.includes("</body>") && !out.includes('id="rtt-mu-nostore"')) out = out.replace(/<\/body>/, () => TR_MU_NOSTORE_JS + "</body>");
  return out;
}
// Dec 8 2026 (Matt): museum pages carry no Amazon in their structured data. Amazon urls leave every sameAs list,
// nodes whose @id or url is an Amazon edition (and references to them) leave the graph, and an Amazon url field goes.
// A block that does not parse, or has no Amazon in it, is left exactly as it was.
const TR_AMZ = /(^|[\/.])amazon\.[a-z.]+\//i;
function trNoAmazonLd(html) {
  return html.replace(/(<script\b[^>]*type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (all, a, body, c) => {
    if (!/amazon/i.test(body)) return all;
    let j; try { j = JSON.parse(body); } catch (e) { return all; }
    const gone = new Set();
    const isAmzNode = (n) => n && typeof n === "object" && !Array.isArray(n) && ((typeof n["@id"] === "string" && /amazon/i.test(n["@id"])) || (typeof n.url === "string" && TR_AMZ.test(n.url) && /Book|Product|Offer/.test(String(n["@type"]))));
    const collect = (v) => { if (Array.isArray(v)) v.forEach(collect); else if (v && typeof v === "object") { if (isAmzNode(v) && v["@id"]) gone.add(v["@id"]); Object.values(v).forEach(collect); } };
    collect(j);
    const clean = (v) => {
      if (Array.isArray(v)) return v.filter((x) => !(typeof x === "string" && TR_AMZ.test(x)) && !isAmzNode(x) && !(x && typeof x === "object" && Object.keys(x).length === 1 && gone.has(x["@id"]))).map(clean);
      if (v && typeof v === "object") {
        const o = {};
        for (const [k, x] of Object.entries(v)) {
          if (typeof x === "string" && TR_AMZ.test(x)) continue;
          if (x && typeof x === "object" && !Array.isArray(x) && (isAmzNode(x) || (Object.keys(x).length === 1 && gone.has(x["@id"])))) continue;
          const y = clean(x);
          if (Array.isArray(y) && !y.length && Array.isArray(x) && x.length) continue;
          o[k] = y;
        }
        return o;
      }
      return v;
    };
    const out = JSON.stringify(clean(j));
    return /amazon\.[a-z.]+\//i.test(out) ? all : a + out + c;
  });
}
const TR_MU_GATE_CSS = `<style id="rtt-mu-nobook-gate">#ke-gate #ke-gate-book,#ke-gate #ke-gate-gift,#ke-gate #ke-gate-amz,#ke-gate #ke-gate-apple,#ke-gate #ke-gate-stores{display:none!important}</style>`;
// Dec 9 2026 (batch 6): a ride whose own name is generic once "Magical" comes off ("Magical Christmas Train" at the
// River Fox Train) gets the name the museum page uses, from its MUSEUM_XMAS entry's `names` ({ rideId: "name" }).
const TR_XNAMES = Object.values(MUSEUM_XMAS).reduce((o, m) => Object.assign(o, m.names || {}), {});
function trMuseumXmas(html, path, T) {
  const M = MUSEUM_XMAS[path]; if (!M || !html.includes('class="rtt-post__lede"')) return null;
  if (!M.rides.length) return trMuseumNoRide(html, M);
  const res = (id) => { const t0 = T.byId.get(id); return t0 && t0.dup_of ? T.byId.get(t0.dup_of) || t0 : t0; };
  const all = [...new Set(M.rides.map(res).filter(Boolean))].filter((t) => t.status !== "cancelled" && t.status !== "postponed");
  const live = all.filter((t) => trDayState(t, trLocal(t.tz).day) !== "ended");
  if (!live.length) return null;
  const day = trLocal(live[0].tz).day, Y = String(TR_YEAR), fill = (x) => x.replace(/\{year\}/g, Y);
  const town = (t) => String(t.town || "").split(" to ")[0];
  // two trains with one name (the A&M's Holiday Express from Springdale and from Van Buren) are told apart by town
  const nm0 = (t) => TR_XNAMES[t.id] || trShortName(t).replace(/^Magical /, "");
  const nm = (t) => nm0(t) + (town(t) && live.filter((x) => nm0(x) === nm0(t)).length > 1 ? ` from ${town(t)}` : "");
  const main = live.find((t) => trBk(t)) || live[0];
  // Dec 9 2026 (South Carolina Railroad Museum): "next train" skips dates already sold out (the Twilight Express said
  // December 11, which was full)
  const nextOf = (t) => { const d = trLocal(t.tz).day, so = t.sold_dates || [], n = t.exact && t.dates ? t.dates.find((x) => x >= d && !so.includes(x)) || null : trNextRun(t, d);
    return n && t.exact ? (n === d ? "today" : trDateLong(n).replace(/^[A-Za-z]+, /, "")) : ""; };
  const when = (t) => { const sp = trSpan(t), n = nextOf(t); return `${sp ? `${sp}${/\d{4}$/.test(sp) ? "" : `, ${Y}`}` : Y}${n ? `, next train ${n}` : ""}`; };
  // the opener: the researched lead, then when each train runs, then where to book
  const dates = live.length === 1 ? `It runs ${when(main)}.` : `${live.map((t) => `${nm(t)}${town(t) && !/ from /.test(nm(t)) && live.some((x) => town(x) !== town(t)) ? ` from ${town(t)}` : ""}: ${when(t)}`).join("; ")}.`;
  const nBk = live.filter((t) => trBk(t)).length;
  const book = nBk ? ` Book ${nBk === 1 && live.length > 1 ? nm(main) : live.length > 1 ? "seats" : "your seats"} instantly through Rally Takes the Train.` : live.every((t) => trCmpState(t, trLocal(t.tz).day)[2] === "sold") ? (live.length === 1
    // Dec 9 2026: name the sold-out train; the railroad may sell other things this season (Bardstown's Santa Streamliner)
    ? ` It is sold out for ${Y}; get an email when ${Number(Y) + 1} tickets go on sale.`
    : ` Every ${Y} Christmas train listed here is sold out; get an email when ${Number(Y) + 1} tickets go on sale.`) : "";
  // a page with a hook (its history) opens with it; the trains and booking follow in one line
  // a sold-out train has no "next train" to offer (Arcade & Attica, Dec 9 2026)
  const soldT = (t) => t.sold_out || trCmpState(t, trLocal(t.tz).day)[2] === "sold";
  // Dec 9 2026: a season that began before today reads "runs through Dec 23", not a start date taken from the trains
  // left in the data (Lebanon's began Nov 20 and read "Dec 4 to Dec 23")
  const thru = (t, w) => { const ds = (t.dates || []).filter(Boolean).sort(), first = t.start || ds[0], last = t.end || ds[ds.length - 1]; return first && last && first < day && last >= day ? w.replace(/^[A-Z][a-z]{2} \d{1,2} to /, "through ") : w; };
  // Dec 9 2026 (Berkshire): a one-day train reads "runs Dec 12, 2026", not "(next train December 12)" after it
  const runs = (t) => { const w = thru(t, when(t)), m = w.match(/^(.*?), next train (.*)$/), one = m && !/ to |^through /.test(m[1]); return w === Y ? `${nm(t)} runs this season` : `${nm(t)} runs ${m ? (soldT(t) || one ? m[1] : `${m[1]} (next train ${m[2]})`) : w}`; };
  const rl = live.map(runs), rj = rl.length <= 2 ? rl.join(" and ") : `${rl.slice(0, -1).join(", ")}, and ${rl[rl.length - 1]}`;
  // Dec 9 2026 (Berkshire): a train named "The ..." reads "This Christmas, the Tinseliner runs"
  const opener = M.hook ? `${M.hook} This Christmas, ${rj.replace(/^The /, "the ")}.${book}` : `${M.lead} ${dates}${book}`;
  // with a hook, each train's name links to its ride page: Christmas readers go on to the page that books it, and the
  // link text says which page owns that train's searches (Dec 8 2026, no cannibalizing the ride pages)
  const lnk = (t) => t.page ? `<a href="${trEsc(t.page)}">${trEsc(nm(t))}</a>` : trEsc(nm(t));
  const rlH = live.map((t) => { const r = runs(t); return lnk(t) + trEsc(r.slice(nm(t).length)); });
  const rjH = rlH.length <= 2 ? rlH.join(" and ") : `${rlH.slice(0, -1).join(", ")}, and ${rlH[rlH.length - 1]}`;
  // the trains follow the hook as their own short paragraph (Dec 8 2026 polish)
  const openerHtml = M.hook ? `${trEsc(M.hook)}</p><p class="rtt-mx__now">This Christmas, ${rjH.replace(/^(<a [^>]*>)?The /, (x, a) => `${a || ""}the `)}.${trEsc(book)}` : trEsc(opener);
  let out = html;
  // the opener replaces the lede; the old lede stays as the next paragraph
  let placed = false;
  out = out.replace(/<p class="rtt-post__lede">([\s\S]*?)<\/p>/, (m, old) => { placed = true; return `<p class="rtt-post__lede rtt-mx__lede">${openerHtml}</p>${trMuseumXmasCard(live, main, Y)}<p class="rtt-mx__was">${old}</p>`; });
  if (!placed) return null;
  // H1, title, description
  // Dec 8 2026: the page title H1 by its class. The first <h1> in the page at this point is not always the title (the
  // H1 never changed on the live pages); a page without the class keeps the old first-H1 rule
  { const H1 = /(<h1 class="entry-title[^"]*"[^>]*>)[\s\S]*?(<\/h1>)/; out = out.replace(H1.test(out) ? H1 : /(<h1\b[^>]*>)[\s\S]*?(<\/h1>)/, (m, a, z) => `${a}${trEsc(fill(M.h1))}${z}`); }
  const title = M.titles.map(fill).find((x) => x.length <= 60);
  const d0 = `${M.lead} ${live.length === 1 ? `${when(main).replace(/, next train .*/, "")}.` : `${trSpan(main) || Y}.`} Book instantly on Rally Takes the Train.`;
  // a hand-written description wins (Colebrookdale, Dec 8 2026: written from Search Console, kept off the ride pages' queries)
  const desc = M.desc && fill(M.desc).length <= 158 ? fill(M.desc) : [d0, `${M.lead} Book instantly on Rally Takes the Train.`, M.lead].find((x) => x.length <= 158) || trClip(M.lead, 158);
  out = trSetMeta(out, { title: title || (/<title>([\s\S]*?)<\/title>/.exec(out) || [])[1] || "", desc });
  // the book sections: the look-inside flipbook (with its styles) and "Bring Rally along", and its line in the contents
  out = trMuseumNoBook(out);
  // the sticky bar: the main train by name, once the card has scrolled away
  if (trBk(main)) out = out.replace(/<\/body>/, () => trMuseumSticky(main) + "</body>");
  // Christmas questions at the end of the FAQ, and Event schema when the page has none (Dec 8 2026)
  try { out = trMuseumXmasFaq(out, path, live, main); } catch (e) { console.log("museum faq", e && e.message); }
  try { out = trMuseumXmasEvents(out, path, live, day); } catch (e) { console.log("museum events", e && e.message); }
  return trBuyAssets(out.replace("</head>", () => TR_MX_CSS + "</head>"));
}
// Dec 9 2026 (Napa Valley Wine Train; Matt: "only feature the viator option where we earn money", the Santa Train out
// entirely): an entry with no rides keeps its researched hook as the opener (the old lede stays as the next paragraph),
// its H1, title and description, and loses the book sections. No Christmas card, sticky bar, Christmas questions or
// Event schema; it returns the page, so the generic Christmas train layers (trMuseumTrains, trMuseumLayer) never run.
function trMuseumNoRide(html, M) {
  const Y = String(TR_YEAR), fill = (x) => x.replace(/\{year\}/g, Y);
  let placed = false;
  let out = M.hook ? html.replace(/<p class="rtt-post__lede">([\s\S]*?)<\/p>/, (m, old) => { placed = true; return `<p class="rtt-post__lede rtt-mx__lede">${trEsc(M.hook)}</p><p class="rtt-mx__was">${old}</p>`; }) : html;
  if (!placed) return null;
  { const H1 = /(<h1 class="entry-title[^"]*"[^>]*>)[\s\S]*?(<\/h1>)/; out = out.replace(H1.test(out) ? H1 : /(<h1\b[^>]*>)[\s\S]*?(<\/h1>)/, (m, a, z) => `${a}${trEsc(fill(M.h1))}${z}`); }
  const title = M.titles.map(fill).find((x) => x.length <= 60);
  const desc = M.desc && fill(M.desc).length <= 158 ? fill(M.desc) : trClip(M.lead || M.hook, 158);
  out = trSetMeta(out, { title: title || (/<title>([\s\S]*?)<\/title>/.exec(out) || [])[1] || "", desc });
  out = trMuseumNoBook(out);
  return out.replace("</head>", () => TR_MX_CSS + "</head>");
}
// Dec 8 2026 (Matt: add Christmas questions to the museum FAQ). Each page has 20 researched questions; only one or two
// are about the Christmas train. Four go on the end, from the ride data, worded the way people search these pages in
// Search Console (tickets, prices, schedule, the train by name). The 20 stay as they are, in the page and in FAQPage.
function trMuseumXmasQs(live, main) {
  // the train's own name without "at the Danbury Railway Museum" (the question adds the railroad once)
  // Dec 9 2026: only the railroad's own name is cut ("Christmas at the Station" stays whole at Heart of Dixie)
  const esc = (x) => String(x || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const Y = TR_YEAR, nm0 = (t) => { if (TR_XNAMES[t.id]) return TR_XNAMES[t.id].replace(/^the /, ""); const a = trShortName(t).replace(/^Magical /, ""), r = String(t.railroad || "").replace(/^the /i, "").trim();
    const b = r ? a.replace(new RegExp(`\\s+(?:at|on|from) (?:the )?${esc(r)}.*$`, "i"), "").trim() : a; return b.length > 3 ? b : a; };
  const town = (t) => String(t.town || "").split(" to ")[0];
  const nm = (t) => nm0(t) + (town(t) && live.filter((x) => nm0(x) === nm0(t)).length > 1 ? ` from ${town(t)}` : "");
  const the = (t) => /^the /i.test(nm(t)) ? nm(t) : `the ${nm(t)}`;
  const rr = (t) => String(t.railroad || "").replace(/^the /i, "");
  const at = (t) => rr(t) && !nm(t).toLowerCase().includes(rr(t).toLowerCase()) ? ` at ${/museum/i.test(rr(t)) ? "the " : ""}${rr(t)}` : "";
  // the railroad's season line, unless it is a placeholder ("tickets on sale soon"): then the dates on sale now
  // Dec 9 2026 (Minnesota Transportation Museum review): once some listed dates have passed, a season line that names
  // them ("December 5 and 6, 12 and 13 ...") reads wrong; a ride with exact dates then lists the dates still to come
  const left = (t) => { if (!t.exact || !(t.dates || []).length) return ""; const d = trLocal(t.tz).day, ds = t.dates.filter(Boolean).sort(), so = t.sold_dates || [], all = ds.filter((x) => x >= d), up = all.filter((x) => !so.includes(x));
    if (!up.length || all.length === ds.length && up.length === all.length) return ""; const full = all.length - up.length;
    // Dec 9 2026 (Danbury): the times of the open dates themselves (sched), less sold departures; else the season's times
    const sc = t.sched || {}, st0 = t.sold_times || {}, own = up.flatMap((x) => (sc[x] || []).filter((hm) => !(st0[x] || []).includes(hm)));
    const ts = [...new Set((own.length ? own : t.times || []).filter(Boolean))].sort();
    const dl = up.length <= 6 ? trList(up.map((x) => x === d ? "today" : trDateLong(x))) : `${up.length} more dates through ${trDateLong(up[up.length - 1])}`;
    // Dec 9 2026 (Grand Canyon): a season that runs into January reads "this season", not "in 2026"
    const yr = up.some((x) => x.slice(0, 4) !== String(Y)) ? "this season" : `in ${Y}`;
    return `${full ? `Dates with seats left ${yr}` : `Still to run ${yr}`}: ${dl}${ts.length > 1 ? `, with departures from ${trTime(ts[0])} to ${trTime(ts[ts.length - 1])}` : ts.length ? `, at ${trTime(ts[0])}` : ""}${full ? ` (${full === 1 ? "one other date is" : `${full} other dates are`} sold out)` : ""}`; };
  const when = (t) => { const lf = left(t); if (lf) return lf;
    if (t.season && /\d/.test(t.season) && !/\bsoon\b|\bTBA\b|to be announced/i.test(t.season)) return t.season;
    const d = trLocal(t.tz).day, sp = trSpan(t), n = trNextRun(t, d);
    return sp ? `${sp}${/\d{4}$/.test(sp) ? "" : `, ${Y}`}${n && t.exact ? `; the next train is ${n === d ? "today" : trDateLong(n)}` : ""}` : ""; };
  const dot = (x) => String(x || "").trim().replace(/[.\s]+$/, "") + ".";
  const q = [], many = live.length > 1;
  const per = (f) => live.map((t) => f(t) ? `${many ? `${nm(t)}: ` : ""}${dot(f(t))}` : "").filter(Boolean).join(" ");
  const sched = per(when);
  const anyBk = live.some((t) => trBk(t));
  if (sched) q.push([`What is the ${many ? "Christmas train" : nm(main)} schedule${at(main)} for ${Y}?`, `${sched} ${anyBk ? "Dates and departure times can change, so the live calendar on the Book instantly button is the one to trust." : "Dates and departure times can change, so the railroad's own calendar is the one to trust."}`]);
  const price = per((t) => t.free ? "Free to ride" : t.price);
  if (price) q.push([`How much are ${many ? "Christmas train" : nm(main)} tickets${at(main)}?`, `${price} Booking on Rally Takes the Train adds no extra charge.`]);
  const ages = per((t) => t.best_ages);
  if (ages) q.push([`What ages ${many ? "are the Christmas trains" : `is ${the(main)}`}${at(main)} best for?`, ages]);
  const bk = live.filter((t) => trBk(t)), sold = live.filter((t) => !trBk(t) && t.sold_out);
  const how = bk.length
    ? `Tap Book instantly${bk.length > 1 ? " under the train you want" : ""} near the top of this page. You pick a date and time and pay in the railroad's secure FareHarbor checkout, which opens in a new tab, and the railroad emails your booking confirmation.${sold.length ? ` ${sold.map(nm).join(" and ")} ${sold.length > 1 ? "are" : "is"} sold out for ${Y}; tap Get 2027 alerts to hear when tickets go on sale.` : ""}`
    : sold.length ? `${the(main)} is sold out for ${Y}. Tap Get 2027 alerts near the top of this page and we will email you as soon as ${Y + 1} tickets go on sale.` : "";
  if (how) q.push([`How do I book ${many ? "Christmas train" : nm(main)} tickets${at(main)}?`, how]);
  return q.map(([a, b]) => [a.replace(/^What ages is the the /i, "What ages is the "), b.replace(/\.\.+/g, ".").replace(/^[a-z]/, (c) => c.toUpperCase())]);
}
function trMuseumXmasFaq(html, path, live, main) {
  const qs = trMuseumXmasQs(live, main); if (!qs.length) return html;
  const ids = [...html.matchAll(/<details id="faq-(\d+)"/g)].map((m) => +m[1]); if (!ids.length) return html;
  const n0 = Math.max(...ids), last = html.indexOf(`<details id="faq-${n0}"`), end = html.indexOf("</details>", last);
  if (end < 0) return html;
  const add = qs.map(([q, a], i) => `<details id="faq-${n0 + 1 + i}" class="rtt-mx__faq"><summary>${trEsc(q)}</summary><p>${trEsc(a)}</p></details>`).join("");
  let out = html.slice(0, end + 10) + add + html.slice(end + 10);
  const n1 = n0 + qs.length;
  // the count in the FAQ heading and its line in the contents
  out = out.replace(new RegExp(`(<h2 id="faq">[\\s\\S]*?)\\b${n0} questions`), `$1${n1} questions`).replace(new RegExp(`(<a href="#faq">)${n0} questions`), `$1${n1} questions`);
  // and in the FAQPage schema
  const url = TR_SITE + path;
  out = out.replace(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g, (m, j) => {
    if (!j.includes('"FAQPage"')) return m;
    let d; try { d = JSON.parse(j); } catch (e) { return m; }
    let done = false;
    const walk = (x) => { if (done || !x || typeof x !== "object") return; if (Array.isArray(x)) return x.forEach(walk);
      if (x["@type"] === "FAQPage" && Array.isArray(x.mainEntity)) { qs.forEach(([q, a], i) => { const u = `${url}#faq-${n0 + 1 + i}`; x.mainEntity.push({ "@type": "Question", "@id": u, url: u, name: q, answerCount: 1, acceptedAnswer: { "@type": "Answer", url: u, text: a } }); }); done = true; return; }
      Object.values(x).forEach(walk); };
    walk(d);
    return done ? m.replace(j, () => JSON.stringify(d).replace(/</g, "\\u003c")) : m;
  });
  return out;
}
// Dec 8 2026: Event schema for the Christmas trains on museum pages that mark up none (35 of the 46). Built with
// trEvent like the ride pages, with the place and the railroad written out here, since this page has no station or
// railroad node of its own; the offers carry the referral booking link
function trMuseumXmasEvents(html, path, live, day) {
  // Dec 8 2026: a train already marked up on the page (an Event whose ticket link is the same FareHarbor item) is
  // left to the page; the others get theirs here. (Before, any Event on the page meant none were added, so a page
  // that marked up its other trains lost its Christmas Events.)
  const have = new Set(), walk = (o) => { if (Array.isArray(o)) return o.forEach(walk); if (o && typeof o === "object") { if ([].concat(o["@type"] || []).includes("Event")) for (const f of [].concat(o.offers || [])) { const m = String(f && f.url || "").match(/\/items\/(\d+)\//); if (m) have.add(m[1]); } Object.values(o).forEach(walk); } };
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) { try { walk(JSON.parse(m[1])); } catch (e) { } }
  const url = TR_SITE + path;
  const evs = live.filter((t) => t.status !== "cancelled" && t.status !== "postponed").map((t) => {
    const place = { "@type": "Place", name: t.station || `${t.railroad || t.name}, ${String(t.town || "").split(" to ")[0]}`,
      address: { "@type": "PostalAddress", addressLocality: String(t.town || "").split(" to ")[0], addressRegion: t.st, addressCountry: "US" },
      ...(t.lat && t.lng ? { geo: { "@type": "GeoCoordinates", latitude: t.lat, longitude: t.lng } } : {}) };
    const home = t.railroad_home || t.railroad_url_direct || (/fareharbor\.com/.test(t.railroad_url || "") ? "" : t.railroad_url);
    const org = { "@type": "Organization", name: t.railroad || t.name, ...(home ? { url: home } : {}) };
    const ev = trEvent(t, day, TR_SITE + t.page, `${url}#xmas-${t.id}`);
    // Dec 9 2026 (Matt): two trains with one name (the A&M's Holiday Express Pajama Train from Springdale and from Van
    // Buren) get their town in the Event name too, as on the page: "... from Springdale at Arkansas & Missouri Railroad"
    const twn = (x) => String(x.town || "").split(" to ")[0], base = (x) => String(x.name || "").replace(/\s+at\s+.*$/, "");
    if (twn(t) && live.filter((x) => base(x) === base(t)).length > 1) ev.name = String(ev.name).replace(/^(.*?)(\s+at\s+.*)?$/, (m, a, b) => `${a} from ${twn(t)}${b || ""}`);
    const fix = (e) => ({ ...e, location: place, organizer: org, performer: org, ...(e.name && e !== ev && String(e.name).startsWith(t.name) ? { name: ev.name + String(e.name).slice(t.name.length) } : {}) });
    const out = fix(ev); out.subjectOf = { "@id": url };
    if (out.subEvent) out.subEvent = out.subEvent.map(fix);
    return out;
  }).filter((e) => { const m = String(e.offers && [].concat(e.offers)[0] && [].concat(e.offers)[0].url || "").match(/\/items\/(\d+)\//); return !(m && have.has(m[1])); });
  if (!evs.length) return html;
  const ld = `<script type="application/ld+json" id="rtt-mx-ld">${JSON.stringify({ "@context": "https://schema.org", "@graph": evs }).replace(/</g, "\\u003c")}</script>`;
  return html.replace("</head>", () => ld + "</head>");
}
function trMuseumXmasCard(live, main, Y) {
  const card = (t) => {
    const d = trLocal(t.tz).day, s = trCmpState(t, d), nx = trUnEnt(trCmpNext(t, d).replace(/<small>[\s\S]*$/, "")), fp = trFromPrice(t);
    const line = [nx && !/^Ended/.test(nx) ? (/^(?:Through|Starts) /.test(nx) ? nx : `Next: ${nx}`) : "", t.free ? "Free" : fp ? `from ${trMoney(fp)}` : "", s[2] === "few" || s[2] === "sold" ? `<b class="is-${s[2]}">${trEsc(s[1])}</b>` : ""].filter(Boolean).join(" · ");
    const go = trBookOrAlert(t, d, "museum_card", "rtt-bi--lg");
    return `<li class="rtt-mx__c${trBk(t) ? " is-bk" : ""}"><p class="rtt-mx__n"><a href="${trEsc(t.page)}">${trEsc(trShortName(t).replace(/^Magical /, ""))}</a></p><p class="rtt-mx__w">${trEsc(String(t.town || "").split(" to ")[0])}${t.licensed ? " · Licensed Polar Express" : ""}</p>${line ? `<p class="rtt-mx__l">${line}</p>` : ""}<div class="rtt-mx__go">${go || `<a class="rtt-mx__more rtt-mx__more--main" href="${trEsc(t.page)}">${trEsc(trShortName(t).replace(/^Magical /, ""))} dates and tickets</a>`}${go ? `<a class="rtt-mx__more" href="${trEsc(t.page)}">${trEsc(trShortName(t).replace(/^Magical /, ""))} dates and times<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>` : ""}</div></li>`;
  };
  return `<section class="rtt-mx" id="christmas-train" aria-labelledby="rtt-mx-h"><p class="rtt-mx__k">Christmas ${Y}${trBk(main) ? " · Book instantly on Rally Takes the Train" : ""}</p><h2 class="rtt-mx__h" id="rtt-mx-h">${live.length === 1 ? `Book ${trEsc(trShortName(main).replace(/^Magical /, ""))}` : "Book their Christmas trains"}</h2><ul class="rtt-mx__list" role="list">${live.map(card).join("")}</ul><p class="rtt-mx__aff">Tickets are sold by the railroad through FareHarbor. Rally may earn a commission, at no cost to you.</p></section>`;
}
// Dec 8 2026: the same bar on museum pages whose Christmas train does not book instantly, linking to the train's own
// page ("See Christmas train details") instead of booking
function trMuseumStickyLink(t, n) {
  const d = trLocal(t.tz).day, nx = trNextRun(t, d), fp = trFromPrice(t), id = trEsc(t.id);
  const sub = [t.exact && nx ? `Next: ${nx === d ? "today" : trDateShort(nx)}` : trSpan(t), t.free ? "Free" : fp ? `from ${trMoney(fp)}` : ""].filter(Boolean).join(" · ");
  return `<div class="rtt-mxs" id="rtt-mxs" hidden><div class="rtt-mxs__in" role="region" aria-label="${trEsc(n)} details"><div class="rtt-mxs__t"><b>${trEsc(n)}</b>${sub ? `<span>${trEsc(sub)}</span>` : ""}</div><a class="rtt-mxs__go rtt-mxs__dt" href="${trEsc(t.page)}" data-mx-go="museum_sticky" data-ride="${id}"><span class="rtt-mxs__w">See <span class="rtt-mxs__lg">Christmas train </span>details</span><span class="rtt-tr-sr"> for ${trEsc(n)}</span></a><button type="button" class="rtt-mxs__x" aria-label="Hide the Christmas train bar">&times;</button></div></div>
<script id="rtt-mxs-js">(function(){var b=document.getElementById("rtt-mxs"),c=document.getElementById("christmas-train");if(!b||!c||!("IntersectionObserver" in window))return;var off=false;try{off=sessionStorage.getItem("rtt-mxs-off")==="1"}catch(e){}if(off)return;var shown=false,seen=false;
function set(v){if(v===shown)return;shown=v;b.hidden=!v;document.documentElement.classList.toggle("rtt-mxs-on",v);if(v&&!seen){seen=true;try{window.gtag&&gtag("event","museum_sticky_shown",{ride:"${id}",link:"details"})}catch(e){}}}
new IntersectionObserver(function(es){es.forEach(function(e){set(!e.isIntersecting&&e.boundingClientRect.top<0)})}).observe(c);
b.querySelector(".rtt-mxs__x").addEventListener("click",function(){set(false);try{sessionStorage.setItem("rtt-mxs-off","1")}catch(e){}try{window.gtag&&gtag("event","museum_sticky_close",{ride:"${id}"})}catch(e){}off=true;b.remove();document.documentElement.classList.remove("rtt-mxs-on")})})();</script>`;
}
function trMuseumSticky(t) {
  const n = trShortName(t).replace(/^Magical /, ""), d = trLocal(t.tz).day, nx = trNextRun(t, d), fp = trFromPrice(t);
  const sub = [t.exact && nx ? `Next: ${nx === d ? "today" : trDateShort(nx)}` : trSpan(t), t.free ? "Free" : fp ? `from ${trMoney(fp)}` : ""].filter(Boolean).join(" · ");
  return `<div class="rtt-mxs" id="rtt-mxs" hidden><div class="rtt-mxs__in" role="region" aria-label="Book ${trEsc(n)}"><div class="rtt-mxs__t"><b>${trEsc(n)}</b>${sub ? `<span>${trEsc(sub)}</span>` : ""}</div><a class="rtt-bi rtt-bi--lg rtt-mxs__go" href="${trEsc(t.book)}" target="_blank" rel="${trRel(t)}" data-tr-book data-ke-skip data-buy-go="museum_sticky" data-ride="${trEsc(t.id)}" data-name="${trEsc(n)}${t.town ? ` (${trEsc(String(t.town).split(" to ")[0])})` : ""}"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>Book instantly<span class="rtt-tr-sr"> for ${trEsc(n)}</span></a><button type="button" class="rtt-mxs__x" aria-label="Hide the booking bar">&times;</button></div></div>
<script id="rtt-mxs-js">(function(){var b=document.getElementById("rtt-mxs"),c=document.getElementById("christmas-train");if(!b||!c||!("IntersectionObserver" in window))return;var off=false;try{off=sessionStorage.getItem("rtt-mxs-off")==="1"}catch(e){}if(off)return;var shown=false,seen=false;
function set(v){if(v===shown)return;shown=v;b.hidden=!v;document.documentElement.classList.toggle("rtt-mxs-on",v);if(v&&!seen){seen=true;try{window.gtag&&gtag("event","museum_sticky_shown",{ride:"${trEsc(t.id)}"})}catch(e){}}}
new IntersectionObserver(function(es){es.forEach(function(e){set(!e.isIntersecting&&e.boundingClientRect.top<0)})}).observe(c);
b.querySelector(".rtt-mxs__x").addEventListener("click",function(){set(false);try{sessionStorage.setItem("rtt-mxs-off","1")}catch(e){}try{window.gtag&&gtag("event","museum_sticky_close",{ride:"${trEsc(t.id)}"})}catch(e){}off=true;b.remove();document.documentElement.classList.remove("rtt-mxs-on")});
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("#rtt-mxs a.rtt-bi"))set(false)},true)})();</script>`;
}
// Dec 8 2026 (Matt: "link all museum pages that have a train page but not instant book ... so all the museums are
// pointing to Christmas trains"). A railroad's museum page whose Christmas train has a ride page but no instant booking
// (129 of them) gets a card under the opener with each train, its next date and price, and a "See Christmas train
// details" button to the ride page, and the sticky bar to the same page once the card scrolls away. Title, H1, opener
// and the verified sections stay as they are. A sold-out train shows the 2027 alert beside its details button.
function trMuseumTrains(html, path, T) {
  if (!T || !html.includes('class="rtt-post__lede"') || html.includes('id="christmas-train"')) return null;
  const all = T.uniq.filter((t) => t.museum === path && t.page && t.status !== "cancelled" && t.status !== "postponed");
  // trains whose season has ended still link to their page (it carries the 2027 alert)
  const run = all.filter((t) => trDayState(t, trLocal(t.tz).day) !== "ended"), done = !run.length, live = done ? all : run;
  if (!live.length) return null;
  const nm = (t) => trShortName(t).replace(/\bMagical\s+/g, ""), Y = TR_YEAR;
  const nextOf = (t) => trNextRun(t, trLocal(t.tz).day) || "9999";
  const open = live.filter((t) => trCmpState(t, trLocal(t.tz).day)[2] !== "sold");
  const main = [...(open.length ? open : live)].sort((a, b) => nextOf(a) < nextOf(b) ? -1 : nextOf(a) > nextOf(b) ? 1 : 0)[0];
  const card = (t) => {
    const d = trLocal(t.tz).day, s = trCmpState(t, d), nx = trUnEnt(trCmpNext(t, d).replace(/<small>[\s\S]*$/, "")), fp = trFromPrice(t);
    let line = [nx && !/^Ended/.test(nx) ? (/^(?:Through|Starts) /.test(nx) ? nx : `Next: ${nx}`) : "", t.free ? "Free" : fp ? `from ${trMoney(fp)}` : "", s[2] === "few" || s[2] === "sold" ? `<b class="is-${s[2]}">${trEsc(s[1])}</b>` : ""].filter(Boolean).join(" · ");
    const ended = trDayState(t, d) === "ended";
    if (ended) line = `<b class="is-sold">Finished for ${Y}</b>`;
    const alert = s[2] === "sold" || ended ? trSoldBtn(t, d, "museum_card") : "";
    return `<li class="rtt-mx__c"><p class="rtt-mx__n"><a href="${trEsc(t.page)}">${trEsc(nm(t))}</a></p><p class="rtt-mx__w">${trEsc(String(t.town || "").split(" to ")[0])}${t.licensed ? " · Licensed Polar Express" : ""}</p>${line ? `<p class="rtt-mx__l">${line}</p>` : ""}<div class="rtt-mx__go"><a class="rtt-mx__more rtt-mx__more--main" href="${trEsc(t.page)}" data-mx-go="museum_card" data-ride="${trEsc(t.id)}">See Christmas train details<span class="rtt-tr-sr"> for ${trEsc(nm(t))}</span><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>${alert}</div></li>`;
  };
  const sec = `<section class="rtt-mx" id="christmas-train" aria-labelledby="rtt-mx-h"><p class="rtt-mx__k">Christmas ${Y}${done ? " · finished for the year" : ""}</p><h2 class="rtt-mx__h" id="rtt-mx-h">${live.length === 1 ? `Their Christmas train: ${trEsc(nm(main))}` : "Their Christmas trains"}</h2><ul class="rtt-mx__list" role="list">${live.map(card).join("")}</ul></section>`;
  let placed = false;
  let out = html.replace(/<p class="rtt-post__lede">[\s\S]*?<\/p>/, (m) => { placed = true; return m + sec; });
  if (!placed) return null;
  // the bar only while a train is still running; a finished season keeps just the card (with its 2027 alert)
  out = out.replace(/<\/body>/, () => (done ? "" : trMuseumStickyLink(main, nm(main))) + TR_MX_TRACK + "</body>");
  out = out.replace("</head>", () => TR_MX_CSS + "</head>");
  return out.includes("data-tr-alert") ? trBuyAssets(out) : out;
}
// clicks on the details buttons (card and bar), once each
var TR_MX_TRACK = `<script id="rtt-mx-track">(function(){if(window.__rttMx)return;window.__rttMx=1;document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-mx-go]");if(!a)return;try{window.gtag&&gtag("event","museum_train_click",{ride:a.getAttribute("data-ride")||"",from:a.getAttribute("data-mx-go"),link_url:a.href})}catch(x){}},true)})();</script>`;
// Dec 8 2026 (Matt: "redesign this section ... more modern, and less AI slop on the museum pages", model page Adirondack
// Railroad). The museum's "at a glance" facts and its contact card are stored in each Squarespace post; the Worker
// redraws them from the same facts and links, with nothing added or reworded: the glance as a railroad timetable (the
// three facts families decide on first in a strip, the rest in ruled rows, seasonal events as tags, the checked date as
// an inspection stamp) and the contact card as a ticket (address up top, Directions first, a tear line, then phone,
// email, website and socials). Email links keep Cloudflare's protection markup as it is. On for the pages in
// TR_MPX_ON while it is reviewed; any page whose panel does not read cleanly is left as it is.
var TR_MPX_ON = new Set(["/museums/adirondack-railroad-utica-new-york", "/museums/hoosier-valley-railroad-museum-north-judson-indiana"]);
function trMpxBlock(html, start) {
  // the <div ...> at start through its matching </div>
  const re = /<div\b|<\/div>/g; re.lastIndex = start; let depth = 0, m;
  while ((m = re.exec(html))) { depth += m[0] === "</div>" ? -1 : 1; if (!depth) return [start, re.lastIndex]; }
  return null;
}
// Dec 8 2026 (Matt): the "at a glance" and contact panel on the A&M museum pages, redrawn in the page's own design
// (square edges, ink rules, the red top rule, Archivo headings) and made more useful: the Christmas train button
// first (from the ride data, so its name, dates and fare stay current), then Directions, Call and Website, the three
// facts families decide on, the rest as ruled rows, seasonal events as a list and the contact details in an
// <address>. Every fact and link comes from the panel the post already has; nothing is invented. Kids mode still
// hides it (the wrapper keeps class rtt-mp-panel) and the #contact anchor stays.
function trMp2Ride(path, T) {
  if (!T || !T.uniq) return null;
  // Dec 9 2026: a MUSEUM_XMAS entry with no rides (Napa Valley Wine Train) features no Christmas train in its panel
  { const M = typeof MUSEUM_XMAS !== "undefined" && MUSEUM_XMAS[path]; if (M && !M.rides.length) return null; }
  const all = T.uniq.filter((t) => t.museum === path && t.page && t.status !== "cancelled" && t.status !== "postponed");
  if (!all.length) return null;
  const run = all.filter((t) => trDayState(t, trLocal(t.tz).day) !== "ended"), live = run.length ? run : all;
  const nextOf = (t) => trNextRun(t, trLocal(t.tz).day) || "9999";
  const open = live.filter((t) => trCmpState(t, trLocal(t.tz).day)[2] !== "sold");
  const t = [...(open.length ? open : live)].sort((a, b) => nextOf(a) < nextOf(b) ? -1 : nextOf(a) > nextOf(b) ? 1 : 0)[0];
  const d = trLocal(t.tz).day, s = trCmpState(t, d), ended = !run.length, fp = trFromPrice(t);
  const sub = ended ? `Finished for ${TR_YEAR}, see 2027 news` : [trSpan(t), s[2] === "sold" ? "Sold out" : s[2] === "few" ? "Few seats left" : "", t.free ? "Free" : fp ? `from ${trMoney(fp)}` : ""].filter(Boolean).join(", ");
  return { t, name: trShortName(t).replace(/\bMagical\s+/g, ""), sub, more: all.length > 1 };
}
// Dec 8 2026 (Matt: "collapse the sections ... make the collapse and open experience engaging but make sure nothing is
// hidden from google ... a quick nav on the top of the page where they can click and it will open the sections ...
// teasers to each section to make users want to open it"). On the upgraded (A&M) museum pages every content section
// (section.rtt-mp-sec that opens with its h2) becomes a native <details>: the h2 stays a real h2 inside the summary,
// with a teaser (the section's own data-teaser, else its own first sentence), a read-time and photo count, and a +/-
// toggle. Everything stays in the HTML, so search engines and find-in-page read it all (Chrome opens a closed section
// for find-in-page). The Christmas section stays open. The page's "On this page" list becomes the quick nav: a tap
// opens that section and scrolls to it; "Open all" opens everything. Any link to something inside a closed section
// (the sticky bar, the FAQ, #contact) opens it first. Kids mode and the panel are untouched.
function trMfSecEnd(html, i) {
  const re = /<section\b|<\/section>/g; re.lastIndex = i; let d = 0, m;
  while ((m = re.exec(html))) { d += m[0] === "</section>" ? -1 : 1; if (!d) return re.lastIndex; }
  return -1;
}
const TR_MF_OPEN = /\b(?:christmas|xmas|santa|polar|north-pole)\b/i;
function trMfTeaser(sec, body, h2t) {
  const own = (sec.match(/\bdata-teaser="([^"]+)"/) || [])[1];
  if (own) return trUnEnt(own);
  const plain = (x) => trUnEnt(String(x || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
  // a sentence ends at . or ? after a word of two or more letters (so "J." or "St." does not end it)
  const first = (t) => (t.match(/^.{40,175}?[a-z0-9)”"']{2}[.?](?=\s|$)/) || [])[0] || "";
  for (const m of body.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)) {
    if (/class="[^"]*(?:amx-note|rtt-mp-more|amx-alert|amx-ph|credit)/.test(m[0])) continue;
    const t = plain(m[1]);
    if (t.length < 50 || t === h2t || /^\d+\s+\w|^(?:photos?|video|images?)\b[^.]*\b(?:courtesy|by|from)\b|^straight-line/i.test(t)) continue;
    const s = first(t); if (s) return s;
    if (t.length <= 175) return t;
  }
  return "";
}
// quick nav labels: the page's own when short, else a short name for the section
const TR_MF_LAB = [[/christmas|xmas|santa|polar/, "Christmas"], [/^faq/, "Questions"], [/story|history/, "History"], [/museum|depot/, "Museum"], [/trips|rides|excursion/, "Rides"], [/cars|seats/, "Cars and seats"], [/fares|prices|tickets/, "Fares"], [/year|calendar|alert/, "Calendar"], [/kids|ages/, "By age"], [/before|visit|getting|plan/, "Before you go"], [/people|volunteer|crew/, "People"], [/nearby/, "Nearby"], [/photo|gallery/, "Photos"], [/video/, "Video"], [/only/, "Only here"]];
function trMfLabel(id, lab) {
  if (lab && lab.length <= 26) return lab;
  for (const [re, l] of TR_MF_LAB) if (re.test(String(id).toLowerCase())) return l;
  return lab.length > 26 ? lab.slice(0, 24).replace(/\s+\S*$/, "") : lab;
}
function trMuseumFold(html) {
  if (!html || !html.includes("amx-page") || html.includes('class="rtt-mf"')) return html;
  const E = trEsc;
  let out = "", pos = 0, n = 0, openDone = false;
  const re = /<section class="rtt-mp-sec\b[^"]*"[^>]*>/g; let m;
  while ((m = re.exec(html))) {
    const s0 = m.index; if (s0 < pos) continue;
    const end = trMfSecEnd(html, s0); if (end < 0) continue;
    const open = m[0], inner = html.slice(s0 + open.length, end - "</section>".length);
    const hm = /^\s*(<h2\b[^>]*>[\s\S]*?<\/h2>)/.exec(inner); if (!hm) continue;
    const h2 = hm[1], body = inner.slice(hm[0].length);
    const h2t = trUnEnt(h2.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
    const sid = (open.match(/\bid="([^"]+)"/) || [])[1] || (h2.match(/\bid="([^"]+)"/) || [])[1] || "";
    const isX = !openDone && (/\bamx-xmas\b/.test(open) || TR_MF_OPEN.test(sid) || (/\bamx-trips\b/.test(open) && TR_MF_OPEN.test(h2t)));
    if (isX) openDone = true;
    const teaser = trMfTeaser(open, body, h2t);
    const words = body.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    const photos = (body.match(/<img\b/g) || []).length, video = /youtube(?:-nocookie)?\.com\/embed|<iframe\b/.test(body);
    const mins = Math.round(words / 230);
    const meta = [photos >= 3 ? `${photos} photos` : "", video ? "Video" : "", /<table\b/.test(body) ? "Fare table" : "", mins >= 2 ? `${mins} min read` : ""].filter(Boolean).join(" · ");
    out += html.slice(pos, s0) + open
      + `<details class="rtt-mf" data-mf="${E(sid)}"${isX ? " open" : ""}><summary class="rtt-mf__s">${h2}`
      + (teaser ? `<span class="rtt-mf__t">${E(teaser)}</span>` : "")
      + (meta ? `<span class="rtt-mf__m">${E(meta)}</span>` : "") + `<span class="rtt-mf__i" aria-hidden="true"></span></summary>`
      + `<div class="rtt-mf__b">${body}<p class="rtt-mf__end"><button type="button" class="rtt-mf__x" data-mf-close>Close this section</button></p></div></details></section>`;
    pos = end; n++;
  }
  if (n < 2) return html;
  out += html.slice(pos);
  // the quick nav, from the page's own "On this page" list
  out = out.replace(/<nav class="rtt-post__toc"[^>]*>[\s\S]*?<\/nav>/, (nav) => {
    const links = [...nav.matchAll(/<a\b[^>]*href="#([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    if (!links.length) return nav;
    return `<nav class="rtt-qn" aria-label="Jump to a section"><div class="rtt-qn__top"><p class="rtt-qn__k">Jump to a section</p><button type="button" class="rtt-qn__all" data-mf-all aria-pressed="false">Open all</button></div><ul class="rtt-qn__l" role="list">`
      + links.map((l) => `<li><a class="rtt-qn__a" href="#${E(l[1])}" data-qn="${E(l[1])}">${E(trMfLabel(l[1], trUnEnt(l[2].replace(/<[^>]+>/g, "").trim())))}</a></li>`).join("") + `</ul></nav>`;
  });
  out = out.replace("</head>", () => TR_MF_CSS + "</head>");
  out = out.replace(/<\/body>/, () => TR_MF_JS + "</body>");
  return out;
}
const TR_MF_CSS = `<style id="rtt-mf-css">
.rtt-post .rtt-mp-sec:has(>.rtt-mf){margin:0!important;padding:0!important}
.rtt-mf{--ink:#231c19;--red:#8c1005;--pine:#1f3326;--brass:#b8862a;--mute:#5f554f;--rule:#e2d9cc;--tint:#f8f4ee;border-top:6px solid var(--red);margin:0;interpolate-size:allow-keywords}
.rtt-mf+*{margin-top:0}
.rtt-mp-sec+.rtt-mp-sec .rtt-mf,.rtt-mp-sec:has(>.rtt-mf)+*{margin-top:0}
.rtt-post .rtt-mp-sec:has(>.rtt-mf){scroll-margin-top:110px}
.rtt-mf__s{list-style:none;display:grid;grid-template-columns:minmax(0,1fr) 46px;gap:4px 16px;align-items:start;padding:18px 0 20px;cursor:pointer;scroll-margin-top:110px;-webkit-tap-highlight-color:transparent}
.rtt-mf__s::-webkit-details-marker,.rtt-mf__s::marker{display:none;content:""}
.rtt-post.rtt-post .rtt-mf__s>h2{grid-column:1;margin:0!important;padding:0!important;border:0!important;font-size:clamp(26px,4.4vw,38px)!important;line-height:1.04!important;transition:color .2s}
.rtt-mf__t{grid-column:1;display:block;font:400 16.5px/1.5 "Nunito",sans-serif;color:var(--ink);max-width:62ch}
.rtt-mf__m{grid-column:1;display:block;font:800 13px/1.3 "Nunito",sans-serif;color:var(--mute);margin-top:2px}
.rtt-mf__i{grid-column:2;grid-row:1/4;align-self:center;position:relative;width:46px;height:46px;border:2px solid var(--ink);border-radius:3px;background:#fff;transition:background .2s,transform .35s cubic-bezier(.3,1.4,.5,1)}
.rtt-mf__i::before,.rtt-mf__i::after{content:"";position:absolute;left:50%;top:50%;width:18px;height:3px;margin:-1.5px 0 0 -9px;background:var(--ink);transition:transform .35s cubic-bezier(.3,1.4,.5,1),background .2s}
.rtt-mf__i::after{transform:rotate(90deg)}
.rtt-mf__s:hover .rtt-mf__i{background:var(--ink)}
.rtt-mf__s:hover .rtt-mf__i::before,.rtt-mf__s:hover .rtt-mf__i::after{background:#fff}
.rtt-post.rtt-post .rtt-mf__s:hover>h2{color:var(--red)!important}
.rtt-mf__s:focus-visible{outline:3px solid var(--brass);outline-offset:4px}
.rtt-mf[open]>.rtt-mf__s .rtt-mf__i{background:var(--red);border-color:var(--red);transform:rotate(180deg)}
.rtt-mf[open]>.rtt-mf__s .rtt-mf__i::before{background:#fff}
.rtt-mf[open]>.rtt-mf__s .rtt-mf__i::after{transform:rotate(0);background:#fff}
.rtt-mf[open]>.rtt-mf__s .rtt-mf__t,.rtt-mf[open]>.rtt-mf__s .rtt-mf__m{display:none}
.rtt-mf::details-content{block-size:0;overflow:clip;transition:block-size .42s cubic-bezier(.2,.7,.2,1),content-visibility .42s allow-discrete}
.rtt-mf[open]::details-content{block-size:auto}
.rtt-mf[open] .rtt-mf__b{animation:rtt-mf-in .45s ease both}
@keyframes rtt-mf-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.rtt-mf__b{padding:0 0 26px}
.rtt-mf__end{margin:22px 0 0!important;display:flex;justify-content:center}
.rtt-post button.rtt-mf__x{appearance:none;min-height:44px;padding:9px 18px;border:2px solid var(--ink);border-radius:3px;background:#fff;color:var(--ink);font:800 14.5px/1.2 "Nunito",sans-serif;cursor:pointer}
.rtt-post button.rtt-mf__x:hover{background:var(--ink);color:#fff}
.rtt-qn{--ink:#231c19;--red:#8c1005;--mute:#5f554f;--rule:#e2d9cc;--tint:#f8f4ee;margin:18px 0 24px;padding:14px 0 0;border-top:2px solid var(--ink)}
.rtt-qn__top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 10px}
.rtt-post .rtt-qn__k{margin:0!important;font:800 21px/1.1 "Archivo","Nunito",sans-serif!important;font-stretch:80%;color:var(--ink)!important}
.rtt-post button.rtt-qn__all{appearance:none;min-height:40px;padding:7px 14px;border:2px solid var(--ink);border-radius:3px;background:#fff;color:var(--ink);font:800 14px/1.2 "Nunito",sans-serif;cursor:pointer;white-space:nowrap}
.rtt-post button.rtt-qn__all[aria-pressed="true"]{background:var(--ink);color:#fff}
.rtt-post.rtt-post ul.rtt-qn__l{list-style:none!important;display:flex;flex-wrap:wrap;gap:8px;margin:0!important;padding:0!important}
.rtt-post.rtt-post .rtt-qn__l>li{margin:0!important;padding:0!important}
.rtt-post.rtt-post .rtt-qn__l>li::before{content:none!important;display:none!important}
.rtt-post a.rtt-qn__a{display:inline-flex;align-items:center;gap:7px;min-height:42px;padding:8px 13px;border:1.5px solid var(--rule);border-radius:3px;background:var(--tint);color:var(--ink)!important;font:800 14.5px/1.2 "Nunito",sans-serif;text-decoration:none!important;transition:border-color .2s,background .2s}
.rtt-post a.rtt-qn__a::before{content:"";width:8px;height:8px;border:2px solid var(--red);border-radius:50%;flex:none;transition:background .2s}
.rtt-post a.rtt-qn__a:hover{border-color:var(--ink);background:#fff}
.rtt-post a.rtt-qn__a.is-open::before{background:var(--red)}
.rtt-post a.rtt-qn__a:focus-visible{outline:3px solid #b8862a;outline-offset:2px}
@media (max-width:600px){.rtt-post.rtt-post ul.rtt-qn__l{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px!important;padding:0 16px 6px!important;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}.rtt-qn__l>li{scroll-snap-align:start;flex:none}}
@media (prefers-reduced-motion:reduce){.rtt-mf::details-content{transition:none}.rtt-mf[open] .rtt-mf__b{animation:none}.rtt-mf__i,.rtt-mf__i::before,.rtt-mf__i::after{transition:none}}
@media print{.rtt-mf::details-content{block-size:auto!important;content-visibility:visible!important}.rtt-mf__i,.rtt-mf__end,.rtt-qn__all{display:none!important}}
</style>`;
// Dec 9 2026 (Matt: "for sold out trains the alert me does nothing"): the post's "Alert me" buttons (data-amx-alert) scroll
// to its #ticket-alerts form, which sits inside a closed fold; the fold opens first (capture phase), then the post's own
// handler scrolls and focuses the email box.
const TR_MF_JS = `<script id="rtt-mf-js" data-cfasync="false">(function(d,w){
var F=[].slice.call(d.querySelectorAll("details.rtt-mf"));if(!F.length)return;
function ev(n,p){try{w.gtag&&gtag("event",n,p)}catch(e){}}
function sync(){var all=true;F.forEach(function(f){if(!f.open)all=false});[].forEach.call(d.querySelectorAll("a.rtt-qn__a"),function(a){var t=d.getElementById(a.getAttribute("data-qn")),f=t&&(t.matches&&t.matches("details.rtt-mf")?t:t.closest&&t.closest("details.rtt-mf")||(t.querySelector&&t.querySelector(":scope>details.rtt-mf")));a.classList.toggle("is-open",!!(f&&f.open))});var b=d.querySelector("[data-mf-all]");if(b){b.setAttribute("aria-pressed",all?"true":"false");b.textContent=all?"Close all":"Open all"}}
function openFor(id){if(!id)return null;var t;try{t=d.getElementById(decodeURIComponent(id))}catch(e){t=d.getElementById(id)}if(!t)return null;var f=t.closest&&t.closest("details.rtt-mf");if(!f&&t.querySelector)f=t.querySelector(":scope>details.rtt-mf");var p=t.closest&&t.closest("details:not(.rtt-mf)");if(f&&!f.open){f.open=true;ev("museum_fold_open",{section:f.getAttribute("data-mf")||"",via:"link"})}if(p&&!p.open)p.open=true;return t}
F.forEach(function(f){f.addEventListener("toggle",function(){sync();if(f.open&&!f._u){f._u=1;ev("museum_fold_open",{section:f.getAttribute("data-mf")||"",via:"tap"})}})});
d.addEventListener("click",function(e){var al=e.target.closest&&e.target.closest("[data-amx-alert]");if(al){var at=openFor(al.getAttribute("data-amx-target")||"ticket-alerts");if(at){var u=0,st=function(){u=1};w.addEventListener("touchstart",st,{once:true,passive:true});w.addEventListener("wheel",st,{once:true,passive:true});[450,1000,1800,2800].forEach(function(ms){setTimeout(function(){var y=at.getBoundingClientRect().top;if(!u&&(y<0||y>w.innerHeight*0.6))at.scrollIntoView({block:"center"})},ms)})}}var a=e.target.closest&&e.target.closest('a[href^="#"]');if(a){var id=a.getAttribute("href").slice(1),t=openFor(id);if(t&&a.classList.contains("rtt-qn__a")){e.preventDefault();var s=t.closest(".rtt-mp-sec")||t;s.scrollIntoView({behavior:w.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});[650,1300].forEach(function(ms){setTimeout(function(){var y=s.getBoundingClientRect().top;if(y<0||y>240)s.scrollIntoView({block:"start"})},ms)});try{history.replaceState(null,"","#"+id)}catch(x){}ev("quick_nav",{section:id})}return}
var x=e.target.closest&&e.target.closest("[data-mf-close]");if(x){var f=x.closest("details.rtt-mf");if(f){f.open=false;var s=f.querySelector(".rtt-mf__s");s.scrollIntoView({block:"start"});s.focus({preventScroll:true})}return}
var all=e.target.closest&&e.target.closest("[data-mf-all]");if(all){var op=all.getAttribute("aria-pressed")!=="true";F.forEach(function(f){f.open=op});sync();ev("museum_fold_all",{open:op})}},true);
function fromHash(){var h=location.hash.slice(1);if(h&&openFor(h)){var t=d.getElementById(h);t&&[30,700].forEach(function(ms){setTimeout(function(){var y=t.getBoundingClientRect().top;if(ms<100||y<0||y>240)t.scrollIntoView({block:"start"})},ms)})}}
fromHash();w.addEventListener("hashchange",fromHash);sync();
})(document,window);</script>`;
export { trMuseumFold };
// Dec 8 2026 (Matt: "these cards have good design but dont flow on the page ... not ai slop"): on the upgraded (A&M)
// museum pages, the two blocks that close the page, "Next stops from ..." (rtt-nx2, the Worker's) and "More family
// train guides from Rally" (rtt-xl, the site's code block), are redrawn in the page's own design: ink rules instead of
// cream rounded boxes, Archivo headings, the line of stops kept as a real line with the miles set like the trip
// numbers, the nearby Christmas trains as ruled rows, and the guides as a quiet two-column index without category
// eyebrows or "Explore" arrows. Same links, same words otherwise; other pages keep their look.
function trMuseumTail(html) {
  if (!html || !html.includes("amx-page") || html.includes('id="rtt-amxt-css"')) return html;
  let out = html, hit = false;
  out = out.replace(/<section class="rtt-xl"([^>]*)>([\s\S]*?)<\/section>/, (m, at, inner) => {
    hit = true;
    inner = inner.replace(/<p class="rtt-xl__eyebrow">[\s\S]*?<\/p>/, "")
      .replace(/<span class="rtt-xl__tag">[\s\S]*?<\/span>/g, "")
      .replace(/<span class="rtt-xl__go"[^>]*>[\s\S]*?<\/span>/g, "");
    return `<section class="rtt-xl rtt-amxt"${at}>${inner}</section>`;
  });
  out = out.replace('<nav class="rtt-nx2" ', () => { hit = true; return '<nav class="rtt-nx2 rtt-amxt" '; });
  if (!hit) return html;
  return out.replace("</head>", () => TR_AMXT_CSS + "</head>");
}
const TR_AMXT_CSS = `<style id="rtt-amxt-css">
html body .rtt-amxt{--ink:#231c19;--red:#8c1005;--pine:#1f3326;--brass:#b8862a;--mute:#5f554f;--rule:#e2d9cc;--tint:#f8f4ee;box-sizing:border-box;width:auto!important;max-width:740px!important;margin:34px auto 0!important;padding:16px 0 0!important;background:none!important;border:0!important;border-top:6px solid var(--red)!important;border-radius:0!important;box-shadow:none!important;font-family:"Nunito",sans-serif;color:var(--ink)}
html body .rtt-amxt *{box-sizing:border-box}
html body .rtt-amxt :is(.rtt-nx2__h,.rtt-xl__h){font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%!important;font-weight:800!important;font-size:clamp(26px,4.4vw,36px)!important;line-height:1.04!important;letter-spacing:-.005em!important;color:var(--ink)!important;margin:0 0 8px!important;text-transform:none!important}
html body .rtt-amxt .rtt-nx2__p{margin:0 0 18px!important;font-size:15.5px!important;line-height:1.5!important;color:var(--mute)!important}
/* the line of stops */
html body .rtt-nx2.rtt-amxt .rtt-nx2__line{list-style:none!important;margin:0 0 6px!important;padding:0!important;position:relative}
html body .rtt-nx2.rtt-amxt .rtt-nx2__line::before{content:"";position:absolute;left:73px;top:30px;bottom:30px;width:3px;background:var(--ink)!important;opacity:1!important}
html body .rtt-nx2.rtt-amxt .rtt-nx2__line>li{position:relative;display:grid!important;grid-template-columns:58px minmax(0,1fr)!important;gap:0 40px!important;align-items:center;margin:0!important;padding:0!important;border:0!important}
html body .rtt-nx2.rtt-amxt .rtt-nx2__line>li::before{content:""!important;display:block!important;position:absolute;left:67px;top:50%;width:15px;height:15px;margin-top:-7.5px;border:3px solid var(--ink);border-radius:0;background:#fff}
html body .rtt-nx2.rtt-amxt .rtt-nx2__line>li.rtt-nx2__here::before{background:var(--red);border-color:var(--red)}
html body .rtt-nx2.rtt-amxt .rtt-nx2__line>li::after{display:none!important}
html body .rtt-nx2.rtt-amxt .rtt-nx2__mi{justify-self:end;font:800 30px/1 "Archivo",sans-serif!important;font-stretch:62%!important;color:var(--red)!important;font-variant-numeric:tabular-nums;white-space:nowrap}
html body .rtt-nx2.rtt-amxt .rtt-nx2__mi small{font:800 12px/1 "Nunito",sans-serif!important;color:var(--mute)!important;margin-left:2px}
html body .rtt-nx2.rtt-amxt .rtt-nx2__line>li>:is(a,p){grid-column:2!important;display:block!important;text-align:left!important;margin:0!important;padding:11px 0!important;border-radius:0!important;text-decoration:none!important;color:var(--ink)!important;background:none!important;border:0!important;border-bottom:1px solid var(--rule)!important}
html body .rtt-nx2.rtt-amxt .rtt-nx2__line>li:last-child>:is(a,p){border-bottom:0!important}
html body .rtt-nx2.rtt-amxt .rtt-nx2__mi{grid-column:1!important}
html body .rtt-nx2.rtt-amxt .rtt-nx2__line b{display:block;font:800 16.5px/1.25 "Nunito",sans-serif!important;color:var(--ink)!important;text-decoration:none!important}
html body .rtt-nx2.rtt-amxt .rtt-nx2__line a:hover b{color:var(--red)!important;text-decoration:underline!important;text-underline-offset:3px}
html body .rtt-nx2.rtt-amxt .rtt-nx2__line span:not(.rtt-nx2__mi){display:block;font-size:14px!important;line-height:1.4!important;color:var(--mute)!important}
html body .rtt-nx2.rtt-amxt .rtt-nx2__here span{color:var(--red)!important;font-weight:800!important}
html body .rtt-nx2.rtt-amxt .rtt-nx2__line a:focus-visible{outline:3px solid var(--brass);outline-offset:3px}
/* nearby Christmas trains: ruled rows */
html body .rtt-amxt .rtt-nx2__h3{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:80%!important;font-weight:800!important;font-size:22px!important;line-height:1.1!important;margin:26px 0 8px!important;padding:12px 0 0!important;border-top:2px solid var(--ink)!important;color:var(--ink)!important}
html body .rtt-amxt .rtt-nx2__xm{list-style:none!important;margin:0!important;padding:0!important;display:block!important}
html body .rtt-amxt .rtt-nx2__xm>li{margin:0!important;padding:0!important;border-bottom:1px solid var(--rule)}
html body .rtt-amxt .rtt-nx2__xm>li::before{content:none!important;display:none!important}
html body .rtt-amxt .rtt-nx2__xm a{display:block!important;margin:0!important;padding:11px 0 11px 16px!important;background:none!important;border:0!important;border-left:4px solid var(--pine)!important;border-radius:0!important;box-shadow:none!important;color:var(--ink)!important;text-decoration:none!important}
html body .rtt-amxt .rtt-nx2__xm a:hover{background:var(--tint)!important}
html body .rtt-amxt .rtt-nx2__xm b{display:block;font:800 16.5px/1.25 "Nunito",sans-serif!important;color:var(--ink)!important}
html body .rtt-amxt .rtt-nx2__xm span{display:block;font-size:14px!important;line-height:1.4!important;color:var(--mute)!important}
html body .rtt-amxt .rtt-nx2__xm em{display:inline-block!important;margin:6px 0 0!important;padding:0!important;background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;font:800 13px/1.2 "Nunito",sans-serif!important;font-style:normal!important;color:var(--red)!important;text-decoration:underline;text-underline-offset:3px}
/* state and directory links as the page's chips */
html body .rtt-amxt .rtt-nx2__more{list-style:none!important;display:flex!important;flex-wrap:wrap;gap:8px;margin:18px 0 0!important;padding:0!important;border:0!important}
html body .rtt-amxt .rtt-nx2__more>li{margin:0!important;padding:0!important}
html body .rtt-amxt .rtt-nx2__more>li::before{content:none!important;display:none!important}
html body .rtt-amxt .rtt-nx2__more a{display:inline-flex!important;align-items:center;min-height:42px;padding:8px 12px!important;border:1.5px solid var(--rule)!important;border-radius:3px!important;background:var(--tint)!important;box-shadow:none!important;font:800 14px/1.2 "Nunito",sans-serif!important;color:var(--ink)!important;text-decoration:none!important}
html body .rtt-amxt .rtt-nx2__more a:hover{border-color:var(--ink)!important;background:#fff!important}
html body .rtt-amxt .rtt-nx2__teach{margin:16px 0 0!important;padding:0!important;border:0!important;font-size:14px!important;line-height:1.55!important;color:var(--mute)!important}
html body .rtt-amxt .rtt-nx2__teach a{color:var(--red)!important;font-weight:800}
/* the guides index */
html body .rtt-xl.rtt-amxt .rtt-xl__grid{list-style:none!important;display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))!important;gap:0 28px!important;margin:6px 0 0!important;padding:0!important}
html body .rtt-xl.rtt-amxt .rtt-xl__grid>li{margin:0!important;padding:0!important;border-bottom:1px solid var(--rule)}
html body .rtt-xl.rtt-amxt .rtt-xl__grid>li::before{content:none!important;display:none!important}
html body .rtt-xl.rtt-amxt .rtt-xl__card{display:block!important;height:auto!important;margin:0!important;padding:12px 0 13px!important;background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;transform:none!important;text-decoration:none!important;color:var(--ink)!important}
html body .rtt-xl.rtt-amxt .rtt-xl__t{display:block;font:800 19px/1.15 "Archivo","Nunito",sans-serif!important;font-stretch:80%!important;color:var(--ink)!important;margin:0 0 3px!important}
html body .rtt-xl.rtt-amxt .rtt-xl__d{display:block;font-size:14px!important;line-height:1.45!important;color:var(--mute)!important}
html body .rtt-xl.rtt-amxt .rtt-xl__card:hover .rtt-xl__t{color:var(--red)!important;text-decoration:underline;text-underline-offset:3px}
html body .rtt-xl.rtt-amxt .rtt-xl__card:focus-visible{outline:3px solid var(--brass);outline-offset:3px}
html body .rtt-xl.rtt-amxt{border-top-width:2px!important;border-top-color:var(--ink)!important}
html body .rtt-xl.rtt-amxt .rtt-xl__h{font-size:clamp(22px,3.6vw,28px)!important}
@media (max-width:480px){html body .rtt-nx2.rtt-amxt .rtt-nx2__line>li{grid-template-columns:46px minmax(0,1fr)!important;gap:0 36px!important}html body .rtt-nx2.rtt-amxt .rtt-nx2__line::before{left:59px}html body .rtt-nx2.rtt-amxt .rtt-nx2__line>li::before{left:53px}html body .rtt-nx2.rtt-amxt .rtt-nx2__mi{font-size:24px!important}html body .rtt-nx2.rtt-amxt .rtt-nx2__mi small{font-size:11px!important;margin-left:1px}}
</style>`;
export { trMuseumTail };
function trMuseumPanel2(html, path, T) {
  if (!html || !html.includes("amx-page") || html.includes('class="rtt-mp2"')) return null;
  // the glance and contact blocks are replaced; the panel wrapper and anything else inside it stay where they are
  const pi = html.search(/<div class="rtt-mp-panel[ "]/); if (pi < 0) return null;
  const gi = html.indexOf('<div class="rtt-route-facts rtt-mp-glance">', pi); if (gi < 0) return null;
  const gb = trMpxBlock(html, gi); if (!gb) return null;
  // the contact card ends with its action buttons; some bodies close the card with </div>, some let </section> do it
  const ci0 = html.indexOf('<div class="rtt-mp-contact"', gb[1]); if (ci0 < 0 || html.slice(gb[1], ci0).trim()) return null;
  let cb0 = null; const ai = html.indexOf('<div class="rtt-mp-acts"', ci0), ab = ai >= 0 ? trMpxBlock(html, ai) : null;
  if (ab && !/<(?:section|h2)\b/.test(html.slice(ci0, ab[1]))) { const m = /^\s*<\/div>/.exec(html.slice(ab[1])); cb0 = [ci0, ab[1] + (m ? m[0].length : 0)]; }
  else { const b0 = trMpxBlock(html, ci0); if (b0 && !/<(?:section|h2)\b/.test(html.slice(ci0, b0[1]))) cb0 = b0; }
  if (!cb0) return null;
  const P = html.slice(gb[0], cb0[1]), E = trEsc;
  const txt = (h) => String(h || "").replace(/<span class="rtt-sr">[\s\S]*?<\/span>/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const title = trUnEnt(txt((P.match(/<p class="rtt-route-facts__k">([\s\S]*?)<\/p>/) || [])[1]));
  const dl = (P.match(/<dl>([\s\S]*?)<\/dl>/) || [])[1]; if (!dl || !title) return null;
  const rows = [...dl.matchAll(/<dt>([\s\S]*?)<\/dt>\s*<dd>([\s\S]*?)<\/dd>/g)].map((m) => [trUnEnt(txt(m[1])), m[2].trim()]);
  if (rows.length < 3) return null;
  const checked = (P.match(/<p class="rtt-mp-checked">([\s\S]*?)<\/p>/) || [])[1] || "";
  const C = html.slice(cb0[0], cb0[1]);
  const items = {}, clist = [];
  for (const m of C.matchAll(/<li><span>([\s\S]*?)<\/span>([\s\S]*?)<\/li>/g)) { const k = txt(m[1]); clist.push([k, m[2].trim()]); const a = (m[2].match(/<a\b[\s\S]*?<\/a>/) || [])[0]; if (a && !items[k.toLowerCase()]) items[k.toLowerCase()] = a; }
  const socs = [...C.matchAll(/<a class="rtt-mp-soc rtt-mp-soc--(\w+)"([^>]*)>([\s\S]*?)<\/a>/g)];
  const href = (a) => ((a || "").match(/href="([^"]*)"/) || [])[1] || "";
  const name = title.replace(/ at a glance$/i, "");
  const ext = (h) => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : "";
  const sr = (h) => /^https?:/.test(h) ? '<span class="rtt-sr"> (opens in a new tab)</span>' : "";
  const I = {
    dir: '<path d="M12 21.5s6.8-5.9 6.8-11.6a6.8 6.8 0 1 0-13.6 0c0 5.7 6.8 11.6 6.8 11.6z"/><circle cx="12" cy="9.9" r="2.5"/>',
    call: '<path d="M21 16.4v2.9a2 2 0 0 1-2.2 2A19.4 19.4 0 0 1 2.7 5.2 2 2 0 0 1 4.7 3h2.9a2 2 0 0 1 2 1.7l.6 2.9a2 2 0 0 1-.6 1.9l-1.3 1.3a15.6 15.6 0 0 0 5.8 5.8l1.3-1.3a2 2 0 0 1 1.9-.6l2.9.6a2 2 0 0 1 1.8 2z"/>',
    web: '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19M12 2.5a14.5 14.5 0 0 0 0 19"/>',
    tree: '<path d="M12 2.5l5 6.5h-3l4.5 6h-3.5l3 4.5H6l3-4.5H5.5l4.5-6H7z"/><path d="M12 19.5v2"/>',
  };
  const ic = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
  const R = trMp2Ride(path, T);
  const xmas = R ? `<a class="rtt-mp2__x" href="${E(R.t.page)}" data-mx-go="museum_panel"><span class="rtt-mp2__xi">${ic("tree")}</span><span class="rtt-mp2__xt"><span class="rtt-mp2__xk">Christmas train</span><b>${E(R.name)}</b><span>${E(R.sub)}</span></span><span class="rtt-mp2__xa">See dates and fares</span></a>` : "";
  const btn = (h, k, lab) => h ? `<a class="rtt-mp2__b" href="${E(h)}"${ext(h)}>${ic(k)}<span>${lab}</span>${sr(h)}</a>` : "";
  const acts = [btn(href(items.address), "dir", "Directions"), btn(href(items.phone), "call", "Call"), btn(href(items.website), "web", "Website")].filter(Boolean);
  const KEY = ["Admission", "Plan for", "Best ages"], byL = new Map(rows);
  const key = KEY.filter((k) => byL.has(k));
  const keyLab = { Admission: "Fares", "Plan for": "Time to allow", "Best ages": "Best ages" };
  // seasonal events: "Name (detail), Name (detail)" becomes a list; anything else stays as written
  const evList = (v) => {
    // only when every item reads "Name (detail)" or the items are split by semicolons; commas inside names stay
    const t = trUnEnt(txt(v));
    let parts = /;/.test(t) ? t.split(/\s*;\s*/) : t.split(/\)\s*,\s*/).map((x, k, a) => (k < a.length - 1 ? x + ")" : x));
    parts = parts.map((x) => x.trim()).filter(Boolean);
    if (parts.length < 3 || (!/;/.test(t) && !parts.every((x) => /^[^(]+\(.+\)$/.test(x)))) return v;
    return `<ul class="rtt-mp2__ev" role="list">${parts.map((p) => { const m = p.match(/^([^(]+?)\s*\((.+)\)$/); return m ? `<li><b>${E(m[1])}</b><span>${E(m[2])}</span></li>` : `<li><b>${E(p)}</b></li>`; }).join("")}</ul>`;
  };
  const rest = rows.filter(([l]) => !key.includes(l));
  const glance = `<h2 class="rtt-mp2__h" id="rtt-mp2-h">Plan your visit to ${E(name)}</h2>`
    + (xmas || acts.length ? `<div class="rtt-mp2__acts">${xmas}${acts.length ? `<div class="rtt-mp2__bs rtt-mp2__bs--${acts.length}">${acts.join("")}</div>` : ""}</div>` : "")
    + (key.length ? `<dl class="rtt-mp2__key rtt-mp2__key--${key.length}">${key.map((k) => `<div><dt>${E(keyLab[k])}</dt><dd>${byL.get(k)}</dd></div>`).join("")}</dl>` : "")
    + `<dl class="rtt-mp2__rows">${rest.map(([l, v]) => `<div${/^seasonal events$/i.test(l) ? ' class="rtt-mp2__wide"' : ""}><dt>${E(l)}</dt><dd>${/^seasonal events$/i.test(l) ? evList(v) : v}</dd></div>`).join("")}</dl>`;
  const line = (k, a) => a ? `<div><dt>${k}</dt><dd>${a}</dd></div>` : "";
  const contact = `<div class="rtt-mp2__c" id="contact"><h3 class="rtt-mp2__ch">Contact ${E(name)}</h3><address><dl class="rtt-mp2__cl">${clist.map(([k, v]) => line(E(k), v)).join("")}</dl></address>`
    + (socs.length ? `<p class="rtt-mp2__sl">Follow on</p><ul class="rtt-mp2__so" role="list">${socs.map((m) => `<li><a class="rtt-mp2__s"${m[2]}>${m[3].replace(/<span class="rtt-mp-soc__t">([\s\S]*?)<\/span>/, "<span>$1</span>")}</a></li>`).join("")}</ul>` : "")
    + `<!--rtt-mp2-keep--></div>`;
  const stamp = checked ? `<p class="rtt-mp2__chk">${checked}</p>` : "";
  const sec = `<div class="rtt-mp2"><section class="rtt-mp2__in" aria-labelledby="rtt-mp2-h"><div class="rtt-mp2__main">${glance}</div>${contact}${stamp}</section></div>`;
  let out = html.slice(0, gb[0]) + sec + html.slice(cb0[1]);
  // the passport, coloring book and share buttons (p.rtt-mp-row) move into the contact card, under the socials, as
  // they are (ids such as #coloringbooks and the scripts behind the buttons keep working); Matt, Dec 8
  const rm = /<p class="rtt-mp-row">([\s\S]*?)<\/p>/.exec(out);
  let keep = "";
  if (rm && /rtt-mu-pass|rtt-mp-cb|rtt-hx-share/.test(rm[1])) { keep = `<div class="rtt-mp2__keep"><p class="rtt-mp2__sl">Save and share</p><div class="rtt-mp2__kb">${rm[1]}</div></div>`; out = out.slice(0, rm.index) + out.slice(rm.index + rm[0].length); }
  out = out.replace("<!--rtt-mp2-keep-->", () => keep);
  return out.replace("</head>", () => TR_MP2_CSS + "</head>");
}
export { trMuseumPanel2 };
const TR_MP2_CSS = `<style id="rtt-mp2-css">
.rtt-mp2{--ink:#231c19;--red:#8c1005;--red2:#a8170b;--pine:#1f3326;--brass:#b8862a;--mute:#5f554f;--rule:#e2d9cc;--tint:#f8f4ee;margin:22px 0 26px;font-family:"Nunito",sans-serif;color:var(--ink)}
.rtt-post .rtt-mp2{grid-column:1/-1;width:100%;container-type:inline-size}
.rtt-mp2 *{box-sizing:border-box}
.rtt-mp2__in{display:grid;gap:0 32px;border-top:6px solid var(--red);padding-top:16px}
@container (min-width:820px){.rtt-mp2__in{grid-template-columns:minmax(0,1fr) 290px}.rtt-mp2__chk{grid-column:1/-1}}
.rtt-post.rtt-post .rtt-mp2__h{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%;font-weight:800!important;font-size:clamp(28px,4.4vw,38px)!important;line-height:1.02!important;letter-spacing:-.005em!important;text-transform:none!important;color:var(--ink)!important;margin:0 0 16px!important;padding:0!important;border:0!important}
.rtt-mp2__acts{display:grid;gap:10px;margin:0 0 18px}
.rtt-post a.rtt-mp2__x{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:4px 14px;padding:14px 16px;background:var(--pine);color:#fff!important;text-decoration:none!important;border-radius:3px;border:2px solid var(--pine)}
.rtt-post a.rtt-mp2__x:hover{background:#16261c}
.rtt-post a.rtt-mp2__x:focus-visible,.rtt-post a.rtt-mp2__b:focus-visible,.rtt-post a.rtt-mp2__s:focus-visible{outline:3px solid var(--brass);outline-offset:2px}
.rtt-mp2__xi{grid-row:1/3;display:flex;width:44px;height:44px;align-items:center;justify-content:center;border:2px solid var(--brass);border-radius:3px;color:var(--brass)}
.rtt-mp2__xi svg{width:24px;height:24px}
.rtt-mp2__xt{display:flex;flex-direction:column;min-width:0;line-height:1.25}
.rtt-mp2__xk{font:800 13px/1.2 "Nunito",sans-serif;color:#e6cf9c}
.rtt-mp2__xt b{font:800 22px/1.1 "Archivo",sans-serif;font-stretch:80%;margin:2px 0}
.rtt-mp2__xt>span:last-child{font-size:14.5px;color:rgba(255,255,255,.86)}
.rtt-mp2__xa{grid-column:2;justify-self:start;margin-top:8px;padding:9px 14px;min-height:42px;display:inline-flex;align-items:center;background:var(--red);border-radius:3px;font:800 15px/1.2 "Nunito",sans-serif;color:#fff}
@container (min-width:560px){.rtt-post a.rtt-mp2__x{grid-template-columns:auto minmax(0,1fr) auto}.rtt-mp2__xa{grid-column:3;grid-row:1/3;margin:0;justify-self:end}}
.rtt-mp2__bs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.rtt-mp2__bs--2{grid-template-columns:repeat(2,minmax(0,1fr))}.rtt-mp2__bs--1{grid-template-columns:1fr}
.rtt-post a.rtt-mp2__b{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:10px 8px;border:2px solid var(--ink);border-radius:3px;background:#fff;color:var(--ink)!important;font:800 15px/1.2 "Nunito",sans-serif;text-decoration:none!important}
.rtt-post a.rtt-mp2__b:hover{background:var(--ink);color:#fff!important}
.rtt-mp2__b svg{width:19px;height:19px;flex:none}
.rtt-mp2__key{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));margin:0 0 6px!important;border:2px solid var(--ink)}
.rtt-mp2__key>div{padding:12px 14px 14px;border-bottom:1px solid var(--rule)}
@container (min-width:560px){.rtt-mp2__key>div{border-bottom:0}.rtt-mp2__key>div+div{border-left:1px solid var(--rule)}}
.rtt-mp2__key>div:last-child{border-bottom:0}
.rtt-mp2 dt{font:800 13.5px/1.3 "Nunito",sans-serif;color:var(--mute);margin:0}
.rtt-mp2 dd{margin:0;font-size:15.5px;line-height:1.5;overflow-wrap:anywhere}
.rtt-mp2__key dd{margin-top:4px;font-size:16.5px;font-weight:700;line-height:1.4}
.rtt-mp2__rows{margin:0!important}
.rtt-mp2__rows>div{display:grid;gap:3px 18px;padding:12px 0;border-bottom:1px solid var(--rule)}
@container (min-width:520px){.rtt-mp2__rows>div{grid-template-columns:150px minmax(0,1fr)}}
.rtt-post.rtt-post ul.rtt-mp2__ev,.rtt-post.rtt-post ul.rtt-mp2__so{list-style:none!important;margin:2px 0 0!important;padding:0!important}
.rtt-post.rtt-post .rtt-mp2__ev>li,.rtt-post.rtt-post .rtt-mp2__so>li{margin:0!important;padding:0!important}
.rtt-post.rtt-post .rtt-mp2__ev>li::before,.rtt-post.rtt-post .rtt-mp2__so>li::before{content:none!important;display:none!important}
.rtt-mp2__ev>li{padding:7px 0 7px 14px!important;border-left:3px solid var(--brass);margin-bottom:6px!important}
.rtt-mp2__ev b{display:block;font-weight:800}
.rtt-mp2__ev span{display:block;font-size:14.5px;color:var(--mute)}
.rtt-mp2__c{margin-top:20px;padding:16px 18px 18px;border:2px solid var(--ink);background:var(--tint);align-self:start}
@container (min-width:820px){.rtt-mp2__c{margin-top:0}}
.rtt-post.rtt-post .rtt-mp2__ch{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:80%;font-weight:800!important;font-size:21px!important;line-height:1.15!important;margin:0 0 10px!important;text-transform:none!important;color:var(--ink)!important}
.rtt-mp2 address{font-style:normal;margin:0}
.rtt-mp2__cl>div{padding:8px 0;border-bottom:1px solid var(--rule)}
.rtt-mp2__cl>div:last-child{border-bottom:0}
.rtt-post .rtt-mp2__cl a{color:var(--red)!important;font-weight:700;text-decoration:underline!important;text-underline-offset:3px}
.rtt-mp2__sl{margin:12px 0 6px!important;font:800 13.5px/1.3 "Nunito",sans-serif;color:var(--mute)}
.rtt-mp2__so{display:flex;flex-wrap:wrap;gap:8px}
.rtt-post a.rtt-mp2__s{display:inline-flex;align-items:center;gap:6px;min-height:42px;padding:8px 12px;border:1.5px solid var(--ink);border-radius:3px;background:#fff;color:var(--ink)!important;font:800 14px/1.2 "Nunito",sans-serif;text-decoration:none!important}
.rtt-post a.rtt-mp2__s:hover{background:var(--ink);color:#fff!important}
.rtt-mp2__s svg{width:16px;height:16px}
.rtt-mp2__chk{margin:14px 0 0!important;font-size:13.5px!important;line-height:1.5!important;color:var(--mute)!important}
@media (prefers-reduced-motion:reduce){.rtt-mp2 *{transition:none!important}}

/* older panel styles on some pages (.amx-glance dl/dt/dd with !important) do not reach the new panel */
.rtt-post.rtt-post.rtt-post .rtt-mp2.rtt-mp2 dl{display:block!important;grid-template-columns:none!important;gap:0!important;margin:0!important;padding:0!important;border:0!important;background:none!important}
.rtt-post.rtt-post.rtt-post .rtt-mp2.rtt-mp2 dt{margin:0!important;padding:0!important;border:0!important;font:800 13.5px/1.3 "Nunito",sans-serif!important;letter-spacing:0!important;text-transform:none!important;color:var(--mute)!important}
.rtt-post.rtt-post.rtt-post .rtt-mp2.rtt-mp2 dd{margin:0!important;padding:0!important;border:0!important;font-size:15.5px!important;line-height:1.5!important;color:var(--ink)!important}
.rtt-post.rtt-post.rtt-post .rtt-mp2.rtt-mp2 dl.rtt-mp2__key{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr))!important;margin:0 0 6px!important;border:2px solid var(--ink)!important}
.rtt-post.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__key dd{margin-top:4px!important;font-size:16.5px!important;font-weight:700!important;line-height:1.4!important}
.rtt-post.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__xt b{color:#fff!important}

/* the passport, coloring book and share buttons, in the contact card */
.rtt-mp2__keep{margin-top:14px;padding-top:12px;border-top:1px solid var(--rule)}
.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__kb{display:grid;gap:8px}
.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__kb .rtt-mu-pass,.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__kb a.rtt-mp-cb,.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__kb .rtt-hx-share__btn{display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;width:100%!important;min-height:46px!important;margin:0!important;padding:10px 14px!important;border:2px solid var(--ink)!important;border-radius:3px!important;background:#fff!important;color:var(--ink)!important;box-shadow:none!important;font:800 14.5px/1.2 "Nunito",sans-serif!important;text-decoration:none!important;text-align:center!important;white-space:normal!important;transform:none!important}
.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__kb a.rtt-mp-cb{background:var(--red)!important;border-color:var(--red)!important;color:#fff!important}
.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__kb a.rtt-mp-cb:hover{background:var(--red2)!important;border-color:var(--red2)!important}
.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__kb .rtt-mu-pass:hover,.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__kb .rtt-hx-share__btn:hover{background:var(--ink)!important;color:#fff!important}
.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__kb .rtt-mu-pass[aria-pressed="true"]{background:var(--pine)!important;border-color:var(--pine)!important;color:#fff!important}
.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__kb .rtt-hx-share{display:block!important;margin:0!important}
.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__kb .rtt-hx-share__ok{display:block;font-size:13px;color:var(--mute);text-align:center;margin-top:4px}
.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__kb :is(.rtt-mu-pass,a.rtt-mp-cb,.rtt-hx-share__btn):focus-visible{outline:3px solid var(--brass)!important;outline-offset:2px!important}
.rtt-post.rtt-post .rtt-mp2.rtt-mp2 .rtt-mp2__kb svg{width:18px;height:18px;flex:none}
</style>`;
function trMuseumPanel(html, path) {
  if (!TR_MPX_ON.has(path) || !html || html.includes('class="rtt-mpx"')) return null;
  const i = html.indexOf('<div class="rtt-mp-panel">'); if (i < 0) return null;
  const blk = trMpxBlock(html, i); if (!blk) return null;
  const P = html.slice(blk[0], blk[1]);
  const txt = (h) => String(h || "").replace(/<span class="rtt-sr">[\s\S]*?<\/span>/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const title = txt((P.match(/<p class="rtt-route-facts__k">([\s\S]*?)<\/p>/) || [])[1]);
  const dl = (P.match(/<dl>([\s\S]*?)<\/dl>/) || [])[1]; if (!dl || !title) return null;
  const rows = [...dl.matchAll(/<dt>([\s\S]*?)<\/dt>\s*<dd>([\s\S]*?)<\/dd>/g)].map((m) => [txt(m[1]), m[2].trim()]);
  if (rows.length < 3) return null;
  const checked = (P.match(/<p class="rtt-mp-checked">([\s\S]*?)<\/p>/) || [])[1] || "";
  const ci = P.indexOf('<div class="rtt-mp-contact"'), cb = ci >= 0 ? trMpxBlock(P, ci) : null;
  const C = cb ? P.slice(cb[0], cb[1]) : "";
  const items = {}; for (const m of C.matchAll(/<li><span>([\s\S]*?)<\/span>(<a\b[\s\S]*?<\/a>)<\/li>/g)) items[txt(m[1]).toLowerCase()] = m[2];
  const follow = txt((C.match(/<p class="rtt-mu-k rtt-mp-k2">([\s\S]*?)<\/p>/) || [])[1]);
  const socs = [...C.matchAll(/<a class="rtt-mp-soc rtt-mp-soc--(\w+)"([^>]*)>([\s\S]*?)<\/a>/g)];
  const href = (a) => ((a || "").match(/href="([^"]*)"/) || [])[1] || "";
  const name = title.replace(/ at a glance$/i, "");
  const E = trEsc;
  // the timetable: Admission, Plan for and Best ages first, in a strip; Seasonal events as tags
  const KEY = ["Admission", "Plan for", "Best ages"], byL = new Map(rows);
  // a fact longer than a short sentence reads better as a row than squeezed into the strip
  const key = KEY.filter((k) => byL.has(k) && txt(byL.get(k)).length <= 100);
  const tags = (v) => { const t = txt(v); if (!/,/.test(t) || /;/.test(t)) return v; return `<ul class="rtt-mpx__tags" role="list">${t.split(/,\s*/).map((x) => `<li>${E(x)}</li>`).join("")}</ul>`; };
  const rest = rows.filter(([l]) => !key.includes(l));
  const glance = `<section class="rtt-mpx__tt" aria-labelledby="rtt-mpx-h"><h2 class="rtt-mpx__h" id="rtt-mpx-h">${E(name)} <span>at a glance</span></h2>`
    + (key.length ? `<dl class="rtt-mpx__key rtt-mpx__key--${key.length}">${key.map((k) => `<div><dt>${E(k)}</dt><dd>${byL.get(k)}</dd></div>`).join("")}</dl>` : "")
    + `<dl class="rtt-mpx__rows">${rest.map(([l, v]) => `<div><dt>${E(l)}</dt><dd>${/^seasonal events$/i.test(l) ? tags(v) : v}</dd></div>`).join("")}</dl>`
    + (checked ? `<p class="rtt-mpx__stamp"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7.5 12.4l3 3 6-6.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${checked}</span></p>` : "")
    + `</section>`;
  if (!C) return null;
  // the ticket
  const addr = items.address, phone = items.phone, email = items.email, web = items.website;
  const atxt = txt(addr), comma = atxt.indexOf(", ");
  const a1 = comma > 0 ? atxt.slice(0, comma) : atxt, a2 = comma > 0 ? atxt.slice(comma + 2) : "";
  const ico = {
    dir: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.5s6.8-5.9 6.8-11.6a6.8 6.8 0 1 0-13.6 0c0 5.7 6.8 11.6 6.8 11.6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="9.9" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    call: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.5 16.6v2.8a2 2 0 0 1-2.2 2 19.5 19.5 0 0 1-8.5-3 19.2 19.2 0 0 1-5.9-5.9 19.5 19.5 0 0 1-3-8.5A2 2 0 0 1 3.9 1.8h2.8a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.4 2.1L7.8 9.4a15.6 15.6 0 0 0 5.9 5.9l1.2-1.2a2 2 0 0 1 2.1-.4c.8.3 1.7.6 2.6.7a2 2 0 0 1 1.9 2.2z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    web: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19M12 2.5a14.5 14.5 0 0 0 0 19" fill="none" stroke="currentColor" stroke-width="1.9"/></svg>',
  };
  const ext = (h) => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : "";
  const sr = (h) => /^https?:/.test(h) ? '<span class="rtt-sr"> (opens in a new tab)</span>' : "";
  const act = (h, i, lab, main) => h ? `<a class="rtt-mpx__act${main ? " rtt-mpx__act--main" : ""}" href="${E(h)}"${ext(h)}>${ico[i]}<span>${lab}</span>${sr(h)}</a>` : "";
  const emailH = href(email);
  const acts = [act(href(addr), "dir", "Directions", true), act(href(phone), "call", "Call"), act(emailH, "mail", "Email"), act(href(web), "web", "Website")].filter(Boolean);
  const line = (k, a) => a ? `<li><span class="rtt-mpx__l">${k}</span>${a}</li>` : "";
  const ticket = `<section class="rtt-mpx__tk" id="contact" aria-labelledby="rtt-mpx-c"><div class="rtt-mpx__top"><h2 class="rtt-mpx__ch" id="rtt-mpx-c">Visit ${E(name)}</h2>`
    + (atxt ? `<p class="rtt-mpx__addr"><span>${E(a1)}</span>${a2 ? `<span>${E(a2)}</span>` : ""}</p>` : "")
    + `<div class="rtt-mpx__acts rtt-mpx__acts--${acts.length}">${acts.join("")}</div></div>`
    + `<div class="rtt-mpx__tear" aria-hidden="true"></div><div class="rtt-mpx__stub"><ul class="rtt-mpx__ct" role="list">${line("Phone", phone)}${line("Email", email)}${line("Website", web)}</ul>`
    + (socs.length ? `<div class="rtt-mpx__fl"><p class="rtt-mpx__l rtt-mpx__fll">${E(follow || "Follow")}</p><div class="rtt-mpx__socs">${socs.map((m) => `<a class="rtt-mpx__soc"${m[2]}>${m[3].replace(/<span>[\s\S]*?<\/span>/, "")}</a>`).join("")}</div></div>` : "")
    + `</div></section>`;
  const out = html.slice(0, blk[0]) + `<div class="rtt-mpx"><div class="rtt-mpx__g">${glance}${ticket}</div></div>` + html.slice(blk[1]);
  return out.replace("</head>", () => TR_MPX_CSS + "</head>");
}
var TR_MPX_CSS = `<style id="rtt-mpx-css">
.rtt-mpx{--ink:#2b2622;--paper:#fffaf1;--rule:#e7dccb;--mute:#6f6259;--brass:#9a6a1c;--night:#1f2a33;container-type:inline-size;margin:8px 0 28px;color:var(--ink)}
.rtt-mpx__g{display:grid;grid-template-columns:1fr;gap:18px}
@container (min-width:860px){.rtt-mpx__g{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:start}}
.rtt-post.rtt-post .rtt-mpx :is(dl,dd,dt,p,ul,li,h2){margin:0!important;padding:0!important;text-transform:none!important;letter-spacing:normal}
.rtt-post.rtt-post .rtt-mpx ul{list-style:none!important}.rtt-post.rtt-post .rtt-mpx li::before,.rtt-post.rtt-post .rtt-mpx li::marker{content:none!important;display:none!important}
.rtt-post.rtt-post .rtt-mpx h2{font-family:"Fraunces",Georgia,serif!important;font-weight:600!important;color:inherit!important}
/* the timetable */
.rtt-mpx__tt{container-type:inline-size;background:var(--paper);border:1px solid var(--rule);border-radius:6px;padding:22px 24px 18px}
.rtt-post.rtt-post .rtt-mpx h2.rtt-mpx__h{font-size:27px!important;line-height:1.15!important;letter-spacing:-.01em!important;padding-bottom:14px!important;border-bottom:2px solid var(--ink)}
.rtt-mpx__h span{font-style:italic;font-weight:400;color:var(--mute)}
.rtt-mpx__key{display:grid;grid-template-columns:1fr;border-bottom:1px solid var(--rule)}
.rtt-mpx__key>div{padding:12px 0;border-top:1px solid var(--rule)}.rtt-mpx__key>div:first-child{border-top:0}
@container (min-width:520px){.rtt-mpx__key{grid-template-columns:repeat(3,minmax(0,1fr))}.rtt-mpx__key--2{grid-template-columns:repeat(2,minmax(0,1fr))}.rtt-mpx__key--1{grid-template-columns:1fr}.rtt-mpx__key>div{padding:14px 16px 14px 0;border-top:0}.rtt-mpx__key>div+div{padding-left:16px;border-left:1px solid var(--rule)}}
.rtt-post.rtt-post .rtt-mpx__key dt{font:700 13.5px/1.3 "Nunito",sans-serif!important;color:var(--brass)!important;margin-bottom:5px!important}
.rtt-post.rtt-post .rtt-mpx__key dd{font:600 15.5px/1.45 "Nunito",sans-serif!important;color:var(--ink)!important}
.rtt-mpx__rows>div{display:grid;grid-template-columns:1fr;gap:3px;padding:12px 0;border-bottom:1px dashed var(--rule)}
@container (min-width:460px){.rtt-mpx__rows>div{grid-template-columns:9em minmax(0,1fr);gap:16px}}
.rtt-mpx__rows>div:last-child{border-bottom:0}
.rtt-post.rtt-post .rtt-mpx__rows dt{font:700 14px/1.5 "Nunito",sans-serif!important;color:var(--mute)!important}
.rtt-post.rtt-post .rtt-mpx__rows dd{font:400 16px/1.55 "Nunito",sans-serif!important;color:var(--ink)!important}
.rtt-post.rtt-post .rtt-mpx__tags{display:flex;flex-wrap:wrap;gap:6px}
.rtt-post.rtt-post .rtt-mpx__tags li{font:600 13.5px/1.25 "Nunito",sans-serif!important;padding:6px 10px!important;border-radius:4px;background:#f1e5d0;color:var(--ink)!important}
.rtt-post.rtt-post p.rtt-mpx__stamp{display:flex;align-items:flex-start;gap:8px;margin-top:4px!important;padding-top:12px!important;border-top:2px solid var(--ink);font:600 13px/1.45 "Nunito",sans-serif!important;color:var(--mute)!important}
.rtt-post.rtt-post p.rtt-mpx__stamp span{font:inherit!important;color:inherit!important}
.rtt-mpx__stamp svg{width:18px;height:18px;flex:none;color:#3f7a5e;margin-top:1px}
/* the ticket */
.rtt-mpx__tk{position:relative;background:var(--night);color:#f7efe2;border-radius:14px;overflow:hidden;box-shadow:0 18px 40px -20px rgba(31,42,51,.6)}
.rtt-mpx__top{padding:22px 22px 20px}
.rtt-post.rtt-post .rtt-mpx h2.rtt-mpx__ch{font:700 15px/1.3 "Nunito",sans-serif!important;color:#d9b36a!important}
.rtt-post.rtt-post p.rtt-mpx__addr{margin:8px 0 18px!important;font:600 28px/1.12 "Fraunces",Georgia,serif!important;letter-spacing:-.015em;color:#fff!important}
.rtt-post.rtt-post p.rtt-mpx__addr span{display:block;font:inherit!important;color:#fff!important}
.rtt-post.rtt-post p.rtt-mpx__addr span+span{color:#cfc4b4!important;font-weight:400!important;font-size:.72em!important;margin-top:5px}
.rtt-mpx__acts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.rtt-mpx__acts--4 .rtt-mpx__act--main,.rtt-mpx__acts--2 .rtt-mpx__act--main{grid-column:1/-1}
.rtt-mpx__acts--2{grid-template-columns:1fr}
.rtt-post.rtt-post a.rtt-mpx__act{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:66px;padding:10px 6px;border-radius:10px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);color:#f7efe2!important;font:700 14px/1.2 "Nunito",sans-serif!important;text-decoration:none!important;text-align:center}
.rtt-post.rtt-post a.rtt-mpx__act--main{flex-direction:row;min-height:52px;background:#e8735f;border-color:#e8735f;color:#1f1712!important;font-size:16px!important}
.rtt-post.rtt-post a.rtt-mpx__act:hover{background:rgba(255,255,255,.14)}.rtt-post.rtt-post a.rtt-mpx__act--main:hover{background:#f0846f}
.rtt-mpx__act svg{width:21px;height:21px;flex:none}
.rtt-mpx__act .rtt-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.rtt-mpx__tear{position:relative;height:0;border-top:2px dashed rgba(255,255,255,.22);margin:0 20px}
.rtt-mpx__tear::before,.rtt-mpx__tear::after{content:"";position:absolute;top:-12px;width:22px;height:22px;border-radius:50%;background:#fff}
.rtt-mpx__tear::before{left:-31px}.rtt-mpx__tear::after{right:-31px}
.rtt-mpx__stub{padding:18px 22px 22px}
.rtt-post.rtt-post .rtt-mpx__ct li{display:grid;grid-template-columns:5.2em minmax(0,1fr);gap:10px;padding:5px 0!important;font:400 15.5px/1.45 "Nunito",sans-serif!important;color:#f7efe2!important}
.rtt-post.rtt-post .rtt-mpx .rtt-mpx__l{font:700 13.5px/1.6 "Nunito",sans-serif!important;color:#a99d8f!important}
.rtt-post.rtt-post .rtt-mpx__ct a{color:#fff!important;text-decoration:underline!important;text-decoration-color:rgba(232,115,95,.75)!important;text-underline-offset:3px;word-break:break-word}
.rtt-post.rtt-post .rtt-mpx__ct a .rtt-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.rtt-mpx__fl{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;padding-top:14px;border-top:1px solid rgba(255,255,255,.12)}
.rtt-mpx__socs{display:flex;gap:8px;flex:none}
.rtt-post.rtt-post a.rtt-mpx__soc{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.08);color:#f7efe2!important;text-decoration:none!important}
.rtt-post.rtt-post a.rtt-mpx__soc:hover{background:#e8735f;color:#1f1712!important}
.rtt-mpx__soc svg{width:19px;height:19px}
.rtt-post.rtt-post .rtt-mpx a:focus-visible{outline:3px solid #f2c14e!important;outline-offset:2px}
@media (max-width:520px){.rtt-mpx__tt{padding:18px 16px 14px}.rtt-mpx__top,.rtt-mpx__stub{padding-left:18px;padding-right:18px}.rtt-post.rtt-post p.rtt-mpx__addr{font-size:25px!important}.rtt-post.rtt-post .rtt-mpx h2.rtt-mpx__h{font-size:23px!important}}
</style>`;
// Dec 8 2026 (Matt: "make a header with images ... get from their website and make sure to credit them. use
// breadcrumbs to link the page through the train museum hierarchy"). The museum's own photos, fetched once from its
// website, stored in R2 (TR_PHOTOS, museum/<key>-<size>) and served at /rtt/img/museum/. The railroad agreed to the use;
// every photo is credited on the page and in the structured data. Only real museum photos, no stock pictures.
var TR_MPHOTO_PATH = "/rtt/img/museum/";
var MUSEUM_HERO = {
  // Dec 9 2026 (batch 8, museum agent C; Matt: a Christmas photo first): Santa waving from the steps of Buckingham
  // Branch locomotive 16 beside the Santa Express coaches in falling snow, the railroad's own Santa Express photo on
  // virginiascenicrailway.com (2560 x 1707). The FareHarbor Santa Express images are title cards with lettering, so
  // they are not used. The 21:9 band at 50% 58% keeps Santa whole, the engine's side and the coaches (checked Dec 9).
  // The page had no photo header before. Santa with a family in pajamas, the lit Santa train, and two of the
  // railway's summer photos (its Alleghany Special and Piedmont Explorer listings on FareHarbor) follow.
  "/museums/buckingham-branch-railroad-dillwyn-virginia": {
    variant: "band",
    credit: { name: "Virginia Scenic Railway", url: "https://www.virginiascenicrailway.com/" },
    photos: [
      { key: "bbr-santa-16-snow", w: 2560, h: 1707, src: "https://www.virginiascenicrailway.com/wp-content/uploads/2024/10/SantaTrainWinterized-scaled.jpg",
        alt: "Santa in his red suit waving from the steps of locomotive 16 beside the silver Santa Express coaches as snow falls", cap: "Santa boards the Santa Express" },
    ],
    more: [
      { key: "bbr-santa-family", w: 1000, h: 750, src: "https://www.virginiascenicrailway.com/wp-content/uploads/2023/10/santa1.jpg",
        alt: "Santa seated in a decorated railcar beside a fireplace and a Christmas tree with a mother and four children in matching pajamas", cap: "A visit from Santa on board" },
      { key: "bbr-santa-lights", w: 1024, h: 686, src: "https://www.virginiascenicrailway.com/wp-content/uploads/2024/10/BBRSantaTrain22-64.jpg",
        alt: "The Santa Express at night, its locomotive outlined in red candy cane lights and its coaches trimmed in green", cap: "The Santa Express lit for the season" },
      { key: "bbr-alleghany-15", w: 1440, h: 960, src: "https://cdn.filestackcontent.com/kJjIIHgLQqy4hoYxkE58",
        alt: "Red and yellow striped locomotive 15 leading a train on a curve with green wooded hills behind it", cap: "Locomotive 15 on a Virginia Scenic Railway train" },
      { key: "bbr-piedmont-18", w: 1280, h: 884, src: "https://cdn.filestackcontent.com/yGky8XlxR6aDdOyXJRNx",
        alt: "Locomotive 18 pulling silver passenger coaches past tall green trees under a blue summer sky", cap: "Locomotive 18 with the silver coaches" },
    ],
  },
  // Dec 9 2026 (museum agent C): Santa with his lantern beside steam engine No. 16 and the green coaches, from the
  // Christmas in Coal Country FareHarbor listing; the 21:9 crop at 50% 58% keeps Santa whole and the engine's face.
  // Santa waving the train on at dusk and the M-1 motorcar, 100 years old this December, follow
  "/museums/east-broad-top-railroad-rockhill-furnace-pennsylvania": {
    variant: "band",
    credit: { name: "East Broad Top Railroad", url: "https://eastbroadtop.com/" },
    photos: [
      { key: "ebt-santa-16", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/CgetrNJqR2moKTCD7qp1",
        alt: "Santa holding a lantern and waving beside East Broad Top steam locomotive 16 and its green coaches, smoke rising from the stack", cap: "Santa meets the Christmas in Coal Country train" },
    ],
    more: [
      { key: "ebt-santa-dusk", w: 2560, h: 1347, src: "https://cdn.filestackcontent.com/cdM6tFkQXaiszpPZj4Ds", alt: "Santa in his red suit waving beside dark green East Broad Top coaches on a curve of narrow gauge track at dusk", cap: "Santa waves the train on at dusk" },
      { key: "ebt-m1-snow", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/3S5QpXOS5upAsF2D2re6", alt: "The dark green M-1 motorcar with its headlight on, on snowy narrow gauge track beside a farmhouse", cap: "The M-1 motorcar in the snow" },
      { key: "ebt-m1-night", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/BLtjYjlSzGPpGgHNUpcQ", alt: "The M-1 motorcar lit at night beside a stone building, a crewman standing at its front step", cap: "The M-1 at night" },
    ],
  },
  // Dec 9 2026 (batch 8, museum agent F): the museum's own Santa's Trolley photo (FareHarbor item 414978 and the post):
  // Santa waving beside a red and cream trolley signed "Santa's Trolley", dressed with a wreath and garland, snow on the
  // ground (1540 x 1015). The 21:9 band at 50% 58% keeps the whole car body, the sign and Santa (checked Dec 9). Johnstown
  // 311, the museum's first car (1960), and the open Rio car follow. The page had no photo header before.
  "/museums/rockhill-trolley-museum-rockhill-furnace-pennsylvania": {
    variant: "band",
    credit: { name: "Rockhill Trolley Museum", url: "https://rockhilltrolley.org/" },
    photos: [
      { key: "rtm-santas-trolley", w: 1540, h: 1015, src: "https://cdn.filestackcontent.com/4sAvTuSVCzfVHpqqkNwr",
        alt: "Santa waving beside a red and cream antique trolley signed Santa's Trolley, with a wreath on its front and garland along its side, snow on the ground", cap: "Santa beside Santa's Trolley at Rockhill" },
    ],
    more: [
      { key: "rtm-johnstown-311", w: 1888, h: 1256, src: "https://rockhilltrolley.org/wp-content/uploads/2018/06/311_1888x1256.jpg",
        alt: "An orange and cream Johnstown streetcar on the museum track with wooded hills behind", cap: "Johnstown No. 311, the museum's first car" },
      { key: "rtm-rio-1875", w: 960, h: 720, src: "https://rockhilltrolley.org/wp-content/uploads/2018/05/1875_Meadow.jpg",
        alt: "Riders on the benches of a yellow open trolley car beside a flower bed on a sunny day", cap: "Rio No. 1875, the open car" },
    ],
  },
  "/museums/age-of-steam-roundhouse-museum-sugarcreek-ohio": {
    variant: "band",
    credit: { name: "Age of Steam Roundhouse Museum", url: "https://ageofsteamroundhouse.org/" },
    // Dec 9 2026 (batch 6, museum agent F; Matt: a Christmas photo first): Santa on his bench between two lit trees in
    // front of locomotive No. 13 inside the roundhouse, the museum's own Santa Comes to the Roundhouse photo (FareHarbor
    // item 607250, also in the post). The 21:9 band at 50% 58% keeps Santa, the child and both trees in frame (checked
    // Dec 9). The wider view of families waiting for Santa, No. 12 with its wreath and the snowy Wheeling & Lake Erie
    // caboose follow. The page had no photo header before.
    photos: [
      { key: "aos-santa-13", w: 2048, h: 1365, src: "https://cdn.filestackcontent.com/JNuTXyGSsyOEgk2kyvqV",
        alt: "Santa on a wooden bench between two lit Christmas trees with a child on his lap, in front of steam locomotive No. 13 inside the roundhouse", cap: "Santa in the stalls at Santa Comes to the Roundhouse" },
    ],
    more: [
      { key: "aos-santa-line", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/N82xq3c6Tny2kAoCzdZd",
        alt: "Families lined up inside the roundhouse while a child sits with Santa between two Christmas trees beside Buffalo Creek and Gauley locomotive No. 13", cap: "Waiting for Santa beside No. 13" },
      { key: "aos-12-wreath", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/mZN8nilOTaOdccKvcaZZ",
        alt: "The headlight and number plates of steam locomotive No. 12 with a Christmas wreath and bells on its smokebox door", cap: "No. 12 dressed for the holidays" },
      { key: "aos-caboose-snow", w: 1920, h: 1080, src: "https://cdn.filestackcontent.com/OrCFA8H4Tr6C0ManQGLA",
        alt: "A red Wheeling and Lake Erie caboose, No. 0222, on snowy track beside the red roundhouse", cap: "A Wheeling & Lake Erie caboose in the snow" },
    ],
  },
  // Dec 9 2026 (batch 7, museum agent C): the museum's only Christmas photo (Santa in the aisle of the Tinseliner, its
  // FareHarbor listing and the ride page) is 1000px wide, under the 1200 the header needs, so it leads the gallery
  // instead. The header is the New Haven's Roger Williams Budd cars, led by 141, beside Lenox Station on a bare-tree
  // winter day, from the museum's own site (2700 x 1340); the 21:9 band at 50% 58% keeps the whole train and the depot.
  "/museums/berkshire-scenic-railway-museum-lenox-massachusetts": {
    variant: "band",
    credit: { name: "Berkshire Scenic Railway Museum", url: "https://www.berkshiretrains.org/" },
    photos: [
      { key: "bsr-roger-williams-lenox", w: 2700, h: 1340, src: "https://static.wixstatic.com/media/190f49_36e614f7638b471b93ee971a7f2b8efe~mv2.jpg",
        alt: "A silver Budd train led by New Haven car 141, with the orange and black NH logo on its nose, beside the red-roofed Lenox Station under a clear winter sky", cap: "The Roger Williams Budd cars at Lenox Station" },
    ],
    more: [
      { key: "bsr-tinseliner-santa", w: 1000, h: 535, src: "https://cdn.filestackcontent.com/4WCsQKzbQXG4DByP9wmV",
        alt: "Santa in a red suit and white beard greeting riders at their seats in a passenger car strung with Christmas lights and garland", cap: "Santa works his way down the Tinseliner" },
      { key: "bsr-6126-summer", w: 1000, h: 458, src: "https://static.wixstatic.com/media/190f49_dc7d7a4e51114b9181fa45478821a6a1~mv2.jpg",
        alt: "Silver Budd rail diesel car 6126 with an orange stripe on a single track between green trees in the Hoosac Valley", cap: "Budd car 6126 on the Hoosac Valley line" },
      { key: "bsr-fl9-lenox", w: 4032, h: 3024, src: "https://static.wixstatic.com/media/c9f394_3149dd33fa6c4dbba550efc666859de6~mv2.jpg",
        alt: "The red, white and black New Haven FL9 locomotive 2024 at the Lenox Station platform under its sign", cap: "FL9 2024 at Lenox Station" },
    ],
  },
  "/museums/hoosier-valley-railroad-museum-north-judson-indiana": {
    variant: "band",
    credit: { name: "Hoosier Valley Railroad Museum", url: "https://www.hoosiervalley.org/" },
    // Dec 9 2026 (batch 7, museum agent E; Matt: a Christmas photo first): the museum's first class private car (the
    // N&W 300 on its Santa Train booking page) dressed for Christmas with garland, small lit trees and red and green
    // light, from the Santa Train's FareHarbor listing (item 457853). Filestack crops off the "First-Class Private Car"
    // caption printed across the bottom of the photo; the 21:9 band at 50% 58% keeps the trees, garland and lamps in
    // frame (checked Dec 9). FareHarbor's only Santa photo is a stock picture, so it is not used. The same car with its
    // table set and the old first photos follow.
    photos: [
      { key: "hoosier-valley-xmas-car", w: 2048, h: 1230, src: "https://cdn.filestackcontent.com/crop=dim:[0,0,2048,1230]/KX8Z1471TyG7SAU9yCFx",
        alt: "A wood-paneled railroad business car with striped armchairs, table lamps, small lit Christmas trees and garland under red and green light", cap: "The first class private car dressed for the Santa Train" },
    ],
    more: [
      { key: "hoosier-valley-xmas-table", w: 2048, h: 1230, src: "https://cdn.filestackcontent.com/crop=dim:[0,0,2048,1230]/vzpFfLBSpW4PvtNbZIu4",
        alt: "A long table with a red cloth beside a lit Christmas tree inside a wood-paneled railroad car, garland along the walls", cap: "A table set for Christmas in the private car" },
      { key: "hoosier-valley-kankakee-bridge", w: 1600, h: 900, src: "https://www.hoosiervalley.org/application/files/8616/8834/8600/DM_and_IR_814_Crossing_Kankakee_River.jpg",
        alt: "Duluth, Missabe and Iron Range diesel No. 814 pulling a passenger car across the Kankakee River bridge at English Lake, trees reflected in the water", cap: "Crossing the Kankakee River at English Lake" },
      { key: "hoosier-valley-erie-310", w: 1600, h: 900, src: "https://www.hoosiervalley.org/application/files/1616/8834/7383/Erie_Lackawanna_310_Crossing_Mulberry.jpg",
        alt: "Erie Lackawanna locomotive 310, yellow and maroon, crossing Mulberry Street in North Judson at a railroad crossing sign", cap: "Erie Lackawanna 310 on Mulberry Street" },
      { key: "hoosier-valley-grasselli", w: 1600, h: 900, src: "https://www.hoosiervalley.org/application/files/1316/8903/0803/Grasselli_Tower_with_BL2.jpg",
        alt: "The green Grasselli interlocking tower beside a blue and white BL2 diesel locomotive and a signal mast", cap: "Grasselli Tower" },
      { key: "hoosier-valley-depot", w: 1200, h: 630, src: "https://www.hoosiervalley.org/application/files/9916/8607/6401/North_Judson_Depot_05.jpg",
        alt: "The gray North Judson depot, built in 1999, with a railroad signal and the museum tracks in front", cap: "The North Judson depot" },
    ],
  },
  "/museums/leadville-colorado-and-southern-railroad": {
    variant: "band",
    credit: { name: "Leadville Railroad", url: "https://leadvillerailroad.com/" },
    // Dec 9 2026 (batch 8, museum agent A; Matt: a Christmas photo first): locomotive 1918 with a lit wreath and its
    // cars outlined in teal lights on a snowy mountainside at dusk, the Holiday Express's first photo on FareHarbor (item
    // 632884). Filestack crops off the "Holiday Express" lettering across the sky (2000 by 820 from y 380); the 21:9 band
    // at 50% 58% keeps the locomotive, the wreath and the valley in frame (checked Dec 9). The night photo, the open-air
    // car and the winter and summer views from FareHarbor follow.
    photos: [
      { key: "leadville-holiday-1918-dusk", w: 2000, h: 820, src: "https://cdn.filestackcontent.com/crop=dim:[0,380,2000,820]/k3v3WxPMQtGw0xL2NvBU",
        alt: "Locomotive 1918 with a lit wreath pulling cars trimmed in teal lights along a snowy mountainside at dusk, a valley and peaks behind", cap: "The Holiday Express on the High Line at dusk" },
    ],
    more: [
      { key: "leadville-holiday-night", w: 1800, h: 1200, src: "https://cdn.filestackcontent.com/9i5B4Nb4Q8S2zWROIhoM",
        alt: "The Leadville Railroad diesel and its coaches outlined in blue and white holiday lights at night in the snow", cap: "The Holiday Express after dark" },
      { key: "leadville-open-air-car", w: 1800, h: 1200, src: "https://cdn.filestackcontent.com/IhDuZ32hT0iu5jV53TbO",
        alt: "Looking back along the open-air car railing, hung with garland and lights, at the train curving through snowy pines", cap: "The open-air car on a winter run" },
      { key: "leadville-winter-curve", w: 1000, h: 526, src: "https://cdn.filestackcontent.com/tZW62CmJSWSAjBtr8B6o",
        alt: "A maroon Leadville Railroad diesel leads its cars around a snowy curve through evergreens with peaks behind", cap: "Winter on the High Line" },
      { key: "leadville-summer", w: 1000, h: 526, src: "https://cdn.filestackcontent.com/0C3i2vyHQoOSreU07dnU",
        alt: "The Leadville train high on a rocky mountainside above a green valley in summer", cap: "Summer above the valley" },
    ],
  },
  // Dec 8 2026: one wide photo instead of a mosaic, so the two museum pages do not look alike; the other photos are
  // used inside the post (served from the same R2 route, listed in "more")
  // Dec 9 2026: the Arcade depot on a snowy Wonderland Express evening (the railroad's FareHarbor listing), then steam
  "/museums/arcade-and-attica-railroad-new-york": {
    variant: "band",
    credit: { name: "Arcade & Attica Railroad", url: "https://www.aarailroad.com/" },
    photos: [
      { key: "aa-depot", w: 1274, h: 956, src: "https://cdn.filestackcontent.com/O4D4K5QySgKhEZ65QRIc",
        alt: "The orange Arcade and Attica depot in falling snow at night, with a lit Christmas tree, a red sleigh and string lights along the roof", cap: "The Arcade depot on a Wonderland Express evening" },
    ],
    more: [
      { key: "aa-steam", w: 2048, h: 1077, src: "https://cdn.filestackcontent.com/2iJ75fQdQyqanljOAAyu", alt: "Steam engine No. 18 pulling orange coaches along a leaf-covered track through autumn woods", cap: "No. 18 in the fall foliage" },
      { key: "aa-cars", w: 1255, h: 956, src: "https://cdn.filestackcontent.com/tdaocsSfRy2418Szobrn", alt: "Snow falling at night on the Arcade yard, with Christmas lights on the station and a lit coach on the track", cap: "The yard on a December night" },
    ],
  },
  // Dec 9 2026 (museum agent 2): the Calera & Shelby locomotive in Christmas lights at dusk, from the North Pole Express
  // FareHarbor listing; the 21:9 crop at 50% 58% keeps the whole engine and the lit coaches. Santa aboard, the 1910
  // Frisco coach and the fall woods follow
  "/museums/heart-of-dixie-railroad-museum-calera-alabama": {
    variant: "band",
    credit: { name: "Heart of Dixie Railroad Museum", url: "https://www.hodrrm.org/" },
    photos: [
      { key: "hod-npe-night", w: 1900, h: 1080, src: "https://cdn.filestackcontent.com/gY2zZZK9RrO4ImGIlhP8",
        alt: "The black Calera and Shelby locomotive strung with Christmas lights and a wreath, pulling lit coaches past snow at dusk", cap: "The North Pole Express leaving Calera at dusk" },
    ],
    more: [
      { key: "hod-npe-santa", w: 2559, h: 1347, src: "https://cdn.filestackcontent.com/NrQZANEST3WAXFxozR2U", alt: "Santa and Mrs. Claus greeting a boy in striped Christmas pajamas inside a decorated coach while an elf claps", cap: "Santa and Mrs. Claus aboard the North Pole Express" },
      { key: "hod-frisco-1062", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/a3c62OkETJyZxbvYgzTo", alt: "The yellow number 1062 on the black end door of a vintage coach, with riders seated down the aisle behind it", cap: "Frisco coach No. 1062, built in 1910" },
      { key: "hod-foliage", w: 2001, h: 1137, src: "https://cdn.filestackcontent.com/FkLrivmDT2OrUpPuB4ng", alt: "A black Calera and Shelby diesel locomotive with yellow stripes pulling red coaches over a low trestle through autumn woods", cap: "The Calera & Shelby in the fall woods" },
    ],
  },
  "/museums/south-carolina-railroad-museum-winnsboro": {
    variant: "band",
    credit: { name: "South Carolina Railroad Museum", url: "https://www.scrm.org/" },
    // Dec 9 2026 (Matt: the first photo is a Christmas train photo): Santa stepping down from one of the museum's
    // double-deck coaches with his sleigh bells, the photo on its North Pole Express FareHarbor item (665567). The
    // original is 2048x1077, and the band's 21:9 crop at 50% 58% cut Santa's face at the eyes, so the source is cropped to
    // the top 2048x878 (21:9 already): hat, face and bells stay in frame on desktop and phone
    photos: [
      { key: "scrm-npe-santa", w: 2048, h: 878, src: "https://cdn.filestackcontent.com/crop=dim:[0,0,2048,878]/jwhAv0uQ7CRbqKKjMwHs",
        alt: "Santa in a red suit and blue-banded hat holding a strap of sleigh bells as he steps down from the door of a silver, blue and orange double-deck coach", cap: "Santa steps off the North Pole Express at Winnsboro" },
    ],
    more: [
      { key: "scrm-santa-claus", w: 1500, h: 1457, src: "https://www.rallytakesthetrain.com/s/z6smm8tprl51v98yaes4xqxe5mtdwx", alt: "Santa and Mrs. Claus holding two little boys at the South Carolina Railroad Museum", cap: "Santa and Mrs. Claus at the museum in December" },
      { key: "scrm-diner", w: 1500, h: 1125, src: "https://www.rallytakesthetrain.com/s/qc3r8iosgdgwexop9t28xvq49r7nu2", alt: "The museum's 1924 dining car with red tablecloths and rows of tables for four", cap: "The 1924 Lake Rion dining car" },
      { key: "scrm-open-air", w: 960, h: 463, src: "https://www.rallytakesthetrain.com/s/hvpvjvmb0zk545t5yhuho7nwaskl42", alt: "Riders in a roofed open-air car with a red caboose coupled behind it", cap: "The open-air car on the Rockton, Rion and Western" },
    ],
  },
  "/museums/ma-and-pa-railroad-heritage-village-muddy-creek-forks-pennsylvania": {
    variant: "band",
    credit: { name: "Maryland and Pennsylvania Railroad Preservation Society", url: "https://maandparailroad.com/" },
    // Dec 9 2026 (Matt: the first photo is a Christmas photo): the A.M. Grove store dressed for the Christmas City
    // Express, with the tree and the pickle ornament sign, from the society's photos already in the post. The Christmas
    // City Express FareHarbor item (670044) has only a painted title card, not a photo, and no photo of the motorcar at
    // Christmas could be found, so the store comes first; the 21:9 crop at 50% 58% keeps the tree, the ornament and the
    // girl in frame. The motorcar on the creek and in the fall woods (FareHarbor 690381 and 670040) follow
    photos: [
      { key: "mapa-xmas-store", w: 1600, h: 1200, src: "https://www.rallytakesthetrain.com/s/nohmeq57ixkzkr59wt9rgwu4gl7mlm",
        alt: "A girl smiling beside a decorated Christmas tree inside the old A.M. Grove general store at Muddy Creek Forks, with a pickle ornament sign on the counter", cap: "Christmas in the A.M. Grove store at Muddy Creek Forks" },
    ],
    more: [
      { key: "mapa-motorcar", w: 1600, h: 1286, src: "https://cdn.filestackcontent.com/resize=width:1600/ufkwsSKNTVmFLtuIjJBA", alt: "Riders on an open yellow motorcar train rolling along Muddy Creek, trees on both banks", cap: "The motorcar train along Muddy Creek" },
      { key: "mapa-foliage", w: 1600, h: 900, src: "https://cdn.filestackcontent.com/resize=width:1600/gqnbPMyyTc2jXOkDk3eR", alt: "A yellow motorcar train beside the creek under orange and gold autumn trees", cap: "A fall foliage run on the old Ma & Pa main line" },
    ],
  },
  "/museums/river-fox-train-west-sacramento-california": {
    variant: "band",
    credit: { name: "River Fox Train", url: "https://www.riverfoxtrain.com/" },
    // Dec 9 2026 (Matt: the first photo is a Christmas train photo): Santa in a garland-trimmed booth aboard the
    // Christmas train with three boys in matching Christmas shirts, from the train's FareHarbor item (134604); the 21:9
    // crop at 50% 58% keeps Santa and all three faces. The lit train at night and an elf in the aisle follow
    photos: [
      { key: "rfx-santa-booth", w: 1600, h: 1066, src: "https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:1600/5ulGFryLQNCXl633AZIo",
        alt: "Santa sitting in a garland-trimmed booth aboard the River Fox Christmas train beside three young boys in matching red Christmas shirts", cap: "Santa aboard the River Fox Christmas train" },
    ],
    more: [
      { key: "rfx-night", w: 1600, h: 1067, src: "https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:1600/oqHRsgqoTvmDQwuhILMz", alt: "A family in matching red pajamas standing on the gravel beside the River Fox train, its cars edged in Christmas lights at night", cap: "Pajama night at the station" },
      { key: "rfx-elf", w: 1600, h: 1066, src: "https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:1600/Dqs9bI8WSJibWg0qN1xL", alt: "An elf in a green coat holding up a cookie in the aisle of a decorated coach full of families", cap: "An elf working the aisle" },
    ],
  },
  "/museums/saratoga-corinth-and-hudson-railway-new-york": {
    variant: "band",
    credit: { name: "Saratoga Corinth & Hudson Railway", url: "https://corinthtrain.com/" },
    // Dec 9 2026 (Matt: the first photo on these pages is a Christmas train photo): the lit observation car in the snow
    // with Santa on the back platform, from the Candy Cane Express FareHarbor listing (item 406203); the 21:9 crop at
    // 50% 58% keeps the whole car. The snowy Alco and two Candy Cane photos from the same listing follow
    photos: [
      { key: "sch-ccx", w: 2048, h: 1365, src: "https://cdn.filestackcontent.com/resize=width:2048/rotate=deg:exif/YzHgNinBTdulfgri5YGW",
        alt: "The railway's dark green observation car trimmed with Christmas lights and candy cane garland, standing in falling snow with Santa on the rear platform", cap: "The Candy Cane Express in the snow at Corinth" },
    ],
    more: [
      { key: "sch-alco", w: 2048, h: 1536, src: "https://cdn.filestackcontent.com/resize=width:2048/rotate=deg:exif/3Mqh6cJuQWm5lvNiucoC", alt: "A green and yellow striped Alco switcher leading a passenger train through deep snow in the woods near Corinth", cap: "An Alco on the snowy line south of Corinth" },
      { key: "sch-santa", w: 2048, h: 1536, src: "https://cdn.filestackcontent.com/resize=width:2048/rotate=deg:exif/YBlSkZxDTuNyvJcBOx0u", alt: "Santa leaning over a First Class table to talk with two small boys holding cookies and cocoa on the Candy Cane Express", cap: "Santa at a First Class table" },
      { key: "sch-open", w: 2048, h: 1536, src: "https://cdn.filestackcontent.com/resize=width:2048/rotate=deg:exif/v7dMPz4bQQuGETXaaKcS", alt: "The conductor in his cap giving a thumbs up beside Santa on the snowy open air car", cap: "The conductor and Santa on the open air car" },
    ],
  },
  "/museums/arkansas-and-missouri-railroad-springdale": {
    variant: "band",
    credit: { name: "Arkansas & Missouri Railroad", url: "https://www.amrailroad.com/" },
    // Dec 9 2026 (Matt: the first photo on these pages is a Christmas train photo): Santa at the Holiday Express beside
    // Frisco caboose 1291, from the railroad's FareHarbor listing; the tunnel photo leads the gallery
    photos: [
      { key: "am-santa", w: 2048, h: 1536, src: "https://cdn.filestackcontent.com/VhNWS0qFTFaZRq3uwrp2",
        alt: "Santa waving beside a red Frisco caboose, number 1291, at the Arkansas & Missouri Holiday Express, with a candy cane post and a red carpet", cap: "Santa and a Frisco caboose at the Holiday Express" },
    ],
    more: [
      { key: "am-tunnel", w: 3000, h: 2008, src: "https://www.amrailroad.com/images/com_droppics/13/full/6a2740c0b5e86.jpg",
        alt: "A red Arkansas & Missouri diesel pulling the passenger train out of the stone portal of the Winslow tunnel, with bare winter trees on the hillside", cap: "Out of the Winslow tunnel, dug in 1881 and 1882" },
      { key: "am-trestle", w: 1600, h: 1148, src: "https://www.amrailroad.com/images/com_droppics/13/full/am-france70-copy.jpg", alt: "The A&M passenger train crossing a low steel trestle over a still river", cap: "A river trestle" },
      { key: "am-dome", w: 768, h: 512, src: "https://www.amrailroad.com/images/fleet/Silver-Feather-Premium-Dome-Railroad-Car.jpg", alt: "Passengers at tables under the glass roof of the Silver Feather dome car", cap: "The Silver Feather dome" },
      { key: "am-coach", w: 792, h: 615, src: "https://www.amrailroad.com/images/106_1_optimized_1000.png", alt: "Red velvet seats in vintage coach 106 Mountain View", cap: "Coach 106 Mountain View" },
    ],
  },
  // Dec 9 2026 (museum agent 1): Santa on board the Santa Train with a young rider, from the railroad's FareHarbor
  // listing (the 21:9 band at 50% 58% keeps Santa, the girl and the coach seats); Santa on the caboose is in the post
  "/museums/coopersville-and-marne-railway-michigan": {
    variant: "band",
    credit: { name: "Friends of the Coopersville & Marne Railway", url: "https://mitrain.net/" },
    photos: [
      { key: "cm-santa-aboard", w: 2560, h: 1153, src: "https://cdn.filestackcontent.com/NH5R6aHXRdeYRayE8MlV",
        alt: "Santa in a vintage coach seat on the Coopersville & Marne Santa Train holding a small girl in a pink coat while parents and children watch", cap: "Santa aboard the Santa Train" },
    ],
    more: [
      { key: "cm-flagging", w: 4000, h: 1848, src: "https://mitrain.net/wp-content/uploads/sites/5279/2026/03/Flagging-Eastmanville.jpg",
        alt: "A black switcher locomotive stopped at a downtown Coopersville street crossing while a crew member holds an orange flag", cap: "Flagging a downtown Coopersville crossing" },
      { key: "cm-coaches", w: 4000, h: 1800, src: "https://mitrain.net/wp-content/uploads/sites/5279/2024/06/20240603_155505.jpg",
        alt: "Green vintage passenger coaches beside the long Danforth Street boarding platform", cap: "The coaches at the Danforth Street platform" },
      { key: "cm-caboose", w: 2560, h: 1183, src: "https://mitrain.net/wp-content/uploads/sites/5279/2024/04/Caboose-leaving-scaled.jpg",
        alt: "The red caboose at the end of a Coopersville & Marne train heading away between summer trees", cap: "The red caboose on the way to Marne" },
    ],
  },
  // Dec 8 2026: the band header for the museum pages rebuilt in the A&M design that day. One wide photo from each
  // railroad's own website or FareHarbor listing (Matt approved both, credited on the page), chosen and checked by the
  // page agents (museum-queue photos/<slug>.json); "more" are further photos of theirs on the same R2 route.
  "/museums/abilene-and-smoky-valley-railroad-kansas": {
    variant: "band",
    credit: { name: "Abilene & Smoky Valley Railroad", url: "https://asvrr.org/" },
    photos: [
      { key: "asvrr-1", w: 1920, h: 1279, src: "https://asvrr.org/wp-content/uploads/2026/11/Living-History-and-Learning-1.jpg", alt: "Santa Fe steam locomotive 3415 smoking at a street crossing in Abilene with two vintage cars in the foreground", cap: "Santa Fe 3415 in Abilene" },
    ],
    more: [
      { key: "asvrr-2", w: 1200, h: 800, src: "https://asvrr.org/wp-content/uploads/2024/05/ASVRR_3415_Depot_1.jpg", alt: "Santa Fe 3415 under steam beside the 1887 Rock Island Depot in Abilene", cap: "Santa Fe 3415 under steam beside the 1887 Rock Island Depot in Abilene" },
      { key: "asvrr-3", w: 1200, h: 800, src: "https://asvrr.org/wp-content/uploads/2024/05/ASVRR_3415_Sunset_1.jpg", alt: "A steam train with a yellow caboose crossing Kansas farmland at sunset", cap: "A steam train with a yellow caboose crossing Kansas farmland at sunset" },
      { key: "asvrr-4", w: 1200, h: 800, src: "https://asvrr.org/wp-content/uploads/2024/05/ASVRR_Diesel_Field_1.jpg", alt: "The red diesel-hauled train crossing green fields past an irrigation pivot", cap: "The red diesel-hauled train crossing green fields past an irrigation pivot" },
    ],
  },
  // Dec 9 2026 (batch 8, museum agent G): the Christmas photo first (playbook 3), from the railroad's own FareHarbor
  // listing for its Santa Train (item 131297): Santa greeting a girl in pajamas at a table in a decorated Adirondack
  // Railroad car. The 21:9 crop at 50% 58% keeps Santa, the girl and her father. The diesel at the depot moves to more.
  "/museums/adirondack-railroad-utica-new-york": {
    variant: "band",
    credit: { name: "Adirondack Railroad", url: "https://adirondackrr.com/" },
    photos: [
      { key: "adk-xmas", w: 2048, h: 1077, src: "https://cdn.filestackcontent.com/kDUJwdP8RKOo8alTU7Xp", alt: "Santa in a red suit bends to greet a smiling girl in pajamas on her father's lap, at a table in a train car hung with Christmas garland", cap: "Santa visits each family aboard an Adirondack Railroad Christmas train" },
    ],
    more: [
      { key: "adk-1", w: 2560, h: 1453, src: "https://cdn.filestackcontent.com/p0OFZ7gcS22dZZ5u3GPe", alt: "A green and white Adirondack Railroad diesel locomotive beside a brick depot with a cupola", cap: "An Adirondack Railroad diesel at the depot" },
      { key: "adk-2", w: 1280, h: 853, src: "https://cdn.filestackcontent.com/JoSFyigoSgenvSup3KNt", alt: "An Adirondack Railroad passenger train coming down the track through fall color", cap: "An Adirondack Railroad passenger train coming down the track through fall color" },
      { key: "adk-3", w: 1399, h: 929, src: "https://adirondackrr.com/wp-content/uploads/sites/2372/2019/03/Screen-Shot-2019-01-24-at-3.00.02-PM.png?w=700&h=700&zoom=2", alt: "A line of green and black Adirondack Railroad locomotives and coaches beside tall pines", cap: "A line of green and black Adirondack Railroad locomotives and coaches beside tall pines" },
      { key: "adk-4", w: 1814, h: 954, src: "https://cdn.filestackcontent.com/ahcYdSLSTG5N1IFzullt", alt: "An Adirondack Railroad train with its headlights on, rounding a curve through the woods at dusk", cap: "An Adirondack Railroad train with its headlights on, rounding a curve through the woods at dusk" },
    ],
  },
  // Dec 9 2026: the Christmas photo first (playbook 3), from the Santa Express FareHarbor item (403022): Ringoes Station
  // dressed as the North Pole at night with diesel No. 438 at the platform; the 21:9 crop at 50% 58% keeps the sign,
  // the sleigh and the whole locomotive.
  "/museums/black-river-and-western-railroad-flemington-new-jersey": {
    variant: "band",
    credit: { name: "Black River & Western Railroad", url: "https://www.blackriverrailroad.com/" },
    photos: [
      { key: "brw-xmas-ringoes", w: 2048, h: 1077, src: "https://cdn.filestackcontent.com/rotate=deg:exif/aqzS6PIrRwGGkLG2NDla", alt: "Ringoes Station at night with a North Pole sign, a wreath and an antique sleigh, and a green and yellow Black River diesel at the platform", cap: "Ringoes dressed as the North Pole for the Santa Express" },
    ],
    more: [
      { key: "brw-santa-coach", w: 2048, h: 1535, src: "https://cdn.filestackcontent.com/rotate=deg:exif/04OcFv8HQpqEamExJxFV", alt: "Santa in his red suit sitting with a young boy in a vintage coach of the Santa Express", cap: "Santa visiting a coach on the Santa Express" },
      { key: "brw-flemington-snow", w: 1179, h: 786, src: "https://cdn.filestackcontent.com/rotate=deg:exif/seTrQSKtSae6guqKSHDp", alt: "The white Flemington station building with a wreath and a green Black River diesel beside it in light snow", cap: "Flemington Station in the snow" },
    ],
  },
  // Dec 9 2026: the Christmas photo first (playbook 3), from the Journey to the North Pole North Conway FareHarbor
  // item (667101): Boston & Maine F unit 4266 with a Christmas wreath in the snow beside the North Conway station; the
  // 21:9 crop at 50% 58% keeps the wreath, the number board and the depot's tower.
  "/museums/conway-scenic-railroad-north-conway-new-hampshire": {
    variant: "band",
    credit: { name: "Conway Scenic Railroad", url: "https://www.conwayscenic.com/" },
    photos: [
      { key: "csr-xmas-4266", w: 1642, h: 864, src: "https://cdn.filestackcontent.com/rotate=deg:exif/e9ZrbNMwSXqu4OCTFiHD", alt: "A maroon and gold Boston and Maine diesel, number 4266, with a Christmas wreath on its nose, standing in snow beside the North Conway station", cap: "A wreath on No. 4266 at North Conway" },
    ],
    more: [
      { key: "csr-santa", w: 1920, h: 1616, src: "https://cdn.filestackcontent.com/rotate=deg:exif/0t7O8H4VR9yIZVPWOuOa", alt: "Santa in his red suit and hat smiling in a decorated railroad car", cap: "Santa aboard Santa's Holiday Special" },
      { key: "csr-depot-snow", w: 1800, h: 1200, src: "https://cdn.filestackcontent.com/rotate=deg:exif/xbzlxLDVTwKX3vRSmuRP", alt: "A red diesel with a snowplow beside the yellow North Conway station at sunrise after a snowfall", cap: "The North Conway station on a winter morning" },
      { key: "csr-notch-252", w: 1800, h: 1140, src: "https://cdn.filestackcontent.com/rotate=deg:exif/SKObkOpHRQ2usNm1Mv7D", alt: "A yellow and green diesel, number 252, leading a train through snow with Mount Washington white behind it", cap: "The Mountaineer in winter, Mount Washington behind" },
    ],
  },
  // Dec 9 2026 (batch 6, museum agent D): Santa and Mrs. Claus waving beside the red dining car on a snowy Lincoln
  // platform, the photo on the Santa Express Premier FareHarbor item (672314). The original is 2560x1708 and the band's
  // 21:9 crop at 50% 58% cut both their hats and faces, so the source is cropped to 2560x1097 from y=150 (21:9 already):
  // both faces, Santa's wave and the car's "Dining" lettering stay in frame. The two of them in the snow, the
  // Lincoln train on a truss bridge and the new Crown Class car follow
  "/museums/granite-state-railway-lincoln-new-hampshire": {
    variant: "band",
    credit: { name: "Granite State Railway", url: "https://gsscenic.com/granite-state-railway/" },
    photos: [
      { key: "gsr-santa-dining", w: 2560, h: 1097, src: "https://cdn.filestackcontent.com/crop=dim:[0,150,2560,1097]/QTldA2e5TriDpcbzw4mR",
        alt: "Santa and Mrs. Claus in red suits laughing and waving beside a red Granite State Railway dining car, bare winter woods behind them", cap: "Santa and Mrs. Claus meet the Santa Express in Lincoln" },
    ],
    more: [
      { key: "gsr-santa-snow", w: 2560, h: 1952, src: "https://cdn.filestackcontent.com/SOl83vZUSlWpgd5vRBjN", alt: "Santa and Mrs. Claus walking and waving on a snowy road in front of a tall evergreen and a split-rail fence, a red mailbox and candy canes beside them", cap: "Santa and Mrs. Claus in the Lincoln snow" },
      { key: "gsr-pemi-bridge", w: 2560, h: 1636, src: "https://cdn.filestackcontent.com/zj4SIOZ4S2mk2yyBtuxR", alt: "Red Granite State Scenic Railway coaches crossing a steel truss bridge above a rocky riverbed, a green mountain behind", cap: "A Lincoln train on a river bridge in summer" },
      { key: "gsr-crown-car", w: 2560, h: 1920, src: "https://cdn.filestackcontent.com/AYsf5kAqQHejvpUKKvXB", alt: "The Crown Class car set for the Santa Express, with wooden tables for four, dark chairs and evergreen garland above the windows", cap: "The Crown Class car, redone for 2026" },
    ],
  },
  "/museums/danbury-railway-museum-connecticut": {
    variant: "band",
    credit: { name: "Danbury Railway Museum", url: "https://www.danburyrail.org/" },
    // Dec 9 2026 (batch 7, museum agent A; Matt: a Christmas photo first): the First Gift Express in the lit railyard at
    // night, a wreathed diesel strung with lights beside Rail Diesel Car No. 32, the museum's own photo on the FareHarbor
    // item (664694). The 21:9 band at 50% 58% keeps both trains and the wreath in frame (checked Dec 9). The museum's
    // No. 1455 with its wreath beside a lit New Haven car, Santa and Mrs. Claus handing out a first gift, the station
    // waiting room in December and Union Station itself follow. The page had no photo header before.
    photos: [
      { key: "drm-xmas-yard", w: 2560, h: 1703, src: "https://cdn.filestackcontent.com/reiQbHHUQsKj6t29bpmE",
        alt: "A blue diesel locomotive strung with colored Christmas lights and a lit wreath, lit coaches behind it, beside silver Rail Diesel Car No. 32 with its headlights on in the railyard at night", cap: "The First Gift Express in the lit railyard" },
    ],
    more: [
      { key: "drm-1455-wreath", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/ez5qXLmNQmy8dq3b8sgs",
        alt: "The smokebox of steam locomotive 1455 with a lit wreath and lantern beside a silver New Haven passenger car with warm lit windows at dusk", cap: "No. 1455 dressed for December" },
      { key: "drm-santa-gift", w: 2048, h: 2048, src: "https://cdn.filestackcontent.com/TyMUkXKTHeBlq0LZ13p4",
        alt: "Santa and Mrs. Claus with a laughing child in a red sweater on Santa's knee, a wrapped present in Mrs. Claus's hands and stockings hung behind them", cap: "Santa and Mrs. Claus hand out the first gift" },
      { key: "drm-waiting-room", w: 2493, h: 1312, src: "https://cdn.filestackcontent.com/rXGHvhwjRCKIicOjt4ZB",
        alt: "Families in winter coats in the Union Station waiting room, decorated with a Christmas tree, poinsettias and a glass case of model trains", cap: "The 1903 waiting room on a Santa train day" },
      { key: "drm-union-station", w: 1904, h: 1265, src: "https://images.squarespace-cdn.com/content/v1/5c6ae28990f904697b81cb83/1584291991089-Q262XU0OHCWJ2475TW1Z/31958978_1657567337659966_5832801175514120192_o.jpg?format=2500w",
        alt: "A long low brick depot with a dark hipped roof behind a curving drive, with a flowering cherry tree in the foreground", cap: "Union Station, opened in 1903" },
    ],
  },
  // Dec 9 2026 (batch 7, museum agent D): the Holiday Lights Train's canopy cars lit up at dusk on the Boardwalk, the
  // photo on the Standard Class FareHarbor item (188951), 2560x1707; the 21:9 crop at 50% 58% keeps the lit cars, their
  // stars and the palms. Locomotive 2641 wreathed at Neptune's Kingdom (New Year's coach item 348275), riders in a decked
  // coach (188950) and kids leaning out of an open car (348274) follow. The railroad had no header before.
  // Dec 9 2026 (batch 8, museum agent J; Matt: a Christmas photo first): No. 463 with a wreath and red bows on its
  // smokebox, steam rising beside the coaches on snowy ground, from the Antonito Santa's Holiday Express FareHarbor
  // listing (items 581334 and 756341, also in the post). The 21:9 band at 50% 58% keeps the wreath, the number plate and
  // the line of coaches (checked Dec 9; the photo is 2560 x 1588, so the band crops only top and bottom). The page had
  // no photo header before. No. 488 in the snow from the same listing, then the post's fall and high country photos.
  "/museums/cumbres-and-toltec-scenic-railroad-antonito-colorado": {
    variant: "band",
    credit: { name: "Cumbres & Toltec Scenic Railroad", url: "https://cumbrestoltec.com/unique-rail-experiences/antonito-holiday-express/" },
    photos: [
      { key: "ctsrr-463-wreath", w: 2560, h: 1588, src: "https://cdn.filestackcontent.com/THWKPvlSFeLpHIavknew",
        alt: "Narrow gauge steam locomotive 463 with a Christmas wreath and red bows on its smokebox, steam rising, beside a line of passenger cars on snowy ground under a blue sky", cap: "No. 463 dressed for Santa's Holiday Express" },
    ],
    more: [
      { key: "ctsrr-488-snow", w: 1641, h: 2560, src: "https://cdn.filestackcontent.com/iJJZkpz5Ttaej7WhlobB", alt: "Steam locomotive 488 trailing a huge cloud of smoke as it pulls red coaches across snowy flat ground under a deep blue sky", cap: "No. 488 on a snowy winter run" },
      { key: "ctsrr-fall", w: 2048, h: 1123, src: "https://cdn.filestackcontent.com/eJ46D2T5StKpn1YHmPOr", alt: "A long train of red passenger cars behind a steam locomotive trailing smoke across a sagebrush valley lined with golden autumn aspens, with mountains behind", cap: "Fall color on the Cumbres & Toltec" },
      { key: "ctsrr-high", w: 1700, h: 1275, src: "https://cdn.filestackcontent.com/zFTwkJvMT6CTZnNsgnql", alt: "A steam locomotive puffing dark smoke pulls a string of red and yellow cars through a broad green mountain valley under big white clouds", cap: "High country between Osier and the pass" },
    ],
  },
  "/museums/roaring-camp-railroads-felton-california": {
    variant: "band",
    credit: { name: "Roaring Camp Railroads", url: "https://roaringcamp.com/holiday-lights/" },
    photos: [
      { key: "rcr-lights-cars", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/KvhUkqQSkOsYCfxIUIul",
        alt: "Open canopy cars of the Holiday Lights Train outlined in red, blue and green lights with glowing stars, parked under palm trees at dusk", cap: "The Holiday Lights Train's canopy cars at the Santa Cruz Beach Boardwalk" },
    ],
    more: [
      { key: "rcr-lights-2641", w: 2048, h: 1365, src: "https://cdn.filestackcontent.com/Y2Exf8xS6CaK77yuswYV", alt: "Big Trees and Pacific locomotive 2641 with wreaths and lights at night beside the lit Neptune's Kingdom building", cap: "Locomotive 2641 dressed for the holidays at Neptune's Kingdom" },
      { key: "rcr-lights-coach", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/j1pcVIZdQ5mVp2LYjcET", alt: "Families inside a First Class coach hung with tinsel garland, a small boy waving out the window", cap: "Inside a First Class coach on the Holiday Lights Train" },
      { key: "rcr-lights-open", w: 2560, h: 2048, src: "https://cdn.filestackcontent.com/Kth1f2dSRZ2F9JtKHymX", alt: "Children and parents leaning on the rail of a light-wrapped open car on a Santa Cruz street at night", cap: "Riders lean out of an open car as the train rolls through Santa Cruz" },
    ],
  },
  "/museums/cape-may-seashore-lines-cape-may-county-new-jersey": {
    variant: "band",
    credit: { name: "Cape May Seashore Lines", url: "https://www.seashorelines.org/" },
    // Dec 9 2026 (batch 8): the Santa Express's own FareHarbor photo leads (Santa beside Budd car M-407), cropped by
    // Filestack to 21:9 from 180px down so his hat and the car's windows stay in the band; the night coach moves to the
    // gallery
    photos: [
      { key: "cmsl-santa", w: 2560, h: 1097, src: "https://cdn.filestackcontent.com/crop=dim:[0,180,2560,1097]/fpmLt1nZSjGpEMKK3rmv", alt: "Santa waving beside the Seashore Lines' silver Budd car M-407 on a sunny day", cap: "Santa beside Budd car M-407" },
    ],
    more: [
      { key: "cmsl-1", w: 2048, h: 1370, src: "https://cdn.filestackcontent.com/CCKaY6JSQjeZ6RNVG1e0", alt: "A silver Cape May Seashore Lines coach with warm lit windows at night", cap: "A coach lit up at night" },
      { key: "cmsl-3", w: 1344, h: 1080, src: "https://cdn.filestackcontent.com/SUDKqyQkKDn6SIhDiuQC", alt: "Santa sitting with a family inside a coach decorated with garland and lights", cap: "Santa sitting with a family inside a coach decorated with garland and lights" },
      { key: "cmsl-4", w: 2560, h: 1920, src: "https://cdn.filestackcontent.com/eqej4NupRl61RRuoRqvP", alt: "Inside a Cape May Seashore Lines lounge car with red and teal armchairs", cap: "Inside a Cape May Seashore Lines lounge car with red and teal armchairs" },
    ],
  },
  "/museums/colebrookdale-railroad-boyertown-pennsylvania": {
    variant: "band",
    credit: { name: "Colebrookdale Railroad", url: "https://www.colebrookdalerailroad.com/" },
    // Dec 8 2026 (Matt: "the first image on these pages should be a christmas train photo"): the night boarding photo
    // at the decorated Boyertown station leads (the railroad's own Winter Wonderland page uses it as its main image); the
    // autumn photo moves to the gallery
    photos: [
      { key: "cbd-2", w: 2559, h: 1920, src: "https://cdn.filestackcontent.com/ehLX2Kd0TI2xX56qzCSJ", alt: "The Colebrookdale Railroad's train at night beside the lit Boyertown station and its Christmas tree, a conductor waiting on the platform", cap: "Christmas at the Boyertown station" },
    ],
    more: [
      { key: "cbd-1", w: 1799, h: 947, src: "https://cdn.filestackcontent.com/bAZgCmumRpDNxqr97yVP", alt: "A blue Colebrookdale Railroad diesel pulling vintage cars through autumn trees in the Secret Valley", cap: "Through the Secret Valley" },
      { key: "cbd-3", w: 2048, h: 1542, src: "https://cdn.filestackcontent.com/qy91T5F9R5iuMzOpAeUP", alt: "A restored Colebrookdale dining car with chandeliers and set tables", cap: "A restored Colebrookdale dining car with chandeliers and set tables" },
      { key: "cbd-4", w: 2560, h: 1928, src: "https://cdn.filestackcontent.com/JNbSWSMbTEOwiLWsL3pl", alt: "Santa reading to children in pajamas inside the decorated Boyertown station", cap: "Santa reading to children in pajamas inside the decorated Boyertown station" },
    ],
  },
  "/museums/delaware-and-ulster-railroad-arkville-new-york": {
    variant: "band",
    credit: { name: "Delaware & Ulster Railroad", url: "https://durr.org/" },
    photos: [
      { key: "durr-1", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/29BrgpfSN2m0bEpbdJ3s", alt: "A blue, gray and yellow Delaware and Ulster diesel locomotive, number 5017, on the tracks in the Catskills", cap: "Diesel 5017 in the Catskills" },
    ],
    more: [
      { key: "durr-2", w: 2288, h: 1712, src: "https://cdn.filestackcontent.com/AknIU0vTeSTzP3rj9oMd", alt: "A short passenger train beyond a wide pond in fall color, with a small stone waterfall in front", cap: "A short passenger train beyond a wide pond in fall color, with a small stone waterfall in front" },
      { key: "durr-3", w: 2560, h: 1920, src: "https://cdn.filestackcontent.com/8ln3O6drQ8uTxpOfaOpN", alt: "Riders in a green open-air car behind a vintage coach, with summer trees behind them", cap: "Riders in a green open-air car behind a vintage coach, with summer trees behind them" },
      { key: "durr-4", w: 2560, h: 1920, src: "https://cdn.filestackcontent.com/X7o0yd0eTASaKHRAyvHg", alt: "A small black steam locomotive with vintage coaches in the Arkville yard on a fall day", cap: "A small black steam locomotive with vintage coaches in the Arkville yard on a fall day" },
    ],
  },
  "/museums/grand-canyon-railway-williams-arizona": {
    variant: "band",
    credit: { name: "Grand Canyon Railway", url: "https://www.thetrain.com/" },
    // Dec 9 2026 (batch 8, Matt: a Christmas train photo first): families in pajamas and coats beside the lit Polar
    // Express coaches on the Williams depot platform (from the railway's own photos; the train stays in the 21:9 crop).
    // The steam photo moves to `more`, and the railway's 2026 aerial of its North Pole joins the gallery.
    photos: [
      { key: "gcr-2", w: 1920, h: 1080, src: "https://www.thetrain.com/content/uploads/2026/03/2024-gcr-polar-express_56.jpg", alt: "Families in pajamas and coats lined up beside the lit Polar Express cars on the Williams depot platform at night", cap: "Boarding the Polar Express at the Williams depot" },
    ],
    more: [
      { key: "gcr-1", w: 1920, h: 1080, src: "https://www.thetrain.com/content/uploads/2025/02/gcr-train-mp57-steam-aerial.jpg", alt: "A Grand Canyon Railway steam train curving through ponderosa pine forest north of Williams under a blue sky", cap: "A Grand Canyon Railway steam train curving through ponderosa pine forest north of Williams" },
      { key: "gcr-5", w: 3439, h: 1933, src: "https://www.thetrain.com/content/uploads/2026/07/24-gcr-polar-express-north-pole-aerial1.jpg", alt: "The lit North Pole village at night, with Santa, his sleigh and a team of reindeer in front of the Toy Factory", cap: "The North Pole at the end of the Polar Express ride, Santa and his reindeer in front of the Toy Factory" },
      { key: "gcr-3", w: 1920, h: 1080, src: "https://www.thetrain.com/content/uploads/2025/09/gcr-polar-express-08.jpg", alt: "A chef in a white hat hands hot chocolate to children in pajamas inside a vintage Polar Express coach", cap: "A chef in a white hat hands hot chocolate to children in pajamas inside a vintage Polar Express coach" },
      { key: "gcr-4", w: 1920, h: 1080, src: "https://www.thetrain.com/content/uploads/2026/03/gcr-train-mp57-sb-diesel.jpg", alt: "The silver and gold Grand Canyon Railway diesel train crossing a small bridge in a forested canyon", cap: "The silver and gold Grand Canyon Railway diesel train crossing a small bridge in a forested canyon" },
    ],
  },
  // Dec 9 2026 (batch 8, museum agent I; Matt: a Christmas photo first): Santa waving beside a painting of a steam
  // locomotive, the image of the museum's Santa Express Premium Seating FareHarbor item (697533), cropped by Filestack to
  // 21:9 from row 150 so his hat stays in the band; the North Pole Express ticket photo is already in the post's
  // Christmas section (its 21:9 band cuts off the conductor's head)
  "/museums/kentucky-railway-museum-new-haven": {
    variant: "band",
    credit: { name: "Kentucky Railway Museum", url: "https://kyrail.org/" },
    photos: [
      { key: "kyrail-santa", w: 2560, h: 1097, src: "https://cdn.filestackcontent.com/crop=dim:[0,150,2560,1097]/KlidOTV2S6GFoyZjWeS5", alt: "Santa in his red suit and white gloves waves at the Kentucky Railway Museum, a painting of a steam locomotive on the wall behind him", cap: "Santa at the Kentucky Railway Museum" },
    ],
    more: [
      { key: "kyrail-1", w: 2560, h: 1778, src: "https://cdn.filestackcontent.com/7OKC4MRxQD6DbuFkuXZA", alt: "A yellow and blue Santa Fe diesel leads the Kentucky Railway Museum's passenger coaches past a fence line on the old L&N Lebanon Branch", cap: "On the old L&N Lebanon Branch" },
      { key: "kyrail-2", w: 1798, h: 946, src: "https://cdn.filestackcontent.com/TKPOS4ZlSvike1ZZYCy7", alt: "Black L&N diesel No. 41 rolling through farm fields near New Haven, Kentucky", cap: "Black L&N diesel No. 41 rolling through farm fields near New Haven, Kentucky" },
      { key: "kyrail-3", w: 1727, h: 908, src: "https://cdn.filestackcontent.com/7tRXpBXRGC1FBKD447z9", alt: "A conductor punches a little girl's ticket aboard the North Pole Express while her mother holds her", cap: "A conductor punches a little girl's ticket aboard the North Pole Express while her mother holds her" },
      { key: "kyrail-4", w: 2560, h: 1920, src: "https://cdn.filestackcontent.com/sFsyx0PYTSTKWnf92riw", alt: "Visitors on a guided tour beside the French 40-et-8 Merci boxcar at the Kentucky Railway Museum", cap: "Visitors on a guided tour beside the French 40-et-8 Merci boxcar at the Kentucky Railway Museum" },
    ],
  },
  "/museums/lebanon-mason-monroe-railroad-ohio": {
    variant: "band",
    credit: { name: "LM&M Railroad", url: "https://lebanonrr.com/" },
    // Dec 9 2026 (Matt: a Christmas train photo first): families boarding the North Pole Express at Lebanon Station at
    // night, the old crossing tower and its tree strung with lights (from the railroad's own North Pole Express page)
    photos: [
      { key: "lmm-npe-station", w: 2048, h: 1252, src: "https://lebanonrr.com/wp-content/uploads/sites/6132/2022/12/download-1.jpg", alt: "Families boarding the red Lackawanna coaches at Lebanon Station on a North Pole Express night, the old crossing tower and the tree beside it strung with lights", cap: "Boarding the North Pole Express at Lebanon Station" },
    ],
    more: [
      { key: "lmm-dusk-station", w: 1126, h: 750, src: "https://cdn.filestackcontent.com/tfWJRgbDTbux45p9tnHu", alt: "Coach 103 and the Lebanon Station depot at dusk in December, a wreath on the crossing tower and snow on the ground", cap: "Lebanon Station at dusk in December" },
      { key: "lmm-901-fall", w: 2048, h: 1222, src: "https://cdn.filestackcontent.com/oEPrIHJSyauRcajrAOQw", alt: "Nickel Plate diesel 901 leading the LM&M train past a curving country road on a sunny fall day", cap: "GP30 901 on the line to Hageman Junction" },
      { key: "lmm-deluxe", w: 2048, h: 1536, src: "https://cdn.filestackcontent.com/CEE52v30TKShyCfN0KGz", alt: "Riders in tall cushioned seats inside a vintage long distance coach, green fields in the windows", cap: "Inside a Deluxe coach" },
    ],
  },
  // Dec 9 2026 (museum agent 1): Santa waving from one of R. J. Corman's 50th anniversary locomotives at the Bardstown
  // depot, from the railroad's Santa Streamliner FareHarbor listing (the 21:9 band at 50% 58% keeps Santa head to
  // boots and the R. J. Corman name); Santa with a cookie at a dining table is already in the post's Christmas section
  "/museums/my-old-kentucky-dinner-train-bardstown": {
    variant: "band",
    credit: { name: "My Old Kentucky Dinner Train", url: "https://www.kydinnertrain.com/" },
    photos: [
      { key: "kydt-santa-engine", w: 2560, h: 1920, src: "https://cdn.filestackcontent.com/eF73zJxjQe26UPFyTKkg",
        alt: "Santa waving from the walkway of a red and silver R. J. Corman 50th anniversary diesel locomotive at the Bardstown depot", cap: "Santa on an R. J. Corman locomotive in Bardstown" },
    ],
    more: [
      { key: "kydt-santa-aisle", w: 2560, h: 1920, src: "https://cdn.filestackcontent.com/00WqlGkUSfGXw9YayACo",
        alt: "Santa with his arms spread wide in the aisle of a 1940s dining car, tables set with black cloths and red napkins", cap: "Santa in a dining car aisle" },
      { key: "kydt-cocoa", w: 2560, h: 1920, src: "https://cdn.filestackcontent.com/Jw0fXdJBRwCjRpu5qGkb",
        alt: "Santa sipping hot chocolate beside a laughing boy in a blue robe at a dining car table", cap: "Hot chocolate with Santa on the Santa Streamliner" },
      { key: "kydt-diner", w: 1434, h: 956, src: "https://cdn.filestackcontent.com/cN0MbgAQQzidMpadfmLs",
        alt: "Aisle of a vintage 1940s dining car with dark wood paneling, brass lamps, red curtains and tables of four set with linens and glassware", cap: "A dining car set for supper" },
    ],
  },
  "/museums/minnesota-transportation-museum-st-paul": {
    variant: "band",
    credit: { name: "Minnesota Transportation Museum", url: "https://trainride.org/" },
    // Dec 9 2026: the Christmas photo first (playbook 3). The FareHarbor photo of the Santa's Train Shop item (661363) is
    // portrait, so the band uses Filestack's own crop of it at 21:9 (1536 by 658 from y 480), which keeps No. 328's
    // number plates and headlight between the two lit trees; the plain 50% 58% crop of the portrait cut the headlight off.
    photos: [
      { key: "mtm-xmas-328", w: 1536, h: 658, src: "https://cdn.filestackcontent.com/crop=dim:[0,480,1536,658]/LTYhh1h1Q3u0zJKUIP2r", alt: "Northern Pacific steam locomotive 328 with its headlight lit, between two Christmas trees inside the Jackson Street Roundhouse", cap: "No. 328 dressed for Santa's Train Shop" },
    ],
    more: [
      { key: "mtm-1", w: 4032, h: 2268, src: "https://trainride.org/wp-content/uploads/sites/7832/2025/05/JSR-Exterior-with-Wagon-IMG_6368.jpeg", alt: "The brick Jackson Street Roundhouse in St. Paul with its Minnesota Transportation Museum sign and an old baggage wagon out front", cap: "The 1907 Jackson Street Roundhouse on Pennsylvania Avenue" },
      { key: "mtm-2", w: 4032, h: 2268, src: "https://trainride.org/wp-content/uploads/sites/7832/2025/05/325-in-Dresser-IMG_4600.jpeg", alt: "Orange and green Great Northern diesel 325 beside the small depot at Dresser, Wisconsin, on the Osceola and St. Croix Valley Railway", cap: "Orange and green Great Northern diesel 325 beside the small depot at Dresser, Wisconsin, on the Osceola and St. Croix Valley Railway" },
      { key: "mtm-3", w: 4032, h: 2268, src: "https://trainride.org/wp-content/uploads/sites/7832/2025/05/Nick-On-Board-IMG_7056.jpeg", alt: "A volunteer in a safety vest rides the steps of a green Burlington Northern diesel against fall trees", cap: "A volunteer in a safety vest rides the steps of a green Burlington Northern diesel against fall trees" },
      { key: "mtm-4", w: 4032, h: 2268, src: "https://trainride.org/wp-content/uploads/sites/7832/2025/05/Gary-and-Wayne-IMG_4248.jpeg", alt: "Two museum volunteers in orange shirts stand beside a dark green Northern Pacific railway post office car", cap: "Two museum volunteers in orange shirts stand beside a dark green Northern Pacific railway post office car" },
    ],
  },
  "/museums/moffat-road-railroad-museum-granby-colorado": {
    variant: "band",
    credit: { name: "Moffat Road Railroad Museum", url: "https://moffatroadrailroadmuseum.org/" },
    photos: [
      { key: "moffat-1", w: 2560, h: 1707, src: "https://moffatroadrailroadmuseum.org/wp-content/uploads/2024/11/DSC_1268-scaled.jpg", alt: "A boy and his little sister point and cheer at the snowy O scale Christmas train layout as their dad looks on", cap: "The Christmas train layout" },
    ],
    more: [
      { key: "moffat-2", w: 2560, h: 1920, src: "https://moffatroadrailroadmuseum.org/wp-content/uploads/2026/08/IMG_0168-1-scaled.jpg", alt: "The red Visitor Center chapel with its white gingerbread trim, Christmas wreaths and the wooden water tank beside it", cap: "The red Visitor Center chapel with its white gingerbread trim, Christmas wreaths and the wooden water tank beside it" },
      { key: "moffat-3", w: 2560, h: 1920, src: "https://moffatroadrailroadmuseum.org/wp-content/uploads/2026/08/IMG_4357-scaled.jpg", alt: "The Family Train Ride locomotive with American flags on its pilot, pulling riders past the 1902 depot and its crossing gate", cap: "The Family Train Ride locomotive with American flags on its pilot, pulling riders past the 1902 depot and its crossing gate" },
      { key: "moffat-4", w: 2560, h: 1920, src: "https://moffatroadrailroadmuseum.org/wp-content/uploads/2026/08/IMG_4362-scaled.jpg", alt: "Grandparents and two small children riding in a green Denver Northwestern and Pacific coach of the Family Train Ride", cap: "Grandparents and two small children riding in a green Denver Northwestern and Pacific coach of the Family Train Ride" },
    ],
  },
  "/museums/new-york-transit-museum-brooklyn": {
    variant: "band",
    credit: { name: "New York Transit Museum", url: "https://www.nytransitmuseum.org/" },
    photos: [
      { key: "nytm-1", w: 1200, h: 799, src: "https://www.nytransitmuseum.org/wp-content/uploads/2025/11/BUs.webp", alt: "A restored wooden subway car on the platform inside the New York Transit Museum", cap: "A restored wooden subway car" },
    ],
    more: [
      { key: "nytm-2", w: 1299, h: 866, src: "https://www.nytransitmuseum.org/wp-content/uploads/2025/10/MovingTheMillions-1.webp", alt: "Vintage subway cars lined up along the museum platform in the old Court Street station", cap: "Vintage subway cars lined up along the museum platform in the old Court Street station" },
      { key: "nytm-3", w: 2200, h: 1650, src: "https://www.nytransitmuseum.org/wp-content/uploads/2026/11/Holiday-Nostalgia-Train-Photo-courtesy-of-New-York-Transit-Museum--rotated.jpg", alt: "Riders in vintage outfits beside a garland-trimmed Holiday Nostalgia Train car", cap: "Riders in vintage outfits beside a garland-trimmed Holiday Nostalgia Train car" },
      { key: "nytm-4", w: 4096, h: 2731, src: "https://www.nytransitmuseum.org/wp-content/uploads/2026/11/Holiday-Train-Show-Polar-Express-Set-Photo-by-Filip-Wolak-Courtesy-of-New-York-Transit-Museum-1.jpg", alt: "Two children laughing at the holiday train show layout", cap: "Two children laughing at the holiday train show layout" },
    ],
  },
  "/museums/nickel-plate-express-noblesville-indiana": {
    variant: "band",
    credit: { name: "Nickel Plate Express", url: "https://nickelplateexpress.com/" },
    photos: [
      { key: "npe-1", w: 2560, h: 1920, src: "https://nickelplateexpress.com/wp-content/uploads/sites/7908/2022/08/F-Unit-Xmas--scaled.jpg", alt: "The Nickel Plate Express diesel at night with its headlight on and Christmas lights along the nose, frosted trees on both sides of the track", cap: "Christmas lights on the nose" },
    ],
    more: [
      { key: "npe-2", w: 1920, h: 1280, src: "https://nickelplateexpress.com/wp-content/uploads/sites/7908/2022/08/50-tonner-green-.jpg", alt: "A small switcher leading tall silver Santa Fe Hi-Level passenger cars along a grassy track under green trees", cap: "A small switcher leading tall silver Santa Fe Hi-Level passenger cars along a grassy track under green trees" },
      { key: "npe-3", w: 2992, h: 2992, src: "https://nickelplateexpress.com/wp-content/uploads/sites/7908/2022/08/20241113_161937-rotated.jpg", alt: "Dining car booths with garland and ornaments hung along the windows for Christmas", cap: "Dining car booths with garland and ornaments hung along the windows for Christmas" },
    ],
  },
  "/museums/northern-central-railway-of-york-new-freedom-pennsylvania": {
    variant: "band",
    credit: { name: "Northern Central Railway of York", url: "https://northerncentralrailway.com/" },
    // Dec 9 2026 (Christmas photo first): Santa aboard a Santa Express coach with a conductor, the main photo of the
    // railroad's Santa Express item on FareHarbor (407206); its 21:9 crop at 50% 58% keeps both faces. The old first photo
    // and the snowy No. 17 at the New Freedom station (same item) move to the gallery.
    photos: [
      { key: "ncry-5", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/FfZcGzrQWSOI4UAooZzg", alt: "Santa in his red suit and a smiling conductor in his cap side by side in a Santa Express coach strung with Christmas lights", cap: "Santa aboard the Santa Express" },
    ],
    more: [
      { key: "ncry-6", w: 1200, h: 1200, src: "https://cdn.filestackcontent.com/GFt2PKSSPuwDMj8racXQ", alt: "Steam engine No. 17 with flags on its pilot beside the yellow New Freedom station after a snowfall", cap: "No. 17 at the New Freedom station in the snow" },
      { key: "ncry-1", w: 1480, h: 778, src: "https://cdn.filestackcontent.com/kmmCcOwoS5qnj4c6iPQB", alt: "The steam locomotive York and its wooden coaches at the yellow New Freedom station", cap: "The York at New Freedom" },
      { key: "ncry-2", w: 2020, h: 1063, src: "https://cdn.filestackcontent.com/aHLac5J9S2iWJX7gdH9B", alt: "Northern Central diesel 6076 pulling a train through fall woods on the Heritage Rail Trail", cap: "Northern Central diesel 6076 pulling a train through fall woods on the Heritage Rail Trail" },
      { key: "ncry-3", w: 2560, h: 1347, src: "https://cdn.filestackcontent.com/5qntYdQSgqbCYEILwo66", alt: "A crew member beside the red wheels of the replica steam locomotive York", cap: "A crew member beside the red wheels of the replica steam locomotive York" },
      { key: "ncry-4", w: 1600, h: 842, src: "https://cdn.filestackcontent.com/mS8LGNWQSa4waAS6e6fu", alt: "The ornate green N.C.R.Y. tender and locomotive cab in summer", cap: "The ornate green N.C.R.Y. tender and locomotive cab in summer" },
    ],
  },
  "/museums/oregon-coast-scenic-railroad-garibaldi": {
    variant: "band",
    credit: { name: "Oregon Coast Scenic Railroad", url: "https://oregoncoastscenic.org/" },
    photos: [
      { key: "ocsr-1", w: 1400, h: 787, src: "https://oregoncoastscenic.org/wp-content/uploads/sites/4696/2021/02/PXL_20241130_005538153.NIGHT2-2.jpg?w=700&h=700&zoom=2", alt: "The Oregon Coast Scenic steam locomotive and coaches wrapped in Christmas lights at dusk", cap: "Wrapped in lights at dusk" },
    ],
    more: [
      { key: "ocsr-2", w: 2560, h: 1682, src: "https://cdn.filestackcontent.com/C4w7XkwQSKKvChX2LAQd", alt: "An Oregon Coast Scenic steam train puffing along a rocky bay shore", cap: "An Oregon Coast Scenic steam train puffing along a rocky bay shore" },
      { key: "ocsr-3", w: 2560, h: 1706, src: "https://cdn.filestackcontent.com/mgX55MrHR4uTiIJkpUYy", alt: "A steam locomotive and blue coaches reflected in still water below the forested hills", cap: "A steam locomotive and blue coaches reflected in still water below the forested hills" },
      { key: "ocsr-4", w: 2048, h: 1152, src: "https://cdn.filestackcontent.com/238lPuDCRSyflb38gn3Q", alt: "An aerial view of the train running along the beach on the Oregon coast", cap: "An aerial view of the train running along the beach on the Oregon coast" },
    ],
  },
  // Dec 9 2026 (museum agent C): Polson No. 2 strung with Holiday Express lights and venting steam at night in front of
  // the lit enginehouse, from the Holiday Express FareHarbor listing; the 21:9 crop at 50% 58% keeps the engine's lit
  // face and the Heritage Center sign. Santa in the coaches follows
  "/museums/oregon-rail-heritage-center-portland": {
    variant: "band",
    credit: { name: "Oregon Rail Heritage Center", url: "https://orhf.org/" },
    photos: [
      { key: "orhc-polson-lights", w: 2560, h: 1673, src: "https://cdn.filestackcontent.com/H3FkN1YdRl6jjBrzxquG",
        alt: "Steam locomotive No. 2 wrapped in colored holiday lights, venting steam at night in front of the lit glass front of the Oregon Rail Heritage Center", cap: "Polson No. 2 ready for the Holiday Express" },
    ],
    more: [
      { key: "orhc-santa-coach", w: 2560, h: 1782, src: "https://cdn.filestackcontent.com/e4ctKhMCTt2MK8FrhQqK", alt: "Santa in a red suit and glasses sitting in a vintage coach seat beside a smiling father holding a baby and a toddler in a gray cap", cap: "Santa visits every car" },
      { key: "orhc-santa-window", w: 2560, h: 1458, src: "https://cdn.filestackcontent.com/NHT1FF8yRuaHOJ0rBICa", alt: "Santa and a smiling blond boy side by side at a coach window", cap: "A ride along the Willamette with Santa" },
    ],
  },
  // Dec 9 2026 (batch 6, museum agent B): engine 242 with a Christmas wreath on its smokebox in the snow, the main
  // image of the museum's Santa's Candy Cane Express page (hesston.org/ccx; the museum's own title is set over the
  // middle of the photo). The 21:9 crop at 50% 58% keeps the wreath, the cab and the red pilot. The two narrow gauge
  // engines doubleheading, the depot on an event day and the thresher follow, from the museum's FareHarbor listings.
  "/museums/hesston-steam-museum-la-porte-indiana": {
    variant: "band",
    credit: { name: "Hesston Steam Museum", url: "https://hesston.org/" },
    photos: [
      { key: "hesston-ccx-wreath", w: 4024, h: 4320, src: "https://siteassets.pagecloud.com/hesston-steam-museum/CCX_Steam_headline.jpg",
        alt: "A small black and blue steam engine with a Christmas wreath on its smokebox, a red pilot and flags, on a snowy track in bare winter woods, under the words Santa's Candy Cane Express", cap: "Santa's Candy Cane Express in the snow" },
    ],
    more: [
      { key: "hesston-doublehead", w: 2048, h: 1240, src: "https://cdn.filestackcontent.com/z1rxnB1nSDOWTzByGC1t", alt: "Two dark green narrow gauge steam locomotives working together on a curve through green woods, gray smoke trailing over the trees", cap: "Two narrow gauge engines doubleheading through the woods" },
      { key: "hesston-depot", w: 2048, h: 1365, src: "https://cdn.filestackcontent.com/yCNJdtktSSELpKXFYbU8", alt: "A green narrow gauge steam locomotive with a plume of white smoke stopped beside a tan wooden depot while families wait on the grass", cap: "Boarding at the Hesston depot" },
      { key: "hesston-thresher", w: 2048, h: 1536, src: "https://cdn.filestackcontent.com/N5GSZBvRWG4YF6QLpEdg", alt: "A green vintage farm tractor with large red spoked wheels hitched to a wooden threshing machine on a gravel path under autumn trees", cap: "Farm power on the show grounds" },
    ],
  },
  "/museums/rochester-and-genesee-valley-railroad-museum-rush-new-york": {
    variant: "band",
    credit: { name: "Rochester & Genesee Valley Railroad Museum", url: "https://rochestertrainrides.com/" },
    photos: [
      { key: "rgv-1", w: 1761, h: 861, src: "https://rochestertrainrides.com/wp-content/uploads/2021/02/rgv-brp280-switch6.jpg", alt: "A red caboose beside the green Switch No. 6 shanty at the museum in Rush", cap: "Switch No. 6 in Rush" },
    ],
    more: [
      { key: "rgv-2", w: 2048, h: 1152, src: "https://www.rgvrrm.org/wp-content/uploads/2017/06/RGV_SummerMeetingIndustryDepot.jpg", alt: "Visitors gathered on the lawn in front of the 1909 Industry depot", cap: "Visitors gathered on the lawn in front of the 1909 Industry depot" },
      { key: "rgv-3", w: 2279, h: 1391, src: "https://www.rgvrrm.org/wp-content/uploads/2017/01/nrhs_baltohiontrip_nrhsconv_1949.jpg", alt: "A black and white group photo of railroad people beside a passenger train under a station canopy", cap: "A black and white group photo of railroad people beside a passenger train under a station canopy" },
    ],
  },
  // Dec 9 2026 (museum agent C): engine 93 dressed for Christmas at the Lamy Depot, from the Pablo's Holiday Express
  // FareHarbor listing; the 21:9 crop at 50% 58% keeps the wreath, the number boards and the depot wall. The lit depot
  // on a December night (skyrailway.com), Pablito with Mrs. Claus and Santa, and the train in the high desert follow
  "/museums/sky-railway-santa-fe-new-mexico": {
    variant: "band",
    credit: { name: "Sky Railway", url: "https://www.skyrailway.com/" },
    photos: [
      { key: "sky-93-wreath", w: 1600, h: 1236, src: "https://cdn.filestackcontent.com/82XWVwtRcyWdzFtFPKQJ",
        alt: "Sky Railway diesel No. 93, painted in blue and white swirls, with a Christmas wreath and red bows on its nose beside the adobe Lamy Depot", cap: "Engine 93 dressed for Pablo\u2019s Holiday Express at Lamy" },
    ],
    more: [
      { key: "sky-lamy-night", w: 2000, h: 1126, src: "https://www.skyrailway.com/wp-content/uploads/sites/6737/2023/11/20231126_1735571.jpg", alt: "The Lamy Depot at night strung with colored lights, lit Christmas trees and giant presents on the platform, a passenger car at the left", cap: "The Lamy Depot on a December night" },
      { key: "sky-pablito", w: 1081, h: 1016, src: "https://cdn.filestackcontent.com/5XO87G64Sn2klpuUCNjP", alt: "A purple dragon in a Santa hat waves from the back platform of a silver passenger car beside Mrs. Claus and Santa, snow on the ground", cap: "Pablito, Mrs. Claus and Santa at Lamy" },
      { key: "sky-desert", w: 1600, h: 899, src: "https://cdn.filestackcontent.com/ryJCGJNMRuWhigHb1Kx4", alt: "A diesel locomotive painted in blue and white swirls leads silver and blue cars across green desert scrub with mountains on the horizon", cap: "Crossing the high desert between Santa Fe and Lamy" },
    ],
  },
  "/museums/stewartstown-railroad-pennsylvania": {
    variant: "band",
    credit: { name: "Stewartstown Railroad", url: "https://stewartstownrailroadco.com/" },
    photos: [
      { key: "srr-1", w: 2560, h: 1476, src: "https://stewartstownrailroadco.com/wp-content/uploads/2025/07/10-and-open-air-car-scaled-e1753813665866.jpg", alt: "A green Stewartstown Railroad diesel and passenger car at a railroad crossing on a clear day", cap: "At a Stewartstown crossing" },
    ],
    more: [
      { key: "srr-2", w: 1440, h: 778, src: "https://stewartstownrailroadco.com/wp-content/uploads/2025/07/Fall-10-1-e1753459462625.jpg", alt: "A Stewartstown Railroad locomotive crossing a wooden trestle among bright yellow fall trees", cap: "A Stewartstown Railroad locomotive crossing a wooden trestle among bright yellow fall trees" },
    ],
  },
  "/museums/stourbridge-line-honesdale-pennsylvania": {
    variant: "band",
    credit: { name: "Stourbridge Line", url: "https://thestourbridgeline.net/" },
    photos: [
      { key: "stourbridge-1", w: 2048, h: 1365, src: "https://cdn.filestackcontent.com/lFmAEMU6RCeMxBl3mcP2", alt: "A Stourbridge Line diesel wearing a Christmas wreath on snowy track beside a passenger car", cap: "A wreath on the nose in the snow" },
    ],
    more: [
      { key: "stourbridge-2", w: 1981, h: 1522, src: "https://cdn.filestackcontent.com/ZvopoB9RXmrxsyu0XzMW", alt: "Families around a fire pit at the Christmas venue at dusk, with string lights, trees for sale and a white tent", cap: "Families around a fire pit at the Christmas venue at dusk, with string lights, trees for sale and a white tent" },
      { key: "stourbridge-3", w: 2560, h: 1347, src: "https://cdn.filestackcontent.com/DMbKGMbUTM2EZv9QhrRT", alt: "Cut Christmas trees under string lights at the trackside tree lot", cap: "Cut Christmas trees under string lights at the trackside tree lot" },
      { key: "stourbridge-4", w: 1387, h: 780, src: "https://cdn.filestackcontent.com/rkAqnN12SVKvVW6WrWBK", alt: "Black and gold FP7A No. 9880 in Pennsylvania lettering speeding past summer trees", cap: "Black and gold FP7A No. 9880 in Pennsylvania lettering speeding past summer trees" },
    ],
  },
  "/museums/tennessee-valley-railroad-museum-chattanooga": {
    variant: "band",
    credit: { name: "Tennessee Valley Railroad Museum", url: "https://www.tvrail.com/" },
    // Dec 9 2026 (Matt: a Christmas train photo first): Santa waving under the lit North Pole arch at the North Pole
    // Limited's stop, the decorated platform behind him (FareHarbor item 257268, the North Pole Limited's own photos).
    // The 21:9 band at 50% 58% keeps Santa and the arch in frame on desktop and phone (checked Dec 9).
    photos: [
      { key: "tvrm-npl-arch", w: 2560, h: 1920, src: "https://cdn.filestackcontent.com/hvCGgKk7SmGCeHzlJ7Rf", alt: "Santa waving under a glowing red and blue North Pole arch at night, the North Pole Limited's lit platform behind him", cap: "Santa at the North Pole stop of the North Pole Limited" },
    ],
    more: [
      { key: "tvrm-npl-platform", w: 1052, h: 553, src: "https://cdn.filestackcontent.com/7eKDkLpbSQh1c9DqWKsT", alt: "The North Pole Limited's headlight beside the North Pole platform at night, its roof strung with white lights and two snowmen on the platform", cap: "The North Pole Limited arriving at the North Pole" },
      { key: "tvrm-lights-ec", w: 2560, h: 1440, src: "https://cdn.filestackcontent.com/PHC6Tq6KQGnmmRcxP6Tg", alt: "A vintage coach wrapped in colored lights at the East Chattanooga platform, the station sign and a garlanded post beside it", cap: "East Chattanooga station on a holiday lights night" },
      { key: "tvrm-mrl-steam", w: 1280, h: 800, src: "https://www.tvrail.com/wp-content/uploads/sites/4651/2021/02/missionary-ridge-local-train-photo-bridge-4.jpg", alt: "A black steam locomotive trailing smoke crosses a wooden bridge between green trees, pulling maroon passenger coaches", cap: "Steam on a Missionary Ridge bridge" },
    ],
  },
  "/museums/sugar-express-clewiston-florida": {
    variant: "band",
    credit: { name: "Sugar Express", url: "https://sugarexpress.com/" },
    // Dec 9 2026 (Christmas photo first): Santa waving from a coach window on a steam-hauled Santa Express, the railroad's
    // own Santa Express photo (sugarexpress.com); the 21:9 crop at 50% 58% keeps Santa and No. 148's smoke in frame
    photos: [
      { key: "sugx-santa", w: 2048, h: 1380, src: "https://sugarexpress.com/wp-content/uploads/sites/8537/2026/04/florida-santa-train-ride.jpg",
        alt: "Santa in his red suit leaning out of a silver Sugar Express coach window and waving, with steam engine No. 148 and its smoke ahead", cap: "Santa aboard the Santa Express" },
    ],
    more: [
      { key: "sugx-wreath", w: 2100, h: 1384, src: "https://sugarexpress.com/wp-content/uploads/sites/8537/2026/04/moore-haven-train-ride-bridge.jpg",
        alt: "The front of steam engine 148 wearing a Christmas wreath with a red bow, crossing a bridge over wide water at Moore Haven", cap: "No. 148 in its holiday wreath at Moore Haven" },
      { key: "sugx-cane", w: 2100, h: 1512, src: "https://sugarexpress.com/wp-content/uploads/sites/8537/2024/12/sugar-express-cane-train-2024.jpg",
        alt: "Steam locomotive 148 trailing white smoke as it pulls yellow passenger cars across a flat green cane field", cap: "Steam across the cane fields" },
    ],
  },
  "/museums/florida-railroad-museum-parrish": {
    variant: "band",
    credit: { name: "Florida Railroad Museum", url: "https://www.frrm.org/" },
    // Dec 9 2026 (batch 7, museum agent F; Matt: a Christmas photo first): the North Pole Express train lit for Christmas
    // under a full moon, beside the signal bridge wrapped in lights, the museum's own North Pole Express photo (also in
    // the post). The 21:9 band at 50% 58% keeps the lit train, the signal bridge and the moon in frame on desktop and
    // phone (checked Dec 9). Santa and his elves at the North Pole station, the lit silver coaches and the lit N&W
    // caboose (FareHarbor item 400248) follow. The page had no photo header before.
    photos: [
      { key: "frrm-npe-moon", w: 3240, h: 2160, src: "https://www.frrm.org/wp-content/uploads/sites/4793/2021/07/138-RR-museum-on-Willow-RD-11-15-2022.jpg",
        alt: "The North Pole Express, a long silver train strung with colored lights, beside a signal bridge wrapped in green lights and trees hung with lights under a full moon", cap: "The North Pole Express lit for Christmas" },
    ],
    more: [
      { key: "frrm-npe-santa", w: 3240, h: 2160, src: "https://www.frrm.org/wp-content/uploads/sites/4793/2021/07/DSCF6812.jpg",
        alt: "Santa and two elves in red and green waving beside the white North Pole station hung with lights, a sleigh and a picket fence in front and a lit silver train behind", cap: "Santa and his elves at the North Pole station" },
      { key: "frrm-npe-coaches", w: 1731, h: 1154, src: "https://www.frrm.org/wp-content/uploads/sites/4793/2021/07/EXT59348_49_50_51_52_53-photomatix.jpg",
        alt: "Silver passenger coaches outlined in red and green lights beside a lit signal bridge at dusk", cap: "The coaches lit up at the North Pole" },
      { key: "frrm-npe-caboose", w: 1731, h: 1155, src: "https://cdn.filestackcontent.com/YjJ5YylLSv6uhDWALr1Y",
        alt: "A blue Norfolk and Western caboose, No. 518415, and its orange and yellow neighbors outlined in Christmas lights at night", cap: "A caboose dressed in lights" },
    ],
  },
  "/museums/pennsylvania-trolley-museum-washington": {
    variant: "band",
    credit: { name: "Pennsylvania Trolley Museum", url: "https://pa-trolley.org/" },
    // Dec 9 2026 (batch 8, museum agent B; Matt: a Christmas photo first): Santa waving beside Red Arrow 66, a wreath on
    // its dash, at the museum's station, the museum's own photo on the Santa Trolley FareHarbor item (668658), 2560x1707.
    // The 21:9 band at 50% 58% keeps Santa's face and wave, the wreath and the 66 (checked Dec 9). The page had no
    // photo header before. The other photos are the museum's own, from its Santa Trolley and Winterfest items.
    photos: [
      { key: "ptm-santa-66", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/ygD4yhRCT2GbpPjhh86l",
        alt: "Santa in a red suit waving beside the front of Red Arrow trolley 66, which wears a Christmas wreath, at the museum's station", cap: "Santa beside Red Arrow 66 at the Santa Trolley" },
    ],
    more: [
      { key: "ptm-santa-north-pole", w: 999, h: 526, src: "https://cdn.filestackcontent.com/4qwWqWT7SMaahDiPtPQY",
        alt: "Santa waving in front of the Richfol trolley shelter while trolley 66, signed North Pole, waits behind him", cap: "Trolley 66 signed for the North Pole" },
      { key: "ptm-4398-snow", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/bvymjzEpTai8faXSBhGg",
        alt: "An orange Pittsburgh Railways streetcar, No. 4398, signed 99 Glassport Evans Ave, running through falling snow", cap: "Pittsburgh Railways 4398 in the snow" },
      { key: "ptm-4004-snow", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/XFreAFvwTAuiPV86Bn8K",
        alt: "A white Pittsburgh PCC streetcar, No. 4004, rounding a snowy loop between evergreens", cap: "PCC 4004 on a snowy loop" },
      { key: "ptm-sweeper", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/9emvHCqXRPKhZJrFO7Mx",
        alt: "A red trolley snow sweeper throwing snow from its spinning brooms beside a wooded hillside", cap: "A snow sweeper clearing the line" },
    ],
  },
  "/museums/potomac-eagle-scenic-railroad-romney-west-virginia": {
    variant: "band",
    credit: { name: "Potomac Eagle Scenic Railroad", url: "https://potomaceagle.com/" },
    // Dec 9 2026 (Matt: a Christmas train photo first): Santa with his sack beside two children at the nose of No. 722,
    // wreathed for the North Pole Express, the railroad's own photo on the North Pole Express Standard Coach FareHarbor
    // item (368992). The 21:9 band at 50% 58% keeps Santa, the children and both 722 number boards in frame (checked
    // Dec 9). The page had no photo header before.
    photos: [
      { key: "pe-npe-722", w: 1691, h: 1200, src: "https://cdn.filestackcontent.com/RX2YgGz0QAS9decjlV5k",
        alt: "Santa carrying a red sack walks beside two children at the nose of locomotive 722, which wears a Christmas wreath with a red bow, on a snowy night", cap: "Santa beside No. 722 on the North Pole Express" },
    ],
    more: [
      { key: "pe-npe-santa-mrs", w: 1938, h: 1292, src: "https://cdn.filestackcontent.com/btAmwJJiQvKEpgwyxGXd",
        alt: "Santa and Mrs. Claus waving from the end of a Potomac Eagle dining car decorated with garland and red ribbons", cap: "Santa and Mrs. Claus in a dining car" },
      { key: "pe-npe-first", w: 1280, h: 960, src: "https://cdn.filestackcontent.com/7C2mJrJUQ1mEcSxpCxUg",
        alt: "Santa pointing toward the camera in a long First Class dining car with set tables and garland along the windows", cap: "Santa in a First Class dining car" },
    ],
  },
  "/museums/blue-ridge-scenic-railway-georgia": {
    variant: "band",
    credit: { name: "Blue Ridge Scenic Railway", url: "https://brscenic.com/" },
    // Dec 9 2026 (Matt: a Christmas train photo first): locomotive 7529 wearing a Christmas wreath, its coaches strung
    // with lights behind it, the railway's own winter photo (brscenic.com, "Winter-FRONT"). The photo is tall (2000 by
    // 2500), so the 21:9 band at 50% 58% shows the wreath, the lit pilot and the lit coaches, not the number boards
    // (checked Dec 9). The lit 4631 at the depot (1140 wide) was the first pick but the test wants 1200 or more for the
    // header; it is first in "more". The page had no photo header before.
    photos: [
      { key: "brs-winter-7529", w: 2000, h: 2500, src: "https://brscenic.com/wp-content/uploads/2026/05/Winter-FRONT-scaled.jpg",
        alt: "Blue Ridge Scenic Railway locomotive 7529 with a Christmas wreath and strings of lights, its coaches lit up behind it beside the track at dusk", cap: "A winter train dressed for Christmas" },
    ],
    more: [
      { key: "brs-holiday-4631", w: 1140, h: 760, src: "https://cdn.filestackcontent.com/shyNxxvAQzGHnhjLWnOM",
        alt: "A blue diesel locomotive numbered 4631 outlined in Christmas lights at night beside the lit Blue Ridge depot and a decorated tree", cap: "The Holiday Express lit up at the Blue Ridge depot" },
      { key: "brs-santa-8705", w: 650, h: 434, src: "https://cdn.filestackcontent.com/ZciepkIBS0ua6dG1steg",
        alt: "Santa Claus waving from the front platform of a red diesel locomotive numbered 8705 dressed with a wreath, with families on the depot platform", cap: "Santa up front on the Holiday Express" },
      { key: "brs-caboose-santa", w: 940, h: 788, src: "https://cdn.filestackcontent.com/yMT2X0LEThqDKwuEONUA",
        alt: "Santa and Mrs. Claus with two children in matching red plaid pajamas and a conductor inside a decorated caboose", cap: "Santa and Mrs. Claus in a private caboose" },
    ],
  },
  "/museums/cooperstown-and-charlotte-valley-railroad-milford-new-york": {
    variant: "band",
    credit: { name: "Cooperstown & Charlotte Valley Railroad", url: "https://www.cooperstowntrain.com/" },
    // Dec 9 2026 (batch 7, museum agent B; Matt: a Christmas train photo first): CN 8223 trimmed with Christmas lights
    // beside the decorated Milford Depot, nutcrackers at the door and red chairs around a fire pit, the railroad's photo
    // already in the post's gallery ("A holiday evening at the Milford Depot"). The 21:9 band at 50% 58% keeps the
    // locomotive's lit nose, the depot and its wreath (checked Dec 9). Santa handing out a gift in a coach (the post's
    // Christmas photo) loses Santa's head in that crop, and the FareHarbor item images are car collages with text on
    // them, so both follow in "more" or stay out. The page had no photo header before.
    photos: [
      { key: "cacv-depot-holiday", w: 1600, h: 1200, src: "https://www.rallytakesthetrain.com/s/nnxia7q03bmncja1pfo3scywtc7qe1",
        alt: "A red and black CN diesel trimmed with Christmas lights beside the yellow Milford Depot, with nutcrackers at the door and red chairs around a fire pit", cap: "A holiday evening at the Milford Depot" },
    ],
    more: [
      { key: "cacv-santa-coach", w: 2560, h: 1920, src: "https://www.cooperstowntrain.com/wp-content/uploads/2025/09/PXL_20241214_184523422-scaled.jpg",
        alt: "Santa in a red suit handing a present to riders at a table in a coach hung with red garland", cap: "Santa makes his rounds on the Santa Claus Express" },
      { key: "cacv-lights-night", w: 1600, h: 1200, src: "https://www.rallytakesthetrain.com/s/nobwffu36v8tubqnriqrww0b42bxp7",
        alt: "A train covered in colorful holiday lights at night, its reflection glowing in still water", cap: "The train in holiday lights after dark" },
    ],
  },
  "/museums/everett-railroad-hollidaysburg-pennsylvania": {
    variant: "band",
    credit: { name: "Everett Railroad", url: "https://everettrailroad.com/" },
    // Dec 9 2026 (batch 8, museum agent E; Matt: a Christmas train photo first): No. 11 with a Christmas wreath and bow
    // on its smokebox, under steam with the Santa Express coaches on a bright December day, from the Santa Express
    // FareHarbor listing (2048 wide). The 21:9 band at 50% 58% keeps the engine, the wreath and the coaches in frame
    // (checked Dec 9). Santa with a young rider in a coach (used in the post) and the First Class table room follow.
    // The page had no photo header before; its share card was Rally's tunnel art.
    photos: [
      { key: "everett-santa-no11", w: 2048, h: 1365, src: "https://cdn.filestackcontent.com/KNZbiEqTQqKFJgp9kbDC",
        alt: "Everett Railroad steam locomotive No. 11 with a Christmas wreath and red bow on its smokebox, pulling green coaches past bare winter trees under a cloud of steam", cap: "No. 11, Christmas wreath and all, on a Santa Express run" },
    ],
    more: [
      { key: "everett-santa-coach", w: 2560, h: 1707, src: "https://cdn.filestackcontent.com/HiHgICLvQcqH76l868D2",
        alt: "Santa in a red suit hugging a smiling boy in a red sweater beside blue coach seats, with an elf and other riders behind them", cap: "Santa makes the rounds of a coach" },
      { key: "everett-first-class", w: 1260, h: 945, src: "https://cdn.filestackcontent.com/nX8gRRyTRXK8NwpcaPfI",
        alt: "Two girls in matching green holiday sweaters raising red and green cups at a wooden table in a First Class car", cap: "Cocoa at a First Class table" },
    ],
  },
  "/museums/sam-shortline-excursion-train-cordele-georgia": {
    variant: "band",
    credit: { name: "SAM Shortline Excursion Train", url: "https://www.samshortline.com/" },
    // Dec 9 2026 (batch 6, museum agent E): no Christmas train photo exists. The railroad's Christmas pages
    // (cordeleholidaytrain, candycaneexpress, plainschristmaslighting) carry only stock backgrounds (a snowflake frame,
    // a candy cane pattern, a decorated tree) and the site-wide header photo, and every FareHarbor item image,
    // the Christmas ones included, is a daytime train under 650px wide. So the header is the railroad's own lead photo,
    // the train crossing the Lake Blackshear trestle (used in the post); the 21:9 band at 50% 58% keeps both
    // locomotives, the coaches and the reflection (checked Dec 9). The Plains Express aerial follows in "more".
    photos: [
      { key: "sam-blackshear-trestle", w: 2400, h: 1349, src: "https://static.wixstatic.com/media/7d05f5_cfb0c9ceda4543ce9e10c1d7e5f0f44c~mv2.jpg/v1/fit/w_2400,h_1350,al_c,q_85/7d05f5_cfb0c9ceda4543ce9e10c1d7e5f0f44c~mv2.jpg",
        alt: "Two orange SAM Shortline locomotives pulling green, red and blue coaches across a low wooden trestle over Lake Blackshear, reflected in still water", cap: "Crossing Lake Blackshear on the way to Plains" },
    ],
    more: [
      { key: "sam-plains-aerial", w: 1200, h: 675, src: "https://cdn.filestackcontent.com/resize=width:1200/zd9QITWhSzmxvhTOMqcO",
        alt: "Aerial view of the SAM Shortline train with two orange locomotives passing through a small Georgia town on a sunny day", cap: "The train in town on a Plains trip" },
    ],
  },
  "/museums/zanesville-and-western-scenic-railroad-mt-perry-ohio": {
    variant: "band",
    credit: { name: "Zanesville & Western Scenic Railroad", url: "https://zwsr.org/" },
    // Dec 9 2026 (Matt: a Christmas train photo first): the green locomotive trimmed with Christmas lights pulling into
    // the snowy boarding area at night, the railroad's own Santa Train photo (zwsr.org, used in the post). The 21:9 band
    // at 50% 58% keeps the locomotive and its lights in frame (checked Dec 9). The lit train along Route 204 (896 wide)
    // and Santa on the locomotive (640 wide) are too narrow for the header, so they follow in "more". The page had no
    // photo header before.
    photos: [
      { key: "zwsr-santa-arrival", w: 1500, h: 903, src: "https://zwsr-cdn.s3.us-east-2.amazonaws.com/images/events/christmas-train/train-coming-to-station.jpeg",
        alt: "The green Zanesville and Western locomotive, trimmed with Christmas lights, pulling into the snowy boarding area at night past a crossing sign", cap: "The Santa Train arriving at Mt. Perry after dark" },
    ],
    more: [
      { key: "zwsr-santa-night", w: 896, h: 474, src: "https://zwsr-cdn.s3.us-east-2.amazonaws.com/images/events/christmas-train/train-at-night.jpeg",
        alt: "The Zanesville and Western train at night, its coaches outlined in blue, red and white Christmas lights beside a dark country road", cap: "The Santa Train lit up along Route 204" },
      { key: "zwsr-santa-loco", w: 640, h: 960, src: "https://zwsr-cdn.s3.us-east-2.amazonaws.com/images/events/christmas-train/santa-on-train.jpeg",
        alt: "Santa standing on the front platform of the green diesel locomotive, waving, with a wreath on the engine", cap: "Santa up front on the locomotive" },
    ],
  },
  "/museums/virginia-and-truckee-railroad-virginia-city-nevada": {
    variant: "band",
    credit: { name: "Virginia & Truckee Railroad", url: "https://www.virginiatruckee.com/" },
    photos: [
      { key: "vt-1", w: 1378, h: 980, src: "https://www.virginiatruckee.com/wp-content/uploads/2026/09/Cristol_image-e1790533175796.png", alt: "The V&T holiday train and depot lit with red and green Christmas lights at night", cap: "The holiday train at night" },
    ],
  },
  "/museums/walkersville-southern-railroad-and-museum-maryland": {
    variant: "band",
    credit: { name: "Walkersville Southern Railroad", url: "https://wsrr.org/" },
    // Dec 9 2026 (Matt: a Christmas train photo first): a critter locomotive wrapped in colored lights, wreaths and red
    // bows at night for the Christmas Lights Train, the railroad's own photo on that FareHarbor item (751583). The 21:9
    // band at 50% 58% keeps the wreaths and lights in frame (checked Dec 9). Santa comes next; the old first photo, 9331
    // under a rainbow, moves to "more".
    photos: [
      { key: "wsrr-xmas-lights", w: 2560, h: 2195, src: "https://cdn.filestackcontent.com/h78oHGINSuugFfK5sApc",
        alt: "A small Walkersville Southern locomotive wrapped in colored Christmas lights, wreaths and red bows at night beside the brick platform", cap: "A critter dressed for the Christmas Lights Train" },
    ],
    more: [
      { key: "wsrr-2", w: 1365, h: 718, src: "https://cdn.filestackcontent.com/3occUSPTkqjdH1q4iygc/convert?cache=true&compress=true&quality=90&format=jpg&rotate=exif", alt: "Santa in a red velvet suit leaning out of the doorway of a railroad car", cap: "Santa in a red velvet suit leaning out of the doorway of a railroad car" },
      { key: "wsrr-1", w: 1600, h: 838, src: "https://www.rallytakesthetrain.com/s/1gx2acs0bnh5sreshg0o1isbc2txd2", alt: "The yellow Walkersville station with black Pennsylvania locomotive 9331 beside it under a double rainbow", cap: "Locomotive 9331 at Walkersville station" },
      { key: "wsrr-3", w: 1600, h: 1200, src: "https://www.rallytakesthetrain.com/s/wbqqwjmzpwwoe7xi9ha9v0ccgblb5d", alt: "A small black and yellow locomotive pulling an open-air car and red coaches through green trees", cap: "A small black and yellow locomotive pulling an open-air car and red coaches through green trees" },
      { key: "wsrr-4", w: 1600, h: 1200, src: "https://www.rallytakesthetrain.com/s/m1c7lakpoxsrqmtos9s4prbb4wc9do", alt: "A black steam locomotive puffing smoke at the head of a train in evening light", cap: "A black steam locomotive puffing smoke at the head of a train in evening light" },
    ],
  },

  "/museums/wilmington-and-western-railroad-delaware": {
    variant: "band",
    credit: { name: "Wilmington & Western Railroad", url: "https://wwrr.com/" },
    // Dec 9 2026: the Holiday Lights Express coaches first (FareHarbor item 707402's own photo, 1800px; the 21:9 crop at
    // 50% 58% keeps the lit coaches and the CHRISTMAS sign); locomotive 98 moves to the gallery; Santa aboard from item 707399
    photos: [
      { key: "wwrr-2", w: 1800, h: 1200, src: "https://cdn.filestackcontent.com/rhuB7gQQU2r8hje8N7tG", alt: "Wilmington & Western coaches 410 and 581 wrapped in Christmas lights at Greenbank Station at night", cap: "The Holiday Lights Express coaches at Greenbank" },
    ],
    more: [
      { key: "wwrr-5", w: 2048, h: 1365, src: "https://cdn.filestackcontent.com/FijMMwhWQoKowFo59vm7", alt: "A girl in a knit hat leaning in to Santa aboard a Wilmington & Western coach", cap: "Santa aboard the Santa Claus Special" },
      { key: "wwrr-1", w: 1200, h: 800, src: "https://wwrr.com/wp-content/uploads/pic-equipment.jpg", alt: "Wilmington & Western steam locomotive 98 with steam rising among autumn trees", cap: "Locomotive 98 in autumn" },
      { key: "wwrr-3", w: 1200, h: 800, src: "https://wwrr.com/wp-content/uploads/pic-events-fares.jpg", alt: "A blue W&W diesel beside the Greenbank station and its semaphore signal", cap: "A blue W&W diesel beside the Greenbank station and its semaphore signal" },
      { key: "wwrr-4", w: 1200, h: 631, src: "https://cdn.filestackcontent.com/TFDE80KpQlV9C7BKc864", alt: "The Red Clay Creek under bright yellow fall leaves along the line", cap: "The Red Clay Creek under bright yellow fall leaves along the line" },
    ],
  },
  // Dec 9 2026 (Napa Valley Wine Train, full conversion). Matt took the Santa Train off this page (only the Viator trips
  // are featured), so no holiday photos: the railroad's own home page photo, locomotive 1864 (the year the line was
  // finished) at the Napa Valley welcome sign, 2560 x 1706, then the Vista Dome from its FareHarbor listing.
  "/museums/napa-valley-wine-train-california": {
    variant: "band",
    credit: { name: "Napa Valley Wine Train", url: "https://www.winetrain.com/" },
    photos: [
      { key: "nvwt-1864-sign", w: 2560, h: 1706, src: "https://www.winetrain.com/wp-content/uploads/2025/05/NVWT_Locomotive_2023-95-scaled.jpg",
        alt: "The Wine Train's cream, green and burgundy locomotive 1864 beside the Welcome to Napa Valley sign, with yellow fall vineyards and hills behind", cap: "Locomotive 1864 at the Napa Valley welcome sign" },
    ],
    more: [
      { key: "nvwt-dome", w: 1080, h: 661, src: "https://cdn.filestackcontent.com/qIubeu1jS1iHSVoL2ErY",
        alt: "Two riders toasting upstairs in the Vista Dome under curved glass, with red booths around them", cap: "Upstairs in the 1952 Vista Dome" },
    ],
  },
  // Dec 9 2026 (Matt: "no picture. just use what we have"): the Griffith Park & Southern guide had no header photo. These
  // are the railroad's own photos already on the guide (griffithparktrainrides.com); the Holiday Lights train crossing
  // its lit bridge first, cropped 21:9 at 50% 58% with the bridge and riders in frame.
  "/museums/griffith-park-and-southern-railroad-los-angeles-california": {
    variant: "band",
    credit: { name: "Griffith Park & Southern Railroad", url: "https://www.griffithparktrainrides.com/" },
    photos: [
      { key: "gpsr-lights-bridge", w: 2255, h: 1158, src: "https://www.griffithparktrainrides.com/wp-content/uploads/2020/03/EFAF3D9B-CFB1-48D0-BB6E-66705DD9F1BB.jpeg",
        alt: "A miniature train full of riders crossing a bridge outlined in white and red lights in the dark", cap: "The Holiday Lights train on the lit bridge" },
    ],
    more: [
      { key: "gpsr-lights-platform", w: 1536, h: 1229, src: "https://www.griffithparktrainrides.com/wp-content/uploads/2022/11/IMG_9428_cropped.jpeg",
        alt: "The covered station platform at night, its roof edged in white string lights, with a small train waiting", cap: "The station platform on a Holiday Lights night" },
      { key: "gpsr-lights-sleigh", w: 2311, h: 1537, src: "https://www.griffithparktrainrides.com/wp-content/uploads/2020/03/2842F997-B6F8-4CA4-8045-801C66E9494E.jpeg",
        alt: "A glowing Santa in a red sleigh pulled by lit reindeer beside a bank of blue and white lights in the dark", cap: "Santa's sleigh along the line" },
      { key: "gpsr-streamliner", w: 2560, h: 1702, src: "https://www.griffithparktrainrides.com/wp-content/uploads/2020/03/DSC_0277_small-scaled.jpg",
        alt: "A small red, white and blue streamliner locomotive pulling open passenger cars along the track", cap: "The streamliner on a daytime run" },
      { key: "gpsr-two-engines", w: 2560, h: 1920, src: "https://www.griffithparktrainrides.com/wp-content/uploads/2023/01/IMG_4205-scaled.jpg",
        alt: "Two small steam-style locomotives, one green and one red, side by side under the covered platform", cap: "Two of the railroad's locomotives at the platform" },
    ],
  },
};
var TR_MPHOTOS = new Map();
for (const p of Object.keys(MUSEUM_HERO)) for (const ph of [...MUSEUM_HERO[p].photos, ...(MUSEUM_HERO[p].more || [])]) TR_MPHOTOS.set(ph.key, { ...ph, credit: MUSEUM_HERO[p].credit.name });
function trMphotoUrl(key, size, abs) { return `${abs ? TR_SITE : ""}${TR_MPHOTO_PATH}${key}-${size}.${size === "og" ? "jpg" : "webp"}`; }
async function trMuseumPhoto(path, request, ctx, env) {
  const m = path.slice(TR_MPHOTO_PATH.length).match(/^([a-z0-9-]+)-(800|1600|og)\.(webp|jpg)$/);
  const ph = m && TR_MPHOTOS.get(m[1]);
  if (!ph || (m[2] === "og") !== (m[3] === "jpg")) return new Response("Not found", { status: 404 });
  const key = `museum/${m[1]}-${m[2]}.${m[3]}`, r2 = env && env.TR_PHOTOS, type = m[3] === "jpg" ? "image/jpeg" : "image/webp";
  const ok = (body, how) => new Response(request.method === "HEAD" ? null : body, { headers: { "content-type": type, "cache-control": "public, max-age=31536000, immutable", "x-rtt-img": how, "access-control-allow-origin": "*" } });
  try { if (r2) { const o = await r2.get(key); if (o) return ok(o.body, "r2"); } } catch (e) { }
  try {
    if (!env || !env.IMAGES) throw new Error("no images binding");
    const up = await fetch(ph.src, { headers: { "user-agent": "Mozilla/5.0 (compatible; RallyTakesTheTrain/1.0; +https://www.rallytakesthetrain.com)" } });
    if (!up.ok || !up.body) throw new Error("source " + up.status);
    const tf = m[2] === "og" ? { width: 1200, height: 630, fit: "cover" } : { width: Math.min(+m[2], ph.w || 1600), fit: "scale-down" };
    const out = await env.IMAGES.input(up.body).transform(tf).output({ format: type, quality: m[2] === "og" ? 82 : 78 });
    const buf = await out.response().arrayBuffer();
    if (!buf || buf.byteLength < 500) throw new Error("empty");
    const put = r2 ? r2.put(key, buf, { httpMetadata: { contentType: type }, customMetadata: { source: ph.src, credit: ph.credit } }).catch(() => { }) : null;
    if (put) { if (ctx && ctx.waitUntil) ctx.waitUntil(put); else await put; }
    return ok(buf, "made");
  } catch (e) {
    console.log("museum photo", key, e && e.message);
    return new Response(null, { status: 302, headers: { location: ph.src, "cache-control": "public, max-age=300", "x-rtt-img": "fallback" } });
  }
}
// the header: breadcrumbs from Home down the museum hierarchy, the title, the updated line, the museum's next train,
// then the photos with the credit. Replaces Squarespace's date and author line; the post's own crumb, date line and
// tags leave the body (the crumb stays, hidden, for the site scripts that read it)
function trMuseumHero(html, path, T) {
  const H = MUSEUM_HERO[path]; if (!H || !html || html.includes('class="rtt-mh"')) return null;
  const top = html.indexOf('<div class="blog-item-top-wrapper">'); if (top < 0) return null;
  const blk = trMpxBlock(html, top); if (!blk) return null;
  const h1 = html.slice(blk[0], blk[1]).match(/<h1\b([^>]*)>([\s\S]*?)<\/h1>/); if (!h1) return null;
  const E = trEsc, txt = (h) => String(h || "").replace(/<[^>]+>/g, "").replace(/&middot;/g, "\u00b7").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  const crumb = (html.match(/<nav class="rtt-mp-crumb"[^>]*>([\s\S]*?)<\/nav>/) || [])[1] || "";
  const links = [...crumb.matchAll(/<a href="([^"]*)">([\s\S]*?)<\/a>/g)].map((m) => [m[1], txt(m[2])]);
  const here = txt((crumb.match(/<li aria-current="page">([\s\S]*?)<\/li>/) || [])[1]) || txt(h1[2]);
  const trail = [["/", "Home"], ...links.map(([h, t]) => [h, /^train museums$/i.test(t) ? "Train museums" : t])];
  const meta = txt((html.match(/<p class="rtt-post__meta">([\s\S]*?)<\/p>/) || [])[1]).split(/\s*\u00b7\s*/).filter(Boolean);
  const place = meta.find((x) => !/^updated|min read$/i.test(x)) || "";
  const upd = (meta.find((x) => /^updated /i.test(x)) || "").replace(/^updated /i, "");
  const iso = (() => { const d = new Date(upd + " 12:00 UTC"); return isNaN(d) ? "" : d.toISOString().slice(0, 10); })();
  // reading time from the article as it now stands
  const a0 = html.indexOf('<div class="rtt-post'), a1 = html.indexOf('<script type="application/ld+json">', a0);
  const words = a0 > 0 ? html.slice(a0, a1 > a0 ? a1 : undefined).replace(/<(script|style)\b[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").split(/\s+/).filter((w) => /\w/.test(w)).length : 0;
  const mins = words ? Math.max(3, Math.round(words / 230)) : 0;
  // the museum's next train, from the trains data
  let now = "";
  const rides = ((typeof MUSEUM_XMAS !== "undefined" && MUSEUM_XMAS[path] && MUSEUM_XMAS[path].rides) || []).map((id) => T && T.byId && T.byId.get(id)).filter(Boolean);
  for (const t of rides) {
    const d = trLocal(t.tz).day; if (trDayState(t, d) === "ended" || t.status === "cancelled") continue;
    // Dec 9 2026 (Danbury): the next date with seats, as the opener does since #891, and the museum page's name
    const so = t.sold_dates || [], n = t.exact && t.dates ? t.dates.filter(Boolean).sort().find((x) => x >= d && !so.includes(x)) || trNextRun(t, d) : trNextRun(t, d); if (!n || !t.exact) continue;
    const xn = (TR_XNAMES[t.id] || "").replace(/^the /, ""), nm = xn || trShortName(t).replace(/^Magical /, "").replace(/ at .*$/, "");
    // Dec 9 2026: a train with every seat gone says so (the Arcade & Attica's Wonderland Express), not "next train"
    const sold = t.sold_out || trCmpState(t, d)[2] === "sold";
    now = `<p class="rtt-mh__now"><i aria-hidden="true"></i><a href="${html.includes('id="trains"') ? "#trains" : E(t.page)}">${E(nm)}: ${sold ? `sold out for ${TR_YEAR}` : `next train ${n === d ? "today" : E(trDateLong(n))}`}</a></p>`;
    break;
  }
  const ph = H.photos, cr = H.credit;
  const tile = (p, i) => `<div class="rtt-mh__t rtt-mh__t--${i}"><img src="${trMphotoUrl(p.key, i ? 800 : 1600)}" srcset="${trMphotoUrl(p.key, 800)} 800w, ${trMphotoUrl(p.key, 1600)} ${Math.min(1600, p.w)}w" sizes="${i ? "(min-width: 900px) 300px, 33vw" : "(min-width: 900px) 760px, 100vw"}" width="${Math.min(1600, p.w)}" height="${Math.round(p.h * Math.min(1600, p.w) / p.w)}" alt="${E(p.alt)}"${i ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async"><span class="rtt-mh__cap">${E(p.cap)}</span></div>`;
  const band = H.variant === "band";
  const crumbHtml = `<nav class="rtt-mh__crumb" aria-label="Breadcrumb"><ol>${trail.map(([h, t]) => `<li><a href="${E(h)}">${E(t)}</a></li>`).join("")}<li aria-current="page">${E(here)}</li></ol></nav>`;
  const figHtml = band
    ? `<figure class="rtt-mh__band"><img src="${trMphotoUrl(ph[0].key, 1600)}" srcset="${trMphotoUrl(ph[0].key, 800)} 800w, ${trMphotoUrl(ph[0].key, 1600)} ${Math.min(1600, ph[0].w)}w" sizes="(min-width: 1200px) 1180px, 100vw" width="${Math.min(1600, ph[0].w)}" height="${Math.round(ph[0].h * Math.min(1600, ph[0].w) / ph[0].w)}" alt="${E(ph[0].alt)}" fetchpriority="high" decoding="async"><figcaption><span>${E(ph[0].cap)}</span><span>Photo courtesy of the <a href="${E(cr.url)}" target="_blank" rel="noopener">${E(cr.name)}<span class="rtt-sr"> (opens in a new tab)</span></a></span></figcaption></figure>`
    : "";
  const hero = band
    ? `<header class="rtt-mh rtt-mh--band" data-ke-skip>${crumbHtml}${figHtml}<div class="rtt-mh__tb">`
      + `<h1${h1[1].replace(/\bentry-title--large\b/, "rtt-mh__h")}>${h1[2]}</h1>`
      + `<p class="rtt-mh__meta">${place ? `<span>${E(place)}</span>` : ""}${upd ? `<span>Updated ${iso ? `<time datetime="${iso}">${E(upd)}</time>` : E(upd)}</span>` : ""}${mins ? `<span>${mins} min read</span>` : ""}</p>${now}</div></header>`
    : `<header class="rtt-mh" data-ke-skip>`
    + crumbHtml
    + `<h1${h1[1].replace(/\bentry-title--large\b/, "rtt-mh__h")}>${h1[2]}</h1>`
    + `<p class="rtt-mh__meta">${place ? `<span>${E(place)}</span>` : ""}${upd ? `<span>Updated ${iso ? `<time datetime="${iso}">${E(upd)}</time>` : E(upd)}</span>` : ""}${mins ? `<span>${mins} min read</span>` : ""}</p>`
    + now
    + `<figure class="rtt-mh__fig"><div class="rtt-mh__grid rtt-mh__grid--${ph.length}">${ph.map(tile).join("")}</div>`
    + `<figcaption class="rtt-mh__credit">Photos courtesy of the <a href="${E(cr.url)}" target="_blank" rel="noopener">${E(cr.name)}<span class="rtt-sr"> (opens in a new tab)</span></a></figcaption></figure>`
    + `</header>`;
  let out = html.slice(0, blk[0]) + hero + html.slice(blk[1]);
  out = out.replace(/<p class="rtt-post__meta">[\s\S]*?<\/p>/, "").replace(/<p class="rtt-mu-badges">[\s\S]*?<\/p>/, "");
  // the share picture: the museum's lead photo, cropped to 1200 by 630
  const og = trMphotoUrl(ph[0].key, "og", true);
  out = out.replace(/(<meta (?:property="og:image"|name="twitter:image"|itemprop="image"|itemprop="thumbnailUrl") content=")[^"]*/g, (m, k) => k + og)
    .replace(/(<meta property="og:image:width" content=")\d+/, "$11200").replace(/(<meta property="og:image:height" content=")\d+/, "$1630");
  if (!/<meta property="og:image:alt"/.test(out)) out = out.replace("</head>", () => `<meta property="og:image:alt" content="${E(ph[0].alt)}"><meta name="twitter:image:alt" content="${E(ph[0].alt)}"></head>`);
  // the photos in the structured data, on the museum, credited
  const url = TR_SITE + path, org = { "@type": "Organization", name: cr.name, url: cr.url };
  const imgs = [...ph, ...(H.more || [])].map((p) => ({ "@type": "ImageObject", "@id": `${url}#photo-${p.key}`, contentUrl: trMphotoUrl(p.key, 1600, true), url: trMphotoUrl(p.key, 1600, true), width: Math.min(1600, p.w), height: Math.round(p.h * Math.min(1600, p.w) / p.w), caption: p.cap, description: p.alt, creditText: cr.name, creator: org, copyrightHolder: org, copyrightNotice: `Photo courtesy of the ${cr.name}` }));
  const ld = { "@context": "https://schema.org", "@graph": [{ "@id": `${url}#museum`, image: imgs.map((i) => ({ "@id": i["@id"] })), photo: imgs.map((i) => ({ "@id": i["@id"] })) }, ...imgs] };
  if (band && !out.includes("family=Archivo")) out = out.replace("</head>", () => `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&display=swap"></head>`);
  out = out.replace("</head>", () => `<link rel="preload" as="image" href="${trMphotoUrl(ph[0].key, 1600)}" imagesrcset="${trMphotoUrl(ph[0].key, 800)} 800w, ${trMphotoUrl(ph[0].key, 1600)} ${Math.min(1600, ph[0].w)}w" imagesizes="${band ? "(min-width: 1200px) 1180px, 100vw" : "(min-width: 900px) 760px, 100vw"}" fetchpriority="high">${TR_MH_CSS}<script type="application/ld+json" id="rtt-mh-ld">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script></head>`);
  return out;
}
var TR_MH_CSS = `<style id="rtt-mh-css">
.rtt-mh{--ink:#2b2622;--mute:#6f6259;--rule:#e7dccb;--coral:#b8443a;--night:#1b252d;--go:#2f9e63;box-sizing:border-box;margin:0 0 30px;color:var(--ink);font-family:"Nunito",-apple-system,"Segoe UI",sans-serif}
.rtt-mh *{box-sizing:border-box}
.rtt-post .rtt-mp-crumb{display:none!important}
.rtt-mh__crumb ol{list-style:none!important;display:flex;flex-wrap:wrap;align-items:center;gap:2px 0;margin:0 0 18px!important;padding:0!important;font-size:14px;font-weight:700;line-height:1.5}
.rtt-mh__crumb li{margin:0!important;padding:0!important;color:var(--mute)}
.rtt-mh__crumb li::before{content:none}
.rtt-mh__crumb li+li::before{content:"/";display:inline-block;margin:0 9px;color:#c9bfb5;font-weight:400}
.rtt-mh__crumb a{color:var(--coral)!important;text-decoration:none!important;border-bottom:1px solid transparent}
.rtt-mh__crumb a:hover{border-bottom-color:currentColor}
.rtt-mh__crumb a:focus-visible,.rtt-mh__credit a:focus-visible,.rtt-mh__now a:focus-visible{outline:3px solid #f2b84b;outline-offset:2px;border-radius:2px}
.rtt-mh h1.rtt-mh__h{margin:0!important;font-family:"Fraunces",Georgia,serif!important;font-weight:600!important;font-size:clamp(32px,4.6vw,52px)!important;line-height:1.06!important;letter-spacing:-.02em!important;color:var(--ink)!important;text-wrap:balance;max-width:20ch}
.rtt-mh__meta{display:flex;flex-wrap:wrap;gap:4px 0;overflow:hidden;margin:16px 0 0!important;font-size:15px!important;line-height:1.5!important;color:var(--mute)!important;font-variant-numeric:tabular-nums}
.rtt-mh__meta span{position:relative;margin-right:23px}.rtt-mh__meta span::before{content:"";position:absolute;left:-14px;top:50%;width:4px;height:4px;margin-top:-2px;border-radius:50%;background:#c9bfb5}
.rtt-mh__now{display:flex;align-items:center;gap:10px;margin:14px 0 0!important;font-size:15.5px!important;font-weight:700;line-height:1.4!important}
.rtt-mh__now i{flex:none;width:10px;height:10px;border-radius:50%;background:var(--go);box-shadow:0 0 0 4px rgba(47,158,99,.18)}
.rtt-mh__now a{color:var(--ink)!important;text-decoration:underline!important;text-decoration-color:rgba(43,38,34,.3)!important;text-underline-offset:4px}
.rtt-mh__fig{container-type:inline-size;width:min(1180px,calc(100vw - 32px));margin:28px 0 0 calc((100% - min(1180px,calc(100vw - 32px))) / 2)!important;padding:0!important}
.rtt-mh__grid{display:grid;gap:6px;grid-template-columns:repeat(3,1fr);grid-template-areas:"a a a" "b c d"}
.rtt-mh__t{position:relative;overflow:hidden;background:#e9e1d4;margin:0}
.rtt-mh__t--0{grid-area:a;aspect-ratio:16/9}.rtt-mh__t--1{grid-area:b}.rtt-mh__t--2{grid-area:c}.rtt-mh__t--3{grid-area:d}
.rtt-mh__t:not(.rtt-mh__t--0){aspect-ratio:1}
.rtt-mh__t img{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;display:block;margin:0!important}
.rtt-mh__cap{position:absolute;left:0;right:0;bottom:0;padding:28px 14px 11px;background:linear-gradient(transparent,rgba(15,12,10,.62));color:#fff;font-size:13px;font-weight:700;line-height:1.3;text-shadow:0 1px 2px rgba(0,0,0,.4)}
.rtt-mh__t:not(.rtt-mh__t--0) .rtt-mh__cap{display:none}
@container (min-width:760px){
.rtt-mh__grid{grid-template-columns:2.15fr 1fr 1fr;grid-template-rows:1fr 1fr;grid-template-areas:"a b b" "a c d";height:min(500px,44cqi)}
.rtt-mh__t,.rtt-mh__t:not(.rtt-mh__t--0){aspect-ratio:auto}
.rtt-mh__t:not(.rtt-mh__t--0) .rtt-mh__cap{display:block;padding:24px 12px 9px;font-size:12.5px}
.rtt-mh__t--0{border-radius:6px 0 0 6px}.rtt-mh__t--1{border-radius:0 6px 0 0}.rtt-mh__t--3{border-radius:0 0 6px 0}}
@container (max-width:759px){.rtt-mh__t--0{border-radius:6px 6px 0 0}.rtt-mh__t--1{border-radius:0 0 0 6px}.rtt-mh__t--3{border-radius:0 0 6px 0}}
.rtt-mh__credit{margin:10px 0 0!important;font-size:13px!important;line-height:1.45!important;color:var(--mute)!important;text-align:right}
.rtt-mh__credit a{color:inherit!important;font-weight:700;text-decoration:underline!important;text-underline-offset:3px}
.blog-item-wrapper .blog-item-top-wrapper{display:none}
.rtt-mh__band{container-type:inline-size;position:relative;width:min(1180px,calc(100vw - 32px));margin:4px 0 0 calc((100% - min(1180px,calc(100vw - 32px))) / 2)!important;padding:0!important}
.rtt-mh__band img{display:block;width:100%!important;height:auto!important;aspect-ratio:21/9;object-fit:cover;object-position:50% 58%;margin:0!important;border-radius:2px}
@container (max-width:620px){.rtt-mh__band img{aspect-ratio:4/3}}
.rtt-mh__band figcaption{font-family:"Nunito",sans-serif!important;font-style:normal!important;display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 16px;margin:8px 0 0!important;font-size:13px!important;line-height:1.4!important;color:#5f554f!important}
.rtt-mh__band figcaption>span:first-child{font-weight:800;color:#231c19}
.rtt-mh__band figcaption a{color:inherit!important;font-weight:700;text-decoration:underline!important;text-underline-offset:3px}
.rtt-mh--band .rtt-mh__tb{margin-top:26px;padding-top:18px;border-top:6px solid #8c1005;text-align:center}
.rtt-mh--band .rtt-mh__tb h1.rtt-mh__h{margin-left:auto!important;margin-right:auto!important}
.rtt-mh--band .rtt-mh__meta,.rtt-mh--band .rtt-mh__now{justify-content:center}
.rtt-mh--band .rtt-mh__meta span:first-child::before{display:none}
.rtt-mh--band .rtt-mh__now{display:block}.rtt-mh--band .rtt-mh__now i{display:inline-block;vertical-align:1px;margin-right:9px}
@media (max-width:600px){.rtt-mh--band .rtt-mh__meta{gap:2px 16px}.rtt-mh--band .rtt-mh__meta span{margin-right:0}.rtt-mh--band .rtt-mh__meta span::before{display:none}}
.rtt-mh--band h1.rtt-mh__h{font-family:"Archivo","Fraunces",Georgia,serif!important;font-stretch:72%;font-weight:800!important;font-size:clamp(36px,5.2vw,56px)!important;line-height:.98!important;letter-spacing:-.015em!important;max-width:24ch}
.rtt-mh--band .rtt-mh__crumb a{color:#8c1005!important}
.rtt-mh--band .rtt-mh__now i{background:#8c1005;box-shadow:0 0 0 4px rgba(140,16,5,.16)}
</style>`;
// the box after the article, in place of the site script's "Keep exploring" list (rtt-ns-js), which read the nearby
// list in the browser and linked the old /blog Christmas train posts. Drawn here from the same nearby list, as a line
// of stations by distance, plus the Christmas trains still running near the museum (the trains data, so it changes
// with the season and drops off when they end), the state's guides, and the teachers' lesson plans line folded in.
// Dec 8 2026: rebuilt museum posts without a photo header yet (photos waiting for the railroad's OK) still get the box
// Dec 8 2026: Cape May Seashore Lines and Colebrookdale added (rebuilt posts, photos waiting for the railroads' OK)
var TR_NX_ON = new Set(["/museums/wilmington-and-western-railroad-delaware", "/museums/cape-may-seashore-lines-cape-may-county-new-jersey", "/museums/colebrookdale-railroad-boyertown-pennsylvania"]);
function trMuseumNextStop(html, path, T) {
  // Dec 8 2026: on every museum guide (not the state lists); a page without the site script or a nearby list keeps what it has
  if (!/^\/museums\/(?!train-museums-)[a-z0-9-]+$/.test(path) || !html || html.includes('class="rtt-nx2"')) return null;
  const si = html.search(/<script id="rtt-ns-js"[^>]*>/); if (si < 0) return null;
  const se = html.indexOf("</script>", si); if (se < 0) return null;
  const E = trEsc, txt = (h) => String(h || "").replace(/<[^>]+>/g, "").replace(/&middot;/g, "\u00b7").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  const crumb = (html.match(/<nav class="rtt-mp-crumb"[^>]*>([\s\S]*?)<\/nav>/) || [])[1] || "";
  const stA = crumb.match(/<a href="\/museums\/train-museums-([a-z-]+)">([\s\S]*?)<\/a>/), stSlug = stA ? stA[1] : "", stName = stA ? txt(stA[2]) : "";
  const town = txt((crumb.match(/<a href="[^"]*#city-[^"]*">([\s\S]*?)<\/a>/) || [])[1]);
  const here = txt((crumb.match(/<li aria-current="page">([\s\S]*?)<\/li>/) || [])[1]);
  const ST = Object.fromEntries(Object.entries(TR_STATE_NAMES));
  const near = [...((html.match(/<ul class="rtt-mp-near"[^>]*>([\s\S]*?)<\/ul>/) || [])[1] || "").matchAll(/<a href="([^"]+)"><b>([\s\S]*?)<\/b><span>([\s\S]*?)<\/span><\/a>/g)].map((m) => {
    const s = txt(m[3]), mi = (s.match(/(\d+)\s*mi\b/) || [])[1], pl = s.split(/\s*\u00b7\s*/)[0].replace(/, ([A-Z]{2})$/, (x, c) => `, ${ST[c] || c}`);
    return { href: m[1], name: txt(m[2]), place: pl, mi: mi ? +mi : null };
  }).slice(0, 5);
  if (!near.length) return null;
  // Christmas trains still running near the museum, the museum's own left out (its board is up the page)
  const own = new Set(((typeof MUSEUM_XMAS !== "undefined" && MUSEUM_XMAS[path] && MUSEUM_XMAS[path].rides) || []));
  const g = html.match(/"latitude":\s*(-?[\d.]+),\s*"longitude":\s*(-?[\d.]+)/), at = g ? { lat: +g[1], lng: +g[2] } : null;
  // Dec 9 2026: a MUSEUM_XMAS entry with no rides (Napa Valley Wine Train) lists no Christmas trains and no Christmas guides
  const noXm = typeof MUSEUM_XMAS !== "undefined" && MUSEUM_XMAS[path] && !MUSEUM_XMAS[path].rides.length;
  let xm = [];
  if (at && T && T.uniq && !noXm) xm = T.uniq.filter((t) => !own.has(t.id) && t.status !== "cancelled" && t.status !== "postponed" && t.page && trDayState(t, trLocal(t.tz).day) !== "ended")
    .map((t) => [t, trMiles(at, t)]).filter((x) => x[1] <= 120).sort((a, b) => a[1] - b[1]).slice(0, 3).map(([t, mi]) => {
      const d = trLocal(t.tz).day, n = trNextRun(t, d);
      return { href: t.page, name: trShortName(t).replace(/\bMagical\s+/g, ""), place: `${String(t.town || "").split(" to ")[0]}, ${trStateName(t)}`, mi: Math.round(mi), next: n && t.exact ? (n === d ? "Next train today" : `Next train ${trDateLong(n)}`) : trSpan(t) ? `Runs ${trSpan(t)}` : "", bk: trBk(t) };
    });
  const from = town || here || "here";
  const stop = (x) => `<li><span class="rtt-nx2__mi">${x.mi != null ? `${x.mi}<small> mi</small>` : ""}</span><a href="${E(x.href)}"><b>${E(x.name)}</b><span>${E(x.place)}</span></a></li>`;
  const guides = [stSlug && [`/museums/train-museums-${stSlug}`, `Every train museum in ${stName}`], !noXm && stSlug && [`${TR_HUB}/${stSlug}`, `Christmas train rides in ${stName}`], !noXm && stSlug && [`/christmas-events/${stSlug}`, `Christmas events for kids in ${stName}`], ["/train-museums", "Train museums in every state"]].filter(Boolean);
  const box = `<nav class="rtt-nx2" id="rtt-ns" aria-labelledby="rtt-nx2-h" data-ke-skip>`
    + `<h2 class="rtt-nx2__h" id="rtt-nx2-h">Next stops from ${E(from)}</h2>`
    + `<p class="rtt-nx2__p">More train museums down the line, nearest first. Distances are approximate.</p>`
    + `<ol class="rtt-nx2__line" role="list"><li class="rtt-nx2__here"><span class="rtt-nx2__mi"></span><p><b>${E(here || "This museum")}</b><span>You are here</span></p></li>${near.map(stop).join("")}</ol>`
    + (xm.length ? `<h3 class="rtt-nx2__h3">Christmas trains still running nearby</h3><ul class="rtt-nx2__xm" role="list">${xm.map((x) => `<li><a href="${E(x.href)}"><b>${E(x.name)}</b><span>${E(x.place)}, ${x.mi} mi${x.next ? `. ${E(x.next)}` : ""}</span>${x.bk ? `<em>Book instantly</em>` : ""}</a></li>`).join("")}</ul>` : "")
    + `<ul class="rtt-nx2__more" role="list">${guides.map(([h, t]) => `<li><a href="${E(h)}">${E(t)}</a></li>`).join("")}</ul>`
    + `<p class="rtt-nx2__teach"><a href="/for-educators">Teachers: 43 free lesson plans</a> from Pre-K to 5th grade, built on the picture book <i>Rally Takes the Train</i>, that take children from storytime to museums like these.</p>`
    + `</nav>`;
  let out = html.slice(0, si) + box + html.slice(se + 9);
  out = out.replace(/<!-- Teachers: free lesson plans[^>]*-->\s*<aside class="rte-teach"[\s\S]*?<\/aside>/, "");
  return out.replace("</head>", () => TR_NX2_CSS + "</head>");
}
var TR_NX2_CSS = `<style id="rtt-nx2-css">
.item-pagination{display:none!important}
.rtt-nx2{--ink:#2b2622;--paper:#fffaf1;--rule:#e7dccb;--mute:#6f6259;--coral:#b8443a;--night:#1b252d;box-sizing:border-box;max-width:720px;margin:40px auto 36px;padding:clamp(22px,4vw,34px);background:var(--paper);border:1px solid var(--rule);border-radius:10px;color:var(--ink);font-family:"Nunito",-apple-system,"Segoe UI",sans-serif;text-align:start}
.rtt-nx2 *{box-sizing:border-box}
.rtt-nx2 :is(h2,h3,p,ol,ul,li){margin:0!important;padding:0!important;letter-spacing:normal!important;text-transform:none!important}
.rtt-nx2 :is(ol,ul){list-style:none!important}.rtt-nx2 li::before,.rtt-nx2 li::marker{content:none!important}
.rtt-nx2 .rtt-nx2__h{font:600 clamp(24px,3.6vw,31px)/1.12 "Fraunces",Georgia,serif!important;letter-spacing:-.015em!important;color:var(--ink)!important;text-wrap:balance}
.rtt-nx2 .rtt-nx2__p{margin-top:8px!important;font-size:15px!important;line-height:1.5!important;color:var(--mute)!important}
.rtt-nx2 .rtt-nx2__line{position:relative;margin-top:22px!important}
.rtt-nx2__line::before{content:"";position:absolute;left:73px;top:14px;bottom:14px;width:4px;background:repeating-linear-gradient(180deg,var(--ink) 0 2px,transparent 2px 9px),linear-gradient(var(--ink),var(--ink)) center/2px 100% no-repeat;opacity:.85}
.rtt-nx2__line li{position:relative;display:grid;grid-template-columns:56px 34px minmax(0,1fr);align-items:center}
.rtt-nx2__line li::after{content:"";position:absolute;left:68px;top:50%;width:14px;height:14px;margin-top:-7px;border-radius:50%;background:var(--paper);border:3px solid var(--ink)}
.rtt-nx2__line li.rtt-nx2__here::after{background:var(--coral);border-color:var(--coral);box-shadow:0 0 0 4px rgba(184,68,58,.18)}
.rtt-nx2__mi{grid-column:1;text-align:right;font:600 21px/1 "Fraunces",Georgia,serif;font-variant-numeric:tabular-nums;color:var(--ink)}
.rtt-nx2__mi small{font:700 12px/1 "Nunito",sans-serif;color:var(--mute)}
.rtt-nx2__line li>a,.rtt-nx2__line li>p{grid-column:3;display:flex;flex-direction:column;gap:2px;padding:12px 12px!important;margin:2px 0!important;border-radius:6px;text-decoration:none!important;color:var(--ink)!important}
.rtt-nx2__line li>a:hover{background:#f4eadb}
.rtt-nx2__line b{font-size:16.5px;font-weight:800;line-height:1.3}
.rtt-nx2__line li>a b{text-decoration:underline;text-decoration-color:rgba(43,38,34,.25);text-underline-offset:3px}
.rtt-nx2__line li>a:hover b{text-decoration-color:currentColor}
.rtt-nx2__line span:not(.rtt-nx2__mi){font-size:14px;line-height:1.35;color:var(--mute)}
.rtt-nx2__here span:not(.rtt-nx2__mi){color:var(--coral)!important;font-weight:700}
.rtt-nx2 .rtt-nx2__h3{margin-top:28px!important;padding-top:22px!important;border-top:1px solid var(--rule);font:600 20px/1.2 "Fraunces",Georgia,serif!important;color:var(--ink)!important}
.rtt-nx2 .rtt-nx2__xm{display:grid;gap:8px;margin-top:14px!important}
.rtt-nx2__xm a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-items:center;padding:13px 15px;background:var(--night);border-radius:6px;color:#fff!important;text-decoration:none!important}
.rtt-nx2__xm a:hover{background:#26333d}
.rtt-nx2__xm b{grid-column:1;font-size:16px;font-weight:800;line-height:1.3}
.rtt-nx2__xm span{grid-column:1;font-size:14px;line-height:1.4;color:#c3ccd2}
.rtt-nx2__xm em{grid-column:2;grid-row:1/span 2;font-style:normal;font-size:12.5px;font-weight:800;padding:6px 9px;border-radius:4px;background:#ee7b6c;color:#1b1512;white-space:nowrap}
.rtt-nx2 .rtt-nx2__more{display:flex;flex-wrap:wrap;gap:8px;margin-top:26px!important;padding-top:22px!important;border-top:1px solid var(--rule)}
.rtt-nx2__more a{display:inline-flex;align-items:center;min-height:42px;padding:9px 14px;border:1.5px solid var(--ink);border-radius:6px;font-size:14.5px;font-weight:800;line-height:1.2;color:var(--ink)!important;text-decoration:none!important;background:#fff}
.rtt-nx2__more a:hover{background:var(--ink);color:#fff!important}
.rtt-nx2 .rtt-nx2__teach{margin-top:20px!important;font-size:14.5px!important;line-height:1.55!important;color:var(--mute)!important}
.rtt-nx2__teach a{color:var(--coral)!important;font-weight:800;text-decoration:underline!important;text-underline-offset:3px}
.rtt-nx2 a:focus-visible{outline:3px solid #f2b84b;outline-offset:2px}
@media (max-width:480px){.rtt-nx2__line li{grid-template-columns:44px 30px minmax(0,1fr)}.rtt-nx2__line::before{left:57px}.rtt-nx2__line li::after{left:52px}.rtt-nx2__mi{font-size:18px}}
</style>`;
var TR_MX_CSS = `<style id="rtt-mx-css">
.rtt-mx .rtt-tr-sr,.rtt-mxs .rtt-tr-sr{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important;border:0!important}
.rtt-mx{margin:18px 0 26px;padding:20px 18px 14px;border-radius:20px;background:#fbf3e6;border:2px solid #f2c14e}
.rtt-post .rtt-mx .rtt-mx__k{margin:0 0 4px!important;font:800 12px/1.4 "Nunito",sans-serif!important;letter-spacing:.08em;text-transform:uppercase;color:#b4441a!important}
.rtt-post .rtt-mx h2.rtt-mx__h{margin:0 0 12px!important;font:600 clamp(22px,4vw,28px)/1.2 "Fraunces",Georgia,serif!important;color:#2b2622!important}
.rtt-mx__list{list-style:none!important;margin:0!important;padding:0!important;display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}
.rtt-mx__c{display:flex;flex-direction:column;gap:2px;margin:0!important;padding:16px!important;border-radius:16px;background:#fff;border:1px solid #eadfcf}.rtt-mx__c::before{content:none!important}
.rtt-mx__c.is-bk{border:2px solid #f2c14e}
.rtt-post .rtt-mx .rtt-mx__n{margin:0!important;font:800 18px/1.3 "Nunito",sans-serif!important}.rtt-post .rtt-mx .rtt-mx__n a{color:#2b2622!important;text-decoration:none!important}
.rtt-post .rtt-mx .rtt-mx__w{margin:0!important;font:600 13.5px/1.4 "Nunito",sans-serif!important;color:#6b5d52!important}
.rtt-post .rtt-mx .rtt-mx__l{margin:4px 0 0!important;font:700 14.5px/1.45 "Nunito",sans-serif!important;color:#4a423c!important}.rtt-mx__l b.is-few,.rtt-mx__l b.is-sold{color:#a3171f}
.rtt-mx__go{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin-top:12px}
.rtt-mx__go a.rtt-bi,.rtt-mx__go button.rtt-so{flex:1 1 auto}
.rtt-post .rtt-mx a.rtt-mx__more{flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:46px;padding:0 18px;border-radius:999px;background:#fff;border:2px solid #2b2622;font:800 14.5px/1.25 "Nunito",sans-serif!important;color:#2b2622!important;text-decoration:none!important;text-align:center}
.rtt-post .rtt-mx a.rtt-mx__more:hover{background:#2b2622;color:#fff!important}.rtt-post .rtt-mx a.rtt-mx__more:focus-visible{outline:3px solid #172235;outline-offset:3px}
.rtt-post .rtt-mx a.rtt-mx__more--main{background:#172235;border-color:#172235;color:#fff!important}
.rtt-post .rtt-mx .rtt-mx__aff{margin:10px 2px 0!important;font:500 12px/1.4 "Nunito",sans-serif!important;color:#6b625b!important}
.rtt-post p.rtt-mx__was{margin-top:0}
@media (max-width:620px){.rtt-mx{margin-left:-4px;margin-right:-4px;padding:18px 14px 12px}.rtt-mx__go a.rtt-bi,.rtt-mx__go button.rtt-so{width:100%}.rtt-post .rtt-mx a.rtt-mx__more{width:100%;justify-content:center}}
.rtt-mxs{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;padding:10px 12px;padding-bottom:max(10px,env(safe-area-inset-bottom));pointer-events:none}
.rtt-mxs[hidden]{display:none}
.rtt-mxs__in{pointer-events:auto;display:flex;align-items:center;gap:12px;max-width:760px;margin:0 auto;padding:10px 10px 10px 18px;border-radius:999px;background:#172235;color:#fbf5ea;box-shadow:0 10px 30px rgba(11,18,32,.35)}
.rtt-mxs__t{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;font:500 12.5px/1.35 "Nunito",sans-serif}
.rtt-mxs__t b{font:800 15.5px/1.3 "Nunito",sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rtt-mxs__t span{opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rtt-mxs a.rtt-mxs__go{flex:none;margin:0!important}
.rtt-mxs a.rtt-mxs__dt{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 20px;border-radius:999px;background:#f2c14e;color:#172235!important;font:800 15px/1.2 "Nunito",sans-serif;text-decoration:none!important;white-space:nowrap}
.rtt-mxs a.rtt-mxs__dt:hover{background:#fff}@media (max-width:420px){.rtt-mxs__lg{display:none}}.rtt-mxs a.rtt-mxs__dt:focus-visible{outline:3px solid #fff;outline-offset:2px}
.rtt-mxs__x{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:#fbf5ea;font:400 26px/1 system-ui,sans-serif;cursor:pointer}
.rtt-mxs__x:focus-visible{outline:3px solid #f2c14e;outline-offset:1px}
html.rtt-mxs-on .rpl-bar,html.rtt-mxs-on .rtt-sb{display:none!important}
body:has(#fareharbor-lightframe.fareharbor-is-showing) .rtt-mxs{display:none!important}
@media (max-width:560px){.rtt-mxs{padding:8px 8px max(8px,env(safe-area-inset-bottom))}.rtt-mxs__in{border-radius:18px;padding:10px 6px 10px 14px;gap:8px}.rtt-mxs__t b{font-size:14.5px}.rtt-mxs a.rtt-mxs__go{padding:0 14px!important;font-size:14px!important}}
@media (prefers-reduced-motion:no-preference){.rtt-mxs:not([hidden]) .rtt-mxs__in{animation:rtt-mxs-in .25s ease-out}@keyframes rtt-mxs-in{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}}
</style>`;
// the ticket row's styles, click count and FareHarbor overlay, once, on any page that has a ticket row
function trBuyAssets(html) {
  if (!html || !(html.includes("data-buy-go") || html.includes("data-tr-alert"))) return html;
  let o = html;
  if (o.includes("data-tr-alert")) {
    if (!o.includes('id="rtt-tr-gate-css"')) o = o.replace("</head>", () => `<style id="rtt-tr-gate-css">${TR_GATE_CSS}</style></head>`);
    if (!o.includes('id="rtt-so-js"')) o = o.replace(/<\/body>/, () => trAlertJs() + "</body>");
  }
  if (!o.includes('id="rtt-buy-css"')) o = o.replace("</head>", () => TR_BUY_CSS + "</head>");
  if (!o.includes('id="rtt-buy-js"')) o = o.replace(/<\/body>/, () => TR_BUY_JS + "</body>");
  if (!o.includes('id="rtt-lf-js"')) o = o.replace(/<\/body>/, () => TR_LF + "</body>");
  if (!o.includes('id="rtt-adpop-js"')) o = o.replace(/<\/body>/, () => TR_ADPOP_JS + "</body>");
  return o;
}
// the loader for TR_HUB/adpop/<ride>.json: on a page that is not the ride's own page, a visitor whose ad click carried
// rtt_ride (kept for the session) gets that ride's checking popup; its own script decides whether to show it (ad
// visitors, once per ride per session). The popup's scripts are re-created so they run.
var TR_ADPOP_JS = `<script id="rtt-adpop-js">(function(){if(window.__rttAdPop)return;window.__rttAdPop=1;var ss=null;try{ss=window.sessionStorage}catch(e){}
function g(k){try{return ss&&ss.getItem(k)}catch(e){return null}}function s(k,v){try{ss&&ss.setItem(k,v)}catch(e){}}
var m=location.search.match(/[?&]rtt_ride=([a-z0-9-]{2,80})/);if(m)s("rtt-ad-ride",m[1]);var id=m?m[1]:g("rtt-ad-ride");if(!id)return;
var pg=document.querySelector("[data-tr-ride]");if(document.getElementById("rtt-cp")||pg&&pg.getAttribute("data-tr-ride")===id)return;
if(g("rtt-cp-"+id))return;if(!window.fetch)return;
fetch("/christmas-train-rides/adpop/"+id+".json",{credentials:"omit"}).then(function(r){return r.ok?r.json():null}).then(function(j){if(!j||!j.html||document.getElementById("rtt-cp"))return;
var d=document.createElement("div");d.innerHTML=j.html;[].slice.call(d.childNodes).forEach(function(n){if(n.nodeName==="SCRIPT"){var x=document.createElement("script");x.id=n.id;x.text=n.text;document.body.appendChild(x)}else document.body.appendChild(n)});
try{window.gtag&&gtag("event","ad_ride_popup_load",{ride:id,page_type:"landing_other"})}catch(e){}}).catch(function(){})})();</script>`;
// Dec 7 2026 (Matt: get tickets instantly from the city, state and hub pages): a "Book instantly" button beside each
// FareHarbor ride wherever a list names it. It is the referral booking link, so the FareHarbor overlay (TR_LF) opens it
// in place on wider screens and Rally's booking sheet on phones, and the commission tags travel with it. Not shown for a
// ride that is sold out, over, postponed or cancelled (the row's own link covers returned seats and next year)
function trBookBtn(t0, day, from, cls) {
  const ix = trState && trState.ix, t = t0 && t0.dup_of && ix && ix.byId ? ix.byId.get(t0.dup_of) || t0 : t0;
  if (!t || !t.fhdn || !t.book || t.status === "postponed" || t.status === "cancelled") return "";
  const s = trCmpState(t, day || trLocal(t.tz).day); if (s[2] === "ended" || s[2] === "sold") return "";
  return `<a class="rtt-bi${cls ? ` ${cls}` : ""}" href="${trEsc(t.book)}" target="_blank" rel="${trRel(t)}" data-tr-book data-ke-skip data-no-rbo data-buy-go="${from}" data-ride="${trEsc(t.id)}" data-name="${trEsc(trShortName(t).replace(/\bMagical\s+/g, ""))}${t.town ? ` (${trEsc(String(t.town).split(" to ")[0])})` : ""}"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>Book<span class="rtt-bi__x"> instantly</span><span class="rtt-tr-sr"> for ${trEsc(trShortName(t).replace(/\bMagical\s+/g, ""))}${t.town ? ` in ${trEsc(String(t.town).split(" to ")[0])}` : ""}</span></a>`;
}
// Dec 7 2026 (Matt: put the trains Rally earns on first): true when a ride gets the Book instantly button, and a stable
// reorder that moves those rides to the top of a list while keeping the list's own order within each group
export function trBk(t) { return !!trBookBtn(t, null, "x"); }
// Dec 7 2026 (Matt): a ride that is sold out for the season gets, in place of the ticket button, a button that opens the
// 2027 alert gate (same design as the ride page gate, TR_GATE_CSS): email and town, then a thank-you that points to
// the trains that still have seats. Not for a ride that is over, postponed or cancelled
function trSoldBtn(t0, day, from) {
  const ix = trState && trState.ix, t = t0 && t0.dup_of && ix && ix.byId ? ix.byId.get(t0.dup_of) || t0 : t0;
  if (!t || t.status === "postponed" || t.status === "cancelled") return "";
  const s = trCmpState(t, day || trLocal(t.tz).day); if (s[2] !== "sold") return "";
  return `<button type="button" class="rtt-so" data-ke-skip data-tr-alert="${from}" data-ride="${trEsc(t.id)}" data-name="${trEsc(trShortName(t))}" data-rr="${trEsc(String(t.railroad || "").replace(/\s*\(.*?\)/g, "").trim())}" data-town="${trEsc(String(t.town || "").split(" to ")[0])}" data-state="${trEsc(trStateName(t))}"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>Sold out for ${TR_YEAR} · Get ${TR_YEAR + 1} alerts<span class="rtt-tr-sr"> for ${trEsc(trShortName(t))}${t.town ? ` in ${trEsc(String(t.town).split(" to ")[0])}` : ""}</span></button>`;
}
function trBookOrAlert(t, day, from, cls) { return trBookBtn(t, day, from, cls) || trSoldBtn(t, day, from); }
function trBkFirst(arr, get) { const g = get || ((x) => x); return arr.map((x, i) => [x, i, trBk(g(x)) ? 0 : 1]).sort((a, b) => a[2] - b[2] || a[1] - b[1]).map((x) => x[0]); }
// Dec 7 2026: the ticket row on guide cards and the museum page strip (FareHarbor rides only: Rally earns on those)
function trBuyRow(t, day, k, from) {
  { const so = trSoldBtn(t, day, from); if (so) return `<div class="rtt-buy">${so}<a class="rtt-buy__more" href="${trEsc(t.page)}">Dates and seats</a></div>`; }
  if (!t.fhdn || !t.book || t.status === "postponed" || t.status === "cancelled") return "";
  const s = trCmpState(t, day); if (s[2] === "ended") return "";
  const fp = trFromPrice(t), sold = s[2] === "sold";
  return `<div class="rtt-buy"><a class="rtt-buy__go" href="${trEsc(t.book)}" target="_blank" rel="${trRel(t)}" data-tr-book data-ke-skip data-no-rbo data-buy-go="${from}" data-ride="${trEsc(t.id)}" data-name="${trEsc(trShortName(t))}${t.town ? ` (${trEsc(String(t.town).split(" to ")[0])})` : ""}">${sold ? "Check for returned seats" : fp ? `Get tickets, from ${trMoney(fp)}` : "Get tickets"}<span class="rtt-tr-sr"> for ${trEsc(trShortName(t))}${t.town ? ` in ${trEsc(String(t.town).split(" to ")[0])}` : ""} (opens in a new tab)</span></a><a class="rtt-buy__more" href="${trEsc(t.page)}">Dates and seats</a><p class="rtt-buy__aff">Sold by ${trEsc(t.railroad || "the railroad")} through FareHarbor. Rally may earn a commission.</p></div>`;
}
var TR_BUY_CSS = `<style id="rtt-buy-css">.rtt-buy .rtt-tr-sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}.rtt-buy a{position:relative}
.rtt-post .rtt-buy,.rtt-buy{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:0!important;padding:0 18px 16px}
.rtt-buy a.rtt-buy__go{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 22px;border-radius:999px;background:#c8102e;color:#fff!important;text-decoration:none!important;font:800 16px/1.2 "Nunito",sans-serif;box-shadow:0 4px 12px rgba(200,16,46,.25)}
.rtt-buy a.rtt-buy__more{font:800 14px/1.3 "Nunito",sans-serif;color:#2b2622!important;text-decoration:underline!important;text-underline-offset:3px;padding:10px 0}
.rtt-buy .rtt-buy__aff{flex:1 1 100%;margin:0!important;font:500 12px/1.4 "Nunito",sans-serif!important;color:#6b625b!important}
.rtt-buy a:focus-visible{outline:3px solid #b8322a;outline-offset:2px}
@media (max-width:640px){.rtt-buy a.rtt-buy__go{flex:1 1 100%}}
.rtt-bi .rtt-tr-sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}
a.rtt-bi{position:relative;box-sizing:border-box;max-width:100%;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:40px;padding:0 16px;border-radius:999px;background:#c8102e;color:#fff!important;text-decoration:none!important;font:800 14px/1.2 "Nunito",sans-serif!important;white-space:nowrap;box-shadow:0 3px 10px rgba(200,16,46,.22)}
button.rtt-so{position:relative;box-sizing:border-box;max-width:100%;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:40px;padding:0 16px;border-radius:999px;background:#172235;color:#fbf5ea;border:0;cursor:pointer;font:800 14px/1.2 "Nunito",sans-serif;white-space:nowrap;text-align:center}
button.rtt-so:hover{background:#0b1220}button.rtt-so:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}
.rtt-ride-cta button.rtt-so,.rtt-mt__cta button.rtt-so{min-height:46px;padding:0 20px;font-size:15px;margin:0 10px 10px 0}
.rtt-hx__rides li>button.rtt-so,.rtt-cx__st li>button.rtt-so{min-height:34px;padding:0 12px;font-size:13px;margin:4px 0 4px auto;white-space:normal}
@media (max-width:620px){.rtt-ride-cta button.rtt-so,.rtt-mt__cta button.rtt-so,.rtt-buy button.rtt-so{width:100%;white-space:normal}}
/* Dec 7 2026 (Matt: the button text could not be read in the hub's lists, whose link colour won): the buttons' own
   colours and sizes win everywhere (three-class selectors), every target is at least 44px tall (WCAG 2.5.5), and on a
   phone a list's button takes the full width under the ride's name */
a.rtt-bi.rtt-bi.rtt-bi,a.rtt-bi.rtt-bi.rtt-bi:visited,a.rtt-bi.rtt-bi.rtt-bi:hover{color:#fff!important;background:#c8102e!important;text-decoration:none!important;min-height:44px!important;font-family:"Nunito",sans-serif!important;font-weight:800!important;line-height:1.2!important;border:0!important}
a.rtt-bi.rtt-bi.rtt-bi:hover{background:#a50d26!important}
a.rtt-bi.rtt-bi.rtt-bi *,button.rtt-so.rtt-so.rtt-so *{color:inherit!important}
a.rtt-bi.rtt-bi.rtt-bi svg,button.rtt-so.rtt-so.rtt-so svg{flex:none;width:14px;height:14px}
button.rtt-so.rtt-so.rtt-so{color:#fff!important;background:#172235!important;min-height:44px!important;font-family:"Nunito",sans-serif!important;font-weight:800!important;line-height:1.2!important;letter-spacing:0!important;text-transform:none!important;border:0!important}
button.rtt-so.rtt-so.rtt-so:hover{background:#0b1220!important}
a.rtt-bi.rtt-bi.rtt-bi:focus-visible,button.rtt-so.rtt-so.rtt-so:focus-visible{outline:3px solid #172235!important;outline-offset:3px!important;box-shadow:0 0 0 6px #fff!important}
/* Dec 7 2026 (Matt: the button looked heavy in the hub's kind lists): in a list row the button is a compact pill on the
   right of the ride's name and town (a two-column row), 34px to look at with a 44px tap area around it */
.rtt-hx__rides li:has(>a.rtt-bi),.rtt-hx__rides li:has(>button.rtt-so){display:grid!important;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;row-gap:1px;align-items:center}
.rtt-hx__rides li:has(>a.rtt-bi)>*:not(.rtt-bi),.rtt-hx__rides li:has(>button.rtt-so)>*:not(.rtt-so){grid-column:1;overflow-wrap:normal;word-break:normal;min-width:0}
.rtt-hx__rides li>a.rtt-bi .rtt-bi__x,.rtt-cx__st li>a.rtt-bi .rtt-bi__x{display:none}
.rtt-hx__rides li>a.rtt-bi.rtt-bi.rtt-bi,.rtt-hx__rides li>button.rtt-so.rtt-so.rtt-so{grid-column:2;grid-row:1 / span 2;align-self:center}
.rtt-cx__st li:has(>a.rtt-bi),.rtt-cx__st li:has(>button.rtt-so){display:flex!important;flex-wrap:wrap;align-items:center;column-gap:6px}
.rtt-cx__st li>a.rtt-bi.rtt-bi.rtt-bi,.rtt-cx__st li>button.rtt-so.rtt-so.rtt-so{margin-left:auto!important}
.rtt-hx__rides li>a.rtt-bi.rtt-bi.rtt-bi,.rtt-cx__st li>a.rtt-bi.rtt-bi.rtt-bi,.rtt-hx__rides li>button.rtt-so.rtt-so.rtt-so,.rtt-cx__st li>button.rtt-so.rtt-so.rtt-so{min-height:34px!important;padding:0 12px!important;margin:4px 0!important;font-size:13px!important;gap:5px!important;box-shadow:none!important;white-space:nowrap!important}
.rtt-hx__rides li>a.rtt-bi.rtt-bi.rtt-bi::after,.rtt-cx__st li>a.rtt-bi.rtt-bi.rtt-bi::after,.rtt-hx__rides li>button.rtt-so.rtt-so.rtt-so::after,.rtt-cx__st li>button.rtt-so.rtt-so.rtt-so::after{content:"";position:absolute;inset:-5px -2px}
.rtt-hx__rides li>a.rtt-bi.rtt-bi.rtt-bi svg,.rtt-cx__st li>a.rtt-bi.rtt-bi.rtt-bi svg,.rtt-hx__rides li>button.rtt-so.rtt-so.rtt-so svg,.rtt-cx__st li>button.rtt-so.rtt-so.rtt-so svg{width:12px;height:12px}
@media (max-width:620px){.rtt-bn__c a.rtt-bi.rtt-bi.rtt-bi{min-height:48px!important}}
@media (forced-colors:active){a.rtt-bi.rtt-bi.rtt-bi,button.rtt-so.rtt-so.rtt-so{border:2px solid ButtonText!important}}
a.rtt-bi:hover{background:#a50d26}a.rtt-bi:focus-visible{outline:3px solid #b8322a;outline-offset:2px}
a.rtt-bi.rtt-bi--lg{min-height:46px;padding:0 20px;font-size:15px!important}
.rtt-tr__list li[data-bi],.rtt-tr__list li[data-so]{position:relative}.rtt-tr__list li[data-so]>a.rtt-tr__row{padding-bottom:66px!important}.rtt-tr__list li[data-so]>button.rtt-so{position:absolute;left:16px;bottom:14px;margin:0}.rtt-tr__list li[data-bi]>a.rtt-tr__row{border:2px solid #f2c14e!important;background:#fffcf3!important}.rtt-wkr[data-bk],.rtt-pe-ride[data-bk]{border:2px solid #f2c14e!important;background:#fffcf3!important}.rtt-bk__k{display:inline-flex;align-items:center;gap:5px;margin:0 0 6px!important;padding:3px 10px;border-radius:999px;background:#f2c14e;color:#172235!important;font:800 11.5px/1.3 "Nunito",sans-serif!important;letter-spacing:.04em;text-transform:uppercase}.rtt-tr__list li[data-bi]>a.rtt-tr__row{padding-bottom:66px!important}.rtt-tr__list li[data-bi]>a.rtt-bi{position:absolute;left:16px;bottom:14px;margin:0}
.rtt-hx__rides li>a.rtt-bi,.rtt-cx__st li>a.rtt-bi{min-height:34px;padding:0 12px;font-size:13px!important;margin:4px 0 4px auto}
.rtt-ride-cta a.rtt-bi,.rtt-mt__cta a.rtt-bi{margin:0 10px 10px 0}
.rtt-post .rtt-mt__cta a.rtt-bi+a.rtt-mt__go,.rtt-post .rtt-ride-cta a.rtt-bi+a.rtt-ride-cta__go,.rtt-post .rtt-mt__cta button.rtt-so+a.rtt-mt__go,.rtt-post .rtt-ride-cta button.rtt-so+a.rtt-ride-cta__go{background:#fff!important;color:#2b2622!important;border:2px solid #e3d5c3!important;box-shadow:none!important}
@media (max-width:620px){.rtt-ride-cta a.rtt-bi,.rtt-mt__cta a.rtt-bi{width:100%}}</style>`;
// one GA4 event per FareHarbor booking click (or middle click), and every FareHarbor link opens in a new tab, straight to
// FareHarbor: data-no-rbo keeps the site's outbound "Boarding pass" pop-up (rtt-site-v1.js on Squarespace) off it (Dec 8); the same
// script is exported as FH_TRACK for pages outside the trains layer (index.js adds it with the referral tags)
var TR_FH_TRACK = `<script id="rtt-lf-js">(function(){if(window.__rttFh)return;window.__rttFh=1;window.__rttLf=1;
var SEL='a[href*="fareharbor.com/embeds/book/"]';
function tab(a){if(a.getAttribute("target")!=="_blank")a.setAttribute("target","_blank");var r0=a.getAttribute("rel")||"",r=r0.split(/\\s+/);["noopener","sponsored"].forEach(function(x){if(r.indexOf(x)<0)r.push(x)});r=r.join(" ").trim();if(r!==r0)a.setAttribute("rel",r);if(!a.hasAttribute("data-ke-skip"))a.setAttribute("data-ke-skip","");if(!a.hasAttribute("data-no-rbo"))a.setAttribute("data-no-rbo","")}
function all(){[].forEach.call(document.querySelectorAll(SEL),tab)}
function from(a){return a.getAttribute("data-buy-go")||a.getAttribute("data-mx-go")||(a.hasAttribute("data-sb-go")?"sticky_bar":a.hasAttribute("data-tix-go")?"hero":a.hasAttribute("data-tixbox-go")?"tix_box":a.hasAttribute("data-seat-go")?"seat_card":a.hasAttribute("data-pk-go")?"picker":a.hasAttribute("data-md-go")?"photo_modal":a.hasAttribute("data-rtt-ba")?"book_ahead":"link")}
var last=0;function hit(e){var a=e.target.closest&&e.target.closest(SEL);if(!a)return;if(e.type==="auxclick"&&e.button!==1)return;tab(a);var n=Date.now();if(n-last<800)return;last=n;
var pg=document.querySelector("[data-tr-ride]"),R=document.querySelector("[data-pk]"),o={ride:a.getAttribute("data-ride")||(pg?pg.getAttribute("data-tr-ride"):""),item_name:(a.getAttribute("data-name")||(document.querySelector("h1")||{}).textContent||"").trim().slice(0,100),from:from(a),partner:((a.href.match(/fareharbor\\.com\\/embeds\\/book\\/([^/?#]+)/)||[])[1])||"",link_url:a.href.split("?")[0],page_path:location.pathname,transport_type:"beacon"};
if(a.getAttribute("data-seat"))o.seat=a.getAttribute("data-seat");if(R&&R.getAttribute("data-sel-d")){o.day=R.getAttribute("data-sel-d");o.time=R.getAttribute("data-sel-t")||""}
if(window.__rttCtx){var c=window.__rttCtx();for(var k in c)if(!(k in o))o[k]=c[k]}window.__rttFhClicked=1;try{window.gtag&&gtag("event","fareharbor_paid_click",o)}catch(x){}}
document.addEventListener("click",hit,true);document.addEventListener("auxclick",hit,true);
all();if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",all);
var q=0;try{new MutationObserver(function(ms){if(q)return;for(var i=0;i<ms.length;i++){var ad=ms[i].addedNodes;for(var j=0;j<ad.length;j++)if(ad[j].nodeType===1){q=(window.requestAnimationFrame||setTimeout)(function(){q=0;all()});return}}}).observe(document.documentElement,{childList:true,subtree:true})}catch(x){}})();</script>`;
var TR_BUY_JS = `<script id="rtt-buy-js">(function(){if(window.__rttBuy)return;window.__rttBuy=1;document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-buy-go]");if(a&&/fareharbor\\.com\\/embeds\\/book\\//.test(a.href||""))return;if(a)try{window.gtag&&gtag("event","train_ticket_click",{ride:a.getAttribute("data-ride"),from:a.getAttribute("data-buy-go")})}catch(x){}})})();</script>`;
// Dec 7 2026 (Matt: Search Console, 5,737 impressions at 0.7% on the A&M page): a railroad's museum page gets a strip of
// its Christmas trains with prices, next train and ticket buttons at the top of the post, and during the season a
// title and description that name the Christmas train with its dates and price (from the ride data)
function trMuseumLayer(html, path, T, day) {
  const rides = T.uniq.filter((t) => t.museum === path && t.status !== "cancelled" && t.status !== "postponed" && trCmpState(t, day)[2] !== "ended");
  if (!rides.length || html.includes('class="rtt-mu"')) return null;
  const card = (t) => { const s = trCmpState(t, day), nx = trUnEnt(trCmpNext(t, day).replace(/<small>[\s\S]*$/, "")), pr = trPrice(t);
    const line = [nx && !/^Ended/.test(nx) ? (/^(?:Through|Starts) /.test(nx) ? nx : `Next: ${nx}`) : "", pr, `<b class="is-${s[2]}">${trEsc(s[1])}</b>`].filter(Boolean).join(" · ");
    const buy = trBuyRow(t, day, "mu", "museum_strip") || `<div class="rtt-buy"><a class="rtt-buy__go" href="${trEsc(t.page)}">Dates and tickets</a></div>`;
    return `<li class="rtt-mu__c"><h3 class="rtt-mu__n"><a href="${trEsc(t.page)}">${trEsc(trShortName(t))}${t.town ? `<span>${trEsc(String(t.town).split(" to ")[0])}</span>` : ""}</a></h3><p class="rtt-mu__l">${line}</p>${buy}</li>`; };
  const strip = `<style id="rtt-mu-css">.rtt-mu{margin:0 0 26px;padding:18px 16px 6px;border-radius:20px;background:#fbf3e6;border:2px solid #f0dcc2}
.rtt-mu .rtt-mu__k{margin:0 0 2px!important;font:800 12px/1.3 "Nunito",sans-serif!important;letter-spacing:.1em;text-transform:uppercase;color:#b4441a!important}
.rtt-mu h2.rtt-mu__h{margin:0 0 10px!important;font:600 clamp(21px,3vw,25px)/1.2 "Fraunces",Georgia,serif!important;color:#2b2622!important}
.rtt-mu__list{list-style:none!important;margin:0!important;padding:0!important;display:grid;gap:10px}
.rtt-mu__c{margin:0!important;padding:14px 0 0!important;border-radius:16px;background:#fff;border:1px solid #eadfcf}.rtt-mu__c::before{content:none!important}
.rtt-mu h3.rtt-mu__n{margin:0 18px 2px!important;font:800 18px/1.3 "Nunito",sans-serif!important}.rtt-mu h3.rtt-mu__n a{color:#2b2622!important;text-decoration:none!important}.rtt-mu h3.rtt-mu__n span{display:block;font:600 13px/1.4 "Nunito",sans-serif;color:#6b5d52}
.rtt-mu .rtt-mu__l{margin:4px 18px 12px!important;font:700 14px/1.45 "Nunito",sans-serif!important;color:#4a423c!important}.rtt-mu__l b{color:#24553f}.rtt-mu__l b.is-sold,.rtt-mu__l b.is-few{color:#a3171f}</style>
<section class="rtt-mu" aria-labelledby="rtt-mu-h"><p class="rtt-mu__k">Christmas ${TR_YEAR}</p><h2 class="rtt-mu__h" id="rtt-mu-h">${rides.length > 1 ? `Christmas trains from this railroad` : `This railroad's Christmas train`}</h2><ul class="rtt-mu__list" role="list">${rides.map(card).join("")}</ul></section>`;
  let out = html.replace(/(<div class="blog-item-content e-content">)/, (m0) => m0 + strip);
  if (out === html) return null;
  out = trBuyAssets(out);
  // the season title: the railroad's name first (what people search), then its Christmas train
  const rr = String(rides[0].railroad || "").replace(/\s*\(.*?\)/g, "").trim(), fp = Math.min(...rides.map((t) => trFromPrice(t) || Infinity));
  const tn = rides.length === 1 ? trShortName(rides[0]) : String(trShortName(rides[0])).replace(/\s+(?:Pajama\s+)?Train$/i, "");
  const titles = [`${rr} ${TR_YEAR}: ${tn} & Train Tickets`, `${rr} ${TR_YEAR}: ${tn} Tickets`, `${rr}: ${tn} ${TR_YEAR}`, `${rr} ${TR_YEAR}: Christmas Train & Tickets`];
  const title = titles.find((x) => x.length <= 60);
  const bits = rides.map((t) => `${String(t.town || "").split(" to ")[0]} ${trSpan(t)}`).join("; ");
  const descs = [`${rr} Christmas trains ${TR_YEAR}: ${tn} from ${bits}${fp < Infinity ? `, from ${trMoney(fp)}` : ""}. Times, seats, fares and tips for families.`,
    `${rr} Christmas trains ${TR_YEAR}: ${bits}${fp < Infinity ? `, from ${trMoney(fp)}` : ""}. Times, seats and fares.`];
  const desc = descs.find((x) => x.length <= 158);
  if (title || desc) out = trSetMeta(out, { title: title || (/<title>([\s\S]*?)<\/title>/.exec(out) || [])[1] || "", desc: desc || (/<meta name="description" content="([^"]*)"/.exec(out) || [])[1] || "" });
  return out;
}
/* ---------- state guide, rebuilt (Dec 4 2026, Matt: "there is still some AI slop, and things we don't need, like the
   ornament products. Make it literally a new experience if you need to; I want it to be the most useful experience of
   all time") ----------
   The guide's article is rebuilt around one question, "which Christmas train should we do, and can we still get on it":
   the four numbers, the guide's own introduction, Rally's picks, then ONE list of every ride (filter, sort by soonest,
   price or distance, each ride folding open into its facts, an ad and the button to the most useful page), the map,
   the season planner, the city pages, things to do nearby, the reference drop-downs, the questions and the sources.
   Out: the departures table (the list is the board now), the shop's ornament and puzzle, the gift-guide banner, the
   printables and decorating rows, the "more for families" box, the Museum Verified box (the badge stays on each ride),
   the guide's group headings and their filler lines between rides, and the stale "as of November 2" ticket notes. */
function trNextDay(t, day) {
  if (t.exact && t.dates && t.dates.length) { const sold = new Set(t.sold_dates || []), left = t.dates.filter((d) => d >= day && !(d === day && trDayOver(t, d))); return (left.filter((d) => !sold.has(d))[0] || left[0] || ""); }
  if (trDayState(t, day) === "ended") return "";
  return t.start && t.start > day ? t.start : day;
}
var TR_GL2_CSS = `<style id="rtt-gl2-css">
.rtt-post .rtt-gl2{margin:28px 0 30px}
.rtt-post .rtt-gl2__h{margin:0 0 4px!important;font:600 clamp(24px,3.4vw,30px)/1.2 "Fraunces",Georgia,serif!important;color:#2b2622!important}
.rtt-post .rtt-gl2__sub{margin:0 0 12px!important;font:700 14px/1.5 "Nunito",sans-serif!important;color:#6b625b!important}
.rtt-post .rtt-gl2__sub b{color:#24553f}
.rtt-gl2__bar{margin:0 0 12px}
.rtt-gl2__f,.rtt-gl2__s{display:flex;gap:8px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:2px 0}
.rtt-gl2__f::-webkit-scrollbar,.rtt-gl2__s::-webkit-scrollbar{display:none}
@media (min-width:700px){.rtt-gl2__f,.rtt-gl2__s{flex-wrap:wrap;overflow:visible}}
.rtt-gl2__s{margin-top:8px;align-items:center}
.rtt-gl2__s>span{flex:none;font:800 12px/1 "Nunito",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#6b625b}
.rtt-gl2 button.rtt-gl2__c{flex:none;min-height:38px;padding:8px 14px;border-radius:999px;border:1.5px solid rgba(43,38,34,.16);background:#fff;color:#2b2622;font:800 13.5px/1.2 "Nunito",sans-serif;cursor:pointer;white-space:nowrap}
.rtt-gl2 button.rtt-gl2__c b{margin-left:4px;color:#b8443a}
.rtt-gl2 button.rtt-gl2__c[aria-pressed="true"]{background:#152033;border-color:#152033;color:#fff}.rtt-gl2 button.rtt-gl2__c[aria-pressed="true"] b{color:#f2c14e}
.rtt-post .rtt-gl2__n{margin:0 0 8px!important;font:700 13.5px/1.4 "Nunito",sans-serif!important;color:#6b625b!important}
.rtt-post .rtt-gl2__n:empty{display:none}
.rtt-gl2__list{display:grid;gap:10px}
.rtt-post .rtt-gl2__list section.rtt-pe-ride{margin:0!important}
.rtt-gl2__list section.rtt-pe-ride.is-hid{display:none}
.rtt-post .rtt-ra__mi{display:block;color:#b8443a;font-weight:800}.rtt-post .rtt-ra__mi:empty{display:none}
.rtt-post .rtt-gl2__fine{margin:10px 2px 0!important;font:600 12.5px/1.5 "Nunito",sans-serif!important;color:#6b625b!important}
.rtt-post .rtt-ra__body dl dt{margin-top:8px!important}
</style>`;
var TR_GL2_JS = `<script id="rtt-gl2-js">(function(){var r=document.getElementById("compare");if(!r||!r.classList.contains("rtt-gl2"))return;var L=r.querySelector(".rtt-gl2__list"),n=r.querySelector(".rtt-gl2__n");
var cards=[].slice.call(L.querySelectorAll("section.rtt-pe-ride"));cards.forEach(function(c,i){c._i=i});
function press(g,b){[].forEach.call(g.querySelectorAll("button"),function(x){x.setAttribute("aria-pressed",x===b?"true":"false")})}
function ev(a,p){try{window.gtag&&gtag("event",a,p)}catch(x){}}
r.querySelector(".rtt-gl2__f").addEventListener("click",function(e){var b=e.target.closest("button[data-f]");if(!b)return;press(this,b);var k=b.getAttribute("data-f"),s=0;
cards.forEach(function(c){var ok=k==="all"||(" "+c.getAttribute("data-f")+" ").indexOf(" "+k+" ")>=0;c.classList.toggle("is-hid",!ok);if(ok)s++});
n.textContent=k==="all"?"":s+" of "+cards.length+" rides";ev("train_list_filter",{filter:k})});
function km(a,b,c,d){var R=3958.8,p=Math.PI/180,x=Math.sin((c-a)*p/2),y=Math.sin((d-b)*p/2),h=x*x+Math.cos(a*p)*Math.cos(c*p)*y*y;return 2*R*Math.asin(Math.sqrt(h))}
function order(f){cards.slice().sort(f).forEach(function(c){L.appendChild(c)})}
function num(c,k){var v=c.getAttribute("data-"+k);return v===""||v==null?1e12:+v}
var S=r.querySelector(".rtt-gl2__s"),me=S.querySelector('[data-s="near"]');
function near(lat,lng,where){cards.forEach(function(c){var la=c.getAttribute("data-lat");c._d=la?km(lat,lng,+la,+c.getAttribute("data-lng")):1e9;var m=c.querySelector("[data-mi]");if(m)m.textContent=c._d<1e9?Math.max(1,Math.round(c._d))+" miles from "+(where||"you"):""});order(function(a,b){return a._d-b._d});me.textContent="Nearest to me";ev("train_list_sort",{key:"near",where:where?"ip":"gps"})}
function viaIp(){fetch("/christmas-train-rides/near.json",{credentials:"omit"}).then(function(x){return x.json()}).then(function(j){if(j&&j.lat!=null)near(j.lat,j.lng,j.where);else me.textContent="Location unavailable"}).catch(function(){me.textContent="Location unavailable"})}
S.addEventListener("click",function(e){var b=e.target.closest("button[data-s]");if(!b)return;press(S,b);var k=b.getAttribute("data-s");
if(k==="near"){b.textContent="Finding you…";if(navigator.geolocation)navigator.geolocation.getCurrentPosition(function(p){near(p.coords.latitude,p.coords.longitude,"")},viaIp,{timeout:8000,maximumAge:6e5});else viaIp();return}
function late(c){return c.getAttribute("data-late")==="1"?1:0}
if(k==="soon")order(function(a,b){return late(a)-late(b)||num(a,"next")-num(b,"next")||a._i-b._i});else if(k==="price")order(function(a,b){return late(a)-late(b)||num(a,"price")-num(b,"price")||a._i-b._i});else order(function(a,b){return a._i-b._i});ev("train_list_sort",{key:k})});
})();</script>`;
function trGuideRebuild(html, st, list, day, T) {
  const s0 = html.search(/<div class="rtt-post" id="rtt-post-christmas-train-ride-/); if (s0 < 0) return html;
  let e = trElEnd(html, s0); if (e < 0) return html;
  // the guide's later blocks (comments, font links, styles and scripts between them)
  for (let k = 0; k < 8; k++) { let i = e;
    for (let j = 0; j < 40; j++) { const w = /^\s*/.exec(html.slice(i, i + 200))[0].length; i += w; const r = html.slice(i, i + 12);
      let z = -1; if (r.startsWith("<!--")) z = html.indexOf("-->", i) + 3; else if (/^<link\b/i.test(r)) z = html.indexOf(">", i) + 1;
      else if (/^<style\b/i.test(r)) z = html.indexOf("</style>", i) + 8; else if (/^<script\b/i.test(r)) z = html.indexOf("</script>", i) + 9;
      if (z <= i) break; i = z; }
    if (!html.startsWith('<div class="rtt-post"', i)) break; const e2 = trElEnd(html, i); if (e2 < 0) break; e = e2; }
  let src = html.slice(s0, e);
  const get = (re) => { const m = re.exec(src); if (!m) return ""; const z = trElEnd(src, m.index); if (z < 0) return ""; const h = src.slice(m.index, z); src = src.slice(0, m.index) + src.slice(z); return h; };
  const all = (re) => { const out = []; for (let k = 0; k < 60; k++) { const h = get(re); if (!h) break; out.push(h); } return out; };
  const live = trHomeRides(list, T.byId), sn = TR_STATE_NAMES[list[0].st] || st;
  // the pieces that stay
  // the string of lights under the header comes out (Matt, Dec 4: "remove these ornaments")
  const lede = get(/<p class="rtt-post__lede"[^>]*>/);
  let hero = "", closing = "";
  { const m = /<section class="rtt-tr" id="rtt-tr-guide"[\s\S]*?<\/section>/.exec(src);
    if (m) { hero = m[0]; const after = src.slice(m.index + m[0].length); const c = /^(\s*(?:<style\b[^>]*>[^<]*<\/style>\s*)*)((?:<p>(?:(?!<\/?(?:div|section|h2|style)\b)[\s\S])*?<\/p>\s*){1,3})(?=<\/div>)/.exec(after); if (c) closing = c[2].trim(); } }
  // the summary keeps Rally's picks and the weekend button; its templated "Rally found N rides" paragraph (the tiles say
  // it), its filter chips and weekend list (the list below does both) and the state-line chips (the foot of the page) go
  hero = hero.replace(/ aria-labelledby="tr-top"/, ' aria-label="Rally\'s picks"')
    .replace(/<p class="rtt-tr__lede"[^>]*>[\s\S]*?<\/p>\s*/, "")
    .replace(/<h2 class="rtt-tr__h2" id="tr-top">[\s\S]*?<\/h2>\s*<div class="rtt-tr__chips"[^>]*>[\s\S]*?<\/div>\s*<p class="rtt-tr__note"[^>]*><\/p>\s*/, "")
    .replace(/<h2 class="rtt-tr__h2" id="tr-wk">[\s\S]*?<\/h2>\s*<ul class="rtt-tr__list"[^>]*>[\s\S]*?<\/ul>\s*/, "")
    .replace(/<h2 class="rtt-tr__h2" id="tr-line">[\s\S]*?<\/h2>\s*<div class="rtt-tr__chips">[\s\S]*?<\/div>\s*/, "")
    .replace(/<a class="rtt-tr__all rtt-tr__all--ghost"[\s\S]*?<\/a>\s*/, "")
    .replace(/<a class="rtt-tr__all" href=/, '<a class="rtt-tr__all" id="tr-wk" href=');
  const map = get(/<figure id="map" class="rtt-smap"[^>]*>/), planner = get(/<details class="rtt-fold rtt-fold--plan"[^>]*>/);
  let near = get(/<section class="rtt-wk__sec" id="near-cities"[^>]*>/); const dx = get(/<section class="rtt-dx"[^>]*>/);
  // the city pages: a heading and the links, without the sentence explaining them
  near = near.replace(/(<h2 class="rtt-wk__h2" id="tr-nc">)[^<]*(<\/h2>)/, "$1Coming from a big city?$2").replace(/<p class="rtt-wk__a">[\s\S]*?<\/p>/, "");
  const rideSecs = all(/<section class="rtt-pe-ride"[^>]*>/);
  // "which ride is closest to you" sections the guide left open become drop-downs like the other reference sections
  for (const m of [...src.matchAll(/<h2 id="(which-[\w-]+|[\w-]*closest[\w-]*)"[^>]*>[\s\S]*?<\/h2>/g)].reverse()) {
    if (/<summary class="rtt-fold__sum">\s*$/.test(src.slice(Math.max(0, m.index - 60), m.index))) continue;
    const rest = src.slice(m.index + m[0].length), z = trSecEnd(rest, /^<(?:section|figure|aside|details)\b|^<div class="rtt-/);
    if (!z) continue;
    src = src.slice(0, m.index) + trFold(m[1], m[0], rest.slice(0, z).trim()) + rest.slice(z);
  }
  const folds = all(/<details class="rtt-fold" data-fold="(?!sources|ride|planner)[^"]+"[^>]*>/);
  const faqH = get(/<h2 id="faq"[^>]*>/); let faq = get(/<div class="rtt-post__faq"[^>]*>/);
  let sources = ""; { const m = /<div class="rtt-post__box"[^>]*>(?=[\s\S]{0,400}?data-fold="sources")/.exec(src); if (m) { const z = trElEnd(src, m.index); sources = src.slice(m.index, z); } }
  // styles, scripts (the structured data among them) and font links stay; the old board's script goes with the board
  const assets = (src.match(/<style\b[^>]*>[\s\S]*?<\/style>|<script\b[^>]*>[\s\S]*?<\/script>|<link\b[^>]*>/g) || []).filter((a) => !/id="rtt-cmp-js"/.test(a)).join("\n");
  // the list: every ride, open first, then the soonest
  const bySec = new Map(); for (const h of rideSecs) { const id = (/data-tr="([^"]+)"/.exec(h) || [])[1], t0 = id && T.byId.get(id), t = t0 && t0.dup_of ? T.byId.get(t0.dup_of) || t0 : t0; if (t && !bySec.has(t.id)) bySec.set(t.id, h); }
  const rank = (t) => trCmpState(t, day)[0], wk = trWeekend(day);
  const rides = live.slice().sort((a, b) => (trBk(b) - trBk(a)) || rank(a) - rank(b) || (trNextDay(a, day) || "9").localeCompare(trNextDay(b, day) || "9"));
  const flags = (t) => [rank(t) <= 1 ? "open" : "", t.licensed ? "lic" : "", trRunsOn(t, wk).length ? "wk" : "", t.evening ? "eve" : "", t.steam ? "steam" : "", t.minutes && t.minutes <= 60 ? "short" : "", t.santa ? "santa" : ""].filter(Boolean).join(" ");
  const cards = rides.map((t) => {
    let h = bySec.get(t.id);
    if (!h) { // a ride the guide's text does not cover yet: a card from the data
      const id = `ride-${String(t.anchor || t.id).replace(/^ride-/, "")}`;
      h = trGuideRideAcc(`<section class="rtt-pe-ride" id="${trEsc(id)}" data-tr="${trEsc(t.id)}"><h3 id="${trEsc(id)}-h">${trEsc(trShortName(t))}</h3><div class="rtt-ride-tags">${trTags(t, day)}</div><p class="rtt-pe-ride__teaser">${trEsc(trClip(trLede(t) || "", 260))}</p>${trRideNear(t)}<div class="rtt-ride-cta"><a class="rtt-ride-cta__go" href="${trEsc(t.page)}" data-tr-go>See dates and prices<span aria-hidden="true"> →</span></a></div></section>`, T, day).replace(/<\/head>[\s\S]*$/, "");
      h = (/<section[\s\S]*<\/section>/.exec(h) || [""])[0]; if (!h) return "";
    }
    const fam = trFamily4(t), nx = trNextDay(t, day);
    h = h.replace(/^<section class="rtt-pe-ride"([^>]*)>/, (m, a) => `<section class="rtt-pe-ride"${a.replace(/\s(?:data-f|data-late|data-next|data-price|data-fam|data-lat|data-lng)="[^"]*"/g, "")} data-f="${flags(t)}" data-late="${rank(t) >= 2 ? 1 : 0}" data-next="${nx ? nx.replace(/-/g, "") : ""}" data-price="${t.free ? 0 : fam != null ? fam : t.price_low != null ? Math.round(t.price_low * 4 * 100) / 100 : ""}"${fam != null ? ` data-fam="${fam}"` : ""}${t.lat != null ? ` data-lat="${t.lat}" data-lng="${t.lng}"` : ""}>`);
    h = h.replace(/(<p class="rtt-ra__line">[\s\S]*?)(<\/p>)/, `$1<span class="rtt-ra__mi" data-mi></span>$2`);
    // the November ticket notes went stale; the line above says where tickets stand today
    h = h.replace(/<dt>Tickets<\/dt><dd>[\s\S]*?<\/dd>/, "");
    return h;
  }).join("");
  const n = rides.length, open = rides.filter((t) => rank(t) <= 1).length, ck = rides.map(trChecked).filter(Boolean).sort().pop();
  const cnt = (f) => rides.filter((t) => (" " + flags(t) + " ").includes(` ${f} `)).length;
  const chips = [["all", "All", n], ["open", "On sale", cnt("open")], ["wk", "This weekend", cnt("wk")], ["lic", "Polar Express", cnt("lic")], ["short", "An hour or less", cnt("short")], ["eve", "Evening", cnt("eve")], ["steam", "Steam", cnt("steam")]]
    .filter(([k, , c], i) => i === 0 || (c > 0 && c < n)).map(([k, l, c], i) => `<button type="button" class="rtt-gl2__c" data-f="${k}" aria-pressed="${i ? "false" : "true"}">${l}<b>${c}</b></button>`).join("");
  const listHtml = `<section class="rtt-gl2" id="compare" aria-labelledby="gl2-h"><h2 class="rtt-gl2__h" id="gl2-h">Every Christmas train in ${trEsc(sn)}</h2>
<p class="rtt-gl2__sub"><b>${open} of ${n}</b> still on sale${ck ? ` · checked ${trMonDay(ck)}` : ""}. Tap a ride for its dates, prices and tickets.</p>
<div class="rtt-gl2__bar"><div class="rtt-gl2__f" role="group" aria-label="Show">${chips}</div><div class="rtt-gl2__s" role="group" aria-label="Sort"><span>Sort</span><button type="button" class="rtt-gl2__c" data-s="best" aria-pressed="true">On sale first</button><button type="button" class="rtt-gl2__c" data-s="soon" aria-pressed="false">Soonest</button><button type="button" class="rtt-gl2__c" data-s="price" aria-pressed="false">Lowest for a family of four</button><button type="button" class="rtt-gl2__c" data-s="near" aria-pressed="false">Nearest to me</button></div></div>
<p class="rtt-gl2__n" aria-live="polite"></p>
<div class="rtt-gl2__list">${cards}</div>
<p class="rtt-gl2__fine">Prices are each railroad's own, before fees. Ticket status can change by the hour; each ride's page has its latest dates.</p></section>`;
  if (faq) faq = faq.replace(/^(<div class="rtt-post__faq"[^>]*>)([\s\S]*)(<\/div>)$/, (m, a, inner, z) => {
    const qs = inner.match(/<details>[\s\S]*?<\/details>/g) || []; if (qs.length <= 10 || inner.replace(/<details>[\s\S]*?<\/details>/g, "").trim()) return m;
    return `${a}${qs.slice(0, 8).join("")}<details class="rtt-gd__more"><summary>Show all ${qs.length} questions</summary>${qs.slice(8).join("")}</details>${z}`; });
  const body = [trGuideTiles(st, list, day, T), lede, closing, hero, listHtml, map, planner, near, dx, folds.join(""), faqH, faq, sources].filter(Boolean).join("\n");
  const id = (/^<div class="rtt-post" id="([^"]+)"/.exec(html.slice(s0)) || [])[1];
  let out = html.slice(0, s0) + `${assets}\n<div class="rtt-post" id="${id}" data-tr-rebuilt="1">${body}</div>` + html.slice(e);
  out = out.replace("</head>", TR_GD_CSS + TR_GL2_CSS + "</head>");
  // the jump bar follows the new order: the list is "All trains" (the separate "Compare" and "Rides" stops were the
  // table and the cards), then the map, things to do and the questions, in page order
  out = out.replace(/<nav class="rtt-jump"([^>]*)>([\s\S]*?)<\/nav>/, (m, a, inner) => {
    const links = [...inner.matchAll(/<a href="#([^"]+)">([^<]*)<\/a>/g)].map((x) => [x[1], x[2]]).filter(([id]) => !/^ride-/.test(id) && out.includes(`id="${id}"`))
      .map(([id, l]) => [id, id === "compare" ? "All trains" : l]);
    links.sort((x, y) => out.indexOf(`id="${x[0]}"`) - out.indexOf(`id="${y[0]}"`));
    return `<nav class="rtt-jump"${a}>${links.map(([id, l]) => `<a href="#${id}">${l}</a>`).join("")}</nav>`; });
  const b = out.lastIndexOf("</body>"); if (b > 0) out = out.slice(0, b) + TR_GL2_JS + out.slice(b);
  return out;
}
/* ---------- state guide design (Dec 4 2026, Matt: "fix the design of the state pages to be as good as the weekend, city
   and train pages, they are super ugly") ----------
   The guide had grown into a pile of panels in a dozen styles, with the same rides listed three times. It now reads like
   the city pages: the four numbers first, the summary and picks, the map, one compact board, the rides, the reference
   drop-downs, things to do, the gifts, the questions, and the sources last. Nothing is lost: the "at a glance" box becomes
   the four tiles, the contents list gives way to the jump bar, and the board's second set of picks (the summary already
   has picks) comes out. The FAQ shows eight questions and folds the rest (all of them stay in the FAQPage). */
function trGuideTiles(st, list, day, T) {
  const live = trHomeRides(list, T.byId), c = trCounts(live, day), sn = TR_STATE_NAMES[list[0].st] || st;
  const towns = new Set(live.map((t) => t.town).filter(Boolean)).size, open = live.filter((t) => trCmpState(t, day)[0] <= 1).length;
  const lic = live.filter((t) => t.licensed && trCmpState(t, day)[0] < 3);
  const fam = live.map((t) => [t, trFamily4(t)]).filter((x) => x[1] != null && trCmpState(x[0], day)[0] <= 1).sort((a, b) => a[1] - b[1])[0];
  const cheap = live.filter((t) => !t.free && t.price_low > 0 && trCmpState(t, day)[0] <= 1).sort((a, b) => a.price_low - b.price_low)[0];
  const tiles = [
    ["Christmas trains", `${live.length}<small>${towns > 1 ? `in ${towns} towns, ` : ""}${open} on sale</small>`],
    ["Polar Express", lic.length === 1 ? `${trEsc(lic[0].town || sn)}<small>the licensed ride</small>` : lic.length ? `${lic.length}<small>${trEsc(trJoin(lic.map((t) => t.town).filter(Boolean)))}</small>` : `None<small>in ${trEsc(sn)} this year</small>`],
    ["This weekend", `${c.weekend}<small>of ${live.length} running</small>`],
    fam ? ["Family of four", `${trMoney(fam[1])}<small>on ${trEsc(trShortName(fam[0]))}${fam[0].town && !trShortName(fam[0]).toLowerCase().includes(String(fam[0].town).toLowerCase()) ? ` in ${trEsc(fam[0].town)}` : ""}</small>`] : cheap ? ["Tickets from", `${trMoney(cheap.price_low)}<small>${trEsc(trShortName(cheap))}${cheap.town ? `, ${trEsc(cheap.town)}` : ""}</small>`] : null
  ].filter(Boolean);
  return `<dl class="rtt-gd__tiles">${tiles.map(([k, v]) => `<div><dt>${trEsc(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
}
var TR_GD_CSS = `<style id="rtt-gd-css">
/* anchors land below the sticky Christmas Live bar, the promo bar and the jump bar (about 150px on a phone) */
.rtt-post [id],.rtt-ag [id],.rtt-mt [id]{scroll-margin-top:160px}
svg.rtt-lights{display:none!important}
.rtt-post .rtt-gd__tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0 0 18px!important;padding:0!important}
@media (min-width:700px){.rtt-post .rtt-gd__tiles{grid-template-columns:repeat(4,minmax(0,1fr))}}
.rtt-gd__tiles>div{padding:14px 14px 12px;border-radius:16px;background:#152033;color:#fbf5ea}
.rtt-post .rtt-gd__tiles dt{margin:0!important;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f2c14e}
.rtt-post .rtt-gd__tiles dd{margin:4px 0 0!important;font:600 22px/1.1 "Fraunces",Georgia,serif;color:#fff;overflow-wrap:anywhere}
.rtt-post .rtt-gd__tiles dd small{display:block;margin-top:4px;font:600 13px/1.35 "Nunito",sans-serif;color:#c9d2e0}
.rtt-post.rtt-post.rtt-post .rtt-post__lede::first-letter{float:none!important;font:inherit!important;margin:0!important;color:inherit!important;line-height:inherit!important}
.rtt-post .rtt-post__lede{margin:6px 0 22px!important}
/* one look for the side panels */
.rtt-post .rtt-mv,.rtt-post .rtt-gf,.rtt-post .rtt-free,.rtt-post .rtt-route-more,.rtt-post .rtt-post__box,.rtt-post a.rtt-decor-row{box-sizing:border-box;margin:26px 0!important;border:1.5px solid #eadfce!important;border-radius:20px!important;background:#fffdf9!important;box-shadow:none!important;color:#2b2622!important}
.rtt-post .rtt-gf{background:#fffdf9!important;padding:22px 20px!important}.rtt-post .rtt-gf::before,.rtt-post .rtt-gf::after,.rtt-post .rtt-gf__bow{display:none!important}
.rtt-post .rtt-gf .rtt-gf__h{color:#2b2622!important}.rtt-post .rtt-gf .rtt-gf__p{color:#4a423c!important}.rtt-post .rtt-gf .rtt-gf__eb{color:#b8443a!important}
.rtt-post .rtt-free{border-style:solid!important}
.rtt-post a.rtt-decor-row{padding:18px 20px!important;border-left-width:1.5px!important}
/* the board: compact rows at every width, like the city pages (the guide column is narrow even on a laptop, where the
   seven-column table squeezed "Santa" into a letter a line) */
.rtt-post .rtt-cmp thead,.rtt-post .rtt-cmp colgroup{display:none}
.rtt-post .rtt-cmp table,.rtt-post .rtt-cmp tbody,.rtt-post .rtt-cmp tbody th,.rtt-post .rtt-cmp tbody td{display:block}
.rtt-post .rtt-cmp tbody tr{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 14px;padding:12px 16px;border-top:1px solid #ffffff14}
.rtt-post .rtt-cmp tbody tr.is-hid{display:none}
.rtt-post .rtt-cmp tbody th,.rtt-post .rtt-cmp tbody td{padding:0}
.rtt-post .rtt-cmp tbody th{grid-column:1;grid-row:1}
.rtt-post .rtt-cmp tbody td::before{display:none}
.rtt-post .rtt-cmp tbody td[data-l="Price"]{grid-column:2;grid-row:1;text-align:right}
.rtt-post .rtt-cmp tbody td[data-l="Price"] .rtt-cmp__fam{max-width:130px;margin-left:auto}
.rtt-post .rtt-cmp tbody td[data-l="Next train"]{grid-column:1;grid-row:2}
.rtt-post .rtt-cmp tbody td[data-l="Next train"] small{display:inline;margin-left:6px}
.rtt-post .rtt-cmp tbody td[data-l="Tickets"]{grid-column:2;grid-row:2;text-align:right}
.rtt-post .rtt-cmp tbody td[data-l="Length"],.rtt-post .rtt-cmp tbody td[data-l="Santa"],.rtt-post .rtt-cmp tbody td[data-l="Good to know"]{display:none}
.rtt-post .rtt-cmp tbody th small{display:inline;margin-left:6px}
.rtt-tr .rtt-tr__who b{display:block;min-width:0;margin:0 0 2px}
/* rides: the card art lives on each ride's own page; here the name, tags, summary and button carry the card */
.rtt-post .rtt-pe-ride .rtt-ride-ph{display:none!important}
/* the box headings read like every other panel's eyebrow */
.rtt-post .rtt-route-more>p:first-child,.rtt-post .rtt-post__box-k{margin:0 0 8px!important;font:800 12.5px/1.35 "Nunito",sans-serif!important;letter-spacing:.14em!important;text-transform:uppercase;color:#b8443a!important}
.rtt-post .rtt-route-more,.rtt-post .rtt-post__box{padding:20px!important}
/* the "Remove ads for $1" house card that the site's ad script puts above the guide (Matt, Dec 4: "remove the $1 card") */
.rtt-post>.rtt-house-ad,.rtt-post>.rtt-ad--ftop.rtt-ha-in{display:none!important}
/* Squarespace's tag line under the post */
.blog-item-wrapper .blog-meta-item--tags{display:none!important}
/* the rest of the questions */
.rtt-post details.rtt-gd__more{margin:0!important;padding:0!important;border:0!important;background:none!important}
.rtt-post details.rtt-gd__more>summary{display:flex;justify-content:center;align-items:center;gap:8px;margin:14px 0 0;min-height:46px;padding:11px 16px;border-radius:14px;background:#152033;color:#fff;font:800 14.5px/1.25 "Nunito",sans-serif;cursor:pointer;list-style:none}
.rtt-post details.rtt-gd__more>summary::-webkit-details-marker{display:none}
.rtt-post details.rtt-gd__more[open]>summary{display:none}
</style>`;
// Dec 4 2026 (Matt: "the breadcrumbs on all the state pages are wrong and it is using Squarespace tabs and not the Rally
// on the train header"): the state guide opens like the city guides and the train pages. Squarespace's blog header (the
// "Holiday Train Rides" category tab, the post date, the author line) becomes the Rally night header: the breadcrumb
// first, an "Updated ... · N Christmas trains" line, the same single H1 with the year in gold, Christmas Live, and the
// train scene. The breadcrumb that sat inside the article moves up into it, so the page has one.
var TR_GH_CSS = `<style id="rtt-gh-css">
.blog-item-top-wrapper.rtt-gh{position:relative;overflow:hidden;box-sizing:border-box;margin:8px auto 18px;padding:18px clamp(18px,4vw,36px) calc(var(--gh-scene,120px) + 14px);max-width:var(--gh-max,1040px);border-radius:24px;background:radial-gradient(120% 100% at 50% 0%,#22324a 0%,#152033 72%);color:#fbf5ea;text-align:left}
.blog-item-top-wrapper.rtt-gh{margin-bottom:18px!important}.rtt-gh>nav.rtt-tr__bc{order:1!important}.rtt-gh>.rtt-gh__eb{order:2!important}.rtt-gh>.blog-item-title,.rtt-gh>h1{order:3!important}.rtt-gh>.rtt-gh__live{order:4!important}
.rtt-gh .rtt-tr__bc{position:relative;z-index:2;margin:0 0 10px!important;color:#a9b4c6}
.rtt-gh .rtt-tr__bc a{color:#f2c14e!important}.rtt-gh .rtt-tr__bc span{color:#c9d2e0}
.rtt-gh__eb{position:relative;z-index:2;margin:0 0 8px!important;font:800 12px/1.4 "Nunito",sans-serif!important;letter-spacing:.14em;text-transform:uppercase;color:#f2c14e!important}
.rtt-gh .blog-item-title{position:relative;z-index:2}
.rtt-gh h1.entry-title{margin:0!important;font:600 clamp(30px,5.6vw,52px)/1.08 "Fraunces",Georgia,serif!important;letter-spacing:-.01em!important;color:#fff!important;text-align:left!important;text-transform:none!important}
.rtt-gh h1.entry-title em{font-style:italic;color:#f2c14e}
.rtt-gh__sub{position:relative;z-index:2;margin:10px 0 0!important;max-width:60ch;font:500 16px/1.5 "Nunito",sans-serif!important;color:#c9d2e0!important}
.rtt-post a.rtt-gh__live,a.rtt-gh__live{position:relative;z-index:2;display:inline-flex;align-items:center;gap:10px;margin:14px 0 0;min-height:42px;padding:0 16px 0 12px;border-radius:999px;background:#ffffff14;border:1px solid #ffffff2e;color:#fff!important;font:700 14px/1.2 "Nunito",sans-serif;text-decoration:none!important}
a.rtt-gh__live:hover{background:#ffffff24}
.rtt-gh__dot{width:9px;height:9px;border-radius:50%;background:#ff5a4d;box-shadow:0 0 0 0 rgba(255,90,77,.7);animation:rtt-gh-p 2s infinite}
a.rtt-gh__live b{color:#f2c14e}
@keyframes rtt-gh-p{0%{box-shadow:0 0 0 0 rgba(255,90,77,.7)}70%,100%{box-shadow:0 0 0 9px rgba(255,90,77,0)}}
.rtt-gh .xn-scene{position:absolute;left:0;right:0;bottom:-1px;z-index:0;display:block;width:100%;height:var(--gh-scene,120px);pointer-events:none}
@media (max-width:640px){.blog-item-top-wrapper.rtt-gh{--gh-scene:92px;margin:4px 0 14px;border-radius:20px;padding-top:14px}.rtt-gh .rtt-tr__bc{font-size:12.5px}}
@media (prefers-reduced-motion:reduce){.rtt-gh__dot{animation:none}}
@media print{.blog-item-top-wrapper.rtt-gh{background:none;color:#000;padding:0}.rtt-gh .xn-scene,a.rtt-gh__live{display:none}.rtt-gh h1.entry-title{color:#000!important}}
</style>`;
function trGuideTop(html, st, list, day) {
  if (html.includes('class="blog-item-top-wrapper rtt-gh"')) return html;
  const s0 = html.indexOf('<div class="blog-item-top-wrapper"'); const blk = trBlock(html, s0, "div"); if (!blk) return html;
  const top = html.slice(blk[0], blk[1]);
  const h = /<h1\b([^>]*)>([\s\S]*?)<\/h1>/.exec(top); if (!h) return html;
  const sn = TR_STATE_NAMES[list[0].st] || st, c = trCounts(list, day);
  // the breadcrumb inside the article (one per page): moved up, not copied
  let out = html, bc = "";
  const bs = out.indexOf('<nav class="rtt-tr__bc"', blk[1]);
  if (bs > 0) { const be = out.indexOf("</nav>", bs); if (be > 0) { bc = out.slice(bs, be + 6); out = out.slice(0, bs) + out.slice(be + 6); } }
  if (!bc) bc = `<nav class="rtt-tr__bc" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="${TR_HUB}">Christmas Train Rides</a><span aria-hidden="true">/</span><span aria-current="page">${trEsc(sn)}</span></nav>`;
  else bc = bc.replace(/<span>([^<]*)<\/span><\/nav>$/, '<span aria-current="page">$1</span></nav>');
  const ck = list.map(trChecked).filter(Boolean).sort().pop() || day;
  const title = /</.test(h[2]) ? h[2] : trEsc(h[2]).replace(/\(?\b(20\d\d)\b\)?/, (m) => `<em>${m}</em>`);
  const wk = c.weekend, live = `<a class="rtt-gh__live" href="${TR_LIVE_PATH}"><span class="rtt-gh__dot" aria-hidden="true"></span><span><b>Live on Christmas Eve:</b> watch Rally's train go around the world</span></a>`;
  const hero = `<div class="blog-item-top-wrapper rtt-gh">${bc}<p class="rtt-gh__eb">Updated ${trEsc(trDateLong(ck).replace(/^[A-Za-z]+, /, ""))}, ${TR_YEAR} · ${trPlural(c.trains, "Christmas train")}${wk ? ` · ${wk} this weekend` : ""}</p><div class="blog-item-title"><h1${h[1]}>${title}</h1></div>${live}${TR_NIGHT_SCENE}</div>`;
  out = out.slice(0, blk[0]) + hero + out.slice(blk[1]);
  out = out.replace("</head>", TR_GH_CSS + "</head>");
  // Dec 9 2026 (Matt: "this search functionality in the hero section of every state page so they can just search, click
  // train and book. prioritize instant book and fareharbor"): the train search, partner rides first (trainsheet.js)
  try { const all = st === "By state", open = list.filter((t) => !t.sold_out && trDayState(t, trLocal(t.tz).day) !== "ended");
    out = trSheetHero(out, { st: all ? "" : list[0].st, sn: all ? "" : sn, nbk: open.filter((t) => trBk(t)).length, nwk: wk }); } catch (e) { console.log("guide search", e && e.message); }
  return out;
}

/* ---------- the ticket gate: the event pages' "Next stop" gate, about Christmas train alerts (Dec 2 2026, Matt) ---------- */
// Same design as the gate on verified event pages (.rvg, "Next stop: friscosquare.com"): night sky with falling snow, the
// Rally seal, email and city, one coral button that continues to the railroad, a skip link, and a thank-you screen
// that opens the tickets. Copy is about Christmas train alerts. The ticket links carry data-ke-skip so the site-wide
// link gate never opens on top of this one. Leads: same Zapier hook as every Rally form, list christmas-train-alerts,
// source "train ride ticket gate", with the ride, railroad, state, town and the day and time picked.
// Readers already unlocked (ke-unlocked-v1) or who skipped this visit go straight to the railroad.
var TR_GATE_CSS = `.rvg *, .rvg ::before, .rvg ::after{box-sizing:border-box;}.rvg{position:fixed;inset:0px;z-index:100000;display:grid;place-items:center;padding:16px;background:rgba(11, 19, 40, 0.62);backdrop-filter:blur(3px);opacity:0;transition:opacity 0.2s;}.rvg.on{opacity:1;}.rvg[hidden]{display:none;}.rvg__c{position:relative;width:min(460px, 100%);max-height:calc(-32px + 100vh);overflow:auto;scrollbar-width:none;border-radius:26px;background:rgb(255, 253, 248);box-shadow:rgba(11, 19, 40, 0.8) 0px 40px 80px -30px;font-family:Nunito, -apple-system, sans-serif;color:rgb(43, 38, 34);transform:translateY(14px) scale(0.98);transition:transform 0.25s cubic-bezier(0.2, 0.85, 0.3, 1.15);}.rvg.on .rvg__c{transform:none;}.rvg__sky{position:relative;height:118px;border-radius:26px 26px 0px 0px;overflow:hidden;background:radial-gradient(1.4px 1.4px at 10% 22%, rgb(255, 255, 255) 50%, transparent 52%), radial-gradient(1px 1px at 24% 60%, rgb(255, 255, 255) 50%, transparent 52%), radial-gradient(1.6px 1.6px at 41% 18%, rgb(255, 233, 168) 50%, transparent 52%), radial-gradient(1px 1px at 58% 44%, rgb(255, 255, 255) 50%, transparent 52%), radial-gradient(1.4px 1.4px at 72% 14%, rgb(255, 255, 255) 50%, transparent 52%), radial-gradient(1px 1px at 88% 52%, rgb(255, 255, 255) 50%, transparent 52%), linear-gradient(rgb(11, 19, 40), rgb(23, 34, 53) 55%, rgb(44, 67, 104));}.rvg__sky::after{content:"";position:absolute;left:-10%;right:-10%;bottom:-46px;height:80px;border-radius:50%;background:rgb(255, 253, 248);}.rvg__sky i{position:absolute;width:3px;height:3px;border-radius:50%;background:rgb(255, 255, 255);opacity:0.8;animation:rvg-fall 6s linear 1 forwards;}.rvg__seal{position:absolute;left:50%;top:40px;z-index:2;width:104px;margin-left:-52px;filter:drop-shadow(rgba(23, 34, 53, 0.35) 0px 10px 14px);}.rvg__x{position:absolute;top:12px;right:12px;z-index:3;width:36px;height:36px;border:0px;border-radius:50%;background:rgba(255, 255, 255, 0.14);color:rgb(255, 255, 255);font:400 24px / 1 sans-serif;cursor:pointer;}.rvg__x:hover{background:rgba(255, 255, 255, 0.26);}.rvg__b{padding:46px 26px 22px;text-align:center;}.rvg__k{margin:0px 0px 6px;font-size:12px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:rgb(168, 61, 51);}.rvg__h{margin:0px 0px 8px;font-family:Fraunces, Georgia, serif;font-weight:600;font-size:26px;line-height:1.15;color:rgb(43, 38, 34);}.rvg__p{margin:0px 0px 16px;font-size:16px;line-height:1.5;color:rgb(95, 86, 80);}.rvg form{display:grid;gap:10px;text-align:left;}.rvg label.rvg__l{font-size:13px;font-weight:800;color:rgb(43, 38, 34);margin-bottom:-4px;}.rvg input[type="email"], .rvg input[type="text"]{width:100%;padding:13px 14px;border:1.5px solid rgb(231, 201, 181);border-radius:14px;background:rgb(255, 255, 255);font:600 16px Nunito, sans-serif;color:rgb(43, 38, 34);}.rvg input:focus{outline:rgba(238, 123, 108, 0.45) solid 3px;outline-offset:1px;border-color:rgb(238, 123, 108);}.rvg__go{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;margin-top:4px;padding:15px 18px;border:0px;border-radius:999px;background:rgb(238, 123, 108);color:rgb(43, 38, 34);font:800 17px Nunito, sans-serif;cursor:pointer;box-shadow:rgba(238, 123, 108, 0.95) 0px 12px 26px -14px;transition:background 0.15s, transform 0.15s;}.rvg__go:hover{background:rgb(224, 102, 91);transform:translateY(-1px);}.rvg__go[disabled]{opacity:0.7;cursor:default;}.rvg__go svg{width:20px;height:20px;}.rvg__err{min-height:0px;margin:0px;color:rgb(168, 61, 51);font-size:14px;font-weight:700;}.rvg__fine{margin:6px 0px 0px;font-size:12.5px;line-height:1.45;color:rgb(122, 111, 104);text-align:center;}.rvg__fine a{color:rgb(168, 61, 51);}.rvg__skip{display:block;margin:12px auto 0px;border:0px;background:none;color:rgb(95, 86, 80);font:700 14px Nunito, sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer;}.rvg__ok{display:none;}.rvg.done .rvg__ask{display:none;}.rvg.done .rvg__ok{display:block;}.rvg__ok a.rvg__go{text-decoration:none;}@keyframes rvg-fall{0%{transform:translateY(-10px)}100%{transform:translateY(130px)}}@media (prefers-reduced-motion:reduce){.rvg,.rvg__c{transition:none}.rvg__sky i{animation:none}}`;
var TR_GATE_SEAL = "https://images.squarespace-cdn.com/content/6219161966192064132104f7/54ecfe13-584a-4a3d-bbeb-8bad727ce1a8/Rally+Takes+The+Train+Christmas.png?format=300w";
// Dec 14 2026: the 40 and 56 pixel seals on the ride page load the 100 pixel file (the 300 one is 82 KB)
var TR_SEAL_SM = TR_GATE_SEAL.replace("format=300w", "format=100w");
// Dec 7 2026 (Matt): the 2027 alert gate for a sold-out ride, opened from its button in a list (trSoldBtn). Same design
// and lead hook as the ticket gate; list christmas-train-alerts, source "sold out 2027 alert gate", with the ride
function trAlertJs() {
  const J = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
  return `<script id="rtt-so-js">(function(){if(window.__rttSo)return;window.__rttSo=1;var SEAL=${J(TR_GATE_SEAL)},HOOK="https://hooks.zapier.com/hooks/catch/29219243/49kh13v/",Y=${TR_YEAR},T0=Date.now();
function ga(n,p){try{window.gtag&&gtag("event",n,p||{})}catch(e){}}
function esc(s){return String(s||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var gate=null,M={},lastF=null;
function build(){gate=document.createElement("div");gate.className="rvg";gate.hidden=true;gate.setAttribute("data-ke-skip","");
gate.innerHTML='<div class="rvg__c" role="dialog" aria-modal="true" aria-labelledby="rso-h"><div class="rvg__sky" aria-hidden="true"></div><button type="button" class="rvg__x" aria-label="Close">&times;</button><img class="rvg__seal" src="'+SEAL+'" alt="" style="border-radius:50%">'+
'<div class="rvg__b"><div class="rvg__ask"><p class="rvg__k">Sold out for '+Y+'</p><h2 class="rvg__h" id="rso-h"></h2><p class="rvg__p"></p>'+
'<form novalidate><label class="rvg__l" for="rso-e">Your email</label><input id="rso-e" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required>'+
'<label class="rvg__l" for="rso-c">Your town</label><input id="rso-c" type="text" autocomplete="address-level2">'+
'<p class="rvg__err" role="alert"></p><button type="submit" class="rvg__go"><span>Email me when '+(Y+1)+' tickets go on sale</span></button>'+
'<p class="rvg__fine">Free. One email when '+(Y+1)+' tickets open, plus returned seats this season. Unsubscribe anytime. <a href="/privacy" target="_blank" rel="noopener">Privacy policy</a></p></form></div>'+
'<div class="rvg__ok" role="status"><p class="rvg__k">You’re on the list</p><h2 class="rvg__h">We’ll email you first</h2><p class="rvg__p"></p><a class="rvg__go" href="/christmas-train-rides#book-now"><span>See Christmas trains you can still book</span></a></div></div></div>';
var sky=gate.querySelector(".rvg__sky");for(var i=0;i<18;i++){var f=document.createElement("i");f.style.left=Math.random()*100+"%";f.style.top=(-Math.random()*20)+"px";f.style.animationDuration=(4+Math.random()*5)+"s";f.style.animationDelay=(-Math.random()*6)+"s";f.style.width=f.style.height=(2+Math.random()*2.5)+"px";sky.appendChild(f)}
document.body.appendChild(gate);
gate.querySelector(".rvg__x").addEventListener("click",function(){close("x")});
gate.addEventListener("click",function(e){if(e.target===gate)close("backdrop")});
gate.addEventListener("keydown",function(e){if(e.key==="Escape"){close("escape");return}if(e.key!=="Tab")return;var f=[].filter.call(gate.querySelectorAll("input,button,a[href]"),function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
gate.querySelector("form").addEventListener("submit",submit);
gate.querySelector(".rvg__ok .rvg__go").addEventListener("click",function(){ga("train_alert_more",{ride:M.ride_id})})}
function open(b){if(!gate)build();lastF=b;M={ride_id:b.getAttribute("data-ride")||"",ride:b.getAttribute("data-name")||"",railroad:b.getAttribute("data-rr")||"",town:b.getAttribute("data-town")||"",state:b.getAttribute("data-state")||"",from:b.getAttribute("data-tr-alert")||""};
gate.classList.remove("done");gate.querySelector("#rso-h").textContent="Get "+M.ride+" "+(Y+1)+" ticket alerts";
gate.querySelector(".rvg__ask .rvg__p").textContent=M.ride+(M.town?" in "+M.town:"")+" is sold out for "+Y+". We’ll email you the moment "+(Y+1)+" tickets go on sale"+(M.railroad?" at "+M.railroad:"")+", and if returned seats come back this season.";
gate.querySelector(".rvg__ok .rvg__p").textContent="We’ll email you as soon as "+M.ride+" "+(Y+1)+" tickets go on sale. These Christmas trains still have seats this year.";
var c=gate.querySelector("#rso-c");if(c&&!c.value)c.value=M.town;var g=gate.querySelector(".rvg__ask .rvg__go");g.disabled=false;g.querySelector("span").textContent="Email me when "+(Y+1)+" tickets go on sale";
gate.hidden=false;requestAnimationFrame(function(){gate.classList.add("on")});document.documentElement.style.overflow="hidden";setTimeout(function(){var i=gate.querySelector("#rso-e");if(i)i.focus()},80);ga("train_soldout_gate_open",{ride:M.ride_id,from:M.from})}
function close(m){if(!gate)return;ga("train_soldout_gate_close",{ride:M.ride_id,method:m});gate.classList.remove("on");setTimeout(function(){gate.hidden=true},200);document.documentElement.style.overflow="";try{lastF&&lastF.focus()}catch(e){}}
function submit(e){e.preventDefault();var f=e.target,em=f.querySelector("#rso-e"),ci=f.querySelector("#rso-c"),er=f.querySelector(".rvg__err"),bt=f.querySelector(".rvg__go"),v=(em.value||"").trim();
if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v)){er.textContent="Please enter a valid email address.";em.setAttribute("aria-invalid","true");em.focus();return}
em.removeAttribute("aria-invalid");er.textContent="";bt.disabled=true;bt.querySelector("span").textContent="One moment…";var cv=(ci&&ci.value||"").trim(),b=null;
try{b=window.__keGeo?window.__keGeo.payload({email:v,city:cv,lang:"en",country:"US",state:M.state,source:"sold out 2027 alert gate",list:"christmas-train-alerts",event:location.href.split("#")[0],friend:false}):null}catch(x){b=null}
if(!b){b=new URLSearchParams();b.set("email",v);b.set("city",cv);b.set("lang","en");b.set("country","US");b.set("page",location.pathname);b.set("page_url",location.href.split("#")[0]);b.set("submitted_at",new Date().toISOString())}
b.set("list","christmas-train-alerts");b.set("source","sold out 2027 alert gate");b.set("subscribe","christmas-train-alerts");b.set("gate_version","tr-so-1");b.set("page_type","train_list");b.set("alert","next_season_on_sale");b.set("season",String(Y+1));for(var k in M)b.set(k,M[k]);b.set("ms",String(Date.now()-T0));
var first=true;try{first=!localStorage.getItem("rta-sub-v1")}catch(x){}
var fired=false;function done(){if(fired)return;fired=true;try{localStorage.setItem("ke-unlocked-v1","email");localStorage.setItem("rta-sub-v1","1")}catch(x){}try{document.cookie="ke-unlocked-v1=email;path=/;max-age=31536000;SameSite=Lax"}catch(x){}
ga("train_alert_signup",{ride:M.ride_id,from:M.from,alert:"next_season",value:1,currency:"USD"});if(first)ga("generate_lead",{lead_source:"train_soldout_gate",value:1,currency:"USD"});
gate.classList.add("done");setTimeout(function(){var go=gate.querySelector(".rvg__ok .rvg__go");go&&go.focus()},60)}
try{fetch(HOOK,{method:"POST",mode:"no-cors",body:b,keepalive:true}).then(done,done)}catch(x){done()}setTimeout(done,2500)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-tr-alert]");if(!b)return;e.preventDefault();open(b)});
})();</script>`;
}
function trGate(t) {
  // Dec 4 2026 (Matt): a ride with Rally's FareHarbor referral link goes straight to checkout, no email step. Every other
  // link out of a ride page (the railroad's site, a ticket page, a source) opens this gate, the same one as the event
  // pages, never the old site-wide prompt; Google Maps directions open straight away
  const meta = { ride_id: t.id, ride: trShortName(t), railroad: t.railroad || "", state: trStateName(t), town: t.town || "" };
  const J = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
  return `<style id="rtt-tr-gate-css">${TR_GATE_CSS}</style><script id="rtt-tr-gate-js">(function(){var M=${J(meta)},SEAL=${J(TR_GATE_SEAL)},HOOK="https://hooks.zapier.com/hooks/catch/29219243/49kh13v/",KEY="ke-unlocked-v1",SEL='[data-tr-ride] a[href^="http"]:not([href*="rallytakesthetrain.com"]):not([href*="asn=fhdn"]):not([href*="google.com/maps"]),.rtt-sb a[data-sb-go]:not([href*="asn=fhdn"])',SKIP='[data-tr-ride] a[href^="http"]:not([href*="rallytakesthetrain.com"]),.rtt-sb a[data-sb-go]',T0=Date.now();
function ga(n,p){try{window.gtag&&gtag("event",n,Object.assign({ride:M.ride_id},p||{}))}catch(e){}}
function unlocked(){var sk=null;try{sk=sessionStorage.getItem("ke-skip")}catch(e){}var v=null;try{v=localStorage.getItem(KEY)}catch(e){}return!!v||!!sk||/(?:^|; )ke-unlocked-v1=/.test(document.cookie)||document.documentElement.getAttribute("data-ke-gate")==="off"}
function host(u){try{return new URL(u).hostname.replace(/^www\\./,"")}catch(e){return u}}
function pick(){var R=document.querySelector("[data-pk]"),d=R&&R.querySelector('.rtt-pk__day[aria-checked="true"]'),t=R&&R.querySelector('.rtt-pk__time[aria-checked="true"]');return{day:d?d.getAttribute("data-d"):"",time:t?t.getAttribute("data-hm"):""}}
function esc(s){return String(s||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function skipKe(){[].forEach.call(document.querySelectorAll(SKIP),function(a){a.setAttribute("data-ke-skip","")})}skipKe();document.addEventListener("DOMContentLoaded",skipKe);
var gate=null,pend=null,lastF=null,ARW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
function build(){gate=document.createElement("div");gate.className="rvg";gate.hidden=true;gate.setAttribute("data-ke-skip","");gate.setAttribute("data-tr-gate","");
gate.innerHTML='<div class="rvg__c" role="dialog" aria-modal="true" aria-labelledby="rvg-h"><div class="rvg__sky" aria-hidden="true"></div><button type="button" class="rvg__x" aria-label="Close">&times;</button><img class="rvg__seal" src="'+SEAL+'" alt="" style="border-radius:50%">'+
'<div class="rvg__b"><div class="rvg__ask"><p class="rvg__k"></p><h2 class="rvg__h" id="rvg-h">Get Christmas train alerts</h2><p class="rvg__p"></p>'+
'<form novalidate><label class="rvg__l" for="rvg-e">Your email</label><input id="rvg-e" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required>'+
'<label class="rvg__l" for="rvg-c">Your town</label><input id="rvg-c" type="text" autocomplete="address-level2" value="'+esc(M.town)+'">'+
'<p class="rvg__err" role="alert"></p><button type="submit" class="rvg__go"><span></span>'+ARW+'</button>'+
'<p class="rvg__fine">Free. Christmas train alerts until Christmas, and you can unsubscribe anytime. <a href="/privacy" target="_blank" rel="noopener">Privacy policy</a></p></form>'+
'<button type="button" class="rvg__skip">No thanks, just open the tickets</button></div>'+
'<div class="rvg__ok" role="status"><p class="rvg__k">You’re on the list</p><h2 class="rvg__h">Merry Christmas from Rally</h2><p class="rvg__p">We’ll email you when Christmas trains near you add departures or release seats. Every link on Rally Takes the Train is now open on this device.</p><a class="rvg__go" target="_blank" rel="noopener"><span></span>'+ARW+'</a></div></div></div>';
var sky=gate.querySelector(".rvg__sky");for(var i=0;i<18;i++){var f=document.createElement("i");f.style.left=Math.random()*100+"%";f.style.top=(-Math.random()*20)+"px";f.style.animationDuration=(4+Math.random()*5)+"s";f.style.animationDelay=(-Math.random()*6)+"s";f.style.width=f.style.height=(2+Math.random()*2.5)+"px";sky.appendChild(f)}
document.body.appendChild(gate);
gate.querySelector(".rvg__x").addEventListener("click",function(){ga("train_gate_close",{method:"x"});closeG()});
gate.addEventListener("click",function(e){if(e.target===gate){ga("train_gate_close",{method:"backdrop"});closeG()}});
gate.addEventListener("keydown",function(e){if(e.key==="Escape"){ga("train_gate_close",{method:"escape"});closeG();return}if(e.key!=="Tab")return;var f=[].filter.call(gate.querySelectorAll("input,button,a[href]"),function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
gate.querySelector(".rvg__skip").addEventListener("click",function(){ga("train_gate_skip",{});try{sessionStorage.setItem("ke-skip","1")}catch(e){}var h=pend;closeG();if(h){var w=window.open(h,"_blank");if(w){try{w.opener=null}catch(x){}}else location.href=h}});
gate.querySelector("form").addEventListener("submit",submitG)}
function openG(href){if(!gate)build();pend=href;lastF=document.activeElement;var h=host(href),org=M.railroad||h;
gate.classList.remove("done");gate.querySelector(".rvg__ask .rvg__k").textContent="Next stop: "+h;
gate.querySelector(".rvg__ask .rvg__p").textContent="Christmas trains sell out fast. Get free alerts when railroads add departures or release returned seats, and first notice when 2027 tickets go on sale. Then we’ll open "+h+".";
gate.querySelector(".rvg__ask .rvg__go span").textContent="Continue to "+org+" tickets";
var g=gate.querySelector(".rvg__go");g.disabled=false;
gate.hidden=false;requestAnimationFrame(function(){gate.classList.add("on")});document.documentElement.style.overflow="hidden";
setTimeout(function(){var i=gate.querySelector("#rvg-e");if(i)i.focus()},80);var p=pick();ga("train_gate_open",{link:h,day:p.day,time:p.time})}
function closeG(){if(!gate)return;gate.classList.remove("on");setTimeout(function(){gate.hidden=true},200);document.documentElement.style.overflow="";try{lastF&&lastF.focus()}catch(e){}}
function submitG(e){e.preventDefault();var f=e.target,em=f.querySelector("#rvg-e"),ci=f.querySelector("#rvg-c"),er=f.querySelector(".rvg__err"),bt=f.querySelector(".rvg__go"),v=(em.value||"").trim();
if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v)){er.textContent="Please enter a valid email address.";em.setAttribute("aria-invalid","true");em.focus();return}
em.removeAttribute("aria-invalid");er.textContent="";bt.disabled=true;bt.querySelector("span").textContent="One moment…";
var cv=(ci&&ci.value||"").trim(),p=pick(),b=null;
try{b=window.__keGeo?window.__keGeo.payload({email:v,city:cv,lang:"en",country:"US",state:M.state,source:"train ride ticket gate",list:"christmas-train-alerts",event:pend||"",friend:false}):null}catch(x){b=null}
if(!b){b=new URLSearchParams();b.set("email",v);b.set("city",cv);b.set("lang","en");b.set("country","US");b.set("page",location.pathname);b.set("page_url",location.href.split("#")[0]);b.set("event_link",pend||"");b.set("submitted_at",new Date().toISOString());var q=new URLSearchParams(location.search);["utm_source","utm_medium","utm_campaign","utm_term","utm_content","gclid","fbclid"].forEach(function(k){if(q.get(k))b.set(k,q.get(k))})}
b.set("list","christmas-train-alerts");b.set("source","train ride ticket gate");b.set("subscribe","christmas-train-alerts");b.set("gate_version","tr-rvg-1");b.set("page_type","train_ride");for(var k in M)b.set(k,M[k]);b.set("picked_day",p.day);b.set("picked_time",p.time);b.set("ms",String(Date.now()-T0));
var first=true;try{first=!localStorage.getItem("rta-sub-v1")}catch(x){}
var fired=false;function done(){if(fired)return;fired=true;
try{localStorage.setItem(KEY,"email");localStorage.setItem("rta-sub-v1","1")}catch(x){}try{document.cookie=KEY+"=email;path=/;max-age=31536000;SameSite=Lax"}catch(x){}
try{document.dispatchEvent(new CustomEvent("ke:unlocked",{detail:"email"}))}catch(x){}
ga("train_alert_signup",{day:p.day,time:p.time,value:1,currency:"USD"});if(first)ga("generate_lead",{lead_source:"train_ticket_gate",value:1,currency:"USD"});
var ok=gate.querySelector(".rvg__ok"),go=ok.querySelector("a");go.href=pend;go.querySelector("span").textContent="Open "+(M.railroad?M.railroad+" tickets":host(pend));
go.addEventListener("click",function(){ga("train_gate_continue",{});setTimeout(closeG,150)},{once:true});
gate.classList.add("done");setTimeout(function(){go.focus()},60)}
try{fetch(HOOK,{method:"POST",mode:"no-cors",body:b,keepalive:true}).then(done,done)}catch(x){done()}setTimeout(done,2500)}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest(SEL);if(!a||e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||unlocked())return;e.preventDefault();e.stopPropagation();openG(a.href)},true);
})();</script>`;
}

/* ---------- "Pick your Christmas train": choose a day, then a departure, then go to the railroad's tickets ---------- */
// Server-rendered and complete without script (the first open day is chosen and its departures listed); the script
// lets the reader switch days and departures, keeps the choice in the button and a bar on phones, and counts clicks.
// Rally does not sell tickets: the button opens the railroad's own ticket page with the chosen day and time named.
var TR_PK_CSS = `<style id="rtt-pk-css">.rtt-pk{margin:18px 0 26px;padding:20px 18px 18px;border-radius:22px;background:#fff;border:2px solid #f0dcc2;box-shadow:0 10px 30px rgba(59,36,18,.08)}
.rtt-pk__eb{margin:0 0 2px!important;font:800 12px/1.3 "Nunito",sans-serif!important;letter-spacing:.1em;text-transform:uppercase;color:#b4441a}
.rtt-pk .rtt-pk__h{margin:0 0 4px!important;font:800 26px/1.2 "Fraunces",Georgia,serif!important;color:#2b2622}
.rtt-pk__sub{margin:0 0 14px!important;font:500 15px/1.5 "Nunito",sans-serif!important;color:#6b5d52}
.rtt-pk__lbl{display:flex;align-items:center;gap:8px;margin:10px 0 8px;font:800 14px/1.3 "Nunito",sans-serif;color:#2b2622}
.rtt-pk__lbl i{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#2f5d46;color:#fff;font:800 13px/1 "Nunito",sans-serif;font-style:normal}
.rtt-pk__days{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;margin:0 -2px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}
.rtt-pk__day{flex:0 0 auto;min-width:74px;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;gap:1px;padding:9px 10px;border-radius:14px;border:2px solid #eadfcf;background:#fbf8f2;color:#2b2622;cursor:pointer;font:700 13px/1.25 "Nunito",sans-serif;transition:border-color .15s,background .15s,transform .15s}
.rtt-pk__day b{font:800 12px/1.2 "Nunito",sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#8a6a55}
.rtt-pk__day span{font:800 17px/1.2 "Nunito",sans-serif}
.rtt-pk__day em{font:600 11px/1.2 "Nunito",sans-serif;font-style:normal;color:#6b5d52}
.rtt-pk__day:hover{border-color:#e9b98a;transform:translateY(-1px)}
.rtt-pk__day[aria-checked="true"]{border-color:#2f5d46;background:#eaf4ee}
.rtt-pk__day[aria-checked="true"] b,.rtt-pk__day[aria-checked="true"] em{color:#2f5d46}
.rtt-pk__day:disabled{opacity:.45;cursor:not-allowed;text-decoration:line-through}
.rtt-pk__times{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}
.rtt-pk__time{padding:11px 8px;border-radius:12px;border:2px solid #eadfcf;background:#fff;color:#2b2622;cursor:pointer;font:800 15px/1.2 "Nunito",sans-serif;text-align:center}
.rtt-pk__time:hover{border-color:#e9b98a}
.rtt-pk__time[aria-checked="true"]{border-color:#2f5d46;background:#2f5d46;color:#fff}
.rtt-pk__time:disabled{opacity:.4;cursor:not-allowed;text-decoration:line-through}
.rtt-pk__time small{display:inline-block;width:100%;font:700 11px/1.2 "Nunito",sans-serif;text-decoration:none}
.rtt-pk__chk{margin:-8px 0 14px!important;font:500 13px/1.45 "Nunito",sans-serif!important;color:#6b5d52}
.rtt-pk__go{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:16px;padding-top:14px;border-top:1px dashed #eadfcf}
.rtt-pk__sum{flex:1 1 220px;margin:0!important;font:600 15px/1.4 "Nunito",sans-serif!important;color:#2b2622}
.rtt-pk__sum b{font-weight:800}
.rtt-pk__sum small{display:block;font-size:13px;color:#6b5d52}
a.rtt-pk__btn{flex:0 0 auto;display:inline-flex;align-items:center;gap:8px;padding:14px 22px;border-radius:999px;background:#c8102e;color:#fff!important;text-decoration:none!important;font:800 16px/1.2 "Nunito",sans-serif;box-shadow:0 6px 16px rgba(200,16,46,.28);transition:transform .15s,box-shadow .15s}
a.rtt-pk__btn:hover{transform:translateY(-1px);box-shadow:0 10px 22px rgba(200,16,46,.32)}
.rtt-pk__more{flex:1 1 100%;display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:420px}.rtt-pk__more .rtt-shm,.rtt-pk__more .rtt-pk__msg{grid-column:1/-1}
.rtt-pk__sec{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:0 10px;white-space:nowrap;border-radius:999px;border:2px solid #e2d3c0;background:#fff;color:#2b2622;cursor:pointer;font:800 14px/1.2 "Nunito",sans-serif}
.rtt-pk__sec:hover{border-color:#c9b39a}.rtt-pk__sec:disabled{opacity:.5;cursor:not-allowed}.rtt-pk__sec:focus-visible{outline:3px solid #b8322a;outline-offset:2px}
.rtt-pk__msg{flex:1 1 100%;margin:0!important;font:600 13px/1.4 "Nunito",sans-serif!important;color:#2f5d46}.rtt-pk__msg:empty{display:none}
.rtt-pk__note{flex:1 1 100%;margin:0!important;font:500 12px/1.45 "Nunito",sans-serif!important;color:#6b5d52}
@media (max-width:640px){.rtt-pk{padding:16px 14px}.rtt-pk .rtt-pk__h{font-size:22px!important}}
</style>`;
var TR_PK_JS = `<script id="rtt-pk-js">(function(){var R=document.querySelector("[data-pk]");if(!R)return;
var days=[].slice.call(R.querySelectorAll(".rtt-pk__day")),box=R.querySelector(".rtt-pk__times"),go=R.querySelector("[data-pk-go]"),sum=R.querySelector("[data-pk-sum]"),bar=document.querySelector("[data-sb]"),bt=bar&&bar.querySelector("[data-pk-bar]"),ride=R.getAttribute("data-ride"),sel={d:null,t:null};
function lab(b){return b.getAttribute("data-label")}
function tm(hm){var p=hm.split(":"),h=+p[0],m=p[1],pm=h>=12;h=h%12||12;return h+(m!=="00"?":"+m:"")+(pm?" pm":" am")}
function rove(g){if(!g)return;var bs=[].slice.call(g.querySelectorAll("[role=radio]")),on=bs.filter(function(b){return b.getAttribute("aria-checked")==="true"&&!b.disabled})[0]||bs.filter(function(b){return !b.disabled})[0];bs.forEach(function(b){b.tabIndex=b===on?0:-1})}
function show(){rove(days[0]&&days[0].closest("[role=radiogroup]"));rove(box);var dl=sel.d?lab(sel.d):"",txt=dl+(sel.t?" at "+tm(sel.t):"");sum.innerHTML=sel.d?("Your train: <b>"+txt+"</b><small>"+(sel.t?"Choose this day and time on the railroad's page.":"Now pick a departure.")+"</small>"):"Pick a day to see its departures.";
bt=document.querySelector("[data-sb] [data-pk-bar]");if(bt&&sel.t){bt.textContent="Your train: "+txt}R.setAttribute("data-sel-d",sel.d?sel.d.getAttribute("data-d"):"");R.setAttribute("data-sel-t",sel.t||"");R.setAttribute("data-sel-label",sel.t?txt:"");if(sel.shared&&sel.t){sum.innerHTML="Shared with you: <b>"+txt+"</b><small>This is the train you were sent. Get tickets on the railroad&rsquo;s page.</small>"}}
function times(b){var ts=(b.getAttribute("data-t")||"").split(",").filter(Boolean),past=(b.getAttribute("data-past")||"").split(","),full=(b.getAttribute("data-full")||"").split(","),was=(b.getAttribute("data-was")||"").split(","),wl=R.getAttribute("data-was-l")||"";box.innerHTML="";sel.t=null;
if(!ts.length){box.innerHTML='<p class="rtt-pk__note">This day has no fixed departures listed. Check the railroad\\'s calendar.</p>';show();return}
ts.forEach(function(hm){var x=document.createElement("button");x.type="button";x.className="rtt-pk__time";x.setAttribute("role","radio");x.setAttribute("aria-checked","false");x.textContent=tm(hm);x.setAttribute("data-hm",hm);if(past.indexOf(hm)>-1){x.disabled=true;x.title="Already left"}else if(full.indexOf(hm)>-1){x.disabled=true;x.innerHTML=tm(hm)+"<small>Full</small>"}else if(was.indexOf(hm)>-1){x.innerHTML=tm(hm)+"<small>Full "+wl+"</small>"}box.appendChild(x)});show()}
function day(b,user){days.forEach(function(x){x.setAttribute("aria-checked",x===b?"true":"false")});sel.d=b;times(b);if(user)try{window.gtag&&gtag("event","train_pick_day",{ride:ride,day:b.getAttribute("data-d")})}catch(e){}}
R.addEventListener("click",function(e){var d=e.target.closest(".rtt-pk__day");if(d&&!d.disabled){day(d,1);return}
var t=e.target.closest(".rtt-pk__time");if(t&&!t.disabled){[].forEach.call(box.children,function(x){x.setAttribute("aria-checked",x===t?"true":"false")});sel.t=t.getAttribute("data-hm");show();try{window.gtag&&gtag("event","train_pick_time",{ride:ride,day:sel.d.getAttribute("data-d"),time:sel.t})}catch(e2){}}});
R.addEventListener("keydown",function(e){var b=e.target.closest&&e.target.closest("[role=radio]");if(!b)return;var g=b.closest("[role=radiogroup]"),bs=[].slice.call(g.querySelectorAll("[role=radio]")).filter(function(x){return !x.disabled}),i=bs.indexOf(b),k=e.key,n=null;if(k==="ArrowRight"||k==="ArrowDown")n=bs[(i+1)%bs.length];else if(k==="ArrowLeft"||k==="ArrowUp")n=bs[(i-1+bs.length)%bs.length];else if(k==="Home")n=bs[0];else if(k==="End")n=bs[bs.length-1];if(!n)return;e.preventDefault();n.click();var f=g===box?box.querySelector('[aria-checked="true"]'):n;(f||n).focus()});
document.addEventListener("click",function(e){var a=e.target.closest("[data-pk-go],[data-pk-bar-go]");if(a&&!/fareharbor\\.com\\/embeds\\/book\\//.test(a.href||""))try{window.gtag&&gtag("event","train_ticket_click",{ride:ride,day:sel.d?sel.d.getAttribute("data-d"):"",time:sel.t||"",from:a.hasAttribute("data-pk-bar-go")?"bar":"picker"})}catch(e3){}});
var first=R.querySelector('.rtt-pk__day[aria-checked="true"]');if(first){sel.d=first;times(first)}
try{var Q=new URLSearchParams(location.search),qd=(Q.get("d")||"").replace(/[^0-9-]/g,""),qt=(Q.get("t")||"").replace(/[^0-9:]/g,""),db=qd&&R.querySelector('.rtt-pk__day[data-d="'+qd+'"]');if(db&&!db.disabled){day(db,0);var tb=qt&&box.querySelector('[data-hm="'+qt+'"]');if(tb&&!tb.disabled){[].forEach.call(box.children,function(x){x.setAttribute("aria-checked",x===tb?"true":"false")});sel.t=qt;sel.shared=1;show()}}}catch(e){}})();</script>`;
function trPicker(t, byDay, day, tiers, st) {
  const L = trLocal(t.tz);
  // Dec 7 2026 (QA, Elizabethtown): today drops out once its last departure has left, so the picker never opens on a
  // day with nothing left to book (its times were all greyed out and Add to calendar had no departure to add)
  const gone = (d, ts) => d === L.day && ts.length && ts.every((hm) => { const [h, m] = hm.split(":").map(Number); return h * 60 + m < L.mins; });
  const entries = [...byDay.entries()].filter(([d, o]) => !gone(d, o.ts || [])).slice(0, 60);
  const firstOpen = entries.find(([, o]) => !o.sold);
  const lows = tiers.filter((x) => !/\blap\b|toddler|infant|\bdogs?\b|\bpets?\b|parking|add-?on/i.test(x[0])).map((x) => +x[1]).filter((x) => x > 0);
  const fpk = trFromPrice(t), from = fpk > 0 ? fpk : t.price_low == null ? null : lows.length ? Math.min(...lows) : (t.price_low > 0 ? t.price_low : null);
  const fullOf = (o) => (o.sold ? [] : o.full || []), openN = (o) => o.ts.length - fullOf(o).length;
  const nDeps = entries.reduce((a, [, o]) => a + (o.sold ? 0 : Math.max(1, openN(o))), 0);
  const label = (d) => `${WDN[trWd(d)]}, ${trDateShort(d)}`;
  const pastOf = (d, ts) => d === L.day ? ts.filter((hm) => { const [h, m] = hm.split(":").map(Number); return h * 60 + m < L.mins; }) : [];
  const dayBtn = ([d, o]) => `<button type="button" class="rtt-pk__day" role="radio" aria-checked="${firstOpen && d === firstOpen[0] ? "true" : "false"}" data-d="${d}" data-label="${trEsc(label(d))}" data-t="${o.ts.join(",")}"${fullOf(o).length ? ` data-full="${fullOf(o).join(",")}"` : ""}${o.wasT && o.wasT.length ? ` data-was="${o.wasT.join(",")}"` : ""}${d === L.day ? ` data-past="${pastOf(d, o.ts).join(",")}"` : ""}${o.sold ? " disabled" : ""}><b>${d === L.day ? "Today" : WDN[trWd(d)].slice(0, 3)}</b><span>${trDateShort(d)}</span>${o.sold ? "<em>Sold out</em>" : o.was ? `<em>Full ${trDateShort(t.stale)}</em>` : o.ts.length ? `<em>${openN(o) < o.ts.length ? `${openN(o)} of ${o.ts.length} open` : trPlural(o.ts.length, "time")}</em>` : ""}</button>`;
  const firstTimes = firstOpen ? firstOpen[1].ts.map((hm) => `<button type="button" class="rtt-pk__time" role="radio" aria-checked="false" data-hm="${hm}"${pastOf(firstOpen[0], firstOpen[1].ts).includes(hm) || fullOf(firstOpen[1]).includes(hm) ? " disabled" : ""}>${trTime(hm)}${fullOf(firstOpen[1]).includes(hm) ? "<small>Full</small>" : (firstOpen[1].wasT || []).includes(hm) ? `<small>Full ${trDateShort(t.stale)}</small>` : ""}</button>`).join("") : "";
  const rr = trEsc(trClip(t.railroad, 40));
  // Dec 7 2026: say when seats were last read from the booking calendar, since sold-out days and times change daily
  const chk = [t.status_checked, t.sched_checked].filter(Boolean).map((x) => String(x).slice(0, 10)).sort().pop() || "";
  const chkD = chk ? trEsc(trDateLong(chk).split(", ").slice(1).join(", ")) : "";
  const chkNote = !chk ? "" : t.stale ? `<p class="rtt-pk__chk">Seats were last checked on ${rr}&rsquo;s booking calendar on ${chkD}. Days and times marked full then can have returned seats now, so they stay open here; ${t.op_noun ? `${rr}&rsquo;s booking page` : "the railroad&rsquo;s page"} shows what is left today.</p>` : `<p class="rtt-pk__chk">Seats checked on ${rr}&rsquo;s booking calendar on ${chkD}. Full days and times can open up again, and open ones can sell out, so ${t.op_noun ? `${rr}&rsquo;s booking page` : "the railroad&rsquo;s page"} has the final word.</p>`;
  const sub = [t.day_noun ? `${trPlural(entries.filter(([, o]) => !o.sold).length, t.day_noun)} left` : `${trPlural(nDeps, "departure")} on ${trPlural(entries.filter(([, o]) => !o.sold).length, "day")} left`, from ? `from $${from % 1 ? from.toFixed(2) : from}` : "", st.k === "sold" ? "sold out for now" : ""].filter(Boolean).join(" · ");
  return `${TR_PK_CSS}<section class="rtt-pk" id="tr-pick" data-pk data-ride="${trEsc(t.id)}"${t.stale ? ` data-was-l="${trEsc(trDateShort(t.stale))}"` : ""} aria-labelledby="tr-dates">
<p class="rtt-pk__eb">Pick your Christmas train</p><h2 class="rtt-pk__h" id="tr-dates">${trEsc(trV(t, "pkh", [`Pick ${/^[aeiou]/i.test(t.town || "train") ? "an" : "a"} ${t.town || "train"} day and time`, `When to ride ${trShortName(t)}`, `${t.town ? t.town + " departures" : "Departures"}, day by day`, `Your ${t.town ? t.town + " " : ""}train: day, then time`]))}</h2><p class="rtt-pk__sub">${sub}</p>${chkNote}
<p class="rtt-pk__lbl"><i>1</i>Pick a day</p><div class="rtt-pk__days" role="radiogroup" aria-label="Day"${firstOpen ? "" : ' tabindex="0"'}>${entries.map(dayBtn).join("")}</div>
<p class="rtt-pk__lbl"><i>2</i>Pick a departure</p><div class="rtt-pk__times" role="radiogroup" aria-label="Departure time">${firstTimes}</div>
<div class="rtt-pk__go"><p class="rtt-pk__sum" data-pk-sum aria-live="polite">${firstOpen ? `Your train: <b>${trEsc(label(firstOpen[0]))}</b><small>Now pick a departure.</small>` : "Pick a day to see its departures."}</p><a class="rtt-pk__btn" href="${trEsc(t.book)}" target="_blank" rel="${trRel(t)}" data-tr-book data-pk-go>${st.k === "sold" ? "Check for returned seats" : "Get tickets"}<span aria-hidden="true">→</span><span class="rtt-tr-sr"> from ${rr} (opens in a new tab)</span></a>
<div class="rtt-pk__more"><button type="button" class="rtt-pk__sec" data-pk-share aria-expanded="false"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Share</button><button type="button" class="rtt-pk__sec" data-pk-cal aria-expanded="false"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Add to calendar</button></div>
${t.fhdn ? "" : `<p class="rtt-pk__note">${trV(t, "pkn", [`${rr} sells these tickets; Rally does not. Pick the same day and time on its page, which opens in a new tab.`, `Booking happens on ${rr}&rsquo;s own site (new tab). Choose this day and departure again there.`, `You buy from ${rr} directly. In the new tab, select the same date and train time.`, t.fhdn ? `${rr} sells every seat through FareHarbor. Match the day and time on its booking page (new tab).` : `Rally takes no cut: ${rr} sells every seat. Match the day and time on its booking page (new tab).`])}</p>`}</div>
</section>${TR_PK_JS}`;
}

/* ---------- lighter train pages (Dec 2 2026): drop site-wide code that does nothing on a train page ---------- */
// The Squarespace code injection carries scripts and styles for other sections into every page. On the train pages
// (hub, state guides, by-state, ride and this-weekend pages) the Worker leaves out the blocks below. Each one either
// returns on its first line unless the address is another section's, or belongs to a season that has ended; each
// signature matches exactly one block. Structured data (ld+json) is never touched.
var TR_DIET = [
  ["window.RTT_TG=(function(){", "Thanksgiving remembrance strings (the announcement bar has its own fallback)"],
  [".rh-tg{position:fixed", "Thanksgiving overlay styles"],
  ["Book ads between events (Nov 26, 2026)", "book ad cards: runs only on /christmas-events/<city>"],
  ["var P='/christmas-events/',G=[", "language and hreflang for /christmas-events/ and the foreign-language pages"],
  ["!=='/ad-free')return;", "ad-free pass sales page: returns unless /ad-free"],
  ["if(!window.__rbf26){window.__rbf26=!0;", "Black Friday 2026 popup: November 28 only"],
  ["if(!/^\\/ad-free\\/?$/.test(location.pathname))return;var END", "ad-free sale banner: returns unless /ad-free"],
  ["var m=location.pathname.match(/^\\/christmas-events\\/([^\\/]+)\\/?$/);", "state and country tags: /christmas-events/<page> only"],
  ['id="rtt-city-num"', "city counter: /christmas-events/<city> only"],
  ['id="rtt-plan-loader"', "plan loader: /christmas-events pages only"],
  ['id="rtt-vt-loader"', "view loader: /christmas-events pages only"],
  ['id="rtt-prefill"', "organizer form prefill: the verify and list forms only"],
  [".rta.rta--inline { --ink: #2b2622;", "2027 ticket alert inline widgets (off on train pages since Dec 3 2026, Matt): the click-out pop-up replaces them"],
  [".rha.rha--inline { --ink: #2b2622;", "Halloween train ticket alert widget styles: Halloween train pages only"],
  ['id="rtt-org-l10n"', "organizer pages in every language: localizes the verify and list forms; elsewhere it only adds ?cc= to the one footer link, and the form page detects the country itself"]
];
function trDiet(html) {
  if (!html) return html;
  let out = html.replace(/<(script|style)\b([^>]*)>([\s\S]*?)<\/\1>/g, (m, tag, attrs) => {
    if (/ld\+json/i.test(attrs)) return m;
    for (const [sig] of TR_DIET) if (m.includes(sig)) return "";
    return m;
  });
  // Dec 3 2026 (Matt): the 2027 ticket alert widgets ("Christmas trains sell out fast", "Get the 2027 ticket alert"
  // buttons under each ride) are off on every train page; the click-out pop-up is the only sign-up now. The widget
  // script lives in rtt-site-v1.js and stands down when RTA_INLINE_ONLY names another page, so set that before it runs.
  if (!out.includes('id="rtt-no-rta"')) out = out.replace(/<head\b[^>]*>/, (h) => `${h}<script id="rtt-no-rta">window.RTA_INLINE_ONLY="/rta-off";</script><style id="rtt-no-rta-css">.rta.rta--inline,.rta-jump{display:none!important}</style>`);
  // the header's style settings arrive padded with thousands of spaces per line (a Squarespace quirk)
  out = out.replace(/(data-current-styles=")([^"]*)"/g, (m, a, v) => a + v.replace(/\s+/g, " ") + '"');
  return out;
}

/* ---------- hand-written ride stories and state notes (tools/trains/stories.json, state_notes.json) ---------- */
// A ride's story is written by Rally from the railroad's own pages: a lede, a few sections in the writer's own headings,
// the questions people really ask about that ride, and a two-sentence teaser for the state guide's card.
function trLede(t) { return (t.story && t.story.lede) || (t.about && t.about[0]) || ""; }
function trStoryHtml(st, nm) {
  const secs = st.sections || [];
  if (!nm) return secs.map((x, i) => `<section class="rtt-wk__sec" aria-labelledby="tr-s${i}"><h2 class="rtt-wk__h2" id="tr-s${i}">${trEsc(x.h)}</h2>${(x.p || []).map((p) => `<p class="rtt-wk__a">${trEsc(p)}</p>`).join("")}</section>`).join("\n");
  return trNotes(nm, secs.map((x) => [x.h, x.p || []]), st.tip);
}
// "Field notes": the ride's own sections as stops along a track, with the tip from the story as a pinned note
function trNotes(nm, secs, tip) {
  if (!secs.length) return "";
  const peek = (ps) => trEsc(trClip(String(ps[0] || ""), 110));
  return `<div class="rtt-rp__notes${secs.length === 1 ? " rtt-rp__notes--one" : ""}"><p class="rtt-rp__eb">Good to know about ${trEsc(nm)}</p>${secs.map(([h, ps], i) => trAcc(`s${i}`, "rtt-rp__st", `tr-s${i}`, trEsc(h), peek(ps), ps.map((p, j) => `<p class="rtt-wk__a${!i && !j ? " rtt-rp__first" : ""}">${trEsc(p)}</p>`).join(""), `<span class="rtt-rp__dot" aria-hidden="true">${i + 1}</span>`)).join("\n")}${tip ? `<aside class="rtt-rp__tip"><b>Rally's tip</b><p>${trEsc(tip)}</p></aside>` : ""}</div>`;
}
// A collapsible section (Matt, Dec 2 2026): closed at first, the heading and a one-line peek show; opening it reveals the
// content (always in the HTML, so search engines and the FAQ/Event schema keep every detail) and adds one ad.
function trAcc(key, cls, id, h, peek, body, pre, eb) {
  return `<details class="rtt-wk__sec rtt-rp__acc ${cls}" data-acc="${key}"><summary class="rtt-rp__sum">${pre || ""}<span class="rtt-rp__sh">${eb || ""}<h2 class="rtt-wk__h2" id="${id}">${h}</h2>${peek ? `<span class="rtt-rp__peek">${peek}</span>` : ""}</span><span class="rtt-rp__chev" aria-hidden="true"></span></summary><div class="rtt-rp__body">${body}</div></details>`;
}
// the guide card keeps its name, facts and buttons; its long paragraphs give way to the teaser (the ride page has the rest)
function trTeaserCard(inner, teaser) {
  let first = true;
  const out = inner.replace(/<p(?: [^>]*)?>([\s\S]*?)<\/p>/g, (m, x) => {
    if (x.replace(/<[^>]+>/g, "").trim().length <= 40) return m;
    if (!first) return "";
    first = false; return `<p class="rtt-pe-ride__teaser">${trEsc(teaser)}</p>`;
  });
  return first ? inner : out;
}
function trStateNoteHtml(st) {
  const n = trState.data && trState.data.states && trState.data.states[st] && trState.data.states[st].note;
  if (!n || !n.p || !n.p.length) return "";
  return `<section class="rtt-wk__sec rtt-wk__note" aria-labelledby="tr-note"><h2 class="rtt-wk__h2" id="tr-note">${trEsc(n.h)}</h2>${n.p.map((p) => `<p class="rtt-wk__a">${trEsc(p)}</p>`).join("")}</section>`;
}

/* ---------- "Next up: Find a Christmas event near you" on every train page (Dec 2 2026, Matt) ---------- */
// One card per page that links the kids' events page. A page that already links it in its content (the hub, the by-state
// page) gets no card, so the link is never repeated; ride pages drop their old "Christmas events" item for the card.
var TR_NEXT_UP_CSS = `<style id="rtt-next-up-css">.rtt-nextup{margin:28px 0;padding:0}.rtt-nextup__go{display:block;padding:20px 22px;border-radius:18px;background:#fff7ec;border:2px solid #f3d3a8;color:#3b2412;text-decoration:none!important;transition:transform .15s ease,box-shadow .15s ease}.rtt-nextup__go:hover{transform:translateY(-2px);box-shadow:0 8px 22px rgba(59,36,18,.12)}.rtt-nextup__eb{display:block;margin:0 0 4px;font:800 13px/1.3 "Nunito",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#b4441a}.rtt-nextup__t{display:block;margin:0;font:800 24px/1.25 "Nunito",sans-serif;color:#3b2412}.rtt-nextup__d{display:block;margin:6px 0 0;font:500 16px/1.5 "Nunito",sans-serif;color:#5a4030}.rtt-nextup__arr{margin-left:6px}</style>`;
function trNextUp() {
  return `${TR_NEXT_UP_CSS}<section class="rtt-nextup" id="rtt-next-up" aria-label="Next up"><a class="rtt-nextup__go" href="/christmas-events-for-kids"><span class="rtt-nextup__eb">Next up</span><span class="rtt-nextup__t">Find a Christmas event near you<span class="rtt-nextup__arr" aria-hidden="true">→</span></span><span class="rtt-nextup__d">Santa visits, tree lightings, parades, markets and shows in your town, with dates, times and what's free.</span></a></section>`;
}
// the content between <main ...> and </main>, or the whole page when there is no <main>
function trMainOf(html) { const a = html.search(/<main[\s>]/), b = html.lastIndexOf("</main>"); return a >= 0 && b > a ? html.slice(a, b) : html; }
const TR_KIDS_HREF = /href="(?:https:\/\/www\.rallytakesthetrain\.com)?\/christmas-events-for-kids\/?"/;
// adds the card once: never on a page that has it, never where the content already links the kids' page
function trAddNextUp(html) {
  if (!html || html.includes('id="rtt-next-up"') || TR_KIDS_HREF.test(trMainOf(html))) return html;
  const card = trNextUp();
  for (const m of ['<div class="blog-meta-item blog-meta-item--tags"', '<div class="blog-item-comments']) { const i = html.indexOf(m); if (i > 0) return html.slice(0, i) + card + html.slice(i); }
  const e = html.lastIndexOf("</main>"); if (e > 0) return html.slice(0, e) + card + html.slice(e);
  return html;
}

/* ---------- page shell for pages built here ---------- */
// The state guide's own header, menu and footer around new content (same approach as the city today pages, mdShell).
function trShell(html, o, deps) {
  if (deps && deps.mdShell) {
    const p = deps.mdShell(html, { title: o.title, desc: o.desc, url: o.url, md: o.url, body: o.body, ld: o.ld, img: o.img ? { wide: { url: o.img.social, w: o.img.sw || 1200, h: o.img.sh || 800 } } : null });
    if (p) return p.replace(/<link rel="alternate" type="text\/markdown"[^>]*>/, "").replace(/<meta name="robots" content="[^"]*"/, `<meta name="robots" content="${o.robots || "index, follow"}, max-image-preview:large, max-snippet:-1, max-video-preview:-1"`);
  }
  return null;
}
function trPageCss(deps) { return (deps && deps.css) || ""; }

/* ---------- "The ride at a glance": a Christmas boarding pass (Dec 2 2026, Matt: "make it next level and useful") ---------- */
// One look answers what parents ask first: when is the next train, how many chances are left, who runs it, where to
// park, what the ticket buys, what it costs and the fine print. The season strip shows every running day at once.
// Everything comes from the ride's own data; nothing is invented (a destination only when the railroad names one).
var TR_LIVE = "/christmas-live-around-the-world?utm_source=site&utm_medium=train-ride&utm_campaign=christmas-live";
// Rally's own Christmas train from the Christmas Live globe (rally-train.js, RallyTrain.draw), loaded only when the
// boarding pass comes near the screen so the page stays light. Until it loads, the little SVG train stands in.
// Rally always faces the destination (the North Pole): he rides left to right, pauses, fades and starts again.
var TR_GL_JS = `<script id="rtt-gl-js">(function(){var P=document.querySelector(".rtt-gl__pass"),C=P&&P.querySelector(".rtt-gl__eng");if(!P||!C||!window.IntersectionObserver)return;
var SRC="https://rally-social.billowing-wave-c5de.workers.dev/rally-train.js?v=2",RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,vis=false,run=false,done=false,x=0,last=0;
function size(){var r=C.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);C.width=Math.round(r.width*d);C.height=Math.round(r.height*d);return{w:r.width,h:r.height,d:d}}
function frame(now){if(!vis){run=false;return}var z=size(),c=C.getContext("2d"),rail=z.w/20+1,s=Math.max(.6,Math.min(1.3,(z.h-rail)/48)),lo=20*s+2,hi=z.w-27*s-2,dt=Math.min(.05,(now-(last||now))/1000);last=now;
if(!x)x=RM?hi:lo;var al=1;if(!RM&&!done){x+=Math.max(30,(hi-lo)/4)*dt;if(x>=hi){x=hi;done=true}}
c.setTransform(z.d,0,0,z.d,0,0);c.clearRect(0,0,z.w,z.h);c.globalAlpha=al;try{RallyTrain.draw(x,z.h-rail-12*s,0,s,0,c)}catch(e){return}c.globalAlpha=1;
if(RM||done){run=false;return}requestAnimationFrame(frame)}
function go(){if(run||!window.RallyTrain||!RallyTrain.ready())return;run=true;P.classList.add("has-rally");last=0;requestAnimationFrame(frame)}
function wait(n){if(window.RallyTrain&&RallyTrain.ready())return go();if(n<40)setTimeout(function(){wait(n+1)},100)}
var asked=false;new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(!vis)return;if(window.RallyTrain)return wait(0);if(asked)return;asked=true;var t=document.createElement("script");t.src=SRC;t.async=true;t.onload=function(){wait(0)};document.head.appendChild(t)},{rootMargin:"300px"}).observe(P);
P.querySelector(".rtt-gl__live")&&P.querySelector(".rtt-gl__live").addEventListener("click",function(){try{window.gtag&&gtag("event","train_live_click",{place:"boarding_pass"})}catch(e){}});
function again(){if(RM||run||!window.RallyTrain)return;done=false;x=0;run=true;last=0;requestAnimationFrame(frame)}C.parentNode.addEventListener("mouseenter",again);C.parentNode.addEventListener("focus",again);
C.parentNode.addEventListener("click",function(){try{window.gtag&&gtag("event","train_live_click",{place:"rally_train"})}catch(e){}});
})();</script>`;
var TR_GL_I = {
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  gift: '<rect x="3.5" y="9" width="17" height="11.5" rx="1.6"/><path d="M2.5 7h19v3.5h-19zM12 7v13.5M12 7c-1.4-2.8-4.6-3.6-5.2-1.8C6.3 6.8 9.2 7.3 12 7zm0 0c1.4-2.8 4.6-3.6 5.2-1.8.5 1.6-2.4 2.1-5.2 1.8z"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  kids: '<circle cx="8" cy="6" r="2.5"/><circle cx="16.5" cy="8" r="2"/><path d="M4 21v-6a4 4 0 0 1 8 0v6M13 21v-4.5a3.5 3.5 0 0 1 7 0V21"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
};
function trGlI(k) { return `<svg class="rtt-gl__i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${TR_GL_I[k]}</svg>`; }
function trGlMins(hm) { const [h, m] = String(hm).split(":").map(Number); return h * 60 + m; }
// "every 30 minutes" when a day's departures are evenly spaced
function trGlEvery(ts) {
  if (!ts || ts.length < 3) return 0;
  const g = trGlMins(ts[1]) - trGlMins(ts[0]);
  return g > 0 && ts.every((x, i) => !i || trGlMins(x) - trGlMins(ts[i - 1]) === g) ? g : 0;
}
function trGlWhen(n) { return n % 60 === 0 ? (n === 60 ? "hour" : `${n / 60} hours`) : `${n} minutes`; }
function trGlFine(s) {
  const out = []; s = String(s || "");
  if (/on sale now/i.test(s)) out.push("On sale now");
  if (/rain or shine/i.test(s)) out.push("Rain or shine");
  if (/non-?refundable|no refunds/i.test(s)) out.push("No refunds");
  if (/sell(?:s)? out|sold out|no seats|almost gone|limited/i.test(s)) out.push("Sells out");
  if (/advance|time blocks|reserv/i.test(s)) out.push("Book ahead");
  return out;
}
function trGlance(t, day, opts) {
  opts = opts || {};
  const left = trDeps(t).filter(([d]) => d >= day), sold = new Set(t.sold_dates || []);
  const runDays = t.exact && t.dates ? t.dates : [];
  const daysLeft = runDays.filter((d) => d >= day && !sold.has(d) && !t.sold_out);
  const next = daysLeft[0] || null;
  const nextTs = next ? (t.sched && t.sched[next] ? t.sched[next] : t.times || []).filter(Boolean) : [];
  const every = trGlEvery(nextTs), depLeft = left.filter((x) => x[1] && !x[2]).length;
  const rr = String(t.railroad || "");
  const town = t.town || "";
  let street = String(t.station || "");
  if (rr && street.toLowerCase().startsWith(rr.toLowerCase())) street = street.slice(rr.length).replace(/^[,\s]+/, "");
  if (town && street.toLowerCase().endsWith(town.toLowerCase())) street = street.slice(0, -town.length).replace(/[,\s]+$/, "");
  const pole = /north pole/i.test(t.included || "") || /polar express/i.test(t.name || "");
  const lenShort = t.length ? trClip(String(t.length).split(/[;,(]/)[0].trim(), 40) : "";
  const feats = [t.steam && "Steam engine", t.santa && (t.santa_visit ? "Santa visit" : "Santa on board"), t.evening && "After dark", t.dinner && "Dinner on board", t.sensory && "Sensory friendly"].filter(Boolean);
  const st = trStatus(t, day);
  // the boarding pass stub: the next train, or the season's state when there is no exact schedule
  let stub;
  if (next) {
    const lab = next === day ? "Today" : next === trAddDays(day, 1) ? "Tomorrow" : WDN[trWd(next)];
    stub = `<span class="rtt-gl__sk">Next train</span><b class="rtt-gl__sd">${lab}<small>${trDateShort(next)}</small></b>${nextTs.length ? `<span class="rtt-gl__st">${trTime(nextTs[0])}${nextTs.length > 1 ? ` to ${trTime(nextTs[nextTs.length - 1])}` : ""}</span><span class="rtt-gl__sx">${nextTs.length > 1 ? (every ? `A train every ${trGlWhen(every)}` : `${trPlural(nextTs.length, "departure")} that day`) : "One departure that day"}</span>` : ""}
<span class="rtt-gl__sn"><b>${daysLeft.length}</b> ${t.day_noun ? (daysLeft.length === 1 ? t.day_noun : t.day_noun + "s") : daysLeft.length === 1 ? "day" : "days"}${depLeft && !t.day_noun ? ` <i aria-hidden="true">·</i> <b>${depLeft}</b> ${depLeft === 1 ? "train" : "trains"}` : ""} left</span>`;
  } else if (st.k === "ended") stub = `<span class="rtt-gl__sk">Season</span><b class="rtt-gl__sd">Over<small>for ${TR_YEAR}</small></b><span class="rtt-gl__sx">The railroad usually opens next year's tickets in the fall.</span>`;
  else if (t.sold_out) stub = `<span class="rtt-gl__sk">Seats</span><b class="rtt-gl__sd">Sold out<small>for now</small></b>`;
  else stub = `<span class="rtt-gl__sk">Season</span><b class="rtt-gl__sd">${t.start ? trDateShort(t.start) : "December"}<small>${t.end && t.end !== t.start ? "to " + trDateShort(t.end) : TR_YEAR}</small></b><span class="rtt-gl__sx">Exact days are on the railroad's calendar.</span>`;
  // season strip: every day from the first to the last running day
  let strip = "";
  if (runDays.length > 1) {
    const a = runDays[0], z = runDays[runDays.length - 1], on = new Set(runDays), cells = [];
    for (let d = a, i = 0; d <= z && i < 75; d = trAddDays(d, 1), i++) {
      const s = !on.has(d) ? "off" : sold.has(d) ? "sold" : d < day ? "past" : "run";
      const nm = trDateShort(d), mo = d.slice(8) === "01" || i === 0 ? `<em>${MO3[+d.slice(5, 7) - 1]}</em>` : "";
      const said = `${WDN[trWd(d)]} ${nm}${d === day ? ", today" : ""}: ${s === "run" ? "trains run" : s === "sold" ? "sold out" : s === "past" ? "already ran" : "no trains"}`;
      cells.push(`<li class="rtt-gl__c is-${s}${d === day ? " is-today" : ""}" title="${said}">${mo.replace(/<em>(\w+)<\/em>/, '<em data-m="$1"></em>')}<span data-n="${+d.slice(8)}"></span></li>`);
    }
    const nRun = runDays.length;
    strip = `<div class="rtt-gl__season"><p class="rtt-gl__h3">${trGlI("clock")}<span>${t.day_noun ? `${trPlural(daysLeft.length, t.day_noun)} left` : trPlural(nRun, "running day")}, ${trDateShort(a)} to ${trDateShort(z)}</span></p><p class="rtt-tr-sr">${trEsc(trRunSummary(t, runDays, sold, day))}</p><ol class="rtt-gl__strip" aria-hidden="true">${cells.join("")}</ol><p class="rtt-gl__key"><span class="is-run">Runs</span>${sold.size ? '<span class="is-sold">Sold out</span>' : ""}<span class="is-past">Done</span><span class="is-off">No trains</span>${runDays.includes(day) || (day > a && day < z) ? '<span class="is-today">Today</span>' : ""}</p></div>`;
  } else if (t.season) strip = `<div class="rtt-gl__season"><p class="rtt-gl__h3">${trGlI("clock")}<span>When it runs</span></p><p class="rtt-gl__p">${trEsc(t.season)}</p></div>`;
  const ages = String(t.best_ages || ""), ag = ages.split(/;\s*/), price = t.price_low > 0 ? trPrice(t) : "";
  const fine = trGlFine(t.tickets);
  const maps = t.station ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t.station}${town && !t.station.includes(town) ? ", " + town : ""}, ${t.st}`)}` : "";
  const cards = [
    t.included && `<div class="rtt-gl__card rtt-gl__card--wide"><p class="rtt-gl__h3">${trGlI("gift")}<span>What your ticket buys</span></p><p class="rtt-gl__p">${trEsc(t.included)}</p></div>`,
    (price || t.price) && `<div class="rtt-gl__card"><p class="rtt-gl__h3">${trGlI("tag")}<span>Price</span></p>${price && price !== "Free" ? `<p class="rtt-gl__big">${trEsc(price)}</p>` : ""}${t.price && t.price !== price ? `<p class="rtt-gl__p">${trEsc(t.price)}</p>` : ""}${(t.tiers || []).length ? `<a class="rtt-gl__more" href="#tr-prices">Every ticket price</a>` : ""}</div>`,
    ages && `<div class="rtt-gl__card"><p class="rtt-gl__h3">${trGlI("kids")}<span>Who it's for</span></p><p class="rtt-gl__big">${trEsc(ag[0])}</p>${ag.slice(1).length ? `<p class="rtt-gl__p">${trEsc(ag.slice(1).join("; ").replace(/^./, (c) => c.toUpperCase()))}</p>` : ""}</div>`,
    t.tickets && `<div class="rtt-gl__card"><p class="rtt-gl__h3">${trGlI("ticket")}<span>Before you book</span></p>${fine.length ? `<ul class="rtt-gl__chips" role="list">${fine.map((x) => `<li>${trGlI("check")}${x}</li>`).join("")}</ul>` : ""}<p class="rtt-gl__p">${trEsc(t.tickets)}</p></div>`,
    t.station && `<div class="rtt-gl__card"><p class="rtt-gl__h3">${trGlI("pin")}<span>Where to board</span></p><p class="rtt-gl__p"><b>${trEsc(t.station)}</b></p>${maps ? `<a class="rtt-gl__more" href="${trEsc(maps)}" target="_blank" rel="noopener" data-ke-skip>Directions<span class="rtt-tr-sr"> (opens Google Maps in a new tab)</span></a>` : ""}${t.museum ? `<a class="rtt-gl__more rtt-gl__more--q" href="${trEsc(t.museum)}">About ${trEsc(trClip(rr, 36))}</a>` : ""}</div>`
  ].filter(Boolean);
  const checked = t.sched_checked ? trDateLong(String(t.sched_checked).slice(0, 10)).split(", ").slice(1).join(", ") : "";
  return `<section class="rtt-wk__sec rtt-gl" aria-labelledby="tr-facts"><h2 class="rtt-wk__h2" id="tr-facts">The ride at a glance</h2>
<div class="rtt-gl__pass"><div class="rtt-gl__main"><p class="rtt-gl__k">Christmas ${TR_YEAR} <i aria-hidden="true">·</i> Boarding pass</p>
<p class="rtt-gl__rr">${t.railroad_url ? `<a href="${trEsc(t.railroad_url)}" target="_blank" rel="${t.fhdn ? trRel(t) : "noopener"}"${t.fhdn ? ` data-ride="${trEsc(t.id)}" data-buy-go="railroad_name"` : ""}>${trEsc(rr)}<span class="rtt-tr-sr"> (opens in a new tab)</span></a>` : trEsc(rr)}</p>
<div class="rtt-gl__route"><div class="rtt-gl__end"><span>From</span><b>${trEsc(town || "The depot")}</b>${street ? `<small>${trEsc(trClip(street, 48))}</small>` : ""}</div>
<a class="rtt-gl__track" href="${trEsc(TR_LIVE)}" aria-label="Rally the corgi on his Christmas train. Watch Christmas happen live around the world"><svg viewBox="0 0 120 24" aria-hidden="true"><path d="M2 18h116" stroke="currentColor" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/><g transform="translate(46 2)"><rect x="0" y="5" width="18" height="10" rx="2"/><rect x="18" y="1" width="10" height="14" rx="2"/><rect x="3" y="0" width="5" height="6" rx="1"/><circle cx="5" cy="17" r="3"/><circle cx="21" cy="17" r="3"/></g></svg><canvas class="rtt-gl__eng" aria-hidden="true"></canvas></a>
<div class="rtt-gl__end rtt-gl__end--to"><span>${pole ? "To" : "The ride"}</span><b>${pole ? "The North Pole" : trEsc(lenShort || t.tag || "Round trip")}</b>${pole && lenShort ? `<small>${trEsc(lenShort)}</small>` : !pole && lenShort && t.tag ? `<small>${trEsc(t.tag)}</small>` : ""}</div></div>
${feats.length ? `<ul class="rtt-gl__feat" role="list">${feats.map((f) => `<li>${trEsc(f)}</li>`).join("")}</ul>` : ""}</div>
<div class="rtt-gl__stub">${stub}<span class="rtt-gl__bar" aria-hidden="true"></span></div></div>
${strip}
<div class="rtt-gl__grid">${cards.join("")}</div>${opts.after || ""}
<p class="rtt-gl__ok">${trGlI("check")}<span>Checked against ${trEsc(rr)}'s own page${checked ? ` on ${trEsc(checked)}` : ""}.</span></p></section>${TR_GL_JS}`;
}
var TR_GL_CSS = `<style id="rtt-gl-css">
.rtt-gl{--gl-ink:#2b2622;--gl-mute:#6b5b4b;--gl-coral:#ee7b6c;--gl-red:#b8443a;--gl-pine:#2f5d46;--gl-night:#172235;--gl-gold:#f2c14e;--gl-cream:#fffdf8}
.rtt-gl__i{width:20px;height:20px;flex:0 0 auto}
.rtt-gl__pass{position:relative;display:grid;grid-template-columns:1fr 232px;margin:14px 0 0;border-radius:22px;background:var(--gl-cream);box-shadow:0 1px 0 rgba(43,38,34,.06),0 18px 40px -26px rgba(23,34,53,.55);overflow:hidden;isolation:isolate}
.rtt-gl__pass::before{content:"";position:absolute;inset:0 0 auto;height:6px;background:repeating-linear-gradient(90deg,var(--gl-red) 0 14px,#fff 14px 22px,var(--gl-pine) 22px 36px,#fff 36px 44px);opacity:.9}
.rtt-gl__main{padding:24px 24px 20px;min-width:0}
.rtt-gl__k{margin:0 0 6px!important;font:800 11.5px/1.3 "Nunito",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gl-red)}
.rtt-gl__k i{font-style:normal;opacity:.5;padding:0 4px}
.rtt-gl__rr{margin:0 0 16px!important;font:600 clamp(21px,3.2vw,27px)/1.15 "Fraunces",Georgia,serif;color:var(--gl-ink)}
.rtt-gl__rr a{color:inherit!important;text-decoration:none!important;background:linear-gradient(var(--gl-coral),var(--gl-coral)) 0 100%/100% 2px no-repeat;padding-bottom:2px}
.rtt-gl__rr a:hover{background-size:100% 100%;color:#fff!important}
.rtt-gl__route{display:grid;grid-template-columns:minmax(0,1fr) minmax(150px,190px) minmax(0,1fr);align-items:end;gap:10px}
.rtt-gl__end span{display:block;font:800 11px/1.2 "Nunito",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--gl-mute)}
.rtt-gl__end b{display:block;margin-top:3px;font:600 20px/1.15 "Fraunces",Georgia,serif;color:var(--gl-ink)}
.rtt-gl__end small{display:block;margin-top:3px;font:600 13px/1.35 "Nunito",sans-serif;color:var(--gl-mute)}
.rtt-gl__end--to{text-align:right}
.rtt-gl__track{position:relative;display:block;height:64px;color:var(--gl-coral)!important;text-decoration:none!important}.rtt-gl__track svg{position:absolute;left:0;right:0;bottom:0;display:block;width:100%;height:auto}.rtt-gl__track g{fill:var(--gl-red)}.rtt-gl__eng{position:absolute;inset:0;width:100%;height:100%;display:block}.has-rally .rtt-gl__track g{display:none}.rtt-gl__track:focus-visible{outline:3px solid var(--gl-coral);outline-offset:4px;border-radius:12px}
.rtt-gl__track g{animation:rtt-gl-chug 4s ease-in-out 1 forwards}
@keyframes rtt-gl-chug{from{transform:translate(8px,2px)}to{transform:translate(84px,2px)}}
.rtt-gl__feat{display:flex;flex-wrap:wrap;gap:6px;margin:16px 0 0!important;padding:0!important;list-style:none}
.rtt-gl__feat li{margin:0!important;padding:5px 11px!important;border-radius:999px;background:#f6eee3;font:700 13px/1.3 "Nunito",sans-serif;color:var(--gl-ink)}
.rtt-gl__feat li::before{display:none!important}
.rtt-gl__live{display:inline-flex;align-items:center;gap:9px;min-height:40px;margin:14px 0 0;padding:7px 16px 7px 13px;border-radius:999px;background:var(--gl-night);border:2px solid var(--gl-gold);color:#fff!important;font:800 14px/1.25 "Nunito",sans-serif;text-decoration:none!important;box-shadow:0 8px 18px -12px rgba(23,34,53,.9);transition:transform .15s}
.rtt-gl__live:hover{transform:translateY(-1px)}
.rtt-gl__live i{width:9px;height:9px;flex:0 0 auto;border-radius:50%;background:#e2483d;box-shadow:0 0 0 0 rgba(226,72,61,.6);animation:rtt-gl-dot 1.6s ease-out 3}
.rtt-gl__live b{color:var(--gl-gold)}
@keyframes rtt-gl-dot{0%{box-shadow:0 0 0 0 rgba(226,72,61,.6)}100%{box-shadow:0 0 0 9px rgba(226,72,61,0)}}
.rtt-gl__stub{position:relative;display:flex;flex-direction:column;justify-content:center;gap:2px;padding:24px 20px 20px 24px;background:radial-gradient(1.2px 1.2px at 20% 18%,#fff 50%,transparent 52%),radial-gradient(1px 1px at 70% 30%,#fff 50%,transparent 52%),radial-gradient(1.4px 1.4px at 40% 80%,#ffe9a8 50%,transparent 52%),linear-gradient(160deg,#172235,#24365a);color:#fff;border-left:2px dashed rgba(255,253,248,.55)}
.rtt-gl__stub::before,.rtt-gl__stub::after{content:"";position:absolute;left:-13px;width:24px;height:24px;border-radius:50%;background:#fbf8f2}
.rtt-gl__stub::before{top:-12px}.rtt-gl__stub::after{bottom:-12px}
.rtt-gl__sk{font:800 11px/1.2 "Nunito",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--gl-gold)}
.rtt-gl__sd{display:block;font:600 30px/1.05 "Fraunces",Georgia,serif;color:#fff;margin-top:2px}
.rtt-gl__sd small{display:block;font:700 15px/1.3 "Nunito",sans-serif;color:rgba(255,255,255,.78);margin-top:3px}
.rtt-gl__st{margin-top:8px;font:800 17px/1.25 "Nunito",sans-serif;color:#fff}
.rtt-gl__sx{font:600 13px/1.4 "Nunito",sans-serif;color:rgba(255,255,255,.75)}
.rtt-gl__sn{margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,.16);font:700 13.5px/1.3 "Nunito",sans-serif;color:rgba(255,255,255,.85)}
.rtt-gl__sn b{font-size:18px;color:var(--gl-gold)}.rtt-gl__sn i{font-style:normal;opacity:.5;padding:0 3px}
.rtt-gl__bar{display:block;height:26px;margin-top:12px;opacity:.55;background:repeating-linear-gradient(90deg,#fff 0 2px,transparent 2px 4px,#fff 4px 5px,transparent 5px 8px,#fff 8px 11px,transparent 11px 12px)}
.rtt-gl__season{margin:14px 0 0;padding:16px 18px;border-radius:18px;background:#fff;border:1px solid rgba(43,38,34,.08)}
.rtt-gl__h3{display:flex;align-items:center;gap:8px;margin:0 0 10px!important;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#7a5643}
.rtt-gl__h3 .rtt-gl__i{color:var(--gl-coral)}
.rtt-gl__strip{display:grid;grid-template-columns:repeat(auto-fill,minmax(24px,1fr));gap:20px 3px;margin:0!important;padding:18px 0 2px!important;list-style:none}
.rtt-gl__c{position:relative;min-width:0;margin:0!important;padding:0!important;text-align:center}
.rtt-gl__c::before{display:none!important}
.rtt-gl__c span::after{content:attr(data-n)}.rtt-gl__c em::after{content:attr(data-m)}
.rtt-gl__c span{display:grid;place-items:center;height:34px;border-radius:7px;font:800 11.5px/1 "Nunito",sans-serif;background:#f3ede5;color:#6b5f55}
.rtt-gl__c.is-run span{background:var(--gl-pine);color:#fff}
.rtt-gl__c.is-sold span{background:repeating-linear-gradient(135deg,#e9d5d0 0 4px,#f6ebe8 4px 8px);color:#9a1f2b;text-decoration:line-through}
.rtt-gl__c.is-past span{background:#d9e4dc;color:#2f4d3b}
.rtt-gl__c.is-today span{outline:2.5px solid var(--gl-coral);outline-offset:2px}
.rtt-gl__c em{position:absolute;top:-15px;left:0;font:800 10px/1 "Nunito",sans-serif;font-style:normal;letter-spacing:.08em;text-transform:uppercase;color:var(--gl-mute);white-space:nowrap}
.rtt-gl__key{display:flex;flex-wrap:wrap;gap:6px 14px;margin:10px 0 0!important;font:700 12.5px/1.3 "Nunito",sans-serif;color:var(--gl-mute)}
.rtt-gl__key span{display:inline-flex;align-items:center;gap:6px}
.rtt-gl__key span::before{content:"";width:12px;height:12px;border-radius:3px;background:#f3ede5}
.rtt-gl__key .is-run::before{background:var(--gl-pine)}.rtt-gl__key .is-past::before{background:#cfdcd3}.rtt-gl__key .is-sold::before{background:#e9d5d0}.rtt-gl__key .is-today::before{background:#fff;outline:2px solid var(--gl-coral)}
.rtt-gl__grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:12px 0 0}
.rtt-gl__card{padding:16px 18px;border-radius:18px;background:#fff;border:1px solid rgba(43,38,34,.08)}
.rtt-gl__card--wide{grid-column:1/-1;background:linear-gradient(135deg,#fff7ef,#fff)}
.rtt-gl__p{margin:0!important;font:500 15.5px/1.55 "Nunito",sans-serif;color:var(--gl-ink)}
.rtt-gl__p b{font-weight:700}
.rtt-gl__big{margin:0 0 4px!important;font:600 22px/1.2 "Fraunces",Georgia,serif;color:var(--gl-ink)}
.rtt-gl__chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px!important;padding:0!important;list-style:none}
.rtt-gl__chips li{display:inline-flex;align-items:center;gap:4px;margin:0!important;padding:4px 10px 4px 7px!important;border-radius:999px;background:#eef4ef;color:var(--gl-pine);font:800 12.5px/1.3 "Nunito",sans-serif}
.rtt-gl__chips li::before{display:none!important}.rtt-gl__chips .rtt-gl__i{width:15px;height:15px}
.rtt-gl__more{display:inline-flex;align-items:center;gap:6px;min-height:36px;margin:10px 10px 0 0;padding:6px 14px;border-radius:999px;background:var(--gl-ink);color:#fff!important;font:800 14px/1.2 "Nunito",sans-serif;text-decoration:none!important}
.rtt-gl__more:hover{background:var(--gl-red)}
.rtt-gl__more--q{background:#f6eee3;color:var(--gl-ink)!important}.rtt-gl__more--q:hover{background:#efe2d1}
.rtt-gl__ok{display:flex;align-items:center;gap:8px;margin:14px 0 0!important;font:700 13.5px/1.4 "Nunito",sans-serif;color:var(--gl-pine)}
.rtt-gl__ok .rtt-gl__i{width:22px;height:22px;padding:3px;border-radius:50%;background:#e3efe7}
@media (max-width:720px){.rtt-gl__pass{grid-template-columns:1fr}.rtt-gl__stub{border-left:0;border-top:2px dashed rgba(255,253,248,.55);padding:20px 22px}.rtt-gl__stub::before,.rtt-gl__stub::after{top:-13px;left:auto}.rtt-gl__stub::before{left:-12px}.rtt-gl__stub::after{right:-12px;bottom:auto}.rtt-gl__main{padding:22px 18px 18px}.rtt-gl__route{grid-template-columns:minmax(0,1fr) 96px minmax(0,1fr)}.rtt-gl__track{height:54px}.rtt-gl__end b{font-size:17px}.rtt-gl__grid{grid-template-columns:1fr}.rtt-gl__bar{display:none}.rtt-gl__strip{grid-template-columns:repeat(7,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){.rtt-gl__track g{animation:none;transform:translate(46px,2px)}.rtt-gl__live i{animation:none}}
</style>`;

/* ---------- licensed Polar Express rides: watch the film and read the book (Matt, Dec 2 2026) ---------- */
// Amazon Associates links (tag rallytakesthe-20), marked sponsored, never behind the email gate, with the disclosure
// Amazon requires next to the links.
var TR_AMZ_TAG = "rallytakesthe-20";
var TR_PEX_WATCH = `https://www.amazon.com/gp/video/detail/B002NZTZ8S?tag=${TR_AMZ_TAG}`;
var TR_PEX_READ = `https://www.amazon.com/Polar-Express-anniversary-Chris-Allsburg/dp/0544580141?tag=${TR_AMZ_TAG}`;
/* ---------- the Polar Express house ad (Matt, Dec 2 2026) ---------- */
// Rally's own house ad (rally-house-ad Worker, ad.js) with one more slide: our family photo and the Polar Express book,
// "we read it to Holden and Clara now", then it rolls on to the Christmas gift slide, with Rally's train as the timer.
// The Worker serves /christmas-train-rides/polar-ad.js: today's ad.js, fetched and patched (its own design, gift slide
// and sale copy stay in step with the real ad). If a patch no longer fits the live ad.js, the file is not served and
// the page simply shows no ad. Hosts use the class rtt-pex-ad, so the site's own ad.js never touches them.
var TR_HOUSE_AD_SRC = "https://rally-house-ad.billowing-wave-c5de.workers.dev/ad.js";
var TR_PEX_AD_PATH = "/christmas-train-rides/polar-ad.js";
var TR_PEX_SLIDE = {
  id: "polar", also: "gifts", path: "/__never__", href: TR_PEX_READ, theme: "night", layout: "polar",
  eyebrow: "Our Christmas Eve tradition",
  title: "We read <em>The Polar Express</em> every Christmas Eve.",
  sub: "Kelsey’s dad, Tom, read it to her every Christmas Eve. Now we read it to Holden and Clara.",
  gift: "Chris Van Allsburg\u2019s story, the one every official train ride is built on.",
  picksTitle: "Why we love it",
  picks: [["1986", "Caldecott Medal winner"], ["30th", "anniversary hardcover"], ["2004", "film on Prime Video"]],
  ctas: [{ label: "Get the book", href: TR_PEX_READ, store: "amazon_polar_express_book", primary: true }, { label: "Watch on Prime Video", href: TR_PEX_WATCH, store: "prime_video_polar_express" }],
  fine: "As an Amazon Associate we earn from qualifying purchases.",
  img: "https://rally-house-ad.billowing-wave-c5de.workers.dev/family.webp",
  imgAlt: "Kelsey and Matt Cecil with Holden and Clara by a Christmas tree on the beach",
  caption: "Holden & Clara", captionSub: "Our Christmas Eve readers"
};
var TR_PEX_AD_CSS = `.s-polar.s-gifts{background:linear-gradient(115deg,#0B1328 0%,#172235 45%,#24365A 100%);color:#FFF6EC}
.s-polar.s-gifts::before{background:radial-gradient(60% 90% at 30% 50%,rgba(255,233,168,.12),transparent 70%)}
.s-polar.s-gifts .copy .sub{display:block}
.s-polar .gift{color:#FFD58A}
.s-polar.s-gifts .fine.disc{display:block}
.s-polar.s-gifts .cta{background:#FFF6EC;color:#172235}
.s-polar.s-gifts .cta.alt{background:transparent;color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.75)}
.s-polar.s-gifts .cta:focus-visible{outline:3px solid #FFD58A;outline-offset:3px}
@container (max-width: 860px){.s-polar.s-gifts .copy .sub{display:block}}
@container (max-width: 600px){.s-polar.s-gifts .art::after{background:linear-gradient(transparent,#172235)}.s-polar.s-gifts .fine.disc{display:block;font-size:11px}.s-polar.s-gifts .copy .sub{display:-webkit-box}}
`;
var TR_PEX_LAYOUT = `}else if(s.layout==="polar"){
    var snowP="";for(var kp=0;kp<14;kp++){snowP+='<i style="left:'+(Math.random()*100).toFixed(1)+"%;animation-duration:"+(6+Math.random()*6).toFixed(1)+"s;animation-delay:-"+(Math.random()*10).toFixed(1)+"s;transform:scale("+(.4+Math.random()*.8).toFixed(2)+')"></i>'}
    inner='<div class="snow" aria-hidden="true">'+snowP+"</div>"+
      '<div class="art"><img class="kb" src="'+s.img+'" alt="'+esc(s.imgAlt)+'" loading="lazy" decoding="async">'+(s.caption?'<span class="cap">'+esc(s.caption)+(s.captionSub?'<small>'+esc(s.captionSub)+'</small>':'')+'</span>':'')+'</div>'+
      '<div class="copy">'+head(s)+'<p class="sub">'+esc(s.sub)+'</p>'+(s.gift?'<p class="gift">'+esc(s.gift)+"</p>":"")+row(s)+"</div>"+
      '<div class="side"><h4>'+esc(s.picksTitle)+'</h4><ul class="perks">'+s.picks.map(function(p){return "<li><span><b>"+esc(p[0])+"</b> "+esc(p[1])+"</span></li>"}).join("")+"</ul></div>";
  }else{
    var ages=""`;
// returns the patched script, or null when the live ad.js no longer has the spots we patch
function trPexAdJs(src) {
  if (typeof src !== "string" || !src.includes("Rally Takes the Train house ad")) return null;
  const once = (s, a, b) => { const i = s.indexOf(a); if (i < 0 || s.indexOf(a, i + a.length) >= 0) throw new Error("patch: " + a.slice(0, 30)); return s.slice(0, i) + b + s.slice(i + a.length); };
  try {
    let s = src;
    s = once(s, "if(window.__rttHouseAd)return;window.__rttHouseAd=1;", "if(window.__rttPexAd)return;window.__rttPexAd=1;");
    s = s.split("rtt-house-ad").join("rtt-pex-ad");
    s = once(s, 'var CFG={"slides":[', 'var CFG={"slides":[' + JSON.stringify(TR_PEX_SLIDE).replace(/</g, "\\u003c") + ",");
    s = once(s, '"css":"', '"css":' + JSON.stringify(TR_PEX_AD_CSS).slice(0, -1));
    s = once(s, '}else{\n    var ages=""', TR_PEX_LAYOUT);
    s = once(s, "' class=\"slide s-'+s.id+'\"'", "' class=\"slide s-'+s.id+(s.also?' s-'+s.also:'')+'\"'");
    return "/* Rally Takes the Train house ad with the Polar Express slide, patched by rtt-hreflang (src/trains.js) */\n" + s;
  } catch (e) { console.log("polar ad", e && e.message); return null; }
}
async function trPexAdResponse(ctx) {
  const key = `https://rtt-trains.internal/polar-ad.js?t=${Math.floor(Date.now() / 36e5)}`;
  try { const hit = await caches.default.match(key); if (hit) return new Response(hit.body, hit); } catch (e) { }
  let src = null;
  try { const r = await fetch(TR_HOUSE_AD_SRC, { cf: { cacheTtl: 600, cacheEverything: true } }); if (r.ok) src = await r.text(); } catch (e) { }
  const js = trPexAdJs(src);
  if (!js) return new Response("/* house ad unavailable */", { status: 404, headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "no-store" } });
  const res = new Response(js, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "public, max-age=3600", "x-rtt-trains": "polar-ad" } });
  if (ctx) ctx.waitUntil(caches.default.put(key, res.clone()).catch(() => { }));
  return res;
}
// the ad's spot on a licensed Polar Express page: polar slide first, then the Christmas gift slide
function trPolarWatchRead(t) {
  if (!t.licensed) return "";
  // a plain-text credit under the ad: the book's author, Warner Bros.' trademark, and who runs this ride under license
  return `<div class="rtt-pex-ad" data-slides="polar,gifts" data-nosnippet role="region" aria-label="From Rally Takes the Train" style="box-sizing:border-box;margin:28px auto 0;max-width:1040px;min-height:296px"></div><script src="${TR_PEX_AD_PATH}" async></script><p class="rtt-pex-tm">${trEsc(trTmLine(t))}</p><style>@media(max-width:600px){.rtt-pex-ad{min-height:560px!important}}html.rtt-adfree .rtt-pex-ad{display:none!important}.rtt-pex-tm{max-width:1040px;margin:10px auto 0!important;font:400 13px/1.5 "Nunito",sans-serif!important;color:#6b625b!important}</style>`;
}
/* ---------- shared modules, written for each ride (Matt, Dec 2 2026: "dont trim, enhance") ----------
   The byline, gift guide, live globe and trademark line sit on every ride page. Each one now says something about
   this ride (its operator, town, state, next train, ages and when we last checked), so no two pages read alike. */
function trBodyName(t) { return t.licensed && t.town ? `the ${t.town} Polar Express` : trShortName(t); }
// the season strip in words, for screen readers: this ride's own running days, sold-out days and days already run
function trDayRanges(ds) {
  const out = []; let a = null, b = null;
  for (const d of ds) { if (b && trAddDays(b, 1) === d) { b = d; continue; } if (a) out.push([a, b]); a = b = d; }
  if (a) out.push([a, b]);
  const txt = out.map(([x, y]) => x === y ? trDateShort(x) : x.slice(0, 7) === y.slice(0, 7) ? `${trDateShort(x)} to ${+y.slice(8)}` : `${trDateShort(x)} to ${trDateShort(y)}`);
  return txt.length > 1 ? txt.slice(0, -1).join(", ") + " and " + txt[txt.length - 1] : txt[0] || "";
}
function trRunSummary(t, runDays, sold, day) {
  const past = runDays.filter((d) => d < day), soon = runDays.filter((d) => d >= day && !sold.has(d)), so = runDays.filter((d) => d >= day && sold.has(d));
  const parts = [`${t.railroad ? t.railroad + " runs " + trBodyName(t) : trCap(trBodyName(t)) + " runs"} on ${trPlural(runDays.length, "day")} in ${TR_YEAR}`];
  if (soon.length) parts.push(`trains still to come on ${trDayRanges(soon)}`);
  if (so.length) parts.push(`sold out on ${trDayRanges(so)}`);
  if (past.length) parts.push(`already ran on ${trDayRanges(past)}`);
  if (runDays.includes(day)) parts.push("and runs today");
  return parts.join("; ") + ".";
}
function trSeasonNow(t, day) {
  const left = trDeps(t).filter(([d]) => d >= day), days = [...new Set(left.map(([d]) => d))], open = days.filter((d) => !(t.sold_dates || []).includes(d));
  if (t.sold_out) return `Every ${TR_YEAR} date in ${t.town || "this town"} shows sold out for now.`;
  if (!days.length) return t.end && t.end < day ? `The ${TR_YEAR} season in ${t.town || "this town"} is over.` : `Dates in ${t.town || "this town"} are on ${t.railroad || "the railroad"}'s calendar.`;
  return `${trPlural(days.length, t.day_noun || "running day")} left in ${t.town || "this town"}${open.length < days.length ? `, ${open.length} not yet sold out` : ""}; the next is ${trDateLong(days[0])}.`;
}
function trCap(x) { return x ? x[0].toUpperCase() + x.slice(1) : x; }
function trMonDay(d) { const x = new Date(d + "T12:00:00Z"); return `${MON[x.getUTCMonth()]} ${x.getUTCDate()}`; }
function trByline(t, nmB) {
  const rr = t.railroad || "the railroad", when = t.sched_checked || (t.story && t.story.checked), n = t.story ? (t.story.sources || []).length : 0;
  const src = n ? `${trPlural(n, "page")} from ${rr}` : `${rr}'s own pages`, wh = when ? trMonDay(when) : "";
  return trV(t, "by", [
    `By the Rally Takes the Train family. For ${nmB} we read ${src}${wh ? `, last checked ${wh}` : ""}. Rally never sells ${t.town ? t.town + " " : ""}tickets${t.fhdn ? "" : " or takes a cut"}.`,
    `Written by the Rally Takes the Train family from ${src}${wh ? ` (checked ${wh})` : ""}. ${t.town ? t.town + " seats" : "Seats"} are sold only by ${rr}.`,
    `${wh ? `Checked ${wh} against ${src}` : `Taken from ${src}`} by the Rally Takes the Train family. We never sell ${nmB} tickets.`,
    `The Rally Takes the Train family put this ${t.town ? t.town + " " : ""}page together from ${src}${wh ? `, most recently on ${wh}` : ""}. ${rr} handles every booking.`]);
}
function trLivePeek(t, sn) { return trV(t, "lpk", [`This week's Christmas around the world, to watch from ${t.town || sn}`, `Live tree lightings and Santa, free from ${t.town || sn}`, `Christmas streaming from other towns, for ${t.town || sn} families`, `Other towns' Christmas, live, for ${t.town || sn}`, `Free live Christmas from around the world`]); }
function trV(t, key, arr) { return arr[trHash(String(t.id) + "|" + key) % arr.length]; }
// rides that share a town (two Georgetown Loop trains, two Thomaston trains) get different wording for the same slot:
// the choice is keyed on the town and offset by the ride's place among its siblings
function trSib(t) { const T = trState && trState.ix; if (!T || !t || !t.town) return 0; const k = String(t.town).toLowerCase(); T._sib = T._sib || new Map(); if (!T._sib.has(k)) T._sib.set(k, T.uniq.filter((x) => !x.dup_of && String(x.town || "").toLowerCase() === k).map((x) => x.id).sort()); return Math.max(0, T._sib.get(k).indexOf(t.id)); }
function trVS(t, key, arr) { return arr[(trHash(String(t.town || t.id) + "|" + key) + trSib(t)) % arr.length]; }
function trHash(x) { let h = 0; for (const c of String(x)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
function trLiveLine(t, sn, nmB, day) {
  const nx = trNextRun(t, day), town = t.town || sn;
  const wait = nx && nx > day ? `Counting down to ${trDateLong(nx)} and ${nmB}? ` : nx === day ? `Riding ${nmB} tonight? ` : "";
  const eve = `${TR_YEAR}-12-24`, gap = nx && nx < eve ? Math.round((Date.parse(eve) - Date.parse(nx)) / 864e5) : 0;
  const eveL = trV(t, "eve", [`${gap ? `${trPlural(gap, "day")} after the next ${town} train, ` : ""}Rally's train goes around the world live on Christmas Eve.`, `On Christmas Eve${gap ? `, ${trPlural(gap, "day")} after this ride's next date` : ""}, Rally's train circles the world live.`, `Then on December 24 Rally's own train travels the globe live${gap ? `, ${trPlural(gap, "day")} after the next ${town} departure` : ""}.`, `Christmas Eve brings Rally's live trip around the world${gap ? `, ${gap} days on from the next ${town} train` : ""}.`]);
  return wait + trV(t, "live", [
    `Rally's globe has tree lightings, markets, parades and Santa from the week of ${trMonDay(day)}, each filmed by its organizers, free to watch in ${town}. ${eveL}`,
    `From ${town}, watch this week's tree lightings, parades, markets and Santa visits on Rally's globe, streamed by the people who run them. ${eveL}`,
    `Christmas happening live around the world, week of ${trMonDay(day)}: parades, markets and tree lightings you can watch free from ${town}. ${eveL}`,
    `Between train days, ${town} families can watch other towns light their trees, open their markets and welcome Santa, live and free. ${eveL}`,
    `Rally streams Christmas from towns around the world, filmed by the organizers, at no cost to watch in ${town}. ${eveL}`,
    `Can't wait for the ${town} train? Rally's globe streams Santa, markets and lighted parades from other towns this week, free. ${eveL}`]);
}
function trGiftLine(t, nmB) {
  const ages = String(t.best_ages || "").split(/;\s*/)[0].replace(/\.$/, ""), n = (ages.match(/\d+/g) || []).map(Number).filter((x) => x >= 1 && x <= 10);
  const town = t.town || "this ride", rr = t.railroad || town, lead = ages && ages.length < 60 ? `${trCap(nmB)} suits ${ages.toLowerCase().replace(/^best for\s+/, "")}. ` : "";
  const lo = n[0] || 1, hi = n.length >= 2 ? n[n.length - 1] : 10;
  return lead + trV(t, "gift", [
    `For a train lover from ${lo} to ${hi} heading to ${town}, start at ${lo}, first wooden trains for ${town}'s youngest riders, and work up to ${hi}, sets to build and run after ${rr}'s ride.`,
    `Riding in ${town} with a ${lo} year old? Start at ${lo}. Older kids who loved ${rr}'s train can work up to ${hi}, where the sets get bigger.`,
    `Each age opens Rally's picks: wooden trains at ${lo}, real track layouts by ${hi}, all chosen for families who ride trains like the one in ${town}.`,
    `After ${rr}'s ride, keep the train going at home. Tap an age from ${lo} to ${hi} for gifts that suit it.`]);
}
function trTmLine(t) {
  const rr = t.railroad, town = t.town;
  return `THE POLAR EXPRESS\u2122 is a trademark of Warner Bros. Entertainment Inc.${rr ? ` ${rr} runs ${town ? town + "'s" : "this"} ride under license, and the ${town ? town + " " : ""}train retells Chris Van Allsburg's book.` : ""} Rally Takes the Train, an independent guide to ${town ? "the " + town : "this"} ride, is not affiliated with Warner Bros.${rr ? ` or with ${rr}` : ""}.`;
}
/* ---------- the train gift guides: an age explorer (Matt, Dec 2 2026) ---------- */
// "Have a train lover aged 1 to 10?" Each age is a gift tag that opens /gift-guides/best-christmas-train-gifts-for-N-year-olds.
var TR_GIFT_URL = (n) => `/gift-guides/best-christmas-train-gifts-for-${n}-year-olds`;
function trGifts(t, nmB) {
  const tags = Array.from({ length: 10 }, (_, i) => i + 1).map((n) => `<li><a class="rtt-gf__tag" href="${TR_GIFT_URL(n)}" data-gift-age="${n}" aria-label="Christmas train gifts for ${n === 1 ? "1 year olds" : n + " year olds"}"><span class="rtt-gf__n">${n}</span><span class="rtt-gf__l" data-l="${n === 1 ? "year old" : "year olds"}"></span></a></li>`).join("");
  return `<section class="rtt-gf" aria-labelledby="tr-gifts"><div class="rtt-gf__bow" aria-hidden="true"></div><p class="rtt-rp__eb rtt-gf__eb">Rally's train gift guides${t.town ? ` for ${trEsc(t.town)} families` : ""}</p><h2 class="rtt-gf__h" id="tr-gifts">Have a train lover aged 1 to 10?</h2><p class="rtt-gf__p">${trEsc(trGiftLine(t, nmB))}</p><ul class="rtt-gf__ages" role="list" aria-label="Christmas train gift guides by age">${tags}</ul></section><script id="rtt-gf-js">(function(){var g=document.querySelector(".rtt-gf");g&&g.addEventListener("click",function(e){var a=e.target.closest("a[data-gift-age]");if(a)try{window.gtag&&gtag("event","gift_guide_click",{age:+a.getAttribute("data-gift-age"),place:"train_ride",ride:${JSON.stringify(t.id)}})}catch(x){}})})();</script>`;
}
/* ---------- internal links between rides and the events around them (Matt, Dec 2 2026) ---------- */
// 1. A ride page: "Make a day of it near <town>": live Christmas event pages within 25 miles of the depot that are on
//    while the train runs (the ones on a train day first), and the city guides around it. From the events database,
//    one query per ride per day, cached.
// 2. Every other Christmas event page: "Christmas trains near <city>": the rides within 60 miles of the event.
// Dec 6 2026: the query starts from the places in the box (CROSS JOIN fixes that order). Starting from every live event
// page read about 66,000 rows a call; this reads about 9,000 for the same rows (checked on the live database).
var TR_DAYOUT_SQL = `SELECT pg.slug, COALESCE(pg.title, e.canonical_name) AS name, p.name AS city, substr(p.subdivision_iso, 4) AS st,
  p.lat, p.lng, ed.start_date, ed.end_date, ed.is_free
FROM places p
CROSS JOIN events_v3 e ON e.place_id = p.place_id
CROSS JOIN editions ed ON ed.event_id = e.event_id
JOIN pages pg ON pg.event_id = ed.event_id AND pg.kind = 'event' AND pg.status = 'live' AND pg.lang = 'en-US'
WHERE ed.season = ?1 AND ed.end_date >= ?2 AND ed.start_date <= ?3
  AND p.lat BETWEEN ?4 AND ?5 AND p.lng BETWEEN ?6 AND ?7
LIMIT 300`;
var TR_EVPLACE_SQL = `SELECT p.lat, p.lng, p.name AS city, substr(p.subdivision_iso, 4) AS st
FROM pages pg JOIN events_v3 e ON e.event_id = pg.event_id JOIN places p ON p.place_id = e.place_id
WHERE pg.slug = ?1 AND pg.kind = 'event' AND pg.lang = 'en-US' LIMIT 1`;
async function trDayOut(env, t, T) {
  if (!env || !env.EVENTS_DB || t.lat == null) return null;
  const day = trLocal(t.tz).day, end = t.end && t.end > day ? t.end : trAddDays(day, 21);
  const key = `https://rtt-trains.internal/dayout/${t.id}/${day}`;
  try { const hit = await caches.default.match(key); if (hit) return await hit.json(); } catch (e) { }
  let rows = [];
  try { rows = (await env.EVENTS_DB.prepare(TR_DAYOUT_SQL).bind(TR_YEAR, day, end, t.lat - 0.4, t.lat + 0.4, t.lng - 0.5, t.lng + 0.5).all()).results || []; }
  catch (e) { console.log("day out", e && e.message); return null; }
  const out = { ev: trDayOutPick(t, T, rows, day) };
  try { await caches.default.put(key, new Response(JSON.stringify(out), { headers: { "content-type": "application/json", "cache-control": "public, max-age=21600" } })); } catch (e) { }
  return out;
}
// events within 25 miles, not train rides (those have their own list), the ones on a train day first, then nearest
function trDayOutPick(t, T, rows, day) {
  const runs = (t.exact && t.dates ? t.dates : []).filter((d) => d >= day && !(t.sold_dates || []).includes(d));
  const own = t.event ? String(t.event).split("/").pop() : "", seen = new Set();
  return rows.map((x) => ({ ...x, d: trMiles(t, { lat: +x.lat, lng: +x.lng }) }))
    .filter((x) => x.slug && x.name && x.d <= 25 && x.slug !== own && !T.byPage.has(`/christmas-events/${x.slug}`) && !seen.has(x.slug) && seen.add(x.slug))
    .map((x) => { const both = runs.filter((d) => d >= x.start_date && d <= x.end_date); return { slug: x.slug, name: x.name, city: x.city || "", st: x.st || "", d: Math.round(x.d), start: x.start_date, end: x.end_date, free: !!x.is_free, both: both.slice(0, 3), nboth: both.length }; })
    .sort((a, b) => (b.nboth > 0) - (a.nboth > 0) || a.d - b.d).slice(0, 4);
}
// the city guides around a ride (city_near turned around), nearest first
function trRideCities(T, t) {
  if (!T._rideCities) { const m = new Map(); for (const [path, list] of Object.entries(T.cityNear || {})) for (const [id, d] of list) { if (!m.has(id)) m.set(id, []); m.get(id).push([path, d]); } T._rideCities = m; }
  return (T._rideCities.get(t.id) || []).filter(([, d]) => d <= 40).sort((a, b) => a[1] - b[1]).slice(0, 4);
}
function trCityName(path) { const leaf = String(path).split("/").pop().replace(/-[a-z]{2}$/, ""); return leaf.split("-").map((w) => w ? w[0].toUpperCase() + w.slice(1) : w).join(" "); }
function trDayOutHtml(t, T, out, day) {
  const ev = (out && out.ev) || [], cities = trRideCities(T, t), sl = T.links && T.links[t.state], sev = sl && sl.events;
  if (!ev.length && !cities.length && !sev) return "";
  const where = t.town || trStateName(t);
  const when = (x) => x.nboth ? `On train day${x.nboth > 1 ? "s" : ""} ${x.both.map((d) => `${WDN[trWd(d)].slice(0, 3)} ${trDateShort(d)}`).join(", ")}${x.nboth > 3 ? " and more" : ""}` : x.start === x.end ? trDateShort(x.start) : `${trDateShort(x.start < day ? day : x.start)} to ${trDateShort(x.end)}`;
  const cards = ev.map((x) => `<li><a class="rtt-rp__nc" href="/christmas-events/${trEsc(x.slug)}"><span class="rtt-rp__mi"><b>${Math.max(1, x.d)}</b>${x.d === 1 ? "mile" : "miles"}</span><span class="rtt-rp__nb"><span class="rtt-rp__nt">${trEsc(trClip(x.name, 70))}</span><span class="rtt-rp__nm">${trEsc([x.city && x.st ? `${x.city}, ${x.st}` : x.city, when(x)].filter(Boolean).join(" · "))}</span>${x.free || x.nboth ? `<span class="rtt-tr__tags">${x.nboth ? '<span class="rtt-tr__tag rtt-tr__tag--wk">Same day as the train</span>' : ""}${x.free ? '<span class="rtt-tr__tag">Free</span>' : ""}</span>` : ""}</span><span class="rtt-rp__ng" aria-hidden="true">→</span></a></li>`).join("");
  // sister rides leave from the same depot and list the same towns: each says it its own way
  const cv = trSisIdx(t, T) % 3, mi5 = (d) => Math.round(d / 5) * 5;
  const chips = cities.map(([p, d]) => `<a class="rtt-tr__chip" href="${trEsc(p)}">${cv === 1 ? `${trEsc(trCityName(p))} Christmas events${d >= 5 ? ` <b>${mi5(d)} mi</b>` : ""}` : cv === 2 ? `What's on in ${trEsc(trCityName(p))}${d >= 5 ? `, ${mi5(d)} miles away` : ""}` : `Christmas events in ${trEsc(trCityName(p))}${d >= 5 ? ` <b>${mi5(d)} mi</b>${t.town ? `<span class="rtt-tr-sr"> from ${trEsc(t.town)}</span>` : ""}` : ""}`}</a>`).join("");
  const nb = ev.filter((x) => x.nboth).length;
  const peek = ev.length ? `${trPlural(ev.length, "Christmas event")} within 25 miles${nb ? `, ${nb} on a train day` : ""}` : cities.length ? `Christmas events in ${cities.map(([p]) => trCityName(p)).slice(0, 3).join(", ")}` : `${trNumFmt(sev[1])} Christmas events across ${trStateName(t)}`;
  return trAcc("dayout", "rtt-rp__nearsec", "tr-dayout", `Make a day of it near ${trEsc(where)}`, trEsc(peek),
    `${ev.length ? `<p class="rtt-rp__lvp rtt-rp__dop">${trEsc(trV(t, "dop", [`Pair ${trBodyName(t)} with something else Christmassy within 25 miles of ${where}. Events on the same day as one of its trains come first.`, `Christmas events within 25 miles of ${where}, the ones on a ${trShortName(t)} day listed first.`, `Turn the ${where} train into a full day: these are the nearest Christmas events, same-day ones at the top.`]))}</p><ul class="rtt-rp__near" role="list">${cards}</ul>` : ""}${chips || sev ? `<p class="rtt-rp__dop2">Every Christmas event around ${trEsc(where)}:</p><div class="rtt-tr__chips">${chips}${sev ? `<a class="rtt-tr__chip" href="${trEsc(sev[0])}">All ${trNumFmt(sev[1])} Christmas events in ${trEsc(trStateName(t))}</a>` : ""}</div>` : ""}`);
}
// every other Christmas event page: the Christmas trains within 60 miles of the event
async function trEventNearLayer(html, path, T, env) {
  if (!env || !env.EVENTS_DB || /id="rtt-tr-(?:city|event|evnear)"/.test(html)) return null;
  const slug = path.split("/").pop(), key = `https://rtt-trains.internal/evplace/${slug}`;
  let pl = null;
  try { const hit = await caches.default.match(key); if (hit) pl = await hit.json(); } catch (e) { }
  if (!pl) {
    try { pl = (await env.EVENTS_DB.prepare(TR_EVPLACE_SQL).bind(slug).first()) || { none: 1 }; } catch (e) { return null; }
    try { await caches.default.put(key, new Response(JSON.stringify(pl), { headers: { "content-type": "application/json", "cache-control": "public, max-age=86400" } })); } catch (e) { }
  }
  if (!pl || pl.none || pl.lat == null) return null;
  return trEventNearHtml(html, pl, T);
}
function trEventNearHtml(html, pl, T) {
  const me = { lat: +pl.lat, lng: +pl.lng };
  const near = T.uniq.filter((t) => t.lat != null && trDayState(t, trLocal(t.tz).day) !== "ended").map((t) => [t, trMiles(me, t)]).filter(([, d]) => d <= 60).sort((a, b) => a[1] - b[1]).slice(0, 3);
  if (!near.length) return null;
  const day = trLocal(near[0][0].tz).day, city = pl.city || "here";
  const block = `${TR_CSS}<section class="rtt-tr" id="rtt-tr-evnear" aria-labelledby="tr-evnear"><h2 class="rtt-tr__h2" id="tr-evnear">Christmas trains near ${trEsc(city)}</h2>
<p class="rtt-tr__lede">Make it a Christmas day out: ${near.length === 1 ? "this Christmas train runs" : `these ${trNum(near.length)} Christmas trains run`} within an hour or so.</p>
<ul class="rtt-tr__list" role="list">${trBkFirst(near, (x) => x[0]).map(([t, d]) => trRow(t, day, { miles: d < 5 ? null : d, withState: true })).join("")}</ul>
<a class="rtt-tr__all rtt-tr__all--ghost" href="${trGuideUrl(near[0][0].state)}"><span>Every Christmas train in ${trEsc(trStateName(near[0][0]))}</span><span aria-hidden="true">→</span></a></section>`;
  const at = html.search(/<section class="rvx-(?:faq|more)\b|<div class="rvx-more\b|<h2[^>]*id="faq"|<[a-z]+[^>]*id="weekly-emails"/);
  if (at < 0) return null;
  return html.slice(0, at) + block + html.slice(at);
}

/* ---------- ride page sections (Dec 2 2026, Matt: more genuine, better designed) ---------- */
// how another ride sits against this one: direction and distance, and the days both run, for planning a second trip
function trDir(a, b) {
  if (a.lat == null || b.lat == null) return "";
  const r = Math.PI / 180, y = Math.sin((b.lng - a.lng) * r) * Math.cos(b.lat * r), x = Math.cos(a.lat * r) * Math.sin(b.lat * r) - Math.sin(a.lat * r) * Math.cos(b.lat * r) * Math.cos((b.lng - a.lng) * r);
  return ["north", "northeast", "east", "southeast", "south", "southwest", "west", "northwest"][Math.round(((Math.atan2(y, x) / r) + 360) % 360 / 45) % 8];
}
function trPairLine(from, x, miles, day) {
  if (!from || !from.town) return "";
  const dir = trDir(from, x), mi = isFinite(miles) ? Math.max(5, Math.round(miles / 5) * 5) : null;
  const a = new Set((from.dates || []).filter((d) => d >= day)), both = (x.dates || []).filter((d) => d >= day && a.has(d));
  const parts = [mi != null && dir ? ((arr) => arr[(trHash(String(from.town) + "|" + x.id) + trSib(from)) % arr.length])([`${mi} mi ${dir}`]) : "", both.length ? `same day${both.length > 1 ? "s" : ""} ${both.slice(0, 3).map(trMonDay).join(", ")}${both.length > 3 ? " and more" : ""}` : "", x.licensed && from.licensed ? "another licensed Polar Express" : x.steam ? "steam hauled" : ""].filter(Boolean);
  return parts.length ? trCap(parts.join("; ")) + "." : "";
}
function trNearCard(x, day, miles, withState, from) {
  const mi = isFinite(miles) ? Math.max(5, Math.round(miles / 5) * 5) : null;
  const pair = trPairLine(from, x, miles, day);
  // the card names the ride and how it relates to this one (distance, shared days); its dates and prices are one tap away
  const meta = [x.town ? `${x.town}, ${x.st}` : x.st, trDayState(x, day) === "ended" ? `over for ${TR_YEAR}` : ""].filter(Boolean).join(" · ");
  return `<li data-tr="${trEsc(x.id)}"><a class="rtt-rp__nc" href="${trEsc(x.page)}" data-tr-go>${mi != null ? `<span class="rtt-rp__mi"><b>${mi}</b>miles</span>` : ""}<span class="rtt-rp__nb"><span class="rtt-rp__nt">${trEsc(trShortName(x))}</span><span class="rtt-rp__nm">${trEsc(meta)}</span></span><span class="rtt-rp__ng" aria-hidden="true">→</span></a></li>`;
}
var TR_AD = { client: "ca-pub-9969492367151468", slot: "8923300643", layout: "-hh+z+68-1u-8p" };
function trAccJs() { return `<script id="rtt-rp-acc-js">(function(){var R=document.querySelector(".rtt-wk[data-tr-ride]");if(!R)return;
function noAds(){try{if(window.rttNoAds||document.documentElement.classList.contains("rtt-adfree")||localStorage.getItem("rtt-adfree")||sessionStorage.getItem("rtt-af-v")==="1")return true}catch(e){}return false}
var asked=false;function lib(){if(asked||document.querySelector('script[src*="adsbygoogle.js"]')){asked=true;return}asked=true;var s=document.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${TR_AD.client}";document.head.appendChild(s)}
function ad(d){if(noAds()||d.querySelector(".rtt-rp__ad")||R.querySelectorAll(".rtt-rp__ad").length>=2)return;var w=document.createElement("div");w.className="rtt-rp__ad";w.innerHTML='<span class="rtt-rp__adl">Advertisement</span><ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="${TR_AD.layout}" data-ad-client="${TR_AD.client}" data-ad-slot="${TR_AD.slot}"></ins>';d.querySelector(".rtt-rp__body").appendChild(w);lib();try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}}
function live(d){var box=d.querySelector("[data-tr-live-lazy]");if(!box||box.getAttribute("data-done"))return;box.setAttribute("data-done","1");box.setAttribute("data-tr-live","");(__LIVEFN__)()}
[].forEach.call(R.querySelectorAll("details.rtt-rp__acc"),function(d){d.addEventListener("toggle",function(){if(!d.open)return;var k=d.getAttribute("data-acc");if(k==="live")live(d);ad(d);if(!d.getAttribute("data-seen")){d.setAttribute("data-seen","1");try{window.gtag&&gtag("event","ride_section_open",{section:k})}catch(e){}}})});
if(location.hash){var t=document.getElementById(location.hash.slice(1));var d=t&&t.closest("details.rtt-rp__acc");if(d)d.open=true}
})();</script>`.replace("__LIVEFN__", TR_LIVE_JS.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "").replace(/\)\(\);\s*$/, ")")); }
// Dec 7 2026 (Matt): Google auto ads are excluded from /christmas-train-rides/ in AdSense (their small in-page units
// sat 2,300 to 5,500px down and were about 35% viewable). Ride pages get the in-feed unit 8923300643 instead, in up to
// three spots between sections, where readers are:
//   1. after the day and time picker, before "The ride at a glance" (the first thing below the ticket action)
//   2. after "The ride at a glance", before the story notes
//   3. after "The closest Christmas train", before "Make a day of it"
// Never between the ticket box and the picker, so nothing sits between a family and the Get tickets button.
// Each slot is filled only when it comes within 600px of the screen (lazy), which keeps viewability high and the
// page light. Pass holders and the museum kids view never get one (rttAdGate / noAds), same as the drop-down ads.
var TR_INFEED_JS = `<script id="rtt-rp-infeed-js">(function(){var R=document.querySelector(".rtt-wk[data-tr-ride]");if(!R)return;
function noAds(){try{if(window.rttNoAds||document.documentElement.classList.contains("rtt-adfree")||localStorage.getItem("rtt-adfree")||sessionStorage.getItem("rtt-af-v")==="1")return true}catch(e){}return false}
if(noAds())return;
var C="${TR_AD.client}",S="${TR_AD.slot}",K="${TR_AD.layout}";
function lib(){if(document.querySelector('script[src*="adsbygoogle.js"]'))return;var s=document.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+C;document.head.appendChild(s)}
var spots=[[R.querySelector("#tr-pick"),"after"],[R.querySelector(".rtt-gl"),"after"],[R.querySelector(".rtt-rpmt"),"after"]];
var boxes=[];spots.forEach(function(p,n){var el=p[0];if(!el||!el.parentNode)return;var w=document.createElement("div");w.className="rtt-rp__feed";w.setAttribute("data-feed",String(n+1));w.innerHTML='<span class="rtt-rp__adl">Advertisement</span>';el.parentNode.insertBefore(w,el.nextSibling);boxes.push(w)});
if(!boxes.length)return;
function fill(w){if(w.getAttribute("data-on"))return;w.setAttribute("data-on","1");var i=document.createElement("ins");i.className="adsbygoogle";i.style.display="block";i.setAttribute("data-ad-format","fluid");i.setAttribute("data-ad-layout-key",K);i.setAttribute("data-ad-client",C);i.setAttribute("data-ad-slot",S);w.appendChild(i);lib();try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}try{window.gtag&&gtag("event","ride_feed_ad",{spot:w.getAttribute("data-feed")})}catch(e){}}
function go(){if(!("IntersectionObserver"in window)){boxes.forEach(fill);return}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);fill(e.target)}})},{rootMargin:"600px 0px"});boxes.forEach(function(b){io.observe(b)})}
(window.rttAdGate||function(f){f()})(go)})();</script>`;
// styles: its own class (rtt-rp__feed), so the drop-down ads' cap of two (.rtt-rp__ad) is not used up; room above and
// below between sections; a slot not yet near the screen has no height, and one Google leaves unfilled is hidden
var TR_INFEED_CSS = `<style id="rtt-rp-infeed-css">.rtt-rp__feed{margin:28px auto;max-width:780px;min-height:120px}.rtt-rp__feed:not([data-on]){height:0;min-height:0;margin:0 auto;overflow:hidden}.rtt-rp__feed:has(ins[data-ad-status="unfilled"]){display:none!important}html.rtt-adfree .rtt-rp__feed,html.rtt-kids-mode .rtt-rp__feed{display:none!important}.rtt-rp__feed .rtt-rp__adl{display:block;margin:0 0 6px;text-align:center;font:700 10.5px/1.6 "Nunito",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#6f675e}</style>`;
var TR_RP_CSS = `<style id="rtt-rp-css">
/* anchors land below the sticky Christmas Live bar, the promo bar and the jump bar (about 150px on a phone) */
.rtt-post [id],.rtt-ag [id],.rtt-mt [id]{scroll-margin-top:160px}
svg.rtt-lights{display:none!important}
.rtt-wk[data-tr-ride] .rtt-ag__sum{font:500 18px/1.6 "Nunito",sans-serif!important;color:#2b2622!important;max-width:62ch}
.rtt-rp__by{display:flex;align-items:center;gap:10px;margin:12px 0 4px!important;font:600 13.5px/1.45 "Nunito",sans-serif;color:#6b5b4b;max-width:62ch}
.rtt-rp__by img{width:40px;height:40px;flex:0 0 auto;border-radius:50%;box-shadow:0 4px 10px -4px rgba(23,34,53,.45)}
.rtt-rp__eb{margin:0 0 4px!important;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#b8443a}
.rtt-rp__eb span{display:inline-block;margin-right:4px}
.rtt-rp__notes{position:relative;margin:26px 0 0}
.rtt-rp__notes>.rtt-rp__eb{padding-left:4px}
.rtt-wk[data-tr-ride] .rtt-rp__st .rtt-wk__a{font:400 16px/1.7 "Nunito",sans-serif!important;color:#3d3631!important}
.rtt-wk[data-tr-ride] .rtt-rp__st .rtt-wk__a+.rtt-wk__a{margin-top:10px!important}
.rtt-wk[data-tr-ride] .rtt-rp__st .rtt-rp__first{font:500 17.5px/1.7 "Nunito",sans-serif!important;color:#2b2622!important}
.rtt-wk[data-tr-ride] .rtt-rp__acc{margin:12px 0 0!important;padding:0!important;background:#fff;border:1px solid rgba(43,38,34,.08);border-radius:20px;overflow:hidden;transition:box-shadow .2s}
.rtt-wk[data-tr-ride] .rtt-rp__acc[open]{box-shadow:0 18px 36px -28px rgba(23,34,53,.55)}
.rtt-rp__sum{display:flex;align-items:center;gap:14px;padding:18px 20px;cursor:pointer;list-style:none;-webkit-tap-highlight-color:transparent}
.rtt-rp__sum::-webkit-details-marker{display:none}.rtt-rp__sum::marker{content:""}
.rtt-rp__sum:hover .rtt-rp__chev{background:#fde8e3}
.rtt-rp__sum:focus-visible{outline:3px solid #ee7b6c;outline-offset:-3px;border-radius:20px}
.rtt-rp__sh{display:flex;flex-direction:column;gap:3px;flex:1;min-width:0}
.rtt-wk[data-tr-ride] .rtt-rp__acc .rtt-wk__h2{margin:0!important;font-size:clamp(19px,2.6vw,23px)!important;line-height:1.2!important}
.rtt-rp__peek{font:600 14px/1.45 "Nunito",sans-serif;color:#7a6d62;overflow:hidden;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical}
.rtt-rp__acc[open] .rtt-rp__peek{display:none}
.rtt-rp__chev{position:relative;flex:0 0 36px;height:36px;border-radius:50%;background:#f6eee3;transition:transform .25s,background .15s}
.rtt-rp__chev::before{content:"";position:absolute;left:50%;top:44%;width:9px;height:9px;border-right:2.5px solid #b8443a;border-bottom:2.5px solid #b8443a;transform:translate(-50%,-50%) rotate(45deg)}
.rtt-rp__acc[open] .rtt-rp__chev{transform:rotate(180deg)}
.rtt-rp__body{padding:0 20px 20px}
.rtt-rp__acc[open] .rtt-rp__body{animation:rtt-rp-open .3s ease-out}
@keyframes rtt-rp-open{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.rtt-rp__dot{display:grid;place-items:center;flex:0 0 34px;height:34px;border-radius:50%;background:#2f5d46;color:#fff;font:800 14px/1 "Nunito",sans-serif}
.rtt-rp__st .rtt-rp__body{padding-left:68px}
.rtt-rp__notes--one .rtt-rp__dot{display:none}.rtt-rp__notes--one .rtt-rp__st .rtt-rp__body{padding-left:20px}
.rtt-wk[data-tr-ride] .rtt-rp__acc .rtt-rp__nc,.rtt-wk[data-tr-ride] .rtt-rp__acc .rtt-rp__qa{background:#fbf8f2}
.rtt-wk[data-tr-ride] .rtt-rp__livesec .rtt-rp__sum,.rtt-wk[data-tr-ride] .rtt-rp__livesec .rtt-wk__h2{color:#fff!important}
.rtt-rp__livesec .rtt-rp__peek{color:rgba(255,255,255,.7)}
.rtt-rp__livesec .rtt-rp__chev{background:rgba(255,255,255,.12)}.rtt-rp__livesec .rtt-rp__chev::before{border-color:#f2c14e}
.rtt-rp__livesec .rtt-rp__sum:hover .rtt-rp__chev{background:rgba(255,255,255,.22)}
.rtt-rp__ad{margin:18px 0 0;padding:12px 0 0;border-top:1px dashed rgba(43,38,34,.15);min-height:120px}
.rtt-rp__adl{display:block;margin:0 0 6px;font:800 10.5px/1.2 "Nunito",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#6b5f55;text-align:center}
.rtt-rp__livesec .rtt-rp__ad{border-color:rgba(255,255,255,.2)}.rtt-rp__livesec .rtt-rp__adl{color:rgba(255,255,255,.55)}
@media (prefers-reduced-motion:reduce){.rtt-rp__acc[open] .rtt-rp__body{animation:none}.rtt-rp__chev{transition:none}}
.rtt-gf{position:relative;margin:28px 0 0;padding:26px 24px 24px;border-radius:22px;overflow:hidden;color:#fff;background:linear-gradient(90deg,transparent calc(100% - 74px),#f2c14e calc(100% - 74px),#f2c14e calc(100% - 56px),transparent calc(100% - 56px)),repeating-linear-gradient(135deg,rgba(255,255,255,.06) 0 14px,transparent 14px 28px),linear-gradient(160deg,#b8443a,#8f2d27)}
.rtt-gf>*{position:relative;z-index:1}
.rtt-gf__bow{position:absolute!important;right:33px;top:-4px;width:64px;height:46px;z-index:0!important;background:radial-gradient(circle at 50% 50%,#e0a82e 0 7px,transparent 8px),radial-gradient(ellipse 15px 11px at 30% 50%,#f2c14e 98%,transparent),radial-gradient(ellipse 15px 11px at 70% 50%,#f2c14e 98%,transparent)}
.rtt-gf__eb,.rtt-gf .rtt-rp__eb{color:#ffe6a6!important;margin:0 0 4px!important}
.rtt-gf__h{margin:0 0 6px!important;padding-right:90px;font:600 clamp(23px,3.4vw,30px)/1.15 "Fraunces",Georgia,serif!important;color:#fff!important}
.rtt-gf__p{margin:0 0 16px!important;max-width:min(58ch,calc(100% - 90px));font:500 15.5px/1.55 "Nunito",sans-serif;color:rgba(255,255,255,.9)}
.rtt-gf__ages{position:relative;z-index:2!important;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:8px;margin:0!important;padding:0!important;list-style:none!important}
.rtt-gf__ages li{margin:0!important;padding:0!important}.rtt-gf__ages li::before{display:none!important;content:none!important}
.rtt-gf__tag{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:20px 4px 10px;border-radius:10px 10px 14px 14px;background:#fffdf8;color:#2b2622!important;text-decoration:none!important;box-shadow:0 10px 18px -12px rgba(0,0,0,.6);transform:rotate(var(--r,0deg));transition:transform .15s}
.rtt-gf__ages li:nth-child(odd) .rtt-gf__tag{--r:-2deg}.rtt-gf__ages li:nth-child(even) .rtt-gf__tag{--r:2deg}
.rtt-gf__tag::before{content:"";position:absolute;top:7px;left:50%;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:#b8443a;box-shadow:inset 0 0 0 2px #fffdf8,0 0 0 1.5px #e0a82e}
.rtt-gf__tag:hover,.rtt-gf__tag:focus-visible{transform:rotate(0) translateY(-3px) scale(1.04)}
.rtt-gf__n{font:600 28px/1 "Fraunces",Georgia,serif;color:#b8443a}
.rtt-gf__l::after{content:" " attr(data-l)}
.rtt-gf__l{font:800 10.5px/1.2 "Nunito",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#6b5b4b;text-align:center}
@media (max-width:640px){.rtt-gf{padding:22px 16px 18px}.rtt-gf__ages{grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}.rtt-gf__bow{display:none}.rtt-gf__h{padding-right:0}.rtt-gf__p{max-width:none}.rtt-gf{background:repeating-linear-gradient(135deg,rgba(255,255,255,.06) 0 14px,transparent 14px 28px),linear-gradient(160deg,#b8443a,#8f2d27)}}
.rtt-wk[data-tr-ride] a:focus-visible,.rtt-wk[data-tr-ride] button:focus-visible,.rtt-wk[data-tr-ride] summary:focus-visible{outline:3px solid #b8443a!important;outline-offset:3px!important}
.rtt-rp__livesec a:focus-visible,.rtt-rp__livesec summary:focus-visible,.rtt-gf a:focus-visible{outline-color:#f2c14e!important}
.rtt-rp__dop{margin:0 0 4px!important;color:#5f5650!important}.rtt-rp__dop2{margin:16px 0 0!important;font:800 13px/1.3 "Nunito",sans-serif;color:#6b5b4b}
.rtt-rp__tip{position:relative;margin:14px 0 0;padding:16px 20px 16px 22px;border-radius:16px;background:#fff6d9;border:1px dashed #e6c25b;transform:rotate(-.4deg)}
.rtt-rp__tip b{display:block;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#8a6410}
.rtt-rp__tip p{margin:4px 0 0!important;font:600 15.5px/1.55 "Nunito",sans-serif;color:#3d3631}
.rtt-rp__near{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:12px 0 0!important;padding:0!important;list-style:none!important}
.rtt-rp__near li{display:flex;margin:0!important;padding:0!important}.rtt-rp__near li:last-child:nth-child(odd){grid-column:1/-1}.rtt-rp__near li::before{display:none!important;content:none!important}
.rtt-rp__nc{position:relative;display:flex;align-items:flex-start;gap:14px;flex:1;padding:16px;border-radius:18px;background:#fff;border:1px solid rgba(43,38,34,.08);color:#2b2622!important;text-decoration:none!important;transition:transform .15s,box-shadow .15s}
.rtt-rp__nc:hover{transform:translateY(-2px);box-shadow:0 14px 28px -20px rgba(23,34,53,.6)}
.rtt-rp__mi{display:grid;place-content:center;width:58px;height:58px;flex:0 0 auto;border-radius:50%;background:radial-gradient(1px 1px at 30% 25%,#fff 50%,transparent 52%),linear-gradient(160deg,#172235,#24365a);color:rgba(255,255,255,.75);font:800 10px/1.1 "Nunito",sans-serif;letter-spacing:.08em;text-transform:uppercase;text-align:center}
.rtt-rp__mi b{display:block;font:600 21px/1 "Fraunces",Georgia,serif;letter-spacing:0;color:#f2c14e}
.rtt-rp__nb{display:flex;flex-direction:column;gap:3px;min-width:0;padding-right:34px}
.rtt-rp__nt{font:600 17.5px/1.25 "Fraunces",Georgia,serif}
.rtt-rp__nm{font:600 13px/1.4 "Nunito",sans-serif;color:#6b5b4b}.rtt-rp__np{display:block;margin-top:3px;font:600 13px/1.4 "Nunito",sans-serif;color:#2f5d46}
.rtt-rp__nb .rtt-tr__tags{margin-top:6px}
.rtt-rp__ng{position:absolute;right:14px;top:14px;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#fde8e3;color:#b8443a;font-weight:800}
.rtt-rp__qgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:12px 0 0}
.rtt-rp__qa:last-child:nth-child(odd){grid-column:1/-1}
.rtt-rp__qa{position:relative;padding:16px 18px 16px 52px;border-radius:18px;background:#fff;border:1px solid rgba(43,38,34,.08)}
.rtt-rp__qa::before{content:"Q";position:absolute;left:14px;top:14px;display:grid;place-items:center;width:26px;height:26px;border-radius:8px;background:#fde8e3;color:#b8443a;font:800 14px/1 "Fraunces",Georgia,serif}
.rtt-wk[data-tr-ride] .rtt-rp__qa .rtt-wk__q{margin:0 0 6px!important;font:800 16px/1.35 "Nunito",sans-serif!important;color:#2b2622!important}
.rtt-wk[data-tr-ride] .rtt-rp__qa .rtt-wk__a{font:400 15px/1.6 "Nunito",sans-serif!important}
.rtt-rp__more{margin:28px 0 0;padding:22px;border-radius:22px;background:linear-gradient(180deg,#f6eee3,#fbf8f2)}
.rtt-rp__mgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:8px 0 12px}
.rtt-wk[data-tr-ride] .rtt-rp__mt{display:grid!important;grid-template-columns:1fr auto;align-items:end;gap:4px 12px;min-height:118px;margin:0!important;padding:18px 18px 16px!important;border-radius:18px!important;background:radial-gradient(1.2px 1.2px at 80% 20%,#fff 50%,transparent 52%),radial-gradient(1px 1px at 60% 70%,#ffe9a8 50%,transparent 52%),linear-gradient(160deg,#172235,#24365a)!important}
.rtt-rp__mt small{grid-column:1/-1;align-self:start;font:800 11px/1.3 "Nunito",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f2c14e}
.rtt-wk[data-tr-ride] .rtt-rp__mt>span:not(.rtt-ag__all-go){font:600 18px/1.3 "Fraunces",Georgia,serif!important;color:#fff!important}
.rtt-rp__more .rtt-nextup{margin:0!important}
.rtt-wk[data-tr-ride] .rtt-rp__livesec{margin-top:12px;border-radius:22px;background:radial-gradient(1.3px 1.3px at 12% 18%,#fff 50%,transparent 52%),radial-gradient(1px 1px at 38% 10%,#fff 50%,transparent 52%),radial-gradient(1.5px 1.5px at 66% 22%,#ffe9a8 50%,transparent 52%),radial-gradient(1px 1px at 88% 14%,#fff 50%,transparent 52%),linear-gradient(170deg,#0b1328,#172235 55%,#24365a);color:#fff}
.rtt-rp__livesec .rtt-rp__eb{display:flex;margin:0 0 2px!important;align-items:center;gap:8px;color:#f2c14e}
.rtt-rp__livesec .rtt-rp__eb i{width:9px;height:9px;border-radius:50%;background:#e2483d;animation:rtt-gl-dot 1.6s ease-out 3}
.rtt-wk[data-tr-ride] .rtt-rp__livesec .rtt-wk__h2{color:#fff!important;margin:2px 0 6px!important}
.rtt-rp__lvp{margin:0 0 4px!important;max-width:62ch;font:500 15.5px/1.55 "Nunito",sans-serif;color:rgba(255,255,255,.82)}
.rtt-wk[data-tr-ride] .rtt-rp__livesec .rtt-tr__live a{color:#fff!important}
.rtt-wk[data-tr-ride] .rtt-rp__livesec .rtt-tr__live i{color:rgba(255,255,255,.65)}
.rtt-wk[data-tr-ride] .rtt-rp__livesec .rtt-tr__live img{background:#24365a}
.rtt-rp__lvgo{display:inline-flex;align-items:center;gap:10px;min-height:44px;margin:16px 0 0;padding:10px 20px;border-radius:999px;background:#f2c14e;color:#172235!important;font:800 15px/1.2 "Nunito",sans-serif;text-decoration:none!important}
.rtt-rp__lvgo:hover{background:#ffd76a}
@media (max-width:640px){.rtt-rp__sum{padding:16px}.rtt-rp__body,.rtt-rp__st .rtt-rp__body{padding:0 16px 16px}.rtt-rp__dot{flex-basis:30px;height:30px;font-size:13px}.rtt-rp__peek{-webkit-line-clamp:2}.rtt-rp__qgrid,.rtt-rp__mgrid,.rtt-rp__near{grid-template-columns:1fr}.rtt-tr__live{grid-template-columns:repeat(3,minmax(0,1fr))}.rtt-wk[data-tr-ride] .rtt-rp__st .rtt-rp__first{font-size:16.5px!important}.rtt-rp__more{padding:16px}.rtt-wk[data-tr-ride] .rtt-ag__sum{font-size:17px!important}}
</style>`;
/* ---------- a ride's own page (rides without an event page) ---------- */
/* ---------- sister rides (Dec 3 2026, Matt: every ride page 80%+ unique) ----------
   Rides from the same railroad, or leaving from the same depot, share some story text (the cars, the depot, parking).
   That text stays on one of them (the one with the fullest story); the other page keeps its own paragraphs, points to
   the sister ride for the shared ones, and gets a comparison of the rides built from the data. */
function trShingles(x) { const w = String(x || "").toLowerCase().replace(/[^a-z0-9$ ]/g, " ").split(/\s+/).filter(Boolean), o = new Set(); for (let i = 0; i + 5 <= w.length; i++) o.add(w.slice(i, i + 5).join(" ")); return o; }
function trSisters(t, T) {
  if (!T || !T.uniq) return [];
  if (T._sis && T._sis.has(t.id)) return T._sis.get(t.id);
  if (!T._sis) T._sis = new Map();
  const rr = String(t.railroad || "").toLowerCase();
  const out = T.uniq.filter((x) => x.id !== t.id && x.page && x.page !== t.page && ((rr && String(x.railroad || "").toLowerCase() === rr) || (t.lat != null && x.lat != null && trMiles(t, x) < 1)));
  T._sis.set(t.id, out); return out;
}
function trSisIdx(t, T) { const all = [t, ...trSisters(t, T)].map((x) => x.id).sort(); return all.indexOf(t.id); }
function trStoryWeight(t) { const s = t.story || {}; return (s.sections || []).reduce((a, x) => a + (x.p || []).join(" ").length, 0); }
// the story with paragraphs another sister page already carries left out; returns [story, [[heading, sister], ...]]
function trStoryOwn(t, T) {
  const st = t.story; if (!st || !st.sections) return [st, []];
  const sis = trSisters(t, T).filter((x) => x.story && x.story.sections);
  const keeps = sis.filter((x) => trStoryWeight(x) > trStoryWeight(t) || (trStoryWeight(x) === trStoryWeight(t) && x.id < t.id));
  if (!keeps.length) return [st, []];
  const theirs = keeps.map((x) => [x, x.story.sections.flatMap((sec) => (sec.p || []).map(trShingles))]);
  const moved = [];
  const sections = st.sections.map((sec) => {
    const own = (sec.p || []).filter((p) => { const a = trShingles(p); if (a.size < 8) return true;
      for (const [x, ps] of theirs) for (const b of ps) { let c = 0; for (const g of a) if (b.has(g)) c++; if (c / a.size > 0.35) { if (!moved.some((m) => m[1] === x && m[0] === sec.h)) moved.push([sec.h, x]); return false; } }
      return true; });
    return own.length ? { ...sec, p: own } : null;
  }).filter(Boolean);
  const qa = (st.qa || []).filter(([q, a]) => { const s1 = trShingles(a); if (s1.size < 6) return true; for (const [x] of theirs) for (const [, a2] of x.story.qa || []) { const s2 = trShingles(a2); let c = 0; for (const g of s1) if (s2.has(g)) c++; if (c / s1.size > 0.5) return false; } return true; });
  return [{ ...st, sections, qa: qa.length >= 3 ? qa : st.qa }, moved];
}
function trSisterHtml(t, T, day, moved) {
  const sis = trSisters(t, T); if (!sis.length) return "";
  // this ride against the nearest sister only (pages with several sisters each compare a different pair)
  const sisN = sis.slice().sort((a, b) => trMiles(t, a) - trMiles(t, b) || a.id.localeCompare(b.id)), all = [t, sisN[(trSisIdx(t, T)) % sisN.length]], nm = (x) => trShortName(x);
  const row = (l, f) => `<tr><th scope="row">${l}</th>${all.map((x) => `<td>${trEsc(f(x) || "")}</td>`).join("")}</tr>`;
  const nx = (x) => { const n = trNextRun(x, day); return trDayState(x, day) === "ended" ? `Over for ${TR_YEAR}` : n ? (n === day ? "Today" : trDateShort(n)) : trSpan(x); };
  const tbl = `<div class="rtt-sis__tw" tabindex="0" role="region" aria-label="${trEsc(nm(t))} compared"><table class="rtt-sis__t"><thead><tr><th scope="col"></th>${all.map((x, i) => `<th scope="col">${i ? `<a href="${trEsc(x.page)}" data-tr-go>${trEsc(nm(x))}</a>` : trEsc(nm(x))}</th>`).join("")}</tr></thead><tbody>
${row("Next train", nx)}${row("Season", (x) => trSpan(x))}${row("Departures", (x) => (x.times || []).length ? x.times.map(trTime).join(", ") : "")}${row("Ride length", (x) => trMinLabel(x.minutes) || x.length)}${row("Price", (x) => trPrice(x))}${row("Tickets", (x) => trCmpState(x, day)[1])}${row("After dark", (x) => x.evening ? "Yes" : "No")}${row("Best ages", (x) => String(x.best_ages || "").split(/;\s*/)[0])}</tbody></table></div>`;
  const same = String(sis[0].railroad || "").toLowerCase() === String(t.railroad || "").toLowerCase();
  const head = same ? `${trPlural(all.length, "ride")} from ${t.railroad}` : `Also leaving from ${t.station || t.town || "here"}`;
  const pk = moved.length ? `<p class="rtt-wk__a">${trEsc(moved.map(([h]) => h).filter((v, i, a) => a.indexOf(v) === i).slice(0, 3).join(", "))}: these are the same for both rides, so they are written up once, on the <a href="${trEsc(moved[0][1].page)}">${trEsc(nm(moved[0][1]))} page</a>.</p>` : "";
  const diff = (() => { const o = all[1], d = []; if (t.evening !== o.evening) d.push(t.evening ? `${nm(t)} runs after dark; ${nm(o)} is a daytime ride` : `${nm(t)} runs in daylight; ${nm(o)} is the after-dark ride`); if (t.minutes && o.minutes && t.minutes !== o.minutes) d.push(`${nm(t)} takes ${trMinLabel(t.minutes)} against ${trMinLabel(o.minutes)}`); if (t.price_low && o.price_low && t.price_low !== o.price_low) d.push(`fares start at ${trMoney(t.price_low)} here and ${trMoney(o.price_low)} on ${nm(o)}`); if (t.licensed !== o.licensed) d.push(t.licensed ? `${nm(t)} is the licensed Polar Express` : `${nm(o)} is the licensed Polar Express`); return d.length ? `<p class="rtt-wk__a">The short version: ${trEsc(d.join("; "))}.</p>` : ""; })();
  return trAcc("sis", "rtt-rp__sissec", "tr-sis", trEsc(head), trEsc(`${nm(t)} or ${nm(all[1])}: which to pick`), `${diff}${pk}${tbl}`);
}
var TR_SIS_CSS = `<style id="rtt-sis-css">.rtt-sis__tw{overflow-x:auto;margin:10px 0 0;border-radius:14px;border:1px solid rgba(43,38,34,.1)}.rtt-sis__t{width:100%;border-collapse:collapse;font:600 14px/1.45 "Nunito",sans-serif;background:#fff}.rtt-sis__t th,.rtt-sis__t td{padding:9px 12px;text-align:left;vertical-align:top;border-top:1px solid rgba(43,38,34,.08)}.rtt-sis__t thead th{background:#152033;color:#f2c14e;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.06em;border:0}.rtt-sis__t thead a{color:#fff!important}.rtt-sis__t tbody th{color:#6b5f55;font-weight:800;white-space:nowrap}
.rtt-wk__nx{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:18px 0 0}.rtt-wk__nx a{display:block;padding:12px 14px;border-radius:14px;background:#fff;border:1px solid rgba(43,38,34,.1);text-decoration:none!important;color:#2b2622!important}.rtt-wk__nx small{display:block;font:800 11px/1.3 "Nunito",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#b8443a}.rtt-wk__nx b{font:600 16px/1.3 "Fraunces",Georgia,serif}.rtt-wk__nx a:last-child{text-align:right}
</style>`;
// the state's rides in order of town, for previous and next links
function trStateOrder(t, T) { return (T.byState.get(t.state) || []).filter((x) => x.page && x.page.startsWith(TR_HUB + "/") && T.byPage.get(x.page) === x).sort((a, b) => String(a.town || "").localeCompare(String(b.town || "")) || a.id.localeCompare(b.id)); }
// "Polar Express French Lick tickets": what the town ride pages are searched for (Search Console, Dec 2026)
// affiliate links carry rel="sponsored" (Google's rule for paid links) and a plain disclosure next to the button
function trRel(t) { return t && t.fhdn ? "sponsored noopener" : "noopener"; }
function trFhdnNote(t) { return t && t.fhdn ? `<p class="rtt-rp__aff" style="margin:6px 0 0!important;font:500 13px/1.5 'Nunito',sans-serif;color:#6b625b">Tickets are sold by ${trEsc(t.railroad || "the railroad")} through FareHarbor. If you book through this link, Rally may earn a commission from FareHarbor at no extra cost to you.</p>` : ""; }
function trTixName(t) { const town = String(t.town || "").split(" to ")[0]; return t.licensed && town ? `Polar Express ${town}` : trShortName(t); }
function trTixQa(t, day) {
  const nm = trTixName(t), rr = t.railroad || "the railroad", cs = trCmpState(t, day)[2];
  const price = t.free ? "It's free" + (t.price && /donat/i.test(t.price) ? `: ${t.price.replace(/^free[,:;.]?\s*/i, "")}` : ".") : t.price ? `${trCap(String(t.price).replace(/\.$/, ""))}.` : t.price_low != null ? `From ${trMoney(t.price_low)} a ticket.` : "";
  if (!price) return null;
  const sale = cs === "ended" ? `The ${TR_YEAR} season is over.` : t.sold_out || cs === "sold" ? `Every ${TR_YEAR} date shows sold out for now; ${rr} sometimes releases returned seats.` : cs === "few" ? "Only a few seats are left on some dates, so book soon." : /on sale/i.test(t.tickets || "") && !/not (?:yet )?on sale|no longer on sale|goes? on sale|will (?:go|be) on sale|coming soon/i.test(t.tickets || "") ? "Tickets are on sale now." : "";
  // Dec 4 2026: a FareHarbor (FHDN) ride books through the railroad's FareHarbor page, not "its own site"
  const where = t.fhdn ? `${rr} sells every ticket through FareHarbor; Rally never sells tickets itself.` : `Buy only from ${rr}${t.book ? `${/s$/.test(rr) ? "'" : "'s"} own site` : ""}: Rally never sells tickets.`;
  return [`How much are ${nm} tickets?`, [price, sale, cs === "ended" || cs === "sold" ? "" : trSeasonNow(t, day)].filter(Boolean).join(" ")];
}
function trTixBox(t, day, tix, o) {
  if (!tix) return "";
  // Dec 7 2026 (Matt: next level conversion): the ticket button sits in the box, so a phone reader sees it on the first
  // or second screen instead of below the photos, plus a link down to the day and time picker
  o = o || {}; const sold = o.st && o.st.k === "sold", rr = trEsc(trClip(t.railroad || "the railroad", 40));
  const go = t.book ? `<div class="rtt-rp__tixgo"><a class="rtt-rp__tixbtn" href="${trEsc(t.book)}" target="_blank" rel="${trRel(t)}" data-tr-book data-tixbox-go>${sold ? "Check for returned seats" : "Get tickets"}<span aria-hidden="true">→</span><span class="rtt-tr-sr"> from ${rr} (opens in a new tab)</span></a></div>` : "";
  return `<section class="rtt-rp__tix" aria-labelledby="tr-tix" style="margin:14px 0 6px;padding:14px 18px;border-radius:16px;background:#fbf3e6;border:1px solid rgba(43,38,34,.08)"><h2 id="tr-tix" style="margin:0 0 6px!important;font:800 19px/1.3 'Nunito',sans-serif;color:#2b2622">${trEsc(trTixName(t))} tickets and prices</h2><p class="rtt-rp__tixa" style="margin:0!important;font:500 16px/1.55 'Nunito',sans-serif;color:#2b2622">${trEsc(tix[1])}</p>${go}</section>`;
}
// Dec 7 2026: a ticket bar on phones once the reader has scrolled past the ticket button. It stays out of the way while
// any other ticket button is on screen, sits above an ad bar fixed to the bottom, and is a real, labelled link for
// screen readers (hidden, not just invisible, while it is off). The day and time picker writes the chosen train into it.
// Dec 7 2026 (Matt: "10x10 next level"): chips that jump to each part of a long page (Google can show them as "Jump to"
// links); a section inside a closed drop-down opens on the way
function trJumpNav(t, own, o) {
  const L = [o.tix && ["tr-tix", "Prices"], o.pick && ["tr-dates", "Pick a time"], own && own.seats && (own.seats.cards || []).length && ["tr-seats", "Seats"],
    own && own.expect && (own.expect.steps || []).length && ["tr-expect", "What to expect"], own && own.media && ((own.media.photos || []).length || own.media.video) && ["tr-md", "Photos"], o.faq && ["tr-qa", "Questions"]].filter(Boolean);
  if (L.length < 3) return "";
  return `<nav class="rtt-jn" aria-label="On this page"><ul role="list">${L.map(([id, l]) => `<li><a href="#${id}" data-jn>${l}</a></li>`).join("")}</ul></nav><script id="rtt-jn-js">(function(){if(window.__rttJn)return;window.__rttJn=1;document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-jn]");if(!a)return;var el=document.getElementById(a.getAttribute("href").slice(1));if(!el)return;var d=el.closest("details");if(d&&!d.open)d.open=true;e.preventDefault();el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"});try{history.replaceState(null,"","#"+el.id)}catch(x){}el.setAttribute("tabindex","-1");el.focus({preventScroll:true})})})();</script>`;
}
// Dec 7 2026 (Matt: bold new look): the railroad's first photo across the top of the page. Tapping it opens the photo
// viewer (with its Get tickets button); it is the page's largest image, so it loads first
// a photo the railroad shares with a photographer's mark on it names the photographer too ("by")
function trPhCredit(x, cr) { return x && x.by ? `${x.by} for ${cr}` : cr; }
// Dec 14 2026 (Matt: "for the images make 2 show at once and have them auto scroll (make it ada compliant ... so we can
// sell the experience"). Three or more photos: two at a time, moving on one photo every 4.5 seconds. It follows the
// WAI-ARIA carousel pattern: a visible Pause button first in the controls (WCAG 2.2.2), Previous and Next buttons,
// slides labelled "2 of 7", and it stops on hover, keyboard focus, a swipe or a tap on any control. It never moves
// for people who ask for reduced motion, or while it is off screen or the tab is hidden. Its height is set by CSS before
// it paints, so it adds no layout shift. A tap on a photo opens the viewer at that photo. One or two photos: no motion.
function trRideHero(t, m) {
  const ph = (m && m.photos) || [], x = ph[0]; if (!x) return "";
  const b = trMediaBig(x), cr = m.credit || t.railroad, n = ph.length + (m.video ? 1 : 0);
  const pic = (p, k, sizes) => { const bb = trMediaBig(p), mid = bb === 1280 ? 960 : 0, ss = (e) => `${trMediaUrl(p.file, 640, e)} 640w, ${mid ? `${trMediaUrl(p.file, mid, e)} ${mid}w, ` : ""}${trMediaUrl(p.file, bb, e)} ${bb}w`; return `<picture><source type="image/webp" srcset="${ss("webp")}" sizes="${sizes}"><img class="rtt-rh__img" src="${trMediaUrl(p.file, k > 1 ? 640 : bb, "jpg")}" srcset="${ss("jpg")}" sizes="${sizes}" width="${bb}" height="${Math.round(bb * p.h / p.w)}" alt="${trEsc(p.alt)}"${k === 0 ? ' fetchpriority="high"' : k > 1 ? ' loading="lazy"' : ""} decoding="async"></picture>`; };
  const share = `<button type="button" class="rtt-rh__share" data-share aria-expanded="false"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Share</button>`;
  if (ph.length < 2) return `<figure class="rtt-rh"><button type="button" class="rtt-rh__btn" data-md-hero="0" aria-label="Open ${n > 1 ? `all ${n} ${m.video ? "photos and video" : "photos"}` : "the photo"}: ${trEsc(x.alt)}">${pic(x, 0, "(max-width:760px) 100vw, 780px")}${n > 1 ? `<span class="rtt-rh__n" aria-hidden="true">${n} ${m.video ? "photos and video" : "photos"}</span>` : ""}</button><figcaption class="rtt-rh__cr">Photo: ${trEsc(trPhCredit(x, cr))}</figcaption>${share}</figure>`;
  const nm = trShortName(t).replace(/\bMagical\s+/g, ""), N = ph.length, move = N > 2;
  const slides = ph.map((p, k) => `<li class="rtt-rh__sl" aria-roledescription="slide" aria-label="${k + 1} of ${N}"><button type="button" class="rtt-rh__btn" data-md-hero="${k}" aria-label="Open photo ${k + 1} of ${N}: ${trEsc(p.alt)}">${pic(p, k, "(max-width:760px) 50vw, 390px")}<span class="rtt-rh__cr">Photo: ${trEsc(trPhCredit(p, cr))}</span></button></li>`).join("");
  const ctl = move ? `<div class="rtt-rh__ctl"><button type="button" class="rtt-rh__cb rtt-rh__play" data-rh-play aria-label="Pause the photo slideshow"><svg class="rtt-rh__ip" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg><svg class="rtt-rh__iy" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg><span>Pause</span></button><button type="button" class="rtt-rh__cb" data-rh-step="-1" aria-label="Previous photo"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" class="rtt-rh__cb" data-rh-step="1" aria-label="Next photo"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" class="rtt-rh__all" data-md-hero="0">See all ${n} ${m.video ? "photos and video" : "photos"}</button></div>` : "";
  return `<figure class="rtt-rh rtt-rh--car" id="rtt-rh" aria-roledescription="carousel" aria-label="Photos of ${trEsc(nm)}"><ul class="rtt-rh__tr" aria-live="${move ? "off" : "polite"}">${slides}</ul>${share}${ctl}</figure>${move ? TR_RH_JS : ""}`;
}
var TR_RH_JS = `<script id="rtt-rh-js">(function(){var F=document.getElementById("rtt-rh");if(!F||F.__on)return;F.__on=1;
var T=F.querySelector(".rtt-rh__tr"),P=F.querySelector("[data-rh-play]"),rm=false,on=true,hold=0,vis=true;
try{rm=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
function ev(a){try{window.gtag&&gtag("event","ride_photo_carousel",{action:a,ride:(document.querySelector("[data-tr-ride]")||F).getAttribute("data-tr-ride")})}catch(e){}}
function set(v){on=v;P.setAttribute("aria-label",v?"Pause the photo slideshow":"Play the photo slideshow");P.querySelector("span").textContent=v?"Pause":"Play";P.setAttribute("data-on",v?"1":"0");T.setAttribute("aria-live",v?"off":"polite")}
function step(d){var s=T.children[0];if(!s)return;var w=s.getBoundingClientRect().width+parseFloat(getComputedStyle(T).columnGap||0),max=T.scrollWidth-T.clientWidth-2,x;
if(d>0&&T.scrollLeft>=max)x=0;else if(d<0&&T.scrollLeft<=2)x=max;else x=Math.round(T.scrollLeft/w+d)*w;try{T.scrollTo({left:x,behavior:rm?"auto":"smooth"})}catch(e){T.scrollLeft=x}}
if(rm)set(false);
setInterval(function(){if(on&&!hold&&vis&&!document.hidden)step(1)},4500);
P.addEventListener("click",function(){set(!on);ev(on?"play":"pause")});
F.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-rh-step]");if(!b)return;set(false);step(+b.getAttribute("data-rh-step"));ev(+b.getAttribute("data-rh-step")>0?"next":"previous")});
T.addEventListener("pointerdown",function(){if(on){set(false);ev("swipe")}},{passive:true});
F.addEventListener("mouseenter",function(){hold=1});F.addEventListener("mouseleave",function(){hold=0});
F.addEventListener("focusin",function(){hold=1});F.addEventListener("focusout",function(e){if(!F.contains(e.relatedTarget))hold=0});
F.addEventListener("keydown",function(e){if(e.target.closest&&e.target.closest(".rtt-rh__tr")&&(e.key==="ArrowRight"||e.key==="ArrowLeft")){e.preventDefault();set(false);step(e.key==="ArrowRight"?1:-1)}});
if(window.IntersectionObserver)new IntersectionObserver(function(es){vis=es[0].isIntersecting},{threshold:.4}).observe(F);
})();</script>`;
// Dec 8 2026 (Matt: "once a page is done we need to add an internal link between its christmas train booking page
// and the museum page with a strong call to action ... next to booking button at top ... we want strong internal
// linking between christmas trains and the museum section of the site"): when the railroad's museum guide is finished
// (its MUSEUM_XMAS entry has a researched history hook), the ride page links to it right under the ticket button.
// The museum guide already links back to every one of its Christmas train pages (opener, card, panel, fares).
// GA4: museum_link_click {from: "ride_top", museum}.
function trHistGo(t) {
  const M = t.museum && MUSEUM_XMAS[t.museum];
  if (!M || !M.hook) return "";
  const rr = String(t.railroad || "").replace(/\s*\(.*?\)/g, "").trim() || "the railroad";
  return `<a class="rtt-hist" href="${trEsc(t.museum)}" data-hist-go="ride_top"><span class="rtt-hist__t">Learn the history of ${trEsc(rr)}</span>${M.histLine ? `<span class="rtt-hist__s">${trEsc(M.histLine)}</span>` : ""}<span class="rtt-hist__a" aria-hidden="true"></span></a><script id="rtt-hist-js">(function(){if(window.__rttHist)return;window.__rttHist=1;document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-hist-go]");if(a)try{window.gtag&&gtag("event","museum_link_click",{from:a.getAttribute("data-hist-go"),museum:a.getAttribute("href")})}catch(x){}},true)})();</script>`;
}
// Dec 7 2026: price, next train and the ticket button right under the title, on the first screen of a phone
function trHeroGo(t, day, st) {
  if (!t.book) return "";
  const fp = trFromPrice(t), next = trDeps(t).map(([d]) => d).find((d) => d >= day), cs = trCmpState(t, day)[2], sold = st && st.k === "sold";
  const bits = [fp ? `<b>From ${trMoney(fp)}</b>` : t.free ? "<b>Free</b>" : "", next ? `Next train ${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][trWd(next)]}, ${trDateShort(next)}` : "", cs === "few" ? `<span class="rtt-hgo__few">Few seats left</span>` : cs === "sold" ? `<span class="rtt-hgo__few">Sold out</span>` : ""].filter(Boolean);
  return `<div class="rtt-hgo">${bits.length ? `<p class="rtt-hgo__k">${bits.join('<span aria-hidden="true"> · </span><span class="rtt-tr-sr">. </span>')}</p>` : ""}<a class="rtt-hgo__btn" href="${trEsc(t.book)}" target="_blank" rel="${trRel(t)}" data-tr-book data-tix-go>${sold ? "Check for returned seats" : "Get tickets"}<span aria-hidden="true">→</span><span class="rtt-tr-sr"> from ${trEsc(trClip(t.railroad || "the railroad", 40))} (opens in a new tab)</span></a></div>`;
}
// Dec 7 2026 (Matt: compare the seat types): a card per seat type from the ride's story ("seats"), with the railroad's
// prices, a family-of-four total, who each suits and a photo where the railroad has one. Each card books through the
// ride's own ticket link, where the seat type is chosen.
// Dec 7 2026 (Matt): "What to expect", the visit step by step from the railroad's own FAQ (story "expect"), so parents
// can picture the day; also a HowTo in the page's structured data
function trExpectHtml(x, t) {
  // the steps' source: a FareHarbor listing is the booking page and keeps the referral; a railroad page is named for what it is
  const fh = /fareharbor\.com/i.test(x && x.source || "");
  const srcUrl = fh && t && /fareharbor\.com/.test(t.book || "") ? t.book : x && x.source;
  const srcName = fh ? "booking page" : /faq|question/i.test(x && x.source || "") ? "frequently asked questions" : "website";
  if (!x || !(x.steps || []).length) return "";
  return `<section class="rtt-ex" aria-labelledby="tr-expect"><h2 class="rtt-ex__h" id="tr-expect">${trEsc(x.title || "What to expect")}</h2>${x.intro ? `<p class="rtt-ex__i">${trEsc(x.intro)}</p>` : ""}<ol class="rtt-ex__l">${x.steps.map((s, i) => `<li class="rtt-ex__s"><span class="rtt-ex__dot" aria-hidden="true">${i + 1}</span><div><p class="rtt-ex__w">${trEsc(s.when)}</p><h3 class="rtt-ex__t">${trEsc(s.h)}</h3><p class="rtt-ex__p">${trEsc(s.p)}</p></div></li>`).join("")}</ol>${x.source ? `<p class="rtt-ex__src">From ${t && t.op_noun ? `${trEsc(t.railroad || "the " + t.op_noun)}'s` : "the railroad's"} <a href="${trEsc(srcUrl)}" target="_blank" rel="${fh && t ? trRel(t) : "noopener"}"${fh ? " data-tr-book" : ""}>${srcName}<span class="rtt-tr-sr"> (opens in a new tab)</span></a>.</p>` : ""}</section>`;
}
function trExpectLd(x, url, t) {
  if (!x || !(x.steps || []).length) return null;
  return { "@type": "HowTo", "@id": url + "#expect", name: x.title ? `${x.title}: ${trShortName(t)}` : `What to expect on ${trShortName(t)}`, ...(x.intro ? { description: x.intro } : {}), ...(t.minutes ? { totalTime: `PT${Math.round(+t.minutes + 30)}M` } : {}),
    step: x.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.h, text: `${s.when}: ${s.p}`, url: url + "#tr-expect" })) };
}
// Dec 7 2026 (Matt: make sharing and the calendar better): one element carries what a shared message and a calendar
// event need; TR_SHARE turns the Share and Add to calendar buttons into small menus (the phone's own share sheet when
// there is one), and a shared link opens the page with the same train picked (?d=&t=, read by the picker)
function trShareMeta(t, own) {
  const town = String(t.town || "").split(" to ")[0], fp = trFromPrice(t);
  const pitch = (own && own.share_pitch) || "";
  return `<div hidden data-rmeta data-ride="${trEsc(t.id)}" data-name="${trEsc(trShortName(t))}" data-place="${trEsc(town ? `${town}, ${t.st}` : t.st || "")}" data-tz="${trEsc(t.tz || "America/New_York")}" data-min="${+t.minutes || 60}" data-loc="${trEsc(trCalLoc(t))}" data-url="${trEsc(TR_SITE + t.page)}" data-book="${trEsc(t.book || "")}" data-from="${fp ? trEsc(`From ${trMoney(fp)}`) : t.free ? "Free" : ""}" data-pitch="${trEsc(pitch)}"></div><div class="rtt-toast" role="status" aria-live="polite" data-toast></div>${TR_SHARE}`;
}
var TR_SHARE = `<style id="rtt-share-css">.rtt-rh__share{position:absolute;top:12px;right:12px;z-index:2;display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border:0;border-radius:999px;background:rgba(255,255,255,.95);color:#2b2622;cursor:pointer;font:800 14px/1 "Nunito",sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.2)}
.rtt-rh__share:focus-visible{outline:3px solid #b8322a;outline-offset:2px}
.rtt-shm{position:relative;z-index:30;display:grid;gap:6px;margin:8px 0 4px;padding:10px;border-radius:16px;background:#fff;border:2px solid #eadfcf;box-shadow:0 12px 30px rgba(43,38,34,.16);min-width:240px;max-width:340px}
.rtt-rh .rtt-shm{position:absolute;top:58px;right:12px;margin:0}
.rtt-shm__h{margin:0 4px 2px!important;font:800 13px/1.3 "Nunito",sans-serif!important;color:#6b5d52}
.rtt-shm a,.rtt-shm button{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;min-height:44px;padding:0 12px;border-radius:10px;cursor:pointer;color:#2b2622!important;font:700 15px/1.2 "Nunito",sans-serif;text-decoration:none!important}
.rtt-shm a:hover,.rtt-shm button:hover{background:#f6f1e8}.rtt-shm a:focus-visible,.rtt-shm button:focus-visible{outline:3px solid #b8322a;outline-offset:-2px}
.rtt-shm i{flex:0 0 28px;height:28px;border-radius:8px;display:grid;place-items:center;font:800 12px/1 "Nunito",sans-serif;font-style:normal;color:#fff;background:#2b2622}
.rtt-toast{position:fixed;left:16px;right:16px;margin:0 auto;width:fit-content;bottom:calc(96px + env(safe-area-inset-bottom));z-index:9500;max-width:420px;visibility:hidden;padding:12px 18px;border-radius:14px;background:#2f5d46;color:#fff;font:700 14px/1.4 "Nunito",sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);opacity:0;pointer-events:none;transition:opacity .2s}
.rtt-toast.is-on{opacity:1;visibility:visible}@media (min-width:761px){.rtt-toast{bottom:24px}}
@media (prefers-reduced-motion:reduce){.rtt-toast{transition:none}}</style>
<script id="rtt-share-js">(function(){var M=document.querySelector("[data-rmeta]");if(!M||window.__rttShare)return;window.__rttShare=1;
function g(k){return M.getAttribute("data-"+k)||""}var ride=g("ride"),T=document.querySelector("[data-toast]"),tt;
function toast(x){if(!T)return;T.textContent=x;T.classList.add("is-on");clearTimeout(tt);tt=setTimeout(function(){T.classList.remove("is-on")},3200)}
function ga(n,o){o.ride=ride;try{window.gtag&&gtag("event",n,o)}catch(e){}}
function pick(){var R=document.querySelector("[data-pk]");return R?{d:R.getAttribute("data-sel-d"),t:R.getAttribute("data-sel-t"),label:R.getAttribute("data-sel-label")}:{}}
function link(src){var p=pick(),q=[];if(p.d&&p.t){q.push("d="+p.d,"t="+encodeURIComponent(p.t))}q.push("utm_source="+src,"utm_medium=share","utm_campaign=train");return g("url")+"?"+q.join("&")}
function msg(){var p=pick(),w=p.label?" on "+p.label:"",bits=["Want to do this? "+g("name")+" in "+g("place")+w+"."];if(g("pitch"))bits.push(g("pitch"));if(g("from"))bits.push(g("from")+".");return bits.join(" ")}
var touch=matchMedia("(pointer:coarse)").matches,open=null;
function closeM(){if(open){open.m.remove();open.b.setAttribute("aria-expanded","false");open=null}}
function menu(b,title,items){closeM();var m=document.createElement("div");m.className="rtt-shm";m.setAttribute("role","group");m.setAttribute("aria-label",title);m.innerHTML='<p class="rtt-shm__h">'+title+"</p>";items.forEach(function(x){var e=document.createElement(x.href?"a":"button");if(x.href){e.href=x.href;if(x.blank){e.target="_blank";e.rel="noopener"}if(x.dl)e.download=x.dl}else e.type="button";e.innerHTML='<i aria-hidden="true" style="background:'+x.c+'">'+x.k+"</i>"+x.t+(x.blank?'<span class="rtt-tr-sr"> (opens in a new tab)</span>':"");e.addEventListener("click",function(ev){x.go&&x.go(ev);setTimeout(closeM,60)});m.appendChild(e)});
var host=b.closest(".rtt-rh")||null;if(host)host.appendChild(m);else b.insertAdjacentElement("afterend",m);b.setAttribute("aria-expanded","true");open={m:m,b:b};var f=m.querySelector("a,button");f&&f.focus()}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&open){var b=open.b;closeM();b.focus()}});
document.addEventListener("click",function(e){if(open&&!open.m.contains(e.target)&&!open.b.contains(e.target))closeM()});
function share(b){if(open&&open.b===b){closeM();return}var text=msg();
if(navigator.share&&touch){navigator.share({title:g("name"),text:text,url:link("native")}).then(function(){ga("train_share",{method:"native"})}).catch(function(){});return}
var items=[{k:"<svg viewBox=\\"0 0 24 24\\" width=\\"16\\" height=\\"16\\"><path d=\\"M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1\\" fill=\\"none\\" stroke=\\"#fff\\" stroke-width=\\"2.2\\" stroke-linecap=\\"round\\"/></svg>",c:"#2b2622",t:"Copy link",go:function(){var u=link("copy"),done=function(){toast("Link copied. Paste it into a text or email.")};if(navigator.clipboard)navigator.clipboard.writeText(text+" "+u).then(done,function(){toast(u)});else toast(u);ga("train_share",{method:"copy"})}}];
if(touch)items.push({k:"<svg viewBox=\\"0 0 24 24\\" width=\\"16\\" height=\\"16\\"><path d=\\"M4 5h16v11H9l-5 4z\\" fill=\\"none\\" stroke=\\"#fff\\" stroke-width=\\"2.2\\" stroke-linejoin=\\"round\\"/></svg>",c:"#2f5d46",t:"Text message",href:"sms:?&body="+encodeURIComponent(text+" "+link("sms")),go:function(){ga("train_share",{method:"sms"})}});
items.push({k:"<svg viewBox=\\"0 0 24 24\\" width=\\"16\\" height=\\"16\\"><path d=\\"M3 6h18v12H3zM3 7l9 6 9-6\\" fill=\\"none\\" stroke=\\"#fff\\" stroke-width=\\"2.2\\" stroke-linejoin=\\"round\\"/></svg>",c:"#b4441a",t:"Email",href:"mailto:?subject="+encodeURIComponent(g("name")+(pick().label?", "+pick().label:""))+"&body="+encodeURIComponent(text+"\\n\\n"+link("email")),go:function(){ga("train_share",{method:"email"})}});
items.push({k:"W",c:"#1f8f4e",t:"WhatsApp",href:"https://wa.me/?text="+encodeURIComponent(text+" "+link("whatsapp")),blank:1,go:function(){ga("train_share",{method:"whatsapp"})}});
menu(b,"Send this train to someone",items)}
function utc(d,hm,tz){var p=d.split("-").map(Number),q=hm.split(":").map(Number),x=Date.UTC(p[0],p[1]-1,p[2],q[0],q[1]);try{var o={};new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(new Date(x)).forEach(function(z){o[z.type]=z.value});return new Date(x-(Date.UTC(+o.year,+o.month-1,+o.day,+o.hour%24,+o.minute)-x))}catch(e){return new Date(x)}}
function z(x){return x.toISOString().replace(/[-:]/g,"").replace(/\\.\\d{3}/,"")}
function esc(x){return String(x).replace(/[\\\\,;]/g,function(c){return"\\\\"+c}).replace(/\\n/g,"\\\\n")}
function cal(b){if(open&&open.b===b){closeM();return}var p=pick(),sR=document.querySelector("[data-pk]"),sD=sR&&sR.querySelector(".rtt-pk__day[aria-checked=true]"),allDay=!p.t&&!!p.d&&!!sD&&!sD.getAttribute("data-t");if(!p.t&&!allDay){toast("Pick a departure first, then add it to your calendar.");var R=document.querySelector("[data-pk]"),f=R&&(R.querySelector(".rtt-pk__time:not(:disabled)")||R.querySelector(".rtt-pk__day:not(:disabled)"));if(f){f.scrollIntoView({block:"center",behavior:"smooth"});f.focus({preventScroll:true})}return}
var dA=p.d.replace(/-/g,""),nx=new Date(Date.UTC(+p.d.slice(0,4),+p.d.slice(5,7)-1,+p.d.slice(8,10)+1)),dB=nx.toISOString().slice(0,10),a=allDay?null:utc(p.d,p.t,g("tz")),e=allDay?null:new Date(a.getTime()+(+g("min")||60)*60000),title=g("name")+" ("+g("place")+")",bk=g("book"),
det="Arrive about 30 minutes early to park and pick up tickets."+(bk?"\\nNot booked yet? Tickets: "+bk:"")+"\\nTrain details: "+g("url"),
ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Rally Takes the Train//Christmas trains//EN","METHOD:PUBLISH","BEGIN:VEVENT","UID:"+ride+"-"+p.d+"-"+(p.t||"day").replace(":","")+"@rallytakesthetrain.com","DTSTAMP:"+z(new Date()),allDay?"DTSTART;VALUE=DATE:"+dA:"DTSTART:"+z(a),allDay?"DTEND;VALUE=DATE:"+dB.replace(/-/g,""):"DTEND:"+z(e),"SUMMARY:"+esc(title),"LOCATION:"+esc(g("loc")),"DESCRIPTION:"+esc(det),"URL:"+g("url"),"BEGIN:VALARM","TRIGGER:-PT2H","ACTION:DISPLAY","DESCRIPTION:"+esc(title),"END:VALARM","END:VEVENT","END:VCALENDAR"].join("\\r\\n"),
gUrl="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(title)+"&dates="+(allDay?dA+"/"+dB.replace(/-/g,""):z(a)+"/"+z(e))+"&details="+encodeURIComponent(det)+"&location="+encodeURIComponent(g("loc")),
oUrl="https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject="+encodeURIComponent(title)+(allDay?"&allday=true&startdt="+p.d+"&enddt="+dB:"&startdt="+a.toISOString()+"&enddt="+e.toISOString())+"&body="+encodeURIComponent(det)+"&location="+encodeURIComponent(g("loc")),
file=ride+"-"+p.d+".ics",blob=URL.createObjectURL(new Blob([ics],{type:"text/calendar;charset=utf-8"}));
menu(b,"Add "+p.label+" to your calendar",[{k:"A",c:"#2b2622",t:"Apple Calendar",href:blob,dl:file,go:function(){ga("train_add_calendar",{type:"ics_apple"});toast("Opening your calendar. Booking still happens on the railroad's page.")}},{k:"G",c:"#1a73e8",t:"Google Calendar",href:gUrl,blank:1,go:function(){ga("train_add_calendar",{type:"google"})}},{k:"O",c:"#0f6cbd",t:"Outlook",href:oUrl,blank:1,go:function(){ga("train_add_calendar",{type:"outlook"})}},{k:"<svg viewBox=\\"0 0 24 24\\" width=\\"16\\" height=\\"16\\"><path d=\\"M12 4v11M7 10l5 5 5-5M5 20h14\\" fill=\\"none\\" stroke=\\"#fff\\" stroke-width=\\"2.2\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\"/></svg>",c:"#6b5d52",t:"Other calendar (.ics file)",href:blob,dl:file,go:function(){ga("train_add_calendar",{type:"ics"});toast("Saved. Open the file to add it to your calendar.")}}])}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-share],[data-pk-share]");if(b){e.preventDefault();share(b);return}var c=e.target.closest&&e.target.closest("[data-pk-cal]");if(c){e.preventDefault();cal(c)}});
})();</script>`;
// Dec 7 2026 (Matt: keep families on the site while they book): FareHarbor's own Lightframe, the booking overlay FHDN
// affiliates are given. The script loads after the page (or on the first tap) and only our FareHarbor booking links
// open in it; the referral tags ride in the link, so the commission is tracked as before. Until it loads, a link opens
// FareHarbor in a new tab as it always did. Wider screens get FareHarbor's Lightframe. On a phone FareHarbor's Lightframe
// replaces the page and its close button does not come back (tested Dec 7), so phones (and touch screens under 1100 px,
// where FareHarbor does the same) get our own full-screen sheet
// instead (Dec 7, Matt: "keep them on page"): the same booking link in a frame, a "Back to the ride" button (and the
// phone's back gesture) that closes it, and a "New tab" link if the frame ever misbehaves. FareHarbor's booking pages
// allow framing (no X-Frame-Options or frame-ancestors). A ride turns it on with "lightframe": true in its story.
// Dec 8 2026 (Matt: "for all fareharbor links they are not converting in light box. revert to opening in new tab and
// make sure tracking is in place. update event in google analytics to fareharbor paid click"). The Lightframe overlay and
// the phone sheet are gone: every FareHarbor booking link opens FareHarbor in a new tab (referral tags untouched) and sends
// one GA4 event, fareharbor_paid_click. FH_TRACK in index.js is the same script, added to any page with a FareHarbor link.
var TR_LF = TR_FH_TRACK;
// the calendar event's place: station, street when known, then the town (once)
function trCalLoc(t) {
  const town = String(t.town || "").split(" to ")[0], st0 = String(t.station || ""), street = trAddress(t).streetAddress || "";
  const parts = [st0, street]; if (!town || !st0.toLowerCase().includes(town.toLowerCase())) parts.push(town); parts.push(t.st);
  return parts.filter(Boolean).join(", ");
}
function trSeatsHtml(t, sc, st) {
  if (!sc || !(sc.cards || []).length || !t.book) return "";
  const m = (n) => n == null ? "" : trMoney(+n), sold = st && st.k === "sold";
  const card = (c) => {
    // a family of four only where the price is per person; pods, tables and whole cars are priced as sold, and 21+ cars skip it
    const per = !c.each_label || /^per (?:person|seat|rider|passenger)$/i.test(c.each_label);
    const fam = c.family != null ? +c.family : c.adult != null && c.child != null ? 2 * c.adult + 2 * c.child : c.each != null && per && !/21\s*\+|21 and (?:up|over)|adults? only/i.test(c.name + " " + (c.who || "")) ? 4 * c.each : null;
    const ph = c.photo ? `<picture><source type="image/webp" srcset="${trMediaUrl(c.photo, 640, "webp")}"><img class="rtt-st__img" src="${trMediaUrl(c.photo, 640, "jpg")}" width="640" height="360" alt="${trEsc(c.photo_alt || "")}" loading="lazy" decoding="async"></picture>` : "";
    return `<li class="rtt-st__c${c.top ? " is-top" : ""}">${ph}<div class="rtt-st__b">${c.badge ? `<p class="rtt-st__badge">${trEsc(c.badge)}</p>` : ""}<h3 class="rtt-st__n">${trEsc(c.name)}</h3>${c.cars ? `<p class="rtt-st__cars">${trEsc(c.cars)}</p>` : ""}
<p class="rtt-st__px">${c.each != null ? `<b>${m(c.each)}</b> ${trEsc(c.each_label || "per person")}` : `<b>${m(c.adult)}</b> adult<span aria-hidden="true"> · </span><span class="rtt-tr-sr">, </span><b>${m(c.child)}</b> child ${trEsc(c.child_ages || "3 to 12")}`}</p>${fam != null ? `<p class="rtt-st__fam">Family of four: <b>${m(fam)}</b></p>` : ""}
<p class="rtt-st__who">${trEsc(c.who || "")}</p>${(c.facts || []).length ? `<ul class="rtt-st__f">${c.facts.map((f) => `<li>${trEsc(f)}</li>`).join("")}</ul>` : ""}
<a class="rtt-st__go" href="${trEsc(t.book)}" target="_blank" rel="${trRel(t)}" data-tr-book data-seat-go data-seat="${trEsc(c.name)}">${sold ? "Check for returned seats" : `Book ${trEsc(c.short || c.name)}`}<span aria-hidden="true" class="rtt-st__ar">→</span><span class="rtt-tr-sr"> (opens in a new tab)</span></a></div></li>`;
  };
  return `<section class="rtt-st" aria-labelledby="tr-seats"><h2 class="rtt-st__h" id="tr-seats">${trEsc(sc.title || "Which seats to book")}</h2>${sc.note ? `<p class="rtt-st__note">${trEsc(sc.note)}</p>` : ""}<p class="rtt-st__swipe" aria-hidden="true">Swipe to compare ${sc.cards.length} seat types →</p><ul class="rtt-st__l" role="list">${sc.cards.map(card).join("")}</ul>${sc.lap ? `<p class="rtt-st__note">${trEsc(sc.lap)}</p>` : ""}</section>`;
}
// Dec 13 2026 (Matt: "something pops up and says checking ticket prices and availability, and the CTA is see updated
// availability and pricing, then take them to our FareHarbor referral link"; FareHarbor still opens in a new tab). For
// visitors who arrive from an ad (gclid, gbraid, wbraid or a paid utm_medium; the flag holds for the session so a click
// to another ride page counts too), on a ride that books through Rally's FareHarbor link and has open days in the last
// referral channel check (trFhTick, at most TR_FH_MAX old). The numbers it shows are that check's: open days, next
// open day, the lowest ticket price, and how long ago the check ran. Once per ride per session, closes with the X, Esc
// or a tap outside. ?rtt_check=1 shows it for testing.
// Dec 13 2026 (Matt: "add a section / button below the museum feature on these pages that says, booking with someone
// else? send them this link and make it shareable via email, and all social networks. also, let them input their
// friends email and we will auto email them the link"). Under the railroad history card on rides that book through
// Rally's FareHarbor link. Shared links carry utm_source=share and the network; the friend email posts to its own
// Zapier hook (zap "Train share email", gate_version cp-share-1), which sends the booking link from hello@.
var TR_SHARE_HOOK = "https://hooks.zapier.com/hooks/catch/29219243/4rxgqhk/";
function trShareBox(t, day) {
  if (!t.fhdn || !t.book || !(t.fh_open > 0) || t.status === "postponed" || t.status === "cancelled") return "";
  const cs = trCmpState(t, day)[2]; if (cs === "sold" || cs === "ended") return "";
  const nm = trShortName(t).replace(/\bMagical\s+/g, ""), town = t.town ? String(t.town).split(" to ")[0] : "";
  const N = [["sms", "Text"], ["email", "Email"], ["whatsapp", "WhatsApp"], ["facebook", "Facebook"], ["messenger", "Messenger"], ["x", "X"], ["threads", "Threads"], ["pinterest", "Pinterest"], ["reddit", "Reddit"], ["linkedin", "LinkedIn"], ["telegram", "Telegram"], ["copy", "Copy link"]];
  return `${TR_SHB_CSS}<section class="rtt-sh" id="tr-share" aria-labelledby="rtt-sh-h" data-ride="${trEsc(t.id)}" data-name="${trEsc(nm)}" data-town="${trEsc(town)}" data-rr="${trEsc(trClip(String(t.railroad || "").replace(/\s*\(.*?\)/g, ""), 90))}" data-state="${trEsc(trStateName(t))}" data-url="${trEsc(TR_SITE + t.page)}">
<h2 class="rtt-sh__h" id="rtt-sh-h">Booking with someone else?</h2><p class="rtt-sh__p">Send them this train so you can plan it together.</p>
<div class="rtt-sh__nets">${N.map(([k, l]) => `<button type="button" class="rtt-sh__b rtt-sh__b--${k}" data-sh="${k}"${k === "messenger" ? " hidden" : ""}><i aria-hidden="true"></i>${l}</button>`).join("")}<button type="button" class="rtt-sh__b rtt-sh__b--more" data-sh="more" hidden><i aria-hidden="true"></i>More</button></div>
<form class="rtt-sh__f" novalidate><p class="rtt-sh__fh">Or we’ll email them the link for you</p><input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
<div class="rtt-sh__row"><label class="rtt-tr-sr" for="rtt-sh-to">Their email</label><input id="rtt-sh-to" type="email" inputmode="email" autocomplete="off" placeholder="Their email" required><label class="rtt-tr-sr" for="rtt-sh-nm">Your first name</label><input id="rtt-sh-nm" type="text" autocomplete="given-name" maxlength="30" placeholder="Your first name"><button type="submit" class="rtt-sh__go">Send it to them</button></div>
<p class="rtt-sh__err" role="alert"></p><p class="rtt-sh__fine">We only use their email to send this one message.</p></form><p class="rtt-sh__ok" role="status" hidden></p><div class="rtt-sh__toast" role="status" aria-live="polite"></div></section>${TR_SHB_JS}`;
}
var TR_SHB_CSS = `<style id="rtt-shb-css">.rtt-sh{margin:18px 0 22px;padding:20px 18px;border-radius:20px;background:#fffdf8;border:1.5px solid #eadfcd;font-family:"Nunito",sans-serif;color:#2b2622}
.rtt-sh .rtt-sh__h{margin:0 0 4px!important;font:800 20px/1.25 "Nunito",sans-serif!important;color:#172235!important}.rtt-sh__p{margin:0 0 14px!important;font:600 15px/1.5 "Nunito",sans-serif;color:#4e4a44}
.rtt-sh__nets{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}
.rtt-sh__b{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border:1.5px solid #e6dccd;border-radius:999px;background:#fff;color:#2b2622;font:800 14px/1 "Nunito",sans-serif;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.rtt-sh__b:hover{border-color:#c9b99f}.rtt-sh__b:focus-visible,.rtt-sh__go:focus-visible,.rtt-sh input:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}
.rtt-sh__b i{width:12px;height:12px;border-radius:50%;background:#8a8178}.rtt-sh__b--sms i{background:#34c759}.rtt-sh__b--email i{background:#c8102e}.rtt-sh__b--whatsapp i{background:#25d366}.rtt-sh__b--facebook i{background:#1877f2}.rtt-sh__b--messenger i{background:#0084ff}.rtt-sh__b--x i{background:#111}.rtt-sh__b--threads i{background:#000}.rtt-sh__b--pinterest i{background:#e60023}.rtt-sh__b--reddit i{background:#ff4500}.rtt-sh__b--linkedin i{background:#0a66c2}.rtt-sh__b--telegram i{background:#229ed9}.rtt-sh__b--copy i{background:#f2c14e}.rtt-sh__b--more i{background:#1f6b4f}
.rtt-sh__f{position:relative;padding:14px;border-radius:16px;background:#f6efe4}.rtt-sh__fh{margin:0 0 10px!important;font:800 15px/1.3 "Nunito",sans-serif;color:#172235}
.rtt-sh__row{display:flex;gap:8px;flex-wrap:wrap}.rtt-sh input[type=email],.rtt-sh input#rtt-sh-nm{flex:1 1 180px;min-width:0;height:48px;margin:0;padding:0 14px;border:2px solid #e6dccd;border-radius:12px;background:#fff;color:#2b2622;font:600 16px/1.2 "Nunito",sans-serif;box-sizing:border-box;-webkit-appearance:none;appearance:none}
.rtt-sh input[aria-invalid=true]{border-color:#c8102e}.rtt-sh__go{flex:none;height:48px;padding:0 18px;border:0;border-radius:12px;background:#1f3b2d;color:#fff;font:900 15px/1.1 "Nunito",sans-serif;cursor:pointer;touch-action:manipulation}.rtt-sh__go[disabled]{opacity:.7}
.rtt-sh__err{margin:6px 0 0!important;font:700 13.5px/1.35 "Nunito",sans-serif;color:#c8102e}.rtt-sh__err:empty{display:none}.rtt-sh__fine{margin:6px 0 0!important;font:500 12px/1.4 "Nunito",sans-serif;color:#6b625b}
.rtt-sh__ok{margin:12px 0 0!important;padding:12px;border-radius:14px;background:#e3f3ea;color:#1f3b2d;font:700 15px/1.45 "Nunito",sans-serif}.rtt-sh [hidden]{display:none!important}
.rtt-sh__toast{position:fixed;left:50%;bottom:24px;z-index:2147483000;transform:translateX(-50%);padding:10px 16px;border-radius:999px;background:#172235;color:#fff;font:800 14px/1.2 "Nunito",sans-serif;opacity:0;pointer-events:none;transition:opacity .2s}.rtt-sh__toast.on{opacity:1}
.rtt-sh .rtt-tr-sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}
@media (max-width:760px){.rtt-sh__nets{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -14px 16px;padding:0 14px}.rtt-sh__nets::-webkit-scrollbar{display:none}.rtt-sh__b{flex:none}}
@media (hover:none) and (pointer:coarse){.rtt-sh .rtt-sh__b--messenger{display:inline-flex!important}}
@media (max-width:480px){.rtt-sh{padding:18px 14px}.rtt-sh__b{padding:0 12px;font-size:13.5px}.rtt-sh__go{width:100%}}</style>`;
var TR_SHB_JS = `<script id="rtt-shb-js">(function(){var B=document.getElementById("tr-share");if(!B||B.__on)return;B.__on=1;var HOOK=${JSON.stringify(TR_SHARE_HOOK)},sent=0,T0=Date.now();
var A=function(k){return B.getAttribute("data-"+k)||""},NM=A("name"),TW=A("town"),mob=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
function u(n){return A("url")+"?utm_source=share&utm_medium="+n+"&utm_campaign=ride_share"}
function txt(){return "Want to ride "+NM+(TW?" in "+TW:"")+" with us this Christmas? Seats sell in real time, here are the dates and tickets:"}
function ev(n,x){x=x||{};x.ride=A("ride");try{if(window.__rttEv)window.__rttEv(n,x);else window.gtag&&gtag("event",n,x)}catch(e){}}
function toast(m){var t=B.querySelector(".rtt-sh__toast");t.textContent=m;t.classList.add("on");setTimeout(function(){t.classList.remove("on")},2200)}
function open(h){var w=null;try{w=window.open(h,"_blank","noopener,noreferrer,width=640,height=640")}catch(e){}if(!w)location.href=h}
var E=encodeURIComponent;if(navigator.share)B.querySelector('[data-sh="more"]').hidden=false;
if(window.IntersectionObserver)new IntersectionObserver(function(es,o){if(es[0].isIntersecting){ev("ride_share_view");o.disconnect()}},{threshold:.5}).observe(B);
B.querySelector(".rtt-sh__nets").addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-sh]");if(!b)return;var n=b.getAttribute("data-sh"),l=u(n),t=txt();ev("ride_share",{method:n});
if(n==="sms")location.href="sms:?&body="+E(t+" "+l);
else if(n==="email")location.href="mailto:?subject="+E("Christmas train: "+NM+(TW?" in "+TW:""))+"&body="+E(t+"\\n\\n"+l);
else if(n==="whatsapp")open("https://wa.me/?text="+E(t+" "+l));
else if(n==="facebook")open("https://www.facebook.com/sharer/sharer.php?u="+E(l));
else if(n==="messenger")location.href="fb-messenger://share?link="+E(l);
else if(n==="x")open("https://twitter.com/intent/tweet?text="+E(t)+"&url="+E(l));
else if(n==="threads")open("https://www.threads.net/intent/post?text="+E(t+" "+l));
else if(n==="pinterest")open("https://www.pinterest.com/pin/create/button/?url="+E(l)+"&description="+E(t));
else if(n==="reddit")open("https://www.reddit.com/submit?url="+E(l)+"&title="+E(NM+(TW?" in "+TW:"")+" Christmas train"));
else if(n==="linkedin")open("https://www.linkedin.com/sharing/share-offsite/?url="+E(l));
else if(n==="telegram")open("https://t.me/share/url?url="+E(l)+"&text="+E(t));
else if(n==="copy"){var done=function(){toast("Link copied")};try{navigator.clipboard.writeText(l).then(done,function(){prompt("Copy this link",l)})}catch(x){prompt("Copy this link",l)}}
else if(n==="more"){try{navigator.share({title:NM,text:t,url:l}).catch(function(){})}catch(x){}}});
var F=B.querySelector("form");F.addEventListener("submit",function(e){e.preventDefault();var i=F.querySelector("#rtt-sh-to"),nmI=F.querySelector("#rtt-sh-nm"),er=F.querySelector(".rtt-sh__err"),bt=F.querySelector(".rtt-sh__go"),v=(i.value||"").trim(),me=(nmI.value||"").replace(/[^A-Za-z\\u00C0-\\u024F' .]/g,"").trim().slice(0,30),hp=F.querySelector("input[name=website]");
if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v)){er.textContent="Please check their email address.";i.setAttribute("aria-invalid","true");try{i.focus()}catch(x){}ev("ride_share_email_error");return}
if(sent>=5){er.textContent="That is the most we can send from this page. Try the share buttons above.";return}
i.removeAttribute("aria-invalid");er.textContent="";bt.disabled=true;bt.textContent="Sending…";var id=A("ride");
var b=new URLSearchParams();var R={email:v,from_name:me||"A friend",gate_version:"cp-share-1",source:"ride page share email",ride_id:id,ride:NM,town:TW,railroad:A("rr"),state:A("state"),book_link:"https://www.rallytakesthetrain.com/christmas-train-rides/go/"+id+"?src=share_email",ride_page:u("friend_email"),page:location.pathname,submitted_at:new Date().toISOString(),ms:String(Date.now()-T0)};for(var k in R)b.set(k,R[k]);
if(!(hp&&hp.value))try{fetch(HOOK,{method:"POST",mode:"no-cors",body:b,keepalive:true})}catch(x){}
sent++;ev("ride_share",{method:"friend_email"});var ok=B.querySelector(".rtt-sh__ok");ok.textContent="Sent. We emailed the link to "+v+".";ok.hidden=false;i.value="";bt.disabled=false;bt.textContent="Send it to someone else";});
})();</script>`;
// Dec 13 2026 (Matt: "add this feature to the pages we are running ads on so that they can enter their email to get
// 2027 train alerts and be sent the link if they are not ready to book now"). The same offer as the checking popup's
// email path, as a box on every ride page that books through Rally's FareHarbor link while seats are open (the rides
// the ads run for), for every visitor. It posts to the same Zapier hook with gate_version cp-email-1, so the same
// Gmail step sends the booking link; trigger is page_box. No generate_lead (it opens the "lose the ads" offer).
function trEmailBox(t, day) {
  if (!t.fhdn || !t.book || !(t.fh_open > 0) || t.status === "postponed" || t.status === "cancelled") return "";
  const cs = trCmpState(t, day)[2]; if (cs === "sold" || cs === "ended") return "";
  const nm = trShortName(t).replace(/\bMagical\s+/g, ""), town = t.town ? String(t.town).split(" to ")[0] : "", ny = TR_YEAR + 1;
  const rr = trClip(String(t.railroad || "").replace(/\s*\(.*?\)/g, ""), 90);
  return `<section class="rtt-eb" id="tr-email" aria-labelledby="rtt-eb-h" data-ride="${trEsc(t.id)}" data-name="${trEsc(nm)}" data-rr="${trEsc(rr)}" data-town="${trEsc(town)}" data-state="${trEsc(trStateName(t))}" data-page="${trEsc(t.page || "")}" data-y="${ny}">
<img class="rtt-eb__seal" src="${TR_SEAL_SM}" alt="" width="56" height="56" loading="lazy"><div class="rtt-eb__in"><h2 class="rtt-eb__h" id="rtt-eb-h">Not ready to book yet?</h2>
<p class="rtt-eb__p" data-eb-ask>We’ll email you the booking link for ${trEsc(nm)}, so you can book when you’re ready.</p>
<form class="rtt-eb__f" novalidate><input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0"><label class="rtt-tr-sr" for="rtt-eb-e">Your email</label><div class="rtt-eb__row"><input id="rtt-eb-e" type="email" autocomplete="email" inputmode="email" enterkeyhint="send" placeholder="Your email" required><button type="submit" class="rtt-eb__go">Email me the link</button></div>
<label class="rtt-eb__opt"><input type="checkbox" data-eb-2027><span>Also tell me when ${ny} Christmas trains open</span></label><p class="rtt-eb__err" role="alert"></p><p class="rtt-eb__fine">Free. Unsubscribe anytime. <a href="/privacy" target="_blank" rel="noopener">Privacy policy</a></p></form>
<p class="rtt-eb__ok" role="status" hidden><b>Sent.</b> Check your inbox for the booking link to ${trEsc(nm)}.</p></div></section>${TR_EB}`;
}
var TR_EB = `<style id="rtt-eb-css">.rtt-eb{position:relative;display:flex;gap:16px;align-items:flex-start;margin:22px 0;padding:20px 18px;border-radius:20px;background:#172235;color:#fbf5ea;box-shadow:inset 0 0 0 1.5px rgba(242,193,78,.35);font-family:"Nunito",sans-serif}
.rtt-eb__seal{flex:none;width:56px;height:56px;border-radius:50%;background:#fff}.rtt-eb__in{flex:1;min-width:0}
.rtt-eb .rtt-eb__h{margin:0 0 6px!important;font:800 21px/1.25 "Nunito",sans-serif!important;color:#fff!important}.rtt-eb__p{margin:0 0 12px!important;font:600 15px/1.5 "Nunito",sans-serif;color:#fbf5ea}
.rtt-eb__row{display:flex;gap:8px}.rtt-eb input[type=email]{flex:1 1 auto;min-width:0;height:50px;margin:0;padding:0 14px;border:2px solid rgba(251,245,234,.35);border-radius:14px;background:#fffdf8;color:#2b2622;font:600 16px/1.2 "Nunito",sans-serif;box-sizing:border-box;-webkit-appearance:none;appearance:none}
.rtt-eb input[aria-invalid=true]{border-color:#ff8a9a}.rtt-eb__go{flex:none;height:50px;padding:0 18px;border:0;border-radius:14px;background:#f2c14e;color:#172235;font:900 15px/1.1 "Nunito",sans-serif;cursor:pointer;touch-action:manipulation}.rtt-eb__go[disabled]{opacity:.7}
.rtt-eb__go:focus-visible,.rtt-eb input:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}
.rtt-eb__opt{display:flex;align-items:flex-start;gap:10px;min-height:44px;margin:8px 0 0;padding-top:8px;font:600 14px/1.4 "Nunito",sans-serif;color:#fbf5ea;cursor:pointer}.rtt-eb__opt input{flex:none;width:22px;height:22px;margin:0;accent-color:#f2c14e}
.rtt-eb__err{margin:6px 0 0!important;font:700 13.5px/1.35 "Nunito",sans-serif;color:#ffb3bd}.rtt-eb__err:empty{display:none}.rtt-eb__fine{margin:4px 0 0!important;font:500 12px/1.4 "Nunito",sans-serif;color:rgba(251,245,234,.6)}.rtt-eb__fine a{color:inherit!important}
.rtt-eb__ok{margin:0!important;padding:12px;border-radius:14px;background:rgba(47,158,107,.22);color:#d6f5e6;font:700 15px/1.45 "Nunito",sans-serif}.rtt-eb [hidden]{display:none!important}.rtt-eb .rtt-tr-sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}
@media (max-width:480px){.rtt-eb{padding:18px 14px;gap:12px}.rtt-eb__seal{width:44px;height:44px}.rtt-eb__row{flex-direction:column}.rtt-eb__go{width:100%}}</style><script id="rtt-eb-js">(function(){var B=document.getElementById("tr-email");if(!B||B.__on)return;B.__on=1;var F=B.querySelector("form"),T0=Date.now(),HOOK="https://hooks.zapier.com/hooks/catch/29219243/49kh13v/",seen=0;
function ev(n,x){x=x||{};x.ride=B.getAttribute("data-ride");x.from="page_box";try{if(window.__rttEv)window.__rttEv(n,x);else window.gtag&&gtag("event",n,x)}catch(e){}}
if(window.IntersectionObserver)new IntersectionObserver(function(es,o){if(es[0].isIntersecting&&!seen){seen=1;ev("ride_email_box_view");o.disconnect()}},{threshold:.5}).observe(B);
var started=0;F.addEventListener("focusin",function(){if(!started){started=1;ev("ride_email_box_start")}});
F.addEventListener("submit",function(e){e.preventDefault();var i=F.querySelector("input[type=email]"),er=F.querySelector(".rtt-eb__err"),bt=F.querySelector(".rtt-eb__go"),v=(i.value||"").trim(),o=!!(F.querySelector("[data-eb-2027]")||{}).checked,hp=F.querySelector("input[name=website]");
if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v)){er.textContent="Please check your email address.";i.setAttribute("aria-invalid","true");try{i.focus()}catch(x){}ev("ride_email_error");return}
i.removeAttribute("aria-invalid");er.textContent="";bt.disabled=true;bt.textContent="Sending…";
var id=B.getAttribute("data-ride")||"",pg=B.getAttribute("data-page")||"",lst=o?"christmas-train-alerts":"christmas-train-link",cx={},q=location.search;try{cx=window.__rttCtx&&window.__rttCtx()||{}}catch(x){}
var b=null;try{b=window.__keGeo?window.__keGeo.payload({email:v,city:B.getAttribute("data-town")||"",lang:"en",country:"US",state:B.getAttribute("data-state")||"",source:"ride page email box",list:lst,event:location.href.split("#")[0],friend:false}):null}catch(x){b=null}
if(!b){b=new URLSearchParams();b.set("email",v);b.set("lang","en");b.set("country","US");b.set("page",location.pathname);b.set("page_url",location.href.split("#")[0]);b.set("submitted_at",new Date().toISOString())}
var R={list:lst,source:"ride page email box",subscribe:o?"christmas-train-alerts":"",gate_version:"cp-email-1",page_type:"train_ride",alert:"booking_link",wants_next_season:o?"yes":"no",season:B.getAttribute("data-y")||"",ride_id:id,ride:B.getAttribute("data-name")||"",railroad:B.getAttribute("data-rr")||"",town:B.getAttribute("data-town")||"",state:B.getAttribute("data-state")||"",book_link:"https://www.rallytakesthetrain.com/christmas-train-rides/go/"+id+"?src=email",ride_page:pg?"https://www.rallytakesthetrain.com"+pg:"",ad_campaign:cx.ad_campaign||((q.match(/[?&]utm_campaign=([^&]*)/)||[])[1]||""),traffic_type:cx.traffic_type||"",trigger:"page_box",ms:String(Date.now()-T0)};for(var k in R)b.set(k,R[k]);
if(!(hp&&hp.value))try{fetch(HOOK,{method:"POST",mode:"no-cors",body:b,keepalive:true})}catch(x){}
try{localStorage.setItem("ke-unlocked-v1","email");localStorage.setItem("rta-sub-v1","1")}catch(x){}try{document.cookie="ke-unlocked-v1=email;path=/;max-age=31536000;SameSite=Lax"}catch(x){}
ev("ride_email_submit",{optin_next_season:o?"yes":"no"});F.hidden=true;var ok=B.querySelector(".rtt-eb__ok");ok.hidden=false;ok.setAttribute("tabindex","-1");try{ok.focus()}catch(x){}});
})();</script>`;
function trCheckPop(t, day) {
  if (!t.fhdn || !t.book || !(t.fh_open > 0) || !t.fh_at || t.status === "postponed" || t.status === "cancelled") return "";
  const cs = trCmpState(t, day)[2]; if (cs === "sold" || cs === "ended") return "";
  const nx = t.fh_next && t.fh_next >= day ? t.fh_next : null, nm = trShortName(t).replace(/\bMagical\s+/g, "");
  const town = t.town ? String(t.town).split(" to ")[0] : "", rr = trClip(String(t.railroad || "the railroad").replace(/\s*\(.*?\)/g, ""), 44);
  // Dec 13 2026 (Matt: "book now. limited spots left"): said only when the ride data backs it, a ride marked few
  // seats left or four or fewer days still open through Rally's link; otherwise a plain book now line
  const few = cs === "few" || t.fh_open <= 4;
  const WD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const steps = [`Connecting to ${rr}`, "Checking open dates", "Checking ticket prices", "Counting seats left"];
  // Dec 13 2026 (Matt: "dont show the prices, i want them to click the link to fareharbor"): no price in the popup;
  // the third tile counts down to Christmas instead, and the line above the button says the live prices are on the
  // booking page
  const xd = Math.round((Date.parse(`${day.slice(0, 4)}-12-25T12:00:00Z`) - Date.parse(`${day}T12:00:00Z`)) / 864e5);
  const tiles = [[String(t.fh_open), t.fh_open === 1 ? "Day with open seats" : "Days with open seats"], nx ? [`${WD[trWd(nx)].slice(0, 3)}, ${trDateShort(nx)}`, "Next open day"] : null, xd > 0 && xd < 40 ? [String(xd), xd === 1 ? "Day until Christmas" : "Days until Christmas"] : null].filter(Boolean);
  const train = `<svg class="rtt-cp__tr" viewBox="0 0 64 32" aria-hidden="true"><rect x="2" y="8" width="26" height="16" rx="3" fill="#c8102e"/><rect x="6" y="11" width="7" height="6" rx="1" fill="#fbf5ea"/><rect x="16" y="11" width="7" height="6" rx="1" fill="#fbf5ea"/><rect x="31" y="4" width="24" height="20" rx="3" fill="#1f6b4f"/><rect x="35" y="8" width="8" height="7" rx="1" fill="#f2c14e"/><rect x="51" y="0" width="5" height="8" rx="1" fill="#2b2622"/><path d="M55 14h6l2 10h-8z" fill="#2b2622"/><circle cx="9" cy="26" r="3.5" fill="#2b2622"/><circle cx="21" cy="26" r="3.5" fill="#2b2622"/><circle cx="38" cy="26" r="4" fill="#2b2622"/><circle cx="50" cy="26" r="4" fill="#2b2622"/><rect x="27" y="19" width="5" height="3" fill="#2b2622"/></svg>`;
  // Dec 13 2026 (Matt: "there are people just shopping so this could be huge to email them links to buy"). A second,
  // quieter path under the booking button: "Not ready yet? Email me this link" opens an email field with an unticked
  // 2027 alerts box. Closing the popup once asks the same question before it goes. The booking button is untouched.
  // Half of ad sessions get it (popup_test email) and half the plain popup (control), so GA4 shows whether it adds
  // emails without costing FareHarbor clicks. The email carries /christmas-train-rides/go/<ride> (trGoPage), which
  // counts the click and goes on to the same FareHarbor referral link. No generate_lead here (Matt, Dec 13 2026: the
  // site footer's "lose the ads" offer opens on generate_lead, and it must not follow a train popup email).
  const ny = TR_YEAR + 1, nmh = trEsc(nm);
  const em = `<div class="rtt-cp__em" data-cp-em hidden><button type="button" class="rtt-cp__later" data-cp-later aria-expanded="false" aria-controls="rtt-cp-ef">Not ready yet? Email me this link</button>
<form class="rtt-cp__ef" id="rtt-cp-ef" data-cp-form hidden novalidate><p class="rtt-cp__ask" data-cp-ask>We’ll email you the booking link for ${nmh} so you can book when you’re ready.</p>
<input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0"><label class="rtt-tr-sr" for="rtt-cp-e">Your email</label><div class="rtt-cp__row"><input id="rtt-cp-e" type="email" autocomplete="email" inputmode="email" enterkeyhint="send" placeholder="Your email" required><button type="submit" class="rtt-cp__send">Email me the link</button></div>
<label class="rtt-cp__opt"><input type="checkbox" data-cp-2027><span>Also tell me when ${ny} Christmas trains open</span></label>
<p class="rtt-cp__err" role="alert" data-cp-err></p><p class="rtt-cp__fine">Free. Unsubscribe anytime. <a href="/privacy" target="_blank" rel="noopener">Privacy policy</a></p></form>
<p class="rtt-cp__sent" data-cp-sent hidden role="status"><b>Sent.</b> Check your inbox for the booking link to ${nmh}.</p></div>`;
  return `<div class="rtt-cp" id="rtt-cp" hidden data-variant="${few ? "limited_spots" : "seats_open"}" data-ride="${trEsc(t.id)}" data-at="${+t.fh_at}" data-name="${nmh}" data-rr="${trEsc(rr)}" data-town="${trEsc(town)}" data-state="${trEsc(trStateName(t))}" data-page="${trEsc(t.page || "")}" data-y="${ny}"><div class="rtt-cp__bg" data-cp-x></div><div class="rtt-cp__box" role="dialog" aria-modal="true" aria-labelledby="rtt-cp-h" tabindex="-1"><i class="rtt-cp__snow" aria-hidden="true"></i><button type="button" class="rtt-cp__x" data-cp-x aria-label="Close">&times;</button>
<p class="rtt-cp__eb">${trEsc(nm)}${town ? ` · ${trEsc(town)}` : ""}</p>
<div class="rtt-cp__wait" data-cp-wait><h2 class="rtt-cp__h" id="rtt-cp-h">Checking prices and availability</h2>
<div class="rtt-cp__track" aria-hidden="true"><span class="rtt-cp__fill" data-cp-fill></span>${train}<canvas class="rtt-cp__rt"></canvas></div>
<ol class="rtt-cp__steps" role="status">${steps.map((x) => `<li>${trEsc(x)}</li>`).join("")}</ol></div>
<div class="rtt-cp__done" data-cp-done hidden><i class="rtt-cp__burst" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></i><h2 class="rtt-cp__h rtt-cp__h--ok"><span class="rtt-cp__ok" aria-hidden="true">✓</span>Seats are open</h2>
<div class="rtt-cp__tiles">${tiles.map(([a, b]) => `<div class="rtt-cp__tile"><b>${trEsc(a)}</b><small>${trEsc(b)}</small></div>`).join("")}</div>
<p class="rtt-cp__urg${few ? " is-few" : ""}"><span class="rtt-cp__dot" aria-hidden="true"></span>${few ? "Book now. Limited spots left." : "Book now while seats are open."}</p>
<p class="rtt-cp__tease">Live prices and seat-by-seat availability are on the booking page.</p>
<a class="rtt-cp__go" href="${trEsc(t.book)}" target="_blank" rel="${trRel(t)}" data-tr-book data-ke-skip data-no-rbo data-buy-go="check_pop" data-ride="${trEsc(t.id)}" data-name="${trEsc(nm)}${town ? ` (${trEsc(town)})` : ""}"><span class="rtt-cp__shine" aria-hidden="true"></span>See current price and availability<span class="rtt-tr-sr"> for ${trEsc(nm)} (opens FareHarbor in a new tab)</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
${em}
<p class="rtt-cp__f" data-cp-age>Seats checked with the railroad today. They sell in real time.</p></div></div></div>${TR_CP}`;
}
var TR_CP = `<style id="rtt-cp-css">.rtt-cp[hidden],.rtt-cp [hidden]{display:none!important}.rtt-cp{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px}
.rtt-cp__bg{position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,rgba(23,34,53,.55),rgba(11,18,32,.82))}
.rtt-cp__box{position:relative;overflow:hidden;width:100%;max-width:440px;padding:30px 24px 22px;border-radius:26px;background:linear-gradient(170deg,#1c2a44 0%,#172235 55%,#10192a 100%);color:#fbf5ea;box-shadow:0 30px 80px rgba(0,0,0,.5),inset 0 0 0 1.5px rgba(242,193,78,.35);font:500 15px/1.5 "Nunito",sans-serif;text-align:center}
.rtt-cp__box:focus{outline:none}
.rtt-cp__snow{position:absolute;inset:-40px 0 0;pointer-events:none;opacity:.55;background-image:radial-gradient(2px 2px at 20px 30px,#fff,transparent),radial-gradient(2px 2px at 90px 80px,#fff,transparent),radial-gradient(1.5px 1.5px at 160px 20px,#fff,transparent),radial-gradient(2px 2px at 240px 110px,#fff,transparent),radial-gradient(1.5px 1.5px at 320px 50px,#fff,transparent),radial-gradient(2px 2px at 400px 140px,#fff,transparent);background-size:440px 180px}
.rtt-cp__x{position:absolute;z-index:3;top:4px;right:4px;width:48px;height:48px;border:0;border-radius:14px;background:transparent;color:#fbf5ea;font:400 28px/1 system-ui,sans-serif;cursor:pointer}
.rtt-cp__x:focus-visible,.rtt-cp__go:focus-visible{outline:3px solid #f2c14e;outline-offset:3px}
.rtt-cp__eb{position:relative;margin:0 34px 10px!important;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#f2c14e}
.rtt-cp__h{position:relative;margin:0 0 16px!important;font:800 24px/1.2 "Nunito",sans-serif!important;color:#fff!important}
.rtt-cp__h--ok{display:flex;align-items:center;justify-content:center;gap:10px}
.rtt-cp__ok{display:inline-grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#2f9e6b;color:#fff;font:900 18px/1 system-ui,sans-serif}
.rtt-cp__track{position:relative;height:44px;margin:0 4px 14px;border-bottom:3px solid rgba(251,245,234,.25)}
.rtt-cp__track{height:58px}.rtt-cp__rt{position:absolute;left:0;top:0;width:100%;height:100%;display:block;pointer-events:none}.rtt-cp.has-rally .rtt-cp__tr{visibility:hidden}
.rtt-cp__track::after{content:"";position:absolute;left:0;right:0;bottom:-9px;height:5px;background:repeating-linear-gradient(90deg,rgba(251,245,234,.3) 0 4px,transparent 4px 14px)}
.rtt-cp__fill{position:absolute;left:0;bottom:-3px;height:3px;width:0;background:linear-gradient(90deg,#f2c14e,#c8102e);box-shadow:0 0 12px #f2c14e}
.rtt-cp__tr{position:absolute;bottom:2px;left:0;width:64px;height:32px;transform:translateX(-10%)}
.rtt-cp.is-run .rtt-cp__fill{width:100%;transition:width 2.6s cubic-bezier(.4,0,.3,1)}
.rtt-cp.is-run .rtt-cp__tr{left:calc(100% - 64px);transition:left 2.6s cubic-bezier(.4,0,.3,1)}
.rtt-cp__steps{position:relative;list-style:none!important;margin:0 auto!important;padding:0!important;max-width:300px;text-align:left}
.rtt-cp__steps li{position:relative;margin:0 0 8px!important;padding:0 0 0 30px!important;color:rgba(251,245,234,.45);font:700 15px/1.4 "Nunito",sans-serif;transition:color .25s}
.rtt-cp__steps li::before{content:""!important;position:absolute;left:0;top:1px;width:18px;height:18px;border-radius:50%;border:2px solid rgba(251,245,234,.3);box-sizing:border-box}
.rtt-cp__steps li.is-on{color:#fff}.rtt-cp__steps li.is-on::before{border-color:#f2c14e;border-top-color:transparent}
.rtt-cp__steps li.is-ok{color:#fff}.rtt-cp__steps li.is-ok::before{content:"✓"!important;display:grid;place-items:center;background:#2f9e6b;border-color:#2f9e6b;color:#fff;font:900 11px/1 system-ui,sans-serif}
.rtt-cp__tiles{position:relative;display:flex;gap:8px;margin:0 0 14px}
.rtt-cp__tile{flex:1 1 0;min-width:0;padding:12px 6px;border-radius:16px;background:rgba(251,245,234,.08);box-shadow:inset 0 0 0 1px rgba(251,245,234,.15)}
.rtt-cp__tile b{display:block;font:900 19px/1.2 "Nunito",sans-serif;color:#fff;white-space:nowrap}.rtt-cp__tile small{display:block;margin-top:3px;font:600 11.5px/1.25 "Nunito",sans-serif;color:rgba(251,245,234,.75)}
.rtt-cp__urg{position:relative;display:inline-flex;align-items:center;gap:8px;margin:0 0 14px!important;padding:6px 14px;border-radius:999px;background:rgba(242,193,78,.14);color:#f2c14e;font:800 14px/1.3 "Nunito",sans-serif}
.rtt-cp__urg.is-few{background:rgba(200,16,46,.2);color:#ffb3bd}
.rtt-cp__dot{width:9px;height:9px;border-radius:50%;background:currentColor;box-shadow:0 0 0 0 currentColor}
a.rtt-cp__go{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;min-height:58px;padding:0 20px;border-radius:999px;background:linear-gradient(180deg,#e0193b,#b50d29);color:#fff!important;text-decoration:none!important;font:900 17.5px/1.2 "Nunito",sans-serif;box-shadow:0 10px 26px rgba(200,16,46,.45),inset 0 1px 0 rgba(255,255,255,.25)}
a.rtt-cp__go svg{flex:none;width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
a.rtt-cp__go:hover{background:linear-gradient(180deg,#f02446,#c8102e)}
.rtt-cp__tease{position:relative;margin:0 0 10px!important;font:700 14px/1.4 "Nunito",sans-serif;color:#fff}
a.rtt-cp__go{overflow:hidden}.rtt-cp__shine{position:absolute;top:0;bottom:0;left:-60%;width:45%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-20deg);pointer-events:none}
.rtt-cp__burst{position:absolute;left:50%;top:70px;width:0;height:0;pointer-events:none}
.rtt-cp__burst i{position:absolute;left:-4px;top:-4px;width:8px;height:8px;border-radius:2px;opacity:0;background:#f2c14e}
.rtt-cp__burst i:nth-child(3n){background:#c8102e}.rtt-cp__burst i:nth-child(3n+1){background:#2f9e6b;border-radius:50%}
.rtt-cp__tile:first-child b{color:#f2c14e}
.rtt-cp__f{position:relative;margin:12px 0 0!important;font:500 12px/1.45 "Nunito",sans-serif;color:rgba(251,245,234,.65)}
.rtt-cp .rtt-tr-sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}
.rtt-cp__em{position:relative;margin:10px 0 0}
.rtt-cp__later{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 12px;border:0;background:transparent;color:#fbf5ea;font:700 14.5px/1.3 "Nunito",sans-serif;text-decoration:underline;text-decoration-color:rgba(242,193,78,.7);text-underline-offset:4px;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.rtt-cp__later:focus-visible,.rtt-cp__send:focus-visible,.rtt-cp__ef input:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}
.rtt-cp__ef{margin:4px 0 0;padding:14px 12px 10px;border-radius:18px;background:rgba(251,245,234,.07);box-shadow:inset 0 0 0 1px rgba(251,245,234,.16);text-align:left}
.rtt-cp__ask{margin:0 0 10px!important;font:700 14.5px/1.4 "Nunito",sans-serif;color:#fff;text-align:center}
.rtt-cp__row{display:flex;gap:8px}
.rtt-cp__ef input[type=email]{flex:1 1 auto;min-width:0;height:50px;margin:0;padding:0 14px;border:2px solid rgba(251,245,234,.35);border-radius:14px;background:#fffdf8;color:#2b2622;font:600 16px/1.2 "Nunito",sans-serif;box-sizing:border-box;-webkit-appearance:none;appearance:none}
.rtt-cp__ef input[aria-invalid=true]{border-color:#ff8a9a}
.rtt-cp__send{flex:none;height:50px;padding:0 16px;border:0;border-radius:14px;background:#f2c14e;color:#172235;font:900 15px/1.1 "Nunito",sans-serif;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.rtt-cp__send[disabled]{opacity:.7;cursor:default}
.rtt-cp__opt{display:flex;align-items:flex-start;gap:10px;min-height:44px;margin:8px 0 0;padding:8px 2px 0;font:600 14px/1.4 "Nunito",sans-serif;color:#fbf5ea;cursor:pointer}
.rtt-cp__opt input{flex:none;width:22px;height:22px;margin:0;accent-color:#f2c14e}
.rtt-cp__err{min-height:0;margin:6px 0 0!important;font:700 13.5px/1.35 "Nunito",sans-serif;color:#ffb3bd}.rtt-cp__err:empty{display:none}
.rtt-cp__fine{margin:6px 0 0!important;font:500 12px/1.4 "Nunito",sans-serif;color:rgba(251,245,234,.6);text-align:center}.rtt-cp__fine a{color:inherit!important}
.rtt-cp__sent{margin:10px 0 0!important;padding:12px;border-radius:16px;background:rgba(47,158,107,.2);color:#d6f5e6;font:700 14.5px/1.4 "Nunito",sans-serif}
.rtt-cp.is-ask .rtt-cp__tiles,.rtt-cp.is-ask .rtt-cp__urg,.rtt-cp.is-ask .rtt-cp__tease,.rtt-cp.is-ask .rtt-cp__burst,.rtt-cp.is-ask .rtt-cp__later{display:none}
.rtt-cp.is-ask .rtt-cp__em{margin:0 0 12px;order:-1}.rtt-cp.is-ask [data-cp-done]{display:flex;flex-direction:column}.rtt-cp.is-ask .rtt-cp__h--ok{order:-2;margin-bottom:10px!important}
@media (max-width:360px){.rtt-cp__row{flex-direction:column}.rtt-cp__send{width:100%}}
html.rtt-cp-on,html.rtt-cp-on body{overflow:hidden!important;overscroll-behavior:none}html.rtt-cp-on .rtt-sb,html.rtt-cp-on .rtt-mxs,html.rtt-cp-on .rpl-bar{visibility:hidden}.rtt-cp__bg{touch-action:none}
.rtt-cp{padding:max(10px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left))}
.rtt-cp__box{max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.rtt-cp__tile{overflow-wrap:anywhere}.rtt-cp__x,a.rtt-cp__go{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
@media (max-width:480px){.rtt-cp__box{padding:26px 14px 18px}.rtt-cp__tiles{gap:6px}.rtt-cp__tile{padding:10px 3px}.rtt-cp__tile b{font-size:17px}.rtt-cp__eb{margin:0 40px 8px!important}a.rtt-cp__go{font-size:16.5px}}
@media (max-width:360px){.rtt-cp__tile b{font-size:14px;white-space:normal}.rtt-cp__tile small{font-size:11px}.rtt-cp__h{font-size:20px!important}.rtt-cp__tease{font-size:13px}.rtt-cp__urg{font-size:13px;padding:5px 12px}a.rtt-cp__go{font-size:15.5px;padding:0 14px;min-height:54px}}
@media (max-height:520px){.rtt-cp__box{padding:16px 18px 14px;max-width:560px}.rtt-cp__eb{margin-bottom:4px!important}.rtt-cp__h{font-size:20px!important;margin-bottom:10px!important}.rtt-cp__ok{width:26px;height:26px;font-size:15px}.rtt-cp__tile{padding:8px 4px}.rtt-cp__tiles,.rtt-cp__urg{margin-bottom:8px!important}.rtt-cp__tease{margin-bottom:8px!important}a.rtt-cp__go{min-height:50px}.rtt-cp__f{margin-top:8px!important;font-size:11.5px}.rtt-cp__track{height:46px;margin-bottom:8px}.rtt-cp__steps li{margin-bottom:4px!important}}
@media (prefers-reduced-motion:no-preference){.rtt-cp:not([hidden]) .rtt-cp__box{animation:rtt-cp-in .35s cubic-bezier(.2,1.2,.4,1)}@keyframes rtt-cp-in{from{transform:translateY(24px) scale(.94);opacity:0}to{transform:none;opacity:1}}
.rtt-cp__snow{animation:rtt-cp-sn 9s linear infinite}@keyframes rtt-cp-sn{to{transform:translateY(180px)}}
.rtt-cp__tr{animation:rtt-cp-bob .35s ease-in-out infinite alternate}@keyframes rtt-cp-bob{to{margin-bottom:2px}}
.rtt-cp__steps li.is-on::before{animation:rtt-cp-r .7s linear infinite}@keyframes rtt-cp-r{to{transform:rotate(360deg)}}
.rtt-cp__done:not([hidden]) .rtt-cp__tile{animation:rtt-cp-up .45s cubic-bezier(.2,1.3,.4,1) both}.rtt-cp__done .rtt-cp__tile:nth-child(2){animation-delay:.08s}.rtt-cp__done .rtt-cp__tile:nth-child(3){animation-delay:.16s}@keyframes rtt-cp-up{from{transform:translateY(14px) scale(.9);opacity:0}to{transform:none;opacity:1}}
.rtt-cp__dot{animation:rtt-cp-ping 1.3s ease-out infinite}@keyframes rtt-cp-ping{to{box-shadow:0 0 0 8px transparent}}
a.rtt-cp__go{animation:rtt-cp-glow 1.8s ease-in-out .6s infinite}@keyframes rtt-cp-glow{50%{box-shadow:0 10px 34px rgba(200,16,46,.75),0 0 0 6px rgba(200,16,46,.18),inset 0 1px 0 rgba(255,255,255,.25)}}
.rtt-cp__shine{animation:rtt-cp-sh 2.4s ease-in-out .9s infinite}@keyframes rtt-cp-sh{0%{left:-60%}45%,100%{left:130%}}
.rtt-cp__done:not([hidden]) .rtt-cp__burst i{animation:rtt-cp-b .9s cubic-bezier(.1,.8,.3,1) forwards}
.rtt-cp__burst i:nth-child(1){--x:150px;--y:-20px;animation-delay:0ms!important}.rtt-cp__burst i:nth-child(2){--x:130px;--y:25px;animation-delay:40ms!important}.rtt-cp__burst i:nth-child(3){--x:75px;--y:58px;animation-delay:80ms!important}.rtt-cp__burst i:nth-child(4){--x:0px;--y:70px;animation-delay:0ms!important}.rtt-cp__burst i:nth-child(5){--x:-75px;--y:58px;animation-delay:40ms!important}.rtt-cp__burst i:nth-child(6){--x:-130px;--y:25px;animation-delay:80ms!important}.rtt-cp__burst i:nth-child(7){--x:-150px;--y:-20px;animation-delay:0ms!important}.rtt-cp__burst i:nth-child(8){--x:-130px;--y:-65px;animation-delay:40ms!important}.rtt-cp__burst i:nth-child(9){--x:-75px;--y:-98px;animation-delay:80ms!important}.rtt-cp__burst i:nth-child(10){--x:0px;--y:-110px;animation-delay:0ms!important}.rtt-cp__burst i:nth-child(11){--x:75px;--y:-98px;animation-delay:40ms!important}.rtt-cp__burst i:nth-child(12){--x:130px;--y:-65px;animation-delay:80ms!important}
@keyframes rtt-cp-b{0%{opacity:1;transform:translate(0,0) rotate(0) scale(1.2)}100%{opacity:0;transform:translate(var(--x),var(--y)) rotate(200deg) scale(.6)}}
.rtt-cp__ok{animation:rtt-cp-pop .5s cubic-bezier(.2,1.6,.4,1)}@keyframes rtt-cp-pop{from{transform:scale(0)}to{transform:scale(1)}}
a.rtt-cp__go svg{animation:rtt-cp-nud 1.8s ease-in-out .6s infinite}@keyframes rtt-cp-nud{50%{transform:translateX(4px)}}}</style><script id="rtt-cp-js">(function(){var P=document.getElementById("rtt-cp");if(!P)return;
var q=location.search,ss=null;try{ss=window.sessionStorage}catch(e){}
function g(k){try{return ss&&ss.getItem(k)}catch(e){return null}}function s(k,v){try{ss&&ss.setItem(k,v)}catch(e){}}
var paid=/[?&](gclid|gbraid|wbraid)=/.test(q)||/[?&]utm_medium=(cpc|ppc|paid[^&]*)(&|$)/i.test(q),test=/[?&]rtt_check=1/.test(q);
if(paid)s("rtt-paid","1");if(!test&&(g("rtt-paid")!=="1"||g("rtt-cp-"+P.getAttribute("data-ride"))))return;
var ab=(q.match(/[?&]rtt_ab=(email|control)(&|$)/)||[])[1]||"email";
// Dec 13 2026 (Matt: "make it rally on the train like the rest of the site"): Rally's own Christmas train from the
// Christmas Live globe (RallyTrain.draw, the same one as the boarding pass, TR_GL_JS) drives across the track while
// the seats are checked; the small SVG train stands in until it has loaded.
var RT="https://rally-social.billowing-wave-c5de.workers.dev/rally-train.js?v=2",CV=P.querySelector(".rtt-cp__rt"),rt0=0,rtOn=false,rtRM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
if(CV&&!window.RallyTrain&&!document.querySelector("script[data-rtt-rt]")){var rs=document.createElement("script");rs.src=RT;rs.async=true;rs.setAttribute("data-rtt-rt","");document.head.appendChild(rs)}
function rtTry(n){if(!CV||rtOn)return;if(window.RallyTrain&&RallyTrain.ready&&RallyTrain.ready()){rtOn=true;P.classList.add("has-rally");requestAnimationFrame(rtFrame);return}if(n<80)setTimeout(function(){rtTry(n+1)},100)}
function rtFrame(){if(P.hidden){rtOn=false;return}var r=CV.getBoundingClientRect();if(!r.width){requestAnimationFrame(rtFrame);return}var d=Math.min(2,window.devicePixelRatio||1),W=Math.round(r.width*d),H=Math.round(r.height*d);if(CV.width!==W||CV.height!==H){CV.width=W;CV.height=H}
var c=CV.getContext("2d"),h=r.height,w=r.width,k=Math.max(.5,Math.min(1.25,(h-4)/44)),lo=24*k+2,hi=w-28*k-2,p=rtRM?1:Math.min(1,(Date.now()-rt0)/2600),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);try{RallyTrain.draw(lo+(hi-lo)*e,h-2-11*k,0,k,0,c)}catch(x){P.classList.remove("has-rally");rtOn=false;return}requestAnimationFrame(rtFrame)}
var box=P.querySelector(".rtt-cp__box"),last=null,T=[],asked=0,sent=0,trg="link",HOOK="https://hooks.zapier.com/hooks/catch/29219243/49kh13v/";
var EM=P.querySelector("[data-cp-em]"),F=P.querySelector("[data-cp-form]"),LB=P.querySelector("[data-cp-later]");if(EM&&F&&ab==="email")EM.hidden=false;else F=null;
function openF(tr){if(!F||sent)return;trg=tr;F.hidden=false;if(LB){LB.setAttribute("aria-expanded","true");LB.hidden=true}pe("check_pop_email_open",{trigger:tr});setTimeout(function(){var i=F.querySelector("input[type=email]");if(i)try{i.focus()}catch(e){}},60)}
function ask(m){P.classList.add("is-ask");var a=P.querySelector("[data-cp-ask]");if(a)a.textContent="Not ready to book? We’ll email you the booking link for "+(P.getAttribute("data-name")||"this train")+".";pe("check_pop_close_ask",{method:m});openF("close")}
if(LB)LB.addEventListener("click",function(){openF("link")});
if(F)F.addEventListener("submit",function(e){e.preventDefault();if(sent)return;var i=F.querySelector("input[type=email]"),er=F.querySelector("[data-cp-err]"),bt=F.querySelector(".rtt-cp__send"),v=(i.value||"").trim(),o=!!(F.querySelector("[data-cp-2027]")||{}).checked,hp=F.querySelector("input[name=website]");
if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v)){er.textContent="Please check your email address.";i.setAttribute("aria-invalid","true");try{i.focus()}catch(x){}pe("check_pop_email_error");return}
i.removeAttribute("aria-invalid");er.textContent="";bt.disabled=true;bt.textContent="Sending…";
var id=P.getAttribute("data-ride")||"",pg=P.getAttribute("data-page")||"",Y=P.getAttribute("data-y")||"",lst=o?"christmas-train-alerts":"christmas-train-link",cx={};try{cx=window.__rttCtx&&window.__rttCtx()||{}}catch(x){}
var b=null;try{b=window.__keGeo?window.__keGeo.payload({email:v,city:P.getAttribute("data-town")||"",lang:"en",country:"US",state:P.getAttribute("data-state")||"",source:"ride popup email link",list:lst,event:location.href.split("#")[0],friend:false}):null}catch(x){b=null}
if(!b){b=new URLSearchParams();b.set("email",v);b.set("lang","en");b.set("country","US");b.set("page",location.pathname);b.set("page_url",location.href.split("#")[0]);b.set("submitted_at",new Date().toISOString())}
var R={list:lst,source:"ride popup email link",subscribe:o?"christmas-train-alerts":"",gate_version:"cp-email-1",page_type:pg&&location.pathname===pg?"train_ride":"ad_popup_other",alert:"booking_link",wants_next_season:o?"yes":"no",season:Y,ride_id:id,ride:P.getAttribute("data-name")||"",railroad:P.getAttribute("data-rr")||"",town:P.getAttribute("data-town")||"",state:P.getAttribute("data-state")||"",book_link:"https://www.rallytakesthetrain.com/christmas-train-rides/go/"+id+"?src=email",ride_page:pg?"https://www.rallytakesthetrain.com"+pg:"",ad_campaign:cx.ad_campaign||((q.match(/[?&]utm_campaign=([^&]*)/)||[])[1]||""),traffic_type:cx.traffic_type||"paid",trigger:trg,ms:String(t0?Date.now()-t0:0)};for(var k in R)b.set(k,R[k]);
if(!(hp&&hp.value))try{fetch(HOOK,{method:"POST",mode:"no-cors",body:b,keepalive:true})}catch(x){}
sent=1;try{localStorage.setItem("ke-unlocked-v1","email");localStorage.setItem("rta-sub-v1","1")}catch(x){}try{document.cookie="ke-unlocked-v1=email;path=/;max-age=31536000;SameSite=Lax"}catch(x){}
pe("check_pop_email_submit",{trigger:trg,optin_next_season:o?"yes":"no"});
F.hidden=true;var sn=P.querySelector("[data-cp-sent]");if(sn){sn.hidden=false;sn.setAttribute("tabindex","-1");try{sn.focus()}catch(x){}}});
function close(m){if(!P.hidden&&F&&!asked&&!sent&&stage==="result"&&/^(close_button|outside|escape)$/.test(m||"")){asked=1;ask(m);return}
if(!P.hidden&&m!=="cta")pe("check_pop_close",{method:m||"other"});T.forEach(clearTimeout);P.hidden=true;document.documentElement.classList.remove("rtt-cp-on");document.removeEventListener("keydown",key);if(last&&last.focus)try{last.focus()}catch(e){}}
function key(e){if(e.key==="Escape")close("escape");else if(e.key==="Tab"){var f=[].filter.call(box.querySelectorAll("a[href],button,input:not([name=website])"),function(x){return x.offsetParent});if(!f.length)return;var a=f[0],b=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();b.focus()}else if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus()}}}
P.querySelector(".rtt-cp__bg").addEventListener("touchmove",function(e){e.preventDefault()},{passive:false});var tsY=0;box.addEventListener("touchstart",function(e){tsY=e.touches[0].clientY},{passive:true});box.addEventListener("touchmove",function(e){var dy=e.touches[0].clientY-tsY;if(box.scrollHeight<=box.clientHeight+1||(box.scrollTop<=0&&dy>0)||(box.scrollTop+box.clientHeight>=box.scrollHeight-1&&dy<0))e.preventDefault()},{passive:false});
[].forEach.call(P.querySelectorAll("[data-cp-x]"),function(x){x.addEventListener("click",function(){close(x.classList.contains("rtt-cp__x")?"close_button":"outside")})});
var t0=0,stage="checking",V=P.getAttribute("data-variant")||"";function pe(n,x){x=x||{};x.ride=P.getAttribute("data-ride");x.popup_variant=V;x.popup_test=ab;x.phase=stage;if(t0)x.seconds_open=Math.round((Date.now()-t0)/1e3);if(window.__rttEv)window.__rttEv(n,x);else try{window.gtag&&gtag("event",n,x)}catch(e){}}
P.querySelector(".rtt-cp__go").addEventListener("click",function(){pe("check_pop_click");setTimeout(function(){close("cta")},300)});
T.push(setTimeout(function(){if(document.querySelector("#fareharbor-lightframe.fareharbor-is-showing"))return;s("rtt-cp-"+P.getAttribute("data-ride"),"1");last=document.activeElement;P.hidden=false;document.documentElement.classList.add("rtt-cp-on");box.focus();document.addEventListener("keydown",key);
t0=Date.now();window.__rttCpSeen=1;pe("check_pop_view");
var m=Math.max(1,Math.round((Date.now()-(+P.getAttribute("data-at")))/6e4)),ag=P.querySelector("[data-cp-age]");if(ag&&m<360)ag.textContent="Seats checked with the railroad "+(m<60?m+(m===1?" minute":" minutes"):Math.round(m/60)+(Math.round(m/60)===1?" hour":" hours"))+" ago. They sell in real time.";
var L=P.querySelectorAll(".rtt-cp__steps li"),rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,d=rm?250:650;
requestAnimationFrame(function(){requestAnimationFrame(function(){P.classList.add("is-run")})});rt0=Date.now();rtTry(0);
[].forEach.call(L,function(li,i){T.push(setTimeout(function(){li.className="is-on"},i*d));T.push(setTimeout(function(){li.className="is-ok"},i*d+d-80))});
T.push(setTimeout(function(){stage="result";pe("check_pop_result");P.querySelector("[data-cp-wait]").hidden=true;var dn=P.querySelector("[data-cp-done]");dn.hidden=false;var go=P.querySelector(".rtt-cp__go");go&&go.focus({preventScroll:true})},L.length*d+(rm?100:350)))},1000))})();</script>`;
// Dec 13 2026 (Matt: "enhance the google analytics dimensions so we can see everything happening on these pages so
// that we can optimise"). Every ride page sends one context event and then what the visitor does, each event carrying
// the same context: which ride, state, railroad, FareHarbor company, whether it earns commission, seat status, days
// open, days to Christmas, traffic type (paid when an ad click started the session), the utm campaign, seconds on the
// page, deepest scroll and whether the checking popup was seen. window.__rttCtx() hands the same context to the
// FareHarbor click (fareharbor_paid_click) and the popup events. Register the parameters in GA4 (docs/ride-analytics.md).
function trRideAnalytics(t, day) {
  const cs = trCmpState(t, day)[2], fh = FHDN_RIDES[t.dup_of || t.id];
  const xd = Math.round((Date.parse(`${day.slice(0, 4)}-12-25T12:00:00Z`) - Date.parse(`${day}T12:00:00Z`)) / 864e5);
  const C = { ride: t.id, ride_state: t.st || "", railroad: trClip(String(t.railroad || "").replace(/\s*\(.*?\)/g, ""), 90), partner: fh ? fh[0] : "", commission: t.fhdn ? "yes" : "no", seat_status: cs || "open", days_open: t.fhdn ? (t.fh_open || 0) : -1, days_to_christmas: xd, page_type: "train_ride" };
  return `<script id="rtt-ra-js">(function(){if(window.__rttRA)return;window.__rttRA=1;var C=${JSON.stringify(C).replace(/</g, "\\u003c")};
var q=location.search,ss=null;try{ss=window.sessionStorage}catch(e){}function gs(k){try{return ss&&ss.getItem(k)}catch(e){return null}}function ps(k,v){try{ss&&ss.setItem(k,v)}catch(e){}}
var ad=/[?&](gclid|gbraid|wbraid)=/.test(q)||/[?&]utm_medium=(cpc|ppc|paid[^&]*)(&|$)/i.test(q);if(ad)ps("rtt-paid","1");
var r=document.referrer||"",h=location.hostname.replace(/^www\\./,""),ext=r&&r.indexOf(h)<0;
var tt=ad||gs("rtt-paid")==="1"?"paid":ext&&/(^|\\.)(google|bing|duckduckgo|yahoo|ecosia|baidu)\\./.test((r.match(/^https?:\\/\\/([^/]+)/)||[])[1]||"")?"organic":ext?"referral":r?"internal":"direct";
if(!gs("rtt-tt"))ps("rtt-tt",tt);C.traffic_type=gs("rtt-tt")||tt;
var um=q.match(/[?&]utm_campaign=([^&]+)/);if(um)ps("rtt-utmc",decodeURIComponent(um[1].replace(/\\+/g," ")).slice(0,100));if(gs("rtt-utmc"))C.ad_campaign=gs("rtt-utmc");
C.device=matchMedia("(max-width:760px)").matches?"phone":"desktop";
var T0=Date.now(),mx=0,once={};
window.__rttCtx=function(){var o={};for(var k in C)o[k]=C[k];o.seconds_on_page=Math.round((Date.now()-T0)/1e3);o.scroll_pct=mx;o.popup_seen=window.__rttCpSeen?"yes":"no";return o};
function ev(n,x){var o=window.__rttCtx();if(x)for(var k in x)o[k]=x[k];try{window.gtag&&gtag("event",n,o)}catch(e){}}window.__rttEv=ev;
ev("ride_page_context");
var mk=[25,50,75,100];function sc(){var d=document.documentElement,p=Math.min(100,Math.round((window.scrollY+innerHeight)/Math.max(1,d.scrollHeight)*100));if(p>mx)mx=p;while(mk.length&&mx>=mk[0])ev("ride_scroll",{depth_pct:mk.shift()})}addEventListener("scroll",sc,{passive:true});
var S={"tr-tix":"tickets","tr-pick":"date_picker","tr-seats":"seats","tr-dates":"dates","tr-prices":"prices","tr-expect":"what_to_expect","tr-md":"photos","tr-facts":"facts","tr-near":"nearby_trains","tr-live":"live_globe","tr-qa":"faq"};
try{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!once[e.target.id]){once[e.target.id]=1;ev("ride_section_view",{section:S[e.target.id]});io.unobserve(e.target)}})},{threshold:.35});setTimeout(function(){for(var id in S){var el=document.getElementById(id);if(el)io.observe(el)}},400)}catch(e){}
var vis=0,last=Date.now(),tm=[15,30,60,120,300];setInterval(function(){var n=Date.now();if(!document.hidden)vis+=n-last;last=n;while(tm.length&&vis>=tm[0]*1e3)ev("ride_time",{seconds_visible:tm.shift()})},1e3);
var left=0;function bye(){if(left)return;left=1;ev("ride_leave",{seconds_visible:Math.round(vis/1e3),outcome:window.__rttFhClicked?"clicked_through":"no_click",transport_type:"beacon"})}addEventListener("pagehide",bye)})();</script>`;
}
// Dec 13 2026 (Matt: "optimize mobile taps so these pages connected to ads work perfectly"). A tap audit at 390px
// (every link and button: size, and what sits at its center) found breadcrumbs 28px tall, the weekend chip 30px,
// the jump pills and Share button 40 to 42px, and text links inside paragraphs 32px. On touch screens each gets a
// tap area of at least 44px through an invisible ::after (or vertical padding for text links), so nothing on the
// page moves. Buttons answer the press at once (touch-action: manipulation, no grey flash) and dip slightly when
// pressed, so a tap feels registered before FareHarbor's tab opens.
var TR_RTAP_CSS = `<style id="rtt-rtap-css">@media (hover:none) and (pointer:coarse),(max-width:760px){
.rtt-ag a,.rtt-ag button,.rtt-ag summary,.rtt-sb a,.rtt-mxs a,.rtt-mxs button,.rtt-cp a,.rtt-cp button{touch-action:manipulation;-webkit-tap-highlight-color:rgba(200,16,46,.12)}
.rtt-wk__bc>a,.rtt-wk__wk,.rtt-jn a,.rtt-rh__share,.rtt-ag .rtt-bi,.rtt-ag .rtt-so{position:relative}
.rtt-wk__bc>a::after,.rtt-wk__wk::after,.rtt-jn a::after,.rtt-rh__share::after{content:"";position:absolute;left:-4px;right:-4px;top:50%;height:48px;transform:translateY(-50%)}
.rtt-wk__bc>a::after{left:-2px;right:-2px}
.rtt-ag p a:not([class]),.rtt-ag li a:not([class]),.rtt-ag td a:not([class]),.rtt-ag .rtt-wk__a a:not([class]){padding:.62em 0;margin:-.62em 0;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.rtt-ag .rtt-bi:active,.rtt-ag .rtt-buy__go:active,.rtt-ag .rtt-tr__book:active,.rtt-sb__go:active,a.rtt-cp__go:active,.rtt-mxs__go:active,.rtt-ag .tc__bi:active{transform:scale(.97);filter:brightness(.95)}
.rtt-ag .rtt-bi,.rtt-ag .rtt-buy__go,.rtt-ag .rtt-tr__book,.rtt-sb__go,a.rtt-cp__go,.rtt-mxs__go{transition:transform .08s ease-out,filter .08s}
}</style>`;
function trStickyBar(t, day, st) {
  if (!t.book) return "";
  const fp = trFromPrice(t), next = trDeps(t).map(([d]) => d).find((d) => d >= day);
  const cs = trCmpState(t, day)[2], sold = st && st.k === "sold";
  const top = fp ? `From ${trMoney(fp)}` : t.free ? "Free" : trShortName(t);
  const sub = [next ? `Next train ${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][trWd(next)]}, ${trDateShort(next)}` : "", cs === "few" ? "few seats left" : ""].filter(Boolean).join(", ");
  return `<div class="rtt-sb" role="region" aria-label="Tickets" data-sb hidden><span class="rtt-sb__t"><b>${trEsc(top)}</b>${sub ? `<small data-pk-bar>${trEsc(sub)}</small>` : `<small data-pk-bar></small>`}</span><a class="rtt-sb__go" href="${trEsc(t.book)}" target="_blank" rel="${trRel(t)}" data-sb-go>${sold ? "Returned seats" : "Get tickets"}<span class="rtt-tr-sr"> for ${trEsc(trShortName(t))} (opens in a new tab)</span></a></div>${TR_SB}`;
}
var TR_SB_CSS = `<style id="rtt-sb-css">.rtt-sb{position:fixed;left:10px;right:10px;bottom:calc(10px + var(--rtt-sb-off,0px) + env(safe-area-inset-bottom));z-index:9000;display:flex;align-items:center;gap:10px;padding:8px 8px 8px 16px;border-radius:999px;background:#2b2622;color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.28);font:700 14px/1.3 "Nunito",sans-serif;transform:translateY(0);transition:transform .2s,opacity .2s}
.rtt-sb[hidden]{display:none}html.rtt-sb-on body{padding-bottom:calc(84px + var(--rtt-sb-off,0px))}.rtt-sb__t{min-width:0;display:flex;flex-direction:column;line-height:1.2}.rtt-sb__t b{font:800 16px/1.2 "Nunito",sans-serif}.rtt-sb__t small{font:600 12.5px/1.3 "Nunito",sans-serif;color:#e9dfd4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rtt-sb__t small:empty{display:none}
.rtt-sb__go{margin-left:auto;flex:0 0 auto;display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;background:#c8102e;color:#fff!important;text-decoration:none!important;font:800 15px/1 "Nunito",sans-serif;white-space:nowrap}
.rtt-sb__go:focus-visible{outline:3px solid #f3c969;outline-offset:2px}
@media (min-width:761px){.rtt-sb{display:none!important}}
.rtt-jn{margin:14px 0 6px}.rtt-jn ul{list-style:none!important;display:flex;gap:8px;overflow-x:auto;margin:0 -2px!important;padding:2px 2px 6px!important;scrollbar-width:none}.rtt-jn ul::-webkit-scrollbar{display:none}
.rtt-jn li{position:relative;margin:0!important;padding:0!important;flex:0 0 auto}.rtt-jn li::before{content:none!important}
.rtt-jn a{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border-radius:999px;background:#fff;border:1.5px solid #e2d3c0;color:#2b2622!important;text-decoration:none!important;font:800 14px/1 "Nunito",sans-serif;white-space:nowrap}
.rtt-jn a:hover{border-color:#b8322a}
.rtt-post .rtt-st .rtt-st__h,.rtt-post .rtt-ex .rtt-ex__h,.rtt-post .rtt-md .rtt-md__h,.rtt-post .rtt-rp__tix h2{font:600 clamp(22px,3.4vw,26px)/1.2 "Fraunces",Georgia,serif!important;color:#2b2622!important;letter-spacing:0}
[id^="tr-"]{scroll-margin-top:96px}
.rtt-st,.rtt-jn,.rtt-ex{min-width:0;max-width:100%}@media (max-width:599px){.rtt-st__l{display:flex!important;overflow-x:auto;min-width:0;max-width:calc(100% + 20px);scroll-snap-type:x mandatory;gap:12px!important;margin:0 -20px 10px 0!important;padding:2px 20px 10px 0!important;scrollbar-width:none}.rtt-st__l::-webkit-scrollbar{display:none}.rtt-st__c{flex:0 0 84%;scroll-snap-align:start}.rtt-st__img{height:130px}.rtt-st__swipe{display:block!important}}
.rtt-st__swipe{display:none;margin:-4px 0 10px!important;font:700 13px/1.4 "Nunito",sans-serif!important;color:#6b5d52}
@media (max-width:760px){.rtt-post .rtt-wk__bc{font-size:13px!important}.rtt-post .rtt-wk__bc>span[aria-current],.rtt-post .rtt-wk__bc>span[aria-hidden]:has(+span[aria-current]){position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important}.rtt-post .rtt-wk__bc>a,.rtt-post .rtt-wk__bc>span{min-height:28px}}
.rtt-rh{position:relative;margin:4px 0 16px!important;padding:0!important}.rtt-rh__share{position:absolute;top:12px;right:12px;z-index:2;display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border:0;border-radius:999px;background:rgba(255,255,255,.95);color:#2b2622;cursor:pointer;font:800 14px/1 "Nunito",sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.2)}
.rtt-rh__btn{all:unset;box-sizing:border-box;display:block;width:100%;cursor:zoom-in;position:relative;border-radius:22px;overflow:hidden;background:#e9e1d6;aspect-ratio:2/1;box-shadow:0 14px 34px rgba(43,38,34,.18)}
.rtt-rh__btn:focus-visible{outline:3px solid #b8322a;outline-offset:3px}
.rtt-rh__img{display:block;width:100%;height:100%;object-fit:cover}
.rtt-rh__btn::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(0,0,0,.45));pointer-events:none}
.rtt-rh__n{position:absolute;right:12px;bottom:12px;z-index:1;padding:6px 12px;border-radius:99px;background:rgba(255,255,255,.94);color:#2b2622;font:800 13px/1.2 "Nunito",sans-serif}
.rtt-rh__cr{position:absolute;left:12px;bottom:12px;z-index:1;margin:0!important;color:#fff;font:600 12px/1.3 "Nunito",sans-serif!important;text-shadow:0 1px 3px rgba(0,0,0,.5);pointer-events:none}
@media (max-width:760px){.rtt-rh{width:100vw;margin:0 0 14px calc(50% - 50vw)!important}.rtt-rh__btn{border-radius:0;aspect-ratio:4/3;box-shadow:none}}
.rtt-rh--car .rtt-rh__tr{display:flex;gap:10px;margin:0!important;padding:0!important;list-style:none!important;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.rtt-rh--car .rtt-rh__tr::-webkit-scrollbar{display:none}
.rtt-rh--car .rtt-rh__sl{flex:0 0 calc(50% - 5px);margin:0!important;padding:0!important;list-style:none!important;scroll-snap-align:start}.rtt-rh--car .rtt-rh__sl::before,.rtt-rh--car .rtt-rh__sl::marker{content:none!important;display:none!important}
.rtt-rh--car .rtt-rh__btn{aspect-ratio:4/3;border-radius:18px;box-shadow:0 10px 26px rgba(43,38,34,.16)}.rtt-rh--car .rtt-rh__btn:focus-visible{outline-offset:-4px}
.rtt-rh--car .rtt-rh__cr{left:10px;right:10px;bottom:10px;font-size:11.5px!important}
.rtt-rh__ctl{display:flex;align-items:center;gap:8px;margin:10px 0 0}
.rtt-rh__cb,.rtt-rh__all{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:44px;min-height:44px;padding:0 12px;border:1.5px solid #d9cbb8;border-radius:999px;background:#fff;color:#2b2622;font:800 14px/1 "Nunito",sans-serif;cursor:pointer;touch-action:manipulation}
.rtt-rh__all{margin-left:auto;padding:0 16px}
.rtt-rh__cb:focus-visible,.rtt-rh__all:focus-visible{outline:3px solid #b8322a;outline-offset:2px}
.rtt-rh__play .rtt-rh__iy,.rtt-rh__play[data-on="0"] .rtt-rh__ip{display:none}.rtt-rh__play[data-on="0"] .rtt-rh__iy{display:block}
@media (max-width:760px){.rtt-rh--car .rtt-rh__tr{gap:6px;padding:0 10px!important;scroll-padding:0 10px}.rtt-rh--car .rtt-rh__sl{flex-basis:calc(50% - 13px)}.rtt-rh--car .rtt-rh__btn{aspect-ratio:4/5;border-radius:14px;box-shadow:none}.rtt-rh__ctl{padding:0 10px}.rtt-rh__all{padding:0 12px;font-size:13.5px}}
@media (prefers-reduced-motion:reduce){.rtt-rh--car .rtt-rh__tr{scroll-behavior:auto}}
.rtt-hgo{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin:12px 0 14px;padding:12px 12px 12px 16px;border-radius:18px;background:#fff;border:2px solid #f0dcc2;box-shadow:0 6px 18px rgba(59,36,18,.06)}
.rtt-hgo__k{flex:1 1 200px;margin:0!important;font:600 15px/1.45 "Nunito",sans-serif!important;color:#2b2622}.rtt-hgo__k b{font-weight:800;font-size:17px}
.rtt-hgo__few{color:#a3171f;font-weight:800}
a.rtt-hgo__btn{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 26px;border-radius:999px;background:#c8102e;color:#fff!important;text-decoration:none!important;font:800 17px/1.2 "Nunito",sans-serif;box-shadow:0 6px 16px rgba(200,16,46,.28)}
a.rtt-hist{position:relative;display:block;margin:0 0 16px;padding:14px 52px 14px 18px;border-radius:18px;background:#f6f1e8;border:2px solid #e3d3bb;color:#2b2622!important;text-decoration:none!important}
a.rtt-hist:hover{border-color:#2f5d46;background:#f1eadd}a.rtt-hist:focus-visible{outline:3px solid #2f5d46;outline-offset:2px}
.rtt-hist__t{display:block;font:800 17px/1.3 "Nunito",sans-serif;color:#2f5d46;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
.rtt-hist__s{display:block;margin-top:4px;font:600 14.5px/1.45 "Nunito",sans-serif;color:#5f5650}
.rtt-hist__a{position:absolute;right:16px;top:50%;width:26px;height:26px;margin-top:-13px;border-radius:50%;background:#2f5d46}
.rtt-hist__a::after{content:"";position:absolute;left:8px;top:9px;width:7px;height:7px;border-top:2.5px solid #fff;border-right:2.5px solid #fff;transform:rotate(45deg)}
@media (max-width:760px){.rtt-hgo{display:none}.rtt-wk .rtt-ride-tags{margin-bottom:14px!important}}
.rtt-ex{margin:26px 0 12px;padding:20px 18px;border-radius:22px;background:#f6f1e8}.rtt-ex .rtt-ex__h{margin:0 0 4px!important;font:800 22px/1.25 "Nunito",sans-serif!important;color:#2b2622}
.rtt-ex__i{margin:0 0 12px!important;font:500 15px/1.5 "Nunito",sans-serif!important;color:#5f5650}
.rtt-ex__l{list-style:none!important;margin:0!important;padding:0!important;position:relative}
.rtt-ex__s{position:relative;display:flex;gap:14px;margin:0!important;padding:0 0 16px!important}.rtt-ex__s::before{content:none!important}
.rtt-ex__s:not(:last-child)::after{content:"";position:absolute;left:15px;top:34px;bottom:0;width:2px;background:#d9c7ae}
.rtt-ex__dot{flex:0 0 32px;height:32px;border-radius:50%;display:grid;place-items:center;background:#2f5d46;color:#fff;font:800 14px/1 "Nunito",sans-serif}
.rtt-ex__w{margin:4px 0 0!important;font:800 12px/1.3 "Nunito",sans-serif!important;letter-spacing:.08em;text-transform:uppercase;color:#a3171f}
.rtt-ex .rtt-ex__t{margin:2px 0 2px!important;font:800 17px/1.3 "Nunito",sans-serif!important;color:#2b2622}
.rtt-ex__p{margin:0!important;font:500 15px/1.55 "Nunito",sans-serif!important;color:#2b2622}@media (max-width:599px){.rtt-ex{padding:18px 16px}.rtt-ex__p{font-size:14.5px!important;line-height:1.5!important}.rtt-ex__s{gap:12px;padding-bottom:12px!important}}
.rtt-ex__src{margin:4px 0 0!important;font:500 13px/1.5 "Nunito",sans-serif!important;color:#5f5650}.rtt-ex__src a{color:inherit;display:inline-block;padding:4px 0;min-height:24px}
.rtt-st{margin:22px 0 10px}.rtt-st .rtt-st__h{margin:0 0 4px!important;font:800 22px/1.25 "Nunito",sans-serif!important;color:#2b2622}
.rtt-st__note{margin:0 0 12px!important;font:500 14px/1.5 "Nunito",sans-serif!important;color:#5f5650}
.rtt-st__l{list-style:none!important;margin:0 0 10px!important;padding:0!important;display:grid;grid-template-columns:1fr;gap:12px}@media (min-width:600px){.rtt-st__l{grid-template-columns:1fr 1fr}}
.rtt-st__c{position:relative;margin:0!important;padding:0!important;display:flex;flex-direction:column;border-radius:18px;overflow:hidden;background:#fff;border:2px solid #f0dcc2}
.rtt-st__c::before{content:none!important}.rtt-st__c.is-top{border-color:#2f5d46;box-shadow:0 8px 22px rgba(47,93,70,.16)}
.rtt-st__img{display:block;width:100%;height:150px;object-fit:cover}
.rtt-st__ph{height:64px;display:flex;align-items:center;padding:0 16px;background:#f4ede2;color:#6b5d52;font:800 13px/1.2 "Nunito",sans-serif;letter-spacing:.06em;text-transform:uppercase}
.rtt-st__b{display:flex;flex-direction:column;gap:4px;padding:12px 16px 16px;flex:1}.rtt-st__b>:nth-last-child(2){margin-bottom:12px!important}
.rtt-st__badge{align-self:flex-start;margin:0 0 2px!important;padding:3px 10px;border-radius:99px;background:#eaf4ee;color:#24503b;font:800 12px/1.3 "Nunito",sans-serif!important}
.rtt-st .rtt-st__n{margin:0!important;font:800 18px/1.25 "Nunito",sans-serif!important;color:#2b2622}
.rtt-st__cars{margin:0!important;font:600 13px/1.4 "Nunito",sans-serif!important;color:#6b5d52}
.rtt-st__px{margin:4px 0 0!important;font:600 15px/1.4 "Nunito",sans-serif!important;color:#2b2622}.rtt-st__px b{font-weight:800;font-size:17px}
.rtt-st__fam{margin:0!important;font:600 14px/1.4 "Nunito",sans-serif!important;color:#5f5650}.rtt-st__fam b{color:#2b2622}
.rtt-st__who{margin:6px 0 0!important;font:500 15px/1.5 "Nunito",sans-serif!important;color:#2b2622}
.rtt-st__f{margin:2px 0 0!important;padding:0 0 0 18px!important;font:500 14px/1.5 "Nunito",sans-serif;color:#5f5650}.rtt-st__f li{margin:2px 0!important}
.rtt-st__ar{margin-left:8px}a.rtt-st__go{margin-top:auto;align-self:stretch;display:flex;align-items:center;justify-content:center;text-align:center;min-height:46px;padding:6px 16px;border-radius:999px;background:#2b2622;color:#fff!important;text-decoration:none!important;font:800 15px/1.2 "Nunito",sans-serif}
.rtt-st__c.is-top a.rtt-st__go{background:#c8102e}
.rtt-rp__tixgo{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin-top:12px}
a.rtt-rp__tixbtn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 24px;border-radius:999px;background:#2b2622;color:#fff!important;text-decoration:none!important;font:800 16px/1.2 "Nunito",sans-serif}
a.rtt-rp__tixalt{font:700 15px/1.4 "Nunito",sans-serif;color:#2b2622!important;text-decoration:underline!important;text-underline-offset:3px;padding:10px 0}
@media (max-width:640px){a.rtt-rp__tixbtn{flex:1 1 100%}.rtt-rp__tixgo{justify-content:center}}
.rtt-wk a:focus-visible,.rtt-wk button:focus-visible,.rtt-wk summary:focus-visible,.rtt-wk [tabindex]:focus-visible,.rtt-md a:focus-visible,.rtt-md button:focus-visible{outline:3px solid #b8322a!important;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.rtt-wk *,.rtt-md *,.rtt-sb{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
</style>`;
var TR_SB = `<script id="rtt-sb-js">(function(){var B=document.querySelector("[data-sb]");if(!B)return;var PK=document.querySelector("[data-pk]"),PL=PK&&PK.getAttribute("data-sel-label"),PB=B.querySelector("[data-pk-bar]");if(PL&&PB&&PK.getAttribute("data-sel-t"))PB.textContent="Your train: "+PL;var ride=(document.querySelector("[data-ride]")||{getAttribute:function(){return""}}).getAttribute("data-ride");
function adOff(){var h=0,W=innerHeight;[].forEach.call(document.querySelectorAll("[id*=adhesion],[class*=adhesion],[class*=sticky-footer],[id*=sticky-footer]"),function(e){var r=e.getBoundingClientRect();if(r.height>0&&r.height<200&&r.bottom>=W-2)h=Math.max(h,r.height)});var P=document.querySelector(".rpl-bar.is-on");if(P){var q=P.getBoundingClientRect();if(q.height>0&&q.bottom>=W-40)h=Math.max(h,W-q.top-2)}document.documentElement.style.setProperty("--rtt-sb-off",h+"px")}
function upd(){var on=!document.querySelector("dialog[open]")&&innerWidth<=760;if(on){adOff();B.hidden=false}else B.hidden=true;document.documentElement.classList.toggle("rtt-sb-on",on)}
if(window.MutationObserver)[].forEach.call(document.querySelectorAll("dialog"),function(d){new MutationObserver(upd).observe(d,{attributes:true,attributeFilter:["open"]})});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-sb-go],[data-tix-go],[data-tixbox-go],[data-seat-go]");if(a&&!/fareharbor\\.com\\/embeds\\/book\\//.test(a.href||""))try{window.gtag&&gtag("event","train_ticket_click",{ride:ride,from:a.hasAttribute("data-sb-go")?"sticky_bar":a.hasAttribute("data-tix-go")?"hero":a.hasAttribute("data-seat-go")?"seat_card":"tix_box",seat:a.getAttribute("data-seat")||""})}catch(x){}});
document.addEventListener("close",upd,true);addEventListener("resize",upd);setInterval(function(){if(!B.hidden)adOff()},3000);upd()})();</script>`;
// ---------- ride photos and video (Dec 7 2026) ----------
// Matt: photos and video from the railroad on its ride page, credited to the railroad, a modal that opens on a photo
// with a "Get tickets now" button, built for phones first. A story's "media" (tools/trains/stories/<state>.json) lists
// photos kept in tools/trains/media (<file>-640 and -1280, .webp and .jpg) and one Facebook video. The photo files are
// served from this repo at /christmas-train-rides/photos/<file> and kept at the edge for 30 days. The video loads only
// when tapped, so the page stays fast.
var TR_MEDIA_RAW = "https://raw.githubusercontent.com/stridematt/sitemaps/main/tools/trains/media/";
var TR_MEDIA_RE = /^\/christmas-train-rides\/photos\/([a-z0-9-]+-(?:640|[7-9]\d\d|1[0-2]\d\d)\.(?:jpg|webp))$/;
function trMediaBig(x) { return x && x.max ? x.max : 1280; }
// A photo file name is never reused for a different picture: R2 keeps the first copy it was given and the edge and
// browsers keep it for 30 days (immutable). A changed photo gets a new name (Dec 7 2026: round 2 reused round 1's
// <ride>-<n> names, so pages showed round 1's pictures under round 2's alt text; every name moved to <ride>-v2-<n>).
// Dec 7 2026 (Matt): the photos live in R2 (rally-event-images, under trains/), the bucket that holds the site's
// event images. A photo not in R2 yet is read once from this repo and copied in, so adding a photo is still one PR.
async function trMediaFile(request, ctx, name, env) {
  const key = new Request(TR_SITE + TR_HUB + "/photos/" + name), r2 = env && env.TR_PHOTOS, rk = "trains/" + name;
  const type = name.endsWith(".webp") ? "image/webp" : "image/jpeg";
  try { const hit = await caches.default.match(key); if (hit) return hit; } catch (e) { }
  let body = null, from = "r2";
  if (r2) { try { const o = await r2.get(rk); if (o) body = await o.arrayBuffer(); } catch (e) { } }
  // Dec 14 2026 (PageSpeed: phones were sent the 1280 hero for an 811 pixel slot): a 960 copy is made once from the
  // 1280 file with the Images binding and kept in R2. If that fails, the 1280 file is served, so the photo never breaks.
  const m960 = !body && /^(.+)-960\.(webp|jpg)$/.exec(name);
  if (m960) {
    const src = await trMediaFile(request, ctx, `${m960[1]}-1280.${m960[2]}`, env);
    if (!src.ok) return src;
    const raw = await src.arrayBuffer();
    try {
      if (!env || !env.IMAGES) throw new Error("no images binding");
      const out = await env.IMAGES.input(new Response(raw).body).transform({ width: 960, fit: "scale-down" }).output({ format: type, quality: 78 });
      const buf = await out.response().arrayBuffer();
      if (!buf || buf.byteLength < 500) throw new Error("empty");
      body = buf; from = "made";
      if (r2) ctx.waitUntil(r2.put(rk, body, { httpMetadata: { contentType: type, cacheControl: "public, max-age=2592000, immutable" } }).catch(() => { }));
    } catch (e) {
      return new Response(raw, { headers: { "content-type": type, "cache-control": "public, max-age=3600", "x-rtt-trains": "photo-1280-fallback" } });
    }
  }
  if (!body) {
    const r = await fetch(TR_MEDIA_RAW + name, { cf: { cacheTtl: 2592000, cacheEverything: true } });
    if (!r.ok) return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
    body = await r.arrayBuffer(); from = "repo";
    if (r2) ctx.waitUntil(r2.put(rk, body, { httpMetadata: { contentType: type, cacheControl: "public, max-age=2592000, immutable" } }).catch(() => { }));
  }
  const res = new Response(body, { headers: { "content-type": type, "cache-control": "public, max-age=2592000, immutable", "x-rtt-trains": "photo-" + from } });
  ctx.waitUntil(caches.default.put(key, res.clone()).catch(() => { }));
  return res;
}
// Dec 7 2026 (Matt: "no photos show after the first one ... make sure all are in R2"): every file a ride's page can ask
// for (gallery, viewer, seat cards, share image, video poster), so they can be copied into R2 ahead of the first visit
function trRideMediaFiles(t) {
  const m = t && t.story && t.story.media; if (!m) return [];
  const out = new Set(), add = (f, w) => { out.add(`${f}-${w}.jpg`); out.add(`${f}-${w}.webp`); };
  for (const x of m.photos || []) { add(x.file, 640); add(x.file, trMediaBig(x)); }
  for (const c of (t.story.seats && t.story.seats.cards) || []) if (c.photo) add(c.photo, 640);
  if (m.video && m.video.poster) { add(m.video.poster, 640); add(m.video.poster, 1280); }
  if (m.social) out.add(`${m.social}-1200.jpg`);
  return [...out];
}
// copies any of a ride's photo files that R2 does not have yet from the repo; returns what it found and did
async function trWarmRide(env, t) {
  const r2 = env && env.TR_PHOTOS, res = { ride: t.id, files: 0, inR2: 0, copied: 0, missing: [] };
  if (!r2) return { ...res, error: "no R2 binding" };
  const files = trRideMediaFiles(t); res.files = files.length;
  for (const name of files) {
    try {
      if (await r2.head("trains/" + name)) { res.inR2++; continue; }
      const r = await fetch(TR_MEDIA_RAW + name, { cf: { cacheTtl: 2592000, cacheEverything: true } });
      if (!r.ok) { res.missing.push(name + " " + r.status); continue; }
      const type = name.endsWith(".webp") ? "image/webp" : "image/jpeg";
      await r2.put("trains/" + name, await r.arrayBuffer(), { httpMetadata: { contentType: type, cacheControl: "public, max-age=2592000, immutable" } });
      res.copied++;
    } catch (e) { res.missing.push(name + " " + String(e && e.message || e).slice(0, 60)); }
  }
  return res;
}
function trMediaUrl(file, w, ext) { return `${TR_HUB}/photos/${file}-${w}.${ext}`; }
function trFbEmbed(url) { return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=267&t=0`; }
// a railroad's own YouTube video plays from the no-cookie host; the id is the 11 characters YouTube gives each video
function trYtId(v) { return v && /^[\w-]{11}$/.test(v.yt || "") ? v.yt : ""; }
function trVidEmbed(v) { const y = trYtId(v); return y ? `https://www.youtube-nocookie.com/embed/${y}?rel=0&playsinline=1` : v && v.fb ? trFbEmbed(v.fb) : ""; }
function trVidUrl(v) { const y = trYtId(v); return y ? `https://www.youtube.com/watch?v=${y}` : v && v.fb || ""; }
// the ImageObjects for the page's structured data, credited to the railroad
function trMediaLd(m, t) {
  if (!m || !m.photos || !m.photos.length) return [];
  // Dec 8 2026: a credit link that is a FareHarbor booking page is not the railroad's site (and is not a referral link),
  // so it stays out of the schema (the commission check flagged Calera's)
  const org = { "@type": "Organization", ...(t ? { "@id": trRailroadId(t) } : {}), name: m.credit, ...(m.credit_url && !/fareharbor\.com/i.test(m.credit_url) ? { url: m.credit_url } : {}) };
  return m.photos.map((x) => { const b = trMediaBig(x), u = TR_SITE + trMediaUrl(x.file, b, "jpg");
    return { "@type": "ImageObject", "@id": TR_SITE + TR_HUB + "/photos/" + x.file + "#image", url: u, contentUrl: u, thumbnailUrl: TR_SITE + trMediaUrl(x.file, 640, "jpg"), encodingFormat: "image/jpeg", width: b, height: Math.round(b * x.h / x.w),
      name: x.alt, caption: x.cap || x.alt, description: x.alt, inLanguage: "en-US", creditText: trPhCredit(x, m.credit), creator: x.by ? { "@type": "Person", name: x.by } : org, copyrightHolder: x.by ? { "@type": "Person", name: x.by } : org, copyrightNotice: "Photo: " + trPhCredit(x, m.credit), isFamilyFriendly: true }; });
}
// the railroad's video, for the page's structured data (Google needs the upload date, so a video without one is left out)
function trVideoLd(m, t, url) {
  const v = m && m.video; if (!v || !trVidEmbed(v) || !v.posted) return null;
  const org = { "@id": trRailroadId(t) }, poster = (m.photos || []).find((x) => x.file === v.poster);
  return { "@type": "VideoObject", "@id": url + "#video", name: v.title || trShortName(t), description: v.desc || v.title, uploadDate: v.posted, ...(v.duration ? { duration: v.duration } : {}),
    thumbnailUrl: v.poster ? [TR_SITE + trMediaUrl(v.poster, poster ? trMediaBig(poster) : 1280, "jpg"), TR_SITE + trMediaUrl(v.poster, 640, "jpg")] : undefined,
    embedUrl: trVidEmbed(v), url: trVidUrl(v), inLanguage: "en-US", isFamilyFriendly: true, creator: org, publisher: org, about: { "@id": url + "#event" }, contentLocation: { "@id": url + "#station" } };
}
function trMediaHtml(t, m, st) {
  if (!m || (!(m.photos || []).length && !m.video)) return "";
  const ph = m.photos || [], cr = m.credit || t.railroad, crA = m.credit_url ? `<a href="${trEsc(m.credit_url)}" target="_blank" rel="noopener">${trEsc(cr)}<span class="rtt-tr-sr"> (opens in a new tab)</span></a>` : trEsc(cr);
  const off = t.status === "postponed" || t.status === "cancelled", book = !off && t.book;
  const pic = (x, w, sizes, cls, lazy) => `<picture><source type="image/webp" srcset="${trMediaUrl(x.file, 640, "webp")} 640w, ${trMediaUrl(x.file, trMediaBig(x), "webp")} ${trMediaBig(x)}w" sizes="${sizes}"><img class="${cls}" src="${trMediaUrl(x.file, w, "jpg")}" srcset="${trMediaUrl(x.file, 640, "jpg")} 640w, ${trMediaUrl(x.file, trMediaBig(x), "jpg")} ${trMediaBig(x)}w" sizes="${sizes}" width="${w}" height="${Math.round(w * x.h / x.w)}" alt="${trEsc(x.alt)}"${lazy ? ' loading="lazy"' : ""} decoding="async"></picture>`;
  const v = m.video && trVidEmbed(m.video) ? `<div class="rtt-md__it rtt-md__vid" role="listitem"><button type="button" class="rtt-md__play" data-md-video="${trEsc(trVidEmbed(m.video))}" aria-label="Play the video: ${trEsc(m.video.title || "the train")}, from ${trEsc(cr)} on ${trYtId(m.video) ? "YouTube" : "Facebook"}">${m.video.poster ? pic({ file: m.video.poster, w: 16, h: 9, alt: "" }, 640, "(max-width:640px) 130px, 160px", "rtt-md__poster", true) : ""}<span class="rtt-md__pb" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><span class="rtt-md__vt">${trEsc(m.video.title || "Video")}${m.video.mins ? ` <b>${trEsc(m.video.mins)}</b>` : ""}</span></button></div>` : "";
  const items = ph.map((x, i) => `<figure class="rtt-md__it rtt-md__ph" role="listitem" style="--ar:${x.w}/${x.h}"><button type="button" data-md-i="${i}" aria-label="Open photo ${i + 1} of ${ph.length}: ${trEsc(x.alt)}">${pic(x, 640, "(max-width:640px) 200px, 340px", "rtt-md__img", i > 0)}</button><figcaption>Photo: ${trEsc(trPhCredit(x, cr))}</figcaption></figure>`).join("");
  const cta = book ? `<a class="rtt-md__go" href="${trEsc(t.book)}" target="_blank" rel="${trRel(t)}" data-md-go>${st && st.k === "sold" ? "Check for returned seats" : "Get tickets now"}<span class="rtt-tr-sr"> (opens in a new tab)</span></a>${t.fhdn ? `<p class="rtt-md__aff">Sold by ${trEsc(t.railroad)} through FareHarbor. Rally may earn a commission at no cost to you.</p>` : ""}` : "";
  const dlg = ph.length ? `<dialog class="rtt-md__dlg" aria-label="Photos of ${trEsc(trShortName(t))}"><div class="rtt-md__bar"><span class="rtt-md__n" aria-live="polite"></span><button type="button" class="rtt-md__x" data-md-x aria-label="Close photos"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button></div><div class="rtt-md__stage">${ph.length > 1 ? `<button type="button" class="rtt-md__nav rtt-md__prev" data-md-step="-1" aria-label="Previous photo"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>` : ""}<picture><source type="image/webp" data-md-src><img class="rtt-md__big" alt="" data-md-img></picture>${ph.length > 1 ? `<button type="button" class="rtt-md__nav rtt-md__next" data-md-step="1" aria-label="Next photo"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>` : ""}</div><div class="rtt-md__foot"><p class="rtt-md__cap" data-md-cap></p><p class="rtt-md__crd">Photo: ${crA}</p>${cta}</div></dialog>` : "";
  const data = ph.map((x) => [x.file, x.cap || x.alt, x.alt, trMediaBig(x)]);
  return `${TR_MD_CSS}<section class="rtt-md" aria-labelledby="tr-md" data-tr-md data-ride="${trEsc(t.id)}"><h2 class="rtt-md__h" id="tr-md">See the train</h2><div class="rtt-md__row" role="list">${v}${items}</div><p class="rtt-md__cr">${m.video && ph.length ? "Photos and video" : ph.length ? "Photos" : "Video"}: ${crA}</p>${dlg}<script type="application/json" data-md-data>${JSON.stringify(data).replace(/</g, "\\u003c")}</script></section>${TR_MD_JS}`;
}
var TR_MD_CSS = `<style id="rtt-gal-css">
.rtt-md{margin:18px 0 8px}.rtt-md__h{margin:0 0 10px!important;font:800 21px/1.25 'Nunito',sans-serif!important;color:#2b2622}
.rtt-md__row{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding:2px 2px 8px;margin:0 -2px;scrollbar-width:thin}
.rtt-md__it{flex:0 0 auto;margin:0!important;scroll-snap-align:start;height:220px;position:relative}
.rtt-md__ph{aspect-ratio:var(--ar)}.rtt-md__vid{aspect-ratio:9/16}
.rtt-md__it>button,.rtt-md__play{all:unset;box-sizing:border-box;display:block;width:100%;height:100%;cursor:pointer;border-radius:14px;overflow:hidden;position:relative;background:#e9e1d6}
.rtt-md__it>button:focus-visible{outline:3px solid #b8322a;outline-offset:2px}
.rtt-md__it img{display:block;width:100%;height:100%;object-fit:cover}
.rtt-md__ph figcaption{position:absolute;left:8px;bottom:8px;margin:0;padding:3px 8px;border-radius:99px;background:rgba(20,16,14,.62);color:#fff;font:600 11px/1.3 'Nunito',sans-serif;pointer-events:none}
.rtt-md__play::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))}
.rtt-md__pb{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);z-index:1;width:56px;height:56px;border-radius:50%;background:#b8322a;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.3)}
.rtt-md__vt{position:absolute;left:10px;right:10px;bottom:10px;z-index:1;color:#fff;font:800 14px/1.3 'Nunito',sans-serif}.rtt-md__vt b{display:block;font-weight:600;font-size:12px;opacity:.9}
.rtt-md__vid iframe{display:block;width:100%;height:100%;border:0;border-radius:14px;background:#000}
.rtt-md__cr{margin:4px 0 0!important;font:500 13px/1.5 'Nunito',sans-serif!important;color:#6b625b}.rtt-md__cr a{color:inherit;text-decoration:underline;display:inline-block;padding:4px 0;min-height:24px}
@media(min-width:768px){.rtt-md__it{height:260px}}
.rtt-md__dlg{position:fixed;inset:0;top:0;left:0;box-sizing:border-box;width:100%;max-width:100%;height:100%;max-height:100%;margin:0;padding:0;border:0;background:#141010;color:#fff;overscroll-behavior:contain}
.rtt-md__dlg[open]{display:flex;flex-direction:column}.rtt-md__dlg::backdrop{background:rgba(10,8,7,.9)}
.rtt-md__bar{display:flex!important;align-items:center;justify-content:space-between;box-sizing:border-box;width:100%;margin:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;padding:max(14px,env(safe-area-inset-top)) 12px 6px 16px!important;min-height:64px}
.rtt-md__n{color:#fff!important;opacity:1!important}
.rtt-md__n{font:700 14px/1 'Nunito',sans-serif}
.rtt-md__x,.rtt-md__nav{all:unset;box-sizing:border-box;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff;background:rgba(255,255,255,.12)}
.rtt-md__x:focus-visible,.rtt-md__nav:focus-visible{outline:3px solid #f3c969}
.rtt-md__stage{flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;gap:8px;padding:0 8px;touch-action:pan-y}
.rtt-md__stage picture{flex:1 1 auto;min-width:0;height:100%;display:flex;align-items:center;justify-content:center}
.rtt-md__big{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;border-radius:8px}
.rtt-md__nav{flex:0 0 44px}@media(max-width:640px){.rtt-md__nav{position:absolute;top:50%;transform:translateY(-50%);z-index:2;background:rgba(0,0,0,.45)}.rtt-md__prev{left:6px}.rtt-md__next{right:6px}.rtt-md__stage{position:relative;padding:0}}
.rtt-md__foot{padding:12px 16px max(14px,env(safe-area-inset-bottom));max-width:720px;width:100%;margin:0 auto;box-sizing:border-box}
.rtt-md__cap{margin:0 0 4px!important;font:600 16px/1.45 'Nunito',sans-serif!important;color:#fff}
.rtt-md__crd{margin:0 0 12px!important;font:500 13px/1.4 'Nunito',sans-serif!important;color:#d8cfc6}.rtt-md__crd a{color:inherit}
.rtt-md__go{display:block;text-align:center;padding:15px 18px;border-radius:999px;background:#b8322a;color:#fff!important;text-decoration:none!important;font:800 18px/1.2 'Nunito',sans-serif;box-shadow:0 6px 18px rgba(184,50,42,.4)}
.rtt-md__go:active{transform:translateY(1px)}
.rtt-md__aff{margin:8px 0 0!important;text-align:center;font:500 12px/1.4 'Nunito',sans-serif!important;color:#b8aea4}
html.rtt-md-lock{overflow:hidden}
</style>`;
var TR_MD_JS = `<script id="rtt-md-js">(function(){if(window.__rttMd)return;window.__rttMd=1;
function q(r,s){return r.querySelector(s)}
document.addEventListener("click",function(e){var p=e.target.closest&&e.target.closest("[data-md-video]");if(!p)return;var f=document.createElement("iframe");f.src=p.getAttribute("data-md-video")+"&autoplay=1";f.title=p.getAttribute("aria-label").replace(/^Play the video: /,"");f.allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share";f.allowFullscreen=true;f.loading="lazy";p.parentNode.replaceChild(f,p);var S=f.closest("[data-tr-md]");try{window.gtag&&gtag("event","train_video_play",{ride:S&&S.getAttribute("data-ride")})}catch(x){}});
document.addEventListener("click",function(e){var h=e.target.closest&&e.target.closest("[data-md-hero]");if(!h)return;var S=document.querySelector("[data-tr-md]");if(S&&S.__mdOpen){S.__mdOpen(+(h.getAttribute("data-md-hero")||0)||0)}else if(S){S.scrollIntoView({behavior:"smooth"})}});
document.querySelectorAll("[data-tr-md]").forEach(function(S){var D=q(S,"dialog"),J;if(!D)return;try{J=JSON.parse(q(S,"[data-md-data]").textContent)}catch(x){return}
var i=0,img=q(D,"[data-md-img]"),src=q(D,"[data-md-src]"),cap=q(D,"[data-md-cap]"),n=q(D,".rtt-md__n"),base="/christmas-train-rides/photos/",ride=S.getAttribute("data-ride");
function show(k){i=(k+J.length)%J.length;var f=J[i][0];src.srcset=base+f+"-"+(J[i][3]||1280)+".webp";img.src=base+f+"-"+(J[i][3]||1280)+".jpg";img.alt=J[i][2];cap.textContent=J[i][1];n.textContent=(i+1)+" of "+J.length;D.querySelectorAll(".rtt-md__nav").forEach(function(b){b.hidden=J.length<2})}
function open(k){show(k);if(D.showModal){D.showModal();document.documentElement.classList.add("rtt-md-lock")}else{window.open(base+J[i][0]+"-"+(J[i][3]||1280)+".jpg","_blank")}try{window.gtag&&gtag("event","train_photo_open",{ride:ride,photo:i+1})}catch(x){}}
S.__mdOpen=open;function close(){if(D.open)D.close()}
D.addEventListener("close",function(){document.documentElement.classList.remove("rtt-md-lock")});
S.addEventListener("click",function(e){var b=e.target.closest("[data-md-i]");if(b){open(+b.getAttribute("data-md-i"));return}
if(e.target.closest("[data-md-x]")){close();return}var st=e.target.closest("[data-md-step]");if(st){show(i+(+st.getAttribute("data-md-step")));return}
var g=e.target.closest("[data-md-go]");if(g){if(!/fareharbor\\.com\\/embeds\\/book\\//.test(g.href||""))try{window.gtag&&gtag("event","train_ticket_click",{ride:ride,from:"photo_modal",photo:i+1})}catch(x){}return}
if(e.target===D)close()});
D.addEventListener("keydown",function(e){if(e.key==="ArrowRight")show(i+1);else if(e.key==="ArrowLeft")show(i-1)});
var sx=null,sy=0;D.addEventListener("touchstart",function(e){if(e.touches.length===1){sx=e.touches[0].clientX;sy=e.touches[0].clientY}},{passive:true});
D.addEventListener("touchend",function(e){if(sx==null)return;var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;sx=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))show(i+(dx<0?1:-1))},{passive:true})})})();</script>`;
function trRidePage(guideHtml, t, T, day, deps, img, out) {
  // Dec 9 2026: a ride with a museum-page name (MUSEUM_XMAS `names`, River Fox) uses it here too: H1, title, description
  const url = TR_SITE + t.page, sn = trStateName(t), nm = (TR_XNAMES[t.id] || "").replace(/^the /, "") || trShortName(t), st = trStatus(t, day), nmB = trBodyName(t);
  // more rides: the rest of the state first, nearest first (Matt: an Alabama page lists Alabama trains); a state with
  // fewer than two other rides falls back to the nearest rides across state lines
  const sisIds = new Set(trSisters(t, T).map((x) => x.id));
  const inState = (T.byState.get(t.state) || []).filter((x) => x !== t && x.page !== t.page && !sisIds.has(x.id)).map((x) => [x, trMiles(t, x)]).sort((a, b) => a[1] - b[1]).slice(0, 4);
  const sameState = inState.length >= 2;
  const near = sameState ? inState : T.uniq.filter((x) => x !== t && x.lat != null).map((x) => [x, trMiles(t, x)]).filter(([, d]) => d < 200).sort((a, b) => a[1] - b[1]).slice(0, 3);
  const runs = t.exact && t.dates ? t.dates.filter((d) => d >= day) : [];
  const off = t.status === "postponed" || t.status === "cancelled";
  const tail = off ? ` ${TR_YEAR}: ${t.status === "postponed" ? "Postponed" : "Cancelled"}` : ` ${TR_YEAR}: Dates & Tickets`;
  const titles = !off ? trTitleOpts(nm, t) : [`${nm} ${t.town ? t.town + " " : ""}${TR_YEAR}: ${t.status === "postponed" ? "Postponed" : "Cancelled"}`, `${nm}${tail}`, `${nm}${tail}`, `${trClip(nm.replace(/\s+at\s+.*$/i, ""), 65 - tail.length)}${tail}`];
  let title = titles.find((x) => x.length <= 65) || titles[titles.length - 1];
  // Dec 3 2026: lead with the town search pattern, then what a searcher needs today (next train, seats, price)
  const dTown = String(t.town || "").split(" to ")[0], dLead = t.licensed && dTown ? `The Polar Express in ${dTown}, ${t.st}` : dTown && nm.toLowerCase().includes(dTown.toLowerCase()) ? `${nm}, ${t.st}` : `${nm} in ${t.town}, ${t.st}`;
  const dNext = trDeps(t).map(([d]) => d).find((d) => d >= day), dCs = trCmpState(t, day);
  const dNow = dCs[2] === "ended" ? `Over for ${TR_YEAR}` : [dNext && t.exact && new Set(trDeps(t).map(([d]) => d)).size > 1 ? `next train ${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][trWd(dNext)]} ${trMonDay(dNext).replace(/^(\w{3})\w+/, "$1")}` : "", dCs[2] === "sold" ? "sold out" : dCs[2] === "few" ? "few seats left" : ""].filter(Boolean).join(", ");
  const dPrice = trPrice(t) ? trPrice(t).replace(/^(\w)/, (m) => m.toLowerCase()) : "";
  const descs = off && t.status_note ? [`${dLead}: ${t.status_note} What it is like, and other Christmas trains near ${t.town}.`, `${dLead}: ${t.status_note} Other Christmas trains near ${dTown || t.town}.`, `${dLead}: ${t.status_note}`] : [
    `${dLead}, ${TR_YEAR}: ${trSpan(t) || "dates"}${dNow ? ` (${dNow})` : ""}${dPrice ? `, ${dPrice}` : ""}. ${t.santa ? (t.santa_visit ? "Santa visit. " : "Santa on board. ") : ""}Times, tickets and what to know for families.`,
    `${dLead}, ${TR_YEAR}: ${trSpan(t) || "dates"}${dNow ? ` (${dNow})` : ""}${dPrice ? `, ${dPrice}` : ""}. Times, tickets and tips for families.`,
    `${dLead}, ${TR_YEAR}: ${trSpan(t) || "dates"}${dNow ? ` (${dNow})` : ""}. Times, tickets and tips for families.`,
    `${nm} in ${t.town}, ${t.st}: ${trSpan(t)}${dPrice ? `, ${dPrice}` : ""}. Dates, tickets and tips for families.`];
  let desc = descs.find((x) => x.length <= 160) || trClip(descs[descs.length - 1], 158);
  const [own, moved] = trStoryOwn(t, T), sisHtml = trSisterHtml(t, T, day, moved);
  // Dec 7 2026: a ride's story can set its own search title and description lead, written from its Search Console
  // queries. The dates, next train, seats and price still come from the live data
  if (!off && own && own.seo) {
    const so = own.seo, fp = trFromPrice(t), from = t.free ? "free" : fp ? `from ${trMoney(fp)}` : "";
    const tt = (so.titles || []).map((x) => x.replace("{year}", TR_YEAR).replace("{from}", from ? from[0].toUpperCase() + from.slice(1) : "").replace(/[:\s]+$/, "")).filter((x) => x.length <= 60 && !/[{}]/.test(x));
    if (tt.length) title = tt[0];
    if (so.lead) {
      const span = trSpan(t), nLeft = so.count ? new Set(trDeps(t).filter(([d]) => d >= day).map(([d]) => d)).size : 0, tail = (n) => `${nLeft ? ` ${trPlural(nLeft, so.count)} left,` : ""}${span ? ` ${span}${/\d{4}$/.test(span) ? "" : `, ${TR_YEAR}`}` : ` ${TR_YEAR}`}${n && dNow ? ` (${dNow})` : ""}${from ? `, ${from}` : ""}.`;
      const dd = [so.lead + tail(1), so.lead + tail(0)].find((x) => x.length <= 158);
      if (dd) desc = dd;
    }
  }
  const faq0 = own && own.qa && own.qa.length ? own.qa : trFaq(t, day);
  // Dec 4 2026: the tickets and prices answer leads the page and the questions, in the words people search
  const tix = off ? null : trTixQa(t, day);
  const faq = tix && !faq0.some(([q]) => /how much|price|cost|tickets? (?:cost|are)/i.test(q)) ? [tix, ...faq0] : faq0;
  const facts = [["Railroad", t.railroad_url ? `<a href="${trEsc(t.railroad_url)}" target="_blank" rel="${t.fhdn ? trRel(t) : "noopener"}"${t.fhdn ? ` data-ride="${trEsc(t.id)}" data-buy-go="railroad_name"` : ""}>${trEsc(t.railroad)}<span class="rtt-tr-sr"> (opens in a new tab)</span></a>` : trEsc(t.railroad)], ["Boards at", trEsc(t.station)], ["Season", trEsc(t.season)], ["Ride length", trEsc(t.length)],
    ["Price", trEsc(t.price)], ["Tickets", trEsc(t.tickets)], ["Best ages", trEsc(t.best_ages)], ["What's included", trEsc(t.included)]].filter((x) => x[1]);
  const left = trDeps(t).filter(([d]) => d >= day);
  // every remaining departure, grouped by day, matching the subEvents in the schema
  const byDay = new Map(); for (const [d, hm, sold] of left) { if (!byDay.has(d)) byDay.set(d, { ts: [], full: [], sold: true }); const o = byDay.get(d); o.sold = o.sold && sold; if (hm) { o.ts.push(hm); if (sold) o.full.push(hm); } }
  // an aged check (trAge): days and departures that were full stay bookable, marked with the day they were full
  for (const [d, o] of byDay) { o.was = (t.was_full || []).includes(d); o.wasT = o.was ? [] : ((t.was_full_times || {})[d] || []); }
  // the same times every day: say them once, above the calendar, instead of on every day
  const tsKeys = [...byDay.values()].map((o) => o.ts.join(",")), sameTs = byDay.size > 1 && tsKeys[0] && tsKeys.every((k) => k === tsKeys[0]) ? byDay.values().next().value.ts : null;
  const cal = runs.length ? `<h2 class="rtt-wk__h2" id="tr-dates">Every ${TR_YEAR} departure <span>${t.day_noun ? "" : left.filter((x) => x[1]).length ? trPlural(left.length, "departure") + " on " : ""}${trPlural(runs.length, t.day_noun || "day")} left</span></h2>${sameTs ? `<p class="rtt-wk__a">Departures every running day: ${sameTs.map(trTime).join(", ")}.</p>` : ""}<div class="rtt-tr__cal">${[...byDay.entries()].slice(0, 60).map(([d, o]) => `<span class="rtt-tr__day${d === day ? " is-today" : ""}${o.sold ? " is-sold" : ""}">${trDateShort(d)}<i>${WDN[trWd(d)].slice(0, 3)}${o.sold ? " · sold out" : o.was ? ` · full ${trDateShort(t.stale)}` : ""}</i>${o.ts.length && !sameTs ? `<em>${o.ts.map(trTime).join(" · ")}</em>` : ""}</span>`).join("")}</div>${byDay.size > 60 ? `<p class="rtt-tr__note">Plus ${trPlural(byDay.size - 60, "more day")} through ${trDateShort(t.end)}.</p>` : ""}` : "";
  const tiers = (t.tiers || []).filter((x) => x[1] != null);
  const pick = runs.length && t.book ? trPicker(t, byDay, day, tiers, st) : "";
  const prices = tiers.length ? `<h2 class="rtt-wk__h2" id="tr-prices">${TR_YEAR} ticket prices</h2><table class="rtt-tr__px"><thead><tr><th scope="col">Ticket</th><th scope="col">Price</th></tr></thead><tbody>${tiers.map(([l, pr, n]) => `<tr><th scope="row">${trEsc(l)}${n ? `<small>${trEsc(n)}</small>` : ""}</th><td>${+pr === 0 ? "Free" : "$" + (+pr % 1 ? (+pr).toFixed(2) : +pr)}</td></tr>`).join("")}</tbody></table>${t.fee_note ? `<p class="rtt-tr__note">${trEsc(t.fee_note)}</p>` : ""}` : "";
  const order = trStateOrder(t, T), oi = order.indexOf(t), prev = oi > 0 ? order[oi - 1] : order[order.length - 1], next = oi >= 0 && oi < order.length - 1 ? order[oi + 1] : order[0];
  const bcM = trRideMetro(t, T);
  const wkN = (T.byState.get(t.state) || []).filter((x) => trRunsOn(x, trWeekend(day)).length).length;
  const body = `${trPageCss(deps)}${TR_CSS}${TR_RTAP_CSS}${TR_GL_CSS}${TR_RP_CSS}${TR_SIS_CSS}${TR_SB_CSS}<div class="rtt-post"><div class="rtt-ag rtt-wk" data-tr-ride="${trEsc(t.id)}">
<nav class="rtt-wk__bc" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="${TR_HUB}">Christmas Train Rides</a><span aria-hidden="true">/</span><a href="${trGuideUrl(t.state)}">${trEsc(sn)}</a><span aria-hidden="true">/</span>${bcM ? `<a href="${trMetroUrl(bcM)}">Near ${trEsc(trMetroTitleName(bcM))}</a><span aria-hidden="true">/</span>` : ""}<span aria-current="page">${trEsc(nm)}</span>${wkN ? `<a class="rtt-wk__wk" href="${trWkUrl(t.state)}">${trPlural(wkN, "train")} this weekend in ${trEsc(sn)}</a>` : ""}</nav>
${trRideHero(t, own && own.media)}<h1 class="rtt-wk__h1">${trEsc(nm)}${t.town ? ` in ${trEsc(t.town)}, ${t.st}` : ""} (${TR_YEAR})</h1>${off ? `<p class="rtt-tr__off" role="note" style="margin:12px 0 4px;padding:14px 16px;border-radius:14px;background:#f1e4e2;color:#6e241d;font:600 16px/1.5 'Nunito',sans-serif"><b>${t.status === "postponed" ? "Postponed" : "Cancelled"} for ${TR_YEAR}.</b> ${trEsc(t.status_note || "")}${t.status_source ? ` <a href="${trEsc(t.status_source)}" target="_blank" rel="noopener" style="color:#6e241d">See the operator's notice<span class="rtt-tr-sr"> (opens in a new tab)</span></a>` : ""}</p>` : ""}
<div class="rtt-ride-tags">${trTags(t, day)}</div>${off ? "" : trHeroGo(t, day, st)}${trHistGo(t)}${off ? "" : trShareBox(t, day)}
<p class="rtt-ag__sum">${trEsc(trLede(t))}</p>
<p class="rtt-rp__by"><img src="${TR_SEAL_SM}" alt="" width="40" height="40" loading="lazy"><span>${trByline(t, nmB)}</span></p>
${off ? "" : trJumpNav(t, own, { tix: !!tix, pick: !!pick, faq: faq.length })}${off ? "" : trTixBox(t, day, tix, { st, pick: !!pick })}${pick}${off ? "" : trEmailBox(t, day)}${off ? "" : trSeatsHtml(t, own && own.seats, st)}${trExpectHtml(own && own.expect, t)}${trMediaHtml(t, own && own.media, st)}${pick || off ? "" : `<a class="rtt-tr__book" href="${trEsc(t.book || t.railroad_url || "#")}" target="_blank" rel="${trRel(t)}" data-tr-book>${st.k === "sold" ? "Check for returned seats" : "Check dates and tickets"} with ${trEsc(trClip(t.railroad, 40))}<span class="rtt-tr-sr"> (opens in a new tab)</span></a>`}${off ? "" : trFhdnNote(t)}
${off ? "" : (own && own.seats && (own.seats.cards || []).length ? trGlance(t, day, { after: `${pick ? "" : cal}` }).replace('href="#tr-prices">Every ticket price</a>', 'href="#tr-seats">Compare every seat</a>') : trGlance(t, day, { after: `${pick ? "" : cal}${prices}` }))}
${own ? trStoryHtml(own, nmB) : (t.about || []).slice(1).length ? trNotes(nmB, [["What to know before you go", t.about.slice(1)]]) : ""}
${sisHtml}${trRideMetros(t, T, day)}${trPolarWatchRead(t)}
${trDayOutHtml(t, T, out, day)}
${near.length ? trAcc("near", "rtt-rp__nearsec", "tr-near", sameState ? `More Christmas trains in ${trEsc(sn)}` : `More Christmas trains near ${trEsc(t.town || sn)}`, trEsc(trClip(near.map(([x]) => trShortName(x)).join(", "), 90)), `<ul class="rtt-rp__near" role="list">${near.map(([x, d]) => trNearCard(x, day, d, x.st !== t.st, t)).join("")}</ul>`) : ""}
${trAcc("live", "rtt-rp__livesec", "tr-live", "Watch Christmas live around the world", trEsc(trLivePeek(t, sn)), `<div class="rtt-tr__live" data-tr-live-lazy></div><a class="rtt-rp__lvgo" href="${trEsc(TR_LIVE)}">Open the live Christmas globe<span aria-hidden="true">→</span></a>`, "", `<span class="rtt-rp__eb"><i aria-hidden="true"></i>Live on Rally's globe</span>`)}
${trAcc("qa", "rtt-wk__qa rtt-rp__qas", "tr-qa", "Quick answers", `${trPlural(faq.length, "question")} families ask about ${trEsc(nmB)}`, `<div class="rtt-rp__qgrid">${faq.map(([q, a]) => `<div class="rtt-rp__qa"><h3 class="rtt-wk__q">${trEsc(q)}</h3><p class="rtt-wk__a">${trEsc(a)}</p></div>`).join("")}</div>`)}${trAccJs()}${TR_INFEED_CSS}${TR_INFEED_JS}
${order.length > 2 && prev && next && prev !== t ? `<nav class="rtt-wk__nx" aria-label="More ${trEsc(sn)} Christmas trains"><a href="${trEsc(prev.page)}" rel="prev"><small>← ${trEsc(prev.town || sn)}</small><b>${trEsc(trShortName(prev))}</b></a><a href="${trEsc(next.page)}" rel="next"><small>${trEsc(next.town || sn)} →</small><b>${trEsc(trShortName(next))}</b></a></nav>` : ""}<nav class="rtt-rp__more" aria-label="Keep exploring"><p class="rtt-rp__eb">Keep exploring</p><div class="rtt-rp__mgrid"><a class="rtt-ag__all rtt-wk__guide rtt-rp__mt" href="${trGuideUrl(t.state)}"><small>${trEsc(sn)} guide</small><span>${trEsc(trV(t, "ke1", [`See all ${trPlural((T.byState.get(t.state) || []).length, "Christmas train")} in ${sn}`, `Compare ${trShortName(t)} with every ${sn} Christmas train`, `${sn}: ${trPlural((T.byState.get(t.state) || []).length, "holiday train")} side by side`]))}</span><span class="rtt-ag__all-go" aria-hidden="true">→</span></a><a class="rtt-ag__all rtt-wk__guide rtt-rp__mt" href="${trWkUrl(t.state)}"><small>Plan the weekend</small><span>${trEsc(trV(t, "ke2", [`${sn} Christmas trains running today and this weekend`, `What runs near ${t.town || sn} this Saturday and Sunday`, `This weekend's ${sn} train times, sold-out days included`]))}</span><span class="rtt-ag__all-go" aria-hidden="true">→</span></a></div>
${trNextUp()}</nav></div></div>${off ? "" : trGate(t)}${off ? "" : trStickyBar(t, day, st)}${off ? "" : trCheckPop(t, day)}${off ? "" : trRideAnalytics(t, day)}${off ? "" : trShareMeta(t, own)}${!off && t.fhdn && own && own.lightframe ? TR_LF : ""}`;
  const ev = trEvent(t, day, url);
  if (img) ev.image = img.objs;
  // each departure shows the ride's card images too (Google lists image for every Event)
  if (img && ev.subEvent) for (const s of ev.subEvent) s.image = [img.objs[2].url];
  const mLd = trMediaLd(own && own.media, t), vLd = trVideoLd(own && own.media, t, url), xLd = trExpectLd(own && own.expect, url, t);
  if (mLd.length) { ev.image = [...(ev.image || []), ...mLd.map((x) => x.url)]; }
  if (vLd) ev.subjectOf = [...(ev.subjectOf ? [].concat(ev.subjectOf) : []), { "@id": vLd["@id"] }];
  const g = [ev, trPlace(t), trRailroad(t), trTrip(t, url), ...(vLd ? [vLd] : []), ...(xLd ? [xLd] : []),
    { "@type": "WebPage", "@id": url, url, name: title, description: desc, inLanguage: "en-US", isPartOf: { "@id": TR_SITE + "/#website" }, mainEntity: { "@id": url + "#event" }, about: { "@id": url + "#event" },
      breadcrumb: { "@id": url + "#trains-breadcrumb" }, lastReviewed: (trState.data && trState.data.generated || "").slice(0, 10) || undefined, reviewedBy: { "@id": TR_ORG }, publisher: { "@id": TR_ORG },
      ...(img ? { primaryImageOfPage: img.objs[2] } : {}), ...(mLd.length ? { image: mLd } : {}), ...(vLd ? { video: { "@id": vLd["@id"] } } : {}), relatedLink: [TR_SITE + trGuideUrl(t.state), TR_SITE + trWkUrl(t.state), TR_SITE + TR_HUB, ...near.map(([x]) => TR_SITE + x.page)],
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".rtt-ag__sum", ".rtt-rp__tix", ".rtt-wk__qa"] } },
    trBreadcrumb(url, [["Home", "/"], ["Christmas Train Rides", TR_HUB], [sn, trGuideUrl(t.state)], ...(bcM ? [[`Near ${trMetroTitleName(bcM)}`, trMetroUrl(bcM)]] : []), [nm, t.page]]),
    { "@type": "FAQPage", "@id": url + "#qa", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }];
  // an Event needs a start date (Google rejects one without); a ride whose railroad has not published its first date
  // is described as a TouristTrip until it does
  if (!ev.startDate) { g.splice(g.indexOf(ev), 1); const wp = g.find((n) => n["@type"] === "WebPage"), tr = g.find((n) => n["@type"] === "TouristTrip"); if (wp) { wp.mainEntity = { "@id": url + "#trip" }; wp.about = { "@id": url + "#trip" }; } if (tr) delete tr.subjectOf; }
  const ld = `<script type="application/ld+json" id="rtt-tr-ld">${trJson({ "@context": "https://schema.org", "@graph": g })}</script>`;
  // Dec 7 2026 (Matt): a shared link shows the actual train: the story's "social" photo (1200x630) when it has one
  const soc = own && own.media && own.media.social;
  const shareImg = soc ? { ...(img || {}), social: TR_SITE + trMediaUrl(soc, 1200, "jpg"), sw: 1200, sh: 630 } : img;
  return trShell(guideHtml, { title, desc, url, body, ld, img: shareImg, robots: st.k === "ended" ? "index, follow" : "index, follow" }, deps);
}

/* ---------- state weekend page (/christmas-train-rides/<state>/this-weekend), rebuilt Dec 3 2026 ---------- */
// Matt: "improve the usability and uniqueness of these pages and maximize internal links between watch christmas live,
// christmas events and build value". Everything on the page comes from the ride data for that state and that weekend:
// 1. The answer first: which trains run Saturday and Sunday, the first and last departures, what is new or ending, what is
//    sold out (with the nearest ride that still has seats) and the lowest price for a family of four.
// 2. A departures board per day, filters (day, on sale, evening, Santa), then one card per ride with its times each day,
//    add to calendar and a drop-down to plan the day around it (an in-feed ad on first open, as on the state guides).
// 3. Links that build value: each ride page, the state guide, the Christmas events guide and the town guides near each
//    running train, Christmas Live, train museums, neighbouring states' weekend pages and the hub.
// 4. Structured data: one BreadcrumbList (Home > Christmas Train Rides > state guide > this weekend), an ItemList of the
//    weekend's dated departures pointing at each ride page's Event, and a FAQPage that matches the visible questions.
function trWkTimes(t, d) { const s = t.sched && t.sched[d]; return (s && s.length ? s : t.times || []).slice().sort(); }
function trWkSold(t, d) { return !!t.sold_out || (t.sold_dates || []).includes(d); }
function trWkDayName(d, day) { return d === day ? "Today" : WDN[trWd(d)]; }
function trWkRange(wk) { return wk.length === 2 ? `${trDateShort(wk[0])} & ${trAddDays(wk[0], 1).slice(8).replace(/^0/, "")}` : trDateShort(wk[0]); }
function trWkMins(hm) { const [h, m] = String(hm).split(":").map(Number); return h * 60 + (m || 0); }
// town guides near a ride: its own near_city first, then city_near turned around (within 40 miles), with event counts
function trWkCities(T, t, counts) {
  const out = [], seen = new Set();
  if (t.near_city) { out.push([t.near_city[0], t.near_city[1], t.near_city[2], t.near_city[3]]); seen.add(t.near_city[0]); }
  for (const [p, d] of trRideCities(T, t)) if (!seen.has(p)) { seen.add(p); out.push([p, (counts.get(p) || [])[0] || trCityName(p), (counts.get(p) || [])[1], d]); }
  return out.slice(0, 3);
}
var TR_WKP_CSS = `<style id="rtt-wkp-css">
/* anchors land below the sticky Christmas Live bar, the promo bar and the jump bar (about 150px on a phone) */
.rtt-post [id],.rtt-ag [id],.rtt-mt [id]{scroll-margin-top:160px}
svg.rtt-lights{display:none!important}
.rtt-wkp{--nv:#152033;--gd:#f2c14e;--co:#b8443a}
.rtt-post .rtt-wkp .rtt-wk__h1 small{display:block;margin-top:8px;font:700 clamp(15px,2.4vw,18px)/1.35 "Nunito",sans-serif;color:#6b625b;letter-spacing:0}
.rtt-post .rtt-wkp .rtt-ag__sum{margin:0 0 14px!important;font:500 17px/1.6 "Nunito",sans-serif!important;color:#2b2622!important;max-width:64ch}
.rtt-post .rtt-wkp .rtt-ag__sum time{display:block;margin-bottom:4px;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--co)}
.rtt-wkg{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:0 0 14px!important;padding:0!important}
.rtt-wkg>div{padding:14px 14px 12px;border-radius:16px;background:var(--nv);color:#fbf5ea}
.rtt-post .rtt-wkg dt{margin:0!important;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--gd)}
.rtt-post .rtt-wkg dd{margin:4px 0 0!important;font:600 24px/1.1 "Fraunces",Georgia,serif;color:#fff}
.rtt-post .rtt-wkg dd small{display:block;margin-top:4px;font:600 13px/1.35 "Nunito",sans-serif;color:#c9d2e0}
.rtt-post ul.rtt-wkh{list-style:none!important;margin:0 0 6px!important;padding:0!important;display:grid;gap:8px}
.rtt-post ul.rtt-wkh li{margin:0!important;padding:10px 14px!important;border-radius:14px;background:#fff;border:1px solid rgba(43,38,34,.1);font:500 15px/1.5 "Nunito",sans-serif;color:#2b2622}
.rtt-post ul.rtt-wkh li::before{content:none!important;display:none!important}
.rtt-wkh b{display:inline-block;min-width:118px;margin-right:6px;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#7a5643}
.rtt-post .rtt-wkh a,.rtt-post .rtt-wkp .rtt-wk__a a,.rtt-post .rtt-wkq a{color:var(--co)!important;font-weight:800;text-decoration:underline;text-underline-offset:2px}
.rtt-wkh a{position:relative}.rtt-wkh a:after{content:"";position:absolute;left:0;right:0;top:-8px;bottom:-8px}
.rtt-wkf{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 4px}
.rtt-wkf button{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:7px 14px;border-radius:999px;background:#fff;border:1px solid rgba(43,38,34,.18);color:#2b2622;font:800 13px/1 "Nunito",sans-serif;cursor:pointer}
.rtt-wkf button b{color:var(--co)}
.rtt-wkf button[aria-pressed="true"]{background:#24553f;border-color:#24553f;color:#fff}.rtt-wkf button[aria-pressed="true"] b{color:#fff}
.rtt-post .rtt-wkn{margin:4px 0 0!important;min-height:1em;font:700 13px/1.4 "Nunito",sans-serif;color:#6b625b}
.rtt-wkb{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:12px;margin:10px 0 0}
.rtt-wkb__d{padding:16px 14px 10px;border-radius:18px;background:var(--nv);color:#fbf5ea}
.rtt-post .rtt-wkb__h{margin:0 0 8px!important;font:600 20px/1.2 "Fraunces",Georgia,serif!important;color:#fff!important}
.rtt-post .rtt-wkb__h span{display:block;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--gd)}
.rtt-post ul.rtt-wkb__l{list-style:none!important;margin:0!important;padding:0!important}
.rtt-post ul.rtt-wkb__l li{margin:0!important;padding:0!important;border-top:1px solid #ffffff14}.rtt-post ul.rtt-wkb__l li::before{content:none!important;display:none!important}
.rtt-post .rtt-wkb__l a{display:grid;grid-template-columns:74px minmax(0,1fr);gap:2px 10px;padding:10px 2px;color:#fbf5ea!important;text-decoration:none!important}
.rtt-wkb__t{grid-row:span 2;font:700 15px/1.25 ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace;color:var(--gd)}
.rtt-wkb__n{font:700 15.5px/1.3 "Fraunces",Georgia,serif;color:#fff;text-decoration:underline;text-decoration-color:#ffffff40;text-underline-offset:3px}
.rtt-wkb__m{font:600 12.5px/1.4 "Nunito",sans-serif;color:#a9b4c6}
.rtt-wkb__m i{font-style:normal;font-weight:800;color:#7fc79b}.rtt-wkb__m i.is-sold{color:#ee7b6c}.rtt-wkb__m i.is-few{color:var(--gd)}
.rtt-post .rtt-wkb__none{margin:4px 0 8px!important;font:600 14px/1.5 "Nunito",sans-serif;color:#c9d2e0}
.rtt-wkl{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin:16px 0 0;padding:16px 18px;border-radius:18px;background:radial-gradient(120% 100% at 50% 0%,#22324a 0%,#152033 75%);color:#c9d2e0}
.rtt-post .rtt-wkl p{flex:1 1 260px;margin:0!important;font:500 15px/1.5 "Nunito",sans-serif!important;color:#c9d2e0!important}
.rtt-wkl p b{display:block;margin-bottom:2px;font:600 19px/1.25 "Fraunces",Georgia,serif;color:#fff}
.rtt-post a.rtt-wkl__go{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:10px 18px;border-radius:999px;background:var(--gd);color:#152033!important;font:800 14.5px/1.1 "Nunito",sans-serif;text-decoration:none!important}
.rtt-wkr{margin:14px 0 0;padding:18px 18px 14px;border-radius:18px;background:#fff;border:1px solid rgba(43,38,34,.1);box-shadow:0 10px 26px -22px rgba(23,34,53,.5);scroll-margin-top:calc(var(--header-height,120px) + 60px)}
.rtt-wkr.is-hid,.rtt-wkb li.is-hid,.rtt-wkb__d.is-hid{display:none!important}
.rtt-post .rtt-wkr h3{margin:0 0 2px!important;font:600 clamp(20px,3vw,23px)/1.25 "Fraunces",Georgia,serif!important}
.rtt-post .rtt-wkr h3 a{color:#2b2622!important;text-decoration:none!important}.rtt-post .rtt-wkr h3 a:hover{text-decoration:underline!important}
.rtt-post .rtt-wkr__w{margin:0 0 6px!important;font:700 13.5px/1.4 "Nunito",sans-serif!important;color:#6b625b!important}
.rtt-post dl.rtt-wkr__days{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin:10px 0 0!important;padding:0!important;background:none!important}
.rtt-wkr__days>div{padding:10px 12px;border-radius:12px;background:#f5f8fc;border:1px solid #dfe7f1}
.rtt-post .rtt-wkr__days dt{margin:0!important;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#33415a}
.rtt-post .rtt-wkr__days dd{margin:2px 0 0!important;font:700 15px/1.45 "Nunito",sans-serif;color:#152033}
.rtt-wkr__days dd em{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:999px;background:#f1e4e2;color:#8c2f26;font:800 12px/1.5 "Nunito",sans-serif;font-style:normal}
.rtt-wkr__days>div.is-off{opacity:.6}
.rtt-post .rtt-wkr__px{margin:10px 0 0!important;font:600 14.5px/1.5 "Nunito",sans-serif!important;color:#4a423c!important}
.rtt-post .rtt-wkr__px b{color:#2b2622}
.rtt-post .rtt-wkr .rtt-ride-alt{margin:10px 0 0!important}
.rtt-post .rtt-wkr .rtt-ride-cta{margin:12px 0 2px}
.rtt-post .rtt-wkr details.rtt-fold--ride{margin:10px 0 0!important}
.rtt-post .rtt-wkr__pl{margin:8px 0 0!important;font:500 14.5px/1.55 "Nunito",sans-serif!important;color:#4a423c!important}
.rtt-post .rtt-wkr__pl b{font-weight:800;color:#2b2622}
.rtt-post .rtt-wkr__pl a{color:var(--co)!important;font-weight:800}
.rtt-post .rtt-wkr .rtt-tr__chips{margin:6px 0 0}
.rtt-wk__sec.rtt-wks{background:#fbf8f2}
.rtt-post .rtt-wkn2{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0}
.rtt-post .rtt-wkq details{margin:0!important;border-top:1px solid rgba(43,38,34,.1)}
.rtt-post .rtt-wkq details:first-of-type{border-top:0}
.rtt-post .rtt-wkq summary{position:relative;display:block;padding:14px 40px 14px 0;cursor:pointer;list-style:none}
.rtt-post .rtt-wkq summary::-webkit-details-marker{display:none}.rtt-post .rtt-wkq summary::marker{content:""}
.rtt-post .rtt-wkq summary::after{content:"+";position:absolute;right:4px;top:12px;width:26px;height:26px;border-radius:50%;background:#152033;color:#f2c14e;font:800 18px/26px "Nunito",sans-serif;text-align:center}
.rtt-post .rtt-wkq details[open] summary::after{content:"\\2212"}
.rtt-post .rtt-wkq h3.rtt-wk__q{margin:0!important}
.rtt-post .rtt-wkq .rtt-wk__a{padding:0 0 14px}
@media (max-width:560px){.rtt-wkr{padding:16px 14px 12px}.rtt-wkg dd{font-size:21px}.rtt-wkh b{display:block;min-width:0}.rtt-post .rtt-wkb__l a{grid-template-columns:64px minmax(0,1fr)}}
</style>`;
var TR_WKP_JS = `<script id="rtt-wkp-js">(function(){var r=document.querySelector("[data-wk-f]");if(!r)return;var items=[].slice.call(document.querySelectorAll("[data-wkr]")),days=[].slice.call(document.querySelectorAll("[data-wkday]")),n=document.querySelector("[data-wk-n]");
r.addEventListener("click",function(e){var b=e.target.closest("button[data-f]");if(!b)return;var k=b.getAttribute("data-f"),dk=/^d[01]$/.test(k);
[].forEach.call(r.querySelectorAll("button"),function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});var shown=0;
items.forEach(function(el){var f=" "+el.getAttribute("data-wkr")+" ",on=k==="all"||f.indexOf(" "+k+" ")>=0;el.classList.toggle("is-hid",!on);if(on&&el.tagName==="SECTION")shown++});
days.forEach(function(d){d.classList.toggle("is-hid",dk&&d.getAttribute("data-wkday")!==k)});
n.textContent=k==="all"?"":shown+" ride"+(shown===1?"":"s")+" below match.";
try{window.gtag&&gtag("event","train_weekend_filter",{filter:k,state:r.getAttribute("data-st")})}catch(x){}});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-wk-go]");if(a)try{window.gtag&&gtag("event","train_weekend_link",{kind:a.getAttribute("data-wk-go"),href:a.getAttribute("href")})}catch(x){}});})();</script>`;
function trWeekendPage(guideHtml, st, T, deps, img) {
  const list0 = T.byState.get(st); if (!list0 || !list0.length) return null;
  const list = trHomeRides(list0, T.byId);
  const sn = TR_STATE_NAMES[list0[0].st], L = trLocal(list0[0].tz), day = L.day, wk = trWeekend(day), url = TR_SITE + trWkUrl(st);
  const off = (t) => t.status === "postponed" || t.status === "cancelled";
  const live = list.filter((t) => !off(t));
  const wkL = live.filter((t) => trRunsOn(t, wk).length);
  const todayL = wk.includes(day) ? [] : live.filter((t) => trDayState(t, day) === "runs");
  const wkEnd = wk[wk.length - 1];
  const seasonL = live.filter((t) => !t.exact && !wkL.includes(t) && wk.some((d) => trDayState(t, d) === "season"));
  const laterL = live.filter((t) => !wkL.includes(t) && !seasonL.includes(t)).map((t) => [t, trNextRun(t, trAddDays(wkEnd, 1))]).filter(([, n]) => n).sort((a, b) => a[1].localeCompare(b[1]));
  const endedN = live.filter((t) => trDayState(t, day) === "ended").length;
  const counts = new Map(); for (const v of Object.values(T.links || {})) for (const [p, nm, c] of (v && v.cities) || []) counts.set(p, [nm, c]);
  for (const t of T.uniq) if (t.near_city) counts.set(t.near_city[0], [t.near_city[1], t.near_city[2]]);
  const LK = (T.links && T.links[st]) || {};
  // a ride's own name keeps its words but not an exclamation mark (house style: none in Rally's copy)
  const nm = (t) => trShortName(t).replace(/\s*!+/g, ""), town = (t) => String(t.town || "").split(" to ")[0];
  const where = (t) => `${town(t) || sn}${t.state !== st ? `, ${t.st}` : ""}`;
  // the weekend in numbers, day by day
  const D = wk.map((d, i) => {
    const rides = wkL.filter((t) => trRunsOn(t, [d]).length);
    const deps = rides.flatMap((t) => { const ts = trWkTimes(t, d); return ts.length ? ts.map((hm) => [hm, t]) : [[null, t]]; }).sort((a, b) => String(a[0] || "99").localeCompare(String(b[0] || "99")) || nm(a[1]).localeCompare(nm(b[1])));
    const timed = deps.filter((x) => x[0]);
    return { d, i, key: "d" + i, name: trWkDayName(d, day), rides, deps, first: timed[0], last: timed[timed.length - 1], open: rides.filter((t) => !trWkSold(t, d)) };
  });
  const onlyIn = wkL.filter((t) => t.exact && t.dates && t.dates.every((d) => wk.includes(d)));
  const firstIn = wkL.filter((t) => t.exact && t.dates && wk.includes(t.dates[0]) && !onlyIn.includes(t));
  const lastIn = wkL.filter((t) => t.exact && t.dates && wk.includes(t.dates[t.dates.length - 1]) && !firstIn.includes(t) && !onlyIn.includes(t));
  const soldWk = wkL.filter((t) => trRunsOn(t, wk).every((d) => trWkSold(t, d)));
  const openWk = wkL.filter((t) => !soldWk.includes(t));
  const fam = openWk.map((t) => [t, trFamily4(t)]).filter((x) => x[1] != null).sort((a, b) => a[1] - b[1])[0];
  const cheap = openWk.filter((t) => t.free || t.price_low > 0).sort((a, b) => (a.free ? 0 : a.price_low) - (b.free ? 0 : b.price_low))[0];
  const eveN = wkL.filter((t) => trRunsOn(t, wk).some((d) => trWkTimes(t, d).some((hm) => trWkMins(hm) >= 16 * 60 + 30)));
  const lic = live.filter((t) => t.licensed), licWk = wkL.filter((t) => t.licensed);
  const eve = `${TR_YEAR}-12-24`, toEve = Math.round((Date.parse(eve) - Date.parse(wk[0])) / 864e5);
  const wkLeft = (() => { let n = 0; for (let d = trAddDays(wk[0], 7); d <= eve; d = trAddDays(d, 7)) n++; return n; })();
  const dlong = (d) => trDateLong(d).replace(/^[A-Za-z]+, /, "");
  const dayLabel = (x) => `${x.name === "Today" ? "Today" : WDN[trWd(x.d)]}, ${dlong(x.d)}`;
  // the lede: this weekend in this state, in plain sentences
  const dayLine = (x) => x.rides.length
    ? `${WDN[trWd(x.d)]}, ${dlong(x.d)}: ${trPlural(x.rides.length, "train")}${x.first ? `, first departure ${trTime(x.first[0])} (${nm(x.first[1])}, ${where(x.first[1])})${x.last && x.last !== x.first && x.last[0] !== x.first[0] ? `, last at ${trTime(x.last[0])} (${nm(x.last[1])})` : ""}` : ""}.`
    : `${WDN[trWd(x.d)]}, ${dlong(x.d)}: no ${sn} Christmas train has a departure listed.`;
  const sum = [
    wkL.length ? `${trPlural(wkL.length, `${sn} Christmas train`)} ${wkL.length === 1 ? "has" : "have"} departures listed this weekend.` : `No ${sn} Christmas train has a departure listed for this weekend.`,
    ...D.map(dayLine),
    soldWk.length ? `${trPlural(soldWk.length, "ride")} ${soldWk.length === 1 ? "is" : "are"} sold out for the weekend.` : "",
    seasonL.length ? `${trPlural(seasonL.length, "more ride")} ${seasonL.length === 1 ? "is" : "are"} in season but ${seasonL.length === 1 ? "lists" : "list"} no exact days.` : "",
    todayL.length ? `Today, ${trDateLong(day)}: ${todayL.map(nm).join(", ")}.` : ""
  ].filter(Boolean).join(" ");
  // the glance panel
  const glance = [
    ...D.map((x) => [WDN[trWd(x.d)], `${x.rides.length}<small>${x.rides.length ? `${trGlanceDeps(x)}` : "no trains listed"}</small>`]),
    wkL.length ? ["Tickets", `${openWk.length} of ${wkL.length}<small>${soldWk.length ? `still on sale; ${soldWk.length} sold out` : "still on sale"}</small>`] : null,
    fam ? ["Family of four", `${trMoney(fam[1])}<small>on ${trEsc(nm(fam[0]))}</small>`] : cheap ? ["Lowest fare", `${trEsc(trPrice(cheap))}<small>${trEsc(nm(cheap))}</small>`] : null
  ].filter(Boolean);
  const A = (t, kind) => `<a href="${trEsc(t.page)}" data-wk-go="${kind || "ride"}">${trEsc(nm(t))}</a>`;
  const hl = [
    firstIn.length ? ["Opens this weekend", `${trList(firstIn.map((t) => `${A(t)} in ${trEsc(where(t))}`))} ${firstIn.length === 1 ? "runs its" : "run their"} first ${TR_YEAR} trains.`] : null,
    onlyIn.length ? ["This weekend only", `${trList(onlyIn.map((t) => `${A(t)} in ${trEsc(where(t))}`))} ${onlyIn.length === 1 ? "has" : "have"} no other ${TR_YEAR} dates.`] : null,
    lastIn.length ? ["Last chance", `${trList(lastIn.map((t) => `${A(t)} in ${trEsc(where(t))}`))}: this weekend is the last on the ${TR_YEAR} calendar.`] : null,
    soldWk.length ? ["Sold out", soldWk.map((t) => { const a = trRideAlt(t, T, day); return `${A(t)}${a ? `. Still has seats nearby: ${A(a.x)}, ${trEsc(where(a.x))}, about ${a.mi} miles away` : ""}.`; }).join(" ")] : null,
    eveN.length ? ["After dark", `${trList(eveN.map((t) => A(t)))} ${eveN.length === 1 ? "has a departure" : "have departures"} at 4:30 pm or later, for the lights.`] : null,
    licWk.length ? ["Polar Express", `${trList(licWk.map((t) => `${A(t)} in ${trEsc(where(t))}`))}.`] : null,
    todayL.length ? ["Running today", `${trList(todayL.map((t) => `${A(t)} (${trWkTimes(t, day).map(trTime).join(", ") || "see times"})`))}.`] : null
  ].filter(Boolean);
  // filters
  const flags = (t) => [...D.filter((x) => x.rides.includes(t)).map((x) => x.key), soldWk.includes(t) ? "" : "open", eveN.includes(t) ? "eve" : "", t.santa ? "santa" : "", t.licensed ? "lic" : ""].filter(Boolean).join(" ");
  const fl = [["all", "All", wkL.length], ...D.map((x) => [x.key, WDN[trWd(x.d)], x.rides.length]), ["open", "Still on sale", openWk.length], ["eve", "After dark", eveN.length], ["lic", "Polar Express", licWk.length], ["santa", "Santa", wkL.filter((t) => t.santa).length]]
    .filter(([k, , n], i) => k === "all" || (n && (n < wkL.length || /^d/.test(k))));
  const filters = wkL.length > 2 ? `<div class="rtt-wkf" role="group" aria-label="Show rides" data-wk-f data-st="${trEsc(st)}">${fl.map(([k, l, n], i) => `<button type="button" data-f="${k}" aria-pressed="${i ? "false" : "true"}">${l} <b>${n}</b></button>`).join("")}</div><p class="rtt-wkn" data-wk-n aria-live="polite"></p>` : "";
  // the departures board, one column per day
  const stTag = (t, d) => trWkSold(t, d) ? '<i class="is-sold">Sold out</i>' : t.few_left ? '<i class="is-few">Few seats left</i>' : "<i>On sale</i>";
  const board = wkL.length ? `<div class="rtt-wkb" id="board">${D.map((x) => `<div class="rtt-wkb__d" data-wkday="${x.key}"><h3 class="rtt-wkb__h"><span>${trEsc(x.name === "Today" ? "Today" : WDN[trWd(x.d)])}</span>${trEsc(dlong(x.d))}</h3>${x.rides.length
    ? `<ul class="rtt-wkb__l" role="list">${x.rides.map((t) => [t, trWkTimes(t, x.d)]).sort((a, b) => String(a[1][0] || "99").localeCompare(String(b[1][0] || "99"))).map(([t, ts]) => `<li data-wkr="${flags(t)}"><a href="#wk-${trEsc(t.id)}"><span class="rtt-wkb__t">${ts.length ? trEsc(trTime(ts[0])) : "Times"}${ts.length > 1 ? `<br>+${ts.length - 1}` : ""}</span><span class="rtt-wkb__n">${trEsc(nm(t))}</span><span class="rtt-wkb__m">${trEsc(where(t))} · ${ts.length > 1 ? `${trEsc(ts.map(trTime).join(", "))} · ` : ""}${stTag(t, x.d)}</span></a></li>`).join("")}</ul>`
    : `<p class="rtt-wkb__none">No ${trEsc(sn)} train lists a departure${laterL.length ? `. Next: ${trEsc(nm(laterL[0][0]))}, ${trEsc(trDateLong(laterL[0][1]))}` : ""}.</p>`}</div>`).join("")}</div>` : "";
  // Christmas Live, in the page
  const liveBox = `<aside class="rtt-wkl" aria-label="Christmas Live"><p><b>Christmas Live around the world</b>${wkL.length ? "Before the train or after it" : "No train this weekend"}: tree lightings, markets, parades and Santa, filmed by their own organizers and free to watch from ${trEsc(sn)}. ${toEve > 0 ? `${trPlural(toEve, "day")} after this ${WDN[trWd(wk[0])]}, on Christmas Eve, Rally's train goes around the world live.` : "On Christmas Eve, Rally's train goes around the world live."}</p><a class="rtt-wkl__go" href="${TR_LIVE_PATH}" data-wk-go="live">Watch Christmas Live<span aria-hidden="true"> →</span></a></aside>`;
  // one card per ride running this weekend
  const cal = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M12 13v4M10 15h4"/></svg>';
  const card = (t) => {
    const runs = trRunsOn(t, wk), f4 = trFamily4(t), s = trCmpState(t, day);
    const days = D.map((x) => { const r = runs.includes(x.d), ts = r ? trWkTimes(t, x.d) : []; return `<div${r ? "" : ' class="is-off"'}><dt>${trEsc(x.name === "Today" ? "Today" : WDN[trWd(x.d)])}, ${trEsc(trDateShort(x.d))}</dt><dd>${r ? (ts.length ? trEsc(ts.map(trTime).join(", ")) : "Running, times on the ride page") : "Not running"}${r && trWkSold(t, x.d) ? "<em>Sold out</em>" : ""}</dd></div>`; }).join("");
    const px = [trPrice(t) ? `<b>${trEsc(trPrice(t))}</b>` : "", f4 != null ? `${trMoney(f4)} for 2 adults and 2 kids` : "", t.minutes ? `about ${trMinLabel(t.minutes)}` : "", t.best_ages && t.best_ages.length < 40 ? trEsc(t.best_ages) : ""].filter(Boolean).join(" · ");
    const alt = soldWk.includes(t) ? trRideAlt({ ...t, sold_out: true }, T, day) : null;
    const nextD = runs.find((d) => !trWkSold(t, d)), ics = nextD ? trIcsHref({ ...t, dates: t.dates && t.dates.length ? t.dates : [nextD] }, nextD) : null;
    const cities = trWkCities(T, t, counts);
    const pair = wkL.filter((x) => x !== t && x.lat != null && t.lat != null).map((x) => [x, trMiles(t, x)]).filter(([, d]) => d <= 45).sort((a, b) => a[1] - b[1])[0];
    const mus = t.museum ? `<a href="${trEsc(t.museum)}" data-wk-go="museum">${trEsc(String(t.railroad || "").replace(/\s*\(.*?\)/g, "").trim() || "The railroad")}, year-round</a>` : "";
    const peek = [cities[0] ? `Christmas events in ${cities[0][1]}` : "", t.museum ? "the railroad's museum page" : "", pair ? `${nm(pair[0])} nearby` : ""].filter(Boolean).join(" · ");
    const planBody = [t.included ? `<p class="rtt-wkr__pl"><b>What the ticket includes:</b> ${trEsc(t.included)}.</p>` : "",
      t.station ? `<p class="rtt-wkr__pl"><b>Boards at:</b> ${trEsc(t.station)}.</p>` : "",
      cities.length ? `<p class="rtt-wkr__pl"><b>Christmas events near ${trEsc(town(t) || "the depot")}:</b></p><div class="rtt-tr__chips">${cities.map(([p, n, c, d]) => `<a class="rtt-tr__chip" href="${trEsc(p)}" data-wk-go="city">Christmas events in ${trEsc(n)}${c ? ` <b>${c}</b>` : ""}${d >= 5 ? `<span class="rtt-tr-sr">, about ${Math.round(d / 5) * 5} miles away</span>` : ""}</a>`).join("")}</div>` : "",
      pair ? `<p class="rtt-wkr__pl"><b>Two trains in one weekend:</b> <a href="#wk-${trEsc(pair[0].id)}">${trEsc(nm(pair[0]))}</a> in ${trEsc(where(pair[0]))}, about ${Math.max(5, Math.round(pair[1] / 5) * 5)} miles away, also runs ${trList(trRunsOn(pair[0], wk).map((d) => WDN[trWd(d)]))}.</p>` : "",
      mus ? `<p class="rtt-wkr__pl"><b>The railroad:</b> ${mus}.</p>` : ""].join("");
    const fold = planBody ? `<details class="rtt-fold rtt-fold--ride" data-fold="wk-plan"><summary class="rtt-fold__sum"><span class="rtt-fold__lbl">Plan the day around it<span class="rtt-tr-sr"> for ${trEsc(nm(t))}</span></span>${peek ? `<span class="rtt-fold__peek">${trEsc(trClip(peek, 90))}</span>` : ""}<span class="rtt-fold__chev" aria-hidden="true"></span></summary><div class="rtt-fold__body">${planBody}</div></details>` : "";
    const bk = trBk(t);
    return `<section class="rtt-wkr" id="wk-${trEsc(t.id)}" data-wkr="${flags(t)}" data-tr="${trEsc(t.id)}"${bk ? " data-bk" : ""} aria-labelledby="wk-${trEsc(t.id)}-h">${bk ? '<p class="rtt-bk__k">Book instantly on Rally Takes the Train</p>' : ""}<h3 id="wk-${trEsc(t.id)}-h"><a href="${trEsc(t.page)}" data-wk-go="ride">${trEsc(nm(t))}</a></h3>
<p class="rtt-wkr__w">${trEsc(where(t))}${t.state !== st ? `, ${trEsc(trStateName(t))}` : ""}${t.railroad ? ` · ${trEsc(t.railroad)}` : ""}</p><div class="rtt-ride-tags">${trTags({ ...t, sold_out: soldWk.includes(t) || t.sold_out }, wk.includes(day) ? day : wk[0]).replace(/<span class="rtt-tr__tag rtt-tr__tag--(?:today|wk)">[^<]*<\/span>/, "")}${eveN.includes(t) ? '<span class="rtt-tr__tag">After dark</span>' : ""}</div>
<dl class="rtt-wkr__days">${days}</dl>${px ? `<p class="rtt-wkr__px">${px}</p>` : ""}
${alt ? `<p class="rtt-ride-alt"><b>${trEsc(s[0] >= 2 ? s[1] : "Sold out this weekend")}.</b> Still has seats nearby: <a href="${trEsc(alt.x.page)}" data-wk-go="alt">${trEsc(nm(alt.x))}, ${trEsc(where(alt.x))}</a>, about ${alt.mi} miles away.</p>` : ""}
<div class="rtt-ride-cta">${trBookOrAlert(t, day, "weekend_card", "rtt-bi--lg")}<a class="rtt-ride-cta__go" href="${trEsc(t.page)}" data-tr-go>See every date, time and price<span aria-hidden="true"> →</span><span class="rtt-tr-sr"> for ${trEsc(nm(t))}</span></a>${ics ? `<a class="rtt-ride-cal" href="${ics.href}" download="${ics.file}" data-tr-cal>${cal}Add ${trEsc(WDN[trWd(ics.d)].slice(0, 3))} ${trDateShort(ics.d)} to calendar<span class="rtt-tr-sr"> for ${trEsc(nm(t))}</span></a>` : ""}</div>${fold}</section>`;
  };
  const sortedWk = wkL.slice().sort((a, b) => (soldWk.includes(a) - soldWk.includes(b)) || (trBk(b) - trBk(a)) || (b.licensed - a.licensed) || String(trWkTimes(a, trRunsOn(a, wk)[0])[0] || "99").localeCompare(String(trWkTimes(b, trRunsOn(b, wk)[0])[0] || "99")) || nm(a).localeCompare(nm(b)));
  const rides = wkL.length ? `<section class="rtt-wk__sec rtt-wks" id="rides" aria-labelledby="tr-rides"><h2 class="rtt-wk__h2" id="tr-rides">The ${trEsc(sn)} trains running this weekend</h2><p class="rtt-wk__a">Each card has the times for both days, what a family of four pays where the railroad lists adult and child fares, and a drop-down with the Christmas events and other trains nearby.</p>${sortedWk.map(card).join("")}</section>` : "";
  const seasonSec = seasonL.length ? `<section class="rtt-wk__sec" id="in-season" aria-labelledby="tr-season"><h2 class="rtt-wk__h2" id="tr-season">In season, days not listed</h2><p class="rtt-wk__a">${trList(seasonL.map((t) => `${A(t)} (${trEsc(trSpan(t))})`))} ${seasonL.length === 1 ? "is" : "are"} inside ${seasonL.length === 1 ? "its" : "their"} season this weekend, but Rally has not confirmed which days ${seasonL.length === 1 ? "it runs" : "they run"}. Each ride's page has the railroad's own calendar.</p><ul class="rtt-tr__list" role="list">${trBkFirst(seasonL).map((t) => trRow(t, day, { when: trSpan(t), withState: t.state !== st })).join("")}</ul></section>` : "";
  const laterSec = laterL.length ? `<section class="rtt-wk__sec" id="next" aria-labelledby="tr-next"><h2 class="rtt-wk__h2" id="tr-next">Not this weekend: when the others run next</h2><ul class="rtt-tr__list" role="list">${trBkFirst(laterL, (x) => x[0]).slice(0, 12).map(([t, n]) => trRow(t, day, { when: `Next: ${trDateLong(n)}`, withState: t.state !== st })).join("")}</ul>${endedN ? `<p class="rtt-wk__a" style="margin-top:10px!important">${trPlural(endedN, `${sn} ride`)} ${endedN === 1 ? "has" : "have"} finished for ${TR_YEAR}. <a href="${trGuideUrl(st)}">The ${trEsc(sn)} guide</a> keeps every ride's season.</p>` : ""}</section>` : "";
  // the towns near this weekend's trains, and the state's events guide
  const nearTowns = []; { const seen = new Set(); for (const t of sortedWk) for (const c of trWkCities(T, t, counts)) if (!seen.has(c[0])) { seen.add(c[0]); nearTowns.push(c); } }
  const ev = LK.events;
  const evSec = `<section class="rtt-wk__sec" id="events" aria-labelledby="tr-events"><h2 class="rtt-wk__h2" id="tr-events">Christmas events near this weekend's trains</h2>
<p class="rtt-wk__a">${ev ? `Rally lists <a href="${trEsc(ev[0])}" data-wk-go="events">${trNumFmt(ev[1])} Christmas events in ${trNumFmt(ev[3])} ${trEsc(sn)} towns</a>, ${trNumFmt(ev[2])} of them free: Santa visits, tree lightings, markets, parades and lights, each with its own dates and times.` : `Santa visits, tree lightings, markets and parades: <a href="/christmas-events/${trEsc(st)}" data-wk-go="events">Christmas events in ${trEsc(sn)}</a>, town by town.`}${nearTowns.length ? " These town guides are closest to the trains running this weekend:" : ""}</p>
${nearTowns.length ? `<div class="rtt-tr__chips rtt-wkn2">${nearTowns.slice(0, 10).map(([p, n, c]) => `<a class="rtt-tr__chip" href="${trEsc(p)}" data-wk-go="city">${trEsc(n)}${c ? ` <b>${c}</b>` : ""}</a>`).join("")}</div>` : ""}</section>`;
  const dayOut = trDayOutLinks(st, list0, Object.keys(LK).length ? { ...LK, cities: (LK.cities || []).filter(([p]) => !nearTowns.some((c) => c[0] === p)).slice(0, 8) } : null);
  // neighbouring states' weekend pages: another state's ride within 100 miles of one of these rides
  const nb = new Map();
  for (const t of list) for (const o of T.uniq) if (o.state !== st && o.lat != null && t.lat != null) { const d = trMiles(t, o); if (d <= 100) nb.set(o.state, Math.min(nb.get(o.state) ?? 1e9, d)); }
  const nbs = [...nb.entries()].sort((a, b) => a[1] - b[1]).slice(0, 6).map(([o]) => { const l = T.byState.get(o) || []; return [o, TR_STATE_NAMES[(l[0] || {}).st] || o, l.filter((t) => !t.dup_of && trRunsOn(t, wk).length).length]; });
  const nbSec = nbs.length ? `<section class="rtt-wk__sec" id="nearby" aria-labelledby="tr-nb"><h2 class="rtt-wk__h2" id="tr-nb">Just over the state line this weekend</h2><p class="rtt-wk__a">Christmas trains within about 100 miles of a ${trEsc(sn)} ride, with each state's weekend list:</p><div class="rtt-tr__chips rtt-wkn2">${nbs.map(([o, n, c]) => `<a class="rtt-tr__chip" href="${trWkUrl(o)}" data-wk-go="state">${trEsc(n)} this weekend <b>${c}</b></a>`).join("")}</div></section>` : "";
  // questions, from the same data (the FAQPage below repeats them word for word)
  const qa = [];
  qa.push([`What Christmas trains run in ${sn} this weekend?`, wkL.length ? D.map((x) => x.rides.length ? `${dayLabel(x)}: ${trList(x.rides.map((t) => `${A(t)} in ${trEsc(where(t))}${trWkTimes(t, x.d).length ? ` (${trWkTimes(t, x.d).map(trTime).join(", ")})` : ""}`))}.` : `${dayLabel(x)}: none listed.`).join(" ") : `None has a departure listed for ${wk.map(trDateShort).join(" or ")}.${laterL.length ? ` The next is ${A(laterL[0][0])} in ${trEsc(where(laterL[0][0]))} on ${trDateLong(laterL[0][1])}.` : ""}`]);
  if (wkL.length) qa.push([`Which ${sn} Christmas trains still have tickets this weekend?`, `${openWk.length ? `${trList(openWk.map((t) => A(t)))} ${openWk.length === 1 ? "is" : "are"} still on sale${openWk.some((t) => t.few_left) ? `; ${trList(openWk.filter((t) => t.few_left).map(nm).map(trEsc))} ${openWk.filter((t) => t.few_left).length === 1 ? "is" : "are"} nearly full` : ""}.` : "None is still on sale."}${soldWk.length ? ` Sold out: ${trList(soldWk.map((t) => trEsc(nm(t))))}.` : ""} Ticket status can change by the hour, so check the ride's page before you drive.`]);
  if (fam) qa.push([`How much is a Christmas train for a family of four in ${sn} this weekend?`, `The lowest listed for 2 adults and 2 kids is ${trMoney(fam[1])}, on ${A(fam[0])} in ${trEsc(where(fam[0]))}, from the railroad's adult and child fares before fees.${cheap && cheap !== fam[0] ? ` The lowest single fare is ${trEsc(trPrice(cheap).toLowerCase())} on ${A(cheap)}.` : ""}`]);
  {
    const anyLic = T.uniq.filter((t) => t.licensed && trRunsOn(t, wk).length && t.lat != null && list[0].lat != null).map((t) => [t, Math.min(...list.filter((x) => x.lat != null).map((x) => trMiles(x, t)))]).sort((a, b) => a[1] - b[1])[0];
    qa.push([`Is there a Polar Express train ride in ${sn} this weekend?`, licWk.length ? `Yes: ${trList(licWk.map((t) => `${A(t)} in ${trEsc(where(t))}`))}.` : lic.length ? `Not this weekend. ${trList(lic.map((t) => `${A(t)} in ${trEsc(where(t))}`))} ${lic.length === 1 ? "is" : "are"} the licensed ride in ${trEsc(sn)}${laterL.find(([t]) => t.licensed) ? `; the next runs ${trDateLong(laterL.find(([t]) => t.licensed)[1])}` : ""}.` : `No licensed Polar Express runs in ${trEsc(sn)} this year.${anyLic && anyLic[0].state !== st ? ` The closest running this weekend is ${A(anyLic[0])} in ${trEsc(town(anyLic[0]))}, ${anyLic[0].st}, about ${Math.max(5, Math.round(anyLic[1] / 5) * 5)} miles from the nearest ${trEsc(sn)} ride.` : ""}`]);
  }
  qa.push([`What else is on near the ${sn} Christmas trains this weekend?`, `${ev ? `Rally lists ${trNumFmt(ev[1])} Christmas events in ${trEsc(sn)}, ${trNumFmt(ev[2])} of them free, in the <a href="${trEsc(ev[0])}">${trEsc(sn)} Christmas events guide</a>.` : `See <a href="/christmas-events/${trEsc(st)}">Christmas events in ${trEsc(sn)}</a>.`}${nearTowns.length ? ` Closest to this weekend's trains: ${trList(nearTowns.slice(0, 4).map(([p, n, c]) => `<a href="${trEsc(p)}">Christmas events in ${trEsc(n)}</a>${c ? ` (${trPlural(c, "event")})` : ""}`))}.` : ""}`]);
  qa.push([`Can we watch Christmas events live from ${sn}?`, `Yes. <a href="${TR_LIVE_PATH}">Christmas Live around the world</a> streams tree lightings, markets, parades and Santa, filmed by their own organizers and free to watch.${toEve > 0 ? ` On Christmas Eve, ${trPlural(toEve, "day")} after this ${WDN[trWd(wk[0])]}, Rally's train goes around the world live.` : ""}`]);
  if (nbs.length) qa.push([`Are there Christmas trains near ${sn} in other states this weekend?`, `${trList(nbs.map(([o, n, c]) => `<a href="${trWkUrl(o)}">${trEsc(n)}</a> (${c})`))}: each state's this-weekend page lists times and what is sold out.${wkLeft ? ` After this one, ${trPlural(wkLeft, "weekend")} ${wkLeft === 1 ? "is" : "are"} left before Christmas Eve.` : ""}`]);
  const faq = `<section class="rtt-wk__sec rtt-wk__qa rtt-wkq rtt-post__faq" id="faq" aria-labelledby="tr-qa"><h2 class="rtt-wk__h2" id="tr-qa">Questions about this weekend</h2>${qa.map(([q, a]) => `<details><summary><h3 class="rtt-wk__q">${trEsc(q)}</h3></summary><p class="rtt-wk__a">${a}</p></details>`).join("")}</section>`;
  const more = `<section class="rtt-wk__more" aria-labelledby="tr-more"><h2 class="rtt-wk__h2" id="tr-more">More Christmas trains and things to do</h2><ul class="rtt-wk__mlist" role="list">
<li><a href="${trGuideUrl(st)}" data-wk-go="guide"><span class="rtt-wk__mk">The ${trEsc(sn)} guide</span><span class="rtt-wk__mt">All ${trPlural(list.length, "Christmas train ride")} in ${trEsc(sn)}</span><span class="rtt-wk__md">The whole season compared: dates, prices, Santa and ride length.</span><span class="rtt-wk__mgo" aria-hidden="true">→</span></a></li>
<li><a href="${TR_HUB}" data-wk-go="hub"><span class="rtt-wk__mk">Every state</span><span class="rtt-wk__mt">Christmas train rides near me</span><span class="rtt-wk__md">The closest Christmas trains to you, in every state.</span><span class="rtt-wk__mgo" aria-hidden="true">→</span></a></li>
${LK.museum_guide ? `<li><a href="${trEsc(LK.museum_guide)}" data-wk-go="museum"><span class="rtt-wk__mk">Year-round</span><span class="rtt-wk__mt">Train museums in ${trEsc(sn)}</span><span class="rtt-wk__md">${LK.museum_count ? `${LK.museum_count} railroad museums and heritage lines, ` : ""}with their regular rides and hours.</span><span class="rtt-wk__mgo" aria-hidden="true">→</span></a></li>` : ""}
</ul></section>`;
  const jump = [["board", "Board"], [wkL.length ? "rides" : "", "Rides"], [seasonL.length ? "in-season" : "", "In season"], [laterL.length ? "next" : "", "Next dates"], ["events", "Events"], ["faq", "Questions"]].filter((x) => x[0] && (x[0] !== "board" || wkL.length));
  const h1sub = wk.map((d) => trDateLong(d)).join(" and ");
  const body = `${trPageCss(deps)}${TR_CSS}${TR_FOLD_CSS}${TR_UX_CSS}${TR_WKP_CSS}<div class="rtt-post"><div class="rtt-ag rtt-wk rtt-wkp" data-wk-page data-day="${day}" data-tr-wk="${trEsc(st)}">
<nav class="rtt-wk__bc" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="${TR_HUB}">Christmas Train Rides</a><span aria-hidden="true">/</span><a href="${trGuideUrl(st)}">${trEsc(sn)}</a><span aria-hidden="true">/</span><span>This weekend</span></nav>
<h1 class="rtt-wk__h1">Christmas Trains in ${trEsc(sn)} This Weekend<small>${trEsc(h1sub)}</small></h1>
<p class="rtt-ag__sum" data-md-sum><time datetime="${new Date().toISOString()}">Updated ${trDateLong(day)}</time>${trEsc(sum)}</p>
<dl class="rtt-wkg">${glance.map(([k, v]) => `<div><dt>${trEsc(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>
${hl.length ? `<ul class="rtt-wkh" role="list">${hl.map(([k, v]) => `<li><b>${k}</b>${v}</li>`).join("")}</ul>` : ""}
${trStateNoteHtml(st)}${filters}${board}
${liveBox}
${rides}${seasonSec}${laterSec}${evSec}${dayOut}${nbSec}${faq}
<a class="rtt-ag__all rtt-wk__guide" href="${trGuideUrl(st)}"><span>See all ${trPlural(list.length, "Christmas train")} in ${trEsc(sn)} this season</span><span class="rtt-ag__all-go" aria-hidden="true">→</span></a>
${more}${trNextUp()}</div></div>${jump.length > 2 ? `<nav class="rtt-jump" aria-label="Jump to a section">${jump.map(([h, l]) => `<a href="#${h}">${l}</a>`).join("")}</nav>${TR_JUMP_JS}` : ""}${TR_WKP_JS}${TR_FOLD_JS()}`;
  // structured data: one dated Event per ride per day shown, each pointing at its ride page's Event
  const listLd = (id, name, pairs) => ({ "@type": "ItemList", "@id": url + id, name, numberOfItems: pairs.length, itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: pairs.map(([d, t], i) => { const e = trEvent(t, day, TR_SITE + t.page, TR_SITE + t.page + "#event"); delete e.subEvent; delete e.eventSchedule; delete e["@id"]; const hm = trWkTimes(t, d)[0]; e.name = `${trShortName(t)}, ${trDateLong(d)}`; e.startDate = trIso(d, hm || null, t.tz); e.endDate = trEndIso(d, hm, t); e.location = trPlace(t); delete e.location["@id"]; e.organizer = trRailroad(t); delete e.organizer["@id"]; e.performer = { "@type": "Organization", name: t.railroad || "" }; delete e.superEvent; /* Dec 10 2026: a bare {"@id": ride page#event} here is an Event Google cannot see on this page, so Search Console listed one "Unnamed item" Event per ride (missing name, startDate, location). The item's url already names its ride page. */ if (trWkSold(t, d) && e.offers) e.offers = { ...e.offers, availability: "https://schema.org/SoldOut", ...(e.offers.offers ? { offers: e.offers.offers.map((o) => ({ ...o, availability: "https://schema.org/SoldOut" })) } : {}) }; return { "@type": "ListItem", position: i + 1, url: TR_SITE + t.page, item: e }; }) });
  const wkPairs = D.flatMap((x) => x.rides.map((t) => [x.d, t]));
  const g = [{ "@type": "CollectionPage", "@id": url, url, name: "", description: "", inLanguage: "en-US", isPartOf: { "@id": TR_SITE + "/#website" }, dateModified: new Date().toISOString(),
      about: [{ "@type": "Thing", name: `Christmas train rides in ${sn}` }, { "@type": "State", name: sn }], spatialCoverage: { "@type": "State", name: sn, address: { "@type": "PostalAddress", addressRegion: list0[0].st, addressCountry: "US" } },
      temporalCoverage: `${wk[0]}/${wkEnd}`, breadcrumb: { "@id": url + "#trains-breadcrumb" }, mainEntity: { "@id": url + "#weekend" }, hasPart: [{ "@id": url + "#faq" }],
      relatedLink: [TR_SITE + trGuideUrl(st), TR_SITE + TR_HUB, TR_SITE + TR_LIVE_PATH, TR_SITE + (ev ? ev[0] : `/christmas-events/${st}`), ...nbs.map(([o]) => TR_SITE + trWkUrl(o))],
      significantLink: [TR_SITE + trGuideUrl(st), ...wkL.map((t) => TR_SITE + t.page)],
      ...(img ? { primaryImageOfPage: img.objs[2], image: img.objs } : {}), speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".rtt-ag__sum", ".rtt-wk__qa"] } },
    listLd("#weekend", `Christmas trains in ${sn} this weekend`, wkPairs)];
  if (todayL.length) { g.push(listLd("#today", `Christmas trains in ${sn} today`, todayL.map((t) => [day, t]))); g[0].mainEntity = [{ "@id": url + "#weekend" }, { "@id": url + "#today" }]; }
  g.push(trBreadcrumb(url, [["Home", "/"], ["Christmas Train Rides", TR_HUB], [sn, trGuideUrl(st)], ["This weekend", trWkUrl(st)]]),
    { "@type": "FAQPage", "@id": url + "#faq", mainEntity: qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: trPlain(a) } })) });
  const range = trWkRange(wk);
  // Dec 4 2026: say how many run and whether the Polar Express is one of them (Search Console: "polar express nj" lands here)
  const wkN = wkL.length, wkPx = wkL.some((t) => t.licensed);
  const title0 = [
    wkN > 1 ? `${wkN} Christmas Trains in ${sn} This Weekend, ${range} (${TR_YEAR})` : null, wkN > 1 ? `${wkN} ${sn} Christmas Trains This Weekend, ${range}` : null,
    `Christmas Trains in ${sn} This Weekend, ${range} (${TR_YEAR})`, `${sn} Christmas Trains This Weekend, ${range}`, `${sn} Christmas Trains This Weekend`].filter(Boolean).find((x) => x.length <= 65) || `${sn} Christmas Trains This Weekend`;
  const dd = D.map((x) => `${x.rides.length || "none"} ${WDN[trWd(x.d)].slice(0, 3)}`).join(", ");
  const fx = D.find((x) => x.first), lx = [...D].reverse().find((x) => x.last);
  const pxTown = wkPx ? String((wkL.find((t) => t.licensed) || {}).town || "").split(" to ")[0] : "";
  const descs = [...(pxTown ? [`The Polar Express in ${pxTown}${wkN > 1 ? ` and ${trPlural(wkN - 1, "more Christmas train")}` : ""} ${wkN > 1 ? "run" : "runs"} in ${sn} this weekend (${dd}): times, what's sold out and family prices.`] : []), `Christmas trains in ${sn} this weekend (${dd})${fx && lx ? `: first train ${trTime(fx.first[0])}, last ${trTime(lx.last[0])}` : ""}. Times, what's sold out, family prices and Christmas events nearby.`,
    `Christmas trains in ${sn} this weekend (${dd}): times, what's sold out, family prices and Christmas events nearby.`, `Christmas trains in ${sn} this weekend: times, what's sold out and family prices.`];
  const desc = descs.find((x) => x.length <= 160) || trClip(descs[descs.length - 1], 158);
  g[0].name = title0; g[0].description = desc;
  const ld = `<script type="application/ld+json" id="rtt-tr-ld">${trJson({ "@context": "https://schema.org", "@graph": g })}</script>`;
  // nothing running this weekend or today and nothing in season: kept out of the index until trains run again
  const robots = !todayL.length && !wkL.length && !seasonL.length ? "noindex, follow" : "index, follow";
  return trShell(guideHtml, { title: title0, desc, url, body, ld, img, robots }, deps);
}

/* ---------- Christmas trains near a big city (/christmas-train-rides/near/<city>), Dec 3 2026 ---------- */
// Search Console (14 days to Dec 3 2026): people search by their own city ("christmas train chicago" 8,483 impressions,
// Seattle 769, Boston 540, Long Island 537, New Orleans 510) and Google shows a state guide at position 7 to 10. Matt:
// "we can not have thin pages and they need to be unique and drive the user experience and page views". So a city gets
// a page only with 5 or more live rides within about 130 miles (2.5 hours), and everything on it is worked out for that
// city: distance, direction and drive time from downtown, the best pick for each kind of family, this weekend's
// departures, Christmas events in the city and near each ride, the nearest licensed Polar Express even when it is farther,
// and links to every ride page, the state guides, the states' weekend pages and the other city pages nearby.
var TR_NEAR = TR_HUB + "/near";
var TR_METRO_MI = 100, TR_METRO_MIN = 5;
var TR_METROS = [
  { slug: "chicago", name: "Chicago", short: "Chicago", st: "illinois", ab: "IL", lat: 41.8781, lng: -87.6298, ev: "/christmas-events/chicago-il", from: "the Loop" },
  { slug: "new-york-city", name: "New York City", short: "NYC", st: "new-york", ab: "NY", lat: 40.7128, lng: -74.006, ev: "/christmas-events/new-york-ny", from: "Midtown Manhattan" },
  { slug: "long-island", name: "Long Island", short: "Long Island", st: "new-york", ab: "NY", lat: 40.79, lng: -73.13, ev: null, from: "the middle of the island, around Ronkonkoma",
    // off the island every road runs back west over the Throgs Neck Bridge, not across the Sound
    via: { lat: 40.8016, lng: -73.7929, name: "the Throgs Neck Bridge" }, local: (t) => t.st === "NY" && t.lng > -73.76 && t.lat > 40.55 && t.lat < 41.2 },
  { slug: "boston", name: "Boston", short: "Boston", st: "massachusetts", ab: "MA", lat: 42.3601, lng: -71.0589, ev: "/christmas-events/boston-ma", from: "downtown Boston" },
  { slug: "seattle", name: "Seattle", short: "Seattle", st: "washington", ab: "WA", lat: 47.6062, lng: -122.3321, ev: "/christmas-events/seattle-wa", from: "downtown Seattle" },
  { slug: "portland", name: "Portland", short: "Portland", st: "oregon", ab: "OR", lat: 45.5152, lng: -122.6784, ev: "/christmas-events/portland-or", from: "downtown Portland" },
  { slug: "san-francisco-bay-area", name: "the San Francisco Bay Area", short: "the Bay Area", st: "california", ab: "CA", lat: 37.7749, lng: -122.4194, ev: "/christmas-events/san-francisco-ca", from: "San Francisco" },
  { slug: "sacramento", name: "Sacramento", short: "Sacramento", st: "california", ab: "CA", lat: 38.5816, lng: -121.4944, ev: "/christmas-events/sacramento-ca", from: "downtown Sacramento" },
  { slug: "milwaukee", name: "Milwaukee", short: "Milwaukee", st: "wisconsin", ab: "WI", lat: 43.0389, lng: -87.9065, ev: "/christmas-events/milwaukee-wi", from: "downtown Milwaukee" },
  { slug: "philadelphia", name: "Philadelphia", short: "Philadelphia", st: "pennsylvania", ab: "PA", lat: 39.9526, lng: -75.1652, ev: "/christmas-events/philadelphia-pa", from: "Center City" },
  { slug: "washington-dc", name: "Washington, DC", short: "DC", st: "maryland", ab: "DC", lat: 38.9072, lng: -77.0369, ev: null, from: "the National Mall" },
  { slug: "baltimore", name: "Baltimore", short: "Baltimore", st: "maryland", ab: "MD", lat: 39.2904, lng: -76.6122, ev: "/christmas-events/baltimore-md", from: "the Inner Harbor" },
  { slug: "pittsburgh", name: "Pittsburgh", short: "Pittsburgh", st: "pennsylvania", ab: "PA", lat: 40.4406, lng: -79.9959, ev: "/christmas-events/pittsburgh-pa", from: "downtown Pittsburgh" },
  { slug: "columbus", name: "Columbus", short: "Columbus", st: "ohio", ab: "OH", lat: 39.9612, lng: -82.9988, ev: "/christmas-events/columbus-oh", from: "downtown Columbus" },
  { slug: "cleveland", name: "Cleveland", short: "Cleveland", st: "ohio", ab: "OH", lat: 41.4993, lng: -81.6944, ev: "/christmas-events/cleveland-oh", from: "downtown Cleveland" },
  { slug: "detroit", name: "Detroit", short: "Detroit", st: "michigan", ab: "MI", lat: 42.3314, lng: -83.0458, ev: "/christmas-events/detroit-mi", from: "downtown Detroit" },
  { slug: "charlotte", name: "Charlotte", short: "Charlotte", st: "north-carolina", ab: "NC", lat: 35.2271, lng: -80.8431, ev: "/christmas-events/charlotte-nc", from: "Uptown Charlotte" },
  { slug: "denver", name: "Denver", short: "Denver", st: "colorado", ab: "CO", lat: 39.7392, lng: -104.9903, ev: "/christmas-events/denver-co", from: "downtown Denver" },
  { slug: "minneapolis-st-paul", name: "Minneapolis-St. Paul", short: "the Twin Cities", st: "minnesota", ab: "MN", lat: 44.9778, lng: -93.265, ev: "/christmas-events/minneapolis-mn", from: "downtown Minneapolis" },
  { slug: "new-orleans", name: "New Orleans", short: "New Orleans", st: "louisiana", ab: "LA", lat: 29.9511, lng: -90.0715, ev: "/christmas-events/new-orleans-la", from: "the French Quarter" }
];
function trCap1(x) { return x.replace(/^\w/, (c) => c.toUpperCase()); }
function trMetroUrl(m) { return `${TR_NEAR}/${m.slug}`; }
function trMetroTitleName(m) { return m.name.replace(/^the /, ""); }
function trMetroCap(s) { return s.replace(/^the /, "The "); }
// rough drive time from straight-line miles: roads run about a quarter longer, at about 50 mph door to door, to the
// nearest quarter hour. Always shown as "about" with the straight-line miles beside it.
function trDriveMin(mi) { return Math.max(15, Math.round((mi * 1.25 / 50 * 60) / 15) * 15); }
function trDriveLabel(mi) { const m = trDriveMin(mi), h = Math.floor(m / 60), r = m % 60; return h ? `${h} hr${r ? ` ${r} min` : ""}` : `${m} min`; }
function trBearingDeg(a, b) { const r = Math.PI / 180, y = Math.sin((b.lng - a.lng) * r) * Math.cos(b.lat * r), x = Math.cos(a.lat * r) * Math.sin(b.lat * r) - Math.sin(a.lat * r) * Math.cos(b.lat * r) * Math.cos((b.lng - a.lng) * r); return (Math.atan2(y, x) / r + 360) % 360; }
function trBearing(a, b) {
  const r = Math.PI / 180, y = Math.sin((b.lng - a.lng) * r) * Math.cos(b.lat * r), x = Math.cos(a.lat * r) * Math.sin(b.lat * r) - Math.sin(a.lat * r) * Math.cos(b.lat * r) * Math.cos((b.lng - a.lng) * r);
  const deg = (Math.atan2(y, x) / r + 360) % 360;
  return ["north", "northeast", "east", "southeast", "south", "southwest", "west", "northwest"][Math.round(deg / 45) % 8];
}
// the rides near a city: live ones within the radius, nearest first, with miles and direction (memoised per data load)
function trMetroRides(m, T) {
  T._metro = T._metro || new Map();
  if (T._metro.has(m.slug)) return T._metro.get(m.slug);
  const off = (t) => t.status === "postponed" || t.status === "cancelled";
  const all = T.uniq.filter((t) => !t.dup_of && t.lat != null && t.page).map((t) => m.via && !m.local(t) ? { t, mi: trMiles(m, m.via) + trMiles(m.via, t), dir: trBearing(m.via, t), deg: trBearingDeg(m, t), via: m.via.name } : { t, mi: trMiles(m, t), dir: trBearing(m, t), deg: trBearingDeg(m, t) }).sort((a, b) => a.mi - b.mi);
  const r = { all, near: all.filter((x) => x.mi <= (m.mi || TR_METRO_MI) && !off(x.t)), offNear: all.filter((x) => x.mi <= (m.mi || TR_METRO_MI) && off(x.t)) };
  T._metro.set(m.slug, r);
  return r;
}
function trMetroLive(m, T) { return trMetroRides(m, T).near.filter((x) => trDayState(x.t, trLocal(x.t.tz).day) !== "ended"); }
function trMetroOk(m, T) { return trMetroLive(m, T).length >= TR_METRO_MIN; }
function trMetrosFor(t, T) { return TR_METROS.filter((m) => trMetroOk(m, T) && trMetroLive(m, T).some((x) => x.t === t)); }
var TR_MT_CSS = `<style id="rtt-mt-css">
/* anchors land below the sticky Christmas Live bar, the promo bar and the jump bar (about 150px on a phone) */
.rtt-post [id],.rtt-ag [id],.rtt-mt [id]{scroll-margin-top:160px}
svg.rtt-lights{display:none!important}
.rtt-mt__tw{margin:12px 0 0;overflow-x:auto;-webkit-overflow-scrolling:touch;border-radius:16px;border:1px solid rgba(43,38,34,.12);background:#fff}
.rtt-post table.rtt-mt__t{width:100%;min-width:640px;margin:0!important;border-collapse:collapse;font:600 14px/1.4 "Nunito",sans-serif;color:#2b2622}
.rtt-mt__t th{position:sticky;top:0;padding:10px 12px;background:#152033;color:#f2c14e;font:800 11px/1.3 "Nunito",sans-serif;letter-spacing:.1em;text-transform:uppercase;text-align:left;white-space:nowrap}
.rtt-mt__t td{padding:10px 12px;border-top:1px solid rgba(43,38,34,.08);vertical-align:top}
.rtt-mt__t tr:nth-child(even) td{background:#fbf8f2}
.rtt-post .rtt-mt__t td a{color:#b8443a!important;font-weight:800;text-decoration:underline;text-underline-offset:2px}
.rtt-mt__t td small{display:block;color:#6b625b;font-weight:600}
.rtt-mt__t .is-sold{color:#8c2f26;font-weight:800}.rtt-mt__t .is-few{color:#8a5a00;font-weight:800}.rtt-mt__t .is-open{color:#24553f;font-weight:800}.rtt-mt__t .is-ended{color:#6b625b}
.rtt-post .rtt-mt__sort{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0}
.rtt-post .rtt-mt__note{margin:8px 0 0!important;font:600 13px/1.5 "Nunito",sans-serif!important;color:#6b625b!important}
.rtt-post .rtt-wkr__dr{margin:2px 0 6px!important;font:800 14px/1.4 "Nunito",sans-serif!important;color:#24553f!important}
.rtt-mt__map{margin:14px 0 0;padding:14px;border-radius:20px;background:radial-gradient(120% 100% at 50% 0%,#22324a 0%,#152033 75%);color:#c9d2e0}
.rtt-mt__map svg{display:block;width:100%;max-width:520px;height:auto;margin:0 auto}
.rtt-mt__map a{cursor:pointer}.rtt-mt__map a:focus-visible circle,.rtt-mt__map a:hover circle{stroke:#fff;stroke-width:3}
.rtt-post .rtt-mt__lg{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 16px;margin:8px 0 0!important;padding:0!important;list-style:none!important;font:700 12.5px/1.4 "Nunito",sans-serif;color:#c9d2e0}
.rtt-post .rtt-mt__lg li{margin:0!important;padding:0!important}.rtt-post .rtt-mt__lg li::before{content:none!important;display:none!important}
.rtt-mt__lg i{display:inline-block;width:10px;height:10px;margin-right:6px;border-radius:50%;vertical-align:-1px}
.rtt-post .rtt-mt__cap{margin:8px 0 0!important;font:600 13.5px/1.5 "Nunito",sans-serif!important;color:#c9d2e0!important;text-align:center}
.rtt-wkr__top{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:start}
.rtt-wkr__img{width:92px;height:92px;border-radius:14px;object-fit:cover;background:#eee}
.rtt-mt__st{display:inline-block;margin:0 0 6px;padding:2px 10px;border-radius:999px;font:800 12px/1.6 "Nunito",sans-serif}
.rtt-mt__st.is-open{background:#e3f1e8;color:#24553f}.rtt-mt__st.is-few{background:#fbefd2;color:#7a5200}.rtt-mt__st.is-sold{background:#f1e4e2;color:#8c2f26}.rtt-mt__st.is-ended,.rtt-mt__st.is-post{background:#eee;color:#555}
.rtt-post .rtt-mt__ev .rtt-fold{margin:8px 0 0!important}
.rtt-mt__sep{display:none}
.rtt-post ul.rtt-mt__evl{list-style:none!important;margin:8px 0 0!important;padding:0!important;display:grid;gap:6px}
.rtt-post ul.rtt-mt__evl li{margin:0!important;padding:0!important}.rtt-post ul.rtt-mt__evl li::before{content:none!important;display:none!important}
.rtt-post .rtt-mt__evl a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;align-items:center;padding:10px 14px;border-radius:14px;background:#fff;border:1px solid rgba(43,38,34,.1);color:#2b2622!important;text-decoration:none!important}
.rtt-post .rtt-mt__evl a:hover{border-color:#b8443a}
.rtt-mt__evn{font:700 15px/1.3 "Fraunces",Georgia,serif;color:#2b2622}.rtt-mt__evm{font:600 12.5px/1.4 "Nunito",sans-serif;color:#6b625b}.rtt-mt__evm b{color:#b8443a}
.rtt-mt__evg{grid-row:span 2;color:#b8443a;font-size:18px}
.rtt-post a.rtt-mt__evall{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:10px 0 4px;min-height:46px;padding:11px 16px;border-radius:14px;background:#152033;color:#fff!important;font:800 14.5px/1.25 "Nunito",sans-serif;text-decoration:none!important}
.rtt-mt__cta{display:flex;flex-wrap:wrap;gap:8px 10px;margin:12px 0 0}
.rtt-post a.rtt-mt__go{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:11px 18px;border-radius:14px;background:#b8443a;color:#fff!important;font:800 15px/1.25 "Nunito",sans-serif;text-decoration:none!important;box-shadow:0 2px 0 #8c2f26}
.rtt-post a.rtt-mt__go:hover{background:#9c3830}.rtt-post a.rtt-mt__go.is-sold{background:#152033;box-shadow:0 2px 0 #0b1220}
.rtt-post a.rtt-mt__go b{font-weight:800}.rtt-post a.rtt-mt__go span[aria-hidden]{font-size:18px;line-height:1}
.rtt-post a.rtt-mt__alt{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:10px 16px;border-radius:14px;background:#fff;border:2px solid rgba(43,38,34,.16);color:#2b2622!important;font:800 14px/1.25 "Nunito",sans-serif;text-decoration:none!important}
.rtt-post a.rtt-mt__alt:hover{border-color:#24553f;color:#24553f!important}
.rtt-mt__alt svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
@media (max-width:620px){.rtt-post a.rtt-mt__go{width:100%;justify-content:space-between}.rtt-post a.rtt-mt__alt{width:100%;justify-content:flex-start}}
@media (max-width:620px){
.rtt-mt__sep{display:inline}
.rtt-mt__tw{overflow:visible;border:0;background:none}
.rtt-post table.rtt-mt__t{min-width:0;display:block}.rtt-mt__t thead{display:none}.rtt-mt__t tbody{display:grid;gap:8px}
.rtt-mt__t tr{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;padding:11px 14px;border-radius:14px;background:#fff!important;border:1px solid rgba(43,38,34,.12)}
.rtt-mt__t td{display:block;padding:0;border:0;background:none!important;font-size:14px}
.rtt-mt__t td:nth-child(1){grid-column:1;grid-row:1;font-size:15.5px}.rtt-mt__t td:nth-child(1) small{display:inline;margin-left:6px}
.rtt-mt__t td:nth-child(6){grid-column:2;grid-row:1;text-align:right;font-size:12.5px}
.rtt-mt__t td:nth-child(2){grid-column:1;grid-row:2}.rtt-mt__t td:nth-child(2) small{display:inline;margin-left:4px}.rtt-mt__t td:nth-child(2) small::before{content:"· "}
.rtt-mt__t td:nth-child(4){grid-column:2;grid-row:2;text-align:right;font-weight:800}
.rtt-mt__t td:nth-child(3){grid-column:1/-1;grid-row:3;color:#24553f;font-size:13px}.rtt-mt__t td:nth-child(3) br{display:none}.rtt-mt__t td:nth-child(3) small{color:#6b625b}
.rtt-mt__t td:nth-child(5){display:none}
.rtt-wkr__img{width:76px;height:76px}}
</style>`;
var TR_MT_JS = `<script id="rtt-mt-js">(function(){var g=document.querySelector("[data-mt-sort]"),tb=document.querySelector("[data-mt-tb]");if(!g||!tb)return;
g.addEventListener("click",function(e){var b=e.target.closest("button[data-k]");if(!b)return;var k=b.getAttribute("data-k");[].forEach.call(g.querySelectorAll("button"),function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
var rows=[].slice.call(tb.querySelectorAll("tr"));rows.sort(function(a,c){var x=a.getAttribute("data-"+k),y=c.getAttribute("data-"+k);return (x===""?1e9:+x)-(y===""?1e9:+y)});rows.forEach(function(r){tb.appendChild(r)});
try{window.gtag&&gtag("event","train_metro_sort",{key:k,city:g.getAttribute("data-city")})}catch(x){}});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-mt-go]");if(a)try{window.gtag&&gtag("event","train_metro_link",{kind:a.getAttribute("data-mt-go"),href:a.getAttribute("href")})}catch(x){}});})();</script>`;
// the city's own Christmas events from the events database (about 20 miles around the centre), this weekend's first,
// then the soonest; train rides are left out (they are on the page already). Cached six hours per city per day.
async function trMetroEvents(env, m, T) {
  if (!env || !env.EVENTS_DB) return null;
  const day = trLocal((trMetroRides(m, T).all[0] || {}).t?.tz || "America/Chicago").day, end = `${TR_YEAR}-12-31`;
  const key = `https://rtt-trains.internal/metro-ev/${m.slug}/${day}`;
  try { const hit = await caches.default.match(key); if (hit) return await hit.json(); } catch (e) { }
  let rows = [];
  try { rows = (await env.EVENTS_DB.prepare(TR_DAYOUT_SQL).bind(TR_YEAR, day, end, m.lat - 0.3, m.lat + 0.3, m.lng - 0.4, m.lng + 0.4).all()).results || []; }
  catch (e) { console.log("metro events", e && e.message); return null; }
  const out = trMetroEventsPick(m, T, rows, day);
  try { await caches.default.put(key, new Response(JSON.stringify(out), { headers: { "content-type": "application/json", "cache-control": "public, max-age=21600" } })); } catch (e) { }
  return out;
}
function trMetroEventsPick(m, T, rows, day) {
  const wk = trWeekend(day), seen = new Set();
  return rows.map((x) => ({ ...x, d: trMiles(m, { lat: +x.lat, lng: +x.lng }) }))
    .filter((x) => x.slug && x.name && x.d <= 20 && !T.byPage.has(`/christmas-events/${x.slug}`) && !seen.has(x.slug) && seen.add(x.slug))
    .map((x) => ({ slug: x.slug, name: x.name, city: x.city || "", st: x.st || "", d: Math.round(x.d), start: x.start_date, end: x.end_date, free: !!x.is_free, wk: wk.some((d) => d >= x.start_date && d <= x.end_date) && (wk.includes(x.start_date) || wk.includes(x.end_date) || (Date.parse(x.end_date) - Date.parse(x.start_date)) / 864e5 <= 7) }))
    .sort((a, b) => b.wk - a.wk || a.start.localeCompare(b.start) || a.d - b.d).slice(0, 8);
}
function trMetroPage(guideHtml, m, T, deps, img, cityEv) {
  const R = trMetroRides(m, T);
  const L = trLocal((R.near[0] || R.all[0]).t.tz), day = L.day, wk = trWeekend(day), url = TR_SITE + trMetroUrl(m);
  const ended = (x) => trDayState(x.t, day) === "ended";
  const near = R.near.filter((x) => !ended(x)), done = R.near.filter(ended);
  if (near.length < TR_METRO_MIN) return null;
  const town = (t) => String(t.town || "").split(" to ")[0], nm = (t) => t.licensed && town(t) ? `${town(t)} Polar Express` : trShortName(t).replace(/\s*!+/g, "");
  const NM = trMetroTitleName(m), Cap = trMetroCap(m.name);
  const where = (t) => `${town(t)}, ${t.st}`;
  const VC = (k, arr) => trV({ id: m.slug }, k, arr);
  const away = (x) => trV({ id: `${m.slug}|${x.t.id}` }, "away", [`about ${Math.max(5, Math.round(x.mi / 5) * 5)} miles ${x.dir}, roughly ${trDriveLabel(x.mi)} by car`, `${Math.max(5, Math.round(x.mi / 5) * 5)} miles to the ${x.dir}, a drive of about ${trDriveLabel(x.mi)}`, `around ${trDriveLabel(x.mi)} ${x.dir} by car (${Math.max(5, Math.round(x.mi / 5) * 5)} miles)`]) + (x.via ? ` by way of ${x.via}` : "");
  const A = (t, k) => `<a href="${trEsc(t.page)}" data-mt-go="${k || "ride"}">${trEsc(nm(t))}</a>`;
  const states = [...new Set(near.map((x) => x.t.state))];
  const stNames = states.map((s) => TR_STATE_NAMES[(T.byState.get(s) || [{}])[0].st] || s);
  const cs = (x) => trCmpState(x.t, day);
  const open = near.filter((x) => cs(x)[0] <= 1), sold = near.filter((x) => cs(x)[2] === "sold");
  const wkN = near.filter((x) => trRunsOn(x.t, wk).length), todayN = wk.includes(day) ? [] : near.filter((x) => trDayState(x.t, day) === "runs");
  const lic = near.filter((x) => x.t.licensed), licAny = R.all.find((x) => x.t.licensed && !ended(x) && x.t.status !== "postponed" && x.t.status !== "cancelled");
  const first = near[0];
  const openFirst = near.find((x) => cs(x)[0] <= 1);
  const used = new Map(), by = (f, s) => { const c = near.filter((x) => cs(x)[0] <= 1 && f(x)).sort(s || ((a, b) => a.mi - b.mi)); const x = c.find((y) => !(used.get(y) >= 1)) || c[0]; if (x) used.set(x, (used.get(x) || 0) + 1); return x; };
  used.set(cs(near[0])[0] <= 1 ? near[0] : openFirst || near[0], 1);
  const fam = near.filter((x) => cs(x)[0] <= 1).map((x) => [x, trFamily4(x.t)]).filter((y) => y[1] != null).sort((a, b) => a[1] - b[1])[0];
  const cheap = by((x) => x.t.free || x.t.price_low > 0, (a, b) => (a.t.free ? 0 : a.t.price_low) - (b.t.free ? 0 : b.t.price_low) || a.mi - b.mi);
  const steam = by((x) => x.t.steam), eve = by((x) => x.t.evening), santa = by((x) => x.t.santa), dinner = by((x) => x.t.dinner);
  const short = by((x) => x.t.minutes > 0 && x.t.minutes <= 75, (a, b) => a.t.minutes - b.t.minutes || a.mi - b.mi);
  const nextOf = (t) => trNextRun(t, day);
  // the lede, in plain sentences for this city
  const sum = [
    VC("l1", [`Rally found ${trPlural(near.length, "Christmas train ride")} within about ${TR_METRO_MI} miles of ${m.name} for ${TR_YEAR}, in ${trList(stNames)}.`, `From ${m.from}, ${trPlural(near.length, "Christmas train")} ${near.length === 1 ? "is" : "are"} within a 2.5-hour drive this ${TR_YEAR} season, spread across ${trList(stNames)}.`, `${trCap1(m.name)} families have ${near.length} Christmas trains within about ${TR_METRO_MI} miles in ${TR_YEAR}, in ${trList(stNames)}.`]),
    `The closest is ${nm(first.t)} in ${where(first.t)}, ${away(first)} from ${m.from}.`,
    lic.length ? `${lic.length === 1 ? "The licensed Polar Express nearby is" : "The licensed Polar Express rides nearby are"} in ${trList(lic.map((x) => `${town(x.t)} (${Math.round(x.mi / 5) * 5} miles)`))}.`
      : licAny ? `None of them is the licensed Polar Express; the nearest is in ${where(licAny.t)}, about ${Math.round(licAny.mi / 10) * 10} miles from ${m.from}.` : "",
    wkN.length ? `${trPlural(wkN.length, "of them runs", "of them run")} this weekend.` : "None lists a departure this weekend.",
    sold.length ? `${trPlural(sold.length, "is", "are")} sold out.`.replace(/^(\d+) (is|are)/, (q, n, v) => `${n} ${v}`) : ""
  ].filter(Boolean).join(" ").replace(/(\d+) is sold out\./, "$1 is sold out.");
  const glance = [
    ["Closest", `${Math.max(5, Math.round(first.mi / 5) * 5)} mi<small>${trEsc(nm(first.t))}, ${trEsc(town(first.t))}${cs(first)[0] >= 2 ? ` (${trEsc(cs(first)[1].toLowerCase())})` : ""}</small>`],
    lic.length ? ["Polar Express", `${Math.round(lic[0].mi / 5) * 5} mi<small>${trEsc(where(lic[0].t))}</small>`] : licAny ? ["Polar Express", `${Math.round(licAny.mi / 10) * 10} mi<small>nearest, ${trEsc(where(licAny.t))}</small>`] : null,
    ["This weekend", `${wkN.length}<small>${wkN.length ? `of ${near.length} running` : "none listed"}</small>`],
    fam ? ["Family of four", `${trMoney(fam[1])}<small>on ${trEsc(nm(fam[0].t))}</small>`] : null
  ].filter(Boolean);
  // the best pick for each kind of family, from the data
  const picks = [
    cs(first)[0] <= 1 ? ["Closest", first, `${away(first)}${first.t.licensed ? ", and it is the licensed Polar Express" : ""}.`]
      : openFirst ? ["Closest with tickets", openFirst, `${away(openFirst)}. The closest of all, ${nm(first.t)} in ${town(first.t)}, is ${cs(first)[1].toLowerCase()}.`] : ["Closest", first, `${away(first)}.`],
    lic[0] && lic[0] !== first ? ["Polar Express", lic[0], `the licensed ride, ${away(lic[0])}.`] : null,
    santa && santa !== first ? ["Santa on board", santa, `${away(santa)}.`] : null,
    short ? ["Short ride for toddlers", short, `about ${trMinLabel(short.t.minutes)} on the train, ${Math.round(short.mi / 5) * 5} miles out.`] : null,
    steam ? ["Steam engine", steam, `${away(steam)}.`] : null,
    eve ? ["After dark, with lights", eve, `evening departures, ${Math.round(eve.mi / 5) * 5} miles out.`] : null,
    dinner ? ["Dinner on board", dinner, `${away(dinner)}.`] : null,
    fam ? ["Lowest for a family of four", fam[0], `${trMoney(fam[1])} for 2 adults and 2 kids, before fees.`] : cheap ? ["Lowest fare", cheap, `${trPrice(cheap.t).toLowerCase()}.`] : null
  ].filter(Boolean);
  const pickHtml = `<ul class="rtt-wkh" role="list">${picks.map(([k, x, why]) => `<li><b>${trEsc(k)}</b>${A(x.t, "pick")} in ${trEsc(where(x.t))}: ${trEsc(why)}</li>`).join("")}</ul>`;
  // compare by drive: a table that sorts by distance, next date or price
  const stTxt = (x) => { const s = cs(x); return `<span class="is-${s[2] === "post" ? "ended" : s[2]}">${trEsc(s[1])}</span>`; };
  const rows = near.map((x) => {
    const t = x.t, n = nextOf(t), f4 = trFamily4(t);
    return `<tr data-mi="${Math.round(x.mi)}" data-nx="${n ? Date.parse(n) / 864e5 : ""}" data-px="${t.free ? 0 : t.price_low ?? ""}"><td>${A(t, "table")}<small>${trEsc(where(t))}</small></td><td data-l="From ${trEsc(m.short)}">${Math.max(5, Math.round(x.mi / 5) * 5)} mi ${trEsc(x.dir)}<small>about ${trDriveLabel(x.mi)}${x.via ? ", via the bridge" : ""}</small></td><td data-l="This weekend">${(() => { const r = trRunsOn(t, wk); return r.length ? r.map((d) => `${WDN[trWd(d)].slice(0, 3)} ${trWkTimes(t, d).slice(0, 2).map(trTime).join(", ") || ""}${trWkSold(t, d) ? " (sold out)" : ""}`.trim()).join('<br><span class="rtt-mt__sep"> · </span>') : `<small>Next ${n ? trEsc(trDateShort(n)) : "to come"}${n && !t.exact ? ", in season" : ""}</small>`; })()}</td><td data-l="Price">${trEsc(trPrice(t) || "See ride")}</td><td data-l="Ride length">${t.minutes ? trEsc(trMinLabel(t.minutes)) : "Not listed"}</td><td data-l="Tickets">${stTxt(x)}</td></tr>`;
  }).join("");
  const table = `<div class="rtt-wkf rtt-mt__sort" role="group" aria-label="Sort the rides" data-mt-sort data-city="${trEsc(m.slug)}"><button type="button" data-k="mi" aria-pressed="true">Nearest</button><button type="button" data-k="nx" aria-pressed="false">Next date</button><button type="button" data-k="px" aria-pressed="false">Lowest price</button></div>
<div class="rtt-mt__tw"><table class="rtt-mt__t"><caption class="rtt-tr-sr">Christmas train rides near ${trEsc(NM)}, by distance from ${trEsc(m.from)}</caption><thead><tr><th scope="col">Ride</th><th scope="col">From ${trEsc(m.short)}</th><th scope="col">This weekend</th><th scope="col">Price</th><th scope="col">Ride length</th><th scope="col">Tickets</th></tr></thead><tbody data-mt-tb>${rows}</tbody></table></div>
<p class="rtt-mt__note">${trEsc(VC("note", [`Miles are straight-line from ${m.from}; drive times are Rally's estimate for normal traffic. Allow more on December weekends.`, `Distances run as the crow flies from ${m.from}, and the drive times assume ordinary traffic, so pad them on a December Saturday.`, `Straight-line miles from ${m.from}. Drive times are estimates; ${m.short} holiday traffic can add a lot.`]))}</p>`;
  // this weekend's departures
  const wkRows = wkN.flatMap((x) => trRunsOn(x.t, wk).map((d) => [d, x, trWkTimes(x.t, d)])).sort((a, b) => a[0].localeCompare(b[0]) || String(a[2][0] || "99").localeCompare(String(b[2][0] || "99")));
  const firstWk = wkRows.find((y) => y[2].length), lastWk = [...wkRows].reverse().find((y) => y[2].length);
  const soldAll = wkN.filter((x) => trRunsOn(x.t, wk).every((d) => trWkSold(x.t, d)));
  const wkSec = wkN.length ? `<section class="rtt-wk__sec" id="this-weekend" aria-labelledby="mt-wk"><h2 class="rtt-wk__h2" id="mt-wk">This weekend near ${trEsc(NM)}</h2><p class="rtt-wk__a">${trPlural(wkN.length, "train")} ${wkN.length === 1 ? "runs" : "run"} ${wk.map((d) => trDateLong(d)).join(" and ")}${firstWk ? `: the earliest is ${A(firstWk[1].t, "weekend")} at ${trTime(firstWk[2][0])} ${WDN[trWd(firstWk[0])]}${lastWk && lastWk !== firstWk ? `, the latest ${A(lastWk[1].t, "weekend")} at ${trTime(lastWk[2][lastWk[2].length - 1])} ${WDN[trWd(lastWk[0])]}` : ""}` : ""}.${soldAll.length ? ` Sold out all weekend: ${trList(soldAll.map((x) => A(x.t, "weekend")))}.` : ""} The table above has each ride's weekend times, and each state's weekend page has the full board.</p><div class="rtt-tr__chips rtt-wkn2">${states.map((s) => `<a class="rtt-tr__chip" href="${trWkUrl(s)}" data-mt-go="state-weekend">${trEsc(TR_STATE_NAMES[(T.byState.get(s) || [{}])[0].st] || s)} this weekend</a>`).join("")}</div></section>` : "";
  // one card per ride, with how to get there from this city
  const counts = new Map(); for (const v of Object.values(T.links || {})) for (const [p, n, c] of (v && v.cities) || []) counts.set(p, [n, c]);
  for (const t of T.uniq) if (t.near_city) counts.set(t.near_city[0], [t.near_city[1], t.near_city[2]]);
  // each card describes the ride from this city: its place in the city's list by distance, price, ride length and date,
  // what lies the same way, and the events near the depot. The plain facts are in the table above.
  const ord = (k, a, f) => { const v = near.filter((y) => f(y) != null).sort((p, q) => f(p) - f(q)); const r = v.indexOf(a); return r < 0 ? null : [r + 1, v.length]; };
  const ordw = (n) => ["", "", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"][n] || `${n}th`;
  // two buttons per ride: the ride page, named for what is waiting there (the next train, how many are left, or returned
  // seats when it is sold out), and the most useful next step for this family (a ride with seats, the calendar, a pair)
  const calSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M12 13v4M10 15h4"/></svg>';
  const seatSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l4 4 10-10"/></svg>';
  const pairSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17h16M7 17V9h10v8M9 9V6h6v3"/></svg>';
  const ctas = (x) => {
    const t = x.t, s = cs(x), n = nextOf(t), V = (k, arr) => trV({ id: `${m.slug}|${t.id}` }, k, arr);
    const left = trDeps(t).filter(([d]) => d >= day && !trWkSold(t, d)), daysLeft = new Set(left.map(([d]) => d)).size;
    const n1 = (left[0] || [])[0] || n, ts = n1 ? (trDeps(t).filter(([d, hm]) => d === n1 && !trWkSold(t, d)).map(([, hm]) => hm).filter(Boolean).sort()) : [], kind = t.licensed ? "Polar Express" : /trolley/i.test(nm(t)) ? "trolley" : t.santa ? "Santa train" : "Christmas train";
    const when = n1 ? `${n1 === day ? "today" : WDN[trWd(n1)].slice(0, 3) + " " + trDateShort(n1)}${ts[0] ? ` at ${trTime(ts[0])}` : ""}` : "";
    let go;
    if (s[2] === "sold") go = `<a class="rtt-mt__go is-sold" href="${trEsc(t.page)}" data-mt-go="cta-sold"><span>${trEsc(V("gs", [`Check ${town(t)} for returned seats`, `${town(t)} is sold out: see if seats come back`, `Watch for returned ${town(t)} seats`]))}</span><span aria-hidden="true">→</span></a>`;
    else if (s[2] === "ended") go = `<a class="rtt-mt__go" href="${trEsc(t.page)}" data-mt-go="cta-ride"><span>${trEsc(`${nm(t)}: what it is like, for ${TR_YEAR + 1}`)}</span><span aria-hidden="true">→</span></a>`;
    else if (!n) go = `<a class="rtt-mt__go" href="${trEsc(t.page)}" data-mt-go="cta-ride"><span>${trEsc(V("gn", [`${trCap1(town(t))} ${kind}: how to get ${TR_YEAR} tickets`, `${trCap1(town(t))} dates are not posted yet: what we know`]))}</span><span aria-hidden="true">→</span></a>`;
    else go = `<a class="rtt-mt__go" href="${trEsc(t.page)}" data-mt-go="cta-ride"><span>${trEsc(t.exact && daysLeft > 1
      ? V("g", [`See all ${daysLeft} ${town(t)} ${kind} dates, next ${when}`, `${trCap1(town(t))} ${kind}: ${when} and ${daysLeft - 1} more ${daysLeft - 1 === 1 ? "day" : "days"}`, `Pick ${/^[aeiou]/i.test(town(t)) ? "an" : "a"} ${town(t)} departure: ${when} first`])
      : t.exact ? V("g", [`${trCap1(town(t))} ${kind} times for ${when}`, `See the ${town(t)} ${kind} on ${when}`])
      : V("g", [`${trCap1(town(t))} ${kind} dates and times`, `Check the ${town(t)} calendar, ${trSpan(t)}`]))}${t.free ? " · <b>free</b>" : t.price_low > 0 ? ` · <b>from ${trMoney(t.price_low)}</b>` : ""}</span><span aria-hidden="true">→</span></a>`;
    let alt = "";
    if (s[2] === "sold") { const o = near.filter((y) => y !== x && cs(y)[0] <= 1).sort((a, b) => trMiles(t, a.t) - trMiles(t, b.t))[0]; if (o) alt = `<a class="rtt-mt__alt" href="#mt-${trEsc(o.t.id)}" data-mt-go="cta-alt">${seatSvg}<span>${trEsc(`Seats left: ${nm(o.t)}, ${Math.max(5, Math.round(trMiles(t, o.t) / 5) * 5)} mi away`)}</span></a>`; }
    else if (n && t.exact) { const ics = trIcsHref(t, day); if (ics) alt = `<a class="rtt-mt__alt" href="${ics.href}" download="${ics.file}" data-mt-go="cta-cal">${calSvg}<span>${trEsc(`Add ${WDN[trWd(ics.d)].slice(0, 3)} ${trDateShort(ics.d)} to your calendar`)}</span></a>`; }
    if (!alt) { const pr = near.filter((y) => y !== x && trMiles(t, y.t) <= 30 && cs(y)[0] <= 1).sort((a, b) => trMiles(t, a.t) - trMiles(t, b.t))[0]; if (pr) alt = `<a class="rtt-mt__alt" href="#mt-${trEsc(pr.t.id)}" data-mt-go="cta-pair">${pairSvg}<span>${trEsc(`Two-train day: add ${nm(pr.t)}`)}</span></a>`; }
    const so = trSoldBtn(t, day, "city_card");
    return `<div class="rtt-mt__cta">${trBookBtn(t, day, "city_card", "rtt-bi--lg") || so}${so ? go.replace(/<span>[^<]*<\/span>/, `<span>${trEsc(nm(t))} page: returned seats and ${TR_YEAR + 1}</span>`) : go}${alt}</div>`;
  };
  const card = (x, i) => {
    const t = x.t, n = nextOf(t), f4 = trFamily4(t), di = near.indexOf(x), bk = trBk(t);
    const pair = near.filter((y) => y !== x && trMiles(t, y.t) <= 30).sort((a, b) => trMiles(t, a.t) - trMiles(t, b.t))[0];
    const fare = f4 != null ? ord("f4", x, (y) => trFamily4(y.t)) : ord("px", x, (y) => trFamily4(y.t) != null ? null : y.t.free ? 0 : y.t.price_low > 0 ? y.t.price_low : null);
    const len = ord("len", x, (y) => y.t.minutes || null);
    const soon = ord("nx", x, (y) => { const d = nextOf(y.t); return d ? Date.parse(d) : null; });
    const sameWay = near.filter((y, k) => y !== x && y.dir === x.dir && k < di).sort((a, b) => b.mi - a.mi)[0];
    const V = (k, arr) => trV({ id: `${m.slug}|${t.id}` }, k, arr), mi5 = (d) => Math.max(5, Math.round(d / 5) * 5);
    const fam = f4 != null ? trMoney(f4) : "";
    const lines = [
      di === 0 ? i ? `No Christmas train runs closer to ${m.from}.` : V("pos", [`No Christmas train runs closer to ${m.from}.`, `First on the list: no Christmas train is closer to ${m.from}.`, `The shortest drive from ${m.from} of any Christmas train.`])
        : sameWay && x.mi - sameWay.mi < 4 ? `Right next to ${nm(sameWay.t)}, the same drive from ${m.short}.`
        : sameWay ? V("pos", [`Keep going ${mi5(x.mi - sameWay.mi)} miles past ${town(sameWay.t)} (${nm(sameWay.t)}) and you are here.`, `Out the same road as ${town(sameWay.t)}, another ${mi5(x.mi - sameWay.mi)} miles on.`, `${mi5(x.mi - sameWay.mi)} miles beyond ${town(sameWay.t)}, in the same direction from ${m.short}.`])
        : V("pos", [`Number ${di + 1} by distance, and the first you reach heading ${x.dir}.`, `The only pick this close if you are heading ${x.dir} from ${m.short}; ${ordw(di + 1)} nearest overall.`, `${ordw(di + 1).replace(/^\w/, (c) => c.toUpperCase())} nearest, and the lead option to the ${x.dir}.`]),
      fare && fare[1] > 1 ? (f4 != null
        ? (fare[0] === 1 ? V("fare", [`${fam} for a family of four, the lowest of the ${fare[1]} rides here that list child fares.`, `Best family price near ${NM}: ${fam} for two adults and two kids.`]) : fare[0] === fare[1] ? V("fare", [`${fam} for a family of four, the most of the ${fare[1]} rides here with child fares.`, `At ${fam} for four, the priciest family ticket near ${NM}.`]) : V("fare", [`${fam} for a family of four, ${ordw(fare[0])} lowest of ${fare[1]} with child fares.`, `Family of four: ${fam}, ${fare[0] <= fare[1] / 2 ? "less than most" : "more than most"} near ${NM}.`]))
        : (fare[0] === 1 ? V("fare", [`${trPrice(t)} a ticket, the lowest single fare of the ${fare[1]} priced per person.`, `Cheapest per-person ticket near ${NM}: ${trPrice(t).toLowerCase()}.`]) : V("fare", [`${trPrice(t)} a ticket, ${ordw(fare[0])} lowest of ${fare[1]} rides priced per person.`, `${trPrice(t)} per person, ${fare[0] <= fare[1] / 2 ? "below" : "above"} the middle for ${NM}.`]))) : f4 != null ? `${fam} for a family of four.` : trPrice(t) ? `${trPrice(t)} a ticket.` : "",
      len ? (len[0] === 1 ? V("len", [`Shortest time aboard of the lot, about ${trMinLabel(t.minutes)}.`, `At about ${trMinLabel(t.minutes)}, the quickest ride here.`]) : len[0] === len[1] ? V("len", [`Longest time aboard, about ${trMinLabel(t.minutes)}.`, `At about ${trMinLabel(t.minutes)}, the longest ride on this page.`]) : V("len", [`About ${trMinLabel(t.minutes)} aboard.`, `Plan on about ${trMinLabel(t.minutes)} on the train.`, `Roughly ${trMinLabel(t.minutes)} on board.`])) : "",
      n ? (soon && soon[0] === 1 ? V("nx", [`Runs before any other ride near ${NM}: ${trDateLong(n)}.`, `First up near ${NM}, on ${trDateLong(n)}.`]) : V("nx", [`Next run ${trDateShort(n)}${t.exact ? "" : " (season dates)"}.`, `Coming up: ${trDateLong(n)}${t.exact ? "" : ", in season"}.`, `${trDateShort(n)} is the next date${t.exact ? "" : " in its season"}.`])) : `Finished for ${TR_YEAR}.`,
      t.licensed && lic.length === 1 ? `The only licensed Polar Express within 2.5 hours of ${NM}.` : t.steam && near.filter((y) => y.t.steam).length === 1 ? `The only steam train on this list.` : ""
    ].filter(Boolean);

    if (pair) lines.push(V("pair", [`Pair it with ${town(pair.t)}, ${mi5(trMiles(t, pair.t))} miles away.`, `${town(pair.t)} is ${mi5(trMiles(t, pair.t))} miles off if you want two trains in a day.`, `Two-train day: ${nm(pair.t)} is ${mi5(trMiles(t, pair.t))} miles from here.`]));
    return `<section class="rtt-wkr" id="mt-${trEsc(t.id)}" data-tr="${trEsc(t.id)}"${bk ? " data-bk" : ""} aria-labelledby="mt-${trEsc(t.id)}-h"><div class="rtt-wkr__top"><div>${bk ? '<p class="rtt-bk__k">Book instantly on Rally Takes the Train</p>' : ""}<h3 id="mt-${trEsc(t.id)}-h"><span aria-hidden="true">${i + 1}. </span><a href="${trEsc(t.page)}" data-mt-go="ride">${trEsc(nm(t))}</a></h3>
<p class="rtt-wkr__w">${trEsc(where(t))}</p><span class="rtt-mt__st is-${cs(x)[2]}">${trEsc(cs(x)[1])}</span><p class="rtt-wkr__dr">From ${trEsc(m.from)}: ${trEsc(away(x))}</p></div>${t.image ? `<img class="rtt-wkr__img" src="${trEsc(t.image)}" alt="${trEsc(nm(t))} in ${trEsc(town(t))}" width="92" height="92" loading="lazy" decoding="async">` : ""}</div>
<p class="rtt-wkr__pl">${trEsc(lines.map(trCap1).join(" "))}</p>${ctas(x)}</section>`;
  };
  const nBk = near.filter((x) => trBk(x.t)).length;
  const cards = `<section class="rtt-wk__sec rtt-wks" id="rides" aria-labelledby="mt-rides"><h2 class="rtt-wk__h2" id="mt-rides">Every Christmas train near ${trEsc(NM)}, ${nBk ? "book instantly first" : "nearest first"}</h2><p class="rtt-wk__a">${trEsc(VC("ri", [`Ranked by the drive from ${m.from}, with how each one stacks up against the rest near ${NM}. Tap a name for its dates, times and tickets.`, `Nearest to ${m.from} first. Each note says how the ride compares on price, length and date with the others here; the name opens its full schedule.`, `Ordered by distance from ${m.from}. Under each name: where it sits on price, time aboard and the calendar among ${NM}'s options.`]))}${nBk ? ` ${nBk === 1 ? "The train" : `The ${nBk} trains`} you can book instantly on Rally ${nBk === 1 ? "comes" : "come"} first; the rest follow nearest first.` : ""}</p>${trBkFirst(near, (x) => x.t).map(card).join("")}</section>`;
  const doneSec = done.length || R.offNear.length ? `<p class="rtt-wk__a" style="margin-top:12px!important">${done.length ? `Finished for ${TR_YEAR}: ${trList(done.map((x) => A(x.t, "ended")))}. ` : ""}${R.offNear.length ? `Not running in ${TR_YEAR}: ${trList(R.offNear.map((x) => `${A(x.t, "off")} (${x.t.status})`))}.` : ""}</p>` : "";
  // Christmas events in the city, and other cities nearby
  const evC = m.ev ? counts.get(m.ev) : null, LK = (T.links && T.links[m.st]) || {};
  const others = TR_METROS.filter((o) => o !== m && trMetroOk(o, T)).map((o) => [o, trMiles(m, o)]).filter(([, d]) => d <= 400).sort((a, b) => a[1] - b[1]);
  const evRange = (e) => e.start === e.end ? trDateShort(e.start) : e.start <= day ? `now to ${trDateShort(e.end)}` : `${trDateShort(e.start)} to ${trDateShort(e.end)}`;
  const cityEvHtml = cityEv && cityEv.length ? `<p class="rtt-wk__a">${trEsc(VC("cev", [`On in and around ${NM} before or after a train ride${cityEv.some((e) => e.wk) ? ", this weekend's first" : ""}:`, `${trCap1(m.short)} Christmas events with dates on Rally${cityEv.some((e) => e.wk) ? ", starting with this weekend" : ""}:`, `Closer to home, these ${NM} events have their dates checked${cityEv.some((e) => e.wk) ? " (this weekend first)" : ""}:`]))}</p><ul class="rtt-mt__evl" role="list">${cityEv.map((e) => `<li><a href="/christmas-events/${trEsc(e.slug)}" data-mt-go="city-event"><span class="rtt-mt__evn">${trEsc(e.name)}</span><span class="rtt-mt__evg" aria-hidden="true">→</span><span class="rtt-mt__evm">${e.wk ? "<b>This weekend</b> · " : ""}${trEsc([e.city, evRange(e), e.free ? "free" : ""].filter(Boolean).join(" · "))}</span></a></li>`).join("")}</ul>${m.ev ? `<a class="rtt-mt__evall" href="${trEsc(m.ev)}" data-mt-go="events-all">${evC && evC[1] ? `All ${evC[1]} Christmas events in ${trEsc(evC[0])}` : `Every Christmas event in ${trEsc(NM)}`}<span aria-hidden="true">→</span></a>` : ""}` : "";
  const dirs = new Map();
  const seenTown = new Set();
  for (const x of near) for (const c of trWkCities(T, x.t, counts)) { if (c[0] === m.ev || seenTown.has(c[0])) continue; seenTown.add(c[0]); if (!dirs.has(x.dir)) dirs.set(x.dir, { rides: new Set(), towns: new Map() }); dirs.get(x.dir).rides.add(x); dirs.get(x.dir).towns.set(c[0], c); }
  const dirHtml = [...dirs.entries()].map(([d, o]) => { const tw = [...o.towns.values()].slice(0, 8), ev = tw.reduce((a, c) => a + (c[2] || 0), 0);
    return `<details class="rtt-fold" data-fold="mt-ev-${trEsc(d)}"><summary class="rtt-fold__sum"><span class="rtt-fold__lbl">Heading ${trEsc(d)}: ${trEsc(trList([...o.rides].map((x) => town(x.t))))}</span><span class="rtt-fold__peek">${trPlural(tw.length, "town")}${ev ? `, ${trPlural(ev, "event")}` : ""} by the depot${o.rides.size === 1 ? "" : "s"}</span><span class="rtt-fold__chev" aria-hidden="true"></span></summary><div class="rtt-fold__body"><div class="rtt-tr__chips">${tw.map(([p, cn, c]) => `<a class="rtt-tr__chip" href="${trEsc(p)}" data-mt-go="city">Christmas events in ${trEsc(cn)}${c ? ` <b>${c}</b>` : ""}</a>`).join("")}</div></div></details>`; }).join("");
  const evSec = `<section class="rtt-wk__sec rtt-mt__ev" id="events" aria-labelledby="mt-ev"><h2 class="rtt-wk__h2" id="mt-ev">Christmas events in ${trEsc(NM)} and by the depots</h2>
${cityEvHtml}<p class="rtt-wk__a">${m.ev ? (cityEv && cityEv.length ? "" : `Staying in town: <a href="${trEsc(m.ev)}" data-mt-go="events">${evC && evC[1] ? `${evC[1]} Christmas events in ${trEsc(evC[0])}` : `Christmas events in ${trEsc(NM)}`}</a>.`) : LK.events ? `Rally lists <a href="${trEsc(LK.events[0])}" data-mt-go="events">${trNumFmt(LK.events[1])} Christmas events across ${trEsc(TR_STATE_NAMES[m.ab] || m.ab)}</a>.` : ""} ${trEsc(VC("ev", ["Out by the trains, the towns closest to each depot, with how many events each has:", "Making a day of it? These towns sit next to the depots, grouped by which way you drive:", `Near the stations, by direction from ${m.short}, with each town's event count:`]))}</p>${dirHtml}
<p class="rtt-wk__a" style="margin-top:10px!important">${VC("live", [`Can't make the drive? <a href="${TR_LIVE_PATH}" data-mt-go="live">Christmas Live around the world</a> streams tree lightings and parades for free.`, `Snowed in or short on time: <a href="${TR_LIVE_PATH}" data-mt-go="live">watch Christmas live around the world</a>, free, from ${trEsc(m.short)}.`, `For a night at home, <a href="${TR_LIVE_PATH}" data-mt-go="live">Christmas Live around the world</a> shows tree lightings and parades as they happen.`])}</p>
<div class="rtt-tr__chips rtt-wkn2">${states.map((s) => `<a class="rtt-tr__chip" href="${trGuideUrl(s)}" data-mt-go="guide">${trEsc(TR_STATE_NAMES[(T.byState.get(s) || [{}])[0].st] || s)} Christmas trains <b>${(T.byState.get(s) || []).filter((t) => !t.dup_of).length}</b></a>`).join("")}${others.map(([o]) => `<a class="rtt-tr__chip" href="${trMetroUrl(o)}" data-mt-go="metro">Near ${trEsc(trMetroTitleName(o))}</a>`).join("")}</div></section>`;
  // questions, from the same data (FAQPage repeats them)
  const qa = [];
  qa.push([`What is the closest Christmas train to ${NM}?`, `${A(first.t)} in ${trEsc(where(first.t))}, ${trEsc(away(first))} from ${trEsc(m.from)}.${near[1] ? ` Next closest: ${A(near[1].t)} in ${trEsc(town(near[1].t))} (${Math.round(near[1].mi / 5) * 5} miles)${near[2] ? ` and ${A(near[2].t)} in ${trEsc(town(near[2].t))} (${Math.round(near[2].mi / 5) * 5} miles)` : ""}.` : ""}`]);
  qa.push([`Is there a Polar Express train ride near ${NM}?`, lic.length ? `Yes. ${trList(lic.map((x) => `${A(x.t)} in ${trEsc(where(x.t))}, ${trEsc(away(x))}${cs(x)[2] === "sold" ? " (sold out)" : ""}`))}. ${VC("pe", [`${lic.length === 1 ? "It is" : "They are"} the licensed THE POLAR EXPRESS Train Ride${lic.length === 1 ? "" : "s"}; the other rides here are the railroads' own Santa and Christmas trains.`, `Only ${lic.length === 1 ? "that one carries" : "those carry"} the official Polar Express license; everything else near ${trEsc(NM)} is a railroad's own Christmas train.`, `The rest of the ${near.length} are Santa and holiday trains under their own names.`])}`
    : `Not within about ${TR_METRO_MI} miles. ${licAny ? `The nearest licensed THE POLAR EXPRESS Train Ride is ${A(licAny.t)} in ${trEsc(where(licAny.t))}, about ${Math.round(licAny.mi / 10) * 10} miles from ${trEsc(m.from)}. ` : ""}Closer to home, ${trList(near.filter((x) => x.t.santa).slice(0, 3).map((x) => `${A(x.t)} in ${trEsc(town(x.t))}`)) || A(first.t)} ${near.filter((x) => x.t.santa).length === 1 ? "has" : "have"} Santa on board.`]);
  qa.push([`Which Christmas trains near ${NM} run this weekend?`, wkN.length ? `${trPlural(wkN.length, "of the " + near.length + " runs", "of the " + near.length + " run")} on ${wk.map((d) => trDateShort(d)).join(" or ")}${wkN[0] ? `; the nearest is ${A(wkN[0].t)}, ${Math.round(wkN[0].mi / 5) * 5} miles from ${trEsc(m.from)}` : ""}${firstWk ? `, and the earliest departure is ${trTime(firstWk[2][0])} ${WDN[trWd(firstWk[0])]} on ${A(firstWk[1].t)}` : ""}. ${VC("wkq", ["Times are in the table above and on each ride's page.", "The table above has the weekend departure times.", "Each ride's weekend times are in the comparison table on this page."])}` : `None lists a departure on ${wk.map(trDateShort).join(" or ")}. ${(() => { const nx = near.map((x) => [x, nextOf(x.t)]).filter((y) => y[1] && y[1] > wk[wk.length - 1]).sort((a, b) => a[1].localeCompare(b[1]))[0]; return nx ? `The next is ${A(nx[0].t)} on ${trDateLong(nx[1])}.` : ""; })()}`]);
  if (fam || cheap) qa.push([`What is the cheapest Christmas train near ${NM}?`, `${fam ? `For 2 adults and 2 kids, ${A(fam[0].t)} in ${trEsc(town(fam[0].t))} at ${trMoney(fam[1])} before fees.` : ""}${cheap && (!fam || cheap !== fam[0]) ? ` The lowest single fare is ${trEsc(trPrice(cheap.t).toLowerCase())} on ${A(cheap.t)}.` : ""} `.trim()]);
  if (short) qa.push([`Which Christmas train near ${NM} is best for toddlers?`, `The shortest ride here is ${A(short.t)} in ${trEsc(town(short.t))}, about ${trMinLabel(short.t.minutes)} on the train${short.t.best_ages ? `; the railroad suggests it for ${trEsc(short.t.best_ages.toLowerCase())}` : ""}. ${VC("tod", [`A ride under an hour is easier with small children, and ${trEsc(town(short.t))} is ${Math.round(short.mi / 5) * 5} miles from ${trEsc(m.from)}.`, `Under an hour keeps toddlers happy; the drive to ${trEsc(town(short.t))} is about ${trDriveLabel(short.mi)}.`, `Short and close: ${Math.round(short.mi / 5) * 5} miles from ${trEsc(m.from)}, good for a nap-time schedule.`])}`]);
  if (sold.length) { const alt = open[0]; qa.push([`Which Christmas trains near ${NM} are sold out?`, `${trList(sold.map((x) => `${A(x.t)} (${Math.round(x.mi / 5) * 5} miles)`))}. ${alt ? `The nearest that still sells tickets is ${A(alt.t)} in ${trEsc(town(alt.t))}, ${trEsc(away(alt))}. ` : ""}${VC("sold", ["Railroads sometimes release returned seats, so the ride pages are worth checking.", "Returned seats do come back, so check the sold-out rides again closer to the date.", "Sold-out rides can reopen when families cancel."])}`]); }
  qa.push([`How far ahead should we book a Christmas train near ${NM}?`, `As of ${trDateLong(day)}, ${open.length} of the ${near.length} rides near ${trEsc(NM)} still sell tickets${sold.length ? ` and ${trList(sold.map((x) => trEsc(nm(x.t))))} ${sold.length === 1 ? "is" : "are"} gone` : ""}. ${wkN.length ? `${trPlural(wkN.length, "runs", "run")} this weekend, so a ${WDN[trWd(wk[0])]} seat is the first to go.` : "Book as soon as you pick a date."}`]);
  const faq = `<section class="rtt-wk__sec rtt-wk__qa rtt-wkq rtt-post__faq" id="faq" aria-labelledby="mt-qa"><h2 class="rtt-wk__h2" id="mt-qa">Questions about Christmas trains near ${trEsc(NM)}</h2>${qa.map(([q, a]) => `<details><summary><h3 class="rtt-wk__q">${trEsc(q)}</h3></summary><p class="rtt-wk__a">${a}</p></details>`).join("")}</section>`;
  // the map: the city in the middle, each ride at its real bearing and drive distance, rings by drive time
  const R0 = 150, C = 175, maxMi = Math.max(25, Math.ceil(Math.max(...near.map((x) => x.mi)) / 25) * 25), rr = (mi) => Math.min(R0, mi / maxMi * R0);
  const rings = [25, 50, 75, 100, 125].filter((x) => x <= maxMi).map((mi) => `<circle cx="${C}" cy="${C}" r="${rr(mi).toFixed(1)}" fill="none" stroke="#ffffff22" stroke-dasharray="3 4"/><text x="${C + 4}" y="${(C - rr(mi) + 12).toFixed(1)}" fill="#8fa0b8" font-size="10" font-family="Nunito,sans-serif">${trDriveLabel(mi)}</text>`).join("");
  const dotC = (x) => cs(x)[2] === "sold" ? "#ee7b6c" : x.t.licensed ? "#f2c14e" : "#7fc79b";
  const pts = near.map((x, i) => { const a = x.deg * Math.PI / 180, r = rr(x.mi); return { x, i, px: C + Math.sin(a) * r, py: C - Math.cos(a) * r }; });
  for (let a = 0; a < pts.length; a++) for (let b = 0; b < a; b++) if (Math.hypot(pts[a].px - pts[b].px, pts[a].py - pts[b].py) < 15) { pts[a].px += 11; pts[a].py += 7; }
  const dots = pts.map(({ x, i, px, py }) => `<a href="#mt-${trEsc(x.t.id)}" aria-label="${i + 1}. ${trEsc(nm(x.t))}, ${trEsc(town(x.t))}, ${Math.round(x.mi / 5) * 5} miles ${x.dir}"><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="9" fill="${dotC(x)}" stroke="#152033" stroke-width="2"/><text x="${px.toFixed(1)}" y="${(py + 3.5).toFixed(1)}" text-anchor="middle" fill="#152033" font-size="10" font-weight="800" font-family="Nunito,sans-serif">${i + 1}</text></a>`).join("");
  const compass = [["N", C, 14], ["E", 2 * C - 10, C + 4], ["S", C, 2 * C - 6], ["W", 10, C + 4]].map(([l, x0, y0]) => `<text x="${x0}" y="${y0}" text-anchor="middle" fill="#f2c14e" font-size="11" font-weight="800" font-family="Nunito,sans-serif">${l}</text>`).join("");
  const mapHtml = `<figure class="rtt-mt__map" id="map"><svg viewBox="0 0 ${2 * C} ${2 * C}" role="group" aria-label="Map of the ${near.length} Christmas trains around ${trEsc(NM)}, by direction and drive time">${rings}${compass}<circle cx="${C}" cy="${C}" r="6" fill="#fff"/><text x="${C}" y="${C + 20}" text-anchor="middle" fill="#fff" font-size="11" font-weight="800" font-family="Nunito,sans-serif">${trEsc(m.short)}</text>${dots}</svg>
<ul class="rtt-mt__lg" role="list"><li><i style="background:#7fc79b"></i>On sale</li>${lic.length ? '<li><i style="background:#f2c14e"></i>Polar Express</li>' : ""}${sold.length ? '<li><i style="background:#ee7b6c"></i>Sold out</li>' : ""}</ul>
<figcaption class="rtt-mt__cap">Tap a number to jump to that ride. Rings show the drive from ${trEsc(m.from)}${m.via ? ` (off the island, via ${trEsc(m.via.name)})` : ""}.</figcaption></figure>`;
  const jump = [["map", "Map"], ["picks", "Best for"], ["compare", "Compare"], [wkSec ? "this-weekend" : "", "This weekend"], ["rides", "Rides"], ["events", "Events"], ["faq", "Questions"]].filter((x) => x[0]);
  const body = `${trPageCss(deps)}${TR_CSS}${TR_FOLD_CSS}${TR_UX_CSS}${TR_WKP_CSS}${TR_MT_CSS}${TR_GF_CSS()}<div class="rtt-post"><div class="rtt-ag rtt-wk rtt-wkp" data-mt-page="${trEsc(m.slug)}" data-day="${day}">
<nav class="rtt-wk__bc" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="${TR_HUB}">Christmas Train Rides</a><span aria-hidden="true">/</span><span aria-current="page">Near ${trEsc(NM)}</span></nav>
<h1 class="rtt-wk__h1">Christmas Train Rides Near ${trEsc(NM)}<small>${trPlural(near.length, "ride")} within about 2.5 hours, ${TR_YEAR}</small></h1>
<p class="rtt-ag__sum"><time datetime="${new Date().toISOString()}">Updated ${trDateLong(day)}</time>${trEsc(sum)}</p>
<dl class="rtt-wkg">${glance.map(([k, v]) => `<div><dt>${trEsc(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>
${mapHtml}
<section class="rtt-wk__sec" id="picks" aria-labelledby="mt-picks"><h2 class="rtt-wk__h2" id="mt-picks">The best Christmas train near ${trEsc(NM)} for your family</h2>${pickHtml}</section>
<section class="rtt-wk__sec" id="compare" aria-labelledby="mt-cmp"><h2 class="rtt-wk__h2" id="mt-cmp">Compare them by drive time, date and price</h2>${table}</section>
${wkSec}${cards}${doneSec}${evSec}${faq}
<a class="rtt-ag__all rtt-wk__guide" href="${TR_HUB}"><span>Christmas train rides near me, in every state</span><span class="rtt-ag__all-go" aria-hidden="true">→</span></a>
${trNextUp()}</div></div><nav class="rtt-jump" aria-label="Jump to a section">${jump.map(([h, l]) => `<a href="#${h}">${l}</a>`).join("")}</nav>${TR_JUMP_JS}${TR_MT_JS}${TR_FOLD_JS()}`;
  // structured data
  const g = [{ "@type": "CollectionPage", "@id": url, url, name: "", description: "", inLanguage: "en-US", isPartOf: { "@id": TR_SITE + "/#website" }, dateModified: new Date().toISOString(),
      about: [{ "@type": "Thing", name: `Christmas train rides near ${NM}` }], spatialCoverage: { "@type": "Place", name: NM, geo: { "@type": "GeoCircle", geoMidpoint: { "@type": "GeoCoordinates", latitude: m.lat, longitude: m.lng }, geoRadius: Math.round(TR_METRO_MI * 1609.34) } },
      breadcrumb: { "@id": url + "#trains-breadcrumb" }, mainEntity: { "@id": url + "#rides" }, hasPart: [{ "@id": url + "#faq" }],
      relatedLink: [TR_SITE + TR_HUB, ...states.map((s) => TR_SITE + trGuideUrl(s)), ...(m.ev ? [TR_SITE + m.ev] : []), ...others.map(([o]) => TR_SITE + trMetroUrl(o))],
      significantLink: near.map((x) => TR_SITE + x.t.page),
      ...(img ? { primaryImageOfPage: img.objs[2], image: img.objs } : {}), speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".rtt-ag__sum", ".rtt-wk__qa"] } },
    { "@type": "ItemList", "@id": url + "#rides", name: `Christmas train rides near ${NM}, nearest first`, numberOfItems: near.length, itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: near.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: TR_SITE + x.t.page, name: `${trShortName(x.t)}, ${where(x.t)}` })) }, /* Dec 10 2026: no bare item {"@id"} to another page's Event (an empty item to Google); url + name carry the ride */
    trBreadcrumb(url, [["Home", "/"], ["Christmas Train Rides", TR_HUB], [`Near ${NM}`, trMetroUrl(m)]]),
    { "@type": "FAQPage", "@id": url + "#faq", mainEntity: qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: trPlain(a) } })) }];
  const towns = [...new Set(near.map((x) => town(x.t)))];
  const titles = [lic.length ? `Polar Express & Christmas Trains Near ${NM} ${TR_YEAR}: ${near.length} Rides` : null, lic.length && m.short !== NM && !/^the /.test(m.short) ? `Polar Express & Christmas Trains Near ${m.short} ${TR_YEAR}: ${near.length} Rides` : null, `Christmas Train Rides Near ${NM} ${TR_YEAR}: ${near.length} Within 2.5 Hours`,
    `Christmas Trains Near ${NM} ${TR_YEAR}: ${near.length} Rides Within 2.5 Hours`, `Christmas Trains Near ${NM} ${TR_YEAR}: ${near.length} Rides`, `Christmas Trains Near ${NM} ${TR_YEAR}`].filter(Boolean);
  const title = titles.find((x) => x.length <= 65) || titles[titles.length - 1];
  const descs = [`${near.length} Christmas trains within 2.5 hours of ${NM}, closest in ${trList(towns.slice(0, 3))}${lic.length ? `, Polar Express in ${town(lic[0].t)}` : ""}. Drive times, this weekend's trains and prices.`,
    `${near.length} Christmas trains within 2.5 hours of ${NM}, closest in ${trList(towns.slice(0, 2))}. Drive times, this weekend's trains and prices.`,
    `${near.length} Christmas trains within 2.5 hours of ${NM}: drive times, this weekend's trains, prices and what's sold out.`];
  const desc = descs.find((x) => x.length <= 160) || trClip(descs[2], 158);
  g[0].name = title; g[0].description = desc;
  const ld = `<script type="application/ld+json" id="rtt-tr-ld">${trJson({ "@context": "https://schema.org", "@graph": g })}</script>`;
  return trShell(guideHtml, { title, desc, url, body, ld, img, robots: "index, follow" }, deps);
}
// a row of city chips for the hub and the state guides
// on a ride page: "From Chicago: about 35 miles west" and a link to that city's page
// the city page in a ride's breadcrumb: the nearest big-city page in the ride's own state that lists it
// (Home > Christmas Train Rides > New York > Near New York City > Holiday Nostalgia Train)
function trRideMetro(t, T) {
  const all = trMetrosFor(t, T).map((m) => [m, trMetroLive(m, T).find((y) => y.t === t)]).sort((a, b) => a[1].mi - b[1].mi);
  const own = all.filter(([m]) => m.st === t.state), cross = all.filter(([m, x]) => m.st !== t.state && x.mi <= 60);
  return (own[0] || cross[0] || [null])[0];
}
var TR_RPMT_CSS = `<style id="rtt-rpmt-css">
.rtt-rpmt{margin:18px 0 0;padding:18px 18px 16px;border-radius:20px;background:radial-gradient(120% 100% at 50% 0%,#22324a 0%,#152033 75%);color:#c9d2e0}
.rtt-post .rtt-rpmt__k{margin:0 0 4px!important;font:800 11.5px/1.3 "Nunito",sans-serif!important;letter-spacing:.14em;text-transform:uppercase;color:#f2c14e!important}
.rtt-post .rtt-rpmt__h{margin:0 0 6px!important;font:600 clamp(20px,3vw,24px)/1.25 "Fraunces",Georgia,serif!important;color:#fff!important}
.rtt-post .rtt-rpmt__p{margin:0 0 10px!important;font:500 15.5px/1.55 "Nunito",sans-serif!important;color:#c9d2e0!important}
.rtt-post .rtt-rpmt__p b{color:#fff}.rtt-post .rtt-rpmt__p a{color:#f2c14e!important;font-weight:800}
.rtt-post ul.rtt-rpmt__l{list-style:none!important;margin:0 0 12px!important;padding:0!important;display:grid;gap:6px}
.rtt-post ul.rtt-rpmt__l li{margin:0!important;padding:0!important}.rtt-post ul.rtt-rpmt__l li::before{content:none!important;display:none!important}
.rtt-post .rtt-rpmt__l a{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:2px 10px;align-items:center;padding:10px 12px;border-radius:14px;background:#ffffff10;color:#fbf5ea!important;text-decoration:none!important}
.rtt-post .rtt-rpmt__l a:hover{background:#ffffff1c}
.rtt-rpmt__mi{grid-row:span 2;font:600 20px/1 "Fraunces",Georgia,serif;color:#f2c14e;text-align:center}.rtt-rpmt__mi small{display:block;font:800 10px/1.4 "Nunito",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#a9b4c6}
.rtt-rpmt__n{font:700 15px/1.3 "Fraunces",Georgia,serif;color:#fff}.rtt-rpmt__m{font:600 12.5px/1.4 "Nunito",sans-serif;color:#a9b4c6}
.rtt-rpmt__s{grid-row:span 2;font:800 11.5px/1.3 "Nunito",sans-serif;color:#7fc79b}.rtt-rpmt__s.is-few{color:#f2c14e}
.rtt-rpmt__go{display:flex;flex-wrap:wrap;gap:8px 10px}
.rtt-post a.rtt-rpmt__b{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:10px 16px;border-radius:14px;background:#f2c14e;color:#152033!important;font:800 14.5px/1.25 "Nunito",sans-serif;text-decoration:none!important}
.rtt-post a.rtt-rpmt__b.is-ghost{background:transparent;border:2px solid #ffffff40;color:#fff!important}
@media (max-width:620px){.rtt-post a.rtt-rpmt__b{width:100%;justify-content:space-between}}
</style>`;
function trRideMetros(t, T, day) {
  const ms = trMetrosFor(t, T); if (!ms.length) return "";
  day = day || trLocal(t.tz).day;
  const bm = trRideMetro(t, T);
  const order = ms.slice().sort((a, b) => (b === bm) - (a === bm));
  const extra = order.slice(1, 3).map((m) => { const lv = trMetroLive(m, T), x = lv.find((y) => y.t === t); return `<a href="${trMetroUrl(m)}">${Math.max(5, Math.round(x.mi / 5) * 5)} miles from ${trEsc(m.from)}: all ${lv.length} trains near ${trEsc(trMetroTitleName(m))}</a>`; });
  const cards = order.slice(0, 1).map((m) => {
    const lv = trMetroLive(m, T), x = lv.find((y) => y.t === t), i = lv.indexOf(x), mi = Math.max(5, Math.round(x.mi / 5) * 5), dr = trDriveLabel(x.mi), N = trEsc(trMetroTitleName(m));
    const sib = lv.filter((y) => y.t.town === t.town).indexOf(x), pick = (arr) => arr[(sib + trHash(m.slug + "|" + t.town)) % arr.length];
    const ord = ["", "", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"][i + 1] || `number ${i + 1}`;
    const h = i === 0 ? `The closest Christmas train to ${N}` : `The ${ord} closest of ${lv.length} Christmas trains near ${N}`;
    const line = pick([`<b>From ${trEsc(m.from)}:</b> about ${mi} miles ${x.dir}, roughly ${dr}${x.via ? ` by way of ${trEsc(x.via)}` : ""}.`,
      `<b>Driving from ${trEsc(m.short)}?</b> Plan on about ${dr} (${mi} miles ${x.dir}${x.via ? `, via ${trEsc(x.via)}` : ""}).`,
      `<b>${trEsc(trCap1(m.short))} families:</b> ${mi} miles ${x.dir} of ${trEsc(m.from)}, around ${dr} by car${x.via ? ` via ${trEsc(x.via)}` : ""}.`]);
    // this ride's neighbours on the city's list: the next one closer to the city and the next one farther out
    // (with tickets), so each ride page shows its own place in the city's line-up
    const ok = (y) => y !== x && y.t.page !== t.page && trCmpState(y.t, day)[0] <= 1;
    const closer = lv.slice(0, i).reverse().find(ok), farther = lv.slice(i + 1).find(ok), others = [closer, farther].filter(Boolean);
    const li = others.map((y) => { const nx = trNextRun(y.t, day), st = trCmpState(y.t, day); return `<li><a href="${trEsc(y.t.page)}" data-tr-go data-mt-from="${trEsc(m.slug)}"><span class="rtt-rpmt__mi">${Math.max(5, Math.round(y.mi / 5) * 5)}<small>mi</small></span><span class="rtt-rpmt__n">${trEsc(y.t.licensed && y.t.town ? `${String(y.t.town).split(" to ")[0]} Polar Express` : trShortName(y.t))}</span><span class="rtt-rpmt__s${st[2] === "few" ? " is-few" : ""}">${trEsc(st[1])}</span><span class="rtt-rpmt__m">${trEsc([`${String(y.t.town || "").split(" to ")[0]}, ${y.t.st}`, nx ? `next ${trDateShort(nx)}` : "", trPrice(y.t)].filter(Boolean).join(" · "))}</span></a></li>`; }).join("");
    const evC = m.ev ? (() => { for (const v of Object.values(T.links || {})) for (const [p, n, c] of (v && v.cities) || []) if (p === m.ev) return c; for (const y of T.uniq) if (y.near_city && y.near_city[0] === m.ev) return y.near_city[2]; return null; })() : null;
    return `<section class="rtt-rpmt" aria-labelledby="rpmt-${trEsc(m.slug)}"><p class="rtt-rpmt__k">Christmas trains near ${N}</p><h2 class="rtt-rpmt__h" id="rpmt-${trEsc(m.slug)}">${h}</h2><p class="rtt-rpmt__p">${line}${others.length ? ` ${closer && farther ? pick(["One stop closer to the city, and one farther out:", `Its neighbours on the ${trEsc(m.short)} list:`, "Either side of it by distance:"]) : closer ? "Closer to the city, with seats:" : "The next one out, with seats:"}` : ""}</p>${li ? `<ul class="rtt-rpmt__l" role="list">${li}</ul>` : ""}
<div class="rtt-rpmt__go"><a class="rtt-rpmt__b" href="${trMetroUrl(m)}" data-mt-from-ride="${trEsc(t.id)}">Compare all ${lv.length} trains near ${N} by drive time<span aria-hidden="true">→</span></a>${m.ev ? `<a class="rtt-rpmt__b is-ghost" href="${trEsc(m.ev)}">${evC ? `${evC} ` : ""}Christmas events in ${N}<span aria-hidden="true">→</span></a>` : ""}</div></section>`;
  }).join("");
  return TR_RPMT_CSS + cards.replace(/<\/section>$/, extra.length ? `<p class="rtt-rpmt__p" style="margin:12px 0 0!important">Also ${extra.join(" · ")}.</p></section>` : "</section>");
}
function trMetroChips(T, list, label) {
  const ms = (list || TR_METROS).filter((m) => trMetroOk(m, T)); if (!ms.length) return "";
  return `<div class="rtt-tr__chips" data-mt-chips>${ms.map((m) => `<a class="rtt-tr__chip" href="${trMetroUrl(m)}">${trEsc(label ? label(m) : `Near ${trMetroTitleName(m)}`)} <b>${trMetroLive(m, T).length}</b></a>`).join("")}</div>`;
}

/* ---------- a ride's event page (/christmas-events/<event>) ---------- */
// A ride with its own event page keeps that page's intro and FAQ; the hand-written story adds its "Good to know"
// sections there too (Matt, Dec 2 2026), as the same collapsible cards the ride pages use. No section ads here: the
// event page already carries its own.
function trEventStory(t, nm) {
  if (!t.story || !(t.story.sections || []).length) return "";
  return `${TR_RP_CSS}<style id="rtt-tr-story-css">.rtt-tr__story{margin:26px 0 0}.rtt-tr__story .rtt-wk__sec{margin:12px 0 0;padding:16px 18px 14px;border-radius:18px;background:#fbf8f2}
.rtt-tr__story .rtt-wk__h2{margin:0 0 4px!important;padding:0!important;font:600 clamp(19px,3vw,23px)/1.25 "Fraunces",Georgia,serif!important;color:#2b2622!important;letter-spacing:0!important;text-transform:none!important}
.rtt-tr__story .rtt-wk__a{margin:0 0 10px!important;font:400 16px/1.6 "Nunito",sans-serif!important;color:#4a423c!important}</style><div class="rtt-wk rtt-tr__story" data-tr-ride="${trEsc(t.id)}">${trStoryHtml(t.story, nm)}</div>`;
}
// Every image card Rally makes (rallytakesthetrain.com/img/) says how it may be used: Google's Image Metadata report asks
// for license and acquireLicensePage. Photos on the Squarespace CDN can be the organizer's, so Rally claims nothing there.
function trImgLicense(o) {
  if (Array.isArray(o)) { o.forEach(trImgLicense); return; }
  if (!o || typeof o !== "object") return;
  if (o["@type"] === "ImageObject" && /^https:\/\/www\.rallytakesthetrain\.com\/img\//.test(o.contentUrl || o.url || "") && !o.license) {
    o.license = `${TR_SITE}/terms-of-use`; if (!o.acquireLicensePage) o.acquireLicensePage = `${TR_SITE}/terms-of-use`;
  }
  for (const k in o) if (o[k] && typeof o[k] === "object") trImgLicense(o[k]);
}
function trLdImgLicense(html) {
  return html.replace(/<script type="application\/ld\+json"([^>]*)>([\s\S]*?)<\/script>/g, (m, a, b) => {
    if (!/"ImageObject"/.test(b)) return m;
    try { const j = JSON.parse(b); trImgLicense(j); return `<script type="application/ld+json"${a}>${trJson(j)}</script>`; } catch (e) { return m; }
  });
}
function trEventLayer(html, t, T) {
  const bcM = trRideMetro(t, T);
  const url = TR_SITE + t.page, day = trLocal(t.tz).day, sn = trStateName(t), nm = trShortName(t);
  let out = html;
  const titles = trTitleOpts(nm, t);
  const title = titles.find((x) => x.length <= 65) || titles[titles.length - 1];
  if (title) out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${trEsc(title)}</title>`).replace(/(<meta (?:property="og:title"|name="twitter:title"|itemprop="name") content=")[^"]*/g, (m, k) => k + trEsc(title));
  const near = T.uniq.filter((x) => x !== t && x.lat != null).map((x) => [x, trMiles(t, x)]).filter(([, d]) => d < 200).sort((a, b) => a[1] - b[1]).slice(0, 4);
  const runs = t.exact && t.dates ? t.dates.filter((d) => d >= day) : [];
  const block = `${TR_CSS}<section class="rtt-tr" id="rtt-tr-event" aria-labelledby="tr-ev">
<nav class="rtt-tr__bc" aria-label="Breadcrumb"><a href="${TR_HUB}">Christmas Train Rides</a><span aria-hidden="true">/</span><a href="${trGuideUrl(t.state)}">${trEsc(sn)}</a><span aria-hidden="true">/</span>${bcM ? `<a href="${trMetroUrl(bcM)}">Near ${trEsc(trMetroTitleName(bcM))}</a><span aria-hidden="true">/</span>` : ""}<span>${trEsc(nm)}</span></nav>
<h2 class="rtt-tr__h2" id="tr-ev">The train ride at a glance</h2><div class="rtt-ride-tags">${trTags(t, day)}</div>
<dl class="rtt-tr__facts">${[["Railroad", trEsc(t.railroad)], ["Boards at", trEsc(t.station)], ["Season", trEsc(t.season)], ["Ride length", trEsc(t.length)], ["Price", trEsc(t.price)], ["Best ages", trEsc(t.best_ages)]].filter((x) => x[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
${runs.length ? `<div class="rtt-tr__cal" aria-label="Running days">${runs.slice(0, 30).map((d) => `<span class="rtt-tr__day${d === day ? " is-today" : ""}">${trDateShort(d)}<i>${WDN[trWd(d)].slice(0, 3)}</i></span>`).join("")}</div>` : ""}
${t.book ? `<a class="rtt-tr__book" href="${trEsc(t.book)}" target="_blank" rel="${trRel(t)}" data-tr-book>Check dates and tickets with ${trEsc(trClip(t.railroad, 40))}<span class="rtt-tr-sr"> (opens in a new tab)</span></a>${trFhdnNote(t)}` : ""}${t.museum ? `<a class="rtt-tr__book rtt-tr__book--ghost" href="${trEsc(t.museum)}">About ${trEsc(trClip(t.railroad, 40))}</a>` : ""}
${trEventStory(t, nm)}${trPolarWatchRead(t)}
${near.length ? `<h2 class="rtt-tr__h2">More Christmas trains near ${trEsc(t.town || sn)}</h2><ul class="rtt-tr__list" role="list">${trBkFirst(near, (y) => y[0]).map(([x, d]) => trRow(x, day, { miles: d, withState: x.st !== t.st })).join("")}</ul>` : ""}
<a class="rtt-tr__all" href="${trGuideUrl(t.state)}"><span>All ${trPlural((T.byState.get(t.state) || []).length, "Christmas train")} in ${trEsc(sn)}</span><span aria-hidden="true">→</span></a>
</section>`;
  const at = out.search(/<section class="rvx-(?:faq|more)\b|<div class="rvx-more\b/);
  if (at > 0) out = out.slice(0, at) + block + out.slice(at);
  else { const e = out.indexOf("</article>", out.indexOf('id="rvx"')); if (e > 0) out = out.slice(0, e) + block + out.slice(e); }
  // structured data: the page's own Event gains the railroad, the station, every departure, the audience and the ride
  // length; a TouristTrip and a train breadcrumb sit beside it
  out = out.replace(/<script type="application\/ld\+json"([^>]*)>([\s\S]*?)<\/script>/g, (m, a, bodyLd) => {
    if (!/"Event"/.test(bodyLd)) return m;
    try {
      const j = JSON.parse(bodyLd), g = j["@graph"] || [j];
      const ev = g.find((n) => n["@type"] === "Event"); if (!ev) return m;
      // a breadcrumb step saved with the city page's whole title ("Christmas Events for Kids in Cumberland, MD 2026:
      // Polar Train") is shown as the city's name
      for (const bc of g.filter((n) => n["@type"] === "BreadcrumbList")) for (const it of bc.itemListElement || []) {
        const c = /^Christmas Events for Kids in ([^,:]+?)(?:,\s*[A-Z]{2})?\s+\d{4}\b/.exec(it.name || ""); if (c) it.name = c[1].trim();
      }
      const mine = trEvent(t, day, url, ev["@id"] || url + "#event");
      ev.organizer = { "@id": trRailroadId(t) };
      if (!ev.duration && mine.duration) ev.duration = mine.duration;
      ev.audience = mine.audience;
      // each departure points at the page's own location (the ride-page station node is not on event pages)
      // the page's place (an object, or the first of a list) gets an @id the departures can point at
      const loc0 = Array.isArray(ev.location) ? ev.location[0] : ev.location;
      if (loc0 && typeof loc0 === "object" && !loc0["@id"] && loc0["@type"]) loc0["@id"] = url + "#place";
      const locRef = loc0 && loc0["@id"] ? { "@id": loc0["@id"] } : null;
      const evImgs = [].concat(ev.image || []).map((i) => typeof i === "string" ? i : i && (i.url || i.contentUrl)).filter(Boolean);
      if (mine.subEvent && !ev.subEvent) ev.subEvent = mine.subEvent.map((s) => ({ ...s, location: locRef || s.location, ...(evImgs.length && !s.image ? { image: [evImgs[evImgs.length - 1]] } : {}) }));
      if (mine.eventSchedule && !ev.eventSchedule) ev.eventSchedule = mine.eventSchedule;
      // the page's Event is the whole ride season: an event page saved for one departure (Perris showed Nov 24 only)
      // or with an end before its start takes the season from the ride data
      if (mine.startDate && mine.endDate) { ev.startDate = mine.startDate; ev.endDate = mine.endDate; }
      if (mine.eventStatus) ev.eventStatus = mine.eventStatus;
      ev.performer = mine.performer;
      // the railroad's researched prices win over an event page offer with no price or a stale one
      const pagePrice = (o) => o && (o.price != null || o.lowPrice != null);
      const offs = [].concat(ev.offers || []);
      if (mine.offers && (mine.offers.offers || !offs.length || !offs.every(pagePrice))) ev.offers = mine.offers;
      else if (!mine.offers && offs.length && !offs.every(pagePrice)) delete ev.offers;
      if (ev.offers && t.sold_out) ev.offers.availability = "https://schema.org/SoldOut";
      ev.keywords = mine.keywords;
      const place = trPlace(t);
      if (ev.location && typeof ev.location === "object" && !Array.isArray(ev.location)) { if (!ev.location.geo && place.geo) ev.location.geo = place.geo; if (place.amenityFeature) ev.location.amenityFeature = place.amenityFeature; }
      g.push(trRailroad(t), trTrip(t, url), trBreadcrumb(url, [["Christmas Train Rides", TR_HUB], [sn, trGuideUrl(t.state)], ...(bcM ? [[`Near ${trMetroTitleName(bcM)}`, trMetroUrl(bcM)]] : []), [nm, t.page]]));
      const trip = g[g.length - 2]; trip.subjectOf = { "@id": ev["@id"] || url + "#event" }; trip.itinerary.itemListElement[0].item = ev.location && ev.location["@id"] ? { "@id": ev.location["@id"] } : { "@type": "Place", name: t.station || t.town, address: trAddress(t) };
      if (!j["@graph"]) return `<script type="application/ld+json"${a}>${trJson({ "@context": "https://schema.org", "@graph": g })}</script>`;
      return `<script type="application/ld+json"${a}>${trJson(j)}</script>`;
    } catch (e) { return m; }
  });
  return trLdImgLicense(out);
}

/* ---------- state cards (li.rtt-rc) on the hub and the by-state page ---------- */
// Each card's count, Polar Express line and "See all N rides" list come from the rides, and every ride in the list links
// its own page: the two strongest train pages pass authority to all 261 ride pages and to each state's today page.
function trStateCards(html, T, day, opts) {
  const toGuide = !!(opts && opts.toGuide);
  let n = 0;
  const out = html.replace(/<li class="rtt-rc"([^>]*)>([\s\S]*?)<\/li>(?=\s*(?:<li class="rtt-rc"|<\/ul>))/g, (m, attrs, inner) => {
    const g = /href="\/blog\/christmas-train-ride-([a-z-]+)"/.exec(inner); if (!g) return m;
    const list = T.byState.get(g[1]); if (!list || !list.length) return m;
    const sn = TR_STATE_NAMES[list[0].st], lic = list.filter((t) => t.licensed), wk = trWeekend(day);
    const meta = `${trPlural(list.length, "holiday train")} &middot; ${lic.length ? `Polar Express in ${trEsc([...new Set(lic.map((t) => String(t.town || "").split(" to ")[0]))].join(", "))}` : "No licensed Polar Express"}`;
    const rides = list.map((t) => `<a href="${trEsc(t.page)}">${trEsc(trShortName(t))}</a>${t.town ? ` (${trEsc(t.town)})` : ""}`).join("; ");
    const nWk = list.filter((t) => trRunsOn(t, wk).length).length;
    let x = inner.replace(/<p class="rtt-rc__meta">[\s\S]*?<\/p>/, `<p class="rtt-rc__meta">${meta}</p>`);
    // the hub (Dec 3 2026, Matt): one strong link to the state guide instead of every ride, so the hub's authority
    // reaches the guides and they pass it on to their own rides; the by-state page keeps the full ride lists
    const allTo = `<a class="rtt-rc__all" href="${trGuideUrl(g[1])}">See all ${trPlural(list.length, "Christmas train ride")} in ${trEsc(sn)} <span aria-hidden="true">→</span></a>`;
    if (toGuide) x = x.replace(/<details class="rtt-rc__rides">[\s\S]*?<\/details>/, "") + `<p class="rtt-rc__go">${allTo}</p>`;
    else x = /<details class="rtt-rc__rides">/.test(x)
      ? x.replace(/<details class="rtt-rc__rides">[\s\S]*?<\/details>/, `<details class="rtt-rc__rides"><summary>See all ${list.length} rides<span class="rtt-tr-sr"> in ${trEsc(sn)}</span></summary><p>${rides}</p></details>`)
      : x + `<details class="rtt-rc__rides"><summary>See all ${list.length} rides</summary><p>${rides}</p></details>`;
    x += `<p class="rtt-rc__wk"><a href="${trWkUrl(g[1])}">${nWk ? `${trPlural(nWk, "train")} this weekend` : "Today and this weekend"} in ${trEsc(sn)} <span aria-hidden="true">→</span></a></p>`;
    n++;
    return `<li class="rtt-rc"${attrs}>${x}</li>`;
  });
  return n ? out.replace("</head>", `<style id="rtt-tr-rc">.rtt-rc__go{margin:10px 0 0!important}.rtt-rc__all{display:inline-flex;align-items:center;gap:4px;min-height:40px;font:800 15px/1.3 "Nunito",sans-serif;color:#b8443a!important;text-decoration:underline;text-underline-offset:3px}.rtt-rc__wk{margin:8px 0 0!important;font:800 14px/1.3 "Nunito",sans-serif}.rtt-rc__wk a{display:inline-flex;align-items:center;min-height:40px;color:#b8443a!important;text-decoration:none!important}.rtt-rc__rides p{line-height:1.9!important}.rtt-rc__rides p a{color:#b8443a!important;padding:2px 0}</style></head>`) : html;
}

/* ---------- the hub (/christmas-train-rides), rebuilt Dec 1 2026 like the kids' events page ---------- */
// Matt: "operate and function like /christmas-events-for-kids"; ride pages are the only pages that link out to railroads;
// authority flows hub -> state guides, weekend pages and every ride page; Christmas trains on the live globe.
// Order: hero and search (Squarespace) -> near you, running today, this weekend, watch live -> the map -> a jump bar,
// trains by kind, by state (collapsible regions), town by town (collapsible regions), questions, more train trips.
var TR_TKINDS = [
  ["lic", "Polar Express", "The Polar Express", "The licensed ride from the book: golden tickets, cocoa and cookies, a reading of the story and the first gift of Christmas.", (t) => t.licensed],
  ["santa", "Santa", "Santa trains", "Santa and his elves come aboard, or wait at the North Pole, to visit every seat. The classic first Christmas train for little kids.", (t) => t.santa && !t.licensed],
  ["eve", "Evenings", "Evening light trains", "After-dark rides past lit-up woods, towns and depots, many with carols and cocoa. Pajamas welcome.", (t) => t.evening],
  ["date", "Couples", "Dinner and date-night trains", "Holiday dinner trains, wine and brunch rides and lantern-lit evenings: the Christmas trains for couples.", (t) => t.dinner || /wine|dinner|brunch|starlight|lantern|beer|cocktail/i.test(`${t.name} ${t.included || ""}`)],
  ["steam", "Steam", "Steam trains", "Real steam locomotives, whistle and all, dressed for the holidays.", (t) => t.steam],
  ["u30", "Under $30", "Christmas trains under $30", "Rides that start at $30 a ticket or less, a few of them free with a donation.", (t) => t.free || (t.price_low != null && t.price_low <= 30)],
  ["after", "After Christmas", "Trains after Christmas Day", "Still running in the week after Christmas, often into New Year's: a plan for the quiet days.", (t) => t.end && t.end >= `${TR_YEAR}-12-26`],
  ["sensory", "Sensory-friendly", "Sensory-friendly rides", "Calmer departures with lower music and softer lights, for kids who need a quieter ride.", (t) => t.sensory]
];
// the next rides first: running or still to come, the licensed and Santa rides ahead, then by the next date
function trSoonest(list, day) {
  return list.filter((t) => trDayState(t, day) !== "ended").map((t) => [t, trNextRun(t, day) || t.start || "9999"])
    .sort((a, b) => (b[0].licensed - a[0].licensed) || String(a[1]).localeCompare(String(b[1])) || a[0].name.localeCompare(b[0].name)).map((x) => x[0]);
}
function trRideLi(t, byTown) {
  const town = t.town ? `${t.town.split(" to ")[0]}, ${t.st}` : t.st;
  const bi = trBookOrAlert(t, null, "hub_kind");
  return byTown ? `<li><a href="${trEsc(t.page)}">${trEsc(town)}</a><span>${trEsc(trClip(t.railroad || "", 40))}</span>${bi}</li>` : `<li><a href="${trEsc(t.page)}">${trEsc(trShortName(t))}</a><span>${trEsc(town)}</span>${bi}</li>`;
}
// a kind's full list on the hub, by state: each state links its guide, where every one of those rides is
function trKindStates(all) {
  const m = new Map(); for (const t of all) m.set(t.state, (m.get(t.state) || []).concat(t));
  return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([st, l]) => `<li><a href="${trGuideUrl(st)}">${trEsc(TR_STATE_NAMES[l[0].st] || st)}</a><span>${trEsc(l.length > 2 ? trPlural(l.length, "ride") : l.map((t) => t.town ? t.town.split(" to ")[0] : trShortName(t)).join(", "))}</span></li>`).join("");
}
function trTrainKinds(T, day) {
  const wk = trWeekend(day);
  const cards = TR_TKINDS.map(([k, tag, h, p, f]) => {
    const all = T.uniq.filter(f); if (!all.length) return "";
    const byTown = k === "lic";
    // this weekend's rides first, then the next to run; one ride per name so the four aren't all alike
    const live = all.filter((t) => trDayState(t, day) !== "ended").map((t) => [t, trRunsOn(t, wk).length ? 0 : 1, trNextRun(t, day) || t.start || "9999"])
      .sort((a, b) => (trBk(b[0]) - trBk(a[0])) || a[1] - b[1] || String(a[2]).localeCompare(String(b[2])) || a[0].name.localeCompare(b[0].name)).map((x) => x[0]);
    const top = [], names = new Set();
    for (const t of live.length ? live : all) { const n = trShortName(t); if (!byTown && names.has(n)) continue; names.add(n); top.push(t); if (top.length === 4) break; }
    const rest = all.filter((t) => !top.includes(t)).sort((a, b) => a.st.localeCompare(b.st) || (a.town || "").localeCompare(b.town || "") || a.name.localeCompare(b.name));
    const label = { lic: "Polar Express rides", santa: "Santa trains", eve: "evening light trains", date: "dinner and date-night trains", steam: "steam trains", u30: "rides under $30", after: "trains after Christmas", sensory: "sensory-friendly rides" }[k];
    return `<li class="rtt-hx__tk" data-k="${k}"><span class="rtt-hx__kk">${tag} <b>${all.length}</b></span><h3 class="rtt-hx__kh">${h}</h3><p class="rtt-hx__kp">${p}</p><ul class="rtt-hx__rides" role="list">${top.map((t) => trRideLi(t, byTown)).join("")}</ul>${rest.length ? `<details class="rtt-hx__all"><summary>All ${all.length} ${label}${byTown ? "" : ", by state"}</summary><ul class="rtt-hx__rides" role="list">${byTown ? rest.map((t) => trRideLi(t, byTown)).join("") : trKindStates(all)}</ul></details>` : ""}</li>`;
  }).join("");
  return `<section class="rtt-hx__sec" id="by-kind" aria-labelledby="hx-kind-h"><p class="rtt-hx__eb">Pick your ride</p><h2 class="rtt-hx__h" id="hx-kind-h">Christmas trains by kind</h2>
<p class="rtt-hx__p">${T.uniq.length} rides for kids, families and couples. Each one has its own page with dates, times, prices and tickets.</p>
<ul class="rtt-hx__kinds" role="list">${cards}</ul></section>`;
}
// the cities families search from, for the near-a-city questions (same cities as the search's Popular row and more)
var TR_FAQ_CITIES = [["Los Angeles", 34.05, -118.24], ["San Diego", 32.72, -117.16], ["San Francisco", 37.77, -122.42], ["Seattle", 47.61, -122.33], ["Phoenix", 33.45, -112.07], ["Denver", 39.74, -104.99], ["Dallas", 32.78, -96.8], ["Houston", 29.76, -95.37], ["Chicago", 41.88, -87.63], ["Minneapolis", 44.98, -93.27], ["Detroit", 42.33, -83.05], ["Nashville", 36.16, -86.78], ["Atlanta", 33.75, -84.39], ["Charlotte", 35.23, -80.84], ["Washington, DC", 38.9, -77.04], ["Philadelphia", 39.95, -75.17], ["New York City", 40.71, -74.01], ["Boston", 42.36, -71.06], ["Kansas City", 39.1, -94.58], ["Louisville", 38.25, -85.76]];
function trRideA(t, extra) { return `<a href="${trEsc(t.page)}">${trEsc(trShortName(t))}</a> in ${trEsc((t.town || "").split(" to ")[0])}, ${t.st}${extra || ""}`; }
function trList(a) { const sep = a.some((x) => /,/.test(String(x).replace(/<[^>]+>/g, ""))) ? ";" : ","; return a.length < 2 ? a.join("") : a.length === 2 ? `${a[0]} and ${a[1]}` : a.slice(0, -1).join(sep + " ") + sep + " and " + a[a.length - 1]; }
// the CPKC Holiday Train: what most "christmas train schedule", "where is the christmas train" and "christmas train
// tracker" searches mean. Facts from CPKC's 2026 announcement (Oct 13 2026): Nov 19 to Dec 20, 182 stops in six provinces
// and 13 states, first stops in Missouri, Mississippi, Louisiana and Texas; free concerts and food bank drives, no rides.
var TR_HT = { start: "2026-11-19", end: "2026-12-20", stops: 182, states: 13, url: "https://cpkcr.com/holidaytrain",
  first: "Blue Springs, Missouri; Meridian and Jackson, Mississippi; Vicksburg, Monroe, Ruston, DeQuincy, Leesville and Zwolle, Louisiana; and Port Arthur, Texas" };
function trHolidayTrainQa(day) {
  if (TR_YEAR !== 2026) return [];
  const on = day >= TR_HT.start && day <= TR_HT.end, over = day > TR_HT.end, link = `<a href="${TR_HT.url}" rel="noopener" target="_blank">CPKC's Holiday Train page</a>`;
  const where = over ? `The CPKC Holiday Train finished its ${TR_YEAR} tour on December 20.` : `${on ? "It is on tour now:" : "It tours"} the CPKC Holiday Train runs from November 19 to December 20, ${TR_YEAR}, with ${TR_HT.stops} stops in six Canadian provinces and ${TR_HT.states} U.S. states.`;
  return [
    ["Where is the Christmas train right now?", `The lit-up "Christmas train" most people mean is the CPKC Holiday Train, a freight train covered in lights that stops for free concerts and food bank drives. ${where} ${over ? "" : `This year it goes farther south than ever, with first stops in ${TR_HT.first}. Each stop's day, time and place is on ${link}.`} It carries no passengers: to ride a Christmas train, search your town at the top of this page.`.replace(/\s+/g, " ").trim()],
    [`What is the Christmas train schedule for ${TR_YEAR}?`, `For the CPKC Holiday Train (the concert train), ${over ? `the ${TR_YEAR} tour ran November 19 to December 20` : `the tour runs November 19 to December 20, ${TR_YEAR}, and every stop's time is on ${link}`}. For Christmas trains you can ride, every one of the rides on this page has its own ${TR_YEAR} schedule: tap a ride for its departures, or use This weekend to see what runs in your state.`],
    ["Can you ride the CPKC Holiday Train?", `No. The CPKC Holiday Train has no passenger cars: it stops, opens a stage in a boxcar and puts on a free concert, and families bring food or money for the local food bank. To ride a lit-up train with Santa or the Polar Express, pick one near you on this page.`]
  ];
}
function trHubFaq(T, day) {
  const c = trCounts(T.uniq, day), nS = new Set(T.uniq.map((t) => t.st)).size, live = T.uniq.filter((t) => trDayState(t, day) !== "ended");
  const wk = trWeekend(day), wkL = T.uniq.filter((t) => trRunsOn(t, wk).length);
  const wkSt = [...wkL.reduce((m, t) => m.set(t.state, (m.get(t.state) || 0) + 1), new Map()).entries()].sort((a, b) => b[1] - a[1]);
  const pick = (f, n) => trSoonest(T.uniq.filter(f), day).slice(0, n);
  const qa = [];
  qa.push(["Where can I find a Christmas train ride near me?", `Type your town in the search at the top of this page, or tap Near me. Rally sorts all ${c.trains} Christmas train rides in ${nS} states by distance from you, from licensed Polar Express rides to Santa trains, evening light trains and dinner trains, for kids, families and couples. Every ride has its own page with its dates, times, prices and the railroad's ticket link. Looking for Santa visits, parades or markets instead? See <a href="/christmas-events-for-kids">Christmas events for kids, families and couples</a>.`]);
  if (wkL.length) qa.push(["Which Christmas trains are running this weekend?", `${trPlural(wkL.length, "Christmas train")} run this weekend, ${trDateShort(wk[0])}${wk[1] ? ` and ${trDateShort(wk[1]).replace(/^[A-Z][a-z]+ /, "")}` : ""}. The most are in ${trList(wkSt.slice(0, 4).map(([st, n]) => `<a href="${trWkUrl(st)}">${trEsc(TR_STATE_NAMES[(T.byState.get(st) || [{}])[0].st])} (${n})</a>`))}; every state's this-weekend page lists times and what's sold out.`]);
  // Dec 4 2026 (Matt: "optimize the main page for how people actually search"): Search Console's queries for this page and
  // the train pages (28 days to Dec 3) lead with "christmas train schedule 2026", "christmas train route", "where is the
  // christmas train", "christmas train tracker" and "when is the christmas train coming": the CPKC Holiday Train, which
  // carries no passengers. They get a straight answer and a way to a train families can ride. Then the Polar Express and
  // Santa train "near me" searches, and the city questions last.
  for (const x of trHolidayTrainQa(day)) qa.push(x);
  const licN = T.uniq.filter((t) => t.licensed && trDayState(t, day) !== "ended"), santaN = T.uniq.filter((t) => t.santa && trDayState(t, day) !== "ended");
  if (licN.length) qa.push(["Where is the closest Polar Express train ride to me?", `Tap Near me in the search at the top of this page, then the Polar Express button: Rally sorts the ${trPlural(licN.length, "licensed Polar Express ride")} still running this season by distance from you. You can also type a town, a ZIP code or "polar express" with a city, like "polar express denver". Each ride's page has its departures, prices and the railroad's ticket link.`]);
  if (santaN.length) qa.push(["Where can I ride a Santa train near me?", `${trPlural(santaN.length, "Christmas train")} on this page have Santa on board or at the station this season. Tap Near me, then the Santa button, to list them closest first, or type "santa train" with your town.`]);
  const cityQ = qa.length;
  for (const [city, lat, lng] of TR_FAQ_CITIES) {
    const near = live.filter((t) => t.lat != null).map((t) => [t, trMiles({ lat, lng }, t)]).sort((a, b) => a[1] - b[1]);
    const close = near.filter((x) => x[1] <= 150).slice(0, 5), use = close.length ? close : near.slice(0, 2);
    if (!use.length) continue;
    const st = use[0][0];
    qa.push([`What Christmas train rides are near ${city}?`, `The closest Christmas trains to ${city} still running this season are ${trList(use.map(([t, d]) => trRideA(t, `${t.licensed ? " (Polar Express)" : ""}, about ${Math.max(5, Math.round(d / 5) * 5)} miles away`)))}. Each ride's page has its dates, times, prices and tickets, and the <a href="${trEsc(st.guide)}">${trEsc(trStateName(st))} Christmas train guide</a> compares them.`]);
  }
  const lic = trSoonest(T.uniq.filter((t) => t.licensed), day).concat(T.uniq.filter((t) => t.licensed && trDayState(t, day) === "ended"));
  if (lic.length) qa.push([`Which towns have a Polar Express train ride in ${TR_YEAR}?`, `The licensed Polar Express runs from ${trPlural(lic.length, "station")} in ${TR_YEAR}: ${trList(lic.map((t) => `<a href="${trEsc(t.page)}">${trEsc((t.town || "").split(" to ")[0])}, ${t.st}</a>`))}.`]);
  const date = pick(TR_TKINDS[3][4], 6);
  if (date.length) qa.push(["Are there Christmas train rides for adults or a date night?", `Yes. Evening and dinner trains make the best Christmas dates: ${trList(date.map((t) => trRideA(t)))}. Every evening light train on this page works as a date too: look for Evenings and Couples under Christmas trains by kind.`]);
  const after = T.uniq.filter(TR_TKINDS[6][4]);
  if (after.length) qa.push(["Are there Christmas trains after Christmas Day?", `Yes. ${after.length} of the ${c.trains} rides still run on December 26 or later, including ${trList(trSoonest(after, day).slice(0, 5).map((t) => trRideA(t)))}. Tap Runs after Christmas in the search to see all of them by distance.`]);
  const cheap = T.uniq.filter(TR_TKINDS[5][4]), free = T.uniq.filter((t) => t.free);
  if (cheap.length) qa.push(["Are there cheap Christmas train rides for families?", `Yes. ${cheap.length} rides start at $30 a ticket or less${free.length ? `, and ${free.length} ${free.length === 1 ? "is" : "are"} free: ${trList(free.slice(0, 5).map((t) => trRideA(t)))}` : ""}. Tap Under $30 in the search, or sort by lowest price.`]);
  const steam = T.uniq.filter((t) => t.steam);
  if (steam.length) qa.push(["Are there steam Christmas trains near me?", `${trPlural(steam.length, "Christmas ride")} on this page pull with a real steam locomotive, among them ${trList(trSoonest(steam, day).slice(0, 5).map((t) => trRideA(t)))}. Tap Steam trains in the search to sort them by distance.`]);
  const sens = T.uniq.filter((t) => t.sensory);
  if (sens.length) qa.push(["Are there sensory-friendly Christmas train rides?", `Yes: ${trList(sens.slice(0, 6).map((t) => trRideA(t)))} ${sens.length === 1 ? "runs a" : "run"} quieter departures with softer music and lights. Each ride's page says how to book them.`]);
  const top = [...T.byState.entries()].map(([st, l]) => [st, l.filter((t) => !t.dup_of).length, l[0].st]).sort((a, b) => b[1] - a[1]).slice(0, 3);
  qa.push(["Which states have the most Christmas train rides?", `${trList(top.map(([st, n, code]) => `<a href="${trGuideUrl(st)}">${trEsc(TR_STATE_NAMES[code])}</a> (${n})`))} have the most in ${TR_YEAR}. Even states without a tourist railroad usually have a Christmas train within a few hours' drive: every state guide lists the closest ones over the state line.`]);
  // the city questions after the rest
  { const cut = qa.splice(cityQ, qa.filter((x, i) => i >= cityQ && /^What Christmas train rides are near /.test(x[0])).length); qa.push(...cut); }
  qa.push(["Do you sell tickets for these Christmas trains?", "No. Each ride's own page links to the railroad or museum that runs it, so you pay their price and get their confirmation. Rally checks every ride's dates, times and prices against the railroad's site and marks the ones that sell out."]);
  qa.push(["How is this page different from the Christmas train guide by state?", `This page is the search and the map: every Christmas train, closest to you first, with what runs today and this weekend. The <a href="/blog/christmas-train-rides-by-state">Christmas train guide by state</a> explains licensed and unlicensed rides, what tickets cost and how to book without the stress.`]);
  return qa;
}
function trHubFaqHtml(qa) {
  return `<section class="rtt-hx__sec" id="faq" aria-labelledby="faq-h"><p class="rtt-hx__eb">Good to know</p><h2 class="rtt-hx__h" id="faq-h">Christmas trains near you: questions families ask</h2>
<div class="rtt-lp__faq rtt-hx__faq">${(() => { const d = qa.map(([q, a]) => `<details><summary>${trEsc(q)}</summary><p>${a}</p></details>`); return d.length > 10 ? d.slice(0, 8).join("") + `<details class="rtt-gd__more"><summary>Show all ${d.length} questions</summary>${d.slice(8).join("")}</details>` : d.join(""); })()}</div></section>`;
}
var trPlain = (h) => String(h).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&rsquo;/g, "’").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
// the search's ride list (#xm-data): every ride links to its own page, no railroad links, and rides missing from the
// Squarespace copy are added from the data (search and map then cover every ride)
// Dec 9 2026: every ride the search sheet can offer, for the state guides' hero search (trainsheet.js, trSheetHero).
// Rows: name, town, state, lat, lng, start, end, when, lowest price, tags, railroad, page, next departures, today's
// status, price label, booking link (only for rides with seats through Rally's FareHarbor link), ride id. Sold-out,
// finished, postponed and cancelled rides are left out, so the sheet never offers a dead end.
export function trSheetData(T) {
  const day = trLocal("-05:00").day, wk = trWeekend(day), r = [], seen = new Set(), g = {}, s = {};
  for (const t0 of T.uniq) {
    const t = t0.dup_of ? T.byId.get(t0.dup_of) || t0 : t0;
    if (seen.has(t.id) || t.lat == null || t.sold_out || t.status === "cancelled" || t.status === "postponed") continue;
    const d = trLocal(t.tz).day, ds = trDayState(t, d); if (ds === "ended") continue;
    seen.add(t.id);
    const tags = [t.santa && "santa", (t.free || (t.price_low != null && t.price_low <= 30)) && "u30", t.minutes && t.minutes <= 60 && "short", t.end && t.end >= `${TR_YEAR}-12-26` && "after", t.licensed && "lic", t.steam && "steam", t.sensory && "sensory", trBk(t) && "bk"].filter(Boolean).join(",");
    const nx = t.exact && t.dates ? t.dates.filter((x) => x >= d).slice(0, 5) : [];
    const stt = ds === "runs" ? "today" : trRunsOn(t, wk).length ? "wk" : "";
    const name = trShortName(t).replace(/THE POLAR EXPRESS\u2122?|THE POLAR EXPRESS/g, "The Polar Express");
    r.push([name, (t.town || "").split(" to ")[0], t.st, t.lat, t.lng, t.start || "", t.end || "", trSpan(t) || t.season || "", t.free ? 0 : t.price_low ?? null, tags, t.railroad || "", t.page, nx, stt, t.free ? "Free" : t.price_low != null ? `From ${trMoney(t.price_low)}` : "", trBk(t) ? t.book : "", t.id]);
    if (!g[t.st]) { g[t.st] = trGuideUrl(t.state); s[t.st] = TR_STATE_NAMES[t.st] || t.state; }
  }
  return { r, s, g, a: TR_TS_ALIAS, z: XN_Z3 };
}
function trHubSearchData(html, T) {
  const re = /(<script type="application\/json" id="xm-data">)([\s\S]*?)(<\/script>)/, m = re.exec(html); if (!m) return html;
  let G; try { G = JSON.parse(m[2]); } catch (e) { return html; }
  if (!G || !Array.isArray(G.r)) return html;
  const byKey = new Map(T.list.map((t) => [`${t.guide}#${t.anchor}`, t])), seen = new Set();
  const day = trLocal("-05:00").day, wk = trWeekend(day);
  // for the cards: the next departures (exact dates), today's status and the starting price
  const extra = (t) => {
    const d = trLocal(t.tz).day, ds = trDayState(t, d);
    const nx = t.exact && t.dates ? t.dates.filter((x) => x >= d).slice(0, 5) : [];
    const stt = t.sold_out ? "sold" : ds === "ended" ? "ended" : ds === "runs" ? "today" : trRunsOn(t, wk).length ? "wk" : "";
    const fr = t.free ? "Free" : t.price_low != null ? `From ${trMoney(t.price_low)}` : "";
    return [nx, stt, fr];
  };
  // Dec 7 2026 (Matt: an instant book filter on the hub finder): rides with seats through Rally's FareHarbor link get
  // the "bk" tag and their booking link (a[20]), so the finder can filter to them, list them first and book in place
  const bkx = (t, x) => { if (!trBk(t)) return x; const tg = String(x[10] || "").split(",").filter(Boolean); if (!tg.includes("bk")) tg.push("bk"); x[10] = tg.join(","); while (x.length < 20) x.push(""); x[20] = t.book; x[21] = t.id; return x; };
  G.r = G.r.map((r) => { const t = byKey.get(`/blog/${r[11]}#ride-${r[12]}`); const x = r.slice(0, 16); x[13] = ""; if (t) { seen.add(t.id); if (t.dup_of) seen.add(t.dup_of); x[16] = t.dup_of ? (T.byId.get(t.dup_of) || t).page : t.page; if (/POLAR EXPRESS/.test(x[0])) x[0] = x[0].replace(/THE POLAR EXPRESS\u2122?|THE POLAR EXPRESS/g, "The Polar Express"); x.push(...extra(t.dup_of ? T.byId.get(t.dup_of) || t : t)); bkx(t.dup_of ? T.byId.get(t.dup_of) || t : t, x); } return x; });
  for (const t of T.uniq) {
    if (seen.has(t.id) || t.lat == null) continue;
    const tags = [t.santa && "santa", (t.free || (t.price_low != null && t.price_low <= 30)) && "u30", t.minutes && t.minutes <= 60 && "short", t.end && t.end >= `${TR_YEAR}-12-26` && "after", t.licensed && "lic", t.steam && "steam", t.sold_out && "soldout", t.sensory && "sensory"].filter(Boolean).join(",");
    G.r.push(bkx(t, [trShortName(t), (t.town || "").split(" to ")[0], t.st, t.lat, t.lng, t.start || "", t.end || "", trSpan(t) || t.season || "Dates coming", trPrice(t) || "See the ride's page", t.free ? 0 : t.price_low ?? null, tags, t.guide.replace(/^\/blog\//, ""), t.anchor.replace(/^ride-/, ""), "", t.railroad || "", t.length || "", t.page, ...extra(t)]));
  }
  // Dec 7 2026 (Matt): the hub finder leaves out rides that are sold out for the season
  G.r = G.r.filter((x) => x[18] !== "sold");
  return html.replace(re, (all, a, b, c) => a + JSON.stringify(G).replace(/</g, "\\u003c") + c);
}
// the search script: cards open the ride's page (no railroad button), no book and shop cards between results
/* ---------- the train hub's search, made as smart as the events hub's (Dec 4 2026, Matt: "improve the search from the main
   hub to make it as good as the Christmas events one, but for trains") ----------
   Measured on the live search before (20 real queries): a ZIP code, "near me", "dfw", "nola", "okc", "kc", "twin cities",
   "orange county", "tampa bay", "bay area", "santa train denver", "christmas train rides near seattle", "polar express
   in texas" and a typo ("grapvine") all found nothing, and the list underneath kept the last city's results; "polar
   express" opened Williams, AZ and "steam" opened Steamboat Springs. The query is now read first (tsIntent):
   - kinds of ride (Polar Express, steam, Santa, sensory-friendly, after Christmas, under $30, an hour or less) turn on
     the matching filters and come out of the query; on their own they list those rides closest to the visitor
   - filler words (christmas, train rides, near, in, for kids...) come out
   - a ZIP code goes to its area (ZIP3 centroids, the same table as the events hub)
   - "near me" uses the visitor's location (the Near me button), metro nicknames go to their city (dfw, kc, nola, okc,
     twin cities, orange county, tampa bay, bay area, socal...), a state name lists that state
   - a ride's own name opens that ride; a town is matched as before, then with one typo allowed, then in the U.S. place
     list (/rtt/geo/us/<xx>.json) so any U.S. town works
   - nothing found: the list resets to every ride, soonest first, instead of keeping the last search's city */
// metro nicknames for the train searches (the hub's finder and the search sheet on the state guides)
var TR_TS_ALIAS = {dfw: 'dallas|TX', 'dallas fort worth': 'dallas|TX', kc: 'kansas city|MO', kcmo: 'kansas city|MO', nola: 'new orleans|LA', phx: 'phoenix|AZ', atx: 'austin|TX', htx: 'houston|TX', satx: 'san antonio|TX', chi: 'chicago|IL', chitown: 'chicago|IL', chicagoland: 'chicago|IL', slc: 'salt lake city|UT', okc: 'oklahoma city|OK', 'tampa bay': 'tampa|FL', 'twin cities': 'minneapolis|MN', msp: 'minneapolis|MN', 'orange county': 'anaheim|CA', oc: 'anaheim|CA', 'inland empire': 'riverside|CA', 'long island': 'hicksville|NY', dmv: 'washington|DC', 'dc area': 'washington|DC', triangle: 'raleigh|NC', 'the triangle': 'raleigh|NC', 'silicon valley': 'san jose|CA', 'south bay': 'san jose|CA', 'east bay': 'oakland|CA', 'bay area': 'san francisco|CA', 'sf bay area': 'san francisco|CA', socal: 'los angeles|CA', 'southern california': 'los angeles|CA', norcal: 'sacramento|CA', 'northern california': 'sacramento|CA', 'motor city': 'detroit|MI', 'mile high': 'denver|CO', 'front range': 'denver|CO', 'big apple': 'new york city|NY', 'nyc area': 'new york city|NY', cle: 'cleveland|OH', cbus: 'columbus|OH', cincy: 'cincinnati|OH', indy: 'indianapolis|IN', jax: 'jacksonville|FL', abq: 'albuquerque|NM', pdx: 'portland|OR', sacto: 'sacramento|CA', stl: 'st louis|MO', bmore: 'baltimore|MD', pgh: 'pittsburgh|PA', burgh: 'pittsburgh|PA', mia: 'miami|FL', 'south florida': 'miami|FL', 'central florida': 'orlando|FL', lv: 'las vegas|NV', 'hampton roads': 'virginia beach|VA', 'puget sound': 'seattle|WA', 'hill country': 'austin|TX', 'lehigh valley': 'allentown|PA', poconos: 'stroudsburg|PA', 'the poconos': 'stroudsburg|PA', 'cape cod': 'barnstable|MA', 'north jersey': 'newark|NJ', 'south jersey': 'cherry hill|NJ', 'upstate ny': 'albany|NY', 'upstate new york': 'albany|NY', 'the bay': 'san francisco|CA', 'new england': 'boston|MA', 'the smokies': 'gatlinburg|TN', 'smoky mountains': 'gatlinburg|TN'};
var TR_TS_JS = (z3) => String.raw`
  var TS_Z3 = ${JSON.stringify(z3)};
  var TS_FILL = {}; ('christmas xmas holiday holidays train trains ride rides railroad railway railroads excursion excursions trip trips near nearby around in for kids kid family families the a an best closest nearest top tickets ticket to with and of on at my area show find me 2026 2027 events event').split(' ').forEach(function (w) { TS_FILL[w] = 1; });
  var TS_KIND = [[/ (the )?polar express | polar /, 'lic'], [/ steam( engine| locomotive)?s? /, 'steam'], [/ santa( claus)?s? | north pole /, 'santa'], [/ sensory( friendly)? | autism | autistic /, 'sensory'], [/ after christmas | new years? /, 'after'], [/ cheap | budget | affordable | under (\$ )?30 /, 'u30'], [/ short | toddlers? | an hour or less | under an hour /, 'short']];
  var TS_ALIAS = ${JSON.stringify(TR_TS_ALIAS)};
  var TS_ST = {}; Object.keys(G.s).forEach(function (k) { TS_ST[norm(G.s[k])] = k; TS_ST[k.toLowerCase()] = TS_ST[k.toLowerCase()] || k; });
  function tsLev(a, b, max) { if (Math.abs(a.length - b.length) > max) return 99; var p = []; for (var j = 0; j <= b.length; j++) p[j] = j; for (var i = 1; i <= a.length; i++) { var c = [i], lo = i; for (var j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (c[j] < lo) lo = c[j]; } if (lo > max) return 99; p = c; } return p[b.length]; }
  function tsTown(name, st) { for (var i = 0; i < T.length; i++) if (norm(T[i].n) === name && (!st || T[i].st === st)) return T[i]; return null; }
  function tsIntent(v) {
    var n = ' ' + norm(v) + ' ', I = {kinds: [], near: false, zip: null, q: ''};
    var z = n.match(/ (\d{5})( \d{4})? /); if (z) { I.zip = z[1]; n = n.replace(z[0], ' '); }
    if (/ (near me|nearby|close to me|closest to me|around me|my location|near my location|close by) /.test(n)) { I.near = true; n = n.replace(/ (near me|nearby|close to me|closest to me|around me|my location|near my location|close by) /g, ' '); }
    TS_KIND.forEach(function (k) { if (k[0].test(n)) { I.kinds.push(k[1]); n = n.replace(k[0], ' '); } });
    var w = n.trim().split(/\s+/).filter(Boolean);
    // a nickname that has a filler word in it ("bay area", "dc area") is read before the filler words come out
    I.q = w.join(' '); if (!TS_ALIAS[I.q] && !G.a[I.q]) I.q = w.filter(function (x) { return !TS_FILL[x]; }).join(' ');
    return I;
  }
  function tsFilters(kinds) {
    Object.keys(state.filters).forEach(function (f) { state.filters[f] = false; });
    kinds.forEach(function (f) { state.filters[f] = true; });
    [].forEach.call(root.querySelectorAll('[data-f]'), function (b) { b.setAttribute('aria-pressed', state.filters[b.getAttribute('data-f')] ? 'true' : 'false'); });
  }
  function tsAt(lat, lon, label) { state.origin = {lat: lat, lon: lon}; state.label = label; state.stateFilter = null; state.sort = 'near'; state.shown = 12; sortSel.value = 'near'; save(); render(true); }
  function tsAll(miss) { state.origin = null; state.stateFilter = null; state.label = ''; state.sort = 'soon'; state.shown = 12; sortSel.value = 'soon'; render(true, miss); }
  function tsNear(cb) { if (!window.fetch) { cb(null); return; } fetch('/christmas-train-rides/near.json', {credentials: 'omit'}).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { cb(j && j.lat != null ? j : null); }, function () { cb(null); }); }
  function tsNearMe() { var nb = [].filter.call(root.querySelectorAll('button'), function (x) { return /^near me$/i.test(x.textContent.trim()); })[0]; if (nb) { nb.click(); return; } tsNear(function (j) { if (j) tsAt(j.lat, j.lng, j.where || 'you'); else tsAll(); }); }
  function tsPlace(name, st, cb) {
    if (!window.fetch || name.length < 3) { cb(null); return; }
    fetch('/rtt/geo/us/' + name.slice(0, 2) + '.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (S) {
      var rows = S && S[name]; if (rows && st) rows = rows.filter(function (r) { return r[1] === st; });
      if (!rows || !rows.length) { var best = null, bd = 99, max = name.length >= 8 ? 2 : 1; Object.keys(S || {}).forEach(function (k) { var d = tsLev(name, k, max); if (d < bd && S[k].some(function (r) { return !st || r[1] === st; })) { bd = d; best = k; } }); rows = best ? S[best].filter(function (r) { return !st || r[1] === st; }) : null; }
      cb(rows && rows.length ? rows[0] : null);
    }, function () { cb(null); });
  }
  function submit() {
    var v = input.value.trim(); if (!v) { input.focus(); return; }
    closeSug(); var raw = norm(v), I = tsIntent(v); save();
    try { window.gtag && gtag('event', 'train_search', {q: raw.slice(0, 60), kinds: I.kinds.join(','), zip: I.zip ? 1 : 0, near: I.near ? 1 : 0}); } catch (e) {}
    /* Dec 7 2026: also the standard search event (a key event in GA), so every search on the site is counted the same way */
    try { if (window.gtag && raw) gtag('event', 'search', {search_term: raw.slice(0, 80), source: 'train_finder'}); } catch (e) {}
    // a town typed in full ("santa fe", "santa claus in") wins over the kinds inside its name
    var rw = raw.split(' '), rst = null, rnm = raw; if (rw.length > 1 && TS_ST[rw[rw.length - 1]] && TS_ST[rw[rw.length - 1]].length === 2) { rst = TS_ST[rw[rw.length - 1]]; rnm = rw.slice(0, -1).join(' '); }
    var tx = G.a[raw] ? null : tsTown(rnm, rst); if (tx && tsIntent(v).kinds.length) { tsFilters([]); pick({type: 'town', t: tx, label: tx.n + ', ' + tx.st}); return; }
    // a ride's own name ("north pole flyer") wins over the kinds inside it
    if (raw.length >= 5) { for (var i = 0; i < R.length; i++) if (norm(R[i].ev) === raw || (raw.split(' ').length > 1 && norm(R[i].ev).indexOf(raw) > -1 && !I.kinds.length)) { tsFilters([]); pick({type: 'ride', r: R[i], label: R[i].ev}); return; } }
    tsFilters(I.kinds);
    if (I.zip) { var c = TS_Z3[I.zip.slice(0, 3)]; if (c) { input.value = v; tsAt(c[0], c[1], 'ZIP ' + I.zip); return; } }
    var q = I.q;
    if (!q) { if (I.near || I.kinds.length) { if (I.near) { tsNearMe(); return; } tsNear(function (j) { if (j) tsAt(j.lat, j.lng, j.where || 'you'); else tsAll(); }); return; } tsAll(v); return; }
    if (TS_ALIAS[q]) { var a = TS_ALIAS[q].split('|'), t0 = tsTown(norm(a[0]), a[1]); if (t0) { pick({type: 'town', t: t0, label: t0.n + ', ' + t0.st}); return; } tsPlace(norm(a[0]), a[1], function (p) { if (p) tsAt(p[2], p[3], p[0] + ', ' + p[1]); else tsAll(v); }); return; }
    if (G.a[q]) { var ga = suggestions(q).filter(function (x) { return x.type === 'town'; })[0]; if (ga) { pick(ga); return; } }
    if (TS_ST[q]) { pick({type: 'state', st: TS_ST[q], label: G.s[TS_ST[q]]}); return; }
    // exactly what was typed first: a town of that name, then the town a ride leaves from ("polar express williams")
    var te = tsTown(q, null); if (te) { pick({type: 'town', t: te, label: te.n + ', ' + te.st}); return; }
    for (var ri = 0; ri < R.length; ri++) if (norm(R[ri].town) === q) { tsAt(R[ri].lat, R[ri].lon, R[ri].town + ', ' + R[ri].st); return; }
    var list = suggestions(q).filter(function (s) { return s.type !== 'ride' || I.kinds.length === 0; });
    if (list.length) { pick(list[0]); return; }
    // "town st", "town state": the state at the end
    var w = q.split(' '), st = null, nm = q;
    for (var k = 2; k >= 1 && !st; k--) { if (w.length > k) { var tail = w.slice(-k).join(' '); if (TS_ST[tail]) { st = TS_ST[tail]; nm = w.slice(0, -k).join(' '); } } }
    var t1 = tsTown(nm, st); if (t1) { pick({type: 'town', t: t1, label: t1.n + ', ' + t1.st}); return; }
    // one typo (two in a long name), same first letter, the bigger town first
    var best = null, bd = 99, mx = nm.length >= 8 ? 2 : 1;
    for (var j = 0; j < T.length; j++) { if (st && T[j].st !== st) continue; var tn = norm(T[j].n); if (tn.charAt(0) !== nm.charAt(0)) continue; var d = tsLev(nm, tn, mx); if (d < bd) { bd = d; best = T[j]; } }
    if (best) { pick({type: 'town', t: best, label: best.n + ', ' + best.st}); return; }
    // any U.S. town, from the place list
    tsPlace(nm, st, function (p) { if (p) { input.value = v; tsAt(p[2], p[3], p[0] + ', ' + p[1]); } else tsAll(v); });
  }
`;
// Dec 12 2026 (Matt: "check this page too", after the events hub's mobile tapping fix): two things moved under a thumb on
// phones. 1. A filter chip that was turned on got its checkmark added to its width (19px wider), so every chip to its
// right slid sideways; the checkmark now sits in the chip's own padding, so a chip is the same width on and off.
// 2. The block above turns the layout grid off (display:block), which also drops Squarespace's side gutters, so cards,
// the sort box and the first chip sat on the screen edges, where an iPhone reads a tap as a back swipe; phones get a
// 12px margin each side, the same as the events hub.
export const TR_TAP_CSS = `<style id="rtt-xm-tap">.xm-chip{position:relative}.xm-chip[aria-pressed="true"]{padding-left:22px;padding-right:6px}.xm-chip[aria-pressed="true"]::before{position:absolute;left:8px;margin:0}@media (max-width:767px){#rtt-christmas-train-rides{padding-left:12px;padding-right:12px;box-sizing:border-box}}</style>`;
function trHubSearchJs(html) {
  const before = html;
  let out = html.replace("len: a[15] }", "len: a[15], pg: a[16], nx: a[17] || [], stt: a[18] || '', fr: a[19] || '', bk: a[20] || '', rid: a[21] || '' }")
    .replace("var url = '/blog/' + r.slug + '#ride-' + r.key", "var url = r.pg || ('/blog/' + r.slug + '#ride-' + r.key)")
    .replace(/<a class="xm-btn xm-btn--ghost" href="' \+ esc\(r\.tix\) \+ '"[^']*'[^;]*?\(opens in a new tab\)<\/span><\/a>/, "")
    .replace(">Dates and tips<span class=\"rtt-sr\"> for ", ">Dates, times and tickets<span class=\"rtt-sr\"> for ");
  const promo = out.replace("var promos = { book: $('xm-promo-book').innerHTML, shop: $('xm-promo-shop').innerHTML };", "var promos = {};")
    .replace(/html\.push\('<li class="xm-promo xm-promo--(?:book|shop)">' \+ promos\.(?:book|shop) \+ '<\/li>'\)/g, "0");
  if (promo !== out && !/promos\.(book|shop)/.test(promo)) out = promo.replace(/\s*<template id="xm-promo-(?:book|shop)">[\s\S]*?<\/template>/g, "");
  // the result cards: the 2026 design (status, next departures, price, one link), replacing the ticket-stub cards
  const at = out.indexOf("function card(r) {");
  if (at > 0) {
    let d = 0, end = -1;
    for (let i = out.indexOf("{", at); i < out.length; i++) { const ch = out[i]; if (ch === "{") d++; else if (ch === "}") { d--; if (!d) { end = i + 1; break; } } }
    if (end > 0 && /xm-card/.test(out.slice(at, end))) out = out.slice(0, at) + TR_CARD_FN + out.slice(end);
    out = out.replace(/grid\.querySelectorAll\('\.xm-card'\)/g, "grid.querySelectorAll('.tc')");
    if (out.includes(TR_CARD_FN)) out = out.replace("</head>", TR_CARD_CSS + "</head>");
  }
  // the search reads the query first (TR_TS_JS): kinds of ride, ZIP codes, near me, nicknames, states, typos, any U.S. town
  const sb = out.indexOf("function submit() {");
  if (sb > 0 && !out.includes("function tsIntent(")) {
    let d = 0, end = -1;
    for (let i = out.indexOf("{", sb); i < out.length; i++) { const ch = out[i]; if (ch === "{") d++; else if (ch === "}") { d--; if (!d) { end = i + 1; break; } } }
    if (end > 0 && /suggestions\(v\)/.test(out.slice(sb, end))) {
      out = out.slice(0, sb) + TR_TS_JS(XN_Z3) + out.slice(end);
      out = out.replace('placeholder="Your town, state or railroad"', 'placeholder="Town, ZIP code, state or ride"');
      out = out.replace(/var l = q \? suggestions\(q\) : \[\];\s*if \(l\.length\) pick\(l\[0\], !fromUrl\);\s*else render\(false\);/, "if (q && fromUrl) { input.value = q; submit(); } else { var l = q ? suggestions(q) : []; if (l.length) pick(l[0], true); else render(false); }");
    }
  }
  out = trHubFinderBk(out);
  return out === before ? html : out;
}
// Dec 7 2026 (Matt: "instant book a filter here, and on load with no location show instant book, so we can focus on
// selling trains paying us"): a "Book instantly" chip first among the finder's filters; with no town picked the finder
// opens on it (the first time only it was turned on for the visitor, it goes off by itself once they pick a town or state).
// Rides with the bk tag sort first in every order; by distance, only those within 150 miles go first.
function trHubFinderBk(out) {
  if (out.includes('data-f="bk"')) return out;
  const o0 = out;
  out = out.replace('<ul class="xm-filters" role="list" aria-label="Show only">', '<ul class="xm-filters" role="list" aria-label="Show only"><li><button type="button" class="xm-chip xm-chip--bk" data-f="bk" aria-pressed="false"><svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style="margin-right:5px;vertical-align:-1px"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>Book instantly</button></li>');
  out = out.replace("var f = b.getAttribute('data-f'), on = !state.filters[f];", "var f = b.getAttribute('data-f'), on = !state.filters[f]; state.bkAuto = false;");
  out = out.replace("  function render(scroll, miss) {\n    var list = R.slice();", "  function render(scroll, miss) {\n    if (state.bkAuto && (state.origin || state.stateFilter)) { state.bkAuto = false; state.filters.bk = false; [].forEach.call(root.querySelectorAll('[data-f=bk]'), function (x) { x.setAttribute('aria-pressed', 'false'); }); }\n    var list = R.slice();");
  out = out.replace("    list.sort(function (a, b) {\n      if (s === 'near') return a.d - b.d;", "    list.sort(function (a, b) {\n      var ab = a.bk && (s !== 'near' || a.d <= 150) ? 1 : 0, bb = b.bk && (s !== 'near' || b.d <= 150) ? 1 : 0; if (ab !== bb) return bb - ab;\n      if (s === 'near') return a.d - b.d;");
  out = out.replace("} else { head.textContent = active ? 'Christmas trains that match' : 'The first Christmas trains of the season'; sub.textContent = list.length + ' rides across the country, soonest first. Type your town above to sort by distance.'; }",
    "} else if (state.filters.bk && active === 1) { head.textContent = 'Book a Christmas train instantly'; sub.textContent = list.length + (list.length === 1 ? ' train' : ' trains') + ' you can book instantly through Rally Takes the Train, soonest first. Type your town above to sort by distance, or turn off Book instantly to see every ride.'; } else { head.textContent = active ? 'Christmas trains that match' : 'The first Christmas trains of the season'; sub.textContent = list.length + ' rides across the country, soonest first. Type your town above to sort by distance.'; }");
  out = out.replace("if (q && fromUrl) { input.value = q; submit(); } else { var l = q ? suggestions(q) : []; if (l.length) pick(l[0], true); else render(false); }",
    "if (q && fromUrl) { input.value = q; submit(); } else { var l = q ? suggestions(q) : []; if (l.length) pick(l[0], true); else { if (R.some(function (r) { return r.bk; })) { state.filters.bk = true; state.bkAuto = true; [].forEach.call(root.querySelectorAll('[data-f=bk]'), function (x) { x.setAttribute('aria-pressed', 'true'); }); } render(false); } }");
  if (out === o0) return o0;
  return out.replace("</head>", `<style id="rtt-xm-bk">.xm-chip.xm-chip--bk{border-color:#f2c14e!important;background:#fff8e6!important;color:#172235!important;font-weight:800!important}.xm-chip.xm-chip--bk[aria-pressed="true"]{background:#c8102e!important;border-color:#c8102e!important;color:#fff!important}</style></head>`);
}
var TR_CARD_FN = `function card(r) {
    var url = r.pg || ('/blog/' + r.slug + '#ride-' + r.key), t = r.tags, now = new Date(), td = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
    var WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], st = r.stt, lab;
    function md(s) { var p = s.split('-'); return MON[+p[1] - 1] + ' ' + (+p[2]); }
    if (st === 'today') lab = 'Running today'; else if (st === 'wk') lab = 'This weekend'; else if (st === 'sold') lab = 'Sold out'; else if (st === 'ended') lab = 'Season over';
    else if (r.start && r.start > td) { lab = 'Starts ' + md(r.start); st = 'soon'; } else if (r.start) { lab = 'In season'; st = 'on'; } else { lab = 'Dates coming'; st = 'tba'; }
    var top = '<div class="tc__top"><span class="tc__st tc__st--' + st + '">' + lab + '</span>' + (r.d != null ? '<span class="tc__mi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>' + (r.d < 1 ? 'Under 1 mi' : Math.round(r.d).toLocaleString() + ' mi') + '</span>' : '') + '</div>';
    var dates = '';
    if (r.nx && r.nx.length) { dates = '<div class="tc__dates" aria-label="Next departures">' + r.nx.slice(0, 4).map(function (s) { var p = s.split('-'), dt = new Date(+p[0], +p[1] - 1, +p[2]); return '<span class="tc__d' + (s === td ? ' tc__d--now' : '') + '"><b>' + (s === td ? 'Today' : WD[dt.getDay()]) + '</b>' + (+p[2]) + '<small>' + MON[+p[1] - 1] + '</small></span>'; }).join('') + (r.nx.length > 4 ? '<span class="tc__d tc__d--more">+ more</span>' : '') + '</div>'; }
    else dates = '<p class="tc__when"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>' + esc(r.when) + '</p>';
    var tg = '';
    if (t.indexOf('lic') > -1) tg += '<span class="tc__t tc__t--lic">Polar Express</span>';
    if (t.indexOf('santa') > -1) tg += '<span class="tc__t">Santa on board</span>';
    if (t.indexOf('steam') > -1) tg += '<span class="tc__t">Steam</span>';
    if (t.indexOf('short') > -1) tg += '<span class="tc__t">An hour or less</span>';
    if (t.indexOf('after') > -1) tg += '<span class="tc__t">After Christmas</span>';
    if (t.indexOf('sensory') > -1) tg += '<span class="tc__t">Sensory-friendly</span>';
    var price = r.fr || (r.price && r.price.length < 18 ? r.price : 'Prices on the ride page');
    var bk = r.bk && st !== 'sold' && st !== 'ended';
    return '<li class="tc tc--' + st + (t.indexOf('lic') > -1 ? ' tc--lic' : '') + (bk ? ' tc--bk' : '') + ' is-new">' + (bk ? '<p class="tc__bk">Book instantly on Rally Takes the Train</p>' : '') + top +
      '<h3 class="tc__h"><a href="' + url + '">' + esc(r.ev) + '</a></h3><p class="tc__where">' + esc(r.town) + ', ' + esc(r.st) + (r.op ? '<span aria-hidden="true"> &middot; </span>' + esc(r.op) : '') + '</p>' +
      dates + (tg ? '<div class="tc__tags">' + tg + '</div>' : '') +
      '<div class="tc__foot"><span class="tc__price"><small>Tickets</small>' + esc(price) + '</span>' + (bk ? '<a class="tc__bi rtt-fhlf" href="' + esc(r.bk) + '" target="_blank" rel="sponsored noopener" data-tr-book data-ke-skip data-no-rbo data-buy-go="hub_finder" data-ride="' + esc(r.rid || '') + '" data-name="' + esc(r.ev + ' (' + r.town + ')') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>Book instantly<span class="tc__sr"> for ' + esc(r.ev) + ' in ' + esc(r.town) + '</span></a>' : '<span class="tc__go" aria-hidden="true">Times and tickets<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>') + '</div></li>';
  }`;
var TR_CARD_CSS = `<style id="rtt-tr-cards-css">
.rtt-xm .xm-grid{gap:18px!important}
.rtt-xm .tc{position:relative;display:flex;flex-direction:column;gap:10px;min-width:0;margin:0;padding:18px 18px 16px;border-radius:22px;background:#fff;border:1px solid rgba(43,38,34,.09);box-shadow:0 1px 2px rgba(43,38,34,.05),0 14px 30px -24px rgba(43,38,34,.55);transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease;list-style:none}
.rtt-xm .tc::marker{content:none}
.rtt-xm .tc:hover{transform:translateY(-3px);border-color:rgba(224,102,91,.45);box-shadow:0 2px 4px rgba(43,38,34,.05),0 22px 40px -24px rgba(43,38,34,.6)}
.rtt-xm .tc--lic{background:linear-gradient(180deg,#fffaf0 0,#fff 90px)}
.rtt-xm .tc--lic::before{content:"";position:absolute;left:18px;right:18px;top:0;height:3px;border-radius:0 0 4px 4px;background:linear-gradient(90deg,#d99a2b,#f2c14e)}
.rtt-xm .tc--ended,.rtt-xm .tc--sold{opacity:.72}
.rtt-xm .tc__top{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:26px}
.rtt-xm .tc__st{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:#f3eee6;color:#5f5650;font:800 12px/1.2 "Nunito",sans-serif;letter-spacing:.02em}
.rtt-xm .tc__st--today{background:#e2f3e8;color:#1d6a41}
.rtt-xm .tc__st--today::before{content:"";width:7px;height:7px;border-radius:50%;background:#26a35a;box-shadow:0 0 0 0 rgba(38,163,90,.5);animation:tc-pulse 1.8s infinite}
.rtt-xm .tc__st--wk{background:#fde7e2;color:#a83d33}
.rtt-xm .tc__st--soon{background:#eef3fb;color:#2d4f86}
.rtt-xm .tc__st--sold,.rtt-xm .tc__st--ended{background:#eceae7;color:#6b625b}
@keyframes tc-pulse{70%{box-shadow:0 0 0 7px rgba(38,163,90,0)}100%{box-shadow:0 0 0 0 rgba(38,163,90,0)}}
.rtt-xm .tc__mi{display:inline-flex;align-items:center;gap:4px;font:800 13px/1 "Nunito",sans-serif;color:#2b2622;white-space:nowrap}
.rtt-xm .tc__mi svg,.rtt-xm .tc__when svg{width:15px;height:15px;fill:none;stroke:#e0665b;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;flex:none}
.rtt-xm .tc__h{margin:2px 0 0!important;font:600 21px/1.2 "Fraunces",Georgia,serif!important;letter-spacing:-.01em;color:#2b2622!important}
.rtt-xm .tc__h a{color:inherit!important;text-decoration:none!important;background:none!important}
.rtt-xm .tc__h a::after{content:"";position:absolute;inset:0;border-radius:22px;z-index:1}
.rtt-xm .tc.tc--bk{border:2px solid #f2c14e;background:#fffcf3}
.rtt-xm .tc__bk{align-self:flex-start;margin:-4px 0 0!important;padding:3px 10px;border-radius:999px;background:#f2c14e;color:#172235!important;font:800 11px/1.3 "Nunito",sans-serif!important;letter-spacing:.04em;text-transform:uppercase}
.rtt-xm a.tc__bi.tc__bi{position:relative;z-index:2;display:inline-flex;align-items:center;gap:6px;min-height:46px;padding:0 18px;border-radius:999px;background:#c8102e!important;color:#fff!important;border:0!important;text-decoration:none!important;font:800 15px/1.2 "Nunito",sans-serif;white-space:nowrap;box-shadow:0 3px 10px rgba(200,16,46,.22)}
.rtt-xm a.tc__bi.tc__bi:hover{background:#a50d26!important}.rtt-xm a.tc__bi.tc__bi:focus-visible{outline:3px solid #172235;outline-offset:3px;box-shadow:0 0 0 6px #fff}.rtt-xm a.tc__bi.tc__bi *{color:inherit!important}@media (max-width:520px){.rtt-xm .tc__foot{flex-wrap:wrap;gap:10px}.rtt-xm a.tc__bi.tc__bi{flex:1 1 100%;justify-content:center;min-height:48px}}
.rtt-xm a.tc__bi svg{width:14px;height:14px;fill:currentColor}
.rtt-xm .tc__sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}
.rtt-xm .tc__h a:focus-visible{outline:none}.rtt-xm .tc__h a:focus-visible::after{outline:3px solid #ee7b6c;outline-offset:2px}
.rtt-xm .tc__where{margin:-4px 0 0!important;font:600 14px/1.4 "Nunito",sans-serif!important;color:#6b625b!important;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.rtt-xm .tc__dates{display:flex;gap:6px;flex-wrap:wrap}
.rtt-xm .tc__d{display:flex;flex-direction:column;align-items:center;min-width:48px;padding:6px 6px 5px;border-radius:12px;background:#fbf5ea;border:1px solid rgba(43,38,34,.07);font:600 18px/1 "Fraunces",Georgia,serif;color:#2b2622}
.rtt-xm .tc__d b{margin-bottom:3px;font:800 10px/1 "Nunito",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#a83d33}
.rtt-xm .tc__d small{margin-top:3px;font:700 10px/1 "Nunito",sans-serif;color:#6b625b;text-transform:uppercase;letter-spacing:.06em}
.rtt-xm .tc__d--now{background:#2b2622;color:#fff;border-color:#2b2622}.rtt-xm .tc__d--now b{color:#f2c14e}.rtt-xm .tc__d--now small{color:rgba(255,255,255,.7)}
.rtt-xm .tc__d--more{justify-content:center;font:800 12px/1.2 "Nunito",sans-serif;color:#6b625b;background:transparent;border-style:dashed}
.rtt-xm .tc__when{display:flex;align-items:center;gap:7px;margin:0!important;font:700 14.5px/1.4 "Nunito",sans-serif!important;color:#2b2622!important}
.rtt-xm .tc__tags{display:flex;flex-wrap:wrap;gap:6px}
.rtt-xm .tc__t{padding:3px 9px;border-radius:999px;background:#f6f1ea;color:#5f5650;font:700 12px/1.4 "Nunito",sans-serif}
.rtt-xm .tc__t--lic{background:#fff1cf;color:#7a5200}
.rtt-xm .tc__foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;padding-top:12px;border-top:1px solid rgba(43,38,34,.08)}
.rtt-xm .tc__price{font:800 16px/1.2 "Nunito",sans-serif;color:#2b2622}
.rtt-xm .tc__price small{display:block;margin-bottom:2px;font:800 10.5px/1 "Nunito",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#8a7f76}
.rtt-xm .tc__go{display:inline-flex;align-items:center;gap:6px;padding:10px 14px;border-radius:999px;background:#2b2622;color:#fff;font:800 13.5px/1 "Nunito",sans-serif;white-space:nowrap;transition:background .18s}
.rtt-xm .tc__go svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;transition:transform .18s}
.rtt-xm .tc:hover .tc__go{background:#e0665b}.rtt-xm .tc:hover .tc__go svg{transform:translateX(3px)}
@media (prefers-reduced-motion:reduce){.rtt-xm .tc,.rtt-xm .tc__go svg{transition:none}.rtt-xm .tc__st--today::before{animation:none}}
</style>`;
// the hero and the how-it-works steps: the audience, live numbers, and where tickets come from now
function trHubCopy(html, T, c, nS) {
  return html
    .replace(/(<p class="rtt-lp__eyebrow">)Holiday train rides (\d{4}) &middot; all 50 states(<\/p>)/, `$1Christmas train rides ${TR_YEAR} &middot; kids, families and couples$3`)
    .replace(/(<p class="rtt-lp__lede">)Type your town and see every Christmas train near you, closest first:[^<]*(<\/p>)/, `$1Type your town and see every Christmas train near you, closest first: ${c.trains} rides in ${nS} states${c.departures ? ` and ${c.departures.toLocaleString("en-US")} departures` : ""} for kids, families and couples, each with its own page of dates, times, prices and tickets.$2`)
    .replace(/<li><b>Find your train<\/b>[\s\S]*?<\/li>/, `<li><b>Find your train</b>Search your town and pick a ride by distance, date or price. Every ride has its own page with every date and time.</li>`)
    .replace(/<li><b>Book with the railroad<\/b>[\s\S]*?<\/li>/, `<li><b>Book with the railroad</b>The ride's page links to the railroad's own ticket site and says what's sold out. The best dates go first, so book early.</li>`)
    .replace(/<li><b>Read Rally on the way<\/b>[\s\S]*?<\/li>/, `<li><b>Make a day of it</b>Most train towns have a tree lighting, Santa or a market the same weekend: see <a href="/christmas-events-for-kids">Christmas events near you</a>.</li>`);
}
// state cards by region, and the town-by-town list by region: each region a collapsible group
function trHubRegions(sec, openFirst) {
  let i = 0;
  return sec.replace(/(<section class="rtt-hf__rg"[^>]*>)\s*(<h3 class="rtt-cx__rg"[^>]*>[\s\S]*?<\/h3>)([\s\S]*?)(<\/section>)/g, (m, a, h3, body, z) => {
    const states = (body.match(/<li class="rtt-rc"/g) || []).length, rides = [...body.matchAll(/See all (\d+) rides?/g)].reduce((s, x) => s + +x[1], 0);
    return `${a}<details class="rtt-hx__grp"${openFirst && !i++ ? " open" : ""}><summary>${h3}<small>${trPlural(states, "state")}${rides ? ` &middot; ${trPlural(rides, "ride")}` : ""}</small></summary><div class="rtt-hx__in">${body}</div></details>${z}`;
  });
}
function trHubTowns(sec, T) {
  const byKey = new Map(T.list.map((t) => [`${t.guide}#${t.anchor}`, t]));
  sec = sec.replace(/href="(\/blog\/christmas-train-ride-[a-z-]+#ride-[a-z0-9-]+)"/g, (m, u) => { const t = byKey.get(u); return t ? `href="${trEsc(t.page)}"` : m; })
    .replace(/Open a state to see its towns, then jump straight to that ride\./, "Open a region, then a state, to see its towns and go straight to each ride's page.")
    .replace(/(<li><b>[^<]*<\/b>: <a href="([^"]+)">[\s\S]*?<\/a>(?: <span>[^<]*<\/span>)?)(<\/li>)/g, (m, a, href, z) => { const t = T.byPage.get(href); const bi = t ? trBookOrAlert(t, null, "hub_state_list") : ""; return bi ? a + bi + z : m; })
    .replace(/(<details class="rtt-cx__st"><summary>[\s\S]*?<\/summary><ul role="list">)([\s\S]*?)(<\/ul>)/g, (m, a, lis, z) => { const li = lis.match(/<li>[\s\S]*?<\/li>/g) || []; if (!li.length || li.join("") !== lis) return m; return a + li.map((x, i) => [x, i, x.includes('class="rtt-bi') ? 0 : 1]).sort((p, q) => p[2] - q[2] || p[1] - q[1]).map((x) => x[0]).join("") + z; });
  return sec.replace(/(<h3 class="rtt-cx__rg">[\s\S]*?<\/h3>)((?:\s*<details class="rtt-cx__st">[\s\S]*?<\/details>)+)/g, (m, h3, block) => {
    const st = (block.match(/<details class="rtt-cx__st">/g) || []).length, n = (block.match(/<li>/g) || []).length;
    return `<details class="rtt-hx__grp"><summary>${h3}<small>${trPlural(st, "state")} &middot; ${trPlural(n, "ride")}</small></summary><div class="rtt-hx__in">${block}</div></details>`;
  });
}
var TR_HUB_CSS = `<style id="rtt-hub-css">
.rtt-hx .rtt-hf,.rtt-hx .rtt-cx{margin:0 0 22px!important;padding:26px 22px 20px!important;border-radius:22px!important;background:#fbf8f2!important;border:1px solid rgba(43,38,34,.08)!important;scroll-margin-top:calc(var(--header-height,72px) + 72px)}
.rtt-hx .xm-sec-h{margin:0 0 6px!important;font:600 clamp(24px,4vw,34px)/1.15 "Fraunces",Georgia,serif!important;color:#2b2622!important}
.rtt-hx .xm-sec-p{margin:0 0 16px!important;max-width:720px;font:400 16px/1.55 "Nunito",sans-serif!important;color:#4a423c!important}
.rtt-hx .rtt-hf__rg{margin:0!important;padding:0!important;border:0!important;background:none!important}
.rtt-hx__grp>summary .rtt-cx__rg{margin:0!important;padding:0!important;border:0!important;font:800 16px/1.3 "Nunito",sans-serif!important;color:inherit!important;text-transform:none!important;letter-spacing:0!important}
.rtt-hx__kinds>li.rtt-hx__tk{display:flex;flex-direction:column;gap:6px;padding:18px 18px 12px!important;border-radius:18px;background:#fff;border:1px solid rgba(43,38,34,.1)}
.rtt-hx__rides{list-style:none!important;margin:4px 0 0!important;padding:0!important}
.rtt-hx__rides li{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 6px;margin:0!important;padding:5px 0!important;border-top:1px solid rgba(43,38,34,.07)}
.rtt-hx__rides li::before{display:none!important;content:none!important}
.rtt-hx__rides a{font:800 14.5px/1.35 "Nunito",sans-serif;color:#b8443a!important;text-decoration:none!important}.rtt-hx__rides a:hover{text-decoration:underline!important}
.rtt-hx__rides span{font:400 13px/1.35 "Nunito",sans-serif;color:#6b625b}
.rtt-hx__all{margin-top:auto}.rtt-hx__all>summary{display:flex;align-items:center;min-height:40px;cursor:pointer;font:800 14px/1.2 "Nunito",sans-serif;color:#b8443a;list-style:none}
.rtt-hx__all>summary::-webkit-details-marker{display:none}.rtt-hx__all>summary::after{content:" \\2193";margin-left:4px}.rtt-hx__all[open]>summary::after{content:" \\2191"}
.rtt-hx__faq details{border-radius:14px}
.rtt-hx__more p{max-width:760px}.rtt-hx__more .rtt-hx__links{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 14px!important;padding:0!important;list-style:none!important}
.rtt-hx__links li{margin:0!important;padding:0!important}.rtt-hx__links li::before{display:none!important;content:none!important}
.rtt-hx__links a{display:inline-flex;align-items:center;min-height:40px;padding:8px 14px;border-radius:999px;background:#fff;border:1px solid rgba(43,38,34,.12);font:800 14px/1.2 "Nunito",sans-serif;color:#2b2622!important;text-decoration:none!important}
.rtt-hx__links a:hover{border-color:#b8443a;color:#b8443a!important}
.rtt-tr__n{display:inline-block;margin-left:6px;padding:2px 10px;border-radius:999px;background:#fde8d4;color:#8a3b12;font:800 14px/1.4 "Nunito",sans-serif;vertical-align:middle}
.rtt-tr__chips{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 6px}
@media (max-width:560px){.rtt-hx .rtt-hf,.rtt-hx .rtt-cx{padding:20px 14px 14px!important;border-radius:18px!important}.rtt-hx__tk{scroll-snap-align:start}}
</style>`;
// "How to book a Christmas train" (Dec 4 2026: Search Console shows AI-style searches such as "suggest top holiday train
// rides, routes, and ticket booking tips" reaching the hub). A numbered list an answer engine can quote, with this
// season's numbers from Rally's own checks rather than general advice
function trHubBookHtml(T, day) {
  const live = T.uniq.filter((t) => !t.dup_of && trDayState(t, day) !== "ended" && t.status !== "cancelled" && t.status !== "postponed");
  if (live.length < 20) return "";
  const cs = live.map((t) => trCmpState(t, day)[2]), sold = cs.filter((x) => x === "sold").length, few = cs.filter((x) => x === "few").length;
  const lic = live.filter((t) => t.licensed), tierd = live.filter((t) => (t.tiers || []).some((x) => /value|off-?peak|matinee|weekday|downtime/i.test(x[0])) || /value|off-?peak|matinee|weekday/i.test(t.price || ""));
  const firstC = live.filter((t) => (t.tiers || []).some((x) => /first class|deluxe|dome|premium|parlor|vip|lounge/i.test(x[0])) || /first class|deluxe|dome|premium|parlor|vip|lounge/i.test(t.price || ""));
  // how much more often weekend dates sell out than weekday ones, from the sold-out dates Rally recorded
  const wkd = (d) => [0, 5, 6].includes(trWd(d)); let sw = 0, aw = 0, sd = 0, ad = 0;
  for (const t of T.uniq) { if (t.dup_of) continue; for (const d of t.dates || []) wkd(d) ? aw++ : ad++; for (const d of t.sold_dates || []) wkd(d) ? sw++ : sd++; }
  const ratio = aw && ad && sd ? (sw / aw) / (sd / ad) : 0;
  const lap = live.filter((t) => /lap/i.test(t.price || "") || /lap/i.test(t.best_ages || "") || (t.tiers || []).some((x) => /lap/i.test(x[0])));
  const sens = live.filter((t) => t.sensory), checked = (trState.data && trState.data.generated || "").slice(0, 10);
  const li = [
    ["Book as early as you can.", `Of the ${live.length} Christmas trains still running this season, ${sold ? `${trPlural(sold, "shows", "show")} sold out on every date` : "none is fully sold out yet"}${few ? ` and ${few} ${few === 1 ? "has" : "have"} only a few seats left on some dates` : ""}${checked ? ` in Rally's latest checks` : ""}.${ratio >= 1.5 ? ` Friday, Saturday and Sunday dates sell out about ${Math.round(ratio)} times as often as weekdays.` : ""}`],
    ["Pick a weekday or an early train to pay less.", `${trPlural(tierd.length, "ride")} on this page ${tierd.length === 1 ? "charges" : "charge"} less on value, off-peak, weekday or matinee departures than on their busiest dates.`],
    ["Coach is enough for most families.", `${trPlural(firstC.length, "ride")} ${firstC.length === 1 ? "sells" : "sell"} first class, dome, premium or VIP seats as well as coach. The ticket pages describe what the upgrade adds, often a table, snacks or a better view, so check whether it's worth it for your family.`],
    ["Check the rule for babies and toddlers.", `${trPlural(lap.length, "ride")} ${lap.length === 1 ? "lets" : "let"} the youngest ride on a lap, often free, but some count every rider, lap babies included, so read the ticket page before you pay.`],
    ["Buy only from the railroad.", `Each ride's page on Rally links to the railroad or museum that runs it. Resale sites can charge more, and date changes and returned seats go through the railroad. Rally never sells tickets.`],
    ...(lic.length ? [["Know which Polar Express is the real one.", `${trPlural(lic.length, "station")} ${lic.length === 1 ? "runs" : "run"} the licensed Polar Express this season. Rides called North Pole Express or Santa Express are a different show.`]] : []),
    ["Arrive early and dress for the platform.", "Railroads ask families to arrive 15 to 45 minutes before departure, most often 30, and some won't board latecomers. Many platforms are outdoors, so bring coats over the pajamas."],
    ...(sens.length ? [["Ask about a quieter train.", `${trPlural(sens.length, "ride")} ${sens.length === 1 ? "runs" : "run"} a sensory-friendly departure with softer sound and lights, for kids who need a calmer ride.`]] : [])];
  return `<section class="rtt-hx__sec" id="how-to-book" aria-labelledby="book-h"><p class="rtt-hx__eb">Before you buy</p><h2 class="rtt-hx__h" id="book-h">How to book a Christmas train ride: ${li.length} tips</h2>
<ol class="rtt-hx__book" style="margin:10px 0 0!important;padding-left:1.3em!important;font:500 16px/1.6 'Nunito',sans-serif;color:#2b2622">${li.map(([b, x]) => `<li style="margin:0 0 10px!important"><b>${trEsc(b)}</b> ${trEsc(x)}</li>`).join("")}</ol></section>`;
}
// Dec 7 2026 (Matt: book instantly from the hub): every ride Rally earns on that still has seats, in one place near the
// top of the hub. The next eight to run show as cards; the rest sit in a drop-down by state. Each button opens the
// FareHarbor booking overlay in place (TR_LF) with the referral tags
function trHubBookNow(T, day0) {
  const rides = T.uniq.filter((t) => !t.dup_of && trBookBtn(t, null, "x")).map((t) => [t, trNextRun(t, trLocal(t.tz).day) || t.start || "9999"])
    .sort((a, b) => String(a[1]).localeCompare(String(b[1])) || a[0].name.localeCompare(b[0].name)).map((x) => x[0]);
  if (rides.length < 3) return "";
  const where = (t) => `${t.town ? `${String(t.town).split(" to ")[0]}, ` : ""}${t.st}`;
  const line = (t) => { const d = trLocal(t.tz).day, n = trNextRun(t, d), fp = trFromPrice(t), s = trCmpState(t, d);
    return [n && t.exact ? `Next: ${n === d ? "today" : trDateShort(n)}` : trSpan(t), t.free ? "Free" : fp ? `from ${trMoney(fp)}` : "", t.few_left && !t.was_sold_out ? `<b class="is-few">Few seats left</b>` : ""].filter(Boolean).join(" · "); };
  const card = (t) => `<li class="rtt-bn__c"><h3 class="rtt-bn__n"><a href="${trEsc(t.page)}">${trEsc(trShortName(t))}</a></h3><p class="rtt-bn__w">${trEsc(where(t))}${t.licensed ? " · Licensed Polar Express" : ""}</p><p class="rtt-bn__l">${line(t)}</p>${trBookBtn(t, null, "hub_book_now", "rtt-bi--lg")}</li>`;
  const top = rides.slice(0, 8), rest = rides.slice(8), bySt = new Map();
  for (const t of rest) { const k = trStateName(t); if (!bySt.has(k)) bySt.set(k, []); bySt.get(k).push(t); }
  const all = rest.length ? `<details class="rtt-bn__all"><summary>All ${rides.length} trains you can book here, by state</summary>${[...bySt.keys()].sort().map((k) => `<h3 class="rtt-bn__st">${trEsc(k)}</h3><ul class="rtt-hx__rides" role="list">${bySt.get(k).map((t) => `<li><a href="${trEsc(t.page)}">${trEsc(trShortName(t))}</a><span>${trEsc(where(t))} · ${line(t)}</span>${trBookBtn(t, null, "hub_book_now_list")}</li>`).join("")}</ul>`).join("")}</details>` : "";
  return `<style id="rtt-bn-css">.rtt-bn{margin:0 0 22px!important;padding:24px 20px 16px!important;border-radius:22px;background:#fbf3e6;border:2px solid #f0dcc2;scroll-margin-top:calc(var(--header-height,72px) + 72px)}
.rtt-bn__list{list-style:none!important;margin:12px 0 0!important;padding:0!important;display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}
.rtt-bn__c{display:flex;flex-direction:column;gap:4px;margin:0!important;padding:16px 16px 14px!important;border-radius:16px;background:#fff;border:1px solid #eadfcf}.rtt-bn__c::before{content:none!important}
.rtt-bn h3.rtt-bn__n{margin:0!important;font:800 17px/1.3 "Nunito",sans-serif!important}.rtt-bn h3.rtt-bn__n a{color:#2b2622!important;text-decoration:none!important}
.rtt-bn .rtt-bn__w{margin:0!important;font:600 13px/1.4 "Nunito",sans-serif!important;color:#6b5d52!important}
.rtt-bn .rtt-bn__l{margin:0 0 8px!important;font:700 14px/1.45 "Nunito",sans-serif!important;color:#4a423c!important}.rtt-bn__l b.is-few,.rtt-bn__all b.is-few{color:#a3171f}
.rtt-bn__c a.rtt-bi{margin-top:auto;width:100%}
.rtt-bn__all{margin:14px 0 0}.rtt-bn__all>summary{display:flex;align-items:center;min-height:44px;cursor:pointer;font:800 15px/1.2 "Nunito",sans-serif;color:#b8443a}
.rtt-bn h3.rtt-bn__st{margin:14px 0 2px!important;font:800 15px/1.3 "Nunito",sans-serif!important;color:#2b2622!important}
.rtt-bn .rtt-bn__aff{margin:12px 0 0!important;font:500 12px/1.4 "Nunito",sans-serif!important;color:#6b625b!important}</style>
<section class="rtt-hx__sec rtt-bn" id="book-now" aria-labelledby="bn-h"><p class="rtt-hx__eb">Tickets in a tap</p><h2 class="rtt-hx__h" id="bn-h">Book a Christmas train instantly</h2><p class="rtt-hx__p" style="margin:0!important;max-width:720px;font:400 16px/1.55 'Nunito',sans-serif;color:#4a423c">${rides.length} Christmas trains you can book right here, without leaving Rally. The next ones to run come first.</p>
<ul class="rtt-bn__list" role="list">${top.map(card).join("")}</ul>${all}<p class="rtt-bn__aff">Tickets are sold by each railroad through FareHarbor. Rally may earn a commission, at no cost to you.</p></section>`;
}
function trHubMore() {
  return `<section class="rtt-hx__sec rtt-hx__more" id="more-train-trips" aria-labelledby="more-h"><p class="rtt-hx__eb">Keep going</p><h2 class="rtt-hx__h" id="more-h">More train trips for kids, families and couples</h2>
<p class="rtt-hx__p">For the difference between licensed Polar Express rides and Santa trains, what tickets cost and how to book without the stress, read the <a href="/blog/christmas-train-rides-by-state">Christmas train guide by state</a>. If the holiday ride is a hit, the <a href="/amtrak-routes-with-kids">Amtrak routes with kids directory</a> covers every line in the country, stop by stop, and the <a href="/train-museums">railway museum directory</a> has a train ride for every month of the year.</p>
<ul class="rtt-hx__links" role="list"><li><a href="/christmas-events-for-kids">Christmas events near you</a></li><li><a href="/christmas-live-around-the-world">Watch Christmas live</a></li><li><a href="/christmas-trains-europe">Christmas trains in Europe</a></li><li><a href="/christmas-eve-services-near-me">Christmas Eve services</a></li><li><a href="/train-museums">Train museums</a></li></ul>
<p class="rtt-pe-fine" style="font-size:14px;line-height:1.6;color:#6b625b">THE POLAR EXPRESS is a trademark of Warner Bros. Entertainment. Licensed rides are hosted by the railroads and museums named on each ride's page. Rally Takes the Train is a family picture book and is not affiliated with, sponsored by or endorsed by Warner Bros., Rail Events or any railroad listed here. Book only through each operator&rsquo;s own site, linked from the ride's page.</p></section>`;
}
// cut a block that starts at `start` by matching its tag depth; returns [start, end] or null
function trBlock(html, start, tag) {
  if (start < 0) return null;
  let d = 0; const re = new RegExp(`<${tag}\\b|<\\/${tag}>`, "g"); re.lastIndex = start;
  for (let m; (m = re.exec(html));) { d += m[0][1] === "/" ? -1 : 1; if (!d) return [start, m.index + m[0].length]; }
  return null;
}
function trHubLayer(html, T) {
  if (html.includes('id="rtt-hx"') || html.includes('id="xn-night"')) return html;
  const day = trLocal("-05:00").day, c = trCounts(T.uniq, day), nS = new Set(T.uniq.map((t) => t.st)).size;
  let out = html;
  // stale totals in the Squarespace copy follow the data
  out = out.replace(/\b(\d{2,4})( (?:Christmas trains|holiday trains|Christmas train rides|lights) in )(\d{1,2})( states)/g, (m, n, mid, s, tail) => `${c.trains}${mid}${nS}${nS === 1 ? " state" : tail}`)
    .replace(/(Every light is a Christmas train[^<]{0,40}<\/h2>[\s\S]{0,400}?)(\d{2,4})( lights)/, (m, a, n, b) => a + c.trains + b)
    .replace(/(map of )(\d{2,4})( lights)/g, (m, a, n, b) => a + c.trains + b)
    .replace(/(<h2 class="xm-map__h"[^>]*>)\d{2,4}( holiday trains)/, `$1${c.trains}$2`);
  const title = [`Christmas Train Rides Near Me ${TR_YEAR}: Polar Express & Santa Trains`, `Christmas Train Rides Near Me ${TR_YEAR}: ${c.trains} in ${nS} States`, `Christmas Train Rides Near Me ${TR_YEAR}: Every State`].find((x) => x.length <= 65);
  const desc = `${c.trains} Christmas train rides near you for ${TR_YEAR}: Polar Express, Santa and dinner trains in ${nS} states, with every schedule, price and ticket link.`;
  out = trSetMeta(out, { title, desc: desc.length <= 160 ? desc : trClip(desc, 158) });
  T = { ...T, deps: c.departures ? { total: c.departures, left: c.departuresLeft } : null };
  out = trHubCopy(out, T, c, nS);
  out = trHubSearchData(out, T);
  out = trHubSearchJs(out);
  out = trHubNight(out, T, c, nS, day);
  out = trSheet(out);   // Dec 9 2026: the header search's design, quick pickers, partner rides first (trainsheet.js)
  out = trStateCards(out, T, day, { toGuide: true });
  // near you, running today, this weekend, watch live: before the map (where the kids' page has them)
  const wk = trWeekend(day), wkL = T.uniq.filter((t) => trRunsOn(t, wk).length && !t.sold_out).sort((a, b) => (b.licensed - a.licensed) || (b.santa - a.santa) || a.name.localeCompare(b.name));
  const today = T.uniq.filter((t) => trDayState(t, trLocal(t.tz).day) === "runs" && !t.sold_out).sort((a, b) => (b.licensed - a.licensed) || a.name.localeCompare(b.name));
  const wkSt = [...T.uniq.filter((t) => trRunsOn(t, wk).length).reduce((m, t) => m.set(t.state, (m.get(t.state) || 0) + 1), new Map()).entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  // Dec 4 2026 (Matt: "make sure everything is next level"): the search above already lists the rides near the visitor,
  // closest first, so the second "near you" list (located separately, so it could name another city) and the "running
  // today" list go; the "$1" house card and the how-it-works steps go too. This weekend by state, the city pages and
  // Christmas Live stay.
  const block = `${TR_CSS}${TR_TAP_CSS}<style>.fluid-engine:has(#rtt-christmas-train-rides){display:block!important;height:auto!important}.fluid-engine:has(#rtt-christmas-train-rides)>.fe-block{height:auto!important}.rtt-house-ad,.rtt-ad.rtt-ha-in{display:none!important}.rtt-hx details.rtt-gd__more{margin:0!important;padding:0!important;border:0!important;background:none!important}.rtt-hx details.rtt-gd__more>summary{display:flex;justify-content:center;align-items:center;min-height:46px;margin:14px 0 0;padding:11px 16px;border-radius:14px;background:#152033;color:#fff;font:800 14.5px/1.25 "Nunito",sans-serif;cursor:pointer;list-style:none}.rtt-hx details.rtt-gd__more>summary::-webkit-details-marker{display:none}.rtt-hx details.rtt-gd__more>summary::after{display:none!important}.rtt-hx details.rtt-gd__more[open]>summary{display:none}</style><section class="rtt-tr" id="rtt-tr-hub" aria-labelledby="tr-wk" data-tr-near>
<h2 class="rtt-tr__h2" id="tr-wk">Christmas trains this weekend</h2>
<p class="rtt-tr__lede">${c.weekend ? `${trPlural(c.weekend, "train")} run this weekend in ${trPlural(wkSt.length, "state")}. Each state's weekend page has the times and what's sold out.` : "Each state's weekend page has the times and what's sold out."}</p>
<div class="rtt-tr__chips">${(wkSt.length ? wkSt : [...T.byState.keys()].map((s) => [s, 0])).slice(0, 18).map(([st, n]) => `<a class="rtt-tr__chip" href="${trWkUrl(st)}">${trEsc(TR_STATE_NAMES[(T.byState.get(st) || [{}])[0].st] || st)}${n ? ` <b>${n}</b>` : ""}</a>`).join("")}</div>
${trMetroChips(T) ? `<h2 class="rtt-tr__h2" id="tr-cities">Christmas trains near your city</h2>
<p class="rtt-tr__lede">Every ride within about 2.5 hours of the city, nearest first, with drive times, this weekend's departures and the closest Polar Express.</p>
${trMetroChips(T)}` : ""}
<div data-tr-live-wrap><h2 class="rtt-tr__h2" id="tr-live">Watch Christmas trains live</h2>
<p class="rtt-tr__lede">Christmas trains and the towns they leave from, filmed this week by the railroads and families who were there. Tap one to see that ride's dates.</p>
<div class="rtt-tr__live" data-tr-live="${TR_HUB}/live.json"></div>
<a class="rtt-tr__all rtt-tr__all--ghost" href="/christmas-live-around-the-world"><span>Watch Christmas live around the world</span><span aria-hidden="true">→</span></a></div>
</section>`;
  const old = trBlock(out, out.indexOf('<section class="rtt-tr" id="rtt-tr-hub"'), "section");
  if (old) out = out.slice(0, old[0]) + out.slice(old[1]);
  const at = out.search(/<section class="xm-map"/);
  if (at < 0) return null;
  out = out.slice(0, at) + block + out.slice(at);
  // the book: "Look inside" and the book and shop panels go (the kids' page doesn't have them either)
  out = trKidsNoBook(out);
  const art2 = out.search(/<article class="rtt-lp rtt-xm">/), a2 = trBlock(out, art2, "article");
  if (a2 && /id="faq"/.test(out.slice(a2[0], a2[1]))) out = out.slice(0, a2[0]) + out.slice(a2[1]);
  // everything below the map, organized like the kids' page
  let hubQa = null;
  const hf = out.indexOf('<section class="rtt-hf"'), cxs = out.indexOf('<section class="rtt-cx"');
  const hfB = trBlock(out, hf, "section"), cxB = trBlock(out, cxs, "section");
  if (hfB && cxB && cxB[0] > hfB[1]) {
    const mapB = trBlock(out, out.indexOf('<section class="xm-map"'), "section");
    const from = mapB ? mapB[1] : hfB[0];
    const between = out.slice(mapB ? mapB[1] : hfB[0], hfB[0]).replace(/<ol class="xm-steps"[\s\S]*?<\/ol>/, ""); // the how-it-works steps go; the promo templates went already
    const hfH = trHubRegions(out.slice(hfB[0], hfB[1]), true), cxH = trHubTowns(out.slice(cxB[0], cxB[1]), T);
    const bookH = trHubBookHtml(T, day);
    const nav = `<nav class="rtt-hx__nav" aria-label="On this page"><a href="#by-kind">Kinds of trains</a><a href="#states">By state</a><a href="#by-town">Town by town</a>${bookH ? `<a href="#how-to-book">How to book</a>` : ""}<a href="#faq">Questions</a><a href="#more-train-trips">More train trips</a></nav>`;
    const qa = trHubFaq(T, day);
    out = out.slice(0, from) + between + `${TR_HX_CSS}${TR_HUB_CSS}<div class="rtt-hx" id="rtt-hx">${nav}${trHubBookNow(T, day)}${trTrainKinds(T, day)}${hfH}${cxH}${bookH}${trHubFaqHtml(qa)}${trHubMore()}</div>` + out.slice(cxB[1]);
    hubQa = qa;
    out = out.replace(/<script type="application\/ld\+json">(?:(?!<\/script>)[\s\S])*?christmas-train-rides#page[\s\S]*?<\/script>/, "");
  }
  out = out.replace(/<script type="application\/ld\+json" id="rtt-tr-ld">[\s\S]*?<\/script>/, "");
  // Dec 9 2026 (Matt: "too much padding on christmas trains page between header"): Squarespace pads the top of the
  // section by 6.6% of the window's width (85px on a laptop) before the hero. The events hub's own page code sets 10px
  // there; the trains hub now matches it. In <head>, so the hero never moves while the page is on screen.
  out = out.replace("</head>", `<style id="rtt-tr-top">.page-section:has(#rtt-christmas-train-rides)>.content-wrapper{padding-top:10px!important}</style><script type="application/ld+json" id="rtt-tr-ld">${trJson(trHubLd(T, day, title, desc, wkL, hubQa))}</script></head>`);
  out = trNoOutbound(out, T.list);
  const b = out.lastIndexOf("</body>"); if (b > 0) out = out.slice(0, b) + TR_NEAR_JS + TR_HX_JS + TR_TRAIN_LIVE_JS + out.slice(b);
  return out;
}
function trHubLd(T, day, title, desc, wkL, qa) {
  const U = TR_SITE + TR_HUB;
  const rides = [...T.uniq].sort((a, b) => a.st.localeCompare(b.st) || (a.town || "").localeCompare(b.town || "") || a.name.localeCompare(b.name));
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": U + "#page", url: U, name: title, description: desc, inLanguage: "en-US", isPartOf: { "@id": TR_SITE + "/#website" }, publisher: { "@id": TR_ORG },
      dateModified: day, breadcrumb: { "@id": U + "#trains-breadcrumb" }, mainEntity: { "@id": U + "#rides" }, hasPart: [{ "@id": U + "#states" }, { "@id": U + "#this-weekend" }].concat(qa ? [{ "@id": U + "#faq" }] : []),
      about: [{ "@type": "Thing", name: "Christmas train rides" }, { "@type": "Thing", name: "The Polar Express train ride" }],
      audience: [{ "@type": "PeopleAudience", audienceType: "Kids" }, { "@type": "PeopleAudience", audienceType: "Families" }, { "@type": "PeopleAudience", audienceType: "Couples" }],
      primaryImageOfPage: { "@type": "ImageObject", url: "https://res.cloudinary.com/hxoymedx/image/upload/c_fill,ar_1:1,g_auto,w_1000/f_auto,q_auto/v1791955374/Rally_Takes_The_Christmas_Train.png" },
      significantLink: [...T.byState.keys()].sort().map((st) => TR_SITE + trGuideUrl(st)) },
    { "@type": "ItemList", "@id": U + "#rides", name: `Christmas train rides, ${TR_YEAR}`, ...(T.deps ? { description: `${T.uniq.length} Christmas train rides with ${T.deps.total.toLocaleString("en-US")} departures in ${TR_YEAR}; ${T.deps.left.toLocaleString("en-US")} still to come.` } : {}), numberOfItems: rides.length, itemListOrder: "https://schema.org/ItemListUnordered",
      itemListElement: rides.map((t, i) => ({ "@type": "ListItem", position: i + 1, url: TR_SITE + t.page, name: `${trShortName(t)} (${(t.town || "").split(" to ")[0]}, ${t.st})` })) },
    { "@type": "ItemList", "@id": U + "#states", name: `Christmas train rides by state, ${TR_YEAR}`, numberOfItems: T.byState.size,
      itemListElement: [...T.byState.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([st, l], i) => ({ "@type": "ListItem", position: i + 1, name: `Christmas train rides in ${TR_STATE_NAMES[l[0].st]} (${l.filter((t) => !t.dup_of).length})`, url: TR_SITE + trGuideUrl(st) })) },
    { "@type": "ItemList", "@id": U + "#this-weekend", name: "Christmas trains running this weekend", numberOfItems: wkL.length,
      itemListElement: wkL.slice(0, 60).map((t, i) => ({ "@type": "ListItem", position: i + 1, url: TR_SITE + t.page, name: `${trShortName(t)} (${(t.town || "").split(" to ")[0]}, ${t.st})` })) },
    ...(qa ? [{ "@type": "FAQPage", "@id": U + "#faq", mainEntity: qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: trPlain(a) } })) }] : []),
    trBreadcrumb(U, [["Home", "/"], ["Christmas Train Rides", TR_HUB]])] };
}

/* ---------- the hub's hero: the kids' page night sky with Rally's train, and the ticket search card (Dec 1 2026) ---------- */
// Same look as /christmas-events-for-kids (styles, scene and snow script built from it: tools/trains/build_night.py);
// the hub's own search keeps working: same ids (xm-q, xm-sug, xm-go, xm-loc, xm-days, data-metro), plus a state menu.
var TR_TICKET_CSS = `<style id="rtt-tr-ticket-css">
.rtt-xm .xn-fw,.rtt-xm .xn-field{position:relative}
.rtt-xm .xn-field .xn-in{padding-right:132px}
.rtt-xm .xn-go{position:absolute;right:7px;top:50%;transform:translateY(-50%);min-height:44px;padding:0 18px;border:0;border-radius:999px;background:var(--coral,#ee7b6c);color:#2b2622;font:800 15px/1 "Nunito",sans-serif;cursor:pointer}
.rtt-xm .xn-go:hover{background:var(--coral-dark,#e0665b)}
.rtt-xm .xn-field .xm-sug{z-index:40}
.rtt-xm .xn-fw .xn-go{z-index:2}
.rtt-xm .xn-also a{font-weight:700}
.rtt-xm .xn-ticket+.xm-res,.rtt-xm .xn-ticket~.xm-res{margin-top:clamp(28px,4vw,44px)}
@media (max-width:560px){.rtt-xm .xn-field .xn-in{padding-right:16px}.rtt-xm .xn-go{position:static;transform:none;display:block;width:100%;margin-top:10px}}
</style>`;
function trHubNight(html, T, c, nS, day) {
  if (html.includes('id="xn-night"')) return html;
  const a = html.indexOf('<article class="rtt-lp rtt-xm" id="rtt-christmas-train-rides">'); if (a < 0) return html;
  const crumb = html.indexOf('<ol class="rtt-lp__crumb"', a), heroAt = html.indexOf('<div class="rtt-lp__hero">', a);
  const hero = trBlock(html, heroAt, "div"); if (crumb < 0 || !hero || crumb > heroAt) return html;
  const h = html.slice(heroAt, hero[1]);
  const pick = (re) => (re.exec(h) || [])[0] || "";
  const eyebrow = `<p class="rtt-lp__eyebrow">Christmas train rides ${TR_YEAR} in ${nS} states, checked on every railroad&rsquo;s own site</p>`;
  const h1 = pick(/<h1 class="rtt-lp__h1"[\s\S]*?<\/h1>/), lede = pick(/<p class="rtt-lp__lede">[\s\S]*?<\/p>/);
  const input = pick(/<input[^>]*id="xm-q"[^>]*>/), sug = pick(/<ul class="xm-sug"[^>]*><\/ul>/);
  if (!h1 || !input || !sug || !/id="xm-go"/.test(h) || !/id="xm-loc"/.test(h)) return html;
  const crumbHtml = html.slice(crumb, html.indexOf("</ol>", crumb) + 5);
  const today = T.uniq.filter((t) => trDayState(t, trLocal(t.tz).day) === "runs" && !t.sold_out).length;
  const pill = `<p class="xn-live" data-no-subnote><span class="xn-live__t"><span class="xn-live__dot" aria-hidden="true"></span><strong>${today ? "Running today" : "This weekend"}</strong><span class="xn-live__rest">: ${today ? `${trPlural(today, "Christmas train")} ${today === 1 ? "runs" : "run"} today, and ${c.weekend} this weekend.` : `${trPlural(c.weekend, "Christmas train")} run this weekend.`}</span></span> <a class="xn-live__go" href="${today ? "#tr-today" : "#tr-wk"}">See them<span class="rtt-sr"> (${today ? "Christmas trains running today" : "Christmas trains this weekend"})</span></a></p>`;
  const night = `<div class="xn-night" id="xn-night">${TR_NIGHT_SCENE}<span class="xn-shoot" aria-hidden="true"></span><canvas class="xn-night__snow" data-xn-snow aria-hidden="true"></canvas><div class="xn-night__in">
  ${crumbHtml}
  <div class="rtt-lp__hero"><div>${eyebrow}${h1}${lede}${pill}</div></div></div>${TR_NIGHT_STILL}</div>`;
  const metros = [...h.matchAll(/<button type="button" data-metro="([^"]+)">([^<]+)<\/button>/g)].slice(0, 5);
  const stOpts = [...T.byState.values()].map((l) => l[0].st).sort((x, y) => TR_STATE_NAMES[x].localeCompare(TR_STATE_NAMES[y])).map((st) => `<option value="${st}">${trEsc(TR_STATE_NAMES[st])}</option>`).join("");
  const ticket = `<div class="xn-ticket" role="search" aria-label="Find a Christmas train near you" id="find">
    <div class="xn-ticket__main">
      <label class="xn-label" for="xm-q">Where are you starting from?</label>
      <div class="xn-fw"><div class="xn-field">${TR_NIGHT_ICONS.search}${input.replace(/class="[^"]*"/, 'class="xn-in"')}${sug}</div><button type="button" class="xn-go" id="xm-go">Find trains</button></div>
      <ul class="xn-hints" id="xn-hints" role="list"><li><button type="button" class="xn-hint xn-hint--near" id="xm-loc">${TR_NIGHT_ICONS.near}<span>Near me</span></button></li><li>or try</li>${metros.map((m, i) => `<li><button type="button" class="xn-hint" data-metro="${m[1]}">${m[2]}</button></li>`).join("")}</ul>
      <ul class="xn-also" role="list">
        <li>${TR_NIGHT_ICONS.moon}<span><b id="xm-days">Count the sleeps until Christmas</b>. The best train dates sell out first, so book early.</span></li>
        <li>${TR_NIGHT_ICONS.moon.replace(/<path[\s\S]*?<\/svg>/, '<path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/></svg>')}<span><a href="/christmas-events-for-kids">Christmas events near you</a>: tree lightings, Santa and markets the same weekend as your train.</span></li>
      </ul>
    </div>
    <div class="xn-ticket__stub">${TR_NIGHT_STAMP}
      <label class="xn-sel"><span class="xn-sel__l">State</span><select id="tr-state" autocomplete="off"><option value="">All states</option>${stOpts}</select></label>
      <ul class="xn-stat" id="xn-stat" role="list"><li><b>${c.departures ? c.departuresLeft.toLocaleString("en-US") : c.trains}</b>${c.departures ? "departures left" : "Christmas trains"}</li><li><b>${c.trains}</b>trains</li><li><b>${nS}</b>states</li></ul>
    </div>
  </div>`;
  // Dec 9 2026 (Matt, a screenshot of the ticket above the results: "put an ad between book christmas train instantly
  // and the main box"): one in-feed ad between the search ticket and the list of trains (adspot.js)
  const ad = adSpot({ id: "rtt-tr-ad", cls: "rtt-ad--trh", css: "margin:clamp(24px,3.4vw,40px) 0 0", event: "trains_top_ad" });
  let out = html.slice(0, crumb) + night + TR_TICKET_CSS + `<style id="rtt-tr-night-css">${TR_NIGHT_CSS}</style>` + ticket + ad + html.slice(hero[1]);
  // the search script: a hook for the state menu (pick a whole state, or all of them)
  out = out.replace("$('xm-go').addEventListener('click', submit);", "window.rttTrainState = function (st) { if (!st) { state.stateFilter = null; state.origin = null; state.label = ''; input.value = ''; state.sort = 'soon'; sortSel.value = 'soon'; state.shown = 12; render(true); return; } if (G.s[st]) pick({ type: 'state', st: st, label: G.s[st] }); };\n  $('xm-go').addEventListener('click', submit);");
  const b = out.lastIndexOf("</body>");
  const js = `<script id="rtt-tr-night-js">${TR_NIGHT_JS}\n(function(){var s=document.getElementById("tr-state");if(!s)return;s.addEventListener("change",function(){if(window.rttTrainState)window.rttTrainState(s.value);try{if(window.gtag)window.gtag("event","train_state_pick",{st:s.value||"all"});}catch(e){}});})();</script>`;
  return b > 0 ? out.slice(0, b) + js + out.slice(b) : out;
}

/* ---------- outbound links: only ride pages link to railroad sites (Matt, Dec 1 2026) ---------- */
// Inside <main> of the hub, the state guides and the by-state guide: a railroad or museum link becomes the ride's own
// page when it is one of the rides (ticket buttons, "Get tickets" in tables), and plain text otherwise (operator names,
// sources). The book's stores and Rally's own social accounts stay. Ride pages are built from the raw guide, so they
// keep their ticket links.
var TR_KEEP_OUT = /^https?:\/\/(?:[a-z0-9-]+\.)*(?:amazon\.com|barnesandnoble\.com|kobo\.com|apple\.com|books\.google\.com|google\.com|facebook\.com|instagram\.com|tiktok\.com|youtube\.com|youtu\.be|threads\.com|threads\.net|rallytakesthetrain\.com|squarespace\.com|creativecommons\.org)(?:[\/?#:]|$)/i;
function trNorm(u) { return String(u || "").replace(/&amp;/g, "&").replace(/^https?:\/\/(?:www\.)?/i, "").replace(/[#?].*$/, "").replace(/\/+$/, "").toLowerCase(); }
function trHostOf(u) { return trNorm(u).split("/")[0]; }
function trNoOutbound(html, rides) {
  const a = html.indexOf("<main"), b = html.lastIndexOf("</main>"); if (a < 0 || b < a) return html;
  const byUrl = new Map(), byHost = new Map(), byAnchor = new Map();
  for (const t of rides) {
    for (const u of [t.book, t.book_direct, t.railroad_url, t.railroad_url_direct]) if (u && !byUrl.has(trNorm(u))) byUrl.set(trNorm(u), t);
    const h = trHostOf(t.book_direct || t.book || t.railroad_url); if (h) byHost.set(h, (byHost.get(h) || new Set()).add(t.dup_of ? t.dup_of : t.id));
    if (!byAnchor.has(t.anchor)) byAnchor.set(t.anchor, t);
  }
  const byId = new Map(rides.map((t) => [t.id, t]));
  const keep = [];
  let main = html.slice(a, b).replace(/<(script|style|template)\b[\s\S]*?<\/\1>/g, (m) => `\u0000${keep.push(m) - 1}\u0000`);
  const strip = (inner) => inner.replace(/<span class="rtt-sr">\s*\(opens in a new tab\)<\/span>|<span class="rtt-tr-sr">\s*\(opens in a new tab\)<\/span>|<span style="position:absolute;[^"]*">\(opens in a new tab\)<\/span>/g, "");
  const fix = (seg, card) => seg.replace(/<a\b([^>]*?)\bhref="(https?:\/\/[^"]+)"([^>]*)>([\s\S]*?)<\/a>/g, (m, pre, href, post, inner) => {
    if (TR_KEEP_OUT.test(href)) return m;
    // Dec 7 2026: the Book instantly and ticket buttons are FareHarbor referral links Rally earns on; they stay
    if (/\bdata-buy-go="/.test(pre + post) && /[?&]asn=fhdn\b/.test(href.replace(/&amp;/g, "&"))) return m;
    let t = byUrl.get(trNorm(href));
    if (!t && !card) { const s = byHost.get(trHostOf(href)); if (s && s.size === 1) t = byId.get([...s][0]); }
    if (t && t.dup_of) t = byId.get(t.dup_of) || t;
    const text = strip(inner);
    if (card || !t) return text; // inside a ride card the card's own button goes to the ride page; elsewhere: plain text
    return `<a href="${trEsc(t.page)}">${/^\s*Get tickets\s*$/i.test(text.replace(/<[^>]+>/g, "")) ? "Dates and tickets" : text}</a>`;
  });
  main = main.replace(/<section class="rtt-pe-ride[^"]*" id="([^"]+)"[\s\S]*?<\/section>/g, (sec, id) => {
    const t0 = byAnchor.get(id), t = t0 && t0.dup_of ? byId.get(t0.dup_of) || t0 : t0;
    let s = sec.replace(/<a class="rtt-pe-ride__book"[^>]*>[\s\S]*?<\/a>/g, "");
    if (t && !s.includes("rtt-ride-cta")) s = s.replace(/<\/section>$/, `<div class="rtt-ride-cta"><a class="rtt-ride-cta__go" href="${trEsc(t.page)}" data-tr-go>See dates, times and tickets<span aria-hidden="true"> →</span></a></div></section>`);
    return fix(s, true);
  });
  main = fix(main, false).replace(/\u0000(\d+)\u0000/g, (m, i) => keep[+i]);
  return html.slice(0, a) + main + html.slice(b);
}

// the visitor's closest rides (and those running today), from Cloudflare's location for the request (no prompt; nothing stored)
var TR_NEAR_JS = `<script id="rtt-tr-near-js">(function(){var r=document.querySelector("[data-tr-near]");if(!r)return;
fetch("${TR_HUB}/near.json",{credentials:"omit"}).then(function(x){return x.ok?x.json():null}).then(function(j){if(!j||!j.html)return;
var l=r.querySelector("[data-tr-list]");if(l)l.innerHTML=j.html;var w=r.querySelector("[data-tr-where]");if(w&&j.where)w.textContent="near "+j.where;
var td=r.querySelector("[data-tr-today]");if(td&&j.today){td.innerHTML=j.today;var tl=r.querySelector("[data-tr-today-lede]");if(tl&&j.todayLede)tl.textContent=j.todayLede;}
if(j.st){var g=document.querySelector('#states a[href="/blog/christmas-train-ride-'+j.st+'"]');var d=g&&g.closest("details.rtt-hx__grp");if(d){[].forEach.call(document.querySelectorAll("#states details.rtt-hx__grp[open]"),function(x){if(x!==d)x.open=false;});d.open=true;}}
try{if(window.gtag)window.gtag("event","train_near_shown",{n:j.n||0});}catch(e){}}).catch(function(){});})();</script>`;
function trNearJson(request, T) {
  const cf = request.cf || {}, me = { lat: cf.latitude != null ? +cf.latitude : null, lng: cf.longitude != null ? +cf.longitude : null };
  if (me.lat == null || cf.country && cf.country !== "US") return { n: 0 };
  const day = trLocal("-05:00").day;
  const dist = T.uniq.filter((t) => t.lat != null && trDayState(t, day) !== "ended").map((t) => [t, trMiles(me, t)]).sort((a, b) => a[1] - b[1]);
  const near = dist.slice(0, 6), today = dist.filter(([t, d]) => d <= 150 && trDayState(t, trLocal(t.tz).day) === "runs" && !t.sold_out).slice(0, 6);
  const mine = T.uniq.find((t) => t.st === cf.regionCode);
  // Dec 10 2026: the visitor's own state, for the "book a Christmas train" band on /experiences (rides in the state,
  // seats first, nearest first; links to the ride pages, the state guide and its this-weekend page).
  const inSt = mine ? dist.filter(([t]) => t.st === mine.st) : [];
  const stRides = inSt.slice().sort((a, b) => (!!a[0].sold_out - !!b[0].sold_out) || (a[1] - b[1])).slice(0, 5).map(([t, d]) => ({
    name: trShortName(t), url: t.page, town: t.town || "", when: trSpan(t), price: trPrice(t), mi: isFinite(d) ? Math.max(5, Math.round(d / 5) * 5) : null, sold: !!t.sold_out, polar: !!t.licensed }));
  const stInfo = mine ? { stName: trStateName(mine), guide: trGuideUrl(mine.state), weekend: trWkUrl(mine.state), stN: inSt.length, stRides } : {};
  return { ...stInfo, n: near.length, where: cf.city || cf.region || "", st: mine ? mine.state : "", lat: Math.round(me.lat * 100) / 100, lng: Math.round(me.lng * 100) / 100,
    html: trBkFirst(near, (x) => x[0]).map(([t, d]) => trRow(t, trLocal(t.tz).day, { miles: d, withState: true })).join(""),
    today: today.length ? trBkFirst(today, (x) => x[0]).map(([t, d]) => trRow(t, trLocal(t.tz).day, { miles: d, withState: true })).join("") : "",
    todayLede: today.length ? `${trPlural(today.length, "Christmas train")} within about 150 miles ${today.length === 1 ? "runs" : "run"} today.` : "" };
}

/* ---------- the by-state guide (/blog/christmas-train-rides-by-state) ---------- */
// It ranks well for "christmas train rides 2026" (position 6.6) next to the hub's "near me": the two point at each other
// and at the ride pages, so neither competes with the other for the same reader.
function trByStateLayer(html, T) {
  const day = trLocal("-05:00").day, c = trCounts(T.uniq, day), nStates = new Set(T.uniq.map((t) => t.st)).size;
  let out = trStateCards(html, T, day);
  out = out.replace(/\b214( (?:Christmas trains|holiday trains|Christmas train rides) in )50( states)/g, `${c.trains}$1${nStates}$2`);
  const wkL = T.uniq.filter((t) => trRunsOn(t, trWeekend(day)).length && !t.sold_out).sort((a, b) => (b.licensed - a.licensed) || a.name.localeCompare(b.name));
  const block = `${TR_CSS}<section class="rtt-tr" id="rtt-tr-bystate" aria-labelledby="tr-bs" data-tr-near>
<nav class="rtt-tr__bc" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="${TR_HUB}">Christmas Train Rides</a><span aria-hidden="true">/</span><span>By state</span></nav>
<h2 class="rtt-tr__h2" id="tr-bs">Christmas trains near you <span data-tr-where></span></h2>
<p class="rtt-tr__lede">${c.trains} Christmas train rides in ${nStates} states for ${TR_YEAR}, ${c.licensed} of them licensed Polar Express rides. <b>${c.weekend} run this weekend.</b></p>
<ul class="rtt-tr__list" role="list" data-tr-list>${trBkFirst(wkL).slice(0, 4).map((t) => trRow(t, day, { withState: true, when: "This weekend" })).join("")}</ul>
<a class="rtt-tr__all" href="${TR_HUB}"><span>Find Christmas train rides near me</span><span aria-hidden="true">→</span></a>
</section>`;
  const at = out.search(/<div class="rtt-post" id="rtt-post-christmas-train-rides-by-state"/);
  if (at < 0) return null;
  const open = out.indexOf(">", at) + 1;
  let ins = open; const e = out.indexOf("</svg>", open); if (/^\s*<svg class="rtt-lights"/.test(out.slice(open, open + 200)) && e > 0) ins = e + 6;
  out = out.slice(0, ins) + block + out.slice(ins);
  const url = TR_SITE + "/blog/christmas-train-rides-by-state";
  out = out.replace("</head>", `<script type="application/ld+json" id="rtt-tr-ld">${trJson({ "@context": "https://schema.org", "@graph": [trBreadcrumb(url, [["Home", "/"], ["Christmas Train Rides", TR_HUB], ["By state", "/blog/christmas-train-rides-by-state"]]),
    { "@type": "ItemList", "@id": url + "#states", name: `Christmas train rides by state, ${TR_YEAR}`, numberOfItems: T.byState.size, itemListElement: [...T.byState.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([st, l], i) => ({ "@type": "ListItem", position: i + 1, name: `Christmas train rides in ${TR_STATE_NAMES[l[0].st]} (${l.length})`, url: TR_SITE + trGuideUrl(st) })) }] })}</script></head>`);
  out = trNoOutbound(out, T.list);
  // Dec 4 2026: the same Rally header as the state guides (breadcrumb first, no Squarespace category tab or date), and
  // no string of lights, "$1" house card or tag line
  out = trOneBreadcrumb(out, TR_SITE + "/blog/christmas-train-rides-by-state");
  try { out = trByStateTidy(out, T, day); } catch (e) { console.log("by-state tidy", e && e.message); }
  try { out = trGuideTop(out, "By state", T.uniq, day); } catch (e) { console.log("by-state top", e && e.message); }
  out = out.replace("</head>", "<style>svg.rtt-lights,.rtt-post>.rtt-house-ad,.rtt-post>.rtt-ad--ftop.rtt-ha-in,.blog-item-wrapper .blog-meta-item--tags{display:none!important}</style></head>");
  const b = out.lastIndexOf("</body>"); if (b > 0) out = out.slice(0, b) + TR_NEAR_JS.replace("rtt-tr-near-js", "rtt-tr-near-js-b") + out.slice(b);
  return out;
}

/* ---------- the by-state page, tidied (Dec 4 2026, Matt: "whatever gets the best SEO, usability and helpfulness") ----------
   The page keeps its address (it is what "Christmas train rides by state" and "Polar Express train rides by state"
   searches land on, and every state guide links to it) and becomes a directory: the Rally header, four numbers, the
   licensed Polar Express rides state by state, every state by region (folded, each state with its rides), then the two
   reference sections as drop-downs, the questions and the sources. Out: the "$1" card and the near-you list (the hub's
   search does that), the short version and the at-a-glance box (the tiles), the town search, the contents list, the
   watercolor book pages, the shop's stocking stuffers, the Black Friday, decorating and printables rows, and the book
   promo. */
// where a heading's section ends: the next heading, section or listed block at the same depth, or the closing tag of
// the element the heading sits in (never past it, so a fold never swallows its parent's closing tag)
function trSecEnd(rest, stopRe) {
  const re = /<(\/?)(div|section|aside|figure|details|ul|ol|table|form|nav)\b[^>]*>|<h2[\s>]/gi; let d = 0, m;
  while ((m = re.exec(rest))) {
    if (m[0].startsWith("<h2")) { if (!d) return m.index; continue; }
    if (m[1]) { if (--d < 0) return m.index; continue; }
    if (!d && stopRe && stopRe.test(m[0])) return m.index;
    d++;
  }
  return rest.length;
}
function trByStateTidy(html, T, day) {
  let out = html;
  const cut = (re) => { for (let k = 0; k < 30; k++) { const r = trCut(out, re); if (!r[1]) break; out = r[0]; } };
  cut(/<div class="rtt-post__tldr"[^>]*>/); cut(/<nav class="rtt-route-crumb"[^>]*>/); cut(/<div class="rtt-route-facts"[^>]*>/); cut(/<div class="rtt-plan\b[^"]*"[^>]*>/);
  out = out.replace(/<p class="rtt-post__meta">[\s\S]*?<\/p>/, "");
  cut(/<nav class="rtt-post__toc"[^>]*>/); cut(/<figure class="rtt-art\b[^"]*"[^>]*>/); cut(/<aside class="rtt-gift"[^>]*>/); cut(/<a class="rtt-decor-row"[^>]*>/);
  cut(/<div class="rtt-free"[^>]*>/); cut(/<div class="rtt-post__cta"[^>]*>/);
  out = out.replace(/<!--rtt-bf-row-->[\s\S]*?<!--\/rtt-bf-row-->/g, ""); cut(/<a class="rtt-bf-row"[^>]*>/);
  // the four numbers and the Polar Express rides by state, in place of the near-you list
  const live = T.uniq, c = trCounts(live, day), nS = new Set(live.map((t) => t.st)).size, lic = live.filter((t) => t.licensed);
  const licSt = [...lic.reduce((m, t) => m.set(t.state, [...(m.get(t.state) || []), t]), new Map()).entries()].sort((a, b) => a[0].localeCompare(b[0]));
  out = out.replace(/\b\d{2}( licensed (?:rides|Polar Express rides|THE POLAR EXPRESS Train Rides) in )\d{1,2}( states)/g, `${lic.length}$1${licSt.length}$2`);
  const tiles = `<dl class="rtt-gd__tiles"><div><dt>Christmas trains</dt><dd>${c.trains}<small>in ${nS} states</small></dd></div><div><dt>Polar Express</dt><dd>${lic.length}<small>licensed rides in ${licSt.length} states</small></dd></div><div><dt>This weekend</dt><dd>${c.weekend}<small>trains running</small></dd></div><div><dt>Running today</dt><dd>${c.today}<small>${trEsc(trDateLong(day).replace(/^[A-Za-z]+, /, ""))}</small></dd></div></dl>`;
  const pe = `<section class="rtt-bs__pe" id="polar-express-by-state" aria-labelledby="bs-pe-h"><h2 id="bs-pe-h">Polar Express train rides by state</h2>
<p class="rtt-bs__p">${trPlural(lic.length, "licensed THE POLAR EXPRESS Train Ride")} in ${trPlural(licSt.length, "state")} for ${TR_YEAR}. Tap a town for its dates, prices and tickets.</p>
<ul class="rtt-bs__list" role="list">${licSt.map(([st, l]) => `<li><a class="rtt-bs__st" href="${trGuideUrl(st)}">${trEsc(TR_STATE_NAMES[l[0].st] || st)}</a><span>${l.map((t) => { const s = trCmpState(t, day); return `<a href="${trEsc(t.page)}">${trEsc(t.town || trShortName(t))}</a>${s[0] >= 2 ? ` <small>${trEsc(s[1].toLowerCase())}</small>` : ""}`; }).join(", ")}</span></li>`).join("")}</ul></section>`;
  out = out.replace(/(<section class="rtt-tr" id="rtt-tr-bystate"[^>]*>\s*<nav class="rtt-tr__bc"[\s\S]*?<\/nav>)[\s\S]*?(<\/section>)/, (m, a, z) => `${a}${tiles}<a class="rtt-tr__all" href="${TR_HUB}"><span>Find Christmas train rides near me</span><span aria-hidden="true">→</span></a>${z}${pe}`);
  // every state by region: folded, the first region open
  { const i = out.search(/<div class="rtt-hf" id="find"/), e = i >= 0 ? trElEnd(out, i) : -1;
    if (e > 0) { let k = 0;
      // each region (<h2 id> name <span>(N states)</span>, its intro, its state cards) folds into one drop-down
      const sec = out.slice(i, e).replace(/<section class="rtt-hf__rg"([^>]*)>\s*<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>([\s\S]*?)<\/section>/g, (m, a, id, h, body) => {
        const n = (body.match(/<h3 class="rtt-rc__h"/g) || []).length;
        return `<section class="rtt-hf__rg"${a}><details class="rtt-hx__grp" id="${id}"${k++ ? "" : " open"}><summary><span class="rtt-cx__rg">${h.replace(/\s*<span>\(\d+ states?\)<\/span>/, "")}</span><small>${trPlural(n, "state")}</small></summary><div class="rtt-hx__in">${body}</div></details></section>`; });
      out = out.slice(0, i) + `${TR_HX_CSS}${TR_HUB_CSS}<div class="rtt-hx" id="states">${trHubRegions(sec, true)}</div>` + out.slice(e); } }
  // the reference sections fold
  for (const id of ["licensed-or-santa", "planning", "more-train-trips"]) {
    const m = new RegExp(`<h2 id="${id}"[^>]*>[\\s\\S]*?<\\/h2>`).exec(out); if (!m) continue;
    const rest = out.slice(m.index + m[0].length), z = trSecEnd(rest, /^<div class="rtt-post__(?:box|faq)"/); if (!z) continue;
    out = out.slice(0, m.index) + trFold(id, m[0], rest.slice(0, z).trim()) + rest.slice(z);
  }
  // the questions: eight open, the rest behind one button (all of them stay in the FAQPage)
  out = out.replace(/(<div class="rtt-post__faq"[^>]*>)([\s\S]*?)(<\/div>)/, (m, a, inner, z) => {
    const qs = inner.match(/<details>[\s\S]*?<\/details>/g) || []; if (qs.length <= 10 || inner.replace(/<details>[\s\S]*?<\/details>/g, "").trim()) return m;
    return `${a}${qs.slice(0, 8).join("")}<details class="rtt-gd__more"><summary>Show all ${qs.length} questions</summary>${qs.slice(8).join("")}</details>${z}`; });
  // the sources fold
  out = out.replace(/<p class="rtt-post__box-k">Sources<\/p>\s*(<ul>[\s\S]*?<\/ul>)/, (m, ul) => `<details class="rtt-fold" data-fold="sources"><summary class="rtt-fold__sum"><p class="rtt-post__box-k" style="margin:0">Sources (${(ul.match(/<li\b/g) || []).length})</p><span class="rtt-fold__chev" aria-hidden="true"></span></summary><div class="rtt-fold__body">${ul}</div></details>`);
  out = out.replace("</head>", `${TR_FOLD_CSS}${TR_GD_CSS}<style id="rtt-bs-css">
.rtt-post .rtt-bs__pe{margin:26px 0!important;padding:22px 20px!important;border-radius:20px;background:#fffdf9;border:1.5px solid #eadfce}
.rtt-post .rtt-bs__pe h2{margin:0 0 6px!important;font:600 clamp(23px,3.4vw,29px)/1.2 "Fraunces",Georgia,serif!important;color:#2b2622!important}
.rtt-post .rtt-bs__p{margin:0 0 12px!important;font:600 14.5px/1.5 "Nunito",sans-serif!important;color:#6b625b!important}
.rtt-post ul.rtt-bs__list{list-style:none!important;margin:0!important;padding:0!important;display:grid;gap:0}
.rtt-post ul.rtt-bs__list li{display:grid;grid-template-columns:minmax(110px,32%) 1fr;gap:4px 12px;margin:0!important;padding:9px 0!important;border-top:1px solid rgba(43,38,34,.08);font:600 15px/1.45 "Nunito",sans-serif}
.rtt-post ul.rtt-bs__list li::before{content:none!important;display:none!important}
.rtt-post a.rtt-bs__st{color:#2b2622!important;font-weight:800;text-decoration:none!important}
.rtt-post .rtt-bs__list span a{color:#b8443a!important;font-weight:800}
.rtt-post .rtt-bs__list small{color:#8c2f26;font-weight:800}
.rtt-post .rtt-hx{margin:22px 0}
details.rtt-fold,.rtt-fold__sum{position:relative}
</style></head>`);
  const b = out.lastIndexOf("</body>"); if (b > 0) out = out.slice(0, b) + TR_FOLD_JS() + out.slice(b);
  return out;
}
/* ---------- the homepage: the site's top landing page feeds the Christmas hubs ---------- */
function trHomeLayer(html, T) {
  const day = trLocal("-05:00").day, c = trCounts(T.uniq, day);
  const at = html.search(/<section class="rh-season" id="rh-season" data-season="christmas"/);
  if (at < 0) return null;
  const end = html.indexOf("</section>", at); if (end < 0) return null;
  const wkL = T.uniq.filter((t) => trRunsOn(t, trWeekend(day)).length && !t.sold_out).sort((a, b) => (b.licensed - a.licensed) || a.name.localeCompare(b.name));
  const block = `${TR_CSS}<section class="rtt-tr rtt-tr--home" id="rtt-tr-home" aria-labelledby="tr-home" data-tr-near data-tr-now>
<h2 class="rtt-tr__h2" id="tr-now">Happening today <span data-tr-now-where>in the biggest cities</span></h2>
<p class="rtt-tr__lede" data-tr-now-lede>Every Christmas event on today, with times, prices and what's free.</p>
<ul class="rtt-tr__now" role="list" data-tr-now-list></ul>
<div class="rtt-tr__cities" data-tr-now-cities>${TR_NOW_CITIES.slice(0, 10).map(([n, u]) => `<a class="rtt-tr__chip" href="${u}">${trEsc(n)}</a>`).join("")}</div>
<h2 class="rtt-tr__h2" id="tr-home">Christmas trains this weekend <span data-tr-where></span></h2>
<ul class="rtt-tr__list" role="list" data-tr-list>${trBkFirst(wkL).slice(0, 3).map((t) => trRow(t, day, { withState: true, when: "This weekend" })).join("")}</ul>
<a class="rtt-tr__all" href="${TR_HUB}"><span>Christmas trains near you: all ${c.trains}, closest first</span><span aria-hidden="true">→</span></a>
<a class="rtt-tr__all rtt-tr__all--ghost" href="/christmas-events-for-kids"><span>Christmas events for kids, families and couples</span><span aria-hidden="true">→</span></a>
<a class="rtt-tr__all rtt-tr__all--ghost" href="/christmas-live-around-the-world"><span>Watch Christmas live around the world</span><span aria-hidden="true">→</span></a>
</section>`;
  let out = html.slice(0, end + 10) + `<div class="rtt-tr-home-wrap" style="max-width:860px;margin:0 auto;padding:0 16px">${block}</div>` + html.slice(end + 10);
  const b = out.lastIndexOf("</body>"); if (b > 0) out = out.slice(0, b) + TR_NEAR_JS.replace("rtt-tr-near-js", "rtt-tr-near-js-h") + TR_NOW_JS.replace("rtt-tr-now-js", "rtt-tr-now-js-h") + out.slice(b);
  return out;
}

/* ---------- the kids' events page: copy for kids, families and couples (Dec 1 2026) ---------- */
// Same audience change as the city pages (mdAudience): the Squarespace page and its address stay, the count healers run
// first, and the words change as the page is served. Names of other pages ("Christmas history for kids", the gift guide)
// stay as they are. The FAQ's structured data is rewritten from the same map, so it matches the page word for word.
var TR_KIDS_FAQ_NEW = ["What are the best Christmas date ideas near me?", "Search your city at the top of this page: every city guide has an <em>As a couple</em> section with date ideas picked from its own events, such as light displays, Christmas markets, evening shows and tree lightings, and a list of free date ideas. For a night out on the rails, the <a href=\"/christmas-train-rides\">Christmas train guide</a> marks the evening, lights and dinner rides in every state."];
var TR_KIDS_TEXT = [
  [/Christmas events for kids <em>near you<\/em>/g, "Christmas events for kids, families and couples <em>near you</em>"],
  [/Christmas events for kids near you/g, "Christmas events for kids, families and couples near you"],
  [/: Santa visits, story times, tree lightings, markets and holiday shows\./g, ": Santa visits and story times for kids, tree lightings and parades for the whole family, and markets, light shows and evening concerts for couples."],
  [/Find Christmas events for kids by city, state or country/g, "Find Christmas events by city, state or country"],
  [/confirmed Christmas events for kids, and the bigger/g, "confirmed Christmas events for kids, families and couples, and the bigger"],
  [/Christmas events for kids by country/g, "Christmas events by country"],
  [/what we made for families this season/g, "what we made for families and couples this season"],
  [/>Questions parents ask</g, ">Questions families ask<"],
  [/Where can I find Christmas events for kids near me\?/g, "Where can I find Christmas events near me for kids, families and couples?"],
  [/(\d[\d,]*) Christmas events for kids confirmed for (20\d\d)/g, "$1 Christmas events for kids, families and couples confirmed for $2"],
  [/questions parents ask about Christmas where they live/g, "questions families ask about Christmas where they live"],
  [/Which countries have Christmas events for kids in the guide\?/g, "Which countries have Christmas events in the guide?"],
  [/What kinds of Christmas events for kids are in the guides\?/g, "What kinds of Christmas events are in the guides?"],
  [/local traditions such as Saint Nicholas visits\. Christmas train rides have their own guide\./g, "local traditions such as Saint Nicholas visits for kids and families; Christmas markets, light displays, evening concerts, holiday shows and ice skating for couples. Christmas train rides, including evening and dinner trains, have their own guide."],
  [/What else can families do here before Christmas\?/g, "What else can families and couples do here before Christmas?"],
  [/Can I add my Christmas event for kids to a city guide\?/g, "Can I add my Christmas event to a city guide?"],
  [/a free or ticketed Christmas event for children in (20\d\d)/g, "a free or ticketed Christmas event for kids, families or couples in $1"],
  [/(<summary>)Christmas events for kids in ([^<]+)(<span>)/g, "$1Christmas events in $2$3"],
  [/(\d[\d,]*) Christmas events for kids in (\d[\d,]*) cities/g, "$1 Christmas events for kids, families and couples in $2 cities"],
  // the map heading and this page's own breadcrumb (visible and in its BreadcrumbList)
  [/(<h2 class="xn-map__h"[^>]*>[\d,]+ Christmas events) for kids( <em>)/g, "$1$2"],
  [/(<li aria-current="page">)Christmas Events for Kids(<\/li>)/g, "$1Christmas Events for Kids, Families &amp; Couples$2"],
  [/("name": ?")Christmas Events for Kids(", ?"item": ?"https:\/\/www\.rallytakesthetrain\.com\/christmas-events-for-kids")/g, "$1Christmas Events for Kids, Families & Couples$2"]
];
function trKidsAudience(html) {
  let out = html;
  const year = (out.match(/Near Me (20\d\d)/) || [])[1] || String(TR_YEAR);
  const N = (out.match(/<title>[^<]*?([\d,]{4,}) Events<\/title>/) || [])[1];
  const title = `Christmas Events Near Me ${year}: Kids, Families & Couples`;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${title.replace(/&/g, "&amp;")}</title>`)
    .replace(/(<meta (?:property="og:title"|name="twitter:title"|itemprop="name") content=")[^"]*/g, (m, k) => k + title.replace(/&/g, "&amp;"));
  // description: counts kept as the healer wrote them
  out = out.replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description"|itemprop="description") content=")([^"]*)/g, (m, k, d) => {
    const c = d.match(/^([\d,]+) Christmas events for kids in ([\d,]+) cities (?:across|and) ([\d,]+) countries[^.]*\.\s*(Updated [^.]+\.)?/);
    if (!c) return k + d.replace(/Christmas events for kids(?!, families)/g, "Christmas events for kids, families and couples");
    const opts = [`${c[1]} Christmas events for kids, families and couples in ${c[2]} cities and ${c[3]} countries: Santa, tree lightings, markets and shows.${c[4] ? " " + c[4] : ""}`,
      `${c[1]} Christmas events for kids, families and couples in ${c[2]} cities and ${c[3]} countries: Santa, tree lightings, markets and shows.`];
    return k + (opts.find((x) => x.length <= 160) || opts[1]);
  });
  // visible copy and the structured data use the same words
  for (const [re, to] of TR_KIDS_TEXT) out = out.replace(re, to);
  out = out.replace(/"name": ?"Christmas Events for Kids Near Me \((20\d\d)\)"/g, '"name": "Christmas Events for Kids, Families and Couples Near Me ($1)"');
  // a date-ideas question for couples, on the page and in the FAQ data
  if (!out.includes(TR_KIDS_FAQ_NEW[0])) {
    out = out.replace(/(<details><summary>What else can families and couples do here before Christmas\?<\/summary>)/, `<details><summary>${TR_KIDS_FAQ_NEW[0]}</summary><p>${TR_KIDS_FAQ_NEW[1]}</p></details>$1`);
    out = out.replace(/<script type="application\/ld\+json"([^>]*)>([\s\S]*?)<\/script>/g, (m, a, body) => {
      if (!/"FAQPage"/.test(body)) return m;
      try {
        const j = JSON.parse(body), g = j["@graph"] || [j];
        for (const n of g) {
          if (n["@type"] === "CollectionPage") n.audience = [{ "@type": "PeopleAudience", audienceType: "Kids" }, { "@type": "PeopleAudience", audienceType: "Families" }, { "@type": "PeopleAudience", audienceType: "Couples" }];
          if (n["@type"] !== "FAQPage" || !Array.isArray(n.mainEntity)) continue;
          if (n.mainEntity.some((q) => q.name === TR_KIDS_FAQ_NEW[0])) continue;
          const at = n.mainEntity.findIndex((q) => /^What else can families/.test(q.name));
          const q = { "@type": "Question", name: TR_KIDS_FAQ_NEW[0], acceptedAnswer: { "@type": "Answer", text: TR_KIDS_FAQ_NEW[1].replace(/<[^>]+>/g, "") } };
          n.mainEntity.splice(at < 0 ? n.mainEntity.length : at, 0, q);
        }
        return `<script type="application/ld+json"${a}>${trJson(j)}</script>`;
      } catch (e) { return m; }
    });
  }
  return out;
}

/* ---------- the kids' events page: no "Look inside the book" section (Dec 1 2026, Matt) ---------- */
// The section, its page-turner script (which already skips when the section is missing) and the style block that only
// styles it. Other pages keep their book preview.
/* also the "Put Rally under the tree" buy band (Matt, Dec 1): <div class="xn-buy">…</div> */
function trKidsNoBuy(html) {
  const s = html.indexOf('<div class="xn-buy"'); if (s < 0) return html;
  let depth = 0, e = -1;
  for (const m of html.slice(s).matchAll(/<div\b|<\/div>/g)) { depth += m[0] === "</div>" ? -1 : 1; if (!depth) { e = s + m.index + m[0].length; break; } }
  return e < 0 ? html : html.slice(0, s) + html.slice(e);
}
function trKidsNoBook(html) {
  html = trKidsNoBuy(html);
  const i = html.indexOf('id="rtt-look-inside"'); if (i < 0) return html;
  const s = html.lastIndexOf("<section", i); if (s < 0) return html;
  let depth = 0, e = -1;
  for (const m of html.slice(s).matchAll(/<section\b|<\/section>/g)) { depth += m[0] === "</section>" ? -1 : 1; if (!depth) { e = s + m.index + m[0].length; break; } }
  if (e < 0) return html;
  let a = s, b = e;
  const st = html.lastIndexOf("<style", s);
  if (st >= 0 && /^<style[^>]*>[^<]*\.rtt-s1[^<]*<\/style>\s*$/.test(html.slice(st, s)) && !/\.(?!rtt-s1|rtt-pg)[a-z][\w-]*\{/.test(html.slice(st, s).replace(/\.rtt-(?:s1|pg)[\w-]*/g, ""))) a = st;
  const after = html.slice(e).match(/^\s*<script[^>]*>\s*\(function \(\) \{\s*var root = document\.getElementById\('rtt-look-inside'\)[\s\S]*?<\/script>/);
  if (after) b = e + after[0].length;
  return html.slice(0, a) + html.slice(b);
}

/* ---------- the kids' events page: everything below the globe, organized (Dec 1 2026) ---------- */
// Nothing is removed and every link stays in the HTML (collapsed parts are native <details>, which search engines
// read). A jump bar, a new "by kind" section (the topics Search Console shows families searching: parades, tree
// lightings, breakfast with Santa, lights, markets, shows, free events), countries and the A to Z list grouped into
// collapsible regions, and one card style for the rest.
var TR_KIND_SQL = `SELECT e.kind AS kind, COUNT(DISTINCT e.event_id) AS n, SUM(CASE WHEN ed.is_free = 1 THEN 1 ELSE 0 END) AS f
FROM editions ed JOIN events_v3 e ON e.event_id = ed.event_id JOIN pages pg ON pg.event_id = ed.event_id AND pg.kind = 'event' AND pg.status = 'live'
WHERE ed.season = ?1 GROUP BY e.kind`;
async function trKindCounts(env) {
  if (!env || !env.EVENTS_DB) return null;
  const k = "kinds", hit = trState[k]; if (hit && hit.exp > Date.now()) return hit.v;
  let v = null;
  try { const r = await env.EVENTS_DB.prepare(TR_KIND_SQL).bind(TR_YEAR).all(); v = {}; for (const x of r.results || []) if (x.kind) v[x.kind] = { n: x.n, f: x.f }; if (!Object.keys(v).length) v = null; } catch (e) { console.log("kind counts", e && e.message); v = null; }
  trState[k] = { v, exp: Date.now() + 60 * 60 * 1e3 };
  return v;
}
var TR_KINDS = [
  ["parade", "Christmas parades", "Santa parades, parades of lights and lighted boat parades, most of them on the first two December weekends. Every city guide lists the route, start time and where families watch.", "Parades"],
  ["lights", "Tree lightings and Christmas lights", "Town tree lightings with carols and Santa's arrival, plus drive-through, zoo and garden light shows that run nightly into January.", "Lights"],
  ["santa", "Santa visits and breakfast with Santa", "Photos with Santa, breakfasts, story times and letters to the North Pole, at malls, museums, farms and libraries. Book early: the weekend breakfasts sell out.", "Santa"],
  ["market", "Christmas markets", "Outdoor markets with crafts, cocoa and gifts, from German-style Christkindlmarkts to small-town holiday bazaars.", "Markets"],
  ["show", "Shows and The Nutcracker", "Nutcrackers, A Christmas Carol, holiday concerts and kids' theater, with relaxed and sensory-friendly performances marked.", "Shows"],
  ["free", "Free Christmas events", "Every guide marks what's free: tree lightings, parades, library programs, light walks and Santa visits that cost nothing.", "Free"],
  ["couples", "Christmas date nights", "Evening light shows, markets, concerts and dinner trains. Every city guide has an <em>As a couple</em> section with date ideas from its own events.", "Couples"]
];
function trKindsSection(K, T) {
  const total = K ? Object.values(K).reduce((a, x) => a + x.n, 0) : 0, free = K ? Object.values(K).reduce((a, x) => a + (x.f || 0), 0) : 0;
  const n = (k) => k === "free" ? free : k === "couples" ? null : K && K[k] ? K[k].n : null;
  const cards = TR_KINDS.map(([k, h, p, tag]) => { const c = n(k); return `<li class="rtt-hx__kind"><a href="#find" data-hx-kind="${k}"><span class="rtt-hx__kk">${tag}${c ? ` <b>${c.toLocaleString("en-US")}</b>` : ""}</span><h3 class="rtt-hx__kh">${h}</h3><p class="rtt-hx__kp">${p}</p><span class="rtt-hx__kgo">Search your city <span aria-hidden="true">→</span></span></a></li>`; }).join("")
    + `<li class="rtt-hx__kind"><a href="${TR_HUB}"><span class="rtt-hx__kk">Trains <b>${T ? T.uniq.length : ""}</b></span><h3 class="rtt-hx__kh">Christmas train rides near me</h3><p class="rtt-hx__kp">Polar Express rides, Santa trains and evening light trains in every state, with dates, prices and the closest to you first.</p><span class="rtt-hx__kgo">Find a Christmas train <span aria-hidden="true">→</span></span></a></li>`
    + `<li class="rtt-hx__kind"><a href="/christmas-eve-services-near-me"><span class="rtt-hx__kk">Christmas Eve</span><h3 class="rtt-hx__kh">Christmas Eve services</h3><p class="rtt-hx__kp">Family-friendly candlelight, children's and midnight services, with times and what to expect with little ones.</p><span class="rtt-hx__kgo">Find a service <span aria-hidden="true">→</span></span></a></li>`;
  return `<section class="rtt-hx__sec" id="by-kind" aria-labelledby="hx-kind-h"><p class="rtt-hx__eb">Things to do</p><h2 class="rtt-hx__h" id="hx-kind-h">Christmas events by kind</h2>
<p class="rtt-hx__p">${total ? `${total.toLocaleString("en-US")} events confirmed for ${TR_YEAR}, ${free.toLocaleString("en-US")} of them free. ` : ""}Pick what you're in the mood for, then search your city: every city guide can filter by kind.</p>
<ul class="rtt-hx__kinds" role="list">${cards}</ul></section>`;
}
var TR_HX_CSS = `<style id="rtt-hx-css">
.rtt-hx{--ink:#2b2622;--soft:#6b625b;--red:#b8443a;--cream:#fbf8f2;box-sizing:border-box;max-width:1080px;margin:0 auto;padding:8px 16px 24px;font:400 16px/1.55 "Nunito",sans-serif;color:var(--ink)}
.rtt-hx *{box-sizing:border-box}
.rtt-hx__nav{position:sticky;top:calc(var(--header-height,72px) + 6px);z-index:20;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:8px 0 18px;padding:8px;border-radius:999px;background:rgba(255,253,248,.94);backdrop-filter:blur(6px);border:1px solid rgba(43,38,34,.1);box-shadow:0 10px 24px -20px rgba(43,38,34,.6)}
.rtt-hx__nav::-webkit-scrollbar{display:none}
.rtt-hx__nav a{flex:none;display:inline-flex;align-items:center;min-height:40px;padding:8px 16px;border-radius:999px;color:var(--ink)!important;font:800 14px/1 "Nunito",sans-serif;text-decoration:none!important;white-space:nowrap}
.rtt-hx__nav a:hover,.rtt-hx__nav a.is-on{background:var(--red);color:#fff!important}
.rtt-hx__sec,.rtt-hx .xn-browse,.rtt-hx .rtt-xn2>section,.rtt-hx .xn-qa,.rtt-hx .xn-az,.rtt-hx .xn-kx{margin:0 0 22px!important;padding:26px 22px 20px!important;border-radius:22px!important;background:var(--cream)!important;border:1px solid rgba(43,38,34,.08)!important;scroll-margin-top:calc(var(--header-height,72px) + 72px)}
.rtt-hx__eb,.rtt-hx .xn-kx__k{margin:0 0 4px!important;font:800 12px/1.3 "Nunito",sans-serif!important;letter-spacing:.12em;text-transform:uppercase;color:var(--red)!important}
.rtt-hx__h,.rtt-hx .xn-browse__h,.rtt-hx .xn-sec-h{margin:0 0 6px!important;font:600 clamp(24px,4vw,34px)/1.15 "Fraunces",Georgia,serif!important;color:var(--ink)!important}
.rtt-hx__p,.rtt-hx .xn-sec-p,.rtt-hx .xn-browse .xn-res__sub{margin:0 0 16px!important;max-width:720px;font:400 16px/1.55 "Nunito",sans-serif!important;color:#4a423c!important}
.rtt-hx__kinds{list-style:none!important;margin:0!important;padding:0!important;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.rtt-hx__kinds li{margin:0!important;padding:0!important}.rtt-hx__kinds li::before{display:none!important;content:none!important}
.rtt-hx__kind a{display:flex;flex-direction:column;gap:6px;height:100%;padding:18px 18px 16px;border-radius:18px;background:#fff;border:1px solid rgba(43,38,34,.1);color:var(--ink)!important;text-decoration:none!important;transition:border-color .15s,transform .15s,box-shadow .15s}
.rtt-hx__kind a:hover{border-color:var(--red);transform:translateY(-2px);box-shadow:0 16px 30px -24px rgba(43,38,34,.7)}
.rtt-hx__kk{font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#7a5643}.rtt-hx__kk b{margin-left:4px;padding:2px 8px;border-radius:999px;background:#fde8d4;color:#8a3b12;letter-spacing:0}
.rtt-hx__kh{margin:0!important;font:600 19px/1.25 "Fraunces",Georgia,serif!important;color:var(--ink)!important}
.rtt-hx__kp{margin:0!important;font:400 14.5px/1.5 "Nunito",sans-serif!important;color:#5a514a!important}
.rtt-hx__kgo{margin-top:auto;padding-top:4px;font:800 14px/1.2 "Nunito",sans-serif;color:var(--red)}
.rtt-hx__grp{margin:0 0 10px;border-radius:16px;background:#fff;border:1px solid rgba(43,38,34,.1)}
.rtt-hx__grp>summary{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:56px;padding:12px 18px;cursor:pointer;list-style:none;font:800 16px/1.3 "Nunito",sans-serif;color:var(--ink)}
.rtt-hx__grp>summary::-webkit-details-marker{display:none}
.rtt-hx__grp>summary::after{content:"";flex:none;width:28px;height:28px;border-radius:50%;background:#fbf8f2 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23b8443a' stroke-width='2.6' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") center/16px no-repeat;transition:transform .2s}
.rtt-hx__grp[open]>summary::after{transform:rotate(180deg)}
.rtt-hx__grp>summary .xn-grp{margin:0!important;padding:0!important;border:0!important;font:inherit!important;color:inherit!important}
.rtt-hx__grp>summary small{margin-left:auto;font:700 13px/1.2 "Nunito",sans-serif;color:var(--soft)}
.rtt-hx__grp>.xn-list,.rtt-hx__grp>.rtt-hx__in{padding:0 14px 14px!important;margin:0!important}
.rtt-hx .rtt-xn2{max-width:none!important;padding:0!important;margin:0!important}
.rtt-hx .xn-mx{border-radius:22px;overflow:hidden}
@media (max-width:560px){.rtt-hx{padding:4px 10px 18px}.rtt-hx__sec,.rtt-hx .xn-browse,.rtt-hx .rtt-xn2>section,.rtt-hx .xn-qa,.rtt-hx .xn-az,.rtt-hx .xn-kx{padding:20px 14px 14px!important;border-radius:18px!important}.rtt-hx__kinds{display:grid;grid-auto-flow:column;grid-auto-columns:82%;grid-template-columns:none;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;padding:2px 2px 10px!important;scrollbar-width:thin}.rtt-hx__kind{scroll-snap-align:start}}
</style>`;
var TR_HX_JS = `<script id="rtt-hx-js">(function(){var nav=document.querySelector(".rtt-hx__nav");if(!nav)return;var links=[].slice.call(nav.querySelectorAll("a[href^='#']"));
function on(){var y=window.scrollY+160,cur=null;links.forEach(function(a){var t=document.getElementById(a.getAttribute("href").slice(1));if(t&&t.getBoundingClientRect().top+window.scrollY<=y)cur=a;});links.forEach(function(a){a.classList.toggle("is-on",a===cur);});}
window.addEventListener("scroll",on,{passive:true});on();
document.addEventListener("click",function(e){var k=e.target.closest("[data-hx-kind]");if(k){try{if(window.gtag)window.gtag("event","hub_kind_click",{kind:k.getAttribute("data-hx-kind")});}catch(x){}var q=document.getElementById("xn-q");if(q)setTimeout(function(){try{q.focus({preventScroll:true});}catch(x){}},400);}
var n=e.target.closest(".rtt-hx__nav a");if(n)try{if(window.gtag)window.gtag("event","hub_jump",{to:n.getAttribute("href")});}catch(x){}});})();</script>`;
// regions of a list (h3.xn-grp followed by its block) become collapsible groups; the heading stays an h3 inside the summary
function trHxGroups(sectionHtml, blockRe, openFirst) {
  let i = 0;
  return sectionHtml.replace(new RegExp(`(<h3 class="xn-grp">[\\s\\S]*?<\\/h3>)(${blockRe})`, "g"), (m, h3, block) => {
    const name = h3.replace(/<[^>]+>/g, "").replace(/\s*\(.*$/, "").trim();
    const n = (block.match(/class="xn-item\b/g) || []).length || (block.match(/<details class="xn-az__c"/g) || []).length;
    const open = openFirst && name === openFirst ? " open" : "";
    i++;
    return `<details class="rtt-hx__grp"${open}><summary>${h3.replace(/<span class="xn-grp__n">[^<]*<\/span>/, "")}<small>${n} ${n === 1 ? "country" : "countries"}</small></summary>${/^<ul/.test(block) ? block : `<div class="rtt-hx__in">${block}</div>`}</details>`;
  });
}
function trKidsBelowGlobe(html, K, T) {
  if (html.includes('id="rtt-hx"')) return html;
  const a = html.indexOf('<section class="xn-browse"'); if (a < 0) return html;
  const kxEnd = (() => { const k = html.indexOf('<section class="xn-mx"', a); if (k < 0) return -1; let d = 0; for (const m of html.slice(k).matchAll(/<section\b|<\/section>/g)) { d += m[0] === "</section>" ? -1 : 1; if (!d) return k + m.index + m[0].length; } return -1; })();
  if (kxEnd < 0) return html;
  let mid = html.slice(a, kxEnd);
  // countries: each region a collapsible group (the Americas open)
  mid = mid.replace(/(<section class="xn-browse"[\s\S]*?)(?=<\/section>)/, (sec) => trHxGroups(sec, '<ul class="xn-list"[\\s\\S]*?<\\/ul>', "The Americas"));
  // A to Z: each continent a collapsible group of its countries (each country already opens on its own)
  mid = mid.replace(/(<section class="xn-az"[\s\S]*?)(<\/section>\s*<section class="xn-kx")/, (m, sec, tail) => trHxGroups(sec, '(?:<details class="xn-az__c"[\\s\\S]*?<\\/details>)+', "") + tail);
  const nav = `<nav class="rtt-hx__nav" aria-label="On this page"><a href="#by-kind">Kinds of events</a><a href="#other-countries">By country</a><a href="#xn-more-h">Plan more</a><a href="#faq">Questions</a><a href="#all-cities">Every city A to Z</a></nav>`;
  const out = html.slice(0, a) + `${TR_HX_CSS}<div class="rtt-hx" id="rtt-hx">${nav}${trKindsSection(K, T)}` + mid + `</div>` + html.slice(kxEnd);
  const b = out.lastIndexOf("</body>");
  return b > 0 ? out.slice(0, b) + TR_HX_JS + out.slice(b) : out;
}

/* ---------- the kids' events page (/christmas-events-for-kids) ---------- */
// the biggest cities with a today page: the links Google sees, before the visitor's own city replaces them
var TR_NOW_CITIES = [["New York City", "/christmas-events/new-york-ny/this-weekend"], ["Los Angeles", "/christmas-events/los-angeles-ca/this-weekend"], ["Chicago", "/christmas-events/chicago-il/this-weekend"], ["Houston", "/christmas-events/houston-tx/this-weekend"], ["Phoenix", "/christmas-events/phoenix-az/this-weekend"], ["Philadelphia", "/christmas-events/philadelphia-pa/this-weekend"], ["San Antonio", "/christmas-events/san-antonio-tx/this-weekend"], ["San Diego", "/christmas-events/san-diego-ca/this-weekend"], ["Dallas", "/christmas-events/dallas-tx/this-weekend"], ["Austin", "/christmas-events/austin-tx/this-weekend"], ["Seattle", "/christmas-events/seattle-wa/this-weekend"], ["Denver", "/christmas-events/denver-co/this-weekend"], ["Nashville", "/christmas-events/nashville-tn/this-weekend"], ["Boston", "/christmas-events/boston-ma/this-weekend"], ["Atlanta", "/christmas-events/atlanta-ga/this-weekend"], ["Miami", "/christmas-events/miami-fl/this-weekend"]];
function trKidsLayer(html, T) {
  const day = trLocal("-05:00").day, wk = trWeekend(day), c = trCounts(T.uniq, day);
  const wkL = T.uniq.filter((t) => trRunsOn(t, wk).length && !t.sold_out).sort((a, b) => (b.licensed - a.licensed) || (b.santa - a.santa));
  const block = `${TR_CSS}<section class="rtt-tr" id="rtt-tr-kids" aria-labelledby="tr-now" data-tr-near data-tr-now>
<h2 class="rtt-tr__h2" id="tr-now">Happening today <span data-tr-now-where>in the biggest cities</span></h2>
<p class="rtt-tr__lede" data-tr-now-lede>Every Christmas event on today, with times, prices and what's free, updated through the day.</p>
<ul class="rtt-tr__now" role="list" data-tr-now-list></ul>
<div class="rtt-tr__cities" data-tr-now-cities>${TR_NOW_CITIES.map(([n, u]) => `<a class="rtt-tr__chip" href="${u}">${trEsc(n)}</a>`).join("")}</div>
<h2 class="rtt-tr__h2" id="tr-live">Watch Christmas live around the world</h2>
<p class="rtt-tr__lede">Tree lightings, markets, parades and Santa, filmed this week by the people who run them. Free, on Rally's globe.</p>
<div class="rtt-tr__live" data-tr-live></div>
<a class="rtt-tr__all" href="/christmas-live-around-the-world" data-rtt-live-cta="hub_section"><span>Watch Christmas Live now</span><span aria-hidden="true">→</span></a>
<h2 class="rtt-tr__h2" id="tr-kids">Christmas trains this weekend <span data-tr-where></span></h2>
<p class="rtt-tr__lede">A Christmas train is the event most families remember. Rally checked <b>${c.trains} Christmas train rides</b> in ${new Set(T.uniq.map((t) => t.st)).size} states, and <b>${c.weekend} run this weekend</b>, ${c.licensed} of them licensed Polar Express rides across the season.</p>
<ul class="rtt-tr__list" role="list" data-tr-list>${trBkFirst(wkL).slice(0, 6).map((t) => trRow(t, day, { withState: true, when: "This weekend" })).join("")}</ul>
<a class="rtt-tr__all" href="${TR_HUB}"><span>Find Christmas train rides near me</span><span aria-hidden="true">→</span></a>
</section>`;
  let out = html;
  // right after the search results header, before the world map
  const ins = out.search(/<section class="xn-map"/);
  if (ins < 0) return null;
  out = out.slice(0, ins) + block + out.slice(ins);
  const b = out.lastIndexOf("</body>"); if (b > 0) out = out.slice(0, b) + TR_NEAR_JS.replace("rtt-tr-near-js", "rtt-tr-near-js-k") + TR_NOW_JS + TR_LIVE_JS + out.slice(b);
  return out;
}
// "Happening today near you": the visitor's own area from /christmas-events-for-kids/now.json (Cloudflare location)
var TR_NOW_JS = `<script id="rtt-tr-now-js">(function(){var r=document.querySelector("[data-tr-now]");if(!r)return;
fetch("/christmas-events-for-kids/now.json",{credentials:"omit"}).then(function(x){return x.ok?x.json():null}).then(function(j){if(!j||!j.n)return;
r.querySelector("[data-tr-now-list]").innerHTML=j.html;var w=r.querySelector("[data-tr-now-where]");if(w&&j.where)w.textContent="near "+j.where;
var l=r.querySelector("[data-tr-now-lede]");if(l&&j.lede)l.textContent=j.lede;if(j.live&&j.live.hub&&!r.querySelector("[data-tr-now-live]")){var lv=document.createElement("a");lv.className="rtt-tr__all";lv.setAttribute("data-tr-now-live","");lv.setAttribute("data-rtt-live-cta","hub_today");lv.href="/christmas-live-around-the-world?city="+encodeURIComponent(j.live.hub);lv.innerHTML="<span>Watch Christmas happen live "+(j.live.near&&j.where&&j.live.city!==j.where?"near "+j.where.replace(/[<&]/g,"")+", in ":"in ")+String(j.live.city).replace(/[<&]/g,"")+"</span><span aria-hidden='true'>→</span>";var li=r.querySelector("[data-tr-now-list]");if(li)li.parentNode.insertBefore(lv,li.nextSibling);}var c=r.querySelector("[data-tr-now-cities]");if(c&&j.cities)c.innerHTML=j.cities;
try{if(window.gtag)window.gtag("event","kids_now_shown",{n:j.n});}catch(e){}}).catch(function(){});})();</script>`;
// events on today within ~60 miles (a box of 0.9 degrees), from the events database; one query per area per 10 minutes
var TR_NOW_SQL = `SELECT pg.slug, COALESCE(pg.title, e.canonical_name) AS name, p.name AS city, substr(p.subdivision_iso, 4) AS st, p.slug AS pslug,
  p.lat, p.lng, ed.start_date, ed.end_date, ed.is_free
FROM editions ed
JOIN pages pg ON pg.event_id = ed.event_id AND pg.kind = 'event' AND pg.status = 'live' AND pg.lang = 'en-US'
JOIN events_v3 e ON e.event_id = ed.event_id
JOIN places p ON p.place_id = e.place_id
WHERE ed.season = ?1 AND ed.start_date <= ?2 AND ed.end_date >= ?2
  AND p.lat BETWEEN ?3 AND ?4 AND p.lng BETWEEN ?5 AND ?6
LIMIT 300`;
async function trNowJson(request, env, ctx, T) {
  const cf = request.cf || {}, lat = cf.latitude != null ? +cf.latitude : null, lng = cf.longitude != null ? +cf.longitude : null;
  if (lat == null || !env || !env.EVENTS_DB || (cf.country && cf.country !== "US")) return { n: 0 };
  const day = trLocal(cf.timezone === "America/Los_Angeles" ? "-08:00" : cf.timezone === "America/Denver" || cf.timezone === "America/Phoenix" ? "-07:00" : cf.timezone === "America/Chicago" ? "-06:00" : "-05:00").day;
  const gl = Math.round(lat * 2) / 2, gg = Math.round(lng * 2) / 2, key = `https://rtt-trains.internal/now/${day}/${gl}/${gg}`;
  // Dec 4 2026: Christmas Live opened on the visitor's own town (or the closest with videos), worked out per visitor
  let live = null; try { live = liveFor(await getGlobe(ctx), { lat, lng }); } catch (e) { live = null; }
  try { const hit = await caches.default.match(key); if (hit) { const j = await hit.json(); if (j && j.n) j.live = live; return j; } } catch (e) { }
  let rows = [];
  try { const r = await env.EVENTS_DB.prepare(TR_NOW_SQL).bind(TR_YEAR, day, gl - 0.9, gl + 0.9, gg - 1.1, gg + 1.1).all(); rows = r.results || []; } catch (e) { console.log("now.json", e && e.message); return { n: 0 }; }
  const me = { lat, lng };
  const seen = new Set();
  const all = rows.map((x) => ({ ...x, d: trMiles(me, x) })).filter((x) => x.d <= 60 && !seen.has(x.slug) && seen.add(x.slug));
  // one-day events first (they are what makes today special), then the nearest
  const list = [...all].sort((a, b) => ((a.start_date === a.end_date ? 0 : 1) - (b.start_date === b.end_date ? 0 : 1)) || a.d - b.d).slice(0, 8);
  const free = all.filter((x) => x.is_free).length;
  // a city links its guide only when that guide exists (places.slug is "omaha"; the guide is /christmas-events/omaha-ne)
  const cityPath = (x) => { const st = String(x.st || "").toLowerCase(), base = String(x.pslug || "").replace(/^us-[a-z]{2}\//, ""); for (const c of [base, `${base}-${st}`]) if (c && T && T.cityPages.has(c)) return c; return null; };
  const cities = [...new Map(all.map((x) => [x.city, { ...x, path: cityPath(x) }]).filter(([, x]) => x.path)).values()].sort((a, b) => a.d - b.d).slice(0, 8);
  const out = { n: list.length, where: cf.city || cf.region || "",
    lede: `${trPlural(seen.size, "Christmas event")} on today within an hour of you${free ? `, ${free} of them free` : ""}. Tap one for times and prices.`,
    html: list.map((x) => `<li><a class="rtt-tr__row" href="/christmas-events/${trEsc(x.slug)}"><span class="rtt-tr__nm">${trEsc(x.name)}</span><span class="rtt-tr__mt">${trEsc([x.city && x.st ? `${x.city}, ${x.st}` : x.city, x.d >= 5 ? `about ${Math.round(x.d / 5) * 5} miles away` : null, x.start_date === x.end_date ? "Today only" : `Through ${trDateShort(x.end_date)}`].filter(Boolean).join(" · "))}</span><span class="rtt-tr__tags"><span class="rtt-tr__tag rtt-tr__tag--ok"><span aria-hidden="true">✓ </span>Confirmed</span><span class="rtt-tr__tag rtt-tr__tag--today">On today</span>${x.is_free ? '<span class="rtt-tr__tag">Free</span>' : ""}</span><span class="rtt-tr__go" aria-hidden="true">→</span></a></li>`).join(""),
    cities: cities.map((x) => `<a class="rtt-tr__chip" href="/christmas-events/${trEsc(x.path)}">${trEsc(x.city)}</a>`).join("") };
  if (ctx) ctx.waitUntil(caches.default.put(key, new Response(JSON.stringify(out), { headers: { "cache-control": "public, max-age=600" } })).catch(() => { }));
  if (out.n) out.live = live;
  return out;
}
// the newest videos on the live globe (the rally-tg Worker's feed, the same one the globe reads)
var TR_LIVE_API = "https://rally-social.billowing-wave-c5de.workers.dev/api/live";
var TR_LIVE_JS = `<script id="rtt-tr-live-js">(function(){var box=document.querySelector("[data-tr-live]");if(!box)return;
function ago(t){var m=Math.max(1,Math.round((Date.now()-Date.parse(t))/6e4));return m<60?m+" min ago":m<1440?Math.round(m/60)+" h ago":Math.round(m/1440)+" d ago";}
function esc(x){return String(x||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
fetch("${TR_LIVE_API}",{credentials:"omit"}).then(function(x){return x.ok?x.json():null}).then(function(j){var a=(j&&j.posts)||[];
a=a.filter(function(v){return v.id&&v.thumb&&v.event}).slice(0,6);if(!a.length){box.parentNode&&box.remove();return;}
box.innerHTML=a.map(function(v){var href="/christmas-live-around-the-world"+(v.hub?"?city="+encodeURIComponent(v.hub):""); /* Dec 4 2026: every card opens Christmas Live, on the video's own town */
var fresh=(Date.now()-Date.parse(v.posted_at))<3*3600e3;
return '<a href="'+href+'" data-tr-live-go><span class="rtt-tr__lv">'+(fresh?'<b>New</b>':'')+'<img loading="lazy" referrerpolicy="no-referrer" alt="'+esc(v.event)+(v.city?", "+esc(v.city):"")+'" src="${TR_LIVE_API.replace("/api/live", "/t/")}'+encodeURIComponent(v.id)+'" onerror="this.parentNode.parentNode.remove()"></span><span>'+esc(v.event)+'</span><i>'+esc(v.city||"")+(v.posted_at?" · "+ago(v.posted_at):"")+'</i></a>';}).join("");
box.addEventListener("click",function(e){var x=e.target.closest("a[data-tr-live-go]");if(x)try{if(window.gtag)window.gtag("event","kids_live_click",{href:x.getAttribute("href")});}catch(er){}});
}).catch(function(){box.remove();});})();</script>`;
/* ---------- Watch Christmas trains live (/christmas-train-rides/live.json) ---------- */
// Videos from the live Christmas globe (rally-social) that show a Christmas train, or were filmed in a town a ride leaves
// from: each card opens that ride's page. Built at most every 15 minutes per data center.
var TR_TRAIN_WORDS = /\b(?:train|trains|railroad|railway|rail|trolley|polar express|north pole express|locomotive|steam train|caboose|choo choo|north pole express|santa express)\b/i;
async function trTrainLiveJson(T) {
  const key = `https://rtt-trains.internal/live.json?t=${Math.floor(Date.now() / 9e5)}`;
  try { const hit = await caches.default.match(key); if (hit) return await hit.json(); } catch (e) { }
  const byEv = new Map(T.uniq.filter((t) => t.event).map((t) => [t.event.split("/").pop(), t]));
  const urls = [`${TR_LIVE_API}?limit=30`, ...[...byEv.keys()].slice(0, 40).map((s) => `${TR_LIVE_API}?limit=30&slug=${encodeURIComponent(s)}`)];
  const got = await Promise.all(urls.map((u) => fetch(u, { cf: { cacheTtl: 600, cacheEverything: true } }).then((r) => r.ok ? r.json() : null).catch(() => null)));
  const seen = new Map();
  for (const j of got) for (const p of (j && j.posts) || []) if (p && p.id && p.thumb && !seen.has(p.id)) seen.set(p.id, p);
  const geo = T.uniq.filter((t) => t.lat != null);
  const out = [];
  for (const p of seen.values()) {
    const txt = `${p.event || ""} ${p.caption || ""} ${p.handle || ""}`;
    let t = p.page ? byEv.get(p.page) : null, score = t ? 3 : 0;
    if (TR_TRAIN_WORDS.test(txt)) score += 2;
    if (!t && p.lat != null) { const n = geo.map((x) => [x, trMiles({ lat: +p.lat, lng: +p.lng }, x)]).sort((a, b) => a[1] - b[1])[0]; if (n && n[1] <= 15) { t = n[0]; score += 1; } }
    if (!score) continue;
    const ride = t ? `${trShortName(t)}${t.town ? `, ${t.town.split(" to ")[0]}` : ""}` : "";
    // the video is the train: the ride's name on top; filmed in a train town: what it shows, and the ride under it
    const isTrain = !!t && score >= 2;
    out.push({ id: p.id, posted_at: p.posted_at || "", score, href: t ? t.page : p.page ? `/christmas-events/${p.page}` : "/christmas-live-around-the-world",
      title: isTrain ? ride : (p.event || ride), sub: isTrain ? (p.city || "") : t ? `Christmas train nearby: ${ride}` : (p.city || ""), alt: `${p.event || ""}${p.city ? ", " + p.city : ""}` });
  }
  out.sort((a, b) => b.score - a.score || String(b.posted_at).localeCompare(String(a.posted_at)));
  const per = new Map(), keep = out.filter((v) => { const n = (per.get(v.href) || 0) + 1; per.set(v.href, n); return n <= (v.score >= 2 ? 2 : 1); });
  const res = { posts: keep.slice(0, 8) };
  try { await caches.default.put(key, new Response(JSON.stringify(res), { headers: { "content-type": "application/json", "cache-control": "public, max-age=900" } })); } catch (e) { }
  return res;
}
var TR_TRAIN_LIVE_JS = `<script id="rtt-tr-trainlive-js">(function(){var box=document.querySelector("[data-tr-live]");if(!box)return;var wrap=box.closest("[data-tr-live-wrap]")||box;
function ago(t){var m=Math.max(1,Math.round((Date.now()-Date.parse(t))/6e4));return m<60?m+" min ago":m<1440?Math.round(m/60)+" h ago":Math.round(m/1440)+" d ago";}
function esc(x){return String(x||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
fetch(box.getAttribute("data-tr-live"),{credentials:"omit"}).then(function(x){return x.ok?x.json():null}).then(function(j){var a=(j&&j.posts)||[];
if(!a.length){wrap.remove();return;}
box.innerHTML=a.slice(0,6).map(function(v){var fresh=v.posted_at&&(Date.now()-Date.parse(v.posted_at))<3*3600e3;
return '<a href="'+esc(v.href)+'" data-tr-live-go><span class="rtt-tr__lv">'+(fresh?'<b>New</b>':'')+'<img loading="lazy" referrerpolicy="no-referrer" alt="'+esc(v.alt)+'" src="${TR_LIVE_API.replace("/api/live", "/t/")}'+encodeURIComponent(v.id)+'" onerror="this.parentNode.parentNode.remove()"></span><span>'+esc(v.title)+'</span><i>'+esc(v.sub)+(v.posted_at?" · "+ago(v.posted_at):"")+'</i></a>';}).join("");
box.addEventListener("click",function(e){var x=e.target.closest("a[data-tr-live-go]");if(x)try{if(window.gtag)window.gtag("event","train_live_click",{href:x.getAttribute("href")});}catch(er){}});
}).catch(function(){wrap.remove();});})();</script>`;



/* ---------- city pages: "Christmas trains near <city>" ---------- */
function trCityLayer(html, T, path) {
  if (html.includes('id="rtt-tr-city"')) return null;
  const near = (T.cityNear[path] || []).map(([id, d]) => [T.byId.get(id), d]).filter(([t]) => t && trDayState(t, trLocal(t.tz).day) !== "ended");
  if (!near.length) return null;
  const city = ((html.match(/<h1[^>]*>\s*Christmas Events in ([^<(]+?) for Kids/) || [])[1] || "").trim();
  if (!city) return null;
  const day = trLocal(near[0][0].tz).day;
  const block = `${TR_CSS}<section class="rtt-tr" id="rtt-tr-city" aria-labelledby="tr-city"><h2 class="rtt-tr__h2" id="tr-city">Christmas trains near ${trEsc(city)}</h2>
<ul class="rtt-tr__list" role="list">${trBkFirst(near, (x) => x[0]).map(([t, d]) => trRow(t, day, { miles: d < 5 ? null : d, withState: true })).join("")}</ul>
${(() => { const m = TR_METROS.find((x) => x.ev === path && trMetroOk(x, T)); return m ? `<a class="rtt-tr__all" href="${trMetroUrl(m)}"><span>All ${trMetroLive(m, T).length} Christmas trains near ${trEsc(trMetroTitleName(m))}, by drive time</span><span aria-hidden="true">→</span></a>` : ""; })()}<a class="rtt-tr__all rtt-tr__all--ghost" href="${trGuideUrl(near[0][0].state)}"><span>Every Christmas train in ${trEsc(trStateName(near[0][0]))}</span><span aria-hidden="true">→</span></a></section>`;
  const at = html.search(/<span class="rtt-fp__a" id="weekly-emails"|<section[^>]*id="weekly-emails"|<[a-z]+[^>]*id="weekly-emails"|<h2[^>]*id="faq"/);
  if (at < 0) return null;
  return html.slice(0, at) + block + html.slice(at);
}

/* ---------- sitemap of the pages built here ---------- */
/* Dec 13 2026 (Matt: "no index all the /this weekend pages on christmas trains please", "just from google"). The weekend
   page of every state (/christmas-train-rides/<state>/this-weekend) is one template per state, and 17 of the 50 listed no
   train that weekend: the kind of page the reconsideration request says the site no longer shows Google. They are held
   out of Google only (weekendNoGoogle in index.js adds the googlebot noindex), they leave this file, which Google reads,
   and they are listed for Bing in /sitemap-bing-events.xml. Visitors and Bing keep them; the state guides stay indexed. */
var TR_WEEKEND_PATH = /^\/christmas-train-rides\/[a-z]+(?:-[a-z]+)*\/this-weekend\/?$/;
function isTrainWeekend(path) { return TR_WEEKEND_PATH.test(path || ""); }
// the 50 state weekend pages, for the Bing list (every state has one, with or without a train that weekend)
function trWeekendPaths() {
  return Object.entries(TR_STATE_NAMES).filter(([ab]) => ab !== "DC" && ab !== "PR").map(([, n]) => trWkUrl(String(n).toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")));
}
export { isTrainWeekend, trWeekendPaths };
function trSitemap(T) {
  const day = new Date().toISOString().slice(0, 10);
  const urls = [...new Set(TR_METROS.filter((m) => trMetroOk(m, T)).map(trMetroUrl).concat(T.list.filter((t) => !t.dup_of && t.page.startsWith(TR_HUB + "/")).map((t) => t.page)))].filter((u) => !isTrainWeekend(u));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url>\n    <loc>${TR_SITE}${u}</loc>\n    <lastmod>${day}</lastmod>\n    <changefreq>daily</changefreq>\n  </url>`).join("\n")}\n</urlset>\n`;
}
function trSitemapIndex(xml) {
  if (!/<\/sitemapindex>\s*$/.test(xml) || xml.includes(TR_SITE + TR_SITEMAP + "<")) return xml;
  const day = new Date().toISOString().slice(0, 10);
  return xml.replace(/<\/sitemapindex>\s*$/, `  <sitemap>\n    <loc>${TR_SITE}${TR_SITEMAP}</loc>\n    <lastmod>${day}</lastmod>\n  </sitemap>\n</sitemapindex>\n`);
}

/* ---------- entry points (called from index.js) ---------- */
var TR_GUIDE_RE = /^\/blog\/christmas-train-ride-((?!s-by-state)[a-z-]+)\/?$/;
var TR_PAGE_RE = /^\/christmas-train-rides\/([a-z-]+)\/([a-z0-9-]+)\/?$/;
// The state guide as Squarespace serves it, for the header, menu and footer around a page built here. Same way the
// today pages fetch their city page: the visitor's browser headers but never their cookies (the result is shared).
// Dec 3 2026: the Worker's own request for the frame can fail while visitors' requests go through (Squarespace
// refusing or rate-limiting requests that come from the Worker). Every good frame is also kept in KV (RTT_ASSETS,
// tr-shell/<state>, refreshed at most hourly per isolate), and any state's frame will do: the header, menu and footer
// are the same on every guide, and trShell replaces the title, description, canonical and body.
var TR_DIAG = { at: 0, steps: [] };
var TR_SHELL_PUT = new Map(), TR_SHELL_BACKOFF = 0, TR_SHELL_MEM = new Map();
function trDiag(x) { TR_DIAG.steps.push(x); if (TR_DIAG.steps.length > 12) TR_DIAG.steps.shift(); TR_DIAG.at = Date.now(); }
async function trFetchGuide(st, request, env, ctx) {
  const hd = new Headers(); for (const k of ["user-agent", "accept", "accept-language"]) { const v = request.headers.get(k); if (v) hd.set(k, v); }
  if (!hd.get("accept")) hd.set("accept", "text/html");
  const key = `https://rtt-trains.internal/shell/${st}`, kv = env && env.RTT_ASSETS;
  // a frame this isolate already has, or a saved one under 6 hours old: no request to Squarespace at all
  const mem = TR_SHELL_MEM.get(st); if (mem && Date.now() - mem.at < 6e5) return mem.html;
  if (kv) { try { const v = await kv.getWithMetadata(`tr-shell/${st}`); if (v && v.value && v.metadata && Date.now() - v.metadata.at < 216e5 && v.value.includes('<main id="page"')) { TR_SHELL_MEM.set(st, { html: v.value, at: Date.now() }); return v.value; } } catch (e) { } }
  for (let i = 0; i < 2 && Date.now() > TR_SHELL_BACKOFF; i++) {
    try {
      const r = await fetch(new Request(new URL(trGuideUrl(st), request.url).toString(), { headers: hd }), { cf: { cacheEverything: true, cacheTtl: 300 } });
      const ct = r.headers.get("content-type") || "";
      if (r.ok && ct.includes("text/html")) {
        const html = await r.text();
        if (html.includes('<main id="page"')) {
          try { await caches.default.put(key, new Response(html, { headers: { "cache-control": "public, max-age=86400" } })); } catch (e) { }
          if (kv && Date.now() - (TR_SHELL_PUT.get(st) || 0) > 36e5) { TR_SHELL_PUT.set(st, Date.now()); const w = Promise.all([kv.put(`tr-shell/${st}`, html, { expirationTtl: 1209600, metadata: { at: Date.now() } }), kv.put("tr-shell/any", html, { expirationTtl: 1209600, metadata: { at: Date.now() } })]).catch(() => { }); if (ctx) ctx.waitUntil(w); }
          TR_SHELL_MEM.set(st, { html, at: Date.now() });
          return html;
        }
        trDiag({ st, try: i, status: r.status, ct, len: html.length, main: false });
      } else { trDiag({ st, try: i, status: r.status, ct }); if (r.status === 429) { TR_SHELL_BACKOFF = Date.now() + 6e4; break; } }
    } catch (e) { trDiag({ st, try: i, err: String(e && e.message || e).slice(0, 160) }); }
  }
  // the last good copy: this data center's cache (a day), then KV for this state, then KV for any state
  try { const hit = await caches.default.match(key); if (hit) { trDiag({ st, from: "cache" }); return await hit.text(); } } catch (e) { }
  if (kv) {
    for (const k of [st, "any"]) {
      try { const v = await kv.get(`tr-shell/${k}`); if (v && v.includes('<main id="page"')) { trDiag({ st, from: "kv:" + k }); return v; } } catch (e) { trDiag({ st, kvErr: String(e && e.message || e).slice(0, 120) }); }
    }
  }
  trDiag({ st, from: "none" });
  return null;
}
function trDiagResponse(why) { return new Response(JSON.stringify({ why, steps: TR_DIAG.steps }, null, 1), { status: 503, headers: { "content-type": "application/json", "cache-control": "no-store", "x-rtt-trains": "diag" } }); }
// Pages and files this module answers itself. Returns a Response or null.
// The page behind the popup email's booking link: GA4 hears email_link_click (ride, src), then the visitor goes on to
// the ride's FareHarbor referral link, the same one the popup button uses, so the commission still tracks. No script:
// the refresh still sends them on. A ride with nothing left to book goes to its own page; an unknown ride to the hub.
function trGoPage(t, src, head) {
  const H = { "cache-control": "no-store", "x-robots-tag": "noindex, nofollow", "referrer-policy": "no-referrer-when-downgrade" };
  if (!t) return new Response(null, { status: 302, headers: { ...H, location: TR_SITE + TR_HUB } });
  const day = trLocal(t.tz).day, cs = trCmpState(t, day)[2];
  const live = t.fhdn && t.book && t.fh_open > 0 && cs !== "sold" && cs !== "ended" && t.status !== "postponed" && t.status !== "cancelled";
  if (!live) return new Response(null, { status: 302, headers: { ...H, location: TR_SITE + (t.page || TR_HUB) + "?src=" + src } });
  const to = String(t.book), J = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Opening booking for ${trEsc(trShortName(t))}</title><meta http-equiv="refresh" content="2;url=${trEsc(to)}"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#172235;color:#fbf5ea;font:600 17px/1.5 Nunito,system-ui,sans-serif;text-align:center;padding:24px}a{color:#f2c14e}</style><script async src="https://www.googletagmanager.com/gtag/js?id=G-XZGK9M350Q"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-XZGK9M350Q",{send_page_view:false});var to=${J(to)},gone=0;function go(){if(gone)return;gone=1;location.replace(to)}gtag("event","email_link_click",{ride:${J(t.id)},src:${J(src)},transport_type:"beacon",event_callback:go,event_timeout:900});setTimeout(go,1200)</script></head><body><p>Opening the booking page for ${trEsc(trShortName(t))}.<br><a href="${trEsc(to)}">Tap here if it does not open</a></p></body></html>`;
  return new Response(head ? null : html, { headers: { ...H, "content-type": "text/html; charset=utf-8" } });
}
async function trainsRoute(request, ctx, env, deps) {
  try {
    if (request.method !== "GET" && request.method !== "HEAD") return null;
    const path = new URL(request.url).pathname.replace(/\/+$/, "") || "/";
    var diag = new URL(request.url).searchParams.get("rtt-diag") === "1";
    if (path === "/christmas-events-for-kids/now.json") { const j = await trNowJson(request, env, ctx, await getTrains(ctx, env)); return new Response(request.method === "HEAD" ? null : JSON.stringify(j), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "private, max-age=300" } }); }
    if (path === TR_HUB + "/live.json") { const T0 = await getTrains(ctx, env); if (!T0) return null; const j = await trTrainLiveJson(T0); return new Response(request.method === "HEAD" ? null : JSON.stringify(j), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=600" } }); }
    if (path === TR_PEX_AD_PATH) return await trPexAdResponse(ctx);
    // Dec 7 2026: what the FareHarbor seat check (trFhTick) last found, for the commission health check
    // (tools/trains/commission_health.mjs); counts and ages only, no prices or links
    if (path === TR_HUB + "/fh-avail.json") {
      await getTrains(ctx, env); let st = null; try { st = env && env.RTT_ASSETS ? await env.RTT_ASSETS.get(TR_FH_KEY, "json") : null; } catch (e) { }
      const now = Date.now(), rs = st && st.rides ? st.rides : {}, ids = Object.keys(rs), ages = ids.map((k) => now - rs[k].at);
      const live = Object.keys(FHDN_RIDES).filter((id) => { const t = trState.data && trState.data.trains.find((x) => x.id === id); return t && t.status !== "cancelled" && t.status !== "postponed" && (!t.end || t.end >= trLocal(t.tz).day); });
      const j = { at: st ? st.at || null : null, fhdn_rides: Object.keys(FHDN_RIDES).length, in_season: live.length, checked: ids.length,
        with_seats: ids.filter((k) => rs[k].fh > 0).length, railroad_only: ids.filter((k) => rs[k].fh === 0 && rs[k].dir > 0).length, sold_out: ids.filter((k) => rs[k].fh === 0 && rs[k].dir === 0).length,
        newest_min: ages.length ? Math.round(Math.min(...ages) / 6e4) : null, oldest_min: ages.length ? Math.round(Math.max(...ages) / 6e4) : null,
        stale: ids.filter((k) => now - rs[k].at > TR_FH_MAX).length, rides: Object.fromEntries(ids.sort().map((k) => [k, [rs[k].fh, rs[k].dir ?? null, Math.round((now - rs[k].at) / 6e4)]])) };
      return new Response(request.method === "HEAD" ? null : JSON.stringify(j), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
    }
    { const pm = TR_MEDIA_RE.exec(path); if (pm) return await trMediaFile(request, ctx, pm[1], env); }
    // /christmas-train-rides/photos/warm/<ride id>: puts that ride's photos in R2 now and says what is there
    { const wm = /^\/christmas-train-rides\/photos\/warm\/([a-z0-9-]+)$/.exec(path);
      if (wm) { const T0 = await getTrains(ctx, env); const t = T0 && T0.byId.get(wm[1]);
        if (!t) return new Response(JSON.stringify({ ride: wm[1], error: "no such ride" }), { status: 404, headers: { "content-type": "application/json", "cache-control": "no-store" } });
        return new Response(JSON.stringify(await trWarmRide(env, t)), { headers: { "content-type": "application/json", "cache-control": "no-store", "x-robots-tag": "noindex" } }); } }
    // Dec 13 2026 (Matt: an ad's other links, the main Christmas train page, the state page and the museum page, should
    // pop up the ride the ad is for, not make the visitor click around). Each campaign's final URL suffix carries
    // rtt_ride=<ride id>; TR_ADPOP_JS on those pages asks here for that ride's checking popup (trCheckPop), which is
    // empty unless the ride books through Rally's FareHarbor link and has open days.
    { const am = /^\/christmas-train-rides\/adpop\/([a-z0-9-]{2,80})\.json$/.exec(path);
      if (am) { const T1 = await getTrains(ctx, env); let t = T1 && T1.byId.get(am[1]); if (t && t.dup_of) t = T1.byId.get(t.dup_of) || t;
        let html = ""; try { html = t ? trCheckPop(t, trLocal(t.tz).day) : ""; } catch (e) { html = ""; }
        return new Response(request.method === "HEAD" ? null : JSON.stringify({ ride: am[1], html }), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=300", "x-robots-tag": "noindex" } }); } }
    // Dec 13 2026: the booking link in the popup email (trCheckPop). Counts the click in GA4 and goes on to the ride's
    // FareHarbor referral link; a ride that has sold out, ended or lost its link goes to its own page instead.
    { const gm = /^\/christmas-train-rides\/go\/([a-z0-9-]{2,80})$/.exec(path);
      if (gm) { const T2 = await getTrains(ctx, env); let t = T2 && T2.byId.get(gm[1]); if (t && t.dup_of) t = T2.byId.get(t.dup_of) || t;
        const src = (new URL(request.url).searchParams.get("src") || "email").replace(/[^a-z0-9_]/gi, "").slice(0, 30) || "email";
        return trGoPage(t, src, request.method === "HEAD"); } }
    if (path !== TR_HUB + "/near.json" && path !== TR_HUB + "/sheet.json" && path !== TR_SITEMAP && !TR_PAGE_RE.test(path) && !/^\/christmas-train-rides\/[a-z-]+$/.test(path)) return null;
    const T = await getTrains(ctx, env); if (!T) return null;
    const head = request.method === "HEAD";
    if (path === TR_HUB + "/sheet.json") return new Response(head ? null : JSON.stringify(trSheetData(T)), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=600", "x-robots-tag": "noindex", "x-rtt-trains": T.source } });
    if (path === TR_HUB + "/near.json") return new Response(head ? null : JSON.stringify(trNearJson(request, T)), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "private, max-age=600", "x-rtt-trains": T.source } });
    if (path === TR_SITEMAP) return new Response(head ? null : trSitemap(T), { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600", "x-rtt-sitemap": `train pages` } });
    // /christmas-train-rides/near/<city>: Christmas trains near a big city (Dec 3 2026); /near alone goes to the hub's city list
    { const mm = /^\/christmas-train-rides\/near(?:\/([a-z-]+))?$/.exec(path);
      if (mm) {
        if (!mm[1]) return new Response(null, { status: 301, headers: { location: TR_SITE + TR_HUB + "#tr-cities", "cache-control": "public, max-age=86400" } });
        const m = TR_METROS.find((x) => x.slug === mm[1]); if (!m || !trMetroOk(m, T)) return null;
        const ver = (env && env.CF_VERSION_METADATA && env.CF_VERSION_METADATA.id || "dev").slice(0, 10);
        const key = `https://rtt-trains.internal${path}?t=${Math.floor(Date.now() / 6e5)}&g=${T.generated}&s=${T.source}&v=${ver}`;
        try { const hit = await caches.default.match(key); if (hit) return new Response(head ? null : hit.body, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", "x-rtt-trains": "hit" } }); } catch (e) { }
        const guide = await trFetchGuide(m.st, request, env, ctx); if (!guide) return diag ? trDiagResponse("no frame") : null;
        const page = trBuyAssets(trDiet(trMetroPage(guide, m, T, deps, await trImage(env, `trains/near/${m.slug}`), await trMetroEvents(env, m, T))));
        if (!page) return diag ? trDiagResponse("no page") : null;
        ctx.waitUntil(caches.default.put(key, new Response(page, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=600" } })).catch(() => { }));
        return new Response(head ? null : page, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", "x-rtt-trains": "metro" } });
      } }
    // /christmas-train-rides/<state> (the parent the ride addresses imply) goes to the state's guide (Dec 3 2026)
    { const sm = /^\/christmas-train-rides\/([a-z-]+)$/.exec(path); if (sm && T.byState.has(sm[1])) return new Response(null, { status: 301, headers: { location: TR_SITE + trGuideUrl(sm[1]), "cache-control": "public, max-age=86400" } }); }
    const [, st, leaf] = TR_PAGE_RE.exec(path);
    const isWk = leaf === "this-weekend", t = isWk ? null : T.byPage.get(path);
    // a ride page makes sure its photos are in R2, at most once a day per ride, after the page is sent
    if (t && ctx && env && env.TR_PHOTOS && t.story && t.story.media) ctx.waitUntil((async () => { try {
      const k = new Request(`https://rtt-trains.internal/warm/${t.id}?n=${trRideMediaFiles(t).length}&d=${new Date().toISOString().slice(0, 10)}`);
      if (await caches.default.match(k)) return;
      const r = await trWarmRide(env, t);
      if (!r.missing.length) await caches.default.put(k, new Response("1", { headers: { "cache-control": "public, max-age=86400" } }));
    } catch (e) { } })());
    if (!T.byState.has(st) || (!isWk && !t)) return null;
    // the same train listed in a neighbouring state's guide (Reardan WA in Idaho, Duluth MN in North Dakota) has one page, in its home state
    if (t && t.dup_of) { const home = T.byId.get(t.dup_of); if (home && home.page && home.page !== path) return Response.redirect(TR_SITE + home.page, 301); }
    const ver = (env && env.CF_VERSION_METADATA && env.CF_VERSION_METADATA.id || "dev").slice(0, 10);
    const key = `https://rtt-trains.internal${path}?t=${Math.floor(Date.now() / 6e5)}&g=${T.generated}&s=${T.source}&v=${ver}`;
    try { const hit = await caches.default.match(key); if (hit) return new Response(head ? null : hit.body, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", "x-rtt-trains": "hit" } }); } catch (e) { }
    const guide = await trFetchGuide(st, request, env, ctx); if (!guide) return diag ? trDiagResponse("no frame") : null;
    // a ride that had an event page keeps that page's image until it has its own train image
    const img = await trImage(env, isWk ? `trains/${st}/this-weekend` : `trains/ride/${t.id}`) || (!isWk && t.event ? await trImage(env, t.event.split("/").pop()) : null) || (isWk ? null : await trImage(env, `trains/${st}`));
    const dayOut = isWk ? null : await trDayOut(env, t, T);
    const page = trDiet(isWk ? trBuyAssets(trWeekendPage(guide, st, T, deps, img)) : trRidePage(guide, t, T, trLocal(t.tz).day, deps, img, dayOut));
    if (!page) return diag ? trDiagResponse("no page") : null;
    ctx.waitUntil(caches.default.put(key, new Response(page, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=600" } })).catch(() => { }));
    return new Response(head ? null : page, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", "x-rtt-trains": isWk ? "weekend" : "ride" } });
  } catch (e) { console.log("trains route", e && e.message); trDiag({ err: String(e && e.stack || e).slice(0, 400) }); return diag ? trDiagResponse("threw") : null; }
}
// ---------- last good copy (Dec 4 2026) ----------
// A train page whose build fails (a database or cache call that throws, a request limit) falls back to the last page
// that was built well, kept in KV for two days, instead of the plain Squarespace page. Saved at most every 20 minutes
// per page per isolate.
var TR_GOOD_PUT = new Map(), trLastErr = "";
function trGoodKey(path) { return path === TR_HUB || path === "/blog/christmas-train-rides-by-state" || TR_GUIDE_RE.test(path) ? `tr-good${path}` : null; }
function trGoodPut(env, ctx, key, html) {
  if (!env || !env.RTT_ASSETS || !ctx || !html || html.length < 50000 || Date.now() - (TR_GOOD_PUT.get(key) || 0) < 12e5) return;
  TR_GOOD_PUT.set(key, Date.now());
  ctx.waitUntil(env.RTT_ASSETS.put(key, html, { expirationTtl: 172800, metadata: { at: Date.now() } }).catch(() => { }));
}
async function trGoodGet(env, key) { try { return env && env.RTT_ASSETS ? await env.RTT_ASSETS.get(key) : null; } catch (e) { return null; } }
function trErrHeader(m) { return String(m || "").replace(/[^\x20-\x7e]/g, "").slice(0, 160); }
// the whole request failed before the layer ran: the last good copy of a train page, or null
async function trGoodFallback(request, env, err) {
  try {
    if (request.method !== "GET") return null;
    const key = trGoodKey(new URL(request.url).pathname.replace(/\/+$/, "") || "/"); if (!key) return null;
    const html = await trGoodGet(env, key); if (!html) return null;
    return new Response(html, { status: 200, headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-cache", "x-rtt-fallback": "last-good", "x-rtt-err": trErrHeader(err) } });
  } catch (e) { return null; }
}
// Layers on pages Squarespace serves: the state guides, the hub, the kids' page, train event pages and city pages.
async function trainsLayer(request, res, ctx, env) {
  try {
    if (request.method !== "GET" || res.status !== 200 || !(res.headers.get("content-type") || "").includes("text/html")) return res;
    const path = new URL(request.url).pathname.replace(/\/+$/, "") || "/";
    const g = TR_GUIDE_RE.exec(path);
    const isHub = path === TR_HUB, isKids = path === "/christmas-events-for-kids", isEv = /^\/christmas-events\/[a-z0-9-]+$/.test(path);
    const isBy = path === "/blog/christmas-train-rides-by-state", isHome = path === "/" || path === "/home", isMu = /^\/museums\/[a-z0-9-]+$/.test(path);
    if (!g && !isHub && !isKids && !isEv && !isBy && !isHome && !isMu) return res;
    const T = await getTrains(ctx, env); if (!T) return res;
    const evT = isEv ? T.byPage.get(path) : null;
    const html = await res.text();
    // Dec 4 2026: Squarespace answers the Worker's own frame requests with 429; a guide a visitor just loaded is the
    // same frame, so keep it (KV, at most hourly per state per isolate) for the ride, weekend and city pages
    if (g && env && env.RTT_ASSETS && html.includes('<main id="page"') && Date.now() - (TR_SHELL_PUT.get(g[1]) || 0) > 36e5) {
      TR_SHELL_PUT.set(g[1], Date.now()); ctx.waitUntil(env.RTT_ASSETS.put(`tr-shell/${g[1]}`, html, { expirationTtl: 1209600, metadata: { at: Date.now() } }).catch(() => { }));
      if (Date.now() - (TR_SHELL_PUT.get("any") || 0) > 6e5) { TR_SHELL_PUT.set("any", Date.now()); ctx.waitUntil(env.RTT_ASSETS.put("tr-shell/any", html, { expirationTtl: 1209600, metadata: { at: Date.now() } }).catch(() => { })); }
    }
    let out = null, kind = "";
    try {
      if (isBy) { out = trDiet(trAddNextUp(trByStateLayer(html, T))); kind = "bystate"; }
      else if (isHome) { out = trHomeLayer(html, T); kind = "home"; }
      else if (isMu) { out = MUSEUM_XMAS[path] ? trMuseumXmas(html, path, T) : null; if (!out) out = trMuseumTrains(html, path, T); if (!out) out = trMuseumLayer(html, path, T, trLocal("America/Chicago").day); { const p2 = trMuseumPanel2(out || html, path, T) || trMuseumPanel(out || html, path); if (p2) out = p2; } try { const p3 = trMuseumHero(out || html, path, T); if (p3) out = p3; } catch (e) { console.log("museum hero", e && e.message); } try { const p4 = trMuseumNextStop(out || html, path, T); if (p4) out = p4; } catch (e) { console.log("museum next stop", e && e.message); } try { const b0 = out || html, p5 = trMuseumNoBook(b0); if (p5 !== b0) out = p5; } catch (e) { console.log("museum no book", e && e.message); } try { const b1 = out || html, p6 = trMuseumNoStore(b1); if (p6 !== b1) out = p6; } catch (e) { console.log("museum no store", e && e.message); } try { const b2 = out || html, p7 = trMuseumFold(b2); if (p7 !== b2) out = p7; } catch (e) { console.log("museum fold", e && e.message); } try { const b3 = out || html, p8 = trMuseumTail(b3); if (p8 !== b3) out = p8; } catch (e) { console.log("museum tail", e && e.message); } kind = out ? "museum" : ""; }
      else if (g) { out = trBuyAssets(trDiet(await trGuideLayer(html, g[1], T, env))); kind = "guide"; }
      else if (isHub) { out = trBuyAssets(trDiet(trAddNextUp(trHubLayer(html, T)))); kind = "hub"; }
      else if (isKids) { let k = html; try { k = trKidsAudience(html); } catch (e) { k = html; } try { k = trKidsNoBook(k); } catch (e) { } try { k = trKidsBelowGlobe(k, await trKindCounts(env), T); } catch (e) { console.log("below globe", e && e.message); } out = trKidsLayer(k, T) || (k !== html ? k : null); kind = "kids"; }
      else if (evT) { out = trEventLayer(html, evT, T); kind = "event"; }
      else if (isEv && T.cityNear[path] && /Christmas Events in [^<]+ for Kids/.test(html)) { out = trBuyAssets(trCityLayer(html, T, path)); kind = "city"; }
      else if (isEv && !T.cityNear[path] && !T.cityPages.has(path.split("/").pop())) { out = trBuyAssets(await trEventNearLayer(html, path, T, env)); kind = "evnear"; }
    } catch (e) { console.log("trains layer", kind, e && e.message); out = null; trLastErr = String(e && e.message || e); }
    // Dec 4 2026: a layer that fails used to send the plain Squarespace page; the last good finished page goes instead
    const tk = trGoodKey(path);
    if (out && tk) trGoodPut(env, ctx, tk, out);
    let fb = null; if (!out && tk && (g || isHub || isBy)) fb = await trGoodGet(env, tk);
    const r = new Response(out || fb || html, res);
    if (fb) { r.headers.set("x-rtt-fallback", "last-good"); r.headers.set("x-rtt-err", trErrHeader(trLastErr || "layer returned nothing")); }
    r.headers.delete("content-length");
    if (kind) r.headers.set("x-rtt-trains", out ? kind : kind + "-off");
    if (out && ctx && env && env.EVENTS_DB && (kind === "guide" || kind === "hub")) ctx.waitUntil(trSaveCounts(env, path, kind === "guide" ? T.byState.get(g[1]) : T.uniq));
    return r;
  } catch (e) { return res; }
}
// what each train page states, saved like rtt_page_counts (at most every 10 minutes per page per isolate)
async function trSaveCounts(env, page, list) {
  const k = "cnt:" + page; if (trState[k] && Date.now() - trState[k] < 6e5) return; trState[k] = Date.now();
  try { const c = trCounts(list || [], trLocal("-05:00").day); await env.EVENTS_DB.prepare("INSERT OR REPLACE INTO rtt_train_counts (page, trains, licensed, running_today, running_weekend, at) VALUES (?,?,?,?,?,datetime('now'))").bind(page, c.trains, c.licensed, c.today, c.weekend).run(); } catch (e) { }
}

/* ---------- event page -> train page (Matt, Dec 2 2026) ---------- */
// Every Christmas train has its own page under /christmas-train-rides/. A ride that also has an event page
// (/christmas-events/...) is the same ride twice: the event page 301s to the train page, and every link to it on the
// site points straight at the train page. The map comes from the ride data (event -> page), so a new ride needs no edit.
function trEventMoves(T) {
  if (!T) return null;
  if (T._evMoves) return T._evMoves;
  const m = new Map();
  for (const t of T.list || []) if (t.event && t.page && t.event !== t.page && t.page.startsWith(TR_HUB + "/")) m.set(t.event, t.page);
  T._evMoves = m;
  return m;
}
async function trEventRedirect(path, ctx, env) {
  if (!/^\/christmas-events\/[a-z0-9-]+\/?$/.test(path)) return null;
  const T = await getTrains(ctx, env); const m = trEventMoves(T);
  return m && m.get(path.replace(/\/$/, "")) || null;
}
async function trEventLinks(html, ctx, env) {
  if (!html || !html.includes("/christmas-events/")) return html;
  const T = await getTrains(ctx, env); const m = trEventMoves(T); if (!m || !m.size) return html;
  return html.replace(/(href=["']|"(?:url|item|@id|sameAs|mainEntityOfPage)"\s*:\s*")((?:https:\/\/www\.rallytakesthetrain\.com)?)(\/christmas-events\/[a-z0-9-]+)\/?(?=["'#?])/g,
    (all, a, host, p) => m.has(p) ? a + host + m.get(p) : all);
}

export { trDayOutPick, trDayOutHtml, trEventNearHtml, trRideCities, trCityName };
export { trHubSearchData as trHubSearchDataX, trHubFinderBk, trFh, trFhTick, trFhCheck, trSoldBtn, trAlertJs, trNoOutbound as trNoOutboundX, trCmpState as trCmpStateX, trRow as trRowX, trHubBookNow, trBookBtn, trBuyAssets as trBuyAssetsX, trMetroPage, trMetroEventsPick, trRideMetro, TR_METROS, trMetroUrl, trMetroOk, trMetroRides, trMetrosFor, trDriveLabel, trBearing };
export { trPexAdJs, TR_PEX_SLIDE, trCheckPop, trGoPage, trEmailBox, trShareBox, trRideHero, TR_SB_CSS, TR_MD_JS };
export { trHubSearchJs };
export { trEventRedirect, trEventLinks, trEventMoves };
export { trGoodFallback };
export { trAge, trDeps, TR_STALE_DAYS };
export { trPicker, trGate, trDiet, TR_DIET, trLede, trStoryHtml, trTeaserCard, trStateNoteHtml, trNextUp, trAddNextUp, trNoOutbound, trTrainLiveJson, trHubFaq, trKidsBelowGlobe, trKindCounts, trKidsNoBook, trKidsAudience, trStateCards, trByStateLayer, trHomeLayer, trNowJson, trainsRoute, trainsLayer, trSitemapIndex, getTrains, trIndex, trScrub, trScrubHtml, trCounts, trDayState, trWeekend, trStatus, trTitleState, trDescState, trGuideLayer, trRidePage, trWeekendPage, trEventLayer, trHubLayer, trKidsLayer, trCityLayer, trSitemap, trEvent, trLocal, trState, TR_SITEMAP_PATH };
function TR_SITEMAP_PATH() { return TR_SITEMAP; }

// Dec 6 2026 (Matt: "fix all of these" 404s): where a train address that used to work, or a near-a-city page that has
// run out of rides, should send a reader instead of a 404. Only called for a page that would otherwise be a 404.
//   /christmas-train-rides/near/<city>  fewer than TR_METRO_MIN rides left (or no such city): the state's train guide
//   /christmas-train-rides/<state>/<ride>  no such ride page: the one ride in that state whose address ends the same
//     way (same town), else the state's train guide; an unknown state goes to the train hub
async function trRescue(path, ctx, env) {
  const p = String(path || "").replace(/\/+$/, "");
  const near = /^\/christmas-train-rides\/near\/([a-z-]+)$/.exec(p);
  if (near) {
    const m = TR_METROS.find((x) => x.slug === near[1]); if (!m) return TR_HUB;
    // a city that still has enough rides is a real page that failed for a moment: no redirect, it comes back
    const T0 = await getTrains(ctx, env); if (!T0 || trMetroOk(m, T0)) return null;
    return trGuideUrl(m.st);
  }
  const rm = TR_PAGE_RE.exec(p);
  if (!rm) return null;
  const T = await getTrains(ctx, env); if (!T) return null;
  // a ride that exists is a real page that failed for a moment (its guide could not be read): no redirect
  if (T.byPage.has(p)) return null;
  const [, st, leaf] = rm;
  if (!T.byState.has(st)) return TR_HUB;
  if (leaf === "this-weekend") return trGuideUrl(st);
  const live = T.byState.get(st).filter((t) => t.page && t.page !== p && !t.dup_of && t.status !== "cancelled");
  const toks = leaf.split("-");
  for (const n of [3, 2]) {
    if (toks.length < n) continue;
    const tail = "-" + toks.slice(-n).join("-");
    const hits = live.filter((t) => t.page.endsWith(tail));
    if (hits.length === 1) return hits[0].page;
  }
  return trGuideUrl(st);
}
export { trRescue };
// Dec 8 2026: how many Christmas trains have a departure this weekend, as the hub's own FAQ counts them (trHubFaq), for the
// notification bell's card on the Christmas Live page (src/bell/index.js bellLive)
function trWeekendN(T, day) { return T && T.uniq ? T.uniq.filter((t) => trRunsOn(t, trWeekend(day)).length).length : 0; }
export { trWeekendN };
// Dec 9 2026 (the bell's cards made local): the same count within some miles of a point
function trWeekendNearN(T, day, me, mi = 100) { return T && T.uniq && me ? T.uniq.filter((t) => t.lat != null && trMiles(me, t) <= mi && trRunsOn(t, trWeekend(day)).length).length : 0; }
export { trWeekendNearN };
export { trMediaHtml, trMediaLd, trVideoLd, trSeatsHtml, trExpectHtml, trExpectLd, TR_MEDIA_RE, trGuideRideAcc, trMuseumLayer, trBuyRow };

/* Dec 7 2026 (Matt: "emphasize Christmas trains they can book and drive them there"): the Christmas trains that run
   on the given days near a city, nearest first with the licensed Polar Express rides lifted, each with its drive time,
   for the today pages (index.js wkPlus). Returns "" when none run. */
function trWeekendNearHtml(pl, T, days, o = {}) {
  if (!T || !T.uniq || !pl || pl.lat == null) return "";
  const me = { lat: +pl.lat, lng: +pl.lng }, max = o.max || 100;
  const near = T.uniq.filter((t) => t.lat != null && !t.sold_out && trRunsOn(t, days).length).map((t) => [t, trMiles(me, t)]).filter(([, d]) => d <= max)
    .sort((a, b) => (a[1] > 40) - (b[1] > 40) || (b[0].licensed - a[0].licensed) || a[1] - b[1]).slice(0, o.n || 6);
  if (!near.length) return "";
  const wd = (d) => ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][trWd(d)];
  const m = o.metro ? TR_METROS.find((x) => x.slug === o.metro) : null;
  const rows = trBkFirst(near, (x) => x[0]).map(([t, d]) => { const on = trRunsOn(t, days); return trRow(t, trLocal(t.tz).day, { when: `Runs ${on.length === days.length && on.length > 1 ? "both days" : on.map(wd).join(" and ")} · about ${trDriveLabel(d)} by car`, withState: true }); }).join("");
  return `${TR_CSS}<section class="rtt-tr" id="trains" aria-labelledby="tr-wk-near"><h2 class="rtt-tr__h2" id="tr-wk-near">Christmas trains near ${trEsc(pl.city)} this weekend</h2>
<p class="rtt-tr__lede">${(() => { let h = 0; for (const ch of String(pl.city || "")) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return ["A Christmas train is the outing most families remember.", "Nothing gets kids out of the house in December like a Christmas train.", "If the kids could pick one thing this weekend, it would probably be a train.", "A ride with Santa on board is the classic December outing for a reason."][h % 4]; })()} ${near.length === 1 ? "This ride runs" : `These ${trNum(near.length)} rides run`} this weekend within an easy drive${m ? ` of ${trEsc(m.from)}` : ""}, with times, prices and the booking page on each ride's page.</p>
<ul class="rtt-tr__list" role="list">${rows}</ul>
${m ? `<a class="rtt-tr__all" href="${trMetroUrl(m)}" data-wk-trains><span>Every Christmas train near ${trEsc(m.short)}, with drive times</span><span aria-hidden="true">→</span></a>` : ""}</section>`;
}
export { trWeekendNearHtml };
export { trMuseumXmas, trMuseumNoBook, trMuseumNoStore, trNoAmazonLd, trMuseumTrains, TR_FH_TRACK, trMuseumPanel, trMuseumHero, trMuseumNextStop, trMuseumPhoto, TR_MPHOTO_PATH, MUSEUM_HERO };
