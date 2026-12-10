// Chandler, Gilbert and the East Valley this-weekend page settings (Dec 10 2026; docs/arizona-regions.md, docs/state-autopilot.md).
// Written by tools/regions/az/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-AZ/east-valley), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/east-valley-az",
  guide: "/arizona-events/east-valley/best-christmas-activities",
  stay22: { lat: "33.3062", lng: "-111.8413", v: "Chandler, East Valley", c: "east-valley-az-this-weekend-map" },
  short: "Chandler",
  seo: "Chandler",
  inName: "Chandler, Gilbert and the East Valley",
  say: "Chandler, Gilbert and the East Valley", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Chandler or downtown Tempe. Gilbert is next door, the lake is in Tempe, and Queen Creek is about 30 minutes southeast.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in the desert has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Chandler, Arizona",
    state: "-az", stateName: "Arizona",
    links: [["/arizona-events/east-valley/best-christmas-activities/this-weekend", "Christmas events this weekend: Chandler, Gilbert and the East Valley", "Saturday and Sunday by area, with times and the forecast"], ["/arizona-events/mesa/best-christmas-activities", "Christmas events in Mesa", "Our city guide"], ["/arizona-events/west-valley/best-christmas-activities", "Christmas events in Glendale, Peoria and the West Valley", "Our region guide"], ["/arizona-events/best-christmas-activities", "Christmas events across Arizona", "Our Arizona state guide"], ["/blog/christmas-train-ride-arizona", "Christmas train rides in Arizona", "The Polar Express in Williams, the Verde Canyon Railroad and the Mesa Santa Express"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/az/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /boat parade|riparian|arizona christmas lights|christmas in the desert|loop of lights|santa paddle|petersen|santa.s house|cowboy christmas|spirit of christmas|mother nature/i,
  guideSkip: /schnepf|world of illumination|reindeer road|tumbleweed|mesa temple|merry main street/i,
  wkLandmark: { name: "Riparian After Dark in Gilbert", re: /riparian after dark/i, main: /riparian after dark/i },
  landmark: { name: "Fantasy of Lights Boat Parade in Tempe", re: /fantasy of lights boat parade/i, main: /fantasy of lights boat parade/i,
    tip: "Free, Saturday, December 12 at Tempe Beach Park; the shore opens at 4 pm and the boats sail after dark" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/tempe/.test(l)) return "Tempe";
    if (/chandler|sun lakes/.test(l)) return "Chandler and Sun Lakes";
    if (/gilbert/.test(l)) return "Gilbert";
    if (/queen creek|san tan valley|apache junction|maricopa/.test(l)) return "Queen Creek and San Tan Valley";
    return "Tempe"; },
  order: ["Tempe", "Chandler and Sun Lakes", "Gilbert", "Queen Creek and San Tan Valley"],
  unit: "area",
  hub: "chandler-az", lat: 33.29, lng: -111.78, r: 0.3, city: "Chandler, Gilbert and the East Valley", metro: "phoenix", state: "/arizona-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["The East Valley does Christmas on water, on farms and on its own streets, and we, Matt and Kelsey, would plan a weekend here around one big night out and a lot of free stops. Tempe Town Lake has the boat parade, Gilbert and Queen Creek have the farms and light trails, and San Tan Valley has a whole neighborhood lit up. Every event below was checked on its host's own page, set out by town with times, prices and the forecast.", "Saturday, December 12 starts on Tempe Town Lake with the Santa Paddle at 10 am and ends there too: the Fantasy of Lights Boat Parade shore party opens at 4 with Santa and a market. Gilbert's Santa Day at Mother Nature's Farm runs 9 to 3, and Friday night brings Glitter on the Green and the first night of Riparian After Dark."],
  stay: {"Tempe": "Chandler, Arizona", "Chandler and Sun Lakes": "Chandler, Arizona", "Gilbert": "Chandler, Arizona", "Queen Creek and San Tan Valley": "Chandler, Arizona"},
  stayCity: "Chandler, Arizona",
  around: "Getting around: the East Valley is a driving area. The Loop 101 and Loop 202 ring Tempe and Chandler, US 60 runs east past Gilbert and Mesa to Apache Junction, and Queen Creek and San Tan Valley are farther southeast. Valley Metro light rail reaches Tempe.",
};
