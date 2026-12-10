// Cleveland this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/cleveland-oh.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["44113", "44114"];
const A1 = ["44103", "44115"];
const A2 = ["44106"];
const A3 = ["44104", "44108", "44110", "44112"];
const A4 = ["44102", "44109", "44111", "44144"];
const A5 = ["44125", "44131", "44141"];
export default {
  base: "/christmas-events/cleveland-oh",
  guide: "/ohio-events/cleveland/best-christmas-activities",
  stay22: { lat: "41.4993", lng: "-81.6944", v: "Downtown Cleveland", c: "cleveland-this-weekend-map" },
  short: "Cleveland",
  // Dec 7 2026, Search Console (last 90 days): "polar express cleveland" (1,069) and "cleveland polar express 2026" (55), "cleveland christmas events 2026" (98), "polar express train ride cleveland" (47), "christmas things to do in cleveland with kids" (13, 3 clicks)
  demand: /wild winter lights|polar express|tower city|tropical holiday|nutcracker|christmas carol|cleveland orchestra|north pole adventure/i,
  // Cleveland by ZIP (the guide's Events, Dec 7: Downtown and Tower City 6, University Circle 4, Playhouse Square 2, the East Side 3, Brooklyn and Independence 2, and Wild Winter Lights with no ZIP)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "cleveland" ? "Downtown and Tower City" : /brooklyn/.test(l) ? "The West Side and the Zoo" : /independence|brecksville/.test(l) ? "Independence and the South Suburbs" : "Beyond Cleveland";
    if (A0.includes(z)) return "Downtown and Tower City";
    if (A1.includes(z)) return "Playhouse Square and Midtown";
    if (A2.includes(z)) return "University Circle";
    if (A3.includes(z)) return "The East Side";
    if (A4.includes(z)) return "The West Side and the Zoo";
    if (A5.includes(z)) return "Independence and the South Suburbs";
    // Dec 10 2026 (Ohio state autopilot): the suburbs the merge brought onto this guide get their own areas
    if (["44118", "44120", "44121", "44122", "44124", "44143"].includes(z)) return "The East Side";
    if (["44022", "44023", "44057", "44060", "44077", "44092", "44094", "44095"].includes(z)) return "Lake County and Chagrin Falls";
    if (/^440(1[12]|3[5-9]|5[2-5])$/.test(z)) return "Lorain County";
    if (/^441(0[67]|1[67]|2[69]|3[0-8]|4[0-79])$/.test(z) || /^440(17|70)$/.test(z)) return "The West and South Suburbs";
    return "Beyond Cleveland"; },
  order: ["Downtown and Tower City", "Playhouse Square and Midtown", "University Circle", "The East Side", "The West Side and the Zoo", "Independence and the South Suburbs", "The West and South Suburbs", "Lorain County", "Lake County and Chagrin Falls", "Beyond Cleveland"],
  unit: "area",
  // r 0.2 keeps the page to Cleveland and its inner suburbs (Akron has its own page); metro "cleveland" is a TR_METROS page
  hub: "cleveland-oh", lat: 41.4993, lng: -81.6944, r: 0.2, city: "Cleveland", metro: "cleveland", state: "/christmas-events/ohio",
  hood: (pc, area) => area,
  intro: [`Cleveland spends December between Tower City's old train station downtown and the museums of University Circle, and we're Matt and Kelsey Cecil, two parents who go through the city's holiday listings for families every year. Tower City for the Holidays fills the station with lights and shows, the zoo glows with Wild Winter Lights, the Botanical Garden warms up with its Tropical Holiday, the Orchestra plays its holiday concerts at Severance, and Playhouse Square stages A Christmas Carol and the Nutcracker, while Independence holds its North Pole Adventure. Here is all of Saturday and Sunday, by area, with times, prices and weather.`,
    `With kids, we'd ride the Red Line downtown for Tower City and the Jingle Jam in the afternoon, then drive to the zoo for Wild Winter Lights once it's dark, and spend the second day at the Botanical Garden's tropical glasshouse and the museums around Wade Oval. When grandparents come too, the day plans below keep each day downtown or in University Circle. For a night out, A Christmas Carol at Playhouse Square and dinner on East Fourth Street make the evening; the Orchestra's holiday concerts sell first.`],
  stay: { "Downtown and Tower City": "Downtown Cleveland, Cleveland", "Playhouse Square and Midtown": "Playhouse Square, Cleveland", "University Circle": "University Circle, Cleveland", "The East Side": "Cleveland, Ohio", "The West Side and the Zoo": "Ohio City, Cleveland", "Independence and the South Suburbs": "Independence, Ohio", "Beyond Cleveland": "Lakewood, Ohio" },
  stayCity: "Cleveland, Ohio",
  landmark: { name: "Wild Winter Lights at the Cleveland Metroparks Zoo", re: /wild winter lights/i, main: /wild winter lights/i, tip: "Weekend nights are the busiest, so with kids we would book the earliest time slot and dress for real cold off the lake" },
  around: `Getting around: the RTA Red Line runs from Tower City east to University Circle and west to the airport, and the HealthLine bus rapid transit follows Euclid Avenue past Playhouse Square to University Circle, so most of the weekend works without a car. The zoo sits a few miles south of downtown off I-71, and Independence is about fifteen minutes south on I-77. Lake winds make December nights colder than the forecast. Public Square's tree and lights sit right outside Tower City, Playhouse Square's giant outdoor chandelier hangs over Euclid Avenue a few stops east, and Wade Oval in University Circle has an outdoor rink near the art museum and the natural history museum, so a full day can follow the HealthLine from one end to the other. Ohio City and the West Side Market are one Red Line stop west of Tower City, a good warm stop for lunch, and the A Christmas Story House in Tremont is a short drive south of downtown. Check <a href="https://www.riderta.com/" rel="noopener">RTA</a> before you set out.`
};
