import json, re, html as H
SLUG='southern-michigan-railroad-society-clinton'
U='https://www.rallytakesthetrain.com/museums/'+SLUG
W='/home/claude/museum-work/'+SLUG+'/'
OLD=open(W+'orig.html').read()
AM=open(W+'am.html').read()
CSS=re.search(r'<style id="amx-css">[\s\S]*?</style>',AM).group(0)
NT='<span class="rtt-sr"> (opens in a new tab)</span>'
def ext(href,label,cls='amx-link'): return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
FHQ='?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHB='https://fareharbor.com/embeds/book/southernmichiganrailroad/'
def fh(path,label,key,cls='amx-btn amx-btn--go'):
    return f'<a class="{cls}" href="{FHB}{path}{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{label}{NT}</a>'
def alert(key,label): return f'<button type="button" class="amx-link" data-amx-alert="{key}">{label}</button>'
FS='https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:1200/'
WP='https://southernmichiganrailroad.com/'
XPAGE='/christmas-train-rides/michigan/santa-express-clinton'
CR='Southern Michigan Railroad Society'
def ph(h,w,hh,alt,cap,credit=CR):
    return f'<figure class="amx-ph"><img src="{FS}{h}" width="{w}" height="{hh}" alt="{alt}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>'

# ---------- top block: verbatim except dated lines, the kids hero cover and the book pitch ----------
i_end=OLD.find('<div class="rtt-mp-adult"><!-- /rtt-post: flip book sits outside the article styles -->')
assert i_end>0
top=OLD[:i_end]
def rep(a,b,cnt=1):
    global top
    assert top.count(a)==cnt,(a[:70],top.count(a)); top=top.replace(a,b)
k0=top.find('<div class="kz-rally">'); k1=top.find('<details class="kz-src">',k0)
seg=top[k0:k1]; assert 'I ride a train in my book' in seg
a='<p data-say>In my book, I take my very first train ride to visit my grand-paw-rents, and Dad gives me a boost up the big train steps. Here, the trains roll along the River Raisin on a line that some high school students decided was worth saving. Download my Southern Michigan Railroad Society coloring book to keep exploring at home!</p>'
assert a in seg
seg2=seg.replace('<h2 data-say>I ride a train in my book, too!</h2>','<h2 data-say>Color the Clinton Branch trains at home</h2>')
seg2=seg2.replace(a,'<p data-say>Here the trains roll beside the River Raisin on a line that some high school students decided was worth saving. Kelsey drew a coloring book just for this railroad, so print it and color the red engine, the old commuter car and the cabooses at your kitchen table.</p>')
seg2=seg2.replace('<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL" target="_blank" rel="noopener">Get the book</a>','')
m=re.search(r'<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791839258/Rally_Takes_The_Train_Page_10.png"[^>]*>',seg2)
assert m
seg2=seg2[:m.start()]+'<img src="https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:600/RDr3KhoeT8ynlE5pT3aS" alt="A red caboose with a wreath on the back in the snow, with families walking along the platform" width="300" height="300" loading="lazy" style="object-fit:cover">'+seg2[m.end():]
assert 'amazon' not in seg2.lower() and 'my book' not in seg2 and 'coloring book' in seg2
top=top[:k0]+seg2+top[k1:]
m=re.search(r'<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791348614/Rally_Takes_The_Train.jpg"[^>]*>',top)
assert m and top.count('Rally_Takes_The_Train.jpg')==1
top=top[:m.start()]+'<img src="https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:672/CbFL7hHuSTO3VdHCJxqm" alt="A red diesel locomotive with a Christmas wreath on its nose pulling old coaches through the snow" width="336" height="336" loading="lazy" style="object-fit:cover"><small class="kz-hero__credit" style="display:block;margin:8px 0 0;font-size:11px;line-height:1.3;text-align:center;opacity:.75">Photo: Southern Michigan Railroad Society</small>'+top[m.end():]
rep('<dt>Admission</dt><dd>Ticket prices vary by excursion; book through the Society&#x27;s ticket pages</dd>','<dt>Admission</dt><dd>Set per ride: Santa Express $20 adults and $15 seniors and children 3 to 15; Fall Color Tours and summer trains $25, $20 and $20; ages 0 to 2 free</dd>')
rep('<dt>Train rides</dt><dd>Summer Tours most Saturdays May to September; Fall Color Tours on October weekends from Tecumseh; Santa Express; Mill Pond Flyer event trains</dd>','<dt>Train rides</dt><dd>Farmers Market Special and River Raisin Runner on select summer Saturdays from Clinton; Fall Color Tours on October and early November weekends from Tecumseh; Mill Pond Flyer festival trains; Santa Express</dd>')
rep('Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.','Ride details and fares from the Society&rsquo;s own ride pages and FareHarbor listings, checked December 8, 2026. Confirm before you go.')
assert 'amazon.com' not in top.lower() and 'rtt-s1' not in top and 'Rally_Takes_The_Train' not in top

# ---------- Christmas ----------
DAYS=[('Sat, Nov. 28','ran'),('Sun, Nov. 29','ran'),('Sat, Dec. 5','ran'),('Sun, Dec. 6','ran'),('Sat, Dec. 12','sold out'),('Sun, Dec. 13','sold out')]
board=''.join(f'<li class="smr-d smr-d--{"past" if s=="ran" else "full"}"><b>{d}</b><span>{s}</span></li>' for d,s in DAYS)
NEAR=[("/christmas-train-rides/indiana/indiana-christmas-train-pleasant-lake","Indiana Christmas Train","Pleasant Lake, Indiana, about 64 miles"),
 ("/christmas-train-rides/michigan/christmas-at-crossroads-holiday-magic-flint","Christmas at Crossroads","Flint, about 68 miles"),
 ("/christmas-train-rides/ohio/north-pole-express-findlay","North Pole Express","Findlay, Ohio, about 73 miles"),
 ("/christmas-train-rides/ohio/holiday-train-bellevue","Holiday Train at the Mad River &amp; NKP museum","Bellevue, Ohio, about 80 miles")]
nearx=''.join(f'<li><a href="{h}"><b>{n}</b></a><span>{t}</span></li>' for h,n,t in NEAR)
xmas=f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="smr-xmas-h"><h2 id="smr-xmas-h">Santa Express 2026: from the church lot to Santa&rsquo;s Caboose, and every seat is gone</h2>
<p>The Society&rsquo;s holiday train is short on purpose. Families board at <b>Clinton United Methodist Church, 10990 Tecumseh-Clinton Highway</b>, ride about 15 minutes down the branch to Clinton Station, and step off for a 45-minute stop. Santa receives visitors inside his own caboose, every child leaves with a gift from him, and the elves pour free hot cocoa for every passenger in the gift shop. Then it is back aboard for the 15 minutes home. Door to door, plan on roughly an hour and a quarter, which is about right for a toddler&rsquo;s attention span.</p>
<div class="smr-xgrid">{ph("CbFL7hHuSTO3VdHCJxqm",1200,631,"A red diesel locomotive wearing a Christmas wreath on its nose, pulling vintage coaches across a snowy field","Wreath on the nose, snow on the ground: the Santa Express consist.")}
<div><h3 class="amx-h3">Where the 2026 season stands</h3>
<ul class="smr-days" role="list">{board}</ul>
<p>Departures were 10:00 am, 11:30 am, 1:00 pm and 2:30 pm on Saturdays, and 11:30 am, 1:00 pm and 2:30 pm on Sundays. The railroad&rsquo;s Santa page says plainly that <b>all 2026 tickets are sold out</b> and that no seats, times or dates will be added, and on December 8 its FareHarbor calendar showed nothing open in any car. The Society has not set a release date for 2027 tickets, so the surest way to hear is an alert or the railroad&rsquo;s Facebook and Instagram.</p>
<div class="amx-trip__act">{fh("items/502470/calendar/","Santa Express on FareHarbor","santa-express")}<a class="amx-link" href="{XPAGE}">Our Santa Express ride page</a>{alert("santa","Email me when 2027 tickets open")}</div></div></div>
<h3 class="amx-h3">Four places to sit on the way to Santa</h3>
<div class="amx-tbl smr-tbl"><table><caption class="rtt-sr">Santa Express seating and 2026 fares</caption><thead><tr><th scope="col">Car</th><th scope="col">2026 fare</th><th scope="col">What it is like</th></tr></thead><tbody>
<tr><th scope="row">South Shore #1, commuter coach</th><td>Adults 16 to 64 $20; seniors 65+ and children 3 to 15 $15; ages 0 to 2 free</td><td>Built in 1926 for the Chicago, South Shore &amp; South Bend. Picture windows and walk-over seats, so families can flip a seat and face each other.</td></tr>
<tr><th scope="row">New York Central #21692, bay window caboose</th><td>Same per-person fares</td><td>The Ernie Jeschke Memorial Caboose, named for a long-time member. Its interior fittings are gone, but the bay windows are the ones the crew once watched the train from.</td></tr>
<tr><th scope="row">Conrail #19851, cupola caboose</th><td>$150 for a private party of up to 8</td><td>Built for the New York, New Haven &amp; Hartford and later owned by Conrail, the line&rsquo;s last freight owner. Many working fixtures remain, and kids can climb up into the cupola.</td></tr>
<tr><th scope="row">Duluth, Winnipeg &amp; Pacific #53101, cupola caboose</th><td>$175 for a private party of up to 10</td><td>The larger private option, for parties of up to 10.</td></tr>
</tbody></table></div>
<h3 class="amx-h3">If you are holding 2026 tickets for December 12 or 13</h3>
<ul class="amx-dos" role="list"><li><b>Drive to the church, not the Society&rsquo;s office.</b> Park along the back and right-hand sides of the Clinton United Methodist Church lot.</li><li><b>Be there 20 minutes early.</b> The conductor starts boarding 15 minutes before departure, late boarding is not allowed, and the train does not wait.</li><li><b>Have the QR code ready.</b> Save it to your phone or print it; the conductor scans it at the door.</li><li><b>Dress for standing outside.</b> The cars have small propane heaters and no central heat, and the line for Santa&rsquo;s Caboose is on the open platform. Trains run rain, snow or shine.</li><li><b>Use the restroom before you board.</b> The train has none; there are portable restrooms at the station platforms.</li><li><b>Three or four steps up.</b> The historic cars are not handicap accessible, but volunteers help riders up and seat them near the door, and folding strollers and wheelchairs can be stowed.</li><li><b>No smoking, alcohol or pets.</b> Service animals are welcome.</li><li><b>Can&rsquo;t make it?</b> Tickets are non-refundable, but the Society will try to move you to another time if one has room; call or email.</li></ul>
<h3 class="amx-h3">Still hoping for a Santa train this December?</h3>
<p>These are the closest Christmas trains in our guide, measured in a straight line from Clinton. Seats change every day, so open each ride page for the latest.</p>
<ul class="smr-near" role="list">{nearx}</ul>
<p>Our <a href="/blog/christmas-train-ride-michigan">guide to Christmas train rides in Michigan</a> covers the rest of the state.</p>
<p class="amx-note">Ride, schedule, seating and fares from the Society&rsquo;s Santa Express page and its FareHarbor listings, including the booking notes; sell-out status from both. Checked December 8, 2026.</p></section>'''

# ---------- story ----------
LINE='''<figure class="amx-prof" id="smr-line" aria-labelledby="smr-line-c"><svg viewBox="0 0 460 150" role="img" aria-labelledby="smr-line-t smr-line-d"><title id="smr-line-t">Sketch of the old Jackson Branch and the part the Society owns</title><desc id="smr-line-d">Not to scale. From south to north: Lenawee Junction near Palmyra, Raisin Center, Tecumseh at milepost 9, Clinton at milepost 13.5, then Manchester and Jackson at milepost 42.5. The Society owns about 11 miles from Raisin Center through Tecumseh to Clinton, cut off from other railroads since 1982. North of Clinton the track was abandoned in 1963 and 1965.</desc>
<path d="M30 100 L110 100" stroke="#9a8f86" stroke-width="4" stroke-dasharray="4 7"/><path d="M110 100 L300 100" stroke="#231c19" stroke-width="6"/><path d="M300 100 L440 100" stroke="#9a8f86" stroke-width="4" stroke-dasharray="4 7"/>
<circle cx="30" cy="100" r="7" fill="#9a8f86"/><circle cx="110" cy="100" r="8" fill="#b8862a"/><circle cx="215" cy="100" r="10" fill="#8c1005"/><circle cx="300" cy="100" r="10" fill="#8c1005"/><circle cx="370" cy="100" r="6" fill="#9a8f86"/><circle cx="440" cy="100" r="7" fill="#9a8f86"/>
<g class="amx-svg-l"><text x="30" y="78" text-anchor="start">Lenawee Jct.</text><text x="110" y="130" text-anchor="middle">Raisin Center</text><text x="215" y="78" text-anchor="middle">Tecumseh, MP 9</text><text x="300" y="130" text-anchor="middle">Clinton, MP 13.5</text><text x="370" y="78" text-anchor="middle">Manchester</text><text x="440" y="130" text-anchor="end">Jackson</text></g></svg>
<figcaption id="smr-line-c">South on the left, north on the right. Solid black: the roughly 11 miles the Society owns and runs. Gray dashes: the rest of the 1830s branch, either still in other hands or long gone. Sketch, not to scale.</figcaption></figure>'''
TL=[("1836","The Palmyra &amp; Jacksonburgh Railroad is organized on March 26 to branch north off the Erie &amp; Kalamazoo at Palmyra, through Tecumseh, Clinton and Manchester, to Jacksonburgh, 42 miles away. The split becomes known as Lenawee Junction."),
("1838","The first train reaches Tecumseh at milepost 9, the same year Jacksonburgh is renamed Jackson. The money then runs out. Those first trains are horse-drawn wagons on wooden rails: two for passengers, eight for freight."),
("1844 to 1849","The company goes bankrupt, the State of Michigan takes the line and has the Michigan Southern Railroad run it, then sells it to the Michigan Southern, and building starts again."),
("1853","Track reaches Clinton, milepost 13.5, on the last day of the year. Tecumseh gets its first station in 1854, Manchester its rails in 1855, and Jackson in 1856, completing the first rail link between Lake Erie and Jackson."),
("1869 to 1914","Mergers turn the branch into part of the Lake Shore &amp; Michigan Southern, then Cornelius Vanderbilt&rsquo;s system, and finally the New York Central."),
("1910","In June, President William Howard Taft rides the line toward Jackson and stops in Tecumseh to speak for about five minutes from the back of his car to a crowd on Chicago Boulevard."),
("1918","After several accidents at the Chicago Boulevard crossing, Tecumseh makes trains obey the street&rsquo;s traffic signals there, a rule the Society says exists nowhere else in North America."),
("1920","The line is relaid with 105-pound rail, most of which is still under today&rsquo;s trains."),
("1938","The last scheduled passenger train, a diesel &ldquo;doodlebug,&rdquo; makes its run on September 14; some riders hop aboard for fun and have friends drive down the line to collect them."),
("1963 to 1976","The track north of Manchester goes in 1963 and north of Clinton in 1965, leaving the Clinton Branch. After the Penn Central merger and bankruptcy, Conrail takes over in 1976 and calls it the Clinton Secondary."),
("1982","Budd Wheel, the biggest shipper, had stopped using rail in December 1980. The last loads go to Pallox on March 7, and on March 11 the final Conrail train collects seven empty cars and leaves. On August 10, local students form the Southern Michigan Railroad Society, and on October 1 the Norfolk &amp; Western pulls the crossings at Raisin Center, cutting the northern 11 miles off from every other railroad."),
("1985","After talks that began in 1984, the Society buys the line from Conrail and runs its first public excursions.")]
tl='<ol class="smr-tl" role="list">'+''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y,t in TL)+'</ol>'
story=f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="smr-story-h"><h2 id="smr-story-h">Horse wagons, a President and a handful of students</h2>
<p>The railroad between Clinton and Tecumseh was organized in 1836, before Michigan was even a state. It began as the Palmyra and Jacksonburgh, the first branch railroad laid in Michigan, and the Society&rsquo;s stated mission is to build an operating museum railroad on it and keep the memory of its working years, 1838 to 1982, alive. For more than a century it carried freight and industry for Lenawee County. Under the New York Central and then Conrail it shrank to a stub called the Clinton Branch, running from Lenawee Junction toward Jackson, and when the freight dried up Conrail ended all service in 1982.</p>
<p>That is where a group of high school students from Tecumseh comes in. They did not want to watch the rails rot, so they formed the Southern Michigan Railroad Society and bought 13 miles of the branch. The first public trips in 1985 were not trains of coaches at all: volunteers coupled motor cars, the little maintenance vehicles railroaders call speeders, into strings and carried riders over parts of the 11 miles between Clinton and Raisin Center.</p>
{LINE}
<h3 class="amx-h3">The branch, year by year</h3>
<p>The Society keeps a detailed history of its line. These are the moments that shaped what you ride today.</p>
{tl}
<h3 class="amx-h3">From Clinton Engines to the Pallox yard</h3>
<p>For its first home the Society took over the former Clinton Engines building. Upstairs became a gift shop and museum; downstairs held the restoration shop, storage, offices and the board room, and excursions left from there for 35 years. As riders kept coming, the group bought its first full-size locomotive, Plymouth #1, and a pair of cabooses, and real passenger trains replaced the speeders. In 2020 it moved its headquarters to the former Pallox, Inc. property at the south end of Clinton, a fitting spot, since Pallox received the very last loaded freight cars Conrail delivered in 1982. The bigger site gives the Society room for public events and for storing and caring for its equipment, and today it is called Clinton Station, at 301 Bartlett Street.</p>
</section>'''

ROSTER='''<dl class="amx-roster"><div><dt><b>GMDH-3 #275</b><span>Diesel, built 1960</span></dt><dd>The only GMDH-3 ever built, so this is the one place to see the type. In 2025 volunteers found a large hole in its radiator, had a new one made, took off the distinctive nose cone to fit it, patched the fiberglass while it was open, and test-fired the engine successfully.</dd></div>
<div><dt><b>GE 44-ton #3</b><span>Diesel, built 1956</span></dt><dd>The last GE 44-tonner ever built, delivered new to the Dansville &amp; Mount Morris Railroad.</dd></div>
<div><dt><b>GE 44-ton #75</b><span>Diesel, built 1943</span></dt><dd>An older cousin of #3, formerly of the Western Maryland.</dd></div>
<div><dt><b>Plymouth, 1938</b><span>Industrial switcher</span></dt><dd>A small locomotive from Hayes Albion Corp., moved onto Clinton&rsquo;s display track in August 2024. Plymouth #1, a different engine, was the Society&rsquo;s first full-size locomotive.</dd></div>
<div><dt><b>Chicago, South Shore &amp; South Bend #1</b><span>Interurban commuter car, 1926</span></dt><dd>It turned 100 in August 2026. That fall volunteers finished phase one of a partial interior restoration: wood wall panels and luggage racks in three seat bays, many of the wood window jambs on one side, a new carpet runner and three new window shades. Much of the original mahogany sanded up well enough to reuse.</dd></div>
<div><dt><b>Penn Central #593356</b><span>Open air gondola, 1949</span></dt><dd>Built as a pipe gondola and converted for riders, with outward-facing benches and nothing between you and the view.</dd></div>
<div><dt><b>New York Central #21692</b><span>Bay window caboose</span></dt><dd>The Ernie Jeschke Memorial Caboose, dedicated to a long-time member.</dd></div>
<div><dt><b>Conrail #19851</b><span>Cupola caboose</span></dt><dd>Built for the New York, New Haven &amp; Hartford; a caboose much like it was once stationed on this branch for local trains to and from Toledo.</dd></div>
<div><dt><b>Duluth, Winnipeg &amp; Pacific #53101</b><span>Cupola caboose</span></dt><dd>The second private caboose, for parties of up to 10.</dd></div>
<div><dt><b>Triple Crown RoadRailer</b><span>On display since June 2026</span></dt><dd>A RoadRailer trailer with its rail bogie and CouplerMate, on a new display track volunteers built at the front of the campus. The road and rail idea started with the Chesapeake &amp; Ohio in the 1950s.</dd></div></dl>'''
roster=f'''<section class="rtt-mp-sec amx" id="roster" aria-labelledby="smr-roster-h"><h2 id="smr-roster-h">Everything here arrived by road</h2>
<p>The Society&rsquo;s 11 miles of excursion track have no link to the national rail network, so every engine and car in the collection was trucked in. Some pieces are more than 100 years old, and volunteers restore them as time and money allow. The office and gift shop at Clinton Station open only on operating days. Here is what you may ride behind or see in the yard.</p>
{ROSTER}
{ph("FApNyQF5TSyVpBmtMAyN",1200,631,"A teal New York Central bay window caboose lettered The Ernie Jeschke on a snowy track, with red cabooses behind it","New York Central #21692, the Ernie Jeschke Memorial Caboose.")}
<p>Speeders still matter here too. When one needed new lights, a new wheel and charging repairs, the auto shop students at Trenton High School took it on, one of several small restoration jobs they have done for the Society through a volunteer.</p></section>'''

DM=re.search(r'<div class="rtt-mp-dm">[\s\S]*?</ol></div>',OLD).group(0)
assert 'GMDH-3 #275' in DM
PHOTOS=re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">[\s\S]*?</section>(?=\s*<aside class="rtt-mp-unique)',OLD).group(0)
assert PHOTOS.count('<figure')>=10, PHOTOS.count('<figure')
ONLY=re.search(r'<aside class="rtt-mp-unique rtt-rv" aria-labelledby="only-here">[\s\S]*?</aside>',OLD).group(0)
VOL=OLD[OLD.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="volunteers">'):OLD.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="fall-2026">')]
FALL=OLD[OLD.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="fall-2026">'):OLD.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="events">')]
assert VOL.count('<section')==1 and FALL.count('<section')==1 and 'membership@' in VOL and 'Caboose 21692' in FALL
see=f'''<section class="rtt-mp-sec amx" id="see" aria-labelledby="smr-see-h"><h2 id="smr-see-h">The River Raisin Route, seen from the train</h2>
<p>A visit here is mostly the ride itself. Trains run between the old towns of Clinton and Tecumseh with the River Raisin beside and beneath the track, cross the water at Red Millpond, and pass farm fields where riders watch for wildlife. Rail fans come for the diesels; little kids come for the bridge.</p>
{DM}</section>'''

# ---------- rides ----------
def trip(n,unit,title,k,body,act):
    return f'<li class="amx-trip"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3><p class="amx-trip__k">{k}</p><p>{body}</p><div class="amx-trip__act">{act}</div></div></li>'
rides=f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="smr-rides-h"><h2 id="smr-rides-h">Four other ways onto the Clinton Branch</h2>
<p>The Society runs on set dates rather than a daily timetable, and each ride boards somewhere different. On December 8 no 2027 dates had been posted on FareHarbor for any of these, so the buttons below open each ride&rsquo;s listing, and the alert links let you hear when a season opens.</p>
<ol class="amx-list" role="list">
{trip(2,"hours","Fall Color Tours","October and early November weekends, from Tecumseh Station","Trains leave 101 East Chicago Boulevard in Tecumseh at 10:00 am, 1:00 pm and 3:30 pm on Saturdays and Sundays, roll about 45 minutes through the countryside and over Red Millpond to Clinton, stop 30 minutes for free apple cider from Kapnick Orchards, a look at the equipment and the gift shop, and ride back. There is no parking at the platform; use the streets or a public lot nearby. Every 2026 ticket sold out, and the railroad cannot promise how much color the trees will show on your date.",fh("items/398075/","Fall Color Tours on FareHarbor","fall")+alert("fall","Alert me for 2027 fall tickets"))}
{trip(3,"hours","Farmers Market Special and River Raisin Runner","Select summer Saturdays, from Clinton Station","The Farmers Market Special leaves 301 Bartlett Street at 10:00 am and the River Raisin Runner at 2:00 pm. Each rides about 45 minutes to downtown Tecumseh and gives you an hour and a half there, the morning train timed for the Market on Evans, before the 45-minute trip home. A split ticket goes down on the morning train and back on the afternoon one, with five and a half hours in town; it is open seating only, not the private cabooses. Seating is first come, first served, so an indoor seat is not guaranteed. Free parking at Clinton Station.",fh("items/564214/","Farmers Market Special on FareHarbor","summer")+fh("items/564199/","River Raisin Runner","summer","amx-link")+fh("items/566166/","Split ticket","summer","amx-link")+alert("summer","Alert me for summer dates"))}
{trip(1,"hour","Mill Pond Flyer at the Clinton Fall Festival","Festival weekend, from Church and Division Streets","Boards at 202-206 Division Street in Clinton during the festival: Saturday at 10:00 am, noon, 2:00 pm and 4:00 pm, Sunday at 10:00 am and noon. About 25 minutes out to the Red Millpond bridge, a 10-minute photo stop over the water, and 25 minutes back to the festival. Open seating, and not the same trip as a Fall Color Tour. Allow extra time to get through the festival crowds.",fh("items/398141/","Clinton Mill Pond Flyer on FareHarbor","flyer")+alert("flyer","Alert me for festival trains"))}
{trip(50,"minutes","Mill Pond Flyer at Tecumseh&rsquo;s Appleumpkin Festival","Festival weekend, from the Evans Street crossing","Boards at the railroad crossing at 213 North Evans Street, next to the Market on Evans: Saturday at 10:00 am, noon, 2:00 pm and 4:00 pm, Sunday at 10:00 am, noon and 2:00 pm. Twenty minutes to the Red Millpond bridge, ten minutes stopped over the water, twenty back. You can sit in the South Shore coach, the gondola or the bay window caboose, first come, first served.",fh("items/398146/","Appleumpkin Mill Pond Flyer on FareHarbor","flyer")+alert("flyer","Alert me for festival trains"))}
</ol>
<div class="amx-trip__act">{fh("","Every Southern Michigan Railroad ride on FareHarbor","all","amx-link")}{fh("items/451392/","Gift cards for a ride","gift","amx-link")}</div>
<p class="amx-note">Boarding points, times, durations and rules from each ride page on southernmichiganrailroad.com and the matching FareHarbor listings. Checked December 8, 2026.</p></section>'''

cars=f'''<section class="rtt-mp-sec amx" id="cars" aria-labelledby="smr-cars-h"><h2 id="smr-cars-h">Gondola, coach or caboose</h2>
<p>On most trains you choose a car when you book, then sit anywhere inside it, first come, first served; volunteers try to keep groups together. You may walk around inside your own car during the ride, and when the train is stopped at a station you can walk through the rest of it, though ask a crew member before peeking into a private caboose.</p>
<div class="amx-tbl smr-tbl"><table><caption class="rtt-sr">Which cars run on which Southern Michigan Railroad trains</caption><thead><tr><th scope="col">Train</th><th scope="col">Cars you can pick</th></tr></thead><tbody>
<tr><th scope="row">Santa Express</th><td>South Shore coach, NYC bay window caboose, or a private Conrail or DWP caboose</td></tr>
<tr><th scope="row">Fall Color Tours</th><td>All five: coach, open air gondola, NYC caboose, and both private cabooses</td></tr>
<tr><th scope="row">Summer Saturday trains</th><td>Open seating across the gondola and NYC caboose, or a private Conrail or DWP caboose</td></tr>
<tr><th scope="row">Clinton Fall Festival flyer</th><td>Gondola and all three cabooses, open seating</td></tr>
<tr><th scope="row">Appleumpkin flyer</th><td>Coach, gondola and NYC caboose, open seating</td></tr>
</tbody></table></div>
<ul class="amx-dos" role="list"><li><b>Cold days:</b> cars are warmed by a wood stove or propane heaters. Nothing has air conditioning, but the coach and cabooses have windows that open.</li><li><b>Open air means open air.</b> If the weather turns, gondola riders may not be able to move inside.</li><li><b>Cupola seats</b> in the Conrail caboose give the view kids talk about afterward, though the windows down below are small.</li></ul>
{ph("IAXNfBXOS0ScpcgosVwA",1200,631,"Inside a vintage commuter coach strung with garland and colored lights, rows of green seats on both sides of the aisle","South Shore #1, dressed for the Santa Express.")}</section>'''

fares='''<section class="rtt-mp-sec amx" id="fares" aria-labelledby="smr-fares-h"><h2 id="smr-fares-h">Fares by ride</h2>
<p>Most rides use the same four age bands: adults 16 to 64, seniors 65 and up, children 3 to 15, and toddlers 0 to 2, who ride free. The festival flyers price by a simpler split at age 13.</p>
<div class="amx-tbl smr-tbl"><table><caption class="rtt-sr">Southern Michigan Railroad Society 2026 fares</caption><thead><tr><th scope="col">Ride</th><th scope="col">Per person</th><th scope="col">Private caboose</th></tr></thead><tbody>
<tr><th scope="row">Santa Express</th><td>$20 adults; $15 seniors and children</td><td>Conrail, up to 8: $150; DWP, up to 10: $175</td></tr>
<tr><th scope="row">Fall Color Tours</th><td>$25 adults; $20 seniors and children</td><td>Conrail $200; DWP $250</td></tr>
<tr><th scope="row">Farmers Market Special, River Raisin Runner</th><td>$25 adults; $20 seniors and children</td><td>Conrail $200; DWP $250</td></tr>
<tr><th scope="row">Mill Pond Flyers</th><td>$20 ages 13 and up; $10 ages 0 to 12</td><td>Not sold separately</td></tr>
</tbody></table></div>
<ul class="amx-dos" role="list"><li><b>No refunds.</b> You get your money back only if the railroad cancels, for weather or anything else; the refund leaves the Society within 48 hours but can take up to 30 days to reach you.</li><li><b>Rescheduling</b> to another date or time is possible when there is room; call or email.</li><li><b>No-shows</b> pay the full fare.</li><li><b>Buy ahead.</b> Tickets are sold online and by phone through a volunteer ticket agent; a few may be sold at the station if any are left.</li></ul>
<p class="amx-note">Fares from each ride page; refund and ticket rules from the Society&rsquo;s Policies and FAQ pages. Checked December 8, 2026.</p></section>'''

year='''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="smr-year-h"><h2 id="smr-year-h">How the Clinton Branch year runs</h2>
<p>The office and gift shop keep operating-day hours, typically mid-May to mid-December. The rough shape of a season, from the 2026 rides:</p>
<ul class="amx-cal" role="list"><li><b>Summer Saturdays</b><span>Farmers Market Special in the morning, River Raisin Runner in the afternoon</span></li><li><b>Early fall</b><span>Mill Pond Flyer at the Clinton Fall Festival</span></li><li><b>Fall</b><span>Mill Pond Flyer at Tecumseh&rsquo;s Appleumpkin Festival</span></li><li><b>October and early November</b><span>Fall Color Tours from Tecumseh, sold out in 2026</span></li><li><b>Late November to mid December</b><span>Santa Express from Clinton United Methodist Church, sold out in 2026</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="smr-alert-h"><h3 id="smr-alert-h">Get a note when Clinton tickets go on sale</h3><p>Both of the Society&rsquo;s big seasons sold out in 2026, and it has not said when 2027 tickets open. Tick what you want to ride and we will send one short email when each goes on sale.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="santa" checked><span>Santa Express 2027</span></label><label><input type="checkbox" name="s" value="fall"><span>Fall Color Tours</span></label><label><input type="checkbox" name="s" value="summer"><span>Summer Saturday trains</span></label><label><input type="checkbox" name="s" value="flyer"><span>Mill Pond Flyer festival trains</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Notify me</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family train guide, not by the Southern Michigan Railroad Society. We only write about the trains you picked, and every note has a one-click way off the list.</p><p class="amx-alert__ok" hidden></p></form></section>'''

kids=f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="smr-kids-h"><h2 id="smr-kids-h">Matching a Clinton train to your child</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>Ages 0 to 2 ride free. The Santa Express is the gentlest outing on the calendar: two 15-minute rides with a stop in the middle. Bring a folding stroller only; it gets stowed, not pushed down the aisle.</span></li><li><b>Ages 3 to 6</b><span>Santa first, then the festival flyers, which are under an hour and pause on the Red Millpond bridge so everyone can look down at the water.</span></li><li><b>Ages 6 to 10</b><span>A Fall Color Tour, ideally in the open air gondola on a dry day, or a private caboose with a cupola to climb into.</span></li><li><b>Older kids and rail fans</b><span>The summer Saturday trains with time in downtown Tecumseh, the one-of-a-kind GMDH-3, and the timeline above, which explains why trains in Tecumseh were made to obey a traffic light.</span></li></ul>
<p>The Society does not post age guidance online, so call (517) 456-7677 with questions about very young riders. For the ride over, open the kids&rsquo; version of this page with the For kids button at the top: trading cards, a time machine, a quiz and a scavenger hunt. Kelsey&rsquo;s Southern Michigan Railroad Society coloring book prints free from the button near the top too.</p>
{ph("RDr3KhoeT8ynlE5pT3aS",1200,631,"A red caboose with a wreath on its rear platform in light snow, with families walking toward the train","Families heading back to the train after visiting Santa.")}</section>'''

def mp(q): return 'https://www.google.com/maps/search/?api=1&amp;query='+q
before=f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="smr-before-h"><h2 id="smr-before-h">Five boarding spots, and your ticket names one</h2>
<p>The Society has no traditional depot building, and trains leave from different places depending on the ride. The boarding point is printed on your ticket; arrive 20 minutes ahead, because trains leave on time and do not wait.</p>
<div class="amx-depots"><div><h3>Clinton Station (main campus)</h3><p>301 Bartlett Street, Clinton, MI 49236. Office, gift shop and the display track. Summer Saturday trains board here, with free parking on site.</p>{ext(mp("Southern%20Michigan%20Railroad%2C%20301%20Bartlett%20St%2C%20Clinton%2C%20MI%2049236"),"Directions to Clinton Station")}</div><div><h3>Clinton United Methodist Church</h3><p>10990 Tecumseh-Clinton Highway, Clinton, MI 49236. Santa Express boarding only; park at the back and right side of the lot.</p>{ext(mp("Clinton%20United%20Methodist%20Church%2C%2010990%20Tecumseh-Clinton%20Hwy%2C%20Clinton%2C%20MI%2049236"),"Directions to the church")}</div><div><h3>Tecumseh Station</h3><p>101 East Chicago Boulevard, Tecumseh, MI 49286. Fall Color Tours. No parking at the platform; use the streets or a public lot.</p>{ext(mp("101%20E%20Chicago%20Blvd%2C%20Tecumseh%2C%20MI%2049286"),"Directions to Tecumseh Station")}</div><div><h3>Festival platforms</h3><p>202-206 Division Street, Clinton, for the Clinton Fall Festival, and 213 North Evans Street, Tecumseh, beside the Market on Evans, for Appleumpkin.</p>{ext(mp("213%20N%20Evans%20St%2C%20Tecumseh%2C%20MI%2049286"),"Directions to Evans Street")}</div></div>
<ul class="amx-dos" role="list"><li><b>Check in with the conductor,</b> who starts boarding 15 minutes before departure. Save or print the QR code ahead of time.</li><li><b>Gravel and grass.</b> Many boarding spots are unpaved and reached over gravel paths or mowed lawn, and cars are entered by three or four steps. Collapsible wheelchairs, walkers and strollers can be stored aboard but not used inside the train.</li><li><b>Bring a picnic if you like.</b> Food and non-alcoholic drinks are allowed. Alcohol you bought in Tecumseh must stay sealed; no open containers.</li><li><b>No pets,</b> service animals excepted. <b>No smoking or vaping.</b></li><li><b>Restrooms</b> are at or near the platforms, never on the train.</li><li><b>Rain or shine.</b> Only severe weather cancels a train, and then you get a full refund.</li><li><b>Volunteers answer the phone, email and social media,</b> so allow a little time for a reply.</li></ul>
<h3 class="amx-h3">Make a day of it</h3>
<p>The Society points riders to the Village of Clinton, home of its headquarters, and to downtown Tecumseh, where the summer trains lay over, for lunch, shops and community events, and to the rest of Lenawee County for parks and wineries. The volunteers are happy to share their favorite spots, so ask during the ride.</p>
<p class="amx-note">From the Society&rsquo;s FAQ, Location, Policies and Local Area pages and each ride page, checked December 8, 2026. Phone (517) 456-7677, customerservice@southernmichiganrr.com; mail to PO Box A, Clinton, MI 49236-0001.</p></section>'''

support='''<section class="rtt-mp-sec amx" id="support" aria-labelledby="smr-support-h"><h2 id="smr-support-h">Keeping a 13-mile museum running</h2>
<p>The Southern Michigan Railroad Society, Inc. is a 501(c)(3) nonprofit run entirely by volunteers, from the train crew to whoever answers the phone. Ticket money, gift shop sales and donations go straight back into the equipment and the right-of-way. You can donate online through PayPal, mail a check payable to the Society to its PO box, or give cash or a check on an operating day. There is also a wish list of tools and supplies, a business sponsorship program, and gift cards for rides that make an easy present for a train fan.</p></section>'''

near=re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>',OLD).group(0)
assert 'rtt-mp-near' in near
near=near.replace('<h2 id="nearby">More rail history within an hour or so</h2>','<h2 id="nearby">More trains and rail museums near Clinton</h2>')
assert 'near Clinton' in near

share='<aside class="amx amx-share" aria-labelledby="smr-share-h" data-ke-skip><img src="'+FS+'NVtod3mPSb6thVwdOgBt" alt="" width="1200" height="675" loading="lazy" decoding="async"><div><h2 id="smr-share-h">Planning a Clinton ride with the grandparents?</h2><p>Send them this page so everyone knows which lot to park in, which car you booked and when the next tickets are expected.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'+''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms","email") else ""} href="#">{l}</a>' for k,l in [("sms","Text"),("whatsapp","WhatsApp"),("facebook","Facebook"),("pinterest","Pinterest"),("email","Email"),("x","X"),("threads","Threads"),("bluesky","Bluesky"),("reddit","Reddit")])+'</div></div></aside>'

MORE=OLD[OLD.find('<div class="rtt-route-more">'):OLD.find('<details class="rtt-post__box rtt-mu-src">')]
assert 'rtt-mp-claim' in MORE and 'amazon' not in MORE.lower() and 'coloring-pages' not in MORE

srcs=[(WP,"Southern Michigan Railroad Society official website"),(WP+"santa-express.html","Santa Express page"),(WP+"fall-color-tours.html","Fall Color Tours"),(WP+"summer-tours/farmers-market-special-river-raisin-runner.html","Farmers Market Special and River Raisin Runner"),(WP+"special-events/clinton-fall-festival-mill-pond-flyer.html","Mill Pond Flyer, Clinton Fall Festival"),(WP+"special-events/tecumseh-appleumpkin-festival-mill-pond-flyer.html","Mill Pond Flyer, Tecumseh Appleumpkin Festival"),(WP+"about-the-society.html","About the Society"),(WP+"trackage.html","Trackage: the history of the Clinton Branch"),(WP+"latest-projects.html","Latest restoration projects"),(WP+"faqs.html","Frequently asked questions"),(WP+"policies.html","Policies"),(WP+"location.html","Location"),(WP+"membership.html","Membership and volunteering"),(WP+"donate.html","Donate"),(FHB+"items/502470/calendar/"+FHQ,"Santa Express on FareHarbor"),(FHB+FHQ,"All rides on FareHarbor"),("https://www.facebook.com/SouthernMichiganRailroad","Southern Michigan Railroad Society on Facebook"),("https://www.instagram.com/southernmichiganrailroad/","Southern Michigan Railroad Society on Instagram")]
src='<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'+''.join(f'<li><a href="{h}" target="_blank" rel="noopener{" sponsored" if "fareharbor" in h else ""}"{" data-ke-skip data-no-rbo" if "fareharbor" in h else ""}>{t}{NT}</a></li>' for h,t in srcs)+'</ul><p>Rides, fares, policies, history and equipment come from the Society&rsquo;s own pages and FareHarbor listings; the 13.5-mile figure for the preserved line was first noted from Wikipedia. The Society reviewed this page on October 30, 2026, and we updated it on December 8, 2026.</p></details>'

FAQ=[
("Is there a Christmas train in Clinton, Michigan?","Yes. The Southern Michigan Railroad Society runs the Santa Express on late November and December weekends. It boards at Clinton United Methodist Church, 10990 Tecumseh-Clinton Highway, rides about 15 minutes to Santa's Caboose at Clinton Station for a 45-minute visit, and returns. In 2026 it runs through December 13 and is completely sold out."),
("Can I still get Southern Michigan Railroad Santa Express tickets for 2026?","No. The railroad says every 2026 Santa Express ticket is sold out and no seats, times or dates will be added, and on December 8 its FareHarbor calendar showed no open departures. It has not announced when 2027 tickets go on sale, so follow its Facebook or Instagram or sign up for a ticket alert on this page."),
("What happens on the Santa Express?","After a short ride from the church, everyone steps off at Clinton Station. Children share their Christmas wishes with Santa inside his caboose, every child gets a gift from Santa, and every passenger gets free hot cocoa from the elves in the gift shop. The whole trip takes about 1 hour and 15 minutes."),
("How much is the Santa Express?","In 2026 adults 16 to 64 paid $20, seniors 65 and up and children 3 to 15 paid $15, and toddlers up to 2 rode free. A private Conrail caboose for up to 8 was $150 and a private Duluth, Winnipeg and Pacific caboose for up to 10 was $175."),
("Is the Santa Express train heated?","Partly. The cars have small propane heaters but no central heating, and you wait outside on the platform, including in line for Santa's Caboose. Trains run rain, snow or shine, so dress for a Michigan December."),
("Is there a Christmas train in Tecumseh?","The Society's Christmas train, the Santa Express, boards in Clinton, about 4.5 miles up the line from Tecumseh, not in downtown Tecumseh. Tecumseh is the boarding town for the Fall Color Tours and the Appleumpkin Festival Mill Pond Flyer."),
("What is the Southern Michigan Railroad Society?","A nonprofit, all-volunteer museum railroad in Clinton, Michigan. It owns what remains of the Clinton Branch, descended from the Palmyra and Jacksonburgh, the first branch railroad in Michigan, and runs excursions between Clinton and Tecumseh while collecting and restoring historic rail equipment and teaching visitors railway history."),
("Is the Southern Michigan Railroad the same as the Michigan Southern Railroad?","No, but they share a line. The Michigan Southern Railroad was the 1800s company that ran this branch for the State of Michigan from 1844, bought it in 1849 and finished it to Jackson in 1856. The Southern Michigan Railroad Society is the volunteer group that bought the surviving piece from Conrail in 1985."),
("Where do Southern Michigan Railroad trains depart?","It depends on the ride, and your ticket names the spot. Summer Saturday trains leave Clinton Station at 301 Bartlett Street; Fall Color Tours leave Tecumseh Station at 101 East Chicago Boulevard; the Santa Express boards at Clinton United Methodist Church; and the Mill Pond Flyers board at Division Street in Clinton or Evans Street in Tecumseh during the festivals."),
("Is there a train station in Clinton, Michigan?","There is no traditional depot building. The Society's main campus, which it calls Clinton Station, is at 301 Bartlett Street, the former Pallox, Inc. property at the south end of Clinton, with the office, gift shop and display track. Santa visits happen there."),
("What are the Southern Michigan Railroad Fall Color Tours?","Two-hour round trips from Tecumseh Station on October and early November weekends, departing at 10:00 am, 1:00 pm and 3:30 pm. You ride about 45 minutes each way over Red Millpond, with a 30-minute stop at Clinton Station for free Kapnick Orchards apple cider. Fares are $25 for adults and $20 for seniors and children, and every 2026 ticket sold out."),
("What is the Mill Pond Flyer?","The Society's festival train. During the Clinton Fall Festival it boards at Division Street in Clinton, and during Tecumseh's Appleumpkin Festival at the Evans Street crossing. Each trip runs about an hour or less with a 10-minute stop on the Red Millpond bridge. Tickets are $20 for ages 13 and up and $10 for ages 12 and under."),
("Are there summer train rides in Tecumseh?","Yes. On select summer Saturdays the Farmers Market Special leaves Clinton Station at 10:00 am and the River Raisin Runner at 2:00 pm, each riding about 45 minutes to downtown Tecumseh for a 90-minute layover. A split ticket gives you five and a half hours in town. Fares are $25 for adults and $20 for seniors and children."),
("How did the Southern Michigan Railroad Society start?","Conrail ran its last train on the Clinton Branch on March 11, 1982. On August 10 that year, high school students from Tecumseh formed the Southern Michigan Railroad Society to save the line, bought 13 miles of it from Conrail in 1985, and ran their first public excursions that year aboard speeders, small motor cars coupled into trains."),
("How long is the Southern Michigan Railroad track?","The Society bought 13 miles of the Clinton Branch, and about 11 miles between Clinton and Raisin Center are used for excursions. Wikipedia gives the preserved total as 13.5 miles, which matches Clinton's milepost. The track has had no link to other railroads since 1982, so every piece of equipment arrived by road."),
("What locomotives does the Southern Michigan Railroad have?","GMDH-3 #275, built in 1960 and the only one of its type; GE 44-ton #3, the last GE 44-tonner built, delivered in 1956 to the Dansville and Mount Morris Railroad; GE 44-ton #75 from 1943, formerly of the Western Maryland; and a 1938 Plymouth from Hayes Albion Corp. on the Clinton display track since August 2024."),
("What is the South Shore car at the Southern Michigan Railroad?","Chicago, South Shore and South Bend commuter car #1, built in 1926, which turned 100 in August 2026. That fall volunteers finished the first phase of a partial interior restoration, redoing wood wall panels, luggage racks and window jambs and replacing the carpet runner and three window shades."),
("Is the Southern Michigan Railroad wheelchair accessible?","Not fully. The historic cars do not meet ADA standards and are entered by three or four steps, and many boarding spots are on gravel or grass. Volunteers help riders up the steps to a seat near the door, and collapsible wheelchairs, walkers and strollers can be stored aboard."),
("Can I bring food or my dog on the train?","Food and non-alcoholic drinks are welcome, and there are trash cans throughout the train. Pets should stay home, though service animals are always welcome. Smoking, vaping and open alcohol are not allowed."),
("Does the Southern Michigan Railroad have a gift shop?","Yes, in the office at Clinton Station, open only on operating days, typically mid-May to mid-December. Select items are also sold from tents at the Appleumpkin Festival and the Clinton Fall Festival, and ride gift cards can be bought online any time."),
("Can I volunteer with the Southern Michigan Railroad Society?","Yes, through membership. No experience is needed: volunteers learn on the job under a qualified volunteer, crewing trains, staffing the gift shop, maintaining track and buildings and restoring equipment. Regular members are 18 and up and Junior members 16 and 17; email membership@southernmichiganrr.com."),
("How do I contact the Southern Michigan Railroad Society?","Call (517) 456-7677, email customerservice@southernmichiganrr.com, use the contact form on its website, or message its Facebook or Instagram. Volunteers answer every channel, so replies can take a little time. The mailing address is PO Box A, Clinton, MI 49236-0001."),
("What train museums are near Clinton, Michigan?","Dearborn's Greenfield Village Railroad and the Henry Ford Museum's railroad collection are each about 41 miles away. The Toledo, Lake Erie and Western Railway and Museum in Ohio is about 46 miles, the Detroit Historical Museum about 50, and the Little River Railroad in Coldwater about 54."),
]
esc=lambda s: s.replace('&','&amp;').replace("'","&#x27;")
faq=f'<h2 id="faq">Southern Michigan Railroad Society: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">'+''.join(f'<details id="faq-{i+1}"><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for i,(q,a) in enumerate(FAQ))+'</div>'
ki=OLD.find('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')
KIDCTA=re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>',OLD[ki:]).group(0)
toc='<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'+''.join(f'<li><a href="#{a}">{b}</a></li>' for a,b in [("christmas","Santa Express 2026"),("story","Since 1836"),("see","The River Raisin Route"),("roster","The roster"),("photos","Photos"),("only-here","Only here"),("rides","Four other rides"),("cars","Pick your car"),("fares","Fares"),("year","The year"),("volunteers","Volunteer"),("kids","Which ride for which kid"),("before","Before you go"),("nearby","Nearby"),("faq","FAQ")])+'</ol></nav>'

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
def place(name,street,town,zipc): return {"@type":"Place","name":name,"address":{"@type":"PostalAddress","streetAddress":street,"addressLocality":town,"addressRegion":"MI","postalCode":zipc,"addressCountry":"US"}}
CHURCH=place("Clinton United Methodist Church (Santa Express boarding)","10990 Tecumseh-Clinton Hwy","Clinton","49236")
CLS=place("Southern Michigan Railroad Society Clinton Station","301 Bartlett St","Clinton","49236")
TEC=place("Southern Michigan Railroad Society Tecumseh Station","101 E Chicago Blvd","Tecumseh","49286")
def off(name,price,url,avail):
    return {"@type":"Offer","name":name,"price":price,"priceCurrency":"USD","availability":avail,"url":url}
FU=lambda p: FHB+"items/"+p
SO="https://schema.org/SoldOut"; PO="https://schema.org/PreOrder"
trips=[
 {"@type":"TouristTrip","@id":U+"#trip-santa-express","name":"Santa Express, Southern Michigan Railroad Society","description":"About 1 hour 15 minutes: a 15-minute train ride from Clinton United Methodist Church to Clinton Station, a 45-minute stop to visit Santa in his caboose with a gift for every child and free hot cocoa, and the ride back. Saturdays and Sundays November 28 to December 13, 2026; all 2026 tickets sold out.","touristType":["Families","Children"],"itinerary":{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":1,"item":CHURCH},{"@type":"ListItem","position":2,"item":CLS},{"@type":"ListItem","position":3,"item":CHURCH}]},"provider":{"@id":U+"#operator"},"offers":[off("Adult 16 to 64","20.00",FU("502470/calendar/"),SO),off("Senior 65+","15.00",FU("502470/calendar/"),SO),off("Child 3 to 15","15.00",FU("502470/calendar/"),SO),off("Private Conrail caboose, up to 8","150.00",FU("502468/calendar/"),SO),off("Private DWP caboose, up to 10","175.00",FU("587053/calendar/"),SO)]},
 {"@type":"TouristTrip","@id":U+"#trip-fall-color-tours","name":"Fall Color Tours","description":"Two-hour round trip from Tecumseh Station to Clinton Station and back over Red Millpond on October and early November weekends, with a 30-minute stop for free apple cider.","touristType":["Families","Leaf peepers"],"itinerary":TEC,"provider":{"@id":U+"#operator"},"offers":[off("Adult 16 to 64","25.00",FU("398075/"),PO),off("Senior or child 3 to 15","20.00",FU("398075/"),PO),off("Private Conrail caboose, up to 8","200.00",FU("398108/"),PO),off("Private DWP caboose, up to 10","250.00",FU("583170/"),PO)]},
 {"@type":"TouristTrip","@id":U+"#trip-farmers-market-special","name":"Farmers Market Special and River Raisin Runner","description":"Select summer Saturdays from Clinton Station to downtown Tecumseh: about 45 minutes each way with a 90-minute layover, or a split ticket with five and a half hours in town.","touristType":["Families"],"itinerary":CLS,"provider":{"@id":U+"#operator"},"offers":[off("Adult 16 to 64","25.00",FU("564214/"),PO),off("Senior or child 3 to 15","20.00",FU("564214/"),PO),off("Private Conrail caboose, up to 8","200.00",FU("564220/"),PO),off("Private DWP caboose, up to 10","250.00",FU("723617/"),PO)]},
 {"@type":"TouristTrip","@id":U+"#trip-mill-pond-flyer","name":"Mill Pond Flyer festival trains","description":"Trips of under an hour from the Clinton Fall Festival and Tecumseh's Appleumpkin Festival to the Red Millpond bridge, with a 10-minute stop over the water.","touristType":["Families"],"provider":{"@id":U+"#operator"},"offers":[off("Ages 13 and up","20.00",FU("398141/"),PO),off("Ages 0 to 12","10.00",FU("398141/"),PO)]},
]
hit=set()
for n in ld['@graph']:
    t=n.get('@type'); ts=t if isinstance(t,list) else [t]
    if 'Museum' in ts:
        hit.add('museum')
        n['telephone']="+1-517-456-7677"; n['email']="customerservice@southernmichiganrr.com"; n['priceRange']="$10 to $25 per seat"; n['currenciesAccepted']="USD"
        n['isAccessibleForFree']=False
        n['additionalProperty']=[{"@type":"PropertyValue","name":"Santa Express 2026 fares","value":"Adults 16 to 64 $20; seniors 65+ and children 3 to 15 $15; ages 0 to 2 free; private Conrail caboose up to 8 $150; private DWP caboose up to 10 $175 (sold out)"},{"@type":"PropertyValue","name":"Fall Color Tours and summer Saturday train fares","value":"Adults $25; seniors and children 3 to 15 $20; ages 0 to 2 free; private cabooses $200 and $250"},{"@type":"PropertyValue","name":"Mill Pond Flyer fares","value":"Ages 13+ $20; ages 0 to 12 $10"},{"@type":"PropertyValue","name":"Boarding points","value":"Clinton Station, 301 Bartlett St, Clinton; Tecumseh Station, 101 E Chicago Blvd, Tecumseh; Clinton United Methodist Church, 10990 Tecumseh-Clinton Hwy (Santa Express)"},{"@type":"PropertyValue","name":"Operating days","value":"Office and gift shop open on operating days only, typically mid-May to mid-December"}]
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
JS=open(W+'smr.js').read()
P='.rtt-post.rtt-post.amx-page '
XCSS=('<style id="smr-css">'+P+'.smr-xgrid{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,6fr);gap:22px;align-items:start;margin:18px 0}'+P+'.smr-xgrid .amx-ph{margin:0}'+P+'.smr-xgrid img{aspect-ratio:4/3;object-fit:cover;width:100%;height:auto}'
 +P+'.smr-days{list-style:none;margin:10px 0 14px;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}'+P+'.smr-days>li{margin:0!important;padding:9px 12px!important;border-radius:10px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 10px;background:#f8f4ee;border:1px solid #e6dcc8}'
 +P+'.smr-days>li::before{content:none!important}'+P+'.smr-days b{font-size:15px;color:#231c19}'+P+'.smr-days span{font-size:13.5px;color:#5b5048}'
 +P+'.smr-days>li.smr-d--past{background:transparent;border-style:dashed;opacity:.7}'+P+'.smr-days>li.smr-d--past b{text-decoration:line-through;font-weight:600}'
 +P+'.smr-days>li.smr-d--full{background:#231c19;border-color:#231c19}'+P+'.smr-days>li.smr-d--full b{color:#f3d38a}'+P+'.smr-days>li.smr-d--full span{color:#f8f4ee;font-weight:700;text-transform:uppercase;letter-spacing:.04em;font-size:12px}'
 +P+'.smr-near{list-style:none;margin:10px 0 14px;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}'+P+'.smr-near>li{margin:0!important;padding:10px 14px!important;border-left:4px solid #8c1005;background:#f8f4ee;border-radius:8px;display:flex;flex-direction:column}'+P+'.smr-near>li::before{content:none!important}'+P+'.smr-near span{font-size:13.5px;color:#5b5048}'
 +P+'.smr-tl{list-style:none;margin:14px 0 18px;padding:0 0 0 18px;border-left:3px solid #b8862a}'+P+'.smr-tl>li{margin:0 0 12px!important;padding:0 0 0 14px!important;position:relative;display:flex;flex-direction:column}'+P+'.smr-tl>li::before{content:""!important;position:absolute;left:-26px;top:6px;width:13px;height:13px;border-radius:50%;background:#8c1005;border:2px solid #f8f4ee}'
 +P+'.smr-tl b{font-family:Archivo,system-ui,sans-serif;font-stretch:75%;font-weight:800;font-size:19px;color:#8c1005;letter-spacing:.02em}'+P+'.smr-tl span{font-size:15.5px;line-height:1.55}'
 +P+'.smr-tbl table{table-layout:fixed;width:100%;min-width:0!important}'+P+'.smr-tbl td,'+P+'.smr-tbl th{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:break-word;vertical-align:top}'+P+'.smr-tbl td:last-child{font-size:13.5px}'
 +P+'.amx-depots{grid-template-columns:repeat(2,minmax(0,1fr))}'
 +'@media(max-width:640px){'+P+'.smr-xgrid,'+P+'.smr-near,'+P+'.amx-depots{grid-template-columns:1fr}'+P+'.smr-tbl th[scope=row]{width:34%}}</style>')
font='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
body=(toc+KIDCTA+'\n'+xmas+story+see+roster+PHOTOS+ONLY+rides+FALL+cars+fares+year+VOL+support+kids+before+near+share+MORE+src+faq)
vis=re.sub(r'<(script|style)\b[\s\S]*?</\1>','',body)
words=len(H.unescape(re.sub(r'<[^>]+>',' ',vis)).split())
mins=max(1,round(words/230))
rep('Clinton, Michigan &middot; Updated October 19, 2026 &middot; 17 min read',f'Clinton, Michigan &middot; Updated December 8, 2026 &middot; {mins} min read')
NEW=(top+'<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult amx-page">\n'+body
     +'\n<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-michigan"><span aria-hidden="true">&larr;</span> All train museums in Michigan</a></nav>\n</div>\n'+LD+XL+font+CSS+XCSS+'<script>'+JS+'</script>')
open(W+'body.html','w').write(NEW)
print('words',words,'mins',mins,'bytes',len(NEW))
mine=H.unescape(re.sub(r'<[^>]+>',' ',xmas+story+see+roster+rides+cars+fares+year+support+kids+before+share+src+faq+top[k0:k0+len(seg2)]))
print('bad mine',[w for w in ['—','–','!','magical','Magical',' - '] if w in mine])
pre=NEW.split('<script type="application/ld+json">')[0]
print('banned', [k for k in ['rtt-s1','rtt-mp-rally','amazon.com','barnesandnoble','I ride a train in my book','Bring Rally','/coloring-pages','look-inside','Rally_Takes_The_Train'] if k in pre])
print('fh links',NEW.count('fareharbor.com/embeds'), 'untagged', len(re.findall(r'href="https://fareharbor[^"]*"',NEW))-len(re.findall(r'href="https://fareharbor[^"]*asn=fhdn[^"]*"',NEW)))
