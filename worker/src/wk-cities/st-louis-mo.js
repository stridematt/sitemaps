// St. Louis this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/st-louis-mo.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["63101", "63102", "63103", "63104", "63106"];
const A1 = ["63108", "63110", "63112", "63113"];
const A2 = ["63109", "63111", "63116", "63118", "63139"];
const A3 = ["63107", "63115", "63120", "63147"];
const A4 = ["63017", "63117", "63119", "63122", "63124", "63131", "63141", "63143", "63144"];
const A5 = ["63301", "63303", "63304"];
const A6 = ["62201", "62220", "62221", "62223", "62226"];
export default {
  base: "/christmas-events/st-louis-mo",
  guide: "/missouri-events/st-louis/best-christmas-activities",
  stay22: { lat: "38.6270", lng: "-90.1994", v: "Downtown St. Louis", c: "st-louis-this-weekend-map" },
  short: "St. Louis",
  // Dec 7 2026, Search Console (last 90 days): "polar express st louis" (3,186) and "st louis polar express" (692), "polar express st louis 2026" (446), "st louis christmas events" (46), "breakfast with santa st louis zoo"
  demand: /polar express|wild lights|garden glow|winterfest|christkindl|cirque|christmas traditions/i,
  // St. Louis by ZIP (the guide's Events, Dec 7: Downtown and Union Station 8, the Central West End and Forest Park 7, North City 2, the County 3, St. Charles 1, the Metro East 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "st. louis" ? "Downtown and Union Station" : /kirkwood|maplewood|town and country|webster groves|clayton/.test(l) ? "St. Louis County" : /st\.? charles/.test(l) ? "St. Charles" : /belleville|edwardsville|collinsville/.test(l) ? "The Metro East" : "Beyond St. Louis";
    if (A0.includes(z)) return "Downtown and Union Station";
    if (A1.includes(z)) return "The Central West End and Forest Park";
    if (A2.includes(z)) return "South City";
    if (A3.includes(z)) return "North City";
    if (A4.includes(z)) return "St. Louis County";
    if (A5.includes(z)) return "St. Charles";
    if (A6.includes(z)) return "The Metro East";
    return "Beyond St. Louis"; },
  order: ["Downtown and Union Station", "The Central West End and Forest Park", "South City", "North City", "St. Louis County", "St. Charles", "The Metro East", "Beyond St. Louis"],
  unit: "area",
  // r 0.35 reaches St. Charles, Kirkwood and Belleville. metro "st-louis" has no TR_METROS page on purpose: 2 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "st-louis-mo", lat: 38.627, lng: -90.1994, r: 0.35, city: "St. Louis", metro: "st-louis", state: "/christmas-events/missouri",
  hood: (pc, area) => area,
  intro: [`Union Station is where a St. Louis Christmas begins for a lot of families, with the Polar Express rolling out under the old train shed, and we're Matt and Kelsey Cecil, the parents who sort the region's holiday listings every December. Beyond it you'll find the zoo's Wild Lights and Garden Glow at the Missouri Botanical Garden, both in the south of the city, skating at Winterfest in Kiener Plaza, the City Museum's weird and wonderful holidays, and Christmas Traditions on St. Charles' old Main Street. Saturday and Sunday follow below, sorted by area, with start times, prices and the weather.`,
    `Here's how we'd split it with kids: Union Station for the train and Winterfest's rink one day, Wild Lights or Garden Glow once it's dark on the other. If grandparents are coming, the day plans below keep each day downtown or around Forest Park. For a night out, Cirque Dreams Holidaze at the Fox and a late dinner in Midtown make a good one; the Polar Express and Garden Glow's Saturday times fill first.`],
  stay: { "Downtown and Union Station": "Downtown St. Louis, St. Louis", "The Central West End and Forest Park": "Central West End, St. Louis", "South City": "Tower Grove, St. Louis", "North City": "Downtown St. Louis, St. Louis", "St. Louis County": "Clayton, Missouri", "St. Charles": "St. Charles, Missouri", "The Metro East": "Belleville, Illinois", "Beyond St. Louis": "Chesterfield, Missouri" },
  stayCity: "St. Louis, Missouri",
  landmark: { name: "the Polar Express in St. Louis", re: /polar express/i, main: /polar express train ride/i, tip: "Weekend rides from Union Station go first, so with kids we would book the earliest one and come in pajamas, the way most families do" },
  around: `Getting around: MetroLink light rail stops at Union Station, downtown and the Central West End, and Forest Park has its own stop for the zoo side. The Botanical Garden, St. Charles, Kirkwood and Belleville are a drive, and Garden Glow's lots fill on weekend nights. Check <a href="https://www.metrostlouis.org/" rel="noopener">Metro Transit</a> before you set out.`
};
