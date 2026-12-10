// Baltimore this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/baltimore-md.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["21201", "21202"];
const SOUTH = ["21223", "21225", "21230"];
const HARBOR_EAST = ["21205", "21224", "21231"];
const NORTH = ["21209", "21210", "21211", "21212", "21215", "21217", "21218"];
const COUNTY = ["21030", "21093", "21117", "21136", "21204", "21208", "21222", "21228", "21234", "21236", "21237", "21286"];
const HOWARD_AA = /^210(4[2-6]|61|76|90)$|^214\d\d$|^2112[2-3]$|^21146$/;   // Ellicott City, Columbia, Glen Burnie, Annapolis
export default {
  base: "/christmas-events/baltimore-md",
  guide: "/maryland-events/baltimore/best-christmas-activities",
  stay22: { lat: "39.2858", lng: "-76.6131", v: "the Inner Harbor", c: "baltimore-this-weekend-map" },
  short: "Baltimore",
  // Dec 7 2026, Search Console (last 90 days): "polar express baltimore" (2,467), "polar express train ride baltimore"
  // (452), "baltimore polar express" (364), "baltimore monument lighting", "christmas village in baltimore"
  demand: /polar express|christmas village|train garden|charm city lights|holiday pops|nutcracker|monument lighting|light spectacular/i,
  // Baltimore by ZIP (the guide's Events, Dec 7: Federal Hill and South Baltimore 9, Downtown 8 with the one that has
  // no ZIP, Hampden and North Baltimore 6, Baltimore County 5, Howard and Anne Arundel 3, Fells Point and Canton 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "baltimore" ? "Downtown and the Inner Harbor" : /towson|timonium|lutherville|pikesville|dundalk|catonsville/.test(l) ? "Baltimore County" : /annapolis|columbia|ellicott city|glen burnie/.test(l) ? "Howard and Anne Arundel" : "Beyond Baltimore";
    if (CORE.includes(z)) return "Downtown and the Inner Harbor";
    if (SOUTH.includes(z)) return "Federal Hill and South Baltimore";
    if (HARBOR_EAST.includes(z)) return "Fells Point and Canton";
    if (NORTH.includes(z)) return "Hampden and North Baltimore";
    if (COUNTY.includes(z)) return "Baltimore County";
    if (HOWARD_AA.test(z)) return "Howard and Anne Arundel";
    return "Beyond Baltimore"; },
  order: ["Downtown and the Inner Harbor", "Federal Hill and South Baltimore", "Fells Point and Canton", "Hampden and North Baltimore", "Baltimore County", "Howard and Anne Arundel", "Beyond Baltimore"],
  unit: "area",
  // r 0.35 reaches Annapolis and Columbia; metro "baltimore" is a TR_METROS page
  hub: "baltimore-md", lat: 39.2904, lng: -76.6122, r: 0.35, city: "Baltimore", metro: "baltimore", state: "/christmas-events/maryland",
  hood: (pc, area) => area,
  intro: [`Baltimore is a train city at Christmas, from the Polar Express at the B&O Railroad Museum to the firehouse train gardens, with Hampden's lit-up 34th Street and the lights in Druid Hill Park around them, and it's one of the cities we, Matt and Kelsey, would pick first. Baltimore's season comes in small, friendly pieces spread across the neighborhoods, with Annapolis's boat parade and Columbia's light show a short drive out. Below you'll find every event we know of for Saturday and Sunday in Baltimore and nearby, with when it starts, what it costs and what the weather will do.`,
    `With kids, we would give one day to the harbor, the Christmas Village and a Santa breakfast, and the other to the B&O's trains or a drive through the lights at Timonium or Merriweather. With grandparents along, each day plan below keeps to one part of the harbor or one county, so the stops stay close. For a night out for two, the Holiday Pops or a walk through Fells Point would be our first choice, and the Polar Express's weekend seats go first.`],
  stay: { "Downtown and the Inner Harbor": "Inner Harbor, Baltimore", "Federal Hill and South Baltimore": "Federal Hill, Baltimore", "Fells Point and Canton": "Fells Point, Baltimore",
    "Hampden and North Baltimore": "Hampden, Baltimore", "Baltimore County": "Towson, Maryland", "Howard and Anne Arundel": "Columbia, Maryland", "Beyond Baltimore": "Annapolis, Maryland" },
  stayCity: "Baltimore, Maryland",
  landmark: { name: "the Polar Express train ride at the B&O", re: /polar express train ride/i, main: /polar express train ride/i, tip: "Weekend rides go first, so with kids we would pick an early evening ride, come in pajamas and leave time for the roundhouse before boarding" },
  around: `Getting around: the Inner Harbor, Federal Hill and Fells Point are close enough to walk or ride the water taxi between, and Light RailLink runs north to Timonium. Druid Hill Park, the B&O museum and Hampden are a short drive, and Annapolis and Columbia need a car. Check <a href="https://www.mta.maryland.gov/" rel="noopener">MTA Maryland</a> before you set out.`
};
