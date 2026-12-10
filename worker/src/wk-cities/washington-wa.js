// Washington this-weekend page settings (Dec 9 2026; docs/washington-regions.md, docs/state-autopilot.md).
// Written by tools/regions/wa/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-WA/washington), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/washington-wa",
  guide: "/washington-events/best-christmas-activities",
  stay22: { lat: "47.0379", lng: "-122.9007", v: "Olympia, Washington", c: "washington-wa-this-weekend-map" },
  short: "Washington",
  seo: "Washington",
  inName: "Washington",
  say: "Washington", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting. Olympia sits between Seattle and Vancouver on I-5; Spokane is its own trip.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Washington",
    state: "-wa", stateName: "Washington",
    links: [["/washington-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Washington", "Saturday and Sunday by area, with times and the forecast"], ["/washington-events/seattle/best-christmas-activities", "Christmas events in Seattle", "Our Seattle city guide"], ["/washington-events/tacoma/best-christmas-activities", "Christmas events in Tacoma", "Our Tacoma city guide"], ["/washington-events/eastside/best-christmas-activities", "Christmas events in Bellevue and the Eastside", "Our region guide"], ["/washington-events/north-sound/best-christmas-activities", "Christmas events in Everett and the North Sound", "Our region guide"], ["/washington-events/south-king-county/best-christmas-activities", "Christmas events in Kent and South King County", "Our region guide"], ["/washington-events/central-washington/best-christmas-activities", "Christmas events in Leavenworth and Central Washington", "Our region guide"], ["/blog/christmas-train-ride-washington", "Christmas train rides in Washington", "The Polar Express in Chehalis, Steam Into Christmas in Elbe and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/wa/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /christmas tree elegance|snowfest|nutcracker|holidays in the hills|elf the musical|hot cocoa trail|holiday village|brrrzaar|elf in concert/i,
  guideSkip: /christmas ships|kendall yards|orchard park|river park square|carriage rides|snowflake lane|garden d|holiday hooves|clam lights|christmastown|village of lights|light fest|toy train/i,
  wkLandmark: { name: "Ballet Northwest Nutcracker", re: /the nutcracker by ballet northwest/i, main: /the nutcracker by ballet northwest/i },
  landmark: { name: "Christmas Tree Elegance in Spokane", re: /christmas tree elegance/i, main: /christmas tree elegance/i,
    tip: "Decorated trees on the second level of River Park Square, December 1 to 13; raffle tickets $1" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/seattle|tacoma|bellevue|redmond|kirkland|bothell|woodinville|kenmore|issaquah|sammamish|mercer island|snoqualmie|north bend|everett|edmonds|lynnwood|mill creek|mukilteo|snohomish|lake stevens|monroe|arlington|marysville|oak harbor|renton|kent|auburn|covington|maple valley|des moines|shoreline|burien|tukwila|seatac|puyallup|lakewood|federal way|bonney lake|gig harbor|spanaway|eatonville|fife|sumner|orting|fircrest|university place|stanwood|tulalip/.test(l)) return "Seattle, Tacoma and the Sound";
    if (/olympia|lacey|tumwater|yelm|vancouver|camas|washougal|battle ground|ridgefield|la center|yacolt|longview/.test(l)) return "Olympia and Southwest Washington";
    if (/leavenworth|cashmere|wenatchee|yakima|union gap|selah|tieton|naches|toppenish|richland|kennewick|pasco|benton city/.test(l)) return "Central Washington";
    if (/spokane|liberty lake|coeur/.test(l)) return "Spokane and the Inland Northwest";
    return "Seattle, Tacoma and the Sound"; },
  order: ["Seattle, Tacoma and the Sound", "Olympia and Southwest Washington", "Central Washington", "Spokane and the Inland Northwest"],
  unit: "area",
  // Dec 9 2026 (state autopilot): the state weekend page counts every Washington event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // Dec 9 2026: the 50 biggest events this weekend (the full list was 2.2 MB), then links to every guide's own weekend page
  poolTop: 50,
  pool: ["/christmas-events/seattle-wa", "/christmas-events/tacoma-wa", "/christmas-events/eastside-wa", "/christmas-events/north-sound-wa", "/christmas-events/south-king-county-wa", "/christmas-events/central-washington-wa"],
  hub: "spokane-wa", lat: 47.3, lng: -120.8, r: 1, city: "Washington", metro: "seattle", state: "/washington-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for all of Washington: the biggest Christmas events on our Washington guides this weekend (every guide's full weekend list is linked at the bottom), from Seattle, Tacoma and the Eastside to Olympia, Vancouver, Leavenworth and Spokane. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "The state is a long drive end to end, so we would pick one area a day. In Spokane, Snowfest takes over downtown on Saturday, December 12, with the Great Snow Summoning. In Olympia, Ballet Northwest dances The Nutcracker both days, and in Washougal, Holidays in the Hills is a mile of lights from your own car."],
  stay: {"Seattle, Tacoma and the Sound": "Olympia, Washington", "Olympia and Southwest Washington": "Olympia, Washington", "Central Washington": "Olympia, Washington", "Spokane and the Inland Northwest": "Olympia, Washington"},
  stayCity: "Olympia, Washington",
  around: "Getting around: Washington is a driving state outside Seattle. I-5 runs from Vancouver through Olympia, Tacoma and Seattle to Everett, I-90 crosses the Cascades to Spokane, and Highway 2 reaches Leavenworth.",
};
