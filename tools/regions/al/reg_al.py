import re, html as _H
from ev_al import E
from reg_nal import AL
_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    """the card anchor build_region.py gives an event (ev-<town>-<name, 40 chars>)"""
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 9 2026): statewide queries are Christmas trains (~2,500 impressions, the Alabama train
# guide's), then parades that are past for 2026 (Auburn ~380, Tuscaloosa ~105), Ballpark Lights (~100, the Montgomery guide's),
# Gardens Aglow in Dothan (~65, its event page at position 9 to 11) and the North Pole Stroll in Dothan (7). "christmas events
# alabama" has almost nothing yet. The state guide leads with what only it carries: Holidays on the Plaza in Tuscaloosa and
# the Victorian Front Porch Christmas Tour in Opelika.
G = '/alabama-events/{}/best-christmas-activities'
NAV = dict(G=G, state='Alabama',
           regions=[('north-alabama', 'North Alabama', 'Huntsville, Madison, Decatur, Athens, Albertville and Gadsden', []),
                    ('birmingham', 'Birmingham', 'Birmingham, Hoover, Vestavia Hills, Homewood and Alabaster', []),
                    ('montgomery', 'Montgomery', 'Montgomery, Prattville, Millbrook and Wetumpka', []),
                    ('mobile-gulf-coast', 'Mobile and the Gulf Coast', 'Mobile, Theodore, Semmes, Saraland, Daphne and Foley', [])],
           here=['Tuscaloosa', 'Opelika', 'Auburn', 'Dothan', 'Enterprise'],
           here_name='Tuscaloosa, East Alabama and the Wiregrass',
           weekend='/alabama-events/best-christmas-activities/this-weekend',
           intro='Rally splits Alabama into two region guides, two city guides and this page. Pick your part of the state: each guide has every '
                 'event we have checked there, and its weekend page shows what is on this Saturday and Sunday.',
           foot='')
R = dict(AL, key='alabama', lat=32.8, lng=-86.8, path='/alabama-events/best-christmas-activities', name='Alabama',
         short='Alabama', say='Alabama', around='across Alabama', area='Alabama', state=True, nav=NAV, **{'in': 'in Alabama'},
         h1='Christmas Events in Alabama for Kids (2026)',
         seo_title='Alabama Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Alabama: Holidays on the Plaza in Tuscaloosa, Opelika&rsquo;s Victorian Front Porch Tour, Gardens Aglow in Dothan and every region guide, each checked.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="/alabama-events/north-alabama/best-christmas-activities">North Alabama</a>, '
                     '<a href="/alabama-events/birmingham/best-christmas-activities">Birmingham</a>, <a href="/alabama-events/montgomery/best-christmas-activities">Montgomery</a> and '
                     '<a href="/alabama-events/mobile-gulf-coast/best-christmas-activities">Mobile and the Gulf Coast</a>.</p>'),
         towns=['Tuscaloosa', 'Opelika', 'Dothan', 'Birmingham', 'Montgomery', 'Huntsville', 'Gadsden', 'Theodore', 'Mobile', 'Daphne', 'Foley'],
         picks=['holidays-on-the-plaza-tuscaloosa-al', 'victorian-front-porch-christmas-tour-opelika-al', 'gardens-aglow-dothan-al', 'galaxy-of-lights-huntsville-al',
                'magic-christmas-in-lights-theodore-al', 'glow-wild-a-holiday-lantern-festival-for-everyone-birmingham-al', 'christmas-lights-festival-montgomery-al', 'christmas-at-the-falls-gadsden-al',
                'christmas-at-owa-foley-al', 'lights-of-noel-drive-thru-light-show-birmingham-al', 'governors-mansion-holiday-candlelight-tours-montgomery-al', 'north-pole-stroll-dothan-al'],
         nb=[('/alabama-events/north-alabama/best-christmas-activities', 'North Alabama'), ('/alabama-events/birmingham/best-christmas-activities', 'Birmingham'),
             ('/alabama-events/montgomery/best-christmas-activities', 'Montgomery'), ('/alabama-events/mobile-gulf-coast/best-christmas-activities', 'Mobile and the Gulf Coast')],
         faq_events=['holidays-on-the-plaza-tuscaloosa-al', 'victorian-front-porch-christmas-tour-opelika-al', 'gardens-aglow-dothan-al', 'galaxy-of-lights-huntsville-al',
                     'magic-christmas-in-lights-theodore-al', 'glow-wild-a-holiday-lantern-festival-for-everyone-birmingham-al', 'christmas-lights-festival-montgomery-al', 'north-pole-stroll-dothan-al'])

LEDE = ('Alabama&rsquo;s Christmas runs from the Tennessee River to the Gulf, and some of the best of it sits between the big cities. Tuscaloosa skates on Government Plaza until January, '
        'Opelika dresses the porches of its historic district for five nights, and Dothan&rsquo;s botanical garden lights up on set evenings. '
        'Add Galaxy of Lights in Huntsville, Glow Wild at the Birmingham Zoo, the Montgomery Zoo&rsquo;s lights and Bellingrath south of Mobile. '
        'We checked every event here on its host&rsquo;s page, and our region and city guides have the rest.')
WHO = [('With our kids', 'A skate and a Santa visit at <a href="/christmas-events/holidays-on-the-plaza-tuscaloosa-al">Holidays on the Plaza</a> in Tuscaloosa on a Saturday afternoon.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/victorian-front-porch-christmas-tour-opelika-al">Victorian Front Porch Christmas Tour</a> in Opelika, everyone in one car.'),
       ('Just the two of us', 'A <a href="/christmas-events/governors-mansion-holiday-candlelight-tours-montgomery-al">candlelight tour of the Governor&rsquo;s Mansion</a> in Montgomery, then dinner downtown.')]
HOW_H = 'How we&rsquo;d plan an Alabama Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Alabama is a long state, so pick a town first; Weekend shows what runs on Saturday and Sunday.',
       '<strong>Open an event</strong> for times, prices, ages and a map. A short note for parents from us sits inside each one, with a calendar button below it.',
       '<strong>Use the region and city guides for the rest.</strong> This page has the biggest events and the towns between; North Alabama, Birmingham, Montgomery and Mobile and the Gulf Coast each have a full guide of their own.']
BIG_P = 'The twelve we would build an Alabama December around, from Huntsville to the Gulf. Every date is confirmed on the host&rsquo;s own page. Tap one for times, cost and a parent tip.'
TRAIN_LINKS = [('/blog/christmas-train-ride-alabama', 'Alabama Christmas train rides'), ('/christmas-train-rides/alabama/christmas-at-the-station-calera', 'Christmas at the Station, Calera'),
               ('/christmas-train-rides/alabama/arctic-express-silverhill', 'Arctic Express, Silverhill'), ('/museums/train-museums-alabama', 'Alabama train museums')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and see Christmas Eve service times in <a href="/christmas-eve-services/birmingham-al">Birmingham</a>, '
       '<a href="/christmas-eve-services/huntsville-al">Huntsville</a>, <a href="/christmas-eve-services/montgomery-al">Montgomery</a> and <a href="/christmas-eve-services/mobile-al">Mobile</a>.')
FOUND_WHERE = 'in Tuscaloosa, Opelika and Dothan and the biggest events of our region and city guides'
DAYS_H = 'Our perfect Christmas day in Alabama, three ways'
DAYS_P = 'Two Saturdays and a Monday: the Reindeer Express and the porches in Opelika with our kids, the Holiday Spectacular and Glow Wild in Birmingham with the whole family, and the Governor&rsquo;s Mansion by candlelight for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='The Reindeer Express, then the porches on foot', lede='Saturday, December 12, Opelika.',
      stops=[('5 pm', 'rocky-brook-rocket-reindeer-express-opelika-al', 'Rocky Brook Rocket Reindeer Express', 'At Municipal Park (Monkey Park), 5 to 9 pm.'),
             ('6:30 pm', 'victorian-front-porch-christmas-tour-opelika-al', 'Victorian Front Porch Christmas Tour', 'The one walking night of the tour, 6 to 9 pm.')],
      x=f'Rather skate? <a href="#{cid("holidays-on-the-plaza-tuscaloosa-al")}" data-card="">Holidays on the Plaza</a> in Tuscaloosa has Santa from 3 to 7 that day.'),
 dict(k='family', who='With the whole family', ti='A matinee, then Glow Wild with Santa', lede='Saturday, December 19, Birmingham.',
      stops=[('2 pm', 'red-mountain-theatre-holiday-spectacular-birmingham-al', 'Red Mountain Theatre Holiday Spectacular', 'The weekend matinee, carols and dancing by 75 young performers.'),
             ('5:30 pm', 'glow-wild-a-holiday-lantern-festival-for-everyone-birmingham-al', 'Glow Wild at the Birmingham Zoo', 'Santa is in the Holiday Village from 5:30 to 7:30.')],
      x=f'Further south? <a href="#{cid("gardens-aglow-dothan-al")}" data-card="">Gardens Aglow</a> in Dothan is open 5 to 8 pm that night.'),
 dict(k='couple', who='Just the two of us', ti='The Governor&rsquo;s Mansion by candlelight, then the zoo&rsquo;s lights', lede='Monday, December 14, Montgomery.',
      stops=[('5:30 pm', 'governors-mansion-holiday-candlelight-tours-montgomery-al', 'Governor&rsquo;s Mansion Holiday Candlelight Tours', 'Free tickets, picked up ahead.'),
             ('7:30 pm', 'christmas-lights-festival-montgomery-al', 'Christmas Lights Festival at the Montgomery Zoo', 'Open until 9 pm.')]),
]
TR_H = 'Christmas train rides in Alabama'
TR_P = 'The Heart of Dixie Railroad Museum&rsquo;s evening trains sold out this year, but its daytime Santa train and the Arctic Express in Baldwin County still had seats when we checked.'
TRAINS = [
 dict(k='near', who='Still running', ti='Trains you can still ride', lede='In Calera, Silverhill and Huntsville.',
      rows=[('Dec 12 and 19', '/christmas-train-rides/alabama/christmas-at-the-station-calera', 'Christmas at the Station', 'Calera', 'A daytime Santa train, $20 a seat, at 10 am and 1 pm.'),
            ('to Dec 24', '/christmas-train-rides/alabama/arctic-express-silverhill', 'Arctic Express', 'Silverhill', 'Every 30 minutes from 4:20 pm, nightly from December 16.'),
            ('Dec 11 and 12', '/christmas-train-rides/alabama/north-star-limited-huntsville', 'North Star Limited', 'Huntsville', 'The last two nights of the season.')]),
 dict(k='gone', who='Sold out for 2026', ti='Book this one early next year', lede='So you do not spend an evening looking.',
      rows=[('to Dec 20', '/christmas-train-rides/alabama/north-pole-express-calera', 'North Pole Express', 'Calera', 'Every 2026 train was full when we checked, with a waitlist.')]),
]
TR_X = 'Our <a href="/blog/christmas-train-ride-alabama">Alabama Christmas train rides guide</a> lists every ride in the state, and <a href="/museums/train-museums-alabama">Alabama train museums</a> covers the year-round stops.'
BREAK_H = 'Things to do in Alabama with kids December 26 to 30, 2026'
BREAK_P = 'The week after Christmas is quieter, but the rinks and the biggest light shows stay open.'
BREAK = [('Saturday, December 26', [('gardens-aglow-dothan-al', 'the last night, 5 to 8 pm.'),
                                    ('christmas-lights-festival-montgomery-al', 'one of the last two nights, 5 to 9 pm (through December 27).')]),
         ('Every day of the week', [('holidays-on-the-plaza-tuscaloosa-al', 'the rink opens at 10 am most days through January 3.'),
                                    ('galaxy-of-lights-huntsville-al', 'by night through December 31.'),
                                    ('magic-christmas-in-lights-theodore-al', '5 to 9 pm through January 9, closed January 1.'),
                                    ('ballpark-lights-montgomery-al', 'nightly from 6 pm through January 3.')])]
CALM_P = 'Galaxy of Lights in Huntsville holds sensory hours at 4:30 pm on its walking nights, and the drive-through light shows let little ones stay in the car.'
CALM = [('Quieter lights', [('galaxy-of-lights-huntsville-al', 'sensory hours at 4:30 pm on walking nights.')]),
        ('From the car', [('christmas-nights-in-lights-mobile-al', 'a drive-through in Mobile through December 27.'),
                          ('lights-of-noel-drive-thru-light-show-birmingham-al', 'a drive-through in Birmingham through December 25.')])]
NEAR = [('/alabama-events/north-alabama/best-christmas-activities', 'North Alabama'), ('/alabama-events/birmingham/best-christmas-activities', 'Birmingham'),
        ('/alabama-events/montgomery/best-christmas-activities', 'Montgomery'), ('/alabama-events/mobile-gulf-coast/best-christmas-activities', 'Mobile and the Gulf Coast')]
HIST = dict(h='The story of Christmas in Alabama',
            lede='Some of Alabama&rsquo;s Christmas traditions are older than the parents taking their kids to them. Huntsville Ballet&rsquo;s Nutcracker is in its 56th year, and Galaxy of Lights and Bellingrath&rsquo;s Magic Christmas in Lights are both in their 31st season.',
            steps=[('56 years', 'The Nutcracker in Huntsville', 'Huntsville Ballet has staged The Nutcracker every December for 56 years, now with the Huntsville Symphony Orchestra playing.'),
                   ('31 seasons', 'Gardens in lights', 'Huntsville Botanical Garden&rsquo;s Galaxy of Lights and Bellingrath Gardens south of Mobile have both lit their gardens for Christmas for 31 seasons.'),
                   ('Five nights', 'Opelika&rsquo;s porches', 'Every December the historic homes of Opelika&rsquo;s Northside dress their porches for an old-fashioned Christmas, with one night set aside for walking.'),
                   ('2026', 'This year', 'Tuscaloosa skates on Government Plaza through January 3, and Glow Wild fills the Birmingham Zoo with handcrafted lanterns.')],
            today=[('Holidays on the Plaza', 'an ice rink and the Tinsel Trail in Tuscaloosa.'), ('Victorian Front Porch Christmas Tour', 'historic porches in Opelika, December 9 to 13.'),
                   ('Galaxy of Lights', '1.75 miles of lights in Huntsville.'), ('Glow Wild', 'lanterns at the Birmingham Zoo.'), ('Magic Christmas in Lights', 'Bellingrath Gardens through January 9.')],
            kid='In Tuscaloosa families skate outdoors on Government Plaza in December, with a trail of decorated Christmas trees right beside the rink.')
HIST_FAQ = [('When is Holidays on the Plaza open in Tuscaloosa?', 'Through January 3, 2027, with hours that change by day, closed December 14, 24 and 25. A skate pass with skates is $15 for the day ($12 on Tuesdays), and Santa visits from 3 to 7 pm on December 12, 19, 20 and 21.'),
            ('When is the Victorian Front Porch Christmas Tour in 2026?', 'December 9 to 13, 2026. Drive through Opelika&rsquo;s Northside Historic District from 5 to 9 pm any of those nights, or walk it on Saturday, December 12, from 6 to 9 pm. It runs rain or shine.'),
            ('When is Gardens Aglow in Dothan?', 'December 11, 12, 18, 19, 21, 22, 23 and 26, 2026, from 5 to 8 pm at Dothan Area Botanical Gardens. Advance tickets are $10 for adults, $6 for ages 4 to 15 and free for 3 and under.'),
            ('Is there a Christmas train in Alabama?', 'Yes. Christmas at the Station in Calera runs December 12 and 19, the Arctic Express in Silverhill runs through December 24, and the North Star Limited in Huntsville runs December 11 and 12. The North Pole Express in Calera is sold out for 2026.'),
            ('Which areas does this guide cover?', 'Tuscaloosa, Opelika, Auburn, Dothan and Enterprise, plus the biggest events in North Alabama, Birmingham, Montgomery and Mobile and the Gulf Coast. Each of those has its own full guide.'),
            ('Where can our family go to church on Christmas Eve in Alabama?', 'We list 2026 Christmas Eve services and Masses by city, with times and denominations side by side: <a href="/christmas-eve-services/birmingham-al">Birmingham</a>, <a href="/christmas-eve-services/huntsville-al">Huntsville</a>, <a href="/christmas-eve-services/montgomery-al">Montgomery</a> and <a href="/christmas-eve-services/mobile-al">Mobile</a>.')]
EXTRA_SQL = []
