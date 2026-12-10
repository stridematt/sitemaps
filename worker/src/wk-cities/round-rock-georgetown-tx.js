// Round Rock, Georgetown and Cedar Park this-weekend page settings (Dec 10 2026; docs/texas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/tx/fin/mk_wk2.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-TX/round-rock-georgetown), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/round-rock-georgetown-tx",
  guide: "/texas-events/round-rock-georgetown/best-christmas-activities",
  stay22: { lat: "30.5083", lng: "-97.6789", v: "Round Rock", c: "round-rock-georgetown-tx-this-weekend-map" },
  short: "Round Rock",
  seo: "Round Rock",
  inName: "Round Rock, Georgetown and Cedar Park",
  say: "Round Rock, Georgetown and Cedar Park", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Round Rock, near Dell Diamond. Georgetown is fifteen minutes up I-35 and Cedar Park is twenty minutes west.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Round Rock, Texas",
    state: "-tx", stateName: "Texas",
    links: [["/texas-events/round-rock-georgetown/best-christmas-activities/this-weekend", "Christmas events this weekend: Round Rock, Georgetown and Cedar Park", "Saturday and Sunday by area, with times and the forecast"], ["/texas-events/austin/best-christmas-activities", "Christmas events in Austin", "Our city guide"], ["/texas-events/best-christmas-activities", "Christmas events across Texas", "Our state guide, with every city and region guide"], ["/texas-events/woodlands-katy/best-christmas-activities", "Christmas events in The Woodlands, Katy and Spring", "Our region guide"], ["/texas-events/galveston-pearland/best-christmas-activities", "Christmas events in Galveston, Pearland and Sugar Land", "Our region guide"], ["/texas-events/new-braunfels-san-marcos/best-christmas-activities", "Christmas events in New Braunfels, San Marcos and Boerne", "Our region guide"], ["/blog/christmas-train-ride-texas", "Christmas train rides in Texas", "The Polar Express in Galveston and Palestine, the North Pole Flyer from Bertram and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/tx/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /light park|trail of cheer|carriage rides|sweet eats|sky trail|light up your night|drone show|candlelight christmas|trail of lights|jingle house/i,
  guideSkip: /bass pro|lighting of the square|tree lighting|light up the lake|pfestival/i,
  wkLandmark: { name: "Trail of Cheer", re: /trail of cheer/i, main: /trail of cheer/i },
  landmark: { name: "Dell Diamond Light Park", re: /the light park at dell diamond/i, main: /the light park at dell diamond/i,
    tip: "Nightly from November 6 to January 3, priced by the car" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/round rock|pflugerville|manor/.test(l)) return "Round Rock and Pflugerville";
    if (/georgetown|hutto/.test(l)) return "Georgetown and Hutto";
    if (/cedar park|leander/.test(l)) return "Cedar Park and Leander";
    if (/lakeway|bee cave/.test(l)) return "Lakeway";
    return "Round Rock and Pflugerville"; },
  order: ["Round Rock and Pflugerville", "Georgetown and Hutto", "Cedar Park and Leander", "Lakeway"],
  unit: "area",
  hub: "round-rock-tx", lat: 30.55, lng: -97.75, r: 0.35, city: "Round Rock, Georgetown and Cedar Park", metro: "austin", state: "/christmas-events/texas",
  hood: (pc, area) => area,
  intro: ["North of Austin the weekend splits between ballpark lights, a free indoor trail and two old courthouse squares, and Matt and Kelsey sorted it town by town for families who live up the 183 or along I-35. We read every event on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is full: Holiday in the Park at Cat Hollow in Round Rock, the donkeys at Berry Springs Park in Georgetown, a stocking craft at the Hutto library and the Fritz Park market with its drone show. On Sunday the Lakeway Nutcracker and the Cedar Park homecoming concert are both free. The Light Park and the Trail of Cheer are open every night."],
  stay: {"Round Rock and Pflugerville": "Round Rock, Texas", "Georgetown and Hutto": "Round Rock, Texas", "Cedar Park and Leander": "Round Rock, Texas", "Lakeway": "Round Rock, Texas"},
  stayCity: "Round Rock, Texas",
  around: "Getting around: this is a driving area. I-35 runs north from Austin through Round Rock to Georgetown, the 183 and the 183A Toll go up to Cedar Park and Leander, the 130 Toll links Pflugerville and Hutto, and Lakeway is out Highway 71 or RM 620.",
};
