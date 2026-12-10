// Lexington and the Bluegrass this-weekend page settings (Dec 10 2026; docs/kentucky-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ky/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-KY/lexington-area), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/lexington-area-ky",
  guide: "/kentucky-events/lexington/best-christmas-activities",
  stay22: { lat: "38.0464", lng: "-84.4970", v: "Downtown Lexington", c: "lexington-area-ky-this-weekend-map" },
  short: "Lexington",
  seo: "Lexington",
  inName: "Lexington and the Bluegrass",
  say: "Lexington and the Bluegrass", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in downtown Lexington. The Opera House is a walk away, the Horse Park about fifteen minutes north, and Frankfort and Georgetown each about half an hour.",
    todoH: "More to book with the family nearby",
    todoP: "A Kentucky Christmas weekend often means a drive between towns, so a booked stop or two helps. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Lexington, Kentucky",
    state: "-ky", stateName: "Kentucky",
    links: [["/kentucky-events/lexington/best-christmas-activities/this-weekend", "Christmas events this weekend: Lexington and the Bluegrass", "Saturday and Sunday by area, with times and the forecast"], ["/kentucky-events/louisville/best-christmas-activities", "Christmas events in Louisville", "Our city guide"], ["/kentucky-events/best-christmas-activities", "Christmas events across Kentucky", "Our Kentucky state guide"], ["/blog/christmas-train-ride-kentucky", "Christmas train rides in Kentucky", "The Polar Express at Stearns, the Kentucky Railway Museum in New Haven and the Bluegrass Railroad Museum"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ky/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /southern lights|nutcracker|liberty hall|fayette mall|flannel|lawrenceburg christmas market|hippopotamus|fireside reads|bird count|hootenanny/i,
  guideSkip: /lights under louisville|kentucky kingdom|christmas in the park|christmas parade/i,
  wkLandmark: { name: "Lexington Ballet Nutcracker", re: /nutcracker by lexington ballet/i, main: /nutcracker by lexington ballet/i },
  landmark: { name: "Southern Lights in Lexington", re: /southern lights/i, main: /southern lights/i,
    tip: "Nightly through December 31, closed Christmas Day, 5:30 to 10 pm; $35 a carload" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/lexington/.test(l)) return "Lexington";
    if (/nicholasville|wilmore/.test(l)) return "Nicholasville";
    if (/georgetown/.test(l)) return "Georgetown";
    if (/frankfort|versailles|lawrenceburg|midway/.test(l)) return "Frankfort, Versailles and Lawrenceburg";
    if (/danville|harrodsburg/.test(l)) return "Danville";
    return "Lexington"; },
  order: ["Lexington", "Nicholasville", "Georgetown", "Frankfort, Versailles and Lawrenceburg", "Danville"],
  unit: "area",
  hub: "lexington-ky", lat: 38.1, lng: -84.6, r: 0.35, city: "Lexington and the Bluegrass", metro: "louisville", state: "/christmas-events/kentucky",
  hood: (pc, area) => area,
  intro: ["Around Lexington, December is horse country with the lights on, and for us, Matt and Kelsey, that means one big night at the Kentucky Horse Park and a handful of small outings in the towns around it. Frankfort, Georgetown, Nicholasville and Lawrenceburg each add something of their own. Every event below was checked on its host's own page and is listed by town with times, prices and the forecast.", "Saturday, December 12 is the busy one: Lexington Ballet opens The Nutcracker at the Opera House at 7, Liberty Hall in Frankfort pours its holiday tea at 12:30, and the Lawrenceburg Christmas Market runs 11 to 5. Sunday brings two Nutcracker shows, at 2 and 7, and Southern Lights is on at the Horse Park both nights from 5:30."],
  stay: {"Lexington": "Lexington, Kentucky", "Nicholasville": "Lexington, Kentucky", "Georgetown": "Lexington, Kentucky", "Frankfort, Versailles and Lawrenceburg": "Lexington, Kentucky", "Danville": "Lexington, Kentucky"},
  stayCity: "Lexington, Kentucky",
  around: "Getting around: the Bluegrass is a driving area. New Circle Road rings Lexington, US 27 runs south to Nicholasville, I-75 north to Georgetown, and I-64 and US 60 west to Frankfort and Versailles. The Kentucky Horse Park is off Iron Works Pike just inside I-75, and parking is free at most stops.",
};
