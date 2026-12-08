import json, re, html as H
W='/home/claude/museum-work/cbx-am/'; AM='/home/claude/museum-work/_am/'
SLUG='colebrookdale-railroad-boyertown-pennsylvania'; U='https://www.rallytakesthetrain.com/museums/'+SLUG
CUR=open(W+'orig.html').read()
OLD=open('/home/claude/museum-work/colebrookdale-railroad-boyertown-pennsylvania/orig.html').read()
FH='https://fareharbor.com/embeds/book/colebrookdalerailroad/items/{}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
oseg=lambda a,b: OLD[OLD.index(a):OLD.index(b)]

# ---------- TOP: current top (crumb, toggle, kids, meta, lede) + restored badges, highlights, glance, contact, passport row + flip book
ai=CUR.index('<div class="rtt-post rtt-mu-page rtt-mp cbx-page')
top=CUR[:ai]; assert top.endswith('</p></div>\n')
restored=oseg('<p class="rtt-mu-badges">','<p class="rtt-post__lede">The Colebrookdale Railroad carries')
restored+=OLD[OLD.index('<ul class="rtt-mp-hl"'):OLD.index('<div class="rtt-mp-adult"><!-- /rtt-post')]
restored=restored.rstrip()
assert restored.endswith('</div>'); restored=restored[:-6]  # drop old top-wrapper close
restored=restored.replace('Varies by excursion; Autumn Cider and Donuts Express from $50, Santa&#x27;s Polar Bear Express from $55','Varies by train and car; in coach, Santa&#x27;s Polar Bear Express is $55 to $70 for adults in December 2026, and the Snowflake Special is $50')
restored=restored.replace('Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.','Fares from the railroad&rsquo;s FareHarbor pages, checked December 8, 2026. Confirm before you go.')
assert 'checked December 8, 2026' in restored
top=top[:-len('</div>\n')]+restored+'</div>\n'
flip=OLD[OLD.index('<div class="rtt-mp-adult"><!-- /rtt-post'):OLD.index('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')]

# ---------- convert ride rows to amx-trip
MON={'Jan':'Jan','Feb':'Feb','Mar':'Mar','Dec':'Dec'}
def conv_row(cls,rid,b):
    when=re.search(r'<div class="cbx-when">(.*?)<small>(.*?)</small></div>',b); w,sm=when.groups()
    m=re.match(r'(\w{3}) (\d+)',w); mon,day=m.groups()
    h3=re.search(r'<h3>.*?</h3>',b).group(0)
    body=re.search(r'</h3>([\s\S]*?)</div><div class="cbx-go">',b).group(1).replace('class="cbx-times"','class="amx-times"')
    go=re.search(r'<div class="cbx-go">([\s\S]*)</div>$',b).group(1)
    fr=re.search(r'<p class="cbx-from"><b>(.*?)</b>(.*?)</p>',go); fare=f'<p class="amx-trip__fare"><b>{fr.group(1)}</b>, {fr.group(2)}</p>' if fr else ''
    acts=re.sub(r'<p class="cbx-from">.*?</p>','',go)
    acts=acts.replace('class="cbx-btn cbx-btn--line"','class="amx-btn"').replace('class="cbx-btn"','class="amx-btn amx-btn--go"').replace('class="cbx-link"','class="amx-link"').replace('data-cbx-book','data-amx-book')
    x=' amx-trip--xmas' if 'xmas' in cls else ''
    return f'<li class="amx-trip{x}" id="{rid}"><div class="amx-trip__n"><b>{day}</b><span>{mon}</span></div><div class="amx-trip__b">{h3}<p class="amx-trip__k">{w}, {sm}</p>{body}{fare}<div class="amx-trip__act">{acts}</div></div></li>'
sale=CUR[CUR.index('<section class="rtt-mp-sec cbx" id="on-sale"'):CUR.index('<section class="rtt-mp-sec cbx" id="fares"')]
rows=re.findall(r'<li class="cbx-row([^"]*)" id="([^"]+)">([\s\S]*?)</li>(?=<li class="cbx-row|</ol>)',sale)
assert len(rows)==10
xr=[conv_row(*r) for r in rows if 'xmas' in r[0]]; mr=[conv_row(*r) for r in rows if 'xmas' not in r[0]]
fine=re.search(r'<p class="cbx-fine">([\s\S]*?)</p></section>',sale).group(1).replace('data-cbx-book','data-amx-book')

xmas=f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="cbx-xmas-h"><h2 id="cbx-xmas-h">Christmas on the Colebrookdale, through December 24</h2>
<p>Three Santa trains are still selling for this season, all from the Boyertown yard and all out and back through the Secret Valley in heated, century-old cars. For a toddler, start with the one-hour Polar Bear Express; for a sit-down dinner with Santa walking the aisle, the Winter Wonderland. Fares are per person, and every rider under 2 needs a toddler ticket.</p>
<ol class="amx-list" role="list">{''.join(xr)}</ol>
<p class="amx-note">Dates and fares from the railroad&rsquo;s FareHarbor ticket calendar, checked December 8, 2026. Senior fares (65 and over) match adult fares or run $5 to $10 less. {fine} Compare every holiday train in the state on our <a href="/blog/christmas-train-ride-pennsylvania">Pennsylvania Christmas train guide</a>.</p></section>'''

# ---------- history
valley=CUR[CUR.index('<section class="rtt-mp-sec cbx" id="valley"'):CUR.index('<section class="rtt-mp-sec cbx" id="year"')]
vintro=re.search(r'</h2>\s*(<p>[\s\S]*?</p>)',valley).group(1)
years=re.findall(r'<li><div class="cbx-yr__y">(.*?)</div><p>([\s\S]*?)</p></li>',valley)
yl=''.join(f'<div><dt><b>{re.sub(r"<small>(.*?)</small>",r"</b><span>\1</span><b hidden>",y)}</b></dt><dd>{p}</dd></div>' for y,p in years)
yl=yl.replace('<b hidden></b>','')
quiet=re.search(r'<p class="cbx-quiet">([\s\S]*?)</p></section>',valley).group(1)
story=f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="cbx-story-h"><h2 id="cbx-story-h">The Secret Valley Line and the boy who sold his trains</h2>
<p>Locals just call it The Colebrookdale. Its proper nickname is the Secret Valley Line: a Civil War-era branch between Boyertown in Berks County and Pottstown in Montgomery County that later belonged to the Reading Company. The railroad describes the valley as the oldest ironmaking region in the New World.</p>
{vintro}
<dl class="amx-roster">{yl}</dl>
<p>Not long ago the line&rsquo;s old engine sat rusting. Founder Nathaniel Guest and the people of Boyertown pulled it back into service, and the Colebrookdale Railroad Preservation Trust, a 501(c)(3) nonprofit, runs it today. The Trust uses the railroad as a classroom: restoration and job skills, including a program for at-risk young people, school lessons on the valley&rsquo;s history and nature, and outings that get people of every age and ability outdoors. It is funded mainly by grants, Pennsylvania&rsquo;s Educational Improvement Tax Credit program, donations and ticket sales.</p>
<p>{quiet}</p></section>'''
nath=OLD[OLD.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nathaniels-trains">'):OLD.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">')]
video=OLD[OLD.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">'):OLD.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="see">')]
photos=OLD[OLD.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">'):OLD.index('<aside class="rtt-mp-unique rtt-rv"')]
only=OLD[OLD.index('<aside class="rtt-mp-unique rtt-rv"'):OLD.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="kids">')]

# ---------- booking
more=f'''<section class="rtt-mp-sec amx amx-trips" id="on-sale" aria-labelledby="cbx-now-h"><h2 id="cbx-now-h">After Christmas: every other train on sale</h2>
<p>The railroad&rsquo;s calendar runs well past the holidays. These are the trains you can book now, from the week after Christmas through the spring dining season, all boarding in Boyertown.</p>
<ol class="amx-list" role="list">{''.join(mr)}</ol></section>'''
fares=CUR[CUR.index('<section class="rtt-mp-sec cbx" id="fares"'):CUR.index('<section class="rtt-mp-sec cbx" id="cars"')]
sheet=re.search(r'<div class="cbx-sheet">([\s\S]*?)</div>',fares).group(1)
worked=re.search(r'<p>Two worked examples[\s\S]*?</p>',fares).group(0)
fares_new=f'''<section class="rtt-mp-sec amx" id="fares" aria-labelledby="cbx-fares-h"><h2 id="cbx-fares-h">What your group will pay, car by car</h2>
<p>Colebrookdale prices every seat by the car you sit in, and the Polar Bear Express also changes price with the date. Read across a row for the class you want.</p>
<div class="amx-tbl">{sheet}</div>{worked}</section>'''
cars=CUR[CUR.index('<section class="rtt-mp-sec cbx" id="cars"'):CUR.index('<section class="rtt-mp-sec cbx" id="kids"')]
cintro=re.search(r'</h2>\s*(<p>[\s\S]*?</p>)',cars).group(1)
groups=re.findall(r'<li><div class="cbx-cls">(.*?)<small>(.*?)</small></div><dl>([\s\S]*?)</dl></li>',cars)
rost=''
for g,sm,dl in groups:
    for dt,dd in re.findall(r'<dt>([\s\S]*?)</dt><dd>([\s\S]*?)</dd>',dl):
        rost+=f'<div><dt><b>{dt}</b><span>{g}</span></dt><dd>{dd}</dd></div>'
loco=re.search(r'<p class="cbx-quiet">([\s\S]*?)</p></section>',cars).group(1)
cars_new=f'''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="cbx-cars-h"><h2 id="cbx-cars-h">Pick your car</h2>{cintro}
<dl class="amx-roster">{rost}</dl>
<p>{loco} In the transload yard, little Plymouth No. 9, built in 1964, shifts freight cars. Steam is not part of any current excursion.</p></section>'''
yr=CUR[CUR.index('<section class="rtt-mp-sec cbx" id="year"'):CUR.index('<section class="rtt-mp-sec cbx" id="visit"')]
sea=re.findall(r'<li><b>(.*?)</b><span>(.*?)</span></li>',yr)
labels=re.findall(r'<label class="cbx-ck"><input type="checkbox" name="s" value="([^"]+)" data-name="([^"]+)"( checked)?><span>(.*?)<small>(.*?)</small></span></label>',yr)
fs=''.join(f'<label><input type="checkbox" name="s" value="{v}"{c}><span>{t}</span></label>' for v,n,c,t,sm in labels)
NAMES={v:H.unescape(n) for v,n,c,t,sm in labels}
year_new=f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="cbx-year-h"><h2 id="cbx-year-h">The Colebrookdale year</h2>
<p>The ticket system keeps a train for nearly every season, but most of 2027 has no dates yet. Here is what is booking now, then what comes back later in the year.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a,b in sea)}<li><b>Easter and spring holidays</b><span>Easter Egg-Spress, Mother&rsquo;s Day tea and brunch, Father&rsquo;s Day breakfast and beef and beer</span></li><li><b>July 4th</b><span>Fireworks Express</span></li><li><b>Fall</b><span>Autumn Cider and Donuts Express (one hour, cider and a donut for everyone), Fall Foliage Tours (90 minutes, no meal) and Autumn Splendor brunch, lunch and dinner trains</span></li><li><b>Pottstown end</b><span>Railbikes from Glasgow Grove, 1410 Old Glasgow Street</span></li></ul>
<p class="amx-note">How fall 2026 priced out in coach, for planning: the cider train was $50 adults, $45 seniors, $40 ages 2 to 12; the Fall Foliage Tour $40 adults; Autumn Splendor lunch coach from $27, with dining class from $75 at lunch, $90 at brunch and $112 at dinner.</p>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Not on sale yet? We will tell you</h3><p>Tick what you would ride. One email when its tickets open, nothing else.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{fs}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Free, from Rally Takes the Train, not the railroad. Unsubscribe anytime. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

kidsS=CUR[CUR.index('<section class="rtt-mp-sec cbx" id="kids"'):CUR.index('<section class="rtt-mp-sec cbx" id="valley"')]
kintro=re.search(r'</h2>\s*(<p>[\s\S]*?</p>)',kidsS).group(1)
kli=re.search(r'<ul class="cbx-kid" role="list">([\s\S]*?)</ul>',kidsS).group(1)
kids_new=f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="cbx-kids-h"><h2 id="cbx-kids-h">Which train for which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 4</b><span>Santa&rsquo;s Polar Bear Express: one hour, Santa at your seat, letters to hand him and a Colebrookdale coloring book with crayons to take home.</span></li><li><b>4 to 8</b><span>The 5:00 pm &rsquo;Twas the Night Before Christmas in pajamas, or the cider train in the fall.</span></li><li><b>9 and up</b><span>A 90-minute Snowflake Special or Fall Foliage Tour, with time to count hawks and deer out the window.</span></li></ul>
{kintro}<ul class="amx-dos" role="list">{kli}<li><b>Visit the Kids Zone.</b> The gift shop keeps a corner of train gear for young fans.</li></ul></section>'''
visit=CUR[CUR.index('<section class="rtt-mp-sec cbx" id="visit"'):CUR.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">')]
vintro2=re.search(r'</h2>\s*(<p>[\s\S]*?</p>)',visit).group(1)
addr=re.search(r'<div class="cbx-addr">([\s\S]*?)</div></div>\s*<ul',visit).group(1)+'</div>'
addr=addr.replace('class="cbx-link"','class="amx-link"')
addr=addr.replace('Free parking in the main lot here.</p>','Free parking in the main lot here. From Route 100, take Route 73 west into Boyertown, turn left on Washington Street, go one block, and the parking entrance is on the right. Skip the Chestnut Street lot: it has no direct walkway to the station, the ground is uneven and it is not ADA accessible.</p>')
tips=re.search(r'<ul class="cbx-tips" role="list">([\s\S]*?)</ul>',visit).group(1)
tips=tips.replace('<li><b>Running late?</b> Call 610-367-0200 and press 3.</li>','<li><b>Running late?</b> Call 610-367-0200 and press 3. If nobody picks up, email info@colebrookdalerailroad.com; the railroad says staffing is short and email is the surest way to reach it.</li>')
assert 'info@' in tips
visit_new=f'''<section class="rtt-mp-sec amx" id="visit" aria-labelledby="cbx-visit-h"><h2 id="cbx-visit-h">Know before you go</h2>{vintro2}
<div class="amx-depots">{addr}<div><h3>Railbikes at Glasgow Grove</h3><p>Railbikes do not leave from Boyertown. They start at the railroad&rsquo;s Glasgow Grove site, 1410 Old Glasgow Street, Pottstown, PA 19464, which has its own parking lot.</p><a class="amx-link" href="https://www.google.com/maps/search/?api=1&amp;query=1410%20Old%20Glasgow%20Street%2C%20Pottstown%2C%20PA%2019464" target="_blank" rel="noopener">Directions<span class="rtt-sr"> (opens in a new tab)</span></a></div></div>
<ul class="amx-dos" role="list">{tips}</ul></section>'''
people='''<section class="rtt-mp-sec amx" id="people" aria-labelledby="cbx-people-h"><h2 id="cbx-people-h">The Trust and its volunteers</h2>
<p>Staff and volunteers have put countless hours into the cars and the programs. The Trust takes volunteer, group, charter and job inquiries by email through its contact page, accepts donations online, and will consider donation requests from charitable groups at least 30 days before their event. Every ticket, gift card and gift shop purchase goes back into restoration, education and job training in the valley.</p></section>'''
near=CUR[CUR.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">'):CUR.index('<aside class="cbx cbx-share"')]
rally=OLD[OLD.index('<section class="rtt-mp-sec rtt-mp-rally rtt-rv"'):OLD.index('<h2 id="faq"')]  # rally, route-more, claim, (old sources)
rally=re.sub(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>','',rally)
assert 'rtt-mp-claim' in rally and 'rtt-route-more' in rally
gimg=re.findall(r'<img[^>]*src="([^"]+)"',photos)[0]
share=f'''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="{gimg}" alt="" width="800" height="533" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Planning this with someone?</h2><p>Send them every train on sale and the fares by car in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'''+''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms","email") else ""} href="#">{l}</a>' for k,l in [("sms","Text"),("whatsapp","WhatsApp"),("facebook","Facebook"),("pinterest","Pinterest"),("email","Email"),("x","X"),("threads","Threads"),("bluesky","Bluesky"),("reddit","Reddit")])+'</div></div></aside>'
src=re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>',CUR).group(0)
oldsrc=re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>',OLD).group(0)
social=''.join(re.findall(r'<li><a href="https://(?:www\.)?(?:facebook|instagram|youtube|tiktok|tripadvisor)[^"]*"[\s\S]*?</li>',oldsrc))
src=src.replace('</ul>',social+'</ul>',1)

# FAQ: current 11 + restored facts
faqh=CUR[CUR.index('<h2 id="faq"'):CUR.index('<nav class="rtt-route-crumb"')]
FAQ=[(q,a) for q,a in re.findall(r'<details id="faq-\d+"><summary>([\s\S]*?)</summary><p>([\s\S]*?)</p></details>',faqh)]
assert len(FAQ)==11
FAQ+=[("What is the Colebrookdale Railroad phone number?","(610) 367-0200, answered Monday to Friday, 9 am to 4 pm; press 3 on the day if you are running late. The railroad says staffing is short, so email to info@colebrookdalerailroad.com is the most reliable way to reach it."),
("What locomotives pull the Colebrookdale trains?","Diesels. No. 7236 was built by General Motors&rsquo; Electro-Motive Division in 1959 as a GP9 for the Pennsylvania Railroad and arrived in 2016; No. 5128 was built for the Southern Railway in 1974 and arrived in 2017. Plymouth No. 9, from 1964, works the transload yard. No current excursion uses steam."),
("Where do Colebrookdale railbikes leave from?","From Glasgow Grove, 1410 Old Glasgow Street, Pottstown, PA 19464, not from Boyertown. There is a parking lot there; check the railroad&rsquo;s Railbikes page for dates."),
("What is Nathaniel&rsquo;s Trains?","A picture book by Diane Bakos, illustrated by Matt Szychowski, based on the true story of the railroad&rsquo;s revival and its founder, Nathaniel Guest: a boy sells his toy trains to help bring the rusted engine back. It is the first book in the railroad&rsquo;s Colebrookdale Railroad Collection for children."),
("What wildlife can you see from the Colebrookdale Railroad?","Eagles, red-tailed hawks, deer, turtles, foxes, turkeys, geese and ducks are regular sights as the train passes farm fields, woods and the Manatawny and Ironstone creeks.")]
strip=lambda s: H.unescape(re.sub(r'<[^>]+>','',s))
faq=f'<h2 id="faq">Colebrookdale Railroad: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">'+''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i,(q,a) in enumerate(FAQ))+'</div>'
crumbB=re.search(r'<nav class="rtt-route-crumb"[\s\S]*?</nav>',CUR).group(0)
kidcta=re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>',CUR).group(0)
toc='<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'+''.join(f'<li><a href="#{a}">{b}</a></li>' for a,b in [("christmas","Christmas trains"),("story","The Secret Valley Line"),("nathaniels-trains","Nathaniel&rsquo;s Trains"),("video","Video"),("photos","Photos"),("on-sale","Every other train on sale"),("fares","Fares by car"),("cars","Pick your car"),("year","The year and ticket alerts"),("kids","Which train for which kid"),("visit","Know before you go"),("nearby","Nearby"),("rally","A train book for the drive"),("faq",f"{len(FAQ)} questions riders ask")])+'</ol></nav>'

ld=json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>',CUR).group(1))
oldld=json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>',OLD).group(1))
vid=[n for n in oldld['@graph'] if n.get('@id','').endswith('#video')]
for n in ld['@graph']:
    t=n.get('@type'); ts=t if isinstance(t,list) else [t]
    if 'FAQPage' in ts: n['mainEntity']=[{"@type":"Question","@id":f"{U}#faq-{i+1}","url":f"{U}#faq-{i+1}","name":strip(q),"answerCount":1,"acceptedAnswer":{"@type":"Answer","url":f"{U}#faq-{i+1}","text":strip(a)}} for i,(q,a) in enumerate(FAQ)]
    if 'WebPage' in ts or 'BlogPosting' in ts: n['dateModified']='2026-12-08'
if not any(n.get('@id','').endswith('#video') for n in ld['@graph']): ld['@graph']+=vid
LD='<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False).replace('</','<\\/')+'</script>'
xl=OLD[OLD.index('<!-- rtt-crosslinks -->'):] if '<!-- rtt-crosslinks -->' in OLD else OLD[OLD.rindex('<style',0,OLD.index('<section class="rtt-xl"')):]
CSS=open(AM+'style.css').read(); FONT=open(AM+'font.html').read(); JS=open(AM+'script.js').read()
CSS=CSS.replace('</style>','.amx .amx-times{font-size:15px!important;color:var(--mute)!important;margin-top:6px!important}.amx-roster dt span:empty{display:none}</style>')
REPL=[('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}','NAMES='+json.dumps(NAMES,ensure_ascii=False)),
 ('arkansas-and-missouri-railroad-springdale',SLUG),('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"','"Colebrookdale Railroad: Boyertown Christmas trains, every train on sale and fares by car"'),
 ('museum:"arkansas-missouri"','museum:"colebrookdale"'),('item_id:"arkansas-missouri"','item_id:"colebrookdale"'),('city:"Springdale"','city:"Boyertown"'),('state:"Arkansas"','state:"Pennsylvania"'),('b.set("city","Springdale")','b.set("city","Boyertown")'),
 ('"gate_version","amx-1"','"gate_version","cbx-amx-2"'),('"ride_id","ar-springdale"','"ride_id","pa-colebrookdale-season"'),('"railroad","Arkansas & Missouri Railroad"','"railroad","Colebrookdale Railroad"'),('b.set("town","Springdale")','b.set("town","Boyertown")'),('b.set("state","Arkansas")','b.set("state","Pennsylvania")'),
 ('ride:"ar-springdale"','ride:"pa-colebrookdale-season"'),('"The trips, cars and fares for the A&M train: "','"Every Colebrookdale train on sale and the fares by car: "')]
for a,b in REPL:
    if a not in JS: print('MISSING JS',a[:60])
    JS=JS.replace(a,b)
assert 'Springdale' not in JS and 'Arkansas' not in JS
NEW=(top+flip+'<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">'+toc+kidcta+xmas+story+nath+video+photos+only+more+fares_new+cars_new+year_new+kids_new+visit_new+people+near+rally+share+src+faq+crumbB+'\n</div>\n'+LD+FONT+CSS+JS+'\n'+xl)
open(W+'body.html','w').write(NEW)
vis=re.sub(r'<(script|style)\b[\s\S]*?</\1>','',NEW)
print('bytes',len(NEW),'dash',[w for w in ['—','–',' magical','Magical'] if w in vis], 'faq',len(FAQ))
