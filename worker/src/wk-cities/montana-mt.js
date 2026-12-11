// Montana this-weekend page settings (Dec 10 2026; docs/montana-regions.md, docs/state-autopilot.md).
// Written by tools/regions/mt/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MT/montana), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/montana), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {
  base: "/christmas-events/montana-mt",
  guide: "/montana-events/best-christmas-activities",
  stay22: { lat: "46.8721", lng: "-113.9940", v: "Missoula, Montana", c: "montana-mt-this-weekend-map" },
  short: "Montana",
  seo: "Montana",
  inName: "Montana",
  say: "Montana", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay in the town we came for: downtown Missoula for Fort Missoula and the Dennison Theatre, Bozeman for the symphony and Belgrade, Billings for ZooMontana, or Great Falls for the Mansfield Theater.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in Montana has daylight hours to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Montana",
    state: "-mt", stateName: "Montana",
    links: [["/montana-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Montana", "Saturday and Sunday by area, with times and the forecast"], ["/colorado-events/best-christmas-activities", "Christmas events in Colorado", "Our Colorado state guide"], ["/washington-events/best-christmas-activities", "Christmas events in Washington", "Our Washington state guide"], ["/blog/christmas-train-ride-montana", "Christmas train rides in Montana", "The North Pole Adventure Train in Lewistown and every Santa train in the state"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/mt/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /lantern tours|holiday spectacular|light park|electric christmas|frozen|christmas carol|holiday pops|playapalooza|yule festival|christmas on ice|homestead holiday|charlie brown/i,
  guideSkip: /holiday nights|christmasville|garden city ballet|holiday market|carriage rides|enchanted christmas village|teddy bear|truck convoy|christmas stroll|parade/i,
  wkLandmark: { name: "Bozeman Symphony Holiday Spectacular", re: /holiday spectacular/i, main: /holiday spectacular/i },
  landmark: { name: "Fort Missoula Lantern Tours", re: /lantern tours/i, main: /lantern tours/i,
    tip: "December 11 to 13, tours every half hour from early evening, $20 a person and 20 people a tour, ending with cookies and cocoa" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase(), z = String(pc || "").slice(0, 5);
    if (/missoula|huson|lolo|frenchtown/.test(l)) return "Missoula";
    if (/bozeman|belgrade|big sky|livingston/.test(l)) return "Bozeman and Belgrade";
    if (/billings|laurel/.test(l)) return "Billings";
    if (/great falls/.test(l)) return "Great Falls";
    if (/helena|butte|kalispell|whitefish/.test(l)) return "Helena, Butte and the Flathead";
    return "Missoula"; },
  order: ["Missoula", "Bozeman and Belgrade", "Billings", "Great Falls", "Helena, Butte and the Flathead"],
  unit: "area",
  hub: "missoula-mt", lat: 46.9, lng: -110.4, r: 1, city: "Montana", metro: "missoula", state: "/christmas-events/montana",
  hood: (pc, area) => area,
  intro: ["Montana's Christmas towns sit two or three hours apart on winter roads, and as Matt and Kelsey we would choose one for the weekend rather than try to see them all: Missoula, Bozeman, Billings or Great Falls. Each has a show, a set of lights and a Santa of its own. Every event here was checked on its organizer's own page, laid out by area with start times, prices and the forecast.", "This weekend, Fort Missoula leads lantern tours on Friday, Saturday and Sunday evenings, the Bozeman Symphony plays its Holiday Spectacular on Friday night and Saturday, and Tiann Lubkeman's Electric Christmas plays the Mansfield Theater in Great Falls on Saturday at 7. Belgrade's Holiday Hoopla fills Main Street on Saturday evening, and Missoula's carriage rides are free both afternoons."],
  stay: {"Missoula": "Missoula, Montana", "Bozeman and Belgrade": "Missoula, Montana", "Billings": "Missoula, Montana", "Great Falls": "Missoula, Montana", "Helena, Butte and the Flathead": "Missoula, Montana"},
  stayCity: "Missoula, Montana",
  around: "Getting around: Montana is a driving state, and winter roads matter. I-90 links Missoula, Bozeman and Billings, about two and a half hours apart each; Great Falls is about three hours north of Bozeman on US 89 and I-15. Check the state road report before a long drive.",
};
