// Kentucky this-weekend page settings (Dec 10 2026; docs/kentucky-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ky/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-KY/kentucky), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/kentucky-ky",
  guide: "/kentucky-events/best-christmas-activities",
  stay22: { lat: "37.6939", lng: "-85.8591", v: "Elizabethtown, Kentucky", c: "kentucky-ky-this-weekend-map" },
  short: "Kentucky",
  seo: "Kentucky",
  inName: "Kentucky",
  say: "Kentucky", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting: Elizabethtown for Bardstown and Fort Knox, Bowling Green for south central Kentucky, and Paducah or Owensboro for the west.",
    todoH: "More to book with the family nearby",
    todoP: "A Kentucky Christmas weekend often means a drive between towns, so a booked stop or two helps. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Kentucky",
    state: "-ky", stateName: "Kentucky",
    links: [["/kentucky-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Kentucky", "Saturday and Sunday by area, with times and the forecast"], ["/kentucky-events/louisville/best-christmas-activities/this-weekend", "Christmas events this weekend: Louisville", "Our Louisville weekend list"], ["/kentucky-events/lexington/best-christmas-activities/this-weekend", "Christmas events this weekend: Lexington", "Our Lexington weekend list"], ["/kentucky-events/louisville/best-christmas-activities", "Christmas events in Louisville", "Our city guide"], ["/kentucky-events/lexington/best-christmas-activities", "Christmas events in Lexington and the Bluegrass", "Our region guide"], ["/kentucky-events/bowling-green/best-christmas-activities", "Christmas events in Bowling Green", "Our Bowling Green guide"], ["/blog/christmas-train-ride-kentucky", "Christmas train rides in Kentucky", "The Polar Express at Stearns, the Kentucky Railway Museum in New Haven and the Bluegrass Railroad Museum"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ky/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /old kentucky christmas carol|soky|trees of christmas|holly jolly|community christmas|orchestra kentucky|nutcracker|brown-pusey|grinch|santa sundays|alhambra/i,
  guideSkip: /soky ice rink|trees of christmas|christmas in the park|lights under louisville|southern lights|kentucky kingdom|nutcracker by lexington ballet|christmas parade/i,
  // Pass 3 (Dec 10 2026): Bowling Green has its own guide and weekend page (pooled below), which lead with the rink and the trees,
  // so this weekend page leads with the Holly Jolly Christmas Experience in Elizabethtown.
  wkLandmark: { name: "Holly Jolly Christmas Experience", re: /holly jolly christmas experience/i, main: /holly jolly christmas experience/i },
  landmark: { name: "An Old Kentucky Christmas Carol", re: /old kentucky christmas carol/i, main: /old kentucky christmas carol/i,
    tip: "Fridays and Saturdays at 6 pm, December 11, 12, 18 and 19, in the mansion at My Old Kentucky Home State Park" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/louisville|jeffersontown|st. matthews|saint matthews|crestwood|la grange|goshen|pewee valley|simpsonville|shelbyville|taylorsville|shepherdsville|mount washington|shively/.test(l)) return "Louisville and its suburbs";
    if (/lexington|nicholasville|georgetown|frankfort|versailles|lawrenceburg|midway|danville/.test(l)) return "Lexington and the Bluegrass";
    if (/elizabethtown|radcliff|fort knox|bardstown|new haven/.test(l)) return "Elizabethtown, Fort Knox and Bardstown";
    if (/bowling green/.test(l)) return "Bowling Green";
    if (/owensboro|henderson|hopkinsville|paducah/.test(l)) return "Western Kentucky";
    return "Louisville and its suburbs"; },
  order: ["Louisville and its suburbs", "Lexington and the Bluegrass", "Elizabethtown, Fort Knox and Bardstown", "Bowling Green", "Western Kentucky"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Kentucky event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: ["/christmas-events/louisville-ky", "/christmas-events/lexington-area-ky", "/christmas-events/bowling-green-area-ky"],
  // Search Console (28 days to Dec 10 2026): Louisville's own weekend pages rank (the guide's 628 impressions, 35 clicks at 8.3,
  // and the old address's 1,011, 23 clicks), so Louisville's events stay on that page, linked in the footer
  wkLeave: { bases: ["/christmas-events/louisville-ky"] },
  hub: "bowling-green-ky", lat: 37.8, lng: -85.7, r: 1, city: "Kentucky", metro: "louisville", state: "/christmas-events/kentucky",
  hood: (pc, area) => area,
  intro: ["Kentucky's Christmas weekends are spread over a long state, and we, Matt and Kelsey, would keep each day to one corner of it: Bowling Green's rink and trees, Elizabethtown's lake lights, a Christmas Carol in Bardstown, or a free festival in Paducah. Louisville, Lexington and Bowling Green keep their own weekend lists, linked at the bottom. Every event here was checked on its host's own page and is laid out by area with times, prices and the forecast.", "This weekend, Paducah's Community Christmas fills Bob's Drive-In from 11 to 7 on Saturday, Hopkinsville's nighttime parade steps off at 5:15, and Orchestra Kentucky plays SKyPAC in Bowling Green. Elizabethtown runs its Holly Jolly shuttle to Santa Friday and Saturday, and Fort Knox serves brunch with Santa on Sunday."],
  stay: {"Louisville and its suburbs": "Elizabethtown, Kentucky", "Lexington and the Bluegrass": "Elizabethtown, Kentucky", "Elizabethtown, Fort Knox and Bardstown": "Elizabethtown, Kentucky", "Bowling Green": "Elizabethtown, Kentucky", "Western Kentucky": "Elizabethtown, Kentucky"},
  stayCity: "Elizabethtown, Kentucky",
  around: "Getting around: Kentucky is a driving state. I-65 runs from Louisville past Elizabethtown to Bowling Green, the Bluegrass Parkway links Elizabethtown, Bardstown and Lexington, and the Western Kentucky Parkway and I-69 reach Owensboro, Hopkinsville and Paducah, which keep Central Time, an hour behind Louisville.",
};
