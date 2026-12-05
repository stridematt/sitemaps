// Christmas Eve services flow audit: hub -> country -> state -> city -> every church page of that city.
//
// HOW TO RUN (takes about 20 seconds):
//   1. Open https://www.rallytakesthetrain.com/christmas-eve-services-near-me in Chrome (any page of the site works).
//   2. Open DevTools > Console, paste this whole file, press Enter.
//   3. Change the FLOW line below first if you are auditing another city.
//   4. Read the output: every line starting "FAIL" is a bug. "ok" lines are the checks that passed.
//
// It only reads pages (same-origin fetch). It changes nothing. The shell cannot do this: the site returns 403 to curl.
// What each check protects is written in docs/christmas-eve-services-system.md, section 7.
(async () => {
  const FLOW = {
    hub: '/christmas-eve-services-near-me',
    country: '/christmas-eve-services/united-states',
    state: '/christmas-eve-services/new-york',
    city: '/christmas-eve-services/new-york-ny',
  };
  const out = [], ok = (m) => out.push('ok    ' + m), fail = (m) => out.push('FAIL  ' + m), check = (c, m) => (c ? ok : fail)(m);
  const nameKey = (n) => { const t = document.createElement('textarea'); t.innerHTML = String(n || ''); return t.value.toLowerCase().replace(/[‘’'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); };
  const load = async (p) => {
    const r = await fetch(p, { cache: 'no-store' }), t = await r.text(), d = new DOMParser().parseFromString(t, 'text/html');
    const lds = [...d.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { return JSON.parse(s.textContent); } catch (e) { return { ERR: 1 }; } });
    const nodes = []; const walk = (n) => { if (Array.isArray(n)) n.forEach(walk); else if (n && typeof n === 'object') { if (n['@type']) nodes.push(n); Object.values(n).forEach((v) => { if (v && typeof v === 'object') walk(v); }); } }; lds.forEach(walk);
    return { p, r, t, d, lds, nodes, of: (ty) => nodes.filter((n) => n['@type'] === ty) };
  };
  const links = (pg, href) => pg.d.querySelectorAll('a[href="' + href + '"],a[href="https://www.rallytakesthetrain.com' + href + '"]').length;
  const head = (pg) => {
    const t = pg.d.title, desc = (pg.d.querySelector('meta[name=description]') || {}).content || '', canon = (pg.d.querySelector('link[rel=canonical]') || {}).href || '';
    check(pg.r.status === 200, pg.p + ' returns 200');
    check(t.length > 20 && t.length <= 80, pg.p + ' title is 21 to 80 characters (' + t.length + ')');
    check(desc.length >= 80, pg.p + ' has a meta description (' + desc.length + ')');
    check(canon.endsWith(pg.p), pg.p + ' canonical points to itself');
    check(pg.d.querySelectorAll('h1').length === 1, pg.p + ' has exactly one h1 (' + pg.d.querySelectorAll('h1').length + ')');
    check(!pg.lds.some((x) => x.ERR), pg.p + ' JSON-LD parses');
    check(!/noindex/.test((pg.d.querySelector('meta[name=robots]') || {}).content || ''), pg.p + ' is indexable');
  };

  const hub = await load(FLOW.hub), country = await load(FLOW.country), state = await load(FLOW.state), city = await load(FLOW.city);
  [hub, country, state, city].forEach(head);

  // ---- the chain: every level links down to the next and back up ----
  check(links(hub, FLOW.country) > 0, 'hub links to the country guide');
  check(links(hub, FLOW.state) > 0, 'hub links to the state guide');
  check(links(country, FLOW.state) > 0, 'country links to the state');
  check(links(state, FLOW.city) > 0, 'state links to the city');
  check(links(country, FLOW.hub) > 0 && links(state, FLOW.country) > 0 && links(city, FLOW.state) > 0, 'each level links back up one level');
  for (const pg of [country, state, city]) check(!!pg.d.getElementById('rtt-xh-css'), pg.p + ' has the night-sky banner');

  // ---- the city page agrees with itself ----
  const cards = [...city.d.querySelectorAll('article.c2-card')], okCards = cards.filter((c) => c.querySelector('.c2q-st.ok'));
  const rows = [...city.d.querySelectorAll('details.c2q-all tbody tr')];
  const rowKeys = rows.map((r) => nameKey(r.querySelector('th').textContent) + '@' + ((r.querySelector('time') || { getAttribute: () => '' }).getAttribute('datetime') || '').slice(11, 16));
  check(new Set(rowKeys).size === rowKeys.length, 'city: no service is in the times table twice (' + rowKeys.filter((k, i) => rowKeys.indexOf(k) !== i).join(', ') + ')');
  check(okCards.filter((c) => !c.querySelector('h3 a')).every((c) => !rows.some((r) => r.querySelector('th a') && nameKey(r.querySelector('th').textContent) === nameKey(c.querySelector('h3').textContent))), 'city: a church with a page has its card linked');
  const il = city.of('ItemList').find((l) => (l.itemListElement || []).some((e) => e.item && /Church|Cathedral|Chapel|PlaceOfWorship/.test(String(e.item['@type']))));
  const ilNames = il ? il.itemListElement.map((e) => nameKey(e.item && e.item.name)) : [];
  check(!!il, 'city: church ItemList exists in the schema');
  check(new Set(ilNames).size === ilNames.length, 'city: no church is in the ItemList twice (' + ilNames.length + ' entries, ' + new Set(ilNames).size + ' different)');
  check(ilNames.length === cards.length, 'city: ItemList entries (' + ilNames.length + ') = church cards (' + cards.length + ')');
  const evs = city.of('Event').filter((e) => String(e.startDate || '').startsWith('2026-12-24'));
  check(evs.length === rows.length, 'city: Events in schema (' + evs.length + ') = rows in the times table (' + rows.length + ')');
  const said = (re) => [...new Set([...city.t.matchAll(re)].map((m) => +m[1]))];
  const listed = said(/Show(?:ing)? all (\d+) churches/g).concat(said(/[Tt]he (\d+) churches on this page/g), said(/(\d+) churches in [^<,"]{3,40}, \d+ with 2026/g));
  check([...new Set(listed)].every((n) => n === cards.length), 'city: every "N churches" in the copy says ' + cards.length + ' (found ' + [...new Set(listed)].join(', ') + ')');
  const conf = said(/(\d+) with 2026/g);
  check(conf.every((n) => n === okCards.length), 'city: every "N with 2026 times" says ' + okCards.length + ' (found ' + conf.join(', ') + ')');
  const seeAll = said(/See all (\d+) service times/g).concat(said(/All (\d+) confirmed/g));
  check(seeAll.every((n) => n === rows.length), 'city: "See all N service times" says ' + rows.length + ' (found ' + [...new Set(seeAll)].join(', ') + ')');
  try { const pins = JSON.parse(city.d.getElementById('c2-map-data').textContent).length, lab = +((city.t.match(/aria-label="Map of (\d+) church/) || [])[1]); check(pins === lab, 'city: map label (' + lab + ') = map pins (' + pins + ')'); } catch (e) { fail('city: map data missing'); }

  // ---- the state row for the city matches the city page (updated hourly by the services-counts workflow) ----
  const row = [...state.d.querySelectorAll('tr')].find((r) => r.querySelector('a[href$="' + FLOW.city + '"]'));
  if (row) { const tds = [...row.querySelectorAll('td')].map((x) => +x.textContent.replace(/\D/g, '')); check(tds[0] === cards.length, 'state row: churches (' + tds[0] + ') = city cards (' + cards.length + ')'); check(tds[1] === okCards.length, 'state row: with times (' + tds[1] + ') = city confirmed cards (' + okCards.length + ')'); } else fail('state: no table row for the city');

  // ---- every church page of the city ----
  const churchPaths = [...new Set(cards.map((c) => (c.querySelector('h3 a') || { getAttribute: () => null }).getAttribute('href')).filter(Boolean))];
  check(churchPaths.length > 0, 'city links to ' + churchPaths.length + ' church pages');
  for (const p of churchPaths) {
    const pg = await load(p); head(pg);
    const cp = pg.d.querySelector('.cp'), how = pg.r.headers.get('x-rtt-church') || '';
    check(/^edge/.test(how), p + ' is built from the database (x-rtt-church: ' + how + ')');
    check(!pg.r.headers.get('x-rtt-church-err'), p + ' has no database error header');
    if (!cp) { fail(p + ' has no .cp block'); continue; }
    const svc = pg.of('Event').length, secs = cp.querySelectorAll('details.cp-sec');
    const cityRows = rows.filter((r) => r.querySelector('a[href="' + p + '"]')).length;
    check(svc === cityRows, p + ' services (' + svc + ') = its rows on the city page (' + cityRows + ')');
    check(cp.querySelectorAll('details.cp-sec[open]').length === 1, p + ' has only the first section open');
    check(cp.querySelectorAll('.cp-tease').length === secs.length - 1, p + ' every collapsed section has a teaser');
    check(cp.querySelectorAll('.cp-card a[href*="calendar.google.com"]').length === svc, p + ' every service has a Google Calendar link');
    check(cp.querySelectorAll('.cp-ad').length >= 3, p + ' has its ad slots');
    check(!/bingo|cp-rally|cp-train/i.test(cp.innerHTML), p + ' has no removed sections');
    const vids = pg.of('VideoObject'), own = cp.querySelectorAll('.cp-vi').length || (cp.querySelector('#cp-play') ? 1 : 0);
    check(vids.length === own, p + ' VideoObject schema (' + vids.length + ') = videos playable on the page (' + own + ')');
    check(links(pg, FLOW.city) > 0, p + ' links back to its city');
    check(!!pg.d.getElementById('rtt-xh-css'), p + ' has the banner');
  }
  const fails = out.filter((x) => x.startsWith('FAIL'));
  console.log(out.join('\n') + '\n\n' + (fails.length ? fails.length + ' FAILED:\n' + fails.join('\n') : 'ALL ' + out.length + ' CHECKS PASSED'));
  return fails;
})();
