import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { audibleOffer, AUDIBLE_OFFER } from "../src/audibleoffer.js";
import { LIVE_AD_HTML } from "../src/livelink.js";

// the book-ads script's Audible branch, as Squarespace serves it (Dec 11 2026)
const script = `<script>/* the Audible holiday deal (3 months at $0.99/mo + $20 bonus) */ if(a.k==='audible'){
      box.setAttribute('aria-label','Audible deal: 3 months for $0.99 a month plus a $20 bonus');
      box.innerHTML='<a class="rtt-au" data-book-ad="audible" href="'+esc(a.href)+'" target="_blank" rel="sponsored noopener">'+
        '<span class="rtt-au__deal"><b>3 months for $0.99/mo</b> + a $20 Audible bonus</span>'+
        '<span class="rtt-au__p">Save over 80% on Audible Standard and load up on stories, chapter books and holiday classics for every car ride to the Christmas lights.</span>'+
        '<span class="rtt-au__btn">Claim the $0.99 deal <span aria-hidden="true">→</span></span>'; }
var TAG='rallytakesthe-20';</script>`;
const page = `<html><body><p>guide</p>${script}</body></html>`;
const out = audibleOffer(page);
assert.match(out, /'Audible deal: 4 months of Audible Standard for \$0\.99 a month plus a \$20 Audible bonus'/);
assert.match(out, /<b>4 months of Audible Standard for \$0\.99 a month<\/b> \+ \$20 Audible bonus/);
assert.match(out, /Biggest deal of the season is now even better: save over 80% plus a \$20 Audible bonus\. Load up on stories/);
assert.ok(out.includes("Claim the $0.99 deal") && out.includes("var TAG='rallytakesthe-20'"), "button and tag untouched");
assert.ok(!/3 months for \$0\.99/.test(out), "old offer gone from the card");
assert.equal(audibleOffer(out), out, "idempotent");
assert.equal(audibleOffer(page.replace("+ a $20 Audible bonus", "+ a $25 Audible bonus")), page.replace("+ a $20 Audible bonus", "+ a $25 Audible bonus"), "one string missing: left as it is");
assert.equal(audibleOffer(page + script), page + script, "a string repeated: left as it is");
assert.equal(audibleOffer("<html><body>no card</body></html>"), "<html><body>no card</body></html>");
// Christmas Live's copy says the same thing, with the same tagged link
// Dec 12 2026: the Christmas Live card no longer has an aria-label (WCAG 2.5.3: its name is now its visible words), so
// the "Audible deal: ..." label string is not on that card; the visible offer words below still must match.
assert.ok(!/class="rtt-au" aria-label=/.test(LIVE_AD_HTML), "name comes from the visible text");
assert.ok(LIVE_AD_HTML.includes(AUDIBLE_OFFER[1][1]) && LIVE_AD_HTML.includes(AUDIBLE_OFFER[2][1]), "Christmas Live card carries the same words");
assert.ok(LIVE_AD_HTML.includes('href="https://www.amazon.com/hz/audible/mlp?tag=rallytakesthe-20"'));
const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
assert.match(src, /html = passPrice\(audibleOffer\(stripAds\(html\)\)\);/, "at the start of externalize");
assert.match(src, /html = audibleOffer\(stripAds\(html\)\);/, "in mdTopBar");
console.log("ok audible offer");
