// Fresno this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/fresno-ca.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["93702", "93706", "93721"];
const A1 = ["93703", "93704", "93705", "93726"];
const A2 = ["93710", "93711", "93720", "93722"];
const A3 = ["93611", "93612", "93619"];
const A4 = ["93630", "93656"];
export default {
  base: "/christmas-events/fresno-ca",
  guide: "/california-events/fresno/best-christmas-activities",
  // Dec 10 2026 (Matt: fix the lowest-CTR big guides; Search Console 28 days): one-week test, landmark first, towns in the description.
  titleTpl: ["Fresno Christmas Events {yr}: Christmas Tree Lane and {n1} More", "Fresno Christmas Events {yr}: Tree Lane and {n1} More"],
  descTpl: ["{n} Christmas events in Fresno and Clovis for {yr}{fr}, with Christmas Tree Lane on Van Ness Boulevard. Dates and prices.", "{n} Christmas events in Fresno and Clovis for {yr}{fr}, with Christmas Tree Lane. Dates and prices."],
  needsLandmark: true,
  stay22: { lat: "36.7378", lng: "-119.7871", v: "Tower District", c: "fresno-this-weekend-map" },
  short: "Fresno",
  // Dec 7 2026, Search Console (last 90 days): "christmas tree lane fresno 2026" (280) and "christmas tree lane fresno" (244), "fresno christmas parade 2026" (7), "polar express fresno" (8)
  demand: /christmas tree lane|christmas in the valley|nutcracker|christmas parade|kearney|grinch/i,
  // Fresno by ZIP (the guide's Events, Dec 7: Central Fresno and the Tower District 5, Downtown 4, North Fresno 4, the West Side 1, Kerman and Riverdale 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "fresno" ? "The Fairgrounds and Downtown" : /clovis/.test(l) ? "Clovis" : /kerman|riverdale/.test(l) ? "Kerman, Riverdale and the County" : "Beyond Fresno";
    if (A0.includes(z)) return "The Fairgrounds and Downtown";
    if (A1.includes(z)) return "Central Fresno and the Tower District";
    if (A2.includes(z)) return "North Fresno and Fig Garden";
    if (A3.includes(z)) return "Clovis";
    if (A4.includes(z)) return "Kerman, Riverdale and the County";
    return "Beyond Fresno"; },
  order: ["The Fairgrounds and Downtown", "Central Fresno and the Tower District", "North Fresno and Fig Garden", "Clovis", "Kerman, Riverdale and the County", "Beyond Fresno"],
  unit: "area",
  // r 0.35 reaches Clovis, Kerman and Riverdale. metro "fresno" has no TR_METROS page on purpose: 2 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "fresno-ca", lat: 36.7378, lng: -119.7871, r: 0.35, city: "Fresno", metro: "fresno", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: [`Fresno's oldest Christmas tradition is a street, Christmas Tree Lane, where the Van Ness Boulevard homes light up for two miles every December, and we're Matt and Kelsey Cecil, two parents who sort the Central Valley's holiday listings for families each year. The Fresno Fairgrounds hosts Christmas in the Valley, the Kearney Mansion holds its Sounds of the Season, the art museum throws a holiday family day, two Nutcrackers come downtown, and downtown holds its long-running Christmas parade, while Kerman and Riverdale add Santa breakfasts and visits. The valley's farm towns add their own Santa mornings. Saturday and Sunday are below by area, with times, prices and the weather.`,
    `With kids, our plan would be the art museum's family day or a Grinch food festival in the afternoon and Christmas Tree Lane after dark, on foot or by car, with Christmas in the Valley at the fairgrounds the next evening. With grandparents along, the day plans below keep each day in central Fresno or on the north side. For a night out, a Nutcracker downtown and dinner in the Tower District make the evening; Christmas Tree Lane's walk nights are the busiest, so check which nights are open to cars.`],
  stay: { "The Fairgrounds and Downtown": "Downtown Fresno, Fresno", "Central Fresno and the Tower District": "Tower District, Fresno", "North Fresno and Fig Garden": "Fig Garden, Fresno", "Clovis": "Clovis, California", "Kerman, Riverdale and the County": "Fresno, California", "Beyond Fresno": "Visalia, California" },
  stayCity: "Fresno, California",
  landmark: { name: "Christmas Tree Lane on Van Ness Boulevard", re: /christmas tree lane/i, main: /christmas tree lane/i, tip: "It's two miles of lit homes along Van Ness Boulevard, and the walk-only nights draw big crowds, so with kids we would park on a side street early, walk one stretch rather than all of it, and bring cocoa in a thermos" },
  around: `Getting around: Fresno is a driving city. Christmas Tree Lane runs along Van Ness Boulevard north of the Tower District, the fairgrounds are in southeast Fresno off Kings Canyon Road, the Kearney Mansion is west of town in Kearney Park, and the Nutcrackers play downtown by the convention center. North Fresno's shops and Fashion Fair sit along Shaw Avenue, Clovis is fifteen minutes east, and Kerman and Riverdale are about thirty minutes out. FAX buses cover the main roads. Clovis Old Town's shops are a short drive east if you want a small-town stop, and Woodward Park on the north side is a good place to let kids run before an evening on Van Ness. Winter fog, called tule fog here, can settle in after dark, so drive slowly on the way home. Fresno Chaffee Zoo sits in Roeding Park just west of the Tower District, and the park's playgrounds and Storyland next door suit younger kids on a mild afternoon. Downtown's Chukchansi Park and the Fulton Street mall are a short drive south, and the Tower District's restaurants and old theater make an easy dinner stop before the lights on Van Ness. Check <a href="https://www.fresno.gov/transportation/fax/" rel="noopener">FAX</a> before you set out.`
};
