// The Merry Christmas languages hub without site-wide code (Dec 23 2026): src/lang-hub-lean.js
import assert from "node:assert/strict";
import { langHubLean, langPageTrim, LEAN_PATH, KEEP } from "../src/lang-hub-lean.js";
let n = 0; const t = (name, f) => { f(); n++; console.log("ok " + name); };
const AD = `<script>if(/[?&]rtt_ads=(off|on)(?:&|$)/.exec(location.search)){}</script><script>var K='rtt-consent-v1',O='rtt-optout-v1',PC='x';</script>`
  + `<script>var KP=['/coloring-pages','/x'];</script><script>st.id='rtt-eu-one';</script><script>var MARK='RTT Ad-Free Season Pass member page', K='rtt-adfree';</script>`
  + `<script>var s=d.createElement('script');s.async=true;s.src='https://scripts.mediavine.com/tags/abc.js';</script>`;
const page = (ad = AD) => `<html><head><meta charset="utf-8"><title>T</title><link rel="canonical" href="x">`
  + `<script defer src="//assets.squarespace.com/universal/scripts-compressed/commerce-1.js"></script><link rel="stylesheet" href="//assets.squarespace.com/universal/styles-compressed/commerce-1.css">`
  + `<link rel="stylesheet" href="https://static1.squarespace.com/static/versioned-site-css/1/site.css">${ad}<script async src="https://www.googletagmanager.com/gtag/js?id=G"></script>`
  + `<script>/* a new site-wide block nobody listed */ popup()</script><script id="rtt-hn">nav()</script><style id="rtt-hn-css">a{}</style></head>`
  + `<body><header id="header"><button class="header-burger-btn"></button></header><main id="page" class="c"><div id="mc-grid"></div><script>pageOwn()</script></main>`
  + `<footer class="sections" id="footer-sections"><section><footer class="rtt-ft">f</footer><script type="application/ld+json">{"a":1}</script></section></footer> </div>`
  + `<div id="popup">Sign up</div><template><b>gate</b></template><script src="/site.js"></script><script id="rtt-mv-js">slots()</script><script id="rtt-passpop">pop()</script></body></html>`;
t("only the keep list, the page's own code and structured data stay", () => {
  const o = langHubLean(page(), LEAN_PATH);
  for (const gone of ["commerce-1", "nobody listed", "/site.js", "rtt-passpop", "Sign up", "gate"]) assert.ok(!o.includes(gone), gone);
  for (const kept of ["site.css", "gtag/js", 'id="rtt-hn"', 'id="rtt-hn-css"', "pageOwn()", '{"a":1}', 'id="rtt-mv-js"', 'class="rtt-ft"', "canonical", 'id="rtt-lean-js"']) assert.ok(o.includes(kept), kept);
});
t("the ad code runs first, in order, before any stylesheet, and Mediavine's tag is high priority", () => {
  const o = langHubLean(page(), LEAN_PATH), at = ["rtt_ads=", "KP=['/coloring-pages'", "rtt-consent-v1", "rtt-eu-one", "RTT Ad-Free Season Pass", "scripts.mediavine.com/tags/", "site.css"].map((x) => o.indexOf(x));
  assert.deepEqual(at, [...at].sort((a, b) => a - b)); assert.ok(at[0] > o.indexOf('charset="utf-8"'));
  assert.equal(o.split("scripts.mediavine.com/tags/").length, 2); assert.ok(o.includes("s.fetchPriority='high'"));
});
t("other pages, a second pass, and a page whose ad code, footer or grid is missing are left as they are", () => {
  assert.equal(langHubLean(page(), "/merry-christmas/french"), page());
  const o = langHubLean(page(), LEAN_PATH); assert.equal(langHubLean(o, LEAN_PATH), o);
  for (const p of [page(AD.replace("RTT Ad-Free Season Pass member page", "x")), page().replace("footer-sections", "x"), page().replace("mc-grid", "x")]) assert.equal(langHubLean(p, LEAN_PATH), p);
});
t("language pages get the same treatment; archives and other posts do not", () => {
  const own = page().replace('id="mc-grid"', 'id="rtt-post-merry-christmas-french"'), o = langHubLean(own, "/merry-christmas/french");
  assert.ok(o.includes('id="rtt-lean-js"') && !o.includes("commerce-1") && !o.includes("rtt-passpop") && o.includes("pageOwn()"));
  assert.equal(langHubLean(page(), "/merry-christmas/french"), page());
  for (const p of ["/merry-christmas", "/merry-christmas/category/europe", "/blog/french"]) assert.equal(langHubLean(own, p), own);
});
t("language pages: the events panel, Christmas Eve box, book card and Black Friday row are out, the rest stays", () => {
  const P = "/merry-christmas/french", A = '<main id="page"><style id="mcx-css">x</style><div id="rtt-post-merry-christmas-french"><h2>A</h2>', Z = '<div class="rtt-post__faq">q</div><h2>Sources</h2></div></main>';
  const cut = '<section class="mcx" id="mc-events"><section>near</section></section><script id="mcx-js">s</script><!--/mcx--><section class="mc-stop"><div>e</div></section>';
  const f = A + cut + "<h2>B</h2>" + '<div class="rtt-post__cta"><p>book</p></div><!--rtt-bf-row--><a>bf</a><!--/rtt-bf-row-->' + Z;
  assert.equal(langPageTrim(f, P), A.replace('<style id="mcx-css">x</style>', "") + "<h2>B</h2>" + Z);
  const hub = langPageTrim(f, LEAN_PATH); assert.ok(!hub.includes("rtt-bf-row") && hub.includes('id="mc-events"') && hub.includes("rtt-post__cta"));
  const more = '<h2 id="mc-more">Celebrate with kids</h2><ul class="hx-more">';
  assert.ok(!langPageTrim(A + more + "</ul>" + Z, P).includes("mc-more")); assert.ok(langPageTrim(A + more + "<li>x</li></ul>" + Z, P).includes("mc-more"));
  assert.equal(langPageTrim(f, "/blog/french"), f);
});
t("Christmas Eve section: the same treatment on every template, its own scripts kept, the footer translator only where needed", () => {
  const mk = (m) => page().replace('<div id="mc-grid"></div>', m).replace('<script id="rtt-passpop">', '<script id="rtt-ft-i18n">tr()</script><style id="rtt-eve-mv">a{}</style><script id="rtt-passpop">');
  const de = '<div class="mv-dual-edge cev2" lang="de-DE"><div class="ch"><!--RTT_HOME_BOOK--><section id="rtt-look-inside">reader</section><script>getElementById(\'rtt-look-inside\')</script><!--/RTT_HOME_BOOK--></div></div>';
  const o = langHubLean(mk(de), "/kirchen-in-deutschland/x", true);
  for (const gone of ["commerce-1", "/site.js", "rtt-passpop", "Sign up", "rtt-look-inside"]) assert.ok(!o.includes(gone), gone);
  for (const kept of ["pageOwn()", 'id="rtt-ft-i18n"', 'id="rtt-eve-mv"', 'id="rtt-mv-js"', 'id="rtt-lean-js"', "rally-takes-the-train.png"]) assert.ok(o.includes(kept), kept);
  for (const m of ['<div class="cp mv-dual-edge" id="c3v2"></div>', '<div class="ke-gated cev2 c2q"></div>', '<div class="mv-dual-edge cev"></div>', '<div class="blog-list x"></div>', '<article class="rtt-lp" id="rtt-christmas-eve-services"></article>', '<div class="cevf"></div>']) {
    const e = langHubLean(mk(m), "/christmas-eve-services/x", true); assert.ok(e.includes('id="rtt-lean-js"') && !e.includes('id="rtt-ft-i18n"'), m);
  }
  const other = mk('<div class="empty"></div>'); assert.equal(langHubLean(other, "/churches/x", true), other); assert.equal(langHubLean(mk(de), "/blog/x"), mk(de));
});
t("no keep entry is empty", () => { for (const k of KEEP) assert.ok(k.length > 6, k); });
console.log(`${n} passed`);
