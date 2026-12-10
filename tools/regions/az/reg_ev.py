from ev_az_all import pick
from reg_az_base import AZ, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('ev'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the East Valley is searched by town and by its parades. The Chandler town page
# had 965 impressions (17 clicks), Gilbert 309, Tempe 215, Maricopa 164, Apache Junction 105 and Queen Creek 86. By event:
# "tempe boat parade 2026" 332 impressions with no clicks (the boat parade's event page sits at 7.8 with 1 click), "tempe
# light parade" and "tempe christmas parade" about 165 together, "chandler tree lighting" 76 (past). Christmas at Schnepf
# Farms' own page ranks (1,411 impressions, 15 clicks at 9.2) and stays its own (guideSkip), as do World of Illumination
# (a Phoenix guide card) and the Mesa guide's events. "Chandler" leads the title; the guide leads with the Fantasy of
# Lights Boat Parade (December 12), the weekend page with Riparian After Dark in Gilbert.
R = dict(AZ, key='east-valley', lat=33.29, lng=-111.78, path=G.format('east-valley'), name='Chandler, Gilbert and the East Valley',
         short='Chandler', say='Chandler, Gilbert and the East Valley', **{'in': 'in Chandler, Gilbert and the East Valley'},
         h1='Christmas Events in Chandler, Gilbert and the East Valley for Kids, Families and Couples (2026)',
         seo_title='Chandler, Gilbert and Tempe Christmas Events 2026',
         seo_desc='Christmas events in Chandler, Gilbert, Tempe, Queen Creek and San Tan Valley: the Fantasy of Lights Boat Parade, Riparian After Dark and free Santa visits, each checked.',
         towns=['Chandler', 'Gilbert', 'Tempe', 'Queen Creek', 'San Tan Valley', 'Maricopa', 'Apache Junction'],
         picks=['fantasy-of-lights-boat-parade-tempe-az', 'riparian-after-dark-holiday-light-trail-gilbert-az', 'arizona-christmas-lights-at-valor-christian-center-gilbert-az',
                'christmas-at-schnepf-farms-queen-creek-az', 'christmas-in-the-desert-chandler-az', 'loop-of-lights-stv-san-tan-valley-az',
                'santa-paddle-at-tempe-town-lake-az', 'christmas-at-the-petersen-house-museum-tempe-az', 'santa-day-at-mother-natures-farm-gilbert-az',
                'santas-house-chandler-az', 'queen-creek-cowboy-christmas-and-trade-days-az', 'spirit-of-christmas-presented-by-christian-dance-company-chandler-az'],
         nb=nb('east-valley'),
         faq_events=['fantasy-of-lights-boat-parade-tempe-az', 'riparian-after-dark-holiday-light-trail-gilbert-az', 'arizona-christmas-lights-at-valor-christian-center-gilbert-az',
                     'loop-of-lights-stv-san-tan-valley-az', 'santas-house-chandler-az', 'sensory-santa-at-bierman-autism-centers-tempe-az'])

LEDE = ('The East Valley&rsquo;s big night is Saturday, December 12, on Tempe Town Lake. The Fantasy of Lights Boat Parade glides past Tempe Beach Park after dark, with a holiday market and Santa on the shore from 4 pm, and the same lake fills with costumed paddlers for the Santa Paddle that morning. '
        'In Gilbert, Riparian After Dark lights its trail nightly December 11 to 22, and Arizona Christmas Lights at Valor Christian Center adds a drone show December 18 to 23. Out in Queen Creek, Christmas at Schnepf Farms runs its evenings into December 27, and San Tan Valley&rsquo;s Loop of Lights is a free neighborhood walk every night of the month. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'An evening on the shore for the <a href="/christmas-events/fantasy-of-lights-boat-parade-tempe-az">Fantasy of Lights Boat Parade</a>, free, with Santa before the boats sail.'),
       ('With the grandparents and cousins', 'A free walk around the <a href="/christmas-events/loop-of-lights-stv-san-tan-valley-az">Loop of Lights</a> in San Tan Valley, where most of the street decorates.'),
       ('Just the two of us', '<a href="/christmas-events/spirit-of-christmas-presented-by-christian-dance-company-chandler-az">Spirit of Christmas</a> at the Chandler Center for the Arts on a Saturday night.')]
HOW_H = 'How we&rsquo;d plan an East Valley Christmas with this guide'
HOW = ['<strong><a href="#find">Use the town filter</a></strong>. Tempe sits on the lake by the 101 and the 202, Chandler and Gilbert are side by side to the south, and Queen Creek and San Tan Valley are farther out in the southeast.',
       '<strong>Open any card</strong> for its times, cost, ages, a map and our note. Free means the host says free; &ldquo;no price listed&rdquo; means the host did not say.',
       '<strong>Pick one lake day.</strong> The Santa Paddle in the morning and the boat parade at night are on the same water, so a December 12 in Tempe can be a whole day with a nap at home between.']
BIG_P = 'Twelve we would build an East Valley December around, from the lake in Tempe to the farms of Gilbert and Queen Creek. Dates come from each host; tap a card for prices and our note.'
FOUND_WHERE = 'in Chandler, Gilbert, Tempe, Queen Creek and San Tan Valley'
DAYS_H = 'Our perfect Christmas day in Chandler, Gilbert and Tempe, three ways'
DAYS_P = 'A farm and a boat parade with our kids, a Friday night in Gilbert with the whole family, and a Saturday in Chandler for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa on the farm, boats on the lake', lede='Saturday, December 12, Gilbert and Tempe.',
      stops=[('9 am', 'santa-day-at-mother-natures-farm-gilbert-az', 'Santa Day at Mother Nature&rsquo;s Farm', '$17 a person covers the hayride, the animals and Santa wandering the farm; bring your own camera.'),
             ('4 pm', 'fantasy-of-lights-boat-parade-tempe-az', 'Fantasy of Lights Boat Parade', 'Free at Tempe Beach Park; letters to Santa and photos before the boats sail.')],
      x=f'Rather stay in Chandler? <a href="#{cid("santas-house-chandler-az")}" data-card="">Santa&rsquo;s House</a> in A.J. Chandler Park has free photos that morning from 9 to 1.'),
 dict(k='family', who='With the whole family', ti='A Friday night in Gilbert', lede='Friday, December 11, Gilbert.',
      stops=[('5 pm', 'glitter-on-the-green-gilbert-az', 'Glitter on the Green', 'Free, 5 to 8 pm, with a Santa mailbox and an ornament table.'),
             ('After', 'riparian-after-dark-holiday-light-trail-gilbert-az', 'Riparian After Dark', 'The light trail&rsquo;s first night; the last time slot is 8:30 pm.')],
      x=f'Closer to home? The <a href="#{cid("live-drive-thru-nativity-at-barney-park-gilbert-az")}" data-card="">Live Drive Thru Nativity</a> at Barney Park is free Friday and Saturday, 6:30 to 8:30 pm.'),
 dict(k='couple', who='Just the two of us', ti='The lake in the morning, a show at night', lede='Saturday, December 12, Tempe and Chandler. We&rsquo;d book the sitter early.',
      stops=[('10 am', 'santa-paddle-at-tempe-town-lake-az', 'Santa Paddle', 'Free to watch from the shore as costumed paddlers cross Tempe Town Lake.'),
             ('7 pm', 'spirit-of-christmas-presented-by-christian-dance-company-chandler-az', 'Spirit of Christmas', 'More than 100 dancers and singers at the Chandler Center for the Arts; $46.')],
      x=f'Rather stay out late? <a href="#{cid("christmas-in-the-desert-chandler-az")}" data-card="">Christmas in the Desert</a> at Rawhide runs 6 to 11 pm the same night.'),
]
TR_H = 'Christmas train rides near Chandler and Gilbert'
TR_P = 'The closest Santa train is the Mesa Santa Express on Merry Main Street, free for three nights, and Scottsdale&rsquo;s railroad park runs its train through the lights every night. Both are on our Arizona train guide with their dates.'
TRAINS = trains('Santa trains near the East Valley', ['mesa', 'scottsdale', 'williams', 'clarkdale'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Chandler, Gilbert and Tempe with kids December 26 to 30, 2026'
BREAK_P = 'A few East Valley lights keep going after Christmas, and Schnepf Farms runs daily from December 21 to 27 except Christmas Day.'
BREAK = auto_break(E)
CALM_P = 'For a calmer visit, Bierman Autism Centers in Tempe holds a free sensory Santa on Saturday, December 19, and the libraries keep their holiday hours short.'
CALM = auto_calm(E)
NEAR = nb('east-valley')
HIST = dict(h='The story of Christmas in the East Valley',
            lede='The East Valley&rsquo;s Christmas is lakes, farms and neighborhoods: boats on Tempe Town Lake, hayrides in Queen Creek and whole streets lit in San Tan Valley.',
            steps=[('Tempe Town Lake', 'The Fantasy of Lights Boat Parade', 'Decorated boats glide past Tempe Beach Park after dark while families watch from the grass.'),
                   ('1892', 'The Petersen House', 'Tempe&rsquo;s historic Petersen House is dressed for Christmas to show its Danish heritage, free on six weekend days.'),
                   ('Queen Creek', 'Christmas at Schnepf Farms', 'Evenings on the farm with the Illumination Express, a hayride to the reindeer and bonfires for s&rsquo;mores.'),
                   ('2026', 'This year', 'Riparian After Dark lights its trail in Gilbert nightly from December 11 to 22.')],
            today=[('Fantasy of Lights Boat Parade', 'Saturday, December 12, 4 to 9 pm, Tempe Beach Park.'), ('Santa Paddle', 'Saturday, December 12, 10 am to noon.'),
                   ('Riparian After Dark', 'Nightly December 11 to 22, 5:30 to 9 pm.'), ('Arizona Christmas Lights', 'Through December 27, drone shows December 18 to 23.'),
                   ('Loop of Lights', 'Every night in December, San Tan Valley.')],
            kid='At the boat parade, count how many boats have Santa aboard, then look for the one with the most lights.')
HIST_FAQ = [('When is the Tempe Fantasy of Lights Boat Parade in 2026?', 'Saturday, December 12, 2026. The shore event at Tempe Beach Park runs 4 to 9 pm, with a holiday market and Santa photos before the boats sail after dark. It is free.'),
            ('When is Riparian After Dark in Gilbert?', 'Nightly from December 11 to 22, 2026, 5:30 to 9 pm. Tickets are sold by time slot; the last slot is 8:30 pm.'),
            ('Which towns does this guide cover?', 'Chandler, Gilbert, Tempe, Queen Creek, San Tan Valley, Maricopa, Sun Lakes and Apache Junction. Mesa, Phoenix and Scottsdale have their own guides.'),
            ('Is there a Christmas train near Chandler?', 'The Mesa Santa Express rides Merry Main Street free on December 11 to 13, and McCormick-Stillman Railroad Park in Scottsdale runs its holiday lights train nightly. Both are on our Arizona train guide.')]
EXTRA_SQL = []
