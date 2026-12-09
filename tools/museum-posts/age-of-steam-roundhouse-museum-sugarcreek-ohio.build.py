# Age of Steam Roundhouse Museum: Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon card and the
# generic coloring pages box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, socials, actions,
# passport row, don't miss, only here, nearby, more for train families, claim box, sources (extended), cross-links.
import json, re, html as H
SLUG = 'age-of-steam-roundhouse-museum-sugarcreek-ohio'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
FHB = 'https://fareharbor.com/embeds/book/ageofsteamroundhouse/items/'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
def fh(path, label, k, cls='amx-btn amx-btn--go'):
    return f'<a class="{cls}" href="{FHB}{path}{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{NT}</a>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
SITE = 'https://ageofsteamroundhouse.org/'
CDN = 'https://cdn.filestackcontent.com/'
SIZES = {'JXruqHTNTyCOnzDKo7vP': (2560, 1707), 'JNuTXyGSsyOEgk2kyvqV': (2048, 1365), 'mZN8nilOTaOdccKvcaZZ': (2560, 1707),
         'qiGMWJjDTm0WmVBFHODA': (2560, 1707), 'paw2vKV7TgKlcdURGDvt': (2560, 1707), 'fvUby9GqSu6IJoO0T9Kt': (2560, 1707),
         'bJo1QIV5RWusplm8brxp': (2364, 1330), 'hbRtr1abQF2OYMyhS5oZ': (2560, 1707), 'SggwSVjnT9a7wurJH93p': (2560, 1920)}
def photo(h, alt, cap, w=1400):
    W0, H0 = SIZES[h]; hh = round(H0 * w / W0)
    return (f'<figure class="amx-ph"><img src="{CDN}resize=width:{w}/{h}" width="{w}" height="{hh}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: Age of Steam Roundhouse Museum</span></figcaption></figure>')
SANTA_PAGE = '/christmas-train-rides/ohio/santa-comes-to-the-roundhouse-sugarcreek'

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

# refresh dated facts in the kept panel
badges = one(badges, '<span class="rtt-mu-tag rtt-mp-status">Public tours April to November, Thursday to Saturday</span>',
             '<span class="rtt-mu-tag rtt-mp-status">Santa Comes to the Roundhouse December 11 and 12; public tours April to November, Thursday to Saturday</span>')
glance = re.sub(r'(<dt>Train rides</dt><dd>)[^<]*(</dd>)', r'\1A short steam train ride to the roundhouse is part of Santa Comes to the Roundhouse (December 11 and 12, 2026); caboose rides on two July days ($6 in 2027, bought at the depot); the Yard Tour carries you around the yard in a historic passenger car\2', glance)
glance = re.sub(r'(<dt>Accessibility</dt><dd>)[^<]*(</dd>)', r'\1The whole 1/3 mile tour route is on one level and works for wheelchairs and personal scooters; the museum lends no strollers or wheelchairs, and the antique cabooses are not wheelchair accessible.\2', glance)
assert '$6 in 2027' in glance and 'personal scooters' in glance
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 14 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The Age of Steam Roundhouse near Sugarcreek looks a century old and is barely fifteen: an 18-stall brick roundhouse and 115-foot turntable '
        'finished in 2010 to keep steam locomotives alive, open only on guided tours and a handful of event days, and on December 11 and 12 Santa sits in the stalls.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
cal = json.load(open(W + 'cal607250-12.json'))
slots = {'2026-12-11': [], '2026-12-12': []}
cab = {'2026-12-11': [], '2026-12-12': []}
for wk in cal['calendar']['weeks']:
    for d in wk['days']:
        for a in d['availabilities']:
            if d['at'] not in slots: continue
            hh, mm = map(int, a['start_at'][11:16].split(':'))
            t = f'{hh % 12 or 12}:{mm:02d}'
            (cab if a['pk'] < 0 else slots)[d['at']].append((t, a['pk'], a['is_bookable'] and not a['is_sold_out']))
def cell(day, lst, kind):
    out = []
    for t, pk, ok in lst:
        if not ok:
            out.append(f'<s>{t}<span class="rtt-sr"> sold out</span></s>')
        elif pk > 0:
            out.append(f'<a href="{FHB}607250/availability/{pk}/book/{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santa-{day[-2:]}-{t}">{t}<span class="rtt-sr"> tickets (opens in a new tab)</span></a>')
        else:
            out.append(f'<a href="{FHB}607250/date/{day}/{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="caboose-{day[-2:]}-{t}">{t}<span class="rtt-sr"> caboose seats (opens in a new tab)</span></a>')
    return ' &middot; '.join(out)
NS = sum(1 for d in slots for x in slots[d] if x[2]); NC = sum(1 for d in cab for x in cab[d] if x[2])
rows = (f'<tr><th scope="row">Fri, Dec 11 <small>evening, roundhouse lit for Christmas</small></th><td class="amx-tm">{cell("2026-12-11", slots["2026-12-11"], "s")}</td></tr>'
        f'<tr><th scope="row">Sat, Dec 12 <small>morning</small></th><td class="amx-tm">{cell("2026-12-12", slots["2026-12-12"], "s")}</td></tr>'
        f'<tr><th scope="row">Caboose seats, Dec 11</th><td class="amx-tm">{cell("2026-12-11", cab["2026-12-11"], "c")}</td></tr>'
        f'<tr><th scope="row">Caboose seats, Dec 12</th><td class="amx-tm">{cell("2026-12-12", cab["2026-12-12"], "c")}</td></tr>')
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="aos-xmas-h"><h2 id="aos-xmas-h">Santa waits in the stalls: December 11 and 12</h2>
<p>For most of the year you can only get into this roundhouse with a guide at your side. Christmas is the exception that families plan around. You board a steam-powered train at the museum, ride the short way over to the roundhouse, and step off among the big engines, where Santa has a bench set up between Christmas trees in front of a locomotive. Every child gets a picture with him, a holiday craft at the tables, cookies and hot chocolate, and a gift bag on the way out.</p>
{photo("JNuTXyGSsyOEgk2kyvqV", "Santa on a wooden bench between two lit Christmas trees with a child on his lap, in front of steam locomotive No. 13 inside the roundhouse", "Santa&rsquo;s bench in front of locomotive No. 13, between the Christmas trees.")}
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>{NS}</b><span>slots open</span></div><div class="amx-trip__b"><h3>Santa Comes to the Roundhouse</h3><p class="amx-trip__k">Friday, December 11, 5 to 9 pm, and Saturday, December 12, 9 am to 1 pm</p><p>Only two sessions this year. Friday is the evening one, when the roundhouse puts up its Christmas lights, so you ride over in the dark. Saturday is the morning one, easier for toddlers who melt down after dinner. You pick a starting time; slots leave every 15 minutes and the whole visit takes about an hour.</p><p class="amx-trip__fare">Adults (17 and up) $25, youths 3 to 16 $15, and children 2 and under free, as the museum&rsquo;s booking page lists them. Every child needs a ticket. This event does not include a tour of the roundhouse.</p><div class="amx-trip__act">{fh("607250/", "See every time slot", "santa")}<a class="amx-link" href="{SANTA_PAGE}">Our Santa Comes to the Roundhouse guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>{NC}</b><span>caboose runs left</span></div><div class="amx-trip__b"><h3>Ride to Santa in the caboose</h3><p class="amx-trip__k">A limited number of caboose seats, same two days</p><p>A handful of each session&rsquo;s riders travel to St. Nick in a caboose instead of the regular car. It is the seat older kids fight over, and there are few of them.</p><p class="amx-trip__fare">Caboose seats are $31 for adults and $21 for children 3 to 17, with children under 2 free, on the museum&rsquo;s event page.</p><div class="amx-trip__act">{fh("607250/date/2026-12-11/", "Friday caboose seats", "caboose-11", "amx-btn")}{fh("607250/date/2026-12-12/", "Saturday caboose seats", "caboose-12", "amx-btn")}</div></div></li></ol>
<h3 class="amx-h3">Every starting time, as the booking calendar showed it</h3>
<div class="amx-tbl amx-tbl--times"><table><caption class="rtt-sr">Santa Comes to the Roundhouse starting times on December 11 and 12, 2026, each linked to its FareHarbor booking page; struck times were sold out</caption><thead><tr><th scope="col">Session</th><th scope="col">Starting times (tap one to book; struck means sold out)</th></tr></thead><tbody>{rows}</tbody></table></div>
<p class="amx-note">Times, prices and sold-out marks read from the museum&rsquo;s event page and its FareHarbor calendar on December 8, 2026. The museum expects to sell out and says to buy online ahead of time; the Museum Visitor Center opens at 8:30 am on the event day. Booking through these links supports this guide at no cost to you. For more holiday trains in the state, see our <a href="/blog/christmas-train-ride-ohio">Ohio Christmas train guide</a> and <a href="/christmas-events/ohio">Christmas events for kids in Ohio</a>.</p></section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="aos-story-h"><h2 id="aos-story-h">The anesthetist who bought a railroad</h2>
<p>Jerry Joe Jacobson was born on June 27, 1943, and trained for a very different job. From 1964 to 1968 he studied at St. Luke&rsquo;s Hospital in Lancaster, Pennsylvania, and became a board certified nurse anesthetist. Railroads won anyway. On May 1, 1984 he bought Ohi-Rail, and in 1988 he started running the Ohio Central over Norfolk Southern&rsquo;s old Zanesville Line. In the spring of 1989 he added passenger excursions between Sugarcreek and Baltic, and those trains ran for 15 years.</p>
<ul class="amx-time" role="list">
<li><b>1984</b><span>May 1: Jacobson buys Ohi-Rail, his first railroad.</span></li>
<li><b>1988</b><span>The Ohio Central starts running on Norfolk Southern&rsquo;s former Zanesville Line. The same year he marries Laura Schlabach.</span></li>
<li><b>1989</b><span>Spring: steam and passenger excursions begin between Sugarcreek and Baltic, a tradition that lasts 15 years.</span></li>
<li><b>1992</b><span>April 16: the Columbus &amp; Ohio River Railroad takes over the Weirton Secondary.</span></li>
<li><b>1994</b><span>The Warren &amp; Trumbull starts up, followed by the Ohio &amp; Pennsylvania in 1995.</span></li>
<li><b>2000</b><span>The Pittsburgh &amp; Ohio Central joins the family of short lines.</span></li>
<li><b>2005</b><span>Spring: he takes over CSX&rsquo;s half interest in the Newark and Cambridge Subdivisions, giving the Ohio Central System its first real railyard.</span></li>
<li><b>2008</b><span>September 30: the Ohio Central System is sold to Genesee &amp; Wyoming, and work starts on the roundhouse in Sugarcreek.</span></li>
<li><b>2010</b><span>The roundhouse building is finished.</span></li>
<li><b>2017</b><span>September 13: Jerry Jacobson dies. The foundation he and Laura created carries the museum on.</span></li></ul>
<p>Selling the railroads did not end the story; it paid for the next chapter. Roundhouses belong to the steam era, built to house, turn and repair engines. Jacobson built a new one anyway, in brick, from 2008 to 2010, so the steam engines he had gathered would have a proper home and a real shop. Jerry and Laura raised four adopted children, Jay Johnathan, Jesse Joel, Jana Joline and Jennifer Victoria.</p>
<h3 class="amx-h3">Who runs it now</h3>
<p>The Jerry &amp; Laura Jacobson Foundation, a 501(c)(3) nonprofit, was set up to develop, own and operate the museum. It collects used rail cars and objects of lasting historical value, cares for them in the roundhouse, shows them to the public, and runs school tours, lectures, films and temporary exhibits about how railroads shaped the United States. Nathan Vance is foundation manager and executive director, and Tim Sposato is chief mechanical officer, in charge of the restoration specialists who work on the collection every day. That shop work is what makes a visit here different from a museum of parked engines: you hear it and smell it as you walk through.</p></section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')

# roundhouse plan
import math
cx, cy = 360, 250
wedges, labels = [], []
for k in range(18):
    a0 = math.radians(180 + k * 10 + 0.8); a1 = math.radians(180 + (k + 1) * 10 - 0.8)
    r0, r1 = 118, 214
    p = [(cx + r0 * math.cos(a0), cy + r0 * math.sin(a0)), (cx + r1 * math.cos(a0), cy + r1 * math.sin(a0)),
         (cx + r1 * math.cos(a1), cy + r1 * math.sin(a1)), (cx + r0 * math.cos(a1), cy + r0 * math.sin(a1))]
    wedges.append('<path d="M{:.0f} {:.0f}L{:.0f} {:.0f}A214 214 0 0 1 {:.0f} {:.0f}L{:.0f} {:.0f}A118 118 0 0 0 {:.0f} {:.0f}Z"/>'.format(*p[0], *p[1], *p[2], *p[3], *p[0]))
    am_ = math.radians(180 + k * 10 + 5)
    wedges.append(f'<path class="aos-rail" d="M{cx + 56 * math.cos(am_):.0f} {cy + 56 * math.sin(am_):.0f}L{cx + 200 * math.cos(am_):.0f} {cy + 200 * math.sin(am_):.0f}"/>')
    if k in (0, 8, 17):
        labels.append(f'<text x="{cx + 232 * math.cos(am_):.0f}" y="{cy + 232 * math.sin(am_) + 4:.0f}" text-anchor="middle">{k + 1}</text>')
plan = (f'<figure class="amx-prof aos-plan" aria-labelledby="aos-plan-c"><svg viewBox="0 0 720 330" role="img" aria-labelledby="aos-plan-t aos-plan-d"><title id="aos-plan-t">The roundhouse seen from above</title>'
        '<desc id="aos-plan-d">Eighteen brick stalls fan out in a half circle around a 115-foot turntable. Each stall holds a track that points at the turntable, which swings an engine around and lines it up with the stall it needs. A dashed line marks the guided tour, about a third of a mile, through the stalls and out to the turntable.</desc>'
        '<g class="aos-stall">' + ''.join(wedges) + '</g>'
        f'<circle cx="{cx}" cy="{cy}" r="56" fill="#f8f4ee" stroke="#231c19" stroke-width="3"/><path d="M{cx - 56} {cy}H{cx + 56}" stroke="#8c1005" stroke-width="7" stroke-linecap="round"/><circle cx="{cx}" cy="{cy}" r="6" fill="#231c19"/>'
        f'<path class="aos-walk" d="M120 316C130 240 150 170 205 120S330 55 380 60S520 100 560 150S600 240 470 262S{cx + 75} {cy + 28} {cx + 52} {cy + 14}"/>'
        '<g class="amx-svg-l">' + ''.join(labels) + f'<text x="{cx}" y="{cy + 76}" text-anchor="middle">115 ft turntable</text><text x="40" y="322" text-anchor="start">Tour starts</text><text x="690" y="322" text-anchor="end">Stalls numbered for the sketch only</text></g>'
        '</svg><figcaption id="aos-plan-c">A sketch of the idea, not a survey. Stall count, turntable length and the one-third-mile tour length come from the museum; the real building&rsquo;s orientation and stall numbers differ.</figcaption></figure>')
building = f'''<section class="rtt-mp-sec amx" id="roundhouse" aria-labelledby="aos-rh-h"><h2 id="aos-rh-h">Eighteen stalls and a 115-foot turntable</h2>
<p>A roundhouse is a garage for locomotives, shaped like a slice of a circle. Engines cannot back into a parking space, so they drive onto a turntable, a bridge that spins in a pit, and it points them at the stall they need. Here the turntable is 115 feet long, enough for a big road engine and its tender. The interpreter on every tour uses it to show how the whole place worked.</p>
{plan}
{photo("JXruqHTNTyCOnzDKo7vP", "Visitors walking across the rails of the turntable area in front of the long curved red brick roundhouse with tall windows and a row of stall doors", "The curve of the roundhouse from the turntable side, with a tour heading in.")}
<p>Inside, the stalls hold steam and diesel locomotives, passenger and freight cars, work equipment and cabooses, many from Canadian railroads as well as American ones. The Restoration Shop, Machine Shop and Storehouse sit behind the stalls; regular tours pass the engines, and the longest tour goes into the shops.</p></section>
'''

roster = [('The giants', 'Road engines for heavy trains', 'Grand Trunk Western 4-8-4 No. 6325, Nickel Plate Road 2-8-4 No. 763, Chesapeake &amp; Ohio 2-6-6-2 No. 1308, Alabama, Tennessee &amp; Northern 2-10-0 No. 401 and Bessemer &amp; Lake Erie No. 643.'),
          ('Passenger engines', 'Built for speed', 'Canadian Pacific 4-6-2 Nos. 1278 and 1293, Canadian National 4-6-0 No. 1551 and Canadian National 2-6-0 No. 96.'),
          ('Freight and logging', 'Mountain grades and forest lines', 'US Army 2-8-0 No. 2630, Lake Superior &amp; Ishpeming 2-8-0 No. 33, Buffalo Creek &amp; Gauley 2-8-0 No. 13, McCloud River 2-8-2 No. 19 and 2-6-2 No. 9, and Pacific Lumber Company 2-8-2T No. 37.'),
          ('Switchers and plant engines', 'Small, strong and short', 'Buffalo, Rochester &amp; Pittsburgh 0-6-0 No. 152, Wheeling &amp; Lake Erie 0-6-0 No. 3960, Morehead &amp; North Fork 0-6-0 No. 12, Sturm &amp; Dillard 0-6-0 No. 105, US Navy 0-6-0T No. 4, Carnegie Steel 0-4-0T saddletank No. 14, Southern Wood Preserving Co. 0-4-0T No. 3 and Reading 0-4-0 &ldquo;Camelback&rdquo; No. 1187.'),
          ('Engines with no fire', 'Odd ones out', 'Columbus &amp; Southern Ohio Electric Company 0-4-0F No. 2, a fireless engine, and Compressed Air 0-4-0 No. 1.'),
          ('The diesels', 'Four builders', 'Units from the American Locomotive Company, Electro-Motive Division, Fairbanks-Morse and General Electric. Many of them sit on the radial tracks around the turntable, which the Yard Tour visits.')]
collection = ('<section class="rtt-mp-sec amx" id="museum" aria-labelledby="aos-col-h"><h2 id="aos-col-h">Who sleeps in the stalls</h2>'
              '<p>The museum lists 25 steam locomotives by name, plus diesels from four builders. Grouped by the job they did, they make a tidy lesson in why engines look so different. The numbers are the wheel arrangement: 4-8-4 means four small guiding wheels in front, eight big driving wheels, and four under the cab. A T means the engine carries its own water tank, and F means fireless.</p>'
              '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{a}</b><span>{b}</span></dt><dd>{c}</dd></div>' for a, b, c in roster) + '</dl>'
              + photo("qiGMWJjDTm0WmVBFHODA", "A big black steam locomotive under smoke jacks inside the brick roundhouse, with light pouring through the tall windows", "Steam in the stalls, lit by the roundhouse windows.")
              + '<p class="amx-note">Roster from the museum&rsquo;s locomotive collection page, read December 8, 2026. Which engines a tour passes depends on what the shop is working on that day.</p></section>\n')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Age of Steam Roundhouse">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
tours = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="aos-trips-h"><h2 id="aos-trips-h">Five ways through the roundhouse doors</h2>
<p>There is no walking in on your own: the museum calls itself a working industrial site, and you enter from the depot on a guided tour or a special event. That makes choosing the tour the whole plan. These are the five it sells, with prices from its own pages.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>90</b><span>minutes</span></div><div class="amx-trip__b"><h3>Roundhouse Tour</h3><p class="amx-trip__k">April to November, Thursday, Friday and Saturday at 10 am, noon and 2 pm</p><p>The standard visit with an interpreter: the stalls, the engines and the turntable, the basics of how a steam locomotive works, and the sounds and smells of a real shop. Groups can be up to 50 people, and the walk is about a third of a mile on one level.</p><p class="amx-trip__fare">Adults 17 to 64 $20, seniors 65 and up and veterans $17, youths 3 to 16 $12, 2 and under free. Tickets are limited; you can buy at the counter, but only online tickets are guaranteed for your day and time.</p><div class="amx-trip__act">{fh("607233/", "Roundhouse Tour calendar", "roundhouse")}{al("roundhouse-2027", "Tell me when 2027 tours open")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>45</b><span>minutes</span></div><div class="amx-trip__b"><h3>Youth Tour</h3><p class="amx-trip__k">Select afternoons, June through August, at 1 pm from the Depot Visitor Center</p><p>A shorter tour for young train fans and their families: the steam engines, the rolling stock and the turntable explained simply, then a small craft to finish.</p><p class="amx-trip__fare">Children 3 to 16 $5, adult chaperones 17 and up $10, under 3 free.</p><div class="amx-trip__act">{fh("607238/", "Youth Tour dates", "youth", "amx-btn")}{al("youth", "Tell me when summer dates post")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>3</b><span>hours</span></div><div class="amx-trip__b"><h3>Ferroequinologist Tour</h3><p class="amx-trip__k">One Saturday a month in season; in 2026 April 18, May 16, June 13, July 18, August 15, September 19 and November 21</p><p>The word means a student of the iron horse. This one adds the Restoration Shop, Machine Shop and Storehouse to the engines and turntable and gets into steam engineering, locomotive mechanics and roundhouse architecture. One guide and an assistant keep the group small; you sign a waiver.</p><p class="amx-trip__fare">$75 for any age, sold only in advance.</p><div class="amx-trip__act">{fh("607244/", "Ferroequinologist dates", "ferro", "amx-btn")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>3</b><span>hours</span></div><div class="amx-trip__b"><h3>Yard Tour</h3><p class="amx-trip__k">Select dates, online only</p><p>The closest thing to a train ride outside the holidays. A diesel pulls you around the yard in one of the museum&rsquo;s historic passenger cars while a guide explains the equipment you pass, then the train stops on the turntable and you walk the radial tracks where many of the diesels live. Part of it is outdoors on crushed stone.</p><p class="amx-trip__fare">$80 for any age.</p><div class="amx-trip__act">{fh("607247/", "Yard Tour dates", "yard", "amx-btn")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>90</b><span>minutes</span></div><div class="amx-trip__b"><h3>Evening Lantern Tour</h3><p class="amx-trip__k">October evenings at 6 and 7 pm; in 2026 October 16, 17, 23 and 24</p><p>A staff storyteller leads you around the roundhouse and the steam collection at dusk with an old oil lantern, telling ghost stories and railroad legends. Leave flashlights at home and do not use flash photography.</p><p class="amx-trip__fare">Adults 17 and up $25, youths 3 to 16 $15, 2 and under free.</p><div class="amx-trip__act">{al("lantern", "Tell me when October dates post")}</div></div></li></ol>
{photo("paw2vKV7TgKlcdURGDvt", "A dim roundhouse aisle at night with steam locomotives on the left and warm lamps glowing along the brick wall", "The stalls after dark, the way Lantern Tour guests see them.")}
<p class="amx-note">Tour times, prices and rules from the museum&rsquo;s tour pages, checked December 8, 2026. No 2027 tour dates were on sale yet. Refunds: cancel at least 24 hours before your tour; inside 24 hours there are none.</p></section>
'''

fares = '''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="aos-fare-h"><h2 id="aos-fare-h">Tour prices side by side</h2>
<p>Adults here means 17 and up, and children 2 and under are free on every ticket below.</p>
<div class="amx-tbl"><table><caption class="rtt-sr">Age of Steam Roundhouse Museum ticket prices as posted December 8, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adults</th><th scope="col">Ages 3 to 16</th><th scope="col">Seniors, vets</th><th scope="col">Length and notes</th></tr></thead><tbody>
<tr><th scope="row">Santa Comes to the Roundhouse</th><td>$25</td><td>$15</td><td>$25</td><td>About 1 hour, December 11 and 12</td></tr>
<tr><th scope="row">Santa, caboose seat</th><td>$31</td><td>$21</td><td>$31</td><td>Limited seats; children 3 to 17</td></tr>
<tr><th scope="row">Roundhouse Tour</th><td>$20</td><td>$12</td><td>$17</td><td>90 minutes; seniors are 65 and up</td></tr>
<tr><th scope="row">Youth Tour</th><td>$10</td><td>$5</td><td>$10</td><td>45 minutes with a craft, summer</td></tr>
<tr><th scope="row">Evening Lantern Tour</th><td>$25</td><td>$15</td><td>$25</td><td>90 minutes, October evenings</td></tr>
<tr><th scope="row">Ferroequinologist Tour</th><td>$75</td><td>$75</td><td>$75</td><td>3 hours, one price for all ages</td></tr>
<tr><th scope="row">Yard Tour</th><td>$80</td><td>$80</td><td>$80</td><td>3 hours, partly outdoors</td></tr>
<tr><th scope="row">Caboose Rides</th><td>$6</td><td>$6</td><td>$6</td><td>July 23 and 24, 2027, at the depot</td></tr>
</tbody></table></div>
<p>Groups of 20 or more get their own tour, Tuesday through Saturday at 11 am and 1 pm in season, about an hour and a half, shaped to the group&rsquo;s interests. Book at least 30 days ahead with a $100 nonrefundable deposit, and every guest signs the museum&rsquo;s visitor agreement in advance and brings it along. Off season requests are handled one at a time when staff are free; there are never tours on Sundays.</p>
<p class="amx-note">Prices from the museum&rsquo;s tour, event and group pages and its FareHarbor checkout, December 8, 2026. Where a page shows one price for everyone, the table repeats it.</p></section>
'''

ycal = [('Late winter', 'Winter Speaker Series talks in past years, on subjects like railroad bridges, the history of engine No. 19 and railroads in World War I'),
        ('April to November', 'Roundhouse Tours Thursday to Saturday, the monthly Ferroequinologist Tour and Yard Tours on select dates'),
        ('June 18 and 19, 2027', 'Steam to Victory over Father&rsquo;s Day weekend, about the part American railroads played in winning World War II'),
        ('June to August', 'Youth Tours on select afternoons at 1 pm'),
        ('July 23 and 24, 2027', 'Caboose Rides at the Roundhouse: three historic cabooses behind a diesel on the museum grounds, 10 am to 3:40 pm, $6, tickets at the depot that day only'),
        ('August 7, 2027', 'Touch-A-Truck, Touch-A-Train, 9:30 am to 4 pm, free with some marked exceptions: police and fire trucks, semis and farm tractors next to the trains'),
        ('September 24 and 25, 2027', 'Fall Steam Festival: Trains, Tractors &amp; Traditions, 9:30 am to 4 pm, free with some exceptions, with steam machines and vintage base ball'),
        ('October', 'Evening Lantern Tours at 6 and 7 pm'),
        ('December', 'Santa Comes to the Roundhouse')]
opts = [('santa-2027', 'Santa Comes to the Roundhouse 2027', True), ('roundhouse-2027', 'Roundhouse Tours 2027', True), ('youth', 'Youth Tours', False), ('caboose', 'Caboose Rides', False), ('lantern', 'Evening Lantern Tours', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="aos-year-h"><h2 id="aos-year-h">A year at Smokey Lane</h2>
<p>The tour season closes with November, so after Santa the roundhouse goes quiet for the public until spring. The museum has already posted some 2027 dates; the rest come out through the year.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
{photo("fvUby9GqSu6IJoO0T9Kt", "A bright red Wheeling and Lake Erie caboose number 0222 on the museum grounds at sunset", "A Wheeling &amp; Lake Erie caboose, one of the kind the summer caboose rides use.")}
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="aos-alert-h"><h3 id="aos-alert-h">Get a note when Sugarcreek opens dates</h3><p>Santa slots and summer Youth Tours are small. Tick what your family would book and we will email once when it goes on sale.</p>
<fieldset><legend class="rtt-sr">Events to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family guide to train trips, and not by the museum. One click takes you off the list. <a href="/privacy">How we handle email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="aos-kids-h"><h2 id="aos-kids-h">Which tour for which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 5</b><span>Santa Comes to the Roundhouse, which is short and built around them, or Touch-A-Truck in August. The museum says small children are welcome on tours and suggests bringing your own stroller, because the walk and the standing add up.</span></li><li><b>5 to 10</b><span>A summer Youth Tour with its craft, the July caboose rides, or the Santa caboose seat. October Lantern Tours suit kids who like a spooky story.</span></li><li><b>11 and up</b><span>The 90-minute Roundhouse Tour, and for a real enthusiast the Yard Tour or the three-hour Ferroequinologist Tour.</span></li></ul>
{photo("bJo1QIV5RWusplm8brxp", "A guide holding up a sign for a group of children and parents beside a huge locomotive wheel inside the roundhouse", "A Youth Tour gathers around the guide.")}
<p>A good game for the walk: have kids count the wheels on each engine and guess its wheel arrangement before the guide says it. The turntable is the moment most children remember, so ask the guide when it will come up.</p></section>
'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Age%20of%20Steam%20Roundhouse%20Museum%2C%20213%20Smokey%20Lane%20Rd%20SW%2C%20Sugarcreek%2C%20OH%2044681'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="aos-before-h"><h2 id="aos-before-h">Before you turn onto Smokey Lane</h2>
<div class="amx-depots"><div><h3>Getting there</h3><p>213 Smokey Lane Rd SW, Sugarcreek, OH 44681, in Ohio&rsquo;s Amish Country. The museum asks you to follow its own route rather than a GPS shortcut: from I-77 take exit 83 (Dover and Sugarcreek) to OH 39 west, then OH 93 south toward Baltic for about 2.1 miles, watch for the museum billboard, turn left on County Road 167 (Seldenright Road SW) and right on Smokey Lane Road SW. The roundhouse is on your left.</p>{ext(MAP, "Directions")}</div><div><h3>Call or write</h3><p>(330) 852-4676; the office is staffed 7 am to 3:30 pm, Monday to Friday. Email info@ageofsteamroundhouse.org, or grouptours@ageofsteamroundhouse.org for groups. Mail and donations go to the Jerry and Laura Jacobson Foundation, P.O. Box 427, Sugarcreek, OH 44681.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Hours on tour days.</b> The roundhouse and the Depot museum store open 9:30 am to 3:30 pm Thursday, Friday and Saturday in season. Closed to the public Sunday through Wednesday.</li><li><b>Shoes with soles.</b> Required. Closed-toe and comfortable is best on a shop floor.</li><li><b>Photos yes, video no.</b> Personal photos and social posts are fine; video is not allowed, and the images cannot be used commercially.</li><li><b>No food on site.</b> Staff will point you to a local place to eat.</li><li><b>Pets stay home.</b> Only certified service animals; emotional support animals are not allowed.</li><li><b>Wheelchairs and scooters</b> manage the whole one-level tour route; bring your own, since the museum lends none.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</div></div></section>
'''

support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="aos-people-h"><h2 id="aos-people-h">Keeping the fires banked</h2>
<p>The foundation pays for the museum, and the public helps most by showing up: a tour ticket, a group booking, a family trip to the free festival days. Tax-deductible gifts to the Jerry and Laura Jacobson Foundation are welcome through the museum&rsquo;s donation page, memberships are sold online, and the mailing list and the museum&rsquo;s Facebook, Instagram and YouTube carry restoration news.</p>
{photo("mZN8nilOTaOdccKvcaZZ", "The headlight and number plates of steam locomotive No. 12 with a Christmas wreath and bow on its smokebox door", "No. 12 dressed for the holidays.")}
<div class="amx-trip__act">{ext(SITE + "about-us/support-the-roundhouse/", "Support the roundhouse", "amx-btn")}{fh("607296/", "Memberships", "membership", "amx-btn")}</div></section>
'''

share = '''<aside class="amx amx-share" aria-labelledby="aos-share-h" data-ke-skip><img src="https://cdn.filestackcontent.com/resize=width:800/SggwSVjnT9a7wurJH93p" alt="" width="800" height="600" loading="lazy" decoding="async"><div><h2 id="aos-share-h">Planning Santa with grandparents?</h2><p>Send them the starting times, prices and the drive in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

srcs = [(SITE, 'Age of Steam Roundhouse Museum official website'), (SITE + 'event-details/santa-comes-to-the-roundhouse-2/', 'Santa Comes to the Roundhouse'),
        ('https://fareharbor.com/embeds/book/ageofsteamroundhouse/items/607250/', 'Santa Comes to the Roundhouse booking calendar (FareHarbor)'),
        (SITE + 'event-details/roundhouse-tours/', 'Roundhouse Tours'), (SITE + 'blog/family-tours/', 'Youth Tours'), (SITE + 'event-details/the-ferroequinologist-tour/', 'Ferroequinologist Tours'),
        (SITE + 'event-details/yard_tours/', 'Yard Tours'), (SITE + 'event-details/evening-lantern-tours/', 'Evening Lantern Tours'), (SITE + 'blog/caboose-rides/', 'Caboose Rides at the Roundhouse'),
        (SITE + 'blog/group-tours/', 'Group Tours'), (SITE + 'about-us/', 'About us, FAQ, contact and directions'), (SITE + 'our-collection/locomotives/', 'Locomotive collection'),
        ('https://www.facebook.com/ageofsteamroundhouse', 'Age of Steam Roundhouse Museum on Facebook'), ('https://www.instagram.com/ageofsteam', 'Age of Steam Roundhouse Museum on Instagram'),
        ('https://www.youtube.com/channel/UCXwX5BVGXUjYhwCvTr-jQQw', 'Age of Steam Roundhouse Museum on YouTube'), ('https://twitter.com/AoSRoundhouse', 'Age of Steam Roundhouse Museum on X')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h, t in srcs)
       + '</ul><p>Dates, prices, rules and history come from the museum&rsquo;s own pages and booking calendar, read December 8, 2026, with some history first gathered from Wikipedia. Photos are the museum&rsquo;s own, from its website and FareHarbor listing, used with credit.</p></details>')

FAQ = [
 ("Does the Age of Steam Roundhouse do a Christmas event?", "Yes, Santa Comes to the Roundhouse. A steam-powered train carries families to the roundhouse, where Santa waits among the steam locomotives for pictures, with a holiday craft, cookies, hot chocolate and a gift bag for every child. In 2026 it runs Friday, December 11, 5 to 9 pm with Christmas lights, and Saturday, December 12, 9 am to 1 pm."),
 ("How much are Santa Comes to the Roundhouse tickets?", "Adults 17 and up are $25, youths 3 to 16 are $15 and children 2 and under are free. A limited number of caboose seats cost $31 for adults and $21 for children. Every child needs a ticket, and the museum says to buy online in advance because it expects to sell out. The event does not include a roundhouse tour."),
 ("Are Santa tickets still available?", f"On December 8, 2026 the booking calendar had {NS} Santa starting times open across the two days and {NC} caboose runs with seats left; the Friday 5 pm slot and a few caboose runs were sold out. Times leave every 15 minutes, so check the calendar for the exact one you want."),
 ("How much are Age of Steam Roundhouse tickets?", "Roundhouse Tour tickets are $20 for adults 17 to 64, $17 for seniors 65 and up and for veterans, $12 for youths 3 to 16, and free for children 2 and under. Special tours cost more: $75 for the Ferroequinologist Tour and $80 for the Yard Tour. Youth Tours are $5 a child and $10 an adult."),
 ("Where do I buy Age of Steam Roundhouse tickets?", "Online through the museum&rsquo;s FareHarbor booking pages, linked from ageofsteamroundhouse.org, or at the ticket counter. Tickets are limited and only online purchases are guaranteed for your day and time. Some things are online only, like the Santa event, the Ferroequinologist Tour and the Yard Tour, while caboose ride tickets are sold only at the depot on the day."),
 ("What are the Age of Steam Roundhouse Museum hours?", "Public Roundhouse Tours run April through November on Thursdays, Fridays and Saturdays at 10 am, noon and 2 pm. On tour days the roundhouse and the Depot museum store are open 9:30 am to 3:30 pm. The museum is closed to the public Sunday through Wednesday, and you can only enter on a tour or special event."),
 ("Can you just walk around the roundhouse?", "No. It is a working industrial site, so every visitor has to be on a guided tour or at a ticketed event. Tour groups can be up to 50 people, and the standard tour takes about 90 minutes and covers about a third of a mile."),
 ("Can you ride a train at the Age of Steam Roundhouse?", "Only on certain days. Santa Comes to the Roundhouse includes a steam-powered train ride to the roundhouse. Caboose Rides run July 23 and 24, 2027, for $6, in three cabooses behind a diesel. The Yard Tour moves you around the yard in a historic passenger car. Regular tours are on foot."),
 ("Is the Age of Steam Roundhouse good for little kids?", "Yes. The museum says the site works for very small children and suggests bringing your own stroller for the tour, since it lends none. The 45-minute Youth Tours on summer afternoons, with a craft at the end, and the Santa event are the easiest fit for preschoolers."),
 ("What are Youth Tours at the Age of Steam Roundhouse?", "A 45-minute tour for young train fans and their families, starting at 1 pm from the Depot Visitor Center on select afternoons from June through August. Kids learn how steam engines and roundhouses work and finish with a small craft. Children 3 to 16 are $5, adults $10, under 3 free."),
 ("What are the Evening Lantern Tours?", "Ninety-minute October tours after dark, led by a staff storyteller carrying an old oil lantern, with ghost stories and railroad legends around the roundhouse and the steam collection. In 2026 they ran October 16, 17, 23 and 24 at 6 and 7 pm. Adults are $25, youths 3 to 16 $15."),
 ("Is the Age of Steam Roundhouse wheelchair accessible?", "The whole tour route is on one level and the museum says it is accessible with wheelchairs and personal scooters. The museum does not lend wheelchairs or strollers, and its antique cabooses are not wheelchair accessible."),
 ("What should I wear to the Age of Steam Roundhouse?", "Soled shoes are required, and the museum strongly recommends comfortable, closed-toe footwear, since this is a working shop. Dress for the weather on the Yard Tour, which is partly outdoors on crushed stone."),
 ("Can I take pictures at the Age of Steam Roundhouse?", "Yes, for personal use, including social media. Video is not allowed, and photos may not be used commercially. On the Lantern Tours, skip the flash."),
 ("Who founded the Age of Steam Roundhouse Museum?", "Jerry Joe Jacobson, a nurse anesthetist turned short line railroad owner who built the Ohio Central System from 1984 and ran excursions between Sugarcreek and Baltic for 15 years. After selling the railroads in 2008 he built the roundhouse, finished in 2010. He died in 2017, and the Jerry &amp; Laura Jacobson Foundation owns and runs the museum."),
 ("What locomotives are at the Age of Steam Roundhouse?", "The museum lists 25 steam engines, among them Grand Trunk Western 4-8-4 No. 6325, Nickel Plate Road 2-8-4 No. 763, Chesapeake &amp; Ohio 2-6-6-2 No. 1308, Canadian Pacific 4-6-2s Nos. 1278 and 1293 and McCloud River 2-8-2 No. 19, plus diesels from Alco, EMD, Fairbanks-Morse and GE."),
 ("Does the Age of Steam Roundhouse offer group tours?", "Yes, for 20 or more people, Tuesday through Saturday at 11 am and 1 pm during the April to November season, about 90 minutes. Book at least 30 days ahead with a $100 nonrefundable deposit, and have every guest sign the visitor agreement. Email grouptours@ageofsteamroundhouse.org."),
 ("Are there free events at the Age of Steam Roundhouse?", "Yes. Touch-A-Truck, Touch-A-Train on August 7, 2027 and the Fall Steam Festival on September 24 and 25, 2027 are free, with some exceptions marked by the museum. Steam to Victory, about railroads in World War II, returns June 18 and 19, 2027."),
 ("Is there food at the Age of Steam Roundhouse?", "No, there is no food service on site, apart from the cookies and hot chocolate at the Santa event. Staff can point you to places to eat nearby in Sugarcreek."),
 ("What train museums are near the Age of Steam Roundhouse?", "The Dennison Railroad Depot Museum is about 19 miles away, the Orrville Railroad Heritage Society about 26 miles, and the Byesville Scenic Railway about 36 miles. The Northern Ohio Railway Museum and the Cuyahoga Valley Scenic Railroad are both a little over 40 miles away."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Age of Steam Roundhouse: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Santa in the stalls"), ("story", "The anesthetist who bought a railroad"), ("roundhouse", "Stalls and turntable"), ("museum", "The locomotives"),
    ("trips", "Five tours"), ("cars", "Prices side by side"), ("year", "The year and ticket alerts"), ("kids", "Which tour for which kid"),
    ("before", "Before you go"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
trips = [
 {"@type": "TouristTrip", "@id": U + '#trip-santa', "name": "Santa Comes to the Roundhouse", "description": "A steam-powered train ride to the Age of Steam Roundhouse to meet Santa among the steam locomotives, with a photo, craft, cookies, hot chocolate and a gift bag for each child. Friday December 11, 2026, 5 to 9 pm, and Saturday December 12, 9 am to 1 pm.",
  "provider": OP, "touristType": "Families with children", "itinerary": {"@type": "Place", "name": "Age of Steam Roundhouse Museum, Sugarcreek, Ohio"},
  "offers": {"@type": "AggregateOffer", "lowPrice": 15, "highPrice": 31, "priceCurrency": "USD", "url": "https://fareharbor.com/embeds/book/ageofsteamroundhouse/items/607250/", "availability": "https://schema.org/InStock", "validThrough": "2026-12-12"}},
 {"@type": "TouristTrip", "@id": U + '#trip-roundhouse', "name": "Roundhouse Tour", "description": "90-minute guided tour of the 18-stall roundhouse, steam locomotives and 115-foot turntable, April to November, Thursday to Saturday at 10 am, noon and 2 pm.", "provider": OP,
  "offers": {"@type": "AggregateOffer", "lowPrice": 12, "highPrice": 20, "priceCurrency": "USD", "url": "https://fareharbor.com/embeds/book/ageofsteamroundhouse/items/607233/"}},
 {"@type": "TouristTrip", "@id": U + '#trip-youth', "name": "Youth Tour", "description": "45-minute tour for young train fans and families with a craft, select summer afternoons at 1 pm.", "provider": OP,
  "offers": {"@type": "AggregateOffer", "lowPrice": 5, "highPrice": 10, "priceCurrency": "USD"}},
 {"@type": "TouristTrip", "@id": U + '#trip-yard', "name": "Yard Tour", "description": "Three-hour tour riding a historic passenger car behind a diesel around the museum yard, then walking the radial tracks at the turntable.", "provider": OP,
  "offers": {"@type": "Offer", "price": 80, "priceCurrency": "USD"}},
 {"@type": "TouristTrip", "@id": U + '#trip-ferro', "name": "Ferroequinologist Tour", "description": "Three-hour in-depth tour of the steam collection, Restoration Shop, turntable, Machine Shop and Storehouse.", "provider": OP,
  "offers": {"@type": "Offer", "price": 75, "priceCurrency": "USD"}}]
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        n['description'] = 'A working 18-stall brick roundhouse with a 115-foot turntable, built from 2008 to 2010 near Sugarcreek, Ohio, by the Jerry & Laura Jacobson Foundation to house and restore steam locomotives; open by guided tour April to November and for events such as Santa Comes to the Roundhouse.'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Thursday", "Friday", "Saturday"], "opens": "09:30", "closes": "15:30", "validFrom": "2027-04-01", "validThrough": "2027-11-30"}]
        n['priceRange'] = '$5 to $80'
        n['telephone'] = '+1-330-852-4676'
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": n0, "value": v} for n0, v in [
            ("Roundhouse Tour admission", "Adults 17 to 64 $20; seniors 65+ and veterans $17; ages 3 to 16 $12; 2 and under free"),
            ("Santa Comes to the Roundhouse 2026", "December 11, 5 to 9 pm, and December 12, 9 am to 1 pm; adults $25, ages 3 to 16 $15, caboose seats $31 and $21"),
            ("Tour times", "Thursday, Friday and Saturday at 10 am, noon and 2 pm, April to November"),
            ("Roundhouse", "18 brick stalls, 115-foot turntable, completed 2010"), ("Tour length", "About 90 minutes and 1/3 mile, on one level")]]
        n['image'] = [CDN + 'JXruqHTNTyCOnzDKo7vP', CDN + 'JNuTXyGSsyOEgk2kyvqV']
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips[:2]]
    if n.get('@id') == U + '#operator':
        n['alternateName'] = ["Jerry & Laura Jacobson Foundation"]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", "#cars .amx-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Age of Steam Roundhouse, Age of Steam Roundhouse tickets, Santa Comes to the Roundhouse, Sugarcreek train museum, Sugarcreek Ohio roundhouse, Jerry Jacobson, Ohio Central, steam locomotives Ohio, Youth Tours, Evening Lantern Tours"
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
              'NAMES={"santa-2027":"Santa Comes to the Roundhouse 2027","roundhouse-2027":"Roundhouse Tours 2027","youth":"Youth Tours","caboose":"Caboose Rides","lantern":"Evening Lantern Tours"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Age of Steam Roundhouse: Santa times, tour tickets and the steam engines in Sugarcreek"'),
             ('"arkansas-missouri"', '"age-of-steam"'), ('"amx-1"', '"amx-aos-1"'), ('"ar-springdale"', '"oh-sugarcreek"'),
             ('"Arkansas & Missouri Railroad"', '"Age of Steam Roundhouse Museum"'), ('"Springdale"', '"Sugarcreek"'), ('"Arkansas"', '"Ohio"'),
             ('"Pick at least one trip."', '"Tick at least one event."'),
             ('"The trips, cars and fares for the A&M train: "', '"Santa times, tour prices and the steam engines at the Age of Steam Roundhouse: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-aos">
.rtt-post.rtt-post .amx ul.amx-time{list-style:none!important;margin:18px 0 8px!important;padding:0!important;border-left:4px solid var(--red)}
.rtt-post.rtt-post .amx .amx-time>li{display:grid;grid-template-columns:62px minmax(0,1fr);gap:0 14px;margin:0!important;padding:9px 0 9px 16px!important;border-bottom:1px solid var(--rule)}
.rtt-post.rtt-post .amx .amx-time>li::before,.rtt-post.rtt-post .amx .amx-time>li::marker{content:none!important;display:none!important}
.amx-time b{font:800 24px/1 "Archivo",sans-serif!important;font-stretch:66%!important;color:var(--red);font-variant-numeric:tabular-nums}
.amx-time span{font-size:15.5px;line-height:1.5}
.amx-tbl--times td.amx-tm{font:700 15px/1.9 "Nunito",sans-serif!important;white-space:normal!important}
.amx-tbl--times td.amx-tm a{color:var(--red)!important;text-decoration:underline;text-underline-offset:3px}
.amx-tbl--times td.amx-tm s{color:#8a7f75;text-decoration-thickness:2px}
.amx-tbl--times th small{display:block;font-weight:600;font-size:12.5px;color:#6b625b}
.amx-tbl--times table{min-width:0}
.aos-stall path{fill:#b8862a;fill-opacity:.18;stroke:#8c1005;stroke-width:1.5}
.aos-stall path.aos-rail{fill:none;stroke:#231c19;stroke-width:1.5;stroke-opacity:.55}
.aos-walk{fill:none;stroke:#1f3326;stroke-width:3.5;stroke-dasharray:9 7;stroke-linecap:round}
.aos-plan svg text{font:700 13px "Nunito",sans-serif}
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
#people .amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + building + collection + dm2 + tours + fares + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-ohio"><span aria-hidden="true">&larr;</span> All train museums in Ohio</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', '—', '–', 'magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
print('words', len(vis.split()), 'bytes', len(NEW), 'faq', len(FAQ), 'slots', NS, 'cab', NC)
