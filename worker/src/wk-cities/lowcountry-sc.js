// Charleston and the Lowcountry this-weekend page settings (Dec 10 2026; docs/south-carolina-regions.md, docs/state-autopilot.md).
// Written by tools/regions/sc/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-SC/lowcountry), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/lowcountry-sc",
  guide: "/south-carolina-events/lowcountry/best-christmas-activities",
  stay22: { lat: "32.7765", lng: "-79.9311", v: "Charleston, South Carolina", c: "lowcountry-sc-this-weekend-map" },
  short: "Charleston",
  seo: "Charleston",
  inName: "Charleston and the Lowcountry",
  say: "Charleston and the Lowcountry", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Mount Pleasant or downtown Charleston. The aquarium and the Music Hall are downtown, Boone Hall and the parade are in Mount Pleasant, and Summerville is about 40 minutes up I-26.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in South Carolina leaves daylight between the parades and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Charleston, South Carolina",
    state: "-sc", stateName: "South Carolina",
    links: [["/south-carolina-events/lowcountry/best-christmas-activities/this-weekend", "Christmas events this weekend: Charleston and the Lowcountry", "Saturday and Sunday by area, with times and the forecast"], ["/south-carolina-events/grand-strand/best-christmas-activities", "Christmas events in Myrtle Beach and the Grand Strand", "Our region guide"], ["/south-carolina-events/midlands/best-christmas-activities", "Christmas events in Columbia and the Midlands", "Our region guide"], ["/south-carolina-events/best-christmas-activities", "Christmas events across South Carolina", "Our South Carolina state guide"], ["/blog/christmas-train-ride-south-carolina", "Christmas train rides in South Carolina", "Santa's North Pole Express in Winnsboro and the Santa Express in North Myrtle Beach"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/sc/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /mount pleasant christmas light parade|aquarium aglow|boone hall|charleston santa|folly beach christmas parade|summerville christmas parade|christmas in the creek|charleston christmas special|nutcracker|holiday in the park|ice skating on the point|christmas carol/i,
  guideSkip: /holiday festival of lights|christmas parade and festival|old time christmas tree|living christmas story|christmas tree lighting north charleston|nights of a thousand candles|fireflies/i,
  wkLandmark: { name: "Aquarium Aglow", re: /aquarium aglow/i, main: /aquarium aglow/i },
  landmark: { name: "Mount Pleasant Christmas Light Parade", re: /mount pleasant christmas light parade/i, main: /mount pleasant christmas light parade/i,
    tip: "Free, Sunday, December 13, 5:30 to 8 pm on Coleman Boulevard; the road closes at 4 pm, so park on a side street early" },
  paradeLocal: /charleston|mount pleasant|summerville|goose creek|hanahan|moncks corner|folly beach|edisto|isle of palms/,
  paradeFirst: [/mount pleasant/i, /summerville/i],
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/charleston|james island|johns island|wadmalaw island/.test(l)) return "Downtown Charleston and the islands";
    if (/mount pleasant|sullivan|isle of palms|folly beach|kiawah|edisto/.test(l)) return "Mount Pleasant and the beaches";
    if (/north charleston|hanahan|goose creek|ladson/.test(l)) return "North Charleston, Hanahan and Goose Creek";
    if (/summerville|moncks corner/.test(l)) return "Summerville and Moncks Corner";
    return "Downtown Charleston and the islands"; },
  order: ["Downtown Charleston and the islands", "Mount Pleasant and the beaches", "North Charleston, Hanahan and Goose Creek", "Summerville and Moncks Corner"],
  unit: "area",
  hub: "charleston-sc", lat: 32.85, lng: -79.95, r: 0.45, city: "Charleston and the Lowcountry", metro: "charleston-sc", state: "/christmas-events/south-carolina",
  hood: (pc, area) => area,
  intro: ["Around Charleston the season moves between the harbor, the beaches and the towns up I-26, and as Matt and Kelsey, two parents picking for other parents, we would build a Lowcountry weekend around one parade and one night of lights. Every event below was checked on its host's own page and is grouped by area with times, prices and the forecast, so you can keep the driving short.", "This weekend is the parade weekend: Goose Creek's Christmas in the Creek at 9:30 am Saturday, Folly Beach at noon and Edisto Beach at 2 pm, then Summerville's parade at 2 pm Sunday and Mount Pleasant's lighted parade on Coleman Boulevard from 5:30. Aquarium Aglow, the James Island lights and Holiday in the Park in Moncks Corner fill the evenings."],
  stay: {"Downtown Charleston and the islands": "Charleston, South Carolina", "Mount Pleasant and the beaches": "Charleston, South Carolina", "North Charleston, Hanahan and Goose Creek": "Charleston, South Carolina", "Summerville and Moncks Corner": "Charleston, South Carolina"},
  stayCity: "Charleston, South Carolina",
  around: "Getting around: the Lowcountry is a driving area. The Ravenel Bridge links downtown Charleston and Mount Pleasant, I-26 runs north to North Charleston and Summerville, US 52 reaches Goose Creek and Moncks Corner, and Folly Road leads out to Folly Beach. Parade days close roads early, so park and walk in.",
};
