// Pasadena and the San Gabriel Valley this-weekend page settings (Dec 9 2026; docs/california-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ca/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CA/san-gabriel-valley), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/san-gabriel-valley-ca",
  guide: "/california-events/san-gabriel-valley/best-christmas-activities",
  stay22: { lat: "34.1478", lng: "-118.1445", v: "Pasadena", c: "san-gabriel-valley-ca-this-weekend-map" },
  short: "Pasadena",
  seo: "Pasadena",
  inName: "Pasadena and the San Gabriel Valley",
  say: "Pasadena and the San Gabriel Valley", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Pasadena, near One Colorado. From there Glendale is a short drive west and Claremont is out the 210.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Pasadena, California",
    state: "-ca", stateName: "California",
    links: [["/california-events/san-gabriel-valley/best-christmas-activities/this-weekend", "Christmas events this weekend: Pasadena and the San Gabriel Valley", "Saturday and Sunday by area, with times and the forecast"], ["/california-events/los-angeles/best-christmas-activities", "Christmas events in Los Angeles", "Our city guide"], ["/california-events/orange-county/best-christmas-activities", "Christmas events in Orange County", "Our region guide"], ["/california-events/long-beach/best-christmas-activities", "Christmas events in Long Beach and the South Bay", "Our region guide"], ["/california-events/inland-empire/best-christmas-activities", "Christmas events in Rancho Cucamonga and the Inland Empire", "Our region guide"], ["/california-events/north-county-san-diego/best-christmas-activities", "Christmas events in North County San Diego", "Our region guide"], ["/blog/christmas-train-ride-california", "Christmas train rides in California", "The Polar Express in Perris, Irvine Park Railroad and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ca/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /luminaria|pomona|dickens|nutcracker|living nativity|crescendo|one colorado/i,
  guideSkip: /pasadena christmas parade|glendale glitters|montrose|san gabriel tree lighting/i,
  wkLandmark: { name: "Pomona Holiday Parade", re: /downtown pomona holiday parade/i, main: /downtown pomona holiday parade/i },
  landmark: { name: "Claremont Luminaria Nights", re: /luminaria nights/i, main: /luminaria nights/i,
    tip: "$23 for adults, on Friday and Saturday evenings through December 19" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/pasadena|glendale|arcadia|monterey park|la canada/.test(l)) return "Pasadena, Glendale and Arcadia";
    if (/claremont|la verne|pomona|covina|la puente/.test(l)) return "Claremont, La Verne and Pomona";
    return "Pasadena, Glendale and Arcadia"; },
  order: ["Pasadena, Glendale and Arcadia", "Claremont, La Verne and Pomona"],
  unit: "area",
  hub: "pasadena-ca", lat: 34.1, lng: -117.95, r: 0.25, city: "Pasadena and the San Gabriel Valley", metro: "los-angeles", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Pasadena and the San Gabriel Valley, from Pasadena, Glendale and Arcadia out to Claremont, La Verne and Pomona. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Pomona's free holiday parade on Saturday, December 12 is the big one, with the plaza open from 3 pm. For two of you, Luminaria Nights in Claremont is the easy pick. With the kids we would go to Santa's snacks and stories at One Colorado in Pasadena."],
  stay: {"Pasadena, Glendale and Arcadia": "Pasadena, California", "Claremont, La Verne and Pomona": "Pasadena, California"},
  stayCity: "Pasadena, California",
  around: "Getting around: the valley is a driving area. The 210 runs from Pasadena to Claremont, and Metro's A Line links Pasadena with downtown Los Angeles.",
};
