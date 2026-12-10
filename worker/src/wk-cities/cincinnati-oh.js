// Cincinnati this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/cincinnati-oh.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["45202", "45210", "45214"];
const A1 = ["45203", "45204"];
const A2 = ["45219", "45220", "45229"];
const A3 = ["45013", "45030", "45231", "45240", "45246"];
const A4 = ["45208", "45209", "45227", "45243"];
const A5 = ["41011", "41014", "41015", "41016", "41071", "41073"];
const A6 = ["41017", "41018", "41042", "41051"];
export default {
  base: "/christmas-events/cincinnati-oh",
  guide: "/ohio-events/cincinnati/best-christmas-activities",
  stay22: { lat: "39.1031", lng: "-84.5120", v: "Downtown Cincinnati", c: "cincinnati-this-weekend-map" },
  short: "Cincinnati",
  // Dec 7 2026, Search Console (last 90 days): "polar express train ride cincinnati" (363) and "polar express cincinnati" (305), neither on the guide yet; "christmas train cincinnati" (122), "cincinnati tree lighting 2026" (107), "cincinnati christkindlmarkt 2026"
  demand: /festival of lights|holiday junction|christkindlmarkt|nutcracker|pyramid hill|scuba santa|shillito/i,
  // Cincinnati by ZIP (the guide's Events, Dec 7: Downtown and Over-the-Rhine 5, Erlanger and Independence 7, Covington and Newport 3, the West End and Union Terminal 2, Uptown and the Zoo 2, the north and west suburbs 3, the east suburbs 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "cincinnati" ? "Downtown and Over-the-Rhine" : /hamilton|harrison|winton/.test(l) ? "The North and West Suburbs" : /madeira|hyde park/.test(l) ? "The East Suburbs" : /covington|newport/.test(l) ? "Covington and Newport" : /erlanger|independence|florence/.test(l) ? "Erlanger and Independence" : "Beyond Cincinnati";
    if (A0.includes(z)) return "Downtown and Over-the-Rhine";
    if (A1.includes(z)) return "The West End and Union Terminal";
    if (A2.includes(z)) return "Uptown and the Zoo";
    if (A3.includes(z)) return "The North and West Suburbs";
    if (A4.includes(z)) return "The East Suburbs";
    if (A5.includes(z)) return "Covington and Newport";
    if (A6.includes(z)) return "Erlanger and Independence";
    if (/^450(0[45]|1[1-5]|3[2-9]|4[0-4]|5[0-6]|6[1-9])$/.test(z)) return "Hamilton, Middletown and Lebanon";   // Dec 10 2026: Butler and Warren county towns the Ohio merge brought here
    return "Beyond Cincinnati"; },
  order: ["Downtown and Over-the-Rhine", "The West End and Union Terminal", "Uptown and the Zoo", "The North and West Suburbs", "The East Suburbs", "Covington and Newport", "Erlanger and Independence", "Hamilton, Middletown and Lebanon", "Beyond Cincinnati"],
  unit: "area",
  // r 0.35 reaches Hamilton, Harrison and Independence. metro "cincinnati" has no TR_METROS page on purpose: 3 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "cincinnati-oh", lat: 39.1031, lng: -84.512, r: 0.35, city: "Cincinnati", metro: "cincinnati", state: "/christmas-events/ohio",
  hood: (pc, area) => area,
  intro: [`Cincinnati's Christmas crosses the river, with half of the weekend in Ohio and half in Northern Kentucky, and we're Matt and Kelsey Cecil, two parents who read the whole region's holiday listings every December. The zoo's PNC Festival of Lights is the big one, Union Terminal sets up the Duke Energy holiday trains in Holiday Junction, the Shillito's Elves still work their old department store scene, the Christkindlmarkt fills Washington Park and the ballet's Nutcracker plays downtown, while Newport's aquarium sends Scuba Santa into the tank. Saturday and Sunday are below by area, with times, ticket prices and weather.`,
    `A weekend with kids, as we'd do it: Union Terminal's trains and the Shillito's Elves by day, then the zoo's lights after dark, with Scuba Santa in Newport on the second morning. With grandparents along, the day plans below keep each day on one side of the river. For a night out, the Nutcracker at Music Hall and dinner in Over-the-Rhine make a good one; the zoo's weekend nights and the ballet sell first.`],
  stay: { "Downtown and Over-the-Rhine": "Downtown Cincinnati, Cincinnati", "The West End and Union Terminal": "Downtown Cincinnati, Cincinnati", "Uptown and the Zoo": "Clifton, Cincinnati", "The North and West Suburbs": "Sharonville, Ohio", "The East Suburbs": "Hyde Park, Cincinnati", "Covington and Newport": "Newport, Kentucky", "Erlanger and Independence": "Florence, Kentucky", "Beyond Cincinnati": "Mason, Ohio" },
  stayCity: "Cincinnati, Ohio",
  landmark: { name: "the PNC Festival of Lights at the Cincinnati Zoo", re: /pnc festival of lights/i, main: /pnc festival of lights/i, tip: "Weekend nights are the busiest, so with kids we would arrive at opening, ride the train first and see the light show after" },
  around: `Getting around: the Connector streetcar loops downtown, Over-the-Rhine and the riverfront, and Metro buses reach Uptown and the zoo. Newport and Covington are a short walk or drive across the bridges, while Erlanger, Independence and Hamilton are drives. Union Terminal is just west of downtown in Queensgate, the zoo is in Avondale a few miles north, and Washington Park's Christkindlmarkt is in the middle of Over-the-Rhine. On the Kentucky side, Newport on the Levee and the aquarium face downtown across the Purple People Bridge, which is a walk of about fifteen minutes and a fun one with kids. Check <a href="https://www.go-metro.com/" rel="noopener">Cincinnati Metro</a> before you set out.`
};
