// Wheaton and DuPage County this-weekend page settings (Dec 9 2026; docs/illinois-regions.md, docs/state-autopilot.md).
// Written by tools/regions/il/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IL/dupage-county), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/dupage-county-il",
  guide: "/illinois-events/dupage-county/best-christmas-activities",
  stay22: { lat: "41.8661", lng: "-88.1070", v: "Wheaton, DuPage County", c: "dupage-county-il-this-weekend-map" },
  short: "DuPage County",
  seo: "DuPage County",
  inName: "Wheaton and DuPage County",
  say: "Wheaton and DuPage County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Oak Brook, near the lights in Central Park. From there Lombard is 10 minutes west and Wheaton 20.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Wheaton, Illinois",
    state: "-il", stateName: "Illinois",
    links: [["/illinois-events/dupage-county/best-christmas-activities/this-weekend", "Christmas events this weekend: Wheaton and DuPage County", "Saturday and Sunday by area, with times and the forecast"], ["/illinois-events/naperville/best-christmas-activities", "Christmas events in Naperville", "Our city guide"], ["/illinois-events/chicago/best-christmas-activities", "Christmas events in Chicago", "Our city guide"], ["/illinois-events/north-shore/best-christmas-activities", "Christmas events in Evanston and the North Shore", "Our region guide"], ["/illinois-events/northwest-suburbs/best-christmas-activities", "Christmas events in Schaumburg and the Northwest Suburbs", "Our region guide"], ["/illinois-events/fox-valley/best-christmas-activities", "Christmas events in St. Charles and the Fox Valley", "Our region guide"], ["/illinois-events/joliet-southwest-suburbs/best-christmas-activities", "Christmas events in Joliet and the Southwest Suburbs", "Our region guide"], ["/christmas-events/illinois", "Christmas events across Illinois", "Our Illinois page"], ["/blog/christmas-train-ride-illinois", "Christmas train rides in Illinois", "The Happy Holiday Railway in Union, the trolley in South Elgin and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/il/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /winter lights|lilacia|cantigny|kline creek|adams park|flower show|nutcracker|santa house|holly trolley|home for the holidays|hinsdale for the holidays|victorian/i,
  guideSkip: /tree lighting|electric christmas parade|christmas walk|holly jolly fest|happy holiday railway|santa express train|trolley express in south elgin/i,
  wkLandmark: { name: "Lilacia Park Holiday Lights", re: /lights in lilacia park/i, main: /lights in lilacia park/i },
  landmark: { name: "Oak Brook Winter Lights", re: /winter lights at central park/i, main: /winter lights at central park/i,
    tip: "Free, every evening 4:30 to 9:30 pm to January 3, with a sensory friendly half hour from 4" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/wheaton|glen ellyn|lombard|carol stream|bloomingdale|west chicago|winfield|glendale heights|addison/.test(l)) return "Wheaton, Glen Ellyn and Lombard";
    if (/elmhurst|oak brook|hinsdale|downers grove|westmont|darien|woodridge|villa park|bensenville|la grange|western springs/.test(l)) return "Elmhurst, Oak Brook and Hinsdale";
    if (/oak park|berwyn|cicero|forest park|franklin park|brookfield|melrose park|riverside/.test(l)) return "Oak Park, Berwyn and Cicero";
    return "Wheaton, Glen Ellyn and Lombard"; },
  order: ["Wheaton, Glen Ellyn and Lombard", "Elmhurst, Oak Brook and Hinsdale", "Oak Park, Berwyn and Cicero"],
  unit: "area",
  hub: "wheaton-il", lat: 41.86, lng: -88.03, r: 0.25, city: "Wheaton and DuPage County", metro: "chicago", state: "/christmas-events/illinois",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Wheaton and DuPage County, from Wheaton, Glen Ellyn and Lombard to Elmhurst, Oak Brook, Hinsdale and Downers Grove, with Oak Park, Berwyn and Cicero next door. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Free lights are the draw: Winter Lights in Oak Brook, Lilacia Park in Lombard and Adams Park in Wheaton are all on every evening. On Saturday we would see Santa at the W Tent in Wheaton and the Santa House in Glen Ellyn; for two of you, skating at Cantigny before Sunday's light show is the easy pick."],
  stay: {"Wheaton, Glen Ellyn and Lombard": "Wheaton, Illinois", "Elmhurst, Oak Brook and Hinsdale": "Wheaton, Illinois", "Oak Park, Berwyn and Cicero": "Wheaton, Illinois"},
  stayCity: "Wheaton, Illinois",
  around: "Getting around: Metra's Union Pacific West line runs through Elmhurst, Lombard, Glen Ellyn and Wheaton, and the BNSF line through Hinsdale and Downers Grove; the lights in Oak Brook and Lombard are a short drive between them.",
};
