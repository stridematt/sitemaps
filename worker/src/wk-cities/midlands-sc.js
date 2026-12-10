// Columbia and the Midlands this-weekend page settings (Dec 10 2026; docs/south-carolina-regions.md, docs/state-autopilot.md).
// Written by tools/regions/sc/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-SC/midlands), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/midlands-sc",
  guide: "/south-carolina-events/midlands/best-christmas-activities",
  stay22: { lat: "34.0007", lng: "-81.0348", v: "Columbia, South Carolina", c: "midlands-sc-this-weekend-map" },
  short: "Columbia SC",
  seo: "Columbia",
  inName: "Columbia and the Midlands",
  say: "Columbia and the Midlands", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in downtown Columbia or the Vista. The State Museum and the ballpark are close by, West Columbia is across the river, and Sumter is about an hour east.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in South Carolina leaves daylight between the parades and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Columbia, South Carolina",
    state: "-sc", stateName: "South Carolina",
    links: [["/south-carolina-events/midlands/best-christmas-activities/this-weekend", "Christmas events this weekend: Columbia and the Midlands", "Saturday and Sunday by area, with times and the forecast"], ["/south-carolina-events/lowcountry/best-christmas-activities", "Christmas events in Charleston and the Lowcountry", "Our region guide"], ["/south-carolina-events/grand-strand/best-christmas-activities", "Christmas events in Myrtle Beach and the Grand Strand", "Our region guide"], ["/south-carolina-events/best-christmas-activities", "Christmas events across South Carolina", "Our South Carolina state guide"], ["/blog/christmas-train-ride-south-carolina", "Christmas train rides in South Carolina", "Santa's North Pole Express in Winnsboro and the Santa Express in North Myrtle Beach"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/sc/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /fireflies|west columbia|cookie decorating|family palooza|festive fiasco|santa saturdays|polar express/i,
  guideSkip: /swan lake|wild lights|santa.s village at swan lake|santa saturdays|watch freely|planetarium|aquarium aglow|nights of a thousand candles|mount pleasant/i,
  wkLandmark: { name: "West Columbia Parade of Lights", re: /west columbia holiday parade of lights/i, main: /west columbia holiday parade of lights/i },
  landmark: { name: "Fireflies Holiday Lights", re: /fireflies holiday lights/i, main: /fireflies holiday lights/i,
    tip: "Every night from 6 to 9 pm at the Columbia Fireflies ballpark, last entry 8:30; closed Christmas Day" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/columbia/.test(l)) return "Columbia";
    if (/west columbia|lexington|gaston|cayce|chapin|irmo/.test(l)) return "West Columbia and Lexington";
    if (/sumter/.test(l)) return "Sumter";
    return "Columbia"; },
  order: ["Columbia", "West Columbia and Lexington", "Sumter"],
  unit: "area",
  hub: "columbia-sc", lat: 33.95, lng: -80.95, r: 0.5, city: "Columbia and the Midlands", metro: "columbia-sc", state: "/christmas-events/south-carolina",
  hood: (pc, area) => area,
  intro: ["In and around Columbia, the season's best nights are spent under lights, and as Matt and Kelsey, two parents planning for other families, we would pair one of the big light shows with a free Santa hour at a library. Every event below was checked on its host's own page and is sorted by area with times, prices and the forecast.", "This weekend, Santa is at the State Museum from 11 am to 3 pm on Saturday, West Columbia's Parade Day starts at noon on 12th Street with the Parade of Lights at 5:30, and Santa's Village opens beside Swan Lake in Sumter on Friday and Saturday from 6 to 8 pm. The ballpark lights are on every night from 6."],
  stay: {"Columbia": "Columbia, South Carolina", "West Columbia and Lexington": "Columbia, South Carolina", "Sumter": "Columbia, South Carolina"},
  stayCity: "Columbia, South Carolina",
  around: "Getting around: the Midlands are a driving area. I-26 and I-20 meet at Columbia, the Gervais Street and Blossom Street bridges cross to West Columbia, Lexington is out US 378 to the west, and Sumter is about an hour east on US 378.",
};
