import assert from "node:assert/strict";
import { noSticky } from "../src/nosticky.js";

const bar = '<aside class="rtt-sticky" id="rtt-sticky" aria-label="Buy Rally Takes the Train"><img src="x.png"><div class="rtt-sticky__text"><span class="rtt-sticky__title">Read my book!</span></div><a class="rtt-sticky__btn" href="https://www.amazon.com/dp/B0BLJG8VKL">Buy my book</a><button class="rtt-sticky__x" type="button"><svg></svg></button></aside>';
const page = `<html><head><style>#rtt-sticky { display: none !important; }</style></head><body><main><aside class="other">keep me</aside></main>${bar}<div class="ke-gate" id="ke-gate"></div><a class="rtt-ft__btn" href="https://www.amazon.com/dp/B0BLJG8VKL">Book</a></body></html>`;

const out = noSticky(page);
assert.ok(!out.includes("Read my book"), "bar text gone");
assert.ok(!out.includes('<aside class="rtt-sticky"'), "bar element gone");
assert.ok(out.includes('<aside class="other">keep me</aside>'), "other asides kept");
assert.ok(out.includes('<div class="ke-gate" id="ke-gate"></div>'), "following markup kept");
assert.ok(out.includes('rtt-ft__btn'), "footer book button kept");
assert.equal(noSticky(out), out, "idempotent");
const plain = "<html><body><p>no bar</p></body></html>";
assert.equal(noSticky(plain), plain, "pages without the bar untouched");
console.log("ok nosticky");
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
assert.match(src, /return mvInject\(cookieSlim\(noSticky\(noAdTips\(html\)\)\)/, "runs on every page via siteDietOnly");
console.log("ok nosticky wired");
