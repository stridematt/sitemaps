// Hawaii this-weekend page settings (Dec 10 2026; docs/hawaii-regions.md, docs/state-autopilot.md).
// Written by tools/regions/hi/mk_wk.py. A state guide, the only guide in Hawaii: its base is a placeholder address that never
// had a page (the D1 move row joins it to the guide by place_id US-HI/hawaii), so the weekend machinery works as for every other
// guide. No pool: there are no other Hawaii guides to take in, so this is a plain weekend page.
export default {
  base: "/christmas-events/hawaii-hi",
  guide: "/hawaii-events/best-christmas-activities",
  stay22: { lat: "21.2793", lng: "-157.8292", v: "Waikiki, Honolulu, Hawaii", c: "hawaii-hi-this-weekend-map" },
  short: "Hawaii",
  seo: "Hawaii",
  inName: "Hawaii",
  say: "Hawaii", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would base ourselves in Waikiki or near Ala Moana. Honolulu Hale, the Blaisdell and the trolley stops are 15 minutes away, Pearl Harbor about 25, and the North Shore about an hour.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas trip to Hawaii leaves the daytime free between the evening events. These are the tours and tickets families book on Oahu, with reviews from other parents and free cancellation on many.",
    todoTerm: "Honolulu, Hawaii",
    state: "-hi", stateName: "Hawaii",
    links: [["/hawaii-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Hawaii", "Saturday and Sunday by area, with times and the forecast"], ["/blog/christmas-train-ride-hawaii", "Christmas train rides in Hawaii", "The Hawaiian Railway Society Holiday Express in Ewa Beach"], ["/christmas-eve-services/honolulu-hi", "Christmas Eve services in Honolulu", "Service times across the city"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/hi/reg_hi.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /honolulu city lights|battleship missouri|nutcracker|boat parade|haleiwa|aiea christmas parade|ewa beach|waimea light parade|kailua village|moolelo|elf in concert|royal hawaiian/i,
  guideSkip: /twas the light before christmas|windward mall|kapolei city lights/i,
  wkLandmark: { name: "Santa on the Battleship Missouri", re: /battleship missouri/i, main: /battleship missouri/i },
  landmark: { name: "Honolulu City Lights", re: /honolulu city lights/i, main: /honolulu city lights/i,
    tip: "Daily to December 30 at Honolulu Hale: the tree exhibit is open 7:45 am to 10 pm and the outdoor displays stay up around it; the city calls it free" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/kailua-kona|kona|hilo|lihue|waimea|kauai|kapaa|koloa/.test(l)) return "Kona and Kauai";
    if (/honolulu|waikiki|kakaako/.test(l)) return "Honolulu and Waikiki";
    if (/hawaii kai|kaneohe|kailua|waimanalo/.test(l)) return "East Honolulu and Windward Oahu";
    if (/aiea|pearl city|waipahu|mililani|wahiawa/.test(l)) return "Aiea, Pearl City and Central Oahu";
    if (/ewa beach|ewa|kapolei|waianae|nanakuli/.test(l)) return "Ewa, Kapolei and the Leeward Coast";
    if (/haleiwa|kahuku|waialua|laie/.test(l)) return "The North Shore";
    return "Honolulu and Waikiki"; },
  order: ["Honolulu and Waikiki", "East Honolulu and Windward Oahu", "Aiea, Pearl City and Central Oahu", "Ewa, Kapolei and the Leeward Coast", "The North Shore", "Kona and Kauai"],
  unit: "area",
  hub: "honolulu-hi", lat: 21.31, lng: -157.86, r: 1, city: "Hawaii", metro: "honolulu-hi", state: "/christmas-events/hawaii",
  hood: (pc, area) => area,
  intro: ["Hawaii's Christmas weekends happen mostly after sunset, and we, Matt and Kelsey, would plan them the way island families do: a beach or pool morning, then a parade, a light show or Santa once it cools down. Nearly everything here is on Oahu, sorted by side of the island, with Kona and Kauai at the end. Each event was checked on its host's own page and comes with times, prices and the forecast.", "This Saturday starts early: Santa poses on the deck of the Battleship Missouri from 8 to 11 am, Aiea's parade steps off at 9 and the Ewa Beach Lions parade runs from 10. Ballet Hawaii dances its island Nutcracker at the Blaisdell on Saturday and Sunday, Kailua-Kona's village parade is at 5:30 pm Saturday, and Haleiwa's lighted parade rolls down Kamehameha Highway on Friday night."],
  stay: {"Honolulu and Waikiki": "Honolulu, Hawaii", "East Honolulu and Windward Oahu": "Honolulu, Hawaii", "Aiea, Pearl City and Central Oahu": "Honolulu, Hawaii", "Ewa, Kapolei and the Leeward Coast": "Honolulu, Hawaii", "The North Shore": "Honolulu, Hawaii", "Kona and Kauai": "Honolulu, Hawaii"},
  stayCity: "Honolulu, Hawaii",
  around: "Getting around: on Oahu, H-1 links Kapolei, Waipahu, Aiea and Honolulu, the Likelike and Pali highways cross to Kaneohe and Kailua, and Kamehameha Highway runs up to Haleiwa. TheBus reaches downtown and Waikiki, and holiday traffic near Honolulu Hale is heavy on weekend evenings, so we would park once and walk.",
};
