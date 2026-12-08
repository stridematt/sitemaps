// Charlotte this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/charlotte-nc.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["28202", "28203", "28204", "28205", "28206", "28207", "28280"];
const SOUTH = ["28209", "28210", "28211", "28226", "28270", "28277", "28134", "28105", "28104", "28173"];
const WEST = ["28208", "28214", "28216", "28217", "28273", "28278"];
const GASTON = ["28012", "28101", "28120", "28052", "28054", "28056"];
const NORTH = ["28213", "28215", "28262", "28269", "28078", "28031", "28036", "28027", "28025", "28075", "28081", "28083"];
export default {
  base: "/christmas-events/charlotte-nc",
  guide: "/north-carolina-events/charlotte/best-christmas-activities",
  stay22: { lat: "35.2271", lng: "-80.8431", v: "Uptown Charlotte", c: "charlotte-this-weekend-map" },
  short: "Charlotte",
  // Dec 7 2026, Search Console (last 90 days): "polar express charlotte nc" is the city's biggest search by far (1,199
  // impressions), then "light the knights", "uptown holiday market", "southern christmas show", "nutcracker"
  demand: /polar express|light the knights|holiday market|christmas show|nutcracker|christmas train/i,
  // Charlotte by ZIP (the guide's Events, Dec 7: Uptown, South End and NoDa 8 with the one that has no ZIP, South
  // Charlotte 7, West Charlotte 6, Huntersville and Concord 4, Gaston County 2, Beyond 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "charlotte" ? "Uptown, South End and NoDa" : /huntersville|cornelius|davidson|concord|kannapolis/.test(l) ? "Huntersville and Concord" : /belmont|mcadenville|gastonia|mount holly/.test(l) ? "Gaston County" : /pineville|matthews|mint hill|waxhaw/.test(l) ? "South Charlotte and Ballantyne" : "Beyond Charlotte";
    if (CORE.includes(z)) return "Uptown, South End and NoDa";
    if (SOUTH.includes(z)) return "South Charlotte and Ballantyne";
    if (WEST.includes(z)) return "West Charlotte and Steele Creek";
    if (NORTH.includes(z)) return "Huntersville and Concord";
    if (GASTON.includes(z)) return "Gaston County";
    return "Beyond Charlotte"; },
  order: ["Uptown, South End and NoDa", "South Charlotte and Ballantyne", "West Charlotte and Steele Creek", "Huntersville and Concord", "Gaston County", "Beyond Charlotte"],
  unit: "area",
  // r 0.4 reaches McAdenville and Concord; metro "charlotte" is a TR_METROS page
  hub: "charlotte-nc", lat: 35.2271, lng: -80.8431, r: 0.4, city: "Charlotte", metro: "charlotte", state: "/christmas-events/north-carolina",
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Uptown, South End and NoDa") return area;
    return ["28205", "28206"].includes(z) ? "NoDa and Plaza Midwood" : ["28203", "28204", "28207"].includes(z) ? "South End and Midtown" : "Uptown"; },
  intro: [`We're Matt and Kelsey Cecil, and every December we go through the Charlotte Christmas calendar so parents can see the whole weekend at once. Around here the season stretches from Uptown's festival and the ballpark lights out to McAdenville's Christmas Town and the speedway in Concord, with a Polar Express ride an hour north in Spencer. This page lists every Christmas event we track in and around Charlotte for Saturday and Sunday, with times, prices and the weather, so you can plan before the drive.`,
    `With kids, we would spend one day around Uptown and South End, a Santa breakfast, Discovery Place and the lights, and give the other to a bigger trip like Christmas Town U.S.A. or the train. Grandparents in town for the holidays? The day plans further down keep each day around one exit, not the whole of I-485. For a night out for two, a holiday concert Uptown or the drive through the lights in McAdenville is where we would start, and timed tickets go first.`],
  stay: { "Uptown": "Uptown Charlotte, Charlotte", "South End and Midtown": "South End, Charlotte", "NoDa and Plaza Midwood": "NoDa, Charlotte",
    "Uptown, South End and NoDa": "Uptown Charlotte, Charlotte", "South Charlotte and Ballantyne": "Ballantyne, Charlotte", "West Charlotte and Steele Creek": "Steele Creek, Charlotte",
    "Huntersville and Concord": "Huntersville, North Carolina", "Gaston County": "Belmont, North Carolina", "Beyond Charlotte": "Salisbury, North Carolina" },
  stayCity: "Charlotte, North Carolina",
  landmark: { name: "the Polar Express train ride in Spencer", re: /polar express train ride/i, main: /polar express train ride/i, tip: "It's about an hour's drive north of Charlotte, so with kids we would book the earliest ride we could get and come in pajamas" },
  around: `Getting around: the LYNX Blue Line runs from South End through Uptown to University City, and Uptown itself is easy on foot. McAdenville, Concord, Lake Norman and the train in Spencer are easiest by car, and the drive through Christmas Town backs up on weekend nights. Check <a href="https://www.charlottenc.gov/cats" rel="noopener">CATS</a> before you set out.`
};
