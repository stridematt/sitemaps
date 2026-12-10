// Tulsa and Green Country this-weekend page settings (Dec 10 2026; docs/oklahoma-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ok/mk_wk.py. A region guide: its base is the old town page /christmas-events/tulsa-ok (gone once the merge SQL runs; the Wisconsin model) (the D1
// move row joins it to the guide by place_id US-OK/tulsa), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/oklahoma), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {
  base: "/christmas-events/tulsa-ok",
  guide: "/oklahoma-events/tulsa/best-christmas-activities",
  stay22: { lat: "36.1540", lng: "-95.9928", v: "Downtown Tulsa", c: "tulsa-ok-this-weekend-map" },
  short: "Tulsa",
  seo: "Tulsa",
  inName: "Tulsa and Green Country",
  say: "Tulsa and Green Country", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base downtown or in Broken Arrow. Rhema and the Rose District are close, the Botanic Garden is north of downtown, and Bartlesville is a drive for one evening.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in Oklahoma has daylight hours to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Tulsa, Oklahoma",
    state: "-ok", stateName: "Oklahoma",
    links: [["/oklahoma-events/tulsa/best-christmas-activities/this-weekend", "Christmas events this weekend: Tulsa and Green Country", "Saturday and Sunday by area, with times and the forecast"], ["/oklahoma-events/oklahoma-city/best-christmas-activities", "Christmas events in Oklahoma City", "Our city guide"], ["/oklahoma-events/best-christmas-activities", "Christmas events across Oklahoma", "Our Oklahoma state guide"], ["/blog/christmas-train-ride-oklahoma", "Christmas train rides in Oklahoma", "The Polar Express in Oklahoma City, the Yukon Santa Express and the Muskogee Depot Green train"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ok/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /rhema|botanic garden of lights|woolaroc|fantasy land|sweets with santa|owasso christmas parade|christmas pageant|ice rink|christmas in the ville|polar express/i,
  guideSkip: /christmas chute|sapulpa christmas parade/i,
  wkLandmark: { name: "Tulsa Botanic Garden of Lights", re: /botanic garden of lights/i, main: /botanic garden of lights/i },
  landmark: { name: "Rhema Christmas Lights", re: /rhema christmas lights/i, main: /rhema christmas lights/i,
    tip: "Free, nightly through January 1, 5:30 to 11:30 pm on the Rhema Bible Church campus in Broken Arrow; the Rhema Express train is extra" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/tulsa/.test(l)) return "Tulsa";
    if (/broken arrow|bixby|jenks/.test(l)) return "Broken Arrow";
    if (/owasso|collinsville/.test(l)) return "Owasso and Collinsville";
    if (/sapulpa/.test(l)) return "Sapulpa";
    if (/bartlesville/.test(l)) return "Bartlesville";
    return "Tulsa"; },
  order: ["Tulsa", "Broken Arrow", "Owasso and Collinsville", "Sapulpa", "Bartlesville"],
  unit: "area",
  hub: "tulsa-ok", lat: 36.15, lng: -95.94, r: 0.5, city: "Tulsa and Green Country", metro: "tulsa", state: "/christmas-events/oklahoma",
  hood: (pc, area) => area,
  intro: ["Green Country keeps its Christmas within an hour of downtown Tulsa, and as Matt and Kelsey we would build a weekend here the way we plan our own: one big set of lights after dark, and the daytime close to home. Broken Arrow, Owasso, Sapulpa and Bartlesville each add their own night. Every event below was checked on its host's own page, set out by town with times, prices and the forecast.", "Saturday, December 12 starts with the Owasso Christmas Parade at 9 am and Sweets with Santa at the Tulsa Zoo from 10, and ends on Route 66 with the Sapulpa Christmas Parade of Lights at 6. Rhema's campus lights in Broken Arrow are free every night, and the Botanic Garden of Lights is open Friday to Sunday this weekend."],
  stay: {"Tulsa": "Tulsa, Oklahoma", "Broken Arrow": "Tulsa, Oklahoma", "Owasso and Collinsville": "Tulsa, Oklahoma", "Sapulpa": "Tulsa, Oklahoma", "Bartlesville": "Tulsa, Oklahoma"},
  stayCity: "Tulsa, Oklahoma",
  around: "Getting around: the Tulsa area is a driving area. The Broken Arrow Expressway runs southeast to Broken Arrow, US 169 heads north to Owasso and Collinsville, Route 66 runs southwest to Sapulpa, and Bartlesville is about an hour north on US 75. Tulsa Transit runs city buses.",
};
