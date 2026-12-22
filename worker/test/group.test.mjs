// Invite groups (src/group/). Run: node test/group.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { JSDOM, VirtualConsole } from "jsdom";
const quiet = () => { const v = new VirtualConsole(); v.on("jsdomError", (e) => { if (!/Not implemented/.test(e.message)) console.error(e); }); return v; };
import { rallyEngineSvg } from "../src/group/index.js";
import { BAR_PLACE } from "../src/group/index.js";
import { GROUP_JS, GROUP_JS_PATH, GROUP_LOADER, groupInject, kindOf, groupLoader, groupApi, groupAsset, cleanName, isGroupPage, view, GROUP_MAX, JOIN_MAX_HOUR } from "../src/group/index.js";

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
  for (const p of ["/", "/our-story", "/christmas-events-for-kids", "/christmas-events/jungle-bells/x", "/gift-guides/best-christmas-gifts-for-5-year-olds", "/christmas-train-rides", "/christmas-train-rides/california"]) assert.ok(!isGroupPage(p), "not " + p);
  assert.ok(isGroupPage("/experiences") && isGroupPage("/christmas-train-rides/california/holiday-lights-train-ride-los-angeles"), "experiences and train rides have groups");
  assert.deepEqual(["/gift-guides/best-christmas-decorations", "/experiences", "/christmas-train-rides/california/holiday-lights-train-ride-los-angeles", EV, GUIDE, "/gift-guides", "/our-story"].map(kindOf), ["gift", "exp", "train", "event", "guide", "", ""]);
  const gp = groupInject(`<html><head></head><body></body></html>`, "/gift-guides/best-christmas-decorations");
  assert.ok(gp.includes('data-kind="gift"') && gp.includes("Send this gift guide to a friend"), "gift guides get the loader with their words");
  assert.ok(groupLoader("train").includes("Send this train to a friend") && groupLoader("exp").includes("Send this experience to a friend"));
  assert.ok(!GROUP_LOADER.includes("var K="), "event pages keep the bar as it is");
  const page = `<html><head><title>x</title></head><body>x</body></html>`;
  const a = groupInject(page, EV);
  assert.ok(a.includes('id="rtt-grp0"') && a.indexOf('id="rtt-grp0"') < a.indexOf("</head>"), "loader in head");
  assert.equal(groupInject(a, EV), a, "once");
  assert.ok(!groupInject(page, "/our-story").includes('id="rtt-grp0"'), "the loader only on event pages and guides (every page gets the small bar placer, Dec 18 2026)");
  assert.ok(GROUP_LOADER.includes(GROUP_JS_PATH), "loader points at the script");
  assert.ok(/\.rgi-land \.riw\{display:none!important\}/.test(GROUP_LOADER), "the old card is hidden from the first paint on a landing");
  const r = groupAsset(GROUP_JS_PATH, "GET");
  assert.equal(r.headers.get("cache-control"), "public, max-age=31536000, immutable");
  assert.equal(groupAsset("/rtt/group.old.js", "GET").headers.get("cache-control"), "public, max-age=600", "an older name gets today's script briefly");
  new Function(GROUP_JS);
  assert.ok(!/[–—]|magical/i.test(GROUP_JS), "voice: no dashes, never magical");
  assert.ok(GROUP_JS.length < 125000, "small: " + GROUP_JS.length);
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
  const gaP = {}; W.gtag = (...a) => { calls.push(["ga", a[1]]); gaP[a[1]] = a[2]; };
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
  // analytics: every event says the kind of page, who this is, how deep the link is and the group size
  assert.deepEqual([gaP.invite_land.inv_kind, gaP.invite_land.inv_role, gaP.invite_land.inv_depth, gaP.invite_land.view, gaP.invite_land.method], ["event", "friend", 1, "link", "none"]);
  assert.equal(gaP.invite_card_view.view, "join");
  assert.deepEqual([gaP.invite_join.inv_joined, gaP.invite_join.inv_size, gaP.invite_join.has_name, typeof gaP.invite_join.secs], [1, 2, 1, "number"]);
  const joinBody = calls.find(([u]) => u.startsWith("/rtt/group/join"))[1];
  assert.equal(joinBody.name, "Sarah"); assert.equal(joinBody.from, "Matt"); assert.equal(joinBody.path, EV); assert.ok(/^[a-z0-9]{20}$/.test(joinBody.dev));
  // invite someone else on a phone: the phone's share sheet, with the group in the message and the same group in the link
  let shared = null;
  W.navigator.share = async (o) => { shared = o; };
  W.matchMedia = () => ({ matches: true });
  c2.querySelector('[data-a="invite"]').click();
  await new Promise((r) => setTimeout(r, 20));
  assert.ok(shared, "the phone's share sheet opens");
  assert.equal(gaP.invite_reshare.method, "native");
  assert.match(shared.text, /^Matt and I are going to Jungle Bells at the San Diego Zoo \(Dec 19 to Jan 3\)\. Want to come with us\?/);
  assert.match(shared.url, /utm_campaign=invite_group&utm_content=event#inv=Sarah&g=cardgroup1&d=2$/);
  // Escape closes it
  W.document.querySelector(".rgi").dispatchEvent(new W.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  assert.equal(W.document.querySelector(".rgi"), null, "Escape closes");
  assert.equal(gaP.invite_dismiss.inv_how, "escape");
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

// the loader relabels the bar, the sheet and the in-page card on gift guides, trains and experiences, with no wait
{
  for (const [kind, bar] of [["gift", "Send this gift guide to a friend"], ["train", "Send this train to a friend"], ["exp", "Send this experience to a friend"]]) {
    const loader = groupLoader(kind).replace(/^<script[^>]*>|<\/script>$/g, "");
    const dom = new JSDOM(`<!doctype html><html><head></head><body><div class="rib" aria-label="Invite a friend"><span class="rib__t">Invite a friend to join you this Christmas</span><button class="rib__go"><span>Invite</span></button></div></body></html>`,
      { url: SITE + "/x", runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
    const W = dom.window; W.eval(loader);
    const D = W.document;
    assert.equal(D.querySelector(".rib__t").textContent, bar, kind + " bar");
    assert.equal(D.querySelector(".rib__go span").textContent, "Send");
    assert.equal(D.querySelector(".rib__go").getAttribute("aria-label"), bar);
    D.body.insertAdjacentHTML("beforeend", `<div class="ris"><div><p class="ris__h">Invite a friend</p><p class="ris__p">Christmas is better together.</p></div></div>`);
    await new Promise((r) => setTimeout(r, 10));
    assert.equal(D.querySelector(".ris__h").textContent, bar, kind + " sheet heading");
    assert.ok(!/Christmas is better together/.test(D.querySelector(".ris__p").textContent));
    D.querySelector(".rib__t").textContent = "Invite a friend to join you this Christmas";
    await new Promise((r) => setTimeout(r, 10));
    assert.equal(D.querySelector(".rib__t").textContent, bar, "puts it back if the bar's own script rewrites it");
  }
  console.log("ok kinds");
}

// "How this works": a button in the share sheet opens three steps; Escape closes it and leaves the sheet open
{
  const dom = new JSDOM(`<!doctype html><html><head></head><body><h1>Lights</h1><div class="ris"><div><p class="ris__h">Invite a friend</p><p class="ris__p">x</p></div></div></body></html>`,
    { url: SITE + EV, runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
  const W = dom.window, ga = [];
  W.fetch = async () => ({ json: async () => ({ ok: 1, joins: [], now: "x" }) });
  W.gtag = (...a) => ga.push(a[1]);
  let sheetKeys = 0; W.document.addEventListener("keydown", () => sheetKeys++);
  W.eval(GROUP_JS);
  const q = W.document.querySelector(".ris .rgh-q");
  assert.ok(q && /How this works/.test(q.textContent), "the sheet gets the button");
  q.click();
  const h = W.document.querySelector(".rgh__c");
  assert.ok(h && h.getAttribute("role") === "dialog" && h.getAttribute("aria-modal") === "true");
  assert.equal(h.querySelector("h2").textContent, "Plan it together");
  assert.equal(h.querySelectorAll(".rgh-s").length, 3, "three steps");
  assert.equal(h.querySelectorAll(".rgh-dots button").length, 3);
  const nx = h.querySelector(".rgh-next");
  assert.equal(nx.textContent, "Next");
  // tap the picture to move on; its left third goes back
  const art = h.querySelector(".rgh-art"); art.getBoundingClientRect = () => ({ left: 0, width: 300 });
  const at = () => h.querySelector(".rgh-dots").getAttribute("data-at");
  art.dispatchEvent(new W.MouseEvent("click", { bubbles: true, clientX: 200 })); assert.equal(at(), "1", "a tap on the picture goes to the next step");
  art.dispatchEvent(new W.MouseEvent("click", { bubbles: true, clientX: 40 })); assert.equal(at(), "0", "a tap on its left third goes back");
  assert.ok(W.history.state && W.history.state.rgh === 1, "the phone's back button has something to close");
  nx.click(); nx.click();
  assert.equal(nx.textContent, "Back to sending", "the last step, opened from the share sheet");
  assert.equal(h.querySelectorAll('.rgh-dots [aria-current="step"]').length, 1);
  assert.match(W.document.getElementById("rgh-live").textContent, /^Step 3 of 3\. Everyone sees who is coming/);
  assert.ok(ga.includes("invite_help_done"));
  assert.match(h.textContent, /Tap Invite/); assert.match(h.textContent, /Only first names are shown/);
  assert.ok(ga.includes("invite_help_open"));
  assert.ok(!/[–—!]/.test(h.textContent), "voice");
  h.dispatchEvent(new W.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  assert.equal(W.document.querySelector(".rgh"), null, "Escape closes it");
  assert.equal(sheetKeys, 0, "the key does not reach the share sheet");
  assert.ok(W.document.querySelector(".ris"), "the share sheet is still open");
  console.log("ok help");
}

// a train ride landing: "Matt invited you to ride the ..." with the dates; the reshare says riding
{
  const TR = "/christmas-train-rides/california/holiday-lights-train-ride-los-angeles";
  const dom = new JSDOM(`<!doctype html><html><head><script id="rtt-grp0" data-kind="train"></script><script type="application/ld+json">${JSON.stringify({ "@type": "Event", name: "Holiday Lights Train Ride at Griffith Park", startDate: "2026-12-03T17:00:00-08:00", endDate: "2027-01-03" })}</script></head><body><h1>Notes from the end of the line</h1></body></html>`,
    { url: SITE + TR + "#inv=Matt&g=traingroup1", runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
  const W = dom.window;
  W.fetch = async (u) => ({ json: async () => (u.startsWith("/rtt/group/g") ? { ok: 1, g: "traingroup1", from: "Matt", people: [{ n: "Matt", host: 1 }, { n: "Sarah", me: 1 }], mine: "Sarah" } : { ok: 1, joins: [] }) });
  W.eval(GROUP_JS);
  await new Promise((r) => setTimeout(r, 50));
  const c = W.document.querySelector(".rgi__c");
  assert.equal(c.querySelector(".rgi__h").textContent, "Holiday Lights Train Ride at Griffith Park");
  let shared = null; W.navigator.share = async (o) => { shared = o; }; W.matchMedia = () => ({ matches: true });
  c.querySelector('[data-a="invite"]').click();
  await new Promise((r) => setTimeout(r, 10));
  assert.match(shared.text, /^Matt and I are riding the Holiday Lights Train Ride at Griffith Park \(Dec 3 to Jan 3\)\./);
  assert.match(shared.url, /utm_content=train#inv=Sarah&g=traingroup1&d=2$/);
  W.document.querySelector(".rgi").dispatchEvent(new W.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  console.log("ok train");
}

// a gift guide landing: no group, "Matt sent you a gift guide", open it, send it on, start a gift list
{
  const GG = "/gift-guides/best-christmas-decorations";
  const dom = new JSDOM(`<!doctype html><html class="rgi-land"><head><script id="rtt-grp0" data-kind="gift"></script></head><body><h1>The Best Christmas Decorations for 2026</h1><button id="rgs-bar">Start a gift list</button><div class="rib"><button class="rib__go">Send</button></div></body></html>`,
    { url: SITE + GG + "#inv=Matt", runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
  const W = dom.window, urls = [];
  W.fetch = async (u) => { urls.push(u); return { json: async () => ({ ok: 1, joins: [] }) }; };
  W.eval(GROUP_JS);
  await new Promise((r) => setTimeout(r, 20));
  const c = W.document.querySelector(".rgi__c");
  assert.equal(c.querySelector(".rgi__h").textContent, "Matt sent you a gift guide");
  assert.equal(c.querySelector(".rgi__m").textContent, "The Best Christmas Decorations");
  assert.ok(!urls.some((u) => /\/rtt\/group\/(g|claim|join)/.test(u)), "no group calls on gift guides");
  assert.ok(c.querySelector('[data-a="gsend"]') && c.querySelector('[data-a="glist"]') && c.querySelector(".rgh-q"));
  let listClicked = 0; W.document.getElementById("rgs-bar").addEventListener("click", () => listClicked++);
  c.querySelector('[data-a="glist"]').click();
  await new Promise((r) => setTimeout(r, 200));
  assert.equal(listClicked, 1, "Start a gift list opens the site's own gift list");
  assert.equal(W.document.querySelector(".rgi"), null);
  console.log("ok gift");
}

// "? How it works" tab on the bar, on every kind of page; a tap before the script has loaded loads it and opens the sheet
{
  for (const kind of ["event", "gift"]) {
    const loader = groupLoader(kind).replace(/^<script[^>]*>|<\/script>$/g, "");
    const dom = new JSDOM(`<!doctype html><html><head></head><body><div class="rib"><div class="rib__in"><span class="rib__ic"></span><button class="rib__tx"><span class="rib__t">Invite a friend to join you this Christmas</span></button><button class="rib__go"><span>Invite</span></button></div></div></body></html>`,
      { url: SITE + "/x", runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
    const W = dom.window, D = W.document, added = [];
    const ap = D.head.appendChild.bind(D.head); D.head.appendChild = (el) => { if (el.tagName === "SCRIPT" && el.src) { added.push(el.src); return el; } return ap(el); };
    W.eval(loader);
    const b = D.querySelector(".rib__in > .rgh-col > .rgh-pills > .rgh-tab");
    assert.ok(D.querySelector(".rib__in > .rgh-col > .rib__tx + .rgh-pills > .rgh-tab"), kind + ": inside the bar, under its words");
    assert.equal(D.querySelector(".rib__in").children[1].className, "rgh-col", "in the words' place, between the picture and the button");
    assert.ok(b && b.tagName === "BUTTON" && /How it works/.test(b.textContent) && b.getAttribute("aria-label") === "How inviting works", kind + " tab");
    assert.ok(D.getElementById("rgh-tab-css"), "its style");
    let opened = null; b.click();
    assert.ok(added.some((s) => s.includes("/rtt/group.")) && W.__rghWant === 1, "loads the script and remembers the tap");
    W.rttInviteHelp = (f) => { opened = f; }; b.click();
    assert.equal(opened, "bar", "opens How this works");
    assert.equal(D.querySelectorAll(".rgh-tab").length, 1, "once");
  }
  console.log("ok bar tab");
}

// opened from the bar: the last step is "Invite a friend now", which closes the walkthrough and opens the share sheet
{
  const dom = new JSDOM(`<!doctype html><html><head><script id="rtt-grp0" data-kind="gift"></script></head><body><h1>The Best Christmas Decorations for 2026</h1><div class="rib"><button class="rib__go">Send</button></div></body></html>`,
    { url: SITE + "/gift-guides/best-christmas-decorations", runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
  const W = dom.window;
  W.fetch = async () => ({ json: async () => ({ ok: 1, joins: [] }) });
  let sheet = 0; W.document.querySelector(".rib__go").addEventListener("click", () => sheet++);
  W.eval(GROUP_JS);
  W.rttInviteHelp("bar");
  const h = W.document.querySelector(".rgh__c");
  assert.equal(h.querySelector(".rgh__t").textContent, "Pick gifts together");
  assert.match(h.querySelector(".rgh-bub").textContent, /Found this gift guide/);
  assert.match(h.querySelector(".rgh-lkt b").textContent, /^The Best Christmas Decorations$/);
  const nx = h.querySelector(".rgh-next"); nx.click(); nx.click();
  assert.equal(nx.textContent, "Send it now");
  nx.click();
  await new Promise((r) => setTimeout(r, 200));
  assert.equal(W.document.querySelector(".rgh"), null, "closes");
  assert.equal(sheet, 1, "and opens the share sheet");
  console.log("ok walkthrough cta");
}
// the engine in the walkthrough is Rally on the Christmas Eve Express engine, cut from the pages' own night scene
{
  const s = rallyEngineSvg();
  assert.ok(s.startsWith('<svg class="rgh-train"') && s.includes('class="xn-rally"') && s.includes('id="rgh-wheel"'), "Rally, the engine and its wheels");
  assert.ok(!/xn-puff|url\(#/.test(s), "no smoke, beam or glow");
  assert.equal((s.match(/href="#rgh-wheel"/g) || []).length, 4);
  assert.ok(GROUP_JS.includes('class=\\"xn-rally\\"'), "it is in the script");
  assert.equal(rallyEngineSvg("<svg></svg>"), "", "a changed scene falls back to the simple engine");
  console.log("ok rally engine");
}

// analytics on the bar and the share sheet: seen, opened, closed, which channel; a sender is depth 0
{
  const dom = new JSDOM(`<!doctype html><html><head></head><body><h1>Lights</h1><div class="rib"><div class="rib__in"><button class="rib__tx"><span class="rib__t">Invite</span></button><button class="rib__go"><span>Invite</span></button><button class="rib__x">x</button></div></div><div class="ris"><input value="Kel"><button class="ris__x">x</button><button class="ris__big"><span>Share</span></button><button class="ris__n"><span>WhatsApp</span></button><button class="ris__n"><span>Copy link</span></button></div></body></html>`,
    { url: SITE + EV, runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
  const W = dom.window, ev = [];
  W.fetch = async () => ({ json: async () => ({ ok: 1, joins: [], now: "x" }) });
  W.gtag = (...a) => ev.push([a[1], a[2]]);
  W.eval(GROUP_JS);
  const click = (s, i = 0) => W.document.querySelectorAll(s)[i].dispatchEvent(new W.MouseEvent("click", { bubbles: true, cancelable: true }));
  click(".rib__go span"); click(".rib__t"); click(".rib__x"); click(".ris__n span", 0); click(".ris__n", 1); click(".ris__big"); click(".ris__x");
  const names = ev.map((e) => e[0] + (e[1].target ? ":" + e[1].target : "") + (e[1].method ? ":" + e[1].method : ""));
  assert.deepEqual(names, ["invite_bar_click:button", "invite_bar_click:words", "invite_bar_close", "invite_share_click:whatsapp", "invite_share_click:copy_link", "invite_share_click:share", "invite_sheet_close"]);
  assert.deepEqual([ev[3][1].inv_role, ev[3][1].inv_depth, ev[3][1].inv_kind, ev[3][1].with_name, ev[5][1].big], ["sender", 0, "event", 1, 1]);
  console.log("ok analytics");
}

// a friend of a friend: the link says how deep it is, and what they share goes one deeper
{
  const dom = new JSDOM(`<!doctype html><html><head></head><body><h1>Lights</h1></body></html>`,
    { url: SITE + EV + "?utm_source=whatsapp&utm_medium=share#inv=Sarah&g=deepgroup01&d=2", runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
  const W = dom.window, P = {};
  W.fetch = async () => ({ json: async () => ({ ok: 1, g: "deepgroup01", from: "Sarah", people: [{ n: "Matt", host: 1 }, { n: "Sarah" }], joins: [] }) });
  W.gtag = (...a) => { P[a[1]] = a[2]; };
  let url = null; W.navigator.share = async (o) => { url = o.url; };
  W.eval(GROUP_JS);
  await new Promise((r) => setTimeout(r, 30));
  assert.deepEqual([P.invite_land.inv_depth, P.invite_land.inv_role, P.invite_land.method], [2, "friend", "whatsapp"]);
  await W.navigator.share({ url: SITE + EV + "?utm_source=native#inv=Tom" });
  assert.match(url, /#inv=Tom&g=deepgroup01&d=3$/, "the site's own share sheet passes the depth on: " + url);
  await new Promise((r) => setTimeout(r, 5));
  assert.ok(P.invite_share_start && P.invite_share_done && P.invite_share_done.method === "native", "the phone's share sheet reports that it was used");
  W.document.querySelector(".rgi").dispatchEvent(new W.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  console.log("ok depth");
}

// the reward for sharing: a gold pill on the bar, a note in the share sheet, and after a share the code and the link
{
  const loader = groupLoader("event").replace(/^<script[^>]*>|<\/script>$/g, "");
  const dom = new JSDOM(`<!doctype html><html><head></head><body><h1>Lights</h1><div class="rib"><div class="rib__in"><button class="rib__tx"><span class="rib__t">Invite</span></button><button class="rib__go"><span>Invite</span></button></div></div><div class="ris"><div><p class="ris__h">Invite a friend</p><p class="ris__p">x</p></div><button class="ris__n"><span>Copy link</span></button></div></body></html>`,
    { url: SITE + EV, runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
  const W = dom.window, D = W.document, ev = [];
  const ap = D.head.appendChild.bind(D.head); D.head.appendChild = (el) => (el.tagName === "SCRIPT" && el.src ? el : ap(el));
  W.fetch = async () => ({ json: async () => ({ ok: 1, joins: [], now: "x" }) });
  W.gtag = (...a) => ev.push(a[1]);
  let copied = null; Object.defineProperty(W.navigator, "clipboard", { value: { writeText: async (s) => { copied = s; } }, configurable: true });
  W.eval(loader);
  const pill = D.querySelector(".rib .rgh-pills > .rgh-tab + .rgr-tab");
  assert.ok(pill && pill.textContent === "Share, get 20% off the Christmas Event Lifetime Pass" && pill.getAttribute("aria-label") === "Share and get 20% off the Christmas Event Lifetime Pass", "the gold pill sits next to How it works");
  W.eval(GROUP_JS);
  assert.match(D.querySelector(".ris .rgr-note").textContent, /^Share and get 20% off the Christmas Event Lifetime Pass\./, "the share sheet says what they get");
  let sheet = 0; D.querySelector(".rib__go").addEventListener("click", () => sheet++);
  pill.click();
  assert.equal(sheet, 1, "before sharing, the pill opens the share sheet");
  assert.equal(D.querySelector(".rgw"), null, "no code before a share");
  assert.ok(!D.documentElement.innerHTML.includes("SHARE20"), "the code is not on the page before a share");
  D.querySelector(".ris__n span").dispatchEvent(new W.MouseEvent("click", { bubbles: true }));
  await new Promise((r) => setTimeout(r, 1400));
  const c = D.querySelector(".rgw__c");
  assert.ok(c && c.getAttribute("role") === "dialog", "the reward opens after the share");
  assert.equal(c.querySelector(".rgw__h").textContent, "You unlocked 20% off");
  assert.ok(!/\bfree\b/i.test(c.textContent.replace("SHARE20", "")), "20% off, not free");
  assert.equal(c.querySelector(".rgw-code").textContent, "SHARE20");
  assert.equal(c.querySelector(".rgw-go").getAttribute("href"), "/ad-free");
  assert.ok(!/[–—!]/.test(c.textContent) && !/magical/i.test(c.textContent), "voice");
  c.querySelector(".rgw-cp").click(); await new Promise((r) => setTimeout(r, 5));
  assert.equal(copied, "SHARE20");
  assert.equal(pill.textContent, "Your pass code");
  assert.ok(JSON.parse(W.localStorage.getItem("rgr-won")).m === "copy_link");
  c.dispatchEvent(new W.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  assert.equal(D.querySelector(".rgw"), null);
  pill.click();
  assert.equal(D.querySelector(".rgw__h").textContent, "Your pass code", "afterwards the pill shows the code again");
  for (const n of ["invite_reward_click", "invite_reward_unlock", "invite_reward_view", "invite_reward_copy"]) assert.ok(ev.includes(n), n);
  console.log("ok reward");
}

// social networks on the share sheet: Nextdoor is added first, the networks come out from behind More
{
  const btn = (n, l) => `<button class="ris__n" data-net="${n}"><span class="ris__i"></span><span>${l}</span></button>`;
  const dom = new JSDOM(`<!doctype html><html><head></head><body><h1>Lights</h1><div class="ris"><div><p class="ris__h">Invite a friend</p><p class="ris__p">x</p></div><input value="Kel"><textarea>Want to come? https://x.test/a</textarea><div class="ris__g">${btn("share", "Share")}${btn("whatsapp", "WhatsApp")}${btn("sms", "Text")}${btn("facebook", "Facebook")}${btn("email", "Email")}${btn("instagram", "Instagram")}${btn("copy", "Copy link")}<button class="ris__n"><span>More</span></button></div><div class="ris__g ris__g--more">${btn("tiktok", "TikTok")}${btn("x", "X")}${btn("reddit", "Reddit")}${btn("telegram", "Telegram")}</div></div></body></html>`,
    { url: SITE + EV, runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
  const W = dom.window, D = W.document, ev = [];
  W.fetch = async () => ({ json: async () => ({ ok: 1, joins: [], now: "x" }) });
  W.gtag = (...a) => ev.push([a[1], a[2]]);
  let opened = null; W.open = (u) => { opened = u; return null; };
  W.eval(GROUP_JS);
  const order = [...D.querySelectorAll(".ris__g:not(.ris__g--more) > .ris__n")].map((b) => b.getAttribute("data-net") || "more");
  assert.deepEqual(order, ["nextdoor", "facebook", "instagram", "tiktok", "share", "whatsapp", "sms", "email", "x", "reddit", "copy", "more"]);
  assert.deepEqual([...D.querySelectorAll(".ris__g--more > .ris__n")].map((b) => b.getAttribute("data-net")), ["telegram"], "the rest stay under More");
  D.querySelector('[data-net="nextdoor"] span + span').dispatchEvent(new W.MouseEvent("click", { bubbles: true, cancelable: true }));
  assert.ok(opened.startsWith("https://nextdoor.com/sharekit/?source=rallytakesthetrain&body="));
  const body = decodeURIComponent(opened.split("body=")[1]);
  assert.match(body, /^Want to come\? https:\/\/www\.rallytakesthetrain\.com\/christmas-events\/[a-z0-9-]+\?utm_source=nextdoor&utm_medium=share&utm_campaign=invite_bar&utm_content=event#inv=Kel&g=[a-z0-9]{10}$/, body);
  assert.ok(ev.some((e) => e[0] === "share" && e[1].method === "nextdoor") && ev.some((e) => e[0] === "invite_share_click" && e[1].method === "nextdoor"));
  console.log("ok social");
}

// Christmas Live: the script builds the bar and a share sheet itself, with the same reward and How it works
{
  const LP = "/christmas-live-around-the-world";
  assert.equal(kindOf(LP), "live"); assert.ok(!isGroupPage(LP), "no group there");
  assert.ok(!groupInject(`<html><head></head><body></body></html>`, LP).includes('rtt-grp0'), "Dec 18 2026: the share bar is off on Christmas Live, so its script is not loaded there");
  const loader = groupLoader("live").replace(/^<script[^>]*>|<\/script>$/g, "");
  const dom = new JSDOM(`<!doctype html><html><head></head><body><h1>Watch Christmas Live Around the World (2026)</h1><div class="stats"><b data-k="p" data-v="4167">4,167</b><b data-k="c" data-v="742">742</b></div><button class="ksh">Share</button></body></html>`,
    { url: SITE + LP + "?utm_source=whatsapp#inv=Matt", runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
  const W = dom.window, D = W.document, ev = [], calls = [];
  const ap = D.head.appendChild.bind(D.head); D.head.appendChild = (el) => (el.tagName === "SCRIPT" && el.src ? el : ap(el));
  W.fetch = async (u) => { calls.push(u); return { json: async () => ({ ok: 1, joins: [], now: "x" }) }; };
  W.gtag = (...a) => ev.push([a[1], a[2]]);
  let opened = null; W.open = (u) => { opened = u; return null; };
  let copied = null; Object.defineProperty(W.navigator, "clipboard", { value: { writeText: async (s) => { copied = s; } }, configurable: true });
  W.eval(loader.replace("<script id", "<x id")); W.eval('document.head.insertAdjacentHTML("beforeend", \'<script id="rtt-grp0" data-kind="live" type="text/plain"></script>\')');
  W.eval(GROUP_JS);
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(D.querySelector(".rgi"), null, "no landing card on Christmas Live");
  const bar = D.querySelector(".rib.rgl");
  assert.equal(bar.querySelector(".rib__t").textContent, "Matt shared Christmas Live with you", "arrived by a link: the bar says who sent it");
  assert.equal(bar.querySelector(".rib__s").textContent, "Pass it on to your family");
  assert.ok(ev.some((e) => e[0] === "invite_land" && e[1].method === "whatsapp" && e[1].inv_role === "friend"));
  D.querySelector(".ksh").click();
  assert.ok(D.querySelector(".ris.rgl") && !D.querySelector(".ris.rgl").hidden, "the page's own Share button opens the same sheet");
  D.querySelector(".ris.rgl .ris__x").click();
  assert.ok(bar.querySelector(".rgh-pills > .rgh-tab + .rgr-tab"), "the loader adds How it works and the gold pill to it");
  assert.equal(bar.querySelector(".rgr-tab").getAttribute("aria-label"), "Share and get 20% off the Christmas Event Lifetime Pass");
  bar.querySelector(".rib__go").click();   // a computer: the site's own sheet
  await new Promise((r) => setTimeout(r, 10));
  const sheet = D.querySelector(".ris.rgl");
  assert.equal(sheet.querySelector(".ris__h").textContent, "Share Christmas Live with family");
  assert.match(sheet.querySelector(".rgr-note").textContent, /^Share and get 20% off/);
  assert.ok(sheet.querySelector(".rgh-q"), "How this works is in the sheet");
  assert.deepEqual([...sheet.querySelectorAll(".ris__g .ris__n")].map((b) => b.getAttribute("data-net")), ["nextdoor", "facebook", "whatsapp", "sms", "email", "pinterest", "x", "threads", "reddit", "linkedin", "bluesky", "copy", "telegram"]);
  sheet.querySelector(".ris__nm").value = "Kelsey";
  sheet.querySelector('[data-net="nextdoor"]').click();
  assert.match(decodeURIComponent(opened), /body=Watch Christmas live from 742 cities around the world with us\. 4,167 videos, and new ones every day until Christmas: https:\/\/www\.rallytakesthetrain\.com\/christmas-live-around-the-world\?utm_source=nextdoor&utm_medium=share&utm_campaign=invite_bar&utm_content=live#inv=Kelsey$/);
  sheet.querySelector('[data-net="telegram"]').click();
  assert.ok(opened.startsWith("https://t.me/share/url?url="));
  sheet.querySelector('[data-net="facebook"]').click();
  assert.ok(opened.startsWith("https://www.facebook.com/sharer/sharer.php?u="));
  sheet.querySelector('[data-net="copy"] span + span').dispatchEvent(new W.MouseEvent("click", { bubbles: true }));
  await new Promise((r) => setTimeout(r, 5000));   // the Nextdoor tap came first: its reward waits for the visitor to come back (4.5 s here)
  assert.match(copied, /utm_source=copy&utm_medium=share&utm_campaign=invite_bar&utm_content=live#inv=Kelsey$/);
  assert.equal(D.querySelector(".rgw-code").textContent, "SHARE20", "a share unlocks the same reward");
  assert.ok(ev.some((e) => e[0] === "share" && e[1].method === "copy" && e[1].content_type === "live") && ev.some((e) => e[0] === "invite_share_click" && e[1].inv_kind === "live"));
  assert.ok(!calls.some((u) => /\/rtt\/group\/(g|claim|join)/.test(u)), "no group calls");
  D.querySelector(".rgw__c").dispatchEvent(new W.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  W.rttInviteHelp("bar");
  const h = D.querySelector(".rgh__c");
  assert.equal(h.querySelector(".rgh__t").textContent, "Watch Christmas together");
  assert.deepEqual([...h.querySelectorAll(".rgh-sh")].map((x) => x.textContent), ["Share Christmas Live", "They watch with you", "New videos every day"]);
  assert.ok(!/[\u2013\u2014!]/.test(h.textContent + sheet.textContent) && !/magical/i.test(h.textContent + sheet.textContent), "voice");
  console.log("ok christmas live");
}

// the bar sits right above what is really showing at the bottom on a computer (Mediavine's box is 400px around a 90px ad)
{
  const o = groupInject(`<html><head></head><body></body></html>`, "/our-story");
  assert.ok(o.includes('id="rtt-grp-pl"') && !o.includes('id="rtt-grp0"'), "every page gets the placer; only invite pages get the loader");
  assert.ok(!/\brgd\b(?!-b)/.test(BAR_PLACE.replace(/--rgd-b/g, "")), "never the class rgd on <html>: rally-social's embed.js styles it as a fixed overlay and the page stops scrolling");
  assert.equal(groupInject(o, "/our-story"), o, "once");
  const both = groupInject(`<html><head></head><body></body></html>`, EV);
  assert.ok(both.includes('id="rtt-grp-pl"') && both.includes('id="rtt-grp0"'));
  const run = async (wide, withPlan) => {
    const dom = new JSDOM(`<!doctype html><html><head></head><body><div class="rib" style="bottom: 410px;"></div><div id="fixed_container_bottom"><div id="adhesion_desktop_wrapper" class="adhesion_wrapper"></div></div>${withPlan ? '<div class="rpl-bar"></div>' : ""}</body></html>`,
      { url: SITE + "/our-story", runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: quiet() });
    const W = dom.window, D = W.document;
    W.innerHeight = 1148; W.matchMedia = () => ({ matches: wide });
    const rect = (top, h) => () => ({ top, bottom: top + h, height: h, left: 0, width: 600 });
    D.getElementById("fixed_container_bottom").getBoundingClientRect = rect(748, 400);
    D.querySelector(".adhesion_wrapper").getBoundingClientRect = rect(1058, 90);
    if (withPlan) D.querySelector(".rpl-bar").getBoundingClientRect = rect(977, 57);
    W.eval(BAR_PLACE.replace(/^<script[^>]*>|<\/script>$/g, ""));
    await new Promise((r) => setTimeout(r, 20));
    const H = D.documentElement, out = [H.classList.contains("rtt-grp-up"), H.style.getPropertyValue("--rgd-b")]; W.close(); return out;
  };
  assert.deepEqual(await run(true, false), [true, "100px"], "10px above the 90px ad, not above the 400px box");
  assert.deepEqual(await run(true, true), [true, "181px"], "above the My Christmas plan bar when that is showing");
  assert.deepEqual(await run(false, false), [false, ""], "phones are left to the mobile hub");
  console.log("ok bar above the ad");
}
console.log("group tests passed");
process.exit(0);   // the bar watcher keeps a timer in each test window
