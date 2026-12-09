PUBLISH_AT = "2026-12-09T08:54:00-08:00"   # publish moment, Pacific (playbook section 8 step 10); the lead sets the real one
# Age of Steam Roundhouse Museum guide to the Colebrookdale standard (Dec 9 2026, batch 6, museum agent F). Every edit
# is a find and replace on the stored post body (age-of-steam-roundhouse-museum-sugarcreek-ohio.prev.html) that must
# match exactly as many times as given. Run:
#   python3 tools/museum-posts/age-of-steam-roundhouse-museum-sugarcreek-ohio.model.py [publish moment]
# (writes the .html beside it)
#
# Research, December 9 2026: FareHarbor company ageofsteamroundhouse, every item's calendar for December 2026 to
# December 2027. Santa Comes to the Roundhouse (607250): Friday December 11, 30 starting times 5:00 to 8:30 pm (5:00
# sold out) and Saturday December 12, 9:00 am to 12:30 pm (none sold out); caboose runs (the "Caboose Rides- Santa
# Comes to the Roundhouse" availabilities) Dec 11 5:30, 7:45, 8:30 open, 6:15, 6:45, 7:00 sold out; Dec 12 9:30,
# 10:15 open, 11:30, 11:45, 12:30 sold out. Fares from FareHarbor's book pages (Dec 12 10:00 and the Dec 11 5:30
# caboose): Adults 17+ $25, Youths 3-16 $15, Free Children 2 & under; Adult Caboose $31, Kids Caboose $21, Free Child
# Caboose Ride 2 & under. No other item has a date before the Winter Speaker Series talk of January 14, 2027 (686338);
# no 2027 tour dates are on sale. History: the museum's About page, and the Surface Transportation Board's notice in
# the Federal Register (STB Finance Docket No. 35177, decided December 22, 2008, published December 30, 2008).
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'age-of-steam-roundhouse-museum-sugarcreek-ohio'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else PUBLISH_AT

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

def faq(n, old, new, count=1):
    global s
    i = s.index(f'<details id="faq-{n}">'); j = s.index('</details>', i)
    blk = s[i:j]
    assert blk.count(old) == count, (n, blk.count(old), old[:80])
    s = s[:i] + blk.replace(old, new) + s[j:]

RIDE = '/christmas-train-rides/ohio/santa-comes-to-the-roundhouse-sugarcreek'
TAGS = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FH = 'https://fareharbor.com/embeds/book/ageofsteamroundhouse/items/'
OUT = ' target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
NEW = '<span class="rtt-sr"> (opens in a new tab)</span>'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the museum&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
STB = 'https://www.govinfo.gov/content/pkg/FR-2008-12-30/pdf/E8-30973.pdf'

# 1. Header line and glance panel ---------------------------------------------------------------------------------
rep('Sugarcreek, Ohio &middot; Updated December 8, 2026 &middot;', 'Sugarcreek, Ohio &middot; Updated December 9, 2026 &middot;')
rep('<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 8, 2026.',
    '<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 9, 2026.')

# 2. Christmas section: date numerals (not counts that go stale), projected prices, See live pricing, ride page link --
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>29</b><span>slots open</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-santa"><div class="amx-trip__n"><b>11</b><span>Dec</span></div>')
rep('slots leave every 15 minutes and the whole visit takes about an hour.</p><p class="amx-trip__fare">Adults (17 and up) $25, youths 3 to 16 $15, and children 2 and under free, as the museum&rsquo;s booking page lists them. Every child needs a ticket. This event does not include a tour of the roundhouse.</p>',
    'slots leave every 15 minutes and the whole visit takes about an hour. Every child needs a ticket, and the event does not include a tour of the roundhouse.</p><p class="amx-trip__fare"><b>$15 to $25</b> projected price: adults 17 and up $25, youths 3 to 16 $15, 2 and under free. Select the button below to see live pricing.</p>')
rep('data-amx-book="santa">See every time slot<span', 'data-amx-book="santa">See live pricing<span')
rep(f'<a class="amx-link" href="{RIDE}">Our Santa Comes to the Roundhouse guide</a>',
    f'<a class="amx-link" href="{RIDE}">Santa Comes to the Roundhouse in Sugarcreek: our full guide</a>')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>7</b><span>caboose runs left</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-caboose"><div class="amx-trip__n"><b>11</b><span>Dec</span></div>')
rep('<p class="amx-trip__fare">Caboose seats are $31 for adults and $21 for children 3 to 17, with children under 2 free, on the museum&rsquo;s event page.</p>',
    '<p class="amx-trip__fare"><b>$21 to $31</b> projected price: adults $31, kids $21, 2 and under free. Select a button below to see live pricing.</p>')

# Every starting time: caboose runs link to their own FareHarbor availability; Dec 12 11:30 and 12:30 have sold out
CAB = {('11', '5:30'): '-85513646', ('11', '7:45'): '-85514068', ('11', '8:30'): '-85514069',
       ('12', '9:30'): '-85514621', ('12', '10:15'): '-85514195'}
for (d, t), pk in CAB.items():
    rep(f'<a href="{FH}607250/date/2026-12-{d}/{TAGS}"{OUT} data-amx-book="caboose-{d}-{t}">',
        f'<a href="{FH}607250/availability/{pk}/book/{TAGS}"{OUT} data-amx-book="caboose-{d}-{t}">')
for t in ('11:30', '12:30'):
    rep(f'<a href="{FH}607250/date/2026-12-12/{TAGS}"{OUT} data-amx-book="caboose-12-{t}">{t}<span class="rtt-sr"> caboose seats (opens in a new tab)</span></a>',
        f'<s>{t}<span class="rtt-sr"> sold out</span></s>')
rep('<p class="amx-note">Times, prices and sold-out marks read from the museum&rsquo;s event page and its FareHarbor calendar on December 8, 2026. The museum expects to sell out and says to buy online ahead of time; the Museum Visitor Center opens at 8:30 am on the event day. Booking through these links supports this guide at no cost to you. For more holiday trains in the state, see our <a href="/blog/christmas-train-ride-ohio">Ohio Christmas train guide</a> and <a href="/christmas-events/ohio">Christmas events for kids in Ohio</a>.</p></section>',
    '<p>Times and sold-out marks as the museum&rsquo;s event page and FareHarbor calendar showed them on December 9, 2026. The museum expects to sell out and says to buy online ahead of time; the Museum Visitor Center opens at 8:30 am on the event day.</p>\n' + DISC + '</section>')

# 3. History: the federal record of the sale (the hook's facts, in more depth) ------------------------------------------
rep('Jerry and Laura raised four adopted children, Jay Johnathan, Jesse Joel, Jana Joline and Jennifer Victoria.</p>',
    'Jerry and Laura raised four adopted children, Jay Johnathan, Jesse Joel, Jana Joline and Jennifer Victoria.</p>\n'
    '<h3 class="amx-h3">Ten railroads, one owner</h3>\n'
    '<p>How far the anesthetist&rsquo;s railroad had grown shows in the federal record of its sale. In a decision of December 22, 2008, the Surface Transportation Board let Genesee &amp; Wyoming take control of Summit View, Inc., and through it ten small (Class III) railroads, under a stock purchase agreement with Jerry Joe Jacobson, who owned every Summit View share. The notice, published in the Federal Register on December 30, 2008, names all ten: the Ohio Central Railroad, the Columbus and Ohio River, the Ohio and Pennsylvania, the Pittsburgh &amp; Ohio Central, the Warren &amp; Trumbull, the Aliquippa &amp; Ohio River, the Mahoning Valley, the Ohio Southern, the Youngstown &amp; Austintown and the Youngstown Belt. The museum dates the sale to September 30, 2008, the day it says work on the roundhouse began.</p>')

# 4. The tours: projected price lines and See live pricing; seasons not on sale lead with the alert ------------------
rep('the walk is about a third of a mile on one level.</p><p class="amx-trip__fare">Adults 17 to 64 $20, seniors 65 and up and veterans $17, youths 3 to 16 $12, 2 and under free. Tickets are limited; you can buy at the counter, but only online tickets are guaranteed for your day and time.</p>',
    'the walk is about a third of a mile on one level. Tickets are limited; you can buy at the counter, but only online tickets are guaranteed for your day and time.</p><p class="amx-trip__fare"><b>$12 to $20</b> projected price: adults 17 to 64 $20, seniors 65 and up and veterans $17, youths 3 to 16 $12, 2 and under free. Select the link below to see live pricing.</p>')
rep(f'<a class="amx-btn amx-btn--go" href="{FH}607233/{TAGS}"{OUT} data-amx-book="roundhouse">Roundhouse Tour calendar{NEW}</a><button type="button" class="amx-btn" data-amx-alert="roundhouse-2027">Tell me when 2027 tours open</button>',
    f'<button type="button" class="amx-btn amx-btn--go" data-amx-alert="roundhouse-2027">Tell me when 2027 tours open</button><a class="amx-link" href="{FH}607233/{TAGS}"{OUT} data-amx-book="roundhouse">See live pricing{NEW}</a>')
rep('<p class="amx-trip__fare">Children 3 to 16 $5, adult chaperones 17 and up $10, under 3 free.</p>',
    '<p class="amx-trip__fare"><b>$5 to $10</b> projected price: children 3 to 16 $5, adult chaperones 17 and up $10, under 3 free. Select the link below to see live pricing.</p>')
rep(f'<a class="amx-btn" href="{FH}607238/{TAGS}"{OUT} data-amx-book="youth">Youth Tour dates{NEW}</a><button type="button" class="amx-btn" data-amx-alert="youth">Tell me when summer dates post</button>',
    f'<button type="button" class="amx-btn amx-btn--go" data-amx-alert="youth">Tell me when summer dates post</button><a class="amx-link" href="{FH}607238/{TAGS}"{OUT} data-amx-book="youth">See live pricing{NEW}</a>')
rep('<p class="amx-trip__fare">$75 for any age, sold only in advance.</p>',
    '<p class="amx-trip__fare"><b>$75</b> projected price for any age, sold only in advance. Select the button below to see live pricing.</p>')
rep(f'data-amx-book="ferro">Ferroequinologist dates{NEW}', f'data-amx-book="ferro">See live pricing{NEW}')
rep('<p class="amx-trip__fare">$80 for any age.</p>',
    '<p class="amx-trip__fare"><b>$80</b> projected price for any age. Select the button below to see live pricing.</p>')
rep(f'data-amx-book="yard">Yard Tour dates{NEW}', f'data-amx-book="yard">See live pricing{NEW}')
rep('<p class="amx-trip__fare">Adults 17 and up $25, youths 3 to 16 $15, 2 and under free.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="lantern">Tell me when October dates post</button></div>',
    f'<p class="amx-trip__fare"><b>$15 to $25</b> projected price: adults 17 and up $25, youths 3 to 16 $15, 2 and under free. Select the link below to see live pricing.</p><div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="lantern">Tell me when October dates post</button><a class="amx-link" href="{FH}607254/{TAGS}"{OUT} data-amx-book="lantern">See live pricing{NEW}</a></div>')
rep('<p class="amx-note">Tour times, prices and rules from the museum&rsquo;s tour pages, checked December 8, 2026. No 2027 tour dates were on sale yet.',
    DISC + '\n<p class="amx-note">Tour times, prices and rules from the museum&rsquo;s tour pages, checked December 8, 2026. On December 9 no 2027 tour dates were on sale in its FareHarbor calendar yet.')

# 5. Fare table: the anchor the FAQ links to, and the caboose fares as FareHarbor sells them --------------------------
rep('<div class="amx-tbl"><table><caption class="rtt-sr">Age of Steam Roundhouse Museum ticket prices as posted December 8, 2026</caption>',
    '<div class="amx-tbl" id="fares"><table><caption class="rtt-sr">Age of Steam Roundhouse Museum ticket prices as posted December 8 and 9, 2026</caption>')
rep('<td>Limited seats; children 3 to 17</td>', '<td>Limited seats; kids $21, 2 and under free</td>')
rep('Prices from the museum&rsquo;s tour, event and group pages and its FareHarbor checkout, December 8, 2026.',
    'Prices from the museum&rsquo;s tour, event and group pages and its FareHarbor checkout, December 8, 2026; the Santa and Roundhouse Tour prices rechecked December 9.')

# 6. FAQ (visible answers, and the FAQPage text where the words change) -----------------------------------------------
faq(1, 'Yes, Santa Comes to the Roundhouse.', f'Yes, <a href="{RIDE}">Santa Comes to the Roundhouse</a>.')
faq(2, 'The event does not include a roundhouse tour.</p>', 'The event does not include a roundhouse tour. The <a href="#fares">fare table</a> has every ticket.</p>')
OLD3 = 'On December 8, 2026 the booking calendar had 29 Santa starting times open across the two days and 7 caboose runs with seats left; the Friday 5 pm slot and a few caboose runs were sold out.'
NEW3 = 'On December 9, 2026 the booking calendar had 29 of the 30 Santa starting times open across the two days and 5 of the 11 caboose runs with seats left; the Friday 5 pm slot and six caboose runs were sold out.'
faq(3, OLD3, NEW3)
rep(OLD3, NEW3)   # FAQPage text
faq(4, 'Youth Tours are $5 a child and $10 an adult.</p>', 'Youth Tours are $5 a child and $10 an adult. The <a href="#fares">fare table</a> has every ticket side by side.</p>')
faq(8, 'Santa Comes to the Roundhouse includes a steam-powered train ride to the roundhouse.',
    f'<a href="{RIDE}">Santa Comes to the Roundhouse</a> includes a steam-powered train ride to the roundhouse.')
OLD15 = 'After selling the railroads in 2008 he built the roundhouse, finished in 2010.'
NEW15 = 'After selling his ten short lines to Genesee &amp; Wyoming in 2008 he built the roundhouse, finished in 2010.'
faq(15, OLD15, NEW15)
rep('After selling the railroads in 2008 he built the roundhouse, finished in 2010.',
    'After selling his ten short lines to Genesee & Wyoming in 2008 he built the roundhouse, finished in 2010.')   # FAQPage text

# 7. Sources ------------------------------------------------------------------------------------------------------
rep('About us, FAQ, contact and directions<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    'About us, FAQ, contact and directions<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{STB}" target="_blank" rel="noopener">Surface Transportation Board, Finance Docket No. 35177: Genesee &amp; Wyoming control of the Summit View railroads, Federal Register, December 30, 2008<span class="rtt-sr"> (opens in a new tab)</span></a></li>')
rep('Dates, prices, rules and history come from the museum&rsquo;s own pages and booking calendar, read December 8, 2026, with some history first gathered from Wikipedia.',
    'Dates, prices, rules and history come from the museum&rsquo;s own pages and booking calendar, read December 8 and 9, 2026, with some history first gathered from Wikipedia; the museum&rsquo;s About page confirms Jerry Jacobson&rsquo;s story as told here, and the sale of his railroads comes from the Surface Transportation Board&rsquo;s notice in the Federal Register.')

# 8. Publish date, breadcrumb contrast, 24px alert buttons, sold-out times in the mute ink (3.9 to 1 before; 9c) ---------------------------------------------------------
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
rep('.amx-tbl--times td.amx-tm s{color:#8a7f75;text-decoration-thickness:2px}', '.amx-tbl--times td.amx-tm s{color:#5f554f;text-decoration-thickness:2px}')
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

# Lead review: no claim the sources do not support (the old line said older kids fight over the caboose seats).
rep('It is the seat older kids fight over, and there are few of them.</p>',
    'There are only a few caboose seats in each session, and several caboose runs had sold out by December 9.</p>')
# Lead review: every FareHarbor item URL carries Rally's commission tags (Sources link and structured data offers).
FH_TAGS = '?asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd&full-items=yes&flow=no'
rep('<a href="https://fareharbor.com/embeds/book/ageofsteamroundhouse/items/607250/" target="_blank" rel="noopener">',
    '<a href="https://fareharbor.com/embeds/book/ageofsteamroundhouse/items/607250/' + FH_TAGS.replace('&', '&amp;') + '" target="_blank" rel="noopener sponsored" data-ke-skip="" data-no-rbo="">')
s = re.sub(r'"url": "(https://fareharbor\.com/embeds/book/ageofsteamroundhouse/items/\d+/)"', lambda m: '"url": "' + m.group(1) + FH_TAGS + '"', s)
assert not re.search(r'fareharbor\.com/embeds/book/[^"\s]*/items/\d+/"', s), 'untagged FareHarbor item URL'

for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(m.group(1))

def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
assert '$' not in re.sub(r'<b>\$[^<]*</b>', '', ''.join(re.findall(r'<h[1-3][^>]*>[\s\S]*?</h[1-3]>', s))), 'price in a heading'
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest(), len(src))
print('new ', hashlib.sha256(s.encode()).hexdigest(), len(s))
