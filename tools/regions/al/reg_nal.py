import re, html as _H
from ev_nal import E
_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    """the card anchor build_region.py gives an event (ev-<town>-<name, 40 chars>)"""
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 9 2026): trains lead Alabama (polar express / Christmas train ~2,500 impressions,
# Huntsville train searches ~700), then parades (Huntsville ~230 and Decatur ~140, both already past), Galaxy of Lights
# (~220), Tinsel Trail (~120), Decatur tree lighting (~120, past), Skating in the Park (~50), The Nutcracker (~45) and
# Christmas on the Coosa (~40).
AL = dict(st='AL', state_name='Alabama', state_hub='/christmas-events/alabama', folder='alabama-events',
          tz='America/Chicago', off='-06:00', train=('/blog/christmas-train-ride-alabama', 'Alabama Christmas train rides'),
          evdir=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)), 'events'))
R = dict(AL, key='north-alabama', lat=34.5, lng=-86.6, path='/alabama-events/north-alabama/best-christmas-activities', name='North Alabama',
         short='North Alabama', say='North Alabama', **{'in': 'in North Alabama'},
         h1='Christmas Events in North Alabama for Kids (2026)',
         seo_title='North Alabama Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids in North Alabama: Galaxy of Lights, Skating in the Park, Christmas at the Falls in Gadsden and the Decatur Christmas Tour, each checked.',
         towns=['Huntsville', 'Madison', 'Decatur', 'Athens', 'Albertville', 'Gadsden'],
         picks=['galaxy-of-lights-huntsville-al', 'christmas-at-the-falls-gadsden-al', 'skating-in-the-park-huntsville-al', 'tinsel-trail-huntsville-al',
                'the-nutcracker-huntsville-ballet-al', 'santa-and-holiday-light-shows-at-bridge-street-huntsville-al', 'christmas-on-the-coosa-gadsden-al', 'historic-decatur-christmas-tour-of-homes-al',
                'sippin-cider-festival-athens-al', 'elf-jr-albertville-al', 'gingerbread-day-at-the-albertville-museum-al', 'noon-years-eve-party-madison-al'],
         nb=[('/alabama-events/birmingham/best-christmas-activities', 'Birmingham'), ('/alabama-events/montgomery/best-christmas-activities', 'Montgomery'),
             ('/alabama-events/best-christmas-activities', 'Alabama')],
         faq_events=['galaxy-of-lights-huntsville-al', 'christmas-at-the-falls-gadsden-al', 'skating-in-the-park-huntsville-al', 'tinsel-trail-huntsville-al',
                     'the-nutcracker-huntsville-ballet-al', 'santa-and-holiday-light-shows-at-bridge-street-huntsville-al', 'christmas-on-the-coosa-gadsden-al', 'historic-decatur-christmas-tour-of-homes-al'])

LEDE = ('North Alabama&rsquo;s Christmas runs from the Tennessee River to the Coosa. In Huntsville there are 1.75 miles of lights at the Botanical Garden, an outdoor rink by the Museum of Art and a park full of decorated trees downtown, '
        'with Santa at Bridge Street most weekends. Gadsden lights up Noccalula Falls Park and puts skating on the riverfront, and Decatur opens its historic homes for one Saturday. '
        'We checked every event here on its host&rsquo;s page, so this guide lists only what is still to come.')
WHO = [('With our kids', f'<a href="/christmas-events/skating-in-the-park-huntsville-al">Skating in the Park</a> on a Saturday morning, then the trees on the <a href="/christmas-events/tinsel-trail-huntsville-al">Tinsel Trail</a> next door.'),
       ('With the grandparents and cousins', 'A driving night at <a href="/christmas-events/galaxy-of-lights-huntsville-al">Galaxy of Lights</a>, one $40 car for up to ten people.'),
       ('Just the two of us', 'The <a href="/christmas-events/historic-decatur-christmas-tour-of-homes-al">Decatur Christmas Tour</a> by carriage and lantern light, then dinner downtown.')]
HOW_H = 'How we&rsquo;d plan a North Alabama Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. North Alabama is a lot of driving between towns, so pick your town first; Weekend shows what runs on Saturday and Sunday.',
       '<strong>Open an event</strong> for times, prices, ages and a map. A short note for parents from us sits inside each one, with a calendar button below it.',
       '<strong>Book the light shows by night.</strong> Galaxy of Lights prices change between non-peak, peak and holiday nights, and Christmas at the Falls sells timed entries from 4 to 8 pm.']
BIG_P = 'The twelve we would build a December around, from Huntsville to Gadsden. Every date is confirmed on the host&rsquo;s own page. Tap one for times, cost and a parent tip.'
TRAIN_LINKS = [('/christmas-train-rides/alabama/north-star-limited-huntsville', 'North Star Limited, Huntsville'), ('/christmas-train-rides/alabama/santa-train-huntsville', 'Santa Train, Huntsville'),
               ('/blog/christmas-train-ride-alabama', 'Alabama Christmas train rides'), ('/museums/north-alabama-railroad-museum-huntsville', 'North Alabama Railroad Museum')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and see Christmas Eve service times in <a href="/christmas-eve-services/huntsville-al">Huntsville</a> '
       'and <a href="/christmas-eve-services/decatur-al">Decatur</a>.')
FOUND_WHERE = 'in Huntsville, Madison, Decatur, Athens, Albertville and Gadsden'
DAYS_H = 'Our perfect Christmas day in North Alabama, three ways'
DAYS_P = 'Two Saturdays and a Friday: the rink, Santa and the lights with our kids, a historic Christmas in Decatur and Athens with the grandparents and cousins, and Galaxy of Lights for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='The rink, Santa at Bridge Street and a walk through the lights', lede='Saturday, December 12, all in Huntsville.',
      stops=[('10 am', 'skating-in-the-park-huntsville-al', 'Skating in the Park', 'The rink opens at 10 on Saturdays; $5 for ages 9 and under, scooters to hold on to for $5.'),
             ('11:30 am', 'tinsel-trail-huntsville-al', 'Tinsel Trail', 'The decorated trees fill Big Spring Park, next to the rink.'),
             ('2 pm', 'santa-and-holiday-light-shows-at-bridge-street-huntsville-al', 'Santa at Belk, Bridge Street', 'Santa is at Belk from noon to 4, and the tree show starts on the hour from 4.'),
             ('5 pm', 'galaxy-of-lights-huntsville-al', 'Galaxy of Lights', 'A walking night, with a timed ticket bought ahead.')],
      x=f'Rather see a ballet? <a href="#{cid("the-nutcracker-huntsville-ballet-al")}" data-card="">The Nutcracker</a> has a 2 pm show that Saturday.'),
 dict(k='family', who='With the whole family', ti='Cider in Athens, then the Decatur Christmas Tour', lede='Saturday, December 12, Athens and Decatur.',
      stops=[('11 am', 'sippin-cider-festival-athens-al', 'Sippin&rsquo; Cider in downtown Athens', 'Free, from Athens Main Street; check its site for the day&rsquo;s times.'),
             ('1 pm', '', 'Lunch and the drive to Decatur', 'About 20 minutes south.'),
             ('3 pm', 'historic-decatur-christmas-tour-of-homes-al', 'Historic Decatur Christmas Tour', 'Homes and churches open 3 to 7, free carriage rides for ticket holders, and Santa at the Girl Scout House.')],
      x=f'Would rather stay in Huntsville? <a href="#{cid("galaxy-of-lights-huntsville-al")}" data-card="">Galaxy of Lights</a> driving nights fit the whole family in one car for $40.'),
 dict(k='couple', who='Just the two of us', ti='Galaxy of Lights on foot', lede='Friday, December 18. We&rsquo;d book the sitter for 4:30.',
      stops=[('5 pm', 'galaxy-of-lights-huntsville-al', 'Galaxy of Lights at Huntsville Botanical Garden', 'If it is a walking night, 1.75 miles of lights at your own pace; the garden&rsquo;s calendar shows which nights are which.'),
             ('7 pm', '', 'Dinner in Huntsville', 'Bridge Street is ten minutes away, with the tree show on the hour.')]),
]
TR_H = 'Christmas train rides near North Alabama'
TR_P = 'The North Alabama Railroad Museum runs both Christmas trains in Huntsville, and the last ones are this weekend. Our ride pages had few seats left when we checked.'
TRAINS = [
 dict(k='near', who='Still running', ti='The last trains of the year', lede='From the North Alabama Railroad Museum in Huntsville.',
      rows=[('to Dec 12', '/christmas-train-rides/alabama/north-star-limited-huntsville', 'North Star Limited', 'Huntsville', 'Santa on board; $39 to $55, few seats left.'),
            ('to Dec 12', '/christmas-train-rides/alabama/santa-train-huntsville', 'Santa Train', 'Huntsville', 'A shorter daytime ride; $23 to $42, few seats left.')]),
 dict(k='gone', who='Farther away', ti='South of Birmingham', lede='A drive of about two hours.',
      rows=[('Dec 5 to 19', '/christmas-train-rides/alabama/christmas-at-the-station-calera', 'Christmas at the Station', 'Calera', 'A decorated daytime train and Santa, from $20.'),
            ('to Dec 20', '/christmas-train-rides/alabama/north-pole-express-calera', 'North Pole Express', 'Calera', 'Sold out on its next date when we checked; see our page.')]),
]
TR_X = 'Our <a href="/blog/christmas-train-ride-alabama">Alabama Christmas train rides guide</a> lists every ride in the state, and <a href="/museums/train-museums-alabama">Alabama train museums</a> covers the year-round stops.'
BREAK_H = 'Things to do in North Alabama with kids December 26 to 30, 2026'
BREAK_P = 'The week after Christmas is quieter, but the rinks and the lights stay open.'
BREAK = [('Saturday, December 26 to Wednesday, December 30', [('skating-in-the-park-huntsville-al', 'every day, from 10 am on Saturday and noon on Sunday, 4 pm on weekdays.'),
                                                               ('christmas-on-the-coosa-gadsden-al', 'skating and ice bumper cars on the Gadsden riverfront, through January 5.')]),
         ('Every night of the week', [('galaxy-of-lights-huntsville-al', 'through December 31, walking or driving by night.'),
                                      ('christmas-at-the-falls-gadsden-al', 'timed entry from 4 to 8 pm, through January 2.'),
                                      ('santa-and-holiday-light-shows-at-bridge-street-huntsville-al', 'the tree show on the hour from 4 to 9 pm, through January 3.')])]
CALM_P = 'Galaxy of Lights opens its walking nights at 4:30 pm with sensory hours, a quieter way to see the lights. The library programs are small rooms and short visits.'
CALM = [('Quieter lights', [('galaxy-of-lights-huntsville-al', 'sensory hours at 4:30 pm on walking nights.')]),
        ('Short and early', [('the-island-of-misfit-toys-adoption-event-huntsville-al', 'Friday, December 18, 11 am, a 3D-printed toy to take home.'),
                             ('noon-years-eve-party-madison-al', 'Thursday, December 31, 10:30 am, a countdown before lunch.')])]
NEAR = [('/alabama-events/birmingham/best-christmas-activities', 'Birmingham'), ('/alabama-events/montgomery/best-christmas-activities', 'Montgomery'),
        ('/christmas-events/alabama', 'Every Alabama town')]
HIST = dict(h='The story of Christmas in North Alabama',
            lede='Some of North Alabama&rsquo;s Christmas traditions are older than the parents taking their kids to them. Galaxy of Lights is in its 31st season and Huntsville Ballet&rsquo;s Nutcracker in its 56th.',
            steps=[('56 years', 'The Nutcracker', 'Huntsville Ballet has staged The Nutcracker every December for 56 years, now with the Huntsville Symphony Orchestra playing.'),
                   ('31 seasons', 'Galaxy of Lights', 'The Botanical Garden&rsquo;s light show has been a Huntsville tradition for 31 seasons, on foot and by car.'),
                   ('2nd Saturday', 'The Decatur Christmas Tour', 'The Historic Decatur Association opens a set of historic homes on the second Saturday of every December.'),
                   ('2026', 'This year', 'Skating in the Park is in its 15th season, Sippin&rsquo; Cider in Athens in its 16th, and Gadsden lights Noccalula Falls Park through January 2.')],
            today=[('Galaxy of Lights', '1.75 miles of lights at Huntsville Botanical Garden through December 31.'), ('Skating in the Park', 'an outdoor rink downtown through January 3.'),
                   ('Tinsel Trail', 'decorated trees in Big Spring Park.'), ('Christmas at the Falls', 'millions of lights at Noccalula Falls Park in Gadsden.'), ('Christmas on the Coosa', 'skating on the Gadsden riverfront.')],
            kid='Every year families in Huntsville decorate their own Christmas tree and stand it in Big Spring Park, so the whole park turns into a forest of trees that each look different.')
HIST_FAQ = [('When is Galaxy of Lights in 2026?', 'Through December 31, 2026 at Huntsville Botanical Garden. Walking nights take timed entry from 4:30 to 8:45 pm, and driving nights run from 5:30 pm with cars in line by 9. Walking tickets run $17 to $24 an adult and $10 to $16 a child by night, plus tax, and a car is $40.'),
            ('When does Skating in the Park close?', 'January 3, 2027. It is open every day: Monday to Thursday 4 to 9 pm, Friday 4 to 10 pm, Saturday 10 am to 10 pm and Sunday noon to 8 pm. Admission is $5 for ages 9 and under and $15 for 10 and up.'),
            ('Which towns does this guide cover?', 'Huntsville and Madison, Decatur and Athens, Albertville and Gadsden. Birmingham and Montgomery have their own guides.'),
            ('Is there a Christmas train in North Alabama?', 'Yes, through December 12: the North Alabama Railroad Museum runs the North Star Limited and the Santa Train from Huntsville. Our ride pages had few seats left when we checked.'),
            ('Is there a sensory-friendly way to see the lights?', 'Galaxy of Lights holds sensory hours at 4:30 pm on its walking nights, a quieter way to walk the trail.'),
            ('Where can our family go to church on Christmas Eve in North Alabama?', 'We list 2026 Christmas Eve services and Masses by city, with times and denominations side by side: <a href="/christmas-eve-services/huntsville-al">Huntsville</a> and <a href="/christmas-eve-services/decatur-al">Decatur</a>.')]
# the two Gadsden event pages are up on the site but were marked gone in D1 on Nov 28; they are on this guide, so they count again
EXTRA_SQL = ["UPDATE pages SET status='live', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE slug IN ('christmas-at-the-falls-gadsden-al','christmas-on-the-coosa-gadsden-al') AND kind='event' AND status='gone';"]
