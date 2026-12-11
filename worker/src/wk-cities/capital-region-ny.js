// Albany and the Capital Region this-weekend page settings (Dec 10 2026, New York pass 3; docs/new-york-regions.md,
// docs/weekend-cities/capital-region-ny.md). A region guide: its base is a placeholder address that never had a page (the region
// key "capital-region" is not a town slug; the D1 move row joins it to the guide by place_id US-NY/capital-region), so the weekend
// machinery works as for every other guide.
const zip = (pc) => String(pc || "").slice(0, 5);
export default {
  base: "/christmas-events/capital-region-ny",
  guide: "/new-york-events/albany/best-christmas-activities",
  stay22: { lat: "42.6526", lng: "-73.7562", v: "Downtown Albany", c: "capital-region-ny-this-weekend-map" },
  short: "Albany",
  seo: "Albany",
  inName: "Albany and the Capital Region",
  say: "Albany and the Capital Region", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay in Saratoga Springs for a weekend of Nutcrackers and the library, or downtown Albany for the Palace Theatre; Schenectady's Festival of Trees is about 25 minutes from either.",
    todoH: "More to book with the family nearby",
    todoP: "The Capital Region keeps its museums and historic sites open through the holidays, good for the short daylight hours. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Albany, New York",
    state: "-ny", stateName: "New York",
    links: [["/new-york-events/albany/best-christmas-activities/this-weekend", "Christmas events this weekend: Albany and the Capital Region", "Saturday and Sunday by area, with times and the forecast"],
      ["/new-york-events/albany/best-christmas-activities", "Christmas events in Albany and the Capital Region", "Our region guide, every event we checked"],
      ["/new-york-events/best-christmas-activities", "Christmas events across New York State", "Our upstate page, with Rochester, Utica and Binghamton"],
      ["/new-york-events/westchester-hudson-valley/best-christmas-activities", "Christmas events in Westchester and the Hudson Valley", "Our region guide down the river"],
      ["/blog/christmas-train-ride-new-york", "Christmas train rides in New York", "The Candy Cane Express from Saratoga Springs and more"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ny/reg_cap.py. The guide leads with the Festival
  // of Trees, the weekend page with A Very Fairy Christmas Village; past parades, tree lightings and the trains stay out (guideSkip).
  demand: /festival of trees|fairy christmas village|nutcracker|muppet|stringwynde|senior chorus|mouse a cookie|winter crafts/i,
  guideSkip: /parade|tree lighting|candy cane express|polar express/i,
  wkLandmark: { name: "A Very Fairy Christmas Village", re: /fairy christmas village/i, main: /fairy christmas village/i },
  landmark: { name: "Schenectady Festival of Trees", re: /festival of trees/i, main: /festival of trees/i,
    tip: "Daily to December 27, 10 am to 4:30 pm, at the Schenectady County Historical Society; closed December 24 and 25" },
  areas: (pc, loc) => { const z = zip(pc), l = String(loc || "").toLowerCase();
    if (/saratoga|clifton park|ballston|queensbury|glens falls/.test(l) || ["12866", "12065", "12020", "12804"].includes(z)) return "Saratoga Springs and Clifton Park";
    if (/schenectady|rotterdam|niskayuna/.test(l)) return "Schenectady";
    return "Albany and Altamont"; },
  order: ["Albany and Altamont", "Schenectady", "Saratoga Springs and Clifton Park"],
  unit: "area",
  hub: "albany-ny", lat: 42.8, lng: -73.85, r: 0.5, city: "Albany", metro: "albany", state: "/christmas-events/new-york",
  hood: (pc, area) => area,
  intro: ["The Capital Region keeps its Christmas close and mostly indoors: a historical society full of decorated firs, a fairground village with Santa, a Nutcracker for small listeners and a long list of library afternoons. We, Matt and Kelsey, laid this weekend out by town, Albany first, then Schenectady and Saratoga Springs, with every event checked on its host's page and the start times, prices and forecast beside it.",
    "Saturday, the Festival of Trees opens at 10 in Schenectady, and A Very Fairy Christmas Village runs 2 to 8 at the Altamont Fairgrounds, free to get in, with Santa and cider donuts. Sunday, the Saratoga Springs Youth Ballet dances The Nutcracker Suite at the library at 1, with sign-up online, and the Clifton Park Senior Chorus sings free at its library at 2."],
  stay: { "Albany and Altamont": "Downtown Albany, Albany", "Schenectady": "Schenectady, New York", "Saratoga Springs and Clifton Park": "Saratoga Springs, New York" },
  stayCity: "Albany, New York",
  around: "Getting around: you need a car. Schenectady is about 25 minutes from downtown Albany on I-890, Clifton Park is halfway up the Northway (I-87), Saratoga Springs is about 40 minutes north, and the Altamont Fairgrounds are about 30 minutes west of Albany.",
};
