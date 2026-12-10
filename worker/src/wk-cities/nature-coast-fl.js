// Spring Hill and the Nature Coast this-weekend page settings (Dec 10 2026, Florida finish; docs/florida-regions.md, docs/state-autopilot.md).
// Written by tools/regions/fl/mk_wk_fin.py. A region or state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-FL/nature-coast), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/nature-coast-fl",
  guide: "/florida-events/spring-hill/best-christmas-activities",
  stay22: { lat: "28.4769", lng: "-82.5254", v: "Spring Hill, Nature Coast", c: "nature-coast-fl-this-weekend-map" },
  short: "Spring Hill",
  seo: "Spring Hill",
  inName: "Spring Hill and the Nature Coast",
  say: "Spring Hill and the Nature Coast", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Spring Hill near US 19. Weeki Wachee Springs is a few minutes north, and Brooksville is about twenty minutes inland.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Weeki Wachee, Florida",
    state: "-fl", stateName: "Florida",
    links: [["/florida-events/spring-hill/best-christmas-activities/this-weekend", "Christmas events this weekend: Spring Hill and the Nature Coast", "Saturday and Sunday by area, with times and the forecast"], ["/florida-events/tampa/best-christmas-activities", "Christmas events in Tampa", "Our city guide"], ["/florida-events/fort-lauderdale/best-christmas-activities", "Christmas events in Fort Lauderdale and Broward County", "Our region guide"], ["/florida-events/lakeland/best-christmas-activities", "Christmas events in Lakeland and Polk County", "Our region guide"], ["/florida-events/best-christmas-activities", "Christmas events across Florida", "Our Florida guide, with every city and region guide"], ["/blog/christmas-train-ride-florida", "Christmas train rides in Florida", "The North Pole Express in Parrish, the Santa Express in Sebring and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/fl/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /parade|winter waterland|celebration of lights|country christmas|stroll|breakfast with santa|night of lights|sensory|yule ball/i,
  guideSkip: /brooksville christmas parade/i,
  wkLandmark: { name: "Weeki Wachee Christmas Boat Parade", re: /weeki wachee christmas boat parade/i, main: /weeki wachee christmas boat parade/i },
  landmark: { name: "Weeki Wachee Winter Waterland", re: /weeki wachee winter waterland/i, main: /weeki wachee winter waterland/i,
    tip: "December 11, 12, 18 and 19, 6 to 10 pm, with mermaid shows at 6:30, 7:30 and 8:30" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/spring hill|weeki wachee|hernando beach|shady hills/.test(l)) return "Spring Hill and Weeki Wachee";
    if (/brooksville|masaryktown/.test(l)) return "Brooksville";
    if (/holiday|new port richey|port richey|zephyrhills|dade city|inverness|crystal river/.test(l)) return "Pasco and Citrus";
    return "Spring Hill and Weeki Wachee"; },
  order: ["Spring Hill and Weeki Wachee", "Brooksville", "Pasco and Citrus"],
  unit: "area",
  hub: "spring-hill-fl", lat: 28.5, lng: -82.45, r: 0.35, city: "Spring Hill and the Nature Coast", metro: "tampa", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: ["On the Nature Coast north of Tampa, Christmas comes with springs, Gulf boat ramps and a state park where mermaids put on a Polar Express show. Matt and Kelsey checked each listing on its host's page, and this weekend's events around Spring Hill, Brooksville and Pasco County are below by area, with start times, prices and the forecast.", "Saturday, December 12 is the big one: two lighted boat parades on the Gulf after dark, Inverness's parade at noon, and Santa at breakfast at Weeki Wachee Springs. Winter Waterland runs that Friday and Saturday evening. With little ones we would pick the Rogers Park boats; for two, the lit houses of South Brooksville Avenue the next weekend."],
  stay: {"Spring Hill and Weeki Wachee": "Spring Hill, Florida", "Brooksville": "Spring Hill, Florida", "Pasco and Citrus": "Spring Hill, Florida"},
  stayCity: "Spring Hill, Florida",
  around: "Getting around: this is driving country. US 19 runs along the Gulf through Spring Hill and Weeki Wachee, the Suncoast Parkway and US 41 reach Brooksville, and State Road 52 crosses Pasco toward Zephyrhills.",
};
