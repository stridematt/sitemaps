"""The West Virginia state guide (Dec 10 2026, state autopilot, one pass; docs/west-virginia-regions.md).
West Virginia on the site: 5 town pages and no city or region guide. 18 live event pages on them, 11 still to come after the
recheck, plus Oglebay's Festival of Lights in Wheeling, the flagship the site was missing (a new event page). One state guide
takes every town page and /christmas-events/west-virginia; with no other guide, its weekend page lists its own cards."""
import os, re, html as _H
from ev_wv_all import A, pick
WV = dict(st='WV', state_name='West Virginia', state_hub='/west-virginia-events/best-christmas-activities', folder='west-virginia-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-west-virginia', 'West Virginia Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
STATE = '/west-virginia-events/best-christmas-activities'
E = pick('wv')

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026). Town pages this guide takes in: /christmas-events/west-virginia (596 impressions,
# 32 clicks), Charleston (428, 15). Statewide searches are trains: the West Virginia train guide (5,256), the North Pole Express
# in Romney (1,356) and Christmas at Cass (721), so this guide names no train in its description. "charleston wv christmas
# parade 2026" (203) is for a parade on December 10, over by the time this guide is published. The guide leads with Oglebay's
# Festival of Lights (new page; no page of ours ranks for it); the weekend page with the St. Albans Festival of Lights.
R = dict(WV, key='west-virginia', lat=38.6, lng=-80.6, path=STATE, name='West Virginia',
         short='West Virginia', say='West Virginia', around='across West Virginia', area='West Virginia', state=True, nav=None, **{'in': 'in West Virginia'},
         h1='Christmas Events in West Virginia for Kids, Families and Couples (2026): Charleston, Wheeling, St. Albans and Princeton',
         seo_title='West Virginia Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across West Virginia: Oglebay&rsquo;s Festival of Lights in Wheeling, the St. Albans lights, Santa at the Clay Center and more.',
         state_line=('<p class="rb-q">Looking for a Christmas train? Our <a href="/blog/christmas-train-ride-west-virginia">West Virginia Christmas train rides guide</a> '
                     'has every ride in the state, from Romney to Cass.</p>'),
         towns=['Charleston', 'St. Albans', 'Hurricane', 'Belle', 'Princeton', 'Wheeling'],
         picks=['oglebay-festival-of-lights-wheeling-wv', 'st-albans-festival-of-lights-wv', 'the-nutcracker-presented-by-charleston-ballet-and-wv-symphony-wv',
                'cirque-dreams-holidaze-charleston-wv', 'christmas-express-a-magical-holiday-adventure-princeton-wv', 'santa-saturday-charleston-wv',
                'santa-house-at-roadside-park-st-albans-wv', 'the-nutcracker-at-towngate-theatre-wheeling-wv', 'hurricane-christmas-parade-wv',
                'winter-wonderlabs-charleston-wv', 'saturday-afternoon-matinee-rudolph-belle-wv', 'early-explorers-winter-story-times-charleston-wv'],
         nb=[('/blog/christmas-train-ride-west-virginia', 'West Virginia Christmas trains')],
         faq_events=['oglebay-festival-of-lights-wheeling-wv', 'st-albans-festival-of-lights-wv', 'the-nutcracker-presented-by-charleston-ballet-and-wv-symphony-wv',
                     'christmas-express-a-magical-holiday-adventure-princeton-wv', 'santa-saturday-charleston-wv', 'the-nutcracker-at-towngate-theatre-wheeling-wv'])

LEDE = ('West Virginia&rsquo;s Christmas is spread along its river valleys: Oglebay Park above Wheeling turns into miles of lights, St. Albans lights its city park west of Charleston, and the Clay Center in the capital fills December with Santa, a circus and The Nutcracker. '
        'Oglebay&rsquo;s Festival of Lights runs every night to January 3, the St. Albans drive-through is free to December 23 with Santa in his house across from Kroger, and Princeton&rsquo;s railroad museum runs a Christmas Express morning with Santa and a conductor on December 12. '
        'Wheeling&rsquo;s Towngate Theatre has its own Nutcracker the weekend before Christmas. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A December 12 morning on the <a href="/christmas-events/christmas-express-a-magical-holiday-adventure-princeton-wv">Christmas Express</a> in Princeton, with Santa, a conductor and a plush for every child.'),
       ('With the grandparents and cousins', 'A slow drive through <a href="/christmas-events/oglebay-festival-of-lights-wheeling-wv">Oglebay&rsquo;s Festival of Lights</a>, then the zoo&rsquo;s Arctic Express train.'),
       ('Just the two of us', 'An evening of <a href="/christmas-events/the-nutcracker-presented-by-charleston-ballet-and-wv-symphony-wv">The Nutcracker</a> at the Clay Center, with the symphony playing live.')]
HOW_H = 'How we&rsquo;d plan a West Virginia Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Charleston, St. Albans, Hurricane and Belle sit along I-64 within half an hour; Wheeling is about three hours north and Princeton about 90 minutes south, so each is a trip of its own.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Check the roads first.</strong> Mountain weather can close a route quickly in December; the light shows run nightly, so there is always another night.']
BIG_P = 'Twelve to build a West Virginia December around, from Oglebay&rsquo;s lights in Wheeling to the Clay Center in Charleston. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Charleston, St. Albans, Hurricane, Belle, Princeton and Wheeling'
DAYS_H = 'Our perfect Christmas day in West Virginia, three ways'
DAYS_P = 'A Charleston Saturday with our kids, a Wheeling day with the whole family, and a Charleston evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa at the museum, a parade, then the park lights', lede='Saturday, December 12, Charleston, Hurricane and St. Albans.',
      stops=[('10 am', 'santa-saturday-charleston-wv', 'Santa Saturday', 'The Clay Center museum; Santa is there noon to 2, so do the exhibits first.'),
             ('12 pm', 'hurricane-christmas-parade-wv', 'Hurricane Christmas Parade', 'Or the parade in Hurricane at noon, about 25 minutes west.'),
             ('6 pm', 'st-albans-festival-of-lights-wv', 'St. Albans Festival of Lights', 'Free, by car through City Park; Santa&rsquo;s house is on MacCorkle Avenue.')],
      x=f'Farther south? The <a href="#{cid("christmas-express-a-magical-holiday-adventure-princeton-wv")}" data-card="">Christmas Express</a> in Princeton starts at 11 am the same day.'),
 dict(k='family', who='With the whole family', ti='A Wheeling show and Oglebay after dark', lede='Sunday, December 20, Wheeling.',
      stops=[('3 pm', 'the-nutcracker-at-towngate-theatre-wheeling-wv', 'The Nutcracker at Towngate Theatre', 'The only matinee of the run, and an easy one for younger children.'),
             ('5:30 pm', 'oglebay-festival-of-lights-wheeling-wv', 'Oglebay Festival of Lights', 'Drive the lights at dusk, then walk the hilltop and the Good Zoo.')],
      x=f'In Charleston instead? <a href="#{cid("winter-wonderlabs-charleston-wv")}" data-card="">Winter WonderLabs</a> at the Clay Center runs drop-in labs from December 26.'),
 dict(k='couple', who='Just the two of us', ti='A night at the Clay Center', lede='Wednesday, December 16, Charleston. We&rsquo;d book the sitter early.',
      stops=[('7 pm', 'cirque-dreams-holidaze-charleston-wv', 'Cirque Dreams Holidaze', 'About 90 minutes of aerialists, jugglers and singers.')],
      x=f'A weekend instead? <a href="#{cid("the-nutcracker-presented-by-charleston-ballet-and-wv-symphony-wv")}" data-card="">The Nutcracker</a> with the symphony is December 11 and 12 at the same hall.'),
]
TR_H = 'Christmas train rides in West Virginia'
TR_P = 'West Virginia&rsquo;s Christmas trains run from Romney and from Cass in the mountains. Each ride page on our train guide has the dates and seats.'
TRAINS = [dict(k='near', who='Christmas trains', ti='Santa trains in West Virginia', lede='Each ride page has the dates, prices and seats.',
               rows=[('Dates on its page', '/christmas-train-rides/west-virginia/north-pole-express-romney', 'North Pole Express', 'Romney', 'A Christmas train from Romney in the Potomac Highlands.'),
                     ('Dates on its page', '/christmas-train-rides/west-virginia/christmas-at-cass', 'Christmas at Cass', 'Cass', 'Holiday rides on the Cass Scenic Railroad.')])]
TR_X = 'Our <a href="/blog/christmas-train-ride-west-virginia">West Virginia Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_LINKS = [('/blog/christmas-train-ride-west-virginia', 'West Virginia Christmas train rides'),
               ('/christmas-train-rides/west-virginia/north-pole-express-romney', 'North Pole Express, Romney')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
BREAK_H = 'Things to do in West Virginia with kids December 26 to 30, 2026'
BREAK_P = 'After Christmas, Oglebay&rsquo;s lights run every night to January 3, the St. Albans lights open once more on December 26, and the Clay Center has drop-in WonderLabs on December 26, 28, 29 and 30.'
BREAK = [('December 26 to 30', [('oglebay-festival-of-lights-wheeling-wv', 'nightly to January 3.'),
                                 ('st-albans-festival-of-lights-wv', 'one last night on Saturday, December 26.'),
                                 ('winter-wonderlabs-charleston-wv', 'a different lab each day, December 26, 28, 29 and 30.')])]
CALM_P = 'The Clay Center&rsquo;s Friday story times are short and gentle, and the Belle library&rsquo;s matinee asks families to bring a pillow and blanket.'
CALM = [('Small and short', [('early-explorers-winter-story-times-charleston-wv', 'a Friday story and activity for ages 1 to 6.'),
                             ('saturday-afternoon-matinee-rudolph-belle-wv', 'Rudolph with popcorn on December 19.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in West Virginia',
            lede='West Virginia keeps its biggest Christmas traditions in its parks and its railroad towns: Oglebay above Wheeling, the St. Albans city park, and the Princeton Railroad Museum, where Santa rides along with a conductor.',
            steps=[('Wheeling', 'Oglebay', 'Oglebay Park&rsquo;s Festival of Lights, presented by WesBanco for more than ten years, spreads millions of lights across the park, the hilltop and the Good Zoo.'),
                   ('St. Albans', 'Festival of Lights', 'The city lights St. Albans City Park for a free drive-through, with Santa&rsquo;s house on MacCorkle Avenue.'),
                   ('Princeton', 'Christmas Express', 'The railroad museum on Mercer Street gives children a Santa visit, a conductor and a scavenger hunt through its rooms.'),
                   ('2026', 'This year', 'The Charleston Ballet and the West Virginia Symphony play The Nutcracker at the Clay Center on December 11 and 12.')],
            today=[('Oglebay Festival of Lights', 'Wheeling, nightly to January 3, 2027.'), ('St. Albans Festival of Lights', 'St. Albans, nightly to December 23, and December 26.'),
                   ('Santa House at Roadside Park', 'St. Albans, nightly to December 23.'), ('The Nutcracker at Towngate Theatre', 'Wheeling, December 18 to 20.'),
                   ('Winter WonderLabs', 'Clay Center, Charleston, December 26 to 30.')],
            kid='At the Good Zoo during the Festival of Lights, a Wish for Snow show ends with snowflakes falling over the patio.')
HIST_FAQ = [('When is Oglebay&rsquo;s Festival of Lights?', 'Nightly through January 3, 2027, from dusk to midnight, holidays included, at Oglebay Park in Wheeling. Oglebay says Monday to Wednesday and an early arrival between 5 and 6 pm mean shorter waits.'),
            ('When is the St. Albans Festival of Lights?', 'Nightly from 6 to 9 pm, November 27 to December 23, 2026, plus December 26, at St. Albans City Park, 931 Observatory Drive. Admission is free, by car.'),
            ('Which towns does this guide cover?', 'Charleston, St. Albans, Hurricane and Belle in the Kanawha Valley, Princeton in the south, and Wheeling in the Northern Panhandle.'),
            ('Is there a Christmas train in West Virginia?', 'Yes. The North Pole Express runs from Romney and Christmas at Cass from Cass. Our West Virginia train guide has every ride, with dates and prices.')]
EXTRA_SQL = []
