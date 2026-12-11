// Tennessee this-weekend page settings (Dec 9 2026; docs/tennessee-regions.md, docs/state-autopilot.md).
// A state guide: its base is a placeholder address that never had a page (the D1 move row joins it to the guide by place_id
// US-TN/tennessee), so the weekend machinery works as for every other guide. The guide holds Chattanooga, Clarksville,
// Columbia and the Tri-Cities plus the biggest events of the Nashville, Memphis and Knoxville city guides.
export default {
  base: "/christmas-events/tennessee-tn",
  guide: "/tennessee-events/best-christmas-activities",
  stay22: { lat: "35.0456", lng: "-85.3097", v: "Chattanooga, Tennessee", c: "tennessee-tn-this-weekend-map" },
  short: "Tennessee",
  seo: "Tennessee",
  inName: "Tennessee",
  say: "Tennessee", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the end of the state we are visiting. Downtown Chattanooga puts the zoo, Ruby Falls and Rock City within about 20 minutes; Clarksville is an hour northwest of Nashville and its own trip.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Chattanooga, Tennessee",
    state: "-tn", stateName: "Tennessee",
    links: [["/tennessee-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Tennessee", "Saturday and Sunday by area, with times and the forecast"],
      ["/tennessee-events/nashville/best-christmas-activities", "Christmas events in Nashville", "Our Nashville city guide, with Franklin, Murfreesboro and Lebanon"],
      ["/tennessee-events/memphis/best-christmas-activities", "Christmas events in Memphis", "Our Memphis city guide, with Germantown and Collierville"],
      ["/tennessee-events/knoxville/best-christmas-activities", "Christmas events in Knoxville", "Our Knoxville city guide, with Farragut and Pigeon Forge"],
      ["/tennessee-events/clarksville/best-christmas-activities", "Christmas events in Clarksville", "Our Clarksville city guide"],
      ["/blog/christmas-train-ride-tennessee", "Christmas train rides in Tennessee", "The North Pole Limited in Chattanooga, Santa's Hiwassee Holiday and more"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/tn/reg_tn.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /asian lantern|enchanted garden of lights|ruby falls|drive thru christmas light|snowflake special|christmas in the cave|happy elf|smoky mountain christmas|ice skating|19th century christmas/i,
  guideSkip: /drive thru christmas light|north pole limited|dancing lights|starry nights|christmas on the cumberland|enchanted forest|memphis zoo|light run/i,
  // Pass 3 (Dec 10 2026): Clarksville has its own guide and weekend page (pooled below), which lead with the speedway light show,
  // so this weekend page leads with Holidays at Ruby Falls.
  wkLandmark: { name: "Holidays at Ruby Falls", re: /holidays at ruby falls/i, main: /holidays at ruby falls/i },
  landmark: { name: "Chattanooga Zoo Asian Lantern Festival", re: /asian lantern festival/i, main: /asian lantern festival/i,
    tip: "Wednesday to Sunday evenings from 5:30 pm, lanterns up to 16 feet tall, with Santa photos on December 11, 12, 18 and 19" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/chattanooga|lookout mountain|red bank|hixson|soddy|east ridge|signal mountain|ooltewah|delano/.test(l)) return "Chattanooga and Lookout Mountain";
    if (/clarksville|columbia|nashville|franklin|brentwood|murfreesboro|lebanon|juliet|gallatin|hendersonville|spring hill|eagleville|springfield|smyrna/.test(l)) return "Clarksville and Middle Tennessee";
    if (/knoxville|farragut|maryville|oak ridge|clinton|pigeon forge|sevierville|gatlinburg|johnson city|kingsport|bristol|blountville/.test(l)) return "Knoxville and East Tennessee";
    if (/memphis|germantown|collierville|bartlett|arlington|millington|munford/.test(l)) return "Memphis and West Tennessee";
    return "Chattanooga and Lookout Mountain"; },
  order: ["Chattanooga and Lookout Mountain", "Clarksville and Middle Tennessee", "Knoxville and East Tennessee", "Memphis and West Tennessee"],
  unit: "area",
  // Dec 9 2026 (state autopilot): the state weekend page counts every Tennessee event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once. The 50 biggest
  // events this weekend, then links to every guide's own weekend page.
  poolTop: 50,
  pool: ["/christmas-events/nashville-tn", "/christmas-events/memphis-tn", "/christmas-events/knoxville-tn", "/christmas-events/clarksville-area-tn"],
  // Nashville's and Memphis's own weekend pages rank (Search Console, 28 days: Nashville 547 impressions and 15 clicks,
  // Memphis 265 and 7), so this page leaves their events, and its own reused Nashville, Lebanon and Memphis cards, to them
  wkLeave: { bases: ["/christmas-events/nashville-tn", "/christmas-events/memphis-tn"], ids: /^ev-(?:nashville|lebanon|memphis)-/ },
  hub: "chattanooga-tn", lat: 35.86, lng: -86.35, r: 1, city: "Tennessee", metro: "nashville", state: "/tennessee-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Tennessee is three states in one at Christmas, and the weekend plans change with the end you live in. This is the list Matt and Kelsey keep for everyone outside the city guides: Chattanooga and Lookout Mountain, Clarksville on the Cumberland, Columbia, the Tri-Cities and the mountains past Knoxville. We checked every event on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
    "In Chattanooga, the zoo's lantern festival has Santa photos on Friday and Saturday nights, and Rock City's garden of lights is open every evening with Santa at Carter Cliffs. Under the mountain, Ruby Falls keeps its castle lit and decorated for the season, and Clarksville, now with a weekend list of its own, has its riverwalk lights and the speedway drive through every night."],
  stay: { "Chattanooga and Lookout Mountain": "Chattanooga, Tennessee", "Clarksville and Middle Tennessee": "Clarksville, Tennessee", "Knoxville and East Tennessee": "Knoxville, Tennessee", "Memphis and West Tennessee": "Memphis, Tennessee" },
  stayCity: "Chattanooga, Tennessee",
  around: "Getting around: Tennessee is a driving state. I-24 runs from Clarksville through Nashville to Chattanooga, I-40 crosses the state from Memphis to Knoxville, and I-81 heads up to the Tri-Cities.",
};
