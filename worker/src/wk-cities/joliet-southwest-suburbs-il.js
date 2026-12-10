// Joliet and the Southwest Suburbs this-weekend page settings (Dec 9 2026; docs/illinois-regions.md, docs/state-autopilot.md).
// Written by tools/regions/il/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IL/joliet-southwest-suburbs), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/joliet-southwest-suburbs-il",
  guide: "/illinois-events/joliet-southwest-suburbs/best-christmas-activities",
  stay22: { lat: "41.5250", lng: "-88.0817", v: "Joliet", c: "joliet-southwest-suburbs-il-this-weekend-map" },
  short: "Joliet",
  seo: "Joliet",
  inName: "Joliet and the Southwest Suburbs",
  say: "Joliet and the Southwest Suburbs", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Orland Park, near Orland Square. From there Romeoville and Joliet are about 25 minutes west.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Joliet, Illinois",
    state: "-il", stateName: "Illinois",
    links: [["/illinois-events/joliet-southwest-suburbs/best-christmas-activities/this-weekend", "Christmas events this weekend: Joliet and the Southwest Suburbs", "Saturday and Sunday by area, with times and the forecast"], ["/illinois-events/naperville/best-christmas-activities", "Christmas events in Naperville", "Our city guide"], ["/illinois-events/chicago/best-christmas-activities", "Christmas events in Chicago", "Our city guide"], ["/illinois-events/north-shore/best-christmas-activities", "Christmas events in Evanston and the North Shore", "Our region guide"], ["/illinois-events/northwest-suburbs/best-christmas-activities", "Christmas events in Schaumburg and the Northwest Suburbs", "Our region guide"], ["/illinois-events/dupage-county/best-christmas-activities", "Christmas events in Wheaton and DuPage County", "Our region guide"], ["/illinois-events/fox-valley/best-christmas-activities", "Christmas events in St. Charles and the Fox Valley", "Our region guide"], ["/christmas-events/illinois", "Christmas events across Illinois", "Our Illinois page"], ["/blog/christmas-train-ride-illinois", "Christmas train rides in Illinois", "The Happy Holiday Railway in Union, the trolley in South Elgin and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/il/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /romeoville|world of illumination|wondorland|christmas in the commons|lighting up lemont|holidays on the green|wizards of winter|rialto|santa send-off|nutcracker|holly days|light up trail/i,
  guideSkip: /tree lighting|electric christmas parade|christmas walk|holly jolly fest|happy holiday railway|santa express train|trolley express in south elgin/i,
  wkLandmark: { name: "Winter WondORLAND in Orland Park", re: /winter wondorland/i, main: /winter wondorland/i },
  landmark: { name: "Romeoville Festival of Lights", re: /romeoville festival of lights/i, main: /romeoville festival of lights/i,
    tip: "Nightly 4 to 11 pm to January 3 at Village Hall; drive or walk through" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/joliet|romeoville|lockport|shorewood|crest hill|lemont|minooka|plainfield/.test(l)) return "Joliet, Romeoville and Lockport";
    if (/orland park|tinley park|mokena|new lenox|frankfort|oak forest/.test(l)) return "Orland Park, Tinley Park and New Lenox";
    if (/oak lawn|evergreen park|alsip|homewood|flossmoor|olympia fields|calumet city/.test(l)) return "Oak Lawn and the south suburbs";
    return "Joliet, Romeoville and Lockport"; },
  order: ["Joliet, Romeoville and Lockport", "Orland Park, Tinley Park and New Lenox", "Oak Lawn and the south suburbs"],
  unit: "area",
  hub: "joliet-il", lat: 41.58, lng: -87.88, r: 0.3, city: "Joliet and the Southwest Suburbs", metro: "chicago", state: "/christmas-events/illinois",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Joliet and the southwest suburbs, from Joliet, Romeoville, Lockport and Lemont to Orland Park, Tinley Park, New Lenox and Frankfort, and Oak Lawn and the south suburbs. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday is a free festival day: the Holly Days ice show in Oak Lawn, Holidays on the Green in Frankfort and Winter WondORLAND on the Orland Park Village Green from 5. After dark the Romeoville Festival of Lights is on until 11; for two of you, a show at the Rialto in Joliet is the easy pick."],
  stay: {"Joliet, Romeoville and Lockport": "Joliet, Illinois", "Orland Park, Tinley Park and New Lenox": "Joliet, Illinois", "Oak Lawn and the south suburbs": "Joliet, Illinois"},
  stayCity: "Joliet, Illinois",
  around: "Getting around: this is a driving area along I-55, I-80 and LaGrange Road. Metra's Rock Island and Heritage Corridor lines reach Joliet, and the SouthWest Service stops in Orland Park.",
};
