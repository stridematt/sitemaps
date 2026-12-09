// Live button check for upgraded museum guides (Dec 9 2026: the "Alert me" buttons did nothing on every page for a day
// because their form sat in a closed fold; links were checked, buttons were not).
// node tools/museum/agent/buttons.mjs <slug> [<slug> ...]
// For each page at 390px: (1) the first visible post alert button (data-amx-alert) must open #ticket-alerts in view,
// tick a box and focus the email field; (2) the Worker's sold-out button (button.rtt-so) must open its dialog with the
// email field focused; (3) the first quick-nav link must open its section and land it near the top. Nothing is
// submitted. Prints one line per check: ok or FAIL with the reason.
import { chromium } from "/opt/node-tools/node_modules/playwright/index.mjs";

const UA = "Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 Chrome/131 Safari/537.36";
const b = await chromium.launch();
let fails = 0;
const say = (ok, s, what, why) => { if (!ok) fails++; console.log(`${ok ? "ok  " : "FAIL"} ${s}: ${what}${why ? ` (${why})` : ""}`); };
async function open(slug) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, userAgent: UA });
  await p.route(/googlesyndication|doubleclick|fundingchoices|adtrafficquality/, (r) => r.abort());
  await p.goto(`https://www.rallytakesthetrain.com/museums/${slug}?v=${Date.now()}`, { waitUntil: "load", timeout: 60000 });
  await p.waitForTimeout(3500);
  return p;
}
for (const slug of process.argv.slice(2)) {
  // 1. post alert buttons
  let p = await open(slug);
  const n = await p.locator("[data-amx-alert]").count();
  if (!n) say(true, slug, "post alert buttons", "none on this page");
  else {
    // a button inside a closed section is not visible until the reader opens it: open every other fold first
    await p.evaluate(() => document.querySelectorAll("details.rtt-mf").forEach((d) => { if (!d.querySelector("#ticket-alerts")) d.open = true; }));
    await p.waitForTimeout(600);
    const bt = p.locator("[data-amx-alert]:visible").first();
    await bt.scrollIntoViewIfNeeded(); await bt.click(); await p.waitForTimeout(3300);
    const st = await p.evaluate(() => { const f = document.getElementById("ticket-alerts"); if (!f) return { none: 1 };
      const r = f.getBoundingClientRect(), d = f.closest("details");
      return { open: !d || d.open, inView: r.top < innerHeight && r.bottom > 0, focus: document.activeElement && document.activeElement.id, ticked: f.querySelectorAll("input[name=s]:checked").length }; });
    say(!st.none && st.open && st.inView && st.focus === "amx-email" && st.ticked > 0, slug, "post alert button opens the alerts form", JSON.stringify(st));
  }
  await p.close();
  // 2. the Worker's sold-out alerts dialog
  p = await open(slug);
  if (!(await p.locator("button.rtt-so[data-tr-alert]").count())) say(true, slug, "sold-out alerts button", "no sold-out train");
  else {
    const so = p.locator("button.rtt-so[data-tr-alert]").first(); await so.scrollIntoViewIfNeeded(); await so.click(); await p.waitForTimeout(1500);
    const f = await p.evaluate(() => document.activeElement && document.activeElement.id);
    say(f === "rso-e", slug, "sold-out button opens its alerts dialog", `focus ${f}`);
  }
  await p.close();
  // 3. quick nav
  p = await open(slug);
  const q = p.locator("a.rtt-qn__a").first();
  if (!(await q.count())) say(false, slug, "quick nav", "missing");
  else {
    const id = await q.getAttribute("data-qn"); await q.scrollIntoViewIfNeeded(); await q.click(); await p.waitForTimeout(2000);
    const st = await p.evaluate((id) => { const t = document.getElementById(id); if (!t) return { none: 1 }; const f = t.closest("details.rtt-mf") || t.querySelector("details.rtt-mf");
      return { open: !f || f.open, top: Math.round(t.getBoundingClientRect().top) }; }, id);
    say(!st.none && st.open && st.top > -40 && st.top < 300, slug, `quick nav "${id}"`, JSON.stringify(st));
  }
  await p.close();
}
await b.close();
process.exit(fails ? 1 : 0);
