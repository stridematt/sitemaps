# River Fox Train (West Sacramento CA): Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book (and its script), Bring Rally along, Amazon
# cards and the generic coloring pages box are dropped. Kept: crumb, meta, badges, highlights, glance, contact,
# passport row, don't miss, only here, nearby, more for train families, claim box, sources, cross-links, every fact.
import json, re, glob, datetime, html as H
SLUG = 'river-fox-train-west-sacramento-california'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open(W + 'am_repair.html').read()

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
SITE = 'https://www.riverfoxtrain.com/'
TAG = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FHB = 'https://fareharbor.com/embeds/book/sacramentorivertrain/items/'
def fh(path, label, cls='amx-btn', key=''):
    sep = '&amp;' if '?' in path else '?'
    return (f'<a class="{cls}" href="{FHB}{path}{sep}full-items=yes&amp;flow=no&amp;{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
I = {'xmas': 134604, 'nye': 677649, 'bike': 233202, 'sunrise': 709462, 'pbike': 759381, 'yolo': 504517, 'wine': 396172, 'boba': 375196,
     'tea': 614467, 'mystery': 123640, 'brunch': 732303, 'family': 573283, 'beer': 123634, 'pumpkin': 164393, 'lunar': 692785,
     'valentine': 130633, 'easter': 702572, 'spring': 598963, 'mom': 128647, 'groups': 648966, 'gift': 135483}
FS = 'https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:1200/'
P_SANTA3 = FS + '5ulGFryLQNCXl633AZIo'
P_HUG = FS + 'W0XMLj5jR26PYsbh9UFQ'
P_NIGHT = FS + 'oqHRsgqoTvmDQwuhILMz'
P_ELF = FS + 'Dqs9bI8WSJibWg0qN1xL'
P_PATIO = FS + '0USHrBm1QfeAIVmcOfkt'
P_BIKES = FS + 'bOlb43NKSnGxxu50BMCg'
def photo(src, alt, cap, credit='River Fox Train', w=1200, h=800):
    return (f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
XP = '/christmas-train-rides/california/magical-christmas-train-west-sacramento'

# ---------- FareHarbor calendar for the Christmas train, read December 8, 2026 ----------
SL = {}
for x in json.load(open(W + 'cal-134604-202612.json'))['calendar']['weeks']:
    for day in x['days']:
        for a in day['availabilities']:
            st = 'open' if a['is_bookable'] else ('wait' if a.get('is_waitlist') else ('call' if a.get('status') == 'call' else 'closed'))
            if a.get('is_sold_out'): st = 'closed'
            SL[(a['start_at'][:10], a['start_at'][11:16])] = (a['pk'], st)
SCHED = json.load(open('/home/claude/sitemaps/tools/trains/trains.json'))
SCHED = [r for r in (SCHED if isinstance(SCHED, list) else SCHED.get('rides') or SCHED.get('trains')) if r.get('id') == 'ca-wsac'][0]['sched']
def dlabel(d):
    t = datetime.date.fromisoformat(d); return t.strftime('%a, %b ') + str(t.day)
def tlabel(t):
    h, m = int(t[:2]), t[3:]
    if (h, m) == (12, '00'): return 'noon'
    return f'{h % 12 or 12}' + ('' if m == '00' else ':' + m) + (' am' if h < 12 else ' pm')
DATES = ['2026-12-%02d' % d for d in range(9, 25)]
rows, n_open, n_wait, n_gone, n_call = [], 0, 0, 0, 0
for d in DATES:
    times = sorted(set(SCHED.get(d, [])) | {t for (dd, t) in SL if dd == d})
    cells = []
    for t in times:
        pk, st = SL.get((d, t), (None, 'gone'))
        if st == 'open':
            n_open += 1; cells.append(fh(f'{I["xmas"]}/availability/{pk}/book/', tlabel(t), 'amx-chip rfx-open', f'xmas-{d[5:]}-{t[:2]}'))
        elif st == 'wait':
            n_wait += 1; cells.append(fh(f'{I["xmas"]}/availability/{pk}/book/', tlabel(t) + ' waitlist', 'amx-chip rfx-wait', f'xmaswait-{d[5:]}-{t[:2]}'))
        elif st == 'call':
            n_call += 1; cells.append(f'<a class="amx-chip rfx-call" href="tel:+18008661690">{tlabel(t)} by phone</a>')
        else:
            n_gone += 1; cells.append(f'<span class="rfx-s"><s>{tlabel(t)}</s><span class="rtt-sr"> not on the booking calendar</span></span>')
    rows.append(f'<li><b>{dlabel(d)}</b><span>{"".join(cells)}</span></li>')
board = '<ul class="amx-cal rfx-board" role="list">' + ''.join(rows) + '</ul>'
LEG = ('<p class="rfx-leg"><span class="amx-chip rfx-open">time</span> taking bookings, opens that train &middot; '
       '<span class="amx-chip rfx-wait">time waitlist</span> full, join the waitlist &middot; <span class="amx-chip rfx-call">time by phone</span> online booking closed, call (800) 866-1690 &middot; <span class="rfx-s"><s>time</s></span> not on the calendar</p>')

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
assert contact.count('<div') == contact.count('</div>')
n0 = len(badges)
badges = re.sub(r'(<span class="rtt-mu-tag rtt-mp-status">)[^<]*(</span>)', r'\1Santa train every day to Christmas Eve 2026; Railbikes and the Yolo Explorer back in January\2', badges)
assert 'Christmas Eve' in badges, badges
dm = dm.replace('Magical Christmas Train', 'Christmas Train with Santa').replace('1.5 to 2 hours', 'about 2 hours')
def gset(label, text):
    global glance
    new, n = re.subn(r'(<dt>' + label + r'</dt><dd>)[\s\S]*?(</dd>)', lambda m: m.group(1) + text + m.group(2), glance)
    assert n == 1, label; glance = new
gset('Hours', 'Trains and Railbikes run on the dates on the booking calendar; Elkhorn Station park open daily 9 am to 5 pm, special events 7:30 to 10 pm')
gset('Admission', 'The park is free to enter. Christmas Train adults 13 and up $89.95, children 3 to 12 $30, VIP $129, before fees; year-round family trips from about $78')
gset('Train rides', 'Round trips over 10 miles of track through Yolo County, 1 to 3 hours depending on the trip; guided Railbike rides of 1 to 1.5 hours')
gset('Seasonal events', 'Christmas Train with Santa, Great Gatsby New Year&rsquo;s Eve Express, Lunar New Year Celebration, Valentine&rsquo;s Day Express, Easter Brunch Train, Springliner, Mother&rsquo;s Day, Memorial Day, Father&rsquo;s Day and Fourth of July trains, Pumpkin Patch Express, Beer Train')
gset('Plan for', 'About 2 hours for a Christmas ride with check-in and Santa&rsquo;s Village; 2.5 to 3 hours for a year-round family trip and the park')
gset('Accessibility', 'The historic cars are not wheelchair accessible (narrow corridors, steps, uneven platforms). Call (800) 866-1690 to arrange an accessibility tour or ask about accommodations')
for g in ('magical', 'Magical'): assert g not in glance + dm + hl + only, g
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 15 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The River Fox Train, the excursion line many Sacramento families still call the Sacramento RiverTrain, runs out of a riverside station at 18095 County Road 117 in West Sacramento onto a branch the Northern Electric company built in 1911. '
        'Through December 24, 2026, its one-hour Christmas Train leaves up to five times a day with elves, cocoa, a snowball fight and Santa in every car; in January the Railbikes, tea trains and the Yolo Explorer take over.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
def trip(n, unit, title, when, body, btns, xm=False, fare=''):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p>' + (f'<p class="amx-trip__fare">{fare}</p>' if fare else '') + f'<div class="amx-trip__act">{btns}</div></div></li>')
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="rfx-xmas-h"><h2 id="rfx-xmas-h">Santa rides the Yolo branch every day to Christmas Eve</h2>
<p>December on County Road 117 belongs to one train. Each car is decorated with its own Christmas theme, elves lead carols and reindeer games, and the train rolls an hour out into the Yolo County fields and back while Santa works his way down the aisle. There is no separate Santa stop to plan around: he comes to you. River Fox sells every seat on its FareHarbor calendar, and all times below are Pacific.</p>
<ol class="amx-list" role="list">
{trip(16, 'days left', 'River Fox Christmas Train', 'Daily November 28 to December 24, 2026; departures at 10 am, noon, 2, 4 and 6 pm (last train 4 pm on Christmas Eve); about 1 hour round trip; boards at 18095 County Road 117',
  'Every child gets paper for a letter to Santa and a Christmas page to color, every guest gets a cup of hot chocolate and a cookie, and somewhere along the line the elves start a snowball fight. Santa visits each car. The railroad is honest that each hello may be short, because he has a whole train of families to see, but everyone gets a turn. Pajamas are encouraged for photos. FareHarbor&rsquo;s booking notes say Christmas seating is indoors and pre-assigned; if you want to sit with friends on another booking, say so in the additional notes box when you book.',
  fh(f'{I["xmas"]}/calendar/2026/12/', 'Book Christmas Train seats', 'amx-btn amx-btn--go', 'xmas') + f'<a class="amx-btn" href="{XP}">Our West Sacramento Santa train guide</a>', True,
  'Standard ticket, ages 13 and up: $89.95. Child ticket, ages 3 to 12: $30 (an adult ticket has to be in the booking first). Lap infants: no charge. VIP adult $129 and VIP child $30. FareHarbor&rsquo;s checkout totals with fees came to $100.35, $31.80 and $141.74. A family of two adults and two children pays $239.90 before fees, about $264 after.')}
{trip(1, 'night', 'Great Gatsby New Year&rsquo;s Eve Express', 'Thursday, December 31, 2026; boarding for a 10 pm start; about 3 hours; adults 21 and up only',
  'For the grown-ups once the stockings are put away. The train stays parked at the station for the first hour, rolls out at 11 pm, and the bar stays open the whole way. Expect a casino car for games, and dress in roaring twenties style if you like: pearls, sequins, feathers, suspenders and fedoras. No dogs on this one.',
  fh(f'{I["nye"]}/calendar/2026/12/', 'New Year&rsquo;s Eve seats', 'amx-btn', 'nye'), True,
  'From $164 a person on the railroad&rsquo;s trains page, checked December 8, 2026.')}
</ol>
<div class="amx-depots"><div>{photo(P_HUG, "Santa Claus in a red suit and white fur sits in a booth of a garland-trimmed coach and hugs a smiling small child in a red top while a parent takes a phone photo", "Santa&rsquo;s visit, booth by booth.")}</div>
<div><h3>Standard or VIP, and who rides free</h3><p>The standard ticket already covers the ride, the elves, the letter and coloring page, cocoa, a cookie and Santa. VIP adds front-of-line boarding, a gourmet cookie, a commemorative snow globe, a DIY train ornament and hot apple cider or hot chocolate in a souvenir mug. A VIP child ticket costs the same $30 as a standard child ticket, but needs a VIP adult in the booking. Babies ride on a lap at no charge; book a standard ticket if you want your infant to have a seat of its own. Dogs stay home for the Christmas train.</p>
<h3>Santa&rsquo;s Village at Elkhorn Station</h3><p>Before or after the ride, walk through Santa&rsquo;s Village at the station: snow-dusted streets, twinkling lights, themed displays and photo spots. The gift shop is open and snacks and drinks are for sale. The village does not need a train ticket, which makes it a cheap first look for a toddler you are not sure about.</p>
<p>River Fox passes do not help much this month: the railroad lists December 12 to 24 as blackout dates for Christmas Train redemptions.</p></div></div>
<h3 class="amx-h3" id="xmas-board">Departures still taking bookings</h3>
<p>This is every Christmas Train departure from December 9 to Christmas Eve as River Fox&rsquo;s FareHarbor calendar showed it on the evening of December 8, 2026. {n_open} departures were open online, {n_wait} were full with a waitlist running, {n_call} could only be booked by phone, and {n_gone} scheduled {"time" if n_gone == 1 else "times"} no longer showed at all. The Saturday 4 and 6 pm trains on December 12 and 19 were the first to fill; weekday and Sunday trains after December 12 were wide open.</p>
{LEG}
{board}
<p class="amx-note">Dates, times, inclusions and rules from riverfoxtrain.com&rsquo;s Christmas train page, FAQ and 2026 press release; fares and seat status from the FareHarbor booking calendar, all read December 8, 2026. FareHarbor links on this page earn Rally Takes the Train a small commission at no cost to you.</p>
{photo(P_NIGHT, "At night a family of four in matching red pajamas stands on the gravel beside the River Fox train, its cars edged in green and red Christmas lights", "Pajama night at the station.")}
</section>
'''

# ---------- 2. History ----------
SK = '''<figure class="amx-prof rfx-line" aria-labelledby="rfx-line-c"><svg viewBox="0 0 440 190" role="img" aria-labelledby="rfx-line-t rfx-line-d"><title id="rfx-line-t">The River Fox line today</title><desc id="rfx-line-d">A sketch of the old Northern Electric Woodland branch. The station sits by the Sacramento River near Elkhorn. Excursions run west from it over about 10 miles of track through Yolo County farmland toward Woodland and come back. To the south the branch once continued into West Sacramento, but that end was cut in 2020 when the weir it crossed was widened, so the line no longer connects to the rest of the railroad network.</desc>
<path d="M20 96 H300" stroke="#231c19" stroke-width="4" fill="none"/>
<path d="M300 96 C 340 96 356 118 372 138" stroke="#231c19" stroke-width="4" fill="none"/>
<path d="M372 138 L 400 168" stroke="#231c19" stroke-width="3" stroke-dasharray="5 6" fill="none"/>
<path d="M392 146 l14 -8 M398 156 l14 -8" stroke="#8c1005" stroke-width="3"/>
<path d="M300 20 C 296 60 318 120 312 180" stroke="#7aa3b8" stroke-width="10" fill="none" opacity=".55"/>
<g class="amx-svg-dot"><circle cx="300" cy="96" r="7"/><circle cx="20" cy="96" r="5"/></g>
<g class="amx-svg-l"><text x="300" y="80" text-anchor="middle">Station</text><text x="20" y="120" text-anchor="start">toward Woodland</text><text x="326" y="34" text-anchor="start">Sacramento River</text><text x="430" y="186" text-anchor="end">cut 2020</text></g>
<g class="amx-svg-trip"><path d="M40 60H296" stroke="#8c1005" stroke-width="6"/><text x="44" y="52">About 10 miles of farmland and back</text></g></svg>
<figcaption id="rfx-line-c">A sketch, not to scale. Every train leaves the river station, runs west through the fields and returns the same way.</figcaption></figure>'''
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="rfx-story-h"><h2 id="rfx-story-h">Built for electric cars, cut off by a weir</h2>
<p>The track under the River Fox was laid in 1911 by the Northern Electric company, a builder of electric interurban lines, as a 14-mile route carrying passengers around the Sacramento area and toward Woodland. Northern Electric later became the north end of the Sacramento Northern Railway, the big interurban that once reached Chico and the East Bay. Electric passenger service on this branch ended in 1941. The rails stayed busy anyway: diesel freight trains used the line to tie the farms of the Sacramento Valley to markets across California.</p>
<p>In August 2003 the Sierra Railroad and the Yolo Shortline Railroad merged into the Sierra Northern Railway. The combined company kept the freight going and brought passengers back with excursions called the Sacramento River Train, the name half of Sacramento still types into search as the Sacramento RiverTrain. That December the same group bought the Skunk Train&rsquo;s line on the Mendocino Coast, which dates to 1885, and set up Mendocino Railway to run it. Today the River Fox calls itself the Skunk Train&rsquo;s sister and operates under Mendocino Railway.</p>
{SK}
<p>Then came 2020. Freight service on the Woodland branch ended when the weir the line crossed in West Sacramento was widened, and that piece of track was abandoned. The branch was left cut off from the rest of the rail network, a railroad with no way out. It survived on people instead of boxcars: excursion trains and Railbikes now keep the remaining miles in use. Round trips cover a 10-mile stretch through rural Yolo County, past ivy-covered woods, wide farm acreage, sunflower fields in season and stretches of riverfront, and one travel guide describes the run as heading toward the outskirts of Woodland before it turns back.</p>
<h3 class="amx-h3">How a freight spur became a party train</h3>
<p>The railroad kept adding reasons to ride: family trips, a train for nearly every holiday, wine, beer, boba and afternoon tea trains, a murder mystery dinner, and the electric-assist Railbikes, which let riders pedal the 1911 line themselves. In November 2026 River Fox rolled out an America 250 locomotive, wrapped with the flag, official America 250 branding and the Sacramento skyline and Tower Bridge, to mark the country&rsquo;s 250th and the 200th anniversary of American railroading in 2027. The railroad says it will pull the Christmas Train and other trips through 2027.</p>
<p>The station itself became a destination. Elkhorn Station, beside the Sacramento River, is a free family park with lawn games including mini golf, bocce, cornhole and horseshoes, a grill, a beer and wine garden and open grass with river views. River Fox says its team built it because the Woodland and West Sacramento area needed a gathering place. It opens daily from 9 am to 5 pm, with special events from 7:30 to 10 pm.</p>
{photo(P_ELF, "An elf in a green and red costume and red hat smiles in the aisle of a coach hung with garlands, between tables of families with children", "An elf working the aisle.")}
</section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at River Fox Train">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="rfx-ways-h"><h2 id="rfx-ways-h">After Christmas Eve: Railbikes, tea and the Yolo Explorer</h2>'
 '<p>December is all Christmas here; the booking calendar showed no Railbike, Yolo Explorer or tea trains in the month. From January 1 the regular rides return. Every train is a round trip from the same station, and the cars are a mix: four indoor cars with climate control and restrooms, and four open-air patio cars with flaps and heaters for cool months.</p><ol class="amx-list" role="list">'
 + trip(2, 'hours', 'Yolo Explorer', 'Fridays, Saturdays and some Sundays in January 2027 at 2 pm (January 2, 3, 9, 10, 17, 23, 24, 30 and 31)',
        'The everyday family ride through the fields and farms. Copper Fox tickets mean open seating in the indoor or outdoor cars, first come, first served, with concessions for snacks and drinks. Golden Fox is the VIP version with assigned seats in the indoor climate-controlled cars. This is the dog-friendly train: dogs ride in the outdoor cars with a Copper Fox ticket plus a Pet Ticket.',
        fh(f'{I["yolo"]}/calendar/2027/01/', 'Yolo Explorer dates', 'amx-btn amx-btn--go', 'yolo'), fare='From $95.05 a person on riverfoxtrain.com.')
 + trip(1, 'hour', 'Railbikes through the Countryside', 'Daily in January 2027; weekday rides at 9:30 and 11:30 am, 1, 2:30 and 4:30 pm, Friday and Saturday rides from 8 am',
        'A guide leads a small group of two-seat pedal cars along the river and through farms and orchards, with plenty of space between bikes. Each bike has an optional motor assist for grades or a breather, but it is still a moderate to strenuous ride. Drivers must be 16, seated riders at least 3, and children under 3 ride in a front-facing carrier. No dogs, closed-toe shoes required. Check in 30 minutes early inside the rail car gift shop up the wooden stairs; the safety briefing starts 15 minutes before departure and late riders are moved to a later ride if there is room. A Sunrise ride and, in fall, a 1.5-hour Railbike trip to the pumpkin patch are sold separately.',
        fh(f'{I["bike"]}/calendar/2027/01/', 'Railbike dates', 'amx-btn', 'bike') + fh(f'{I["sunrise"]}/', 'Sunrise Railbikes', 'amx-btn', 'sunrise'), fare='Priced per bike, and one bike holds two people.')
 + trip(2, 'hours', 'Family Fun Day Train Ride', 'Weekends; 2027 dates not yet posted',
        'A relaxed two-hour countryside run with board games in every car, the On-Board Cafe and bars open, and free roaming between the indoor and patio cars. Bring a picnic for the park, since outside food is not allowed on the train itself, and stop at the gift shop for a bag of Pay Dirt to try gem mining. One child rides free with each full-price adult ticket; extra children 3 to 12 need a child ticket.',
        '<button type="button" class="amx-btn" data-amx-alert="family">Email me when dates post</button>', fare='From $78.14 a person on riverfoxtrain.com.')
 + trip('1.5', 'hours', 'Afternoon Tea and Boba Tea trains', 'Afternoon Tea at 2 pm on the Yolo Explorer dates in January; Boba Tea Train Saturday, January 16, 12:45 pm',
        'Two gentler food trains that work with children. The tea train serves an afternoon tea on board; the boba train is the one older kids ask about. Both list all ages.',
        fh(f'{I["tea"]}/calendar/2027/01/', 'Afternoon Tea dates', 'amx-btn', 'tea') + fh(f'{I["boba"]}/calendar/2027/01/', 'Boba Tea Train', 'amx-btn', 'boba'), fare='Afternoon Tea from $105.65, Boba Tea Train from $78.14.')
 + '</ol><div class="amx-trip__act">' + fh('calendar/', 'Every date on the River Fox calendar', 'amx-btn amx-btn--go', 'all') + ext(SITE + 'trains/', 'All trips on riverfoxtrain.com', 'amx-btn') + '</div>'
 + photo(P_BIKES, 'A line of two-seat Railbikes with riders waving their arms rolls along a gravel railbed beside a calm river lined with green trees', 'Railbikes along the river.')
 + '<p class="amx-note">Trip details from riverfoxtrain.com&rsquo;s trip pages and FAQ; dates and times from the FareHarbor calendar, read December 8, 2026. Schedules and prices can change without notice.</p></section>\n')

frows = [('Christmas Train', '$89.95', '13+', '1', 'Child 3 to 12 $30, VIP $129, lap infants free'),
         ('Yolo Explorer', '$95.05', 'All', '2', 'Golden Fox VIP costs more; Pet Ticket for dogs'),
         ('Family Fun Day', '$78.14', 'All', '2', 'One child rides free with each full-price adult'),
         ('Boba Tea Train', '$78.14', 'All', '1.5', 'January 16'),
         ('Afternoon Tea', '$105.65', 'All', '1.5', 'Fridays and weekends in January'),
         ('Pumpkin Patch Express', '$109.94', 'All', '1.5', 'October, cider and donuts at the patch'),
         ('Old Vine Express', '$163.95', '21+', '2', 'Wine train'),
         ('New Year&rsquo;s Eve Express', '$164', '21+', '3', 'December 31')]
fares = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="rfx-cars-h"><h2 id="rfx-cars-h">Copper Fox, Golden Fox and what each costs</h2>'
 '<p>River Fox prices each trip separately, and the cheapest family rides cost about the same as one Christmas adult ticket. Child pricing varies: the Christmas Train has a $30 child ticket for ages 3 to 12, Family Fun Day lets one child ride free per adult, and most other trips list one &ldquo;from&rdquo; price per person. Adult-only trips are marked 21+.</p>'
 + '<div class="amx-tbl"><table><caption class="rtt-sr">River Fox Train fares, checked December 8, 2026</caption><thead><tr><th scope="col">Trip</th><th scope="col">From</th><th scope="col">Ages</th><th scope="col">Hours</th><th scope="col">Notes</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>' for a, b, c, d, e in frows) + '</tbody></table></div>'
 + '<p>Groups of 20 or more on one reservation get a discount, and you can reserve a private car or the whole train: indoor lounge, club-style and dining cars year-round, plus the open-air patio bar cars, with catering. The group team answers the contact form within one business day. Fixed-use and annual passes are valid for a year from purchase, and gift cards work on every train and Railbike trip. Afterpay is offered at checkout.</p>'
 + '<div class="amx-trip__act">' + fh(f'{I["groups"]}/', 'Group and private car requests', 'amx-btn', 'groups') + fh(f'{I["gift"]}/', 'Gift card', 'amx-btn', 'gift') + ext(SITE + 'passes/', 'Passes', 'amx-btn') + '</div>'
 + photo(P_PATIO, 'Families stand at the rail of an open-air patio car with a striped canopy and red, white and blue bunting, smiling at the camera on a summer day', 'An open-air patio car in summer.')
 + '<p class="amx-note">Prices from riverfoxtrain.com&rsquo;s trains page and the FareHarbor checkout, read December 8, 2026. Fees are added at checkout; prices can change without notice.</p></section>\n')

ycal = [('January', 'Railbikes daily; Yolo Explorer and Afternoon Tea on Fridays and weekends at 2 pm; Old Vine Express wine trains; Boba Tea Train January 16'),
        ('February', 'Lunar New Year Celebration, The Celestial Journey, Saturday, February 6 at 2 pm; Valentine&rsquo;s Day Express (21+) February 13 at 5 pm and February 14 at 2 pm; murder mystery dinner February 6'),
        ('March and April', 'Easter Brunch Train with an egg hunt and the Easter Bunny, Sunday, March 28 at 2 pm; Springliner weekends in April at 9:30 am, with lawn games at the park; Brunch Train from April 17'),
        ('May and June', 'Mother&rsquo;s Day Blossom and Brunch May 9 at 10 am and 2 pm; Beer Train Saturday evenings from May 8; Memorial Day Weekend Train; The Heritage Line Father&rsquo;s Day train'),
        ('Summer', 'Fourth of July Semicentennial Express; movie nights under the stars at Elkhorn Station from May 2027'),
        ('Fall and December', 'Pumpkin Patch Express all October to Dave&rsquo;s Pumpkin Patch for cider and donuts, Railbikes to the pumpkin patch, then the Christmas Train from late November')]
opts = [('christmas-2027', 'Christmas Train 2027', True), ('pumpkin', 'Pumpkin Patch Express', False), ('family', 'Family Fun Day dates', False),
        ('easter', 'Easter Brunch Train', False), ('springliner', 'Springliner', False), ('railbikes-pumpkin', 'Railbikes to the pumpkin patch', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="rfx-year-h"><h2 id="rfx-year-h">The River Fox calendar for 2027 and seat alerts</h2>
<p>Almost every month has its own themed train, and the holiday ones sell out first. This is the 2027 calendar as the FareHarbor booking pages showed it on December 8, 2026; some trips are still waiting for dates.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="rfx-alert-h"><h3 id="rfx-alert-h">Hear when River Fox opens these dates</h3><p>Tick the trips you are waiting for and we will send one note when each goes on sale.</p>
<fieldset><legend class="rtt-sr">Trips to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me a note</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Rally Takes the Train sends these; we are a family train guide and are not part of River Fox Train or Mendocino Railway. One email per trip you tick, each with a way to unsubscribe.</p><p class="amx-alert__ok" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="rfx-kids-h"><h2 id="rfx-kids-h">Choosing a River Fox trip by age</h2>
<ul class="amx-age" role="list"><li><b>Babies and under 3</b><span>Ride on a lap free on the Christmas Train. A 10 am departure fits between naps; Railbikes need a front-facing carrier at this age.</span></li>
<li><b>3 to 5</b><span>The Christmas Train is built for them: one hour, cocoa, a cookie, a letter to write and Santa coming to the seat. In spring the Springliner and Easter Brunch Train add lawn games and an egg hunt.</span></li>
<li><b>6 to 10</b><span>The Pumpkin Patch Express in October, a Family Fun Day with board games and gem mining, or a Railbike ride with a parent driving.</span></li>
<li><b>Teens</b><span>Drive their own Railbike at 16, try the Boba Tea Train, or come back for the Lunar New Year Celebration.</span></li></ul>
<p>Children must ride with a parent, guardian or responsible adult, and the Valentine&rsquo;s Day Express, New Year&rsquo;s Eve Express, Old Vine Express, Beer Train and murder mystery trains are 21 and over. On regular trips the indoor cars have heat, air conditioning and restrooms, which matters more with small children than the scenery does. Bring layers if you plan to sit in a patio car, and dark clothes for the open-air cars, where soot can mark good fabric. Spotting game for the ride: count the sunflower fields, then watch for the river when the train swings back toward the station.</p>
{photo(P_SANTA3, "Three small children in red sit at a table in a decorated coach with Santa Claus leaning in beside them and elves behind", "Front-row seats for Santa.")}</section>
'''
MAP = 'https://www.google.com/maps/dir/?api=1&amp;destination=18095+County+Road+117,+West+Sacramento,+CA+95691'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="rfx-before-h"><h2 id="rfx-before-h">Off Exit 531 and onto the gravel</h2>
<p>The station is not in downtown West Sacramento. It is out in the farmland north of town by the Sacramento River, at 18095 County Road 117, West Sacramento, CA 95691, reached from Interstate 5 at Exit 531. Visitor guides put it about 15 minutes from downtown Sacramento. Parking is free and plentiful; keep valuables out of sight. {ext(MAP, "Directions")}</p>
<ul class="amx-dos" role="list"><li><b>Arrive 30 minutes early.</b> Check-in happens on the train once boarding starts; VIP and indoor-car guests are walked to their car. The train leaves on time and missed trips are not refunded.</li>
<li><b>No paper tickets.</b> River Fox is ticket-free; your reservation is on the list.</li>
<li><b>Cards only.</b> Visa, MasterCard and Discover; no cash and no ATM on site, though cash tips are welcome.</li>
<li><b>Shoes.</b> The station has unpaved, gravel areas and moving rail cars; flats or chunky heels.</li>
<li><b>Food and drink.</b> No outside food or drink on the train and no outside alcohol anywhere. Drinks on board need a valid photo ID for anyone 21 and up.</li>
<li><b>No smoking or vaping</b> on the train or at the boarding station.</li>
<li><b>Refunds.</b> Tickets are non-refundable, but you can reschedule or take a voucher up to 72 hours before your trip. Trip Protection adds cancellation for any reason. If conditions are unsafe the railroad cancels and refunds.</li>
<li><b>Accessibility.</b> The historic cars are not wheelchair accessible. Call (800) 866-1690 to arrange an accessibility tour, or use the contact form to ask for seating or food allergy accommodations on your booking.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Hours, prices and policies as River Fox Train posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}
<p class="amx-note">Directions, parking and policies from River Fox&rsquo;s FAQ, Train Info, Accessibility and Christmas Train pages and its FareHarbor booking notes, read December 8, 2026.</p></section>
'''
support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="rfx-people-h"><h2 id="rfx-people-h">Who runs the River Fox</h2>
<p>Mendocino Railway, the company behind the Skunk Train on the coast, operates the River Fox, and the line also keeps freight-railroad status. The railroad describes itself as a family-owned business and says it is not affiliated with the California State Railroad Museum in Old Sacramento, which some visitors assume. Riding, booking a group trip or private car and buying gift cards keep the trains rolling on the 1911 route, and the railroad points donation requests to its Groups page.</p>
<div class="amx-trip__act">{ext(SITE + "groups/", "Groups", "amx-btn")}{ext(SITE + "gift-certificates/", "Gift certificates", "amx-btn")}{ext(SITE + "careers/", "Careers", "amx-btn")}{ext(SITE + "contact-us/", "Contact", "amx-btn")}</div></section>
'''
share = f'''<aside class="amx amx-share" aria-labelledby="rfx-share-h" data-ke-skip><img src="{P_NIGHT}" alt="" width="1200" height="800" loading="lazy" decoding="async"><div><h2 id="rfx-share-h">Sending River Fox plans to the rest of the family?</h2><p>Share the Christmas departure board, the fares and the drive out past Exit 531.</p><div class="amx-share__b"><button type="button" class="amx-chip" data-amx-share="native">Share</button><button type="button" class="amx-chip" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(SITE + 'trains/magical-christmas-train/', 'Christmas train page'), (SITE + 'blog/river-fox-train-introduces-new-vip-experience-and-child-tickets-for-the-2026-magical-christmas-train/', '2026 Christmas train press release'),
        (SITE + 'train-info/', 'Train info and history'), (SITE + 'faq/', 'Frequently asked questions'), (SITE + 'trains/', 'All trips and fares'),
        (SITE + 'railbikes/countryside-railbike-rides/', 'Railbikes through the Countryside'), (SITE + 'trains/yolo-explorer/', 'Yolo Explorer'),
        (SITE + 'trains/new-years-eve-express/', 'New Year&rsquo;s Eve Express'), (SITE + 'elkhorn-station/', 'Elkhorn Station'), (SITE + 'accessibility/', 'Accessibility'),
        (SITE + 'groups/', 'Groups'), (SITE + 'passes/', 'Passes'),
        (SITE + 'blog/the-river-fox-train-debuts-commemorative-locomotive-honoring-americas-250th-and-200-years-of-american-railroading/', 'America 250 locomotive press release')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis)
       + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">River Fox Train: {t}{NT}</a></li>' for h, t in srcs)
       + f'<li><a href="{FHB}?full-items=yes&amp;flow=no&amp;{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>River Fox Train booking calendar on FareHarbor{NT}</a> (seat status, fares and booking notes)</li>'
       + f'<li><a href="https://en.wikipedia.org/wiki/Sierra_Northern_Railway" target="_blank" rel="noopener">Wikipedia: Sierra Northern Railway{NT}</a> (2003 merger, Mendocino Railway, 2020 end of freight on the Woodland branch)</li></ul>'
       + '<p>Dates, times, prices, policies and history come from River Fox Train&rsquo;s own website and FareHarbor booking pages, read December 8, 2026, with the company history checked against Wikipedia. Photos are the railroad&rsquo;s own, from its FareHarbor listing.</p></details>')

FAQ = [
 ("Is the Sacramento RiverTrain still running?", "Yes, under a new name. The excursions that began in 2003 as the Sacramento River Train now run as the River Fox Train, operated by Mendocino Railway. Trains still board at 18095 County Road 117 in West Sacramento and use the same Yolo County line beside the Sacramento River."),
 ("How do I buy Sacramento RiverTrain tickets?", "Online through River Fox Train&rsquo;s FareHarbor booking calendar, linked from riverfoxtrain.com and from the buttons on this page. Pick a trip, then a date, to see times and prices; Spanish speakers looking for boletos use the same booking pages. The phone line is (800) 866-1690."),
 ("How much does the River Fox Train cost?", "It depends on the trip. On December 8, 2026 the Christmas Train was $89.95 for ages 13 and up, $30 for ages 3 to 12 and $129 for VIP, before fees; family trips like the Boba Tea Train and Family Fun Day start at $78.14, the Yolo Explorer at $95.05 and the Pumpkin Patch Express at $109.94."),
 ("Does River Fox Train have a Christmas train?", "Yes. Its one-hour Christmas Train runs daily November 28 to December 24, 2026, at 10 am, noon, 2, 4 and 6 pm (last train 4 pm on Christmas Eve). Elves lead songs and letters to Santa, everyone gets hot chocolate and a cookie, there is a snowball fight, and Santa visits every car."),
 ("Is the River Fox Christmas train sold out?", f"Not all of it. On December 8, 2026 the booking calendar showed {n_open} departures between December 9 and 24 still taking bookings and {n_wait} full with a waitlist, mostly Saturday afternoons; {n_call} more could be booked by phone at (800) 866-1690. See the <a href=\"#xmas-board\">departure board</a> for each day."),
 ("What is included in the VIP Christmas ticket?", "Everything in the standard ticket plus front-of-line access, a gourmet cookie, a commemorative snow globe, a DIY train ornament and hot apple cider or hot chocolate in a souvenir mug. VIP adults are $129 and VIP children $30, before fees."),
 ("Where does the River Fox Train leave from?", "From the River Fox station at Elkhorn Station, 18095 County Road 117, West Sacramento, CA 95691, off Interstate 5 at Exit 531. It sits out by the Sacramento River north of town, about 15 minutes from downtown Sacramento. Parking is free."),
 ("What is the River Fox Train route?", "Round trips leave the riverside station and run along a 10-mile stretch of the 1911 Northern Electric line through rural Yolo County, past woods, farmland and sunflower fields, toward the outskirts of Woodland, then return. The southern end of the branch was cut in 2020, so trains never reach downtown West Sacramento."),
 ("How long is the River Fox Train ride?", "Most trips last 1 to 2 hours. The Christmas Train and Springliner run about an hour, the Boba Tea, Afternoon Tea and Brunch trains about 1.5 hours, the Yolo Explorer and Family Fun Day 2 hours, the murder mystery train 2.5 hours and the New Year&rsquo;s Eve Express 3 hours."),
 ("What is the River Fox Train schedule?", "Trips run on set dates rather than daily. In December the calendar is the Christmas Train only. In January 2027 Railbikes run daily, and the Yolo Explorer and Afternoon Tea leave at 2 pm on Fridays and weekends. Check the FareHarbor calendar for your date."),
 ("Is the River Fox Train good for toddlers?", "Yes, especially the Christmas Train, which is an hour long with lap seating free for babies. Most family trips list all ages, the indoor cars have restrooms and climate control, and the free park at the station gives small children room to run. Minors must ride with a responsible adult."),
 ("What are the River Fox Railbikes?", "Electric-assisted two-seat pedal cars that ride the rails on a guided hour along the river and through farms and orchards. Drivers must be 16, seated riders at least 3, and under-3s ride in a front-facing carrier. Arrive 30 minutes early for the safety briefing. Dogs are not allowed."),
 ("What is Elkhorn Station?", "The River Fox&rsquo;s free riverside park at the station, with mini golf, bocce, cornhole and horseshoes, a grill, a beer and wine garden and open lawn. It is open daily 9 am to 5 pm, with special events 7:30 to 10 pm, and in December it hosts Santa&rsquo;s Village, which needs no train ticket."),
 ("Can I bring my dog on the River Fox Train?", "Only on the Yolo Explorer, in the outdoor cars, with a Copper Fox ticket and a Pet Ticket. Dogs are not allowed on the Christmas Train, the New Year&rsquo;s Eve Express or the Railbikes. Call (800) 866-1690 about small service animals."),
 ("Can you drink alcohol on the River Fox Train?", "Yes, on trips that serve it, for guests 21 and older with valid photo ID. Outside alcohol is not allowed, and the Valentine&rsquo;s Day Express, New Year&rsquo;s Eve Express, Old Vine Express and Beer Train are 21 and over only. The crew can stop serving anyone who appears intoxicated."),
 ("Is the River Fox Train wheelchair accessible?", "No. The railroad says its historic cars have narrow corridors, steps and uneven platforms and are not wheelchair accessible. Call (800) 866-1690 to arrange an accessibility tour, or note seating and food allergy needs in the contact form with your booking."),
 ("Are River Fox Train tickets refundable?", "No, but you can reschedule or take a voucher up to 72 hours before your trip, and Trip Protection allows cancelling for any reason. Missed trains are not refunded. If conditions are dangerous for crew and guests, the railroad cancels and refunds."),
 ("Can I book a private car or group trip?", "Yes. Groups of 20 or more on one reservation get a discount, and you can reserve a private car or charter the whole train for parties, weddings and company events, with catering. Use the contact form on the Groups page; the team replies within one business day."),
 ("What is the history of the Sacramento RiverTrain line?", "Northern Electric built it in 1911 as a 14-mile passenger route. Electric service ended in 1941 and diesel freight took over. In 2003 the Sierra Railroad and Yolo Shortline merged, kept freight running and started the Sacramento River Train excursions. Freight ended in 2020 when the branch was cut at a West Sacramento weir."),
 ("Is the River Fox Train related to the Skunk Train?", "Yes. River Fox calls itself the sister train to the Skunk Train, which dates to 1885 on the Mendocino Coast, and both run under Mendocino Railway. River Fox is not affiliated with the California State Railroad Museum."),
 ("What do riders say about the River Fox Train?", "Its FareHarbor booking page showed a 4.1 star average from 1,555 Google reviews on December 8, 2026. The railroad&rsquo;s Facebook page has tens of thousands of followers, and the Daily Democrat has covered its year-round rides. Its Facebook, Instagram, TikTok and YouTube pages post photos from recent trips."),
 ("What train museums are near the River Fox Train?", "The California State Railroad Museum and the Central Pacific Railroad Passenger Station in Old Sacramento are each about 10 miles away. Sacramento Valley Live Steamers in Rancho Cordova is about 19 miles, the Southern Pacific Railroad History Center in Rocklin about 23, and the Folsom museums and Placerville &amp; Sacramento Valley Railroad about 25."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Sacramento RiverTrain and River Fox, <em>answered</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Christmas Train"), ("xmas-board", "Departures by day"), ("story", "The line&rsquo;s story"), ("trips", "January and beyond"),
    ("cars", "Fares"), ("year", "2027 calendar and alerts"), ("kids", "Trips by age"), ("before", "Getting there"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
def ofr(p, name, url, avail='InStock'):
    return {"@type": "Offer", "name": name, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + avail}
def tt(idk, name, desc, dur, offers, url):
    n = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families", "url": url, "duration": dur,
         "itinerary": {"@type": "Place", "name": "River Fox Train station, 18095 County Road 117, West Sacramento, CA 95691"}}
    if offers: n["offers"] = offers
    return n
FHU = lambda k: f'https://fareharbor.com/embeds/book/sacramentorivertrain/items/{I[k]}/'
trips = [
 tt('christmas-train', 'River Fox Christmas Train', 'A one-hour round trip through the Yolo County countryside in themed Christmas cars, with elves, letters to Santa, a coloring page, hot chocolate and a cookie, an onboard snowball fight and Santa visiting every car. Daily November 28 to December 24, 2026, at 10 am, noon, 2, 4 and 6 pm (last train 4 pm on December 24).', 'PT1H',
    [ofr(89.95, 'Standard ticket, ages 13+, before fees', FHU('xmas'), 'LimitedAvailability'), ofr(30, 'Child ticket, ages 3 to 12, before fees', FHU('xmas'), 'LimitedAvailability'),
     ofr(129, 'VIP adult ticket, before fees', FHU('xmas'), 'LimitedAvailability'), ofr(0, 'Infant on a lap', FHU('xmas'), 'LimitedAvailability')], SITE + 'trains/magical-christmas-train/'),
 tt('new-years-eve', "Great Gatsby New Year's Eve Express", 'A 21 and over New Year\'s Eve party train, December 31, 2026: one hour stationary from 10 pm, departing at 11 pm, about 3 hours in all, with a casino car and bar.', 'PT3H',
    [ofr(164, 'From, per person, 21+', FHU('nye'))], SITE + 'trains/new-years-eve-express/'),
 tt('yolo-explorer', 'Yolo Explorer', 'A two-hour family round trip through Yolo County farmland with indoor and open-air patio cars; Copper Fox open seating or Golden Fox VIP assigned indoor seating; dogs allowed in outdoor cars with a Pet Ticket.', 'PT2H',
    [ofr(95.05, 'From, per person', FHU('yolo'))], SITE + 'trains/yolo-explorer/'),
 tt('railbikes', 'Railbikes through the Countryside', 'A guided one-hour ride on electric-assisted two-seat Railbikes along the Sacramento River and through Yolo County farms and orchards. Drivers 16+, seated riders 3+.', 'PT1H', None, SITE + 'railbikes/countryside-railbike-rides/'),
 tt('family-fun-day', 'Family Fun Day Train Ride', 'A two-hour countryside train ride with board games, onboard cafe and bars; one child rides free with each full-price adult.', 'PT2H',
    [ofr(78.14, 'From, per person', FHU('family'))], SITE + 'trains/family-funday/')]
found = False
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        found = True
        n.pop('event', None)
        n['description'] = 'The River Fox Train, formerly the Sacramento RiverTrain, runs excursion trains, holiday trains and electric-assisted Railbikes over 10 miles of the 1911 Northern Electric Woodland branch from a station on the Sacramento River in West Sacramento, California, with the free Elkhorn Station park; operated by Mendocino Railway, sister to the Skunk Train.'
        n['telephone'] = '+1-800-866-1690'
        n['email'] = 'info@riverfoxtrain.com'
        n['priceRange'] = 'Park free; train trips from $78.14 per person'
        n['isAccessibleForFree'] = False
        n['geo'] = {"@type": "GeoCoordinates", "latitude": 38.67438, "longitude": -121.62921}
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "name": "Elkhorn Station park (train times vary by trip)", "dayOfWeek": ["https://schema.org/" + d for d in ("Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday")], "opens": "09:00", "closes": "17:00"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Christmas Train 2026", "Daily November 28 to December 24; 10:00, 12:00, 14:00, 16:00, 18:00 (last 16:00 on Dec 24); standard 13+ $89.95, child 3 to 12 $30, VIP $129, lap infants free, before fees"),
            ("New Year's Eve Express 2026", "December 31, 10 pm to about 1 am, 21+, from $164"),
            ("Yolo Explorer", "2 hours, from $95.05"),
            ("Family Fun Day", "2 hours, from $78.14, one child free per full-price adult"),
            ("Railbikes", "Guided 1 hour; drivers 16+, riders 3+; priced per two-seat bike"),
            ("Parking", "Free on site"),
            ("Payment", "Cards only (Visa, MasterCard, Discover); no cash, no ATM"),
            ("Wheelchair access", "Historic cars are not wheelchair accessible"),
            ("Pets", "Dogs only on the Yolo Explorer outdoor cars with a Pet Ticket"),
            ("Time zone", "Pacific")]]
        n['image'] = [P_SANTA3, P_NIGHT, P_BIKES, P_PATIO]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k"]}
    if 'BlogPosting' in ts or 'Article' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "River Fox Train, Sacramento RiverTrain, River Fox Christmas train, Christmas train Sacramento, River Fox Train tickets, River Fox Train cost, Railbikes Sacramento, Yolo Explorer, Elkhorn Station, West Sacramento train ride"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert found
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event'] + trips
LDS = json.dumps(ld, ensure_ascii=False)
assert '"Event"' not in LDS and 'agical' not in LDS.replace('magical-christmas-train', '')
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
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"River Fox Train: Christmas Train departures, Railbikes and fares in West Sacramento"'),
             ('"arkansas-missouri"', '"river-fox"'), ('"amx-1"', '"amx-riverfox-1"'), ('"ar-springdale"', '"ca-wsac"'),
             ('"Arkansas & Missouri Railroad"', '"River Fox Train"'), ('"Springdale"', '"West Sacramento"'), ('"Arkansas"', '"California"'),
             ('"Pick at least one trip."', '"Tick at least one trip."'),
             ('"The trips, cars and fares for the A&M train: "', '"River Fox Christmas Train departures and fares: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-rfx">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(28px,6vw,42px)}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img,.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-depots h3{margin-top:0}
.rtt-post.rtt-post.amx-page .rfx-board>li>span{display:flex;flex-wrap:wrap;gap:8px}
.rtt-post.rtt-post.amx-page .rfx-board .amx-chip,.rtt-post.rtt-post.amx-page .rfx-leg .amx-chip{display:inline-flex;margin:0}
.rtt-post.rtt-post.amx-page a.amx-chip.rfx-open,.rtt-post.rtt-post.amx-page span.amx-chip.rfx-open{background:var(--pine,#1f3326)!important;color:#fff!important;border-color:var(--pine,#1f3326)!important;font-weight:700}
.rtt-post.rtt-post.amx-page a.amx-chip.rfx-wait,.rtt-post.rtt-post.amx-page span.amx-chip.rfx-wait{background:#f3e3bd!important;color:#5a3d06!important;border-color:var(--brass,#b8862a)!important}
.rtt-post.rtt-post.amx-page a.amx-chip.rfx-call,.rtt-post.rtt-post.amx-page span.amx-chip.rfx-call{background:#fff!important;color:var(--red,#8c1005)!important;border-color:var(--red,#8c1005)!important}
.rtt-post.rtt-post.amx-page .rfx-s{display:inline-flex;align-items:center;padding:6px 11px;border-radius:999px;font-size:14px;line-height:1.2;border:1px dashed rgba(35,28,25,.3);color:rgba(35,28,25,.6)}
.rtt-post.rtt-post.amx-page .rfx-s s{text-decoration-thickness:1.5px}
.rtt-post.rtt-post.amx-page .rfx-leg{font-size:14px;line-height:2.1}
.rtt-post.rtt-post.amx-page .rfx-line svg{max-width:640px}
.rtt-post.rtt-post.amx-page .amx-tbl{position:relative}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + fares + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-california"><span aria-hidden="true">&larr;</span> All train museums in California</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
chk = re.sub(r'href="[^"]*"', '', NEW.replace(LD, ''))
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', 'barnesandnoble', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book', 'Bring Rally']:
    assert bad not in chk, (bad, chk[chk.index(bad) - 100: chk.index(bad) + 40])
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
assert ' - ' not in vis, vis[vis.index(' - ') - 80: vis.index(' - ') + 20]
for m in re.finditer(r'<a [^>]*fareharbor[^>]*>', NEW):
    a = m.group(0)
    assert 'asn=fhdn' in a and 'target="_blank"' in a and 'noopener sponsored' in a and 'data-ke-skip' in a and 'data-no-rbo' in a, a
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), len(FAQ), NEW.count('asn=fhdn'), (n_open, n_wait, n_call, n_gone))
