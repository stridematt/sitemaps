// Waukegan this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/waukegan-il.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["60064", "60085", "60087", "60088"];
const A1 = ["60031", "36630"];
const A2 = ["60030", "60048", "60060", "60061", "14245"];
const A3 = ["60022", "60035", "60045"];
const A4 = ["60099", "53140", "53142", "53143", "53144"];
export default {
  base: "/christmas-events/waukegan-il",
  guide: "/illinois-events/waukegan/best-christmas-activities",
  stay22: { lat: "42.3636", lng: "-87.8448", v: "Downtown Waukegan", c: "waukegan-this-weekend-map" },
  short: "Waukegan",
  // Dec 7 2026, Search Console (last 90 days): few Waukegan searches reach us yet ("gurnee mills santa"), so the names follow the guide's Lake County events: Snowland at Great Wolf Lodge, the Arctic Express in Grayslake, Dickens of a Holiday in Libertyville
  demand: /arctic express|holiday train|snowland|dickens|lightscape|santa parade|rudolph/i,
  // Waukegan by ZIP (the guide's Events, Dec 7: Waukegan 8, Gurnee 6, Libertyville, Grayslake and Vernon Hills 5, Lake Forest and the North Shore 2, Zion and Kenosha 2 with the one that has no ZIP)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "waukegan" ? "Waukegan" : /north chicago/.test(l) ? "Waukegan" : /gurnee/.test(l) ? "Gurnee" : /libertyville|grayslake|mundelein|vernon hills/.test(l) ? "Libertyville, Grayslake and Vernon Hills" : /lake forest|glencoe|highland park/.test(l) ? "Lake Forest and the North Shore" : /zion|kenosha/.test(l) ? "Zion and Kenosha" : "Beyond Waukegan";
    if (A0.includes(z)) return "Waukegan";
    if (A1.includes(z)) return "Gurnee";
    if (A2.includes(z)) return "Libertyville, Grayslake and Vernon Hills";
    if (A3.includes(z)) return "Lake Forest and the North Shore";
    if (A4.includes(z)) return "Zion and Kenosha";
    return "Beyond Waukegan"; },
  order: ["Waukegan", "Gurnee", "Libertyville, Grayslake and Vernon Hills", "Lake Forest and the North Shore", "Zion and Kenosha", "Beyond Waukegan"],
  unit: "area",
  // r 0.3 reaches Kenosha, Libertyville and Glencoe; two guide events carry wrong ZIPs (Lambs Farm 14245, the Gurnee cookies 36630), so those ZIPs map to their towns. metro "chicago" is the TR_METROS page for the area
  hub: "waukegan-il", lat: 42.3636, lng: -87.8448, r: 0.3, city: "Waukegan", metro: "chicago", state: "/christmas-events/illinois",
  hood: (pc, area) => area,
  intro: [`Waukegan sits at the top of Lake County, and its Christmas weekend reaches from the Genesee Theatre downtown to Gurnee, Libertyville and over the Wisconsin line to Kenosha. We're Matt and Kelsey Cecil, the parents who sort these listings every December: Rudolph the musical at the Jane Addams Center, Snowland inside Great Wolf Lodge, the Arctic Express train in Grayslake, Dickens of a Holiday and a Santa parade in Libertyville, and Lightscape's family nights at the Chicago Botanic Garden in Glencoe. Below is the full weekend by town, with times, prices and the forecast.`,
    `With kids, we'd ride the Arctic Express in Grayslake one morning and spend the afternoon in Libertyville, then give the second day to Gurnee for skating with Santa or Snowland. With grandparents in the car, the day plans below keep each day in the north or the south of the county. For an evening out, the Genesee's holiday film and a walk along the lake make a good night; the Arctic Express sells its weekend seats first. Great Wolf Lodge's Snowland and the skating rink are both in Gurnee off Grand Avenue, so a single Gurnee afternoon covers both.`],
  stay: { "Waukegan": "Waukegan, Illinois", "Gurnee": "Gurnee, Illinois", "Libertyville, Grayslake and Vernon Hills": "Libertyville, Illinois", "Lake Forest and the North Shore": "Lake Forest, Illinois", "Zion and Kenosha": "Kenosha, Wisconsin", "Beyond Waukegan": "Gurnee, Illinois" },
  stayCity: "Waukegan, Illinois",
  landmark: { name: "the Arctic Express in Grayslake", re: /arctic express/i, main: /arctic express holiday train/i, tip: "Weekend rides fill first, so with kids we would book an early one and leave time for hot cocoa in Grayslake after" },
  around: `Getting around: Metra's Union Pacific North line stops in Waukegan, North Chicago, Lake Forest and Glencoe, and the North Central line serves Libertyville and Grayslake. Gurnee, Great Wolf Lodge and Kenosha are a drive, and Grand Avenue near Gurnee Mills backs up on December Saturdays. Waukegan's lakefront and harbor are a short walk from the Genesee Theatre on Genesee Street. The Jane Addams Center and the history museum are on Waukegan's south and central sides, a few minutes from the Genesee, and Lambs Farm sits just off I-94 in Libertyville. Kenosha's lakefront and its history center are about twenty minutes north across the Wisconsin line on Sheridan Road, and Lake Forest's Market Square is about twenty minutes south, so each makes a short side trip rather than a full day. Check <a href="https://metra.com/" rel="noopener">Metra</a> before you set out.`
};
