// Ohio this-weekend page settings (Dec 10 2026; docs/ohio-regions.md, docs/state-autopilot.md).
// A state guide: its base is a placeholder address that never had a page (the D1 move row joins it to the guide by place_id
// US-OH/ohio), so the weekend machinery works as for every other guide. Since Ohio pass 2 (Dec 10 2026) the guide holds
// Mansfield, Marietta, Youngstown, Burton and the rest of the state outside the four city guides and the Dayton and Toledo
// region guides, plus the biggest events of every one of those six guides.
export default {
  base: "/christmas-events/ohio-oh",
  guide: "/ohio-events/best-christmas-activities",
  stay22: { lat: "40.7584", lng: "-82.5154", v: "Mansfield, Ohio", c: "ohio-oh-this-weekend-map" },
  short: "Ohio",
  seo: "Ohio",
  inName: "Ohio",
  say: "Ohio", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the corner of the state we are visiting. Mansfield sits halfway between Cleveland and Columbus on I-71, Youngstown puts the Arms Family Museum and Burton within reach, and Marietta is the base for the southeast.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Mansfield, Ohio",
    state: "-oh", stateName: "Ohio",
    links: [["/ohio-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Ohio", "Saturday and Sunday by area, with times and the forecast"],
      ["/ohio-events/cleveland/best-christmas-activities", "Christmas events in Cleveland", "Our Cleveland city guide, with Lakewood, Westlake, Lorain and Mentor"],
      ["/ohio-events/akron/best-christmas-activities", "Christmas events in Akron", "Our Akron city guide, with Hudson, Stow, Canton and Medina"],
      ["/ohio-events/columbus/best-christmas-activities", "Christmas events in Columbus", "Our Columbus city guide, with Dublin, Hilliard and New Albany"],
      ["/ohio-events/cincinnati/best-christmas-activities", "Christmas events in Cincinnati", "Our Cincinnati city guide, with Hamilton, Middletown and Lebanon"],
      ["/ohio-events/dayton/best-christmas-activities", "Christmas events in Dayton and the Miami Valley", "Our region guide, with Kettering, Centerville and Clifton Mill"],
      ["/ohio-events/toledo/best-christmas-activities", "Christmas events in Toledo and Northwest Ohio", "Our region guide, with Maumee and Findlay"],
      ["/blog/christmas-train-ride-ohio", "Christmas train rides in Ohio", "The North Pole Express in Findlay and Lebanon, the Polar Express in Dennison and more"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/oh/reg_oh.py. The guide and the weekend
  // page lead with different events; the city and region guides' own leads stay out of the description (guideSkip). Pass 2
  // (Dec 10): Lights Before Christmas and A Carillon Christmas lead the new Toledo and Dayton guides, so this page leads with
  // Christmas at Kingwood and its weekend page with Memories of Christmas Past.
  demand: /kingwood|memories of christmas past|nativity story|teddy bear clinic|burton log cabin|pioneer trails|christmas workshop|gingerbread/i,
  guideSkip: /festival of lights|wildlights|wild winter lights|wild lights|castle noel|parade|lights before christmas|carillon|clifton mill|manor house|woodland lights/i,
  wkLandmark: { name: "Youngstown Memories of Christmas Past", re: /memories of christmas past/i, main: /memories of christmas past/i },
  landmark: { name: "Christmas at Kingwood", re: /christmas at kingwood/i, main: /christmas at kingwood/i,
    tip: "Most evenings through December 30, 4 to 9 pm, with timed tickets; kids 6 and under are free" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/toledo|maumee|perrysburg|sylvania|oregon|findlay|bellevue|milan|sandusky|archbold/.test(l)) return "Toledo and Northwest Ohio";
    if (/dayton|kettering|centerville|beavercreek|fairborn|vandalia|huber heights|englewood|bellbrook|sidney|piqua|west carrollton|miamisburg|clifton/.test(l)) return "Dayton and the Miami Valley";
    if (/cleveland|akron|medina|mansfield|youngstown|boardman|burton|rock creek|new philadelphia|canton|poland/.test(l)) return "Northeast Ohio";
    if (/columbus|powell|lancaster|granville|marietta|cincinnati|mason|hamilton/.test(l)) return "Central and Southern Ohio";
    return "Central and Southern Ohio"; },
  order: ["Northeast Ohio", "Central and Southern Ohio", "Toledo and Northwest Ohio", "Dayton and the Miami Valley"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Ohio event this weekend, so it takes in the cards of
  // the state's city guides (serveWeekend, wkPoolMerge); an event on two guides is kept once. The 50 biggest events this
  // weekend, then links to every guide's own weekend page. Pass 2 (Dec 10): the Dayton and Toledo region guides are pooled too
  // (their old town weekend pages ranked at 10.5 and below, as Cleveland's does, so their events are not left out).
  poolTop: 50,
  pool: ["/christmas-events/cleveland-oh", "/christmas-events/akron-oh", "/christmas-events/columbus-oh", "/christmas-events/cincinnati-oh", "/christmas-events/dayton-area-oh", "/christmas-events/toledo-area-oh"],
  // The Columbus, Cincinnati and Akron weekend pages rank on their own (Search Console, 28 days: Columbus 911 impressions and
  // 45 clicks, Cincinnati 772 and 37, Akron 505 and 30), so this page leaves their events, and its own reused Columbus Zoo,
  // Cincinnati Zoo, Akron Zoo and Medina cards, to them. Cleveland's weekend page (388 impressions at 10.9) is pooled.
  wkLeave: { bases: ["/christmas-events/columbus-oh", "/christmas-events/cincinnati-oh", "/christmas-events/akron-oh"], ids: /^ev-(?:powell|cincinnati|akron|medina)-/ },
  hub: "toledo-oh", lat: 40.25, lng: -82.8, r: 1, city: "Ohio", metro: "columbus", state: "/ohio-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Ohio at Christmas is four big cities, two regions and a long list of smaller places in between, and this weekend page from Matt and Kelsey pulls them together: the biggest events from every Ohio guide, then the in-between towns like Mansfield, Youngstown, Burton and Marietta. We checked every event on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
    "Up north, Kingwood's mansion and gardens in Mansfield are lit from 4 to 9 both nights, Burton's Century Village stages The Nativity Story, and Youngstown's Arms Family Museum stays open late on Saturday for Memories of Christmas Past. In the cities, the zoo light shows run every night, and the Dayton and Toledo guides have their own weekend pages with every event there."],
  stay: { "Northeast Ohio": "Mansfield, Ohio", "Central and Southern Ohio": "Columbus, Ohio", "Toledo and Northwest Ohio": "Toledo, Ohio", "Dayton and the Miami Valley": "Dayton, Ohio" },
  stayCity: "Mansfield, Ohio",
  around: "Getting around: Ohio is a driving state. I-75 runs from Toledo through Findlay and Dayton to Cincinnati, I-71 links Cleveland, Mansfield, Columbus and Cincinnati, and I-77 heads south from Akron toward Marietta.",
};
