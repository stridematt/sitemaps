// Colorado Springs and Pikes Peak this-weekend page settings (Dec 9 2026; docs/colorado-regions.md, docs/state-autopilot.md).
// Written by tools/regions/co/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CO/pikes-peak), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/pikes-peak-co",
  guide: "/colorado-events/pikes-peak/best-christmas-activities",
  stay22: { lat: "38.8339", lng: "-104.8214", v: "Colorado Springs, Pikes Peak", c: "pikes-peak-co-this-weekend-map" },
  short: "the Springs",
  seo: "Colorado Springs",
  inName: "Colorado Springs and Pikes Peak",
  say: "Colorado Springs and Pikes Peak", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base downtown or in Old Colorado City. The zoo and the Broadmoor are 15 minutes south, Manitou Springs is just west, and Monument is up I-25.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Colorado Springs, Colorado",
    state: "-co", stateName: "Colorado",
    links: [["/colorado-events/pikes-peak/best-christmas-activities/this-weekend", "Christmas events this weekend: Colorado Springs and Pikes Peak", "Saturday and Sunday by area, with times and the forecast"], ["/colorado-events/denver/best-christmas-activities", "Christmas events in Denver", "Our city guide"], ["/colorado-events/boulder-county/best-christmas-activities", "Christmas events in Boulder and Longmont", "Our region guide"], ["/colorado-events/northern-colorado/best-christmas-activities", "Christmas events in Fort Collins and Northern Colorado", "Our region guide"], ["/colorado-events/south-metro/best-christmas-activities", "Christmas events in Littleton and the South Metro", "Our region guide"], ["/colorado-events/best-christmas-activities", "Christmas events across Colorado", "Our Colorado state guide"], ["/blog/christmas-train-ride-colorado", "Christmas train rides in Colorado", "Santa trains in Georgetown, Leadville and Canon City, and the Polar Express"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/co/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /electric safari|christkindlmarket|flying w|north pole|christmas at the ranch|forest bend|rock ledge|skate in the park|holiday brass|lights on bennett|nutcracker|broadmoor/i,
  guideSkip: /magic of lights|christmas in magic town|christmas stroll|festival of lights parade|bass pro/i,
  wkLandmark: { name: "Old Colorado City Christkindlmarket", re: /old colorado city christkindlmarket/i, main: /old colorado city christkindlmarket/i },
  landmark: { name: "Electric Safari at Cheyenne Mountain Zoo", re: /electric safari/i, main: /electric safari/i,
    tip: "Nightly except December 24, with more than 85 light sculptures and a drone show at about 7:30, weather permitting" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/colorado springs/.test(l)) return "Downtown and Old Colorado City";
    if (/manitou springs|cascade|woodland park|cripple creek/.test(l)) return "Manitou Springs and Ute Pass";
    if (/monument|palmer lake|black forest/.test(l)) return "Monument and Palmer Lake";
    if (/fountain|security|widefield/.test(l)) return "Fountain and the south side";
    return "Downtown and Old Colorado City"; },
  order: ["Downtown and Old Colorado City", "Manitou Springs and Ute Pass", "Monument and Palmer Lake", "Fountain and the south side"],
  unit: "area",
  hub: "colorado-springs-co", lat: 38.85, lng: -104.85, r: 0.4, city: "Colorado Springs and Pikes Peak", metro: "denver", state: "/colorado-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Colorado Springs packs a lot of Christmas between the mountain and the plains, and we, Matt and Kelsey, would split a weekend here between a cold afternoon outside and a lit evening. Every event below was checked on its host's own page and sorted by area, from Old Colorado City and Manitou Springs to Monument and Fountain, with start times, prices and the forecast.", "On Saturday, December 12, Rock Ledge Ranch holds its Holiday Evening from 3 to 8 with wagon rides and old-time music, and Cripple Creek's Lights on Bennett parade starts at 6. The Old Colorado City Christkindlmarket is open both days from noon to 8, and on Sunday the brass players stroll Manitou Avenue at noon and Palmer Lake hunts for its Yule Log."],
  stay: {"Downtown and Old Colorado City": "Colorado Springs, Colorado", "Manitou Springs and Ute Pass": "Colorado Springs, Colorado", "Monument and Palmer Lake": "Colorado Springs, Colorado", "Fountain and the south side": "Colorado Springs, Colorado"},
  stayCity: "Colorado Springs, Colorado",
  around: "Getting around: the Pikes Peak region is a driving area. I-25 runs from Monument through Colorado Springs to Fountain, and US 24 climbs Ute Pass past Manitou Springs and Cascade toward Woodland Park and Cripple Creek.",
};
