# Saratoga Corinth & Hudson Railway guide to the Colebrookdale standard (Dec 9 2026, museum agent 4).
# Find and replace edits on the stored post body (<slug>.prev.html); every replacement must match exactly once.
# Usage: python3 <this> <prev.html> <out.html> <publish ISO time, Pacific> <"Month D, YYYY">
import sys, hashlib
src = open(sys.argv[1]).read(); s = src
PUB, DAY = sys.argv[3], sys.argv[4]
def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:120])
    s = s.replace(old, new)

FH = lambda pk: f"https://fareharbor.com/embeds/book/corinthtrain/items/{pk}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
def btn(pk, key):
    return f'<a class="amx-btn amx-btn--go" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">See live pricing<span class="rtt-sr"> (opens in a new tab)</span></a>'
def cal(pk, key, label):
    return f'<a class="amx-link" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>'
NOTE = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
RIDE = '/christmas-train-rides/new-york/candy-cane-express-corinth'

# 1. Christmas section: heading, the card (dates, times, projected price, See live pricing, ride page named), board date
rep('<h2 id="scx-xmas-h">Peppermint runs out of Corinth Station</h2>', '<h2 id="scx-xmas-h">The Candy Cane Express, through December 20</h2>')
i = s.find('<li class="amx-trip amx-trip--xmas">'); j = s.find('</li>', i) + 5
assert s.count('<li class="amx-trip amx-trip--xmas">') == 1
card = f'''<li class="amx-trip amx-trip--xmas" id="ride-corinth"><div class="amx-trip__n"><b>20</b><span>Dec</span></div><div class="amx-trip__b"><h3>The Candy Cane Express from Corinth</h3><p class="amx-trip__k">Through Sunday, December 20: Wednesdays and Fridays at 5 and 7 pm, Saturdays and Sundays at 1, 3, 5 and 7 pm</p><p>An hour south from Corinth Station into the Southern Adirondacks and back, with Santa and elves in the aisle. You choose a car, not just a seat, so look at the table below before you click a time. Any child older than one needs a ticket on this train, because seats are limited; babies under one ride free on a grown-up&rsquo;s lap. The railway says the trains fill quickly.</p><p class="amx-times">December 9, 11, 16 and 18: 5:00 and 7:00 pm. December 12, 13, 19 and 20: 1:00, 3:00, 5:00 and 7:00 pm. All 24 trains were open for booking when we checked.</p><p class="amx-trip__fare"><b>$30 to $50</b> projected price, from a child in a standard coach to an adult at a First Class table; lap children 1 to 3 are $18. Select the button below to see live pricing.</p><div class="amx-trip__act">{btn(406203, "candy-cane-express")}<a class="amx-link" href="{RIDE}">Candy Cane Express in Corinth: our full guide</a></div></div></li>'''
s = s[:i] + card + s[j:]
rep('when we checked on December 8, 2026. Tap a time to go straight to that train', 'when we checked on December 9, 2026. Tap a time to go straight to that train')
rep('aria-label="Candy Cane Express departures open on December 8, 2026"', 'aria-label="Candy Cane Express departures open on December 9, 2026"')
# the header photo is now the observation car; the section shows Santa in a coach aisle instead
rep('<img src="https://cdn.filestackcontent.com/resize=width:1200/rotate=deg:exif/YzHgNinBTdulfgri5YGW" width="1200" height="800" alt="A dark green observation car trimmed with Christmas lights and wreaths, standing in snow at dusk with Santa at the window" loading="lazy" decoding="async"><figcaption>A lit observation car waits in the snow on a Candy Cane Express evening.',
    '<img src="https://cdn.filestackcontent.com/resize=width:1200/rotate=deg:exif/CFeSVQ36SNqaggzFVArQ" width="1200" height="900" alt="Santa with his arms spread in the aisle of a coach hung with garland and candy cane bows, red seats on both sides" loading="lazy" decoding="async"><figcaption>Santa walks the aisle on the Candy Cane Express.')
rep('<caption class="rtt-sr">Candy Cane Express fares by car from the railway&#x27;s FareHarbor booking page, checked December 8, 2026</caption>',
    '<caption class="rtt-sr">Candy Cane Express fares by car from the railway&#x27;s FareHarbor booking page, checked December 9, 2026</caption>')
rep('<p class="amx-note">Dates, times and open departures from the railway&rsquo;s FareHarbor calendar; fares by car from its FareHarbor booking page; car descriptions and the snow rule from its Candy Cane Express page and FAQ. Checked December 8, 2026. Booking through our FareHarbor buttons may earn Rally Takes the Train a small commission from FareHarbor at no cost to you.</p>', NOTE)

# 2. History: Durant's line to North Creek and Roosevelt's night ride (North Creek Depot Museum)
rep('<h3 class="amx-h3">Many hands on one roadbed from Durant&rsquo;s day</h3>',
    '''<h3 class="amx-h3">The line Roosevelt rode to the presidency</h3>
<p>The man behind the track was Dr. Thomas C. Durant, a vice president of the Union Pacific Railroad. He bought out the earlier companies on this north to south route, reorganized them as the Adirondack Company and planned a line from Saratoga all the way to Ogdensburg. The roadbed reached North Creek in 1871, and there the work stopped. For the next 73 years North Creek was the end of the track, its station handling freight from the garnet mine, the tannery and Durant&rsquo;s woodworking plant, and above all summer visitors bound for the lakes and hotels farther north.</p>
<p>That is why the line has its place in American history. On September 14, 1901, after his famous night ride through the mountains, Vice President Theodore Roosevelt reached the North Creek station and learned there that President McKinley had died and that he was now President. In 1901 the rails ended at North Creek, so the line south through Corinth was the way out by train. In the 1930s the Delaware &amp; Hudson ran ski trains up the branch from Schenectady and New York City to the first downhill ski center in the state, on Gore Mountain, and in World War II it pushed the line 33 miles beyond North Creek to Tahawus to carry titanium for the war effort. The North Creek station, little changed since it was built in 1872, is now the North Creek Depot Museum and is on the State and National Registers.</p>
<h3 class="amx-h3">Many hands on one roadbed from Durant&rsquo;s day</h3>''')
rep('<li><b>1889</b>', '<li><b>1871</b><span>The line reaches North Creek, which stays the end of the track until 1944.</span></li><li><b>1901</b><span>At the North Creek station, Vice President Theodore Roosevelt learns that President McKinley has died and that he is President.</span></li><li><b>1889</b>')
rep('<li><b>1996</b>', '<li><b>1930s</b><span>Delaware &amp; Hudson ski trains run up the branch to North Creek and Gore Mountain.</span></li><li><b>1944</b><span>The line is extended 33 miles from North Creek to Tahawus to carry titanium for the war.</span></li><li><b>1996</b>')

# 3. Other trips: projected price lines, See live pricing on what is on sale, alerts first where nothing is
rep('<p class="amx-trip__k">Select days June to October; from $15</p>', '<p class="amx-trip__k">Select days June to October; 2027 dates not posted yet</p>')
rep('which is the loudest seat and the favorite of engine fans.</p><div class="amx-trip__act">' + cal(692326, "scenic-express", "Scenic Express").replace('amx-link" href', 'amx-link" href') + '<button type="button" class="amx-btn" data-amx-alert="scenic">Alert me for summer 2027</button></div>',
    'which is the loudest seat and the favorite of engine fans.</p><p class="amx-trip__fare"><b>$10 to $35</b> projected price, from a child on the one hour Scenic Express to an adult at a First Class table on the longer ride, by the railway&rsquo;s posted fares. Select the button below to hear when 2027 dates open.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="scenic">Alert me for summer 2027</button>' + cal(692326, "scenic-express", "Scenic Express booking calendar") + '</div>')
rep('<p class="amx-trip__k">From $10; boards at the Greenfield Caboose and King&rsquo;s Station, 4000 Route 9N, Greenfield</p>', '<p class="amx-trip__k">Boards at the Greenfield Caboose and King&rsquo;s Station, 4000 Route 9N, Greenfield</p>')
rep('the 1920s D&amp;H caboose up close.</p><div class="amx-trip__act">' + cal(474111, "greenfield-flyer", "Greenfield Flyer") + '</div>',
    'the 1920s D&amp;H caboose up close. Trips leave every hour from 11 am to 2 pm on the days it runs, behind D&amp;H 3021.</p><p class="amx-trip__fare"><b>$5 to $10</b> projected price, children 12 and under to adults. No 2027 dates are posted yet; select the button below for the calendar.</p><div class="amx-trip__act">' + cal(474111, "greenfield-flyer", "Greenfield Flyer booking calendar") + '</div>')
rep('<p class="amx-trip__k">March weekends from $15; Cottontail from $25; the Hadley Express from $10</p>', '<p class="amx-trip__k">March and April; 2027 dates not posted yet</p>')
rep('from either end.</p><div class="amx-trip__act">' + cal(429595, "leprechaun", "Leprechaun Limited") + '<button type="button" class="amx-btn" data-amx-alert="spring">Alert me for spring 2027</button></div>',
    'from either end.</p><p class="amx-trip__fare"><b>$10 to $35</b> projected price, from the Hadley Express to an adult First Class seat on the Leprechaun Limited or Cottontail Express. Select the button below to hear when 2027 dates open.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="spring">Alert me for spring 2027</button>' + cal(429595, "leprechaun", "Leprechaun Limited booking calendar") + '</div>')
rep('<p class="amx-trip__k">October; Autumn Explorer from $15, Pumpkin Picker from $30</p>', '<p class="amx-trip__k">September and October; the first 2027 Autumn Explorer is on sale</p>')
rep('built around the legend.</p><div class="amx-trip__act">' + cal(404071, "pumpkin", "Pumpkin Picker") + '<button type="button" class="amx-btn" data-amx-alert="fall">Alert me for fall 2027</button></div>',
    'built around the legend. The first 2027 date is already up: an Autumn Explorer on Sunday, September 19, 2027, at 11:00 am, with seats in the railway&rsquo;s 1916 Pullman observation car, Kayadeross Creek, as well as coach, the lounge car and First Class.</p><p class="amx-trip__fare"><b>$10 to $65</b> projected price for that Autumn Explorer, from a child in a standard coach to a seat in the Pullman. Pumpkin Picker tickets started at $30 this year. Select the button below to see live pricing.</p><div class="amx-trip__act">' + btn(396880, "autumn-explorer") + '<button type="button" class="amx-btn" data-amx-alert="fall">Alert me for fall 2027</button>' + cal(404071, "pumpkin", "Pumpkin Picker booking calendar") + '</div>')
rep('<p class="amx-trip__k">From $200; 1.5 hours</p>', '<p class="amx-trip__k">1.5 hours; one seat per train</p>')
rep('It is loud in the cab.</p><div class="amx-trip__act">' + cal(357314, "cab", "Locomotive Ride") + '</div>',
    'It is loud in the cab.</p><p class="amx-trip__fare"><b>$200</b> projected price for the cab seat, the same on the Candy Cane Express; a second adult riding with a younger child adds $50. Select the button below to see live pricing.</p><div class="amx-trip__act">' + btn(357314, "cab") + '</div>')
rep('round out the adult list.</p><div class="amx-trip__act"><a class="amx-link" href="https://corinthtrain.com/all-activities/" target="_blank" rel="noopener">Every upcoming ride<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    'round out the adult list. The next of them on sale is the Wine and Chocolate Train to Greenfield on February 12, 13 and 14, 2027, with chocolates from Saratoga Candy Company; children can ride in the Deluxe Coach, and the lounge car is 21 and over.</p><p class="amx-trip__fare"><b>$15 to $55</b> projected price for the Wine and Chocolate Train, from a child in the Deluxe Coach to an adult at a First Class table. Select the button below to see live pricing.</p><div class="amx-trip__act">' + btn(434866, "wine-chocolate") + '<a class="amx-link" href="https://corinthtrain.com/all-activities/" target="_blank" rel="noopener">Every upcoming ride<span class="rtt-sr"> (opens in a new tab)</span></a></div>')
rep('<p class="amx-note">Ride names, starting fares and durations from the railway&rsquo;s activity pages and FareHarbor listings, checked December 8, 2026. Starting fares can change by date and car.</p>', NOTE)

# 4. FAQ: season dates that stay true, the fare table, the train's ride page by name; JSON-LD mirrors the text
OLD1 = 'Yes. The 2026 season runs to Sunday December 20. Trains still to run leave Corinth Station on December 9, 11, 12, 13, 16, 18, 19 and 20, at 5 and 7 pm on Wednesdays and Fridays and at 1, 3, 5 and 7 pm on weekends. All of them were open for booking on December 8.'
NEW1 = 'Yes. The 2026 season runs to Sunday December 20, from Corinth Station: 5 and 7 pm trains on December 9, 11, 16 and 18, and 1, 3, 5 and 7 pm trains on December 12, 13, 19 and 20. Every one was open for booking when we checked on December 9.'
rep(OLD1 + '</p>', NEW1 + f' Our <a href="{RIDE}">Candy Cane Express in Corinth</a> guide has the full schedule.</p>')
rep('"text": "' + OLD1 + '"', '"text": "' + NEW1 + '"')
rep('the private caboose $890 and the cab seat $200. Babies under 1 ride free on a lap.</p>', 'the private caboose $890 and the cab seat $200. Babies under 1 ride free on a lap. Every car is in the <a href="#cars">fare table under Pick a car</a>.</p>')
rep('Santa, elves, candy canes, cookies and hot chocolate are part of the ride.</p>', f'Santa, elves, candy canes, cookies and hot chocolate are part of the ride. Dates and seats are in our <a href="{RIDE}">Candy Cane Express in Corinth</a> guide.</p>')
OLD15 = 'The Adirondack Company, under Dr. Thomas Durant, built the line from Saratoga Springs to North Creek; the railway dates it to 1864. The Delaware &amp; Hudson took control in 1889, and the route became its Adirondack Branch.'
ADD15 = ' The track reached North Creek in 1871, and it was at the North Creek station on September 14, 1901, that Theodore Roosevelt learned he was President.'
rep(OLD15 + '</p>', OLD15 + ADD15 + '</p>')
rep('"text": "' + OLD15.replace('&amp;', '&') + '"', '"text": "' + OLD15.replace('&amp;', '&') + ADD15 + '"')
rep('the Greenfield Flyer from $10,', 'the Greenfield Flyer from $5,', 2)
rep('Scenic rides from $15 June to October,', 'Scenic rides from $10 June to October,', 2)

# 5. Sources and dates
rep('<li><a href="https://en.wikipedia.org/wiki/Saratoga_Corinth_and_Hudson_Railway"',
    '<li><a href="https://northcreekdepotmuseum.org/about/" target="_blank" rel="noopener">North Creek Depot Museum: About the North Creek Railroad Station<span class="rtt-sr"> (opens in a new tab)</span></a></li><li><a href="https://corinthtrain.com/all-activities/" target="_blank" rel="noopener">Saratoga Corinth &amp; Hudson Railway: all train rides and fares<span class="rtt-sr"> (opens in a new tab)</span></a></li><li><a href="https://en.wikipedia.org/wiki/Saratoga_Corinth_and_Hudson_Railway"')
rep('mileposts from its Mile Post Guide; ownership dates from Wikipedia and Railpace. All checked December 8, 2026.',
    'mileposts from its Mile Post Guide; ownership dates from Wikipedia and Railpace; Durant, North Creek and Roosevelt from the North Creek Depot Museum. All checked December 9, 2026.')
rep('Updated December 8, 2026', f'Updated {DAY}')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08T08:00:00-05:00"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"', f'"datePublished": "{PUB[:10]}", "dateModified": "{PUB[:10]}", "lastReviewed": "{PUB[:10]}"')

open(sys.argv[2], 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest()[:16], len(src), 'new', hashlib.sha256(s.encode()).hexdigest()[:16], len(s))
