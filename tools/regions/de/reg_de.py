"""The Delaware state guide (Dec 10 2026, state autopilot, one pass; docs/delaware-regions.md).
Delaware on the site: 8 town pages and no city or region guide. About 47 live event pages, 26 still to come and checked on
their hosts' pages. The Wilmington area comes closest to a guide of its own (12 cards with Newark and New Castle), under the
15-event floor, so one state guide takes every town page and /christmas-events/delaware. There is no other guide to pool,
so its weekend page lists the state guide's own cards."""
import os, re, html as _H
from ev_de_all import A, pick
DE = dict(st='DE', state_name='Delaware', state_hub='/delaware-events/best-christmas-activities', folder='delaware-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-delaware', 'Delaware Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
STATE = '/delaware-events/best-christmas-activities'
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
R = dict(DE, key='delaware', lat=39.15, lng=-75.5, path=STATE, name='Delaware',
         short='Delaware', say='Delaware', around='across Delaware', area='Delaware', state=True, nav=None, **{'in': 'in Delaware'},
         h1='Christmas Events in Delaware for Kids, Families and Couples (2026): Wilmington, Dover, Newark and Odessa',
         seo_title='Delaware Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Delaware: Gift of Lights at Dover Motor Speedway, Yuletide at Winterthur, Noel at Nemours, zoo lights in Townsend and more.',
         state_line=('<p class="rb-q">Looking for a Christmas train? Our <a href="/blog/christmas-train-ride-delaware">Delaware Christmas train rides guide</a> '
                     'has every ride in the state, from the Wilmington and Western&rsquo;s Santa trains to the Auburn Heights steam cars.</p>'),
         towns=['Wilmington', 'Winterthur', 'New Castle', 'Newark', 'Delaware City', 'Odessa', 'Townsend', 'Dover', 'Camden Wyoming', 'Felton', 'Harrington', 'Greenwood'],
         picks=['gift-of-lights-at-dover-motor-speedway-de', 'yuletide-at-winterthur-de', 'holiday-nights-wilmington-de', 'zoo-lights-and-christmas-nights-townsend-de',
                'noel-at-nemours-wilmington-de', 'holidays-at-hagley-wilmington-de', 'santa-claus-express-wilmington-de', 'holiday-lights-express-wilmington-de',
                'the-nutcracker-wilmington-de', 'a-day-in-old-new-castle-at-historic-new-castle-de', 'holiday-magic-at-riverbright-wilmington-de', 'donuts-with-santa-camden-wyoming-de'],
         nb=[('/blog/christmas-train-ride-delaware', 'Delaware Christmas trains')],
         faq_events=['gift-of-lights-at-dover-motor-speedway-de', 'yuletide-at-winterthur-de', 'zoo-lights-and-christmas-nights-townsend-de',
                     'noel-at-nemours-wilmington-de', 'holiday-lights-express-wilmington-de', 'a-day-in-old-new-castle-at-historic-new-castle-de'])

LEDE = ('Delaware is small enough to cross in an afternoon, and its Christmas runs the whole length of it: du Pont houses dressed for the season above Wilmington, a riverwalk of lights downtown, a speedway full of lights in Dover and farm Santas in Kent and Sussex. '
        'Yuletide at Winterthur and Holidays at Hagley run to January 3, Noël at Nemours stays late on December Saturdays, and Gift of Lights takes cars around Dover Motor Speedway every night into the new year. '
        'The Wilmington and Western Railroad runs Santa trains and evening lights trains from Greenbank Station, and 3 Palms Zoo in Townsend lights its paths on Friday and Saturday nights. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A Saturday ride on the <a href="/christmas-events/santa-claus-express-wilmington-de">Santa Claus Express</a>, where Santa walks the coaches with a treat for every child.'),
       ('With the grandparents and cousins', 'A morning in the dressed rooms of <a href="/christmas-events/yuletide-at-winterthur-de">Yuletide at Winterthur</a>, with the 18-room dollhouse for the kids.'),
       ('Just the two of us', 'A Saturday Late Night at <a href="/christmas-events/noel-at-nemours-wilmington-de">Noël at Nemours</a>, the mansion open until 8 pm.')]
HOW_H = 'How we&rsquo;d plan a Delaware Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Wilmington&rsquo;s estates, the riverfront and the railroad sit within 20 minutes of each other; Dover is about 45 minutes south, and the Sussex farms another half hour past that.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Book the trains and the ballet first.</strong> Several Santa Claus Express departures already have waitlists; the estates, the speedway lights and the riverwalk need no planning beyond the day.']
BIG_P = 'Twelve to build a Delaware December around, from Winterthur and Nemours above Wilmington to the speedway lights in Dover. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Wilmington, Winterthur, New Castle, Newark, Odessa, Townsend, Dover and Kent and Sussex counties'
DAYS_H = 'Our perfect Christmas day in Delaware, three ways'
DAYS_P = 'A Wilmington Saturday with our kids, a Dover day with the whole family, and an estate Saturday for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa on the train, then the riverwalk lights', lede='Saturday, December 19, Wilmington.',
      stops=[('12:30 pm', 'santa-claus-express-wilmington-de', 'Santa Claus Express', 'From Greenbank Station; 1.5 hours to Ashland and back with Santa on board.'),
             ('5 pm', 'holiday-magic-at-riverbright-wilmington-de', 'Riverbright', 'The lit Christina Riverwalk; we would walk a short stretch with little ones.')],
      x=f'Rather stay in? <a href="#{cid("holiday-magic-brunch-with-santa-at-chase-center-on-the-riverfront-wilmington-de")}" data-card="">Brunch with Santa</a> at the Chase Center on the Riverfront has seatings at 10 am and 12:30 pm that morning.'),
 dict(k='family', who='With the whole family', ti='Farm donuts with Santa, speedway lights at dark', lede='Saturday, December 12, Camden Wyoming and Dover.',
      stops=[('12 pm', 'donuts-with-santa-camden-wyoming-de', 'Donuts with Santa', 'Fifer&rsquo;s Farm Store; timed tickets with a cider donut and the tractor train.'),
             ('5:30 pm', 'dashing-through-downtown-dover-parade-de', 'Dashing Through Downtown Dover', 'The parade on Loockerman Street; cancelled if it rains.'),
             ('7 pm', 'gift-of-lights-at-dover-motor-speedway-de', 'Gift of Lights', 'Around Dover Motor Speedway by car; open until 10 pm on Saturdays.')],
      x=f'Up north instead? <a href="#{cid("zoo-lights-and-christmas-nights-townsend-de")}" data-card="">Zoo Lights at 3 Palms Zoo</a> in Townsend is open that evening, with Santa in the Gingerbread House.'),
 dict(k='couple', who='Just the two of us', ti='An estate by day, an estate by candlelight', lede='Saturday, December 12, the Brandywine Valley. We&rsquo;d book the sitter early.',
      stops=[('11 am', 'holidays-at-hagley-wilmington-de', 'Holidays at Hagley', 'Gingerbread on the wood stove and the du Pont mills by the Brandywine.'),
             ('5 pm', 'holiday-nights-wilmington-de', 'Holiday Nights at Winterthur', 'The Yuletide Tour after dark, with a Candlelight Concert that night.')],
      x=f'Prefer a show? <a href="#{cid("the-nutcracker-wilmington-de")}" data-card="">First State Ballet&rsquo;s Nutcracker</a> plays the Grand at 5 pm the same Saturday.'),
]
TR_H = 'Christmas train rides in Delaware'
TR_P = 'Delaware&rsquo;s Christmas trains leave from Greenbank Station outside Wilmington and from Auburn Heights in Yorklyn. Each ride page on our train guide has the dates and seats.'
TRAINS = [dict(k='near', who='Christmas trains', ti='Santa and lights trains in Delaware', lede='Each ride page has the dates, prices and seats.',
               rows=[('Dates on its page', '/christmas-train-rides/delaware/santa-claus-special-wilmington', 'Santa Claus Express', 'Wilmington', 'Santa rides the Wilmington and Western&rsquo;s coaches to Ashland and back.'),
                     ('Dates on its page', '/christmas-train-rides/delaware/holiday-lights-express-wilmington', 'Holiday Lights Express', 'Wilmington', 'An hour through the Red Clay Valley in coaches covered in lights.'),
                     ('Dates on its page', '/christmas-train-rides/delaware/holiday-trains-at-auburn-heights-yorklyn', 'Holiday Trains at Auburn Heights', 'Yorklyn', 'Rides on the Auburn Heights estate railroad.')])]
TR_X = 'Our <a href="/blog/christmas-train-ride-delaware">Delaware Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_LINKS = [('/blog/christmas-train-ride-delaware', 'Delaware Christmas train rides'),
               ('/christmas-train-rides/delaware/santa-claus-special-wilmington', 'Santa Claus Express, Wilmington')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
BREAK_H = 'Things to do in Delaware with kids December 26 to 30, 2026'
BREAK_P = 'After Christmas, Winterthur, Hagley, Nemours, Riverbright and the Dover speedway lights all keep going, the Holiday Lights Express runs every evening December 26 to 31, and 3 Palms Zoo opens its lights once more on December 26.'
BREAK = [('December 26 to 30', [('holiday-lights-express-wilmington-de', 'trains every evening December 26 to 31.'),
                                 ('yuletide-at-winterthur-de', 'Tuesday to Sunday to January 3.'),
                                 ('holidays-at-hagley-wilmington-de', '10 am to 4 pm to January 3.'),
                                 ('noel-at-nemours-wilmington-de', 'to December 30.'),
                                 ('zoo-lights-and-christmas-nights-townsend-de', 'one last night on Saturday, December 26.'),
                                 ('gift-of-lights-at-dover-motor-speedway-de', 'open to 10 pm through December 27.')])]
CALM_P = 'The libraries in Dover, Greenwood and Harrington keep their holiday programs small, and the Delaware City pajama story time is an hour in the children&rsquo;s area.'
CALM = [('Small and short', [('preschool-story-time-holiday-decorating-dover-de', 'an hour of stories and crafts on Friday mornings.'),
                             ('pajama-storytime-the-night-before-christmas-delaware-city-de', 'Santa reads on December 22, then cocoa.'),
                             ('merry-makers-harrington-de', 'drop in any time on December 21 to make an ornament.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Delaware',
            lede='Much of Delaware&rsquo;s Christmas lives in the houses the du Pont family left along the Brandywine: Winterthur, Hagley and Nemours each open for the season, with a heritage railroad running through the valley beside them.',
            steps=[('Winterthur', 'Yuletide', 'Henry Francis du Pont&rsquo;s house and museum dresses its rooms for the season, with an 18-room dollhouse and a toy train display on December 19 and 20.'),
                   ('Hagley', 'Holidays at Hagley', 'On the site of the first du Pont powder works, gingerbread is baked on a wood-burning stove and children make Victorian Christmas cards.'),
                   ('Greenbank', 'The Wilmington and Western', 'The railroad&rsquo;s 100-year-old coaches carry Santa to Ashland and back, and run evening lights trains through the Red Clay Valley.'),
                   ('2026', 'This year', 'Historic Odessa&rsquo;s holiday exhibit is An American Colonial Revival Christmas, open to December 31.')],
            today=[('Yuletide at Winterthur', 'Tuesday to Sunday to January 3, 2027.'), ('Holidays at Hagley', 'Daily to January 3, 2027.'),
                   ('Noël at Nemours', 'Tuesday to Sunday to December 30.'), ('Gift of Lights', 'Dover Motor Speedway, nightly to January 3, 2027.'),
                   ('Zoo Lights &amp; Christmas Nights', '3 Palms Zoo, Townsend, Friday and Saturday nights.')],
            kid='On the Holiday Lights Express, the families who live beside the tracks decorate their homes and yards just for the people riding the train.')
HIST_FAQ = [('When is Gift of Lights at Dover Motor Speedway?', 'Nightly from November 26, 2026 to January 3, 2027, from 5 pm, closing at 9 pm Sunday to Thursday and 10 pm on Fridays, Saturdays and December 20 to 27. Admission is $35 a car.'),
            ('When is Yuletide at Winterthur?', 'November 21, 2026 to January 3, 2027, Tuesday to Sunday from 10 am to 5 pm, with Holiday Nights until 8 pm on Fridays and Saturdays to December 19. Most activities are included with admission.'),
            ('Which towns does this guide cover?', 'Wilmington, Winterthur, New Castle, Newark and Delaware City in the north, Odessa and Townsend near Middletown, Dover, Camden Wyoming, Felton and Harrington in Kent County, and Greenwood in Sussex County.'),
            ('Is there a Christmas train in Delaware?', 'Yes. The Wilmington and Western Railroad runs the Santa Claus Express on December weekends and the Holiday Lights Express on most December evenings from Greenbank Station. Our Delaware train guide has every ride.')]
EXTRA_SQL = []
