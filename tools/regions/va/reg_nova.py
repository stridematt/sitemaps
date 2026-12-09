import re, html as _H
from ev_nova import E
_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    """the card anchor build_region.py gives an event (ev-<town>-<name, 40 chars>)"""
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

R = dict(key='northern-virginia', lat=38.8462, lng=-77.3064, path='/virginia-events/northern-virginia/best-christmas-activities', name='Northern Virginia',
         short='Northern Virginia', say='Northern Virginia', **{'in': 'in Northern Virginia'},
         h1='Christmas Events in Northern Virginia for Kids (2026)',
         seo_title='Northern Virginia Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids in Northern Virginia: Bull Run and Cameron Run lights, Mount Vernon by candlelight, Nutcrackers, Santa and parades, each checked.',
         towns=['Alexandria', 'Mount Vernon', 'Arlington', 'Fairfax', 'Vienna', 'Springfield', 'Burke', 'Fairfax Station', 'Oakton', 'McLean', 'Reston', 'Herndon', 'Chantilly', 'Centreville',
                'Manassas', 'Bristow', 'Woodbridge', 'Dale City', 'Triangle', 'Stafford', 'Sterling', 'South Riding', 'Middleburg', 'Purcellville', 'Warrenton'],
         picks=['bull-run-festival-of-lights-and-holiday-village-centreville-va', 'christmas-illuminations-at-mount-vernon-va', 'mount-vernon-by-candlelight-va', 'bright-nights-at-cameron-run-alexandria-va',
                'winter-wonderland-at-burke-lake-park-fairfax-station-va', 'holiday-on-the-farm-at-frying-pan-farm-park-herndon-va', 'manassas-ballet-theatre-nutcracker-va', 'herndon-wintermarkt-on-lynn-street-va',
                'winter-walk-of-lights-vienna-va', 'gumdrop-square-at-old-town-warrenton-va', 'waterskiing-santa-show-at-the-alexandria-waterfront-va', 'holidays-at-the-national-museum-of-the-marine-corps-triangle-va'],
         nb=[('/christmas-events/washington-dc', 'Washington, DC'), ('/virginia-events/best-christmas-activities', 'Virginia'), ('/christmas-events/bethesda-md', 'Bethesda'),
             ('/christmas-events/rockville-md', 'Rockville'), ('/christmas-events/silver-spring-md', 'Silver Spring'), ('/christmas-events/frederick-md', 'Frederick, MD'),
             ('/christmas-events/annapolis-md', 'Annapolis'), ('/virginia-events/richmond/best-christmas-activities', 'Richmond')],
         faq_events=['bull-run-festival-of-lights-and-holiday-village-centreville-va', 'christmas-illuminations-at-mount-vernon-va', 'bright-nights-at-cameron-run-alexandria-va', 'winter-wonderland-at-burke-lake-park-fairfax-station-va',
                     'manassas-ballet-theatre-nutcracker-va', 'herndon-wintermarkt-on-lynn-street-va', 'waterskiing-santa-show-at-the-alexandria-waterfront-va', 'purcellville-holiday-parade-va'])

LEDE = ('Northern Virginia does Christmas in big, bright pieces: two and a half miles of lights to drive through at Bull Run, a lit garden trail at Meadowlark, a walk-through village at Cameron Run, and Mount Vernon by lantern light with fireworks over the Potomac. '
        'In between are the county parks: a holiday train and Santa at Burke Lake, a wagon ride through the lights at Frying Pan Farm, and a free mile of lights on the Neabsco boardwalk. '
        'Add three Nutcrackers, a German market on Lynn Street in Herndon, Santa in camouflage at the Marine Corps museum and a Santa who waterskis past Old Town on Christmas Eve. '
        'We checked every one on its host&rsquo;s page, so this guide lists only what is still to come.')
WHO = [('With our kids', f'<a href="/christmas-events/winter-wonderland-at-burke-lake-park-fairfax-station-va">Winter Wonderland at Burke Lake</a> by day and the wagon ride at <a href="/christmas-events/holiday-on-the-farm-at-frying-pan-farm-park-herndon-va">Frying Pan Farm</a> after dark.'),
       ('With the grandparents and cousins', '<a href="/christmas-events/aladdin-the-christmas-camel-at-mount-vernon-va">Aladdin the camel</a> at Mount Vernon in the morning and <a href="/christmas-events/bull-run-festival-of-lights-and-holiday-village-centreville-va">Bull Run</a> from the car at night.'),
       ('Just the two of us', '<a href="/christmas-events/christmas-illuminations-at-mount-vernon-va">Christmas Illuminations</a> and the fireworks, then a late dinner in Old Town Alexandria.')]
HOW_H = 'How we&rsquo;d plan a Northern Virginia Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Northern Virginia is big and the Beltway is slow in December, so pick your town first; Indoors brings up the library Santas for a cold day, and Weekend shows what runs on Saturday and Sunday.',
       '<strong>Open an event</strong> for times, prices, ages and a map. A short note for parents from us sits inside each one, with a calendar button below it.',
       '<strong>Buy the big ones early.</strong> Bull Run, Bright Nights, Burke Lake and Frying Pan all cost less online than at the gate, and Mount Vernon&rsquo;s evenings are timed tickets.']
BIG_P = 'The twelve we would build a December around, from Mount Vernon to Warrenton. Every date is confirmed on the host&rsquo;s own page. Tap one for times, cost and a parent tip.'
TRAIN_LINKS = [('/christmas-train-rides/virginia/santa-railway-express-alexandria', 'Santa Railway Express, Alexandria'), ('/christmas-train-rides/virginia/vre-santa-trains-northern-virginia', 'VRE Santa Trains'),
               ('/museums/train-museums-virginia', 'Virginia train museums'), ('/blog/christmas-train-ride-virginia', 'Virginia Christmas train rides')]
EVE = 'Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and see Christmas Eve service times in <a href="/christmas-eve-services/alexandria-va">Alexandria</a>, <a href="/christmas-eve-services/arlington-va">Arlington</a>, <a href="/christmas-eve-services/fairfax-va">Fairfax</a>, <a href="/christmas-eve-services/manassas-va">Manassas</a> and <a href="/christmas-eve-services/leesburg-va">Leesburg</a>.'
FOUND_WHERE = 'in Alexandria, Arlington, Fairfax, Manassas, Woodbridge, Loudoun, Stafford and the towns between'
DAYS_H = 'Our perfect Christmas day in Northern Virginia, three ways'
DAYS_P = 'Two Saturdays and a Sunday: Burke Lake and the farm with our kids, Mount Vernon and the lights with the grandparents and cousins, and the Illuminations for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='The Holiday Express at Burke Lake, a movie and a wagon ride', lede='Saturday, December 12, across Fairfax County.',
      stops=[('11 am', 'winter-wonderland-at-burke-lake-park-fairfax-station-va', 'Winter Wonderland at Burke Lake Park', 'The Holiday Express train, Santa, the carousel and s&rsquo;mores. Buy by Thursday for the $20 price.'),
             ('2 pm', 'saturday-cinema-the-polar-express-chantilly-va', 'The Polar Express at the Chantilly library', 'Feet up for two hours; about 25 minutes north of Burke Lake.'),
             ('4:30 pm', 'holiday-on-the-farm-at-frying-pan-farm-park-herndon-va', 'Holiday on the Farm at Frying Pan Farm Park', 'The barn animals, Santa and a wagon ride through the lights, until 7 pm.')],
      x=f'Rather stay in one place? <a href="#{cid("christmas-model-train-show-by-rappahannock-model-railroaders-stafford-va")}" data-card="">The Rappahannock Model Railroaders</a> fill a whole hall with trains in Stafford the same day, with Santa from 11 to 3.'),
 dict(k='family', who='With the whole family', ti='Aladdin the camel, then the lights from the car', lede='Sunday, December 13, Mount Vernon and Centreville.',
      stops=[('10 am', 'aladdin-the-christmas-camel-at-mount-vernon-va', 'Aladdin the Christmas Camel at Mount Vernon', 'Part of daytime admission; the estate is open 9 to 4, so there is time for the Mansion too.'),
             ('1 pm', '', 'Lunch and a rest', 'Mount Vernon to Bull Run is close to an hour on a Sunday.'),
             ('5:30 pm', 'bull-run-festival-of-lights-and-holiday-village-centreville-va', 'Bull Run Festival of Lights', 'Two and a half miles from the car, then the holiday village. Open until 10 pm on Sundays.')],
      x=f'Closer to home? <a href="#{cid("bright-nights-at-cameron-run-alexandria-va")}" data-card="">Bright Nights at Cameron Run</a> is 20 minutes from Mount Vernon and $9 a person online.'),
 dict(k='couple', who='Just the two of us', ti='Fireworks at Mount Vernon and dinner in Old Town', lede='Saturday, December 19. We&rsquo;d book the sitter for 4:30.',
      stops=[('5:30 pm', 'christmas-illuminations-at-mount-vernon-va', 'Christmas Illuminations at Mount Vernon', 'The winter market and the Mansion by evening light; add the $5 Mansion tour.'),
             ('8 pm', 'christmas-illuminations-at-mount-vernon-va', 'Fireworks over the Potomac', 'Set to music on the east lawn, about 8 pm.'),
             ('9 pm', '', 'Dinner in Old Town Alexandria', 'About 20 minutes up the parkway.')]),
]
TR_H = 'Christmas train rides near Northern Virginia'
TR_P = 'Most of the region&rsquo;s Santa trains sold out early this year. One still runs from Alexandria, and a few of the events on this page put a train in the middle of the day.'
TRAINS = [
 dict(k='near', who='Still running', ti='Santa on the rails', lede='From King Street, and on the events above.',
      rows=[('Dec 14, 17', '/christmas-train-rides/virginia/santa-railway-express-alexandria', 'Santa Railway Express', 'Alexandria to Manassas', 'Whistle Stop Hobbies&rsquo; ride with Santa and Mrs. Claus; tickets in person at the shop. See our page for which days are left.'),
            ('Dec 12 to 20', '/christmas-events/winter-wonderland-at-burke-lake-park-fairfax-station-va', 'The Holiday Express at Burke Lake', 'Fairfax Station', 'Part of Winter Wonderland on the last two weekends.'),
            ('Dec 12, 13', '/christmas-events/christmas-model-train-show-by-rappahannock-model-railroaders-stafford-va', 'Rappahannock Model Railroaders Christmas Train Show', 'Stafford', 'Layouts in every gauge, and Santa both days.')]),
 dict(k='gone', who='Sold out for 2026', ti='Book these early next year', lede='So you do not spend an evening looking.',
      rows=[('Dec 12', '/christmas-train-rides/virginia/vre-santa-trains-northern-virginia', 'VRE Santa Trains', 'Northern Virginia', 'Virginia Railway Express sold every seat; tickets went on sale November 30.'),
            ('December', '/christmas-train-rides/virginia/ashland-santa-train', 'Ashland Santa Train', 'Ashland', 'Tiny Tim&rsquo;s Trains and Toys lists every 2026 trip as sold out.')]),
]
TR_X = 'Our <a href="/blog/christmas-train-ride-virginia">Virginia Christmas train rides guide</a> lists every ride in the state, and <a href="/museums/train-museums-virginia">Virginia train museums</a> covers the year-round stops.'
BREAK_H = 'Things to do in Northern Virginia with kids December 26 to 30, 2026'
BREAK_P = 'The week after Christmas is quieter, but the lights stay on and a few places open their doors those days.'
BREAK = [('Saturday, December 26 to Monday, December 28', [('holidays-through-the-ages-at-rippon-lodge-woodbridge-va', '10 am to 3 pm each day, $5; guided tours at 11 and 2.'),
                                                          ('holiday-songs-and-winter-stories-fairfax-va', 'Saturday, December 26, 10:30 am, for little ones.')]),
         ('Every night of the week', [('bull-run-festival-of-lights-and-holiday-village-centreville-va', 'nightly through January 3.'),
                                      ('bright-nights-at-cameron-run-alexandria-va', 'nightly, 5 to 10 pm, through January 3.'),
                                      ('holiday-walk-of-lights-at-neabsco-regional-park-woodbridge-va', 'free, December 28 to 30, 5 to 9 pm.')])]
CALM_P = 'We have not found a sensory-friendly Santa still to come in the region for 2026 (the Neabsco walk had a sensory-friendly night on December 1). The library Santa hours are the next best thing: small rooms, short visits, several made for babies and preschoolers.'
CALM = [('For the littlest', [('santa-claus-comes-to-kingstowne-library-alexandria-va', 'Friday, December 11, 3 to 5 pm, birth to 5, one registration per family.'),
                              ('santa-visits-family-story-time-at-lake-ridge-library-woodbridge-va', 'Tuesday, December 15, 10:30 am, babies to 6.'),
                              ('holiday-songs-and-winter-stories-fairfax-va', 'Saturdays, December 19 and 26, 10:30 am, birth to 5.')]),
        ('Short and early', [('santa-story-time-at-dale-city-library-va', 'Wednesday, December 9, 10:30 am, first come, first served.'),
                             ('rufus-the-red-nosed-raindog-puppet-show-centreville-va', 'Saturday, December 19, 11 am, 45 minutes.')])]
NEAR = [('/christmas-events/washington-dc', 'Washington, DC'), ('/maryland-events/baltimore/best-christmas-activities', 'Baltimore'),
        ('/virginia-events/richmond/best-christmas-activities', 'Richmond'), ('/virginia-events/roanoke-blue-ridge/best-christmas-activities', 'Roanoke and the Blue Ridge'),
        ('/christmas-events/virginia', 'Every Virginia town')]
HIST = dict(h='The story of Christmas in Northern Virginia',
            lede='The most famous Christmas guest in Northern Virginia history was a camel. In 1787 George Washington paid 18 shillings to have one brought to Mount Vernon from Alexandria for the holidays.',
            steps=[('1759', 'A Twelfth Night wedding', 'George Washington married Martha Dandridge Custis on January 6, 1759, Twelfth Night, the traditional end of the Christmas season.'),
                   ('1787', 'A camel for Christmas', 'A single line in Washington&rsquo;s expense ledger records paying a man who brought a camel from Alexandria &ldquo;for a show.&rdquo; Mount Vernon brings Aladdin every winter to keep the story going.'),
                   ('40 years', 'Gingerbread at Ferry Farm', 'The gingerbread house contest at Washington&rsquo;s boyhood home in Stafford holds its 40th exhibit in 2026, with the theme America the Beautiful.'),
                   ('2026', 'This year', 'Mount Vernon lights the estate for Christmas Illuminations on December 19 and 20, with fireworks over the Potomac, and the county parks run lights from Bull Run to the Neabsco boardwalk.')],
            today=[('Aladdin the camel', 'on Mount Vernon&rsquo;s 12-acre field through January 7.'), ('Mount Vernon by Candlelight', 'lantern-lit tours on select December nights.'),
                   ('Bull Run Festival of Lights', 'two and a half miles of lights in Centreville.'), ('Winter Walk of Lights', 'a half-mile garden trail at Meadowlark in Vienna.'), ('The Holiday Walk of Lights', 'free on the Neabsco boardwalk in Woodbridge.')],
            kid='George Washington paid 18 shillings to bring a camel to his house for Christmas. Aladdin, the camel at Mount Vernon now, has come every winter since he was 11 months old.')
HIST_FAQ = [('Why is there a camel at Mount Vernon at Christmas?', 'In 1787 George Washington paid 18 shillings to have a camel brought from Alexandria to Mount Vernon for Christmas. Mount Vernon keeps the tradition with Aladdin, who is on the 12-acre field through January 7, 2027, included with daytime admission.'),
            ('When is Christmas Illuminations at Mount Vernon in 2026?', 'Saturday, December 19 and Sunday, December 20, 5:30 to 8:30 pm, with fireworks at about 8 pm. Tickets are $58 for ages 12 and up, $36 for ages 6 to 11 and free for 5 and under.'),
            ('Which towns does this guide cover?', 'Alexandria and Mount Vernon, Arlington, Fairfax, Vienna, Springfield, Burke, Oakton, McLean, Reston, Herndon, Chantilly and Centreville; Manassas, Bristow, Woodbridge, Dale City and Triangle in Prince William; Stafford; and Sterling, South Riding, Middleburg, Purcellville and Warrenton to the west.'),
            ('Is there a Christmas train in Northern Virginia?', 'VRE&rsquo;s Santa Trains and the Ashland Santa Train are sold out for 2026. The Santa Railway Express from King Street Station in Alexandria to Manassas still had days left when we last checked; see our page for it. Burke Lake&rsquo;s Winter Wonderland includes a ride on its Holiday Express train.'),
            ('Is there a sensory-friendly Santa in Northern Virginia?', 'We have not found one still to come for 2026. The small library Santa hours for babies and preschoolers at Kingstowne, Lake Ridge and the City of Fairfax library are the calmest options.'),
            ('Where can our family go to church on Christmas Eve in Northern Virginia?', 'We list 2026 Christmas Eve services and Masses by city, with times and denominations side by side: <a href="/christmas-eve-services/alexandria-va">Alexandria</a>, <a href="/christmas-eve-services/arlington-va">Arlington</a>, <a href="/christmas-eve-services/fairfax-va">Fairfax</a>, <a href="/christmas-eve-services/manassas-va">Manassas</a> and <a href="/christmas-eve-services/leesburg-va">Leesburg</a>.')]
EXTRA_SQL = []
