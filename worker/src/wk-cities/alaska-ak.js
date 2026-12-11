// Alaska this-weekend page settings (Dec 10 2026; docs/alaska-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ak/mk_wk.py. A state guide, the only guide in Alaska: its base is a placeholder address that never
// had a page (the D1 move row joins it to the guide by place_id US-HI/alaska), so the weekend machinery works as for every other
// guide. Since Alaska pass 2 (Dec 10 2026) it pools the Anchorage, Eagle River and Girdwood guide (pool, poolTop 50).
export default {
  base: "/christmas-events/alaska-ak",
  guide: "/alaska-events/best-christmas-activities",
  stay22: { lat: "61.2176", lng: "-149.8997", v: "Anchorage, Alaska", c: "alaska-ak-this-weekend-map" },
  short: "Alaska",
  seo: "Alaska",
  inName: "Alaska",
  say: "Alaska", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would base ourselves in Anchorage. Eagle River is about 20 minutes away, Palmer and Wasilla about an hour up the Glenn and Parks highways, and Girdwood about 40 minutes down the Seward Highway.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas trip to Alaska leaves the short daylight hours free before the lights come on. These are the tours and tickets families book around Anchorage, with reviews from other parents and free cancellation on many.",
    todoTerm: "Anchorage, Alaska",
    state: "-ak", stateName: "Alaska",
    links: [["/alaska-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Alaska", "Saturday and Sunday by area, with times and the forecast"], ["/alaska-events/anchorage/best-christmas-activities", "Christmas events in Anchorage, Eagle River and Girdwood", "Our region guide, with Alyeska Resort"], ["/blog/christmas-train-ride-alaska", "Christmas train rides in Alaska", "The Alaska Railroad Holiday Train from Anchorage"], ["/christmas-eve-services/anchorage-ak", "Christmas Eve services in Anchorage", "Service times across the city"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ak/reg_hi.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  // Pass 2 (Dec 10 2026): Brighter Winter Nights and the Alyeska days lead the new Anchorage guide, so this page skips them.
  demand: /bright up the night|santa claus house|winter solstice festival in fairbanks|christmas factory|reindeer|colony christmas|harbor lights|nutcracker by next step|christmas carol/i,
  guideSkip: /the nutcracker in anchorage|solstice tree tour|take a photo with santa|zoo lights|brighter winter nights|alyeska|north pole express|nordic noel/i,
  wkLandmark: { name: "Fairbanks Winter Solstice Festival", re: /winter solstice festival in fairbanks/i, main: /winter solstice festival in fairbanks/i },
  landmark: { name: "Bright Up the Night", re: /bright up the night/i, main: /bright up the night/i,
    tip: "Nightly to January 2, 5 to 9 pm at the Alaska State Fairgrounds in Palmer; $25 a vehicle at the gate for up to 8 people" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/anchorage|eagle river|chugiak/.test(l)) return "Anchorage and Eagle River";
    if (/girdwood|seward/.test(l)) return "Girdwood and Seward";
    if (/palmer|wasilla|big lake|houston/.test(l)) return "Palmer and Wasilla";
    if (/fairbanks|north pole/.test(l)) return "Fairbanks and North Pole";
    if (/soldotna|kenai|homer|kodiak|juneau/.test(l)) return "Kenai Peninsula, Kodiak and Juneau";
    return "Anchorage and Eagle River"; },
  order: ["Anchorage and Eagle River", "Palmer and Wasilla", "Girdwood and Seward", "Fairbanks and North Pole", "Kenai Peninsula, Kodiak and Juneau"],
  unit: "area",
  // Pass 2 (Dec 10 2026): the state weekend page counts every Alaska event this weekend, so it takes in the Anchorage guide's
  // cards (serveWeekend, wkPoolMerge); an event on both guides is kept once. The old Anchorage weekend page had no impressions.
  poolTop: 50,
  pool: ["/christmas-events/anchorage-area-ak"],
  hub: "anchorage-ak", lat: 61.35, lng: -149.5, r: 1, city: "Alaska", metro: "anchorage-ak", state: "/christmas-events/alaska",
  hood: (pc, area) => area,
  intro: ["Alaska's Christmas weekends are short on daylight and long on lights, and we, Matt and Kelsey, would plan them around that: a daytime stop while it is bright, then a light show or a parade once it is dark, with real winter layers for everyone. Anchorage and the Mat-Su Valley hold most of what is on, and Girdwood, Fairbanks and the coast follow. Each event was checked on its host's own page and comes with times, prices and the forecast.", "This Saturday, Palmer's Colony Christmas has its Parade of Lights at 5 pm with fireworks after, Kincaid Park opens its Solstice Tree Tour to walkers from 4 to 8, and the Eagle River Nature Center makes ice lanterns with kids in the afternoon. Downtown Fairbanks starts its Winter Solstice Festival on Friday, and on Sunday the Alaska Zoo holds Christmas for the Animals before Zoo Lights opens at 5; our Anchorage guide has its own weekend page."],
  stay: {"Anchorage and Eagle River": "Anchorage, Alaska", "Palmer and Wasilla": "Anchorage, Alaska", "Girdwood and Seward": "Anchorage, Alaska", "Fairbanks and North Pole": "Anchorage, Alaska", "Kenai Peninsula, Kodiak and Juneau": "Anchorage, Alaska"},
  stayCity: "Anchorage, Alaska",
  around: "Getting around: Alaska at Christmas is a driving state. The Glenn Highway links Anchorage, Eagle River and Palmer, the Parks Highway runs to Wasilla, and the Seward Highway follows Turnagain Arm to Girdwood. Fairbanks, Kodiak and Juneau are a flight or a long drive away, so we would keep each day in one place.",
};
