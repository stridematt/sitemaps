// Omaha this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/omaha-ne.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["68102", "68183"];
const A1 = ["68107", "68108"];
const A2 = ["68105", "68131", "68132"];
const A3 = ["68114", "68124", "68144", "68154"];
const A4 = ["68022"];
const A5 = ["51501", "51503"];
export default {
  base: "/christmas-events/omaha-ne",
  guide: "/nebraska-events/omaha/best-christmas-activities",
  stay22: { lat: "41.2565", lng: "-95.9345", v: "the Old Market", c: "omaha-this-weekend-map" },
  short: "Omaha",
  // Dec 7 2026, Search Console (last 90 days): "polar express omaha" (196, 8 clicks) and "polar express train ride omaha" (179), neither on the guide yet; "omaha christmas events 2026" (16), "free christmas events omaha" (5)
  demand: /union station|zoolightful|holiday lights festival|season of lights|symphony christmas|bright nights|rudolph/i,
  // Omaha by ZIP (the guide's Events, Dec 7: Downtown and the Old Market 5, Union Station and Lauritzen 5, the Zoo 1, Midtown and Dundee 3, West Omaha 2, Elkhorn 1, Council Bluffs 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    // Dec 10 2026 (Nebraska state autopilot): the Bellevue, Papillion and La Vista town pages moved onto this guide
    if (/bellevue|papillion|la vista/.test(l)) return "Bellevue, Papillion and La Vista";
    if (!z) return l === "omaha" ? "Downtown and the Old Market" : /elkhorn/.test(l) ? "Elkhorn" : /council bluffs/.test(l) ? "Council Bluffs" : "Beyond Omaha";
    if (A0.includes(z)) return "Downtown and the Old Market";
    if (A1.includes(z)) return "Union Station, the Zoo and South Omaha";
    if (A2.includes(z)) return "Midtown and Dundee";
    if (A3.includes(z)) return "West Omaha";
    if (A4.includes(z)) return "Elkhorn";
    if (A5.includes(z)) return "Council Bluffs";
    return "Beyond Omaha"; },
  order: ["Downtown and the Old Market", "Union Station, the Zoo and South Omaha", "Midtown and Dundee", "West Omaha", "Elkhorn", "Council Bluffs", "Bellevue, Papillion and La Vista", "Beyond Omaha"],
  unit: "area",
  // r 0.25 reaches Elkhorn and Council Bluffs. metro "omaha" has no TR_METROS page on purpose: no Christmas train rides within 100 miles this season
  hub: "omaha-ne", lat: 41.2565, lng: -95.9345, r: 0.25, city: "Omaha", metro: "omaha", state: "/christmas-events/nebraska",
  hood: (pc, area) => area,
  intro: [`Omaha's Christmas has an old railroad station at its heart, where the Durham Museum fills Union Station with a giant tree, Santa's cabin and family nights, and we're Matt and Kelsey Cecil, two parents who read through the city's December listings for families every year. Downtown lights up for the Holiday Lights Festival, the zoo turns into Zoolightful, Lauritzen Gardens serves pancakes with Santa, the Rose Theater stages Rudolph, the symphony plays its Christmas Celebration at the Holland Center, and Midtown Crossing hangs its Season of Lights. The weekend is below by area, with hours, prices and the forecast.`,
    `With kids, our plan would be Union Station and the Children's Museum by day, the downtown lights after dark, and Zoolightful or Lauritzen's Bright Nights on the second evening. With grandparents along, each day plan below stays downtown or around the zoo and the gardens, which sit close together south of downtown. For grown-ups, the symphony's Christmas Celebration and dinner in the Old Market make a good night; Union Station's family nights and the zoo's weekend times fill first.`],
  stay: { "Downtown and the Old Market": "Old Market, Omaha", "Union Station, the Zoo and South Omaha": "Downtown Omaha, Omaha", "Midtown and Dundee": "Midtown Crossing, Omaha", "West Omaha": "West Omaha, Omaha", "Elkhorn": "Elkhorn, Nebraska", "Council Bluffs": "Council Bluffs, Iowa", "Bellevue, Papillion and La Vista": "Bellevue, Nebraska", "Beyond Omaha": "La Vista, Nebraska" },
  stayCity: "Omaha, Nebraska",
  landmark: { name: "Christmas at Union Station at the Durham Museum", re: /union station|santa.s cabin/i, main: /santa.s cabin/i, tip: "Weekend afternoons are busiest, so with kids we would visit Santa's cabin in the morning and see the big tree before lunch" },
  around: `Getting around: downtown Omaha and the Old Market are walkable, the Holland Center and the Children's Museum sit a few blocks west, and the Durham Museum is at the south end of downtown. The zoo and Lauritzen Gardens are next to each other about five minutes south, Midtown Crossing and Dundee are ten minutes west, and Council Bluffs is just across the Missouri River. Metro buses run the main corridors. Check <a href="https://ometro.com/" rel="noopener">Omaha Metro</a> before you set out, and dress for the wind.`
};
