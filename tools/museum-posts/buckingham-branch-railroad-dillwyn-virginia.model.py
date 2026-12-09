PUBLISH_AT = "2026-12-09T12:00:00-08:00"
# Buckingham Branch Railroad (Dillwyn, VA) to the Colebrookdale standard, Dec 9 2026 (batch 8, museum agent C).
# Like Conway Scenic and Heart of Dixie, this post had never been converted to the Arkansas & Missouri design (amx-page):
# it still had the old layout, the Rally "look inside" flip book, a Rally book section and Amazon card. So this builder
# makes the amx body from the old one: every block the site scripts read (crumb, passport and share row, contact panel,
# highlights, nearby list, claim box, crosslinks, the structured data) is cut from the old body with a check that it
# occurs once, the A&M design system (fonts, amx-css, amx-js, amx-repair-css) is copied from the A&M post in this
# folder, and the words are new, from:
#   buckinghambranch.com: About Us, History, Divisions, Buckingham Division and Contact (read Dec 9 2026)
#   virginiascenicrailway.com (the railroad's passenger trains): The Santa Express, the Alleghany Special, Blue Ridge
#     Flyer, Piedmont Explorer, Louisa Luncheon, Dinner on the Rails and Sunday Brunch pages, Class of Service, FAQ,
#     Policies, Getting to Staunton and Getting to Louisa, the press room (read Dec 9 2026)
#   FareHarbor buckinghambranch: the item list and every item's calendar, December 2026 to May 2027; the Santa Express
#     book pages for December 15 and 23 (Staunton), December 16 (Louisa) and Holiday Spirits December 19 (fares)
#   Surface Transportation Board, STB Finance Docket No. 34495, Federal Register 69 FR 35704, June 25, 2004 (the lease
#     application filed May 26, 2004)
# Corrected from the old page: the railroad's office is beside the restored Dillwyn Station, not in it (its Buckingham
# Division page); "no Christmas trains" is now the Santa Express; the Old Dominion Chapter NRHS lines that only Wikipedia
# supported (its coaches and engines, "behind a vintage diesel") are cut, and the chapter's excursions are kept only as
# the railroad's Buckingham Division page describes them. Wikipedia is no longer a source.
# Usage: python3 <this> <old body.html> <out.html>
import hashlib, html as H, json, re, sys

SLUG = "buckingham-branch-railroad-dillwyn-virginia"
src = open(sys.argv[1]).read()
AM = open(__file__.rsplit("/", 1)[0] + "/arkansas-and-missouri-railroad-springdale.html").read()
URL = "https://www.rallytakesthetrain.com/museums/" + SLUG
CHECKED = "December 9, 2026"
PUB = PUBLISH_AT


def one(hay, a, b, incl_b=True):
    """the one block from a to b (b included); a must occur once"""
    assert hay.count(a) == 1, (hay.count(a), a[:80])
    i = hay.index(a); j = hay.index(b, i)
    return hay[i:j + (len(b) if incl_b else 0)]


crumb = one(src, '<nav class="rtt-mp-crumb"', "</nav>")
row = one(src, '<p class="rtt-mp-row">', "</p>")
contact = one(src, '<div class="rtt-mp-contact" id="contact">', '</div></div><p class="rtt-mp-row">', incl_b=False) + "</div>"
assert contact.count("<div") == contact.count("</div>"), "contact block"
contact = contact.replace('Museum website<span class="rtt-sr">', 'Railroad website<span class="rtt-sr">')
near = one(src, '<ul class="rtt-mp-near"', "</ul>")
route_more = one(src, '<div class="rtt-route-more">', "</ul></div>")
claim = one(src, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', "</p></div>")
xl = one(src, "<!-- rtt-crosslinks -->", "<!-- /rtt-crosslinks -->")
ld = json.loads(one(src, '<script type="application/ld+json">', "</script>")[len('<script type="application/ld+json">'):-len("</script>")])
old_hl = one(src, '<ul class="rtt-mp-hl" role="list">', "</ul>")
for a, b in [("<li>Headquarters in former C&amp;O station</li>", "<li>Office beside the restored Dillwyn Station</li>"),
             ("<li>About 275 miles of track</li>", "<li>About 275 miles of track; Santa Express trains from Staunton and Louisa</li>")]:
    assert old_hl.count(a) == 1, a; old_hl = old_hl.replace(a, b)
lede = one(src, '<p class="rtt-post__lede">', "</p>")
assert lede.count("headquartered in Dillwyn's former Chesapeake and Ohio station and now running") == 1
lede = lede.replace("headquartered in Dillwyn's former Chesapeake and Ohio station and now running",
                    "based in Dillwyn, running")
lede = lede.replace("of Virginia track.</p>", "of Virginia track and, as the Virginia Scenic Railway, its own passenger trains.</p>")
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
     'NAMES={"santa-2027":"Santa Express 2027","spirits-2027":"Holiday Spirits 2027","scenic":"Alleghany Special and Blue Ridge Flyer","family":"Piedmont Explorer","dining":"Brunch, lunch and dinner trains"}'),
    ('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"',
     'var U="' + URL + '",T="Buckingham Branch Railroad excursions: the Santa Express, scenic and dining trains from Staunton and Louisa"'),
    ('museum:"arkansas-missouri"', 'museum:"buckingham-branch"'),
    ('item_id:"arkansas-missouri"', 'item_id:"buckingham-branch"'),
    ('city:"Springdale"', 'city:"Staunton"'), ('b.set("city","Springdale")', 'b.set("city","Staunton")'),
    ('state:"Arkansas"', 'state:"Virginia"'), ('b.set("state","Arkansas")', 'b.set("state","Virginia")'),
    ('b.set("gate_version","amx-1")', 'b.set("gate_version","amx-bbr-1")'),
    ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","va-staunton")'),
    ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Buckingham Branch Railroad")'),
    ('b.set("town","Springdale")', 'b.set("town","Staunton")'),
    ('ride:"ar-springdale"', 'ride:"va-staunton"'),
    ('"The trips, cars and fares for the A&M train: "', '"The Santa Express, scenic and dining trains and fares of the Buckingham Branch Railroad: "'),
]:
    n = js.count(a); assert n >= 1, a[:60]; js = js.replace(a, b)
assert "arkansas" not in js.lower() and "springdale" not in js.lower()

TAGS = "?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
FH = lambda pk, co="buckinghambranch": f"https://fareharbor.com/embeds/book/{co}/items/{pk}/{TAGS}"


def fh(pk, key, label="See live pricing", go=True):
    return f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>'


def ext(url, label):
    return f'<a href="{url}" target="_blank" rel="noopener">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>'


VSR = "https://www.virginiascenicrailway.com/wp-content/uploads/"
FS = lambda h, w=1200: f"https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:{w}/output=format:jpg,quality:80/{h}"
NOTE = f'<p class="amx-note">Dates checked {CHECKED}. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
ST_PAGE = "/christmas-train-rides/virginia/santa-express-staunton"
LO_PAGE = "/christmas-train-rides/virginia/santa-express-louisa"
VSR_GUIDE = "/museums/virginia-scenic-railway-staunton"

# ---------- top: crumb, meta, lede, badges, passport and share ----------
badges = ('<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Family-owned short line railroad</span>'
          '<span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mp-status">The Santa Express to December 23; '
          'scenic and dining trains from Staunton and Louisa from January 14</span></p>')
top = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="VA">\n'
       + crumb + '<p class="rtt-post__meta"><span>Dillwyn, Virginia &middot; Updated December 9, 2026 &middot; {MIN} min read</span></p>'
       + lede + badges + row + "</div>\n")

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
       '<li><a href="#christmas">The Santa Express from Staunton and Louisa</a></li>'
       '<li><a href="#story">From 17 miles and a rented engine to a statewide railroad</a></li>'
       '<li><a href="#museum">Where families ride: Staunton and Louisa</a></li>'
       '<li><a href="#trips">Scenic, family and dining trains in 2027</a></li>'
       '<li><a href="#cars">Seat classes and fares</a></li><li><a href="#year">The railroad&rsquo;s year and ticket alerts</a></li>'
       '<li><a href="#kids">Which ride for which kid</a></li><li><a href="#before">Know before you go</a></li>'
       '<li><a href="#people">The Bryant family&rsquo;s railroad</a></li>'
       '<li><a href="#nearby">Nearby train museums</a></li><li><a href="#faq">Questions families ask</a></li></ol></nav>')

# ---------- Christmas ----------
xmas = f'''<section class="rtt-mp-sec amx amx-trips amx-xmas" id="christmas" aria-labelledby="bbr-xmas-h" data-teaser="An hour with cookies, cocoa and Santa from Staunton or Louisa; Louisa is sold out and Staunton had seats on December 15 and 23."><h2 id="bbr-xmas-h">The Santa Express from Staunton and Louisa, to December 23</h2>
<p>The Santa Express is the Buckingham Branch&rsquo;s own Christmas train, run as the Virginia Scenic Railway from two stations: Staunton in the Shenandoah Valley and Louisa in Central Virginia, Tuesday to Sunday from November 28 to December 23, 2026. The railroad is clear that it is about an hour of holiday fun on board, not a scenic trip: every family ticket includes cookies, hot chocolate, holiday music, a souvenir Santa coin and a personal visit from Santa. It sells out. On December 9 every remaining Louisa train was full, and Staunton still offered seats only on December 15 at 12:45 and 6:30 pm and December 23 at 6:30 pm. FareHarbor takes a waitlist for full trains.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas" id="ride-santa-express-staunton"><div class="amx-trip__n"><b>15</b><span>Dec</span></div><div class="amx-trip__b"><h3>The Santa Express from Staunton</h3><p class="amx-trip__k">Tuesday to Sunday to December 23, 2026, from 415 Bridge Street: 11:00 am, 12:45, 3:00, 4:45 and 6:30 pm Tuesday to Friday; 10:00 am, 11:45, 2:00, 3:45, 5:30 and 7:00 pm on weekends; no trains on Mondays</p><p>Staunton is the only station with all three family seats. Coach has forward-facing seats and tray tables, and riders in coach get their cookie at boarding and a goody bag with mini candy canes and a coloring sheet. The Upper Dome is reserved seating up in the dome car, with limited legroom. Table Seating puts your family at a private table for two or four with table service and plated cookies. Table and dome riders may choose coffee instead of hot chocolate. On December 9 the only trains still on sale were December 15 at 12:45 and 6:30 pm and December 23 at 6:30 pm.</p><p class="amx-trip__fare"><b>$50 to $65</b> projected price: Coach $50, Upper Dome $60 and Table Seating $65 a person, plus Virginia sales tax and fees; 2 and under ride free on a lap. Select the button below to see live pricing.</p><div class="amx-trip__act">{fh(415514, "santa-staunton")}<a class="amx-link" href="{ST_PAGE}">The Santa Express in Staunton: our full guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas" id="ride-santa-express-louisa"><div class="amx-trip__n"><b>60</b><span>minutes</span></div><div class="amx-trip__b"><h3>The Santa Express from Louisa</h3><p class="amx-trip__k">Tuesday to Sunday to December 23, 2026, from 105 Church Avenue, Louisa; every 2026 train sold out on December 9</p><p>Louisa sells only Table Seating: a reserved table for two or four with plated cookies, hot chocolate or coffee, holiday music, a souvenir Santa coin and a personal visit from Santa. Parties larger than four sit at tables next to each other. FareHarbor keeps a waitlist for full trains, so the first button opens the calendar to check for returned seats or join the waitlist, and the alert button tells you when 2027 tickets open.</p><p class="amx-trip__fare"><b>$65</b> projected price a person at a table, plus Virginia sales tax and fees; 2 and under ride free on a lap. Every 2026 seat is sold, so select the button below to check for returned seats.</p><div class="amx-trip__act">{fh(643103, "santa-louisa", "Check for returned seats")}<button type="button" class="amx-btn" data-amx-alert="santa-2027">Alert me for the 2027 Santa Express</button><a class="amx-link" href="{LO_PAGE}">The Santa Express in Louisa: our full guide</a></div></div></li>
<li class="amx-trip" id="ride-holiday-spirits"><div class="amx-trip__n"><b>21</b><span>and up</span></div><div class="amx-trip__b"><h3>Holiday Spirits, the Santa Express for grown-ups</h3><p class="amx-trip__k">Select evenings, December 11 to 20, 2026, from Staunton and Louisa; adults 21 and older only</p><p>The same decorated train for about an hour, with hot chocolate and cookies, free nonalcoholic drinks, seasonal music and a visit from Santa; alcoholic drinks are sold on board, by credit card. The railroad assigns every seat. On December 9 every Louisa Holiday Spirits train was sold out, and the last Staunton seats were on December 19 at 5:30 pm.</p><p class="amx-trip__fare"><b>$75</b> projected price a person, plus Virginia sales tax and fees. Select a button below to see live pricing.</p><div class="amx-trip__act">{fh(643521, "spirits-staunton", "Staunton")}{fh(667340, "spirits-louisa", "Louisa", go=False)}</div></div></li>
</ol>
<figure class="amx-ph"><img src="{VSR}2023/10/santa1.jpg" width="1000" height="750" alt="Santa seated in a decorated railcar beside a fireplace and a Christmas tree with a mother and four children in matching pajamas" loading="lazy" decoding="async"><figcaption>A visit from Santa on board. <span>Photo: Virginia Scenic Railway</span></figcaption></figure>
{NOTE}</section>'''

# ---------- History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="bbr-story-h" data-teaser="A C&amp;O man who came home, 17 miles of branch line, a rented locomotive in 1989, and a railroad that now carries the Cardinal."><h2 id="bbr-story-h">From 17 miles and a rented engine to a statewide railroad</h2>
<p>Bob Bryant went to work for the Chesapeake &amp; Ohio the day after he graduated from high school in the early 1950s. After more than 30 years of railroading, as the merger of the C&amp;O and the Baltimore &amp; Ohio led to the creation of CSX, he retired and came home from Baltimore to Buckingham County with his wife, Annie, and their family. In 1988 Bob and Annie created the Buckingham Branch Railroad and bought from CSX the 17-mile branch between Bremo, on the James River in Fluvanna County, and Dillwyn in Buckingham County. The first Buckingham Branch train ran on March 6, 1989, with a rented locomotive and two employees. Their son, Mark, and daughter, Lois, joined the business in the early years, and over 15 years the family rebuilt the track and structures, found new customers and grew to 13 employees.</p>
<h3 class="amx-h3">A main line across Virginia</h3>
<p>The big step came in 2004. On May 26, 2004, the Buckingham Branch and CSX asked the Surface Transportation Board to approve a lease of about 199.7 miles of CSX track between Clifton Forge and AM Junction near Richmond, the line the federal notice calls the C&amp;O Line, along with CSX&rsquo;s lease of a 9.1-mile Norfolk Southern line between Gordonsville and Orange. The railroad counts it as its 199-mile Richmond &amp; Alleghany Division. Besides its own freight customers, the line carries westbound CSX trains for most of its length and Amtrak&rsquo;s Cardinal for 125 miles of its trip between New York City and Chicago. Employment soon reached 56, and 73 by 2007, when the Buckingham Branch began dispatching its own, CSX and Amtrak trains on the line.</p>
<p>More followed: the 59-mile Virginia Southern Division between Burkeville and Clarksville, near the North Carolina line, leased from Norfolk Southern in 2009, and the 5-mile Norfolk Division in 2018. Today the railroad says it runs 275 miles of track with seven train crews, 14 locomotives and more than 40 freight customers; its divisions page gives 280 miles in four divisions and calls it the largest short line railroad in Virginia.</p>
<h3 class="amx-h3">Passenger trains of its own</h3>
<p>In 2022 the Buckingham Branch began running the Virginia Scenic Railway, which it owns and operates and calls the Commonwealth&rsquo;s only regularly scheduled sightseeing tourist train. The trains leave from Staunton and Louisa. The newest car in its fleet is a Vista-Dome built by the Budd Company in 1948 that once ran on the Western Pacific&rsquo;s part of the California Zephyr, from Salt Lake City to Oakland; the railway upgraded it in 2025 and renamed it Shenandoah. Back on the original 17 miles, the railroad&rsquo;s Buckingham Division page says the Old Dominion Chapter of the National Railway Historical Society runs weekend excursions in spring and fall and family Santa trains in December.</p>
<figure class="amx-ph"><img src="{FS("kJjIIHgLQqy4hoYxkE58")}" width="1200" height="800" alt="Red and yellow striped locomotive 15 leading a train on a curve with green wooded hills behind it" loading="lazy" decoding="async"><figcaption>Locomotive 15 on a Virginia Scenic Railway train. <span>Photo: Virginia Scenic Railway</span></figcaption></figure>
<p class="amx-note">History from the railroad&rsquo;s History, Divisions and Buckingham Division pages, the Virginia Scenic Railway&rsquo;s press room and class of service page, and the Surface Transportation Board&rsquo;s notice in the Federal Register (69 FR 35704, June 25, 2004), read {CHECKED}.</p></section>'''

only = ('<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A railroad family&#x27;s own line</h2>'
        '<p>The Buckingham Branch began with a lifelong C&amp;O railroader and his wife buying 17 miles of the old branch line at home, and it is still family owned. Its trains now share a main line with CSX freight and Amtrak&rsquo;s Cardinal, and in December the same railroad runs Santa through its coaches.</p></aside>')

# ---------- The stations ----------
dm = ('<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on the Buckingham Branch"><div class="rtt-mp-dm"><p class="rtt-mu-k">Don&rsquo;t miss</p><ol class="rtt-mp-dm__list" role="list">'
      '<li><b>The Blue Ridge Tunnel</b><span>The Blue Ridge Flyer from Staunton runs through it, cut through rock hundreds of feet below the mountain summit.</span></li>'
      '<li><b>The Shenandoah dome car</b><span>A 1948 Budd Vista-Dome from the California Zephyr, on Staunton trains; its upper level turns its seats halfway so everyone faces forward.</span></li>'
      '<li><b>Dillwyn Station</b><span>The historic, restored station beside the railroad&rsquo;s office at the end of the original 17 miles.</span></li></ol></div></aside>')
museum = f'''<section class="rtt-mp-sec amx" id="museum" aria-labelledby="bbr-see-h" data-teaser="Mountains, a tunnel and the dome car from Staunton; farm country, brunch and the cheapest family ride from Louisa."><h2 id="bbr-see-h">Where families ride: Staunton and Louisa</h2>
<p>The Buckingham Branch has no museum or public collection in Dillwyn: the office at 1063 Main Street is a working railroad office, next to the restored Dillwyn Station. Families ride from the Virginia Scenic Railway&rsquo;s two stations instead. Staunton&rsquo;s Train Park, at 415 Bridge Street in the Shenandoah Valley, has the mountain trips, the tunnel and the dome car: the Alleghany Special heads west toward the George Washington and Jefferson National Forests and Goshen, and the Blue Ridge Flyer heads east through the Blue Ridge Tunnel. Louisa, at 105 Church Avenue between Richmond and Charlottesville, runs countryside trips: the two-hour Piedmont Explorer for families, and brunch, lunch and dinner trains west toward Massie, outside Charlottesville.</p>
<p>Every trip is a round trip back to where you boarded; nobody gets off along the way. The trains share an active line with Amtrak and freight trains, so they average 25 to 30 miles an hour and the length of a ride can shift a little.</p></section>{dm}'''

# ---------- 2027 trips ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="bbr-trips-h" data-teaser="The Alleghany Special, Blue Ridge Flyer, Piedmont Explorer and the brunch and dinner trains return on January 14, 2027."><h2 id="bbr-trips-h">Scenic, family and dining trains in 2027</h2>
<p>After Christmas the regular trains start again on January 14, 2027; the booking calendar ran through February 28 on December 9, and the railroad releases its schedule two to three months at a time.</p>
<ol class="amx-list" role="list">
<li class="amx-trip" id="ride-alleghany-special"><div class="amx-trip__n"><b>14</b><span>Jan</span></div><div class="amx-trip__b"><h3>Alleghany Special</h3><p class="amx-trip__k">Thursday to Sunday, January 14 to February 28, 2027, from Staunton: 10:30 am Thursdays and Sundays, 11:00 am Fridays and Saturdays; about three hours</p><p>The railroad&rsquo;s signature scenic ride heads west from Staunton through the Shenandoah Valley toward the George Washington and Jefferson National Forests and Goshen in Rockbridge County, past working farms, cattle, horses and sheep, with views of the Alleghany Mountains. Onboard narration tells the line&rsquo;s stories, and drinks and snacks are included. Ride in coach, at a table in the Dining Car with a plated meal and dessert, or in the dome car with hors d&rsquo;oeuvres.</p><p class="amx-trip__fare"><b>$69 to $148</b> projected price a person, by class. Select the button below to see live pricing.</p><div class="amx-trip__act">{fh(518824, "alleghany")}</div></div></li>
<li class="amx-trip" id="ride-blue-ridge-flyer"><div class="amx-trip__n"><b>15</b><span>Jan</span></div><div class="amx-trip__b"><h3>Blue Ridge Flyer</h3><p class="amx-trip__k">Fridays and Saturdays, January 15 to February 27, 2027, from Staunton at 4:00 pm; about three hours</p><p>East from Staunton toward the Blue Ridge Mountains, past small towns and rock cuttings, and through the Blue Ridge Tunnel. The narration covers the building of the railroad, the tunnel&rsquo;s history and the communities along the line. Coach, Dining Car and dome car seats, with drinks and snacks included.</p><p class="amx-trip__fare"><b>$69 to $138</b> projected price a person, by class. Select the button below to see live pricing.</p><div class="amx-trip__act">{fh(525891, "blue-ridge-flyer")}</div></div></li>
<li class="amx-trip" id="ride-piedmont-explorer"><div class="amx-trip__n"><b>16</b><span>Jan</span></div><div class="amx-trip__b"><h3>Piedmont Explorer</h3><p class="amx-trip__k">Saturdays, January 16 to February 27, 2027, from Louisa at noon; about two hours</p><p>The railroad built this one for families: its most affordable ride, two hours through Central Virginia&rsquo;s farm country, short enough for young riders. You can add a boxed lunch for adults or children when you book, and bottled water and soft drinks are available on board.</p><p class="amx-trip__fare"><b>$26 to $58</b> projected price: about $58 an adult and $26 a child. Select the button below to see live pricing.</p><div class="amx-trip__act">{fh(741900, "piedmont-explorer")}</div></div></li>
<li class="amx-trip" id="ride-dining"><div class="amx-trip__n"><b>14</b><span>Jan</span></div><div class="amx-trip__b"><h3>Brunch, lunch and dinner trains</h3><p class="amx-trip__k">January 14 to February 28, 2027: Southern Brunch on Thursdays and Sunday Brunch on Sundays at 10:30 am from Staunton and Louisa; the Louisa Luncheon on Fridays at noon; the Louisa Dinner Train on Saturdays at 3:30 pm</p><p>Two and a half to three hours at a table with a chef-prepared meal. Sunday Brunch starts with warm bread and a choice of four entr&eacute;es, with coffee, tea and soft drinks included and mimosas, Virginia beer and wine for sale. The Louisa Luncheon rides west toward Massie, just outside Charlottesville, with dessert on the way back. All ages may ride in the dining cars.</p><p class="amx-trip__fare"><b>$125</b> projected price a person for each of these trains. Select a button below to see live pricing.</p><div class="amx-trip__act">{fh(772017, "brunch-staunton", "Sunday Brunch, Staunton")}{fh(664654, "brunch-louisa", "Sunday Brunch, Louisa", go=False)}{fh(665051, "luncheon-louisa", "Louisa Luncheon", go=False)}{fh(772596, "dinner-louisa", "Louisa Dinner Train", go=False)}</div></div></li>
<li class="amx-trip" id="ride-evenings"><div class="amx-trip__n"><b>15</b><span>Jan</span></div><div class="amx-trip__b"><h3>Evenings for grown-ups</h3><p class="amx-trip__k">Fridays and Saturdays, January 15 to February 27, 2027, from Staunton and Louisa</p><p>For a night out: Murder on the Menu, a dinner theater mystery from Staunton; Dinner Theater, with a live show by the Wayne Theatre&rsquo;s ReperTOURy group; and the Sip &amp; Savor Express, where a local winery&rsquo;s owner, winemaker or sommelier leads a tasting with charcuterie. Louisa runs its own murder mystery dinner train.</p><p class="amx-trip__fare"><b>$132 to $167</b> projected price a person: Sip &amp; Savor from $132, Louisa&rsquo;s murder mystery from $140, Murder on the Menu and Dinner Theater from $167. Select a button below to see live pricing.</p><div class="amx-trip__act">{fh(627208, "murder-staunton", "Murder on the Menu")}{fh(710717, "theater-staunton", "Dinner Theater", go=False)}{fh(626360, "sip-staunton", "Sip &amp; Savor, Staunton", go=False)}{fh(643101, "murder-louisa", "Murder Mystery, Louisa", go=False)}</div></div></li>
</ol>
<figure class="amx-ph"><img src="{FS("yGky8XlxR6aDdOyXJRNx")}" width="1200" height="829" alt="Locomotive 18 pulling silver passenger coaches past tall green trees under a blue summer sky" loading="lazy" decoding="async"><figcaption>Locomotive 18 with the silver coaches. <span>Photo: Virginia Scenic Railway</span></figcaption></figure>
<p>Our guide to the <a href="{VSR_GUIDE}">Virginia Scenic Railway in Staunton</a> has more on the stations, the routes and the cars.</p>
{NOTE}</section>'''

# ---------- Seat classes and fares ----------
cars = f'''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="bbr-cars-h" data-teaser="Coach, dining tables or the dome car: the dome and its lounge are for adults on scenic trips, but open to families on the Santa Express."><h2 id="bbr-cars-h">Seat classes and what each train costs</h2>
<p>On the scenic trips you choose a class. Coach, from Staunton only, is airline-style seating in pairs with a few groups of four, with big windows; you ride backward for half the trip. The Dining Class has tables for two to four with a plated meal and is open to all ages, from both stations. The dome car, from Staunton only, has an Upper Level with panoramic glass and a Lower Lounge with swivel chairs beside the bar; on scenic trips both dome levels and the Adults Only Dining car are for ages 21 and up. The Santa Express is the exception: its Upper Dome seats are open to families. Seats are assigned at boarding, every car has a restroom, and children 2 and under ride free on a ticketed adult&rsquo;s lap but get no refreshments.</p>
<h3 class="amx-h3" id="fares">Every fare in one table</h3>
<div class="amx-tbl" tabindex="0" role="region" aria-label="Buckingham Branch Railroad fares"><table><caption class="rtt-sr">Virginia Scenic Railway fares, from the railroad&rsquo;s ride pages, class of service page and booking calendar, checked {CHECKED}</caption><thead><tr><th scope="col">Train or class</th><th scope="col">Fare a person</th><th scope="col">Who can ride</th></tr></thead><tbody>
<tr><th scope="row">Santa Express, Staunton: Coach</th><td>$50</td><td>All ages; 2 and under free on a lap</td></tr>
<tr><th scope="row">Santa Express, Staunton: Upper Dome</th><td>$60</td><td>All ages; 2 and under free on a lap</td></tr>
<tr><th scope="row">Santa Express, Staunton or Louisa: Table Seating</th><td>$65</td><td>All ages; 2 and under free on a lap</td></tr>
<tr><th scope="row">Holiday Spirits (Santa Express)</th><td>$75</td><td>Adults 21 and up</td></tr>
<tr><th scope="row">Alleghany Special</th><td>$69 to $148</td><td>By class</td></tr>
<tr><th scope="row">Blue Ridge Flyer</th><td>$69 to $138</td><td>By class</td></tr>
<tr><th scope="row">Piedmont Explorer</th><td>About $58 adults, $26 children</td><td>All ages</td></tr>
<tr><th scope="row">Sunday Brunch, Southern Brunch, Louisa Luncheon, Louisa Dinner Train</th><td>$125</td><td>All ages</td></tr>
<tr><th scope="row">Sip &amp; Savor Express</th><td>From $132</td><td>See the booking page</td></tr>
<tr><th scope="row">Murder on the Menu, Dinner Theater (Staunton)</th><td>From $167</td><td>See the booking page</td></tr>
<tr><th scope="row">Murder Mystery (Louisa)</th><td>From $140</td><td>See the booking page</td></tr>
<tr><th scope="row">Scenic trips by class: Coach (Staunton)</th><td>$67</td><td>All ages</td></tr>
<tr><th scope="row">Scenic trips by class: Dining Class</th><td>$136</td><td>All ages</td></tr>
<tr><th scope="row">Scenic trips by class: Adults Only Dining (Staunton)</th><td>$141</td><td>Adults 21 and up</td></tr>
<tr><th scope="row">Scenic trips by class: Dome Lower Lounge (Staunton)</th><td>$103</td><td>Adults 21 and up</td></tr>
<tr><th scope="row">Scenic trips by class: Dome Upper Level (Staunton)</th><td>$119</td><td>Adults 21 and up</td></tr>
</tbody></table></div>
<p class="amx-note">Every ticket adds 5.3% Virginia sales tax and processing fees. The class prices are the railroad&rsquo;s posted ones and can differ by trip; the booking buttons have the live fares.</p></section>'''

# ---------- The year and the alerts ----------
year = '''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="bbr-year-h" data-teaser="Scenic and dining trains from January, more through the year, and the Santa Express from late November to December 23."><h2 id="bbr-year-h">The railroad&rsquo;s year</h2>
<p>The Virginia Scenic Railway releases its trains two to three months at a time, so later dates appear as the year goes on.</p>
<ul class="amx-cal" role="list"><li><b>Winter</b><span>The Alleghany Special, Blue Ridge Flyer and Piedmont Explorer, brunch, lunch and dinner trains and the grown-up evenings return from January 14, 2027</span></li><li><b>Spring to fall</b><span>Scenic and dining trips from Staunton and Louisa as the railroad releases each season&rsquo;s dates</span></li><li><b>Dillwyn</b><span>The railroad&rsquo;s Buckingham Division page lists Old Dominion Chapter NRHS weekend excursions in spring and fall</span></li><li><b>Christmas</b><span>The Santa Express and Holiday Spirits from late November to December 23</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="bbr-alert-h"><h3 id="bbr-alert-h">Hear first when new dates open</h3><p>The Santa Express sold out early this year. Tick what your family would ride and we will send one short email when those dates open.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="santa-2027" checked><span>Santa Express 2027</span></label><label><input type="checkbox" name="s" value="spirits-2027"><span>Holiday Spirits 2027</span></label><label><input type="checkbox" name="s" value="scenic"><span>Alleghany Special and Blue Ridge Flyer</span></label><label><input type="checkbox" name="s" value="family"><span>Piedmont Explorer</span></label><label><input type="checkbox" name="s" value="dining"><span>Brunch, lunch and dinner trains</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a guide for train families, not by the railroad. One click takes you off the list. <a href="/privacy">How we handle your email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="bbr-kids-h" data-teaser="The one-hour Santa Express and the two-hour Piedmont Explorer suit small children; the three-hour scenic trips suit older ones."><h2 id="bbr-kids-h">Which ride for which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 3</b><span>The Santa Express: about an hour, and 2 and under ride free on a lap, though a lap rider gets no cookie, so bring a sealed snack.</span></li><li><b>3 to 8</b><span>The Santa Express in coach, with tray tables for the coloring sheet, or the two-hour Piedmont Explorer from Louisa.</span></li><li><b>9 and up</b><span>The Blue Ridge Flyer through the tunnel or the Alleghany Special into the mountains, about three hours each.</span></li></ul>
<p>The railroad built the Piedmont Explorer with families in mind: two hours is short enough for young riders, and you can add a boxed lunch when you book. The scenic trips run three hours, which suits children who can sit and watch farms, rivers and mountains go by. There is no storage on the trains for strollers or car seats, so leave them in the car, and the cars are heated in winter.</p></section>'''

glance = ('<div class="rtt-mp-panel amx-glance"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Buckingham Branch Railroad at a glance</p><dl>'
          '<dt>Hours</dt><dd>No public hours in Dillwyn; trains run on posted dates from Staunton and Louisa</dd>'
          '<dt>Admission</dt><dd>Santa Express $50 to $65; Piedmont Explorer about $58 adults and $26 children; scenic trips $69 to $148; plus tax and fees</dd>'
          '<dt>Train rides</dt><dd>The Santa Express to December 23; the Alleghany Special, Blue Ridge Flyer, Piedmont Explorer and dining trains from January 14, 2027</dd>'
          '<dt>Seasonal events</dt><dd>Santa Express, Holiday Spirits (21+), murder mystery and dinner theater trains, Sip &amp; Savor Express</dd>'
          '<dt>Plan for</dt><dd>About 1.5 hours for the Santa Express with boarding; most of a morning or afternoon for a scenic or dining trip</dd>'
          '<dt>Best for</dt><dd>Families at Christmas, rail fans and grown-up nights out</dd>'
          '<dt>Best ages</dt><dd>All ages on the Santa Express and Piedmont Explorer; older kids for the three-hour scenic trips</dd>'
          f'</dl><p class="rtt-mp-checked">Hours and prices as the railroad posts them, checked {CHECKED}. Confirm before you go.</p>{old_hl}</div>{contact}</div>')

before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="bbr-before-h" data-teaser="Two boarding stations with free parking, arrive 30 minutes early, and refunds only up to two weeks before your train."><h2 id="bbr-before-h">Know before you go</h2>
<div class="amx-depots"><div><h3>Staunton boarding area</h3><p>415 Bridge Street, Staunton, VA 24401, the Virginia Scenic Railway&rsquo;s Train Park. From I-81 take Exit 222, follow US-250 West (Richmond Road) about 2.5 miles as it becomes Greenville Avenue, turn right on Johnson Street and left on Bridge Street. Free parking on site.</p><a class="amx-link" href="https://www.google.com/maps/search/?api=1&amp;query=Virginia%20Scenic%20Railway%2C%20415%20Bridge%20Street%2C%20Staunton%2C%20VA%2024401" target="_blank" rel="noopener">Directions to Staunton<span class="rtt-sr"> (opens in a new tab)</span></a></div><div><h3>Louisa station</h3><p>105 Church Avenue, Louisa, VA 23093, between Richmond and Charlottesville. From I-64 take Exit 143 and follow VA-208 north about 7 miles, then Main Street and Church Avenue. Free parking at the station.</p><a class="amx-link" href="https://www.google.com/maps/search/?api=1&amp;query=Virginia%20Scenic%20Railway%2C%20105%20Church%20Avenue%2C%20Louisa%2C%20VA%2023093" target="_blank" rel="noopener">Directions to Louisa<span class="rtt-sr"> (opens in a new tab)</span></a></div></div>
<ul class="amx-dos" role="list"><li><b>Arrive 30 minutes early.</b> Boarding starts 10 minutes before departure, and the train cannot wait for late riders.</li><li><b>Tickets are prepaid</b> online or by phone at 866-440-8356, and arrive as a QR code by email.</li><li><b>Refunds:</b> in full up to 14 days before; a gift card from 2 to 14 days out; nothing the day before, the day of the ride or for tickets bought within 48 hours.</li><li><b>Not wheelchair accessible:</b> the historic cars have stairs and narrow halls, so walkers, wheelchairs and scooters cannot be carried.</li><li><b>Snacks:</b> small snacks and sealed drinks are fine; full meals and alcohol may not be brought on board.</li><li><b>No pets;</b> documented service animals are welcome, with a note in the booking comments.</li><li><b>Do not visit the Staunton railyard or the Dillwyn office</b> to see trains: the railroad asks visitors to stay away from the yard, where it does maintenance and freight work, and Dillwyn is a business office.</li></ul>
{glance}</section>'''

people = '''<section class="rtt-mp-sec amx" id="people" aria-labelledby="bbr-people-h" data-teaser="Still owned by the Bryant family, with about 80 people running freight, dispatching Amtrak trains and hosting the passenger trains."><h2 id="bbr-people-h">The Bryant family&rsquo;s railroad</h2><p>The Buckingham Branch is still family owned, and the Bryant family owns the original Buckingham Division track. Its departments cover rail traffic control, transportation, locomotive maintenance, signals, track and structures and the mechanical shop, and the leadership team in Dillwyn counts nearly 200 years in railroading between them. The railroad started with 17 miles and two employees and now employs around 80 people, from the crews who move freight to more than 40 customers to the car hosts on its passenger trains. Riding a Virginia Scenic Railway train is the way the public sees that work.</p></section>'''

nearby_html = one(src, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', "</section>")
assert nearby_html.count('Buckingham Branch Railroad historic excursion operations</b><span>Virginia, VA &middot; same town</span>') == 1
nearby_html = nearby_html.replace('Buckingham Branch Railroad historic excursion operations</b><span>Virginia, VA &middot; same town</span>',
                                  'Buckingham Branch Railroad historic excursion operations</b><span>Dillwyn, VA &middot; same town</span>')
nearby_html = nearby_html.replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">',
    '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby" data-teaser="The Virginia Scenic Railway guide and the Staunton station are about 54 miles away, the Richmond Railroad Museum about 56.">')

share = f'''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="{VSR}2024/10/SantaTrainWinterized-1536x1024.jpg" alt="" width="800" height="533" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Planning this with someone?</h2><p>Send them the Santa Express, the 2027 trains and the fares in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button><a class="amx-chip" data-amx-share="sms" data-ke-skip data-no-rbo href="#">Text</a><a class="amx-chip" data-amx-share="whatsapp" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">WhatsApp</a><a class="amx-chip" data-amx-share="facebook" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Facebook</a><a class="amx-chip" data-amx-share="pinterest" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Pinterest</a><a class="amx-chip" data-amx-share="email" data-ke-skip data-no-rbo href="#">Email</a><a class="amx-chip" data-amx-share="x" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">X</a><a class="amx-chip" data-amx-share="threads" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Threads</a><a class="amx-chip" data-amx-share="bluesky" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Bluesky</a><a class="amx-chip" data-amx-share="reddit" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Reddit</a></div></div></aside>'''

# ---------- tail: sources, FAQ, structured data ----------
srcs = [("https://buckinghambranch.com/about-us/", "Buckingham Branch Railroad official website: About Us"),
        ("https://buckinghambranch.com/history/", "Buckingham Branch Railroad: History"),
        ("https://buckinghambranch.com/divisions/", "Buckingham Branch Railroad: Divisions"),
        ("https://buckinghambranch.com/buckingham-division/", "Buckingham Branch Railroad: Buckingham Division"),
        ("https://buckinghambranch.com/contact-us/", "Buckingham Branch Railroad: Contact"),
        ("https://www.virginiascenicrailway.com/", "Virginia Scenic Railway official website"),
        ("https://www.virginiascenicrailway.com/experiences/santa-express/", "Virginia Scenic Railway: The Santa Express"),
        ("https://www.virginiascenicrailway.com/experiences/staunton/alleghany-special/", "Virginia Scenic Railway: Alleghany Special"),
        ("https://www.virginiascenicrailway.com/experiences/staunton/blue-ridge-flyer/", "Virginia Scenic Railway: Blue Ridge Flyer"),
        ("https://www.virginiascenicrailway.com/experiences/louisa/piedmont-explorer/", "Virginia Scenic Railway: Piedmont Explorer"),
        ("https://www.virginiascenicrailway.com/tickets/", "Virginia Scenic Railway: Class of Service"),
        ("https://www.virginiascenicrailway.com/faq/", "Virginia Scenic Railway: frequently asked questions"),
        ("https://www.virginiascenicrailway.com/plan-your-trip/policies/", "Virginia Scenic Railway: policies and procedures"),
        ("https://www.virginiascenicrailway.com/in-the-news/", "Virginia Scenic Railway: news and media"),
        ("https://www.federalregister.gov/documents/2004/06/25/04-14474/buckingham-branch-railroad-company-lease-csx-transportation-inc", "Federal Register, June 25, 2004: Buckingham Branch Railroad Company, Lease, CSX Transportation, Inc. (STB Finance Docket No. 34495)"),
        ("https://www.facebook.com/bbrail", "Buckingham Branch Railroad on Facebook"),
        ("https://twitter.com/BuckinghamBRR", "Buckingham Branch Railroad on X")]
sources = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
           + "".join(f"<li>{ext(u, t)}</li>" for u, t in srcs)
           + f'<li><a href="{FH(415514)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>The Santa Express from Staunton booking calendar on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
           + f'</ul><p>Trains, fares, dates and policies from the railroad&rsquo;s own pages and its FareHarbor calendars, checked {CHECKED}; history from the railroad&rsquo;s History, Divisions and Buckingham Division pages and the Surface Transportation Board&rsquo;s 2004 notice in the Federal Register.</p></details>')


def oq(n): return old_faq[n]


FAQ = [
    ("What is the Buckingham Branch Railroad?",
     f'A family-owned short line railroad in Virginia, founded in 1988 by Bob and Annie Bryant and based in Dillwyn. It moves freight cars to and from CSX, Norfolk Southern and the Durbin and Greenbrier Valley Railroad, and it owns and operates the Virginia Scenic Railway, the passenger trains from Staunton and Louisa that include the <a href="{ST_PAGE}">Santa Express</a> at Christmas.'),
    ("Is there a Buckingham Branch Railroad museum?",
     "No. The Dillwyn office at 1063 Main Street is a working railroad office, beside the restored Dillwyn Station, with no museum or public collection. The way to ride the railroad is a Virginia Scenic Railway train from Staunton or Louisa."),
    ("Where is the Buckingham Branch Railroad located?",
     "The corporate office is at 1063 Main Street in Dillwyn, Virginia 23936, next to the historic Dillwyn Station; the mailing address uses P.O. Box 336. Its passenger trains board at 415 Bridge Street in Staunton and 105 Church Avenue in Louisa. Its lines reach across Virginia, from Richmond to Clifton Forge and south to Clarksville near the North Carolina line."),
    ("Does the Buckingham Branch Railroad offer train rides?",
     'Yes, as the Virginia Scenic Railway, which it began running in 2022: the Santa Express at Christmas, the Alleghany Special and Blue Ridge Flyer from Staunton, the Piedmont Explorer from Louisa, and brunch, lunch, dinner and mystery trains. The 2027 trains start on January 14. See <a href="#trips">the trips</a> for dates.'),
    ("How much are Buckingham Branch Railroad excursion tickets?",
     'The Santa Express is $50 in coach, $60 in the Upper Dome and $65 at a table. In 2027 the Piedmont Explorer is about $58 an adult and $26 a child, the Alleghany Special $69 to $148 and the Blue Ridge Flyer $69 to $138 by class, and the brunch, lunch and dinner trains $125. Tax and fees are added. The <a href="#fares">fare table</a> has every train.'),
    oq(6), oq(7), oq(8), oq(9),
    ("What is the Virginia Scenic Railway?",
     f'The Buckingham Branch Railroad&#x27;s passenger train service, which began in 2022. It runs scenic, dining and holiday trains from Staunton in the Shenandoah Valley and Louisa in Central Virginia, and the railroad calls it the Commonwealth&#x27;s only regularly scheduled sightseeing tourist train. Our <a href="{VSR_GUIDE}">Virginia Scenic Railway guide</a> covers it in more depth.'),
    ("Is the Dillwyn station historic?",
     "Yes. The railroad describes Dillwyn Station as historic and restored, and its corporate office sits on the track in downtown Dillwyn next to it, where the original 17-mile Buckingham Division ends. Day to day this is a working office, not a place to visit."),
    ("Are Buckingham Branch trains good for kids?",
     "Yes. The one-hour Santa Express is made for families, with cookies, hot chocolate and Santa, and the railroad built the two-hour Piedmont Explorer from Louisa as a first train ride for children. The three-hour scenic trips suit older kids. Children 2 and under ride free on a lap but get no refreshments."),
    ("Can I visit the Buckingham Branch Railroad without a ticket?",
     "There are no public hours, tours or displays. The railroad asks people not to visit its Staunton railyard, where its freight crews work, and the Dillwyn office is a business office. Every Virginia Scenic Railway trip needs a prepaid ticket."),
    ("Does the Buckingham Branch run Christmas trains?",
     f'Yes. The Santa Express runs Tuesday to Sunday from late November to December 23: about an hour with cookies, hot chocolate, music, a Santa coin and a personal visit from Santa, from $50. On December 9, 2026, Louisa was sold out and Staunton had seats on December 15 and 23 only. Our guides: <a href="{ST_PAGE}">the Santa Express in Staunton</a> and <a href="{LO_PAGE}">the Santa Express in Louisa</a>.'),
    oq(15), oq(16), oq(17), oq(18),
    ("Are the Virginia Scenic Railway trains wheelchair accessible?",
     "Not yet. The railroad says the age of its passenger cars, with stairs and narrow hallways, keeps out walkers, wheelchairs and motorized scooters, and that it is working toward accessibility. There is also no storage for strollers or car seats."),
    oq(20),
]
assert "Old Dominion" not in "".join(q + a for q, a in FAQ[:5] + FAQ[9:])
faq_html = (f'<h2 id="faq">Buckingham Branch Railroad: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">'
            + "".join(f'<details id="faq-{i}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ, 1)) + "</div>")
back = '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-virginia">Back to train museums in Virginia</a></nav>'

# ---------- structured data ----------
plain = lambda x: re.sub(r"\s+", " ", H.unescape(re.sub(r"<[^>]+>", "", x))).strip()
HERO = VSR + "2024/10/SantaTrainWinterized-scaled.jpg"
img = {"@type": "ImageObject", "url": HERO, "width": 2560, "height": 1707,
       "caption": "Santa waving from the steps of locomotive 16 beside the Santa Express coaches as snow falls", "creditText": "Virginia Scenic Railway"}
TITLE = "Buckingham Branch Railroad Excursions 2026: Christmas Trains"
H1 = "Buckingham Branch Railroad Excursions and Schedule: Christmas, Scenic and Dining Trains (2026)"
DESC = "Buckingham Branch Railroad excursions for 2026: every Christmas, scenic and dining train it runs, with dates, seats left and live prices, and its history."
G = ld["@graph"]
byid = {n.get("@id"): n for n in G}
mu = byid[URL + "#museum"]
assert mu["@type"] == ["Organization"]
# museumLd (worker/src/museum-lean.js) merges the page's graph only around a node typed Museum, like every other guide's
# ["TouristAttraction", "Museum"]; Organization stays, since the page is about a railroad company (founders, founding date)
mu["@type"] = ["TouristAttraction", "Museum", "Organization"]
mu["description"] = plain(lede)
mu["image"] = img
mu["foundingDate"] = "1988"
mu["founder"] = [{"@type": "Person", "name": "Bob Bryant"}, {"@type": "Person", "name": "Annie Bryant"}]
mu["sameAs"] = mu["sameAs"] + ["https://www.virginiascenicrailway.com/"]
mu["additionalProperty"] = [
    {"@type": "PropertyValue", "name": "The Santa Express 2026", "value": "Tuesday to Sunday, November 28 to December 23, from Staunton and Louisa; Coach $50 and Upper Dome $60 (Staunton only), Table Seating $65; 2 and under free on a lap"},
    {"@type": "PropertyValue", "name": "Track", "value": "About 275 miles in Virginia (280 miles in four divisions on the railroad's divisions page)"},
    {"@type": "PropertyValue", "name": "First train", "value": "March 6, 1989, between Bremo and Dillwyn"}]


def trip(key, name, desc, item, low, high, town):
    return {"@type": "TouristTrip", "@id": URL + "#trip-" + key, "name": name, "description": desc, "touristType": "Families with children",
            "provider": {"@id": URL + "#museum"},
            "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": {"@type": "Place", "name": "Virginia Scenic Railway, " + town}}]},
            "offers": {"@type": "AggregateOffer", "lowPrice": low, "highPrice": high, "priceCurrency": "USD", "availability": "https://schema.org/InStock",
                       "url": FH(item).replace("&amp;", "&")}}


G += [trip("alleghany-special", "Alleghany Special", "About three hours west from Staunton through the Shenandoah Valley toward the George Washington and Jefferson National Forests, Thursday to Sunday, January 14 to February 28, 2027.", 518824, 69, 148, "Staunton"),
      trip("blue-ridge-flyer", "Blue Ridge Flyer", "About three hours east from Staunton through the Blue Ridge Tunnel, Fridays and Saturdays at 4:00 pm, January 15 to February 27, 2027.", 525891, 69, 138, "Staunton"),
      trip("piedmont-explorer", "Piedmont Explorer", "A two-hour family ride from Louisa through Central Virginia farm country, Saturdays at noon, January 16 to February 27, 2027.", 741900, 26, 58, "Louisa")]
wp = byid[URL]
wp.update({"name": TITLE, "description": DESC, "datePublished": PUB, "dateModified": PUB, "lastReviewed": PUB[:10], "primaryImageOfPage": img,
           "significantLink": [u for u in wp.get("significantLink", [])] + ["https://www.virginiascenicrailway.com/"]})
bp = byid[URL + "#post"]
bp.update({"headline": H1, "alternativeHeadline": TITLE, "description": DESC,
           "datePublished": PUB, "dateModified": PUB, "image": img, "thumbnailUrl": HERO,
           "mentions": [m for m in bp.get("mentions", []) if m.get("@id") != "https://www.rallytakesthetrain.com/#book"],
           "citation": [{"@type": "WebSite", "name": "Buckingham Branch Railroad: History", "url": "https://buckinghambranch.com/history/"},
                        {"@type": "WebSite", "name": "Virginia Scenic Railway", "url": "https://www.virginiascenicrailway.com/"},
                        {"@type": "CreativeWork", "name": "Buckingham Branch Railroad Company, Lease, CSX Transportation, Inc. (69 FR 35704)", "url": "https://www.federalregister.gov/documents/2004/06/25/04-14474/buckingham-branch-railroad-company-lease-csx-transportation-inc"}]})
fq = byid[URL + "#faq"]
fq["mainEntity"] = [{"@type": "Question", "name": plain(q), "acceptedAnswer": {"@type": "Answer", "text": plain(a)}} for q, a in FAQ]

BBR_CSS = ('<style id="amx-css-bbr">.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}'
           '.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}'
           '.rtt-post.rtt-post.amx-page .amx-trip__act a.amx-link{display:inline-flex;align-items:center;min-height:24px}'
           '.rtt-post.rtt-post .amx-tbl td{white-space:normal!important}</style>')

# ---------- assemble ----------
main = ('<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + "\n" + story + only + museum + "\n" + trips + "\n" + cars + "\n" + year + kids + "\n" + before + "\n" + people + nearby_html + share + "</div>\n")
tail = ('<!-- flip book sits outside the article styles -->\n' + fraunces + "\n\n"
        '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + route_more + claim + sources + faq_html + back
        + '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script></div>"
        + fonts + amx_css + "\n" + js + "\n\n" + rep_css + "\n" + BBR_CSS + "\n" + xl)
out = top + main + tail
words = len([w for w in re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style)\b[\s\S]*?</\1>", " ", out)).split() if re.search(r"\w", w)])
out = out.replace("{MIN}", str(max(3, round(words / 230))))
bp["wordCount"] = words; bp["timeRequired"] = f"PT{max(3, round(words / 230))}M"
out = re.sub(r'<script type="application/ld\+json">[\s\S]*?</script>', lambda m: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script>", out)
# house rules and the pre-report scan (board, playbook 9g)
vis = H.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style)\b[\s\S]*?</\1>|<!--[\s\S]*?-->", " ", out)))
for bad in ["—", "–", "!", "magical", "Magical", "magic", "Magic", "unforgettable", "nestled", "boasts", "in the heart of", "Look inside", "Amazon", "Wikipedia", "Polar Express"]:
    assert bad not in vis, bad
assert " - " not in vis
assert "wikipedia" not in out.lower()
assert "Rally_Takes_The_Train_Page" not in out and "Rally_Takes_The_Train.jpg" not in out
assert not re.search(r"\b(days|seats|runs|trains) left\b", vis, re.I), "stale count"
for u in re.findall(r'https://fareharbor\.com/[^"\s<]*', out):
    assert "asn-ref=rallytakesthetrain-usd" in u and "ref=rallytakesthetrain-usd" in u.replace("asn-ref=", ""), u[:120]
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', out):
    assert all(x in a for x in ('asn=fhdn', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')) and re.search(r'/items/\d+/', a), a[:120]
open(sys.argv[2], "w").write(out)
print("old", len(src), hashlib.sha256(src.encode()).hexdigest()[:12], "new", len(out), hashlib.sha256(out.encode()).hexdigest()[:12], "words", words)
