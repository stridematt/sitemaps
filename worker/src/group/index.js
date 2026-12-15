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
import { GROUP_JS } from "./client.js";
export { GROUP_JS };
function fnv(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
export const GROUP_API = "/rtt/group/";
export const GROUP_JS_PREFIX = "/rtt/group.";
export const GROUP_JS_PATH = GROUP_JS_PREFIX + fnv(GROUP_JS) + ".js";

/* ---------- the page side: a tiny loader in <head> on event pages and guides ---------- */
// The pages the "Invite a friend" bar shares: event pages and city, region and state guides.
const PAGE_RE = /^\/(?:christmas-events\/[a-z0-9-]+|[a-z]+(?:-[a-z]+)*-events\/(?:[a-z0-9-]+\/)?best-christmas-activities)$/;
export const isGroupPage = (p) => PAGE_RE.test(String(p || "").replace(/\/+$/, ""));
// A landing (#inv= in the address) loads the script at once and hides the old card from the first paint; any other visit
// loads it after the page has finished, for the share sheet and for alerts.
export const GROUP_LOADER = `<script id="rtt-grp0" data-rtt-inline>(function(){try{var d=document,w=window,h=location.hash||"";if(w.top!==w)return;var land=/(^|[#&])(inv|grp)=/.test(h);if(land){d.documentElement.classList.add("rgi-land");var c=d.createElement("style");c.textContent=".rgi-land .riw{display:none!important}";d.head.appendChild(c)}var go=function(){if(w.__rgi0)return;w.__rgi0=1;var s=d.createElement("script");s.src="${GROUP_JS_PATH}";s.async=!0;d.head.appendChild(s)};if(land)d.readyState!="loading"?go():d.addEventListener("DOMContentLoaded",go);else{var l=function(){setTimeout(go,1200)};d.readyState=="complete"?l():w.addEventListener("load",l)}}catch(e){}})();</script>`;
export function groupInject(html, path) {
  if (!html || html.includes('id="rtt-grp0"') || !isGroupPage(path)) return html;
  const h = html.indexOf("</head>");
  return h < 0 ? html : html.slice(0, h) + GROUP_LOADER + html.slice(h);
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
