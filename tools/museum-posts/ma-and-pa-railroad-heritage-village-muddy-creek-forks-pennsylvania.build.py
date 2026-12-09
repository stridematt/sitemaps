import json, re, html as H
SLUG='ma-and-pa-railroad-heritage-village-muddy-creek-forks-pennsylvania'
U='https://www.rallytakesthetrain.com/museums/'+SLUG
W='/home/claude/museum-work/'+SLUG+'/'
OLD=open(W+'orig.html').read()
AM=open(W+'am.html').read()
CSS=re.search(r'<style id="amx-css">[\s\S]*?</style>',AM).group(0)
NT='<span class="rtt-sr"> (opens in a new tab)</span>'
def ext(href,label,cls='amx-link'): return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
FHQ='?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHB='https://fareharbor.com/embeds/book/maandparailroad/'
def fh(path,label,key,cls='amx-btn amx-btn--go'):
    return f'<a class="{cls}" href="{FHB}items/{path}{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{label}{NT}</a>'
def slot(av,label):
    return f'<a class="amx-chip" href="{FHB}items/670044/availability/{av}/book/{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="christmas-city-express">{label}{NT}</a>'
def alert(key,label): return f'<button type="button" class="amx-link" data-amx-alert="{key}">{label}</button>'
FS='https://cdn.filestackcontent.com/resize=width:1200/'
WP='https://maandparailroad.com/'
XPAGE='/christmas-train-rides/pennsylvania/christmas-city-express-muddy-creek-forks'
CR='Maryland and Pennsylvania Railroad Preservation Society'
def ph(h,w,hh,alt,cap,credit=CR):
    return f'<figure class="amx-ph"><img src="{FS}{h}" width="{w}" height="{hh}" alt="{alt}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>'

# ---------- top block: verbatim except dated lines, the kids hero cover and the book pitch ----------
i_end=OLD.find('<div class="rtt-mp-adult"><!-- /rtt-post: flip book sits outside the article styles -->')
assert i_end==94265
top=OLD[:i_end]
def rep(a,b,cnt=1):
    global top
    assert top.count(a)==cnt,(a[:70],top.count(a)); top=top.replace(a,b)
k0=top.find('<div class="kz-rally">'); k1=top.find('<details class="kz-src">',k0)
seg=top[k0:k1]; assert 'I ride a train in my book' in seg
a='<p data-say>In my book, I take my very first train ride to visit my grand-paw-rents, and Dad gives me a boost up the big train steps. At Muddy Creek Forks, you can ride the little motorcar train through the valley with the crew on open days. Download my Ma &amp; Pa Railroad Heritage Village coloring book to keep exploring at home!</p>'
assert a in seg
seg2=seg.replace('<h2 data-say>I ride a train in my book, too!</h2>','<h2 data-say>Color the Muddy Creek Forks trains at home</h2>')
seg2=seg2.replace(a,'<p data-say>At Muddy Creek Forks the little yellow motorcar train rolls out along the creek, past the big white store where people once bought their train tickets and mailed their letters. Kelsey made a coloring book just for this village, so print it and color the motorcars, the store and the mill at home.</p>')
seg2=seg2.replace('<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL" target="_blank" rel="noopener">Get the book</a>','')
assert 'amazon' not in seg2.lower() and 'my book' not in seg2 and 'coloring book' in seg2
top=top[:k0]+seg2+top[k1:]
m=re.search(r'<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791348614/Rally_Takes_The_Train.jpg"[^>]*>',top)
assert m and top.count('Rally_Takes_The_Train.jpg')==1
top=top[:m.start()]+'<img src="https://www.rallytakesthetrain.com/s/nohmeq57ixkzkr59wt9rgwu4gl7mlm" alt="A girl smiling beside a decorated Christmas tree inside the old general store at Muddy Creek Forks" width="336" height="336" loading="lazy" style="object-fit:cover"><small class="kz-hero__credit" style="display:block;margin:8px 0 0;font-size:11px;line-height:1.3;text-align:center;opacity:.75">Photo: Maryland and Pennsylvania Railroad Preservation Society</small>'+top[m.end():]
rep('Muddy Creek Forks, Pennsylvania &middot; Updated November 2, 2026 &middot; 14 min read','Muddy Creek Forks, Pennsylvania &middot; Updated December 8, 2026 &middot; 16 min read')
rep('Hours and prices as the village posts them, checked October 19, 2026. Confirm before you go.','Hours and fares from the village&rsquo;s own calendar and its FareHarbor booking pages, checked December 8, 2026. Confirm before you go.')
assert 'amazon.com' not in top.lower() and 'rtt-s1' not in top and 'Rally_Takes_The_Train.jpg' not in top

# ---------- Christmas ----------
DAYS=[('Sat, Dec. 5',[('5:00 pm','sold out'),('7:00 pm','ran')],None),
      ('Sun, Dec. 6',[('1:30 pm','ran'),('3:30 pm','sold out')],None),
      ('Sat, Dec. 12',None,[(-17777683,'5:00 pm',''),(-17777684,'7:00 pm','')]),
      ('Sun, Dec. 13',None,[(-17777690,'1:30 pm','nine left'),(-17777691,'3:30 pm','')]),
      ('Sat, Dec. 19',None,[(-17777685,'11:30 am',''),(-17777686,'1:30 pm',''),(-17777687,'3:30 pm','two left')]),
      ('Sun, Dec. 20',None,[(-17777692,'1:30 pm',''),(-17777693,'3:30 pm',''),(-17777694,'5:30 pm','five left')])]
board=''
for d,past,open_ in DAYS:
    if past: board+=f'<li class="mp-d mp-d--past"><b>{d}</b><span>'+', '.join(f'{t} {s}' for t,s in past)+'</span></li>'
    else: board+=f'<li class="mp-d mp-d--open"><b>{d}</b><span class="mp-chips">'+''.join(slot(av,t+(f' <em>{n}</em>' if n else '')) for av,t,n in open_)+'</span></li>'
STOPS='''<ol class="mp-stops" role="list" aria-label="The Christmas City Express in four stops">
<li><b>1</b><div><h4>The general store, 20 minutes early</h4><p>Pick up tickets in the decorated A.M. Grove store, then sing carols around the antique player piano, make decorations to take home, hunt for the pickle ornament and watch the Lionel Standard gauge trains of 1913 and 1923 circle their layout.</p></div></li>
<li><b>2</b><div><h4>The mill, for the story</h4><p>Groups walk over to the mill for a dramatic reading of the Christmas City Express story: a young girl travels to Muddy Creek Forks a hundred years ago to spend Christmas with her grandparents. Someone special drops in, and every guest goes home with a keepsake ornament.</p></div></li>
<li><b>3</b><div><h4>The platform and the motorcar</h4><p>Everyone lines up on the station platform as the motorcar train pulls into town, then rides the Ma &amp; Pa line, in daylight on the early departures and after dark on the 5 and 7 pm trains.</p></div></li>
<li><b>4</b><div><h4>Santa waiting back in the village</h4><p>When the train returns, Santa is there for photos, with hot chocolate and cookies to thaw everyone out. FareHarbor lists the whole program at about two hours.</p></div></li></ol>'''
xmas=f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="mp-xmas-h"><h2 id="mp-xmas-h">Christmas City Express: a story in the mill, then the motorcar in the dark</h2>
<p>Muddy Creek Forks does Christmas the way the village does everything else: small, hands on and run by volunteers. The <b>Christmas City Express</b> is not a long train ride with Santa walking the aisle. It is a two hour evening or afternoon that moves through the village, from the store to the mill to the platform and back, with a short motorcar ride on the old Ma &amp; Pa main line in the middle. Groups are small, and the railroad says advance tickets are required because so few are sold.</p>
<div class="mp-xgrid">{ph("ufkwsSKNTVmFLtuIjJBA",1200,965,"Riders on an open yellow motorcar train rolling along the Muddy Creek, trees on both banks","The motorcar line follows Muddy Creek out of the village.")}
<div><h3 class="amx-h3">Seats still open after December 8</h3>
<ul class="mp-days" role="list">{board}</ul>
<p>On December 8 FareHarbor showed every remaining departure open to book. The railroad&rsquo;s own home page flagged the tight ones: nine tickets left at 1:30 pm on December 13, two at 3:30 pm on December 19 and five at 5:30 pm on December 20. Tap a time to go straight to that departure.</p>
<div class="amx-trip__act">{fh("670044/calendar/2026/12/","Christmas City Express on FareHarbor","christmas-city-express")}<a class="amx-link" href="{XPAGE}">Our Christmas City Express ride page</a>{alert("christmas","Email me when 2027 tickets open")}</div></div></div>
<h3 class="amx-h3">Two hours in four stops</h3>
{STOPS}
<h3 class="amx-h3">What the Christmas program costs</h3>
<div class="amx-tbl mp-tbl"><table><caption class="rtt-sr">Christmas City Express 2026 fares</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Price</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><th scope="row">Adult, 13 and up</th><td>$20</td><td>Plus FareHarbor&rsquo;s online handling fee</td></tr>
<tr><th scope="row">Child, 3 to 12</th><td>$15</td><td>Includes the crafts, story, ornament, ride, cookies and cocoa</td></tr>
<tr><th scope="row">Under 3</th><td>Free</td><td>Rides on a lap</td></tr>
<tr><th scope="row">Group charter</th><td>Ask</td><td>For groups larger than 30, email info@maandparailroad.com</td></tr>
</tbody></table></div>
<h3 class="amx-h3">Before you drive out in December</h3>
<ul class="amx-dos" role="list"><li><b>Buy online first.</b> Tickets are limited and sold in advance; the 5 pm train on December 5 and the 3:30 pm train on December 6 sold out.</li><li><b>Come 20 minutes before story time.</b> That is when the store opens for check-in, crafts and carols, and it is the best part for small children.</li><li><b>It runs rain or shine.</b> The railroad cancels only if ice makes travel by rail unsafe.</li><li><b>Tickets are non-refundable</b> unless the society cancels the event.</li><li><b>Dress for an open-air ride.</b> The motorcars are converted maintenance cars with open sides, not heated coaches, and the evening trains run in the dark along the creek.</li><li><b>Plan the drive.</b> The village sits at the bottom of a valley on narrow country roads; leave time and check the route before dark.</li></ul>
<p class="amx-note">Dates, times and open departures from the Christmas City Express calendar on FareHarbor; program, prices and policies from the railroad&rsquo;s events calendar and home page. Checked December 8, 2026.</p></section>'''

# ---------- story ----------
LINE='''<figure class="amx-prof" id="mp-line" aria-labelledby="mp-line-c"><svg viewBox="0 0 460 150" role="img" aria-labelledby="mp-line-t mp-line-d"><title id="mp-line-t">Sketch of the old Ma &amp; Pa route</title><desc id="mp-line-d">Not to scale. The Maryland and Pennsylvania Railroad wound 77 miles from York, Pennsylvania, south to Baltimore, Maryland. Muddy Creek Forks lies in southern York County, north of Delta and Whiteford, the slate country on the state line. The society runs its motorcars on the stretch of original main line at Muddy Creek Forks.</desc>
<path d="M30 80 C90 40 120 120 180 80 S270 40 320 85 S400 120 430 80" fill="none" stroke="#9a8f86" stroke-width="4" stroke-dasharray="4 6"/>
<path d="M150 92 C165 85 180 80 200 76" fill="none" stroke="#8c1005" stroke-width="8" stroke-linecap="round"/>
<circle cx="30" cy="80" r="8" fill="#231c19"/><circle cx="175" cy="81" r="10" fill="#8c1005"/><circle cx="300" cy="68" r="6" fill="#1f3326"/><circle cx="335" cy="92" r="6" fill="#1f3326"/><circle cx="430" cy="80" r="8" fill="#231c19"/>
<g class="amx-svg-l"><text x="30" y="118" text-anchor="start">York</text><text x="175" y="128" text-anchor="middle">Muddy Creek Forks</text><text x="300" y="48" text-anchor="middle">Delta</text><text x="335" y="122" text-anchor="middle">Whiteford</text><text x="430" y="60" text-anchor="end">Baltimore</text><text x="230" y="30" text-anchor="middle">77 winding miles</text></g></svg>
<figcaption id="mp-line-c">North at left, Baltimore at right. Red: the piece of original main line where the society&rsquo;s motorcars run today. Sketch, not to scale.</figcaption></figure>'''
ROSTER='''<dl class="amx-roster"><div><dt><b>No. 82</b><span>Diesel, EMD SW-9</span></dt><dd>An original Ma &amp; Pa switcher, black with yellow lettering, moved by the society from York to Muddy Creek Forks. It sits on display beside the line.</dd></div>
<div><dt><b>Flatcar No. 110</b><span>Rebuilt 1938 from stock car No. 210</span></dt><dd>The open-air excursion car of the 1930s and 40s railfan trips. It spent years at the Early American Steam Engine Society&rsquo;s Steam-O-Rama grounds in Windsor, rigged as a derrick loader, before coming home on a truck met by volunteers Pete Tinsley, Mike Shay, Dan Varholy and Craig Sansonetti. The plan is to restore it to its 1940s excursion look.</dd></div>
<div><dt><b>Ma &amp; Pa caboose</b><span>Original to the railroad</span></dt><dd>On display in the village, a favorite of small visitors.</dd></div>
<div><dt><b>The motorcars</b><span>Former maintenance work cars</span></dt><dd>The yellow track cars that carry every public ride today, on regular Sundays, event days and the Christmas City Express.</dd></div></dl>'''
story=f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="mp-story-h"><h2 id="mp-story-h">The Ma &amp; Pa left, the village stayed</h2>
<p>Most railroad museums collect equipment and build a place to show it. Muddy Creek Forks is the reverse: the place came first. This was a working stop on the Maryland and Pennsylvania Railroad, a small commercial village where farmers shipped grain and freight and families came down to collect their mail. The trains stopped being a daily part of life here long ago, but the buildings never left, and today the whole village is listed on the National Register of Historic Places as the Muddy Creek Forks Historic District, kept looking much as it did around 1915.</p>
<h3 class="amx-h3">Baltimore to York the long way round</h3>
<p>Everyone called it the Ma &amp; Pa. It began as a narrow gauge line and wound 77 miles between Baltimore and York, following creeks and hillsides instead of cutting straight through them. Along the way it hauled the products of the farms and quarries it served. The society&rsquo;s own history pages describe customers such as Robinson Brothers in Delta, a farm machinery dealer that began in 1916, and the Staso Milling Company at Whiteford, whose slate granule plant for asphalt shingles was announced in the Baltimore Sun on December 11, 1923; the Ma &amp; Pa built a 2,111 foot spur up Slate Ridge to reach it.</p>
{LINE}
<h3 class="amx-h3">A flatcar full of railfans</h3>
<p>In the 1930s and 1940s the Ma &amp; Pa became famous for something few freight lines bothered with: trips for railfans. Riders sat on an open-air flatcar and watched the Muddy Creek valley go by, and those excursions made the little railroad a pioneer of the railfan trip. The car that carried them, flatcar No. 110, is back in the village today.</p>
<h3 class="amx-h3">One store, three jobs</h3>
<p>The heart of the village is the A.M. Grove General Store, built in 1900, with merchandise once stocked on all four floors. It was also the Muddy Creek Forks Post Office, which sorted the mail from four mail trains a day, and one room served as the Ma &amp; Pa station, with a ticket counter, a telegraph key and an antique phone. A small telephone room holds a switching machine from the Stewartstown exchange of the York Eastern Telephone Company. The rope-driven freight elevator built into the store in 1900 still runs, and volunteers demonstrate it. There is a player piano, an authentic cash register, a grand staircase, a diorama of the village and railroad exhibits with artifacts and photos. Even the two-hole outhouse behind the store survives.</p>
<p>Outside, the village keeps its roller mill and grain elevator, the fertilizer buildings, a scale house, corn cribs, a barn and the cannery ruins, all on an 18-stop walking tour. The upper floors of the mill open only during Mid Atlantic Milling Days in June.</p>
{ph("RxPefuTWR5SDqOEKZxOR",1200,900,"The large white A.M. Grove General Store with its wrap-around porch, an American flag and visitors on the steps","The A.M. Grove General Store, station and post office in one building.")}
<h3 class="amx-h3">Engines and cars that came home</h3>
<p>The Maryland and Pennsylvania Railroad Preservation Society has spent years bringing original Ma &amp; Pa equipment back to the line. Rosters of Ma &amp; Pa steam and diesel engines are on its website; here is what you will see in the village.</p>
{ROSTER}
{ph("upbnuVDcTHGFsK5qfSfn",1200,900,"Black Ma and Pa diesel switcher number 82 with yellow trim and Maryland and Pennsylvania lettering, a crew member in the cab doorway","SW-9 No. 82, moved home from York.")}
</section>'''

DM=re.search(r'<div class="rtt-mp-dm">[\s\S]*?</ol></div>',OLD).group(0)
assert 'Flatcar #110' in DM
PHOTOS=OLD[OLD.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">'):OLD.find('<aside class="rtt-mp-unique rtt-rv"')]
assert PHOTOS.count('<figure')>=12 and PHOTOS.rstrip().endswith('</section>'), PHOTOS.count('<figure')
ONLY=re.search(r'<aside class="rtt-mp-unique rtt-rv" aria-labelledby="only-here">[\s\S]*?</aside>',OLD).group(0)

# ---------- rides ----------
def trip(n,unit,title,k,body,act):
    return f'<li class="amx-trip"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3><p class="amx-trip__k">{k}</p><p>{body}</p><div class="amx-trip__act">{act}</div></div></li>'
rides=f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="mp-rides-h"><h2 id="mp-rides-h">Motorcar Sundays and event days</h2>
<p>Outside December, the trains run on a summer and fall season. The village, the store and the motorcars are open on Sundays from June through Labor Day, 1 to 5 pm, and on a string of special event days through the fall. The grounds stay open all year for self-guided walking tours, so you can wander the village in the off season even when nothing is moving.</p>
<ol class="amx-list" role="list">
{trip("5.2","miles","Scenic Motorcar Ride","Summer Sundays, 1 to 5 pm","The everyday ride: a trip of about five miles (FareHarbor lists 5.2) on the original Ma &amp; Pa main line through the wooded Muddy Creek valley, in motorcars built from old maintenance work cars. Trains leave through the afternoon; the last one goes 45 minutes before closing, at 4:15 pm. Arrive 15 minutes before your departure.",fh("690381/","Scenic Motorcar Ride on FareHarbor","motorcar")+alert("sundays","Tell me when Sunday rides open"))}
{trip(8,"dollars a rider","Pumpkin Patch Excursion","October, one weekend","Ride out to the pumpkin patch, where every child&rsquo;s ticket includes a pumpkin and the fixings to decorate it, with cookies and a drink for everyone. In 2026 it ran Saturday, October 10, 11 am to 4 pm, and Sunday, October 11, 1 to 5 pm. Extra pumpkins for adults and children under 3 are sold separately.",fh("670039/","Pumpkin Patch on FareHarbor","pumpkin")+alert("pumpkin","Alert me for pumpkin weekend"))}
{trip(6,"fall days","Fall Foliage Motorcar Ride","Late October to early November","The regular motorcar ride timed for the leaves along the creek. The 2026 dates were October 17 and 18, 24 and 25, October 31 and November 1, with Saturdays 11 am to 4 pm and Sundays 1 to 5 pm, at the regular motorcar fares.",fh("670040/","Fall Foliage ride on FareHarbor","foliage")+alert("foliage","Alert me for foliage dates"))}
{trip(44,"seats","From River to the Rails","One Saturday in July","The village&rsquo;s big day out: a train ride and tour at Muddy Creek Forks, a cruise on the Chief Uncas, a tour of the Zimmerman Center for Heritage in Wrightsville, and lunch. Capacity is 44, tickets were $60 plus a handling fee in 2026, and you choose whether to start at the village or at the Zimmerman Center. Both starts sold out in 2026.",fh("724305/","River to Rails on FareHarbor","river-to-rails")+alert("events","Alert me to summer event days"))}
</ol>
<h3 class="amx-h3">The 2026 event days</h3>
<ul class="amx-cal" role="list"><li><b>June 13 and 14</b><span>Mid Atlantic Milling Days, the one weekend the upper floors of the mill are toured</span></li><li><b>June 27 and 28</b><span>Phonographs &amp; Ice Cream, with old record players in the store</span></li><li><b>July 11</b><span>From River to the Rails, boat and train with lunch</span></li><li><b>July 19</b><span>Civil War Encampment, with uniformed soldiers and equipment</span></li><li><b>August 2</b><span>Early American Autos, cars from the 1915 era</span></li><li><b>August 22 and 23</b><span>World War II Encampment with armaments, uniforms and vehicles</span></li><li><b>September 13</b><span>Afternoon Tea, 3 to 5 pm, $35, advance sale only</span></li><li><b>September 26</b><span>Railroad Heritage Day, 10 am to 5 pm, first train at 10:15</span></li></ul>
<div class="amx-trip__act">{fh("","Every Ma &amp; Pa ticket on FareHarbor","all","amx-link")}{alert("heritage","Alert me to Railroad Heritage Day")}</div>
{ph("gqnbPMyyTc2jXOkDk3eR",1200,675,"A yellow motorcar train beside the creek under orange and gold autumn trees","A fall foliage run along Muddy Creek.")}
<p class="amx-note">Ride details and 2026 dates from the railroad&rsquo;s 2026 events calendar and FareHarbor listings. Checked December 8, 2026.</p></section>'''

fares=f'''<section class="rtt-mp-sec amx" id="fares" aria-labelledby="mp-fares-h"><h2 id="mp-fares-h">What a motorcar ticket costs</h2>
<p>Walking around the village is free. You pay only to ride, and the regular motorcar fare is the same on summer Sundays, the encampment and autos days and the foliage weekends.</p>
<div class="amx-tbl mp-tbl"><table><caption class="rtt-sr">Ma and Pa Railroad 2026 ticket prices</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Price</th><th scope="col">When</th></tr></thead><tbody>
<tr><th scope="row">Village, store and mill</th><td>Free</td><td>Grounds open all year; buildings open on operating days</td></tr>
<tr><th scope="row">Motorcar ride, adult</th><td>$10</td><td>Sundays, most event days and fall foliage</td></tr>
<tr><th scope="row">Motorcar ride, child</th><td>$7</td><td>Under 3 ride free</td></tr>
<tr><th scope="row">Pumpkin Patch</th><td>$8</td><td>Per rider; each child&rsquo;s ticket includes a pumpkin</td></tr>
<tr><th scope="row">Afternoon Tea</th><td>$35</td><td>Per person, advance only</td></tr>
<tr><th scope="row">From River to the Rails</th><td>$60</td><td>Plus handling fee; boat, train and lunch</td></tr>
<tr><th scope="row">Christmas City Express</th><td>$20 / $15</td><td>Adults and children 3 to 12; under 3 free on a lap</td></tr>
</tbody></table></div>
<ul class="amx-dos" role="list"><li><b>Online orders add $1 per ticket</b> as a handling fee.</li><li><b>Capacity is small,</b> so the society recommends buying ahead; some events, River to Rails among them, sell out early.</li><li><b>Blue Star Museum.</b> The village takes part in the Blue Star Museums program for military families.</li><li><b>Gift cards</b> on FareHarbor can be spent on any ride or event.</li></ul>
<p class="amx-note">Prices from the railroad&rsquo;s 2026 calendar, its Train Tickets page and FareHarbor. Checked December 8, 2026.</p></section>'''

year=f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="mp-year-h"><h2 id="mp-year-h">The Muddy Creek Forks calendar</h2>
<p>The season follows the same shape every year. The society posts the new calendar on its website and opens tickets on FareHarbor event by event.</p>
<ul class="amx-cal" role="list"><li><b>Winter and spring</b><span>No public trains; volunteers keep working on the railroad, and the grounds are open for walking</span></li><li><b>June to Labor Day</b><span>Sunday motorcar rides, 1 to 5 pm, plus Milling Days and Phonographs &amp; Ice Cream</span></li><li><b>July and August</b><span>River to Rails, the Civil War and World War II encampments and Early American Autos</span></li><li><b>September</b><span>Afternoon Tea and Railroad Heritage Day</span></li><li><b>October</b><span>Pumpkin Patch weekend, then the Fall Foliage weekends into early November</span></li><li><b>December</b><span>Christmas City Express on three weekends</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="mp-alert-h"><h3 id="mp-alert-h">Get a note when Muddy Creek Forks tickets open</h3><p>Tick what you want to ride. When the village puts those dates on sale, we send one short email for each, so you do not have to keep checking the calendar page.</p>
<fieldset><legend class="rtt-sr">Events to hear about</legend><label><input type="checkbox" name="s" value="christmas" checked><span>Christmas City Express 2027</span></label><label><input type="checkbox" name="s" value="sundays"><span>Summer Sunday rides</span></label><label><input type="checkbox" name="s" value="events"><span>Summer event days</span></label><label><input type="checkbox" name="s" value="pumpkin"><span>Pumpkin Patch</span></label><label><input type="checkbox" name="s" value="foliage"><span>Fall Foliage</span></label><label><input type="checkbox" name="s" value="heritage"><span>Railroad Heritage Day</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Add me</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family train guide, not by the Ma &amp; Pa society. You only hear about the events you picked, and each email has a one-click way off the list.</p><p class="amx-alert__ok" hidden></p></form></section>'''

kids='''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="mp-kids-h"><h2 id="mp-kids-h">Which visit suits which child</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>Under 3 ride free. The motorcar ride is short and gentle, and there is plenty close together: the store, the elevator demonstration, the caboose and the big porch. Picnic tables make a snack break easy on a summer Sunday.</span></li><li><b>Ages 3 to 7</b><span>The Christmas City Express, with crafts, a story, an ornament and Santa, and the Pumpkin Patch weekend, where their ticket comes with a pumpkin to decorate.</span></li><li><b>Ages 7 to 12</b><span>Ride the motorcar, watch the rope elevator go up and down, hear the player piano and go geocaching around the village; the society publishes a geocaching guide on its website. The encampment days are a hit at this age.</span></li><li><b>School groups and older kids</b><span>Costumed docents lead school, homeschool and scout field trips set around 1915 and ask children how daily life was different. Students explore the buildings, ride the motorcar and visit the store, with so much to see that field trips skip geocaching. Bus tours and chartered events are welcome too; email info@maandparailroad.com.</span></li></ul>
<p>Before you go, switch to the kids&rsquo; version with the For kids button at the top: trading cards, a time machine, games and badges to earn. Kelsey&rsquo;s Ma &amp; Pa coloring book is free to download from the button near the top of the page.</p></section>'''

MAP='https://www.google.com/maps/search/?api=1&amp;query=Ma%20%26%20Pa%20Railroad%20Heritage%20Village%2C%201258%20Muddy%20Creek%20Forks%20Rd%2C%20Airville%2C%20PA%2017302'
before=f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="mp-before-h"><h2 id="mp-before-h">Country roads to the Forks</h2>
<p>The village is at <b>1258 Muddy Creek Forks Road, Airville, PA 17302</b>, in the hills of southern York County. Mail goes to P.O. Box 2262, York, PA 17405. The roads in are rural and winding, so follow the society&rsquo;s directions rather than the shortest line on a phone map.</p>
<div class="amx-depots"><div><h3>From York</h3><p>Take Route 74 south off Interstate 83 to Brogue. Just before the Brogue General Store, turn right onto Muddy Creek Forks Road and follow it about five miles down to the village.</p>{ext(MAP,"Directions in Google Maps")}</div><div><h3>From Baltimore or Bel Air</h3><p>From Baltimore, take I-83 north to Exit 4, Shrewsbury, go east on Route 851 to New Park, bear left onto New Park Road and follow it about six miles through Gatchellville. From Bel Air, the society routes you up Route 24 through Rocks State Park to Route 851, Fawn Grove and Gatchellville.</p>{ext(WP+"directions.php","The society&rsquo;s directions page")}</div></div>
<ul class="amx-dos" role="list"><li><b>Book ahead and arrive 15 minutes early</b> for any train; capacity on the motorcars is limited.</li><li><b>The store and gift shop open only</b> on operating days, June to September, and on event days. Refreshments and souvenirs are sold there, and the society runs an online shop too.</li><li><b>Bring a picnic.</b> There are picnic tables and a wrap-around porch made for sitting.</li><li><b>Plan about two hours</b> on an open Sunday to ride, tour the store and mill and walk part of the 18-stop tour.</li><li><b>Add a stop nearby:</b> the Wallace-Cross Mill, one of the few water-powered grist mills left in York County, and Maple Lawn Farms with its orchard and corn maze.</li><li><b>Questions?</b> Call (717) 927-9565 (voice mail) or email info@maandparailroad.com.</li></ul>
<p class="amx-note">From the railroad&rsquo;s Visit, Directions and Train Tickets pages, checked December 8, 2026.</p></section>'''

people='''<section class="rtt-mp-sec amx" id="people" aria-labelledby="mp-people-h"><h2 id="mp-people-h">The society that keeps the lights on</h2>
<p>Everything here is done by the Maryland and Pennsylvania Railroad Preservation Society, a 501(c)(3) whose volunteers staff the store, lead tours in period clothes, run the motorcars and restore track and equipment. Work goes on all winter and spring, long after the last pumpkin train. The society welcomes railfans, history buffs and anyone who likes unusual equipment: write to info@maandparailroad.com about track or equipment work and to volunteer@maandparailroad.com for other roles. You can also join as a member, donate online, subscribe to the special events mailing list, or simply ride the train and shop the gift shop, which all help preserve the railroad and the village.</p></section>'''

near=re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>',OLD).group(0)
assert 'rtt-mp-near' in near
near=near.replace('<h2 id="nearby">More trains in southern York County and beyond</h2>','<h2 id="nearby">Trains within a short drive of Muddy Creek Forks</h2>')
assert 'short drive' in near

share=f'''<aside class="amx amx-share" aria-labelledby="mp-share-h" data-ke-skip><img src="{FS}X8IcC1zkSAii8DEeapvu" alt="" width="1200" height="894" loading="lazy" decoding="async"><div><h2 id="mp-share-h">Bringing the grandparents?</h2><p>Send them the Christmas City Express times still open, the drive in from York or Baltimore and the four stops of the evening, so everyone is in the store 20 minutes before the story.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'''+''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms","email") else ""} href="#">{l}</a>' for k,l in [("sms","Text"),("whatsapp","WhatsApp"),("facebook","Facebook"),("pinterest","Pinterest"),("email","Email"),("x","X"),("threads","Threads"),("bluesky","Bluesky"),("reddit","Reddit")])+'</div></div></aside>'

MORE=OLD[OLD.find('<div class="rtt-route-more">'):OLD.find('<details class="rtt-post__box rtt-mu-src">')]
assert 'rtt-mp-claim' in MORE and 'amazon' not in MORE.lower() and 'coloring-pages' not in MORE

src='<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'+''.join(f'<li><a href="{h}" target="_blank" rel="noopener{" sponsored" if "fareharbor" in h else ""}"{" data-ke-skip data-no-rbo" if "fareharbor" in h else ""}>{t}{NT}</a></li>' for h,t in [
 (WP,"Ma &amp; Pa Railroad Heritage Village official website"),
 (WP+"calendar.php","2026 events calendar and Christmas City Express details"),
 (WP+"visit.php","Visit the village"),
 (WP+"tickets.php","Train tickets"),
 (WP+"directions.php","Directions"),
 (WP+"history.php","Railroad history"),
 (WP+"equipment.php","Equipment"),
 (WP+"industries.php","Industries served by the Ma &amp; Pa"),
 (WP+"fieldtrips.php","Field trips"),
 (WP+"volunteer.php","Volunteer"),
 (FHB+"items/670044/calendar/2026/12/"+FHQ,"Christmas City Express on FareHarbor"),
 (FHB+FHQ,"All Ma &amp; Pa tickets on FareHarbor"),
 ("https://www.facebook.com/MaAndPaRailroad","Ma &amp; Pa Railroad Heritage Village on Facebook")])+'</ul><p>Everything on this page comes from the society&rsquo;s own website, FareHarbor listings and social pages, with Wikipedia for some railroad history. The page was reviewed and approved by the Ma &amp; Pa Railroad Preservation Society on October 22, 2026, and updated by us on December 8, 2026.</p></details>'

FAQ=[
("Is there a Christmas train at Muddy Creek Forks?","Yes. The Ma & Pa Railroad Heritage Village runs the Christmas City Express on three December weekends. In 2026 that is December 5 and 6, 12 and 13, and 19 and 20. It is a two hour program with crafts and carols in the general store, a story in the mill, a keepsake ornament, a motorcar train ride on the old Ma & Pa line, and Santa with hot chocolate and cookies at the end."),
("Are there still Christmas City Express tickets for 2026?","On December 8, FareHarbor showed every remaining departure open: December 12 at 5 and 7 pm, December 13 at 1:30 and 3:30 pm, December 19 at 11:30 am, 1:30 and 3:30 pm, and December 20 at 1:30, 3:30 and 5:30 pm. The railroad flagged only a few seats left at 1:30 pm on December 13, 3:30 pm on December 19 and 5:30 pm on December 20. Tickets must be bought in advance."),
("How much is the Christmas City Express?","$20 for adults and $15 for children 3 to 12, plus an online handling fee. Children under 3 ride free on a lap. The price covers the family activities and crafts, the story performance, an ornament, the motorcar ride, cookies and hot chocolate. Groups larger than 30 can ask about a private charter."),
("Is the Christmas City Express cancelled for bad weather?","It runs rain or shine. The society cancels only if ice makes travel by rail unsafe, and tickets are non-refundable unless the event is cancelled."),
("Where is the Ma & Pa Railroad Heritage Village?","At 1258 Muddy Creek Forks Rd, Airville, PA 17302, at Muddy Creek Forks in southern York County, on the original main line of the Maryland and Pennsylvania Railroad beside Muddy Creek. The mailing address is P.O. Box 2262, York, PA 17405."),
("When is the Ma & Pa Railroad Heritage Village open?","The train, store and buildings open on Sundays from June through Labor Day, 1 pm to 5 pm, with the last train at 4:15 pm, plus special event days into December. In 2026 the Sundays ran June 7 to September 6. The grounds are open year round for self-guided walking tours."),
("How much does it cost to visit Muddy Creek Forks?","Admission to the village is free. Motorcar train tickets are $10 for adults and $7 for children, and children under 3 ride free, with a $1 handling fee on online orders. Special events such as the Christmas City Express, the Pumpkin Patch and River to Rails are priced separately."),
("Can you ride a train at the Ma & Pa Railroad Heritage Village?","Yes. Motorcar trains made from former maintenance work cars run on every open day and during special events, on a trip of about five miles (5.2 miles on FareHarbor) through the Muddy Creek valley on the original Ma & Pa main line. The last train leaves 45 minutes before closing."),
("Should I buy Ma & Pa Railroad tickets in advance?","Yes. Train capacity is limited, the society recommends buying online ahead of time, and you should arrive 15 minutes before your train. Some events, such as From River to the Rails, sell out early, and the Christmas City Express is sold in advance only."),
("Does the Ma & Pa Railroad have pumpkin or fall foliage trains?","Yes. The Pumpkin Patch Excursion runs on one October weekend at $8 per rider, and each child's ticket includes a pumpkin and decorating kit. Fall Foliage Excursions follow on later October weekends into early November at the regular $10 adult and $7 child fares, free under 3. In 2026 they ran October 17 and 18, 24 and 25, October 31 and November 1."),
("What was the Ma & Pa Railroad?","The Maryland and Pennsylvania Railroad, nicknamed the Ma & Pa, connected Baltimore and York on a meandering 77-mile route that began as a narrow gauge line. In the 1930s and 1940s it became famous as a pioneer of railfan excursions, using an open-air flatcar for sightseeing trips."),
("What is in the A.M. Grove General Store?","Built in 1900, the four-floor store holds the Muddy Creek Forks Post Office, the Ma & Pa station room with ticket counter and telegraph key, a telephone room with a switching machine from the Stewartstown exchange, a player piano, an authentic cash register, a grand staircase, a working rope-driven freight elevator, a village diorama and railroad exhibits."),
("Is the Ma & Pa Railroad Heritage Village good for toddlers?","Yes. The motorcar ride is short and gentle, kids under 3 ride free, and the store, the elevator demonstration, the caboose and the porch are all close together. Picnic tables make snack breaks easy on a summer Sunday."),
("What locomotives and cars are at Muddy Creek Forks?","The collection includes EMD SW-9 diesel No. 82, moved from York, an original Ma & Pa caboose, the motorcars, and flatcar No. 110, rebuilt from stock car No. 210 in 1938 and used for the 1940s railfan trips. The society plans to restore No. 110 to its excursion look. Rosters of Ma & Pa steam and diesel engines are on its website."),
("Can schools take field trips to the Ma & Pa Railroad Heritage Village?","Yes. Costumed docents lead school groups, homeschoolers, scout troops, bus tours and chartered events through the village, set in about 1915. Students explore the buildings, ride the motorcar train and visit the store. Email info@maandparailroad.com to plan a visit."),
("Is there geocaching at the Ma & Pa Railroad Heritage Village?","Yes. Geocaching is one of the activities the society promotes, with a guide on its website, though it is not part of field trips. Because the grounds are open year round for self-guided visits, it makes an off-season outing even when the trains are not running."),
("Can you tour the roller mill at Muddy Creek Forks?","Yes. Visitors can tour the grain elevator and roller mill on open days, along with the scale house, corn cribs, barn and cannery ruins. The mill's upper floors are toured only during the Mid Atlantic Milling Days weekend in June."),
("What special events does the Ma & Pa Railroad hold?","The 2026 calendar included Mid Atlantic Milling Days, Phonographs & Ice Cream, From River to the Rails with a cruise on the Chief Uncas, a Civil War Encampment, Early American Autos, a World War II Encampment, Afternoon Tea, Railroad Heritage Day, the Pumpkin Patch, Fall Foliage Excursions and the Christmas City Express."),
("How can I volunteer with the Ma & Pa Railroad Preservation Society?","The society welcomes railfans, history buffs and anyone who likes unusual equipment. For track or equipment work, email info@maandparailroad.com; for other volunteer roles, write to volunteer@maandparailroad.com. You can also become a member or donate online."),
("What train attractions are near the Ma & Pa Railroad Heritage Village?","The Stewartstown Railroad is about 7 miles away and the Northern Central Railway of York in New Freedom about 13 miles. The Strasburg Rail Road, Railroad Museum of Pennsylvania and Choo Choo Barn in Strasburg are about 20 miles away, and the Baltimore Streetcar Museum is about 35 miles."),
]
esc=lambda s: s.replace('&','&amp;').replace("'","&#x27;")
faq=f'<h2 id="faq">Ma &amp; Pa Railroad Heritage Village: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">'+''.join(f'<details id="faq-{i+1}"><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for i,(q,a) in enumerate(FAQ))+'</div>'
ki=OLD.find('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')
KIDCTA=re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>',OLD[ki:]).group(0)
toc='<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'+''.join(f'<li><a href="#{a}">{b}</a></li>' for a,b in [("christmas","Christmas City Express 2026"),("story","The village and the Ma &amp; Pa"),("photos","Photos"),("only-here","Only here"),("rides","Motorcar rides and events"),("fares","Fares"),("year","The year and ticket alerts"),("kids","Which visit for which child"),("before","Getting there"),("people","The society"),("nearby","Nearby"),("faq","FAQ")])+'</ol></nav>'

# ---------- JSON-LD ----------
ld=json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>',OLD).group(1))
evids=[n['@id'] for n in ld['@graph'] if n.get('@type')=='Event']
assert len(evids)==6, len(evids)
ld['@graph']=[n for n in ld['@graph'] if n.get('@type')!='Event']
def scrub(o):
    if isinstance(o,dict): return {k:scrub(v) for k,v in o.items() if not (isinstance(v,dict) and v.get('@id') in evids)}
    if isinstance(o,list): return [scrub(x) for x in o if not (isinstance(x,dict) and x.get('@id') in evids)]
    return o
ld=scrub(ld)
assert not any(e in json.dumps(ld) for e in evids)
VIL={"@type":"Place","name":"Ma & Pa Railroad Heritage Village","address":{"@type":"PostalAddress","streetAddress":"1258 Muddy Creek Forks Rd","addressLocality":"Airville","addressRegion":"PA","postalCode":"17302","addressCountry":"US"}}
def off(name,price,url,avail="https://schema.org/InStock"):
    return {"@type":"Offer","name":name,"price":price,"priceCurrency":"USD","availability":avail,"url":url}
FU=lambda p: FHB+"items/"+p
trips=[
 {"@type":"TouristTrip","@id":U+"#trip-christmas-city-express","name":"Christmas City Express, Ma & Pa Railroad Heritage Village","description":"Two hour Christmas program at Muddy Creek Forks: crafts, carols and a Lionel layout in the decorated general store, a dramatic reading of the Christmas City Express story in the mill with a keepsake ornament, a motorcar train ride on the original Ma & Pa main line, then Santa, hot chocolate and cookies. December 5, 6, 12, 13, 19 and 20, 2026; on December 8 all ten remaining departures were open.","touristType":["Families","Children"],"itinerary":VIL,"provider":{"@id":U+"#operator"},"offers":[off("Adult, 13 and up","20.00",FU("670044/calendar/2026/12/"),"https://schema.org/LimitedAvailability"),off("Child, 3 to 12","15.00",FU("670044/calendar/2026/12/"),"https://schema.org/LimitedAvailability"),off("Under 3 on a lap","0",FU("670044/calendar/2026/12/"),"https://schema.org/LimitedAvailability")]},
 {"@type":"TouristTrip","@id":U+"#trip-scenic-motorcar","name":"Scenic Motorcar Ride","description":"A trip of about 5.2 miles in former maintenance work cars on the original Ma & Pa main line through the Muddy Creek valley, Sundays June through Labor Day, 1 to 5 pm, last train 4:15 pm.","touristType":["Families","Railfans"],"itinerary":VIL,"provider":{"@id":U+"#operator"},"offers":[off("Adult","10.00",FU("690381/"),"https://schema.org/PreOrder"),off("Child","7.00",FU("690381/"),"https://schema.org/PreOrder")]},
 {"@type":"TouristTrip","@id":U+"#trip-pumpkin-patch","name":"Pumpkin Patch Excursion","description":"October motorcar ride to the pumpkin patch; each child's ticket includes a pumpkin and decorating kit, with cookies and a drink for all.","touristType":["Families","Children"],"itinerary":VIL,"provider":{"@id":U+"#operator"},"offers":[off("Rider","8.00",FU("670039/"),"https://schema.org/PreOrder")]},
 {"@type":"TouristTrip","@id":U+"#trip-fall-foliage","name":"Fall Foliage Motorcar Ride","description":"Motorcar rides through the wooded Muddy Creek valley on late October and early November weekends.","touristType":["Families","Railfans"],"itinerary":VIL,"provider":{"@id":U+"#operator"},"offers":[off("Adult","10.00",FU("670040/"),"https://schema.org/PreOrder"),off("Child","7.00",FU("670040/"),"https://schema.org/PreOrder")]},
]
hit=set()
for n in ld['@graph']:
    t=n.get('@type'); ts=t if isinstance(t,list) else [t]
    if 'Museum' in ts:
        hit.add('museum')
        n['telephone']="+1-717-927-9565"; n['email']="info@maandparailroad.com"; n['priceRange']="Free admission; train rides from $7"; n['currenciesAccepted']="USD"
        n['isAccessibleForFree']=True
        n['openingHoursSpecification']=[{"@type":"OpeningHoursSpecification","dayOfWeek":"https://schema.org/Sunday","opens":"13:00","closes":"17:00","validFrom":"2026-06-07","validThrough":"2026-09-06"}]
        n['additionalProperty']=[{"@type":"PropertyValue","name":"Motorcar train fares","value":"Adults $10, children $7, under 3 free; $1 online handling fee"},{"@type":"PropertyValue","name":"Christmas City Express 2026 fares","value":"Adults 13 and up $20, children 3 to 12 $15, under 3 free on a lap, plus online handling fee"},{"@type":"PropertyValue","name":"Grounds","value":"Open year round for self-guided walking tours"},{"@type":"PropertyValue","name":"Historic district","value":"Muddy Creek Forks Historic District, National Register of Historic Places"}]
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
JS=open(W+'mapa.js').read()
P='.rtt-post.rtt-post.amx-page '
XCSS=('<style id="mp-css">'+P+'.mp-xgrid{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,6fr);gap:22px;align-items:start;margin:18px 0}'+P+'.mp-xgrid .amx-ph{margin:0}'+P+'.mp-xgrid img{aspect-ratio:4/3;object-fit:cover;width:100%;height:auto}'
 +P+'.mp-days{list-style:none;margin:10px 0 14px;padding:0;display:grid;gap:6px}'+P+'.mp-days>li{margin:0!important;padding:9px 12px!important;border-radius:10px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 12px;background:#f8f4ee;border:1px solid #e6dcc8}'
 +P+'.mp-days>li::before{content:none!important}'+P+'.mp-days b{font-size:15px;color:#231c19}'+P+'.mp-days span{font-size:13.5px;color:#5b5048}'
 +P+'.mp-days>li.mp-d--past{background:transparent;border-style:dashed;opacity:.7}'+P+'.mp-days>li.mp-d--past b{text-decoration:line-through;font-weight:600}'
 +P+'.mp-days>li.mp-d--open{background:#1f3326;border-color:#1f3326}'+P+'.mp-days>li.mp-d--open b{color:#f3d38a}'
 +P+'.mp-chips{display:flex;flex-wrap:wrap;gap:6px}'+P+'.mp-d--open .amx-chip{background:#f8f4ee;color:#231c19!important}'+P+'.mp-d--open .amx-chip em{font-style:normal;font-weight:800;color:#8c1005;margin-left:4px}'
 +P+'.mp-stops{list-style:none;margin:14px 0 22px;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;counter-reset:none}'+P+'.mp-stops>li{margin:0!important;padding:16px 14px!important;background:#231c19;color:#f8f4ee;border-radius:14px;border-top:5px solid #b8862a;display:flex;flex-direction:column;gap:8px}'+P+'.mp-stops>li::before{content:none!important}'
 +P+'.mp-stops>li:nth-child(2){border-top-color:#8c1005}'+P+'.mp-stops>li:nth-child(3){border-top-color:#1f3326;background:#1f3326}'+P+'.mp-stops>li:nth-child(4){border-top-color:#8c1005}'
 +P+'.mp-stops b{font-family:Archivo,system-ui,sans-serif;font-stretch:75%;font-weight:800;font-size:40px;line-height:1;color:#f3d38a}'+P+'.mp-stops>li h4{margin:0 0 6px!important;font-size:17px!important;line-height:1.25!important;color:#fff!important}'+P+'.mp-stops>li p{margin:0!important;font-size:15px!important;line-height:1.5!important;color:#e9e2d8!important}'
 +P+'.mp-tbl{position:relative}'+P+'.mp-tbl table{table-layout:fixed;width:100%;min-width:0!important}'+P+'.mp-tbl td,'+P+'.mp-tbl th{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:break-word;vertical-align:top}'+P+'.mp-tbl td:last-child{font-size:13.5px}'
 +'@media(max-width:640px){'+P+'.mp-xgrid,'+P+'.mp-stops{grid-template-columns:1fr}}</style>')
font='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
NEW=(top+'<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult amx-page">\n'+toc+KIDCTA+'\n'+xmas+story+DM+PHOTOS+ONLY+rides+fares+year+kids+before+people+near+share+MORE+src+faq
     +'\n\n<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-pennsylvania"><span aria-hidden="true">&larr;</span> All train museums in Pennsylvania</a></nav>\n</div>\n'+LD+XL+font+CSS+XCSS+'<script>'+JS+'</script>')
open(W+'body.html','w').write(NEW)
vis=re.sub(r'<(script|style)\b[\s\S]*?</\1>','',NEW)
txt=H.unescape(re.sub(r'<[^>]+>',' ',vis))
print('words',len(txt.split()),'bytes',len(NEW))
mine=H.unescape(re.sub(r'<[^>]+>',' ',xmas+story+rides+fares+year+kids+before+people+share+src+faq+seg2))
print('bad mine',[w for w in ['—','–','!','magical','Magical',' - '] if w in mine])
print('banned', [k for k in ['rtt-s1','rtt-mp-rally','amazon.com','barnesandnoble','I ride a train in my book','Bring Rally','/coloring-pages','look-inside'] if k in NEW.split('<script type="application/ld+json">')[0]])
