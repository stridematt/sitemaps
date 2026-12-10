// Massachusetts this-weekend page settings (Dec 9 2026; docs/massachusetts-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ma/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MA/massachusetts), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/massachusetts-ma",
  guide: "/massachusetts-events/best-christmas-activities",
  stay22: { lat: "42.2626", lng: "-71.8023", v: "Worcester, Massachusetts", c: "massachusetts-ma-this-weekend-map" },
  short: "Massachusetts",
  seo: "Massachusetts",
  inName: "Massachusetts",
  say: "Massachusetts", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Worcester, in the middle of the state. From there Boylston is just north and Springfield is west on the Pike.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Massachusetts",
    state: "-ma", stateName: "Massachusetts",
    links: [["/massachusetts-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Massachusetts", "Saturday and Sunday by area, with times and the forecast"], ["/massachusetts-events/boston/best-christmas-activities", "Christmas events in Boston", "Our Boston city guide"], ["/massachusetts-events/north-shore/best-christmas-activities", "Christmas events in Salem and the North Shore", "Our region guide"], ["/massachusetts-events/merrimack-valley/best-christmas-activities", "Christmas events in Lowell and the Merrimack Valley", "Our region guide"], ["/massachusetts-events/metrowest/best-christmas-activities", "Christmas events in MetroWest", "Our region guide"], ["/massachusetts-events/south-shore/best-christmas-activities", "Christmas events in Quincy and the South Shore", "Our region guide"], ["/massachusetts-events/southeastern-massachusetts/best-christmas-activities", "Christmas events in Southeastern Massachusetts", "Our region guide"], ["/blog/christmas-train-ride-massachusetts", "Christmas train rides in Massachusetts", "Edaville, the Cape Cod Central and the Berkshire Scenic Railway"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ma/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /bright nights|night lights|hanover theatre|christmas carol|festival of trees|worcester wonderland|la salette|edaville/i,
  guideSkip: /celebration of lights|zoolights|festival of trees at the garden at elm bank|salem trolley|castle hill|family trees/i,
  wkLandmark: { name: "La Salette Christmas Lights", re: /la salette christmas festival of lights/i, main: /la salette christmas festival of lights/i },
  landmark: { name: "Bright Nights Springfield", re: /bright nights at forest park/i, main: /bright nights at forest park/i,
    tip: "Tickets are $30 a car plus a $2 fee through December 27, $20 after, every night through January 3" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/springfield|pittsfield|west|springfield|holyoke|amherst/.test(l)) return "Springfield and the Berkshires";
    if (/worcester|boylston|auburn|millbury|shrewsbury|gardner/.test(l)) return "Worcester and Central Massachusetts";
    if (/salem|ipswich|stoneham|methuen|lowell|beverly/.test(l)) return "Boston and the North Shore";
    if (/wellesley|concord|carver|marshfield|plymouth/.test(l)) return "MetroWest and the South Shore";
    if (/attleboro|foxborough|new|bedford/.test(l)) return "Southeastern Massachusetts";
    return "Springfield and the Berkshires"; },
  order: ["Springfield and the Berkshires", "Worcester and Central Massachusetts", "Boston and the North Shore", "MetroWest and the South Shore", "Southeastern Massachusetts"],
  unit: "area",
  // Dec 9 2026 (state autopilot): the state weekend page counts every Massachusetts event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // Dec 9 2026 (Matt: keep state weekend pages under 2 MB for indexing): the 50 biggest events, then a link to every
  // guide's own weekend page (wkPoolLinks), as California, Washington and Virginia
  poolTop: 50,
  pool: ["/christmas-events/boston-ma", "/christmas-events/north-shore-ma", "/christmas-events/merrimack-valley-ma", "/christmas-events/metrowest-ma", "/christmas-events/south-shore-ma", "/christmas-events/southeastern-massachusetts-ma"],
  hub: "worcester-ma", lat: 42.3, lng: -71.8, r: 1, city: "Massachusetts", metro: "boston", state: "/massachusetts-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for all of Massachusetts: the biggest Christmas events on our Massachusetts guides this weekend (every guide's full weekend list is linked at the bottom), from Springfield and Worcester to Salem, Plymouth and Attleboro. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "The state is three hours end to end, so we would pick one area a day. For the whole family, one car through Bright Nights in Springfield is the easy pick. In the middle of the state, Night Lights at the New England Botanic Garden in Boylston is open every evening, and the Hanover Theatre's free winter festival in Worcester runs before its shows on December 18 to 20."],
  stay: {"Springfield and the Berkshires": "Worcester, Massachusetts", "Worcester and Central Massachusetts": "Worcester, Massachusetts", "Boston and the North Shore": "Worcester, Massachusetts", "MetroWest and the South Shore": "Worcester, Massachusetts", "Southeastern Massachusetts": "Worcester, Massachusetts"},
  stayCity: "Worcester, Massachusetts",
  around: "Getting around: Massachusetts is a driving state outside Boston. The Mass Pike runs from Boston to Worcester and Springfield, and Route 2 and Route 9 cross the middle.",
};
