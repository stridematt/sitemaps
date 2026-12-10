// Overland Park and Johnson County this-weekend page settings (Dec 10 2026; docs/kansas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ks/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-KS/johnson-county), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/johnson-county-ks",
  guide: "/kansas-events/johnson-county/best-christmas-activities",
  stay22: { lat: "38.9822", lng: "-94.6708", v: "Overland Park", c: "johnson-county-ks-this-weekend-map" },
  short: "Overland Park",
  seo: "Overland Park",
  inName: "Overland Park and Johnson County",
  say: "Overland Park and Johnson County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Overland Park, near College Boulevard. The Farmstead and the Arboretum are 20 minutes south, and Bonner Springs about half an hour north.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Overland Park, Kansas",
    state: "-ks", stateName: "Kansas",
    links: [["/kansas-events/johnson-county/best-christmas-activities/this-weekend", "Christmas events this weekend: Overland Park and Johnson County", "Saturday and Sunday by area, with times and the forecast"], ["/kansas-events/wichita/best-christmas-activities", "Christmas events in Wichita", "Our city guide"], ["/kansas-events/topeka/best-christmas-activities", "Christmas events in Topeka", "Our city guide"], ["/kansas-events/best-christmas-activities", "Christmas events across Kansas", "Our Kansas guide"], ["/blog/christmas-train-ride-kansas", "Christmas train rides in Kansas", "The Cowtown Santa Express in Abilene, Watson&rsquo;s Christmas Express in Wichita and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ks/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /farmstead lane|luminary walk|knights of lights|winter wonderland|twinkle|olde world christmas|rudolph|electric glow|solstice|santastravaganza|santa at the market/i,
  guideSkip: /polar express|tree lighting|sar-ko|nutcracker tea party|santa rescue|christmas express|santa express/i,
  wkLandmark: { name: "Overland Park Luminary Walk", re: /luminary walk/i, main: /luminary walk/i },
  landmark: { name: "Farmstead Lane Lights", re: /farmstead lane/i, main: /farmstead lane/i,
    tip: "Free, nightly through December 31, 5 to 10 pm, from your car with the radio on 90.5 FM" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/overland park|leawood|prairie village|mission|merriam/.test(l)) return "Overland Park and Leawood";
    if (/olathe|lenexa|shawnee|gardner|de soto/.test(l)) return "Olathe, Lenexa and Shawnee";
    if (/kansas city|bonner springs|leavenworth|lansing|edwardsville/.test(l)) return "Kansas City, Kansas and Leavenworth";
    return "Overland Park and Leawood"; },
  order: ["Overland Park and Leawood", "Olathe, Lenexa and Shawnee", "Kansas City, Kansas and Leavenworth"],
  unit: "area",
  hub: "overland-park-ks", lat: 38.98, lng: -94.75, r: 0.35, city: "Overland Park and Johnson County", metro: "kansas-city", state: "/christmas-events/kansas",
  hood: (pc, area) => area,
  intro: ["The Kansas side of Kansas City spreads its Christmas across parks, garden centers and one children's farm, and this is Matt and Kelsey's pick of it for the weekend: Overland Park and Leawood, Olathe, Lenexa and Shawnee, and up north Kansas City, Kansas, Bonner Springs and Leavenworth. Every event was checked with the people who run it, and Saturday and Sunday are set out by area with start times, prices and the forecast.", "Saturday, December 12 is full of Santa: free photos at Family Tree Nursery from 10, a sensory-friendly visit at Cultivate the same morning, and Santa or the Grinch at the Olathe Community Center from 11. After dark the Farmstead Lane lights are free from the car, and the Arboretum's Luminary Walk has timed tickets on Friday and Saturday nights."],
  stay: {"Overland Park and Leawood": "Overland Park, Kansas", "Olathe, Lenexa and Shawnee": "Overland Park, Kansas", "Kansas City, Kansas and Leavenworth": "Overland Park, Kansas"},
  stayCity: "Overland Park, Kansas",
  around: "Getting around: the Kansas side is a driving area. I-435 links Overland Park, Leawood and Lenexa, K-10 and I-35 head out to Olathe and Shawnee, and I-70 and K-7 run north to Kansas City, Kansas, Bonner Springs and Leavenworth.",
};
