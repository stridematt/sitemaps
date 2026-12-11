// New York State this-weekend page settings (Dec 10 2026, New York pass 2; docs/new-york-regions.md, docs/state-autopilot.md).
// A state guide: its base is a placeholder address that never had a page (the D1 move row joins it to the guide by place_id
// US-NY/new-york-state; "new-york-ny" is New York City's own base, so the state key is "new-york-state"). The guide holds
// Rochester, Utica, Binghamton (the Capital Region has its own guide since pass 3, Dec 10 2026) and the rest of upstate outside the Syracuse and Buffalo city
// guides, plus the biggest events of every other New York guide.
const zip3 = (pc) => String(pc || "").slice(0, 3);
export default {
  base: "/christmas-events/new-york-state-ny",
  guide: "/new-york-events/best-christmas-activities",
  stay22: { lat: "43.1009", lng: "-75.2327", v: "Utica, New York", c: "new-york-state-ny-this-weekend-map" },
  short: "New York State",
  seo: "New York State",
  inName: "New York State",
  say: "New York State", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick one city and stay put, because upstate New York is a lot of driving between them. Utica sits in the middle on the Thruway, Rochester is the base for the west, and Albany or Saratoga Springs for the Capital Region.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the evening events. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Rochester, New York",
    state: "-ny", stateName: "New York",
    links: [["/new-york-events/best-christmas-activities/this-weekend", "Christmas events this weekend: New York State", "Saturday and Sunday by area, with times and the forecast"],
      ["/new-york-events/new-york-city/best-christmas-activities", "Christmas events in New York City", "Our Manhattan guide, from Rockefeller Center to Bryant Park"],
      ["/new-york-events/nyc-boroughs/best-christmas-activities", "Christmas events in Brooklyn, Queens, the Bronx and Staten Island", "Our region guide for the four boroughs"],
      ["/new-york-events/long-island/best-christmas-activities", "Christmas events on Long Island", "Our region guide, from Jones Beach to Greenport"],
      ["/new-york-events/westchester-hudson-valley/best-christmas-activities", "Christmas events in Westchester and the Hudson Valley", "Our region guide, with Tarrytown and LEGOLAND"],
      ["/new-york-events/syracuse/best-christmas-activities", "Christmas events in Syracuse", "Our Syracuse city guide, with Liverpool, Manlius and Auburn"],
      ["/new-york-events/buffalo/best-christmas-activities", "Christmas events in Buffalo", "Our Buffalo city guide, with Cheektowaga, Lockport and Niagara Falls"],
      ["/new-york-events/albany/best-christmas-activities", "Christmas events in Albany and the Capital Region", "Our region guide, with Schenectady and Saratoga Springs"],
      ["/blog/christmas-train-ride-new-york", "Christmas train rides in New York", "The Polar Express in Utica, the Candy Cane Express and more"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ny/reg_nys.py. Upstate searches are the Utica
  // Polar Express (its event and ride pages keep it), past parades and tree lightings, and the Broome County Festival of Lights (its
  // page ranks with clicks). The guide leads with Bright Nights at the Utica Zoo, the weekend page with the Christmas Village at Cider
  // Mill; the other guides' own leads stay out of the description (guideSkip).
  demand: /bright nights|christmas story|festival of trees|cider mill|nutcracker|winter wonderland|story time with santa|santa/i,
  guideSkip: /festival of lights|polar express|magic of lights|bronx zoo|bricktacular|lights on the lake|poinsettias|gingerbread gallery|parade|tree lighting|festival of trees|nutcracker notes|fairy christmas village/i,
  wkLandmark: { name: "Christmas Village at Cider Mill", re: /christmas village at cider mill/i, main: /christmas village at cider mill/i },
  landmark: { name: "Utica Zoo Bright Nights", re: /bright nights/i, main: /bright nights/i,
    tip: "Thursday to Saturday evenings through December 19, 5 to 8 pm; tickets cost less online" },
  areas: (pc, loc) => { const z = zip3(pc), l = String(loc || "").toLowerCase();
    if (/rochester|henrietta|chili|irondequoit/.test(l) || (z >= "144" && z <= "146")) return "Rochester";
    if (/albany|altamont|clifton park|saratoga|schenectady|troy|rotterdam/.test(l) || (z >= "120" && z <= "129")) return "Albany and the Hudson Valley";
    if (/utica|rome|new hartford|morrisville/.test(l) || (z >= "133" && z <= "135")) return "Utica and the Mohawk Valley";
    if (/binghamton|endicott|vestal|ithaca|elmira|jamestown/.test(l) || (z >= "136" && z <= "139") || (z >= "147" && z <= "149")) return "Binghamton and the Southern Tier";
    if (/syracuse|liverpool|baldwinsville|fayetteville|manlius|auburn|oswego/.test(l) || (z >= "130" && z <= "132")) return "Syracuse";
    if (/buffalo|cheektowaga|lancaster|orchard park|hamburg|lockport|niagara|lackawanna|west seneca/.test(l) || (z >= "140" && z <= "143")) return "Buffalo";
    return "New York City and Nearby"; },
  order: ["Rochester", "Albany and the Hudson Valley", "Utica and the Mohawk Valley", "Binghamton and the Southern Tier", "Syracuse", "Buffalo", "New York City and Nearby"],
  unit: "area",
  // The state weekend page counts every New York event this weekend, so it takes in the cards of the state's six other guides
  // (serveWeekend, wkPoolMerge); an event on two guides is kept once. The 50 biggest events this weekend, then links to every
  // guide's own weekend page.
  poolTop: 50,
  pool: ["/christmas-events/new-york-ny", "/christmas-events/nyc-boroughs-ny", "/christmas-events/long-island-ny", "/christmas-events/westchester-hudson-valley-ny",
    "/christmas-events/syracuse-ny", "/christmas-events/buffalo-ny", "/christmas-events/capital-region-ny"],
  // The New York City and Buffalo weekend pages rank on their own (Search Console, 28 days: New York City 1,008 impressions and 51
  // clicks at 8.7, Buffalo 406 and 14 at 8.9), so this page leaves their events, and its own reused Buffalo card, to them.
  wkLeave: { bases: ["/christmas-events/new-york-ny", "/christmas-events/buffalo-ny"], ids: /^ev-buffalo-/ },
  hub: "rochester-ny", lat: 42.75, lng: -75.5, r: 1, city: "New York State", metro: "new-york-city", state: "/christmas-events/new-york",
  hood: (pc, area) => area,
  intro: ["Upstate New York in December is six or seven small cities a couple of hours apart, each with its own evening out, and this weekend page from Matt and Kelsey lines them up: Rochester first, then Utica, Binghamton and Endicott, then the biggest events from our New York City, Long Island, Hudson Valley, Syracuse and Albany guides. We checked each event on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
    "In the Southern Tier this Saturday, the Cider Mill's Christmas Village in Endicott has its Christmas Carol weekend, the Endicott Performing Arts Center plays The Nutcracker, and the Binghamton Philharmonic screens The Snowman at the Forum. Rochester has Story Time With Santa and free crafts at Roc Holiday Village, the Utica Zoo opens for Bright Nights at 5, and our Albany guide has the Capital Region's own weekend page."],
  stay: { "Rochester": "Rochester, New York", "Albany and the Hudson Valley": "Saratoga Springs, New York", "Utica and the Mohawk Valley": "Utica, New York",
    "Binghamton and the Southern Tier": "Binghamton, New York", "Syracuse": "Syracuse, New York", "Buffalo": "Buffalo, New York", "New York City and Nearby": "New York City, New York" },
  stayCity: "Utica, New York",
  around: "Getting around: upstate New York is a driving state. The Thruway (I-90) links Buffalo, Rochester, Syracuse, Utica and Albany, I-81 runs from Syracuse down to Binghamton, and I-86 crosses the Southern Tier through Elmira.",
};
