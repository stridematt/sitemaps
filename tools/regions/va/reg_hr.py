import re, html as _H
from ev_hr import E
_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    """the card anchor build_region.py gives an event (ev-<town>-<name, 40 chars>)"""
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 8 2026): parade searches lead the area (Chesapeake ~480 impressions, Portsmouth ~240,
# Smithfield ~190, Suffolk ~70, Hampton ~70, Yorktown ~100), then Christmas Town, Newport News lights (~100) and Deck the Hall.
R = dict(key='hampton-roads', lat=36.95, lng=-76.55, path='/virginia-events/hampton-roads/best-christmas-activities', name='Hampton Roads',
         short='Hampton Roads', say='Hampton Roads', **{'in': 'in Hampton Roads'},
         h1='Christmas Events in Hampton Roads for Kids (2026)',
         seo_title='Hampton Roads Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids in Hampton Roads: Christmas Town, Grand Illumination, Celebration in Lights, parades in Suffolk and Smithfield, each checked.',
         towns=['Williamsburg', 'Yorktown', 'Poquoson', 'Newport News', 'Hampton', 'Chesapeake', 'Portsmouth', 'Suffolk', 'Smithfield', 'Franklin', 'Newsoms', 'Boykins'],
         picks=['christmas-town-at-busch-gardens-williamsburg-va', 'grand-illumination-at-colonial-williamsburg-va', 'celebration-in-lights-newport-news-va', 'festival-of-lights-at-sleepy-hole-park-suffolk-va',
                'lights-at-the-fountain-newport-news-va', 'deck-the-hall-and-fa-la-la-land-chesapeake-va', 'lighted-boat-parade-and-santas-boathouse-hampton-va', 'suffolk-holiday-parade-va',
                'smithfield-christmas-parade-va', 'williamsburg-christmas-market-on-court-street-va', 'winter-nature-nights-at-virginia-living-museum-newport-news-va', 'german-christmas-market-weihnachtsmarkt-newport-news-va'],
         nb=[('/virginia-events/norfolk/best-christmas-activities', 'Norfolk'), ('/virginia-events/virginia-beach/best-christmas-activities', 'Virginia Beach'),
             ('/virginia-events/richmond/best-christmas-activities', 'Richmond'), ('/virginia-events/best-christmas-activities', 'Virginia'),
             ('/virginia-events/northern-virginia/best-christmas-activities', 'Northern Virginia'), ('/virginia-events/roanoke-blue-ridge/best-christmas-activities', 'Roanoke and the Blue Ridge')],
         faq_events=['christmas-town-at-busch-gardens-williamsburg-va', 'grand-illumination-at-colonial-williamsburg-va', 'celebration-in-lights-newport-news-va', 'festival-of-lights-at-sleepy-hole-park-suffolk-va',
                     'lights-at-the-fountain-newport-news-va', 'suffolk-holiday-parade-va', 'smithfield-christmas-parade-va', 'lighted-boat-parade-and-santas-boathouse-hampton-va'])

LEDE = ('Hampton Roads does Christmas on both sides of the water. On the Peninsula there is Christmas Town at Busch Gardens every day of December, fireworks over Colonial Williamsburg on Saturday nights, '
        'a drive through Newport News Park under the lights and a talking tree at the City Center fountain. South of the James are free lights at Sleepy Hole Park in Suffolk, the City Hall lights in Chesapeake, '
        'and Saturday parades in Suffolk and Smithfield. Norfolk and Virginia Beach have their own guides. '
        'We checked every event here on its host&rsquo;s page, so this guide lists only what is still to come.')
WHO = [('With our kids', f'<a href="/christmas-events/lights-at-the-fountain-newport-news-va">Timber the talking tree</a> at City Center and the drive through <a href="/christmas-events/celebration-in-lights-newport-news-va">Newport News Park</a> after dark.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/williamsburg-christmas-market-on-court-street-va">Christmas market on Court Street</a> by day and <a href="/christmas-events/grand-illumination-at-colonial-williamsburg-va">Grand Illumination</a> at 5.'),
       ('Just the two of us', 'An evening at <a href="/christmas-events/christmas-town-at-busch-gardens-williamsburg-va">Christmas Town</a>, then a late dinner in Williamsburg.')]
HOW_H = 'How we&rsquo;d plan a Hampton Roads Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Hampton Roads is split by water, and the tunnels are slow in December, so pick your town first; Indoors brings up the library programs for a cold day, and Weekend shows what runs on Saturday and Sunday.',
       '<strong>Open an event</strong> for times, prices, ages and a map. A short note for parents from us sits inside each one, with a calendar button below it.',
       '<strong>Plan the big ones around the calendar.</strong> Busch Gardens opens later on weekdays, Grand Illumination is Saturdays only, and Celebration in Lights costs less Monday to Thursday.']
BIG_P = 'The twelve we would build a December around, from Williamsburg to Suffolk. Every date is confirmed on the host&rsquo;s own page. Tap one for times, cost and a parent tip.'
TRAIN_LINKS = [('/blog/christmas-train-ride-virginia', 'Virginia Christmas train rides'), ('/christmas-train-rides/virginia/santa-express-staunton', 'The Santa Express, Staunton'),
               ('/museums/train-museums-virginia', 'Virginia train museums')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and see Christmas Eve service times in <a href="/christmas-eve-services/williamsburg-va">Williamsburg</a>, '
       '<a href="/christmas-eve-services/chesapeake-va">Chesapeake</a>, <a href="/christmas-eve-services/suffolk-va">Suffolk</a>, <a href="/christmas-eve-services/norfolk-va">Norfolk</a> and <a href="/christmas-eve-services/virginia-beach-va">Virginia Beach</a>.')
FOUND_WHERE = 'in Williamsburg, Yorktown, Newport News, Hampton, Chesapeake, Portsmouth, Suffolk, Smithfield and Franklin'
DAYS_H = 'Our perfect Christmas day in Hampton Roads, three ways'
DAYS_P = 'Two Saturdays and a Friday: pancakes and a talking tree with our kids, a market and fireworks in Williamsburg with the grandparents and cousins, and Christmas Town for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Pancakes with the Grinch, a German market and the talking tree', lede='Saturday, December 12, Hampton and Newport News.',
      stops=[('8 am', 'pjs-and-pancakes-with-the-grinch-hampton-va', 'PJs and Pancakes with the Grinch', 'Pajamas welcome at the Virginia Air and Space Science Center; $25, or $20 for members.'),
             ('3 pm', 'german-christmas-market-weihnachtsmarkt-newport-news-va', 'German Christmas Market at City Center', 'Free to walk, with more than 30 vendors, until 9 pm.'),
             ('5 pm', 'lights-at-the-fountain-newport-news-va', 'Lights at the Fountain', 'Timber the talking tree and a light show every half hour, on the same plaza.')],
      x=f'Rather watch boats? <a href="#{cid("lighted-boat-parade-and-santas-boathouse-hampton-va")}" data-card="">The Lighted Boat Parade</a> is on the Hampton River downtown the same evening, free, from 6 pm.'),
 dict(k='family', who='With the whole family', ti='The Court Street market, then Grand Illumination', lede='Saturday, December 19, all in Williamsburg.',
      stops=[('10 am', 'williamsburg-christmas-market-on-court-street-va', 'Williamsburg Christmas Market', 'Santa photos, train rides and a petting zoo; a one-time $6 for adults, 18 and under free.'),
             ('1 pm', '', 'Lunch and a rest', 'Fireworks are at 7, so the kids will want a quiet afternoon.'),
             ('5 pm', 'grand-illumination-at-colonial-williamsburg-va', 'Grand Illumination', 'Music on the street stages from 5 and fireworks from the Capitol and the Palace at 7. Free to watch.')],
      x=f'Would rather do rides? <a href="#{cid("christmas-town-at-busch-gardens-williamsburg-va")}" data-card="">Christmas Town</a> opens at noon that Saturday and stays open until 10.'),
 dict(k='couple', who='Just the two of us', ti='Christmas Town after dark', lede='Friday, December 18. We&rsquo;d book the sitter for 4:30.',
      stops=[('5 pm', 'christmas-town-at-busch-gardens-williamsburg-va', 'Christmas Town at Busch Gardens', 'Open 2 to 10 pm that Friday; the shows are on the park calendar about a week ahead.'),
             ('9 pm', '', 'Dinner in Williamsburg', 'A few minutes up the road from the park.')]),
]
TR_H = 'Christmas train rides near Hampton Roads'
TR_P = 'There is no Santa train on the rails in Hampton Roads this year, and the nearest ones in central Virginia sold out. A few of the events on this page still put the kids on a train.'
TRAINS = [
 dict(k='near', who='Still running', ti='A train ride in the middle of the evening', lede='On the events above, and one farther west.',
      rows=[('Dec 11 to 19', '/christmas-events/holiday-nights-at-the-park-portsmouth-va', 'Holiday Nights at the Park', 'Portsmouth', 'Fridays and Saturdays, 5 to 9 pm, with a train ride for $2.'),
            ('Dec 10 to 20', '/christmas-events/williamsburg-christmas-market-on-court-street-va', 'Williamsburg Christmas Market', 'Williamsburg', 'Train rides, Santa and a petting zoo, Thursdays to Sundays.'),
            ('Mid-December', '/christmas-train-rides/virginia/santa-express-staunton', 'The Santa Express', 'Staunton', 'Virginia Scenic Railway still had seats on a few dates when we last checked; see our page.')]),
 dict(k='gone', who='Sold out for 2026', ti='Book these early next year', lede='So you do not spend an evening looking.',
      rows=[('Dec 5 to 23', '/christmas-train-rides/virginia/santa-express-louisa', 'The Santa Express', 'Louisa', 'Every date in the booking calendar was full when we checked.'),
            ('December', '/christmas-train-rides/virginia/ashland-santa-train', 'Ashland Santa Train', 'Ashland', 'Tiny Tim&rsquo;s Trains and Toys lists every 2026 trip as sold out.')]),
]
TR_X = 'Our <a href="/blog/christmas-train-ride-virginia">Virginia Christmas train rides guide</a> lists every ride in the state, and <a href="/museums/train-museums-virginia">Virginia train museums</a> covers the year-round stops.'
BREAK_H = 'Things to do in Hampton Roads with kids December 26 to 30, 2026'
BREAK_P = 'The week after Christmas is quieter, but the lights stay on and Busch Gardens is open every day.'
BREAK = [('Saturday, December 26 to Wednesday, December 30', [('christmas-town-at-busch-gardens-williamsburg-va', 'noon to 10 pm on December 26 and 27, then 2 to 10 pm.'),
                                                               ('winter-wonderland-at-portsmouth-art-and-cultural-center-va', '$1; Saturday 11 am to 7 pm, Sunday and Wednesday 10 am to 4 pm.')]),
         ('Every night of the week', [('festival-of-lights-at-sleepy-hole-park-suffolk-va', 'free, December 26 to 30, 5 to 9 pm.'),
                                      ('celebration-in-lights-newport-news-va', 'nightly, 5:30 to 10 pm, through January 1.'),
                                      ('lights-at-the-fountain-newport-news-va', 'free, nightly from 5 pm, through January 1.'),
                                      ('deck-the-hall-and-fa-la-la-land-chesapeake-va', 'nightly, dusk to 10 pm, through January 2.')])]
CALM_P = 'We have not found a sensory-friendly Santa still to come in Hampton Roads for 2026 on the pages we checked. The library programs are the next best thing: small rooms and short visits, several made for preschoolers.'
CALM = [('For the littlest', [('holiday-storytime-with-santa-chesapeake-va', 'Thursday, December 10, 10:15 am, for preschoolers.'),
                              ('twas-the-night-before-christmas-exhibit-and-craft-williamsburg-va', 'Saturday, December 12, 10 am, ages 3 and up.')]),
        ('Short and early', [('dinner-and-a-story-soup-and-gingerbread-suffolk-va', 'Thursday, December 10, 6 pm, supper included.'),
                             ('free-pictures-with-santa-claus-in-downtown-franklin-va', 'Sunday, December 13, noon to 5 pm, free, no rush.')])]
NEAR = [('/virginia-events/norfolk/best-christmas-activities', 'Norfolk'), ('/virginia-events/virginia-beach/best-christmas-activities', 'Virginia Beach'),
        ('/virginia-events/richmond/best-christmas-activities', 'Richmond'), ('/virginia-events/northern-virginia/best-christmas-activities', 'Northern Virginia'),
        ('/christmas-events/virginia', 'Every Virginia town')]
HIST = dict(h='The story of Christmas in Hampton Roads',
            lede='In colonial Williamsburg, an illumination meant guns and fireworks for big news: a king&rsquo;s birthday, a victory, a new governor. Colonial Williamsburg keeps the word for its December fireworks.',
            steps=[('1700s', 'Illuminations', 'Williamsburg was Virginia&rsquo;s colonial capital, and an illumination, with gunfire and fireworks, marked the biggest occasions of the year.'),
                   ('Fridays', 'A wish in the bonfire', 'The night before each Grand Illumination, a Yule log procession walks from the Capitol to the Magazine, and everyone tosses a sprig of greenery into the fire and makes a wish.'),
                   ('3rd year', 'A building full of trees', 'The Suffolk Center for Cultural Arts fills its rooms with decorated Christmas trees for the third year, free to walk through.'),
                   ('2026', 'This year', 'Grand Illumination fireworks go up from the Capitol and the Governor&rsquo;s Palace on December 12 and 19, and Christmas Town is open at Busch Gardens every day of December.')],
            today=[('Grand Illumination', 'Saturday fireworks in Colonial Williamsburg, free to watch.'), ('Christmas Town', 'every day of December at Busch Gardens Williamsburg.'),
                   ('Celebration in Lights', 'a drive through Newport News Park, nightly to January 1.'), ('Festival of Lights', 'free at Sleepy Hole Park in Suffolk.'), ('Lights at the Fountain', 'Timber the 50-foot talking tree at City Center.')],
            kid='Long ago in Williamsburg, people celebrated big news with fireworks and called it an illumination. Now the fireworks go up from two places at the very same moment, the Capitol and the Governor&rsquo;s Palace.')
HIST_FAQ = [('When is Grand Illumination at Colonial Williamsburg in 2026?', 'The last two are Saturday, December 12 and Saturday, December 19, with programs on the Historic Area&rsquo;s stages from 5 pm and fireworks from the Capitol and the Governor&rsquo;s Palace at 7 pm. The viewing areas are free and open to the public.'),
            ('When is Christmas Town at Busch Gardens open?', 'Every day in December, Christmas Day included, through January 3, 2027. Weekday openings are 2, 3 or 4 pm, Saturdays open at noon, and most days run until 10 pm. It takes a park ticket.'),
            ('Which towns does this guide cover?', 'Williamsburg, Yorktown and Poquoson; Newport News and Hampton; Chesapeake and Portsmouth; Suffolk and Smithfield; and Franklin, Newsoms and Boykins in Southampton County. Norfolk and Virginia Beach have their own guides.'),
            ('Is there a Christmas train in Hampton Roads?', 'Not on the rails this year: the Santa Express from Louisa and the Ashland Santa Train are sold out for 2026. Holiday Nights at the Park in Portsmouth has a $2 train ride, and the Williamsburg Christmas Market has train rides for kids.'),
            ('Is there a sensory-friendly Santa in Hampton Roads?', 'We have not found one still to come for 2026 on the pages we checked. The library programs, like the preschool story time with Santa at the Cuffee Library in Chesapeake, are the calmest options.'),
            ('Where can our family go to church on Christmas Eve in Hampton Roads?', 'We list 2026 Christmas Eve services and Masses by city, with times and denominations side by side: <a href="/christmas-eve-services/williamsburg-va">Williamsburg</a>, <a href="/christmas-eve-services/chesapeake-va">Chesapeake</a>, <a href="/christmas-eve-services/suffolk-va">Suffolk</a>, <a href="/christmas-eve-services/norfolk-va">Norfolk</a> and <a href="/christmas-eve-services/virginia-beach-va">Virginia Beach</a>.')]
EXTRA_SQL = []
