// Davenport and the Quad Cities this-weekend page settings (Dec 10 2026; docs/iowa-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ia/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IA/quad-cities), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/quad-cities-ia",
  guide: "/iowa-events/quad-cities/best-christmas-activities",
  stay22: { lat: "41.5236", lng: "-90.5776", v: "Downtown Davenport", c: "quad-cities-ia-this-weekend-map" },
  short: "Quad Cities",
  seo: "Davenport",
  inName: "Davenport and the Quad Cities",
  say: "Davenport and the Quad Cities", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in downtown Davenport by the river. Fejervary Park and the Putnam are ten minutes west, the Family Museum in Bettendorf about 15 minutes east, and Rock Island just across the bridge.",
    todoH: "More to book with the family nearby",
    todoP: "An Iowa December is cold and dark by five, so we like one booked indoor stop to go with the light shows. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Davenport, Iowa",
    state: "-ia", stateName: "Iowa",
    links: [["/iowa-events/quad-cities/best-christmas-activities/this-weekend", "Christmas events this weekend: Davenport and the Quad Cities", "Saturday and Sunday by area, with times and the forecast"], ["/iowa-events/des-moines/best-christmas-activities", "Christmas events in Des Moines", "Our city guide"], ["/iowa-events/cedar-rapids-iowa-city/best-christmas-activities", "Christmas events in Cedar Rapids and Iowa City", "Our region guide"], ["/iowa-events/best-christmas-activities", "Christmas events across Iowa", "Our Iowa state guide"], ["/blog/christmas-train-ride-iowa", "Christmas train rides in Iowa", "The Santa Express in Boone and the North Pole Express in Mount Pleasant"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ia/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /train mountain|fejervary|polar express|skate with santa|breakfast with santa|jammie jam|letters to the north pole|glow skate/i,
  guideSkip: /polar express pajama|fejervary|festival of trees|christkindl|jingle in the junction|holiday promenade|miracle on 86th/i,
  wkLandmark: { name: "Letters to the North Pole in Davenport", re: /letters to the north pole/i, main: /letters to the north pole/i },
  landmark: { name: "Family Museum Train Mountain", re: /train mountain/i, main: /train mountain/i,
    tip: "Monday to Saturday to December 24 at the Family Museum in Bettendorf, during museum hours (closed Sundays); included with admission" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/davenport/.test(l)) return "Davenport";
    if (/bettendorf/.test(l)) return "Bettendorf";
    if (/rock island|moline|east moline/.test(l)) return "Rock Island and Moline";
    return "Davenport"; },
  order: ["Davenport", "Bettendorf", "Rock Island and Moline"],
  unit: "area",
  hub: "davenport-ia", lat: 41.54, lng: -90.53, r: 0.3, city: "Davenport and the Quad Cities", metro: "quad-cities", state: "/christmas-events/iowa",
  hood: (pc, area) => area,
  intro: ["Our Quad Cities weekends follow the river: Davenport and Bettendorf on the Iowa bank, Rock Island a bridge away. Matt and Kelsey here, and for this corner of the Mississippi we sort the season by what you can do after a day of school or work, from a park light show you watch from the car to a museum hall of trains. Every event below was checked on its host's own page and grouped by town, with start times, prices and the forecast.", "On Saturday, December 12 the Family Museum in Bettendorf has its holiday windows and Train Mountain open until 5, and the Davenport library's Eastern branch shows Home Alone to teens from 2 while they build gingerbread houses. Letters to the North Pole can go in the box at The River's Edge or Vander Veer Conservatory through Sunday, and Fejervary Park's light show starts every half hour from 5 both nights."],
  stay: {"Davenport": "Davenport, Iowa", "Bettendorf": "Davenport, Iowa", "Rock Island and Moline": "Davenport, Iowa"},
  stayCity: "Davenport, Iowa",
  around: "Getting around: the Quad Cities are a driving area. I-74 crosses the Mississippi between Bettendorf and Moline, I-280 loops around the west side, and downtown Davenport and Rock Island are a short hop across the river; Davenport CitiBus and Quad Cities MetroLINK run local buses.",
};
