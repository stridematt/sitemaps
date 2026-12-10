// Cedar Rapids and Iowa City this-weekend page settings (Dec 10 2026; docs/iowa-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ia/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IA/cedar-rapids-iowa-city), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/cedar-rapids-iowa-city-ia",
  guide: "/iowa-events/cedar-rapids-iowa-city/best-christmas-activities",
  stay22: { lat: "41.9779", lng: "-91.6656", v: "Downtown Cedar Rapids", c: "cedar-rapids-iowa-city-ia-this-weekend-map" },
  short: "Cedar Rapids",
  seo: "Cedar Rapids",
  inName: "Cedar Rapids and Iowa City",
  say: "Cedar Rapids and Iowa City", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in downtown Cedar Rapids for Brucemore and the theatre, or by the Iowa River Landing in Coralville for FilmScene and the Hyatt breakfast. The two are about 30 minutes apart.",
    todoH: "More to book with the family nearby",
    todoP: "An Iowa December is cold and dark by five, so we like one booked indoor stop to go with the light shows. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Cedar Rapids, Iowa",
    state: "-ia", stateName: "Iowa",
    links: [["/iowa-events/cedar-rapids-iowa-city/best-christmas-activities/this-weekend", "Christmas events this weekend: Cedar Rapids and Iowa City", "Saturday and Sunday by area, with times and the forecast"], ["/iowa-events/des-moines/best-christmas-activities", "Christmas events in Des Moines", "Our city guide"], ["/iowa-events/quad-cities/best-christmas-activities", "Christmas events in Davenport and the Quad Cities", "Our region guide"], ["/iowa-events/best-christmas-activities", "Christmas events across Iowa", "Our Iowa state guide"], ["/blog/christmas-train-ride-iowa", "Christmas train rides in Iowa", "The Santa Express in Boone and the North Pole Express in Mount Pleasant"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ia/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /holiday nights|brucemore|skate with santa|christmas in his light|tubachristmas|christmas carol|breakfast with santa|muppet|jingle all the way/i,
  guideSkip: /holiday photo experience|lindale|christmas in his light|christmas carol at theatre|tubachristmas|christkindl|jingle in the junction|holiday promenade|miracle on 86th/i,
  wkLandmark: { name: "Cedar Rapids Skate with Santa", re: /skate with santa/i, main: /skate with santa/i },
  landmark: { name: "Brucemore Holiday Nights", re: /holiday nights/i, main: /holiday nights/i,
    tip: "December 13, 17, 20 to 23 and 27 at the Brucemore mansion in Cedar Rapids, 5 to 8 pm; $18 adults, $10 students 4 and up" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/cedar rapids|marion|hiawatha|robins/.test(l)) return "Cedar Rapids and Marion";
    if (/iowa city|coralville|north liberty/.test(l)) return "Iowa City and Coralville";
    return "Cedar Rapids and Marion"; },
  order: ["Cedar Rapids and Marion", "Iowa City and Coralville"],
  unit: "area",
  hub: "cedar-rapids-ia", lat: 41.83, lng: -91.62, r: 0.35, city: "Cedar Rapids and Iowa City", metro: "cedar-rapids", state: "/christmas-events/iowa",
  hood: (pc, area) => area,
  intro: ["Two cities half an hour apart make one easy December. Matt and Kelsey here, and in the Cedar Rapids and Iowa City corridor we split a weekend between a mansion or a rink on the north end and an old movie house on the south end, with a drive-up light show on the way home. Every event below was checked on its host's own page and grouped by town, with start times, prices and the forecast.", "Saturday, December 12 brings the Merry TubaChristmas to the Cedar Rapids Downtown Library at 3 pm and Jingle All the Way at FilmScene at 4:10. On Sunday, Santa skates at ImOn Ice Arena from 1:30 to 3:30 and Brucemore opens for Holiday Nights from 5 to 8. Christmas in His Light plays its drive-up show at King of Kings Lutheran Church from 5 every night."],
  stay: {"Cedar Rapids and Marion": "Cedar Rapids, Iowa", "Iowa City and Coralville": "Cedar Rapids, Iowa"},
  stayCity: "Cedar Rapids, Iowa",
  around: "Getting around: the corridor is a driving area. I-380 links Cedar Rapids and Iowa City in about 30 minutes, US 151 runs to Marion, and I-80 crosses Coralville; Cedar Rapids Transit and Iowa City Transit run local buses.",
};
