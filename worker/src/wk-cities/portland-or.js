// Portland this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/portland-or.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["97201", "97204", "97205", "97209", "97210"];
const A1 = ["97202", "97206", "97214", "97215", "97216", "97236", "97266"];
const A2 = ["97203", "97211", "97212", "97213", "97217", "97218", "97220", "97227", "97230", "97232"];
const A3 = ["97219", "97221", "97223", "97225", "97239"];
const A4 = ["97005", "97006", "97007", "97008", "97113", "97123", "97124", "97229"];
const A5 = ["97015", "97034", "97035", "97086", "97222", "97267"];
export default {
  base: "/christmas-events/portland-or",
  guide: "/oregon-events/portland/best-christmas-activities",
  // Dec 10 2026 (Matt: fix the lowest-CTR big guides; Search Console 28 days): one-week test, landmark first, towns in the description.
  titleTpl: ["Portland, OR Christmas Events {yr}: ZooLights and {n1} More", "Portland Christmas Events {yr}: ZooLights and {n1} More"],
  descTpl: ["{n} Christmas events in Portland, Hillsboro, Lake Oswego and Vancouver, WA for {yr}{fr}, with ZooLights at the Oregon Zoo. Dates and prices.", "{n} Christmas events in Portland and nearby for {yr}{fr}, with ZooLights at the Oregon Zoo. Dates and prices."],
  needsLandmark: true,
  stay22: { lat: "45.5152", lng: "-122.6784", v: "Downtown Portland", c: "portland-this-weekend-map" },
  short: "Portland",
  // Dec 7 2026, Search Console: many Portland searches are for Portland, Maine ("polar express portland maine" 2,407), so titles and descriptions say Portland, OR (as the guide's own title does)
  seo: "Portland, OR",
  // Dec 7 2026, Search Console (last 90 days): "polar express portland" (1,315, 17 clicks), "portland tree lighting 2026" (1,114, 11 clicks), "portland christmas tree lighting" (491, 15 clicks), "christmas train portland" (428), "cinnamon bear cruise portland" (65)
  demand: /polar express|tree lighting|christmas ships|cinnamon bear|holiday express|zoolights|peacock lane|festival of lights/i,
  // Portland by ZIP (the guide's Events, Dec 7: Downtown and the Pearl 10 with the one that has no ZIP, Southeast Portland 6, Northeast and North Portland 4, the Westside and Hillsboro 3, Lake Oswego and Milwaukie 2, Beyond 2, Southwest 1, Vancouver 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "portland" ? "Downtown and the Pearl" : /beaverton|hillsboro|cornelius|tigard/.test(l) ? "The Westside and Hillsboro" : /lake oswego|milwaukie|happy valley/.test(l) ? "Lake Oswego and Milwaukie" : /vancouver|washougal|camas/.test(l) ? "Vancouver and Washougal" : "Beyond Portland";
    if (A0.includes(z)) return "Downtown and the Pearl";
    if (A1.includes(z)) return "Southeast Portland";
    if (A2.includes(z)) return "Northeast and North Portland";
    if (A3.includes(z)) return "Southwest Portland";
    if (A4.includes(z)) return "The Westside and Hillsboro";
    if (A5.includes(z)) return "Lake Oswego and Milwaukie";
    if (/^986\d\d$/.test(z)) return "Vancouver and Washougal";
    return "Beyond Portland"; },
  order: ["Downtown and the Pearl", "Southeast Portland", "Northeast and North Portland", "Southwest Portland", "The Westside and Hillsboro", "Lake Oswego and Milwaukie", "Vancouver and Washougal", "Beyond Portland"],
  unit: "area",
  // r 0.35 reaches Hillsboro, Lake Oswego and Vancouver; metro "portland" is a TR_METROS page
  hub: "portland-or", lat: 45.5152, lng: -122.6784, r: 0.35, city: "Portland", metro: "portland", state: "/christmas-events/oregon",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, two parents who go through Portland's Christmas calendar every December, rain gear and all. Portland's season has a lot on the water and under the trees: the Christmas Ships sailing the Willamette and the Columbia, the Cinnamon Bear cruise, ZooLights in the West Hills, Peacock Lane's lit block in the southeast and the big tree in Pioneer Courthouse Square. Scroll down for the full Saturday and Sunday list, grouped by neighborhood, with hours, ticket prices and the forecast next to each one.`,
    `Our pick with kids: OMSI's rink and a holiday express ride by day, and ZooLights or a spot on the riverbank for the Christmas Ships after dark, with Peacock Lane as a free walk on the other night. If grandparents are joining, the day plans below keep each day on the west or the east side of the river. Without the kids, the Holiday Pops or Pittock Mansion's holiday rooms make the evening; ZooLights' weekend times go first.`],
  stay: { "Downtown and the Pearl": "Pearl District, Portland", "Southeast Portland": "Hawthorne, Portland", "Northeast and North Portland": "Lloyd District, Portland", "Southwest Portland": "Downtown Portland, Portland", "The Westside and Hillsboro": "Hillsboro, Oregon", "Lake Oswego and Milwaukie": "Lake Oswego, Oregon", "Vancouver and Washougal": "Vancouver, Washington", "Beyond Portland": "Beaverton, Oregon" },
  stayCity: "Portland, Oregon",
  landmark: { name: "ZooLights at the Oregon Zoo", re: /zoolights/i, main: /zoolights/i, tip: "Weekend evenings are the busiest time there, so with kids we would take MAX up to the zoo, skip the parking line and book the first entry" },
  around: `Getting around: MAX light rail and the Portland Streetcar cover downtown, the Pearl and the inner east side, and MAX stops right at the zoo. Peacock Lane, Lake Oswego and Hillsboro are short drives, and the Christmas Ships are best watched from a riverside park. Check <a href="https://trimet.org/" rel="noopener">TriMet</a> before you set out, and pack rain jackets.`
};
