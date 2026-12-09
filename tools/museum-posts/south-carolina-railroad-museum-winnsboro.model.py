# South Carolina Railroad Museum (Winnsboro, SC) to the Colebrookdale standard, Dec 9 2026 (museum agent B).
# This post had never been converted to the Arkansas & Missouri design (amx-page): it still had the old layout, the
# Rally flip book and the "Bring Rally along" book card. It is Museum Verified (October 22, 2026) with its own coloring
# book and the kids' version ("Rally's Train Explorer"), like Saratoga Corinth & Hudson, so this builder follows the
# Saratoga conversion: the top block (breadcrumb, kids' version, Museum Verified, glance and contact panel, passport,
# coloring book and share row) is kept as it was, except the book promo in the kids' Rally card and the dated lines;
# the photo gallery, the kids' call to action, the nearby list, the claim box and the crosslinks are cut from the old
# body with a check that each occurs once; the A&M design system (fonts, amx-css, amx-js, amx-repair-css) is copied
# from the A&M post in this folder, and the grown-ups' sections are new, from:
#   scrm.org: home (hours, holiday closures, next departures), our-history, the-museum (cars and collection),
#     current-projects (Project #44), events, santas-north-pole-express, santas-twilight-express, blue-granite,
#     bbq-dinner, pumpkin-patch-express, bunny-eggspress, volunteer, lodging, contact (read with curl Dec 9 2026)
#   FareHarbor scrm: item list, every item's calendar Dec 2026 to Dec 2027, book pages of 665567 (North Pole Express,
#     Coach $25, Dining Car $30) and 665572 (Santa's Twilight Express, $32 either seating), read Dec 9 2026
#   National Register nomination, Rockton and Rion Railroad Historic District (listed December 6, 1984), South Carolina
#     Department of Archives and History (nationalregister.sc.gov), read Dec 9 2026
# Every true fact of the old page is kept. Changed where the museum's own site now says otherwise: the museum is
# all-volunteer except a part-time administrator (the old page said two part-time staff); the stationary cars are named
# from the museum's collection page instead of "travel writers describe"; "restored" is dropped from No. 44, which the
# museum's Project #44 is working to restore to operating condition; charters are school and private charters.
# Usage: python3 <this> <old body.html> <out.html> [publish moment]
import hashlib, html as H, json, re, sys

SLUG = "south-carolina-railroad-museum-winnsboro"
src = open(sys.argv[1]).read()
AM = open(__file__.rsplit("/", 1)[0] + "/arkansas-and-missouri-railroad-springdale.html").read()
URL = "https://www.rallytakesthetrain.com/museums/" + SLUG
CHECKED = "December 9, 2026"
PUB = sys.argv[3] if len(sys.argv) > 3 else "2026-12-09T01:45:00-08:00"


def one(hay, a, b, incl_b=True):
    """the one block from a to b (b included); a must occur once"""
    assert hay.count(a) == 1, (hay.count(a), a[:80])
    i = hay.index(a); j = hay.index(b, i)
    return hay[i:j + (len(b) if incl_b else 0)]


def rep1(hay, a, b):
    assert hay.count(a) == 1, (hay.count(a), a[:100])
    return hay.replace(a, b)


# ---------- top block: as it was, except the book promo and the dated lines ----------
top = src[:src.index('<div class="rtt-mp-adult"><!-- /rtt-post: flip book')]
assert top.rstrip().endswith("</div>")
k0 = top.index('<div class="kz-rally">'); k1 = top.index('<details class="kz-src">', k0)
card = top[k0:k1]
assert "I ride a train in my book" in card and "amazon.com" in card
card2 = re.sub(r'<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL"[^>]*>Get the book</a>', "", card)
card2 = rep1(card2, "<h2 data-say>I ride a train in my book, too!</h2>", "<h2 data-say>Color the Winnsboro trains at home</h2>")
card2 = re.sub(r"<p data-say>In my book, I take my very first train ride[\s\S]*?</p>",
               "<p data-say>The big train steps here are tall, so the museum built a loading platform to help everyone get on board, and friendly volunteers in train station clothes ride along on event days. Download my South Carolina Railroad Museum coloring book to keep exploring at home!</p>", card2)
assert "amazon" not in card2 and "my book" not in card2, card2
top = top[:k0] + card2 + top[k1:]
top = rep1(top, "Updated November 2, 2026 &middot; 15 min read", "Updated December 9, 2026 &middot; {MIN} min read")
top = rep1(top, '<span class="rtt-mu-tag rtt-mp-status">Museum open Wednesday to Saturday; train rides run on event dates</span>',
           '<span class="rtt-mu-tag rtt-mp-status">Santa trains through December 19; museum closed December 20 to January 5</span>')
top = rep1(top, "<dt>Hours</dt><dd>Wednesday to Saturday, 10 am to 4 pm; closed major holidays</dd>",
           "<dt>Hours</dt><dd>Gallery, display train, ticket office and gift shop: Wednesday to Saturday, 10 am to 4 pm (9:30 am on event days); closed major holidays and December 20, 2026 to January 5, 2027</dd>")
top = rep1(top, "<dt>Admission</dt><dd>Museum admission is free; train rides are ticketed by event</dd>",
           "<dt>Admission</dt><dd>Museum admission is free; train rides are ticketed by event. Santa&rsquo;s North Pole Express is $25 in Coach and $30 in the Dining Car; Santa&rsquo;s Twilight Express is $32</dd>")
top = rep1(top, "<dt>Accessibility</dt><dd>Wheelchair ramps, restrooms and a train loading platform</dd>",
           "<dt>Accessibility</dt><dd>Wheelchair ramps, restrooms and a train loading platform. The historic Christmas cars are not fully ADA accessible; call (803) 635-9893 before booking</dd>")
top = rep1(top, "Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.",
           f"Hours from the museum&rsquo;s site and fares from its FareHarbor booking pages, checked {CHECKED}. Confirm before you go.")
assert "amazon.com" not in top.lower() and "rtt-s1" not in top

# ---------- pieces lifted whole from the old body ----------
ADULT0 = src.index('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')
KIDCTA = re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>', src[ADULT0:]).group(0)
PH0 = src.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">'); PH1 = src.index('<aside class="rtt-mp-unique', PH0)
PHOTOS = src[PH0:PH1].rstrip()
assert PHOTOS.endswith("</section>"), PHOTOS[-200:]
PHOTOS = rep1(PHOTOS, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">',
              '<section class="rtt-mp-sec amx" id="photos-sec" aria-labelledby="photos" data-teaser="Santa and Mrs. Claus, the pumpkin patch, a red caboose in the snow and the old Rockton depot in black and white.">')
PHOTOS = rep1(PHOTOS, "Travel writers describe a U.S. mail car among the walk-through display cars.",
              "The museum&rsquo;s collection includes a Southern Railway post office car.")
ONLY = one(src, '<aside class="rtt-mp-unique rtt-rv"', "</aside>").replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
ONLY = rep1(ONLY, "Few places let you ride a rebuilt granite quarry railroad. The museum turned a donated 11.5-mile industrial line into the Rockton, Rion and Western, and travel guides describe it as South Carolina's tourist train.",
            "Few places let you ride a rebuilt granite quarry railroad. The museum turned a donated 11.5-mile industrial line into the Rockton, Rion and Western, run entirely by volunteer crews, and its trains pass quarry buildings made of the same blue granite the line was built to haul.")
near = one(src, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', "</section>")
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"',
                    'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby" data-teaser="Aiken&rsquo;s depot museum is about 65 miles away, and Spencer&rsquo;s North Carolina Transportation Museum about 100."', 1)
assert "rtt-mp-near" in near
MORE = src[src.index('<div class="rtt-route-more">'):src.index('<details class="rtt-post__box rtt-mu-src">')]
assert "rtt-mp-claim" in MORE and "amazon" not in MORE.lower()
OLD_LD = re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', src[ADULT0:])
ld = json.loads(OLD_LD.group(1))
XL = src[src.index("<!-- rtt-crosslinks -->"):]
assert XL.rstrip().endswith("<!-- /rtt-crosslinks -->")

# the A&M design system, as published on the A&M post
fonts = one(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
amx_css = one(AM, '<style id="amx-css">', "</style>")
amx_js = one(AM, '<script id="amx-js">', "</script>")
rep_css = one(AM, '<style id="amx-repair-css">', "</style>").replace("#rtt-mp-arkansas-and-missouri-railroad-springdale", "#rtt-mp-" + SLUG)

js = amx_js
for a, b in [
    ('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
     'NAMES={"npe-2027":"Santa\'s North Pole Express 2027","twilight-2027":"Santa\'s Twilight Express 2027","bunny":"Bunny Eggspress","summer":"Blue Granite Express","bbq":"BBQ Dinner Train","pumpkin":"Pumpkin Patch Express"}'),
    ('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"',
     'var U="' + URL + '",T="South Carolina Railroad Museum: Winnsboro train rides, Santa trains, cars and fares"'),
    ('museum:"arkansas-missouri"', 'museum:"south-carolina-railroad-museum"'),
    ('item_id:"arkansas-missouri"', 'item_id:"south-carolina-railroad-museum"'),
    ('city:"Springdale"', 'city:"Winnsboro"'), ('b.set("city","Springdale")', 'b.set("city","Winnsboro")'),
    ('state:"Arkansas"', 'state:"South Carolina"'), ('b.set("state","Arkansas")', 'b.set("state","South Carolina")'),
    ('b.set("gate_version","amx-1")', 'b.set("gate_version","amx-scrm-1")'),
    ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","sc-winnsboro-day")'),
    ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","South Carolina Railroad Museum")'),
    ('b.set("town","Springdale")', 'b.set("town","Winnsboro")'),
    ('ride:"ar-springdale"', 'ride:"sc-winnsboro-day"'),
    ('"Pick at least one trip."', '"Tick at least one train."'),
    ('"The trips, cars and fares for the A&M train: "', '"Winnsboro train rides, Santa trains and fares at the South Carolina Railroad Museum: "'),
]:
    n = js.count(a); assert n >= 1, a[:60]; js = js.replace(a, b)
assert "arkansas" not in js.lower() and "springdale" not in js.lower()

FH = lambda pk: f"https://fareharbor.com/embeds/book/scrm/items/{pk}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'


def fh(pk, key, label="See live pricing", cls="amx-btn amx-btn--go"):
    return f'<a class="{cls}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{label}{SR}</a>'


def ext(url, label, cls="amx-link"):
    return f'<a class="{cls}" href="{url}" target="_blank" rel="noopener">{label}{SR}</a>'


al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
NOTE = f'<p class="amx-note">Dates checked {CHECKED}. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
NPE, TWI = "/christmas-train-rides/south-carolina/santas-north-pole-express-winnsboro", "/christmas-train-rides/south-carolina/santas-twilight-express-winnsboro"
SITE = "https://www.scrm.org/"
CR = "Photo: South Carolina Railroad Museum"


def fig(src_, w, h, alt, cap):
    return (f'<figure class="amx-ph"><img src="{src_}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f"<figcaption>{cap} <span>{CR}</span></figcaption></figure>")


toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
       + "".join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
           ("christmas", "Santa trains in December"), ("fares", "Christmas fares"), ("story", "The granite railroad"),
           ("museum", "Cars and collection"), ("photos", "Photos"), ("trips", "Riding the rest of the year"),
           ("year", "The museum year and ticket alerts"), ("kids", "Which ride for which kid"), ("before", "Know before you go"),
           ("people", "The volunteers"), ("nearby", "Nearby train museums"), ("faq", "Questions families ask")])
       + "</ol></nav>")

# ---------- Christmas ----------
xmas = f'''<section class="rtt-mp-sec amx amx-trips amx-xmas" id="christmas" aria-labelledby="scrm-xmas-h" data-teaser="Santa walks the aisle to every child, so nobody waits in line: by day on Saturdays, or at 6 pm with cocoa in a 1924 dining car."><h2 id="scrm-xmas-h">Santa trains from Winnsboro, through December 19</h2>
<p>The museum runs two Santa trains in December, both from its loading platform at 110 Industrial Park Road, and on both Santa walks through the train and comes to each family, so there is no line. Santa&rsquo;s North Pole Express is the daytime train, on Saturdays. Santa&rsquo;s Twilight Express leaves at 6 pm on Fridays and Saturdays and splits the evening between the 1924 dining car and a coach where Santa visits. When we checked on December 9, the North Pole Express still had seats on both of its last two Saturdays, and the Twilight Express had a single seat left, on Friday, December 18; its other evenings were sold out.</p>
<ol class="amx-list" role="list"><li class="amx-trip amx-trip--xmas" id="ride-north-pole-express"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b"><h3>Santa&rsquo;s North Pole Express</h3><p class="amx-trip__k">Saturdays, December 12 and 19, at 10 am, 11 am, noon, 2 pm and 3 pm</p><p>A ride of about 90 minutes, or until Santa has talked to every child on the train. Pajamas are welcome, and children can bring their letters for Santa. You choose between two kinds of seat. Coach is in retired Chicago &amp; North Western commuter cars, with two-person benches whose backs flip so a group of four can face each other. The Dining Car is a 1924 Pullman diner built for the Southern Railway and used throughout South Carolina: you sit at a four-person table, pick your seats when you buy, and are served a light snack and a drink.</p><p class="amx-times">On December 9 the booking calendar showed seats on December 12 at 10 am, 11 am and 2 pm, and on December 19 at 2 and 3 pm. The 3 pm train on December 12 and the 11 am and noon trains on December 19 were sold out.</p><p class="amx-trip__fare"><b>$25 to $30</b> projected price: Coach $25 for ages 3 and up, with children under 3 free on a lap; the Dining Car $30 for every rider, babies included. Select the button below to see live pricing.</p><div class="amx-trip__act">{fh(665567, "north-pole-express-2026")}<a class="amx-link" href="{NPE}">Santa&rsquo;s North Pole Express in Winnsboro: our full guide</a></div></div></li><li class="amx-trip amx-trip--xmas" id="ride-twilight-express"><div class="amx-trip__n"><b>18</b><span>Dec</span></div><div class="amx-trip__b"><h3>Santa&rsquo;s Twilight Express</h3><p class="amx-trip__k">Fridays and Saturdays, December 11, 12, 18 and 19, at 6 pm</p><p>The evening version, in two halves. As the train rolls, riders in the first seating have hot chocolate, chocolate chip cookies and stories in the historic dining car while the second seating visits with Santa and sings carols in a coach. Halfway through the trip the train stops and the two groups trade places, so every child gets both. The dining car&rsquo;s tables are fixed and seat four, so a larger party may be split across tables, and a party of two or three may share with another family. Plan on about 90 minutes.</p><p class="amx-times">On December 9 one seat was left, on Friday, December 18 at 6 pm. December 11, 12 and 19 were sold out; seats sometimes come back, so the button shows what is open now.</p><p class="amx-trip__fare"><b>$32</b> projected price per rider for either seating; every rider needs a ticket, lap babies included. Select the button below to see live pricing.</p><div class="amx-trip__act">{fh(665572, "twilight-express-2026")}{al("twilight-2027", "Alert me for 2027 tickets")}<a class="amx-link" href="{TWI}">Santa&rsquo;s Twilight Express in Winnsboro: our full guide</a></div></div></li></ol>
{fig("https://www.rallytakesthetrain.com/s/z6smm8tprl51v98yaes4xqxe5mtdwx", 1500, 1457, "Santa and Mrs. Claus each holding a little boy at the South Carolina Railroad Museum", "Santa and Mrs. Claus at the museum in December.")}
<h3 class="amx-h3">If the Twilight Express is full</h3>
<ul class="amx-dos" role="list"><li><b>Ride by day instead.</b> Santa&rsquo;s North Pole Express still had seats on December 12 and 19 when we checked, and Santa visits every seat on it too. <a class="amx-link" href="{NPE}">Santa&rsquo;s North Pole Express in Winnsboro: dates and tickets</a></li><li><b>Next year in Winnsboro.</b> The Twilight Express runs the first three Fridays and Saturdays of December, and it sold out early this year. {al("twilight-2027", "Tell me when 2027 tickets open")}</li></ul>
<h3 class="amx-h3" id="fares">What the Christmas trains cost</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">South Carolina Railroad Museum Christmas train fares, 2026</caption><thead><tr><th scope="col">Train and seat</th><th scope="col">Fare</th><th scope="col">What comes with it</th></tr></thead><tbody>
<tr><th scope="row">Santa&rsquo;s North Pole Express, Coach</th><td>$25, ages 3 and up</td><td>A bench seat in a Chicago &amp; North Western commuter car and Santa&rsquo;s visit</td></tr>
<tr><th scope="row">Santa&rsquo;s North Pole Express, Coach lap child</th><td>Free, ages 0 to 2</td><td>At least one Coach seat bought for each lap child</td></tr>
<tr><th scope="row">Santa&rsquo;s North Pole Express, Dining Car</th><td>$30, every rider, babies included</td><td>A four-person table in the 1924 Pullman diner, a light snack and a drink</td></tr>
<tr><th scope="row">Santa&rsquo;s Twilight Express, first or second seating</th><td>$32, every rider, lap babies included</td><td>Hot chocolate, cookies and stories in the dining car, then carols and Santa in a coach (or the other way round)</td></tr>
</tbody></table></div>
<p>In the Dining Car on the North Pole Express, every rider needs a full price ticket; groups without one for every rider are moved to Coach and lose the difference. The museum charges $2 a ticket to exchange or transfer.</p>
<p class="amx-note">Fares from the museum&rsquo;s FareHarbor booking pages and its Christmas train pages, checked {CHECKED}. They are projected prices: the booking page has the live ones.</p>
{NOTE}</section>'''

# ---------- History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="scrm-story-h" data-teaser="Quarrymen called Winnsboro blue granite the Silk of the Trade; this line hauled it out on steam until 1967, then volunteers took it over."><h2 id="scrm-story-h">The railroad that hauled the Silk of the Trade</h2>
<p>Granite from this corner of Fairfield County was being cut for buildings as early as 1820, but systematic quarrying began at the Rion quarry about 1883 and at the Anderson Quarry about 1897. By 1887 the Winnsboro Granite Company had formed and bought Thomas Woodward&rsquo;s Rock City quarry at Rion, and by 1890 it had the Anderson Quarry tract too. Its building and monument stone became known as the Silk of the Trade, and the blue granite from the Anderson Quarry gained national attention as the ideal monument stone. The company supplied granite for some of the country&rsquo;s finest granite buildings, among them the Flat-Iron Building in New York and the Land Title and Trust Building in Philadelphia.</p>
<p>The stone needed a way out. In 1883 a steam tramway connected Woodward&rsquo;s quarry with the Southern Railroad at Rockton. About 1893 the Winnsboro Granite Company began a standard gauge railroad, finished about 1897, linking the Anderson Quarry to the Rion quarry and the Southern line at Rockton, about twelve miles in all. The company advertised abroad for skilled stonecutters, offering tool and workspace leases and a company-built village at Rion, now gone, and craftsmen came from Scotland and Italy. The line became a separate corporation, the Rockton and Rion Railway, in 1936, and it was one of the last railroads in the Southeast to run on steam, converting to diesel in 1967.</p>
<h3 class="amx-h3">Granite buildings on the National Register</h3>
<p>On December 6, 1984, the line and the quarries along it were listed on the National Register of Historic Places as the Rockton and Rion Railroad Historic District: forty-five properties along the twelve-mile railroad, most of them built of Winnsboro blue granite between the late 1920s and the late 1930s. Among them are the 1934 granite engine house with its twin arched locomotive bays, two water tanks set on a high granite pedestal, the quarry offices, shops and finishing plants, the managers&rsquo; granite houses at Anderson Quarry, the Greenbrier School of about 1941, and two of the Rockton and Rion&rsquo;s steam locomotives. Most of these buildings are privately owned, so see them from the train or the road.</p>
<h3 class="amx-h3">From a gift to a volunteer railroad</h3>
<p>The South Carolina Railroad Museum began in 1973, when a group of railroad enthusiasts from the Columbia and Charleston areas set out to preserve and interpret railroading in South Carolina for the generations to come. Their nonprofit has a broad mission: collect and care for railroad history, materials and equipment with a special focus on lines that served South Carolina and the Southeast, and run an operating transportation museum that teaches how railroads helped build the country.</p>
<p>The turning point came in October 1983, when Martin Marietta Aggregates donated the former Rockton and Rion Railway to the museum. The donation covered 11.5 miles of the line, and it needed a great deal of work. The museum took on the long and difficult job of reconstruction and gave the line a new name, the Rockton, Rion and Western Railroad, or RR&amp;W. In the 1990s the Charleston chapter of the National Railway Historical Society gave the museum the core of its historic rolling stock. Today the volunteer crews keep more than 6.5 miles of active track and over 20 pieces of rolling stock in operating condition for the tourist trains, and their big projects are finishing 1,600 feet of track on the Rion Causeway and turning baggage cars bought from Amtrak into generator cars that can power the passenger cars.</p>
<p>The museum&rsquo;s steam locomotive has its own project. No. 44 was built by the Baldwin Locomotive Works in Philadelphia in January 1927 for the Hampton &amp; Branchville Railroad, and it has never left South Carolina. A committee called Project #44, formed in 2009, is planning, raising money for and carrying out its restoration, with the goal of running it on the museum&rsquo;s own railroad.</p>
{fig("https://www.rallytakesthetrain.com/s/mufsqimyswssgo853ls678oajtzvrn", 1338, 1600, "Old black and white photo of a steam locomotive beside the Rockton depot", "A steam train at the Rockton depot, where the granite line met the Southern.")}
</section>'''

# ---------- Cars and collection ----------
museum = f'''<section class="rtt-mp-sec amx" id="museum" aria-labelledby="scrm-see-h" data-teaser="A Pullman sleeper called Bizet, a business car called Norfolk, three circus sleeping cars and a 1927 Baldwin steam engine, plus the cars you ride."><h2 id="scrm-see-h">The cars you ride and the collection you walk through</h2>
<p>The museum site has a gallery of historic photographs and artifacts, a ticket office, a gift shop, running scale model trains and a display train you can walk through, with free parking, picnic tables and benches. Admission to the museum is free. The trains run on event dates, and which cars go out depends on the event.</p>
<dl class="amx-roster"><div><dt><b>Lake Rion Diner</b><span>Dining car, 1924</span></dt><dd>Large picture windows and tables for four, with a drink and a snack. Tickets are limited and first come, first served; small parties may share a table. It runs in cooler weather and not on every train.</dd></div><div><dt><b>Coaches</b><span>Built 1954</span></dt><dd>Bench seats along open windows and a narrated tour. They ran in interurban service in Montreal, where they were self-propelled electric cars powered from overhead wires.</dd></div><div><dt><b>Double-deck cars</b><span>Former commuter cars</span></dt><dd>Commuter cars the Army later bought to carry troops; the North Pole Express&rsquo;s Coach seats are in the Chicago &amp; North Western ones. Used in cooler weather.</dd></div><div><dt><b>Cabooses</b><span>1940 and 1975</span></dt><dd>A 1940 Nickel Plate Road caboose and a 1975 B&amp;O/Chessie caboose, each seating up to 10. Not available at some special events.</dd></div><div><dt><b>Open-air car</b><span>The best view</span></dt><dd>Open to the sun and weather, and it runs rain or shine, so dress for the day.</dd></div></dl>
<p>The walk-through collection came mostly from the Charleston chapter of the National Railway Historical Society: Hampton &amp; Branchville No. 44, a Baldwin steam locomotive with its tender; the 1924 Southern Railway dining car; the Seaboard Air Line business car Norfolk; the Southern Railway Pullman sleeping car Bizet; a Southern Railway post office car; two Southern baggage cars and two transfer cabooses; a 45-ton Porter center cab locomotive; and a 6,000-gallon tank car. Cabooses, freight cars and diesels from CSX, Norfolk Southern and the Lancaster and Chester followed. Three circus dormitory cars show how a traveling show lived: one with 11 small compartments and shared showers, where performers such as the clowns slept; one with five compartments, each with its own bathroom and a kitchenette; and one with three compartments for the main act and senior staff such as the ring master.</p></section><aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the South Carolina Railroad Museum"><div class="rtt-mp-dm"><p class="rtt-mu-k">Don&rsquo;t miss</p><ol class="rtt-mp-dm__list" role="list"><li><b>The Rockton, Rion and Western Railroad</b><span>The excursion line was first built to haul Winnsboro blue granite, and riding it past the granite buildings is the best way to understand why volunteers spent years rebuilding it.</span></li><li><b>The walk-through display train</b><span>Step inside the Pullman sleeper Bizet, the business car Norfolk and the post office car to see how sleeping car passengers, executives and the mail traveled.</span></li><li><b>Hampton &amp; Branchville No. 44</b><span>The 1927 Baldwin steam locomotive that has never left South Carolina, and the subject of the museum&rsquo;s Project #44.</span></li><li><b>The circus cars</b><span>Three dormitory cars from a traveling circus, from the clowns&rsquo; small rooms to the main act&rsquo;s.</span></li><li><b>The museum gallery</b><span>Historic pictures and artifacts tell the story of railroading in South Carolina and of the granite line itself.</span></li></ol></div></aside>'''

# ---------- The rest of the year ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="scrm-trips-h" data-teaser="An egg hunt maze in spring, an open-air car on summer Saturdays, a barbecue supper in Rion and a pumpkin for every child in October."><h2 id="scrm-trips-h">Riding the rest of the year</h2>
<p>Outside December the museum runs a train for each season, most of them about 90 minutes through the Fairfield County woods and granite hills. None of the 2027 dates were on the booking calendar yet when we checked, so each ride below has an alert first and its booking calendar second.</p>
<ol class="amx-list" role="list">
<li class="amx-trip" id="ride-bunny-eggspress"><div class="amx-trip__n"><b>2</b><span>Saturdays</span></div><div class="amx-trip__b"><h3>Bunny Eggspress</h3><p class="amx-trip__k">The two Saturdays before Easter; tickets on sale February 1, 2027</p><p>The train runs three miles out to the museum&rsquo;s Greenbrier pavilion, where everyone gets off for about 40 minutes of games and face painting, and children 12 and under can play games and run an egg hunt maze. A food vendor is expected on site, and there are portable toilets at the pavilion but none on the train. Small strollers are allowed if emptied and folded.</p><p class="amx-trip__fare">Fares show on the booking page with the dates; the 2027 dates are not posted yet.</p><div class="amx-trip__act">{al("bunny", "Alert me for the Bunny Eggspress")}{fh(665553, "bunny-eggspress", "Bunny Eggspress booking calendar", "amx-link")}</div></div></li>
<li class="amx-trip" id="ride-blue-granite"><div class="amx-trip__n"><b>90</b><span>minutes</span></div><div class="amx-trip__b"><h3>Blue Granite Express</h3><p class="amx-trip__k">Saturdays, June through early September</p><p>The summer train, and the best first ride: a narrated 90-minute trip through the Fairfield County countryside, mostly in the open-air car, past open fields, the ruins of sharecropper cabins and several historic buildings made of the granite quarried nearby and hauled on this same railroad. Seats in the historic caboose compartments are sold too. Strollers stay in the car.</p><p class="amx-trip__fare">Fares show on the booking page with the dates; the 2027 dates are not posted yet.</p><div class="amx-trip__act">{al("summer", "Alert me for the Blue Granite Express")}{fh(665558, "blue-granite-express", "Blue Granite Express booking calendar", "amx-link")}</div></div></li>
<li class="amx-trip" id="ride-bbq-dinner"><div class="amx-trip__n"><b>5</b><span>miles</span></div><div class="amx-trip__b"><h3>BBQ Dinner Train</h3><p class="amx-trip__k">Select Saturdays, April to September; 2026 sold out</p><p>A narrated five-mile ride in the open-air car to the museum&rsquo;s climate-controlled banquet hall in the old Stribling quarry office building at Rion, for a buffet of pulled pork barbecue, mac and cheese, green beans, slaw, rolls and banana pudding, with sweet and unsweet tea, lemonade and water. Round tables seat eight. The museum says it is ideally for adults, and every rider, infants included, needs a full price ticket.</p><p class="amx-trip__fare">Fares show on the booking page with the dates; the museum&rsquo;s own sign-up below sends its reminder when 2027 tickets are released.</p><div class="amx-trip__act">{al("bbq", "Alert me for the BBQ Dinner Train")}{fh(753661, "bbq-dinner-reminder", "The museum&rsquo;s 2027 ticket reminder", "amx-link")}</div></div></li>
<li class="amx-trip" id="ride-pumpkin-patch"><div class="amx-trip__n"><b>Oct</b><span>2 Saturdays</span></div><div class="amx-trip__b"><h3>Pumpkin Patch Express</h3><p class="amx-trip__k">The two Saturdays before Halloween; in 2026, October 24 and 31, with tickets from August</p><p>The fall version of the Greenbrier pavilion trip: three miles out, about 40 minutes of games and face painting for every age, and children 12 and under pick a pumpkin and take it to the creativity station to decorate. A food vendor is expected on site, and there are portable toilets at the pavilion. Small strollers are allowed if emptied and folded.</p><p class="amx-trip__fare">Fares show on the booking page with the dates; the 2027 dates are not posted yet.</p><div class="amx-trip__act">{al("pumpkin", "Alert me for the Pumpkin Patch Express")}{fh(665559, "pumpkin-patch-express", "Pumpkin Patch Express booking calendar", "amx-link")}</div></div></li>
</ol>
{fig("https://www.rallytakesthetrain.com/s/14xljp31alec80zxoy5rwwd0wila8j", 1500, 962, "Kids holding pumpkins beside a scarecrow, with the museum&rsquo;s passenger cars in the background", "Pumpkin pickers at the Greenbrier pavilion.")}
<p>For groups, the museum books school charters and private charters on its own railroad; call (803) 635-9893 or email info@scrm.org for availability. Valentine&rsquo;s dinner trains and steam trains were not scheduled in 2026.</p>
{NOTE}</section>'''

ycal = [("Spring", "Bunny Eggspress, the two Saturdays before Easter"), ("April to September", "BBQ Dinner Train on select Saturdays"),
        ("June to early September", "Blue Granite Express on Saturdays"), ("October", "Pumpkin Patch Express, the two Saturdays before Halloween"),
        ("December", "Santa&rsquo;s North Pole Express, the first three Saturdays; Santa&rsquo;s Twilight Express, the first three Fridays and Saturdays")]
opts = [("npe-2027", "Santa&rsquo;s North Pole Express 2027", True), ("twilight-2027", "Santa&rsquo;s Twilight Express 2027", False),
        ("bunny", "Bunny Eggspress", False), ("summer", "Blue Granite Express", False), ("bbq", "BBQ Dinner Train", False), ("pumpkin", "Pumpkin Patch Express", False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="scrm-year-h" data-teaser="Easter, summer Saturdays, barbecue suppers, pumpkins and Santa: one train for each season, each on sale on its own."><h2 id="scrm-year-h">The museum&rsquo;s year</h2>
<p>The museum is open Wednesday to Saturday, 10 am to 4 pm, and runs its trains on event dates through the year. Each event goes on sale on its own, and the museum says many sell out quickly.</p>
<ul class="amx-cal" role="list">{"".join(f"<li><b>{a}</b><span>{b}</span></li>" for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="scrm-alert-h"><h3 id="scrm-alert-h">Hear first when tickets open</h3><p>The Twilight Express sold out early this year, and the BBQ Dinner Train sold out for 2026. Tick what your family would ride and we will send one short email when those dates open.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{"".join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a guide for train families, not by the museum. One click takes you off the list. <a href="/privacy">How we handle your email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="scrm-kids-h" data-teaser="Lap babies ride free in Coach at Christmas, toddlers get a pumpkin in October, and train fans can walk through a real sleeping car."><h2 id="scrm-kids-h">Which ride for which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 3</b><span>Free on a lap in Coach on the North Pole Express, with a Coach seat bought for each lap child. On the Twilight Express and in the Dining Car every rider needs a ticket, and infant carriers go on a seat, not a table. Strollers stay in the car at Christmas.</span></li><li><b>3 to 8</b><span>The Pumpkin Patch Express or the Bunny Eggspress: a short ride, then games, face painting and a pumpkin or an egg hunt maze for children 12 and under before the ride back.</span></li><li><b>Train fans</b><span>The Blue Granite Express in the open-air car or a caboose compartment, then a walk through the display train: a Pullman sleeper, a business car, a post office car and a 1927 steam engine.</span></li></ul>
<p>Kids get the full experience here: walking through real train cars, looking up at a steam locomotive, and then riding a train through the woods. On both Santa trains Santa comes to every child at their seat, pajamas are welcome and letters to Santa are encouraged. There are no restrooms on any of the trains, so plan a stop at the museum&rsquo;s restrooms before boarding, and pack snacks for rides that last an hour or more. Picnic tables on site are handy for a family lunch.</p></section>'''

MAP = "https://www.google.com/maps/search/?api=1&amp;query=South%20Carolina%20Railroad%20Museum%2C%20110%20Industrial%20Park%20Road%2C%20Winnsboro%2C%20SC%2029180"
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="scrm-before-h" data-teaser="Check in 20 minutes early for boarding passes; the gates close before the train leaves, and nothing on board has a restroom."><h2 id="scrm-before-h">Know before you go</h2>
<div class="amx-depots"><div><h3>The museum and its platform</h3><p>110 Industrial Park Road, Winnsboro, SC 29180, in Fairfield County. Every train boards here, and parking is free. The museum&rsquo;s mailing address is a post office box in Columbia, so use the Winnsboro street address in your GPS.</p>{ext(MAP, "Directions to the museum")}</div></div>
<ul class="amx-dos" role="list"><li><b>Check in 20 minutes early.</b> Every rider picks up a boarding pass at the ticket office at least 20 minutes before departure. Boarding gates close 10 minutes before the Santa trains, the dinner train and the pumpkin and Easter trains leave, and 5 minutes before the Blue Granite Express.</li><li><b>No restrooms on the train.</b> Use the museum&rsquo;s before you board; the pumpkin and Easter trains have portable toilets at the pavilion.</li><li><b>Strollers:</b> not allowed on the Christmas trains or the Blue Granite Express, so leave them in the car. Small strollers can go on the pumpkin and Easter trains if emptied and folded.</li><li><b>Wheelchairs:</b> the museum has wheelchair ramps, restrooms and a train loading platform, but its historic Christmas cars are not fully ADA accessible and access is limited on other trains. Call (803) 635-9893 before booking for help.</li><li><b>Changing tickets</b> costs $2 a ticket to exchange or transfer.</li><li><b>Dress for the car you pick.</b> The open-air car runs rain or shine, and the double-deck coaches and the dining car run in cooler weather.</li><li><b>Holiday closing:</b> the museum is closed from December 20, 2026 to January 5, 2027, and on major holidays; on special event days it opens at 9:30 am.</li><li><b>Staying over:</b> the museum points visitors to the Olde English District&rsquo;s lodging list, and names Songbird Manor and Hotel Everett in Winnsboro and Pecan Hill Estate in Ridgeway.</li></ul></section>'''

people = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="scrm-people-h" data-teaser="Except for one part-time administrator, everyone here is a volunteer, from the train crews the federal inspectors check to the car hosts."><h2 id="scrm-people-h">The volunteers who keep the RR&amp;W rolling</h2>
<p>The South Carolina Railroad Museum is a registered 501(c)(3) nonprofit, and except for a part-time administrator it is run entirely by volunteers. Every operating train crew member is a volunteer who has gone through extensive training and testing; the museum follows the same procedures as the mainline railroads and is visited from time to time by inspectors from the Federal Railroad Administration. Volunteer car hosts ride with passengers and point out the sights, track and mechanical crews usually work Thursday to Saturday, and others staff the ticket office and gift shop or help with the newsletter, the website and the collection.</p>
<p>You can help by riding, shopping in the gift shop, becoming a member (members ride free on some trains and are invited to members-only events), giving in someone&rsquo;s memory, or volunteering for a workday or an event train.</p>
<div class="amx-trip__act">{ext(SITE + "volunteer", "Volunteer at the museum")}{ext(SITE + "become-a-member", "Become a member")}</div></section>'''

share = f'''<aside class="amx amx-share" aria-labelledby="scrm-share-h" data-ke-skip><img src="https://www.rallytakesthetrain.com/s/hvpvjvmb0zk545t5yhuho7nwaskl42" alt="" width="960" height="463" loading="lazy" decoding="async"><div><h2 id="scrm-share-h">Planning this with someone?</h2><p>Send them the Santa trains, the cars and the fares in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + "".join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ("" if k in ("sms", "email") else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")]) + "</div></div></aside>"

# ---------- sources, FAQ ----------
NRHP = "http://www.nationalregister.sc.gov/fairfield/S10817720033/index.htm"
srcs = [(SITE, "South Carolina Railroad Museum official website"), (SITE + "our-history", "South Carolina Railroad Museum: Our History"),
        (SITE + "the-museum", "South Carolina Railroad Museum: The Museum (cars and collection)"), (SITE + "current-projects", "South Carolina Railroad Museum: Current Projects and Project #44"),
        (SITE + "events", "South Carolina Railroad Museum: Special Events"), (SITE + "santas-north-pole-express", "Santa&rsquo;s North Pole Express"),
        (SITE + "santas-twilight-express", "Santa&rsquo;s Twilight Express"), (SITE + "blue-granite", "Blue Granite Express"), (SITE + "bbq-dinner", "BBQ Dinner Train"),
        (SITE + "pumpkin-patch-express", "Pumpkin Patch Express"), (SITE + "bunny-eggspress", "Bunny Eggspress"), (SITE + "volunteer", "South Carolina Railroad Museum: Volunteer"),
        (NRHP, "South Carolina Department of Archives and History: Rockton and Rion Railroad Historic District"),
        ("http://www.nationalregister.sc.gov/fairfield/S10817720033/S10817720033.pdf", "National Register of Historic Places nomination form, Rockton and Rion Railroad Historic District"),
        ("https://www.facebook.com/scrailroadmuseum", "South Carolina Railroad Museum on Facebook"), ("https://www.instagram.com/scrailroadmuseum", "South Carolina Railroad Museum on Instagram")]
sources = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
           + "".join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in srcs)
           + f'<li><a href="https://fareharbor.com/embeds/book/scrm/items/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>The museum&rsquo;s FareHarbor ticket pages{SR}</a></li>'
           + f"</ul><p>Trains, cars, fares, dates and policies from the museum&rsquo;s own pages and its FareHarbor listing, checked {CHECKED}; history from the museum&rsquo;s history page and the National Register nomination for the Rockton and Rion Railroad Historic District. The South Carolina Railroad Museum team reviewed and approved our earlier guide on October 22, 2026.</p></details>")

FAQ = [
 ("Where is the South Carolina Railroad Museum?",
  "The South Carolina Railroad Museum is at 110 Industrial Park Road in Winnsboro, South Carolina 29180, in Fairfield County. Parking is free on site. The museum&rsquo;s mailing address is a post office box in Columbia, so use the Winnsboro street address in your GPS, and call (803) 635-9893 if you need directions."),
 ("What are the South Carolina Railroad Museum hours?",
  "The museum gallery, display train, ticket office and gift shop are open Wednesday through Saturday, 10 am to 4 pm, and closed on major holidays. On special event days the museum opens at 9:30 am. Holiday closures for 2026 run November 25 to December 1 and December 20 to January 5, 2027."),
 ("Is the South Carolina Railroad Museum free?",
  "Yes. Admission to the museum itself is free, which covers the gallery of photographs and artifacts and the walk-through display train. Train rides are separate and are sold as tickets for each event, such as the Blue Granite Express or Santa&rsquo;s North Pole Express."),
 ("How much are South Carolina Railroad Museum train tickets?",
  'For December 2026, Santa&rsquo;s North Pole Express is $25 in Coach for ages 3 and up, with lap children under 3 free, and $30 in the Dining Car for every rider. Santa&rsquo;s Twilight Express is $32 for every rider, lap babies included. Other trains show their fares on the booking page with the dates. Every Christmas fare is in the <a href="#fares">fare table</a>.'),
 ("How do I buy South Carolina Railroad Museum ride tickets?",
  "Tickets are sold online through the museum&rsquo;s FareHarbor booking pages, linked from scrm.org and from the buttons on this page. Every rider then picks up a boarding pass at the ticket office at least 20 minutes before departure. The museum warns that many events sell out quickly, so buy early, especially for October and December trains. For questions, call (803) 635-9893."),
 ("What train rides does the South Carolina Railroad Museum offer?",
  "The museum runs themed excursions on its own railroad, the Rockton, Rion and Western. The Blue Granite Express runs on Saturdays from June to early September and the BBQ Dinner Train on select Saturdays from April to September, plus the Bunny Eggspress before Easter, the Pumpkin Patch Express before Halloween, and Santa&rsquo;s North Pole Express and Santa&rsquo;s Twilight Express in December. Valentine&rsquo;s dinner trains and steam trains were not scheduled in 2026."),
 ("How long is the train ride at the South Carolina Railroad Museum?",
  "Plan on about an hour to an hour and a half on the train. The museum describes an hour-long ride on its operating track, the Blue Granite Express runs about 90 minutes, and the Santa trains run about 90 minutes or until Santa has talked to every child. The pumpkin and Easter trains stop for about 40 minutes at the pavilion, and the dinner train runs about two and a half hours."),
 ("Does the South Carolina Railroad Museum have a Polar Express ride?",
  f'Its Christmas trains are its own: <a href="{NPE}">Santa&rsquo;s North Pole Express</a> runs on the first three Saturdays in December, at 10 am, 11 am, noon, 2 pm and 3 pm, and <a href="{TWI}">Santa&rsquo;s Twilight Express</a> runs on the first three Fridays and Saturdays at 6 pm. On both, Santa walks through the train and visits every child at their seat.'),
 ("When does Santa&rsquo;s North Pole Express run in Winnsboro?",
  f'In 2026 it runs Saturdays, December 5, 12 and 19, at 10 am, 11 am, noon, 2 pm and 3 pm. When we checked on December 9, December 12 had seats at 10 am, 11 am and 2 pm, and December 19 at 2 and 3 pm. Our <a href="{NPE}">Santa&rsquo;s North Pole Express in Winnsboro</a> guide has the seats and the live calendar.'),
 ("Is Santa&rsquo;s Twilight Express sold out?",
  f'Nearly. When we checked on December 9, 2026, one seat was left on Friday, December 18 at 6 pm, and December 11, 12 and 19 were sold out. Seats sometimes come back, so check <a href="{TWI}">Santa&rsquo;s Twilight Express in Winnsboro</a> for the live calendar, or ask us to email you when 2027 tickets open.'),
 ("When is the Pumpkin Patch Express at the South Carolina Railroad Museum?",
  "The Pumpkin Patch Express runs on the two Saturdays before Halloween; in 2026 that was October 24 and October 31, with tickets on sale from August. The train runs three miles to the museum&rsquo;s Greenbrier pavilion for games and face painting, and children 12 and under pick a pumpkin to decorate."),
 ("What is the Rockton, Rion and Western Railroad?",
  "It is the South Carolina Railroad Museum&rsquo;s own railroad. The line began as the Rockton and Rion Railway, built by the Winnsboro Granite Company in the 1890s to haul Winnsboro blue granite from its quarries to the Southern line at Rockton. Martin Marietta Aggregates donated 11.5 miles of it to the museum in October 1983, and volunteers rebuilt it and renamed it the Rockton, Rion and Western, or RR&amp;W."),
 ("What is Winnsboro blue granite?",
  "It is the granite quarried at the Anderson and Rion quarries along the museum&rsquo;s railroad, known in the trade as the Silk of the Trade. The Anderson Quarry&rsquo;s blue granite gained national attention as monument stone, and the Winnsboro Granite Company supplied granite for buildings including the Flat-Iron Building in New York and the Land Title and Trust Building in Philadelphia, according to the line&rsquo;s National Register nomination."),
 ("What equipment is in the South Carolina Railroad Museum collection?",
  "The museum keeps more than 20 pieces of rolling stock in operating condition for its trains, including a 1924 dining car, 1954 coaches from Montreal, double-deck commuter cars, cabooses and an open-air car. The display collection includes Hampton &amp; Branchville No. 44, a 1927 Baldwin steam locomotive; the Seaboard Air Line business car Norfolk; the Pullman sleeping car Bizet; a Southern Railway post office car; a 45-ton Porter locomotive; and three circus dormitory cars."),
 ("Can you go inside the train cars at the South Carolina Railroad Museum?",
  "Yes, the display train is made of walk-through stationary cars that are part of the free museum, open with the gallery Wednesday through Saturday. Parts of the rail yard were closed for renovation through November 30, 2026, so check with the museum at (803) 635-9893 if a particular car matters to you."),
 ("When was the South Carolina Railroad Museum founded?",
  "The South Carolina Railroad Museum, Inc. was founded in 1973 by railroad enthusiasts from the Columbia and Charleston areas, to preserve and interpret railroading in South Carolina for future generations. Ten years later, in October 1983, the museum received the Rockton and Rion line, and the long reconstruction of its railroad began."),
 ("Is the South Carolina Railroad Museum wheelchair accessible?",
  "The museum has wheelchair ramps, restrooms and a train loading platform so the facilities are accessible to people with disabilities. Its historic Christmas cars are not fully ADA accessible, and access on the other trains is limited, so call (803) 635-9893 before booking if someone in your group needs help boarding."),
 ("Can I book a private charter at the South Carolina Railroad Museum?",
  "Yes. The museum offers school charters and private charters on request. Availability depends on the volunteer schedule, so call (803) 635-9893 or email info@scrm.org with your preferred dates and group size."),
 ("Is there a gift shop at the South Carolina Railroad Museum?",
  "Yes. The gift shop is open with the museum gallery, Wednesday through Saturday from 10 am to 4 pm, and shares space with the ticket office. Shopping there is one of the easiest ways to support the nonprofit, since the museum&rsquo;s admission is free and it relies on ride tickets, sales, memberships and donations."),
 ("How can I volunteer at the South Carolina Railroad Museum?",
  "Except for a part-time administrator, the museum is run entirely by volunteers, and it welcomes members, the public and school or work groups. Volunteers train as crew, ride as car hosts, work on track and equipment, staff the ticket office and gift shop, or help with events like the pumpkin, Santa and Easter trains. Use the volunteer form on scrm.org or call (803) 635-9893."),
 ("What train museums are near the South Carolina Railroad Museum?",
  "The South Carolina Cotton Museum in Bishopville is about 48 miles away, and Aiken&rsquo;s Train Museum in the rebuilt Aiken Railroad Depot is about 65 miles away. Hamlet Depot and Museums in North Carolina is about 87 miles away, and the Anderson County Museum is about 90 miles to the west."),
]
faq_html = (f'<h2 id="faq">South Carolina Railroad Museum: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">'
            + "".join(f'<details id="faq-{i}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ, 1)) + "</div>")
back = '\n\n<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-south-carolina"><span aria-hidden="true">&larr;</span> All train museums in South Carolina</a></nav>\n'

# ---------- structured data ----------
plain = lambda x: re.sub(r"\s+", " ", H.unescape(re.sub(r"<[^>]+>", "", x))).strip()
HERO = "https://cdn.filestackcontent.com/crop=dim:[0,0,2048,878]/jwhAv0uQ7CRbqKKjMwHs"
img = {"@type": "ImageObject", "url": HERO, "width": 2048, "height": 878,
       "caption": "Santa holding a strap of sleigh bells as he steps down from the door of one of the museum's double-deck coaches",
       "creditText": "South Carolina Railroad Museum"}
TITLE = "Winnsboro Train Ride 2026: South Carolina Railroad Museum"
DESC = "Winnsboro train rides at the South Carolina Railroad Museum in 2026: every Santa, pumpkin, Easter and summer train with dates, cars, live prices and history."
H1 = "South Carolina Railroad Museum Tickets and Schedule: Winnsboro Train Rides, Santa and Pumpkin Trains (2026)"
G = [n for n in ld["@graph"] if n.get("@type") != "Event"]
gone = {n.get("@id") for n in ld["@graph"] if n.get("@type") == "Event"}


def prune(v):
    if isinstance(v, dict):
        return {k: prune(x) for k, x in v.items() if not (isinstance(x, dict) and set(x) == {"@id"} and x["@id"] in gone)}
    if isinstance(v, list):
        return [prune(x) for x in v if not (isinstance(x, dict) and set(x) == {"@id"} and x["@id"] in gone)]
    return v


G = [prune(n) for n in G]
ld["@graph"] = G
byid = {n.get("@id"): n for n in G}
mu = byid[URL + "#museum"]
mu["isAccessibleForFree"] = True
mu["openingHoursSpecification"] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Wednesday", "https://schema.org/Thursday", "https://schema.org/Friday", "https://schema.org/Saturday"], "opens": "10:00", "closes": "16:00"}]
mu["priceRange"] = "Free museum; Christmas train tickets $25 to $32"
mu["currenciesAccepted"] = "USD"
mu["image"] = img
for p in mu.get("additionalProperty", []):
    if p.get("name", "").lower().startswith("hours"):
        p["value"] = "Gallery, display train, ticket office and gift shop: Wednesday to Saturday, 10 am to 4 pm (9:30 am on event days); closed major holidays and December 20, 2026 to January 5, 2027"
mu.setdefault("additionalProperty", []).extend([
    {"@type": "PropertyValue", "name": "Santa's North Pole Express fares 2026", "value": "Coach $25 for ages 3 and up, lap children under 3 free; Dining Car $30 for every rider"},
    {"@type": "PropertyValue", "name": "Santa's Twilight Express fare 2026", "value": "$32 for every rider, either seating"}])
op = byid[URL + "#operator"]
op["foundingDate"] = "1973"
op["description"] = "A volunteer-run nonprofit founded in 1973 by railroad enthusiasts from Columbia and Charleston; it has run the Rockton, Rion and Western Railroad on the former Rockton and Rion Railway, donated in October 1983, ever since."
trip = {"@type": "TouristTrip", "@id": URL + "#trip-blue-granite", "name": "Blue Granite Express",
        "description": "A narrated 90-minute summer train through the Fairfield County countryside from the South Carolina Railroad Museum in Winnsboro, mostly in the open-air car, past open fields, sharecropper cabin ruins and buildings made of the granite once hauled on this railroad. Saturdays, June through early September.",
        "touristType": "Families with children", "provider": {"@id": URL + "#operator"},
        "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": {"@id": URL + "#museum"}}]},
        "offers": {"@type": "Offer", "url": FH(665558).replace("&amp;", "&"), "priceCurrency": "USD", "availability": "https://schema.org/PreOrder", "seller": {"@id": URL + "#operator"}}}
G.append(trip)
wp = byid[URL]
wp.update({"name": TITLE, "description": DESC, "datePublished": PUB, "dateModified": PUB, "lastReviewed": PUB[:10], "primaryImageOfPage": img})
bp = byid[URL + "#post"]
bp.update({"headline": H1, "alternativeHeadline": TITLE, "description": DESC, "datePublished": PUB, "dateModified": PUB, "image": img, "thumbnailUrl": HERO,
           "citation": [SITE + "our-history", NRHP]})
fq = byid[URL + "#faq"]
fq["mainEntity"] = [{"@type": "Question", "name": plain(q), "acceptedAnswer": {"@type": "Answer", "text": plain(a)}} for q, a in FAQ]
ids = {n.get("@id") for n in G}
dangling = re.findall(r'\{"@id": "([^"]*#event-[^"]*)"\}', json.dumps(ld))
assert not dangling, dangling

# page-only styles: the fare table is a plain <div class="amx-tbl"> so the Worker stacks it into cards on phones (QA
# Dec 9: with an extra class it kept its table layout and ran past the column at 320 to 390px); on wider screens its
# words wrap, as on Heart of Dixie. The breadcrumb's current page gets the mute ink (axe, 3.9 to 1; the crumb sits
# outside .amx-page, so the rule does not name it)
PAGE_CSS = ('<style id="amx-css-scrm">.rtt-post.rtt-post #christmas .amx-tbl td{white-space:normal!important}'
            '.rtt-post.rtt-post #christmas .amx-tbl:not(.amx-tbl--stack) td:nth-child(3){font:400 14.5px/1.45 "Nunito",sans-serif!important;color:#5f554f}'
            '.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}'
            '.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}'
            '#people .amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}'
            '.amx-dos .amx-link,.amx-dos .amx-btn{margin-top:8px}'
            '.rtt-post.rtt-post .amx-only{margin:22px 0 0}'
            # QA Dec 9: the shared "Every train museum in South Carolina" button ran 15px past the column at 320px
            '.rtt-post.rtt-post .rtt-mp-more .rtt-post__btn{max-width:100%;box-sizing:border-box;white-space:normal;text-align:center}</style>')

# ---------- assemble ----------
main = ('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult amx-page">\n' + toc + KIDCTA + "\n" + xmas + "\n" + story + ONLY + "\n" + museum + "\n"
        + PHOTOS + "\n" + trips + "\n" + year + kids + "\n" + before + "\n" + people + "\n" + near + share + MORE + sources + faq_html + back + "</div>\n")
LD = lambda: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace("</", "<\\/") + "</script>"
out = top + main + "{LD}\n" + fonts + amx_css + "\n" + js + "\n\n" + rep_css + "\n" + PAGE_CSS + "\n" + XL
# reading time from the grown-ups' article (the kids' version and the gallery script are not read in one go)
words = len([w for w in re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style)\b[\s\S]*?</\1>", " ", main)).split() if re.search(r"\w", w)])
mins = max(3, round(words / 230))
out = out.replace("{MIN}", str(mins))
bp["wordCount"] = words; bp["timeRequired"] = f"PT{mins}M"
out = out.replace("{LD}", LD())
assert out.count('<script type="application/ld+json">') == 1
# house rules on the grown-ups' parts (the kids' section keeps its own voice)
mine = xmas + story + ONLY + museum + trips + year + kids + before + people + share + sources + faq_html
vis = H.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style|svg)\b[\s\S]*?</\1>|<!--[\s\S]*?-->", " ", mine)))
for bad in ["—", "–", "!", "magical", "Magical", "magic", "unforgettable", "nestled", "boasts", "in the heart of", "Amazon", " - "]:
    assert bad not in vis, (bad, vis[max(0, vis.find(bad) - 80):vis.find(bad) + 20])
for bad in ["rtt-s1", "rtt-look-inside", "rtt-mp-rally", "amazon.com", "/coloring-pages", "I ride a train in my book", "Bring Rally", "Travel writers"]:
    assert bad not in main, bad
for bad in ["rtt-s1", "rtt-look-inside", "rtt-mp-rally", "amazon.com", "I ride a train in my book", "Bring Rally"]:
    assert bad not in out.replace(LD(), ""), bad
open(sys.argv[2], "w").write(out)
print("old", len(src), hashlib.sha256(src.encode()).hexdigest()[:12], "new", len(out), "words", words, "faq", len(FAQ))
