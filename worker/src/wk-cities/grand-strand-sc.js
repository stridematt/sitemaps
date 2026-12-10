// Myrtle Beach and the Grand Strand this-weekend page settings (Dec 10 2026; docs/south-carolina-regions.md, docs/state-autopilot.md).
// Written by tools/regions/sc/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-SC/grand-strand), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/grand-strand-sc",
  guide: "/south-carolina-events/grand-strand/best-christmas-activities",
  stay22: { lat: "33.6891", lng: "-78.8867", v: "Myrtle Beach, South Carolina", c: "grand-strand-sc-this-weekend-map" },
  short: "Myrtle Beach",
  seo: "Myrtle Beach",
  inName: "Myrtle Beach and the Grand Strand",
  say: "Myrtle Beach and the Grand Strand", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in central Myrtle Beach near the Boardwalk. Murrells Inlet is about 25 minutes south, and Little River and the light show about 30 minutes north.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in South Carolina leaves daylight between the parades and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Myrtle Beach, South Carolina",
    state: "-sc", stateName: "South Carolina",
    links: [["/south-carolina-events/grand-strand/best-christmas-activities/this-weekend", "Christmas events this weekend: Myrtle Beach and the Grand Strand", "Saturday and Sunday by area, with times and the forecast"], ["/south-carolina-events/lowcountry/best-christmas-activities", "Christmas events in Charleston and the Lowcountry", "Our region guide"], ["/south-carolina-events/midlands/best-christmas-activities", "Christmas events in Columbia and the Midlands", "Our region guide"], ["/south-carolina-events/best-christmas-activities", "Christmas events across South Carolina", "Our South Carolina state guide"], ["/blog/christmas-train-ride-south-carolina", "Christmas train rides in South Carolina", "Santa's North Pole Express in Winnsboro and the Santa Express in North Myrtle Beach"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/sc/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /nights of a thousand candles|winter wonderland|carolina opry|pirates voyage|wonders of christmas|frosty|golf cart parade|festival of trees|christmas on main|conway chamber/i,
  guideSkip: /great christmas light show|rivertown|living windows|merry myrtle|aquarium aglow|fireflies/i,
  wkLandmark: { name: "Winter Wonderland at The Beach", re: /winter wonderland at the beach/i, main: /winter wonderland at the beach/i },
  landmark: { name: "Brookgreen Gardens", re: /nights of a thousand candles/i, main: /nights of a thousand candles/i,
    tip: "Select evenings December 11 to January 3, 4 to 9 pm at Brookgreen Gardens in Murrells Inlet; adults $35 or $40 and children 4 to 12 $15 or $20, by night" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/myrtle beach|surfside/.test(l)) return "Myrtle Beach";
    if (/north myrtle beach|little river|loris/.test(l)) return "North Myrtle Beach and Little River";
    if (/conway/.test(l)) return "Conway";
    if (/murrells inlet|pawleys island/.test(l)) return "Murrells Inlet";
    return "Myrtle Beach"; },
  order: ["Myrtle Beach", "North Myrtle Beach and Little River", "Conway", "Murrells Inlet"],
  unit: "area",
  hub: "myrtle-beach-sc", lat: 33.75, lng: -78.85, r: 0.4, city: "Myrtle Beach and the Grand Strand", metro: "myrtle-beach-sc", state: "/christmas-events/south-carolina",
  hood: (pc, area) => area,
  intro: ["The Grand Strand at Christmas is a beach town that keeps its lights on, and for us, Matt and Kelsey, it makes an easy winter weekend: the Boardwalk is free to walk, the shows are indoors if it rains, and the big light drive is minutes from the hotels. Every event here was checked on its host's own page and is laid out by area with times, prices and the forecast.", "This weekend, the Merry Myrtle Festival brings a Hot Cocoa Crawl to Plyler Park on Friday from 5 to 8 pm and sleigh races and Santa's Workshop on Saturday, Conway's Christmas parade steps off downtown at 10 am Saturday, and Brookgreen Gardens opens its candle nights in Murrells Inlet from 4 pm Friday to Sunday."],
  stay: {"Myrtle Beach": "Myrtle Beach, South Carolina", "North Myrtle Beach and Little River": "Myrtle Beach, South Carolina", "Conway": "Myrtle Beach, South Carolina", "Murrells Inlet": "Myrtle Beach, South Carolina"},
  stayCity: "Myrtle Beach, South Carolina",
  around: "Getting around: the Grand Strand is a driving area. US 17 and Kings Highway run the length of the coast from Murrells Inlet through Myrtle Beach to North Myrtle Beach and Little River, and US 501 heads inland to Conway. Free parking for the Boardwalk is at city meters and the Pavilion Parking Garage.",
};
