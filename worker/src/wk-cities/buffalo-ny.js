// Buffalo this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/buffalo-ny.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["14201", "14202", "14203", "14208", "14209", "14213", "14214"];
const A1 = ["14210", "14218", "14220"];
const A2 = ["14043", "14086", "14225", "14227"];
const A3 = ["14075", "14127", "14224"];
const A4 = ["14221", "14226", "14228", "14150"];
export default {
  base: "/christmas-events/buffalo-ny",
  guide: "/new-york-events/buffalo/best-christmas-activities",
  stay22: { lat: "42.8864", lng: "-78.8784", v: "Downtown Buffalo", c: "buffalo-this-weekend-map" },
  short: "Buffalo",
  // Dec 8 2026, Search Console: people add the state ("christmas events buffalo ny" 43, "christmas activities buffalo ny" 21, "polar express buffalo ny" 322), so titles and descriptions say Buffalo, NY
  seo: "Buffalo, NY",
  // Dec 7 2026, Search Console (last 90 days): "polar express buffalo ny" (322, not on the guide yet), "christmas events buffalo ny" (43), "christmas activities buffalo ny" (21)
  demand: /poinsettias after dark|santa land|holiday pops|frozen|winter carnival|breakfast with santa/i,
  // Buffalo by ZIP (the guide's Events, Dec 7: Downtown and the West Side 6, South Buffalo and Lackawanna 4, Lancaster and Cheektowaga 5 (one with no ZIP), the Southtowns 3 with no ZIP)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "buffalo" ? "Downtown and the West Side" : /lackawanna/.test(l) ? "South Buffalo and Lackawanna" : /cheektowaga|lancaster|depew/.test(l) ? "Cheektowaga and Lancaster" : /orchard park|hamburg|west seneca/.test(l) ? "The Southtowns" : /amherst|tonawanda|williamsville/.test(l) ? "Amherst and the Northtowns" : /lockport|niagara falls/.test(l) ? "Lockport and Niagara Falls" : "Beyond Buffalo";
    if (A0.includes(z)) return "Downtown and the West Side";
    if (A1.includes(z)) return "South Buffalo and Lackawanna";
    if (A2.includes(z)) return "Cheektowaga and Lancaster";
    if (A3.includes(z)) return "The Southtowns";
    if (A4.includes(z)) return "Amherst and the Northtowns";
    // Dec 10 2026, New York pass 2: Lockport and Niagara Falls events are cards on this guide now (docs/new-york-regions.md)
    if (["14094", "14301", "14303", "14304", "14305"].includes(z)) return "Lockport and Niagara Falls";
    return "Beyond Buffalo"; },
  order: ["Downtown and the West Side", "South Buffalo and Lackawanna", "Cheektowaga and Lancaster", "The Southtowns", "Amherst and the Northtowns", "Lockport and Niagara Falls", "Beyond Buffalo"],
  unit: "area",
  // r 0.25 reaches Orchard Park, Hamburg and Lancaster. metro "buffalo": 6 Christmas train rides run within 100 miles this season, enough for a metro train page, but there is no TR_METROS entry yet (a trains.js PR)
  hub: "buffalo-ny", lat: 42.8864, lng: -78.8784, r: 0.25, city: "Buffalo", metro: "buffalo", state: "/christmas-events/new-york",
  hood: (pc, area) => area,
  intro: [`Buffalo knows how to do winter, and its Christmas weekends mix lake-effect snow with warm places to duck into, and we're Matt and Kelsey Cecil, two parents who sort through western New York's holiday listings for families each December. The Botanical Gardens in South Buffalo open their glass houses after dark for Poinsettias After Dark, the Philharmonic plays its Holiday Pops at Kleinhans, Shea's stages Disney's Frozen, Orchard Park sets up Santa Land, and West Seneca throws a Winter Carnival, while libraries from Lackawanna to Lancaster fill the weekend with graham cracker houses and Santa stories. All of it is below by area, with times, prices and the forecast.`,
    `With kids, our weekend would start with a library gingerbread morning, an afternoon matinee of Frozen at Shea's, and the Botanical Gardens after dark, with Santa Land in Orchard Park on the second day. If grandparents are joining, the day plans below keep each day in the city or in the Southtowns, which matters when the snow comes. For a grown-up night, the Holiday Pops and dinner on Elmwood Avenue make a good one; Frozen's weekend seats go first.`],
  stay: { "Downtown and the West Side": "Downtown Buffalo, Buffalo", "South Buffalo and Lackawanna": "Buffalo, New York", "Cheektowaga and Lancaster": "Cheektowaga, New York", "The Southtowns": "Orchard Park, New York", "Amherst and the Northtowns": "Amherst, New York", "Beyond Buffalo": "Niagara Falls, New York" },
  stayCity: "Buffalo, New York",
  landmark: { name: "Poinsettias After Dark at the Buffalo Botanical Gardens", re: /poinsettias after dark/i, main: /poinsettias after dark/i, tip: "It's warm inside the glass houses but the lot is cold, so with kids we would book an early evening time and leave coats in the car" },
  around: `Getting around: Metro Rail runs along Main Street from downtown through the theater district to the university, and Shea's and Kleinhans are both close to it. The Botanical Gardens are in South Park at the city's southern edge, about fifteen minutes from downtown, Orchard Park and Hamburg are twenty to thirty minutes south on Route 219 and the Thruway, and Cheektowaga's Walden Galleria and Lancaster are fifteen to twenty minutes east. Lake-effect bands can drop a foot of snow in hours, so check the forecast before driving south. Canalside on the waterfront has outdoor skating on the old canal when it's cold enough, a short walk from the KeyBank Center, and Elmwood Village's shops and cafes make an easy stop between an afternoon show and dinner. Allentown's side streets near Kleinhans are lined with old houses that put out their own lights. For a cold-day backup, the Buffalo Museum of Science on the east side and the Explore and More children's museum at Canalside are both indoors and close to the Metro Rail line, and the Buffalo Zoo next to Delaware Park is open on winter weekends. Families coming from the Southtowns can take Route 5 along the lake into downtown when the Skyway is slow. Check <a href="https://metro.nfta.com/" rel="noopener">NFTA Metro</a> before you set out.`
};
