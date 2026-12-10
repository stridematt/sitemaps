// Marietta, Kennesaw and Canton this-weekend page settings (Dec 10 2026; docs/georgia-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ga/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-GA/northwest-metro), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/northwest-metro-ga",
  guide: "/georgia-events/northwest-metro/best-christmas-activities",
  stay22: { lat: "33.9526", lng: "-84.5499", v: "Marietta, Northwest Suburbs", c: "northwest-metro-ga-this-weekend-map" },
  short: "Marietta",
  seo: "Marietta",
  inName: "Marietta, Kennesaw and Canton",
  say: "Marietta, Kennesaw and Canton", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base near Marietta Square or Town Center in Kennesaw. Canton is about half an hour north, and Hiram and Villa Rica are about half an hour west.",
    todoH: "More to book with the family nearby",
    todoP: "A Georgia Christmas weekend leaves plenty of daylight between the parades and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Marietta, Georgia",
    state: "-ga", stateName: "Georgia",
    links: [["/georgia-events/northwest-metro/best-christmas-activities/this-weekend", "Christmas events this weekend: Marietta, Kennesaw and Canton", "Saturday and Sunday by area, with times and the forecast"], ["/georgia-events/atlanta/best-christmas-activities", "Christmas events in Atlanta", "Our city guide"], ["/georgia-events/north-metro/best-christmas-activities", "Christmas events in Roswell, Alpharetta and Cumming", "Our region guide"], ["/georgia-events/middle-georgia/best-christmas-activities", "Christmas events in Macon, Warner Robins and Middle Georgia", "Our region guide"], ["/georgia-events/best-christmas-activities", "Christmas events across Georgia", "Our Georgia state guide"], ["/blog/christmas-train-ride-georgia", "Christmas train rides in Georgia", "The Blue Ridge Holiday Express, Stone Mountain and the SAM Shortline"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ga/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /lights of life|parade|drone show|southern museum|rink on the river|christmas in canton|mistletoe|community christmas party|breakfast with santa|santa storytime/i,
  guideSkip: /garden lights|holiday in the park|six flags|avalon/i,
  wkLandmark: { name: "Canton Christmas Parade", re: /canton christmas parade/i, main: /canton christmas parade/i },
  landmark: { name: "Lights of Life in Marietta", re: /lights of life/i, main: /lights of life/i,
    tip: "Nightly through December 31 at Life University; $15 a car, with places to park and walk to the train rides and petting zoo" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/marietta|kennesaw/.test(l)) return "Marietta and Kennesaw";
    if (/canton/.test(l)) return "Canton";
    if (/hiram|villa rica/.test(l)) return "Hiram and Villa Rica";
    return "Marietta and Kennesaw"; },
  order: ["Marietta and Kennesaw", "Canton", "Hiram and Villa Rica"],
  unit: "area",
  hub: "marietta-ga", lat: 33.98, lng: -84.62, r: 0.35, city: "Marietta, Kennesaw and Canton", metro: "atlanta", state: "/christmas-events/georgia",
  hood: (pc, area) => area,
  intro: ["Northwest of Atlanta, a Christmas weekend can be a drive through campus lights, a train museum and a small-town parade, and we, Matt and Kelsey, would split it by town: Marietta and Kennesaw one day, Canton the next. Every event below was checked on its host's own page, laid out by area with start times, prices and the forecast.", "This weekend, Christmas in Canton fills Cannon Park on Friday night, the Merry Market and the 6 pm parade follow on Saturday, and the Southern Museum in Kennesaw holds its holiday train day the same Saturday. On Sunday night, Glimmer and Glee sends drones over Depot Park at 7:30, and Lights of Life glows in Marietta every night."],
  stay: {"Marietta and Kennesaw": "Marietta, Georgia", "Canton": "Marietta, Georgia", "Hiram and Villa Rica": "Marietta, Georgia"},
  stayCity: "Marietta, Georgia",
  around: "Getting around: the northwest suburbs are a driving area. I-75 links Marietta and Kennesaw, I-575 runs north to Canton, and US 278 and I-20 head west to Hiram and Villa Rica; CobbLinc buses cover parts of Cobb County.",
};
