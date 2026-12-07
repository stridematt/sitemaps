"""Read each flagship city guide (/christmas-eve-services/<city>) and keep its listed churches and the Event nodes.

A guide lists every church it knows, including the ones that have no page of their own (their @id is the guide itself).
Those churches exist nowhere else on the site, so this is the only place their name, address, geo, website and service
times can be read. Output: data/guides.json  {city_id: {listed: [...], events: [...]}}
Usage: python3 tools/ce/extract_guides.py
"""
import concurrent.futures as cf, json, os, re, sys, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
SQS = os.environ.get('RTT_SQS_HOST', 'https://rally-takes-the-train-site.squarespace.com')
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'
LD = re.compile(r'<script type="application/ld\+json">([\s\S]*?)</script>')


def get(url):
    for i in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=90) as r:
                return json.loads(r.read().decode('utf-8', 'replace'))
        except Exception as e:
            err = e; time.sleep(2 + 3 * i)
    raise SystemExit('failed %s %s' % (url, err))


def where(l):
    l = l[0] if isinstance(l, list) and l else l
    return (l or {}).get('@id'), (l or {}).get('name')


def one(cid):
    d = get(SQS + '/christmas-eve-services/' + cid + '?format=json')
    body = d['item']['body']
    listed, events = [], []
    for m in LD.finditer(body):
        try: j = json.loads(m.group(1))
        except Exception: continue
        nodes = j if isinstance(j, list) else j.get('@graph', [j])
        for n in nodes:
            if n.get('@type') == 'ItemList' and 'hurch' in str(n.get('name', '')):
                for e in n.get('itemListElement', []):
                    it = e.get('item') or {}
                    a = it.get('address') or {}; g = it.get('geo') or {}
                    listed.append({'id': it.get('@id'), 'type': it.get('@type'), 'name': it.get('name'), 'url': it.get('url'), 'desc': it.get('description'),
                                   'street': a.get('streetAddress'), 'locality': a.get('addressLocality'), 'region': a.get('addressRegion'), 'postal': a.get('postalCode'),
                                   'lat': g.get('latitude'), 'lng': g.get('longitude'), 'phone': it.get('telephone')})
            elif n.get('@type') == 'Event':
                lid, lname = where(n.get('location'))
                events.append({'start': n.get('startDate'), 'name': n.get('name'), 'church_id': lid, 'church': lname, 'desc': n.get('description')})
    return cid, {'listed': listed, 'events': events}


def main():
    fl = json.load(open(os.path.join(HERE, 'flagship.json')))
    ids = [c[0] for c in fl['cities']] + [fl['pilot'][0]] + [c[0] for c in fl.get('guide_only', [])]
    out = {}
    with cf.ThreadPoolExecutor(6) as ex:
        for cid, v in ex.map(one, ids):
            out[cid] = v; print(cid, len(v['listed']), len(v['events']), file=sys.stderr)
    json.dump({'extracted': time.strftime('%Y-%m-%d'), 'cities': out}, open(os.path.join(HERE, 'data', 'guides.json'), 'w'), separators=(',', ':'))
    print('wrote', len(out), 'guides')


main()
