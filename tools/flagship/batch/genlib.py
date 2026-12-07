"""genlib: shared helpers and the shared tail for flagship city generators (built from knoxville-tn/gen.py, Dec 4 2026).
A city file sets D, PAGE, CITY, C, BY, NEW, S, QA, SRC, FIX, TRIPS, LISTS, towns, hist, EXTRA_SLUGS then calls finish(globals())."""
import json, html, re, urllib.parse, datetime, glob
H = '/home/claude/hou/'
SVG = '<svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'
esc = lambda s: html.escape(s, quote=False)
CITY = None; BY = None
def setup(city, by):
    global CITY, BY
    CITY = city; BY = by
TPL = open(H + 'tpl_card_hou.html', encoding='utf-8').read()
SV = re.findall(r'<svg[\s\S]*?</svg>', TPL)
ICON = {'When': SV[0], 'Where': SV[1], 'Cost': SV[2]}
MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

def a(s): return html.escape(s, quote=True)

def card_html(e, ages_svg):
    cid = e['id']; key = cid[3:]
    mq = 'https://www.google.com/maps/search/?api=1&query=' + urllib.parse.quote(e['l'])
    cal = {'n': e['n'], 'l': e['l'], 'u': e['u'], 'm': mq, 'd': e['d']}
    calj = a(json.dumps(cal, ensure_ascii=False, separators=(',', ':')))
    d0 = e['d'][0]; y, m, dd = d0[0].split('-')
    end = max((x[3] or x[0]) for x in e['d'])
    sub = ''
    if end and end != d0[0]:
        ey, em, ed = end.split('-'); sub = f'<span class="rtt-xt__s">to {MON[int(em)-1]} {int(ed)}</span>'
    maplink = f'<a class="rtt-map" href="{a(mq)}" target="_blank" rel="noopener" data-map data-ke-skip data-map-n="{a(e["n"])}">{esc(e["l"])}<span class="rtt-map__sr"> (opens in maps)</span></a>'
    li = lambda k, v, ic: f'<li><span class="rtt-xc__i" title="{k}">{ic}</span><span class="rtt-xc__sr">{k}: </span><span class="rtt-xc__v">{v}</span></li>'
    facts = li('When', esc(e['when']), ICON['When']) + li('Where', maplink, ICON['Where']) + li('Cost', esc(e['cost']), ICON['Cost']) + li('Ages', esc(e['ages']), ages_svg)
    cy, cm, cd = e['checked'].split('-')
    body = ''.join(f'<p>{esc(p)}</p>' for p in e['body'])
    tipx = (f'<details class="rtt-xd rtt-xd--tip"><summary><span class="rtt-xd__sp" aria-hidden="true">&#10022;</span><span>Expand to see the parent tip</span><span class="rtt-xd__sp rtt-xd__sp--2" aria-hidden="true">&#10022;</span></summary><div class="rtt-xd__b">'
            f'{body}<p class="rtt-ev__tip"><b>Parent tip:</b> {esc(e["tip"])}</p><dl><dt>Host</dt><dd><a href="{a(e["hosturl"])}" target="_blank" rel="noopener">{esc(e["host"])}<span class="rtt-sr"> (opens in a new tab)</span></a></dd>'
            f'<dt>Address</dt><dd>{maplink}</dd><dt>Sign-up</dt><dd>{esc(e["signup"])}</dd><dt>Confirmed</dt><dd>On the host&rsquo;s page, checked <time datetime="{e["checked"]}">{MONL[int(cm)-1]} {int(cd)}, {cy}</time></dd></dl></div></details>')
    tail = TPL[TPL.find('<a class="rtt-pe-ride__book"'):]
    old = 'houston-uptown-houston-holiday-lights-on-post-oak-boulevard'
    tail = (tail.replace('uptown-houston-holiday-lights-on-post-oak-boulevard-tx', e['slug']).replace(old, key)
                .replace('Uptown Houston Holiday Lights on Post Oak Boulevard', a(e['n'])).replace('Houston', CITY))
    assert 'houston' not in tail.lower() and 'Post Oak' not in tail
    freetag = '<span class="rtt-pe-tag">Free</span>' if 'free' in e['fl'].split() else ''
    return (f'<section class="rtt-pe-ride" id="{cid}" aria-labelledby="{cid}-h" data-xf-ty="{e["ty"]}" data-xf-fl="{e["fl"]}" data-xf-town="{a(e["town"])}" data-cal="{calj}">\n'
            f'  <div class="rtt-xh"><div class="rtt-xt" aria-hidden="true"><span class="rtt-xt__m">{MON[int(m)-1]}</span><span class="rtt-xt__d">{int(dd)}</span>{sub}</div><div><p class="rtt-pe-ride__op"><span class="rtt-pe-tag rtt-pe-tag--lic">{esc(e["tag"])}</span>{freetag}</p>\n'
            f'  <h3 id="{cid}-h"><a class="rtt-evp-h" href="/christmas-events/{e["slug"]}" data-rtt-evp="{e["slug"]}">{esc(e["n"])}</a></h3></div></div>\n'
            f'  <ul class="rtt-xc" role="list">{facts}</ul>\n  {tipx}\n  {tail}')


def card(cid, text):
    assert cid in BY, cid
    return f'<a href="#{cid}" data-card="">{esc(text)}</a>'
def evp(cid, text):
    return f'<a href="/christmas-events/{BY[cid]["slug"]}">{esc(text)}</a>'
def stop(t, title_html, p):
    return f'<li><span class="rtt-pl__t">{t}</span><div><b>{title_html}</b><p>{esc(p)}</p></div></li>'
def gli(cid, label, span):
    return f'<li>{card(cid, label)} <span>{esc(span)}</span></li>'
def pli(label, span):
    return f'<li><b>{esc(label)}</b> <span>{esc(span)}</span></li>'
def tli(t, href, title, where, p):
    if href.startswith('ev-'):   # a card id: link its own event page (Dec 6 2026 fix: ids were 404s)
        href = '/christmas-events/' + BY[href]['slug']
    ext = ' target="_blank" rel="noopener"' if href.startswith('http') else ''
    return f'<li><span class="rtt-pl__t">{t}</span><div><b><a href="{href}"{ext}>{esc(title)}</a></b><span class="rtt-tr__w">{esc(where)}</span><p>{esc(p)}</p></div></li>'
def qa_html(x):
    q, a_ = x[0], x[1]; extra = (' ' + x[2]) if len(x) > 2 else ''
    return f'<details><summary>{esc(q)}</summary><p>{esc(a_)}{extra}</p></details>'

def finish(g):
    D, PAGE, CITY, C, BY, NEW, S, QA, SRC, FIX, TRIPS, LISTS, towns, hist, EXTRA_SLUGS = (g[k] for k in ('D','PAGE','CITY','C','BY','NEW','S','QA','SRC','FIX','TRIPS','LISTS','towns','hist','EXTRA_SLUGS'))
    # ---------------- shared tail: FAQ wrap, sources, new cards, LD, checks ----------------
    faqhtml = ''.join(qa_html(x) for x in QA)
    histfaq = (f'<h2 id="history-faq">Questions about Christmas in {CITY}</h2><details class="rtt-faqbox" data-open-ad><summary><span class="rtt-faqbox__q">Looking for an answer?</span>'
               f'<span class="rtt-faqbox__n">{len(QA)} questions</span><span class="rtt-faqbox__go">{SVG}</span></summary><div class="rtt-post__faq">{faqhtml}</div></details>')
    S['hist'] = hist + histfaq + '</section>'
    S['histfaq_ld'] = [{"@type": "Question", "name": x[0], "acceptedAnswer": {"@type": "Answer", "text": x[1]}} for x in QA]
    links = ', '.join(f'<a href="/christmas-events/{s}">{esc(n)}</a>' for s, n in sorted(towns.items(), key=lambda kv: kv[1]))
    S['near_links'] = f'<p class="rb-n"><b>More {CITY} area towns:</b> {links}</p>'
    S['src'] = ('<details class="rtt-src" style="margin:32px 0 12px;padding:10px 0 0;border-top:1px solid #ece6dc;color:#7a6f63"><summary style="cursor:pointer;font-size:13px;font-weight:600;color:#7a6f63;list-style-position:inside">Sources</summary><ol style="margin:8px 0 0 18px;padding:0;font-size:13px;line-height:1.55;color:#7a6f63">'
                + ''.join(f'<li><a href="{a(u)}" target="_blank" rel="noopener" style="color:#7a6f63">{esc(t)}</a>, {esc(o)}</li>' for u, t, o in SRC) + '</ol></details>')
    orig = open(D + 'origin.html', encoding='utf-8').read()
    m = re.search(r'<span class="rtt-xc__i" title="Ages">(<svg[\s\S]*?</svg>)</span>', orig)
    ages_svg = m.group(1) if m else ICON['Cost']
    NEW.sort(key=lambda e: e['d'][0][0])
    S['newcards'] = {e['id']: card_html(e, ages_svg) for e in NEW}
    S['newcards_first'] = {e['id']: e['d'][0][0] for e in NEW}
    S['newcards_meta'] = {e['id']: {'slug': e['slug'], 'town': e['town'], 'n': e['n']} for e in NEW}
    S['fix_offers'] = FIX

    def eid(cid): return PAGE + '#event-' + cid[3:]
    def il(ids, name=None, lid=None):
        d = {"@type": "ItemList"}
        if lid: d["@id"] = PAGE + '#' + lid
        if name: d["name"] = name
        d["numberOfItems"] = len(ids)
        d["itemListElement"] = [{"@type": "ListItem", "position": i + 1, "item": {"@id": eid(c)}} for i, c in enumerate(ids)]
        return d
    def trip(k, name, desc, who, ids):
        return {"@type": "TouristTrip", "@id": PAGE + '#trip-' + k, "name": name, "description": desc, "touristType": who, "itinerary": il(ids)}
    G = [trip(*t) for t in TRIPS] + [il(ids, name, lid) for ids, name, lid in LISTS]
    S['planld'] = '<script type="application/ld+json" id="rtt-plan-ld">' + json.dumps({"@context": "https://schema.org", "@graph": G}, ensure_ascii=False) + '</script>'
    assert '<' not in json.dumps({"@graph": G}, ensure_ascii=False)
    assert '<' not in json.dumps(S['histfaq_ld'], ensure_ascii=False)
    json.dump(S, open(D + 'sections.json', 'w'), ensure_ascii=False)
    for k, v in S.items(): print(k, len(v))

    # ---------- checks ----------
    ids = {c['id'] for c in C} | {e['id'] for e in NEW}
    slugs = {c['slug'] for c in C} | {e['slug'] for e in NEW} | set(towns) | EXTRA_SLUGS
    allh = json.dumps({k: v for k, v in S.items() if k != 'fix_offers'}, ensure_ascii=False)
    bad = [h for h in re.findall(r'href=\\?"#(ev-[^"\\]+)', allh) if h not in ids]
    assert not bad, bad
    badslug = [s for s in re.findall(r'/christmas-events/([a-z0-9-]+)', allh) if s not in slugs]
    assert not badslug, badslug
    for blk in re.findall(r'<script[^>]*ld\+json[^>]*>([\s\S]*?)</script>', S['planld']):
        assert '<' not in blk; json.loads(blk)
    prose = re.sub(r'<svg[\s\S]*?</svg>', '', ''.join(v for k, v in S.items() if isinstance(v, str) and k != 'planld') + ' '.join(g.get('name', '') + ' ' + g.get('description', '') for g in G) + json.dumps(S['histfaq_ld'], ensure_ascii=False))
    for e in NEW: prose += ' '.join(e['body']) + e['tip'] + e['when'] + e['cost'] + e['n']
    for fx in FIX.values(): prose += ' ' + fx.get('cost', '') + ' ' + fx.get('when', '')
    text = re.sub(r'<[^>]+>', ' ', prose)
    text = re.sub(r'https?://\S+', ' ', text)
    for w in ['magical', 'magic', 'unforgettable', 'in the heart of', 'for the whole family', 'something for everyone', 'nestled', 'boasts', 'whimsical', 'must-see', 'bustling', 'vibrant', 'delve', 'memories that last', '!', '—', '–', ' - ', "don't miss", 'don’t miss']:
        tl = text.lower()
        hit = re.search(r'\bmagic(?! house)', tl) if w == 'magic' else ((w in tl) if (w.isalpha() or ' ' in w or '-' in w) else (w in text))
        assert not hit, (w, tl[max(0, tl.find(w) - 80):tl.find(w) + 80])
    NEWBY = {e['id']: e for e in NEW}
    def last(cid):
        d = NEWBY[cid]['d'] if cid in NEWBY else BY[cid]['d']
        if cid in FIX and 'd' in FIX[cid]: d = FIX[cid]['d']
        return max((x[3] or x[0]) for x in d)
    for k in ('lede', 'how', 'trains'):
        for s in re.findall(r'/christmas-events/([a-z0-9-]+)', S[k]):
            cid = next((c['id'] for c in list(C) + NEW if c['slug'] == s), None)
            if cid: assert last(cid) >= '2026-12-04', (k, cid)
    for k in ('days', 'break', 'calm', 'trains'):
        for h in re.findall(r'href="#(ev-[^"]+)"', S[k]):
            assert last(h) >= '2026-12-04', (k, h)
    for g in G:
        items = g.get('itinerary', g).get('itemListElement')
        for it in items: assert it['item']['@id'].split('#event-')[1] in {i[3:] for i in ids}
    print('checks ok; FAQ', len(QA), 'sources', len(SRC), 'new cards', len(NEW), 'near towns', len(towns))
    MN = {m: i + 1 for i, m in enumerate(MONL)}
    DN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    for dname, mon, day in re.findall(r'\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),? (January|February|March|November|December) (\d{1,2})\b', text):
        y = 2027 if MN[mon] <= 3 else 2026
        assert DN[datetime.date(y, MN[mon], int(day)).weekday()] == dname, (dname, mon, day)
    for dname, day in re.findall(r'\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday) the (\d{1,2})(?:st|nd|rd|th)\b', text):
        assert DN[datetime.date(2026, 12, int(day)).weekday()] == dname, (dname, day)
    assert not re.search(r'\$(?!\d)', text), 'dollar sign without digits'
    FAB = re.compile(r"\b(we|our (?:kids|family|girls|boys)|Kelsey|Matt)\b[^.]{0,40}\b(went|visited|attended|saw|rode|skated|watched|loved it|took (?:the|our)|stood|walked)\b|\blast (?:year|December|Christmas) we\b|\bwhen we (?:went|visited|lived)\b", re.I)
    for k in ('lede', 'how', 'days', 'trains', 'break', 'calm', 'hist'):
        t = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', S[k])))
        for mm in FAB.finditer(t): print('FAB?', k, mm.group(0))
    print('weekday/dollar checks ok')
    import glob
    def words(s):
        s = re.sub(r'<svg[\s\S]*?</svg>|<script[\s\S]*?</script>', ' ', s)
        s = html.unescape(re.sub(r'<[^>]+>', ' ', s)).lower()
        return re.findall(r"[a-z0-9’']+", s)
    def grams(s, n=8):
        w = words(s); return {' '.join(w[i:i + n]) for i in range(len(w) - n + 1)}
    others = set()
    for f in glob.glob('/home/claude/*/sections*.json') + glob.glob('/home/claude/*/*_sections.json'):
        if f.startswith(D): continue
        try: o = json.load(open(f))
        except Exception: continue
        for k in ('lede', 'how', 'days', 'trains', 'break', 'calm', 'hist'):
            if isinstance(o.get(k), str): others |= grams(o[k])
    OVER = {}
    for k in ('lede', 'how', 'days', 'trains', 'break', 'calm', 'hist'):
        g = grams(S[k]); sh = g & others
        OVER[k] = (round(100 * len(sh) / max(1, len(g)), 1), sorted(sh))
        print('8-gram overlap', k, OVER[k][0], '%')
    json.dump({k: v[1] for k, v in OVER.items()}, open(D + 'overlap.json', 'w'), indent=1)
    return S

def old_sources(D, n=12):
    """(url, title, publisher) from the old page's history source list"""
    o = open(D + 'origin.html', encoding='utf-8').read()
    ii = [m.start() for m in re.finditer(r'story of Christmas in', o)]
    seg = o[ii[-1]:ii[-1] + 90000] if ii else ''
    out = []
    for u, t in re.findall(r'<a href="(https?://[^"]+)"[^>]*>([\s\S]*?)</a>', seg):
        if 'rallytakesthetrain' in u or any(u == x[0] for x in out): continue
        t = html.unescape(re.sub(r'<[^>]+>', '', t)).strip()
        dom = re.sub(r'^https?://(www\.)?', '', u).split('/')[0]
        if not t or t.startswith('http') or len(t) < 6 or re.search(r'magic|unforgettable|must-see', t, re.I): t = dom
        t = re.sub(r'\s*[—–]\s*|\s+-\s+', ', ', t).replace('!', '')
        out.append((u, t[:120], dom))
    return out[:n]
