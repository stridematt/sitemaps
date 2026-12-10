// Wisconsin this-weekend page settings (Dec 10 2026, Wisconsin pass 2; docs/wisconsin-regions.md, docs/state-autopilot.md).
// A state guide: its base is a placeholder address that never had a page (the D1 move row joins it to the guide by place_id
// US-WI/wisconsin), so the weekend machinery works as for every other guide. The guide holds Eau Claire and the Chippewa
// Valley, Hudson, La Crosse and Onalaska, Baraboo and the Dells, Kenosha and Watertown, plus the biggest light shows of the
// Madison, Green Bay and Janesville guides. Written by hand (tools/regions/wi/mk_wk.py writes the pass 1 region files only).
export default {
  base: "/christmas-events/wisconsin-wi",
  guide: "/wisconsin-events/best-christmas-activities",
  stay22: { lat: "43.6275", lng: "-89.7710", v: "Wisconsin Dells", c: "wisconsin-wi-this-weekend-map" },
  short: "Wisconsin",
  seo: "Wisconsin",
  inName: "Wisconsin",
  say: "Wisconsin", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the corner of the state we are visiting. Eau Claire puts Chippewa Falls and Menomonie within half an hour, the Dells are the base for Baraboo and North Freedom, and Kenosha sits between Milwaukee and the Illinois line.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Wisconsin Dells, Wisconsin",
    state: "-wi", stateName: "Wisconsin",
    links: [["/wisconsin-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Wisconsin", "Saturday and Sunday by area, with times and the forecast"],
      ["/wisconsin-events/milwaukee/best-christmas-activities", "Christmas events in Milwaukee", "Our Milwaukee city guide, with Brookfield, Menomonee Falls and Oconomowoc"],
      ["/wisconsin-events/madison/best-christmas-activities", "Christmas events in Madison and Dane County", "Our region guide, with Middleton, Verona and Mount Horeb"],
      ["/wisconsin-events/green-bay/best-christmas-activities", "Christmas events in Green Bay and the Fox Cities", "Our region guide, with Appleton, Neenah and Oshkosh"],
      ["/wisconsin-events/janesville/best-christmas-activities", "Christmas events in Janesville, Beloit and Lake Geneva", "Our region guide, with Whitewater and Edgerton"],
      ["/blog/christmas-train-ride-wisconsin", "Christmas train rides in Wisconsin", "The Santa Express in North Freedom, the East Troy trains and more"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/wi/reg_wi.py. Statewide searches are
  // Christmas trains (the train guide and ride pages), the town queries are parades that are over, and the other guides'
  // leads and the event pages that already win with clicks (Irvine Park, Oakwood Mall, the Carnival of Lights) stay out of
  // the description (guideSkip). The guide leads with the Dells' Tree of Light, the weekend page with the Eau Claire trolley.
  demand: /tree of light|schoolhouse christmas trolley|saturdays with santa|wakanda|octagon|seasonal train exhibit|santa.s house|jolly jingle|skate with santa|rudolph/i,
  guideSkip: /santa express|polar express|christmas trains?|holiday train|parade|tree lighting|irvine park|christmas village|oakwood mall|carnival of lights|zoo lights|garden of lights|rotary botanical|home run holiday|timber rattlers|holiday express|cave of lights|nutcracker in the castle/i,
  wkLandmark: { name: "Eau Claire Christmas Trolley", re: /schoolhouse christmas trolley/i, main: /schoolhouse christmas trolley/i },
  landmark: { name: "Wisconsin Dells Tree of Light", re: /tree of light/i, main: /tree of light/i,
    tip: "Every night, 4:30 to 11 pm, through mid-January; free, with free parking downtown" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase(), z = String(pc || "").slice(0, 3);
    if (/eau claire|chippewa|menomonie|altoona|elk mound|hudson|river falls|hammond|la crosse|onalaska|durand|osseo/.test(l)) return "Eau Claire, Hudson and the west";
    if (/baraboo|dells|north freedom|portage|madison|middleton|verona|fitchburg|waunakee|sun prairie|stoughton|mount horeb|blue mounds|new glarus|spring green|monona/.test(l)) return "Madison, Baraboo and the Dells";
    if (/green bay|de pere|appleton|neenah|menasha|oshkosh|manitowoc|kaukauna|howard|suamico/.test(l)) return "Green Bay and the Fox Cities";
    if (/janesville|beloit|edgerton|milton|whitewater|lake geneva|east troy|delavan|elkhorn/.test(l)) return "Janesville, Beloit and Lake Geneva";
    if (/kenosha|racine|caledonia|watertown|beaver dam|fort atkinson|jefferson|milwaukee|waukesha|brookfield|wauwatosa|west allis|greendale|cedarburg|west bend|eagle|oconomowoc/.test(l)) return "Kenosha, Watertown and Milwaukee";
    if (/^(540|546|547)/.test(z)) return "Eau Claire, Hudson and the west";
    if (/^(541|542|543|549)/.test(z)) return "Green Bay and the Fox Cities";
    if (/^(530|531|532|534)/.test(z)) return "Kenosha, Watertown and Milwaukee";
    return "Madison, Baraboo and the Dells"; },
  order: ["Eau Claire, Hudson and the west", "Madison, Baraboo and the Dells", "Kenosha, Watertown and Milwaukee", "Green Bay and the Fox Cities", "Janesville, Beloit and Lake Geneva"],
  unit: "area",
  // the state weekend page counts every Wisconsin event this weekend, so it takes in the cards of every Wisconsin guide
  // (serveWeekend, wkPoolMerge); an event on two guides is kept once. The 50 biggest events this weekend, then links to every
  // guide's own weekend page.
  poolTop: 50,
  pool: ["/christmas-events/milwaukee-wi", "/christmas-events/madison-wi", "/christmas-events/green-bay-wi", "/christmas-events/janesville-wi"],
  // Milwaukee's weekend page ranks on its own (Search Console, 28 days: 730 impressions and 30 clicks at 8.0), so this page
  // leaves its events to it. The new Madison, Green Bay and Janesville weekend pages (live Dec 10) are pooled.
  wkLeave: { bases: ["/christmas-events/milwaukee-wi"] },
  hub: "madison-wi", lat: 44.5, lng: -89.6, r: 1, city: "Wisconsin", metro: "milwaukee", state: "/christmas-events/wisconsin",
  hood: (pc, area) => area,
  intro: ["Wisconsin in December is a long state to cross, and this weekend page from Matt and Kelsey keeps the whole of it in one list: the towns no other guide of ours covers, from Eau Claire and Hudson to Baraboo, Kenosha and Watertown, plus the events in Madison, Green Bay and Janesville. Every one was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.",
    "Up in the Chippewa Valley, the schoolhouse trolley leaves Carson Park in Eau Claire on weekend afternoons, Santa keeps Saturday hours in downtown Chippewa Falls, and Irvine Park's village stays lit until 10. Further south, Baraboo's Santa sits in the Al. Ringling Theatre, the Octagon House in Watertown opens for Christmas tours, and the ballpark light shows in Appleton and Beloit are open on weekend evenings."],
  stay: { "Eau Claire, Hudson and the west": "Eau Claire, Wisconsin", "Madison, Baraboo and the Dells": "Wisconsin Dells, Wisconsin", "Kenosha, Watertown and Milwaukee": "Kenosha, Wisconsin",
    "Green Bay and the Fox Cities": "Appleton, Wisconsin", "Janesville, Beloit and Lake Geneva": "Janesville, Wisconsin" },
  stayCity: "Wisconsin Dells, Wisconsin",
  around: "Getting around: Wisconsin is a driving state. I-94 runs from Hudson through Eau Claire to the Dells, Madison and Milwaukee, I-90 links La Crosse to the Dells and Janesville, and I-41 heads north from Milwaukee to Oshkosh, Appleton and Green Bay.",
};
