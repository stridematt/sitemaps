"""The Mississippi state guide (Dec 10 2026, state autopilot, one pass; docs/mississippi-regions.md). Mississippi has no city
or region guide, so this one page takes every Mississippi town page and every upcoming event in the state (ev_ms_all.py).
Mississippi is on Central Time (America/Chicago)."""
import os, re, html as _H
from ev_ms_all import A, pick
MS = dict(st='MS', state_name='Mississippi', state_hub='/mississippi-events/best-christmas-activities', folder='mississippi-events',
          tz='America/Chicago', off='-06:00', checked='2026-12-10', today='2026-12-11',
          train=('/blog/christmas-train-ride-mississippi', 'Mississippi Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
STATE = '/mississippi-events/best-christmas-activities'
E = pick('ms')
_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, sc-domain:rallytakesthetrain.com, STANDARD, 28 days to Dec 10 2026): statewide searches are Christmas
# trains ("polar express train ride mississippi" 401 with 48 clicks, "christmas train mississippi" 152), which belong to the
# Mississippi train guide and the TrainTastic ride pages. By town: Jackson's town page 1,018 impressions (38 clicks at 6.6),
# Oxford 946 (15 at 8.4), Tupelo 369, Olive Branch 325, /christmas-events/mississippi 286 (22 at 6.3). Parade searches lead
# (Tupelo 579, Olive Branch 232, Madison, Southaven, Hernando, Jackson), but every parade but Tupelo's (December 11) is past and
# the Tupelo parade's own page ranks (1,044 impressions at 5.1), so the guide is not a parade guide (no GUIDE_PARADE).
# Event pages that already rank at 8 or better with clicks keep their queries (guideSkip): Southern Lights in Southaven (880,
# 18 clicks at 5.4), Journey to the North Pole (428, 15 at 5.9), the Tupelo parade. Gulfport Harbor Lights (1,117, 11 clicks
# at 8.2) and the Olive Branch Light Garden (1,012, 19 at 9.0) rank below 8, so the guide leads with Harbor Lights and the
# weekend page with the Light Garden.
R = dict(MS, key='mississippi', lat=32.7, lng=-89.7, path=STATE, name='Mississippi',
         short='Mississippi', say='Mississippi', around='across Mississippi', area='Mississippi', state=True, nav=None, **{'in': 'in Mississippi'},
         h1='Christmas Events in Mississippi for Kids, Families and Couples (2026): Gulfport, Oxford, Meridian and Jackson',
         seo_title='Mississippi Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Mississippi: Gulfport Harbor Lights, the Olive Branch Light Garden, Holly Jolly Holidays in Oxford and Meridian&rsquo;s museums.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids nearby? Our city guides cover <a href="/tennessee-events/memphis/best-christmas-activities">Memphis</a>, '
                     '<a href="/louisiana-events/new-orleans/best-christmas-activities">New Orleans</a> and <a href="/alabama-events/mobile-gulf-coast/best-christmas-activities">Mobile and the Gulf Coast</a>.</p>'),
         afield=('<p>Looking further afield? The <a href="/christmas-events-for-kids">national search</a> sorts every event by distance from your town.</p>'),
         towns=['Gulfport', 'Olive Branch', 'Southaven', 'Hernando', 'Oxford', 'Tupelo', 'Jackson', 'Flowood', 'Madison', 'Meridian', 'Chunky', 'Laurel', 'Tunica Resorts'],
         picks=['gulfport-harbor-lights-winter-festival-ms', 'light-garden-at-olive-branch-city-park-ms', 'walk-of-lights-at-holly-jolly-holidays-oxford-ms',
                'christmas-lights-at-landrums-homestead-laurel-ms', 'lazy-acres-in-lights-chunky-ms', 'journey-to-the-north-pole-jackson-ms',
                'trees-of-christmas-at-merrehope-a-season-to-sparkle-meridian-ms', 'oxford-on-ice-ms', 'a-christmas-dream-flowood-ms',
                'winter-wonderland-at-mississippi-childrens-museum-meridian-ms', 'breakfast-brunch-and-dinner-with-santa-at-cedar-hill-farm-hernando-ms',
                'elf-the-musical-at-meridian-little-theatre-ms'],
         nb=[('/tennessee-events/memphis/best-christmas-activities', 'Memphis'), ('/louisiana-events/new-orleans/best-christmas-activities', 'New Orleans'),
             ('/alabama-events/mobile-gulf-coast/best-christmas-activities', 'Mobile and the Gulf Coast'), ('/louisiana-events/baton-rouge/best-christmas-activities', 'Baton Rouge'),
             ('/alabama-events/best-christmas-activities', 'Alabama'), ('/arkansas-events/little-rock/best-christmas-activities', 'Little Rock')],
         faq_events=['gulfport-harbor-lights-winter-festival-ms', 'light-garden-at-olive-branch-city-park-ms', 'walk-of-lights-at-holly-jolly-holidays-oxford-ms',
                     'christmas-lights-at-landrums-homestead-laurel-ms', 'lazy-acres-in-lights-chunky-ms', 'a-christmas-dream-flowood-ms'])

LEDE = ('Mississippi&rsquo;s biggest Christmas lights sit at its two ends. On the coast, Gulfport Harbor Lights fills more than 40 acres of Jones Park every night to January 2, and up by the Tennessee line the Olive Branch Light Garden loops a mile around the City Park lake to January 3. '
        'In between, Oxford has Holly Jolly Holidays with a skating rink and a walk of lights, Meridian has the children&rsquo;s museum, Merrehope&rsquo;s decorated rooms and Elf on stage, and Jackson has Journey to the North Pole and Ballet Magnificat&rsquo;s A Christmas Dream. '
        'Landrum&rsquo;s Homestead near Laurel and Lazy Acres outside Meridian open their farm lights on select nights. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'Sock skating and the snowflake slide at <a href="/christmas-events/journey-to-the-north-pole-jackson-ms">Journey to the North Pole</a> in Jackson, then home before bedtime.'),
       ('With the grandparents and cousins', 'A lit hayride and Santa at <a href="/christmas-events/lazy-acres-in-lights-chunky-ms">Lazy Acres</a> outside Meridian, on one of its listed nights.'),
       ('Just the two of us', 'Ballet Magnificat&rsquo;s <a href="/christmas-events/a-christmas-dream-flowood-ms">A Christmas Dream</a> at 7 pm on December 19 in Flowood.')]
HOW_H = 'How we&rsquo;d plan a Mississippi Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Gulfport is on the coast, Olive Branch, Southaven and Hernando sit just south of Memphis, Oxford and Tupelo are in the northeast hills, Jackson is in the middle, and Meridian and Laurel are to the east, so we would plan one part of the state at a time.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Watch the open nights.</strong> Oxford&rsquo;s Holly Jolly Holidays is Wednesday to Sunday, and Landrum&rsquo;s and Lazy Acres light up only on listed dates, so check the card before you drive.']
BIG_P = 'Twelve to build a Mississippi December around, from the Gulfport waterfront to the hills around Oxford. Each one is confirmed with its organizer; open it for hours, prices and our advice.'
TRAIN_LINKS = [('/blog/christmas-train-ride-mississippi', 'Mississippi Christmas train rides'),
               ('/christmas-train-rides/mississippi/holiday-lights-gulfport', 'Holiday Lights at TrainTastic, Gulfport'),
               ('/christmas-train-rides/mississippi/polar-experience-gulfport', 'The Polar Experience at TrainTastic, Gulfport')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
FOUND_WHERE = 'in Gulfport, Olive Branch, Southaven, Hernando, Oxford, Tupelo, Jackson, Madison, Meridian and Laurel'
DAYS_H = 'Our perfect Christmas day in Mississippi, three ways'
DAYS_P = 'An Oxford Saturday with our kids, a Meridian day with the whole family, and a Gulfport night for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa, then the rink', lede='Saturday, December 12, Oxford.',
      stops=[('1 pm', 'santa-in-the-holiday-village-oxford-ms', 'Santa in the Holiday Village', 'Free at the Ford Center until 4; bring your own camera for the photo.'),
             ('5 pm', 'oxford-on-ice-ms', 'Oxford on Ice', 'The outdoor rink at mTrade Park opens at 5, $5 with skates included.'),
             ('6 pm', 'walk-of-lights-at-holly-jolly-holidays-oxford-ms', 'Walk of Lights', 'The lit trail next to the rink, $10, kids 3 and under free.')],
      x=f'Closer to Jackson? <a href="#{cid("snow-much-fun-jackson-ms")}" data-card="">Snow Much Fun</a> at the Museum of Natural Science runs 6 to 8:30 pm the same night.'),
 dict(k='family', who='With the whole family', ti='A Meridian day with three generations', lede='Saturday, December 12, Meridian and Chunky.',
      stops=[('11:30 am', 'a-very-electric-christmas-meridian-ms', 'A Very Electric Christmas', 'The glow-in-the-dark show at the MSU Riley Center; doors at 10 for the lobby activities.'),
             ('2 pm', 'trees-of-christmas-at-merrehope-a-season-to-sparkle-meridian-ms', 'Trees of Christmas at Merrehope', 'More than 70 decorated trees in the old house, open to 4.'),
             ('5 pm', 'lazy-acres-in-lights-chunky-ms', 'Lazy Acres in Lights', 'The lighted hayride trail runs 5 to 10 pm, about half an hour west in Chunky.')],
      x=f'Rather see Elf? <a href="#{cid("elf-the-musical-at-meridian-little-theatre-ms")}" data-card="">Meridian Little Theatre</a> plays it at 7 that night and at 2 on Sunday.'),
 dict(k='couple', who='Just the two of us', ti='The harbor after dark', lede='Any evening to January 2, Gulfport. We&rsquo;d book the sitter early.',
      stops=[('5:30 pm', 'gulfport-harbor-lights-winter-festival-ms', 'Gulfport Harbor Lights', 'Jones Park opens at 5:30; buy admission online, and the box office closes at 9:30.')],
      x=f'Up near Jackson instead? Ballet Magnificat&rsquo;s <a href="#{cid("a-christmas-dream-flowood-ms")}" data-card="">A Christmas Dream</a> has a 7 pm show on December 19 in Flowood.'),
]
TR_H = 'Christmas train rides in Mississippi'
TR_P = 'Mississippi&rsquo;s Christmas trains run at TrainTastic in Gulfport, with Holiday Lights rides and The Polar Experience. Each ride&rsquo;s page on our train guide has its dates and seats.'
RIDE = [('/christmas-train-rides/mississippi/holiday-lights-gulfport', 'Holiday Lights at TrainTastic', 'Gulfport', 'Evening rides past the lights, $25 for everyone 3 and up.'),
        ('/christmas-train-rides/mississippi/polar-experience-gulfport', 'The Polar Experience at TrainTastic', 'Gulfport', 'A storybook ride to the North Pole; prices by age on the ride page.')]
TRAINS = [dict(k='near', who='Christmas trains', ti='Santa trains in Gulfport', lede='Each ride&rsquo;s page has its dates, prices and seats.', rows=[('Dates on its page',) + r for r in RIDE])]
TR_X = 'Our <a href="/blog/christmas-train-ride-mississippi">Mississippi Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
BREAK_H = 'Things to do in Mississippi with kids December 26 to 30, 2026'
BREAK_P = 'Most of the big lights stay on after Christmas: Gulfport Harbor Lights to January 2, the Olive Branch Light Garden and Oxford&rsquo;s Holly Jolly Holidays to January 3, Southern Lights in Southaven to December 31, and Lazy Acres on December 26 and 27.'
BREAK = [('December 26 to 30', [('gulfport-harbor-lights-winter-festival-ms', 'nightly to January 2, the box office closes at 9:30 pm.'),
                                ('light-garden-at-olive-branch-city-park-ms', 'nightly to January 3 around the City Park lake.'),
                                ('walk-of-lights-at-holly-jolly-holidays-oxford-ms', 'Wednesday to Sunday to January 3, 5 to 9 pm.'),
                                ('journey-to-the-north-pole-jackson-ms', 'open to January 3 in museum hours; the card lists the closed days.'),
                                ('lazy-acres-in-lights-chunky-ms', 'December 26 and 27 are the last two nights.')])]
CALM_P = 'For a calmer evening, The SPOT&rsquo;s festival in Meridian keeps its first hour and a half for families who need lower volume and dimmed lights, and the B.J. Chain library open house in Olive Branch is two easy hours of refreshments and crafts.'
CALM = [('Small and short', [('the-spots-sensory-friendly-christmas-festival-meridian-ms', '5 to 6:30 pm is the sensory friendly hour and a half.'),
                             ('holiday-open-house-at-b-j-chain-public-library-olive-branch-ms', 'a library open house, 4 to 6 pm.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Mississippi',
            lede='Mississippi keeps some long-running Christmas traditions: a parade in Tupelo, a homestead in Laurel and a house museum in Meridian, with newer light shows on the coast and in DeSoto County.',
            steps=[('78 years', 'Reed&rsquo;s Tupelo Christmas Parade', 'The Downtown Tupelo Main Street Association&rsquo;s night parade, sponsored by Reed&rsquo;s Department Store, ends with Santa on the last float.'),
                   ('43 years', 'Christmas at Landrum&rsquo;s Homestead', 'The Laurel homestead village lights up for its 43rd Christmas, with wagon rides and marshmallows by the fire.'),
                   ('Meridian', 'Trees of Christmas at Merrehope', 'The historic house fills its rooms with more than 70 decorated trees; the 2026 theme is A Season To Sparkle.'),
                   ('2026', 'This year', 'Oxford runs its 7th Holly Jolly Holidays, and Gulfport Harbor Lights bills itself as the largest Christmas light show in Mississippi.')],
            today=[('Gulfport Harbor Lights', 'Nightly to January 2, 5:30 to 10:30 pm.'), ('Light Garden', 'Olive Branch City Park, nightly to January 3.'),
                   ('Holly Jolly Holidays', 'Oxford, Wednesday to Sunday to January 3.'), ('Landrum&rsquo;s Homestead', 'Laurel, select nights to December 23.'),
                   ('Journey to the North Pole', 'Jackson, to January 3.')],
            kid='At Harbor Lights in Gulfport, look for the Dancing Trees show, then find Santa in Santa&rsquo;s Village.')
HIST_FAQ = [('When is Gulfport Harbor Lights in 2026?', 'Nightly from November 27, 2026 to January 2, 2027, at Jones Park in Gulfport, 5:30 to 10:30 pm; the box office closes at 9:30 pm. General admission is $14 to $22 depending on the night and where you buy, children 4 to 12 pay $5 to $7, and 3 and under are free.'),
            ('When is the Olive Branch Light Garden open?', 'Nightly from November 27, 2026 to January 3, 2027, around the lake at Olive Branch City Park. It is ticketed; the city&rsquo;s calendar has the details.'),
            ('Which towns does this guide cover?', 'Every Mississippi town we list: Gulfport, Olive Branch, Southaven, Hernando, Oxford, Tupelo, Jackson, Flowood, Madison, Meridian, Chunky, Laurel and Tunica Resorts.'),
            ('Is there a Christmas train in Mississippi?', 'Yes. TrainTastic in Gulfport runs Holiday Lights train rides and The Polar Experience. Our Mississippi train guide has every ride, with dates and prices.')]
EXTRA_SQL = []
