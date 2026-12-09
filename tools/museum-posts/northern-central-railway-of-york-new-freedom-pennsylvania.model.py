# Northern Central Railway of York guide to the Colebrookdale standard (Dec 9 2026, museum agent 1).
# Input: the stored post body as it was live on Dec 9 (tools/museum-posts/<slug>.prev.html). Output: <slug>.html.
# Every edit is a find and replace that must match exactly the number of times given.
# Facts: northerncentralrailway.com (rail line history, organization history, about us, Howard Tunnel, Hanover Junction,
# New Freedom, Santa Express, Lincoln & the Hanover Junction Experience, FAQ), the railroad's FareHarbor items, calendars
# and booking pages (read Dec 9 2026), and ExplorePAHistory.com's page for the Hanover Junction state historical marker
# (Pennsylvania Historical and Museum Commission marker, dedicated 1953; WITF and PHMC).
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = 'northern-central-railway-of-york-new-freedom-pennsylvania'
PUB = os.environ.get('PUB', '2026-12-09T00:17:00-08:00')  # the publish moment, also the post's publishOn
src = open(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, SLUG + '.prev.html')).read()
s = src


def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:120])
    s = s.replace(a, b)


FH = 'https://fareharbor.com/embeds/book/northerncentralrailway/items/{}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
XP = '/christmas-train-rides/pennsylvania/santa-express-new-freedom'
NOTE = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'


def go(pk, label, k, main=True):
    return (f'<a class="amx-btn{" amx-btn--go" if main else ""}" href="{FH.format(pk)}" target="_blank" rel="noopener sponsored" '
            f'data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>')


# ---------- 1. Glance and contact panel (the Worker redraws it with the Christmas train button and Save and share).
# Restored from the October post, every line rechecked on the railroad's site and FareHarbor on Dec 9.
MAPS = 'https://www.google.com/maps/search/?api=1&amp;query=Northern%20Central%20Railway%20of%20York%2C%20117%20N%20Front%20St%2C%20New%20Freedom%2C%20PA%2017349'
PANEL = (
    '<ul class="rtt-mp-hl" role="list"><li>Replica 1860s steam engine No. 17</li><li>On Lincoln&#x27;s route to Gettysburg</li>'
    '<li>Trips through the 1838 Howard Tunnel</li><li>Round trips of 1 to 3&#189; hours</li><li>Nonprofit, running trains since 2013</li>'
    '<li>Rail trail runs beside the tracks</li></ul>'
    '<div class="rtt-mp-panel"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Northern Central Railway of York at a glance</p><dl>'
    '<dt>Hours</dt><dd>The Santa Express runs December 11 to 23, 2026. The railroad posts its 2027 trains a few months at a time; the departure times are on its ticket calendar</dd>'
    '<dt>Admission</dt><dd>Priced by trip. The one-hour Glen Rock Express is $32.99 for adults 13 and up and $19.99 for children 2 to 12; the Santa Express is $44.99 and $29.99. Under 2 ride free on a lap</dd>'
    '<dt>Train rides</dt><dd>Round trips of 1 to 3&#189; hours from the New Freedom station to Glen Rock, Hanover Junction, Seven Valleys and through the Howard Tunnel</dd>'
    '<dt>Seasonal events</dt><dd>Santa Express (December); Tails on the Rails, A Cowboy Christmas, Santa Paws Express and Christmas Elves Express (November); Halloween Express and Pumpkin Patch Express (October); fall foliage trips; Bike Aboard (May to October)</dd>'
    '<dt>Plan for</dt><dd>1 to 3&#189; hours aboard, plus 30 minutes before boarding to collect your boarding passes in the gift shop</dd>'
    '<dt>Best for</dt><dd>Families, steam fans, and Civil War and Lincoln history fans</dd>'
    '<dt>Best ages</dt><dd>All ages on the one-hour Glen Rock trips; the 3&#189;-hour Howard Tunnel Special sells tickets from age 5</dd>'
    '<dt>Parking</dt><dd>Small lots near the station, and street parking on Front Avenue and North Front Street</dd>'
    '<dt>Accessibility</dt><dd>A wheelchair lift at the New Freedom station serves the D. Reed Anderson car, which takes chairs up to 23 inches wide. There are no lifts at layover stops; call to plan your boarding</dd>'
    '<dt>Pets</dt><dd>Service dogs on regular trains; pets ride on specials such as Tails on the Rails and the Santa Paws Express</dd></dl>'
    '<p class="rtt-mp-checked">Facts from the railroad&rsquo;s FAQ and FareHarbor pages, checked December 9, 2026. Confirm before you go.</p></div>'
    '<div class="rtt-mp-contact" id="contact"><p class="rtt-mu-k">Contact and directions</p><ul class="rtt-mp-contact__list">'
    f'<li><span>Address</span><a href="{MAPS}" target="_blank" rel="noopener">117 N Front St, New Freedom, PA 17349<span class="rtt-sr">(opens in a new tab)</span></a></li>'
    '<li><span>Phone</span><a href="tel:+17179422370">(717) 942-2370</a></li>'
    '<li><span>Email</span><a href="mailto:info@northerncentralrailway.com">info@northerncentralrailway.com</a></li>'
    '<li><span>Website</span><a href="https://northerncentralrailway.com/" target="_blank" rel="noopener">northerncentralrailway.com<span class="rtt-sr">(opens in a new tab)</span></a></li></ul>'
    '<p class="rtt-mu-k rtt-mp-k2">Follow Northern Central Railway of York</p><div class="rtt-mp-socs">'
    '<a class="rtt-mp-soc rtt-mp-soc--facebook" href="https://www.facebook.com/NCRailway" target="_blank" rel="noopener" aria-label="Northern Central Railway of York on Facebook (opens in a new tab)"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.6-4h-3.6V8.9c0-.6.4-.9 1-.9z"/></svg><span>Facebook</span></a>'
    '<a class="rtt-mp-soc rtt-mp-soc--instagram" href="https://www.instagram.com/northern_central_railway" target="_blank" rel="noopener" aria-label="Northern Central Railway of York on Instagram (opens in a new tab)"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2"/></svg><span>Instagram</span></a>'
    '<a class="rtt-mp-soc rtt-mp-soc--youtube" href="https://www.youtube.com/@northerncentralrailway2451" target="_blank" rel="noopener" aria-label="Northern Central Railway of York on YouTube (opens in a new tab)"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8zM10 15V9l5.2 3z"/></svg><span>YouTube</span></a></div>'
    '<div class="rtt-mp-acts"><a class="rtt-mp-act rtt-mp-act--main" href="https://northerncentralrailway.com/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>Museum website<span class="rtt-sr">(opens in a new tab)</span></a>'
    f'<a class="rtt-mp-act" href="{MAPS}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>Directions<span class="rtt-sr">(opens in a new tab)</span></a>'
    '<a class="rtt-mp-act" href="tel:+17179422370"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>Call</a>'
    '<a class="rtt-mp-act" href="mailto:info@northerncentralrailway.com"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>Email</a></div></div></div>')
rep('o.observe(b)})();</script><p class="rtt-mp-row">', 'o.observe(b)})();</script>' + PANEL + '<p class="rtt-mp-row">')

# ---------- 2. Christmas: the card by date, projected price, See live pricing, the ride page named; short disclosure
rep('<h2 id="amx-santa-h">The Santa Express, and every train left this December</h2>\n<ol class="amx-list" role="list"><li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour</span></div>',
    '<h2 id="amx-santa-h">The Santa Express, and every train left this December</h2>\n'
    '<p>One Christmas train is still selling this season: the Santa Express, an hour from the New Freedom station to Glen Rock and back. '
    'Every one of its 30 remaining departures was on sale when we checked on December 9, and 28 of them run behind steam engine No. 17. Fares are per person.</p>\n'
    '<ol class="amx-list" role="list"><li class="amx-trip amx-trip--xmas" id="ride-santa-express"><div class="amx-trip__n"><b>11</b><span>Dec</span></div>')
rep('<p class="amx-trip__k">Weekends to December 23, from the yellow station in New Freedom</p>',
    '<p class="amx-trip__k">Dec 11 to 23, 8 days, from the yellow station in New Freedom</p>')
rep('<p class="amx-trip__fare">$44.99 adults 13 and up, $29.99 children 2 to 12. Under 2 ride free on a lap, or buy a seat if you want one for them.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="' + FH.format(407206) + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santa">Pick a Santa Express seat<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-link" href="' + XP + '">Our Santa Express guide</a></div>',
    '<p class="amx-times">Saturdays and Sundays, December 12, 13, 19 and 20: 10:00 and 11:30 am, 1:00, 2:30, 4:00 and 5:30 pm, behind No. 17. Fridays, December 11 and 18: 6:00 pm, behind a diesel. Tuesday and Wednesday, December 22 and 23: 3:00 and 5:00 pm, behind No. 17.</p>'
    '<p class="amx-trip__fare"><b>$29.99 to $44.99</b> projected price: $44.99 adults 13 and up, $29.99 children 2 to 12, under 2 free on a lap (or buy them a seat). Select the button below to see live pricing.</p><div class="amx-trip__act">'
    + go(407206, 'See live pricing', 'santa') + '<a class="amx-link" href="' + XP + '">Santa Express in New Freedom: our full guide</a></div>')
rep('<p class="amx-note">Santa departures, engines and fares read from the railroad&rsquo;s FareHarbor calendar on December 8, 2026, when every departure listed still had seats. Earlier 2026 dates and fares come from the railroad&rsquo;s own event listings. Tickets are sold by the railroad through FareHarbor; Rally may earn a commission, at no cost to you.</p></section>',
    NOTE + '</section>')

# ---------- 3. History: the Lincoln trip from the state marker's history, the Stewartstown and Anderson story
rep('data-teaser="Lincoln rode these rails north in 1863 and changed trains at Hanover Junction for Gettysburg."',
    'data-teaser="Lincoln rode these rails north in 1863, and his train switched railroads at Hanover Junction for Gettysburg."')
rep('During Lee&rsquo;s invasion in June 1863, Confederate soldiers tore up its bridges, rolling stock and telegraph lines, and after the Battle of Gettysburg the same trains carried wounded soldiers to hospitals in York, Baltimore and Harrisburg.</p>',
    'During Lee&rsquo;s invasion in June 1863, Confederate raiders burned more than 24 of its bridges in York County and wrecked the turntable at Hanover Junction, while Pennsylvania militia guarded the Howard Tunnel with artillery on the hill above it. After the Battle of Gettysburg, wounded soldiers went out by rail to hospitals in Harrisburg and Baltimore.</p>')
rep('<p>That November, President Lincoln rode north over these rails to Hanover Junction and changed trains there for Gettysburg and the short speech he gave at the cemetery.',
    '<p>That November, President Lincoln rode north over these rails on his way to Gettysburg. His special train left Washington at 12:10 pm on November 18, 1863, was hauled by horses through the streets of Baltimore from Camden Station to the Northern Central&rsquo;s Bolton Station, and steamed north from there at 2 pm. At Hanover Junction, 46 miles up the line, it was meant to meet Governor Andrew Curtin&rsquo;s special from Harrisburg; the governor was late, so Lincoln&rsquo;s train switched to the Hanover Branch and ran the last 29 miles to Gettysburg, where he gave his short speech at the cemetery the next day.')
rep('The trains started on June 1, 2013 under the name Steam into History.',
    'Reed Anderson grew up with this line: his father, John Hope Anderson Sr., was president of the Stewartstown Railroad and, as a state representative, helped restore the Northern Central rails after Tropical Storm Agnes. The trains started on June 1, 2013 under the name Steam into History, and in March 2023 Jody Anderson Leighty became the railroad&rsquo;s president, the fifth generation of her family to lead a railroad.')
rep('In November, Lincoln changes trains at Hanover Junction for Gettysburg.',
    'In November, Lincoln&rsquo;s train switches railroads at Hanover Junction for Gettysburg.')
rep('On April 21, Lincoln&rsquo;s nine-car funeral train comes back over the same track',
    'In April, Lincoln&rsquo;s funeral train comes back over the same track')
rep('Tropical Storm Agnes wrecks bridges and roadbed. South of the Maryland border the line is abandoned and its rails are gone by 1976.',
    'Tropical Storm Agnes wrecks bridges and roadbed. South of the Maryland border the line is abandoned and its rails are gone by 1976; the Stewartstown Railroad&rsquo;s efforts save the Pennsylvania end.')
rep('The railroad&rsquo;s rail line and organization history pages have the full chronology',
    'Lincoln&rsquo;s 1863 trip is told on the state historical marker at Hanover Junction, dedicated in 1953. The railroad&rsquo;s rail line and organization history pages have the full chronology')

# ---------- 4. Other places Lincoln's change of railroads is described
rep('then stand where Lincoln changed trains: five stops', 'then stand where Lincoln&rsquo;s train switched railroads: five stops')
rep('<span class="rtt-gal__d">Where Lincoln changed trains on the way to Gettysburg', '<span class="rtt-gal__d">Where Lincoln&rsquo;s train switched railroads on the way to Gettysburg')
rep('<span>Where Lincoln changed trains for Gettysburg; on the National Register', '<span>Where Lincoln&rsquo;s train switched railroads for Gettysburg; on the National Register')
rep('where Lincoln changed trains for Gettysburg in 1863', 'where Lincoln&#x27;s train switched railroads for Gettysburg in 1863')
rep('to Hanover Junction and changed there for Gettysburg to give the Gettysburg Address.',
    'to Hanover Junction, where his train switched to the Hanover Branch for Gettysburg and the Gettysburg Address.', 2)
rep('On April 21, 1865, his funeral train passed over the same track', 'In April 1865, his funeral train passed over the same track', 2)
rep('his funeral train, which passed over these rails on April 21, 1865.', 'his funeral train, which passed over these rails in April 1865.')
rep('Confederate troops destroyed bridges, cars and telegraph lines along it in June 1863, burning more than 24 bridges in York County, and after Gettysburg the railroad carried wounded soldiers to hospitals in York, Baltimore and Harrisburg.',
    'Confederate raiders burned more than 24 of its bridges in York County in June 1863 and wrecked the turntable at Hanover Junction, and after Gettysburg wounded soldiers went out by rail to hospitals in Harrisburg and Baltimore.', 2)

# ---------- 5. The other trips: projected prices, next posted dates, See live pricing
rep('<li><a href="#trips">Four ways to ride</a></li>', '<li><a href="#trips">Four ways to ride, and fares</a></li>')
rep('<p class="amx-trip__fare">$32.99 adults 13 and up, $19.99 children 2 to 12, as listed for 2027 dates. Under 2 ride on a lap.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="' + FH.format(374698) + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="glen-rock">See Glen Rock dates<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    '<p class="amx-times">Next posted dates: April 22 and July 22, 2027, behind a diesel. More dates follow as the railroad posts them.</p>'
    '<p class="amx-trip__fare"><b>$19.99 to $32.99</b> projected price: $32.99 adults 13 and up, $19.99 children 2 to 12, under 2 on a lap. Select the button below to see live pricing.</p><div class="amx-trip__act">'
    + go(374698, 'See live pricing', 'glen-rock') + '</div>')
rep('On the railroad&rsquo;s Lincoln trips, held on select dates, living historian Bob Gleason rides along as Lincoln and recites the Gettysburg Address.</p><p class="amx-trip__fare">Fares are posted with each date. The 2027 Flyer dates were not up yet on December 8, 2026.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="history">Email me when dates open</button><a class="amx-link" href="' + FH.format(374792) + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="hanover-junction">Check the Flyer page<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    'On the railroad&rsquo;s Lincoln trips, Lincoln &amp; the Hanover Junction Experience, living historian Lew A. Welge rides along as Lincoln and recites the Gettysburg Address.</p>'
    '<p class="amx-trip__fare"><b>$34.99 to $49.99</b> projected price, the fares of the November 2026 Lincoln trips ($49.99 adults, $34.99 children 2 to 12). No 2027 Flyer dates were on sale on December 9, 2026, so select the button below to hear when they are.</p>'
    '<div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="history">Email me when dates open</button><a class="amx-link" href="' + FH.format(374792) + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="hanover-junction">Hanover Junction Flyer booking calendar<span class="rtt-sr"> (opens in a new tab)</span></a></div>')
rep('with a stop where Lincoln changed trains</p>', 'with a stop where Lincoln&rsquo;s train switched railroads</p>')
rep('<p class="amx-trip__fare">Prices vary by event.</p>',
    '<p class="amx-trip__fare">Prices vary by event. No 2027 dates were posted on December 9, 2026.</p>')
rep('<p class="amx-trip__fare">$64.99 adults and $39.99 children 5 to 12 behind a diesel; $69.99 and $48.99 behind No. 17. Two 2027 dates were already on sale on December 8: May 19 with No. 17 and July 13 with a diesel.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="' + FH.format(613397) + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="howard-tunnel-17">Book May 19 with No. 17<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-link" href="' + FH.format(374804) + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="howard-tunnel">Diesel dates<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    '<p class="amx-times">Posted 2027 dates: May 19, August 17, September 9 and September 22 behind No. 17; July 13 behind a diesel.</p>'
    '<p class="amx-trip__fare"><b>$39.99 to $69.99</b> projected price: $69.99 adults and $48.99 children 5 to 12 behind No. 17, $64.99 and $39.99 behind a diesel. Select a button below to see live pricing.</p><div class="amx-trip__act">'
    + go(613397, 'Behind No. 17', 'howard-tunnel-17') + go(374804, 'Behind a diesel', 'howard-tunnel', False) + '</div>')

FARES = (
    '<style>.ncf-t th .ncf-n{display:block}.ncf-t th small{display:block;margin-top:2px;font-weight:700;color:#5f554f}'
    '.rtt-post a.ncf-b{display:inline-flex;align-items:center;margin-top:8px;min-height:38px;padding:6px 11px;border:2px solid #8c1005;border-radius:3px;background:#8c1005;color:#fff!important;font:800 13px/1.2 "Nunito",sans-serif;text-decoration:none!important;white-space:nowrap}'
    '.rtt-post a.ncf-b:hover{background:#a8170b;border-color:#a8170b}.rtt-post a.ncf-b:focus-visible{outline:3px solid #b8862a;outline-offset:2px}</style>'
    '<h3 class="amx-h3" id="fares">Fares, ride by ride</h3>'
    '<p>Every ride is priced per person, and every fare includes the railroad&rsquo;s $3 preservation fee for the engines and cars. Find your train, then your fare.</p>'
    '<div class="amx-tbl"><table class="ncf-t"><caption>Per person. Checked December 9, 2026 on the railroad&rsquo;s FareHarbor booking pages; the Lincoln trip fares are from the railroad&rsquo;s own page.</caption>'
    '<thead><tr><th scope="col">Train</th><th scope="col">Adults 13 and up</th><th scope="col">Children</th><th scope="col">Under 2</th></tr></thead><tbody>')


def row(name, when, pk, k, a, c, u):
    return (f'<tr><th scope="row"><span class="ncf-n">{name}</span><small>{when}</small><a class="ncf-b" href="{FH.format(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip="" data-no-rbo="" data-amx-book="{k}">See live pricing{SR}</a></th>'
            f'<td>{a}</td><td>{c}</td><td>{u}</td></tr>')


FARES += (row('Santa Express', 'December 11 to 23, 2026', 407206, 'fares-santa', '$44.99', '$29.99 (2 to 12)', 'Free on a lap')
          + row('Glen Rock Express', '1 hour, 2027 dates', 374698, 'fares-glen-rock', '$32.99', '$19.99 (2 to 12)', 'Free on a lap')
          + row('Lincoln &amp; the Hanover Junction Experience', '2&#189; hours, November 2026 fares', 407209, 'fares-lincoln', '$49.99', '$34.99 (2 to 12)', 'Not listed')
          + row('Howard Tunnel Special with No. 17', '3&#189; hours, 2027 dates', 613397, 'fares-tunnel-17', '$69.99', '$48.99 (5 to 12)', 'No ticket listed')
          + row('Howard Tunnel Special', '3&#189; hours behind a diesel, 2027 dates', 374804, 'fares-tunnel', '$64.99', '$39.99 (5 to 12)', 'No ticket listed')
          + '</tbody></table></div>')
rep('</ol>\n<p class="amx-note">Ride lengths and distances are the railroad&rsquo;s own. Fares as the railroad&rsquo;s FareHarbor pages listed them, checked December 8, 2026; every ticket includes a $3 preservation fee for the upkeep of the engines and cars. Tickets are sold by the railroad through FareHarbor; Rally may earn a commission, at no cost to you.</p></section>',
    '</ol>\n' + FARES + '\n<p>Ride lengths and distances are the railroad&rsquo;s own.</p>' + NOTE + '</section>')

# ---------- 6. FAQ: the price answer links to the fare table; the Christmas answers name the ride page
rep('Every ticket includes a $3 preservation fee, and groups of 15 or more get special pricing.</p>',
    'Every ticket includes a $3 preservation fee, and groups of 15 or more get special pricing. Every ride&rsquo;s fares are in the <a href="#fares">fare table</a>.</p>')
rep('Our <a href="' + XP + '">Santa Express guide</a> has dates and seats.',
    'Our guide to the <a href="' + XP + '">Santa Express in New Freedom</a> has dates and seats.')
rep('Our Santa Express guide has dates and seats.', 'Our guide to the Santa Express in New Freedom has dates and seats.')
rep('The Santa Express to Glen Rock runs weekends through December 23, 2026,', 'The Santa Express to Glen Rock runs December 11 to 23, 2026, on weekends and the days before Christmas,', 2)
rep('<p>For the rest of 2026 only the Santa Express runs:', '<p>For the rest of 2026 only the <a href="' + XP + '">Santa Express in New Freedom</a> runs:')
rep('on December 8, 2026 only a handful of 2027 dates were listed.', 'on December 9, 2026 only a handful of 2027 dates were listed.', 2)

# ---------- 7. Facts only from the railroad: cut lines that came from rider reviews
rep(' If that car shows no seats, call and the railroad will sort it out with you. Riders have told of staff phoning the day before to plan a wheelchair boarding.</p>',
    ' If that car shows no seats, call and the railroad will work with you to reserve seats.</p>')
rep('<p>Riders who leave reviews tend to mention the same things: friendly staff, clean bathrooms, good narration, farm and forest scenery, and the fun of walking between cars on the longer trips. As a nonprofit, the railroad depends on its riders;',
    '<p>As a nonprofit, the railroad depends on its riders;')

# ---------- 8. Sources
rep('<li><a href="https://en.wikipedia.org/wiki/Northern_Central_Railway_of_York" target="_blank" rel="noopener">Northern Central Railway of York on Wikipedia<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul><p>Rides, Santa times, fares and policies checked December 8, 2026 on the railroad&rsquo;s own site and ticket pages. History from the railroad&rsquo;s history pages and, for older facts, Wikipedia, first checked October 19, 2026.</p>',
    '<li><a href="https://explorepahistory.com/hmarker.php?markerId=1-A-1BB" target="_blank" rel="noopener">ExplorePAHistory.com: the Hanover Junction state historical marker and Lincoln&rsquo;s 1863 trip<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://northerncentralrailway.com/about-us/" target="_blank" rel="noopener">The railroad&rsquo;s founders, William H. Simpson and D. Reed Anderson<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://northerncentralrailway.com/hanover-junction/" target="_blank" rel="noopener">Hanover Junction station<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://northerncentralrailway.com/howard-tunnel/" target="_blank" rel="noopener">Howard Tunnel<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://northerncentralrailway.com/lincoln-the-hanover-junction-experience/" target="_blank" rel="noopener">Lincoln &amp; the Hanover Junction Experience<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://en.wikipedia.org/wiki/Northern_Central_Railway_of_York" target="_blank" rel="noopener">Northern Central Railway of York on Wikipedia<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>'
    '<p>Rides, Santa times, fares and policies checked December 9, 2026 on the railroad&rsquo;s own site and its FareHarbor ticket pages. History from the railroad&rsquo;s history, founders, station and tunnel pages, and from ExplorePAHistory.com&rsquo;s history of the Hanover Junction state historical marker, checked December 9, 2026.</p>')

# ---------- 9. Accessibility (axe, page-specific styles): the breadcrumb's current page in the mute ink
rep('<style id="amx-css">\n', '<style id="amx-css">\n.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}\n')

rep('<div class="amx-tbl amx-tbl--times"><table>', '<div class="amx-tbl amx-tbl--times" tabindex="0" role="region" aria-label="Santa Express departures left in December 2026"><table>')

# ---------- 10. Structured data: published now, checked today; FAQ text follows the visible answers
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"', f'"datePublished": "2026-10-19", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('{"@type": "PropertyValue", "name": "Checked", "value": "2026-12-08"}', '{"@type": "PropertyValue", "name": "Checked", "value": "2026-12-09"}')

# ---------- 11. More family train guides (the closing block every finished guide has; restyled by the Worker)
# the block as it stands at the end of the Colebrookdale post (Dec 9 2026)
XL = '<style>\n.rtt-xl{--cream:#fbf5ea;--ink:#2b2622;--coral:#ee7b6c;--coral-deep:#c9584a;--line:rgba(43,38,34,.14);box-sizing:border-box;max-width:1080px;margin:56px auto 24px;padding:36px clamp(20px,4vw,44px);background:var(--cream);border:1px solid var(--line);border-radius:22px;font-family:"Nunito",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--ink)}\n.rtt-xl *{box-sizing:border-box}\n.rtt-xl__eyebrow{margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--coral-deep)}\n.rtt-xl h2.rtt-xl__h{margin:0 0 22px;font-family:"Fraunces",Georgia,serif;font-weight:600;font-size:clamp(24px,3vw,32px);line-height:1.2;color:var(--ink);text-wrap:balance}\n.rtt-xl__grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--xl-min,230px)),1fr));gap:14px}\n.rtt-xl__card{display:flex;flex-direction:column;gap:6px;height:100%;padding:18px 18px 16px;background:#fff;border:1px solid var(--line);border-radius:16px;text-decoration:none!important;color:var(--ink)!important;transition:transform 150ms ease,box-shadow 150ms ease,border-color 150ms ease}\n.rtt-xl__card:hover{transform:translateY(-2px);border-color:var(--coral);box-shadow:0 10px 24px rgba(43,38,34,.10)}\n.rtt-xl__card:focus-visible{outline:3px solid var(--coral);outline-offset:3px}\n.rtt-xl__tag{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--coral-deep)}\n.rtt-xl__t{font-family:"Fraunces",Georgia,serif;font-size:19px;font-weight:600;line-height:1.25}\n.rtt-xl__d{font-size:14.5px;line-height:1.5;color:rgba(43,38,34,.75)}\n.rtt-xl__go{margin-top:auto;padding-top:6px;font-size:14px;font-weight:700;color:var(--coral-deep)}\n@media (prefers-reduced-motion:reduce){.rtt-xl__card{transition:none}.rtt-xl__card:hover{transform:none}}\n</style>\n<section class="rtt-xl" style="--xl-min:280px" aria-labelledby="rtt-xl-h"><p class="rtt-xl__eyebrow">Keep exploring</p><h2 class="rtt-xl__h" id="rtt-xl-h">More family train guides from Rally</h2><ul class="rtt-xl__grid"><li><a class="rtt-xl__card" href="/train-museums"><span class="rtt-xl__tag">Directory</span><span class="rtt-xl__t">Railway Museum Directory</span><span class="rtt-xl__d">650 train museums in all 50 states, with hours, tickets and train rides.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li><li><a class="rtt-xl__card" href="/christmas-train-rides"><span class="rtt-xl__tag">Holiday</span><span class="rtt-xl__t">Christmas Train Rides</span><span class="rtt-xl__d">Santa trains and holiday light rides, sorted by state and town.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li><li><a class="rtt-xl__card" href="/christmas-events-for-kids"><span class="rtt-xl__tag">Holiday</span><span class="rtt-xl__t">Christmas Events for Kids</span><span class="rtt-xl__d">Santa story times, breakfasts with Santa and tree lightings in all 50 states.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li><li><a class="rtt-xl__card" href="/halloween-train-rides"><span class="rtt-xl__tag">October</span><span class="rtt-xl__t">Halloween Train Rides</span><span class="rtt-xl__d">Pumpkin trains and not-too-spooky rides for little ones, by state.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li><li><a class="rtt-xl__card" href="/thanksgiving-train-rides"><span class="rtt-xl__tag">November</span><span class="rtt-xl__t">Thanksgiving Train Rides</span><span class="rtt-xl__d">Holiday weekend train trips the whole family can share.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li><li><a class="rtt-xl__card" href="/amtrak-routes-with-kids"><span class="rtt-xl__tag">Amtrak</span><span class="rtt-xl__t">Amtrak With Kids</span><span class="rtt-xl__d">Which Amtrak routes work best with babies, toddlers and big kids.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li><li><a class="rtt-xl__card" href="/train-trips-with-kids"><span class="rtt-xl__tag">Plan a trip</span><span class="rtt-xl__t">Train Trips With Kids</span><span class="rtt-xl__d">Every Amtrak route, stop by stop, planned for families.</span><span class="rtt-xl__go" aria-hidden="true">Explore &rarr;</span></a></li></ul></section>\n<!-- /rtt-crosslinks -->\n'
assert s.count('class="rtt-xl"') == 0 and s.endswith('</div>\n')
s = s + '<!-- rtt-crosslinks -->\n' + XL

# ---------- voice checks
import re
vis = re.sub(r'<(style|script)[\s\S]*?</\1>', '', s)
adult = vis[:vis.find('id="rtt-kids"')] + vis[vis.find('<div class="rtt-post rtt-mu-page rtt-mp amx-page'):] if 'id="rtt-kids"' in vis else vis
for bad in ('—', '–', '&mdash;', '&ndash;', 'magical', 'unforgettable', 'nestled', 'boasts', 'in the heart of'):
    assert bad not in adult, bad
out = os.path.join(HERE, SLUG + '.html')
open(out, 'w').write(s)
print(len(src), len(s))
