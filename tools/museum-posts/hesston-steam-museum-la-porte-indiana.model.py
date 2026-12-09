PUBLISH_AT = "2026-12-09T08:57:00-08:00"   # publish moment, Pacific (playbook section 8, step 10); the lead sets it
# Hesston Steam Museum guide to the Colebrookdale standard (Dec 9 2026, batch 6, museum agent B). Every edit is a find
# and replace on the stored post body (hesston-steam-museum-la-porte-indiana.prev.html) that must match exactly as many
# times as given. Run: python3 tools/museum-posts/hesston-steam-museum-la-porte-indiana.model.py [publish moment]
# (writes the .html beside it)
#
# Research, December 9 2026: FareHarbor company hesston, every item's calendar for December 2026 to December 2027.
# Santa's Candy Cane Express (715919): Saturday December 12 and Sunday December 13, one all-day availability each
# (2044509915, 2044509916), "Open 12pm to 4pm"; fares on the December 12 book page: $9 ages 13+, $5 ages 4 to 12,
# free 3 and under on each of the three railroads (narrow gauge, vintage amusement steam train, small train). No other
# item has a date before December 2027. hesston.org/plan: open-air coach $9 over 13 and $5 under 13, "Special event
# trains are a premium ticket" (no posted price for the Steam & Power Show or the Ghost Train). History: hesston.org
# History and Shay 7 pages, and the National Register nomination for the Wright House in Sumpter, Oregon (NPGallery),
# for the Oregon Lumber Company and its Sumpter Valley Railroad.
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'hesston-steam-museum-la-porte-indiana'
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

RIDE = '/christmas-train-rides/indiana/santas-candy-cane-express-hesston'
TAIL = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FH = lambda pk: f'https://fareharbor.com/embeds/book/hesston/items/{pk}/{TAIL}'
FHJ = lambda pk: f'https://fareharbor.com/embeds/book/hesston/items/{pk}/?asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd&full-items=yes&flow=no'
ATTR = 'target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
NEWTAB = '<span class="rtt-sr"> (opens in a new tab)</span>'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
SHAY = 'https://hesston.org/-shay7'
NRHP = 'https://npgallery.nps.gov/GetAsset/7014f72a-eee0-4f63-8b9c-462336ddecea'
CCX_CAL = 'https://fareharbor.com/embeds/book/hesston/items/715919/calendar/2026/12/' + TAIL
FARE_RIDE = ('<p class="amx-trip__fare"><b>$5 to $9</b> projected price a ride: $9 ages 13 and up, $5 ages 4 to 12, 3 and under '
             'free. Select the button below to see live pricing.</p>')

# 1. Header line, glance panel ----------------------------------------------------------------------------------------
rep('La Porte (Hesston), Indiana &middot; Updated December 8, 2026 &middot;', 'La Porte (Hesston), Indiana &middot; Updated December 9, 2026 &middot;')
rep('as the museum posts them on hesston.org and FareHarbor, checked December 8, 2026.', 'as the museum posts them on hesston.org and FareHarbor, checked December 9, 2026.')
rep('<li>Two and a half mile dual-gauge line</li>', '<li>Two mile dual-gauge line</li>')   # hesston.org exhibits: "a 2 mile line"

# 2. Christmas section: one card for the train, then the three railroads, each with its projected price ---------------
rep('Read from the museum&rsquo;s FareHarbor calendar on December 8, 2026: both remaining days were open for booking,',
    'Read from the museum&rsquo;s FareHarbor calendar on December 9, 2026: both remaining days were open for booking,')
rep('<ol class="amx-list" role="list">\n<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>miles of woods</span></div>',
    '<ol class="amx-list" role="list">\n'
    '<li class="amx-trip amx-trip--xmas" id="ride-candy-cane-express"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b">'
    '<h3>Santa&rsquo;s Candy Cane Express</h3><p class="amx-trip__k">Saturday, December 12 and Sunday, December 13, 2026, noon to 4 pm Central</p>'
    '<p>Santa in a real railroad caboose, hot cocoa at Doc&rsquo;s Soda Fountain, then a ride in open or enclosed coaches. '
    'Each FareHarbor day covers every departure from noon to 4 pm, and each of the three railroads below is its own ticket. '
    'There is no admission charge, and parking is free.</p>' + FARE_RIDE +
    f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{FH(715919)}" {ATTR} data-amx-book="ccx">See live pricing{NEWTAB}</a>'
    f'<a class="amx-link" href="{RIDE}">Santa&rsquo;s Candy Cane Express in Hesston: our full guide</a></div></div></li>\n</ol>\n'
    '<h3 class="amx-h3">Pick your railroad</h3>\n'
    '<ol class="amx-list" role="list">\n<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>miles of woods</span></div>')
rep('<p class="amx-trip__k">$9 ages 13 and up, $5 ages 4 to 12, free 3 and under</p>', '', 3)
rep('it is the best pick for grown-ups who want real narrow gauge.</p>', 'it is the best pick for grown-ups who want real narrow gauge.</p>' + FARE_RIDE)
rep('Low cars, short legs welcome, and a good second ride after the narrow gauge.</p>', 'Low cars, short legs welcome, and a good second ride after the narrow gauge.</p>' + FARE_RIDE)
rep('the museum refunds those tickets if it does not run.</p>', 'the museum refunds those tickets if it does not run.</p>' + FARE_RIDE)
rep(f'<a class="amx-btn amx-btn--go" href="{CCX_CAL}" {ATTR} data-amx-book="ccx-cal">Book the Candy Cane Express{NEWTAB}</a>',
    f'<a class="amx-btn" href="{FH(715919)}" {ATTR} data-amx-book="ccx-cal">See live pricing{NEWTAB}</a>')
rep(f'<a class="amx-btn" href="{CCX_CAL}" {ATTR} data-amx-book="ccx-14">Pick this train when booking{NEWTAB}</a>',
    f'<a class="amx-btn" href="{FH(715919)}" {ATTR} data-amx-book="ccx-14">See live pricing{NEWTAB}</a>')
rep(f'<a class="amx-btn" href="{CCX_CAL}" {ATTR} data-amx-book="ccx-7">Pick this train when booking{NEWTAB}</a>',
    f'<a class="amx-btn" href="{FH(715919)}" {ATTR} data-amx-book="ccx-7">See live pricing{NEWTAB}</a>')
rep('</div></div></li></ol>\n<div class="amx-tbl"><table><caption class="rtt-sr">Santa&rsquo;s Candy Cane Express fares, December 2026</caption>',
    '</div></div></li></ol>\n' + DISC + '\n<h3 class="amx-h3" id="fares">What the Candy Cane Express costs</h3>\n'
    '<div class="amx-tbl" tabindex="0" role="region" aria-label="Santa&rsquo;s Candy Cane Express fares"><table><caption class="rtt-sr">Santa&rsquo;s Candy Cane Express fares, December 2026</caption>')
rep('and no-shows pay full price.</p>',
    f'and no-shows pay full price. The day itself, Santa and the soda fountain are in our <a href="{RIDE}">Santa&rsquo;s Candy Cane Express guide</a>.</p>')
rep(f'<a class="amx-btn" href="{RIDE}">Our Candy Cane Express guide</a>', f'<a class="amx-btn" href="{RIDE}">Santa&rsquo;s Candy Cane Express in Hesston: dates and tickets</a>')
rep('toy offer from the museum&rsquo;s Candy Cane Express page and its FareHarbor listing, read December 8, 2026.',
    'toy offer from the museum&rsquo;s Candy Cane Express page and its FareHarbor listing, read December 9, 2026.')

# 3. History: Shay No. 7 (the hook's facts, in more depth) --------------------------------------------------------------
rep('drove a golden spike to finish it in July 1982.</p>',
    'drove a golden spike to finish it in July 1982.</p>\n'
    '<h3 class="amx-h3">Shay No. 7, the last of its kind</h3>\n'
    '<p>The biggest engine on the grounds came from much farther away. The Lima Locomotive Works in Lima, Ohio finished it as '
    'shop number 3345 in November 1929: the last three foot gauge Shay built, number 2,759 of the 2,767 Shays Lima turned out. '
    'It weighs 67 tons, and like every Shay it has its pistons standing upright on one side, turning a geared shaft that drives '
    'every wheel, so it can pull heavy loads up steep grades and around tight curves at about 15 miles an hour. It first worked '
    'for the New Mexico Lumber Company, was repossessed when the payments stopped, and went to the Oregon Lumber Company&rsquo;s '
    'Sumpter Valley Railroad in eastern Oregon, a narrow gauge line that David Eccles and his partners in the lumber company began '
    'in 1890 to bring logs from their timber west of Baker City to the company&rsquo;s mill there. Elliott Donnelley bought the '
    'Shay in 1960. After a short stay at the Black Hills Central in South Dakota it was trucked to Hesston, rebuilt over five '
    'years and unveiled in 1975, and it ran for ten years until the 1985 fire.</p>')
rep('<li><b>1975</b><span>August 30: the restored Shay is dedicated.</span></li>',
    '<li><b>1975</b><span>August 30: the restored Shay, built in 1929, is dedicated.</span></li>')

# 4. The other trips: projected price lines, See live pricing, alerts first (no 2027 dates on sale yet) ------------------
rep('The 2027 calendar was not posted yet on December 8, 2026; this is how the 2026 season ran.</p>',
    'The 2027 calendar was not posted yet on December 9, 2026, on hesston.org or FareHarbor; this is how the 2026 season ran.</p>')
rep('<p>Open-air coach fares are $9 for ages 13 and up and $5 for children, on any of the three railroads. A newly upgraded',
    '<p>Open-air coach fares are the same on any of the three railroads. A newly upgraded')
rep('with fares and charters not announced yet. Buy online ahead or at the depot.</p>',
    'with fares and charters not announced yet. Buy online ahead or at the depot.</p>'
    '<p class="amx-trip__fare"><b>$5 to $9</b> projected price a ride in an open-air coach: $9 ages 13 and up, $5 under 13. Select a button below to see live pricing once the 2027 dates open.</p>')
rep(f'<a class="amx-btn" href="{FH(715109)}" {ATTR} data-amx-book="regular">Train tickets on FareHarbor{NEWTAB}</a><button type="button" class="amx-btn" data-amx-alert="spring-2027">Alert me for opening day</button>',
    f'<button type="button" class="amx-btn amx-btn--go" data-amx-alert="spring-2027">Alert me for opening day</button><a class="amx-btn" href="{FH(715109)}" {ATTR} data-amx-book="regular">See live pricing{NEWTAB}</a>')
rep('It sells as an admission package, so it costs more than a normal Saturday.</p>',
    'It sells as an admission package, so it costs more than a normal Saturday.</p>'
    '<p class="amx-trip__fare"><b>Projected price not posted yet:</b> the museum sells the show as a campus admission package and calls special event trains a premium ticket. Select a button below to see live pricing once the 2027 dates open.</p>')
rep(f'<a class="amx-btn" href="{FH(715779)}" {ATTR} data-amx-book="show">Show admission on FareHarbor{NEWTAB}</a><button type="button" class="amx-btn" data-amx-alert="show-2027">Alert me for the 2027 show</button>',
    f'<button type="button" class="amx-btn amx-btn--go" data-amx-alert="show-2027">Alert me for the 2027 show</button><a class="amx-btn" href="{FH(715779)}" {ATTR} data-amx-book="show">See live pricing{NEWTAB}</a>')
rep('See <a href="/blog/halloween-train-ride-indiana">Halloween train rides in Indiana</a> for more.</p>',
    'See <a href="/blog/halloween-train-ride-indiana">Halloween train rides in Indiana</a> for more.</p>'
    '<p class="amx-trip__fare"><b>Projected price not posted yet:</b> the museum calls special event trains a premium ticket. Select a button below to see live pricing once the 2027 dates open.</p>')
rep(f'<a class="amx-btn" href="{FH(715911)}" {ATTR} data-amx-book="ghost">Ghost Train on FareHarbor{NEWTAB}</a><button type="button" class="amx-btn" data-amx-alert="ghost-2027">Alert me for October</button>',
    f'<button type="button" class="amx-btn amx-btn--go" data-amx-alert="ghost-2027">Alert me for October</button><a class="amx-btn" href="{FH(715911)}" {ATTR} data-amx-book="ghost">See live pricing{NEWTAB}</a>')
rep('Alert me for October</button><a class="amx-btn" href="' + FH(715911) + f'" {ATTR} data-amx-book="ghost">See live pricing{NEWTAB}</a></div></div></li></ol>',
    'Alert me for October</button><a class="amx-btn" href="' + FH(715911) + f'" {ATTR} data-amx-book="ghost">See live pricing{NEWTAB}</a></div></div></li></ol>' + DISC)

# 5. FAQ (visible text, then the FAQPage text where it is the same) ----------------------------------------------------
faq(1, 'Both remaining days were open on FareHarbor on December 8.', 'Both remaining days were open on FareHarbor on December 9.')
rep('Both remaining days were open on FareHarbor on December 8.', 'Both remaining days were open on FareHarbor on December 9.')   # FAQPage text
faq(1, f'<a href="{RIDE}">Our Candy Cane Express guide</a> has more.', f'<a href="{RIDE}">Our Santa&rsquo;s Candy Cane Express guide</a> has more.')
faq(2, 'special events such as the Labor Day show are priced on their own.</p>',
    'special events such as the Labor Day show are priced on their own. The <a href="#fares">fare table</a> has every rider.</p>')
faq(3, 'During Santa&rsquo;s Candy Cane Express trains run from noon to 4 pm.',
    f'During <a href="{RIDE}">Santa&rsquo;s Candy Cane Express</a> trains run from noon to 4 pm.')
rep('Shay No. 7 is a geared logging steam locomotive.',
    'Shay No. 7 is a geared logging steam locomotive, the last three foot gauge Shay ever built (Lima Locomotive Works, November 1929), which hauled logs on the Sumpter Valley Railroad in Oregon before it came to Hesston.', 2)

# 6. Sources ----------------------------------------------------------------------------------------------------------
rep(f'<li><a href="https://hesston.org/history" target="_blank" rel="noopener">Hesston Steam Museum: History{NEWTAB}</a></li>',
    f'<li><a href="https://hesston.org/history" target="_blank" rel="noopener">Hesston Steam Museum: History{NEWTAB}</a></li>'
    f'<li><a href="{SHAY}" target="_blank" rel="noopener">Hesston Steam Museum: Shay 7 Logging Locomotive{NEWTAB}</a></li>'
    f'<li><a href="{NRHP}" target="_blank" rel="noopener">National Register of Historic Places nomination: Wright House, Sumpter, Oregon (the Oregon Lumber Company and the Sumpter Valley Railroad){NEWTAB}</a></li>')
rep(f'<li><a href="{CCX_CAL}" {ATTR}>Santa&rsquo;s Candy Cane Express on FareHarbor', f'<li><a href="{FH(715919)}" {ATTR}>Santa&rsquo;s Candy Cane Express on FareHarbor')
rep('Dates, open days, fares and rules come from the museum&rsquo;s own pages and its FareHarbor listings, read December 8, 2026. History is from the museum&rsquo;s History page, with a few details first found on Wikipedia.',
    'Dates, open days, fares and rules come from the museum&rsquo;s own pages and its FareHarbor listings, read December 9, 2026. History is from the museum&rsquo;s History and Shay 7 pages, with a few details first found on Wikipedia; the Oregon Lumber Company and its Sumpter Valley Railroad are from the National Register nomination for the Wright House in Sumpter, Oregon.')

# 7. Structured data: publish date, fares from FareHarbor (a free infant fare is not the low price), commission links ---
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
rep('"lowPrice": 0, "highPrice": 9, "priceCurrency": "USD", "url": "https://fareharbor.com/embeds/book/hesston/items/715919/calendar/2026/12/"',
    f'"lowPrice": 5, "highPrice": 9, "priceCurrency": "USD", "url": "{FHJ(715919)}"')
rep('"lowPrice": 0, "highPrice": 9, "priceCurrency": "USD", "url": "https://hesston.org/plan"',
    f'"lowPrice": 5, "highPrice": 9, "priceCurrency": "USD", "url": "{FHJ(715109)}"')
rep('{"@type": "Offer", "url": "https://hesston.org/ghosttrain", "availability": "https://schema.org/PreOrder"}',
    f'{{"@type": "Offer", "url": "{FHJ(715911)}", "availability": "https://schema.org/PreOrder"}}')

# 8. Breadcrumb contrast (playbook 9c) and 24px alert buttons -----------------------------------------------------------
rep('.rtt-post.rtt-post.amx-page .hsx-board .hsx-gone{opacity:.55;background:transparent;border-style:dashed;cursor:default}',
    '.rtt-post.rtt-post.amx-page .hsx-board .hsx-gone{color:#5f554f!important;background:transparent;border-style:dashed;cursor:default}')   # axe: 3.8 to 1 at opacity .55
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(m.group(1))
assert 'December 8' not in re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', s), 'a December 8 date is left'
assert 'items/715919/calendar' not in s, 'a calendar link is left'

def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest()[:16], len(src), 'new', hashlib.sha256(s.encode()).hexdigest()[:16], len(s))
