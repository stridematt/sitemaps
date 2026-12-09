import re, html as _H
from ev_va import E
_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    """the card anchor build_region.py gives an event (ev-<town>-<name, 40 chars>)"""
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 9 2026): Light Up the Tracks in Ashland ~750 impressions at the best click rate in the
# state; GardenFest of Lights ~1,400 (the Richmond guide's); Christmas train searches ~1,000 (the train guide's); the
# Ashland, Danville and Richmond parades are past for 2026. The state guide leads with Light Up the Tracks.
R = dict(key='virginia', lat=37.75, lng=-78.2, path='/virginia-events/best-christmas-activities', name='Virginia',
         short='Virginia', say='Virginia', around='across Virginia', area='Virginia', state=True, **{'in': 'in Virginia'},
         h1='Christmas Events in Virginia for Kids (2026)',
         seo_title='Virginia Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Virginia: Monticello at the holidays, Winter Wander in Charlottesville, Danville lights and the region guides, each checked.',
         towns=['Ashland', 'Powhatan', 'Richmond', 'Fredericksburg', 'Spotsylvania', 'Charlottesville', 'Harrisonburg', 'Danville', 'Lynchburg', 'Roanoke', 'Blacksburg', 'Christiansburg', 'Rocky Mount',
                'Alexandria', 'Mount Vernon', 'Centreville', 'Fairfax Station', 'Vienna', 'Williamsburg', 'Newport News', 'Suffolk', 'Smithfield', 'Norfolk', 'Virginia Beach'],
         picks=['family-holiday-tour-at-monticello-charlottesville-va', 'winter-wander-at-boars-head-resort-charlottesville-va', 'community-holiday-light-show-ballou-park-danville-va', 'light-up-the-tracks-ashland-va',
                'dominion-energy-gardenfest-of-lights-richmond-va', 'legendary-santa-richmond-va', 'christmas-town-at-busch-gardens-williamsburg-va', 'grand-illumination-at-colonial-williamsburg-va',
                'dominion-energy-garden-of-lights-norfolk-va', 'bull-run-festival-of-lights-and-holiday-village-centreville-va', 'christmas-illuminations-at-mount-vernon-va', 'illuminights-at-explore-park-roanoke-va'],
         nb=[('/virginia-events/richmond/best-christmas-activities', 'Richmond'), ('/virginia-events/northern-virginia/best-christmas-activities', 'Northern Virginia'),
             ('/virginia-events/hampton-roads/best-christmas-activities', 'Hampton Roads'), ('/virginia-events/roanoke-blue-ridge/best-christmas-activities', 'Roanoke and the Blue Ridge'),
             ('/virginia-events/norfolk/best-christmas-activities', 'Norfolk'), ('/virginia-events/virginia-beach/best-christmas-activities', 'Virginia Beach'),
             ('/christmas-events/charlottesville-va', 'Charlottesville'), ('/christmas-events/fredericksburg-va', 'Fredericksburg')],
         faq_events=['light-up-the-tracks-ashland-va', 'dominion-energy-gardenfest-of-lights-richmond-va', 'legendary-santa-richmond-va', 'family-holiday-tour-at-monticello-charlottesville-va',
                     'winter-wander-at-boars-head-resort-charlottesville-va', 'christmas-town-at-busch-gardens-williamsburg-va', 'dominion-energy-garden-of-lights-norfolk-va', 'community-holiday-light-show-ballou-park-danville-va'])

LEDE = ('Virginia&rsquo;s Christmas is spread across the whole state, and the best of it is worth a drive. A free mile of lights runs along the railroad tracks in Ashland while the trains roll through, '
        'Lewis Ginter Botanical Garden glows every night in Richmond, and Monticello opens its decorated rooms to families at dusk. '
        'Add Christmas Town at Busch Gardens, fireworks over Colonial Williamsburg, Bull Run and Mount Vernon in the north, Illuminights in Roanoke and a drive-through light show in Danville. '
        'We checked every event here on its host&rsquo;s page, and our region guides have the rest.')
WHO = [('With our kids', 'A walk along <a href="/christmas-events/light-up-the-tracks-ashland-va">Light Up the Tracks</a> in Ashland, counting the trains, then <a href="/christmas-events/dominion-energy-gardenfest-of-lights-richmond-va">GardenFest</a> in Richmond.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/family-holiday-tour-at-monticello-charlottesville-va">Family Holiday Tour at Monticello</a> at 4:45, then <a href="/christmas-events/winter-wander-at-boars-head-resort-charlottesville-va">Winter Wander</a> after dark.'),
       ('Just the two of us', 'GardenFest at 4 and <a href="/christmas-events/the-nutcracker-richmond-va">Richmond Ballet&rsquo;s Nutcracker</a> at 7.')]
HOW_H = 'How we&rsquo;d plan a Virginia Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Virginia is a big state, so pick a town first; Indoors brings up the libraries and shows for a cold day, and Weekend shows what runs on Saturday and Sunday.',
       '<strong>Open an event</strong> for times, prices, ages and a map. A short note for parents from us sits inside each one, with a calendar button below it.',
       '<strong>Use the region guides for the rest.</strong> This page has the biggest events and the towns between; Northern Virginia, Richmond, Hampton Roads and Roanoke each have a full guide of their own.']
BIG_P = 'The twelve we would build a Virginia December around, from Ashland to Danville. Every date is confirmed on the host&rsquo;s own page. Tap one for times, cost and a parent tip.'
TRAIN_LINKS = [('/blog/christmas-train-ride-virginia', 'Virginia Christmas train rides'), ('/christmas-train-rides/virginia/santa-express-staunton', 'The Santa Express, Staunton'),
               ('/museums/train-museums-virginia', 'Virginia train museums')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and see Christmas Eve service times in <a href="/christmas-eve-services/richmond-va">Richmond</a>, '
       '<a href="/christmas-eve-services/alexandria-va">Alexandria</a>, <a href="/christmas-eve-services/norfolk-va">Norfolk</a> and <a href="/christmas-eve-services/roanoke-va">Roanoke</a>.')
FOUND_WHERE = 'in Ashland, Richmond, Charlottesville, Fredericksburg, Danville, Harrisonburg and the region guides&rsquo; biggest events'
DAYS_H = 'Our perfect Christmas day in Virginia, three ways'
DAYS_P = 'Two Saturdays and a Friday: Santa and the tracks in Ashland with our kids, Monticello and Winter Wander with the grandparents and cousins, and GardenFest and the Nutcracker for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa at the library, the Christmas market and the lit tracks', lede='Saturday, December 12, all in Ashland.',
      stops=[('11 am', 'santa-visits-the-library-ashland-va', 'Santa Visits the Ashland Library', 'An hour with Santa on Railroad Avenue, beside the tracks.'),
             ('Noon', 'christmas-market-ashland-va', 'Christmas Market at the Hanover Arts and Activities Center', 'Free, open until 5 pm, a few blocks away.'),
             ('Dusk', 'light-up-the-tracks-ashland-va', 'Light Up the Tracks', 'A free mile of lights along the railroad; count the trains as they pass.')],
      x=f'Want more lights? <a href="#{cid("dominion-energy-gardenfest-of-lights-richmond-va")}" data-card="">GardenFest of Lights</a> at Lewis Ginter is about 20 minutes south, open until 10.'),
 dict(k='family', who='With the whole family', ti='Monticello at dusk, then Winter Wander', lede='Saturday, December 19, Charlottesville.',
      stops=[('4 pm', 'family-holiday-tour-at-monticello-charlottesville-va', 'The Griffin Discovery Room at Monticello', 'Activities for kids from 4 to 6, included with the tour ticket.'),
             ('4:45 pm', 'family-holiday-tour-at-monticello-charlottesville-va', 'Family Holiday Tour at Monticello', '45 minutes in the decorated house; hot cider and cookies afterward.'),
             ('6:30 pm', 'winter-wander-at-boars-head-resort-charlottesville-va', 'Winter Wander at Boar&rsquo;s Head Resort', 'A half-mile of lights and music by Heritage Lake, open until 9.')],
      x=f'Closer to Richmond? <a href="#{cid("legendary-santa-richmond-va")}" data-card="">Legendary Santa</a> at the Children&rsquo;s Museum has timed visits all week.'),
 dict(k='couple', who='Just the two of us', ti='GardenFest, then the Nutcracker', lede='Friday, December 18, Richmond. We&rsquo;d book the sitter for 3:30.',
      stops=[('4 pm', 'dominion-energy-gardenfest-of-lights-richmond-va', 'Dominion Energy GardenFest of Lights', 'The first arrival window, before the crowds.'),
             ('7 pm', 'the-nutcracker-richmond-va', 'Richmond Ballet&rsquo;s The Nutcracker', 'About 20 minutes downtown; the Richmond Symphony plays live.')]),
]
TR_H = 'Christmas train rides in Virginia'
TR_P = 'Most of Virginia&rsquo;s Santa trains sold out early this year. One still had seats when we last checked, and a few of the events on this page bring the trains to you.'
TRAINS = [
 dict(k='near', who='Still running', ti='Trains to see and one to ride', lede='In Staunton, Ashland and Richmond.',
      rows=[('Mid-December', '/christmas-train-rides/virginia/santa-express-staunton', 'The Santa Express', 'Staunton', 'Virginia Scenic Railway still had seats on a few dates when we last checked; see our page.'),
            ('Nightly', '/christmas-events/light-up-the-tracks-ashland-va', 'Light Up the Tracks', 'Ashland', 'Real trains pass through the lit downtown all evening.'),
            ('Nightly', '/christmas-events/dominion-energy-gardenfest-of-lights-richmond-va', 'GardenFest of Lights', 'Richmond', 'Model train displays in the Kelly Education Center.')]),
 dict(k='gone', who='Sold out for 2026', ti='Book these early next year', lede='So you do not spend an evening looking.',
      rows=[('Dec 5 to 23', '/christmas-train-rides/virginia/santa-express-louisa', 'The Santa Express', 'Louisa', 'Every date in the booking calendar was full when we checked.'),
            ('December', '/christmas-train-rides/virginia/ashland-santa-train', 'Ashland Santa Train', 'Ashland', 'Tiny Tim&rsquo;s Trains and Toys lists every 2026 trip as sold out.'),
            ('Dec 12', '/christmas-train-rides/virginia/vre-santa-trains-northern-virginia', 'VRE Santa Trains', 'Northern Virginia and Fredericksburg', 'Virginia Railway Express sold every seat.')]),
]
TR_X = 'Our <a href="/blog/christmas-train-ride-virginia">Virginia Christmas train rides guide</a> lists every ride in the state, and <a href="/museums/train-museums-virginia">Virginia train museums</a> covers the year-round stops.'
BREAK_H = 'Things to do in Virginia with kids December 26 to 30, 2026'
BREAK_P = 'The week after Christmas is quieter, but the big light shows stay open and Monticello runs two more family tours.'
BREAK = [('Saturday, December 26 and Sunday, December 27', [('family-holiday-tour-at-monticello-charlottesville-va', 'the last two days of family tours, at 4:45 and 5 pm.'),
                                                         ('christmas-town-at-busch-gardens-williamsburg-va', 'noon to 10 pm both days.')]),
         ('Every night of the week', [('light-up-the-tracks-ashland-va', 'free, from dusk, through January 1.'),
                                      ('dominion-energy-gardenfest-of-lights-richmond-va', '4 to 10 pm (December 30 is adults only).'),
                                      ('winter-wander-at-boars-head-resort-charlottesville-va', '5 to 9 pm, December 26 to 31.'),
                                      ('dominion-energy-garden-of-lights-norfolk-va', '5:30 to 8:30 pm, through January 4.')])]
CALM_P = 'We found two sensory-friendly Santa visits still to come in Virginia, both in Richmond, and the library story hours are small and short.'
CALM = [('Made for sensory needs', [('sensory-santa-richmond-va', 'Sunday, December 13, 11 am to 2 pm, with the Autism Society of Virginia; registration only.'),
                                    ('legendary-santa-richmond-va', 'Sensitive Santa on Thursday, December 10, 5:30 to 8 pm.')]),
        ('Short and small', [('stories-and-cookies-with-mrs-claus-harrisonburg-va', 'Saturday, December 19, 1 pm, an hour, ages 10 and under.'),
                             ('santa-visits-the-library-ashland-va', 'Saturday, December 12, 11 am to noon.')])]
NEAR = [('/virginia-events/richmond/best-christmas-activities', 'Richmond'), ('/virginia-events/northern-virginia/best-christmas-activities', 'Northern Virginia'),
        ('/virginia-events/hampton-roads/best-christmas-activities', 'Hampton Roads'), ('/virginia-events/roanoke-blue-ridge/best-christmas-activities', 'Roanoke and the Blue Ridge'),
        ('/virginia-events/norfolk/best-christmas-activities', 'Norfolk'), ('/virginia-events/virginia-beach/best-christmas-activities', 'Virginia Beach'),
        ('/christmas-events/washington-dc', 'Washington, DC')]
HIST = dict(h='The story of Christmas in Virginia',
            lede='Some of America&rsquo;s oldest Christmas stories are Virginian. George Washington paid 18 shillings in 1787 to have a camel brought to Mount Vernon for the holidays, and Williamsburg marked its biggest occasions with illuminations, gunfire and fireworks over the colonial capital.',
            steps=[('1700s', 'Illuminations', 'Williamsburg, the colonial capital, celebrated a king&rsquo;s birthday, a victory or a new governor with an illumination. Colonial Williamsburg keeps the name for its December fireworks.'),
                   ('1787', 'A camel for Christmas', 'Washington&rsquo;s ledger records a camel brought from Alexandria to Mount Vernon &ldquo;for a show.&rdquo; Mount Vernon brings Aladdin the camel every winter.'),
                   ('1936', 'Legendary Santa', 'Richmond&rsquo;s Legendary Santa began in 1936. Today he comes down the chimney at the Children&rsquo;s Museum for about 25,000 children a year.'),
                   ('2026', 'This year', 'Ashland lights a mile of its railroad, Lewis Ginter fills its new gardens with lights, and Monticello opens its decorated rooms to families at dusk.')],
            today=[('Light Up the Tracks', 'a free mile of lights along the railroad in Ashland.'), ('GardenFest of Lights', 'nightly at Lewis Ginter in Richmond.'),
                   ('Family Holiday Tour', 'Monticello by evening light, December 18 to 27.'), ('Grand Illumination', 'fireworks over Colonial Williamsburg.'), ('Legendary Santa', 'down the chimney in Richmond since 1936.')],
            kid='In Ashland the trains run right down the middle of town. At Christmas the town hangs more than ten thousand lights along the tracks, so the trains roll through a tunnel of lights.')
HIST_FAQ = [('When is Light Up the Tracks in Ashland in 2026?', 'Every night from dusk, November 21, 2026 to January 1, 2027. It is free: a mile of more than ten thousand lights along the railroad tracks through downtown Ashland, and trains still pass through while you walk.'),
            ('When is GardenFest of Lights open, and how much is it?', 'Nightly through January 3, 2027, 4 to 10 pm, closed December 24 and 25; December 30 is an adults-only night. Adults pay $26 to $29 and youth $16 to $21 depending on the night, under 4 free, with timed tickets bought online.'),
            ('Can kids visit Monticello at Christmas?', 'Yes. The Family Holiday Tour runs December 18 to 23 and 26 to 27 at 4:45 and 5 pm. It lasts 45 minutes and is built for ages 5 to 11: adults $42, ages 12 to 18 $13, ages 5 to 11 $4, under 5 free.'),
            ('Is there a Christmas train in Virginia?', 'The Santa Express from Louisa, the Ashland Santa Train and the VRE Santa Trains are sold out for 2026. The Santa Express from Staunton still had seats on a few dates when we last checked. In Ashland, real trains roll through Light Up the Tracks every evening.'),
            ('Which areas does this guide cover?', 'The towns outside our region guides (Ashland, Powhatan, Fredericksburg, Spotsylvania, Charlottesville, Harrisonburg and Danville), plus the biggest events in Richmond, Norfolk, Virginia Beach, Northern Virginia, Hampton Roads and Roanoke and the Blue Ridge. Each of those has its own full guide.'),
            ('Where can our family go to church on Christmas Eve in Virginia?', 'We list 2026 Christmas Eve services and Masses by city, with times and denominations side by side: <a href="/christmas-eve-services/richmond-va">Richmond</a>, <a href="/christmas-eve-services/alexandria-va">Alexandria</a>, <a href="/christmas-eve-services/norfolk-va">Norfolk</a> and <a href="/christmas-eve-services/roanoke-va">Roanoke</a>.')]
EXTRA_SQL = []
