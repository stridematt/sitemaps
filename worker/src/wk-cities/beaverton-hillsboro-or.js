// Beaverton and Hillsboro this-weekend page settings (Dec 9 2026; docs/oregon-regions.md, docs/state-autopilot.md).
// Written by tools/regions/or/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-OR/beaverton-hillsboro), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/beaverton-hillsboro-or",
  guide: "/oregon-events/beaverton-hillsboro/best-christmas-activities",
  stay22: { lat: "45.4871", lng: "-122.8037", v: "Beaverton", c: "beaverton-hillsboro-or-this-weekend-map" },
  short: "Beaverton",
  seo: "Beaverton",
  inName: "Beaverton and Hillsboro",
  say: "Beaverton and Hillsboro", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Beaverton, in the middle of the west side. From there Hillsboro is out the 26 and Tigard is just down the 217.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Beaverton, Oregon",
    state: "-or", stateName: "Oregon",
    links: [["/oregon-events/beaverton-hillsboro/best-christmas-activities/this-weekend", "Christmas events this weekend: Beaverton and Hillsboro", "Saturday and Sunday by area, with times and the forecast"], ["/oregon-events/portland/best-christmas-activities", "Christmas events in Portland", "Our Portland city guide"], ["/oregon-events/salem/best-christmas-activities", "Christmas events in Salem and the Mid-Valley", "Our region guide"], ["/oregon-events/eugene/best-christmas-activities", "Christmas events in Eugene and Springfield", "Our region guide"], ["/oregon-events/best-christmas-activities", "Christmas events across Oregon", "Our state guide, with the coast and Medford"], ["/blog/christmas-train-ride-oregon", "Christmas train rides in Oregon", "The Holiday Express, the Candy Cane Express and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/or/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /christmas story|winter wonderland|frog pond|bridgeport|christmas cottage|snow much fun|old fashioned christmas|lights walk|posada/i,
  guideSkip: /washington square|tree lighting|holly days|drone show|orenco/i,
  wkLandmark: { name: "Jackson Bottom Winter Wonderland", re: /winter wonderland at jackson bottom/i, main: /winter wonderland at jackson bottom/i },
  landmark: { name: "Theatre in the Grove Christmas Story", re: /a christmas story: the musical at theatre in the grove/i, main: /a christmas story: the musical at theatre in the grove/i,
    tip: "Adult tickets are $22, on set dates through Sunday, December 20" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/beaverton|portland|tigard|tualatin|sherwood|wilsonville|lake oswego/.test(l)) return "Beaverton, Tigard and Tualatin";
    if (/hillsboro|forest grove|cornelius|north plains|banks/.test(l)) return "Hillsboro and Forest Grove";
    return "Beaverton, Tigard and Tualatin"; },
  order: ["Beaverton, Tigard and Tualatin", "Hillsboro and Forest Grove"],
  unit: "area",
  hub: "beaverton-or", lat: 45.47, lng: -122.86, r: 0.25, city: "Beaverton and Hillsboro", metro: "portland", state: "/oregon-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Beaverton and Hillsboro, the towns west and south of Portland: Beaverton, Tigard, Tualatin, Sherwood and Wilsonville, and Hillsboro and Forest Grove farther out. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is the full one: the Winter Wonderland at Jackson Bottom Wetlands in Hillsboro, Santa and Mrs. Claus at Frog Pond Farm in Wilsonville and the neighbors' lights walk on Avon Street in Tigard. For two of you, A Christmas Story: The Musical at Theatre in the Grove is the easy pick."],
  stay: {"Beaverton, Tigard and Tualatin": "Beaverton, Oregon", "Hillsboro and Forest Grove": "Beaverton, Oregon"},
  stayCity: "Beaverton, Oregon",
  around: "Getting around: the west side is a driving area. The 26 runs out to Hillsboro, the 217 links Beaverton and Tigard, and the 5 heads south to Tualatin and Wilsonville. MAX Blue Line trains run from Portland through Beaverton to Hillsboro.",
};
