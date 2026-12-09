PUBLISH_AT = "2026-12-09T12:00:00-08:00"   # the lead sets the real moment, rebuilds and commits right before publishing
# Kentucky Railway Museum guide to the Colebrookdale standard (batch 8, museum agent I, Dec 9 2026). Every edit is a
# find and replace on the stored post body (kentucky-railway-museum-new-haven.prev.html, taken from the public
# ?format=json item.body stored part) that must match exactly as many times as given.
# Run: python3 tools/museum-posts/kentucky-railway-museum-new-haven.model.py [publish moment]
#   (writes the .html beside it)
#
# Research, December 9 2026. FareHarbor: company kyrail, all 31 items read. Christmas: 129258 Santa Claus Express and
# its Premium Seating item 697533 (Dec 12 and 19 at 11:30 am and 2:30 pm, Dec 13 and 20 at 2:30 pm), 129262 North Pole
# Express and its Premium Seating item 697539 (Dec 12, 13, 19 and 20 at 5:30 pm): every one of those departures
# is_sold_out. 439788 Brunch with Santa: Dec 13 and 20 at 9:45 am, both bookable; book page scraped for both dates:
# Adult (Ages 13+) $73, Child (Ages 2-12) $58 (the museum's own page says "Child ages 2 and up"; the page follows
# FareHarbor). 129321 Locomotive Cab Rides: bookable at 5:30 pm on Dec 12, 13, 19 and 20 (the North Pole Express's
# departure time), $75. No other item has a date from December 2026 to June 2027 (Boston, Gethsemane, tour, Throttle
# Time, Great Freight, Outlaw Express, caboose, Easter, Spring Break, Tea, Luncheon). FareHarbor's North Pole Express
# listing gives a 1-hour train ride (5:30 to 6:30) then Santa photos in the depot; the museum's site lists 1.5 hours.
# Museum pages read Dec 9: History, FAQ, Equipment, Museum, Train Rides and each Christmas ride page, Field Trips,
# Gift Shop, Handicap Accessibility, Dining, Lodging, Attractions, Restore the L&N 152.
# History (Wikipedia is not a source, Matt Dec 9): the old page took the Civil War line, the combine's tour behind The
# General, Mt. Broderick, the Cardinal, Monon 32, "four steam and twelve diesel locomotives" and the 3,000 square foot
# model railroad with its German village from Wikipedia. Re-sourced: the 1855 rails and "oldest portion" from the
# museum's FAQ; Morgan's July 5, 1863 burning of the L&N depot at Lebanon from the Kentucky Historical Society
# (ExploreKYHistory, "Battle at Lebanon", marker 600); No. 152 (Rogers, Paterson, 1905, $13,406; Roosevelt's 1912
# campaign train; withdrawn February 17, 1953; John E. Tilford's order not to scrap it) from its National Register
# nomination; combine 665 (American Car Foundry, Jeffersonville, 1913; the 1892 Separate Coach Law; one of only two
# wood side, steel frame cars; Raintree County), Mt. Broderick (Pullman, late 1926; solarium lounge, beveled glass,
# polished brass; L&N Southland in the 1940s and 1950s; bought from Pullman in 1958) and the Cardinal (J. G. Brill,
# 1927; red; the Frankfort and Cincinnati's Whiskey Route, Frankfort to Paris; passenger service ended 1952) from their
# 1997 National Register nominations (NRIS 97001343, 97001345, 97001344). Cut: The General tour, Monon 32's colors and
# date, the locomotive counts, the model railroad's size and scenes (the museum's own pages say "a large HO model train
# lay-out", play tables and a locomotive simulator). The depot highlight's "1910" had no source either.
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'kentucky-railway-museum-new-haven'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else PUBLISH_AT

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

def faq(n, old, new, count=1):
    global s
    i = s.index(f'<details id="faq-{n}">'); j = s.index('</details>', i)
    blk = s[i:j]
    assert blk.count(old) == count, (n, blk.count(old), old[:80])
    s = s[:i] + blk.replace(old, new) + s[j:]

RIDE = '/christmas-train-rides/kentucky/'
SCE, NPE, BWS = RIDE + 'santa-claus-express-new-haven', RIDE + 'north-pole-express-new-haven', RIDE + 'brunch-with-santa-new-haven'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHQJ = FHQ.replace('&amp;', '&')
def fhu(pk): return f'https://fareharbor.com/embeds/book/kyrail/items/{pk}/{FHQ}'
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
FHA = 'target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the museum&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
HERO = 'https://cdn.filestackcontent.com/crop=dim:[0,150,2560,1097]/KlidOTV2S6GFoyZjWeS5'
NR152 = 'https://npgallery.nps.gov/GetAsset/4bcaec09-6ea4-4bbc-b6e6-5a3ce14269aa'
NR665 = 'https://npgallery.nps.gov/GetAsset/afa761f5-79a2-4401-9bda-4d35ea425567'
NRMTB = 'https://npgallery.nps.gov/GetAsset/06bae226-7612-443c-b7e6-f3bd6ce2679a'
NRF55 = 'https://npgallery.nps.gov/GetAsset/1c745707-07bb-4148-b02c-f43346f457df'
KHS = 'https://explorekyhistory.ky.gov/items/show/252'

# 1. Header line, the old lede (shown under the Worker's history opener) ------------------------------------------
rep('New Haven, Kentucky &middot; Updated December 8, 2026 &middot;', 'New Haven, Kentucky &middot; Updated December 9, 2026 &middot;')
rep('<p class="rtt-post__lede">In 1990 a group of Louisville rail volunteers did something few museums ever manage: they bought seventeen miles of the old L&amp;N Lebanon Branch and started running their own trains on it, out of a brick depot on Main Street in New Haven.</p>',
    '<p class="rtt-post__lede">The museum runs its own trains on its own track, west from the brick depot on South Main Street to Gethsemane and Boston along the Rolling Fork River, from April to mid-December, with over 100 pieces of rolling stock in its collection.</p>')

# 2. Christmas: one card per train, by date, with the projected price, its own FareHarbor items and the ride page -----
i = s.index('<p>The museum runs three different Santa outings on the same December weekends')
j = s.index('</section><section class="rtt-mp-sec amx" id="story"')
old = s[i:j]
FIG = re.search(r'<figure class="amx-ph"><img src="https://cdn\.filestackcontent\.com/7tRXpBXRGC1FBKD447z9"[\s\S]*?</figure>', old).group(0)
assert old.count('<li class="amx-trip amx-trip--xmas">') == 3 and old.endswith('</button></p>'), 'christmas block changed'
NEW = ('<p>The museum runs three Santa outings on the same December weekends, all from the New Haven depot. The Santa Claus Express is a daytime ride with Santa aboard from the start; '
       'the North Pole Express leaves at 5:30 p.m. to pick Santa up at the North Pole and bring him back to New Haven for photos in the depot; and Brunch with Santa is a Sunday train to Gethsemane for brunch with him. '
       'On December 9 every remaining Santa Claus Express and North Pole Express departure, Premium Seating included, was sold out on FareHarbor; Brunch with Santa still had seats on both Sundays.</p>'
       + FIG +
       '<ol class="amx-list" role="list">'
       # Santa Claus Express
       '<li class="amx-trip amx-trip--xmas" id="ride-santa-claus-express"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b"><h3>Santa Claus Express</h3>'
       '<p class="amx-trip__k">Daytime, December 5 to 20, 2026. Still to run: December 12 and 19 at 11:30 a.m. and 2:30 p.m., December 13 and 20 at 2:30 p.m.; every one was sold out on December 9</p>'
       '<p>Santa is already aboard when you leave. He works his way down the coaches visiting every child while the train runs out through the Rolling Fork River valley with holiday music playing, so bring the Christmas list and the camera. '
       'The museum lists the outing at an hour and a half, about an hour of it on the train. Pajamas are welcome for the whole family. Come an hour early: a cookie and hot chocolate wait at Claus&rsquo;s Kitchen, along with small activities for the kids, and nothing but bottled water is allowed on the train.</p>'
       '<p class="amx-trip__fare"><b>$28 to $33</b> projected price: $28 for everyone 2 and up, $33 in Premium Seating (roomier seats, fewer riders per car), under 2 free. Select a button below to check for returned seats.</p>'
       f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{fhu(129258)}" {FHA} data-amx-book="santa-express">Check for returned seats{SR}</a>'
       f'<a class="amx-btn" href="{fhu(697533)}" {FHA} data-amx-book="santa-express-premium">Premium Seating{SR}</a>'
       f'<a class="amx-link" href="{SCE}">Santa Claus Express in New Haven: our full guide</a></div></div></li>'
       # North Pole Express
       '<li class="amx-trip amx-trip--xmas" id="ride-north-pole-express"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b"><h3>North Pole Express</h3>'
       '<p class="amx-trip__k">Evenings, December 5 to 20, 2026, one 5:30 p.m. train each night. Still to run: December 12, 13, 19 and 20; every one was sold out on December 9</p>'
       '<p>This time Santa is not on board when you pull out. The train rolls to the North Pole to collect him, and he rides back to New Haven with everyone. Back at the station families come into the depot for a visit and a photo with him. '
       'FareHarbor puts the train ride at about an hour; the museum lists the evening at an hour and a half. The museum encourages pajamas, and the cookie and cocoa stop here is the Claus&rsquo;s Kitchen Caboose, before you board.</p>'
       '<p class="amx-trip__fare"><b>$28 to $33</b> projected price: $28 for everyone 2 and up, $33 in Premium Seating, under 2 free. Select a button below to check for returned seats.</p>'
       f'<p>For riders 13 and up there is one more December listing: on December 9 FareHarbor still had <a href="{fhu(129321)}" {FHA} data-amx-book="cab-december">Locomotive Cab Ride{SR}</a> seats at 5:30 p.m. on December 12, 13, 19 and 20, '
       'the North Pole Express&rsquo;s departure time, one rider at a time with the engineer, $75. Call the museum at 1-800-272-0152 to ask which train that cab ride is on.</p>'
       f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{fhu(129262)}" {FHA} data-amx-book="north-pole-express">Check for returned seats{SR}</a>'
       f'<a class="amx-btn" href="{fhu(697539)}" {FHA} data-amx-book="north-pole-express-premium">Premium Seating{SR}</a>'
       f'<a class="amx-link" href="{NPE}">North Pole Express in New Haven: our full guide</a></div></div></li>'
       # Brunch with Santa
       '<li class="amx-trip amx-trip--xmas" id="ride-brunch-with-santa"><div class="amx-trip__n"><b>13</b><span>Dec</span></div><div class="amx-trip__b"><h3>Brunch with Santa</h3>'
       '<p class="amx-trip__k">Sundays, December 13 and 20, 2026: the train leaves at 9:45 a.m. and is back at 12:30 p.m.; both Sundays had seats on December 9</p>'
       '<p>A 30-minute train runs west to Gethsemane, where a shuttle takes everyone to The Legacy at Log Still for a buffet, children&rsquo;s crafts and a meet and greet with Santa from 10:30 to 11:45. The return train leaves at noon and is back in New Haven at 12:30. '
       'The menu lists fruit, breakfast breads, scrambled eggs, bacon, sausage, hashbrown casserole, biscuits and gravy, waffles, cookies, brownies, hot chocolate, milk and orange juice, with adult drinks for sale.</p>'
       '<p class="amx-trip__fare"><b>$58 to $73</b> projected price: $73 for adults 13 and up, $58 for children 2 to 12. Reservations required. Select the button below to see live pricing.</p>'
       '<p>Not wheelchair accessible; the museum points wheelchair users to the two Santa trains instead.</p>'
       f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{fhu(439788)}" {FHA} data-amx-book="brunch-santa">See live pricing{SR}</a>'
       f'<a class="amx-link" href="{BWS}">Brunch with Santa in New Haven: our full guide</a></div></div></li>'
       '</ol>' + DISC +
       '<p class="amx-note">Schools book their own Santa field trips on weekdays, December 1 to 4, 8 to 11 and 15 to 18, by phone. Dates, times and fares from kyrail.org and the museum&rsquo;s FareHarbor listings, checked December 9, 2026. '
       'The museum&rsquo;s Christmas tickets carry their own rule: cancel by October 31 for a full refund. <button type="button" class="amx-link" data-amx-alert="christmas-2027">Email me when the 2027 Santa trains open</button></p>')
s = s[:i] + NEW + s[j:]

# 3. History: the Civil War line from the Kentucky Historical Society, No. 152 from its National Register nomination ---
rep('data-teaser="The Lebanon Branch rails went down in 1855, the oldest stretch of the L&amp;N, and Morgan’s raiders went after them."',
    'data-teaser="The Lebanon Branch rails went down in 1855, and the engine that started the museum once pulled Theodore Roosevelt’s campaign train."')
rep('The first rails on the Lebanon Branch went down in 1855, making it the oldest stretch of the whole Louisville &amp; Nashville system, and during the Civil War Confederate raiders under John Hunt Morgan went after it.',
    'The first rails on the Lebanon Branch went down in 1855, and the museum calls it the oldest part of the whole Louisville &amp; Nashville system. '
    'In the Civil War the branch was a ready target for Confederate cavalry: on July 5, 1863, Union soldiers held the L&amp;N depot at Lebanon, farther east on the branch, for about five hours until John Hunt Morgan&rsquo;s raiders set it on fire.')
rep('<dl class="amx-roster"><div><dt><b>1948</b></dt>',
    '<dl class="amx-roster"><div><dt><b>1905</b></dt><dd>Rogers Locomotive Works in Paterson, New Jersey, builds L&amp;N 4-6-2 No. 152 for fast passenger trains, at a cost of $13,406. '
    'In 1912 it pulls Theodore Roosevelt&rsquo;s campaign train between Louisville and Cincinnati; later it works the Gulf Coast, including the L&amp;N&rsquo;s Pan American between Mobile and New Orleans.</dd></div>'
    '<div><dt><b>1948</b></dt>')
rep('<div><dt><b>1954</b></dt>',
    '<div><dt><b>1953</b></dt><dd>No. 152, the last engine of its class, comes out of service on February 17 and waits at Mobile. John E. Tilford, the L&amp;N president who decided to switch to diesels, sends the master mechanic a personal order not to scrap it.</dd></div>'
    '<div><dt><b>1954</b></dt>')

# 4. The depot museum and Don't miss: facts from the museum's pages and the National Register nominations -----------
rep('data-teaser="About 3,000 square feet of HO model railroad, a German village and carnival included, fill the brick depot."',
    'data-teaser="Play tables, a locomotive simulator and a large HO model railroad fill the exhibit hall in the brick depot."')
rep('play tables and a locomotive simulator, and a large HO model railroad in glass-covered dioramas that cover about 3,000 square feet, with a German village and carnival among the scenes.',
    'play tables, a locomotive simulator and a large HO model train layout.')
rep('<li><b>L&amp;N Combine No. 665</b><span>A rare wood and steel combine from the Jim Crow era with separate sections for Black and white passengers. In the 1960s it toured behind the Civil War locomotive The General.</span></li>',
    '<li><b>L&amp;N Combine No. 665</b><span>Built in 1913 by American Car Foundry in Jeffersonville, Indiana, with two passenger sections split by a baggage room, so Black and white riders sat apart under Kentucky&rsquo;s 1892 Separate Coach Law. '
    'Its National Register nomination calls it one of only two wood side, steel frame cars of its kind; it also appeared in the film Raintree County.</span></li>')
i = s.index('<li><b>Mt. Broderick</b>'); j = s.index('</li>', s.index('<li><b>Monon No. 32</b>')) + 5
assert s[i:j].count('<li>') == 3
s = s[:i] + ('<li><b>Mt. Broderick</b><span>A Pullman sleeping car built in Chicago in late 1926, with a solarium lounge, beveled glass and polished brass fixtures. It ran on the L&amp;N&rsquo;s Southland in the 1940s and 1950s, and the museum bought it from Pullman in 1958.</span></li>'
             '<li><b>The Cardinal</b><span>A bright red gasoline rail car built by J. G. Brill of Philadelphia in 1927 for the Frankfort and Cincinnati&rsquo;s &ldquo;Whiskey Route&rdquo; between Frankfort and Paris, Kentucky, named for the distilleries along it. It carried passengers, baggage, freight and mail until passenger service ended in 1952.</span></li>'
             '<li><b>The 1911 turntable</b><span>In the working shop area, where only the Behind the Scenes Guided Tour goes; book it at least 48 hours ahead.</span></li>') + s[j:]

# 5. Rides the rest of the year: projected prices, See live pricing, the cab ride's December dates -------------------
rep('No 2027 dates were posted on December 8, so each card has a button that sends you one email from us when they are.',
    'No 2027 dates were posted on December 9, so each card has a button that sends you one email from us when they are; the cab ride still has December dates.')
FARES = [
    ('<p class="amx-trip__fare">Adults $19 to $22, seniors and military adults $19.80, children $17, military children $15.30.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="boston">Email me when 2027 dates open</button></div>',
     '<p class="amx-trip__fare"><b>$17 to $22</b> projected price: adults $19 to $22, seniors and military adults $19.80, children $17, military children $15.30. Select the link below to see live pricing.</p>'
     f'<div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="boston">Email me when 2027 dates open</button><a class="amx-link" href="{fhu(518032)}" {FHA} data-amx-book="boston-price">See live pricing{SR}</a></div>'),
    ('<p class="amx-trip__fare">Adults $19, seniors and military adults $17.10, children $14, military children $12.60.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="gethsemane">Email me when 2027 dates open</button></div>',
     '<p class="amx-trip__fare"><b>$14 to $19</b> projected price: adults $19, seniors and military adults $17.10, children $14, military children $12.60. Select the link below to see live pricing.</p>'
     f'<div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="gethsemane">Email me when 2027 dates open</button><a class="amx-link" href="{fhu(517402)}" {FHA} data-amx-book="gethsemane-price">See live pricing{SR}</a></div>'),
    ('<p class="amx-trip__fare">$75 round trip.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="cab">Email me when 2027 dates open</button></div>',
     '<p class="amx-trip__fare"><b>$75</b> projected price for the round trip. FareHarbor listed cab ride seats at 5:30 p.m. on December 12, 13, 19 and 20, 2026. Select the button below to see live pricing.</p>'
     f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{fhu(129321)}" {FHA} data-amx-book="cab-price">See live pricing{SR}</a><button type="button" class="amx-btn" data-amx-alert="cab">Email me when 2027 dates open</button></div>'),
    ('<p class="amx-trip__fare">Price shown at booking.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="tour">Email me when 2027 dates open</button></div>',
     '<p class="amx-trip__fare">No fare is posted; FareHarbor shows it when you pick a date. Select the link below to see live pricing.</p>'
     f'<div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="tour">Email me when 2027 dates open</button><a class="amx-link" href="{fhu(144297)}" {FHA} data-amx-book="tour-price">See live pricing{SR}</a></div>'),
    ('<p class="amx-trip__fare">$250.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="throttle">Email me when 2027 dates open</button></div>',
     '<p class="amx-trip__fare"><b>$250</b> projected price for the session. Select the link below to see live pricing.</p>'
     f'<div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="throttle">Email me when 2027 dates open</button><a class="amx-link" href="{fhu(518002)}" {FHA} data-amx-book="throttle-price">See live pricing{SR}</a></div>'),
    ('<p class="amx-trip__fare">Price shown at booking.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="freight">Email me when 2027 dates open</button></div>',
     '<p class="amx-trip__fare">No fare is posted; FareHarbor shows it when you pick a date. Select the link below to see live pricing.</p>'
     f'<div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="freight">Email me when 2027 dates open</button><a class="amx-link" href="{fhu(529476)}" {FHA} data-amx-book="freight-price">See live pricing{SR}</a></div>'),
]
for a, b in FARES: rep(a, b)
rep('<p class="amx-trip__k">On regular excursions, one rider at a time</p>', '<p class="amx-trip__k">On regular excursions, one rider at a time; next listed December 12, 2026 at 5:30 p.m.</p>')
rep('<p class="amx-note">Fares from the museum&rsquo;s FareHarbor listings and kyrail.org, checked December 8, 2026.',
    DISC + '<p class="amx-note">Fares from the museum&rsquo;s FareHarbor listings and kyrail.org, checked December 9, 2026.')

# 6. Coaches and fares ---------------------------------------------------------------------------------------------
rep('data-teaser="Four steam and twelve diesel engines, and the heated 1950 Pullman coaches you will most likely ride."',
    'data-teaser="Over 100 pieces of rolling stock, and the heated 1950 Pullman coaches you will most likely ride."')
rep(' to coaches and cabooses, with four steam and twelve diesel locomotives.', ' to coaches and cabooses.')
rep('<div class="amx-tbl"><table><caption class="rtt-sr">Kentucky Railway Museum fares, checked December 8, 2026</caption>',
    '<div class="amx-tbl" id="fares" tabindex="0" role="region" aria-label="Kentucky Railway Museum fares"><table><caption class="rtt-sr">Kentucky Railway Museum fares, checked December 9, 2026</caption>')
rep('<th scope="row">Santa Claus Express</th>', f'<th scope="row"><a href="{SCE}">Santa Claus Express</a></th>')
rep('<th scope="row">North Pole Express</th>', f'<th scope="row"><a href="{NPE}">North Pole Express</a></th>')
rep('<th scope="row">Brunch with Santa</th>', f'<th scope="row"><a href="{BWS}">Brunch with Santa</a></th>')
rep('<td>Child price is for 2 and up</td>', '<td>Adults are 13 and up</td>')

# 7. Panel, Sources, checked lines ------------------------------------------------------------------------------------
rep('<li>Replica 1910 L&amp;N depot museum</li>', '<li>Replica L&amp;N depot museum</li>')
rep('<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 8, 2026.', '<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 9, 2026.')
rep('<li><a href="https://en.wikipedia.org/wiki/Kentucky_Railway_Museum" target="_blank" rel="noopener">Kentucky Railway Museum on Wikipedia<span class="rtt-sr">(opens in a new tab)</span></a></li>', '')
def src_li(url, name): return f'<li><a href="{url}" target="_blank" rel="noopener">{name}{SR}</a></li>'
rep(f'<li><a href="https://fareharbor.com/embeds/book/kyrail/" target="_blank" rel="noopener">Kentucky Railway Museum on FareHarbor{SR}</a></li></ul>',
    f'<li><a href="https://fareharbor.com/embeds/book/kyrail/{FHQ}" {FHA}>Kentucky Railway Museum on FareHarbor{SR}</a></li>'
    + src_li('https://kyrail.org/train-rides/6/', 'Museum field trips page')
    + src_li(NR152, 'National Register of Historic Places: L &amp; N Steam Locomotive #152, nomination (1974)')
    + src_li(NR665, 'National Register of Historic Places: Louisville and Nashville Combine Car Number 665, nomination (1997)')
    + src_li(NRMTB, 'National Register of Historic Places: Mt. Broderick Pullman Lounge-Obs-Sleeping Car, nomination (1997)')
    + src_li(NRF55, 'National Register of Historic Places: Frankfort and Cincinnati Model 55 Rail Car, nomination (1997)')
    + src_li(KHS, 'Kentucky Historical Society, ExploreKYHistory: Battle at Lebanon')
    + '</ul>')
rep('<p>Facts come from the museum&rsquo;s own website, its FareHarbor booking pages and social pages, and for history Wikipedia. First written October 19, 2026; dates, fares and policies rechecked December 8, 2026.',
    '<p>Facts come from the museum&rsquo;s own website, its FareHarbor booking pages and social pages. History is from the museum&rsquo;s history page and FAQ, the National Register nominations for L&amp;N 152 and three of the museum&rsquo;s cars, and the Kentucky Historical Society. First written October 19, 2026; dates, fares and policies rechecked December 9, 2026.')

# 8. FAQ (visible answers, then the FAQPage text) ---------------------------------------------------------------------
rep('and closed Mondays, as posted on December 8, 2026.', 'and closed Mondays, as posted on December 9, 2026.', 2)
faq(3, 'As of December 8, 2026: the ride to Boston', 'As of December 9, 2026: the ride to Boston')
faq(3, 'Brunch with Santa $73 and $58, and a cab ride $75.', 'Brunch with Santa $73 for adults and $58 for children 2 to 12, and a cab ride $75.')
faq(3, 'included with any train ticket.</p>', 'included with any train ticket. The <a href="#fares">fare table</a> has every fare.</p>')
faq(4, 'the daytime Santa Claus Express with Santa aboard, the 5:30 p.m. North Pole Express that picks Santa up at the North Pole, and Brunch with Santa at The Legacy at Log Still on December 13 and 20, 2026.',
    f'the daytime <a href="{SCE}">Santa Claus Express</a> with Santa aboard, the 5:30 p.m. <a href="{NPE}">North Pole Express</a> that picks Santa up at the North Pole, and <a href="{BWS}">Brunch with Santa</a> at The Legacy at Log Still on December 13 and 20, 2026.')
faq(5, 'On December 8, 2026 every remaining Santa Claus Express and North Pole Express departure, December 12 to 20, showed as unavailable on FareHarbor, including Premium Seating. Brunch with Santa still had seats both Sundays. Check the calendar for returned seats.',
    f'On December 9, 2026 every remaining <a href="{SCE}">Santa Claus Express</a> and <a href="{NPE}">North Pole Express</a> departure, December 12 to 20, was sold out on FareHarbor, Premium Seating included. <a href="{BWS}">Brunch with Santa</a> still had seats on both Sundays. Check the calendars for returned seats.')
faq(7, 'and the Santa trains are listed at 90 minutes.', 'and the museum lists the Santa trains at an hour and a half; FareHarbor puts the North Pole Express&rsquo;s train ride at about an hour, before Santa photos in the depot.')
faq(10, 'needs boiler and running gear work.', 'needs boiler and running gear work. Its National Register nomination records that it pulled Theodore Roosevelt&rsquo;s 1912 campaign train between Louisville and Cincinnati.')
J = '#faq-'
rep('"text": "As of December 8, 2026: the ride to Boston is $19 to $22 for adults and $17 for children, the Gethsemane ride $19 and $14, the Santa trains $28 for everyone 2 and up ($33 Premium Seating), Brunch with Santa $73 and $58, and a cab ride $75. Museum-only admission is $7 adults and $3 children, included with any train ticket."',
    '"text": "As of December 9, 2026: the ride to Boston is $19 to $22 for adults and $17 for children, the Gethsemane ride $19 and $14, the Santa trains $28 for everyone 2 and up ($33 Premium Seating), Brunch with Santa $73 for adults and $58 for children 2 to 12, and a cab ride $75. Museum-only admission is $7 adults and $3 children, included with any train ticket. The fare table has every fare."')
rep('"text": "On December 8, 2026 every remaining Santa Claus Express and North Pole Express departure, December 12 to 20, showed as unavailable on FareHarbor, including Premium Seating. Brunch with Santa still had seats both Sundays. Check the calendar for returned seats."',
    '"text": "On December 9, 2026 every remaining Santa Claus Express and North Pole Express departure, December 12 to 20, was sold out on FareHarbor, Premium Seating included. Brunch with Santa still had seats on both Sundays. Check the calendars for returned seats."')
rep('The Gethsemane ride is about 45 minutes, and the Santa trains are listed at 90 minutes."',
    'The Gethsemane ride is about 45 minutes, and the museum lists the Santa trains at an hour and a half; FareHarbor puts the North Pole Express’s train ride at about an hour, before Santa photos in the depot."')
rep('needs boiler and running gear work. Volunteers first restored it in 1985 after thirteen years of work. Crew 152 posts updates on Facebook, and you can donate to its own fund."',
    'needs boiler and running gear work. Its National Register nomination records that it pulled Theodore Roosevelt’s 1912 campaign train between Louisville and Cincinnati. Volunteers first restored it in 1985 after thirteen years of work. Crew 152 posts updates on Facebook, and you can donate to its own fund."')

# 9. Structured data: Wikipedia citation out (sameAs stays), the brunch fare names, publish date, a railroad photo ------
rep(', {"@type": "CreativeWork", "name": "Kentucky Railway Museum (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Kentucky_Railway_Museum"}',
    f', {{"@type": "CreativeWork", "name": "National Register of Historic Places: L & N Steam Locomotive #152, nomination", "url": "{NR152}"}}'
    f', {{"@type": "CreativeWork", "name": "Kentucky Historical Society, ExploreKYHistory: Battle at Lebanon", "url": "{KHS}"}}')
rep('"name": "Adult", "price": 73,', '"name": "Adult 13+", "price": 73,')
rep('"name": "Child 2 and up", "price": 58,', '"name": "Child 2 to 12", "price": 58,')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08T16:00:00-08:00"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
RALLY = '{"@type": "ImageObject", "url": "https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png", "width": 1200, "height": 1200, "caption": "Watercolor from Rally Takes the Train: Dad gives Rally the corgi a boost up the big train stairs"}'
PHOTO = f'{{"@type": "ImageObject", "url": "{HERO}", "width": 2560, "height": 1097, "caption": "Santa at the Kentucky Railway Museum. Photo: Kentucky Railway Museum"}}'
rep(f'"primaryImageOfPage": {RALLY}', f'"primaryImageOfPage": {PHOTO}')
rep(f'"image": {RALLY}, "thumbnailUrl": "https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png"',
    f'"image": {PHOTO}, "thumbnailUrl": "{HERO}"')
# breadcrumb contrast and 24px text buttons (playbook 9c, 9g)
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}.rtt-post.rtt-post.amx-page .amx-tbl th a{display:inline-block;min-height:24px;line-height:24px}</style><nav class="rtt-mp-crumb"')

# checks ----------------------------------------------------------------------------------------------------------------
for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(m.group(1))
assert 'December 8' not in s and '2026-12-08' not in s, 'a December 8 date is left'
assert 'Rally_Takes_The_Train_Page_' not in s
assert 'Wikipedia' not in re.sub(r'<script[\s\S]*?</script>', '', s), 'visible Wikipedia'
ld = ' '.join(re.findall(r'<script type="application/ld\+json">([\s\S]*?)</script>', s))
assert not re.search(r'"citation"[^\]]*wikipedia', ld, re.I)
for u in re.findall(r'https://fareharbor\.com/[^"\s<]*', s):
    assert 'asn-ref=rallytakesthetrain-usd' in u and 'ref=rallytakesthetrain-usd' in u, u
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'asn-ref=rallytakesthetrain-usd', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')), a[:160]
for bad in ['German village', 'The General', 'Monon', 'twelve diesel', '3,000 square feet', '1910 L&amp;N']:
    assert bad not in s, bad

def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', '&mdash;', '&ndash;']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest(), len(src))
print('new ', hashlib.sha256(s.encode()).hexdigest(), len(s))
