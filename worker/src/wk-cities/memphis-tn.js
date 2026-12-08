// Memphis this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/memphis-tn.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["38103", "38105"];
const A1 = ["38104", "38107", "38112"];
const A2 = ["38111", "38114", "38117", "38119", "38120", "38122"];
const A3 = ["38109", "38116"];
const A4 = ["38016", "38018", "38133", "38134"];
const A5 = ["38127", "38128"];
export default {
  base: "/christmas-events/memphis-tn",
  guide: "/tennessee-events/memphis/best-christmas-activities",
  stay22: { lat: "35.1495", lng: "-90.0490", v: "Downtown Memphis", c: "memphis-this-weekend-map" },
  short: "Memphis",
  // Dec 7 2026, Search Console (last 90 days): "deck the diamond memphis 2026" (163), "enchanted forest memphis 2026" (90, 7 clicks), "polar express train ride memphis" (82), "christmas events memphis 2026" (17)
  demand: /deck the diamond|enchanted forest|lantern festival|graceland|nutcracker|holiday parade|christmas fiesta|starry nights/i,
  // Memphis by ZIP (the guide's Events, Dec 7: Downtown and the Riverfront 6 with the 4 that have no ZIP, East Memphis 7, Midtown and Overton Park 3, Whitehaven and Graceland 1, Bartlett 1, Frayser 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "memphis" ? "Downtown and the Riverfront" : /bartlett|cordova/.test(l) ? "Bartlett and Cordova" : "Beyond Memphis";
    if (A0.includes(z)) return "Downtown and the Riverfront";
    if (A1.includes(z)) return "Midtown and Overton Park";
    if (A2.includes(z)) return "East Memphis";
    if (A3.includes(z)) return "Whitehaven and Graceland";
    if (A4.includes(z)) return "Bartlett and Cordova";
    if (A5.includes(z)) return "North Memphis and Frayser";
    return "Beyond Memphis"; },
  order: ["Downtown and the Riverfront", "Midtown and Overton Park", "East Memphis", "Whitehaven and Graceland", "Bartlett and Cordova", "North Memphis and Frayser", "Beyond Memphis"],
  unit: "area",
  // r 0.3 reaches Bartlett, Cordova and Whitehaven. metro "memphis" has no TR_METROS page on purpose: no Christmas train rides within 100 miles this season
  hub: "memphis-tn", lat: 35.1495, lng: -90.049, r: 0.3, city: "Memphis", metro: "memphis", state: "/christmas-events/tennessee",
  hood: (pc, area) => area,
  intro: [`Memphis spreads its Christmas from the river to the eastern suburbs, and we're Matt and Kelsey Cecil, the parents who go through the city's December listings every year for families. Downtown, AutoZone Park turns into Deck the Diamond, the Peabody serves Christmas tea, Bass Pro's Pyramid builds Santa's Wonderland, and the holiday parade fills downtown, while the zoo holds a lantern festival in Overton Park, the Pink Palace museum keeps its Enchanted Forest of trees, Graceland decorates for Christmas tours and the Dixon Gallery throws a Christmas Fiesta. Below is the whole weekend by area, with hours, prices and weather.`,
    `With kids, we'd pair Deck the Diamond and the Pyramid downtown on one evening with the zoo's lanterns on the other, and fit the Enchanted Forest at the Pink Palace in on Sunday morning. With grandparents in the group, the day plans below keep each day downtown, in Midtown or out east, rather than all three. For a night out, Ballet Memphis' Nutcracker and dinner downtown make the evening; Deck the Diamond and the lantern festival's Saturday times go first. On a cold or rainy afternoon, Graceland's decorated mansion and the Pink Palace keep everyone indoors, and the library branches in Frayser and the east side hold free holiday crafts.`],
  stay: { "Downtown and the Riverfront": "Downtown Memphis, Memphis", "Midtown and Overton Park": "Midtown, Memphis", "East Memphis": "East Memphis, Memphis", "Whitehaven and Graceland": "Graceland, Memphis", "Bartlett and Cordova": "Cordova, Memphis", "North Memphis and Frayser": "Memphis, Tennessee", "Beyond Memphis": "Germantown, Tennessee" },
  stayCity: "Memphis, Tennessee",
  landmark: { name: "Deck the Diamond at AutoZone Park", re: /deck the diamond/i, main: /deck the diamond/i, tip: "Weekend evenings are the busiest, so with kids we would go right at opening and walk to dinner downtown after" },
  around: `Getting around: the Main Street trolley runs through downtown from the Pyramid past the Peabody to the South Main district, and AutoZone Park sits a block off Union Avenue. Overton Park, home of the zoo and the Brooks museum, is about ten minutes east in Midtown, the Pink Palace and the Dixon are in East Memphis along Central Avenue and Park Avenue, and Graceland is about twenty minutes south in Whitehaven. Bartlett and Cordova are about twenty-five minutes east on I-40, and Frayser is about fifteen minutes north, so their library programs suit families who live out that way more than visitors staying downtown. Check <a href="https://www.matatransit.com/" rel="noopener">MATA</a> before you set out.`
};
