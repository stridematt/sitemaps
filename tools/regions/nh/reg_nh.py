"""The New Hampshire state guide (Dec 10 2026, state autopilot, one pass; docs/new-hampshire-regions.md).
New Hampshire on the site: 11 town pages and no city or region guide. About 30 live event pages, 18 still to come and
checked on their hosts' pages. No cluster reaches the 15-event floor (Manchester, Hooksett and Concord 9, Derry and
Nashua 3, the White Mountains 3, the Seacoast 2), so one state guide takes every town page and /christmas-events/new-hampshire.
There is no other guide to pool, so its weekend page lists the state guide's own cards."""
import os, re, html as _H
from ev_nh_all import A, pick
NH = dict(st='NH', state_name='New Hampshire', state_hub='/new-hampshire-events/best-christmas-activities', folder='new-hampshire-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-new-hampshire', 'New Hampshire Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
STATE = '/new-hampshire-events/best-christmas-activities'
E = pick('nh')

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026). Town pages this guide takes in: Manchester (747 impressions, 29 clicks; its
# weekend page 567, 9), Jackson (663, 25), Concord (617, 17), Portsmouth (551, 22), /christmas-events/new-hampshire (532, 32).
# Statewide searches are trains (the New Hampshire train guide, 3,105) and parades already past ("concord christmas parade
# 2026" 605, "bedford parade of lights" 399, "portsmouth christmas parade" 149). Event pages that win their own names stay
# out of the description (guideSkip): LaBelle Lights (1,460 impressions, 10 clicks at 7.7), the Jingle Bell Chocolate Tour
# (416, 16 at 7.0), the Portsmouth parade and the Nashua Winter Stroll (both past). The guide leads with Gift of Lights at
# New Hampshire Motor Speedway (its page: 447 impressions, 5 clicks at 9.2; "gift of lights nh motor speedway",
# "loudon christmas lights"); the weekend page with Astronaut Santa Day in Concord.
R = dict(NH, key='new-hampshire', lat=43.2, lng=-71.5, path=STATE, name='New Hampshire',
         short='New Hampshire', say='New Hampshire', around='across New Hampshire', area='New Hampshire', state=True, nav=None, **{'in': 'in New Hampshire'},
         h1='Christmas Events in New Hampshire for Kids, Families and Couples (2026): Manchester, Concord, Derry and the White Mountains',
         seo_title='New Hampshire Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across New Hampshire: Gift of Lights at the Loudon speedway, Astronaut Santa in Concord, sleigh rides in Jackson and more.',
         state_line=('<p class="rb-q">Looking for a Christmas train? Our <a href="/blog/christmas-train-ride-new-hampshire">New Hampshire Christmas train rides guide</a> '
                     'has every ride in the state, from North Conway to Lincoln.</p>'),
         towns=['Manchester', 'Hooksett', 'Concord', 'Loudon', 'Derry', 'Nashua', 'Portsmouth', 'North Conway', 'Jackson'],
         picks=['gift-of-lights-loudon-nh', 'astronaut-santa-day-concord-nh', 'jingle-bell-chocolate-tour-jackson-nh', 'labelle-lights-walk-through-light-show-derry-nh',
                'inn-to-inn-cookie-tour-jackson-nh', 'cocoa-and-cookies-with-santa-north-conway-nh', '36th-annual-gingerbread-house-contest-portsmouth-nh',
                'breakfast-with-santa-at-dave-and-busters-manchester-nh', 'family-polar-express-party-manchester-nh', 'meet-the-author-illustrator-matt-tavares-portsmouth-nh',
                'noon-years-eve-party-at-nashua-public-library-nh', 'winterfest-at-labelle-lights-derry-nh'],
         nb=[('/blog/christmas-train-ride-new-hampshire', 'New Hampshire Christmas trains')],
         faq_events=['gift-of-lights-loudon-nh', 'astronaut-santa-day-concord-nh', 'jingle-bell-chocolate-tour-jackson-nh',
                     'labelle-lights-walk-through-light-show-derry-nh', 'cocoa-and-cookies-with-santa-north-conway-nh', '36th-annual-gingerbread-house-contest-portsmouth-nh'])

LEDE = ('New Hampshire&rsquo;s Christmas is short drives and cold, clear evenings: a racetrack full of lights in Loudon, a winery lit from end to end in Derry, and horse-drawn sleighs on Main Street in Jackson. '
        'Gift of Lights runs 2.5 miles around New Hampshire Motor Speedway every night to January 3, Astronaut Santa lands at the McAuliffe-Shepard Discovery Center in Concord on December 13, and Cranmore sends families up the chairlift to meet Santa at the summit on December 19. '
        'Libraries in Manchester, Hooksett, Nashua and Portsmouth fill the weekdays with Polar Express parties, gingerbread and a Noon Year&rsquo;s Eve. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'An afternoon with <a href="/christmas-events/astronaut-santa-day-concord-nh">Astronaut Santa</a> by the shuttle tire in Concord, then a planetarium show.'),
       ('With the grandparents and cousins', 'A sleigh through Jackson Village on the <a href="/christmas-events/jingle-bell-chocolate-tour-jackson-nh">Jingle Bell Chocolate Tour</a>, chocolates collected at each inn.'),
       ('Just the two of us', 'A slow walk through <a href="/christmas-events/labelle-lights-walk-through-light-show-derry-nh">LaBelle Lights</a> at the winery in Derry, on a half-price Tuesday.')]
HOW_H = 'How we&rsquo;d plan a New Hampshire Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Manchester, Concord, Loudon and Derry are all within about half an hour of each other; Jackson and North Conway are closer to two hours north, so we would give the mountains their own weekend.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Book the sleighs and the chairlift early.</strong> The Jackson tours and the Cranmore summit evening sell by the seat; the light shows and library programs are easier to fit in on the day.']
BIG_P = 'Twelve to build a New Hampshire December around, from the speedway lights in Loudon to the sleighs in Jackson. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Manchester, Concord, Loudon, Derry, Nashua, Portsmouth and the White Mountains'
DAYS_H = 'Our perfect Christmas day in New Hampshire, three ways'
DAYS_P = 'A Manchester Saturday with our kids, a Jackson day with the whole family, and a Seacoast and Derry Saturday for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A Polar Express morning, speedway lights at dusk', lede='Saturday, December 12, Manchester and Loudon.',
      stops=[('10 am', 'family-polar-express-party-manchester-nh', 'Family Polar Express Party', 'The Manchester City Library; register on its calendar first.'),
             ('4:30 pm', 'gift-of-lights-loudon-nh', 'Gift of Lights', 'About 25 minutes north at the speedway; gates open at 4:30.')],
      x=f'Rather go Sunday? <a href="#{cid("astronaut-santa-day-concord-nh")}" data-card="">Astronaut Santa Day</a> in Concord runs 11 am to 4 pm on December 13, ten minutes from the speedway.'),
 dict(k='family', who='With the whole family', ti='Sleighs and cookies in Jackson', lede='Sunday, December 13, Jackson and the Mount Washington Valley.',
      stops=[('11 am', 'inn-to-inn-cookie-tour-jackson-nh', 'Inn to Inn Cookie Tour', 'Drive between the country inns and collect the recipes; open until 3 pm.'),
             ('2:15 pm', 'jingle-bell-chocolate-tour-jackson-nh', 'Jingle Bell Chocolate Tour', 'Check in at the Snowflake Inn on Main Street before your sleigh time.')],
      x=f'Back the next Saturday? <a href="#{cid("cocoa-and-cookies-with-santa-north-conway-nh")}" data-card="">Cocoa and Cookies with Santa</a> at Cranmore takes the chairlift to the summit from 4:30 pm on December 19.'),
 dict(k='couple', who='Just the two of us', ti='Gingerbread on the Seacoast, lights at the winery', lede='Saturday, December 19, Portsmouth and Derry. We&rsquo;d book the sitter early.',
      stops=[('1 pm', '36th-annual-gingerbread-house-contest-portsmouth-nh', 'Gingerbread House Contest', 'The Portsmouth Historical Society&rsquo;s 36th, free to see to December 30.'),
             ('6 pm', 'labelle-lights-walk-through-light-show-derry-nh', 'LaBelle Lights', 'About an hour west at the winery; tickets are timed by arrival hour.')],
      x=f'A quieter night? <a href="#{cid("gift-of-lights-loudon-nh")}" data-card="">Gift of Lights</a> stays open to 10 pm on Saturdays, and you never leave the car.'),
]
TR_H = 'Christmas train rides in New Hampshire'
TR_P = 'New Hampshire&rsquo;s Santa trains leave from North Conway and Lincoln in the White Mountains. Each ride page on our train guide has the dates and seats.'
TRAINS = [dict(k='near', who='Christmas trains', ti='Santa trains in New Hampshire', lede='Each ride page has the dates, prices and seats.',
               rows=[('Dates on its page', '/christmas-train-rides/new-hampshire/journey-to-the-north-pole-north-conway', 'Journey to the North Pole', 'North Conway', 'Evening Christmas trains from the North Conway depot.'),
                     ('Dates on its page', '/christmas-train-rides/new-hampshire/santas-holiday-special-north-conway', 'Santa&rsquo;s Holiday Special', 'North Conway', 'A daytime Santa ride from North Conway.'),
                     ('Dates on its page', '/christmas-train-rides/new-hampshire/santa-express-lincoln', 'Santa Express', 'Lincoln', 'A Santa train from Lincoln, by the Kancamagus.'),
                     ('Dates on its page', '/christmas-train-rides/new-hampshire/journey-to-the-north-pole-lincoln', 'Journey to the North Pole', 'Lincoln', 'Christmas trains from Lincoln.')])]
TR_X = 'Our <a href="/blog/christmas-train-ride-new-hampshire">New Hampshire Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_LINKS = [('/blog/christmas-train-ride-new-hampshire', 'New Hampshire Christmas train rides'),
               ('/christmas-train-rides/new-hampshire/journey-to-the-north-pole-north-conway', 'Journey to the North Pole, North Conway')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
BREAK_H = 'Things to do in New Hampshire with kids December 26 to 30, 2026'
BREAK_P = 'After Christmas, Gift of Lights keeps going to January 3, LaBelle Lights reopens on December 26, the Portsmouth gingerbread houses stay up to December 30, and the Manchester library has a matinee mystery on December 28.'
BREAK = [('December 26 to 30', [('gift-of-lights-loudon-nh', 'nightly to January 3, open to 10 pm on December 27.'),
                                 ('labelle-lights-walk-through-light-show-derry-nh', 'open again from December 26, Tuesday to Sunday.'),
                                 ('36th-annual-gingerbread-house-contest-portsmouth-nh', 'on show in Portsmouth to December 30.'),
                                 ('a-christmas-caper-a-tale-of-mystery-friendship-and-a-christmas-manchester-nh', 'an hour of Victorian mystery at the library on December 28.')]),
         ('New Year', [('noon-years-eve-party-at-nashua-public-library-nh', 'a countdown to noon on December 31 for little ones.'),
                       ('winterfest-at-labelle-lights-derry-nh', 'the winery&rsquo;s festival night on January 2.')])]
CALM_P = 'The Hooksett library&rsquo;s drop-in craft table lets kids come and go all week, and the Manchester tea party is an hour for the very youngest.'
CALM = [('Small and short', [('drop-in-christmas-crafts-hooksett-nh', 'come any time December 14 to 18; no sign-up.'),
                             ('kids-holiday-tea-party-manchester-nh', 'an hour of juice, cookies and stories for ages 1 to 6.'),
                             ('polar-express-pajama-storytime-hooksett-nh', 'pajamas welcome, morning or evening on December 15.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in New Hampshire',
            lede='New Hampshire keeps its Christmas close to its roads and its mountains: a racetrack that lights up for the season, inns in the White Mountains that open their kitchens, and a Seacoast city that has judged gingerbread houses for 36 years.',
            steps=[('16th season', 'Gift of Lights', 'New Hampshire Motor Speedway turns its grounds into a 2.5-mile drive of lights each winter and gives the money raised to the local community.'),
                   ('36 years', 'Gingerbread in Portsmouth', 'The Portsmouth Historical Society runs its 36th gingerbread house contest; this year&rsquo;s theme is UFOs, Unidentified Frosted Objects.'),
                   ('Jackson', 'Sleighs on Main Street', 'The Jingle Bell Chocolate Tour is back in Jackson Village this year, its sleighs stopping at the inns along the way.'),
                   ('2026', 'This year', 'Astronaut Santa visits the McAuliffe-Shepard Discovery Center in Concord, named for Christa McAuliffe and Alan Shepard, on December 13.')],
            today=[('Gift of Lights', 'Loudon, nightly to January 3, 2027.'), ('LaBelle Lights', 'Derry, Tuesday to Sunday to January 10, 2027.'),
                   ('Jingle Bell Chocolate Tour', 'Jackson, weekends to December 20.'), ('Astronaut Santa Day', 'Concord, Sunday, December 13.'),
                   ('Gingerbread House Contest', 'Portsmouth, to December 30.')],
            kid='At the McAuliffe-Shepard Discovery Center, Santa meets families next to a tire that has really been to space on a shuttle.')
HIST_FAQ = [('When is Gift of Lights at New Hampshire Motor Speedway?', 'Nightly from November 26, 2026 to January 3, 2027, from 4:30 pm, closing at 9 pm Sunday to Thursday and 10 pm on Fridays, Saturdays and December 20 to 24 and 27. Enter at the South Entrance, 905 Route 106 North, Loudon. Admission is $35 a car.'),
            ('When is Astronaut Santa Day in Concord?', 'Sunday, December 13, 2026, from 11 am to 4 pm at the McAuliffe-Shepard Discovery Center, 2 Institute Drive. The visit is included with general admission; planetarium shows are $7 a ticket.'),
            ('Which towns does this guide cover?', 'Manchester, Hooksett, Concord and Loudon, Derry and Nashua, Portsmouth on the Seacoast, and North Conway and Jackson in the White Mountains.'),
            ('Is there a Christmas train in New Hampshire?', 'Yes. Santa trains run from North Conway and from Lincoln in the White Mountains. Our New Hampshire train guide has every ride, with dates and prices.')]
EXTRA_SQL = []
