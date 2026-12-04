"""Fetch a city's church pages and print the passages that mention Christmas Eve, with their dates, for a person to read.

It does not decide anything: the person (or Claude) reads the excerpts and writes the verified times into an overlay
(tools/ce/data/overlays/<city>.json). Usage: python3 tools/ce/research_fetch.py new-york-ny [--out /tmp/nyc]
"""
import argparse, concurrent.futures as cf, glob, html, os, re, sqlite3, sys, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'
KEY = re.compile(r'christmas eve|dec(?:ember|\.)? 24|24 dec|nochebuena|vigil|midnight mass|candlelight|lessons (?:and|&) carols|christmas day', re.I)


def fetch(url):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=25) as r:
            return r.status, r.read(900000).decode('utf-8', 'replace')
    except Exception as e:
        return getattr(e, 'code', 0), ''


def text(h):
    h = re.sub(r'(?is)<(script|style|noscript|svg)[^>]*>.*?</\1>', ' ', h)
    h = re.sub(r'(?i)<br\s*/?>|</(p|div|li|h\d|tr|section)>', '\n', h)
    h = re.sub(r'(?s)<[^>]+>', ' ', h)
    h = html.unescape(h)
    return re.sub(r'[ \t\r\f\v]+', ' ', re.sub(r'\n\s*\n+', '\n', h)).strip()


def links(h, base):
    out = []
    for m in re.finditer(r'(?is)<a[^>]+href="([^"#]+)"[^>]*>(.*?)</a>', h):
        t = re.sub(r'<[^>]+>', ' ', m.group(2)).strip()
        if re.search(r'christmas|advent|holiday|worship|services', t + m.group(1), re.I):
            u = urllib.request.urljoin(base, m.group(1))
            if u not in out: out.append(u)
    return out[:6]


def excerpts(t, n=1800):
    lines = [l.strip() for l in t.split('\n') if l.strip()]
    keep, last = [], -9
    for i, l in enumerate(lines):
        if KEY.search(l) and (re.search(r'\d{1,2}(:\d{2})?\s*(a\.?m|p\.?m)|noon|midnight', ' '.join(lines[i:i + 4]), re.I) or '2026' in l):
            for j in range(max(0, i - 1), min(len(lines), i + 4)):
                if j > last: keep.append(lines[j]); last = j
    return ' | '.join(keep)[:n]


def one(row):
    cid, name, url = row
    res = {'id': cid, 'name': name, 'url': url, 'pages': []}
    st, h = fetch(url) if url else (0, '')
    seen = {url}
    todo = [(url, st, h)] if url else []
    for u in (links(h, url) if h else []):
        if u in seen or len(todo) >= 4: continue
        seen.add(u); s2, h2 = fetch(u); todo.append((u, s2, h2))
    for u, s, hh in todo:
        t = text(hh) if hh else ''
        res['pages'].append({'url': u, 'status': s, 'has2026': '2026' in t, 'excerpt': excerpts(t)})
    return res


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('city'); ap.add_argument('--out', default='/tmp/research')
    a = ap.parse_args()
    db = sqlite3.connect(':memory:'); db.executescript(open(os.path.join(HERE, 'schema.sql')).read())
    for f in sorted(glob.glob(os.path.join(HERE, 'out', '*.sql'))): db.executescript(open(f).read())
    rows = db.execute("select church_id, name, website from ce_churches where city_id=? order by name", (a.city,)).fetchall()
    os.makedirs(a.out, exist_ok=True)
    with cf.ThreadPoolExecutor(8) as ex:
        for r in ex.map(one, rows):
            with open(os.path.join(a.out, r['id'] + '.txt'), 'w') as f:
                f.write('%s\n%s\n' % (r['name'], r['url']))
                for p in r['pages']:
                    f.write('\n## %s [%s] 2026=%s\n%s\n' % (p['url'], p['status'], p['has2026'], p['excerpt']))
            print(r['id'], [(p['status'], p['has2026'], len(p['excerpt'])) for p in r['pages']])


main()
