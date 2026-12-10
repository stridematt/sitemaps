// Janesville, Beloit and Lake Geneva this-weekend page settings (Dec 9 2026; docs/wisconsin-regions.md, docs/state-autopilot.md).
// Written by tools/regions/wi/mk_wk.py. A region guide: its base is the old town page /christmas-events/janesville-wi (gone once the
// merge SQL runs; the D1 move row joins it to the guide by place_id US-WI/janesville, as for a city guide), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/janesville-wi",
  guide: "/wisconsin-events/janesville/best-christmas-activities",
  stay22: { lat: "42.6828", lng: "-89.0187", v: "Janesville", c: "janesville-wi-this-weekend-map" },
  short: "Janesville",
  seo: "Janesville",
  inName: "Janesville, Beloit and Lake Geneva",
  say: "Janesville, Beloit and Lake Geneva", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Janesville. From there Beloit is 15 minutes south, and Lake Geneva is the drive east for a day at the lake.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Lake Geneva, Wisconsin",
    state: "-wi", stateName: "Wisconsin",
    links: [["/wisconsin-events/janesville/best-christmas-activities/this-weekend", "Christmas events this weekend: Janesville, Beloit and Lake Geneva", "Saturday and Sunday by area, with times and the forecast"], ["/wisconsin-events/milwaukee/best-christmas-activities", "Christmas events in Milwaukee", "Our city guide"], ["/wisconsin-events/madison/best-christmas-activities", "Christmas events in Madison and Dane County", "Our region guide"], ["/wisconsin-events/green-bay/best-christmas-activities", "Christmas events in Green Bay and the Fox Cities", "Our region guide"], ["/christmas-events/wisconsin", "Christmas events across Wisconsin", "Our Wisconsin page"], ["/blog/christmas-train-ride-wisconsin", "Christmas train rides in Wisconsin", "The Polar Express in Green Bay, the East Troy trains and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/wi/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /rotary botanical|home run holiday|cravath|central park|milton house|lincoln-tallman|grand geneva|timber ridge|reindeer|swim with santa|big countdown/i,
  guideSkip: /polar express|christmas parade|electric christmas parade|holiday parade|tree lighting|christmas trains/i,
  wkLandmark: { name: "Home Run Holiday Lights", re: /home run holiday lights/i, main: /home run holiday lights/i },
  landmark: { name: "Rotary Gardens Lights", re: /rotary botanical gardens holiday light/i, main: /rotary botanical gardens holiday light/i,
    tip: "Select nights to January 2, 4:30 to 8:30 pm; $18 adults, $5 kids 3 to 12" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/janesville|milton|edgerton/.test(l)) return "Janesville, Milton and Edgerton";
    if (/beloit|south beloit/.test(l)) return "Beloit";
    if (/whitewater|lake geneva|east troy|delavan|elkhorn|williams bay|fontana/.test(l)) return "Whitewater and Lake Geneva";
    return "Janesville, Milton and Edgerton"; },
  order: ["Janesville, Milton and Edgerton", "Beloit", "Whitewater and Lake Geneva"],
  unit: "area",
  hub: "janesville-wi", lat: 42.68, lng: -88.83, r: 0.35, city: "Janesville, Beloit and Lake Geneva", metro: "milwaukee", state: "/christmas-events/wisconsin",
  hood: (pc, area) => area,
  intro: ["South of Madison, Rock County and the lakes keep a small-town Christmas built around two light shows, the botanical gardens in Janesville and the ballpark in Beloit. As Matt and Kelsey we planned this weekend the way we would with our own kids: something in a historic house by day and lights after dark. We checked every event on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "On Saturday, December 12 we would start at Morning with Santa at Rotary Botanical Gardens, hear Santa's Stories at the Lincoln-Tallman House, then take the Milton House twilight tour. Sunday has Santa breakfast at Timber Ridge Lodge in Lake Geneva and Santa pictures in Edgerton; for two of you, the gingerbread walk at Grand Geneva is the easy pick."],
  stay: {"Janesville, Milton and Edgerton": "Janesville, Wisconsin", "Beloit": "Janesville, Wisconsin", "Whitewater and Lake Geneva": "Janesville, Wisconsin"},
  stayCity: "Janesville, Wisconsin",
  around: "Getting around: Janesville, Milton, Edgerton and Beloit are close together along I-39 and I-90, and Whitewater and Lake Geneva are about 40 minutes east. This is a driving area; Janesville and Beloit run local buses.",
};
