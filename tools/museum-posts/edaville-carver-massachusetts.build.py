# Edaville (Carver, MA), Dec 8 2026 (agent 3 run 5): A&M (amx) design, RULE ZERO + RULE ONE.
# Original had no kids mode, no Museum Verified block. Kept: crumb, badges, highlights, passport row, glance/contact panel,
# nearby, more links, claim box, sources, crosslinks, every true fact. Removed: flip book, Bring Rally along, coloring box, Amazon card.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'edaville-carver-massachusetts'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
ED = 'https://www.edaville.com'
TIX = 'https://tickets.edaville.com/wonderland'
RIDE = '/christmas-train-rides/massachusetts/edavilles-winter-wonderland-carver'
def WX(i, w=1600):
    return f'https://static.wixstatic.com/media/{i}/v1/fit/w_{w},h_{w},q_85/{i}'
bk = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener" data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
def fig(src, w, hh, alt, cap):
    return f'<figure class="amx-ph"><img src="{src}" alt="{alt}" width="{w}" height="{hh}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: Edaville.</span></figcaption></figure>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
P_STEAM = '77b8f0_4a624514e9dc4707a914f8a002e362c7~mv2.jpg'     # 1800x1082 steam engine with wreath in snow
P_NIGHT = '77b8f0_8b192d0384f54de984a6bb39a6ecfcebf000.jpg'      # 1920x1080 steam train at night through lit trees
P_RINK = '02264a_14b0f2df248d426a83fe1b4a9a120502~mv2.jpg'       # 2500x1875 skating rink
P_SANTA = '02264a_e1a690be965b41719fbb9eece42b1256~mv2.jpg'      # 6720x4480 Santa and Mrs. Claus
P_ZOO = '02264a_ecfd974c4ee844f2a81e5584f2497a3e~mv2.jpg'        # 2500x1875 petting zoo
P_VILL = '323462_565631ca8d8e414c9f0eead5ec19a883~mv2.jpg'       # 2048x1536 village lights
P_CAR = '77b8f0_0c916ef578fc4e2e9438c2e6cb4674a8~mv2.jpg'        # 6000x4000 passenger car

# ---------------------------------------------------------------- head
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
badges = re.search(r'<p class="rtt-mu-badges">[\s\S]*?</p>', ORIG).group(0)
OLDST = '<span class="rtt-mu-tag rtt-mp-status">Holiday festival with train rides in late November and December; check the website for current offerings</span>'
assert OLDST in badges
badges = badges.replace(OLDST, '<span class="rtt-mu-tag rtt-mp-status">Winter Wonderland weekends through December 27, 2026</span>')
hl = re.search(r'<ul class="rtt-mp-hl" role="list">[\s\S]*?</ul>', ORIG).group(0)
assert '<li>Ages 3 and under free</li>' in hl
hl = hl.replace('<li>Ages 3 and under free</li>', '<li>Under 2 free (2026)</li>')
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
assert 'rtt-mu-pass' in row
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="MA">\n' + crumb
 + '<p class="rtt-post__meta"><span>Carver, Massachusetts &middot; Updated December 8, 2026 &middot; 12 min read</span></p>'
 + badges
 + '<p class="rtt-post__lede">Yes, Edaville is still running. The two-foot gauge railroad a South Carver cranberry grower named for his own initials in 1947 is now Edaville&rsquo;s Winter Wonderland, open Friday to Sunday nights through December 27, 2026, and every ticket includes a train ride through the lights.</p>'
 + hl + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
LEFT = [('Dec 11 to 13', 'Holidays Are Better Together', 'Local artisans and one-of-a-kind gifts in the marketplace.'),
        ('Dec 18 to 20', 'Countdown to Christmas', 'Bring a Giving Tree donation and get a small thank-you gift.'),
        ('Dec 26 and 27', 'Let&rsquo;s Glow Crazy', 'Wear your brightest neon for the finale. Closed Friday, December 25.')]
board = ('<div class="amx-tbl edx-board"><table><caption class="rtt-sr">Edaville Winter Wonderland weekends left after December 8, 2026</caption><thead><tr><th scope="col">Weekend</th><th scope="col">Theme</th><th scope="col">What is different</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{d}</th><td>{t}</td><td>{x}</td></tr>' for d, t, x in LEFT) + '</tbody></table></div>')
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="edx-xmas-h"><h2 id="edx-xmas-h">Winter Wonderland: the lights, the diesel and the steam seat</h2>'
 '<p>For most New England families, Edaville means one thing: a December night ride through the lights in South Carver. The festival that used to be called the Festival of Lights is now Edaville&rsquo;s Winter Wonderland, and the 2026 season runs on weekends only, November 27 to December 27: Fridays 4:00 to 9:00 pm, Saturdays 2:00 to 9:00 pm and Sundays 3:00 to 7:30 pm. It goes ahead in rain, shine or snow and closes only for dangerous weather; updates go out on Facebook and Instagram.</p>'
 + fig(WX(P_NIGHT), 1600, 900, 'A steam locomotive with its headlight on pulls open cars at night between rows of trees wrapped in white lights', 'The steam train through the lit trees.')
 + '<ol class="amx-list" role="list">'
 + xtrip('38', 'dollars, fees in', 'General Admission', 'Fridays to Sundays through December 27 &middot; unlimited Holiday Express rides, first come, first served',
   '<p>The diesel-hauled Holiday Express runs again and again through acres of light displays, and you can ride it as often as the line allows. Inside the gate, pick up your train ride ticket at the General Admission booth across from the Christmas Tree Stage; the boarding queue opens 30 minutes before a departure and boarding starts 15 minutes before. The same ticket covers photos with Santa and Mrs. Claus, the light shows set to music, skating on the larger synthetic rink with free skate rental, horse-drawn carriage rides, pony rides and a petting zoo, the Ferris wheel, carousel and Strawberry Twirler, the artisan market and the live shows, from the Bubble Guy and a juggler to Tommie the Toy Soldier on stilts. Food, drinks and specially ticketed events cost extra.</p>'
   '<p class="amx-trip__fare">$38.15 per person, fees included. Children under 2 free, on a parent&rsquo;s lap.</p>',
   bk(TIX, 'Choose a date on Edaville&rsquo;s ticket page', 'general') + f'<a class="amx-link" href="{RIDE}">Our Winter Wonderland ride guide</a>', 'amx-trip amx-trip--xmas')
 + xtrip('68', 'dollars, reserved seat', 'First-Class Pajama Express', 'Same dates &middot; a timed, reserved seat behind the steam engine',
   '<p>The upgrade puts you behind the steam locomotive at the departure time you choose. Check in at the Box Office before you enter the park to collect the reserved train ticket, then board through the VIP First Class lane across from the Christmas Tree Stage. There is live entertainment in every car, hot chocolate and an Edaville train chocolate bar, and a souvenir winter beanie to take home. Pajamas are the dress code if your kids want them to be. The time on your ticket is only for the steam train; the rest of the festival is yours for the whole evening. A missed First Class departure cannot be rebooked.</p>'
   '<p class="amx-trip__fare">$68.15 per person, fees included, and it includes everything in General Admission.</p>',
   bk(TIX, 'Pick a steam departure', 'first-class'), 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3" id="left">Weekends still ahead</h3>' + board
 + fig(WX(P_SANTA), 1600, 1066, 'Santa and Mrs. Claus arm in arm in front of a tall lit Christmas tree on a village street', 'Santa and Mrs. Claus, included with every ticket.')
 + '<div class="amx-show"><p><b>Santa&rsquo;s hours, so nobody cries</b><span>Santa and Mrs. Claus pose for pictures Fridays 4:15 to 7:00 and 7:15 to 8:45 pm, Saturdays 2:30 to 4:00, 4:15 to 7:00 and 7:15 to 8:45 pm, and Sundays 3:15 to 6:00 and 6:15 to 7:15 pm. The tree lighting is at 4:30 pm on Fridays and Saturdays at the Christmas Tree Stage, with light shows several times a night after it. Cookie decorating and ornament classes happen at the Warming Tent by the skating rink, and Elf Central runs Snowball Fight Class, Letters to Santa, Elf Missions and, on Saturdays, Elf Boot Camp. Times can shift with the weather.</span></p></div>'
 '<div class="amx-show"><p><b>Tickets, changes and refunds</b><span>Buy online; the festival says many weekend dates and popular train times sell out, and only a few tickets, if any, are sold at the gate. There are no refunds, weather included. You can move a ticket to another 2026 date in your TicketSpice account until 11:59 pm the night before your original date, for a $6.99 change fee per ticket. If Edaville cannot open, the ticket value goes back to your account or is refunded. Leaving and coming back needs a word with the front gate staff before you walk out.</span></p></div>'
 '<p class="amx-note">Hours, prices, themes, boarding steps, Santa times and policies from edaville.com (home, Plan Your Visit, Daily Schedule and Things to Do pages) and tickets.edaville.com, checked December 8, 2026. The ticket page listed no date as sold out that day. Edaville does not run THE POLAR EXPRESS; the nearest one is the Cape Cod Central&rsquo;s in Hyannis, about 28 miles away. ' + al('wonderland-2027', 'Email me when the 2027 Winter Wonderland goes on sale', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('1941', 'Maine&rsquo;s Bridgton &amp; Saco River Railroad is sold for scrap in the fall. Ellis D. Atwood buys as much of its two-foot gauge rolling stock as he can.'),
 ('1945+', 'After World War II the equipment comes to South Carver, is rebuilt, and track goes down around the Atwood bogs.'),
 ('1947', 'In April Ellis and Elthea Atwood drive a golden spike. Friends ride free; soon there is a timetable.'),
 ('Early 1950s', 'Atwood dies after a furnace explosion on the property. Elthea and her nephew keep the trains running.'),
 ('1950s and 60s', 'Nelson Blount, a businessman, rail fan and distant relative of the Atwoods, buys Edaville and grows it until he dies in a plane crash in the late 1960s.'),
 ('Early 1970s', 'Blount&rsquo;s business manager and childhood friend Fred Richardson runs it until George Bartholomew buys the park.'),
 ('Early 1990s', 'Edaville closes, and much of the original equipment goes home to Maine.'),
 ('Late 1990s', 'Jon Delli-Priscoli and Brenda Johnson reopen it with more rides and railroad equipment.'),
 ('2022', 'Operations pass to a new locally run team.'),
 ('2025', 'The property starts sharing its grounds with other New England outdoor events through the year.'),
]
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="edx-story-h"><h2 id="edx-story-h">E. D. A.: the bog railroad named for its builder</h2>'
 '<p>Ellis D. Atwood grew cranberries on an 1,800-acre plantation in South Carver, and in the late 1930s and early 1940s he spent a lot of time in Maine riding its two-foot narrow gauge railroads. They were tiny, cheap to build, and closing one after another in the Depression. When the Bridgton &amp; Saco River went for scrap in the fall of 1941, Atwood bought all the cars and engines he could. His plan was practical: a little railroad around the bogs to haul berries to the screenhouse and supplies out to the workers.</p>'
 '<p>The war held things up. Afterward he moved the equipment south, rebuilt it and laid track around the bogs, and in April 1947 he and his wife Elthea held a golden spike ceremony. He had meant to name the line after the Maine railroad it came from, then changed his mind and used his initials instead: E. D. A., Edaville. The early slogan was the Cranberry Belt Line. Freight was the point, but the Atwoods started giving rides to friends, the rides through cranberry country turned out to be the popular part, and they put them on a schedule. Christmas, with the lights, quickly became the biggest season of all, drawing families from across New England.</p>'
 '<p>Ownership changed often after Atwood&rsquo;s death in the early 1950s, and the park closed for most of the 1990s, when much of the original Maine equipment went back north. What has lasted is the December habit: grandparents who rode as children bring grandchildren now. Wikipedia counts Edaville among the oldest heritage railroad operations in the United States. Edaville says it plans to run steam on its trains as much as possible and calls its engines the only operating steam locomotives in Massachusetts.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 + fig(WX(P_STEAM), 1600, 962, 'A small black steam locomotive with a red-bowed wreath on its smokebox, steam rising, on a snowy track', 'Edaville&rsquo;s steam engine dressed for December.')
 + '<p>Edaville is a private attraction, not a nonprofit museum, so there are no memberships to buy or volunteer rosters to join. The best way to keep it going is the simplest: buy a ticket and come back next year. In 2025, a news report described vintage equipment being moved off part of the property to make room for King Richard&rsquo;s Faire, one of the outdoor events now sharing the grounds.</p>'
 '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A Maine two-footer that ended up in a Massachusetts cranberry bog</h2><p>Edaville was built from a scrapped Maine narrow gauge railroad by a cranberry grower who wanted to haul berries, and it took its name from his initials. Eighty years on, it is still the train New England rides at Christmas.</p></aside>')

# ---------------------------------------------------------------- 3. Booking
TWO = [('Engine', 'Diesel, Holiday Express', 'Steam, Pajama Express'), ('Seat', 'First come, first served', 'Reserved, at the time you pick'),
       ('How many rides', 'As many as you like', 'One steam ride, plus the Holiday Express'), ('Where to get the ride ticket', 'General Admission booth, inside', 'Box Office, before you enter'),
       ('Extras', 'None', 'Cocoa, chocolate bar, beanie, entertainment aboard, VIP lane'), ('Price, fees in', '$38.15', '$68.15')]
pick = ('<section class="rtt-mp-sec amx amx-cars" id="tickets" aria-labelledby="edx-tix-h"><h2 id="edx-tix-h">Which ticket is worth it</h2>'
 '<p>Both tickets get you into everything in the park for the whole evening. The question is only the train.</p>'
 '<div class="amx-tbl edx-two"><table><caption class="rtt-sr">Edaville General Admission and First-Class compared, checked December 8, 2026</caption><thead><tr><th scope="col"></th><th scope="col">General Admission</th><th scope="col">First-Class Pajama Express</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>' for a, b, c in TWO) + '</tbody></table></div>'
 '<ul class="amx-dos" role="list"><li><b>Pick General Admission</b> if your crew wants to ride three or four times, skate and see the animals, and you do not mind a queue.</li>'
 '<li><b>Pick First Class</b> if the steam engine is the whole point, if you are visiting on a busy Saturday, or if you are building the night around one big moment with small kids in pajamas.</li>'
 '<li><b>Either way</b>, the Holiday Express queue opens 30 minutes before each departure, so check the times as soon as you arrive.</li></ul>'
 + fig(WX(P_RINK), 1600, 1200, 'Children skating on an outdoor rink under strings of lights with a glowing tree beyond', 'The skating rink, free skate rental included.')
 + '</section>')
NAMES = {'wonderland-2027': "Edaville's Winter Wonderland 2027", 'general': 'Edaville General Admission 2026', 'first-class': 'Edaville First-Class Pajama Express 2026', 'other-2027': 'Other Edaville events 2027'}
SEASONS = [('wonderland-2027', 'Winter Wonderland 2027 tickets', True), ('other-2027', 'Other events on the Edaville grounds', False)]
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="edx-year-h"><h2 id="edx-year-h">A December-only railroad</h2>'
 '<p>Edaville&rsquo;s own site advertises one season: the holiday festival. There were no public train rides listed for the rest of the year when we checked, so plan on the weekends after Thanksgiving.</p>'
 '<ul class="amx-cal" role="list"><li><b>Nov 27 to 29</b><span>Giving Thanks: opening weekend and the grand tree lighting.</span></li>'
 '<li><b>Dec 4 to 6</b><span>Home for the Holidays: coziest pajamas or tackiest sweater.</span></li>'
 '<li><b>Dec 11 to 13</b><span>Holidays Are Better Together: artisans and handmade gifts.</span></li>'
 '<li><b>Dec 18 to 20</b><span>Countdown to Christmas: Giving Tree donations.</span></li>'
 '<li><b>Dec 26 and 27</b><span>Let&rsquo;s Glow Crazy: neon for the finale.</span></li>'
 '<li><b>Jan to Oct</b><span>No public train season posted; the grounds host other outdoor events.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="edx-alert-h"><h3 id="edx-alert-h">First word on next December</h3><p>Pick what you want and we send one short email when Edaville posts dates.</p>'
 '<fieldset><legend class="rtt-sr">Edaville news to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Save my spot</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This email comes from Rally Takes the Train, a family train guide, not Edaville. Leave any time with one click. <a href="/privacy">Privacy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="edx-kids-h"><h2 id="edx-kids-h">Who it suits</h2>'
 + fig(WX(P_ZOO), 1600, 1200, 'A boy in a winter coat smiles as he pets goats at the festival petting zoo', 'The petting zoo, in the Classic Holiday Village.')
 + '<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free, riding on a lap. A Friday 4 pm arrival gets the lights at dusk and you home by bedtime.</span></li>'
 '<li><b>3 to 7</b><span>The peak age: Santa, cookie decorating, ponies, goats and pajamas on the Pajama Express.</span></li>'
 '<li><b>8 to 12</b><span>Skating, the Ferris wheel, Elf Boot Camp and the Snowball Fight Class, and enough patience for the steam queue.</span></li>'
 '<li><b>Grown-ups</b><span>The Jingle Bar (21 and up with ID) pours beer, cider, mead, wine and prosecco, and the carriage ride under a blanket makes a date night.</span></li></ul>'
 '<p>Four villages ring the line. Main Street greets you with treats, shops and a canopy of lights; Dickens Village has candlelight, a bistro and artisan shops; the Classic Holiday Village, inspired by Thomas Kinkade&rsquo;s paintings, holds the rink, petting zoo, ponies and character shows; and Carriage Corner Village has the carriages, giant games, hot drinks and a lighted tunnel for photos.</p>'
 + fig(WX(P_VILL), 1600, 1200, 'Families walking a path at night past small buildings and trees covered in colored lights', 'One of the four festival villages after dark.')
 + '</section>')
panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
panel = panel[:panel.rindex('</div>') + 6] if panel.count('<div') != panel.count('</div>') else panel
assert panel.count('<div') == panel.count('</div>')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Evening holiday festival on scheduled dates; times are posted with tickets on edaville.com</dd>', '<dd>Winter Wonderland weekends November 27 to December 27, 2026: Fridays 4 to 9 pm, Saturdays 2 to 9 pm, Sundays 3 to 7:30 pm; closed December 25</dd>'),
             ('<dd>$36 general admission with Holiday Express ride; $65 First-Class Pajama Express; ages 3 and under free</dd>', '<dd>2026, fees included: $38.15 General Admission with unlimited Holiday Express rides; $68.15 First-Class Pajama Express with a reserved steam seat; under 2 free</dd>'),
             ('<dd>Deck the Halls, Winter Warm Up, Holiday Artisan Marketplace, The Giving Tree, Let&#x27;s Glow Crazy</dd>', '<dd>2026 themes: Giving Thanks, Home for the Holidays, Holidays Are Better Together, Countdown to Christmas, Let&rsquo;s Glow Crazy (earlier names: Deck the Halls, Winter Warm Up, Holiday Artisan Marketplace, The Giving Tree)</dd>'),
             ('checked October 19, 2026. Confirm before you go.</p>', 'first checked October 19, 2026, and again December 8, 2026. Confirm before you go.</p>')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="edx-before-h"><h2 id="edx-before-h">Before you turn onto Pine Street</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Address.</b> 5 Pine Street, Carver, MA 02330. Turn onto Pine Street from Rochester Road; the lot is about 500 feet ahead on the right, with two entrances. Mail goes to P.O. Box 419, Carver, MA 02330.</li>'
 '<li><b>From Boston.</b> Route 3 south to Exit 16 (Route 44; it was Exit 7), Route 44 west 6.5 miles to Route 58, left on 58 for 8 miles, right on Rochester Road for a mile to Pine Street.</li>'
 '<li><b>From Cape Cod, Worcester, Providence or west of Boston.</b> Get to I-495 and take Exit 2 (Route 58), then follow Route 58 to Rochester Road. From the Cape it is about 4 miles north on 58.</li>'
 '<li><b>Parking.</b> Free and first come, first served; on the busiest nights overflow lots and a free shuttle are used. Do not park on Route 58, Meadow Road, Rochester Road, Mayflower Road or Crescent Street. Arrive 30 to 45 minutes before your entry or train time on peak weekends.</li>'
 '<li><b>Accessibility.</b> Paths are paved except the King&rsquo;s Stage audience area used for the light show. Wheelchairs, scooters and strollers are welcome (sturdy wheels help), accessible parking with a state placard or plate is in the lot nearest the main gate, and there are accessible restrooms around the grounds. Call Guest Services ahead for help, including sensory-friendly arrangements.</li>'
 '<li><b>What to bring.</b> Warm layers, hats, gloves and insulated boots. Strollers, wagons and backpacks are fine, after a quick bag check. Outside food and drink are not allowed except baby formula or milk and medical diets. Cards and Apple Pay work at the gate and most vendors.</li>'
 '<li><b>Animals.</b> Trained service dogs only; no pets or emotional support animals.</li>'
 '<li><b>Contact.</b> (508) 866-8190 or info@edaville.com.</li></ul>'
 + panel + '</section>')
near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
near = near.replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '<section class="rtt-mp-sec rtt-rv" id="nearby-sec" aria-labelledby="nearby">', 1)
near = near.replace('</section>', '<p>Want a different kind of Christmas train? Compare every <a href="/blog/christmas-train-ride-massachusetts">Christmas train ride in Massachusetts</a>, including the Cape Cod Central&rsquo;s Polar Express in Hyannis.</p></section>', 1)
share = (f'<aside class="amx amx-share" aria-labelledby="edx-share-h" data-ke-skip><img src="{WX(P_CAR, 1200)}" alt="Riders looking out the windows of a white Edaville passenger car" width="1200" height="800" loading="lazy" decoding="async"><div><h2 id="edx-share-h">Texting this to the grandparents?</h2><p>Hours, both ticket prices and the parking rules in a single link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (TIX, 'Edaville tickets (TicketSpice)'), (ED + '/plan-your-visit', 'Plan Your Visit and FAQ'), (ED + '/schedule', 'Daily Entertainment Schedule'),
    (ED + '/things-to-do', 'Things to Do'), (ED + '/our-history', 'Our History'), (ED + '/special-events', 'Themed Weekends'),
    ('https://en.wikipedia.org/wiki/Edaville_Railroad', 'Wikipedia: Edaville Railroad')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Facts come from Edaville&rsquo;s own website, ticket page and social pages and, for a few history details, Wikipedia and news reports. First written October 19, 2026; hours, prices, policies and the schedule checked again December 8, 2026. Photos are Edaville&rsquo;s own.')

FAQ = [
 ('Is Edaville still open?', 'Yes. Edaville&rsquo;s holiday festival, once called the Festival of Lights, now runs as Edaville&rsquo;s Winter Wonderland at 5 Pine Street, Carver. The 2026 season is weekends from November 27 to December 27, and every ticket includes a train ride. On December 8 the weekends of December 11 to 13, 18 to 20 and 26 and 27 were still ahead.'),
 ('What are Edaville&rsquo;s hours?', 'Fridays 4:00 to 9:00 pm, Saturdays 2:00 to 9:00 pm and Sundays 3:00 to 7:30 pm, weekends only, November 27 to December 27, 2026. It is closed weekdays and on Christmas Day.'),
 ('How much are Edaville tickets in 2026?', 'General Admission is $38.15 per person and the First-Class Pajama Express is $68.15, both with fees included. Children under 2 are free on a parent&rsquo;s lap. Food, drinks and specially ticketed events are extra.'),
 ('Where do I buy Edaville Railroad tickets?', 'On Edaville&rsquo;s ticket page, tickets.edaville.com, which runs on TicketSpice. Edaville strongly recommends buying ahead because weekend dates and popular train times sell out; only a very limited number, if any, are sold at the gate.'),
 ('Is the train ride included at Edaville?', 'Yes, with every ticket. General Admission includes unlimited rides on the diesel Holiday Express, first come, first served, with ride tickets from the booth across from the Christmas Tree Stage. First Class adds a reserved seat behind the steam engine at the time you choose.'),
 ('What is the Edaville Pajama Express?', 'The First-Class ticket: a reserved steam train seat, the VIP boarding lane, live entertainment in every car, hot chocolate, an Edaville train chocolate bar and a souvenir winter beanie, plus everything in General Admission. Kids are welcome to ride in pajamas.'),
 ('Does Edaville have the Polar Express?', 'No. Edaville runs its own Holiday Express and Pajama Express, not THE POLAR EXPRESS. The nearest licensed Polar Express is the Cape Cod Central Railroad&rsquo;s in Hyannis, about 28 miles away.'),
 ('Can I get a refund on Edaville tickets?', 'No, not even for weather; it is a rain, shine or snow event. You can change to another 2026 date in your TicketSpice account until 11:59 pm the night before, for $6.99 a ticket. If Edaville cannot open, your ticket value is returned to your account or refunded.'),
 ('Is Santa at Edaville?', 'Yes, and photos with Santa and Mrs. Claus are included. On Fridays they are out 4:15 to 7:00 and 7:15 to 8:45 pm, Saturdays 2:30 to 4:00, 4:15 to 7:00 and 7:15 to 8:45 pm, and Sundays 3:15 to 6:00 and 6:15 to 7:15 pm.'),
 ('Where is Edaville?', 'At 5 Pine Street in Carver, Massachusetts, in the South Carver cranberry country where the railroad began. The free lot is about 500 feet up Pine Street on the right. From Boston take Route 3 to Route 44 to Route 58; from the Cape, Worcester or Providence use I-495 Exit 2.'),
 ('Is parking free at Edaville?', 'Yes, all parking in the official lots is free, first come, first served. Arrive 30 to 45 minutes early on busy weekends. Street parking on Route 58, Meadow, Rochester and Mayflower Roads and Crescent Street is not allowed.'),
 ('Who founded Edaville and where does the name come from?', 'Ellis D. Atwood, a South Carver cranberry grower, who bought two-foot gauge equipment from Maine&rsquo;s Bridgton &amp; Saco River Railroad when it was scrapped in 1941. He finished the railroad with a golden spike in April 1947 and named it from his initials, E. D. A.; the early slogan was the Cranberry Belt Line.'),
 ('What happened to the original Edaville Railroad equipment?', 'When Edaville closed in the early 1990s, much of the original two-foot gauge equipment went back to Maine. The park reopened in the late 1990s with new rides and more railroad equipment. In 2025 a news report described vintage equipment being moved to make room for King Richard&rsquo;s Faire.'),
 ('Is Edaville good for toddlers?', 'Yes. Under 2 get in free, paths are paved for strollers, and there are cookie decorating, ponies, a petting zoo and Santa. It is outdoors at night in December, so dress little ones warmly and consider an early Friday or Saturday arrival.'),
 ('Can you ice skate at Edaville?', 'Yes. The larger synthetic rink in the Classic Holiday Village is included with every ticket, and skate rental is free.'),
 ('Does Edaville have food and drinks?', 'Yes, festive food and drinks are sold around the grounds, from hot cocoa, fresh-baked treats, popcorn and fried dough to full meals. Adults 21 and over can visit the Jingle Bar for cocktails, craft beer and mulled wine. Outside food and drinks are not allowed, except baby formula or milk and special medical diets.'),
 ('Is Edaville wheelchair accessible?', 'Mostly. Paths are paved except the King&rsquo;s Stage light show area, wheelchairs and scooters are welcome, accessible parking is nearest the main entrance for placard holders, and accessible restrooms are around the festival. Call (508) 866-8190 before your visit for other arrangements, including sensory-friendly ones.'),
 ('Can I bring my dog to Edaville?', 'No. Pets and emotional support animals are not allowed; trained service dogs are welcome.'),
 ('How long should I plan at Edaville?', 'Most families spend two to three hours for the train, Santa, the villages and a snack. Your ticket covers the whole evening, so you can stay until closing.'),
 ('What train museums are near Edaville?', 'The Old Colony &amp; Fall River Railroad Museum is about 22 miles away, the Cape Cod Central Railroad about 28 miles, and the Newport Railway in Rhode Island about 30 miles. Slater Mill&rsquo;s railway history exhibits in Pawtucket are about 32 miles.'),
]
strip = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Edaville: <em>{len(FAQ)} questions people search</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Winter Wonderland 2026'), ('story', 'How Edaville got its name'), ('tickets', 'Which ticket'), ('year', 'The season and alerts'),
    ('kids', 'Who it suits'), ('before', 'Before you go'), ('nearby-sec', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = H.unescape('Edaville in Carver, Massachusetts, the 1947 cranberry-bog railroad named for Ellis D. Atwood, runs its Winter Wonderland train through the lights on weekends to December 27, 2026.')
PL = {"@type": "Place", "name": "Edaville", "address": {"@type": "PostalAddress", "streetAddress": "5 Pine Street", "addressLocality": "Carver", "addressRegion": "MA", "postalCode": "02330", "addressCountry": "US"}}
def trip(key, name, desc, offers):
    return {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "provider": {"@id": f"{U}#museum"}, "itinerary": PL, "url": TIX,
            "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": TIX} for n, p in offers]}
TT = [trip('general', "Edaville's Winter Wonderland, General Admission", 'Unlimited first come, first served rides on the diesel Holiday Express through acres of lights, plus Santa photos, skating, carriage and pony rides and the festival; weekends November 27 to December 27, 2026.', [('General Admission', 38.15), ('Under 2', 0)]),
      trip('first-class', 'First-Class Pajama Express', 'Reserved seat behind the steam engine at a chosen time, VIP lane, entertainment aboard, hot chocolate, chocolate bar and souvenir beanie, plus General Admission.', [('First Class', 68.15)])]
mid = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T19:30:00-08:00'; n['description'] = LEDE
    if any(x in ts for x in ('Museum', 'TouristAttraction')) and n.get('@id', '').endswith('#museum'):
        mid = n.get('@id')
        n['description'] = LEDE
        n['priceRange'] = '$38.15 to $68.15 per person'
        n['telephone'] = '+1-508-866-8190'
        D7 = lambda *d: ['https://schema.org/' + x for x in d]
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": D7('Friday'), "opens": "16:00", "closes": "21:00", "validFrom": "2026-11-27", "validThrough": "2026-12-27"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": D7('Saturday'), "opens": "14:00", "closes": "21:00", "validFrom": "2026-11-27", "validThrough": "2026-12-27"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": D7('Sunday'), "opens": "15:00", "closes": "19:30", "validFrom": "2026-11-27", "validThrough": "2026-12-27"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": D7('Friday'), "opens": "00:00", "closes": "00:00", "validFrom": "2026-12-25", "validThrough": "2026-12-25"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares')] + [
            {"@type": "PropertyValue", "name": "General Admission 2026", "value": "$38.15 per person, fees included, unlimited Holiday Express rides; under 2 free"},
            {"@type": "PropertyValue", "name": "First-Class Pajama Express 2026", "value": "$68.15 per person, fees included, reserved steam train seat"},
            {"@type": "PropertyValue", "name": "Founded", "value": "Golden spike April 1947 by Ellis D. Atwood; name from his initials"},
            {"@type": "PropertyValue", "name": "Gauge", "value": "Two-foot narrow gauge, from Maine's Bridgton & Saco River Railroad"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert mid
for x in TT: x['provider'] = {"@id": mid}
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-edx')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
EXTRA = ('<style id="amx-edx-css">.rtt-post.rtt-post.amx-page figure.amx-ph{margin:22px 0!important;padding:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption span{display:block;font-size:12px}'
 '.rtt-post.rtt-post.amx-page .amx-share img{object-fit:cover}'
 '.rtt-post.rtt-post.amx-page .amx-show span{display:block;font-size:15px;line-height:1.5;margin-top:6px}'
 '.rtt-post.rtt-post.amx-page #christmas .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 '.rtt-post.rtt-post.amx-page .edx-board td,.rtt-post.rtt-post.amx-page .edx-two td{font:600 15px/1.4 "Nunito Sans","Archivo",sans-serif!important;font-stretch:100%!important;letter-spacing:0}'
 '.rtt-post.rtt-post.amx-page .edx-two table,.rtt-post.rtt-post.amx-page .edx-board table{min-width:0!important;width:100%!important;table-layout:fixed}'
 '.rtt-post.rtt-post.amx-page .edx-two th,.rtt-post.rtt-post.amx-page .edx-two td,.rtt-post.rtt-post.amx-page .edx-board th,.rtt-post.rtt-post.amx-page .edx-board td{white-space:normal!important;word-break:normal;overflow-wrap:anywhere}'
 '@media (max-width:560px){.rtt-post.rtt-post.amx-page .edx-two th,.rtt-post.rtt-post.amx-page .edx-two td,.rtt-post.rtt-post.amx-page .edx-board th,.rtt-post.rtt-post.amx-page .edx-board td{padding:8px 6px!important;font-size:13px!important}}'
 '</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', "Edaville: Winter Wonderland train, tickets and history"),
             ('"arkansas-missouri"', '"edaville"'), ('"amx-1"', '"amx-edaville-1"'), ('"ar-springdale"', '"ma-carver"'),
             ('"Arkansas & Missouri Railroad"', '"Edaville"'), ('"Springdale"', '"Carver"'), ('"Arkansas"', '"Massachusetts"')]:
    assert a in JS, a
    JS = JS.replace(a, b)

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + pick + year + kids + before + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-massachusetts"><span aria-hidden="true">&larr;</span> All train museums in Massachusetts</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'rtt-s1', 'look-inside', 'rtt-mp-rally', 'Bring Rally'] if (w in txt) or (w.startswith('rtt') and w in NEW)])
