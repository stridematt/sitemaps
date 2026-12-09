PUBLISH_AT = "2026-12-09T12:00:00-08:00"
# Napa Valley Wine Train (Napa, CA) to the Colebrookdale standard, Dec 9 2026 (museum agent, Viator variant).
# Like Buckingham Branch and the Pennsylvania Trolley Museum, this post had never been converted to the Arkansas &
# Missouri design (amx-page): it still had the old layout, the Rally "look inside" flip book, "Bring Rally along" with
# its Amazon card, and the coloring-page promo. This builder makes the amx body from the old one: every block the site
# scripts read (crumb, passport and share row, contact panel, highlights, nearby list, claim box, crosslinks, the
# structured data) is cut from the old body with a check that it occurs once, the A&M design system (fonts, amx-css,
# amx-js, amx-repair-css) is copied from the A&M post in this folder, and the words are new.
# The one difference from the FareHarbor guides: the Wine Train does not sell through FareHarbor (its own site books on
# its own checkout since 2026; its FareHarbor items show no dates), so the trips book through Rally's Viator partner
# links (account P00336553, campaign museum-napa-wine-train), and the Santa Train, which is on neither, links to the
# railroad's own page with no commission claim.
# Sources, read December 9, 2026:
#   winetrain.com: Preserving Napa's Rail Line, Our Story, Railcar Spotlight: Car 1100, FAQ, Our Experiences (each
#     journey's next date and starting price), Gourmet Express Lunch and Dinner, Vista Dome Lunch and Dinner, Legacy
#     Experience, Peppermint Tea, Santa Train Jolly Journeys, Getting to the Wine Train, Love Lock Bridge (via Preserving)
#   California Supreme Court, Napa Valley Wine Train, Inc. v. Public Utilities Com. (1990) 50 Cal.3d 370, filed March 19,
#     1990 (Stanford's SCOCAL text)
#   viator.com: the four Wine Train products below (Vista Dome Dinner's per-person price, December 9)
# Cut from the old page (only Wikipedia or nothing supported them): the $2.5 million price of the line, the $20 million
# track rebuild, the Denver and Rio Grande Western and its Ski Train, air conditioning and four inches of concrete in the
# floors, Vincent DeDomenico's death in October 2007 and Gregory McManus as CEO, Brooks Street, the Milwaukee Road and
# the million miles, the Ringling Bros. circus shop, the 2013 generator car with its lowered roof, the Alco FPA-4s,
# Montreal Locomotive Works, Canadian National, Via Rail and locomotive 73 on natural gas, the Knoxville Locomotive Works
# units of November 2023, St. Helena stops "since 2009", 320 seats, the reporting mark NVRR, the Union Pacific and
# California Northern connections. Corrected: the railroad was bought in 1987 by the company Dr. Alvin Lee Block founded,
# with Vincent DeDomenico as its president and CEO (not "formed by DeDomenico"); Noble House bought it at the start of
# 2016 (not 2015); the main train is seven passenger cars, a kitchen car and two power cars (not nine cars); the railroad
# now states its family policy and children's fare (the old page said it did not).
# Usage: python3 napa-valley-wine-train-california.model.py (reads <slug>.prev.html, writes <slug>.html)
import hashlib, html as H, json, os, re

SLUG = "napa-valley-wine-train-california"
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, SLUG + ".prev.html")).read()
AM = open(os.path.join(HERE, "arkansas-and-missouri-railroad-springdale.html")).read()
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
OLD_MAP = "https://www.google.com/maps/search/?api=1&amp;query=Napa%20Valley%20Wine%20Train%2C%20McKinstry%20Street%2C%20Napa%2C%20CA"
NEW_MAP = "https://www.google.com/maps/search/?api=1&amp;query=Napa%20Valley%20Wine%20Train%2C%201275%20McKinstry%20Street%2C%20Napa%2C%20CA%2094559"
for a, b, n in [(OLD_MAP, NEW_MAP, 2), (">McKinstry Street, Napa, CA<", ">1275 McKinstry Street, Napa, CA 94559<", 1),
                ("Museum website<span", "Railroad website<span", 1),
                ('<li><span>Website</span>', '<li><span>Phone</span><a href="tel:+18004274124">800-427-4124</a></li><li><span>Website</span>', 1)]:
    assert contact.count(a) == n, a; contact = contact.replace(a, b)
near = one(src, '<ul class="rtt-mp-near"', "</ul>")
route_more = one(src, '<div class="rtt-route-more">', "</ul></div>")
claim = one(src, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', "</p></div>")
xl = one(src, "<!-- rtt-crosslinks -->", "<!-- /rtt-crosslinks -->")
ld = json.loads(one(src, '<script type="application/ld+json">', "</script>")[len('<script type="application/ld+json">'):-len("</script>")])
old_hl = one(src, '<ul class="rtt-mp-hl" role="list">', "</ul>")
for a, b in [("<li>Early 1900s Pullman dining cars</li>", "<li>Pullman dining cars built 1915 to 1917</li>"),
             ("<li>1952 Milwaukee Road Super Dome car</li>", "<li>A 1952 Super Dome, one of 10 built</li>"),
             ("<li>Operating since the late 1980s</li>", "<li>First passengers September 16, 1989</li>"),
             ("<li>Natural gas powered Alco locomotive</li>", "<li>A rail line built in 1864</li>")]:
    assert old_hl.count(a) == 1, a; old_hl = old_hl.replace(a, b)
lede = one(src, '<p class="rtt-post__lede">', "</p>")
OLD_LEDE = ("on a former Southern Pacific branch, serving meals aboard Pullman dining and lounge cars built in the early 1900s "
            "and a dome car that logged more than a million miles on the Milwaukee Road.")
assert lede.count(OLD_LEDE) == 1
lede = lede.replace(OLD_LEDE, "on the valley&rsquo;s 1864 rail line, serving meals cooked on board in Pullman dining cars "
                    "built between 1915 and 1917 and in a 1952 Super Dome, one of 10 ever built.")
lede = lede.replace("from Napa to St. Helena", "from downtown Napa to St. Helena")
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
     'NAMES={"santa-2027":"Santa Train 2027","peppermint":"Peppermint Tea","dining":"Lunch and dinner trains","legacy":"The Legacy Experience and winery trips"}'),
    ('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"',
     'var U="' + URL + '",T="Napa Valley Wine Train: the Santa Train, lunch, dinner and Vista Dome trips, and what each costs"'),
    ('museum:"arkansas-missouri"', 'museum:"napa-wine-train"'),
    ('item_id:"arkansas-missouri"', 'item_id:"napa-wine-train"'),
    ('city:"Springdale"', 'city:"Napa"'), ('b.set("city","Springdale")', 'b.set("city","Napa")'),
    ('state:"Arkansas"', 'state:"California"'), ('b.set("state","Arkansas")', 'b.set("state","California")'),
    ('b.set("gate_version","amx-1")', 'b.set("gate_version","amx-nvwt-1")'),
    ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","ca-napa")'),
    ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Napa Valley Wine Train")'),
    ('b.set("town","Springdale")', 'b.set("town","Napa")'),
    ('ride:"ar-springdale"', 'ride:"ca-napa"'),
    ('"The trips, cars and fares for the A&M train: "', '"The Santa Train, the lunch, dinner and Vista Dome trips and what each costs on the Napa Valley Wine Train: "'),
]:
    n = js.count(a); assert n >= 1, a[:60]; js = js.replace(a, b)
assert "arkansas" not in js.lower() and "springdale" not in js.lower()

# ---------- links ----------
VQ = "?pid=P00336553&amp;mcid=42383&amp;medium=link&amp;campaign=museum-napa-wine-train"
VIATOR = {
    "lunch": "https://www.viator.com/tours/Napa-and-Sonoma/Napa-Valley-Wine-Train/d914-5850TRAIN",
    "dome-lunch": "https://www.viator.com/tours/Napa-and-Sonoma/Napa-Valley-Wine-Train-Vista-Dome-Car/d914-5850P11",
    "dinner": "https://www.viator.com/tours/Napa-and-Sonoma/Napa-Valley-Wine-Train/d914-5850DINNERTRAIN",
    "dome-dinner": "https://www.viator.com/tours/Napa-and-Sonoma/Napa-Valley-Wine-Train-Vista-Dome-Dinner/d914-5850P19",
}


def vi(key, what):
    return (f'<a class="amx-btn amx-btn--go" href="{VIATOR[key]}{VQ}" target="_blank" rel="sponsored noopener" data-partner="viator" '
            f'data-place="museum-book" data-ke-skip data-no-rbo data-amx-book="viator-{key}">See dates and prices on Viator'
            f'<span class="rtt-sr"> for the {what} (opens in a new tab)</span></a>')


WT = "https://www.winetrain.com/"


def rr(path, label):
    """a plain link to the railroad's own page: no commission, labeled as the railroad's site"""
    return f'<a class="amx-link" href="{WT}{path}" target="_blank" rel="noopener">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>'


def ext(url, label):
    return f'<a href="{url}" target="_blank" rel="noopener">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>'


FS = lambda h, w=1200: f"https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:{w}/output=format:jpg,quality:80/{h}"
UP = WT + "wp-content/uploads/"
RIDE = "/christmas-train-rides/california/wine-trains-santa-train-jolly-journeys-napa"
NOTE_V = f'<p class="amx-note">Dates checked {CHECKED}. The Viator buttons open Viator in a new tab, and Rally may earn a commission at no cost to you.</p>'
NOTE_S = f'<p class="amx-note">Dates checked {CHECKED}. The Santa Train and Peppermint Tea book only on the Wine Train&rsquo;s own site, and Rally earns nothing from them.</p>'

# ---------- top: crumb, meta, lede, badges, passport and share ----------
badges = ('<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Dining train on an 1864 rail line</span>'
          '<span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mp-status">The Santa Train on select December evenings '
          'and December 21 to 23; lunch trains through the season</span></p>')
top = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="CA">\n'
       + crumb + '<p class="rtt-post__meta"><span>Napa, California &middot; Updated December 9, 2026 &middot; {MIN} min read</span></p>'
       + lede + badges + row + "</div>\n")

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
       '<li><a href="#christmas">The Santa Train and Peppermint Tea</a></li>'
       '<li><a href="#story">From Sam Brannan&rsquo;s resort line to the Wine Train</a></li>'
       '<li><a href="#museum">The cars and the route</a></li>'
       '<li><a href="#trips">Lunch, dinner and Vista Dome trips</a></li>'
       '<li><a href="#cars">What each journey costs</a></li><li><a href="#year">The Wine Train&rsquo;s year and alerts</a></li>'
       '<li><a href="#kids">Which ride for which kid</a></li><li><a href="#before">Know before you go</a></li>'
       '<li><a href="#people">Who runs the Wine Train today</a></li>'
       '<li><a href="#nearby">More rail outings from Napa</a></li><li><a href="#faq">Questions families ask</a></li></ol></nav>')

# ---------- Christmas ----------
xmas = f'''<section class="rtt-mp-sec amx amx-trips amx-xmas" id="christmas" aria-labelledby="nvwt-xmas-h" data-teaser="Santa at the station, then cocoa and a cookie or a family dinner on board, on select evenings and three December afternoons."><h2 id="nvwt-xmas-h">The Santa Train and Peppermint Tea, December 2026</h2>
<p>In December the Wine Train becomes the Santa Train, which the railroad calls its Santa Train Jolly Journeys. Every journey starts at the McKinstry Street station with hot cider, mischievous elves, a postcard-to-Santa station and a photo with Santa and Mrs. Claus, then rolls up the valley and back for about two hours. There are four ways to ride: Santa&rsquo;s Cookie Car, with cocoa or cider, a fresh-baked cookie and a visit from Santa, and three dinner cars, each with a three-course kid-friendly dinner and a table-side visit from Santa. Every ticket includes a printed and digital photo with Santa. On December 9 the railroad&rsquo;s calendar showed the next journeys with seats on December 10, 11 and 16.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas" id="ride-santa-train-evening"><div class="amx-trip__n"><b>10</b><span>Dec</span></div><div class="amx-trip__b"><h3>The Santa Train, evening journeys</h3><p class="amx-trip__k">Select evenings in December 2026, from 1275 McKinstry Street, Napa: check-in from 4:00 pm, boarding about 5:25 pm, departure 6:10 pm, back about 8:00 pm</p><p>Santa&rsquo;s Cookie Car is the short, simple choice. The Gourmet Holiday Express serves its dinner in an antique Pullman dining car, Jingle on the Rails in a Pullman lounge car, and the Very Merry Vista Dome up in the glass-domed dining car. The dinner menus have a children&rsquo;s choice, and parents can buy wine at the station caf&eacute; before boarding. A share of the proceeds from select journeys goes to Napa Firewise, and the station collects gifts for Expressions of Hope Napa.</p><p class="amx-trip__fare"><b>From $143.59</b> projected price a person in Santa&rsquo;s Cookie Car, from $213.44 for the Gourmet Holiday Express or Jingle on the Rails and from $266.48 in the Very Merry Vista Dome, fees included: the railroad&rsquo;s starting prices on December 9, which change with demand. Select the railroad&rsquo;s link below for live prices.</p><div class="amx-trip__act">{rr("our-experiences/santa-train-jolly-journeys/", "Dates and seats on the railroad&rsquo;s site")}<a class="amx-link" href="{RIDE}">The Santa Train in Napa: our full guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas" id="ride-santa-train-afternoon"><div class="amx-trip__n"><b>21</b><span>Dec</span></div><div class="amx-trip__b"><h3>The Santa Train, afternoon journeys</h3><p class="amx-trip__k">December 21, 22 and 23, 2026: check-in from 10:15 am, boarding about 11:45 am, departure 12:25 pm, back about 2:25 pm</p><p>The railroad calls these Afternoons All Aglow: the same visits from Santa in daylight, with views over the winter vineyards. For younger children they are the gentler choice, home well before dinner. The railroad says these seats are limited.</p><p class="amx-trip__fare"><b>From $143.59</b> projected price a person, with the same four cars and starting prices as the evening journeys, fees included. Select the railroad&rsquo;s link below for live prices.</p><div class="amx-trip__act">{rr("our-experiences/santa-train-jolly-journeys/", "Afternoon seats on the railroad&rsquo;s site")}<a class="amx-link" href="{RIDE}">Santa Train dates and times in Napa</a></div></div></li>
<li class="amx-trip" id="ride-peppermint-tea"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b"><h3>Peppermint Tea</h3><p class="amx-trip__k">Weekends in December 2026, ages 10 and older: check-in 10:30 am, departure 11:30 am, about three hours</p><p>A holiday afternoon tea on the train: seasonal teas including peppermint, a demitasse of soup and a small salad, finger sandwiches, scones and holiday treats, in a vintage car decorated for the season. The railroad pitches it at older children, teens and adults. On December 9 the next date was Saturday, December 12.</p><p class="amx-trip__fare"><b>From $354.02</b> projected price a person, fees included: the railroad&rsquo;s starting price on December 9. Select the railroad&rsquo;s link below for live prices.</p><div class="amx-trip__act">{rr("our-experiences/peppermint-tea/", "Peppermint Tea on the railroad&rsquo;s site")}</div></div></li>
</ol>
<figure class="amx-ph"><img src="{FS("vXk8di0VSExmfWgWyYFw")}" width="1200" height="881" alt="A Pullman dining car set for the holidays, with garland and ornaments over the window, poinsettias and red ribbon on white tablecloths" loading="lazy" decoding="async"><figcaption>A dining car dressed for the Gourmet Holiday Express. <span>Photo: Napa Valley Wine Train</span></figcaption></figure>
{NOTE_S}</section>'''

# ---------- History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="nvwt-story-h" data-teaser="A gold rush millionaire&rsquo;s 1864 line to his Calistoga hot springs, a railroad saved from abandonment, and a 4 to 3 court fight."><h2 id="nvwt-story-h">From Sam Brannan&rsquo;s resort line to the Wine Train</h2>
<p>The tracks are older than most of Napa&rsquo;s wineries. Samuel Brannan made his fortune in the gold rush selling mining supplies, and the railroad counts him as California&rsquo;s first millionaire. In 1861 he bought 2,000 acres at the north end of the valley and named the place Calistoga, and around his new resort, its store and its main street he built a depot. By 1864 he had finished the Napa Valley Railroad, which carried visitors from the San Francisco Bay ferry boats at Vallejo to his hot springs. Brannan&rsquo;s money troubles caught up with him, and in 1869 the line was sold in foreclosure to the California Pacific. Southern Pacific took it over in 1885 and ran passengers and farm freight up the valley for half a century.</p>
<h3 class="amx-h3">Saved from abandonment</h3>
<p>Cars took the passengers away, and the last passenger trains ran in the 1930s. In 1960 Southern Pacific gave up the line north of St. Helena to Calistoga, and by the early 1980s it was down to about one freight train a week. A group of valley residents formed the Society for the Preservation of the Napa County Railroad to save it; they could not, but they inspired Dr. Alvin Lee Block to found Napa Valley Wine Train Inc. When Southern Pacific asked federal regulators in 1985 to let it abandon the 21 miles from Rocktram, at the south end of the valley, to Krug, near St. Helena, the new company offered to buy it instead. Block&rsquo;s search for investors led to Vincent DeDomenico, a San Francisco businessman whose family had once owned Ghirardelli Chocolate; he bought most of the company&rsquo;s shares in 1987 and became its president, and the line changed hands that April. On January 10, 1988, the railroad ran its first freight, two carloads of furniture from Utah and Illinois for a Napa Valley vintner, and in February six carloads of wine vats for another.</p>
<h3 class="amx-h3">The Wine Train and the court fight</h3>
<p>The plan for a passenger train met a storm of protest. The Cities of Napa and St. Helena, the Town of Yountville, the County of Napa and the Napa Valley Vintners Association asked the state Public Utilities Commission to require an environmental review first, and in 1988 it ordered the railroad not to start passenger service until it had one. Meanwhile the company bought and restored old Pullman cars, hired cooks, servers, engineers and conductors, and on September 16, 1989, the first Napa Valley Wine Train left Napa with four cars, among them car 1100, a Pullman built in 1917 for the Northern Pacific&rsquo;s first-class trains. On March 19, 1990, the California Supreme Court annulled the commission&rsquo;s order, 4 to 3, ruling that state law exempts passenger service on a rail line already in use from that review. Only two families have owned the Wine Train since: the DeDomenicos, and the Colees of Noble House Hotels &amp; Resorts, which bought it at the start of 2016.</p>
<figure class="amx-ph"><img src="{UP}2025/05/NVWT_Locomotive_2023-95-scaled.jpg" width="2560" height="1706" alt="The Wine Train&rsquo;s cream, green and burgundy locomotive 1864 beside the Welcome to Napa Valley sign, with yellow fall vineyards and hills behind" loading="lazy" decoding="async"><figcaption>Locomotive 1864, named for the year the line was finished, at the Napa Valley welcome sign. <span>Photo: Napa Valley Wine Train</span></figcaption></figure>
<p class="amx-note">History from the Wine Train&rsquo;s Preserving Napa&rsquo;s Rail Line, Our Story and Car 1100 pages and its FAQ, and the California Supreme Court&rsquo;s opinion in Napa Valley Wine Train, Inc. v. Public Utilities Commission (1990) 50 Cal.3d 370, read {CHECKED}.</p></section>'''

only = ('<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mu-k rtt-mp-unique__k">Only here</p><h2 id="only-here">A kitchen on rails, on a line built for tourists</h2>'
        '<p>Brannan built this railroad in 1864 to bring visitors up the valley in style, and that is still its job. Every meal is cooked on board in a kitchen car while the train runs, and between courses riders may walk the train and, when the crew allows, look in on the cooks.</p></aside>')

# ---------- The cars and the route ----------
dm = ('<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on the Wine Train"><div class="rtt-mp-dm"><p class="rtt-mu-k">Don&rsquo;t miss</p><ol class="rtt-mp-dm__list" role="list">'
      '<li><b>The Vista Dome</b><span>A 1952 Super Dome, one of 10 ever built, with its dining room upstairs under curved glass.</span></li>'
      '<li><b>Car 1100</b><span>A Pullman from 1917, built for the Northern Pacific, and one of the four cars on the very first Wine Train.</span></li>'
      '<li><b>The kitchen car</b><span>Your meal is cooked here as the train rolls; on many trips you may stop by and watch.</span></li>'
      '<li><b>The Love Lock Bridge</b><span>It joins the station to the boarding platform; couples leave a lock on it.</span></li></ol></div></aside>')
museum = f'''<section class="rtt-mp-sec amx" id="museum" aria-labelledby="nvwt-see-h" data-teaser="Pullman cars from 1915 to 1917, a 1952 glass-domed car, and 36 miles of vineyards from Napa to St. Helena and back."><h2 id="nvwt-see-h">The cars and the route</h2>
<p>The Wine Train runs two trains. The main one is usually seven restored passenger cars, an onboard kitchen car and two power cars, pulled by one or two locomotives; it carries the Gourmet Express, Vista Dome, tea and dinner trips and the Santa Train. The smaller Legacy train has two passenger cars and an open-air observation car. The dining cars are Pullmans built between 1915 and 1917, finished in Honduran mahogany with brass, etched glass partitions between the tables and big picture windows. The Vista Dome is a 1952 Super Dome, one of 10 ever built, with second-floor booths under curved glass. Every party gets its own table, set for two or four.</p>
<p>Trains leave from the station at 1275 McKinstry Street in Napa&rsquo;s Oxbow District, five minutes from downtown, and head north through Oak Knoll, Yountville, Oakville and Rutherford to St. Helena and back, a 36-mile round trip alongside Highway 29. The crew tells the stories of the valley and its landmarks on the way. Lunch trips go all the way to St. Helena; the Gourmet Express dinner turns back at Rutherford, and the Santa Train at Yountville.</p></section>{dm}'''

# ---------- Lunch, dinner and dome trips ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="nvwt-trips-h" data-teaser="Three-hour lunches in a 1915 Pullman or the Vista Dome, two-and-a-half-hour dinners, and the six-hour Legacy winery day."><h2 id="nvwt-trips-h">Lunch, dinner and Vista Dome trips</h2>
<p>The railroad&rsquo;s regular departures are at 10:15 am, 11:30 am and 6:20 pm, and it takes same-day and walk-up riders when there is room. Four of its trips also sell on Viator, each with its own calendar. In the Christmas season the evenings belong to the Santa Train: on December 9 the railroad&rsquo;s calendar showed no regular dinner trains in the next 30 days.</p>
<ol class="amx-list" role="list">
<li class="amx-trip" id="ride-gourmet-express-lunch"><div class="amx-trip__n"><b>3</b><span>hours</span></div><div class="amx-trip__b"><h3>Gourmet Express Lunch</h3><p class="amx-trip__k">Check-in 10:30 am, departure 11:30 am, back about 2:30 pm; Napa to St. Helena and back; on December 9 the next date was December 10</p><p>The trip that started it all in 1989: three courses, made to order in the kitchen car, at your own table in a restored 1915 Pullman dining car, with a welcome glass of sparkling wine, coffee and tea. The railroad calls it the best first ride for families, with a children&rsquo;s fare. Viator sells it as the Wine Train to St. Helena with Gourmet Lunch.</p><p class="amx-trip__fare"><b>From $248.80</b> projected price a person, fees included; children 12 and under $135.36, and babies on a parent&rsquo;s lap ride free (the railroad&rsquo;s prices on December 9). Select the button below to see dates and prices on Viator.</p><div class="amx-trip__act">{vi("lunch", "Gourmet Express Lunch")}</div></div></li>
<li class="amx-trip" id="ride-vista-dome-lunch"><div class="amx-trip__n"><b>4</b><span>courses</span></div><div class="amx-trip__b"><h3>Vista Dome Lunch</h3><p class="amx-trip__k">Check-in 10:30 am, departure 11:30 am, back about 2:30 pm; on December 9 the next date was December 10</p><p>The same three hours to St. Helena and back, with your table upstairs in the Vista Dome, in plush booths under the glass, and a four-course lunch from the dome&rsquo;s own kitchen. Between courses you can walk down to the other cars.</p><p class="amx-trip__fare"><b>From $431.96</b> projected price a person, fees included, sold for two or more (the railroad&rsquo;s price on December 9). Select the button below to see dates and prices on Viator.</p><div class="amx-trip__act">{vi("dome-lunch", "Vista Dome Lunch")}</div></div></li>
<li class="amx-trip" id="ride-gourmet-express-dinner"><div class="amx-trip__n"><b>3</b><span>courses</span></div><div class="amx-trip__b"><h3>Gourmet Express Dinner</h3><p class="amx-trip__k">Departure 6:20 pm, about two and a half hours, Napa to Rutherford and back</p><p>Three courses from locally sourced ingredients in a restored 1915 Pullman dining car as the valley turns gold and then dark, with a welcome glass of sparkling wine. Guests may walk the train and visit the kitchen while the chefs work. Viator sells it as the Wine Train Ride with Gourmet Dinner.</p><div class="amx-trip__act">{vi("dinner", "Gourmet Express Dinner")}</div></div></li>
<li class="amx-trip" id="ride-vista-dome-dinner"><div class="amx-trip__n"><b>4</b><span>courses</span></div><div class="amx-trip__b"><h3>Vista Dome Dinner</h3><p class="amx-trip__k">Departure 6:20 pm, about two and a half hours</p><p>A four-course dinner upstairs in the 1952 Super Dome, with mahogany, brass and etched glass around you and the evening sky above. The railroad pitches it at couples and at visitors ending a day in the valley.</p><p class="amx-trip__fare"><b>From $416.68</b> projected price a person (Viator&rsquo;s price on December 9). Select the button below to see dates and prices on Viator.</p><div class="amx-trip__act">{vi("dome-dinner", "Vista Dome Dinner")}</div></div></li>
<li class="amx-trip" id="ride-railroad-only"><div class="amx-trip__n"><b>6</b><span>hours</span></div><div class="amx-trip__b"><h3>Winery days and wine journeys, on the railroad&rsquo;s site</h3><p class="amx-trip__k">Not on Viator: book these with the railroad</p><p>The Legacy Experience is the Wine Train&rsquo;s six-hour winery day on its smaller train with the open-air car: a four-course meal, about 11 tastings, stops at Charles Krug and V. Sattui and a tasting at the Napa Valley welcome sign (from $566.36 a person, next date December 10). Grgich Hills Estate Tasting adds a seated tasting at the winery to a three-hour lunch trip (from $408.33), and Tasting on the Rails pairs seven courses with seven wines (from $412.05, next date December 19). On New Year&rsquo;s Eve, Midnight in Paris is a six-hour celebration for ages 21 and older (from $593.02). The Murder Mystery Dinner returns on April 24 and Afternoon Tea with Chandon on April 1.</p><div class="amx-trip__act">{rr("our-experiences/legacy-experience/", "The Legacy Experience on the railroad&rsquo;s site")}{rr("our-experiences/", "Every journey on the railroad&rsquo;s site")}</div></div></li>
</ol>
<figure class="amx-ph"><img src="{FS("qIubeu1jS1iHSVoL2ErY")}" width="1080" height="661" alt="A couple toasting with sparkling wine at a table upstairs in the Vista Dome, with curved glass windows and red booths around them" loading="lazy" decoding="async"><figcaption>Upstairs in the Vista Dome. <span>Photo: Napa Valley Wine Train</span></figcaption></figure>
{NOTE_V}</section>'''

# ---------- Fares ----------
cars = f'''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="nvwt-cars-h" data-teaser="Every journey&rsquo;s starting price in one table, fees included, from the Santa Train&rsquo;s cookie car to the six-hour Legacy day."><h2 id="nvwt-cars-h">What each journey costs</h2>
<p>The Wine Train prices by demand: the same trip costs more on a busy date, and booking early gets the best choice of dates and fares. Every mandatory fee, including the event fee that pays the onboard crew, is in the first price the railroad shows, and tipping is only customary on drinks you buy on board. The train is cashless.</p>
<h3 class="amx-h3" id="fares">Every starting price in one table</h3>
<div class="amx-tbl" tabindex="0" role="region" aria-label="Napa Valley Wine Train starting prices"><table><caption class="rtt-sr">Napa Valley Wine Train starting prices a person, fees included, from the railroad&rsquo;s site (and Viator for the Vista Dome Dinner), checked {CHECKED}</caption><thead><tr><th scope="col">Journey</th><th scope="col">From, a person</th><th scope="col">Who can ride</th></tr></thead><tbody>
<tr><th scope="row">Santa Train: Santa&rsquo;s Cookie Car</th><td>$143.59</td><td>All ages</td></tr>
<tr><th scope="row">Santa Train: Gourmet Holiday Express or Jingle on the Rails</th><td>$213.44</td><td>All ages</td></tr>
<tr><th scope="row">Santa Train: Very Merry Vista Dome</th><td>$266.48</td><td>All ages</td></tr>
<tr><th scope="row">Peppermint Tea (December weekends)</th><td>$354.02</td><td>Ages 10 and older</td></tr>
<tr><th scope="row">Gourmet Express Lunch</th><td>$248.80; children 12 and under $135.36</td><td>All ages; lap babies free</td></tr>
<tr><th scope="row">Vista Dome Lunch</th><td>$431.96</td><td>Sold for two or more</td></tr>
<tr><th scope="row">Vista Dome Dinner</th><td>$416.68 on Viator</td><td>See the booking page</td></tr>
<tr><th scope="row">Grgich Hills Estate Tasting</th><td>$408.33</td><td>See the booking page</td></tr>
<tr><th scope="row">Tasting on the Rails</th><td>$412.05</td><td>See the booking page</td></tr>
<tr><th scope="row">The Legacy Experience</th><td>$566.36</td><td>See the booking page</td></tr>
<tr><th scope="row">Midnight in Paris (New Year&rsquo;s Eve)</th><td>$593.02</td><td>Ages 21 and older</td></tr>
</tbody></table></div>
<p class="amx-note">Starting prices as the railroad&rsquo;s site showed them on {CHECKED}, for the next date on sale; the Gourmet Express Dinner had no date in the next 30 days and so no price. The booking pages have the live fares.</p></section>'''

# ---------- The year and the alerts ----------
year = '''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="nvwt-year-h" data-teaser="Lunch trains most of the year, the Valentine&rsquo;s train in February, the Murder Mystery from April, and the Santa Train in December."><h2 id="nvwt-year-h">The Wine Train&rsquo;s year</h2>
<p>The lunch and Vista Dome trips and the Legacy winery day run through most of the year; the seasonal trains come and go around them.</p>
<ul class="amx-cal" role="list"><li><b>Winter</b><span>The Love Line, a Valentine&rsquo;s train, from February 1; dinner trains return after the Christmas season</span></li><li><b>Spring</b><span>Afternoon Tea with Chandon from April 1 and the Murder Mystery Dinner from April 24</span></li><li><b>Harvest</b><span>The Grape Stomp at Grgich Hills, for ages 21 and older</span></li><li><b>November</b><span>Thanksgiving journeys, for all ages</span></li><li><b>December</b><span>The Santa Train, Peppermint Tea on weekends and Midnight in Paris on New Year&rsquo;s Eve</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="nvwt-alert-h"><h3 id="nvwt-alert-h">Hear first when new dates open</h3><p>Santa Train seats go early, and the railroad&rsquo;s prices rise as dates fill. Tick what your family would ride and we will send one short email when those dates open.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="santa-2027" checked><span>Santa Train 2027</span></label><label><input type="checkbox" name="s" value="peppermint"><span>Peppermint Tea</span></label><label><input type="checkbox" name="s" value="dining"><span>Lunch and dinner trains</span></label><label><input type="checkbox" name="s" value="legacy"><span>The Legacy Experience and winery trips</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a guide for train families, not by the railroad. One click takes you off the list. <a href="/privacy">How we handle your email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="nvwt-kids-h" data-teaser="The Santa Train is for all ages, the Gourmet Express Lunch has a children&rsquo;s fare, and Peppermint Tea starts at age 10."><h2 id="nvwt-kids-h">Which ride for which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 4</b><span>An afternoon Santa Train on December 21, 22 or 23: about two hours, in daylight, and back before dinner.</span></li><li><b>4 to 9</b><span>The Santa Train in Santa&rsquo;s Cookie Car or a dinner car with its children&rsquo;s menu, or the Gourmet Express Lunch at the children&rsquo;s fare.</span></li><li><b>10 and up</b><span>Peppermint Tea in December, or a Vista Dome lunch upstairs under the glass.</span></li></ul>
<p>The railroad welcomes all ages and calls the Gourmet Express Lunch the best introduction for families: children 12 and under ride at a lower fare, and babies on a parent&rsquo;s lap ride free. It suggests the Santa Train for younger children and the tea and Vista Dome trips for older children and teens who enjoy dressing up for a grown-up meal. Every trip is a seated meal of two and a half to three hours, so bring something quiet for the table; between courses you may walk the train, and young train fans can look for the kitchen car and the stairs up to the dome. Some trips are for adults only: the Grape Stomp and Midnight in Paris are for ages 21 and older.</p></section>'''

glance = ('<div class="rtt-mp-panel amx-glance"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Napa Valley Wine Train at a glance</p><dl>'
          '<dt>Hours</dt><dd>Station office 8:00 am to 5:00 pm; regular departures at 10:15 am, 11:30 am and 6:20 pm</dd>'
          '<dt>Admission</dt><dd>Santa Train from $143.59; Gourmet Express Lunch from $248.80, children 12 and under $135.36; Vista Dome Lunch from $431.96; fees included, prices change with demand</dd>'
          '<dt>Train rides</dt><dd>A 36-mile round trip from Napa to St. Helena with a meal cooked on board, about three hours at lunch and two and a half at dinner</dd>'
          '<dt>Seasonal events</dt><dd>The Santa Train, Peppermint Tea, Midnight in Paris, The Love Line, Thanksgiving, the Grape Stomp, the Murder Mystery Dinner</dd>'
          '<dt>Plan for</dt><dd>About four hours with check-in for a lunch trip; about two hours on board for the Santa Train, plus the station party</dd>'
          '<dt>Best for</dt><dd>Families at Christmas, special occasions, rail fans who like vintage cars</dd>'
          '<dt>Best ages</dt><dd>All ages on the Santa Train and the Gourmet Express Lunch; 10 and up for Peppermint Tea</dd>'
          f'</dl><p class="rtt-mp-checked">Hours and prices as the railroad posts them, checked {CHECKED}. Confirm before you go.</p>{old_hl}</div>{contact}</div>')

before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="nvwt-before-h" data-teaser="Park at the McKinstry Street station, allow time for check-in and the bridge to the platform, and expect steep steps up to the cars."><h2 id="nvwt-before-h">Know before you go</h2>
<div class="amx-depots"><div><h3>McKinstry Street station</h3><p>1275 McKinstry Street, Napa, CA 94559, in the Oxbow District five minutes from downtown Napa. From Highway 29 take the Lincoln Avenue exit, go east on Lincoln, turn right on Soscol Avenue, left at the light onto McKinstry Street and right into the station driveway to park. The station has a caf&eacute;, a wine and gift shop and photo spots, and the Oxbow Public Market is a short walk away.</p><a class="amx-link" href="{NEW_MAP}" target="_blank" rel="noopener">Directions to the station<span class="rtt-sr"> (opens in a new tab)</span></a></div><div><h3>Reservations</h3><p>Book on the railroad&rsquo;s site, by phone at 800-427-4124 or in person at the station; same-day riders are welcome when there are seats. The station office is open 8:00 am to 5:00 pm, 707-253-2111.</p>{rr("faq/", "The railroad&rsquo;s questions and answers")}</div></div>
<ul class="amx-dos" role="list"><li><b>Arrive early.</b> Check-in opens about an hour before departure, and there is a walk from the station across the bridge to the platform.</li><li><b>Steep steps:</b> boarding means climbing a set of steep stairs, the tallest about 9.5 inches. The cars are antiques built long before modern accessibility standards; the railroad has a transfer chair and asks guests with access needs to call 800-427-4124 before booking.</li><li><b>Your own table:</b> every party sits at its own table for two or four; larger groups get tables side by side.</li><li><b>No outside food.</b> You may bring your own bottle of wine for a corkage fee. The kitchen can cook vegetarian, vegan, gluten-free and dairy-free meals.</li><li><b>No dress code.</b> Many riders dress up; wear what is comfortable, with layers in winter.</li><li><b>Cashless:</b> the train takes cards only, and the fees are already in the ticket price.</li></ul>
{glance}</section>'''

people = '''<section class="rtt-mp-sec amx" id="people" aria-labelledby="nvwt-people-h" data-teaser="Owned and run by Noble House Hotels &amp; Resorts since 2016, with a platform memorial to the people who built the Wine Train."><h2 id="nvwt-people-h">Who runs the Wine Train today</h2><p>The Napa Valley Wine Train is owned and run by Noble House Hotels &amp; Resorts, the Colee family&rsquo;s company, which bought it at the start of 2016; before that it was the DeDomenicos&rsquo;. It is a business, not a volunteer museum, and its crews are cooks, servers, engineers and conductors. On the station platform, a plaque and commemorative spikes driven into the west track remember people who gave their working lives to the train. Each December the Santa Train gives part of its proceeds from select journeys to Napa Firewise and collects gifts for Expressions of Hope Napa, a custom the railroad says goes back more than 30 years, and the Napa Valley Vine Trail, a free walking and cycling path, runs beside the rails.</p></section>'''

nearby_html = one(src, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', "</section>")
for a, b, n in [('<a href="/museums/river-fox-train-west-sacramento-california">Sacramento RiverTrain</a>',
                 '<a href="/museums/river-fox-train-west-sacramento-california">River Fox Train</a>, once the Sacramento RiverTrain,', 1),
                ('<b>Sacramento RiverTrain</b>', '<b>River Fox Train</b>', 1),
                ('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">',
                 '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby" data-teaser="The Western Railway Museum is about 21 miles away, the San Francisco streetcars and cable cars about 36.">', 1)]:
    assert nearby_html.count(a) == n, a; nearby_html = nearby_html.replace(a, b)

HERO = "https://cdn.filestackcontent.com/Ejq1QklvRRubJf9WnGky"
share = f'''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="{FS("Ejq1QklvRRubJf9WnGky", 800)}" alt="" width="800" height="533" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Planning this with someone?</h2><p>Send them the Santa Train, the lunch and dinner trips and what each costs in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button><a class="amx-chip" data-amx-share="sms" data-ke-skip data-no-rbo href="#">Text</a><a class="amx-chip" data-amx-share="whatsapp" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">WhatsApp</a><a class="amx-chip" data-amx-share="facebook" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Facebook</a><a class="amx-chip" data-amx-share="pinterest" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Pinterest</a><a class="amx-chip" data-amx-share="email" data-ke-skip data-no-rbo href="#">Email</a><a class="amx-chip" data-amx-share="x" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">X</a><a class="amx-chip" data-amx-share="threads" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Threads</a><a class="amx-chip" data-amx-share="bluesky" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Bluesky</a><a class="amx-chip" data-amx-share="reddit" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Reddit</a></div></div></aside>'''

# ---------- tail: sources, FAQ, structured data ----------
COURT = "https://scocal.stanford.edu/opinion/napa-valley-wine-train-inc-v-public-utilities-com-31143/"
srcs = [(WT, "Napa Valley Wine Train official website"),
        (WT + "about-the-wine-train/preserving-napas-rail-line/", "Napa Valley Wine Train: Preserving Napa&rsquo;s Rail Line"),
        (WT + "about-the-wine-train/our-story/", "Napa Valley Wine Train: Our Story"),
        (WT + "notes-from-the-valley/railcar-spotlight-car-1100/", "Napa Valley Wine Train: Railcar Spotlight, Car 1100"),
        (WT + "faq/", "Napa Valley Wine Train: frequently asked questions"),
        (WT + "our-experiences/", "Napa Valley Wine Train: Our Experiences"),
        (WT + "our-experiences/santa-train-jolly-journeys/", "Napa Valley Wine Train: Santa Train Jolly Journeys"),
        (WT + "our-experiences/peppermint-tea/", "Napa Valley Wine Train: Peppermint Tea"),
        (WT + "our-experiences/gourmet-express-lunch/", "Napa Valley Wine Train: Gourmet Express Lunch"),
        (WT + "our-experiences/vista-dome/", "Napa Valley Wine Train: Vista Dome Lunch"),
        (WT + "our-experiences/gourmet-express-dinner/", "Napa Valley Wine Train: Gourmet Express Dinner"),
        (WT + "our-experiences/vista-dome-dinner/", "Napa Valley Wine Train: Vista Dome Dinner"),
        (WT + "our-experiences/legacy-experience/", "Napa Valley Wine Train: The Legacy Experience"),
        (WT + "your-visit-to-napa/getting-to-the-wine-train/", "Napa Valley Wine Train: Getting to the Wine Train"),
        (COURT, "Napa Valley Wine Train, Inc. v. Public Utilities Com. (1990) 50 Cal.3d 370, California Supreme Court, March 19, 1990 (SCOCAL, Stanford Law School)")]
sources = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
           + "".join(f"<li>{ext(u, t)}</li>" for u, t in srcs)
           + f'</ul><p>Trips, prices, times and policies from the railroad&rsquo;s own pages, checked {CHECKED}, and the Vista Dome Dinner price from Viator the same day; history from the railroad&rsquo;s history pages and the California Supreme Court&rsquo;s 1990 opinion.</p></details>')

FAQ = [
    ("How much are Napa Valley Wine Train tickets?",
     'Prices change with demand. On December 9, 2026 the railroad&#x27;s starting prices, fees included, were $248.80 a person for the Gourmet Express Lunch ($135.36 for children 12 and under), $431.96 for the Vista Dome Lunch, $566.36 for the six-hour Legacy Experience and $143.59 for the Santa Train&#x27;s Cookie Car. The <a href="#fares">fare table</a> has every journey.'),
    ("Where can I buy Napa Valley Wine Train tickets?",
     'From the railroad at winetrain.com, by phone at 800-427-4124 or at the station at 1275 McKinstry Street in Napa. Viator also sells four of its trips: the Gourmet Express Lunch and Dinner and the Vista Dome Lunch and Dinner (<a href="#trips">the trips</a>). The Santa Train sells only on the railroad&#x27;s own site.'),
    ("Is there a Napa Valley Wine Train discount or promo code?",
     "The railroad does not publish codes. It says booking early gets the best dates and prices, lists any seasonal savings on its Special Offers page, gives members of its Club 1864 their own pricing, and lets some buyers pay over time through Klarna, Affirm or Afterpay."),
    ("What is the Napa Valley Wine Train route?",
     "A 36-mile round trip from the station at 1275 McKinstry Street in Napa north through Oak Knoll, Yountville, Oakville and Rutherford to St. Helena and back, alongside Highway 29. Dinner trips turn back at Rutherford and the Santa Train at Yountville; the Legacy Experience stops at two wineries."),
    ("How long is the Napa Valley Wine Train ride?",
     "From about two and a half hours to six. Lunch trips take about three hours, dinner trips about two and a half, the Santa Train about two on board, and the Legacy Experience, with its winery stops, about six."),
    ("What is the Napa Valley Wine Train schedule?",
     'The regular departures are at 10:15 am, 11:30 am and 6:20 pm, with check-in about an hour before. In December 2026 the Santa Train leaves at 6:10 pm on select evenings and at 12:25 pm on December 21, 22 and 23. See <a href="#trips">the trips</a> for each journey&#x27;s times.'),
    ("Where is the Napa Valley Wine Train station?",
     "At 1275 McKinstry Street, Napa, CA 94559, in the Oxbow District about five minutes from downtown Napa. The station office is open from 8:00 am to 5:00 pm, phone 707-253-2111."),
    ("Is there parking for the Napa Valley Wine Train?",
     "Yes. Turn off McKinstry Street into the station driveway to park. The railroad says the walk from its accessible parking spaces to the front desk is a few hundred feet, and the platform is a further walk across the bridge."),
    ("What is on the Napa Valley Wine Train menu?",
     "Every journey has a multi-course meal cooked fresh on board in a kitchen car, usually with a choice of entr&eacute;e, plus a welcome glass of sparkling wine, coffee and tea. Menus change with the season, and the kitchen can make vegetarian, vegan, gluten-free and dairy-free meals. The Santa Train&#x27;s dinners include chicken tenders for children."),
    ("Does the Napa Valley Wine Train stop at wineries?",
     "On some trips. The six-hour Legacy Experience stops at Charles Krug and V. Sattui and at the Napa Valley welcome sign for a tasting, and the Grgich Hills Estate Tasting stops for a seated tasting at Grgich Hills. The lunch and dinner trips ride straight through and back."),
    ("Does the Napa Valley Wine Train offer hotel packages?",
     "The railroad works with hotels in Napa, such as the Napa River Inn downtown, on packages that combine a stay with Wine Train tickets. Offers change by hotel and date; its hotel partnership pages and its reservations team at 800-427-4124 have the current ones."),
    ("Does the Napa Valley Wine Train do Christmas events?",
     f'Yes. <a href="{RIDE}">The Santa Train in Napa</a> runs on select December evenings and on the afternoons of December 21, 22 and 23, with Santa at the station and on board, and Peppermint Tea runs on December weekends for ages 10 and up. On New Year&#x27;s Eve, Midnight in Paris is for ages 21 and older.'),
    ("What kind of train cars does the Napa Valley Wine Train use?",
     "Restored Pullman dining and lounge cars built between 1915 and 1917, among them car 1100, built in 1917 for the Northern Pacific and one of the four cars on the first Wine Train in 1989, plus the 1952 Vista Dome and an open-air observation car on the Legacy train. The interiors are Honduran mahogany, brass and etched glass."),
    ("What is the dome car on the Napa Valley Wine Train?",
     "The Vista Dome, a 1952 Super Dome that the railroad says is one of only 10 ever built. Its dining room is upstairs, in booths under curved glass, with its own kitchen; it carries the Vista Dome lunch and dinner trips and the Santa Train&#x27;s Very Merry Vista Dome."),
    ("What locomotives pull the Napa Valley Wine Train?",
     "The main train is pulled by one or two locomotives and the Legacy train by one. One of them carries the number 1864, the year the line was finished, and in January 2024 the railroad announced its first clean energy locomotive."),
    ("When did the Napa Valley Wine Train start?",
     "The rail line dates to 1864. The Wine Train&#x27;s company bought it from Southern Pacific in 1987, ran its first freight on January 10, 1988, and carried its first passengers on September 16, 1989. In March 1990 the California Supreme Court ruled 4 to 3 that it did not need an environmental review to run them."),
    ("Who owns the Napa Valley Wine Train?",
     "Noble House Hotels &amp; Resorts, the Colee family&#x27;s company, which bought it at the start of 2016. Before that it belonged to Vincent DeDomenico, who became the company&#x27;s president in 1987; the railroad says only those two families have owned it."),
    ("Is the Napa Valley Wine Train good for kids?",
     'Yes, on the right trip. The railroad welcomes all ages and names the Gourmet Express Lunch as the best first ride for families, with a lower fare for children 12 and under and free rides for babies on a lap. The Santa Train is for all ages, Peppermint Tea starts at 10, and a few trips are for adults only. See <a href="#kids">which ride for which kid</a>.'),
    ("Is the Napa Valley Wine Train hiring?",
     "The railroad posts its openings on the careers page of winetrain.com. Its crews include cooks, servers, engineers, conductors and the station and shop staff."),
    (old_faq[20][0], old_faq[20][1].replace("The Sacramento RiverTrain is about 44 miles east.", "The River Fox Train, once the Sacramento RiverTrain, is about 44 miles east.")),
]
assert "Wikipedia" not in "".join(q + a for q, a in FAQ)
faq_html = (f'<h2 id="faq">Napa Valley Wine Train: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">'
            + "".join(f'<details id="faq-{i}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ, 1)) + "</div>")
back = '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-california">Back to train museums in California</a></nav>'

# ---------- structured data ----------
plain = lambda x: re.sub(r"\s+", " ", H.unescape(re.sub(r"<[^>]+>", "", x))).strip()
img = {"@type": "ImageObject", "url": HERO, "width": 2560, "height": 1707,
       "caption": "Santa waving from the steps of a Napa Valley Wine Train car", "creditText": "Napa Valley Wine Train"}
TITLE = "Napa Valley Wine Train Tickets 2026: Prices and Schedule"
H1 = "Napa Valley Wine Train Tickets, Prices and Schedule: Lunch, Dinner, Vista Dome and Christmas Trains (2026)"
DESC = "Napa Valley Wine Train tickets for 2026: what each lunch, dinner, Vista Dome and Christmas journey costs, when it leaves Napa, its cars and its history."
G = ld["@graph"]
byid = {n.get("@id"): n for n in G}
mu = byid[URL + "#museum"]
assert "Museum" in mu["@type"]
mu["description"] = plain(lede)
mu["image"] = img
mu["telephone"] = "+1-800-427-4124"
mu["address"] = {"@type": "PostalAddress", "streetAddress": "1275 McKinstry Street", "addressLocality": "Napa", "addressRegion": "CA", "postalCode": "94559", "addressCountry": "US"}
mu["hasMap"] = NEW_MAP.replace("&amp;", "&")
mu["foundingDate"] = "1989-09-16"
mu["amenityFeature"] = [{"@type": "LocationFeatureSpecification", "name": "Train rides", "value": True},
                        {"@type": "LocationFeatureSpecification", "name": "Dining on board", "value": True},
                        {"@type": "LocationFeatureSpecification", "name": "Gift and wine shop", "value": True}]
mu["additionalProperty"] = [
    {"@type": "PropertyValue", "name": "Regular departures", "value": "10:15 am, 11:30 am and 6:20 pm from 1275 McKinstry Street, Napa"},
    {"@type": "PropertyValue", "name": "Starting prices, December 9, 2026", "value": "Gourmet Express Lunch from $248.80 (children 12 and under $135.36); Vista Dome Lunch from $431.96; Santa Train from $143.59; fees included"},
    {"@type": "PropertyValue", "name": "Route", "value": "36-mile round trip from Napa to St. Helena on a rail line finished in 1864"},
    {"@type": "PropertyValue", "name": "First passengers", "value": "September 16, 1989"}]


def trip(key, name, desc, price, page, minutes, child=None):
    offers = [{"@type": "Offer", "name": "Starting price a person, fees included", "price": price, "priceCurrency": "USD",
               "availability": "https://schema.org/InStock", "url": WT + page, "seller": {"@id": URL + "#museum"}}]
    if child:
        offers.append({"@type": "Offer", "name": "Children 12 and under", "price": child, "priceCurrency": "USD",
                       "availability": "https://schema.org/InStock", "url": WT + page, "seller": {"@id": URL + "#museum"}})
    return {"@type": "TouristTrip", "@id": URL + "#trip-" + key, "name": name, "description": desc, "touristType": "Families with children",
            "provider": {"@id": URL + "#museum"}, "timeRequired": f"PT{minutes}M",
            "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": {"@type": "Place", "name": "Napa Valley Wine Train station, 1275 McKinstry Street, Napa"}},
                                                                    {"@type": "ListItem", "position": 2, "item": {"@type": "Place", "name": "St. Helena, California"}}]},
            "offers": offers}


G += [trip("gourmet-express-lunch", "Gourmet Express Lunch", "Three hours from Napa to St. Helena and back with a three-course lunch in a 1915 Pullman dining car; departure 11:30 am.", 248.80, "our-experiences/gourmet-express-lunch/", 180, 135.36),
      trip("vista-dome-lunch", "Vista Dome Lunch", "Three hours from Napa to St. Helena and back with a four-course lunch upstairs in the 1952 Super Dome; departure 11:30 am.", 431.96, "our-experiences/vista-dome/", 180)]
wp = byid[URL]
wp.update({"name": TITLE, "description": DESC, "datePublished": PUB, "dateModified": PUB, "lastReviewed": PUB[:10], "primaryImageOfPage": img})
bp = byid[URL + "#post"]
bp.update({"headline": H1, "alternativeHeadline": TITLE, "description": DESC,
           "datePublished": PUB, "dateModified": PUB, "image": img, "thumbnailUrl": HERO,
           "mentions": [m for m in bp.get("mentions", []) if m.get("@id") != "https://www.rallytakesthetrain.com/#book"],
           "citation": [{"@type": "WebSite", "name": "Napa Valley Wine Train official website", "url": WT},
                        {"@type": "WebPage", "name": "Napa Valley Wine Train: Preserving Napa's Rail Line", "url": WT + "about-the-wine-train/preserving-napas-rail-line/"},
                        {"@type": "Legislation", "name": "Napa Valley Wine Train, Inc. v. Public Utilities Com. (1990) 50 Cal.3d 370", "url": COURT}],
           "keywords": "Napa Valley Wine Train, Napa Valley Wine Train tickets, Napa Valley Wine Train prices, Napa Valley Wine Train schedule, Wine Train Santa Train, Vista Dome, things to do with kids in Napa"})
fq = byid[URL + "#faq"]
fq["mainEntity"] = [{"@type": "Question", "name": plain(q), "acceptedAnswer": {"@type": "Answer", "text": plain(a)}} for q, a in FAQ]

NVWT_CSS = ('<style id="amx-css-nvwt">.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}'
            '.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}'
            '.rtt-post.rtt-post.amx-page .amx-trip__act a.amx-link{display:inline-flex;align-items:center;min-height:24px}'
            '.rtt-post.rtt-post .amx-tbl td{white-space:normal!important}</style>')

# ---------- assemble ----------
main = ('<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + "\n" + story + only + museum + "\n" + trips + "\n" + cars + "\n" + year + kids + "\n" + before + "\n" + people + nearby_html + share + "</div>\n")
tail = ('<!-- flip book sits outside the article styles -->\n' + fraunces + "\n\n"
        '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + route_more + claim + sources + faq_html + back
        + '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script></div>"
        + fonts + amx_css + "\n" + js + "\n\n" + rep_css + "\n" + NVWT_CSS + "\n" + xl)
out = top + main + tail
words = len([w for w in re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style)\b[\s\S]*?</\1>", " ", out)).split() if re.search(r"\w", w)])
out = out.replace("{MIN}", str(max(3, round(words / 230))))
bp["wordCount"] = words; bp["timeRequired"] = f"PT{max(3, round(words / 230))}M"
out = re.sub(r'<script type="application/ld\+json">[\s\S]*?</script>', lambda m: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script>", out)

# ---------- house rules and the pre-report scan (playbook 9g) ----------
vis = H.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style)\b[\s\S]*?</\1>|<!--[\s\S]*?-->", " ", out)))
for bad in ["—", "–", "!", "magical", "Magical", "magic", "Magic", "unforgettable", "nestled", "boasts", "in the heart of", "Look inside", "Amazon",
            "Wikipedia", "Polar Express", "Milwaukee", "Ski Train", "Rio Grande", "Ringling", "Alco", "Brooks Street", "2.5 million", "$20 million",
            "FareHarbor", "Book instantly", "We visited", "we went", "whimsical", "must-see", "bustling", "vibrant", "delve"]:
    assert bad not in vis, bad
assert " - " not in vis
assert "wikipedia" not in out.lower().replace("en.wikipedia.org/wiki/napa_valley_wine_train", "")
assert "Rally_Takes_The_Train" not in out
assert "fareharbor.com" not in out.lower()
assert not re.search(r"\b(days|seats|runs|trains) left\b", vis, re.I), "stale count"
assert "rtt-s1" not in out and "rtt-mp-rally" not in out and "coloring" not in out.lower()
vlinks = re.findall(r'https://www\.viator\.com/[^"\s<]*', out)
assert len(vlinks) == 4, vlinks
for u in vlinks:
    assert u.endswith(VQ), u
for a in re.findall(r'<a [^>]*href="https://www\.viator\.com/[^"]*"[^>]*>', out):
    assert 'target="_blank"' in a and 'rel="sponsored noopener"' in a and 'data-partner="viator"' in a, a[:160]
for a in re.findall(r'<a [^>]*href="https://www\.winetrain\.com/[^"]*"[^>]*>', out):
    assert "sponsored" not in a, a[:160]
open(os.path.join(HERE, SLUG + ".html"), "w").write(out)
print("old", len(src), hashlib.sha256(src.encode()).hexdigest(), "\nnew", len(out), hashlib.sha256(out.encode()).hexdigest(), "words", words)
