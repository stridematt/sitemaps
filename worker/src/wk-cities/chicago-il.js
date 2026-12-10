// Chicago this-weekend page settings (Dec 7 2026, the second city; how it was built: docs/weekend-cities/chicago-il.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
export default {
  base: "/christmas-events/chicago-il",
  guide: "/illinois-events/chicago/best-christmas-activities",
  stay22: { lat: "41.8827", lng: "-87.6233", v: "the Loop, Chicago", c: "chicago-this-weekend-map" },
  short: "Chicago",
  // Dec 7 2026, Search Console (last 90 days, site-wide): the events people search by name in this city. They come
  // right after the landmark when the weekend page and the guide pick which events to name in their descriptions
  demand: /santaland|tree lighting|zoolights|lightscape|christmas train|santa train|festival of lights/i,
  // the city's four sides by ZIP (Chicago ZIPs are 606xx and 60707, 60827), downtown first; the suburbs last
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!/^606\d\d$/.test(z)) return l === "chicago" && !z ? "Downtown" : "Suburbs";
    const n = +z.slice(3);
    if ([1, 2, 3, 4, 5, 6, 7, 10, 11, 54, 61].includes(n)) return "Downtown";
    if ([13, 14, 18, 25, 26, 30, 31, 34, 40, 41, 45, 46, 56, 57, 59, 60].includes(n)) return "North Side";
    if ([8, 12, 22, 23, 24, 35, 39, 42, 44, 47, 51].includes(n)) return "West Side";
    return "South Side"; },
  order: ["Downtown", "North Side", "West Side", "South Side", "Suburbs"],
  unit: "area",
  hub: "chicago-il", lat: 41.8781, lng: -87.6298, r: 0.35, city: "Chicago", metro: "chicago", state: "/christmas-events/illinois",
  // downtown split for day plans and hotels: the Loop and the lakefront, and the Magnificent Mile side of the river
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Downtown") return area;
    if (["60610", "60611", "60654"].includes(z)) return "River North and the Magnificent Mile";
    if (["60601", "60602", "60603", "60604", "60605", "60606", "60607", "60661"].includes(z)) return "the Loop";
    return "Downtown"; },
  intro: [`In Chicago, every Christmas outing we, Matt and Kelsey, plan with kids starts with one question: is it worth bundling everyone up for? Chicago makes that harder than most cities, because so much of the season happens outside in the cold, and the good stuff is spread from downtown out to the suburbs. This page lists every Christmas event we track in and around Chicago for Saturday and Sunday, with times, prices and the weather, so you can decide over breakfast.`,
    `With kids, we pair one outdoor stop with one warm one: the Christkindlmarket or ZooLights, then a show, a museum or Santa indoors. Heading out as a whole family, grandparents and all? Our day plans below keep each day in one part of town. And if you have a sitter for the evening, look at date night and after dark, where the light displays and holiday shows are, and book anything with a ticket before Friday.`],
  stay: { "the Loop": "The Loop, Chicago", "River North and the Magnificent Mile": "Magnificent Mile, Chicago", "Downtown": "Downtown Chicago, Chicago",
    "North Side": "Lincoln Park, Chicago", "West Side": "West Loop, Chicago", "South Side": "Hyde Park, Chicago", "Suburbs": "Schaumburg, Illinois" },
  stayCity: "Chicago, Illinois",
  landmark: { name: "the Christkindlmarket", re: /christkindl/i, main: /christkindlmarket chicago|daley/i, tip: "Weekend evenings are the busiest time there, so with kids we would go when it opens and leave before dark" },
  around: `Getting around: the L and Metra are the easy way into downtown on a December weekend, and garages near the Christkindlmarket and the Magnificent Mile fill up, so book parking ahead if you drive. Check <a href="https://www.transitchicago.com/alerts/" rel="noopener">the CTA's service alerts</a> before you set out, and dress for the wind off the lake.`
};
