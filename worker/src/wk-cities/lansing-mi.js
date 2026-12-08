// Lansing this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/lansing-mi.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["48906", "48910", "48911", "48912", "48915", "48917", "48933"];
const A1 = ["48823", "48824", "48864"];
const A2 = ["48854", "48895"];
const A3 = ["48820", "48837"];
export default {
  base: "/christmas-events/lansing-mi",
  guide: "/michigan-events/lansing/best-christmas-activities",
  stay22: { lat: "42.7325", lng: "-84.5555", v: "Downtown Lansing", c: "lansing-this-weekend-map" },
  short: "Lansing",
  // Dec 7 2026, Search Console (last 90 days): few Lansing searches reach us yet ("lansing christmas events" 18, "christmas events lansing mi" 5), so the names follow the guide: Wonderland of Lights at Potter Park Zoo, Holiday Nights of Lights at Frances Park, the Hip Hop Nutcracker
  demand: /wonderland of lights|nights of lights|nutcracker|lights festival|christmas constellations|llama/i,
  // Lansing by ZIP (the guide's Events, Dec 7: Lansing 4 with the one that has no ZIP, East Lansing and Okemos 6 (3 with no ZIP), Williamston and Mason 4, DeWitt and Grand Ledge 3 (one with no ZIP), Stockbridge 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "lansing" ? "Lansing" : /east lansing|okemos/.test(l) ? "East Lansing and Okemos" : /williamston|mason/.test(l) ? "Williamston and Mason" : /dewitt|grand ledge/.test(l) ? "DeWitt and Grand Ledge" : "Beyond Lansing";
    if (A0.includes(z)) return "Lansing";
    if (A1.includes(z)) return "East Lansing and Okemos";
    if (A2.includes(z)) return "Williamston and Mason";
    if (A3.includes(z)) return "DeWitt and Grand Ledge";
    return "Beyond Lansing"; },
  order: ["Lansing", "East Lansing and Okemos", "Williamston and Mason", "DeWitt and Grand Ledge", "Beyond Lansing"],
  unit: "area",
  // r 0.3 reaches Williamston, Mason and Grand Ledge. metro "lansing": 7 Christmas train rides run within 100 miles this season, enough for a metro train page, but there is no TR_METROS entry yet (a trains.js PR), so the weekend page links the Michigan trains page
  hub: "lansing-mi", lat: 42.7325, lng: -84.5555, r: 0.3, city: "Lansing", metro: "lansing", state: "/christmas-events/michigan",
  hood: (pc, area) => area,
  intro: [`Lansing keeps its Christmas mostly small and close to home, and we're Matt and Kelsey Cecil, a husband and wife who read through mid-Michigan's holiday listings every December for families. Potter Park Zoo lights up as Wonderland of Lights, Frances Park on the Grand River glows with Holiday Nights of Lights, MSU's planetarium runs Christmas Constellations and sensory-friendly shows, the Wharton Center hosts two Nutcrackers including a hip hop one, and Grand Ledge, Williamston, Mason and DeWitt add light festivals, open houses and Santa at the library. Here is the whole weekend, area by area, with times, prices and weather.`,
    `We'd fill a weekend with kids this way: the planetarium or a llama visit by day, Potter Park's lights after dark, and a Williamston gingerbread morning or a drive through Frances Park on the second day. When grandparents come too, the day plans below keep each day in Lansing or East Lansing. Without the kids, a Nutcracker at the Wharton Center and dinner in East Lansing make the evening; the zoo's Saturday nights are its busiest.`],
  stay: { "Lansing": "Downtown Lansing, Lansing", "East Lansing and Okemos": "East Lansing, Michigan", "Williamston and Mason": "Okemos, Michigan", "DeWitt and Grand Ledge": "Grand Ledge, Michigan", "Beyond Lansing": "Okemos, Michigan" },
  stayCity: "Lansing, Michigan",
  landmark: { name: "Wonderland of Lights at Potter Park Zoo", re: /wonderland of lights/i, main: /wonderland of lights/i, tip: "Saturday nights are its busiest, so with kids we would go at opening, dress for real cold and warm up with cocoa on the way out" },
  around: `Getting around: CATA buses link downtown Lansing, the Capitol, MSU and Okemos, and the River Trail runs past Potter Park. Frances Park, Grand Ledge, Williamston and Mason are short drives, and Michigan roads can turn icy after dark. Potter Park Zoo sits on the Red Cedar River just southeast of downtown, Frances Park overlooks the Grand River on the west side, and the Wharton Center and Abrams Planetarium are both on the Michigan State campus in East Lansing. Grand Ledge is about twenty minutes west, and Williamston and Mason are each about twenty minutes east or south. The Lansing River Trail links downtown, Old Town and the zoo on foot or bike when the weather allows. Check <a href="https://www.cata.org/" rel="noopener">CATA</a> before you set out.`
};
