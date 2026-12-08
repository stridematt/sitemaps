// Milwaukee this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/milwaukee-wi.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["53202", "53203", "53204", "53233"];
const A1 = ["53205", "53206", "53209", "53210", "53211", "53212", "53216", "53217", "53218", "53222", "53223", "53224", "53225"];
const A2 = ["53207", "53215", "53219", "53220", "53221", "53228", "53235", "53110", "53129", "53130", "53132", "53172"];
const A3 = ["53213", "53214", "53226", "53227"];
const A4 = ["53005", "53045", "53051", "53066", "53072", "53118", "53119", "53122", "53146", "53151", "53186", "53188"];
const A5 = ["53012", "53024", "53092", "53095", "53097"];
const A6 = ["53108", "53120", "53147"];
export default {
  base: "/christmas-events/milwaukee-wi",
  guide: "/wisconsin-events/milwaukee/best-christmas-activities",
  stay22: { lat: "43.0389", lng: "-87.9065", v: "Downtown Milwaukee", c: "milwaukee-this-weekend-map" },
  short: "Milwaukee",
  // Dec 7 2026, Search Console (last 90 days): "polar express milwaukee" (380), "polar express train ride milwaukee" (280), "christmas train milwaukee" (90), "milwaukee holiday lights festival" (47), "a christmas carol milwaukee"
  demand: /polar express|christmas train|holiday lights|nutcracker|christmas carol|wild lights|christkindl/i,
  // Milwaukee by ZIP (the guide's Events, Dec 7: Downtown and the Third Ward 13 with the 7 that have no ZIP, the North Side 4, Racine, Lake Geneva and East Troy 4, the South Side and Greendale 3, Wauwatosa and West Allis 3, Waukesha County 3, Ozaukee and Washington Counties 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "milwaukee" ? "Downtown and the Third Ward" : /greendale|franklin|greenfield|cudahy|oak creek/.test(l) ? "The South Side and Greendale" : /wauwatosa|west allis/.test(l) ? "Wauwatosa and West Allis" : /brookfield|menomonee falls|waukesha|eagle|new berlin|pewaukee/.test(l) ? "Waukesha County" : /cedarburg|west bend|mequon|grafton/.test(l) ? "Ozaukee and Washington Counties" : /racine|kenosha|lake geneva|east troy|caledonia/.test(l) ? "Racine, Lake Geneva and East Troy" : "Beyond Milwaukee";
    if (A0.includes(z)) return "Downtown and the Third Ward";
    if (A1.includes(z)) return "The North Side";
    if (A2.includes(z)) return "The South Side and Greendale";
    if (A3.includes(z)) return "Wauwatosa and West Allis";
    if (A4.includes(z)) return "Waukesha County";
    if (A5.includes(z)) return "Ozaukee and Washington Counties";
    if (A6.includes(z) || /^53[14]\d\d$/.test(z)) return "Racine, Lake Geneva and East Troy";
    return "Beyond Milwaukee"; },
  order: ["Downtown and the Third Ward", "The North Side", "The South Side and Greendale", "Wauwatosa and West Allis", "Waukesha County", "Ozaukee and Washington Counties", "Racine, Lake Geneva and East Troy", "Beyond Milwaukee"],
  unit: "area",
  // r 0.45 reaches East Troy, Lake Geneva and West Bend; metro "milwaukee" is a TR_METROS page
  hub: "milwaukee-wi", lat: 43.0389, lng: -87.9065, r: 0.45, city: "Milwaukee", metro: "milwaukee", state: "/christmas-events/wisconsin",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, and every December we work through the Milwaukee Christmas calendar for parents, from the Rep's Christmas Carol and the ballet's Nutcracker downtown to the Christmas trains in East Troy and the old farm Christmases at Old World Wisconsin. Milwaukee does the season with a lot of German and small town tradition, Christkindl markets, Santa at the firehouse and lit trolleys around the suburbs. Saturday's and Sunday's events are all below, area by area, each with its start time, its price and the forecast.`,
    `With kids, we would spend one day downtown, a Santa brunch, the Public Museum's European village and a show, and give the other to the East Troy trains or Old World Wisconsin. Grandparents joining? Each day plan below stays in the city or in one county around it, so the driving stays light. For a night out for two, the Rep's Christmas Carol or the symphony's holiday concert makes the simplest plan; the evening trains sell out first.`],
  stay: { "Downtown and the Third Ward": "Historic Third Ward, Milwaukee", "The North Side": "East Side, Milwaukee", "The South Side and Greendale": "Bay View, Milwaukee", "Wauwatosa and West Allis": "Wauwatosa, Wisconsin", "Waukesha County": "Brookfield, Wisconsin", "Ozaukee and Washington Counties": "Cedarburg, Wisconsin", "Racine, Lake Geneva and East Troy": "Lake Geneva, Wisconsin", "Beyond Milwaukee": "Kenosha, Wisconsin" },
  stayCity: "Milwaukee, Wisconsin",
  landmark: { name: "the Christmas trains at East Troy", re: /christmas trains/i, main: /santa.s special evening christmas trains/i, tip: "It's about forty minutes southwest of Milwaukee, so with kids we would book an early evening train and bring mittens for the platform" },
  around: `Getting around: downtown, the Third Ward and the lakefront are walkable, and The Hop streetcar links them, with MCTS buses reaching the neighborhoods. East Troy, Cedarburg, Old World Wisconsin and Lake Geneva are a drive. Check <a href="https://www.ridemcts.com/" rel="noopener">MCTS</a> before you set out, and dress for wind off the lake.`
};
