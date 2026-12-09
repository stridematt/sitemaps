import json, re, html as H
SLUG='hawaiian-railway-society-ewa-beach'
U='https://www.rallytakesthetrain.com/museums/'+SLUG
W='/home/claude/museum-work/'+SLUG+'/'
OLD=open(W+'orig.html').read()
AM=open(W+'am.html').read()
CSS=re.search(r'<style id="amx-css">[\s\S]*?</style>',AM).group(0)
NT='<span class="rtt-sr"> (opens in a new tab)</span>'
def ext(href,label,cls='amx-link'): return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
FHQ='?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
def fh(path,label,key,cls='amx-btn amx-btn--go'):
    return f'<a class="{cls}" href="https://fareharbor.com/embeds/book/hawaiianrailway/items/{path}{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{label}{NT}</a>'
def slot(pk,av,label,key):
    return f'<a class="amx-chip" href="https://fareharbor.com/embeds/book/hawaiianrailway/items/{pk}/availability/{av}/book/{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{label}{NT}</a>'
def alert(key,label): return f'<button type="button" class="amx-link" data-amx-alert="{key}">{label}</button>'
FS='https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:1200/'
SQ='https://images.squarespace-cdn.com/content/v1/68c4d7930c996e31b5bd6083/'
XPAGE='/christmas-train-rides/hawaii/hawaiian-railway-society-holiday-express-ewa-beach'

# ---------- top block: verbatim except dated lines and the book promos ----------
i_end=OLD.find('<div class="rtt-mp-adult"><!-- /rtt-post: flip book sits outside the article styles -->')
assert i_end>0
top=OLD[:i_end]
def rep(a,b,cnt=1):
    global top
    assert top.count(a)==cnt,(a[:60],top.count(a)); top=top.replace(a,b)
k0=top.find('<div class="kz-rally">'); k1=top.find('<details class="kz-src">',k0)
seg=top[k0:k1]; assert 'I ride a train in my book' in seg
seg2=seg.replace('<h2 data-say>I ride a train in my book, too!</h2>','<h2 data-say>Color the Hawaiian Railway trains at home</h2>')
a='<p data-say>In my book, I take my very first train ride to visit my grand-paw-rents, and Dad gives me a boost up the big train steps. On Oahu, this train rolls slowly from Ewa all the way to the ocean at Kahe Point, while a narrator tells stories along the way. Download my Hawaiian Railway Society coloring book to keep exploring at home!</p>'
assert a in seg2
seg2=seg2.replace(a,'<p data-say>On Oahu, this train rolls slowly from Ewa all the way to the ocean at Kahe Point, while a narrator tells stories along the way. Kelsey made a coloring book just for this railway, so print it out and color the open-air cars, the parlor car and the engines at home.</p>')
seg2=seg2.replace('<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL" target="_blank" rel="noopener">Get the book</a>','')
seg2=seg2.replace('src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791839258/Rally_Takes_The_Train_Page_10.png" alt="Watercolor of a conductor in a blue suit shaking Rally&#x27;s paw on the train"',
 'src="'+SQ+'b19c0f97-61c4-4b93-9945-262c2bd0bf6b/DSCF0725.jpg?format=750w" alt="A yellow and black Hawaiian Railway diesel numbered 302 pulling open-air cars under big shade trees" style="object-fit:cover"')
assert 'amazon' not in seg2.lower() and 'my book' not in seg2 and 'coloring book' in seg2 and 'Rally_Takes' not in seg2
top=top[:k0]+seg2+top[k1:]
m=re.search(r'<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791348614/Rally_Takes_The_Train.jpg"[^>]*>',top)
top=top[:m.start()]+'<img src="https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:672/JQULoeAQSea01qelrRrP" alt="The little red Ewa 1 steam engine on display at the Ewa station, with visitors on a bench beside it" width="336" height="336" style="object-fit:cover" loading="lazy">'+top[m.end():]
rep('Updated November 2, 2026 &middot; 14 min read','Updated December 8, 2026 &middot; 15 min read')
rep('Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.','Hours from the society&rsquo;s website and fares from its FareHarbor booking pages, checked December 8, 2026. Confirm before you go.')
assert 'amazon.com' not in top.lower() and 'rtt-s1' not in top and 'Rally_Takes_The_Train' not in top

# ---------- Christmas ----------
XN=[('Fri, Nov. 27','ran'),('Sat, Nov. 28','ran'),('Fri, Dec. 4','ran'),('Sat, Dec. 5','ran'),('Fri, Dec. 11','sold out'),('Sat, Dec. 12','sold out'),('Fri, Dec. 18','sold out'),('Sat, Dec. 19','sold out')]
nights=''.join(f'<li class="hrx-n{" hrx-n--past" if s=="ran" else ""}"><b>{d}</b><span>7 pm &middot; {s}</span></li>' for d,s in XN)
DAY=[('Wed, Dec. 9',[(1750754901,'1 pm')]),('Sat, Dec. 12',[(1750755034,'12 pm'),(1750755039,'3 pm')]),('Sun, Dec. 13',[(1750754800,'1 pm'),(1750754809,'3 pm')]),('Wed, Dec. 16',[(1750754903,'1 pm')]),('Sat, Dec. 19',[(1750755043,'12 pm'),(1750755047,'3 pm')]),('Sun, Dec. 20',[(1750754812,'1 pm'),(1750754816,'3 pm')]),('Wed, Dec. 23',[(1750754905,'1 pm')]),('Sat, Dec. 26',[(1750755051,'12 pm'),(1750755055,'3 pm')]),('Sun, Dec. 27',[(1750754820,'1 pm'),(1750754826,'3 pm')]),('Wed, Dec. 30',[(1750754908,'1 pm')])]
dayrows=''.join(f'<li><b>{d}</b><span class="hrx-chips">'+''.join(slot(631604,av,t,'standard-december') for av,t in sl)+'</span></li>' for d,sl in DAY)
xmas=f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="hrx-xmas-h"><h2 id="hrx-xmas-h">The Holiday Express: lights on the Ewa line</h2>
<p>Once a year the society strings hundreds of lights over its open-air cars and runs the line after dark. The Holiday Express is a 90-minute evening ride with no stops, a live narrator keeping the holiday mood going, families welcome in their pajamas, and a very special guest waiting back at the Ewa station when the train pulls in. In 2026 it runs on <b>Friday and Saturday nights from November 27 to December 19</b>, boarding at 6:50 pm for a 7 pm departure, and the society&rsquo;s home page now carries one line in capitals: the 2026 Holiday Express is <b>sold out</b>.</p>
<div class="hrx-xgrid"><figure class="amx-ph"><img src="https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:900/K0uI2fKRpCW1U096t6Fj" width="900" height="1200" alt="The canopy of a Hawaiian Railway open-air car outlined in strings of colored Christmas lights against the night sky" loading="lazy" decoding="async"><figcaption>The lit cars on a Holiday Express night. <span>Photo: Hawaiian Railway Society</span></figcaption></figure>
<div><h3 class="amx-h3">Every holiday seat is spoken for</h3>
<ul class="hrx-nights" role="list">{nights}</ul>
<p>Tickets were $25 for everyone 2 and up, with lap children 23 months and under free, on the society&rsquo;s 2026 listing. Seats on the train are first come, first served.</p>
<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{XPAGE}">Our Holiday Express ride page</a>{fh("765161/","Check FareHarbor for a returned seat","holiday-express","amx-link")}</div></div></div>
<h3 class="amx-h3">If you are holding Holiday Express tickets</h3>
<ul class="amx-dos" role="list"><li><b>Pick up paper tickets first.</b> The FareHarbor booking notes say riders need their physical tickets from the office to board. Check-in starts at 5:45 pm, boarding at 6:50 pm, and the train leaves at 7.</li><li><b>Use the station restrooms.</b> There is no bathroom on the train and no Ko Olina stop on this ride.</li><li><b>Snacks and drinks are welcome aboard.</b> No animals, and no alcohol or drugs anywhere on the property. Every child rides with an adult.</li><li><b>Bring a light layer.</b> The cars are open to the evening air.</li><li><b>Changing plans?</b> The listing allows cancellation for a full refund up to 7 days before your night: call the office at (808) 681-5461 and leave a message if no one picks up. That is also how a seat can reappear online.</li></ul>
<h3 class="amx-h3">Daytime trains through Christmas week</h3>
<p>The regular two-hour narrated ride keeps running all December, and on December 8 FareHarbor still listed every one of these departures as bookable. Each time below opens that exact train.</p>
<ul class="amx-cal hrx-days" role="list">{dayrows}</ul>
<ul class="amx-dos" role="list"><li><b>No trains on Christmas Day.</b> It falls on a Friday, and the regular schedule is Wednesday, Saturday and Sunday.</li><li><b>Parlor Car 64</b> makes its December trip on Sunday, December 13, and every seat is sold; the next one on FareHarbor is Sunday, January 10, 2027, at 1 pm.</li><li><b>More holiday ideas on Oahu:</b> our <a href="/christmas-events/hawaii">Christmas events for kids in Hawaii</a> and the <a href="/blog/christmas-train-ride-hawaii">Hawaii Christmas train guide</a>. {alert("holiday","Get one email when the 2027 Holiday Express goes on sale")}</li></ul>
<p class="amx-note">Holiday Express dates, times and rules come from the society&rsquo;s home page, its holiday flyer and the FareHarbor listing; daytime departures from the FareHarbor calendar. Checked December 8, 2026.</p></section>'''

# ---------- story ----------
SVG='''<figure class="amx-prof" id="hrx-map" aria-labelledby="hrx-map-c"><svg viewBox="0 0 440 210" role="img" aria-labelledby="hrx-map-t hrx-map-d"><title id="hrx-map-t">Sketch of the Hawaiian Railway Society line on Oahu</title><desc id="hrx-map-d">Not to scale. Trains leave the Ewa station on Renton Road and run west on the old Oahu Railway and Land Company right of way, about 6.5 miles of restored track, past Ko Olina, where most rides make a snack stop, to Kahe Point at the ocean. Beyond Kahe Point the historic right of way continues toward Nanakuli but is not yet restored.</desc>
<path d="M40 70 C120 70 170 90 230 120 S330 160 360 160" fill="none" stroke="#231c19" stroke-width="5"/><path d="M40 70 C120 70 170 90 230 120 S330 160 360 160" fill="none" stroke="#f8f4ee" stroke-width="1.5" stroke-dasharray="6 9"/>
<path d="M360 160 C390 160 410 150 425 135" fill="none" stroke="#9a8f86" stroke-width="3" stroke-dasharray="3 7"/>
<path d="M300 200 C330 176 380 176 440 186 V210 H300z" fill="#cfe3e6"/>
<circle cx="40" cy="70" r="10" fill="#8c1005"/><circle cx="265" cy="138" r="8" fill="#b8862a"/><circle cx="360" cy="160" r="10" fill="#1f3326"/>
<g class="amx-svg-l"><text x="40" y="48" text-anchor="start">Ewa station</text><text x="40" y="100">Renton Rd</text><text x="250" y="120" text-anchor="end">Ko Olina snack stop</text><text x="360" y="140" text-anchor="middle">Kahe Point</text><text x="425" y="124" text-anchor="end">to Nanakuli</text><text x="150" y="160" text-anchor="middle">6.5 miles, about 15 mph</text></g></svg>
<figcaption id="hrx-map-c">The ride runs out to the ocean and back in about two hours. Dotted past Kahe Point: right of way still waiting for a bridge. Sketch, not to scale.</figcaption></figure>'''
story=f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="hrx-story-h"><h2 id="hrx-story-h">The engine children climbed on</h2>
<p>Hawaii once ran on rails. Seven public common carrier railroads operated on four islands, 47 sugar plantations kept private lines with one to nine locomotives each, the military had its own system, and trains ran on every island except Niihau and Kahoolawe. On Oahu the big one was the Oahu Railway &amp; Land Company, the OR&amp;L, founded by Benjamin F. Dillingham: three-foot narrow gauge track that hauled plantation sugar and carried passengers along the Leeward coast, with its engines kept at the Iwilei Roundhouse from 1908 to 1959. In World War II its 4-6-0 ten-wheelers like engine 85, built in 1910, handled most of the passenger runs, and heavier 2-8-2 Mikados such as engine 80, built in 1926, worked the line too.</p>
<p>By 1970 most of that was gone. That year the Waialua Agricultural Company, WACO, decided to scrap its Baldwin 0-6-2T locomotive No. 6, which sat outside its headquarters so rusted that it had become a hazard to the local kids who played on it. A rail enthusiast named John Knaus asked the plantation manager, Bill Paty, to let him save it instead, then asked his own boss, Captain Henry Davies of the Naval Ammunition Depot at Lualualei, for room in the only locomotive shop left on Oahu. Both said yes.</p>
<h3 class="amx-h3">Eighty-four Sundays</h3>
<p>On August 22, 1970, Knaus, Nick Carter, Luman Wilcox and Ken Peale met at a restaurant to start a local chapter of the National Railway Historical Society, and 13 of the 15 people at the next meeting signed up. On February 17, 1971, a plantation trailer carried WACO 6 to Lualualei while Waialua Elementary School students saw it off. The engine pulled in help: a boilermaker, Dave Griner; a welder, Dick Marshall; a machinist, Bob Haney; and others. After 84 Sundays of work, a ceremony on November 25, 1972, dedicated the restored engine. Members renamed the group the Hawaiian Railway Society in December 1973, WACO 6 went onto the State and National Registers in 1974, and in 1975 the surviving OR&amp;L right of way from Fort Weaver Road to Nanakuli joined the National Register of Historic Places, which is why the society calls its line a registered national and state historic site.</p>
<h3 class="amx-h3">A dollar a year beside the old right of way</h3>
<p>When rail work ended at Lualualei, the society needed a new base. It found land beside the old OR&amp;L line that belonged to the Campbell Estate, rented for $1 a year, and between October 1978 and January 1979 the Army&rsquo;s 84th Engineers moved everything to the Ewa yard: two 45-ton and one 65-ton Whitcomb diesels, a gondola, two tank cars and a string of boxcars the Navy had donated. An Act of Congress had already sent a 25-ton General Electric diesel and ex-Army flat cars, and Bishop Museum handed over OR&amp;L locomotives 6 and 12 with two passenger cars, a boxcar and a flat car. Of roughly 12 miles of right of way left, about 7 are usable and 6.5 are restored for rides today; the next stretch needs another bridge, which the society calls worth the effort because that track runs right along the ocean.</p>
{SVG}
<h3 class="amx-h3">The last OR&amp;L engines</h3>
<p>Every OR&amp;L steam locomotive that still exists belongs to the society, and so does Dillingham&rsquo;s own car.</p>
<ul class="amx-cal" role="list"><li><b>No. 6, 1889</b><span>Kauila, a Baldwin 0-4-0 later rebuilt as an 0-4-2, the first locomotive the OR&amp;L ever ran.</span></li><li><b>Car 64, 1900</b><span>Built for founder Benjamin F. Dillingham to entertain Hawaiian royalty and visiting dignitaries. Restored, and open to riders on the second Sunday of each month.</span></li><li><b>No. 85, 1910</b><span>An ALCO 4-6-0, one of the 34-ton ten-wheelers that carried most wartime passengers, and the only OR&amp;L road locomotive left anywhere. The society&rsquo;s most recent big acquisition.</span></li><li><b>No. 12, 1912</b><span>An ALCO 0-6-0 switcher with a slope-back tender, the last OR&amp;L steam engine in service.</span></li><li><b>Today</b><span>Three vintage diesels restored to run, several steam engines cosmetically restored, and the little red Ewa 1 engine parked for photos. The society now belongs to the Association of Railroad Museums.</span></li></ul>
<figure class="amx-ph"><img src="{FS}1joi06MbS4W6FNwUgaAS" width="1200" height="876" alt="Black and white photo of a crowded OR&amp;L passenger train stopped on the rocky Leeward shore below steep mountains, riders standing by the water" loading="lazy" decoding="async"><figcaption>The OR&amp;L&rsquo;s first excursion after World War II, on the Leeward coast near Arch Rock, south of Kaena Point. <span>Photo: Hawaiian Railway Society collection</span></figcaption></figure>
</section>'''

VIDEO=re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">[\s\S]*?</section>',OLD).group(0)
assert 'HUW8SZExpHQ' in VIDEO
PHOTOS=re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">[\s\S]*?</section>(?=\n?<aside class="rtt-mp-unique)',OLD).group(0)
assert PHOTOS.count('<figure')>=15
ONLY=re.search(r'<aside class="rtt-mp-unique rtt-rv" aria-labelledby="only-here">[\s\S]*?</aside>',OLD).group(0)

# ---------- rides ----------
def trip(n,unit,title,k,body,act):
    return f'<li class="amx-trip"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3><p class="amx-trip__k">{k}</p><p>{body}</p><div class="amx-trip__act">{act}</div></div></li>'
rides=f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="hrx-rides-h"><h2 id="hrx-rides-h">Three ways to ride from Renton Road</h2>
<p>Regular trains run on Wednesdays, Saturdays and Sundays, and on weekdays the railway also takes charter groups. On the current FareHarbor calendar that means Wednesday at 1 pm, Saturday at noon and 3 pm, and Sunday at 1 pm and 3 pm. Every ride is the same stretch of Leeward Oahu at about 15 miles an hour, the Waianae Mountains on one side, the ocean at Kahe Point at the turnaround.</p>
<ol class="amx-list" role="list">
{trip(2,"hours","The Standard Ride","Wednesday 1 pm, Saturday noon and 3 pm, Sunday 1 and 3 pm","A fully narrated round trip in the open-air cars, with stories of the plantation days, the OR&amp;L and the landmarks you pass. Every departure except Sunday at 1 pm makes a snack stop in Ko Olina. The cars have a wheelchair lift. The society&rsquo;s website lists pickup in Ewa Beach or Ko Olina; a separate Ko Olina pickup listing on FareHarbor (92-1047 Olani Street, Kapolei) showed no open dates for December or January when we checked, so call before planning on it.",fh("631604/","Book the Standard Ride","standard"))}
{trip(1,"Sunday a month","Parlor Car 64","Second Sunday of each month","The premium seat: the restored private car built in 1900 for Benjamin F. Dillingham. The society says seats sell out months in advance and asks riders to call to book; FareHarbor also lists the January 10, 2027 trip at 1 pm.",fh("631610/","Parlor Car 64 on FareHarbor","parlor")+alert("parlor","Alert me to new Parlor Car dates"))}
{trip(7,"days a week","Private charters and parties","Any day, by arrangement","Your group gets its own two-hour ride along the Leeward side, shaped around a birthday, a company outing or a family reunion. Email rides@hawaiianrailway.com with a date, time and head count, or call (808) 681-5461.",ext("mailto:rides@hawaiianrailway.com?subject=Private%20charter","Email about a charter"))}
</ol>
<figure class="amx-ph"><img src="{SQ}4452f2d4-da01-43ea-943d-fabd5e18f225/Railway+Ko+Olina.jpg?format=1500w" width="1500" height="1000" alt="A blue and white Hawaiian Railway diesel locomotive on the track between green lawns and shade trees near Ko Olina" loading="lazy" decoding="async"><figcaption>One of the restored diesels, in a photo the society files under Ko Olina. <span>Photo: Hawaiian Railway Society</span></figcaption></figure>
<h3 class="amx-h3">Back at the station</h3>
<ul class="amx-dos" role="list"><li><b>The Toy Train Museum.</b> Built from Peter Caderas&rsquo;s personal collection, it took three years and more than 5,000 volunteer hours. Free, donations welcome. Open Wednesday 12 to 1 pm, Saturday 11 am to 3 pm (closed for lunch 12 to 1) and Sunday 12 to 3 pm (closed 1 to 2).</li><li><b>Ewa 1 and WACO 6.</b> Pose with the little red Ewa 1 engine, and look for the locomotive that started the society in 1970.</li><li><b>The Gratitude Train boxcar,</b> painted in shields and a red, white and blue stripe, sits in the yard; the society&rsquo;s own photo labels it simply Gratitude Train.</li><li><b>The diesels and restoration projects.</b> Photos with the engines are welcome. For a look before you go, the society links a 360 degree virtual tour on its website.</li></ul>
<p class="amx-note">Ride times from the FareHarbor calendar and ride details from the society&rsquo;s home and history pages, checked December 8, 2026.</p></section>'''

fares=f'''<section class="rtt-mp-sec amx" id="fares" aria-labelledby="hrx-fares-h"><h2 id="hrx-fares-h">Fares, kama&rsquo;aina rates and lap riders</h2>
<p>Hawaii residents, military and first responders pay a little less on the Standard Ride, with valid ID shown at check-in. Infants under 2 ride free.</p>
<div class="amx-tbl"><table><caption class="rtt-sr">Hawaiian Railway Society Standard Ride fares, December 2026</caption><thead><tr><th scope="col">Rider</th><th scope="col">Standard</th><th scope="col">Kama&rsquo;aina, military, first responders</th><th scope="col">Under 2</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><th scope="row">Adults 13 to 61</th><td>$20</td><td>$18</td><td>$0</td><td>Two-hour narrated round trip, Ewa to Kahe Point.</td></tr>
<tr><th scope="row">Seniors 62+</th><td>$15</td><td>$13</td><td>$0</td><td>ID needed for the resident, military and first responder rate.</td></tr>
<tr><th scope="row">Children 2 to 12</th><td>$15</td><td>$13</td><td>$0</td><td>Infants under 2 need no paid ticket.</td></tr>
</tbody></table></div>
<ul class="amx-dos" role="list"><li><b>Parlor Car 64: $35.</b> The society&rsquo;s premium ride price, second Sundays only.</li><li><b>Holiday Express 2026: $25</b> for ages 2 and up, lap children 23 months and under free. Sold out this year.</li><li><b>Toy Train Museum: free,</b> with a donation box.</li><li><b>Charters:</b> priced by the group; ask rides@hawaiianrailway.com.</li></ul>
<p class="amx-note">Standard fares read from the FareHarbor booking page for the December 12 noon train and the Parlor Car price from the society&rsquo;s home page, checked December 8, 2026.</p></section>'''

year='''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="hrx-year-h"><h2 id="hrx-year-h">The Ewa calendar</h2>
<p>The railway does not post a full year ahead. Regular trains run every Wednesday, Saturday and Sunday, and FareHarbor opens dates about a month or two out; the two seasonal trains are announced on the home page and on Facebook and Instagram, and both are family favorites that sell out.</p>
<ul class="amx-cal" role="list"><li><b>Every week</b><span>Standard Ride, Wednesday, Saturday and Sunday</span></li><li><b>Second Sunday, monthly</b><span>Parlor Car 64</span></li><li><b>October</b><span>Halloween Train Ride</span></li><li><b>Early November</b><span>Holiday Express booking opened November 2 in 2026</span></li><li><b>Late November to mid December</b><span>Holiday Express, Friday and Saturday nights</span></li><li><b>Any day</b><span>Private charters and parties</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="hrx-alert-h"><h3 id="hrx-alert-h">Hear first when Ewa opens its next special trains</h3><p>Tick what you would ride. When the society puts tickets up, we send one short note per train, so the holiday seats do not go before you see them.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="holiday" checked><span>Holiday Express 2027</span></label><label><input type="checkbox" name="s" value="halloween"><span>Halloween Train Ride</span></label><label><input type="checkbox" name="s" value="parlor"><span>Parlor Car 64 Sundays</span></label><label><input type="checkbox" name="s" value="charter"><span>Charter openings</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me when</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family train guide, not by the Hawaiian Railway Society. Just the trains you picked; one click unsubscribes you.</p><p class="amx-alert__ok" hidden></p></form></section>'''

kids='''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="hrx-kids-h"><h2 id="hrx-kids-h">Which ride for which keiki</h2>
<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free on the Standard Ride and in a lap on the Holiday Express. Two hours is long for a baby, so a Saturday noon train that lands near nap time can help or hurt; you know your child.</span></li><li><b>Ages 2 to 5</b><span>The Toy Train Museum first, then a short wander past the engines and Ewa 1 for photos. On the ride, the Ko Olina snack stop breaks up the trip, so skip the Sunday 1 pm train, which has none.</span></li><li><b>Ages 6 to 10</b><span>The narrated Standard Ride, the ocean at Kahe Point and the Holiday Express in pajamas, if you can get seats next year.</span></li><li><b>Older kids and history fans</b><span>Parlor Car 64, a real royal-era car, and the society&rsquo;s own restoration videos; the WACO 6 episode is above.</span></li></ul>
<p>Pack water, sunscreen, hats and something for the return leg; the open-air cars are shaded but the Leeward sun is strong. Before you go, the kids&rsquo; version of this page (For kids, at the top) has train cards, an engine lab, a time machine, a quiz and a hunt, and Kelsey&rsquo;s Hawaiian Railway Society coloring book is free to print from the button near the top.</p></section>'''

MAP='https://www.google.com/maps/search/?api=1&amp;query=Hawaiian%20Railway%20Society%2C%2091-1001%20Renton%20Rd%2C%20Ewa%20Beach%2C%20HI%2096706'
before=f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="hrx-before-h"><h2 id="hrx-before-h">Before you turn off Renton Road</h2>
<div class="amx-depots"><div><h3>Station and tickets</h3><p>91-1001 Renton Rd, Ewa Beach, HI 96706. Take H-1 west to exit 5A (Ewa), stay on Hwy 76 south for about 2 1/2 miles, turn right on Renton Road at the Hele gas station, go about 1 1/2 miles, then turn left onto a small lane; the entrance is on your right, through the fence. The society&rsquo;s site also links a shuttle service, Tomo Tours Hawaii.</p>{ext(MAP,"Directions")}</div><div><h3>Office and questions</h3><p>(808) 681-5461, info@hawaiianrailway.com, or rides@hawaiianrailway.com for rides and charters. Office hours on the home page: Tuesday, Wednesday and Friday 9 am to 3 pm, Saturday and Sunday 9 am to 5 pm, closed Monday and Thursday. The About page lists 11 am to 5 pm daily, so call before a drop-in.</p><a class="amx-link" href="https://fareharbor.com/embeds/book/hawaiianrailway/items/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>All rides on FareHarbor{NT}</a></div></div>
<figure class="amx-ph"><img src="{SQ}5bb910ff-de72-4a74-8207-325cebbcfeeb/DSCF9745.jpg?format=1500w" width="1500" height="1000" alt="Green open-air passenger cars with white roofs and boarding steps waiting at the Ewa platform" loading="lazy" decoding="async"><figcaption>The open-air cars at the platform; a wheelchair lift is available. <span>Photo: Hawaiian Railway Society</span></figcaption></figure>
<ul class="amx-dos" role="list"><li><b>Plan about 2.5 to 3 hours</b> with check-in, the ride and the Toy Train Museum.</li><li><b>Check your ticket for the pickup point,</b> Ewa Beach or Ko Olina.</li><li><b>No animals and no alcohol</b> on the grounds or the trains.</li><li><b>Book Parlor Car 64 early;</b> it sells out months ahead.</li><li><b>Wheelchair users:</b> the open-air cars have a lift; call ahead so the crew is ready.</li></ul></section>'''

people='''<section class="rtt-mp-sec amx" id="people" aria-labelledby="hrx-people-h"><h2 id="hrx-people-h">Welders, narrators and gardeners</h2>
<p>The Hawaiian Railway Society is an education and restoration focused 501(c)(3) nonprofit, and the society credits its hundreds of loyal volunteers with making sure Hawaii&rsquo;s rail history is never forgotten. They run the trains, narrate, rebuild cars, lay track and tend the grounds, and the society always needs more help with general restoration, landscaping and welding. Write to volunteers@hawaiianrailway.com to join in, or restoration@hawaiianrailway.com to work on equipment. Memberships and donations fund the restoration, and every ride ticket helps too.</p></section>'''

near=re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>',OLD).group(0)
near=near.replace('<h2 id="nearby">More island rail history</h2>','<h2 id="nearby">Rail history on the neighbor islands</h2>')
assert 'rtt-mp-near' in near and 'neighbor islands' in near

share=f'''<aside class="amx amx-share" aria-labelledby="hrx-share-h" data-ke-skip><img src="{FS}cU97D7tnRgyp0gQvDXpK" alt="" width="1200" height="800" loading="lazy" decoding="async"><div><h2 id="hrx-share-h">Planning a family day in Ewa?</h2><p>Send the December times, the kama&rsquo;aina fares and the Renton Road directions to whoever is coming along.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'''+''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms","email") else ""} href="#">{l}</a>' for k,l in [("sms","Text"),("whatsapp","WhatsApp"),("facebook","Facebook"),("pinterest","Pinterest"),("email","Email"),("x","X"),("threads","Threads"),("bluesky","Bluesky"),("reddit","Reddit")])+'</div></div></aside>'

MORE=OLD[OLD.find('<div class="rtt-route-more">'):OLD.find('<details class="rtt-post__box rtt-mu-src">')]
assert 'rtt-mp-claim' in MORE and 'amazon' not in MORE.lower() and 'coloring-pages' not in MORE

src='<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'+''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h,t in [
 ("https://www.hawaiianrailway.com/","Hawaiian Railway Society official website"),
 ("https://www.hawaiianrailway.com/history","History of the Hawaiian Railway Society"),
 ("https://www.hawaiianrailway.com/about","About, hours and directions"),
 ("https://fareharbor.com/embeds/book/hawaiianrailway/items/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes","Hawaiian Railway Society rides on FareHarbor"),
 ("https://fareharbor.com/embeds/book/hawaiianrailway/items/765161/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes","2026 Holiday Express Train Ride on FareHarbor"),
 ("https://www.facebook.com/hawaiianrailwaysociety","Hawaiian Railway Society on Facebook"),
 ("https://www.instagram.com/hawaiianrailway/","Hawaiian Railway Society on Instagram"),
 ("https://www.youtube.com/channel/UC3LCP5LYHU4D9rI2zVp-xIA","Hawaiian Railway Society on YouTube"),
 ("https://www.tripadvisor.com/Attraction_Review-g60645-d526141-Reviews-Hawaiian_Railway-Ewa_Beach_Oahu_Hawaii.html","Hawaiian Railway Society on Tripadvisor")])+'</ul><p>Rides, fares, hours and policies come from the society&rsquo;s own pages and FareHarbor listings; history from the society&rsquo;s history page and, for the OR&amp;L, Wikipedia. Checked December 8, 2026.</p></details>'

FAQ=[
("Is the Hawaiian Railway Holiday Express sold out in 2026?","Yes. The society's home page says the 2026 Holiday Express is sold out. It runs Friday and Saturday nights from November 27 to December 19, boarding at 6:50 pm for a 7 pm departure. Holders can cancel for a refund up to 7 days ahead, so a seat occasionally reappears on FareHarbor."),
("What is the Holiday Express like?","A 90-minute nonstop evening ride on a train wrapped in hundreds of lights, with a live narrator and a very special guest waiting at the station at the end. Pajamas are welcome, snacks and drinks are allowed, and there is no bathroom on the train and no Ko Olina stop. In 2026 tickets were $25 for ages 2 and up, with lap children free."),
("Is there a Christmas train on Oahu?","The Holiday Express at the Hawaiian Railway Society in Ewa Beach is the island's Christmas train, and it is sold out for 2026. The regular two-hour daytime ride keeps running through December on Wednesdays, Saturdays and Sundays, with seats still open on FareHarbor on December 8."),
("How much are Hawaiian Railway Society tickets?","The Standard Ride is $20 for adults 13 and up, $15 for seniors 62 and up, $15 for children 2 to 12, and free for infants under 2. Hawaii residents, military and first responders with ID pay $18, $13 and $13. Parlor Car 64 is $35, and the Toy Train Museum is free."),
("When does the Hawaiian Railway train run?","Regular rides run Wednesday at 1 pm, Saturday at noon and 3 pm, and Sunday at 1 pm and 3 pm, based on the December 2026 FareHarbor calendar. Parlor Car 64 runs the second Sunday of each month, and charters can be booked any day."),
("How long is the train ride, and where does it go?","About two hours round trip at roughly 15 miles an hour, over 6.5 miles of restored Oahu Railway & Land Company track from Ewa Beach to Kahe Point, with the Waianae Mountains on one side and the ocean at the far end. A narrator tells the plantation and railroad story along the way."),
("Is there a train ride from Ko Olina?","The train passes Ko Olina, and every Standard Ride except the Sunday 1 pm departure makes a snack stop there. The society lists pickup in Ewa Beach or Ko Olina, and FareHarbor has a separate Ko Olina pickup listing at 92-1047 Olani Street, Kapolei, though it showed no open dates for December or January when we checked. Call (808) 681-5461 before planning a Ko Olina boarding."),
("Where is the Hawaiian Railway Society?","At 91-1001 Renton Rd, Ewa Beach, HI 96706, near Kapolei. From H-1 west take exit 5A toward Ewa, stay on Hwy 76 south about 2 1/2 miles, turn right on Renton Road at the gas station, go about 1 1/2 miles and turn left onto a small lane. The entrance is on the right, through the fence."),
("What is Parlor Car 64?","The private car built in 1900 for Benjamin F. Dillingham, founder of the Oahu Railway & Land Company, to entertain Hawaiian royalty and visiting dignitaries. It is restored and carries riders only on the second Sunday of each month for $35. Seats sell out months ahead, so call to book."),
("Is the Hawaiian Railway Society the only train ride on Oahu?","Yes. The society describes itself as the only operating historic railway in Hawaii and the only historic train ride on Oahu, running on the old OR&L trackbed."),
("What is Hawaiian Railway 302?","One of the society's restored vintage diesels wears the number 302 in yellow and black paint, and the society's own photos show it pulling the open-air cars. Three vintage diesels are restored to run and handle every ride."),
("How did the Hawaiian Railway Society start?","In 1970, when the Waialua Agricultural Company planned to scrap its rusting Baldwin locomotive WACO 6, a danger to the kids who played on it. John Knaus arranged to restore it at the Navy depot at Lualualei, a local railroad club formed that August, and after 84 Sundays of work the engine was dedicated on November 25, 1972. The group took the name Hawaiian Railway Society in 1973."),
("What locomotives does the society have?","Three restored vintage diesels for the rides, plus every surviving OR&L steam locomotive: Kauila No. 6 of 1889, the OR&L's first engine; No. 12, a 1912 ALCO switcher and the last OR&L steam engine in service; and No. 85, a 1910 ALCO 4-6-0 and the only OR&L road engine left. OR&L Mikado No. 80 of 1926 appears in the society's historic photos."),
("Is there a toy train museum at the Hawaiian Railway?","Yes. Built from Peter Caderas's collection over three years and more than 5,000 volunteer hours, it is free, with donations welcome. It opens Wednesday 12 to 1 pm, Saturday 11 am to 3 pm (closed 12 to 1) and Sunday 12 to 3 pm (closed 1 to 2)."),
("Is the train wheelchair accessible?","The society's photos note a wheelchair lift for boarding the open-air cars. Call (808) 681-5461 before your ride so the crew can be ready."),
("Can I book the train for a birthday party?","Yes. Private charters give your group its own two-hour ride along the Leeward side, tailored for birthdays, corporate events and reunions, seven days a week. Email rides@hawaiianrailway.com or call (808) 681-5461."),
("Is the Pearlridge Christmas train run by the Hawaiian Railway Society?","No. The society's only holiday train is the Holiday Express from its own station in Ewa Beach, and it lists no ride at Pearlridge."),
("Does the Hawaiian Railway run a Halloween train?","Yes. The Halloween Train Ride runs each fall and is one of the society's most popular family events. Dates go up on the home page and on Facebook and Instagram, and you can ask us for an email when it is announced."),
("Can I bring my dog?","No. Animals are not allowed on the grounds or the trains, and neither is alcohol."),
("How can I volunteer or support the society?","Email volunteers@hawaiianrailway.com, or restoration@hawaiianrailway.com to work on equipment; help is always needed with restoration, landscaping and welding. The society is a 501(c)(3), and memberships and donations through hawaiianrailway.com fund the trains and restoration."),
("Are there other train museums in Hawaii?","Yes, on the neighbor islands. On Kauai, about 92 miles away, are the Grove Farm Homestead and the Kauai Plantation Railway in Lihue. On Maui, about 110 to 120 miles away, are the Alexander & Baldwin Sugar Museum in Puunene and the Lahaina, Kaanapali & Pacific Railroad, the Sugar Cane Train."),
]
esc=lambda s: s.replace('&','&amp;').replace("'","&#x27;")
faq=f'<h2 id="faq">Hawaiian Railway Society: <em>{len(FAQ)} questions about riding in Ewa</em></h2><div class="rtt-post__faq">'+''.join(f'<details id="faq-{i+1}"><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for i,(q,a) in enumerate(FAQ))+'</div>'
ki=OLD.find('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')
KIDCTA=re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>',OLD[ki:]).group(0)
toc='<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'+''.join(f'<li><a href="#{a}">{b}</a></li>' for a,b in [("christmas","Holiday Express 2026"),("story","WACO 6 and the OR&amp;L"),("video","Video"),("photos","Photos"),("only-here","Only here"),("rides","Three ways to ride"),("fares","Fares"),("year","The year and ticket alerts"),("kids","Which ride for which keiki"),("before","Before you go"),("people","Volunteers"),("nearby","Neighbor island rail"),("faq",f"{len(FAQ)} questions")])+'</ol></nav>'

ld=json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>',OLD).group(1))
evids=[n['@id'] for n in ld['@graph'] if n.get('@type')=='Event']
assert len(evids)==8
ld['@graph']=[n for n in ld['@graph'] if n.get('@type')!='Event']
def scrub(o):
    if isinstance(o,dict): return {k:scrub(v) for k,v in o.items() if not (isinstance(v,dict) and v.get('@id') in evids)}
    if isinstance(o,list): return [scrub(x) for x in o if not (isinstance(x,dict) and x.get('@id') in evids)]
    return o
ld=scrub(ld)
assert not any(e in json.dumps(ld) for e in evids)
PLACE={"@type":"Place","name":"Hawaiian Railway Society station, Ewa Beach","address":{"@type":"PostalAddress","streetAddress":"91-1001 Renton Rd","addressLocality":"Ewa Beach","addressRegion":"HI","postalCode":"96706","addressCountry":"US"}}
BOOK="https://fareharbor.com/embeds/book/hawaiianrailway/items/631604/"
def off(name,price,avail="https://schema.org/InStock",url=BOOK):
    return {"@type":"Offer","name":name,"price":price,"priceCurrency":"USD","availability":avail,"url":url}
SO="https://schema.org/SoldOut"
trips=[
 {"@type":"TouristTrip","@id":U+"#trip-holiday-express","name":"Holiday Express Train Ride, Hawaiian Railway Society","description":"90-minute nonstop evening ride on a train decorated with hundreds of lights, with a live narrator and a special guest at the station at the end. Fridays and Saturdays, November 27 to December 19, 2026, 7 pm; sold out for 2026.","touristType":["Families","Children"],"itinerary":PLACE,"provider":{"@id":U+"#operator"},"offers":[off("Ages 2 and up","25",SO,"https://fareharbor.com/embeds/book/hawaiianrailway/items/765161/"),off("Lap child, 23 months and under","0",SO,"https://fareharbor.com/embeds/book/hawaiianrailway/items/765161/")]},
 {"@type":"TouristTrip","@id":U+"#trip-standard","name":"Standard Ride, Ewa Beach to Kahe Point","description":"Two-hour narrated round trip at about 15 mph over 6.5 miles of restored Oahu Railway & Land Company track, with a Ko Olina snack stop on all rides except Sunday 1 pm. Wednesday 1 pm, Saturday 12 and 3 pm, Sunday 1 and 3 pm.","touristType":["Families","Railfans"],"itinerary":PLACE,"provider":{"@id":U+"#operator"},"offers":[off("Adult (13 and up)","20"),off("Adult, kama'aina, military or first responder","18"),off("Senior (62 and up)","15"),off("Senior, kama'aina, military or first responder","13"),off("Child (2 to 12)","15"),off("Child, kama'aina, military or first responder","13"),off("Infant (under 2)","0")]},
 {"@type":"TouristTrip","@id":U+"#trip-parlor-car-64","name":"Parlor Car 64 premium ride","description":"Ride in Benjamin F. Dillingham's restored 1900 private parlor car, second Sunday of each month.","touristType":["Railfans","Families"],"itinerary":PLACE,"provider":{"@id":U+"#operator"},"offers":[off("Parlor Car 64 seat","35",url="https://fareharbor.com/embeds/book/hawaiianrailway/items/631610/")]},
]
hit=set()
for n in ld['@graph']:
    t=n.get('@type'); ts=t if isinstance(t,list) else [t]
    if 'Museum' in ts:
        hit.add('museum')
        n['telephone']="+1-808-681-5461"; n['email']="info@hawaiianrailway.com"; n['priceRange']="$13 to $35"; n['currenciesAccepted']="USD"
        n['openingHoursSpecification']=[{"@type":"OpeningHoursSpecification","name":"Toy Train Museum","dayOfWeek":"https://schema.org/Wednesday","opens":"12:00","closes":"13:00"},{"@type":"OpeningHoursSpecification","name":"Toy Train Museum","dayOfWeek":"https://schema.org/Saturday","opens":"11:00","closes":"15:00"},{"@type":"OpeningHoursSpecification","name":"Toy Train Museum","dayOfWeek":"https://schema.org/Sunday","opens":"12:00","closes":"15:00"}]
        n['isAccessibleForFree']=False
        n['additionalProperty']=[{"@type":"PropertyValue","name":"Standard Ride fares","value":"Adults 13+ $20, seniors 62+ $15, children 2 to 12 $15, under 2 free; kama'aina, military and first responders $18 / $13 / $13 with ID"},{"@type":"PropertyValue","name":"Parlor Car 64","value":"$35, second Sunday of each month"},{"@type":"PropertyValue","name":"Holiday Express 2026","value":"$25 ages 2 and up, lap children free; sold out"},{"@type":"PropertyValue","name":"Toy Train Museum","value":"Free, donations welcome"},{"@type":"PropertyValue","name":"Train days","value":"Wednesday, Saturday and Sunday; charters any day"}]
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
JS=open(W+'hrx.js').read()
P='.rtt-post.rtt-post.amx-page '
XCSS=('<style id="hrx-css">'+P+'.hrx-xgrid{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:22px;align-items:start;margin:18px 0}'+P+'.hrx-xgrid .amx-ph{margin:0}'+P+'.hrx-xgrid img{aspect-ratio:3/4;object-fit:cover;width:100%;height:auto}'
 +P+'.hrx-nights{list-style:none;margin:10px 0 14px;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}'+P+'.hrx-nights>li{margin:0!important;padding:10px 12px!important;border-radius:10px;background:#231c19;color:#f8f4ee;display:flex;flex-direction:column;gap:2px}'
 +P+'.hrx-nights>li::before{content:none!important}'+P+'.hrx-nights b{font-size:15px;color:#f3d38a}'+P+'.hrx-nights span{font-size:13px;color:#f8f4ee!important;opacity:.92}'+P+'.hrx-nights>li.hrx-n--past span{color:#6d625a!important}'+P+'.hrx-nights>li.hrx-n--past{background:#e9e2d8;color:#6d625a}'+P+'.hrx-nights>li.hrx-n--past b{color:#6d625a}'
 +P+'.hrx-chips{display:flex;flex-wrap:wrap;gap:6px}'+P+'.hrx-days>li{align-items:center}'
 +'@media(max-width:640px){'+P+'.hrx-xgrid{grid-template-columns:1fr}'+P+'.hrx-xgrid img{aspect-ratio:4/3}}</style>')
font='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
NEW=(top+'<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult amx-page">\n'+toc+KIDCTA+'\n'+xmas+story+VIDEO+PHOTOS+ONLY+rides+fares+year+kids+before+people+near+share+MORE+src+faq
     +'\n\n<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-hawaii"><span aria-hidden="true">&larr;</span> All train museums in Hawaii</a></nav>\n</div>\n'+LD+XL+font+CSS+XCSS+'<script>'+JS+'</script>')
open(W+'body.html','w').write(NEW)
vis=re.sub(r'<(script|style)\b[\s\S]*?</\1>','',NEW)
txt=H.unescape(re.sub(r'<[^>]+>',' ',vis))
print('words',len(txt.split()),'bytes',len(NEW))
mine=H.unescape(re.sub(r'<[^>]+>',' ',xmas+story+rides+fares+year+kids+before+people+share+src+faq))
print('bad mine',[w for w in ['—','–','!','magical','Magical',' - '] if w in mine])
print('banned', [k for k in ['rtt-s1','rtt-mp-rally','amazon.com','barnesandnoble','I ride a train in my book','Bring Rally','/coloring-pages','look-inside'] if k in NEW.split('<script type="application/ld+json">')[0]])
