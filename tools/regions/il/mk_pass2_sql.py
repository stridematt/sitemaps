"""Illinois pass 2 (Dec 10 2026, docs/illinois-regions.md "Pass 2"): writes il-pass2.sql, the one SQL file for the pass.
1. the merge (mk_merge_sql.py from split2.json, and /christmas-events/illinois), first, so the guide's row is not blocked by a live town page;
2. five pass 1 town pages marked live again in D1 (no events on them) go gone again (the Wisconsin pass 2 lesson);
3. the state guide's place, move rows, the new Decatur event and every card's listing (va/mk_region_sql.py, from RTT-0099301);
4. three Chicagoland event pages with no town page (city_path NULL) join the Northwest Suburbs and DuPage County guides;
5. free flags: every card compared with D1 (free_d1.json): a card that is not free sets a 1 to NULL, a card the host lists as
   free sets a NULL or 0 to 1; both editions and page_detail (the Wisconsin pass 1 lesson).
Usage: cd tools/regions/va && PYTHONPATH=../il python3 -B ../il/mk_pass2_sql.py"""
import os, sys, json, subprocess
H = os.path.dirname(os.path.abspath(__file__)); VA = os.path.join(H, '..', 'va')
sys.path.insert(0, H)
NOW = "strftime('%Y-%m-%dT%H:%M:%fZ','now')"
SG = '/illinois-events/best-christmas-activities'
env = dict(os.environ, PYTHONPATH=H)
subprocess.run(['python3', '-B', os.path.join(H, '..', 'mk_merge_sql.py'), os.path.join(H, 'split2.json'), 'il', '/tmp/ilfin-merge.sql', '--state-page', 'illinois', SG], check=True, env=env)
subprocess.run(['python3', '-B', 'mk_region_sql.py', 'reg_il', '99301', '/tmp/ilfin-region.sql'], check=True, env=env, cwd=VA)
L = ['-- Illinois pass 2 (the state guide), Dec 10 2026 (state autopilot; docs/illinois-regions.md). One file: the merge first, then the guide rows and listings, the three orphan event pages, and the free flags. Written by tools/regions/il/mk_pass2_sql.py.']
L += open('/tmp/ilfin-merge.sql').read().splitlines()
L.append('-- Five pass 1 town pages went gone in il-pass1.sql but are live again in D1 on Dec 10 (no events on them); their redirects already wait for their guides (guardMerge).')
for t in ['berwyn', 'cicero', 'deerfield', 'homewood', 'south-elgin']:
    L.append(f"UPDATE pages SET status='gone', seen_at={NOW} WHERE kind='city' AND path='/christmas-events/{t}-il' AND status='live';")
L += open('/tmp/ilfin-region.sql').read().splitlines()
L.append('-- Three Chicagoland event pages had no town page (city_path NULL); their cards are on the Northwest Suburbs and DuPage County guides now.')
G = '/illinois-events/{}/best-christmas-activities'
for s, g in [('storytime-with-black-santa-at-the-empty-corner-arlington-heights-il', 'northwest-suburbs'), ('letters-to-santa-north-pole-mailboxes-bensenville-il', 'dupage-county'),
             ('letters-phone-calls-and-home-visits-from-santa-villa-park-il', 'dupage-county')]:
    L.append(f"UPDATE pages SET city_path='{G.format(g)}' WHERE kind='event' AND slug='{s}' AND city_path IS NULL;")
    L.append(f"INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('{G.format(g)}','{s}','2026-12-10','2026-12-10');")
import ev_il_all as M
cards = {e['slug']: e for e in M.pick_state() + [e for e in M.A if e['g'] in ('nw', 'dp')]}
L.append('-- Free flags (Dec 10 recheck, recheck2.json): the Worker reads page_detail.is_free, so each fix sets both tables. Not free -> NULL (unknown), never 0; free only where the host says free.')
for s, ed, pdf, edf in json.load(open(os.path.join(H, 'free_d1.json')))['rows']:
    e = cards[s]
    if not e['free'] and (pdf == 1 or edf == 1):
        L.append(f"UPDATE editions SET is_free=NULL WHERE edition_id='{ed}' AND is_free=1;")
        L.append(f"UPDATE page_detail SET is_free=NULL WHERE slug='{s}' AND is_free=1;")
    elif e['free'] and (pdf != 1 or edf != 1):
        L.append(f"UPDATE editions SET is_free=1 WHERE edition_id='{ed}' AND (is_free IS NULL OR is_free=0);")
        L.append(f"UPDATE page_detail SET is_free=1 WHERE slug='{s}' AND (is_free IS NULL OR is_free=0);")
open(os.path.join(H, 'il-pass2.sql'), 'w').write('\n'.join(L) + '\n')
print('il-pass2.sql', len(L), 'lines')
