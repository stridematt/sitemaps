from ev_ca_all import pick
from reg_ca_base import CA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('tv'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): "magic of lights concord" and the Concord Pavilion lights queries
# (~3,000 impressions together, position 9 to 11) go to the Wonder of Lights event page, so the guide's title and
# description leave it out (guideSkip). The Walnut Creek tree lighting and the Concord and Danville parades are over.
R = dict(CA, key='tri-valley', lat=37.85, lng=-121.98, path=G.format('tri-valley'), name='Walnut Creek, Concord and the Tri-Valley',
         short='Walnut Creek', say='Walnut Creek, Concord and the Tri-Valley', **{'in': 'in Walnut Creek, Concord and the Tri-Valley'},
         h1='Christmas Events in Walnut Creek, Concord and the Tri-Valley for Kids, Families and Couples (2026)',
         seo_title='Walnut Creek Christmas Events 2026: Tri-Valley Kids Activities',
         seo_desc='Christmas events in Walnut Creek, Livermore, Danville and San Ramon: Garden of D&rsquo;Lights, two ice rinks, A Christmas Carol and Santa at Blackhawk, each checked.',
         towns=['Walnut Creek', 'Concord', 'Lafayette', 'Moraga', 'Danville', 'San Ramon', 'Dublin', 'Pleasanton', 'Livermore', 'Pittsburg', 'Antioch'],
         picks=['garden-of-dlights-at-the-ruth-bancroft-garden-walnut-creek-ca', 'walnut-creek-on-ice-in-civic-park-ca', 'kristi-yamaguchi-holiday-ice-rink-at-city-center-bishop-ranch-san-ramon-ca',
                'a-christmas-carol-at-center-rep-walnut-creek-ca', 'magic-of-lights-concord-ca', 'santa-meet-and-greet-at-blackhawk-museum-danville-ca',
                'holidays-in-the-valley-at-the-museum-of-the-san-ramon-valley-danville-ca', 'santas-jolly-landing-at-buchanan-field-airport-concord-ca',
                'ravenswood-victorian-yuletide-livermore-ca', 'valley-dance-theatre-the-nutcracker-at-the-bankhead-theater-livermore-ca'],
         nb=nb('tri-valley'),
         faq_events=['garden-of-dlights-at-the-ruth-bancroft-garden-walnut-creek-ca', 'walnut-creek-on-ice-in-civic-park-ca', 'kristi-yamaguchi-holiday-ice-rink-at-city-center-bishop-ranch-san-ramon-ca',
                     'santas-jolly-landing-at-buchanan-field-airport-concord-ca', 'santa-meet-and-greet-at-blackhawk-museum-danville-ca', 'hope-with-lights-christmas-light-show-in-antioch-ca'])

LEDE = ('East of the hills, Christmas is two ice rinks and a lot of lights. Walnut Creek on Ice fills Civic Park through January 18, and the Kristi Yamaguchi rink at City Center Bishop Ranch in San Ramon runs into January. '
        'The Ruth Bancroft Garden lights up for Garden of D&rsquo;Lights on select evenings, Center REP stages A Christmas Carol through December 23, '
        'and Santa lands by helicopter at Buchanan Field in Concord on Saturday, December 12, weather permitting. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A skate at <a href="/christmas-events/walnut-creek-on-ice-in-civic-park-ca">Walnut Creek on Ice</a>, then the lights at the Ruth Bancroft Garden.'),
       ('With the grandparents and cousins', '<a href="/christmas-events/santa-meet-and-greet-at-blackhawk-museum-danville-ca">Santa at the Blackhawk Museum</a> in Danville, Saturday, December 19, 11 am to 2 pm.'),
       ('Just the two of us', 'An evening at <a href="/christmas-events/a-christmas-carol-at-center-rep-walnut-creek-ca">A Christmas Carol at Center REP</a>, through December 23.')]
HOW_H = 'How we&rsquo;d plan a Walnut Creek and Tri-Valley Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Pick a town: Walnut Creek and Concord, Lafayette and Moraga, Danville and San Ramon, Dublin, Pleasanton and Livermore, or Pittsburg and Antioch.',
       '<strong>Open an event</strong>. Tap an event for its times, prices, ages and map, plus our note for parents and a calendar button.',
       '<strong>Make Saturday, December 12 a Santa day.</strong> Santa lands at Buchanan Field at 10 am, and Livermore has donuts with Santa that morning.']
BIG_P = 'The ten we would build a December east of the hills around, from Walnut Creek to Livermore. Each date matches the organizer&rsquo;s site; tap a card for prices and our note.'
FOUND_WHERE = 'in Walnut Creek, Concord, Lafayette, Moraga, Alamo, Danville, San Ramon, Dublin, Pleasanton, Livermore, Pittsburg and Antioch'
DAYS_H = 'Our perfect Christmas day in Walnut Creek and the Tri-Valley, three ways'
DAYS_P = 'Two weekend days and a weeknight: Santa and a rink with our kids, a museum day with the whole family, and the theater for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa from the sky, then the ice', lede='Saturday, December 12, Concord and Walnut Creek.',
      stops=[('10 am', 'santas-jolly-landing-at-buchanan-field-airport-concord-ca', 'Santa&rsquo;s Jolly Landing at Buchanan Field', 'Free, 10 am to noon; the helicopter is weather permitting.'),
             ('Afternoon', 'walnut-creek-on-ice-in-civic-park-ca', 'Walnut Creek on Ice', '90 minute sessions; skating $20.')],
      x=f'In Livermore instead? <a href="#{cid("donuts-with-santa-saturday-morning-sessions-livermore-ca")}" data-card="">Donuts with Santa</a> starts at 8:30 am.'),
 dict(k='family', who='With the whole family', ti='Cars, Santa and a valley museum', lede='Saturday, December 19, Danville.',
      stops=[('11 am', 'santa-meet-and-greet-at-blackhawk-museum-danville-ca', 'Santa at the Blackhawk Museum', '11 am to 2 pm; museum admission, adults $20.'),
             ('Afternoon', 'holidays-in-the-valley-at-the-museum-of-the-san-ramon-valley-danville-ca', 'Holidays in the Valley', 'At the Museum of the San Ramon Valley; adults $5.')],
      x=f'Rather skate? The <a href="#{cid("kristi-yamaguchi-holiday-ice-rink-at-city-center-bishop-ranch-san-ramon-ca")}" data-card="">Kristi Yamaguchi rink</a> in San Ramon is open 11 am to 10:30 pm.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas Carol and garden lights', lede='An evening in Walnut Creek. We&rsquo;d book the sitter early.',
      stops=[('5:30 pm', 'garden-of-dlights-at-the-ruth-bancroft-garden-walnut-creek-ca', 'Garden of D&rsquo;Lights', 'Select evenings; adults $29 to $35.'),
             ('Evening', 'a-christmas-carol-at-center-rep-walnut-creek-ca', 'A Christmas Carol at Center REP', '$42 to $80.')],
      x=f'Rather music? <a href="#{cid("mads-tollings-cool-yule-at-firehouse-arts-center-pleasanton-ca")}" data-card="">Mads Tolling&rsquo;s Cool Yule</a> plays Pleasanton on December 11.'),
]
TR_H = 'Christmas train rides near Walnut Creek and the Tri-Valley'
TR_P = 'The nearest rides: the Train of Lights in Niles Canyon by Fremont, and The Polar Express in Sacramento. Each ride page has its dates and prices.'
TRAINS = trains([TRAIN_ROWS['niles'], TRAIN_ROWS['sac'], TRAIN_ROWS['napa']], 'Niles Canyon, Sacramento and the Napa Valley Wine Train.', ti='Santa trains around the Bay Area')
BREAK_H = 'Things to do in Walnut Creek and the Tri-Valley with kids December 26 to 30, 2026'
BREAK_P = 'Both ice rinks, the Concord lights and Holidays in the Valley run past Christmas, and Livermore has a Noon Year&rsquo;s Eve party on December 31.'
BREAK = auto_break(E)
CALM_P = 'Livermore has a Sensory Santa on December 11, and Walnut Creek&rsquo;s Santa&rsquo;s Quiet Corner on December 19 is a low-sensory visit.'
CALM = auto_calm(E) or [('Sensory friendly', [('sensory-santa-livermore-ca', 'a calmer Santa visit.')])]
NEAR = nb('tri-valley')
HIST = dict(h='The story of Christmas in Walnut Creek and the Tri-Valley',
            lede='East of the Berkeley hills the towns are suburban and spread out, so Christmas here is rinks, lit gardens and Santa at the museums.',
            steps=[('Walnut Creek', 'Ice in Civic Park', 'Walnut Creek on Ice fills Civic Park from November into January.'),
                   ('San Ramon', 'A champion&rsquo;s rink', 'The holiday rink at City Center Bishop Ranch carries Kristi Yamaguchi&rsquo;s name.'),
                   ('Danville', 'Cars and Santa', 'The Blackhawk Museum hosts Santa on two December Saturdays.'),
                   ('2026', 'This year', 'Santa lands by helicopter at Buchanan Field in Concord on December 12, weather permitting.')],
            today=[('Walnut Creek on Ice', 'through January 18.'), ('Garden of D&rsquo;Lights', 'select evenings.'),
                   ('A Christmas Carol, Center REP', 'through December 23.'), ('Santa&rsquo;s Jolly Landing', 'free, December 12.'), ('Ravenswood Victorian Yuletide', 'free, December 13.')],
            kid='Antioch&rsquo;s Hope With Lights show is free and runs nightly into January.')
HIST_FAQ = [('When is Walnut Creek on Ice open in 2026?', 'From November 20, 2026, to January 18, 2027, in 90 minute sessions; the hours change by day and school holidays. Skating is $20.'),
            ('Where can we see Santa in the Tri-Valley?', 'Broadway Plaza in Walnut Creek through December 24, the Blackhawk Museum in Danville on December 19, Buchanan Field in Concord on December 12 and Donuts with Santa in Livermore.'),
            ('Which towns does this guide cover?', 'Walnut Creek, Concord, Pleasant Hill, Lafayette, Moraga, Martinez, Alamo, Danville, San Ramon, Dublin, Pleasanton, Livermore, Pittsburg, Antioch, Oakley and Brentwood. Oakland and Berkeley have their own guide.'),
            ('What is free at Christmas in the Tri-Valley?', 'Santa&rsquo;s Jolly Landing in Concord, the Ravenswood Victorian Yuletide in Livermore, Holiday on the Farm in San Ramon and Hope With Lights in Antioch are free.')]
EXTRA_SQL = []
