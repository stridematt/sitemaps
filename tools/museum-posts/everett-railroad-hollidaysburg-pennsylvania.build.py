# Everett Railroad (Hollidaysburg PA): Dec 8 2026 upgrade into the A&M (amx) design under RULE MINUS ONE, ZERO and ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon card and the generic
# coloring pages box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, passport row, don't miss,
# only here, nearby (Horseshoe Curve distance fixed), more for train families, claim box, sources, cross-links, every fact.
import json, re, glob, html as H, datetime
SLUG = 'everett-railroad-hollidaysburg-pennsylvania'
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
SITE = 'https://everettrailroad.com/'
EX = SITE + 'excursions/'
TAG = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FHB = 'https://fareharbor.com/embeds/book/everettrailroad/items/'
def fh(path, label, cls='amx-btn', key=''):
    sep = '&amp;' if '?' in path else '?'
    return (f'<a class="{cls}" href="{FHB}{path}{sep}full-items=yes&amp;flow=no&amp;{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
I = {'santa': 329746, 'romance': 599283, 'easter': 357135, 'ice': 297013, 'picnic': 471840, 'picnics': 726412, 'sunset': 297015,
     'cove': 635791, 'parade': 313391, 'paraders': 390906, 'autumn': 401411, 'pumpkin': 324311, 'gift': 297017}
FS = 'https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:1200/'
P = {'santa': (FS + 'HiHgICLvQcqH76l868D2', 1200, 800), 'wreath': (FS + 'KNZbiEqTQqKFJgp9kbDC', 1200, 800), 'summer': (FS + 'cgyQOBMQHWox8AVr1Lvv', 1200, 900),
     'parlor': (FS + 'LKtE9kPDRZKEZiWXWmSQ', 1200, 800), 'booth': (FS + 'RON2NziRQLOBqP1JwOwH', 1200, 800)}
def photo(k, alt, cap, credit='Everett Railroad'):
    src, w, h = P[k]
    return (f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
RIDE = '/christmas-train-rides/pennsylvania/santa-express-hollidaysburg'

# ---------- FareHarbor calendar read December 8, 2026 ----------
SL = []
for wk in json.load(open(W + 'fh/cal-329746-2026-12.json'))['calendar']['weeks']:
    for d in wk['days']:
        if d['month'] != 'current': continue
        for a in d['availabilities']:
            SL.append((a['start_at'][:10], a['start_at'][11:16], a['pk'], bool(a['is_sold_out']), bool(a['is_bookable']), a.get('approximate_available_capacity') or 0))
SL.sort()
def dlabel(d):
    t = datetime.date.fromisoformat(d); return t.strftime('%a, %b ') + str(t.day)
def tlabel(t):
    h, m = int(t[:2]), t[3:]
    s = f'{h % 12 or 12}' + ('' if m == '00' else ':' + m); return s + (' am' if h < 12 else ' pm')
def board():
    rows = {}
    for d, t, apk, sold, ok, cap in SL:
        if d <= '2026-12-08': continue
        rows.setdefault(d, []).append((t, apk, sold, ok, cap))
    out = []
    for d in sorted(rows):
        chips = []
        for t, apk, sold, ok, cap in rows[d]:
            lab = tlabel(t) + (f' <small>{cap} left</small>' if cap and cap < 60 else '')
            if ok and not sold:
                chips.append(fh(f'{I["santa"]}/availability/{apk}/book/', lab, 'amx-chip evx-open', f'santa-{d[5:]}-{t[:2]}{t[3:]}'))
            elif sold:
                chips.append(f'<span class="evx-s evx-full"><s>{tlabel(t)}</s><span class="rtt-sr"> sold out</span></span>')
            else:
                chips.append(f'<span class="evx-s evx-chk">{tlabel(t)}<span class="rtt-sr"> check the calendar</span></span>')
        out.append(f'<li><b>{dlabel(d)}</b><span>{"".join(chips)}</span></li>')
    return '<ul class="amx-cal evx-board" role="list">' + ''.join(out) + '</ul>'
left = [x for x in SL if x[0] > '2026-12-08']
nT = len(left); nO = sum(1 for x in left if x[4] and not x[3]); nS = sum(1 for x in left if x[3])
assert nT == 22 and nO == 22, (nT, nO)

# ---------- pieces kept from the original ----------
badges = between(O, '<p class="rtt-mu-badges">', '</p>')
hl = between(O, '<ul class="rtt-mp-hl"', '</ul>')
glance = between(O, '<div class="rtt-route-facts rtt-mp-glance">', '</dl>')
contact = between(O, '<div class="rtt-mp-contact" id="contact">', '</div></div></div>')[:-len('</div>')]
prow = between(O, '<p class="rtt-mp-row">', '</span></span></p>')
dm = between(O, '<div class="rtt-mp-dm">', '</ol></div>')
only = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>')
more = between(O, '<div class="rtt-route-more">', '</ul></div>')
claim = between(O, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</p></div>')
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
XL = O[O.index('<!-- rtt-crosslinks -->'):]
for piece in (hl, glance, contact, dm, only, more, claim, near):
    assert 'coloring' not in piece.lower() and 'amazon' not in piece.lower()
assert contact.count('<div') == contact.count('</div>'), (contact.count('<div'), contact.count('</div>'))

hl = one(hl, '<li>8 miles from Horseshoe Curve</li>', '<li>About 7 miles from Horseshoe Curve</li>')
badges = re.sub(r'<span class="rtt-mu-tag rtt-mp-status">[^<]*</span>', '<span class="rtt-mu-tag rtt-mp-status">Santa Express December 11 to 13 and 18 to 20, 2026; Romance on the Rails February 12 to 14, 2027</span>', badges)
assert 'Romance' in badges
def gset(label, text):
    global glance
    new, n = re.subn(r'(<dt>' + label + r'</dt><dd>)[\s\S]*?(</dd>)', lambda m: m.group(1) + text + m.group(2), glance)
    assert n == 1, label; glance = new
gset('Hours', 'Set by each excursion; the Hollidaysburg station opens an hour before the first train of the day. Office Monday to Friday, 7 am to 4 pm. Times are Eastern')
gset('Admission', 'There is no separate admission; you buy a seat on a specific excursion. Santa Express Coach $32 adults, $28 seniors, $24 ages 2 to 12; First Class $49 a seat')
gset('Train rides', 'Steam and diesel excursions on posted dates from February to December, about 1 to 2.5 hours; Ag Parade trains run 4 to 6 hours')
gset('Seasonal events', 'Romance on the Rails (21+), Easter EggSpress, Ice Cream Special, Picnic at the Spring, Steam into the Sunset, Steam into the Cove, Morrison&rsquo;s Cove Ag Parade Train, Autumn Adventure, Pumpkin Patch Train, Santa Express')
gset('Plan for', 'About 1 hour for the Santa Express, Easter and Pumpkin Patch trains; 1.5 hours for Romance on the Rails; 2.5 hours for the Autumn Adventure and Steam into the Cove; arrive 30 minutes early')
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
near = one(near, '<b>Horseshoe Curve National Historic Landmark</b><span>Altoona, PA &middot; about 6 mi</span>', '<b>Horseshoe Curve National Historic Landmark</b><span>Altoona, PA &middot; about 7 mi</span>')
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Hollidaysburg is Altoona&rsquo;s next-door borough, so a Santa Express morning pairs easily with the main line. The <a href="/museums/railroaders-memorial-museum-altoona-pennsylvania">Railroaders Memorial Museum</a> and the old <a href="/museums/altoona-works-pennsylvania">Altoona Works</a> shops are about 6 miles north, and <a href="/museums/horseshoe-curve-national-historic-landmark-altoona-pennsylvania">Horseshoe Curve</a>, where Norfolk Southern freights still bend around the mountain, about 7 miles northwest. Up on the ridge, the <a href="/museums/allegheny-portage-railroad-national-historic-site-gallitzin-pennsylvania">Allegheny Portage Railroad</a> and the <a href="/museums/gallitzin-tunnels-park-and-museum-pennsylvania">Gallitzin Tunnels</a> are about 9 miles west. Distances are straight-line miles from the Pullman Drive station; see <a href="/museums/train-museums-pennsylvania">every train museum in Pennsylvania</a>.</p>')
for s in ['railroaders-memorial-museum-altoona-pennsylvania', 'altoona-works-pennsylvania', 'horseshoe-curve-national-historic-landmark-altoona-pennsylvania', 'allegheny-portage-railroad-national-historic-site-gallitzin-pennsylvania', 'gallitzin-tunnels-park-and-museum-pennsylvania', 'train-museums-pennsylvania']:
    assert ('href="/museums/' + s + '"') in O, s

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 15 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The Everett Railroad is a privately owned freight short line in Blair County, Pennsylvania, dating to 1954, that runs passenger excursions from its station at 244 Pullman Drive in Hollidaysburg, often behind No. 11, a 1920 Alco steam engine built for Cuba. '
        'Its one-hour Santa Express runs December 11 to 13 and 18 to 20, 2026, with Santa in every car, cocoa, cookies and a small gift for each child.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
def trip(n, unit, title, when, body, btns, xm=False, fare=''):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p>' + (f'<p class="amx-trip__fare">{fare}</p>' if fare else '') + f'<div class="amx-trip__act">{btns}</div></div></li>')
LEG = ('<p class="evx-leg"><span class="amx-chip evx-open">time</span> open on the railroad&rsquo;s calendar; tap to pick seats &middot; '
       '<span class="amx-chip evx-open">time <small>9 left</small></span> the calendar showed how many spots were left at that moment</p>')
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="evx-xmas-h"><h2 id="evx-xmas-h">Santa Express: the last two weekends on Pullman Drive</h2>
<p>The Everett&rsquo;s Christmas train is a one-hour round trip out of the Hollidaysburg station and back, through farm country that is usually brown and frosty by mid December. The railroad runs it with steam when No. 11 is available and may swap in a diesel when it is not. Santa works his way through every car, stopping at each family for wishes and for photos on your own phone, and the crew brings hot cocoa and freshly baked cookies. Every child goes home with a small gift. Thanksgiving weekend and the first December weekend have already run; six days are left.</p>
<ol class="amx-list" role="list">
{trip(nT, 'trains left', 'Santa Express from Hollidaysburg', 'Fridays December 11 and 18 at 5:00 and 6:30 pm; Saturdays December 12 and 19 from 10 am; Sundays December 13 and 20 from noon; about 1 hour; 244 Pullman Drive',
  'Pajamas and Christmas sweaters are welcome, and so are letters for Santa. The coaches are enclosed and heated, and the train runs in rain or snow. On the morning of December 8 every one of the 22 remaining departures would still take a booking, though some Saturday trains were down to single digits on the railroad&rsquo;s calendar. The railroad itself warns that the Santa Express often sells out well before Christmas.',
  fh(f'{I["santa"]}/calendar/2026/12/', 'Pick a Santa Express train', 'amx-btn amx-btn--go', 'santa') + f'<a class="amx-btn" href="{RIDE}">Our Santa Express ride guide</a>', True,
  'Coach: adults 13 to 64 $32, seniors 65 and up $28, youth 2 to 12 $24, under 2 free on a lap. First Class: $49 a seat in the Lehigh 100 parlor, or tables at $98 for two, $147 for three and $196 for four.')}
</ol>
<h3 class="amx-h3" id="santa-board">Every Santa departure still on the calendar</h3>
<p>This is the Everett&rsquo;s own FareHarbor calendar as it stood on the morning of December 8, 2026: {nO} of {nT} remaining trains open. Where the calendar printed a count of spots left, it is shown; those counts move every hour in December, so treat them as a hint, not a promise.</p>
{LEG}
{board()}
<h3 class="amx-h3" id="cars-xmas">A coach bench or a table in Car 1183</h3>
<div class="amx-depots"><div><h3>Coach</h3><p>Historic coach seats, the same Santa visit, cocoa, cookies and gift as everyone else. Coach riders are spread across the railroad&rsquo;s 1920s cars, which include the Jersey Central coaches 1194 and 997 and the Lackawanna commuter car 2537. Heat, restrooms and stroller space differ from car to car, so read the description of the seat you choose. Adults $32, seniors $28, youth $24.</p>
<h3>First Class</h3><p>Fewer seats, and they go first. The railroad lists more time with Santa, table service with a snack and drink menu of its own, and a souvenir gift for every passenger, not just the children. You choose where you sit: <b>Car 1183</b>, the 1927 Jersey Central coach rebuilt for long-distance trains, with tables for two, three or four; <b>Car 205</b>, tables for two or four; or the <b>Lehigh 100</b>, a 1925 office car, with single parlor seats at $49, an alcove for two or tables for two and four.</p></div>
<div>{photo('booth', 'A long coach interior with green upholstered booths facing polished wooden tables on both sides of the aisle under a curved cream ceiling', 'Table seating in one of the Everett&rsquo;s First Class cars.')}
{photo('santa', 'Santa in a red suit and white beard hugging a smiling boy in a red sweater beside blue coach seats, with an elf in green and other riders behind them', 'Santa makes the rounds of a coach on the Santa Express.')}</div></div>
<h3 class="amx-h3">Before you book</h3>
<ul class="amx-dos" role="list"><li><b>Tickets are final.</b> There are no refunds, including for late arrivals and no-shows, but you can transfer tickets up to 48 hours before your train; call (814) 696-3877.</li>
<li><b>Arrive 30 minutes early.</b> Boarding starts about 15 minutes before departure and the train leaves on time. Check in at the ticket window with the tickets page on your phone or the name on the booking.</li>
<li><b>Three steps into every car.</b> The Everett is not ADA accessible; each car has three steps with handrails and narrow aisles. If someone needs help boarding, call before you buy.</li>
<li><b>Bring your own camera.</b> Santa photos are yours to take. A professional family portrait is sold separately and does not include Santa.</li>
<li><b>Staying over.</b> The railroad&rsquo;s booking notes point passengers to a discounted rate at the Hampton Inn Altoona.</li></ul>
<p class="amx-note">Dates, times and seat status from the Everett Railroad&rsquo;s FareHarbor calendar; fares and seat types from its FareHarbor booking page; inclusions and rules from everettrailroad.com and the FareHarbor booking notes; all read December 8, 2026. Booking buttons open the railroad&rsquo;s own checkout, and Rally earns a small commission at no cost to you.</p></section>
'''

# ---------- 2. History ----------
ledger = [('1954', 'In April, a month after the Huntingdon &amp; Broad Top Mountain Railroad shut down for good, the new Everett Railroad Company buys about four miles of it in and around the borough of Everett and serves its namesake town.'),
          ('1971', 'GE 80-ton No. 4, built in November 1943, joins the roster. It is the last piece of the original Everett still owned today.'),
          ('1982', 'Traffic runs out and the railroad goes dormant. Over the next two years it is abandoned, sold and moved away from Everett.'),
          ('1983', 'Alan Maples, 21 and raised on model trains in Bethesda, Maryland, puts the money his parents had saved for college into buying the company.'),
          ('1984', 'In August, No. 4 delivers bauxite ore to General Refractories at Claysburg: the first train of the reborn Everett, on seven miles of former Conrail track between Brookes Mill and Sproul.'),
          ('1985', 'The Everett leases the seven-mile Morrisons Cove Railroad to Roaring Spring, Martinsburg and Curryville, buys EMD SW9s 8933 and 8990 from Conrail, and carries its first tourists since the early 1970s on NRHS trips.'),
          ('1995', 'Sister company Hollidaysburg &amp; Roaring Spring Railroad buys ten miles of Conrail&rsquo;s Cove Secondary, tying the pieces into today&rsquo;s 23-mile network.'),
          ('2015', 'No. 11 steams again, and the first steam excursion, a Pumpkin Patch Special from the new Hollidaysburg depot to Kladder, carries 7,246 people that year.'),
          ('2023', 'Excursion ridership reaches nearly 35,000 a year, on trains that now run from February to December.')]
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="evx-story-h"><h2 id="evx-story-h">Cut from the Broad Top&rsquo;s last miles</h2>
<p>The Everett Railroad was born out of another railroad&rsquo;s funeral. The Huntingdon &amp; Broad Top Mountain Railroad had hauled coal out of the Broad Top for 102 years when it gave up in March 1954, and the scrap crews started pulling up its rails. That April a new company bought roughly four miles of it around Everett, in Bedford County, so the town would keep its rail service. The Everett Railroad Company ran there for almost three decades, until the business dried up in 1982.</p>
<h3 class="amx-h3">A college fund buys a railroad</h3>
<p>What happened next is the part people in Blair County still tell. In 1983 a 21-year-old from Bethesda, Maryland, Alan Maples, who had spent his childhood watching trains and building layouts, bought the dormant company with the money his parents had put away for his college education. He moved it to Claysburg, and in August 1984 its little GE 80-ton No. 4 hauled a load of bauxite ore to the General Refractories plant. Two customers there, Champion Homes and General Refractories, wanted trains back, and the Everett rebuilt seven miles of track Conrail no longer wanted, between Brookes Mill and Sproul, to give them service. Maples became one of the youngest railroad presidents in the country, and he still runs the company.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ledger)}</ul>
<p class="amx-note">History from the Everett Railroad&rsquo;s history and equipment pages, read December 8, 2026, and the facts on our earlier version of this page.</p></section>
<section class="rtt-mp-sec amx" id="line" aria-labelledby="evx-line-h"><h2 id="evx-line-h">Three short lines, twenty-three miles</h2>
<p>Today&rsquo;s Everett is three pieces of other railroads, joined by a Class III common carrier that works as a handling line for Norfolk Southern, interchanging with it at Hollidaysburg along the I-99 corridor. Freight trains usually run three days a week, for the feed mills, dairies and paper converter of Morrison&rsquo;s Cove and for shippers who use its transloading, warehousing and railcar storage. Passenger trains run on the same track from the Pullman Drive depot, which was brand new when the first steam excursions ran in 2015. The Autumn Adventure and Steam into the Cove go 27 miles round trip, out to Martinsburg in the Cove and back.</p>
<svg class="amx-consist evx-line" viewBox="0 0 440 220" role="img" aria-label="Sketch, not to scale, of the Everett Railroad: the Cove Secondary from Hollidaysburg south to Roaring Spring, bought in 1995, then the Morrisons Cove line on to Martinsburg and Curryville, leased in 1985, with the separate Claysburg line between Brookes Mill and Sproul, restored in 1984">
<path d="M30 44 L230 134" stroke="#8c1005" stroke-width="7" fill="none"/><path d="M230 134 L410 186" stroke="#1f3326" stroke-width="7" fill="none"/>
<path d="M260 34 L410 34" stroke="#b8862a" stroke-width="7" fill="none"/>
<g class="amx-svg-dot"><circle cx="30" cy="44" r="7"/><circle cx="130" cy="89" r="5"/><circle cx="230" cy="134" r="6"/><circle cx="320" cy="160" r="5"/><circle cx="410" cy="186" r="6"/><circle cx="260" cy="34" r="5"/><circle cx="410" cy="34" r="5"/></g>
<g class="amx-svg-l"><text x="22" y="24" text-anchor="start">Hollidaysburg</text><text x="140" y="80" text-anchor="start">Kladder</text><text x="240" y="125" text-anchor="start">Roaring Spring</text><text x="330" y="152" text-anchor="start">Martinsburg</text><text x="410" y="212" text-anchor="end">Curryville</text><text x="260" y="60" text-anchor="start">Brookes Mill to Sproul</text></g>
<g class="amx-svg-l evx-yr"><text x="80" y="92" text-anchor="end" fill="#8c1005">1995</text><text x="300" y="186" text-anchor="middle" fill="#1f3326">1985</text><text x="335" y="22" text-anchor="middle" fill="#6b4d12">1984</text></g></svg>
<p class="evx-key"><span class="evx-k evx-k1"></span>Cove Secondary, 10 miles, bought from Conrail in 1995, with the station and the Norfolk Southern interchange at Hollidaysburg <span class="evx-k evx-k2"></span>Morrisons Cove Railroad, 7 miles, leased in 1985 <span class="evx-k evx-k3"></span>Claysburg line, 7 miles, restored in 1984 (freight only, near Claysburg)</p>
{photo('summer', 'Black steam locomotive 11 leading a string of dark green coaches around a curve between summer trees under a blue sky', 'No. 11 on the Cove line in summer.')}
<p class="amx-note">Line pieces and mileages as the railroad describes them on its history page; the sketch shows order, not distance. The earlier version of this page said the station was 8 miles from Horseshoe Curve; in a straight line it is about 7.</p></section>
<section class="rtt-mp-sec amx" id="engines" aria-labelledby="evx-eng-h"><h2 id="evx-eng-h">Two engines that met at Rail City</h2>
<p>The Everett owns two steam locomotives, and their stories cross in an unlikely place: Rail City, a roadside railroad museum that Dr. Stanley A. Groman, a pioneer preservationist, opened near the Lake Ontario shore at Sandy Pond, New York, in the 1950s. Both engines spent years there before the interstates pulled the tourists away and Rail City closed.</p>
<div class="amx-depots"><div><h3>No. 11, the engine built for Cuba</h3><p>Alco&rsquo;s Cooke Works in Paterson, New Jersey, built No. 11 in 1920, a 2-6-0 Mogul and one of 54 engines in four wheel arrangements made between 1920 and 1925 for Cuba&rsquo;s sugar cane fields. Sugar prices fell after the First World War and it sat unsold until 1923, when the 8.5-mile Narragansett Pier Railroad of Peace Dale, Rhode Island, bought it and gave it its number. In 1937 it went to the nine-mile Bath &amp; Hammondsport in New York, the &ldquo;Champagne Trail&rdquo; through the wine country, which retired it in 1949 and kept it indoors out of affection. It weighs just 55&frac12; tons.</p></div>
<div><h3>No. 38, the one the Everett almost bought</h3><p>Baldwin built No. 38, a 2-8-0 Consolidation, in April 1927 for the Huntingdon &amp; Broad Top, the last new engine that railroad bought, alongside its sister No. 37. It hauled freight and, in the lean years, the daily passenger train between Huntingdon and Bedford, and when the H&amp;BT closed in 1954 it was the last engine working, used by the scrapper to tear up the line. The brand-new Everett Railroad meant to buy it that year, company papers show, but chose a diesel instead. It is the only H&amp;BT engine that survived.</p></div></div>
<dl class="amx-roster">
<div><dt><b>No. 11</b><span>Where it went</span></dt><dd>Narragansett Pier 1923; Bath &amp; Hammondsport 1937; Rail City 1955, running on a mile-long loop; Dr. John P. Miller, back at Peace Dale, around 1977; Middletown &amp; New Jersey Railroad 1981, stored but never repaired; James Wright after M&amp;NJ president Pierre Rasmussen died in 2004; Alan Maples in 2006.</dd></div>
<div><dt><b>No. 11</b><span>How it came back</span></dt><dd>Heavy repairs at the Western Maryland Scenic Railroad&rsquo;s Ridgeley, West Virginia, shop, mostly done by March 2015; finished in the Everett&rsquo;s Claysburg shop; back in service in fall 2015 for the first time since the early 1970s. Built to burn oil, it was converted back to oil in 2022. It is the railroad&rsquo;s main excursion engine.</dd></div>
<div><dt><b>No. 38</b><span>Where it went</span></dt><dd>Rail City 1954, after two special runs on the New York Central, but too big for Groman&rsquo;s loop, so it stood on display; Livonia, Avon &amp; Lakeville 1968, overhauled with help from the Erie-Lackawanna shop at Hornell, excursions until 1976; Sloan Cornell&rsquo;s Gettysburg Railroad 1977, then his Knox &amp; Kane over the Kinzua Viaduct; bought by Maples at auction in fall 2008 after a 2003 tornado wrecked the viaduct.</dd></div>
<div><dt><b>No. 38</b><span>Today</span></dt><dd>Its boiler is stored on the Everett and will be repaired as time and money allow. The railroad gives no date for its return and the engine is not open for public viewing.</dd></div></dl>
{photo('wreath', 'Steam locomotive 11 with a Christmas wreath on its smokebox pulls dark green coaches past bare winter trees, trailing a tall white plume', 'No. 11 dressed for the Santa Express.')}
<p class="amx-note">Engine histories from the railroad&rsquo;s Alco 2-6-0 No. 11 and equipment pages, read December 8, 2026.</p></section>
<section class="rtt-mp-sec amx" id="museum" aria-labelledby="evx-cars-h"><h2 id="evx-cars-h">Jersey Central coaches and a Lehigh &amp; New England office car</h2>
<p>There is no museum building at the station; the collection is the train itself, and every car had a working life somewhere else. Six of them are former Central Railroad of New Jersey commuter coaches that seat 78 each.</p>
<dl class="amx-roster">
<div><dt><b>Coach 1194</b><span>Bethlehem Shipbuilding, 1927</span></dt><dd>One of the six 78-seat Jersey Central coaches, bought from the Ohio Central in 2008 and back in service after a full restoration in fall 2018.</dd></div>
<div><dt><b>Car 1183</b><span>Bethlehem Shipbuilding, 1927</span></dt><dd>Built at the Harlan plant in Wilmington, Delaware, with 72 seats and a mahogany interior; rebuilt in 1932 with 54 reclining seats and a small parlor for long-distance trains; commuter car from 1967 until New Jersey Transit sold it in 1985. Came from the Belvidere &amp; Delaware River in 2006, restored by 2023. It is a First Class car on the Santa Express.</dd></div>
<div><dt><b>Coach 997</b><span>American Car &amp; Foundry, 1923</span></dt><dd>One of 267 clerestory-roof coaches the Jersey Central bought from 1922 to 1927. Acquired in 2009; its restoration started in 2019 and took two years and more than 4,000 hours.</dd></div>
<div><dt><b>Combine 23</b><span>Pressed Steel Car, 1925</span></dt><dd>Built in Pittsburgh for the Bessemer &amp; Lake Erie, later a business-train diner numbered A-200, donated in 1964, then acquired from the Pennsylvania Trolley Museum in 2012 and running again in 2015.</dd></div>
<div><dt><b>Coach 2537</b><span>Pullman, 1929 to 1930</span></dt><dd>The Lackawanna multiple-unit cars, 84 seats each, commuter cars into the 1980s, then tourist cars for the NRHS Horseshoe Curve Chapter for over thirty years before the Everett bought them in early 2018.</dd></div>
<div><dt><b>Lehigh 100</b><span>Jackson &amp; Sharp, 1925</span></dt><dd>A private office car for Lehigh &amp; New England executives, with an observation room and four bedrooms. After the L&amp;NE quit in 1961 it became part of a restaurant in Strafford, then sat in storage in Windber from 1993 until Maples bought it in 2023. Ten months and more than 3,000 hours later it carries First Class riders.</dd></div>
<div><dt><b>The diesels</b><span>1938 to 1953</span></dt><dd>GP16s 1828 (Seaboard GP7 of 1952, here since 2001) and 1712 (Clinchfield GP7 of 1950, here since 2002); SW900 126, a 1938 Lehigh Valley NW1 that ran tourists at Kiski Junction until 2017, in service here from 2022; GP7R 500, built for the Chicago &amp; North Western in 1953, in service from 2022.</dd></div></dl>
{photo('parlor', 'A wood-paneled parlor room with striped armchairs along the windows on both sides and an open door at the far end', 'Parlor seats in one of the restored cars.')}
<p class="amx-note">Car histories from the railroad&rsquo;s equipment page, read December 8, 2026. Equipment on any given train can change.</p></section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on the Everett Railroad">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
ALERT = lambda v: f'<button type="button" class="amx-btn" data-amx-alert="{v}">Email me when dates post</button>'
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="evx-ways-h"><h2 id="evx-ways-h">From Valentine champagne to the October foliage run</h2>'
 '<p>Every Everett excursion leaves from the same platform, so the choice is about season, length and whether you want steam. Most trips are steam; Romance on the Rails and the diesel version of Picnic at the Spring are not. The railroad posts dates season by season, so some of these are not on sale yet.</p><ol class="amx-list" role="list">'
 + trip('90', 'minutes', 'Romance on the Rails', 'February 12, 13 and 14, 2027: Friday 6 and 8 pm; Saturday and Sunday 2, 4 and 6 pm; adults 21 and over',
        'A date-night train in First Class cars with complimentary champagne, a charcuterie selection and a souvenir chocolate coin, about 90 minutes through the countryside behind a diesel. Bring photo ID; it is checked at boarding.',
        fh(f'{I["romance"]}/calendar/2027/02/', 'Romance on the Rails dates', 'amx-btn amx-btn--go', 'romance'), fare='From $49 a person; the railroad lists seating up to $196.')
 + trip(1, 'hour', 'Easter EggSpress', 'Spring 2027; dates not posted yet',
        'A one-hour steam ride with the Easter Bunny, an egg hunt during the layover that runs rain or shine, and a petting zoo at the station.',
        ALERT('easter'), fare='The FareHarbor listing showed $19 to $39 for this trip.')
 + trip(2, 'hours', 'Summer steam: Ice Cream Special and Steam into the Sunset', 'June to August, select dates; Sunset trains about 2.5 hours',
        'The Ice Cream Special is a round trip behind No. 11 with ice cream on board, an easy first long ride for small kids. Steam into the Sunset leaves in the evening and is timed for golden hour over the farmland.',
        ALERT('summer'))
 + trip('2.5', 'hours', 'Picnic at the Spring', 'June to August; diesel and steam versions',
        'A slower afternoon: the train runs out to Spring Dam, where you picnic before the ride back. Pick the steam or the diesel listing when you book.',
        ALERT('summer'))
 + trip(27, 'miles', 'Steam into the Cove and the Autumn Adventure', 'Steam into the Cove in August and September; Autumn Adventure in October; both 2.5 hours',
        'The railroad&rsquo;s longest regular runs, 27 miles round trip from Hollidaysburg to Martinsburg through Morrison&rsquo;s Cove. In October the hillsides turn and the Autumn Adventure is the one to book; it is the trip for older kids and rail fans.',
        ALERT('fall'))
 + trip(1, 'hour', 'Pumpkin Patch Train', 'October weekends',
        'The trip that started the Everett&rsquo;s excursion era in 2015: a short ride with a stop to pick a pumpkin. Best for toddlers and preschoolers.',
        ALERT('fall'))
 + trip(6, 'hours', 'Morrison&rsquo;s Cove Ag Parade Train', 'September; from Hollidaysburg or Roaring Spring',
        'The railroad carries riders to what it calls Pennsylvania&rsquo;s largest agricultural parade in Roaring Spring and Martinsburg and back again, a 4 to 6 hour day. Choose your boarding depot at checkout.',
        ALERT('fall'))
 + '</ol>'
 + '<p>Private trains are available for birthdays, companies, weddings, schools and other groups, and the railroad runs field trips and educational outings; use the contact form at everettrailroad.com, email excursions@everettrailroad.com or call (814) 696-3877. Everett gift cards are sold online and work on any excursion.</p>'
 + '<div class="amx-trip__act">' + fh('calendar/', 'Every date on the Everett calendar', 'amx-btn amx-btn--go', 'all') + fh(f'{I["gift"]}/', 'Gift cards', 'amx-btn', 'gift') + ext(SITE + 'charters-private-events/', 'Charters and groups', 'amx-btn') + '</div>'
 + '<p class="amx-note">Trips, seasons and lengths from the railroad&rsquo;s excursions page and FareHarbor listings; Romance on the Rails dates from its FareHarbor calendar; read December 8, 2026. Only the Santa Express and Romance on the Rails had prices we could confirm for the coming season.</p></section>\n')

ycal = [('February', 'Romance on the Rails, February 12 to 14, 2027 (21+)'),
        ('Spring', 'Easter EggSpress with the Easter Bunny and an egg hunt; 2027 dates to come'),
        ('June to August', 'Ice Cream Special, Picnic at the Spring and Steam into the Sunset'),
        ('August and September', 'Steam into the Cove, 27 miles behind steam'),
        ('September', 'Morrison&rsquo;s Cove Ag Parade Train from Hollidaysburg or Roaring Spring'),
        ('October', 'Autumn Adventure foliage runs and the Pumpkin Patch Train'),
        ('November and December', 'Santa Express from Thanksgiving weekend to the weekend before Christmas')]
opts = [('santa-2027', 'Santa Express 2027', True), ('romance', 'Romance on the Rails', False), ('easter', 'Easter EggSpress', False),
        ('summer', 'Summer steam and picnic trains', False), ('fall', 'Autumn Adventure, Cove and Pumpkin trains', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="evx-year-h"><h2 id="evx-year-h">The Everett year and seat alerts</h2>
<p>Excursions now run from February to December. Exact dates appear on the railroad&rsquo;s FareHarbor calendar a season at a time, and the busy ones, Santa, the Pumpkin Patch and the October foliage trains, go quickly.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="evx-alert-h"><h3 id="evx-alert-h">Hear when Everett tickets open</h3><p>Pick the trips you care about and we will send one short note when each goes on sale, so you are not refreshing the calendar in July.</p>
<fieldset><legend class="rtt-sr">Trips to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Notify me</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family train guide with no ties to the Everett Railroad. Only the trips you ticked, and every note has a one-click way off the list.</p><p class="amx-alert__ok" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="evx-kids-h"><h2 id="evx-kids-h">Matching an Everett ride to the kid in the back seat</h2>
<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free on a lap for the Santa Express. An hour is about right; the cocoa and Santa fill most of it.</span></li>
<li><b>2 to 5</b><span>The Santa Express, the Pumpkin Patch Train and the Easter EggSpress, all about an hour. A Friday evening Santa train is darker outside, so the lights and the visit carry the trip.</span></li>
<li><b>6 to 12</b><span>Ask for a steam trip so they see No. 11 at the platform, then try the Ice Cream Special or a Picnic at the Spring in summer.</span></li>
<li><b>Older kids and rail fans</b><span>The 2.5-hour Autumn Adventure or Steam into the Cove, 27 miles behind a hundred-year-old Mogul. Romance on the Rails is adults only.</span></li></ul>
<p>Restrooms differ from car to car, so use the station before boarding. On the Santa Express, kids can bring a letter or a small drawing for Santa, and festive pajamas are part of the fun. The 1920s cars have narrow doorways and steps, so a folding stroller is easier than a big one.</p></section>
'''
MAP = 'https://www.google.com/maps/dir/?api=1&amp;destination=244+Pullman+Drive,+Hollidaysburg,+PA+16648'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="evx-before-h"><h2 id="evx-before-h">Pullman Drive before the whistle</h2>
<div class="amx-depots"><div><h3>The station</h3><p>244 Pullman Drive, Hollidaysburg, PA 16648, in Blair County just south of Altoona. Every excursion leaves here, and free parking near the station is included for ticketed riders. The station opens an hour before the day&rsquo;s first train. {ext(MAP, "Directions")}</p></div>
<div><h3>Not the station</h3><p>The company&rsquo;s corporate office is at 424 2nd Ave in Duncansville; do not set your map there on train day. Freight customers call the office at (814) 695-9628; ticket questions go to the station at (814) 696-3877 or excursions@everettrailroad.com.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Dress for the platform.</b> You board outdoors, and temperatures vary by car.</li><li><b>No outside alcohol</b> on the property or the train.</li><li><b>Equipment can change.</b> The railroad may swap engines, cars or schedules, so a steam trip can run with a diesel.</li><li><b>Watch your email</b> on trip day for any weather or operating updates.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Hours, prices and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}
<p class="amx-note">Station details from the Santa Express page, the excursions page and the FareHarbor booking notes, read December 8, 2026.</p></section>
'''
support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="people"><h2 id="people">Freight by weekday, steam by weekend</h2>
<p>The Everett is a working company, not a volunteer museum. The same crews who switch freight cars for Blair County businesses during the week restore the historic equipment in the Claysburg shop and run the excursions. Riding is the most direct way to keep the steam trips going; a private charter, a school field trip or a group outing helps too, and the railroad&rsquo;s mailing list is the first place new excursion dates appear.</p>
<div class="amx-trip__act">{ext(SITE + "history/", "Railroad history", "amx-btn")}{ext(SITE + "equipment/", "Equipment roster", "amx-btn")}{ext(SITE + "charters-private-events/", "Private trains", "amx-btn")}{ext(SITE + "freight-services/", "Freight services", "amx-btn")}</div></section>
'''
share = f'''<aside class="amx amx-share" aria-labelledby="evx-share-h" data-ke-skip><img src="{P['wreath'][0]}" alt="" width="1200" height="800" loading="lazy" decoding="async"><div><h2 id="evx-share-h">Planning Santa with the grandparents?</h2><p>Send them the Santa Express board, the Coach and First Class choices and the address on Pullman Drive.</p><div class="amx-share__b"><button type="button" class="amx-chip" data-amx-share="native">Share</button><button type="button" class="amx-chip" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(EX + 'santa-express-train-ride/', 'Santa Express'), (SITE + 'our-excursions/', 'Train rides and excursions'), (SITE + 'history/', 'History'),
        (SITE + 'equipment/', 'Locomotives and historic equipment'), (SITE + 'alco-2-6-0-11/', 'Alco 2-6-0 No. 11'), (EX + 'romance-on-the-rails-train-ride/', 'Romance on the Rails'),
        (EX + 'autumn-adventure-train-ride/', 'Autumn Adventure'), (SITE + 'charters-private-events/', 'Charters and private events')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis)
       + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Everett Railroad: {t}{NT}</a></li>' for h, t in srcs)
       + '<li>Everett Railroad booking calendar and booking page on FareHarbor (dates, seat status, fares), read December 8, 2026</li></ul><p>Dates, times, prices, policies and history come from the Everett Railroad&rsquo;s own website and FareHarbor booking pages, read December 8, 2026, plus facts kept from our October 2026 version. Photos are the railroad&rsquo;s own, from its FareHarbor listings, credited where they appear.</p></details>')

FAQ = [
 ("Is the Everett Railroad Santa Express sold out?", f"Not yet. On December 8, 2026, all {nT} remaining departures, December 11 to 13 and 18 to 20, were open on the railroad's booking calendar, though several Saturday trains had fewer than ten spots left. First Class seats are limited and usually go first. See the <a href=\"#santa-board\">departure board</a>."),
 ("How much is the Everett Railroad Santa Express?", "Coach is $32 for adults 13 to 64, $28 for seniors 65 and up and $24 for ages 2 to 12; under 2 ride free on a lap. First Class is $49 a seat in the Lehigh 100 parlor, or tables at $98 for two, $147 for three and $196 for four in Car 1183, Car 205 or the Lehigh 100."),
 ("What times does the Santa Express run in 2026?", "Fridays December 11 and 18 at 5:00 and 6:30 pm; Saturdays December 12 and 19 at 10:00 am, 11:30 am, 1:00, 3:00 and 4:30 pm; Sundays December 13 and 20 at noon, 1:30, 3:00 and 4:30 pm. Each trip is about an hour."),
 ("Is the Hollidaysburg Santa Express a steam train?", "Usually. The railroad runs it behind its steam locomotive when available, normally No. 11, a 1920 Alco Mogul, and may use a diesel when operations require it."),
 ("What does First Class include on the Santa Express?", "Upgraded seats at a table, booth, alcove or parlor chair depending on the car, extra time with Santa, table service with a separate snack and drink menu, and a souvenir gift for every passenger. Coach riders get the same Santa visit, cocoa, cookies and children's gift."),
 ("Is there a Polar Express near Altoona?", "The Everett's Christmas train is its own Santa Express, not a licensed Polar Express ride. The closest Polar Express we list is the <a href=\"/museums/western-maryland-scenic-railroad-cumberland\">Western Maryland Scenic Railroad</a> in Cumberland, Maryland, about 57 miles south in a straight line."),
 ("What is at 244 Pullman Drive in Hollidaysburg?", "The Everett Railroad's passenger station, where every excursion boards and where free parking is available for ticketed riders. The station opens an hour before the first train. The company's corporate office is a different address, 424 2nd Ave in Duncansville."),
 ("How do I buy Everett Railroad tickets?", "Online through the railroad's FareHarbor booking calendar, linked from everettrailroad.com, or by phone at (814) 696-3877. Tickets are non-refundable, including for late arrivals and no-shows, but can be transferred up to 48 hours before departure."),
 ("What is the Everett Railroad train ride schedule?", "Excursions run from February to December: Romance on the Rails in February, the Easter EggSpress in spring, the Ice Cream Special, Picnic at the Spring and Steam into the Sunset from June to August, Steam into the Cove in August and September, the Ag Parade Train in September, the Autumn Adventure and Pumpkin Patch Train in October, and the Santa Express in November and December."),
 ("Is the Everett Railroad wheelchair accessible?", "No. The railroad says it is not ADA accessible: every car has three steps with handrails, and the historic cars have narrow aisles. If someone in your group needs help boarding, call (814) 696-3877 before you book."),
 ("What is Everett Railroad No. 11?", "A 2-6-0 Mogul built by Alco's Cooke Works in 1920, one of 54 engines built for Cuba's sugar fields that went unsold. It ran on the Narragansett Pier Railroad from 1923 and the Bath &amp; Hammondsport from 1937, then sat with collectors until the Everett bought it in 2006 and returned it to service in fall 2015."),
 ("What is Everett Railroad No. 38?", "A 2-8-0 built by Baldwin in April 1927 for the Huntingdon &amp; Broad Top Mountain Railroad, the only H&amp;BT engine to survive. Alan Maples bought it at auction in 2008. Its boiler is stored on the Everett awaiting repairs as time and resources permit; there is no date for its return and it is not open for viewing."),
 ("Who owns the Everett Railroad?", "It is privately owned. Alan Maples bought the dormant company in 1983, at 21, using the money his parents had saved for his college education, restarted freight service in 1984 and remains its president."),
 ("What is on the Everett Railroad roster?", "Steam engines No. 11 and No. 38 (stored); diesels GP16 1828 and 1712, SW900 126, GP7R 500 and the retired GE 80-ton No. 4; Jersey Central coaches 1194, 1183 and 997, six of them 78-seaters; Combine 23 of 1925; Lackawanna commuter car 2537; and Lehigh &amp; New England office car 100. Earlier it used EMD SW9s 8933 and 8990."),
 ("How long is the Everett Railroad Autumn Adventure?", "About 2.5 hours, a 27-mile steam round trip between Hollidaysburg and Martinsburg through Morrison's Cove, on October dates. Steam into the Cove covers the same distance in August and September."),
 ("Does the Everett Railroad have an adults-only train?", "Yes. Romance on the Rails, February 12 to 14, 2027, is for ages 21 and up with photo ID: about 90 minutes in First Class with champagne, charcuterie and a chocolate coin, from $49 a person."),
 ("Can I book a private charter or field trip on the Everett Railroad?", "Yes. The railroad hosts private trains for birthdays, companies, weddings, schools and groups, plus field trips and educational outings. Use the contact form at everettrailroad.com, email excursions@everettrailroad.com or call (814) 696-3877."),
 ("Does the Everett Railroad still haul freight?", "Yes. It is a 23-mile Class III common carrier and a handling line for Norfolk Southern along Blair County's I-99 corridor, offering freight service, transloading, warehousing and railcar storage. Freight questions go to (814) 695-9628 or info@everettrailroad.com."),
 ("Is there an Everett Railroad museum?", "Not as a building. The station has no museum hall, but the restored engines and 1920s cars you ride are the collection; the railroad's equipment page tells each one's story. For a railroad museum, the Railroaders Memorial Museum in Altoona is about 6 miles away."),
 ("What train attractions are near the Everett Railroad?", "The Railroaders Memorial Museum and the Altoona Works shops are about 6 miles away and Horseshoe Curve about 7, all in straight-line miles. The Allegheny Portage Railroad National Historic Site and Gallitzin Tunnels Park are about 9 miles away, and the Portage Station Museum about 15."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Everett Railroad: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Santa Express"), ("santa-board", "Santa departures"), ("cars-xmas", "Coach or First Class"), ("story", "The railroad&rsquo;s story"),
    ("line", "The 23-mile line"), ("engines", "No. 11 and No. 38"), ("museum", "The cars"), ("trips", "Trips all year"),
    ("year", "Calendar and alerts"), ("kids", "Trips by age"), ("before", "Station basics"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
def ofr(p, name, url, avail='InStock'):
    return {"@type": "Offer", "name": name, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + avail}
def tt(idk, name, desc, dur, offers, url):
    return {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families", "url": url, "duration": dur,
            "offers": offers, "itinerary": {"@type": "Place", "name": "Everett Railroad station, 244 Pullman Drive, Hollidaysburg, PA"}}
FHU = lambda k: f'https://fareharbor.com/embeds/book/everettrailroad/items/{I[k]}/'
trips = [
 tt('santa-express', 'Santa Express', 'A one-hour Christmas round trip from Hollidaysburg, steam-powered when available, with Santa visiting every car, hot cocoa, freshly baked cookies and a small gift for each child. December 11 to 13 and 18 to 20, 2026.', 'PT1H',
    [ofr(32, 'Coach, adult 13 to 64', FHU('santa'), 'LimitedAvailability'), ofr(28, 'Coach, senior 65+', FHU('santa'), 'LimitedAvailability'), ofr(24, 'Coach, youth 2 to 12', FHU('santa'), 'LimitedAvailability'),
     ofr(49, 'First Class, Lehigh 100 parlor seat', FHU('santa'), 'LimitedAvailability'), ofr(196, 'First Class table for four', FHU('santa'), 'LimitedAvailability')], EX + 'santa-express-train-ride/'),
 tt('romance-on-the-rails', 'Romance on the Rails', 'An adults-only (21+) 90-minute Valentine train in First Class cars with champagne, charcuterie and a chocolate coin. February 12 to 14, 2027.', 'PT1H30M',
    [ofr(49, 'From', FHU('romance'))], EX + 'romance-on-the-rails-train-ride/'),
 tt('autumn-adventure', 'Autumn Adventure', 'A 2.5-hour, 27-mile steam round trip between Hollidaysburg and Martinsburg through Morrison’s Cove in October foliage season.', 'PT2H30M',
    [], EX + 'autumn-adventure-train-ride/')]
trips[2].pop('offers')
found = False
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        found = True
        n.pop('event', None)
        n['description'] = 'The Everett Railroad is a privately owned 23-mile freight short line in Blair County, Pennsylvania, founded in 1954 and revived in 1984, that runs steam and diesel passenger excursions from its station at 244 Pullman Drive, Hollidaysburg, behind 1920 Alco steam locomotive No. 11 in restored 1920s cars.'
        n['telephone'] = '+1-814-696-3877'
        n['email'] = 'excursions@everettrailroad.com'
        n['priceRange'] = 'Santa Express from $24; excursions priced per trip'
        n['isAccessibleForFree'] = False
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "name": "Office", "dayOfWeek": ["https://schema.org/Monday", "https://schema.org/Tuesday", "https://schema.org/Wednesday", "https://schema.org/Thursday", "https://schema.org/Friday"], "opens": "07:00", "closes": "16:00"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Time zone", "Eastern"),
            ("Santa Express 2026", "December 11 to 13 and 18 to 20; about 1 hour; Coach adults $32, seniors $28, youth 2 to 12 $24, under 2 free; First Class $49 a seat, tables $98 to $196"),
            ("Romance on the Rails 2027", "February 12 to 14; ages 21+; from $49"),
            ("Station", "244 Pullman Drive, Hollidaysburg, PA 16648; opens 1 hour before the first train; free parking"),
            ("Accessibility", "Not ADA accessible; three steps with handrails into each car"),
            ("Tickets", "Non-refundable; transferable up to 48 hours before departure"),
            ("Steam locomotive", "No. 11, Alco 2-6-0, 1920")]]
        n['image'] = [P['wreath'][0], P['summer'][0], P['santa'][0]]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k"]}
    if 'BlogPosting' in ts or 'Article' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Everett Railroad, Santa Express Hollidaysburg, Hollidaysburg train ride, train rides Altoona PA, 244 Pullman Drive, Everett Railroad tickets, Everett Railroad No. 11, Everett Railroad No. 38, Autumn Adventure, Romance on the Rails"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert found
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event'] + trips
LDS = json.dumps(ld, ensure_ascii=False)
LDS = LDS.replace('8 miles from Horseshoe Curve', 'about 7 miles from Horseshoe Curve')
assert '"Event"' not in LDS
LD = '<script type="application/ld+json">' + LDS.replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
FONT = between(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
CSS = between(AM, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
JS = between(AM, '<script id="amx-js">', '</script>')
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={' + ','.join(f'"{v}":"{H.unescape(l)}"' for v, l, c in opts) + '}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Everett Railroad: Santa Express departures, First Class tables and steam trips from Hollidaysburg"'),
             ('"arkansas-missouri"', '"everett-railroad"'), ('"amx-1"', '"amx-everett-1"'), ('"ar-springdale"', '"pa-hollidaysburg"'),
             ('"Arkansas & Missouri Railroad"', '"Everett Railroad"'), ('"Springdale"', '"Hollidaysburg"'), ('"Arkansas"', '"Pennsylvania"'),
             ('"Pick at least one trip."', '"Choose at least one trip."'),
             ('"The trips, cars and fares for the A&M train: "', '"Santa Express departures and the steam trips out of Hollidaysburg: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-everett">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img,.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-depots h3{margin-top:0}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph+.amx-ph{margin-top:14px}
.rtt-post.rtt-post.amx-page .evx-board>li>span{display:flex;flex-wrap:wrap;gap:8px}
.rtt-post.rtt-post.amx-page .evx-board .amx-chip,.rtt-post.rtt-post.amx-page .evx-leg .amx-chip{display:inline-flex;align-items:baseline;gap:5px;margin:0}
.rtt-post.rtt-post.amx-page a.amx-chip.evx-open,.rtt-post.rtt-post.amx-page span.amx-chip.evx-open{background:var(--pine,#1f3326);color:#fff!important;border-color:var(--pine,#1f3326);font-weight:700;text-decoration:none}
.rtt-post.rtt-post.amx-page a.amx-chip.evx-open:hover{background:#8c1005;border-color:#8c1005}
.rtt-post.rtt-post.amx-page .amx-chip.evx-open small{color:#fff!important;font-weight:400;font-size:12px;opacity:.85}
.rtt-post.rtt-post.amx-page .evx-s{display:inline-flex;align-items:center;padding:6px 11px;border-radius:999px;font-size:14px;line-height:1.2;border:1px dashed rgba(35,28,25,.3);color:rgba(35,28,25,.6)}
.rtt-post.rtt-post.amx-page .evx-chk{border-style:solid;border-color:var(--brass,#b8862a);color:#6b4d12;background:#fbf3e2}
.rtt-post.rtt-post.amx-page .evx-leg{font-size:14px;line-height:2.1}
.rtt-post.rtt-post.amx-page .evx-key{font-size:14px;line-height:1.9;margin:4px 0 18px}
.rtt-post.rtt-post.amx-page .evx-k{display:inline-block;width:22px;height:6px;border-radius:3px;margin:0 6px 2px 0;vertical-align:middle}
.rtt-post.rtt-post.amx-page .evx-k+.evx-k,.rtt-post.rtt-post.amx-page .evx-key .evx-k2,.rtt-post.rtt-post.amx-page .evx-key .evx-k3{margin-left:12px}
.evx-k1{background:#8c1005}.evx-k2{background:#1f3326}.evx-k3{background:#b8862a}
.rtt-post.rtt-post.amx-page .evx-line{max-width:640px}
.rtt-post.rtt-post.amx-page #before .amx-depots{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-pennsylvania"><span aria-hidden="true">&larr;</span> All train museums in Pennsylvania</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
# every FareHarbor link carries the commission tags
for m in re.finditer(r'<a [^>]*href="(https://fareharbor\.com[^"]*)"[^>]*>', NEW):
    tag = m.group(0)
    assert 'asn=fhdn' in m.group(1) and 'target="_blank"' in tag and 'noopener sponsored' in tag and 'data-ke-skip' in tag and 'data-no-rbo' in tag, tag[:160]
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), len(FAQ), NEW.count('asn=fhdn'), (nT, nO, nS))
