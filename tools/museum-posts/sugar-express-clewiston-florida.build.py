# Sugar Express (Clewiston FL): Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon card and the
# generic coloring pages box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, socials, actions,
# passport row (We've been here), don't miss, only here, nearby, more for train families, claim box, sources, cross-links.
import json, re, html as H
SLUG = 'sugar-express-clewiston-florida'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()
AV = json.load(open(W + 'avail.json'))

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
TAG = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHB = 'https://fareharbor.com/embeds/book/sugarexpress/items/'
def fh(path, label, cls='amx-btn', key=''):
    return (f'<a class="{cls}" href="{FHB}{path}{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
SITE = 'https://sugarexpress.com/'
UP = SITE + 'wp-content/uploads/sites/8537/'
def photo(path, w, h, alt, cap, credit='Sugar Express'):
    q = '?w=1200' if w > 1200 else ''
    if w > 1200: h = round(h * 1200 / w); w = 1200
    return (f'<figure class="amx-ph"><img src="{UP}{path}{q}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
CLEW_PAGE = '/christmas-train-rides/florida/santa-express-clewiston'
SEB_PAGE = '/christmas-train-rides/florida/santa-express-sebring'
I = {'clew': 694159, 'seb': 694143, 'lpl': 694113, 'ice': 752312, 'rum': 752316, 'brunch': 752319, 'ny': 752324, 'val': 752326, 'fest': 694142, 'suds': 694058}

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

badges = one(badges, '2026 to 2027 season runs October to March on scheduled dates',
             'Santa Express December 11 to 23; the 2026 to 2027 season runs October to May')
glance = re.sub(r'(<dt>Hours</dt><dd>)[^<]*(</dd>)', r'\1No open hours: you ride on posted departure dates only. Santa Express leaves at 10 am, 1 pm and 4 pm; most other trips leave Clewiston between 10 am and 5 pm. Board 30 minutes early.\2', glance)
glance = re.sub(r'(<dt>Admission</dt><dd>)[^<]*(</dd>)', r'\1Santa Express: Deluxe Coach $60 ages 15 and up, $50 ages 4 to 14. Two-hour trips from $55, the Lake Placid Limited from $85 (posted December 8, 2026)\2', glance)
glance = re.sub(r'(<dt>Train rides</dt><dd>)[^<]*(</dd>)', r'\1Two-hour round trips from Clewiston, a 2.5-hour Sunday brunch train toward Fisheating Creek, the Archbold Arrow, and the full-day Lake Placid Limited, October to May\2', glance)
glance = re.sub(r'(<dt>Seasonal events</dt><dd>)[^<]*(</dd>)', r'\1Santa Express (Clewiston and Sebring), New Year Moore Haven Meteor, Archbold Arrow, Valentine&rsquo;s Brunch Train, Ice Cream Train, Sugar Fest trains, Rum Train\2', glance)
glance = re.sub(r'(<dt>Plan for</dt><dd>)[^<]*(</dd>)', r'\1About 2 hours for most trips, 2.5 hours for brunch trains, 7 hours for the Lake Placid Limited, plus 30 minutes to park and board\2', glance)
glance = re.sub(r'(<dt>Accessibility</dt><dd>)[^<]*(</dd>)', r'\1None of the historic cars is ADA accessible; guests with walkers or scooters can ride if they can manage the steps with staff help. Every ticketed car except open-air No. 2374 has heat and air conditioning, and there are restrooms on board.\2', glance)
assert '$50 ages 4 to 14' in glance and 'ADA' in glance and 'Fisheating' in glance
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Clewiston sits on the south rim of Lake Okeechobee, so every rail museum is a drive to one coast or the other. East, about 55 miles, the <a href="/museums/flagler-museum-palm-beach-florida">Flagler Museum</a> in Palm Beach keeps Henry Flagler&rsquo;s private railcar, a good pairing with an engine that once worked his Overseas Railroad. West, about 60 miles, the <a href="/museums/railroad-museum-of-south-florida-fort-myers">Railroad Museum of South Florida</a> fills an afternoon in Fort Myers, and about 85 miles southeast the <a href="/museums/gold-coast-railroad-museum-miami-florida">Gold Coast Railroad Museum</a> in Miami looks after U.S. Sugar&rsquo;s old steam engines Nos. 113 and 153. <a href="/museums/train-museums-florida">Every Florida train museum</a> is on one map.</p>')
for s in ['flagler-museum-palm-beach-florida', 'railroad-museum-of-south-florida-fort-myers', 'gold-coast-railroad-museum-miami-florida', 'train-museums-florida']:
    assert ('href="/museums/' + s + '"') in O, s

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 14 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">Sugar Express is U.S. Sugar&rsquo;s passenger train in Clewiston, Florida, running vintage name-train coaches over the same rails that haul cane to the company&rsquo;s mill, '
        'sometimes behind No. 148, a 1920 steam engine from the Florida East Coast&rsquo;s Overseas Railroad. In December its Santa Express leaves Clewiston and Sebring for two-hour rides through the Glades.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
DAY = {'2026-12-11': 'Fri, Dec 11', '2026-12-12': 'Sat, Dec 12', '2026-12-13': 'Sun, Dec 13', '2026-12-18': 'Fri, Dec 18', '2026-12-19': 'Sat, Dec 19',
       '2026-12-20': 'Sun, Dec 20', '2026-12-22': 'Tue, Dec 22', '2026-12-23': 'Wed, Dec 23'}
HR = {'10:00': '10 am', '13:00': '1 pm', '16:00': '4 pm'}
def board():
    rows = {}
    for town, key in (('Clewiston', 'clew'), ('Sebring', 'seb')):
        for st, pk in AV[key]:
            rows.setdefault(st[:10], (town, key, []))[2].append((st[11:16], pk))
    out = []
    for d in sorted(rows):
        town, key, slots = rows[d]
        power = 'steam No. 148' if d == '2026-12-12' else 'diesel'
        btns = ''.join(fh(f'{I[key]}/availability/{pk}/book/', HR[t], 'amx-chip', f'{key}-{d[8:]}-{t[:2]}') for t, pk in slots)
        out.append(f'<li><b>{DAY[d]}</b><span>{town} &middot; {power}<br>{btns}</span></li>')
    return '<ul class="amx-cal sxp-board" role="list">' + ''.join(out) + '</ul>'

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="sxp-xmas-h"><h2 id="sxp-xmas-h">Santa rides the cane line</h2>
<p>The Santa Express is a ride with no destination. The train rolls out through cane fields and farm country, Santa climbs aboard partway, and then it brings everyone back to where they started, two hours in all. The railroad runs it from two towns: its home base in Clewiston and, new for 2026, Sebring, up US 27 on the north side of the lake. The November dates and the December 6 steam run from Sebring are done. Here is every departure still on the schedule, read from the railroad&rsquo;s schedule page and its FareHarbor calendar on December 8, 2026. Each time below opens that exact train in FareHarbor.</p>
{board()}
<p class="amx-note">December 12 out of Clewiston is the only remaining Santa date the schedule marks as steam; every other date is diesel. The railroad notes that even steam trains often carry a diesel on the rear, because there are few places on the line to turn an engine around.</p>
{photo("2026/04/florida-santa-train-ride.jpg", 2048, 1380, "Santa in his red suit leaning out of a silver passenger car window and waving as the train runs behind a steam engine", "Santa waving from a coach window on the Santa Express.")}
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>5</b><span>Clewiston dates left</span></div><div class="amx-trip__b"><h3>Santa Express from Clewiston</h3><p class="amx-trip__k">December 11 (1 and 4 pm), 12 and 13 (10 am, 1 and 4 pm), 22 and 23 (1 and 4 pm), 2026</p><p>Boarding is at the railroad&rsquo;s Clewiston yard, 165 Basilan Crescent. Inside, the coaches are trimmed with garlands and lights and the carols are the classic ones. Midway through, Santa works his way down the train, stopping at every child with a cookie and a keepsake gift. Families in the Palmdale dining car get sweets, hot chocolate and desserts at their table. After Santa has been by, the crew invites riders back to Miami Locks, the open-air souvenir car, to watch the fields go past in the breeze.</p><div class="amx-trip__act">{fh(f"{I['clew']}/calendar/2026/12/", "See every Clewiston seat", "amx-btn amx-btn--go", "clew")}<a class="amx-btn" href="{CLEW_PAGE}">Our Clewiston Santa guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>3</b><span>Sebring dates left</span></div><div class="amx-trip__b"><h3>Santa Express from Sebring</h3><p class="amx-trip__k">December 18, 19 and 20, 2026, at 10 am, 1 pm and 4 pm, diesel</p><p>The railroad calls this one South Central Florida&rsquo;s newest holiday tradition. It is the same two-hour ride, Santa and all, starting from Sebring instead. You park and board at 100 Blue Streak Boulevard, Sebring, FL 33870, and only where the railroad&rsquo;s signs say to. For families in Highlands County or coming down US 27 from Orlando, it saves the drive around the lake.</p><div class="amx-trip__act">{fh(f"{I['seb']}/calendar/2026/12/", "See every Sebring seat", "amx-btn amx-btn--go", "seb")}<a class="amx-btn" href="{SEB_PAGE}">Our Sebring Santa guide</a></div></div></li>
</ol>
<h3 class="amx-h3">Santa Express seats and prices</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">Santa Express fares by car, as posted December 8, 2026</caption><thead><tr><th scope="col">Where you sit</th><th scope="col">Adult</th><th scope="col">Child 4 to 14</th><th scope="col">Group of 4</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><th scope="row">Deluxe Coach (829, 664, 843 or 1002)</th><td>$60</td><td>$50</td><td>None</td><td>Open seating, climate controlled, restrooms; the family default</td></tr>
<tr><th scope="row">Open Air Car No. 2374</th><td>$60</td><td>$60</td><td>None</td><td>All ages, bench seats, no air conditioning; restrooms in the next car</td></tr>
<tr><th scope="row">Palmdale family table</th><td>None</td><td>None</td><td>$340</td><td>First Class dining car table for 4 of any age, with sweets, hot chocolate and desserts</td></tr>
<tr><th scope="row">Fort Mitchell, First Class</th><td>$75</td><td>$75</td><td>$300</td><td>Per seat or a whole table for 4, all ages</td></tr>
<tr><th scope="row">Bay Biscayne Tavern</th><td>$95</td><td>None</td><td>None</td><td>Ages 21 and up</td></tr>
<tr><th scope="row">Bay Biscayne Observation</th><td>$105</td><td>None</td><td>None</td><td>Ages 21 and up</td></tr>
</tbody></table></div>
<p>The private Pullman car Clewiston, with its own lounge, dining room and suites, is $1,800 for a party of up to 14 (some of the railroad&rsquo;s pages say 12, so ask). The fare list has no separate line for children under 4; email <a href="mailto:contact@sugarexpress.com">contact@sugarexpress.com</a> before you book if you are bringing a lap baby.</p>
<div class="amx-depots"><div>{photo("2026/08/Santa-Express-Clewiston-image-2.jpg", 589, 641, "Santa in a red velvet suit handing a gift box to smiling young boys at their seats in a decorated passenger car", "Santa stops at every child with a gift.")}</div><div>{photo("2026/08/Santa-Express-Clewiston-image-1.jpg", 640, 503, "The Bay Biscayne lounge car decorated for Christmas with garlands and string lights over armchairs and sofas", "The Bay Biscayne lounge, dressed for December.")}</div></div>
<p class="amx-note">Dates, times, power and fares from sugarexpress.com (schedule, Santa Express Clewiston and Sebring pages) and the Sugar Express FareHarbor calendars, checked December 8, 2026. Refunds are only possible more than 30 days out, carry a 25% service charge and depend on a waitlist, so pick your date with care. More Santa trains around the state are in our <a href="/christmas-train-rides/florida">Florida Christmas train rides</a> list.</p></section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="sxp-story-h"><h2 id="sxp-story-h">Engine 148 went the long way home</h2>
<p>The star of Sugar Express is a light Pacific, a 4-6-2 built by the American Locomotive Company in Richmond, Virginia, in 1920 for the Florida East Coast Railway. The FEC bought dozens of nearly identical engines for its flat route, and No. 148 hauled passengers and freight over the Overseas Railroad, the 128-mile extension the FEC built between 1905 and 1912 to reach Key West from Miami. The Labor Day Hurricane of 1935 wrecked long stretches of the viaducts between the islands, and with the Depression on, the line never ran again.</p>
<p>U.S. Sugar was already a rail customer of the FEC&rsquo;s cast-offs. In the 1930s it bought No. 148&rsquo;s sisters, Nos. 98, 113 and 153, to drag cane from the fields to the mill, and in 1952 it bought No. 148 too. The company ran steam until the early 1960s, then switched to diesel-electric power. Nos. 113 and 153 went to the Gold Coast Railroad Museum in Miami. No. 148 was sold in 1969 to Sam Freeman, who took it north to New Jersey.</p>
<ul class="amx-cal" role="list">
<li><b>1920</b><span>Built by ALCO in Richmond for the Florida East Coast Railway.</span></li>
<li><b>1935</b><span>The Labor Day Hurricane ends the Overseas Railroad it had worked.</span></li>
<li><b>1952</b><span>Sold to U.S. Sugar to haul cane in Clewiston.</span></li>
<li><b>1969</b><span>Sold to Sam Freeman; runs on the Black River &amp; Western in New Jersey from 1971 to 1973, then gets boiler and mechanical work at the New Hope &amp; Ivyland and pulls tourist trains around New Jersey.</span></li>
<li><b>1982</b><span>After Freeman dies, it is donated to the Connecticut Valley Railroad Museum.</span></li>
<li><b>1988 to 2005</b><span>Sold to a private owner, moved to Michigan in the early 1990s under another owner, then shipped to Monte Vista, Colorado, in 2005.</span></li>
<li><b>2016</b><span>U.S. Sugar, led by CEO Robert H. Buker, Jr., buys it back to restore it to steam.</span></li>
<li><b>2020</b><span>April: outside preservation experts and more than two dozen U.S. Sugar employees finish the four-year restoration, in time for its 100th birthday.</span></li></ul>
{photo("2026/04/FEC-148-Charter_ACM_Print-138-1.jpg", 6000, 4000, "Black steam locomotive 148 with a yellow passenger train beside a stucco depot in low evening sun", "No. 148, restored to how it looked when new.")}
<p>The restoration put it back to as-built condition with some modern safety and emissions upgrades, and the railroad says it can burn several kinds of fuel oil, including vegetable oil and recycled motor oil. The engine could reach 70 mph; on this railroad the limit is 40. U.S. Sugar has also given away a steam engine of its own: No. 1504, a light Pacific built by Richmond Locomotive Works in August 1919 for the Atlantic Coast Line, now belongs to the Tennessee Valley Railroad Museum in Chattanooga.</p>
</section>
<section class="rtt-mp-sec amx" id="museum" aria-labelledby="sxp-cane-h"><h2 id="sxp-cane-h">A passenger train borrowed from the cane harvest</h2>
<p>U.S. Sugar was founded in 1931 and farms more than 230,000 acres in south-central Florida. Rail is how its cane gets to the mill. The company runs two railroads: the U.S. Sugar Railroad (USSC), about 120 miles of track that bring cane from the fields to the Clewiston plant, and the South Central Florida Express (SCXF), which carries finished sugar out to the national network and serves a few freight customers around Lake Okeechobee. The SCXF main line from Sebring to Lake Harbor, 87 miles, was built by the Atlantic Coast Line; the 71 miles from Lake Harbor to Fort Pierce are the FEC&rsquo;s Fort Pierce Subdivision.</p>
<p>Sugar Express runs on the SCXF, which makes it the first regular passenger service on the route since the Atlantic Coast Line and the FEC dropped their passenger trains more than 50 years ago. The company calls it an outreach, education and tourism program, and the railroad bills itself as Florida&rsquo;s only mainline excursion railroad; its Facebook page calls it the state&rsquo;s only steam-powered passenger excursion train. Railroad superintendent M. Scott Ogle greets visitors on the website with a line that sums it up: &ldquo;Thank you for being a part of the Sugar Express Story. Together, We&rsquo;re Making History.&rdquo;</p>
{photo("2024/12/sugar-express-cane-train-2024.jpg", 2100, 1512, "Steam locomotive 148 trailing white smoke as it pulls yellow passenger cars across a flat green cane field", "Steam across the cane fields.")}
<p>The harvest runs from October to May, the same months as the passenger season, so a ride can cross paths with the real work. Cane rides in about 800 captive cane cars that tip sideways to dump through a hinged door; around 250 of them are more than 50 years old. Out the window riders see cane, orange groves, palm farms, lakes and streams, wooden trestles and swing bridges, and, the railroad says, alligators fairly often.</p>
{photo("2026/04/Hastings-Binnell-local-1024x666-1.jpg", 1024, 666, "Black and white photo of U.S. Sugar steam engine 98 pulling a long string of loaded cane cars past a mill smokestack", "U.S.S.C. No. 98, one of 148&rsquo;s FEC sisters, on a cane train in the steam era.", "Hastings Binnell, via Sugar Express")}
</section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on Sugar Express">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
def trip(n, unit, title, when, body, btns, xm=False):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p><div class="amx-trip__act">{btns}</div></div></li>')
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="sxp-ways-h"><h2 id="sxp-ways-h">After Christmas: six more ways aboard</h2>'
        '<p>Every trip below is a ride, not a walk-through museum, and all of them except the Archbold Arrow sell through the railroad&rsquo;s FareHarbor pages. Dates come from the 2026 to 2027 schedule as posted on December 8, 2026; it runs through May.</p><ol class="amx-list" role="list">'
 + trip(7, 'hours, all ages', 'Lake Placid Limited', 'January 23, February 27, March 27, April 24, May 15 and May 29, 2027; leaves Clewiston 10 am, leaves Lake Placid 3 pm',
        'The railroad&rsquo;s most popular trip and its longest. A U.S. Sugar diesel leads north along the old Atlantic Coast Line through Moore Haven, Palmdale, Venus and Childs, past cane, orange groves, marsh and trestles. Lake Placid, the Caladium Capital of the World and the Town of Murals, gives you three hours for lunch, its 47 murals and its restored depot. No. 148 brings the train home on the southbound leg.',
        fh(f"{I['lpl']}/calendar/", 'Book Lake Placid Limited', 'amx-btn amx-btn--go', 'lpl') + ext(SITE + 'train-rides/lake-placid-limited/', 'Trip details', 'amx-btn'))
 + trip(2, 'hours, all ages', 'Ice Cream Train', 'February 28 and April 10, 2027, 1 pm, diesel',
        'The gentle first ride. Every rider gets a pre-packed ice cream treat; First Class guests get a hand-scooped sundae with their pick of toppings, and bottled water is free for all.',
        fh(f"{I['ice']}/calendar/", 'Book Ice Cream Train', 'amx-btn amx-btn--go', 'ice'))
 + trip(2.5, 'hours, all ages', 'Sunday Brunch and Valentine&rsquo;s Brunch', 'Valentine&rsquo;s Brunch February 13, 2027, 11 am; Sunday Brunch May 16, 2027; diesel, toward Palmdale and Fisheating Creek',
        'Coach and open-air riders get cookies and snacks; First Class tables get the brunch itself. Tables in the Palmdale seat four.',
        fh(f"{I['val']}/calendar/", 'Book Valentine&rsquo;s Brunch', 'amx-btn amx-btn--go', 'val') + fh(f"{I['brunch']}/calendar/", 'Book Sunday Brunch', 'amx-btn', 'brunch'))
 + trip(2, 'hours, steam', 'Sugar Fest trains', 'March 12, 2027 (Spritzer, 4:30 pm, 21+) and March 13, 2027 (Sugar Fest Experience Train, 11:30 am and 2:30 pm)',
        'Steam excursions timed to the Clewiston Sugar Festival in March. The Spritzer is the grown-up evening run; the Saturday trains, which the railroad calls the family-friendly Sugar Fest Local, run about an hour and a half.',
        fh(f"{I['fest']}/calendar/", 'Book Sugar Fest trains', 'amx-btn amx-btn--go', 'fest'))
 + trip(1, 'day out, diesel', 'Archbold Arrow', 'January 16, 2027, 10 am, Clewiston to Archbold and back',
        'A longer run north to Archbold. The schedule lists it, but no booking page was posted when we checked, so watch the schedule page.',
        ext(SITE + 'schedule/', 'Sugar Express schedule', 'amx-btn'))
 + trip(21, 'and over only', 'Rum Train, New Year Meteor and Sunset &amp; Suds', 'New Year Moore Haven Meteor January 2, 2027, 4 pm, steam; Rum Train April 10, 2027, 5 pm',
        'Adults-only evening trips. The New Year train runs behind No. 148 from Clewiston to Moore Haven and back. Sunset &amp; Suds is a late-afternoon happy hour run; it had no 2027 date when we checked.',
        fh(f"{I['ny']}/calendar/", 'Book New Year Meteor', 'amx-btn', 'ny') + fh(f"{I['rum']}/calendar/", 'Book Rum Train', 'amx-btn', 'rum'))
 + '</ol>' + photo("2026/04/lake-placid-and-148.jpg", 2200, 1236, "Steam engine 148 waiting beside the restored stucco Lake Placid depot with a red caboose on the next track", "No. 148 at the Lake Placid depot during the Limited&rsquo;s layover.")
 + '<p>Groups of 20 or more can ask for priority seats on public trains, and a car or the whole train can be chartered from Clewiston, Lake Placid or Sebring, with catering from local restaurants and breweries if you want it. The full train takes about 300 guests; single cars hold roughly 40 to 60, and the Palmdale and the Clewiston can also host parties parked at the Clewiston yard. '
 + ext(SITE + 'train-rides/group-sales/', 'Group sales form') + '.</p></section>\n')

cars_rows = [('Open Air Car No. 2374', '$55', '$55', '$85', 'All ages; benches, no air conditioning'),
             ('Deluxe Coach 1002', '$65', '$65', '$95', 'Walk-over seats you can flip'),
             ('Deluxe Coach 829, 843 or 664', '$65', '$65', '$120', 'Semi-reclining seats'),
             ('Palmdale, one First Class seat', '$85', '$95', '$150', 'Table car; snacks and appetizers included'),
             ('Palmdale, table for four', '$320', '$360', '$620', 'Whole table, any ages'),
             ('Bay Biscayne Tavern', '$75', '$95', '$178', '21 and up'),
             ('Bay Biscayne Observation', '$105', '$125', '$212', '21 and up; 14 cushioned chairs'),
             ('Private car Clewiston', '$1,500', '$1,800', '$2,200', 'Up to 14 guests; $1,550 on Sugar Fest trains')]
roster = [('Bay Biscayne, No. 6607', 'Budd, 1939', 'A First Class lounge and observation car built for the FEC&rsquo;s New York to Miami Champion, with a 1940s serving counter and big windows. Privately owned and leased.'),
          ('Palmdale, No. 7137', 'Budd, 1952', 'Built as the Pennsylvania Railroad&rsquo;s William Penn for New York to Washington trains, later the Anthony Wayne under Amtrak until 1992. Now the First Class dining car.'),
          ('Lake Okeechobee, No. 1002', 'ACF, 1953', 'Built for Union Pacific&rsquo;s City of Los Angeles streamliner, retired in 1968, later used by the Great Northern and in early New Jersey Transit commuter service. Rebuilt in Clewiston.'),
          ('Deluxe Coach No. 829', 'Budd, 1949', 'One of 19 cars Southern Railway bought for The Southerner, The Tennessean and The Royal Palm. Amtrak ran it until 1982.'),
          ('Deluxe Coach No. 843', 'Pullman-Standard, 1958', 'Finished by Southern&rsquo;s Hayne Shops as a 52-seat coach, then a Norfolk Southern steam excursion car until 1994, then sold in 1994 to the New York and Susquehanna Railroad. Privately owned and leased.'),
          ('Miami Locks, No. 3674', 'ACF, 1955', 'A Santa Fe railway post office car that rode El Capitan, The Chief and the Super Chief. Now the open-air souvenir car.'),
          ('Lake Placid, No. 2374', 'Open-air coach', 'Open sides and benches with nearly 360 degrees of view: the loudest, breeziest seat on the train.'),
          ('Clewiston', 'Pullman business car', 'A 1930s-style private car with lounge, dining room and suites, booked by one party at a time.')]
fares = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="sxp-cars-h"><h2 id="sxp-cars-h">Seats from the great name trains</h2>'
 '<p>Most of the Sugar Express consist came from somewhere grand: the Champion, the City of Los Angeles, the Southerner, the Super Chief and Pennsylvania Railroad corridor trains. The group sales page describes the usual set as three deluxe coaches, one dining car with tables and an open-air car with benches, with two restrooms; the Tour Our Train page lists the full roster below. Every car except the open-air ones has heat and air conditioning, and First Class fares include light refreshments, snacks and appetizers. Drinks and food are sold on board by card only, and you may bring your own.</p>'
 + '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{a}</b><span>{b}</span></dt><dd>{c}</dd></div>' for a, b, c in roster) + '</dl>'
 + '<h3 class="amx-h3">What each seat costs on the other trips</h3>'
 + '<div class="amx-tbl"><table><caption class="rtt-sr">Sugar Express fares per seat by trip type, as posted December 8, 2026</caption><thead><tr><th scope="col">Seat</th><th scope="col">2-hour trips</th><th scope="col">Sunday Brunch</th><th scope="col">Lake Placid, Valentine&rsquo;s</th><th scope="col">Notes</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>' for a, b, c, d, e in cars_rows) + '</tbody></table></div>'
 + '<p>&ldquo;2-hour trips&rdquo; means the Ice Cream Train, the Rum Train, the New Year Meteor and the Sugar Fest trains. No separate senior fare is posted for any trip; fares go by car, not by age, except on the Santa Express. Ask the railroad by email whether any discount applies before you book.</p>'
 + '<div class="amx-depots"><div>' + photo("2024/12/Sugar-Express-Open-Air-Car-Lake-Placid-scaled-1.jpg", 2560, 1760, "Inside the open-air car Lake Placid: yellow window frames, long red benches down the middle and ceiling fans", "Open Air Car No. 2374, Lake Placid.")
 + '</div><div>' + photo("2024/08/bay-obs.jpg", 2100, 1575, "The Bay Biscayne observation lounge with upholstered armchairs and wide windows along both sides", "The 1939 Bay Biscayne observation lounge.") + '</div></div>'
 + '<p class="amx-note">Car histories from the railroad&rsquo;s Tour Our Train page; fares from each trip page on sugarexpress.com, read December 8, 2026. FareHarbor shows the final price at checkout.</p></section>\n')

ycal = [('October', 'The season opens with a Lake Placid Limited, an Ice Cream Train, a Rum Train and a Sunday brunch run'),
        ('November', 'Lake Placid Limited; Santa Express starts Thanksgiving weekend'),
        ('December', 'Santa Express from Clewiston and Sebring'),
        ('January', 'New Year Moore Haven Meteor, Archbold Arrow, Lake Placid Limited'),
        ('February', 'Valentine&rsquo;s Brunch Train, Lake Placid Limited, Ice Cream Train'),
        ('March', 'Sugar Fest trains for the Clewiston Sugar Festival; Lake Placid Limited'),
        ('April and May', 'Ice Cream and Rum Trains, more Lake Placid Limiteds, a May Sunday Brunch'),
        ('Summer', 'A break; in past years the railroad has added summer festival trains in Lake Placid and published the next schedule after the break')]
opts = [('santa-2027', 'Santa Express 2027', True), ('lake-placid', 'Lake Placid Limited', False), ('ice-cream', 'Ice Cream Train', False),
        ('brunch', 'Brunch trains', False), ('sugar-fest', 'Sugar Fest steam trains', False), ('schedule-2027', 'Next season&rsquo;s schedule', True)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="sxp-year-h"><h2 id="sxp-year-h">Sugar Express calendar and seat alerts</h2>
<p>The passenger season follows the cane harvest: trains from October to May, then a summer pause. This is the pattern of the 2026 to 2027 schedule.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
{photo("2026/04/moore-haven-train-ride-bridge.jpg", 2100, 1384, "The front of steam engine 148 wearing a Christmas wreath with a red bow and an American flag, crossing a bridge over wide water", "No. 148 in its holiday wreath crossing the water at Moore Haven.")}
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="sxp-alert-h"><h3 id="sxp-alert-h">Get a note when Clewiston posts new trains</h3><p>Steam dates and the Palmdale family tables go first. Pick the trips you care about and we will write once when the railroad opens them.</p>
<fieldset><legend class="rtt-sr">Trips to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me first</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family train guide that is not part of Sugar Express or U.S. Sugar. One click unsubscribes you. <a href="/privacy">How we handle email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="sxp-kids-h"><h2 id="sxp-kids-h">Which Glades trip suits your child</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>Santa Express or the Ice Cream Train in a Deluxe Coach: two hours, air conditioning, restrooms in the car, and room to walk the aisle. Ask about lap babies before booking, since fares start at age 4.</span></li>
<li><b>4 to 10</b><span>Santa Express is the one. Book a Palmdale family table if you want hot chocolate and a table to color on; take a turn in the open-air car after Santa has been by.</span></li>
<li><b>Big kids and train fans</b><span>Pick the December 12 Clewiston steam date, a Sugar Fest train or the Lake Placid Limited, where No. 148 pulls the whole way home and the layover gives them murals to count.</span></li>
<li><b>Grown-ups only</b><span>Rum Train, the New Year Meteor, Sunset &amp; Suds and the Bay Biscayne seats on every train are 21 and over.</span></li></ul>
{photo("2026/04/Sugar-Express-Waving-Passengers.jpg", 4007, 3005, "A dad and three boys standing at the open side of a rail car, waving at the green countryside as the train moves", "Waving at the fields from the open side of the train.")}
<p>A game for the ride: before you leave, tell the kids to watch for three things the railroad says riders see, a cane car, a swing bridge and an alligator, and to shout when they spot one.</p></section>
'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=165%20Basilan%20Crescent%2C%20Clewiston%2C%20FL%2033440'
MAPS = 'https://www.google.com/maps/search/?api=1&amp;query=100%20Blue%20Streak%20Boulevard%2C%20Sebring%2C%20FL%2033870'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="sxp-before-h"><h2 id="sxp-before-h">Before you head for Basilan Crescent</h2>
<div class="amx-depots"><div><h3>Clewiston boarding</h3><p>Every trip from Clewiston parks and boards at 165 Basilan Crescent, Clewiston, FL 33440, in town on the south side of Lake Okeechobee. Park and board only where the railroad&rsquo;s signs point. {ext(MAP, "Open in Maps")}</p></div>
<div><h3>Sebring boarding</h3><p>The December Sebring Santa trains park and board at 100 Blue Streak Boulevard, Sebring, FL 33870. The same signs-only rule applies. {ext(MAPS, "Open in Maps")}</p></div></div>
<ul class="amx-dos" role="list"><li><b>Be there 30 minutes early.</b> The train will not wait, late arrivals get no refund, and unclaimed reserved seats are resold 10 minutes before departure.</li><li><b>Closed-toe shoes for everyone.</b> Flip-flops, sandals and heels are not allowed; the ground at the boarding sites can be gravel and uneven, and the car steps are high.</li><li><b>Steps and narrow aisles.</b> No car is ADA accessible. Riders with walkers or scooters can come if they can climb the steps with crew help; email ahead.</li><li><b>Rain or shine.</b> Trains run in wet weather. A hurricane advisory can cancel and reschedule a trip.</li><li><b>Check the town on your ticket.</b> Santa Express sells from both Clewiston and Sebring under almost the same name, and the two boarding sites are in different towns.</li><li><b>Food is fine.</b> Bring snacks and drinks; on-board sales are card only.</li><li><b>Service animals only.</b> Pets stay home.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Fares and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</section>
'''

support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="sxp-people-h"><h2 id="sxp-people-h">The crew behind the cane-country train</h2>
<p>Sugar Express is run by U.S. Sugar, through Sugar Express, LLC, with superintendent M. Scott Ogle and the crews who keep No. 148, the borrowed diesels and the vintage coaches running on a busy freight railroad. Riders keep it going by booking trips, bringing groups and following along on Facebook, Instagram and YouTube (SugarExpressFL) for new dates. On review sites riders keep mentioning friendly staff and clean, well kept cars, and one Tripadvisor reviewer who rode at the Sugar Festival ranked it first among the many excursions they had taken.</p>
<div class="amx-trip__act">{ext(SITE + "get-tour-updates/", "Railroad mailing list", "amx-btn")}{ext(SITE + "train-rides/charter-a-train/", "Charter a train", "amx-btn")}{ext(SITE + "contact-us/", "Contact Sugar Express", "amx-btn")}</div></section>
'''

share = '''<aside class="amx amx-share" aria-labelledby="sxp-share-h" data-ke-skip><img src="https://sugarexpress.com/wp-content/uploads/sites/8537/2026/04/florida-santa-train-ride.jpg?w=800" alt="" width="800" height="539" loading="lazy" decoding="async"><div><h2 id="sxp-share-h">Planning Santa with the grandparents?</h2><p>Send them the Clewiston and Sebring times, the car prices and the shoe rule in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(SITE + 'schedule/', '2026 to 2027 schedule'), (SITE + 'santa-express-clewiston/', 'Santa Express Clewiston'), (SITE + 'santa-express-sebring/', 'Santa Express Sebring'),
        (SITE + 'us-sugar-148-train-history/', 'U.S. Sugar 148 history and restoration'), (SITE + 'tour-our-train/', 'Tour Our Train'), (SITE + 'route-map/', 'Route Map'),
        (SITE + 'train-rides/lake-placid-limited/', 'Lake Placid Limited'), (SITE + 'faq/', 'FAQ'), (SITE + 'train-rides/group-sales/', 'Group Sales'), (SITE + 'news/', 'News')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis) + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Sugar Express: {t}{NT}</a></li>' for h, t in srcs)
       + f'<li><a href="{FHB}{I["clew"]}/calendar/2026/12/{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Sugar Express on FareHarbor{NT}</a></li>'
       + '</ul><p>Dates, fares, policies and history come from the railroad&rsquo;s own website, its FareHarbor booking calendars and its social pages, read December 8, 2026, with some background first gathered from Wikipedia. Photos are the railroad&rsquo;s own, from sugarexpress.com.</p></details>')

FAQ = [
 ("Does Sugar Express have a Christmas train?", f"Yes, the Santa Express: a two-hour round trip with decorations, carols, treats and Santa coming through the cars to give each child a cookie and a small gift. In 2026 the remaining dates are December 11, 12, 13, 22 and 23 from Clewiston and December 18, 19 and 20 from Sebring, at 10 am, 1 pm and 4 pm (Clewiston has no 10 am train on December 11, 22 and 23). See our <a href=\"{CLEW_PAGE}\">Clewiston Santa Express guide</a>."),
 ("How much are Santa Express tickets?", "In a Deluxe Coach, $60 for ages 15 and up and $50 for ages 4 to 14. The open-air car is $60, a Palmdale family table for four is $340, Fort Mitchell First Class is $75 a seat or $300 a table for four, the 21-and-over Bay Biscayne seats are $95 and $105, and the private car is $1,800. Prices as posted December 8, 2026."),
 ("Is the Santa Express pulled by a steam engine?", "On one remaining 2026 date. The schedule marks Saturday, December 12 from Clewiston as steam; the other December dates are diesel. Steam trains often carry a diesel on the rear as well, because the line has few places to turn an engine."),
 ("Where do you board the Sugar Express in Clewiston?", "At 165 Basilan Crescent, Clewiston, FL 33440. Park and board only where the railroad's signs show, and arrive at least 30 minutes before departure. Sebring Santa trains board at 100 Blue Streak Boulevard, Sebring, FL 33870."),
 ("Does Sugar Express have senior ticket prices?", "No separate senior fare is posted. Fares are set by car and trip, from $55 for an open-air seat on a two-hour trip, and only the Santa Express has a child price. Email contact@sugarexpress.com to ask whether any discount applies."),
 ("What is the Sugar Express schedule for 2026 and 2027?", "After the Santa Express, the posted schedule lists the New Year Moore Haven Meteor (January 2), the Archbold Arrow (January 16), Lake Placid Limiteds on January 23, February 27, March 27, April 24, May 15 and May 29, the Valentine's Brunch Train (February 13), Ice Cream Trains (February 28 and April 10), Sugar Fest trains (March 12 and 13), a Rum Train (April 10) and a Sunday Brunch Train (May 16)."),
 ("How long is the Sugar Express ride?", "Most trips are about two hours round trip. The brunch trains run about two and a half hours, the Sugar Fest trains about an hour and a half to two hours, and the Lake Placid Limited is a full day of about seven hours with a three-hour layover in Lake Placid."),
 ("What is the Lake Placid Limited?", "The railroad's most popular trip: a full day from Clewiston to Lake Placid and back, leaving at 10 am and starting home from Lake Placid at 3 pm. A diesel leads north and steam engine No. 148 brings the train south. Fares start at $85 for the open-air car."),
 ("What is engine No. 148?", "A 4-6-2 steam locomotive built by ALCO in Richmond, Virginia, in 1920 for the Florida East Coast Railway, where it worked the Overseas Railroad to Key West. U.S. Sugar bought it in 1952, sold it in 1969, bought it back in 2016 and returned it to steam in April 2020."),
 ("Is Sugar Express good for young kids?", "Yes, on the right train. The Santa Express and the Ice Cream Train are two hours, open to all ages and have restrooms on board. Skip the 21-and-over trains, and keep the seven-hour Lake Placid Limited for kids who can manage a long day."),
 ("Is the Sugar Express air conditioned?", "Every ticketed car has heat and air conditioning except the open-air cars, No. 2374 Lake Placid and the souvenir car Miami Locks. On a warm day, book a Deluxe Coach or First Class."),
 ("Is Sugar Express wheelchair accessible?", "No. Because the cars are historic, none is ADA accessible, and there are steep steps, narrow aisles and small restrooms. Guests who use walkers or scooters can ride if they can manage the steps with staff help; contact the railroad in advance."),
 ("Can I bring food on the Sugar Express?", "Yes, you may bring your own food and drinks. Drinks and some food are also sold on board, by credit or debit card only, and First Class fares include light refreshments."),
 ("What is the refund policy?", "Refunds or cancellations are possible only more than 30 days before the trip, carry a 25% service charge and are issued only if there is a waitlist for that class. Missed or late trains are not refunded. If the railroad cancels, it refunds less ticketing fees."),
 ("Can groups charter the Sugar Express?", "Yes. Groups of 20 or more can get priority seats on public trains, and single cars (roughly 40 to 60 guests) or the whole train (about 300) can be chartered from Clewiston, Lake Placid or Sebring through the group sales form."),
 ("Who runs the Sugar Express?", "U.S. Sugar, as an outreach, education and tourism program, through Sugar Express, LLC. Trains run on the company's South Central Florida Express, and M. Scott Ogle is railroad superintendent."),
 ("What do Sugar Express reviews say?", "Riders often mention friendly staff and clean, well kept cars. One Tripadvisor reviewer who rode during the Clewiston Sugar Festival ranked it first among many excursions. The railroad's own site links its Google, Tripadvisor, Yelp and Facebook reviews."),
 ("What train museums are near Sugar Express?", "The Flagler Museum in Palm Beach is about 55 miles east, the Railroad Museum of South Florida in Fort Myers about 60 miles west and the Gold Coast Railroad Museum in Miami, home of U.S. Sugar's former engines 113 and 153, about 85 miles southeast."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Sugar Express and the Santa Express: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Santa Express"), ("story", "Engine 148&rsquo;s story"), ("museum", "The cane railroad"),
    ("trips", "Six more trips"), ("cars", "Cars and fares"), ("year", "Calendar and alerts"), ("kids", "Trips by age"),
    ("before", "Before you go"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
def tt(idk, name, desc, low, high, url, dur, avail="https://schema.org/InStock", extra=None):
    n = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families",
         "offers": {"@type": "AggregateOffer", "lowPrice": low, "highPrice": high, "priceCurrency": "USD", "url": url, "availability": avail}}
    if dur: n["duration"] = dur
    if extra: n.update(extra)
    return n
trips = [
 tt('santa-clewiston', 'Santa Express from Clewiston', 'Two-hour round trip from Clewiston through sugarcane country with holiday decorations, carols, treats and Santa visiting every child with a gift. December 11, 12, 13, 22 and 23, 2026; steam on December 12.', 50, 340, SITE + 'santa-express-clewiston/', 'PT2H'),
 tt('santa-sebring', 'Santa Express from Sebring', 'Two-hour Santa Express round trip from Sebring, December 18 to 20, 2026, at 10 am, 1 pm and 4 pm.', 50, 340, SITE + 'santa-express-sebring/', 'PT2H'),
 tt('lake-placid-limited', 'Lake Placid Limited', 'Full-day round trip from Clewiston to Lake Placid with a 3-hour layover; diesel north, steam No. 148 south.', 85, 620, SITE + 'train-rides/lake-placid-limited/', 'PT7H'),
 tt('ice-cream', 'Ice Cream Train', 'Two-hour family excursion from Clewiston with an ice cream treat for every rider.', 55, 320, SITE + 'ice-cream-train/', 'PT2H'),
 tt('brunch', 'Sunday Brunch and Valentine\'s Brunch Train', 'Two-and-a-half-hour diesel brunch train from Clewiston toward Palmdale and Fisheating Creek.', 55, 620, SITE + 'sunday-brunch-train/', 'PT2H30M')]
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        n['description'] = 'Sugar Express is the heritage passenger train of U.S. Sugar in Clewiston, Florida, running vintage name-train cars over the South Central Florida Express behind 1920 Florida East Coast steam locomotive No. 148 or U.S. Sugar diesels, with Santa Express trains from Clewiston and Sebring each December.'
        n.pop('openingHoursSpecification', None)
        n['priceRange'] = '$50 to $212 a seat'
        n['isAccessibleForFree'] = False
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Santa Express 2026", "Clewiston December 11, 12, 13, 22, 23; Sebring December 18, 19, 20; 10 am, 1 pm, 4 pm; Deluxe Coach $60 ages 15+, $50 ages 4 to 14"),
            ("Two-hour trips", "From $55 (open-air) and $65 (Deluxe Coach)"),
            ("Lake Placid Limited", "About 7 hours; from $85"),
            ("Steam locomotive", "No. 148, ALCO 1920, ex Florida East Coast Railway, restored 2020"),
            ("Boarding", "165 Basilan Crescent, Clewiston, FL 33440; Sebring Santa trains at 100 Blue Streak Boulevard, Sebring"),
            ("Accessibility", "Historic cars are not ADA accessible; restrooms on board")]]
        n['image'] = [UP + "2026/04/FEC-148-Charter_ACM_Print-138-1.jpg?w=1600", UP + "2026/04/florida-santa-train-ride.jpg", UP + "2024/12/sugar-express-cane-train-2024.jpg"]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if n.get('@id') == U + '#operator':
        n['alternateName'] = ["Sugar Express, LLC", "U.S. Sugar Sugar Express"]
        n['parentOrganization'] = {"@type": "Organization", "name": "United States Sugar Corporation", "foundingDate": "1931"}
        n['email'] = 'contact@sugarexpress.com'
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", "#christmas .amx-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Sugar Express, Sugar Express Clewiston, Santa Express Clewiston, Santa Express Sebring, Sugar Express tickets, Sugar Express schedule 2026, Lake Placid Limited, U.S. Sugar 148, Clewiston train ride, Florida steam train"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips
assert not any(n.get('@type') == 'Event' for n in ld['@graph'])
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
FONT = between(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
CSS = between(AM, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
JS = between(AM, '<script id="amx-js">', '</script>')
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={"santa-2027":"Santa Express 2027","lake-placid":"Lake Placid Limited","ice-cream":"Ice Cream Train","brunch":"Brunch trains","sugar-fest":"Sugar Fest steam trains","schedule-2027":"Next season\'s schedule"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Sugar Express: Santa Express times from Clewiston and Sebring, cars and fares"'),
             ('"arkansas-missouri"', '"sugar-express"'), ('"amx-1"', '"amx-sugar-1"'), ('"ar-springdale"', '"fl-clewiston"'),
             ('"Arkansas & Missouri Railroad"', '"Sugar Express"'), ('"Springdale"', '"Clewiston"'), ('"Arkansas"', '"Florida"'),
             ('"Pick at least one trip."', '"Tick at least one train."'),
             ('"The trips, cars and fares for the A&M train: "', '"Santa Express times, cars and fares for Sugar Express in Clewiston: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-sxp">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
#people .amx-trip__act,.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .sxp-board>li>span .amx-chip{display:inline-flex;margin:8px 8px 0 0}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + fares + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-florida"><span aria-hidden="true">&larr;</span> All train museums in Florida</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), NEW.count('asn=fhdn'))
