// Monterey Bay and Santa Cruz this-weekend page settings (Dec 9 2026; docs/california-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ca/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CA/monterey-bay), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/monterey-bay-ca",
  guide: "/california-events/monterey-bay/best-christmas-activities",
  stay22: { lat: "36.6002", lng: "-121.8947", v: "Monterey", c: "monterey-bay-ca-this-weekend-map" },
  short: "Monterey",
  seo: "Monterey",
  inName: "Monterey Bay and Santa Cruz",
  say: "Monterey Bay and Santa Cruz", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Monterey, near the wharf. From there Pacific Grove and Carmel are a short drive and Santa Cruz is about an hour up Highway 1.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Monterey, California",
    state: "-ca", stateName: "California",
    links: [["/california-events/monterey-bay/best-christmas-activities/this-weekend", "Christmas events this weekend: Monterey Bay and Santa Cruz", "Saturday and Sunday by area, with times and the forecast"], ["/california-events/san-jose/best-christmas-activities", "Christmas events in San Jose", "Our city guide"], ["/california-events/east-bay/best-christmas-activities", "Christmas events in Oakland, Berkeley and the East Bay", "Our region guide"], ["/california-events/tri-valley/best-christmas-activities", "Christmas events in Walnut Creek, Concord and the Tri-Valley", "Our region guide"], ["/blog/christmas-train-ride-california", "Christmas train rides in California", "The Train of Lights in Niles Canyon, Santa Cruz and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ca/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /wonderfest|skating by the bay|adobes|wharf|candy cane lane|nutcracker|toy trains|sparky|first night|asilomar/i,
  guideSkip: /salinas parade of lights|polar express|holiday lights train/i,
  wkLandmark: { name: "Christmas on the Wharf", re: /christmas on the wharf/i, main: /christmas on the wharf/i },
  landmark: { name: "Winter Wonderfest", re: /winter wonderfest/i, main: /winter wonderfest/i,
    tip: "Select nights through December 27, 5 to 9 pm; adults $27.50 in advance" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/monterey|pacific grove|carmel|pebble beach|seaside|marina/.test(l)) return "Monterey, Pacific Grove and Carmel";
    if (/salinas/.test(l)) return "Salinas";
    if (/santa cruz|aptos|capitola|scotts valley/.test(l)) return "Santa Cruz and Aptos";
    if (/watsonville|gilroy|morgan hill|hollister/.test(l)) return "Watsonville to Gilroy";
    return "Monterey, Pacific Grove and Carmel"; },
  order: ["Monterey, Pacific Grove and Carmel", "Salinas", "Santa Cruz and Aptos", "Watsonville to Gilroy"],
  unit: "area",
  hub: "monterey-ca", lat: 36.75, lng: -121.85, r: 0.35, city: "Monterey Bay and Santa Cruz", metro: "monterey", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Monterey Bay and Santa Cruz, from Santa Cruz and Aptos around the bay to Monterey, Pacific Grove and Carmel, with Salinas, Watsonville and Gilroy inland. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is a wharf day: Winter on the Wharf in Santa Cruz from 2 to 5 pm, then Christmas on the Wharf in Monterey, both free. For two of you, Christmas in the Adobes on December 11 and 12 is the easy pick. With the kids we would skate at Ice Skating by the Bay."],
  stay: {"Monterey, Pacific Grove and Carmel": "Monterey, California", "Salinas": "Monterey, California", "Santa Cruz and Aptos": "Monterey, California", "Watsonville to Gilroy": "Monterey, California"},
  stayCity: "Monterey, California",
  around: "Getting around: the bay is a driving area. Highway 1 links Santa Cruz, Aptos, Watsonville and Monterey, and the 101 runs inland through Gilroy and Salinas.",
};
