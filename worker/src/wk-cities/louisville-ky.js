// Louisville this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/louisville-ky.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["40202", "40203", "40204", "40208"];
const EAST = ["40205", "40206", "40207", "40220", "40222", "40223", "40241", "40242", "40243", "40245", "40299"];
const WEST = ["40210", "40211", "40212"];
const SOUTH = ["40209", "40213", "40214", "40215", "40216", "40217", "40218", "40219", "40228", "40229", "40258", "40272"];
export default {
  base: "/christmas-events/louisville-ky",
  guide: "/kentucky-events/louisville/best-christmas-activities",
  stay22: { lat: "38.2542", lng: "-85.7594", v: "Downtown Louisville", c: "louisville-this-weekend-map" },
  short: "Louisville",
  // Dec 7 2026, Search Console (last 90 days): "lights under louisville 2026" (749), "polar express train ride
  // louisville ky" (378, 12 clicks), "polar express louisville ky" (270), "nutcracker on ice louisville"
  demand: /lights under louisville|polar express|santa claus express|nutcracker|kentucky kingdom|gardens aglimmer|light up louisville/i,
  // Louisville by ZIP (the guide's Events, Dec 7: Downtown and Old Louisville 12, South and Southwest 10, Southern
  // Indiana 4, the East End 3, the West End 3, Beyond 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "louisville" ? "Downtown and Old Louisville" : /new albany|jeffersonville|clarksville|charlestown/.test(l) ? "Southern Indiana" : "Beyond Louisville";
    if (CORE.includes(z)) return "Downtown and Old Louisville";
    if (EAST.includes(z)) return "The Highlands and the East End";
    if (WEST.includes(z)) return "The West End";
    if (SOUTH.includes(z)) return "South and Southwest Louisville";
    if (/^47\d\d\d$/.test(z)) return "Southern Indiana";
    // Dec 10 2026 (Kentucky state autopilot, docs/kentucky-regions.md): the suburb towns whose pages now redirect here
    if (/la grange|goshen|crestwood|pewee valley|simpsonville|shelbyville|taylorsville/.test(l)) return "Oldham, Shelby and Spencer Counties";
    if (/shepherdsville|mount washington/.test(l)) return "Shepherdsville and Bullitt County";
    return "Beyond Louisville"; },
  order: ["Downtown and Old Louisville", "The Highlands and the East End", "The West End", "South and Southwest Louisville", "Southern Indiana", "Oldham, Shelby and Spencer Counties", "Shepherdsville and Bullitt County", "Beyond Louisville"],
  unit: "area",
  // r 0.35 reaches Crestwood and Charlestown. metro "louisville": 6 Christmas train rides run within 100 miles this
  // season, enough for a metro train page, but there is no TR_METROS entry yet (a trains.js change for its own PR), so
  // the weekend page links the Kentucky trains page for now
  hub: "louisville-ky", lat: 38.2527, lng: -85.7585, r: 0.35, city: "Louisville", metro: "louisville", state: "/christmas-events/kentucky",
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Downtown and Old Louisville") return area;
    return ["40203", "40208"].includes(z) ? "Old Louisville" : "Downtown and NuLu"; },
  intro: [`We're Matt and Kelsey Cecil, and each December we sort through Louisville's Christmas calendar for families, from the lights deep underground at the Mega Cavern to the Belle of Louisville's Santa cruise and the Nutcrackers downtown. Louisville's season is close-knit: most of it sits within a short drive of downtown, and Southern Indiana's towns add their own just across the river. All of Saturday and Sunday is listed below by part of town, each event with its times, its cost and the forecast.`,
    `With kids, we would spend one day downtown, a Santa breakfast at the Slugger Museum, Main Street's lights and a show, and give the other to Lights Under Louisville or the Santa train. Grandparents along for the weekend? The day plans further down keep each day inside the Watterson or across the river, not both. For a night out for two, Actors Theatre's Christmas Carol or a walk across the Big Four Bridge is the easy pick; the cavern's weekend times go first.`],
  stay: { "Downtown and NuLu": "Downtown Louisville, Louisville", "Old Louisville": "Old Louisville, Louisville", "Downtown and Old Louisville": "Downtown Louisville, Louisville",
    "The Highlands and the East End": "St. Matthews, Louisville", "The West End": "Downtown Louisville, Louisville", "South and Southwest Louisville": "Louisville Airport, Louisville",
    "Southern Indiana": "Jeffersonville, Indiana", "Oldham, Shelby and Spencer Counties": "La Grange, Kentucky", "Shepherdsville and Bullitt County": "Shepherdsville, Kentucky", "Beyond Louisville": "La Grange, Kentucky" },
  stayCity: "Louisville, Kentucky",
  landmark: { name: "Lights Under Louisville", re: /lights under louisville/i, main: /lights under louisville/i, tip: "It's a drive through a cave, and weekend nights have the longest wait, so with kids we would book the earliest time and keep snacks in the car" },
  around: `Getting around: downtown, NuLu and the waterfront are easy on foot, and the Big Four Bridge walks you to Jeffersonville. TARC buses reach most neighborhoods, while the Mega Cavern, Kentucky Kingdom and Yew Dell are easiest by car. Check <a href="https://www.ridetarc.org/" rel="noopener">TARC</a> before you set out.`
};
