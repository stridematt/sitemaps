// Nevada this-weekend page settings (Dec 10 2026; docs/nevada-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ut/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NV/nevada), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/nevada-nv",
  guide: "/nevada-events/best-christmas-activities",
  stay22: { lat: "36.0395", lng: "-114.9817", v: "Henderson, Nevada", c: "nevada-nv-this-weekend-map" },
  short: "Nevada",
  seo: "Nevada",
  inName: "Nevada",
  say: "Nevada", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the end of the state we are visiting: Henderson for the cactus garden and Lake Las Vegas, Mesquite for Moapa Valley, and Carson City or Reno for the railroad museums up north.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in the desert leaves daylight to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Nevada",
    state: "-nv", stateName: "Nevada",
    links: [["/nevada-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Nevada", "Saturday and Sunday by area, with times and the forecast"], ["/nevada-events/las-vegas/best-christmas-activities/this-weekend", "Christmas events this weekend: Las Vegas", "Our Las Vegas weekend list"], ["/nevada-events/reno/best-christmas-activities/this-weekend", "Christmas events this weekend: Reno", "Our Reno weekend list"], ["/nevada-events/las-vegas/best-christmas-activities", "Christmas events in Las Vegas", "Our city guide"], ["/nevada-events/reno/best-christmas-activities", "Christmas events in Reno", "Our city guide"], ["/blog/christmas-train-ride-nevada", "Christmas train rides in Nevada", "The Carson City Santa Train, the Polar Express and every other Nevada ride"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ut/reg_ut.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /cactus garden|christmas at the farm|elf hunt|cowboy christmas|jingle jam|karaoke christmas|wonder slam|santa train|muppet/i,
  guideSkip: /galleria|electric night parade|north pole express|glittering|enchant|summerlin|great santa run|train o.? lights|sparks hometowne|polar express|magical forest|nutcracker/i,
  wkLandmark: { name: "Moapa Valley Christmas at the Farm", re: /christmas at the farm/i, main: /christmas at the farm/i },
  landmark: { name: "Ethel M Cactus Garden Lights", re: /cactus garden/i, main: /cactus garden/i,
    tip: "Lit nightly to January 3 for $3 a person at Ethel M Chocolates in Henderson; Santa is there from 5 pm through December 23, and his line cuts off at 9 pm" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/henderson|boulder city/.test(l)) return "Henderson and Boulder City";
    if (/north las vegas|las vegas|summerlin|spring valley|paradise/.test(l)) return "Las Vegas Valley";
    if (/mesquite|logandale|overton|moapa/.test(l)) return "Mesquite and Moapa Valley";
    if (/pahrump/.test(l)) return "Pahrump";
    if (/carson city|reno|sparks|virginia city|incline village|minden|gardnerville|ely|elko/.test(l)) return "Northern Nevada";
    return "Henderson and Boulder City"; },
  order: ["Henderson and Boulder City", "Las Vegas Valley", "Mesquite and Moapa Valley", "Pahrump", "Northern Nevada"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Nevada event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: ["/christmas-events/las-vegas-nv", "/christmas-events/reno-nv"],
  // Search Console (28 days to Dec 10 2026): the Las Vegas weekend page (693 impressions, 10 clicks) and Reno's (86, 1) keep
  // their own events while this page is new; they are linked in the footer
  wkLeave: { bases: ["/christmas-events/las-vegas-nv", "/christmas-events/reno-nv"] },
  hub: "henderson-nv", lat: 37.6, lng: -116.6, r: 1, city: "Nevada", metro: "las-vegas", state: "/nevada-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Nevada beyond the Strip and downtown Reno is a string of small-town Christmases, and we, Matt and Kelsey, would pick the one nearest our hotel and make a night of it: a cactus garden in Henderson, a farm in Moapa Valley, a library story time in North Las Vegas. Every event here was checked on its host's own page and is laid out by area with start times, prices and the forecast; Las Vegas and Reno keep their own weekend lists, linked below.", "This weekend, Christmas at the Farm opens Friday and Saturday at the Moapa Valley Corn Maze, Mesquite has Karaoke Christmas with free photos with Santa and Mrs. Claus on Saturday, and the Ethel M cactus garden in Henderson is lit every night. Up north, the Carson City Santa Train leaves every 30 minutes on Saturday and Sunday; Henderson's other events are on our Las Vegas weekend page."],
  stay: {"Henderson and Boulder City": "Henderson, Nevada", "Las Vegas Valley": "Henderson, Nevada", "Mesquite and Moapa Valley": "Henderson, Nevada", "Pahrump": "Henderson, Nevada", "Northern Nevada": "Henderson, Nevada"},
  stayCity: "Henderson, Nevada",
  around: "Getting around: Nevada is a driving state. I-15 runs from Las Vegas northeast to Logandale and Mesquite, I-11 and US 93 reach Henderson and Boulder City, NV 160 heads west to Pahrump, and US 95 is the long road north to Carson City and Reno; check mountain passes for snow up north.",
};
