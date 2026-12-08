// Tucson this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/tucson-az.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["85701", "85719", "85721"];
const A1 = ["85705", "85711", "85712", "85716"];
const A2 = ["85710", "85715", "85730", "85747", "85748", "85749", "85750"];
const A3 = ["85706", "85713", "85714", "85746", "85756", "85757"];
const A4 = ["85653", "85658", "85704", "85718", "85735", "85737", "85741", "85742", "85743", "85745", "85755"];
const A5 = ["85614", "85622", "85629"];
export default {
  base: "/christmas-events/tucson-az",
  guide: "/arizona-events/tucson/best-christmas-activities",
  stay22: { lat: "32.2226", lng: "-110.9747", v: "Downtown Tucson", c: "tucson-this-weekend-map" },
  short: "Tucson",
  // Dec 7 2026, Search Console (last 90 days): "winterhaven tucson 2026" (1,216) and "winter haven tucson 2026" (470), "tucson christmas events 2026" (89), "christmas events tucson" (69)
  demand: /winterhaven|zoolights|nutcracker|balloon glow|lightsup|las posadas|old tucson/i,
  // Tucson by ZIP (the guide's Events, Dec 7: Downtown and the University 10 with the one that has no ZIP, Central and Midtown 8, the Foothills and the Northwest 7, the Southside 5, the East Side 3, Sahuarita and Green Valley 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "tucson" ? "Downtown and the University" : /vail/.test(l) ? "The East Side" : /south tucson/.test(l) ? "The Southside" : /oro valley|marana|catalina foothills/.test(l) ? "The Foothills and the Northwest" : /sahuarita|green valley/.test(l) ? "Sahuarita and Green Valley" : "Beyond Tucson";
    if (A0.includes(z)) return "Downtown and the University";
    if (A1.includes(z)) return "Central and Midtown";
    if (A2.includes(z)) return "The East Side";
    if (A3.includes(z)) return "The Southside";
    if (A4.includes(z)) return "The Foothills and the Northwest";
    if (A5.includes(z)) return "Sahuarita and Green Valley";
    return "Beyond Tucson"; },
  order: ["Downtown and the University", "Central and Midtown", "The East Side", "The Southside", "The Foothills and the Northwest", "Sahuarita and Green Valley", "Beyond Tucson"],
  unit: "area",
  // r 0.4 reaches Marana, Oro Valley and Sahuarita. metro "tucson" has no TR_METROS page on purpose: 1 Christmas train ride within 100 miles this season, under TR_METRO_MIN
  hub: "tucson-az", lat: 32.2226, lng: -110.9747, r: 0.4, city: "Tucson", metro: "tucson", state: "/christmas-events/arizona",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, two parents who go through Tucson's Christmas calendar every December, where luminarias sit in the gravel and saguaros wear strings of lights. The city's big tradition is Winterhaven, a whole neighborhood lit up in midtown, and around it you'll find ZooLights at Reid Park, a balloon glow among the planes at Pima Air and Space, Las Posadas processions and Old Tucson's western Yuletide. Further down is every Christmas event we track for the weekend, Saturday first, with times, prices and the weather alongside.`,
    `Our pick with kids: a morning at the Children's Museum or the Mini Time Machine, an early dinner, then Winterhaven or ZooLights once it's dark, and a Ballet Tucson Nutcracker on the other day. If grandparents are joining, the day plans below keep each day in midtown, downtown or the northwest, never all three. On a night with a sitter, Winterhaven's quieter streets after the dinner rush or a concert downtown make a good evening; ZooLights' weekend times fill first.`],
  stay: { "Downtown and the University": "Downtown Tucson, Tucson", "Central and Midtown": "Midtown, Tucson", "The East Side": "East Tucson, Tucson", "The Southside": "Tucson Airport, Tucson", "The Foothills and the Northwest": "Oro Valley, Arizona", "Sahuarita and Green Valley": "Green Valley, Arizona", "Beyond Tucson": "Marana, Arizona" },
  stayCity: "Tucson, Arizona",
  landmark: { name: "the Winterhaven Festival of Lights", re: /winterhaven/i, main: /winterhaven festival of lights/i, tip: "It's a neighborhood walk, and its streets fill up on weekend nights, so with kids we would go just after dark and park a few blocks away" },
  around: `Getting around: the Sun Link streetcar runs from downtown through Fourth Avenue to the university, and Sun Tran buses reach most of the city. Winterhaven, the zoo, Pima Air and Space and Oro Valley are a drive, and Winterhaven's own streets close to through traffic on its busiest nights. Check <a href="https://www.suntran.com/" rel="noopener">Sun Tran</a> before you set out, and bring a jacket: desert nights in December get cold fast.`
};
