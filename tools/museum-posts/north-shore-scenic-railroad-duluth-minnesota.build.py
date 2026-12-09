import json, re, html as H
SLUG='north-shore-scenic-railroad-duluth-minnesota'
W=f'/home/claude/museum-work/{SLUG}/'; AM=W+'am/'
U='https://www.rallytakesthetrain.com/museums/'+SLUG
SR='<span class="rtt-sr"> (opens in a new tab)</span>'
FHQ='asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
def fh(pk): return f'https://fareharbor.com/embeds/book/northshorescenicrailroad/items/{pk}/?{FHQ}'
def fhb(pk,label,k,cls="amx-btn"): return f'<a class="{cls}" href="{fh(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
def ext(href,label,cls="amx-link"): return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{SR}</a>'
al=lambda k,label,cls="amx-btn": f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
FS='https://cdn.filestackcontent.com/resize=width:1200/'
def ph(src,w,h,alt,cap,credit="North Shore Scenic Railroad"):
    return f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>'

OLD=open(W+'orig.html').read()
iFlip=OLD.find('<div class="rtt-mp-adult"><!-- /rtt-post: flip book')
iMain=OLD.find('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')
assert 0<iFlip<iMain
head=OLD[:iFlip]
assert 'id="verified"' in head and 'id="coloringbooks"' in head and 'rtt-mu-pass' in head and 'id="rtt-kids"' in head
# kids chapter: keep the railroad's own coloring book, drop the book plug
a=head.find('<div class="kz-rally">'); b=head.find('<details class="kz-src">',a); frag=head[a:b]
new=frag.replace('<h2 data-say>I ride a train in my book, too!</h2>','<h2 data-say>Color the North Shore trains at home</h2>')
new=re.sub(r'<p data-say>.*?</p>','<p data-say>At the North Shore Scenic Railroad you climb about four steps into your car while a car attendant waits at the door to help. Kelsey drew a coloring book just for this railroad, with its trains and the big lake, so you can keep exploring at home.</p>',new,count=1,flags=re.S)
new=re.sub(r'<a class="kz-btn kz-btn--ghost" href="https://www\.amazon\.com[^"]*"[^>]*>Get the book</a>','',new)
assert 'amazon' not in new and new!=frag and 'Download my coloring book' in new
head=head[:a]+new+head[b:]
for x,y in [
 ('<dd>Ticket office daily, 10 am to 5 pm; excursions generally Fridays to Sundays in summer and fall</dd>','<dd>Ticket office and museum open daily at 10 am; they close at 5 pm Monday to Thursday, and during the Christmas City Express season at 4 pm Fridays and 3 pm Saturdays and Sundays. Excursions run May to mid-October, then holiday trains</dd>'),
 ('Hours and prices as the railroad posts them, checked October 19, 2026. Confirm before you go.','Hours and prices as the railroad and museum post them, checked December 8, 2026. Confirm before you go.'),
]:
    assert head.count(x)==1,x; head=head.replace(x,y)
head=re.sub(r'Updated [A-Z][a-z]+ \d+, 2026 &middot; \d+ min read','Updated December 8, 2026 &middot; 16 min read',head,count=1)

def sec(label):
    i=OLD.rfind('<section',0,OLD.find(f'aria-labelledby="{label}"'))
    d=0
    for m in re.finditer(r'<section\b|</section>',OLD[i:]):
        d+=1 if m.group(0)=='<section' else -1
        if d==0: return OLD[i:i+m.end()]
kidcta=re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>',OLD[iMain:]).group(0)
vid=sec('video'); morevid=sec('more-videos'); gallery=sec('photos'); pumpkin=sec('pumpkin-2026'); support=sec('support'); near=sec('nearby')
assert 'youtube' in vid and morevid.count('iframe')>=2 and gallery.count('<figure')>=19 and 'rtt-mp-near' in near
assert 'coloring' not in (vid+morevid+gallery+pumpkin+support+near).lower()
g1=OLD.find('<aside class="rtt-mp-unique'); g2=OLD.find('</aside>',g1)+8; onlyhere=OLD[g1:g2]
gallery=gallery.replace('Photos from the North Shore Scenic Railroad</h2>','The Lakefront Line in pictures</h2>',1)

TOCL=[("xmas","Story time at the Depot, then out to the lake"),("story","Blueberry pie, iron ore and a Fisherman&rsquo;s Special"),("depot","Under the Depot roof"),("watch","Watch the line"),("photos","The Lakefront Line in pictures"),("rides","Summer and fall from the Depot platform"),("fares","Fares by car"),("year","The Depot calendar"),("kids","Which Duluth train for which child"),("before","Before you pull into the parking ramp"),("support","Volunteers and donors"),("nearby","Nearby train stops"),("faq","Questions Duluth families ask")]
toc='<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'+''.join(f'<li><a href="#{a}">{b}</a></li>' for a,b in TOCL)+'</ol></nav>'

# ---------- 1. Christmas ----------
cal={}
for pk,cls in ((605825,'coach'),(602674,'dome')):
    d=json.load(open(f'/tmp/cal_{pk}.json'))
    def walk(x):
        if isinstance(x,dict):
            if 'start_at' in x and 'pk' in x: yield x
            for v in x.values(): yield from walk(v)
        elif isinstance(x,list):
            for v in x: yield from walk(v)
    for s in walk(d):
        k=s['start_at'][:16]; cal.setdefault(k,{})[cls]='wait' if s.get('is_waitlist') or not s.get('is_bookable') else 'open'
DAY={'2026-12-11':('Friday, December 11','Solid Gold &amp; Maroon Melodics'),'2026-12-12':('Saturday, December 12','All About Music'),'2026-12-13':('Sunday, December 13','CSS Jazz Band'),
 '2026-12-18':('Friday, December 18','UMD Music Assoc.'),'2026-12-19':('Saturday, December 19','Accordions Four'),'2026-12-20':('Sunday, December 20','Strikepoint')}
def t12(hm):
    h,m=map(int,hm.split(':')); return f'{h-12 if h>12 else h}:{m:02d}'
rows=[]; nopen=0
for day,(lab,band) in DAY.items():
    bits=[]
    for k in sorted(x for x in cal if x.startswith(day)):
        c=cal[k].get('coach','wait'); d=cal[k].get('dome','wait')
        st='coach or dome open' if c==d=='open' else 'coach only' if c=='open' else 'dome only' if d=='open' else 'waitlist'
        if st!='waitlist': nopen+=1
        bits.append(f'{t12(k[11:])} {st}')
    rows.append(f'<li><b>{lab}</b><span>{"; ".join(bits)}. Music: {band.rstrip('.')}.</span></li>')
board='<ul class="amx-cal nsr-board" role="list">'+''.join(rows)+'</ul>'
cce_tbl='''<div class="amx-tbl"><table><caption class="rtt-sr">Christmas City Express ticket prices, 2026</caption><thead><tr><th scope="col">Seat</th><th scope="col">Adult</th><th scope="col">Child 3 to 13</th><th scope="col">Age 2 and under</th><th scope="col">What you get</th></tr></thead><tbody>
<tr><th scope="row">Coach</th><td>$42</td><td>$38</td><td>Free</td><td>Open seating in a historic coach on the main level. Prices start here; Saturdays add $5 a ticket.</td></tr>
<tr><th scope="row">SkyView Domecar</th><td>$52</td><td>$52</td><td>$52</td><td>Booth seats upstairs under the 85-foot glass dome. Every rider, babies too, needs a ticket. Saturdays add $5.</td></tr>
</tbody></table></div>'''
xmas=f'''<section class="rtt-mp-sec amx amx-trips" id="xmas" aria-labelledby="nsr-xmas-h"><h2 id="nsr-xmas-h">Story time at the Depot, then out to the lake</h2>
<p>December in Duluth belongs to the Christmas City Express. It does not start on a platform. It starts indoors, among the big engines of the Lake Superior Railroad Museum, where families sit for a reading of the railroad&rsquo;s new Christmas City Express storybook, carolers sing, and a guest in a red suit drops in. Then everyone walks out to the train for a 30-minute run toward the Lake Superior shore with holiday music, singalongs, a little narration and strings of lights, while the crew hands out hot chocolate and cookies.</p>
<p>The railroad says it built the evening around short attention spans, which is why it is such a good fit for children under 10. From arrival to the last cookie it takes about 90 minutes. Bring a letter for Santa: he is part of the show, and if the letter carries your return address, a reply comes in the mail after the holidays.</p>
{ph(FS+"eFVG7U1TQhqzpAD2o3Uv",1200,774,"A crowd of families seated among the locomotives inside the Lake Superior Railroad Museum, watching a storyteller in front of a big screen lit in pink and blue","The storybook show inside the museum, before the train ride.")}
<h3 class="amx-h3">Six show nights left</h3>
<p>The 2026 run started November 27 and ends December 20, Friday to Sunday. Shows begin at 4:15, 5:15, 6:15 and 7:15 pm on Fridays, at 3:15 to 7:15 pm on the hour and a quarter on Saturdays, and at 3:15 to 6:15 pm on Sundays. Here is what the railroad&rsquo;s FareHarbor calendar showed for each show when we read it on December 8, 2026. &ldquo;Waitlist&rdquo; means both seat types were full; seats move fast in the last two weeks, so treat this as a snapshot.</p>
{board}
<p class="amx-note">Local performers play before and after each show; the band list is the railroad&rsquo;s 2026 schedule and can change without notice. If a show still has room on the day, the ticket office sells what is left starting at 3 pm.</p>
<div class="amx-trip__act">{fhb(605825,"Book coach seats","cce-coach","amx-btn amx-btn--go")}{fhb(602674,"Book SkyView Domecar seats","cce-dome")}<a class="amx-btn" href="/christmas-train-rides/minnesota/christmas-city-express-duluth">Our Christmas City Express page</a></div>
<h3 class="amx-h3">Bench seat or glass dome</h3>
{cce_tbl}
<ul class="amx-dos" role="list"><li><b>The museum is part of the ticket, but only after the show.</b> You get about 20 minutes to look around once the train is back. The museum closes early on show days (4 pm Fridays, 3 pm Saturdays and Sundays), so for a longer look come earlier that day or the next morning and pay half price with your train ticket.</li><li><b>No restrooms on the train.</b> The railroad does not open restrooms on its short winter holiday trips, so use the Depot first.</li><li><b>Steps, not a ramp.</b> The storybook show is wheelchair accessible; the historic train is not, and boarding takes about four steps. Allow extra walking time from the parking ramps.</li><li><b>No Bentleyville stop this year.</b> The Bentleyville Shuttle Train is not running in 2026. The Christmas City Express rolls past the light display without stopping, and it is a walkable distance from the Depot before or after your show.</li></ul>
{ph(FS+"yH1gWcQ3TSyqvNz56Slg",1200,676,"Families with cups of hot chocolate at tables inside a historic coach hung with garland and lights","Hot chocolate and cookies aboard the Christmas City Express.")}
<h3 class="amx-h3">Two trips to Knife River already ran</h3>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>4</b><span>hours</span></div><div class="amx-trip__b"><h3>Christmas Tree Train</h3><p class="amx-trip__k">Ran Saturday, November 28, 2026, 9:00 am to about 1:00 pm</p><p>New this year. The train ran up the shore to Knife River, where families chose a fresh-cut tree from Northern Connections or a wreath, listened to live music in the newly restored Knife River Depot and bought soup and sandwiches from the Larsmont Trading Post while the trees were baled and loaded onto a flatcar. Back at the Depot, you drove up beside the train, showed your luggage-tag ticket, and helpers tied the tree to your roof.</p><p class="amx-trip__fare">2026: coach $40 adults, $30 kids, plus processing fees; domecar $15 more; trees and wreaths priced separately.</p><div class="amx-trip__act">{al("tree-2027","Alert me for 2027")}<a class="amx-btn" href="/christmas-train-rides/minnesota/christmas-tree-train-duluth">Our Christmas Tree Train page</a></div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>6</b><span>hours</span></div><div class="amx-trip__b"><h3>Julebyen Express</h3><p class="amx-trip__k">Ran December 5 and 6, 2026: out at 9:00 am, Knife River 10:30 am to 1:30 pm, home about 3:00 pm</p><p>A ride to a Scandinavian Julebyen Christmas festival in Knife River with food, music, dancing and artisan gifts in painted outdoor huts, plus the Knife River Heritage and Cultural Center: the restored 1900s depot, the 35-foot fish tug Crusader II and the Viking ship Leif Erikson, once a Duluth icon, under restoration in its new shelter. During the layover the same train ran short Troll Train trips to Troll Canyon at 11 am and noon, $15 extra. No wheelchair access to the train or the festival, and no strollers aboard; baby carriers are fine.</p><p class="amx-trip__fare">2026: Saturday coach $25 adults and $20 kids 3 to 13, dome $35 and $25 ($15 for babies); Sunday $5 less per ticket.</p><div class="amx-trip__act">{al("jul-2027","Alert me for 2027")}<a class="amx-btn" href="/christmas-train-rides/minnesota/julebyen-express-duluth">Our Julebyen Express page</a></div></div></li>
</ol>
<p>Want more December trains within a drive of Duluth? See <a href="/blog/christmas-train-ride-minnesota">our guide to Christmas train rides in Minnesota</a>.</p>
</section>'''

# ---------- 2. History ----------
story=f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="nsr-story-h"><h2 id="nsr-story-h">Blueberry pie, iron ore and a Fisherman&rsquo;s Special</h2>
<p>The track under these excursion trains was laid in 1886 as the Lake Division of the Duluth &amp; Iron Range Railway. Until then the D&amp;IR was isolated from the rest of the country&rsquo;s railroads. The new line reached Duluth and met a one-mile extension of the St. Paul &amp; Duluth Railway at Fifth Avenue East, which gave the D&amp;IR a way downtown and a connection to every other railroad at the Head of the Lakes.</p>
<p>That link changed northern Minnesota. Supplies, materials and workers could now go all the way by rail to the young towns of the Vermilion Range, and the line helped open the Mesabi Range too. Before it, prospectors bound for the Mesabi went by canoe up the St. Louis and Embarrass rivers or on foot and horseback along the Vermilion Trail. From 1886 until the Duluth, Missabe &amp; Northern was finished in 1892, everything heading to the boom town of Mesabi rode the D&amp;IR and its Lake Division, then switched to horse and wagon for a rough trip over the Mesabi Trail.</p>
<p>Over time the Lake Division came to be called the Lakefront Line. A general freight called the Ely Local ran from Endion Yard to Two Harbors and the Vermilion Range, dropping cars at Two Harbors for the Virginia Local to carry to the Mesabi towns. In the logging years thousands of trains brought pine logs to Duluth&rsquo;s sawmills, many of them handed over at Knife River by the Duluth &amp; Northern Minnesota. Pulpwood kept moving on the line until the late 1970s, when trucks took the business.</p>
<h3 class="amx-h3">Fifteen trains a day to Lester Park</h3>
<p>Passengers rode the line from the start. In 1887 the D&amp;IR and the St. Paul &amp; Duluth began running fifteen daily trains between downtown and Lester Park, a commuter service that ended in 1892 when the Duluth Street Railway offered an easier ride. Two daily mainline trains ran to the Iron Range towns, each with a parlor-cafe car remembered for its food, above all its Minnesota blueberry pie, and in summer wealthy families from Chicago and other Midwest cities rode them to their cottages on Lake Vermilion. On summer Sundays the Fisherman&rsquo;s Special left Duluth for Two Harbors in the morning, dropping anglers at trout streams along the shore and picking them up again in the late afternoon. In 1953 a self-propelled Budd diesel car replaced the steam passenger trains, and in 1961 passenger service ended.</p>
<h3 class="amx-h3">Saved by a rail authority, 1989</h3>
<p>In the early 1980s business fell off, and the Duluth, Missabe &amp; Iron Range, successor to the D&amp;IR, asked the Interstate Commerce Commission for permission to abandon the Lakefront Line. Members of the Lake Superior Railroad Museum saw a scenic line that could teach history in motion. They lobbied for a new St. Louis &amp; Lake Counties Regional Railroad Authority, which bought the line with a large grant from the State of Minnesota. On June 8, 1989, at a gala in the museum, Governor Rudy Perpich dedicated it under a new name: the North Shore Scenic Railroad.</p>
<h3 class="amx-h3">Shank, the Goldfines, then the museum</h3>
<p>Excursions began in 1990. Donald Shank, a former general manager and vice president of the Duluth, Missabe &amp; Iron Range, started the railroad with county and private money and ran it for one season. A local family, the Goldfines, took it over in 1991 and ran it for five seasons as a business with equipment they bought. In 1996 the Lake Superior Railroad Museum took over, and it still runs the railroad today as its wholly owned subsidiary, with a strong corps of volunteers and historic equipment from its own collection. Trains have run every season since 1990, the rail authority looks after the track, and the line now carries more than 50,000 passengers a year, with some limited freight in winter. The narration on each trip still tells the story of Duluth, its harbor and the railroads that built the north.</p>
<figure class="amx-prof" id="line" aria-labelledby="nsr-line-c"><svg viewBox="0 0 480 296" role="img" aria-labelledby="nsr-line-t nsr-line-d"><title id="nsr-line-t">The North Shore Scenic Railroad from Duluth to Two Harbors</title><desc id="nsr-line-d">A sketch of the line. Trains leave the Depot in downtown Duluth at mile 0, pass Canal Park and follow the Lake Superior shore through the Congdon neighborhood to the Lakeside siding, where the Duluth Zephyr turns. The line climbs into the north woods over bridges more than 50 feet high toward Knife River, where the Christmas Tree Train, Julebyen Express and Autumn Pie Train stop, and ends at the Two Harbors depot about 26 miles out, the turnaround for the Two Harbors Turn.</desc>
<g transform="translate(0,66)"><path d="M30 190 C 120 186, 170 160, 240 140 S 360 80, 450 50" fill="none" stroke="#5b8ca0" stroke-width="10" stroke-linecap="round" opacity=".35"/>
<path d="M30 176 C 120 172, 170 146, 240 126 S 360 66, 450 36" fill="none" stroke="#231c19" stroke-width="5"/>
<path d="M30 176 C 120 172, 170 146, 240 126 S 360 66, 450 36" fill="none" stroke="#f8f4ee" stroke-width="1.5" stroke-dasharray="6 8"/>
<g class="amx-svg-dot"><circle cx="30" cy="176" r="8"/><circle cx="130" cy="168" r="6"/><circle cx="345" cy="78" r="6"/><circle cx="450" cy="36" r="8"/></g>
<g class="amx-svg-l"><text x="30" y="206">Depot, Duluth</text><text x="130" y="144" text-anchor="middle">Lakeside</text><text x="358" y="104" text-anchor="start">Knife River</text><text x="440" y="20" text-anchor="end">Two Harbors</text><text x="210" y="222" text-anchor="middle">Lake Superior shore</text></g></g>
<g class="amx-svg-trip"><path d="M30 22H130" stroke="#8c1005" stroke-width="6"/><text x="30" y="14">Zephyr</text><path d="M30 46H345" stroke="#1f3326" stroke-width="6"/><text x="30" y="38">Knife River trains</text><path d="M30 70H450" stroke="#b8862a" stroke-width="6"/><text x="30" y="62">Two Harbors Turn</text></g></svg>
<figcaption id="nsr-line-c">The Lakefront Line, Duluth to Two Harbors. A sketch, not to scale. Red: the Duluth Zephyr turns at a siding in Lakeside, about six miles out. Green: the Pizza Party Express and summer barbecue trains run to around Knife River, about 17 miles, and the Christmas Tree Train, Julebyen Express and Autumn Pie Train stop at its depot. Gold: the Two Harbors Turn runs the full line, which the railroad gives as 26 to 28 miles of track. The railroad posts a route map, a technical map and a full track chart with mileposts on its About page.</figcaption></figure>
</section>'''

depot=f'''<section class="rtt-mp-sec amx amx-cars" id="depot" aria-labelledby="nsr-depot-h"><h2 id="nsr-depot-h">Under the Depot roof</h2>
<p>Every train leaves from the St. Louis County Depot at 506 West Michigan Street, a big stone station that now houses four exhibiting organizations. The Lake Superior Railroad Museum fills the old track level: you walk out onto the historic cobblestone platforms and right up to its locomotives, and the coaches, dome car and engines on your excursion come out of the same collection. The Depot Square exhibit, the Zelda Theater, the gift shop and the ice cream shop are all fully accessible, and some exhibits have an audio tour you dial up on your phone.</p>
<div class="amx-tbl"><table><caption class="rtt-sr">Lake Superior Railroad Museum admission, December 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adult 14+</th><th scope="col">Child 3 to 13</th><th scope="col">Age 2 and under</th><th scope="col">Notes</th></tr></thead><tbody>
<tr><th scope="row">Museum admission</th><td>$14</td><td>$7</td><td>Free</td><td>Open daily at 10 am. Veterans and active duty military get $1 off with ID.</td></tr>
<tr><th scope="row">With a train ticket</th><td>$7</td><td>$3.50</td><td>Free</td><td>Half price any time you hold a train ticket, before or after the ride or on another day.</td></tr>
<tr><th scope="row">Museums for All</th><td>$5</td><td>$5</td><td>Free</td><td>With an EBT or Medical Assistance card. No AAA, senior or AARP discounts.</td></tr>
</tbody></table></div>
<p>The museum closes at 5 pm Monday to Thursday, and during Christmas City Express season at 4 pm on Fridays and 3 pm on weekends. It is closed on Thanksgiving, Christmas Eve, Christmas Day, New Year&rsquo;s Eve and New Year&rsquo;s Day, and shuts for snow only when the Duluth Transit Authority cancels bus service. Groups get $2 off each ticket from 10 people and $3 off from 20. For a deeper visit, the museum sells an 84-page color guidebook ($19 with shipping) with specs and photos of every holding and mile-post narration for the train ride.</p>
<h3 class="amx-h3">Where the steam engines stand</h3>
<dl class="amx-roster">
<div><dt><b>DM&amp;IR 332</b><span>Steam, 1906</span></dt><dd>A consolidation freight engine built by the Pittsburgh Locomotive Works for the Duluth, Missabe &amp; Northern: 102 tons, or 172 with its loaded tender of 8,000 gallons of water and 12 tons of coal. Sold in 1955 to the Duluth &amp; North Eastern, which numbered it 28 and hauled logs and lumber with it until 1964, it was last steamed in 1965 and donated to the museum in 1974. Restoration began in fall 2013, it ran on this railroad as No. 28 in 2017, and it got its original number and paint back for 2019.</dd></div>
<div><dt><b>Soo Line 2719</b><span>Steam</span></dt><dd>Made its last run for the railroad and is on display in the museum. It was in solid running condition when the museum acquired it and has been stored out of the weather since its Federal Railroad Administration boiler time ran out.</dd></div>
<div><dt><b>What comes next</b><span>Steam plans</span></dt><dd>In the railroad&rsquo;s September 2025 update, a Strasburg Rail Road Mechanical Services inspector spent two days examining both engines over the shop pit. Some problems on 332 proved more serious than expected, while 2719&rsquo;s report was encouraging. The museum board is deciding next steps, with the stated goal of keeping a working steam locomotive. There is no steam on the 2026 Christmas trains; watch the railroad&rsquo;s steam page for news.</dd></div>
<div><dt><b>The diesels and cars you ride</b><span>Daily power</span></dt><dd>Museum diesels such as Duluth, Missabe &amp; Iron Range 192 and 193 and Great Northern 400 pull the excursions, and a Soo Line streamliner turns up too. Behind them come orange and green heritage coaches, among them Great Northern coach 1116 with reclining seats, a baggage and concession car, and the SkyView Domecar.</dd></div>
</dl>
</section>'''
watch=f'<div id="watch" class="nsr-watch">{vid}{morevid}</div>'

# ---------- 3. Booking: the rest of the year ----------
rides=f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="nsr-rides-h"><h2 id="nsr-rides-h">Summer and fall from the Depot platform</h2>
<p>Regular excursions run from May to mid-October, and the 2027 dates were not on sale when we checked on December 8, 2026. These are the standard trips and the fares the railroad posts. Reservations are recommended for everything, some trains require them, and booking needs a credit card. Every trip is a round trip back to the Depot.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>75</b><span>minutes</span></div><div class="amx-trip__b"><h3>The Duluth Zephyr</h3><p class="amx-trip__k">May to mid-October, usually daily in season</p><p>The railroad&rsquo;s most popular and shortest trip: through downtown, along the shore, through the wooded Congdon neighborhood and about six miles up the line to a side track in Lakeside, where the train pauses to turn back. Coach riders pick a car with open windows or one with heat and air conditioning; about 60 First Class riders sit upstairs in the SkyView Domecar with their own attendant and free snacks. One of only two regular trips with wheelchair access to the concession car.</p><p class="amx-trip__fare">Coach $24 adults, $12 kids 3 to 13, 2 and under free; First Class dome $46 for every age.</p><div class="amx-trip__act">{fhb(605489,"Zephyr coach dates","zephyr","amx-btn amx-btn--go")}{fhb(602394,"Zephyr dome dates","zephyr-dome")}{al("summer-2027","Alert me for 2027")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>2.5</b><span>hours</span></div><div class="amx-trip__b"><h3>The Northwoods Explorer</h3><p class="amx-trip__k">Fridays to Sundays, May to mid-October</p><p>The longer run past the Zephyr&rsquo;s turn and into the north woods, over streams on bridges more than 50 feet high, before a brief turnaround on a side track. The dome holds about 50 First Class riders.</p><p class="amx-trip__fare">Coach $32 adults, $16 kids 3 to 13, 2 and under free; First Class dome $54 for every age.</p><div class="amx-trip__act">{fhb(602685,"Explorer coach dates","explorer")}{fhb(605578,"Explorer dome dates","explorer-dome")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>8</b><span>inch pizza</span></div><div class="amx-trip__b"><h3>The Pizza Party Express</h3><p class="amx-trip__k">May to the end of September, 2.5 hours, reservations required by 2 pm that day</p><p>Every ticketed rider gets an 8-inch Domino&rsquo;s personal pizza (pepperoni, sausage, cheese or gluten-free cheese, chosen when you book), a soda and a dessert later in the trip. The way out is narrated; the way back has music and railroad stories. Coach seating only, usually in groups of four, and the other regular trip with wheelchair access.</p><p class="amx-trip__fare">Coach $38 adults, $26 kids 3 to 13; 2 and under free without pizza; extra fees may apply on Saturdays.</p><div class="amx-trip__act">{fhb(605528,"Pizza train dates","pizza")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>6</b><span>hours</span></div><div class="amx-trip__b"><h3>Two Harbors Turn and Fall Colors Tour</h3><p class="amx-trip__k">Thursdays June to September; Wednesdays and Thursdays in September and October for fall color</p><p>The railroad&rsquo;s premiere day: two hours up the shore, a two-hour stop in Two Harbors and two hours back, home between 4 and 5 pm. The train stops at the old Two Harbors depot, now the Lake County Historical Society, with free shuttle buses into town on most trips. Snacks and two soft drinks come with every ticket, museum entry before departure is included (doors at 9 am), and Canadian National freight traffic can delay the return, rarely by an hour or more. Usually not wheelchair accessible; no lift at Two Harbors.</p><p class="amx-trip__fare">Summer: main level $80 adults, $70 kids; reserved dome $110. Fall colors: $100 and $90; dome $130.</p><div class="amx-trip__act">{fhb(605524,"Two Harbors dates","two-harbors")}</div></div></li>
</ol>
<h3 class="amx-h3">Specials through the season</h3>
<p>The calendar fills in around those four. The Autumn Pie Train takes about three hours to the Knife River Depot and back. The Great Pumpkin Train in October pairs a 1.5-hour ride to a pumpkin field beside the track with activities in the museum, and every ticketed rider brings home a pumpkin. There are dinner trains in the dome (Summer BBQ and Northwoods Dinner), a Murder Mystery Express for ages 16 and up, a Mother&rsquo;s Day luncheon and a Father&rsquo;s Day barbecue, a Grandma&rsquo;s Marathon viewing train in June, and adults-only beer tasting and Terror Train costume nights. Families with a crew of up to 10 can book a Caboose Crewz package on Saturdays in July and August, and a group can rent the Silver Club private domecar.</p>
<p class="amx-note">Fares and trip details from the railroad&rsquo;s Train Excursions page and its FareHarbor listings, checked December 8, 2026; they are the 2026 prices and may change for 2027. Rally earns a small commission on bookings made through our FareHarbor buttons, at no extra cost to you.</p></section>'''

fares=f'''<section class="rtt-mp-sec amx" id="fares" aria-labelledby="nsr-fares-h"><h2 id="nsr-fares-h">Fares by car</h2>
<div class="amx-tbl"><table><caption class="rtt-sr">North Shore Scenic Railroad fares posted for 2026</caption><thead><tr><th scope="col">Trip</th><th scope="col">Adult</th><th scope="col">Child 3 to 13</th><th scope="col">Dome, any age</th><th scope="col">Notes</th></tr></thead><tbody>
<tr><th scope="row">Duluth Zephyr</th><td>$24</td><td>$12</td><td>$46</td><td>75 minutes. 2 and under free in coach.</td></tr>
<tr><th scope="row">Northwoods Explorer</th><td>$32</td><td>$16</td><td>$54</td><td>2.5 hours. 2 and under free in coach.</td></tr>
<tr><th scope="row">Pizza Party Express</th><td>$38</td><td>$26</td><td>None</td><td>Pizza, soda and dessert included. Coach only.</td></tr>
<tr><th scope="row">Two Harbors Turn</th><td>$80</td><td>$70</td><td>$110</td><td>Summer Thursdays, about 6 hours. Fall Colors $100, $90 and $130.</td></tr>
<tr><th scope="row">Christmas City Express</th><td>$42</td><td>$38</td><td>$52</td><td>About 90 minutes with the show. Plus $5 on Saturdays.</td></tr>
</tbody></table></div>
<p>On most coach trips children 2 and under ride free without a ticket. In the First Class dome and on dinner trains, the BBQ train and Murder Mystery, every rider needs a ticket, babies included. Seats are first come, first served except on dinner trains and some First Class trips. Groups of 20 or more save on scheduled trips; larger groups can charter coaches or a whole train when equipment is free, and a small non-refundable deposit holds a group booking. The railroad also sells gift certificates, which make an easy present for a train-loving child.</p>
<p class="amx-note">Prices from duluthtrains.com, checked December 8, 2026.</p></section>'''

yr=[("May to mid-October","Duluth Zephyr most days, Northwoods Explorer Fridays to Sundays, Pizza Party Express to the end of September"),
("June","Grandma&rsquo;s Marathon viewing train; Two Harbors Turn starts its Thursday runs"),
("September and October","Fall Colors Tour to Two Harbors on Wednesdays and Thursdays, the Autumn Pie Train to Knife River"),
("October","The Great Pumpkin Train, plus adults-only beer tasting and Terror Train nights"),
("Late November","Christmas Tree Train to Knife River (one day in 2026), and the Christmas City Express opens Thanksgiving weekend"),
("Early December","Julebyen Express to the Scandinavian festival in Knife River"),
("Through December 20","Christmas City Express shows Friday to Sunday"),
("Winter","Museum open daily, with events such as murder mystery nights inside the museum")]
year=f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="nsr-year-h"><h2 id="nsr-year-h">The Depot calendar</h2>
<p>Based on the 2026 season. The museum is open year round; trains run only on their scheduled days.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}.</span></li>' for a,b in yr)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="nsr-alert-h"><h3 id="nsr-alert-h">Get a note when Duluth tickets open</h3><p>Pick the trains you care about. We send one email when each goes on sale, nothing more.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="cce-2027" checked><span>Christmas City Express 2027</span></label><label><input type="checkbox" name="s" value="tree-2027"><span>Christmas Tree Train 2027</span></label><label><input type="checkbox" name="s" value="jul-2027"><span>Julebyen Express 2027</span></label><label><input type="checkbox" name="s" value="summer-2027"><span>2027 summer and fall excursions</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, which is not part of the North Shore Scenic Railroad. Unsubscribe with one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form>
</section>'''

kids=f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="nsr-kids-h"><h2 id="nsr-kids-h">Which Duluth train for which child</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>The 75-minute Duluth Zephyr in coach, where 2 and under ride free. In winter, the Christmas City Express keeps the train part to 30 minutes. Strollers stay behind, so bring a carrier.</span></li><li><b>Preschool to age 9</b><span>The Christmas City Express is made for this age. In summer, the Pizza Party Express gives them their own pizza, and the Great Pumpkin Train sends them home with a pumpkin.</span></li><li><b>Older kids and train fans</b><span>The Northwoods Explorer over the high bridges, a dome seat, or the full day to Two Harbors. Spend an hour in the museum with the steam engines first.</span></li></ul>
<p>Pick a coach with open windows so they can hear the horn and feel the lake air, then walk them to the concession car for a snack; you can also bring your own snacks and soft drinks. Riders under 16 need an adult along. Boarding is about four steps with railings, a step stool and an attendant at the door, though the crew cannot lift or carry anyone. Trains run rain or shine. On summer trips there are restrooms aboard, but no wheelchair-accessible ones, and on the short winter holiday trains there are none at all, so a Depot stop before boarding saves a scramble.</p></section>'''

dos=[("Parking.","Two paid city parking ramps sit on either side of the Depot, each with its own pay station, and there are metered spaces out front. RVs park across the highway at the DECC, about a 10 to 15 minute walk."),
("Wheelchairs.","A lift at the Duluth station reaches only the baggage and concession car, where riders sit on folding chairs near staff, and only on the Duluth Zephyr and the Pizza Party Express as a regular thing. There is no lift at Two Harbors. Call ahead so the crew is ready."),
("Strollers and bags.","Strollers are not allowed on the trains; leave them in the car or park them by the ticket office. The conductor decides on other large items."),
("Pets.","Only trained service animals as the ADA defines them, on the trains or in the museum. Therapy and emotional support animals do not qualify."),
("Food.","There are no restaurants in the Depot, just light snacks for sale and outdoor picnic tables, and only a few places to eat within walking distance."),
("Alcohol.","Beer, wine and seltzers are sold aboard regular trips to guests 21 and older with ID.")]
before=f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="nsr-before-h"><h2 id="nsr-before-h">Before you pull into the parking ramp</h2>
<div class="amx-depots"><div><h3>The Duluth Depot</h3><p>506 W Michigan St., Duluth, MN 55802, downtown near Canal Park. Trains board at track level; you can walk straight into the museum through the railroad&rsquo;s station lobby. The ticket office opens at 10 am daily.</p>{ext("https://www.google.com/maps/search/?api=1&amp;query=North%20Shore%20Scenic%20Railroad%2C%20506%20W%20Michigan%20St%2C%20Duluth%2C%20MN%2055802","Directions to the Depot")}</div><div><h3>Two Harbors and Knife River</h3><p>You never need to drive to either one: the train takes you there and back. Two Harbors trips stop at the Lake County Historical Society depot; holiday trips stop at the restored Knife River Depot.</p></div></div>
<ul class="amx-dos" role="list">{''.join(f'<li><b>{a}</b> {b}</li>' for a,b in dos)}</ul>
<p>Questions: call the ticket office at <a href="tel:+12187221273">(218) 722-1273</a> or email <a href="mailto:trains@duluthtrains.com">trains@duluthtrains.com</a>. Groups of 20 or more can call the group line at (218) 733-7594.</p></section>'''

i=OLD.find('<div class="rtt-route-more">'); j=OLD.find('<details class="rtt-post__box rtt-mu-src">')
more_claim=OLD[i:j]; assert 'Work or volunteer' in more_claim and 'coloring' not in more_claim.lower()
SRCS=[("https://duluthtrains.com/event/christmas-city-express/","North Shore Scenic Railroad: Christmas City Express"),("https://duluthtrains.com/event/treetrain/","Christmas Tree Train"),("https://duluthtrains.com/event/julebyen-express-train/","Julebyen Express Train"),("https://duluthtrains.com/excursions/","Train Excursions: schedules and fares"),("https://duluthtrains.com/about/","About Us: history, route map and track chart"),("https://duluthtrains.com/faq/","Frequently asked questions"),("https://duluthtrains.com/steam/","Steam Power: No. 332 and No. 2719"),("https://lsrm.org/visitors/","Lake Superior Railroad Museum: visitor info, hours and admission"),("https://fareharbor.com/northshorescenicrailroad/items/","North Shore Scenic Railroad on FareHarbor"),("https://www.facebook.com/northshorescenicrailroad","North Shore Scenic Railroad on Facebook"),("https://www.instagram.com/duluthtrains","Instagram"),("https://www.youtube.com/@NorthShoreScenicRailroadDuluth","YouTube channel")]
src='<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'+''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u,t in SRCS)+'</ul><p>Show times, fares and rules come from the railroad&rsquo;s and museum&rsquo;s own pages and the FareHarbor booking calendar, read December 8, 2026. The North Shore Scenic Railroad team reviewed this guide on October 23, 2026.</p></details>'

share='''<aside class="amx amx-share" aria-labelledby="nsr-share-h" data-ke-skip><img src="https://www.rallytakesthetrain.com/s/n09k7z0nr791vc4bqomn6dgyuympnm" alt="" width="1200" height="600" loading="lazy" decoding="async"><div><h2 id="nsr-share-h">Send this to the family you ride with</h2><p>Planning a Duluth weekend with grandparents or cousins? One link carries the show nights, the seat prices and the parking tips.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button><a class="amx-btn" data-amx-share="sms" href="#">Text</a><a class="amx-btn" data-amx-share="wa" href="#" target="_blank" rel="noopener">WhatsApp</a><a class="amx-btn" data-amx-share="fb" href="#" target="_blank" rel="noopener">Facebook</a><a class="amx-btn" data-amx-share="pin" href="#" target="_blank" rel="noopener">Pinterest</a><a class="amx-btn" data-amx-share="mail" href="#">Email</a><a class="amx-btn" data-amx-share="x" href="#" target="_blank" rel="noopener">X</a><a class="amx-btn" data-amx-share="th" href="#" target="_blank" rel="noopener">Threads</a><a class="amx-btn" data-amx-share="bs" href="#" target="_blank" rel="noopener">Bluesky</a><a class="amx-btn" data-amx-share="rd" href="#" target="_blank" rel="noopener">Reddit</a></div><p class="amx-share__ok" role="status" hidden></p></div></aside>'''

FAQ=[
("Does Duluth have a Christmas train?","Yes. The North Shore Scenic Railroad runs the Christmas City Express from the Depot downtown on Fridays, Saturdays and Sundays from November 27 to December 20, 2026: a storybook show with carolers and Santa inside the Lake Superior Railroad Museum, then a 30-minute train ride toward the lake with hot chocolate and cookies. In 2026 the railroad also ran a Christmas Tree Train on November 28 and the Julebyen Express on December 5 and 6."),
("Are there Christmas City Express tickets left?","When we read the booking calendar on December 8, 2026, most shows on December 11, 13, 18, 19 and 20 still had coach or dome seats, while several Saturday, December 12 shows were on the waitlist. Seats go quickly in the last two weeks, so book on FareHarbor or at duluthtrains.com. Leftover seats are sold at the ticket office from 3 pm on the day."),
("How much is the Christmas City Express?","Coach seats start at $42 for adults and $38 for kids 3 and up, and children 2 and under ride free in coach. SkyView Domecar seats start at $52 for every rider, babies included. Saturdays add $5 a ticket."),
("Is there a Polar Express in Duluth, MN?","No. The North Shore Scenic Railroad does not run The Polar Express. Its own holiday train is the Christmas City Express, a storybook show and short ride built for kids under 10, with Santa, carolers, hot chocolate and cookies."),
("Does the train stop at Bentleyville?","Not in 2026. The railroad says the Bentleyville Shuttle Train is not operating this year. The Christmas City Express passes Bentleyville without stopping, and the light show is a walkable distance from the Depot before or after your show."),
("How much are North Shore Scenic Railroad tickets?","For 2026 the Duluth Zephyr was $24 for adults and $12 for kids 3 to 13 in coach, with 2 and under free, and $46 for any age in the First Class dome. The Northwoods Explorer was $32 and $16, or $54 in the dome. Longer and special trains are priced separately, and a train ticket gets you half-price museum admission."),
("What is the North Shore Scenic Railroad schedule?","Standard excursions run from May to mid-October: the Duluth Zephyr usually daily in season, the Northwoods Explorer Fridays to Sundays, the Pizza Party Express through September and the Two Harbors Turn on Thursdays in summer. Holiday trains run from late November to December 20. The 2027 calendar was not posted when we checked on December 8, 2026."),
("How long is the North Shore Scenic Railroad ride?","The Duluth Zephyr takes 75 minutes, the Northwoods Explorer and Pizza Party Express about 2.5 hours, the Autumn Pie Train about three hours, and the Two Harbors Turn about six hours with a two-hour stop. The Christmas City Express is about 90 minutes including the show, with a 30-minute ride."),
("What is the Duluth pizza train?","The Pizza Party Express: a 2.5-hour trip up the North Shore from May to the end of September in which every ticketed rider gets an 8-inch Domino&rsquo;s personal pizza, a soda and a dessert. In 2026 coach seats were $38 for adults and $26 for kids 3 to 13, and you must reserve and choose your pizza by 2 pm on the day."),
("Is there a dinner train in Duluth?","Yes. The railroad runs dinner trains in its SkyView Domecar, such as the Summer BBQ Dinner Train and the Northwoods Dinner Train, both about 2.5 hours up the shore, plus a Murder Mystery Express for ages 16 and up. Every rider needs a ticket on these, and seats are assigned."),
("Can you take the train from Duluth to Two Harbors?","Yes, on the Two Harbors Turn, which ran on Thursdays from June to September in 2026, and as the Fall Colors Tour on Wednesdays and Thursdays in September and October. It is a six-hour round trip with a two-hour stop at the Lake County Historical Society depot and free shuttles into town on most trips. Canadian National freight can delay the return."),
("What is the SkyView Domecar on the Duluth Zephyr?","A double-deck car whose upper level sits under a glass dome. First Class riders on the Duluth Zephyr ride upstairs, about 60 per trip, with their own attendant and complimentary snacks. Every rider in the dome needs a ticket, including babies."),
("Is the Lake Superior Railroad Museum part of the train?","They are the same organization. The museum has run the North Shore Scenic Railroad since 1996 as its wholly owned subsidiary, trains leave from its Depot platforms, and a train ticket cuts museum admission in half. Regular admission is $14 for ages 14 and up and $7 for kids 3 to 13."),
("Is the North Shore Scenic Railroad good for toddlers?","Yes. The 75-minute Duluth Zephyr is the shortest regular trip, children 2 and under ride free in coach on most trains, and you can choose a car with open windows or heat. Strollers cannot come aboard, and the short winter holiday trains have no restrooms, so plan a Depot stop first."),
("Where do you park for the North Shore Scenic Railroad?","Use one of the two City of Duluth parking ramps on either side of the Depot at 506 W Michigan St., each with its own pay station, or a metered space in front. RVs park across the highway at the DECC, about a 10 to 15 minute walk."),
("Is the North Shore Scenic Railroad wheelchair accessible?","Partly. A lift at the Duluth station gives wheelchair access to the baggage and concession car, where riders sit on folding chairs near staff, on the Duluth Zephyr and the Pizza Party Express. Other trips, including the Christmas trains, need about four steps to board, there is no lift at Two Harbors and there are no accessible restrooms aboard. The Christmas City Express storybook show itself is accessible."),
("Can kids ride the North Shore Scenic Railroad alone?","Riders must be 16 or older to ride without an adult. Younger children of any age are welcome with an adult along. Alcohol is sold only to guests 21 and older with ID."),
("When will the steam locomotive run again?","There is no date. In its September 2025 update the railroad said an outside inspection found some problems on No. 332 more serious than expected, while Soo Line 2719 looked encouraging, and the museum board is deciding next steps with the goal of keeping a working steam engine. Check the steam page on duluthtrains.com."),
("Who started the North Shore Scenic Railroad?","Donald Shank, a former general manager and vice president of the Duluth, Missabe and Iron Range Railway, started it in 1990 with county and private money. The Goldfine family ran it from 1991 for five seasons, and the Lake Superior Railroad Museum took over in 1996. The line itself was dedicated as the North Shore Scenic Railroad on June 8, 1989, after a regional rail authority bought it."),
("What is North Shore Scenic Railroad 250?","The railroad&rsquo;s own pages do not describe a program by that name. Searches for it often relate to the Lake Superior Railroad Museum, which shares the Depot and runs the railroad; its blog carried a post titled LSRX 250 in August 2026. Check lsrm.org or call (218) 722-1273 for the latest."),
]
faq=f'<h2 id="faq">North Shore Scenic Railroad: <em>questions Duluth families ask</em></h2><div class="rtt-post__faq">'+''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i,(q,a) in enumerate(FAQ))+'</div>'
back=re.search(r'<nav class="rtt-route-crumb"[\s\S]*?</nav>',OLD).group(0)

strip=lambda s: H.unescape(re.sub(r'<[^>]+>','',s))
ld=json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>',OLD).group(1))
op={"@id":U+"#operator"}
fhp=lambda pk: fh(pk).replace('&amp;','&')
IS="https://schema.org/InStock"
T1={"@type":"TouristTrip","@id":U+"#christmas-city-express","name":"Christmas City Express","description":"A holiday storybook show with carolers and Santa inside the Lake Superior Railroad Museum, followed by a 30-minute train ride toward Lake Superior with hot chocolate and cookies. About 90 minutes in all; Fridays to Sundays, November 27 to December 20, 2026, from the Duluth Depot.","touristType":["Families"],"provider":op,
 "offers":[{"@type":"Offer","name":n,"price":p,"priceCurrency":"USD","availability":IS,"url":fhp(pk)} for n,p,pk in [("Coach, adult",42,605825),("Coach, child 3 and up",38,605825),("SkyView Domecar, any age",52,602674)]]}
T2={"@type":"TouristTrip","@id":U+"#duluth-zephyr","name":"Duluth Zephyr","description":"A 75-minute round trip from the Duluth Depot along the Lake Superior shore to a siding in Lakeside, May to mid-October.","touristType":["Families"],"provider":op,
 "offers":[{"@type":"Offer","name":n,"price":p,"priceCurrency":"USD","url":fhp(pk)} for n,p,pk in [("Coach, adult (2026)",24,605489),("Coach, child 3 to 13 (2026)",12,605489),("First Class dome, any age (2026)",46,602394)]]}
T3={"@type":"TouristTrip","@id":U+"#northwoods-explorer","name":"Northwoods Explorer","description":"A 2.5-hour round trip up the North Shore into the north woods over bridges more than 50 feet high, Fridays to Sundays, May to mid-October.","touristType":["Families","Rail fans"],"provider":op,
 "offers":[{"@type":"Offer","name":n,"price":p,"priceCurrency":"USD","url":fhp(pk)} for n,p,pk in [("Coach, adult (2026)",32,602685),("Coach, child 3 to 13 (2026)",16,602685),("First Class dome, any age (2026)",54,605578)]]}
T4={"@type":"TouristTrip","@id":U+"#two-harbors-turn","name":"Two Harbors Turn","description":"A six-hour round trip from Duluth to Two Harbors with a two-hour stop, Thursdays June to September; as the Fall Colors Tour on Wednesdays and Thursdays in September and October.","touristType":["Families","Rail fans"],"provider":op,
 "offers":[{"@type":"Offer","name":n,"price":p,"priceCurrency":"USD","url":fhp(605524)} for n,p in [("Main level, adult (summer 2026)",80),("Main level, child (summer 2026)",70),("Reserved dome (summer 2026)",110)]]}
cnt=0; g=[]
for n in ld['@graph']:
    t=n.get('@type'); ts=t if isinstance(t,list) else [t]
    if t=="Event": cnt+=1; continue
    if 'Museum' in ts:
        n['priceRange']="$7 to $130"; n['currenciesAccepted']="USD"; n['isAccessibleForFree']=False; n['telephone']="+1-218-722-1273"
        n['openingHoursSpecification']=[{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday"],"opens":"10:00","closes":"17:00"},
          {"@type":"OpeningHoursSpecification","dayOfWeek":"Friday","opens":"10:00","closes":"16:00"},{"@type":"OpeningHoursSpecification","dayOfWeek":["Saturday","Sunday"],"opens":"10:00","closes":"15:00"}]
        n['additionalProperty']=[{"@type":"PropertyValue","name":"Museum admission","value":"$14 ages 14 and up, $7 ages 3 to 13, 2 and under free; half price with a train ticket"},
          {"@type":"PropertyValue","name":"Duluth Zephyr fares (2026)","value":"Coach $24 adults, $12 children 3 to 13, 2 and under free; First Class dome $46 any age"},
          {"@type":"PropertyValue","name":"Christmas City Express fares (2026)","value":"Coach from $42 adults and $38 children 3 and up, 2 and under free; Domecar from $52 any age; $5 more on Saturdays"},
          {"@type":"PropertyValue","name":"Schedule","value":"Excursions May to mid-October; Christmas City Express Fridays to Sundays, November 27 to December 20, 2026"},
          {"@type":"PropertyValue","name":"Boarding","value":"Duluth Depot, 506 W Michigan St., Duluth, MN 55802"},
          {"@type":"PropertyValue","name":"Accessibility","value":"Lift to the concession car on the Duluth Zephyr and Pizza Party Express only; other cars board by about four steps"}]
        n['makesOffer']=[{"@type":"Offer","itemOffered":{"@id":x["@id"]}} for x in (T1,T2,T3,T4)]
        n.pop('event',None); n.pop('events',None)
    if 'WebPage' in ts: n['dateModified']='2026-12-08'; n['lastReviewed']='2026-12-08'
    if 'BlogPosting' in ts: n['dateModified']='2026-12-08'
    if 'FAQPage' in ts: n['mainEntity']=[{"@type":"Question","@id":f"{U}#faq-{i+1}","url":f"{U}#faq-{i+1}","name":strip(q),"answerCount":1,"acceptedAnswer":{"@type":"Answer","url":f"{U}#faq-{i+1}","text":strip(a)}} for i,(q,a) in enumerate(FAQ)]
    g.append(n)
ld['@graph']=g+[T1,T2,T3,T4]
LDS=json.dumps(ld,ensure_ascii=False)
assert '#event-' not in LDS, 'dangling event ref'
LD='<script type="application/ld+json">'+LDS.replace('</','<\\/')+'</script>'
print('removed Event nodes',cnt)

CSS=open(AM+'style.css').read().strip(); assert CSS.startswith('<style id="amx-css">')
EXTRA='''<style id="amx-nsr">
.rtt-post.rtt-post.amx-page .amx-tbl td:last-child{white-space:normal;min-width:220px;font-size:15px}
.rtt-post.rtt-post.amx-page .amx-prof svg{max-width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto;max-height:560px;object-fit:cover}
.rtt-post.rtt-post.amx-page .amx-cal a{color:inherit;text-decoration:underline;text-underline-offset:3px}
.rtt-post.rtt-post.amx-page .nsr-board li span{font-size:15px;line-height:1.5}
</style>'''
JS=open(AM+'script.js').read()
NAMES={"cce-2027":"Christmas City Express 2027","tree-2027":"Christmas Tree Train 2027","jul-2027":"Julebyen Express 2027","summer-2027":"2027 summer and fall excursions"}
JS=re.sub(r'NAMES=\{[^}]*\}',lambda m:'NAMES='+json.dumps(NAMES,ensure_ascii=False),JS,count=1)
rep=[('museums/arkansas-and-missouri-railroad-springdale"','museums/'+SLUG+'"'),
 ('T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"','T="North Shore Scenic Railroad: Christmas City Express, Duluth trains and fares"'),
 ('museum:"arkansas-missouri"','museum:"north-shore-scenic-railroad"'),('city:"Springdale"','city:"Duluth"'),('state:"Arkansas"','state:"Minnesota"'),
 ('b.set("city","Springdale")','b.set("city","Duluth")'),('"gate_version","amx-1"','"gate_version","amx-nsr-1"'),
 ('"ride_id","ar-springdale"','"ride_id","mn-duluth"'),('"railroad","Arkansas & Missouri Railroad"','"railroad","North Shore Scenic Railroad"'),
 ('b.set("town","Springdale")','b.set("town","Duluth")'),('b.set("state","Arkansas")','b.set("state","Minnesota")'),
 ('ride:"ar-springdale"','ride:"mn-duluth"'),('item_id:"arkansas-missouri"','item_id:"north-shore-scenic-railroad"'),
 ('"The trips, cars and fares for the A&M train: "','"Christmas City Express nights, trains and fares for the North Shore Scenic Railroad: "'),
 ('if(window.__amx)return;window.__amx=1;','if(window.__amxNsr)return;window.__amxNsr=1;')]
for a,b in rep:
    assert JS.count(a)>=1,a; JS=JS.replace(a,b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
font='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
tail=OLD[OLD.find('<!-- rtt-crosslinks -->'):] if '<!-- rtt-crosslinks -->' in OLD else OLD[OLD.find('<style>',OLD.find('application/ld+json')):]
assert 'amazon' not in tail.lower() and 'coloring' not in tail.lower()
NEW=(head+'<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">'+toc+kidcta+xmas+story+depot+watch+gallery+onlyhere+rides+fares+pumpkin+year+kids+before+support+near+more_claim+share+src+faq+back+'</div>\n'+LD+'\n'
     +font+CSS+'\n'+EXTRA+'\n'+JS+'\n'+tail)
open(W+'new.html','w').write(NEW)
txt=re.sub(r'<(script|style|svg|template)\b[\s\S]*?</\1>',' ',NEW);txt=H.unescape(re.sub(r'<[^>]+>',' ',txt))
print('words',len(txt.split()),'bytes',len(NEW),'open shows',nopen)
b=re.sub(r'<!--[\s\S]*?-->','',re.sub(r'<(script|style|template)\b[\s\S]*?</\1>','',NEW))
print('bad',[w for w in ['—','–','!',' magic','Magic','amazon.com','barnesandnoble','/coloring-pages','rtt-s1','rtt-mp-rally','in my book'] if w in b])
