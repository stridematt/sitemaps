# Oregon Coast Scenic Railroad guide to the Colebrookdale standard (Dec 9 2026, museum agent A). Every edit is a find
# and replace on the stored post body (oregon-coast-scenic-railroad-garibaldi.prev.html) that must match exactly as
# many times as given. Run: python3 tools/museum-posts/oregon-coast-scenic-railroad-garibaldi.model.py [publish moment]
# (writes the .html beside it)
#
# Research, December 9 2026: FareHarbor company oregoncoastscenic, every item's calendar December 2026 to November
# 2027: the Candy Cane Express (199564) still had all 21 remaining departures, December 11 to 23 (the same as the
# departure board on the page); no 2027 excursion dates are on sale. History: The Oregon Encyclopedia, "Wheeler"
# (the 1911 Pacific Railway and Navigation Company line, 1920s passenger trains, the 2007 storm).
# The page was already on the A&M design, but its glance and contact block was a hand-built two-column box
# (amx-twin) without the rtt-mp-acts row the Worker's panel step (trMuseumPanel2) needs, so the audit failed "glance
# and contact panel". It is rebuilt here as the standard rtt-mp-panel with the same facts; the social and action
# icons are copied from the Heart of Dixie post in this folder.
import hashlib, os, re, sys, json
here = os.path.dirname(os.path.abspath(__file__))
slug = 'oregon-coast-scenic-railroad-garibaldi'
src = open(os.path.join(here, slug + '.prev.html')).read()
HOD = open(os.path.join(here, 'heart-of-dixie-railroad-museum-calera-alabama.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else '2026-12-09T02:17:00-08:00'   # publish moment, Pacific (step 10)

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

CO = 'oregoncoastscenic'
TAGS = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FH = lambda pk: f"https://fareharbor.com/embeds/book/{CO}/items/{pk}/{TAGS}"
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
A = 'target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
def btn(pk, key, text='See live pricing', go=True):
    return f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH(pk)}" {A} data-amx-book="{key}">{text}{SR}</a>'
RIDE = '/christmas-train-rides/oregon/candy-cane-express-garibaldi'
DISC = 'Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.'

rep('Garibaldi, Oregon &middot; Updated December 8, 2026 &middot;', 'Garibaldi, Oregon &middot; Updated December 9, 2026 &middot;')

# 1. Christmas card: the date numeral, the projected price line, See live pricing, the ride page by name ------------
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Candy Cane Express</h3><p class="amx-trip__k">November 27 to December 23, 2026, from the Garibaldi depot</p>',
    '<li class="amx-trip amx-trip--xmas" id="ride-candy-cane-express"><div class="amx-trip__n"><b>11</b><span>Dec</span></div><div class="amx-trip__b"><h3>Candy Cane Express</h3><p class="amx-trip__k">December 11 to 13 and 18 to 23, 2026, about an hour from the Garibaldi depot; the season began November 27</p>')
rep('<p class="amx-trip__fare">Indoor cars $42 ages 13 and up, $32 ages 3 to 12 (peak trains $48 and $38). Covered outdoor car $33 and $23 (peak $37 and $27); dogs ride here. The caboose $500 for up to 10 people, $600 on peak trains, with a private Santa visit. Children 2 and under ride free on a lap, booked with an adult.</p>'
    f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{RIDE}">Seat tips and the full guide</a><a class="amx-link" href="{FH(199564)}" {A} data-amx-book="candy-cane">All Christmas dates{SR}</a></div>',
    '<p class="amx-trip__fare"><b>$23 to $48</b> projected price a seat: indoor cars $42 for ages 13 and up and $32 for ages 3 to 12 ($48 and $38 on peak trains); covered outdoor car $33 and $23 ($37 and $27 on peak trains), where dogs ride. The caboose is $500 for up to 10 people, $600 on peak trains, with a private Santa visit. Children 2 and under ride free on a lap, booked with an adult. Select the button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(199564, 'candy-cane') + f'<a class="amx-link" href="{RIDE}">Candy Cane Express in Garibaldi: our full guide</a></div>')
rep('<p class="amx-note">21 departures on sale when we read the railroad&rsquo;s FareHarbor calendar on December 8, 2026. Tickets are sold by the railroad through FareHarbor; Rally may earn a commission, at no cost to you.</p>',
    f'<p class="amx-note">All 21 remaining departures still had seats when we read the railroad&rsquo;s FareHarbor calendar on December 9, 2026. {DISC}</p>')

# 2. History: the 1911 line, from The Oregon Encyclopedia ---------------------------------------------------------
rep('<h3 class="amx-h3">What to look for on the day</h3>',
    '<h3 class="amx-h3">The line that came over the mountains</h3>\n<p>The track along the bay is older than the railroad that runs on it now. The Oregon Encyclopedia records that the Pacific Railway and Navigation Company completed its railroad connecting Wheeler to Portland in 1911, putting the north coast economy into high gear. Logs came down from the mountains on the main line and its spurs, and small engines hauled the log cars to the mill pond at Wheeler. A second Wheeler station served passengers bound for the ferry to Nehalem and the new resorts at Manzanita and Neahkahnie Beach. In the 1920s trains ran three or four times a day on July and August weekends and twice a day the rest of the year, and a single car with its own engine could reach Tillamook in an hour, serving Rockaway, Garibaldi and Bay City on the way, so people could visit the county seat and be home the same day. Passenger service died with the Depression; lumber trains kept running until a storm in 2007 damaged the tracks beyond practicable repair.</p>\n<h3 class="amx-h3">What to look for on the day</h3>')

# 3. Trips: projected price lines; no 2027 dates on sale, so the alert first and the calendar second (9b) -------------
rep('<p class="amx-trip__fare">2026: $36 adults 13 to 64, $27 children 2 to 12, $32 seniors 65 and up, veterans and first responders.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="coastal-excursion">Email me when 2027 tickets open</button></div>',
    '<p class="amx-trip__fare"><b>$27 to $36</b> projected price, the 2026 fares: $36 adults 13 to 64, $27 children 2 to 12, $32 seniors 65 and up, veterans and first responders. No 2027 dates were on sale on December 9; select the alert button to hear when they are.</p><div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="coastal-excursion">Email me when 2027 tickets open</button>' + btn(283864, 'coastal-excursion', 'See the booking calendar', go=False) + '</div>')
rep('<p class="amx-trip__fare">2026: Fall Splendor $36, $27 and $32; Spring Splendor $33.92 adults, $25.44 children, $28.62 seniors.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="splendor">Email me when Splendor dates open</button></div>',
    '<p class="amx-trip__fare"><b>$25.44 to $36</b> projected price, the 2026 fares: Fall Splendor $36, $27 and $32; Spring Splendor $33.92 adults, $25.44 children, $28.62 seniors. No 2027 dates were on sale on December 9; select the alert button to hear when they are.</p><div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="splendor">Email me when Splendor dates open</button>' + btn(283530, 'splendor', 'See the booking calendar', go=False) + '</div>')
rep('<p class="amx-trip__fare">2026: from Garibaldi $44 adults, $35 children, $40 seniors 55 and up; from Rockaway Beach $37, $29 and $33.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="wheeler-limited">Email me about the 2027 Wheeler Limited</button></div>',
    '<p class="amx-trip__fare"><b>$29 to $44</b> projected price, the 2026 fares: from Garibaldi $44 adults, $35 children, $40 seniors 55 and up; from Rockaway Beach $37, $29 and $33. No 2027 dates were on sale on December 9; select the alert button to hear when they are.</p><div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="wheeler-limited">Email me about the 2027 Wheeler Limited</button>' + btn(706935, 'wheeler-limited', 'See the booking calendar', go=False) + '</div>')
rep('<p class="amx-note">Fares as listed on oregoncoastscenic.org and its FareHarbor pages for 2026, checked December 8, 2026; the excursion pages say their prices include processing fees. 2027 fares were not posted yet.</p>',
    f'<p class="amx-note">Fares as listed on oregoncoastscenic.org and its FareHarbor pages for 2026; the excursion pages say their prices include processing fees, and 2027 fares were not posted yet. {DISC}</p>')

# 4. Fares: an anchor for the FAQ ----------------------------------------------------------------------------------
rep('<h3 class="amx-h3">What a seat cost in 2026</h3>', '<h3 class="amx-h3" id="fares">What a seat cost in 2026</h3>')

# 5. The glance and contact panel in the standard markup (trMuseumPanel2 needs rtt-mp-acts) --------------------------
i = s.index('<div class="amx-twin">'); j = s.index('<h3 class="amx-h3">The three depots</h3>')
twin = s[i:j]
assert twin.count('<div class="amx-twin">') == 1 and 'Accessibility</dt>' in twin
dl = re.search(r'<div class="amx-glance"><h3>[^<]*</h3><dl>([\s\S]*?)</dl>', twin).group(1)
pairs = re.findall(r'<div><dt>(.*?)</dt><dd>(.*?)</dd></div>', dl)
assert len(pairs) == 8, len(pairs)
def svg_after(cls):
    k = HOD.index(cls); return re.search(r'<svg[\s\S]*?</svg>', HOD[k:]).group(0)
FB, IG = svg_after('rtt-mp-soc--facebook'), svg_after('rtt-mp-soc--instagram')
hk = HOD.index('<div class="rtt-mp-acts">')
ACT = re.findall(r'<svg[\s\S]*?</svg>', HOD[hk:HOD.index('</div>', hk)])
assert len(ACT) == 4
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Oregon%20Coast%20Scenic%20Railroad%2C%20306%20American%20Avenue%2C%20Garibaldi%2C%20OR%2097118'
NAME = 'Oregon Coast Scenic Railroad'
panel = ('<div class="rtt-mp-panel amx-glance"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Oregon Coast Scenic Railroad at a glance</p><dl>'
         + ''.join(f'<dt>{a}</dt><dd>{b}</dd>' for a, b in pairs)
         + '</dl><p class="rtt-mp-checked">Hours and fares as the railroad posts them, checked December 9, 2026. Confirm before you go.</p></div>'
         + '<div class="rtt-mp-contact" id="contact"><p class="rtt-mu-k">Contact and directions</p><ul class="rtt-mp-contact__list">'
         + f'<li><span>Address</span><a href="{MAP}" target="_blank" rel="noopener">306 American Avenue, Garibaldi, OR 97118<span class="rtt-sr">(opens in a new tab)</span></a></li>'
         + '<li><span>Phone</span><a href="tel:+15038427972">(503) 842-7972</a></li><li><span>Email</span><a href="mailto:info@oregoncoastscenic.org">info@oregoncoastscenic.org</a></li>'
         + '<li><span>Website</span><a href="https://oregoncoastscenic.org/" target="_blank" rel="noopener">oregoncoastscenic.org<span class="rtt-sr">(opens in a new tab)</span></a></li></ul>'
         + f'<p class="rtt-mu-k rtt-mp-k2">Follow {NAME}</p><div class="rtt-mp-socs">'
         + f'<a class="rtt-mp-soc rtt-mp-soc--facebook" href="https://www.facebook.com/OregonCoastScenicRR" target="_blank" rel="noopener" aria-label="{NAME} on Facebook (opens in a new tab)">{FB}<span>Facebook</span></a>'
         + f'<a class="rtt-mp-soc rtt-mp-soc--instagram" href="https://www.instagram.com/oregoncoast_scenicrailroad" target="_blank" rel="noopener" aria-label="{NAME} on Instagram (opens in a new tab)">{IG}<span>Instagram</span></a></div>'
         + f'<div class="rtt-mp-acts"><a class="rtt-mp-act rtt-mp-act--main" href="https://oregoncoastscenic.org/" target="_blank" rel="noopener">{ACT[0]}Railroad website<span class="rtt-sr">(opens in a new tab)</span></a>'
         + f'<a class="rtt-mp-act" href="{MAP}" target="_blank" rel="noopener">{ACT[1]}Directions<span class="rtt-sr">(opens in a new tab)</span></a>'
         + f'<a class="rtt-mp-act" href="tel:+15038427972">{ACT[2]}Call</a><a class="rtt-mp-act" href="mailto:info@oregoncoastscenic.org">{ACT[3]}Email</a></div></div></div>\n')
rep(twin, panel)

# 6. FAQ: the price answer points at the fare table; the Christmas answer names the ride page ------------------------
rep('Infants ride free on a lap.</p></details><details id="faq-4">',
    'Infants ride free on a lap. The <a href="#fares">fare table</a> has every train.</p></details><details id="faq-4">')
rep('<p>From November 27 to December 23, 2026. On December 8 the trains still on sale ran December 11 to 13 and 18 to 23. Our <a href="/christmas-train-rides/oregon/candy-cane-express-garibaldi">Candy Cane Express page</a> has seat tips and the full guide.</p>',
    f'<p>From November 27 to December 23, 2026. On December 9 every remaining train, December 11 to 13 and 18 to 23, still had seats. Our <a href="{RIDE}">Candy Cane Express in Garibaldi</a> guide has seat tips and the full guide.</p>')
rep('On December 8 the trains still on sale ran December 11 to 13 and 18 to 23.', 'On December 9 every remaining train, December 11 to 13 and 18 to 23, still had seats.')

# 7. Sources, dates, structured data -------------------------------------------------------------------------------
rep(f'<li><a href="https://fareharbor.com/embeds/book/{CO}/items/{TAGS}" {A}>The railroad&rsquo;s FareHarbor ticket pages and calendar{SR}</a></li>',
    f'<li><a href="{FH(199564)}" {A}>Candy Cane Express booking calendar on FareHarbor{SR}</a></li>'
    f'<li><a href="https://www.oregonencyclopedia.org/articles/wheeler/" target="_blank" rel="noopener">The Oregon Encyclopedia: Wheeler (the 1911 Pacific Railway and Navigation line){SR}</a></li>')
rep('<p>Trains, fares, schedules and policies checked December 8, 2026.</p></details>',
    '<p>Trains, fares, schedules and policies checked December 8, 2026, and the Christmas calendar again on December 9; the early history of the line from The Oregon Encyclopedia.</p></details>')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}"')

# contrast: the breadcrumb's current page (axe, as on the other upgraded pages)
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}</style><nav class="rtt-mp-crumb"')

# checks -------------------------------------------------------------------------------------------------------------
for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
    json.loads(m.group(1))
def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic ', 'unforgettable', 'nestled', 'boasts', 'in the heart of']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')) and re.search(r'/items/\d+/', a), a[:120]
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest()[:16], len(src), 'new', hashlib.sha256(s.encode()).hexdigest()[:16], len(s))
