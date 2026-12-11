"""The Maine state guide (Dec 10 2026, state autopilot, one pass; docs/maine-regions.md).
Maine on the site: 4 town pages and no city or region guide. 22 live event pages on them, 11 still to come after the
recheck (the Boothbay Railway Village's North Pole Express restored). One state guide takes every town page and
/christmas-events/maine; with no other guide, its weekend page lists its own cards."""
import os, re, html as _H
from ev_me_all import A, pick
ME = dict(st='ME', state_name='Maine', state_hub='/maine-events/best-christmas-activities', folder='maine-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-maine', 'Maine Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
STATE = '/maine-events/best-christmas-activities'
E = pick('me')

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026). Town pages this guide takes in: Portland (597 impressions, 36 clicks), Bangor
# (446, 22). The state's searches are trains: the Polar Express in Portland (its event page 5,525 impressions, 31 clicks at 8.1;
# its ride page 3,966) and the Maine train guide (5,139), so the description names no train (guideSkip). The Damariscotta
# Villages of Light parade (935, 64 clicks) is past. The guide leads with Gardens Aglow at Coastal Maine Botanical Gardens
# (no page of ours wins its name); the weekend page with the Boothbay Harbor Gingerbread Spectacular.
R = dict(ME, key='maine', lat=44.3, lng=-69.8, path=STATE, name='Maine',
         short='Maine', say='Maine', around='across Maine', area='Maine', state=True, nav=None, **{'in': 'in Maine'},
         h1='Christmas Events in Maine for Kids, Families and Couples (2026): Portland, Boothbay Harbor, Kennebunkport and Kittery',
         seo_title='Maine Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Maine: Gardens Aglow in Boothbay, the Gingerbread Spectacular, a Santa train at Boothbay Railway Village and more.',
         state_line=('<p class="rb-q">Looking for a Christmas train? Our <a href="/blog/christmas-train-ride-maine">Maine Christmas train rides guide</a> '
                     'has every ride in the state, the Polar Express in Portland among them.</p>'),
         towns=['Portland', 'Kennebunkport', 'Kittery', 'Boothbay', 'Boothbay Harbor'],
         picks=['gardens-aglow-boothbay-me', 'the-polar-express-train-ride-portland-me', 'north-pole-express-boothbay-me', 'gingerbread-spectacular-boothbay-harbor-me',
                'the-pigeon-gets-a-big-time-holiday-extravaganza-portland-me', 'prelude-family-street-festival-kennebunkport-me', 'winter-solstice-lantern-walk-boothbay-harbor-me',
                'santa-and-friends-storytime-boothbay-harbor-me', 'camp-encore-jingle-bell-jubilee-kittery-me', 'holiday-potluck-and-carol-sing-boothbay-harbor-me',
                'family-movie-and-pizza-night-home-alone-kittery-me'],
         nb=[('/blog/christmas-train-ride-maine', 'Maine Christmas trains')],
         faq_events=['gardens-aglow-boothbay-me', 'north-pole-express-boothbay-me', 'gingerbread-spectacular-boothbay-harbor-me',
                     'the-pigeon-gets-a-big-time-holiday-extravaganza-portland-me', 'winter-solstice-lantern-walk-boothbay-harbor-me', 'prelude-family-street-festival-kennebunkport-me'])

LEDE = ('Maine&rsquo;s Christmas is a coastal one: a botanical garden of lights in Boothbay, gingerbread castles in the Boothbay Harbor Opera House, a Santa train on the Portland waterfront and a street festival in Kennebunkport. '
        'Gardens Aglow runs Thursday to Sunday evenings to January 2, the Boothbay Railway Village sends its North Pole Express out on December weekends, and the Children&rsquo;s Museum and Theatre in Portland stages a Mo Willems holiday musical to December 30. '
        'On the shortest day, December 21, the Boothbay Region Land Trust lines a pond trail with lanterns. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A Saturday morning on the <a href="/christmas-events/north-pole-express-boothbay-me">North Pole Express</a> at Boothbay Railway Village, where Santa boards at Thorndike Station.'),
       ('With the grandparents and cousins', 'An evening walk through <a href="/christmas-events/gardens-aglow-boothbay-me">Gardens Aglow</a>, a mile of lit paths with two giant trolls in the woods.'),
       ('Just the two of us', 'The <a href="/christmas-events/winter-solstice-lantern-walk-boothbay-harbor-me">Winter Solstice Lantern Walk</a>, a pond trail by lantern light with a fire pit at the end.')]
HOW_H = 'How we&rsquo;d plan a Maine Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Kittery, Kennebunkport and Portland sit along I-95 within about 45 minutes; Boothbay is an hour north of Portland up Route 1, so we would give it its own day.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Buy ahead.</strong> Gardens Aglow, both Santa trains and the theatre sell timed or reserved tickets, and several sell out; the Boothbay Harbor events and the lantern walk need nothing but a warm coat.']
BIG_P = 'Eleven to build a Maine December around, from Gardens Aglow in Boothbay to the theatre in Portland. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Portland, Kennebunkport, Kittery and the Boothbay region'
DAYS_H = 'Our perfect Christmas day in Maine, three ways'
DAYS_P = 'A Boothbay Saturday with our kids, a Portland day with the whole family, and a solstice evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A Santa train, gingerbread castles, then the garden lights', lede='Saturday, December 12, Boothbay and Boothbay Harbor.',
      stops=[('10:45 am', 'north-pole-express-boothbay-me', 'North Pole Express', 'Boothbay Railway Village; tickets online only, check in at Freeport Station.'),
             ('1 pm', 'gingerbread-spectacular-boothbay-harbor-me', 'Gingerbread Spectacular', 'The Opera House in Boothbay Harbor, free to see until 4 pm.'),
             ('4 pm', 'gardens-aglow-boothbay-me', 'Gardens Aglow', 'Coastal Maine Botanical Gardens; arrive within 15 minutes of your ticket time.')],
      x=f'Stay for story time? <a href="#{cid("santa-and-friends-storytime-boothbay-harbor-me")}" data-card="">Santa and Friends Storytime</a> is at the library at 2 pm that day.'),
 dict(k='family', who='With the whole family', ti='A musical and the Polar Express', lede='Saturday, December 19, Portland.',
      stops=[('11 am', 'the-pigeon-gets-a-big-time-holiday-extravaganza-portland-me', 'The Pigeon Gets a Big Time Holiday Extravaganza', 'Maddy&rsquo;s Theatre at Thompson&rsquo;s Point; about 75 minutes.'),
             ('2:45 pm', 'the-polar-express-train-ride-portland-me', 'The Polar Express Train Ride', 'From the Ocean Gateway Terminal; book the first open departure.')],
      x=f'South of Portland instead? <a href="#{cid("camp-encore-jingle-bell-jubilee-kittery-me")}" data-card="">Camp ENCORE&rsquo;s Jingle Bell Jubilee</a> plays Kittery on December 12 and 13.'),
 dict(k='couple', who='Just the two of us', ti='Lanterns on the shortest day', lede='Monday, December 21, Boothbay Harbor. We&rsquo;d book the sitter early.',
      stops=[('4 pm', 'winter-solstice-lantern-walk-boothbay-harbor-me', 'Winter Solstice Lantern Walk', 'A half mile around the pond by lantern light; come any time until 7.')],
      x=f'A weekend instead? <a href="#{cid("gardens-aglow-boothbay-me")}" data-card="">Gardens Aglow</a> is open Thursday to Sunday evenings to January 2.'),
]
TR_H = 'Christmas train rides in Maine'
TR_P = 'Maine&rsquo;s Christmas trains run on the Portland waterfront, in Boothbay, Alna and Unity. Each ride page on our train guide has the dates and seats.'
TRAINS = [dict(k='near', who='Christmas trains', ti='Santa trains in Maine', lede='Each ride page has the dates, prices and seats.',
               rows=[('Dates on its page', '/christmas-train-rides/maine/polar-express-train-ride-portland', 'The Polar Express Train Ride', 'Portland', 'The Maine Narrow Gauge Railroad&rsquo;s ride from the Portland waterfront.'),
                     ('Dates on its page', '/christmas-train-rides/maine/north-pole-express-boothbay', 'North Pole Express', 'Boothbay', 'The Boothbay Railway Village&rsquo;s Santa train.'),
                     ('Dates on its page', '/christmas-train-rides/maine/victorian-christmas-train-and-market-alna', 'Victorian Christmas Train and Market', 'Alna', 'A Victorian Christmas on the line at Alna.'),
                     ('Dates on its page', '/christmas-train-rides/maine/kringle-flyer-unity', 'Kringle Flyer', 'Unity', 'A Christmas ride from Unity.')])]
TR_X = 'Our <a href="/blog/christmas-train-ride-maine">Maine Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_LINKS = [('/blog/christmas-train-ride-maine', 'Maine Christmas train rides'),
               ('/christmas-train-rides/maine/polar-express-train-ride-portland', 'The Polar Express, Portland')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
BREAK_H = 'Things to do in Maine with kids December 26 to 30, 2026'
BREAK_P = 'After Christmas, Gardens Aglow keeps going to January 2, the Polar Express runs December 26 to 28, and the Pigeon musical plays in Portland to December 30.'
BREAK = [('December 26 to 30', [('gardens-aglow-boothbay-me', 'to January 2, closed New Year&rsquo;s Day.'),
                                 ('the-polar-express-train-ride-portland-me', 'December 26, 27 and 28 from 2:45 pm.'),
                                 ('the-pigeon-gets-a-big-time-holiday-extravaganza-portland-me', 'to December 30.')])]
CALM_P = 'The Boothbay Harbor library&rsquo;s Santa story time is short, and the Kittery library&rsquo;s movie night comes with pizza.'
CALM = [('Small and short', [('santa-and-friends-storytime-boothbay-harbor-me', 'stories with Santa at 2 pm on December 12.'),
                             ('family-movie-and-pizza-night-home-alone-kittery-me', 'Home Alone and pizza on December 16.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Maine',
            lede='Christmas on the Maine coast grew out of its harbor towns: a gingerbread show in the Boothbay Harbor Opera House, a narrow gauge railroad on the Portland waterfront, and a botanical garden that lights its woods all winter.',
            steps=[('Boothbay', 'Gardens Aglow', 'Coastal Maine Botanical Gardens lights about a mile of paths, with its giant trolls Roskva and Lilja waiting in the woods.'),
                   ('Boothbay Harbor', 'Gingerbread Spectacular', 'Local builders fill the Opera House with gingerbread houses and castles, judged for prizes like Best Representation of a Local Landmark.'),
                   ('Portland', 'The Polar Express', 'The Maine Narrow Gauge Railroad runs the story&rsquo;s train from the Ocean Gateway Terminal, with Santa boarding at the North Pole.'),
                   ('2026', 'This year', 'The Boothbay Railway Village&rsquo;s North Pole Express leaves from its 1912 Freeport Station on December weekends.')],
            today=[('Gardens Aglow', 'Boothbay, Thursday to Sunday to January 2, 2027.'), ('The Polar Express', 'Portland, select days to December 28.'),
                   ('North Pole Express', 'Boothbay, December 12, 13, 19 and 20.'), ('Gingerbread Spectacular', 'Boothbay Harbor, December 11 to 13.'),
                   ('Winter Solstice Lantern Walk', 'Boothbay Harbor, December 21.')],
            kid='At Gardens Aglow, two giant wooden trolls named Roskva and Lilja live in the woods, and you can hunt for them along the lit paths.')
HIST_FAQ = [('When is Gardens Aglow?', 'November 14, 2026 to January 2, 2027, Thursday to Sunday plus select dates, 4 to 9 pm, at Coastal Maine Botanical Gardens in Boothbay. It is closed Thanksgiving, December 24 and 25 and January 1, and tickets must be bought ahead.'),
            ('When is the North Pole Express in Boothbay?', 'Saturdays and Sundays, December 12, 13, 19 and 20, 2026, at the Boothbay Railway Village; trains leave eight times a day from 10:45 am. Tickets are $21 a person, online only.'),
            ('Which towns does this guide cover?', 'Portland, Kennebunkport and Kittery in southern Maine, and Boothbay and Boothbay Harbor on the Midcoast.'),
            ('Is there a Christmas train in Maine?', 'Yes. The Polar Express runs from the Portland waterfront to December 28, the North Pole Express runs at the Boothbay Railway Village, and there are rides at Alna and Unity. Our Maine train guide has every ride.')]
EXTRA_SQL = []
