// Melbourne and the Space Coast this-weekend page settings (Dec 9 2026; docs/florida-regions.md, docs/state-autopilot.md).
// Written by tools/regions/fl/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-FL/space-coast), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/space-coast-fl",
  guide: "/florida-events/space-coast/best-christmas-activities",
  stay22: { lat: "28.0836", lng: "-80.6081", v: "Melbourne, Space Coast", c: "space-coast-fl-this-weekend-map" },
  short: "Space Coast",
  seo: "Space Coast",
  inName: "Melbourne and the Space Coast",
  say: "Melbourne and the Space Coast", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Melbourne, near the historic downtown. From there Palm Bay is just south and Cocoa Village is up US 1.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Melbourne, Florida",
    state: "-fl", stateName: "Florida",
    links: [["/florida-events/space-coast/best-christmas-activities/this-weekend", "Christmas events this weekend: Melbourne and the Space Coast", "Saturday and Sunday by area, with times and the forecast"], ["/florida-events/orlando/best-christmas-activities", "Christmas events in Orlando", "Our city guide"], ["/florida-events/sanford/best-christmas-activities", "Christmas events in Sanford and Seminole County", "Our region guide"], ["/florida-events/lake-county/best-christmas-activities", "Christmas events in Clermont and Lake County", "Our region guide"], ["/blog/christmas-train-ride-florida", "Christmas train rides in Florida", "The North Pole Express in Parrish, the Santa Express in Sebring and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/fl/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /parade|holiday lights|jolly days|surfing santas|hot cocoa crawl|carols in the park|gnome|jingle mingle|brunch|extravaganza/i,
  guideSkip: /titusville train|light up rockledge/i,
  wkLandmark: { name: "Cocoa Beach Christmas Boat Parade", re: /cocoa beach christmas boat parade/i, main: /cocoa beach christmas boat parade/i },
  landmark: { name: "Brevard Zoo Holiday Lights", re: /holiday lights in melbourne/i, main: /holiday lights in melbourne/i,
    tip: "Select nights through January 2, 6 to 9 pm, with tickets separate from a daytime zoo visit" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/melbourne|viera|palm bay|west melbourne|sebastian|malabar/.test(l)) return "Melbourne, Viera and Palm Bay";
    if (/cocoa|rockledge|merritt island|cape canaveral|cocoa beach|titusville/.test(l)) return "Cocoa, Rockledge and the beaches";
    return "Melbourne, Viera and Palm Bay"; },
  order: ["Melbourne, Viera and Palm Bay", "Cocoa, Rockledge and the beaches"],
  unit: "area",
  hub: "melbourne-fl", lat: 28.2, lng: -80.68, r: 0.4, city: "Melbourne and the Space Coast", metro: "orlando", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Melbourne and the Space Coast, from Melbourne, Viera and Palm Bay in the south to Cocoa, Rockledge, Cocoa Beach and Titusville up the coast. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is parade day: Melbourne and Cocoa with Rockledge in the morning, then the Cocoa Beach boats and the Titusville floats at 6. For two of you, Carols in the Park at The Avenue Viera is the easy pick. With the kids we would start with pancakes and Santa in Palm Bay."],
  stay: {"Melbourne, Viera and Palm Bay": "Melbourne, Florida", "Cocoa, Rockledge and the beaches": "Melbourne, Florida"},
  stayCity: "Melbourne, Florida",
  around: "Getting around: the Space Coast is a driving area. US 1 and I-95 run the length of Brevard, and the causeways (State Road 520 and the Pineda) cross the Indian River to the beaches.",
};
