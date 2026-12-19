// AdSense off at Mediavine launch (Dec 18 2026). src/adsense-off.js
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { adsenseOff, asScrub, ADSENSE_OFF, AS_OFF, AS_LOAD, AS_PUB } from "../src/adsense-off.js";
import { ADS_LOAD_OLD } from "../src/hubads.js";

let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("ok " + name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const HEAD = `<!-- RTT ad speed-up v1 (Nov) --><script>add('preload','https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1','script',true);</script><!-- /RTT ad speed-up v1 -->`
  + `<!-- RTT ad-blocking recovery v1 --><script>s.src='https://fundingchoicesmessages.google.com/i/pub-1?ers=1';</script><!-- /RTT ad-blocking recovery v1 -->`
  + `<!-- RTT AdSense v3 --><script>(function(w,d){var s=d.createElement('script');s.src='x';${ADS_LOAD_OLD}})(window,document)</script><!-- /RTT AdSense v3 -->`;
const page = (head, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8">${head}</head><body>${body}</body></html>`;

await t("the switch is on, and the loader text matches the header's", () => { assert.equal(ADSENSE_OFF, true); assert.equal(AS_LOAD, ADS_LOAD_OLD); });

await t("in the page: the AdSense-only header blocks, the loader line and plain script tags leave; the guard is first in <head>", () => {
  const out = adsenseOff(page(HEAD, '<p>hi</p><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1" crossorigin="anonymous"></script><script src="/keep.js"></script>'));
  assert.ok(out.startsWith('<!doctype html><html lang="en"><head>' + AS_OFF + '<meta charset="utf-8">'));
  assert.ok(!out.includes("RTT ad speed-up v1") && !out.includes("RTT ad-blocking recovery v1") && !out.includes("fundingchoicesmessages.google.com/i/pub-1"));
  assert.ok(out.includes("<!-- RTT old ad v3 -->") && out.includes("s.src='x';"), "the placement code stays: its containers are Mediavine's slots");
  assert.ok(!out.includes(AS_LOAD));
  assert.ok(!/<script[^>]*src="https:\/\/pagead2/.test(out) && out.includes('<script src="/keep.js"></script>'));
  assert.equal(adsenseOff(out), out, "running twice changes nothing");
  assert.equal(adsenseOff("<p>no head</p>"), "<p>no head</p>");
  assert.ok(AS_OFF.includes("data-rtt-inline"), "stays in the page, never moved to a shared file");
});

const dom = async (body) => {
  const d = new JSDOM(adsenseOff(page('<style>aside.rtt-ad{min-height:150px}</style>', body)), { runScripts: "dangerously", pretendToBeVisual: true, url: "https://www.rallytakesthetrain.com/our-story" });
  await sleep(30); return d.window;
};

await t("in the browser: Google's AdSense script and consent library are never requested; the element gets an error instead", async () => {
  const w = await dom("<p>x</p>"), d = w.document; assert.equal(w.rttOldAdsOff, 1);
  let err = 0;
  const s = d.createElement("script"); s.onerror = () => err++; s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1"; d.head.appendChild(s);
  assert.equal(s.getAttribute("src"), null); assert.equal(s.getAttribute("data-rtt-as-off"), "1");
  const f = d.createElement("script"); f.onerror = () => err++; f.src = "https://fundingchoicesmessages.google.com/i/pub-1?ers=1"; assert.equal(f.getAttribute("src"), null);
  await sleep(30); assert.equal(err, 2, "what an ad blocker produces, so each module's own tidy-up runs");
  for (const u of ["https://scripts.mediavine.com/tags/x.js", "https://securepubads.g.doubleclick.net/tag/js/gpt.js", "https://pagead2.googlesyndication.com/pagead/managed/js/gpt/x/pubads_impl.js", "/rtt/s/abc.js"]) {
    const o = d.createElement("script"); o.src = u; assert.ok(o.getAttribute("src") === u, "Mediavine and everything else load as before: " + u);
  }
});

await t("a display ad container becomes a plain Mediavine slot; other wrappers are hidden; house ads are left alone", async () => {
  const w = await dom('<aside class="rtt-ad rtt-ad--flow" id="a" aria-label="Advertisement"><p class="rtt-ad__label">Advertisement</p><ins class="adsbygoogle" style="display:block"></ins></aside>'
    + '<aside class="cp-ad" id="b" aria-label="Advertisement 1"><small>Advertisement</small><ins class="adsbygoogle"></ins></aside>'
    + '<aside class="rtt-ad rtt-ad--book" id="c"><a href="/shop">The book</a></aside><div id="e"><ins class="adsbygoogle"></ins></div>');
  const d = w.document, a = d.getElementById("a");
  assert.equal(a.children.length, 0, "label and <ins> are gone"); assert.ok(a.classList.contains("rtt-as-off") && a.classList.contains("rtt-ad--flow") && !a.classList.contains("rtt-ad--mv"));
  assert.equal(a.getAttribute("aria-label"), "Advertisement");
  assert.equal(d.getElementById("b").style.display, "none"); assert.equal(d.getElementById("b").getAttribute("data-rtt-as-off"), "1");
  assert.equal(d.getElementById("c").className, "rtt-ad rtt-ad--book"); assert.ok(d.getElementById("c").querySelector("a"));
  assert.equal(d.querySelector("#e ins").style.display, "none");
  // an ad added later (the site's own ad code runs after the page has loaded)
  const x = d.createElement("aside"); x.className = "rtt-ad rtt-ad--x"; x.innerHTML = '<p class="rtt-ad__label">Advertisement</p><ins class="adsbygoogle"></ins>'; d.body.appendChild(x);
  await sleep(30); assert.equal(x.children.length, 0); assert.ok(x.classList.contains("rtt-as-off"));
  assert.equal(d.querySelectorAll("ins.rttslot").length, 2, "only the two outside display containers remain, hidden");
});

await t("a container waiting for its ad (label, no <ins> yet), a ride page box and an unknown wrapper leave no empty space", async () => {
  const w = await dom('<aside class="rtt-ad rtt-ad--x rtt-pz" id="a" aria-label="Advertisement"><p class="rtt-ad__label">Advertisement</p></aside>'
    + '<div class="rtt-rp__feed" id="f" data-on><span class="rtt-rp__adl">Advertisement</span><div><ins class="adsbygoogle"></ins></div></div>'
    + '<div id="u"><div id="u2"><small>Advertisement</small><ins class="adsbygoogle"></ins></div><p>Real text stays</p></div>'
    + '<aside class="rtt-ad rtt-ad--mv mv-ad-slot" id="m" aria-label="Advertisement"></aside><aside class="rtt-ad rtt-ad--gg" id="g" aria-label="Advertisement"><a href="/gift-guides">Gifts</a></aside>');
  const d = w.document, a = d.getElementById("a");
  assert.equal(a.children.length, 0); assert.ok(a.classList.contains("rtt-as-off"));
  const css = d.getElementById("rtt-as-off-css").textContent;
  assert.ok(css.includes("aside.rtt-ad:not(.rtt-ad--book):not(.rtt-ad--gg):not(.rtt-ad--lf):not(:has(*)){min-height:0!important;height:0!important"), "any empty ad container that is not a house card takes no room");
  assert.ok(css.includes("aside.rtt-ad.rtt-as-off:not(.rtt-ad--book):not(.rtt-ad--gg):not(.rtt-ad--lf){"), "a container the site later turns into a house card keeps its own look");
  assert.equal(d.getElementById("f").style.display, "none"); assert.ok(/\.rtt-rp__feed,\.rtt-rp__ad\{display:none!important\}/.test(d.getElementById("rtt-as-off-css").textContent));
  assert.equal(d.getElementById("u2").style.display, "none", "a wrapper holding only the label and the ad"); assert.equal(d.getElementById("u").style.display, "", "its parent has real content");
  assert.equal(d.getElementById("m").className, "rtt-ad rtt-ad--mv mv-ad-slot", "Mediavine's own slots are left alone"); assert.equal(d.getElementById("g").className, "rtt-ad rtt-ad--gg");
  // the header fills this one later: the <ins> is taken out again
  const i = d.createElement("ins"); i.className = "adsbygoogle"; a.appendChild(i); await sleep(30); assert.equal(a.children.length, 0);
  // a label added after its container
  const x = d.createElement("aside"); x.className = "rtt-ad rtt-ad--city"; d.body.appendChild(x); const p = d.createElement("p"); p.className = "rtt-ad__label"; p.textContent = "Advertisement"; x.appendChild(p);
  await sleep(30); assert.equal(x.children.length, 0); assert.ok(x.classList.contains("rtt-as-off"));
});

await t("nothing of the old ad code is left in the page source (Mediavine, Dec 18: \"remove any additional remnants\")", async () => {
  const V3 = `<!-- RTT AdSense v3 (Nov 24, 2026). Loads AdSense Auto ads on EVERY page --><meta name="google-adsense-account" content="ca-${AS_PUB}"><script>(function(w,d){var PUB='ca-${AS_PUB}';`
    + `function box(){var b=d.createElement('aside');b.className='rtt-ad rtt-ad--flow';b.setAttribute('aria-label','Advertisement');b.innerHTML='<p class="rtt-ad__label">Advertisement</p><ins class="adsbygoogle" data-ad-client="'+PUB+'"></ins>';d.body.appendChild(b);(w.adsbygoogle=w.adsbygoogle||[]).push({})}`
    + `w.adsbygoogle=w.adsbygoogle||[];var s=d.createElement('script');s.async=true;s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+PUB;s.onload=function(){w.__loaded=1};${ADS_LOAD_OLD}`
    + `d.addEventListener('DOMContentLoaded',function(){box();box();w.__made=d.querySelectorAll('aside.rtt-ad').length;d.head.appendChild(s)})})(window,document)</script><!-- /RTT AdSense v3 -->`;
  const out = adsenseOff(page(V3, "<p>We used to show Google AdSense ads.</p>"));
  for (const bad of ["adsbygoogle", "googlesyndication", "google-adsense-account", AS_PUB, "RTT AdSense"]) assert.ok(!out.includes(bad), "gone from the source: " + bad);
  assert.ok(out.includes("<p>We used to show Google AdSense ads.</p>"), "words on the page are not touched");
  assert.ok(!/adsbygoogle|googlesyndication|adsense|fundingchoices/i.test(AS_OFF), "the guard is not a remnant itself");
  { const js = asScrub('<script>/* AdSense unit "RTT City" */var loadAdSenseX=1;</script><p>Google AdSense</p><script type="application/ld+json">{"a":"AdSense"}</script>');
    assert.equal(js, '<script>/* old ad unit "RTT City" */var loadAdSenseX=1;</script><p>Google AdSense</p><script type="application/ld+json">{"a":"AdSense"}</script>', "the word in script comments only; identifiers, page text and data are left"); }
  assert.equal(asScrub(asScrub(V3)), asScrub(V3));
  // and the placement code still runs: its containers are made, emptied, and the old script address asks for nothing
  const d = new JSDOM(out, { runScripts: "dangerously", pretendToBeVisual: true, url: "https://www.rallytakesthetrain.com/our-story" }); await sleep(60);
  const w = d.window; assert.equal(w.__made, 2); const as = w.document.querySelectorAll("aside.rtt-ad"); assert.equal(as.length, 2);
  for (const a of as) { assert.equal(a.children.length, 0); assert.ok(a.classList.contains("rtt-as-off")); assert.equal(a.getAttribute("aria-label"), "Advertisement"); }
  assert.ok(w.document.querySelector('script[src^="data:text/javascript,//"]'), "what was Google's script is an empty data: script");
});

await t("a stored copy with an earlier guard gets this one, once", () => {
  const OLD = '<script data-cfasync="false" data-rtt-inline id="rtt-as-off">(function(w,d){w.rttAdsenseOff=1;var RE=/pagead2\\.googlesyndication\\.com\\/pagead\\/js\\/adsbygoogle\\.js/;})(window,document)</script><style id="rtt-as-off-css">ins.adsbygoogle{display:none!important}</style>';
  const out = adsenseOff(page(OLD + "<title>x</title>", '<p>$1 and $& stay</p><ins class="adsbygoogle"></ins>'));
  assert.ok(out.startsWith('<!doctype html><html lang="en"><head>' + AS_OFF + '<meta charset="utf-8"><title>x</title>'));
  assert.equal(out.split('id="rtt-as-off"').length, 2); assert.ok(!/adsbygoogle|googlesyndication|rttAdsenseOff/.test(out)); assert.ok(out.includes("<p>$1 and $& stay</p>"));
  assert.equal(adsenseOff(out), out);
});

console.log(n + " passed");

// Dec 19 2026: inside a grid (a state post's ride list) the old "margin:34px auto" shrank the slot to 0px wide and
// Mediavine's ad hung off the right edge of a phone. The slot has no side margins and stretches.
{
  const { AS_OFF } = await import("../src/adsense-off.js");
  const rule = AS_OFF.slice(AS_OFF.indexOf("aside.rtt-ad.rtt-as-off:not("), AS_OFF.indexOf("}", AS_OFF.indexOf("aside.rtt-ad.rtt-as-off:not(")));
  for (const k of ["margin-left:0!important", "margin-right:0!important", "justify-self:stretch!important", "max-width:100%!important"]) if (!rule.includes(k)) throw new Error("the ad slot rule lost " + k);
  console.log("ok ad slot fills its column inside a grid");
}
