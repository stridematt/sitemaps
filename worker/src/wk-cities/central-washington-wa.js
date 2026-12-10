// Leavenworth and Central Washington this-weekend page settings (Dec 9 2026; docs/washington-regions.md, docs/state-autopilot.md).
// Written by tools/regions/wa/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-WA/central-washington), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/central-washington-wa",
  guide: "/washington-events/central-washington/best-christmas-activities",
  stay22: { lat: "47.5962", lng: "-120.6615", v: "Leavenworth, Central Washington", c: "central-washington-wa-this-weekend-map" },
  short: "Leavenworth",
  seo: "Leavenworth",
  inName: "Leavenworth and Central Washington",
  say: "Leavenworth and Central Washington", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Leavenworth for Christmastown. Wenatchee is down the valley, and Yakima and the Tri-Cities are a separate trip.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Leavenworth, Washington",
    state: "-wa", stateName: "Washington",
    links: [["/washington-events/central-washington/best-christmas-activities/this-weekend", "Christmas events this weekend: Leavenworth and Central Washington", "Saturday and Sunday by area, with times and the forecast"], ["/washington-events/seattle/best-christmas-activities", "Christmas events in Seattle", "Our city guide"], ["/washington-events/eastside/best-christmas-activities", "Christmas events in Bellevue and the Eastside", "Our region guide"], ["/washington-events/north-sound/best-christmas-activities", "Christmas events in Everett and the North Sound", "Our region guide"], ["/washington-events/south-king-county/best-christmas-activities", "Christmas events in Kent and South King County", "Our region guide"], ["/washington-events/best-christmas-activities", "Christmas events across Washington", "Our Washington state guide"], ["/blog/christmas-train-ride-washington", "Christmas train rides in Washington", "The Polar Express in Chehalis, Steam Into Christmas in Elbe and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/wa/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /christmastown|festhalle|gazebo|village voices|light fest|toy train|holiday lights extravaganza|lighted christmas parade|nutcracker|winterfest|cruise/i,
  guideSkip: /village of lights|christmas train|polar express|selah|yakima lighted/i,
  wkLandmark: { name: "Leavenworth Village Voices", re: /leavenworth village voices/i, main: /leavenworth village voices/i },
  landmark: { name: "Christmastown at the Festhalle", re: /christmastown at the festhalle/i, main: /christmastown at the festhalle/i,
    tip: "Free entry; crafts, letters to Santa and story time at 1 and 3 pm, every day through December 24" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/leavenworth|cashmere|wenatchee|east wenatchee/.test(l)) return "Leavenworth and Wenatchee";
    if (/yakima|union gap|selah|tieton|naches|toppenish/.test(l)) return "Yakima Valley";
    if (/richland|kennewick|pasco|benton city/.test(l)) return "The Tri-Cities";
    return "Leavenworth and Wenatchee"; },
  order: ["Leavenworth and Wenatchee", "Yakima Valley", "The Tri-Cities"],
  unit: "area",
  hub: "leavenworth-wa", lat: 46.9, lng: -120.3, r: 1, city: "Leavenworth and Central Washington", metro: "seattle", state: "/washington-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Over the Cascades the season looks different: a Bavarian village in Leavenworth, orchard towns around Wenatchee, and the Yakima Valley and the Tri-Cities farther south and east. Matt and Kelsey's list for this side of the mountains puts each event under its part of the region, with times, prices and the pass weather worth checking first.", "In Leavenworth, Christmastown runs every day with free music at the gazebo, Santa and Mrs. Claus, and crafts in the Festhalle, and Village Voices sings at 2 and 7 pm on Saturday, December 12. In the Yakima Valley, Toy Train Christmas fills the Toppenish depot both days, and Union Gap's lighted parade steps off at 6 pm on Sunday."],
  stay: {"Leavenworth and Wenatchee": "Leavenworth, Washington", "Yakima Valley": "Leavenworth, Washington", "The Tri-Cities": "Leavenworth, Washington"},
  stayCity: "Leavenworth, Washington",
  around: "Getting around: Central Washington is a driving region. Highway 2 crosses Stevens Pass to Leavenworth and Wenatchee, and I-82 links Yakima with the Tri-Cities.",
};
