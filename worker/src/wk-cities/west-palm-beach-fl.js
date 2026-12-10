// West Palm Beach this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/west-palm-beach-fl.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["33401", "33407"];
const A1 = ["33405", "33406", "33415", "33460", "33461", "33462", "33463"];
const A2 = ["33480"];
const A3 = ["33403", "33404", "33408", "33410", "33418", "33458", "33469", "33477", "33478"];
const A4 = ["33411", "33412", "33413", "33414", "33417", "33467", "33470"];
const A5 = ["33426", "33435", "33436", "33437", "33444", "33445", "33446", "33483", "33484"];
export default {
  base: "/christmas-events/west-palm-beach-fl",
  guide: "/florida-events/west-palm-beach/best-christmas-activities",
  stay22: { lat: "26.7153", lng: "-80.0534", v: "Downtown West Palm Beach", c: "west-palm-beach-this-weekend-map" },
  short: "West Palm",
  // Dec 7 2026, Search Console: people type the full name ("polar express west palm beach", "west palm beach christmas events"), the body says West Palm
  seo: "West Palm Beach",
  // Dec 7 2026, Search Console (last 90 days): "polar express west palm beach" (75), "west palm beach christmas events" (17)
  demand: /polar express|ferris wheel|snowfall|christkindl|nutcracker|grinch|winter wonders/i,
  // West Palm Beach by ZIP (the guide's Events, Dec 7: Downtown and the Waterfront 14 with the 5 that have no ZIP, South of Downtown and Lake Worth 10, the Western Communities 3, North County and Jupiter 2, Palm Beach 1, Boynton and Delray 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "west palm beach" ? "Downtown and the Waterfront" : /lake worth|lantana/.test(l) ? "South of Downtown and Lake Worth" : /^palm beach$/.test(l) ? "Palm Beach" : /jupiter|palm beach gardens|tequesta/.test(l) ? "North County and Jupiter" : /royal palm|wellington|greenacres/.test(l) ? "The Western Communities" : /boynton|delray/.test(l) ? "Boynton and Delray" : "Beyond West Palm";
    if (A0.includes(z)) return "Downtown and the Waterfront";
    if (A1.includes(z)) return "South of Downtown and Lake Worth";
    if (A2.includes(z)) return "Palm Beach";
    if (A3.includes(z)) return "North County and Jupiter";
    if (A4.includes(z)) return "The Western Communities";
    if (A5.includes(z)) return "Boynton and Delray";
    if (/^334(?:3[1-4]|8[1-8]|9[68])$/.test(z)) return "Boca Raton";   // Dec 10 2026, Florida finish: Boca Raton took its town page
    return "Beyond West Palm"; },
  order: ["Downtown and the Waterfront", "South of Downtown and Lake Worth", "Palm Beach", "North County and Jupiter", "The Western Communities", "Boynton and Delray", "Boca Raton", "Beyond West Palm"],
  unit: "area",
  // r 0.3 reaches Jupiter and Boynton Beach. metro "west-palm-beach" has no TR_METROS page on purpose: 1 Christmas train ride within 100 miles this season, under TR_METRO_MIN
  hub: "west-palm-beach-fl", lat: 26.7153, lng: -80.0534, r: 0.3, city: "West Palm Beach", metro: "west-palm-beach", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, two parents who go through the Palm Beach County Christmas calendar every December, where the season comes with a Ferris wheel on the Intracoastal and snow made fresh every night. West Palm keeps most of its family events close to the water: the holiday festival and the sand tree on the downtown waterfront, the Kravis Center's touring shows, and the Flagler Museum's Gilded Age evenings across the bridge in Palm Beach, with Jupiter, Lake Worth and the western towns adding their own. Saturday's and Sunday's events are all below, area by area.`,
    `Our pick with kids: the waterfront at dusk for the Ferris wheel and the nightly snowfall, then a Sunday matinee at the Kravis or Lake Worth's German Christkindlmarkt. Planning with grandparents? Each day plan below stays on the island or the mainland side, so the bridge traffic stays out of it. Without the kids, a candlelit evening tour of Whitehall or a concert at the Kravis and a late dinner on Clematis Street make the night; the museum's evening tours fill before anything else.`],
  stay: { "Downtown and the Waterfront": "Downtown West Palm Beach, West Palm Beach", "South of Downtown and Lake Worth": "Lake Worth Beach, Florida", "Palm Beach": "Palm Beach, Florida", "North County and Jupiter": "Palm Beach Gardens, Florida", "The Western Communities": "Wellington, Florida", "Boynton and Delray": "Delray Beach, Florida", "Beyond West Palm": "Boca Raton, Florida" },
  stayCity: "West Palm Beach, Florida",
  landmark: { name: "the Flagler Museum's holiday evenings", re: /whitehall/i, main: /holiday evening tours at whitehall/i, tip: "Weekend evenings are the busiest time there, so with kids we would book the earliest tour and walk the waterfront lights after" },
  around: `Getting around: downtown West Palm is walkable, the Flagler Drive waterfront path runs past the sand tree and the boat parade's best viewing spots, with benches every block and food trucks near the Great Lawn on busy nights, and its free trolley runs along Clematis Street, Rosemary Square and the waterfront. Brightline stops downtown on its way between Miami and Orlando, the bridges to Palm Beach island are a short drive or a long walk, and Palm Tran buses reach the suburbs, while Jupiter, Wellington and the western communities are easiest by car. Check <a href="https://www.palmtran.org/" rel="noopener">Palm Tran</a> before you set out.`
};
