PUBLISH_AT = "2026-12-09T12:00:00-08:00"   # the lead sets the real moment, rebuilds and commits right before publishing
# Rockhill Trolley Museum guide to the Colebrookdale standard (batch 8, museum agent F, Dec 9 2026). Every edit is a find
# and replace on the stored post body (rockhill-trolley-museum-rockhill-furnace-pennsylvania.prev.html, the public
# ?format=json item.body stored part) that must match exactly as many times as given; the post's JSON-LD is edited as
# data and written back with json.dumps(ensure_ascii=False), which reproduces the stored block byte for byte when nothing
# changes.
# Run: python3 tools/museum-posts/rockhill-trolley-museum-rockhill-furnace-pennsylvania.model.py [publish moment]
#   (writes the .html beside it)
#
# Research, December 9 2026. FareHarbor: company rockhilltrolley (FHDN commission partner), every item. Santa's Trolley
# 414978: Saturday December 12 only (December 5 has run), nine trips every half hour 10:00 am to 2:00 pm, 40 minutes
# each, none sold out; the book page lists adults 13+ $5, children 2 to 12 $5, infants 1 and under free. Vintage Trolley
# Rides 380412 and Celebrate 250 309421 have no date in the next twelve months (2027 not posted); Charter 311092 is call
# to book; Run-A-Trolley and group rates are not sold online. The company's cancellation notes: full refund or credit
# with 24 hours' notice, by phone.
# History, all from rockhilltrolley.org (no outside reference adds to it; rail fan sites and Wikipedia are not used):
# Johnstown #311 (Wason 1922, built for Bangor, Maine, as No. 14, to Johnstown Traction 1941, the last Birney car run on
# a regular schedule in any US city, bought by the newly formed museum after Johnstown's last day of service on June 11,
# 1960, the first trolley to run on any museum line in Pennsylvania); "Celebrating 60 Years" (the idea of a few
# gentlemen in 1960); Porto #172 (built in Porto in 1929, came across the Atlantic with work car C-64 in 1967, the first
# cars any US museum imported from Porto, "a favorite with our visitors"); York #163 (summer home on Conewago Creek after
# February 4, 1939, until Hurricane Agnes flooded it in 1972; the Nov 14 2024 release: restored and operating since
# 1989); "Your Visit" (the former Shade Gap Branch of the East Broad Top; the Rockhill Iron Company ran 24/7 with 700
# employees); "The East Broad Top Railroad and the Rockhill Trolley Museum" (separate organizations; the museum leases its
# property from the EBT; tickets not cross-honored); Contact (corporation headquarters in Allentown).
# Cut because only Wikipedia supported them (Matt, Dec 9): the name "Shade Gap Electric Railway" and the claim that the
# museum once used its corporate name in public. Cut as unsupported: "sharing volunteers and know-how" with the EBT,
# "a few minutes from Raystown Lake" (the museum says "close to"), "cars bigger than a school bus". "The line out to
# Norristown" stays: the museum's Bullet #205 page names the Norristown line.
import hashlib, html as H, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'rockhill-trolley-museum-rockhill-furnace-pennsylvania'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else PUBLISH_AT

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

EDITED_FAQ = set()
def faq(n, old, new, count=1):
    global s
    i = s.index(f'<details id="faq-{n}">'); j = s.index('</details>', i)
    blk = s[i:j]
    assert blk.count(old) == count, (n, blk.count(old), old[:80])
    s = s[:i] + blk.replace(old, new) + s[j:]
    EDITED_FAQ.add(f'faq-{n}')

SANTA = '/christmas-train-rides/pennsylvania/santas-trolley-rockhill-furnace'
COAL = '/christmas-train-rides/pennsylvania/christmas-in-coal-country-rockhill-furnace'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHQJ = FHQ.replace('&amp;', '&')
CO = 'rockhilltrolley'
def fhu(pk): return f'https://fareharbor.com/embeds/book/{CO}/items/{pk}/{FHQ}'
def btn(pk, key, label, go=False):
    return (f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{fhu(pk)}" target="_blank" rel="noopener sponsored" '
            f'data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>')
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the museum&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
RTM = 'https://rockhilltrolley.org/'
U311 = RTM + 'johnstown-311/'
U172 = RTM + 'porto-172/'
U163 = RTM + 'york-163/'
U60 = RTM + 'celebrating-60-years-in-rockhill-orbisonia/'
UVISIT = RTM + 'your-visit-to-the-rockhill-trolley-museum/'
UEBT = RTM + 'the-east-broad-top-railroad-and-the-rockhill-trolley-museum/'
UACQ = RTM + 'rockhill-trolley-museum-to-acquire-two-historic-trolley-cars/'
UCON = RTM + 'contact/'
HERO = 'https://cdn.filestackcontent.com/4sAvTuSVCzfVHpqqkNwr'
HERO_CAP = 'Santa beside Santa’s Trolley at Rockhill. Photo: Rockhill Trolley Museum'
def src_li(url, name):
    return f'<li><a href="{url}" target="_blank" rel="noopener">{name}<span class="rtt-sr"> (opens in a new tab)</span></a></li>'

# 1. Header line and lede (no "one more Saturday": it goes stale on December 12) ---------------------------------------
rep('Rockhill Furnace, Pennsylvania &middot; Updated December 8, 2026 &middot;', 'Rockhill Furnace, Pennsylvania &middot; Updated December 9, 2026 &middot;')
rep('across the street from the East Broad Top, and on one more December Saturday this year a heated antique trolley carries Santa out to Blacklog Narrows.</p>',
    'across the street from the East Broad Top, and in December a heated antique trolley carries Santa out to Blacklog Narrows.</p>')

# 2. Christmas section: no countdown, projected price, See live pricing, train-named ride link, the disclosure ---------
rep('<h2 id="rkx-xmas-h">Santa rides the last car out to Blacklog Narrows</h2>', '<h2 id="rkx-xmas-h">Santa rides a heated trolley out to Blacklog Narrows</h2>')
rep('<p>Santa&rsquo;s Trolley is the museum&rsquo;s one winter event, and it is small in the best way:',
    f'<p><a href="{SANTA}">Santa&rsquo;s Trolley</a> is the museum&rsquo;s December event, and it is small in the best way:')
rep('Every ticket costs five dollars. The first of the two 2026 Saturdays, December 5, has already run, so one day is left.</p>',
    'Every ticket costs five dollars. The 2026 dates are two Saturdays, December 5 and December 12.</p>')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n">', '<li class="amx-trip amx-trip--xmas" id="ride-santas-trolley"><div class="amx-trip__n">')
rep('<p class="amx-trip__fare">All tickets $5, rain, snow or shine. Children under 2 ride free. Child discounts do not apply on Santa day because every child gets a gift.</p>',
    '<p class="amx-trip__fare"><b>$5</b>, adults 13 and up and children 2 to 12 alike; under 2 ride free. Projected price; select the button below to see live pricing. It runs rain, snow or shine, and child discounts do not apply on Santa day because every child gets a gift.</p>')
rep('data-amx-book="santas-trolley">Choose a Santa&rsquo;s Trolley time<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-link" href="/christmas-train-rides/pennsylvania/santas-trolley-rockhill-furnace">Our Santa&rsquo;s Trolley guide</a>',
    f'data-amx-book="santas-trolley">See live pricing<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-link" href="{SANTA}">Santa&rsquo;s Trolley in Rockhill Furnace: our full guide</a>')
rep('href="https://fareharbor.com/embeds/book/rockhilltrolley/items/414978/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santas-trolley">',
    f'href="{fhu(414978)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santas-trolley">')
rep('A 10:00 or 10:30 trolley and an early afternoon train is an easy pairing. <a href="/christmas-train-rides/pennsylvania/christmas-in-coal-country-rockhill-furnace">Christmas in Coal Country, our guide</a>',
    f'A 10:00 or 10:30 trolley and an early afternoon train is an easy pairing. <a href="{COAL}">Christmas in Coal Country in Rockhill Furnace: our guide</a>')
rep('<p class="amx-note">Dates, times, prices and the gift age from rockhilltrolley.org and the museum&rsquo;s FareHarbor listing, checked December 8, 2026; on that day every December 12 departure was still bookable online. FareHarbor&rsquo;s terms give a full refund or credit with 24 hours&rsquo; notice by phone. <button type="button" class="amx-link" data-amx-alert="santa-2027">Email me when Santa&rsquo;s Trolley 2027 is set</button></p></section>',
    '<p class="amx-note">Dates, times, prices and the gift age from rockhilltrolley.org and the museum&rsquo;s FareHarbor listing, checked December 9, 2026; on that day all nine December 12 trips were bookable online. The museum&rsquo;s FareHarbor terms give a full refund or credit with 24 hours&rsquo; notice by phone. <button type="button" class="amx-link" data-amx-alert="santa-2027">Email me when Santa&rsquo;s Trolley 2027 is set</button></p>'
    + DISC + '</section>')

# 3. History: the iron company in the museum's own words, the Johnstown car, Porto and the York cottage ------------------
rep('data-teaser="An iron town, a stop beside the furnace ruins, and streetcars rescued from York, Johnstown and even Rio de Janeiro."',
    'data-teaser="The last Birney streetcar in regular service anywhere in America, a trolley that lived as a cottage until a hurricane, and the first cars ever brought from Porto."')
rep('Rockhill Furnace was an iron town before it was a railroad town. Its name comes from the Rockhill Iron Company&rsquo;s furnaces, and on every regular trip the car stops near Cummins Road, beside the biggest piece of those ruins left standing, while the motorman tells their story.',
    'Rockhill Furnace was an iron town before it was a railroad town. The Rockhill Iron Company once worked here around the clock with 700 employees, and on regular trips the car pauses near Cummins Road, beside the most visible of its remains, while the motorman tells its story.')
rep('a few minutes from Raystown Lake. The trolley museum and the narrow gauge East Broad Top are neighbors and partners for some events, sharing volunteers and know-how, but they are not one organization and they do not honor each other&rsquo;s tickets.</p>',
    'close to Raystown Lake. The trolley museum and the narrow gauge East Broad Top are neighbors and partners for some events, and the museum leases its ground from the railroad, but they are not one organization and they do not honor each other&rsquo;s tickets.</p>\n'
    '<h3 class="amx-h3" id="first-car">The last Birney in Johnstown</h3>\n'
    '<p>The museum&rsquo;s first car, Johnstown Traction No. 311, was built by Wason in Springfield, Massachusetts, in 1922 as part of an order for Bangor, Maine, where it ran as No. 14. Johnstown bought it in 1941, and by the end it was the last Birney safety car run on a regular schedule in any American city: a light, one-man car that kept many small transit systems going. Trolley fans chartered it again and again in the 1950s. After Johnstown&rsquo;s last day of trolley service, June 11, 1960, the car was bought by the trolley museum a few men had just formed here, and once restored it became the first trolley to run on any museum line in Pennsylvania. By the museum&rsquo;s own count it has now run longer at Rockhill than it ever did in Johnstown.</p>\n'
    '<p>Two more cars tell how the collection grew. Porto No. 172, built in Porto, Portugal, in 1929, crossed the Atlantic with a Porto work car in 1967 and came up from Philadelphia on highway trailers; several American museums have Porto cars now, but Rockhill was the first to bring any over. York Railways No. 163, a 1924 Brill car, was sold as a summer home on Conewago Creek when York&rsquo;s streetcars stopped in 1939, and it stayed a cottage until Hurricane Agnes flooded it off its foundation in 1972. The owners gave the body to the museum, and it has carried riders here again since 1989.</p>')
rep('<dl class="amx-roster"><div><dt><b>1960</b></dt><dd>The museum is founded, and its first car arrives: Johnstown Traction No. 311, a double-truck Birney built by Wason in 1922. It still runs.</dd></div><div><dt><b>Name</b></dt><dd>The operating line has long been called the Shade Gap Electric Railway, after the East Broad Top branch whose right of way the museum leases.</dd></div><div><dt><b>Owner</b></dt><dd>Railways to Yesterday, Inc., a nonprofit with its corporate office in Allentown, owns the museum. It once used that corporate name in public, then switched to Rockhill to tie itself to its hometown.</dd></div>',
    '<dl class="amx-roster"><div><dt><b>1960</b></dt><dd>A few men found the museum, and its first car arrives: Johnstown Traction No. 311, a double-truck Birney built by Wason in 1922. It is still on the operating roster.</dd></div>'
    '<div><dt><b>1967</b></dt><dd>Porto No. 172 and work car C-64 arrive from Portugal, the first cars any American museum brought from Porto.</dd></div>'
    '<div><dt><b>1989</b></dt><dd>York Railways No. 163, a cottage from 1939 to 1972, returns to service after restoration.</dd></div>'
    '<div><dt><b>Line</b></dt><dd>The track follows the former Shade Gap Branch of the East Broad Top, on standard gauge, on ground the museum leases from the railroad.</dd></div>'
    '<div><dt><b>Owner</b></dt><dd>Railways to Yesterday, Inc., a nonprofit with its corporate office in Allentown, at the eastern end of the state, owns and runs the museum.</dd></div>')

# 4. The other trips: price lines, See live pricing where FareHarbor sells it, the disclosure ----------------------------
rep('The 2026 season ended October 25 and the 2027 calendar was not posted when we checked, so the cards below carry an alert button.',
    'The 2026 regular season ran May 1 to October 25, and the 2027 calendar was not posted on December 9, 2026, so the cards below carry an alert button.')
rep('<p class="amx-trip__fare">2026 fares: $12 adults (an all-day ticket), $10 children 2 to 12, free for 1 and under. AAA, AARP and NRHS cardholders get a discount, PBS MemberCard holders get two for one, and other trolley museums&rsquo; member cards are honored on regular days.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="rides">Email me when 2027 dates open</button></div>',
    '<p class="amx-trip__fare"><b>$10 to $12</b> projected price, the 2026 fares: $12 adults (an all-day ticket), $10 children 2 to 12, free for 1 and under. AAA, AARP and NRHS cardholders get a discount, PBS MemberCard holders get two for one, and other trolley museums&rsquo; member cards are honored on regular days. No 2027 date was on sale on December 9, 2026; select the button below to see live pricing once it is.</p>'
    '<div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="rides">Email me when 2027 dates open</button>' + btn(380412, 'rides-fh', 'See live pricing') + '</div>')
rep('<a href="https://fareharbor.com/embeds/book/rockhilltrolley/items/380412/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="rides">',
    f'<a href="{fhu(380412)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="rides">')
rep('while your immediate family rides along. A gift people remember.</p><p class="amx-trip__fare">$100 per person, including a one-year museum membership and trolley rides. Drivers must be 18 or older with a driver&rsquo;s license.</p>',
    'while your immediate family rides along. The museum suggests it as a gift.</p><p class="amx-trip__fare"><b>$100</b> projected price per driver, including a one-year museum membership and trolley rides. Drivers must be 18 or older with a driver&rsquo;s license. It is booked by advance reservation with the museum, not online.</p>')
rep('<p class="amx-trip__fare">Book through the bus group and charter scheduler at (717) 250-0499',
    '<p class="amx-trip__fare"><b>$9 to $11</b> projected price a person for groups of 12 or more on operating days; groups book with the museum, not online. Book through the bus group and charter scheduler at (717) 250-0499')
rep('<p class="amx-note">Hours, fares, discounts, group rates and the Run-A-Trolley terms from rockhilltrolley.org, checked December 8, 2026. Admission was free for everyone on Free Museum Day, September 19, 2026.</p></section>',
    '<p class="amx-note">Hours, fares, discounts, group rates and the Run-A-Trolley terms from rockhilltrolley.org, checked December 9, 2026. Admission was free for everyone on Free Museum Day, September 19, 2026.</p>' + DISC + '</section>')

# 5. Fares table: a reachable region, the checked date -------------------------------------------------------------------
rep('<div class="amx-tbl"><table><caption class="rtt-sr">Rockhill Trolley Museum fares, checked December 8, 2026</caption>',
    '<div class="amx-tbl" role="region" aria-label="Rockhill Trolley Museum fares" tabindex="0"><table><caption class="rtt-sr">Rockhill Trolley Museum fares, checked December 9, 2026</caption>')
rep('<p>The museum store takes cash, Visa, Mastercard, American Express and Discover.',
    f'<p>Every Santa day trip and its time is in our <a href="{SANTA}">Santa&rsquo;s Trolley in Rockhill Furnace guide</a>. The museum store takes cash, Visa, Mastercard, American Express and Discover.')

# 6. Kids and the glance panel -------------------------------------------------------------------------------------------
rep('the carbarn afterward is full of cars bigger than a school bus.', 'the carbarn afterward is full of cars waiting their turn in the restoration shop.')
rep('<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 8, 2026. Confirm before you go.</p>',
    '<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 9, 2026. Confirm before you go.</p>')

# 7. Sources: no Wikipedia (Matt, Dec 9); the history pages; the FareHarbor link with Rally's tags -------------------------
rep(src_li('https://en.wikipedia.org/wiki/Rockhill_Trolley_Museum', 'Wikipedia: Rockhill Trolley Museum'), '')
rep('<li><a href="https://fareharbor.com/embeds/book/rockhilltrolley/" target="_blank" rel="noopener">Rockhill Trolley Museum booking (FareHarbor)<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    f'<li><a href="https://fareharbor.com/embeds/book/{CO}/{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Rockhill Trolley Museum booking (FareHarbor)<span class="rtt-sr"> (opens in a new tab)</span></a></li>')
rep(src_li('https://rockhilltrolley.org/roster/', 'Collection roster'),
    src_li('https://rockhilltrolley.org/roster/', 'Collection roster')
    + src_li(U311, 'Johnstown #311') + src_li(U172, 'Porto #172') + src_li(U163, 'York #163')
    + src_li(UACQ, 'Rockhill Trolley Museum to acquire two historic trolley cars (November 14, 2024)')
    + src_li(U60, 'Celebrating 60 years in Rockhill / Orbisonia') + src_li(UVISIT, 'Your visit to the Rockhill Trolley Museum')
    + src_li(UEBT, 'The East Broad Top Railroad and the Rockhill Trolley Museum') + src_li(UCON, 'Contact'))
rep('<p>Facts come from the museum&rsquo;s own website, collection roster and booking pages and, for the line&rsquo;s name and first car, Wikipedia. First written October 19, 2026; Santa dates, fares and policies checked again December 8, 2026. Photos are the museum&rsquo;s own.</p>',
    '<p>Facts come from the museum&rsquo;s own website, its car histories, collection roster and booking pages. First written October 19, 2026; Santa dates, fares, policies and the history checked again December 9, 2026. Photos are the museum&rsquo;s own.</p>')

# 8. FAQ --------------------------------------------------------------------------------------------------------------
faq(2, 'Yes, for Santa&rsquo;s Trolley on Saturdays,', f'Yes, for <a href="{SANTA}">Santa&rsquo;s Trolley</a> on Saturdays,')
faq(3, 'Every ticket is $5, rain, snow or shine, and children under 2 ride free.',
    'Every ticket is $5, rain, snow or shine, for adults and children 2 to 12 alike, and children under 2 ride free.')
faq(3, 'or at the ticket counter.</p>', 'or at the ticket counter. The <a href="#fares">fare table</a> has every ticket.</p>')
faq(5, 'PBS MemberCard holders get two for one.</p>', 'PBS MemberCard holders get two for one. The <a href="#fares">fare table</a> has every ticket.</p>')
faq(7, 'The East Broad Top Railroad&rsquo;s one-hour Christmas train', f'The East Broad Top Railroad&rsquo;s one-hour <a href="{COAL}">Christmas in Coal Country</a> train')
faq(7, 'same-day pairing with Santa&rsquo;s Trolley.</p>', f'same-day pairing with <a href="{SANTA}">Santa&rsquo;s Trolley</a>.</p>')
faq(11, 'acquired in 1960 when the museum was founded. It is still on the operating roster.</p>',
    'bought in 1960 by the newly formed museum after Johnstown&rsquo;s last day of trolley service, June 11. It was the last Birney car run on a regular schedule in any American city, became the first trolley to run on any museum line in Pennsylvania, and is still on the operating roster.</p>')

# 9. Breadcrumb contrast and 24px buttons (playbook 9c, 9g) --------------------------------------------------------------
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

# 10. Structured data, edited as data ---------------------------------------------------------------------------------
m = re.search(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)', s)
assert len(re.findall(r'<script type="application/ld\+json"', s)) == 1
raw = m.group(2); d = json.loads(raw)
assert json.dumps(d, ensure_ascii=False) == raw
G = {n.get('@id', '').split('#')[-1] if '#' in n.get('@id', '') else n.get('@type'): n for n in d['@graph']}
img = {"@type": "ImageObject", "url": HERO, "width": 1540, "height": 1015, "caption": HERO_CAP}
wp = next(n for n in d['@graph'] if n.get('@type') == 'WebPage')
wp['datePublished'] = PUB; wp['dateModified'] = PUB; wp['lastReviewed'] = '2026-12-09'; wp['primaryImageOfPage'] = img
bp = G['post']
bp['datePublished'] = PUB; bp['dateModified'] = PUB; bp['image'] = img; bp['thumbnailUrl'] = HERO
bp['citation'] = [c for c in bp.get('citation', []) if 'wikipedia' not in json.dumps(c).lower()]
bp['citation'] += [{"@type": "WebPage", "name": "Rockhill Trolley Museum: Johnstown #311", "url": U311},
                   {"@type": "WebPage", "name": "Rockhill Trolley Museum: Porto #172", "url": U172},
                   {"@type": "WebPage", "name": "Rockhill Trolley Museum: York #163", "url": U163},
                   {"@type": "WebPage", "name": "Rockhill Trolley Museum: Your visit", "url": UVISIT}]
def fixurl(o):
    if isinstance(o, dict):
        for k, v in o.items():
            if isinstance(v, str) and v.startswith('https://fareharbor.com/'):
                o[k] = v.split('?')[0] + FHQJ
            else:
                fixurl(v)
    elif isinstance(o, list):
        for v in o: fixurl(v)
fixurl(d)
fq = G['faq']
for q in fq['mainEntity']:
    k = q['@id'].split('#')[-1]
    if k not in EDITED_FAQ: continue
    i = s.index(f'<details id="{k}">'); blk = s[i:s.index('</details>', i)]
    q['acceptedAnswer']['text'] = H.unescape(re.sub(r'<[^>]+>', '', re.search(r'</summary>([\s\S]*)', blk).group(1))).strip()
s = s[:m.start(2)] + json.dumps(d, ensure_ascii=False) + s[m.end(2):]

# checks ---------------------------------------------------------------------------------------------------------------
for mm in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(mm.group(1))
for u in re.findall(r'https://fareharbor\.com/[^"\s<]*', s):
    assert 'asn-ref=rallytakesthetrain-usd' in u and re.search(r'[?&;]ref=rallytakesthetrain-usd', u), u
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'asn-ref=rallytakesthetrain-usd', '_blank', 'sponsored')), a[:160]
assert 'Rally_Takes_The_Train_Page' not in s, 'book art left in the post'
assert 'wikipedia' not in re.sub(r'"sameAs": \[[^\]]*\]', '', s).lower(), 'Wikipedia left in the post'
assert 'one day is left' not in s and 'one more December Saturday' not in s
def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', '&mdash;', '&ndash;']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest(), len(src))
print('new ', hashlib.sha256(s.encode()).hexdigest(), len(s))
