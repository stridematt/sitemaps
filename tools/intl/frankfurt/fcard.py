"""Card HTML for the Frankfurt flagships: English cards from the Paris English card markup, German cards from the
Frankfurt German card markup (both live)."""
import re, json, html, urllib.parse, datetime, sys, unicodedata
sys.path.insert(0, '/home/claude/paris')
import cardgen as P
E = P.E
DE_H = open('/home/claude/weihnachten-mit-kindern-frankfurt/origin.html', encoding='utf-8').read()
DET = P._card(DE_H, 'ev-frankfurt-skyline-winterzauber')
DES = P.svgs(DET)
DMON = ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.']
DMONL = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
DDAY = ['Mo.', 'Di.', 'Mi.', 'Do.', 'Fr.', 'Sa.', 'So.']
D = P.D

def maps(l): return 'https://www.google.com/maps/search/?api=1&query=' + urllib.parse.quote(l + ', Germany')

def slugify(s):
    s = unicodedata.normalize('NFKD', s.replace('ß', 'ss').replace('ä', 'ae').replace('ö', 'oe').replace('ü', 'ue').replace('Ä', 'Ae').replace('Ö', 'Oe').replace('Ü', 'Ue')).encode('ascii', 'ignore').decode().lower().replace("'", '').replace('’', '').replace('&', 'and')
    return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', s)).strip('-')

def en_card(cid, slug, e, ty, fl, town, l, u, d):
    old = P.maps
    P.maps = maps
    try:
        h = P.en_card(cid, slug, e, ty, fl, town, l, u, d)
    finally:
        P.maps = old
    h = h.replace('New events in Paris every week', 'New events in Frankfurt every week').replace('new Christmas events in Paris every day', 'new Christmas events in Frankfurt every day')
    assert 'Paris' not in re.sub(r'data-cal="[^"]*"', '', h), cid
    return h

def badge_de(d):
    s = D(d[0][0]); end = max((x[3] or x[0]) for x in d)
    sub = (f'bis {D(end).day}. {DMON[D(end).month-1]}' if end != d[0][0] else DDAY[s.weekday()])
    return DMON[s.month-1], str(s.day), sub

def de_card(cid, slug, e, ty, fl, town, l, u, d):
    key = cid[3:]; mq = maps(l)
    cal = {'n': e['n'], 'l': l, 'u': u, 'm': mq, 'd': d}
    calj = E(json.dumps(cal, ensure_ascii=False, separators=(',', ':')))
    m, dd, sub = badge_de(d)
    mapa = f'<a class="rtt-map" href="{E(mq)}" target="_blank" rel="noopener" data-map data-ke-skip data-map-n="{E(e["n"])}">{E(l)}<span class="rtt-map__sr"> (öffnet in der Karten-App)</span></a>'
    li = lambda k, v, ic: f'<li><span class="rtt-xc__i" title="{k}">{ic}</span><span class="rtt-xc__sr">{k}: </span><span class="rtt-xc__v">{v}</span></li>'
    facts = li('Wann', E(e['when']), DES[0]) + li('Wo', mapa, DES[1]) + li('Preis', E(e['cost']), DES[2]) + li('Alter', E(e['ages']), DES[3])
    ck = D(e['checked'])
    body = ''.join(f'<p>{E(p)}</p>' for p in e['paras'])
    dl = (f'<dl><dt>Veranstalter</dt><dd><a href="{E(u)}" target="_blank" rel="noopener">{E(e["host"])}<span class="rtt-sr"> (öffnet in einem neuen Tab)</span></a></dd>'
          f'<dt>Ort</dt><dd>{mapa}</dd><dt>Anmeldung</dt><dd>{E(e["signup"])}</dd>'
          f'<dt>Geprüft</dt><dd>Auf der Seite des Veranstalters, am <time datetime="{e["checked"]}">{ck.day}. {DMONL[ck.month-1]} {ck.year}</time></dd></dl>')
    tail = DET[DET.find('<a class="rtt-pe-ride__book"'):]
    tail = tail.replace('skyline-winterzauber-frankfurt-de', slug).replace('frankfurt-skyline-winterzauber', key).replace('Skyline Winterzauber', E(e['n']))
    assert 'Skyline' not in tail
    return (f'<section class="rtt-pe-ride" id="{cid}" aria-labelledby="{cid}-h" data-xf-ty="{ty}" data-xf-fl="{fl}" data-xf-town="{E(town)}" data-cal="{calj}">\n'
            f'  <div class="rtt-xh"><div class="rtt-xt" aria-hidden="true"><span class="rtt-xt__m">{m}</span><span class="rtt-xt__d">{dd}</span><span class="rtt-xt__s">{sub}</span></div><div><p class="rtt-pe-ride__op"><span class="rtt-pe-tag rtt-pe-tag--lic">{E(e["tag"])}</span></p>\n'
            f'  <h3 id="{cid}-h"><a class="rtt-evp-h" href="/christmas-events/{slug}" data-rtt-evp="{slug}">{E(e["n"])}</a></h3></div></div>\n'
            f'  <ul class="rtt-xc" role="list">{facts}</ul>\n'
            f'  <details class="rtt-xd rtt-xd--tip"><summary><span class="rtt-xd__sp" aria-hidden="true">&#10022;</span><span>Aufklappen für den Elterntipp</span><span class="rtt-xd__sp rtt-xd__sp--2" aria-hidden="true">&#10022;</span></summary><div class="rtt-xd__b">{body}<p class="rtt-ev__tip"><b>Tipp für Eltern:</b> {E(e["tip"])}</p>{dl}</div></details>\n'
            f'  {tail}')
