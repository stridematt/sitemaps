# Heart of Dixie Railroad Museum (Calera, AL) to the Colebrookdale standard, Dec 9 2026 (museum agent 2).
# This post had never been converted to the Arkansas & Missouri design (amx-page): it still had the old layout and the
# Rally flip book. So unlike the A&M and A&A builders (find and replace on an amx body), this one builds the amx body
# from the old one: every block the site scripts read (crumb, passport and share row, glance and contact panel, nearby
# list, claim box, crosslinks) is cut from the old body with a check that it occurs once, the A&M design system (fonts,
# amx-css, amx-js, amx-repair-css) is copied from the A&M post in this folder, and the words are new, from:
#   hodrrm.org: our-history, north-pole-express, christmas-at-the-station, calera-and-shelby-railroad,
#     cheers-to-christmas, ada-information, museum-policies (read with Firecrawl Dec 9 2026; curl gets a Cloudflare check)
#   FareHarbor heartofdixierailroadmuseum: item list, every item's calendar Dec 2026 to Dec 2027, book pages of
#     402798 (Christmas at the Station, $20 every age) and 332585 (North Pole Express: waitlist on every departure)
#   Encyclopedia of Alabama: Heart of Dixie Railroad Museum; Shelby Iron Works Park; Calera
# Every true fact of the old page is kept except where the museum's own history page now says otherwise (it bought
# 10 miles of roadbed, not 11; its first yard was the Frisco team track at Powell Avenue and 18th Street South).
# Usage: python3 <this> <old body.html> <out.html>
import hashlib, html as H, json, re, sys

SLUG = "heart-of-dixie-railroad-museum-calera-alabama"
src = open(sys.argv[1]).read()
AM = open(__file__.rsplit("/", 1)[0] + "/arkansas-and-missouri-railroad-springdale.html").read()
URL = "https://www.rallytakesthetrain.com/museums/" + SLUG
CHECKED = "December 9, 2026"
PUB = sys.argv[3] if len(sys.argv) > 3 else "2026-12-09T00:30:00-08:00"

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
see = one(src, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="see">', "</section>")
see_p = re.findall(r"<p>[\s\S]*?</p>", see)
assert len(see_p) == 2
# the A&M design system, as published on the A&M post
fonts = one(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
amx_css = one(AM, '<style id="amx-css">', "</style>")
amx_js = one(AM, '<script id="amx-js">', "</script>")
rep_css = one(AM, '<style id="amx-repair-css">', "</style>").replace("#rtt-mp-arkansas-and-missouri-railroad-springdale", "#rtt-mp-" + SLUG)
fraunces = '<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">'
assert fraunces in src

# the page's own copy of the alert, share and booking script: same code, this museum's names
js = amx_js
for a, b in [
    ('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
     'NAMES={"npe-2027":"North Pole Express 2027","cats-2027":"Christmas at the Station 2027","season-2027":"Calera & Shelby 2027 season","pumpkin":"Pumpkin Junction","easter":"Easter Eggspress","grownups":"Wine, bourbon and sunset trains"}'),
    ('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"',
     'var U="' + URL + '",T="Heart of Dixie Railroad Museum: Calera train rides, Christmas trains, cars and fares"'),
    ('museum:"arkansas-missouri"', 'museum:"heart-of-dixie"'),
    ('item_id:"arkansas-missouri"', 'item_id:"heart-of-dixie"'),
    ('city:"Springdale"', 'city:"Calera"'), ('b.set("city","Springdale")', 'b.set("city","Calera")'),
    ('state:"Arkansas"', 'state:"Alabama"'), ('b.set("state","Arkansas")', 'b.set("state","Alabama")'),
    ('b.set("gate_version","amx-1")', 'b.set("gate_version","amx-hod-1")'),
    ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","al-calera-npe")'),
    ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Heart of Dixie Railroad Museum")'),
    ('b.set("town","Springdale")', 'b.set("town","Calera")'),
    ('ride:"ar-springdale"', 'ride:"al-calera-npe"'),
    ('"The trips, cars and fares for the A&M train: "', '"The Calera train rides, Christmas trains and fares at the Heart of Dixie Railroad Museum: "'),
]:
    n = js.count(a); assert n >= 1, a[:60]; js = js.replace(a, b)
assert "arkansas" not in js.lower() and "springdale" not in js.lower()

FH = lambda pk: f"https://fareharbor.com/embeds/book/heartofdixierailroadmuseum/items/{pk}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
def fh(pk, key, label="See live pricing", cls="amx-btn amx-btn--go"):
    return f'<a class="{cls}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>'
def ext(url, label):
    return f'<a href="{url}" target="_blank" rel="noopener">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>'
IMG = lambda h, w=1200: f"https://cdn.filestackcontent.com/resize=width:{w}/output=format:jpg,quality:80/{h}"
NOTE = f'<p class="amx-note">Dates checked {CHECKED}. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
NPE_PAGE, CATS_PAGE = "/christmas-train-rides/alabama/north-pole-express-calera", "/christmas-train-rides/alabama/christmas-at-the-station-calera"

# ---------- top: crumb, meta, badges, lede, passport and share ----------
lede = '<p class="rtt-post__lede">The Heart of Dixie Railroad Museum is the official railroad museum of the State of Alabama, with two restored depots, a yard of locomotives and cars dating from 1890 to 2005, and vintage trains that still carry passengers over a rebuilt stretch of the old L&amp;N Mineral line.</p>'
assert lede.replace("&amp;", "&") in src.replace("&amp;", "&")
badges = '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad with a museum</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mu-tag--x">Free museum</span><span class="rtt-mu-tag rtt-mp-status">2026 season runs March 1 to December 20</span></p>'
top = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="AL">\n'
       + crumb + '<p class="rtt-post__meta"><span>Calera, Alabama &middot; Updated December 9, 2026 &middot; {MIN} min read</span></p>'
       + lede + badges + row + "</div>\n")

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
       '<li><a href="#christmas">Christmas at the Calera depot</a></li><li><a href="#story">From The General to a railroad of its own</a></li>'
       '<li><a href="#museum">Two depots and a yard of rolling stock</a></li><li><a href="#cars">Pick your car and fares</a></li>'
       '<li><a href="#trips">Riding the rest of the year</a></li><li><a href="#year">The Heart of Dixie year and ticket alerts</a></li>'
       '<li><a href="#kids">Which ride for which kid</a></li><li><a href="#before">Know before you go</a></li>'
       '<li><a href="#nearby">Nearby train museums</a></li><li><a href="#faq">Questions families ask</a></li></ol></nav>')

# ---------- Christmas ----------
xmas = f'''<section class="rtt-mp-sec amx amx-trips amx-xmas" id="christmas" aria-labelledby="hod-xmas-h" data-teaser="Santa boards at the North Pole lights by night; by day there is a steam ride down Candy Cane Lane. One is sold out, one still on sale."><h2 id="hod-xmas-h">Christmas at the Calera depot, through December 20</h2>
<p>The museum runs two Christmas trains from the same red and yellow depot, and in its own words they are as different as night and day. The North Pole Express is the evening one: about an hour and a half out to a lit North Pole, where Santa, Mrs. Claus and the elves come aboard to visit every child. Christmas at the Station is the daytime one, with Santa on the museum grounds and the little narrow gauge steam train running down Candy Cane Lane. When we checked, every 2026 North Pole Express departure was full with a waitlist, and Christmas at the Station was still on sale for its last two Saturdays.</p>
<ol class="amx-list" role="list"><li class="amx-trip amx-trip--xmas" id="ride-north-pole-express"><div class="amx-trip__n"><b>11</b><span>Dec</span></div><div class="amx-trip__b"><h3>North Pole Express</h3><p class="amx-trip__k">Fridays to Sundays through December 20, plus Thursday, December 17, at 5:00, 6:30 and 8:00 pm</p><p>On the way out a storyteller and singers perform live in the Entertainment car, piped through the whole train, and children watch the windows for the North Pole lights. Nobody gets off there: the Christmas couple and the elves board and visit each family for photos, the chefs bring a chocolate drink and a treat to everyone 2 and up, and every family goes home with a collectible ornament of one of the museum&rsquo;s historic cars. You buy a car, not a seat, so the car is the choice that matters; the <a href="#fares">fare table</a> below describes each one.</p><p class="amx-times">Departures left in 2026: December 11, 12, 13, 17, 18, 19 and 20, each at 5:00, 6:30 and 8:00 pm. Every one showed Waitlist on the railroad&rsquo;s booking calendar on December 9.</p><p class="amx-trip__fare"><b>$30 to $50</b> projected price per person (Coach $30, the Entertainment Coach $40, First Class $50; a table in the dining car is $250 for up to four). Every 2026 seat is sold, so select the button below to join the waitlist or check for returned seats.</p><div class="amx-trip__act">{fh(332585, "north-pole-express-2026", "Check for returned seats")}<button type="button" class="amx-btn" data-amx-alert="npe-2027">Alert me for 2027 tickets</button><a class="amx-link" href="{NPE_PAGE}">North Pole Express in Calera: our full guide</a></div></div></li><li class="amx-trip amx-trip--xmas" id="ride-christmas-at-the-station"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b"><h3>Christmas at the Station</h3><p class="amx-trip__k">Saturdays, December 12 and 19, at 10:00 am and 1:00 pm</p><p>The daytime version, and the one with steam. You ride the decorated Calera &amp; Shelby train for about 45 minutes, in an open-air car or a historic enclosed coach, with recorded carols. Then you visit Santa for a photo on the grounds and board the Shelby &amp; Southern, the museum&rsquo;s two-foot narrow gauge steam train, for a run down Candy Cane Lane. Craft and gift vendors and food trucks fill the grounds, and the vendors change each week, so plan on about two hours in all. Nothing is served on the train and there is no first class; cars and seats are unassigned, and caboose and locomotive cab tickets are sometimes available.</p><p class="amx-times">December 12 and 19 at 10:00 am and 1:00 pm. Boarding starts 15 minutes before, and any tickets left on the day are sold at the depot before boarding.</p><p class="amx-trip__fare"><b>$20</b> projected price, the same for adults, seniors and children 2 to 11. Select the button below to see live pricing.</p><div class="amx-trip__act">{fh(402798, "christmas-at-the-station")}<a class="amx-link" href="{CATS_PAGE}">Christmas at the Station in Calera: our full guide</a></div></div></li></ol>
<figure class="amx-ph"><img src="{IMG("NrQZANEST3WAXFxozR2U")}" width="1200" height="632" alt="Santa and Mrs. Claus greeting a boy in striped Christmas pajamas inside a decorated coach, with an elf clapping and families watching from their seats" loading="lazy" decoding="async"><figcaption>Santa and Mrs. Claus come down the aisle on the North Pole Express. <span>Photo: Heart of Dixie Railroad Museum</span></figcaption></figure>
<h3 class="amx-h3">Still hoping for a Christmas train this year</h3>
<ul class="amx-dos" role="list"><li><b>Christmas at the Station, right here.</b> The daytime train was still on sale for December 12 and 19 when we checked. <a class="amx-link" href="{CATS_PAGE}">Christmas at the Station in Calera: dates and tickets</a></li><li><b>North Pole Limited in Chattanooga, about 160 miles northeast.</b> The Tennessee Valley Railroad Museum&rsquo;s train still had seats on a few departures from December 21 to 23 when we checked. <a class="amx-link" href="/christmas-train-rides/tennessee/north-pole-limited-chattanooga">North Pole Limited in Chattanooga: dates and tickets</a></li><li><b>Santa Train in Huntsville, about 110 miles north.</b> The North Alabama Railroad Museum&rsquo;s Santa Train runs through December 12. <a class="amx-link" href="/christmas-train-rides/alabama/santa-train-huntsville">Santa Train in Huntsville: dates and tickets</a></li><li><b>Next year in Calera.</b> North Pole Express tickets go on sale in July. <button type="button" class="amx-btn" data-amx-alert="npe-2027">Tell me when they open</button></li><li><b>A night out for grown-ups.</b> Cheers to Christmas, on Thursday, December 10, rides decorated First Class cars to the Ozan Winery &amp; Distillery platform for wine, an international holiday food box and an Irish coffee send-off. It is booked on the museum&rsquo;s own site, not FareHarbor, and its sales are final. {ext("https://www.hodrrm.org/cheers-to-christmas", "Cheers to Christmas on the museum&rsquo;s site")}</li></ul>
{NOTE}</section>'''

# ---------- History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="hod-story-h" data-teaser="Thirty rail fans met in 1962 after The General came to Birmingham; their club now runs its own railroad on an 1891 mineral line."><h2 id="hod-story-h">From The General&rsquo;s visit to a railroad of its own</h2>
<p>In November 1962 the Louisville &amp; Nashville brought The General, the Civil War locomotive it had restored to run again, through Birmingham on a tour of its system. The visit pulled the city&rsquo;s rail fans together, and that month thirty of them met in the Transportation Building on 1st Avenue North to start a Birmingham chapter of the NRHS, the national railroad history society. They called it the Heart of Dixie Railroad Club, and the museum still counts itself an active chapter. Elliot Eggleston was the first president, Don Christie vice president and Charlie Hudson secretary and treasurer. Early meetings moved between the Alabama Power Company auditorium, the Transportation Building and Handley Memorial Presbyterian Church, whose pastor, John Kingsley Morgan, was the father of David P. Morgan, the editor of <i>Trains</i> magazine from 1953 to 1987.</p>
<p>The club started collecting at once. Its first piece was wooden caboose No. 5368, given by the Seaboard Air Line Railway, and its first steam engine was 2-8-0 No. 38 from the Woodward Iron Company. Railroads and companies that had owned rail equipment, Alabama Power and Monsanto among them, donated most of what followed. For a yard, the Frisco leased the club an unused team track behind its freight house at Powell Avenue and 18th Street South for $7.50 a month; the spot is now Birmingham&rsquo;s Railroad Park. Restored cars from the collection rode behind mainline steam such as Southern 4501 and 630 and Norfolk &amp; Western 1218 and 611, and steam excursions across Alabama paid for most of the restoration work.</p>
<h3 class="amx-h3">An old mineral line out of Calera</h3>
<p>Downtown was a hard place to keep old cars. Fires and vandalism destroyed several pieces in the early 1980s, and some damaged cars are still waiting their turn in the restoration line, so the club looked for land it could own. It chose Calera, a railroad town before it had its name: the Alabama and Tennessee River Railroad came through in 1854 and 1855, the town shipped lime all over the country, and in 1869 it took the name Calera, Spanish for lime. The club incorporated as the Heart of Dixie Railroad Museum and bought ten miles of roadbed of the former Alabama Mineral Railroad, an L&amp;N line built in 1891 to gather the raw materials for Birmingham&rsquo;s ironworks. The line had been abandoned when a hydroelectric project on the Coosa River meant its river bridge had to come out, and its rails were pulled up: when the museum bought it, one mile of track was left, from Calera to Highway 301. Volunteers have since laid about five more, out to Springs Junction at Shelby County Highway 86, and that is the line the Calera &amp; Shelby Railroad runs today.</p>
<p>The roadbed heads toward Shelby, about ten miles east, home of the Shelby Iron Works. Founded by Horace Ware in the 1840s, it was Alabama&rsquo;s first permanent ironworks and at one time the largest charcoal iron furnace in the country, known as the Queen of American Charcoal Iron. In the Civil War it rolled iron plate for Confederate ironclads, the CSS <i>Tennessee</i> among them, until a detachment of Union cavalry on Wilson&rsquo;s Raid wrecked its machinery on March 31, 1865. Rebuilt after the war, it made iron for railroad car wheels and ran until 1923; its furnace ruins are now Shelby Iron Works Park.</p>
<figure class="amx-ph"><img src="{IMG("a3c62OkETJyZxbvYgzTo")}" width="1200" height="800" alt="The yellow number 1062 painted on the black end door of a vintage coach, with passengers in rows of seats down the aisle behind it" loading="lazy" decoding="async"><figcaption>Frisco coach No. 1062, built in 1910, the oldest car on the train. <span>Photo: Heart of Dixie Railroad Museum</span></figcaption></figure>
<h3 class="amx-h3">Two depots, a library and a little steam railroad</h3>
<p>The museum moved in two historic depots. The Wilton depot, which once served the Southern Railroad in the small town of Wilton and came to Calera in 1984, is now the Calera Depot, with the ticket window and the exhibits. The Woodlawn freight depot, built in 1904 in that Birmingham neighborhood, holds the Boone Library: some 1,400 books and 1,100 DVDs, videos and CDs, with photographs, slides, maps, track diagrams, timetables, rule books and manuals, and a shelf of train books for beginning readers. A shop building, yard tracks and a visitor center with the offices, gift shop and restrooms followed. In 2002 the museum opened a second, much smaller railroad, the two-foot gauge Shelby &amp; Southern, using the former park train of the Birmingham Zoo: members built a station and maintenance shed, sandblasted and repainted the cars, and sent the propane-fired Crown Metal Products 4-4-0 to the Tweetsie Railroad for refurbishment. It loops half a mile through the woods.</p>
<p>The restorations have come one car at a time. The Chicago &amp; North Western bilevel gallery coach was painted and restored in 2011 and the Long Island commuter coach in 2013, and both now carry passengers. The State of Alabama counts this as its official railroad museum, open since 1962. The trains are run entirely by volunteers, the club still governs the museum and meets monthly, and admission is free, so donations, gift shop sales and train tickets keep the collection moving. The museum puts its mission simply: keep the sights, sounds and artifacts of railroading alive for the next generation.</p></section>'''

only = '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">Alabama&#x27;s official railroad museum</h2><p>The State of Alabama has named this its official railroad museum, and its yard holds both a fireless steam switcher and Cold War missile train cars. It also runs its own standard gauge railroad over track that volunteers have relaid on a line first built in 1891.</p></aside>'
assert only.split("</h2>")[1] in src

museum = f'''<section class="rtt-mp-sec amx" id="museum" aria-labelledby="hod-see-h" data-teaser="A century-old depot full of lanterns and dining car china, a signal garden, and more than forty pieces of rolling stock outside."><h2 id="hod-see-h">Two depots, a signal garden and a yard full of rolling stock</h2>
{see_p[0]}{see_p[1]}<p>The museum asks families not to flatten coins on its tracks, a popular habit that is dangerous around trains, and keeps a penny press in the gift shop instead.</p></section><aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Heart of Dixie Railroad Museum">{dm}</aside>'''

# ---------- Cars and fares ----------
cars = f'''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="hod-cars-h" data-teaser="The North Pole Express sells seats by car, from a 1910 Frisco coach with no heat to a Burlington diner with booths."><h2 id="hod-cars-h">Pick your car on the North Pole Express</h2>
<p>Every car gets the same story, carols, Santa visit and ornament. What changes is the car itself and what the chefs bring at the North Pole. Seats inside each car are not assigned: each car has its own boarding tent, boarding starts about 15 minutes before the train leaves, and the front of your tent&rsquo;s line gets the first pick. Nobody can move between cars, and seats are not held for late arrivals.</p>
<dl class="amx-roster"><div><dt><b>Frisco, No. 1062</b><span>Coach, built 1910</span></dt><dd>The oldest car on the train, decorated for an old-fashioned Christmas. It is not climate controlled, and its side-by-side pairs of seats all face one way.</dd></div><div><dt><b>Long Island, No. 2972</b><span>Coach</span></dt><dd>The crew calls it the party car: seats face each other in groups of four to six, with room between them for small children to dance with the elves. It has the train&rsquo;s only wheelchair space, boarded with a hydraulic lift.</dd></div><div><dt><b>Chicago &amp; North Western gallery coach, No. 59</b><span>Coach and Entertainment Coach</span></dt><dd>Split in two. The A end is the Entertainment Coach, where the storyteller and singers perform live; the B end is plain coach. Seats can face each other in fours.</dd></div><div><dt><b>Silver Maple, No. 4741, and Santa Fe, No. 2823</b><span>First Class</span></dt><dd>Hot chocolate in a souvenir mug, a choice of Mrs. Claus&rsquo;s bakery treats and a glow stick for each child. Seats can face each other in fours.</dd></div><div><dt><b>Silver Cuisine, CB&amp;Q dining car No. 198</b><span>Premium table car</span></dt><dd>New in 2026: booths sold by the table for two to four, with table-top activities for ages 5 and up and drinks in a souvenir tumbler. No babies or children on laps in this car.</dd></div></dl>
<h3 class="amx-h3" id="fares">What each ride costs</h3>
<div class="amx-tbl hod-fares" tabindex="0" role="region" aria-label="Heart of Dixie train fares, 2026"><table><caption class="rtt-sr">Heart of Dixie Railroad Museum fares, 2026 season</caption><thead><tr><th scope="col">Ride and car</th><th scope="col">Fare</th><th scope="col">What comes with it</th></tr></thead><tbody>
<tr><th scope="row">North Pole Express, Coach (Frisco, Long Island, C&amp;NW-B)</th><td>$30 each, ages 2 and up</td><td>Chocolate milk and a chocolate chip cookie</td></tr>
<tr><th scope="row">North Pole Express, Entertainment Coach (C&amp;NW-A)</th><td>$40 each, ages 2 and up</td><td>The live show in your car, chocolate milk and a cookie</td></tr>
<tr><th scope="row">North Pole Express, First Class (Silver Maple, Santa Fe)</th><td>$50 each, ages 2 and up</td><td>Hot chocolate in a souvenir mug, a bakery treat, a glow stick per child</td></tr>
<tr><th scope="row">North Pole Express, Premium Table Car (Silver Cuisine)</th><td>$250 a table, up to four</td><td>Coffee, hot chocolate or chocolate milk, a cookie or bakery treat, table-top activities</td></tr>
<tr><th scope="row">Christmas at the Station</th><td>$20 each, adults, seniors and children 2 to 11</td><td>The train ride, a Santa photo, the narrow gauge steam ride and the vendors</td></tr>
<tr><th scope="row">Calera &amp; Shelby Train Ride</th><td>Shown with the 2027 dates</td><td>About 75 minutes in open-air or enclosed vintage coaches</td></tr>
</tbody></table></div>
<p>On the North Pole Express, babies under 24 months ride free on a lap and are added to your order at Will Call. Every family gets this year&rsquo;s ornament whatever car it rides.</p>
<p class="amx-note">Fares from the museum&rsquo;s North Pole Express page and its FareHarbor listing, checked {CHECKED}. They are projected prices: the booking page has the live ones.</p></section>'''

# ---------- The rest of the year ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="hod-trips-h" data-teaser="Saturday rides through the Shelby County woods from March to September, plus pumpkin, Easter and steam days for small children."><h2 id="hod-trips-h">Riding the rest of the year</h2>
<p>Outside Christmas, the railroad runs a regular Saturday train from March to September and a themed train most other weekends. The 2027 dates were not on the booking calendar yet when we checked, so each ride below has an alert first and its booking calendar second.</p>
<ol class="amx-list" role="list">
<li class="amx-trip" id="ride-calera-shelby"><div class="amx-trip__n"><b>75</b><span>minutes</span></div><div class="amx-trip__b"><h3>Calera &amp; Shelby Train Ride</h3><p class="amx-trip__k">Saturdays, March to September, at 10:00 am and 1:00 pm, except on special event days</p><p>The everyday ride: about a 12-mile round trip through the woods of Shelby County, out to Springs Junction and back, behind a first generation diesel-electric locomotive. You ride restored open-air cars or vintage enclosed coaches, some more than a century old. Boarding starts 15 minutes before departure, cars and seats are unassigned, and caboose and locomotive cab tickets are sometimes available. On most Saturdays the little Shelby &amp; Southern steam train runs too, for an extra ticket paid on site.</p><p class="amx-trip__fare">Fares show on the booking page with the dates. The 2027 season is not on sale yet; select the button below to hear when it is.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="season-2027">Alert me for the 2027 season</button>{fh(332379, "calera-shelby", "Calera &amp; Shelby booking calendar", "amx-link")}</div></div></li>
<li class="amx-trip" id="ride-pumpkin-junction"><div class="amx-trip__n"><b>Oct</b><span>weekends</span></div><div class="amx-trip__b"><h3>Pumpkin Junction</h3><p class="amx-trip__k">October weekends; in 2026 it ran from October 3 to 18</p><p>The train carries families to a pumpkin patch with outdoor games, a hayride and food vendors, about 75 minutes in all. The Fall Foliage Special is a separate autumn ride for leaf season.</p><p class="amx-trip__fare">Fares show on the booking page with the dates; the 2027 dates are not posted yet.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="pumpkin">Alert me for Pumpkin Junction</button>{fh(332470, "pumpkin-junction", "Pumpkin Junction booking calendar", "amx-link")}</div></div></li>
<li class="amx-trip" id="ride-easter-eggspress"><div class="amx-trip__n"><b>Spring</b><span>Easter</span></div><div class="amx-trip__b"><h3>Easter Eggspress</h3><p class="amx-trip__k">Around Easter, about 75 minutes</p><p>A golden egg hunt, crafts and photos with Peter Cottontail, built around small children; the museum describes it as a good Easter option for children with sensory needs.</p><p class="amx-trip__fare">Fares show on the booking page with the dates; the 2027 dates are not posted yet.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="easter">Alert me for the Easter Eggspress</button>{fh(332394, "easter-eggspress", "Easter Eggspress booking calendar", "amx-link")}</div></div></li>
</ol>
<figure class="amx-ph"><img src="{IMG("FkLrivmDT2OrUpPuB4ng")}" width="1200" height="682" alt="A black Calera and Shelby diesel locomotive with yellow stripes pulling red coaches over a low trestle through autumn woods" loading="lazy" decoding="async"><figcaption>The Calera &amp; Shelby in the fall woods. <span>Photo: Heart of Dixie Railroad Museum</span></figcaption></figure>
<p>For groups, the museum books Thursday charter rides for schools, churches and companies on restored coaches during the operating season, and it holds birthday parties in a restored dining car next to the visitor center. Both are arranged through the main office at (205) 668-3435.</p>
{NOTE}</section>'''

year = '''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="hod-year-h" data-teaser="From Opening Day in March to the last Christmas train on December 20, with wine, bourbon and superhero trains in between."><h2 id="hod-year-h">The Heart of Dixie year</h2>
<p>The season runs from March 1 to December 20 (the 2026 dates), and the museum fills it with themed trains. Each goes on sale on its own, a season at a time.</p>
<ul class="amx-cal" role="list"><li><b>Opening</b><span>Opening Day in early March, with free activities</span></li><li><b>Spring</b><span>Easter Eggspress, Mother&rsquo;s Day Special, Rail Safety Day</span></li><li><b>Summer</b><span>Father&rsquo;s Day Express, Stars &amp; Stripes Special for Independence Day, Wild West Day, Superhero Express</span></li><li><b>Fall</b><span>Grandparents Day Special, Pumpkin Junction in October, Fall Foliage Special</span></li><li><b>Christmas</b><span>North Pole Express, Christmas at the Station, Cheers to Christmas</span></li><li><b>Grown-ups</b><span>Sweetheart Special, Ozan Wine Trains, Bourbon and Brisket, Summer Sunset Special</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="hod-alert-h"><h3 id="hod-alert-h">Hear first when 2027 tickets open</h3><p>The North Pole Express sold out this year. The museum&rsquo;s rule is that general tickets go on sale the fourth Monday of July at 9:00 am Central (July 26 in 2027), with a limited number for groups of 20 or more two weeks earlier. Tick what your family would ride and we will send one short email when those dates open.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="npe-2027" checked><span>North Pole Express 2027</span></label><label><input type="checkbox" name="s" value="cats-2027"><span>Christmas at the Station 2027</span></label><label><input type="checkbox" name="s" value="season-2027"><span>Calera &amp; Shelby 2027 season</span></label><label><input type="checkbox" name="s" value="pumpkin"><span>Pumpkin Junction</span></label><label><input type="checkbox" name="s" value="easter"><span>Easter Eggspress</span></label><label><input type="checkbox" name="s" value="grownups"><span>Wine, bourbon and sunset trains</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a guide for train families, not by the museum. One click takes you off the list. <a href="/privacy">How we handle your email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="hod-kids-h" data-teaser="Wooden stairs up into a 1924 steam engine's cab, crossing signals that work, and a Christmas train in daylight for early bedtimes."><h2 id="hod-kids-h">Which ride for which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 5</b><span>Christmas at the Station in daylight, or the 75-minute Saturday ride. On the North Pole Express, babies under 2 ride free on a lap, though not in the table car.</span></li><li><b>5 to 9</b><span>The North Pole Express in the Entertainment Coach, to watch the storyteller and singers up close, or the table car, whose activities are planned for ages 5 and up.</span></li><li><b>Engine fans</b><span>Ask for caboose or locomotive cab tickets on Saturday and Christmas at the Station trains; the museum sometimes sells a few.</span></li></ul>
<p>Train tickets let families choose how to ride: a vintage coach, an open-air car, the caboose, or in some cases the locomotive cab itself. Back on the ground, children can climb the wooden stairs into the 1924 Baldwin&rsquo;s cab and watch the crossing signals in the signal garden. The yard is outdoors, so plan for Alabama sun in summer. The museum builds much of its calendar around kids: the Easter Eggspress adds a golden egg hunt, crafts and a visit from Peter Cottontail, and on the North Pole Express, Santa and Mrs. Claus come through every car for photos and passengers ages 2 and up get a treat.</p></section>'''

# glance panel: the old one with today's facts; the contact block as it was
glance = ('<div class="rtt-mp-panel amx-glance"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Heart of Dixie Railroad Museum at a glance</p><dl>'
    '<dt>Hours</dt><dd>Depot, exhibits and gift shop: Saturdays 9 am to 3 pm in season (March 1 to December 20 in 2026); Tuesday to Friday by appointment. Main office: Tuesday to Friday 9 am to 2 pm, Saturdays 9 am to 3:30 pm</dd>'
    '<dt>Admission</dt><dd>Museum admission is free; donations welcome. Train rides need a ticket.</dd>'
    '<dt>Train rides</dt><dd>Calera &amp; Shelby Railroad, Saturdays March to September except event days, 10:00 am and 1:00 pm, about 75 minutes; themed trains through December 20</dd>'
    '<dt>Seasonal events</dt><dd>Opening Day, Sweetheart Special, Ozan Wine Trains, Easter Eggspress, Mother&#x27;s Day Special, Rail Safety Day, Father&#x27;s Day Express, Bourbon and Brisket, Stars &amp; Stripes Special, Wild West Day, Superhero Express, Summer Sunset Special, Grandparents Day Special, Pumpkin Junction, Fall Foliage Special, North Pole Express, Christmas at the Station, Cheers to Christmas</dd>'
    '<dt>Plan for</dt><dd>Arrive about an hour before your train; allow for the 75-minute ride plus time in the depot and yard</dd>'
    '<dt>Best for</dt><dd>Families wanting a real train ride near Birmingham</dd>'
    '<dt>Accessibility</dt><dd>Paved parking, level sidewalks and ramps into both depots; a Mobilift boards riders with limited mobility into the Long Island coach or open-air car 1121. Tell the ticket agent when you pick up tickets.</dd>'
    f'</dl><p class="rtt-mp-checked">Hours and prices as the museum posts them, checked {CHECKED}. Confirm before you go.</p>{old_hl}</div>{contact}</div>')

before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="hod-before-h" data-teaser="Every train boards at the Calera depot; there are no restrooms on board, and the North Pole Express sells tickets online only."><h2 id="hod-before-h">Know before you go</h2>
<div class="amx-depots"><div><h3>Calera Depot</h3><p>1919 9th Street, Calera, AL 35040, about 35 miles south of Birmingham and a mile off I-65. Every train boards here. Park in the paved lot and pick up tickets at the window of the red and yellow depot; North Pole Express boarding passes are at Will Call inside.</p><a class="amx-link" href="https://www.google.com/maps/search/?api=1&amp;query=Heart%20of%20Dixie%20Railroad%20Museum%2C%201919%209th%20Street%2C%20Calera%2C%20AL%2035040" target="_blank" rel="noopener">Directions<span class="rtt-sr"> (opens in a new tab)</span></a></div></div>
<ul class="amx-dos" role="list"><li><b>Get there an hour early</b> for any train: tickets, the outdoor displays, the depot museum and the restrooms at the gift shop. There are no working restrooms on the vintage cars.</li><li><b>Food stays on the ground.</b> Snacks and drinks are sold in the gift shop and you are welcome to picnic at the tables on the grounds, but finish before boarding. On the North Pole Express no outside food or drink comes aboard; vendors on the grounds sell dinner, snacks and warm drinks.</li><li><b>Know the ticket rules.</b> Saturday ride tickets are not refundable, but the ticket team will move them to another date in the same season if you email tickets@hodrrm.org or call. North Pole Express tickets can be returned or exchanged up to 48 hours before departure only if you added the 10% Purchase Protection when buying. Christmas at the Station tickets are not refundable but can be exchanged if seats remain, and special event sales such as the wine trains are final.</li><li><b>Watch the sky.</b> The museum closes when lightning is close and reopens 30 minutes after the last strike. If your train is cancelled and not run later that day, you can ask for a full refund.</li><li><b>Need a wheelchair space?</b> The Mobilift boards riders into the Long Island coach No. 2972 or open-air car No. 1121; reserve those spaces when you buy, and on the North Pole Express add the wheelchair space ticket to at least one companion&rsquo;s seat in the Long Island coach. Inside the depot a few steps lead down to the freight room displays.</li><li><b>Leave these at home:</b> alcohol, tobacco and firearms are not allowed on the grounds.</li><li><b>Want to research?</b> The Boone Library is open by appointment through the main office.</li></ul>{glance}</section>'''

nearby = ('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby" data-teaser="The North Alabama Railroad Museum in Huntsville is the closest pairing for a weekend of train rides, about two hours north."><h2 id="nearby">More rail history within a long day&#x27;s drive</h2>'
          '<p>North of Calera, the <a href="/museums/historic-decatur-union-depot-alabama">Decatur Historic Railroad Depot</a> is about 105 miles away, and the <a href="/museums/historic-huntsville-depot-alabama">Historic Huntsville Depot</a> is about 113 miles. The <a href="/museums/north-alabama-railroad-museum-huntsville">North Alabama Railroad Museum</a>, roughly 117 miles away, makes a good pairing for a weekend of rides. See <a href="/museums/train-museums-alabama">every train museum in Alabama</a> to plan a longer trip.</p>'
          + near + more_btn + "</section>")
assert nearby.split("<p>")[1].split("</p>")[0] in src

share = f'''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="{IMG("gY2zZZK9RrO4ImGIlhP8", 800)}" alt="" width="800" height="455" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Planning this with someone?</h2><p>Send them the Christmas trains, the cars and the fares in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button><a class="amx-chip" data-amx-share="sms" data-ke-skip data-no-rbo href="#">Text</a><a class="amx-chip" data-amx-share="whatsapp" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">WhatsApp</a><a class="amx-chip" data-amx-share="facebook" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Facebook</a><a class="amx-chip" data-amx-share="pinterest" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Pinterest</a><a class="amx-chip" data-amx-share="email" data-ke-skip data-no-rbo href="#">Email</a><a class="amx-chip" data-amx-share="x" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">X</a><a class="amx-chip" data-amx-share="threads" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Threads</a><a class="amx-chip" data-amx-share="bluesky" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Bluesky</a><a class="amx-chip" data-amx-share="reddit" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Reddit</a></div></div></aside>'''

# ---------- tail: sources, FAQ, structured data ----------
srcs = [("https://www.hodrrm.org/", "Heart of Dixie Railroad Museum official website"),
        ("https://www.hodrrm.org/our-history", "Heart of Dixie Railroad Museum: Our History"),
        ("https://www.hodrrm.org/north-pole-express", "Heart of Dixie Railroad Museum: North Pole Express"),
        ("https://www.hodrrm.org/christmas-at-the-station", "Heart of Dixie Railroad Museum: Christmas at the Station"),
        ("https://www.hodrrm.org/calera-and-shelby-railroad", "Heart of Dixie Railroad Museum: Calera &amp; Shelby Train Ride"),
        ("https://www.hodrrm.org/ada-information", "Heart of Dixie Railroad Museum: ADA Information"),
        ("https://www.hodrrm.org/museum-policies", "Heart of Dixie Railroad Museum: Museum Policies"),
        ("https://encyclopediaofalabama.org/article/heart-of-dixie-railroad-museum/", "Encyclopedia of Alabama: Heart of Dixie Railroad Museum"),
        ("https://encyclopediaofalabama.org/article/shelby-iron-works-park/", "Encyclopedia of Alabama: Shelby Iron Works Park"),
        ("https://encyclopediaofalabama.org/article/calera/", "Encyclopedia of Alabama: Calera"),
        ("https://www.facebook.com/hodrrm", "Heart of Dixie Railroad Museum on Facebook"),
        ("https://www.instagram.com/hodrrm", "Heart of Dixie Railroad Museum on Instagram"),
        ("https://www.youtube.com/user/hodrrm", "Heart of Dixie Railroad Museum on YouTube"),
        ("https://twitter.com/hodrrm", "Heart of Dixie Railroad Museum on X"),
        ("https://en.wikipedia.org/wiki/Heart_of_Dixie_Railroad_Museum", "Heart of Dixie Railroad Museum on Wikipedia")]
sources = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
           + "".join(f"<li>{ext(u, t)}</li>" for u, t in srcs)
           + f'<li><a href="https://fareharbor.com/embeds/book/heartofdixierailroadmuseum/items/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>The museum&rsquo;s FareHarbor ticket pages<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
           + f'</ul><p>Trips, cars, fares, dates and policies from the museum&rsquo;s own pages and its FareHarbor listing, checked {CHECKED}; history from the museum&rsquo;s history page and the Encyclopedia of Alabama.</p></details>')

FAQ = [
 ("Where is the Heart of Dixie Railroad Museum?",
  "The Heart of Dixie Railroad Museum is at 1919 9th Street in Calera, Alabama 35040, in Shelby County, about 35 miles south of Birmingham and a mile off I-65. The mailing address is P.O. Box 727, Calera, AL 35040, but use the 9th Street address for directions. Every train boards at the red and yellow Calera Depot there."),
 ("What are the Heart of Dixie Railroad Museum hours?",
  "As of December 2026, the depot, ticket office, exhibits and gift shop are open Saturdays from 9 am to 3 pm, with Tuesday to Friday visits by appointment only. The main office is open Tuesday to Friday 9 am to 2 pm and Saturdays 9 am to 3:30 pm. The 2026 operating season runs from March 1 through December 20."),
 ("Is the Heart of Dixie Railroad Museum free?",
  "Yes. The museum says admission to the museum itself is free, and donations are welcome. You only need a ticket if you want to ride a train during the operating season. That makes it an easy stop to look at the depot exhibits, the signal garden and the outdoor collection even if you are not riding."),
 ("How much are Heart of Dixie Railroad Museum train tickets?",
  'For the 2026 North Pole Express, Coach is $30, the Entertainment Coach $40 and First Class $50 for everyone 2 and up, and a dining car table for up to four is $250. Christmas at the Station is $20 for adults, seniors and children 2 to 11. Saturday Calera &amp; Shelby fares show on the booking page with the 2027 dates. Every ride is in the <a href="#fares">fare table</a>.'),
 ("How do I buy Heart of Dixie Railroad Museum train tickets?",
  "Tickets are sold online through the museum&rsquo;s FareHarbor booking pages, linked from hodrrm.org and from the buttons on this page. For questions, the ticket line is (205) 668-3435 and the ticket email is tickets@hodrrm.org. North Pole Express tickets are sold online only; for Saturday rides and Christmas at the Station, any tickets left on the day are sold at the depot before boarding."),
 ("What is the Heart of Dixie Railroad Museum train ride like?",
  "The regular ride is the Calera &amp; Shelby Railroad, about 75 minutes and 12 miles round trip through the woods on restored open-air and enclosed vintage coaches pulled by a first generation diesel-electric locomotive. It runs on part of the former L&amp;N Alabama Mineral Railroad, built in 1891. The museum lists it on Saturdays from March to September at 10:00 am and 1:00 pm, except during scheduled events."),
 ("Does the Heart of Dixie Railroad Museum run a Polar Express train?",
  f'No, its Christmas train is called the North Pole Express. Families ride by evening to a lit North Pole, hear a Christmas story, sing carols, and get a visit from Santa, Mrs. Claus and the elves on board. If you were searching for a Polar Express style ride near Birmingham, this is the museum&rsquo;s version; our <a href="{NPE_PAGE}">North Pole Express in Calera</a> guide has the dates and cars.'),
 ("When does the Heart of Dixie North Pole Express run?",
  f'In 2026 it runs Fridays, Saturdays and Sundays from November 13 through December 20, plus Thursday, December 17, with departures at 5:00, 6:30 and 8:00 pm. The whole experience lasts about an hour and a half. Every remaining 2026 departure was full with a waitlist when we checked on December 9; see <a href="{NPE_PAGE}">North Pole Express in Calera</a> for returned seats and next year.'),
 ("When do North Pole Express tickets go on sale?",
  "In July. The museum puts a limited number of tickets for groups of 20 or more on sale on the second Monday of July at 9:00 am Central, and general tickets on the fourth Monday of July at 9:00 am Central. By that rule, 2027 general tickets open on Monday, July 26, 2027."),
 ("What is included with a North Pole Express ticket at Heart of Dixie?",
  "Every child gets a photo visit from Santa and Mrs. Claus on board, and every family receives a collectible ornament of one of the museum&rsquo;s historic cars. Coach riders ages 2 and up get chocolate milk and a chocolate chip cookie. First Class adds hot chocolate in a souvenir mug, a larger bakery treat and a glow stick for each child, and the Premium table car offers a choice of drinks and treats with table-top activities."),
 ("Are there other Christmas events at the Heart of Dixie Railroad Museum?",
  f'Yes. <a href="{CATS_PAGE}">Christmas at the Station</a> is the daytime holiday train for families who would rather not ride at night, with Santa on the grounds and a narrow gauge steam ride down Candy Cane Lane; in 2026 it runs December 5, 12 and 19 at 10:00 am and 1:00 pm. For grown-ups, Cheers to Christmas on December 10 rides to the Ozan Winery &amp; Distillery.'),
 ("Can I have a birthday party at the Heart of Dixie Railroad Museum?",
  "Yes. The museum says it loves hosting birthday parties and offers several ways to celebrate, and parties are held in a restored dining car next to the visitor center. Options and pricing are on the Birthday Parties page of hodrrm.org, or call the main office at (205) 668-3435 or email info@hodrrm.org to check dates."),
 ("Can kids go inside the locomotives at the Heart of Dixie Railroad Museum?",
  "Partly. The cab of the 1924 Woodward Iron Baldwin 2-8-0 steam locomotive is open to visitors and has wooden stairs for climbing up. On train days, tickets can include riding in a caboose, an open-air car or the locomotive cab. Other pieces in the yard are under restoration or on static display and are not open."),
 ("Where can I see photos of the Heart of Dixie Railroad Museum?",
  "The museum posts photos and event updates on its Facebook page (facebook.com/hodrrm) and Instagram (instagram.com/hodrrm), and it has a YouTube channel and a Pinterest page under the same name. The collection pages on hodrrm.org also show the steam locomotives, diesels, passenger cars, freight cars and both depots."),
 ("Where can I read reviews of the Heart of Dixie Railroad Museum?",
  "The museum has a listing on Tripadvisor where visitors leave reviews, and comments on its Facebook page are another good read before a holiday trip. The state tourism site, alabama.travel, also lists the museum. Reviews are a helpful check on details like where to park and which car type suits your group."),
 ("How do I contact the Heart of Dixie Railroad Museum?",
  "For a quick directory: the main office and ticket line are both (205) 668-3435, the fax is (205) 668-9900, the general email is info@hodrrm.org and the ticket email is tickets@hodrrm.org. Mail goes to P.O. Box 727, Calera, AL 35040. The museum also answers questions through Facebook, Instagram and X."),
 ("Does the Heart of Dixie Railroad Museum offer group charters and field trips?",
  "Yes. The museum books Thursday charter rides for schools, churches and corporate groups on restored coaches over the Calera &amp; Shelby Railroad during its operating season. Pricing, scheduling and availability are on its Charters &amp; Field Trips page, and calling (205) 668-3435 is a reliable backup."),
 ("What is Pumpkin Junction at the Heart of Dixie Railroad Museum?",
  "Pumpkin Junction is the museum&rsquo;s October event: families ride the train to a pumpkin patch that also has outdoor games, food vendors and a hayride. In 2026 it ran on October weekends from the 3rd to the 18th. The Fall Foliage Special is a separate autumn ride for leaf season. Our ticket alert will tell you when the 2027 dates open."),
 ("How did the Heart of Dixie Railroad Museum get started?",
  "It began in November 1962, after the L&amp;N toured the Civil War locomotive The General through Birmingham and thirty rail fans met to form the Heart of Dixie Railroad Club, an NRHS chapter. After fires and vandalism downtown, the club moved to Calera in the early 1980s and bought ten miles of old L&amp;N Alabama Mineral Railroad roadbed, where volunteers have been relaying track ever since. It is now the official railroad museum of the State of Alabama."),
 ("What is in the Heart of Dixie Railroad Museum collection?",
  "The collection spans 1890 to 2005 and includes more than forty pieces of rolling stock: steam locomotives from Baldwin, Alco, Lima and Davenport, diesels from EMD, Alco, Baldwin and Fairbanks-Morse, a dome car, a diner, railway post office cars and a sleeper. It also has cranes, handcars, a velocipede and Air Force Peacekeeper missile train cars."),
 ("Is the Heart of Dixie Railroad Museum accessible for wheelchairs and strollers?",
  "Mostly. The campus has a paved parking lot, level sidewalks and ramps into the Calera Depot and the Boone Library, and the gift shop and restrooms are fully accessible; inside the depot a few steps lead to the freight room. A Mobilift boards riders with limited mobility into the Long Island coach No. 2972 or open-air car No. 1121, and those spaces can be reserved when you buy. Call (205) 668-3435 with questions."),
 ("How can I volunteer at or donate to the Heart of Dixie Railroad Museum?",
  "The museum has volunteer and donation pages on hodrrm.org. Volunteers run every train and help with track work and restoration, and since museum admission is free, donations go a long way toward keeping the collection in good shape. Call (205) 668-3435 or email info@hodrrm.org to learn where help is needed most."),
]
faq_html = (f'<h2 id="faq">Heart of Dixie Railroad Museum: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">'
            + "".join(f'<details id="faq-{i}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ, 1)) + "</div>")
back = '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-alabama">Back to train museums in Alabama</a></nav>'

# ---------- structured data ----------
plain = lambda x: re.sub(r"\s+", " ", H.unescape(re.sub(r"<[^>]+>", "", x))).strip()
NIGHT = "https://cdn.filestackcontent.com/resize=width:1600/output=format:jpg,quality:80/gY2zZZK9RrO4ImGIlhP8"
img = {"@type": "ImageObject", "url": NIGHT, "width": 1600, "height": 909,
       "caption": "The Calera & Shelby locomotive strung with Christmas lights and a wreath, pulling lit coaches past snow at dusk",
       "creditText": "Heart of Dixie Railroad Museum"}
DESC = "Heart of Dixie Railroad Museum tickets and schedule for 2026: every Calera train ride, Christmas and pumpkin train, with dates, cars, live prices and history."
G = ld["@graph"]
byid = {n.get("@id"): n for n in G}
mu = byid[URL + "#museum"]
mu["isAccessibleForFree"] = True
mu["openingHoursSpecification"] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": "https://schema.org/Saturday", "opens": "09:00", "closes": "15:00", "validFrom": "2026-03-01", "validThrough": "2026-12-20"}]
mu["priceRange"] = "Free museum; train tickets $20 to $50"
mu["currenciesAccepted"] = "USD"
for f in mu["amenityFeature"]:
    if f["name"] == "Accessibility information":
        f["value"] = "Paved parking, level sidewalks and ramps into both depots; a Mobilift boards riders with limited mobility into the Long Island coach No. 2972 or open-air car No. 1121."
mu["additionalProperty"] = [
    {"@type": "PropertyValue", "name": "Hours as posted", "value": "Depot, exhibits and gift shop: Saturdays 9 am to 3 pm in season (March 1 to December 20 in 2026); Tuesday to Friday by appointment"},
    {"@type": "PropertyValue", "name": "Admission as posted", "value": "Museum admission is free; donations welcome. Train rides need a ticket."},
    {"@type": "PropertyValue", "name": "Time to plan", "value": "Arrive about an hour before your train; allow for the 75-minute ride plus time in the depot and yard"},
    {"@type": "PropertyValue", "name": "North Pole Express fares 2026", "value": "Coach $30, Entertainment Coach $40, First Class $50 (ages 2 and up); Premium table car $250 a table for up to four"},
    {"@type": "PropertyValue", "name": "Christmas at the Station fare 2026", "value": "$20 for adults, seniors and children 2 to 11"}]
mu["image"] = img
op = byid[URL + "#operator"]
op["foundingDate"] = "1962"
op["description"] = "A nonprofit museum that began in November 1962 as the Heart of Dixie Railroad Club, an NRHS chapter in Birmingham, and moved to Calera in the early 1980s; its trains are run entirely by volunteers."
trip = {"@type": "TouristTrip", "@id": URL + "#trip-calera-shelby", "name": "Calera & Shelby Train Ride",
        "description": "About 75 minutes and 12 miles round trip through the woods of Shelby County from the Calera Depot to Springs Junction and back, on restored open-air and enclosed vintage coaches behind a first generation diesel-electric locomotive, on the former L&N Alabama Mineral Railroad of 1891. Saturdays, March to September, 10:00 am and 1:00 pm.",
        "touristType": "Families with children", "provider": {"@id": URL + "#operator"},
        "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": {"@id": URL + "#museum"}}, {"@type": "ListItem", "position": 2, "item": {"@type": "Place", "name": "Springs Junction, Shelby County Highway 86"}}]},
        "offers": {"@type": "Offer", "url": FH(332379).replace("&amp;", "&"), "priceCurrency": "USD", "availability": "https://schema.org/PreOrder", "seller": {"@id": URL + "#operator"}}}
G.append(trip)
wp = byid[URL]
wp.update({"name": "Heart of Dixie Railroad Museum 2026: Calera Train Tickets", "description": DESC, "datePublished": PUB, "dateModified": PUB, "lastReviewed": PUB[:10], "primaryImageOfPage": img})
bp = byid[URL + "#post"]
bp.update({"headline": "Heart of Dixie Railroad Museum Tickets and Schedule: Calera & Shelby, Christmas and Pumpkin Trains (2026)",
           "alternativeHeadline": "Heart of Dixie Railroad Museum 2026: Calera Train Tickets", "description": DESC,
           "datePublished": PUB, "dateModified": PUB, "image": img, "thumbnailUrl": NIGHT,
           "citation": [u for u, t in srcs if "encyclopediaofalabama" in u or "our-history" in u]})
fq = byid[URL + "#faq"]
fq["mainEntity"] = [{"@type": "Question", "name": plain(q), "acceptedAnswer": {"@type": "Answer", "text": plain(a)}} for q, a in FAQ]

# page-only styles (QA Dec 9): the fare table's words wrap (the shared table keeps prices on one line, which pushed
# this table past the column at 768 and 1024px), and the breadcrumb's current page gets the mute ink (axe, 3.9 to 1)
HOD_CSS = ('<style id="amx-css-hod">.rtt-post.rtt-post .amx-tbl.hod-fares table{min-width:520px}'
           '.rtt-post.rtt-post .amx-tbl.hod-fares td{white-space:normal!important}'
           '.rtt-post.rtt-post .amx-tbl.hod-fares td:nth-child(3){font:400 14.5px/1.45 "Nunito",sans-serif!important;color:#5f554f}'
           '.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}</style>')

# ---------- assemble ----------
main = ('<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + "\n" + story + only + museum + "\n" + cars + "\n" + trips + "\n" + year + kids + "\n" + before + "\n" + nearby + share + "</div>\n")
tail = ('<!-- flip book sits outside the article styles -->\n' + fraunces + "\n\n"
        '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + route_more + claim + sources + faq_html + back
        + '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script></div>"
        + fonts + amx_css + "\n" + js + "\n\n" + rep_css + "\n" + HOD_CSS + "\n" + xl)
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
open(sys.argv[2], "w").write(out)
print("old", len(src), hashlib.sha256(src.encode()).hexdigest()[:12], "new", len(out), "words", words)
