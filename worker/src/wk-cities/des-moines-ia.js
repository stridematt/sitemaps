// Des Moines this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/des-moines-ia.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["50309", "50308", "50316"];
const A1 = ["50310", "50311", "50312"];
const A2 = ["50313", "50314", "50315", "50317", "50320", "50321"];
const A3 = ["50265", "50266", "50322", "50323", "50325"];
const A4 = ["50021", "50023"];
const A5 = ["50109", "50131"];
export default {
  base: "/christmas-events/des-moines-ia",
  guide: "/iowa-events/des-moines/best-christmas-activities",
  stay22: { lat: "41.5868", lng: "-93.6250", v: "Downtown Des Moines", c: "des-moines-this-weekend-map" },
  short: "Des Moines",
  // Dec 7 2026, Search Console (last 90 days): "tinseltown des moines" (165, not on the guide yet), "holiday promenade des moines" (71, not on the guide yet), "christkindlmarket des moines 2026"
  demand: /nutcracker|christkindl|miracle on|terrace hill|dome for the holidays|wonderlights|jingle in the junction/i,
  // Des Moines by ZIP (the guide's Events, Dec 7: Downtown and the East Village 5, Grand Avenue and the West Side 2, the North and East Side 4, Ankeny 2 with no ZIP, Urbandale and West Des Moines 5 (2 with no ZIP), Johnston and Granger 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "des moines" ? "The East Village and Downtown" : /urbandale|west des moines|clive/.test(l) ? "Urbandale and West Des Moines" : /ankeny/.test(l) ? "Ankeny" : /johnston|granger/.test(l) ? "Johnston and Granger" : "Beyond Des Moines";
    if (A0.includes(z)) return "The East Village and Downtown";
    if (A1.includes(z)) return "Grand Avenue and the West Side";
    if (A2.includes(z)) return "The North and East Side";
    if (A3.includes(z)) return "Urbandale and West Des Moines";
    if (A4.includes(z)) return "Ankeny";
    if (A5.includes(z)) return "Johnston and Granger";
    return "Beyond Des Moines"; },
  order: ["The East Village and Downtown", "Grand Avenue and the West Side", "The North and East Side", "Urbandale and West Des Moines", "Ankeny", "Johnston and Granger", "Beyond Des Moines"],
  unit: "area",
  // r 0.3 reaches Ankeny, Granger and West Des Moines. metro "des-moines" has no TR_METROS page on purpose: 1 Christmas train ride within 100 miles this season (Boone), under TR_METRO_MIN
  hub: "des-moines-ia", lat: 41.5868, lng: -93.625, r: 0.45, // Dec 8 2026 audit: 0.3 reached no FareHarbor offer; 0.45 reaches Reiman Gardens in Ames (about 35 miles)
  city: "Des Moines", metro: "des-moines", state: "/christmas-events/iowa",
  hood: (pc, area) => area,
  intro: [`Des Moines does December indoors as much as out, which suits an Iowa winter, and we're Matt and Kelsey Cecil, the parents behind this page who sort the metro's Christmas listings every year. The Botanical Garden's dome turns into a holiday garden, the Governor's mansion at Terrace Hill opens decorated rooms, and two Nutcrackers share the season, while Urbandale's Miracle on 86th Street brings reindeer and a flashlight candy cane hunt and Ankeny lights up its uptown. West Des Moines adds Jingle in the Junction in Valley Junction's old storefronts. Here is the whole Des Moines weekend, Saturday then Sunday, with every listing's hours, cost and the forecast.`,
    `For a day with kids, we'd pair a morning gingerbread or art workshop downtown with the Botanical Garden's dome, then drive out to Urbandale for the reindeer as it gets dark. Grandparents in the group? The day plans below keep each day downtown or in the western suburbs, which keeps the drives short on cold roads. A night out without the kids could be a Nutcracker at the Civic Center and dinner in the East Village; the ballet's weekend seats go first. On a cold Sunday, the World Food Prize hall's open house and the Heritage Center's gingerbread workshop keep everyone warm, and Johnston and Granger add small library and nature center programs that rarely sell out.`],
  stay: { "The East Village and Downtown": "Downtown Des Moines, Des Moines", "Grand Avenue and the West Side": "Ingersoll, Des Moines", "The North and East Side": "Des Moines, Iowa", "Urbandale and West Des Moines": "West Des Moines, Iowa", "Ankeny": "Ankeny, Iowa", "Johnston and Granger": "Johnston, Iowa", "Beyond Des Moines": "Altoona, Iowa" },
  stayCity: "Des Moines, Iowa",
  landmark: { name: "Miracle on 86th Street in Urbandale", re: /miracle on 86th/i, main: /miracle on 86th street: santa/i, tip: "The reindeer draw the biggest crowd in the early evening, so with kids we would come just before dark and bring flashlights for the candy cane hunt, then warm up in the car with the heater running before the drive home" },
  around: `Getting around: DART buses run from downtown to the suburbs, and the skywalk links much of downtown so you can stay out of the wind. Urbandale, Ankeny, Johnston and West Des Moines are short drives on I-35 and I-80. The Botanical Garden's dome sits on the east bank of the Des Moines River, a short walk from the East Village, and Terrace Hill is on Grand Avenue about two miles west of downtown. Valley Junction's shops sit a few blocks off Fifth Street in West Des Moines, about fifteen minutes from downtown. Check <a href="https://www.ridedart.com/" rel="noopener">DART</a> before you set out. Iowa's 511 road report is worth a look if snow is in the forecast, since the suburban lots at Urbandale and Ankeny's uptown events are outdoors and fill early on clear nights. Parking downtown is easiest in the city ramps near the Botanical Garden and the Civic Center. From Urbandale, the drive back downtown along Douglas Avenue or I-235 takes about fifteen minutes outside rush hour, and Ankeny is twenty minutes north on I-35. Kids' mittens and a thermos help at the outdoor lights in Ankeny and Urbandale, where most of the walking is on open lots.`
};
