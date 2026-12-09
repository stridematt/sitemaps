// Lowell and the Merrimack Valley this-weekend page settings (Dec 9 2026; docs/massachusetts-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ma/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MA/merrimack-valley), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/merrimack-valley-ma",
  guide: "/massachusetts-events/merrimack-valley/best-christmas-activities",
  stay22: { lat: "42.6334", lng: "-71.3162", v: "Lowell, Merrimack Valley", c: "merrimack-valley-ma-this-weekend-map" },
  short: "Lowell",
  seo: "Lowell",
  inName: "Lowell and the Merrimack Valley",
  say: "Lowell and the Merrimack Valley", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Lowell, near the Memorial Auditorium. From there Methuen is up I-495 and Stoneham is down I-93.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Lowell, Massachusetts",
    state: "-ma", stateName: "Massachusetts",
    links: [["/massachusetts-events/merrimack-valley/best-christmas-activities/this-weekend", "Christmas events this weekend: Lowell and the Merrimack Valley", "Saturday and Sunday by area, with times and the forecast"], ["/massachusetts-events/boston/best-christmas-activities", "Christmas events in Boston", "Our Boston city guide"], ["/massachusetts-events/north-shore/best-christmas-activities", "Christmas events in Salem and the North Shore", "Our region guide"], ["/massachusetts-events/metrowest/best-christmas-activities", "Christmas events in MetroWest", "Our region guide"], ["/massachusetts-events/south-shore/best-christmas-activities", "Christmas events in Quincy and the South Shore", "Our region guide"], ["/massachusetts-events/southeastern-massachusetts/best-christmas-activities", "Christmas events in Southeastern Massachusetts", "Our region guide"], ["/massachusetts-events/best-christmas-activities", "Christmas events across Massachusetts", "Our state guide, with Springfield and Worcester"], ["/blog/christmas-train-ride-massachusetts", "Christmas train rides in Massachusetts", "Edaville, the Cape Cod Central and the Berkshire Scenic Railway"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ma/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /celebration of lights|mann orchards|zoolights|buttonwoods|santa social|santa.s workshop|sounds of christmas|holiday pops|christmas carol/i,
  guideSkip: /haverhill santa parade|tyngsborough festival of trees|methuen festival of trees|city of lights parade/i,
  wkLandmark: { name: "Buttonwoods Festival of Trees", re: /festival of trees at the buttonwoods/i, main: /festival of trees at the buttonwoods/i },
  landmark: { name: "Mann Orchards Christmas Lights", re: /merrimack valley celebration of lights/i, main: /merrimack valley celebration of lights/i,
    tip: "Tickets are by the car, $22.99 online Monday to Thursday and $26.99 online Friday to Sunday, every night through December 30" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/lowell|westford|billerica|chelmsford|dracut|tewksbury|tyngsborough|wilmington/.test(l)) return "Lowell, Westford and Billerica";
    if (/methuen|haverhill|andover|north|andover|lawrence/.test(l)) return "Methuen, Haverhill and the Andovers";
    if (/woburn|stoneham|reading|winchester|burlington|melrose/.test(l)) return "Woburn, Stoneham and Reading";
    return "Lowell, Westford and Billerica"; },
  order: ["Lowell, Westford and Billerica", "Methuen, Haverhill and the Andovers", "Woburn, Stoneham and Reading"],
  unit: "area",
  hub: "lowell-ma", lat: 42.68, lng: -71.2, r: 0.3, city: "Lowell and the Merrimack Valley", metro: "boston", state: "/massachusetts-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Lowell and the Merrimack Valley, from Lowell and Westford to Methuen and Haverhill, with Woburn and Stoneham to the south. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "The farms are the draw here: Santa's Workshop at Smolak, the horse drawn wagon at Krochmal and the drive-through lights at Mann Orchards. For two of you, a weeknight car through the lights is the easy pick. With the kids we would book Smolak's morning workshop and save the afternoon for the Buttonwoods trees in Haverhill, where Santa visits on Saturday from noon to 2."],
  stay: {"Lowell, Westford and Billerica": "Lowell, Massachusetts", "Methuen, Haverhill and the Andovers": "Lowell, Massachusetts", "Woburn, Stoneham and Reading": "Lowell, Massachusetts"},
  stayCity: "Lowell, Massachusetts",
  around: "Getting around: the Merrimack Valley is a driving region. I-495 links Lowell, Methuen and Haverhill, and I-93 runs south past Stoneham.",
};
