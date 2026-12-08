// Salt Lake City this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/salt-lake-city-ut.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const DOWNTOWN = ["84101", "84102", "84111", "84150", "84180"];
const EAST = ["84103", "84105", "84106", "84108", "84109", "84112", "84113", "84117", "84124", "84152"];
const WEST = ["84104", "84116", "84118", "84119", "84120", "84123", "84128", "84044"];
const SOUTH = ["84009", "84020", "84047", "84065", "84070", "84081", "84084", "84088", "84092", "84093", "84094", "84095", "84096", "84107", "84121"];
const NORTH = ["84010", "84014", "84015", "84025", "84037", "84040", "84041", "84054", "84087"];
const SOUTH_T = /draper|sandy|south jordan|west jordan|riverton|herriman|murray|midvale|cottonwood heights|bluffdale/;
const UTAH_T = /lehi|provo|orem|american fork|pleasant grove|springville/;
const NORTH_T = /ogden|layton|bountiful|centerville|farmington|kaysville|clearfield|syracuse/;
export default {
  base: "/christmas-events/salt-lake-city-ut",
  guide: "/utah-events/salt-lake-city/best-christmas-activities",
  stay22: { lat: "40.7700", lng: "-111.8910", v: "Downtown Salt Lake City", c: "salt-lake-city-this-weekend-map" },
  // "Salt Lake": with "Salt Lake City" the weekend title runs past 60 characters and loses its count; the H1 and copy keep the full name
  short: "Salt Lake",
  // Dec 7 2026, Search Console: people search the full name ("christmas events salt lake city"), so titles and descriptions use it
  seo: "Salt Lake City",
  // Dec 7 2026, Search Console (last 90 days, site-wide): the events people search by name in this city. They come
  // right after the landmark when the weekend page and the guide pick which events to name in their descriptions
  demand: /hogle|zoolights|ogden christmas village|christmas market/i,
  // Dec 7 2026, Search Console: the end of the guide's main heading ("Christmas Activities")
  h1Things: "Christmas Activities",
  // the Salt Lake Valley by ZIP (the guide's Events, Dec 7: South Valley 14, Downtown 9, East Side and Sugar House 9,
  // West Side 4, Utah County 3, Ogden and Davis County 3), downtown first. The catch-all is "Around Salt Lake City", not
  // "Beyond": events whose card has no Event node reach here with no ZIP or town (Hogle Zoo, the Capitol Theatre Nutcracker
  // on Dec 7), so the label must not claim they are outside the city
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (DOWNTOWN.includes(z)) return "Downtown";
    if (EAST.includes(z) || (!z && /millcreek|holladay/.test(l))) return "East Side and Sugar House";
    if (WEST.includes(z) || (!z && /kearns|taylorsville|west valley/.test(l))) return "West Side";
    if (SOUTH.includes(z) || (!z && SOUTH_T.test(l))) return "South Valley";
    if (/^846/.test(z) || ["84003", "84004", "84042", "84043", "84057", "84058", "84062", "84097"].includes(z) || (!z && UTAH_T.test(l))) return "Utah County";
    if (/^844/.test(z) || NORTH.includes(z) || (!z && NORTH_T.test(l))) return "Ogden and Davis County";
    if (!z && l === "salt lake city") return "Downtown";
    return "Around Salt Lake City"; },
  order: ["Downtown", "East Side and Sugar House", "West Side", "South Valley", "Utah County", "Ogden and Davis County", "Around Salt Lake City"],
  unit: "area",
  // r 0.6 reaches the Heber alpacas, the Morgan sleigh rides and the American Fork wreath class (rally-offers, Dec 7);
  // metro "salt-lake-city" has no TR_METROS page on purpose: one Christmas train within 100 miles (Heber), under TR_METRO_MIN
  hub: "salt-lake-city-ut", lat: 40.7608, lng: -111.891, r: 0.6, city: "Salt Lake City", metro: "salt-lake-city", state: "/christmas-events/utah",
  // Temple Square and the Gateway split from the rest of downtown for day plans and hotels
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Downtown") return area;
    return ["84101", "84150"].includes(z) ? "Temple Square and the Gateway" : "Downtown"; },
  intro: [`We're Matt and Kelsey Cecil, and every December we sort out which Salt Lake outings are worth getting the kids into snow boots for. Around Salt Lake City the season stretches from the lights downtown to the South Valley, Lehi and Ogden, and most of the big nights are outside in the cold. This page lists every Christmas event we track in and around Salt Lake City for Saturday and Sunday, with times, prices and the weather, so you can pick the ones worth the drive.`,
    `With kids, we would pair one warm stop with one cold one: Breakfast with Santa or a Nutcracker matinee by day, then ZooLights at Hogle Zoo or the lights downtown after dark, riding TRAX in so nobody hunts for parking. Bringing grandparents along? Our day plans below keep each day in one part of the valley. If the grandparents can take the kids for an evening, the after dark list is where Salt Lake shines, and anything ticketed is worth reserving by Thursday.`],
  stay: { "Temple Square and the Gateway": "Temple Square, Salt Lake City", "Downtown": "Downtown Salt Lake City, Salt Lake City",
    "East Side and Sugar House": "Sugar House, Salt Lake City", "West Side": "West Valley City, Utah", "South Valley": "Sandy, Utah",
    "Utah County": "Lehi, Utah", "Ogden and Davis County": "Ogden, Utah", "Around Salt Lake City": "Salt Lake City, Utah" },
  stayCity: "Salt Lake City, Utah",
  landmark: { name: "ZooLights at Hogle Zoo", re: /zoolights|hogle holidays/i, main: /hogle holidays/i, tip: "Weekend evenings are the busiest time there, so with kids we would go right when the lights come on and dress for the cold" },
  around: `Getting around: TRAX runs from the South Valley and the airport into downtown, and the stations around Temple Square sit in the Free Fare Zone, so the train saves parking on the busiest nights. Lehi and Ogden are each about 30 to 40 minutes by car. Check <a href="https://www.rideuta.com/" rel="noopener">UTA</a> before you set out, and pack hats and gloves for the evening.`
};
