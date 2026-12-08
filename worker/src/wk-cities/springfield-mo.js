// Springfield this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/springfield-mo.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["65802", "65806"];
const A1 = ["65804", "65807", "65809", "65810"];
const A2 = ["65803"];
const A3 = ["65613"];
const A4 = ["65536"];
const A5 = ["65616", "65721", "65714"];
export default {
  base: "/christmas-events/springfield-mo",
  guide: "/missouri-events/springfield/best-christmas-activities",
  stay22: { lat: "37.2090", lng: "-93.2923", v: "Downtown Springfield", c: "springfield-mo-this-weekend-map" },
  short: "Springfield",
  // Dec 8 2026, Search Console: Springfield, Illinois, Tennessee and Massachusetts share the name ("polar express springfield il" 291, "springfield tn christmas parade" 36), so titles and descriptions say Springfield, MO
  seo: "Springfield, MO",
  // Dec 7 2026, Search Console (last 90 days): "springfield christmas parade 2026" (845) and "springfield mo christmas parade 2026" (481), "bagwell lights springfield mo" (154), "christmas events springfield mo" (56)
  demand: /bagwell|gardens aglow|sea of lights|santa's wonderland|nutcracker|carriage rides|christmas tree house/i,
  // Springfield by ZIP (the guide's Events, Dec 7: Downtown and Park Central 12 with the 6 that have no ZIP, South Springfield 6, Bolivar 1, Lebanon 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "springfield" ? "Downtown and Park Central" : /bolivar/.test(l) ? "Bolivar and the North" : /lebanon/.test(l) ? "Lebanon and the East" : /branson|ozark|nixa/.test(l) ? "Branson and the South" : "Beyond Springfield";
    if (A0.includes(z)) return "Downtown and Park Central";
    if (A1.includes(z)) return "South Springfield";
    if (A2.includes(z)) return "North Springfield";
    if (A3.includes(z)) return "Bolivar and the North";
    if (A4.includes(z)) return "Lebanon and the East";
    if (A5.includes(z)) return "Branson and the South";
    return "Beyond Springfield"; },
  order: ["Downtown and Park Central", "South Springfield", "North Springfield", "Bolivar and the North", "Lebanon and the East", "Branson and the South", "Beyond Springfield"],
  unit: "area",
  // r 0.45 reaches Bolivar, Lebanon and Branson. metro "springfield-mo" has no TR_METROS page on purpose: 4 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "springfield-mo", lat: 37.209, lng: -93.2923, r: 0.45, city: "Springfield", metro: "springfield-mo", state: "/christmas-events/missouri",
  hood: (pc, area) => area,
  intro: [`Springfield's Christmas season is a lights town at heart, and we're Matt and Kelsey Cecil, two parents who read the Ozarks' holiday listings every year and keep the family ones. Gardens Aglow fills the Botanical Gardens, the Bagwell family's display and the Sea of Lights draw lines of cars, and Bass Pro's flagship builds its Santa's Wonderland, while Park Central Square has free carriage rides, a Christmas Tree House with Santa and Mrs. Claus, and a free skating rink. Everything on this weekend is set out below by area, with the hours, the price and a forecast.`,
    `We'd split a weekend with kids like this: the square for carriage rides and skating by day, then Gardens Aglow or the Bagwell Lights after dark, with Santa at Bass Pro on the second morning. Grandparents joining? The day plans below keep each day near downtown or on the south side, so the drives stay short. For grown-ups, the Springfield Ballet's Nutcracker or the symphony's Hollywood Christmas and a downtown dinner make the night; Gardens Aglow's weekend nights get crowded, so go early. The library branches' holiday concerts and crafts are free and rarely full, which makes them an easy fallback on a cold Ozarks afternoon.`],
  stay: { "Downtown and Park Central": "Downtown Springfield, Springfield", "South Springfield": "Battlefield Mall, Springfield", "North Springfield": "Downtown Springfield, Springfield", "Bolivar and the North": "Bolivar, Missouri", "Lebanon and the East": "Lebanon, Missouri", "Branson and the South": "Branson, Missouri", "Beyond Springfield": "Ozark, Missouri" },
  stayCity: "Springfield, Missouri",
  landmark: { name: "the Bagwell Lights", re: /bagwell/i, main: /bagwell lights/i, tip: "It's a drive-through, and the line backs up on weekend nights, so with kids we would go early in the evening with snacks in the car" },
  around: `Getting around: City Utilities buses run from the downtown transit center across town, and Park Central Square and the C-Street market are easy to walk. Gardens Aglow, Bass Pro and the light displays are a drive, and Bolivar, Lebanon and Branson each take about an hour. Park Central Square is the center of downtown, with the C-Street market a few blocks north on Commercial Street. Bass Pro's flagship and the Botanical Gardens are both on the south side off Sunshine Street and Campbell Avenue, so they pair well on one afternoon, and the Sea of Lights and Bagwell displays are short drives from there. Commercial Street's old storefronts host the C-Street market on weekends, and the Christmas Tree House on Park Central Square is open in the afternoons, so a downtown walk can cover both before the lights open after dark. Most of the town's family events are within twenty minutes of the square. Check <a href="https://www.cityutilities.net/" rel="noopener">City Utilities</a> before you set out.`
};
