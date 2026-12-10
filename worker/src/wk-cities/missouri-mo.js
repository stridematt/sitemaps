// Missouri this-weekend page settings (Dec 9 2026; docs/missouri-regions.md, docs/state-autopilot.md).
// Written by tools/regions/mo/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MO/missouri), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/missouri-mo",
  guide: "/missouri-events/best-christmas-activities",
  stay22: { lat: "36.6437", lng: "-93.2185", v: "Branson, Missouri", c: "missouri-mo-this-weekend-map" },
  short: "Missouri",
  seo: "Missouri",
  inName: "Missouri",
  say: "Missouri", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Branson for a Christmas weekend. Silver Dollar City and the light shows are all close by, and Springfield is an hour north.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Branson, Missouri",
    state: "-mo", stateName: "Missouri",
    links: [["/missouri-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Missouri", "Saturday and Sunday by area, with times and the forecast"], ["/missouri-events/kansas-city/best-christmas-activities/this-weekend", "Christmas events this weekend in Kansas City", "Its own weekend list"], ["/missouri-events/st-louis/best-christmas-activities/this-weekend", "Christmas events this weekend in St. Louis", "Its own weekend list"], ["/missouri-events/springfield/best-christmas-activities/this-weekend", "Christmas events this weekend in Springfield", "Its own weekend list"], ["/missouri-events/kansas-city/best-christmas-activities", "Christmas events in Kansas City", "Our city guide"], ["/missouri-events/st-louis/best-christmas-activities", "Christmas events in St. Louis", "Our city guide"], ["/missouri-events/springfield/best-christmas-activities", "Christmas events in Springfield", "Our city guide"], ["/missouri-events/kansas-city-suburbs/best-christmas-activities", "Christmas events in Lee's Summit and the Kansas City Suburbs", "Our region guide"], ["/blog/christmas-train-ride-missouri", "Christmas train rides in Missouri", "The Polar Express in Branson and St. Louis, the Monett Holiday Express and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/mo/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /silver dollar city|way of salvation|big cedar|trail of lights|lights of joy|promised land|fountain show|sparkle in the park|jolly grove|polar bear express|merry ol|christmas in the park/i,
  guideSkip: /polar express train ride|tree lighting|north pole trail|living windows|christmas on the river/i,
  wkLandmark: { name: "Carthage Way of Salvation Lights", re: /way of salvation/i, main: /way of salvation/i },
  landmark: { name: "Branson Trail of Lights", re: /trail of lights/i, main: /trail of lights/i,
    tip: "Nightly to January 2, 2027, from 5 pm; $30 to $35 a carload" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/branson|ridgedale|hollister|kimberling city|forsyth/.test(l)) return "Branson and Table Rock Lake";
    if (/joplin|carthage|webb city|diamond|monett|neosho|carl junction/.test(l)) return "Joplin, Carthage and the Southwest";
    if (/columbia|hartsburg|jefferson city|ashland/.test(l)) return "Columbia and Jefferson City";
    if (/osage beach|climax springs|camdenton|lake ozark/.test(l)) return "Lake of the Ozarks";
    if (/st. joseph|saint joseph|kansas city|lee.s summit|independence|blue springs|liberty|kearney|excelsior springs|gladstone|smithville|raymore|kingsville|weston|raytown|parkville/.test(l)) return "St. Joseph and Kansas City";
    if (/st. louis|saint louis|st. charles|saint charles|o.fallon|wentzville|ballwin|eureka|maryland heights|kirkwood|cape girardeau|hannibal/.test(l)) return "St. Louis and the East";
    if (/springfield|ozark|nixa|republic|bolivar|lebanon|marshfield|willard/.test(l)) return "Springfield and the Ozarks";
    return "Branson and Table Rock Lake"; },
  order: ["Branson and Table Rock Lake", "Joplin, Carthage and the Southwest", "Columbia and Jefferson City", "Lake of the Ozarks", "St. Joseph and Kansas City", "St. Louis and the East", "Springfield and the Ozarks"],
  unit: "area",
  // Dec 9 2026 (state autopilot): the state weekend page and the state guide's counts take in every Missouri guide's cards
  // (wkPoolMerge); an event on two guides is kept once. State weekend pages stay under 2 MB: the 50 biggest events.
  poolTop: 50,
  pool: ["/christmas-events/kansas-city-mo", "/christmas-events/st-louis-mo", "/christmas-events/springfield-mo", "/christmas-events/kansas-city-suburbs-mo"],
  // Search Console (28 days to Dec 9 2026): the Kansas City (854 impressions, 40 clicks), St. Louis (633, 23) and Springfield
  // (392, 16) weekend pages already rank, so their events stay on their own weekend pages (linked from the intro and footer)
  wkLeave: { bases: ["/christmas-events/kansas-city-mo", "/christmas-events/st-louis-mo", "/christmas-events/springfield-mo"] },
  hub: "branson-mo", lat: 38.4, lng: -92.5, r: 1, city: "Missouri", metro: "springfield-mo", state: "/missouri-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Missouri's Christmas this weekend outside the big three cities, picked by Matt and Kelsey Cecil as two parents planning for their own: Branson and Table Rock Lake, Joplin and Carthage, Columbia, the Lake of the Ozarks, St. Joseph and the Kansas City suburbs. Kansas City, St. Louis and Springfield have weekend lists of their own, linked at the bottom. Every event here was confirmed with its organizer, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "The state is too big for one day, so we would pick a corner. In the southwest, Jolly Grove's ore cars in Diamond run Fridays and Saturdays from 4 until December 19, and the Way of Salvation lights in Carthage are free every night from 6. Around Branson, Silver Dollar City and four drive-through light shows are open all weekend."],
  stay: {"Branson and Table Rock Lake": "Branson, Missouri", "Joplin, Carthage and the Southwest": "Branson, Missouri", "Columbia and Jefferson City": "Branson, Missouri", "Lake of the Ozarks": "Branson, Missouri", "St. Joseph and Kansas City": "Branson, Missouri", "St. Louis and the East": "Branson, Missouri", "Springfield and the Ozarks": "Branson, Missouri"},
  stayCity: "Branson, Missouri",
  around: "Getting around: Missouri is a driving state. I-44 runs from St. Louis through Springfield to Joplin, I-70 from St. Louis through Columbia to Kansas City, and US-65 south from Springfield to Branson.",
};
