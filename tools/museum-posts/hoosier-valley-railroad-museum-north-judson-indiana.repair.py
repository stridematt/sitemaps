import json, re, html as H
W='/home/claude/museum-work/hoosier-valley-railroad-museum-north-judson-indiana/'
AM='/home/claude/museum-work/am/'
SLUG='hoosier-valley-railroad-museum-north-judson-indiana'
U='https://www.rallytakesthetrain.com/museums/'+SLUG
TAG='asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FHS=f'https://fareharbor.com/embeds/book/hoosiervalley/items/457853/?{TAG}&amp;bookable-only=yes&amp;full-items=yes&amp;flow=no'
FHALL=f'https://fareharbor.com/embeds/book/hoosiervalley/?{TAG}&amp;full-items=yes&amp;flow=no'
XP='/christmas-train-rides/indiana/santa-trains-north-judson'
SR='<span class="rtt-sr"> (opens in a new tab)</span>'
def bk(href,label,k,cls="amx-btn amx-btn--go"): return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al=lambda k,label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'

OLD=open(W+'orig.html').read()
SNAP=open(W+'orig_snapshot.html').read()
# 1. head block, kept exactly (crumb, meta, badges, lede, glance, contact, passport stamp, share)
i2=OLD.find('<div class="rtt-post rtt-mu-page rtt-mp">')
head=OLD[:i2]
head=head.replace('<div class="rtt-post rtt-mu-page rtt-mp" id=','<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id=',1)
assert 'rtt-mu-pass' in head and 'rtt-mp-glance' in head
# tail: crosslinks style block kept exactly
tail=OLD[OLD.find('<!-- rtt-crosslinks -->'):]
# the "Look inside the book" flip book from the original page, restored word for word
S1=open(W+'s1.html').read()

toc='<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'+''.join(f'<li><a href="#{a}">{b}</a></li>' for a,b in [("santa","Santa Train tickets"),("story","Four railroads, one small town"),("yard","In the yard"),("trips","More trains through the year"),("seats","Which car to book"),("kids","Which ride for which kid"),("rally","Bring Rally along"),("before","Know before you go"),("photos","On Instagram"),("nearby","Nearby train museums"),("faq","Questions families ask")])+'</ol></nav>'

santa=f'''<section class="rtt-mp-sec amx amx-trips" id="santa" aria-labelledby="amx-santa-h"><h2 id="amx-santa-h">Santa Train in North Judson</h2>
<p>Two Saturdays are left this season, and the 2:00 and 4:00 trains go first. Each run is about an hour out into the countryside in cars dressed for Christmas, and it starts and ends at the depot on Mulberry Street.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Santa Train, December 12 and 19, 2026</h3><p class="amx-trip__k">Saturdays at 10:00 am, 12:00 pm, 2:00 pm, 4:00 pm and 6:00 pm Central</p><p>Santa does not wait at the end of the line here. He works his way down the aisle and stops at your seats, so every family gets a real visit, time for a picture and a gift from him for each child. The 6:00 pm run rolls out after dark. On December 12 the gift shop stays open from 9 am to 7 pm, so you can browse before or after your train.</p><p class="amx-trip__fare">Coach $30 adults, $25 ages 3 to 15. Economy coach $25 and $20. Children 2 and under ride free on a lap. First class is sold out for 2026. Online tickets add a booking fee.</p><div class="amx-trip__act">{bk(FHS,"See seats and book","santa")}<a class="amx-link" href="{XP}">Our Santa Train page: every date and time</a></div></div></li>
</ol>
<p>Coach is the roomier of the two 1950s commuter cars; economy coach is a bit snugger and handy for a big group. Everyone who wants to sit together has to buy seats in the same car. Missed it this year? Pick <b>Santa Train 2027</b> in the <a href="#ticket-alerts">ticket alert</a> below and we will email you once next season opens.</p>
<p class="amx-note">Dates and times from the museum&rsquo;s FareHarbor calendar and fares as the museum posts them, checked December 8, 2026. Tickets are sold by the museum through FareHarbor; Rally may earn a commission, at no cost to you.</p></section>'''

# junction diagram: four lines crossing at North Judson
junction='''<figure class="amx-prof" aria-labelledby="amx-jn-c"><svg viewBox="0 0 720 300" role="img" aria-labelledby="amx-jn-t amx-jn-d" style="overflow:visible"><title id="amx-jn-t">The four railroads that met at North Judson</title><desc id="amx-jn-d">A sketch of four rail lines crossing at North Judson, Indiana. The Chicago and Cincinnati, built 1858 to 1861, later Pennsylvania Railroad. The Indiana, Illinois and Iowa, begun 1881, later New York Central. The Chicago and Atlantic, built 1881 to 1883, later Erie. And a line that arrived in 1902 and became part of the Chesapeake and Ohio. The museum depot sits on the old Erie main line, and its excursions run south toward English Lake and the Kankakee River.</desc>
<g fill="none" stroke-width="6" stroke-linecap="round"><path d="M150 40 L570 260" stroke="#8c1005"/><path d="M40 150 L680 150" stroke="#231c19"/><path d="M130 260 L590 40" stroke="#1f3326"/><path d="M360 30 L360 270" stroke="#b8862a"/></g>
<circle cx="360" cy="150" r="20" fill="#fff" stroke="#231c19" stroke-width="4"/><circle cx="360" cy="150" r="7" fill="#8c1005"/>
<rect x="296" y="180" width="128" height="26" rx="13" fill="#231c19"/><text x="360" y="198" text-anchor="middle" class="amx-jn-hub">North Judson</text>
<g class="amx-jn-l"><text x="146" y="28" text-anchor="middle">Pennsylvania line, 1858</text><text x="40" y="136">Erie line, 1881</text><text x="130" y="286" text-anchor="middle">New York Central line, 1881</text><text x="368" y="22">C&amp;O line, 1902</text></g></svg>
<figcaption id="amx-jn-c">A sketch, not to scale, of the junction at its busiest, when as many as 125 trains a day passed through. The museum depot sits on the old Erie main line.</figcaption></figure>'''

story=f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="amx-story-h"><h2 id="amx-story-h">Four railroads, one small town</h2>
<p>North Judson owes its existence to the railroads. The first was the Chicago and Cincinnati, laid between Logansport and Valparaiso from 1858 to 1861, which ended up in the Pennsylvania Railroad. The Indiana, Illinois and Iowa came in 1881 and became part of the New York Central. The Chicago and Atlantic, built from 1881 to 1883, was absorbed by the Erie. Then in 1902 a fourth line arrived that later belonged to the Chesapeake and Ohio. At the peak, up to 125 trains a day rolled through this Starke County town, and for generations a big share of the people here earned their living on the railroad.</p>
{junction}
<p>The museum grew out of one steam engine. The C&amp;O gave its No. 2789, a 2-8-4 of the Kanawha type, to the city of Peru, Indiana, in 1961, and it stood in West Side Park there for about twenty years. In 1985 a group came together to try to restore it, and in 1988 they organized as the Miami County Steam Locomotive Association. They brought the engine to North Judson in 1989 and became the Hoosier Valley Railroad Museum in 1992.</p>
<p>Working from a former Erie Railroad property, the volunteers turned a railroad site into a working museum. A Lilly Endowment grant paid for their depot in 1999, drawn after a Chesapeake and Ohio station though it sits on the old Erie main line. Since then the members have gathered locomotives, freight and passenger cars, cabooses, wayside signals, historic photos and buildings, and they run excursion trains over the historic corridor south toward English Lake.</p></section>'''

yard_rows=[
 ("C&amp;O No. 2789","Steam, 2-8-4 Kanawha","The engine the founders set out to save, and the reason the whole collection exists."),
 ("Norfolk and Western 300","Business car","A private railroad business car, used as first class seating on special trains."),
 ("Monon business car <i>Lynne</i>","First class","A lounge plus a private room for up to three, sold as first class on some trains."),
 ("The North Judson depot","Built 1999","Paid for with a Lilly Endowment grant, styled after a C&amp;O station, sitting on the old Erie main line. Tickets, gift shop and restrooms are here."),
 ("Signal garden","Wayside signals","Signals gathered from the railroads that once crossed northwest Indiana, set low enough to walk right up to."),
 ("Grasselli Tower","Being restored","A historic interlocking tower, one of the museum&rsquo;s special projects, and the spot for the spring egg hunt."),
 ("The Kankakee River crossing","On the line","The Pumpkin and Easter trains run to English Lake and cross the Kankakee River bridge before turning back."),
]
yard=f'''<section class="rtt-mp-sec amx amx-cars" id="yard" aria-labelledby="amx-yard-h"><h2 id="amx-yard-h">In the yard</h2>
<p>Around the depot sits a yard of more than 50 locomotives, freight and passenger cars, cabooses and work equipment. Some pieces belong to the museum, some are leased for the excursion trains and some are kept here for private owners. These are the ones to find.</p>
<dl class="amx-roster">{''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div>' for n,c,d in yard_rows)}</dl>
<p>Stay a while after your ride. When we visited, we got to look inside the museum and walk around the other cars, and the volunteers were full of stories about each one. Ask them anything; they love talking trains.</p>
<h3 class="amx-h3">Run entirely by volunteers</h3>
<p>Everyone here volunteers, from the train crew to the people restoring the cars, and you can feel it: they are warm, they know their equipment, and they care about keeping this town&rsquo;s railroad history alive. The museum is always looking for new members, and families can join together. You can also help with a donation, by checking the museum&rsquo;s wish list, by backing projects like the Grasselli Tower, or by chartering a train for your group. To sign up, use the Become a Member and Volunteer Here pages on hoosiervalley.org, or ask at the depot on a Saturday; members help with operations, restoration and events.</p></section>'''

trips=f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="amx-trips-h"><h2 id="amx-trips-h">More trains through the year</h2>
<p>Every train leaves the depot at 507 Mulberry Street on Central time. Outside December there are four kinds of ride, and the two seasonal ones sell out.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>45</b><span>minutes</span></div><div class="amx-trip__b"><h3>Easter Trains</h3><p class="amx-trip__k">Saturdays, March 20 and 27, 2027, at 9:30, 11:30, 1:30 and 3:30</p><p>The ride crosses the Kankakee River bridge, then kids 2 to 12 hunt eggs at Grasselli Tower in three age groups and meet the Easter Bunny for photos. Bring a basket. Dates are set, but tickets were not on sale yet when we checked.</p><p class="amx-trip__fare">From $15. Coach $20 adults, $15 ages 3 to 15; first class in the N&amp;W 300 $35.</p><div class="amx-trip__act">{al("easter","Email me when Easter tickets open")}{bk(FHALL,"Check the ticket page","easter","amx-link")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>45</b><span>minutes</span></div><div class="amx-trip__b"><h3>Diesel excursions</h3><p class="amx-trip__k">Saturdays and some Sundays, May through September</p><p>The everyday ride: vintage diesel power through the farm country of Starke and southern LaPorte Counties. In summer the windows fill with crops, wildflowers, butterflies and the odd deer. Take the open-air car if the weather is good; the kids will want it anyway. The museum opens Saturdays from 9 am to 3 pm in season.</p><p class="amx-trip__fare">Adults 16 and over $14, ages 3 to 15 $10, 2 and under free on a lap.</p><div class="amx-trip__act">{al("summer","Email me the 2027 schedule")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>45</b><span>minutes</span></div><div class="amx-trip__b"><h3>Ice Cream Trains</h3><p class="amx-trip__k">Summer</p><p>Two scoops from Sallie&rsquo;s Small Batch Ice Creams before boarding, then the regular ride.</p><p class="amx-trip__fare">Adults $20, ages 3 to 15 $14, ice cream included with paid tickets.</p><div class="amx-trip__act">{al("summer","Email me the 2027 dates")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>10</b><span>miles</span></div><div class="amx-trip__b"><h3>Pumpkin Trains</h3><p class="amx-trip__k">October weekends</p><p>The fall favorite: a 10-mile round trip to English Lake, across the Kankakee River and back through farm country, ending at the museum&rsquo;s own pumpkin patch, where every ticket holder picks a pumpkin to carve. First class riders in the N&amp;W 300 get light refreshments.</p><p class="amx-trip__fare">From $15. Open-air, coach or first class.</p><div class="amx-trip__act">{al("pumpkin","Email me when Pumpkin tickets open")}{bk(FHALL,"Check the ticket page","pumpkin","amx-link")}</div></div></li>
</ol>
<p class="amx-note">2027 dates for the excursions, Ice Cream and Pumpkin Trains were not posted when we checked on December 8, 2026. Fares as the museum lists them; online tickets add a booking fee.</p></section>'''

seats=f'''<section class="rtt-mp-sec amx" id="seats" aria-labelledby="amx-seats-h"><h2 id="amx-seats-h">Which car to book</h2>
<p>You choose a car when you buy tickets, and which cars run depends on the train, so check the seat list as you book.</p>
<div class="amx-tbl"><table><caption class="rtt-sr">Hoosier Valley seating and posted fares</caption><thead><tr><th scope="col">Car</th><th scope="col">Adults</th><th scope="col">Ages 3 to 15</th><th scope="col">2 and under</th><th scope="col">What it is like</th></tr></thead><tbody>
<tr><th scope="row">Open-air car</th><td>as coach</td><td>as coach</td><td>free</td><td>Benches open to the weather. The one kids ask for on a warm day.</td></tr>
<tr><th scope="row">Open-window coach</th><td>$20</td><td>$15</td><td>free</td><td>Enclosed and heated, padded seats, windows that open. Easter and Pumpkin fares.</td></tr>
<tr><th scope="row">Sealed-window coach</th><td>$20</td><td>$15</td><td>free</td><td>Enclosed, padded seats, heat and air conditioning. Easter and Pumpkin fares.</td></tr>
<tr><th scope="row">First class, Monon <i>Lynne</i></th><td>$25</td><td>$25</td><td>free</td><td>Lounge seat; the private room for up to three is $80.</td></tr>
<tr><th scope="row">First class, N&amp;W 300</th><td>$35</td><td>$35</td><td>free</td><td>Open seating in a business car. Easter and Pumpkin Trains.</td></tr>
<tr><th scope="row">Regular excursion</th><td>$14</td><td>$10</td><td>free</td><td>Adults means 16 and over. Little ones ride free on a lap on every train.</td></tr>
</tbody></table></div></section>'''

year='''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="amx-year-h"><h2 id="amx-year-h">The Hoosier Valley calendar</h2>
<ul class="amx-cal" role="list"><li><b>March</b><span>Easter Trains and the egg hunt at Grasselli Tower</span></li><li><b>May to September</b><span>Diesel excursions on Saturdays and some Sundays</span></li><li><b>Summer</b><span>Ice Cream Trains with Sallie&rsquo;s scoops</span></li><li><b>October</b><span>Pumpkin Trains to English Lake and the patch</span></li><li><b>November and December</b><span>Santa Trains</span></li><li><b>Anytime</b><span>Charters for your group, birthdays and memberships</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Get one email when these tickets open</h3><p>Easter and Pumpkin seats go fast in North Judson. Tick the trains you care about and we will write once, the day they go on sale.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="easter" checked><span>Easter Trains</span></label><label><input type="checkbox" name="s" value="pumpkin" checked><span>Pumpkin Trains</span></label><label><input type="checkbox" name="s" value="summer"><span>Summer and Ice Cream Trains</span></label><label><input type="checkbox" name="s" value="santa"><span>Santa Train 2027</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me when they open</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not the museum, and free. Leave the list whenever you like. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

kids=f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="amx-kids-h"><h2 id="amx-kids-h">Which ride for which kid</h2>
<ul class="amx-age" role="list"><li><b>Toddlers</b><span>The Santa Train. Santa comes to your seats, so nobody has to stand in line, and 2 and under ride free on a lap.</span></li><li><b>Ages 3 to 7</b><span>Pumpkin or Easter Trains: a short ride with a pumpkin or an egg hunt waiting at the end.</span></li><li><b>Ages 8 to 12</b><span>A summer excursion in the open-air car, then time in the yard with the engines and signals.</span></li></ul>
<p>A 45-minute train ride is about right for small children, and the open-air car is the favorite: they feel the breeze and hear the horn carry across the fields. It is also a fine place for a child&rsquo;s birthday outing, with a ride, a yard full of engines to explore and volunteers happy to answer every question. On the Santa Train, the moment Santa stops at your seats is the part kids remember, and a lot of families come back every December and make it their holiday tradition. For more ideas, see <a href="/blog/halloween-train-ride-indiana">fall and Halloween train rides in Indiana</a> and <a href="/blog/christmas-train-ride-indiana">Christmas train rides in Indiana</a>.</p></section>'''

# "Bring Rally along" from the original page, Kelsey's words kept exactly
i=SNAP.find('<section class="rtt-mp-sec rtt-mp-rally rtt-rv"'); j=SNAP.find('</section>',i)+10
rally=SNAP[i:j].replace('<section class="rtt-mp-sec rtt-mp-rally rtt-rv" aria-labelledby="rally">','<section class="rtt-mp-sec amx rtt-mp-rally" id="rally" aria-labelledby="rally">',1)
assert 'rtt-free' in rally and 'coloring-pages' in rally and 'cdn-cgi' not in rally

before='''<section class="rtt-mp-sec amx" id="before" aria-labelledby="amx-before-h"><h2 id="amx-before-h">Know before you go</h2>
<div class="amx-depots"><div><h3>The depot</h3><p>507 Mulberry Street, North Judson, IN 46366, in Starke County. Tickets, the gift shop and restrooms are here, and every train boards here. Mail goes to P.O. Box 75, North Judson; the depot phone is (574) 896-3950.</p><a class="amx-link" href="https://www.google.com/maps/search/?api=1&amp;query=Hoosier%20Valley%20Railroad%20Museum%2C%20507%20Mulberry%20Street%2C%20North%20Judson%2C%20IN%2046366" target="_blank" rel="noopener">Directions<span class="rtt-sr"> (opens in a new tab)</span></a></div><div><h3>Central time</h3><p>North Judson keeps Chicago time. Driving from South Bend, Fort Wayne, Lafayette or Indianapolis, you are on Eastern, so an 11:30 train leaves at 12:30 by your clock.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Arrive 30 minutes early.</b> Late boarding is not allowed, and trains run rain or shine.</li><li><b>Use the depot restrooms first.</b> None work on the train; on busy days the museum adds portable toilets.</li><li><b>Snacks are fine.</b> Food and drinks may come aboard. Alcohol and smoking are not allowed on the train or the grounds.</li><li><b>Leave pets at home.</b> Service dogs are welcome.</li><li><b>Bring a jacket and a camera.</b> The open-air car is breezy, and the yard is all outdoors.</li><li><b>Plan about two hours</b> for the ride, the depot and gift shop, and a walk around the equipment.</li><li><b>Join the museum&rsquo;s email list.</b> It sometimes sends coupon codes for rides.</li></ul></section>'''

i=OLD.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">'); j=OLD.find('</section>',i)+10
photos=OLD[i:j].replace('class="hvx hvx-ig"','class="amx-ig"').replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos"><h2 id="photos">','<section class="rtt-mp-sec amx" id="photos" aria-labelledby="amx-photos-h"><h2 id="amx-photos-h">')
i=OLD.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">'); j=OLD.find('</section>',i)+10
near=OLD[i:j]
i=OLD.find('<div class="rtt-route-more">'); j=OLD.find('<details class="rtt-post__box rtt-mu-src">')
more_claim=OLD[i:j]; assert 'Work or volunteer' in more_claim
i=j; j=OLD.find('</details>',i)+10
src=OLD[i:j].replace('<li><a href="https://en.wikipedia.org/','<li><a href="https://fareharbor.com/embeds/book/hoosiervalley/" target="_blank" rel="noopener">The museum&rsquo;s FareHarbor ticket pages<span class="rtt-sr">(opens in a new tab)</span></a></li><li><a href="https://en.wikipedia.org/',1)
SHIMG='https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_fill,ar_4:3,w_800/Rally_Takes_The_Train_Page_8.png'
share=f'''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="{SHIMG}" alt="" width="800" height="600" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Know a family who would love this?</h2><p>Every Hoosier Valley train, date and fare, in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'''+''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms","email") else ""} href="#">{l}</a>' for k,l in [("sms","Text"),("whatsapp","WhatsApp"),("facebook","Facebook"),("pinterest","Pinterest"),("email","Email"),("x","X"),("threads","Threads"),("bluesky","Bluesky"),("reddit","Reddit"),("linkedin","LinkedIn")])+'</div></div></aside>'

i=OLD.find('<h2 id="faq">'); j=OLD.find('</div>',OLD.find('<div class="rtt-post__faq">'))
# faq block ends after last </details></div>
j=OLD.find('</details></div>',i)+len('</details></div>')
faq=OLD[i:j]; assert faq.count('<details id="faq-')==10
back=re.search(r'<nav class="rtt-route-crumb"[\s\S]*?</nav>',OLD).group(0)

ld=json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>',OLD).group(1))
for n in ld['@graph']:
    t=n.get('@type'); ts=t if isinstance(t,list) else [t]
    if 'Museum' in ts:
        n['additionalProperty']=[{"@type":"PropertyValue","name":"Hours as posted","value":"Saturdays 9 am to 3 pm Central time in the excursion season (from May 9 in 2026)"},
          {"@type":"PropertyValue","name":"Santa Train 2026","value":"Saturdays December 12 and 19, 2026, at 10 am, 12 pm, 2 pm, 4 pm and 6 pm Central; coach $30 adults, $25 ages 3 to 15; economy coach $25 and $20; ages 0 to 2 free on a lap"},
          {"@type":"PropertyValue","name":"Excursion fares","value":"Adults (16+) $14, ages 3 to 15 $10, ages 0 to 2 free on a lap"},
          {"@type":"PropertyValue","name":"Easter and Pumpkin Train fares","value":"Coach $20 adults, $15 ages 3 to 15; first class N&W 300 $35; Monon Lynne lounge $25, private room $80"},
          {"@type":"PropertyValue","name":"Time to plan","value":"About 2 hours"}]
        n['priceRange']="$10 to $35"
    if 'WebPage' in ts: n['dateModified']='2026-12-08'; n['lastReviewed']='2026-12-08'
    if 'BlogPosting' in ts: n['dateModified']='2026-12-08'
LD='<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False).replace('</','<\\/')+'</script>'

CSS=open(AM+'style.css').read().strip()
EXTRA='''<style id="amx-hv">
.amx-jn-l text{font:800 13px "Nunito",sans-serif;fill:#231c19;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round}
.amx-jn-hub{font:800 13px "Nunito",sans-serif;fill:#fff}
.amx-ig{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px;align-items:start}
.amx-ig .instagram-media{min-width:0!important;width:100%!important;margin:0!important}
.rtt-post.rtt-post .amx-cars .amx-roster dt span{color:var(--pine)}
</style>'''
JS=open(AM+'script.js').read()
rep=[('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}','NAMES={"easter":"Easter Trains","pumpkin":"Pumpkin Trains","summer":"Summer and Ice Cream Trains","santa":"Santa Train 2027"}'),
 ('museums/arkansas-and-missouri-railroad-springdale"','museums/'+SLUG+'"'),
 ('T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"','T="Hoosier Valley Railroad Museum: Santa, Pumpkin and Easter trains in North Judson, Indiana"'),
 ('museum:"arkansas-missouri"','museum:"hoosier-valley"'),
 ('city:"Springdale"','city:"North Judson"'),('state:"Arkansas"','state:"Indiana"'),
 ('b.set("city","Springdale")','b.set("city","North Judson")'),
 ('"gate_version","amx-1"','"gate_version","amx-hoosier-1"'),('b.set("season","2027")','b.set("season","2027")'),
 ('"ride_id","ar-springdale"','"ride_id","in-north-judson"'),('"railroad","Arkansas & Missouri Railroad"','"railroad","Hoosier Valley Railroad Museum"'),
 ('b.set("town","Springdale")','b.set("town","North Judson")'),('b.set("state","Arkansas")','b.set("state","Indiana")'),
 ('ride:"ar-springdale"','ride:"in-north-judson"'),('item_id:"arkansas-missouri"','item_id:"hoosier-valley"'),
 ('"The trips, cars and fares for the A&M train: "','"Every Hoosier Valley train, date and fare: "'),
 ('reddit:"https://www.reddit.com/submit?url="+u+"&title="+t,','reddit:"https://www.reddit.com/submit?url="+u+"&title="+t,linkedin:"https://www.linkedin.com/sharing/share-offsite/?url="+u,'),
 ('if(document.readyState==="loading")','var ig=document.querySelector(".amx-ig");if(ig){var go=function(){if(window.__hvxIg)return;window.__hvxIg=1;if(window.instgrm&&instgrm.Embeds){instgrm.Embeds.process();return}var s=document.createElement("script");s.async=true;s.src="https://www.instagram.com/embed.js";document.body.appendChild(s)};if("IntersectionObserver"in window){var io=new IntersectionObserver(function(en){if(en[0].isIntersecting){io.disconnect();go()}},{rootMargin:"600px"});io.observe(ig)}else go()}\nif(document.readyState==="loading")'),
]
for a,b in rep:
    n=JS.count(a); assert n>=1,(a,n); JS=JS.replace(a,b)
JS=JS.replace('if(window.__amx)return;window.__amx=1;','if(window.__amxHv)return;window.__amxHv=1;')
font='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
mid=OLD[i2-0:i2]  # nothing
pre=OLD[OLD.find('<!-- /rtt-post'):i2]  # Fraunces link + section-bg script, kept
NEW=(head.replace(pre,'')+pre+'<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">'+toc+santa+story+yard+trips+seats+year+kids+rally+before+photos+near+more_claim+share+src+faq+back+LD+'</div>\n'
     +S1+'\n'+font+CSS+'\n'+EXTRA+'\n'+JS+'\n'+tail)
open(W+'new.html','w').write(NEW)
FAQ=re.findall(r'<summary>(.*?)</summary><p>(.*?)</p>',faq)
fq=[n for n in ld['@graph'] if n.get('@type')=='FAQPage'][0]
strip=lambda s: H.unescape(re.sub(r'<[^>]+>','',s))
assert [strip(q) for q,a in FAQ]==[q['name'] for q in fq['mainEntity']]
txt=re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>',' ',NEW);txt=H.unescape(re.sub(r'<[^>]+>',' ',txt))
print('words',len(txt.split()),'bytes',len(NEW))
body_txt=re.sub(r'<(script|style)\b[\s\S]*?</\1>','',NEW).replace('<!--','')
print('bad',[w for w in ['—','–','!',' magical','Magical'] if w in re.sub(r'<!--[\s\S]*?-->','',body_txt)])
