// Nebraska this-weekend page settings (Dec 10 2026; docs/nebraska-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ne/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NE/nebraska), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/nebraska), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {
  base: "/christmas-events/nebraska-ne",
  guide: "/nebraska-events/best-christmas-activities",
  stay22: { lat: "40.9264", lng: "-98.3420", v: "Grand Island, Nebraska", c: "nebraska-ne-this-weekend-map" },
  short: "Nebraska",
  seo: "Nebraska",
  inName: "Nebraska",
  say: "Nebraska", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting: Grand Island or Kearney for the middle of the state, North Platte for a night out west, and Omaha or Lincoln for the east.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in Nebraska has daylight hours to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Nebraska",
    state: "-ne", stateName: "Nebraska",
    links: [["/nebraska-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Nebraska", "Saturday and Sunday by area, with times and the forecast"], ["/nebraska-events/omaha/best-christmas-activities/this-weekend", "Christmas events this weekend: Omaha", "Our Omaha weekend list"], ["/nebraska-events/lincoln/best-christmas-activities/this-weekend", "Christmas events this weekend: Lincoln", "Our Lincoln weekend list"], ["/nebraska-events/omaha/best-christmas-activities", "Christmas events in Omaha", "Our city guide"], ["/nebraska-events/lincoln/best-christmas-activities", "Christmas events in Lincoln", "Our city guide"], ["/blog/christmas-train-ride-nebraska", "Christmas train rides in Nebraska", "Every Santa train in and near Nebraska, with dates and prices"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ne/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /christmas past|cody|yanney|pageant|jolly jamboree|winterpalooza|breakfast with santa|nutcracker|lights show|falconwood|rock n/i,
  guideSkip: /zoo lights|holiday light festival at yanney|holiday lights festival|feztival|zoolightful|nebraska christmas lights show|lincoln midwest ballet/i,
  wkLandmark: { name: "Christmas at the Cody\u2019s in North Platte", re: /christmas at the cody/i, main: /christmas at the cody/i },
  landmark: { name: "Stuhr Museum Christmas Past and Present", re: /christmas past/i, main: /christmas past/i,
    tip: "Friday and Saturday, December 11 and 12, 6 to 9 pm, by lantern through Stuhr Museum&rsquo;s 1890s Railroad Town in Grand Island" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase(), z = String(pc || "").slice(0, 5);
    if (/grand island|kearney|hastings/.test(l)) return "Central Nebraska";
    if (/north platte|scottsbluff|ogallala/.test(l)) return "Western Nebraska";
    if (/lincoln|raymond|hickman/.test(l)) return "Lincoln";
    if (/omaha|bellevue|papillion|la vista|elkhorn|ralston|gretna|bennington|plattsmouth/.test(l)) return "Omaha and its suburbs";
    if (/fremont|nebraska city|norfolk|columbus/.test(l)) return "Eastern Nebraska";
    return "Central Nebraska"; },
  order: ["Central Nebraska", "Western Nebraska", "Lincoln", "Omaha and its suburbs", "Eastern Nebraska"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Nebraska event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once.
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: ["/christmas-events/omaha-ne", "/christmas-events/lincoln-ne"],
  hub: "grand-island-ne", lat: 41.0, lng: -98.0, r: 1, city: "Nebraska", metro: "omaha", state: "/christmas-events/nebraska",
  hood: (pc, area) => area,
  intro: ["Nebraska's Christmas weekends outside Omaha and Lincoln run along I-80, and as Matt and Kelsey we would pick one town for each night rather than drive the whole state. Grand Island, Kearney and North Platte each keep a big evening of their own. Every event here was checked on its organizer's own page, laid out by area with start times, prices and the forecast.", "This weekend, Stuhr Museum lights Railroad Town by lantern on Friday and Saturday, Buffalo Bill Cody's mansion opens for Christmas at the Cody's all three evenings, and Cody Park holds its free kids costume parade on Saturday at 4. Fremont has its Jolly Jamboree on Friday and Breakfast with Santa on Saturday, and Nebraska City its Winterpalooza that morning."],
  stay: {"Central Nebraska": "Grand Island, Nebraska", "Western Nebraska": "Grand Island, Nebraska", "Lincoln": "Grand Island, Nebraska", "Omaha and its suburbs": "Grand Island, Nebraska", "Eastern Nebraska": "Grand Island, Nebraska"},
  stayCity: "Grand Island, Nebraska",
  around: "Getting around: Nebraska is a driving state. I-80 runs west from Omaha past Lincoln to Grand Island, Kearney and North Platte, about four and a half hours end to end; Fremont is 40 minutes northwest of Omaha and Nebraska City an hour south.",
};
