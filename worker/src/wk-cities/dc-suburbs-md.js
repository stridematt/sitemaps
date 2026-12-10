// Bethesda, Rockville and the DC Suburbs this-weekend page settings (Dec 10 2026; docs/maryland-regions.md, docs/state-autopilot.md).
// Written by tools/regions/md/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MD/dc-suburbs), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/dc-suburbs-md",
  guide: "/maryland-events/dc-suburbs/best-christmas-activities",
  stay22: { lat: "38.9847", lng: "-77.0947", v: "Bethesda", c: "dc-suburbs-md-this-weekend-map" },
  short: "DC Suburbs",
  seo: "Bethesda",
  inName: "Bethesda, Rockville and the DC Suburbs",
  say: "Bethesda, Rockville and the DC Suburbs", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Bethesda or Rockville, near the Red Line. From there Brookside and Kensington are 15 minutes, Seneca Creek 25, and National Harbor about 40 around the Beltway.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Bethesda, Maryland",
    state: "-md", stateName: "Maryland",
    links: [["/maryland-events/dc-suburbs/best-christmas-activities/this-weekend", "Christmas events this weekend: Bethesda, Rockville and the DC Suburbs", "Saturday and Sunday by area, with times and the forecast"], ["/maryland-events/annapolis-columbia/best-christmas-activities", "Christmas events in Annapolis and Columbia", "Our region guide"], ["/maryland-events/baltimore/best-christmas-activities", "Christmas events in Baltimore", "Our Baltimore guide, with Towson and Catonsville"], ["/maryland-events/best-christmas-activities", "Christmas events across Maryland", "Our state guide, with Frederick, Hagerstown and Bel Air"], ["/blog/christmas-train-ride-maryland", "Christmas train rides in Maryland", "The Polar Express, Santa trains and trolleys"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/md/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /gaylord|garden of lights|festival of lights|winter lights|fireworks|trains and planes|elf hunt|cookie crawl|nutcracker|santa/i,
  guideSkip: /garden railway|maryland youth ballet|rockville civic ballet|winter jubilee|butler|trolley|polar express|tree lighting/i,
  wkLandmark: { name: "Gaylord National ICE", re: /christmas at gaylord national/i, main: /christmas at gaylord national/i },
  landmark: { name: "Brookside Garden of Lights", re: /garden of lights at brookside/i, main: /garden of lights at brookside/i,
    tip: "Most nights to January 3 from 5 pm; timed tickets online only, $13.99 Sunday to Thursday and $16.99 Friday and Saturday" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/bethesda|chevy chase|rockville|gaithersburg|germantown|damascus|boyds|potomac/.test(l)) return "Bethesda, Rockville and Gaithersburg";
    if (/kensington|silver spring|wheaton|colesville/.test(l)) return "Silver Spring, Wheaton and Kensington";
    if (/college park|hyattsville|riverdale|laurel|greenbelt/.test(l)) return "College Park, Hyattsville and Laurel";
    if (/bowie|glenn dale|upper marlboro|national harbor|oxon hill/.test(l)) return "Bowie and National Harbor";
    return "Bethesda, Rockville and Gaithersburg"; },
  order: ["Bethesda, Rockville and Gaithersburg", "Silver Spring, Wheaton and Kensington", "College Park, Hyattsville and Laurel", "Bowie and National Harbor"],
  unit: "area",
  hub: "bethesda-md", lat: 39.0, lng: -76.95, r: 0.35, city: "Bethesda, Rockville and the DC Suburbs", metro: "washington-dc", state: "/maryland-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["The Maryland suburbs do Christmas by light, and the three big shows sit within half an hour of each other: Brookside Gardens in Wheaton, the temple grounds in Kensington and Seneca Creek State Park in Gaithersburg. Matt and Kelsey here, and this is every Christmas event on our Bethesda, Rockville and DC suburbs guide this weekend, each checked on its host's own page and sorted by area with start times, prices and the forecast.", "Saturday, December 12 is a full one: free model trains at the College Park Aviation Museum, an elf hunt at Belair Mansion in Bowie, the Hyattsville cookie crawl, and the waterfront tree and fireworks at National Harbor at 5:30. On Sunday, Butler's Orchard has Santa for the last time this year, and the Rockville Civic Ballet closes its Nutcracker with a 2 pm matinee."],
  stay: {"Bethesda, Rockville and Gaithersburg": "Bethesda, Maryland", "Silver Spring, Wheaton and Kensington": "Bethesda, Maryland", "College Park, Hyattsville and Laurel": "Bethesda, Maryland", "Bowie and National Harbor": "Bethesda, Maryland"},
  stayCity: "Bethesda, Maryland",
  around: "Getting around: Metro's Red Line runs from Bethesda and Rockville through Silver Spring and Wheaton, and the Green Line reaches College Park and Hyattsville. Brookside, Seneca Creek, Bowie and National Harbor are easiest by car, and the Beltway is slow on December weekends.",
};
