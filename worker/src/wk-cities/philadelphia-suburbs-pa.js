// the Philadelphia Suburbs this-weekend page settings (Dec 9 2026; docs/pennsylvania-regions.md, docs/state-autopilot.md).
// Written by tools/regions/pa/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-PA/philadelphia-suburbs), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/philadelphia-suburbs-pa",
  guide: "/pennsylvania-events/philadelphia-suburbs/best-christmas-activities",
  stay22: { lat: "39.9607", lng: "-75.6055", v: "West Chester, Pennsylvania", c: "philadelphia-suburbs-pa-this-weekend-map" },
  short: "Philly Suburbs",
  seo: "Philadelphia Suburbs",
  inName: "the Philadelphia Suburbs",
  say: "the Philadelphia Suburbs", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in West Chester, with restaurants on Gay Street. From there Longwood is 25 minutes south and Media is a short drive east.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Philadelphia, Pennsylvania",
    state: "-pa", stateName: "Pennsylvania",
    links: [["/pennsylvania-events/philadelphia-suburbs/best-christmas-activities/this-weekend", "Christmas events this weekend: the Philadelphia Suburbs", "Saturday and Sunday by area, with times and the forecast"], ["/pennsylvania-events/philadelphia/best-christmas-activities", "Christmas events in Philadelphia", "Our city guide"], ["/pennsylvania-events/lancaster/best-christmas-activities", "Christmas events in Lancaster", "Our city guide"], ["/pennsylvania-events/lehigh-valley/best-christmas-activities", "Christmas events in Allentown and the Lehigh Valley", "Our region guide"], ["/christmas-events/pennsylvania", "Christmas events across Pennsylvania", "Our Pennsylvania events page"], ["/blog/christmas-train-ride-pennsylvania", "Christmas train rides in Pennsylvania", "Strasburg, New Hope, Jim Thorpe and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/pa/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /wild lights|elmwood|shady brook|longwood|sesame place|linvilla|brandywine|glencairn|firebird|peddler|helicopter|nutcracker|christmas story|white christmas/i,
  guideSkip: /north pole express|santa.?s express|grand illumination|christmas in wayne|santa.?s parade/i,
  wkLandmark: { name: "Rose Tree Festival of Lights", re: /rose tree festival of lights/i, main: /rose tree festival of lights/i },
  landmark: { name: "Elmwood Park Zoo Wild Lights", re: /elmwood park zoo wild lights/i, main: /elmwood park zoo wild lights/i,
    tip: "Select nights to December 30, 5 to 9 pm, nightly December 11 to 23 and 26 to 30; adults $27.95 online" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/west chester|kennett|chadds ford|downingtown|malvern|paoli|phoenixville|exton|berwyn|oxford|coatesville/.test(l)) return "Chester County";
    if (/media|wayne|devon|newtown square|swarthmore|springfield|havertown|bryn mawr|ardmore/.test(l)) return "Delaware County and the Main Line";
    if (/norristown|king of prussia|lansdale|hatfield|telford|glenside|bryn athyn|jenkintown|abington|trappe|collegeville|pottstown|ambler|souderton|horsham/.test(l)) return "Montgomery County";
    if (/doylestown|new hope|lahaska|yardley|langhorne|bristol|levittown|newtown|southampton|perkasie|sellersville/.test(l)) return "Bucks County";
    return "Chester County"; },
  order: ["Chester County", "Delaware County and the Main Line", "Montgomery County", "Bucks County"],
  unit: "area",
  hub: "west-chester-pa", lat: 40.08, lng: -75.35, r: 0.45, city: "the Philadelphia Suburbs", metro: "philadelphia", state: "/christmas-events/pennsylvania",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for the Philadelphia suburbs: West Chester, Kennett Square and Downingtown in Chester County, Media and Wayne on the Main Line side, Norristown and Lansdale in Montgomery County, and Doylestown, New Hope and Bristol in Bucks. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is the full one: Santa lands at the American Helicopter Museum in the morning, Downingtown has its parade at 3 and Phoenixville burns its firebird at 6:30. For two of you, A Longwood Christmas at night is the easy pick. With the kids we would end at the free Rose Tree Park lights in Media."],
  stay: {"Chester County": "West Chester, Pennsylvania", "Delaware County and the Main Line": "West Chester, Pennsylvania", "Montgomery County": "West Chester, Pennsylvania", "Bucks County": "West Chester, Pennsylvania"},
  stayCity: "West Chester, Pennsylvania",
  around: "Getting around: the suburbs are a driving area. US 202 links West Chester, King of Prussia and Doylestown, I-476 runs north and south, and SEPTA Regional Rail reaches Media, Paoli, Lansdale, Doylestown and Norristown from Center City.",
};
