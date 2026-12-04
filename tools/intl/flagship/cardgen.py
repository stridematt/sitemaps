"""Card HTML for the Paris flagships, built from each page's own live card markup."""
import re, json, html, urllib.parse, datetime
E = lambda s: html.escape(str(s), quote=True)
EN_H = open('/home/claude/christmas-in-paris-with-kids/origin.html', encoding='utf-8').read()
FR_H = open('/home/claude/noel-avec-les-enfants-paris/origin.html', encoding='utf-8').read()
def _card(h, cid):
    i = h.find(f'id="{cid}"'); i = h.rfind('<section', 0, i); return h[i:h.find('</section>', i) + 10]
ENT = _card(EN_H, 'ev-paris-musical-show-for-young-audiences')
FRT = _card(FR_H, 'ev-paris-marche-de-noel-des-canaux')
def svgs(t): return re.findall(r'<svg[\s\S]*?</svg>', t)
ENS = svgs(ENT); FRS = svgs(FRT)
MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
MONL = ['January','February','March','April','May','June','July','August','September','October','November','December']
DAY = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
FMON = ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.']
FMONL = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre']
FDAY = ['lun.','mar.','mer.','jeu.','ven.','sam.','dim.']
def D(s): return datetime.date.fromisoformat(s)

def maps(l): return 'https://www.google.com/maps/search/?api=1&query=' + urllib.parse.quote(l + ', France')

def badge(d, fr=False):
    s = D(d[0][0]); end = max((x[3] or x[0]) for x in d)
    if fr:
        m, dd = FMON[s.month-1], str(s.day)
        sub = (f'au {D(end).day} {FMON[D(end).month-1]}' if end != d[0][0] else FDAY[s.weekday()])
    else:
        m, dd = MON[s.month-1], str(s.day)
        sub = (f'to {MON[D(end).month-1]} {D(end).day}' if end != d[0][0] else DAY[s.weekday()])
    return m, dd, sub

def en_card(cid, slug, e, ty, fl, town, l, u, d):
    """e: dict(n, tag, when, cost, ages, paras, tip, host, signup, checked)"""
    key = cid[3:]; mq = maps(l); free = 'free' in fl.split()
    cal = {'n': e['n'], 'l': l, 'u': u, 'm': mq, 'd': d}
    calj = E(json.dumps(cal, ensure_ascii=False, separators=(',', ':')))
    m, dd, sub = badge(d)
    mapa = f'<a class="rtt-map" href="{E(mq)}" target="_blank" rel="noopener" data-map data-ke-skip data-map-n="{E(e["n"])}">{E(l)}<span class="rtt-map__sr"> (opens in maps)</span></a>'
    li = lambda k, v, ic: f'<li><span class="rtt-xc__i" title="{k}">{ic}</span><span class="rtt-xc__sr">{k}: </span><span class="rtt-xc__v">{v}</span></li>'
    facts = li('When', E(e['when']), ENS[0]) + li('Where', mapa, ENS[1]) + li('Cost', E(e['cost']), ENS[2]) + li('Ages', E(e['ages']), ENS[3])
    ck = D(e['checked'])
    body = ''.join(f'<p>{E(p)}</p>' for p in e['paras'])
    dl = (f'<dl><dt>Host</dt><dd><a href="{E(u)}" target="_blank" rel="noopener">{E(e["host"])}<span class="rtt-sr"> (opens in a new tab)</span></a></dd>'
          f'<dt>Where</dt><dd>{mapa}</dd><dt>Registration</dt><dd>{E(e["signup"])}</dd>'
          f'<dt>Confirmed</dt><dd>On the host&rsquo;s page, checked <time datetime="{e["checked"]}">{MONL[ck.month-1]} {ck.day}, {ck.year}</time></dd></dl>')
    tail = ENT[ENT.find('<a class="rtt-pe-ride__book"'):]
    old_slug = 'musical-show-for-young-audiences-poupee-punk-noel-punk-doll-christmas-paris-fr'
    oldn = E('Musical Show for Young Audiences: “Poupée punk Noël” (Punk Doll Christmas)')
    tail = tail.replace(old_slug, slug).replace('paris-musical-show-for-young-audiences', key).replace(oldn, E(e['n']))
    assert 'Poup' not in tail and 'musical-show-for' not in tail, tail[:300]
    freetag = '<span class="rtt-pe-tag">Free</span>' if free else ''
    return (f'<section class="rtt-pe-ride" id="{cid}" aria-labelledby="{cid}-h" data-xf-ty="{ty}" data-xf-fl="{fl}" data-xf-town="{E(town)}" data-cal="{calj}">\n'
            f'  <div class="rtt-xh"><div class="rtt-xt" aria-hidden="true"><span class="rtt-xt__m">{m}</span><span class="rtt-xt__d">{dd}</span><span class="rtt-xt__s">{sub}</span></div><div><p class="rtt-pe-ride__op"><span class="rtt-pe-tag rtt-pe-tag--lic">{E(e["tag"])}</span>{freetag}</p>\n'
            f'  <h3 id="{cid}-h"><a class="rtt-evp-h" href="/christmas-events/{slug}" data-rtt-evp="{slug}">{E(e["n"])}</a></h3></div></div>\n'
            f'  <ul class="rtt-xc" role="list">{facts}</ul>\n'
            f'  <details class="rtt-xd rtt-xd--tip"><summary><span class="rtt-xd__sp" aria-hidden="true">&#10022;</span><span>Expand to see the parent tip</span><span class="rtt-xd__sp rtt-xd__sp--2" aria-hidden="true">&#10022;</span></summary><div class="rtt-xd__b">{body}<p class="rtt-ev__tip"><b>Parent tip:</b> {E(e["tip"])}</p>{dl}</div></details>\n'
            f'  {tail}')

def fr_card(cid, slug, e, ty, fl, town, l, u, d, arr=None):
    key = cid[3:]; mq = maps(l); free = 'free' in fl.split()
    cal = {'n': e['n'], 'l': l, 'u': u, 'm': mq, 'd': d}
    calj = E(json.dumps(cal, ensure_ascii=False, separators=(',', ':')))
    m, dd, sub = badge(d, fr=True)
    mapa = f'<a class="rtt-map" href="{E(mq)}" target="_blank" rel="noopener" data-map data-ke-skip data-map-n="{E(e["n"])}">{E(l)}<span class="rtt-map__sr"> (s’ouvre dans votre application de plans)</span></a>'
    li = lambda k, v, ic: f'<li><span class="rtt-xc__i" title="{k}">{ic}</span><span class="rtt-xc__sr">{k} : </span><span class="rtt-xc__v">{v}</span></li>'
    facts = li('Quand', E(e['when']), FRS[0]) + li('Où', mapa, FRS[1]) + li('Prix', E(e['cost']), FRS[2]) + li('Âge', E(e['ages']), FRS[3])
    ck = D(e['checked'])
    body = ''.join(f'<p>{E(p)}</p>' for p in e['paras'])
    dl = (f'<dl><dt>Organisateur</dt><dd><a href="{E(u)}" target="_blank" rel="noopener">{E(e["host"])}<span class="rtt-sr"> (s&rsquo;ouvre dans un nouvel onglet)</span></a></dd>'
          f'<dt>Lieu</dt><dd>{mapa}</dd><dt>Inscription</dt><dd>{E(e["signup"])}</dd>'
          f'<dt>Date confirmée</dt><dd>Le <time datetime="{e["checked"]}">{ck.day} {FMONL[ck.month-1]} {ck.year}</time>, sur le site de l’organisateur</dd></dl>')
    tail = FRT[FRT.find('<a class="rtt-pe-ride__book"'):]
    tail = tail.replace('marche-de-noel-des-canaux-paris', slug).replace('paris-marche-de-noel-des-canaux', key).replace('Marché de Noël des Canaux', E(e['n']))
    assert 'Canaux' not in tail
    arrtag = ''; arrattr = ''
    if arr:
        lab = '1er' if arr == 1 else f'{arr}e'
        arrtag = f'<a class="rtt-pe-tag rtt-pe-tag--arr" href="/christmas-events/noel-avec-les-enfants-paris-{lab}" title="Noël avec les enfants dans le {lab}">Paris {lab}</a>'
        arrattr = f' data-arr="{arr}"'
    freetag = '<span class="rtt-pe-tag">Gratuit</span>' if free and False else ''
    return (f'<section class="rtt-pe-ride" id="{cid}" aria-labelledby="{cid}-h" data-xf-ty="{ty}" data-xf-fl="{fl}" data-xf-town="{E(town)}" data-cal="{calj}"{arrattr}>\n'
            f'  <div class="rtt-xh"><div class="rtt-xt" aria-hidden="true"><span class="rtt-xt__m">{m}</span><span class="rtt-xt__d">{dd}</span><span class="rtt-xt__s">{sub}</span></div><div><p class="rtt-pe-ride__op">{arrtag}<span class="rtt-pe-tag rtt-pe-tag--lic">{E(e["tag"])}</span>{freetag}</p>\n'
            f'  <h3 id="{cid}-h"><a class="rtt-evp-h" href="/christmas-events/{slug}" data-rtt-evp="{slug}">{E(e["n"])}</a></h3></div></div>\n'
            f'  <ul class="rtt-xc" role="list">{facts}</ul>\n'
            f'  <details class="rtt-xd rtt-xd--tip"><summary><span class="rtt-xd__sp" aria-hidden="true">&#10022;</span><span>Ouvrir pour lire le conseil aux parents</span><span class="rtt-xd__sp rtt-xd__sp--2" aria-hidden="true">&#10022;</span></summary><div class="rtt-xd__b">{body}<p class="rtt-ev__tip"><b>Conseil aux parents :</b> {E(e["tip"])}</p>{dl}</div></details>\n'
            f'  {tail}')
