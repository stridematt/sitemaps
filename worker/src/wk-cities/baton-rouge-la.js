// Baton Rouge this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/baton-rouge-la.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["70801", "70802"];
const A1 = ["70803", "70806", "70808"];
const A2 = ["70809", "70810", "70816", "70817", "70820"];
const A3 = ["70714", "70739", "70791", "70805", "70807", "70811", "70812", "70814", "70815"];
const A4 = ["70454", "70706", "70726", "70754", "70785"];
const A5 = ["70052", "70071", "70090", "70723", "70763"];
export default {
  base: "/christmas-events/baton-rouge-la",
  guide: "/louisiana-events/baton-rouge/best-christmas-activities",
  stay22: { lat: "30.4515", lng: "-91.1871", v: "Downtown Baton Rouge", c: "baton-rouge-this-weekend-map" },
  short: "Baton Rouge",
  // Dec 7 2026, Search Console (last 90 days): "polar express baton rouge" (335), "baton rouge zoo lights 2026" (59), "baton rouge general christmas lights" (38, 28 and 22), "baton rouge christmas events" (37)
  demand: /polar express|holiday lights|zoo lights|bonfires|louisiana lights|nutcracker|coca-cola christmas/i,
  // Baton Rouge by ZIP (the guide's Events, Dec 7: Downtown 11 with the 2 that have no ZIP, South Baton Rouge 6, North Baton Rouge, Central and Zachary 6, Denham Springs and the East 3, the River Parishes 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "baton rouge" ? "Downtown Baton Rouge" : /central|zachary|baker/.test(l) ? "North Baton Rouge, Central and Zachary" : /denham springs|ponchatoula|walker|livingston/.test(l) ? "Denham Springs and the East" : /lutcher|gramercy|paulina|vacherie|convent/.test(l) ? "The River Parishes" : "Beyond Baton Rouge";
    if (A0.includes(z)) return "Downtown Baton Rouge";
    if (A1.includes(z)) return "Mid City and LSU";
    if (A2.includes(z)) return "South Baton Rouge and Perkins Rowe";
    if (A3.includes(z)) return "North Baton Rouge, Central and Zachary";
    if (A4.includes(z)) return "Denham Springs and the East";
    if (A5.includes(z)) return "The River Parishes";
    return "Beyond Baton Rouge"; },
  order: ["Downtown Baton Rouge", "Mid City and LSU", "South Baton Rouge and Perkins Rowe", "North Baton Rouge, Central and Zachary", "Denham Springs and the East", "The River Parishes", "Beyond Baton Rouge"],
  unit: "area",
  // r 0.45 reaches Denham Springs and the River Parishes' bonfires. metro "baton-rouge" has no TR_METROS page on purpose: 3 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "baton-rouge-la", lat: 30.4515, lng: -91.1871, r: 0.45, city: "Baton Rouge", metro: "baton-rouge", state: "/christmas-events/louisiana",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, and every December we work through the Baton Rouge Christmas calendar for families, from the zoo's lights and Baton Rouge General's yard display to skating on the river downtown and a Creole Christmas at Magnolia Mound. Baton Rouge's season has a Louisiana accent: Santa in the old Senate chamber, a Nutcracker set on the bayou, and the bonfires on the levee down in the River Parishes. Below, the weekend is split by area, with every event's hours, ticket price and the weather we expect.`,
    `Our pick with kids: Skating on the River and a Santa visit downtown by day, then the Baton Rouge General lights or Zoo Lights after dark, and Magnolia Mound's Creole Christmas on the other day. Grandparents visiting? Each day plan below stays on one side of I-10, so the driving stays short. Without the kids, the ballet's bayou Nutcracker and dinner downtown make a good evening; Zoo Lights' weekend nights are the ones that sell out.`],
  stay: { "Downtown Baton Rouge": "Downtown Baton Rouge, Baton Rouge", "Mid City and LSU": "LSU, Baton Rouge", "South Baton Rouge and Perkins Rowe": "Perkins Rowe, Baton Rouge", "North Baton Rouge, Central and Zachary": "Central, Louisiana", "Denham Springs and the East": "Denham Springs, Louisiana", "The River Parishes": "Gonzales, Louisiana", "Beyond Baton Rouge": "Lafayette, Louisiana" },
  stayCity: "Baton Rouge, Louisiana",
  landmark: { name: "Zoo Lights at the Baton Rouge Zoo", re: /zoo lights/i, main: /zoo lights in baton rouge/i, tip: "Weekend nights are the busiest time there, so with kids we would book the first entry and get to the gate a little early" },
  around: `Getting around: Baton Rouge is a driving city, and I-10 and I-12 back up on December evenings, so keep each day to one part of town. Downtown's rink, museums and the Old State Capitol are walkable, and CATS buses cover the main roads. The levee bonfires are about an hour's drive southeast. Check <a href="https://www.brcats.com/" rel="noopener">CATS</a> before you set out.`
};
