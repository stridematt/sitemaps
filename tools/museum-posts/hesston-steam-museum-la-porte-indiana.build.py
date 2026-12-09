# Hesston Steam Museum (La Porte County, Indiana): Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book (rtt-s1), Bring Rally along and Amazon/B&N cards dropped.
# Kept: crumb, meta, badges, highlights, glance, contact, socials, actions, passport row, don't miss, only here, nearby,
# more for train families, claim box, sources, cross-links, every history fact of the old page.
import json, re, html as H

SLUG = 'hesston-steam-museum-la-porte-indiana'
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
FHB = 'https://fareharbor.com/embeds/book/hesston/items/'
def fh(path, label, cls='amx-btn', key=''):
    return (f'<a class="{cls}" href="{FHB}{path}{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
SITE = 'https://hesston.org/'
CR = 'Hesston Steam Museum'
def fs(h, w, h0, to=1200):
    s = min(1.0, to / w)
    return f'https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:{min(to, w)}/{h}', round(w * s), round(h0 * s)
def photo(src, alt, cap, credit=CR):
    u, w, h = src
    return (f'<figure class="amx-ph"><img src="{u}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
P = {
 'double': fs('z1rxnB1nSDOWTzByGC1t', 2048, 1240),
 'depot': fs('yCNJdtktSSELpKXFYbU8', 2048, 1365),
 'tractor': fs('N5GSZBvRWG4YF6QLpEdg', 2048, 1536),
 'shay': ('https://img.pagecloud.com/YfONrIcqbhwQoEqKd5Tvkebl_Cw=/1300x0/filters:no_upscale()/hesston-steam-museum/Shay_hero-j989a.jpg', 1300, 975),
}
RIDE_PAGE = '/christmas-train-rides/indiana/santas-candy-cane-express-hesston'
IT = 715919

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
assert 'rtt-s1' not in XL and '<script' not in XL and 'amazon' not in XL.lower()

badges = one(badges, 'Rides on summer weekends and special event days; check the calendar',
             'Santa&rsquo;s Candy Cane Express on December 12 and 13, 2026; weekend rides return in spring')
dm = dm.replace('two and a half mile loop', 'loop of about two miles')
glance = re.sub(r'(<dt>Hours</dt><dd>)[^<]*(</dd>)', r'\1Weekends, noon to 5 pm Central, from the May opening through October, plus special event days; Santa&rsquo;s Candy Cane Express trains run noon to 4 pm on December 12 and 13, 2026\2', glance)
glance = re.sub(r'(<dt>Admission</dt><dd>)[^<]*(</dd>)', r'\1No admission charge for the Candy Cane Express, and parking is always free. You buy a ticket for each train ride: $9 ages 13 and up, $5 for children, 3 and under free. Special event days carry their own prices\2', glance)
glance = re.sub(r'(<dt>Seasonal events</dt><dd>)[^<]*(</dd>)', r'\1National Train Day in May, Memorial Day weekend, Father&rsquo;s Day weekend, Civil War Train Raids, the Independence Celebration, Home School Day, the Labor Day Steam &amp; Power Show, Ghost Train weekends in October and Santa&rsquo;s Candy Cane Express in December\2', glance)
glance = re.sub(r'(<dt>Best ages</dt><dd>)[^<]*(</dd>)', r'\1All ages; babies under 1 and expectant mothers may not ride the smallest railroad\2', glance)

near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
near = one(near, '<h2 id="nearby">Pair Hesston with these rail museums</h2>', '<h2 id="nearby">Other rail stops an hour from the Michigan line</h2>')
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Straight-line miles from the steam grounds. Two Indiana stops sit at the same distance in opposite directions: the <a href="/museums/national-new-york-central-railroad-museum-elkhart-indiana">National New York Central Railroad Museum</a> in Elkhart, east along the old main line, and the <a href="/museums/hoosier-valley-railroad-museum-north-judson-indiana">Hoosier Valley Railroad Museum</a> in North Judson to the south, which runs its own December Santa train. The <a href="/museums/wabash-railroad-museum-decatur-michigan">Wabash Railroad Museum</a> in Decatur, Michigan, is the closest stop over the state line, and Chicago&rsquo;s rail sites are under an hour west. See <a href="/museums/train-museums-indiana">every Indiana train museum</a> on one map.</p>')

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 14 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The Hesston Steam Museum is 155 acres of woods and show grounds just south of the Michigan line, where volunteers of the La Porte County Historical Steam Society keep three railroads, a sawmill and a field of traction engines in steam. '
        'Its Christmas weekend is the easy kind: Santa waits in a real caboose, there is no admission charge, and each train ride is $9 for grown-ups and $5 for children, with the last two days on December 12 and 13, 2026.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
CAL = json.load(open(W + f'cal_{IT}_12.json'))['calendar']
open_pk = {}
for w in CAL['weeks']:
    for d in w['days']:
        for a in d['availabilities']:
            if a.get('is_bookable') and not a.get('is_sold_out'):
                open_pk[a['start_at'][:10]] = a['pk']
assert set(open_pk) == {'2026-12-12', '2026-12-13'}, open_pk
days = [('2026-12-05', 'Sat, Dec 5'), ('2026-12-06', 'Sun, Dec 6'), ('2026-12-12', 'Sat, Dec 12'), ('2026-12-13', 'Sun, Dec 13')]
rows = []
for d, lab in days:
    if d in open_pk:
        chip = fh(f'{IT}/availability/{open_pk[d]}/book/', 'Noon to 4 pm, book', 'amx-chip hsx-open', 'ccx-' + d[8:])
    else:
        chip = '<span class="amx-chip hsx-gone" aria-label="already ran"><s>Noon to 4 pm</s> ran</span>'
    rows.append(f'<li><b>{lab}</b><span>{chip}</span></li>')
BOARD = '<ul class="amx-cal hsx-board" role="list">' + ''.join(rows) + '</ul>'

def trip(n, unit, title, when, body, btns, xm=False):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p><div class="amx-trip__act">{btns}</div></div></li>')

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="hsx-xmas-h"><h2 id="hsx-xmas-h">Santa in the caboose, December 12 and 13</h2>
<p>Santa&rsquo;s Candy Cane Express is the museum&rsquo;s own name for a nostalgic children&rsquo;s Christmas on the steam grounds. There is no long scenic trip and no timed boarding pass to juggle. You park for free, walk in without paying admission, visit Santa inside a real railroad caboose, warm up with hot cocoa at Doc&rsquo;s Soda Fountain, and then ride whichever of the museum&rsquo;s railroads you bought tickets for. Trains leave at frequent intervals between noon and 4 pm Central Time, so you board when you are ready rather than at a printed minute.</p>
<h3 class="amx-h3">Four Santa days, two still to come</h3>
{BOARD}
<p class="amx-note">Read from the museum&rsquo;s FareHarbor calendar on December 8, 2026: both remaining days were open for booking, with no seat limit shown. The first weekend, December 5 and 6, has already run. Each FareHarbor day covers every departure from noon to 4 pm.</p>
<ol class="amx-list" role="list">
''' + trip(2, 'miles of woods', 'Hesston &amp; Galena Creek narrow gauge', '$9 ages 13 and up, $5 ages 4 to 12, free 3 and under',
           'The big railroad, in open or enclosed coaches behind a narrow gauge locomotive, on the three-rail line through the woods toward Glacier Pass. The FareHarbor listing names this one as the winter ride your ticket covers, and it is the best pick for grown-ups who want real narrow gauge.',
           fh(f'{IT}/calendar/2026/12/', 'Book the Candy Cane Express', 'amx-btn amx-btn--go', 'ccx-cal'), True) + trip(14, 'inch gauge', 'Vintage amusement steam train', '$9 ages 13 and up, $5 ages 4 to 12, free 3 and under',
           'Quarter-size engines, steam and gasoline, of the kind built mostly for amusement parks and fairs between the 1920s and 1950s; the oldest at Hesston dates from 1922. Low cars, short legs welcome, and a good second ride after the narrow gauge.',
           fh(f'{IT}/calendar/2026/12/', 'Pick this train when booking', 'amx-btn', 'ccx-14')) + trip(7, 'and a half inch gauge', 'The small train', '$9 ages 13 and up, $5 ages 4 to 12, free 3 and under',
           'Member-built miniature steam trains you sit astride, winding about a mile through the trees. Children under 1 and expectant mothers may not ride, and in heavy snow this is the railroad most likely to stay parked; the museum refunds those tickets if it does not run.',
           fh(f'{IT}/calendar/2026/12/', 'Pick this train when booking', 'amx-btn', 'ccx-7')) + f'''</ol>
<div class="amx-tbl"><table><caption class="rtt-sr">Santa&rsquo;s Candy Cane Express fares, December 2026</caption><thead><tr><th scope="col">Rider</th><th scope="col">Narrow gauge</th><th scope="col">14 inch</th><th scope="col">Small train</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><th scope="row">Adult 13+</th><td>$9</td><td>$9</td><td>$9</td><td>One ticket per railroad, per ride</td></tr>
<tr><th scope="row">Child 4 to 12</th><td>$5</td><td>$5</td><td>$5</td><td>Santa visit and admission cost nothing extra</td></tr>
<tr><th scope="row">3 and under</th><td>$0</td><td>$0</td><td>$0</td><td>Under 1 may not ride the small train</td></tr>
</tbody></table></div>
<p><b>Bring a toy, earn a ride.</b> The listing asks families to bring a new toy worth at least $9, and gives a train ride ticket in return; it is worded for the 2026 season, so ask at the depot whether it can be used next spring. Cancel at least 24 hours ahead for a full refund or credit; if the museum cancels for weather you get your money back, and no-shows pay full price.</p>
{photo(P['double'], 'Two dark green narrow gauge steam locomotives working together on a curve through green woods, gray smoke trailing over the trees', 'Two of Hesston&rsquo;s narrow gauge engines doubleheading through the woods.')}
<div class="amx-trip__act"><a class="amx-btn" href="{RIDE_PAGE}">Our Candy Cane Express guide</a>{ext(SITE + 'ccx', 'The museum&rsquo;s Christmas page', 'amx-btn')}</div>
<p class="amx-note">Dates, fares, rules and the toy offer from the museum&rsquo;s Candy Cane Express page and its FareHarbor listing, read December 8, 2026. Steam may be swapped for diesel if an engine has a mechanical problem, and trains pause for lightning. To compare longer holiday rides, our <a href="/blog/christmas-train-ride-indiana">Indiana Christmas train guide</a> covers the whole state.</p>
</section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="hsx-story-h"><h2 id="hsx-story-h">A threshermen&rsquo;s reunion that laid its own track</h2>
<p>Hesston did not start as a railroad. It started with a few local steam buffs who wanted somewhere to fire up the engines that had threshed La Porte County&rsquo;s grain. They bought twenty-two acres, the same ground that is the main campus today, cleared hundreds of thorn apple trees and built a dam across Mud Creek to make Duck Lake, a water supply for the boilers. As the La Porte County Threshermen they held their first show and reunion in 1957, with traction engines doing nearly all the work. A sawmill joined in 1959, the electric plant in 1961 and the Browning crane in 1962.</p>
<p>Rails came next. At Bruce Achor&rsquo;s suggestion, a couple of members bought a steam locomotive in 1964 from Elliott Donnelley of Lake Forest, Illinois, who took a liking to what the threshermen were building. With his money, the rest of the 155-acre site was bought between 1965 and 1968 and an unusual dual-gauge line was laid, three rails so that 24-inch and 36-inch equipment could share one track. The La Porte County Historical Steam Society was chartered as a nonprofit on December 16, 1968, absorbing the old club; the IRS recognized it as a 501(c)(3) in 1969, the same year weekend trains began running from Memorial Day to Labor Day.</p>
<p>Donnelley chaired the board from 1968 until he died in late December 1975, a few months after the society dedicated its restored Shay on August 30 of that year. His wife Ann, with the blessing of their four sons, then gave the society the 14-inch gauge railroad that had run on their Lake Forest estate, often for charity days. Members took it apart in 1976, started rebuilding it in Hesston in 1977 and drove a golden spike to finish it in July 1982.</p>
{photo(P['depot'], 'A green narrow gauge steam locomotive with a plume of white smoke stopped beside a tan wooden depot while families wait on the grass', 'Boarding at the Hesston depot on a summer event day.')}
</section>
<section class="rtt-mp-sec amx" id="fire" aria-labelledby="hsx-fire-h"><h2 id="hsx-fire-h">Fire in the engine house, May 1985</h2>
<p>On May 26, 1985 a fire did about $2.5 million in damage and destroyed most of the large railroad equipment: nine cars, the Henschel locomotive, a diesel, and many tools and small parts. The Shay, the Porter and the India locomotive were badly damaged. The members did not skip a season. They bought two Plymouth gasoline locomotives and, with a coach paid for by a La Porte County Tourism and Convention Bureau grant, had trains running again, without steam, in time for that year&rsquo;s show.</p>
<p>Salvage was allowed in early 1986. On March 13 the India engine was bulldozed out of the engine house rubble and hauled to the shop; 89 days later it was back on the rails under steam, and the next day work began on two new 24-inch passenger cars. Then a call came from Dr. George Mohun of Novato, California. He had four locomotives and eight flatcars from the Mecklenburg Pommersche Schmalspurbahn in East Germany, bought for a tourist line near San Francisco that was never built, and they had sat on his ranch for 17 years. The society borrowed the money and the equipment reached Hesston on April 14, 1987. One engine, brand new yet 47 years old, had never been fired; it steamed for the first time that August and became the regular weekend locomotive.</p>
<ul class="amx-cal hsx-ledger" role="list">
<li><b>1957</b><span>First show and reunion of the La Porte County Threshermen.</span></li>
<li><b>1964</b><span>The first steam locomotive comes from Elliott Donnelley.</span></li>
<li><b>1968</b><span>December 16: the Historical Steam Society is chartered.</span></li>
<li><b>1969</b><span>Weekend trains begin.</span></li>
<li><b>1975</b><span>August 30: the restored Shay is dedicated.</span></li>
<li><b>1982</b><span>July: golden spike on the 14-inch line from Lake Forest.</span></li>
<li><b>1985</b><span>May 26: the engine house fire.</span></li>
<li><b>1987</b><span>April 14: four German narrow gauge engines arrive.</span></li>
<li><b>1988</b><span>The India engine retires with a cracked copper firebox, just short of 100 years.</span></li>
<li><b>2006</b><span>The Shay steams again after 21 idle years, for the 50th Steam &amp; Power Show.</span></li>
<li><b>2013</b><span>Doc&rsquo;s Soda Fountain opens.</span></li>
<li><b>2019</b><span>The line becomes the Hesston &amp; Galena Creek; the 1911 Porter is back.</span></li>
<li><b>2022</b><span>A half-scale working Tom Thumb joins the collection.</span></li></ul>
<p>The shop never really stopped. The Orenstein &amp; Koppel 0-8-0 went in for heavy restoration in 1990, was temporarily de-superheated in 1997 and reflued by the Hesston crew in 1998, the year work also started on an enclosed coach for the 24-inch line. When the board asked Ted Rita in 2000 to help general manager John Edris run the place (he later became executive director), his one condition was to restore the Shay, No. 7. It steamed again in time for the 50th Labor Day Steam &amp; Power Show after 21 years of sitting, and Ted credits that job with turning around the volunteers&rsquo; morale. A timber-framed open depot and ticket booth followed for 2007, along with the first School Days field trip; the society still hosts one local school a year for free. Doc&rsquo;s Soda Fountain, with its 1930s soda bar and new restrooms, opened for the 2013 season, and in 2019 the railroad was re-themed as the Hesston &amp; Galena Creek Narrow Gauge Railroad, styled after a 1900s logging line, as the 1911 H. K. Porter came back and the cut at Glacier Pass, the highest point, was improved. In 2022 Rick Weber finished a half-scale working model of the Tom Thumb, Peter Cooper&rsquo;s 1830 engine and the first working steam locomotive built in America, shown at the 66th Steam and Power Show.</p>
</section>
'''

gauges = [('Standard gauge', 56.5, '4 ft 8&frac12; in', 'Any American mainline, for comparison. Nothing at Hesston runs this wide.'),
          ('Narrow gauge, outer rails', 36, '3 ft', 'The wider pair on the three-rail line, for the 3 foot equipment of a 1900s-style logging railroad.'),
          ('Narrow gauge, inner rails', 24, '2 ft', 'The narrower pair on the same line, so 2 foot trains run on the same ties without a second track.'),
          ('Park railroad', 14, '14 in', 'Quarter-size amusement park and estate trains, including the Donnelley railroad from Lake Forest.'),
          ('Small train', 7.5, '7&frac12; in', 'Member-built hobby steam you ride on top of.')]
ruler = ('<section class="rtt-mp-sec amx" id="gauges" aria-labelledby="hsx-gauge-h"><h2 id="hsx-gauge-h">Track widths, side by side</h2>'
         '<p>Hesston&rsquo;s claim to fame is how many sizes of railroad share one patch of woods. The bars below are drawn to scale against an ordinary mainline track, so a child can see why the small train feels like riding a toy and the narrow gauge feels like the real thing.</p>'
         '<ul class="hsx-ruler" role="list">' + ''.join(
             f'<li><div class="hsx-ruler__t"><b>{a}</b><span>{c}</span></div><div class="hsx-ruler__bar" style="width:{round(b / 56.5 * 100, 1)}%" aria-hidden="true"></div><p>{d}</p></li>' for a, b, c, d in gauges)
         + '</ul><p class="amx-note">The museum&rsquo;s exhibits page describes the narrow gauge run as a 2 mile line; older write-ups, including our earlier version of this page, gave about two and a half miles for the loop.</p></section>\n')

grounds = f'''<section class="rtt-mp-sec amx" id="grounds" aria-labelledby="hsx-grounds-h"><h2 id="hsx-grounds-h">Sawmill, Avery and the courthouse dynamo</h2>
<p>Between rides, the rest of the campus shows what steam did before and beside the railroads. Not everything runs every weekend; the biggest machines come out on show days.</p>
<dl class="amx-roster">
<div><dt><b>Hesston Saw Mill</b><span>Hill-Curtis, 1900</span></dt><dd>A 60-inch insert tooth blade driven by a Skinner Uniflow steam engine, ripping real logs the way country mills once did.</dd></div>
<div><dt><b>Electric power plant</b><span>Allis-Chalmers engine</span></dt><dd>The light plant from the La Porte courthouse powerhouse; on special weekends it spins the dynamo for 60 kilowatts of direct current.</dd></div>
<div><dt><b>1911 Avery traction engine</b><span>Built in Peoria</span></dt><dd>One of the largest steam traction engines ever built, made for heavy farm and hauling work; runs on select weekends.</dd></div>
<div><dt><b>Traction engines and thresher</b><span>1899 to 1922</span></dt><dd>Steam tractors that pulled plows and powered threshing machines; on Labor Day weekend they thresh grain.</dd></div>
<div><dt><b>Browning steam crane</b><span>Built 1941 for the US Navy</span></dt><dd>Lifts logs onto the sawmill skidway; out of service for inspection and rebuilding when we checked.</dd></div>
<div><dt><b>D. Graham &amp; Son blacksmith shop</b><span>Open on various days</span></dt><dd>Fire, anvil and the hardware every village once made for itself.</dd></div>
<div><dt><b>Hesston Station</b><span>Western Union telegraph office</span></dt><dd>The depot where trains load, with its telegraph office.</dd></div>
<div><dt><b>The Steamworks</b><span>Indoor gallery, growing</span></dt><dd>A traditional museum space the volunteers are filling as money and hands allow.</dd></div>
</dl>
{photo(P['tractor'], 'A green vintage farm tractor with large red spoked wheels hitched to a wooden threshing machine on a gravel path under autumn trees', 'Farm power on the show grounds, hitched to a thresher.')}
</section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"').replace('two and a half mile', 'two mile')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Hesston Steam Museum">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="hsx-ways-h"><h2 id="hsx-ways-h">Summer weekends on the Galena Creek line</h2>'
        '<p>Outside December the museum is a weekend place. The grounds open at noon on Saturdays and Sundays from the May opening through October, trains start at noon and leave at frequent intervals until 5 pm Central, and you pay per ride rather than at a gate. The 2027 calendar was not posted yet on December 8, 2026; this is how the 2026 season ran.</p><ol class="amx-list" role="list">'
 + trip(9, 'dollars a ride', 'Regular operating weekends', 'Saturdays and Sundays, noon to 5 pm Central, spring through fall',
        'Open-air coach fares are $9 for ages 13 and up and $5 for children, on any of the three railroads. A newly upgraded Hesston &amp; Galena Creek parlor car is coming, with fares and charters not announced yet. Buy online ahead or at the depot.',
        fh('715109/', 'Train tickets on FareHarbor', 'amx-btn', 'regular') + '<button type="button" class="amx-btn" data-amx-alert="spring-2027">Alert me for opening day</button>')
 + trip(4, 'days in September', 'Labor Day Steam &amp; Power Show', 'In 2026: September 4 to 7',
        'The weekend the whole campus wakes up at once: traction engines, the thresher, the sawmill, the power plant and all three railroads, with smoked meats at Doc&rsquo;s and vendors on the grounds. It sells as an admission package, so it costs more than a normal Saturday.',
        fh('715779/', 'Show admission on FareHarbor', 'amx-btn', 'show') + '<button type="button" class="amx-btn" data-amx-alert="show-2027">Alert me for the 2027 show</button>')
 + trip(5, 'October weekends', 'The Hesston Ghost Train', 'October weekends, noon to 5 pm Central',
        'A ride through the haunted woods hunting for the Mad Lumberjack, with ghoulish visitors along the way. The museum calls it appropriate for children, and all three railroads run. See <a href="/blog/halloween-train-ride-indiana">Halloween train rides in Indiana</a> for more.',
        fh('715911/', 'Ghost Train on FareHarbor', 'amx-btn', 'ghost') + '<button type="button" class="amx-btn" data-amx-alert="ghost-2027">Alert me for October</button>')
 + '</ol>'
 + '<p>Themed days fill in the season. In 2026 they were National Train Day on May 9, Memorial Day weekend May 23 to 25, Father&rsquo;s Day weekend June 20 and 21, Civil War Train Raids June 27 and 28 (with loud gunfire), the Independence Celebration July 3 to 5 and Home School Day on Friday, September 4, whose field trip pass covered admission and three rides and was sold online only. Members also get a Night at the Museum evening and an open house on the 7.5-inch railroad, and birthday parties can be arranged by email.</p></section>\n')

ycal = [('January to April', 'Grounds closed to the public'),
        ('May', 'Season opens with National Train Day; weekends noon to 5 pm'),
        ('June to August', 'Weekend trains plus Memorial Day, Father&rsquo;s Day, Civil War Train Raids and the Fourth of July'),
        ('September', 'Labor Day Steam &amp; Power Show and Home School Day'),
        ('October', 'Ghost Train weekends'),
        ('November', 'A members and friends day'),
        ('December', 'Santa&rsquo;s Candy Cane Express on two weekends; 2026: December 5, 6, 12 and 13')]
opts = [('ccx-2027', 'Candy Cane Express 2027', True), ('spring-2027', 'Opening weekend 2027', False), ('show-2027', 'Steam &amp; Power Show', False),
        ('ghost-2027', 'Ghost Train', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="hsx-year-h"><h2 id="hsx-year-h">Hesston&rsquo;s calendar and ticket alerts</h2>
<p>All times at Hesston are Central, the same as Chicago, which catches out families coming from Indianapolis, Fort Wayne or Michigan on Eastern Time. On the museum&rsquo;s own calendar, colored dates mean the campus is open and green dates mean regular railroad operations.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="hsx-alert-h"><h3 id="hsx-alert-h">Hear when Hesston posts its dates</h3><p>The steam society publishes its season in one go. Tick what you want and we send a single short email when tickets for it go on sale.</p>
<fieldset><legend class="rtt-sr">Hesston events to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Rally Takes the Train, an independent family guide, keeps this list; the Hesston Steam Museum does not. Unsubscribe from any email with one click. <a href="/privacy">Our email privacy note</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="hsx-kids-h"><h2 id="hsx-kids-h">Sizing the train to the child</h2>
<ul class="amx-age" role="list"><li><b>Under 1</b><span>Free on the narrow gauge and the 14-inch train, but not allowed on the small train. Santa in the caboose works at any age.</span></li>
<li><b>1 to 3</b><span>Free on all three railroads. Start with the narrow gauge in an enclosed coach in December, then the 14-inch park train; the woods walk between them is long for little legs, so bring a stroller or wagon that handles grass and gravel.</span></li>
<li><b>4 to 8</b><span>The sweet spot: $5 a ride, Santa, cocoa and the small train you sit astride. Three rides plus the soda fountain fills an afternoon.</span></li>
<li><b>9 and up</b><span>The sawmill blade, the Avery and the Shay&rsquo;s gears. On Labor Day weekend this is the age that wants to stay until close.</span></li></ul>
<p>Doc&rsquo;s Soda Fountain serves burgers, hot dogs and wraps made to order, sundaes, splits, egg creams and hot fudge, and it is open for lunch on every operating day; some foods may contain nuts. The Depot Store gift shop stocks toy trains, shirts and pins, with a corner of Made in USA items. Friendly dogs on a leash are welcome, shoes are required everywhere, and there is no smoking near other guests or alcohol on the grounds.</p></section>
'''

MAPL = 'https://www.google.com/maps/search/?api=1&amp;query=Hesston%20Steam%20Museum%2C%201201%20E%201000%20N%2C%20La%20Porte%2C%20IN%2046350'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="hsx-before-h"><h2 id="hsx-before-h">Before you drive to 1000 North</h2>
<div class="amx-depots"><div><h3>Finding it</h3><p>The museum is at 1201 E 1000 N in Hesston, in the northern corner of La Porte County, mailing city La Porte, IN 46350. It is minutes off I-94 and the Indiana Toll Road (I-80/90), south of New Buffalo, Michigan, and about an hour east of Chicago. Rural roads, no transit. {ext(MAPL, "Open in Maps")}</p></div>
<div><h3>On a cold day</h3><p>Everything at Hesston is outdoors except the shops, the soda fountain and the caboose. Dress children for standing on a platform in the wind, bring gloves for the open cars, and plan on walking between the three railroads.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Central Time.</b> Noon at Hesston is 1 pm in Indianapolis and Detroit.</li><li><b>Parking.</b> Never a charge.</li><li><b>Tickets.</b> Book on FareHarbor ahead or buy at the depot; each railroad is its own ticket.</li><li><b>Refunds.</b> Full refund or credit with 24 hours&rsquo; notice by phone; weather cancellations by the museum are refunded.</li><li><b>Safety rules.</b> Stay off the tracks except at marked crossings, do not climb on equipment, and follow the volunteers. No drones without written permission.</li><li><b>Contact.</b> (219) 778-2783 or ted.rita@hesston.org; post goes to PO Box 831, La Porte, IN 46352.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Hours, fares and rules as the museum posts them on hesston.org and FareHarbor, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</section>
'''

support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="hsx-people-h"><h2 id="hsx-people-h">The society that keeps the fires lit</h2>
<p>The Hesston Steam Museum is owned and run by the La Porte County Historical Steam Society, a volunteer-based 501(c)(3). Its mission is to teach how steam machinery changed everyday life, through a living museum where the locomotives actually run. Members restore engines, build passenger cars, staff the depot and the soda fountain and hand-build the miniature trains; membership adds members-only evenings such as Night at the Museum.</p>
<div class="amx-trip__act">{ext(SITE + "impact", "Donate", "amx-btn")}{ext("https://welcome.civicchamps.com/apply/hesston-steam-museum/15483", "Join or volunteer", "amx-btn")}{fh("716001/", "Memberships on FareHarbor", "amx-btn", "member")}</div></section>
'''

share = ('<aside class="amx amx-share" aria-labelledby="hsx-share-h" data-ke-skip><img src="https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:750/z1rxnB1nSDOWTzByGC1t" alt="" width="750" height="454" loading="lazy" decoding="async"><div><h2 id="hsx-share-h">Sending this to the family chat?</h2><p>One link with the two Santa days, the $5 fares and the Central Time warning.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n')

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(SITE + 'ccx', "Santa&rsquo;s Candy Cane Express"), (SITE + 'plan', 'Plan Your Visit / 2026 Schedule'), (SITE + 'history', 'History'),
        (SITE + 'things-to-do', 'Exhibits'), (SITE + 'food-shopping', 'Food &amp; Shopping'), (SITE + 'ghosttrain', 'Ghost Train')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis) + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Hesston Steam Museum: {t}{NT}</a></li>' for h, t in srcs)
       + f'<li><a href="{FHB}{IT}/calendar/2026/12/{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Santa&rsquo;s Candy Cane Express on FareHarbor{NT}</a></li>'
       + '</ul><p>Dates, open days, fares and rules come from the museum&rsquo;s own pages and its FareHarbor listings, read December 8, 2026. History is from the museum&rsquo;s History page, with a few details first found on Wikipedia. Photos are the museum&rsquo;s own, from its website and FareHarbor listings.</p></details>')

FAQ = [
 ('Does the Hesston Steam Museum have a Christmas train in 2026?', f'Yes. Santa&rsquo;s Candy Cane Express ran December 5 and 6 and runs again Saturday, December 12 and Sunday, December 13, 2026, with trains at frequent intervals from noon to 4 pm Central. Santa waits in a real railroad caboose. Both remaining days were open on FareHarbor on December 8. <a href="{RIDE_PAGE}">Our Candy Cane Express guide</a> has more.'),
 ('How much are Hesston Steam Museum tickets?', 'There is no admission charge for the Candy Cane Express and parking is free. Each train ride is a separate ticket: $9 for ages 13 and up, $5 for children 4 to 12 and free for 3 and under, on any of the three railroads. Regular summer weekends use the same $9 and $5 open-air coach fares; special events such as the Labor Day show are priced on their own.'),
 ('What are the Hesston Steam Museum hours?', 'On regular operating days the museum is open weekends from noon to 5 pm Central, from its May opening through October, plus special event days. During Santa&rsquo;s Candy Cane Express trains run from noon to 4 pm. The museum is closed on dates not colored on its calendar at hesston.org/plan.'),
 ('Can you ride a train at the Hesston Steam Museum?', 'Yes, riding is the point. Three railroads run: the Hesston &amp; Galena Creek narrow gauge on a three-rail line for 24-inch and 36-inch equipment, a 14-inch vintage amusement steam train with quarter-size engines, and a 7.5-inch gauge small train built by members, each running about a mile or two through the woods.'),
 ('Is it Hesston or Heston?', 'The museum and the community are spelled Hesston, with two s&rsquo;s. Plenty of people search for the Heston train or Heston steam museum; it is the same place, at 1201 E 1000 N near La Porte, Indiana.'),
 ('What time zone is the Hesston Steam Museum in?', 'Central Time, the same as Chicago. La Porte County is one of the Indiana counties on Central Time, so noon at Hesston is 1 pm in Indianapolis, Fort Wayne and most of Michigan.'),
 ('What is the Hesston Steam and Power Show?', 'The museum&rsquo;s biggest annual event, held over Labor Day weekend; in 2026 it ran September 4 to 7. Traction engines built between 1899 and 1922 work in the field, the threshing machine processes grain, and the sawmill, power plant and trains all run. It grew out of the first threshermen&rsquo;s reunion in 1957.'),
 ('Can toddlers and babies ride the trains at Hesston?', 'Children 3 and under ride free. Babies under 1 and expectant mothers may not ride the small train, the museum&rsquo;s smallest railroad, but can ride the larger ones. The grounds are big and outdoors, so bring a stroller or wagon that handles grass and gravel.'),
 ('Is there food at the Hesston Steam Museum?', 'Yes. Doc&rsquo;s Soda Fountain, with a 1930s soda bar, serves burgers, hot dogs, wraps, sundaes, shakes and hot cocoa, and is open for lunch on every operating day. Some foods may contain nuts. The Depot Store sells toy trains and gifts.'),
 ('Are dogs allowed at the Hesston Steam Museum?', 'Friendly dogs are allowed if they stay on a leash at all times and do not make other guests uncomfortable. Shoes are required for people everywhere on the grounds, including the grass.'),
 ('What happened in the 1985 fire at the Hesston Steam Museum?', 'On May 26, 1985 a fire destroyed most of the large railroad equipment, including nine cars, the Henschel locomotive and a diesel, and badly damaged the Shay, Porter and India locomotives, about $2.5 million in damage. Members kept trains running that season with gasoline engines, had the India steaming 89 days after digging it out in 1986, and bought four German narrow gauge engines in 1987.'),
 ('When was the Hesston Steam Museum founded?', 'The La Porte County Threshermen held their first show and reunion in 1957. The La Porte County Historical Steam Society was chartered as a nonprofit on December 16, 1968, absorbing the original club, and weekend train service began in 1969.'),
 ('What is the Shay at the Hesston Steam Museum?', 'Shay No. 7 is a geared logging steam locomotive. Members dedicated its first restoration on August 30, 1975; it was badly damaged in the 1985 fire and sat for 21 years before a volunteer crew led by Ted Rita had it steaming again for the 50th Steam &amp; Power Show.'),
 ('What is the Tom Thumb model at Hesston?', 'A half-scale working model of the Tom Thumb, Peter Cooper&rsquo;s 1830 locomotive and the first working steam engine built in America. Rick Weber completed it in 2022 and it was shown at the 66th Steam and Power Show. Ask on your visit whether it is out.'),
 ('Does the Hesston Steam Museum offer field trips?', 'Yes. Home School Day (Friday, September 4 in 2026) sold a field trip pass with admission and three rides, online only. Since 2007 the volunteers have also hosted one local school a year on a free School Days STEM trip. For other groups or birthdays, email the museum.'),
 ('How big is the Hesston Steam Museum?', 'It covers 155 acres. The first twenty-two acres, bought in the 1950s, are still the main campus; the rest was bought between 1965 and 1968 with Elliott Donnelley&rsquo;s help. Four track gauges run on three railroads, alongside the sawmill, power plant and traction engines.'),
 ('How can I volunteer at or donate to the Hesston Steam Museum?', 'The museum is run by volunteers of the La Porte County Historical Steam Society, a 501(c)(3). Apply through the Join Us link on hesston.org, donate online or by PayPal, or write to PO Box 831, La Porte, IN 46352. Memberships are sold on FareHarbor and at the museum.'),
 ('What train museums are near the Hesston Steam Museum?', 'The National New York Central Railroad Museum in Elkhart and the Hoosier Valley Railroad Museum in North Judson are each about 37 miles away, the Wabash Railroad Museum in Decatur, Michigan, about 44, and Chicago&rsquo;s Pullman National Historical Park about 48.'),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Hesston Steam Museum and the Candy Cane Express: <em>{len(FAQ)} questions</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Candy Cane Express"), ("story", "How it began"), ("fire", "The 1985 fire"), ("gauges", "Track widths"), ("grounds", "Sawmill and engines"),
    ("trips", "Summer weekends"), ("year", "Calendar and alerts"), ("kids", "By age"), ("before", "Getting there"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
STN = {"@type": "Place", "name": "Hesston Steam Museum", "address": {"@type": "PostalAddress", "streetAddress": "1201 E 1000 N", "addressLocality": "La Porte", "addressRegion": "IN", "postalCode": "46350", "addressCountry": "US"}}
FHU = f'https://fareharbor.com/embeds/book/hesston/items/{IT}/calendar/2026/12/'
def tt(idk, name, desc, url, offers, dur=None):
    n = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families", "itinerary": STN, "offers": offers}
    if dur: n["duration"] = dur
    return n
trips = [
 tt('candy-cane-express', "Santa's Candy Cane Express", 'Christmas days at the Hesston Steam Museum: visit Santa in a real railroad caboose, hot cocoa at Doc\'s Soda Fountain, and rides on the narrow gauge, the 14-inch vintage amusement steam train and the small train. No admission, free parking. 2026: December 5, 6, 12 and 13, trains at frequent intervals noon to 4 pm Central.', FHU,
    {"@type": "AggregateOffer", "lowPrice": 0, "highPrice": 9, "priceCurrency": "USD", "url": FHU, "availability": "https://schema.org/InStock", "description": "Per ride: $9 ages 13+, $5 ages 4 to 12, free 3 and under"}),
 tt('weekend-trains', 'Weekend train rides at Hesston', 'Rides on three steam railroads, the Hesston & Galena Creek narrow gauge, the 14-inch amusement steam train and the 7.5-inch small train, on weekends from noon to 5 pm Central, May through October.', SITE + 'plan',
    {"@type": "AggregateOffer", "lowPrice": 0, "highPrice": 9, "priceCurrency": "USD", "url": SITE + 'plan', "availability": "https://schema.org/PreOrder", "description": "Open-air coach: $9 ages 13+, $5 children"}),
 tt('ghost-train', 'The Hesston Ghost Train', 'October weekend rides through the haunted woods in search of the Mad Lumberjack, noon to 5 pm Central, suitable for children.', SITE + 'ghosttrain',
    {"@type": "Offer", "url": SITE + 'ghosttrain', "availability": "https://schema.org/PreOrder"}),
]
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        n['description'] = 'A 155-acre living history steam museum in Hesston, La Porte County, Indiana, run by volunteers of the La Porte County Historical Steam Society since 1957, with three railroads on four track gauges (a three-rail 24 and 36 inch narrow gauge line, a 14-inch amusement steam railroad and a 7.5-inch small train), a 1900 steam sawmill, a power plant, traction engines, Doc\'s Soda Fountain and Santa\'s Candy Cane Express in December.'
        n['foundingDate'] = '1957'
        n['telephone'] = '+1-219-778-2783'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "12:00", "closes": "17:00", "description": "Central Time; operating weekends from May through October plus special event days; Candy Cane Express December 12 and 13, 2026, noon to 4 pm"}]
        n['priceRange'] = '$0 to $9 per ride'
        n['isAccessibleForFree'] = False
        n['publicAccess'] = True
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Train rides", "$9 ages 13 and up, $5 children, 3 and under free, per ride on any of three railroads"),
            ("Santa's Candy Cane Express 2026", "December 5, 6, 12 and 13, noon to 4 pm Central; no admission charge; free parking"),
            ("Track gauges", "36 in and 24 in (three-rail dual gauge), 14 in, 7.5 in"),
            ("Time zone", "Central Time"),
            ("Dogs", "Friendly dogs on a leash allowed"),
            ("Small train limits", "Children under 1 and expectant mothers may not ride")]]
        n['image'] = [P['double'][0], P['depot'][0], P['tractor'][0]]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if n.get('@id') == U + '#operator':
        n['foundingDate'] = '1968-12-16'
        n['nonprofitStatus'] = 'https://schema.org/Nonprofit501c3'
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .hsx-board", "#christmas .amx-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Hesston Steam Museum, Hesston Steam Museum tickets, Hesston train rides, Heston train museum, Santa's Candy Cane Express, Hesston Christmas train, Hesston Steam and Power Show, La Porte Indiana steam train, Indiana Christmas train"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips
def types(x):
    if isinstance(x, dict):
        t = x.get('@type'); yield from ([t] if isinstance(t, str) else (t or []))
        for v in x.values(): yield from types(v)
    elif isinstance(x, list):
        for v in x: yield from types(v)
assert 'Event' not in list(types(ld))
LDS = json.dumps(ld, ensure_ascii=False)
LD = '<script type="application/ld+json">' + LDS.replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
FONT = between(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
CSS = between(AM, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
JS = between(AM, '<script id="amx-js">', '</script>')
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={"ccx-2027":"Candy Cane Express 2027","spring-2027":"Opening weekend 2027","show-2027":"Steam & Power Show","ghost-2027":"Ghost Train"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Hesston Steam Museum: Santa\'s Candy Cane Express, three steam railroads and fares"'),
             ('"arkansas-missouri"', '"hesston-steam"'), ('"amx-1"', '"amx-hesston-1"'), ('"ar-springdale"', '"in-hesston"'),
             ('"Arkansas & Missouri Railroad"', '"Hesston Steam Museum"'), ('"Springdale"', '"La Porte"'), ('"Arkansas"', '"Indiana"'),
             ('"Pick at least one trip."', '"Tick at least one event."'),
             ('"The trips, cars and fares for the A&M train: "', '"Santa days, ride fares and Central Time tips for the Hesston Steam Museum: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-hsx">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .hsx-board>li>span{display:flex;flex-wrap:wrap;gap:8px}
.rtt-post.rtt-post.amx-page .hsx-board .hsx-gone{opacity:.55;background:transparent;border-style:dashed;cursor:default}
.rtt-post.rtt-post.amx-page .amx .hsx-board a.amx-chip.hsx-open,.rtt-post.rtt-post.amx-page .amx .hsx-board a.amx-chip.hsx-open:visited{background:#1f3326!important;color:#fff!important;border-color:#1f3326!important;font-weight:700}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-tbl table{table-layout:fixed}
.rtt-post.rtt-post.amx-page .amx-tbl th,.rtt-post.rtt-post.amx-page .amx-tbl td{min-width:0;overflow-wrap:anywhere}
.rtt-post.rtt-post.amx-page ul.hsx-ruler{list-style:none;margin:18px 0;padding:0!important;display:grid;gap:14px}
.rtt-post.rtt-post.amx-page ul.hsx-ruler>li{padding:12px 14px!important;background:var(--tint);border-radius:12px;margin:0}
.rtt-post.rtt-post.amx-page .hsx-ruler__t{display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap}
.rtt-post.rtt-post.amx-page .hsx-ruler__t b{font-weight:800;color:var(--ink)}
.rtt-post.rtt-post.amx-page .hsx-ruler__t span{font-weight:800;color:var(--red);font-variant-numeric:tabular-nums}
.rtt-post.rtt-post.amx-page .hsx-ruler__bar{height:14px;margin:8px 0 6px;border-top:4px solid var(--ink);border-bottom:4px solid var(--ink);background:repeating-linear-gradient(90deg,#b8862a 0 6px,transparent 6px 18px);min-width:24px;max-width:100%;box-sizing:border-box}
.rtt-post.rtt-post.amx-page ul.hsx-ruler>li p{margin:0;font-size:15px;line-height:1.5}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + ruler + grounds + only2 + dm2 + ways + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-indiana"><span aria-hidden="true">&larr;</span> All train museums in Indiana</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', 'barnesandnoble', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
assert ' - ' not in vis, vis[vis.index(' - ') - 80: vis.index(' - ') + 20]
for m in re.findall(r'<a [^>]*href="https://fareharbor[^"]*"[^>]*>', NEW):
    assert 'asn=fhdn' in m and 'target="_blank"' in m and 'noopener sponsored' in m and 'data-ke-skip' in m and 'data-no-rbo' in m, m
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), NEW.count('asn=fhdn'), len(FAQ))
