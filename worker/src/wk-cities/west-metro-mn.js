// Minnetonka, Chaska and the West Metro this-weekend page settings (Dec 10 2026; docs/minnesota-regions.md, docs/state-autopilot.md).
// Written by tools/regions/mn/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MN/west-metro), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/west-metro-mn",
  guide: "/minnesota-events/west-metro/best-christmas-activities",
  stay22: { lat: "44.9211", lng: "-93.4687", v: "Minnetonka, West Metro", c: "west-metro-mn-this-weekend-map" },
  short: "Minnetonka",
  seo: "Minnetonka",
  inName: "Minnetonka, Chaska and the West Metro",
  say: "Minnetonka, Chaska and the West Metro", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base near Ridgedale in Minnetonka. Excelsior and Chanhassen are 15 minutes away, Chaska and Waconia about 25, and Elk River 40 minutes north.",
    todoH: "More to book with the family nearby",
    todoP: "A Minnesota December has short days and cold ones, so we like a booked indoor stop between the light shows. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Minnetonka, Minnesota",
    state: "-mn", stateName: "Minnesota",
    links: [["/minnesota-events/west-metro/best-christmas-activities/this-weekend", "Christmas events this weekend: Minnetonka, Chaska and the West Metro", "Saturday and Sunday by area, with times and the forecast"], ["/minnesota-events/minneapolis/best-christmas-activities", "Christmas events in Minneapolis", "Our city guide"], ["/minnesota-events/south-metro/best-christmas-activities", "Christmas events in Eagan, Bloomington and the South Metro", "Our region guide"], ["/minnesota-events/best-christmas-activities", "Christmas events across Minnesota", "Our Minnesota state guide"], ["/blog/christmas-train-ride-minnesota", "Christmas train rides in Minnesota", "The Christmas City Express in Duluth, Santa's Train Shop in St. Paul and the Holiday Train"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/mn/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /northern lights|black family|spirit of winter|everly|holiday train|chanhassen tour|kelley farm|santa day|riverdale|goldfish|skate with santa/i,
  guideSkip: /ridgedale|pet night|holly trolley|north pole express|christkindl|flower show|trista|magic of lights|zoo/i,
  wkLandmark: { name: "Black Family Light Show", re: /black family light show/i, main: /black family light show/i },
  landmark: { name: "Northern Lights at the Arboretum", re: /northern lights/i, main: /northern lights/i,
    tip: "Nightly to January 3 at the Minnesota Landscape Arboretum in Chaska, 4:30 to 9:30 pm, closed December 24 and 25; timed tickets, $35 for adults" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/minnetonka|excelsior|minnetrista|wayzata|mound/.test(l)) return "Lake Minnetonka";
    if (/chaska|chanhassen|waconia|victoria|eden prairie/.test(l)) return "Chaska, Chanhassen and Waconia";
    if (/st. louis park|saint louis park|golden valley|new hope|crystal|plymouth|brooklyn park|hopkins/.test(l)) return "St. Louis Park and Golden Valley";
    if (/elk river|otsego|ramsey|coon rapids|anoka|andover|champlin|rogers|loretto|maple grove|delano|big lake/.test(l)) return "Elk River and the Northwest";
    return "Lake Minnetonka"; },
  order: ["Lake Minnetonka", "Chaska, Chanhassen and Waconia", "St. Louis Park and Golden Valley", "Elk River and the Northwest"],
  unit: "area",
  hub: "minnetonka-mn", lat: 44.98, lng: -93.55, r: 0.35, city: "Minnetonka, Chaska and the West Metro", metro: "minneapolis-st-paul", state: "/christmas-events/minnesota",
  hood: (pc, area) => area,
  intro: ["Our west metro weekends start with one question: lights from the car or lights on foot? Matt and Kelsey here, and in this corner of the Twin Cities we get both, with neighborhood tours in Chanhassen and Brooklyn Park, a lakeside winery in Waconia and the Arboretum's new walk in Chaska. Every event below was checked on its host's own page and is grouped by area with start times, prices and the forecast.", "On Saturday, December 12 the Kelley Farm in Elk River opens its farm kitchen at 10, Otsego's fire station becomes the North Pole from 3 to 5:30 with a quiet hour at 2, and Goldfish Swim School in Minnetonka throws a free family swim at noon. Friday night is Skate with Santa in New Hope, and the Everly Express runs both days."],
  stay: {"Lake Minnetonka": "Minnetonka, Minnesota", "Chaska, Chanhassen and Waconia": "Minnetonka, Minnesota", "St. Louis Park and Golden Valley": "Minnetonka, Minnesota", "Elk River and the Northwest": "Minnetonka, Minnesota"},
  stayCity: "Minnetonka, Minnesota",
  around: "Getting around: the west metro is a driving area. I-394 and Highway 7 run west from Minneapolis to Lake Minnetonka, Highway 212 reaches Chanhassen and Chaska, Highway 5 goes on to Waconia, and US 10 and Highway 169 lead northwest to Anoka, Ramsey and Elk River.",
};
