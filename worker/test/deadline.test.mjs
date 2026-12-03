// The Dec 1 verification deadline text is replaced on every HTML page, in every language; other pages untouched.
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { noDeadline, deadlineFix } from "../src/index.js";
let n = 0;
const en = "d:['December 1 deadline.',' Any event that has not verified by December 1 comes off this list.']";
assert.equal(noDeadline(en), "d:['Verification in progress.',' We are reaching out to every organizer on this list to verify their event.']"); n++;
const how = '<h2 id="deadline">Deadline and removals</h2><p>Organizers are asked to verify by December 1, 2026. Listings that are not verified by then are removed from the guide. We may also remove any listing after a report.</p>';
const h2 = noDeadline(how);
assert.ok(!/December 1/.test(h2) && h2.includes("Verification and removals") && h2.includes("We may also remove any listing after a report.")); n++;
assert.ok(!/1 grudnia/.test(noDeadline('"v_eye":"Dla organizatorów · Weryfikacja do 1 grudnia"'))); n++;
const plain = "<p>Santa visits December 1 at 5 pm.</p>";
assert.equal(noDeadline(plain), plain); n++;                                  // event dates are not touched
const r = await deadlineFix(new Response(how, { status: 200, headers: { "content-type": "text/html; charset=utf-8" } }));
assert.ok((await r.text()).includes("Verification and removals")); n++;
const js = new Response("var a='December 1 deadline.'", { status: 200, headers: { "content-type": "application/javascript" } });
assert.equal(await deadlineFix(js), js); n++;                                 // non-HTML passes straight through
for (const f of ["/home/claude/dl/v_noel-avec-les-enfants-annemasse.html", "/home/claude/dl/v_christmas-events_organizer.html", "/home/claude/dl/v_how-we-verify-christmas-events.html"]) {
  if (!existsSync(f)) continue;                                                // live captures, only where present
  const o = noDeadline(readFileSync(f, "utf8"));
  for (const bad of ["December 1 deadline", "verify by December 1", "come off the guide on December 1", "comes off the guide on December 1", "Stichtag 1. Dezember", "Bestätigen bis 1. Dezember", "Weryfikacja do 1 grudnia"]) assert.ok(!o.includes(bad), f + ": " + bad);
  n++;
}
console.log(`ok December 1 deadline text replaced\n${n} passed`);
{
  const soon = '<html><head><title>x</title></head><body><div class="rtt-soon"><div class="box">Pronto</div></div><section class="rtt-pe-ride" id="ev-a"></section></body></html>';
  const H = { status: 200, headers: { "content-type": "text/html" } };
  const a = await (await deadlineFix(new Response(soon, H), "/christmas-events/navidad-con-ninos-ponce-pr")).text();
  assert.ok(a.includes('<meta name="googlebot" content="noindex, follow">'));   // uncounted coming-soon page
  const b = await (await deadlineFix(new Response(soon, H), "/texas-events/houston/best-christmas-activities")).text();
  assert.ok(!b.includes("googlebot"));                                         // only /christmas-events/<page>
  const c = await (await deadlineFix(new Response(a, H), "/christmas-events/navidad-con-ninos-ponce-pr")).text();
  assert.equal((c.match(/name="googlebot"/g) || []).length, 1);                 // idempotent
  console.log("ok uncounted coming-soon pages out of Google\n3 passed");
}
