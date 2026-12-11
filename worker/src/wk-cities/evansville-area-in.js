// Evansville this-weekend page settings (Dec 10 2026, Indiana pass 3; docs/indiana-regions.md, docs/weekend-cities/evansville-area-in.md).
// A city-area guide: its base is a placeholder address that never had a page (the key "evansville-area" is not a town slug;
// the D1 move row joins it to the guide by place_id US-IN/evansville-area), so the weekend machinery works as for every guide.
export default {
  base: "/christmas-events/evansville-area-in",
  guide: "/indiana-events/evansville/best-christmas-activities",
  stay22: { lat: "37.9716", lng: "-87.5711", v: "Downtown Evansville", c: "evansville-area-in-this-weekend-map" },
  short: "Evansville",
  seo: "Evansville",
  inName: "Evansville",
  say: "Evansville", placeWord: "city",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay downtown near the riverfront: the Victory Theatre, the Ford Center and the museum on Riverside Drive are close, Acorn Plaza is a short drive west, and Garvin Park is a few minutes north on Main Street.",
    todoH: "More to book with the family nearby",
    todoP: "A December weekend on the Ohio River leaves daylight for a museum, the zoo or a tour. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Evansville, Indiana",
    state: "-in", stateName: "Indiana",
    links: [["/indiana-events/evansville/best-christmas-activities/this-weekend", "Christmas events this weekend: Evansville", "Saturday and Sunday by area, with times and the forecast"],
      ["/indiana-events/evansville/best-christmas-activities", "Christmas events in Evansville", "Our Evansville guide, every event we checked"],
      ["/indiana-events/southern-indiana/best-christmas-activities", "Christmas events in Clarksville and Southern Indiana", "Our region guide, across the river from Louisville"],
      ["/indiana-events/best-christmas-activities", "Christmas events across Indiana", "Our Indiana state guide"],
      ["/blog/christmas-train-ride-indiana", "Christmas train rides in Indiana", "The Polar Express in French Lick and every other ride"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/in/reg_ev.py. The guide leads with Ritzy's
  // Fantasy of Lights, the weekend page with Santa Land (two weekends, free); the parade and Santa Run pages are for events now over.
  demand: /fantasy of lights|santa land|nutcracker|grinch|elf|stories with santa/i,
  guideSkip: /christmas parade|santa run|polar express/i,
  wkLandmark: { name: "Santa Land", re: /santa land/i, main: /santa land/i },
  landmark: { name: "Ritzy's Fantasy of Lights", re: /fantasy of lights/i, main: /fantasy of lights/i,
    tip: "Nightly to January 1 in Garvin Park, 5 to 9 pm (to 10 on Friday and Saturday), $7 a car" },
  // by ZIP: downtown and the riverfront (47708, 47713), everything else (Garvin Park, Acorn Plaza, the branch libraries) around town
  areas: (pc) => /^(47708|47713)$/.test(String(pc || "").trim()) ? "Downtown and the riverfront" : "Around Evansville",
  order: ["Downtown and the riverfront", "Around Evansville"],
  unit: "area",
  hub: "evansville-in", lat: 37.97, lng: -87.56, r: 0.25, city: "Evansville", metro: "evansville", state: "/christmas-events/indiana",
  hood: (pc, area) => area,
  intro: ["Evansville is small enough that a December weekend here can take in the riverfront, the west side and Garvin Park without much driving, and we, Matt and Kelsey, would plan it around the Nut Club's Santa and a slow roll through the lights after dark. Every event below was checked on its host's own page and comes with start times, prices and the forecast. Times are Central.",
    "Santa Land opens at Acorn Plaza on Saturday and Sunday afternoons from 3 to 6, with free photos, cocoa and cookies, and Ballet Indiana dances The Nutcracker at the Victory Theatre on Saturday at 2 and 7 and Sunday at 2. Ritzy's Fantasy of Lights in Garvin Park stays open until 10 on Saturday night."],
  stay: { "Downtown and the riverfront": "Downtown Evansville, Evansville", "Around Evansville": "Evansville, Indiana" },
  stayCity: "Evansville, Indiana",
  around: "Getting around: Evansville is a driving city. The Lloyd Expressway crosses town east to west, Main Street runs north from downtown to Garvin Park, and Acorn Plaza is on the west side at 10th and Franklin Street. Downtown parking is easy on weekends.",
};
