PUBLISH_AT = "2026-12-09T12:00:00-08:00"   # publish moment, Pacific (the lead sets the real one before publishing)
# SAM Shortline Excursion Train guide to the Colebrookdale standard (Dec 9 2026, batch 6, museum agent E). Every edit is a
# find and replace on the stored post body (sam-shortline-excursion-train-cordele-georgia.prev.html, built from the
# public ?format=json item.body stored part) that must match exactly as many times as given. Run:
#   python3 tools/museum-posts/sam-shortline-excursion-train-cordele-georgia.model.py [publish moment]
# (writes the .html beside it)
#
# Research, December 9 2026: FareHarbor company samshortline, every item's calendar December 2026 to December 2027.
# Cordele Holiday Train (664226): Fridays December 11 and 18 at 5:00, 6:30 and 8:00 pm; Saturday December 12 at 5:00,
# 6:30 and 8:00 (3:30 gone); Saturday December 19 at 6:30 and 8:00 (3:30 and 5:00 gone): 11 open, as on December 8.
# Fares from its book page (December 11, 5 pm): adult coach 13+ $29, child coach 2 to 12 $19, under 2 free in lap,
# Deluxe $39 all ages, plus tax and handling (samshortline.com/cordeleholidaytrain says the same). The Plains Christmas
# Lighting (664219) and Candy Cane Express (664221) have run; 664219 lists November 27, 2027. 2027 fares from each
# item's first book page: Presidential Flyer (664184) and Peanut Express (665209) $33.99 child coach to $123.99
# Chairman's; Plains Express (692432) and Sumter Explorer (665255) $33.99 to $93.99; Plains, Train & Fireworks (664238)
# $33.99 to $123.99; Wine & Cheese (664216) $94.99, 21+; Valentine's Dinner (664233) $17 child ride only to $236.99
# Dinner in the Dearing; Murder Mystery Dinner (664194) $25 child coach to $243.99; Railfan Festival (665259) $25.
# Murder Mystery 2027 times from samshortline.com: check-in 4:45, boarding 5:30, leaves Americus 6:00, back 8:30 pm.
# Day Out With Thomas is not on FareHarbor ($24 a person ages 1 and up on samshortline.com/dayoutwiththomas).
# History: samshortline.com History of the SAM (the rates fight, "Way Station No. 9") and the New Georgia Encyclopedia,
# "Cordele" (founded 1888; named for Cordelia, eldest daughter of Col. Samuel Hawkins, 1835 to 1905; the state began
# buying the old SAM main line in 1999).
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'sam-shortline-excursion-train-cordele-georgia'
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

FH = 'https://fareharbor.com/embeds/book/samshortline/items/{}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
def btn(pk, key, label='See live pricing', go=True):
    return (f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH.format(pk)}" target="_blank" rel="noopener sponsored" '
            f'data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>')
def fare(lo_hi, detail='', several=False):
    d = f': {detail}' if detail else ''
    return f'<p class="amx-trip__fare"><b>{lo_hi}</b> projected price{d}. Select {"a button" if several else "the button"} below to see live pricing.</p>'

HOLIDAY = '/christmas-train-rides/georgia/cordele-holiday-train'
CANDY = '/christmas-train-rides/georgia/candy-cane-express-cordele'
PLAINSX = '/christmas-train-rides/georgia/plains-christmas-lighting-cordele'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
NGE = 'https://www.georgiaencyclopedia.org/articles/counties-cities-neighborhoods/cordele/'

# 1. Christmas section ------------------------------------------------------------------------------------------------
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>4</b><span>nights left</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-cordele-holiday"><div class="amx-trip__n"><b>11</b><span>Dec</span></div>')
rep('<p class="amx-trip__fare">Coach: adults $29, children 2 to 12 $19, under 2 free on a lap &middot; Deluxe $39 any age &middot; plus tax and handling</p>',
    fare('$19 to $39', 'coach $29 ages 13 and up, $19 ages 2 to 12, under 2 free on a lap; Deluxe $39 any age; plus tax and handling'))
rep('data-amx-book="holiday-2026">Pick a Holiday Train time<span', 'data-amx-book="holiday-2026">See live pricing<span')
rep('<a class="amx-link" href="/blog/christmas-train-ride-georgia">Every Georgia Christmas train</a></div></div></li>\n</ol>',
    f'<a class="amx-link" href="{HOLIDAY}">Cordele Holiday Train in Cordele: our full guide</a></div></div></li>\n</ol>\n' + DISC)
rep('<p>We read the railroad&rsquo;s FareHarbor calendar on December 8, 2026. Eleven of the fourteen departures were taking bookings.',
    '<p>We read the railroad&rsquo;s FareHarbor calendar on December 9, 2026. Eleven of the fourteen departures were taking bookings.')
rep('aria-label="Cordele Holiday Train departures as listed on December 8, 2026"', 'aria-label="Cordele Holiday Train departures as listed on December 9, 2026"')
rep('<li><b>Plains Christmas Lighting, November 28.</b> An afternoon train from Georgia Veterans State Park',
    f'<li><b><a href="{PLAINSX}">Plains Christmas Lighting</a>, November 28.</b> A 4 pm train from Georgia Veterans State Park')
rep('<li><b>Candy Cane Express, December 4 and 5.</b>', f'<li><b><a href="{CANDY}">Candy Cane Express</a>, December 4 and 5.</b>')
rep('seat status from the FareHarbor calendar. Checked December 8, 2026. Booking through our FareHarbor links may earn Rally Takes the Train a small commission from FareHarbor at no cost to you.</p></section>',
    'seat status from the FareHarbor calendar, checked December 9, 2026.</p></section>')

# 2. History: the rates fight from the railroad's own history, Cordele and the 1999 purchase from the New Georgia
#    Encyclopedia (the hook's facts, in more depth) ---------------------------------------------------------------------
rep('running west to county seats that had never had a train.</p>',
    'running west to county seats that had never had a train.</p>\n'
    '<h3 class="amx-h3">Way Station No. 9</h3>\n'
    '<p>The railroad&rsquo;s own history explains why feelings ran so high. The South Western Railroad reached Americus in October 1854, and for decades it and its lessee, the Central Rail Road &amp; Banking Company of Georgia, had southwest Georgia to themselves, with almost no government rules. Sumter County people believed their rates were exorbitant and discriminatory, and Hawkins, a lawyer, banker and civic leader, was chief among those who protested through the 1870s and early 1880s and called for a strong state railroad commission. The Central reportedly answered by taking the name Americus off its system maps and calling the town Way Station No. 9. Hawkins stayed president of the Americus, Preston &amp; Lumpkin and then the SAM until the foreclosure of 1895.</p>')
rep('Cordele is named for Hawkins&rsquo;s wife and daughter, both called Cordelia,',
    'Cordele, founded in 1888, is named for Cordelia, Hawkins&rsquo;s eldest daughter (the railroad&rsquo;s history adds that his wife was a Cordelia too),')
rep('The passenger side came back a century later: founders spent two years finding and restoring cars,',
    'The passenger side came back a century later: in 1999 the state began buying parts of the old SAM main line and rebuilding the track, founders spent two years finding and restoring cars,')
rep('<li><b>2000</b><span>The excursion founders begin gathering cars.',
    '<li><b>1999</b><span>The state begins buying parts of the old SAM main line to run trains on it again.</span></li><li><b>2000</b><span>The excursion founders begin gathering cars.')

# 3. The 2027 trips: projected price lines and See live pricing --------------------------------------------------------
rep('the Chairman&rsquo;s car only on April 10, June 5, July 10, July 24 and October 30.</p>',
    'the Chairman&rsquo;s car only on April 10, June 5, July 10, July 24 and October 30.</p>'
    + fare('$33.99 to $123.99', '$33.99 children 2 to 12 in coach, $43.99 adults, $40.99 seniors 62 and up and military, $53.99 Deluxe, $93.99 Premium, $123.99 Chairman&rsquo;s'))
rep('data-amx-book="flyer">Book a Presidential Flyer<span', 'data-amx-book="flyer">See live pricing<span')
rep('<p>Families ride behind Thomas the Tank Engine. The 2026 event ran on three March weekends too.</p>',
    '<p>Families ride behind Thomas the Tank Engine. Grounds are open 9 am to 4 pm, with 30 minute train rides at 10, 11, 12, 1:30, 2:30 and 3:30, and the ride does not go to Plains. The 2026 event ran on three March weekends too.</p>'
    '<p class="amx-trip__fare"><b>$24</b> projected price a person, ages 1 and up. Tickets are sold on the railroad&rsquo;s Thomas page, not FareHarbor.</p>')
rep('earlier years also brought trains for the Watermelon Festival.</p></div></li>',
    'earlier years also brought trains for the Watermelon Festival.</p>'
    + fare('$33.99 to $123.99', 'coach from $33.99 for children 2 to 12 and $43.99 for adults; Deluxe and Premium on every trip; Chairman&rsquo;s on the Peanut Express and the Fireworks train', several=True)
    + '<div class="amx-trip__act">' + btn(692432, 'plains-express', 'Plains Express') + btn(665255, 'sumter-explorer', 'Sumter Explorer', go=False)
    + btn(665209, 'peanut-express', 'Peanut Express', go=False) + btn(664238, 'fireworks', 'Plains, Train and Fireworks', go=False) + '</div></div></li>')
rep('<div class="amx-trip__n"><b>21</b><span>and up evenings</span></div>', '<div class="amx-trip__n"><b>10</b><span>evenings in 2027</span></div>')
rep('The Murder Mystery Dinner Train boards at 329 South Jackson St. in Americus at 5 pm, leaves at 5:30 and lasts about two and a half hours.',
    'Only the Wine and Cheese Train is 21 and up; on the Valentine&rsquo;s and Murder Mystery trains children 2 to 12 can ride coach without dinner. The Murder Mystery Dinner Train leaves from 329 South Jackson St. in Americus: check-in from 4:45 pm, boarding at 5:30, departure at 6 and back at 8:30.')
rep('and the October 31 Halloween Express to Trunk or Treat in Plains $43.99 to $123.99.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="wine">Alert me for Wine and Cheese</button></div>',
    'and the October 31 Halloween Express to Trunk or Treat in Plains $43.99 to $123.99.</p>'
    + fare('$17 to $243.99', '2027 fares: Valentine&rsquo;s $17 and $27 ride only, $136.99 dinner, $236.99 in the Dearing; Wine and Cheese $94.99; Murder Mystery $25 and $35 in coach, $143.99 dinner, $243.99 in the Dearing', several=True)
    + '<div class="amx-trip__act">' + btn(664233, 'valentine', 'Valentine&rsquo;s Dinner') + btn(664216, 'wine-book', 'Wine and Cheese', go=False)
    + btn(664194, 'mystery', 'Murder Mystery', go=False) + '<button type="button" class="amx-btn" data-amx-alert="wine">Alert me for Wine and Cheese</button></div>')
rep('<p>The railroad&rsquo;s day for rail enthusiasts in Cordele. The 2026 festival was November 14.</p></div></li>\n</ol>',
    '<p>The railroad&rsquo;s day for rail enthusiasts in Cordele, with one hour round trips from Cordele at 10:15, 11:45 and 1:15. The 2026 festival was November 14.</p>'
    + fare('$25', 'a person, any age')
    + '<div class="amx-trip__act">' + btn(665259, 'railfan') + '</div></div></li>\n</ol>\n' + DISC)
rep('<h3 class="amx-h3">Four classes, one 1949 train</h3>', '<h3 class="amx-h3" id="fares">Four classes, one 1949 train</h3>')

# 4. FAQ ----------------------------------------------------------------------------------------------------------
faq(1, '<p>Yes. The Cordele Holiday Train runs', f'<p>Yes. The <a href="{HOLIDAY}">Cordele Holiday Train</a> runs')
faq(1, 'The Plains Christmas Lighting train (November 28) and Candy Cane Express (December 4 and 5) have already run.',
    f'The <a href="{PLAINSX}">Plains Christmas Lighting</a> train (November 28) and <a href="{CANDY}">Candy Cane Express</a> (December 4 and 5) have already run.')
faq(2, 'Tax and handling are added at checkout.</p>', 'Tax and handling are added at checkout. The <a href="#fares">fare table</a> has every class.</p>')
faq(3, '<p>It is a one hour ride for kids.', f'<p>The <a href="{HOLIDAY}">Cordele Holiday Train</a> is a one hour ride for kids.')
rep('On December 8, 2026, eleven of fourteen departures were bookable on FareHarbor.', 'On December 9, 2026, eleven of fourteen departures were bookable on FareHarbor.', 2)  # FAQ and FAQPage
faq(8, 'all plus tax and handling.</p>', 'all plus tax and handling. The <a href="#fares">fare table</a> has every class side by side.</p>')

# 5. Sources ------------------------------------------------------------------------------------------------------
rep('<li><a href="https://fareharbor.com/embeds/book/samshortline/items/664226/?full-items=yes&amp;flow=no" target="_blank" rel="noopener">Cordele Holiday Train on FareHarbor<span',
    f'<li><a href="{NGE}" target="_blank" rel="noopener">New Georgia Encyclopedia: Cordele<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{FH.format(664226)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Cordele Holiday Train on FareHarbor<span')
rep('Dates, fares, timetable, boarding and parking come from samshortline.com and the trip notes on its FareHarbor listings, checked December 8, 2026; history from the railroad&rsquo;s History of the SAM and railroad car pages.',
    'Dates, fares, timetable, boarding and parking come from samshortline.com and the trip notes, calendars and booking pages of its FareHarbor listings, checked December 9, 2026; history from the railroad&rsquo;s History of the SAM and railroad car pages and the New Georgia Encyclopedia&rsquo;s article on Cordele.')

# 6. Dates checked, publish date, breadcrumb contrast, 24px alert buttons ----------------------------------------------
rep('Cordele, Georgia &middot; Updated December 8, 2026 &middot;', 'Cordele, Georgia &middot; Updated December 9, 2026 &middot;')
s = s.replace('checked December 8, 2026', 'checked December 9, 2026')   # glance panel and fare table notes, all re-read today
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08T08:00:00-05:00"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
# the trips' offers point at their FareHarbor items, so museumLd prices each Christmas Event from them
rep('"url": "https://www.samshortline.com/cordeleholidaytrain", "availability"', f'"url": "{FH.format(664226).replace("&amp;", "&")}", "availability"', 3)
rep('"url": "https://www.samshortline.com/presidentialflyer", "availability"', f'"url": "{FH.format(664184).replace("&amp;", "&")}", "availability"', 6)
# the seat board: struck-out times at the mute ink (3.9 to 1 before), every time link at least 24px tall
rep('.sam-gone{display:block;color:#8a7f75;font-size:14px}', '.sam-gone{display:block;color:#5f554f;font-size:14px}')
rep('.sam-slots a{display:inline-block;margin:0 10px 4px 0;font-weight:800;color:var(--red)!important}',
    '.sam-slots a{display:inline-block;min-height:24px;line-height:24px;margin:0 10px 4px 0;font-weight:800;color:var(--red)!important}')
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(m.group(1))
assert 'December 8' not in re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', s), 'a December 8 date is left'

def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'asn-ref=rallytakesthetrain-usd', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')), a[:160]
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest()[:16], len(src), 'new', hashlib.sha256(s.encode()).hexdigest()[:16], len(s))
