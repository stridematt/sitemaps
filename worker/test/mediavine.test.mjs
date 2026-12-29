// Mediavine targeting (mediavine.js, Dec 13 2026): homepage script, mv-ad-slot, new slots, mv-dual-edge
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { createHash } from "node:crypto";
import { MV_PRIVACY } from "../src/mediavine-privacy.js";
import { MV_NOHOUSE_CSS, mvInject, mvPrivacy, mvOrganizer, mvChurchForm, CHF_PATH, mvLangHub, LH_PATH, mvLangPage, ORG_BEFORE, ORG_PATH, MV_AF, MV_HOME_SKIP, MV_HOME_ON, MV_JS, adsTxtMerge, looksLikeMvAds, serveAdsTxt, ADS_OWN, ADS_MV_URL, fcOnce, FC_LOAD_OLD, FC_LOAD_NEW, mvOff, MV_OFF_DIV, MV_OFF_PATHS } from "../src/mediavine.js";
let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("ok", name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const WRAP = `<script>${MV_HOME_SKIP}s.async=true;s.src='https://scripts.mediavine.com/tags/abc.js';d.head.appendChild(s);})(document);</script>`;
const page = (body, head = "", cls = "") => `<html${cls ? ` class="${cls}"` : ""}><head>${head}</head><body>${body}</body></html>`;

await t("homepage: the wrapper's homepage check is taken out, nothing else is added", () => {
  const out = mvInject(page("<main><h2>a</h2></main>", WRAP), "/");
  assert.ok(out.includes(MV_HOME_ON + "s.async=true") && !out.includes(MV_HOME_SKIP));
  assert.ok(!out.includes('id="rtt-mv-js"') && !out.includes('id="rtt-mv-css"'));
});
await t("homepage: an edited wrapper or another script with the same start is left alone", () => {
  const other = `<script>${MV_HOME_SKIP}s.src='/other.js';</script>`;
  assert.equal(mvInject(page("", other), "/").replace(MV_AF, "").replace(MV_NOHOUSE_CSS, ""), page("", other));   // Dec 15: only the mv-ad-free script is added; Dec 29: and the style that hides house ads
});
await t("other pages: the wrapper is untouched, the style and the script go in once; Our Story too (Dec 14)", () => {
  const out = mvInject(page("<main></main>", WRAP), "/blog/x");
  assert.ok(out.includes(MV_HOME_SKIP));
  assert.equal(out.split('id="rtt-mv-js"').length, 2); assert.equal(out.split('id="rtt-mv-css"').length, 2);
  assert.equal(mvInject(out, "/blog/x"), out);
  const os = mvInject(page("<main></main>"), "/our-story");
  assert.equal(os.split('id="rtt-mv-js"').length, 2);
});
await t("Our Story gets slots before headings (Jacob, Dec 14); the organizer page is no longer on that list (Dec 15)", () => {
  const list = new RegExp(MV_JS.match(/var LIST=\/(.+?)\/;/)[1].replace(/\\\\/g, "\\"));
  for (const p of ["/our-story", "/whistle-stop", "/christmas-grief"]) assert.ok(list.test(p), p);   // Dec 17: the Christmas grief hub
  assert.ok(!list.test("/christmas-grief-2"));
  assert.ok(MV_JS.includes('a.closest("[data-mv-skip],.rtt-post__box--support,.rtt-lc")'), "no slot before data-mv-skip, support box or candle card");
  assert.ok(MV_JS.includes("more than a hard day"), "no slot before a crisis heading");
  assert.ok(MV_JS.includes('d.querySelector(".rtt-post.flal")'), "grief posts get heading slots even with display ads");   // Dec 18
  for (const p of ["/christmas-events/organizer", "/christmas-events", "/our-story-2"]) assert.ok(!list.test(p), p);   // Dec 15: organizer slots come from mvOrganizer
  assert.ok(!MV_JS.includes('"/our-story")return'));
});

const open = async (path, body, setup, cls) => {
  const dom = new JSDOM(page(body, "", cls).replace("</body>", MV_JS + "</body>"), { url: "https://www.rallytakesthetrain.com" + path, runScripts: "dangerously", pretendToBeVisual: true,
    beforeParse(w) { w.HTMLElement.prototype.getClientRects = function () { return [{}]; }; setup && setup(w); } });
  await sleep(1500); return dom.window;
};
const AD = '<aside class="rtt-ad rtt-ad--flow" aria-label="Advertisement"><p class="rtt-ad__label">Advertisement</p><ins class="adsbygoogle"></ins></aside>';
const BOOK = '<aside class="rtt-ad rtt-ad--city rtt-ad--book" aria-label="Rally"><a data-book-ad="x" href="#">book</a></aside>';
const GG = '<aside class="rtt-ad rtt-ad--city rtt-ad--gg" aria-label="Deals"><a data-book-ad="g" href="#">g</a></aside>';
const LF = '<aside class="rtt-ad rtt-ad--lf" aria-label="Amazon deals"><a data-book-ad="audible" href="#">a</a></aside>';

await t("display ads get mv-ad-slot, the site's own book, deal and Audible cards never do", async () => {
  const w = await open("/christmas-train-rides", `<article class="rtt-lp">${AD}${BOOK}${GG}${LF}<aside class="rtt-ad rtt-ad--x"><p class="rtt-ad__label">Advertisement</p></aside></article>`);
  const tagged = [...w.document.querySelectorAll("aside.mv-ad-slot")].map((a) => a.className);
  assert.deepEqual(tagged, ["rtt-ad rtt-ad--flow mv-ad-slot", "rtt-ad rtt-ad--x mv-ad-slot"]);
});
await t("ads the site adds later are tagged too", async () => {
  const w = await open("/christmas-train-rides", `<article class="rtt-lp"></article>`);
  const a = w.document.createElement("aside"); a.className = "rtt-ad rtt-ad--hub"; a.setAttribute("aria-label", "Advertisement");
  w.document.querySelector("article").appendChild(a); await sleep(20);
  assert.ok(a.classList.contains("mv-ad-slot"));
});
await t("the landing page article is the dual edge wrapper", async () => {
  const w = await open("/christmas-train-rides", `<article class="rtt-lp" id="x">${AD}</article>`);
  assert.equal(w.document.querySelector(".mv-dual-edge").id, "x");
  assert.equal(w.document.querySelectorAll(".mv-dual-edge").length, 1);
});
await t("a post's sections side by side: the element holding them all is the wrapper", async () => {
  const w = await open("/blog/christmas-train-rides-by-state", `<div class="sqs-code-container" id="c"><div class="rtt-post"><div class="rtt-post"></div></div><section id="rtt-look-inside"></section><div class="rtt-post"></div></div>`);
  assert.equal(w.document.querySelector(".mv-dual-edge").id, "c");
});
await t("city guides (Dec 18 2026): slots between whole sections outside the event list, a screen apart from every ad", async () => {
  const sec = (id, yy, inner) => `<section class="h" id="${id}" data-y="${yy}"><p class="k">Book ahead</p><h2>${id}</h2>${inner || ""}</section>`;
  const cards = [0, 1, 2].map((i) => `<section class="rtt-pe-ride" id="ev-${i}" data-y="${3700 + i * 50}"><h3>e</h3></section>`).join("");
  const body = `<main><div class="rtt-post" data-y="0"><aside class="rtt-ad rtt-ad--mv mv-ad-slot" data-y="300"></aside>${sec("intro", 0)}${sec("plan", 600)}${sec("perfect", 1500)}${sec("trains", 2100)}${sec("tours", 2700)}<div id="list" data-y="3600"><h2>Events</h2>${cards}</div>${sec("faq", 6000)}</div></main>`;
  const w = await open("/illinois-events/chicago/best-christmas-activities", body, (win) => {
    win.HTMLElement.prototype.getBoundingClientRect = function () { return { top: +(this.getAttribute("data-y") || 0), width: 800, height: 10 }; };
  });
  const d = w.document, post = d.querySelector(".rtt-post");
  const seq = [...post.children].map((x) => x.matches("aside.rtt-ad--mv") ? "M" : x.id).join(" ");
  assert.equal(seq, "M intro plan M perfect trains M tours M list M faq");
  assert.equal(d.querySelectorAll("section.h aside, #list aside").length, 0, "never inside a section or the event list");
});
await t("event cards: a Mediavine slot 3 cards after each house card when the cards carry no display ad", async () => {
  const c = (i) => `<section class="rtt-pe-ride" id="e${i}">e</section>`;
  let body = ""; for (let i = 0; i < 18; i++) { body += c(i); if (i % 6 === 5 && i < 17) body += BOOK; }
  const w = await open("/christmas-events/los-angeles-ca", `<div class="rtt-post"><div id="list">${body}</div></div>`);
  const seq = [...w.document.getElementById("list").children].map((x) => x.matches(".rtt-ad--mv") ? "M" : x.matches(".rtt-ad--book") ? "B" : "c").join("");
  assert.equal(seq, "cccMcccBcccMcccBcccMccc");
  assert.ok(w.document.querySelector(".rtt-ad--mv").classList.contains("mv-ad-slot"));
});
await t("event cards that already carry display ads get no more", async () => {
  let body = ""; for (let i = 0; i < 12; i++) body += `<section class="rtt-pe-ride">e</section>` + (i % 4 === 3 ? AD : "");
  const w = await open("/blog/christmas-train-ride-ohio", `<div id="list">${body}</div>`);
  assert.equal(w.document.querySelectorAll(".rtt-ad--mv").length, 0);
});
await t("nothing on kids-facing pages, the kids view or for Ad-Free pass holders", async () => {
  for (const [path, setup, cls] of [["/coloring-pages", (w) => { w.rttNoAds = true; }], ["/blog/x", null, "rtt-kids-mode"], ["/blog/x", null, "rtt-adfree"]]) {
    const w = await open(path, `<article class="rtt-lp">${AD}</article>`, setup, cls);
    assert.equal(w.document.querySelectorAll(".mv-ad-slot,.mv-dual-edge").length, 0, path);
  }
});
await t("the grown-ups view of museum pages is tagged although the museum pages are on the kids list", async () => {
  const w = await open("/museums/steamtown", `<article class="rtt-lp">${AD}</article>`, (x) => { x.rttNoAds = true; });
  assert.equal(w.document.querySelectorAll(".mv-ad-slot").length, 1);
});
const MV = "# Mediavine Ads.txt v1\nmanagerdomain=mediavine.com\nownerdomain=rallytakesthetrain.com\n" + Array.from({ length: 30 }, (_, i) => `ssp${i}.com, ${i}, RESELLER`).join("\n") + "\n";
await t("ads.txt: Mediavine's file, then our AdSense line once", () => {
  const out = adsTxtMerge(MV);
  assert.ok(out.startsWith("# Mediavine Ads.txt v1\n")); assert.ok(out.endsWith("# Rally Takes the Train: our own lines\n" + ADS_OWN[0] + "\n"));
  assert.equal(adsTxtMerge(out), out);
  assert.equal(adsTxtMerge(MV + "Google.com,  pub-9969492367151468, DIRECT, f08c47fec0942fa0\n").includes("our own lines"), false);
  assert.equal(adsTxtMerge(""), "# Rally Takes the Train: our own lines\n" + ADS_OWN[0] + "\n");
  assert.ok(looksLikeMvAds(MV)); assert.ok(!looksLikeMvAds("<html>error</html>")); assert.ok(!looksLikeMvAds("managerdomain=mediavine.com\na.com, 1, DIRECT"));
});
await t("ads.txt: served with a 200 as plain text; a broken answer from Mediavine falls back to the saved copy, then to our lines", async () => {
  const store = new Map(); globalThis.caches = { default: { put: async (k, r) => store.set(k, await r.text()), match: async (k) => store.has(k) ? new Response(store.get(k)) : undefined } };
  const ctx = { waitUntil: (p) => p };
  globalThis.fetch = async (u) => { assert.equal(u, ADS_MV_URL); return new Response(MV); };
  let r = await serveAdsTxt(new Request("https://www.rallytakesthetrain.com/ads.txt"), ctx); await sleep(5);
  assert.equal(r.status, 200); assert.match(r.headers.get("content-type"), /^text\/plain/); assert.equal(r.headers.get("x-rtt-ads"), "mediavine");
  assert.ok((await r.text()).includes("ssp29.com"));
  globalThis.fetch = async () => new Response("<html>oops</html>", { status: 200 });
  r = await serveAdsTxt(new Request("https://www.rallytakesthetrain.com/ads.txt"), ctx);
  assert.equal(r.headers.get("x-rtt-ads"), "saved"); const t2 = await r.text(); assert.ok(t2.includes("ssp29.com") && t2.includes(ADS_OWN[0]));
  store.clear(); globalThis.fetch = async () => { throw new Error("down"); };
  r = await serveAdsTxt(new Request("https://www.rallytakesthetrain.com/ads.txt"), ctx);
  assert.equal(r.headers.get("x-rtt-ads"), "own"); assert.equal(await r.text(), "# Rally Takes the Train: our own lines\n" + ADS_OWN[0] + "\n");
  r = await serveAdsTxt(new Request("https://www.rallytakesthetrain.com/ads.txt", { method: "HEAD" }), ctx); assert.equal(r.status, 200);
});
// Dec 14 2026: the ad-blocking recovery tag loads Google's consent library only when AdSense's script was blocked
const FC_BLOCK = String.raw`<script>
(function(w,d){try{
  var p=location.pathname.replace(/\/+$/,'');
  if(/^\/(shop|cart|checkout|account)(\/|$)/.test(p))return;
  function load(){
    if(d.querySelector('script[data-rtt-fc]'))return;
    var s=d.createElement('script');s.async=true;s.setAttribute('data-rtt-fc','1');
    s.src='https://fundingchoicesmessages.google.com/i/pub-9969492367151468?ers=1';
    (d.head||d.documentElement).appendChild(s);
  }
  ${FC_LOAD_OLD}
}catch(e){w.__fcErr=e.message}})(window,document);
</script>`;
await t("consent library: the recovery tag's start is swapped once, nothing else changes; other pages untouched", () => {
  const out = fcOnce(page("", FC_BLOCK));
  assert.ok(out.includes(FC_LOAD_NEW) && !out.includes(FC_LOAD_OLD));
  assert.equal(fcOnce(out), out);
  assert.equal(fcOnce(page("", `<script>${FC_LOAD_OLD}</script>`)), page("", `<script>${FC_LOAD_OLD}</script>`), "only inside the recovery block");
  assert.ok(mvInject(page("<main></main>", FC_BLOCK), "/blog/x").includes(FC_LOAD_NEW) && mvInject(page("", FC_BLOCK), "/").includes(FC_LOAD_NEW), "every page, the homepage too");
  new Function("w", "d", "load", FC_LOAD_NEW);
});
const fcPage = async (ads, act) => {
  const dom = new JSDOM(page("", fcOnce(FC_BLOCK) + (ads ? '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9969492367151468"></script>' : "")), { url: "https://www.rallytakesthetrain.com/blog/x", runScripts: "dangerously",
    beforeParse(w) { w.rttAdGate = (f) => f(); } });
  const w = dom.window, s = w.document.querySelector('script[src*="adsbygoogle.js"]');
  assert.equal(w.__fcErr, undefined, "the recovery block runs");
  if (act) act(w, s);
  return w;
};
const fcTags = (w) => w.document.querySelectorAll("script[data-rtt-fc]").length;
await t("consent library: AdSense ran, so the recovery tag is skipped (one copy, AdSense's)", async () => {
  const w = await fcPage(true, (w, s) => { setTimeout(() => { w.adsbygoogle = { loaded: true }; s.dispatchEvent(new w.Event("load")); }, 100); });
  await sleep(900); assert.equal(fcTags(w), 0);
});
await t("consent library: AdSense blocked, so the recovery tag loads (ad block message still shows)", async () => {
  const w = await fcPage(true, (w, s) => { setTimeout(() => s.dispatchEvent(new w.Event("error")), 100); });
  await sleep(400); assert.equal(fcTags(w), 1);
});
await t("consent library: a page with no AdSense script still gets the recovery tag, after 6 s", async () => {
  const w = await fcPage(false);
  await sleep(1000); assert.equal(fcTags(w), 0); await sleep(5600); assert.equal(fcTags(w), 1);
});

// Dec 15 2026, Jacob's final pass
const ORG = '<html><head></head><body><div id="rod-wrap"><div class="rod mv-dual-edge" id="rod"><div class="rod-card" data-step="email" id="rod-signin"><h2>Sign in</h2></div></div>'
  + '<div class="rod rod-demo" id="rod-demo" role="region"><ul class="rl-trust"></ul><section class="rod-free" aria-labelledby="a"></section><section id="lye-proof" class="lye-sec lyp"></section>'
  + '<section class="rl-how"></section><section style="margin:0 0 22px" class="lye-sec rst" id="story"></section><div class="rod-demo__intro"></div><div class="rod-demo__frame"></div>'
  + '<section class="rod-call" id="calendar"></section><section class="rod-faq" id="organizer-faq"></section></div></div></body></html>';
await t("organizer page: a slot between the sign-in area and the demo, and before each main section; none inside a card; once", () => {
  const o = mvOrganizer(ORG, ORG_PATH);
  const doc = new JSDOM(o).window.document;
  const slots = [...doc.querySelectorAll("aside.mv-ad-slot")];
  assert.equal(slots.length, ORG_BEFORE.length);
  assert.equal(slots.length, 6);
  assert.equal(doc.querySelectorAll(".rod-card .mv-ad-slot, section .mv-ad-slot, .rod-demo__frame .mv-ad-slot").length, 0);
  assert.equal(slots[0].parentElement.id, "rod-wrap"); assert.equal(slots[0].nextElementSibling.id, "rod-demo");
  for (const s of slots.slice(1)) assert.equal(s.parentElement.id, "rod-demo");
  assert.deepEqual(slots.slice(1).map((s) => s.nextElementSibling.id || s.nextElementSibling.className), ["rod-free", "lye-proof", "story", "rod-demo__intro", "organizer-faq"]);
  assert.equal(mvOrganizer(o, ORG_PATH), o);
  assert.equal(mvOrganizer(ORG, "/christmas-events/organizer-fr"), ORG);
  assert.match(o, /#rod-demo \.rod-demo__frame:before\{max-width:calc\(100% - 24px\)!important;box-sizing:border-box!important;white-space:normal!important/);
  assert.equal(mvInject(ORG, ORG_PATH).split('<aside class="rtt-ad rtt-ad--mv mv-ad-slot"').length - 1, 6);
});
await t("church update form (Dec 21 2026): a slot after the intro and one after the questions, none in the form", () => {
  const F = page('<div class="cevf" data-mode="update"><h1>Update</h1><ol class="steps"><li>a</li></ol>\n<div id="cf-done" class="done"></div>\n<form id="cf"><fieldset></fieldset></form>\n<section class="faq"><h2>Questions</h2></section>\n</div>');
  const o = mvInject(F, CHF_PATH), doc = new JSDOM(o).window.document, sl = [...doc.querySelectorAll("aside.mv-ad-slot")];
  assert.equal(sl.length, 2); assert.equal(doc.querySelectorAll("form .mv-ad-slot, .faq .mv-ad-slot").length, 0);
  assert.equal(sl[0].previousElementSibling.className, "steps"); assert.equal(sl[0].nextElementSibling.id, "cf-done");
  assert.equal(sl[1].previousElementSibling.className, "faq"); for (const a of sl) assert.equal(a.parentElement.className, "cevf");
  assert.equal(mvChurchForm(o, CHF_PATH), o);
  assert.equal(mvChurchForm(F, "/some-other-form"), F);
  assert.equal((mvChurchForm(F, "/add-christmas-eve-service").match(/<aside class="rtt-ad rtt-ad--mv/g) || []).length, 2);   // Dec 24 2026: the add form too
  assert.equal(mvChurchForm(page("<main></main>"), CHF_PATH), page("<main></main>"));
});
await t("languages hub (Dec 23 2026): a slot above the search, slots between whole rows of cards, and filters never leave two ads together", async () => {
  const card = (i) => `<a class="mc-hc" data-n="${i}">c</a>`, F = page('<div id="rtt-mc-hub"><section class="mc-hero"></section><div class="rtt-post__tldr"></div>\n<div class="mc-hub-tools"><input id="mc-q"><button class="mc-f">Asia</button></div>\n<div class="mc-hubgrid" id="mc-grid">' + Array.from({ length: 100 }, (_, i) => card(i)).join("") + '</div><p id="mc-none" hidden></p></div>');
  const o = mvInject(F, LH_PATH);
  assert.equal(mvLangHub(o, LH_PATH), o); assert.equal(mvLangHub(F, "/merry-christmas/french"), F);
  assert.equal(mvLangHub(page("<main></main>"), LH_PATH), page("<main></main>"));
  const run = (cls) => { const dom = new JSDOM(o.replace("<html", `<html class="${cls}"`), { url: "https://www.rallytakesthetrain.com" + LH_PATH, runScripts: "dangerously", beforeParse(w) {   // 4 columns, 200px rows
    Object.defineProperty(w.HTMLElement.prototype, "offsetTop", { get() { return this.dataset.n ? 1000 + 200 * Math.floor(this.dataset.n / 4) : 1000; } });
    Object.defineProperty(w.HTMLElement.prototype, "offsetHeight", { get() { return this.id === "mc-grid" ? 5000 : 200; } });
    const cs = w.getComputedStyle.bind(w); w.getComputedStyle = (e) => e.id === "mc-grid" ? { gridTemplateColumns: "1px 1px 1px 1px" } : cs(e); } }); return dom.window; };
  const w = run("x"), d = w.document, top = d.querySelector(".rtt-lh-top"), sl = [...d.querySelectorAll("#mc-grid>aside.mv-ad-slot")];
  assert.equal(top.previousElementSibling.className, "rtt-post__tldr"); assert.equal(top.nextElementSibling.className, "mc-hub-tools");
  assert.deepEqual(sl.map((a) => +a.nextElementSibling.dataset.n), [12, 32, 52, 72]);
  d.querySelectorAll(".mc-hc").forEach((c, i) => { c.hidden = i % 10 !== 0; }); d.querySelector(".mc-f").click(); await new Promise((r) => setTimeout(r, 20));
  assert.ok(sl.every((a) => a.classList.contains("rtt-lh-out")));
  d.querySelectorAll(".mc-hc").forEach((c) => { c.hidden = false; }); d.querySelector("#mc-q").dispatchEvent(new w.Event("input")); await new Promise((r) => setTimeout(r, 20));
  assert.ok(sl.every((a) => !a.classList.contains("rtt-lh-out")));
  const f = run("rtt-adfree"); assert.equal(f.document.querySelectorAll("#mc-grid>aside").length, 0);
  f.close(); w.close();
});
await t("language pages (Dec 23 2026): one slot right under the Hear it card, once; other pages untouched", () => {
  const F = page('<div id="rtt-post-merry-christmas-french" class="rtt-post rtt-mc"><section class="mc-hero"><button>Hear it</button></section>\n<div class="rtt-post__tldr"></div><nav class="rtt-post__toc"></nav></div>');
  const P = "/merry-christmas/french", o = mvInject(F, P), sl = [...new JSDOM(o).window.document.querySelectorAll(".rtt-lgp-top")];
  assert.equal(sl.length, 1); assert.equal(sl[0].previousElementSibling.className, "mc-hero"); assert.equal(sl[0].nextElementSibling.className, "rtt-post__tldr");
  assert.equal(mvLangPage(o, P), o); assert.equal(mvLangPage(F, "/blog/french"), F); assert.equal(mvLangPage(page("<main></main>"), P), page("<main></main>"));
});
await t("pass holders and the kids view: body gets mv-ad-free, and loses it when the class goes; every page, the homepage too", async () => {
  for (const path of ["/", "/blog/x"]) {
    const html = mvInject(page("<main></main>", WRAP), path);
    assert.equal(html.split('id="rtt-mv-af"').length, 2, path);
  }
  const dom = new JSDOM(mvInject(page("<main></main>"), "/blog/x"), { url: "https://www.rallytakesthetrain.com/blog/x", runScripts: "dangerously" });
  const { document: d } = dom.window; await new Promise((r) => setTimeout(r, 50));
  assert.equal(d.body.classList.contains("mv-ad-free"), false);
  d.documentElement.classList.add("rtt-adfree"); await new Promise((r) => setTimeout(r, 20));
  assert.equal(d.body.classList.contains("mv-ad-free"), true);
  d.documentElement.classList.remove("rtt-adfree"); d.documentElement.classList.add("rtt-kids-mode"); await new Promise((r) => setTimeout(r, 20));
  assert.equal(d.body.classList.contains("mv-ad-free"), true);
  d.documentElement.classList.remove("rtt-kids-mode"); await new Promise((r) => setTimeout(r, 20));
  assert.equal(d.body.classList.contains("mv-ad-free"), false);
  dom.window.close();
});
await t("the chat bubble: a style inside its shadow root lifts it to 300px, only while ads can run", async () => {
  const dom = new JSDOM(mvInject(page("<main></main><chat-widget></chat-widget>"), "/our-story"), { url: "https://www.rallytakesthetrain.com/our-story", runScripts: "dangerously" });
  const { document: d } = dom.window; const c = d.querySelector("chat-widget"); const root = c.attachShadow({ mode: "open" });
  await new Promise((r) => setTimeout(r, 650));
  const st = root.getElementById("rtt-mv-chat"); assert.ok(st);
  assert.equal(st.textContent, ":host([data-rtt-mv]) .lc_text-widget,:host([data-rtt-mv]) .lc_text-widget--bubble{bottom:300px!important}");
  assert.ok(c.hasAttribute("data-rtt-mv"));
  d.documentElement.classList.add("rtt-adfree"); await new Promise((r) => setTimeout(r, 20));
  assert.ok(!c.hasAttribute("data-rtt-mv"));
  dom.window.close();
});
await t("privacy page: Mediavine's policy language, exactly as published, under third-party sites, once; listed in the contents", () => {
  assert.equal(createHash("sha256").update(MV_PRIVACY).digest("hex").slice(0, 16), "0072c400a53035c6");
  assert.ok(MV_PRIVACY.startsWith("<h3>Mediavine Programmatic Advertising (Ver 1.1)</h3>"));
  const pp = page('<ul><li><a href="#third">Third</a></li><li><a href="#email">Email</a></li></ul><h2 id="third">Third</h2><p>x</p>\n\n    <h2 id="email">Email</h2><p>y</p>');
  const o = mvPrivacy(pp, "/privacy");
  assert.ok(o.indexOf('<div id="mediavine" class="rtt-mv-pp">' + MV_PRIVACY + "</div>") > o.indexOf('<h2 id="third">'));
  assert.ok(o.indexOf(MV_PRIVACY) < o.indexOf('<h2 id="email">'));
  assert.ok(o.includes('<li><a href="#mediavine">Advertising (Mediavine)</a></li><li><a href="#email">'));
  assert.equal(mvPrivacy(o, "/privacy"), o);
  assert.equal(mvPrivacy(pp, "/our-story"), pp);
  assert.equal(mvInject(pp, "/privacy").split("Mediavine Programmatic Advertising (Ver 1.1)").length, 2);
});

await t("Dec 18: the 27 advertised train pages get Mediavine's disable-all code once, and no slot tagging", () => {
  assert.equal(MV_OFF_PATHS.size, 27);
  assert.ok(MV_OFF_DIV.includes('data-blocklist-all="1"'));
  const p = "/christmas-train-rides/oregon/holiday-express-portland";
  const out = mvInject(page("<main><h2>a</h2></main>", WRAP), p);
  assert.equal(out.split('id="mediavine-settings"').length, 2);
  assert.ok(out.indexOf(MV_OFF_DIV) > out.indexOf("<body>"));
  assert.ok(!out.includes('id="rtt-mv-js"') && !out.includes('id="rtt-mv-css"'));
  assert.ok(out.includes('id="rtt-mv-af"'));
  assert.equal(mvInject(out, p), out);
  assert.equal(mvOff(page('<div id="mediavine-settings"></div>'), p), page('<div id="mediavine-settings"></div>'));
  const other = mvInject(page("<main></main>"), "/christmas-train-rides/oregon/some-other-ride");
  assert.ok(!other.includes("mediavine-settings") && other.includes('id="rtt-mv-js"'));
  assert.ok(!mvInject(page("<main></main>"), "/christmas-train-rides").includes("mediavine-settings"));
});
console.log(`${n} passed`);
