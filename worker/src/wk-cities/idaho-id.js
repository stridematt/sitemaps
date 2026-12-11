// Idaho this-weekend page settings (Dec 10 2026; docs/idaho-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ut/mk_wk.py, edited by hand in Idaho pass 2 (Dec 10 2026). A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-ID/idaho), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/idaho-id",
  guide: "/idaho-events/best-christmas-activities",
  stay22: { lat: "43.6150", lng: "-116.2023", v: "Boise, Idaho", c: "idaho-id-this-weekend-map" },
  short: "Idaho",
  seo: "Idaho",
  inName: "Idaho",
  say: "Idaho", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in the corner of the state we are visiting: downtown Boise for the Treasure Valley, the Coeur d'Alene lakefront for the cruises, or Pocatello for Lava Hot Springs and Idaho Falls.",
    todoH: "More to book with the family nearby",
    todoP: "An Idaho Christmas weekend leaves short winter days to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Boise, Idaho",
    state: "-id", stateName: "Idaho",
    links: [["/idaho-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Idaho", "Saturday and Sunday by area, with times and the forecast"], ["/idaho-events/best-christmas-activities", "Christmas events across Idaho", "Our Idaho state guide, every event we checked"], ["/idaho-events/boise/best-christmas-activities", "Christmas events in Boise and the Treasure Valley", "Our region guide, with Meridian, Nampa, Caldwell and Kuna"], ["/blog/christmas-train-ride-idaho", "Christmas train rides in Idaho", "Santa trains in and near Idaho, with dates and prices"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ut/reg_ut.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  // Pass 2 (Dec 10 2026): Winter Garden aGlow and Holidays on the Grove lead the new Boise and Treasure Valley guide, so this
  // page leads with the Coeur d'Alene North Pole cruise and its weekend page with White Christmas at the Palace Theatre.
  demand: /north pole|lava lights|swim with santa|wild workshop|white christmas|night in bethlehem|stockings for wildlife|breakfast with santa|joy to the world/i,
  guideSkip: /village at meridian|village rink|festival of trees|parade|winter garden aglow|holidays on the grove|ice ribbon|nutcracker/i,
  wkLandmark: { name: "White Christmas", re: /white christmas at the palace/i, main: /white christmas at the palace/i },
  landmark: { name: "Coeur d'Alene North Pole Cruise", re: /journey to the north pole/i, main: /journey to the north pole/i,
    tip: "Nightly 40-minute cruises from the Resort Plaza Shops dock through January 3; adults $30.50, youth 6 to 12 $15, kids 5 and under free" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/boise|meridian|nampa|caldwell|kuna|eagle|star/.test(l)) return "Boise and the Treasure Valley";
    if (/coeur d.alene|post falls|hayden|sandpoint/.test(l)) return "North Idaho";
    if (/pocatello|chubbuck|lava hot springs|blackfoot|idaho falls|rexburg/.test(l)) return "Eastern Idaho";
    return "Boise and the Treasure Valley"; },
  order: ["Boise and the Treasure Valley", "North Idaho", "Eastern Idaho"],
  unit: "area",
  // Pass 2 (Dec 10 2026): the state weekend page counts every Idaho event this weekend, so it takes in the Boise and Treasure
  // Valley guide's cards (serveWeekend, wkPoolMerge); an event on both guides is kept once. The Boise weekend page had 19
  // impressions in 28 days, so nothing is left to it (no wkLeave).
  poolTop: 50,
  pool: ["/christmas-events/treasure-valley-id"],
  hub: "boise-id", lat: 44.2, lng: -114.6, r: 1, city: "Idaho", metro: "boise", state: "/idaho-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Idaho's Christmas weekends happen in three places at once, and we, Matt and Kelsey, would stay in one of them rather than drive between: the Treasure Valley around Boise, the lake at Coeur d'Alene, or the east side from Pocatello to Idaho Falls. Every event here was checked on its host's own page and is laid out by area with start times, prices and the forecast. Times in North Idaho are Pacific, an hour behind Boise.",
    "This weekend in the east, Lava Hot Springs holds Swim with Santa and its light parade on Saturday, the Idaho Falls Zoo has Santa's Wild Workshop from 11 to 2, and the Palace Theatre in Chubbuck plays White Christmas. Up north the Coeur d'Alene North Pole cruises sail every evening, and around Boise the Meridian winterland, the Grove Plaza and Winter Garden aGlow fill Saturday; our Boise guide has its own weekend page."],
  stay: {"Boise and the Treasure Valley": "Boise, Idaho", "North Idaho": "Boise, Idaho", "Eastern Idaho": "Boise, Idaho"},
  stayCity: "Boise, Idaho",
  around: "Getting around: Idaho is a driving state. I-84 links Boise, Meridian, Nampa and Caldwell, I-15 runs north from Pocatello to Idaho Falls past the Lava Hot Springs turnoff, and Coeur d'Alene sits on I-90 near Spokane, a long drive north of Boise on US 95; check mountain roads for snow before you go.",
};
