PUBLISH_AT = "2026-12-09T09:05:00-08:00"   # publish moment, Pacific (playbook step 10); the lead sets the real one
# Wilmington & Western Railroad guide to the Colebrookdale standard (Dec 9 2026, batch 6, museum agent C). Every edit
# is a find and replace on the stored post body (wilmington-and-western-railroad-delaware.prev.html, the public
# ?format=json item.body stored part) that must match exactly as many times as given.
# Run: python3 tools/museum-posts/wilmington-and-western-railroad-delaware.model.py [publish moment]
#
# Research, December 9 2026. FareHarbor company wwrr, every item's calendar for December 2026 to June 2027:
# - Santa Claus Special coach (707399): December 12, 13, 19 and 20 at 12:30, 2:00 and 3:30 pm and December 24 at
#   10:30 am, 12:30, 2:00, 3:30 and 5:30 pm; the 12:30 on December 12 is on a waitlist, the 3:30 on December 13 sold
#   out. Parlor car (707400): only December 24 (10:30 to 3:30), $700, "only a 60 minute train ride this season".
#   Caboose (707401): no departures listed.
# - Holiday Lights Express coach (707402): 15 evenings, December 10 to 31; single trains no longer listed (full) on
#   December 10 (5:30), 12 (5:30 and 7:00), 18 (5:30 and 7:00), 19 (5:30), 29 and 30 (8:30). Parlor car (707403) $600
#   for 20 to 40, caboose (707404) $325 for 15 to 20.
# - Autumn Leaf Ramble, Ice Princess Express, Veterans Day and Hockessin Breakfast Special: no dates through June 2027.
# Fares read on the booking pages: Santa coach December 19 and 24, adults 13 to 59 $29, seniors 60 and up $28,
# children 2 to 12 $25, under 2 free; Lights coach December 26, $20, $19 and $18, lap toddlers free (a car seat needs
# a free toddler seat). History: the National Register nomination (NPGallery, 1978 by John C. Rumm, listed 1980) and
# wwrr.com/history.
#
# The post was a rebuilt body without the glance and contact blocks, so the Worker's panel (trMuseumPanel2) never
# drew: this adds them (Colebrookdale's markup), with the passport button moved there from the follow box.
import hashlib, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'wilmington-and-western-railroad-delaware'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else PUBLISH_AT

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

FH = lambda pk: f"https://fareharbor.com/embeds/book/wwrr/items/{pk}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
FHJ = lambda pk: f"https://fareharbor.com/embeds/book/wwrr/items/{pk}/?asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd&full-items=yes&flow=no"
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
def btn(pk, key, text='See live pricing', go=True):
    return f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{text}{SR}</a>'
def lnk(pk, key, text):
    return f'<a class="amx-link" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{text}{SR}</a>'
SANTA = '/christmas-train-rides/delaware/santa-claus-special-wilmington'
LIGHTS = '/christmas-train-rides/delaware/holiday-lights-express-wilmington'
DISC = 'Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.'

# 1. Glance and contact panel in the top block (the Worker redraws it as "Plan your visit") --------------------------
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Wilmington%20%26%20Western%20Railroad%2C%202201%20Newport%20Gap%20Pike%2C%20Wilmington%2C%20DE%2019808'
SOC = {
    'facebook': ('https://www.facebook.com/WilmingtonWestern', 'Facebook', '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.6-4h-3.6V8.9c0-.6.4-.9 1-.9z"/></svg>'),
    'instagram': ('https://www.instagram.com/wilmingtonwestern/', 'Instagram', '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2"/></svg>'),
    'tripadvisor': ('https://www.tripadvisor.com/Attraction_Review-g34059-d286198-Reviews-Wilmington_and_Western_Railroad-Wilmington_Delaware.html', 'Tripadvisor', '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="7" cy="13" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="13" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2 8.5h4.2A10 10 0 0 1 12 6.8a10 10 0 0 1 5.8 1.7H22l-1.7 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="7" cy="13" r="1"/><circle cx="17" cy="13" r="1"/></svg>'),
}
soc = ''.join(f'<a class="rtt-mp-soc rtt-mp-soc--{k}" href="{u}" target="_blank" rel="noopener" aria-label="Wilmington &amp; Western Railroad on {n} (opens in a new tab)">{svg}<span>{n}</span></a>' for k, (u, n, svg) in SOC.items())
GLANCE = [
    ('Hours', 'Trains run on set dates from spring to the end of December. The station opens an hour before the first train of the day; the office is open Monday to Friday, 10 am to 4 pm'),
    ('Admission', 'Priced by trip and car. In December 2026, Santa Claus Special coach seats are $25 to $29 and Holiday Lights Express coach seats are $18 to $20; under 2 free'),
    ('Train rides', 'Out-and-back trips of about 1 to 3 hours from Greenbank Station along Red Clay Creek, on 10.2 miles of track to Hockessin, behind a 1940 diesel, steam engine 58 or the 1929 Doodlebug'),
    ('Seasonal events', 'Santa Claus Special (one hour, Santa greets every child); Holiday Lights Express (one hour after dark, coaches covered in lights); Easter Bunny Express (spring); Autumn Leaf Ramble (70 minutes of fall color); Ice Princess Express (75 minutes); Veterans Day train (veterans ride free); Hockessin Breakfast Special (three hours in the Doodlebug)'),
    ('Plan for', 'About an hour aboard at Christmas, plus 30 minutes before departure to collect paper tickets at the station'),
    ('Best for', 'Families with young children, grandparents and steam fans'),
    ('Best ages', 'All ages. Under 2 ride free on the Santa train and on a lap on the Lights train'),
    ('Parking', 'Free at Greenbank Station, 2201 Newport Gap Pike'),
    ('Accessibility', 'A lift boards wheelchairs into the coaches and parlor car, not the cabooses. Doorways are 24 inches wide, and there is no lift at Mt. Cuba or Hockessin'),
    ('Food', 'Bring your own food and drinks aboard. Every coach has a restroom'),
    ('Pets', 'Service dogs only'),
]
SVG_WEB = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>'
SVG_DIR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>'
SVG_CALL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>'
SVG_MAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>'
PASS = '<p class="rtt-mp-row amx-pass"><button type="button" class="rtt-mu-pass" data-pass="DE:wilmington-and-western-railroad-delaware" aria-pressed="false"><span class="rtt-mu-pass__ic" aria-hidden="true"></span><span class="rtt-mu-pass__t">We&rsquo;ve been here</span></button></p>'
PANEL = ('<div class="rtt-mp-panel"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Wilmington &amp; Western Railroad at a glance</p><dl>'
    + ''.join(f'<dt>{k}</dt><dd>{v}</dd>' for k, v in GLANCE)
    + '</dl><p class="rtt-mp-checked">Facts from the railroad&rsquo;s website, its Ask the Conductor page and its FareHarbor pages, checked December 9, 2026. Confirm before you go.</p></div>'
    + '<div class="rtt-mp-contact" id="contact"><p class="rtt-mu-k">Contact and directions</p><ul class="rtt-mp-contact__list">'
    + f'<li><span>Address</span><a href="{MAP}" target="_blank" rel="noopener">Greenbank Station, 2201 Newport Gap Pike, Wilmington, DE 19808<span class="rtt-sr">(opens in a new tab)</span></a></li>'
    + '<li><span>Phone</span><a href="tel:+13029981930">(302) 998-1930</a></li>'
    + '<li><span>Email</span><a href="mailto:ticketinfo@wwrr.com">ticketinfo@wwrr.com</a></li>'
    + '<li><span>Website</span><a href="https://wwrr.com/" target="_blank" rel="noopener">wwrr.com<span class="rtt-sr">(opens in a new tab)</span></a></li></ul>'
    + f'<p class="rtt-mu-k rtt-mp-k2">Follow Wilmington &amp; Western Railroad</p><div class="rtt-mp-socs">{soc}</div>'
    + f'<div class="rtt-mp-acts"><a class="rtt-mp-act rtt-mp-act--main" href="https://wwrr.com/" target="_blank" rel="noopener">{SVG_WEB}Museum website<span class="rtt-sr">(opens in a new tab)</span></a>'
    + f'<a class="rtt-mp-act" href="{MAP}" target="_blank" rel="noopener">{SVG_DIR}Directions<span class="rtt-sr">(opens in a new tab)</span></a>'
    + f'<a class="rtt-mp-act" href="tel:+13029981930">{SVG_CALL}Call</a><a class="rtt-mp-act" href="mailto:ticketinfo@wwrr.com">{SVG_MAIL}Email</a></div></div></div>')
LEDE_END = 'that its own volunteers bought in 1982 and have rebuilt twice after floods.</p></div>'
rep(LEDE_END, LEDE_END[:-6] + PANEL + PASS.replace(' amx-pass', '') + '</div>')
rep(PASS, '')   # the passport button now sits in the panel's Save and share row

# 2. Christmas section ---------------------------------------------------------------------------------------------
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Santa Claus Special</h3><p class="amx-trip__k">December 12, 13, 19 and 20, plus Christmas Eve, in daylight</p><p>Santa rides along, stops at every seat with a treat for each child and poses for photos. The heated antique coaches fill fast on the two December weekends, and the 12:30 times were already waitlisted on some days when we looked.</p><p class="amx-trip__fare">Coach $29 adults 13 to 59, $28 seniors 60 and up, $25 children 2 to 12, under 2 free. The whole private parlor car is $700.</p>',
    '<li class="amx-trip amx-trip--xmas" id="ride-santa"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b"><h3>Santa Claus Special</h3><p class="amx-trip__k">Dec 12 to 24, 5 days, in daylight</p><p>Santa rides along, stops at every seat with a treat for each child and poses for photos, on an hour out and back along Red Clay Creek in heated antique coaches. The trains fill fast on the two December weekends.</p><p class="amx-times">December 12, 13, 19 and 20: 12:30, 2:00 and 3:30 pm. December 24: 10:30 am, 12:30, 2:00, 3:30 and 5:30 pm. On December 9 the 12:30 train on December 12 had a waitlist and the 3:30 on December 13 was sold out.</p><p class="amx-trip__fare"><b>$25 to $29</b> projected price for a coach seat, under 2 free. The private parlor car is $700 a trip on Christmas Eve. Select a button below to see live pricing.</p>')
rep('<a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/wwrr/items/707399/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santa">Book Santa coach seats<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-link" href="https://fareharbor.com/embeds/book/wwrr/items/707400/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santa-parlor">Rent the parlor car<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-link" href="/christmas-train-rides/delaware/santa-claus-special-wilmington">Our Santa Claus Special guide</a>',
    btn(707399, 'santa') + lnk(707400, 'santa-parlor', 'Parlor car') + f'<a class="amx-link" href="{SANTA}">Santa Claus Special in Wilmington: our full guide</a>')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Holiday Lights Express</h3><p class="amx-trip__k">Most evenings December 10 to 31, at 5:30, 7:00 or 8:30 pm</p>',
    '<li class="amx-trip amx-trip--xmas" id="ride-lights"><div class="amx-trip__n"><b>10</b><span>Dec</span></div><div class="amx-trip__b"><h3>Holiday Lights Express</h3><p class="amx-trip__k">Dec 10 to 31, 15 evenings, at 5:30, 7:00 or 8:30 pm</p>')
rep('<p class="amx-trip__fare">Coach $20 adults 13 to 59, $19 seniors 60 and up, $18 children 2 to 12, a toddler on a lap free. A caboose for 15 to 20 people is $325 and the parlor car for 20 to 40 is $600.</p>',
    '<p class="amx-times">December 10 to 13, 17 to 20 and 23, then every evening from December 26 to 31. The table below shows which times still had seats on December 9.</p><p class="amx-trip__fare"><b>$18 to $20</b> projected price for a coach seat, a toddler on a lap free. A caboose for 15 to 20 people is $325 and the parlor car for 20 to 40 is $600. Select a button below to see live pricing.</p>')
rep('<a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/wwrr/items/707402/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="lights">Book Lights coach seats<span class="rtt-sr"> (opens in a new tab)</span></a>',
    btn(707402, 'lights'))
rep('<a class="amx-link" href="/christmas-train-rides/delaware/holiday-lights-express-wilmington">Our Holiday Lights guide</a>',
    f'<a class="amx-link" href="{LIGHTS}">Holiday Lights Express in Wilmington: our full guide</a>')
# cards by date: the Lights train (next December 10) before the Santa train (next December 12)
i = s.index('<li class="amx-trip amx-trip--xmas" id="ride-santa">'); j = s.index('<li class="amx-trip amx-trip--xmas" id="ride-lights">')
k = s.index('</li>', j) + 5
assert s[j - 1] == '\n' and i < j
s = s[:i] + s[j:k] + '\n' + s[i:j - 1] + s[k:]
rep('</ol>\n<h3 class="amx-h3">Every December departure still on sale</h3>',
    f'</ol>\n<p class="amx-note">{DISC}</p>\n<h3 class="amx-h3">Every December departure still on sale</h3>')
rep('<div class="amx-tbl amx-tbl--wwx"><table>', '<div class="amx-tbl amx-tbl--wwx" tabindex="0" role="region" aria-label="Christmas train departures by day"><table>')
# FareHarbor on December 9: Dec 11 has all three Lights trains again; Dec 12 only the 8:30; the Santa 3:30 on Dec 13 sold out
rep('<tr><th scope="row">Dec 11 <span>Fri</span></th><td>&middot;</td><td>7:00, 8:30 pm</td></tr>',
    '<tr><th scope="row">Dec 11 <span>Fri</span></th><td>&middot;</td><td>5:30, 7:00, 8:30 pm</td></tr>')
rep('<tr><th scope="row">Dec 12 <span>Sat</span></th><td>12:30 pm (waitlist), 2:00, 3:30 pm</td><td>7:00, 8:30 pm</td></tr>',
    '<tr><th scope="row">Dec 12 <span>Sat</span></th><td>12:30 pm (waitlist), 2:00, 3:30 pm</td><td>8:30 pm</td></tr>')
rep('<td>12:30, 2:00, 3:30 pm (waitlist)</td>', '<td>12:30, 2:00 pm (3:30 sold out)</td>')
rep('<p class="amx-note">Departures listed on the railroad&rsquo;s FareHarbor calendar on December 8, 2026; &ldquo;waitlist&rdquo; means that time was full that day. Fares from the same booking pages. A baby in a car seat on the Lights train needs its own free toddler seat. Times can change and seats sell out, so the booking page is the one to trust. Tickets are sold by the railroad through FareHarbor; Rally may earn a commission, at no cost to you.</p></section>',
    '<p class="amx-note">Departures listed on the railroad&rsquo;s FareHarbor calendar on December 9, 2026; &ldquo;waitlist&rdquo; means that time was full that day, and a time not shown had no seats left. Times can change and seats sell out, so the booking page is the one to trust.</p>\n'
    '<h3 class="amx-h3" id="fares">Christmas fares</h3>\n'
    '<div class="amx-tbl" tabindex="0" role="region" aria-label="Christmas fares"><table><caption class="rtt-sr">Wilmington and Western Christmas fares, December 2026</caption><thead><tr><th scope="col">Seat</th><th scope="col">Santa Claus Special</th><th scope="col">Holiday Lights Express</th></tr></thead><tbody>'
    '<tr><th scope="row">Adults 13 to 59</th><td>$29</td><td>$20</td></tr>'
    '<tr><th scope="row">Seniors 60 and up</th><td>$28</td><td>$19</td></tr>'
    '<tr><th scope="row">Children 2 to 12</th><td>$25</td><td>$18</td></tr>'
    '<tr><th scope="row">Under 2</th><td>Free</td><td>Free on a lap</td></tr>'
    '<tr><th scope="row">Parlor car, private</th><td>$700, Christmas Eve only</td><td>$600, 20 to 40 people</td></tr>'
    '<tr><th scope="row">Caboose, private</th><td>None listed</td><td>$325, 15 to 20 people</td></tr>'
    '</tbody></table></div>\n'
    f'<p class="amx-note">Fares read on the railroad&rsquo;s FareHarbor booking pages on December 9, 2026; private cars are priced per trip, and a baby in a car seat on the Lights train needs its own free toddler seat. Projected prices; the buttons above show live pricing. More about the <a href="{SANTA}">Santa Claus Special in Wilmington</a> and the <a href="{LIGHTS}">Holiday Lights Express in Wilmington</a>.</p></section>')

# 3. History: the facts behind the hook (National Register nomination, 1978) -----------------------------------------
NRHP = 'https://npgallery.nps.gov/AssetDetail/def50794-2ebd-4152-a38b-97c754f6b641'
rep('<li><b>1872</b><span>Opens October 19:',
    '<li><b>1871</b><span>On July 8, director Joshua T. Heald breaks ground before hundreds of onlookers. The mill owners along the creek, who had hauled their goods by wagon, wanted the line; by late summer some 200 men are at work in 16 places, blasting cuts through the granite hills and setting timber trestles over the creek.</span></li><li><b>1872</b><span>Opens October 19:')
rep('lease the line from the B&amp;O on weekends and run steam trains between Greenbank and Mt. Cuba.</span></li>',
    'lease the line from the B&amp;O on weekends and run steam trains between Greenbank and Mt. Cuba.</span></li><li><b>1968</b><span>The group moves the old Yorklyn station to Greenbank, where the original station had burned in the 1920s. A 1978 National Register survey found it the only building left from the original railroad.</span></li><li><b>1980</b><span>The line, Greenbank Station and the group&rsquo;s rolling stock are listed on the National Register of Historic Places.</span></li>')
rep('<p>Each rebuilt bridge was made to stand up to the next flood,',
    f'<p>The rock cuts are still the drama of the ride. Wooddale Cut, the longest, was blasted through a cone of solid rock about 40 feet high, and the path through it was only eleven feet wide, so narrow that cars swaying at speed risked scraping the walls. Mt. Cuba Cut is the deepest, 40 to 60 feet down through Cuba Hill. Both are described in the line&rsquo;s <a href="{NRHP}" target="_blank" rel="noopener">National Register nomination{SR}</a>.</p>\n<p>Each rebuilt bridge was made to stand up to the next flood,')

# 4. The other trips: their own booking calendars behind the alert buttons (no 2027 dates yet) ----------------------
rep('<div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="autumn">Email me when fall dates open</button></div>',
    '<div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="autumn">Email me when fall dates open</button>' + lnk(669081, 'autumn', 'Autumn Leaf Ramble booking calendar') + '</div>')
rep('<p>A themed ride that turns around past the Mt. Cuba grove without stopping there, a good length for small kids.</p></div></li>',
    '<p>A themed ride that turns around past the Mt. Cuba grove without stopping there, a good length for small kids.</p><div class="amx-trip__act">' + lnk(669026, 'ice-princess', 'Ice Princess Express booking calendar') + '</div></div></li>')
rep('<p>Veterans ride free. Steam engine 58 was dedicated as the Veteran&rsquo;s Locomotive in 1999.</p></div></li>',
    '<p>Veterans ride free. Steam engine 58 was dedicated as the Veteran&rsquo;s Locomotive in 1999.</p><div class="amx-trip__act">' + lnk(670053, 'veterans', 'Veterans Day train booking calendar') + '</div></div></li>')
rep('<button type="button" class="amx-btn" data-amx-alert="doodlebug">Email me about Doodlebug trips</button></div>',
    '<button type="button" class="amx-btn" data-amx-alert="doodlebug">Email me about Doodlebug trips</button>' + lnk(703704, 'hockessin', 'Hockessin Breakfast Special booking calendar') + '</div>')
rep('<p class="amx-note">Trip lengths from the railroad&rsquo;s FareHarbor booking list and Ask the Conductor page, checked December 8, 2026. Fares are posted with each run, and group fares are offered.</p></section>',
    f'<p class="amx-note">Trip lengths from the railroad&rsquo;s FareHarbor booking list and Ask the Conductor page. None of these trips had 2027 dates or fares posted on December 9, 2026; fares are posted with each run, and group fares are offered. {DISC}</p></section>')
rep('Dates for 2027 were not posted when we checked on December 8, 2026;', 'Dates for 2027 were not posted when we checked on December 9, 2026;')

# 5. FAQ: the price answer links to the fare table; the schedule answer is current ------------------------------------
F1o = 'In December 2026 the Santa Claus Special runs December 12, 13, 19 and 20 at 12:30, 2:00 and 3:30 pm and on Christmas Eve from 10:30 am to 5:30 pm. The Holiday Lights Express runs most evenings at 5:30, 7:00 and 8:30 pm through December 31. The departures table near the top of this page lists each day; it was read from the railroad&rsquo;s booking calendar on December 8, 2026.'
F1n = 'In December 2026 the Santa Claus Special runs December 12, 13, 19 and 20 at 12:30, 2:00 and 3:30 pm and on Christmas Eve from 10:30 am to 5:30 pm. The Holiday Lights Express runs most evenings from December 10 to 31 at 5:30, 7:00 and 8:30 pm. The departures table near the top of this page lists each day; it was read from the railroad&rsquo;s booking calendar on December 9, 2026.'
rep(F1o, F1n)
rep(F1o.replace('&rsquo;', '’'), F1n.replace('&rsquo;', '’'))
rep('<p>Coach is $29 for adults, $28 for seniors 60 and up and $25 for children 2 to 12; under 2 ride free. A private parlor car is $700.</p>',
    f'<p>Coach is $29 for adults, $28 for seniors 60 and up and $25 for children 2 to 12; under 2 ride free. A private parlor car is $700 on Christmas Eve. Every fare for both Christmas trains is in the <a href="#fares">Christmas fares table</a>, and the <a href="{SANTA}">Santa Claus Special in Wilmington</a> guide has the full details.</p>')
rep('Coach is $29 for adults, $28 for seniors 60 and up and $25 for children 2 to 12; under 2 ride free. A private parlor car is $700."',
    'Coach is $29 for adults, $28 for seniors 60 and up and $25 for children 2 to 12; under 2 ride free. A private parlor car is $700 on Christmas Eve."')
rep('<p>No. Santa rides only the Santa Claus Special.', f'<p>No. Santa rides only the <a href="{SANTA}">Santa Claus Special</a>.')

# 6. Sources, dates, structured data --------------------------------------------------------------------------------
rep('<li><a href="https://fareharbor.com/embeds/book/wwrr/items/" target="_blank" rel="noopener">The railroad&rsquo;s FareHarbor booking pages and calendars<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    f'<li><a href="{FH(707399)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>The railroad&rsquo;s FareHarbor booking page: Santa Claus Special{SR}</a></li>'
    f'<li><a href="{FH(707402)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>The railroad&rsquo;s FareHarbor booking page: Holiday Lights Express{SR}</a></li>'
    f'<li><a href="{NRHP}" target="_blank" rel="noopener">National Register of Historic Places nomination: Wilmington and Western Railroad (John C. Rumm, 1978; listed 1980){SR}</a></li>')
rep('<p>Schedule, fares, equipment status and policies checked December 8, 2026. Early history also from Wikipedia, first checked October 19, 2026.</p></details>',
    '<p>Schedule, fares, equipment status and policies checked December 8 and 9, 2026. Early history from the railroad&rsquo;s history page and the National Register nomination, read December 9, 2026, and from Wikipedia, first checked October 19, 2026.</p></details>')
rep('Updated December 8, 2026', 'Updated December 9, 2026')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
# a free lap child is not the lowest fare (playbook 9f); the TouristTrips feed the Events' offers
rep('"lowPrice": 0, "highPrice": 29, "offerCount": 4', '"lowPrice": 25, "highPrice": 29, "offerCount": 3')
rep('"lowPrice": 0, "highPrice": 20, "offerCount": 4', '"lowPrice": 18, "highPrice": 20, "offerCount": 3')
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}</style><nav class="rtt-mp-crumb"')

# checks ------------------------------------------------------------------------------------------------------------
import json
# Lead review: the share card shows a railroad photo, never Rally's book art (as on every other finished guide).
rep('<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/Rally_Takes_The_Train_Page_8.png" alt="" width="800" height="800" loading="lazy" decoding="async">',
    '<img src="https://cdn.filestackcontent.com/resize=width:800/6AiDQZEmQjWDFhjSpwjR" alt="" width="800" height="533" loading="lazy" decoding="async">')

def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic ', 'unforgettable', 'nestled', 'boasts', 'in the heart of', '&mdash;', '&ndash;']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')), a[:120]
assert 'wwrr/items/"' not in s and 'Book Santa coach seats' not in s and 'Our Santa Claus Special guide' not in s
assert s.count('id="fares"') == 1 and s.count('href="#fares"') == 1 and s.count('id="contact"') == 1
i = s.index('<script type="application/ld+json">'); json.loads(s[i + 35:s.index('</script>', i)])
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest(), len(src))
print('new ', hashlib.sha256(s.encode()).hexdigest(), len(s))
