// Virginia state flagship this-weekend page settings (Dec 9 2026; docs/virginia-regions.md, docs/region-guide-playbook.md).
// The state's own guide, not a city: its base is a placeholder address that never had a page (the D1 move row joins it to
// the guide by place_id US-VA/virginia). The guide covers the towns outside the region guides plus the biggest events of
// Richmond, Norfolk, Virginia Beach and the three regions; those places keep their own guides and weekend pages.
const zip = (pc) => String(pc || "").slice(0, 5);
const inR = (z, a, b) => z >= a && z <= b;
export default {
  base: "/christmas-events/virginia-va",
  guide: "/virginia-events/best-christmas-activities",
  stay22: { lat: "37.7596", lng: "-77.4812", v: "Ashland, Virginia", c: "virginia-this-weekend-map" },
  short: "Virginia",
  seo: "Virginia",
  inName: "Virginia",
  say: "Virginia", placeWord: "state",
  footer: {
    stayH: "Coming to Virginia for a Christmas weekend? Where we would stay",
    stayP: "For a weekend of the big ones we would stay around Richmond or Ashland. GardenFest, Legendary Santa and Light Up the Tracks are all within half an hour, and Charlottesville and Fredericksburg are about an hour away. Heading to the coast or the mountains instead? Drag the map. Prices are for the coming Saturday night, for two adults.",
    todoH: "More to book with the family around Virginia",
    todoP: "A Christmas weekend in Virginia has a lot of daylight between the lights. These are the tours, tickets and rentals families book around Richmond and the rest of the state, with reviews from other parents and free cancellation on many, so you can plan the hours in between.",
    todoTerm: "Richmond, Virginia",
    state: "-va", stateName: "Virginia",
    links: [
      ["/virginia-events/best-christmas-activities/this-weekend", "Christmas events in Virginia this weekend", "Saturday and Sunday by area, with times and the forecast"],
      ["/virginia-events/richmond/best-christmas-activities", "Christmas events in Richmond", "Our Richmond guide"],
      ["/virginia-events/northern-virginia/best-christmas-activities", "Christmas events in Northern Virginia", "Our Northern Virginia guide"],
      ["/virginia-events/hampton-roads/best-christmas-activities", "Christmas events in Hampton Roads", "Our Hampton Roads guide"],
      ["/virginia-events/roanoke-blue-ridge/best-christmas-activities", "Christmas events around Roanoke", "Roanoke and the Blue Ridge"],
      ["/virginia-events/norfolk/best-christmas-activities", "Christmas events in Norfolk", "Our Norfolk guide"],
      ["/virginia-events/virginia-beach/best-christmas-activities", "Christmas events in Virginia Beach", "Our Virginia Beach guide"],
      ["/blog/christmas-train-ride-virginia", "Christmas train rides in Virginia", "Santa trains and holiday rides across the state"],
      ["/museums/train-museums-virginia", "Train museums in Virginia", "Train museums around the state, good for a cold day"],
      ["/christmas-eve-services/richmond-va", "Christmas Eve services in Richmond", "Times and denominations side by side"],
      ["/christmas-events/virginia", "Christmas events across Virginia", "Every Virginia town we cover"],
    ],
  },
  // Dec 9 2026 (Search Console, Matt: optimize further). Statewide queries reaching the site are mostly Christmas trains
  // (~1,600 impressions in 90 days, the train guide's), and "christmas events virginia" has almost none yet, so the title
  // keeps the guides' best-clicked words (events, activities, for kids, free) instead of a season word. The best-known
  // events already have pages that rank: Light Up the Tracks' event page (1,222 impressions, 81 clicks, position 4.2),
  // GardenFest's (922), Legendary Santa's (571), Norfolk's Garden of Lights (206), and Christmas Town and Bull Run on the
  // region guides. Naming them first here would compete with those pages, so the state guide leads with the events only
  // it carries: Monticello's Family Holiday Tour and Winter Wander at Boar's Head on the season guide (guideSkip drops the rest), and
  // the Historic Fredericksburg Foundation Candlelight Tour, on December 12 and 13 only, on the weekend page.
  demand: /monticello|winter wander|candlelight tour|holiday light show|christmas market|mrs\. claus/i,
  guideSkip: /light up the tracks|gardenfest|garden of lights|legendary santa|christmas town|bull run|land of lights|illuminights|illumination/i,
  wkLandmark: { name: "Fredericksburg Candlelight Tour", re: /candlelight tour/i, main: /candlelight tour/i },
  areas: (pc, loc) => { const z = zip(pc), l = String(loc || "").toLowerCase();
    if (inR(z, "20100", "22199") || inR(z, "22300", "22399") || inR(z, "20186", "20188")) return "Northern Virginia";
    if (inR(z, "22400", "22599")) return "Fredericksburg and Spotsylvania";
    if (inR(z, "22800", "22999") || inR(z, "24400", "24499")) return "Charlottesville and the Shenandoah Valley";
    if (inR(z, "23000", "23299") || inR(z, "23800", "23899")) return "Richmond and Ashland";
    if (inR(z, "23300", "23799")) return "Hampton Roads and Virginia Beach";
    if (inR(z, "24000", "24699")) return "Roanoke, Lynchburg and Danville";
    return /alexandria|fairfax|vienna|centreville|mount vernon/.test(l) ? "Northern Virginia" : /richmond|ashland|powhatan/.test(l) ? "Richmond and Ashland" : /norfolk|beach|williamsburg|newport|suffolk|smithfield/.test(l) ? "Hampton Roads and Virginia Beach" : /charlottesville|harrisonburg/.test(l) ? "Charlottesville and the Shenandoah Valley" : "Roanoke, Lynchburg and Danville"; },
  order: ["Richmond and Ashland", "Charlottesville and the Shenandoah Valley", "Fredericksburg and Spotsylvania", "Northern Virginia", "Hampton Roads and Virginia Beach", "Roanoke, Lynchburg and Danville"],
  unit: "area",
  // r 1 (the largest allowed) takes bookable offers from Richmond to Charlottesville; the events themselves come from the guide
  // Dec 9 2026 (Matt): the state weekend page counts every Virginia event this weekend, so it takes in the cards of the
  // state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  pool: ["/christmas-events/richmond-va", "/christmas-events/northern-virginia-va", "/christmas-events/hampton-roads-va", "/christmas-events/norfolk-va",
    "/christmas-events/virginia-beach-va", "/christmas-events/roanoke-blue-ridge-va"],
  // Dec 9 2026 (Matt, Search Console): the 50 biggest events, then every guide's own weekend page (as California and Washington)
  poolTop: 50,
  // Dec 9 2026 (Matt: "the richmond this weekend page is doing really well"): over 28 days it is the site's best Virginia
  // weekend page (christmas events near me at 3.1, christmas events richmond va at 4.9, richmond christmas at 1.7, ~50
  // clicks), while this page has almost no impressions. So Richmond and Ashland's events stay on Richmond's weekend page,
  // linked from the intro and the region-by-region list, and this page doesn't repeat them (serveWeekend, mdWeekendPage)
  wkLeave: { bases: ["/christmas-events/richmond-va"], ids: /^ev-(?:richmond|ashland)-/ },
  hub: "richmond-va", lat: 37.75, lng: -78.2, r: 1, city: "Virginia", metro: "richmond", state: "/christmas-events/virginia",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, and this is our weekend list for all of Virginia: the biggest Christmas events on our Virginia guides this weekend, from Northern Virginia and Hampton Roads to Roanoke, Charlottesville and Danville. Richmond and Ashland have their own weekend list, linked at the bottom with every other guide. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.`,
    `Virginia is too big for one day, so we would pick one area each day: Fredericksburg one day, Charlottesville the other. Each area's own weekend page has more detail, and every guide is linked at the bottom. For two of you, GardenFest at Lewis Ginter is the easy pick.`],
  stay: { "Richmond and Ashland": "Richmond, Virginia", "Charlottesville and the Shenandoah Valley": "Charlottesville, Virginia", "Fredericksburg and Spotsylvania": "Fredericksburg, Virginia",
    "Northern Virginia": "Alexandria, Virginia", "Hampton Roads and Virginia Beach": "Williamsburg, Virginia", "Roanoke, Lynchburg and Danville": "Roanoke, Virginia" },
  stayCity: "Richmond, Virginia",
  landmark: { name: "Monticello Family Holiday Tour", re: /family holiday tour at monticello/i, main: /family holiday tour at monticello/i, tip: "It is built for ages 5 to 11, kids that age are $4, and the Griffin Discovery Room has activities from 4 to 6 pm, so the 4:45 tour is the one we would book" },
  around: `Getting around: Virginia is a long state. Ashland is about 20 minutes north of Richmond on I-95, Charlottesville about an hour west on I-64, and Fredericksburg about an hour north. Amtrak stops in Ashland, Richmond, Fredericksburg and Charlottesville; check <a href="https://www.amtrak.com/" rel="noopener">Amtrak</a> for times.`,
};
