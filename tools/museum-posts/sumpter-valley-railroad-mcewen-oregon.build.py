# Sumpter Valley Railroad (McEwen OR): Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon card and the
# generic coloring pages box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, socials, actions,
# passport row (We've been here), don't miss, only here, nearby, more for train families, claim box, sources, cross-links.
import json, re, html as H
SLUG = 'sumpter-valley-railroad-mcewen-oregon'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
TAG = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHB = 'https://fareharbor.com/embeds/book/sumptervalleyrailroad/'
def fh(path, label, cls='amx-btn', key=''):
    return (f'<a class="{cls}" href="{FHB}{path}{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
SITE = 'https://www.sumptervalleyrailroad.org/'
SQ = 'https://images.squarespace-cdn.com/content/v1/69d42be0fb89373f007f7ee0/'
FS = 'https://cdn.filestackcontent.com/'
def photo(src, w, h, alt, cap, credit='Sumpter Valley Railroad'):
    return (f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
P_CROSS = SQ + '292ac219-384e-4666-9340-473f9cbad8e0/3OnTheCrossing.jpg?format=1500w'
P_TOWER = SQ + '6b66210b-06cd-4e5f-9e0d-e49d7eaaba64/3AtTheWaterTower.jpg?format=1500w'
P_WREATH = FS + 'resize=width:800/rmDNHXSrTNuqowZWwvGW'
P_WOODS = FS + 'resize=width:1200/tssAbS6aTui9G4q489de'
P_19 = SQ + 'a641cbf4-1b45-4c70-a1df-52ea6f1e4f8b/SVRR-Travel_Baker_Co-23.jpg'
XPAGE = '/christmas-train-rides/oregon/christmas-trains-mcewen'
XITEM = 460162

# ---------- pieces kept from the original ----------
badges = between(O, '<p class="rtt-mu-badges">', '</p>')
hl = between(O, '<ul class="rtt-mp-hl"', '</ul>')
glance = between(O, '<div class="rtt-route-facts rtt-mp-glance">', '</dl>')
contact = between(O, '<div class="rtt-mp-contact" id="contact">', '</div></div></div>')[:-len('</div></div>')]
prow = between(O, '<p class="rtt-mp-row">', '</span></span></p>')
dm = between(O, '<div class="rtt-mp-dm">', '</ol></div>')
only = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>')
more = between(O, '<div class="rtt-route-more">', '</ul></div>')
claim = between(O, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</p></div>')
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
XL = O[O.index('<!-- rtt-crosslinks -->'):]
for piece in (hl, glance, contact, dm, only, more, claim, near):
    assert 'coloring' not in piece.lower() and 'amazon' not in piece.lower()

badges = one(badges, 'Trains run weekends and holidays, Memorial Day weekend to October',
             'Christmas Trains December 11 to 13, 2026; regular trains on select weekends and holidays, Memorial Day weekend to early November')
glance = re.sub(r'(<dt>Hours</dt><dd>)[^<]*(</dd>)', r'\1No daily hours: trains run on posted dates only, select weekends and holidays from late May to early November, plus the Christmas Trains on December 11 to 13. Arrive 30 minutes before departure.\2', glance)
glance = re.sub(r'(<dt>Admission</dt><dd>)[^<]*(</dd>)', r'\1Ride fares show in FareHarbor when a date is on sale; children 2 and under ride free. Season pass $250 (ages 2 and up), locomotive cab add-on $70, 10% off for groups of 10 or more (posted December 8, 2026)\2', glance)
glance = re.sub(r'(<dt>Train rides</dt><dd>)[^<]*(</dd>)', r'\1Long Run: 12 miles round trip from the McEwen Depot, about 2.5 hours. Short Run: 6 miles round trip from Sumpter, about 45 minutes, on Memorial Day, the Fourth of July, Labor Day and Halloween weekends only\2', glance)
glance = re.sub(r'(<dt>Seasonal events</dt><dd>)[^<]*(</dd>)', r'\1Christmas Trains, Train Robberies, Memorial Day, Fourth of July and Labor Day trains, Miners Jubilee weekend, Fall Foliage trains, Halloween Express, photo charters\2', glance)
glance = re.sub(r'(<dt>Plan for</dt><dd>)[^<]*(</dd>)', r'\1About 3 hours for a Long Run with check-in, more if you add the gold dredge at Sumpter\2', glance)
glance = glance.replace('<dt>Best ages</dt>', '<dt>Accessibility</dt><dd>The crew helps with boarding and there is a wheelchair lift; the locomotive cab is not accessible. No restroom on the train, so use the depot first.</dd><dt>Best ages</dt>')
assert '$250' in glance and 'wheelchair lift' in glance and '45 minutes' in glance
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>McEwen is a long way from any other train, which is part of its charm. The nearest ride we cover is the <a href="/museums/eagle-cap-excursion-train-elgin-oregon">Eagle Cap Excursion Train</a> in Elgin, about 59 miles north past La Grande. Over the Snake River in Idaho, the <a href="/museums/thunder-mountain-line-horseshoe-bend-idaho">Thunder Mountain Line</a> runs out of Horseshoe Bend, about 119 miles away, and the <a href="/museums/boise-depot-idaho">Boise Depot</a> is about 126. <a href="/museums/train-museums-oregon">Every Oregon train museum and ride</a> sits on one map.</p>')
for s in ['eagle-cap-excursion-train-elgin-oregon', 'thunder-mountain-line-horseshoe-bend-idaho', 'boise-depot-idaho', 'train-museums-oregon']:
    assert ('href="/museums/' + s + '"') in O, s

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 13 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The Sumpter Valley Railroad is Oregon&rsquo;s only narrow-gauge, steam-powered railroad: 3-foot track that volunteers relaid by hand over the old Stump Dodger route in the gold country west of Baker City, '
        'after the original rails were scrapped in 1947. Its Long Run leaves the McEwen Depot for a 12-mile round trip, and each December it runs a short weekend of Christmas Trains.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="svr-xmas-h"><h2 id="svr-xmas-h">Christmas Trains in the Sumpter Valley snow</h2>
<p>The railroad&rsquo;s whole holiday season fits into one weekend. The Christmas Trains are the regular Long Run out of the McEwen Depot, 12 miles there and back in about two and a half hours, dressed for winter: vintage coaches warmed by stoves, carols, hot cocoa and Santa on board, according to the railroad&rsquo;s booking page. The Friday train leaves in the late afternoon, so the ride home is under an early evening sky. The Saturday trains line up with the town of Sumpter&rsquo;s own Christmas weekend, with a Christmas Bazaar, a Twilight Parade at 5 pm and a tree lighting.</p>
<ul class="amx-cal svr-days" role="list">
<li><b>Fri, Dec 11</b><span>4:00 pm from McEwen</span></li>
<li><b>Sat, Dec 12</b><span>11:00 am, 1:30 pm and 4:00 pm from McEwen; Sumpter&rsquo;s Christmas parade at 5 pm</span></li>
<li><b>Sun, Dec 13</b><span>11:00 am and 1:30 pm from McEwen</span></li></ul>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>6</b><span>departures in 2026</span></div><div class="amx-trip__b"><h3>Christmas Train, Long Run from McEwen</h3><p class="amx-trip__k">December 11, 12 and 13, 2026; all six trains board at the McEwen Depot, 12259 Huckleberry Loop</p><p>When we checked on December 8, 2026, the railroad&rsquo;s FareHarbor calendar and the booking box on its home page both showed no seats left for any December date. Seats on small heritage trains do come back when plans change, so it is worth looking at the calendar again close to the weekend, or calling the depot at <a href="tel:+15418942268">(541) 894-2268</a> to ask. Children 2 and under ride free with a complimentary ticket. Dress for real winter weather: the booking page lists warm clothing as the one thing to bring, and there is no restroom on the train.</p><div class="amx-trip__act">{fh(f"items/{XITEM}/calendar/2026/12/", "Check the Christmas calendar", "amx-btn amx-btn--go", "christmas")}<a class="amx-btn" href="{XPAGE}">Our McEwen Christmas Trains guide</a></div></div></li>
</ol>
<div class="amx-depots"><div>{photo(P_WREATH, 800, 1021, "Close view of the smokebox door of steam locomotive 19 wearing a Christmas wreath with red flowers and gold stars, beside a red wooden water tower with snow on the ground", "No. 19 in its Christmas wreath at the McEwen water tower.", "Sumpter Valley Railroad via FareHarbor")}</div>
<div><h3>Two rules that differ from summer</h3><p>The railroad&rsquo;s 2026 timetable marks every Christmas train &ldquo;no pets allowed,&rdquo; even though pets held on a lap or safely restrained are welcome the rest of the year (the FareHarbor listing still carries the summer pet line, so the timetable is the one to follow). And all sales are final: the railroad does not refund tickets, but the depot can move you to another available date or give ride credit if you call ahead.</p><h3>If you missed it this year</h3><p>The 2027 dates are not posted yet. Leave your email in the <a href="#ticket-alerts">ticket alert</a> below and we will write when the railroad opens next December. For a Santa ride still selling this month, look at the <a href="/christmas-train-rides/washington/santa-train-rides-reardan">Inland Northwest Rail Museum&rsquo;s Santa trains in Reardan</a>, the <a href="/christmas-train-rides/oregon/holiday-express-portland">Holiday Express in Portland</a> or the <a href="/christmas-train-rides/oregon/polar-express-train-ride-hood-river">Polar Express in Hood River</a>, and the rest of our <a href="/christmas-train-rides/oregon">Oregon Christmas train rides</a>.</p></div></div>
<p class="amx-note">Dates and times from the railroad&rsquo;s 2026 timetable and its Christmas Trains event page; the on-board details, ages and seat status from the Sumpter Valley Railroad FareHarbor listing, all read December 8, 2026. Our older guide said no Christmas train appeared on the timetable; it does now.</p></section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="svr-story-h"><h2 id="svr-story-h">Built twice, the second time by hand</h2>
<p>The first Sumpter Valley Railway was a narrow-gauge logging and passenger line that people in Baker County called the Stump Dodger. It hauled logs and riders through the valley until it quit, and in 1947 its track was scrapped. Most heritage railroads today run on an abandoned line whose rails or roadbed are still there. Here almost nothing survived: the rails were gone and nearly all of the old roadbed had washed away. As the railroad puts it on its own About page, &ldquo;We have built the railroad ourselves.&rdquo;</p>
<p>On January 4, 1971, only 24 years after the last trains, a small group incorporated Sumpter Valley Railroad Restoration under Oregon law as a nonprofit tourist railroad. They took a ten-year lease from the Edward Hines Lumber Company on the old right-of-way running west from the county road near McEwen to Sumpter, then went looking for anything left of the old railroad: locomotive boilers that had ended up as industrial boilers or furnaces, and cattle cars rotting in pastures.</p>
<ul class="amx-cal" role="list">
<li><b>1915</b><span>The W.H. Eccles Lumber Company buys Heisler No. 3 new and runs it as a logging engine on the Sumpter Valley line.</span></li>
<li><b>1947</b><span>The original Sumpter Valley Railway&rsquo;s track is scrapped.</span></li>
<li><b>1971</b><span>January 4: the restoration is incorporated. That fall Union Pacific hauls the 40-ton Heisler from Boise Cascade&rsquo;s sawmill in Cascade, Idaho, to Baker free of charge.</span></li>
<li><b>1975</b><span>Volunteers bulldoze 2,000 feet of roadbed and level the site of the Dredge Depot, later renamed the McEwen Depot. Union Pacific donates 2,000 feet of rail, ties, spikes and plates.</span></li>
<li><b>1976</b><span>April: the Oregon National Guard moves an original water tower from Bates. June: No. 3 steams again. July 4: ribbon cutting and the first passengers.</span></li>
<li><b>1977</b><span>Mikados Nos. 19 and 20 come home from the White Pass and Yukon for a dollar each; Union Pacific also gives the rail from its 20-mile Vale to Brogan branch.</span></li>
<li><b>1985</b><span>Union Pacific offers the two and a half miles of rail on its closed Athena to Weston branch.</span></li>
<li><b>1991</b><span>Coach No. 20 returns to service, and the track finally reaches the town of Sumpter.</span></li>
<li><b>2007</b><span>The railroad moves into its reproduction of the original Sumpter station.</span></li>
<li><b>2026</b><span>Fifty years of passenger trains, marked with a June anniversary celebration and a photo charter.</span></li></ul>
{photo(P_CROSS, 1500, 885, "Black Heisler steam locomotive No. 3 with its tall balloon smokestack pulling green passenger cars across a road crossing under a cloudy sky", "Heisler No. 3, the restoration&rsquo;s first engine, at a road crossing.")}
<p>The Heisler needed a lot of work. Boise Cascade had fired it up now and then as a standby boiler for the Cascade mill, and when the volunteers bought it, it sat in a shed with &ldquo;W. H. Eccles Lbr. Co.&rdquo; fading on the tender. Ellingson Lumber Company lent space in Baker City for a repair shed, and Floyd Carpenter, a member who had been general superintendent of the original railway, found the crew a Heisler technical manual. The rebuild took four years. In June 1976 the engine moved under its own steam for the first time, onto a low-boy trailer for the trip out to McEwen.</p>
<p>The two Mikados have a longer story. The original railway bought Nos. 19 and 20 new in 1920 and sold them to the White Pass and Yukon in 1940; they ran out of Skagway, Alaska, until they retired in 1960, as Nos. 81 and 80 (the railroad&rsquo;s roster also lists their earlier Sumpter Valley numbers, 102 and 101). The restoration paid a dollar apiece, but shipping them from Skagway to Seattle would cost more than $25,000, so the money was raised all over the Baker and Sumpter valleys and Union Pacific carried them from Seattle to Baker City. In 1988 Emma Eccles Jones, then 93 and the last surviving child of railroad founder David Eccles, sent a gift and a letter remembering private train trips to the end of the line with her mother to pick huckleberries. Her grant bought wooden clerestory coach No. 20, built in 1890; after Eric Wunz restored its interior it went back into service in 1991, named the &ldquo;Em Eccles Jones.&rdquo;</p>
<p>Today the main line is just over 5.2 miles long, not counting sidings, spurs and the McEwen yard; counting all of that, volunteers have relaid more than 7 miles of track, mostly on the original right-of-way. The Sumpter Valley Railway district is on the National Register of Historic Places.</p>
</section>
<section class="rtt-mp-sec amx" id="museum" aria-labelledby="svr-yard-h"><h2 id="svr-yard-h">McEwen yard, Sumpter station and the dredge</h2>
<p>The railroad has two ends. The McEwen Depot, the yards and the Baker County Day Park are 23 miles southwest of Baker City on Highway 7, and the back shops and equipment storage are there too. Sumpter Station, a reproduction of the original depot, stands at the entrance to the Sumpter Valley Dredge State Heritage Area on Austin Street, 5.5 miles west. Oregon State Parks runs the dredge site; the No. 3 Yuba dredge is visible from the train and a short walk from the Sumpter depot, so a ride and a dredge tour make a natural day.</p>
{photo(P_TOWER, 1500, 711, "Heisler No. 3 standing beside a tall red wooden water tower on a wooden frame in the McEwen yard under dark clouds", "No. 3 at the water tower the National Guard moved from Bates in 1976.")}
<dl class="amx-roster">
<div><dt><b>Heisler No. 3</b><span>Steam, 1915, in service</span></dt><dd>Two-truck geared logging engine from W.H. Eccles Lumber, later Hallack &amp; Howard Lumber and Boise Cascade. The first engine the restoration bought.</dd></div>
<div><dt><b>ALCO Mikado No. 19</b><span>Steam, 1920, in service</span></dt><dd>An original Sumpter Valley Railway 2-8-2 that spent 20 years on the White Pass and Yukon before coming back to run as SVRR No. 19.</dd></div>
<div><dt><b>ALCO Mikado No. 20</b><span>Steam, 1920, in reserve</span></dt><dd>No. 19&rsquo;s sister, bought back from Skagway with it in 1977.</dd></div>
<div><dt><b>Diesel No. 720</b><span>General Electric</span></dt><dd>A diesel-electric that worked for the Chiquita banana company&rsquo;s Chiquita Land Company. It pulls the train when fire danger rules out steam.</dd></div>
<div><dt><b>Coach No. 20</b><span>Utah &amp; Northern, 1890</span></dt><dd>The wooden clerestory coach named &ldquo;Em Eccles Jones,&rdquo; back in service since 1991.</dd></div>
<div><dt><b>RPO No. 122</b><span>Denver &amp; Rio Grande</span></dt><dd>A railway post office car, alongside a business car that came by way of the Bingham &amp; Garfield and Kennecott Copper.</dd></div>
<div><dt><b>Cabooses 3 and 5</b><span>Built 1926</span></dt><dd>Built in the original railway&rsquo;s Baker City shops, with the line&rsquo;s only surviving tank car rescued in the same era.</dd></div>
<div><dt><b>Flatcars 250 and 251</b><span>Southern Pacific</span></dt><dd>Part of a long freight roster: boxcars, stock cars, refrigerator cars, tank cars, gondolas, East Broad Top hoppers and White Pass flatcars.</dd></div>
<div><dt><b>Three small engines</b><span>Gas mechanical</span></dt><dd>A Whitcomb from the original railway and two Plymouths, one of them from BART.</dd></div></dl>
<p class="amx-note">History from the railroad&rsquo;s About page and roster, read December 8, 2026. Our older guide said No. 19 ran on the White Pass and Yukon as No. 102; the About page gives its White Pass number as 81, and the roster shows 102 as an earlier number.</p>
</section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Sumpter Valley Railroad">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
def trip(n, unit, title, when, body, btns, xm=False):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p><div class="amx-trip__act">{btns}</div></div></li>')
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="svr-ways-h"><h2 id="svr-ways-h">Long Run, Short Run and the bandit weekends</h2>'
        '<p>There are really only two rides here, and which one you get depends on the station. Every long run, train robberies included, leaves the McEwen Depot; the short runs leave Sumpter and only on four holiday weekends. Seating is open, so you choose any free seat as you board. The dates below are the 2026 season as the railroad posted it; the 2027 timetable was not up when we checked on December 8, 2026.</p><ol class="amx-list" role="list">'
 + trip(12, 'miles round trip', 'The Long Run from McEwen', 'About 2.5 hours; most 2026 days had trains at 10 am and 1 pm, late July to mid October',
        'The standard trip and the one to pick if you want steam. The railroad&rsquo;s goal is to run its century-old steam engines on every long run, though the engine on a given day depends on what is mechanically ready, and in moderate to high fire danger a diesel takes over for safety. In 2026 the plain Long Run days were July 25 and 26, August 1, 2, 15 and 16, and Labor Day weekend, September 5 and 6.',
        fh('', 'See what is bookable', 'amx-btn amx-btn--go', 'all') + ext(SITE + '2026calendar', 'Full 2026 timetable', 'amx-btn'))
 + trip(6, 'miles round trip', 'The Short Run from Sumpter', 'About 45 minutes; Memorial Day, the Fourth of July, Labor Day and Halloween weekends',
        'The easy one for little kids: a quick out-and-back from Sumpter Station, with the dredge next door. In 2026 the Memorial Day and Fourth of July weekends had Sumpter trains at 11 am, 12:30, 2 and 3:30 pm (only the first two on July 5), while Labor Day weekend ran Long Runs from McEwen instead. The Halloween Express ran from Sumpter on October 31 and November 1.',
        ext(SITE + 'faq', 'Short Run details', 'amx-btn'))
 + trip(4, 'robbery weekends', 'Train Robberies', '2026: June 6 and 7, July 18 and 19 (Miners Jubilee), August 29 and 30, September 19 and 20; 10 am and 1 pm from McEwen',
        'Costumed bandits stop the Long Run and hold it up, which is the weekend most kids ask for. The July robbery weekend is also Miners Jubilee weekend.',
        ext(SITE + '2026calendar', 'Robbery dates', 'amx-btn'))
 + trip(3, 'days of fall color', 'Fall Foliage trains', '2026: October 16 to 18, 10 am and 1 pm from McEwen',
        'Long Runs timed for the valley&rsquo;s autumn color, the last McEwen trains before Halloween and Christmas.',
        ext(SITE + 'special-events', 'Special events', 'amx-btn'))
 + trip(10, 'and up for the cab', 'Ride with the engineer', 'Add-on to a standard ticket, one way, at the engineer&rsquo;s discretion',
        'A cab pass puts one rider in the locomotive with the crew for $70 on top of a passenger fare. Riders must be at least 10, anyone under 18 needs an adult 21 or older with them, and the cab rules are strict: long pants, closed-toe shoes, no oxygen or service animals, the strength to climb open metal ladders, and arrival 30 minutes early. Ask at the ticket office on the day.',
        ext(SITE + '2026calendar', 'Cab ride rules', 'amx-btn'))
 + '</ol>' + photo(P_WOODS, 1200, 960, "Black and white photo of Heisler No. 3 coming around a curve between tall pines with a puff of smoke from its stack", "No. 3 working through the pines on the Long Run.", "Sumpter Valley Railroad via FareHarbor")
 + '<p>The whole train, or just a caboose, can be chartered for photography, school field trips or a private event; the railroad ran a two-day 50th anniversary photo charter with Lerro Photography on June 16 and 17, 2026. Write to <a href="mailto:info@sumptervalleyrailroad.org">info@sumptervalleyrailroad.org</a> or call the depot to ask.</p></section>\n')

price_rows = [('Christmas Train, Long Run', 'Sold out', 'Free', 'Dec 11 to 13', 'Fares not shown once a date is full; ages 2 and under ride free'),
              ('Season Pass', '$250', 'Ages 2+', 'Jan 1 to Dec 31', 'Unlimited rides on the year&rsquo;s excursions; reserve a seat before you come'),
              ('Locomotive cab add-on', '$70', 'Ages 10+', 'One way', 'On top of a passenger ticket, if the engineer agrees'),
              ('Groups of 10 or more', '10% off', 'All', 'Any date', 'Arrange it with the depot agent by phone or email'),
              ('Membership', 'Varies', 'Junior up', 'One year', 'One free train ride a year and the Stump Dodger newsletter')]
fares = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="svr-cars-h"><h2 id="svr-cars-h">Passes, cab rides and the few posted prices</h2>'
 '<p>The railroad does not publish a fare chart on its website. Ride prices appear in its FareHarbor checkout once a date goes on sale, and because the only dates on sale in December are full, no ride fare was showing when we looked. These are the prices and rules the railroad does post.</p>'
 + '<div class="amx-tbl"><table><caption class="rtt-sr">Sumpter Valley Railroad passes and add-ons, as posted December 8, 2026</caption><thead><tr><th scope="col">What</th><th scope="col">Price</th><th scope="col">Ages</th><th scope="col">Good for</th><th scope="col">Notes</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>' for a, b, c, d, e in price_rows) + '</tbody></table></div>'
 + '<p>On a few special days the ticket works differently. During the June 2026 anniversary celebration, for example, a day pass got you in and train rides were bought on site at an extra cost, so read each event&rsquo;s note before you book. All ticket sales are final; call (541) 894-2268 to move to another date or take ride credit, and expect to pay the difference for a pricier date. If the railroad cancels a train for equipment, crew, weather, fire or safety reasons, you get a full refund or a new date, and those credits last one calendar year.</p>'
 + '<div class="amx-trip__act">' + fh('items/460163/', 'Season pass', 'amx-btn', 'pass') + fh('items/460164/', 'Gift card', 'amx-btn', 'gift') + fh('items/461386/', 'Become a member', 'amx-btn', 'member') + '</div>'
 + '<p class="amx-note">Prices and policies from the railroad&rsquo;s FAQ, its 2026 timetable page and its FareHarbor listings, read December 8, 2026. FareHarbor shows the final price at checkout.</p></section>\n')

ycal = [('May', 'Memorial Day weekend Short Runs from Sumpter open the season'),
        ('June', 'Train Robberies; in 2026, the 50th anniversary celebration and photo charter'),
        ('July', 'Fourth of July Short Runs, then robbery trains on Miners Jubilee weekend and regular Long Runs'),
        ('August', 'Long Run weekends and a late-month robbery'),
        ('September', 'Labor Day weekend and a last Train Robbery'),
        ('October', 'Fall Foliage trains from McEwen, then the Halloween Express from Sumpter'),
        ('December', 'Christmas Trains from McEwen on one weekend, timed with Sumpter&rsquo;s parade'),
        ('Winter', 'No trains January to April; the next timetable usually appears before summer')]
opts = [('christmas-2027', 'Christmas Trains 2027', True), ('robberies', 'Train Robbery weekends', True), ('long-run', 'Long Run dates', False),
        ('short-run', 'Short Runs from Sumpter', False), ('fall', 'Fall Foliage trains', False), ('timetable-2027', 'The 2027 timetable', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="svr-year-h"><h2 id="svr-year-h">A year on the Stump Dodger line</h2>
<p>This is how the 2026 season was laid out. Trains run on chosen weekends and holidays, never daily, so every trip starts with the timetable.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="svr-alert-h"><h3 id="svr-alert-h">Hear when McEwen posts the 2027 trains</h3><p>Six Christmas departures fill up, and robbery weekends go early too. Tick what you want and we will send one note when the railroad opens those dates.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Write to me</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">From Rally Takes the Train, a family train guide with no tie to the Sumpter Valley Railroad. Every note has a one-click way out. <a href="/privacy">Our email privacy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="svr-kids-h"><h2 id="svr-kids-h">Which Sumpter train for which kid</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>A Short Run from Sumpter on a holiday weekend: 45 minutes, then the dredge and a walk. Children 2 and under ride free with a ticket issued to them.</span></li>
<li><b>4 to 8</b><span>Train Robbery weekends. The Long Run is two and a half hours with no restroom on board, so go before boarding and pack snacks; the bandits break up the ride nicely.</span></li>
<li><b>Big kids and steam fans</b><span>Any Long Run from McEwen, ideally on a cool day when fire danger is low and steam is likely. At 10 and up, ask about riding in the cab with the engineer.</span></li>
<li><b>The whole family in December</b><span>The Christmas Trains, if you can get seats: carols, cocoa, Santa and the Sumpter parade after the Saturday afternoon trains.</span></li></ul>
<p>A spotting game for the ride: the restoration has two engines that look nothing alike. Ask the kids to work out whether they are behind No. 3, the Heisler with the big balloon smokestack, or No. 19, the taller Mikado with the long boiler, and then to find the red water tower at McEwen.</p></section>
'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=12259%20Huckleberry%20Loop%2C%20Baker%20City%2C%20OR%2097814'
MAPS = 'https://www.google.com/maps/search/?api=1&amp;query=211%20Austin%20Street%2C%20Sumpter%2C%20OR%2097877'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="svr-before-h"><h2 id="svr-before-h">Before you drive Highway 7</h2>
<div class="amx-depots"><div><h3>McEwen Depot (Long Runs, Christmas)</h3><p>12259 Huckleberry Loop, Baker City, OR 97814. Despite the address, the depot is not in town: it is 23 miles southwest of Baker City on Highway 7, beside the Baker County Day Park. {ext(MAP, "Open in Maps")}</p></div>
<div><h3>Sumpter Station (Short Runs)</h3><p>211 Austin Street, Sumpter, OR 97877, at the entrance to the Sumpter Valley Dredge State Heritage Area, 5.5 miles west of McEwen. The Sumpter and Granite exit off Highway 7 is clearly signed. {ext(MAPS, "Open in Maps")}</p></div></div>
<ul class="amx-dos" role="list"><li><b>Arrive 30 minutes early.</b> That covers parking, ticketing and boarding.</li><li><b>Check which station is on your ticket.</b> Long Runs and robberies leave McEwen; holiday Short Runs leave Sumpter.</li><li><b>No restroom on the train.</b> Both depots have restrooms at or near them.</li><li><b>Bring food.</b> Nothing is sold on board, but you may bring your own, and both depots sell snacks and drinks.</li><li><b>Steam is the goal, not a promise.</b> Engines over a century old need care, and fire danger can mean a diesel.</li><li><b>Wheelchair users.</b> The crew helps with boarding and there is a lift for wheelchair access.</li><li><b>Pets.</b> Welcome on a lap or restrained on regular trains; the 2026 Christmas Trains were marked no pets.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Times, prices and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</section>
'''

support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="svr-people-h"><h2 id="svr-people-h">Volunteers, members and the Stump Dodger newsletter</h2>
<p>Sumpter Valley Railroad Restoration, Inc. still runs on an almost entirely volunteer crew, the same kind of track gang that started in 1971. The railroad says there are projects for every skill, from repairing historic cars to learning to run a 113-ton steam locomotive; anyone can sign up, but you must be 18 to work on the trains or operate equipment, and you must be a member to volunteer. Memberships come in Junior, General, Sustaining and Life levels, each with a card, one free train ride a year and the roughly quarterly Stump Dodger newsletter, whose back issues from 1971 on are posted on the railroad&rsquo;s website. General and higher members vote at the fall annual meeting.</p>
<div class="amx-trip__act">{ext(SITE + "volunteer", "Volunteer form", "amx-btn")}{ext(SITE + "donate", "Donate", "amx-btn")}{ext(SITE + "stumpdodger", "Stump Dodger archive", "amx-btn")}</div></section>
'''

share = f'''<aside class="amx amx-share" aria-labelledby="svr-share-h" data-ke-skip><img src="{SQ}292ac219-384e-4666-9340-473f9cbad8e0/3OnTheCrossing.jpg?format=750w" alt="" width="750" height="442" loading="lazy" decoding="async"><div><h2 id="svr-share-h">Road-tripping to Baker County with family?</h2><p>Send them the station addresses, the robbery weekends and the no-restroom warning in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(SITE + '2026calendar', '2026 timetable and cab rides'), (SITE + 'special-events', 'Special events'), (SITE + 'special-events/christmastrains', 'Christmas Trains'),
        (SITE + 'faq', 'FAQ'), (SITE + 'about', 'About, history of the restoration'), (SITE + 'roster', 'Equipment roster'), (SITE + 'stumpdodger', 'The Stump Dodger newsletter archive')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis) + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Sumpter Valley Railroad: {t}{NT}</a></li>' for h, t in srcs)
       + f'<li><a href="{FHB}items/{XITEM}/{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Sumpter Valley Railroad on FareHarbor{NT}</a></li>'
       + '</ul><p>Dates, times, policies, prices and history come from the railroad&rsquo;s own website and FareHarbor listings, read December 8, 2026, with some background first gathered from Wikipedia. Photos are the railroad&rsquo;s own, from its website and FareHarbor.</p></details>')

FAQ = [
 ("Does the Sumpter Valley Railroad have a Christmas train?", f"Yes. In 2026 the Christmas Trains ran from the McEwen Depot on Friday, December 11 at 4 pm, Saturday, December 12 at 11 am, 1:30 and 4 pm, and Sunday, December 13 at 11 am and 1:30 pm. Each is the 12-mile Long Run with carols, cocoa and Santa aboard. On December 8 every date showed sold out. See our <a href=\"{XPAGE}\">McEwen Christmas Trains guide</a>."),
 ("How do I buy Sumpter Valley Railway tickets?", "Online through the railroad's FareHarbor booking pages, linked from Buy Tickets on sumptervalleyrailroad.org. For help, call the depot at (541) 894-2268 or email info@sumptervalleyrailroad.org. On a few special event days, ride tickets were sold on site instead, so read each event's note."),
 ("What is the Sumpter Valley Railroad schedule?", "Trains run on posted weekends and holidays from Memorial Day weekend to early November, then one Christmas weekend in December. In 2026 most McEwen days had trains at 10 am and 1 pm, and holiday weekends from Sumpter had trains at 11 am, 12:30, 2 and 3:30 pm. The 2027 timetable was not posted as of December 8, 2026."),
 ("How long is the Sumpter Valley Railroad ride?", "The Long Run from the McEwen Depot is a 12-mile round trip of about two and a half hours. The Short Run from Sumpter is a 6-mile round trip of about 45 minutes and runs only on Memorial Day, Fourth of July, Labor Day and Halloween weekends."),
 ("Where do you board the Sumpter Valley Railroad?", "Long Runs, train robberies and the Christmas Trains board at the McEwen Depot, 12259 Huckleberry Loop, Baker City, OR 97814, which is actually 23 miles southwest of Baker City on Highway 7. Short Runs board at Sumpter Station, 211 Austin Street, Sumpter, OR 97877."),
 ("How much does the Sumpter Valley Railroad cost?", "The railroad posts ride fares in its FareHarbor checkout rather than on its website, and children 2 and under ride free. Posted extras: a $250 season pass for ages 2 and up, a $70 locomotive cab add-on, and 10% off for groups of 10 or more."),
 ("Is the Sumpter Valley Railroad pulled by a steam engine?", "Usually that is the plan for every Long Run from McEwen, behind Heisler No. 3 or ALCO Mikado No. 19. Steam is not guaranteed: the engines are over a century old, and in moderate to high fire danger the railroad runs a diesel instead."),
 ("What is Sumpter Valley Railroad No. 19?", "A 2-8-2 Mikado built by ALCO and bought new in 1920 by the original Sumpter Valley Railway. It was sold to the White Pass and Yukon in 1940, ran out of Skagway until 1960, and came home in 1977 when the restoration bought it, with sister No. 20, for a dollar. It now runs as SVRR No. 19."),
 ("What is Sumpter Valley Railroad No. 3?", "A two-truck Heisler geared logging engine bought new by the W.H. Eccles Lumber Company in 1915. Boise Cascade later used it as a standby boiler in Cascade, Idaho, sold it to the restoration, and Union Pacific moved it to Baker free in 1971. It first carried passengers on July 4, 1976."),
 ("What is Sumpter Valley Railroad No. 20?", "Two things carry the number. ALCO Mikado No. 20, No. 19's sister engine, is held in reserve. Coach No. 20, an 1890 wooden clerestory car named the Em Eccles Jones, was bought with a 1988 gift from Emma Eccles Jones and returned to service in 1991."),
 ("What is Sumpter Valley Railroad No. 250?", "A Southern Pacific flatcar on the equipment roster, with its mate No. 251. The roster also lists boxcars, stock cars, refrigerator cars, tank cars, gondolas, hoppers from the East Broad Top and White Pass and Yukon flatcars."),
 ("What is the Sumpter Valley Railroad train robbery?", "Robbery weekends are Long Runs from McEwen where costumed bandits hold up the train. In 2026 they ran June 6 and 7, July 18 and 19 during the Miners Jubilee, August 29 and 30, and September 19 and 20, at 10 am and 1 pm."),
 ("Is there a bathroom on the Sumpter Valley train?", "No. There is no restroom on the train, but there are restrooms at or near both depots, so stop before boarding. Nothing is sold on board either; bring snacks or buy them at the depot."),
 ("Is the Sumpter Valley Railroad wheelchair accessible?", "Yes for the passenger train: the crew helps with boarding and there is a lift for wheelchair access. The locomotive cab is not accessible."),
 ("Can I bring my dog on the Sumpter Valley Railroad?", "On regular trains, well behaved pets are welcome on a lap or safely restrained. The railroad's 2026 timetable marked the December Christmas Trains as no pets allowed."),
 ("What is the history of the Sumpter Valley Railroad?", "The original Sumpter Valley Railway, the Stump Dodger, had its track scrapped in 1947. Volunteers incorporated the restoration on January 4, 1971, reopened to passengers on July 4, 1976, reached Sumpter in 1991 and moved into a reproduction Sumpter station in 2007. The district is on the National Register of Historic Places."),
 ("How can I volunteer with the Sumpter Valley Railroad?", "Fill out the volunteer form on sumptervalleyrailroad.org or email info@sumptervalleyrailroad.org. Volunteers must be members, and you must be 18 or older to work on the trains or run equipment."),
 ("What train rides are near the Sumpter Valley Railroad?", "The Eagle Cap Excursion Train in Elgin is the closest we cover, about 59 miles away. In Idaho, the Thunder Mountain Line at Horseshoe Bend is about 119 miles and the Boise Depot about 126. The Sumpter Valley Dredge State Heritage Area is right at Sumpter Station."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Sumpter Valley Railroad: <em>{len(FAQ)} questions before the trip</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Christmas Trains"), ("story", "How it was rebuilt"), ("museum", "Yard, station, roster"),
    ("trips", "Long and Short Runs"), ("cars", "Passes and prices"), ("year", "The year and alerts"), ("kids", "Trains by age"),
    ("before", "Before you go"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OPID = None
for n in ld['@graph']:
    if n.get('@id', '').endswith('#operator'): OPID = n['@id']
OP = {"@id": OPID or (U + '#operator')}
def tt(idk, name, desc, url, dur, offers=None):
    n = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families"}
    if dur: n["duration"] = dur
    if offers: n["offers"] = offers
    else: n["url"] = url
    return n
trips = [
 tt('christmas', 'Christmas Trains from McEwen', 'The 12-mile Long Run from the McEwen Depot in winter, with stove-warmed vintage coaches, carols, hot cocoa and Santa. December 11 at 4 pm, December 12 at 11 am, 1:30 and 4 pm, December 13 at 11 am and 1:30 pm, 2026.', SITE + 'special-events/christmastrains', 'PT2H30M',
    {"@type": "Offer", "url": FHB + f'items/{XITEM}/', "availability": "https://schema.org/SoldOut", "priceCurrency": "USD"}),
 tt('long-run', 'Long Run from McEwen', '12-mile round trip on narrow-gauge track from the McEwen Depot through the Sumpter Valley, usually behind a steam locomotive.', SITE + '2026calendar', 'PT2H30M'),
 tt('short-run', 'Short Run from Sumpter', '6-mile round trip from Sumpter Station on Memorial Day, Fourth of July, Labor Day and Halloween weekends.', SITE + 'faq', 'PT45M'),
 tt('train-robbery', 'Train Robbery weekends', 'Long Runs from McEwen held up by costumed bandits, on four weekends each summer.', SITE + '2026calendar', 'PT2H30M')]
found = False
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        found = True
        n['description'] = 'The Sumpter Valley Railroad is Oregon\'s only narrow-gauge, steam-powered railroad, rebuilt by volunteers since 1971 over the route of the original Sumpter Valley Railway between McEwen and Sumpter in Baker County, with Long Runs from the McEwen Depot, Short Runs from Sumpter and Christmas Trains each December.'
        n.pop('openingHoursSpecification', None)
        n['telephone'] = '+1-541-894-2268'
        n['email'] = 'info@sumptervalleyrailroad.org'
        n['priceRange'] = 'Season pass $250; cab ride add-on $70'
        n['isAccessibleForFree'] = False
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Christmas Trains 2026", "December 11 at 4 pm; December 12 at 11 am, 1:30 and 4 pm; December 13 at 11 am and 1:30 pm; from the McEwen Depot; sold out as of December 8, 2026"),
            ("Long Run", "12 miles round trip, about 2.5 hours, from the McEwen Depot"),
            ("Short Run", "6 miles round trip, about 45 minutes, from Sumpter Station on Memorial Day, Fourth of July, Labor Day and Halloween weekends"),
            ("Children", "Ages 2 and under ride free"),
            ("Season pass", "$250, ages 2 and up, valid January 1 to December 31"),
            ("Locomotive cab add-on", "$70, ages 10 and up"),
            ("Group discount", "10% for groups of 10 or more"),
            ("Steam locomotives", "Heisler No. 3 (1915) and ALCO Mikado No. 19 (1920); Mikado No. 20 in reserve"),
            ("Accessibility", "Boarding assistance and a wheelchair lift; no restroom on the train")]]
        n['image'] = [P_CROSS, P_TOWER, P_WREATH]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .svr-days", "#trips .amx-trip__k"]}
    if 'BlogPosting' in ts or 'Article' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Sumpter Valley Railroad, Sumpter Valley Railway tickets, Sumpter Valley Railroad Christmas train, Sumpter Valley Railroad schedule, McEwen Depot, Sumpter train ride, Heisler No. 3, Sumpter Valley No. 19, Train Robbery, Baker City Oregon train"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert found
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event'] + trips
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
FONT = between(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
CSS = between(AM, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
JS = between(AM, '<script id="amx-js">', '</script>')
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={"christmas-2027":"Christmas Trains 2027","robberies":"Train Robbery weekends","long-run":"Long Run dates","short-run":"Short Runs from Sumpter","fall":"Fall Foliage trains","timetable-2027":"The 2027 timetable"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Sumpter Valley Railroad: Christmas Trains, Long and Short Runs from McEwen and Sumpter"'),
             ('"arkansas-missouri"', '"sumpter-valley"'), ('"amx-1"', '"amx-sumpter-1"'), ('"ar-springdale"', '"or-mcewen"'),
             ('"Arkansas & Missouri Railroad"', '"Sumpter Valley Railroad"'), ('"Springdale"', '"McEwen"'), ('"Arkansas"', '"Oregon"'),
             ('"Pick at least one trip."', '"Tick at least one train first."'),
             ('"The trips, cars and fares for the A&M train: "', '"Christmas Trains, robbery weekends and station tips for the Sumpter Valley Railroad: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-svr">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
#people .amx-trip__act,.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-depots h3{margin-top:0}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + fares + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-oregon"><span aria-hidden="true">&larr;</span> All train museums in Oregon</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), NEW.count('asn=fhdn'))
