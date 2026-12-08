// Norfolk this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/norfolk-va.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["23507", "23510"];
const A1 = ["23508", "23517", "23529"];
const A2 = ["23504", "23509"];
const A3 = ["23503", "23505"];
const A4 = ["23502", "23513", "23518"];
const A5 = ["23320", "23451", "23452", "23454", "23455", "23462"];
export default {
  base: "/christmas-events/norfolk-va",
  guide: "/virginia-events/norfolk/best-christmas-activities",
  stay22: { lat: "36.8508", lng: "-76.2859", v: "Downtown Norfolk", c: "norfolk-this-weekend-map" },
  short: "Norfolk",
  // Dec 7 2026, Search Console (last 90 days): few Norfolk searches reach us yet ("winter wonderland norfolk" 10, "santa train norfolk" 7, "norfolk christmas events 2026" 7), so the names follow the guide: the Garden of Lights, Winterfest on the Wisconsin, Skate the Riverwalk
  demand: /garden of lights|winterfest|skate the riverwalk|holidays in the wild|nutcracker|christmas carol|reindeer games/i,
  // Norfolk by ZIP (the guide's Events, Dec 7: Downtown and the Waterfront 5 with the one that has no ZIP, Ghent, Larchmont and ODU 4, the Zoo and Park Place 4, Ocean View 3, the East Side and the Botanical Garden 3)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "norfolk" ? "Downtown and the Waterfront" : /virginia beach|chesapeake/.test(l) ? "Virginia Beach and Chesapeake" : "Beyond Norfolk";
    if (A0.includes(z)) return "Downtown and the Waterfront";
    if (A1.includes(z)) return "Ghent, Larchmont and ODU";
    if (A2.includes(z)) return "The Zoo and Park Place";
    if (A3.includes(z)) return "Ocean View";
    if (A4.includes(z)) return "The East Side and the Botanical Garden";
    if (A5.includes(z)) return "Virginia Beach and Chesapeake";
    return "Beyond Norfolk"; },
  order: ["Downtown and the Waterfront", "Ghent, Larchmont and ODU", "The Zoo and Park Place", "Ocean View", "The East Side and the Botanical Garden", "Virginia Beach and Chesapeake", "Beyond Norfolk"],
  unit: "area",
  // r 0.25 reaches Virginia Beach's west side and Chesapeake. metro "norfolk" has no TR_METROS page on purpose: 1 Christmas train ride within 100 miles this season, under TR_METRO_MIN
  hub: "norfolk-va", lat: 36.8508, lng: -76.2859, r: 0.25, city: "Norfolk", metro: "norfolk", state: "/christmas-events/virginia",
  hood: (pc, area) => area,
  intro: [`Norfolk spends December along the Elizabeth River, where the battleship Wisconsin hosts Winterfest and Town Point Park turns into a riverside skating rink, and we're Matt and Kelsey Cecil, the parents who keep track of Hampton Roads' family Christmas listings. The Botanical Garden runs its drive-through Garden of Lights, the Virginia Zoo holds a holiday market, the Harrison Opera House stages the Nutcracker with a live orchestra, and the city's libraries and rec centers fill the weekends with Grinch sing-alongs and storytimes. Saturday and Sunday are below by neighborhood, with times, prices and the forecast.`,
    `With kids, our plan would be the Wisconsin and the rink downtown on one day, then the Garden of Lights from the car that evening, and the zoo or a library sing-along the next morning. With grandparents along, each day plan below stays downtown or on the east side near the garden. For a night out, the Nutcracker at the Harrison and dinner on Granby Street make the evening; the Garden of Lights backs up on Saturday nights, so go early.`],
  stay: { "Downtown and the Waterfront": "Downtown Norfolk, Norfolk", "Ghent, Larchmont and ODU": "Ghent, Norfolk", "The Zoo and Park Place": "Norfolk, Virginia", "Ocean View": "Ocean View, Norfolk", "The East Side and the Botanical Garden": "Norfolk Airport, Norfolk", "Virginia Beach and Chesapeake": "Virginia Beach, Virginia", "Beyond Norfolk": "Portsmouth, Virginia" },
  stayCity: "Norfolk, Virginia",
  landmark: { name: "the Garden of Lights at Norfolk Botanical Garden", re: /garden of lights/i, main: /dominion energy garden of lights/i, tip: "It's a drive-through, and the line reaches the road on Saturday nights, so with kids we would go on Sunday or right at opening" },
  around: `Getting around: The Tide light rail runs through downtown past the waterfront and Harbor Park, and HRT buses and the Elizabeth River ferry to Portsmouth fill in the rest. The Botanical Garden, the zoo and Ocean View are short drives. Check <a href="https://gohrt.com/" rel="noopener">HRT</a> before you set out.`
};
