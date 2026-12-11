// Wyoming this-weekend page settings (Dec 10 2026; docs/wyoming-regions.md, docs/state-autopilot.md).
// Written by tools/regions/wy/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-WY/wyoming), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/wyoming), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {
  base: "/christmas-events/wyoming-wy",
  guide: "/wyoming-events/best-christmas-activities",
  stay22: { lat: "41.1400", lng: "-104.8202", v: "Cheyenne, Wyoming", c: "wyoming-wy-this-weekend-map" },
  short: "Wyoming",
  seo: "Wyoming",
  inName: "Wyoming",
  say: "Wyoming", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay in the town we came for: downtown Cheyenne for the Old West Holiday stops, Casper for the rinks and the Nutcracker, or Rock Springs for Bunning Park.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in Wyoming has daylight hours to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Wyoming",
    state: "-wy", stateName: "Wyoming",
    links: [["/wyoming-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Wyoming", "Saturday and Sunday by area, with times and the forecast"], ["/colorado-events/best-christmas-activities", "Christmas events in Colorado", "Our Colorado state guide"], ["/colorado-events/northern-colorado/best-christmas-activities", "Christmas events in Northern Colorado", "Fort Collins and Greeley, 45 minutes from Cheyenne"], ["/blog/christmas-train-ride-wyoming", "Christmas train rides near Wyoming", "The holiday trains nearest the state, with dates and prices"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/wy/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /santa send-off|skate with santa|nutcracker|kringle|whipple|letter writing|christmas in the park|homestead|once upon a skate|mannheim|santa saturdays|nicolaysen/i,
  guideSkip: /holiday on the homestead|christmas in the park at bunning|whipple house|rising star|kringle ranch|letter writing|santa saturdays|christmas parade/i,
  wkLandmark: { name: "Skate with Santa", re: /skate with santa/i, main: /skate with santa/i },
  landmark: { name: "Once Upon A Skate in Casper", re: /once upon a skate/i, main: /once upon a skate/i,
    tip: "Free, Saturday, December 19, 4:30 to 6 pm at the Casper Ice Arena, skating with princesses" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase(), z = String(pc || "").slice(0, 5);
    if (/cheyenne|burns|pine bluffs/.test(l)) return "Cheyenne and Laramie County";
    if (/casper|mills|evansville/.test(l)) return "Casper";
    if (/laramie/.test(l)) return "Laramie";
    if (/rock springs|green river/.test(l)) return "Rock Springs";
    return "Cheyenne and Laramie County"; },
  order: ["Cheyenne and Laramie County", "Casper", "Laramie", "Rock Springs"],
  unit: "area",
  hub: "cheyenne-wy", lat: 42.9, lng: -107.5, r: 1, city: "Wyoming", metro: "cheyenne", state: "/christmas-events/wyoming",
  hood: (pc, area) => area,
  intro: ["Wyoming's Christmas runs on December Saturdays, and as Matt and Kelsey we would pick one town and give it the whole day: Cheyenne's Old West Holiday trail, a skate with Santa in Casper, or Santa at the gazebo in Rock Springs. The towns are hours apart, so one is plenty. Every event here was checked on its organizer's own page, laid out by area with start times, prices and the forecast.", "This Saturday, Cheyenne's Old West Holiday trail has Santa's horses at Kringle Ranch, Mr. and Mrs. Claus at the Whipple House and the Pony Express collecting letters to Santa downtown. Casper skates with Santa at David Street Station from 1 to 3 and has its Rising Star Nutcracker at 1:30 and 7, and Laramie's ice center has Santa on the ice from 11."],
  stay: {"Cheyenne and Laramie County": "Cheyenne, Wyoming", "Casper": "Cheyenne, Wyoming", "Laramie": "Cheyenne, Wyoming", "Rock Springs": "Cheyenne, Wyoming"},
  stayCity: "Cheyenne, Wyoming",
  around: "Getting around: Wyoming is a driving state, and winter wind closes roads. I-80 runs west from Cheyenne past Laramie to Rock Springs, about four hours, and I-25 runs north from Cheyenne to Casper, about three. Check the state road report before a long drive.",
};
