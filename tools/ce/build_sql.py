"""Turn tools/ce/data/churches.json (+ hand-verified overlays) into D1 SQL for the ce_* tables.

  python3 tools/ce/build_sql.py                 # every flagship city + the Chico pilot + Wolcott -> tools/ce/out/<city>.sql
  python3 tools/ce/build_sql.py --city chico-ca # one city
  python3 tools/ce/build_sql.py --check         # also load everything into a throwaway SQLite database and run the checks,
                                                # including the uniqueness rule: every church page 80%+ unique (exits 1 if not)

Each file is idempotent (upserts, and a church's season rows are replaced as a whole), so it can be re-run any time:
  npx wrangler d1 execute rally-events --remote --file tools/ce/out/chico-ca.sql

What is imported, and how much it is trusted
  * Church facts (name, address, geo, phone, website): exactly what the church page's own JSON-LD says.
  * Services on a page that was not rebuilt by hand: the Event nodes already on the page, stored verified = 0
    ("imported, not yet verified this season"). They never count toward the verified numbers.
  * Services in an overlay (data/overlays/*.json): read on the church's own page this season by hand, stored verified = 1
    with the date and the source URL.
  * Denomination is read from the church's NAME only (e.g. "... Presbyterian Church"), never guessed; NULL otherwise.
  * Kind / candlelight / family / communion flags come from words in the service's own title or the overlay's tags.
"""
import argparse, json, os, re, sqlite3, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
SEASON = 2026
DENOM = [('catholic', r'\bcatholic\b|\bsaint\b.*\bparish\b|\bparish\b'), ('presbyterian', r'presbyterian'), ('lutheran', r'lutheran'),
         ('episcopal', r'episcopal'), ('anglican', r'anglican'), ('baptist', r'baptist'), ('methodist', r'methodist'),
         ('orthodox', r'orthodox'), ('pentecostal', r'pentecostal|assembl(?:y|ies) of god'), ('united-church-of-christ', r'united church of christ'),
         ('church-of-christ', r'church of christ'), ('nazarene', r'nazarene'), ('congregational', r'congregational'),
         ('evangelical', r'evangelical'), ('nondenominational', r'non-?denominational')]


def q(v):
    if v is None: return 'NULL'
    if isinstance(v, bool): return '1' if v else '0'
    if isinstance(v, (int, float)): return repr(v)
    return "'" + str(v).replace("'", "''") + "'"


def denom(name):
    n = (name or '').lower()
    for d, rx in DENOM:
        if re.search(rx, n): return d
    return None


def kind_flags(title, tags=()):
    t = (title or '').lower(); tg = set(tags or ())
    candle = 'candle' in t or 'candlelight' in tg
    family = bool(re.search(r'family|children|kids|child', t)) or 'kids' in tg
    comm = bool(re.search(r'communion|eucharist|mass\b', t))
    kind = 'candlelight' if candle else 'midnight' if 'midnight' in t else 'vigil' if 'vigil' in t else 'carols' if re.search(r'carols|lessons', t) else 'family' if family else 'communion' if comm else 'service'
    return kind, int(candle), int(family), int(comm)


def split_start(s):
    """'2026-12-24T10:30:00-8' -> ('2026-12-24', '10:30'); wall-clock time as the page states it."""
    m = re.match(r'(\d{4}-\d{2}-\d{2})(?:T(\d{2}):(\d{2}))?', s or '')
    if not m: return None, None
    return m.group(1), (m.group(2) + ':' + m.group(3)) if m.group(2) else None


def clean_title(name, church):
    t = (name or '').strip()
    for suf in (', ' + (church or ''), ' - ' + (church or '')):
        if church and t.endswith(suf): t = t[: -len(suf)]
    return t or None


def source_kind(url):
    u = (url or '').lower()
    return 'churchcenter' if 'churchcenter.com' in u else 'subsplash' if 'subsplash.com' in u else 'facebook' if 'facebook.com' in u else 'church_calendar' if '/calendar' in u else 'church_site'


def norm(n):
    return re.sub(r'[^a-z0-9]+', '', (n or '').lower().replace('saint', 'st'))


def slugify(n):
    return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', (n or '').lower().replace("'", ''))).strip('-')


def denom_from_desc(desc, name):
    d = re.sub(r'\s*church$', '', (desc or '').strip().lower()).replace(' ', '-')
    known = {x for x, _ in DENOM}
    return d if d in known else denom(name)


def city_of(slug, cities):
    """Longest '<city>-<st>' guide slug that the church slug ends with."""
    best = None
    for cid in cities:
        if cities[cid].get('guide_only'): continue   # a guide-only city (Brooklyn) lists churches; their pages stay with the main city
        if slug.endswith('-' + cid) and (best is None or len(cid) > len(best)): best = cid
    if best is None and slug.endswith('-brooklyn-ny') and 'new-york-ny' in cities: best = 'new-york-ny'  # Brooklyn churches share the NYC guide
    return best


def load_city_overlays():
    """Generic hand-verified overlays: data/overlays/<city_id>.json with {"format":"city-overlay", "city_id", "verified_on", "churches":{church_id:{...}}}."""
    d = os.path.join(HERE, 'data', 'overlays'); out = {}
    for f in sorted(os.listdir(d)):
        if not f.endswith('.json'): continue
        j = json.load(open(os.path.join(d, f)))
        if isinstance(j, dict) and j.get('format') == 'city-overlay': out[j['city_id']] = j
    return out


def overlay_sql(L, slug, ov, verified_on, tz):
    """Replace a church's imported services with the overlay's verified ones (or none, if the overlay suppresses the church). Returns (services, verified)."""
    verified_on = ov.get('verified_on') or verified_on  # a church read on a later day carries its own date
    L.append("DELETE FROM ce_services WHERE church_id=%s AND season=%d;" % (q(slug), SEASON))
    srcs = ov.get('sources') or []
    for u in srcs:
        L.append("INSERT OR IGNORE INTO ce_sources (church_id, url, kind, checked_on, note) VALUES (%s,%s,%s,%s,%s);" % (q(slug), q(u['url']), q(u.get('kind') or source_kind(u['url'])), q(verified_on), q(u.get('note'))))
    n = 0; seen = set()
    for s in ov.get('services', []):
        key = (s['date'], s['time'], s['name'])
        if key in seen: continue
        seen.add(key)
        k, cd, fam, cm = kind_flags(s['name'], s.get('tags'))
        L.append("INSERT INTO ce_services (church_id, season, service_date, start_time, end_time, tz, title, kind, language, candlelight, family, communion, venue_note, verified, verified_on, source_id, status) VALUES (%s,%d,%s,%s,%s,%s,%s,%s,%s,%d,%d,%d,%s,1,%s,(SELECT source_id FROM ce_sources WHERE church_id=%s AND url=%s AND checked_on=%s),'live');"
                 % (q(slug), SEASON, q(s['date']), q(s['time']), q(s.get('end')), q(tz), q(s['name']), q(k), q(s.get('lang') or 'en'), cd, fam, cm, q(s.get('note')), q(verified_on), q(slug), q(srcs[0]['url']), q(verified_on)))
        n += 1
    cf = ov.get('church') or {}
    cols = [c for c in ('name', 'short_name', 'status', 'street', 'locality', 'region', 'postal_code', 'lat', 'lng', 'phone', 'website', 'area', 'denomination', 'indexable') if c in cf]
    if cols:
        L.append("UPDATE ce_churches SET %s WHERE church_id=%s;" % (', '.join('%s=%s' % (c, q(cf[c])) for c in cols), q(slug)))
    if ov.get('suppress_reason'):
        L.append("INSERT INTO ce_changes (at, church_id, what, detail, source) SELECT %s, %s, 'suppressed', %s, 'research run' WHERE NOT EXISTS (SELECT 1 FROM ce_changes WHERE church_id=%s AND what='suppressed' AND detail=%s);" % (q(verified_on), q(slug), q(ov['suppress_reason']), q(slug), q(ov['suppress_reason'])))
    if n:
        L.append("UPDATE ce_churches SET last_verified=%s WHERE church_id=%s;" % (q(verified_on), q(slug)))
    return n


def build(only=None):
    fl = json.load(open(os.path.join(HERE, 'flagship.json')))
    cities = {c[0]: dict(name=c[1], region=c[2], tz=c[3], flagship_path=c[4], flagship=1) for c in fl['cities']}
    p = fl['pilot']; cities[p[0]] = dict(name=p[1], region=p[2], tz=p[3], flagship_path=None, flagship=0)
    for c in fl.get('guide_only', []): cities[c[0]] = dict(name=c[1], region=c[2], tz=c[3], flagship_path=None, flagship=0, guide_only=True)
    data = json.load(open(os.path.join(HERE, 'data', 'churches.json')))
    rows = {r['slug']: r for r in data['churches'] if r['slug']}
    chico = json.load(open(os.path.join(HERE, 'data', 'overlays', 'chico-ca.json')))
    wol = json.load(open(os.path.join(HERE, 'data', 'overlays', 'wolcott.json')))
    watch = json.load(open(os.path.join(HERE, 'data', 'overlays', 'watch.json')))
    city_ov = load_city_overlays()
    live = json.load(open(os.path.join(HERE, '..', 'services', 'live_services.json')))['cities']
    guides = json.load(open(os.path.join(HERE, 'data', 'guides.json')))['cities']

    by_city = {}
    for slug, r in rows.items():
        c = city_of(slug, cities)
        if c: by_city.setdefault(c, []).append(r)
    if wol['church']['church_id'] in rows:
        by_city.setdefault(wol['city']['city_id'], []).append(rows[wol['church']['church_id']])
        cities[wol['city']['city_id']] = dict(name=wol['city']['name'], region=wol['city']['region'], tz=wol['city']['tz'], flagship_path=None, flagship=0, guide_path=wol['city']['guide_path'])
    out = {}
    for cid, cinfo in cities.items():
        if only and cid != only: continue
        L = ['-- ce_* load for %s, built by tools/ce/build_sql.py on %s from data extracted %s. Idempotent.' % (cid, time.strftime('%Y-%m-%d'), data['extracted']),
             'PRAGMA foreign_keys = ON;']
        guide = cinfo.get('guide_path') or '/christmas-eve-services/' + cid
        listed = (live.get('/christmas-eve-services/' + cid) or [None])[0]
        L.append("INSERT INTO ce_cities (city_id, guide_path, name, region, country, tz, flagship, flagship_path, listed_churches, status) VALUES (%s,%s,%s,%s,'US',%s,%d,%s,%s,'live') "
                 "ON CONFLICT(city_id) DO UPDATE SET guide_path=excluded.guide_path, name=excluded.name, region=excluded.region, tz=excluded.tz, flagship=excluded.flagship, flagship_path=excluded.flagship_path, listed_churches=excluded.listed_churches, updated_at=datetime('now');"
                 % (q(cid), q(guide), q(cinfo['name']), q(cinfo['region']), q(cinfo['tz']), cinfo['flagship'], q(cinfo['flagship_path']), q(listed)))
        chs = sorted(by_city.get(cid, []), key=lambda r: r['slug'])
        nserv = nver = 0
        pre_done = set()
        for r in chs:
            slug = r['slug']; tz = cinfo['tz']
            ov = None
            if cid == 'chico-ca':
                ov = next((c for c in chico['churches'] if c.get('page') == '/churches/' + slug), None)
            is_wol = slug == wol['church']['church_id']
            verified_on = (chico['verifiedOn'] if ov else (wol['verified_on'] if is_wol else None))
            has_events = len(r['events']) > 0
            L.append("INSERT INTO ce_churches (church_id, city_id, name, short_name, page_path, squarespace_id, denomination, street, locality, region, postal_code, country, area, lat, lng, phone, website, indexable, design, last_verified, status) VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%d,%s,%s,'live') "
                     "ON CONFLICT(church_id) DO UPDATE SET city_id=excluded.city_id, name=excluded.name, short_name=excluded.short_name, page_path=excluded.page_path, squarespace_id=excluded.squarespace_id, denomination=excluded.denomination, street=excluded.street, locality=excluded.locality, region=excluded.region, postal_code=excluded.postal_code, country=excluded.country, area=excluded.area, lat=excluded.lat, lng=excluded.lng, phone=excluded.phone, website=excluded.website, indexable=excluded.indexable, design=CASE WHEN ce_churches.design LIKE 'edge%%' THEN ce_churches.design ELSE excluded.design END, last_verified=excluded.last_verified, updated_at=datetime('now');"
                     % (q(slug), q(cid), q(r['name'] or (ov or {}).get('name')), q((ov or {}).get('short')), q('/churches/' + slug), q(r['sqs_id']), q(denom(r['name'])),
                        q(r['street']), q(r['locality']), q(r['region'] or cinfo['region']), q(r['postal']), q(r['country'] or 'US'), q((ov or {}).get('area')),
                        q(r['lat']), q(r['lng']), q(r['phone']), q(r['website']), 1 if has_events else 0, q(r['design'] or None), q(verified_on)))
            L.append("DELETE FROM ce_services WHERE church_id=%s AND season=%d;" % (q(slug), SEASON))
            src_id_sql = 'NULL'
            svcs = []
            if ov:
                for s in chico['services']:
                    if s['church'] != ov['id']: continue
                    k, cd, fam, cm = kind_flags(s['name'], s.get('tags'))
                    svcs.append(dict(date=s['date'], time=s['time'], end=s.get('end'), title=s['name'], kind=k, candle=cd, fam=fam, comm=cm, verified=1, note=s.get('note')))
                for u in ov['sources']:
                    L.append("INSERT OR IGNORE INTO ce_sources (church_id, url, kind, checked_on) VALUES (%s,%s,%s,%s);" % (q(slug), q(u), q(source_kind(u)), q(chico['verifiedOn'])))
                src_url, src_on = ov['sources'][0], chico['verifiedOn']
            elif is_wol:
                u = wol['source']
                L.append("INSERT OR IGNORE INTO ce_sources (church_id, url, kind, checked_on, note) VALUES (%s,%s,%s,%s,%s);" % (q(slug), q(u['url']), q(u['kind']), q(wol['verified_on']), q(u['note'])))
                for s in wol['services']:
                    k, cd, fam, cm = kind_flags(s['name'], ['candlelight'] if s.get('candlelight') else [])
                    svcs.append(dict(date=s['date'], time=s['time'], end=None, title=s['name'], kind=k, candle=cd, fam=fam, comm=cm, verified=1, note=wol['church']['venue'] and 'at ' + wol['church']['venue']))
                src_url, src_on = u['url'], wol['verified_on']
            else:
                for e in r['events']:
                    d, t = split_start(e['start'])
                    if not d: continue
                    k, cd, fam, cm = kind_flags(clean_title(e['name'], r['name']))
                    svcs.append(dict(date=d, time=t, end=None, title=clean_title(e['name'], r['name']), kind=k, candle=cd, fam=fam, comm=cm, verified=0, note=None))
                src_url = src_on = None
            gov = (city_ov.get(cid) or {}).get('churches', {}).get(slug)
            if gov is not None:
                g_n = overlay_sql(L, slug, gov, city_ov[cid]['verified_on'], tz); svcs = []; nserv += g_n; nver += g_n
            seen = set()
            for s in svcs:
                key = (s['date'], s['time'], s['title'])
                if key in seen: continue
                seen.add(key)
                sid = ("(SELECT source_id FROM ce_sources WHERE church_id=%s AND url=%s AND checked_on=%s)" % (q(slug), q(src_url), q(src_on))) if s['verified'] else 'NULL'
                L.append("INSERT INTO ce_services (church_id, season, service_date, start_time, end_time, tz, title, kind, language, candlelight, family, communion, venue_note, verified, verified_on, source_id, status) VALUES (%s,%d,%s,%s,%s,%s,%s,%s,'en',%d,%d,%d,%s,%d,%s,%s,'live');"
                         % (q(slug), SEASON, q(s['date']), q(s['time']), q(s['end']), q(tz), q(s['title']), q(s['kind']), s['candle'], s['fam'], s['comm'], q(s['note']), s['verified'], q(verified_on if s['verified'] else None), sid))
                nserv += 1; nver += s['verified']
            # livestream / video player added to the page
            w = watch['churches'].get(slug)
            if w:
                ch_url = ('https://www.youtube.com/channel/' + w['channel']) if w.get('channel') else w.get('playlistUrl')
                L.append("INSERT OR REPLACE INTO ce_streams (church_id, platform, channel_id, embed_ref, channel_url, streams_live, christmas_eve_confirmed, source_url, checked_on) VALUES (%s,'youtube',%s,%s,%s,%d,0,%s,%s);"
                         % (q(slug), q(w.get('channel')), q(w['list']), q(ch_url), 1 if w['live'] else 0, q(w['source']), q(watch['checked'] and '2026-12-03')))
        # Guide-only churches: listed on the city guide but with no page of their own (their @id is the guide itself).
        g = guides.get(cid) or {'listed': [], 'events': []}
        page_names = {norm(r['name']) for r in chs}
        ov_names = {norm(c['name']) for c in chico['churches']} if cid == 'chico-ca' else set()
        gev = {}
        for e in g['events']:
            gev.setdefault(norm(e['church']), []).append(e)
        ngo = 0
        used = {r['slug'] for r in chs}
        for it in g['listed']:
            nm = norm(it['name'])
            if nm in page_names or nm in ov_names: continue
            m = re.search(r'/churches/([^#/?]+)', it.get('id') or '')
            cslug = m.group(1) if m else slugify(it['name']) + '-' + cid
            if cslug in used or cslug in rows: continue
            used.add(cslug); ngo += 1
            L.append("INSERT INTO ce_churches (church_id, city_id, name, page_path, denomination, street, locality, region, postal_code, country, lat, lng, phone, website, indexable, status) VALUES (%s,%s,%s,NULL,%s,%s,%s,%s,%s,'US',%s,%s,%s,%s,%d,'live') "
                     "ON CONFLICT(church_id) DO UPDATE SET name=excluded.name, denomination=excluded.denomination, street=excluded.street, locality=excluded.locality, region=excluded.region, postal_code=excluded.postal_code, lat=excluded.lat, lng=excluded.lng, phone=excluded.phone, website=excluded.website, indexable=excluded.indexable, updated_at=datetime('now');"
                     % (q(cslug), q(cid), q(it['name']), q(denom_from_desc(it.get('desc'), it['name'])), q(it['street']), q(it['locality']), q(it['region'] or cinfo['region']), q(it['postal']),
                        q(it['lat']), q(it['lng']), q(it['phone']), q(it['url']), 1 if gev.get(nm) else 0))
            L.append("DELETE FROM ce_services WHERE church_id=%s AND season=%d;" % (q(cslug), SEASON))
            gov = (city_ov.get(cid) or {}).get('churches', {}).get(cslug)
            if gov is not None:
                g_n = overlay_sql(L, cslug, gov, city_ov[cid]['verified_on'], cinfo['tz']); nserv += g_n; nver += g_n
            seen = set()
            for e in ([] if gov is not None else gev.get(nm, [])):
                d, t = split_start(e['start'])
                if not d: continue
                title = clean_title(e['name'], it['name'])
                k, cd, fam, cm = kind_flags(title)
                if (d, t, title) in seen: continue
                seen.add((d, t, title))
                L.append("INSERT INTO ce_services (church_id, season, service_date, start_time, tz, title, kind, language, candlelight, family, communion, verified, status) VALUES (%s,%d,%s,%s,%s,%s,%s,'en',%d,%d,%d,0,'live');"
                         % (q(cslug), SEASON, q(d), q(t), q(cinfo['tz']), q(title), q(k), cd, fam, cm))
                nserv += 1
        # Churches that are in no guide and have no page: an overlay entry with "new": true and its own "church" facts
        # (name, address, geo, phone, website), read on the church's own site or its map listing
        for cslug, gov in sorted(((city_ov.get(cid) or {}).get('churches') or {}).items()):
            cf = gov.get('church') or {}
            if not gov.get('new') or cslug in used or cslug in rows or not cf.get('name'): continue
            used.add(cslug); ngo += 1
            L.append("INSERT INTO ce_churches (church_id, city_id, name, short_name, page_path, denomination, street, locality, region, postal_code, country, area, lat, lng, phone, website, indexable, status) VALUES (%s,%s,%s,%s,NULL,%s,%s,%s,%s,%s,'US',%s,%s,%s,%s,%s,0,'live') "
                     "ON CONFLICT(church_id) DO UPDATE SET name=excluded.name, short_name=excluded.short_name, denomination=excluded.denomination, street=excluded.street, locality=excluded.locality, region=excluded.region, postal_code=excluded.postal_code, area=excluded.area, lat=excluded.lat, lng=excluded.lng, phone=excluded.phone, website=excluded.website, updated_at=datetime('now');"
                     % (q(cslug), q(cid), q(cf['name']), q(cf.get('short_name')), q(cf.get('denomination')), q(cf.get('street')), q(cf.get('locality')), q(cf.get('region') or cinfo['region']), q(cf.get('postal_code')),
                        q(cf.get('area')), q(cf.get('lat')), q(cf.get('lng')), q(cf.get('phone')), q(cf.get('website'))))
            L.append("DELETE FROM ce_services WHERE church_id=%s AND season=%d;" % (q(cslug), SEASON))
            g_n = overlay_sql(L, cslug, gov, city_ov[cid]['verified_on'], cinfo['tz']); nserv += g_n; nver += g_n
        nguide = ngo
        # Chico only: the facts file's churches that have no page of their own (Neighborhood Church, Evangelical Free)
        if cid == 'chico-ca':
            for c in chico['churches']:
                if c.get('page'): continue
                cslug = c['id'] + '-chico-ca'
                L.append("INSERT INTO ce_churches (church_id, city_id, name, short_name, page_path, denomination, street, locality, region, country, area, lat, lng, phone, indexable, last_verified, status) VALUES (%s,%s,%s,%s,NULL,%s,%s,'Chico','CA','US',%s,%s,%s,%s,0,%s,'live') ON CONFLICT(church_id) DO UPDATE SET name=excluded.name, lat=excluded.lat, lng=excluded.lng, last_verified=excluded.last_verified, updated_at=datetime('now');"
                         % (q(cslug), q(cid), q(c['name']), q(c.get('short')), q(denom(c['name'])), q(c.get('address')), q(c.get('area')), q(c.get('lat')), q(c.get('lon')), q(c.get('contact')), q(chico['verifiedOn'])))
                L.append("DELETE FROM ce_services WHERE church_id=%s AND season=%d;" % (q(cslug), SEASON))
                for u in c.get('sources', []):
                    L.append("INSERT OR IGNORE INTO ce_sources (church_id, url, kind, checked_on) VALUES (%s,%s,%s,%s);" % (q(cslug), q(u), q(source_kind(u)), q(chico['verifiedOn'])))
                for s in chico['services']:
                    if s['church'] != c['id']: continue
                    k, cd, fam, cm = kind_flags(s['name'], s.get('tags'))
                    L.append("INSERT INTO ce_services (church_id, season, service_date, start_time, end_time, tz, title, kind, language, candlelight, family, communion, venue_note, verified, verified_on, source_id, status) VALUES (%s,%d,%s,%s,%s,%s,%s,%s,'en',%d,%d,%d,%s,1,%s,(SELECT source_id FROM ce_sources WHERE church_id=%s AND url=%s AND checked_on=%s),'live');"
                             % (q(cslug), SEASON, q(s['date']), q(s['time']), q(s.get('end')), q(cinfo['tz']), q(s['name']), q(k), cd, fam, cm, q(s.get('note')), q(chico['verifiedOn']), q(cslug), q(c['sources'][0]), q(chico['verifiedOn'])))
                    nserv += 1; nver += 1
            for ch in chico['changes']:
                L.append("INSERT INTO ce_changes (at, church_id, what, detail, source) SELECT %s, NULL, 'research_note', %s, 'research run (Chico pilot)' WHERE NOT EXISTS (SELECT 1 FROM ce_changes WHERE what='research_note' AND at=%s AND detail=%s);" % (q(ch['date']), q(ch['text']), q(ch['date']), q(ch['text'])))
        if cid == wol['city']['city_id']:
            for ch in wol['changes']:
                L.append("INSERT INTO ce_changes (at, church_id, what, detail, source) SELECT %s, %s, %s, %s, %s WHERE NOT EXISTS (SELECT 1 FROM ce_changes WHERE church_id=%s AND what=%s AND detail=%s);"
                         % (q(wol['verified_on']), q(wol['church']['church_id']), q(ch['what']), q(ch['detail']), q(ch['source']), q(wol['church']['church_id']), q(ch['what']), q(ch['detail'])))
        L.append("UPDATE ce_churches SET research_status = CASE WHEN EXISTS (SELECT 1 FROM ce_services s WHERE s.church_id = ce_churches.church_id AND s.season = %d AND s.status = 'live' AND s.verified = 1) THEN 'verified' WHEN EXISTS (SELECT 1 FROM ce_services s WHERE s.church_id = ce_churches.church_id AND s.season = %d AND s.status = 'live') THEN 'imported' ELSE 'needs_research' END, indexable = CASE WHEN EXISTS (SELECT 1 FROM ce_services s WHERE s.church_id = ce_churches.church_id AND s.season = %d AND s.status = 'live') THEN 1 ELSE 0 END WHERE city_id = %s;" % (SEASON, SEASON, SEASON, q(cid)))
        # a new church page waiting for review: overlay "church": {"indexable": 0} keeps it out of search (the Worker serves it noindex) after the rule above
        hold = sorted(k for k, v in ((city_ov.get(cid) or {}).get('churches') or {}).items() if (v.get('church') or {}).get('indexable') == 0)
        if hold:
            L.append("UPDATE ce_churches SET indexable = 0 WHERE church_id IN (%s);" % ', '.join(q(k) for k in hold))
        L.append("INSERT INTO ce_runs (kind, city_id, tool, finished_at, churches, services, verified, note) VALUES ('import', %s, 'tools/ce/build_sql.py', datetime('now'), %d, %d, %d, %s);"
                 % (q(cid), len(chs) + nguide + (2 if cid == 'chico-ca' else 0), nserv, nver, q('imported from the live church pages; only overlay services are verified')))
        out[cid] = ('\n'.join(L) + '\n', len(chs) + nguide, nserv, nver)
    return out


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--city'); ap.add_argument('--check', action='store_true')
    a = ap.parse_args()
    out = build(a.city)
    od = os.path.join(HERE, 'out'); os.makedirs(od, exist_ok=True)
    for f in os.listdir(od):
        if f.endswith('.sql') and f not in ('videos.sql', 'profiles.sql') and not a.city: os.remove(os.path.join(od, f))  # those two come from their own scripts
    tot = [0, 0, 0, 0]
    for cid, (sql, nc, ns, nv) in sorted(out.items()):
        open(os.path.join(od, cid + '.sql'), 'w').write(sql)
        tot = [tot[0] + 1, tot[1] + nc, tot[2] + ns, tot[3] + nv]
    print('wrote %d city files: %d churches, %d services (%d verified)' % tuple(tot))
    if a.check:
        db = sqlite3.connect(':memory:'); db.executescript(open(os.path.join(HERE, 'schema.sql')).read())
        for cid in sorted(out): db.executescript(out[cid][0])
        for cid in sorted(out): db.executescript(out[cid][0])  # second pass: idempotent
        print(db.execute('select count(*) from ce_cities').fetchone(), db.execute('select count(*) from ce_churches').fetchone(), db.execute('select count(*), sum(verified) from ce_services').fetchone())
        print('indexable violations:', db.execute('select count(*) from ce_indexable_violations').fetchone(), 'research queue:', db.execute('select count(*) from ce_research_queue').fetchone(), db.execute('select research_status,count(*) from ce_churches group by 1').fetchall())
        print('fk problems:', db.execute('pragma foreign_key_check').fetchall()[:3])
        for r in db.execute("select name,churches,churches_with_verified,verified_services,candlelight_services from ce_city_counts where flagship=0 or city_id='chicago-il'"): print(r)
        # Rule: every database-built church page is at least 80% unique (5-word phrases, compared site wide).
        for script in ('videos_sql.py', 'profiles_sql.py'): subprocess.run([sys.executable, os.path.join(HERE, script)], check=True, stdout=subprocess.DEVNULL)
        u = subprocess.run(['node', '--no-warnings', os.path.join(HERE, 'page', 'uniqueness.mjs'), a.city or 'all'], capture_output=True, text=True)
        print(u.stdout.strip().split('\n')[0]); print('\n'.join(l for l in u.stdout.split('\n') if l.startswith('FAIL')) or 'every page 80%+ unique')
        if u.returncode: sys.exit('uniqueness rule failed: ' + (u.stderr.strip().split('\n')[-1] if u.stderr.strip() else 'see tools/ce/page/uniqueness.mjs'))


main()
