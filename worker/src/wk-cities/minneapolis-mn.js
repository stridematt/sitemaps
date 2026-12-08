// Minneapolis this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/minneapolis-mn.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["55401", "55402", "55415"];
const A1 = ["55403", "55404", "55405"];
const A2 = ["55406", "55407", "55408", "55409"];
const A3 = ["55414", "55455"];
export default {
  base: "/christmas-events/minneapolis-mn",
  guide: "/minnesota-events/minneapolis/best-christmas-activities",
  stay22: { lat: "44.9778", lng: "-93.2650", v: "Downtown Minneapolis", c: "minneapolis-this-weekend-map" },
  short: "Minneapolis",
  // Dec 7 2026, Search Console (last 90 days): "holly trolley minneapolis" (133, 15 clicks) and "holly trolly minneapolis" (44), "christmas events minneapolis 2026" (103), "polar express minneapolis" (69), "christmas train minneapolis" (41)
  demand: /trolley|nutcracker|grinch|christmas carol|home alone|solstice|gingerbread|charlie brown/i,
  // Minneapolis by ZIP (the guide's Events, Dec 7: Downtown and the Mill District 7 with the 4 that have no ZIP, Loring Park and the Children's Theatre 3, South Minneapolis 2, the University 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "minneapolis" ? "Downtown and the Mill District" : "Beyond Minneapolis";
    if (A0.includes(z)) return "Downtown and the Mill District";
    if (A1.includes(z)) return "Loring Park and the Children's Theatre";
    if (A2.includes(z)) return "South Minneapolis";
    if (A3.includes(z)) return "The University";
    return "Beyond Minneapolis"; },
  order: ["Downtown and the Mill District", "Loring Park and the Children's Theatre", "South Minneapolis", "The University", "Beyond Minneapolis"],
  unit: "area",
  // r 0.15 keeps the page to Minneapolis (Saint Paul has its own page); metro "minneapolis-st-paul" is a TR_METROS page
  hub: "minneapolis-mn", lat: 44.9778, lng: -93.265, r: 0.15, city: "Minneapolis", metro: "minneapolis-st-paul", state: "/christmas-events/minnesota",
  hood: (pc, area) => area,
  intro: [`Minneapolis keeps a lot of its Christmas indoors and onstage, which suits a Minnesota December, and we're Matt and Kelsey Cecil, two parents who read through the city's holiday listings for families every year. The Children's Theatre stages the Grinch, the Guthrie plays A Christmas Carol, the State Theatre hosts Loyce Houlton's Nutcracker Fantasy, Northrop holds two more Nutcrackers, and the Minnesota Orchestra plays Home Alone in concert, while a heated trolley tours the city's best light displays and the American Swedish Institute celebrates the winter solstice. Below is the full weekend by area, with times, prices and the weather.`,
    `With kids, our weekend would be the Children's Theatre's Grinch one afternoon and the heated trolley light tour after dark, with the American Swedish Institute or Midtown Global Market's Santa on the second day. With grandparents along, the day plans below keep each day downtown or in South Minneapolis, close to warm places. Without the kids, the Guthrie's A Christmas Carol and dinner in the Mill District make the evening; the trolley tours and the Grinch sell their weekend seats first.`],
  stay: { "Downtown and the Mill District": "Downtown Minneapolis, Minneapolis", "Loring Park and the Children's Theatre": "Loring Park, Minneapolis", "South Minneapolis": "Uptown, Minneapolis", "The University": "University of Minnesota, Minneapolis", "Beyond Minneapolis": "Bloomington, Minnesota" },
  stayCity: "Minneapolis, Minnesota",
  landmark: { name: "the heated trolley Christmas light tour", re: /trolley/i, main: /christmas light tour/i, tip: "The tours sell out on weekends, so with kids we would book an early one, bring a blanket anyway and eat dinner before boarding" },
  around: `Getting around: the Blue Line light rail runs from downtown south toward the airport and the Mall of America, and the skyway links much of downtown, so you can reach the State Theatre and the Orpheum without going outside. The Guthrie and the Mill District are at the river's edge, the Children's Theatre is beside the art museum south of Loring Park, and Northrop is on the university campus across the river. Check <a href="https://www.metrotransit.org/" rel="noopener">Metro Transit</a> before you set out, and dress for real cold.`
};
