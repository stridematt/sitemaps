PUBLISH_AT = "2026-12-09T08:57:00-08:00"   # the lead sets the real moment, rebuilds and commits right before publishing
# Granite State Railway (Hobo Railroad) guide to the Colebrookdale standard (batch 6, museum agent D, Dec 9 2026). Every
# edit is a find and replace on the stored post body (granite-state-railway-lincoln-new-hampshire.prev.html, taken from
# the public ?format=json item.body stored part) that must match exactly as many times as given.
# Run: python3 tools/museum-posts/granite-state-railway-lincoln-new-hampshire.model.py [publish moment]
#   (writes the .html beside it)
#
# Research, December 9 2026. FareHarbor: company gsscenic, every item. The Santa Express is four items, one per class:
# Coach 672306, First Class 672311, Crown 761816, Premier 672314; December 11 to 23 the calendar has 13 departures on 8
# days (2 pm on Dec 11, 18, 22, 23; noon and 2 pm on Dec 12, 13, 19, 20), the same in every class. Sold out: Coach both
# Dec 12 trains (waitlist), Premier Dec 12 noon, Dec 13 2 pm and Dec 19 noon, exactly as the post's board says. Fares
# scraped from the book pages for Dec 19 and 20 (Coach $29.79 / $26.96 / toddlers free; First Class $45.53 / $40.30;
# Crown $49.73 / $43.24; Premier $54.99 / $50.80, fees included), unchanged from Dec 8. Journey to the North Pole from
# Lincoln is its own FareHarbor company (journeytothenorthpole, item 666978, a commission item in fhdn.js): early shows
# (boarding 4:15 pm) on all 8 dates, late shows (boarding 6:55 pm) on Dec 11, 12, 18 and 19; Coach $75, First Class $90,
# Premier $95, Presidential $105 (book page for Dec 18). The Lincoln train (672144) and Lincoln rail bikes (703655) have
# no date in 2027 yet, and no fare is posted anywhere, so their cards say so and offer the alert.
# History: New Hampshire DOT, "New Hampshire Railroads: Historic Context Statement" (2001, 2021 update): the Pemigewasset
# Valley Railroad, incorporated 1874 to run from Plymouth to Lincoln, built to North Woodstock in 1883, completed to
# Lincoln in 1895; built for Franconia Notch tourists, it became the Boston, Concord & Montreal's most successful branch
# hauling freight for the Lincoln and Campton mills; the Boston, Concord & Montreal itself was built north in 1848 to
# 1853. Upper Pemigewasset Historical Society: J. E. Henry's East Branch & Lincoln, the largest logging railroad in New
# England, 1893 to 1948, and the paper mill until 1980. The post said the track under the Santa Express went down in 1848
# (the railroad's own history page dates its whole 54-mile corridor to 1848); the state's history shows the Lincoln end
# is the 1883 to 1895 Pemigewasset Valley branch, so the history, timeline, highlights and FAQ now say both.
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'granite-state-railway-lincoln-new-hampshire'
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

SANTA = '/christmas-train-rides/new-hampshire/santa-express-lincoln'
JNP = '/christmas-train-rides/new-hampshire/journey-to-the-north-pole-lincoln'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHQJ = FHQ.replace('&amp;', '&')
def fhu(co, pk): return f'https://fareharbor.com/embeds/book/{co}/items/{pk}/{FHQ}'
def btn(co, pk, key, label, go=False):
    return (f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{fhu(co, pk)}" target="_blank" rel="noopener sponsored" '
            f'data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>')
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
DISC_JNP = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the FareHarbor booking page of the railroad or the Journey to the North Pole organizers in a new tab, and Rally may earn a commission at no cost to you.</p>'
NHDOT = 'https://mm.nh.gov/files/uploads/dot/remote-docs/2001-nh-railroad-context-statement.pdf'
UPHS = 'https://uphsnh.org/east-branch-and-lincoln-railroad'

# 1. Header line and glance panel ---------------------------------------------------------------------------------
rep('Lincoln, New Hampshire &middot; Updated December 8, 2026 &middot;', 'Lincoln, New Hampshire &middot; Updated December 9, 2026 &middot;')
rep('<p class="rtt-mp-checked">Times, fares and policies as the railroad posts them, checked December 8, 2026.',
    '<p class="rtt-mp-checked">Times, fares and policies as the railroad posts them, checked December 9, 2026.')
rep('<dd>Noon and 2 pm through December 23, 2026; from $29.79 adults and $26.96 children in Coach</dd>',
    f'<dd><a href="{SANTA}">Santa Express in Lincoln</a>: noon and 2 pm through December 23, 2026; from $29.79 adults and $26.96 children in Coach</dd>')
rep('<li>Track laid in 1848</li>', '<li>Track to Lincoln since 1895</li>')

# 2. Christmas section: projected prices, a button per FareHarbor item, train-named ride page links, the disclosure ----
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>60</b><span>minutes with Santa aboard</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-santa-express"><div class="amx-trip__n"><b>11</b><span>Dec</span></div>')
rep('<p class="amx-trip__fare">From $29.79 for adults and $26.96 for children 3 to 12 in Coach, up to $54.99 and $50.80 in Premier. Toddlers ride Coach free. Four classes, compared just below.</p>',
    '<p class="amx-trip__fare"><b>$26.96 to $54.99</b> projected price: Coach $29.79 ages 13 and up, $26.96 ages 3 to 12, toddlers free; up to $54.99 and $50.80 in Premier. Four classes, compared just below. Select a button below to see live pricing.</p>')
rep('<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/gsscenic/items/?flow=1489290&amp;full-items=yes&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santa-all">Compare all four classes and book<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-link" href="/christmas-train-rides/new-hampshire/santa-express-lincoln">Our Santa Express ride page</a></div>',
    '<div class="amx-trip__act">' + btn('gsscenic', 672306, 'santa-coach', 'Coach', True) + btn('gsscenic', 672311, 'santa-first', 'First Class')
    + btn('gsscenic', 761816, 'santa-crown', 'Crown') + btn('gsscenic', 672314, 'santa-premier', 'Premier')
    + f'<a class="amx-link" href="{SANTA}">Santa Express in Lincoln: our full guide</a></div>')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>evening shows</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-north-pole"><div class="amx-trip__n"><b>11</b><span>Dec</span></div>')
rep('<p class="amx-trip__k">Early show 4:30 pm (boarding from 4:15) and late show 7:10 pm (boarding from 6:55). Sundays and December 22 and 23 are early show only.</p>',
    '<p class="amx-trip__k">Early show 4:30 pm (boarding from 4:15) and late show 7:10 pm (boarding from 6:55), December 11 to 23. Sundays and December 22 and 23 are early show only. About two and a half hours.</p>')
rep('<p class="amx-trip__fare">Coach $75, First Class $90, Premier $95 and Presidential $105 a seat. Premier and Presidential are sold only in Lincoln and come with priority seating at Santa&rsquo;s Workshop; every level above Coach gives children a coloring book.</p>',
    '<p class="amx-trip__fare"><b>$75 to $105</b> projected price a seat: Coach $75, First Class $90, Premier $95 and Presidential $105. Premier and Presidential are sold only in Lincoln and come with priority seating at Santa&rsquo;s Workshop; every level above Coach gives children a coloring book. Select the button below to see live pricing.</p>')
rep('<div class="amx-trip__act"><a class="amx-btn" href="https://www.journeytothenorthpole.org/ticketlevels" target="_blank" rel="noopener">Seats and tickets<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-link" href="/christmas-train-rides/new-hampshire/journey-to-the-north-pole-lincoln">Our Journey to the North Pole page</a></div></div></li></ol>',
    '<div class="amx-trip__act">' + btn('journeytothenorthpole', 666978, 'north-pole', 'See live pricing', True)
    + f'<a class="amx-link" href="{JNP}">Journey to the North Pole in Lincoln: our full guide</a></div></div></li></ol>' + DISC_JNP)
rep('aria-label="Christmas departures left from Lincoln, as of December 8, 2026"', 'aria-label="Christmas departures left from Lincoln, as of December 9, 2026"')
rep('<li><b>Fri 11</b><span>Santa Express 2 pm. Journey to the North Pole 4:30 and 7:10 pm.</span></li>',
    f'<li><b>Fri 11</b><span><a href="{SANTA}">Santa Express</a> 2 pm. <a href="{JNP}">Journey to the North Pole</a> 4:30 and 7:10 pm.</span></li>')
rep('fares from its booking pages, checked December 8, 2026 (fares shown include fees). Journey to the North Pole levels, prices and dates from journeytothenorthpole.org, checked the same day;',
    'fares from its booking pages, checked December 9, 2026 (fares shown include fees). Journey to the North Pole levels, prices and dates from the organizers&rsquo; FareHarbor calendar and journeytothenorthpole.org, checked the same day;')

# 3. Santa Express classes: the fare table is #fares; checked date; the disclosure under its buttons -------------------
rep('<div class="amx-tbl" role="region" aria-label="Santa Express fares by class" tabindex="0">',
    '<div class="amx-tbl" id="fares" role="region" aria-label="Santa Express fares by class" tabindex="0">')
rep('<p class="amx-note">Prices as FareHarbor showed them on December 8, 2026, for Friday December 11 (Coach and Crown) and Saturday December 12 (First Class and Premier).',
    DISC + f'<p class="amx-note">Prices as FareHarbor showed them on December 9, 2026, for Saturday December 19 (First Class and Crown) and Sunday December 20 (Coach and Premier), the same as for December 11 and 12. Dates and seats for every class are in our <a href="{SANTA}">Santa Express in Lincoln guide</a>.')

# 4. History: the Pemigewasset Valley branch and the logging town, from the state's railroad history -------------------
rep('data-teaser="These rails went down in 1848, and a Lincoln couple leased the idle line from the state to open the Hobo Railroad."',
    'data-teaser="The branch reached Lincoln in 1895 to haul a logging town&rsquo;s freight, and a Lincoln couple leased the idle line to open the Hobo Railroad."')
rep('<p>The rails under the Santa Express went down in 1848, when crews laid 54 miles of track between Tilton and Lincoln and Zachary Taylor was in the White House. Under the Boston, Concord &amp; Montreal the line was a summer road:',
    '<p>The railroad dates its line to 1848, when Zachary Taylor was in the White House and the Boston, Concord &amp; Montreal began building north from Concord through Tilton toward the White Mountains. Under the Boston, Concord &amp; Montreal the line was a summer road:')
rep('In the early 1900s the Boston &amp; Maine took it over and leaned on it for the paper mills and other businesses along the way, running freight and passengers side by side.</p>',
    'In the early 1900s the Boston &amp; Maine took it over and leaned on it for the paper mills and other businesses along the way, running freight and passengers side by side.</p>\n'
    '<h3 class="amx-h3">The Lincoln end: a branch for tourists that a logging town kept alive</h3>\n'
    '<p>The track under the Santa Express is younger than the line it joins. New Hampshire&rsquo;s own history of its railroads tells it this way: the Pemigewasset Valley Railroad was incorporated in 1874 to run from Plymouth up the river to Lincoln. It reached North Woodstock in 1883, built to bring tourists to the southern end of Franconia Notch, and was leased to the Boston, Concord &amp; Montreal. In 1895 the rails were finished to Lincoln.</p>\n'
    '<p>Lincoln was a new town then. The lumberman James E. Henry came in the early 1890s and built a sawmill there, later a pulp mill and a paper mill, fed by his East Branch &amp; Lincoln Railroad, the largest logging railroad in New England at about 72 miles with its sidings. It ran from 1893 until its last train came out of the woods in 1948, and the town depended on it almost entirely for its logs. The branch that was built for sightseers turned into the most successful part of the line once it began carrying freight for the mills in Lincoln and Campton. The Lincoln paper mill held on until 1980. In the words of the state&rsquo;s history, the branch survives today &ldquo;thanks again to the tourists.&rdquo;</p>')
rep('Highways took the passengers in the 1950s. When the last of the paper mills closed in the mid-1970s, the freight went too, and the State of New Hampshire bought the idle line',
    'Highways took the passengers in the 1950s. The railroad says the freight went in the mid-1970s, when the paper mills were closing; the state&rsquo;s history has a short line hauling freight between Concord and Lincoln from 1977, and the Lincoln paper mill hung on until 1980. The State of New Hampshire bought the idle line')
rep('<dd>Passenger trains fade with the highways; freight ends when the last mills close in the mid-1970s. The state buys the line.</dd>',
    '<dd>Passenger trains fade with the highways; the mills close and the freight dwindles, the Lincoln paper mill last, in 1980. The state buys the line.</dd>')
rep('<dt><b>1950s to 1970s</b><span>The line goes quiet</span></dt>', '<dt><b>1950s to 1980</b><span>The line goes quiet</span></dt>')
rep('Rail bikes came to Laconia in 2021 and to Lincoln in 2025, the newest way to ride a line that is now more than 175 years old.</p>',
    'Rail bikes came to Laconia in 2021 and to Lincoln in 2025, the newest way to ride a corridor the railroad traces back more than 175 years.</p>')
rep('<div><dt><b>1848</b><span>Track to Lincoln</span></dt><dd>54 miles laid between Tilton and Lincoln; the Boston, Concord &amp; Montreal carries summer visitors north.</dd></div>',
    '<div><dt><b>1848</b><span>The line heads north</span></dt><dd>The Boston, Concord &amp; Montreal starts building north from Concord through Tilton and carries summer visitors to the lakes and mountains.</dd></div>'
    '<div><dt><b>1883</b><span>Pemigewasset Valley</span></dt><dd>The branch up the river from Plymouth reaches North Woodstock, built for Franconia Notch tourists.</dd></div>'
    '<div><dt><b>1895</b><span>Track to Lincoln</span></dt><dd>The rails reach Lincoln, J. E. Henry&rsquo;s new mill town, and the branch starts hauling the mills&rsquo; freight.</dd></div>')
rep('<h2 id="only-here">The north end of the 1848 line</h2>', '<h2 id="only-here">The end of the line since 1895</h2>')

# 5. The other trips: a price line on every card, See live pricing, alerts for the 2027 season, the disclosure ----------
rep('A wheelchair lift is available. Older travel guides described an 80-minute, 15-mile trip; the railroad&rsquo;s own pages now list 60 minutes. The 2027 dates and fares were not on the calendar yet when we checked.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/gsscenic/items/672144/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="lincoln-train">Lincoln train calendar<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    'A wheelchair lift is available. Older travel guides described an 80-minute, 15-mile trip; the railroad&rsquo;s own pages now list 60 minutes.</p>'
    '<p class="amx-trip__fare">Fares show on the booking page with the dates; no 2027 date was on sale on December 9, 2026. Select the alert button to hear when the season opens.</p>'
    '<div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="lincoln-train-2027">Alert me for the Lincoln train</button>'
    + btn('gsscenic', 672144, 'lincoln-train', 'See live pricing', True) + '</div>')
rep('A parent signs the waiver for anyone under 18. Season: spring through fall.</p><div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/gsscenic/items/703655/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="lincoln-bikes">Rail bike calendar<span class="rtt-sr"> (opens in a new tab)</span></a>',
    'A parent signs the waiver for anyone under 18. Season: spring through fall.</p>'
    '<p class="amx-trip__fare">Fares show on the booking page with the dates; no 2027 date was on sale on December 9, 2026. Select the alert button to hear when the season opens.</p>'
    '<div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="railbikes-2027">Alert me for the rail bikes</button>'
    + btn('gsscenic', 703655, 'lincoln-bikes', 'See live pricing'))
rep('<div class="amx-trip__act"><a class="amx-link" href="https://gsscenic.com/group-sales/" target="_blank" rel="noopener">Group sales<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="https://fareharbor.com/embeds/book/gsscenic/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="all-rides">Every ride on one calendar<span class="rtt-sr"> (opens in a new tab)</span></a></div></div></li></ol>',
    '<p class="amx-trip__fare">Group fares are quoted by the railroad&rsquo;s group sales team; the Lincoln group train shows its dates on the booking page once they are posted.</p>'
    '<div class="amx-trip__act">' + btn('gsscenic', 672188, 'lincoln-groups', 'See live pricing')
    + '<a class="amx-link" href="https://gsscenic.com/group-sales/" target="_blank" rel="noopener">Group sales<span class="rtt-sr"> (opens in a new tab)</span></a></div></div></li></ol>' + DISC)

# 6. Rail stops nearby and the FAQ ------------------------------------------------------------------------------------
rep('works the lake end of the same 1848 line,', 'works the lake end of the same line,')
faq(3, 'For the Santa Express, checked December 8, 2026:', f'For the <a href="{SANTA}">Santa Express</a>, checked December 9, 2026:')
faq(3, 'Groups of 20 or more get special rates.</p>', 'Groups of 20 or more get special rates. The <a href="#fares">fare table</a> has every class.</p>')
faq(5, 'Reservations are required and the train runs in snow.</p>', f'Reservations are required and the train runs in snow. Every date is in our <a href="{SANTA}">Santa Express in Lincoln guide</a>.</p>')
faq(6, 'Everyone sees Santa and gets a bell and a candy cane.</p>', 'Everyone sees Santa and gets a bell and a candy cane. The <a href="#fares">fare table</a> compares all four.</p>')
faq(7, 'and are bought at journeytothenorthpole.org, not through the railroad.</p>',
    f'and are booked on the organizers&rsquo; own FareHarbor page, not through the railroad. See our <a href="{JNP}">Journey to the North Pole in Lincoln guide</a>.</p>')
faq(8, 'showed 4.3 stars from 1,615 Google reviews on December 8, 2026.', 'showed 4.3 stars from 1,615 Google reviews on December 9, 2026.')
faq(15, 'The track is the northern part of the 54-mile Tilton to Lincoln line laid in 1848, later Boston &amp; Maine,',
    'The track is the old Pemigewasset Valley Railroad, which reached Lincoln in 1895 and joins the Tilton line the railroad dates to 1848, later Boston &amp; Maine,')
# the FAQPage text mirrors the visible answers
rep('"text": "For the Santa Express, checked December 8, 2026:', '"text": "For the Santa Express, checked December 9, 2026:')
rep('and are bought at journeytothenorthpole.org, not through the railroad."', 'and are booked on the organizers’ own FareHarbor page, not through the railroad."')
rep('showed 4.3 stars from 1,615 Google reviews on December 8, 2026. Family travel sites describe it as an easy outing with river views and a long-time stop on I-93; newer reviews mostly use the Granite State Railway name."',
    'showed 4.3 stars from 1,615 Google reviews on December 9, 2026. Family travel sites describe it as an easy outing with river views and a long-time stop on I-93; newer reviews mostly use the Granite State Railway name."')
rep('The track is the northern part of the 54-mile Tilton to Lincoln line laid in 1848, later Boston & Maine,',
    'The track is the old Pemigewasset Valley Railroad, which reached Lincoln in 1895 and joins the Tilton line the railroad dates to 1848, later Boston & Maine,')

# 7. Sources --------------------------------------------------------------------------------------------------------
rep('<li><a href="https://www.journeytothenorthpole.org/ticketlevels" target="_blank" rel="noopener">Journey to the North Pole: ticket levels and dates<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    '<li><a href="https://www.journeytothenorthpole.org/ticketlevels" target="_blank" rel="noopener">Journey to the North Pole: ticket levels and dates<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{fhu("journeytothenorthpole", 666978)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Journey to the North Pole from Lincoln on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{NHDOT}" target="_blank" rel="noopener">New Hampshire Department of Transportation: New Hampshire Railroads, Historic Context Statement (2001)<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{UPHS}" target="_blank" rel="noopener">Upper Pemigewasset Historical Society: The East Branch &amp; Lincoln Railroad<span class="rtt-sr"> (opens in a new tab)</span></a></li>')
rep('<p>Schedules, fares, policies and history from the railroad&rsquo;s own pages and FareHarbor listings, checked December 8, 2026.',
    '<p>Schedules, fares, policies and history from the railroad&rsquo;s own pages and FareHarbor listings, checked December 9, 2026. The Pemigewasset Valley branch and Lincoln&rsquo;s logging history come from the New Hampshire Department of Transportation&rsquo;s railroad history and the Upper Pemigewasset Historical Society.')

# 8. Structured data: each trip's offers point at its own FareHarbor item; publish date; breadcrumb contrast ---------
n_santa = s.count('"url": "https://gsscenic.com/santa-trains/"}')
assert n_santa == 8, n_santa
def fix_santa(m):
    o = m.group(0)
    pk = 672306 if '"Coach ' in o else 672311 if '"First Class ' in o else 761816 if '"Crown Class ' in o else 672314
    return o.replace('"url": "https://gsscenic.com/santa-trains/"', f'"url": "https://fareharbor.com/embeds/book/gsscenic/items/{pk}/{FHQJ}"')
s = re.sub(r'\{"@type": "Offer", "name": "[^"]+", "price": "[^"]+", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://gsscenic.com/santa-trains/"\}', fix_santa, s)
rep('"url": "https://www.journeytothenorthpole.org/ticketlevels"}', f'"url": "https://fareharbor.com/embeds/book/journeytothenorthpole/items/666978/{FHQJ}"}}', 4)
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
# the article's image is the header photo, not the book's watercolor (museumLd keeps a post image it finds; reported)
RALLY = '{"@type": "ImageObject", "url": "https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png", "width": 1200, "height": 1200, "caption": "Watercolor from Rally Takes the Train: Dad gives Rally the corgi a boost up the big train stairs"}'
HERO = 'https://cdn.filestackcontent.com/crop=dim:[0,150,2560,1097]/QTldA2e5TriDpcbzw4mR'
rep(f'"image": {RALLY}, "thumbnailUrl": "https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png"',
    f'"image": {{"@type": "ImageObject", "url": "{HERO}", "width": 2560, "height": 1097, "caption": "Santa and Mrs. Claus meet the Santa Express in Lincoln. Photo: Granite State Railway"}}, "thumbnailUrl": "{HERO}"')
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

# checks ----------------------------------------------------------------------------------------------------------------
for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(m.group(1))
assert 'December 8' not in s, 'a December 8 date is left'
assert 'gsscenic.com/santa-trains/"}' not in s and 'items/?flow=' not in s
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'asn-ref=rallytakesthetrain-usd', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')), a[:160]

def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', '&mdash;', '&ndash;']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest(), len(src))
print('new ', hashlib.sha256(s.encode()).hexdigest(), len(s))
