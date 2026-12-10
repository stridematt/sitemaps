// Shreveport this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/shreveport-la.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["71101", "71103"];
const A1 = ["71104", "71105", "71106"];
const A2 = ["71107"];
const A3 = ["71108", "71109", "71119", "71129"];
const A4 = ["71115", "71118"];
const A5 = ["71111", "71112", "71171"];
// Dec 10 2026: Haughton, Benton and Minden, whose town pages the Louisiana merge brought onto this guide
const A6 = ["71037", "71006", "71055"];
export default {
  base: "/christmas-events/shreveport-la",
  guide: "/louisiana-events/shreveport/best-christmas-activities",
  stay22: { lat: "32.5252", lng: "-93.7502", v: "Downtown Shreveport", c: "shreveport-this-weekend-map" },
  short: "Shreveport",
  // Dec 7 2026, Search Console (last 90 days): "christmas train shreveport" (69, 11 clicks), "polar express shreveport" (57), "shreveport christmas events" (33), "cpkc holiday train shreveport" (16)
  demand: /roseland|believe|christmas festival|snoport|nutcracker|rockets over the red|passport to the north pole/i,
  // Shreveport by ZIP (the guide's Events, Dec 7: Downtown and the Riverfront 8, Highland, Broadmoor and the South Highlands 7, West Shreveport 4, North Shreveport 3, the Rose Center 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "shreveport" ? "Downtown and the Riverfront" : /bossier/.test(l) ? "Bossier City" : /haughton|benton|minden/.test(l) ? "Haughton, Benton and Minden" : "Beyond Shreveport";
    if (A0.includes(z)) return "Downtown and the Riverfront";
    if (A1.includes(z)) return "Highland, Broadmoor and the South Highlands";
    if (A2.includes(z)) return "North Shreveport";
    if (A3.includes(z)) return "West Shreveport and the Rose Center";
    if (A4.includes(z)) return "Southeast Shreveport";
    if (A5.includes(z)) return "Bossier City";
    if (A6.includes(z)) return "Haughton, Benton and Minden";
    return "Beyond Shreveport"; },
  order: ["Downtown and the Riverfront", "Highland, Broadmoor and the South Highlands", "North Shreveport", "West Shreveport and the Rose Center", "Southeast Shreveport", "Bossier City", "Haughton, Benton and Minden", "Beyond Shreveport"],
  unit: "area",
  // r 0.25 reaches Bossier City and the Rose Center. metro "shreveport" has no TR_METROS page on purpose: no Christmas train rides within 100 miles this season
  hub: "shreveport-la", lat: 32.5252, lng: -93.7502, r: 0.25, city: "Shreveport", metro: "shreveport", state: "/christmas-events/louisiana",
  hood: (pc, area) => area,
  intro: [`Shreveport's Christmas season starts on the Red River, where the city lights the riverfront and sends fireworks over the water, and we're Matt and Kelsey Cecil, two parents who sort through northwest Louisiana's December listings for families. Out west, the American Rose Center turns its gardens into Christmas in Roseland, the aquarium downtown holds its BELIEVE light nights and a breakfast with Santa, Sci-Port runs its SnoPort Arctic Blast, and the Strand Theatre hosts the Nutcracker, while the library branches fill the weekends with Santa visits and storytimes. The full Saturday and Sunday list is below, by area, with times, prices and weather.`,
    `With kids, we'd spend one day downtown at Sci-Port and the aquarium, then drive out to Roseland once it's dark, and keep the second morning for a library Santa visit in Broadmoor or North Shreveport. With grandparents along, the day plans below keep each day downtown or on the west side. For a night out, the Nutcracker at the Strand and dinner on the riverfront make a good evening; Roseland's Saturday nights are its busiest, so go early.`],
  stay: { "Downtown and the Riverfront": "Downtown Shreveport, Shreveport", "Highland, Broadmoor and the South Highlands": "South Highlands, Shreveport", "North Shreveport": "Shreveport, Louisiana", "West Shreveport and the Rose Center": "Shreveport, Louisiana", "Southeast Shreveport": "Shreveport, Louisiana", "Bossier City": "Bossier City, Louisiana", "Beyond Shreveport": "Bossier City, Louisiana" },
  stayCity: "Shreveport, Louisiana",
  landmark: { name: "Christmas in Roseland at the American Rose Center", re: /roseland/i, main: /christmas in roseland/i, tip: "It's out past the west edge of town off I-20, about twenty minutes from downtown, so with kids we would arrive at dusk and walk the lit gardens before the crowd builds" },
  around: `Getting around: downtown Shreveport's riverfront, Festival Plaza, Sci-Port and the aquarium sit within a few blocks of each other along Clyde Fant Parkway, and Bossier City's boardwalk is just across the Texas Street bridge. The American Rose Center is about twenty minutes west on I-20 near Greenwood, and the South Highlands and Broadmoor libraries are ten minutes south of downtown along Line Avenue. SporTran buses cover the main roads. The Red River District's sidewalks connect the aquarium, Sci-Port and the Festival Plaza stage, and the riverfront path continues to the Texas Street bridge, which lights up at night. Line Avenue's shops in the Highland and South Highlands neighborhoods are a short drive south for lunch between events. Check <a href="https://www.sportran.org/" rel="noopener">SporTran</a> before you set out.`
};
