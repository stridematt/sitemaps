// Atlanta this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/atlanta-ga.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const MIDTOWN = ["30308", "30309", "30318", "30363"];
const DOWNTOWN = ["30303", "30312", "30313", "30314", "30334"];
const EAST = ["30306", "30307", "30315", "30316", "30317"];
const BUCKHEAD = ["30305", "30319", "30324", "30326", "30327", "30328", "30338", "30342", "30346", "30350"];
const COBB = ["30008", "30060", "30062", "30064", "30066", "30067", "30068", "30080", "30082", "30101", "30102", "30126", "30127", "30144", "30152", "30168", "30339"];
const NORTH = ["30004", "30005", "30009", "30022", "30024", "30040", "30041", "30043", "30044", "30045", "30046", "30071", "30075", "30076", "30092", "30093", "30096", "30097", "30518", "30519"];
const NORTH_TOWNS = /alpharetta|roswell|johns creek|duluth|lawrenceville|buford|suwanee|cumming|norcross|peachtree corners|milton/;
const COBB_TOWNS = /marietta|kennesaw|smyrna|austell|acworth|powder springs/;
export default {
  base: "/christmas-events/atlanta-ga",
  guide: "/georgia-events/atlanta/best-christmas-activities",
  stay22: { lat: "33.7838", lng: "-84.3830", v: "Midtown Atlanta", c: "atlanta-this-weekend-map" },
  short: "Atlanta",
  // Dec 7 2026, Search Console (last 90 days, site-wide): the events people search by name in this city. They come
  // right after the landmark when the weekend page and the guide pick which events to name in their descriptions
  demand: /holiday ride on train|garden lights|cookies with santa|christmas carol/i,
  // Atlanta by ZIP (the guide's 44 Events, Dec 7: Midtown 12, Buckhead and Perimeter 8, North Suburbs 7, Cobb County 6,
  // Downtown 4, Around Atlanta 4, Intown East 3), Midtown first; every other ZIP is Around Atlanta
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "atlanta" ? "Midtown" : NORTH_TOWNS.test(l) ? "North Suburbs" : COBB_TOWNS.test(l) ? "Cobb County" : "Around Atlanta";
    if (MIDTOWN.includes(z)) return "Midtown";
    if (DOWNTOWN.includes(z)) return "Downtown";
    if (EAST.includes(z)) return "Intown East";
    if (BUCKHEAD.includes(z)) return "Buckhead and Perimeter";
    if (COBB.includes(z) || COBB_TOWNS.test(l)) return "Cobb County";
    if (NORTH.includes(z) || NORTH_TOWNS.test(l)) return "North Suburbs";
    return "Around Atlanta"; },
  order: ["Midtown", "Downtown", "Intown East", "Buckhead and Perimeter", "Cobb County", "North Suburbs", "Around Atlanta"],
  unit: "area",
  // r 0.35 reaches Stone Mountain Park and the Kennesaw farm offers; Barnsley Resort (Adairsville) stays outside
  // metro "atlanta" has no TR_METROS page on purpose: one live Christmas train ride within 100 miles (Blue Ridge)
  hub: "atlanta-ga", lat: 33.749, lng: -84.388, r: 0.35, city: "Atlanta", metro: "atlanta", state: "/christmas-events/georgia",
  // Buckhead and Perimeter splits for day plans and hotels: Buckhead itself, and Sandy Springs, Dunwoody and Brookhaven
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Buckhead and Perimeter") return area;
    return ["30305", "30326", "30327", "30342", "30324"].includes(z) ? "Buckhead" : "Sandy Springs and Dunwoody"; },
  intro: [`An Atlanta Christmas weekend with kids is mostly about picking which outings are worth the traffic, and these are the ones we, Matt and Kelsey, would choose from. In Atlanta that means picking a side of town, because the season stretches from Midtown's theaters and the Botanical Garden out to Stone Mountain, Avalon and The Battery. This page lists every Christmas event we track in and around Atlanta for Saturday and Sunday, with times, prices and the weather, so you can plan around the traffic instead of sitting in it.`,
    `With kids, we would pair one show with one outside stop: Rudolph at the Center for Puppetry Arts or the Aquarium by day, then Garden Lights or Stone Mountain after dark. Bringing the grandparents along? Our day plans below keep each day in one part of town. And if you have a sitter for the evening, look at date night and after dark, and book anything with a timed ticket before Friday.`],
  stay: { "Midtown": "Midtown, Atlanta", "Downtown": "Downtown Atlanta, Atlanta", "Intown East": "Inman Park, Atlanta",
    "Buckhead": "Buckhead, Atlanta", "Sandy Springs and Dunwoody": "Sandy Springs, Georgia", "Buckhead and Perimeter": "Buckhead, Atlanta",
    "Cobb County": "Marietta, Georgia", "North Suburbs": "Alpharetta, Georgia", "Around Atlanta": "Stone Mountain, Georgia" },
  stayCity: "Atlanta, Georgia",
  landmark: { name: "Garden Lights, Holiday Nights", re: /garden lights/i, main: /garden lights,? holiday nights/i, tip: "Timed entries go fast on December weekends, so with kids we would book the earliest one and eat dinner after" },
  around: `Getting around: MARTA rail reaches Downtown, Midtown and Buckhead, so the theaters, the Aquarium and the Botanical Garden are a train ride from most hotels, while Stone Mountain, Avalon and the Cobb County events need a car. Check <a href="https://itsmarta.com/" rel="noopener">MARTA</a> before you set out, and leave extra time for weekend traffic around Midtown.`
};
