// Las Vegas this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/las-vegas-nv.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const STRIP = ["89109", "89119", "89158", "89169"];
const CORE = ["89101", "89102", "89104", "89106"];
const WEST = ["89117", "89128", "89129", "89134", "89135", "89138", "89144", "89145"];
const SW = ["89103", "89113", "89118", "89139", "89141", "89146", "89147", "89148", "89178", "89179"];
const SE = ["89002", "89011", "89012", "89014", "89015", "89044", "89052", "89074", "89120", "89121", "89122", "89123", "89183"];
const NORTH = ["89030", "89031", "89032", "89081", "89084", "89085", "89086", "89107", "89108", "89110", "89115", "89130", "89131", "89143", "89149", "89156", "89166"];
export default {
  base: "/christmas-events/las-vegas-nv",
  guide: "/nevada-events/las-vegas/best-christmas-activities",
  stay22: { lat: "36.1147", lng: "-115.1728", v: "the Las Vegas Strip", c: "las-vegas-this-weekend-map" },
  short: "Las Vegas",
  // Dec 7 2026, Search Console (last 90 days): "santa run las vegas" (479), "santa train las vegas" (74), "christmas in
  // las vegas" (72), "bluffmas at enchant", "christmas train las vegas"
  demand: /santa train|santa run|enchant|glittering lights|cactus garden|nutcracker|magical forest/i,
  // Las Vegas by ZIP (the guide's Events, Dec 7: Summerlin and the West 7, Spring Valley and the Southwest 5, Henderson
  // and the Southeast 5, Downtown 4, North Las Vegas and the Northwest 4, Beyond 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "las vegas" ? "Downtown and the Arts District" : l === "henderson" ? "Henderson and the Southeast" : l === "north las vegas" ? "North Las Vegas and the Northwest" : "Beyond Las Vegas";
    // Dec 10 2026, Nevada pass 2 (Matt: "all in las vegas"): the Henderson and North Las Vegas suburb cards land in their areas by town too
    if (l === "henderson") return "Henderson and the Southeast";
    if (l === "north las vegas") return "North Las Vegas and the Northwest";
    if (STRIP.includes(z)) return "The Strip";
    if (CORE.includes(z)) return "Downtown and the Arts District";
    if (WEST.includes(z)) return "Summerlin and the West";
    if (SW.includes(z)) return "Spring Valley and the Southwest";
    if (SE.includes(z)) return "Henderson and the Southeast";
    if (NORTH.includes(z)) return "North Las Vegas and the Northwest";
    return "Beyond Las Vegas"; },
  order: ["The Strip", "Downtown and the Arts District", "Summerlin and the West", "Spring Valley and the Southwest", "Henderson and the Southeast", "North Las Vegas and the Northwest", "Beyond Las Vegas"],
  unit: "area",
  // r 0.35 reaches Boulder City's railroad museum. metro "las-vegas" has no TR_METROS page on purpose: 2 Christmas train
  // rides within 100 miles this season, under TR_METRO_MIN, so no thin metro page; the weekend page still lists them
  hub: "las-vegas-nv", lat: 36.1699, lng: -115.1398, r: 0.35, city: "Las Vegas", metro: "las-vegas", state: "/christmas-events/nevada",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, and every December we go through the Las Vegas Christmas calendar looking for the parts made for kids, which are more than most people expect once you step off the Strip. The family side of the season lives in Summerlin's parade and rink, Henderson's cactus garden and barn, the lights at the speedway and the Santa train out in Boulder City. The rest of this page is the weekend itself: Saturday's and Sunday's events by area, with hours, prices and the weather.`,
    `With kids, we would spend one day in Summerlin, the parade, the rink and Santa's chalet at Downtown Summerlin, and give the other to a drive through the speedway lights or the train in Boulder City. If grandparents are part of the trip, the day plans below keep each day on one side of the 215 beltway. For a night out for two, a Nutcracker or a Strip show would be our first choice, and the hotel light displays are an easy walk after.`],
  stay: { "The Strip": "Las Vegas Strip, Las Vegas", "Downtown and the Arts District": "Downtown Las Vegas, Las Vegas", "Summerlin and the West": "Summerlin, Las Vegas",
    "Spring Valley and the Southwest": "Spring Valley, Las Vegas", "Henderson and the Southeast": "Henderson, Nevada", "North Las Vegas and the Northwest": "North Las Vegas, Nevada",
    "Beyond Las Vegas": "Boulder City, Nevada" },
  stayCity: "Las Vegas, Nevada",
  landmark: { name: "Glittering Lights at the speedway", re: /glittering lights/i, main: /glittering lights/i, tip: "It's a drive through, and weekend nights back up at the gate, so with kids we would go right after dark with snacks and the radio on" },
  around: `Getting around: the Strip is walkable end to end with the monorail and the Deuce bus alongside, but Summerlin, Henderson and the speedway are a drive. Plan one side of the valley per day, and give yourself extra time near the Strip on weekend nights. Check <a href="https://www.rtcsnv.com/" rel="noopener">RTC</a> before you set out, and bring a jacket: desert evenings in December are cold.`
};
