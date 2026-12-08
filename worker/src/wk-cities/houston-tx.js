// Houston this-weekend page settings (Dec 7 2026, the third city; how it was built: docs/weekend-cities/houston-tx.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const DOWNTOWN = ["77002", "77003", "77010", "77201"];
const MUSEUM = ["77004", "77005", "77006", "77021", "77025", "77030", "77054"];
const INNER = ["77007", "77008", "77009", "77011", "77012", "77018", "77019", "77022", "77023", "77098"];
const WEST = ["77024", "77027", "77031", "77035", "77036", "77042", "77046", "77055", "77056", "77057", "77063", "77071", "77072", "77074", "77077", "77079", "77080", "77081", "77082", "77083", "77096", "77099"];
const BAY = ["77034", "77058", "77059", "77062", "77089", "77510", "77517", "77539", "77546", "77565", "77573", "77586", "77598"];
const BAY_TOWNS = /galveston|kemah|league city|webster|seabrook|friendswood|clear lake|nassau bay|dickinson|texas city/;
export default {
  base: "/christmas-events/houston-tx",
  guide: "/texas-events/houston/best-christmas-activities",
  stay22: { lat: "29.7533", lng: "-95.3597", v: "Downtown Houston", c: "houston-this-weekend-map" },
  short: "Houston",
  // Dec 7 2026, Search Console (last 90 days, site-wide): the events people search by name in this city. They come
  // right after the landmark when the weekend page and the guide pick which events to name in their descriptions
  demand: /galaxy lights|zoo lights|lights in the heights|christmas carol|polar express/i,
  // Houston by ZIP (the guide's Events, Dec 7: Downtown 11, Bay Area and Galveston 10, Museum District 6, West Houston 6,
  // Around Houston 5, Inner Loop 3), downtown first; every other ZIP, suburbs included, is Around Houston
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "houston" ? "Downtown" : BAY_TOWNS.test(l) ? "Bay Area and Galveston" : "Around Houston";
    if (DOWNTOWN.includes(z)) return "Downtown";
    if (MUSEUM.includes(z)) return "Museum District";
    if (INNER.includes(z)) return "Inner Loop";
    if (WEST.includes(z)) return "West Houston";
    if (BAY.includes(z) || /^775[5-6]\d$/.test(z) || BAY_TOWNS.test(l)) return "Bay Area and Galveston";
    return "Around Houston"; },
  order: ["Downtown", "Museum District", "Inner Loop", "West Houston", "Bay Area and Galveston", "Around Houston"],
  unit: "area",
  // r 0.5 reaches Galveston (the Christmas Lights Carriage Tour) and Tomball; metro "houston" has no TR_METROS page on
  // purpose: only 2 Christmas train rides within 100 miles (Alvin, Galveston), under TR_METRO_MIN, so no thin metro page
  hub: "houston-tx", lat: 29.7604, lng: -95.3698, r: 0.5, city: "Houston", metro: "houston", state: "/christmas-events/texas",
  // the Bay Area splits for day plans and hotels: Galveston is its own day out, about 50 miles from Clear Lake's NASA side
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Bay Area and Galveston") return area;
    return /^775[5-6]\d$/.test(z) ? "Galveston" : "Clear Lake and Kemah"; },
  intro: [`We're Matt and Kelsey Cecil, and every December we test Houston's Christmas outings against one question: is it worth the drive across town? It matters here, because the season is spread from Downtown and the Museum District out to Clear Lake, Galveston and The Woodlands. Below is every Houston area Christmas event on our list for Saturday and Sunday, each with its time, its price and the forecast, so you can choose the few worth the miles.`,
    `With kids, we would keep each day to one part of town: Hermann Park and the museums by day, then Zoo Lights after dark, or Space Center Houston and the Kemah waterfront on a bay day. Grandparents coming along? The day plans below keep the driving short. Houston weather can turn wet, so check the rain answer before you go, and save the lights for the evening, when a sitter turns Zoo Lights or Galaxy Lights into a night out for two.`],
  stay: { "Downtown": "Downtown Houston, Houston", "Museum District": "Museum District, Houston", "Inner Loop": "Houston Heights, Houston",
    "West Houston": "Galleria, Houston", "Clear Lake and Kemah": "Clear Lake, Houston", "Galveston": "Galveston, Texas",
    "Bay Area and Galveston": "Galveston, Texas", "Around Houston": "The Woodlands, Texas" },
  stayCity: "Houston, Texas",
  landmark: { name: "Zoo Lights at the Houston Zoo", re: /zoo lights/i, main: /zoo lights/i, tip: "Zoo Lights sells timed tickets and the early slots go first, so with kids we would book the earliest entry and eat dinner after" },
  around: `Getting around: Houston is a driving city, so plan one part of town per day. The METRORail Red Line links Downtown with the Museum District and Hermann Park, which saves parking at Zoo Lights and the museums, and Galveston is about an hour south by car. Check <a href="https://www.ridemetro.org/" rel="noopener">METRO</a> before you set out, and pack a rain layer.`
};
