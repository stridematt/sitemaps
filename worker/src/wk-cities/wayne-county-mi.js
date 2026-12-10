// Dearborn and Wayne County this-weekend page settings (Dec 9 2026; docs/michigan-regions.md, docs/state-autopilot.md).
// Written by tools/regions/mi/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MI/wayne-county), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/wayne-county-mi",
  guide: "/michigan-events/wayne-county/best-christmas-activities",
  stay22: { lat: "42.3223", lng: "-83.1763", v: "Dearborn, Wayne County", c: "wayne-county-mi-this-weekend-map" },
  short: "Wayne County",
  seo: "Wayne County",
  inName: "Dearborn and Wayne County",
  say: "Dearborn and Wayne County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Dearborn, near The Henry Ford. From there Hines Park and LightFest are 15 minutes west, Lincoln Park 15 minutes south and Northville about 25 minutes.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Dearborn, Michigan",
    state: "-mi", stateName: "Michigan",
    links: [["/michigan-events/wayne-county/best-christmas-activities/this-weekend", "Christmas events this weekend: Dearborn and Wayne County", "Saturday and Sunday by area, with times and the forecast"], ["/michigan-events/detroit/best-christmas-activities", "Christmas events in Detroit", "Our city guide"], ["/michigan-events/lansing/best-christmas-activities", "Christmas events in Lansing", "Our city guide"], ["/michigan-events/oakland-macomb/best-christmas-activities", "Christmas events in Oakland and Macomb Counties", "Our region guide"], ["/christmas-events/michigan", "Christmas events across Michigan", "Our Michigan page"], ["/blog/christmas-train-ride-michigan", "Christmas train rides in Michigan", "Christmas at Crossroads in Flint, the North Pole Express in Owosso and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/mi/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /lightfest|fantasyland|greenfield village|holiday nights|light &amp; joy|light & joy|ford house|noel nights|walk of trees|winterfest|maybury|three cedars|jingle bell/i,
  guideSkip: /north pole express|santa train|santa express/i,
  wkLandmark: { name: "Fantasyland in Lincoln Park", re: /fantasyland/i, main: /fantasyland/i },
  landmark: { name: "Wayne County LightFest", re: /lightfest/i, main: /lightfest/i,
    tip: "Wednesday to Sunday, 6 to 10 pm, to December 24 (plus December 21 and 22); $5 a car along Hines Park" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/dearborn|westland|livonia|garden city|redford|inkster/.test(l)) return "Dearborn, Westland and Livonia";
    if (/northville|plymouth|canton|belleville/.test(l)) return "Northville, Plymouth and Belleville";
    if (/lincoln park|taylor|wyandotte|trenton|brownstown|flat rock|woodhaven|southgate|romulus/.test(l)) return "Downriver";
    if (/grosse pointe/.test(l)) return "The Grosse Pointes";
    return "Dearborn, Westland and Livonia"; },
  order: ["Dearborn, Westland and Livonia", "Northville, Plymouth and Belleville", "Downriver", "The Grosse Pointes"],
  unit: "area",
  hub: "dearborn-mi", lat: 42.28, lng: -83.3, r: 0.35, city: "Dearborn and Wayne County", metro: "detroit", state: "/christmas-events/michigan",
  hood: (pc, area) => area,
  intro: ["Wayne County outside the city keeps its Christmas close to home: a $5 drive through Hines Park, a $2 North Pole in Lincoln Park that has opened every year since 1964, farm Santas in Northville and Holiday Nights in Greenfield Village in Dearborn. Matt and Kelsey here, picking the weekend the way we would for our own family, by area, with times, prices and the forecast. Each event was checked on its organizer's page.", "On Saturday, December 12 we would go Downriver: Noel Nights in Trenton from noon for free train rides, Fantasyland in Lincoln Park in the afternoon and LightFest from 6. Sunday we would see Santa at Maybury Farm in Northville in the morning and save the evening for Holiday Nights in Greenfield Village."],
  stay: {"Dearborn, Westland and Livonia": "Dearborn, Michigan", "Northville, Plymouth and Belleville": "Dearborn, Michigan", "Downriver": "Dearborn, Michigan", "The Grosse Pointes": "Dearborn, Michigan"},
  stayCity: "Dearborn, Michigan",
  around: "Getting around: Wayne County is a driving area along I-94, I-96, I-275 and Michigan Avenue. SMART and DDOT buses reach Dearborn, but LightFest is drive-through only and the farms in Northville need a car.",
};
