// Mississippi this-weekend page settings (Dec 10 2026; docs/mississippi-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ms/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MS/mississippi), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/mississippi), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {
  base: "/christmas-events/mississippi-ms",
  guide: "/mississippi-events/best-christmas-activities",
  stay22: { lat: "32.2988", lng: "-90.1848", v: "Jackson, Mississippi", c: "mississippi-ms-this-weekend-map" },
  short: "Mississippi",
  seo: "Mississippi",
  inName: "Mississippi",
  say: "Mississippi", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting: Gulfport for the coast, Oxford for the north, Jackson for the middle, and Meridian for the farm lights to the east.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in Mississippi has daylight hours to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Mississippi",
    state: "-ms", stateName: "Mississippi",
    links: [["/mississippi-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Mississippi", "Saturday and Sunday by area, with times and the forecast"], ["/tennessee-events/memphis/best-christmas-activities", "Christmas events in Memphis", "Our Memphis city guide, next door to DeSoto County"], ["/alabama-events/mobile-gulf-coast/best-christmas-activities", "Christmas events in Mobile and the Gulf Coast", "Our Alabama Gulf Coast guide"], ["/blog/christmas-train-ride-mississippi", "Christmas train rides in Mississippi", "Holiday Lights and The Polar Experience at TrainTastic in Gulfport"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ms/reg_ms.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /harbor lights|light garden|walk of lights|oxford on ice|landrum|lazy acres|merrehope|christmas dream|elf|winter wonderland|electric christmas|cedar hill/i,
  guideSkip: /southern lights|journey to the north pole|tupelo christmas parade|polar experience|holiday lights at traintastic/i,
  wkLandmark: { name: "Olive Branch Light Garden", re: /light garden/i, main: /light garden/i },
  landmark: { name: "Gulfport Harbor Lights", re: /gulfport harbor lights/i, main: /gulfport harbor lights/i,
    tip: "Nightly to January 2 at Jones Park, 5:30 to 10:30 pm; the box office closes at 9:30 pm and admission is cheaper online" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/gulfport|biloxi|ocean springs|long beach|pass christian|bay st/.test(l)) return "The Gulf Coast";
    if (/olive branch|southaven|hernando|horn lake|tunica/.test(l)) return "DeSoto County and Tunica";
    if (/oxford|tupelo|columbus|starkville/.test(l)) return "Oxford and Tupelo";
    if (/jackson|flowood|madison|ridgeland|brandon|clinton|pearl/.test(l)) return "Jackson and Madison";
    if (/meridian|chunky|laurel|hattiesburg/.test(l)) return "Meridian and the Pine Belt";
    return "The Gulf Coast"; },
  order: ["The Gulf Coast", "DeSoto County and Tunica", "Oxford and Tupelo", "Jackson and Madison", "Meridian and the Pine Belt"],
  unit: "area",
  // Mississippi has no other guide, so this page lists its own cards (no pool); poolTop keeps the state rule
  poolTop: 50,
  hub: "jackson-ms", lat: 32.7, lng: -89.7, r: 1, city: "Mississippi", metro: "jackson", state: "/christmas-events/mississippi",
  hood: (pc, area) => area,
  intro: ["Mississippi spreads its Christmas from the Gulfport waterfront to the hills around Oxford, and as Matt and Kelsey we would pick one corner of the state for a weekend instead of crossing it. The big lights run nightly on the coast and in Olive Branch, while the farms near Laurel and Meridian open on listed nights. Every event here was checked on its host's own page, set out by area with start times, prices and the forecast.", "Saturday, December 12 is a full day in Oxford, with Santa free at the Ford Center from 1 pm and the rink and Walk of Lights from 5. Meridian has A Very Electric Christmas at 11:30 am and Elf that night, Jackson has Snow Much Fun at the natural science museum, and Landrum's Homestead and Lazy Acres both light up after dark."],
  stay: {"The Gulf Coast": "Jackson, Mississippi", "DeSoto County and Tunica": "Jackson, Mississippi", "Oxford and Tupelo": "Jackson, Mississippi", "Jackson and Madison": "Jackson, Mississippi", "Meridian and the Pine Belt": "Jackson, Mississippi"},
  stayCity: "Jackson, Mississippi",
  around: "Getting around: Mississippi is a driving state. I-55 runs from the Memphis suburbs past Jackson, I-20 runs east from Jackson to Meridian, I-59 runs down to Laurel and Hattiesburg, and Gulfport is about two and a half hours south of Jackson on the coast.",
};
