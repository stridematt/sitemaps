// Dec 24 2026 (Matt: "make sure all of the information is right"): churches filed under a town of the same name in another state
// (Arlington, Virginia in the Arlington, Texas guide). The address and the times on their pages are right; the guide, the trail of links
// and the time zone were not. church-profiles.js reads this list as part of each church's profile: the church leaves the wrong guide,
// and its own page points to its real town, or to its state's smaller towns where that town has no guide.
//   church: [town, page of the town, time zone]
export const WRONG_TOWN = {
  "amazing-love-church-frankfort-ky": ["Frankfort", "/churches/smaller-towns-il", "Central"],
  "apostles-lutheran-church-peoria-il": ["Peoria", "/churches/smaller-towns-az", "Arizona"],
  "auburn-united-methodist-church-auburn-ma": ["Auburn", "/christmas-eve-services/auburn-al", "Central"],
  "bayside-church-auburn-campus-auburn-ma": ["Auburn", "/churches/smaller-towns-ca", "Pacific"],
  "beautiful-savior-lutheran-church-clarksville-in": ["Clarksville", "/christmas-eve-services/clarksville-tn", "Central"],
  "bethel-church-columbia-md": ["Columbia", "/christmas-eve-services/columbia-mo", "Central"],
  "birmingham-first-united-methodist-church-birmingham-berkley-first-birmingham-al": ["Birmingham", "/churches/smaller-towns-mi", "Eastern"],
  "calvary-chapel-columbia-md": ["Columbia", "/churches/smaller-towns-tn", "Central"],
  "cathedral-of-saint-thomas-more-arlington-tx": ["Arlington", "/christmas-eve-services/arlington-va", "Eastern"],
  "christ-community-church-franklin-ga": ["Franklin", "/christmas-eve-services/franklin-tn", "Central"],
  "clarity-church-brooklyn-park-md": ["Brooklyn Park", "/churches/smaller-towns-mn", "Central"],
  "conduit-church-franklin-ga": ["Franklin", "/christmas-eve-services/franklin-tn", "Central"],
  "denver-united-methodist-church-denver-co": ["Denver", "/churches/smaller-towns-nc", "Eastern"],
  "ember-church-bellevue-oh": ["Bellevue", "/christmas-eve-services/bellevue-wa", "Pacific"],
  "emmaus-church-community-lincoln-ne": ["Lincoln", "/churches/smaller-towns-ca", "Pacific"],
  "family-worship-center-georgetown-tx": ["Georgetown", "/churches/smaller-towns-sc", "Eastern"],
  "fellowship-of-the-parks-bedford-campus-bedford-nh": ["Bedford", "/churches/smaller-towns-tx", "Central"],
  "first-baptist-church-of-decatur-il": ["Decatur", "/churches/smaller-towns-tx", "Central"],
  "first-methodist-church-monroe-wa": ["Monroe", "/churches/smaller-towns-la", "Central"],
  "first-southern-baptist-church-washington-dc": ["Washington", "/churches/smaller-towns-ut", "Mountain"],
  "first-unitarian-portland-me": ["Portland", "/christmas-eve-services/portland-or", "Pacific"],
  "first-united-methodist-church-of-cleveland-tn-cleveland-oh": ["Cleveland", "/churches/smaller-towns-tn", "Eastern"],
  "grace-community-church-auburn-ma": ["Auburn", "/churches/smaller-towns-wa", "Pacific"],
  "grace-episcopal-church-fairfield-ct": ["Fairfield", "/churches/smaller-towns-ca", "Pacific"],
  "grant-park-church-portland-me": ["Portland", "/christmas-eve-services/portland-or", "Pacific"],
  "greater-portland-bible-church-portland-me": ["Portland", "/christmas-eve-services/portland-or", "Pacific"],
  "harvest-church-germantown-md": ["Germantown", "/churches/smaller-towns-tn", "Central"],
  "henry-prairie-baptist-church-franklin-ga": ["Franklin", "/churches/smaller-towns-tx", "Central"],
  "holy-cross-catholic-church-springfield-il": ["Springfield", "/churches/smaller-towns-pa", "Eastern"],
  "johnson-ferry-baptist-church-marietta-oh": ["Marietta", "/christmas-eve-services/marietta-ga", "Eastern"],
  "lafayette-baptist-church-fayetteville-ar": ["Fayetteville", "/christmas-eve-services/fayetteville-nc", "Eastern"],
  "life-church-germantown-md": ["Germantown", "/churches/smaller-towns-wi", "Central"],
  "life-church-lancaster-pa": ["Lancaster", "/churches/smaller-towns-ca", "Pacific"],
  "lifepoint-church-franklin-campus-franklin-ga": ["Franklin", "/christmas-eve-services/franklin-tn", "Central"],
  "living-word-christian-center-brooklyn-park-md": ["Brooklyn Park", "/churches/smaller-towns-mn", "Central"],
  "lutheran-church-of-the-resurrection-marietta-oh": ["Marietta", "/christmas-eve-services/marietta-ga", "Eastern"],
  "mclean-bible-church-arlington-campus-arlington-tx": ["Arlington", "/christmas-eve-services/arlington-va", "Eastern"],
  "new-albany-presbyterian-church-new-albany-in": ["New Albany", "/christmas-eve-services/new-albany-oh", "Eastern"],
  "one-church-ny-akron-oh": ["Akron", "/churches/smaller-towns-ny", "Eastern"],
  "our-redeemer-lutheran-church-seaford-de": ["Seaford", "/churches/smaller-towns-ny", "Eastern"],
  "parker-first-baptist-church-parker-co": ["Parker", "/churches/smaller-towns-sd", "Central"],
  "real-life-church-sango-clarksville-in": ["Clarksville", "/christmas-eve-services/clarksville-tn", "Central"],
  "redeem-church-lakewood-co": ["Lakewood", "/churches/smaller-towns-wa", "Pacific"],
  "resurrection-lutheran-church-aurora-co": ["Aurora", "/christmas-eve-services/aurora-il", "Central"],
  "river-pointe-church-richmond-campus-richmond-va": ["Richmond", "/churches/smaller-towns-tx", "Central"],
  "saint-margarets-episcopal-church-bellevue-oh": ["Bellevue", "/christmas-eve-services/bellevue-wa", "Pacific"],
  "saint-mark-parish-st-mark-church-and-st-ann-worship-site-bristol-ri": ["Bristol", "/churches/smaller-towns-pa", "Eastern"],
  "silverside-church-wilmington-nc": ["Wilmington", "/christmas-eve-services/wilmington-de", "Eastern"],
  "sojo-church-concord-nh": ["Concord", "/churches/smaller-towns-nc", "Eastern"],
  "sojourn-church-portland-me": ["Portland", "/christmas-eve-services/portland-or", "Pacific"],
  "spring-valley-baptist-church-columbia-md": ["Columbia", "/christmas-eve-services/columbia-sc", "Eastern"],
  "st-benedict-catholic-church-fontana-ca": ["Fontana", "/churches/smaller-towns-wi", "Central"],
  "st-johns-evangelical-lutheran-church-lowell-ma": ["Lowell", "/churches/smaller-towns-wi", "Central"],
  "st-mark-catholic-church-venice-fl": ["Venice", "/churches/smaller-towns-ca", "Pacific"],
  "st-mary-immaculate-parish-plainfield-in": ["Plainfield", "/churches/smaller-towns-il", "Central"],
  "st-marys-evangelical-lutheran-church-westminster-co": ["Westminster", "/churches/smaller-towns-md", "Eastern"],
  "stanwich-church-greenwich-nj": ["Greenwich", "/churches/smaller-towns-ct", "Eastern"],
  "the-church-at-spring-hill-fl": ["Spring Hill", "/churches/smaller-towns-tn", "Central"],
  "the-church-at-station-hill-spring-hill-fl": ["Spring Hill", "/churches/smaller-towns-tn", "Central"],
  "the-church-at-west-end-columbia-md": ["Columbia", "/churches/smaller-towns-tn", "Central"],
  "the-way-fellowship-church-peoria-il": ["Peoria", "/churches/smaller-towns-az", "Arizona"],
  "trinity-episcopal-cathedral-portland-me": ["Portland", "/christmas-eve-services/portland-or", "Pacific"],
  "trinity-united-methodist-church-gainesville-ga": ["Gainesville", "/christmas-eve-services/gainesville-fl", "Eastern"],
  "walker-chapel-united-methodist-church-arlington-tx": ["Arlington", "/christmas-eve-services/arlington-va", "Eastern"]
};
const ZONE = { Eastern: ["-05:00", "America/New_York"], Central: ["-06:00", "America/Chicago"], Mountain: ["-07:00", "America/Denver"], Arizona: ["-07:00", "America/Phoenix"], Pacific: ["-08:00", "America/Los_Angeles"] };
// address parts for the pages whose address line the reader cannot split
const PLACE = {
  "life-church-germantown-md": { street: "W164N11325 Squire Dr", locality: "Germantown", region: "WI", postal: "" },
  "saint-mark-parish-st-mark-church-and-st-ann-worship-site-bristol-ri": { street: "1024 Radcliffe Street", locality: "Bristol", region: "PA", postal: "19007" },
  "emmaus-church-community-lincoln-ne": { street: "561 Lincoln Blvd.", locality: "Lincoln", region: "CA", postal: "95648" }
};
export const rightTown = (id) => {
  const w = Object.hasOwn(WRONG_TOWN, id) ? WRONG_TOWN[id] : null; if (!w) return null;
  return { city: { name: w[0], path: w[1] }, zone: { off: ZONE[w[2]][0], tzid: ZONE[w[2]][1], label: w[2] === "Arizona" ? "Mountain" : w[2] }, ...(PLACE[id] ? { place: PLACE[id] } : {}) };
};
// the page as Squarespace holds it, for the few the design above does not read (Christmas Day only): the zone's name and offset, the
// guide its trail of links names, and no "nearby" list from the other state
export function wrongTownPage(html, id) {
  const r = rightTown(id);
  if (!r) {   // any other church page: a "nearby" church that is really in another state leaves the list and the answer about it
    let n = 0;
    html = html.replace(/<a href="\/churches\/([a-z0-9-]+)"[^>]*><b>(?:(?!<\/a>)[\s\S])*<\/a>/g, (m, k) => (Object.hasOwn(WRONG_TOWN, k) ? (n++, "") : m));
    return n ? html.replace(/<div><h3>Which other churches nearby[\s\S]*?<\/p><\/div>/, "") : html;
  }
  const i = html.indexOf('<div class="cev2'), end = html.indexOf('id="ch-near"', i); if (i < 0) return html;
  const s = end > 0 ? html.lastIndexOf("<section", end) : -1, e = end > 0 ? html.indexOf("</section>", end) + 10 : -1;
  if (s > 0 && e > s) html = html.slice(0, s) + html.slice(e);
  const old = id.slice(-2), was = new RegExp("/christmas-eve-services/[a-z-]+-" + old + "(?=[\"#])", "g");
  return html.replace(/<div><h3>Which other churches nearby[\s\S]*?<\/p><\/div>/, "").replace(/\b(Eastern|Central|Mountain|Pacific) Time\b/g, r.zone.label + " Time").replace(/(2026-12-2[3-7]T\d\d:\d\d(?::\d\d)?)-0[5-8]:00/g, "$1" + r.zone.off).replace(was, r.city.path);
}
// a guide built by hand (Washington, DC): the card, the lines and the events of a church in another state are left out
const NAMES = { "/christmas-eve-services/washington-dc": ["first-southern-baptist-church-washington-dc", "First Southern Baptist Church"] };
export function wrongTownGuide(html, path) {
  const n = Object.hasOwn(NAMES, path) ? NAMES[path] : null; if (!n) return html;
  const has = (x) => x.includes("/churches/" + n[0]) || x.includes(">" + n[1] + "<") || x.includes(n[1] + '"');
  html = html.replace(/<article class="c2-card"[\s\S]*?<\/article>|<tr>(?:(?!<tr>)[\s\S])*?<\/tr>|<li>(?:(?!<li>)[\s\S])*?<\/li>/g, (m) => (has(m) ? "" : m));
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (whole, j) => {
    if (!j.includes(n[0]) && !j.includes(n[1])) return whole;
    try {
      const d = JSON.parse(j), g = d["@graph"]; if (!Array.isArray(g)) return whole;
      d["@graph"] = g.filter((e) => !(e["@type"] === "Event" && has(JSON.stringify(e))));
      for (const l of d["@graph"]) if (l["@type"] === "ItemList" && Array.isArray(l.itemListElement)) { l.itemListElement = l.itemListElement.filter((e) => !has(JSON.stringify(e))); l.itemListElement.forEach((e, k) => { e.position = k + 1; }); if (l.numberOfItems) l.numberOfItems = l.itemListElement.length; }
      return '<script type="application/ld+json">' + JSON.stringify(d).replace(/</g, "\\u003c") + "</script>";
    } catch (e) { return whole; }
  });
}
