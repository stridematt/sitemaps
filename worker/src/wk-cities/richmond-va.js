// Richmond this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/richmond-va.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["23219", "23220", "23221", "23223", "23298"];
const A1 = ["23222", "23227", "23228"];
const A2 = ["23060", "23226", "23229", "23233", "23238", "23294"];
const A3 = ["23112", "23113", "23114", "23120", "23224", "23225", "23234", "23235", "23236", "23237", "23831", "23832"];
const A4 = ["23005", "23069", "23111", "23116"];
const A5 = ["23803", "23805", "23860"];
const A6 = ["23185", "23188"];
export default {
  base: "/christmas-events/richmond-va",
  guide: "/virginia-events/richmond/best-christmas-activities",
  stay22: { lat: "37.5407", lng: "-77.4360", v: "Downtown Richmond", c: "richmond-this-weekend-map" },
  short: "Richmond",
  // Dec 7 2026, Search Console: Richmond Hill, Richmond, Kentucky and Richmond, California share the name, so titles and descriptions say Richmond, VA (as the guide's own title does)
  seo: "Richmond, VA",
  // Dec 7 2026, Search Console (last 90 days): "richmond christmas parade" (466), "legendary santa richmond va" (334), "christmas train ride richmond va" (54), "polar express train ride richmond va" (49), "soul santa", "black santa richmond va"
  demand: /legendary santa|christmas parade|soul santa|christmas train|gardenfest|grand illumination|christmas town/i,
  // Richmond by ZIP (the guide's Events, Dec 7: Downtown and the Fan 8 with the 3 that have no ZIP, Southside and Chesterfield 8, Henrico and the West End 4, Northside 3, Ashland and Hanover 3, Williamsburg 3, Petersburg 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "richmond" ? "Downtown and the Fan" : /henrico|glen allen|short pump/.test(l) ? "Henrico and the West End" : /chesterfield|midlothian/.test(l) ? "Southside and Chesterfield" : /ashland|mechanicsville/.test(l) ? "Ashland and Hanover" : /petersburg|colonial heights/.test(l) ? "Petersburg" : /williamsburg/.test(l) ? "Williamsburg" : "Beyond Richmond";
    if (A0.includes(z)) return "Downtown and the Fan";
    if (A1.includes(z)) return "Northside";
    if (A2.includes(z)) return "Henrico and the West End";
    if (A3.includes(z)) return "Southside and Chesterfield";
    if (A4.includes(z)) return "Ashland and Hanover";
    if (A5.includes(z)) return "Petersburg";
    if (A6.includes(z)) return "Williamsburg";
    return "Beyond Richmond"; },
  order: ["Downtown and the Fan", "Northside", "Henrico and the West End", "Southside and Chesterfield", "Ashland and Hanover", "Petersburg", "Williamsburg", "Beyond Richmond"],
  unit: "area",
  // r 0.5 reaches Ashland and Petersburg (Williamsburg is farther). metro "richmond": 5 Christmas train rides run within 100 miles this season, enough for a metro train page, but there is no TR_METROS entry yet (a trains.js PR), so the weekend page links the Virginia trains page
  hub: "richmond-va", lat: 37.5407, lng: -77.436, r: 0.5, city: "Richmond", metro: "richmond", state: "/christmas-events/virginia",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, and every December we go through the Richmond Christmas calendar for families, from Legendary Santa and the Jefferson Hotel's tea to GardenFest at Lewis Ginter and the Christmas parade downtown. Richmond's season mixes old traditions with new ones, and Williamsburg's Grand Illumination and Busch Gardens' Christmas Town are an easy day trip away. Saturday and Sunday are laid out below by area, with every event's start time, ticket price and the day's forecast.`,
    `With kids, we would spend one day in the city, Legendary Santa, a story time and GardenFest at night, and give the other to Ashland's train lights or a trip to Williamsburg. Grandparents in town? The day plans below keep each day north or south of the James, so the drives stay short. For a night out for two, tea at the Jefferson or a walk through GardenFest is the easy pick, and its weekend tickets go first.`],
  stay: { "Downtown and the Fan": "Downtown Richmond, Richmond", "Northside": "Northside, Richmond", "Henrico and the West End": "Short Pump, Virginia", "Southside and Chesterfield": "Midlothian, Virginia", "Ashland and Hanover": "Ashland, Virginia", "Petersburg": "Petersburg, Virginia", "Williamsburg": "Williamsburg, Virginia", "Beyond Richmond": "Fredericksburg, Virginia" },
  stayCity: "Richmond, Virginia",
  landmark: { name: "GardenFest of Lights at Lewis Ginter", re: /gardenfest/i, main: /gardenfest of lights/i, tip: "Weekend evenings are the busiest time there, so with kids we would book the first entry and go straight to the children's garden" },
  around: `Getting around: the GRTC Pulse runs along Broad Street through downtown, and the Fan and Carytown are walkable. Lewis Ginter Botanical Garden is about fifteen minutes north of downtown off Lakeside Avenue, Maymont sits on the James River just west of Oregon Hill, and the Science Museum and the Children's Museum share the old Broad Street Station building, so they pair easily on a cold morning. Lewis Ginter, Ashland, Chesterfield and Williamsburg are a drive, so plan one per day. Check <a href="https://ridegrtc.com/" rel="noopener">GRTC</a> before you set out.`
};
