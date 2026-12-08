// Nashville this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/nashville-tn.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["37201", "37203", "37208", "37213", "37219", "37228", "37243"];
const OPRY = ["37076", "37138", "37214", "37217"];
const SOUTH = ["37204", "37210", "37211", "37220", "37013"];
const WEST = ["37205", "37209", "37212", "37215", "37221"];
const EAST = ["37206", "37207", "37216", "37115"];
const WILLIAMSON = ["37027", "37064", "37067", "37069", "37135", "37179"];
export default {
  base: "/christmas-events/nashville-tn",
  guide: "/tennessee-events/nashville/best-christmas-activities",
  stay22: { lat: "36.1600", lng: "-86.7780", v: "Downtown Nashville", c: "nashville-this-weekend-map" },
  short: "Nashville",
  // Dec 7 2026, Search Console (last 90 days): "christmas train nashville" (176) and "nashville christmas train" (150),
  // "santa express nashville", "christmas village", "holiday market", "nashville zoo christmas"
  demand: /christmas train|santa express|christmas village|holiday market|glow wild|nutcracker/i,
  // Nashville by ZIP (the guide's Events, Dec 7: Downtown and the Gulch 13 with the one that has no ZIP, Beyond 6,
  // Opryland and Donelson 4, South Nashville and the Zoo 3, Franklin 2, West Nashville 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "nashville" ? "Downtown and the Gulch" : /franklin|brentwood|nolensville|thompson/.test(l) ? "Franklin and Williamson County" : "Beyond Nashville";
    if (CORE.includes(z)) return "Downtown and the Gulch";
    if (OPRY.includes(z)) return "Opryland and Donelson";
    if (SOUTH.includes(z)) return "South Nashville and the Zoo";
    if (WEST.includes(z)) return "West Nashville and Belle Meade";
    if (EAST.includes(z)) return "East Nashville";
    if (WILLIAMSON.includes(z)) return "Franklin and Williamson County";
    return "Beyond Nashville"; },
  order: ["Downtown and the Gulch", "Opryland and Donelson", "South Nashville and the Zoo", "West Nashville and Belle Meade", "East Nashville", "Franklin and Williamson County", "Beyond Nashville"],
  unit: "area",
  // r 0.4 reaches Franklin, Lebanon and Clarksville. metro "nashville" has no TR_METROS page on purpose: one Christmas
  // train ride within 100 miles this season, under TR_METRO_MIN, so no thin metro page; the page still lists it
  hub: "nashville-tn", lat: 36.1627, lng: -86.7816, r: 0.4, city: "Nashville", metro: "nashville", state: "/christmas-events/tennessee",
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Downtown and the Gulch") return area;
    return ["37208", "37228"].includes(z) ? "Germantown" : "Downtown and the Gulch"; },
  intro: [`We're Matt and Kelsey Cecil, two parents who go through Nashville's Christmas calendar every December looking for what works with kids. Nashville's season is loud and spread out: movie nights on the library steps downtown, the ice and the lights at Opryland, the zoo's glow walk, and old Christmas towns like Franklin a short drive south. This page lists every Christmas event we track in and around Nashville for Saturday and Sunday, with times, prices and the weather, so you can choose before you head out.`,
    `With kids, we would keep one day downtown, a Santa breakfast, a movie on the steps and the lights at Nashville Yards, and save Opryland or the Santa Express train for the other. Grandparents visiting? The day plans lower down keep each day in one part of Middle Tennessee, so nobody sits in Briley Parkway traffic twice. For a night out for two, a holiday concert downtown or Franklin's Dickens street fair is where we would start; Opryland's weekend times go first.`],
  stay: { "Downtown and the Gulch": "Downtown Nashville, Nashville", "Germantown": "Germantown, Nashville", "Opryland and Donelson": "Music Valley, Nashville",
    "South Nashville and the Zoo": "Brentwood, Tennessee", "West Nashville and Belle Meade": "West End, Nashville", "East Nashville": "East Nashville, Nashville",
    "Franklin and Williamson County": "Franklin, Tennessee", "Beyond Nashville": "Murfreesboro, Tennessee" },
  stayCity: "Nashville, Tennessee",
  landmark: { name: "ICE at Gaylord Opryland", re: /ice!? featuring|opryland/i, main: /ice!? featuring/i, tip: "Weekend time slots fill first, so with kids we would book the earliest entry and walk the hotel's indoor gardens after" },
  around: `Getting around: downtown, the Gulch and Germantown are close enough to walk, and WeGo buses run out to most neighborhoods. Opryland, the zoo and Franklin are easiest by car, and downtown parking costs more on game and concert nights. Check <a href="https://www.wegotransit.com/" rel="noopener">WeGo</a> before you set out.`
};
