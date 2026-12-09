# Ma & Pa Railroad Heritage Village (Muddy Creek Forks, PA) guide to the Colebrookdale standard, Dec 9 2026 (museum
# agent B). The post already had the A&M design (amx-page, Dec 8), so every edit is a find and replace on the stored
# body (<slug>.prev.html) that must match exactly as many times as given.
# Run: python3 tools/museum-posts/<slug>.model.py [publish moment]   (writes <slug>.html beside it)
#
# Research, December 9 2026:
#   FareHarbor company maandparailroad: the item list and every item's calendar for December 2026 to December 2027.
#   Christmas City Express (670044) has ten departures left; only three showed seats (December 13 at 1:30 pm, four;
#   December 19 at 3:30 pm, two; December 20 at 5:30 pm, one), the other seven showed none, none marked sold out. No
#   2027 dates are posted for any other item yet. Book page of December 13 at 1:30 pm: Adults 13+ $20, Children 3 to 12
#   $15, Infants 2 and under free (FareHarbor adds 6%: $21.20 and $15.90).
#   maandparailroad.com home page (hours, the 2026 calendar, Christmas City Express prices and what is included) and
#   the society's history sheet, homeschool/historypromo.pdf ("The Maryland & Pennsylvania Railroad Heritage Village
#   at Muddy Creek Forks, PA": the narrow gauge Peach Bottom Railway reached the village in December 1874; Maryland
#   Central to Baltimore 1884; standard gauge and the Ma & Pa in 1901; Alexander M. Grove bought 160 acres in 1888,
#   rebuilt the mill as a roller mill, built the store, the grain elevator and the York Eastern Telephone Company; the
#   Baltimore City Dairy milk house and the cannery; six daily passenger trains; the Historic District listing). The
#   site's other pages answer automated requests with a browser check, so they were not reread; the facts already on
#   the page from them (checked December 8) are kept as they were.
#   National Register nomination, Muddy Creek Bridge, Maryland and Pennsylvania Railroad (Railroad Resources of York
#   County MPS, reference 95000540, National Archives catalog 71994105): Peach Bottom Railway Company founded 1858;
#   merged with the Maryland Central Railway to form the Maryland and Pennsylvania Railroad in February 1901; the Pratt
#   through truss over Muddy Creek, built about 1909, the only bridge of its type on the Pennsylvania part of the line;
#   freight declined after World War II and this section was abandoned during the 1970s.
import hashlib, html as H, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'ma-and-pa-railroad-heritage-village-muddy-creek-forks-pennsylvania'
URL = 'https://www.rallytakesthetrain.com/museums/' + slug
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else '2026-12-09T02:05:00-08:00'   # publish moment, Pacific (step 10)


def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)


FH = lambda pk: f"https://fareharbor.com/embeds/book/maandparailroad/items/{pk}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
def btn(pk, key, text='See live pricing', go=True):
    return f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{text}{SR}</a>'
CCE = '/christmas-train-rides/pennsylvania/christmas-city-express-muddy-creek-forks'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
CHIP = lambda av: f'https://fareharbor.com/embeds/book/maandparailroad/items/670044/availability/{av}/book/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'

# 0. top ------------------------------------------------------------------------------------------------------------
rep('Muddy Creek Forks, Pennsylvania &middot; Updated December 8, 2026 &middot;', 'Muddy Creek Forks, Pennsylvania &middot; Updated December 9, 2026 &middot;')

# 1. Christmas: one card with the projected price and its own commission button; the seat board re-read on Dec 9 ----
rep('Groups are small, and the railroad says advance tickets are required because so few are sold.</p>\n<div class="mp-xgrid">',
    'Groups are small, and the railroad says advance tickets are required because so few are sold.</p>\n'
    '<ol class="amx-list" role="list"><li class="amx-trip amx-trip--xmas" id="ride-christmas-city-express"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b">'
    '<h3>Christmas City Express</h3><p class="amx-trip__k">Saturday, December 12 at 5 and 7 pm; Sunday, December 13 at 1:30 and 3:30 pm; Saturday, December 19 at 11:30 am, 1:30 and 3:30 pm; Sunday, December 20 at 1:30, 3:30 and 5:30 pm</p>'
    '<p>About two hours at the village, starting in the A.M. Grove store at 1258 Muddy Creek Forks Road: carols at the player piano and crafts, the Christmas City Express story read in the mill, a keepsake ornament, the motorcar ride on the old Ma &amp; Pa main line, then Santa, hot chocolate and cookies back in the village. The 5 and 7 pm trains ride after dark.</p>'
    '<p class="amx-times">On December 9 the booking calendar showed seats at three departures: four at 1:30 pm on December 13, two at 3:30 pm on December 19 and one at 5:30 pm on December 20. The other seven showed no seats left, though none was marked sold out.</p>'
    '<p class="amx-trip__fare"><b>$15 to $20</b> projected price: adults 13 and up $20, children 3 to 12 $15, under 3 free on a lap, plus FareHarbor&rsquo;s handling fee. Select the button below to see live pricing.</p>'
    f'<div class="amx-trip__act">{btn(670044, "christmas-city-express")}<a class="amx-link" href="{CCE}">Christmas City Express in Muddy Creek Forks: our full guide</a></div></div></li></ol>\n'
    '<div class="mp-xgrid">')
rep('<h3 class="amx-h3">Seats still open after December 8</h3>', '<h3 class="amx-h3">Pick a departure</h3>')
rep('<ul class="mp-days" role="list"><li class="mp-d mp-d--past"><b>Sat, Dec. 5</b><span>5:00 pm sold out, 7:00 pm ran</span></li><li class="mp-d mp-d--past"><b>Sun, Dec. 6</b><span>1:30 pm ran, 3:30 pm sold out</span></li>',
    '<ul class="mp-days" role="list">')
rep('>1:30 pm <em>nine left</em><span class="rtt-sr">', '>1:30 pm <em>four left</em><span class="rtt-sr">')
rep('>5:30 pm <em>five left</em><span class="rtt-sr">', '>5:30 pm <em>one left</em><span class="rtt-sr">')
rep('<p>On December 8 FareHarbor showed every remaining departure open to book. The railroad&rsquo;s own home page flagged the tight ones: nine tickets left at 1:30 pm on December 13, two at 3:30 pm on December 19 and five at 5:30 pm on December 20. Tap a time to go straight to that departure.</p>',
    '<p>Tap a time to go straight to that departure. On December 9 only the three marked times showed seats on FareHarbor; the others showed none left, and seats can come back, so the booking page is the one to trust.</p>')
rep(f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/maandparailroad/items/670044/calendar/2026/12/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="christmas-city-express">Christmas City Express on FareHarbor{SR}</a><a class="amx-link" href="/christmas-train-rides/pennsylvania/christmas-city-express-muddy-creek-forks">Our Christmas City Express ride page</a><button type="button" class="amx-link" data-amx-alert="christmas">Email me when 2027 tickets open</button></div></div></div>',
    f'<div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="christmas">Email me when 2027 tickets open</button><a class="amx-link" href="{CCE}">Christmas City Express in Muddy Creek Forks: dates and tickets</a></div></div></div>\n{DISC}')
rep('<tr><th scope="row">Adult, 13 and up</th><td>$20</td><td>Plus FareHarbor&rsquo;s online handling fee</td></tr>',
    '<tr><th scope="row">Adult, 13 and up</th><td>$20</td><td>Plus FareHarbor&rsquo;s online handling fee ($21.20 in all on December 9)</td></tr>')
rep('<h3 class="amx-h3">What the Christmas program costs</h3>', '<h3 class="amx-h3" id="xmas-fares">What the Christmas program costs</h3>')
rep('program, prices and policies from the railroad&rsquo;s events calendar and home page. Checked December 8, 2026.</p></section>',
    'program, prices and policies from the railroad&rsquo;s events calendar and home page. Checked December 9, 2026.</p></section>')

# 2. History: the village the railroad made, from the society's history sheet and the National Register --------------
rep('kept looking much as it did around 1915.</p>\n<h3 class="amx-h3">Baltimore to York the long way round</h3>',
    'kept looking much as it did around 1915.</p>\n'
    '<h3 class="amx-h3">A village the railroad made</h3>'
    '<p>In December 1874 the narrow gauge Peach Bottom Railway reached Muddy Creek Forks. Until then the farms here could do little more than feed themselves and grind their grain at the mill, because getting goods to market was slow and costly; now York was a short, easy trip. The Maryland Central Railroad opened a connection to Baltimore in 1884, and in 1901 the two lines were rebuilt to standard gauge and joined as the Maryland &amp; Pennsylvania Railroad, which put the farms of York, Harford and Baltimore Counties within reach of national markets.</p>'
    '<p>In 1888 a young businessman named Alexander M. Grove bought 160 acres at the Forks and set about rebuilding the village around the railroad. He turned the old two-story stone-ground mill into a three-floor roller mill, added a grain elevator to buy local wheat and ship it out by rail, and built a store that sold everything from food and fabric to dynamite and farm machinery, along with seed, fertilizer and coal. By the turn of the century he had started his own telephone company, the York Eastern. The Baltimore City Dairy built a milk house here to keep milk cold until the train came, a cannery prepared vegetables for market, and dairy farming, impossible without fast transport, became a big business. Six passenger trains a day made a day in York or Baltimore easy, and the store took in reapers and mowers by rail, and even bananas and pineapples.</p>'
    '<p>For most of its way through York County the line follows the Muddy Creek valley, and downstream, in Lower Chanceford and Peach Bottom Townships, it crossed the creek on a Pratt through truss bridge built about 1909, when the railroad was replacing its first wooden trestles. It is the only bridge of its kind on the Pennsylvania part of the Ma &amp; Pa and the only one on the route that actually crosses the creek, and it is listed on the National Register on its own. Freight fell off after World War II, and the line through southern York County was abandoned during the 1970s. The village around the store stayed much as it had been.</p>\n'
    '<h3 class="amx-h3">Baltimore to York the long way round</h3>')

# 3. The rest of the year: projected price lines and See live pricing on every trip's own item ----------------------
rep(f'Arrive 15 minutes before your departure.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{FH(690381)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="motorcar">Scenic Motorcar Ride on FareHarbor{SR}</a><button type="button" class="amx-link" data-amx-alert="sundays">Tell me when Sunday rides open</button></div>',
    f'Arrive 15 minutes before your departure.</p><p class="amx-trip__fare"><b>$7 to $10</b> projected price: adults $10, children $7, under 3 free; online orders add $1 a ticket. The 2027 Sundays are not on the booking calendar yet; select the button below to see live pricing.</p><div class="amx-trip__act">{btn(690381, "motorcar")}<button type="button" class="amx-link" data-amx-alert="sundays">Tell me when Sunday rides open</button></div>')
rep(f'Extra pumpkins for adults and children under 3 are sold separately.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{FH(670039)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="pumpkin">Pumpkin Patch on FareHarbor{SR}</a>',
    f'Extra pumpkins for adults and children under 3 are sold separately.</p><p class="amx-trip__fare"><b>$8</b> projected price per rider, a pumpkin included in every child&rsquo;s ticket. The 2027 weekend is not posted yet; select the button below to see live pricing.</p><div class="amx-trip__act">{btn(670039, "pumpkin")}')
rep(f'at the regular motorcar fares.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{FH(670040)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="foliage">Fall Foliage ride on FareHarbor{SR}</a>',
    f'at the regular motorcar fares.</p><p class="amx-trip__fare"><b>$7 to $10</b> projected price: adults $10, children $7, under 3 free. The 2027 dates are not posted yet; select the button below to see live pricing.</p><div class="amx-trip__act">{btn(670040, "foliage")}')
rep(f'Both starts sold out in 2026.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{FH(724305)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="river-to-rails">River to Rails on FareHarbor{SR}</a>',
    f'Both starts sold out in 2026.</p><p class="amx-trip__fare"><b>$60</b> projected price per person, plus a handling fee, for the boat, the train and lunch. The 2027 date is not posted yet; select the button below to see live pricing.</p><div class="amx-trip__act">{btn(724305, "river-to-rails")}')
rep(f'<div class="amx-trip__act"><a class="amx-link" href="https://fareharbor.com/embeds/book/maandparailroad/items/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="all">Every Ma &amp; Pa ticket on FareHarbor{SR}</a><button type="button" class="amx-link" data-amx-alert="heritage">Alert me to Railroad Heritage Day</button></div>',
    '<div class="amx-trip__act"><button type="button" class="amx-link" data-amx-alert="heritage">Alert me to Railroad Heritage Day</button></div>')
rep('<p class="amx-note">Ride details and 2026 dates from the railroad&rsquo;s 2026 events calendar and FareHarbor listings. Checked December 8, 2026.</p></section>',
    f'<p class="amx-note">Ride details and 2026 dates from the railroad&rsquo;s 2026 events calendar and FareHarbor listings. Checked December 9, 2026.</p>\n{DISC}</section>')
rep('<p class="amx-note">Prices from the railroad&rsquo;s 2026 calendar, its Train Tickets page and FareHarbor. Checked December 8, 2026.</p></section>',
    '<p class="amx-note">Prices from the railroad&rsquo;s 2026 calendar, its Train Tickets page and FareHarbor. Checked December 9, 2026. They are projected prices: the booking page has the live ones.</p></section>')

# 4. FAQ: today's seats, price answers to the fare table, the Christmas train by name to its ride page ---------------
rep('<p>Yes. The Ma &amp; Pa Railroad Heritage Village runs the Christmas City Express on three December weekends.',
    f'<p>Yes. The Ma &amp; Pa Railroad Heritage Village runs the <a href="{CCE}">Christmas City Express</a> on three December weekends.')
rep('<p>On December 8, FareHarbor showed every remaining departure open: December 12 at 5 and 7 pm, December 13 at 1:30 and 3:30 pm, December 19 at 11:30 am, 1:30 and 3:30 pm, and December 20 at 1:30, 3:30 and 5:30 pm. The railroad flagged only a few seats left at 1:30 pm on December 13, 3:30 pm on December 19 and 5:30 pm on December 20. Tickets must be bought in advance.</p>',
    f'<p>Only a few. Ten departures were left on December 9: December 12 at 5 and 7 pm, December 13 at 1:30 and 3:30 pm, December 19 at 11:30 am, 1:30 and 3:30 pm, and December 20 at 1:30, 3:30 and 5:30 pm. FareHarbor showed seats at only three of them: four at 1:30 pm on December 13, two at 3:30 pm on December 19 and one at 5:30 pm on December 20. Tickets must be bought in advance; our <a href="{CCE}">Christmas City Express in Muddy Creek Forks</a> guide has the live calendar.</p>')
rep('Groups larger than 30 can ask about a private charter.</p>',
    'Groups larger than 30 can ask about a private charter. Every ticket is in the <a href="#xmas-fares">Christmas fare table</a>.</p>')
rep('Special events such as the Christmas City Express, the Pumpkin Patch and River to Rails are priced separately.</p>',
    'Special events such as the Christmas City Express, the Pumpkin Patch and River to Rails are priced separately; every fare is in the <a href="#fares">fare table</a>.</p>')

# 5. Sources ---------------------------------------------------------------------------------------------------------
rep(f'<li><a href="https://www.facebook.com/MaAndPaRailroad" target="_blank" rel="noopener">Ma &amp; Pa Railroad Heritage Village on Facebook{SR}</a></li></ul><p>Everything on this page comes from the society&rsquo;s own website, FareHarbor listings and social pages, with Wikipedia for some railroad history. The page was reviewed and approved by the Ma &amp; Pa Railroad Preservation Society on October 22, 2026, and updated by us on December 8, 2026.</p>',
    f'<li><a href="https://www.facebook.com/MaAndPaRailroad" target="_blank" rel="noopener">Ma &amp; Pa Railroad Heritage Village on Facebook{SR}</a></li>'
    f'<li><a href="https://maandparailroad.com/homeschool/historypromo.pdf" target="_blank" rel="noopener">The Maryland &amp; Pennsylvania Railroad Heritage Village at Muddy Creek Forks, PA (the society&rsquo;s history sheet, PDF){SR}</a></li>'
    f'<li><a href="https://catalog.archives.gov/id/71994105" target="_blank" rel="noopener">National Register of Historic Places nomination: Muddy Creek Bridge, Maryland and Pennsylvania Railroad (National Archives){SR}</a></li></ul>'
    '<p>Everything on this page comes from the society&rsquo;s own website, history sheet, FareHarbor listings and social pages, with the National Register nomination for the Ma &amp; Pa&rsquo;s Muddy Creek Bridge and Wikipedia for some railroad history. The page was reviewed and approved by the Ma &amp; Pa Railroad Preservation Society on October 22, 2026, and updated by us on December 9, 2026.</p>')

# 5b. Breadcrumb contrast (axe on Dec 9, 3.9 to 1): the crumb sits outside .amx-page, so the rule does not name it
rep('<style id="mp-css">', '<style id="mp-css">.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}')

# 6. Structured data: dates to the publishing moment, FAQ answers as on the page, the history citations --------------
m = re.search(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)', s)
ld = json.loads(m.group(2))
byid = {n.get('@id'): n for n in ld['@graph']}
wp, bp = byid[URL], byid[URL + '#post']
wp.update({'dateModified': PUB, 'datePublished': PUB, 'lastReviewed': PUB[:10]})
bp.update({'dateModified': PUB, 'datePublished': PUB})
bp['citation'] = ['https://maandparailroad.com/homeschool/historypromo.pdf', 'https://catalog.archives.gov/id/71994105']
plain = lambda x: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', x))).strip()
faqs = dict((f'faq-{i}', (q, a)) for i, q, a in re.findall(r'<details id="faq-(\d+)"><summary>([\s\S]*?)</summary><p>([\s\S]*?)</p></details>', s))
for q in byid[URL + '#faq']['mainEntity']:
    k = q['@id'].split('#')[1]
    q['name'], q['acceptedAnswer']['text'] = plain(faqs[k][0]), plain(faqs[k][1])
s = s[:m.start(2)] + json.dumps(ld, ensure_ascii=False) + s[m.end(2):]
assert s.count('<script type="application/ld+json">') == 1

# house rules on what this builder wrote (the kids' section keeps its own voice)
mine = s[s.index('<section class="rtt-mp-sec amx amx-trips" id="christmas"'):s.index('<nav class="rtt-route-crumb"')]
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', mine)))
for bad in ['—', '–', '!', 'magical', 'Magical', 'unforgettable', 'nestled', 'boasts', 'in the heart of', ' - ', 'December 8, 2026. The']:
    assert bad not in vis, (bad, vis[max(0, vis.find(bad) - 80):vis.find(bad) + 30])
assert 'on FareHarbor<span' not in mine[:mine.index('<details class="rtt-post__box rtt-mu-src">')], 'old button labels left (the Sources links keep theirs)'
out = os.path.join(here, slug + '.html')
open(out, 'w').write(s)
print('old', len(src), hashlib.sha256(src.encode()).hexdigest()[:12], 'new', len(s), hashlib.sha256(s.encode()).hexdigest()[:12])
