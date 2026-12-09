# Conway Scenic Railroad (North Conway, NH) to the Colebrookdale standard, Dec 9 2026 (museum agent A).
# Like Heart of Dixie, this post had never been converted to the Arkansas & Missouri design (amx-page): it still had the
# old layout, the Rally "look inside" book section and the flip book. So this builder makes the amx body from the old
# one: every block the site scripts read (crumb, passport and share row, contact panel, highlights, nearby list, claim
# box, crosslinks, the structured data) is cut from the old body with a check that it occurs once, the A&M design system
# (fonts, amx-css, amx-js, amx-repair-css) is copied from the A&M post in this folder, and the words are new, from:
#   conwayscenic.com: excursions, Santa's Holiday Special, Snow Train, Winter Mountaineer, New Year's Eve Late Special,
#     Our Story and the FAQ (read Dec 9 2026)
#   FareHarbor conwayscenic and journeytothenorthpole: item lists and every item's calendar Dec 2026 to Nov 2027 (Santa's
#     Holiday Special and Journey to the North Pole had seats on every remaining train; the Snow Train runs Dec 26 to
#     Mar 14, the Winter Mountaineer from Dec 12 to Mar 18; no Valley Train or summer Mountaineer dates yet)
#   National Register nomination, North Conway Depot and Railroad Yard (1979)
#   the ride data for Journey to the North Pole (fares, show and boarding times, seat rules), checked Dec 7 and 9
# Every true fact of the old page is kept; the Halloween Express and 470 Club dates are now past and are worded so.
# Usage: python3 <this> <old body.html> <out.html> [publish moment]
import hashlib, html as H, json, re, sys

SLUG = "conway-scenic-railroad-north-conway-new-hampshire"
src = open(sys.argv[1]).read()
AM = open(__file__.rsplit("/", 1)[0] + "/arkansas-and-missouri-railroad-springdale.html").read()
URL = "https://www.rallytakesthetrain.com/museums/" + SLUG
CHECKED = "December 9, 2026"
PUB = sys.argv[3] if len(sys.argv) > 3 else "2026-12-09T02:07:00-08:00"

def one(hay, a, b, incl_b=True):
    """the one block from a to b (b included); a must occur once"""
    assert hay.count(a) == 1, (hay.count(a), a[:80])
    i = hay.index(a); j = hay.index(b, i)
    return hay[i:j + (len(b) if incl_b else 0)]

crumb = one(src, '<nav class="rtt-mp-crumb"', "</nav>")
row = one(src, '<p class="rtt-mp-row">', "</p>")
contact = one(src, '<div class="rtt-mp-contact" id="contact">', '</div></div><p class="rtt-mp-row">', incl_b=False) + "</div>"
assert contact.count("<div") == contact.count("</div>"), "contact block"
near = one(src, '<ul class="rtt-mp-near"', "</ul>")
more_btn = one(src, '<p class="rtt-mp-more">', "</p>")
route_more = one(src, '<div class="rtt-route-more">', "</ul></div>")
claim = one(src, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', "</p></div>")
xl = one(src, "<!-- rtt-crosslinks -->", "<!-- /rtt-crosslinks -->")
ld = json.loads(one(src, '<script type="application/ld+json">', "</script>")[len('<script type="application/ld+json">'):-len("</script>")])
old_hl = one(src, '<ul class="rtt-mp-hl" role="list">', "</ul>")
dm = one(src, '<div class="rtt-mp-dm">', "</ol></div>")
assert dm.count("set for November 7, 2026.") == 1
dm = dm.replace("set for November 7, 2026.", "which last ran on November 7, 2026.")
lede = one(src, '<p class="rtt-post__lede">', "</p>")
only = one(src, '<aside class="rtt-mp-unique rtt-rv" aria-labelledby="only-here">', "</aside>").replace('rtt-mp-unique rtt-rv"', 'rtt-mp-unique amx-only"')
old_faq = {int(m.group(1)): (m.group(2), m.group(3)) for m in re.finditer(r'<details id="faq-(\d+)"><summary>(.*?)</summary><p>(.*?)</p></details>', src)}
assert len(old_faq) == 20
fonts = one(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
amx_css = one(AM, '<style id="amx-css">', "</style>")
amx_js = one(AM, '<script id="amx-js">', "</script>")
rep_css = one(AM, '<style id="amx-repair-css">', "</style>").replace("#rtt-mp-arkansas-and-missouri-railroad-springdale", "#rtt-mp-" + SLUG)
fraunces = '<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">'
assert fraunces in src

js = amx_js
for a, b in [
    ('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
     'NAMES={"santa-2027":"Santa\'s Holiday Special 2027","jnp-2027":"Journey to the North Pole 2027","valley":"Valley Train 2027","mountaineer":"Mountaineer 2027","halloween":"Halloween Express","club470":"470 Club Excursion"}'),
    ('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"',
     'var U="' + URL + '",T="Conway Scenic Railroad: North Conway train tickets, Christmas and winter trains, fares"'),
    ('museum:"arkansas-missouri"', 'museum:"conway-scenic"'),
    ('item_id:"arkansas-missouri"', 'item_id:"conway-scenic"'),
    ('city:"Springdale"', 'city:"North Conway"'), ('b.set("city","Springdale")', 'b.set("city","North Conway")'),
    ('state:"Arkansas"', 'state:"New Hampshire"'), ('b.set("state","Arkansas")', 'b.set("state","New Hampshire")'),
    ('b.set("gate_version","amx-1")', 'b.set("gate_version","amx-csr-1")'),
    ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","nh-conway-day")'),
    ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Conway Scenic Railroad")'),
    ('b.set("town","Springdale")', 'b.set("town","North Conway")'),
    ('ride:"ar-springdale"', 'ride:"nh-conway-day"'),
    ('"The trips, cars and fares for the A&M train: "', '"The North Conway trains, Christmas and winter rides and fares at the Conway Scenic Railroad: "'),
]:
    n = js.count(a); assert n >= 1, a[:60]; js = js.replace(a, b)
assert "arkansas" not in js.lower() and "springdale" not in js.lower()

TAGS = "?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
FH = lambda pk, co="conwayscenic": f"https://fareharbor.com/embeds/book/{co}/items/{pk}/{TAGS}"
def fh(pk, key, label="See live pricing", go=True, co="conwayscenic"):
    return f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH(pk, co)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>'
def ext(url, label):
    return f'<a href="{url}" target="_blank" rel="noopener">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>'
IMG = lambda h, w=1200: f"https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:{w}/output=format:jpg,quality:80/{h}"
NOTE = f'<p class="amx-note">Dates checked {CHECKED}. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
SANTA_PAGE = "/christmas-train-rides/new-hampshire/santas-holiday-special-north-conway"
JNP_PAGE = "/christmas-train-rides/new-hampshire/journey-to-the-north-pole-north-conway"

# ---------- top: crumb, meta, lede, badges, passport and share ----------
badges = '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad with a museum</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mp-status">Trains all year: Christmas trains to December 23, the Snow Train and Winter Mountaineer to March</span></p>'
top = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="NH">\n'
       + crumb + '<p class="rtt-post__meta"><span>North Conway, New Hampshire &middot; Updated December 9, 2026 &middot; {MIN} min read</span></p>'
       + lede + badges + row + "</div>\n")

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
       '<li><a href="#christmas">Christmas trains from North Conway</a></li><li><a href="#story">From an 1874 depot to a railroad of its own</a></li>'
       '<li><a href="#museum">The station, the roundhouse and two routes</a></li><li><a href="#trips">Winter trains and the rest of the year</a></li>'
       '<li><a href="#cars">Seat classes and fares</a></li><li><a href="#year">The Conway Scenic year and ticket alerts</a></li>'
       '<li><a href="#kids">Which ride for which kid</a></li><li><a href="#before">Know before you go</a></li>'
       '<li><a href="#people">Volunteers first, a working railroad now</a></li>'
       '<li><a href="#nearby">Nearby train museums</a></li><li><a href="#faq">Questions families ask</a></li></ol></nav>')

# ---------- Christmas ----------
xmas = f'''<section class="rtt-mp-sec amx amx-trips amx-xmas" id="christmas" aria-labelledby="csr-xmas-h" data-teaser="A daylight Santa ride to Conway and back, an evening trip to Santa&#39;s Workshop, and a New Year&#39;s Eve train over Crawford Notch."><h2 id="csr-xmas-h">Christmas trains from North Conway, through December 23</h2>
<p>Two Christmas trains leave the 1874 station this December, one by daylight and one after dark. Santa&rsquo;s Holiday Special is the railroad&rsquo;s own: about an hour down the valley to Conway and back on its heritage cars. Journey to the North Pole is an evening production that charters the Conway Scenic&rsquo;s train for a ride to Santa&rsquo;s Workshop. On December 9 both still had seats on every remaining train on their booking calendars.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas" id="ride-santas-holiday-special"><div class="amx-trip__n"><b>10</b><span>Dec</span></div><div class="amx-trip__b"><h3>Santa&rsquo;s Holiday Special</h3><p class="amx-trip__k">December 10, 12, 13, 17, 19, 20, 22 and 23, 2026: 9:30 am, 11:30 am and 1:30 pm on weekends, 11:30 am and 1:30 pm on the weekdays</p><p>The railroad calls it a classic daylight excursion with a taste of Christmas spirit on its heritage railcars, and says Santa himself may make a guest appearance for young riders. The trip runs 60 to 80 minutes, south over the old Boston &amp; Maine Conway Branch to Conway and back. You pick a class when you book: coach, Comfort Class or the Observation Dome. On December 9 every remaining train had coach seats; Comfort Class and the dome were down to their last few on some trains.</p><p class="amx-trip__fare"><b>$21 to $53</b> projected price: coach $27 for ages 13 and up and $21 for ages 4 to 12, with ages 3 and under free; Comfort Class $39, $26 and $16; Observation Dome $53, $45 and $34. Select a button below to see live pricing.</p><div class="amx-trip__act">{fh(342350, "santa-coach", "Coach")}{fh(342357, "santa-comfort", "Comfort Class", go=False)}{fh(342358, "santa-dome", "Observation Dome", go=False)}<a class="amx-link" href="{SANTA_PAGE}">Santa&rsquo;s Holiday Special in North Conway: our full guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas" id="ride-journey-to-the-north-pole"><div class="amx-trip__n"><b>10</b><span>Dec</span></div><div class="amx-trip__b"><h3>Journey to the North Pole</h3><p class="amx-trip__k">December 10 to 13, 18 to 20, 22 and 23, 2026: shows at 4:30 pm (boarding 4:15) and 7:10 pm (boarding 6:55); December 13 and 20 early show only</p><p>An evening Santa production that borrows the Conway Scenic&rsquo;s train at North Conway Station for a ride to Santa&rsquo;s Workshop, where families visit with Santa before riding back; the whole outing takes about two and a half hours. The Believe in Books Literacy Foundation runs it as a fundraiser for children&rsquo;s literacy. Every ticket includes the full experience, and the higher classes add up-front seating in the Workshop and a coloring book for children. Seats are assigned when you buy and cannot be changed afterward, so buy the whole family&rsquo;s seats in one order. Wheelchair seating is in the Bemis coach; train doorways are 24 inches wide.</p><p class="amx-trip__fare"><b>$75 to $105</b> projected price a seat: Coach $75, First Class $90, Upper Dome $105. Select the button below to see live pricing.</p><div class="amx-trip__act">{fh(667101, "jnp", co="journeytothenorthpole")}<a class="amx-link" href="{JNP_PAGE}">Journey to the North Pole in North Conway: our full guide</a></div></div></li>
<li class="amx-trip" id="ride-new-years-eve"><div class="amx-trip__n"><b>31</b><span>Dec</span></div><div class="amx-trip__b"><h3>New Year&rsquo;s Eve Late Special</h3><p class="amx-trip__k">December 31, 2026: boards 8:00 pm, leaves 8:15 pm, back just after midnight; adults over 21 only</p><p>A one-night train west into the Mount Washington Valley and over Crawford Notch, with on-board entertainment, so passengers ring in 2027 on the train. Drinks and snacks are sold on board. It is one for the grown-ups of the family.</p><p class="amx-trip__fare"><b>$147</b> projected price a ticket. Select the button below to see live pricing.</p><div class="amx-trip__act">{fh(685071, "nye")}</div></div></li>
</ol>
<figure class="amx-ph"><img src="{IMG("0t7O8H4VR9yIZVPWOuOa")}" width="1200" height="1010" alt="Santa in his red suit and hat smiling in a decorated railroad car" loading="lazy" decoding="async"><figcaption>Santa aboard Santa&rsquo;s Holiday Special. <span>Photo: Conway Scenic Railroad</span></figcaption></figure>
{NOTE}</section>'''

# ---------- History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="csr-story-h" data-teaser="An 1874 depot said to have been inspired by a trip to Russia, ski trains from Boston, and a Snow Train ride in 1968 that started a railroad."><h2 id="csr-story-h">From an 1874 depot to a railroad of its own</h2>
<p>Trains came to the Mount Washington Valley later than to most of New England. The Portland &amp; Ogdensburg reached North Conway in 1871, a line that later became part of the Maine Central&rsquo;s Mountain Division through Crawford Notch. A second line arrived in 1872 and grew into the Boston &amp; Maine&rsquo;s Conway Branch. For close to a century those rails carried visitors and freight into the valley.</p>
<h3 class="amx-h3">A station said to come from a trip to Russia</h3>
<p>The station everyone photographs was built in 1874. Its National Register nomination calls it a Victorian interpretation of Russian provincial architecture, said to have been inspired by a visit to Russia by an official of the Portsmouth, Great Falls and Conway Railroad, and names its designer, Nathaniel J. Bradlee, a well-known planner of commercial buildings. It has twin towers with mansard caps and their original iron cresting, a curved mansard roof, and inside, the original black walnut wainscoting. It held a ticket office, a baggage room and separate waiting rooms for men and women. Beside it the same carpenters are believed to have built a four-stall wooden roundhouse for the line&rsquo;s wood-burning locomotives, with a steel turntable in a granite-lined pit, turned by air from the locomotives&rsquo; own brakes. From the 1930s to the 1950s the station was the end of the line for ski trains from Boston.</p>
<h3 class="amx-h3">The Snow Train that started it</h3>
<p>By the early 1960s the automobile had won, regular passenger service to North Conway ended, and the station and yard had faded badly. In 1965 two local businessmen, William Levy and Carroll P. Reed, bought the North Conway railroad property to protect the village&rsquo;s character. In February 1968 Dwight A. Smith stepped off a re-created Snow Train and, in his own words, saw that it was all there: the old station, the roundhouse, the park and the mountains beyond.</p>
<p>Smith partnered with Levy and Reed, and together they redeveloped the station and several miles of the former Conway Branch. He led a committed group of volunteers who restored a steam locomotive and brought historic cars, the station and the roundhouse back to life. Public excursions began on August 4, 1974, with the first 94 tickets sold, a date the railroad still marks every year. In those early seasons most trains were pulled by steam locomotive 47 (7470), photographed at the North Conway roundhouse in the early 1970s.</p>
<p>Since 1995 the railroad has also run longer trips over the state-owned former Maine Central Mountain Division through Crawford Notch. Today it owns the Conway line and leases the Mountain Division, which belongs to the State of New Hampshire. The North Conway station complex has been listed on the National Register of Historic Places since 1979, and every trip still starts and ends there.</p>
<figure class="amx-ph"><img src="{IMG("xbzlxLDVTwKX3vRSmuRP")}" width="1200" height="800" alt="A red diesel with a snowplow beside the yellow North Conway station at sunrise after a snowfall" loading="lazy" decoding="async"><figcaption>The 1874 station on a winter morning. <span>Photo: Conway Scenic Railroad</span></figcaption></figure>
<p class="amx-note">History from the railroad&rsquo;s Our Story page and the National Register nomination for the North Conway Depot and Railroad Yard (1979), read {CHECKED}.</p></section>'''

# ---------- The station and the two routes ----------
museum = f'''<section class="rtt-mp-sec amx" id="museum" aria-labelledby="csr-see-h" data-teaser="A short valley ride for small children and a four-hour climb through Crawford Notch, both from the same Victorian depot."><h2 id="csr-see-h">The station, the roundhouse and two very different rides</h2>
<p>Everything begins at the North Conway station in the village, the restored 1874 building with the railroad yard and roundhouse beside it. Most families choose the Valley Train, an 11-mile round trip south to Conway along the Boston &amp; Maine branch that takes about an hour. Riders pick a seat class: coach, Comfort Class, the Observation Dome, or, in foliage season, the Gertrude Emma car of 1898. Most trips have a snack bar selling hot dogs, nachos, cookies, popcorn and drinks.</p>
<p>The Mountaineer is the big trip: a 4 to 4.5 hour round trip of 50 to 60 miles over the Mountain Division into Crawford Notch, styled after 1950s long distance travel. It follows the Saco River, crosses Frankenstein Trestle and Willey Brook Bridge high above the valley floor, and climbs to Gateway Cut, a spot once printed on early 20th century postcards. Once a year, the 470 Club Excursion makes an even longer run over the Notch with photo stops beside specially arranged vintage locomotives and cars.</p></section><aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Conway Scenic Railroad">{dm}</aside>'''

# ---------- Winter trains and the rest of the year ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="csr-trips-h" data-teaser="The Snow Train runs from December 26 to March, the Winter Mountaineer climbs Crawford Notch in the snow, and summer dates come later."><h2 id="csr-trips-h">Winter trains and the rest of the year</h2>
<p>The railroad runs all year. After Christmas the Snow Train takes over the valley run, and the Winter Mountaineer keeps climbing Crawford Notch until March. The Valley Train and the summer Mountaineer had no 2027 dates on the booking calendar on December 9, so those cards have an alert first and the calendar second.</p>
<ol class="amx-list" role="list">
<li class="amx-trip" id="ride-snow-train"><div class="amx-trip__n"><b>26</b><span>Dec</span></div><div class="amx-trip__b"><h3>Snow Train</h3><p class="amx-trip__k">December 26, 2026 to March 14, 2027, weekends, the holiday weeks and February vacation week: 11:00 am, 12:30, 2:00 and 3:30 pm</p><p>About an hour down and back on the Conway Branch, recreating a trip from town to town on a mid-20th century passenger train in a frosty landscape. This winter it runs from North Conway to Conway; it does not go to Attitash.</p><p class="amx-trip__fare"><b>$21 to $52</b> projected price: coach $27 and $21, ages 3 and under free; Comfort Class $39, $33 and $23; Observation Dome $52, $44 and $33 (adults 13 and up, children 4 to 12, toddlers). Select a button below to see live pricing.</p><div class="amx-trip__act">{fh(432546, "snow-coach", "Coach")}{fh(432563, "snow-comfort", "Comfort Class", go=False)}{fh(346947, "snow-dome", "Observation Dome", go=False)}</div></div></li>
<li class="amx-trip" id="ride-winter-mountaineer"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b"><h3>Winter Mountaineer</h3><p class="amx-trip__k">Select dates from December 12, 2026 to March 18, 2027, leaving North Conway at 10:30 am</p><p>The Mountaineer&rsquo;s route through Crawford Notch in the snow, about four hours and 50 miles round trip, in a classic mid-20th century streamlined train. Pets are not allowed on it.</p><p class="amx-trip__fare"><b>$31 to $198</b> projected price: coach $83, $63 and $31; Comfort Class $130, $79 and $48; Observation Dome $198, $160 and $110 (adults 13 and up, children 4 to 12, toddlers). Select a button below to see live pricing.</p><div class="amx-trip__act">{fh(585936, "wm-coach", "Coach")}{fh(585938, "wm-comfort", "Comfort Class", go=False)}{fh(585939, "wm-dome", "Observation Dome", go=False)}</div></div></li>
<li class="amx-trip" id="ride-valley-train"><div class="amx-trip__n"><b>55</b><span>minutes</span></div><div class="amx-trip__b"><h3>Valley Train</h3><p class="amx-trip__k">North Conway to Conway and back, 11 miles, from spring to fall</p><p>The railroad built this ride for families and first-time riders: about 55 minutes on a vintage branch line train through the countryside between North Conway and Conway. Children 3 and under ride free in coach when booked with an adult.</p><p class="amx-trip__fare"><b>$18 to $40</b> projected price, the fares posted in October 2026: coach $24 for ages 13 and up and $18 for ages 4 to 12; Comfort Class $31 and $23; Observation Dome $40 and $30. No 2027 dates were on sale on December 9; select the alert button to hear when they are.</p><div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="valley">Alert me for the 2027 Valley Train</button>{fh(363901, "valley", "See the booking calendar", go=False)}</div></div></li>
<li class="amx-trip" id="ride-mountaineer"><div class="amx-trip__n"><b>4</b><span>hours</span></div><div class="amx-trip__b"><h3>Mountaineer</h3><p class="amx-trip__k">Usually May to November: 10:30 am in spring and late fall, 9:00 am and 1:30 pm from July through October</p><p>The railroad&rsquo;s flagship trip through Crawford Notch, 4 to 4.5 hours round trip. On select summer and fall days you can board at Crawford instead, at 11:00 am, and ride to North Conway and back. The Observation Dome often sells out first.</p><p class="amx-trip__fare">Fares vary by class, age and season and show with the dates; no 2027 dates were on sale on December 9. Select the alert button to hear when they are.</p><div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="mountaineer">Alert me for the 2027 Mountaineer</button>{fh(363870, "mountaineer", "See the booking calendar", go=False)}</div></div></li>
</ol>
<figure class="amx-ph"><img src="{IMG("SKObkOpHRQ2usNm1Mv7D")}" width="1200" height="760" alt="A yellow and green diesel, number 252, leading a train through snow with Mount Washington white behind it" loading="lazy" decoding="async"><figcaption>A winter train with Mount Washington behind it. <span>Photo: Conway Scenic Railroad</span></figcaption></figure>
<p>The calendar also holds one-off trains through the year: the Halloween Express on two October days, the yearly 470 Club Excursion, a Murder on the Rails mystery train on winter Saturdays from January 16 to March 13, 2027, and the Off the Rails comedy tour. Groups book through Jack Duffin, the group sales manager, at (603) 356-5251, extension 21.</p>
{NOTE}</section>'''

# ---------- Seat classes and fares ----------
cars = f'''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="csr-cars-h" data-teaser="Coach, Comfort Class or the Observation Dome on most trains: the same ride, a different seat, and toddlers free in coach."><h2 id="csr-cars-h">Seat classes and what each train costs</h2>
<p>Most Conway Scenic trains sell three classes. Coach is open seating, in groups of two or four, and on some cars the windows open. Comfort Class is roomier and climate controlled, with assigned seats. The Observation Dome puts you upstairs in a 1950s dome car under glass for the widest view, and on the Mountaineer it is the class that sells out first. Children 3 and under ride free in coach with an adult but still need a ticket; in Comfort Class and the dome they pay a toddler fare. The railroad may change locomotives and cars without notice, so the equipment can differ from photos.</p>
<h3 class="amx-h3" id="fares">Every fare in one table</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">Conway Scenic Railroad fares, from the railroad&rsquo;s ride pages and booking calendar, checked {CHECKED}</caption><thead><tr><th scope="col">Train and class</th><th scope="col">Adults 13+</th><th scope="col">Ages 4 to 12</th><th scope="col">3 and under</th></tr></thead><tbody>
<tr><th scope="row">Santa&rsquo;s Holiday Special, coach</th><td>$27</td><td>$21</td><td>Free</td></tr>
<tr><th scope="row">Santa&rsquo;s Holiday Special, Comfort Class</th><td>$39</td><td>$26</td><td>$16</td></tr>
<tr><th scope="row">Santa&rsquo;s Holiday Special, Observation Dome</th><td>$53</td><td>$45</td><td>$34</td></tr>
<tr><th scope="row">Journey to the North Pole (every age)</th><td>$75 to $105</td><td>$75 to $105</td><td>$75 to $105</td></tr>
<tr><th scope="row">Snow Train, coach</th><td>$27</td><td>$21</td><td>Free</td></tr>
<tr><th scope="row">Snow Train, Comfort Class</th><td>$39</td><td>$33</td><td>$23</td></tr>
<tr><th scope="row">Snow Train, Observation Dome</th><td>$52</td><td>$44</td><td>$33</td></tr>
<tr><th scope="row">Winter Mountaineer, coach</th><td>$83</td><td>$63</td><td>$31</td></tr>
<tr><th scope="row">Winter Mountaineer, Comfort Class</th><td>$130</td><td>$79</td><td>$48</td></tr>
<tr><th scope="row">Winter Mountaineer, Observation Dome</th><td>$198</td><td>$160</td><td>$110</td></tr>
<tr><th scope="row">Valley Train, coach (2026)</th><td>$24</td><td>$18</td><td>Free</td></tr>
<tr><th scope="row">Valley Train, Comfort Class (2026)</th><td>$31</td><td>$23</td><td>Toddler fare</td></tr>
<tr><th scope="row">Valley Train, Observation Dome (2026)</th><td>$40</td><td>$30</td><td>Toddler fare</td></tr>
<tr><th scope="row">New Year&rsquo;s Eve Late Special</th><td>$147, adults over 21 only</td><td>None</td><td>None</td></tr>
</tbody></table></div>
<p class="amx-note">Journey to the North Pole sells Coach at $75, First Class at $90 and Upper Dome at $105 for every rider. Fares are projected prices; the booking buttons have the live ones. The posted fares list adult, child and toddler prices only, with no separate senior fare.</p></section>'''

# ---------- The year and the alerts ----------
year = '''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="csr-year-h" data-teaser="Snow trains in winter, the Valley Train and Mountaineer from spring, a Halloween party in October and Santa in December."><h2 id="csr-year-h">The Conway Scenic year</h2>
<p>Trains run every season here, and each kind goes on sale on its own, a season at a time.</p>
<ul class="amx-cal" role="list"><li><b>Winter</b><span>Snow Train from December 26 to mid-March, Winter Mountaineer to March, Murder on the Rails on winter Saturdays</span></li><li><b>Spring</b><span>Valley Train and the Mountaineer start again; the Mountaineer usually from May</span></li><li><b>Summer</b><span>Two Mountaineers a day from July through October, plus boarding at Crawford on select days</span></li><li><b>Fall</b><span>Foliage weeks with the Gertrude Emma car on the Valley Train, the Halloween Express in late October and the 470 Club Excursion</span></li><li><b>Christmas</b><span>Santa&rsquo;s Holiday Special and Journey to the North Pole from late November to December 23, and the New Year&rsquo;s Eve Late Special</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="csr-alert-h"><h3 id="csr-alert-h">Hear first when 2027 tickets open</h3><p>Holiday trains and foliage domes go fast. Tick what your family would ride and we will send one short email when those dates open.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="santa-2027" checked><span>Santa&rsquo;s Holiday Special 2027</span></label><label><input type="checkbox" name="s" value="jnp-2027"><span>Journey to the North Pole 2027</span></label><label><input type="checkbox" name="s" value="valley"><span>Valley Train 2027</span></label><label><input type="checkbox" name="s" value="mountaineer"><span>Mountaineer 2027</span></label><label><input type="checkbox" name="s" value="halloween"><span>Halloween Express</span></label><label><input type="checkbox" name="s" value="club470"><span>470 Club Excursion</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a guide for train families, not by the railroad. One click takes you off the list. <a href="/privacy">How we handle your email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="csr-kids-h" data-teaser="The one-hour Valley Train and Snow Train suit toddlers; the four-hour Mountaineer is for older kids and patient rail fans."><h2 id="csr-kids-h">Which ride for which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 4</b><span>The Valley Train or the Snow Train: about an hour, free in coach for 3 and under, and a snack bar if the ride lands near lunch.</span></li><li><b>4 to 8</b><span>Santa&rsquo;s Holiday Special in daylight, the Halloween Express in costume, or the dome on the Valley Train for the view.</span></li><li><b>9 and up</b><span>The Mountaineer or the Winter Mountaineer through Crawford Notch, over Frankenstein Trestle and Willey Brook Bridge.</span></li></ul>
<p>The railroad built the Valley Train with children and first-time riders in mind: it lasts about an hour, so little ones get the whistle, the rocking cars and the view without getting restless. Seasonal trains are made for kids too. The Halloween Express is a not-too-spooky party on the rails with costumed characters and treats, and Santa&rsquo;s Holiday Special is a daytime ride where Santa may pay a visit. The Mountaineer runs four hours or more, which suits older children and patient rail fans better than toddlers.</p></section>'''

glance = ('<div class="rtt-mp-panel amx-glance"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Conway Scenic Railroad at a glance</p><dl>'
    '<dt>Hours</dt><dd>Trains all year; departure times vary by train and date, so check the booking calendar for your day</dd>'
    '<dt>Admission</dt><dd>Valley Train coach: adults $24, ages 4 to 12 $18, 3 and under free (2026); Santa&rsquo;s Holiday Special and Snow Train coach from $21</dd>'
    '<dt>Train rides</dt><dd>Valley Train (about 1 hour, 11 miles), Mountaineer (4 to 4.5 hours, Crawford Notch), Snow Train and Winter Mountaineer in winter, plus seasonal specials</dd>'
    '<dt>Seasonal events</dt><dd>Santa&#x27;s Holiday Special, Journey to the North Pole, New Year&rsquo;s Eve Late Special, Snow Train, Winter Mountaineer, Halloween Express, 470 Club Excursion, Off the Rails comedy tour</dd>'
    '<dt>Plan for</dt><dd>About 1.5 hours for the Valley Train or Snow Train; most of a day for the Mountaineer</dd>'
    '<dt>Best for</dt><dd>Families with young kids, foliage seekers and rail fans</dd>'
    '<dt>Best ages</dt><dd>All ages on the Valley Train; age 8 and up for the Mountaineer</dd>'
    f'</dl><p class="rtt-mp-checked">Hours and prices as the railroad posts them, checked {CHECKED}. Confirm before you go.</p>{old_hl}</div>{contact}</div>')

before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="csr-before-h" data-teaser="Every train leaves the station on Norcross Circle in North Conway Village, and the railroad can swap engines and cars without notice."><h2 id="csr-before-h">Know before you go</h2>
<div class="amx-depots"><div><h3>North Conway Station</h3><p>38 Norcross Circle, North Conway, NH 03860, in the village center. Every train starts and ends here, including Journey to the North Pole; on select summer and fall days the Mountaineer also boards at Crawford. The mailing address is PO Box 1947, North Conway, NH 03860.</p><a class="amx-link" href="https://www.google.com/maps/search/?api=1&amp;query=Conway%20Scenic%20Railroad%2C%2038%20Norcross%20Circle%2C%20North%20Conway%2C%20NH%2003860" target="_blank" rel="noopener">Directions<span class="rtt-sr"> (opens in a new tab)</span></a></div></div>
<ul class="amx-dos" role="list"><li><b>Book online ahead,</b> especially for holiday trains and foliage season; the number of seats per train varies, and the calendar has the up-to-the-minute count.</li><li><b>Toddlers 3 and under</b> ride free in coach but still need a ticket booked with your adult tickets.</li><li><b>Pick the Observation Dome</b> for the best views; it costs more than coach.</li><li><b>Parking:</b> the railroad posts no detailed parking instructions, so call (603) 356-5251 before a busy foliage or holiday weekend.</li><li><b>Equipment can change.</b> The railroad may switch locomotives and cars without notice, so do not count on a specific engine.</li><li><b>No pets</b> on the Winter Mountaineer.</li></ul>
{glance}</section>'''

people = '''<section class="rtt-mp-sec amx" id="people" aria-labelledby="csr-people-h" data-teaser="Volunteers rebuilt the first engine by hand; today staff run the trains, and every ticket helps keep the line going."><h2 id="csr-people-h">Volunteers first, a working railroad now</h2><p>Conway Scenic began with Dwight Smith and a crew of volunteers who rebuilt equipment by hand, and today it is a working railroad, owned by Profile Mountain Holdings, with staff for group sales, events, marketing and the gift shop and snack bars. The railroad counts itself one of the White Mountains&rsquo; leading attractions and a regional economic engine. Riding a train, booking a group trip or shopping in the station gift shop all help keep the line running.</p></section>'''

nearby_html = one(src, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', "</section>")
nearby_html = nearby_html.replace('data-teaser', 'data-x').replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">',
    '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby" data-teaser="The Mount Washington Cog Railway is about 18 miles away, and three more White Mountains trains are within half an hour.">')

share = f'''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="{IMG("e9ZrbNMwSXqu4OCTFiHD", 800)}" alt="" width="800" height="421" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Planning this with someone?</h2><p>Send them the Christmas and winter trains, the seat classes and the fares in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button><a class="amx-chip" data-amx-share="sms" data-ke-skip data-no-rbo href="#">Text</a><a class="amx-chip" data-amx-share="whatsapp" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">WhatsApp</a><a class="amx-chip" data-amx-share="facebook" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Facebook</a><a class="amx-chip" data-amx-share="pinterest" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Pinterest</a><a class="amx-chip" data-amx-share="email" data-ke-skip data-no-rbo href="#">Email</a><a class="amx-chip" data-amx-share="x" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">X</a><a class="amx-chip" data-amx-share="threads" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Threads</a><a class="amx-chip" data-amx-share="bluesky" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Bluesky</a><a class="amx-chip" data-amx-share="reddit" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Reddit</a></div></div></aside>'''

# ---------- tail: sources, FAQ, structured data ----------
srcs = [("https://www.conwayscenic.com/", "Conway Scenic Railroad official website"),
        ("https://www.conwayscenic.com/conway-scenic-railroad-our-story/", "Conway Scenic Railroad: Our Story"),
        ("https://www.conwayscenic.com/excursions/", "Conway Scenic Railroad: excursions"),
        ("https://www.conwayscenic.com/excursions/santas-holiday-express/", "Conway Scenic Railroad: Santa&rsquo;s Holiday Special"),
        ("https://www.conwayscenic.com/excursions/snow-train/", "Conway Scenic Railroad: Snow Train"),
        ("https://www.conwayscenic.com/excursions/winter-mountaineer/", "Conway Scenic Railroad: Winter Mountaineer"),
        ("https://www.conwayscenic.com/new-years-eve-late-special/", "Conway Scenic Railroad: New Year&rsquo;s Eve Late Special"),
        ("https://www.conwayscenic.com/frequently-asked-questions/", "Conway Scenic Railroad: frequently asked questions"),
        ("https://www.journeytothenorthpole.org/ticketlevels", "Journey to the North Pole: ticket levels"),
        ("https://npgallery.nps.gov/NRHP/GetAsset/NRHP/79003792_text", "National Register of Historic Places nomination: North Conway Depot and Railroad Yard"),
        ("https://www.facebook.com/ConwayScenicRailroad", "Conway Scenic Railroad on Facebook"),
        ("https://www.instagram.com/conwayscenicrailroad", "Conway Scenic Railroad on Instagram"),
        ("https://www.youtube.com/channel/UCSOpN9YBrGuO06K593G8zqQ", "Conway Scenic Railroad on YouTube"),
        ("https://twitter.com/ConwayScenicRR", "Conway Scenic Railroad on X")]
sources = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
           + "".join(f"<li>{ext(u, t)}</li>" for u, t in srcs)
           + f'<li><a href="{FH(342350)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Santa&rsquo;s Holiday Special booking calendar on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
           + f'</ul><p>Trains, fares, dates and policies from the railroad&rsquo;s own pages and its FareHarbor calendars, checked {CHECKED}; history from the railroad&rsquo;s Our Story page and the National Register nomination for the station and yard.</p></details>')

def oq(n): return old_faq[n]
FAQ = [
 ("How much are Conway Scenic Railroad tickets?",
  f'It depends on the train and the class. The Valley Train posted coach fares of $24 for adults 13 and up and $18 for children 4 to 12 in 2026, with Comfort Class at $31 and $23 and the Observation Dome at $40 and $30. This winter, Santa&rsquo;s Holiday Special and the Snow Train start at $27 and $21 in coach, and the Winter Mountaineer at $83 and $63. Toddlers 3 and under ride free in coach. The <a href="#fares">fare table</a> has every train.'),
 oq(2), oq(3),
 ("What is the Conway Scenic Railroad schedule?",
  "Trains run all year. In winter the Snow Train runs from December 26 to March 14 and the Winter Mountaineer from December to March; the Valley Train and the Mountaineer run from spring to fall, and the holiday trains run from late November to December 23. Departure times change by date and by train, so check the booking calendar for your day. The railroad may change locomotives and cars at any time."),
 oq(5), oq(6), oq(7), oq(8),
 ("Does Conway Scenic Railroad run a Christmas train?",
  f'Yes, two. Santa&rsquo;s Holiday Special is the railroad&rsquo;s daytime ride to Conway and back, 60 to 80 minutes, where Santa may make an appearance; in 2026 it runs to December 23, from $27 for adults and $21 for children in coach. Journey to the North Pole is an evening trip to Santa&rsquo;s Workshop on the Conway Scenic&rsquo;s train, about two and a half hours, from $75 a seat. Our guides: <a href="{SANTA_PAGE}">Santa&rsquo;s Holiday Special in North Conway</a> and <a href="{JNP_PAGE}">Journey to the North Pole in North Conway</a>.'),
 ("Is there a Halloween train at Conway Scenic Railroad?",
  "Yes. The Halloween Express is a kid-friendly, not-too-spooky ride of just under an hour on vintage railcars, with Halloween characters and treats, and costumes are encouraged. In 2026 it ran on October 24 and 25 only, with fares from $30. Check the railroad&#x27;s website for next year&rsquo;s dates."),
 oq(11), oq(12),
 ("Where is the Conway Scenic Railroad station?",
  "The station is at 38 Norcross Circle in North Conway, New Hampshire, in the historic village center of the Mount Washington Valley. The building dates to 1874 and was designed by Nathaniel J. Bradlee, and the station and yard have been on the National Register of Historic Places since 1979. The mailing address is PO Box 1947, North Conway, NH 03860."),
 oq(14), oq(15),
 ("When did the Conway Scenic Railroad start?",
  "The railroad ran its first public excursion on August 4, 1974, selling 94 tickets, and it celebrates that anniversary every year. It was founded by Dwight A. Smith with businessmen Carroll P. Reed and William Levy, who had bought the North Conway railroad property in 1965. Volunteers led by Smith restored a steam locomotive and other equipment to get it started."),
 oq(17), oq(18), oq(19), oq(20),
]
faq_html = (f'<h2 id="faq">Conway Scenic Railroad: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">'
            + "".join(f'<details id="faq-{i}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ, 1)) + "</div>")
back = '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-new-hampshire">Back to train museums in New Hampshire</a></nav>'

# ---------- structured data ----------
plain = lambda x: re.sub(r"\s+", " ", H.unescape(re.sub(r"<[^>]+>", "", x))).strip()
HERO = "https://cdn.filestackcontent.com/rotate=deg:exif/e9ZrbNMwSXqu4OCTFiHD"
img = {"@type": "ImageObject", "url": HERO, "width": 1642, "height": 864,
       "caption": "A Boston and Maine diesel with a Christmas wreath in the snow beside the North Conway station", "creditText": "Conway Scenic Railroad"}
DESC = "Conway Scenic Railroad tickets for 2026: prices and schedule for every valley, Crawford Notch, snow and Christmas train from North Conway, with live prices."
G = ld["@graph"]
byid = {n.get("@id"): n for n in G}
mu = byid[URL + "#museum"]
mu["image"] = img
mu["additionalProperty"] = [
    {"@type": "PropertyValue", "name": "Santa's Holiday Special 2026", "value": "December 10 to 23; coach $27 adults, $21 ages 4 to 12, 3 and under free; Comfort Class and Observation Dome cost more"},
    {"@type": "PropertyValue", "name": "Snow Train 2026 to 2027", "value": "December 26 to March 14; coach $27 and $21"},
    {"@type": "PropertyValue", "name": "Valley Train fares 2026", "value": "Coach $24 adults, $18 ages 4 to 12, 3 and under free; Comfort Class $31 and $23; Observation Dome $40 and $30"}]
op = byid[URL + "#operator"]
op["foundingDate"] = "1974-08-04"
def trip(key, name, desc, items, low, high, avail="https://schema.org/InStock", co="conwayscenic"):
    return {"@type": "TouristTrip", "@id": URL + "#trip-" + key, "name": name, "description": desc, "touristType": "Families with children",
            "provider": {"@id": URL + "#operator"},
            "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": {"@id": URL + "#museum"}}]},
            "offers": {"@type": "AggregateOffer", "lowPrice": low, "highPrice": high, "priceCurrency": "USD", "availability": avail,
                       "url": FH(items, co).replace("&amp;", "&")}}
G += [trip("snow-train", "Snow Train", "About an hour from North Conway to Conway and back on the Conway Branch, December 26, 2026 to March 14, 2027.", 432546, 21, 52),
      trip("winter-mountaineer", "Winter Mountaineer", "About four hours and 50 miles round trip from North Conway through Crawford Notch, select dates December 12, 2026 to March 18, 2027, at 10:30 am.", 585936, 31, 198),
      trip("valley-train", "Valley Train", "An 11-mile round trip of about 55 minutes from North Conway to Conway on the former Boston & Maine Conway Branch, from spring to fall.", 363901, 18, 40, "https://schema.org/PreOrder"),
      trip("new-years-eve", "New Year's Eve Late Special", "December 31, 2026: a train over Crawford Notch from 8:15 pm, back just after midnight; adults over 21 only.", 685071, 147, 147)]
wp = byid[URL]
wp.update({"name": "Conway Scenic Railroad Tickets 2026: Prices and Schedule", "description": DESC, "datePublished": PUB, "dateModified": PUB, "lastReviewed": PUB[:10], "primaryImageOfPage": img})
bp = byid[URL + "#post"]
bp.update({"headline": "Conway Scenic Railroad Tickets and Schedule: Valley, Crawford Notch, Snow and Christmas Trains (2026)",
           "alternativeHeadline": "Conway Scenic Railroad Tickets 2026: Prices and Schedule", "description": DESC,
           "datePublished": PUB, "dateModified": PUB, "image": img, "thumbnailUrl": HERO,
           "citation": ["https://www.conwayscenic.com/conway-scenic-railroad-our-story/", "https://npgallery.nps.gov/NRHP/GetAsset/NRHP/79003792_text"]})
fq = byid[URL + "#faq"]
fq["mainEntity"] = [{"@type": "Question", "name": plain(q), "acceptedAnswer": {"@type": "Answer", "text": plain(a)}} for q, a in FAQ]

CSR_CSS = ('<style id="amx-css-csr">.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}'
           '.rtt-post.rtt-post .amx-tbl td{white-space:normal!important}</style>')

# ---------- assemble ----------
main = ('<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + "\n" + story + only + museum + "\n" + trips + "\n" + cars + "\n" + year + kids + "\n" + before + "\n" + people + nearby_html + share + "</div>\n")
tail = ('<!-- flip book sits outside the article styles -->\n' + fraunces + "\n\n"
        '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + route_more + claim + sources + faq_html + back
        + '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script></div>"
        + fonts + amx_css + "\n" + js + "\n\n" + rep_css + "\n" + CSR_CSS + "\n" + xl)
out = top + main + tail
words = len([w for w in re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style)\b[\s\S]*?</\1>", " ", out)).split() if re.search(r"\w", w)])
out = out.replace("{MIN}", str(max(3, round(words / 230))))
bp["wordCount"] = words; bp["timeRequired"] = f"PT{max(3, round(words / 230))}M"
out = re.sub(r'<script type="application/ld\+json">[\s\S]*?</script>', lambda m: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script>", out)
# house rules
vis = H.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style)\b[\s\S]*?</\1>|<!--[\s\S]*?-->", " ", out)))
for bad in ["—", "–", "!", "magical", "Magical", "magic", "unforgettable", "nestled", "boasts", "in the heart of", "Look inside", "Amazon"]:
    assert bad not in vis, bad
assert " - " not in vis
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', out):
    assert all(x in a for x in ('asn=fhdn', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')) and re.search(r'/items/\d+/', a), a[:120]
open(sys.argv[2], "w").write(out)
print("old", len(src), hashlib.sha256(src.encode()).hexdigest()[:12], "new", len(out), hashlib.sha256(out.encode()).hexdigest()[:12], "words", words)
