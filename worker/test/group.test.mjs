// Invite groups (src/group/). Run: node test/group.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { JSDOM, VirtualConsole } from "jsdom";
const quiet = () => { const v = new VirtualConsole(); v.on("jsdomError", (e) => { if (!/Not implemented/.test(e.message)) console.error(e); }); return v; };
import { GROUP_JS, GROUP_JS_PATH, GROUP_LOADER, groupInject, groupApi, groupAsset, cleanName, isGroupPage, view, GROUP_MAX, JOIN_MAX_HOUR } from "../src/group/index.js";

const SITE = "https://www.rallytakesthetrain.com";
const EV = "/christmas-events/jungle-bells-at-the-san-diego-zoo-ca";
const GUIDE = "/california-events/san-diego/best-christmas-activities";

// D1 on Node's own SQLite, with the tables from worker/offers/invite_groups.sql
function d1() {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("../offers/invite_groups.sql", import.meta.url), "utf8"));
  const stmt = (sql) => ({ sql, args: [], bind(...a) { this.args = a; return this; },
    async first() { return db.prepare(sql).get(...this.args) || null; },
    async all() { return { results: db.prepare(sql).all(...this.args) }; },
    async run() { db.prepare(sql).run(...this.args); return { success: true }; } });
  return { raw: db, prepare: stmt, async batch(list) { for (const s of list) await s.run(); return []; } };
}
const env = { OFFERS_DB: d1() };
let ipN = 0;
const req = (path, body, opts = {}) => new Request(SITE + path, { method: body ? "POST" : "GET", body: body ? JSON.stringify(body) : undefined,
  headers: { origin: opts.origin === undefined ? SITE : opts.origin, "content-type": "application/json", "cf-connecting-ip": opts.ip || "203.0.113." + (++ipN % 200) } });
const call = async (path, body, opts) => { const r = await groupApi(req(path, body, opts), env); return { status: r.status, j: r.status === 204 ? null : await r.json(), r }; };
const DEV = { matt: "mattdevice00000001", sarah: "sarahdevice0000001", jess: "jessdevice00000001", tom: "tomdevice000000001" };

// pages
{
  assert.ok(isGroupPage(EV) && isGroupPage(GUIDE) && isGroupPage("/texas-events/best-christmas-activities"), "event pages and guides");
  for (const p of ["/", "/our-story", "/christmas-events-for-kids", "/christmas-events/jungle-bells/x", "/experiences", "/gift-guides/best-christmas-gifts-for-5-year-olds"]) assert.ok(!isGroupPage(p), "not " + p);
  const page = `<html><head><title>x</title></head><body>x</body></html>`;
  const a = groupInject(page, EV);
  assert.ok(a.includes('id="rtt-grp0"') && a.indexOf('id="rtt-grp0"') < a.indexOf("</head>"), "loader in head");
  assert.equal(groupInject(a, EV), a, "once");
  assert.equal(groupInject(page, "/our-story"), page, "only on event pages and guides");
  assert.ok(GROUP_LOADER.includes(GROUP_JS_PATH), "loader points at the script");
  assert.ok(/\.rgi-land \.riw\{display:none!important\}/.test(GROUP_LOADER), "the old card is hidden from the first paint on a landing");
  const r = groupAsset(GROUP_JS_PATH, "GET");
  assert.equal(r.headers.get("cache-control"), "public, max-age=31536000, immutable");
  assert.equal(groupAsset("/rtt/group.old.js", "GET").headers.get("cache-control"), "public, max-age=600", "an older name gets today's script briefly");
  new Function(GROUP_JS);
  assert.ok(!/[–—]|magical/i.test(GROUP_JS), "voice: no dashes, never magical");
  assert.ok(GROUP_JS.length < 40000, "small: " + GROUP_JS.length);
  console.log("ok pages and script", GROUP_JS.length);
}

// names
{
  assert.equal(cleanName("sarah"), "Sarah");
  assert.equal(cleanName("  Mary Ann "), "Mary");
  assert.equal(cleanName("José"), "José");
  assert.equal(cleanName("O'Neil"), "O'Neil");
  assert.equal(cleanName("Matt2"), "Matt");
  assert.equal(cleanName("<b>x</b>"), "B");
  assert.equal(cleanName("shit"), "");
  assert.equal(cleanName("aaaaaa"), "");
  assert.equal(cleanName("abcdefghijklmnopqrstuvwxyz"), "Abcdefghijklmnopqrst");
  assert.equal(cleanName(""), "");
  console.log("ok names");
}

// the API
{
  // only from the site's own pages
  assert.equal((await call(`/rtt/group/g?path=${EV}&from=Matt`, null, { origin: "https://evil.example" })).status, 403);
  assert.equal((await call(`/rtt/group/g?path=/our-story&from=Matt`)).status, 400, "only event pages and guides");

  // the sender shares: claim
  const g = "abcdefghjk";
  let x = await call("/rtt/group/claim", { g, path: EV, name: "matt", title: "Jungle Bells at the San Diego Zoo", dev: DEV.matt });
  assert.equal(x.status, 200);
  assert.equal((await call("/rtt/group/claim", { g, path: GUIDE, name: "matt", dev: DEV.matt })).status, 409, "an id belongs to one page");

  // the friend opens the link: Matt is in
  x = await call(`/rtt/group/g?path=${EV}&from=Matt&g=${g}&dev=${DEV.sarah}`);
  assert.equal(x.j.g, g); assert.equal(x.j.from, "Matt"); assert.equal(x.j.title, "Jungle Bells at the San Diego Zoo");
  assert.deepEqual(x.j.people, [{ n: "Matt", host: 1 }]); assert.equal(x.j.mine, null);

  // Sarah is in
  x = await call("/rtt/group/join", { g, path: EV, from: "Matt", name: "sarah", dev: DEV.sarah });
  assert.equal(x.status, 200); assert.equal(x.j.mine, "Sarah");
  assert.deepEqual(x.j.people, [{ n: "Matt", host: 1 }, { n: "Sarah", me: 1 }]);
  assert.ok(!JSON.stringify(x.j).includes("device"), "device ids never leave the server");
  // again from the same phone: no second row; a new name replaces the old one
  x = await call("/rtt/group/join", { g, path: EV, from: "Matt", name: "Sara", dev: DEV.sarah });
  assert.equal(x.j.n, 2); assert.equal(x.j.mine, "Sara");
  // a bad name is refused, an empty one is fine ("A friend" on the card)
  assert.equal((await call("/rtt/group/join", { g, path: EV, from: "Matt", name: "shit", dev: DEV.tom })).status, 400);
  x = await call("/rtt/group/join", { g, path: EV, from: "Sara", name: "", dev: DEV.jess });
  assert.equal(x.j.n, 3); assert.deepEqual(x.j.people[2], { n: "", me: 1 });
  // others see names, not "me"
  x = await call(`/rtt/group/g?path=${EV}&g=${g}&dev=${DEV.matt}`);
  assert.deepEqual(x.j.people, [{ n: "Matt", host: 1 }, { n: "Sara" }, { n: "" }]);

  // alerts: Matt (the sender) and Sara (a member) hear about the others; nobody hears about themselves
  let m = await call(`/rtt/group/mine?dev=${DEV.matt}`);
  assert.deepEqual(m.j.joins.map((j) => j.n).sort(), ["", "Sara"]);
  assert.equal(m.j.joins[0].path, EV); assert.equal(m.j.joins[0].g, g);
  m = await call(`/rtt/group/mine?dev=${DEV.sarah}`);
  assert.deepEqual(m.j.joins.map((j) => j.n), [""], "Sara hears about the friend after her, not about herself");
  m = await call(`/rtt/group/mine?dev=${DEV.tom}`);
  assert.deepEqual(m.j.joins, [], "a stranger hears nothing");
  m = await call(`/rtt/group/mine?dev=${DEV.matt}&since=2999-01-01T00:00:00Z`);
  assert.deepEqual(m.j.joins, [], "only since the last look");

  // a link whose id could not be added (#inv=Matt only): the group is found by the page and the name
  x = await call(`/rtt/group/g?path=${EV}&from=Matt&dev=${DEV.tom}`);
  assert.equal(x.j.g, g, "same group by page and sender's name");
  // a new sender's plain link starts a new group
  x = await call(`/rtt/group/g?path=${EV}&from=Kelsey&dev=${DEV.tom}`);
  assert.notEqual(x.j.g, g); assert.ok(/^[a-z0-9]{10}$/.test(x.j.g)); assert.deepEqual(x.j.people, [{ n: "Kelsey", host: 1 }]);
  console.log("ok api");
}

// limits
{
  const g = "limitgroup1";
  await call("/rtt/group/claim", { g, path: GUIDE, name: "Ann", dev: "anndevice000000001" });
  let last;
  for (let i = 0; i < JOIN_MAX_HOUR + 2; i++) last = await call("/rtt/group/join", { g, path: GUIDE, from: "Ann", name: "Bo", dev: "busy" + String(i).padStart(14, "0") }, { ip: "198.51.100.7" });
  assert.equal(last.status, 429, "one network cannot fill a group");
  const g2 = "fullgroup12";
  await call("/rtt/group/claim", { g: g2, path: GUIDE, name: "Ann", dev: "anndevice000000001" });
  for (let i = 0; i < GROUP_MAX; i++) await call("/rtt/group/join", { g: g2, path: GUIDE, from: "Ann", name: "Kid", dev: "full" + String(i).padStart(14, "0") });
  assert.equal((await call("/rtt/group/join", { g: g2, path: GUIDE, from: "Ann", name: "Late", dev: "latecomer00000001" })).status, 409, "a group holds " + GROUP_MAX);
  console.log("ok limits");
}

// the card in a browser
{
  const dom = new JSDOM(`<!doctype html><html><head><script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "Event", name: "Jungle Bells", startDate: "2026-12-19", endDate: "2027-01-03", location: { "@type": "Place", name: "San Diego Zoo", address: { streetAddress: "2920 Zoo Dr", addressLocality: "San Diego", addressRegion: "CA" } } }] })}</script></head><body><h1>Jungle Bells at the San Diego Zoo 2026</h1><div class="riw on">old</div></body></html>`,
    { url: SITE + EV + "#inv=Matt&g=cardgroup1", runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
  const W = dom.window, calls = [];
  const people = [{ n: "Matt", host: 1 }];
  W.fetch = async (u, o) => {
    calls.push([u, o && o.body ? JSON.parse(o.body) : null]);
    if (u.startsWith("/rtt/group/join")) { const b = JSON.parse(o.body); people.push({ n: b.name, me: 1 }); return { json: async () => ({ ok: 1, g: b.g, title: "Jungle Bells", from: "Matt", n: people.length, people: people.slice(), mine: b.name }) }; }
    if (u.startsWith("/rtt/group/g")) return { json: async () => ({ ok: 1, g: "cardgroup1", title: "Jungle Bells", from: "Matt", n: people.length, people: people.filter((p) => !p.me).concat(people.filter((p) => p.me)), mine: people.find((p) => p.me) ? people.find((p) => p.me).n : null }) };
    return { json: async () => ({ ok: 1, joins: [], now: "2026-12-15T00:00:00Z" }) };
  };
  W.gtag = (...a) => calls.push(["ga", a[1]]);
  W.eval(GROUP_JS);
  await new Promise((r) => setTimeout(r, 50));
  const c = W.document.querySelector(".rgi__c");
  assert.ok(c, "the card opens on a landing");
  assert.equal(c.getAttribute("role"), "dialog");
  assert.match(c.querySelector(".rgi__h").textContent, /^Matt invited you to Jungle Bells at the San Diego Zoo$/);
  assert.match(c.querySelector(".rgi__m").textContent, /Dec 19 to Jan 3 · San Diego Zoo/);
  assert.match(c.querySelector(".rgi__gt").textContent, /Matt is in/);
  assert.ok(calls.some(([u]) => u.startsWith("/rtt/group/g?path=" + encodeURIComponent(EV) + "&g=cardgroup1&from=Matt")), "asks for the group");
  // I'm in
  c.querySelector("#rgi-name").value = "sarah";
  c.querySelector(".rgi__f").dispatchEvent(new W.Event("submit", { cancelable: true }));
  await new Promise((r) => setTimeout(r, 50));
  const c2 = W.document.querySelector(".rgi__c");
  assert.match(c2.querySelector(".rgi__h").textContent, /You’re in, Sarah/);
  assert.match(c2.querySelector(".rgi__gt").textContent, /Matt and you are in\./);
  assert.ok(c2.querySelector('[data-a="invite"]') && c2.querySelector('[data-a="tell"]') && c2.querySelector('[data-a="cal"]'), "invite someone else, tell Matt, add to calendar");
  assert.match(c2.querySelector('[data-a="gcal"]').getAttribute("href"), /dates=20261219\/20261220/);
  assert.ok(calls.some(([n, a]) => n === "ga" && a === "invite_join"));
  const joinBody = calls.find(([u]) => u.startsWith("/rtt/group/join"))[1];
  assert.equal(joinBody.name, "Sarah"); assert.equal(joinBody.from, "Matt"); assert.equal(joinBody.path, EV); assert.ok(/^[a-z0-9]{20}$/.test(joinBody.dev));
  // invite someone else on a phone: the phone's share sheet, with the group in the message and the same group in the link
  let shared = null;
  W.navigator.share = async (o) => { shared = o; };
  W.matchMedia = () => ({ matches: true });
  c2.querySelector('[data-a="invite"]').click();
  await new Promise((r) => setTimeout(r, 20));
  assert.ok(shared, "the phone's share sheet opens");
  assert.match(shared.text, /^Matt and I are going to Jungle Bells at the San Diego Zoo \(Dec 19 to Jan 3\)\. Want to come with us\?/);
  assert.match(shared.url, /utm_campaign=invite_group&utm_content=event#inv=Sarah&g=cardgroup1$/);
  // Escape closes it
  W.document.querySelector(".rgi").dispatchEvent(new W.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  assert.equal(W.document.querySelector(".rgi"), null, "Escape closes");
  console.log("ok card");
}

// no group service (the tables not loaded yet): the page keeps its old card
{
  const dom = new JSDOM(`<!doctype html><html class="rgi-land"><head></head><body><h1>Lights</h1><div class="riw on">old</div></body></html>`,
    { url: SITE + EV + "#inv=Matt", runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
  const W = dom.window;
  W.fetch = async () => ({ json: async () => ({ ok: 0 }) });
  W.eval(GROUP_JS);
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(W.document.querySelector(".rgi"), null, "no new card");
  assert.ok(!W.document.documentElement.classList.contains("rgi-land"), "the old card shows again");
  console.log("ok fallback");
}

// the share helper adds the group to links made on the page
{
  const dom = new JSDOM(`<!doctype html><html><head></head><body><h1>Lights</h1><div class="ris"><input value="Kel"><textarea>Want to go? https://www.rallytakesthetrain.com${EV}?utm_source=sms#inv=Kel</textarea><a id="wa" href="https://wa.me/?text=Hi%20https%3A%2F%2Fwww.rallytakesthetrain.com%2Fx%23inv%3DKel">wa</a><a id="fb" href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.rallytakesthetrain.com%2Fx%3Futm%3D1%23inv%3DKel%20more">fb</a></div></body></html>`,
    { url: SITE + EV, runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
  const W = dom.window, posts = [];
  W.fetch = async (u, o) => { posts.push([u, o && o.body ? JSON.parse(o.body) : null]); return { json: async () => ({ ok: 1, joins: [], now: "x" }) }; };
  let sharedUrl = null; W.navigator.share = async (o) => { sharedUrl = o.url; };
  W.eval(GROUP_JS);
  await W.navigator.share({ url: SITE + EV + "?utm_source=native#inv=Kel" });
  const g = /&g=([a-z0-9]{10})$/.exec(sharedUrl);
  assert.ok(g, "native share gets the group: " + sharedUrl);
  W.document.getElementById("wa").dispatchEvent(new W.MouseEvent("click", { bubbles: true, cancelable: true }));
  assert.match(W.document.getElementById("wa").getAttribute("href"), new RegExp("%23inv%3DKel%26g%3D" + g[1] + "$"));
  assert.match(W.document.querySelector("textarea").value, new RegExp("#inv=Kel&g=" + g[1] + "$"));
  W.document.getElementById("fb").dispatchEvent(new W.MouseEvent("click", { bubbles: true, cancelable: true }));
  assert.match(W.document.getElementById("fb").getAttribute("href"), new RegExp("%23inv%3DKel%26g%3D" + g[1] + "%20more$"));
  const claim = posts.find(([u]) => u === "/rtt/group/claim");
  assert.ok(claim && claim[1].g === g[1] && claim[1].name === "Kel" && claim[1].path === EV, "the sender's browser claims the group once");
  assert.equal(posts.filter(([u]) => u === "/rtt/group/claim").length, 1);
  console.log("ok share helper");
}
console.log("group tests passed");
