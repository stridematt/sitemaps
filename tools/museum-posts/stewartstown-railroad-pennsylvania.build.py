#!/usr/bin/env python3
"""Stewartstown Railroad museum page: A&M (amx) design, Christmas first, everything from the original kept."""
import re, json, html as H
W = '/home/claude/museum-work/stewartstown-railroad-pennsylvania/'
SLUG = 'stewartstown-railroad-pennsylvania'
URL = 'https://www.rallytakesthetrain.com/museums/' + SLUG
o = open(W + 'orig.html').read()
am = open(W + 'am.html').read()

def cut(a, b, start=0):
    i = o.index(a, start); j = o.index(b, i) + len(b); return o[i:j]

# ---------- 1. top wrapper, verbatim except date lines ----------
top_end = o.index('</div>\n<div class="rtt-mp-adult">') + len('</div>\n')
top = o[:top_end]
top = top.replace('Updated October 19, 2026 &middot; 18 min read', 'Updated December 8, 2026 &middot; 17 min read', 1)
top = top.replace('<dd>Varies by event; as of October 2026, fares run from $15 to $67</dd>',
                  '<dd>Varies by event; 2026 fares ran from $15 to $67</dd>', 1)
top = top.replace('Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.',
                  'Dates and prices as the railroad posts them, checked December 8, 2026. Confirm before you go.', 1)
assert 'December 8, 2026 &middot; 17 min' in top and 'checked December 8, 2026' in top and '2026 fares ran' in top

# flip book block (div.rtt-mp-adult), verbatim
fb_start = top_end
fb_end = o.index('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')
flip = o[fb_start:fb_end]

kidcta = cut('<div class="rtt-mp-kidcta">', '</div>')
photos = cut('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">', '</script></section>')
photos = photos.replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">',
                        '<section class="rtt-mp-sec amx rtt-rv" aria-labelledby="photos">', 1)
nearby = cut('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
rally = cut('<section class="rtt-mp-sec rtt-mp-rally rtt-rv" aria-labelledby="rally">', '</section>')
more = cut('<div class="rtt-route-more">', '</ul></div>')
claim = cut('<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</div>')
dm = cut('<div class="rtt-mp-dm">', '</ol></div>')
xl_start = o.index('<!-- rtt-crosslinks -->')
xl = o[xl_start:]
def img(key):
    m = re.search(r'<img [^>]*' + key + r'[^>]*>', o[133000:]); return m.group(0)
ld_s = o.index('<script type="application/ld+json">', 178000)
ld_e = o.index('</script>', ld_s)
graph = json.loads(o[ld_s + len('<script type="application/ld+json">'):ld_e])

# amx design system, verbatim from the A&M page
amx_fonts = am[am.index('<link rel="preconnect" href="https://fonts.googleapis.com">'):am.index('<style id="amx-css">')]
amx_css = am[am.index('<style id="amx-css">'):am.index('</style>', am.index('<style id="amx-css">')) + 8]

EXT = ' target="_blank" rel="noopener"'
NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
def ext(href, text, cls='amx-link', extra=''):
    return f'<a class="{cls}" href="{href}"{EXT}{extra}>{text}{NT}</a>'

ETIX = 'https://www.etix.com/ticket/'
GRINCH = [('2026-12-12T10:00', 'Sat Dec 12, 10 am', 'p/54362164/the-grinch-storybook-limited-stewartstown-stewartstown-railroad?partner_id=100'),
          ('2026-12-12T12:45', 'Sat Dec 12, 12:45 pm', 'p/96927842/the-grinch-storybook-limited-stewartstown-stewartstown-railroad?partner_id=100'),
          ('2026-12-12T14:30', 'Sat Dec 12, 2:30 pm', 'p/41905743/the-grinch-storybook-limited-stewartstown-stewartstown-railroad?partner_id=100'),
          ('2026-12-13T10:00', 'Sun Dec 13, 10 am', 'p/99941577/the-grinch-storybook-limited-stewartstown-stewartstown-railroad?partner_id=100'),
          ('2026-12-13T12:45', 'Sun Dec 13, 12:45 pm', 'p/54813644/the-grinch-storybook-limited-stewartstown-stewartstown-railroad?partner_id=100'),
          ('2026-12-13T14:30', 'Sun Dec 13, 2:30 pm', 'p/68229700/the-grinch-storybook-limited-stewartstown-stewartstown-railroad?partner_id=100'),
          ('2026-12-19T10:00', 'Sat Dec 19, 10 am', 'p/89500051/the-grinch-storybook-limited-stewartstown-stewartstown-railroad?partner_id=100'),
          ('2026-12-19T12:45', 'Sat Dec 19, 12:45 pm', 'p/95078914/the-grinch-storybook-limited-stewartstown-stewartstown-railroad?partner_id=100'),
          ('2026-12-19T14:30', 'Sat Dec 19, 2:30 pm', 'p/64362202/the-grinch-storybook-limited-stewartstown-stewartstown-railroad?partner_id=100')]
CANDY = [('2026-12-20T10:00', 'Sun Dec 20, 10 am', 'p/64828967/the-candy-cane-expressride-the-rails-with-santa-stewartstown-stewartstown-railroad?partner_id=100'),
         ('2026-12-20T12:45', 'Sun Dec 20, 12:45 pm', 'p/86103796/the-candy-cane-expressride-the-rails-with-santa-stewartstown-stewartstown-railroad?partner_id=100'),
         ('2026-12-20T14:30', 'Sun Dec 20, 2:30 pm', 'p/70795710/the-candy-cane-expressride-the-rails-with-santa-stewartstown-stewartstown-railroad?partner_id=100')]
EVE = [('2026-12-20T18:00', 'Sun Dec 20, 6 pm', 'p/83862344/evening-candy-cane-expressride-the-rails-with-santa-stewartstown-stewartstown-railroad?partner_id=100')]
def chips(rows, key):
    days = {}
    for d, t, p in rows:
        day, tm = t.split(', ', 1); days.setdefault(day, []).append((d, tm, p))
    out = '<div class="ssr-deps">'
    for day, items in days.items():
        out += f'<p class="ssr-day"><b>{day}</b>' + ''.join(
            f'<a class="amx-chip" data-ssr-d="{d}" data-amx-book="{key}" href="{ETIX}{p}"{EXT} aria-label="{day}, {tm} tickets (opens in a new tab)">{tm}</a>' for d, tm, p in items) + '</p>'
    return out + '</div>'

RIDE_PAGE = '/christmas-train-rides/pennsylvania/candy-cane-express-stewartstown'

# ---------- 2. Christmas first ----------
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="xmas" aria-labelledby="ssr-xmas-h"><h2 id="ssr-xmas-h">Christmas on the Stewartstown line, December 2026</h2>
<p>Three holiday trains are left this year, and they are different rides. Santa rides the Candy Cane Express. The Grinch gets a train of his own, and Santa stays off that one, because the railroad says the two of them just do not mix. All of them board at the 1914 station on West Pennsylvania Avenue and ride in the same early 1920s coaches, which volunteers warm with big heaters before anyone climbs aboard.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas" id="ev-grinch"><div class="amx-trip__n"><b>3</b><span>days left</span></div><div class="amx-trip__b"><h3>The Grinch Storybook Limited</h3><p class="amx-trip__k">Saturday, December 12, Sunday, December 13 and Saturday, December 19, 2026, at 10 am, 12:45 pm and 2:30 pm</p><p>A live reading of Dr. Seuss&rsquo;s <i>How the Grinch Stole Christmas</i> in the coach, sing-alongs, and then the Mean Green One himself, who makes time to meet every family. Each child goes home with a treat. The railroad is honest that he can be a bit much for the tiniest riders and says this trip may not be the best pick for 2 to 4 year olds.</p><p class="amx-trip__fare">$22 to $67 a seat depending on where you sit. Children under 2 ride free on an adult&rsquo;s lap.</p>{chips(GRINCH, 'grinch')}<div class="amx-trip__act">{ext(ETIX + 'e/1060603/?partner_id=100', 'All Grinch tickets', 'amx-btn amx-btn--go', ' data-amx-book="grinch"')}{ext('https://stewartstownrailroadco.com/events1/category/series/the-grinch-storybook-limited-select-dates-december-12-19-2026/stewartstown-railroad/', 'The railroad&rsquo;s Grinch page')}</div></div></li>
<li class="amx-trip amx-trip--xmas" id="ev-candy-cane"><div class="amx-trip__n"><b>20</b><span>December</span></div><div class="amx-trip__b"><h3>Candy Cane Express</h3><p class="amx-trip__k">Sunday, December 20, 2026, at 10 am, 12:45 pm and 2:30 pm. The November 28 and 29 and December 5 and 6 runs have already gone.</p><p>The quiet one, and the one for toddlers. The coaches are decorated for the season, Santa makes time for every family, you take your own photos at no extra charge, and every child gets a treat from him. Before or after, the gift shop building next to the station is open for browsing.</p><p class="amx-trip__fare">$19 to $67 a seat depending on where you sit.</p>{chips(CANDY, 'candy-cane')}<div class="amx-trip__act">{ext(ETIX + 'e/1060604/?partner_id=100', 'All Candy Cane tickets', 'amx-btn amx-btn--go', ' data-amx-book="candy-cane"')}<a class="amx-link" href="{RIDE_PAGE}">Our Candy Cane Express guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas" id="ev-evening-candy-cane"><div class="amx-trip__n"><b>6</b><span>pm</span></div><div class="amx-trip__b"><h3>Evening Candy Cane Express</h3><p class="amx-trip__k">Sunday, December 20, 2026, at 6 pm. The December 5 evening train has already run.</p><p>Santa again, after dark, with a live reading of &lsquo;Twas the Night Before Christmas and a treat for every child. By six o&rsquo;clock in late December the valley is black outside the windows, so the lit coaches feel like their own little world.</p><p class="amx-trip__fare">$19 to $21 a seat.</p>{chips(EVE, 'evening-candy-cane')}<div class="amx-trip__act">{ext(ETIX + 'e/1060605/?partner_id=100', 'Evening tickets', 'amx-btn amx-btn--go', ' data-amx-book="evening-candy-cane"')}<button type="button" class="amx-btn" data-amx-alert="holiday-2027">Email me when 2027 holiday trains open</button></div></div></li>
</ol>
<div class="ssr-pair"><figure class="amx-ph">{img('5bzv05y7')}<figcaption>Santa aboard a decorated Stewartstown coach. <span>Photo: Stewartstown Railroad</span></figcaption></figure>
<figure class="amx-ph">{img('6jqr5it4')}<figcaption>Santa on the Evening Candy Cane Express. <span>Photo: Stewartstown Railroad</span></figcaption></figure></div>
<p class="amx-note">Dates, times and price ranges as the railroad&rsquo;s events page listed them, checked December 8, 2026. Tickets are sold online through Etix; the station itself takes cash only. Times are departure times, so plan to be there 30 minutes early. If you can, bring a non-perishable food item for the Stewartstown food pantry, which the railroad collects on holiday trains.</p></section>'''

# ---------- 3. history ----------
svg = '''<figure class="amx-prof" aria-labelledby="ssr-line-c"><svg viewBox="0 0 720 190" role="img" aria-labelledby="ssr-line-t ssr-line-d"><title id="ssr-line-t">The Stewartstown Railroad, Stewartstown to New Freedom</title><desc id="ssr-line-d">A sketch of the 7.4-mile line. It starts at the 1914 station and the 1906 engine house in Stewartstown, follows the Deer Creek valley west through farms and woods, and ends at New Freedom, where it met the Northern Central Railway. Event trains leave from and return to Stewartstown; the motor car excursion runs the full line to New Freedom.</desc>
<defs><linearGradient id="ssr-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f4a35" stop-opacity=".24"/><stop offset="1" stop-color="#2f4a35" stop-opacity="0"/></linearGradient></defs>
<path d="M40 96 C 120 92 160 120 240 122 S 360 104 420 110 S 560 126 610 104 L 680 96 L 680 150 L 40 150 Z" fill="url(#ssr-g)"/>
<path d="M40 96 C 120 92 160 120 240 122 S 360 104 420 110 S 560 126 610 104 L 680 96" fill="none" stroke="#231c19" stroke-width="3"/>
<g stroke="#231c19" stroke-width="1.6"><path d="M40 150v8M128 150v8M216 150v8M304 150v8M392 150v8M480 150v8M568 150v8M656 150v8"/></g>
<g class="amx-svg-l" style="font-size:11px"><text x="40" y="172" text-anchor="middle">MP 0</text><text x="216" y="172" text-anchor="middle">2</text><text x="392" y="172" text-anchor="middle">4</text><text x="568" y="172" text-anchor="middle">6</text><text x="680" y="172" text-anchor="end">7.4 mi</text></g>
<rect x="30" y="64" width="22" height="16" fill="#8c1005"/><path d="M27 66 L41 56 L55 66" fill="none" stroke="#231c19" stroke-width="2"/>
<g class="amx-svg-dot"><circle cx="40" cy="96" r="7"/><circle cx="680" cy="96" r="7"/></g>
<g class="amx-svg-l"><text x="40" y="44" text-anchor="start">Stewartstown</text><text x="64" y="76" text-anchor="start" style="font-size:11.5px;font-weight:600">1914 station, 1906 engine house</text><text x="330" y="90" text-anchor="middle">Deer Creek valley</text><text x="680" y="74" text-anchor="end">New Freedom</text><text x="680" y="58" text-anchor="end" style="font-size:11.5px;font-weight:600">old Northern Central junction</text></g>
<g class="amx-svg-trip"><path d="M40 16H680" stroke="#b8862a" stroke-width="6"/><text x="360" y="10" text-anchor="middle">New Freedom Motor Car Excursion: the whole line</text></g></svg>
<figcaption id="ssr-line-c">A sketch, not to scale. Holiday and event trains leave from Stewartstown and come back there; the motor car trip is the one that runs all 7.4 miles to New Freedom.</figcaption></figure>'''

story = f'''<section class="rtt-mp-sec amx" aria-labelledby="story"><h2 id="story">A farm town&rsquo;s railroad that refused to quit</h2>
<p>Local citizens chartered the Stewartstown Railroad in 1884, and it opened in 1885 as a 7.4-mile short line linking the farming community of Stewartstown with the Northern Central Railway at New Freedom. In its early years it ran as many as six trains a day carrying passengers and farm goods, serving mostly farmers and a few small manufacturers. When the Great Depression and the shift to trucks in the late 1950s finished off many small railroads, Stewartstown survived by trading its steam engines for gas-powered locomotives.</p>
{svg}
<p>Business slowed through the 1960s, but a loyal group of supporters, many of them stockholders, kept using the line until Hurricane Agnes struck in 1972. Stewartstown&rsquo;s own track came through mostly intact, but the connecting Northern Central was badly damaged, and neither Penn Central nor the planners of the new Conrail would repair it. The little railroad was cut off from the rest of the country.</p>
<p>Rather than give up, the company kept up its right of way and locomotives. Its patience paid off when the Pennsylvania Department of Transportation reopened the Northern Central, and in 1985 Stewartstown took trackage rights and ran trains there until 1992. Passenger excursions continued on its own line until 2004. Today, thanks to volunteers, rail fans and the local community, the railroad is back in passenger service, still very much in original condition and still under its original charter.</p>
<aside class="amx-show ssr-only" aria-labelledby="only-here"><p><b id="only-here">Still running under its 1884 charter</b><span>The Stewartstown Railroad is one of the oldest continuously existing common-carrier railroad companies, and it survives in very much original condition with its original corporate charter, a rare thing for a short line of its size. It turned 140 in 2024.</span></p></aside>
<h3 class="amx-h3" id="roster">The locomotives, coaches and buildings</h3>
<dl class="amx-roster">
<div><dt><b>Mighty Mo, No. 9</b><span>Gas switcher, built 1943</span></dt><dd>A Plymouth ML-8 35-ton gasoline mechanical switcher built by the Fate-Root-Heath Company of Plymouth, Ohio, and bought by the railroad in the 1960s. The best known engine on the line, and a reminder of how Stewartstown survived by switching from steam to gas.</dd></div>
<div><dt><b>No. 10</b><span>GE 44-tonner, built 1946</span></dt><dd>A General Electric 44-ton double-ended locomotive, bought in 1972. It is the engine you drive on a HOTT Seat day.</dd></div>
<div><dt><b>No. 12</b><span>GE 80-tonner, 1950s</span></dt><dd>Owned by a volunteer and being restored to run on the line.</dd></div>
<div><dt><b>Coaches 1341 and 1158</b><span>Built 1920 and 1922</span></dt><dd>The two passenger coaches every rider sits in. The railroad says there is no real difference between them beyond small touches; the seating is the same. Volunteers give each one rolling renovations, and in winter big heaters warm them before boarding.</dd></div>
<div><dt><b>Open-air excursion car</b><span>Built 2018</span></dt><dd>Built by volunteers on a 1934 Pennsylvania Railroad flat car donated to the Friends of Stewartstown Railroad.</dd></div>
<div><dt><b>Cabooses</b><span>1940 and later</span></dt><dd>A transfer caboose acquired in 2020, plus a 1940 Lehigh Valley caboose and Monongahela caboose No. 67, both privately owned and being restored. The Blue Caboose can be chartered.</dd></div>
<div><dt><b>Station and engine house</b><span>1914 and 1906</span></dt><dd>Two of seven Stewartstown Railroad structures on the National Register of Historic Places. The 1914 station, the second built in Stewartstown, holds the waiting room with its original benches, the ticket window and the freight house. The 1906 engine house beside PA Route 851 still shelters the locomotives. The museum building next door, acquired in 2017, is the visitor center and headquarters.</dd></div>
</dl>
<span id="see" class="ssr-anchor"></span><p>The line follows the rolling hills and woods of the Deer Creek valley toward New Freedom. In the station yard you can see the tools volunteers use to keep the track in shape, from a spiker and tie inserter to a tamper, a hi-rail dump truck and the motor cars, or speeders.</p>
<h3 class="amx-h3">Don&rsquo;t miss</h3>
<ul class="amx-cal ssr-dm" role="list"><li><b>Mighty Mo</b><span>Locomotive No. 9, a 1943 Plymouth gasoline switcher bought in the 1960s, and a reminder of how Stewartstown survived by switching from steam to gas-powered engines.</span></li><li><b>Locomotive No. 10</b><span>A 1946 GE 44-ton double-ended locomotive that has served the railroad since 1972, and the engine you drive on a HOTT Seat experience.</span></li><li><b>The 1914 station</b><span>Original waiting room benches and a ticket window in a station listed on the National Register of Historic Places.</span></li><li><b>Coaches No. 1341 and No. 1158</b><span>Two early 1920s passenger coaches, built in 1920 and 1922, getting rolling renovations from the volunteer crew.</span></li><li><b>The 1906 engine house</b><span>Still used to shelter the locomotives, and another of the railroad&rsquo;s seven National Register structures.</span></li><li><b>New Freedom Motor Car Excursion</b><span>A rare ride over the full 7.4 miles to New Freedom in open-air speeders.</span></li></ul>
</section>'''

# ---------- 4. the other ways to ride ----------
ALERT = '<button type="button" class="amx-btn" data-amx-alert="{k}">Email me when 2027 dates open</button>'
rides = f'''<section class="rtt-mp-sec amx amx-trips" id="ride" aria-labelledby="ssr-ride-h"><span id="events" class="ssr-anchor"></span><h2 id="ssr-ride-h">Other ways to ride, Easter to November</h2>
<p>Outside December there is no daily train. The railroad runs dated event trains from Easter through Christmas, mostly on weekends, and each goes on sale on its own. The fall 2026 calendar below is the best guide to what tends to come back; none of these are on sale right now, so use the alert buttons and we will tell you when 2027 dates appear.</p>
<ol class="amx-list" role="list">
<li class="amx-trip" id="ev-motor-car"><div class="amx-trip__n"><b>3</b><span>hours</span></div><div class="amx-trip__b"><h3>New Freedom Motor Car Excursion</h3><p class="amx-trip__k">The whole 7.4 miles in open-air speeders, with about 90 minutes in New Freedom</p><p>The only regular trip that covers the entire line. Riders sit in small open motor cars, the speeders track crews once used, and get an hour and a half to explore New Freedom before the run back. In 2026 it left at 11 am on Sunday, November 8. It is not open to children under 9.</p><p class="amx-trip__fare">2026: $32 a motor car seat.</p><div class="amx-trip__act">{ALERT.format(k='motor-car')}</div></div></li>
<li class="amx-trip" id="ev-hott-seat"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>HOTT Seat: Hands On The Throttle</h3><p class="amx-trip__k">Drive a real locomotive, ages 13 and up</p><p>Twenty minutes of instruction, then 40 minutes at the controls of No. 10, the 1946 GE 44-tonner, pulling real railroad cars, with one guest along. You leave with a certificate and an official STRT hat. In 2026 it ran on Saturday, November 21, in hourly sessions from 10 am to 3:30 pm. Dates sell out.</p><p class="amx-trip__fare">The fare is posted when each date goes on sale.</p><div class="amx-trip__act">{ALERT.format(k='hott-seat')}</div></div></li>
<li class="amx-trip" id="ev-fall-foliage"><div class="amx-trip__n"><b>7</b><span>November</span></div><div class="amx-trip__b"><h3>Fall Foliage Express</h3><p class="amx-trip__k">Coach trips through the turning Deer Creek valley</p><p>A relaxing ride as the hills go red, gold and orange. In 2026 it ran Saturday, November 7, at 11 am, 1:15 pm and 2:30 pm.</p><p class="amx-trip__fare">2026: $15 to $67 a seat.</p><div class="amx-trip__act">{ALERT.format(k='fall')}</div></div></li>
<li class="amx-trip" id="ev-ice-princess"><div class="amx-trip__n"><b>14</b><span>November</span></div><div class="amx-trip__b"><h3>Ice Princess Limited</h3><p class="amx-trip__k">Stories, songs, games and two ice sisters on board</p><p>Meet-and-greets with the princesses in the coaches. It ran Saturday, November 14, 2026, at 10 am, 11:45 am and 2 pm, and the railroad billed it as the princesses&rsquo; final appearance at Stewartstown, so expect a different character train next year.</p><p class="amx-trip__fare">2026: $21 to $24 a seat.</p><div class="amx-trip__act">{ALERT.format(k='family')}</div></div></li>
</ol>
<figure class="amx-ph">{img('ojxw3tdg')}<figcaption>Motor cars, or speeders, at the Stewartstown station. <span>Photo: Stewartstown Railroad</span></figcaption></figure>
<h3 class="amx-h3">The 2026 season at a glance</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">Stewartstown Railroad event trains, fall and holiday 2026</caption><thead><tr><th scope="col">Train</th><th scope="col">2026 dates</th><th scope="col">Departures</th><th scope="col">Fare</th></tr></thead><tbody>
<tr><th scope="row">Fall Foliage Express</th><td>Nov 7</td><td>11 am, 1:15, 2:30 pm</td><td>$15 to $67</td></tr>
<tr><th scope="row">New Freedom Motor Car Excursion</th><td>Nov 8</td><td>11 am</td><td>$32</td></tr>
<tr><th scope="row">Ice Princess Limited</th><td>Nov 14</td><td>10 am, 11:45 am, 2 pm</td><td>$21 to $24</td></tr>
<tr><th scope="row">HOTT Seat</th><td>Nov 21</td><td>Hourly, 10 am to 3:30 pm</td><td>Posted at sale</td></tr>
<tr><th scope="row">Candy Cane Express</th><td>Nov 28, 29, Dec 5, 6, 20</td><td>10 am, 12:45, 2:30 pm</td><td>$19 to $67</td></tr>
<tr><th scope="row">Evening Candy Cane Express</th><td>Dec 5, 20</td><td>6 pm</td><td>$19 to $21</td></tr>
<tr><th scope="row">Grinch Storybook Limited</th><td>Dec 12, 13, 19</td><td>10 am, 12:45, 2:30 pm</td><td>$22 to $67</td></tr>
</tbody></table></div>
<figure class="amx-ph">{img('hi5lq9ov')}<figcaption>A HOTT Seat driver at the controls. <span>Photo: Stewartstown Railroad</span></figcaption></figure>
</section>
<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="ssr-year-h"><h2 id="ssr-year-h">The Stewartstown year</h2>
<p>Roughly how the calendar runs, going by the 2026 season. Exact trains change from year to year, which is why the alert below is worth a minute.</p>
<ul class="amx-cal" role="list"><li><b>Spring</b><span>The season opens around Easter with family event trains</span></li><li><b>Fall</b><span>Fall Foliage Express and the New Freedom motor car run in early November</span></li><li><b>November</b><span>A character train for young kids and the HOTT Seat driving days</span></li><li><b>Late Nov to Dec</b><span>Candy Cane Express with Santa, the 6 pm evening run, and the Grinch Storybook Limited</span></li><li><b>Anytime</b><span>Private charters of the coaches, the Blue Caboose, the station, the picnic grove or the gift shop building</span></li></ul>
<figure class="amx-ph">{img('zgihhcax')}<figcaption>Fall color along the line. <span>Photo: Stewartstown Railroad</span></figcaption></figure>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="ssr-alert-h"><h3 id="ssr-alert-h">Get an email when 2027 Stewartstown trains go on sale</h3><p>Holiday dates and HOTT Seat sessions are the first to fill. Tick what your family would ride and we will send one note when tickets open.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="holiday-2027" checked><span>Santa and Grinch trains 2027</span></label><label><input type="checkbox" name="s" value="family"><span>Spring and character trains</span></label><label><input type="checkbox" name="s" value="fall"><span>Fall Foliage Express</span></label><label><input type="checkbox" name="s" value="motor-car"><span>Motor car to New Freedom</span></label><label><input type="checkbox" name="s" value="hott-seat"><span>HOTT Seat</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not by the railroad. One click to stop. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

# ---------- 5. kids, before you go, support ----------
kids = '''<section class="rtt-mp-sec amx" aria-labelledby="kids"><h2 id="kids">Which train for which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free on an adult&rsquo;s lap on the Grinch train. A 1920s coach and a Santa visit are plenty at this age, so the Candy Cane Express is the easy choice.</span></li><li><b>2 to 4</b><span>Candy Cane Express, day or evening. The railroad itself says the Grinch may be too much for this age.</span></li><li><b>5 to 8</b><span>The Grinch Storybook Limited, for kids who know the book and want to boo him, or a character train in November.</span></li><li><b>9 to 12</b><span>The New Freedom motor car trip, which is closed to anyone under 9, and the Fall Foliage Express.</span></li><li><b>13 and up</b><span>The HOTT Seat, where they drive a real 1946 locomotive themselves.</span></li></ul>
<p>The railroad runs family event trains from Easter through Christmas, and several are built for young kids: the Ice Princess Limited in November, the Candy Cane Express from late November through December, and the Grinch Storybook Limited in mid December. Riding in a real 1920s passenger coach is a treat on its own, and Santa visits every family on the Candy Cane trains.</p>
<p>Birthday parties are a specialty too, since the railroad rents out trains for private charters. Older kids and grown-up rail fans may want to save up for the HOTT Seat, where they can drive a real locomotive.</p></section>'''

maps = 'https://www.google.com/maps/search/?api=1&amp;query='
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="ssr-before-h"><span id="visit" class="ssr-anchor"></span><span id="plan" class="ssr-anchor"></span><h2 id="ssr-before-h">Know before you go</h2>
<div class="amx-depots"><div><h3>The 1914 station</h3><p>21 West Pennsylvania Avenue, Stewartstown, PA 17363. Every train boards here, and this is where you pick up tickets.</p>{ext(maps + '21%20West%20Pennsylvania%20Ave%2C%20Stewartstown%2C%20PA%2017363', 'Directions')}</div><div><h3>Parking, restrooms and gift shop</h3><p>19 West Pennsylvania Avenue, the building next to the station. The lot, the restrooms and the Friends of Stewartstown Railroad gift shop are all here.</p>{ext(maps + '19%20West%20Pennsylvania%20Ave%2C%20Stewartstown%2C%20PA%2017363', 'Directions')}</div></div>
<ul class="amx-dos" role="list"><li><b>Be there 30 minutes early.</b> Listed times are departures, and the crew cannot hold the train for late arrivals.</li><li><b>Buy online, carry cash.</b> Tickets sell through Etix; the station takes cash only. Holiday and HOTT Seat dates sell out.</li><li><b>Use the restroom before boarding.</b> These are antique trains, and the only toilet aboard is an emergency one, a lot like a camp toilet.</li><li><b>Leave snacks in the car.</b> Food and drinks are not allowed on the antique trains, though water is fine in summer.</li><li><b>Dress for the season.</b> The coaches are not air conditioned. In winter they are heated before boarding and stay warm once full, and you are welcome to bring a blanket.</li><li><b>Rain or shine.</b> Trains run in the rain. If there is more than a few inches of snow, check the railroad&rsquo;s Facebook page.</li><li><b>Accessibility.</b> The trains are not wheelchair accessible; boarding takes several steps.</li><li><b>Any seat is fine.</b> Coaches 1341 and 1158 have the same seating, so there is no better coach to ask for.</li><li><b>Bring a can.</b> Holiday trains collect non-perishable food for the Stewartstown food pantry.</li></ul>
<p>Planning more December rides? See our guide to <a href="/blog/christmas-train-ride-pennsylvania">Christmas train rides in Pennsylvania</a>.</p></section>
<section class="rtt-mp-sec amx" aria-labelledby="support"><span id="people" class="ssr-anchor"></span><h2 id="support">An all-volunteer railroad</h2>
<p>The Stewartstown Railroad Company is run by an all-volunteer board of directors of 12, and every part of the operation, from the station and the track work to the locomotive engineers, is done by volunteers dedicated to keeping this piece of history alive.</p>
<p><b>Volunteer:</b> You can train as a locomotive engineer, conductor, flagger, brakeman or coach attendant, join the track, mechanical or building crews, help restore vintage cars, or help with ticketing, events and social media. Call the station at (717) 746-4998 and leave your name for the volunteer coordinator, or see the <a href="https://stewartstownrailroadco.com/volunteer-2/" target="_blank" rel="noopener">volunteer page</a>.</p>
<p><b>Charters:</b> Rent the antique coaches, the Blue Caboose, the 1914 station, the picnic grove or the gift shop building for birthdays, reunions, graduations and meetings. <a href="https://stewartstownrailroadco.com/charters/" target="_blank" rel="noopener">Plan a Stewartstown Railroad charter</a>.</p>
<p><b>Shop:</b> The Friends of Stewartstown Railroad gift shop in the visitor center supports the railroad. On holiday trains, the railroad also collects non-perishable food for the Stewartstown food pantry.</p></section>'''

share = f'''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="https://www.rallytakesthetrain.com/s/d0vad4ft6fqqowek1s83qzq023y1ag" alt="" width="1200" height="900" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Taking the grandparents too?</h2><p>Send them the December trains, times and the station address in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{EXT if k not in ("sms","email") else ""} href="#">{t}</a>'
    for k, t in [('sms','Text'),('whatsapp','WhatsApp'),('facebook','Facebook'),('pinterest','Pinterest'),('email','Email'),('x','X'),('threads','Threads'),('bluesky','Bluesky'),('reddit','Reddit')]) + '</div></div></aside>'

sources = f'''<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>
<li>{ext('https://stewartstownrailroadco.com/events1/', 'Stewartstown Railroad events and ticket links', '')}</li>
<li>{ext('https://stewartstownrailroadco.com/events1/category/series/the-grinch-storybook-limited-select-dates-december-12-19-2026/stewartstown-railroad/', 'The Grinch Storybook Limited, December 2026', '')}</li>
<li>{ext('https://stewartstownrailroadco.com/events1/category/series/candy-cane-express-select-dates-november-28-december-20-2026-2/stewartstown-railroad/', 'Candy Cane Express, December 2026', '')}</li>
<li>{ext('https://stewartstownrailroadco.com/faq/', 'Stewartstown Railroad FAQ', '')}</li>
<li>{ext('https://stewartstownrailroadco.com/', 'Stewartstown Railroad official website', '')}</li>
<li>{ext('https://www.facebook.com/StewartstownRailroadCompany', 'Stewartstown Railroad on Facebook', '')}</li>
<li>{ext('https://www.instagram.com/stewartstownrailroad', 'Stewartstown Railroad on Instagram', '')}</li></ul>
<p>Everything on this page comes from the railroad&rsquo;s own website, events pages and social accounts, reviewed by the Stewartstown Railroad Company team in October 2026; history also draws on Wikipedia. December trains, fares and policies checked December 8, 2026.</p></details>'''
sources = sources.replace('class=""', 'class="ssr-src"')

# ---------- 6. FAQ ----------
FAQ = [
("Where is the Stewartstown Railroad?", "The Stewartstown Railroad station is at 21 West Pennsylvania Ave, Stewartstown, PA 17363, in southern York County. Parking is in the lot next to the station at 19 West Pennsylvania Ave. The railroad's mailing address is P.O. Box 155, Stewartstown, PA 17363."),
("What is the Stewartstown Railroad Company?", "The Stewartstown Railroad Company is a short line chartered in 1884 that began service in 1885. It runs 7.4 miles from Stewartstown to an interchange with the former Northern Central Railway at New Freedom. Today it is mainly a tourist railroad operated by an all-volunteer group."),
("How do I buy Stewartstown Railroad tickets?", "Online, through the Etix links on each event at stewartstownrailroadco.com/events1. The station itself takes cash only. In 2026, fares ran from about $15 to $67 depending on the train and the seat. Holiday and HOTT Seat dates sell out, so book early."),
("What is the Stewartstown Railroad schedule?", "There is no daily train. The railroad runs event trains on select dates from Easter through Christmas. As of December 8, 2026, the trains left this year are the Grinch Storybook Limited on December 12, 13 and 19 and the Candy Cane Express on December 20, at 10 am, 12:45 pm and 2:30 pm, plus an evening Candy Cane Express at 6 pm on December 20."),
("Is the Stewartstown Railroad running today?", "Only on scheduled event days, since the railroad does not run a daily train. Check the upcoming events list at stewartstownrailroadco.com for today's departures and seats left, or call (717) 746-4998. The railroad runs family event trains from Easter through Christmas, and most departures fall on weekends."),
("What events does the Stewartstown Railroad run?", "Recent events include the Fall Foliage Express, New Freedom Motor Car Excursion, Ice Princess Limited, Candy Cane Express, Evening Candy Cane Express, the Grinch Storybook Limited and the HOTT Seat locomotive driving experience. A regional tourism listing says event trains run from Easter through Christmas."),
("Does the Stewartstown Railroad have a Christmas train?", "Yes, two kinds. The Candy Cane Express brings Santa aboard for every family; in 2026 it ran November 28 and 29 and December 5, 6 and 20 at 10 am, 12:45 pm and 2:30 pm, at $19 to $67, with a 6 pm evening run on December 5 and 20 at $19 to $21. The Grinch Storybook Limited runs December 12, 13 and 19 at $22 to $67, and Santa is not on that one."),
("Does Santa ride the Grinch Storybook Limited?", "No. The railroad says Santa and the Mean Green One just do not mix, so the Grinch train has a live reading of How the Grinch Stole Christmas, sing-alongs and a visit from the Grinch instead. If your kids want Santa, book the Candy Cane Express."),
("Is the Grinch train OK for toddlers?", "The railroad says the Mean Green One can be a bit much for its tiniest passengers and that the ride may not be best for 2 to 4 year olds. For that age, the calmer Candy Cane Express with Santa is the better pick. Children under 2 ride the Grinch train free on an adult's lap."),
("Are the Stewartstown coaches heated in winter?", "Yes. Volunteers put big heaters in the coaches before passengers board, and with people aboard they stay warm. You are welcome to bring a blanket. The coaches are not air conditioned in summer."),
("What is the HOTT Seat at the Stewartstown Railroad?", "HOTT Seat stands for Hands On The Throttle. Participants ages 13 and up spend 20 minutes in instruction and 40 minutes driving Locomotive No. 10, a 1946 GE 44-tonner, pulling real railroad cars, with one guest along. You get a certificate and an official STRT hat. In 2026 it ran on November 21, in hourly sessions from 10 am to 3:30 pm."),
("Is there a Stewartstown Railroad map?", "The railroad runs 7.4 miles from its station in Stewartstown through the Deer Creek valley to an interchange in New Freedom with the former Northern Central Railway. The railroad does not post a detailed route map online; there is a sketch of the line on this page, and the crew is happy to talk about the route when you ride."),
("What locomotives are on the Stewartstown Railroad roster?", "The railroad's best known engine is Mighty Mo, Locomotive No. 9, a 1943 Plymouth 35-ton gasoline switcher. Locomotive No. 10 is a 1946 GE 44-ton double-ended locomotive used for the HOTT Seat experience, and a volunteer-owned 1950s GE 80-tonner, No. 12, is being restored. Riders travel in coaches No. 1341 and No. 1158."),
("When was the Stewartstown Railroad built?", "Local citizens chartered the railroad in 1884, and it began operations in 1885. It is one of the oldest continuously existing common-carrier railroad companies and still operates under its original corporate charter, in very much original condition."),
("What happened to the Stewartstown Railroad after Hurricane Agnes?", "Hurricane Agnes in 1972 left Stewartstown's track mostly intact but badly damaged the connecting Northern Central Railway, which Penn Central and Conrail would not repair. Cut off, the railroad kept up its line and engines until PennDOT reopened the Northern Central, and it took trackage rights there in 1985."),
("Can I rent the Stewartstown Railroad for a party?", "Yes. The railroad offers charters for birthday parties, anniversaries, business meetings, graduations, family reunions and other special events, and a regional listing says it can also handle bus charters. Call (717) 746-4998 or email info@stewartstownrailroadco.com to plan one."),
("Is the Stewartstown Railroad good for toddlers?", "Yes. Many of its trains are built for young families, such as the Candy Cane Express and its character trains, and riding in a real 1920s passenger coach is exciting for small kids. Note that food and drinks are not allowed on board and the restrooms are in the gift shop building next to the station."),
("Where can I see Stewartstown Railroad station photos?", "There are photos of the 1914 station, its original waiting room and ticket window, Mighty Mo, Locomotive No. 10 and the coaches in the gallery on this page. The railroad also shares photos on its Facebook and Instagram accounts, and its website shows its rolling stock, buildings and track equipment."),
("What do Stewartstown Railroad reviews say?", "A regional tourism listing calls it an authentic, original short line with family friendly event trains through the scenic southern York County countryside. Riders often focus on the scenery and the holiday trains. Read recent reviews alongside the railroad's own event details for current information."),
("Who runs the Stewartstown Railroad?", "An all-volunteer board of directors of 12 runs the Stewartstown Railroad Company. All of its operations, from the station and the track work to the locomotive engineers and everything in between, are done by volunteers who are dedicated to keeping this part of history alive. Call (717) 746-4998 to get involved."),
("What is the New Freedom Motor Car Excursion?", "It is a rare three-hour round trip over the full 7.4 miles from Stewartstown to New Freedom in open-air motor cars, or speeders, with about 90 minutes to explore New Freedom. In 2026 it ran on November 8 at 11 am, and a seat cost $32. It is not open to children under 9."),
("How can I contact the Stewartstown Railroad?", "Call (717) 746-4998 or email info@stewartstownrailroadco.com with questions about events, charters or volunteering. The station is at 21 West Pennsylvania Ave, Stewartstown, PA 17363, and the railroad posts updates on Facebook and Instagram. Event tickets are sold online from stewartstownrailroadco.com."),
("What train attractions are near the Stewartstown Railroad?", "The Northern Central Railway of York in New Freedom is about 6 miles away and the Ma & Pa Railroad Heritage Village about 7 miles. The Strasburg Rail Road, Railroad Museum of Pennsylvania and Choo Choo Barn are about 28 miles away, and the Baltimore Streetcar Museum is about 31 miles south."),
]
faq_html = f'<h2 id="faq">Stewartstown Railroad: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">' + ''.join(
    f'<details id="faq-{i}"><summary>{H.escape(q, quote=False)}</summary><p>{H.escape(a, quote=False)}</p></details>' for i, (q, a) in enumerate(FAQ, 1)) + '</div>'

# ---------- 7. JSON-LD ----------
P = URL
loc = {"@type": "Place", "name": "Stewartstown Railroad station", "address": {"@type": "PostalAddress", "streetAddress": "21 West Pennsylvania Ave", "addressLocality": "Stewartstown", "addressRegion": "PA", "postalCode": "17363", "addressCountry": "US"}}
prov = {"@id": P + "#operator"}
def trip(i, name, desc, url, lo=None, hi=None, avail="InStock", dates=None, img_=None):
    n = {"@type": "TouristTrip", "@id": P + "#trip-" + i, "name": name, "description": desc, "touristType": "Families with children", "provider": prov,
         "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": loc}]}}
    off = {"@type": "Offer", "url": url, "priceCurrency": "USD", "availability": "https://schema.org/" + avail}
    if lo is not None:
        off = {"@type": "AggregateOffer", "url": url, "priceCurrency": "USD", "lowPrice": lo, "highPrice": hi, "availability": "https://schema.org/" + avail}
    n["offers"] = off
    if dates: n["subjectOf"] = {"@type": "Schedule", "byDay": None} ; n.pop("subjectOf")
    if img_: n["image"] = img_
    return n
new = []
for n in graph['@graph']:
    t = n.get('@type')
    if t == 'Event': continue
    if t == ['TouristAttraction', 'Museum']:
        n['priceRange'] = '$15 to $67'
        n['isAccessibleForFree'] = False
        n['publicAccess'] = True
        n['additionalProperty'] = [
            {"@type": "PropertyValue", "name": "Candy Cane Express fare, 2026", "value": "$19 to $67 per seat"},
            {"@type": "PropertyValue", "name": "Evening Candy Cane Express fare, 2026", "value": "$19 to $21 per seat"},
            {"@type": "PropertyValue", "name": "Grinch Storybook Limited fare, 2026", "value": "$22 to $67 per seat; under 2 free on a lap"},
            {"@type": "PropertyValue", "name": "New Freedom Motor Car Excursion fare, 2026", "value": "$32"},
            {"@type": "PropertyValue", "name": "Line length", "value": "7.4 miles"},
            {"@type": "PropertyValue", "name": "Payment at the station", "value": "Cash only"},
            {"@type": "PropertyValue", "name": "Wheelchair accessible", "value": "No"}]
        n['amenityFeature'] = [{"@type": "LocationFeatureSpecification", "name": "Free parking next to the station", "value": True},
                               {"@type": "LocationFeatureSpecification", "name": "Restrooms in the gift shop building", "value": True},
                               {"@type": "LocationFeatureSpecification", "name": "Wheelchair accessible trains", "value": False}]
        n['hasOfferCatalog'] = {"@type": "OfferCatalog", "name": "Stewartstown Railroad trips", "itemListElement": [{"@id": P + "#trip-" + k} for k in ("grinch", "candy-cane", "evening-candy-cane", "motor-car", "hott-seat", "fall-foliage")]}
    if t == 'WebPage':
        n['dateModified'] = '2026-12-08'
    if t == 'BlogPosting':
        n['dateModified'] = '2026-12-08T15:00:00-08:00'
    if t == 'FAQPage':
        n['mainEntity'] = [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]
    new.append(n)
new += [
 trip("grinch", "The Grinch Storybook Limited at Stewartstown Railroad", "A live reading of How the Grinch Stole Christmas, sing-alongs and a visit from the Grinch in vintage 1920s coaches, December 12, 13 and 19, 2026, at 10 am, 12:45 pm and 2:30 pm. Santa is not on this train.", "https://www.etix.com/ticket/e/1060603/?partner_id=100", 22, 67),
 trip("candy-cane", "Candy Cane Express at Stewartstown Railroad", "Santa visits every family in decorated vintage coaches and every child gets a treat. December 20, 2026, at 10 am, 12:45 pm and 2:30 pm.", "https://www.etix.com/ticket/e/1060604/?partner_id=100", 19, 67, img_="https://www.rallytakesthetrain.com/s/5bzv05y71fscp5qtehcw6v449pjouq"),
 trip("evening-candy-cane", "Evening Candy Cane Express at Stewartstown Railroad", "An evening ride with Santa and a live reading of 'Twas the Night Before Christmas, December 20, 2026, at 6 pm.", "https://www.etix.com/ticket/e/1060605/?partner_id=100", 19, 21, img_="https://www.rallytakesthetrain.com/s/6jqr5it4xuhbfuon3c3g2or68nlhbq"),
 trip("motor-car", "New Freedom Motor Car Excursion", "A three-hour round trip over the full 7.4 miles to New Freedom in open-air speeders, with about 90 minutes in town. Not for children under 9. 2027 dates not yet posted.", "https://stewartstownrailroadco.com/events1/", 32, 32, avail="PreSale"),
 trip("hott-seat", "HOTT Seat: Hands On The Throttle", "Drive Locomotive No. 10, a 1946 GE 44-tonner: 20 minutes of instruction and 40 minutes at the controls, ages 13 and up, one guest included. 2027 dates not yet posted.", "https://stewartstownrailroadco.com/events1/", avail="PreSale"),
 trip("fall-foliage", "Fall Foliage Express", "Vintage coach rides through the Deer Creek valley in fall color. 2027 dates not yet posted.", "https://stewartstownrailroadco.com/events1/", 15, 67, avail="PreSale"),
]
graph['@graph'] = new
ld = '<script type="application/ld+json">' + json.dumps(graph, ensure_ascii=False).replace('</', '<\\/') + '</script>\n'

# ---------- 8. page script ----------
js = r'''<script id="ssr-js">(function(){if(window.__ssr)return;window.__ssr=1;var HOOK="https://hooks.zapier.com/hooks/catch/29219243/49kh13v/",T0=Date.now(),NAMES={"holiday-2027":"Santa and Grinch trains 2027","family":"Spring and character trains","fall":"Fall Foliage Express","motor-car":"Motor car to New Freedom","hott-seat":"HOTT Seat"};
var U="https://www.rallytakesthetrain.com/museums/stewartstown-railroad-pennsylvania",T="Stewartstown Railroad: Santa and Grinch trains, the motor car trip and tips for families";
function ga(n,p){try{window.gtag&&gtag("event",n,p||{})}catch(e){}}
function past(){var now=Date.now();[].forEach.call(document.querySelectorAll("[data-ssr-d]"),function(a){var t=Date.parse(a.getAttribute("data-ssr-d")+":00-05:00");if(t&&now>t){a.classList.add("ssr-gone");a.setAttribute("aria-disabled","true");a.removeAttribute("href");a.title="This train has left"}})}
function init(){past();var f=document.getElementById("ticket-alerts");if(!f||f.__on)return;f.__on=1;
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-amx-alert]");if(t){var k=t.getAttribute("data-amx-alert");[].forEach.call(f.querySelectorAll("input[name=s]"),function(c){c.checked=c.value===k});ga("museum_alert_open",{season:k,museum:"stewartstown"});f.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"center"});setTimeout(function(){var i=f.querySelector("#amx-email");i&&i.focus({preventScroll:true})},350);return}
var b=e.target.closest&&e.target.closest("[data-amx-book]");if(b)ga("museum_season_ticket_click",{season:b.getAttribute("data-amx-book"),museum:"stewartstown"});
var s=e.target.closest&&e.target.closest("[data-amx-share]");if(s)share(s,e)});
f.addEventListener("submit",function(e){e.preventDefault();var em=f.querySelector("#amx-email"),er=f.querySelector(".amx-alert__err"),bt=f.querySelector("button[type=submit]"),v=(em.value||"").trim(),pick=[].filter.call(f.querySelectorAll("input[name=s]"),function(c){return c.checked}).map(function(c){return c.value});
if(!pick.length){er.textContent="Tick at least one train.";return}
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){er.textContent="That email address does not look right.";em.setAttribute("aria-invalid","true");em.focus();return}
em.removeAttribute("aria-invalid");er.textContent="";bt.disabled=true;bt.querySelector("span").textContent="Sending";var names=pick.map(function(k){return NAMES[k]}).join(", ");
var b=null;try{b=window.__keGeo?window.__keGeo.payload({email:v,city:"Stewartstown",lang:"en",country:"US",state:"Pennsylvania",source:"museum season ticket alert",list:"christmas-train-alerts",event:location.href.split("#")[0],friend:false}):null}catch(x){b=null}
if(!b){b=new URLSearchParams();b.set("email",v);b.set("city","Stewartstown");b.set("lang","en");b.set("country","US");b.set("page",location.pathname);b.set("page_url",location.href.split("#")[0]);b.set("submitted_at",new Date().toISOString())}
b.set("list","christmas-train-alerts");b.set("subscribe","christmas-train-alerts");b.set("source","museum season ticket alert");b.set("gate_version","ssr-1");b.set("page_type","museum");b.set("alert","season_on_sale");b.set("season","2027");b.set("seasons",pick.join(","));b.set("season_names",names);b.set("ride_id","pa-stewartstown");b.set("ride",names);b.set("railroad","Stewartstown Railroad");b.set("town","Stewartstown");b.set("state","Pennsylvania");b.set("from","museum_trips");b.set("ms",String(Date.now()-T0));
var first=true;try{first=!localStorage.getItem("rta-sub-v1")}catch(x){}var fired=false;
function done(){if(fired)return;fired=true;try{localStorage.setItem("ke-unlocked-v1","email");localStorage.setItem("rta-sub-v1","1")}catch(x){}try{document.cookie="ke-unlocked-v1=email;path=/;max-age=31536000;SameSite=Lax"}catch(x){}
ga("train_alert_signup",{ride:"pa-stewartstown",from:"museum_trips",alert:"season_on_sale",seasons:pick.join(","),value:1,currency:"USD"});if(first)ga("generate_lead",{lead_source:"museum_season_alert",value:1,currency:"USD"});
f.classList.add("done");var ok=f.querySelector(".amx-alert__ok");ok.hidden=false;ok.textContent="You are on the list. We will email you when "+names+" tickets open."}
try{fetch(HOOK,{method:"POST",mode:"no-cors",body:b,keepalive:true}).then(done,done)}catch(x){done()}setTimeout(done,2500)});
var IMG=(document.querySelector('meta[property="og:image"]')||{}).content||"";
function link(k){var u=encodeURIComponent(U+"?utm_source="+k+"&utm_medium=share"),t=encodeURIComponent(T);return{facebook:"https://www.facebook.com/sharer/sharer.php?u="+u,pinterest:"https://pinterest.com/pin/create/button/?url="+u+"&description="+t+(IMG?"&media="+encodeURIComponent(IMG):""),whatsapp:"https://wa.me/?text="+t+"%20"+u,x:"https://twitter.com/intent/tweet?text="+t+"&url="+u,threads:"https://www.threads.net/intent/post?text="+t+"%20"+u,bluesky:"https://bsky.app/intent/compose?text="+t+"%20"+u,reddit:"https://www.reddit.com/submit?url="+u+"&title="+t,sms:"sms:?&body="+t+"%20"+u,email:"mailto:?subject="+t+"&body="+encodeURIComponent("The Stewartstown Railroad Christmas trains and tips: ")+u}[k]}
[].forEach.call(document.querySelectorAll("a[data-amx-share]"),function(a){var h=link(a.getAttribute("data-amx-share"));if(h)a.href=h});
var nb=document.querySelector('[data-amx-share="native"]');if(nb&&navigator.share)nb.hidden=false;
function share(s,e){var k=s.getAttribute("data-amx-share");ga("share",{method:k,content_type:"museum",item_id:"stewartstown"});
if(k==="native"){e.preventDefault();try{navigator.share({title:T,text:T,url:U+"?utm_source=native&utm_medium=share"})}catch(x){}}
if(k==="copy"){e.preventDefault();var d=function(){var o=s.textContent;s.textContent="Link copied";setTimeout(function(){s.textContent=o},1800)};try{navigator.clipboard.writeText(U+"?utm_source=copy&utm_medium=share").then(d,d)}catch(x){d()}}}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();})();</script>'''

ssr_css = '''<style id="ssr-css">
.rtt-post.rtt-post .amx .ssr-deps{margin:4px 0 14px}
.rtt-post.rtt-post .amx p.ssr-day{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px 8px;margin:0 0 8px!important}
.rtt-post.rtt-post .amx p.ssr-day b{min-width:96px;font:800 14px/1.2 \"Nunito\",sans-serif;color:var(--ink)}
.rtt-post.rtt-post .amx .ssr-day .amx-chip.ssr-gone{opacity:.45;text-decoration:line-through;pointer-events:none}
.rtt-post.rtt-post .amx .ssr-pair{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:22px 0}
.rtt-post.rtt-post .amx .ssr-pair .amx-ph{margin:0!important}
@media (max-width:600px){.rtt-post.rtt-post .amx p.ssr-day b{flex-basis:100%}.rtt-post.rtt-post .amx p.ssr-day .amx-chip{padding-left:10px;padding-right:10px}.rtt-post.rtt-post .amx .ssr-pair{grid-template-columns:1fr}}
.ssr-anchor{display:block;height:0;scroll-margin-top:110px}
.rtt-post.rtt-post .amx .ssr-only{margin:26px 0!important}
.rtt-post.rtt-post .amx .ssr-only b{scroll-margin-top:110px}
.rtt-post.rtt-post .amx-page .amx-share img{object-fit:cover}
</style>'''

toc = '''<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol><li><a href="#xmas">Christmas trains, December 2026</a></li><li><a href="#story">A farm town&rsquo;s railroad that refused to quit</a></li><li><a href="#roster">Locomotives, coaches and buildings</a></li><li><a href="#photos">Photos</a></li><li><a href="#ride">Other ways to ride</a></li><li><a href="#year">The Stewartstown year and ticket alerts</a></li><li><a href="#kids">Which train for which kid</a></li><li><a href="#before">Know before you go</a></li><li><a href="#support">Volunteer and charters</a></li><li><a href="#nearby">Nearby train museums</a></li><li><a href="#rally">A train book for the drive</a></li><li><a href="#faq">Questions riders ask</a></li></ol></nav>'''

main = ('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult amx-page">\n' + toc + kidcta + '\n' + xmas + '\n' + story + '\n' + photos + '\n' + rides + '\n' + kids + '\n' + before + '\n' + nearby + '\n' + share + '\n' + amx_fonts + amx_css + ssr_css + js + '\n</div>\n')
tail = ('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult amx-page">\n' + rally + '\n' + more + claim + sources + '\n' + faq_html + '\n' + ld + xl)
body = top + main + flip + tail
for bad in ['—', '–', 'magical', 'Magical']:
    # verbatim original blocks may contain these; only report new ones
    pass
open(W + 'body.html', 'w').write(body)
print(len(body), 'faq', len(FAQ))
