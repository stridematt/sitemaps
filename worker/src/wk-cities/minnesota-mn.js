// Minnesota this-weekend page settings (Dec 10 2026; docs/minnesota-regions.md, docs/state-autopilot.md).
// Written by tools/regions/mn/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MN/minnesota), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/minnesota-mn",
  guide: "/minnesota-events/best-christmas-activities",
  stay22: { lat: "46.7867", lng: "-92.1005", v: "Duluth, Minnesota", c: "minnesota-mn-this-weekend-map" },
  short: "Minnesota",
  seo: "Minnesota",
  inName: "Minnesota",
  say: "Minnesota", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting: Canal Park in Duluth for Bentleyville, downtown Rochester for the south, and the Twin Cities for the metro light shows.",
    todoH: "More to book with the family nearby",
    todoP: "A Minnesota December has short days and cold ones, so we like a booked indoor stop between the light shows. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Minnesota",
    state: "-mn", stateName: "Minnesota",
    links: [["/minnesota-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Minnesota", "Saturday and Sunday by area, with times and the forecast"], ["/minnesota-events/minneapolis/best-christmas-activities/this-weekend", "Christmas events this weekend: Minneapolis", "Our Minneapolis weekend list"], ["/minnesota-events/saint-paul/best-christmas-activities/this-weekend", "Christmas events this weekend: Saint Paul", "Our Saint Paul weekend list"], ["/minnesota-events/minneapolis/best-christmas-activities", "Christmas events in Minneapolis", "Our city guide"], ["/minnesota-events/saint-paul/best-christmas-activities", "Christmas events in Saint Paul", "Our city guide"], ["/minnesota-events/west-metro/best-christmas-activities", "Christmas events in Minnetonka, Chaska and the West Metro", "Our region guide"], ["/minnesota-events/south-metro/best-christmas-activities", "Christmas events in Eagan, Bloomington and the South Metro", "Our region guide"], ["/blog/christmas-train-ride-minnesota", "Christmas train rides in Minnesota", "The Christmas City Express in Duluth, Santa's Train Shop in St. Paul and the Holiday Train"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/mn/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /bentleyville|nutcracker|holiday train|charlie brown|wild santa|snow globe|noon year/i,
  guideSkip: /northern lights|black family|trista|christmas in the village|magic of lights|everly|holly trolley|north pole express|christkindl|ridgedale|zoo|flower show/i,
  wkLandmark: { name: "The Nutcracker: A Duluth Tale", re: /nutcracker: a duluth tale/i, main: /nutcracker: a duluth tale/i },
  landmark: { name: "Bentleyville Tour of Lights", re: /bentleyville/i, main: /bentleyville/i,
    tip: "Free nightly to December 26 at Bayfront Festival Park in Duluth, 5 to 9 pm Sunday to Thursday and to 10 pm Fridays and Saturdays; parking is $12" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/minneapolis|saint paul|st. paul|minnetonka|excelsior|minnetrista|chaska|chanhassen|waconia|eden prairie|st. louis park|saint louis park|golden valley|new hope|brooklyn park|rogers|loretto|elk river|otsego|ramsey|coon rapids|anoka|bloomington|richfield|eagan|burnsville|apple valley|lakeville|rosemount|inver grove heights|south st. paul|farmington|hastings|cottage grove|shakopee|roseville|shoreview|white bear lake|woodbury|oakdale|stillwater|lake elmo|blaine|maplewood|falcon heights|mendota heights/.test(l)) return "The Twin Cities";
    if (/duluth|two harbors|knife river/.test(l)) return "Duluth and the North Shore";
    if (/rochester|faribault|northfield|austin/.test(l)) return "Rochester and Southern Minnesota";
    if (/saint cloud|st. cloud|kimball|sauk rapids/.test(l)) return "Saint Cloud and Central Minnesota";
    return "The Twin Cities"; },
  order: ["The Twin Cities", "Duluth and the North Shore", "Rochester and Southern Minnesota", "Saint Cloud and Central Minnesota"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Minnesota event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: ["/christmas-events/minneapolis-mn", "/christmas-events/saint-paul-mn", "/christmas-events/west-metro-mn", "/christmas-events/south-metro-mn"],
  // Search Console (28 days to Dec 10 2026): Minneapolis's (859 impressions, 41 clicks at 6.7) and Saint Paul's (586, 34 at 7.9)
  // own weekend pages rank while this page is new, so their events stay on those pages, linked in the footer
  wkLeave: { bases: ["/christmas-events/minneapolis-mn", "/christmas-events/saint-paul-mn"] },
  hub: "duluth-mn", lat: 45.6, lng: -93.6, r: 1, city: "Minnesota", metro: "minneapolis-st-paul", state: "/christmas-events/minnesota",
  hood: (pc, area) => area,
  intro: ["Minnesota in December means planning around the cold, and we, Matt and Kelsey, would pick one part of the state for each day: Duluth for the harbor lights, Rochester for its library mornings, Saint Cloud for a matinee, and the Twin Cities suburbs for their light shows. Minneapolis and Saint Paul keep their own weekend lists, linked at the bottom. Every event here was checked on its host's page.", "This weekend in Duluth, Minnesota Ballet's Nutcracker plays the DECC on Friday at 7 and Saturday and Sunday at 3, the Wild Santa 5K fills Lincoln Park on Saturday morning, and Bentleyville is lit every night. Saint Cloud's Paramount Center has Stroia Dance's Nutcracker all three days, and the Holiday Train reaches Hastings at 8:45 pm Saturday."],
  stay: {"The Twin Cities": "Bloomington, Minnesota", "Duluth and the North Shore": "Duluth, Minnesota", "Rochester and Southern Minnesota": "Rochester, Minnesota", "Saint Cloud and Central Minnesota": "Saint Cloud, Minnesota"},
  stayCity: "Duluth, Minnesota",
  around: "Getting around: Minnesota is a driving state in winter. I-35 runs from the Twin Cities north to Duluth and south toward Faribault, US 52 reaches Rochester, and I-94 heads northwest to Saint Cloud; check road conditions before a long drive in snow.",
};
