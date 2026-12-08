// Reno this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/reno-nv.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["89501", "89502", "89509", "89595"];
const A1 = ["89511", "89521"];
const A2 = ["89503", "89519", "89523"];
const A3 = ["89506", "89508"];
const A4 = ["89431", "89434", "89436", "89441"];
const A5 = ["89448", "89449", "89451"];
const A6 = ["89440"];
export default {
  base: "/christmas-events/reno-nv",
  guide: "/nevada-events/reno/best-christmas-activities",
  stay22: { lat: "39.5296", lng: "-119.8138", v: "Downtown Reno", c: "reno-this-weekend-map" },
  short: "Reno",
  // Dec 7 2026, Search Console (last 90 days): "home for the holidays reno aces" (96, not on the guide yet), "reno christmas events" (42), "christmas events reno" (36), "polar express reno" (18)
  demand: /santa train|train o.? lights|cowboy christmas|nutcracker|polar express|holiday party/i,
  // Reno by ZIP (the guide's Events, Dec 7: Downtown and Midtown 12 with the one that has no ZIP, South Reno 5, Sparks 3, Carson City and Virginia City 3, Lake Tahoe and Truckee 2, Northwest Reno 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "reno" ? "Downtown and Midtown" : /sparks/.test(l) ? "Sparks" : /incline village|truckee|tahoe/.test(l) ? "Lake Tahoe and Truckee" : /carson city|virginia city/.test(l) ? "Carson City and Virginia City" : "Beyond Reno";
    if (A0.includes(z)) return "Downtown and Midtown";
    if (A1.includes(z)) return "South Reno";
    if (A2.includes(z)) return "Northwest Reno";
    if (A3.includes(z)) return "The North Valleys";
    if (A4.includes(z)) return "Sparks";
    if (A5.includes(z) || /^961\d\d$/.test(z)) return "Lake Tahoe and Truckee";
    if (A6.includes(z) || /^897\d\d$/.test(z)) return "Carson City and Virginia City";
    return "Beyond Reno"; },
  order: ["Downtown and Midtown", "South Reno", "Northwest Reno", "The North Valleys", "Sparks", "Lake Tahoe and Truckee", "Carson City and Virginia City", "Beyond Reno"],
  unit: "area",
  // r 0.4 reaches Carson City, Virginia City and Incline Village. metro "reno": 5 Christmas train rides run within 100 miles this season, enough for a metro train page, but there is no TR_METROS entry yet (a trains.js PR), so the weekend page links the Nevada trains page
  hub: "reno-nv", lat: 39.5296, lng: -119.8138, r: 0.4, city: "Reno", metro: "reno", state: "/christmas-events/nevada",
  hood: (pc, area) => area,
  intro: [`Reno's December comes with snow on the Sierra, and we're Matt and Kelsey Cecil, the two parents who sort through the Reno and Tahoe Christmas calendar for families each year, a season where the season has snow on the mountains and steam trains in the old mining towns. Reno's family events are small and friendly: library craft afternoons, Santa visits and a Nutcracker downtown, Cowboy Christmas at the Grand Sierra, and then the Santa train in Carson City and the Train O' Lights in Virginia City an hour's drive away. You'll find the full weekend below, grouped by area, with opening times, prices and a forecast for each day.`,
    `Our pick with kids: a library craft or a Santa visit in town by day, then the Virginia & Truckee's lit train up the hill after dark, with Tahoe's snow on the other day if the roads are clear. Bringing grandparents? The day plans below keep each day in the valley or up at the lake, never both. Without the kids, the Nutcracker downtown and dinner on the river walk make a good evening; the Virginia City train's weekend runs fill first. Sparks' gingerbread workshops and the downtown library's craft afternoons are small and often free, so they make an easy fallback when snow closes the road to Virginia City or the lake.`],
  stay: { "Downtown and Midtown": "Downtown Reno, Reno", "South Reno": "South Meadows, Reno", "Northwest Reno": "Northwest Reno, Reno", "The North Valleys": "Downtown Reno, Reno", "Sparks": "Sparks, Nevada", "Lake Tahoe and Truckee": "Incline Village, Nevada", "Carson City and Virginia City": "Carson City, Nevada", "Beyond Reno": "Truckee, California" },
  stayCity: "Reno, Nevada",
  landmark: { name: "the Train O' Lights in Virginia City", re: /train o.? lights/i, main: /train o.? lights/i, tip: "It's about forty minutes up the mountain from Reno, so with kids we would book an early ride, dress for the cold and check the road before leaving" },
  around: `Getting around: downtown Reno, Midtown and the river walk are close together, and RTC buses run to Sparks and South Reno. Incline Village's Santa party sits on Tahoe's north shore, an hour over Mount Rose when the pass is open. Carson City, Virginia City and Lake Tahoe are mountain drives, so check the weather and carry chains in a storm. Check <a href="https://www.rtcwashoe.com/" rel="noopener">RTC Washoe</a> before you set out, and look up NDOT's road report for Geiger Grade and Mount Rose Highway before any trip uphill, since both can close for snow on short notice.`
};
