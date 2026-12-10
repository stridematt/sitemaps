// South Carolina this-weekend page settings (Dec 10 2026; docs/south-carolina-regions.md, docs/state-autopilot.md).
// Written by tools/regions/sc/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-SC/south-carolina), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/south-carolina-sc",
  guide: "/south-carolina-events/best-christmas-activities",
  stay22: { lat: "34.9496", lng: "-81.9320", v: "Spartanburg, South Carolina", c: "south-carolina-sc-this-weekend-map" },
  short: "South Carolina",
  seo: "South Carolina",
  inName: "South Carolina",
  say: "South Carolina", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting: Greenville or Spartanburg for the Upstate, Rock Hill or Fort Mill for York County, and Hilton Head Island for the southern coast.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in South Carolina leaves daylight between the parades and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "South Carolina",
    state: "-sc", stateName: "South Carolina",
    links: [["/south-carolina-events/best-christmas-activities/this-weekend", "Christmas events this weekend: South Carolina", "Saturday and Sunday by area, with times and the forecast"], ["/south-carolina-events/lowcountry/best-christmas-activities/this-weekend", "Christmas events this weekend: Charleston and the Lowcountry", "Our region weekend list"], ["/south-carolina-events/grand-strand/best-christmas-activities/this-weekend", "Christmas events this weekend: Myrtle Beach and the Grand Strand", "Our region weekend list"], ["/south-carolina-events/midlands/best-christmas-activities/this-weekend", "Christmas events this weekend: Columbia and the Midlands", "Our region weekend list"], ["/south-carolina-events/lowcountry/best-christmas-activities", "Christmas events in Charleston and the Lowcountry", "Our region guide"], ["/south-carolina-events/grand-strand/best-christmas-activities", "Christmas events in Myrtle Beach and the Grand Strand", "Our region guide"], ["/south-carolina-events/midlands/best-christmas-activities", "Christmas events in Columbia and the Midlands", "Our region guide"], ["/blog/christmas-train-ride-south-carolina", "Christmas train rides in South Carolina", "Santa's North Pole Express in Winnsboro and the Santa Express in North Myrtle Beach"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/sc/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /magic of lights|candlelight|ice in the park|boat parade|indian land|shelter cove|santa night|cookie crawl|york/i,
  guideSkip: /easley christmas parade|rock hill christmas parade|seneca|swan lake|holiday festival of lights|great christmas light show|rivertown|merry myrtle|mount pleasant christmas light parade|nights of a thousand candles|fireflies|aquarium aglow|winter wonderland|west columbia|wild lights|boone hall/i,
  wkLandmark: { name: "Christmas Candlelight Tours", re: /christmas candlelight tours/i, main: /christmas candlelight tours/i },
  landmark: { name: "Magic of Lights", re: /magic of lights at hollywild/i, main: /magic of lights at hollywild/i,
    tip: "Nightly to January 2 from 5:30 pm at Hollywild Animal Preserve near Spartanburg: drive-through $10 a person, Deer Forest $10 a car, Santa&rsquo;s Village $5" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/greenville|spartanburg|wellford|anderson|easley|mauldin|simpsonville|travelers rest|westminster|salem|walhalla|seneca/.test(l)) return "The Upstate";
    if (/rock hill|fort mill|york|clover|lake wylie|mcconnells|indian land/.test(l)) return "York County and Lancaster County";
    if (/charleston|mount pleasant|north charleston|summerville|goose creek|hanahan|moncks corner|isle of palms|folly beach|edisto|james island|johns island|wadmalaw/.test(l)) return "Charleston and the Lowcountry";
    if (/myrtle beach|north myrtle beach|little river|conway|murrells inlet|surfside|loris/.test(l)) return "Myrtle Beach and the Grand Strand";
    if (/columbia|west columbia|lexington|gaston|sumter|aiken/.test(l)) return "Columbia, Sumter and Aiken";
    if (/hilton head|bluffton|beaufort/.test(l)) return "Hilton Head and Bluffton";
    return "The Upstate"; },
  order: ["The Upstate", "York County and Lancaster County", "Charleston and the Lowcountry", "Myrtle Beach and the Grand Strand", "Columbia, Sumter and Aiken", "Hilton Head and Bluffton"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every South Carolina event this weekend, so it takes in the
  // cards of the state's region guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: ["/christmas-events/lowcountry-sc", "/christmas-events/grand-strand-sc", "/christmas-events/midlands-sc"],
  // No wkLeave: no South Carolina weekend page ranks yet (Charleston's old one sat at 11.9), so this page lists every event
  hub: "spartanburg-sc", lat: 33.85, lng: -80.9, r: 1, city: "South Carolina", metro: "columbia-sc", state: "/christmas-events/south-carolina",
  hood: (pc, area) => area,
  intro: ["South Carolina's Christmas weekends reach from the Upstate's small downtowns to the lights on the coast, and we, Matt and Kelsey, would keep each day in one corner rather than try to see it all. Charleston, Myrtle Beach and Columbia keep their own weekend lists, linked at the bottom. Every event here was checked on its host's own page, set out by area with times, prices and the forecast.", "This weekend near Charlotte, the Indian Land parade steps off at 4 pm Saturday and the Lake Wylie boat parade lights the water at 6:30, while Historic Brattonsville runs its Candlelight Tours Saturday and Sunday from 3 pm. In the Upstate, Anderson's free Santa Night in the Park is Saturday from 4 to 7, and Hollywild's lights stay on to 10 pm Friday and Saturday."],
  stay: {"The Upstate": "Greenville, South Carolina", "York County and Lancaster County": "Greenville, South Carolina", "Charleston and the Lowcountry": "Greenville, South Carolina", "Myrtle Beach and the Grand Strand": "Greenville, South Carolina", "Columbia, Sumter and Aiken": "Greenville, South Carolina", "Hilton Head and Bluffton": "Greenville, South Carolina"},
  stayCity: "Greenville, South Carolina",
  around: "Getting around: South Carolina is a driving state. I-85 links Anderson, Greenville and Spartanburg and runs on toward Rock Hill and Charlotte, I-26 crosses from the Upstate through Columbia to Charleston, and US 278 reaches Bluffton and Hilton Head Island.",
};
