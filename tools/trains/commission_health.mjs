// Commission health check (Dec 7 2026, Matt: "is our commission tracking always in place?").
// Rally earns on a FareHarbor booking only when the booking link carries the referral tags (asn=fhdn and
// asn-ref=rallytakesthetrain-usd). The Worker adds them (worker/src/fhdn.js, fhTag in worker/src/index.js) and opens
// the booking in place (TR_LF in worker/src/trains.js). This checks the live site every hour:
//   1. a handful of train pages answer and come from the Worker's train layer
//   2. every FareHarbor booking link on them carries both tags (links in the page and in the hub finder's data)
//   3. every inline script on them parses (an unescaped regex killed the booking overlay for two hours on Dec 7)
//   4. a page with FareHarbor links has the booking overlay script, and the hub has its Book instantly buttons
//   5. the FareHarbor seat check (trFhTick, /christmas-train-rides/fh-avail.json) is running and finds seats
//   6. one ride with seats still shows them through Rally's referral channel on FareHarbor itself
// Writes health.md; exits 1 on any failure (the workflow then opens or updates an issue, and GitHub emails it).
// Run: node tools/trains/commission_health.mjs
import fs from "node:fs";
import vm from "node:vm";

const SITE = "https://www.rallytakesthetrain.com";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 rtt-commission-health";
const TAG_A = "asn=fhdn", TAG_B = "asn-ref=rallytakesthetrain-usd";
const problems = [], notes = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(path, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(SITE + path + (path.includes("?") ? "&" : "?") + "rtt-health=" + Date.now(), { headers: { "user-agent": UA, accept: "text/html,application/json" } });
      if (r.status === 429 || r.status >= 500) { await sleep(4000 * (i + 1)); continue; }
      return { status: r.status, headers: r.headers, text: await r.text() };
    } catch (e) { await sleep(3000); }
  }
  return { status: 0, headers: new Headers(), text: "" };
}
const un = (s) => s.replace(/&amp;/g, "&");
function fhLinks(html) {
  const out = [];
  for (const m of html.matchAll(/href="(https?:\/\/(?:[a-z0-9-]+\.)?fareharbor\.com\/embeds\/book\/[^"]*)"/g)) out.push(un(m[1]));
  // the hub finder's data (JSON in a script) carries the Book instantly links too
  for (const m of html.matchAll(/"(https:\/\/fareharbor\.com\/embeds\/book\/[^"]*)"/g)) out.push(un(m[1]).replace(/\\u0026/g, "&"));
  return out;
}
function scripts(html) {
  const out = [];
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    const attrs = m[1];
    if (/\bsrc=/.test(attrs) || /type="(?:application\/(?:ld\+)?json|text\/template|text\/x-template)"/.test(attrs) || !m[2].trim()) continue;
    // Cloudflare Rocket Loader renames the type of scripts it delays; they are still JavaScript
    if (/type="[^"]*"/.test(attrs) && !/type="(?:text\/javascript|module|[0-9a-f]+-text\/javascript)"/.test(attrs)) continue;
    out.push([(/id="([^"]+)"/.exec(attrs) || [])[1] || "(no id)", m[2], /type="module"/.test(attrs)]);
  }
  return out;
}

const avail = await get("/christmas-train-rides/fh-avail.json");
let A = null; try { A = JSON.parse(avail.text); } catch (e) { }
const fhdn = JSON.parse(fs.readFileSync(new URL("./fhdn.json", import.meta.url), "utf8"));
const data = JSON.parse(fs.readFileSync(new URL("./trains.json", import.meta.url), "utf8"));
const rides = new Map(data.trains.map((t) => [t.id, t]));
// two rides with seats through Rally's channel, for their pages and the FareHarbor check
const open = A && A.rides ? Object.entries(A.rides).filter(([, v]) => v[0] > 0).map(([k]) => k).filter((k) => rides.get(k) && rides.get(k).page) : [];
const pick = [open[0], open[Math.floor(open.length / 2)]].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i);
const st = pick.length ? rides.get(pick[0]).state : "colorado";

// 5. the seat check
if (!A) problems.push(`The FareHarbor seat check status (/christmas-train-rides/fh-avail.json) did not load (HTTP ${avail.status}).`);
else {
  notes.push(`Seat check: ${A.checked} of ${A.in_season} FareHarbor rides in season checked; ${A.with_seats} with seats through Rally's link, ${A.railroad_only} only on the railroad's own page, ${A.sold_out} sold out; newest check ${A.newest_min} min ago, oldest ${A.oldest_min} min.`);
  if (A.newest_min == null || A.newest_min > 30) problems.push(`The FareHarbor seat check has not run in ${A.newest_min ?? "?"} minutes (it runs every 10). Pages fall back to the ride data, so Book instantly may point at empty calendars.`);
  if (A.in_season && A.checked < A.in_season * 0.8) problems.push(`The seat check covers only ${A.checked} of ${A.in_season} FareHarbor rides in season.`);
  if (A.stale > A.checked * 0.2) problems.push(`${A.stale} ride checks are older than 6 hours.`);
  if (A.in_season && A.with_seats === 0) problems.push("The seat check finds no ride with seats through Rally's referral link. FareHarbor may have dropped Rally's affiliate channel, or the check is failing.");
}

// 1 to 4. the pages
const pages = [["/christmas-train-rides", "hub"], [`/blog/christmas-train-ride-${st}`, "guide"], [`/christmas-train-rides/${st}/this-weekend`, "weekend"], ["/christmas-train-rides/near/denver", "city"],
  ...pick.map((id) => [rides.get(id).page, "ride"])];
const rows = [];
for (const [path, kind] of pages) {
  const r = await get(path); await sleep(1500);
  const row = { path, kind, status: r.status, links: 0, untagged: 0, bad: [], lf: false, bi: 0 };
  rows.push(row);
  if (r.status !== 200) { problems.push(`${path} answered HTTP ${r.status}.`); continue; }
  const layer = r.headers.get("x-rtt-trains") || "";
  if (kind !== "ride" && kind !== "city" && kind !== "weekend" && (!layer || /-off$/.test(layer))) problems.push(`${path} came without the Worker's train layer (x-rtt-trains: ${layer || "missing"}), so its links may be untagged.`);
  if (r.headers.get("x-rtt-fallback")) notes.push(`${path} was served from the last good copy (${r.headers.get("x-rtt-err") || "layer error"}).`);
  const L = fhLinks(r.text); row.links = L.length;
  const bad = [...new Set(L.filter((u) => !(u.includes(TAG_A) && u.includes(TAG_B))))]; row.untagged = bad.length;
  if (bad.length) problems.push(`${path}: ${bad.length} FareHarbor booking link(s) without Rally's referral tags, e.g. ${bad[0].slice(0, 140)}`);
  for (const [id, code, mod] of scripts(r.text)) { try { new vm.Script(code, { filename: id }); } catch (e) { if (!mod) row.bad.push(`${id}: ${e.message}`); } }
  if (row.bad.length) problems.push(`${path}: inline script(s) that do not parse: ${row.bad.slice(0, 3).join("; ")}`);
  row.lf = r.text.includes('id="rtt-lf-js"');
  if (L.length && !row.lf) problems.push(`${path} has ${L.length} FareHarbor links but no booking overlay script (rtt-lf-js), so bookings leave the page.`);
  row.bi = (r.text.match(/data-buy-go="/g) || []).length;
  if (kind === "hub" && (r.text.match(/data-buy-go="hub_book_now"/g) || []).length < 3) problems.push(`The hub's "Book a Christmas train instantly" section has fewer than 3 trains.`);
  if (kind === "ride" && !/data-tix-go/.test(r.text)) problems.push(`${path} has no ticket button.`);
}

// 6. FareHarbor itself: Rally's referral channel still sells the first ride with seats
if (pick.length) {
  const fh = fhdn.rides[pick[0]], items = Array.isArray(fh[1]) ? fh[1] : [fh[1]], now = new Date();
  let days = 0;
  for (const it of items) for (const k of [0, 1]) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + k, 1));
    try { const r = await fetch(`https://fareharbor.com/api/v1/companies/${fh[0]}/items/${it}/calendar/${d.getUTCFullYear()}/${String(d.getUTCMonth() + 1).padStart(2, "0")}/?asn=fhdn&asn-ref=rallytakesthetrain-usd`, { headers: { "user-agent": UA, accept: "application/json" } });
      const j = await r.json(); for (const w of j.calendar.weeks) for (const x of w.days) if (x.is_bookable) days++; } catch (e) { }
  }
  notes.push(`FareHarbor referral channel for ${pick[0]}: ${days} bookable day(s) this month and next.`);
  if (!days && A && A.with_seats > 0) problems.push(`FareHarbor shows no bookable days for ${pick[0]} through Rally's referral link, though the seat check found some. Check the affiliate account.`);
}

const ok = !problems.length;
const md = [`${ok ? "All commission checks pass" : `${problems.length} commission check(s) failing`} (${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC)`, "",
  ...(ok ? [] : ["## Problems", ...problems.map((p) => `- ${p}`), ""]),
  "## Pages", "| Page | HTTP | FareHarbor links | Untagged | Overlay script | Booking buttons | Scripts that fail |", "|---|---|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.path} | ${r.status} | ${r.links} | ${r.untagged} | ${r.lf ? "yes" : "no"} | ${r.bi} | ${r.bad.length} |`), "",
  "## Notes", ...notes.map((n) => `- ${n}`), "",
  "What this checks and why: tools/trains/commission_health.mjs."].join("\n");
fs.writeFileSync("health.md", md + "\n");
console.log(md);
process.exit(ok ? 0 : 1);
