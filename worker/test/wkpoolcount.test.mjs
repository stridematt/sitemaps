// A capped state weekend page (wk-cities poolTop) lists its 50 biggest events, but its title, main heading, description,
// summary and structured data count every event in the state this weekend. Run: node test/wkpoolcount.test.mjs
import assert from "node:assert/strict";
import { M, cityPage, loadAllMoves, freezeClock, EMPTY_DATA, nodes } from "./lib/wkfixture.mjs";
await loadAllMoves(); freezeClock();

const BASE = "/christmas-events/alabama-al", C = M.wkCities().cities[BASE];
assert.ok(C && C.pool && C.poolTop === 50, "Alabama is a capped state weekend page");
// the page's own list (what the capped merge keeps): 3 events on the weekend, 1 free
const ev = (k, free, d = [["2026-12-12", "17:00", "20:00"]]) => [`al-${k}`, `event-${k}-al`, `Event ${k} Lights in Dothan`, d, free, "December 12, 2026", "2026-12-12T17:00:00-06:00", "2026-12-12T20:00:00-06:00", "36303", "Dothan", "AL"];
const own = [ev("a", true), ev("b", false), ev("c", false, [["2026-12-13", "10:00", "12:00"]])];
// the whole state (every pool guide merged, uncapped): those 3 plus 70 more on the weekend, 20 of them free, and 5 after it
const more = Array.from({ length: 70 }, (_, i) => ev("m" + i, i < 20, [[i % 2 ? "2026-12-12" : "2026-12-13", "10:00", "12:00"]]));
const later = Array.from({ length: 5 }, (_, i) => ev("z" + i, true, [["2026-12-19", "10:00", "12:00"]]));
const capped = cityPage(BASE, own), all = cityPage(BASE, [...own, ...more, ...later]);

const before = M.mdWeekendPage(capped, BASE, null, null, EMPTY_DATA);
const p = M.mdWeekendPage(capped, BASE, null, null, EMPTY_DATA, all);
const t = (h) => ((h.match(/<title>([^<]*)<\/title>/) || [])[1] || "").replace(/&amp;/g, "&");
const d = (h) => ((h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
const h1 = (h) => ((h.match(/<h1 class="rtt-wk__h1">([^<]*)<\/h1>/) || [])[1] || "");

// before: the counts were the page's own list
assert.match(h1(before), /^3 Christmas Events in Alabama /, "before: " + h1(before));
// after: the whole state's 73 weekend events (the 5 the week after are not counted), 21 free
assert.match(h1(p), /^73 Christmas Events in Alabama Today and This Weekend \(Dec 12 and 13\)$/, "heading: " + h1(p));
assert.match(t(p), /^73 /, "title: " + t(p));
assert.ok(t(p).length <= 60, "title within 60: " + t(p));
assert.match(d(p), /^73 Christmas events in Alabama this weekend, Dec 12 and 13, 21 free/, "description: " + d(p));
assert.ok(d(p).length <= 160, "description length " + d(p).length);
for (const k of ["og:description", "twitter:description"]) { const m = p.match(new RegExp(`<meta (?:property|name)="${k}" content="([^"]*)"`)); if (m) assert.equal(m[1], d(p), k + " follows the description"); }
for (const k of ["og:title", "twitter:title"]) { const m = p.match(new RegExp(`<meta (?:property|name)="${k}" content="([^"]*)"`)); if (m) assert.equal(m[1].replace(/&amp;/g, "&"), t(p), k + " follows the title"); }
// the summary under the heading and the page's structured description say the state count and that the rest is on the region pages
const sum = (p.match(/<p class="rtt-ag__sum"[^>]*>([\s\S]*?)<\/p>/) || [])[1] || "";
assert.match(sum, /73 Christmas events/, "summary: " + sum);
assert.match(sum, /The 3 biggest are below; every region's own weekend page, linked at the bottom, has the rest\./, "summary says where the rest are");
const cp = nodes(p).find((n) => n["@type"] === "CollectionPage");
assert.match(cp.description, /73 Christmas events/, "CollectionPage description");
const faq = nodes(p).find((n) => n["@type"] === "FAQPage").mainEntity.map((q) => q.acceptedAnswer.text).join(" ");
assert.match(faq, /73 events on Saturday, December 12 and Sunday, December 13, 21 of them free/, "FAQ answer counts the state");
// the list itself is unchanged: the same rows as without the state counts
const rows = (h) => (h.match(/<li class="rtt-ag__i/g) || []).length;
assert.equal(rows(p), rows(before), "the page still lists only its own (capped) events");
const wkLd = nodes(p).find((n) => n["@id"] && /#weekend$/.test(n["@id"]));
assert.ok(wkLd.numberOfItems <= 3, "the weekend ItemList is the shown list: " + wkLd.numberOfItems);
// a smaller or missing state merge never lowers the count; a page without poolTop never gets one (serveWeekend)
assert.equal(h1(M.mdWeekendPage(capped, BASE, null, null, EMPTY_DATA, cityPage(BASE, own.slice(0, 1)))), h1(before), "smaller merge ignored");
assert.equal(M.wkPoolWeekendN("<html></html>", "2026-12-09", 780, ["2026-12-12", "2026-12-13"]), null, "no cards, no counts");
// the region links under the list say how many there are in all
assert.match(M.wkPoolLinks(C, 412), /This page has the 50 biggest of the 412 Christmas events in Alabama on today and this weekend\./);
assert.match(M.wkPoolLinks(C, 30), /This page has the 50 biggest Christmas events in Alabama/);
// every capped state page takes the uncapped merge (serveWeekend reads poolTop)
for (const c of Object.values(M.wkCities().cities).filter((x) => x.pool)) assert.ok(c.poolTop > 0, c.base + " capped");
console.log("ok   state weekend pages count the whole state: before " + h1(before).split(" ")[0] + ", after " + h1(p).split(" ")[0]);
