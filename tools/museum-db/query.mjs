// Train museum search over the mu_ tables. db is a D1 binding (or anything with the same prepare/bind/all).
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
// words nobody's page uses are read as the closest word that one does ("steemtown", "kenebunkport")
async function spell(db, text) {
  const ws = [...new Set(text.split(/[^a-z]+/).filter((x) => x.length > 3 && !STOP.has(x)))].slice(0, 12); if (!ws.length) return {};
  const known = new Set((await all(db, `SELECT word FROM mu_words WHERE word IN (${ws.map(() => "?").join(",")})`, ...ws)).map((x) => x.word)), fix = {};
  for (const x of ws) if (!known.has(x) && !known.has(x.replace(/s$/, ""))) {
    const c = await all(db, "SELECT word, n FROM mu_words WHERE substr(word, 1, 1) = ? AND length(word) BETWEEN ? AND ?", x[0], x.length - 2, x.length + 2);
    const max = x.length < 10 ? 1 : 2; let best = null; for (const y of c) { const k = near1(x, y.word); if (k <= max && (!best || k < best.k || (k === best.k && y.n > best.n))) best = { k, ...y }; }
    if (best) fix[x] = best.word;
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

export async function museumSearch(db, q, opt = {}) {
  q = String(q ?? "").slice(0, 120).replace(/^museums? (?=\S+ \S)/i, "");
  const n0 = norm(q), typo = n0 ? await spell(db, n0) : {}; if (Object.keys(typo).length) q = n0.replace(/[a-z]+/g, (x) => typo[x] || x);
  if (!n0.replace(/[^a-z0-9]/g, "")) return { read: { feats: [], words: [] }, total: 0, loose: false, answer: null, rows: [] };
  const o = readQuery(q), n = norm(q); let pt = opt.near || null, state = null, region = null, town = null, rest = " " + o.rest + " ";
  // a museum by name, whole or most of it
  const named = await all(db, "SELECT DISTINCT slug FROM (SELECT slug, lower(name) a FROM mu_museums UNION SELECT slug, lower(alias) FROM mu_aliases) WHERE (length(a) > 5 AND instr(?1, replace(replace(replace(a, '''', ''), '&', 'and'), '.', '')) > 0) OR a = ?1 ORDER BY length(a) DESC LIMIT 5", n.replace(/\./g, ""));
  // or by most of its distinctive words, in any order ("belton grandview kansas city railroad"), before a word is taken for a place
  if (!named.length) {
    const toks = (s) => new Set(norm(s).split(/[^a-z0-9]+/).filter((x) => x.length > 1 && !NAMEY.has(x) || /^\d{3,}$/.test(x))), qt = [...toks(q)];
    if (qt.length > 1) {
      const list = (await all(db, "SELECT m.slug, m.status, m.state_name, m.name || ' ' || coalesce(m.town, '') || ' ' || coalesce((SELECT group_concat(a.alias, ' ') FROM mu_aliases a WHERE a.slug = m.slug), '') t FROM mu_museums m")).map((m) => ({ ...m, w: toks(m.t) }));
      const df = {}; for (const x of qt) df[x] = list.filter((m) => m.w.has(x)).length; const states = new Set(STATES.flatMap((s) => s[1].split(" ")));
      const wt = (x) => states.has(x) ? 0.3 : df[x] ? Math.log(700 / df[x]) : 2, tot = qt.reduce((s, x) => s + wt(x), 0);
      const hits = list.map((m) => { const h = qt.filter((x) => m.w.has(x)); return { slug: m.slug, v: (h.reduce((s, x) => s + wt(x), 0) + (qt.some((x) => norm(m.state_name).split(" ").includes(x)) ? 0.6 : 0)) / tot - m.w.size / 400 - (m.status === "closed" ? 0.2 : 0), rare: h.filter((x) => !states.has(x) && df[x] < 40).length }; }).filter((m) => m.rare > 1 && m.v > 0.55).sort((a, b) => b.v - a.v);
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
  if (!town && opt.place) { const p = await opt.place(rest.trim(), state); if (p) { pt = p; rest = rest.replace(norm(p.nm.split(",")[0]), " "); } }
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
  const match = words.map((x) => '"' + x.replace(/"/g, "") + '"');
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
  if (nm.size && rows[0] && nm.has(rows[0].slug) && o.feats.length) { const e = await all(db, `SELECT value, evidence FROM mu_features WHERE slug = ? AND key = ?`, rows[0].slug, o.feats[0]); if (e[0]) answer = { value: e[0].value, answer: e[0].evidence }; }
  if (!answer && nm.size && rows[0]) {
    const own = new Set(norm(rows[0].name).split(" ")), qs = n.split(" ").filter((x) => x.length > 2 && !own.has(x) && !STOP.has(x));
    if (qs.length) { const a = await all(db, "SELECT f.question, f.answer FROM mu_faq_fts x JOIN mu_faq f ON f.id = x.rowid WHERE mu_faq_fts MATCH ? AND f.slug = ? ORDER BY bm25(mu_faq_fts, 5, 1) LIMIT 1", qs.map((x) => `"${x.replace(/[."]/g, "")}"`).join(" OR "), rows[0].slug); answer = a[0] || null; }
  }
  const top = rows.slice(0, opt.limit || 8);
  if (o.feats.length && top.length) {
    const ev = await all(db, `SELECT slug, key, value, evidence FROM mu_features WHERE slug IN (SELECT value FROM json_each(?)) AND key IN (${o.feats.map(() => "?").join(",")})`, JSON.stringify(top.map((r) => r.slug)), ...o.feats);
    for (const r of top) r.why = ev.filter((e) => e.slug === r.slug).map((e) => ({ key: e.key, value: e.value, text: e.evidence }));
  }
  return { typo, read: { ...o, state, region, near: pt && pt.nm, words }, total: rows.length, loose, answer, rows: top };
}
