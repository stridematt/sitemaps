/* Create Your Christmas everywhere (Dec 3 2026, Matt: "users are not really using it but I want it to be core to the
   site ... all the events they can be adding things to it, and I want the users to actually understand it").

   v1 ran only on /christmas-events/ pages (now hidden from Google), had no Add button on city cards, put an event in
   the plan that the parent never picked, and asked for "3 to finish it" without saying what the plan was for. v2:
   - the planner core is served by this Worker (PLAN_PATH, from src/plan-core.js), not a Squarespace file;
   - a small loader goes on every page (planInject, called by siteDiet) and loads the core only where it can do
     something: event cards (old and new city guides), event pages, today pages, Christmas train and Christmas Eve
     service pages (their structured data), or a parent who already has a plan (the bar follows them site-wide);
   - the old loader (Squarespace code injection, id="rtt-plan-loader") is left out of every page (SITE_DIET).
   The #1 Featured block of the old loader (paid #1 event of a city, from the organizer backend) is kept as it was.

   Dec 14 2026 (Matt: "move my christmas plan to the header menu and not load it on the page unless they click on it.
   Have the text be start my christmas plan. That way it doesnt mess with the load speed of the pages or interfere with
   the ads unless the users are actually using it"): the loader no longer loads the core because a page has events.
   The header item "Start my Christmas plan" (src/headnav.js, English pages) calls window.RTTPlanStart: it loads the core, opens the plan and sets rtt-plan-on, so the planner (Add buttons, bar) follows that parent to every
   page. It still loads by itself only for a parent who already has a plan or started one, a shared plan link
   (?plan=, #going=), /#christmas-plan links, a weekend page's own Add button, and Christmas Live (its video cards add
   to the plan). Click: plan_nav_start
   (where: row, menu, link; had_plan). Test: test/plannav.test.mjs. */
import { PLAN_CORE_JS } from "./plan-core.js";

/* Dec 29 2026 (Matt: "remove my christmas plan from the site completely. Store all the code and how it works in a pr to be
   worked on for next year"): off on every page, in every language. No loader, so no bar, no Add to my plan buttons, no
   How it works; no plan link in the header and phone menu (headnav.js); planOff() takes the Add button off the weekend and
   today pages and hides the plan row in the gift list. A plan a visitor made stays in that visitor's own browser.
   For Christmas 2027 set PLAN_ON to true. Everything about it: backups/christmas-plan-2026/README.md. */
export const PLAN_ON = false;
const PLAN_OFF_CSS = '<style id="rtt-plan0">#rgs-dr .ls .plr{display:none!important}</style>';
function planOff(html, p) {
  let out = html;
  if (out.includes('id="rtt-plan2"')) out = out.replace(/<script\b[^>]*id="rtt-plan2"[^>]*>[\s\S]*?<\/script>/g, "");
  if (out.includes("data-wk-plan=")) out = out.replace(/<button\b[^>]*\sdata-wk-plan="[^"]*"[^>]*>(?:(?!<\/button>)[\s\S])*<\/button>/g, "");
  if (out.includes("saved to their Rally plans or ")) out = out.replaceAll("saved to their Rally plans or ", "");
  const b = out.includes('id="rtt-plan0"') || !/^\/(best-christmas-gifts-for-kids|gift-guides)(\/|$)/.test(p) ? -1 : out.lastIndexOf("</body>");
  return b < 0 ? out : out.slice(0, b) + PLAN_OFF_CSS + out.slice(b);
}

function fnv(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); }
export const PLAN_VER = fnv(PLAN_CORE_JS);
export const PLAN_PATH = "/rtt/plan/rtt-plan-core-" + PLAN_VER + ".js";   // "rtt-plan-core" in the name: the today pages' wake() looks for it

/* the core file: the current version under any rtt-plan-core-<v>.js name, so a page cached with an older name still
   works; only the exact current name is cached for a year */
export function planAsset(pathname, method, on = PLAN_ON) {
  if (!/^\/rtt\/plan\/rtt-plan-core-[a-z0-9]+\.js$/.test(pathname)) return null;
  // a page a browser kept from before asks for the planner: an empty file
  if (!on) return new Response(method === "HEAD" ? null : "/* off */", { headers: { "content-type": "text/javascript; charset=utf-8", "x-content-type-options": "nosniff", "cache-control": "public, max-age=300" } });
  const exact = pathname === PLAN_PATH;
  return new Response(method === "HEAD" ? null : PLAN_CORE_JS, { headers: {
    "content-type": "text/javascript; charset=utf-8", "x-content-type-options": "nosniff", "access-control-allow-origin": "*",
    "cache-control": exact ? "public, max-age=31536000, immutable" : "public, max-age=300", "x-rtt-plan": PLAN_VER } });
}

// pages whose events come from their structured data: Christmas trains (every language) and Christmas Eve services
export const PLAN_LD_PATHS = "^/(christmas-train-rides|santa-trains|weihnachtszuege|adventzuege|trains-de-noel|treni-di-natale|christmas-eve-services|christmas-eve-reihai-japan|gottesdienste-heiligabend-deutschland|misa-de-nochebuena-mexico|pasterka-wigilia-polska|slujbe-de-craciun-romania|misa-del-gallo-espana|messes-de-noel|missa-do-galo-brasil|messe-vigilia-di-natale-italia)(/|$)";

const SQ = "https://static1.squarespace.com/static/6219161966192064132104f7/t/";
const I18N = {
  da: "6afc2d64217aac5ceb9a56a9/1794911588205/rtt-plan-lang6-da.js", de: "6afc2d68e82b2258722decf8/1794911592405/rtt-plan-lang6-de.js",
  el: "6afc2d6c217aac5ceb9a5766/1794911596366/rtt-plan-lang6-el.js", es: "6afc2d7a8ab8b133f25a3c32/1794911610922/rtt-plan-lang6-es.js",
  fi: "6afc2d7e217aac5ceb9a582a/1794911614984/rtt-plan-lang6-fi.js", fr: "6afc2d833ab81351ca49d63f/1794911619111/rtt-plan-lang6-fr.js",
  hu: "6afc2d870a6c6c71a392252c/1794911623226/rtt-plan-lang6-hu.js", it: "6afc2d988ab8b133f25a4010/1794911640596/rtt-plan-lang6-it.js",
  ja: "6afc2d9c6f88a86414c29990/1794911644817/rtt-plan-lang6-ja.js", ko: "6afc2da08ab8b133f25a4099/1794911648928/rtt-plan-lang6-ko.js",
  nb: "6afc2da5f0d7fa52a62af388/1794911653096/rtt-plan-lang6-nb.js", nl: "6afc2db44d3ae00a516031ec/1794911668696/rtt-plan-lang6-nl.js",
  pl: "6afc2db87ab73a557da0214d/1794911672810/rtt-plan-lang6-pl.js", pt: "6afc2dbc0123fb094fd151d5/1794911676957/rtt-plan-lang6-pt.js",
  sv: "6afc2dc0763d8f4388c9dfe7/1794911680934/rtt-plan-lang6-sv.js"
};
const FEATURED_API = "https://script.google.com/macros/s/AKfycbxeb_h_2dpb0QZ8tfB0yszdTXEhLXdWM8-cXatxqKzEKLtC0elvmkWU5WSZD4Hf5rOcIg/exec";
const FEAT_LBL = { en: "Featured", da: "Fremhævet", de: "Hervorgehoben", el: "Προβεβλημένο", es: "Destacado", fi: "Nostettu", fr: "En vedette", hu: "Kiemelt",
  it: "In evidenza", ja: "注目", ko: "주목 행사", nb: "Fremhevet", nl: "Uitgelicht", pl: "Wyróżnione", pt: "Destaque", sv: "Utvalt" };

// ES5 on purpose: it runs on every page in every browser. Must not contain any SITE_DIET signature (siteDiet reruns
// over pages that already carry it).
/* Dec 18 2026 (Matt: "we need to speed this up ... remove my christmas plan integration from crhsitmas live"): the plan
   does not load on Christmas Live at all, not even for a visitor who has a plan (it used to be forced on there for
   everyone). No plan bar, no "My plan" pill or "Add to plan" in the player; the player has Search events instead
   (src/livesearch.js). The plan is unchanged on every other page, and a plan made earlier is still there. */
export const PLAN_LOADER = `<script data-cfasync="false" id="rtt-plan2">(function(){
if(window.__rttPlan2)return;window.__rttPlan2=1;
if(/^\\/christmas-live-around-the-world\\/?$/.test(location.pathname))return;
var CFG=window.RTT_PLAN_CONFIG=window.RTT_PLAN_CONFIG||{},SQ=${JSON.stringify(SQ)},I=${JSON.stringify(I18N)},k;
CFG.email=false;CFG.ldPaths=${JSON.stringify(PLAN_LD_PATHS)};CFG.i18n=CFG.i18n||{};for(k in I)CFG.i18n[k]=SQ+I[k];CFG.featured=CFG.featured||{};
var CORE=${JSON.stringify(PLAN_PATH)},FK="rtt-plan-feat",DK="rtt-plan-feat-added",ON="rtt-plan-on",started=false;
function ls(n,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(n)||"null");localStorage.setItem(n,JSON.stringify(v));}catch(e){return null;}}
function has(){
var p=ls("rtt-plan-v1");if(p&&p.items){for(var x in p.items)return 1;}
if(ls(ON))return 1;
if(/(?:^|; )rtt-plan-c=/.test(document.cookie)||/[?&#](plan|going)=/.test(location.search+location.hash))return 1;
return 0;}
var CITY=location.pathname.replace(/\\/+$/,"").split("/").pop();
function addFeatured(){
var f=CFG.featured[CITY];if(!f)return;
var a=document.querySelector('a[data-rtt-evp="'+f.replace(/[^a-z0-9-]/g,"")+'"]'),sec=a&&a.closest("section[data-cal]");if(!sec)return;
var done=ls(DK)||[];if(done.indexOf(f)>=0)return;
var p=ls("rtt-plan-v1");
if(p&&p.items&&!p.items[f]){var cal;try{cal=JSON.parse(sec.getAttribute("data-cal"));}catch(e){return;}if(!cal||!cal.n||!cal.d)return;
p.items[f]={k:f,n:cal.n,l:cal.l||"",m:cal.m||"",d:cal.d,c:CITY,f:/\\bfree\\b/.test(sec.getAttribute("data-xf-fl")||"")?1:0,ty:sec.getAttribute("data-xf-ty")||"",p:null,t:Date.now(),s:1};p.seeded=1;ls("rtt-plan-v1",p);}
done.push(f);ls(DK,done.slice(-50));
try{window.gtag&&window.gtag("event","plan_featured_added",{event_slug:f,city:CITY});}catch(e){}}
var LBL=${JSON.stringify(FEAT_LBL)};
function label(){var keys={},c;for(c in CFG.featured)keys[CFG.featured[c]]=1;if(!Object.keys(keys).length)return;
var t=LBL[(document.documentElement.lang||"en").slice(0,2).toLowerCase()]||LBL.en;
var tag=function(){[].forEach.call(document.querySelectorAll("a.rpl-nm[data-rpl-go]"),function(a){if(!keys[a.getAttribute("data-rpl-go")]||(a.previousElementSibling&&a.previousElementSibling.className==="rpl-feat"))return;
var s=document.createElement("span");s.className="rpl-feat";s.textContent=t;s.style.cssText="display:inline-block;margin:0 0 4px 6px;padding:2px 10px;border-radius:999px;background:#172235;color:#fff;font-size:12px;font-weight:800;letter-spacing:.02em";a.parentNode.insertBefore(s,a);});};
var q=0;tag();try{new MutationObserver(function(){if(!q){q=1;setTimeout(function(){q=0;tag();},50);}}).observe(document.body,{childList:true,subtree:true});}catch(e){}}
function start(){if(started)return;started=true;try{addFeatured();}catch(e){}
if(!document.querySelector('script[src*="rtt-plan-core"]')){var s=document.createElement("script");s.src=CORE;s.defer=true;document.head.appendChild(s);}
try{label();}catch(e){}}
function boot(now){
if(now||!document.querySelector("section.rtt-pe-ride[data-cal]"))return start();
var c=ls(FK);if(c&&c.f&&typeof c.f==="object"){CFG.featured=c.f;if(Date.now()-c.t<18e5)return start();}
setTimeout(start,3500);
try{fetch(${JSON.stringify(FEATURED_API)},{method:"POST",body:'{"action":"plan_featured"}',credentials:"omit"}).then(function(r){return r.json();}).then(function(r){
if(r&&r.ok&&r.f&&typeof r.f==="object"){if(!started)CFG.featured=r.f;ls(FK,{t:Date.now(),f:r.f});}start();},start);}catch(e){start();}}
function opened(){var n=0;(function t(){var R=window.RallyPlan;if(R&&R.open&&document.querySelector(".rpl-bar")){try{R.open();}catch(e){}return;}if(++n<80)setTimeout(t,150);})();}
function begin(where){ls(ON,1);try{window.gtag&&window.gtag("event","plan_nav_start",{where:where,had_plan:items()?1:0,page_path:location.pathname});}catch(e){}
var H=".header-",b=document.body&&document.body.classList.contains("header--menu-open")&&(document.querySelector(H+"display-mobile "+H+"burger-btn")||document.querySelector(H+"burger-btn"));if(b)b.click();
boot(true);opened();}
function items(){var p=ls("rtt-plan-v1"),n=0;if(p&&p.items)for(var x in p.items)n++;return n;}
window.RTTPlanStart=begin;   // the header item (src/headnav.js) calls it
function go(){
if(window.__rttPlanWant){window.__rttPlanWant=0;return begin(window.__rttPlanWantWhere||"row");}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-wk-plan]");if(b&&!started){ls(ON,1);boot(true);}});
if(location.hash==="#christmas-plan"){try{history.replaceState(null,"",location.pathname+location.search);}catch(e){}return begin("link");}
if(has())boot(false);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();</script>`;

/* Dec 12 2026 (Matt: "hide my Christmas plan on all train pages"): no planner on Christmas train pages, in any
   language: the hub, state guides, weekend pages, ride pages and the European and UK train pages. No "Add to my
   plan" button, no plan bar (not even for a parent who already has a plan), so the ride's own sticky "Get tickets"
   bar sits alone at the bottom of the phone screen. Event pages for rides (/christmas-events/<ride>) keep it. */
export const PLAN_OFF_PATHS = /^\/(christmas-train-rides|santa-trains|weihnachtszuege|adventzuege|trains-de-noel|treni-di-natale)(\/|$)|^\/blog\/christmas-train-rides?(-|\/|$)/;

/* every page gets the loader at the end of its body, once; never the shop, account or ad-free pass pages */
export function planInject(html, path, on = PLAN_ON) {
  if (!html) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/";
  if (!on) return planOff(html, p);
  if (html.includes('id="rtt-plan2"')) return html;
  if (/^\/(config|cart|checkout|commerce|account|ad-free|s|api|static)(\/|$)/.test(p)) return html;
  if (PLAN_OFF_PATHS.test(p)) return html;
  const b = html.lastIndexOf("</body>");
  if (b < 0) return html;
  return html.slice(0, b) + PLAN_LOADER + html.slice(b);
}

/* Dec 4 2026: one event as a plan item, straight from the events database (about 300 bytes; an event page is about 1 MB).
   The Christmas Live video card reads it for every video it shows, so Add to plan is instant and the card can say when
   the event is on and how far away it is.  GET /rtt/plan/ev.json?s=<event page slug>
   { k, n, l, c, f, d: [[day, start, end, last day]], ll: [lat, lng] }  404 when the page is not a live event page. */
export const PLAN_EV_PATH = "/rtt/plan/ev.json";
const PLAN_EV_SQL = `SELECT pg.slug AS slug, COALESCE(pd.real_name, pg.title, e.canonical_name) AS name, pd.city_slug AS cs,
  COALESCE(pd.locality, p.name) AS town, COALESCE(pd.venue, v.name) AS venue, COALESCE(v.lat, p.lat) AS lat, COALESCE(v.lng, p.lng) AS lng,
  COALESCE(ed.start_date, pd.first_date) AS s, COALESCE(ed.end_date, pd.end_date) AS e, COALESCE(ed.is_free, pd.is_free) AS free, ed.edition_id AS ed
FROM pages pg
LEFT JOIN events_v3 e ON e.event_id = pg.event_id
LEFT JOIN page_detail pd ON pd.slug = pg.slug
LEFT JOIN places p ON p.place_id = e.place_id
LEFT JOIN venues v ON v.venue_id = e.venue_id
LEFT JOIN editions ed ON ed.event_id = pg.event_id AND ed.season = ?2 AND ed.status != 'cancelled'
WHERE pg.slug = ?1 AND pg.kind = 'event' AND pg.status = 'live' LIMIT 1`;
const PLAN_OCC_SQL = `SELECT date, start_time AS st, end_time AS en FROM occurrences WHERE edition_id = ?1 AND date >= ?2 ORDER BY date, start_time LIMIT 60`;
const hm = (t) => (/^\d{1,2}:\d{2}/.test(t || "") ? String(t).padStart(5, "0").slice(0, 5) : "");
export function planEvItem(row, occ, today) {
  if (!row || !row.name) return null;
  const d = [], seen = new Set();
  for (const o of occ || []) {
    if (!o.date || seen.has(o.date)) continue; seen.add(o.date);
    d.push([o.date, hm(o.st), hm(o.en), ""]);
  }
  if (!d.length && row.s) {
    const s = String(row.s).slice(0, 10), e = String(row.e || "").slice(0, 10);
    if ((e || s) >= today) d.push([s < today && e > s ? today : s, "", "", e > s ? e : ""]);
  }
  const it = { k: row.slug, n: String(row.name).slice(0, 140), l: [row.venue, row.town].filter(Boolean).join(", "), c: row.cs || "", f: row.free ? 1 : 0, d };
  if (row.lat != null && row.lng != null) it.ll = [Math.round(row.lat * 1000) / 1000, Math.round(row.lng * 1000) / 1000];
  return it;
}
export async function planEvJson(url, env, ctx, now) {
  const slug = (url.searchParams.get("s") || "").toLowerCase();
  const hdr = { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*", "x-content-type-options": "nosniff" };
  if (!/^[a-z0-9-]{3,200}$/.test(slug) || !env || !env.EVENTS_DB) return new Response('{"ok":0}', { status: 404, headers: hdr });
  const key = new Request("https://rtt-plan-ev.internal/" + slug);
  const cache = typeof caches !== "undefined" ? caches.default : null;
  try { const hit = cache && await cache.match(key); if (hit) return new Response(hit.body, hit); } catch (e) { }
  const t = now || new Date(), today = t.toISOString().slice(0, 10), season = t.getUTCMonth() < 6 ? t.getUTCFullYear() - 1 : t.getUTCFullYear();
  let item = null;
  try {
    const row = await env.EVENTS_DB.prepare(PLAN_EV_SQL).bind(slug, season).first();
    const occ = row && row.ed ? (await env.EVENTS_DB.prepare(PLAN_OCC_SQL).bind(row.ed, today).all()).results : [];
    item = planEvItem(row, occ, today);
  } catch (e) { console.log("plan ev", e && e.message); return new Response('{"ok":0}', { status: 503, headers: Object.assign({ "cache-control": "no-store" }, hdr) }); }
  const res = new Response(JSON.stringify(item ? Object.assign({ ok: 1 }, item) : { ok: 0 }), { status: item ? 200 : 404, headers: Object.assign({ "cache-control": "public, max-age=600" }, hdr) });
  try { if (cache && ctx && ctx.waitUntil) ctx.waitUntil(cache.put(key, res.clone())); } catch (e) { }
  return res;
}
