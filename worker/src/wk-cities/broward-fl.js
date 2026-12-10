// Fort Lauderdale and Broward County this-weekend page settings (Dec 10 2026, Florida finish; docs/florida-regions.md, docs/state-autopilot.md).
// Written by tools/regions/fl/mk_wk_fin.py. A region or state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-FL/broward), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/broward-fl",
  guide: "/florida-events/fort-lauderdale/best-christmas-activities",
  stay22: { lat: "26.1224", lng: "-80.1373", v: "Fort Lauderdale, Broward County", c: "broward-fl-this-weekend-map" },
  short: "Broward",
  seo: "Fort Lauderdale",
  inName: "Fort Lauderdale and Broward County",
  say: "Fort Lauderdale and Broward County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Fort Lauderdale near Las Olas Boulevard. From there the beaches are minutes east, and Davie and Plantation are a short drive west on I-595.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Fort Lauderdale, Florida",
    state: "-fl", stateName: "Florida",
    links: [["/florida-events/fort-lauderdale/best-christmas-activities/this-weekend", "Christmas events this weekend: Fort Lauderdale and Broward County", "Saturday and Sunday by area, with times and the forecast"], ["/florida-events/miami/best-christmas-activities", "Christmas events in Miami", "Our city guide"], ["/florida-events/lakeland/best-christmas-activities", "Christmas events in Lakeland and Polk County", "Our region guide"], ["/florida-events/spring-hill/best-christmas-activities", "Christmas events in Spring Hill and the Nature Coast", "Our region guide"], ["/florida-events/best-christmas-activities", "Christmas events across Florida", "Our Florida guide, with every city and region guide"], ["/blog/christmas-train-ride-florida", "Christmas train rides in Florida", "The North Pole Express in Parrish, the Santa Express in Sebring and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/fl/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /boat parade|winter wonderland|symphony in lights|fantasy of lights|laser|nutcracker|festival|breakfast with santa|toy drive/i,
  guideSkip: /snowman experience|coral springs holiday parade|polar express|christmas on las olas|light up the beach/i,
  wkLandmark: { name: "Flamingo Gardens Winter Wonderland", re: /chocolates winter wonderland at flamingo gardens/i, main: /chocolates winter wonderland at flamingo gardens/i },
  landmark: { name: "Winterfest Boat Parade", re: /winterfest boat parade/i, main: /winterfest boat parade/i,
    tip: "Saturday, December 12: the boats leave the New River at 6 pm; the viewing area opens at 4" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/fort lauderdale|wilton manors|lauderdale-by-the-sea|lauderdale by the sea|dania beach|hollywood|hallandale beach|west park/.test(l)) return "Fort Lauderdale and the Beaches";
    if (/pompano beach|deerfield beach|coconut creek|coral springs|tamarac|margate|parkland/.test(l)) return "Pompano, Deerfield and Coral Springs";
    if (/plantation|sunrise|davie|weston|cooper city|pembroke pines|miramar/.test(l)) return "Plantation, Davie and the West";
    return "Fort Lauderdale and the Beaches"; },
  order: ["Fort Lauderdale and the Beaches", "Pompano, Deerfield and Coral Springs", "Plantation, Davie and the West"],
  unit: "area",
  hub: "fort-lauderdale-fl", lat: 26.12, lng: -80.2, r: 0.35, city: "Fort Lauderdale and Broward County", metro: "miami", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: ["Broward's Christmas runs on boats and night lights: Fort Lauderdale's Winterfest parade on the Intracoastal, the gardens in Davie lit after dark, and free light shows in Hallandale Beach every hour. This is Matt and Kelsey's list for the weekend, every event checked on its organizer's page, with Saturday and Sunday set out by part of the county with start times, prices and the forecast.", "If the boats are your reason to come, Saturday evening is the one to keep free, and the Pompano Beach parade the night before is the free warm-up. With little ones we would start at a Santa breakfast in Plantation and finish under the Gulfstream Park lights. For a night for two, Flamingo Gardens after dark is our pick."],
  stay: {"Fort Lauderdale and the Beaches": "Fort Lauderdale, Florida", "Pompano, Deerfield and Coral Springs": "Fort Lauderdale, Florida", "Plantation, Davie and the West": "Fort Lauderdale, Florida"},
  stayCity: "Fort Lauderdale, Florida",
  around: "Getting around: Broward is a driving county. I-95 runs from Hollywood through Fort Lauderdale to Pompano and Deerfield Beach, I-595 and I-75 reach Davie, Plantation, Sunrise and Weston, and Brightline stops in Fort Lauderdale.",
};
