// Lee's Summit and the Kansas City Suburbs this-weekend page settings (Dec 9 2026; docs/missouri-regions.md, docs/state-autopilot.md).
// Written by tools/regions/mo/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MO/kansas-city-suburbs), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/kansas-city-suburbs-mo",
  guide: "/missouri-events/kansas-city-suburbs/best-christmas-activities",
  stay22: { lat: "38.9108", lng: "-94.3822", v: "Lee's Summit", c: "kansas-city-suburbs-mo-this-weekend-map" },
  short: "Lee's Summit",
  seo: "Lee's Summit",
  inName: "Lee's Summit and the Kansas City Suburbs",
  say: "the Kansas City suburbs", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Lee's Summit, near Longview Lake. From there Independence is 20 minutes north and Powell Gardens about 30 minutes east.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Kansas City, Missouri",
    state: "-mo", stateName: "Missouri",
    links: [["/missouri-events/kansas-city-suburbs/best-christmas-activities/this-weekend", "Christmas events this weekend: Lee's Summit and the Kansas City Suburbs", "Saturday and Sunday by area, with times and the forecast"], ["/missouri-events/kansas-city/best-christmas-activities", "Christmas events in Kansas City", "Our city guide"], ["/missouri-events/st-louis/best-christmas-activities", "Christmas events in St. Louis", "Our city guide"], ["/missouri-events/springfield/best-christmas-activities", "Christmas events in Springfield", "Our city guide"], ["/missouri-events/best-christmas-activities", "Christmas events across Missouri", "Our Missouri guide"], ["/blog/christmas-train-ride-missouri", "Christmas train rides in Missouri", "The Polar Express in Branson and St. Louis, the Monett Holiday Express and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/mo/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /christmas in the park|powell gardens|lighted christmas parade|lane of lights|holly jolly|hall of trees|littlest angel|mrs. claus|selfies with santa|skate with santa|wonder light|tree trail/i,
  guideSkip: /polar express train ride|tree lighting|north pole trail|living windows|christmas on the river/i,
  wkLandmark: { name: "Powell Gardens Festival of Lights", re: /powell gardens festival of lights/i, main: /powell gardens festival of lights/i },
  landmark: { name: "Lee's Summit Christmas in the Park", re: /christmas in the park/i, main: /christmas in the park/i,
    tip: "Free, nightly to December 31 at Longview Lake, from 5:30 pm" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/lee.s summit|raymore|kingsville|garden city|pleasant hill|greenwood/.test(l)) return "Lee's Summit and Raymore";
    if (/independence|blue springs|grain valley|oak grove|lone jack/.test(l)) return "Independence and Blue Springs";
    if (/liberty|kearney|gladstone|smithville|parkville|weston|platte city|riverside|excelsior springs|north kansas city/.test(l)) return "Liberty, Kearney and the Northland";
    return "Lee's Summit and Raymore"; },
  order: ["Lee's Summit and Raymore", "Independence and Blue Springs", "Liberty, Kearney and the Northland"],
  unit: "area",
  hub: "lees-summit-mo", lat: 39.03, lng: -94.38, r: 0.35, city: "Lee's Summit and the Kansas City Suburbs", metro: "kansas-city", state: "/missouri-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Kansas City's suburbs have their own Christmas, close to home, and this is Matt and Kelsey's pick of it for the weekend: Lee's Summit and Raymore, Independence and Blue Springs, and north of the river Liberty, Kearney, Smithville and Excelsior Springs. Each event was checked with the people who run it, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is the big one: the Puppetry Arts Institute's marionette show at 11 in Independence, the Grinch's free cookie table in Blue Springs at 2, and Kearney's downtown night with a lighted parade at 6 and fireworks at 7. After dark, Christmas in the Park at Longview Lake is free from the car, and Powell Gardens' lights are on that night and again December 18 to 23."],
  stay: {"Lee's Summit and Raymore": "Lee's Summit, Missouri", "Independence and Blue Springs": "Lee's Summit, Missouri", "Liberty, Kearney and the Northland": "Lee's Summit, Missouri"},
  stayCity: "Lee's Summit, Missouri",
  around: "Getting around: the suburbs are a driving area. I-470 and US-50 reach Lee's Summit and Raymore, I-70 runs east through Independence and Blue Springs, and I-35 heads north to Liberty and Kearney; Excelsior Springs is about 30 miles northeast of downtown Kansas City.",
};
