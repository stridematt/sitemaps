// Oklahoma this-weekend page settings (Dec 10 2026; docs/oklahoma-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ok/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-OK/oklahoma), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/oklahoma), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {
  base: "/christmas-events/oklahoma-ok",
  guide: "/oklahoma-events/best-christmas-activities",
  stay22: { lat: "35.0526", lng: "-97.9364", v: "Chickasha, Oklahoma", c: "oklahoma-ok-this-weekend-map" },
  short: "Oklahoma",
  seo: "Oklahoma",
  inName: "Oklahoma",
  say: "Oklahoma", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting: Oklahoma City for Chickasha and Lawton, Tulsa for Muskogee and Bartlesville, and Ardmore or Enid for a night on their own.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in Oklahoma has daylight hours to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Oklahoma",
    state: "-ok", stateName: "Oklahoma",
    links: [["/oklahoma-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Oklahoma", "Saturday and Sunday by area, with times and the forecast"], ["/oklahoma-events/oklahoma-city/best-christmas-activities/this-weekend", "Christmas events this weekend: Oklahoma City", "Our Oklahoma City weekend list"], ["/oklahoma-events/tulsa/best-christmas-activities/this-weekend", "Christmas events this weekend: Tulsa", "Our Tulsa weekend list"], ["/oklahoma-events/oklahoma-city/best-christmas-activities", "Christmas events in Oklahoma City", "Our city guide"], ["/oklahoma-events/tulsa/best-christmas-activities", "Christmas events in Tulsa and Green Country", "Our region guide"], ["/blog/christmas-train-ride-oklahoma", "Christmas train rides in Oklahoma", "The Polar Express in Oklahoma City, the Yukon Santa Express and the Muskogee Depot Green train"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ok/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /festival of light|holiday in the park|garden of lights|festival of angels|festive skies|country christmas|holidays on ice|nutcracker|night of lights|rhema|woolaroc/i,
  guideSkip: /christmas chute|sapulpa christmas parade|polar express|safari lights|lights on broadway|parade of lights in ardmore|ardmore parade/i,
  wkLandmark: { name: "Lawton Holiday in the Park", re: /holiday in the park/i, main: /holiday in the park/i },
  landmark: { name: "Chickasha Festival of Light", re: /chickasha festival of light/i, main: /chickasha festival of light/i,
    tip: "Free entry nightly through December 31 at Shannon Springs Park, 6 to 10 pm Sunday to Thursday and 6 to 11 pm Friday and Saturday" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/chickasha|lawton|duncan|medicine park|fort sill/.test(l)) return "Southwest Oklahoma";
    if (/ardmore/.test(l)) return "South Central Oklahoma";
    if (/enid|waukomis|stillwater|ponca city/.test(l)) return "North Central Oklahoma";
    if (/muskogee|tulsa|broken arrow|owasso|collinsville|sapulpa|bartlesville/.test(l)) return "Eastern Oklahoma";
    if (/oklahoma city|edmond|yukon|norman|moore|midwest city|del city|bethany|warr acres|el reno|shawnee|mustang/.test(l)) return "The Oklahoma City area";
    return "Southwest Oklahoma"; },
  order: ["Southwest Oklahoma", "South Central Oklahoma", "North Central Oklahoma", "Eastern Oklahoma", "The Oklahoma City area"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Oklahoma event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: ["/christmas-events/oklahoma-city-ok", "/christmas-events/tulsa-ok"],
  // Search Console (28 days to Dec 10 2026): the Oklahoma City weekend page ranks (724 impressions, 14 clicks at 7.4) while
  // this page is new, so its events stay on that page, linked in the footer
  wkLeave: { bases: ["/christmas-events/oklahoma-city-ok"] },
  hub: "oklahoma-city-ok", lat: 35.5, lng: -97.5, r: 1, city: "Oklahoma", metro: "oklahoma-city", state: "/christmas-events/oklahoma",
  hood: (pc, area) => area,
  intro: ["Oklahoma's Christmas lights mostly live in town parks, from Shannon Springs in Chickasha to Elmer Thomas in Lawton and Honor Heights in Muskogee, and as Matt and Kelsey we would give each one its own evening rather than chase them all in a weekend. The Oklahoma City and Tulsa guides keep their own weekend lists. Every event here was checked on its host's own page, laid out by area with start times, prices and the forecast.", "This weekend, Enid has a country Christmas at The One from 4 pm on Saturday and Christmas in the Park at Meadowlake from 5, and Stillwater's Festive Skies puts a drone show over downtown at 7. Chickasha, Lawton, Ardmore, Muskogee and Ponca City all keep their park lights on both nights, and Rhema's campus lights in Broken Arrow are free every evening."],
  stay: {"Southwest Oklahoma": "Oklahoma City, Oklahoma", "South Central Oklahoma": "Oklahoma City, Oklahoma", "North Central Oklahoma": "Oklahoma City, Oklahoma", "Eastern Oklahoma": "Oklahoma City, Oklahoma", "The Oklahoma City area": "Oklahoma City, Oklahoma"},
  stayCity: "Oklahoma City, Oklahoma",
  around: "Getting around: Oklahoma is a driving state. I-44 runs southwest from Oklahoma City past Chickasha to Lawton and northeast to Tulsa, I-35 runs south to Ardmore and north toward Ponca City, and Enid and Stillwater are an hour or so north of the city.",
};
