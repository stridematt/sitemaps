// Montgomery this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/montgomery-al.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["36104"];
const A1 = ["36106", "36107", "36111"];
const A2 = ["36109", "36116", "36117"];
const A3 = ["36110"];
const A4 = ["36066", "36067"];
const A5 = ["36092", "36093"];
export default {
  base: "/christmas-events/montgomery-al",
  guide: "/alabama-events/montgomery/best-christmas-activities",
  // Dec 10 2026 (Matt: the Alabama SEO upgrade on every region and city guide; Search Console, 28 days): Prattville Christmas lights, Ballpark Lights (searched as Montgomery Biscuits Christmas lights) and Wetumpka; the parade wording in the title drops by itself after December 11.
  // Descriptions name only events on this guide that run well into the season (guideSeo descTpl).
  descTpl: ["{n} Christmas events in Montgomery, Prattville and Millbrook for {yr}{fr}, from carriage rides downtown to A Christmas Carol. Dates and prices.", "{n} Christmas events in Montgomery, Prattville and Millbrook for {yr}{fr}, with dates and prices."],
  h1Things: "Activities and Things to Do with Prattville and Millbrook",
  foundLive: true,
  stay22: { lat: "32.3792", lng: "-86.3077", v: "Downtown Montgomery", c: "montgomery-this-weekend-map" },
  short: "Montgomery",
  // Dec 8 2026, Search Console: Montgomery, Texas and Montgomery Village, Maryland share the name ("montgomery texas christmas parade", "montgomery village tree lighting"), so titles and descriptions say Montgomery, AL
  seo: "Montgomery, AL",
  // Dec 7 2026, Search Console (last 90 days): "prattville christmas parade 2026" (469, not on the guide yet), "montgomery christmas parade 2026" (205), "ballpark lights montgomery al" (46), "montgomery christmas lights"
  demand: /christmas lights festival|ballpark lights|christmas parade|candlelight|christmas on the coosa|main street christmas|elf the musical/i,
  // Montgomery by ZIP (the guide's Events, Dec 7: Downtown 7, East Montgomery 4, Prattville 4, Cloverdale 1, North Montgomery and the Zoo 1, Wetumpka 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "montgomery" ? "Downtown Montgomery" : /prattville/.test(l) ? "Prattville" : /wetumpka/.test(l) ? "Wetumpka" : "Beyond Montgomery";
    if (A0.includes(z)) return "Downtown Montgomery";
    if (A1.includes(z)) return "Old Cloverdale and Midtown";
    if (A2.includes(z)) return "East Montgomery";
    if (A3.includes(z)) return "North Montgomery and the Zoo";
    if (A4.includes(z)) return "Prattville";
    if (A5.includes(z)) return "Wetumpka";
    return "Beyond Montgomery"; },
  order: ["Downtown Montgomery", "Old Cloverdale and Midtown", "East Montgomery", "North Montgomery and the Zoo", "Prattville", "Wetumpka", "Beyond Montgomery"],
  unit: "area",
  // r 0.3 reaches Prattville and Wetumpka. metro "montgomery" has no TR_METROS page on purpose: 2 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "montgomery-al", lat: 32.3792, lng: -86.3077, r: 0.3, city: "Montgomery", metro: "montgomery", state: "/christmas-events/alabama",
  hood: (pc, area) => area,
  intro: [`Montgomery dresses up its capital for December, and we're Matt and Kelsey Cecil, the parents who sort through the city's holiday listings for families each year. The zoo hosts the Christmas Lights Festival, the Biscuits' ballpark downtown fills with Ballpark Lights, the Governor's Mansion opens for candlelight tours, the Capital City Christmas Parade rolls along Dexter Avenue, and the Alabama Shakespeare Festival stages A Christmas Carol, while Prattville's Main Street and Wetumpka's Christmas on the Coosa bring small-town nights close by. The weekend is laid out below by area, each listing with its time, price and forecast.`,
    `With kids, we would give one evening to the zoo's lights and the other to Ballpark Lights, with a carriage ride in Prattville or breakfast with Santa in between. If grandparents are joining, the day plans below keep each day downtown or in Prattville, so the drives stay short. On a night without the kids, the Holiday Pops or Elf the Musical and dinner downtown work well; the zoo's Saturday nights are the busiest.`],
  stay: { "Downtown Montgomery": "Downtown Montgomery, Montgomery", "Old Cloverdale and Midtown": "Cloverdale, Montgomery", "East Montgomery": "EastChase, Montgomery", "North Montgomery and the Zoo": "Montgomery, Alabama", "Prattville": "Prattville, Alabama", "Wetumpka": "Wetumpka, Alabama", "Beyond Montgomery": "Millbrook, Alabama" },
  stayCity: "Montgomery, Alabama",
  landmark: { name: "the Christmas Lights Festival at the Montgomery Zoo", re: /christmas lights festival/i, main: /christmas lights festival/i, tip: "Weekend nights are its busiest, so with kids we would go at opening, see the animals that are out and ride the train before the lines build" },
  around: `Getting around: Montgomery is a driving city, though downtown, the riverfront ballpark and the Capitol are close enough to walk between, and the Montgomery Area Transit System runs buses on the main roads. The zoo, Prattville and Wetumpka are short drives, and the Eastern Boulevard corridor slows on December weekends, so plan each day around one part of town.`
};
