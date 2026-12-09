import json, re, html as H, os, datetime
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
AMS = '/home/claude/museum-work/kentucky-railway-museum-new-haven/amsrc/'
O = R('orig.html')
SLUG = 'moffat-road-railroad-museum-granby-colorado'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
M = 'https://moffatroadrailroadmuseum.org'
WP = M + '/wp-content/uploads/'
RIDE = '/christmas-train-rides/colorado/christmas-trains-and-family-train-ride-granby'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
al = lambda k, label, cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'

def one(s, a, b):
    assert s.count(a) == 1, (s.count(a), a[:90]); return s.replace(a, b)

def block(s, start):
    """slice a whole element starting at the unique string `start`, depth-aware, skipping script/style bodies"""
    i = s.index(start); assert s.count(start) == 1, start
    tag = re.match(r'<(\w+)', start).group(1); depth = 0; p = i
    rx = re.compile(r'<script\b.*?</script>|<style\b.*?</style>|<(/?)%s\b[^>]*>' % tag, re.S)
    for m in rx.finditer(s, i):
        if m.group(0).startswith(('<script', '<style')) and tag not in ('script', 'style'): continue
        depth += -1 if m.group(1) else 1
        if depth == 0: return s[i:m.end()]
    raise ValueError(start)

def fig(path, w, h, alt, cap, credit='Moffat Road Railroad Museum'):
    return (f'<figure class="amx-ph"><img src="{path}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')

# ================================================================ top (kids version, verified, passport row kept verbatim)
top_end = O.index('</p>\n</div>\n<div class="rtt-mp-adult">') + len('</p>\n</div>\n')
TOP = O[:top_end]
# RULE ZERO: kids "I ride a train in my book" box becomes the museum's own coloring book box (Museum Verified + custom book)
kr = block(TOP, '<div class="kz-rally">')
cb = re.search(r'<a class="kz-btn" href="(https://www.rallytakesthetrain.com/s/la6ov1jsb020hmvaqgorzykvhn1jhk)"', kr).group(1)
say = re.search(r'<button type="button" class="kz-say"[\s\S]*?</button>', kr).group(0)
img = re.search(r'<img [^>]*>', kr).group(0)
kr_new = (f'<div class="kz-rally">{img}<div><span class="kz-k">From Rally</span><h2 data-say>Color the Moffat Road at home</h2>'
          '<p data-say>The Moffat Road Railroad Museum has its very own coloring book. Print it out, grab your crayons and color the little trains, the red caboose and the chapel with the bell tower after your visit.</p>'
          f'<div class="kz-rally__b"><a class="kz-btn" href="{cb}" target="_blank" rel="noopener">Download my coloring book</a>{say}</div></div></div>')
TOP = one(TOP, kr, kr_new)
TOP = one(TOP, 'Updated October 19, 2026 &middot; 18 min read', 'Updated December 8, 2026 &middot; 17 min read')
TOP = one(TOP, 'Holiday season November 27 to January 3; summer season Memorial Day to September',
          'Open for the holidays to January 3; Santa December 18 to 20')
old_lede = re.search(r'<p class="rtt-post__lede">[\s\S]*?</p>', TOP).group(0)
TOP = one(TOP, old_lede, '<p class="rtt-post__lede">Granby&rsquo;s railroad museum began as a Christmas model train set up in the town hall in 2009, and every December it is still the heart of the place: an 1,100 square foot snowy layout with six trains running at once, Santa for three days, and now a real train to ride around the railyard outside.</p>')
panel = block(TOP, '<div class="rtt-mp-panel">')
TOP = one(TOP, panel, '')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('Holiday season November 27 to January 3, Wednesday to Sunday, 10 am to 4 pm (closed December 25; bonus days December 21, 22, 28 and 29)',
              'Holiday season November 27, 2026 to January 3, 2027, Wednesday to Sunday, 10 am to 4 pm, plus bonus days December 21, 22, 28 and 29, so open every day from December 16 except Christmas Day. Summer: Friday before Memorial Day through August; fall: Friday to Sunday in September'),
             ('As of October 2026: adults 17+ $10, seniors and military $7, kids 5 to 16 $4, under 5 free',
              'Adults 17+ $10, seniors and military $7, kids 3 to 16 $4, under 3 free. Santa days (December 18 to 20): $12, $9, $6 and $2'),
             ('Family Train Ride, $4 per person per ride (two loops) with paid museum admission',
              'Family Train Ride, $4 per person per ride (two loops) with paid museum admission; runs weather permitting'),
             ('One Family Train Ride car is fully accessible, with ramps at the loading platform',
              'One Family Train Ride car is fully accessible, with ramps at the loading platform; the equipment yard is outdoors on gravel'),
             ('Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.',
              'Hours and prices as the museum posts them, checked December 8, 2026. Confirm before you go.')]:
    panel = one(panel, a, b)

# ================================================================ 1. Christmas
def trip(n, unit, h, k, body, act, cls='amx-trip amx-trip--xmas'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
ev = O[O.index('<div class="rtt-ev">'):]
ev_img = lambda key: re.search(r'<article class="rtt-ev__card" id="%s"><div><a [^>]*>(<img [^>]*>)' % key, ev).group(1)
img_layout = ev_img('ev-holiday-season'); img_santa = ev_img('ev-santa')
def evfig(imgtag, cap):
    return f'<figure class="amx-ph">{imgtag}<figcaption>{cap} <span>Photo: Moffat Road Railroad Museum</span></figcaption></figure>'

xmas = ('<section class="rtt-mp-sec amx amx-trips amx-xmas" id="christmas" aria-labelledby="mrr-xmas-h"><h2 id="mrr-xmas-h">This December in Granby</h2>'
 '<p>Nothing here needs booking. You drive in off Highway 40, pay at the counter inside the old chapel, and stay as long as the kids want, wandering between the heated model train rooms and the cars out in the yard. The museum calls its holiday layout Colorado&rsquo;s largest permanent Christmas train display, and it has taken first place for Best Museum in the Sky-Hi News Best of Grand awards five years running, most recently in 2026. Sky-Hi News and 9News Denver have both featured the holiday display.</p>'
 + evfig(img_layout, 'Model passenger cars crossing a bridge over the snowy Christmas village.')
 + '<ol class="amx-list" role="list">'
 + trip('6', 'trains', 'The Christmas layout', 'Every open day through January 3, 2027, 10 am to 4 pm',
   '<p>The O scale layout fills 1,100 square feet of snow-covered mountains with six trains running at the same time. They loop through tunnels, cross bridges and water, pass an auto roadway and climb around a big ski mountain with two working chairlifts. Kids get buttons to press, and a G scale train named the Moffat Sky Rail circles the room up near the ceiling. Next door, in the Exhibit Hall, volunteers are building the HO scale Moffat line, and the museum&rsquo;s scavenger hunt keeps older kids looking closely.</p>'
   '<p class="amx-trip__fare">Admission: adults 17 and up $10, kids 3 to 16 $4, seniors and military with ID $7, under 3 free. Pay inside the Visitor Center.</p>',
   ext(M + '/model-railroad/', 'The layout on the museum&rsquo;s site', 'amx-btn amx-btn--go') + f'<a class="amx-link" href="{RIDE}">Our Granby Christmas trains guide</a>')
 + trip('3', 'days', 'Santa at the train museum', 'Friday to Sunday, December 18, 19 and 20, 2026, 10 am to 3 pm',
   '<p>Santa spends three days in Granby the weekend before Christmas. Families meet him at the museum, then go watch the layout and take a loop on the Family Train Ride. On those three days the museum folds Santa into a combined ticket, sold at the Visitor Center as you arrive, so there is nothing to reserve. In past years the museum has also brought in reindeer.</p>'
   + evfig(img_santa, 'Santa with a very small visitor beside the museum&rsquo;s Christmas tree.') +
   '<p class="amx-trip__fare">Santa visit and museum admission together: adults 17 and up $12, kids 3 to 16 $6, seniors and military $9, under 3 $2. Train ride tickets are extra.</p>',
   ext(M + '/', 'Santa details from the museum', 'amx-btn amx-btn--go'))
 + trip('2', 'loops', 'The Family Train Ride', 'Open days, weather permitting; new in August 2026',
   '<p>The museum&rsquo;s own train, a locomotive with four coaches and a covered caboose built for grown-ups as well as children, boards at the deck of the 1902 depot and makes two loops around 2,300 feet of track in the railyard, ringing its bell past working crossing gates. In the Rocky Mountain winter it only runs when the weather allows, so ask at the counter what the day looks like before you buy.</p>'
   '<p class="amx-trip__fare">$4 per person, per ride, any age, with paid museum admission. Tickets are sold inside the Visitor Center.</p>',
   ext(M + '/family-train-ride/', 'About the Family Train Ride', 'amx-link'))
 + '</ol>'
 '<p class="amx-note">Dates, hours and prices from moffatroadrailroadmuseum.org and the museum&rsquo;s 2026 Santa flyer, checked December 8, 2026. The holiday season opened November 27; it is Wednesday to Sunday, with bonus Mondays and Tuesdays on December 21, 22, 28 and 29, closed Christmas Day. December 8 is also Colorado Gives Day, and the museum is raising money to finish the 1902 depot. Our <a href="/blog/christmas-train-ride-colorado">Colorado Christmas train guide</a> lists every other holiday train in the state. '
 + al('holiday-2027', 'Email me when the 2027 holiday dates are out', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- holiday calendar grid
START = datetime.date(2026, 12, 6); TODAY = datetime.date(2026, 12, 8)
BONUS = {21, 22, 28, 29}; SANTA = {18, 19, 20}
cells = []
for i in range(4 * 7 + 7):
    d = START + datetime.timedelta(days=i)
    if d > datetime.date(2027, 1, 9): break
    lab = d.strftime('%b %-d') if d.day == 1 or i == 0 else str(d.day)
    full = d.strftime('%A, %B %-d')
    if d > datetime.date(2027, 1, 3): st, txt = 'off', 'season over'
    elif d <= TODAY: st, txt = 'past', 'already past'
    elif d.month == 12 and d.day == 25: st, txt = 'shut', 'closed for Christmas'
    elif d.month == 12 and d.day in SANTA: st, txt = 'santa', 'open 10 to 4, Santa 10 to 3'
    elif d.month == 12 and d.day in BONUS: st, txt = 'bonus', 'bonus open day, 10 to 4'
    elif d.weekday() in (0, 1): st, txt = 'shut', 'closed'
    else: st, txt = 'open', 'open 10 to 4'
    cells.append(f'<li class="mrr-d mrr-d--{st}"><b>{lab}</b><span class="rtt-sr">{full}: {txt}</span></li>')
cal = ('<div class="mrr-cal" id="open-days"><h3 class="amx-h3">Open days through January 3</h3>'
 '<ol class="mrr-cal__wk" aria-hidden="true"><li>Sun</li><li>Mon</li><li>Tue</li><li>Wed</li><li>Thu</li><li>Fri</li><li>Sat</li></ol>'
 '<ol class="mrr-cal__g" role="list">' + ''.join(cells) + '</ol>'
 '<ul class="mrr-cal__key" role="list"><li><i class="mrr-d--open"></i>Open 10 am to 4 pm</li><li><i class="mrr-d--santa"></i>Santa visits, 10 am to 3 pm</li><li><i class="mrr-d--bonus"></i>Bonus Monday or Tuesday</li><li><i class="mrr-d--shut"></i>Closed</li></ul>'
 '<p class="amx-note">From December 16 on, the museum is open every day except Christmas. After January 3 it closes until the summer season.</p></div>')
xmas = xmas.replace('</ol><p class="amx-note">Dates, hours', '</ol>' + cal + '<p class="amx-note">Dates, hours', 1)

# ================================================================ 2. History
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="mrr-story-h"><h2 id="mrr-story-h">A railroad over the Divide, remembered in Granby</h2>'
 '<p>The railroad this museum is named for was a gamble by a Denver banker. In July 1902 David Moffat and a group of Denver businessmen incorporated the Denver, Northwestern and Pacific, meaning to give their city its own line west to Salt Lake City. Crews climbed out of Denver and, by 1903, reached Rollins Pass, crossing the Continental Divide at 11,680 feet on switchbacks and loops. For its day it was the highest main line railroad in North America, and snow could strand trains up there for days.</p>'
 '<p>By the spring of 1905 the rails were down the west side to Fraser, and from there the line ran through Granby and Hot Sulphur Springs, through Byers Canyon and along the wall of Gore Canyon. It reached Steamboat Springs in 1909 and Craig in 1913, and it never got farther. Moffat died in New York in 1911 while trying to raise more money; the railroad went into receivership and was reorganized as the Denver and Salt Lake. The tunnel under James Peak that finally replaced the climb over Rollins Pass opened in 1928 and carries his name, the Moffat Tunnel. Much of the old route is still busy with trains today.</p>'
 '<p>The museum began with that story in miniature. In 2009 the Grand County Model Railroad Club started a working model of the Moffat Road, the line from Denver to Craig as it looked from about 1905 into the 1960s, and set it up as a holiday display at Granby&rsquo;s town hall. It outgrew the town hall and became a museum just off Highway 40, collecting real equipment from the Moffat era along the way, with the long term goal of opening year round. Its mission, in its own words, is to give visitors the chance to learn about and experience the history of the Moffat Road Railroad in Grand County.</p>'
 '<p>The front door came from the Front Range. The Visitor Center is the old Wedding Chapel from Heritage Square in Golden, built in 1956 by the Magic Mountain construction team, a park that opened in 1957 just two years after Disneyland. The chapel had once been a one-room schoolhouse from Lakewood and hosted thousands of weddings. When Heritage Square was torn down in 2016 the chapel was spared, and its general manager worked with local historical groups to move it to Granby. The museum restored it, added a copper bell tower and opened it as the Visitor Center and gift shop in May 2020.</p>'
 '<p>The newest chapter was Executive Director Dave Naples&rsquo;s long-held dream. Patrick Brower went to California to watch the Family Train Ride being custom built; staff, volunteers and a hired crew laid the ballast and ties for 2,300 feet of track with careful attention to the curves; board members looked over its three-cylinder Kubota diesel when it was delivered; and staff member Bob Pease hand-lettered the coaches for the Denver Northwestern &amp; Pacific. Benefactors Fred and Linda Milanovich helped make it happen. The first passengers rode in mid-August 2026.</p>'
 + fig(WP + '2025/07/IMG_6389-scaled.jpeg', 2560, 1920, 'A green Family Train Ride coach hand-lettered Denver Northwestern &amp; Pacific, number 712', 'Coach 712, lettered by hand for the real railroad.')
 + '</section>')
only = block(O, '<aside class="rtt-mp-unique rtt-rv"').replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')

ROSTER = [
 ('1923 caboose', 'From Falls City, Nebraska, December 2010', 'The first real piece of equipment. An all-wood red Union Pacific CA-1 class caboose built by the Mt. Vernon Car Company, donated by the Lonie Bahr family; the Union Pacific gave its wheels and rail. Volunteers rebuilt most of its framing and siding, finished the restoration in May 2021, and filled it with more than 100 items showing a brakeman&rsquo;s or conductor&rsquo;s life.'),
 ('1915 shed', 'From Hot Sulphur Springs, 2011', 'Built by the Denver and Salt Lake around 1915 for its yard just down the valley, and later used as a butcher&rsquo;s meat locker before it was saved.'),
 ('1905 coach', 'From Rhode Island, June 2012', 'A 90-foot Central Vermont passenger car built by American Car &amp; Foundry, the company that also built cars for Moffat&rsquo;s railroad. Still mid-restoration, but you can walk inside past inlaid mahogany paneling, brass luggage racks and a smoking compartment.'),
 ('1906 caboose', 'Arrived January 2021', 'The oldest and only remaining vintage Moffat caboose, a rare wooden car the museum plans to restore to its 1936 steel construction.'),
 ('Shay No. 8', 'From the Georgetown Loop, October 8, 2021', 'A three-truck geared logging locomotive built by the Lima Locomotive Works in 1922 for the West Side Lumber Company. It anchors an exhibit on the logging and sawmill industry of the 1920s and 1930s.'),
 ('1913 derrick', 'Grand County&rsquo;s own wreck crane', 'Denver &amp; Salt Lake steam derrick No. 10300, a 120-ton crane weighing 255,000 pounds that cleared train wrecks in Grand County from the early 1900s into the 1970s. It sits with Denver &amp; Rio Grande boom car No. 3317 and is being restored to its D&amp;SL look.'),
 ('1902 depot', 'From Dumont, October 17, 2023', 'The station that came by crane (below), now the Family Train Ride platform.'),
 ('1947 caboose', 'From Gore Pass, July 2025', 'A Denver &amp; Salt Lake caboose, the newest car in the yard.'),
]
coll = ('<section class="rtt-mp-sec amx" id="collection" aria-labelledby="mrr-coll-h"><h2 id="mrr-coll-h">Nine pieces and where they came from</h2>'
 '<p>Out back, the Interpretive Center is an open-air yard of nine pieces of railroad equipment from the early 1900s, each at its own stage of restoration. Almost all of it traveled to get here. You can explore the cars inside and out and read the signs, then warm up indoors whenever you like.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{a}</b><span>{b}</span></dt><dd>{c}</dd></div>' for a, b, c in ROSTER) + '</dl>'
 '<p>The museum calls the Visitor Center, the 1923 caboose and the Shay its fully restored projects; volunteers are still working on the rest, and anyone who wants to help can call Dave Naples at (970) 509-9894.</p></section>')

depot = ('<section class="rtt-mp-sec amx" id="dumont-depot" aria-labelledby="mrr-depot-h"><h2 id="mrr-depot-h">The depot that rode a crane</h2>'
 '<p>The newest building in the yard is one of the oldest. From 1902 to 1955 a small depot stood beside the tracks in Dumont, Colorado, and it later spent years as storage for a rafting company. When the company needed it gone, the museum took it on, partly because David Moffat had once owned it, as receiver of the bankrupt Colorado &amp; Southern. The community raised the money for a foundation, the move and a crane, and on October 17, 2023, the 120-year-old building was lifted onto its new footing in Granby.</p>'
 '<p>Since then donors and volunteers have given it a new roof, electricity, a heater and restored woodwork, plus a wooden deck, finished in the summer of 2026, that doubles as the Family Train Ride loading platform. Its exterior restoration is now complete, and on Colorado Gives Day the museum is raising the last of the money for the work that remains. Supporters can also Buy a Tie on the ride&rsquo;s track for $100 and have a family or business name engraved on a brass plaque. For Halloween 2026 the depot played the Abandoned Depot.</p>'
 + fig(WP + '2026/07/IMG_6840-scaled.jpg', 2560, 1920, 'The restored 1902 Dumont depot in green and red with its new wooden deck and loading platform beside the track', 'The Dumont depot with its new deck, summer 2026.')
 + '</section>')

video = block(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">')
video = one(video, '<p>This short video comes from the museum\'s own YouTube channel. Watch it with your family to get a feel for Granby\'s railroad museum before you visit.</p>',
            '<p>The museum made this short film about itself in 2022, before the train ride and the depot deck. It is a good two minutes to watch with a child the night before you go.</p>')
dm = block(O, '<div class="rtt-mp-dm">')
dm_aside = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Moffat Road Railroad Museum">' + dm + '</aside>'
gallery = block(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">')

# ================================================================ 3. The rest of the year and tickets
SEASONS = [('summer', 'Summer season 2027 opening', True), ('haunted', 'Haunted Train, Halloween 2027', False), ('holiday-2027', 'Holiday season and Santa 2027', True), ('spring', 'Easter egg hunt and National Train Day', False)]
haunted = block(ev, '<article class="rtt-ev__card" id="ev-haunted-train">')
haunted = one(haunted, '<p class="rtt-ev__when">Saturday, October 31, 2026, 4 to 8 pm</p>', '<p class="rtt-ev__when">Held Saturday, October 31, 2026, 4 to 8 pm; watch for the 2027 date</p>')
haunted = one(haunted, 'Come aboard, if you dare! Brave the haunted passenger coach', 'The museum&rsquo;s invitation read &ldquo;Come aboard, if you dare.&rdquo; Families braved the haunted passenger coach')
haunted = one(haunted, 'explore this year&#x27;s newest spooky attraction, the Abandoned 1902 Depot, and see the museum&#x27;s Christmas trains with a Halloween twist. Free hot cocoa helps take the chill off your bones. Admission is free thanks to generous local business sponsors, so make the museum part of your Halloween night.',
              'explored that year&rsquo;s new attraction, the Abandoned 1902 Depot, and saw the Christmas trains with a Halloween twist, with free hot cocoa. Local business sponsors kept admission free.')
evstyle = re.search(r'<style>[^<]*\.rtt-ev[\s\S]*?</style>', O).group(0)
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="mrr-year-h"><h2 id="mrr-year-h">Summer, fall and the rest of the year</h2>'
 '<p>The museum is seasonal and closes completely between seasons, so check the dates before you drive up. This is the pattern it posts:</p>'
 '<ul class="amx-cal" role="list">'
 '<li><b>Summer</b><span>From the Friday before Memorial Day through August, open Memorial Day and the Fourth of July. The Family Train Ride carried its first riders in August 2026.</span></li>'
 '<li><b>September</b><span>Weekends only, Friday to Sunday, plus Labor Day.</span></li>'
 '<li><b>Halloween</b><span>The free Haunted Train on the night of October 31.</span></li>'
 '<li><b>Holidays</b><span>The day after Thanksgiving through the first Sunday in January, with Santa the weekend before Christmas.</span></li>'
 '<li><b>Spring</b><span>An Easter egg hunt and National Train Day have been part of the year too.</span></li></ul>'
 '<p>Off season, the model railroad can open by appointment with 24 hours&rsquo; notice; call Dave Naples at (970) 281-9094. It works for a group or a train-mad family passing through Granby.</p>'
 + evstyle + '<div class="rtt-ev">' + haunted + '</div>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Get one email when the next season is set</h3><p>The museum posts its dates late and runs on a volunteer calendar. Tell us what you would come for and we will write once, when the dates are out.</p>'
 '<fieldset><legend class="rtt-sr">Seasons to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Write me then</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This comes from Rally Takes the Train, not from the museum, and only about the seasons you ticked. One click unsubscribes. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

fares = ('<section class="rtt-mp-sec amx amx-cars" id="tickets" aria-labelledby="mrr-tix-h"><h2 id="mrr-tix-h">Tickets at the chapel counter</h2>'
 '<p>There is no online booking. Everything is sold inside the Visitor Center when you arrive, and museum admission has to be paid before a train ride ticket. The museum also sells gift certificates for admission online, which make a good stocking stuffer for a Grand County trip.</p>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Moffat Road Railroad Museum prices, checked December 8, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adults 17+</th><th scope="col">Kids 3 to 16</th><th scope="col">Seniors, military</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Museum admission</th><td>$10</td><td>$4</td><td>$7</td><td>Under 3 free. Covers the model railroads, the Interpretive Center yard and the Visitor Center</td></tr>'
 '<tr><th scope="row">Santa days, Dec 18 to 20</th><td>$12</td><td>$6</td><td>$9</td><td>Santa visit and admission in one; under 3 $2</td></tr>'
 '<tr><th scope="row">Family Train Ride</th><td>$4</td><td>$4</td><td>$4</td><td>Per person, per ride of two loops; all ages; admission first</td></tr>'
 '</tbody></table></div>'
 '<p>A family of two adults and two kids aged 3 to 16 pays $28 at the door on a regular holiday day, and $36 on a Santa day, before any train rides. Military need ID for the reduced price.</p>'
 '<p class="amx-note">The museum&rsquo;s website lists children at $4 for ages 3 to 16 and free under 3 for the 2026 to 2027 season; our October page had the older 5 to 16 band. ' + ext('https://squareup.com/gift/ML3JC6T15ZZMY/order', 'Buy a gift certificate') + '</p></section>')

# ================================================================ 4. Kids, before you go, people
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="mrr-kids-h"><h2 id="mrr-kids-h">Which room for which kid</h2>'
 '<ul class="amx-age" role="list"><li><b>Under 3</b><span>Free on regular days. Lift them up to find the two chairlifts on the ski mountain and count the trains popping out of the tunnels.</span></li>'
 '<li><b>3 to 7</b><span>The press-a-button features on the layout, the Sky Rail overhead, Santa on the 18th to 20th, and two loops on the Family Train Ride, where a grown-up can ride along.</span></li>'
 '<li><b>8 and up</b><span>The scavenger hunt, the inside of the 1905 coach and the 1923 caboose, the huge steam derrick, and the HO Moffat line taking shape in the Exhibit Hall. Teens who like building can volunteer.</span></li></ul>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Plan about an hour and a half to two hours.</b> Longer if Santa is in, or if someone wants a second ride.</li>'
 '<li><b>The yard is outdoors in a mountain winter.</b> Bring hats and gloves for the cars and the ride; the Visitor Center and both model train rooms are heated, and you can go in and out as you please.</li>'
 '<li><b>Everything is sold at the door.</b> Ride tickets are bought inside the Visitor Center, so a second stop at the counter after the layout works well.</li>'
 '<li><b>The gift shop is a real train store.</b> It is an official BRIO retailer and authorized Lionel dealer, with toys and handcrafted pieces from local artisans; set expectations before you walk in.</li></ul></section>')

before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="mrr-before-h"><h2 id="mrr-before-h">Before you head up US 40</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Finding it.</b> The museum is at 555 Park Lane, also County Road 574, just off Highway 40 and west of the Kaibab Park ball field and playground. Turn off Highway 40 onto Park Lane between the Granby Fire Department and the bridge, across from Edgewater.</li>'
 '<li><b>Check before you drive.</b> Hours change with the seasons and the museum shuts between them. The website and the Facebook page, @MoffatRoadRailroadMuseum, carry the latest, or call (970) 509-9894. The website also keeps photo albums from past Santa visits, Halloween trains and Easter egg hunts.</li>'
 '<li><b>Weather.</b> The Family Train Ride runs weather permitting, and in December that is a real question in Granby. The layout runs whatever the sky does.</li>'
 '<li><b>Accessibility.</b> One Family Train Ride car is fully accessible and ramps lead up to the loading platform. The museum does not post details for its other buildings, so call with specific needs.</li>'
 '<li><b>Birthdays.</b> Sky-Hi News readers also named the museum a finalist for best place to have a kid&rsquo;s birthday party in 2026; ask the museum what is possible.</li>'
 '<li><b>Mail and donations.</b> PO Box 2221, Granby, CO 80446. You can note a project, such as restoration or the depot, when you give.</li></ul>'
 + panel + '</section>')

people = ('<section class="rtt-mp-sec amx" id="people" aria-labelledby="mrr-people-h"><h2 id="mrr-people-h">Who keeps it running</h2>'
 '<p>The museum is a small nonprofit run by Executive Director Dave Naples, Patrick Brower, its board treasurer and associate executive director, a board of directors, a few staff and a lot of volunteers. It always needs people to run the model railroad and to build the HO Moffat layout: electricians, carpenters, artists and model builders, though no special skill is required, and high school students can earn community service hours. It also takes artifacts on loan or for good, welcomes event sponsors, and lets donors point their gift at restoration projects. Brower laid out the museum&rsquo;s $900,000 capital campaign for the depot and the train ride in a Sky-Hi News column.</p></section>')
near = block(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">')
near = one(near, '<h2 id="nearby">Rail stops over the passes from Granby</h2><p>The <a href="/museums/georgetown-loop-railroad-colorado">Georgetown Loop Railroad</a> is about 29 miles away and adds a mountain train ride.',
           '<h2 id="nearby">Rail stops over the passes from Granby</h2><p>Shay No. 8 once worked on the <a href="/museums/georgetown-loop-railroad-colorado">Georgetown Loop Railroad</a>, about 29 miles away, which adds a real mountain train ride.')

share = ('<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip>'
 f'<img src="{WP}2026/08/IMG_4362-scaled.jpg" alt="Grandparents holding two small children in a green Family Train Ride coach" width="2560" height="1920" loading="lazy" decoding="async">'
 '<div><h2 id="amx-share-h">Heading to Grand County with family?</h2><p>Send the open days, the Santa prices and the turn off Highway 40 in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = block(O, '<div class="rtt-route-more">')
claim = block(O, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">')
src = block(O, '<details class="rtt-post__box rtt-mu-src">')
src = one(src, '</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (M + '/family-train-ride/', 'Family Train Ride page'), (M + '/model-railroad/', 'Model railroad exhibits'), (M + '/projects/', 'Railroad Interpretive Center projects'),
    (M + '/visitor-center/', 'Visitor Center history'), ('https://www.skyhinews.com/opinion/moffat-road-railroad-museum-on-track-with-capital-campaign/', 'Sky-Hi News: capital campaign column by Patrick Brower'),
    ('https://en.wikipedia.org/wiki/Denver_and_Salt_Lake_Railway', 'Wikipedia: Denver and Salt Lake Railway')]) + '</ul>')
src = one(src, 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.',
          'Facts come from the museum&rsquo;s own website, its 2026 holiday and Santa flyers and its social pages, and for the railroad&rsquo;s history Wikipedia. The museum reviewed the page in October 2026; dates, hours and prices were rechecked December 8, 2026. Photos are the museum&rsquo;s own.')

FAQ = [
 ('Is the Moffat Road Railroad Museum open for Christmas 2026?', 'Yes. The holiday season runs from November 27, 2026 to January 3, 2027, Wednesday to Sunday from 10 am to 4 pm, with bonus open days on December 21, 22, 28 and 29. That means it is open every day from December 16 except Christmas Day, when it is closed.'),
 ('When does Santa visit the Moffat Road Railroad Museum?', 'Santa is at the museum Friday to Sunday, December 18, 19 and 20, 2026, from 10 am to 3 pm each day. No reservation is needed; buy the combined Santa and admission ticket at the Visitor Center when you arrive.'),
 ('How much does it cost to see Santa at the Granby train museum?', 'On the three Santa days, Santa and museum admission are sold together: $12 for adults 17 and up, $6 for kids 3 to 16, $9 for seniors and military, and $2 for kids under 3. The Family Train Ride is $4 more per person.'),
 ('How much are Moffat Road Railroad Museum tickets?', 'As checked December 8, 2026: $10 for adults 17 and older, $4 for children 3 to 16, $7 for seniors and military with ID, and free under 3. Admission includes the model railroad displays. Family Train Ride tickets are $4 per person, per ride, and gift certificates are sold online.'),
 ('What is the Christmas train display in Granby?', 'It is the museum&rsquo;s 1,100 square foot O scale layout, billed as Colorado&rsquo;s largest permanent Christmas train display. Six trains run at once through tunnels, over bridges and water, past a roadway and around a ski mountain with two working chairlifts, with buttons for kids and the G scale Moffat Sky Rail circling near the ceiling.'),
 ('Does the Family Train Ride run in winter?', 'It runs on open days when the weather allows. It is outdoors in the Colorado Rockies, so snow or cold can stop it; ask at the Visitor Center on the day. Each $4 ticket is two loops of 2,300 feet of track, and adults can ride too.'),
 ('When did the Family Train Ride open?', 'The museum&rsquo;s custom-built train carried its first passengers in mid-August 2026 after years of work. It has a locomotive, four passenger cars and a covered caboose, boards at the 1902 depot&rsquo;s new deck, and has a bell and working crossing gates. One car is fully accessible.'),
 ('Do I need to book the Moffat Road museum in advance?', 'No. Admission, Santa tickets and train ride tickets are all sold inside the Visitor Center as you arrive. Museum admission must be paid before a train ride ticket.'),
 ('Where is the Moffat Road Railroad Museum?', 'At 555 Park Lane (County Road 574) in Granby, Colorado 80446, just off Highway 40 and west of the Kaibab Park ball field and playground. Turn onto Park Lane between the Granby Fire Department and the bridge, across from Edgewater. Phone (970) 509-9894.'),
 ('What is the Moffat Road?', 'It was David Moffat&rsquo;s Denver, Northwestern and Pacific Railway, incorporated in 1902, which crossed the Continental Divide over Rollins Pass and reached Granby on its way to Craig, its end of track from 1913. It later became the Denver and Salt Lake, and the Moffat Tunnel replaced the pass in 1928.'),
 ('What real trains are at the Moffat Road Railroad Museum?', 'Nine pieces of early 1900s equipment, including the 1922 Lima-built Shay No. 8, a 1905 passenger coach you can walk into, the restored 1923 Union Pacific caboose, the 1913 D&amp;SL steam derrick No. 10300, the rare 1906 Moffat caboose, a 1947 D&amp;SL caboose, a 1915 shed and the 1902 Dumont depot.'),
 ('Is the Moffat Road Railroad Museum open in summer?', 'Yes. The summer season runs from the Friday before Memorial Day through August, including Memorial Day and July 4, and the museum is open Friday to Sunday in September plus Labor Day. Off season it can open the model railroad by appointment with 24 hours&rsquo; notice.'),
 ('Is the Moffat Road Railroad Museum good for toddlers?', 'Yes. Under 3s get in free on regular days, the layout has moving chairlifts and tunnels at a child&rsquo;s eye level, and the Family Train Ride lets a parent sit beside them. The indoor rooms are heated, so you can warm up between the outdoor cars.'),
 ('What else is there to do with trains near Granby?', 'The Georgetown Loop Railroad, where Shay No. 8 once worked, is about 29 miles away, the Breckenridge High Line Railroad Park about 42 miles, and the Colorado Railroad Museum in Golden about 45 miles. The Forney Museum of Transportation in Denver is about 55 miles.'),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = f'<h2 id="faq">Moffat Road Railroad Museum: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Christmas trains and Santa'), ('open-days', 'Holiday open days'), ('story', 'The Moffat Road story'), ('collection', 'The equipment yard'),
    ('dumont-depot', 'The Dumont depot'), ('video', 'Video'), ('photos', 'Photos'), ('year', 'The rest of the year'), ('tickets', 'Tickets and prices'),
    ('kids', 'Which room for which kid'), ('before', 'Before you go'), ('nearby', 'Nearby train museums'), ('faq', 'Questions families ask')]) + '</ol></nav>'
kidcta = block(O, '<div class="rtt-mp-kidcta">')

# ================================================================ structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
LEDE = 'The Moffat Road Railroad Museum in Granby, Colorado, honors David Moffat\'s Denver Northwestern & Pacific with a 1,100 square foot O scale Christmas layout, Santa days, a railyard of early 1900s equipment and a Family Train Ride.'
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if t == 'Event':
        if 'santa' in n['@id']:
            n['@type'] = 'ChildrensEvent'
            n['offers'] = [{"@type": "Offer", "name": a, "price": p, "priceCurrency": "USD", "url": M + '/', "availability": "https://schema.org/InStock"} for a, p in [('Adult 17+, Santa visit and admission', 12), ('Child 3 to 16', 6), ('Senior or military', 9), ('Under 3', 2)]]
        else:
            n['@type'] = 'ExhibitionEvent'
            n['offers'] = [{"@type": "Offer", "name": a, "price": p, "priceCurrency": "USD", "url": M + '/', "availability": "https://schema.org/InStock"} for a, p in [('Adult 17+', 10), ('Child 3 to 16', 4), ('Senior or military', 7), ('Under 3', 0)]]
    if 'Museum' in ts:
        n['description'] = LEDE
        n['priceRange'] = 'Free to $12'; n['currenciesAccepted'] = 'USD'; n['isAccessibleForFree'] = False
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Wednesday", "https://schema.org/Thursday", "https://schema.org/Friday", "https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "10:00", "closes": "16:00", "validFrom": "2026-11-27", "validThrough": "2027-01-03"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Monday", "https://schema.org/Tuesday"], "opens": "10:00", "closes": "16:00", "validFrom": "2026-12-21", "validThrough": "2026-12-29", "description": "Bonus open days December 21, 22, 28 and 29"},
            {"@type": "OpeningHoursSpecification", "opens": "00:00", "closes": "00:00", "validFrom": "2026-12-25", "validThrough": "2026-12-25", "description": "Closed Christmas Day"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": k, "value": v} for k, v in [
            ("Admission", "Adults 17+ $10, children 3 to 16 $4, seniors and military $7, under 3 free"),
            ("Santa days 2026", "December 18 to 20, 10 am to 3 pm; Santa visit and admission adults $12, children 3 to 16 $6, seniors and military $9, under 3 $2"),
            ("Family Train Ride", "$4 per person per ride of two loops, weather permitting, with paid admission"),
            ("Christmas layout", "1,100 square foot O scale layout, six trains running at once"),
            ("Founded", "2009, from the Grand County Model Railroad Club"), ("Time to plan", "About 1.5 to 2 hours")]]
        n['amenityFeature'] = [{"@type": "LocationFeatureSpecification", "name": x, "value": True} for x in ["Heated model train rooms", "Family Train Ride with one fully accessible car", "Gift shop, official BRIO retailer and authorized Lionel dealer", "Walk-in 1905 passenger coach", "Scavenger hunt"]]
        n['image'] = WP + '2024/11/DSC_1268-scaled.jpg'
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", ".amx-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'; n['description'] = LEDE
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'].append({"@type": "TouristTrip", "@id": U + "#trip-family-train-ride", "name": "Family Train Ride at the Moffat Road Railroad Museum",
    "description": "Two loops around 2,300 feet of track in the museum railyard from the 1902 Dumont depot platform, weather permitting.", "touristType": "Families",
    "provider": {"@id": U + "#operator"}, "offers": [{"@type": "Offer", "name": "Per person, per ride", "price": 4, "priceCurrency": "USD", "url": M + "/family-train-ride/"}]})
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ================================================================ CSS / JS from A&M
CSS = R(AMS + 'amx.css') if False else open(AMS + 'amx.css').read()
FONT = open(AMS + 'font.html').read()
RCSS = open(AMS + 'repair.css').read().replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-mrr')
P = '.rtt-post.rtt-post.amx-page'
EXTRA = ('<style id="amx-mrr-css">'
 f'{P} figure.amx-ph{{margin:22px 0!important;padding:0!important}}'
 f'{P} figure.amx-ph img{{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}}'
 f'{P} figure.amx-ph figcaption{{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}}'
 f'{P} figure.amx-ph figcaption span{{display:inline-block;margin-left:4px;color:#8a7d70}}'
 f'{P} .amx-share img{{object-fit:cover}}'
 f'{P} .mrr-cal{{margin:26px 0 8px;padding:18px;background:#f8f4ee;border:1.5px solid #e2d9cc}}'
 f'{P} .mrr-cal ol{{list-style:none!important;margin:0!important;padding:0!important;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}}'
 f'{P} .mrr-cal ol>li{{margin:0!important;padding:0!important}}'
 f'{P} .mrr-cal__wk li{{font:800 11.5px/1 "Archivo",sans-serif!important;font-stretch:72%!important;letter-spacing:.08em;text-transform:uppercase;color:#6b5f55;text-align:center;padding-bottom:4px!important}}'
 f'{P} .mrr-cal__g .mrr-d{{min-height:44px;display:flex;align-items:flex-start;justify-content:flex-start;padding:6px 7px!important;background:#fff;border:1.5px solid #e2d9cc}}'
 f'{P} .mrr-cal__g .mrr-d b{{font:800 16px/1 "Archivo",sans-serif!important;font-stretch:72%!important;color:#231c19}}'
 f'{P} .mrr-d--open{{background:#1f3326!important;border-color:#1f3326!important}} {P} .mrr-cal__g .mrr-d--open b{{color:#fff}}'
 f'{P} .mrr-d--santa{{background:#8c1005!important;border-color:#8c1005!important}} {P} .mrr-cal__g .mrr-d--santa b{{color:#fff}}'
 f'{P} .mrr-d--bonus{{background:#b8862a!important;border-color:#b8862a!important}} {P} .mrr-cal__g .mrr-d--bonus b{{color:#fff}}'
 f'{P} .mrr-d--shut{{background:#fff!important;background-image:repeating-linear-gradient(135deg,transparent 0 6px,#efe7dc 6px 8px)!important}}'
 f'{P} .mrr-cal__g .mrr-d--past,{P} .mrr-cal__g .mrr-d--off{{opacity:.38}}'
 f'{P} .mrr-cal__key{{list-style:none!important;margin:12px 0 0!important;padding:0!important;display:flex;flex-wrap:wrap;gap:6px 16px}}'
 f'{P} .mrr-cal__key li{{margin:0!important;padding:0!important;font-size:14px;display:flex;align-items:center;gap:6px}}'
 f'{P} .mrr-cal__key i{{display:inline-block;width:16px;height:16px;border:1.5px solid #e2d9cc}}'
 f'{P} .rtt-ev{{margin-top:18px}}'
 f'{P} .rtt-ev__card h3{{font-family:"Archivo",sans-serif!important;font-stretch:72%!important}}'
 '@media (max-width:480px){' f'{P} .mrr-cal{{padding:12px}} {P} .mrr-cal__g .mrr-d{{min-height:36px;padding:4px!important}} {P} .mrr-cal__g .mrr-d b{{font-size:13px!important}}' '}'
 '</style>')
JS = open(AMS + 'amx.js').read()
NAMES = {k: l for k, l, _ in SEASONS}
JS = re.sub(r'NAMES=\{[^}]*\}', lambda m: 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Moffat Road Railroad Museum: Christmas trains, Santa and the Family Train Ride in Granby'),
             ('"arkansas-missouri"', '"moffat-road"'), ('"amx-1"', '"amx-mrr-1"'), ('"ar-springdale"', '"co-granby"'),
             ('"Arkansas & Missouri Railroad"', '"Moffat Road Railroad Museum"'), ('"Springdale"', '"Granby"'), ('"Arkansas"', '"Colorado"'),
             ('"The trips, cars and fares for the A&M train: "', '"Open days, Santa prices and the train ride at the Granby railroad museum: "'),
             ('Pick at least one trip.', 'Pick at least one season.')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

XL = O[O.index('<!-- rtt-crosslinks -->'):]
MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">'
NEW = (TOP + MAIN + toc + kidcta + xmas + story + only + coll + depot + video + dm_aside + gallery + year + fares + kids + before + people + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail rtt-mp-adult">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-colorado"><span aria-hidden="true">&larr;</span> All train museums in Colorado</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + RCSS + EXTRA + JS + '\n' + XL.rstrip('\n'))
open(os.path.join(D, 'new.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', vis))
adult = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW[len(TOP):])))
print('words', len(txt.split()), 'adult words', len(adult.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad in adult', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'Amazon', 'amazon', 'Bring Rally', 'rtt-s1'] if w in adult or w in NEW[len(TOP):].split('<script type="application/ld+json">')[0]])
print('banned', [k for k in ['rtt-look-inside', 'rtt-mp-rally', 'amazon.com', 'I ride a train in my book', 'rtt-free'] if k in NEW])
