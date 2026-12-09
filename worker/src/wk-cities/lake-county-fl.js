// Clermont and Lake County this-weekend page settings (Dec 9 2026; docs/florida-regions.md, docs/state-autopilot.md).
// Written by tools/regions/fl/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-FL/lake-county), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/lake-county-fl",
  guide: "/florida-events/lake-county/best-christmas-activities",
  stay22: { lat: "28.5494", lng: "-81.7729", v: "Clermont, Lake County", c: "lake-county-fl-this-weekend-map" },
  short: "Lake County",
  seo: "Lake County",
  inName: "Clermont and Lake County",
  say: "Clermont and Lake County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Clermont, near Lake Minneola. From there Winter Garden is a short drive east and Leesburg is up US 27.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Clermont, Florida",
    state: "-fl", stateName: "Florida",
    links: [["/florida-events/lake-county/best-christmas-activities/this-weekend", "Christmas events this weekend: Clermont and Lake County", "Saturday and Sunday by area, with times and the forecast"], ["/florida-events/orlando/best-christmas-activities", "Christmas events in Orlando", "Our city guide"], ["/florida-events/sanford/best-christmas-activities", "Christmas events in Sanford and Seminole County", "Our region guide"], ["/florida-events/space-coast/best-christmas-activities", "Christmas events in Melbourne and the Space Coast", "Our region guide"], ["/blog/christmas-train-ride-florida", "Christmas train rides in Florida", "The North Pole Express in Parrish, the Santa Express in Sebring and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/fl/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /parade|holly jolly|every christmas story|block party|winter fest|festive friday|nutcracker|hometown christmas/i,
  guideSkip: /light up the villages|light up lady lake|light up mount dora|light up clermont|mount dora lighted boat|winter garden aglow/i,
  wkLandmark: { name: "Groveland Christmas Parade", re: /groveland 35th annual christmas parade/i, main: /groveland 35th annual christmas parade/i },
  landmark: { name: "Leesburg Christmas Parade", re: /leesburg christmas festival/i, main: /leesburg christmas festival/i,
    tip: "Saturday, December 12: the festival opens at 1 pm and the parade starts at 6 pm on Main Street" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/clermont|minneola|groveland|montverde|mascotte/.test(l)) return "Clermont, Minneola and Groveland";
    if (/winter garden|windermere|horizon west|ocoee/.test(l)) return "Winter Garden and Windermere";
    if (/leesburg|eustis|tavares|mount dora|umatilla|fruitland park/.test(l)) return "Leesburg, Eustis and Tavares";
    if (/the villages|lady lake|wildwood/.test(l)) return "The Villages and Wildwood";
    return "Clermont, Minneola and Groveland"; },
  order: ["Clermont, Minneola and Groveland", "Winter Garden and Windermere", "Leesburg, Eustis and Tavares", "The Villages and Wildwood"],
  unit: "area",
  hub: "clermont-fl", lat: 28.72, lng: -81.8, r: 0.4, city: "Clermont and Lake County", metro: "orlando", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Clermont and Lake County, from Clermont, Minneola and Groveland with Winter Garden next door, up to Leesburg, Eustis, Tavares and Umatilla, and on to The Villages. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is the big day here, with parades in Umatilla, Groveland, Leesburg and Minneola and a free arts and crafts festival in The Villages. For two of you, the Melon Patch Players' Christmas comedy in Leesburg is the easy pick. With the kids we would start at the Groveland parade."],
  stay: {"Clermont, Minneola and Groveland": "Clermont, Florida", "Winter Garden and Windermere": "Clermont, Florida", "Leesburg, Eustis and Tavares": "Clermont, Florida", "The Villages and Wildwood": "Clermont, Florida"},
  stayCity: "Clermont, Florida",
  around: "Getting around: Lake County is a driving county. State Road 50 links Winter Garden, Clermont and Groveland, US 27 runs north to Leesburg, and US 441 joins Leesburg, Tavares, Eustis and Mount Dora.",
};
