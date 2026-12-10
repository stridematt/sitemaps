// Fort Wayne and Northeast Indiana this-weekend page settings (Dec 10 2026; docs/indiana-regions.md, docs/state-autopilot.md).
// Written by tools/regions/in/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IN/fort-wayne-area), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/fort-wayne-area-in",
  guide: "/indiana-events/fort-wayne/best-christmas-activities",
  stay22: { lat: "41.0793", lng: "-85.1394", v: "Downtown Fort Wayne", c: "fort-wayne-area-in-this-weekend-map" },
  short: "Fort Wayne",
  seo: "Fort Wayne",
  inName: "Fort Wayne and Northeast Indiana",
  say: "Fort Wayne and Northeast Indiana", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base downtown near Promenade Park. The History Center, Science Central and the conservatory are close, and the zoo is about fifteen minutes north.",
    todoH: "More to book with the family nearby",
    todoP: "An Indiana Christmas weekend has short days and long drives between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Fort Wayne, Indiana",
    state: "-in", stateName: "Indiana",
    links: [["/indiana-events/fort-wayne/best-christmas-activities/this-weekend", "Christmas events this weekend: Fort Wayne and Northeast Indiana", "Saturday and Sunday by area, with times and the forecast"], ["/indiana-events/indianapolis/best-christmas-activities", "Christmas events in Indianapolis", "Our city guide"], ["/indiana-events/hamilton-county/best-christmas-activities", "Christmas events in Carmel, Fishers and Hamilton County", "Our region guide"], ["/indiana-events/southern-indiana/best-christmas-activities", "Christmas events in Clarksville and Southern Indiana", "Our region guide"], ["/indiana-events/best-christmas-activities", "Christmas events across Indiana", "Our Indiana state guide"], ["/blog/christmas-train-ride-indiana", "Christmas train rides in Indiana", "The Polar Express in French Lick, the Reindeer Express in Noblesville and the Indiana Christmas Train"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/in/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /wild lights|gingerbread|santa saturdays|winter wonderlab|night light display|nutcracker|christmas carol|holiday pops|christmas train|boar/i,
  guideSkip: /fantasy of lights|blue jacket|holiday promenade|festival of trees|night of lights/i,
  wkLandmark: { name: "Festival of Gingerbread", re: /festival of gingerbread/i, main: /festival of gingerbread/i },
  landmark: { name: "Fort Wayne Zoo Wild Lights", re: /wild lights/i, main: /wild lights/i,
    tip: "Select nights to January 3, 2027, 5:30 to 9 pm; in December it is open Wednesday to Sunday through December 13, then nightly from December 16 except Christmas Eve and Christmas Day" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/fort wayne/.test(l)) return "Fort Wayne";
    if (/new haven|monroeville/.test(l)) return "New Haven and Monroeville";
    if (/pleasant lake|huntertown/.test(l)) return "North of Fort Wayne";
    return "Fort Wayne"; },
  order: ["Fort Wayne", "New Haven and Monroeville", "North of Fort Wayne"],
  unit: "area",
  hub: "fort-wayne-in", lat: 41.08, lng: -85.14, r: 0.35, city: "Fort Wayne and Northeast Indiana", metro: "indianapolis", state: "/christmas-events/indiana",
  hood: (pc, area) => area,
  intro: ["Fort Wayne puts most of its Christmas within a short drive of downtown, from the zoo and Franke Park on the north side to the museums by the river, and we, Matt and Kelsey, think that makes it one of the easiest December weekends in Indiana for a family with small children. Every event below was checked on its host's own page and is set out by area with start times, prices and the forecast.", "On Saturday, December 12, Santa sits in the Botanical Conservatory from noon to 4, the Festival of Gingerbread fills the Shields Room at The History Center, and Wild Lights opens the zoo at 5:30. The Fort Wayne Ballet's Nutcracker plays its last weekend at the Arts United Center, and the Indiana Christmas Train leaves Pleasant Lake both days."],
  stay: {"Fort Wayne": "Fort Wayne, Indiana", "New Haven and Monroeville": "Fort Wayne, Indiana", "North of Fort Wayne": "Fort Wayne, Indiana"},
  stayCity: "Fort Wayne, Indiana",
  around: "Getting around: Fort Wayne is a driving city. I-69 and I-469 circle it, Coliseum Boulevard links the north side with the zoo and Franke Park, and downtown parking is easy on weekends. Pleasant Lake is about 40 minutes north on I-69, and New Haven is ten minutes east.",
};
