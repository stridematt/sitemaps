// New Hampshire this-weekend page settings (Dec 10 2026; docs/new-hampshire-regions.md, docs/state-autopilot.md).
// Written by tools/regions/nh/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NH/new-hampshire), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/new-hampshire-nh",
  guide: "/new-hampshire-events/best-christmas-activities",
  stay22: { lat: "42.9956", lng: "-71.4548", v: "Manchester, New Hampshire", c: "new-hampshire-nh-this-weekend-map" },
  short: "New Hampshire",
  seo: "New Hampshire",
  inName: "New Hampshire",
  say: "New Hampshire", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would base ourselves in Manchester for the lights in Loudon and Derry and the Concord museum, or book a night in North Conway or Jackson for the sleighs, the inns and the Cranmore summit.",
    todoH: "More to book with the family nearby",
    todoP: "The light shows here open at dusk, so a New Hampshire weekend leaves the daylight hours to fill. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "New Hampshire",
    state: "-nh", stateName: "New Hampshire",
    links: [["/new-hampshire-events/best-christmas-activities/this-weekend", "Christmas events this weekend: New Hampshire", "Saturday and Sunday by area, with times and the forecast"], ["/new-hampshire-events/best-christmas-activities", "Christmas events across New Hampshire", "Our New Hampshire state guide"], ["/blog/christmas-train-ride-new-hampshire", "Christmas train rides in New Hampshire", "Santa trains from North Conway and Lincoln, with dates and prices"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/nh/reg_nh.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /gift of lights|astronaut santa|cookie tour|cocoa and cookies|polar express|breakfast with santa|gingerbread|tavares/i,
  guideSkip: /labelle|jingle bell chocolate|illuminated holiday parade|winter stroll|holiday stroll/i,
  wkLandmark: { name: "Astronaut Santa Day", re: /astronaut santa/i, main: /astronaut santa/i },
  landmark: { name: "Gift of Lights in Loudon", re: /gift of lights/i, main: /gift of lights/i,
    tip: "Nightly to January 3 at New Hampshire Motor Speedway in Loudon, from 4:30 pm; admission is by the car, and the kids stay warm the whole 2.5 miles" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/manchester|hooksett|bedford|concord|loudon|goffstown|bow/.test(l)) return "Merrimack Valley";
    if (/nashua|derry|merrimack|hudson|salem|londonderry|windham/.test(l)) return "Nashua and Derry";
    if (/portsmouth|rochester|dover|lee|durham|exeter|hampton/.test(l)) return "Seacoast";
    if (/north conway|conway|jackson|lincoln|bartlett|intervale|madison|glen/.test(l)) return "White Mountains";
    return "Merrimack Valley"; },
  order: ["Merrimack Valley", "Nashua and Derry", "Seacoast", "White Mountains"],
  unit: "area",
  hub: "manchester-nh", lat: 43.2, lng: -71.5, r: 1, city: "New Hampshire", metro: "manchester", state: "/new-hampshire-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["New Hampshire at Christmas is a state of short drives and early dark, and we, Matt and Kelsey, would plan a weekend here around one evening of lights and one daytime outing. The speedway lights in Loudon and the winery path in Derry sit half an hour apart, the libraries fill the mornings, and the White Mountains are their own trip north. Every event was checked on its host's own page and is listed by area with times and prices.", "This weekend, Astronaut Santa lands at the Discovery Center in Concord on Sunday, the Jackson inns hand out cookies on Saturday and Sunday while the chocolate sleighs run on Main Street, and the Manchester library has its Polar Express party on Saturday morning. Gift of Lights in Loudon and LaBelle Lights in Derry are open both evenings."],
  stay: {"Merrimack Valley": "Manchester, New Hampshire", "Nashua and Derry": "Nashua, New Hampshire", "Seacoast": "Portsmouth, New Hampshire", "White Mountains": "North Conway, New Hampshire"},
  stayCity: "Manchester, New Hampshire",
  around: "Getting around: New Hampshire is a driving state. I-93 runs north from the Massachusetts line through Derry, Manchester and Concord to Lincoln, and Route 16 climbs from the Seacoast to North Conway and Jackson. Check the forecast before a mountain trip; the Jackson sleighs stop on icy roads.",
};
