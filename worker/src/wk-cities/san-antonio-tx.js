// San Antonio this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/san-antonio-tx.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const DOWNTOWN = ["78204", "78205", "78207", "78210", "78215"];
const MIDTOWN = ["78201", "78209", "78212", "78218"];
const NORTHWEST = ["78230", "78231", "78240", "78248", "78249", "78255", "78256", "78257"];
const NORTH = ["78213", "78216", "78217", "78232", "78233", "78239", "78247", "78258", "78259", "78260", "78261", "78266"];
const WEST_SOUTH = ["78211", "78214", "78221", "78223", "78224", "78225", "78226", "78227", "78228", "78237", "78238", "78242", "78245", "78250", "78251", "78252", "78253", "78254", "78264"];
export default {
  base: "/christmas-events/san-antonio-tx",
  guide: "/texas-events/san-antonio/best-christmas-activities",
  stay22: { lat: "29.4241", lng: "-98.4886", v: "the River Walk, San Antonio", c: "san-antonio-this-weekend-map" },
  short: "San Antonio",
  // Dec 7 2026, Search Console (last 90 days, site-wide): the events people search by name in this city. They come
  // right after the landmark when the weekend page and the guide pick which events to name in their descriptions
  demand: /coca[- ]cola|river walk|river of lights|santa wonderland|christmas train/i,
  // San Antonio by ZIP (the guide's Events, Dec 7: Downtown 27 with the 4 that have no ZIP, West and South Side 11,
  // Brackenridge and Alamo Heights 5, North and Northeast 5, Northwest 4, Beyond San Antonio 4), downtown first
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "san antonio" ? "Downtown" : "Beyond San Antonio";
    if (DOWNTOWN.includes(z)) return "Downtown";
    if (MIDTOWN.includes(z)) return "Brackenridge and Alamo Heights";
    if (NORTHWEST.includes(z)) return "Northwest";
    if (NORTH.includes(z)) return "North and Northeast";
    if (WEST_SOUTH.includes(z)) return "West and South Side";
    return "Beyond San Antonio"; },
  order: ["Downtown", "Brackenridge and Alamo Heights", "Northwest", "North and Northeast", "West and South Side", "Beyond San Antonio"],
  unit: "area",
  // r 0.35 reaches Tejas Rodeo in Bulverde; metro "san-antonio" has no TR_METROS page on purpose: only 2 Christmas train
  // rides within 100 miles (Santa's Railroad Wonderland, Bertram's North Pole Flyer), under TR_METRO_MIN
  hub: "san-antonio-tx", lat: 29.4241, lng: -98.4936, r: 0.35, city: "San Antonio", metro: "san-antonio", state: "/christmas-events/texas",
  // downtown splits for day plans and hotels: the Pearl and Museum Reach end of the river, and the rest of downtown
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Downtown") return area;
    return z === "78215" ? "the Pearl and the Museum Reach" : "the River Walk and the Alamo"; },
  intro: [`We're Matt and Kelsey Cecil, and when December comes we go through San Antonio's Christmas calendar to find what's worth the trip with the kids. San Antonio puts a lot of its season in one walkable place, the River Walk and the plazas around the Alamo, and then spreads the big parks and light shows out along the highways. This page lists every Christmas event we track in and around San Antonio for Saturday and Sunday, with times, prices and the weather, so you can plan the weekend in one sitting.`,
    `With kids, we would spend one part of the day downtown on foot, the River Walk lights, Market Square and a show at the Tobin or the Majestic, and save the drive for one big stop like the zoo, Six Flags or SeaWorld. Bringing the whole family, grandparents and all? Our day plans below keep each day in one part of town. And on a night with a sitter, the River Walk after dark is hard to beat for two; grab tickets for anything timed a few days early.`],
  stay: { "the River Walk and the Alamo": "River Walk, San Antonio", "the Pearl and the Museum Reach": "Pearl District, San Antonio", "Downtown": "Downtown San Antonio, San Antonio",
    "Brackenridge and Alamo Heights": "Alamo Heights, San Antonio", "Northwest": "La Cantera, San Antonio", "North and Northeast": "Stone Oak, San Antonio",
    "West and South Side": "SeaWorld San Antonio, San Antonio", "Beyond San Antonio": "New Braunfels, Texas" },
  stayCity: "San Antonio, Texas",
  landmark: { name: "the River Walk lights", re: /river walk|river of lights/i, main: /holiday lights on the river walk/i, tip: "Weekend evenings are the busiest time there, so with kids we would go right when the lights come on and walk up to the quieter Museum Reach after" },
  around: `Getting around: downtown, the River Walk, the Alamo and Market Square are close enough to do on foot, while the zoo, Six Flags, SeaWorld and the light parks are a drive, so plan one of those per day. Garages near the River Walk fill up on December weekends. Check <a href="https://www.viainfo.net/" rel="noopener">VIA</a> for buses into downtown, and bring a layer for the evening.`
};
