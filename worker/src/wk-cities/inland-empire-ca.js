// Rancho Cucamonga and the Inland Empire this-weekend page settings (Dec 9 2026; docs/california-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ca/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CA/inland-empire), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/inland-empire-ca",
  guide: "/california-events/inland-empire/best-christmas-activities",
  stay22: { lat: "34.1064", lng: "-117.5931", v: "Rancho Cucamonga, Inland Empire", c: "inland-empire-ca-this-weekend-map" },
  short: "Inland Empire",
  seo: "Inland Empire",
  inName: "Rancho Cucamonga and the Inland Empire",
  say: "Rancho Cucamonga and the Inland Empire", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Rancho Cucamonga, near Victoria Gardens. From there Ontario is just south and Redlands is out the 10.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Rancho Cucamonga, California",
    state: "-ca", stateName: "California",
    links: [["/california-events/inland-empire/best-christmas-activities/this-weekend", "Christmas events this weekend: Rancho Cucamonga and the Inland Empire", "Saturday and Sunday by area, with times and the forecast"], ["/california-events/riverside/best-christmas-activities", "Christmas events in Riverside", "Our city guide"], ["/california-events/orange-county/best-christmas-activities", "Christmas events in Orange County", "Our region guide"], ["/california-events/long-beach/best-christmas-activities", "Christmas events in Long Beach and the South Bay", "Our region guide"], ["/california-events/san-gabriel-valley/best-christmas-activities", "Christmas events in Pasadena and the San Gabriel Valley", "Our region guide"], ["/california-events/north-county-san-diego/best-christmas-activities", "Christmas events in North County San Diego", "Our region guide"], ["/blog/christmas-train-ride-california", "Christmas train rides in California", "The Polar Express in Perris, Irvine Park Railroad and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ca/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /hayride|snow much fun|guasti|court street|festival of winter|lake arrowhead|boat parade|sing-along/i,
  guideSkip: /reindeer run|ontario christmas parade|victoria gardens/i,
  wkLandmark: { name: "Snow Much Fun Day in Rancho Cucamonga", re: /snow much fun day/i, main: /snow much fun day/i },
  landmark: { name: "Greenspot Farms Christmas Hayride", re: /lighted christmas hayride/i, main: /lighted christmas hayride/i,
    tip: "Free admission; the hayride is $20 for adults and $15 for children, every night through December 23" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/rancho cucamonga|ontario|upland|montclair|chino/.test(l)) return "Rancho Cucamonga, Ontario and Chino";
    if (/fontana|rialto|colton|grand terrace|san bernardino|redlands|mentone|yucaipa/.test(l)) return "Fontana, San Bernardino and Redlands";
    if (/lake arrowhead|big bear|skyforest/.test(l)) return "The mountains";
    return "Rancho Cucamonga, Ontario and Chino"; },
  order: ["Rancho Cucamonga, Ontario and Chino", "Fontana, San Bernardino and Redlands", "The mountains"],
  unit: "area",
  hub: "rancho-cucamonga-ca", lat: 34.1, lng: -117.5, r: 0.35, city: "Rancho Cucamonga and the Inland Empire", metro: "los-angeles", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Rancho Cucamonga and the Inland Empire, from Rancho Cucamonga, Ontario and Chino to Fontana, San Bernardino and Redlands, with Lake Arrowhead up the hill. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is packed: the Reindeer Run in Ontario, Snow Much Fun Day in Rancho Cucamonga and Fontana's Festival of Winter. For two of you, the lighted hayride at Greenspot Farms is the easy pick. With the kids we would start with Mrs. Claus at Victoria Gardens."],
  stay: {"Rancho Cucamonga, Ontario and Chino": "Rancho Cucamonga, California", "Fontana, San Bernardino and Redlands": "Rancho Cucamonga, California", "The mountains": "Rancho Cucamonga, California"},
  stayCity: "Rancho Cucamonga, California",
  around: "Getting around: the Inland Empire is a driving region. The 10 and the 210 run east to west, and the 15 links Ontario with the mountains and the high desert.",
};
