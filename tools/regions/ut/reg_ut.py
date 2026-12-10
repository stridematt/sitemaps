"""The Utah state guide (Dec 10 2026, state autopilot, one pass; docs/utah-regions.md).
Utah on the site: the Salt Lake City city guide (built earlier, 62 cards, its weekend page ranks) and 16 town pages with
about 40 live events, 24 of them still to come and checked on their hosts' pages. No cluster outside Salt Lake City
reaches the 15-event floor (St. George and Washington County 9, Cache Valley 3, Ogden and Davis County 5, Utah County 5),
so one state guide takes every town page and /christmas-events/utah. Its weekend page pools the Salt Lake City guide."""
import os, re, html as _H
from ev_ut_all import A, pick
UT = dict(st='UT', state_name='Utah', state_hub='/utah-events/best-christmas-activities', folder='utah-events',
          tz='America/Denver', off='-07:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-utah', 'Utah Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/utah-events/{}/best-christmas-activities'
SLC = G.format('salt-lake-city')
STATE = '/utah-events/best-christmas-activities'
E = pick('ut')

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026): the statewide searches are trains ("christmas train utah", the Utah train
# guide's 4,410 impressions) and the Salt Lake City guide's events (Aquarium Lantern Festival 1,742, Luminaria 1,168,
# ZooLights). Town pages this guide takes in: St. George (501 impressions, 22 clicks), Logan (458, 14), Provo (204),
# /christmas-events/utah (148, 9 clicks), American Fork (124), Orem (87), Springville (83), Tooele (75), Ogden (63).
# "ogden christmas parade 2026" (436) and "logan christmas parade" are past for 2026. Event pages that already win their
# names stay out of the description (guideSkip): Tuacahn's Christmas in the Canyon (225 impressions, 8 clicks at 7.1),
# the Parade of Gingerbread Homes (149, 7 at 5.7), the North Pole at Barker Park (57, 10 at 4.9), Ogden Christmas Village
# (the Salt Lake City guide's demand list). The guide leads with the Red Hills Desert Garden lights in St. George (its page:
# 661 impressions, 10 clicks at 8.4, no page of ours leads with it); the weekend page with Zoo Lights at Zootah in Logan.
NAV = dict(G=G, state='Utah',
           regions=[('salt-lake-city', 'Salt Lake City', 'Salt Lake City, Sandy, Draper, West Jordan, South Jordan, Murray, Lehi, Herriman and the Wasatch Front', [])],
           here=['St. George', 'Ivins', 'Hurricane', 'Logan', 'Wellsville', 'Ogden', 'North Ogden', 'Provo', 'Springville', 'Tooele'],
           here_name='St. George, Logan, Ogden, Provo and the rest of Utah',
           weekend='/utah-events/best-christmas-activities/this-weekend',
           intro='Rally covers Utah with a Salt Lake City guide and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(UT, key='utah', lat=39.3, lng=-111.7, path=STATE, name='Utah',
         short='Utah', say='Utah', around='across Utah', area='Utah', state=True, nav=NAV, **{'in': 'in Utah'},
         h1='Christmas Events in Utah for Kids, Families and Couples (2026): St. George, Logan, Ogden and Provo',
         seo_title='Utah Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Utah: the Red Hills Desert Garden lights in St. George, Zoo Lights at Zootah in Logan, Pioneer Christmas in Provo and more.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our <a href="' + SLC + '">Salt Lake City guide</a> has every event we checked '
                     'in Salt Lake City and its suburbs, from Hogle Zoo to Thanksgiving Point.</p>'),
         towns=['St. George', 'Ivins', 'Hurricane', 'Washington', 'Logan', 'Wellsville', 'Ogden', 'North Ogden', 'Layton', 'Clearfield', 'Provo', 'Springville',
                'Pleasant Grove', 'Murray', 'Tooele'],
         picks=['holiday-lights-at-red-hills-desert-garden-st-george-ut', 'zoo-lights-at-zootah-logan-ut', 'ogden-christmas-village-ut',
                'pioneer-christmas-at-the-provo-pioneer-village-ut', 'tuacahns-christmas-in-the-canyon-ivins-ut', 'christmas-time-at-staheli-family-farm-washington-ut',
                'sleigh-rides-on-the-farm-wellsville-ut', 'parade-of-gingerbread-homes-logan-ut', 'spirit-of-christmas-st-george-ut',
                'breakfast-with-santa-at-union-station-ogden-ut', 'hurricane-valley-christmas-tree-festival-ut', 'the-north-pole-at-barker-park-santa-and-reindeer-north-ogden-ut'],
         nb=[(SLC, 'Salt Lake City')],
         faq_events=['holiday-lights-at-red-hills-desert-garden-st-george-ut', 'zoo-lights-at-zootah-logan-ut', 'ogden-christmas-village-ut',
                     'pioneer-christmas-at-the-provo-pioneer-village-ut', 'tuacahns-christmas-in-the-canyon-ivins-ut', 'sleigh-rides-on-the-farm-wellsville-ut'])

LEDE = ('Utah outside Salt Lake City splits into two Christmases: red rock and warm afternoons around St. George, and snow, sleighs and zoo lights up north in Cache Valley and Ogden. '
        'The Red Hills Desert Garden in St. George is lit and free every night to December 31, Tuacahn in Ivins has its Live Nativity at 7 pm and a little train most nights to December 23, and Zootah in Logan opens its lights Thursday to Sunday evenings. '
        'Ogden Christmas Village glows on Washington Boulevard into New Year&rsquo;s Day, and the Provo Pioneer Village holds a free Pioneer Christmas on December 11, 12 and 14. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'An evening at <a href="/christmas-events/ogden-christmas-village-ut">Ogden Christmas Village</a>, where Santa sits in the village most nights to December 23.'),
       ('With the grandparents and cousins', 'A wagon ride and cocoa at <a href="/christmas-events/sleigh-rides-on-the-farm-wellsville-ut">the American West Heritage Center</a> in Wellsville.'),
       ('Just the two of us', 'A walk through the <a href="/christmas-events/holiday-lights-at-red-hills-desert-garden-st-george-ut">Red Hills Desert Garden lights</a> in St. George, free and open until 10 pm.')]
HOW_H = 'How we&rsquo;d plan a Utah Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. St. George is about four hours south of Salt Lake City and Logan about an hour and a half north, so we would give each end of the state its own day or its own weekend.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Use the Salt Lake City guide for the Wasatch Front.</strong> Hogle Zoo, Temple Square, Thanksgiving Point and the suburbs from Sandy to Lehi are on that guide; this page covers the rest of the state.']
BIG_P = 'Twelve to build a Utah December around, from the desert garden in St. George to the zoo in Logan. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in St. George, Logan, Ogden, Provo, Springville and the rest of Utah outside Salt Lake City'
DAYS_H = 'Our perfect Christmas day in Utah, three ways'
DAYS_P = 'An Ogden Saturday with our kids, a Cache Valley day with the whole family, and a St. George evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa at breakfast, then the village lights', lede='Saturday, December 12, Ogden.',
      stops=[('9 am', 'breakfast-with-santa-at-union-station-ogden-ut', 'Breakfast with Santa at Union Station', '$35 a person, with a present for every child; buy only through the city&rsquo;s page.'),
             ('5 pm', 'ogden-christmas-village-ut', 'Ogden Christmas Village', 'Free on Washington Boulevard; the lights come on at 5 and Santa is in the village Saturday evenings.')],
      x=f'In Utah County instead? <a href="#{cid("pioneer-christmas-at-the-provo-pioneer-village-ut")}" data-card="">Pioneer Christmas</a> at the Provo Pioneer Village is free that evening from 5 to 8 pm.'),
 dict(k='family', who='With the whole family', ti='A farm wagon by day, zoo lights by night', lede='Saturday, December 12, Cache Valley.',
      stops=[('11 am', 'sleigh-rides-on-the-farm-wellsville-ut', 'Holiday rides at the American West Heritage Center', 'Wellsville; tickets are sold 10 am to 3 pm and the last ride leaves at 3:30.'),
             ('4:30 pm', 'zoo-lights-at-zootah-logan-ut', 'Zoo Lights at Zootah', 'Logan, 4:30 to 8 pm; Santa is there on Saturdays before Christmas.')],
      x=f'Downtown Logan&rsquo;s <a href="#{cid("parade-of-gingerbread-homes-logan-ut")}" data-card="">Parade of Gingerbread Homes</a> is free in shop windows all month, and you can vote for a favorite.'),
 dict(k='couple', who='Just the two of us', ti='A show, then a garden walk', lede='Friday, December 18, St. George. We&rsquo;d book the sitter early.',
      stops=[('7 pm', 'spirit-of-christmas-st-george-ut', 'Spirit of Christmas', 'Diamond Arts&rsquo; show at the Eccles Fine Arts Center at Utah Tech, 7 to 9 pm.'),
             ('9:15 pm', 'holiday-lights-at-red-hills-desert-garden-st-george-ut', 'Holiday Lights at Red Hills Desert Garden', 'Free and open until 10 pm.')],
      x=f'Out in Washington Fields instead? <a href="#{cid("christmas-time-at-staheli-family-farm-washington-ut")}" data-card="">Christmas Time at Staheli Family Farm</a> opens at 6 pm with fire pits and hot chocolate.'),
]
TR_H = 'Christmas train rides in Utah'
TR_P = 'Utah&rsquo;s big Santa train runs from Heber City, about an hour from Salt Lake City and Provo. Its ride page on our train guide has the dates and seats.'
TRAINS = [dict(k='near', who='Christmas trains', ti='Santa trains in Utah', lede='The ride page has the dates, prices and seats.',
               rows=[('Dates on its page', '/christmas-train-rides/utah/north-pole-express-heber-city', 'The North Pole Express', 'Heber City',
                      'Heber Valley Railroad&rsquo;s evening trains from its Heber City depot, into the week after Christmas.')])]
TR_X = 'Our <a href="/blog/christmas-train-ride-utah">Utah Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_LINKS = [('/blog/christmas-train-ride-utah', 'Utah Christmas train rides'),
               ('/christmas-train-rides/utah/north-pole-express-heber-city', 'The North Pole Express, Heber City')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
BREAK_H = 'Things to do in Utah with kids December 26 to 30, 2026'
BREAK_P = 'After Christmas, Zootah&rsquo;s lights in Logan open every evening from December 26 to 31, the Red Hills garden in St. George stays lit to December 31, and Ogden Christmas Village runs to New Year&rsquo;s Day.'
BREAK = [('December 26 to 30', [('zoo-lights-at-zootah-logan-ut', 'open every evening December 26 to 31, 4:30 to 8 pm.'),
                                 ('holiday-lights-at-red-hills-desert-garden-st-george-ut', 'free and lit nightly to December 31.'),
                                 ('ogden-christmas-village-ut', 'the lights stay on through January 1.'),
                                 ('parade-of-gingerbread-homes-logan-ut', 'in downtown Logan windows to December 31.')])]
CALM_P = 'The Murray library&rsquo;s half-hour story time with Mrs. Claus is small and short, and the Red Hills garden is an easy stroller loop any night.'
CALM = [('Small and short', [('story-time-with-mrs-claus-murray-ut', 'a half-hour library story time on December 21.'),
                             ('free-santa-visits-at-santas-house-springville-ut', 'a free Santa visit in Springville, two hours on set evenings.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Utah',
            lede='Utah&rsquo;s towns keep Christmas close to their pioneer history and their landscape: a pioneer village in Provo, a heritage farm in Cache Valley, a railroad station in Ogden and a red rock amphitheatre near St. George.',
            steps=[('Ogden', 'Christmas Village', 'Ogden City lights its downtown village every year from the Saturday after Thanksgiving through January 1.'),
                   ('27 years', 'Parade of Gingerbread Homes', 'Downtown Logan puts artist-made gingerbread houses in its storefronts, and visitors vote for a favorite.'),
                   ('Provo', 'Pioneer Christmas', 'The Provo Pioneer Village opens its cabins for an old-fashioned evening of music, crafts and Father Christmas.'),
                   ('2026', 'This year', 'Tuacahn&rsquo;s Christmas in the Canyon runs from November 27 to December 23, with a Live Nativity in the amphitheatre at 7 pm.')],
            today=[('Holiday Lights at Red Hills Desert Garden', 'St. George, nightly to December 31, free.'), ('Zoo Lights at Zootah', 'Logan, Thursday to Sunday evenings, daily December 26 to 31.'),
                   ('Ogden Christmas Village', 'Downtown Ogden, through January 1, 2027.'), ('Pioneer Christmas', 'Provo, December 11, 12 and 14, 5 to 8 pm.'),
                   ('Christmas in the Canyon', 'Tuacahn, Ivins, to December 23.')],
            kid='At the Logan gingerbread homes, every shop with a house has a ballot box, so you can vote for your favorite and the top six win a prize.')
HIST_FAQ = [('When are the holiday lights at Red Hills Desert Garden?', 'Nightly from November 25 to December 31, 2026, open until 10 pm, at 375 E. Red Hills Parkway in St. George. Admission is free.'),
            ('When is Zoo Lights at Zootah in Logan?', 'December 3 to 6, 10 to 13, 17 to 20 and 26 to 31, 2026, from 4:30 to 8 pm, at Zootah at Willow Park. Adult tickets are $11; Santa visits on Saturdays before Christmas.'),
            ('Which areas does this guide cover?', 'St. George, Ivins, Hurricane and Washington, Logan and Wellsville, Ogden, North Ogden, Layton and Clearfield, Provo, Springville and Pleasant Grove, Murray and Tooele. Salt Lake City and its suburbs have their own guide.'),
            ('Is there a Christmas train in Utah?', 'Yes. The Heber Valley Railroad runs the North Pole Express from Heber City into the week after Christmas, and Tuacahn in Ivins runs a short holiday train most nights to December 23 for $3 a person. Our Utah train guide has every ride.')]
EXTRA_SQL = []
