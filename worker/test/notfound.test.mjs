import assert from "node:assert/strict";
import { nfQuery, nfInject } from "../src/notfound.js";
let n = 0; const t = (name, fn) => { fn(); n++; console.log("ok " + name); };
t("the broken address becomes words", () => {
  assert.equal(nfQuery("/christmas-events/santa-train-tulsa"), "santa train tulsa");
  assert.equal(nfQuery("/new-york-events/new-york-city/best-christmas-activities"), "new york city");
  assert.equal(nfQuery("/christmas-train-rides/oklahoma/"), "train rides oklahoma");
  assert.equal(nfQuery("/blog/2025/12/polar-express-denver.html?utm=x"), "polar express denver");
  assert.equal(nfQuery("/christmas-events/s%C3%A3o-paulo-natal"), "são paulo natal");
  assert.equal(nfQuery("/"), "");
  assert.ok(nfQuery("/" + "a-".repeat(200)).length <= 60);
});
const page = `<html><head></head><body><article id="page-regions"><div class="content"><section class="rtt-404" id="rtt-404"><h1 class="rtt-404__h1" id="rtt-404-title">Well. This is the <em>tunnel part.</em></h1><p>x</p></section></div></article></body></html>`;
t("404: the search row after the tunnel heading, filled with the words, opening on load", () => {
  const o = nfInject(page, "/christmas-events/santa-train-tulsa");
  assert.ok(o.indexOf('class="rtt-nf"') > o.indexOf("</h1>"));
  assert.match(o, /Looking for <b>santa train tulsa<\/b>\? Here is what we have\./);
  assert.match(o, /href="\/christmas-events-for-kids\?q=santa%20train%20tulsa" role="button" aria-haspopup="dialog" data-rtt-ss-open data-rtt-ss-q="santa train tulsa" data-rtt-ss-how="404"/);
  assert.ok(o.includes('id="rtt-nf-js"') && o.includes('id="rtt-find-css"') && o.includes('id="rtt-nf-css"'));
  assert.equal(nfInject(o, "/christmas-events/santa-train-tulsa"), o, "once");
});
t("404: no words, no auto open; markup in the address is escaped", () => {
  const o = nfInject(page, "/");
  assert.ok(o.includes('class="rtt-nf"') && !o.includes('id="rtt-nf-js"'));
  assert.ok(!nfInject(page, '/"><script>x</script>').includes("<script>x"));
});
t("404 without the tunnel page: at the start of the content", () => {
  const o = nfInject(`<html><head></head><body><div id="page-regions"><div class="content"><p>Not found</p></div></div></body></html>`, "/santa-tulsa");
  assert.ok(o.indexOf('class="rtt-nf"') < o.indexOf("Not found"));
});
console.log(n + " notfound tests passed");
