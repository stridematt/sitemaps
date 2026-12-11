// Vermont this-weekend page settings (Dec 10 2026; docs/vermont-regions.md, docs/state-autopilot.md).
// Written by tools/regions/vt/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-VT/vermont), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/vermont-vt",
  guide: "/vermont-events/best-christmas-activities",
  stay22: { lat: "43.6243", lng: "-72.5185", v: "Woodstock, Vermont", c: "vermont-vt-this-weekend-map" },
  short: "Vermont",
  seo: "Vermont",
  inName: "Vermont",
  say: "Vermont", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would book a night in Woodstock for Wassail Weekend and Billings Farm, or stay in Montpelier for the library morning, the Grange sing-along and the Nutcracker in Barre.",
    todoH: "More to book with the family nearby",
    todoP: "A Vermont weekend has room around its village events for a little more. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Vermont",
    state: "-vt", stateName: "Vermont",
    links: [["/vermont-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Vermont", "Saturday and Sunday by area, with times and the forecast"], ["/vermont-events/best-christmas-activities", "Christmas events across Vermont", "Our Vermont state guide"], ["/blog/christmas-train-ride-vermont", "Christmas train rides in Vermont", "The Polar Express in Burlington and every other Vermont ride"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/vt/reg_vt.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /wassail|billings farm|winter celebration|nutcracker|cozy up|sing.along/i,
  guideSkip: /polar express|north pole express|santa train|holiday express|holiday pops|jolabokaflod/i,
  wkLandmark: { name: "Woodstock Wassail Weekend", re: /wassail weekend/i, main: /wassail weekend/i },
  landmark: { name: "Billings Farm Winter Celebration", re: /winter celebration on the farm/i, main: /winter celebration on the farm/i,
    tip: "Daily from December 19 to January 3, 10 am to 4 pm, at Billings Farm in Woodstock; included with admission, with candle dipping and sleigh rides on select days" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/woodstock|quechee|white river junction|rutland|chester|bellows falls|ludlow|brattleboro/.test(l)) return "Woodstock and the south";
    if (/montpelier|barre|berlin|waterbury|stowe|northfield/.test(l)) return "Central Vermont";
    if (/burlington|south burlington|shelburne|winooski|essex|st. albans|lyndonville/.test(l)) return "Burlington and the north";
    return "Woodstock and the south"; },
  order: ["Woodstock and the south", "Central Vermont", "Burlington and the north"],
  unit: "area",
  hub: "montpelier-vt", lat: 44.0, lng: -72.7, r: 1, city: "Vermont", metro: "montpelier", state: "/vermont-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Vermont's December is quiet and village-sized, so we, Matt and Kelsey, would plan a weekend here around one town rather than a long list: Woodstock for Wassail Weekend and Billings Farm, or Montpelier and Barre for a library morning and a homegrown Nutcracker. Every event was checked on its host's own page and is listed by area with times and prices.", "This weekend is Wassail Weekend in Woodstock: the artisan market on the Green on Friday and Saturday, wassail punch from 10 am Saturday, the horse parade at 2 pm, the Yule log bonfire at 3 and the luminaries at 4. Billings Farm runs its own Wassail program all three days, with the orchard wassailing on Friday evening."],
  stay: {"Woodstock and the south": "Woodstock, Vermont", "Central Vermont": "Montpelier, Vermont", "Burlington and the north": "Burlington, Vermont"},
  stayCity: "Woodstock, Vermont",
  around: "Getting around: Vermont is a driving state. I-89 links Burlington, Montpelier and Barre with White River Junction, a few minutes from Woodstock on US 4. Check road conditions before a winter drive; the mountain passes can close in a storm.",
};
