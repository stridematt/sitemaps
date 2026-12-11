// Anchorage, Eagle River and Girdwood this-weekend page settings (Dec 10 2026, Alaska pass 2; docs/alaska-regions.md,
// docs/weekend-cities/anchorage-area-ak.md). A region guide: its base is a placeholder address that never had a page (the region
// key "anchorage-area" is not a town slug; the D1 move row joins it to the guide by place_id US-AK/anchorage-area), so the
// weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/anchorage-area-ak",
  guide: "/alaska-events/anchorage/best-christmas-activities",
  stay22: { lat: "61.2176", lng: "-149.8997", v: "Downtown Anchorage", c: "anchorage-area-ak-this-weekend-map" },
  short: "Anchorage",
  seo: "Anchorage",
  inName: "Anchorage, Eagle River and Girdwood",
  say: "Anchorage, Eagle River and Girdwood", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay downtown, near the Hotel Captain Cook, where Santa and Mrs. Claus sit in the lobby and the North Pole Express leaves for Palmer. Alyeska Resort is the other base, if the weekend is mostly Girdwood.",
    todoH: "More to book with the family nearby",
    todoP: "Daylight is short in an Anchorage December, so a midday tour or a wildlife stop fits well before the lights. These are the tours and tickets families book around Anchorage, with reviews from other parents and free cancellation on many.",
    todoTerm: "Anchorage, Alaska",
    state: "-ak", stateName: "Alaska",
    links: [["/alaska-events/anchorage/best-christmas-activities/this-weekend", "Christmas events this weekend: Anchorage, Eagle River and Girdwood", "Saturday and Sunday by area, with times and the forecast"],
      ["/alaska-events/anchorage/best-christmas-activities", "Christmas events in Anchorage, Eagle River and Girdwood", "Our region guide, every event we checked"],
      ["/alaska-events/best-christmas-activities", "Christmas events across Alaska", "Our Alaska page, with Palmer, Wasilla and Fairbanks"],
      ["/blog/christmas-train-ride-alaska", "Christmas train rides in Alaska", "The Alaska Railroad Holiday Train from Anchorage"],
      ["/christmas-eve-services/anchorage-ak", "Christmas Eve services in Anchorage", "Service times across the city"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ak/reg_anc.py. The guide leads with
  // Brighter Winter Nights, the weekend page with Alyeska's Nordic Noel Market; pages of ours that win their names stay out (guideSkip).
  demand: /brighter winter nights|winter solstice festival in anchorage|christmas for the animals|alyeska|nordic noel|north pole express|alaskan holiday|holiday pops|torchlight|ice lantern/i,
  guideSkip: /the nutcracker in anchorage|solstice tree tour|take a photo with santa|zoo lights|tree lighting/i,
  wkLandmark: { name: "Nordic Noel Market", re: /nordic noel market/i, main: /nordic noel market/i },
  landmark: { name: "Brighter Winter Nights", re: /brighter winter nights/i, main: /brighter winter nights/i,
    tip: "At the Alaska Botanical Garden; every evening from December 18 except Christmas and New Year's Day, $16, kids 6 and under free" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/girdwood|alyeska/.test(l)) return "Girdwood and Alyeska";
    if (/eagle river|chugiak/.test(l)) return "Eagle River";
    return "Anchorage"; },
  order: ["Anchorage", "Eagle River", "Girdwood and Alyeska"],
  unit: "area",
  hub: "anchorage-ak", lat: 61.2, lng: -149.7, r: 0.6, city: "Anchorage", metro: "anchorage-ak", state: "/christmas-events/alaska",
  hood: (pc, area) => area,
  intro: ["An Anchorage weekend in December runs on very little daylight, so we, Matt and Kelsey, plan the bright hours for the indoor things and save the evenings for the lights at the zoo and the Botanical Garden. Eagle River is a short drive up the Glenn Highway and Girdwood about 40 minutes down Turnagain Arm. Every event here was checked on its host's page and is laid out with start times, prices and the forecast.",
    "Friday and Saturday, Alaska Dance Theatre plays An Alaskan Holiday at the Discovery Theatre. Saturday, Kincaid Park opens its Solstice Tree Tour to walkers from 4 to 8, and the Eagle River Nature Center makes ice lanterns with kids that afternoon. Sunday, the Alaska Zoo holds Christmas for the Animals, Alyeska Resort has its Nordic Noel Market, and Santa sits in the Hotel Captain Cook lobby from noon."],
  stay: { "Anchorage": "Downtown Anchorage, Anchorage", "Eagle River": "Eagle River, Alaska", "Girdwood and Alyeska": "Girdwood, Alaska" },
  stayCity: "Anchorage, Alaska",
  around: "Getting around: you need a car. The zoo, the Botanical Garden and Cuddy Park are 10 to 20 minutes from downtown, Kincaid Park is out by the airport, Eagle River is about 20 minutes north on the Glenn Highway, and Girdwood is about 40 minutes south on the Seward Highway along Turnagain Arm.",
};
