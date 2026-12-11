// South Dakota this-weekend page settings (Dec 10 2026; docs/south-dakota-regions.md, docs/state-autopilot.md).
// Written by tools/regions/sd/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-SD/south-dakota), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/south-dakota), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {
  base: "/christmas-events/south-dakota-sd",
  guide: "/south-dakota-events/best-christmas-activities",
  stay22: { lat: "43.5446", lng: "-96.7311", v: "Sioux Falls, South Dakota", c: "south-dakota-sd-this-weekend-map" },
  short: "South Dakota",
  seo: "South Dakota",
  inName: "South Dakota",
  say: "South Dakota", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base at our end of the state: downtown Sioux Falls near Falls Park for the east, or Rapid City for Storybook Island, the 1880 Train and Deadwood.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in South Dakota has daylight hours to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "South Dakota",
    state: "-sd", stateName: "South Dakota",
    links: [["/south-dakota-events/best-christmas-activities/this-weekend", "Christmas events this weekend: South Dakota", "Saturday and Sunday by area, with times and the forecast"], ["/minnesota-events/best-christmas-activities", "Christmas events in Minnesota", "Our Minnesota state guide"], ["/nebraska-events/omaha/best-christmas-activities", "Christmas events in Omaha", "Our Omaha city guide"], ["/blog/christmas-train-ride-south-dakota", "Christmas train rides in South Dakota", "The 1880 Train Holiday Express and every Santa train near the state"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/sd/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /winter wonderland|storybook island|elf|symphony|christmas story|adams house|parade of trees|watiki|pancakes with santa|cookies with santa|mannheim|prince of peace/i,
  guideSkip: /santa photo experience|1880 train|holiday express|christmas trains at the dell rapids|homes that shine|parade of lights/i,
  wkLandmark: { name: "Storybook Island Nights of Lights", re: /storybook island/i, main: /storybook island/i },
  landmark: { name: "Winter Wonderland at the Falls", re: /winter wonderland/i, main: /winter wonderland/i,
    tip: "Free, nightly 5 pm to midnight through January 3 in Falls Park, Sioux Falls, with more than 29 miles of lights" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase(), z = String(pc || "").slice(0, 5);
    if (/sioux falls|dell rapids|brandon|harrisburg|tea/.test(l)) return "Sioux Falls and Dell Rapids";
    if (/brookings|mitchell|aberdeen|watertown|pierre|yankton|vermillion/.test(l)) return "Eastern South Dakota";
    if (/rapid city|box elder|hill city|deadwood|spearfish|custer|keystone|sturgis|lead/.test(l)) return "The Black Hills";
    return "Sioux Falls and Dell Rapids"; },
  order: ["Sioux Falls and Dell Rapids", "Eastern South Dakota", "The Black Hills"],
  unit: "area",
  hub: "sioux-falls-sd", lat: 44.3, lng: -100.0, r: 1, city: "South Dakota", metro: "sioux-falls", state: "/christmas-events/south-dakota",
  hood: (pc, area) => area,
  intro: ["South Dakota puts its Christmas weekends at either end of I-90, and as Matt and Kelsey we would choose one end and stay there: Sioux Falls and its lit falls in the east, or Rapid City and the Black Hills in the west. Every event here was checked on its organizer's own page, laid out by area with start times, prices and the forecast.", "This weekend, Elf: The Musical plays the Washington Pavilion with a Saturday matinee, the South Dakota Symphony sings 'Tis the Season on Saturday night and Sunday afternoon, and the Empire Mall has free Cookies with Santa on Saturday morning. Out west, Storybook Island lights its park all three evenings and the Grinch visits the Holiday Marketplace at The Monument."],
  stay: {"Sioux Falls and Dell Rapids": "Sioux Falls, South Dakota", "Eastern South Dakota": "Sioux Falls, South Dakota", "The Black Hills": "Sioux Falls, South Dakota"},
  stayCity: "Sioux Falls, South Dakota",
  around: "Getting around: South Dakota is a driving state. I-29 runs north from Sioux Falls to Dell Rapids and Brookings, I-90 runs west past Mitchell to Rapid City, about five and a half hours across, and Hill City and Deadwood are short drives into the Black Hills.",
};
