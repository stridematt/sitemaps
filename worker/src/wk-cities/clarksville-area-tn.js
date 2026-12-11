// Clarksville this-weekend page settings (Dec 10 2026, Tennessee pass 3; docs/tennessee-regions.md, docs/weekend-cities/clarksville-area-tn.md).
// A city guide: its base is a placeholder address that never had a page (the key "clarksville-area" is not a town slug; the D1
// move row joins it to the guide by place_id US-TN/clarksville-area), so the weekend machinery works as for every guide.
export default {
  base: "/christmas-events/clarksville-area-tn",
  guide: "/tennessee-events/clarksville/best-christmas-activities",
  stay22: { lat: "36.5298", lng: "-87.3595", v: "Downtown Clarksville", c: "clarksville-area-tn-this-weekend-map" },
  short: "Clarksville",
  seo: "Clarksville",
  inName: "Clarksville",
  say: "Clarksville", placeWord: "city",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay downtown: McGregor Park and the Riverwalk, the Customs House Museum, F&M Bank Arena and Downtown Commons are all close, and the speedway is a short drive away.",
    todoH: "More to book with the family nearby",
    todoP: "Between the lights, Clarksville has river parks, a fort from the 1860s and Nashville an hour away. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Clarksville, Tennessee",
    state: "-tn", stateName: "Tennessee",
    links: [["/tennessee-events/clarksville/best-christmas-activities/this-weekend", "Christmas events this weekend: Clarksville", "Saturday and Sunday by area, with times and the forecast"],
      ["/tennessee-events/clarksville/best-christmas-activities", "Christmas events in Clarksville", "Our Clarksville guide, every event we checked"],
      ["/tennessee-events/nashville/best-christmas-activities", "Christmas events in Nashville", "Our Nashville city guide, about an hour southeast"],
      ["/tennessee-events/best-christmas-activities", "Christmas events across Tennessee", "Our Tennessee state guide"],
      ["/blog/christmas-train-ride-tennessee", "Christmas train rides in Tennessee", "The North Pole Limited in Chattanooga and every other ride"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/tn/reg_cv.py. The guide and the weekend page
  // lead with the speedway light show; Christmas on the Cumberland keeps its own page, and the parade searches are for an event now over.
  demand: /drive thru christmas light|snowflake special|19th century christmas|cirque musica|christmas of kindness|ice sculpting/i,
  guideSkip: /christmas on the cumberland|christmas parade|light run|polar express/i,
  wkLandmark: { name: "Clarksville Drive Thru Light Show", re: /drive thru christmas light show/i, main: /drive thru christmas light show/i },
  landmark: { name: "Clarksville Drive Thru Light Show", re: /drive thru christmas light show/i, main: /drive thru christmas light show/i,
    tip: "Nightly to January 2 at the Clarksville Speedway, from 5:30 pm; $30.08 a carload of seven or fewer" },
  // by ZIP: downtown and the river (37040) and the rest of the city
  areas: (pc) => /^37040$/.test(String(pc || "").trim()) ? "Downtown and the river" : "Around Clarksville",
  order: ["Downtown and the river", "Around Clarksville"],
  unit: "area",
  hub: "clarksville-tn", lat: 36.53, lng: -87.36, r: 0.25, city: "Clarksville", metro: "clarksville", state: "/christmas-events/tennessee",
  hood: (pc, area) => area,
  intro: ["Clarksville is easy to do in a weekend because nearly everything sits by the Cumberland River, from the Riverwalk lights to the museum in the old customs house, and we, Matt and Kelsey, would add one carload through the speedway show for the grandparents. Every event below was checked on its host's own page and comes with start times, prices and the forecast.",
    "Saturday, December 12 is the busy one: the Customs House Museum runs its model trains for the Snowflake Special at 10:30, Fort Defiance holds A 19th Century Christmas from 3 to 4:30 with sign-up ahead, and the lights on the Riverwalk and at the speedway come on after dark."],
  stay: { "Downtown and the river": "Downtown Clarksville, Clarksville", "Around Clarksville": "Clarksville, Tennessee" },
  stayCity: "Clarksville, Tennessee",
  around: "Getting around: you need a car. Downtown Clarksville, McGregor Park and the Riverwalk are close together; the speedway and fairgrounds are a short drive away, and Nashville is about an hour southeast on I-24.",
};
