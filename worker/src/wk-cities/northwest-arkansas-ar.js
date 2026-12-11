// Fayetteville and Northwest Arkansas this-weekend page settings (Dec 10 2026; docs/arkansas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ar/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-AR/northwest-arkansas), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/northwest-arkansas-ar",
  guide: "/arkansas-events/northwest-arkansas/best-christmas-activities",
  stay22: { lat: "36.0626", lng: "-94.1574", v: "Fayetteville, Arkansas", c: "northwest-arkansas-ar-this-weekend-map" },
  short: "NW Arkansas",
  seo: "Northwest Arkansas",
  inName: "Fayetteville and Northwest Arkansas",
  say: "Fayetteville and Northwest Arkansas", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay near the Fayetteville Square for the lights, or in downtown Bentonville for the parade and the Amazeum; the two are about 30 minutes apart on I-49.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Fayetteville, Arkansas",
    state: "-ar", stateName: "Arkansas",
    links: [["/arkansas-events/northwest-arkansas/best-christmas-activities/this-weekend", "Christmas events this weekend: Fayetteville and Northwest Arkansas", "Saturday and Sunday by area, with times and the forecast"], ["/arkansas-events/little-rock/best-christmas-activities", "Christmas events in Little Rock", "Our city guide"], ["/arkansas-events/best-christmas-activities", "Christmas events across Arkansas", "Our Arkansas guide"], ["/blog/christmas-train-ride-arkansas", "Christmas train rides in Arkansas", "The Holiday Express from Springdale, the Christmas Express in Eureka Springs and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ar/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /lights of the ozarks|bentonville christmas parade|light show nwa|nutcracker|sona|every christmas story|zing|santa|whoville|gingerbread|snowman/i,
  guideSkip: /polar express|tree lighting|holiday express|pajama train|lighting of the square|christmas express/i,
  wkLandmark: { name: "Bentonville Christmas Parade", re: /bentonville christmas parade/i, main: /bentonville christmas parade/i },
  landmark: { name: "Lights of the Ozarks", re: /lights of the ozarks$/i, main: /lights of the ozarks$/i,
    tip: "Free, nightly to January 1, 5 pm to 1 am, on the Fayetteville Square" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/fayetteville|farmington|prairie grove|elkins|greenland/.test(l)) return "Fayetteville";
    if (/springdale|johnson|tontitown|lowell/.test(l)) return "Springdale";
    if (/rogers|bentonville|bella vista|centerton|cave springs|pea ridge/.test(l)) return "Rogers and Bentonville";
    return "Fayetteville"; },
  order: ["Fayetteville", "Springdale", "Rogers and Bentonville"],
  unit: "area",
  hub: "fayetteville-ar", lat: 36.2, lng: -94.18, r: 0.3, city: "Fayetteville and Northwest Arkansas", metro: "fayetteville", state: "/christmas-events/arkansas",
  hood: (pc, area) => area,
  intro: ["Four towns along I-49 split the Christmas work in Northwest Arkansas: Fayetteville keeps the lights on its Square, Springdale has the trains and the ballet, and Rogers and Bentonville split the museum mornings and the big parade. Matt and Kelsey sorted this weekend's events by town, each confirmed with the people who run it, with start times, prices and the forecast for Saturday and Sunday.", "Saturday, December 12 is the full day: the Grinch at a Bentonville gym in the morning, Santa reading at the Rogers Historical Museum at 11 and 1, A Very SoNA Christmas at 2 or 7:30, and the Bentonville Christmas Parade at 6. Sunday is quieter, with The Snowman family concert at 2 and brunch with Santa at the AC Hotel."],
  stay: {"Fayetteville": "Fayetteville, Arkansas", "Springdale": "Fayetteville, Arkansas", "Rogers and Bentonville": "Fayetteville, Arkansas"},
  stayCity: "Fayetteville, Arkansas",
  around: "Getting around: Northwest Arkansas is a driving area. I-49 runs north from Fayetteville through Springdale and Rogers to Bentonville, about half an hour end to end, and the Razorback Regional Greenway links the four downtowns for anyone on a bike.",
};
