// Oregon this-weekend page settings (Dec 9 2026; docs/oregon-regions.md, docs/state-autopilot.md).
// Written by tools/regions/or/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-OR/oregon), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/oregon-or",
  guide: "/oregon-events/best-christmas-activities",
  stay22: { lat: "44.9429", lng: "-123.0351", v: "Salem, Oregon", c: "oregon-or-this-weekend-map" },
  short: "Oregon",
  seo: "Oregon",
  inName: "Oregon",
  say: "Oregon", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Salem, in the middle of the valley. From there Portland is an hour north and Eugene an hour south; the coast takes a night of its own.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Oregon",
    state: "-or", stateName: "Oregon",
    links: [["/oregon-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Oregon", "Saturday and Sunday by area, with times and the forecast"], ["/oregon-events/portland/best-christmas-activities", "Christmas events in Portland", "Our Portland city guide"], ["/oregon-events/beaverton-hillsboro/best-christmas-activities", "Christmas events in Beaverton and Hillsboro", "Our region guide"], ["/oregon-events/salem/best-christmas-activities", "Christmas events in Salem and the Mid-Valley", "Our region guide"], ["/oregon-events/eugene/best-christmas-activities", "Christmas events in Eugene and Springfield", "Our region guide"], ["/blog/christmas-train-ride-oregon", "Christmas train rides in Oregon", "The Holiday Express, the Candy Cane Express and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/or/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /shore acres|railway museum|lantern walk|sleigh bells|breakfast with santa|glow oregon|speedway|candlelight|frog pond|north pole/i,
  guideSkip: /silverton christmas market|christmas story|eugene ballet|keizer holiday lights|jackson bottom|storybook land|candy cane express|zoolights|christmas ships|holiday express/i,
  wkLandmark: { name: "Breakfast with Santa in Medford", re: /breakfast with santa at roguex/i, main: /breakfast with santa at roguex/i },
  landmark: { name: "Shore Acres Holiday Lights", re: /holiday lights at shore acres/i, main: /holiday lights at shore acres/i,
    tip: "Every night to December 31, 4:30 to 9 pm; buy the $10 timed parking ahead" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/portland|gresham|happy valley|milwaukie|oregon city|lake oswego|west linn|sandy|beaverton|hillsboro|tigard|tualatin|sherwood|wilsonville|forest grove|cornelius|north plains|vancouver|washougal|camas/.test(l)) return "Portland and the west side";
    if (/charleston|coos bay|north bend|florence|mapleton|yachats|gardiner|winchester bay|newport|garibaldi/.test(l)) return "The coast";
    if (/medford|ashland|grants pass|gold hill|bend|redmond|sisters/.test(l)) return "Southern and Central Oregon";
    if (/salem|keizer|eugene|albany|corvallis/.test(l)) return "The Willamette Valley";
    return "The Willamette Valley"; },
  order: ["Portland and the west side", "The coast", "Southern and Central Oregon", "The Willamette Valley"],
  unit: "area",
  // Dec 9 2026 (state autopilot): the state weekend page counts every Oregon event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // Dec 9 2026 (Matt: keep state weekend pages under 2 MB for indexing): the 50 biggest events, then a link to every
  // guide's own weekend page (wkPoolLinks), as California, Washington and Virginia
  poolTop: 50,
  pool: ["/christmas-events/portland-or", "/christmas-events/beaverton-hillsboro-or", "/christmas-events/salem-mid-valley-or", "/christmas-events/eugene-springfield-or"],
  hub: "coos-bay-or", lat: 44.0, lng: -122.0, r: 1, city: "Oregon", metro: "portland", state: "/oregon-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for all of Oregon: the biggest Christmas events on our Oregon guides this weekend (every guide's full weekend list is linked at the bottom), from Portland, Beaverton and Salem to Eugene, the south coast and Medford. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "The state is a long drive end to end, so we would pick one area a day. On the coast, the Shore Acres lights and the railway museum in Coos Bay are on every night. In Medford, Breakfast with Santa at RogueX is on Saturday morning, with children 12 and under free."],
  stay: {"Portland and the west side": "Salem, Oregon", "The coast": "Salem, Oregon", "Southern and Central Oregon": "Salem, Oregon", "The Willamette Valley": "Salem, Oregon"},
  stayCity: "Salem, Oregon",
  around: "Getting around: Oregon is a driving state. The 5 runs the length of the Willamette Valley from Portland through Salem and Eugene to Medford, and Highway 101 follows the coast.",
};
