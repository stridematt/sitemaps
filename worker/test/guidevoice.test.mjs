// The guides' own voice (src/guide-voice.js, guideVoice): the shared sentences are replaced per guide, on the page and in
// the FAQPage schema, keeping the page's own counts. Run: node test/guidevoice.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const { GUIDE_VOICE } = await import("../src/guide-voice.js");
const P = "/pennsylvania-events/pittsburgh/best-christmas-activities", V = GUIDE_VOICE[P];
const ld = { "@context": "https://schema.org", "@graph": [{ "@type": "FAQPage", "@id": "x#faq", mainEntity: [
  { "@type": "Question", name: "What are the most romantic Christmas things to do in Pittsburgh?", acceptedAnswer: { "@type": "Answer", text: "Date night." } },
  { "@type": "Question", name: "What are the biggest Pittsburgh Christmas events for kids in 2026?", acceptedAnswer: { "@type": "Answer", text: "A, B and C lead the list above." } },
  { "@type": "Question", name: "Are there free Christmas activities for kids in Pittsburgh?", acceptedAnswer: { "@type": "Answer", text: "Yes. 5 of the 33 events on this page are free." } }] }] };
const page = `<html><head><script type="application/ld+json">${JSON.stringify(ld)}</script></head><body>`
  + `<h2 id="rtt-big-h">Biggest Christmas events and activities in Pittsburgh</h2><p>The 8 events Pittsburgh families look for first. Every date is checked against the host. Tap one for times, cost and a parent tip.</p><details class="rtt-fold"><summary><span>Our top picks this season</span></summary><p>picks</p></details>`
  + `<dl><div><dt>What are the biggest Pittsburgh Christmas events for kids in 2026?</dt><dd>A, B and C lead the list above.</dd></div><div><dt>Are there free Christmas activities for kids in Pittsburgh?</dt><dd>Yes. 5 of the 33 events on this page are free. <a href="#free-events">Jump to the free events</a>.</dd></div>`
  + `<div><dt>When does the Christmas season start in Pittsburgh?</dt><dd>The first event on this page is X on November 13.</dd></div></dl>`
  + `<details><summary>When is Holiday Lights at Kennywood?</summary><p>Keep this answer.</p></details></body></html>`;
const out = M.guideVoice(page, P, "2026-12-10");
const esc = (t) => t.replace(/&/g, "&amp;").replace(/'/g, "&#39;").replace(/"/g, "&quot;");
const has = (t) => out.includes(t) || out.includes(esc(t)) || out.includes(t.replace(/'/g, "&#39;"));
assert.ok(has(V.top) && !out.includes("look for first"), "top line in the guide's own words");
assert.ok(has(V.biggest) && !out.includes("lead the list above"), "biggest answer");
const fr = V.free.replace("{free}", "5").replace("{total}", "33");
assert.ok(has(fr) && out.includes('<a href="#free-events">See the free events</a>'), "free answer keeps the page's counts and its jump link");
assert.ok(has(V.season), "season answer");
assert.ok(out.includes("Keep this answer.") && out.includes("<span>Our top picks this season</span>"), "other questions and summaries untouched");
const j = JSON.parse(out.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"][0].mainEntity;
assert.equal(j[0].acceptedAnswer.text, "Date night.", "other schema answers untouched");
assert.equal(j[1].acceptedAnswer.text, V.biggest, "schema matches the page");
assert.equal(j[2].acceptedAnswer.text, fr);
assert.equal(M.guideVoice(page, P, "2026-12-27"), page, "after the season, the built sentences");
assert.equal(M.guideVoice(page, "/no-such-events/x/best-christmas-activities", "2026-12-10"), page, "other guides untouched");
// a top line someone already rewrote by hand stays
const hand = page.replace("The 8 events Pittsburgh families look for first. Every date is checked against the host. Tap one for times, cost and a parent tip.", "Our own words.");
assert.ok(M.guideVoice(hand, P, "2026-12-10").includes("<p>Our own words.</p>"), "hand-written top line kept");
// house rules on every entry: no dashes, no exclamation marks, no magic/magical outside a proper name, counts as tokens
for (const [p, v] of Object.entries(GUIDE_VOICE)) { assert.ok(/^\/[a-z-]+-events\/[a-z-]+\/best-christmas-activities$/.test(p), p);
  for (const [k, t] of Object.entries(v)) { if (k === "until") continue; assert.ok(!/[–—!]/.test(t), p + " " + k + ": dash or !");
    assert.ok(!/magic/i.test(t.replace(/Phipps Holiday Magic/g, "")), p + " " + k + ": magic");
    assert.ok(!/\bwe (?:went|visited|were there)\b|\bwhen we went\b/i.test(t), p + " " + k + ": claims a visit");
    if (k === "free") assert.ok(/\{free\}/.test(t) && /\{total\}/.test(t), p + " free: counts as tokens"); } }
console.log("ok   guide voice: " + Object.keys(GUIDE_VOICE).length + " guides");
