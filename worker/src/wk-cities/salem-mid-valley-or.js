// Salem and the Mid-Valley this-weekend page settings (Dec 9 2026; docs/oregon-regions.md, docs/state-autopilot.md).
// Written by tools/regions/or/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-OR/salem-mid-valley), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/salem-mid-valley-or",
  guide: "/oregon-events/salem/best-christmas-activities",
  stay22: { lat: "44.9429", lng: "-123.0351", v: "Salem", c: "salem-mid-valley-or-this-weekend-map" },
  short: "Salem",
  seo: "Salem",
  inName: "Salem and the Mid-Valley",
  say: "Salem and the Mid-Valley", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Salem, in the middle of the valley. From there Silverton is 20 minutes east and Albany is half an hour south on the 5.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Salem, Oregon",
    state: "-or", stateName: "Oregon",
    links: [["/oregon-events/salem/best-christmas-activities/this-weekend", "Christmas events this weekend: Salem and the Mid-Valley", "Saturday and Sunday by area, with times and the forecast"], ["/oregon-events/portland/best-christmas-activities", "Christmas events in Portland", "Our Portland city guide"], ["/oregon-events/beaverton-hillsboro/best-christmas-activities", "Christmas events in Beaverton and Hillsboro", "Our region guide"], ["/oregon-events/eugene/best-christmas-activities", "Christmas events in Eugene and Springfield", "Our region guide"], ["/oregon-events/best-christmas-activities", "Christmas events across Oregon", "Our state guide, with the coast and Medford"], ["/blog/christmas-train-ride-oregon", "Christmas train rides in Oregon", "The Holiday Express, the Candy Cane Express and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/or/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /christmas market|glow oregon|north pole|nutcracker|silver falls|carousel|parade of lights|breakfast with santa/i,
  guideSkip: /storybook land|candy cane express|salem christmas parade|downtown salem holiday parade|tree lighting|magic at the mill/i,
  wkLandmark: { name: "Keizer Holiday Lights Parade", re: /keizer holiday lights parade/i, main: /keizer holiday lights parade/i },
  landmark: { name: "Silverton Christmas Market", re: /silverton christmas market/i, main: /silverton christmas market/i,
    tip: "Nightly from 5 to 9 pm at The Oregon Garden through December 31; children 5 and under free" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/salem|keizer|silverton|sublimity|aumsville|woodburn|mt. angel|mount angel|stayton|brooks/.test(l)) return "Salem, Keizer and Silverton";
    if (/mcminnville|newberg|dallas|monmouth|dundee|carlton/.test(l)) return "McMinnville and Newberg";
    if (/albany|corvallis|philomath|lebanon|sweet home|millersburg|harrisburg/.test(l)) return "Albany and Corvallis";
    return "Salem, Keizer and Silverton"; },
  order: ["Salem, Keizer and Silverton", "McMinnville and Newberg", "Albany and Corvallis"],
  unit: "area",
  hub: "salem-or", lat: 44.8, lng: -123.03, r: 0.45, city: "Salem and the Mid-Valley", metro: "portland", state: "/oregon-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Salem and the Mid-Valley, from Salem, Keizer and Silverton to McMinnville and Newberg, and south to Albany, Corvallis and Lebanon. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 ends on River Road with the Keizer Holiday Lights Parade at 7 pm, free to watch. Earlier that day Santa is at the Albany carousel and Silver Falls holds its Winter Festival. For two of you, the Silverton Christmas Market at The Oregon Garden is the easy pick."],
  stay: {"Salem, Keizer and Silverton": "Salem, Oregon", "McMinnville and Newberg": "Salem, Oregon", "Albany and Corvallis": "Salem, Oregon"},
  stayCity: "Salem, Oregon",
  around: "Getting around: the mid-valley is a driving region. The 5 runs from Woodburn through Salem to Albany, Highway 99W links McMinnville, Newberg and Corvallis, and Highway 213 climbs to Silverton.",
};
