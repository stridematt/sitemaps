# Sky Railway, Santa Fe NM: Dec 8 2026 upgrade into the A&M (amx) design (RULE MINUS ONE, ZERO, ONE).
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon cards and the
# generic coloring box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, passport + share row,
# Don't miss, Only here, nearby, more for train families, claim box, sources, cross-links, every true fact.
import json, re, datetime, html as H
SLUG = 'sky-railway-santa-fe-new-mexico'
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
SITE = 'https://www.skyrailway.com/'
TAG = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FHB = 'https://fareharbor.com/embeds/book/skyrailway/items/'
def fh(path, label, cls='amx-btn', key=''):
    sep = '&amp;' if '?' in path else '?'
    return (f'<a class="{cls}" href="{FHB}{path}{sep}full-items=yes&amp;flow=no&amp;{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
I = {'pablo': 300218, 'sunset': 344400, 'scenic': 356549, 'lore': 300178, 'star': 344411, 'jazz': 361620, 'outlaw': 601552,
     'cab': 531004, 'marg': 434292, 'wine': 502924, 'ale': 300213, 'speak': 356545, 'whisky': 731472, 'ny': 344402,
     'burl': 464522, 'myst': 650678, 'love': 682897, 'fright': 356550, 'beer': 554969, 'gift': 300161, 'xcab': 687517}
FS = 'https://cdn.filestackcontent.com/'
def fsu(h, w=None): return FS + 'rotate=deg:exif/' + (f'resize=width:{w}/' if w else '') + h
P_ENG = fsu('82XWVwtRcyWdzFtFPKQJ')                  # 1600x1236 decorated engine 93 at Lamy depot
P_PAB = fsu('5XO87G64Sn2klpuUCNjP')                  # 1081x1016 Pablito, Mrs. Claus and Santa on the rear platform
P_STORY = fsu('Z11tgw6XSaagLXy8dfAE', 900)           # 1920x2560 -> 900x1200 story time
P_FAMS = fsu('F7gElAbPTjuDFNYNd66o')                 # 1248x1129 family with Pablito and Santa
P_DESERT = fsu('ryJCGJNMRuWhigHb1Kx4', 1600)         # 2560x1438 -> 1600x899 train crossing the high desert
P_FLAT = fsu('Gt669eLTkqkAAAyrDF9Q', 1600)           # 2560x1707 -> 1600x1067 riders on the open flatcar
P_STARS = fsu('Yix9TIP3SwevKmzCkUR2')                # 1078x730 locomotive under the Milky Way
P_SUNSET = fsu('xosEQQnqSzurrYVO8QJR')               # 1080x568 train at sunset
def photo(src, w, h, alt, cap, credit='Sky Railway'):
    return (f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
XP = '/christmas-train-rides/new-mexico/pablos-holiday-express-lamy'
CTM = '/museums/cumbres-and-toltec-scenic-railroad-chama-new-mexico'

# ---------- Pablo's Holiday Express seats from FareHarbor, read December 8, 2026 ----------
SL = []
for wk in json.load(open(W + 'fh/cal-300218-12.json'))['calendar']['weeks']:
    for d in wk['days']:
        if d['month'] != 'current': continue
        for a in d['availabilities']:
            SL.append((a['start_at'][:10], a['start_at'][11:16], a['pk'], bool(a['is_sold_out']), bool(a['is_bookable'])))
SL.sort()
def tlabel(t):
    h, m = int(t[:2]), t[3:]
    return f'{h % 12 or 12}' + ('' if m == '00' else ':' + m) + (' am' if h < 12 else ' pm')
def dlabel(d):
    t = datetime.date.fromisoformat(d); return t.strftime('%a %b ') + str(t.day)
CH = {}
for d, t, apk, sold, ok in SL:
    if ok and apk > 0:
        c = fh(f'{I["pablo"]}/availability/{apk}/book/', tlabel(t), 'amx-chip sky-open', f'pablo-{d[5:]}-{t[:2]}')
    elif ok:
        c = fh(f'{I["pablo"]}/calendar/2026/12/', tlabel(t), 'amx-chip sky-open', f'pablo-{d[5:]}-{t[:2]}')
    elif sold:
        c = f'<span class="sky-s sky-full"><s>{tlabel(t)}</s><span class="rtt-sr"> sold out</span></span>'
    else:
        c = f'<span class="sky-s">{tlabel(t)}<span class="rtt-sr"> check the calendar</span></span>'
    CH.setdefault(d, []).append(c)
nOpen = sum(1 for x in SL if x[4]); nSold = sum(1 for x in SL if x[3])
assert (nOpen, nSold) == (38, 8), (nOpen, nSold)
def peak(d): return '$74 / $44' if d >= '2026-12-20' else '$64 / $34'
board = '<ul class="amx-cal sky-board" role="list">' + ''.join(
    f'<li><b>{dlabel(d)}</b><span><span class="sky-row">{"".join(CH[d])}</span><span class="sky-fare">Adult / child 3 to 12: {peak(d)}</span></span></li>' for d in sorted(CH)) + '</ul>'
LEG = '<p class="sky-leg"><span class="amx-chip sky-open">time</span> seats open, tap to book that train &middot; <span class="sky-s sky-full"><s>time</s></span> sold out</p>'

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
for piece in (hl, glance, contact, dm, only, more, claim, near, prow, badges):
    assert 'coloring' not in piece.lower() and 'amazon' not in piece.lower()
assert contact.count('<div') == contact.count('</div>')
st = re.search(r'<span class="rtt-mu-tag rtt-mp-status">[^<]*</span>', badges)
if st:
    badges = badges.replace(st.group(0), '<span class="rtt-mu-tag rtt-mp-status">Pablo&rsquo;s Holiday Express runs from Lamy through December 24, 2026</span>')
def gset(label, text):
    global glance
    new, n = re.subn(r'(<dt>' + label + r'</dt><dd>)[\s\S]*?(</dd>)', lambda m: m.group(1) + text + m.group(2), glance)
    assert n == 1, label; glance = new
gset('Hours', 'No walk-up museum hours: trains run on set dates and times from the online calendar, most from the Santa Fe Depot in the Railyard, Pablo&rsquo;s Holiday Express from the Lamy Depot. Mountain time; check in at least 20 minutes before your train')
gset('Admission', 'Pablo&rsquo;s Holiday Express $64 adults and $34 children 3 to 12 through December 19, $74 and $44 from December 20 (New Mexico residents $5 less with photo ID; 2 and under free on a lap). Santa Fe trips start at $99 to $154 for all-ages rides')
gset('Train rides', 'Round trips from Santa Fe toward Lamy, turning at the Galisteo Basin overlook, about 2 to 3 hours: Sunset Serenade, Santa Fe Scenic, Lore of the Land, The Stargazer, Jazz Under the Stars, Outlaw Express, plus 21+ theme trains and engineer cab rides')
gset('Seasonal events', 'Pablo&rsquo;s Holiday Express (Lamy, December), Burlesque Express holiday show (December 26, 21+), New Year&rsquo;s Train (December 31, 21+), Fright Train (October, 18+), Lamy Beer Fest (September)')
gset('Plan for', 'About 1 hour on the Pablo train plus 30 minutes of story time first; 2 to 3 hours for trips from Santa Fe')

# nearby: keep the list, refresh the intro with a Christmas pointer
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
near = one(near, intro_old, '<p>A mile from the Sky Railway platform, the <a href="/museums/santa-fe-railway-historical-exhibits-new-mexico">Santa Fe Railway historical exhibits</a> fill in the big-railroad side of the Railyard story. The <a href="/museums/new-mexico-railroad-museum-las-vegas">New Mexico Railroad Museum</a> in Las Vegas is about 41 miles northeast, and Albuquerque, about 56 miles south, has <a href="/museums/new-mexico-steam-locomotive-and-railroad-historical-society-albuquerque">New Mexico Heritage Rail</a>, keepers of Santa Fe steam engine 2926. For narrow gauge steam, the <a href="/museums/cumbres-and-toltec-scenic-railroad-chama-new-mexico">Cumbres &amp; Toltec Scenic Railroad</a> climbs out of Chama, about 91 miles north. Distances are straight-line from the Santa Fe Depot; the full list is <a href="/museums/train-museums-new-mexico">every train museum in New Mexico</a>.</p>')
for s in ['santa-fe-railway-historical-exhibits-new-mexico', 'new-mexico-railroad-museum-las-vegas', 'new-mexico-steam-locomotive-and-railroad-historical-society-albuquerque', 'cumbres-and-toltec-scenic-railroad-chama-new-mexico', 'train-museums-new-mexico', 'wheels-museum-albuquerque-new-mexico', 'belen-harvey-house-museum-new-mexico']:
    assert ('href="/museums/' + s + '"') in near, s

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = one(pre, 'Santa Fe, New Mexico &middot; Updated October 19, 2026 &middot; 12 min read', 'Santa Fe, New Mexico &middot; Updated December 8, 2026 &middot; 15 min read')
lede = ('<p class="rtt-post__lede">Sky Railway runs the 18-mile spur that has tied Santa Fe to the main line at Lamy since the Santa Fe railroad passed the capital by, and since 2020 it has filled those cars with music, stargazers and storytellers. '
        'In December the action moves to the 1909 Lamy Depot, where Mrs. Claus tells the tale of Pablito the dragon before Pablo&rsquo;s Holiday Express rolls out; trains run through Christmas Eve, 2026.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
def trip(n, unit, title, when, body, btns, xm=False, fare=''):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p>' + (f'<p class="amx-trip__fare">{fare}</p>' if fare else '') + f'<div class="amx-trip__act">{btns}</div></div></li>')
clock = [('9:45 am', '10:15 am'), ('11:30 am', '12:00 pm'), ('2:00 pm', '2:30 pm'), ('3:45 pm', '4:15 pm'), ('5:30 pm', '6:00 pm')]
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="sky-xmas-h"><h2 id="sky-xmas-h">Mrs. Claus, a dragon and the Lamy Depot</h2>
<p>Sky Railway&rsquo;s Christmas train does not leave from Santa Fe at all. Every Pablo&rsquo;s Holiday Express starts and ends at the Lamy Depot, the Mission Revival station 18 rail miles south of the city where Amtrak&rsquo;s Southwest Chief still stops. Santa&rsquo;s elves dress the depot as a winter village, and the visit runs in three acts: cocoa and a story indoors, an hour on the train, then Santa back on the platform.</p>
<ol class="amx-list" role="list">
{trip(1, 'hour', 'Pablo&rsquo;s Holiday Express', 'December 12, 13 and daily December 17 to 24, 2026; up to five trains a day between 10:15 am and 6 pm. December 5 and 6 have already run',
  'Come early for complimentary hot cocoa and story time with Mrs. Claus, who tells how Santa and Pablito the dragon saved Christmas in New Mexico and hands each child a holiday bell. Then everyone boards for a round trip across the open country south of Lamy with live music and sing-alongs. Back at the depot, families line up to visit Santa, and Pablito himself sometimes comes out to say hello. Snacks and holiday drinks are sold on board.',
  fh(f'{I["pablo"]}/calendar/2026/12/', 'See every Pablo train', 'amx-btn amx-btn--go', 'pablo') + f'<a class="amx-btn" href="{XP}">Our Pablo&rsquo;s Holiday Express guide</a>', True,
  'Adults $64 and children 3 to 12 $34 on December 12 to 19; $74 and $44 from December 20. New Mexico residents with photo ID pay $59 and $29, then $69 and $39. Babies 2 and under ride free on a lap.')}
</ol>
<div class="amx-depots"><div>{photo(P_PAB, 1081, 1016, "A purple dragon in a Santa hat waves from the back platform of a silver passenger car beside Mrs. Claus and Santa, snow on the ground", "Pablito, Mrs. Claus and Santa on the rear platform at Lamy.")}</div>
<div><h3 class="amx-h3">From story time to departure</h3><p>Story time starts half an hour before each train, so the schedule really runs in pairs. The booking page asks families to be at the depot 40 minutes ahead; boarding opens 15 minutes before the train, and it leaves on the minute without late riders.</p>
<ul class="amx-cal sky-clock" role="list">{''.join(f'<li><b>{a}</b><span>Story time, then the {b} train</span></li>' for a, b in clock)}</ul></div></div>
<h3 class="amx-h3" id="pablo-board">Every Pablo departure still on the board</h3>
<p>Here is the railroad&rsquo;s own booking calendar as it stood on the evening of December 8. The December 12 and 13 weekend is nearly gone, with only the 10:15 am train on Saturday the 12th still open, and the 4:15 pm on Saturday, December 19 is sold out. The week before Christmas has the most room, and every day from December 17 to Christmas Eve had trains to choose from.</p>
{LEG}
{board}
<p>Prices step up on December 20, so the weekdays of December 17 and 18 are the best value of the season. Your emailed confirmation is the ticket: check in under the name you booked with, no printing needed.</p>
<div class="amx-depots"><div>{photo(P_STORY, 900, 1200, "Children sit on a rug in front of Mrs. Claus inside a depot decorated with a Christmas tree and wrapped presents", "Story time with Mrs. Claus inside the Lamy Depot.")}</div>
<div>{photo(P_ENG, 1600, 1236, "A blue painted diesel locomotive numbered 93 with a wreath on its nose and garland on the railings, beside an adobe-style depot", "Engine 93 dressed for the holidays at Lamy.")}
<h3 class="amx-h3">Bring a toy for UNM Children&rsquo;s Hospital</h3><p>Each holiday season Sky Railway collects new, unwrapped toys for children being treated at UNM Children&rsquo;s Hospital. The railroad lists drop-offs at the Santa Fe Depot any day from 9 am to 5 pm and at the Lamy Depot on Fridays and Saturdays from 2 to 7 pm in the Nuckolls Brewing tap room, through December 14 so the toys arrive by Christmas, and a donated toy earns 10% off in the gift shop.</p></div></div>
<p>Grown-ups who want the engineer&rsquo;s view can book the Holiday Express Cab Ride, a 30-minute seat in the locomotive for ages 18 and up that checks in at Lamy; on December 8 its calendar showed no open dates. For more December trains around the state, see our <a href="/blog/christmas-train-ride-new-mexico">New Mexico Christmas train list</a>; the <a href="{CTM}">Cumbres &amp; Toltec</a> Santa trains are the steam alternative, with Antonito, Colorado running December 12 and 13.</p>
<p class="amx-note">Dates, times, inclusions and story time schedule are from the railroad&rsquo;s Pablo&rsquo;s Holiday Express page and FareHarbor listing; seat status from its FareHarbor calendar; fares from FareHarbor checkout for December 17, 19, 20 and 23; toy drive from its Community Impact page; all checked on December 8, 2026. Booking buttons open Sky Railway&rsquo;s own FareHarbor checkout, and Rally earns a small commission at no extra cost to you.</p></section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="sky-story-h"><h2 id="sky-story-h">The capital the main line missed</h2>
<p>The Atchison, Topeka and Santa Fe set out to run from Kansas to Santa Fe and on to California, then found the hills around the old capital too rough for a main line. The rails went through a junction 18 miles south instead, and Santa Fe got a spur. For a century and more, that short branch was how the city met the outside world. Sky Railway says it carried in the artists, tourists, archaeologists, wealthy eccentrics from back east and dreamers who came for the mix of cultures, mountains, clean air and light, and that without it Santa Fe would never have become the City Different.</p>
<p>Some passengers kept their reasons quiet. Scientists bound for the Manhattan Project rode the line incognito before being driven up to the secret city of Los Alamos. Presidents Franklin D. Roosevelt and John F. Kennedy traveled it too.</p>
<ul class="amx-cal" role="list">
<li><b>1879</b><span>Where Sky Railway starts its count: the line was 141 years old when the 2020 rescue came.</span></li>
<li><b>1881</b><span>A two-story wood frame depot goes up at the junction.</span></li>
<li><b>1909</b><span>The present Lamy Depot opens, brick under stucco in the Mission Revival style, with carved beams, Spanish Revival benches and an outdoor waiting room.</span></li>
<li><b>1910</b><span>Fred Harvey opens El Ortiz beside the depot, one of the smallest Harvey Houses, designed by Louis Curtiss with interiors by Mary Colter.</span></li>
<li><b>1942</b><span>El Ortiz closes; it was later torn down.</span></li>
<li><b>2020</b><span>Santa Feans come together to save the Santa Fe Southern and relaunch it as Sky Railway.</span></li></ul>
<h3 class="amx-h3">Galisteo Junction becomes Lamy</h3>
<p>The junction was first called Galisteo Junction. It was renamed for Jean-Baptiste Lamy, the first archbishop of Santa Fe, the man behind Willa Cather&rsquo;s novel Death Comes for the Archbishop. The village shrank as railroad jobs faded, but Amtrak riders bound for Santa Fe still step off at Lamy, and the depot, now owned by the Santa Fe Southern with the track itself owned by the State of New Mexico, keeps a brewery tap room in the old waiting area. That is the room where the toy drive collects on December weekends.</p>
<h3 class="amx-h3">Born from the ashes in 2020</h3>
<p>By 2020 the Santa Fe Southern was failing, and a group of prominent Santa Feans pooled their own money to rescue it: Bill Banowsky, owner of Violet Crown Cinemas and a filmmaker; novelist George R.R. Martin, a co-creator of Meow Wolf and the man who saved the Jean Cocteau Theater; author Douglas Preston; artist Gary Oakley; and other train lovers. They renamed it Sky Railway and gave it a new job, entertaining locals and the roughly three million people who visit Santa Fe each year with what they call Adventure Trains.</p>
<p>Martin heads the creative team, and his brief was blunt: be bold and wild, and try things other railroads would never dare. As he put it, no one else has a wolf or a dragon. The dragon, at least, is easy to find: children meet him at Lamy every December.</p>
{photo(P_DESERT, 1600, 899, "A diesel locomotive painted in blue and white swirls leads a short train of silver and blue cars across green desert scrub with mountains on the horizon", "Sky Railway crossing the high desert between Santa Fe and Lamy.")}
<p class="amx-note">History from the railroad&rsquo;s History, Locations and FAQ pages and its terms of travel, and from Amtrak&rsquo;s Great American Stations page on Lamy (LMY); checked on December 8, 2026, together with the facts on our earlier version of this page.</p></section>
<section class="rtt-mp-sec amx" id="cars" aria-labelledby="sky-cars-h"><h2 id="sky-cars-h">One GP7, four cars and a 1937 lounge</h2>
<p>Sky Railway is not a locomotive collection; it is a small working fleet dressed for a show. Its FAQ names the engine type, and its ride pages name the cars.</p>
<dl class="amx-roster">
<div><dt><b>GP7 diesel</b><span>Built by GM&rsquo;s EMD, 1952</span></dt><dd>The road switcher that pulls the trains, painted in Sky Railway&rsquo;s swirling blue livery. Engine 93 gets a wreath for Christmas.</dd></div>
<div><dt><b>The Acoma</b><span>First class</span></dt><dd>The one original lounge car from the 1937 Super Chief, with curved couches, art deco fittings, air conditioning and its own bar menu. Riders once included Judy Garland, Clark Gable and Jack Benny. It is the only car you can reserve by name.</dd></div>
<div><dt><b>The Celeste</b><span>Air-conditioned</span></dt><dd>The car to ask for if you run hot in summer.</dd></div>
<div><dt><b>The Nova and the Orion</b><span>The other two cars</span></dt><dd>Across the fleet, the restored cars have floor heaters for cold nights, and the classic 1924 Pullmans open their windows in warm weather.</dd></div>
<div><dt><b>Open-air flatcar</b><span>Shared by every rider</span></dt><dd>Where people go for the views, the sunset and the stars. No smoking or vaping here either.</dd></div></dl>
{photo(P_FLAT, 1600, 1067, "Riders in hats stand along the railing of an open flatcar under a bright blue sky, a painted locomotive behind them and desert stretching to the horizon", "The open-air flatcar on a daytime trip.")}
<p class="amx-note">Equipment from the railroad&rsquo;s FAQ (engine, car names, heaters, Pullman windows) and its Sunset Serenade listing (the Acoma), checked on December 8, 2026. The railroad may swap cars for maintenance.</p></section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on Sky Railway">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="sky-ways-h"><h2 id="sky-ways-h">After Christmas: trains from the Railyard</h2>'
 '<p>Outside the Pablo weeks, nearly every train boards at the Santa Fe Depot, 430 W Manhattan Avenue, rides out across the high desert toward Lamy and turns at the overlook above the Galisteo Basin. You stay aboard the whole way; regular trips do not reach the Lamy Depot. The thing to check first is the age rating, because about half the schedule is for adults only. These are the all-ages trips.</p><ol class="amx-list" role="list">'
 + trip(2, 'hours or so', 'Sunset Serenade', 'Nearly every day from December 17 to January 3 except Christmas Day, then Wednesday to Saturday most weeks; about 4 pm in December, later as the days lengthen',
        'The railroad&rsquo;s best seller: a champagne welcome for adults, live music, and the sun going down over the desert from the flatcar. Select runs add flamenco guitar and dance as an upgrade. Kids are welcome, and it is the easiest evening ride to fit around dinner.',
        fh(f'{I["sunset"]}/calendar/2026/12/', 'Sunset Serenade dates', 'amx-btn amx-btn--go', 'sunset'), fare='From $109; Acoma first class extra.')
 + trip(3, 'hours or so', 'Santa Fe Scenic', 'Midday, 12:30 pm, mostly Saturdays and Sundays: December 13, 20 and 27, then every weekend into spring (1:30 pm from mid March)',
        'Daylight views and first class style service out to the Galisteo Basin overlook, with live music. The best pick for younger children who melt down after dark.',
        fh(f'{I["scenic"]}/calendar/2026/12/', 'Santa Fe Scenic dates', 'amx-btn amx-btn--go', 'scenic'), fare='From $99 (marked down from $109).')
 + trip(3, 'hours or so', 'Lore of the Land', 'Saturdays at 12:30 pm: December 12 and 19, then most Saturdays into April (1:30 pm from mid March)',
        'Storytellers and musicians tell the history of the land and the rails as the train crosses the plains to the Galisteo Basin. For rail fans and curious older kids it is the history trip.',
        fh(f'{I["lore"]}/calendar/2026/12/', 'Lore of the Land dates', 'amx-btn', 'lore'), fare='From $139.')
 + trip(2, 'hours or so', 'The Stargazer and Jazz Under the Stars', 'One Friday night a month, 7:45 pm: December 11 (Jazz already sold out), January 8, February 5, March 5 (8:40 pm) and April 2, 2027',
        'The Stargazer rolls away from the city lights so professional astronomers can show riders the night sky through telescopes, with live music and an optional Close Encounter upgrade. Jazz Under the Stars runs the same nights with music in the heated cars and the flatcar for looking up.',
        fh(f'{I["star"]}/calendar/2027/01/', 'Stargazer dates', 'amx-btn', 'star') + fh(f'{I["jazz"]}/calendar/2027/01/', 'Jazz nights', 'amx-btn', 'jazz'), fare='From $139 each.')
 + trip(3, 'hours', 'Outlaw Express', 'Set dates; none were posted between December and April when we checked',
        'Wild West characters, the Exodus Ensemble and, the railroad warns, the odd holdup by riders on horseback, all on a trip through the Galisteo Basin.',
        fh(f'{I["outlaw"]}/calendar/', 'Outlaw Express calendar', 'amx-btn', 'outlaw'), fare='From $154.')
 + '</ol>'
 + '<h3 class="amx-h3">Adults-only trains</h3><p>Leave the kids with a sitter for these. Ages 21 and up: <b>Margarita Rail</b> (from $99, Saturdays at 12:30 pm and some Wednesday afternoons), the <b>New Mexico Wine Train</b> (from $132), the <b>New Mexico Ale Trail</b> (from $99, March 27 and April 24), <b>Speakeasy Express</b> with 1920s cocktails (from $119), <b>Whiskey on the Rails</b> with Santa Fe Spirits (from $99, January 2), the <b>Burlesque Express</b> holiday show (from $130, December 26) and the <b>New Year&rsquo;s Train</b> (from $129, December 31 at 7:45 pm; the railroad says it always sells out). There is also <b>The Love Train</b>, speed dating on the rails for 21 and up, and <b>A Murder Mystery</b>, an immersive show posted at $119, down from $139. For ages 18 and up, the <b>Sky Railway Cab Ride</b> (from $375) puts you beside the engineer for the trip, with photos and a drink ticket afterward.</p>'
 + '<div class="amx-trip__act">' + ext(SITE + 'train-rides/', 'All Sky Railway trips', 'amx-btn') + ext(SITE + 'calendar/', 'Railroad calendar', 'amx-btn') + fh(f'{I["gift"]}/', 'Gift card', 'amx-btn', 'gift') + '</div>'
 + '<p class="amx-note">Trips, ages, lengths and &ldquo;from&rdquo; fares from the railroad&rsquo;s Train Rides page and FareHarbor listings; dates and times from the FareHarbor calendars for December 2026 to April 2027; all checked on December 8, 2026. Fares change by date, so the checkout price is the one that counts.</p></section>\n')

rows = [('Pablo&rsquo;s, Dec 12 to 19', '$64', '$34', '$59', 'NM child $29'),
        ('Pablo&rsquo;s, Dec 20 to 24', '$74', '$44', '$69', 'NM child $39'),
        ('Lap baby, 2 and under', 'Free', 'Free', 'Free', 'Booked with an adult ticket')]
fares = ('<section class="rtt-mp-sec amx amx-cars" id="fares" aria-labelledby="sky-fares-h"><h2 id="sky-fares-h">What a seat costs, and in which car</h2>'
 '<p>The Christmas train has one class and four prices: adult or child, and a New Mexico resident rate for each that needs a photo ID at check-in. Babies 2 and under ride on a lap at no charge; anyone older needs a ticket. Your seat is in an enclosed car, and everyone shares the open-air flatcar.</p>'
 + '<div class="amx-tbl"><table><caption class="rtt-sr">Pablo&rsquo;s Holiday Express fares from FareHarbor checkout, checked December 8, 2026</caption><thead><tr><th scope="col">Dates</th><th scope="col">Adult</th><th scope="col">Child 3 to 12</th><th scope="col">NM adult</th><th scope="col">Notes</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>' for a, b, c, d, e in rows) + '</tbody></table></div>'
 + '<p>On the Santa Fe trips, fares are posted &ldquo;from&rdquo; a starting price and climb with date and car. The Acoma, the 1937 Super Chief lounge, is the only car you can choose at booking, with Acoma tickets; to ask for any other car, call 844-743-3759 (844-RIDE-SKY).</p>'
 + '<p>Read the refund rule before you pay: tickets can be cancelled for a refund only within 24 hours of buying them, unless you add trip protection, which refunds up to 24 hours before departure minus its own cost and fees. Riders not checked in 20 minutes before departure can lose the ticket, and no-shows get nothing back. There is no cash on board, and card charges show up as &ldquo;FH* Sky Railway Unlimi&rdquo;.</p>'
 + '<p class="amx-note">Fares from FareHarbor checkout for Pablo&rsquo;s Holiday Express on December 17, 19, 20 and 23, 2026; car and refund rules from the railroad&rsquo;s FAQ and terms; checked on December 8, 2026.</p></section>\n')

ycal = [('January to April', 'Sunset Serenade most weeks, Santa Fe Scenic and Lore of the Land at midday, Stargazer and Jazz nights once a month, plus adults-only theme trains'),
        ('Spring and summer', 'Longer evenings push the sunset train later; the Pullman windows open and the Celeste is the cool car'),
        ('September', 'Lamy Beer Fest fills the Lamy Depot with live music and New Mexico breweries; families can buy all-ages door tickets'),
        ('October', 'The Fright Train for ages 18 and up: costume contest, DJ, Halloween cocktails, a champagne toast and haunted performances along the tracks (from $129 in 2026)'),
        ('December', 'Pablo&rsquo;s Holiday Express at Lamy, the toy drive, the Burlesque Express holiday show and the New Year&rsquo;s Train')]
opts = [('pablo-2027', 'Pablo&rsquo;s Holiday Express 2027', True), ('stargazer', 'Stargazer nights', False), ('outlaw', 'Outlaw Express dates', False),
        ('beer-fest', 'Lamy Beer Fest', False), ('fright', 'Fright Train (18+)', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="sky-year-h"><h2 id="sky-year-h">The Sky Railway calendar</h2>
<p>Sky Railway runs all year on set dates rather than a daily timetable, so the calendar is the timetable. Popular theme trains sell out; book ahead.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="sky-alert-h"><h3 id="sky-alert-h">Hear when the next Sky Railway dates open</h3><p>Next year&rsquo;s Pablo trains, the Outlaw Express and the fall events are not on sale yet. Tick what your family would ride and we will send one short note as each goes on sale.</p>
<fieldset><legend class="rtt-sr">Which trains</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Email address</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me a note</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, an independent family train guide with no tie to Sky Railway. One note per train you ticked, and an unsubscribe link in each.</p><p class="amx-alert__ok" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="sky-kids-h"><h2 id="sky-kids-h">Pick a ride by bedtime</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>Pablo&rsquo;s Holiday Express: one hour on the train, a story first, and free for 2 and under on a lap. Strollers stay home, so bring a carrier; diaper bags are fine.</span></li>
<li><b>Ages 3 to 7</b><span>Pablo in December, and the 12:30 pm Santa Fe Scenic the rest of the year. Daylight, music, the flatcar, and home before dinner.</span></li>
<li><b>Ages 8 to 12</b><span>Sunset Serenade for the color in the sky, or the Stargazer with real telescopes if they can stay up past 10.</span></li>
<li><b>Teens</b><span>Lore of the Land for the history, the Outlaw Express for the holdup. Cab rides start at 18 and most theme trains at 21.</span></li></ul>
<p>Outside food is not allowed on any train, but the railroad makes an exception for handheld snacks for children and infants, and water bottles are welcome. Purses and backpacks are fine; tripods are not. Closed-toe, flat-soled shoes help small feet on a moving car, and a spare layer helps on the flatcar after dark.</p>
<div class="amx-depots"><div>{photo(P_FAMS, 1248, 1129, "A family of four poses with a purple dragon mascot and Santa in front of a silver railroad car decorated with wreaths and candy canes", "Photos with Pablito and Santa after the ride.")}</div>
<div>{photo(P_STARS, 1078, 730, "A painted locomotive sits under a night sky with the Milky Way arching overhead", "Night trips head out under the New Mexico sky.")}</div></div></section>
'''
MAP_SF = 'https://www.google.com/maps/dir/?api=1&amp;destination=430+W+Manhattan+Ave,+Santa+Fe,+NM+87501'
MAP_L = 'https://www.google.com/maps/dir/?api=1&amp;destination=152+Old+Lamy+Trail,+Lamy,+NM+87540'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="sky-before-h"><h2 id="sky-before-h">Two depots, two parking plans</h2>
<p>The single most common mix-up: going to the wrong station. Your confirmation says which depot, and in December it is almost always Lamy for families.</p>
<div class="amx-depots"><div><h3>Lamy Depot (Pablo&rsquo;s Holiday Express)</h3><p>152 Old Lamy Trail, Lamy, NM 87540. The parking lot is right in front of the depot and costs nothing. The railroad puts Lamy about 20 minutes from Santa Fe by car. {ext(MAP_L, "Directions to Lamy")}</p></div>
<div><h3>Santa Fe Depot (most other trips)</h3><p>430 W Manhattan Avenue, Santa Fe, NM 87501, in the Railyard. There is no railroad lot, and the lot in front of the tracks belongs to Tomasita&rsquo;s restaurant, so do not park there. Use the 400-space underground Railyard garage at 503 Camino de la Familia, by REI ($1 the first hour, $2 an hour after, $12 a day at most) or the meters (Monday to Saturday 8 am to 6 pm, $2 an hour for two hours then $3; free on Sunday). A concierge points you to the platform; on some days the train boards at Sky Cinemas, 1606 Alcaldesa Street, and the railroad texts you that morning. {ext(MAP_SF, "Directions to the Santa Fe Depot")}</p></div></div>
<p>Coming from Albuquerque, the railroad&rsquo;s directions take I-25 exit 284 onto St. Francis Drive north for about 2.5 miles, right on Cerrillos Road, left on Guadalupe Street and left on Manhattan Avenue to the garage.</p>
<ul class="amx-dos" role="list"><li><b>Wheelchairs:</b> every train has a wheelchair lift. Book by phone at 844-743-3759 so the crew can plan your boarding.</li><li><b>No strollers on board.</b></li><li><b>No outside food or drink</b> beyond children&rsquo;s snacks and water; no outside alcohol, and three drinks per adult at most.</li><li><b>No smoking or vaping,</b> even on the flatcar.</li><li><b>Service animals only,</b> on a leash or harness and kept on the floor.</li><li><b>Weather:</b> trains run in all conditions short of unsafe ones, so dress for the forecast.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Times, fares and rules as Sky Railway publishes them, checked December 8, 2026. Please confirm before you set out.</p>{hl}</div>{contact}
<p class="amx-note">Depots, parking, directions and rules from the railroad&rsquo;s Locations, FAQ, Plan Your Ride and terms pages and its FareHarbor booking notes, checked on December 8, 2026. Sky Railway: 844-743-3759, info@skyrailway.com.</p></section>
'''
support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="sky-people-h"><h2 id="sky-people-h">Toys, musicians and storytellers</h2>
<p>Sky Railway is a privately owned short line, not a museum society, so the way to keep it rolling is to ride. Every trip carries live music, storytelling or dance by local performers, and the drinks come from New Mexico breweries, wineries and distillers; artists and businesses who want a stage on the rails are invited to get in touch. Groups, parties and private charters, including weddings, go through info@skyrailway.com, and the railroad posts its jobs online.</p>
<div class="amx-trip__act">{ext(SITE + "community-impact/", "Community impact", "amx-btn")}{ext(SITE + "sky-railway-weddings/", "Weddings and charters", "amx-btn")}{ext(SITE + "jobs/", "Jobs", "amx-btn")}</div></section>
'''
share = f'''<aside class="amx amx-share" aria-labelledby="sky-share-h" data-ke-skip><img src="{P_SUNSET}" alt="" width="1080" height="568" loading="lazy" decoding="async"><div><h2 id="sky-share-h">Riding with family or friends?</h2><p>Send them the Pablo board, the Lamy parking note and the all-ages trips.</p><div class="amx-share__b"><button type="button" class="amx-chip" data-amx-share="native">Share</button><button type="button" class="amx-chip" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(SITE + 'train-rides/pablos-holiday-express/', 'Pablo&rsquo;s Holiday Express'), (SITE + 'train-rides/', 'Train Rides'), (SITE + 'history/', 'History'),
        (SITE + 'faq/', 'FAQ and terms'), (SITE + 'locations/', 'Departure locations'), (SITE + 'plan-your-ride/', 'Plan Your Ride'), (SITE + 'community-impact/', 'Community Impact')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis)
       + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Sky Railway: {t}{NT}</a></li>' for h, t in srcs)
       + f'<li><a href="https://www.greatamericanstations.com/stations/lamy-nm-lmy/" target="_blank" rel="noopener">Amtrak Great American Stations: Lamy, NM (LMY){NT}</a></li>'
       + '<li>Sky Railway FareHarbor calendars and checkout (Pablo&rsquo;s Holiday Express seats and fares, 2026 to 2027 trip dates), checked December 8, 2026</li></ul><p>Dates, fares, rules and history come from Sky Railway&rsquo;s website and booking system, checked December 8, 2026, with Lamy depot history from Amtrak and facts kept from our earlier version of this page. Photos belong to Sky Railway and come from its FareHarbor listings.</p></details>')

FAQ = [
 ("When is Pablo's Holiday Express in 2026?", "It runs December 5, 6, 12 and 13 and every day from December 17 to 24, 2026, with up to five trains a day at 10:15 am, noon, 2:30, 4:15 and 6 pm. On December 8 the December 12 and 13 trains were sold out except 10:15 am on the 12th; see the <a href=\"#pablo-board\">departure board</a>."),
 ("How much are Pablo's Holiday Express tickets?", "From December 12 to 19, adults are $64 and children 3 to 12 are $34; from December 20 they are $74 and $44. New Mexico residents with photo ID pay $5 less. Children 2 and under ride free on a lap."),
 ("Where does Pablo's Holiday Express leave from?", "From the Lamy Depot, 152 Old Lamy Trail, Lamy, NM 87540, not from Santa Fe. Parking in front of the depot is free, and it is about 20 minutes by car from Santa Fe."),
 ("Is Santa on the Sky Railway Christmas train?", "Mrs. Claus does story time with hot cocoa before you board, the train ride has live music and sing-alongs, and families visit Santa at the depot after the ride. Pablito the dragon sometimes appears too."),
 ("What time should we arrive for Pablo's Holiday Express?", "Story time with Mrs. Claus starts 30 minutes before each train (9:45 am for the 10:15 train, 11:30 for noon, 2:00 for 2:30, 3:45 for 4:15 and 5:30 for 6 pm). The booking page asks you to arrive 40 minutes early, and the train will not wait."),
 ("Is there a Christmas train in Santa Fe?", "Sky Railway's Christmas train, Pablo's Holiday Express, is the Santa Fe area's holiday train, but it boards at the Lamy Depot 18 rail miles south of town. Regular Sky Railway trips run from the Santa Fe Railyard through the holidays as well."),
 ("Does Sky Railway run the Polar Express?", "No. Its own Christmas story is Pablo's Holiday Express. For a licensed Polar Express ride in the region, see <a href=\"/christmas-train-rides/colorado/polar-express-train-ride-durango\">The Polar Express at the Durango &amp; Silverton</a> in Colorado."),
 ("How much does Sky Railway cost?", "All-ages trips from Santa Fe start at $99 (Santa Fe Scenic), $109 (Sunset Serenade), $139 (Lore of the Land, The Stargazer, Jazz Under the Stars) and $154 (Outlaw Express). Adults-only trains start at $99, and the engineer cab ride at $375. Prices vary by date."),
 ("Where does the Sky Railway train go from Santa Fe?", "Out across the high desert on the historic line toward Lamy, turning at the overlook above the Galisteo Basin. You stay on the train the whole time, and regular trips do not reach the Lamy Depot; every trip is a round trip."),
 ("Is there a train from Santa Fe to Lamy?", "Sky Railway's regular trips run toward Lamy and back without stopping there; only Pablo's Holiday Express uses the Lamy Depot. Amtrak riders bound for Santa Fe get off the Southwest Chief at Lamy and take a shuttle the last 18 miles."),
 ("What is the Lamy train station?", "The Mission Revival depot the Santa Fe railroad built in 1909 at the junction once called Galisteo Junction, renamed for Archbishop Jean-Baptiste Lamy. Amtrak's Southwest Chief stops there (station code LMY), and Sky Railway uses it for Pablo's Holiday Express."),
 ("What was the Santa Fe Southern Railway?", "The short line that ran the Santa Fe to Lamy branch before 2020. When it was failing, a group of Santa Feans including Bill Banowsky and George R.R. Martin saved and relaunched it as Sky Railway; the company still operates as Santa Fe Southern Railroad alongside the Sky Railway name."),
 ("Who owns Sky Railway?", "It was saved in 2020 by Santa Feans who put in their own money: Bill Banowsky, owner of Violet Crown Cinemas, novelist George R.R. Martin, who leads the creative team, author Douglas Preston, artist Gary Oakley and other train enthusiasts. The State of New Mexico owns the track."),
 ("Are Sky Railway reviews good?", "On December 8, 2026 its booking page showed a 4.6-star average from 887 Google reviews. Riders tend to praise the music, staff and desert views; it is an entertainment train, so expect a show rather than a history lecture on most trips."),
 ("Is the Sky Railway Fright Train OK for kids?", "No, it is for ages 18 and up, with a costume contest, a DJ, Halloween cocktails, a champagne toast and haunted performances along the tracks. It started at $129 in 2026. Families can look at our <a href=\"/blog/halloween-train-ride-new-mexico\">New Mexico Halloween train rides</a> page instead."),
 ("Is there a stargazing train in Santa Fe?", "Yes. The Stargazer is an all-ages night trip where professional astronomers set up telescopes away from the city lights. Coming dates are January 8, February 5, March 5 and April 2, 2027, from $139."),
 ("Where do you park for Sky Railway in Santa Fe?", "Not in Tomasita's lot by the tracks, which is private. Use the 400-space Railyard garage at 503 Camino de la Familia by REI ($1 the first hour, $2 after, $12 a day) or Railyard street meters, free on Sundays."),
 ("Is Sky Railway wheelchair accessible?", "Yes, every train has a wheelchair lift. Call 844-743-3759 to book so the crew can help you board."),
 ("Can I bring food or a stroller on Sky Railway?", "Strollers and outside food and drink are not allowed, but handheld snacks for children and infants, water bottles, diaper bags and backpacks are. Snacks and drinks are sold on board."),
 ("Can I get a refund on Sky Railway tickets?", "Only if you cancel within 24 hours of buying, unless you bought trip protection, which allows a refund up to 24 hours before departure minus its cost and fees. Late arrivals and no-shows are not refunded."),
 ("What kind of train does Sky Railway use?", "A 1952 EMD GP7 diesel pulls restored passenger cars named the Acoma, Celeste, Nova and Orion, plus an open-air flatcar. The Acoma is the original lounge car from the 1937 Super Chief."),
 ("What train museums are near Sky Railway?", "The Santa Fe Railway historical exhibits at the Railyard are about a mile away. The New Mexico Railroad Museum in Las Vegas is about 41 miles off, New Mexico Heritage Rail and the WHEELS Museum in Albuquerque about 56 to 58, and the Cumbres &amp; Toltec in Chama about 91."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Sky Railway, Santa Fe: <em>{len(FAQ)} questions before you ride</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Pablo&rsquo;s Holiday Express"), ("pablo-board", "Pablo seats by day"), ("story", "The Lamy branch story"), ("cars", "Engine and cars"),
    ("trips", "Trips from Santa Fe"), ("fares", "Fares and refunds"), ("year", "Calendar and alerts"), ("kids", "By age"), ("before", "Depots and parking"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
FHU = lambda k: f'https://fareharbor.com/embeds/book/skyrailway/items/{I[k]}/'
def ofr(p, name, url, avail='InStock', **kw):
    d = {"@type": "Offer", "name": name, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + avail}; d.update(kw); return d
def tt(idk, name, desc, dur, offers, url, place):
    d = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families", "url": url,
         "itinerary": {"@type": "Place", "name": place}}
    if offers: d["offers"] = offers
    if dur: d["duration"] = dur
    return d
SFD = 'Santa Fe Depot, 430 W Manhattan Ave, Santa Fe, NM 87501'
LAMY = 'Lamy Depot, 152 Old Lamy Trail, Lamy, NM 87540'
trips = [
 tt('pablos-holiday-express', "Pablo's Holiday Express", "Sky Railway's Christmas train from the Lamy Depot: hot cocoa and story time with Mrs. Claus about Pablito the dragon, a holiday bell for each child, a one-hour round trip with live music and sing-alongs, and a visit with Santa after the ride. December 5, 6, 12, 13 and 17 to 24, 2026.", 'PT1H',
    [ofr(64, 'Adult, December 12 to 19, 2026', FHU('pablo'), validThrough='2026-12-19'), ofr(34, 'Child 3 to 12, December 12 to 19, 2026', FHU('pablo'), validThrough='2026-12-19'),
     ofr(74, 'Adult, December 20 to 24, 2026', FHU('pablo'), validFrom='2026-12-20'), ofr(44, 'Child 3 to 12, December 20 to 24, 2026', FHU('pablo'), validFrom='2026-12-20'),
     ofr(59, 'New Mexico resident adult, December 12 to 19', FHU('pablo')), ofr(29, 'New Mexico resident child, December 12 to 19', FHU('pablo')), ofr(0, 'Lap child 2 and under', FHU('pablo'))],
    SITE + 'train-rides/pablos-holiday-express/', LAMY),
 tt('sunset-serenade', 'Sunset Serenade', 'All-ages round trip from the Santa Fe Depot timed for the desert sunset, with a champagne welcome for adults and live music; about 2 to 2.5 hours.', 'PT2H30M',
    [ofr(109, 'Ticket, from', FHU('sunset'))], SITE + 'train-rides/', SFD),
 tt('santa-fe-scenic', 'Santa Fe Scenic', 'All-ages midday round trip from Santa Fe across the high desert to views over the Galisteo Basin, with live music; about 2.5 to 3 hours.', 'PT3H',
    [ofr(99, 'Ticket, from', FHU('scenic'))], SITE + 'train-rides/', SFD),
 tt('lore-of-the-land', 'Lore of the Land', 'All-ages storytelling and music trip from Santa Fe about the history of the land and the rails, to the Galisteo Basin; about 2.5 to 3 hours.', 'PT3H',
    [ofr(139, 'Ticket, from', FHU('lore'))], SITE + 'train-rides/', SFD),
 tt('stargazer', 'The Stargazer', 'All-ages night trip from Santa Fe to the Galisteo Basin where professional astronomers show the sky through telescopes; about 2 to 2.5 hours.', 'PT2H30M',
    [ofr(139, 'Ticket, from', FHU('star'))], SITE + 'train-rides/', SFD)]
found = False
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        found = True
        n.pop('event', None)
        n['description'] = "Sky Railway runs entertainment trains on the 18-mile historic branch between Santa Fe and Lamy, New Mexico, the old Santa Fe Southern spur that linked the capital to the Santa Fe railroad's main line. Revived in 2020 by Santa Feans including Bill Banowsky and George R.R. Martin, it runs music, sunset, stargazing and theme trains from the Santa Fe Depot in the Railyard, and Pablo's Holiday Express for families from the 1909 Lamy Depot each December."
        n['email'] = 'info@skyrailway.com'
        n['telephone'] = '+1-844-743-3759'
        n['priceRange'] = "Pablo's Holiday Express from $29 (New Mexico resident child); Santa Fe trips from $99"
        n['isAccessibleForFree'] = False
        n.pop('openingHoursSpecification', None)  # no walk-up hours; trains run on set dates
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Time zone", "Mountain"),
            ("Pablo's Holiday Express 2026", "Lamy Depot; December 5, 6, 12, 13 and 17 to 24; 10:15 am, noon, 2:30, 4:15 and 6 pm; story time 30 minutes before"),
            ("Pablo's fares, December 12 to 19", "Adult $64, child 3 to 12 $34, New Mexico residents $59 and $29, 2 and under free on a lap"),
            ("Pablo's fares, December 20 to 24", "Adult $74, child 3 to 12 $44, New Mexico residents $69 and $39"),
            ("All-ages trips from Santa Fe", "Santa Fe Scenic from $99, Sunset Serenade from $109, Lore of the Land, The Stargazer and Jazz Under the Stars from $139, Outlaw Express from $154"),
            ("Locomotive", "1952 EMD GP7 diesel"),
            ("Cars", "Acoma (1937 Super Chief lounge, first class), Celeste, Nova, Orion and an open-air flatcar"),
            ("Accessibility", "Wheelchair lift on every train; book by phone"),
            ("Refunds", "Within 24 hours of purchase, or with trip protection up to 24 hours before departure"),
            ("Pets", "Service animals only")]]
        n['image'] = [P_DESERT, P_ENG, P_PAB, P_FLAT]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k"]}
    if 'BlogPosting' in ts or 'Article' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Sky Railway, Santa Fe train, Pablo's Holiday Express, Santa Fe Christmas train, Lamy Depot, Lamy train station, Santa Fe Southern Railway, Sunset Serenade, Stargazer train, Santa Fe Scenic, Galisteo Basin, George R.R. Martin"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert found
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event'] + trips
LDS = json.dumps(ld, ensure_ascii=False)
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
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Sky Railway, Santa Fe: Pablo\'s Holiday Express, desert trips and parking"'),
             ('"arkansas-missouri"', '"sky-railway"'), ('"amx-1"', '"amx-sky-railway-1"'), ('"ar-springdale"', '"nm-lamy"'),
             ('"Arkansas & Missouri Railroad"', '"Sky Railway"'), ('"Springdale"', '"Santa Fe"'), ('"Arkansas"', '"New Mexico"'),
             ('"Pick at least one trip."', '"Tick at least one train."'),
             ('"The trips, cars and fares for the A&M train: "', '"Pablo\'s Holiday Express and the Sky Railway trips: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-sky">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post .amx section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-depots h3{margin-top:0}
.rtt-post.rtt-post.amx-page .sky-board>li>span{display:flex;flex-direction:column;gap:8px}
.rtt-post.rtt-post.amx-page .sky-board .sky-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0}
.rtt-post.rtt-post.amx-page .sky-board .sky-fare{font-size:13px;letter-spacing:.02em;color:rgba(35,28,25,.65)}
.rtt-post.rtt-post.amx-page .sky-board .amx-chip,.rtt-post.rtt-post.amx-page .sky-leg .amx-chip{display:inline-flex;margin:0}
.rtt-post.rtt-post.amx-page a.amx-chip.sky-open,.rtt-post.rtt-post.amx-page span.amx-chip.sky-open{background:var(--pine,#1f3326);color:#fff!important;border-color:var(--pine,#1f3326);font-weight:700}
.rtt-post.rtt-post.amx-page .sky-s{display:inline-flex;align-items:center;padding:6px 11px;border-radius:999px;font-size:14px;line-height:1.2;border:1px dashed rgba(35,28,25,.3);color:rgba(35,28,25,.6)}
.rtt-post.rtt-post.amx-page .sky-full s{text-decoration-thickness:1.5px}
.rtt-post.rtt-post.amx-page .sky-leg{font-size:14px;line-height:2.1}
.rtt-post.rtt-post.amx-page #christmas .amx-depots,.rtt-post.rtt-post.amx-page #kids .amx-depots,.rtt-post.rtt-post.amx-page #before .amx-depots{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.rtt-post.rtt-post.amx-page #christmas .amx-depots .amx-ph img{max-height:560px;object-fit:cover}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph{margin:0}
.rtt-post.rtt-post.amx-page .amx-tbl{position:relative}
.rtt-post.rtt-post.amx-page .amx-tbl table{table-layout:fixed}
.rtt-post.rtt-post.amx-page .amx-tbl th,.rtt-post.rtt-post.amx-page .amx-tbl td{min-width:0;overflow-wrap:anywhere}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + fares + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-new-mexico"><span aria-hidden="true">&larr;</span> All train museums in New Mexico</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', 'barnesandnoble', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book', '&mdash;', '&ndash;']:
    assert bad not in NEW.replace(LD, ''), bad
assert '"Event"' not in LD
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
assert ' - ' not in vis, vis[vis.index(' - ') - 60: vis.index(' - ') + 20]
for m in re.finditer(r'<a [^>]*href="https://fareharbor[^"]*"[^>]*>', NEW):
    t = m.group(0)
    assert 'asn=fhdn' in t and 'target="_blank"' in t and 'noopener sponsored' in t and 'data-ke-skip' in t and 'data-no-rbo' in t, t
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), len(FAQ), NEW.count('asn=fhdn'), nOpen, nSold)
