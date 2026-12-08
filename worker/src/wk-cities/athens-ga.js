// Athens this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/athens-ga.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["30601", "30602"];
const A1 = ["30605"];
const A2 = ["30606"];
const A3 = ["30607"];
const A4 = ["30622", "30677"];
const A5 = ["30648"];
export default {
  base: "/christmas-events/athens-ga",
  guide: "/georgia-events/athens/best-christmas-activities",
  stay22: { lat: "33.9519", lng: "-83.3576", v: "Downtown Athens and UGA", c: "athens-this-weekend-map" },
  short: "Athens",
  // Dec 8 2026, Search Console: Athens, Greece and other Athenses share the name, and people type "athens ga christmas parade 2026" (255), so titles and descriptions say Athens, GA
  seo: "Athens, GA",
  // Dec 7 2026, Search Console (last 90 days): "athens ga christmas parade 2026" (255) and "athens christmas parade 2026" (239), "athens symphony christmas concert" (143), "athens santa run 2026" (72), "athens parade of lights 2026" (61)
  demand: /christmas parade|desfile|symphony|wonderlights|nutcracker|whoville|tree lighting/i,
  // Athens by ZIP (the guide's Events, Dec 7: Downtown 5, West Athens 5, Lexington 5, Bogart 4, East Athens 1, North Athens 1, and the Beechwood tree lighting with no ZIP)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "athens" ? "Downtown Athens and UGA" : /bogart|watkinsville/.test(l) ? "Bogart and Oconee County" : /lexington/.test(l) ? "Lexington and Oglethorpe County" : "Beyond Athens";
    if (A0.includes(z)) return "Downtown Athens and UGA";
    if (A1.includes(z)) return "East Athens and the Botanical Garden";
    if (A2.includes(z)) return "West Athens";
    if (A3.includes(z)) return "North Athens";
    if (A4.includes(z)) return "Bogart and Oconee County";
    if (A5.includes(z)) return "Lexington and Oglethorpe County";
    return "Beyond Athens"; },
  order: ["Downtown Athens and UGA", "East Athens and the Botanical Garden", "West Athens", "North Athens", "Bogart and Oconee County", "Lexington and Oglethorpe County", "Beyond Athens"],
  unit: "area",
  // r 0.3 reaches Bogart, Watkinsville and Lexington. metro "athens" has no TR_METROS page on purpose: 2 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "athens-ga", lat: 33.9519, lng: -83.3576, r: 0.3, city: "Athens", metro: "athens", state: "/christmas-events/georgia",
  hood: (pc, area) => area,
  intro: [`Athens is a college town that keeps celebrating after the students leave for break, and we're Matt and Kelsey Cecil, a husband and wife who read through the Classic City's Christmas listings each December. The State Botanical Garden lights up as Winter WonderLights, the Under the Tree parade comes downtown in English and Spanish, the Athens Symphony plays its free Christmas concerts at the Classic Center, and the parks put on a run of Whoville days with ugly sweaters, sprinkles and a Grinch breakfast. Bogart and Lexington add library storytimes. Below is the full weekend by area, with hours, cost and weather.`,
    `With kids, we would spend a morning at a Whoville event or the gingerbread workshop at Lay Park, then drive out to the Botanical Garden for WonderLights after dark. Grandparents with you? Each day plan below stays in town or in one nearby county. A grown-up evening could be the symphony's concert and dinner downtown; the free concert tickets and WonderLights' Saturday times are the first to go. Sandy Creek Nature Center's cookies with Santa make a quieter morning for little ones, and Lexington's library adds a pajama day and a cookie swap if you want to get out of town for an hour.`],
  stay: { "Downtown Athens and UGA": "Downtown Athens, Athens", "East Athens and the Botanical Garden": "Athens, Georgia", "West Athens": "Five Points, Athens", "North Athens": "Athens, Georgia", "Bogart and Oconee County": "Watkinsville, Georgia", "Lexington and Oglethorpe County": "Athens, Georgia", "Beyond Athens": "Madison, Georgia" },
  stayCity: "Athens, Georgia",
  landmark: { name: "Winter WonderLights at the State Botanical Garden", re: /wonderlights/i, main: /winter wonderlights/i, tip: "Weekend nights are the busiest, so with kids we would book the first time slot and wear real shoes, since the paths run through the woods" },
  around: `Getting around: downtown Athens is walkable, and Athens-Clarke County Transit runs free fixed-route buses around town and to the campus. The Botanical Garden, Bogart and Lexington are drives, and UGA game-day traffic is over by December, so roads are easier than in the fall. Downtown parking decks on College Avenue and Washington Street are the easiest for the parade and the Classic Center, and the North Oconee River Greenway makes a flat walk between downtown and the Botanical Garden side of town for older kids. Lexington and Bogart are each about fifteen to twenty minutes out on US 78, so their library storytimes pair best with a morning in town rather than an evening. Lay Park, home of the gingerbread workshop and the Jolly Jamboree, is a few blocks east of downtown, and Howard Park's Grinch breakfast is on the west side near the west-side Whoville events, so a west-side morning and a downtown afternoon fit together. Check <a href="https://www.accgov.com/transit" rel="noopener">Athens-Clarke County Transit</a> before you set out.`
};
