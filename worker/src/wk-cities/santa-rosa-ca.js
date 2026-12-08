// Santa Rosa this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/santa-rosa-ca.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["95401", "95404"];
const A1 = ["95403"];
const A2 = ["95405", "95409"];
const A3 = ["95407"];
const A4 = ["95448", "95492"];
const A5 = ["94928", "94952", "94954"];
export default {
  base: "/christmas-events/santa-rosa-ca",
  guide: "/california-events/santa-rosa/best-christmas-activities",
  stay22: { lat: "38.4404", lng: "-122.7141", v: "Railroad Square", c: "santa-rosa-this-weekend-map" },
  short: "Santa Rosa",
  // Dec 8 2026: Santa Rosa Beach, Florida and Santa Rosa, New Mexico share the name, so titles and descriptions say Santa Rosa, CA
  seo: "Santa Rosa, CA",
  // Dec 7 2026, Search Console (last 90 days): "santa rosa christmas events" (21), "santa rosa christmas" (6), "events today santa rosa" (1, 1 click)
  demand: /snoopy|ice show|carriage rides|cirque christmas|northern lights|santa sightings|caroling with the symphony/i,
  // Santa Rosa by ZIP (the guide's Events, Dec 7: Luther Burbank Center and the North 9, Railroad Square and Downtown 3, Montgomery Village 1, Roseland 2, Central Santa Rosa 2, Healdsburg 1, Petaluma 1 with no ZIP)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "santa rosa" ? "Railroad Square and Downtown" : /healdsburg|windsor/.test(l) ? "Healdsburg and Windsor" : /petaluma|rohnert park/.test(l) ? "Petaluma and Rohnert Park" : "Beyond Santa Rosa";
    if (A0.includes(z)) return "Railroad Square and Downtown";
    if (A1.includes(z)) return "The Luther Burbank Center and the North";
    if (A2.includes(z)) return "Montgomery Village and the East";
    if (A3.includes(z)) return "Roseland and the Southwest";
    if (A4.includes(z)) return "Healdsburg and Windsor";
    if (A5.includes(z)) return "Petaluma and Rohnert Park";
    return "Beyond Santa Rosa"; },
  order: ["Railroad Square and Downtown", "The Luther Burbank Center and the North", "Montgomery Village and the East", "Roseland and the Southwest", "Healdsburg and Windsor", "Petaluma and Rohnert Park", "Beyond Santa Rosa"],
  unit: "area",
  // r 0.3 reaches Healdsburg and Petaluma; metro "san-francisco-bay-area" is the TR_METROS page for the North Bay: 7 Christmas train rides within 100 miles
  hub: "santa-rosa-ca", lat: 38.4404, lng: -122.7141, r: 0.3, city: "Santa Rosa", metro: "san-francisco-bay-area", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: [`Santa Rosa was home to Charles Schulz, and Snoopy's Home Ice, the rink he built, puts on A Very Merry Ice Show every December, and we're Matt and Kelsey Cecil, the parents who sort Sonoma County's holiday listings for families. Horses pull carriages through Historic Railroad Square, the Luther Burbank Center hosts a Cirque Christmas and its Northern Lights winter art walk, Santa shows up on weekends at Montgomery Village, the Santa Rosa Symphony goes caroling at three library branches, and the parks department runs elf workshops and gingerbread classes, while Healdsburg serves breakfast with Santa. Saturday and Sunday are below, by part of town, with times, prices and weather.`,
    `With kids, we'd skate or see the ice show at Snoopy's Home Ice in the afternoon and take a carriage ride in Railroad Square at dusk, then walk the Northern Lights at the Luther Burbank Center the next evening. With grandparents along, each day plan below stays in town or in one nearby town. For a grown-up night, the Cirque Christmas and dinner downtown make a good evening; the ice show's weekend seats go first.`],
  stay: { "Railroad Square and Downtown": "Railroad Square, Santa Rosa", "The Luther Burbank Center and the North": "Santa Rosa, California", "Montgomery Village and the East": "Montgomery Village, Santa Rosa", "Roseland and the Southwest": "Santa Rosa, California", "Healdsburg and Windsor": "Healdsburg, California", "Petaluma and Rohnert Park": "Petaluma, California", "Beyond Santa Rosa": "Sonoma, California" },
  stayCity: "Santa Rosa, California",
  landmark: { name: "A Very Merry Ice Show at Snoopy's Home Ice", re: /snoopy|merry ice show/i, main: /merry ice show/i, tip: "The weekend shows sell first, so with kids we would book an afternoon show and stop by the Schulz Museum across the street if it's open" },
  around: `Getting around: SMART trains stop at Railroad Square and north Santa Rosa on their way between Larkspur and the airport, and CityBus covers the city. Snoopy's Home Ice and the Schulz Museum are on West Steele Lane in the north, the Luther Burbank Center is just north of them off Highway 101, Montgomery Village is on the east side, and Healdsburg and Petaluma are each about twenty minutes along 101. Check <a href="https://sonomamarintrain.org/" rel="noopener">SMART</a> before you set out.`
};
