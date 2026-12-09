"""Massachusetts, Dec 9 2026 (Matt: "i want every event in ma on a regional, flagship or state guide"): every live
Massachusetts event page that is not yet a card on its guide becomes one. The card is built from the event page itself,
which was written from the host's own page (its dates list, cost, ages, host link, parent tip and the day it was checked);
nothing is added that the event page does not say. Free only where the event page's pill says Free (set from the host).

Usage: python3 ev_import.py <dir of event page html> <rows.json from D1> <dir of guide post json>
Writes events_import.json: {guide city_path: [event dicts in ev_ma_all's shape, plus 'checked']}, and prints what it left out and why."""
import sys, os, re, json, html, datetime
from collections import defaultdict

TODAY = '2026-12-09'
# Left off on purpose (ma-notes.md host checks, Dec 9): not on the host's page, sold out, no dates on a retail page; and the
# Christmas Eve services, which have their own directory and are not kids' activities.
SKIP = {'festival-of-trees-at-windmill-point-boathouse-hull-ma': 'host page does not list it (ma-notes.md)',
        'santa-photos-at-south-shore-plaza-braintree-ma': 'retail page, reservation only, no dates (ma-notes.md)',
        'a-dickensian-christmas-at-louisa-may-alcotts-orchard-house-concord-ma': 'sold out (ma-notes.md)',
        'cookies-and-cocoa-with-santa-at-broken-creek-vineyard-shrewsbury-ma': 'no tickets left (ma-notes.md)'}
SKIP_RE = re.compile(r'christmas-eve-service', re.I)
MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
un = lambda s: html.unescape(re.sub(r'<[^>]+>', '', s or '')).strip()
sq = lambda s: re.sub(r'\s+', ' ', s).strip()
ent = lambda s: html.escape(s, quote=False).replace("'", '&rsquo;').replace('\u2019', '&rsquo;')
norm = lambda s: re.sub(r'[^a-z0-9]+', ' ', html.unescape(s).lower()).strip()

def clock(s):
    """'7', '9:15 pm' -> '19:00', '21:15' (meridiem from the end when the start has none)."""
    m = re.match(r'(\d{1,2})(?::(\d{2}))?\s*(am|pm|noon)?', s.strip())
    if not m: return None, None
    return int(m.group(1)), int(m.group(2) or 0), m.group(3)

def times(s):
    s = s.lower().replace('noon', '12 pm').replace('midnight', '12 am').replace('–', ' to ').replace('-', ' to ')
    m = re.match(r'\s*(\d{1,2}(?::\d{2})?)\s*(am|pm)?\s*to\s*(\d{1,2}(?::\d{2})?)\s*(am|pm)', s)
    one = re.match(r'\s*(\d{1,2}(?::\d{2})?)\s*(am|pm)\b', s)
    def hm(v, mer):
        h, mi = (v.split(':') + ['0'])[:2]; h = int(h) % 12 + (12 if mer == 'pm' else 0)
        return f'{h:02d}:{int(mi):02d}'
    if m:
        m2 = m.group(4); m1 = m.group(2) or m2
        a, b = hm(m.group(1), m1), hm(m.group(3), m2)
        if not m.group(2) and a > b: a = hm(m.group(1), 'am')   # "10 to 2 pm"
        return a, b
    if one: return hm(one.group(1), one.group(2)), ''
    return '', ''

def day_iso(s):
    m = re.search(r'([A-Z][a-z]+) (\d{1,2}), (\d{4})', s)
    if not m or m.group(1) not in MONL: return None
    return f'{m.group(3)}-{MONL.index(m.group(1)) + 1:02d}-{int(m.group(2)):02d}'

def parse(t, slug):
    ev = None
    for b in re.findall(r'<script[^>]*ld\+json[^>]*>([\s\S]*?)</script>', t):
        try: j = json.loads(b)
        except Exception: continue
        for x in (j if isinstance(j, list) else j.get('@graph', [j])):
            if isinstance(x, dict) and x.get('@type') == 'Event': ev = x
    lst = re.search(r'<section class="rvx-list"[\s\S]*?</section>', t)
    if not ev or not lst: return None, 'no event data on the page'
    L = lst.group(0)
    pills = [un(p) for p in re.findall(r'<span class="rvx-pill[^"]*">([\s\S]*?)</span>', L)]
    facts = [x for x in re.findall(r'<li>(?:<svg[\s\S]*?</svg>)?<span>([\s\S]*?)</span></li>', L)]
    fact = lambda i: sq(un(re.sub(r'<small>[\s\S]*?</small>', '', facts[i]))) if len(facts) > i else ''
    small = lambda i: sq(un((re.search(r'<small>([\s\S]*?)</small>', facts[i]) or [None, ''])[1])) if len(facts) > i else ''
    about = [sq(un(p)) for p in re.findall(r'<div class="rvx-about">[\s\S]*?</div>', t)[:1] for p in re.findall(r'<p>([\s\S]*?)</p>', p)]
    tip = sq(un((re.search(r'class="rvx-tip">[\s\S]*?Parent tip:\s*(?:</b>|</strong>)?([\s\S]*?)</p>', t) or [None, ''])[1]))
    by = sq(un((re.search(r'<p class="rvx-by">([\s\S]*?)</p>', L) or [None, ''])[1])).removeprefix('Hosted by ').rstrip('.')
    chk = re.search(r'Confirmed[\s\S]{0,200}?<time datetime="(\d{4}-\d{2}-\d{2})"', t) or re.search(r'checked[\s\S]{0,80}?([A-Z][a-z]+ \d{1,2}, \d{4})', t)
    checked = chk.group(1) if chk and re.match(r'\d{4}-', chk.group(1)) else (day_iso(chk.group(1)) if chk else None)
    host_url = (ev.get('sameAs') or '')
    if isinstance(host_url, list): host_url = host_url[0]
    if not host_url:
        o = ev.get('offers'); o = o[0] if isinstance(o, list) and o else (o or {})
        host_url = o.get('url') or (ev.get('organizer') or {}).get('url') or ''
    # dates: the page's own list, else the Event's start and end
    d = []
    dl = re.search(r'<ul class="rvx-dl"[\s\S]*?</ul>', t)
    if dl:
        for li in re.findall(r'<li>([\s\S]*?)</li>', dl.group(0)):
            txt = sq(un(re.sub(r'<(?:/b|/span|/strong|br\s*/?)>', ' ; ', li)))
            iso = day_iso(txt)
            if not iso: continue
            rest = re.split(r'\d{4}', txt, maxsplit=1)[1] if re.search(r'\d{4}', txt) else ''
            a, b = times(rest.strip(' ,;'))
            rng = re.search(r'through ([A-Z][a-z]+ \d{1,2}, \d{4})', txt)
            d.append([iso, a, b, day_iso(rng.group(1)) if rng else ''])
    if not d:
        s = (ev.get('startDate') or '')[:10]; e = (ev.get('endDate') or '')[:10]
        if not s: return None, 'no dates on the page'
        hh = lambda v: v[11:16] if len(v) > 11 else ''
        d = [[s, hh(ev.get('startDate', '')), '', e if e and e > s else '']] if (e and e > s) else [[s, hh(ev.get('startDate', '')), hh(ev.get('endDate', '')), '']]
    d = sorted({tuple(x) for x in d})
    if max((x[3] or x[0]) for x in d) < TODAY: return None, 'over'
    loc = (ev.get('location') or [{}]); loc = loc[0] if isinstance(loc, list) else loc
    ad = loc.get('address') or {}
    town = (ad.get('addressLocality') or '').strip()
    free = any(p.lower().startswith('free') for p in pills) or bool(re.match(r'free\b', fact(2), re.I))
    tag = next((p for p in pills if p.lower() not in ('free', 'paid', 'confirmed', 'sold out', 'members')), 'Christmas event')
    return dict(slug=slug, raw_name=ev.get('name') or '', town=town, tag=tag, venue=un(loc.get('name') or ''), street=ad.get('streetAddress') or '',
                loc=town, zip=ad.get('postalCode') or '', d=[list(x) for x in d], when=fact(0), cost=fact(2), free=free, ages=fact(3) or 'All ages',
                body=about[:2], tip=tip, host=(by or un((ev.get('organizer') or {}).get('name') or ''), host_url), checked=checked or '2026-11-17',
                ld_free=ev.get('isAccessibleForFree')), None

TY = [(r'santa|claus|elf|grinch|north pole|mrs\.? claus', 'santa'), (r'light|lumin|glow|illumin', 'lights'), (r'parade', 'parade'),
      (r'nutcracker|carol|concert|show|musical|theatre|theater|ballet|movie|film|pops|choir|sing|play\b|performance', 'show'),
      (r'craft|cookie|gingerbread|ornament|workshop|make|decorat|story ?time|storytime', 'crafts'), (r'train|railroad|trolley|express', 'train'),
      (r'market|bazaar|fair|stroll|shop', 'market'), (r'historic|museum|house tour|candlelight|colonial|village', 'history')]
def types(e):
    s = (e['raw_name'] + ' ' + e['tag']).lower(); out = [t for r, t in TY if re.search(r, s)]
    return ' '.join(dict.fromkeys(out[:2] or ['outing']))

VOICE = [('—', ', '), ('–', ' to '), ('!', '.'), ('magical', 'festive'), ('Magical', 'Festive'), ('magic', 'wonder'), ('Magic', 'Wonder')]
def voice(s, proper=''):
    keep = re.findall(r'\b[A-Z][\w&\' ]*[Mm]agic[\w ]*', proper) if proper else []
    for a, b in VOICE:
        if a in ('magical', 'Magical', 'magic', 'Magic') and keep: continue
        s = s.replace(a, b)
    return re.sub(r'\.\.+', '.', s).replace(' .', '.')

def name(e):
    n = re.sub(r'\s+(?:20\d\d|in [A-Z][\w ]+,? MA)$', '', e['raw_name'].strip()); n = re.sub(r'\s*\(\d{4}\)$', '', n)
    if e['town'] and e['town'].lower() not in n.lower(): n += ' in ' + e['town']
    return n

if __name__ == '__main__':
    hdir, rows_f, gdir = sys.argv[1:4]
    rows = json.load(open(rows_f))
    carded = defaultdict(set); names = set(); hosts = set()
    for f in os.listdir(gdir):
        b = json.load(open(os.path.join(gdir, f)))['item']['body']
        for s in re.findall(r'data-rtt-evp="([a-z0-9-]+)"', b): carded['all'].add(s)
        for n in re.findall(r'class="rtt-evp-h"[^>]*>([^<]+)</a>', b): names.add(norm(n))
        for c in re.findall(r'data-cal="([^"]+)"', b):
            try: cj = json.loads(html.unescape(c)); hosts.add((cj.get('u') or '').split('#')[0].rstrip('/').lower() + '|' + (cj['d'][0][0] if cj.get('d') else ''))
            except Exception: pass
    out = defaultdict(list); left = []; seen_host = set(hosts)
    for r in sorted(rows, key=lambda r: (r['city_path'], r['slug'])):
        s = r['slug']
        if s in carded['all']: continue
        if s in SKIP or SKIP_RE.search(s): left.append((s, SKIP.get(s, 'Christmas Eve service'))); continue
        p = os.path.join(hdir, s + '.html')
        if not os.path.exists(p) or os.path.getsize(p) < 5000: left.append((s, 'page did not load')); continue
        e, why = parse(open(p, encoding='utf-8').read(), s)
        if not e: left.append((s, why)); continue
        if not e['town'] or not e['body'] or not e['host'][1]: left.append((s, 'missing town, text or host link')); continue
        hk = e['host'][1].split('#')[0].rstrip('/').lower() + '|' + e['d'][0][0]
        n = name(e)
        if hk in seen_host or norm(n) in names: left.append((s, 'already on a guide under another page')); continue
        seen_host.add(hk); names.add(norm(n))
        e['n'] = ent(voice(n, e['raw_name'])); e['ty'] = types(e)
        e['body'] = [ent(voice(x, e['raw_name'])) for x in e['body']]
        e['tip'] = ent(voice(e['tip'] or 'Check the host\u2019s page for the latest times before you go.', e['raw_name']))
        e['when'] = ent(voice(e['when'])); e['cost'] = ent(voice(e['cost'] or 'No price listed by the host')); e['ages'] = ent(voice(e['ages']))
        e['host'] = (ent(voice(e['host'][0] or e['venue'])), e['host'][1])
        e['signup'] = 'Free; details on the host&rsquo;s page' if e['free'] else 'Tickets and details on the host&rsquo;s page'
        e['geo'] = ', '.join(x for x in [e['street'], e['town'], 'MA ' + e['zip']] if x.strip())
        if not e['street']: e['street'] = e['town']
        if not e['venue']: e['venue'] = e['town']
        out[r['city_path']].append(e)
    json.dump(out, open('events_import.json', 'w'), ensure_ascii=False, indent=0)
    for k, v in out.items(): print(len(v), k)
    from collections import Counter
    print('left out', len(left), Counter(w for _, w in left))
    json.dump(left, open('events_left.json', 'w'), indent=0)
