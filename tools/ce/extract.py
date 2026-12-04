"""Read every church page in the Squarespace church collection and write compact records to data/churches.json.

Squarespace's own host answers ?format=json without the Worker in front of it (same trick as tools/services/build_services.py).
Nothing is inferred: each record is what the page's own Church JSON-LD node and Event nodes say, plus the page's design
marker (c2v8 = near-me layout) so the importer knows which pages were rebuilt and verified by hand.

Usage: python3 tools/ce/extract.py [--out tools/ce/data/churches.json]
"""
import argparse, json, os, re, sys, time, urllib.request, urllib.error

SQS = os.environ.get('RTT_SQS_HOST', 'https://rally-takes-the-train-site.squarespace.com')
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'
LD = re.compile(r'<script type="application/ld\+json">([\s\S]*?)</script>')


def get(url, tries=5):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=90) as r:
                return json.loads(r.read().decode('utf-8', 'replace'))
        except Exception as e:
            err = e
            time.sleep(2 + 3 * i)
    raise SystemExit('failed: %s (%s)' % (url, err))


def where(l):
    l = l[0] if isinstance(l, list) and l else l
    return l.get('name') if isinstance(l, dict) else l


def record(it):
    body = it.get('body') or ''
    church, events = None, []
    for m in LD.finditer(body):
        try:
            j = json.loads(m.group(1))
        except Exception:
            continue
        nodes = j if isinstance(j, list) else (j.get('@graph') if isinstance(j, dict) and '@graph' in j else [j])
        for n in nodes:
            t = n.get('@type') if isinstance(n, dict) else None
            if t == 'Church' and church is None:
                church = n
            elif t == 'Event':
                events.append(n)
    a = (church or {}).get('address') or {}
    g = (church or {}).get('geo') or {}
    cc = a.get('addressCountry')
    return {
        'sqs_id': it['id'], 'slug': it.get('urlId'), 'workflow': it.get('workflowState'),
        'noindex': 'noindex' in json.dumps(it.get('seoData') or {}).lower(),
        'name': (church or {}).get('name'), 'street': a.get('streetAddress'), 'locality': a.get('addressLocality'),
        'region': a.get('addressRegion'), 'postal': a.get('postalCode'), 'country': cc.get('name') if isinstance(cc, dict) else cc,
        'lat': g.get('latitude'), 'lng': g.get('longitude'), 'phone': (church or {}).get('telephone'),
        'website': (church or {}).get('url'), 'sameAs': [x for x in ([(church or {}).get('sameAs')] if isinstance((church or {}).get('sameAs'), str) else ((church or {}).get('sameAs') or []))],
        'events': [{'start': e.get('startDate'), 'name': e.get('name'), 'where': where(e.get('location'))} for e in events],
        'design': 'c2v8' if 'id="c2v8"' in body else ('c2v7' if 'id="c2v7"' in body else ''),
        'watch': 'id="c2w"' in body, 'updated': it.get('updatedOn'),
    }


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--out', default=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data', 'churches.json'))
    a = ap.parse_args()
    url, rows, pages = SQS + '/churches?format=json', [], 0
    while url:
        j = get(url); pages += 1
        rows += [record(it) for it in j.get('items', [])]
        p = j.get('pagination') or {}
        url = (SQS + p['nextPageUrl'] + '&format=json') if p.get('nextPage') else None
        if pages % 10 == 0: print('pages', pages, 'rows', len(rows), file=sys.stderr)
    rows.sort(key=lambda r: r['slug'] or '')
    json.dump({'extracted': time.strftime('%Y-%m-%d'), 'count': len(rows), 'churches': rows}, open(a.out, 'w'), separators=(',', ':'))
    print('wrote', a.out, len(rows))

main()
