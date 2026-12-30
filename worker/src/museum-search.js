// Train museum search over the mu_ tables of rally-events (tools/museum-db). db is a D1 binding (or anything with the same prepare/bind/all).
// Reads a sentence ("steam train rides near Denver for toddlers under $20, dogs ok") into place, filters and words, and
// answers with museums, why each one matched, and a direct answer from the museum's own FAQ when the search names one.
const STATES = "AL Alabama,AK Alaska,AZ Arizona,AR Arkansas,CA California,CO Colorado,CT Connecticut,DE Delaware,FL Florida,GA Georgia,HI Hawaii,ID Idaho,IL Illinois,IN Indiana,IA Iowa,KS Kansas,KY Kentucky,LA Louisiana,ME Maine,MD Maryland,MA Massachusetts,MI Michigan,MN Minnesota,MS Mississippi,MO Missouri,MT Montana,NE Nebraska,NV Nevada,NH New Hampshire,NJ New Jersey,NM New Mexico,NY New York,NC North Carolina,ND North Dakota,OH Ohio,OK Oklahoma,OR Oregon,PA Pennsylvania,RI Rhode Island,SC South Carolina,SD South Dakota,TN Tennessee,TX Texas,UT Utah,VT Vermont,VA Virginia,WA Washington,WV West Virginia,WI Wisconsin,WY Wyoming,DC Washington DC".split(",").map((x) => [x.slice(0, 2), x.slice(3).toLowerCase()]).sort((a, b) => b[1].length - a[1].length);
const REGIONS = ["New England", "Mid-Atlantic", "Southeast", "Midwest", "Great Plains", "Southwest", "Rocky Mountains", "West Coast"];
// words people use -> feature key (first match wins, longest phrases first)
const F = [
  [/\b(day out with thomas|thomas( the)?( train| tank( engine)?)?)\b/, "thomas"], [/\b(murder mystery|train robber\w*)\b/, "mystery_train"],
  [/\b(dinner|brunch|lunch|dining) (trains?|rides?|cars?)\b/, "dinner_train"], [/\b(wine|beer|brew|cocktail|adults only) (trains?|rides?)\b/, "drinks_train"],
  [/\b(model|ho) (trains?|railroads?|railways?|layouts?|scale)\b|\btrain layouts?\b/, "model_trains"], [/\btoy trains?\b|\b(lionel|american flyer)( (toy )?(trains?|layouts?))?\b/, "toy_trains"],
  [/\b(miniature|mini|ride[- ]on|small) (trains?|railroads?|rides?)\b/, "mini_ride"], [/\b(cab ride|ride in the (cab|locomotive|engine))s?\b/, "cab_ride"],
  [/\b((drive|operate|run) a (real )?(train|locomotive|trolley)|engineer for (a day|an hour))\b/, "drive_train"], [/\brail ?bik(e|es|ing)\b/, "rail_bikes"],
  [/\b(sleep|stay|overnight)\b.*\b(caboose|train|car)\b|\bcaboose (hotel|rental|lodging)\b/, "overnight"], [/\bcaboose rides?\b/, "caboose_ride"],
  [/\b(santa|christmas|holiday) (trains?|rides?|express|trolley)\b|\b(polar express|north pole)( express| trains?)?\b/, "santa_train"], [/\b(santa|christmas|holiday)( events?| lights?)?\b/, "christmas_event"], [/\b(halloween|pumpkin|haunted|ghost|spooky) ?(trains?|rides?|express)?\b/, "halloween"],
  [/\b(easter|bunny|egg hunt) ?(trains?|rides?|express)?\b/, "easter"], [/\b(fall|autumn) (foliage|colors?|leaves)( trains?| rides?)?|\bfoliage\b|\bleaf peep\w*/, "fall_foliage"],
  [/\bsteam (trains?|engines?|powered)? ?(rides?|excursions?|trips?)\b|\brides?\b.*\bsteam( trains?| engines?)?\b/, "steam_ride"], [/\b(trolley|streetcar|tram) (rides?|trips?)\b/, "trolley_ride"],
  [/\b(open[- ]air|open[- ]top) ?(cars?|trains?|seats?)?\b/, "open_air_car"], [/\bdome cars?\b/, "dome_car"], [/\bfirst class\b/, "first_class"],
  [/\b(train|scenic( railroad)?|excursion) rides?\b|\bride (on )?(a |the )?(real )?trains?\b|\bexcursions?\b/, "train_rides"],
  [/\bbig boy\b/, "big_boy"], [/\bsteam (trains?|engines?|locomotives?)\b/, "steam_loco"], [/\bdiesel( engines?| locomotives?| trains?)?\b/, "diesel_loco"], [/\bcabooses?\b/, "caboose"],
  [/\b(trolleys?|streetcars?)\b/, "trolleys"], [/\broundhouses?\b/, "roundhouse"], [/\bturntables?\b/, "turntable"], [/\bnarrow gauge\b/, "narrow_gauge"], [/\bsimulators?\b/, "simulator"],
  [/\b(train[- ]?spotting|train watching|watch(ing)? trains|railfan(ning)?)\b/, "train_watching"], [/\bweb ?cams?\b/, "webcam"], [/\bsnow ?plows?\b/, "snowplow"], [/\bharvey (girls?|houses?)\b/, "harvey"],
  [/\bpullman porters?\b|\bblack (railroad )?history\b/, "black_history"], [/\bcivil war\b/, "civil_war"], [/\b(world war (ii|2|two)|wwii|ww2|troop trains?)\b/, "wwii"],
  [/\bplay (area|room|table)s?\b|\btrain tables?\b/, "play_area"], [/\bplaygrounds?\b/, "playground"], [/\b(hands[- ]on|interactive)\b/, "hands_on"], [/\bclimb (on|aboard|in|into|inside)?\b/, "climb_aboard"],
  [/\bbirthday( part(y|ies))?s?\b/, "birthday"], [/\b(field trips?|school (trips?|groups?)|homeschool|scouts?)\b/, "field_trips"], [/\b(summer |train )?camps?\b/, "camp"], [/\b(scavenger hunt|junior ranger)s?\b/, "scavenger"],
  [/\b(dogs?|pets?|puppy)([- ](friendly|allowed|ok|welcome))?\b/, "dogs"], [/\b(wheelchairs?|handicap(ped)?|ada|accessible)( (accessible|friendly|access))?\b/, "wheelchair"], [/\bstrollers?( friendly)?\b/, "stroller"],
  [/\b(sensory|autism|autistic)([- ]friendly)?\b/, "sensory"], [/\bpicnics?( area| tables?)?\b/, "picnic"], [/\b(food|cafe|restaurant|snacks?|eat)\b/, "food"], [/\bgift shops?\b/, "gift_shop"],
  [/\b(restrooms?|bathrooms?)\b/, "restrooms"], [/\bfree parking\b/, "free_parking"], [/\brv( parking)?\b/, "rv_parking"], [/\bparking\b/, "parking"], [/\b(air conditioned|air conditioning|heated|rainy day|indoors?)\b/, "climate"],
  [/\b(ebt|snap|museums for all)( discount| card)?\b/, "snap"], [/\b(military|veterans?)( discounts?)?\b/, "military"], [/\b(wedding|venue|rent|charter)s?\b/, "charter"], [/\bguided tours?\b/, "guided_tours"],
  [/\bvolunteer(ing)?\b/, "volunteer"], [/\b(archives?|library)\b/, "library"], [/\bnarm|astc|reciprocal\b/, "reciprocal"],
];
const NAMEY = new Set("the and for near with railroad railway rail road train trains museum museums historic historical society station depot state new north south east west".split(" "));
const CITY = { "kansas city": { lat: 39.1, lng: -94.58, nm: "Kansas City, MO" }, "new york city": { lat: 40.71, lng: -74.01, nm: "New York, NY" }, "iowa city": { lat: 41.66, lng: -91.53, nm: "Iowa City, IA" }, "michigan city": { lat: 41.71, lng: -86.9, nm: "Michigan City, IN" } };
const DAY = { monday: "Mon", tuesday: "Tue", wednesday: "Wed", thursday: "Thu", friday: "Fri", saturday: "Sat", sunday: "Sun" };
const STOP = new Set("a an the and or of in on at to for with near me my our is are can you i we do does there that has have what where which who when how best top good great kids kid children child family families fun things train trains railroad railroads railway museum museums ride rides visit see go open allowed ok welcome friendly old year years up under over it any some around close by from please find show real big most place places state".split(" "));
const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\u2019']/g, "").replace(/[^a-z0-9$&. -]+/g, " ").replace(/&/g, " and ").replace(/\s+/g, " ").trim();
// a place name that only looks like Santa: "Santa Fe depot", "Santa Clara"
const guard = (t) => t.replace(/\bsanta (fe|clara|cruz|maria|margarita|barbara|ana|monica|rosa)\b/g, "santa_$1").replace(/\bnew haven\b/g, "new_haven");
const near1 = (a, b) => { if (Math.abs(a.length - b.length) > 2) return 9; let p = Array.from({ length: b.length + 1 }, (_, i) => i), pp = null; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); if (pp && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], pp[j - 2] + 1); } pp = p; p = c; } return p[b.length]; };
let LIST = { at: 0, db: null, rows: [] };
const toks = (s) => new Set(norm(s).split(/[^a-z0-9]+/).filter((x) => x.length > 1 && !NAMEY.has(x) || /^\d{3,}$/.test(x)));
export async function museumList(db, now = Date.now()) {
  if (LIST.rows.length && LIST.db === db && now - LIST.at < 6e5) return LIST.rows;
  const rows = await all(db, "SELECT m.slug, m.name, m.town, m.state, m.state_name, m.lat, m.lng, m.status, (SELECT 1 FROM mu_features f WHERE f.slug = m.slug AND f.key IN ('train_rides', 'trolley_ride') AND f.value <> 'no' LIMIT 1) r, m.name || ' ' || coalesce(m.town, '') || ' ' || coalesce((SELECT group_concat(a.alias, ' ') FROM mu_aliases a WHERE a.slug = m.slug), '') t FROM mu_museums m");
  rows.forEach((m) => { m.w = toks(m.t); m.wl = [...m.w]; }); LIST = { at: now, db, rows }; return rows;
}
// words nobody's page uses are read as the closest word that one does ("steemtown", "kenebunkport")
async function spell(db, text) {
  const ws = [...new Set(text.split(/[^a-z]+/).filter((x) => x.length > 3 && !STOP.has(x)))].slice(0, 12); if (!ws.length) return {};
  const known = new Set((await all(db, `SELECT word FROM mu_words WHERE word IN (${ws.map(() => "?").join(",")})`, ...ws)).map((x) => x.word)), fix = {};
  for (const x of ws) if (!known.has(x) && !known.has(x.replace(/s$/, ""))) {
    const c = await all(db, "SELECT word, n FROM mu_words WHERE substr(word, 1, 1) = ? AND length(word) BETWEEN ? AND ?", x[0], x.length - 2, x.length + 2);
    const max = x.length < 10 ? 1 : 2; let best = null; for (const y of c) { const k = near1(x, y.word); if (k <= max && (!best || k < best.k || (k === best.k && y.n > best.n))) best = { k, ...y }; }
    if (best && !c.some((y) => y.word.startsWith(x))) fix[x] = best.word;
  }
  return fix;
}
const all = async (db, sql, ...b) => (await db.prepare(sql).bind(...b).all()).results;
const miles = (a, b, c, d) => { const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 7918 * Math.asin(Math.sqrt(x)); };

export function readQuery(q) {
  let t = " " + guard(norm(q)) + " "; const o = { feats: [], days: [], text: "" };
  const cut = (rx, f) => { const m = t.match(rx); if (m) { t = t.replace(m[0], " "); f(m); return true; } return false; };
  cut(/(?:under|less than|below|cheaper than) \$ ?(\d+)/, (m) => o.maxPrice = +m[1]);
  cut(/\b(\d{1,2})[- ]?(?:year|yr)s?[- ]?olds?\b|\bage (\d{1,2})\b/, (m) => o.age = +(m[1] || m[2])); cut(/\b(toddlers?|babies|baby|preschoolers?)\b/, () => o.age ??= 2);
  cut(/\bfree parking\b/, () => o.feats.push("free_parking")); cut(/\b(free|no admission)( admission| entry)?\b/, () => o.free = true);
  cut(/\bmuseum verified\b|\bverified\b/, () => o.verified = true);
  cut(/\b(open )?(today|tomorrow|weekends?)\b/, (m) => { if (/weekend/.test(m[2])) o.days = ["Sat", "Sun"]; else o.rel = m[2]; });
  for (const d in DAY) cut(new RegExp("\\b(open )?(on )?" + d + "s?\\b"), () => o.days.push(DAY[d]));
  cut(/\b(year[- ]round|(open )?in (the )?winter)\b/, () => o.winter = true);
   cut(/\b(\d-\d{1,2}-\d(?:-\d)?)\b( steam)?( locomotives?| engines?)?/, (m) => o.wheels = m[1]);
  for (const [rx, k] of F) cut(rx, () => { if (!o.feats.includes(k)) o.feats.push(k); });
  o.rest = t.replace(/_/g, " ").replace(/\s+/g, " ").trim(); return o;
}

const byName = (db, n) => all(db, "SELECT DISTINCT slug FROM (SELECT slug, lower(name) a FROM mu_museums UNION SELECT slug, lower(alias) FROM mu_aliases) WHERE (length(a) > 5 AND instr(?1, replace(replace(replace(a, '''', ''), '&', 'and'), '.', '')) > 0) OR a = ?1 ORDER BY length(a) DESC LIMIT 5", n.replace(/\./g, ""));
// the first two reads of every search, started together and beside the list of names
const lead = (q) => String(q ?? "").slice(0, 120).replace(/^museums? (?=\S+ \S)/i, "");
const start = (db, q) => { const n = norm(lead(q)), p = { spell: n ? spell(db, n) : Promise.resolve({}), named: n ? byName(db, n) : Promise.resolve([]) }; p.spell.catch(() => { }); p.named.catch(() => { }); return p; };
export async function museumSearch(db, q, opt = {}) {
  const pre = opt.plain ? null : opt.pre || start(db, q);
  q = lead(q);
  const n0 = norm(q), typo = pre ? await pre.spell : {}; if (Object.keys(typo).length) q = n0.replace(/[a-z]+/g, (x) => typo[x] || x);
  if (!n0.replace(/[^a-z0-9]/g, "")) return { read: { feats: [], words: [] }, total: 0, loose: false, answer: null, named: false, rows: [] };
  const o = readQuery(q), n = norm(q); let pt = opt.near || null, state = null, region = null, town = null, rest = " " + o.rest + " ";
  // a museum by name, whole or most of it
  const named = opt.plain ? [] : Object.keys(typo).length ? await byName(db, n) : await pre.named;
  // or by most of its distinctive words, in any order ("belton grandview kansas city railroad"), before a word is taken for a place
  if (!named.length && !opt.plain) {
    const qt = [...toks(q)], end = qt[qt.length - 1], has = (m, x) => m.w.has(x) || (x === end && x.length > 1 && qt.length > 1 && m.wl.some((y) => y.startsWith(x)));   // the last word may be half typed
    // the start of a name, still being typed ("california state rai"), or its one telling word beside a question ("steamtown dogs")
    const n1 = norm(q), all1 = await museumList(db), begins = n1.length > 7 && n1.includes(" ") ? all1.filter((m) => m.status !== "closed" && norm(m.name).replace(/^the /, "").startsWith(n1)).slice(0, 2) : [];
    if (begins.length) named.push({ slug: begins[0].slug });
    else { const one = [...toks(readQuery(q).rest)]; if (one.length === 1 && one[0].length > 5 && !(opt.placeWords || []).includes(one[0])) {   // "christmas lights austin": austin is the city
      const h = all1.filter((m) => toks(m.name).has(one[0])); if (h.length === 1 && !all1.some((m) => toks(m.town || "").has(one[0])) && !STATES.some((s) => s[1].includes(one[0]))) named.push({ slug: h[0].slug }); } }
    if (qt.length > 1 && !named.length) {
      const list = await museumList(db);
      const df = {}; for (const x of qt) df[x] = list.filter((m) => has(m, x)).length; const states = new Set(STATES.flatMap((s) => s[1].split(" ")));
      const wt = (x) => states.has(x) ? 0.3 : df[x] ? Math.log(700 / df[x]) : 2, tot = qt.reduce((s, x) => s + wt(x), 0);
      const hits = list.map((m) => { const h = qt.filter((x) => has(m, x)); return { slug: m.slug, v: (h.reduce((s, x) => s + wt(x), 0) + (qt.some((x) => norm(m.state_name).split(" ").includes(x)) ? 0.6 : 0)) / tot - m.w.size / 400 - (m.status === "closed" ? 0.2 : 0), rare: h.filter((x) => !states.has(x) && df[x] < 40).length }; }).filter((m) => m.rare > 1 && m.v > 0.55).sort((a, b) => b.v - a.v);
      if (hits[0] && !qt.some((x) => /^\d{3,}$/.test(x) && !df[x])) named.push({ slug: hits[0].slug });
    }
  }
  if (opt.day && o.rel) o.days.push(opt.day[o.rel]);
  for (const r of REGIONS) if (rest.includes(" " + r.toLowerCase().replace("-", " ") + " ") || rest.includes(" " + r.toLowerCase() + " ")) { region = r; rest = rest.replace(r.toLowerCase(), " "); }
  // the longest town in our own list wins over a state ("new york" the state, "strasburg" the town); opt.place covers other towns
  const w = rest.trim().split(" ").filter(Boolean), grams = []; for (let L = 3; L; L--) for (let i = 0; i + L <= w.length; i++) grams.push(w.slice(i, i + L).join(" "));
  // "Kansas City", "Oklahoma City", "Virginia City": a city, not the state
  const sc = rest.match(new RegExp(" ((?:" + STATES.map((s) => s[1]).join("|") + "|carson|hill|baldwin|boulder|elizabeth|union) city) "));
  if (sc) {
    const m = q.match(/,\s*([A-Za-z]{2})\b/), sf = m ? m[1].toUpperCase() : (STATES.find((s) => rest.replace(sc[1], " ").includes(" " + s[1] + " ")) || [])[0];
    const x = (await all(db, "SELECT town, state, avg(lat) lat, avg(lng) lng FROM mu_museums WHERE lower(town) = ? GROUP BY town, state", sc[1])).find((y) => !sf || y.state === sf), c = !x && (opt.place && await opt.place(sc[1], sf)) || (!x && CITY[sc[1]]);
    if (x) { town = x; pt = { lat: x.lat, lng: x.lng, nm: x.town + ", " + x.state }; rest = rest.replace(sc[1], " "); } else if (c) { town = c; pt = c; rest = rest.replace(sc[1], " "); }
  }
  for (const [ab, nm] of STATES) if (rest.includes(" " + nm + " ")) { state = ab; rest = rest.replace(nm, " "); break; }
  if (!state) { const m = q.match(/,\s*([A-Za-z]{2})\b/); const a = m && m[1].toUpperCase(); if (a && STATES.some((s) => s[0] === a)) { state = a; rest = rest.replace(new RegExp(" " + a.toLowerCase() + "(?= )"), " "); } }
  if (grams.length && !town) {
    const g = grams.filter((x) => x.length > 3 && !STOP.has(x) && !STATES.some((s) => s[1] === x)).slice(0, 40);
    const rows = g.length ? await all(db, `SELECT town, state, avg(lat) lat, avg(lng) lng, count(*) c FROM mu_museums WHERE lower(town) IN (${g.map(() => "?").join(",")}) GROUP BY town, state ORDER BY length(town) DESC, c DESC`, ...g) : [];
    const hit = rows.find((r) => !state || r.state === state) || null;
    if (hit) { town = hit; pt = pt && opt.near && !hit.lat ? pt : { lat: hit.lat, lng: hit.lng, nm: hit.town + ", " + hit.state }; rest = rest.replace(norm(hit.town), " "); }
  }
  if (!town && opt.place) { const p = await opt.place(rest.trim(), state); if (p) { const pn = norm(p.nm.split(",")[0]); if (p.used) { pt = p; p.used.forEach((x) => { rest = rest.replace(" " + x + " ", "  "); }); } else if (rest.includes(pn)) { pt = p; rest = rest.replace(pn, " "); } } }
  const words = rest.replace(/[$.]/g, " ").split(/[\s-]+/).filter((x) => x.length > 1 && !STOP.has(x) || /^\d+$/.test(x)); 
  const where = [], b = [];
  if (state && !(pt && town)) { where.push("m.state = ?"); b.push(state); } if (region) { where.push("m.region = ?"); b.push(region); }
  for (const f of o.feats) { where.push("EXISTS (SELECT 1 FROM mu_features f WHERE f.slug = m.slug AND f.key = ? AND f.value <> 'no')"); b.push(f); }
  if (o.wheels) { where.push("EXISTS (SELECT 1 FROM mu_terms t WHERE t.slug = m.slug AND t.type = 'wheels' AND (t.value = ? OR t.value LIKE ? || ' %'))"); b.push(o.wheels, o.wheels); }
  if (o.free) where.push("m.is_free = 1"); if (o.verified) where.push("m.verified = 1");
  if (o.maxPrice != null) { where.push("(m.is_free = 1 OR m.price_adult <= ?)"); b.push(o.maxPrice); }
  if (o.age != null) { where.push("(m.age_min IS NULL OR m.age_min <= ?) AND (m.age_max IS NULL OR m.age_max >= ?)"); b.push(Math.max(o.age, 1), o.age); }
  for (const d of o.days.length === 2 && o.days[0] === "Sat" ? [] : o.days) { where.push("instr(m.open_days, ?) > 0"); b.push(d); }
  if (o.days.length === 2 && o.days[0] === "Sat") where.push("(instr(m.open_days, 'Sat') > 0 OR instr(m.open_days, 'Sun') > 0)");
  if (o.winter) where.push("m.open_months IS NOT NULL AND (',' || m.open_months || ',') LIKE '%,1,%'");
  const cols = opt.cols ? "{" + opt.cols + "} : " : "", match = words.map((x, i) => cols + '"' + x.replace(/"/g, "") + '"' + (i === words.length - 1 && /^[a-z]{3,}$/.test(x) ? " *" : ""));
  const run = (m) => all(db, `SELECT m.*, ${m ? "bm25(mu_fts, 0, 12, 6, 4, 5, 2, 1)" : "0"} rk, (SELECT count(*) FROM mu_features f WHERE f.slug = m.slug AND f.confirmed = 1 AND f.value = 'yes' ${o.feats.length ? "AND f.key IN (" + o.feats.map(() => "?").join(",") + ")" : "AND 0"}) conf FROM mu_museums m ${m ? "JOIN mu_fts x ON x.slug = m.slug AND mu_fts MATCH ?" : ""} ${where.length ? "WHERE " + where.join(" AND ") : ""}`, ...o.feats, ...(m ? [m] : []), ...b);
  let rows = await run(match.join(" AND ")), loose = false;
  if (!rows.length && match.length > 1) { rows = await run(match.join(" OR ")); loose = true; }
  if (named.length) { const have = new Set(rows.map((r) => r.slug)); for (const x of named) if (!have.has(x.slug)) rows.push(...(await all(db, "SELECT *, -99 rk, 0 conf FROM mu_museums WHERE slug = ?", x.slug))); }
  const nm = new Set(named.map((x) => x.slug)), STAT = { open: 0, "by appointment": 2, "check first": 3, paused: 8, "no public hours": 9, closed: 40 };
  const qw = new Set(n.split(/[\s-]+/).filter((x) => x.length > 2 && !NAMEY.has(x)));
  for (const r of rows) {
    const nw = [...new Set((norm(r.name) + " " + norm(r.town)).split(/[\s-]+/).filter((x) => x.length > 2 && !NAMEY.has(x)))], hit = nw.filter((x) => qw.has(x)).length;
    r.cover = qw.size && nw.length ? hit * hit / (qw.size * Math.min(nw.length, qw.size + 1)) : 0;
    r.mi = pt && r.lat != null ? miles(pt.lat, pt.lng, r.lat, r.lng) : null;
    r.score = (nm.has(r.slug) ? -500 : 0) - r.cover * (o.feats.length ? 30 : 160) + (r.rk || 0) * (pt ? 1 : 2) + (r.mi != null ? r.mi / 4 : pt ? 400 : 0) + (STAT[r.status] ?? 3) - r.conf * 6 - r.verified * 2 - r.prominence * (pt ? 1 : 2);
  }
  rows.sort((a, c) => a.score - c.score);
  // the museum's own answer, when the search names one museum or is a question
  let answer = null;
  if (nm.size && rows[0] && nm.has(rows[0].slug) && o.feats.length) { const e = await all(db, `SELECT f.value, f.evidence, d.label FROM mu_features f JOIN mu_feature_defs d ON d.key = f.key WHERE f.slug = ? AND f.key = ?`, rows[0].slug, o.feats[0]); if (e[0]) answer = { value: e[0].value, label: e[0].label, answer: e[0].evidence }; }
  if (!answer && nm.size && rows[0]) {
    const own = new Set(norm(rows[0].name).split(" ")), qs = n.split(" ").filter((x) => x.length > 2 && !own.has(x) && !STOP.has(x));
    if (qs.length) { const a = await all(db, "SELECT f.question, f.answer FROM mu_faq_fts x JOIN mu_faq f ON f.id = x.rowid WHERE mu_faq_fts MATCH ? AND f.slug = ? ORDER BY bm25(mu_faq_fts, 5, 1) LIMIT 1", qs.map((x) => `"${x.replace(/[."]/g, "")}"`).join(" OR "), rows[0].slug); answer = a[0] || null; }
  }
  const top = rows.slice(0, opt.limit || 8);
  if (o.feats.length && top.length) {
    const ev = await all(db, `SELECT f.slug, f.key, f.value, f.evidence, d.label FROM mu_features f JOIN mu_feature_defs d ON d.key = f.key WHERE f.slug IN (SELECT value FROM json_each(?)) AND f.key IN (${o.feats.map(() => "?").join(",")})`, JSON.stringify(top.map((r) => r.slug)), ...o.feats);
    for (const r of top) r.why = ev.filter((e) => e.slug === r.slug).map((e) => ({ key: e.key, value: e.value, label: e.label, text: e.evidence }));
  }
  return { typo, named: nm.size > 0 && !!rows[0] && nm.has(rows[0].slug), read: { ...o, state, region, near: pt && pt.nm, words }, total: rows.length, loose, answer, rows: top };
}

/* ---- the museum part of the site search (src/sitesearch.js) ----
   Returns { rows, top, answer } or null when the database did not answer (the caller falls back to museum-index.js).
   top: the search is about museums, so they are listed first. Rows: u, nm, town, r (you can ride), mi, w (why it matched). */
const RAIL = /\b(museums?|railroads?|railways?|rail ?roads?|trolleys?|streetcars?|depots?|steam|locomotives?|cabooses?|roundhouses?|trains?|railfan|narrow gauge|rail ?bikes?)\b/;
const MUSEUMY = /\b(museums?|railroads?|railways?|rail road|trolleys?|streetcars?|depots?|steam|locomotives?|cabooses?|roundhouses?|narrow gauge|model trains?|rail ?bikes?)\b/;
const XMAS = /\b(santa(?! (fe|clara|cruz|maria|barbara|ana|monica|rosa))|christmas|polar express|north pole|holiday|xmas|nutcracker)\b/;
const PLAIN = new Set(["train_rides", "santa_train", "christmas_event", "halloween", "easter"]);
const NOTE = { closed: "Closed for good", paused: "Not running now", "no public hours": "No public hours" };
const short = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); if (s.length <= n) return s; const c = s.slice(0, n), d = c.lastIndexOf(". "); return d > 40 ? c.slice(0, d + 1) : c.slice(0, c.lastIndexOf(" ")).replace(/[,;:]$/, "") + "\u2026"; };
// "Can I bring my dog on the train? Yes. Leashed dogs ..." -> "Leashed dogs ..."
const said = (e) => String(e || "").replace(/^[^?.!]{5,140}\?\s*/, "").replace(/^(yes|no)\b[.,;:]?\s*/i, "").replace(/^[a-z]/, (c) => c.toUpperCase());
function toRow(m) {
  const w = [];
  if (NOTE[m.status]) w.push(NOTE[m.status]);
  for (const y of (m.why || []).filter((x) => x.key !== "train_rides").slice(0, 2)) w.push(y.value === "no" ? `${y.label}: no` : y.value === "limited" ? `${y.label}, with limits: ${short(said(y.text), 90)}` : y.label);
  const adm = String(m.admission_text || "");   // "Museum free; train fares vary": say both halves
  if (m.is_free) { if (!/\boutside\b|exterior|booths/i.test(adm)) w.push(m.r && /\btrain fares?\b|\btickets? (sold|needed|\$)|need a ticket|ticketed|\$\d/i.test(adm) ? "Free to visit, rides cost extra" : "Free to visit"); } else if (m.price_adult && m.price_adult <= 40 && m.price_for === "admission") w.push("$" + (Number.isInteger(m.price_adult) ? m.price_adult : m.price_adult.toFixed(2)) + " adults");
  return { u: "/museums/" + m.slug, nm: m.name, town: [m.town, m.state].filter(Boolean).join(", "), r: m.r && !NOTE[m.status] ? 1 : 0, ...(m.mi != null ? { mi: Math.round(m.mi) } : {}), ...(w.length ? { w: w.join(" \u00b7 ") } : {}) };
}
export async function siteMuseums(db, raw, { pt = null, placed = null, placeOnly = false, kind = "", day = null } = {}) {
  if (!db) return null;
  const n = norm(raw), rail = RAIL.test(n) || kind === "train", pre = n && !(placeOnly && !rail) ? start(db, raw) : null, list = await museumList(db); if (list.length < 600) return null;
  const ride = new Map(list.map((m) => [m.slug, m.r]));
  const nearest = () => (pt && pt.lat != null ? list.filter((m) => m.lat != null && !NOTE[m.status]).map((m) => ({ ...m, mi: miles(pt.lat, pt.lng, m.lat, m.lng) })).filter((m) => m.mi < 100).sort((a, b) => a.mi - b.mi).slice(0, 3).map(toRow) : []);
  if (!n) return { rows: nearest(), top: false };
  if (placeOnly && !rail) return { rows: nearest(), top: false };   // "santa fe", "kansas city": the city guide leads
  const s = await museumSearch(db, raw, { near: pt, limit: 5, day, pre, cols: rail ? "" : "names things", placeWords: placed && placed.used, place: placed ? async () => placed : null });
  // nothing in the state ("museum with a playground ohio"): the closest ones over the line, never first
  const over = !s.rows.length && s.read.state && s.read.feats.length && list.filter((m) => m.lat != null && m.state === s.read.state);
  if (over && over.length) {
    const c = { lat: over.reduce((a, m) => a + m.lat, 0) / over.length, lng: over.reduce((a, m) => a + m.lng, 0) / over.length }, nm = STATES.find((x) => x[0] === s.read.state);
    const q2 = n.replace(nm ? nm[1] : "", " ").replace(new RegExp(" " + s.read.state.toLowerCase() + "$"), " ").replace(/\s+/g, " ").trim(), o = await museumSearch(db, q2, { near: c, limit: 3, day, plain: true });
    return { rows: o.loose || !o.read.feats.length ? [] : o.rows.filter((m) => !NOTE[m.status]).map((m) => toRow({ ...m, mi: null, r: ride.get(m.slug) })), top: false };
  }
  s.rows.forEach((m) => { m.r = ride.get(m.slug); });
  if (s.named) return { named: true, at: s.rows[0].lat != null ? { lat: s.rows[0].lat, lng: s.rows[0].lng } : null, rows: s.rows.filter((m, i) => !i || m.cover > 0.12 || (m.mi != null && m.mi < 60)).slice(0, 4).map(toRow), top: !kind || kind === "train" || rail, answer: s.answer && (s.answer.value || /\?|\b(can|does|do|is|are|how|what|when|where|hours|open|cost|price|tickets?|dogs?|strollers?|parking)\b/.test(n)) ? { u: "/museums/" + s.rows[0].slug, t: s.answer.question || `${s.answer.label}${s.answer.value === "no" ? "?" : ":"} ${s.rows[0].name}`, v: s.answer.value || "", a: short(s.answer.value && !/^\s*$/.test(said(s.answer.answer)) ? { yes: "Yes. ", no: "No. ", limited: "Yes, with limits. " }[s.answer.value] + said(s.answer.answer) : s.answer.answer, 220) } : null };
  if (kind && kind !== "train" && !rail) return { rows: [], top: false };
  if (!rail) {   // no word about trains: museums only fill in, never lead
    if (pt) return { rows: nearest(), top: false };
    if (s.read.state && !s.read.words.length && !s.read.feats.length && !kind) {   // a state by itself: its best known places, rides first ("wisconsin" led with the Wisconsin Automotive Museum)
      const by = new Map(list.map((m) => [m.slug, m])), known = (await all(db, "SELECT slug FROM mu_museums WHERE state = ?1 AND status NOT IN ('closed', 'paused', 'no public hours') ORDER BY prominence DESC, name LIMIT 12", s.read.state)).map((x) => by.get(x.slug)).filter(Boolean);
      return { rows: known.filter((m) => m.r).concat(known.filter((m) => !m.r)).slice(0, 3).map(toRow), top: false };
    }
    return { rows: s.loose || s.read.feats.length || !s.read.words.length || s.total > 12 ? [] : s.rows.slice(0, 4).map(toRow), top: false };
  }
  const xmas = XMAS.test(n), feat = s.read.feats.some((f) => !PLAIN.has(f));
  const about = (MUSEUMY.test(n) || feat || s.read.free || s.read.verified || s.read.maxPrice != null) && !xmas;
  let rows = s.rows; if (pt || s.read.near) { const close = rows.filter((m) => m.mi != null && m.mi <= 150); rows = close.length ? close : rows.slice(0, 2); }
  if (s.loose) rows = rows.slice(0, 3);
  return { rows: rows.slice(0, about ? 5 : 3).map(toRow), top: about && rows.length > 0 };
}

/* Dec 30 2026 (Matt: "improve search"). The most common "search" of all was nobody searching: an old museum address
   (/museums/boone-scenic-valley-railroad-iowa, 31 times in four days) landing on the 404 page, which opens search with
   the address as words. museumRescue answers with the museum's page today so the visit is a redirect, not a search.
   Nothing is guessed: every telling word of the old address must belong to one museum (its name, town, state, old
   names), and when several fit, one must fit clearly best. Otherwise it stays a 404. */
const ADDR_STOP = new Set("museum museums railroad railroads railway railways rail train trains the and of at in a to for depot station scenic historic historical heritage society company co inc line lines".split(" "));
export async function museumRescue(db, path) {
  const m = /^\/museums\/([a-z0-9-]{3,140})$/.exec(String(path || "").toLowerCase().replace(/\/+$/, "")); if (!db || !m || /^train-museums-/.test(m[1])) return null;
  const list = await museumList(db); if (list.length < 600 || list.some((x) => x.slug === m[1])) return null;
  const T = [...toks(m[1].replace(/-/g, " "))].filter((w) => !ADDR_STOP.has(w)); if (T.length < 2) return null;
  const fit = [];
  for (const x of list) {
    const W = new Set([...x.w, ...toks(x.slug.replace(/-/g, " ")), ...toks(x.state_name || ""), String(x.state || "").toLowerCase()]), hit = T.filter((t) => W.has(t)).length;
    if (hit < T.length - 1) continue;
    const own = [...toks(x.name)].filter((w) => !ADDR_STOP.has(w));
    fit.push({ x, miss: T.length - hit, extra: own.filter((w) => !T.includes(w)).length, named: own.filter((w) => T.includes(w)).length });
  }
  const all0 = fit.filter((f) => f.miss === 0 && f.named > 0).sort((a, b) => a.extra - b.extra || b.named - a.named);
  if (all0.length === 1 || (all0.length > 1 && T.length >= 3 && (all0[0].extra < all0[1].extra || all0[0].named > all0[1].named))) return "/museums/" + all0[0].x.slug;
  if (all0.length) return null;
  // one word of a long address changed (a renamed town, a dropped word): still only when a single museum is that close
  const near = T.length >= 4 ? fit.filter((f) => f.miss === 1 && f.named >= 2) : [];
  return near.length === 1 ? "/museums/" + near[0].x.slug : null;
}
