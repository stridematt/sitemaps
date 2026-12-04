# Bring the two stored Frankfurt guides in line with the New York anatomy (playbook 3.4 and 3.5).
# Reads new_en.html / new_de.html, writes fix_en.html / fix_de.html.
import re, html, json, sys

def el_end(h, start, tag):
    """index just past the element that opens at start (same-tag nesting counted)"""
    pat = re.compile(r'<(/?)%s\b[^>]*>' % tag)
    depth = 0
    for m in pat.finditer(h, start):
        depth += -1 if m.group(1) else 1
        if depth == 0:
            return m.end()
    raise ValueError('unclosed ' + tag)

def drop(h, opener, tag, all_=True, must=True):
    n = 0
    while True:
        i = h.find(opener)
        if i < 0:
            break
        h = h[:i] + h[el_end(h, i, tag):]
        n += 1
        if not all_:
            break
    if must and not n:
        raise ValueError('missing ' + opener)
    return h

def cards(h):
    out = {}
    for m in re.finditer(r'<section class="rtt-pe-ride[^"]*" id="([^"]+)"[^>]*data-xf-fl="([^"]*)"[^>]*data-cal="([^"]*)"', h):
        cal = json.loads(html.unescape(m.group(3)))
        out[m.group(1)] = {'free': 'free' in m.group(2).split(), 'd': cal.get('d', []), 'n': cal.get('n'), 'at': m.start()}
    return out

BIG_CSS = None
MON_EN = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split()
MON_DE = 'Jan. Feb. März Apr. Mai Juni Juli Aug. Sept. Okt. Nov. Dez.'.split()
WD_EN = 'Mon Tue Wed Thu Fri Sat Sun'.split()
WD_DE = 'Mo. Di. Mi. Do. Fr. Sa. So.'.split()
import datetime as dt

def chip(c, lang):
    d = c['d']; first = d[0][0]; last = max((r[3] if len(r) > 3 and r[3] else r[0]) for r in d)
    y, m, dd = map(int, first.split('-'))
    M = (MON_EN if lang == 'en' else MON_DE)[m - 1]
    if len(d) > 1:
        em = f'{len(d)} dates' if lang == 'en' else f'{len(d)} Termine'
    elif last != first:
        y2, m2, d2 = map(int, last.split('-'))
        em = (f'to {MON_EN[m2-1]} {d2}' if lang == 'en' else f'bis {d2}. {MON_DE[m2-1]}')
    else:
        wd = dt.date(y, m, dd).weekday()
        em = (WD_EN if lang == 'en' else WD_DE)[wd]
    return f'<span class="rb-d"><i>{M}</i><b>{dd}</b><em>{em}</em></span>'

def li(cid, c, title, kind, lang):
    ok = 'Date confirmed' if lang == 'en' else 'Termin bestätigt'
    return (f'<li><a href="#{cid}">{chip(c, lang)}<span class="rb-t"><strong>{title}</strong><span class="rb-m">'
            f'<span class="rb-k"><span aria-hidden="true">✓ </span>{ok}</span>{kind}</span></span></a></li>')

def big(h, lang, picks, more, santa, free, css):
    C = cards(h)
    for cid, *_ in picks + more:
        assert cid in C, cid
    top = ''.join(li(cid, C[cid], t, k, lang) for cid, t, k in picks)
    rest = ''.join(li(cid, C[cid], t, k, lang) for cid, t, k in more)
    n = len(picks) + len(more)
    sl = ', '.join(f'<a href="#{cid}">{t}</a>' for cid, t in santa)
    fl = ', '.join(f'<a href="#{cid}">{t}</a>' for cid, t in free)
    total = len(C)
    if lang == 'en':
        return (f'<nav id="rtt-big" aria-labelledby="rtt-big-h">{css}<p class="rb-e">Top picks for 2026</p>'
                f'<h2 id="rtt-big-h">Biggest Christmas events and activities in Frankfurt</h2>'
                f'<p>The {n} Frankfurt events families look for first. Every date is checked against the host. Tap one for times, cost and a parent tip.</p>'
                f'<ul>{top}</ul><details class="rb-more"><summary>See all {n} picks, St. Nicholas and the free events</summary><ul>{rest}</ul>'
                f'<h3>Where to meet St. Nicholas in Frankfurt</h3><p class="rb-n rb-c">{sl}</p>'
                f'<h3>Free Christmas events in Frankfurt <small>Free</small></h3><p class="rb-n rb-c">{fl}</p>'
                f'<dl><div><dt>What is there to do with kids in Frankfurt at Christmas 2026?</dt><dd>Our top three: {picks[0][1]}, {picks[1][1]} and {picks[2][1]}.</dd></div>'
                f'<div><dt>How many Christmas events for kids are there in Frankfurt in 2026?</dt><dd>This page lists {total} checked events.</dd></div></dl>'
                f'<p class="rb-q">Want the whole list? Every Frankfurt event is further down this page.</p></details></nav>')
    return (f'<nav id="rtt-big" aria-labelledby="rtt-big-h">{css}<p class="rb-e">Top-Tipps 2026</p>'
            f'<h2 id="rtt-big-h">Die Weihnachts-Highlights für Kinder in Frankfurt</h2>'
            f'<p>Diese {n} Highlights suchen Familien in Frankfurt zuerst. Alle Termine sind beim Veranstalter geprüft. Tippt auf einen Eintrag und ihr seht Zeiten, Preise und einen Tipp für Eltern.</p>'
            f'<ul>{top}</ul><details class="rb-more"><summary>Alle {n} Tipps, den Nikolaus und die kostenlosen Angebote anzeigen</summary><ul>{rest}</ul>'
            f'<h3>Wo ihr in Frankfurt den Nikolaus trefft</h3><p class="rb-n rb-c">{sl}</p>'
            f'<h3>Kostenlose Weihnachtsangebote in Frankfurt <small>Kostenlos</small></h3><p class="rb-n rb-c">{fl}</p>'
            f'<dl><div><dt>Was kann man in der Weihnachtszeit 2026 mit Kindern in Frankfurt unternehmen?</dt><dd>Unsere ersten drei: {picks[0][1]}, {picks[1][1]} und {picks[2][1]}.</dd></div>'
            f'<div><dt>Wie viele Weihnachtsveranstaltungen für Kinder gibt es 2026 in Frankfurt?</dt><dd>Auf dieser Seite stehen {total} geprüfte Veranstaltungen.</dd></div></dl>'
            f'<p class="rb-q">Alle Veranstaltungen in Frankfurt findet ihr weiter unten auf dieser Seite.</p></details></nav>')

TOWNS = [('aschaffenburg', 'Aschaffenburg'), ('darmstadt', 'Darmstadt'), ('giessen', 'Gießen'), ('hanau', 'Hanau'),
         ('mainz', 'Mainz'), ('offenbach-am-main', 'Offenbach am Main'), ('ruesselsheim-am-main', 'Rüsselsheim am Main'),
         ('wiesbaden', 'Wiesbaden'), ('worms', 'Worms')]
def towns(lang):
    links = ', '.join(f'<a href="/christmas-events/weihnachten-mit-kindern-{s}">{n}</a>' for s, n in TOWNS)
    if lang == 'en':
        return f'<section class="h"><h2>Christmas events near Frankfurt</h2><p class="rb-n"><b>More Frankfurt area towns:</b> {links}</p></section>\n'
    return f'<section class="h"><h2>Weihnachten in der Nähe von Frankfurt</h2><p class="rb-n"><b>Weitere Orte rund um Frankfurt:</b> {links}</p></section>\n'

def common(h):
    # the "What Rally found" box stays: the Worker turns it into the count box ("23 Christmas events in Frankfurt, researched and confirmed")
    h = re.sub(r'<style>aside\.rtt-vf\.rtt-vf[^<]*</style>', '', h, count=1)
    h = drop(h, '<aside class="rtt-vf', 'aside')
    h = drop(h, '<aside class="rtt-meet', 'aside')
    h = drop(h, '<section class="rtt-ul rtt-ul--open', 'section')
    h = drop(h, '<section class="rtt-ul"', 'section')
    h = re.sub(r'<style>html\.ke-subd \.rtt-ul--open[^<]*</style>', '', h)
    return h

def fix_en(h, css):
    h = common(h)
    h = h.replace('<p>Below is every event we could confirm, with the date, time, cost and the small things parents ask about (registration, ages, what is included).</p>\n', '', 1)
    C = cards(h)
    nf = sum(c['free'] for c in C.values())
    h, k = re.subn(r'(<a href="#free-events" data-ke-skip>Free <b>)\d+(</b>)', lambda m: m.group(1) + str(nf) + m.group(2), h)
    h, k2 = re.subn(r'(<a href="#paid-events" data-ke-skip>Ticketed and paid <b>)\d+(</b>)', lambda m: m.group(1) + str(len(C) - nf) + m.group(2), h)
    assert k == 1 and k2 == 1
    P = 'ev-frankfurt-'
    nav = big(h, 'en', [
        (P + 'frankfurt-christmas-market-on-the-roemer', 'Frankfurt Christmas Market on the Römerberg', 'Christmas market'),
        (P + 'frankfurt-childrens-christmas-market-on', 'Children’s Christmas Market on the Mainkai', 'Christmas market'),
        (P + 'winter-lights-at-the-palmengarten', 'Winter Lights at the Palmengarten', 'Lights'),
        (P + 'st-nicholas-on-the-roemerberg-stage', 'St. Nicholas on the Römerberg Stage', 'St. Nicholas'),
        (P + 'christmas-steam-train-on-the-harbor-rail', 'Christmas Steam Train on the Harbor Railway', 'Train ride'),
    ], [
        (P + 'st-nicholas-express-on-frankfurts-histor', 'St. Nicholas Express on the Historic Trams', 'Train ride'),
        (P + 'hansel-and-gretel-at-the-frankfurt-opera', 'Hansel and Gretel at the Frankfurt Opera', 'Show'),
        (P + 'family-christmas-concert-at-the-alte-ope', 'Family Christmas Concert at the Alte Oper', 'Concert'),
    ], [
        (P + 'st-nicholas-on-the-roemerberg-stage', 'St. Nicholas on the Römerberg Stage'),
        (P + 'st-nicholas-express-on-frankfurts-histor', 'St. Nicholas Express'),
    ], [
        (P + 'stories-theater-and-concerts-on-the-chri', 'Stories and concerts on the Christmas Boat'),
        (P + 'advent-calendar-on-the-historisches-muse', 'Advent Calendar on the Historisches Museum'),
    ], css)
    i = h.find('<section class="h rtt-plan" id="rtt-days"')
    if i < 0:
        i = h.find('id="rtt-days"'); i = h.rfind('<section', 0, i)
    h = h[:i] + nav + '\n' + h[i:]
    j = h.find('<h2 id="more-cities"'); assert j > 0
    h = h[:j] + towns('en') + h[j:]
    return h

DE_RENAME = {
    'WINTERLICHTER 2026/27': 'Winterlichter im Palmengarten',
    'Nikolaus-Express 2026': 'Nikolaus-Express',
    'Weihnachtsmarkt-Express 2026': 'Weihnachtsmarkt-Express',
    'Familienweihnachtskonzert 2026': 'Familienweihnachtskonzert in der Alten Oper',
    'Weihnachtsmärchen 2026: Der Tag, an dem Weihnachten vergessen wurde': 'Der Tag, an dem Weihnachten vergessen wurde',
}
def fix_de(h, css):
    h = common(h)
    for a, b in DE_RENAME.items():
        n = h.count(a); assert n, a
        h = h.replace(a, b)
    # the old auto-built top picks go; ours replaces them
    h = drop(h, '<nav id="rtt-big"', 'nav')
    # free section: the two free cards move out of the paid list under their own heading
    C = cards(h)
    free_ids = [cid for cid, c in sorted(C.items(), key=lambda x: x[1]['at']) if c['free']]
    blocks = []
    for cid in free_ids:
        i = h.find(f'<section class="rtt-pe-ride" id="{cid}"'); assert i > 0, cid
        e = el_end(h, i, 'section'); blocks.append(h[i:e]); h = h[:i] + h[e:]
    old = re.search(r'<h2 id="town-frankfurt" class="rtt-fp__h rtt-fp__h--first rtt-fp__h--paid"><span class="rtt-fp__k rtt-fp__k--paid" data-n="\d+">', h)
    assert old
    npaid = len(C) - len(free_ids)
    h = h[:old.start()] + f'<h2 id="town-paid-events" class="rtt-fp__h rtt-fp__h--paid"><span class="rtt-fp__k rtt-fp__k--paid" data-n="{npaid}">' + h[old.end():]
    a = h.find('<span class="rtt-fp__a" id="paid-events"></span>'); assert a > 0
    free = ('<span class="rtt-fp__a" id="free-events"></span>\n<h2 id="town-frankfurt" class="rtt-fp__h rtt-fp__h--first rtt-fp__h--free">'
            f'<span class="rtt-fp__k rtt-fp__k--free" data-n="{len(free_ids)}">Kostenlos<span class="rtt-fp__sr">: </span></span>Weihnachten mit Kindern in Frankfurt</h2>\n\n'
            + '\n'.join(blocks) + '\n')
    h = h[:a] + free + h[a:]
    P = 'ev-frankfurt-'
    nav = big(h, 'de', [
        (P + 'frankfurter-weihnachtsmarkt', 'Frankfurter Weihnachtsmarkt am Römerberg', 'Weihnachtsmarkt'),
        (P + 'frankfurter-kinder-weihnachtsmarkt', 'Kinder-Weihnachtsmarkt am Mainkai', 'Weihnachtsmarkt'),
        (P + 'winterlichter-2026-27', 'Winterlichter im Palmengarten', 'Lichter'),
        (P + 'nikolausbesuch-auf-der-b-hne', 'Nikolausbesuch auf der Bühne Römerberg', 'Nikolaus'),
        (P + 'weihnachten-auf-der-hafenbahn', 'Weihnachten auf der Hafenbahn', 'Bahnfahrt'),
    ], [
        (P + 'am-main-nikolaus-express-2026', 'Nikolaus-Express mit historischen Straßenbahnen', 'Bahnfahrt'),
        (P + 'h-nsel-und-gretel', 'Hänsel und Gretel in der Oper Frankfurt', 'Theater'),
        (P + 'am-main-familienweihnachtskonzert-2026', 'Familienweihnachtskonzert in der Alten Oper', 'Konzert'),
    ], [
        (P + 'nikolausbesuch-auf-der-b-hne', 'Nikolausbesuch auf der Bühne Römerberg'),
        (P + 'am-main-nikolaus-express-2026', 'Nikolaus-Express'),
    ], [
        (P + 'maerchen-theater-und-konzerte-auf-dem-we', 'Märchen und Konzerte auf dem Weihnachtsschiff'),
        (P + 'adventskalender-am-historischen-museum', 'Adventskalender am Historischen Museum'),
    ], css)
    i = h.find('id="rtt-days"'); i = h.rfind('<section', 0, i)
    h = h[:i] + nav + '\n' + h[i:]
    j = h.find('<h2 id="more-cities"'); assert j > 0
    h = h[:j] + towns('de') + h[j:]
    return h

if __name__ == '__main__':
    de0 = open('new_de.html').read(); en0 = open('new_en.html').read()
    i = de0.find('<nav id="rtt-big"'); css = re.search(r'<style>[\s\S]*?</style>', de0[i:]).group(0)
    open('fix_en.html', 'w').write(fix_en(en0, css))
    open('fix_de.html', 'w').write(fix_de(de0, css))
    print('ok')
