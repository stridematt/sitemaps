// Boise and the Treasure Valley this-weekend page settings (Dec 10 2026, Idaho pass 2; docs/idaho-regions.md,
// docs/weekend-cities/treasure-valley-id.md). A region guide: its base is a placeholder address that never had a page (the region
// key "treasure-valley" is not a town slug; the D1 move row joins it to the guide by place_id US-ID/treasure-valley), so the
// weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/treasure-valley-id",
  guide: "/idaho-events/boise/best-christmas-activities",
  stay22: { lat: "43.6150", lng: "-116.2023", v: "Downtown Boise", c: "treasure-valley-id-this-weekend-map" },
  short: "Boise",
  seo: "Boise",
  inName: "Boise and the Treasure Valley",
  say: "Boise and the Treasure Valley", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay downtown, a few blocks from the Grove Plaza and about ten minutes from the Idaho Botanical Garden. Meridian and Nampa are an easy drive west on I-84 for the daytime plans.",
    todoH: "More to book with the family nearby",
    todoP: "Boise winter days are short and often clear, which leaves an afternoon free before the garden lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Boise, Idaho",
    state: "-id", stateName: "Idaho",
    links: [["/idaho-events/boise/best-christmas-activities/this-weekend", "Christmas events this weekend: Boise and the Treasure Valley", "Saturday and Sunday by area, with times and the forecast"],
      ["/idaho-events/boise/best-christmas-activities", "Christmas events in Boise and the Treasure Valley", "Our region guide, with Meridian, Nampa, Caldwell and Kuna"],
      ["/idaho-events/best-christmas-activities", "Christmas events across Idaho", "Our Idaho page, with Coeur d'Alene, Pocatello and Idaho Falls"],
      ["/blog/christmas-train-ride-idaho", "Christmas train rides in Idaho", "Santa trains in and near Idaho, with dates and prices"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/id/reg_tv.py. The guide leads with Winter
  // Garden aGlow, the weekend page with Holidays on the Grove; names our own event pages already win stay out (guideSkip).
  demand: /winter garden aglow|holidays on the grove|ice ribbon|nutcracker|winterland|reindeer games|reindeer dash|mannheim|christmas at the library|gem drop/i,
  guideSkip: /village at meridian|village rink|festival of trees|parade|tree lighting/i,
  wkLandmark: { name: "Holidays on the Grove", re: /holidays on the grove/i, main: /holidays on the grove/i },
  landmark: { name: "Winter Garden aGlow in Boise", re: /winter garden aglow/i, main: /winter garden aglow/i,
    tip: "Timed evening tickets at the Idaho Botanical Garden, $20 for adults and $16 for youth, less on discount days; children under 3 are free" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/nampa|caldwell/.test(l)) return "Nampa and Caldwell";
    if (/meridian|kuna|eagle|star/.test(l)) return "Meridian, Kuna and Eagle";
    return "Boise"; },
  order: ["Boise", "Meridian, Kuna and Eagle", "Nampa and Caldwell"],
  unit: "area",
  hub: "boise-id", lat: 43.6, lng: -116.35, r: 0.4, city: "Boise", metro: "boise", state: "/christmas-events/idaho",
  hood: (pc, area) => area,
  intro: ["A Treasure Valley Christmas weekend is mostly about where you park: downtown Boise for the Grove Plaza and the botanical garden, then out along I-84 to Meridian, Nampa and Caldwell for the daytime things. We, Matt and Kelsey, put this weekend together the way we plan our own, Boise first and the west valley after, each event checked on its host's page with start times, prices and the forecast.",
    "Friday has Candy Canes with the Mayor in the Kuna City Council Chambers from 4 to 6 and the Grove Plaza open downtown until 8. Saturday is the free Children's Winterland Festival in Meridian from 10 to 2, Santa at the Nampa library from noon, and Santa on the Grove from 5. Winter Garden aGlow is open all three nights, and Mannheim Steamroller plays the Ford Idaho Center on Sunday at 7."],
  stay: { "Boise": "Downtown Boise, Boise", "Meridian, Kuna and Eagle": "Meridian, Idaho", "Nampa and Caldwell": "Nampa, Idaho" },
  stayCity: "Boise, Idaho",
  around: "Getting around: the valley is a driving weekend on I-84. The Idaho Botanical Garden is about ten minutes east of downtown Boise, Meridian is about 20 minutes west, and Nampa and Caldwell are 30 to 40 minutes out; the Ford Idaho Center sits on the Nampa side of the interstate.",
};
