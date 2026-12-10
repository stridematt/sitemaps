// Harrisburg, Hershey and York this-weekend page settings (Dec 10 2026, Pennsylvania pass 2; docs/pennsylvania-regions.md,
// docs/weekend-cities/harrisburg-hershey-pa.md). A region guide: its base is a placeholder address that never had a page (the
// region key "harrisburg-hershey" is not a town slug; the D1 move row joins it to the guide by place_id US-PA/harrisburg-hershey).
const zip = (pc) => String(pc || "").slice(0, 5);
export default {
  base: "/christmas-events/harrisburg-hershey-pa",
  guide: "/pennsylvania-events/harrisburg-hershey/best-christmas-activities",
  stay22: { lat: "40.2732", lng: "-76.8867", v: "Downtown Harrisburg", c: "harrisburg-hershey-pa-this-weekend-map" },
  short: "Harrisburg",
  seo: "Harrisburg",
  inName: "Harrisburg, Hershey and York",
  say: "Harrisburg, Hershey and York", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay in Hershey for a Candylane weekend, with the park and the gardens a few minutes apart, or downtown Harrisburg for Whitaker Center and Fort Hunter, about 20 minutes west of Hershey.",
    todoH: "More to book with the family nearby",
    todoP: "Between the park and the ballet there is a lot of daylight to fill. These are the tours and tickets families book around Harrisburg and Hershey, with reviews from other parents and free cancellation on many.",
    todoTerm: "Hershey, Pennsylvania",
    state: "-pa", stateName: "Pennsylvania",
    links: [["/pennsylvania-events/harrisburg-hershey/best-christmas-activities/this-weekend", "Christmas events this weekend: Harrisburg, Hershey and York", "Saturday and Sunday by area, with times and the forecast"],
      ["/pennsylvania-events/lancaster/best-christmas-activities", "Christmas events in Lancaster", "Our Lancaster city guide, with Strasburg and Lititz"],
      ["/pennsylvania-events/philadelphia-suburbs/best-christmas-activities", "Christmas events in the Philadelphia Suburbs", "Our region guide"],
      ["/pennsylvania-events/lehigh-valley/best-christmas-activities", "Christmas events in Allentown and the Lehigh Valley", "Our region guide"],
      ["/pennsylvania-events/best-christmas-activities", "Christmas events across Pennsylvania", "Our Pennsylvania guide"],
      ["/blog/christmas-train-ride-pennsylvania", "Christmas train rides in Pennsylvania", "Middletown, Stewartstown, New Freedom and more"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/pa/reg_hh.py. The guide leads with
  // Candylane, the weekend page with the free Fort Hunter Festival of Trees; parades and tree lightings are over.
  demand: /candylane|hershey gardens|fort hunter|nutcracker|breakfast with santa|toy train|brass triumphant|polar express|mrs\. claus/i,
  guideSkip: /parade|tree lighting/i,
  wkLandmark: { name: "Fort Hunter Festival of Trees", re: /festival of trees at fort hunter/i, main: /festival of trees at fort hunter/i },
  landmark: { name: "Hershey Candylane", re: /christmas candylane/i, main: /christmas candylane/i,
    tip: "Through January 3 on the days the park calendar shows; park admission is required, so check the calendar first" },
  areas: (pc, loc) => { const z = zip(pc), l = String(loc || "").toLowerCase();
    if (/hershey|hummelstown/.test(l) || z === "17033") return "Hershey";
    if (/mechanicsburg|camp hill|enola|new cumberland|shippensburg|carlisle/.test(l) || /^170(11|25|43|55|70)$/.test(z)) return "The West Shore and Cumberland County";
    if (/york|hanover|brogue|red lion/.test(l) || /^17[34]\d\d$/.test(z)) return "York County";
    return "Harrisburg and Dauphin County"; },
  order: ["Harrisburg and Dauphin County", "Hershey", "The West Shore and Cumberland County", "York County"],
  unit: "area",
  hub: "harrisburg-pa", lat: 40.22, lng: -76.75, r: 0.45, city: "Harrisburg, Hershey and York", metro: "lancaster", state: "/christmas-events/pennsylvania",
  hood: (pc, area) => area,
  intro: ["Around Harrisburg the weekend comes down to two addresses a short drive apart: Fort Hunter on the Susquehanna, where the barns fill with trees and model trains, and Hershey, where the park becomes Christmas Candylane. As Matt and Kelsey, we sorted Saturday and Sunday by part of the region, with start times, prices and the forecast, and every event was read on its host's own page.",
    "Saturday opens with Breakfast with Santa at Whitaker Center and the Central Pennsylvania Youth Ballet's Nutcracker at 1 and 5. Fort Hunter's Festival of Trees, toy trains and Kids Only Holiday Shop are free both afternoons from 12:30. Over the river, Mrs. Claus reads at the Mechanicsburg Passenger Station from noon, and Hershey Gardens runs its craft morning before the conservatory trees."],
  stay: { "Harrisburg and Dauphin County": "Downtown Harrisburg, Harrisburg", "Hershey": "Hershey, Pennsylvania", "The West Shore and Cumberland County": "Camp Hill, Pennsylvania", "York County": "York, Pennsylvania" },
  stayCity: "Hershey, Pennsylvania",
  around: "Getting around: this is a driving weekend. US 322 links Harrisburg and Hershey in about 20 minutes, Fort Hunter is north of downtown on North Front Street, the West Shore towns are across the river on US 11 and 15, and York is about 30 minutes south on I-83.",
};
