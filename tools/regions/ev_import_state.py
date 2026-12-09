"""Every-event import for any state (Dec 9 2026, generalized from tools/regions/ma/ev_import.py for California).

Turns the state's live event pages that have no card yet into cards, from the event pages themselves (see
docs/state-autopilot.md section 3b). Differences from the Massachusetts script:
- the event pages can come from several folders (the full HTML, or the post body from ?format=json, which is far
  smaller and faster to download; the importer reads the same parts from either);
- a split file maps each town page to its guide, so the output is keyed by guide, not by town page;
- the state code and the publish day are arguments.

Usage: python3 ev_import_state.py --st CA --today 2026-12-10 --split ca/split.json --rows rows.json \
         --guides <dir of guide ?format=json> --pages <dir> [<dir> ...] --out ca/events_import.json [--skip ca/skip.json]
rows.json: [{slug, city_path}] from D1 (live event pages, ended_at IS NULL). A row whose city_path is already a guide
(a city flagship) keeps it; a town page goes to the guide the split names; town pages the split does not name are left
for a later pass."""
import sys, os, re, json, html, argparse
from collections import defaultdict, Counter
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ma')); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ev_import as I
import evparse  # Dec 9 2026: "X to Y" date ranges and rows with no year (Texas found the California import dropped 26 long-running events)

ap = argparse.ArgumentParser()
ap.add_argument('--st', required=True); ap.add_argument('--today', required=True)
ap.add_argument('--split', required=True); ap.add_argument('--rows', required=True)
ap.add_argument('--guides', required=True); ap.add_argument('--pages', nargs='+', required=True)
ap.add_argument('--out', required=True); ap.add_argument('--skip')
A = ap.parse_args()
I.TODAY = A.today
SPLIT = json.load(open(A.split)); SPLIT.pop('_', None)
TOWN = {f'/christmas-events/{t}-{A.st.lower()}': g for g, ts in SPLIT.items() for t in ts.split()}
SKIP = dict(I.SKIP); SKIP.update(json.load(open(A.skip)) if A.skip else {})

def page(slug):
    for d in A.pages:
        p = os.path.join(d, slug + '.html')
        if os.path.exists(p) and os.path.getsize(p) > 5000: return open(p, encoding='utf-8').read()
    return None

carded = set(); names = set(); hosts = set()
for f in os.listdir(A.guides):
    b = json.load(open(os.path.join(A.guides, f)))['item']['body']
    carded |= set(re.findall(r'data-rtt-evp="([a-z0-9-]+)"', b))
    names |= {I.norm(n) for n in re.findall(r'class="rtt-evp-h"[^>]*>([^<]+)</a>', b)}
    for c in re.findall(r'data-cal="([^"]+)"', b):
        try: cj = json.loads(html.unescape(c)); hosts.add((cj.get('u') or '').split('#')[0].rstrip('/').lower() + '|' + (cj['d'][0][0] if cj.get('d') else ''))
        except Exception: pass

out = defaultdict(list); left = []; seen = set(hosts)
for r in sorted(json.load(open(A.rows)), key=lambda r: (r['city_path'], r['slug'])):
    s, cp = r['slug'], r['city_path']
    g = cp if not cp.startswith('/christmas-events/') else TOWN.get(cp)
    if not g or g not in SPLIT: continue                      # another pass, or a guide this pass does not touch
    if s in carded: continue
    if s in SKIP or I.SKIP_RE.search(s): left.append((s, SKIP.get(s, 'Christmas Eve service'))); continue
    t = page(s)
    if not t: left.append((s, 'page did not load')); continue
    e, why = I.parse(t, s)
    if not e: left.append((s, why)); continue
    if not e['town'] or not e['body'] or not e['host'][1]: left.append((s, 'missing town, text or host link')); continue
    hk = e['host'][1].split('#')[0].rstrip('/').lower() + '|' + e['d'][0][0]
    n = I.name(e)
    if hk in seen or I.norm(n) in names: left.append((s, 'already on a guide under another page')); continue
    seen.add(hk); names.add(I.norm(n))
    e['n'] = I.ent(I.voice(n, e['raw_name'])); e['ty'] = I.types(e)
    e['body'] = [I.ent(I.voice(x, e['raw_name'])) for x in e['body']]
    e['tip'] = I.ent(I.voice(e['tip'] or 'Check the host’s page for the latest times before you go.', e['raw_name']))
    e['when'] = I.ent(I.voice(e['when'])); e['cost'] = I.ent(I.voice(e['cost'] or 'No price listed by the host')); e['ages'] = I.ent(I.voice(e['ages']))
    e['host'] = (I.ent(I.voice(e['host'][0] or e['venue'])), e['host'][1])
    e['signup'] = 'Free; details on the host&rsquo;s page' if e['free'] else 'Tickets and details on the host&rsquo;s page'
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"{A.st} {e['zip']}"] if x.strip())
    if not e['street']: e['street'] = e['town']
    if not e['venue']: e['venue'] = e['town']
    e['from'] = cp
    out[g].append(e)
json.dump(out, open(A.out, 'w'), ensure_ascii=False, indent=0)
for k, v in sorted(out.items()): print(len(v), k)
print('left out', len(left), Counter(w for _, w in left))
json.dump(left, open(A.out.replace('events_import', 'events_left'), 'w'), indent=0)
