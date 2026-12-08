// Topeka this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/topeka-ks.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["66603", "66612"];
const A1 = ["66604", "66621"];
const A2 = ["66606", "66611", "66614", "66615"];
const A3 = ["66605", "66607", "66608", "66616", "66618"];
const A4 = ["66044", "66045", "66046", "66047", "66049"];
export default {
  base: "/christmas-events/topeka-ks",
  guide: "/kansas-events/topeka/best-christmas-activities",
  stay22: { lat: "39.0473", lng: "-95.6752", v: "Downtown Topeka", c: "topeka-this-weekend-map" },
  short: "Topeka",
  // Dec 7 2026, Search Console (last 90 days): "topeka christmas parade 2026" (303, not on the guide yet), "cirque du soleil topeka" (2)
  demand: /zoo lights|nutcracker|christmas light show|hollywood christmas|elf|red stocking|winter wonderland/i,
  // Topeka by ZIP (the guide's Events, Dec 7: Central Topeka 6, Downtown 2, the zoo and Gage Park 2, Washburn 1, Lawrence 2 (one with no ZIP))
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "topeka" ? "Downtown Topeka" : /lawrence/.test(l) ? "Lawrence" : "Beyond Topeka";
    if (A0.includes(z)) return "Downtown Topeka";
    if (A1.includes(z)) return "Central Topeka and Washburn";
    if (A2.includes(z)) return "Gage Park and the West Side";
    if (A3.includes(z)) return "North and East Topeka";
    if (A4.includes(z)) return "Lawrence";
    return "Beyond Topeka"; },
  order: ["Downtown Topeka", "Central Topeka and Washburn", "Gage Park and the West Side", "North and East Topeka", "Lawrence", "Beyond Topeka"],
  unit: "area",
  // r 0.35 reaches Lawrence. metro "topeka" has no TR_METROS page on purpose: 4 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "topeka-ks", lat: 39.0473, lng: -95.6752, r: 0.35, city: "Topeka", metro: "topeka", state: "/christmas-events/kansas",
  hood: (pc, area) => area,
  intro: [`Topeka keeps its Christmas close to home, centered on the zoo, the churches and the theaters, and we're Matt and Kelsey Cecil, two parents who read through the capital's December listings for families every year. The Topeka Zoo lights Gage Park for Zoo Lights, Topeka Bible Church runs a Christmas light show set to music, Ballet Midwest dances the Nutcracker at the Topeka Performing Arts Center, Capitol Federal hosts A Hollywood Christmas concert, the children's theater stages Elf the Musical Jr., and TARC's Winter Wonderland lights a drive for a good cause, while Lawrence adds the Kansas Ballet's Nutcracker and a mariachi Christmas. The weekend is below, with times, prices and weather.`,
    `With kids, our weekend would be a library STEM morning and the zoo's lights after dark, then the church light show and Elf Jr. on the second day. With grandparents in the group, the day plans below keep each day in Topeka or in Lawrence, about half an hour apart. For a night out, A Hollywood Christmas or the Nutcracker and dinner downtown make the evening; Zoo Lights is busiest on Saturday nights.`],
  stay: { "Downtown Topeka": "Downtown Topeka, Topeka", "Central Topeka and Washburn": "Topeka, Kansas", "Gage Park and the West Side": "Topeka, Kansas", "North and East Topeka": "Topeka, Kansas", "Lawrence": "Lawrence, Kansas", "Beyond Topeka": "Lawrence, Kansas" },
  stayCity: "Topeka, Kansas",
  landmark: { name: "Zoo Lights at the Topeka Zoo", re: /zoo lights/i, main: /zoo lights 2026/i, tip: "Saturday nights are the busiest, so with kids we would go right at opening and warm up in the car between loops" },
  around: `Getting around: Topeka is easy to drive. Downtown and the Capitol sit along Kansas Avenue, the Topeka Performing Arts Center is a few blocks east, Gage Park and the zoo are about ten minutes west on Gage Boulevard, and Washburn University is between them. Lawrence is about thirty minutes east on I-70. Topeka Metro buses cover the main roads. Lake Shawnee, on the city's southeast side, is home to TARC's light drive, about fifteen minutes from downtown, and the Kansas State Capitol's dome and grounds are lit for the season on the west end of downtown. Old Prairie Town at Ward-Meade Park has a historic village on the west side that makes a short stop. Check <a href="https://www.topekametro.org/" rel="noopener">Topeka Metro</a> before you set out.`
};
