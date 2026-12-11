"""The Delaware state guide (Dec 10 2026, state autopilot, one pass; docs/delaware-regions.md).
Delaware on the site: 8 town pages and no city or region guide. About 47 live event pages, 26 still to come and checked on
their hosts' pages. The Wilmington area comes closest to a guide of its own (12 cards with Newark and New Castle), under the
15-event floor, so one state guide takes every town page and /christmas-events/delaware. There is no other guide to pool,
so its weekend page lists the state guide's own cards.
Pass 2 (Dec 10 2026): Wilmington and New Castle County have their own guide (reg_ncc.py, 15 cards); this page keeps Dover,
Kent County and Sussex County, reuses four of the region's events and pools it on the weekend page."""
import os, re, html as _H
from ev_de_all import A, pick
DE = dict(st='DE', state_name='Delaware', state_hub='/delaware-events/best-christmas-activities', folder='delaware-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-delaware', 'Delaware Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
STATE = '/delaware-events/best-christmas-activities'
WIL = '/delaware-events/wilmington/best-christmas-activities'   # Delaware pass 2: the Wilmington and New Castle County guide
E = pick('de')

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026). Town pages this guide takes in: Wilmington (769 impressions, 25 clicks), Dover
# (616, 23). Statewide searches are trains (the Delaware train guide, 2,425; "wilmington christmas train", "wilmington santa
# train") and parades already past ("wilmington christmas parade 2026" 313, "light up middletown" 1,109, "milford christmas
# parade" 111). Event pages that win their own names stay out of the description (guideSkip): the Santa Claus Express
# (1,089 impressions, 19 clicks at 7.5) and its train ride page (650, 12 at 6.9), the Jaycees parade (past). The guide leads
# with Gift of Lights at Dover Motor Speedway ("gift of lights dover" 101 at 10.5, no page of ours ranks for it); the weekend
# page with Yuletide at Winterthur.
# Pass 2 (Dec 10 2026): the Wilmington guide takes the Wilmington town page and leads with Yuletide at Winterthur; this page
# keeps Gift of Lights and its weekend page leads with Donuts with Santa at Fifer's.
NAV = dict(G='/delaware-events/{}/best-christmas-activities', state='Delaware',
           regions=[('wilmington', 'Wilmington and New Castle County', 'Wilmington, Winterthur, New Castle, Newark, Delaware City, Middletown, Odessa and Townsend', [])],
           here=['Dover', 'Camden Wyoming', 'Felton', 'Harrington', 'Greenwood'],
           here_name='Dover, Kent County and Sussex County',
           weekend='/delaware-events/best-christmas-activities/this-weekend',
           intro='Rally covers Delaware on two pages: a guide for Wilmington and New Castle County, and this one for Dover, Kent and Sussex and the biggest events statewide.',
           foot='')
R = dict(DE, key='delaware', lat=39.15, lng=-75.5, path=STATE, name='Delaware',
         short='Delaware', say='Delaware', around='across Delaware', area='Delaware', state=True, nav=NAV, **{'in': 'in Delaware'},
         h1='Christmas Events in Delaware for Kids, Families and Couples (2026): Dover, Kent and Sussex and Wilmington',
         seo_title='Delaware Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Delaware: Gift of Lights at Dover Motor Speedway, Donuts with Santa at Fifer&rsquo;s, the Dover parade and our Wilmington guide.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in Wilmington, the Brandywine Valley, Newark, Odessa and Townsend is in our '
                     '<a href="' + WIL + '">Wilmington and New Castle County guide</a>, and our <a href="/blog/christmas-train-ride-delaware">Delaware Christmas train rides guide</a> has every ride in the state.</p>'),
         towns=['Dover', 'Camden Wyoming', 'Felton', 'Harrington', 'Greenwood', 'Winterthur', 'Wilmington', 'Townsend', 'Odessa'],
         picks=['gift-of-lights-at-dover-motor-speedway-de', 'donuts-with-santa-camden-wyoming-de', 'dashing-through-downtown-dover-parade-de', 'delaware-ballet-presents-the-nutcracker-dover-de',
                'holiday-classics-series-dover-de', 'town-of-felton-5th-annual-christmas-parade-de', 'kent-county-holiday-party-dover-de', 'engineer-early-pop-up-stem-harrington-de',
                'yuletide-at-winterthur-de', 'noel-at-nemours-wilmington-de', 'zoo-lights-and-christmas-nights-townsend-de', 'art-factory-christmas-through-the-window-greenwood-de'],
         nb=[(WIL, 'Wilmington and New Castle County'), ('/blog/christmas-train-ride-delaware', 'Delaware Christmas trains')],
         faq_events=['gift-of-lights-at-dover-motor-speedway-de', 'donuts-with-santa-camden-wyoming-de', 'dashing-through-downtown-dover-parade-de',
                     'delaware-ballet-presents-the-nutcracker-dover-de', 'yuletide-at-winterthur-de', 'town-of-felton-5th-annual-christmas-parade-de'])

LEDE = ('South of the canal, Delaware&rsquo;s Christmas is the state capital and the farm country around it. '
        'Gift of Lights takes cars around Dover Motor Speedway every night into the new year, downtown Dover parades down Loockerman Street on December 12, and Delaware Ballet dances The Nutcracker at the Schwartz Center the same weekend. '
        'Out in the county, Fifer&rsquo;s farm store in Camden Wyoming serves cider donuts with Santa on December Saturdays, Felton holds its fifth Christmas parade on December 18, and the libraries in Harrington and Greenwood run small hands-on holiday sessions. '
        'Wilmington and New Castle County have a guide of their own now; their biggest events are here too. Every listing was checked on the organizer&rsquo;s own site.')
WHO = [('With our kids', 'A cider donut and a photo with Santa at <a href="/christmas-events/donuts-with-santa-camden-wyoming-de">Fifer&rsquo;s Farm Store</a>, then the tractor train.'),
       ('With the grandparents and cousins', 'A carload of pajamas at <a href="/christmas-events/gift-of-lights-at-dover-motor-speedway-de">Gift of Lights</a>, one ticket for the whole car.'),
       ('Just the two of us', 'An evening at the Biggs Museum&rsquo;s <a href="/christmas-events/holiday-classics-series-dover-de">Holiday Classics Series</a> at the Schwartz Center in Dover.')]
HOW_H = 'How we&rsquo;d plan a Delaware Christmas with this guide'
HOW = ['<strong>Start with the region finder.</strong> Wilmington, the Brandywine estates and the towns to Townsend have their own guide; Dover is about 45 minutes south of Wilmington, and the Sussex farms another half hour past that.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Watch the weather on parade nights.</strong> The Dover parade is cancelled if it rains, and Gift of Lights is seen from the car, so it works on any night.']
BIG_P = 'Twelve to plan a Delaware December around, from the speedway lights in Dover to the farm Santa in Camden Wyoming and the du Pont houses up north. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Dover, Camden Wyoming, Felton, Harrington and Greenwood, plus the biggest events of our Wilmington and New Castle County guide'
DAYS_H = 'Our perfect Christmas day in Delaware, three ways'
DAYS_P = 'A library morning and a parade with our kids, farm donuts and speedway lights with the whole family, and a museum evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A library morning, a parade at dusk', lede='Saturday, December 12, Harrington and Dover.',
      stops=[('10 am', 'engineer-early-pop-up-stem-harrington-de', 'Engineer Early pop-up', 'Gingerbread symmetry, LEGO builds and jingle bells at the Harrington Public Library, 10 am to noon.'),
             ('5:30 pm', 'dashing-through-downtown-dover-parade-de', 'Dashing Through Downtown Dover', 'The parade on Loockerman Street; cancelled if it rains.')],
      x=f'A ballet family? <a href="#{cid("delaware-ballet-presents-the-nutcracker-dover-de")}" data-card="">Delaware Ballet&rsquo;s Nutcracker</a> plays the Schwartz Center at 2 and 6 pm that day.'),
 dict(k='family', who='With the whole family', ti='Farm donuts with Santa, speedway lights at dark', lede='Saturday, December 19, Camden Wyoming and Dover.',
      stops=[('12 pm', 'donuts-with-santa-camden-wyoming-de', 'Donuts with Santa', 'Fifer&rsquo;s Farm Store; timed tickets with a cider donut and a photo with Santa, $7 a person.'),
             ('6 pm', 'gift-of-lights-at-dover-motor-speedway-de', 'Gift of Lights', 'Around Dover Motor Speedway by car; open until 10 pm on Saturdays.')],
      x=f'Up north instead? <a href="#{cid("zoo-lights-and-christmas-nights-townsend-de")}" data-card="">Zoo Lights at 3 Palms Zoo</a> in Townsend is open that evening, and it is Santa&rsquo;s last night there.'),
 dict(k='couple', who='Just the two of us', ti='A holiday classic at the Schwartz Center', lede='Thursday, December 17, Dover. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'holiday-classics-series-dover-de', 'Holiday Classics Series, Part 1', 'The Biggs Museum&rsquo;s series at the Schwartz Center on South State Street, 6 to 10 pm.')],
      x=f'A Saturday instead? <a href="#{cid("noel-at-nemours-wilmington-de")}" data-card="">Noël at Nemours</a> above Wilmington stays open late on December Saturdays.'),
]
TR_H = 'Christmas train rides in Delaware'
TR_P = 'Every Christmas train in Delaware leaves from the north end of the state, about 45 minutes up DE 1 from Dover; our Wilmington guide and the train guide have the dates and seats.'
TRAINS = [dict(k='near', who='Christmas trains', ti='Delaware&rsquo;s Santa trains, up north', lede='The ride pages list the dates, prices and seats.',
               rows=[('Dates on its page', '/christmas-train-rides/delaware/santa-claus-special-wilmington', 'Santa Claus Express', 'Wilmington', 'Weekend Santa runs from Greenbank Station, a drive of about 45 minutes from Dover.'),
                     ('Dates on its page', '/christmas-train-rides/delaware/holiday-trains-at-auburn-heights-yorklyn', 'Holiday Trains at Auburn Heights', 'Yorklyn', 'The estate railroad in the Red Clay Valley.')])]
TR_X = 'For every ride in the state with its dates and prices, see our <a href="/blog/christmas-train-ride-delaware">Delaware Christmas train rides guide</a>.'
TRAIN_LINKS = [('/blog/christmas-train-ride-delaware', 'Delaware Christmas train rides'),
               ('/christmas-train-rides/delaware/santa-claus-special-wilmington', 'Santa Claus Express, Wilmington')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
BREAK_H = 'Things to do in Delaware with kids December 26 to 30, 2026'
BREAK_P = 'After Christmas, the Dover speedway lights stay open to January 3, Winterthur and Nemours keep their holiday rooms, and 3 Palms Zoo opens its lights once more on December 26.'
BREAK = [('December 26 to 30', [('gift-of-lights-at-dover-motor-speedway-de', 'open to 10 pm through December 27, then to January 3.'),
                                 ('yuletide-at-winterthur-de', 'Tuesday to Sunday to January 3.'),
                                 ('noel-at-nemours-wilmington-de', 'to December 30.'),
                                 ('zoo-lights-and-christmas-nights-townsend-de', 'one last night on Saturday, December 26.')])]
CALM_P = 'The libraries in Dover, Greenwood and Harrington keep their holiday programs small, and Historic Odessa&rsquo;s story time is free with a reserved place.'
CALM = [('Small and short', [('preschool-story-time-holiday-decorating-dover-de', 'an hour of stories and crafts on Friday mornings.'),
                             ('art-factory-christmas-through-the-window-greenwood-de', 'a one-hour painting session for ages 5 to 18; register first.'),
                             ('merry-makers-harrington-de', 'drop in any time on December 21 to make an ornament.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Delaware',
            lede='Below the canal, Delaware&rsquo;s Christmas belongs to the capital and the farm country around it, with the du Pont houses an hour north for a day trip.',
            steps=[('Dover', 'Gift of Lights', 'Dover Motor Speedway becomes a drive-through light show every night from late November to January 3, one ticket per carload.'),
                   ('Camden Wyoming', 'Donuts with Santa', 'Fifer Orchards opens its farm store to Santa and Mrs. Claus on December Saturdays, with cider donuts and a tractor train.'),
                   ('Felton', 'A young parade', 'The town of Felton holds its fifth annual Christmas parade on Friday, December 18.'),
                   ('2026', 'This year', 'Delaware Ballet brings The Nutcracker to the Schwartz Center for five performances, and the Biggs Museum stages a three-part Holiday Classics Series there.')],
            today=[('Gift of Lights', 'Dover Motor Speedway, nightly to January 3, 2027.'), ('Donuts with Santa', 'Fifer&rsquo;s Farm Store, Saturdays to December 19.'),
                   ('Dashing Through Downtown Dover', 'Saturday, December 12, 5:30 pm.'), ('Town of Felton Christmas Parade', 'Friday, December 18, 7 pm.'),
                   ('Yuletide at Winterthur', 'Tuesday to Sunday to January 3, 2027.')],
            kid='At Fifer&rsquo;s, look out for the Grinch: the farm says he wanders the grounds from noon to 3 on Santa Saturdays.')
HIST_FAQ = [('When is Gift of Lights at Dover Motor Speedway?', 'Nightly from November 26, 2026 to January 3, 2027, from 5 pm, closing at 9 pm Sunday to Thursday and 10 pm on Fridays, Saturdays and December 20 to 27. Admission is $35 a car.'),
            ('When is Donuts with Santa at Fifer&rsquo;s?', 'Saturdays, November 28 and December 5, 12 and 19, 2026, from noon to 2:50 pm at Fifer&rsquo;s Farm Store and Kitchen, 1919 Allabands Mill Road in Camden Wyoming. Tickets are timed, $7 a person for ages 3 and up, with an apple cider donut and a photo with Santa.'),
            ('Which towns does this guide cover?', 'Dover, Camden Wyoming, Felton and Harrington in Kent County and Greenwood in Sussex County, plus the biggest events of Wilmington and New Castle County, which have their own guide.'),
            ('Is there a Christmas train near Dover?', 'Not in Kent County. Delaware&rsquo;s Santa trains run from Greenbank Station near Wilmington, about 45 minutes north, and from Auburn Heights in Yorklyn; our Delaware train guide lists every ride.')]
EXTRA_SQL = []
