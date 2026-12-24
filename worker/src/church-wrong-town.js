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
// Dec 24 2026, later that morning: churches whose address was looked up by name alone and came back as another church of that name
// (St. Augustine Parish in Beaver Falls, Pennsylvania shown at a St. Augustine in Midlothian, Illinois). The times were always read on the
// site of the church named here. Addresses from the churches' own sites; an empty street means only the town is certain.
//   church: [town, page of the town, time zone, street, state, zip, note]
export const MISPLACED = {
  "aldersgate-church-nashville-tn": ["Lubbock", "/christmas-eve-services/lubbock-tx", "Central", "10306 Indiana Ave", "TX", ""],
  "all-saints-parish-hillsboro-us": ["Butler", "/churches/smaller-towns-pa", "Eastern", "128 N. McKean St.", "PA", "16001", "parish office; Masses are at more than one church"],
  "blessed-trinity-parish-new-orleans-us": ["Pittsburgh", "/christmas-eve-services/pittsburgh-pa", "Eastern", "3198 Schieck Street", "PA", "15227", "parish office; Masses are at more than one church"],
  "catawba-methodist-church-east-lansing-mi": ["Catawba", "/churches/smaller-towns-sc", "Eastern", "4785 College Road", "SC", "29704"],
  "christ-episcopal-church-new-brunswick-nj": ["Dover", "/christmas-eve-services/dover-de", "Eastern", "501 South State Street", "DE", "19901"],
  "christ-the-king-parish-kansas-city-us": ["Pittsburgh", "/christmas-eve-services/pittsburgh-pa", "Eastern", "342 Dorseyville Rd", "PA", "15215", "parish office; Masses are at more than one church"],
  "city-of-light-church-aurora-co": ["Aurora", "/christmas-eve-services/aurora-il", "Central", "724 Pennsylvania Ave", "IL", "60506"],
  "corpus-christi-parish-chatham-us": ["Bridgeville", "/christmas-eve-services/bridgeville-pa", "Eastern", "212 Station Street", "PA", "15017", "parish office; Masses are at more than one church"],
  "crossroads-baptist-church-memphis-tn": ["Warrior", "/churches/smaller-towns-al", "Central", "801 State Hwy 160", "AL", "35180"],
  "divine-mercy-parish-trenton-pa": ["Pittsburgh", "/christmas-eve-services/pittsburgh-pa", "Eastern", "202 Stanwix St.", "PA", "15222", "parish office; Masses are at more than one church"],
  "fellowship-church-ga-forsyth-us": ["Rome", "/churches/smaller-towns-ga", "Eastern", "314 Burnett Ferry Rd SW", "GA", "30165"],
  "first-baptist-church-of-lafayette-in": ["Lafayette", "/christmas-eve-services/lafayette-la", "Central", "1100 Lee Ave", "LA", "70501"],
  "first-presbyterian-church-of-lancaster-tx": ["Lancaster", "/christmas-eve-services/lancaster-oh", "Eastern", "222 North Broad Street", "OH", "43130"],
  "friendship-community-church-washington-dc": ["Washington", "/christmas-eve-services/washington-pa", "Eastern", "1090 Weirich Avenue", "PA", "15301"],
  "heritage-baptist-church-salt-lake-city-ut": ["Annapolis", "/christmas-eve-services/annapolis-md", "Eastern", "1740 Forest Drive", "MD", "21401"],
  "holy-family-catholic-community-middletown-md": ["Fond du Lac", "/churches/smaller-towns-wi", "Central", "271 Fourth Street Way", "WI", "54937"],
  "holy-family-parish-san-jose-ca": ["Plum", "/churches/smaller-towns-pa", "Eastern", "444 Holy Family Way", "PA", "15239", "parish office; Masses are at more than one church"],
  "holy-spirit-parish-central-falls-us": ["New Castle", "/churches/smaller-towns-pa", "Eastern", "910 S. Mercer St.", "PA", "16101", "parish office; Masses are at more than one church"],
  "immaculate-heart-of-mary-parish-concord-us": ["Pittsburgh", "/christmas-eve-services/pittsburgh-pa", "Eastern", "3058 Brereton Street", "PA", "15219"],
  "kingdom-church-twin-falls-us": ["Gilbert", "/christmas-eve-services/gilbert-az", "Arizona", "75 W. Olive Ave", "AZ", "85233"],
  "leavenworth-church-of-the-nazarene-leavenworth-ks": ["Leavenworth", "/christmas-eve-services/leavenworth-wa", "Pacific", "111 Ski Hill Drive", "WA", "98826"],
  "linwood-community-church-detroit-mi": ["Linwood", "/churches/smaller-towns-nj", "Eastern", "1838 Shore Rd", "NJ", "08221"],
  "lord-of-life-lutheran-church-indianapolis-in": ["Bismarck", "/christmas-eve-services/bismarck-nd", "Central", "1143 N 26th St.", "ND", "58501"],
  "mosaic-church-clarksville-in": ["Clarksville", "/christmas-eve-services/clarksville-tn", "Central", "1020 Garrettsburg Rd", "TN", "37042"],
  "new-covenant-bible-church-moreno-valley-ca": ["Cedar Rapids", "/christmas-eve-services/cedar-rapids-ia", "Central", "3090 N Center Point Rd", "IA", "52411"],
  "new-hope-church-atlanta-ga": ["Greenwood", "/christmas-eve-services/greenwood-in", "Eastern", "5307 W Fairview Rd", "IN", "46142"],
  "our-lady-of-perpetual-help-parish-glenview-us": ["Glenshaw", "/churches/smaller-towns-pa", "Eastern", "2510 Middle Road", "PA", "15116", "parish office; Masses are at more than one church"],
  "our-lady-of-the-lakes-parish-new-milford-us": ["West Deer Township", "/churches/smaller-towns-pa", "Eastern", "", "PA", ""],
  "our-lady-queen-of-peace-catholic-church-arlington-tx": ["Arlington", "/christmas-eve-services/arlington-va", "Eastern", "2700 South 19th Street", "VA", "22204"],
  "our-redeemer-lutheran-church-houston-tx": ["Santa Barbara", "/christmas-eve-services/santa-barbara-ca", "Pacific", "770 Vala Drive", "CA", "93111"],
  "paramount-baptist-church-washington-va": ["Hagerstown", "/christmas-eve-services/hagerstown-md", "Eastern", "13234 Marsh Pike", "MD", "21742"],
  "resurrection-parish-keystone-us": ["Bethel Park", "/churches/smaller-towns-pa", "Eastern", "126 Fort Couch Road", "PA", "15241", "parish office; Masses are at more than one church"],
  "saint-helen-catholic-church-chicago-il": ["Riverside", "/churches/smaller-towns-oh", "Eastern", "605 Granville Place", "OH", "45431"],
  "saint-margaret-mary-church-north-college-hill-oh": ["Crescent", "/churches/smaller-towns-ok", "Central", "", "OK", ""],
  "saint-michaels-episcopal-church-trenton-pa": ["Orlando", "/christmas-eve-services/orlando-fl", "Eastern", "2499 N. Westmoreland Drive", "FL", "32804"],
  "saint-paul-episcopal-church-columbia-md": ["Columbia", "/churches/smaller-towns-pa", "Eastern", "340 Locust Street", "PA", "17512"],
  "st-andrew-the-apostle-parish-new-orleans-us": ["Donora", "/churches/smaller-towns-pa", "Eastern", "1 Park Manor Road", "PA", "15033", "parish office; Masses are at more than one church"],
  "st-augustine-parish-midlothian-us": ["Beaver Falls", "/churches/smaller-towns-pa", "Eastern", "116 Thorndale Drive", "PA", "15010", "parish office; Masses are at more than one church"],
  "st-benedict-the-moor-parish-milwaukee-us": ["Pittsburgh", "/christmas-eve-services/pittsburgh-pa", "Eastern", "", "PA", ""],
  "st-charles-catholic-church-arlington-tx": ["Arlington", "/christmas-eve-services/arlington-va", "Eastern", "3304 Washington Blvd", "VA", "22201"],
  "st-francis-de-sales-parish-chicago-in": ["Akron", "/christmas-eve-services/akron-oh", "Eastern", "4019 Manchester Road", "OH", "44319"],
  "st-johns-episcopal-church-washington-va": ["Roanoke", "/christmas-eve-services/roanoke-va", "Eastern", "1 Mountain Ave SW", "VA", "24016"],
  "st-johns-lutheran-church-bloomington-in": ["Bloomington", "/christmas-eve-services/bloomington-il", "Central", "1617 East Emerson Street", "IL", "61701"],
  "st-joseph-the-worker-parish-nottawa-township-us": ["Pittsburgh", "/christmas-eve-services/pittsburgh-pa", "Eastern", "2001 Ardmore Blvd", "PA", "15221"],
  "st-jude-parish-montgomery-us": ["Pittsburgh", "/christmas-eve-services/pittsburgh-pa", "Eastern", "310 Shady Ave", "PA", "15206", "parish office; Masses are at more than one church"],
  "st-katharine-drexel-parish-boston-us": ["Bentleyville", "/churches/smaller-towns-pa", "Eastern", "", "PA", ""],
  "st-luke-the-evangelist-parish-newton-us": ["Ambridge", "/churches/smaller-towns-pa", "Eastern", "725 Glenwood Ave", "PA", "15003", "parish office; Masses are at more than one church"],
  "st-mark-the-evangelist-londonderry-us": ["Cranberry Township", "/churches/smaller-towns-pa", "Eastern", "7076 Franklin Road", "PA", "16066"],
  "st-mary-magdalene-parish-willowick-us": ["Pittsburgh", "/christmas-eve-services/pittsburgh-pa", "Eastern", "509 South Dallas Avenue", "PA", "15208", "parish office; Masses are at more than one church"],
  "st-matthew-parish-national-park-pa": ["Pittsburgh", "/christmas-eve-services/pittsburgh-pa", "Eastern", "3616 Mt. Troy Rd", "PA", "15212", "parish office; Masses are at more than one church"],
  "st-matthias-parish-milwaukee-us": ["Waynesburg", "/churches/smaller-towns-pa", "Eastern", "232 East High Street", "PA", "15370", "parish office; Masses are at more than one church"],
  "st-michael-and-all-angels-episcopal-church-cincinnati-oh": ["Corona del Mar", "/churches/smaller-towns-ca", "Pacific", "3233 Pacific View Drive", "CA", "92625"],
  "st-michael-the-archangel-parish-kailua-us": ["Pittsburgh", "/christmas-eve-services/pittsburgh-pa", "Eastern", "311 Washington Road", "PA", "15216", "parish office; Masses are at more than one church"],
  "st-therese-catholic-church-fort-wayne-in": ["Deephaven", "/churches/smaller-towns-mn", "Central", "18323 Minnetonka Blvd.", "MN", "55391"],
  "st-thomas-newman-center-tucson-az": ["Grand Forks", "/christmas-eve-services/grand-forks-nd", "Central", "410 Cambridge St", "ND", "58203"],
  "st-thomas-the-apostle-parish-amarillo-us": ["West Mifflin", "/churches/smaller-towns-pa", "Eastern", "", "PA", ""],
  "ste-anne-detroit-mi": ["Mackinac Island", "/churches/smaller-towns-mi", "Eastern", "", "MI", ""],
  "the-church-at-severn-run-odenton-md": ["Severn", "/churches/smaller-towns-md", "Eastern", "8187 Telegraph Road", "MD", "21144"],
  "the-summit-church-durham-nc": ["Bozeman", "/christmas-eve-services/bozeman-mt", "Mountain", "921 W. Mendenhall", "MT", "59715"],
  "third-baptist-church-st-louis-mo": ["Owensboro", "/christmas-eve-services/owensboro-ky", "Central", "527 Allen Street", "KY", "42303"],
  "university-christian-church-compton-us": ["Manhattan", "/christmas-eve-services/manhattan-ks", "Central", "", "KS", ""],
  "zion-united-church-of-christ-indianapolis-us": ["Tonawanda", "/churches/smaller-towns-ny", "Eastern", "15 Koenig Circle", "NY", "14150"]
};
const ZONE = { Eastern: ["-05:00", "America/New_York"], Central: ["-06:00", "America/Chicago"], Mountain: ["-07:00", "America/Denver"], Arizona: ["-07:00", "America/Phoenix"], Pacific: ["-08:00", "America/Los_Angeles"] };
Object.assign(WRONG_TOWN, MISPLACED);
// address parts for the pages whose address line the reader cannot split
const PLACE = {
  "life-church-germantown-md": { street: "W164N11325 Squire Dr", locality: "Germantown", region: "WI", postal: "" },
  "saint-mark-parish-st-mark-church-and-st-ann-worship-site-bristol-ri": { street: "1024 Radcliffe Street", locality: "Bristol", region: "PA", postal: "19007" },
  "emmaus-church-community-lincoln-ne": { street: "561 Lincoln Blvd.", locality: "Lincoln", region: "CA", postal: "95648" }
};
export const rightTown = (id) => {
  const w = Object.hasOwn(WRONG_TOWN, id) ? WRONG_TOWN[id] : null; if (!w) return null;
  return { city: { name: w[0], path: w[1] }, zone: { off: ZONE[w[2]][0], tzid: ZONE[w[2]][1], label: w[2] === "Arizona" ? "Mountain" : w[2] }, ...(PLACE[id] ? { place: PLACE[id] } : w.length > 3 ? { place: { street: w[3], locality: w[0], region: w[4], postal: w[5], lat: null, lng: null } } : {}), ...(w[6] ? { address_line: w[3] + ", " + w[0] + ", " + w[4] + " " + w[5] + " (" + w[6] + ")" } : {}) };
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
