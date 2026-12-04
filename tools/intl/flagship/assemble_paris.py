"""Assemble the Paris flagship stored HTML (EN and FR).
usage: assemble_paris.py en|fr out.html"""
import json, re, sys, html as H, glob, datetime
L = sys.argv[1]; OUTF = sys.argv[2]
P = '/home/claude/paris/'
SITE = 'https://www.rallytakesthetrain.com'
if L == 'en':
    h = open('/home/claude/christmas-in-paris-with-kids/origin.html', encoding='utf-8').read()
    S = json.load(open(P + 'sections_en.json')); NEWC = json.load(open(P + 'en_cards_new.json'))
    OLD, NEW = '/christmas-events/christmas-in-paris-with-kids', '/france-events/paris/best-christmas-activities'
    CANCEL = ['ev-paris-christmas-show']
    RENAME = {'ev-paris-fleurs-de-prestige-christmas-magic': 'Fleurs de Prestige Christmas Light Show (Les Féeries de Noël)',
              'ev-paris-a-magical-christmas-at-the': 'Christmas at the Jardin d’Acclimatation (Un Noël magique)'}
    FIXD = {}
    EVSRC = {o['slug']: P + f'enb4/out/{o["slug"]}/page.html' for o in NEWC if o['page']}
    EVSRC['christmas-windows-and-giant-tree-at-galeries-lafayette-haussmann-paris-fr'] = P + 'evall/christmas-windows-and-giant-tree-at-galeries-lafayette-haussmann-paris-fr.json'
else:
    h = open('/home/claude/noel-avec-les-enfants-paris/origin.html', encoding='utf-8').read()
    S = json.load(open(P + 'sections_fr.json')); NEWC = json.load(open(P + 'fr_cards_new.json'))
    OLD, NEW = '/christmas-events/noel-avec-les-enfants-paris', '/noel-avec-les-enfants/paris'
    CANCEL = ['ev-paris-spectacle-de-no-l']
    RENAME = {}
    # card id -> (new d rows, badge day, when text)
    FIXD = {'ev-paris-le-grand-palais-de-glace': ([['2026-12-12', '', '', '2027-01-06']], 'Du samedi 12 décembre 2026 au mercredi 6 janvier 2027, tous les jours : 10 h à 13 h, 14 h à 19 h et 20 h à 2 h (fermeture à 18 h les 24 et 31 décembre)'),
            'ev-paris-vitrines-de-noel-du-printemps-haussmann-un': ([['2026-11-10', '', '', '2027-01-03']], 'Du mardi 10 novembre 2026 au dimanche 3 janvier 2027, depuis le trottoir'),
            'ev-paris-casse-noisette-le-musical': ([['2026-11-15', '16:00', '', '2027-01-17']], 'Du dimanche 15 novembre 2026 au dimanche 17 janvier 2027, le samedi et le dimanche à 16 h (horaires des vacances sur le site du théâtre)')}
    EVSRC = {o['slug']: P + f'frb2/out/{o["slug"]}/page.html' for o in NEWC if o['page']}
    for o in NEWC:
        if not o['page']: EVSRC[o['slug']] = P + f'evall/{o["slug"]}.json'
OTHER = {'en': ('/christmas-events/noel-avec-les-enfants-paris', '/noel-avec-les-enfants/paris'), 'fr': ('/christmas-events/christmas-in-paris-with-kids', '/france-events/paris/best-christmas-activities')}[L]
PAGE = SITE + NEW
CSS = open('/home/claude/batch/const_css.html', encoding='utf-8').read()
log = []
def need(c, m):
    if not c: raise SystemExit('FAIL ' + m)
def sect_end(s, start):
    d = 0
    for m in re.finditer(r'<(/?)section\b', s[start:]):
        d += -1 if m.group(1) else 1
        if d == 0: return s.index('>', start + m.start()) + 1
def cut_tag(s, start, tag):
    d = 0
    for m in re.finditer(r'<(/?)' + tag + r'\b', s[start:]):
        d += -1 if m.group(1) else 1
        if d == 0: return s.index('>', start + m.start()) + 1
n0 = len(re.findall(r'<section class="rtt-pe-ride', h))
# 0. cancelled cards out
for cid in CANCEL:
    i = h.find(f'id="{cid}"'); need(i > 0, 'cancel ' + cid); i = h.rfind('<section', 0, i); j = sect_end(h, i)
    h = h[:i] + h[j:]
    h = re.sub(r'<li>(?:(?!</li>).)*?#' + re.escape(cid) + r'"(?:(?!</li>).)*?</li>', '', h, flags=re.S)
    log.append('cancelled ' + cid)
# 0b. renames (no "magic" in our own card titles)
for cid, nm in RENAME.items():
    i = h.find(f'id="{cid}"'); i = h.rfind('<section', 0, i); j = sect_end(h, i); c = h[i:j]
    c = re.sub(r'(<a class="rtt-evp-h"[^>]*>)[^<]*(</a>)', lambda m: m.group(1) + H.escape(nm, quote=False) + m.group(2), c)
    h = h[:i] + c + h[j:]
# 0c. date fixes on existing cards
MONF = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
for cid, (d, when) in FIXD.items():
    i = h.find(f'id="{cid}"'); i = h.rfind('<section', 0, i); j = sect_end(h, i); c = h[i:j]
    m = re.search(r'data-cal="([^"]*)"', c); cal = json.loads(H.unescape(m.group(1))); cal['d'] = d
    c = c.replace(m.group(0), 'data-cal="' + H.escape(json.dumps(cal, ensure_ascii=False, separators=(',', ':')), quote=True) + '"')
    s0 = datetime.date.fromisoformat(d[0][0]); e0 = datetime.date.fromisoformat(d[0][3])
    c = re.sub(r'<span class="rtt-xt__d">\d+</span><span class="rtt-xt__s">[^<]*</span>', f'<span class="rtt-xt__d">{s0.day}</span><span class="rtt-xt__s">au {e0.day} {MONF[e0.month-1]}</span>', c)
    c = re.sub(r'(<span class="rtt-xc__sr">Quand : </span><span class="rtt-xc__v">)[^<]*', lambda mm: mm.group(1) + H.escape(when, quote=False), c)
    h = h[:i] + c + h[j:]; log.append('fixed ' + cid)
# 1. lede + css + how
m = re.search(r'<p class="rtt-post__lede"[^>]*>[\s\S]*?</p>', h); need(m, 'lede')
h = h[:m.start()] + S['lede'] + CSS + S['how'] + h[m.end():]
# 2. days + trains
if L == 'fr':
    i = h.find('<nav id="rtt-big"'); need(i > 0, 'rtt-big'); j = cut_tag(h, i, 'nav')
else:
    j = h.find('<div class="rtt-xf" id="find"'); need(j > 0, 'find')
h = h[:j] + S['days'] + S['trains'] + h[j:]
# 3. host boxes and the drive-home story
h, k = re.subn(r'<aside class="rtt-host[\s\S]*?</aside>', '', h); log.append(f'host {k}')
i = h.find('<h2 id="bring-it-home">')
if i > 0:
    j = min(x for x in [h.find('<h2', i + 5), h.find('<section', i), h.find('<div class="rtt-soon">', i)] if x > 0)
    h = h[:i] + h[j:]; log.append('bring-it-home out')
# 4. break + calm before more-cities
i = h.find('<h2 id="more-cities">'); need(i > 0, 'more-cities')
h = h[:i] + S['break'] + S['calm'] + h[i:]
# 5. history
old_q = []
if L == 'en':
    i = h.find('<div class="rtt-soon">'); need(i > 0, 'soon')
    j = h.find('</section></div>', h.find('<h3>Sources</h3>', i)); need(j > 0, 'soon end')
    old_q = [H.unescape(re.sub('<[^>]+>', '', q)).strip() for q in re.findall(r'<summary[^>]*>([\s\S]*?)</summary>', h[i:j + 16])]
    h = h[:i] + S['hist'] + h[j + 16:]
else:
    i = h.find('<h2 id="faq">'); need(i > 0, 'faq'); i2 = h.find('<div class="rtt-post__faq"', i); j = cut_tag(h, i2, 'div')
    h = h[:j] + S['hist'] + h[j:]
# 6. new cards in date order
def first_date(card):
    c = re.search(r'data-cal="([^"]*)"', card)
    try: return json.loads(H.unescape(c.group(1)))['d'][0][0]
    except Exception: return '9999'
for o in NEWC:
    card = o['html']; need(f'id="{o["cid"]}"' not in h, 'dup ' + o['cid'])
    fl = (re.search(r'data-xf-fl="([^"]*)"', card) or [None, ''])[1]; free = bool(re.search(r'\bfree\b', fl)); d0 = first_date(card)
    free_sec = h.find('rtt-fp__h--free'); paid = h.find('id="town-paid-events"')
    lo, hi = (free_sec, paid) if free else (paid, h.find('<h2 id="more-cities">') if h.find('<h2 id="more-cities">') > paid else len(h))
    if not free: hi = h.find('rtt-plan--break', paid) if h.find('rtt-plan--break', paid) > 0 else hi
    at = -1; last = -1
    for mm in re.finditer(r'<section class="rtt-pe-ride[^"]*" id="([^"]+)"[^>]*>', h[lo:hi]):
        p = lo + mm.start(); last = p
        if first_date(mm.group(0)) > d0: at = p; break
    if at < 0: at = sect_end(h, last)
    h = h[:at] + '\n\n' + card + '\n\n' + h[at:]
# 7. paths
h = re.sub(re.escape(OLD) + r'(?![a-z0-9/-])', NEW, h)
h = re.sub(re.escape(OTHER[0]) + r'(?![a-z0-9/-])', OTHER[1], h)
# 8. JSON-LD
def ev_node(o):
    src = EVSRC[o['slug']]
    t = json.load(open(src))['item']['body'] if src.endswith('.json') else open(src, encoding='utf-8').read()
    ev = None
    for b in re.findall(r'<script[^>]*ld\+json[^>]*>([\s\S]*?)</script>', t):
        try: jj = json.loads(b)
        except Exception: continue
        for x in (jj.get('@graph', [jj]) if isinstance(jj, dict) else jj):
            if isinstance(x, dict) and x.get('@type') == 'Event': ev = x
    need(ev, 'ev ' + o['slug'])
    n = dict(ev); n['@id'] = PAGE + '#event-' + o['cid'][3:]
    n['url'] = SITE + '/christmas-events/' + o['slug']; n['mainEntityOfPage'] = n['url']
    if isinstance(n.get('location'), list) and n['location']: n['location'] = n['location'][0]
    cal = json.loads(H.unescape(re.search(r'data-cal="([^"]*)"', o['html']).group(1)))
    d = cal['d']; n['startDate'] = d[0][0] + (f'T{d[0][1]}:00+01:00' if d[0][1] else ''); n['endDate'] = max((x[3] or x[0]) for x in d)
    n.pop('typicalAgeRange', None)
    return n
newld = [ev_node(o) for o in NEWC]
TODAY = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=1)).strftime('%Y-%m-%dT%H:%M:00+01:00')
def ld_fix(body):
    j = json.loads(body); g = j['@graph']
    kill = {PAGE + '#event-' + c[3:] for c in CANCEL}
    g[:] = [x for x in g if x.get('@id') not in kill]
    have = {x.get('@id') for x in g}
    for n in newld:
        need(n['@id'] not in have, 'dup node'); g.append(n)
    for x in g:
        if x.get('@id', '').endswith('#events') and isinstance(x.get('itemListElement'), list):
            Lst = [li for li in x['itemListElement'] if (li.get('item') or {}).get('@id') not in kill]
            for n in newld: Lst.append({'@type': 'ListItem', 'position': 0, 'item': {'@id': n['@id']}, 'url': n['url']})
            for k, li in enumerate(Lst): li['position'] = k + 1
            x['itemListElement'] = Lst
            if 'numberOfItems' in x: x['numberOfItems'] = len(Lst)
        if x.get('@type') == 'FAQPage':
            keep = [q for q in x['mainEntity'] if H.unescape(q.get('name', '')).strip() not in old_q]
            x['mainEntity'] = S['histfaq_ld'] + keep
        if x.get('@type') == 'BlogPosting':
            x['datePublished'] = TODAY; x['dateModified'] = TODAY
        if x.get('@type') == 'Event' and x.get('@id') in FIX_IDS:
            d = FIXD[FIX_IDS[x['@id']]][0]; x['startDate'] = d[0][0] + (f'T{d[0][1]}:00+01:00' if d[0][1] else ''); x['endDate'] = d[0][3]
    return json.dumps(j, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
FIX_IDS = {PAGE + '#event-' + c[3:]: c for c in FIXD}
done = [0]
def rep(mm):
    if done[0] or '"BlogPosting"' not in mm.group(2): return mm.group(0)
    done[0] = 1; return mm.group(1) + ld_fix(mm.group(2)) + mm.group(3)
h = re.sub(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)', rep, h)
need(done[0], 'main LD')
# 9. counts in visible text
n1 = len(re.findall(r'<section class="rtt-pe-ride', h))
h = re.sub(r'data-xf-total="\d+"', f'data-xf-total="{n1}"', h)
h = h + S['src'] + S['planld']
for b in re.findall(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', h): json.loads(b)
need(n1 == n0 - len(CANCEL) + len(NEWC), f'cards {n0} {n1}')
need(OLD + '"' not in h and OLD + '#' not in h, 'old path left')
dang = [a for a in set(re.findall(r'href="#(ev-[^"]+)"', h)) if f'id="{a}"' not in h]
open(OUTF, 'w', encoding='utf-8').write(h)
print(L, 'ok', len(h), 'cards', n0, '->', n1, '; '.join(log), 'dangling', dang)
