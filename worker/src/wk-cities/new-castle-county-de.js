// Wilmington and New Castle County this-weekend page settings (Dec 10 2026, Delaware pass 2; docs/delaware-regions.md,
// docs/weekend-cities/new-castle-county-de.md). A region guide: its base is a placeholder address that never had a page (the
// region key "new-castle-county" is not a town slug; the D1 move row joins it to the guide by place_id US-DE/new-castle-county),
// so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/new-castle-county-de",
  guide: "/delaware-events/wilmington/best-christmas-activities",
  stay22: { lat: "39.7447", lng: "-75.5484", v: "Downtown Wilmington", c: "new-castle-county-de-this-weekend-map" },
  short: "Wilmington",
  seo: "Wilmington",
  inName: "Wilmington and New Castle County",
  say: "Wilmington and New Castle County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay near the Christina Riverfront, a short drive from Winterthur, Hagley and Nemours and right on the Riverbright lights. Odessa and Townsend are about half an hour south.",
    todoH: "More to book with the family nearby",
    todoP: "The Brandywine Valley fills a winter day with gardens, museums and history between the holiday tours. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Wilmington, Delaware",
    state: "-de", stateName: "Delaware",
    links: [["/delaware-events/wilmington/best-christmas-activities/this-weekend", "Christmas events this weekend: Wilmington and New Castle County", "Saturday and Sunday by area, with times and the forecast"],
      ["/delaware-events/wilmington/best-christmas-activities", "Christmas events in Wilmington and New Castle County", "Our region guide, every event we checked"],
      ["/delaware-events/best-christmas-activities", "Christmas events across Delaware", "Our Delaware page, with Dover and Kent County"],
      ["/blog/christmas-train-ride-delaware", "Christmas train rides in Delaware", "The Wilmington and Western's Santa and lights trains"],
      ["/pennsylvania-events/philadelphia-suburbs/best-christmas-activities", "Christmas events in the Philadelphia suburbs", "Our region guide, just over the line"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/de/reg_ncc.py. The guide leads with Yuletide at
  // Winterthur, the weekend page with Noel at Nemours; the Santa trains and past parades keep their own pages (guideSkip).
  demand: /yuletide|nemours|hagley|riverbright|holiday nights|zoo lights|old new castle|nutcracker|winterfest|colonial revival|brunch with santa/i,
  guideSkip: /santa claus express|santa claus special|holiday lights express|jaycees|light up middletown|twinklefest|parade/i,
  wkLandmark: { name: "Noël at Nemours", re: /nemours/i, main: /nemours/i },
  landmark: { name: "Winterthur Yuletide", re: /yuletide/i, main: /yuletide/i,
    tip: "Tuesday to Sunday to January 3, 10 am to 5 pm, with Holiday Nights until 8 pm on Fridays and Saturdays to December 19" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/middletown|odessa|townsend|delaware city/.test(l)) return "Middletown, Odessa and Townsend";
    if (/winterthur|greenville|hockessin|yorklyn|centreville/.test(l)) return "The Brandywine Valley";
    if (/newark|new castle|bear|glasgow/.test(l)) return "Newark and New Castle";
    return "Wilmington"; },
  order: ["Wilmington", "The Brandywine Valley", "Newark and New Castle", "Middletown, Odessa and Townsend"],
  unit: "area",
  hub: "wilmington-de", lat: 39.65, lng: -75.6, r: 0.4, city: "Wilmington", metro: "wilmington", state: "/christmas-events/delaware",
  hood: (pc, area) => area,
  intro: ["Northern Delaware's Christmas weekends are built around three du Pont houses on the Brandywine, the lights on the Christina Riverwalk and an old railroad out of Greenbank, and Matt and Kelsey sorted this one the way we would plan it for our own kids: one estate a day, a train or the riverwalk after dark. Every event was checked on its host's page and comes with times, prices and the forecast.",
    "Saturday, A Day in Old New Castle fills the old town with house tours, carolers and Santa, Newark's Winterfest market runs 11 to 4 at Old Paper Mill Road Park, and Winterthur stays open late for Holiday Nights. First State Ballet's Nutcracker plays the Grand both days, Nemours and Hagley are open Saturday and Sunday, and the Townsend zoo lights are on Friday and Saturday nights."],
  stay: { "Wilmington": "Downtown Wilmington, Wilmington", "The Brandywine Valley": "Wilmington, Delaware", "Newark and New Castle": "Newark, Delaware", "Middletown, Odessa and Townsend": "Middletown, Delaware" },
  stayCity: "Wilmington, Delaware",
  around: "Getting around: a car makes this easy. Winterthur, Hagley and Nemours are 10 to 15 minutes north of downtown along the Brandywine, Greenbank Station is just west of the city, Newark and New Castle are 15 to 20 minutes south on I-95 and DE 9, and Odessa and Townsend are about half an hour south on DE 1.",
};
