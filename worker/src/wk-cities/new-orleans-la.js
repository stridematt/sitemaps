// New Orleans this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/new-orleans-la.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["70112", "70113", "70116", "70130"];
const A1 = ["70115", "70118", "70125"];
const A2 = ["70119", "70122", "70124"];
const A3 = ["70117", "70126", "70127", "70128", "70129"];
const A4 = ["70001", "70002", "70003", "70005", "70006", "70062", "70065", "70123"];   // Dec 10 2026: + Harahan (Louisiana merge)
const A5 = ["70053", "70056", "70058", "70072", "70094", "70114", "70131"];
const A6 = ["70047", "70052", "70068", "70071", "70084", "70070", "70079"];   // Dec 10 2026: + Luling and Norco (Louisiana merge)
// Dec 10 2026: St. Bernard Parish, whose town page (Chalmette) the Louisiana merge brought onto this guide
const A7 = ["70032", "70043", "70085", "70092"];
export default {
  base: "/christmas-events/new-orleans-la",
  guide: "/louisiana-events/new-orleans/best-christmas-activities",
  // Dec 10 2026 (Matt: fix the lowest-CTR big guides; Search Console 28 days): one-week test, landmark first, towns in the description.
  titleTpl: ["New Orleans Christmas Events {yr}: Polar Express and {n1} More"],
  descTpl: ["{n} Christmas events in New Orleans, Metairie and Kenner for {yr}{fr}, with the Polar Express train ride. Dates and prices.", "{n} Christmas events in New Orleans and Metairie for {yr}{fr}, with the Polar Express. Dates and prices."],
  needsLandmark: true,
  stay22: { lat: "29.9511", lng: "-90.0715", v: "the French Quarter", c: "new-orleans-this-weekend-map" },
  short: "New Orleans",
  // Dec 7 2026, Search Console (last 90 days): "polar express new orleans" (2,866) and "polar express new orleans 2026" (663), "new orleans christmas events" (59), "christmas train new orleans" (54), "christmas train ride new orleans" (53)
  demand: /polar express|celebration in the oaks|north pole express|bonfires|christmas village|teddy bear tea|caroling|lights on the lake/i,
  // New Orleans by ZIP (the guide's Events, Dec 7: the French Quarter and the CBD 12 with the one that has no ZIP, Mid City and City Park 5, Metairie and Kenner 4, Uptown and the Garden District 3, Bywater and New Orleans East 2, the River Parishes 2, the West Bank 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "new orleans" ? "The French Quarter and the CBD" : /metairie|kenner/.test(l) ? "Metairie and Kenner" : /gretna|algiers|harvey|marrero/.test(l) ? "The West Bank" : /destrehan|lutcher|gramercy|laplace/.test(l) ? "The River Parishes" : /chalmette|arabi|st\. bernard/.test(l) ? "Chalmette and St. Bernard" : "Beyond New Orleans";
    if (A0.includes(z)) return "The French Quarter and the CBD";
    if (A1.includes(z)) return "Uptown and the Garden District";
    if (A2.includes(z)) return "Mid City and City Park";
    if (A3.includes(z)) return "Bywater and New Orleans East";
    if (A4.includes(z)) return "Metairie and Kenner";
    if (A5.includes(z)) return "The West Bank";
    if (A6.includes(z)) return "The River Parishes";
    if (A7.includes(z)) return "Chalmette and St. Bernard";
    return "Beyond New Orleans"; },
  order: ["The French Quarter and the CBD", "Uptown and the Garden District", "Mid City and City Park", "Bywater and New Orleans East", "Metairie and Kenner", "The West Bank", "The River Parishes", "Chalmette and St. Bernard", "Beyond New Orleans"],
  unit: "area",
  // r 0.35 reaches Metairie, the West Bank and Destrehan; metro "new-orleans" is a TR_METROS page
  hub: "new-orleans-la", lat: 29.9511, lng: -90.0715, r: 0.35, city: "New Orleans", metro: "new-orleans", state: "/christmas-events/louisiana",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, two parents who comb through the New Orleans Christmas calendar every December, where the season has brass bands, Papa Noël and bonfires on the levee. City Park's Celebration in the Oaks, caroling by candlelight in Jackson Square, teddy bear teas in the old hotels and the Polar Express rolling out of the train station carry the city's traditions, with Metairie, the West Bank and the River Parishes adding their own. The rest of this page is the weekend itself: Saturday's and Sunday's events by area, with hours, prices and the weather.`,
    `Our pick with kids: the French Quarter by day for a teddy bear tea and Christmas on Chartres, then Celebration in the Oaks after dark, and the zoo's Papa Noël or the aquarium's Scuba Santa on the other day. With grandparents along, the day plans below keep each day in the Quarter, in Mid City or across the river, so the streetcar can do the work. Without the kids, Jackson Square's caroling and a late dinner in the Quarter make the night; the Polar Express sells its weekend seats first.`],
  stay: { "The French Quarter and the CBD": "French Quarter, New Orleans", "Uptown and the Garden District": "Garden District, New Orleans", "Mid City and City Park": "Mid-City, New Orleans", "Bywater and New Orleans East": "Marigny, New Orleans", "Metairie and Kenner": "Metairie, Louisiana", "The West Bank": "Gretna, Louisiana", "The River Parishes": "Destrehan, Louisiana", "Beyond New Orleans": "Slidell, Louisiana" },
  stayCity: "New Orleans, Louisiana",
  landmark: { name: "the Polar Express in New Orleans", re: /polar express/i, main: /polar express train ride/i, tip: "Weekend rides are the first to sell out, so with kids we would book the earliest one, come in pajamas and ride the streetcar to the station" },
  around: `Getting around: the St. Charles, Canal and Riverfront streetcars cover the Quarter, the CBD, Uptown and City Park, and the Algiers ferry crosses to the West Bank. Metairie, the River Parishes and the lakefront are a drive, and Quarter parking is costly on December weekends. Check <a href="https://www.norta.com/" rel="noopener">RTA</a> before you set out.`
};
