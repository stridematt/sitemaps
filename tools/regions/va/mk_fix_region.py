"""Corrections for a region's stored events (Dec 9 2026), from the region's checked event file (ev_*.py).
Usage: python3 mk_fix_region.py ev_nova <out.sql>
For every event already in D1 (new=False) it sets, from the host-checked card:
- the venue (address and coordinates) and the event's venue_id
- the 2026 edition's dates, price text, source and free flag (1 only where the host says free, 0 where the host lists a
  price, NULL where the host lists none: "no price listed" is not free)
- page_detail's name, venue, address, dates, URL and free flag
- the coming dates: every checked date from today is inserted, and any stored row from today on whose date and start
  time the host no longer lists is removed (corrections to upcoming dates only; past rows and events are never touched)."""
import re, sys, html as H, importlib
RM = importlib.import_module(sys.argv[1]); OUT = sys.argv[2]
plain = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
q = lambda s: 'NULL' if s is None or s == '' else "'" + str(s).replace("'", "''") + "'"
TODAY = '2026-12-09'
ST = getattr(RM, 'ST', 'VA'); st = ST.lower()   # Dec 9 2026 (Alabama): an ev module may set ST
L = [f'-- {sys.argv[1]}: corrections to stored events from host checks (tools/regions/va/mk_fix_region.py). Upcoming dates only; nothing past is touched.']
for e in RM.E:
    if e.get('new'): continue
    slug = e['slug']; eid = f"(SELECT event_id FROM pages WHERE slug={q(slug)})"; ed = f"(SELECT edition_id FROM editions WHERE event_id={eid} AND season=2026)"
    cost = plain(e['cost']); fr = 1 if e['free'] else (0 if re.search(r'\$\d', cost) else None)
    frq = 'NULL' if fr is None else str(fr)
    start = min(x[0] for x in e['d']); end = max((x[3] or x[0]) for x in e['d'])
    vid = f'VEN-{st}-' + re.sub(r'[^a-z0-9]+', '-', plain(e['venue']).lower()).strip('-')[:50] + '-' + re.sub(r'[^a-z0-9]+', '-', e['loc'].lower())
    pid = f"COALESCE((SELECT place_id FROM places WHERE place_id={q(f'US-{ST}/' + re.sub(r'[^a-z0-9]+', '-', e['loc'].lower()))}),'US-{ST}')"
    nn = re.sub(r'[^a-z0-9]+', ' ', plain(e['venue']).lower()).strip()
    L.append(f'-- {plain(e["n"])}')
    # venues are unique on venue_id and on (norm_name, place_id): insert only if neither exists (a plain insert or an
    # upsert on venue_id fails on the second index and D1 rolls back the whole file), then update whichever row matched
    vsel = f"(SELECT venue_id FROM venues WHERE venue_id={q(vid)} OR (norm_name={q(nn)} AND place_id={pid}) ORDER BY venue_id={q(vid)} DESC LIMIT 1)"
    L.append(f"INSERT OR IGNORE INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES({q(vid)},{q(plain(e['venue']))},{q(nn)},{q(plain(e['street']))},{q(e['zip'])},{pid},{e['lat']},{e['lng']});")
    L.append(f"UPDATE venues SET name={q(plain(e['venue']))}, street={q(plain(e['street']))}, postal={q(e['zip'])}, lat={e['lat']}, lng={e['lng']} WHERE venue_id={vsel};")
    L.append(f"UPDATE events_v3 SET venue_id=COALESCE({vsel},venue_id) WHERE event_id={eid};")
    L.append(f"UPDATE editions SET start_date=min(COALESCE(start_date,{q(start)}),{q(start)}), end_date={q(end)}, is_free={frq}, price_text={q(cost)}, source_url={q(e['src'])}, status='confirmed' WHERE event_id={eid} AND season=2026;")
    L.append(f"UPDATE page_detail SET real_name={q(plain(e['n']))}, venue={q(plain(e['venue']))}, street={q(plain(e['street']))}, locality={q(e['loc'])}, postal={q(e['zip'])}, "
             f"first_date={q(start)}, end_date={q(end)}, url={q(e['src'])}, is_free={frq} WHERE slug={q(slug)};")
    up = [x for x in e['d'] if (x[3] or x[0]) >= TODAY]
    keep = ', '.join(f"'{x[0]}|{x[1]}'" for x in up)
    L.append(f"DELETE FROM occurrences WHERE edition_id={ed} AND date>='{TODAY}' AND (date||'|'||IFNULL(start_time,'')) NOT IN ({keep or "''"});")
    for x in up:
        L.append(f"INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) SELECT edition_id,{q(x[0])},{q(x[1])},{q(x[2])},{q('through ' + x[3] if x[3] else '')} FROM editions WHERE event_id={eid} AND season=2026;")
        if x[2]: L.append(f"UPDATE occurrences SET end_time={q(x[2])} WHERE edition_id={ed} AND date={q(x[0])} AND IFNULL(start_time,'')={q(x[1]) if x[1] else "''"};")
        if x[3]: L.append(f"UPDATE occurrences SET note={q('through ' + x[3])} WHERE edition_id={ed} AND date={q(x[0])} AND IFNULL(start_time,'')={q(x[1]) if x[1] else "''"};")
L.append("SELECT COUNT(*) AS fixed FROM page_detail WHERE slug IN (" + ', '.join(q(e['slug']) for e in RM.E if not e.get('new')) + ");")
open(OUT, 'w').write('\n'.join(L) + '\n'); print(OUT, len(L), 'statements')
