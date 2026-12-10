// Michigan this-weekend page settings (Dec 10 2026; docs/michigan-regions.md "Pass 2", docs/state-autopilot.md).
// A state guide: its base is a placeholder address that never had a page (the D1 move row joins it to the guide by place_id
// US-MI/michigan). The guide holds Flint, Fenton, Byron, Frankenmuth, Kalamazoo, Battle Creek, Marshall, Howell, Hartland,
// Brighton, Monroe and the rest of the state outside the Detroit, Grand Rapids and Lansing city guides and the two metro Detroit
// region guides, plus the biggest events of those five guides.
export default {
  base: "/christmas-events/michigan-mi",
  guide: "/michigan-events/best-christmas-activities",
  stay22: { lat: "43.0125", lng: "-83.6875", v: "Flint, Michigan", c: "michigan-mi-this-weekend-map" },
  short: "Michigan",
  seo: "Michigan",
  inName: "Michigan",
  say: "Michigan", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the corner of the state we are visiting. Flint puts Crossroads Village, Fenton and Frankenmuth within half an hour, Kalamazoo is the base for Gilmore, Gull Meadow and the Merry Mile in Marshall, and Brighton sits between Howell, Hartland and Ann Arbor.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Frankenmuth, Michigan",
    state: "-mi", stateName: "Michigan",
    links: [["/michigan-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Michigan", "Saturday and Sunday by area, with times and the forecast"],
      ["/michigan-events/detroit/best-christmas-activities", "Christmas events in Detroit", "Our Detroit city guide"],
      ["/michigan-events/oakland-macomb/best-christmas-activities", "Christmas events in Oakland and Macomb Counties", "Our region guide, with Rochester, Royal Oak, Holly and Mount Clemens"],
      ["/michigan-events/wayne-county/best-christmas-activities", "Christmas events in Dearborn and Wayne County", "Our region guide, with Dearborn, Northville and Lincoln Park"],
      ["/michigan-events/grand-rapids/best-christmas-activities", "Christmas events in Grand Rapids", "Our Grand Rapids city guide, with Holland, Byron Center and Muskegon"],
      ["/michigan-events/lansing/best-christmas-activities", "Christmas events in Lansing", "Our Lansing city guide, with East Lansing and Okemos"],
      ["/blog/christmas-train-ride-michigan", "Christmas train rides in Michigan", "Christmas at Crossroads in Flint, the North Pole Express in Owosso and more"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/mi/reg_mi.py. The guide leads with Christmas
  // at Crossroads Village (Flint) and the weekend page with the Gilmore Car Museum's Winter Wonderland; the other guides' own leads
  // and the sold-out trains stay out of the description (guideSkip).
  demand: /crossroads|merry mile|gilmore|walk through the lights|winter wanderland|spicer|tree walk|holiday pops|old fashioned christmas/i,
  guideSkip: /big bright light show|wild lights|greenfield village|lightfest|wonderland of lights|lite show|fantasyland|hollydazzle|parade|north pole express|santa train|santa express/i,
  wkLandmark: { name: "Gilmore Car Museum Winter Wonderland", re: /gilmore car museum winter wonderland/i, main: /gilmore car museum winter wonderland/i },
  landmark: { name: "Crossroads Village Christmas", re: /christmas at crossroads/i, main: /christmas at crossroads village/i,
    tip: "Select nights to December 27, 4 to 9 pm; village-only tickets are $15 for children and $17 for adults" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase(), z = String(pc || "").slice(0, 5);
    if (/flint|fenton|frankenmuth|byron|grand blanc|owosso|linden|clio/.test(l)) return "Flint and Frankenmuth";
    if (/kalamazoo|portage|richland|hickory corners|battle creek|marshall|vicksburg|albion/.test(l)) return "Kalamazoo and Battle Creek";
    if (/howell|hartland|brighton|fowlerville|pinckney/.test(l)) return "Livingston County";
    if (/monroe|milan|dundee/.test(l)) return "Monroe";
    if (/^48[0-3]/.test(z)) return "Metro Detroit";
    if (/lansing|okemos|mason|williamston/.test(l) || /^489/.test(z)) return "Lansing and West Michigan";
    if (/^49[3-5]/.test(z)) return "Lansing and West Michigan";
    return "Around Michigan"; },
  order: ["Flint and Frankenmuth", "Kalamazoo and Battle Creek", "Livingston County", "Monroe", "Metro Detroit", "Lansing and West Michigan", "Around Michigan"],
  unit: "area",
  // The state weekend page counts every Michigan event this weekend, so it takes in the cards of the state's other guides
  // (serveWeekend, wkPoolMerge); an event on two guides is kept once. The 50 biggest events this weekend, then links to every
  // guide's own weekend page.
  poolTop: 50,
  pool: ["/christmas-events/detroit-mi", "/christmas-events/oakland-macomb-mi", "/christmas-events/wayne-county-mi", "/christmas-events/grand-rapids-mi", "/christmas-events/lansing-mi"],
  // The Detroit, Grand Rapids and Lansing weekend pages rank on their own (Search Console, 28 days: Grand Rapids 822 impressions and
  // 28 clicks at 7.5, Detroit 685 and 23 at 8.3, Lansing 359 and 18 at 8.2), so this page leaves their events, and its own reused
  // Comstock Park and Lansing cards, to them. The two new metro Detroit region guides are pooled.
  wkLeave: { bases: ["/christmas-events/detroit-mi", "/christmas-events/grand-rapids-mi", "/christmas-events/lansing-mi"], ids: /^ev-(?:comstock-park|lansing)-/ },
  hub: "flint-mi", lat: 42.75, lng: -84.6, r: 1, city: "Michigan", metro: "detroit", state: "/michigan-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Michigan's Christmas weekends are spread thin and wide, from a village of old buildings outside Flint to a car museum in the fields near Kalamazoo and a mile of lights at the Marshall fairgrounds. This page is Matt and Kelsey's pick of all of it for Saturday and Sunday, sorted by area with start times, prices and the forecast, and each event was checked on its host's own page.",
    "On Saturday, December 12 we would go to the Battle Creek Winter Wanderland in the afternoon for Santa, the Grinch and wagon rides, then drive to Marshall, where Santa meets cars on the Merry Mile. Sunday we would aim for Flint: a 4 pm planetarium show, then Crossroads Village until 9. The two metro Detroit region guides have their own weekend pages too."],
  stay: { "Flint and Frankenmuth": "Flint, Michigan", "Kalamazoo and Battle Creek": "Kalamazoo, Michigan", "Livingston County": "Brighton, Michigan", "Monroe": "Monroe, Michigan", "Metro Detroit": "Royal Oak, Michigan", "Lansing and West Michigan": "Lansing, Michigan", "Around Michigan": "Flint, Michigan" },
  stayCity: "Flint, Michigan",
  around: "Getting around: Michigan is a driving state. I-75 runs from Monroe through Detroit to Flint and Frankenmuth, I-94 links Detroit, Ann Arbor, Marshall, Battle Creek and Kalamazoo, and I-96 crosses from Detroit past Brighton and Howell to Lansing and Grand Rapids.",
};
