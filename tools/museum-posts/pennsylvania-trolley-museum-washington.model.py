PUBLISH_AT = "2026-12-09T12:00:00-08:00"   # publish moment, Pacific (playbook section 8 step 10); the lead sets the real one
# Pennsylvania Trolley Museum (Washington, PA) to the Colebrookdale standard, Dec 9 2026 (batch 8, museum agent B).
# Like Conway Scenic and Heart of Dixie, this post had never been converted to the Arkansas & Missouri design (amx-page):
# it still had the old layout, the Rally "look inside" book section, the book card and the coloring pages box. So this
# builder makes the amx body from the old one (pennsylvania-trolley-museum-washington.prev.html, the public ?format=json
# item.body stored part): every block the site scripts read (crumb, passport and share row, contact panel, highlights,
# nearby list, claim box, crosslinks, the structured data) is cut from the old body with a check that it occurs once,
# the A&M design system (fonts, amx-css, amx-js, amx-repair-css) is copied from the A&M post in this folder, and the
# words are new. Run:
#   python3 tools/museum-posts/pennsylvania-trolley-museum-washington.model.py [publish moment]
# (writes the .html beside it)
#
# Research, December 9 2026.
#   FareHarbor company pa-trolley (a FareHarbor commission partner, worker/src/fhdn.js: pa-trolley 668658), every item's
#   calendar December 2026 to November 2027. Santa Trolley (668658): open times only on December 12 (5), 13 (6), 19 (8)
#   and 20 (7), 8:55 am to 4:25 pm, nearly all down to an approximate capacity of 1 (the rest of each day not listed,
#   so full); checkout December 12, 9:45 am: Adults $26, Seniors (62+) $25, Children (3 to 17) $25, Toddlers (2 and
#   under) free. 21+ Christmas Pop-Up Bar & Market (773020): December 12, 7 to 10 pm, Adults $15. Trolley Tots (668090):
#   December 17, 10:30 am, Child + Helper $25, Additional Child $10, Additional Adult $10. Brick Club (690457): December 10
#   and monthly January 14 to May 6, 2027, $10 a child. No 2027 dates yet for the Bunny, pumpkin or Halloween trolleys or
#   Winterfest. General admission is not sold on FareHarbor (sold at the door only, the museum's Plan Your Visit page).
#   pa-trolley.org: Plan Your Visit (hours Thursday to Sunday 10 to 4, Santa days 9 to 6, closed December 25 and January
#   1, open December 26 and 27; admission $20, $19 seniors 62+, $15 ages 3 to 17, under 3 and members free; four-mile
#   round trip; :15 and :45 departures; 28 miles south of Pittsburgh, 3 miles north of Washington; free parking, two EV
#   chargers; Freedom Transit County Line A), FAQs and Policies, Santa Trolley 2026 event page, 21+ Christmas Pop-Up
#   event page, Trolleys and Toy Trains, Trolley Tots, Brick Club, Free Kid February 2027, Weddings and Rentals, About
#   (54 cars, 800 members, 200 active volunteers, 50,000 visitors a year), Collection and car pages (M1, West Penn 832,
#   3756, New Orleans 832, Philadelphia 5326, 4398, 1713, Rio de Janeiro 1758, Red Arrow 66), the four "70 Years of
#   History" posts (2024) and the Welcome and Education Center opening post (November 10, 2023); the museum's 2025
#   visitor services training manual (PDF on pa-trolley.org: 5326 in a Mister Rogers' Neighborhood episode filmed in
#   1983 and aired in 1984, Fred Rogers learning to run it; the :15 trip to McClane Loop, the :45 trip to Arden Loop).
# Wikipedia is no longer a source (Matt, Dec 9). Facts the old page had only from Wikipedia or travel sites were checked
# against the museum's own pages: kept where the museum says the same, corrected where it differs (New Orleans 832 was
# built in 1922, not 1923; the car that carried the last regular riders from Washington to Pittsburgh in 1953 was 1711,
# not "4393"; the founders were the Pittsburgh Electric Railway Club; the Terrible Trolley was restored and debuted in
# August 2025; the museum does host weddings, for up to 180 guests), and cut where it is silent (the "first trolley
# museum operation in Pennsylvania", the J.G. Brill Brilliner, the half mile to the old visitor center, M-1 as a
# "four-wheel" car; M1 is not on public display, so it left Don't miss).
import hashlib, html as H, json, os, re, sys

here = os.path.dirname(os.path.abspath(__file__))
SLUG = "pennsylvania-trolley-museum-washington"
src = open(os.path.join(here, SLUG + ".prev.html")).read()
AM = open(os.path.join(here, "arkansas-and-missouri-railroad-springdale.html")).read()
URL = "https://www.rallytakesthetrain.com/museums/" + SLUG
CHECKED = "December 9, 2026"
PUB = sys.argv[1] if len(sys.argv) > 1 else PUBLISH_AT


def one(hay, a, b, incl_b=True):
    """the one block from a to b (b included); a must occur once"""
    assert hay.count(a) == 1, (hay.count(a), a[:80])
    i = hay.index(a); j = hay.index(b, i)
    return hay[i:j + (len(b) if incl_b else 0)]


def swap(block, a, b):
    assert block.count(a) == 1, (block.count(a), a[:80])
    return block.replace(a, b)


crumb = one(src, '<nav class="rtt-mp-crumb"', "</nav>")
row = one(src, '<p class="rtt-mp-row">', "</p>")
contact = one(src, '<div class="rtt-mp-contact" id="contact">', '</div></div><p class="rtt-mp-row">', incl_b=False) + "</div>"
assert contact.count("<div") == contact.count("</div>"), "contact block"
route_more = one(src, '<div class="rtt-route-more">', "</ul></div>")
claim = one(src, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', "</p></div>")
xl = one(src, "<!-- rtt-crosslinks -->", "<!-- /rtt-crosslinks -->")
ld = json.loads(one(src, '<script type="application/ld+json">', "</script>")[len('<script type="application/ld+json">'):-len("</script>")])
old_hl = one(src, '<ul class="rtt-mp-hl" role="list">', "</ul>")
lede = one(src, '<p class="rtt-post__lede">', "</p>")
old_faq = {int(m.group(1)): (m.group(2), m.group(3)) for m in re.finditer(r'<details id="faq-(\d+)"><summary>(.*?)</summary><p>(.*?)</p></details>', src)}
assert len(old_faq) == 20
fonts = one(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
amx_css = one(AM, '<style id="amx-css">', "</style>")
amx_js = one(AM, '<script id="amx-js">', "</script>")
rep_css = one(AM, '<style id="amx-repair-css">', "</style>").replace("#rtt-mp-arkansas-and-missouri-railroad-springdale", "#rtt-mp-" + SLUG)
fraunces = '<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">'
assert fraunces in src

# The highlights: the "first trolley museum operation in Pennsylvania" rests on Wikipedia only, and "mostly volunteer
# run" is not how the museum describes itself today (a paid staff of 15 beside 200 active volunteers, About page).
hl = swap(old_hl, "<li>First trolley operation in Pennsylvania, 1954</li>", "<li>Founded February 7, 1954</li>")
hl = swap(hl, "<li>Mostly volunteer run</li>", "<li>200 active volunteers</li>")

js = amx_js
for a, b in [
    ('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
     'NAMES={"santa-2027":"Santa Trolley 2027","bunny":"Bunny Trolley","pumpkin":"Pumpkin Patch Trolley","fair":"Washington County Fair trolleys","tots":"Trolley Tots"}'),
    ('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"',
     'var U="' + URL + '",T="Pennsylvania Trolley Museum: tickets, hours, the Santa Trolley and fares"'),
    ('museum:"arkansas-missouri"', 'museum:"pa-trolley"'),
    ('item_id:"arkansas-missouri"', 'item_id:"pa-trolley"'),
    ('city:"Springdale"', 'city:"Washington"'), ('b.set("city","Springdale")', 'b.set("city","Washington")'),
    ('state:"Arkansas"', 'state:"Pennsylvania"'), ('b.set("state","Arkansas")', 'b.set("state","Pennsylvania")'),
    ('b.set("gate_version","amx-1")', 'b.set("gate_version","amx-ptm-1")'),
    ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","pa-trolley")'),
    ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Pennsylvania Trolley Museum")'),
    ('b.set("town","Springdale")', 'b.set("town","Washington")'),
    ('ride:"ar-springdale"', 'ride:"pa-trolley"'),
    ('"The trips, cars and fares for the A&M train: "', '"Tickets, hours, the Santa Trolley and fares at the Pennsylvania Trolley Museum: "'),
]:
    n = js.count(a); assert n >= 1, a[:60]; js = js.replace(a, b)
assert "arkansas" not in js.lower() and "springdale" not in js.lower()

TAGS = "?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
FH = lambda pk: f"https://fareharbor.com/embeds/book/pa-trolley/items/{pk}/{TAGS}"


def fh(pk, key, label="See live pricing", go=True):
    return f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>'


def ext(url, label):
    return f'<a href="{url}" target="_blank" rel="noopener">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>'


IMG = lambda h, w=1200: f"https://cdn.filestackcontent.com/resize=width:{w}/output=format:jpg,quality:80/{h}"
NOTE = f'<p class="amx-note">Dates checked {CHECKED}. The buttons open the museum&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
RIDE = "/christmas-train-rides/pennsylvania/santa-trolley-washington"
SANTA, POPUP, TOTS, BRICK = 668658, 773020, 668090, 690457

# ---------- top: crumb, meta, lede, badges, passport and share ----------
badges = '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--tr">Trolley and streetcar museum</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mp-status">Open Thursday to Sunday; the Santa Trolley runs December 12, 13, 19 and 20</span></p>'
top = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="PA">\n'
       + crumb + '<p class="rtt-post__meta"><span>Washington, Pennsylvania &middot; Updated December 9, 2026 &middot; {MIN} min read</span></p>'
       + lede + badges + row + "</div>\n")

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
       '<li><a href="#christmas">Christmas at the trolley museum</a></li><li><a href="#story">From a payroll car to a museum line</a></li>'
       '<li><a href="#museum">A trolley ride, a display hall and a welcome center</a></li><li><a href="#trips">Visiting the rest of the year</a></li>'
       '<li><a href="#cars">Tickets and fares</a></li><li><a href="#year">The trolley museum year and ticket alerts</a></li>'
       '<li><a href="#kids">Which visit for which kid</a></li><li><a href="#before">Know before you go</a></li>'
       '<li><a href="#people">Volunteers, members and a mission</a></li>'
       '<li><a href="#nearby">Nearby train museums</a></li><li><a href="#faq">Questions families ask</a></li></ol></nav>')

# ---------- Christmas ----------
xmas = f'''<section class="rtt-mp-sec amx amx-trips amx-xmas" id="christmas" aria-labelledby="ptm-xmas-h" data-teaser="Santa rides an antique streetcar on two more December weekends, the grown-ups get a night of their own, and the trees and toy trains stay up to January 10."><h2 id="ptm-xmas-h">Christmas at the trolley museum, through December 20</h2>
<p>Santa first came to the museum in 1988, and the Santa Trolley has been its Christmas tradition ever since. This December it runs on two more weekends, with timed trolley rides through the day, and on December 12 the museum holds its first Christmas pop-up bar and market for grown-ups. On the days between, the Festival of Trees and the holiday toy train layout are part of an ordinary visit.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas" id="ride-santa-trolley"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b"><h3>Santa Trolley</h3><p class="amx-trip__k">December 12, 13, 19 and 20, 2026: timed rides from 8:55 am to 4:25 pm; check in at least 10 minutes before your time</p><p>You ride an antique streetcar with Santa Claus, chat with him on the way, sing carols, and take a family photo with him before the ride ends. Your ticket also covers the Festival of Trees in the Trolley Display Building, Christmas trees decorated by the museum&rsquo;s community partners; a holiday toy train layout and a LEGO display from Steel City LUG; hot chocolate and cookies; a keepsake ornament to make; and more rides on the Tinsel Trolley. Farmhouse Kitchen and Bakery sells treats and coffee. A general admission ticket on these days covers trolley rides on the City Loop only, not the ride with Santa. On December 9 every remaining date still had open times on FareHarbor, but most were nearly full.</p><p class="amx-trip__fare"><b>$25 to $26</b> projected price: adults $26, seniors 62 and up and children 3 to 17 $25, toddlers 2 and under free on an adult&rsquo;s lap; members $17.50 through the member portal. Select the button below to see live pricing.</p><div class="amx-trip__act">{fh(SANTA, "santa")}<a class="amx-link" href="{RIDE}">Santa Trolley in Washington: our full guide</a></div></div></li>
<li class="amx-trip" id="ride-christmas-pop-up"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b"><h3>21+ Christmas Pop-Up Bar &amp; Market</h3><p class="amx-trip__k">Saturday, December 12, 2026, 7:00 to 10:00 pm; 21 and over only</p><p>The museum&rsquo;s first Christmas pop-up bar and market, held among the Festival of Trees in the Trolley Display Building: local vendors and makers with gifts, and local breweries, wineries and distilleries pouring seasonal drinks. Holiday sweaters are encouraged, and the first 100 guests who register online get a holiday keepsake. It is one for the grown-ups of the family.</p><p class="amx-trip__fare"><b>$15</b> projected price a person; members $12 through the member portal. Select the button below to see live pricing.</p><div class="amx-trip__act">{fh(POPUP, "popup")}</div></div></li>
</ol>
<p>Between the Santa weekends, Trolleys and Toy Trains is the museum&rsquo;s regular Christmas visit: the toy train layout, dozens of decorated trees and trolley rides, included with general admission and sold only at the door. The LEGO display stays up until December 20, and the trees and the toy trains until January 10, 2027. The museum is closed on December 25 and January 1 and open on December 26 and 27.</p>
<figure class="amx-ph"><img src="{IMG("4qwWqWT7SMaahDiPtPQY", 999)}" width="999" height="526" alt="Santa waving in front of the Richfol trolley shelter while trolley 66, signed North Pole, waits behind him" loading="lazy" decoding="async"><figcaption>Red Arrow 66, signed for the North Pole. <span>Photo: Pennsylvania Trolley Museum</span></figcaption></figure>
{NOTE}</section>'''

# ---------- History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="ptm-story-h" data-teaser="An 1890 payroll car, a club that drove three trolleys out of Pittsburgh in February 1954, and volunteers who built a car barn by hand."><h2 id="ptm-story-h">From a payroll car to a museum line</h2>
<p>The museum&rsquo;s roots are in Pittsburgh. In 1940 members of the Pittsburgh Electric Railway Club tried to start a trolley museum in the city with the body of an old Pittsburgh Railways trailer car, which they repainted and used as a clubhouse. The war ended that: many members went to serve, and the trailer was scrapped in a wartime scrap drive in 1943.</p>
<h3 class="amx-h3">The car that paid the motormen</h3>
<p>In 1949 the club bought the car that became the start of the collection, Pittsburgh Railways M1. It was built as a passenger car in 1890, and in 1897 the United Traction Company of Pittsburgh turned it into a traveling payroll car, with security for the money and for the armed men who paid out the wages. After the city&rsquo;s trolley companies merged into Pittsburgh Railways in 1902, it kept visiting every car house to pay every employee, until the cash payroll ended. The museum calls it one of the oldest electric cars at any museum. West Penn Railways 832 followed in 1952 and Pittsburgh Railways 3756 in 1953.</p>
<h3 class="amx-h3">The last trip on the Washington interurban</h3>
<p>When Pittsburgh Railways announced in 1952 that it would abandon its interurban lines to Washington and Charleroi, the club saw its chance. It chose a 2,000-foot stretch of the Washington line near Arden, nearly level, with a 900-foot passing siding and the old right of way of a coal mine branch beside it, and the Pennsylvania Railroad&rsquo;s Washington branch alongside for deliveries. On February 7, 1954, the museum&rsquo;s official founding day, all three cars ran under their own power from Ingram Car House to Arden, the last cars to make that trip, and were parked and boarded up on County Home Siding. A fourth car, a 4300-series low-floor car, went along to take the crew home. The rest of the interurban was taken up soon after.</p>
<h3 class="amx-h3">A car barn built by hand</h3>
<p>Volunteers spent the next years building what they called the Arden Electric Railway, mostly on weekends, with track tools in the trunks of their cars. They built the 143-foot car barn by hand between 1957 and 1961, paid for largely by fundraising &ldquo;fantrips&rdquo; on Pittsburgh Railways lines, and when it was done it was the only trolley museum with its whole collection indoors. On December 8, 1962, they shoveled the snow and ran cars on their own power for the first time. The Arden Trolley Museum opened to the public on June 23, 1963, when the founders Bartley Brown and Reynolds Galbraith broke a ribbon by running car 3487 out of the car house. Visitors paid a suggested donation as they climbed aboard.</p>
<h3 class="amx-h3">Two loops, a new name and a display hall</h3>
<p>The line grew a piece at a time. Volunteers pulled more than 100 tons of rail from a Monongahela Railway wye for an extension, began laying track up the Arden Valley in 1979, which brought the trolleys to the Washington County Fair gate, and finished a turning loop near the village of Arden Mines in 1995. The museum took the name Pennsylvania Trolley Museum in 1992. A second loop, the McClane Loop, was finished in 2004, which made today&rsquo;s four-mile round trip possible. That summer volunteers moved the collection into the new 28,000-square-foot Trolley Display Building just before the remains of Hurricane Ivan flooded the grounds in September 2004; the building and the cars inside it were spared, and it opened to the public in 2005. The Welcome and Education Center opened on November 10, 2023.</p>
<figure class="amx-ph"><img src="{IMG("bvymjzEpTai8faXSBhGg")}" width="1200" height="800" alt="An orange Pittsburgh Railways streetcar, No. 4398, signed 99 Glassport Evans Ave, running through falling snow" loading="lazy" decoding="async"><figcaption>Pittsburgh Railways 4398, bought by the founders in 1956. <span>Photo: Pennsylvania Trolley Museum</span></figcaption></figure></section>'''

only = '''<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">The last cars over the Washington interurban</h2><p>On February 7, 1954, three trolleys ran under their own power from Pittsburgh&rsquo;s Ingram Car House to Arden, the last cars ever to make that trip, and the museum still runs on part of that old Pittsburgh to Washington line. It also keeps New Orleans car 832, the streetcar Life magazine pictured in December 1947 when A Streetcar Named Desire opened on Broadway, and an 1890 payroll car that is one of the oldest electric cars at any museum.</p></aside>'''

# ---------- What a visit is ----------
dm = ('<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Pennsylvania Trolley Museum"><div class="rtt-mp-dm"><p class="rtt-mu-k">Don&rsquo;t miss</p><ol class="rtt-mp-dm__list" role="list">'
      '<li><b>New Orleans streetcar No. 832</b><span>Built by Perley Thomas in 1922, it was the car regularly assigned to the Desire line and appeared in Life magazine in December 1947. It came by rail in June 1964 and still runs.</span></li>'
      '<li><b>Philadelphia streetcar No. 5326</b><span>Fred Rogers learned to run this 1923 car beside a museum volunteer for a Mister Rogers&rsquo; Neighborhood episode filmed in 1983. In 1958 it was the first streetcar ever to travel the Pennsylvania Turnpike, on a truck.</span></li>'
      '<li><b>The Terrible Trolley</b><span>PCC No. 1713 wore Steelers black and gold in the 1980s after a nine-year-old fan wrote to the mayor. The museum brought it home in 2023, and the restored car debuted in August 2025.</span></li>'
      '<li><b>Rio de Janeiro open car No. 1758</b><span>Built in 1911, an open-sided car that ran in Rio into the 1960s. Visitors often compare it to the trolley in Mister Rogers&rsquo; Neighborhood and Daniel Tiger&rsquo;s Neighborhood.</span></li>'
      '<li><b>Red Arrow No. 66</b><span>A 1926 center-door car from the Philadelphia suburbs, the heaviest passenger car in the collection, and the car in the museum&rsquo;s Santa photos.</span></li>'
      '<li><b>Pittsburgh PCC No. 1711</b><span>In 1953 it carried the last regular riders from Washington to Pittsburgh before the interurban closed.</span></li>'
      '</ol></div></aside>')

museum = f'''<section class="rtt-mp-sec amx" id="museum" aria-labelledby="ptm-see-h" data-teaser="A four-mile round trip on an antique trolley, a hall of more than 30 cars kept indoors, and hands-on exhibits built with the Carnegie Science Center."><h2 id="ptm-see-h">A trolley ride, a display hall and a welcome center</h2>
<p>A regular visit has three parts. The ride is a four-mile round trip on a restored antique trolley over the museum&rsquo;s own line; on ordinary days trolleys leave at quarter past and quarter to each hour, and the museum&rsquo;s guide manual has the quarter-past trip run the city loop to McClane and the quarter-to trip the old interurban line up the valley to Arden. The Trolley Display Building holds more than 30 cars out of the weather, and you can explore it on your own or join a guided tour of about 30 minutes. The Welcome and Education Center, opened in November 2023, is the front door: interactive exhibits developed with the Carnegie Science Center, including a trolley simulator, a short introduction film that restarts at 10 and 40 minutes past the hour, the gift shop, restrooms, a nursing room and a children&rsquo;s play area.</p>
<p>The collection runs to more than 50 streetcars and other cars: passenger cars, freight and work cars, a few railroad locomotives and a handful of old trolley waiting shelters. Most come from Pittsburgh and Philadelphia, with others from New Orleans, Cincinnati, Boston, Shaker Heights and Rio de Janeiro. Some of the trolleys you can ride are a century old, and the museum runs them on 5-foot 2.5-inch track, the same gauge as New Orleans. Outside, Barry Stout Park has a playground for a run-around between rides.</p></section>{dm}'''

# ---------- The rest of the year ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="ptm-trips-h" data-teaser="Walk-up admission Thursday to Sunday, a monthly trolley morning for ages 2 to 5, a LEGO club, free admission for kids in February 2027 and the seasonal trolleys."><h2 id="ptm-trips-h">Visiting the rest of the year</h2>
<p>The museum is open Thursday to Sunday, 10 am to 4 pm, and a regular visit needs no booking: general admission is sold only at the museum. A few programs sell timed tickets on FareHarbor, and the seasonal trolleys (the Bunny Trolley at Easter and the Pumpkin Patch Trolley in the fall) go on sale a season at a time; none had 2027 dates on the booking calendar on December 9.</p>
<ol class="amx-list" role="list">
<li class="amx-trip" id="ride-general-admission"><div class="amx-trip__n"><b>4</b><span>miles</span></div><div class="amx-trip__b"><h3>General admission</h3><p class="amx-trip__k">Thursday to Sunday, 10 am to 4 pm; trolleys at quarter past and quarter to each hour</p><p>A four-mile round trip on an antique trolley, the Trolley Display Building, the interactive exhibits and the film, all on one ticket you can use all day: leave for lunch and show the ticket to come back in. Plan on 1.5 to 2 hours. Tickets are sold at the museum only; advance tickets are not offered for general admission.</p><p class="amx-trip__fare"><b>$15 to $20</b> projected price at the door: adults $20, seniors 62 and up $19, children 3 to 17 $15, under 3 and members free. In February 2027 kids 17 and under get in free, every open day, thanks to the Alex E. Paris Contracting Company.</p></div></li>
<li class="amx-trip" id="ride-trolley-tots"><div class="amx-trip__n"><b>17</b><span>Dec</span></div><div class="amx-trip__b"><h3>Trolley Tots</h3><p class="amx-trip__k">The third Thursday of each month, 10:30 to 11:30 am; next on December 17, 2026: Trolleys and Trains</p><p>A one-hour morning for children ages 2 to 5 with one grown-up: sensory play, stories, crafts, music and a close look at the vehicle of the month. In 2026 the vehicles ran from snow plows to rockets and cement trucks, and the August school bus morning sold out. The ticket includes same-day admission to the museum. Space is limited, so the museum recommends buying ahead.</p><p class="amx-trip__fare"><b>$25</b> projected price for one child and one adult, $10 for each extra child or adult; members $5. Select the button below to see live pricing.</p><div class="amx-trip__act">{fh(TOTS, "tots")}</div></div></li>
<li class="amx-trip" id="ride-brick-club"><div class="amx-trip__n"><b>14</b><span>Jan</span></div><div class="amx-trip__b"><h3>Brick Club</h3><p class="amx-trip__k">Select Thursdays, 10:30 am to noon: December 10, 2026, then January 14, February 11, March 11, April 8 and May 6, 2027</p><p>A LEGO building club for homeschool students ages 6 to 14, kids only: parents drop off at the Ray Betler Classroom and pick up at noon. Each meeting has a theme and includes one trolley ride, and each session takes up to 24 children. It is part of Project Baseplate, a partnership of Carnegie Mellon University&rsquo;s Center for Transformational Play and Play Included. General admission is not included.</p><p class="amx-trip__fare"><b>$10</b> projected price a child. Select the button below to see live pricing.</p><div class="amx-trip__act">{fh(BRICK, "brick")}</div></div></li>
</ol>
<figure class="amx-ph"><img src="{IMG("XFreAFvwTAuiPV86Bn8K")}" width="1200" height="800" alt="A white Pittsburgh PCC streetcar, No. 4004, rounding a snowy loop between evergreens" loading="lazy" decoding="async"><figcaption>PCC 4004, the last Pittsburgh PCC in regular service, in 1999. <span>Photo: Pennsylvania Trolley Museum</span></figcaption></figure>
<p>On February 13 and 14, 2027, visitors can also join the Teddy Bear Trolley for free. Every summer the museum&rsquo;s trolleys also run Park &rsquo;n&rsquo; Ride service to the Washington County Fair, and groups can book field trips, birthday parties, private events and an operator experience at the controls of a streetcar.</p>
{NOTE}</section>'''

# ---------- Tickets and fares ----------
cars = f'''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="ptm-cars-h" data-teaser="Walk-up admission, the Santa Trolley, Trolley Tots, Brick Club and the grown-ups&#39; Christmas night, each with its own fares."><h2 id="ptm-cars-h">Tickets and fares</h2>
<p>General admission is the only ticket sold at the door; the Santa Trolley and the programs are sold ahead on the museum&rsquo;s FareHarbor pages, and the Santa Trolley often sells out. Members ride free on regular days and get lower prices on events through the member portal.</p>
<h3 class="amx-h3" id="fares">Every fare in one table</h3>
<div class="amx-tbl" tabindex="0" role="region" aria-label="Pennsylvania Trolley Museum fares"><table><caption class="rtt-sr">Pennsylvania Trolley Museum fares, from the museum&rsquo;s pages and FareHarbor, checked {CHECKED}</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adults</th><th scope="col">Seniors 62+</th><th scope="col">Ages 3 to 17</th><th scope="col">Under 3</th></tr></thead><tbody>
<tr><th scope="row">General admission (at the door)</th><td>$20</td><td>$19</td><td>$15</td><td>Free</td></tr>
<tr><th scope="row">Santa Trolley</th><td>$26</td><td>$25</td><td>$25</td><td>Free on a lap</td></tr>
<tr><th scope="row">Santa Trolley, members</th><td>$17.50</td><td>$17.50</td><td>$17.50</td><td>Free on a lap</td></tr>
<tr><th scope="row">21+ Christmas Pop-Up Bar &amp; Market</th><td>$15 ($12 members)</td><td>$15</td><td>None</td><td>None</td></tr>
<tr><th scope="row">Trolley Tots (ages 2 to 5)</th><td>$25 with one child, $10 each extra adult</td><td>None</td><td>$10 each extra child</td><td>Age 2 counts as a child</td></tr>
<tr><th scope="row">Brick Club (ages 6 to 14)</th><td>None</td><td>None</td><td>$10 a child</td><td>None</td></tr>
</tbody></table></div>
<p class="amx-note">Fares are projected prices; the booking buttons have the live ones. Members get in free on general admission days. A general admission ticket on a Santa Trolley day covers City Loop rides only, not the ride with Santa.</p></section>'''

# ---------- The year and the alerts ----------
year = '''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="ptm-year-h" data-teaser="Free Kid February and teddy bears in winter, the Bunny Trolley in spring, the County Fair in summer, pumpkins in fall and Santa in December."><h2 id="ptm-year-h">The trolley museum year</h2>
<p>The museum opens Thursday to Sunday through the year, and each season has its own trolley. Many of the event days sell out, so the museum recommends buying event tickets ahead.</p>
<ul class="amx-cal" role="list"><li><b>Winter</b><span>Trolleys and Toy Trains to January 10, Free Kid February in 2027, the Teddy Bear Trolley on February 13 and 14</span></li><li><b>Spring</b><span>The Bunny Trolley at Easter</span></li><li><b>Summer</b><span>Park &rsquo;n&rsquo; Ride trolleys to the Washington County Fair</span></li><li><b>Fall</b><span>The Pumpkin Patch Trolley</span></li><li><b>Christmas</b><span>The Santa Trolley from Thanksgiving weekend, the Festival of Trees and the toy train layout</span></li><li><b>Every month</b><span>Trolley Tots on the third Thursday, Brick Club on select Thursdays</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="ptm-alert-h"><h3 id="ptm-alert-h">Hear first when tickets open</h3><p>The Santa Trolley and the seasonal rides sell out. Tick what your family would ride and we will send one short email when those dates open.</p>
<fieldset><legend class="rtt-sr">Trolleys to hear about</legend><label><input type="checkbox" name="s" value="santa-2027" checked><span>Santa Trolley 2027</span></label><label><input type="checkbox" name="s" value="bunny"><span>Bunny Trolley</span></label><label><input type="checkbox" name="s" value="pumpkin"><span>Pumpkin Patch Trolley</span></label><label><input type="checkbox" name="s" value="fair"><span>Washington County Fair trolleys</span></label><label><input type="checkbox" name="s" value="tots"><span>Trolley Tots</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a guide for train families, not by the museum. One click takes you off the list. <a href="/privacy">How we handle your email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="ptm-kids-h" data-teaser="Trolley Tots for ages 2 to 5, the open car and the simulator for school-age kids, and the car Fred Rogers learned to run."><h2 id="ptm-kids-h">Which visit for which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 6</b><span>Trolley Tots on the third Thursday for ages 2 to 5, or a regular visit: the ride is short, and the play area and playground are close by.</span></li><li><b>6 to 9</b><span>The trolley simulator and hands-on exhibits in the Welcome and Education Center, and a ride on the open car when it is running.</span></li><li><b>10 and up</b><span>A guided tour of the Trolley Display Building, the car from A Streetcar Named Desire and the Steelers&rsquo; Terrible Trolley.</span></li></ul>
<p>Families who grew up with Mister Rogers&rsquo; Neighborhood can find the car Fred Rogers learned to run: Philadelphia 5326, in an episode filmed here in 1983 and aired in 1984, and a photo of Fred Rogers with car 3756 hangs in the Welcome and Education Center. Children today tend to compare the open car from Rio de Janeiro to the trolley in Mister Rogers&rsquo; Neighborhood and Daniel Tiger&rsquo;s Neighborhood. The trolley steps are tall, so small riders may want a hand; motormen carry portable steps and will help anyone who asks.</p></section>'''

glance = ('<div class="rtt-mp-panel amx-glance"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Pennsylvania Trolley Museum at a glance</p><dl>'
    '<dt>Hours</dt><dd>Thursday to Sunday, 10 am to 4 pm; 9 am to 6 pm on Santa Trolley days; closed December 25 and January 1</dd>'
    '<dt>Admission</dt><dd>Adults $20, seniors 62 and up $19, ages 3 to 17 $15, under 3 and members free; sold at the door</dd>'
    '<dt>Train rides</dt><dd>A four-mile round trip on an antique trolley, at quarter past and quarter to each hour</dd>'
    '<dt>Seasonal events</dt><dd>Santa Trolley, Festival of Trees, Trolleys and Toy Trains, Teddy Bear Trolley, Bunny Trolley, Pumpkin Patch Trolley, Washington County Fair Park &rsquo;n&rsquo; Ride</dd>'
    '<dt>Plan for</dt><dd>1.5 to 2 hours</dd>'
    '<dt>Best for</dt><dd>Families with young kids, Pittsburgh-area history fans</dd>'
    '<dt>Best ages</dt><dd>Toddlers to age 12; Trolley Tots for ages 2 to 5</dd>'
    f'</dl><p class="rtt-mp-checked">Hours and prices as the museum posts them, checked {CHECKED}. Confirm before you go.</p>{hl}</div>{contact}</div>')

before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="ptm-before-h" data-teaser="Put 1 Electric Way in your GPS, park free, fold the stroller for the tall trolley steps, and keep food off the antique cars."><h2 id="ptm-before-h">Know before you go</h2>
<div class="amx-depots"><div><h3>Welcome and Education Center</h3><p>1 Electric Way, Washington, PA 15301, about 28 miles south of Pittsburgh and 3 miles north of Washington, close to I-70 and I-79. Every visit starts here, and the boarding platform is right beside it. Freedom Transit&rsquo;s County Line A bus runs to the museum from Washington.</p><a class="amx-link" href="https://www.google.com/maps/search/?api=1&amp;query=Pennsylvania%20Trolley%20Museum%2C%201%20Electric%20Way%2C%20Washington%2C%20PA%2015301" target="_blank" rel="noopener">Directions<span class="rtt-sr"> (opens in a new tab)</span></a></div></div>
<ul class="amx-dos" role="list"><li><b>Buy Santa Trolley tickets ahead.</b> Your ticket time is your trolley time; check in at least 10 minutes early, and come earlier to see the trees.</li><li><b>Parking is free,</b> with two EV charging spaces (J1772).</li><li><b>Strollers are welcome,</b> but boarding means climbing tall steps, so expect to fold it for the ride. Ask the motorman for the portable steps.</li><li><b>Wheelchairs:</b> every building is accessible, and one trolley has a wheelchair lift; give the museum 24 hours&rsquo; notice at (724) 228-9256 so the car is ready.</li><li><b>Food:</b> no cafeteria, and no food or drink on the antique streetcars or in the exhibits; eat outside, at the picnic tables by the tracks in warm months, and refill water bottles in the Welcome and Education Center.</li><li><b>Pets:</b> service dogs only.</li><li><b>Leave and come back:</b> a general admission ticket is good all day.</li></ul>
{glance}</section>'''

people = '''<section class="rtt-mp-sec amx" id="people" aria-labelledby="ptm-people-h" data-teaser="A nonprofit with 800 members and 200 active volunteers, a small paid staff, and more than 70 years of restoration work."><h2 id="ptm-people-h">Volunteers, members and a mission</h2><p>The founders laid the first track with tools from their car trunks, and volunteers still restore the cars: one Philadelphia car took more than 3,000 hours of donated weekends and vacations. Today the museum counts more than 800 members, 200 active volunteers and over 50,000 visitors a year, with a paid staff led by its executive director. Its mission is to preserve its collection of historic transportation equipment, artifacts and archives and to bring the technology and culture of the trolley era alive. Riding, shopping in the gift shop, joining as a member or volunteering all help; call (724) 228-9256 to ask how.</p></section>'''

nearby_html = one(src, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', "</section>")
nearby_html = swap(nearby_html, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">',
    '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby" data-teaser="Two more rail history collections within about 22 miles, a model railroad museum in Gibsonia and the Kiski Junction Railroad about 45 miles away.">')

share = f'''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="{IMG("ygD4yhRCT2GbpPjhh86l", 800)}" alt="" width="800" height="533" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Planning this with someone?</h2><p>Send them the Santa Trolley, the hours and the fares in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button><a class="amx-chip" data-amx-share="sms" data-ke-skip data-no-rbo href="#">Text</a><a class="amx-chip" data-amx-share="whatsapp" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">WhatsApp</a><a class="amx-chip" data-amx-share="facebook" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Facebook</a><a class="amx-chip" data-amx-share="pinterest" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Pinterest</a><a class="amx-chip" data-amx-share="email" data-ke-skip data-no-rbo href="#">Email</a><a class="amx-chip" data-amx-share="x" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">X</a><a class="amx-chip" data-amx-share="threads" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Threads</a><a class="amx-chip" data-amx-share="bluesky" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Bluesky</a><a class="amx-chip" data-amx-share="reddit" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Reddit</a></div></div></aside>'''

# ---------- tail: sources, FAQ, structured data ----------
srcs = [("https://pa-trolley.org/", "Pennsylvania Trolley Museum official website"),
        ("https://pa-trolley.org/plan-your-visit/", "Pennsylvania Trolley Museum: Plan Your Visit"),
        ("https://pa-trolley.org/faqs-and-policies/", "Pennsylvania Trolley Museum: FAQs and Policies"),
        ("https://pa-trolley.org/event/santa-trolley-2026/2026-12-12/", "Pennsylvania Trolley Museum: Santa Trolley 2026"),
        ("https://pa-trolley.org/event/21-christmas-pop-up-bar-market/", "Pennsylvania Trolley Museum: 21+ Christmas Pop-Up Bar &amp; Market"),
        ("https://pa-trolley.org/event/trolleys-and-toy-trains-4/2026-12-10/", "Pennsylvania Trolley Museum: Trolleys and Toy Trains"),
        ("https://pa-trolley.org/event/trolley-tots-5/2026-12-17/", "Pennsylvania Trolley Museum: Trolley Tots"),
        ("https://pa-trolley.org/event/brick-club-2-5/", "Pennsylvania Trolley Museum: Brick Club"),
        ("https://pa-trolley.org/event/free-kid-february/2027-02-04/", "Pennsylvania Trolley Museum: Free Kid February"),
        ("https://pa-trolley.org/about/", "Pennsylvania Trolley Museum: About"),
        ("https://pa-trolley.org/collection/", "Pennsylvania Trolley Museum: the collection, with a page for each car"),
        ("https://pa-trolley.org/ptm-1940s-1950s/", "70 Years of History: The PA Trolley Museum in the 1940s and 1950s"),
        ("https://pa-trolley.org/ptm-1960s-1970s/", "70 Years of History: The PA Trolley Museum in the 1960s and 1970s"),
        ("https://pa-trolley.org/70-years-of-history-the-pa-trolley-museum-in-the-1980s-1990s/", "70 Years of History: The PA Trolley Museum in the 1980s and 1990s"),
        ("https://pa-trolley.org/70-years-of-history-the-pa-trolley-museum-in-the-21st-century/", "70 Years of History: The PA Trolley Museum in the 21st Century"),
        ("https://pa-trolley.org/welcome-and-education-center-opens-friday/", "Pennsylvania Trolley Museum: Welcome and Education Center Opens Friday (November 2023)"),
        ("https://pa-trolley.org/wp-content/uploads/2025/03/2025-VS-Training-Manual.docx-2.pdf", "Pennsylvania Trolley Museum: visitor services training manual, 2025 (PDF)"),
        ("https://pa-trolley.org/groups/weddings-and-rentals/", "Pennsylvania Trolley Museum: Weddings and Rentals")]
sources = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
           + "".join(f"<li>{ext(u, t)}</li>" for u, t in srcs)
           + f'<li><a href="{FH(SANTA)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Santa Trolley booking calendar on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
           + f'</ul><p>Hours, fares, dates and policies from the museum&rsquo;s own pages and its FareHarbor calendars, checked {CHECKED}; history from the museum&rsquo;s own history posts, car pages and guide manual.</p></details>')


def oq(n):
    return old_faq[n]


FAQ = [
 oq(1),
 ("What are the Pennsylvania Trolley Museum hours?",
  "The museum is open Thursday to Sunday, 10 am to 4 pm. On Santa Trolley days (December 12, 13, 19 and 20, 2026) it opens 9 am to 6 pm. It is closed on Thanksgiving, December 25 and January 1, and open on December 26 and 27. On regular days trolleys leave at quarter past and quarter to each hour, and the introduction film restarts at 10 and 40 minutes past. Hours change for some events, so call (724) 228-9256 if you are unsure."),
 ("How much are Pennsylvania Trolley Museum tickets?",
  'General admission is $20 for adults, $19 for seniors 62 and up and $15 for children 3 to 17; children under 3 and members get in free. It is sold at the museum only. Santa Trolley tickets are $26 for adults and $25 for seniors and children, bought ahead online, with toddlers free on a lap. The <a href="#fares">fare table</a> has every ticket.'),
 ("Are there Pennsylvania Trolley Museum ticket discounts?",
  "Members get in free on general admission days, pay $17.50 for the Santa Trolley and less for programs such as Trolley Tots, through the member portal. In February 2027 kids 17 and under get in free on every open day, sponsored by the Alex E. Paris Contracting Company. Groups, field trips and birthday parties have their own rates; call (724) 228-9256. The museum also lists hotel discounts for its visitors on its Plan Your Visit page."),
 ("Can you ride a trolley at the Pennsylvania Trolley Museum?",
  "Yes. Every general admission ticket includes a four-mile round trip on a restored antique trolley, on the museum&rsquo;s own line along part of the old Pittsburgh to Washington interurban and up the Arden Valley, with a turning loop at each end. Trolleys leave at quarter past and quarter to each hour on regular days."),
 ("What is in the Pennsylvania Trolley Museum collection?",
  "More than 50 streetcars and other cars: passenger cars, freight and work cars, a few railroad locomotives and a handful of historic trolley waiting shelters. Most come from Pittsburgh and Philadelphia, with others from New Orleans, Cincinnati, Boston, Shaker Heights and Rio de Janeiro. More than 30 are kept indoors in the 28,000-square-foot Trolley Display Building, which opened in 2005."),
 ("Does the Pennsylvania Trolley Museum have the Streetcar Named Desire?",
  "It has New Orleans streetcar No. 832, built by Perley Thomas in 1922. Life magazine pictured it in December 1947, when Tennessee Williams&rsquo; play A Streetcar Named Desire opened on Broadway, and a magazine three years later named it as the car regularly assigned to the Desire line. When New Orleans retired 40 cars in 1964, the museum chose 832 for that reason. It arrived by rail in June 1964 and runs on the museum&rsquo;s track, which has the same gauge as New Orleans."),
 ("Was the Pennsylvania Trolley Museum on Mister Rogers&#x27; Neighborhood?",
  "Yes. Philadelphia streetcar No. 5326 was in a Mister Rogers&rsquo; Neighborhood episode filmed in 1983 and aired in 1984, in which Fred Rogers learned to operate the car beside museum volunteer Joe Brandtner. A photo of Fred Rogers with car 3756 hangs in the Welcome and Education Center. The episode, A Visit to the Trolley Museum, is listed on misterrogers.org."),
 ("What upcoming events does the Pennsylvania Trolley Museum have?",
  "In December 2026: the Santa Trolley on December 12, 13, 19 and 20, a 21+ Christmas Pop-Up Bar &amp; Market on the evening of December 12, Trolley Tots on December 17, and Trolleys and Toy Trains, with the toy train layout and the Festival of Trees, until January 10, 2027. Then Free Kid February in 2027 and the Teddy Bear Trolley on February 13 and 14. Through the year the museum also runs the Bunny Trolley, the Pumpkin Patch Trolley and trolleys to the Washington County Fair."),
 ("Does the Pennsylvania Trolley Museum do Christmas rides?",
  f'Yes. The Santa Trolley is a ride with Santa Claus on an antique streetcar, with carols and a family photo, plus the Festival of Trees, the toy train layout, hot chocolate and cookies, an ornament to make and more rides on the Tinsel Trolley. Santa first came to the museum in 1988. In 2026 it runs on December 12, 13, 19 and 20; adults $26, seniors and children $25. Our guide: <a href="{RIDE}">Santa Trolley in Washington, PA</a>.'),
 ("Can you have a wedding at the Pennsylvania Trolley Museum?",
  "Yes. The museum hosts weddings, from small ones to celebrations of up to 180 guests, with its event rooms, a catering prep area and private trolley rides, and it rents its three event rooms for parties, showers, banquets and meetings. Its Weddings and Rentals page has the details and the inquiry forms."),
 ("Who owns the Pennsylvania Trolley Museum?",
  "It is a nonprofit museum. It grew out of the Pittsburgh Electric Railway Club, whose members bought the first cars, organized as a nonprofit in 1953 and built the museum, then called the Arden Trolley Museum. Today it has more than 800 members, 200 active volunteers and a paid staff led by its executive director."),
 ("When was the Pennsylvania Trolley Museum founded?",
  "The museum counts February 7, 1954 as its founding day, when three trolleys ran under their own power from Pittsburgh to the museum&rsquo;s site near Arden. Its founders had bought their first car, M1, in 1949. The Arden Trolley Museum opened to the public on June 23, 1963, and took the name Pennsylvania Trolley Museum in 1992."),
 ("What is the Welcome and Education Center at the Pennsylvania Trolley Museum?",
  "It is the museum&rsquo;s newest building and its front door, opened on November 10, 2023 at 1 Electric Way. It holds interactive exhibits developed with the Carnegie Science Center, including a trolley simulator, the gift shop, two sets of restrooms, a nursing room, a children&rsquo;s play area and three event rooms. Start your visit there; the boarding platform is beside it."),
 ("Is the Pennsylvania Trolley Museum good for toddlers?",
  "Yes. Trolley Tots, on the third Thursday of each month, is made for ages 2 to 5 with a grown-up. On a regular visit the ride is short, the Welcome and Education Center has a children&rsquo;s play area, and Barry Stout Park has a playground. Strollers are welcome, but the trolley steps are tall, so expect to fold it for the ride."),
 ("How long should I spend at the Pennsylvania Trolley Museum?",
  "The museum suggests 1.5 to 2 hours: the trolley ride, the Trolley Display Building (a guided tour takes about 30 minutes) and the Welcome and Education Center. A Santa Trolley visit runs about the same once you add the trees and the toy trains. Your general admission ticket is good all day if you want to leave and come back."),
 ("Is there a gift shop at the Pennsylvania Trolley Museum?",
  "Yes. The gift shop is in the Welcome and Education Center, which opened in November 2023 with a much larger store than the museum had before. Purchases support the museum."),
 ("What is the Terrible Trolley at the Pennsylvania Trolley Museum?",
  "It is Pittsburgh PCC No. 1713. In 1980 a nine-year-old Steelers fan wrote to Mayor Richard Caliguiri suggesting a &ldquo;terrible&rdquo; trolley, and within weeks the car was running in Steelers black and gold, a look it kept well into the 1980s. After years in storage in Ohio, the museum bought it in 2023 with an NFL license through the Steelers, restored it to that paint, and the car debuted in August 2025."),
 ("Was the Pennsylvania Trolley Museum damaged by flooding?",
  "Yes. The remains of Hurricane Ivan flooded parts of the grounds in September 2004. Volunteers had moved the collection into the new Trolley Display Building that summer, and the building and the cars inside it were spared; Philadelphia car 5326 needed its trucks and motors rebuilt. The Trolley Display Building opened to the public in 2005."),
 oq(20),
]
assert len(FAQ) == 20
faq_html = (f'<h2 id="faq">Pennsylvania Trolley Museum: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">'
            + "".join(f'<details id="faq-{i}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ, 1)) + "</div>")
back = '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-pennsylvania">Back to train museums in Pennsylvania</a></nav>'

# ---------- structured data ----------
plain = lambda x: re.sub(r"\s+", " ", H.unescape(re.sub(r"<[^>]+>", "", x))).strip()
HERO = "https://cdn.filestackcontent.com/ygD4yhRCT2GbpPjhh86l"
img = {"@type": "ImageObject", "url": HERO, "width": 2560, "height": 1707,
       "caption": "Santa waving beside Red Arrow trolley 66 at the Pennsylvania Trolley Museum", "creditText": "Pennsylvania Trolley Museum"}
DESC = "Pennsylvania Trolley Museum tickets for 2026: hours, admission and every Christmas and seasonal trolley ride with dates and live prices, near Washington, PA."
G = ld["@graph"]
byid = {n.get("@id"): n for n in G}
mu = byid[URL + "#museum"]
mu["image"] = img
mu["description"] = plain(lede)
mu["additionalProperty"] = [
    {"@type": "PropertyValue", "name": "Hours as posted", "value": "Thursday to Sunday, 10 am to 4 pm; 9 am to 6 pm on Santa Trolley days; closed December 25 and January 1"},
    {"@type": "PropertyValue", "name": "Admission as posted", "value": "Adults $20, seniors 62 and up $19, ages 3 to 17 $15, under 3 and members free; sold at the door"},
    {"@type": "PropertyValue", "name": "Santa Trolley 2026", "value": "December 12, 13, 19 and 20; adults $26, seniors and children 3 to 17 $25, 2 and under free on a lap"},
    {"@type": "PropertyValue", "name": "Time to plan", "value": "1.5 to 2 hours"}]
mu["openingHoursSpecification"] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Thursday", "https://schema.org/Friday", "https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "10:00", "closes": "16:00"}]
op = byid[URL + "#operator"]
op["foundingDate"] = "1954-02-07"
for n in (mu, op):  # Sources no longer list Tripadvisor; sameAs keeps the museum's own site, Wikipedia and Wikidata (Matt, Dec 9: sameAs links stay)
    n["sameAs"] = [u for u in n["sameAs"] if "tripadvisor" not in u]


def trip(key, name, desc, item, low, high, avail="https://schema.org/InStock"):
    return {"@type": "TouristTrip", "@id": URL + "#trip-" + key, "name": name, "description": desc, "touristType": "Families with children",
            "provider": {"@id": URL + "#operator"},
            "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": {"@id": URL + "#museum"}}]},
            "offers": {"@type": "AggregateOffer", "lowPrice": low, "highPrice": high, "priceCurrency": "USD", "availability": avail,
                       "url": FH(item).replace("&amp;", "&")}}


G += [trip("christmas-pop-up", "21+ Christmas Pop-Up Bar & Market", "December 12, 2026, 7 to 10 pm, among the Festival of Trees in the Trolley Display Building: local vendors and local breweries, wineries and distilleries; 21 and over only.", POPUP, 15, 15),
      trip("trolley-tots", "Trolley Tots", "A one-hour program for children ages 2 to 5 and one adult on the third Thursday of each month at 10:30 am, with same-day museum admission; next on December 17, 2026.", TOTS, 10, 25),
      trip("brick-club", "Brick Club", "A LEGO building club with a trolley ride for homeschool students ages 6 to 14, on select Thursdays from 10:30 am to noon, January 14 to May 6, 2027.", BRICK, 10, 10)]
wp = byid[URL]
wp.update({"name": "Pennsylvania Trolley Museum Tickets 2026: Hours and Events", "description": DESC, "datePublished": PUB, "dateModified": PUB, "lastReviewed": PUB[:10], "primaryImageOfPage": img})
bp = byid[URL + "#post"]
bp.update({"headline": "Pennsylvania Trolley Museum Tickets, Hours and Events: Christmas Trolley Rides and Over 50 Streetcars (2026)",
           "alternativeHeadline": "Pennsylvania Trolley Museum Tickets 2026: Hours and Events", "description": DESC,
           "datePublished": PUB, "dateModified": PUB, "image": img, "thumbnailUrl": HERO,
           "citation": [{"@type": "CreativeWork", "name": t.replace("&amp;", "&"), "url": u} for u, t in srcs[10:17]]})
fq = byid[URL + "#faq"]
fq["mainEntity"] = [{"@type": "Question", "name": plain(q), "acceptedAnswer": {"@type": "Answer", "text": plain(a)}} for q, a in FAQ]

# Breadcrumb contrast (playbook 9c), 24px link buttons and the six-column fare table on phones
PTM_CSS = ('<style id="amx-css-ptm">.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}'
           '.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}'
           '.rtt-post.rtt-post.amx-page .amx-trip__act a.amx-link{display:inline-flex;align-items:center;min-height:24px}'
           '.rtt-post.rtt-post .amx-tbl td{white-space:normal!important}</style>')

# ---------- assemble ----------
main = ('<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + "\n" + story + only + museum + "\n" + trips + "\n" + cars + "\n" + year + kids + "\n" + before + "\n" + people + nearby_html + share + "</div>\n")
tail = ('<!-- flip book sits outside the article styles -->\n' + fraunces + "\n\n"
        '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + route_more + claim + sources + faq_html + back
        + '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script></div>"
        + fonts + amx_css + "\n" + js + "\n\n" + rep_css + "\n" + PTM_CSS + "\n" + xl)
out = top + main + tail
words = len([w for w in re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style)\b[\s\S]*?</\1>", " ", out)).split() if re.search(r"\w", w)])
out = out.replace("{MIN}", str(max(3, round(words / 230))))
bp["wordCount"] = words; bp["timeRequired"] = f"PT{max(3, round(words / 230))}M"
out = re.sub(r'<script type="application/ld\+json">[\s\S]*?</script>', lambda m: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script>", out)

# ---------- checks (house rules and the pre-report scan, playbook 9g) ----------
vis = H.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style)\b[\s\S]*?</\1>|<!--[\s\S]*?-->", " ", out)))
for bad in ["—", "–", "!", "magical", "Magical", "magic", "Magic", "unforgettable", "nestled", "boasts", "in the heart of", "Look inside", "Amazon", "Polar Express"]:
    assert bad not in vis, bad
assert " - " not in vis
assert "wikipedia" not in vis.lower(), "visible Wikipedia"
assert "wikipedia" not in json.dumps(bp).lower(), "Wikipedia in the post's citations"
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', out):
    assert all(x in a for x in ('asn=fhdn', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')) and re.search(r'/items/\d+/', a), a[:120]
for u in re.findall(r'https://fareharbor\.com/[^"\s<\\]*', out):
    assert 'asn-ref=rallytakesthetrain-usd' in u and re.search(r'(\?|&|&amp;)ref=rallytakesthetrain-usd', u), 'untagged ' + u
assert 'Rally_Takes_The_Train_Page_' not in out, 'Rally book art'
assert not re.search(r'<b>\d+</b><span>[^<]*\b(left|remaining)\b', out), 'stale count numeral'
assert '$' not in re.sub(r'<b>\$[^<]*</b>', '', ''.join(re.findall(r'<h[1-3][^>]*>[\s\S]*?</h[1-3]>', out))), 'price in a heading'
assert 'li[aria-current="page"]{color:#5f554f!important}' in out and 'min-height:24px' in out
for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', out):
    json.loads(m.group(1))
open(os.path.join(here, SLUG + ".html"), "w").write(out)
print("prev", hashlib.sha256(src.encode()).hexdigest(), len(src))
print("new ", hashlib.sha256(out.encode()).hexdigest(), len(out), "words", words)
