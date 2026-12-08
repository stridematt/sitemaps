// Mesa this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/mesa-az.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["85201"];
const A1 = ["85202", "85203", "85204", "85210"];
const A2 = ["85205", "85213", "85215"];
const A3 = ["85206", "85207", "85209", "85212"];
export default {
  base: "/christmas-events/mesa-az",
  guide: "/arizona-events/mesa/best-christmas-activities",
  stay22: { lat: "33.4152", lng: "-111.8315", v: "Downtown Mesa", c: "mesa-this-weekend-map" },
  short: "Mesa",
  // Dec 8 2026: Mesa is also a word and a common place name (Grand Junction's Mesa County, Costa Mesa), so titles and descriptions say Mesa, AZ
  seo: "Mesa, AZ",
  // Dec 7 2026, Search Console (last 90 days): "mesa temple lights 2026" (326), "ice skating downtown mesa" (62), "mesa santa express" (59), "polar express mesa az" (36)
  demand: /temple lights|merry main street|santa express|vertuccio|nutcracker|cirque musica|polar express/i,
  // Mesa by ZIP (the guide's Events, Dec 7: Downtown Mesa 11 with the 5 that have no ZIP, Central and West Mesa 5, East Mesa and Gateway 5, North Mesa 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "mesa" ? "Downtown Mesa" : "Beyond Mesa";
    if (A0.includes(z)) return "Downtown Mesa";
    if (A1.includes(z)) return "Central and West Mesa";
    if (A2.includes(z)) return "North Mesa";
    if (A3.includes(z)) return "East Mesa and Gateway";
    return "Beyond Mesa"; },
  order: ["Downtown Mesa", "Central and West Mesa", "North Mesa", "East Mesa and Gateway", "Beyond Mesa"],
  unit: "area",
  // r 0.2 keeps the page to Mesa (Phoenix and Scottsdale have their own pages). metro "mesa" has no TR_METROS page on purpose: 4 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "mesa-az", lat: 33.4152, lng: -111.8315, r: 0.2, city: "Mesa", metro: "mesa", state: "/christmas-events/arizona",
  hood: (pc, area) => area,
  intro: [`Mesa's Christmas runs along Main Street, where Merry Main Street sets up an ice rink, Santa visits and holiday movies on the plaza, and we're Matt and Kelsey Cecil, the parents who sort the East Valley's December listings for families each year. A few blocks east, the Mesa Temple's gardens glow with Christmas lights, the Mesa Santa Express gives kids a short train ride, Vertuccio Farms out east holds its Christmas Fest, the arts center hosts Cirque Musica and a 40th-year Nutcracker, and the libraries and rec centers fill in with crafts and storytimes. The whole weekend is below by area, with times, prices and weather.`,
    `With kids, we'd skate on Main Street and ride the Santa Express by day, then walk the temple lights after dark, and give the second day to Vertuccio Farms. If grandparents are joining, the day plans below keep each day downtown or out east, since Mesa is wide. For a night without the kids, the Nutcracker at the Mesa Arts Center and dinner on Main Street make the evening; the temple lights draw big crowds right after sunset, so go a little later.`],
  stay: { "Downtown Mesa": "Downtown Mesa, Mesa", "Central and West Mesa": "Mesa, Arizona", "North Mesa": "Mesa, Arizona", "East Mesa and Gateway": "Mesa Gateway, Mesa", "Beyond Mesa": "Tempe, Arizona" },
  stayCity: "Mesa, Arizona",
  landmark: { name: "the Mesa Temple Christmas Lights", re: /temple lights/i, main: /mesa temple lights/i, tip: "It's free and busiest right after sunset, so with kids we would come an hour later and walk the gardens slowly" },
  around: `Getting around: Valley Metro light rail runs along Main Street through downtown Mesa, stopping by the Mesa Arts Center and the Merry Main Street rink, and continues west to Tempe and Phoenix. The temple gardens are about a mile east of downtown on Main Street, and Vertuccio Farms and the Gateway area are about thirty minutes east. Mesa Riverview and Tempe Marketplace are short drives west for an indoor break, and Riverview Park has a big playground beside the lake. The Superstition Mountains rise to the east, and on a clear December afternoon they glow pink just before the temple lights come on. Check <a href="https://www.valleymetro.org/" rel="noopener">Valley Metro</a> before you set out.`
};
