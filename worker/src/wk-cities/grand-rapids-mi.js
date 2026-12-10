// Grand Rapids this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/grand-rapids-mi.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["49502", "49503", "49504"];
const A1 = ["49506", "49507", "49508", "49512", "49546"];
const A2 = ["49505", "49525"];
const A3 = ["49509", "49418", "49519", "49548", "49315"];   // 49315 Byron Center (Dec 10 2026, Michigan pass 2)
const A4 = ["49341", "49321", "49306", "49331", "49544"];
const A5 = ["49404", "49417", "49423", "49424", "49445", "49460", "49440", "49441", "49442", "49444"];   // 4944x Muskegon (Dec 10 2026, Michigan pass 2)
export default {
  base: "/christmas-events/grand-rapids-mi",
  guide: "/michigan-events/grand-rapids/best-christmas-activities",
  stay22: { lat: "42.9634", lng: "-85.6681", v: "Downtown Grand Rapids", c: "grand-rapids-this-weekend-map" },
  short: "Grand Rapids",
  // Dec 7 2026, Search Console (last 90 days): "polar express grand rapids" (305, 10 clicks), "grand rapids christmas events" (38), "christmas train grand rapids" (21), "grand rapids christmas market", "santa parade"
  demand: /polar express|christmas train|santa train|christkindl|enlighten|santa parade|kerstmarkt/i,
  // Grand Rapids by ZIP (the guide's Events, Dec 7: Rockford, Lowell and the North 9 with the 5 that have no ZIP, East Grand Rapids and Kentwood 7, Wyoming and Grandville 6, Holland and the Lakeshore 5, Downtown 4, the Northeast 4, Beyond 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "grand rapids" ? "Downtown Grand Rapids" : /east grand rapids|kentwood/.test(l) ? "East Grand Rapids and Kentwood" : /wyoming|grandville/.test(l) ? "Wyoming and Grandville" : /rockford|lowell|comstock park/.test(l) ? "Rockford, Lowell and the North" : /holland|grand haven|muskegon|coopersville/.test(l) ? "Holland and the Lakeshore" : "Beyond Grand Rapids";
    if (A0.includes(z)) return "Downtown Grand Rapids";
    if (A1.includes(z)) return "East Grand Rapids and Kentwood";
    if (A2.includes(z)) return "The Northeast";
    if (A3.includes(z)) return "Wyoming and Grandville";
    if (A4.includes(z)) return "Rockford, Lowell and the North";
    if (A5.includes(z)) return "Holland and the Lakeshore";
    return "Beyond Grand Rapids"; },
  order: ["Downtown Grand Rapids", "East Grand Rapids and Kentwood", "The Northeast", "Wyoming and Grandville", "Rockford, Lowell and the North", "Holland and the Lakeshore", "Beyond Grand Rapids"],
  unit: "area",
  // r 0.45 reaches Holland. metro "grand-rapids" has no TR_METROS page on purpose: 3 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "grand-rapids-mi", lat: 42.9634, lng: -85.6681, r: 0.45, city: "Grand Rapids", metro: "grand-rapids", state: "/christmas-events/michigan",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, and every December we sort through the Grand Rapids Christmas calendar for families, from the lights at Meijer Gardens to the Christkindl Markt downtown and the Dutch Kerstmarkt over in Holland. West Michigan's season is spread across small towns as much as the city, with Rockford, Lowell and the lakeshore each doing their own. Below is our complete weekend list for Grand Rapids, Saturday and Sunday, with what each event costs, when it runs and what to wear.`,
    `With kids, we would keep one day in town, the Christkindl Markt, a Santa visit and the Nutcracker, and give the other to Meijer Gardens' lights or the Santa train in Coopersville. If the grandparents are along, the day plans below keep each day in Kent County or on the lakeshore rather than both. For a night with a sitter, Holland's market and windmill lights or a concert downtown is hard to beat.`],
  stay: { "Downtown Grand Rapids": "Downtown Grand Rapids, Grand Rapids", "East Grand Rapids and Kentwood": "East Grand Rapids, Michigan", "The Northeast": "Grand Rapids Township, Michigan", "Wyoming and Grandville": "Wyoming, Michigan", "Rockford, Lowell and the North": "Rockford, Michigan", "Holland and the Lakeshore": "Holland, Michigan", "Beyond Grand Rapids": "Kalamazoo, Michigan" },
  stayCity: "Grand Rapids, Michigan",
  landmark: { name: "ENLIGHTEN at Meijer Gardens", re: /enlighten/i, main: /enlighten at meijer gardens/i, tip: "Weekend evenings are the busiest time there, so with kids we would book the first entry and dress for the walk outside" },
  around: `Getting around: downtown Grand Rapids is walkable and the free DASH buses loop it, with The Rapid buses reaching the suburbs. Meijer Gardens, Rockford, Holland and Coopersville are a drive, so plan one per day. Check <a href="https://www.ridetherapid.org/" rel="noopener">The Rapid</a> before you set out, and dress for lake effect snow.`
};
