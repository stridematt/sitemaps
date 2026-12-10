// Maine this-weekend page settings (Dec 10 2026; docs/maine-regions.md, docs/state-autopilot.md).
// Written by tools/regions/me/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-ME/maine), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/maine-me",
  guide: "/maine-events/best-christmas-activities",
  stay22: { lat: "43.6591", lng: "-70.2568", v: "Portland, Maine", c: "maine-me-this-weekend-map" },
  short: "Maine",
  seo: "Maine",
  inName: "Maine",
  say: "Maine", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay in Portland for the Polar Express and the theatre, or book a night in Boothbay Harbor for Gardens Aglow, the Santa train and the gingerbread show.",
    todoH: "More to book with the family nearby",
    todoP: "Dark comes early on the Maine coast in December, so the daytime hours of a weekend here go fast. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Maine",
    state: "-me", stateName: "Maine",
    links: [["/maine-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Maine", "Saturday and Sunday by area, with times and the forecast"], ["/maine-events/best-christmas-activities", "Christmas events across Maine", "Our Maine state guide"], ["/blog/christmas-train-ride-maine", "Christmas train rides in Maine", "The Polar Express in Portland and every other Maine ride"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/me/reg_me.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /gardens aglow|gingerbread spectacular|north pole express|pigeon|prelude|lantern walk|jingle bell jubilee|storytime/i,
  guideSkip: /polar express|villages of light|lobster boat|lighted boat parade/i,
  wkLandmark: { name: "Gingerbread Spectacular", re: /gingerbread spectacular/i, main: /gingerbread spectacular/i },
  landmark: { name: "Gardens Aglow in Boothbay", re: /gardens aglow/i, main: /gardens aglow/i,
    tip: "Thursday to Sunday evenings to January 2 at Coastal Maine Botanical Gardens; tickets are timed and sold ahead only, so book before the drive" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/portland|south portland|kennebunkport|kennebunk|kittery|york|ogunquit|scarborough|falmouth|freeport|biddeford|saco/.test(l)) return "Portland and the south coast";
    if (/boothbay harbor|boothbay|edgecomb|wiscasset|damariscotta|alna|bath|camden|rockland/.test(l)) return "Midcoast";
    if (/bangor|augusta|waterville|unity|brewer|orono/.test(l)) return "Central and northern Maine";
    return "Portland and the south coast"; },
  order: ["Portland and the south coast", "Midcoast", "Central and northern Maine"],
  unit: "area",
  hub: "portland-me", lat: 44.3, lng: -69.8, r: 1, city: "Maine", metro: "portland", state: "/maine-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Maine's coast does Christmas in small harbor towns, and we, Matt and Kelsey, would spend a weekend here on one stretch of it: Portland, Kennebunkport and Kittery in the south, or Boothbay and its harbor an hour up Route 1. Every event here was checked on its host's own page and is listed by area with times and prices.", "This weekend, the Gingerbread Spectacular fills the Boothbay Harbor Opera House from Friday night to Sunday, the North Pole Express runs at Boothbay Railway Village on Saturday and Sunday, and Santa reads at the Boothbay Harbor library on Saturday at 2. Kennebunkport holds its Prelude street festival on Friday evening, and Gardens Aglow is open all three nights."],
  stay: {"Portland and the south coast": "Portland, Maine", "Midcoast": "Boothbay Harbor, Maine", "Central and northern Maine": "Bangor, Maine"},
  stayCity: "Portland, Maine",
  around: "Getting around: I-95 and US 1 run up the coast from Kittery through Kennebunkport to Portland; Route 1 carries on to Wiscasset and Route 27 down to Boothbay Harbor. The Amtrak Downeaster links Portland with Boston, but a car is easier for the Midcoast.",
};
