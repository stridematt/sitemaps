// Ohio this-weekend page settings (Dec 10 2026; docs/ohio-regions.md, docs/state-autopilot.md).
// A state guide: its base is a placeholder address that never had a page (the D1 move row joins it to the guide by place_id
// US-OH/ohio), so the weekend machinery works as for every other guide. The guide holds Toledo and Findlay, Dayton and its
// suburbs, Mansfield, Marietta, Youngstown and the rest of the state outside the four city guides, plus the biggest light
// shows of the Cleveland, Akron, Columbus and Cincinnati guides.
export default {
  base: "/christmas-events/ohio-oh",
  guide: "/ohio-events/best-christmas-activities",
  stay22: { lat: "41.6528", lng: "-83.5379", v: "Toledo, Ohio", c: "ohio-oh-this-weekend-map" },
  short: "Ohio",
  seo: "Ohio",
  inName: "Ohio",
  say: "Ohio", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the corner of the state we are visiting. Downtown Toledo puts the zoo and Imagination Station within ten minutes; for Dayton we would stay south of downtown, near Kettering and Washington Township.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Toledo, Ohio",
    state: "-oh", stateName: "Ohio",
    links: [["/ohio-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Ohio", "Saturday and Sunday by area, with times and the forecast"],
      ["/ohio-events/cleveland/best-christmas-activities", "Christmas events in Cleveland", "Our Cleveland city guide, with Lakewood, Westlake, Lorain and Mentor"],
      ["/ohio-events/akron/best-christmas-activities", "Christmas events in Akron", "Our Akron city guide, with Hudson, Stow, Canton and Medina"],
      ["/ohio-events/columbus/best-christmas-activities", "Christmas events in Columbus", "Our Columbus city guide, with Dublin, Hilliard and New Albany"],
      ["/ohio-events/cincinnati/best-christmas-activities", "Christmas events in Cincinnati", "Our Cincinnati city guide, with Hamilton, Middletown and Lebanon"],
      ["/blog/christmas-train-ride-ohio", "Christmas train rides in Ohio", "The North Pole Express in Findlay and Lebanon, the Polar Express in Dennison and more"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/oh/reg_oh.py. The guide and the weekend
  // page lead with different events; the city guides' own leads stay out of the description (guideSkip).
  demand: /lights before christmas|kingwood|woodland lights|memories of christmas past|nativity story|christmas with the claus|teddy bear clinic|christmas carol|candy cane hunt|twinkle nights|gingerbread/i,
  guideSkip: /festival of lights|wildlights|wild winter lights|wild lights|castle noel|parade/i,
  wkLandmark: { name: "Christmas at Kingwood", re: /christmas at kingwood/i, main: /christmas at kingwood/i },
  landmark: { name: "Toledo Zoo Lights Before Christmas", re: /lights before christmas/i, main: /lights before christmas/i,
    tip: "Nightly through December 31, lights until 8 pm Monday to Thursday and 9 pm Friday to Sunday, with Santa at his lodge through December 23" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/toledo|maumee|perrysburg|sylvania|oregon|findlay|bellevue|milan|sandusky/.test(l)) return "Toledo and Northwest Ohio";
    if (/dayton|kettering|centerville|beavercreek|fairborn|vandalia|huber heights|englewood|bellbrook|sidney|piqua|west carrollton|miamisburg/.test(l)) return "Dayton and the Miami Valley";
    if (/cleveland|akron|medina|mansfield|youngstown|boardman|burton|rock creek|new philadelphia|canton|poland/.test(l)) return "Northeast Ohio";
    if (/columbus|powell|lancaster|granville|marietta|cincinnati|mason|hamilton/.test(l)) return "Central and Southern Ohio";
    return "Central and Southern Ohio"; },
  order: ["Toledo and Northwest Ohio", "Dayton and the Miami Valley", "Northeast Ohio", "Central and Southern Ohio"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Ohio event this weekend, so it takes in the cards of
  // the state's city guides (serveWeekend, wkPoolMerge); an event on two guides is kept once. The 50 biggest events this
  // weekend, then links to every guide's own weekend page.
  poolTop: 50,
  pool: ["/christmas-events/cleveland-oh", "/christmas-events/akron-oh", "/christmas-events/columbus-oh", "/christmas-events/cincinnati-oh"],
  // The Columbus, Cincinnati and Akron weekend pages rank on their own (Search Console, 28 days: Columbus 911 impressions and
  // 45 clicks, Cincinnati 772 and 37, Akron 505 and 30), so this page leaves their events, and its own reused Columbus Zoo,
  // Cincinnati Zoo, Akron Zoo and Medina cards, to them. Cleveland's weekend page (388 impressions at 10.9) is pooled.
  wkLeave: { bases: ["/christmas-events/columbus-oh", "/christmas-events/cincinnati-oh", "/christmas-events/akron-oh"], ids: /^ev-(?:powell|cincinnati|akron|medina)-/ },
  hub: "toledo-oh", lat: 40.25, lng: -82.8, r: 1, city: "Ohio", metro: "columbus", state: "/ohio-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Ohio at Christmas is four big cities and a long list of smaller places in between, and this is the page Matt and Kelsey keep for the in-between: Toledo and Findlay, Dayton and its suburbs, Mansfield, Marietta, Youngstown and Burton. We checked every event on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
    "In Toledo, the zoo serves breakfast with Santa on Saturday and Sunday mornings, closes, then reopens at 3 for Lights Before Christmas. Near Dayton, Kettering's candy cane hunts start at 5 on Sunday and Woodland Lights is open Friday to Sunday evenings. Up north, Kingwood's mansion and gardens are lit from 4 to 9 both nights, and Burton's Century Village stages The Nativity Story."],
  stay: { "Toledo and Northwest Ohio": "Toledo, Ohio", "Dayton and the Miami Valley": "Dayton, Ohio", "Northeast Ohio": "Mansfield, Ohio", "Central and Southern Ohio": "Columbus, Ohio" },
  stayCity: "Toledo, Ohio",
  around: "Getting around: Ohio is a driving state. I-75 runs from Toledo through Findlay and Dayton to Cincinnati, I-71 links Cleveland, Mansfield, Columbus and Cincinnati, and I-77 heads south from Akron toward Marietta.",
};
