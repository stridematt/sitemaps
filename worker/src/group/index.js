/* Invite groups (Dec 15 2026, Matt: "the experience when someone opens the link that was sent to them needs to be
   optimized. It just says I'm in. I would like for this to be truly viral. The next step is to add I'm in and I want to
   invite someone else so it opens the share again and also has all the people in the group that agreed to come").

   Before: a link from the "Invite a friend" bar (…#inv=Matt) opened a small card, "Matt invited you", with "I'm in! Tell
   Matt", which only opened a text back to Matt. Nobody else saw who was coming, and the friend had no reason to pass it on.

   Now a link is a group. The sender's browser makes a group id when they share (&g=<id> after #inv=Name) and tells us
   (claim). The friend who opens it sees the event, who invited them and everyone who is in so far, types a first name
   and taps "I'm in"; then "Invite someone else" shares the same group onward with the names in the message ("Matt,
   Sarah and I are going to ..."), "Tell Matt" texts the sender as before, and "Add to calendar" saves the date. The
   list updates live while the card is open, and everyone in the group gets "Sarah is in" in the bell on their next visit.

   Matt's choices (Dec 15): first names and a count ("Matt, Sarah and 2 others are in"); the server lives in this Worker
   (D1 rally-offers, tables in worker/offers/invite_groups.sql); extras: notify the inviter, add to calendar, live updates.

   Privacy: a first name (one word, letters only, 20 characters), the page and times. No email, phone, IP or location. A
   random device id made in the browser lets one phone change its own name and see alerts for its own groups. The card
   says that only first names are shown to people who have the link. Links shared where the id could not be added (an app
   the browser opened by itself) still work: the group is found by the page and the sender's name, within 30 days.

   Paths (all under /rtt/, which the site-wide route already sends here; never cached):
     GET  /rtt/group/g?path=&from=&g=&dev=    the group as the card shows it (creates it if the link is new)
     POST /rtt/group/claim {g,path,name,title,dev}   the sender's browser, when they share
     POST /rtt/group/join  {g,path,from,name,title,dev}   "I'm in"
     GET  /rtt/group/mine?dev=&since=          who joined my groups since I last looked (for the bell) */
import { GROUP_JS as CLIENT } from "./client.js";
import { TR_NIGHT_SCENE } from "../trains-night.js";
// Dec 15 2026 (Matt: "make the train rally on the train from christmas eve express so the design matches"): the engine in
// the How it works walkthrough is the same drawing as the night scene at the top of the pages (Rally in his Santa hat at
// the window of the red engine). It is cut out of TR_NIGHT_SCENE here, so the two can never drift apart: the first car,
// without its smoke, lamp beam and glow, with the wheel picture carried along.
export function rallyEngineSvg(scene = TR_NIGHT_SCENE) {
  const i = scene.indexOf('<g class="xn-car"'); if (i < 0) return "";
  let depth = 0, j = -1; const re = /<g\b|<\/g>/g; re.lastIndex = i;
  for (let m; (m = re.exec(scene));) { depth += m[0] === "<g" ? 1 : -1; if (!depth) { j = m.index + m[0].length; break; } }
  if (j < 0) return "";
  const car = scene.slice(i, j), inner = car.slice(car.indexOf(">") + 1, -4)
    .replace(/<circle class="xn-puff[^>]*\/>/g, "").replace(/<[a-z]+ [^>]*url\(#xn-(?:beam|halo)\)[^>]*\/>/g, "")
    .replace(/href="#xn-wheel" class="xn-wheel"/g, 'href="#rgh-wheel"');
  const wheel = (/<image id="xn-wheel"[^>]*\/>/.exec(scene) || [""])[0].replace('id="xn-wheel"', 'id="rgh-wheel"');
  if (!wheel || /url\(#/.test(inner)) return "";
  return `<svg class="rgh-train" viewBox="-29 -61 66 62" aria-hidden="true" focusable="false"><defs>${wheel}</defs>${inner}</svg>`;
}
const ENGINE = rallyEngineSvg();
// the simple engine drawn for the first version stays as the fallback if the scene ever changes shape
export const GROUP_JS = ENGINE ? CLIENT.replace(/var TRAIN = '[^']*';/, () => "var TRAIN = " + JSON.stringify(ENGINE).replace(/<\//g, "<\\/") + ";") : CLIENT;
function fnv(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
export const GROUP_API = "/rtt/group/";
export const GROUP_JS_PREFIX = "/rtt/group.";
export const GROUP_JS_PATH = GROUP_JS_PREFIX + fnv(GROUP_JS) + ".js";

/* ---------- the page side: a tiny loader in <head> on every page the bar shares ---------- */
// Pages with groups ("I'm in", who is coming): event pages, city, region and state guides, Christmas train ride pages
// (Dec 15 2026) and the experiences page.
const PAGE_RE = /^\/(?:christmas-events\/[a-z0-9-]+|[a-z]+(?:-[a-z]+)*-events\/(?:[a-z0-9-]+\/)?best-christmas-activities|christmas-train-rides\/[a-z0-9-]+\/[a-z0-9-]+|experiences)$/;
export const isGroupPage = (p) => PAGE_RE.test(String(p || "").replace(/\/+$/, ""));
// Gift guides get the script too, for the bar's words, "How this works" and their own landing card, but no group.
const GIFT_RE = /^\/gift-guides\/[a-z0-9-]+$/;
// Dec 17 2026 (Matt: "add the share to /christmas-live-around-the-world and have it be the same share and get 20% off
// and how it works but share christmas live with family"): the footer script does not put its bar on Christmas Live, so
// the invite script builds the same bar and a share sheet there itself (liveBar() in client.js). No group, like gift guides.
export const LIVE_PATH = "/christmas-live-around-the-world";
export function kindOf(p) {
  const s = String(p || "").replace(/\/+$/, "");
  if (GIFT_RE.test(s)) return "gift";
  if (s === LIVE_PATH) return "live";
  if (!isGroupPage(s)) return "";
  if (/^\/christmas-train-rides\//.test(s)) return "train";
  if (s === "/experiences") return "exp";
  return /^\/christmas-events\//.test(s) ? "event" : "guide";
}
// Dec 15 2026 (Matt: "customize it for the gift guides so it says send this gift guide to a friend. and for experiences
// send experience to friend and for train send train to friend"). The bar comes from Squarespace's footer; the loader
// relabels it (and the sheet it opens, and the phone's in-page invite card) as soon as it appears, so there is no flash.
export const KIND_WORDS = {
  gift: { bar: "Send this gift guide to a friend", go: "Send", h: "Send this gift guide to a friend", p: "Know someone shopping for little ones this year? Send them this guide and pick gifts together." },
  train: { bar: "Send this train to a friend", go: "Send", h: "Send this train to a friend", p: "Christmas trains sell out. Send this ride to someone you would love to bring along, and see who is in." },
  exp: { bar: "Send this experience to a friend", go: "Send", h: "Send this experience to a friend", p: "Send this to someone you would love to book a Christmas outing with, and see who is in." },
};
const RELABEL = `var fix=function(){var r=d.querySelector(".rib"),t,g,s,h,pp,v;if(r){t=r.querySelector(".rib__t");if(t&&t.textContent!==K.bar){t.textContent=K.bar;r.setAttribute("aria-label",K.bar)}g=r.querySelector(".rib__go");if(g&&g.getAttribute("aria-label")!==K.bar){g.setAttribute("aria-label",K.bar);s=g.querySelector("span");if(s)s.textContent=K.go}}h=d.querySelector(".ris__h");if(h&&h.textContent!==K.h){h.textContent=K.h;pp=h.parentNode&&h.parentNode.querySelector(".ris__p");if(pp)pp.textContent=K.p}v=d.querySelector(".rhub-inv");if(v&&v.getAttribute("aria-label")!==K.bar){v.setAttribute("aria-label",K.bar);t=v.querySelector(".t");if(t)t.textContent=K.bar;s=v.querySelector("button span");if(s)s.textContent=K.go}};`;
// Dec 15 2026 (Matt: "i want them to be able click see how this works on mobile", then "i want the how it works to be in
// the actual sticky tab so they can click or tap there too"): a "? How it works" line inside the sticky bar, under its
// words, on every page that has the bar. The bar's words and this line share one column; the words still open the share
// sheet and this line opens How it works. Its tap area reaches below the line so a thumb finds it easily.
// Dec 15 2026 (Matt: "make it better for tapping"): a filled 28px pill with a ? and an arrow, 13px words, a tap area
// about 46px tall and 26px wider than the pill, a press state, and no text selection on a long press.
// Dec 16 2026 (Matt: "add a reward if they share. next to how it works say get the premium version of this site when you
// share ... make them want to click on the sticky cta"): a gold "Share, get 20% off the Christmas Event Lifetime Pass" pill ("Share, get 20% off" on phones; 20% off, not free, since Dec 16) beside How it works, with
// a slow shine. It opens the share sheet; once they have shared it reads "Your pass code" and reopens the reward.
const TAB_CSS = ".rib .rgh-col{flex:1 1 0%;min-width:0;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:4px}.rib .rgh-col>.rib__tx{flex:none;width:100%}.rgh-tab{position:relative;display:inline-flex;align-items:center;gap:6px;height:28px;margin:0;padding:0 10px 0 4px;border:1.5px solid #e3b95a;border-radius:999px;background:#fbe7c6;color:#7a0c1e;font:800 13px/1 Nunito,system-ui,-apple-system,sans-serif;letter-spacing:.01em;cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;-webkit-user-select:none;user-select:none;white-space:nowrap;box-shadow:0 1px 0 rgba(122,12,30,.12);transition:transform .08s ease,background .12s ease}.rgh-tab:before{content:'';position:absolute;left:-10px;right:-16px;top:-6px;bottom:-12px;border-radius:14px}.rgh-tab i{display:inline-flex;align-items:center;justify-content:center;flex:none;width:20px;height:20px;border-radius:50%;background:#7a0c1e;color:#fff;font:900 12.5px/1 Nunito,system-ui,sans-serif;font-style:normal}.rgh-tab:active{transform:scale(.95);background:#f5d49a}.rgh-tab:focus-visible{outline:3px solid #c8102e;outline-offset:2px}@media (hover:hover){.rgh-tab:hover{background:#f8dcab}}.rgh-pills{display:flex;flex-wrap:wrap;align-items:center;gap:6px;max-width:100%}.rgr-tab{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:6px;height:28px;margin:0;padding:0 11px 0 5px;border:1.5px solid #b8860b;border-radius:999px;background:linear-gradient(180deg,#ffe08a,#f2c14e);color:#3d2a00;font:900 13px/1 Nunito,system-ui,-apple-system,sans-serif;cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;-webkit-user-select:none;user-select:none;white-space:nowrap;box-shadow:0 1px 0 rgba(122,12,30,.18),0 0 0 0 rgba(242,193,78,.7);animation:rgr-pulse 2.6s ease-out 1.5s 4}.rgr-tab:before{content:'';position:absolute;left:-10px;right:-10px;top:-6px;bottom:-12px}.rgr-tab:after{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);animation:rgr-shine 3.2s ease-in-out 1s infinite;pointer-events:none}.rgr-tab i{flex:none;width:20px;height:20px;border-radius:50%;background:#7a0c1e url(data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27%23ffe08a%27%20stroke-width=%272.2%27%20stroke-linejoin=%27round%27%3E%3Crect%20x=%274%27%20y=%2710%27%20width=%2716%27%20height=%2710%27%20rx=%271.5%27/%3E%3Cpath%20d=%27M3%207h18v3H3zM12%207v13M12%207c-1.5-3.5-5-3.5-5-1.5S10%207%2012%207zm0%200c1.5-3.5%205-3.5%205-1.5S14%207%2012%207z%27/%3E%3C/svg%3E) center/13px no-repeat}.rgr-tab.is-won{background:#fffdf7;animation:none}.rgr-tab.is-won:after{display:none}.rgr-tab:active{transform:scale(.95)}.rgr-tab:focus-visible{outline:3px solid #c8102e;outline-offset:2px}@keyframes rgr-shine{0%,55%{left:-60%}85%,100%{left:130%}}@keyframes rgr-pulse{0%{box-shadow:0 1px 0 rgba(122,12,30,.18),0 0 0 0 rgba(242,193,78,.75)}70%,100%{box-shadow:0 1px 0 rgba(122,12,30,.18),0 0 0 9px rgba(242,193,78,0)}}@media (prefers-reduced-motion:reduce){.rgr-tab,.rgr-tab:after{animation:none}.rgr-tab:after{display:none}}.rgr-tab u{text-decoration:none}@media (max-width:759px){.rgh-pills{flex-wrap:nowrap;width:100%}.rgh-pills .rgh-tab{flex:none;width:30px;padding:0;justify-content:center}.rgh-pills .rgh-tab span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.rgr-tab{min-width:0;font-size:12.5px}.rgr-tab span{overflow:hidden;text-overflow:ellipsis}}@media (max-width:759px){.rgr-tab u{display:none}}@media (max-width:374px){.rgr-tab{height:26px;font-size:12px;padding-right:9px}}@media (max-width:374px){.rib .rgh-col .rib__t{font-size:13px!important;line-height:1.15!important}.rgh-tab{height:26px;font-size:12.5px}}@media (prefers-reduced-motion:reduce){.rgh-tab{transition:none}.rgh-tab:active{transform:none}}@media print{.rgh-tab{display:none}}";
const TAB = `var tab=function(){var r=d.querySelector(".rib");if(!r||r.querySelector(".rgh-tab"))return;var tx=r.querySelector(".rib__tx");if(!tx||!tx.parentNode)return;if(!d.getElementById("rgh-tab-css")){var c=d.createElement("style");c.id="rgh-tab-css";c.textContent=${JSON.stringify(TAB_CSS)};d.head.appendChild(c)}var col=d.createElement("span");col.className="rgh-col";tx.parentNode.insertBefore(col,tx);col.appendChild(tx);var b=d.createElement("button");b.type="button";b.className="rgh-tab";b.setAttribute("aria-label","How inviting works");b.innerHTML='<i aria-hidden="true">?</i><span>How it works</span>';b.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();if(w.rttInviteHelp)w.rttInviteHelp("bar");else{w.__rghWant=1;go()}});var row=d.createElement("span");row.className="rgh-pills";row.appendChild(b);var won=0;try{won=!!localStorage.getItem("rgr-won")}catch(e){}var g=d.createElement("button");g.type="button";g.className="rgr-tab"+(won?" is-won":"");g.setAttribute("aria-label",won?"Your pass code":"Share and get 20% off the Christmas Event Lifetime Pass");g.innerHTML='<i aria-hidden="true"></i><span>'+(won?"Your pass code":'Share, get 20% off<u> the Christmas Event Lifetime Pass</u>')+"</span>";g.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();if(w.rttInviteReward)w.rttInviteReward("bar");else{w.__rgrWant=1;go()}});row.appendChild(g);col.appendChild(row);if(d.readyState=="complete")go()};`;
// A landing (#inv= in the address) loads the script at once and hides the old card from the first paint; any other visit
// loads it after the page has finished, for the share sheet, "How this works" and alerts.
export function groupLoader(kind) {
  const k = KIND_WORDS[kind];
  return `<script id="rtt-grp0" data-rtt-inline data-kind="${kind || "event"}">(function(){try{var d=document,w=window,h=location.hash||"";if(w.top!==w)return;var go=function(){if(w.__rgi0)return;w.__rgi0=1;var s=d.createElement("script");s.src="${GROUP_JS_PATH}";s.async=!0;d.head.appendChild(s)};${k ? "var K=" + JSON.stringify(k) + ";" + RELABEL : "var fix=function(){};"}${TAB}var all=function(){fix();tab()};var st=function(){all();try{new MutationObserver(all).observe(d.body,{childList:true,subtree:true,characterData:true})}catch(e){}};d.body?st():d.addEventListener("DOMContentLoaded",st);var land=/(^|[#&])(inv|grp)=/.test(h);if(land){d.documentElement.classList.add("rgi-land");var c=d.createElement("style");c.textContent=".rgi-land .riw{display:none!important}";d.head.appendChild(c)}if(land)d.readyState!="loading"?go():d.addEventListener("DOMContentLoaded",go);else{var l=function(){setTimeout(go,1200)};d.readyState=="complete"?l():w.addEventListener("load",l)}}catch(e){}})();</script>`;
}
export const GROUP_LOADER = groupLoader("event");
export const GROUP_LIVE_OFF = true;
// Dec 18 2026 (Matt, with Mediavine live: "this is broken can you fix it so it sits right above this ad"): on a computer
// the footer script lifts the bar by the height of Mediavine's #fixed_container_bottom, which is a 400px see-through box
// around a 90px ad, so the bar floated in the middle of the page. This small script, on every page, measures what is
// really showing at the bottom (the ad strip itself, Google's anchor, the My Christmas plan bar) and sits the bar 10px
// above it; a stylesheet rule with !important wins over the footer script's inline style. Phones are left to the mobile
// hub, which finds ads by hit testing.
// Dec 21 2026: the class it puts on <html> is rtt-grp-up. It was "rgd", which is also the name of a full-screen overlay in
// rally-social's embed.js (.rgd{position:fixed;overflow:hidden;pointer-events:none}, on event pages with the live strip), so
// once the bottom ad showed, the whole page was fixed in place: no scrolling and no clicks on computers.
export const BAR_PLACE = `<script id="rtt-grp-pl" data-rtt-inline>(function(){try{var d=document,w=window,H=d.documentElement;if(w.top!==w||w.__rgpl)return;w.__rgpl=1;var mq=w.matchMedia("(min-width:760px)");
var top=function(e,near){var c=w.getComputedStyle(e),x=e.getBoundingClientRect();return c.display!=="none"&&c.visibility!=="hidden"&&(c.opacity===""||+c.opacity>.05)&&x.height>20&&x.top<w.innerHeight&&x.bottom>w.innerHeight-near?x.top:0};
var css=0,last="",run=function(){var r=d.querySelector(".rib");if(!r||!mq.matches){if(last){H.classList.remove("rtt-grp-up");last=""}return}
var t=w.innerHeight,box=d.getElementById("fixed_container_bottom"),a=d.querySelectorAll('.adhesion_wrapper,[id^="adhesion_"][id$="_wrapper"],ins.adsbygoogle[data-anchor-status="displayed"]'),i,v;
for(i=0;i<a.length;i++){v=top(a[i],8);if(v&&v<t)t=v}a=d.querySelectorAll(".rpl-bar");for(i=0;i<a.length;i++){v=top(a[i],260);if(v&&v<t)t=v}
var lift=Math.round(w.innerHeight-t);if(!lift&&!box){if(last){H.classList.remove("rtt-grp-up");last=""}return}
if(!css){css=1;var s=d.createElement("style");s.id="rtt-grp-pl-css";s.textContent="@media (min-width:760px){html.rtt-grp-up .rib{bottom:var(--rgd-b)!important}}";d.head.appendChild(s)}
v=(lift+(lift?10:16))+"px";if(v!==last){last=v;H.style.setProperty("--rgd-b",v);H.classList.add("rtt-grp-up")}};
var go=function(){run();setInterval(run,800);w.addEventListener("resize",run)};d.readyState==="loading"?d.addEventListener("DOMContentLoaded",go):go()}catch(e){}})();</script>`;
export function groupInject(html, path) {
  if (!html) return html;
  const h = html.indexOf("</head>"); if (h < 0) return html;
  const kind = kindOf(path), place = html.includes('id="rtt-grp-pl"') ? "" : BAR_PLACE;
  // Dec 18 2026: Christmas Live no longer shows the share bar (Matt: "turn ... share with afmily ... off this page
  // only", src/livecalm.js), and the bar was the only way into this script there (Christmas Live has no landing card),
  // so its 117 KB is not loaded on that page any more. GROUP_LIVE_OFF = false brings the script back.
  const loader = kind && !(GROUP_LIVE_OFF && kind === "live") && !html.includes('id="rtt-grp0"') ? groupLoader(kind) : "";
  return place || loader ? html.slice(0, h) + place + loader + html.slice(h) : html;
}
export function groupAsset(pathname, method) {
  return new Response(method === "HEAD" ? null : GROUP_JS, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": pathname === GROUP_JS_PATH ? "public, max-age=31536000, immutable" : "public, max-age=600", "x-robots-tag": "noindex" } });
}

/* ---------- cleaning what people type ---------- */
const BAD = new Set(["ass", "arse", "asshole", "bitch", "cock", "cunt", "dick", "fag", "fuck", "fucker", "nazi", "nigger", "nigga", "penis", "piss", "porn", "pussy", "rape", "sex", "sexy", "shit", "slut", "tits", "twat", "vagina", "whore", "hitler", "kill", "die", "dead"]);
export function cleanName(s) {
  let t = String(s || "").normalize("NFC").replace(/[\u200b-\u200f\u2060\ufeff]/g, "").trim();
  t = (t.split(/[\s,.;:!?/\\()\[\]{}<>"@#$%^&*+=|~`_0-9]+/u).filter(Boolean)[0] || "");
  t = t.replace(/[^\p{L}'’-]/gu, "").replace(/^['’-]+|['’-]+$/g, "").slice(0, 20);
  if (!t || BAD.has(t.toLowerCase()) || /(.)\1{3,}/u.test(t)) return "";
  return t.charAt(0).toLocaleUpperCase() + t.slice(1);
}
export const cleanTitle = (s) => String(s || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, 120);
const okG = (g) => /^[a-z0-9]{8,16}$/.test(String(g || ""));
const okDev = (d) => /^[a-z0-9]{12,32}$/.test(String(d || ""));
export const okPath = (p) => isGroupPage(p);
const ourPage = (request) => { const o = request.headers.get("origin") || request.headers.get("referer") || ""; return /^https:\/\/(www\.)?rallytakesthetrain\.com(\/|$)/.test(o); };
const reply = (status, body) => new Response(body ? JSON.stringify(body) : null, { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
async function bodyJson(request, max) { const t = await request.text(); if (!t || t.length > max) return null; try { const j = JSON.parse(t); return j && typeof j === "object" ? j : null; } catch (e) { return null; } }
async function sha(s) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].slice(0, 8).map((x) => x.toString(16).padStart(2, "0")).join(""); }
export function newG() { const a = new Uint8Array(10); crypto.getRandomValues(a); return [...a].map((x) => "abcdefghijkmnpqrstuvwxyz23456789"[x % 32]).join(""); }

export const GROUP_MAX = 60;          // people in one group
export const JOIN_MAX_HOUR = 20;      // joins from one network in an hour
const SOFT_DAYS = 30;

/* ---------- storage ---------- */
async function findGroup(db, g) { return g ? await db.prepare(`SELECT g, path, title, owner_name, created, members FROM invite_groups WHERE g = ?1`).bind(g).first() : null; }
async function softGroup(db, path, from) {
  if (!from) return null;
  return await db.prepare(`SELECT g, path, title, owner_name, created, members FROM invite_groups WHERE path = ?1 AND owner_name = ?2 AND created >= strftime('%Y-%m-%dT%H:%M:%SZ','now','-${SOFT_DAYS} days') ORDER BY created DESC LIMIT 1`).bind(path, from).first();
}
async function ensureGroup(db, { g, path, from, title, dev }) {
  let row = okG(g) ? await findGroup(db, g) : await softGroup(db, path, from);
  if (row && row.path !== path) row = null;          // an id from another page never joins this one
  if (row) return row;
  const id = okG(g) ? g : newG();
  await db.prepare(`INSERT OR IGNORE INTO invite_groups (g, path, title, owner_name, owner_dev) VALUES (?1, ?2, ?3, ?4, ?5)`).bind(id, path, title || null, from || null, okDev(dev) ? dev : null).run();
  return await findGroup(db, id);
}
async function members(db, g) {
  const r = await db.prepare(`SELECT dev, name, via, joined FROM invite_members WHERE g = ?1 ORDER BY joined LIMIT ${GROUP_MAX}`).bind(g).all();
  return (r && r.results) || [];
}
// The card's view of a group: the sender first (they are in), then everyone who joined, oldest first. "me" marks this
// device's own row; device ids never leave the server.
export function view(row, list, dev) {
  const out = [], seen = new Set();
  if (row.owner_name) { out.push({ n: row.owner_name, host: 1 }); seen.add(row.owner_name.toLowerCase()); }
  let mine = null;
  for (const m of list) {
    const me = dev && m.dev === dev;
    if (me) mine = m.name;
    const k = (m.name || "").toLowerCase();
    if (!me && k && seen.has(k) && k === (row.owner_name || "").toLowerCase()) continue;   // the sender who joined their own link
    out.push(me ? { n: m.name, me: 1 } : { n: m.name || "" });
  }
  return { ok: 1, g: row.g, title: row.title || "", from: row.owner_name || "", n: out.length, people: out, mine };
}

/* ---------- the API ---------- */
export async function groupApi(request, env, ctx) {
  const u = new URL(request.url), op = u.pathname.slice(GROUP_API.length), db = env && env.OFFERS_DB;
  if (!ourPage(request)) return reply(403, { ok: 0 });
  if (!db) return reply(503, { ok: 0 });
  try {
    if (op === "g" && request.method === "GET") {
      const path = u.searchParams.get("path") || "", from = cleanName(u.searchParams.get("from")), g = u.searchParams.get("g") || "", dev = u.searchParams.get("dev") || "";
      if (!okPath(path)) return reply(400, { ok: 0, error: "path" });
      const row = await ensureGroup(db, { g, path, from, title: cleanTitle(u.searchParams.get("title")) });
      if (!row) return reply(404, { ok: 0 });
      return reply(200, view(row, await members(db, row.g), okDev(dev) ? dev : null));
    }
    if (op === "claim" && request.method === "POST") {
      const j = await bodyJson(request, 1200); if (!j) return reply(400, { ok: 0 });
      const path = String(j.path || ""), name = cleanName(j.name), dev = String(j.dev || "");
      if (!okG(j.g) || !okPath(path) || !okDev(dev)) return reply(400, { ok: 0 });
      const row = await findGroup(db, j.g);
      if (!row) await db.prepare(`INSERT OR IGNORE INTO invite_groups (g, path, title, owner_name, owner_dev) VALUES (?1, ?2, ?3, ?4, ?5)`).bind(j.g, path, cleanTitle(j.title) || null, name || null, dev).run();
      else if (row.path !== path) return reply(409, { ok: 0 });
      return reply(200, { ok: 1, g: j.g });
    }
    if (op === "join" && request.method === "POST") {
      const j = await bodyJson(request, 1500); if (!j) return reply(400, { ok: 0 });
      const path = String(j.path || ""), dev = String(j.dev || ""), name = cleanName(j.name), from = cleanName(j.from);
      if (!okPath(path) || !okDev(dev)) return reply(400, { ok: 0, error: "bad" });
      if (j.name && !name) return reply(400, { ok: 0, error: "name" });
      const row = await ensureGroup(db, { g: j.g, path, from, title: cleanTitle(j.title) });
      if (!row) return reply(404, { ok: 0 });
      const list = await members(db, row.g), had = list.find((m) => m.dev === dev);
      if (!had) {
        if (list.length >= GROUP_MAX) return reply(409, { ok: 0, error: "full" });
        const ip = await sha((request.headers.get("cf-connecting-ip") || "") + "|rtt-grp");
        const c = await db.prepare(`SELECT COUNT(*) AS n FROM invite_members WHERE ip_hash = ?1 AND joined >= strftime('%Y-%m-%dT%H:%M:%SZ','now','-1 hour')`).bind(ip).first();
        if (c && c.n >= JOIN_MAX_HOUR) return reply(429, { ok: 0, error: "many" });
        await db.batch([
          db.prepare(`INSERT INTO invite_members (g, dev, name, via, ip_hash) VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT(g, dev) DO UPDATE SET name = excluded.name`).bind(row.g, dev, name || "", from || null, ip),
          db.prepare(`UPDATE invite_groups SET members = (SELECT COUNT(*) FROM invite_members WHERE g = ?1) WHERE g = ?1`).bind(row.g)]);
      } else if (name && name !== had.name) {
        await db.prepare(`UPDATE invite_members SET name = ?3 WHERE g = ?1 AND dev = ?2`).bind(row.g, dev, name).run();
      }
      return reply(200, view(row, await members(db, row.g), dev));
    }
    if (op === "mine" && request.method === "GET") {
      const dev = u.searchParams.get("dev") || "", since = u.searchParams.get("since") || "";
      if (!okDev(dev)) return reply(400, { ok: 0 });
      const s = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(since) ? since : new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 19) + "Z";
      const r = await db.prepare(`SELECT m.g, m.name, m.joined, gr.path, gr.title FROM invite_members m JOIN invite_groups gr ON gr.g = m.g
        WHERE m.joined > ?2 AND m.dev <> ?1 AND (gr.owner_dev = ?1 OR m.g IN (SELECT g FROM invite_members WHERE dev = ?1))
        ORDER BY m.joined DESC LIMIT 10`).bind(dev, s).all();
      return reply(200, { ok: 1, now: new Date().toISOString().slice(0, 19) + "Z", joins: ((r && r.results) || []).map((x) => ({ g: x.g, n: x.name || "", t: x.joined, path: x.path, title: x.title || "" })) });
    }
  } catch (e) {
    console.log("group", op, e && e.message);
    return reply(503, { ok: 0 });
  }
  return reply(404, { ok: 0 });
}
