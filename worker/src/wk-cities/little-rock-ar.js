// Little Rock this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/little-rock-ar.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["72201", "72202", "72206"];
const A1 = ["72204", "72205", "72207"];
const A2 = ["72210", "72211", "72212", "72223", "72227"];
const A3 = ["72114", "72116", "72117", "72118", "72120"];
const A4 = ["72015", "72019", "72022"];
const A5 = ["72023", "72076"];
const A6 = ["72032", "72034", "72035"];   // Dec 10 2026 (Arkansas state autopilot): Conway's events moved onto this guide
export default {
  base: "/christmas-events/little-rock-ar",
  guide: "/arkansas-events/little-rock/best-christmas-activities",
  stay22: { lat: "34.7465", lng: "-92.2896", v: "Downtown Little Rock", c: "little-rock-this-weekend-map" },
  short: "Little Rock",
  // Dec 7 2026, Search Console (last 90 days): "little rock christmas events 2026" (114, 7 clicks), "little rock christmas events" (22), "little rock christmas parade" (15)
  demand: /glowild|nutcracker|grinchmas|christmas parade|light show|santa's workshop|laman/i,
  // Little Rock by ZIP (the guide's Events, Dec 7: Downtown and the River Market 9 with the one that has no ZIP, Midtown 3, West Little Rock 2, North Little Rock and Sherwood 4, Benton 1, Jacksonville 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "little rock" ? "Downtown and the River Market" : /north little rock|sherwood/.test(l) ? "North Little Rock and Sherwood" : /benton|bryant/.test(l) ? "Benton and Bryant" : /jacksonville|cabot/.test(l) ? "Jacksonville and Cabot" : /conway/.test(l) ? "Conway" : "Beyond Little Rock";
    if (A0.includes(z)) return "Downtown and the River Market";
    if (A1.includes(z)) return "Midtown and the Heights";
    if (A2.includes(z)) return "West Little Rock";
    if (A3.includes(z)) return "North Little Rock and Sherwood";
    if (A4.includes(z)) return "Benton and Bryant";
    if (A5.includes(z)) return "Jacksonville and Cabot";
    if (A6.includes(z)) return "Conway";
    return "Beyond Little Rock"; },
  order: ["Downtown and the River Market", "Midtown and the Heights", "West Little Rock", "North Little Rock and Sherwood", "Benton and Bryant", "Jacksonville and Cabot", "Conway", "Beyond Little Rock"],
  unit: "area",
  // r 0.35 reaches Benton, Sherwood and Jacksonville. metro "little-rock" has no TR_METROS page on purpose: no Christmas train rides within 100 miles this season
  hub: "little-rock-ar", lat: 34.7465, lng: -92.2896, r: 0.35, city: "Little Rock", metro: "little-rock", state: "/christmas-events/arkansas",
  hood: (pc, area) => area,
  intro: [`Little Rock keeps its Christmas season close to the river, and we're Matt and Kelsey Cecil, two parents who comb through central Arkansas' holiday listings every December for the family ones. The zoo's GloWild lantern festival is the big draw, the Nutcracker Spectacular and the children's theatre's Gingerbread Man play downtown, the CALS library screens holiday films for free, and Park Plaza throws a Grinchmas, with North Little Rock's Laman Library, Sherwood's Winter Wonderland and the Rock Creek light show across the metro. Saturday and Sunday are below, area by area, with times, prices and the weather.`,
    `If it were our weekend with kids, we'd do a free holiday film or the children's theatre downtown by day and GloWild after dark, then Santa's Workshop in North Little Rock the next morning. With grandparents along, the day plans below keep each day on one side of the Arkansas River. On a night without the kids, the Nutcracker Spectacular and dinner in the River Market make a good evening; GloWild's weekend nights are the busiest.`],
  stay: { "Downtown and the River Market": "River Market, Little Rock", "Midtown and the Heights": "The Heights, Little Rock", "West Little Rock": "West Little Rock, Little Rock", "North Little Rock and Sherwood": "North Little Rock, Arkansas", "Benton and Bryant": "Benton, Arkansas", "Jacksonville and Cabot": "Jacksonville, Arkansas", "Conway": "Conway, Arkansas", "Beyond Little Rock": "Conway, Arkansas" },
  stayCity: "Little Rock, Arkansas",
  landmark: { name: "GloWild at the Little Rock Zoo", re: /glowild/i, main: /glowild/i, tip: "It's busiest on weekend nights, so with kids we would go at opening, walk the lanterns while it's quiet and get cocoa on the way out" },
  around: `Getting around: the METRO Streetcar loops downtown, the River Market and North Little Rock, and Rock Region METRO buses reach the rest of the city. The zoo, Park Plaza, West Little Rock, Benton and Sherwood are short drives. The zoo and Park Plaza are both in midtown off Interstate 630, so GloWild and Grinchmas fit into one afternoon and evening, while the CALS library theater, the River Market and the children's theatre are all downtown within walking distance of each other. North Little Rock's Laman Library sits just across the river on McCain Boulevard. Check <a href="https://rrmetro.org/" rel="noopener">Rock Region METRO</a> before you set out.`
};
