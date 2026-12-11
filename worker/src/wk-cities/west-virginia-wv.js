// West Virginia this-weekend page settings (Dec 10 2026; docs/west-virginia-regions.md, docs/state-autopilot.md).
// Written by tools/regions/wv/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-WV/west-virginia), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/west-virginia-wv",
  guide: "/west-virginia-events/best-christmas-activities",
  stay22: { lat: "38.3498", lng: "-81.6326", v: "Charleston, West Virginia", c: "west-virginia-wv-this-weekend-map" },
  short: "West Virginia",
  seo: "West Virginia",
  inName: "West Virginia",
  say: "West Virginia", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would base ourselves in Charleston for the Clay Center and the St. Albans lights, or book a night in Wheeling to see Oglebay after dark without the drive home.",
    todoH: "More to book with the family nearby",
    todoP: "The light shows in West Virginia start at dusk, so a weekend here has daylight to fill first. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "West Virginia",
    state: "-wv", stateName: "West Virginia",
    links: [["/west-virginia-events/best-christmas-activities/this-weekend", "Christmas events this weekend: West Virginia", "Saturday and Sunday by area, with times and the forecast"], ["/west-virginia-events/best-christmas-activities", "Christmas events across West Virginia", "Our West Virginia state guide"], ["/blog/christmas-train-ride-west-virginia", "Christmas train rides in West Virginia", "The North Pole Express from Romney, Christmas at Cass and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/wv/reg_wv.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /oglebay|st\.? albans|nutcracker|cirque dreams|christmas express|santa saturday|santa house|wonderlabs|hurricane christmas parade/i,
  guideSkip: /polar express|north pole express|christmas at cass|charleston christmas parade/i,
  wkLandmark: { name: "St. Albans Festival of Lights", re: /st\.? albans festival of lights/i, main: /st\.? albans festival of lights/i },
  landmark: { name: "Oglebay Festival of Lights", re: /oglebay/i, main: /oglebay/i,
    tip: "Nightly to January 3, dusk to midnight; Oglebay says Monday to Wednesday and arriving between 5 and 6 pm mean the shortest line of cars" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/charleston|st\.? albans|saint albans|hurricane|belle|south charleston|dunbar|nitro|cross lanes|huntington/.test(l)) return "Kanawha Valley";
    if (/wheeling|oglebay|moundsville|weirton|wellsburg|triadelphia/.test(l)) return "Northern Panhandle";
    if (/princeton|bluefield|beckley|lewisburg|athens/.test(l)) return "Southern West Virginia";
    if (/martinsburg|shepherdstown|harpers ferry|charles town|romney|berkeley springs/.test(l)) return "Eastern Panhandle";
    return "Kanawha Valley"; },
  order: ["Kanawha Valley", "Northern Panhandle", "Southern West Virginia", "Eastern Panhandle"],
  unit: "area",
  hub: "charleston-wv", lat: 38.6, lng: -80.6, r: 1, city: "West Virginia", metro: "charleston", state: "/west-virginia-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["West Virginia's December plays out in its river valleys, so we, Matt and Kelsey, would pick one valley for a weekend rather than try the whole state: the Kanawha around Charleston and St. Albans, or Wheeling and Oglebay up the Ohio. Every event here was checked on its host's own page and is listed by area with times and prices.", "This weekend, the Clay Center has Santa on Saturday at noon and The Nutcracker with the symphony on Friday and Saturday, Hurricane holds its Christmas parade Saturday at noon, and Princeton's railroad museum runs its Christmas Express on Saturday morning. The St. Albans lights and Oglebay's Festival of Lights are on both nights."],
  stay: {"Kanawha Valley": "Charleston, West Virginia", "Northern Panhandle": "Wheeling, West Virginia", "Southern West Virginia": "Princeton, West Virginia", "Eastern Panhandle": "Martinsburg, West Virginia"},
  stayCity: "Charleston, West Virginia",
  around: "Getting around: West Virginia is a driving state. I-64 links Huntington, Hurricane, St. Albans and Charleston, I-77 runs south to Princeton, and I-70 crosses the Northern Panhandle at Wheeling. Mountain roads can ice over quickly in December, so check the forecast before a long drive.",
};
