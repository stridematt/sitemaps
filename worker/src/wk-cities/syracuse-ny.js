// Syracuse this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/syracuse-ny.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["13202", "13204", "13205", "13210"];
const A1 = ["13203", "13206", "13208", "13224"];
const A2 = ["13088", "13090"];
const A3 = ["13027"];
const A4 = ["13066", "13104"];
export default {
  base: "/christmas-events/syracuse-ny",
  guide: "/new-york-events/syracuse/best-christmas-activities",
  stay22: { lat: "43.0481", lng: "-76.1474", v: "Downtown Syracuse", c: "syracuse-this-weekend-map" },
  short: "Syracuse",
  // Dec 7 2026, Search Console (last 90 days): "syracuse tree lighting 2026" (1,001, not on the guide yet) and "syracuse christmas tree lighting 2026" (55), "christmas events syracuse ny" (54, 7 clicks), "syracuse christmas events" (28)
  demand: /lights on the lake|nutcracker|holiday pops|gingerbread gallery|the snowman|tree lighting|secret of christmas/i,
  // Syracuse by ZIP (the guide's Events, Dec 7: Downtown Syracuse 5 with the one that has no ZIP, the North and East Side 2, Liverpool 3, Baldwinsville 4, Fayetteville 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "syracuse" ? "Downtown Syracuse" : /liverpool/.test(l) ? "Liverpool and Onondaga Lake" : /baldwinsville/.test(l) ? "Baldwinsville" : /fayetteville|manlius/.test(l) ? "Fayetteville and Manlius" : /auburn|oswego|brewerton/.test(l) ? "Auburn, Oswego and Brewerton" : "Beyond Syracuse";
    if (A0.includes(z)) return "Downtown Syracuse";
    if (A1.includes(z)) return "The North and East Side";
    if (A2.includes(z)) return "Liverpool and Onondaga Lake";
    if (A3.includes(z)) return "Baldwinsville";
    if (A4.includes(z)) return "Fayetteville and Manlius";
    // Dec 10 2026, New York pass 2: Auburn, Oswego and Brewerton events are cards on this guide now (docs/new-york-regions.md)
    if (["13021", "13126", "13029"].includes(z)) return "Auburn, Oswego and Brewerton";
    return "Beyond Syracuse"; },
  order: ["Downtown Syracuse", "The North and East Side", "Liverpool and Onondaga Lake", "Baldwinsville", "Fayetteville and Manlius", "Auburn, Oswego and Brewerton", "Beyond Syracuse"],
  unit: "area",
  // r 0.25 reaches Liverpool, Baldwinsville and Manlius. metro "syracuse": 6 Christmas train rides run within 100 miles this season, enough for a metro train page, but there is no TR_METROS entry yet (a trains.js PR)
  hub: "syracuse-ny", lat: 43.0481, lng: -76.1474, r: 0.25, city: "Syracuse", metro: "syracuse", state: "/christmas-events/new-york",
  hood: (pc, area) => area,
  intro: [`Syracuse has real snow most Decembers, and its Christmas leans on it, and we're Matt and Kelsey Cecil, two parents who keep track of central New York's holiday listings for families. The drive-through Lights on the Lake winds along Onondaga Lake Park in Liverpool, the Erie Canal Museum fills with a gingerbread gallery, Symphoria plays its Holiday Pops, the Nutcracker and The Snowman come to the stage, while Baldwinsville and Fayetteville libraries host Santa, gingerbread classes and scavenger hunts. Here is all of Saturday and Sunday, by area, with times, prices and the weather.`,
    `Our idea of a weekend with kids here: a morning gingerbread class or library Santa in Baldwinsville or Fayetteville, the gingerbread gallery downtown after lunch, and Lights on the Lake from the warm car once it's dark. Bringing grandparents? The day plans below keep each day downtown or in one suburb, which matters on snowy roads. For grown-ups, the Holiday Pops and dinner in Armory Square make the night; Lights on the Lake's weekend line gets long after seven.`],
  stay: { "Downtown Syracuse": "Armory Square, Syracuse", "The North and East Side": "Syracuse, New York", "Liverpool and Onondaga Lake": "Liverpool, New York", "Baldwinsville": "Baldwinsville, New York", "Fayetteville and Manlius": "Fayetteville, New York", "Beyond Syracuse": "Skaneateles, New York" },
  stayCity: "Syracuse, New York",
  landmark: { name: "Lights on the Lake at Onondaga Lake Park", re: /lights on the lake/i, main: /lights on the lake in liverpool/i, tip: "It's a drive-through along the lake, and the line is longest after seven on weekends, so with kids we would go right at dusk with snacks in the car" },
  around: `Getting around: downtown Syracuse, Armory Square, the Civic Center and the Erie Canal Museum are a short walk apart, and Centro buses run out to the suburbs. Onondaga Lake Park and Liverpool are about fifteen minutes north on I-81, Baldwinsville is about twenty minutes northwest, and Fayetteville and Manlius are about fifteen minutes east. Lake-effect snow can close roads quickly, so watch the forecast. Clinton Square downtown holds an outdoor skating rink in winter beside the Erie Canal Museum, a short walk from Armory Square's restaurants. Destiny USA, the big mall by Onondaga Lake, is a warm place to wait out a storm, and Onondaga Lake Park's paved trail runs past the lights during the day. Check <a href="https://www.centro.org/" rel="noopener">Centro</a> before you set out.`
};
