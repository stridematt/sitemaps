# Oregon Rail Heritage Center guide to the Colebrookdale standard (Dec 9 2026, museum agent C). Every edit is a find
# and replace on the stored post body (oregon-rail-heritage-center-portland.prev.html) that must match exactly as many
# times as given. Run: python3 tools/museum-posts/oregon-rail-heritage-center-portland.model.py [publish moment]
#
# Research, December 9 2026: FareHarbor company orhf, every item's calendar for December 2026 to December 2027. The
# Holiday Express (334096) has 57 departures left, December 11 to 27; 8 are sold out, one more than on December 8
# (Saturday, December 12 at 5:30 pm). Weekend Train Rides (478788), the steam specials and National Train Day have no
# 2027 dates yet; museum admission (699839) and gift cards are on sale daily. Booking page read for fares: Holiday
# Express December 20 at 1 pm (adult $35, senior and military $32, child 3 to 13 $25, Family $105, infants free; the
# adult ticket is $37.10 with the service charge). History: orhf.org Locomotives and About. Two lines the page took
# from Wikipedia (the Northerns not pulling excursions since 2022, the Shay donated by the Oregon Historical Society)
# are not on the museum's site, so they go; the museum's own roster says who pulls its trains.
import hashlib, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'oregon-rail-heritage-center-portland'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else '2026-12-09T02:17:00-08:00'   # publish moment, Pacific (step 10)

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

FH = lambda pk: f"https://fareharbor.com/embeds/book/orhf/items/{pk}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
def btn(pk, key, text='See live pricing', go=True):
    return f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{text}{SR}</a>'
RIDE = '/christmas-train-rides/oregon/holiday-express-portland'
DISC = 'Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.'

# 1. Christmas section ---------------------------------------------------------------------------------------------
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>45</b><span>minutes on the river</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-holiday-express"><div class="amx-trip__n"><b>11</b><span>Dec</span></div>')
rep('<p class="amx-trip__fare">2026 fares: $35 adults 14 and up, $32 seniors 65 and up and military (show ID), $25 ages 3 to 13, under 3 free on a lap, and a $105 Family Pass for two adults and two children. A service charge is added at checkout; the adult ticket came to $37.10 on FareHarbor.</p>',
    '<p class="amx-trip__fare"><b>$25 to $35</b> projected price a ticket: $35 adults 14 and up, $32 seniors 65 and up and military (show ID), $25 ages 3 to 13, under 3 free on a lap, or a $105 Family Pass for two adults and two children. A service charge is added at checkout; the adult ticket came to $37.10. Select the button below to see live pricing.</p>')
rep(f'<a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/orhf/items/334096/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="holiday">Pick a Holiday Express train{SR}</a><a class="amx-link" href="{RIDE}">Our Holiday Express ride guide</a>',
    btn(334096, 'holiday') + f'<a class="amx-link" href="{RIDE}">Holiday Express in Portland: our full guide</a>')
rep('<h3 class="amx-h3">Holiday Express trains still open after December 8</h3><p>This board copies the museum&rsquo;s FareHarbor calendar as it stood on December 8, 2026: 50 departures were still bookable and 7 had sold out (Dec 12 at 10 am and 4 pm; Dec 13 at 4 pm and 5:30 pm; Dec 19 at 4 pm and 5:30 pm; Dec 23 at 4 pm).',
    '<h3 class="amx-h3">Holiday Express trains still open on December 9</h3><p>This board copies the museum&rsquo;s FareHarbor calendar as it stood on December 9, 2026: 49 departures were still bookable and 8 had sold out (Dec 12 at 10 am, 4 pm and 5:30 pm; Dec 13 at 4 pm and 5:30 pm; Dec 19 at 4 pm and 5:30 pm; Dec 23 at 4 pm).')
rep('<a class="amx-chip orh-open" href="https://fareharbor.com/embeds/book/orhf/items/334096/availability/-13033907/book/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="holiday">5:30 pm<span class="rtt-sr"> (opens in a new tab)</span></a>',
    '<span class="amx-chip orh-gone">5:30 pm<span class="rtt-sr"> sold out</span></span>')
rep('<p class="amx-note">Dates, times and fares from orhf.org/holiday-express and the museum&rsquo;s FareHarbor listing, checked December 8, 2026. Earlier in the season some departures carried a 10% discount; none of the remaining ones did.</p>',
    f'<p class="amx-note">{DISC}</p>')

# 2. Roster: the museum's own word on who pulls the trains, no Wikipedia lines ----------------------------------------
rep('The 4449 and the 700 are both fully operational, yet according to Wikipedia they have not pulled the museum&rsquo;s own excursions since fall 2022, because they are too heavy and long for the current condition of the Oregon Pacific track; smaller engines handle those trips.</p>',
    'The 4449 and the 700 are both fully operational, and the museum names Polson No. 2 and the diesel switcher BNSF 3613 as the engines that run its own excursions.</p>')
rep(' Wikipedia adds that the Oregon Historical Society donated it to the center in 2022.', '')

# 3. Rides and prices -----------------------------------------------------------------------------------------------
rep('<p class="amx-trip__fare">2026 fares: $17 adults 14 and up, $15 seniors 65 and up and military, $12 ages 3 to 13, under 3 free on a lap, $50 Family Pass for two adults and two children. Service charge added.</p><div class="amx-trip__act"><a class="amx-link" href="https://fareharbor.com/embeds/book/orhf/items/478788/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="weekend">Weekend rides on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a>',
    '<p class="amx-trip__fare"><b>$12 to $17</b> projected price a ticket, from the 2026 fares: $17 adults 14 and up, $15 seniors 65 and up and military, $12 ages 3 to 13, under 3 free on a lap, $50 Family Pass for two adults and two children. Service charge added. Select the button below to see live pricing once the 2027 dates are up.</p><div class="amx-trip__act">' + btn(478788, 'weekend', go=False))
rep('<p class="amx-trip__fare">Priced separately for each event; tickets on the museum&rsquo;s train rides page.</p>',
    '<p class="amx-trip__fare">Priced separately for each event when its dates are posted; the 2026 specials had no 2027 dates on December 9.</p>')
rep('<button type="button" class="amx-link" data-amx-alert="steam-2027">Alert me for 2027 steam weekends</button></div></div></li></ol>',
    f'<button type="button" class="amx-link" data-amx-alert="steam-2027">Alert me for 2027 steam weekends</button></div></div></li></ol>\n<p class="amx-note">{DISC}</p>')
rep('<h3 class="amx-h3">What a visit or a ride costs</h3>', '<h3 class="amx-h3" id="fares">What a visit or a ride costs</h3>')
rep(' <a href="https://fareharbor.com/embeds/book/orhf/?full-items=yes&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Everything the center sells online<span class="rtt-sr"> (opens in a new tab)</span></a>.</p>', '</p>')
rep('<p class="amx-note">Prices from orhf.org (Visit Us, Holiday Express, Weekend Train Rides and FAQs) and the FareHarbor listings, checked December 8, 2026.</p>',
    '<p class="amx-note">Prices from orhf.org (Visit Us, Holiday Express, Weekend Train Rides and FAQs) and the FareHarbor listings, checked December 8, 2026; Holiday Express fares checked again on FareHarbor December 9.</p>')

# 4. FAQ ------------------------------------------------------------------------------------------------------------
rep('A service charge is added to each ticket.</p>', 'A service charge is added to each ticket. Every fare is in the <a href="#fares">price table</a>.</p>')
rep('Not entirely. On December 8, 2026 the museum&rsquo;s booking calendar showed 50 departures between December 11 and 27 still open and 7 sold out. The ones gone were Dec 12 at 10 am and 4 pm;',
    'Not entirely. On December 9, 2026 the museum&rsquo;s booking calendar showed 49 departures between December 11 and 27 still open and 8 sold out. The ones gone were Dec 12 at 10 am, 4 pm and 5:30 pm;')
rep('Dec 19 at 4 pm and 5:30 pm; Dec 23 at 4 pm.</p></details><details id="faq-5">',
    f'Dec 19 at 4 pm and 5:30 pm; Dec 23 at 4 pm. Our <a href="{RIDE}">Holiday Express in Portland</a> guide has every date.</p></details><details id="faq-5">')
rep('Not entirely. On December 8, 2026 the museum’s booking calendar showed 50 departures between December 11 and 27 still open and 7 sold out. The ones gone were Dec 12 at 10 am and 4 pm;',
    'Not entirely. On December 9, 2026 the museum’s booking calendar showed 49 departures between December 11 and 27 still open and 8 sold out. The ones gone were Dec 12 at 10 am, 4 pm and 5:30 pm;')
rep('The big engines, SP 4449 and SP&amp;S 700, have not pulled the museum&rsquo;s own excursions since fall 2022, according to Wikipedia, because they are too heavy and long for the current track.</p>',
    'The museum names Polson No. 2 and the diesel BNSF 3613 as the engines on its own excursions; the big Northerns, SP 4449 and SP&amp;S 700, are kept operational in the enginehouse.</p>')
rep('The big engines, SP 4449 and SP&S 700, have not pulled the museum’s own excursions since fall 2022, according to Wikipedia, because they are too heavy and long for the current track."',
    'The museum names Polson No. 2 and the diesel BNSF 3613 as the engines on its own excursions; the big Northerns, SP 4449 and SP&S 700, are kept operational in the enginehouse."')

# 5. Sources, dates, structured data --------------------------------------------------------------------------------
rep('Holiday Express departures and fares from its FareHarbor booking pages, checked December 8, 2026. History from the museum and Wikipedia;',
    'Holiday Express departures and fares from its FareHarbor booking pages, checked December 8 and 9, 2026. History from the museum&rsquo;s Locomotives and About pages, with dates from Wikipedia;')
rep('Updated December 8, 2026', 'Updated December 9, 2026')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08T17:00:00-08:00"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}</style><nav class="rtt-mp-crumb"')
# Dec 9 after-merge QA (batch 6 lead): the sold "gone" chips were 4.29 to 1 (opacity .6) and the alert buttons 20px tall.
rep('.amx-chip.orh-gone{text-decoration:line-through!important;opacity:.6;cursor:default}',
    '.amx-chip.orh-gone{text-decoration:line-through!important;color:#5f554f!important;cursor:default}')
rep('button.amx-link{border:0!important;background:none!important;padding:0!important;cursor:pointer}',
    'button.amx-link{border:0!important;background:none!important;padding:0!important;cursor:pointer;min-height:44px!important}')

def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic ', 'unforgettable', 'nestled', 'boasts', 'in the heart of']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')), a[:120]
assert 'items/calendar/' not in s and 'orhf/?' not in s
assert 'Wikipedia adds' not in s and 'according to Wikipedia' not in s
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest()[:16], len(src), 'new', hashlib.sha256(s.encode()).hexdigest()[:16], len(s))
