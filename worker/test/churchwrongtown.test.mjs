// Churches filed under a town of the same name in another state (src/church-wrong-town.js)
import test from "node:test"; import assert from "node:assert/strict";
import { WRONG_TOWN, MISPLACED, rightTown, wrongTownPage, wrongTownGuide } from "../src/church-wrong-town.js"; import { guideServices, profileOf } from "../src/church-profiles.js";
test("every entry names a town page in another state than the address of the page", () => {
  for (const [k, [name, path]] of Object.entries(WRONG_TOWN)) { assert.ok(name); assert.match(path, /^\/(christmas-eve-services\/[a-z-]+-[a-z]{2}|churches\/smaller-towns-[a-z]{2})$/); if (!MISPLACED[k]) assert.notEqual(path.slice(-2), k.slice(-2)); assert.equal(profileOf(k).city.path, path); assert.match(profileOf(k).zone.off, /^-0[5-8]:00$/); }
  assert.equal(rightTown("st-marys-chicago-il"), null);
});
test("a church in another state leaves the guide, with or without a page of its own", () => {
  const c = [{ church_id: "a", page_path: "/churches/walker-chapel-united-methodist-church-arlington-tx" }, { church_id: "b", page_path: null, away: true }, { church_id: "c", page_path: "/churches/first-baptist-arlington-tx" }];
  const s = guideServices(c, ["a", "b", "c"].map((x) => ({ church_id: x, service_date: "2026-12-24", start_time: "17:00" })), "/christmas-eve-services/arlington-tx"); assert.deepEqual(c.map((x) => x.church_id), ["c"]); assert.deepEqual(s.map((x) => x.church_id), ["c"]);
});
test("pages kept as Squarespace holds them: zone, offset, guide; nearby lists", () => {
  const o = wrongTownPage('<a href="/christmas-eve-services/aurora-co">x</a><div class="cev2"><time datetime="2026-12-25T11:00:00-07:00">11:00 AM</time> Mountain Time<section><h2 id="ch-near">n</h2></section><p>z</p>', "resurrection-lutheran-church-aurora-co");
  assert.equal(o, '<a href="/christmas-eve-services/aurora-il">x</a><div class="cev2"><time datetime="2026-12-25T11:00:00-06:00">11:00 AM</time> Central Time<p>z</p>');
  assert.equal(wrongTownPage('<a href="/churches/mclean-bible-church-arlington-campus-arlington-tx" class="n"><b>M</b></a><a href="/churches/ok-tx"><b>O</b></a>', "x-tx"), '<a href="/churches/ok-tx"><b>O</b></a>');
  const g = wrongTownGuide('<li><a href="/churches/first-southern-baptist-church-washington-dc">x</a></li><li>keep</li>', "/christmas-eve-services/washington-dc"); assert.equal(g, "<li>keep</li>");
});
test("a church whose address was looked up by name alone gets its own address, state and zone", () => {
  for (const [k, w] of Object.entries(MISPLACED)) { const r = rightTown(k); assert.equal(w.length === 6 || w.length === 7, true, k); assert.match(w[4], /^[A-Z]{2}$/); assert.match(w[5], /^(\d{5})?$/); assert.equal(w[1].slice(-2), w[4].toLowerCase()); assert.equal(r.place.locality, w[0]); assert.equal(r.place.lat, null); }
  assert.match(rightTown("st-augustine-parish-midlothian-us").address_line, /Beaver Falls, PA 15010 \(parish office/);
});
