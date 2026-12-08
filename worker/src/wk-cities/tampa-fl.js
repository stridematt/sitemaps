// Tampa this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/tampa-fl.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["33602", "33603", "33605"];
const A1 = ["33606", "33609", "33611", "33616", "33629"];
const A2 = ["33604", "33610", "33612", "33613", "33617", "33618", "33647"];
const A3 = ["33607", "33614", "33615", "33626", "33634", "33635"];
const A4 = ["33510", "33511", "33527", "33563", "33565", "33566", "33584", "33594", "33596"];
const A5 = ["33543", "33544", "33545", "33558", "33559"];
const A6 = ["33534", "33570", "33572", "33573", "34219"];
export default {
  base: "/christmas-events/tampa-fl",
  guide: "/florida-events/tampa/best-christmas-activities",
  stay22: { lat: "27.9506", lng: "-82.4572", v: "Downtown Tampa and the Riverwalk", c: "tampa-this-weekend-map" },
  short: "Tampa",
  // Dec 7 2026, Search Console (last 90 days): "polar express train ride tampa" (151), "polar express tampa" (146), "tampa christmas parade 2026" (67), "tampa christmas events 2026" (21)
  demand: /polar express|north pole express|christmas parade|boat parade|winter village|christmas town|nutcracker|victorian christmas/i,
  // Tampa by ZIP (the guide's Events, Dec 7: Downtown, Ybor and the Riverwalk 12, North Tampa and Busch Gardens 5, Brandon and the East 5, South Tampa 2, Wesley Chapel 2, Westshore 1, Parrish 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "tampa" ? "Downtown, Ybor and the Riverwalk" : /brandon|plant city|dover|valrico|riverview/.test(l) ? "Brandon and the East" : /wesley chapel|lutz|land o' lakes/.test(l) ? "Wesley Chapel and Pasco" : /parrish|ruskin|apollo beach/.test(l) ? "Parrish and Ruskin" : "Beyond Tampa";
    if (A0.includes(z)) return "Downtown, Ybor and the Riverwalk";
    if (A1.includes(z)) return "South Tampa and Hyde Park";
    if (A2.includes(z)) return "North Tampa and Busch Gardens";
    if (A3.includes(z)) return "Westshore and Town 'n' Country";
    if (A4.includes(z)) return "Brandon and the East";
    if (A5.includes(z)) return "Wesley Chapel and Pasco";
    if (A6.includes(z)) return "Parrish and Ruskin";
    return "Beyond Tampa"; },
  order: ["Downtown, Ybor and the Riverwalk", "South Tampa and Hyde Park", "North Tampa and Busch Gardens", "Westshore and Town 'n' Country", "Brandon and the East", "Wesley Chapel and Pasco", "Parrish and Ruskin", "Beyond Tampa"],
  unit: "area",
  // r 0.4 reaches Plant City, Wesley Chapel and Parrish. metro "tampa" has no TR_METROS page on purpose: 3 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "tampa-fl", lat: 27.9506, lng: -82.4572, r: 0.4, city: "Tampa", metro: "tampa", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, two parents who comb through the Tampa Bay Christmas calendar every December so families can see the whole weekend at once. Tampa's season runs along the Riverwalk and Curtis Hixon Park downtown, where the Winter Village and the lighted boat parade draw the crowds, then spreads out to Busch Gardens' Christmas Town, the Florida Aquarium, Plant City's dinosaurs and the North Pole Express in Parrish. The full weekend list is below: Saturday and Sunday, part of town by part of town, with hours, costs and the weather for each day.`,
    `Our pick with kids: a skate at the Winter Village and a ride on the free streetcar to Ybor one day, and Christmas Town or the aquarium the next. With grandparents in the car, the day plans below keep each day downtown, in North Tampa or out east, never across the whole bay. Without the kids, the Tampa City Ballet's Nutcracker or a walk along the lit Riverwalk to dinner makes the night; the parks' weekend evenings sell out first.`],
  stay: { "Downtown, Ybor and the Riverwalk": "Downtown Tampa, Tampa", "South Tampa and Hyde Park": "Hyde Park, Tampa", "North Tampa and Busch Gardens": "Busch Gardens, Tampa", "Westshore and Town 'n' Country": "Westshore, Tampa", "Brandon and the East": "Brandon, Florida", "Wesley Chapel and Pasco": "Wesley Chapel, Florida", "Parrish and Ruskin": "Apollo Beach, Florida", "Beyond Tampa": "Clearwater, Florida" },
  stayCity: "Tampa, Florida",
  landmark: { name: "the Winter Village at Curtis Hixon Park", re: /winter village/i, main: /winter village, presented/i, tip: "Weekend evenings are the busiest time there, so with kids we would skate in the afternoon and stay for the lights along the river" },
  around: `Getting around: the free TECO Line streetcar links downtown, the Channel District and Ybor City, and the Riverwalk ties the parks and museums together on foot. Busch Gardens, Brandon, Plant City and Wesley Chapel are a drive, and I-275 slows to a crawl on December weekend evenings. Check <a href="https://www.gohart.org/" rel="noopener">HART</a> before you set out.`
};
