// Glendale, Peoria and the West Valley this-weekend page settings (Dec 10 2026; docs/arizona-regions.md, docs/state-autopilot.md).
// Written by tools/regions/az/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-AZ/west-valley), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/west-valley-az",
  guide: "/arizona-events/west-valley/best-christmas-activities",
  stay22: { lat: "33.5387", lng: "-112.1860", v: "Glendale, West Valley", c: "west-valley-az-this-weekend-map" },
  short: "Glendale",
  seo: "Glendale",
  // Dec 10 2026 (Search Console, 28 days): "goodyear christmas events" 43 impressions at position 5.4 on the old Goodyear
  // town page, against 7 for "glendale christmas events" (position 9.8), so the season title names Goodyear first; the
  // weekend page keeps "Glendale" (seo) so the two titles don't share a head term
  guideName: "Goodyear and Glendale",
  inName: "Glendale, Peoria and the West Valley",
  say: "Glendale, Peoria and the West Valley", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base near Westgate in Glendale. Peoria is just north, Goodyear and Litchfield Park are 20 minutes southwest, and Wickenburg is an hour up Grand Avenue.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in the desert has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Glendale, Arizona",
    state: "-az", stateName: "Arizona",
    links: [["/arizona-events/west-valley/best-christmas-activities/this-weekend", "Christmas events this weekend: Glendale, Peoria and the West Valley", "Saturday and Sunday by area, with times and the forecast"], ["/arizona-events/phoenix/best-christmas-activities", "Christmas events in Phoenix", "Our city guide"], ["/arizona-events/east-valley/best-christmas-activities", "Christmas events in Chandler, Gilbert and the East Valley", "Our region guide"], ["/arizona-events/best-christmas-activities", "Christmas events across Arizona", "Our Arizona state guide"], ["/blog/christmas-train-ride-arizona", "Christmas train rides in Arizona", "The Polar Express in Williams, the Verde Canyon Railroad and the Mesa Santa Express"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/az/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /peoria holiday festival|glow on monroe|christmas in the park|the rinq|candy cane lane|glendale glitters|nice list|wickenburg|christmas carol|avondazzle|lights on legend/i,
  guideSkip: /desert lights|desert farm lights|true star|world of illumination|candy rush|maricopa live steamers|surprise party/i,
  wkLandmark: { name: "Glow on Monroe in Buckeye", re: /glow on monroe/i, main: /glow on monroe/i },
  landmark: { name: "Peoria Holiday Festival", re: /peoria holiday festival/i, main: /peoria holiday festival/i,
    tip: "Free, Saturday, December 12, 5 to 9 pm in downtown Peoria; Santa arrives at 6:15 and the tree lights at 7:20" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/glendale|peoria|phoenix/.test(l)) return "Glendale and Peoria";
    if (/surprise|el mirage|wickenburg/.test(l)) return "Surprise and Wickenburg";
    if (/goodyear|avondale|litchfield park/.test(l)) return "Goodyear, Avondale and Litchfield Park";
    if (/buckeye/.test(l)) return "Buckeye";
    return "Glendale and Peoria"; },
  order: ["Glendale and Peoria", "Surprise and Wickenburg", "Goodyear, Avondale and Litchfield Park", "Buckeye"],
  unit: "area",
  hub: "glendale-az", lat: 33.55, lng: -112.3, r: 0.35, city: "Glendale, Peoria and the West Valley", metro: "phoenix", state: "/arizona-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["West of Phoenix, nearly every town holds its own parade on the same Saturday, and for us, Matt and Kelsey, that makes the West Valley the easiest place in Arizona to find a free Christmas morning close to home. Glendale, Peoria, Litchfield Park and Buckeye all march on December 12. Every event below was checked on its host's own page and is laid out by area with start times, prices and the forecast.", "On Saturday, December 12, Litchfield Park's Christmas in the Park parade steps off at 10 am, Santa reaches downtown Peoria at 6:15 pm for the 7:20 tree lighting, and Buckeye's Glow on Monroe parade starts at 6:30. Candy Cane Lane fills the Peoria Sports Complex on Friday and Saturday nights, and Goodyear's Rinq is free skating all weekend."],
  stay: {"Glendale and Peoria": "Glendale, Arizona", "Surprise and Wickenburg": "Glendale, Arizona", "Goodyear, Avondale and Litchfield Park": "Glendale, Arizona", "Buckeye": "Glendale, Arizona"},
  stayCity: "Glendale, Arizona",
  around: "Getting around: the West Valley is a driving area. The Loop 101 links Glendale and Peoria, Grand Avenue runs northwest to Surprise and on to Wickenburg, and I-10 heads west through Avondale and Goodyear to Buckeye.",
};
