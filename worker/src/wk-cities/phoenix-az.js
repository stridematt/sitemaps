// Phoenix this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/phoenix-az.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["85003", "85004", "85006", "85007", "85012", "85013", "85014", "85034"];
const PAPAGO = ["85008", "85016", "85018"];
const NORTH = ["85020", "85021", "85022", "85023", "85024", "85027", "85028", "85029", "85032", "85050", "85053", "85054", "85083", "85085", "85086", "85087"];
const SOUTH = ["85040", "85041", "85042", "85044", "85045", "85048"];
const WEST = /^850(09|19|3[1-9])$|^853\d\d$/;   // Maryvale, Glendale, Peoria, Surprise, Goodyear, Avondale
const EAST = /^852\d\d$/;                         // Scottsdale, Tempe, Mesa, Chandler, Gilbert
export default {
  base: "/christmas-events/phoenix-az",
  guide: "/arizona-events/phoenix/best-christmas-activities",
  stay22: { lat: "33.4484", lng: "-112.0740", v: "Downtown Phoenix", c: "phoenix-this-weekend-map" },
  short: "Phoenix",
  // Dec 7 2026, Search Console (last 90 days, site-wide): "polar express phoenix", "christmas train in phoenix",
  // "electric light parade", "nutcracker ballet phoenix". They come right after the landmark in both descriptions
  demand: /polar express|holiday lights train|santa express|electric light parade|zoolights|nutcracker/i,
  // Phoenix by ZIP (the guide's Events, Dec 7: Downtown and Midtown 5, North Phoenix 5, Scottsdale and the East Valley 5,
  // Papago and Arcadia 4, South Phoenix and Ahwatukee 4, West Valley 4), downtown first
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "phoenix" ? "Downtown and Midtown" : /anthem|cave creek/.test(l) ? "North Phoenix" : /glendale|peoria|surprise|goodyear|avondale/.test(l) ? "West Valley" : /scottsdale|tempe|mesa|chandler|gilbert/.test(l) ? "Scottsdale and the East Valley" : "Beyond Phoenix";
    if (CORE.includes(z)) return "Downtown and Midtown";
    if (PAPAGO.includes(z)) return "Papago and Arcadia";
    if (NORTH.includes(z)) return "North Phoenix";
    if (SOUTH.includes(z)) return "South Phoenix and Ahwatukee";
    if (WEST.test(z)) return "West Valley";
    if (EAST.test(z)) return "Scottsdale and the East Valley";
    return "Beyond Phoenix"; },
  order: ["Downtown and Midtown", "Papago and Arcadia", "North Phoenix", "South Phoenix and Ahwatukee", "West Valley", "Scottsdale and the East Valley", "Beyond Phoenix"],
  unit: "area",
  // r 0.45: the Valley is wide (Surprise to Gilbert). metro "phoenix" has no TR_METROS page on purpose: 4 Christmas
  // train rides within 100 miles this season, under TR_METRO_MIN, so no thin metro page; the weekend page still lists them
  hub: "phoenix-az", lat: 33.4484, lng: -112.074, r: 0.45, city: "Phoenix", metro: "phoenix", state: "/christmas-events/arizona",
  // Scottsdale apart from Mesa and Gilbert for day plans and hotels
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Scottsdale and the East Valley") return area;
    return /^852(5\d|6[0-6])$/.test(z) ? "Scottsdale" : "Mesa, Tempe and Gilbert"; },
  intro: [`We're Matt and Kelsey Cecil, and every December we sort through the Valley's Christmas calendar for families, which in Phoenix means light shows in the desert, a few train rides and more Nutcrackers than you'd expect. The season here is spread from Glendale to Gilbert, and most of it happens after dark once the air cools off. This page lists every Christmas event we track in and around Phoenix for Saturday and Sunday, with times, prices and the weather, so you can pick before the drive.`,
    `With kids, we would plan one side of the Valley per day: Papago Park for the zoo and the botanical garden one night, the East Valley lights and Mesa's trains the next. Grandparents coming along? The day plans further down group each day's stops so nobody spends the afternoon on the 101. Planning a night out for two? The resort light displays and the holiday shows downtown are where we would look first, and timed tickets go early on December weekends.`],
  stay: { "Downtown and Midtown": "Downtown Phoenix, Phoenix", "Papago and Arcadia": "Arcadia, Phoenix", "North Phoenix": "Desert Ridge, Phoenix",
    "South Phoenix and Ahwatukee": "Ahwatukee, Phoenix", "West Valley": "Glendale, Arizona", "Scottsdale": "Old Town Scottsdale, Scottsdale",
    "Mesa, Tempe and Gilbert": "Tempe, Arizona", "Scottsdale and the East Valley": "Scottsdale, Arizona", "Beyond Phoenix": "Tempe, Arizona" },
  stayCity: "Phoenix, Arizona",
  landmark: { name: "Las Noches de las Luminarias", re: /luminarias/i, main: /las noches de las luminarias/i, tip: "Weekend nights are the busiest time there, so with kids we would book ahead, pick the earliest entry and bring a jacket for the desert evening" },
  around: `Getting around: Phoenix is a driving city, so keep each day to one part of the Valley. Valley Metro Rail runs from downtown through Tempe to Mesa, and the zoo and the botanical garden share Papago Park, a short drive from downtown. Check <a href="https://www.valleymetro.org/" rel="noopener">Valley Metro</a> before you set out, and bring a layer: desert nights in December get cold.`
};
