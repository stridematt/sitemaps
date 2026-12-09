import json, re, html as H
SLUG='little-river-railroad-coldwater-michigan'
U='https://www.rallytakesthetrain.com/museums/'+SLUG
W='/home/claude/museum-work/'+SLUG+'/'
OLD=open(W+'orig.html').read()
AM=open(W+'am.html').read()
CSS=re.search(r'<style id="amx-css">[\s\S]*?</style>',AM).group(0)
NT='<span class="rtt-sr"> (opens in a new tab)</span>'
def ext(href,label,cls='amx-link'): return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
FHQ='?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
def fh(pk,label,key,cls='amx-btn amx-btn--go'):
    return f'<a class="{cls}" href="https://fareharbor.com/embeds/book/littleriverrailroad/items/{pk}/{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{label}{NT}</a>'
def alert(key,label): return f'<button type="button" class="amx-link" data-amx-alert="{key}">{label}</button>'
FS='https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:900/'
SITE='https://littleriverrailroad.com/wp-content/uploads/'
XPAGE='/christmas-train-rides/michigan/christmas-express-coldwater'

# ---------- top block: verbatim except dated facts and the book promos ----------
i_end=OLD.find('<div class="rtt-mp-adult"><!-- /rtt-post: flip book sits outside the article styles -->')
assert i_end>0
top=OLD[:i_end]
def rep(a,b,cnt=1):
    global top
    assert top.count(a)==cnt,(a,top.count(a)); top=top.replace(a,b)
k0=top.find('<div class="kz-rally">'); k1=top.find('<details class="kz-src">',k0)
seg=top[k0:k1]; assert 'I ride a train in my book' in seg
seg2=seg.replace('<h2 data-say>I ride a train in my book, too!</h2>','<h2 data-say>Color the Little River trains at home</h2>')
a='<p data-say>In my book, I take my very first train ride to visit my grand-paw-rents, and Dad gives me a boost up the big train steps. On the Little River Railroad, a real steam engine pulls you past farm fields and small towns all the way to Quincy and back. Download my Little River Railroad coloring book to keep exploring at home!</p>'
assert a in seg2
seg2=seg2.replace(a,'<p data-say>On the Little River Railroad, a real steam engine pulls you past farm fields and small towns all the way to Quincy and back. Kelsey made a coloring book just for this railroad, so print it out and color engine 110, little Number 1 and the red cars at home.</p>')
seg2=seg2.replace('<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL" target="_blank" rel="noopener">Get the book</a>','')
seg2=seg2.replace('src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791839258/Rally_Takes_The_Train_Page_10.png" alt="Watercolor of a conductor in a blue suit shaking Rally&#x27;s paw on the train"',
 'src="'+FS.replace('900','600')+'rhLC269DQAmG64UYB3o0" alt="The red Little River Railroad caboose 1976 strung with Christmas lights and a lit wreath at dusk" style="object-fit:cover"')
assert 'amazon' not in seg2.lower() and 'my book' not in seg2 and 'coloring book' in seg2 and 'Rally_Takes' not in seg2
top=top[:k0]+seg2+top[k1:]
m=re.search(r'<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791348614/Rally_Takes_The_Train.jpg"[^>]*>',top)
top=top[:m.start()]+'<img src="https://www.rallytakesthetrain.com/s/oea3cdp5lb0ex91qtcckv4cukn4y4h" alt="Black steam locomotive 110 letting off white steam beside green trees, with small flags on the front" width="336" height="336" style="object-fit:cover" loading="lazy">'+top[m.end():]
rep('Updated November 2, 2026 &middot; 14 min read','Updated December 8, 2026 &middot; 16 min read')
rep('Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.','Fares and trip dates from the railroad&rsquo;s schedule page and its FareHarbor listings, checked December 8, 2026. Confirm before you go.')
assert 'amazon.com' not in top.lower() and 'rtt-s1' not in top and 'Rally_Takes_The_Train' not in top

# ---------- Christmas ----------
xmas=f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="lrx-xmas-h"><h2 id="lrx-xmas-h">Santa&rsquo;s last steam weekend out of Coldwater</h2>
<p>The Christmas Express is a steam-hauled round trip from the Park Avenue station to Quincy and back, about an hour and a half, with Santa visiting passengers on board along the way. Tickets had to be bought ahead this year, and the railroad has marked the whole 2026 run <b>sold out</b>. Three departures are left on the calendar, all full: <b>Saturday, December 12, at 1 pm and 4 pm</b>, and <b>Sunday, December 13, at 1 pm</b>.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>3</b><span>trips left</span></div><div class="amx-trip__b"><h3>Christmas Express with Santa</h3><p class="amx-trip__k">Saturday, Dec. 12: 1 pm and 4 pm &middot; Sunday, Dec. 13: 1 pm &middot; Every seat sold</p><p>The 4 pm Saturday train comes back to Coldwater after dark, when the engine, the coaches and caboose 1976 are lit up in strings of colored bulbs. The coaches are antique, so heat is only as good as the old cars allow; the railroad&rsquo;s own listing asks riders to dress for the weather. Regular fares applied: adults 12 and up $22, children 3 to 11 $15, under 3 free, plus fees, with private cabooses at $225 and $325.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{XPAGE}">Our Christmas Express ride page</a>{fh(533515,"Check FareHarbor for a returned seat","christmas-express","amx-link")}</div></div></li>
</ol>
<ul class="amx-cal" role="list"><li><b>Nov. 28</b><span>Christmas Express with Quincy Stop and Shop, 11 am and 2:30 pm: Santa on board plus a longer Quincy stop for holiday shopping downtown. Ran, sold out.</span></li><li><b>Dec. 5 and 6</b><span>Christmas Express, Saturday 1 and 4 pm, Sunday 1 pm. Ran, sold out.</span></li><li><b>Dec. 12</b><span>Christmas Express, 1 pm and 4 pm. Sold out.</span></li><li><b>Dec. 13</b><span>Christmas Express, 1 pm, the last steam train of the year. Sold out.</span></li></ul>
<div class="lrx-duo"><figure class="amx-ph"><img src="{FS}qf8HW6PHSLSlfzDeHFtz" width="900" height="1200" alt="Santa in a red suit sitting with a small child in a striped seat inside a green Little River Railroad coach decorated with stockings" loading="lazy" decoding="async"><figcaption>Santa makes the rounds seat by seat. <span>Photo: Little River Railroad</span></figcaption></figure><figure class="amx-ph"><img src="{FS}V01q9fQjT4K6pDF6AbYu" width="900" height="1200" alt="The Little River Railroad steam engine and train outlined in colored Christmas lights at dusk beside a snowy field" loading="lazy" decoding="async"><figcaption>The lit train after the late Saturday run. <span>Photo: Little River Railroad</span></figcaption></figure></div>
<h3 class="amx-h3">When every Christmas seat is gone</h3>
<ul class="amx-dos" role="list"><li><b>Watch for a returned seat.</b> Tickets are non-refundable, but holders can exchange them for another trip of the same price in the same season, so a seat can reappear on FareHarbor. The railroad takes simple questions by text at 260-316-0529.</li><li><b>Pleasant Lake, Indiana, 26 miles south.</b> The Fort Wayne Railroad Historical Society runs its <a href="/christmas-train-rides/indiana/indiana-christmas-train-pleasant-lake">Indiana Christmas Train</a> on December weekends through December 22, on the same Steuben County line where the Little River Railroad gave its first rides.</li><li><b>Hesston, Indiana, about 91 miles west.</b> <a href="/christmas-train-rides/indiana/santas-candy-cane-express-hesston">Santa&rsquo;s Candy Cane Express</a> runs December 12 and 13 at the steam museum of the LaPorte County society that sold Number 1 to Coldwater in 2000.</li><li><b>Coopersville, Michigan, about 91 miles north.</b> The <a href="/christmas-train-rides/michigan/santa-train-coopersville">Coopersville &amp; Marne Santa Train</a> runs weekends through December 20.</li><li><b>Next year.</b> All of 2026 sold out ahead of time, as the Pumpkin Train did. {alert("christmas","Get one email when the 2027 Christmas Express is announced")}</li></ul>
<p class="amx-note">Departures and the sold-out status come from the railroad&rsquo;s Special Events and Schedule and Fares pages and its FareHarbor calendar, checked December 8, 2026. Nearby rides are from our own Christmas train listings; check seats on each page.</p></section>'''

# ---------- story ----------
SVG='''<figure class="amx-prof" id="lrx-map" aria-labelledby="lrx-map-c"><svg viewBox="0 0 440 200" role="img" aria-labelledby="lrx-map-t lrx-map-d"><title id="lrx-map-t">Sketch of the Little River Railroad trips from Coldwater</title><desc id="lrx-map-d">Not to scale. Trains leave the station on West Park Avenue in Coldwater and run east on Indiana Northeast Railroad track to Quincy, where the engine runs around the train during a half hour layover beside the village park. The Hillsdale Flyer carries on east to Hillsdale. To the west, the old line toward Sturgis is gone; engine 110 was the last train over it in 2005.</desc>
<path d="M150 100 H300" stroke="#231c19" stroke-width="5"/><path d="M150 100 H300" stroke="#f8f4ee" stroke-width="1.5" stroke-dasharray="6 9"/>
<path d="M300 100 H420" stroke="#231c19" stroke-width="3" stroke-dasharray="10 6"/>
<path d="M20 100 H150" stroke="#9a8f86" stroke-width="3" stroke-dasharray="3 7"/>
<circle cx="150" cy="100" r="10" fill="#8c1005"/><circle cx="300" cy="100" r="10" fill="#1f3326"/><circle cx="420" cy="100" r="7" fill="#b8862a"/>
<path d="M276 78 q24 -26 48 0" fill="none" stroke="#8c1005" stroke-width="2.5"/><path d="M318 72 l6 6 l-8 2" fill="none" stroke="#8c1005" stroke-width="2.5"/>
<g class="amx-svg-l"><text x="150" y="132" text-anchor="middle">Coldwater</text><text x="150" y="150" text-anchor="middle">29 W. Park Ave.</text><text x="300" y="132" text-anchor="middle">Quincy</text><text x="300" y="150" text-anchor="middle">30 min, engine runs around</text><text x="408" y="132" text-anchor="end">Hillsdale</text><text x="20" y="84">to Sturgis (gone)</text><text x="225" y="56" text-anchor="middle">about 1.5 hours round trip</text></g></svg>
<figcaption id="lrx-map-c">Where the trips go. Dotted east of Quincy: the four-hour Hillsdale Flyer, a few dates a year. Sketch, not to scale.</figcaption></figure>'''
story=f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="lrx-story-h"><h2 id="lrx-story-h">A Smoky Mountain logging Pacific in Branch County</h2>
<p>Most heritage railroads collect an engine. This one is named after where its engine came from. Locomotive 110 was built by the Baldwin Locomotive Works in November 1911 for Colonel W. B. Townsend&rsquo;s Little River Lumber Company in Townsend, Tennessee, at the edge of what is now Great Smoky Mountains National Park. The Colonel wanted a logging engine with a passenger engine&rsquo;s speed, and Baldwin built him a 4-6-2 Pacific so small that it is described as the smallest Pacific ever built for standard gauge track in the United States. It ran daily, hauled logs to the Townsend sawmill and carried summer visitors up to Elkmont, and the museum in Townsend says it pulled the Colonel&rsquo;s wife Margaret in her private car often enough that crews called the engine &ldquo;Margaret.&rdquo;</p>
<p>The engine brought the last log to the sawmill in 1939. It went to the Smoky Mountain Railroad out of Knoxville in 1940 and worked freight there until it was retired on December 9, 1954. Then it sat, eventually shoved onto an abandoned siding at Shooks Gap, Tennessee.</p>
<h3 class="amx-h3">Found from the family car</h3>
<p>In 1968 the Bloom family of Brookville, Ohio, drove past on vacation, and the oldest son, Terry, insisted they stop and look at the rusting locomotive. He bought it, and in May 1972 it went north by truck to a team track in Brookville. Restoration started in March 1975, and the not-for-profit Little River Railroad began pulling excursions behind it. The first home rails were in Steuben County, Indiana, between Angola and Pleasant Lake, for 17 years; the railroad then moved to White Pigeon, Michigan, and ran toward Sturgis. In 2005, 110 was the last train over the line from Sturgis to Coldwater before those tracks came out, and Coldwater has been home ever since. Trains to Quincy run on Indiana Northeast Railroad track.</p>
<h3 class="amx-h3">The 110 logbook</h3>
<ul class="amx-cal" role="list"><li><b>1911</b><span>Built by Baldwin in November for the Little River Lumber Company, Townsend, Tennessee.</span></li><li><b>1939</b><span>Brings the last log to the Townsend sawmill. The railroad&rsquo;s archive photo of 110 in Townsend dates from about this year.</span></li><li><b>1954</b><span>Retired by the Smoky Mountain Railroad on December 9.</span></li><li><b>1968</b><span>The Bloom family finds it on a siding at Shooks Gap.</span></li><li><b>1975</b><span>Restoration begins in Ohio; excursions follow in Indiana.</span></li><li><b>2005</b><span>Last train from Sturgis to Coldwater. The railroad settles in Coldwater.</span></li><li><b>2009</b><span>Joins seven other steam engines at Train Festival 2009 in Owosso, Michigan.</span></li><li><b>2018 to 2020</b><span>Out of service for its federal 1,472-day inspection and overhaul. In 2018 it also pulls a circus train in the film <i>Wild Faith</i>, with scenes filmed at the railroad.</span></li><li><b>2021</b><span>Turns 110 and celebrates with rare round trips to Hillsdale.</span></li><li><b>2024</b><span>The railroad marks 50 years of rides with 110 and Number 1 together and every passenger car on the property.</span></li><li><b>2025</b><span>Twenty years in Coldwater.</span></li><li><b>2026</b><span>Founder Terry Bloom dies on June 14, at 76. His family keeps the trains running.</span></li></ul>
{SVG}
<h3 class="amx-h3">Number 1, the engine built from more than one</h3>
<p>The second engine is a 0-4-0T tank engine, Number 1, and even the volunteers call it a mystery. Its frame and wheels date to 1908, yet its boiler is in such good shape that they doubt it is original, and they think Number 1 is a blend of several engines of its type. The railroad bought it from the LaPorte County Steam Historical Society in LaPorte, Indiana, in 2000, first steamed it up on November 11, 2002, and after about three years of restoration ran it in 2004 for the first time in more than 35 years. At about 25 tons it weighs less than half what 110 does, but the way its weight sits on its axles lets it pull just as much, only not as far. Number 1 backs up 110 and takes the quieter trains of the season; the railroad&rsquo;s photos show it pulling a Holiday Express in past years.</p>
<figure class="amx-ph"><img src="https://www.rallytakesthetrain.com/s/tu6edinccf7yckubh7gtwuvky37xhw" width="1600" height="838" alt="Little tank engine Number 1 puffing dark smoke as it pulls a train of red coaches past fall bushes" loading="lazy" decoding="async"><figcaption>Number 1 at work on a fall run. <span>Photo: Little River Railroad</span></figcaption></figure>
</section>'''

PHOTOS=re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">[\s\S]*?</section>(?=\n?<aside class="rtt-mp-unique)',OLD).group(0)
ONLY=re.search(r'<aside class="rtt-mp-unique rtt-rv" aria-labelledby="only-here">[\s\S]*?</aside>',OLD).group(0)

# ---------- rides ----------
def trip(n,unit,title,k,body,act):
    return f'<li class="amx-trip"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3><p class="amx-trip__k">{k}</p><p>{body}</p><div class="amx-trip__act">{act}</div></div></li>'
rides=f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="lrx-rides-h"><h2 id="lrx-rides-h">Five trains on the Branch County calendar</h2>
<p>There is no daily timetable here. The railroad runs set trips on set dates, mostly Sunday afternoons at 1 pm, and nearly all of them are the same ride: out of Coldwater through farm country and small towns to Quincy, a half hour layover while the crew moves the engine to the other end of the train, and back, about an hour and a half on board. The theme is what changes. FareHarbor showed no 2027 dates yet on December 8, 2026, so the dates below are this year&rsquo;s, for a sense of the rhythm.</p>
<ol class="amx-list" role="list">
{trip(2,"trains in April","Easter Bunny Express","Spring; 2026 ran April 4 at 11 am and 2 pm","The ride ends in Quincy with an egg hunt in the village park and a visit with the Easter Bunny. On the railroad&rsquo;s schedule page, this is a regular-fare trip.",fh(533517,"FareHarbor listing","easter")+alert("easter","Alert me to the 2027 date"))}
{trip(1,"free dad","Father&rsquo;s Day ride","2026 ran June 21 at 11 am and 2 pm","Each adult ticket brings a father along free. The listing suggests coming half an hour early to pick up tickets and look around the station&rsquo;s small museum.",fh(533399,"FareHarbor listing","fathers")+alert("fathers","Alert me to the 2027 date"))}
{trip(1,"pm departure","Train Robbery","2026 date was listed as to be determined","Bandits turn up along the tracks on the way to Quincy, and young passengers help defend the train. The playful one, for kids who like a story with their ride.",alert("robbery","Tell me when a robbery date is set"))}
{trip(4,"hours","Hillsdale Flyer","2026 ran September 20 and November 8 at 10 am","The longest trip on the schedule: four hours to Hillsdale and back behind steam engine 110, with about 30 minutes in Hillsdale to meet the Fort Wayne Railroad Historical Society train. One of the two FareHarbor listings for it notes diesel power, so check which engine is up when you book.",fh(533518,"FareHarbor listing","hillsdale")+alert("hillsdale","Alert me to the 2027 dates"))}
{trip(5,"fall Sundays","Pumpkin Train","2026 ran 1 pm on September 27 and October 4, 11, 18 and 25","Fall color on the way out, and pumpkins and gourds for sale on the Quincy platform (cash only), with apples and cider from Coldwater&rsquo;s Showcase Gardens &amp; Landscaping. One of the most popular trips; all of 2026 sold out.",fh(533507,"FareHarbor listing","pumpkin")+alert("pumpkin","Alert me to the 2027 dates"))}
</ol>
<figure class="amx-ph"><img src="https://cdn.filestackcontent.com/resize=width:1200/gp78TMR4S2mIKqGWbtnf" width="1200" height="631" alt="A small group of visitors, including two young children, standing beside the boiler and cab of steam locomotive 110 on a sunny fall day" loading="lazy" decoding="async"><figcaption>Up close with 110 before a Sunday run. <span>Photo: Little River Railroad</span></figcaption></figure>
<p class="amx-note">Trips, times, what is included and the pumpkin and cider details come from the railroad&rsquo;s Schedule and Fares and Special Events pages and its FareHarbor listings, checked December 8, 2026. The Special Events page still shows an older April 19 Easter date; the 2026 schedule page says April 4.</p></section>'''

fares=f'''<section class="rtt-mp-sec amx" id="fares" aria-labelledby="lrx-fares-h"><h2 id="lrx-fares-h">What a seat to Quincy costs</h2>
<p>One price list covers almost everything, and FareHarbor adds its booking fees on top. Children 2 and under ride free and do not need a ticket. You can buy online any time or at the station on operating days; the ticket office opens two hours before departure and takes cash, checks, Visa and Mastercard.</p>
<div class="amx-tbl"><table><caption class="rtt-sr">Little River Railroad 2026 fares</caption><thead><tr><th scope="col">Trip</th><th scope="col">Adults 12+</th><th scope="col">Ages 3 to 11</th><th scope="col">2 and under</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><th scope="row">Quincy round trips</th><td>$22</td><td>$15</td><td>$0</td><td>Christmas Express, Easter Bunny Express, Pumpkin Train, Train Robbery and Father&rsquo;s Day (dads ride free with each adult ticket). About 1.5 hours.</td></tr>
<tr><th scope="row">Hillsdale Flyer</th><td>$45</td><td>$35</td><td>$0</td><td>Four hours, a few dates a year.</td></tr>
</tbody></table></div>
<h3 class="amx-h3">Your own caboose, or the whole train</h3>
<ul class="amx-dos" role="list"><li><b>Private caboose 1976: $325.</b> The bigger of the three cabooses, booked as one unit on the Quincy trips; the one strung with lights at Christmas.</li><li><b>Private caboose 2630 or 2623: $225.</b> Smaller cabooses for a family or a few friends, also per caboose.</li><li><b>Accessible coach 5205.</b> The train is generally handicap accessible, with limitations. If anyone in your group needs it, buy seats in coach 5205 when available and tell the railroad ahead of time.</li><li><b>Rent the whole train: $1,500</b> for the first two hours and $700 for each hour after, engine and cars seating up to 300, with every passenger&rsquo;s ticket included. The railroad suggests it for birthday parties, family reunions, office parties and school outings; email customerservice@littleriverrailroad.com.</li></ul>
<p class="amx-note">Fares from the Schedule and Fares page and the FareHarbor item listings, checked December 8, 2026. Tickets are non-refundable; exchanges for a trip of the same price in the same operating season, when one is available.</p></section>'''

year='''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="lrx-year-h"><h2 id="lrx-year-h">How the Coldwater year runs</h2>
<p>About four of every five riders come in the fall and at Christmas, according to the railroad&rsquo;s founder in 2024, so those trains go first. Dates are posted a season at a time on the Schedule and Fares page and on Facebook, and the railroad warns that dates, times and events can change.</p>
<ul class="amx-cal" role="list"><li><b>April</b><span>Easter Bunny Express, egg hunt in Quincy</span></li><li><b>June</b><span>Father&rsquo;s Day ride</span></li><li><b>Summer, date varies</b><span>Train Robbery</span></li><li><b>September and November</b><span>Hillsdale Flyer, 10 am</span></li><li><b>Late September to October</b><span>Pumpkin Train Sundays at 1 pm</span></li><li><b>Saturday after Thanksgiving</b><span>Christmas Express with Quincy Stop and Shop</span></li><li><b>First two December weekends</b><span>Christmas Express with Santa</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="lrx-alert-h"><h3 id="lrx-alert-h">Hear when Coldwater posts its 2027 trains</h3><p>Pick the trips you want. When the railroad puts dates up, we send one short email per trip so the Christmas and pumpkin seats do not go before you see them.</p>
<fieldset><legend class="rtt-sr">Trips to hear about</legend><label><input type="checkbox" name="s" value="christmas" checked><span>Christmas Express 2027</span></label><label><input type="checkbox" name="s" value="pumpkin"><span>Pumpkin Train</span></label><label><input type="checkbox" name="s" value="easter"><span>Easter Bunny Express</span></label><label><input type="checkbox" name="s" value="robbery"><span>Train Robbery</span></label><label><input type="checkbox" name="s" value="hillsdale"><span>Hillsdale Flyer</span></label><label><input type="checkbox" name="s" value="fathers"><span>Father&rsquo;s Day ride</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">From Rally Takes the Train, the family train guide, not from the railroad. Only the trips you tick, and you can unsubscribe in one click.</p><p class="amx-alert__ok" hidden></p></form></section>'''

kids='''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="lrx-kids-h"><h2 id="lrx-kids-h">Which Coldwater ride suits which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 3</b><span>Free, and the Quincy trip is short enough for a nap schedule. There are restrooms on the train and in the station.</span></li><li><b>Ages 3 to 6</b><span>Santa on the Christmas Express, the Easter Bunny and the egg hunt, or choosing a pumpkin on the Quincy platform. In Quincy, the founder liked to point out, kids can pile off and play at the park playground while they watch the engine switch ends.</span></li><li><b>Ages 6 to 10</b><span>The Train Robbery, with bandits along the tracks, and the run-around in Quincy, where they can watch the crew uncouple and move the engine.</span></li><li><b>Older kids and steam fans</b><span>The four-hour Hillsdale Flyer, a day when 110 and Number 1 are both out, and a close look at the smallest standard gauge Pacific there is.</span></li></ul>
<p>The coaches have no air conditioning and only old-car heat, so dress kids in layers for both July and December. Before the ride, the kids&rsquo; version of this page (For kids, at the top) turns the railroad into trading cards, a steam lab, a time machine, a quiz and a scavenger hunt, and Kelsey&rsquo;s Little River Railroad coloring book is free to print from the button near the top.</p></section>'''

MAP='https://www.google.com/maps/search/?api=1&amp;query=Little%20River%20Railroad%2C%2029%20W.%20Park%20Ave.%2C%20Coldwater%2C%20MI%2049036'
before=f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="lrx-before-h"><h2 id="lrx-before-h">Before you turn onto Park Avenue</h2>
<div class="amx-depots"><div><h3>Station and tickets</h3><p>29 W. Park Ave., Coldwater, MI 49036. From I-69 take Exit 13, go west on US 12 (Chicago Street), south on Division Street, then west on Park Avenue. Coldwater sits in south central Michigan, about halfway between Detroit and Chicago and 13 miles north of the Indiana line. The station has a gift shop and a small museum.</p>{ext(MAP,"Directions")}</div><div><h3>Questions</h3><p>Email customerservice@littleriverrailroad.com, or text simple questions to 260-316-0529. Updates go up on the railroad&rsquo;s Facebook page.</p>{ext("https://littleriverrailroad.com/index.php/schedule-and-fares/","Schedule and fares")}</div></div>
<ul class="amx-dos" role="list"><li><b>Arrive 30 minutes early,</b> even with tickets in hand. The railroad says plainly that it will not hold the train for late passengers.</li><li><b>Buy ahead.</b> Some trips, including the Christmas Express, require tickets in advance, and the popular ones sell out.</li><li><b>No refunds.</b> Exchanges only, for a same-price trip in the same operating season, when available.</li><li><b>Payment:</b> cash, checks, Visa and Mastercard at the station. Pumpkins in Quincy are cash only.</li><li><b>Plan about two hours</b> with arrival, the ride and the Quincy layover.</li><li><b>Dress for the weather.</b> Antique coaches, no air conditioning, limited heat.</li></ul></section>'''

people='''<section class="rtt-mp-sec amx" id="people" aria-labelledby="lrx-people-h"><h2 id="lrx-people-h">The Blooms and the car attendants</h2>
<p>The Little River Railroad is a not-for-profit run entirely by volunteers and paid for by tickets, concessions, memberships and donations. At its heart is the Bloom family: in 2024 Terry Bloom&rsquo;s sons Travis and Trevor worked on the railroad, Trevor&rsquo;s wife Amanda held an engineer&rsquo;s license, his daughter Heather fired the engine, and grandsons were learning to fire and run it. &ldquo;It&rsquo;s just a hobby that got way out of hand,&rdquo; he told the Coldwater Daily Reporter that spring.</p>
<p>The crew in the cab needs federal certification, but the railroad also needs car attendants to help board trains that can carry 300 people or more, and those volunteers ride free as often as they like. Riders can also buy a membership to help keep steam running for future generations.</p></section>'''

near=re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>',OLD).group(0)
near=near.replace('<h2 id="nearby">More rail stops in southern Michigan and northern Indiana</h2>','<h2 id="nearby">More railroad stops within an hour or so of Coldwater</h2>')
assert 'rtt-mp-near' in near and 'within an hour' in near

share=f'''<aside class="amx amx-share" aria-labelledby="lrx-share-h" data-ke-skip><img src="{SITE}2023/02/2013-12-15_13-57-14_111-scaled.jpg" alt="" width="2560" height="1443" loading="lazy" decoding="async"><div><h2 id="lrx-share-h">Riding with grandparents or another family?</h2><p>Send them the Christmas dates, the fares and the Park Avenue station address.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'''+''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms","email") else ""} href="#">{l}</a>' for k,l in [("sms","Text"),("whatsapp","WhatsApp"),("facebook","Facebook"),("pinterest","Pinterest"),("email","Email"),("x","X"),("threads","Threads"),("bluesky","Bluesky"),("reddit","Reddit")])+'</div></div></aside>'

MORE=OLD[OLD.find('<div class="rtt-route-more">'):OLD.find('<details class="rtt-post__box rtt-mu-src">')]
assert 'rtt-mp-claim' in MORE and 'amazon' not in MORE.lower() and 'coloring-pages' not in MORE

src='<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'+''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h,t in [
 ("https://littleriverrailroad.com/","Little River Railroad official website"),
 ("https://littleriverrailroad.com/index.php/schedule-and-fares/","Schedule and Fares, 2026"),
 ("https://littleriverrailroad.com/index.php/special-events/","Special Events"),
 ("https://littleriverrailroad.com/index.php/locomotives/","Locomotives"),
 ("https://littleriverrailroad.com/index.php/contact-us/","Contact and directions"),
 ("https://fareharbor.com/embeds/book/littleriverrailroad/items/533515/","Christmas Express on FareHarbor"),
 ("https://littleriverrailroad.org/number-110/","Little River Railroad Museum, Townsend, Tennessee: Number 110"),
 ("https://www.thedailyreporter.com/story/news/local/2024/04/16/little-river-railroad-celebrates-50-years-of-steam-engine-train-rides/73324537007/","Coldwater Daily Reporter: 50 years of steam rides (April 16, 2024)"),
 ("https://www.trainorders.com/discussion/read.php?10,6189464","Trainorders.com: Terry Bloom of the Little River Railroad (June 2026)"),
 ("https://en.wikipedia.org/wiki/Little_River_Railroad_110","Wikipedia: Little River Railroad 110"),
 ("https://www.facebook.com/Little-River-Railroad-112897602134461","Little River Railroad on Facebook"),
 ("https://www.tripadvisor.com/Attraction_Review-g42092-d8464145-Reviews-Little_River_Railroad-Coldwater_Branch_County_Michigan.html","Little River Railroad on Tripadvisor")])+'</ul><p>Trips, fares and policies come from the railroad&rsquo;s own pages and FareHarbor listings; history from the Townsend museum, local reporting and Wikipedia. Checked December 8, 2026.</p></details>'

FAQ=[
("Is the Little River Railroad Christmas Express sold out in 2026?","Yes. The railroad lists every 2026 Christmas Express as sold out. The last three departures are Saturday, December 12, at 1 pm and 4 pm and Sunday, December 13, at 1 pm. Because tickets can be exchanged within the season, a seat occasionally reappears on FareHarbor, so it is worth checking."),
("What happens on the Christmas Express?","It is a steam-powered round trip from the Coldwater station to Quincy and back, about an hour and a half, and Santa visits passengers on board during the trip. The 4 pm Saturday train returns after dark with the train lit up. The Saturday after Thanksgiving there is also a Christmas Express with a longer Quincy stop for holiday shopping."),
("How much are Little River Railroad tickets?","For 2026, $22 for adults 12 and up, $15 for children 3 to 11 and free for 2 and under, plus booking fees, on the Quincy trips including the Christmas Express. The four-hour Hillsdale Flyer is $45 and $35. A private caboose costs $225 (2630 or 2623) or $325 (1976)."),
("Where do I buy tickets, and can I buy them at the station?","Online through the railroad's website, which books on FareHarbor, or at the station on operating days; the ticket office opens two hours before departure and takes cash, checks, Visa and Mastercard. Buying ahead is strongly recommended, and some trips, including the Christmas Express, require it."),
("Where is the Little River Railroad?","The station and ticket office are at 29 W. Park Ave., Coldwater, MI 49036. From I-69 take Exit 13, go west on US 12 (Chicago Street), south on Division Street, then west on Park Avenue. Coldwater is in Branch County, about 13 miles north of the Indiana border."),
("How long is the train ride?","Expect about an hour and a half on a regular Quincy round trip, including a half hour layover in Quincy while the crew moves the engine to the other end of the train. Times vary with the departure and any delays. The Hillsdale Flyer takes about four hours."),
("What is Little River Railroad 110?","The main steam engine: a 4-6-2 Pacific built by Baldwin in 1911 for the Little River Lumber Company in Townsend, Tennessee, described as the smallest Pacific ever built for standard gauge in the United States. It hauled logs until 1939 and freight for the Smoky Mountain Railroad until 1954, and the Bloom family found it on a siding in 1968 and restored it."),
("What is Number 1?","The backup engine, a 0-4-0T tank engine of about 25 tons with a 1908 frame and wheels and a boiler too new to be original. The railroad bought it from the LaPorte County Steam Historical Society in 2000, and it ran again in 2004 for the first time in more than 35 years."),
("Is this the same as the Little River Railroad in Townsend, Tennessee?","No. The Coldwater railroad is a working heritage railroad. The Little River Railroad and Lumber Company Museum in Townsend, Tennessee, is a separate museum about the original logging railroad. The Coldwater group took its name from that railroad because engine 110 was built for it."),
("What other trips does the Little River Railroad run?","The Easter Bunny Express with an egg hunt in Quincy, a Father's Day ride where dads ride free with each adult ticket, the Train Robbery, the Hillsdale Flyer and the fall Pumpkin Train on Sundays. 2027 dates were not posted as of December 8, 2026."),
("Is the train wheelchair accessible?","Generally yes, though limitations apply. Buy seats in accessible coach 5205 when available and tell the railroad ahead of time if you need help boarding: email customerservice@littleriverrailroad.com or text 260-316-0529."),
("Is the train heated, and are there restrooms?","There are restrooms on the train and in the station. The coaches are antique, with no air conditioning, and the railroad heats them as well as it can, so dress for the weather on summer and Christmas trips alike."),
("Can I get a refund?","No. Tickets are non-refundable. The railroad can exchange a ticket for another trip of the same price within the current operating season, with no guarantee the date you want is open."),
("What time should I arrive?","At least 30 minutes before departure, even if you already have tickets. The railroad will not hold the train for late passengers."),
("Can I rent the whole train for a party?","Yes. Renting the engine and train, which seats up to 300, costs $1,500 for the first two hours and $700 for each hour after, and the price covers every passenger's ticket. Email customerservice@littleriverrailroad.com for dates; reach out early, since the crews are volunteers."),
("Is there a Little River Railroad museum with set hours?","No regular hours. It is a working railroad, and the station, with its gift shop and small museum, opens on scheduled trip days, with the ticket office opening two hours before departure. Plan a visit around a trip on the schedule page."),
("Who runs the Little River Railroad, and how can I help?","It is a not-for-profit operated entirely by volunteers, led by the Bloom family, and supported by tickets, concessions, memberships and donations. Car attendants who help board passengers ride free, and memberships help keep steam running. Founder Terry Bloom died in June 2026."),
("Are there other Christmas trains near Coldwater?","The Fort Wayne Railroad Historical Society's Indiana Christmas Train runs from Pleasant Lake, Indiana, about 26 miles south, on December weekends through December 22. Santa's Candy Cane Express at Hesston, Indiana, and the Coopersville & Marne Santa Train in Michigan are both about 91 miles away."),
]
esc=lambda s: s.replace('&','&amp;').replace("'","&#x27;")
faq=f'<h2 id="faq">Little River Railroad: <em>{len(FAQ)} questions riders ask before Coldwater</em></h2><div class="rtt-post__faq">'+''.join(f'<details id="faq-{i+1}"><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for i,(q,a) in enumerate(FAQ))+'</div>'
ki=OLD.find('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')
KIDCTA=re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>',OLD[ki:]).group(0)
toc='<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'+''.join(f'<li><a href="#{a}">{b}</a></li>' for a,b in [("christmas","Christmas Express 2026"),("story","Engine 110 and Number 1"),("photos","Photos"),("only-here","Only here"),("rides","The five other trains"),("fares","Fares, cabooses, renting the train"),("year","The year and date alerts"),("kids","Which ride for which kid"),("before","Before you go"),("people","Who runs it"),("nearby","Nearby"),("faq",f"{len(FAQ)} questions")])+'</ol></nav>'

ld=json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>',OLD).group(1))
evids=[n['@id'] for n in ld['@graph'] if n.get('@type')=='Event']
assert len(evids)==4
ld['@graph']=[n for n in ld['@graph'] if n.get('@type')!='Event']
def scrub(o):
    if isinstance(o,dict): return {k:scrub(v) for k,v in o.items() if not (isinstance(v,dict) and v.get('@id') in evids)}
    if isinstance(o,list): return [scrub(x) for x in o if not (isinstance(x,dict) and x.get('@id') in evids)]
    return o
ld=scrub(ld)
assert not any(e in json.dumps(ld) for e in evids)
PLACE={"@type":"Place","name":"Little River Railroad station, Coldwater","address":{"@type":"PostalAddress","streetAddress":"29 W. Park Ave.","addressLocality":"Coldwater","addressRegion":"MI","postalCode":"49036","addressCountry":"US"}}
def off(name,price,avail="https://schema.org/InStock",url="https://littleriverrailroad.com/index.php/schedule-and-fares/"):
    return {"@type":"Offer","name":name,"price":price,"priceCurrency":"USD","availability":avail,"url":url}
SO="https://schema.org/SoldOut"
trips=[
 {"@type":"TouristTrip","@id":U+"#trip-christmas-express","name":"Christmas Express at Little River Railroad","description":"Steam-powered round trip from Coldwater to Quincy and back, about 1.5 hours, with Santa visiting passengers on board. 2026 departures November 28, December 5, 6, 12 (1 pm and 4 pm) and 13 (1 pm); all sold out.","touristType":["Families","Children"],"itinerary":PLACE,"provider":{"@id":U+"#operator"},"offers":[off("Adult (12 and up)","22",SO),off("Child (3 to 11)","15",SO),off("Child (2 and under)","0",SO),off("Private caboose 1976","325",SO),off("Private caboose 2630 or 2623","225",SO)]},
 {"@type":"TouristTrip","@id":U+"#trip-quincy","name":"Steam train round trip, Coldwater to Quincy","description":"About 1.5 hours on the train with a 30 minute layover in Quincy while the engine runs around the train. Themed as the Easter Bunny Express, Father's Day ride, Train Robbery and Pumpkin Train on set dates.","touristType":["Families","Railfans"],"itinerary":PLACE,"provider":{"@id":U+"#operator"},"offers":[off("Adult (12 and up)","22"),off("Child (3 to 11)","15"),off("Child (2 and under)","0")]},
 {"@type":"TouristTrip","@id":U+"#trip-hillsdale","name":"Hillsdale Flyer","description":"Four-hour round trip from Coldwater to Hillsdale, Michigan, with about 30 minutes in Hillsdale to meet the Fort Wayne Railroad Historical Society train.","touristType":["Railfans","Families"],"itinerary":PLACE,"provider":{"@id":U+"#operator"},"offers":[off("Adult (12 and up)","45"),off("Child (3 to 11)","35"),off("Child (2 and under)","0")]},
]
hit=set()
for n in ld['@graph']:
    t=n.get('@type'); ts=t if isinstance(t,list) else [t]
    if 'Museum' in ts:
        hit.add('museum')
        n['telephone']="+1-260-316-0529"; n['email']="customerservice@littleriverrailroad.com"; n['priceRange']="$15 to $45"; n['currenciesAccepted']="USD"; n['paymentAccepted']="Cash, Check, Visa, Mastercard"
        n['additionalProperty']=[{"@type":"PropertyValue","name":"Fares 2026, Quincy trips","value":"Adults 12 and up $22, children 3 to 11 $15, 2 and under free, plus fees"},{"@type":"PropertyValue","name":"Hillsdale Flyer","value":"Adults $45, children 3 to 11 $35, four hours"},{"@type":"PropertyValue","name":"Private cabooses","value":"Caboose 1976 $325; caboose 2630 or 2623 $225"},{"@type":"PropertyValue","name":"Whole train rental","value":"$1,500 for 2 hours, $700 per extra hour, seats up to 300, tickets included"},{"@type":"PropertyValue","name":"Hours","value":"Scheduled trips only; ticket office opens 2 hours before departure"},{"@type":"PropertyValue","name":"Accessibility","value":"Generally accessible with limitations; accessible coach 5205"},{"@type":"PropertyValue","name":"Christmas Express 2026","value":"Sold out; last departures December 12 at 1 and 4 pm and December 13 at 1 pm"}]
        n['makesOffer']=[{"@type":"Offer","itemOffered":{"@id":x["@id"]}} for x in trips]
    if 'WebPage' in ts: n['dateModified']='2026-12-08'; n['lastReviewed']='2026-12-08'
    if 'BlogPosting' in ts: n['dateModified']='2026-12-08'
    if 'FAQPage' in ts: hit.add('faq'); n['mainEntity']=[{"@type":"Question","@id":f"{U}#faq-{i+1}","url":f"{U}#faq-{i+1}","name":q,"answerCount":1,"acceptedAnswer":{"@type":"Answer","url":f"{U}#faq-{i+1}","text":a}} for i,(q,a) in enumerate(FAQ)]
print('ld hit',hit)
assert hit=={'museum','faq'}
assert any(n.get('@id','').endswith('#operator') for n in ld['@graph'])
ld['@graph']+=trips
assert not any(n.get('@type')=='Event' for n in ld['@graph'])
m=re.search(r'<script type="application/ld\+json">[\s\S]*?</script>',OLD)
LD='<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False).replace('</','<\\/')+'</script>'
XL=OLD[m.end():]
JS=open(W+'lrx.js').read()
XCSS='<style id="lrx-css">.rtt-post.rtt-post.amx-page .lrx-duo{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:18px 0}.rtt-post.rtt-post.amx-page .lrx-duo .amx-ph{margin:0}.rtt-post.rtt-post.amx-page .lrx-duo img{aspect-ratio:3/4;object-fit:cover;width:100%;height:auto}@media(max-width:560px){.rtt-post.rtt-post.amx-page .lrx-duo{grid-template-columns:1fr}}</style>'
font='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
NEW=(top+'<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult amx-page">\n'+toc+KIDCTA+'\n'+xmas+story+PHOTOS+ONLY+rides+fares+year+kids+before+people+near+share+MORE+src+faq
     +'\n\n<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-michigan"><span aria-hidden="true">&larr;</span> All train museums in Michigan</a></nav>\n</div>\n'+LD+XL+font+CSS+XCSS+'<script>'+JS+'</script>')
open(W+'body.html','w').write(NEW)
vis=re.sub(r'<(script|style)\b[\s\S]*?</\1>','',NEW)
txt=H.unescape(re.sub(r'<[^>]+>',' ',vis))
print('words',len(txt.split()),'bytes',len(NEW))
mine=H.unescape(re.sub(r'<[^>]+>',' ',xmas+story+rides+fares+year+kids+before+people+share+src+faq))
print('bad mine',[w for w in ['—','–','!','magical','Magical',' - '] if w in mine])
print('banned', [k for k in ['rtt-s1','rtt-mp-rally','amazon.com','barnesandnoble','I ride a train in my book','Bring Rally','/coloring-pages','look-inside'] if k in NEW.split('<script type="application/ld+json">')[0]])
