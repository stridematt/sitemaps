// Toledo and Northwest Ohio this-weekend page settings (Dec 10 2026, Ohio pass 2; docs/ohio-regions.md, docs/weekend-cities/toledo-area-oh.md).
// A region guide: its base is a placeholder address that never had a page (the region key "toledo-area" is not a town slug;
// the D1 move row joins it to the guide by place_id US-OH/toledo-area), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/toledo-area-oh",
  guide: "/ohio-events/toledo/best-christmas-activities",
  stay22: { lat: "41.6528", lng: "-83.5379", v: "Downtown Toledo", c: "toledo-area-oh-this-weekend-map" },
  short: "Toledo",
  seo: "Toledo",
  inName: "Toledo and Northwest Ohio",
  say: "Toledo and Northwest Ohio", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay downtown or in Maumee. The zoo and Imagination Station are within ten minutes of downtown, Wildwood Preserve is out on Central Avenue, and Findlay is the drive south on I-75.",
    todoH: "More to book with the family nearby",
    todoP: "A Toledo weekend has daylight to fill around the zoo's evening lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Toledo, Ohio",
    state: "-oh", stateName: "Ohio",
    links: [["/ohio-events/toledo/best-christmas-activities/this-weekend", "Christmas events this weekend: Toledo and Northwest Ohio", "Saturday and Sunday by area, with times and the forecast"],
      ["/ohio-events/dayton/best-christmas-activities", "Christmas events in Dayton and the Miami Valley", "Our region guide, with Kettering and Clifton Mill"],
      ["/ohio-events/cleveland/best-christmas-activities", "Christmas events in Cleveland", "Our Cleveland city guide"],
      ["/ohio-events/best-christmas-activities", "Christmas events across Ohio", "Our Ohio page"],
      ["/christmas-train-rides/ohio/north-pole-express-findlay", "North Pole Express in Findlay", "Our ride page, with dates and seats"],
      ["/blog/christmas-train-ride-ohio", "Christmas train rides in Ohio", "Every Santa train in the state"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/oh/reg_toledo.py. The guide leads with
  // Lights Before Christmas, the weekend page with Holidays at the Manor House; the Findlay North Pole Express ride page wins its
  // own searches, and the tree lightings and the Perrysburg parade are over.
  demand: /lights before christmas|manor house|merry and bright|christmas with the claus|gingerbread|paws and claus|north pole hang out|winter wonderland|winter celebration|christmas pickle|polar express/i,
  guideSkip: /north pole express|parade|tree lighting|nutcracker/i,
  wkLandmark: { name: "Holidays at the Manor House", re: /manor house/i, main: /manor house/i },
  landmark: { name: "Toledo Zoo Lights Before Christmas", re: /lights before christmas/i, main: /lights before christmas/i,
    tip: "Nightly through December 31, lights until 8 pm Monday to Thursday and 9 pm Friday to Sunday, with Santa at his lodge through December 23" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/toledo|maumee|perrysburg|sylvania|oregon|rossford|ottawa hills/.test(l)) return "Toledo, Maumee and Perrysburg";
    if (/findlay|bowling green|fostoria|bellevue|tiffin/.test(l)) return "Findlay and the south";
    if (/archbold|wauseon|napoleon|swanton|defiance/.test(l)) return "Archbold and the west";
    return "Around Northwest Ohio"; },
  order: ["Toledo, Maumee and Perrysburg", "Findlay and the south", "Archbold and the west", "Around Northwest Ohio"],
  unit: "area",
  hub: "toledo-oh", lat: 41.45, lng: -83.75, r: 0.6, city: "Toledo", metro: "cleveland", state: "/christmas-events/ohio",
  hood: (pc, area) => area,
  intro: ["Toledo keeps its December close to home: a zoo that reopens after dark, a mansion at Wildwood that volunteers have decorated for 50 years, and a children's museum making gingerbread on Saturdays. As Matt and Kelsey, we laid out this weekend the way we would plan it with our own kids, by area, with times, prices and the forecast, and every event checked on its host's page.",
    "Saturday begins with handmade cards at the Maumee library and a gingerbread workshop at Imagination Station, and Lights Before Christmas runs until 9. Sunday is the last day of Holidays at the Manor House, free, with s'mores from noon. Both mornings the zoo serves Christmas with the Claus, and Sauder Village in Archbold holds its last holiday night on Saturday."],
  stay: { "Toledo, Maumee and Perrysburg": "Downtown Toledo, Toledo", "Findlay and the south": "Findlay, Ohio", "Archbold and the west": "Archbold, Ohio", "Around Northwest Ohio": "Toledo, Ohio" },
  stayCity: "Toledo, Ohio",
  around: "Getting around: Toledo is a driving city. The zoo is just south of downtown off the Anthony Wayne Trail, Wildwood Preserve is west on Central Avenue, Maumee and Perrysburg sit across the river to the southwest, Findlay is about 45 minutes south on I-75, and Archbold is about an hour west. TARTA buses cover the city itself.",
};
