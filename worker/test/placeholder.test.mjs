// Dec 14 2026: /$s-events/best-christmas-activities (an unfilled shell variable "$s" from PR #1227's description,
// followed by link scanners and people) 301s to the right state guide when the referer names one, otherwise to the
// events hub, never cached and never indexed. Run: node test/placeholder.test.mjs
import assert from "node:assert/strict";
import W from "../src/index.js";
import { isPlaceholderPath, placeholderTarget, stateGuideFromReferer, PLACEHOLDER_HUB } from "../src/placeholder.js";

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log("ok  ", name); };
const SITE = "https://www.rallytakesthetrain.com";

await t("every spelling of the placeholder is matched, real guides are not", () => {
  for (const p of ["/$s-events/best-christmas-activities", "/%24s-events/best-christmas-activities", "/%24S-events/best-christmas-activities",
    "/$s-events", "/$s-events/", "/${s}-events/best-christmas-activities", "/$%7Bs%7D-events/best-christmas-activities", "/%24%7Bs%7D-events/los-angeles/best-christmas-activities"])
    assert.equal(isPlaceholderPath(p), true, p);
  for (const p of ["/california-events/best-christmas-activities", "/s-events/best-christmas-activities", "/christmas-events/x", "/$state-events/best-christmas-activities", "/", "/christmas-events-for-kids"])
    assert.equal(isPlaceholderPath(p), false, p);
});

await t("the referer's state picks the state guide; anything else goes to the hub", () => {
  assert.equal(stateGuideFromReferer(SITE + "/california-events/best-christmas-activities"), "/california-events/best-christmas-activities");
  assert.equal(stateGuideFromReferer(SITE + "/texas-events/houston/best-christmas-activities?x=1"), "/texas-events/best-christmas-activities");
  assert.equal(stateGuideFromReferer("https://rallytakesthetrain.com/new-hampshire-events/best-christmas-activities"), "/new-hampshire-events/best-christmas-activities");
  for (const r of [null, "", "not a url", SITE, SITE + "/", "https://www.bing.com/", "https://github.com/california-events/best-christmas-activities",
    SITE + "/christmas-events/some-event-ca", SITE + "/nowhere-events/best-christmas-activities", SITE + "/$s-events/best-christmas-activities"])
    assert.equal(stateGuideFromReferer(r), null, String(r));
  assert.equal(placeholderTarget("/$s-events/best-christmas-activities", "https://www.bing.com/"), PLACEHOLDER_HUB);
  assert.equal(placeholderTarget("/$s-events/best-christmas-activities", SITE + "/florida-events/best-christmas-activities"), "/florida-events/best-christmas-activities");
  assert.equal(placeholderTarget("/california-events/best-christmas-activities", SITE + "/florida-events/best-christmas-activities"), null);
});

await t("the Worker answers 301, not cached, noindex, before anything else runs", async () => {
  const go = async (p, ref, method = "GET") => W.fetch(new Request(SITE + p, { method, headers: ref ? { referer: ref } : {} }), {}, { waitUntil() {} });
  let r = await go("/$s-events/best-christmas-activities");
  assert.equal(r.status, 301);
  assert.equal(r.headers.get("location"), SITE + "/christmas-events-for-kids");
  assert.equal(r.headers.get("x-robots-tag"), "noindex");
  assert.match(r.headers.get("cache-control"), /no-store/);
  r = await go("/%24s-events/best-christmas-activities", SITE + "/arizona-events/phoenix/best-christmas-activities");
  assert.equal(r.status, 301);
  assert.equal(r.headers.get("location"), SITE + "/arizona-events/best-christmas-activities");
  r = await go("/$s-events/best-christmas-activities?utm_source=x", null, "HEAD");
  assert.equal(r.status, 301);
  assert.equal(r.headers.get("location"), SITE + "/christmas-events-for-kids", "the query string is dropped");
});

console.log(`placeholder: ${n} tests passed`);
