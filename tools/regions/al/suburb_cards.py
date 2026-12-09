"""Cards for the suburb events that move into the Birmingham and Montgomery city guides in the Alabama merge (Dec 9 2026).
Checked on the hosts' pages Dec 9 2026 (al-notes.md). Builds /home/claude/extra/cards.json for tools/flagship/batch/add_cards.py,
in the city guide's own card layout (each city's first live card is the template: icons, the details button, alerts, share).
Usage: python3 suburb_cards.py <birmingham post json> <montgomery post json>
Left off: Millbrook's Spirit of Christmas parade (the city says the first Saturday in December, so December 5, past),
Christmas on Water Ave in Selma (outside the Montgomery area), the Alabaster events on December 9 (today), and Breakfast with Santa in Vestavia Hills
(already on the guide as Holiday in the Hills Breakfast with Santa)."""
import json, re, sys, html, urllib.parse
esc = lambda s: html.escape(html.unescape(s), quote=False)
att = lambda s: html.escape(html.unescape(s), quote=True)
MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
CHECKED = '2026-12-09'
slugify = lambda s: re.sub(r'[^a-z0-9]+', '-', html.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')

CARDS = {
 'birmingham': [
  dict(slug='free-photos-with-santa-at-o-henrys-coffee-birmingham-al', n='Free Photos with Santa at O.Henry&rsquo;s Coffee in Vestavia Hills', town='Vestavia Hills',
       tag='Santa visit', ty='santa', fl='free weekend', l='3066 Healthy Way, Suite 100, Birmingham, AL 35243',
       d=[['2026-12-12', '11:00', '13:00', '']], when='Saturday, December 12, 2026, 11 am to 1 pm', cost='Free', ages='All ages',
       body=['Santa visits O.Henry&rsquo;s Coffee in Vestavia Hills for a Saturday morning, with free photos texted straight to your phone.',
             'Hot chocolate and cookies are free too. Local businesses host it; registration is on Eventbrite.'],
       tip='The photo comes to your phone, so there is nothing to collect before you leave.',
       host='O.Henry&rsquo;s Coffee event on Eventbrite', hosturl='https://www.eventbrite.com/e/free-pics-with-santa-at-ohenrys-coffee-vestavia-hills-tickets-2004611383611', signup='Free registration'),
  dict(slug='magic-city-big-band-christmas-show-homewood-al', n='Magic City Big Band Christmas Show at SoHo Plaza', town='Homewood',
       tag='Holiday concert', ty='show', fl='free weekend', l='SoHo Plaza, 1830 29th Ave S, Homewood, AL 35209',
       d=[['2026-12-12', '13:45', '15:45', '']], when='Saturday, December 12, 2026, 1:45 to 3:45 pm', cost='Free tickets on Eventbrite', ages='All ages',
       body=['The Magic City Big Band plays live Christmas music outdoors at SoHo Plaza in Homewood on a Saturday afternoon.',
             'It is outside, so bring a chair. The tickets on Eventbrite are free.'],
       tip='Bring folding chairs and a blanket; there is no seating listed.',
       host='Magic City Jazz', hosturl='https://www.eventbrite.com/e/magic-city-big-band-christmas-show-tickets-2004831179025', signup='Free tickets'),
  dict(slug='a-christmas-story-family-adventure-at-creactive-alabaster-al', n='A Christmas Story Family Adventure at creACTive in Alabaster', town='Alabaster',
       tag='Christmas show', ty='show', fl='weekend indoor', l='creACTive, 208 1st St S, Alabaster, AL 35007',
       d=[['2026-12-12', '16:30', '18:30', '']], when='Saturday, December 12, 2026, 4:30 to 6:30 pm', cost='$10 to $35 a ticket on Eventbrite', ages='All ages',
       body=['A family evening at creACTive inspired by the movie A Christmas Story, an old-fashioned Christmas presented by A Touch of Wonder.',
             'The hosts run it to support children at Christmas.'],
       tip='Tickets start at $10; the Eventbrite page lists what each one includes.',
       host='A Touch of Wonder', hosturl='https://www.eventbrite.com/e/a-christmas-story-a-wonder-full-christmas-adventure-family-edition-tickets-2003519986212', signup='Tickets'),
 ],
 'montgomery': [
  dict(slug='christmas-ice-skating-rink-at-spillway-park-prattville-al', n='Christmas Ice Skating Rink at Spillway Park in Prattville', town='Prattville',
       tag='Holiday outing', ty='outing', fl='free weekend', l='Spillway Park, South Court Street, Prattville, AL 36067',
       d=[['2026-12-03', '17:00', '21:00', '2026-12-31']], when='Nightly through December 31, 2026, 5 to 9 pm', cost='Free (skates and carousel rides too)', ages='All ages',
       body=['The City of Prattville sets up a skating rink on the banks of Autauga Creek, under the lights of the Christmas tree at Spillway Park.',
             'Sponsors made skating and the carousel rides free this season. Skaters check in at the ticket booth for skates, it is first come, first served, and only so many skaters go on the ice at once.'],
       tip='Go early in the evening; with free skating the rink fills, and the number on the ice is capped.',
       host='City of Prattville Special Events', hosturl='https://prattvilleal.gov/departments/special-events/christmas-ice-skating-rink/', signup='No sign-up; skates at the ticket booth'),
 ],
}


def template(body):
    i = body.find('<section class="rtt-pe-ride"'); d = 0
    for m in re.finditer(r'<(/?)section\b', body[i:]):
        d += -1 if m.group(1) else 1
        if d == 0: return body[i:i + m.end() + body[i + m.end():].find('>') + 1]


def card(e, T):
    cid = 'ev-' + slugify(e['town']) + '-' + slugify(e['n']); key = cid[3:]
    old_cid = re.search(r'id="(ev-[^"]+)"', T).group(1); old_key = old_cid[3:]
    old_slug = re.search(r'class="rtt-evp-h" href="/christmas-events/([^"]+)"', T).group(1)
    old_name = html.unescape(re.search(r'class="rtt-evp-h"[^>]*>([^<]+)</a>', T).group(1))
    ic = re.findall(r'<span class="rtt-xc__i" title="[^"]+">(<svg[\s\S]*?</svg>)</span>', T)
    mq = 'https://www.google.com/maps/search/?api=1&query=' + urllib.parse.quote(e['l'])
    cal = {'n': html.unescape(e['n']), 'l': e['l'], 'u': e['hosturl'], 'm': mq, 'd': e['d']}
    calj = att(json.dumps(cal, ensure_ascii=False, separators=(',', ':')))
    d0 = e['d'][0][0]; y, m, dd = d0.split('-'); end = max((x[3] or x[0]) for x in e['d'])
    # a run that started before today shows today's date first, as the region guides do
    if e['d'][0][3] and d0 < CHECKED: y, m, dd = CHECKED.split('-')
    sub = f'<span class="rtt-xt__s">to {MON[int(end[5:7]) - 1]} {int(end[8:])}</span>' if end != f'{y}-{m}-{dd}' else ''
    maplink = f'<a class="rtt-map" href="{att(mq)}" target="_blank" rel="noopener" data-map data-ke-skip data-map-n="{att(e["n"])}">{esc(e["l"])}<span class="rtt-map__sr"> (opens in maps)</span></a>'
    li = lambda k, v, i: f'<li><span class="rtt-xc__i" title="{k}">{i}</span><span class="rtt-xc__sr">{k}: </span><span class="rtt-xc__v">{v}</span></li>'
    facts = li('When', esc(e['when']), ic[0]) + li('Where', maplink, ic[1]) + li('Cost', esc(e['cost']), ic[2]) + li('Ages', esc(e['ages']), ic[3])
    body = ''.join(f'<p>{esc(p)}</p>' for p in e['body'])
    cy, cm, cd = CHECKED.split('-')
    tip = (f'<details class="rtt-xd rtt-xd--tip"><summary><span class="rtt-xd__sp" aria-hidden="true">&#10022;</span><span>Expand to see the parent tip</span><span class="rtt-xd__sp rtt-xd__sp--2" aria-hidden="true">&#10022;</span></summary><div class="rtt-xd__b">'
           f'{body}<p class="rtt-ev__tip"><b>Parent tip:</b> {esc(e["tip"])}</p><dl><dt>Host</dt><dd><a href="{att(e["hosturl"])}" target="_blank" rel="noopener">{esc(e["host"])}<span class="rtt-sr"> (opens in a new tab)</span></a></dd>'
           f'<dt>Address</dt><dd>{maplink}</dd><dt>Sign-up</dt><dd>{esc(e["signup"])}</dd><dt>Confirmed</dt><dd>On the host&rsquo;s page, checked <time datetime="{CHECKED}">{MONL[int(cm) - 1]} {int(cd)}, {cy}</time></dd></dl></div></details>')
    tail = T[T.find('<a class="rtt-pe-ride__book"'):]
    tail = tail.replace(old_slug, e['slug']).replace(old_key, key).replace(html.escape(old_name, quote=True), att(e['n'])).replace(old_name, html.unescape(e['n']))
    assert old_key not in tail and old_slug not in tail, cid
    freetag = '<span class="rtt-pe-tag">Free</span>' if 'free' in e['fl'].split() else ''
    h = (f'<section class="rtt-pe-ride" id="{cid}" aria-labelledby="{cid}-h" data-xf-ty="{e["ty"]}" data-xf-fl="{e["fl"]}" data-xf-town="{att(e["town"])}" data-cal="{calj}">\n'
         f'  <div class="rtt-xh"><div class="rtt-xt" aria-hidden="true"><span class="rtt-xt__m">{MON[int(m) - 1]}</span><span class="rtt-xt__d">{int(dd)}</span>{sub}</div><div><p class="rtt-pe-ride__op"><span class="rtt-pe-tag rtt-pe-tag--lic">{esc(e["tag"])}</span>{freetag}</p>\n'
         f'  <h3 id="{cid}-h"><a class="rtt-evp-h" href="/christmas-events/{e["slug"]}" data-rtt-evp="{e["slug"]}">{esc(e["n"])}</a></h3></div></div>\n'
         f'  <ul class="rtt-xc" role="list">{facts}</ul>\n  {tip}\n  {tail}')
    return cid, h, {'slug': e['slug'], 'n': e['n'], 'town': e['town']}


if __name__ == '__main__':
    out = {}
    for key, f in zip(['birmingham', 'montgomery'], sys.argv[1:3]):
        T = template(json.load(open(f))['item']['body'])
        cards, meta = {}, {}
        for e in CARDS[key]:
            cid, h, m = card(e, T); cards[cid] = h; meta[cid] = m
        out[key] = {'cards': cards, 'meta': meta}
        print(key, list(cards))
    json.dump(out, open('/home/claude/extra/cards.json', 'w'), ensure_ascii=False)
