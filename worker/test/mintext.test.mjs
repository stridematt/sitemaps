import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
const grab = (name) => { const i = src.indexOf("var " + name + " = "); const j = src.indexOf(";\n", i); return src.slice(i, j + 1); };
const fn = src.slice(src.indexOf("function minText("), src.indexOf("__name(minText"));
const __name = () => {};
const minText = new Function("__name", grab("MIN_TEXT_SEL") + grab("MIN_TEXT_STRONG") + grab("MIN_TEXT_CSS") + fn + "return minText;")(__name);
const page = '<html><head><title>x</title></head><body><p class="rtt-post__meta"><span>Updated</span></p></body></html>';
const out = minText(page);
assert.ok(out.includes('<style id="rtt-min12">'), "adds the style");
assert.ok(out.indexOf("rtt-min12") < out.indexOf("</head>"), "in the head");
assert.ok(/body \.rtt-post__meta[^{]*\{font-size:12px!important\}/.test(out), "12px rule");
assert.equal(minText(out), out, "adds it once");
// Dec 9 2026: the labels the page's own styles shrink with !important get a selector one class stronger
for (const s of ["aside.rtt-ad.rtt-ad p.rtt-bk__d.rtt-bk__d", "aside.rtt-ad.rtt-ad p.rtt-ad__label.rtt-ad__label", ".rtt-py__badge.rtt-py__badge span"]) assert.ok(out.includes("html body " + s), s);
// Dec 9 2026 (Alabama weekend pages at 390px): the "Watch live" pill on every weekend page was 11.5px
assert.ok(/a\.rtt-ag__w\{[^}]*font:800 12px\/1 /.test(src), "the Watch live pill is 12px");
const plain = "<html><head></head><body><p>hi</p></body></html>";
assert.equal(minText(plain), plain, "pages without site blocks are left alone");
console.log("mintext ok");
