"""Assemble the Frankfurt flagship stored HTML.
usage: assemble_fra.py en|de out.html
en: built on the Paris English city page template (same builder), every card replaced by the Frankfurt cards.
de: the German Frankfurt city page, out-of-town and past cards out, new cards in, flagship sections in."""
import json, re, sys, html as H, datetime
L = sys.argv[1]; OUTF = sys.argv[2]
F = '/home/claude/fra/'; SITE = 'https://www.rallytakesthetrain.com'
S = json.load(open(F + f'sections_{L}.json'))
CSS = open('/home/claude/batch/const_css.html', encoding='utf-8').read()
EN_PATH, DE_PATH = '/germany-events/frankfurt/best-christmas-activities', '/weihnachten-mit-kindern/frankfurt'
DE_OLD = '/christmas-events/weihnachten-mit-kindern-frankfurt'
PAGE = SITE + (EN_PATH if L == 'en' else DE_PATH)
sys.path.insert(0, F)
from events import DROP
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
def cal(card): return json.loads(H.unescape(re.search(r'data-cal="([^"]*)"', card).group(1)))
def first_date(card):
    try: return cal(card)['d'][0][0]
    except Exception: return '9999'
log = []
if L == 'en':
    h = open('/home/claude/christmas-in-paris-with-kids/origin.html', encoding='utf-8').read()
    NEWC = json.load(open(F + 'en_cards.json'))
    EVSRC = {o['slug']: F + f'enb2/out/{o["slug"]}/page.html' for o in NEWC}
    # 1. every Paris card out; markers where each group starts
    paid_h = h.find('id="town-paid-events"'); need(paid_h > 0, 'paid h2')
    cards = [(m.start(), sect_end(h, m.start())) for m in re.finditer(r'<section class="rtt-pe-ride', h)]
    out, last, mk = [], 0, set()
    for a, b in cards:
        grp = 'PAID' if a > paid_h else 'FREE'
        out.append(h[last:a]); last = b
        if grp not in mk: out.append(f'<!--RTT-{grp}-->'); mk.add(grp)
    out.append(h[last:]); h = ''.join(out); log.append(f'paris cards out {len(cards)}')
    h = re.sub(r'<li>(?:(?!</li>).)*?href="#ev-[^"]*"(?:(?!</li>).)*?</li>', '', h, flags=re.S)
    # 2. lede + how, promise box from the Paris flagship (current copy)
    m = re.search(r'<p class="rtt-post__lede"[^>]*>[\s\S]*?</p>', h); need(m, 'lede')
    h = h[:m.start()] + S['lede'] + CSS + S['how'] + h[m.end():]
    pf = open('/home/claude/paris/new_en.html', encoding='utf-8').read()
    vf_new = re.search(r'<aside class="rtt-vf"[\s\S]*?</aside>', pf).group(0)
    h = re.sub(r'<aside class="rtt-vf"[\s\S]*?</aside>', lambda _: vf_new, h, count=1)
    # 3. bring-it-home (amazon.fr) and the Paris FAQ + rtt-soon out
    i = h.find('<h2 id="bring-it-home">')
    if i > 0:
        j = h.find('<h2 id="faq">', i); h = h[:i] + h[j:]
    i = h.find('<h2 id="faq">'); need(i > 0, 'faq'); i2 = h.find('<div class="rtt-post__faq"', i); j = cut_tag(h, i2, 'div')
    h = h[:i] + h[j:]
    i = h.find('<div class="rtt-soon">'); need(i > 0, 'soon'); j = cut_tag(h, i, 'div')
    h = h[:i] + S['hist'] + h[j:]
    # 4. more cities: German city guides
    CITIES = [('Berlin', 'christmas-in-berlin-with-kids'), ('Munich', 'christmas-in-munich-with-kids'), ('Hamburg', 'christmas-in-hamburg-with-kids'), ('Stuttgart', 'christmas-in-stuttgart-with-kids'),
              ('Nuremberg', 'christmas-in-nuremberg-with-kids'), ('Dresden', 'christmas-in-dresden-with-kids'), ('Cologne', 'christmas-in-cologne-with-kids'), ('Leipzig', 'christmas-in-leipzig-with-kids'),
              ('Dusseldorf', 'christmas-in-dusseldorf-with-kids'), ('Hanover', 'christmas-in-hanover-with-kids'), ('Bremen', 'christmas-in-bremen-with-kids')]
    ul = '<ul class="rtt-other-countries">' + ''.join(f'<li><a href="/christmas-events/{s}">Christmas events for kids in {n}</a></li>' for n, s in CITIES) + '<li><a href="/christmas-events/christmas-in-germany-with-kids">Christmas events for kids in Germany</a></li></ul>'
    h = re.sub(r'(<h2 id="more-cities">)[^<]*(</h2>)\s*<ul class="rtt-other-countries">[\s\S]*?</ul>', lambda m: m.group(1) + 'More Christmas events for kids in Germany' + m.group(2) + ul, h, count=1)
    # 5. nearby cities block (French cities) out
    h = re.sub(r'<h2[^>]*>Christmas events for kids in nearby cities</h2>[\s\S]*?</ul>', '', h)
else:
    h = open('/home/claude/weihnachten-mit-kindern-frankfurt/origin.html', encoding='utf-8').read()
    NEWC = json.load(open(F + 'de_cards_new.json'))
    EVSRC = {o['slug']: F + f'deb2/out/{o["slug"]}/page.html' for o in NEWC}
    DEC = json.load(open('/home/claude/weihnachten-mit-kindern-frankfurt/de_cards_full.json'))
    drop_ids = [o['id'] for o in DEC if o['slug'] in DROP]
    for cid in drop_ids:
        i = h.find(f'id="{cid}"'); need(i > 0, 'drop ' + cid); i = h.rfind('<section', 0, i); j = sect_end(h, i)
        h = h[:i] + h[j:]
        h = re.sub(r'<li>(?:(?!</li>).)*?#' + re.escape(cid) + r'"(?:(?!</li>).)*?</li>', '', h, flags=re.S)
        h = re.sub(r'<a href="#' + re.escape(cid) + r'"[^>]*>[^<]*</a>', '', h)
    log.append(f'dropped {len(drop_ids)}')
    m = re.search(r'<p class="rtt-post__lede"[^>]*>[\s\S]*?</p>', h); need(m, 'lede')
    h = h[:m.start()] + S['lede'] + CSS + S['how'] + h[m.end():]
    h = re.sub(r'<p class="rtt-vf__d">[\s\S]*?</p>', '', h)
    i = h.find('<h2 id="bring-it-home">')
    if i > 0:
        j = h.find('<h2 id="faq">', i); h = h[:i] + h[j:]
    i = h.find('<h2 id="faq">'); need(i > 0, 'faq'); i2 = h.find('<div class="rtt-post__faq"', i); j = cut_tag(h, i2, 'div')
    h = h[:i] + h[j:]
    i = h.find('<div class="rtt-soon">')
    if i > 0: j = cut_tag(h, i, 'div'); h = h[:i] + S['hist'] + h[j:]
    else:
        i = h.find('<h2 id="more-cities">'); h = h[:i] + S['hist'] + h[i:]
# days + trains (EN before the finder, DE after the highlights)
if L == 'de':
    i = h.find('<nav id="rtt-big"'); need(i > 0, 'rtt-big'); j = cut_tag(h, i, 'nav')
else:
    j = h.find('<div class="rtt-xf" id="find"'); need(j > 0, 'find')
h = h[:j] + S['days'] + S['trains'] + h[j:]
h, k = re.subn(r'<aside class="rtt-host[\s\S]*?</aside>', '', h); log.append(f'host {k}')
i = h.find('<h2 id="more-cities">'); need(i > 0, 'more-cities')
h = h[:i] + S['break'] + S['calm'] + h[i:]
# new cards in date order
if L == 'en':
    fr = sorted([o for o in NEWC if re.search(r'\bfree\b', re.search(r'data-xf-fl="([^"]*)"', o['html']).group(1))], key=lambda o: first_date(o['html']))
    pd = sorted([o for o in NEWC if o not in fr], key=lambda o: first_date(o['html']))
    h = h.replace('<!--RTT-FREE-->', '\n\n'.join(o['html'] for o in fr)).replace('<!--RTT-PAID-->', '\n\n'.join(o['html'] for o in pd))
    need('<!--RTT-' not in h, 'markers')
    h = re.sub(r'(<h2 id="town-paris" class="[^"]*" data-n=")\d+', lambda m: m.group(1) + str(len(fr)), h)
    h = re.sub(r'(<h2 id="town-paid-events" class="[^"]*" data-n=")\d+', lambda m: m.group(1) + str(len(pd)), h)
else:
    for o in NEWC:
        card = o['html']; need(f'id="{o["cid"]}"' not in h, 'dup ' + o['cid']); d0 = first_date(card)
        at = -1; last = -1
        for mm in re.finditer(r'<section class="rtt-pe-ride[^"]*" id="([^"]+)"[^>]*>', h):
            last = mm.start()
            if first_date(mm.group(0)) > d0: at = mm.start(); break
        if at < 0: at = sect_end(h, last)
        h = h[:at] + '\n\n' + card + '\n\n' + h[at:]
# paths
if L == 'de':
    h = re.sub(re.escape(DE_OLD) + r'(?![a-z0-9/-])', DE_PATH, h)
n1 = len(re.findall(r'<section class="rtt-pe-ride', h))
allcards = [h[m.start():sect_end(h, m.start())] for m in re.finditer(r'<section class="rtt-pe-ride', h)]
# finder: totals, kind chips, towns
h = re.sub(r'data-xf-total="\d+"', f'data-xf-total="{n1}"', h)
tys = [re.search(r'data-xf-ty="([^"]*)"', c).group(1).split() for c in allcards]
def chip(m):
    t = m.group(1)
    n = n1 if t == '' else sum(1 for x in tys if t in x)
    return m.group(0)[:m.group(0).rfind('<b>') + 3] + str(n)
h = re.sub(r'<button type="button" class="rtt-xf__chip" data-xf-type="([^"]*)"[^>]*><span>[^<]*</span><b>\d+', chip, h)
h = re.sub(r'<button type="button" class="rtt-xf__chip" data-xf-type="([a-z]+)"[^>]*><span>[^<]*</span><b>0</b></button>', '', h)
h = re.sub(r'(<select data-xf-town>)[\s\S]*?(</select>)', lambda m: m.group(1) + ('<option value="">All towns</option>' if L == 'en' else '<option value="">Alle Orte</option>') + '<option value="Frankfurt">Frankfurt</option>' + m.group(2), h)
h = re.sub(r'(data-xf-count>)[^<]*', lambda m: m.group(1) + (f'All {n1} events' if L == 'en' else f'Alle {n1} Termine'), h)
# unlock teaser: first three date tiles, counts
tiles = ''.join(f'<div class="rtt-ul__g" style="--g:{i}">' + re.search(r'<div class="rtt-xt" aria-hidden="true">[\s\S]*?</div>', c).group(0) + '<div class="rtt-ul__gt"><span></span><span></span><span></span></div></div>' for i, c in enumerate(sorted(allcards, key=first_date)[:3]))
h = re.sub(r'(<div class="rtt-ul__stack" aria-hidden="true">)(?:<div class="rtt-ul__g"[\s\S]*?<div class="rtt-ul__gt"><span></span><span></span><span></span></div></div>){1,3}', lambda m: m.group(1) + tiles, h)
h = re.sub(r'(<span class="rtt-ul__more" data-ul-more>\+)\d+', lambda m: m.group(1) + str(max(0, n1 - 3)), h)
h = re.sub(r'(&quot;t&quot;: )\d+', lambda m: m.group(1) + str(n1), h)
h = re.sub(r'(<b data-ul-count>)\d+', lambda m: m.group(1) + str(max(0, n1 - 3)), h)
h = re.sub(r'(data-ul-count>)\d+', lambda m: m.group(1) + str(max(0, n1 - 3)), h)
# TLDR
free_n = sum(1 for c in allcards if re.search(r'\bfree\b', re.search(r'data-xf-fl="([^"]*)"', c).group(1)))
nik = [c for c in allcards if 'santa' in re.search(r'data-xf-ty="([^"]*)"', c).group(1).split()]
nm = lambda c: H.unescape(re.sub(r'<[^>]+>', '', re.search(r'<a class="rtt-evp-h"[^>]*>([\s\S]*?)</a>', c).group(1)))
if L == 'en':
    tl = (f'<div class="rtt-post__tldr"> <p class="rtt-post__tldr-k">What Rally found in Frankfurt</p> <ul><li><strong>{n1} Christmas events for kids</strong>, all in Frankfurt, checked on each organizer’s site</li>'
          f'<li><strong>Christmas market:</strong> November 23 to December 22, 2026, with a children’s market on the Mainkai</li>'
          f'<li><strong>Meet St. Nicholas:</strong> ' + ' and '.join(H.escape(nm(c)) for c in nik[:2]) + '</li>'
          f'<li><strong>School break in Hesse:</strong> December 23, 2026 to January 12, 2027</li></ul> </div>')
else:
    tl = (f'<div class="rtt-post__tldr"> <p class="rtt-post__tldr-k">Das hat Rally in Frankfurt gefunden</p> <ul><li><strong>{n1} Weihnachtsangebote für Kinder</strong>, alle in Frankfurt, jeweils beim Veranstalter geprüft</li>'
          f'<li><strong>Weihnachtsmarkt:</strong> 23. November bis 22. Dezember 2026, mit Kinder-Weihnachtsmarkt am Mainkai</li>'
          f'<li><strong>Nikolaus:</strong> ' + ' und '.join(H.escape(nm(c)) for c in nik[:2]) + '</li>'
          f'<li><strong>Weihnachtsferien in Hessen:</strong> 23. Dezember 2026 bis 12. Januar 2027</li></ul> </div>')
h, k = re.subn(r'<div class="rtt-post__tldr">[\s\S]*?</ul>\s*</div>', lambda _: tl, h, count=1); need(k, 'tldr')
# EN: the rest of the Paris template words
if L == 'en':
    for a, b in [('/christmas-events/christmas-in-paris-with-kids', EN_PATH), ('/christmas-events/christmas-in-france-with-kids', '/christmas-events/christmas-in-germany-with-kids'),
                 ('/noel-avec-les-enfants/paris', DE_PATH), ('/christmas-events/noel-avec-les-enfants-paris', DE_PATH),
                 ('data-ke-country="FR"', 'data-ke-country="DE"'), ('amazon.fr', 'amazon.de'), ('Amazon.fr', 'Amazon.de'), ('id="town-paris"', 'id="town-frankfurt"'), ('href="#town-paris"', 'href="#town-frankfurt"'),
                 ('rtt-post-christmas-events-christmas-in-paris-with-kids', 'rtt-post-germany-events-frankfurt')]:
        h = h.replace(a, b)
    vis_parts = re.split(r'(<script[\s\S]*?</script>|data-cal="[^"]*")', h)
    for i, p in enumerate(vis_parts):
        if p.startswith('<script type="application/ld') or p.startswith('data-cal'): continue
        if i % 2 == 0 or p.startswith('<script'):
            p = p.replace('Paris', 'Frankfurt').replace('France', 'Germany').replace('French', 'German')
            vis_parts[i] = p
    h = ''.join(vis_parts)
# town subheads of towns that no longer have cards, chips with icons, stale copy
h = re.sub(r'<p class="rtt-fp__town"[^>]*>(?!Christmas events for kids in Frankfurt|Weihnachten mit Kindern in Frankfurt)[^<]*</p>\s*', '', h)
h = re.sub(r'(<button type="button" class="rtt-xf__chip" data-xf-type="([^"]*)"[^>]*>(?:<svg[\s\S]*?</svg>)?<span>[^<]*</span><b>)\d+', lambda m: m.group(1) + str(n1 if m.group(2) == '' else sum(1 for x in tys if m.group(2) in x)), h)
h = re.sub(r'<button type="button" class="rtt-xf__chip" data-xf-type="[a-z]+"[^>]*>(?:<svg[\s\S]*?</svg>)?<span>[^<]*</span><b>0</b></button>', '', h)
h = re.sub(r'<p class="rtt-vf__d">[\s\S]*?</p>', '', h)
if L == 'en':
    h = h.replace('Below is every event we could confirm, grouped by town, with', 'Below is every event we could confirm, with')
    h = h.replace('a Frankfurt pastry chef made them', 'a Paris pastry chef made them')
else:
    nb = len(re.findall(r'<li><a href="#ev-', h[h.find('<nav id="rtt-big"'):h.find('</nav>', h.find('<nav id="rtt-big"'))]))
    h = h.replace('Diese 12 Highlights', f'Diese {nb} Highlights').replace('Alle 12 Tipps', f'Alle {nb} Tipps').replace('findet ihr 25 geprüfte Veranstaltungen', f'findet ihr {n1} geprüfte Veranstaltungen')
# JSON-LD
def ev_node(o):
    t = open(EVSRC[o['slug']], encoding='utf-8').read(); ev = None
    for b in re.findall(r'<script[^>]*ld\+json[^>]*>([\s\S]*?)</script>', t):
        try: jj = json.loads(b)
        except Exception: continue
        for x in (jj.get('@graph', [jj]) if isinstance(jj, dict) else jj):
            if isinstance(x, dict) and x.get('@type') == 'Event': ev = x
    need(ev, 'ev ' + o['slug'])
    n = dict(ev); n['@id'] = PAGE + '#event-' + o['cid'][3:]
    n['url'] = SITE + '/christmas-events/' + o['slug']; n['mainEntityOfPage'] = n['url']
    if isinstance(n.get('location'), list) and n['location']: n['location'] = n['location'][0]
    d = cal(o['html'])['d']; n['startDate'] = d[0][0] + (f'T{d[0][1]}:00+01:00' if d[0][1] else ''); n['endDate'] = max((x[3] or x[0]) for x in d)
    n.pop('typicalAgeRange', None)
    return n
newld = [ev_node(o) for o in NEWC]
TODAY = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=1)).strftime('%Y-%m-%dT%H:%M:00+01:00')
keep_ids = {PAGE + '#event-' + re.search(r'id="([^"]+)"', c).group(1)[3:] for c in allcards}
def ld_fix(body):
    j = json.loads(body); g = j['@graph']
    if L == 'en':
        g[:] = [x for x in g if x.get('@type') != 'Event']
    else:
        g[:] = [x for x in g if x.get('@type') != 'Event' or x.get('@id', '').replace(SITE + DE_OLD, PAGE) in keep_ids]
        for x in g:
            if x.get('@type') == 'Event': x['@id'] = x['@id'].replace(SITE + DE_OLD, PAGE)
    for n in newld: g.append(n)
    evs = [x for x in g if x.get('@type') == 'Event']
    for x in g:
        t = x.get('@type')
        if x.get('@id', '').endswith('#events') and isinstance(x.get('itemListElement'), list):
            x['itemListElement'] = [{'@type': 'ListItem', 'position': k + 1, 'item': {'@id': e['@id']}, 'url': e.get('url')} for k, e in enumerate(evs)]
            x['numberOfItems'] = len(evs)
            if L == 'en': x['name'] = 'Christmas events for kids in Frankfurt, 2026'
        if t == 'FAQPage': x['mainEntity'] = S['histfaq_ld']
        if t == 'BlogPosting':
            x['datePublished'] = TODAY; x['dateModified'] = TODAY
            if L == 'en':
                x['headline'] = 'Christmas Events in Frankfurt for Kids, Families and Couples (2026)'; x['inLanguage'] = 'en'
                x['description'] = 'Every 2026 Christmas event for kids in Frankfurt, checked with each organizer: the Römerberg Christmas market, the children’s market and Christmas boat, St. Nicholas, Christmas trains, circuses and the Palmengarten Winter Lights.'
            else:
                x['headline'] = 'Weihnachten 2026 in Frankfurt: mit Kindern, als Familie oder zu zweit'
                x['description'] = 'Alle Weihnachtstermine 2026 für Kinder in Frankfurt, beim Veranstalter geprüft: Weihnachtsmarkt am Römerberg, Kinder-Weihnachtsmarkt und Weihnachtsschiff, Nikolaus, Weihnachtszüge, Zirkus und die Winterlichter im Palmengarten.'
            for k in ('url', 'mainEntityOfPage'):
                if isinstance(x.get(k), str): x[k] = PAGE
                elif isinstance(x.get(k), dict): x[k]['@id'] = PAGE
        if t == 'BreadcrumbList':
            if L == 'en':
                x['itemListElement'] = [{'@type': 'ListItem', 'position': 1, 'name': 'Christmas Events for Kids', 'item': SITE + '/christmas-events-for-kids'},
                                        {'@type': 'ListItem', 'position': 2, 'name': 'Christmas Events for Kids in Germany', 'item': SITE + '/christmas-events/christmas-in-germany-with-kids'},
                                        {'@type': 'ListItem', 'position': 3, 'name': 'Frankfurt', 'item': PAGE}]
            else:
                for li in x['itemListElement']:
                    if isinstance(li.get('item'), str): li['item'] = li['item'].replace(SITE + DE_OLD, PAGE)
        for k, v in list(x.items()):
            if isinstance(v, str) and L == 'en' and k not in ('author', 'name'):
                x[k] = v.replace(SITE + '/christmas-events/christmas-in-paris-with-kids', PAGE)
    s = json.dumps(j, ensure_ascii=False, separators=(',', ':'))
    s = s.replace(SITE + '/christmas-events/christmas-in-paris-with-kids', PAGE).replace(SITE + DE_OLD, PAGE)
    return s.replace('<', '\\u003c')
done = [0]
def rep(mm):
    if done[0] or '"BlogPosting"' not in mm.group(2): return mm.group(0)
    done[0] = 1; return mm.group(1) + ld_fix(mm.group(2)) + mm.group(3)
h = re.sub(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)', rep, h)
need(done[0], 'main LD')
h = h + S['src'] + S['planld']
for b in re.findall(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', h): json.loads(b)
dang = sorted(a for a in set(re.findall(r'href="#(ev-[^"]+)"', h)) if f'id="{a}"' not in h)
open(OUTF, 'w', encoding='utf-8').write(h)
print(L, 'ok', len(h), 'cards', n1, '; '.join(log), 'dangling', dang)
