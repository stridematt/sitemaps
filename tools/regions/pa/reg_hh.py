from ev_pa_all import pick2
from reg_pa_base import PA2, G, STATE_G, cid_for, EVE, TRAIN_LINKS, TR_X, trains, RIDES2, auto_break, auto_calm
E = pick2('hh'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Harrisburg town page has 1,054 impressions and 43 clicks at 7.8, York 525
# (25 clicks), Mechanicsburg 430 (27), Shippensburg 162. Searches by name are mostly over (the Harrisburg Holiday Parade 299
# at 11, Carlisle's parade); the ones still to come are the CPYB Nutcracker at Whitaker Center (about 90 over its variants,
# position 4 to 9, no clicks), Christmas at Fort Hunter (about 50) and Hershey Gardens (39 at 4.4). Candylane's own page is
# on the Lancaster guide and gets few clicks, so the guide leads with Candylane and the weekend page with the free Fort Hunter
# Festival of Trees. The title uses "Harrisburg", the name people type. Parades are over (guideSkip).
R = dict(PA2, key='harrisburg-hershey', lat=40.22, lng=-76.75, path=G.format('harrisburg-hershey'), name='Harrisburg, Hershey and York',
         short='Harrisburg', say='Harrisburg, Hershey and York', **{'in': 'in Harrisburg, Hershey and York'},
         h1='Christmas Events in Harrisburg, Hershey and York for Kids, Families and Couples (2026)',
         seo_title='Harrisburg Christmas Events 2026: Hershey, York and Mechanicsburg',
         seo_desc='Christmas in Harrisburg, Hershey and York: Hersheypark Christmas Candylane, the Hershey Gardens trees, free weekends at Fort Hunter and the CPYB Nutcracker.',
         towns=['Harrisburg', 'Hershey', 'Mechanicsburg', 'Camp Hill', 'York', 'Hanover', 'Elizabethville'],
         picks=['hersheypark-christmas-candylane-pa', 'the-christmas-tree-showcase-at-hershey-gardens-pa', 'christmas-at-fort-hunter-mansion-harrisburg-pa',
                'festival-of-trees-at-fort-hunter-harrisburg-pa', 'toy-train-exhibit-at-fort-hunter-harrisburg-pa', 'kids-only-holiday-shop-at-fort-hunter-harrisburg-pa',
                'george-balanchines-the-nutcracker-central-pennsylvania-youth-harrisburg-pa', 'george-balanchines-the-nutcracker-central-pennsylvania-youth-ballet-pa',
                'breakfast-with-santa-at-whitaker-center-harrisburg-pa', 'calling-all-kids-crafty-christmas-creations-hershey-pa',
                'brass-triumphant-holiday-concert-harrisburg-pa', 'fun-in-it-storytelling-the-polar-express-york-pa'],
         nb=[(G.format('lancaster'), 'Lancaster'), (G.format('philadelphia-suburbs'), 'Philadelphia Suburbs'), (G.format('lehigh-valley'), 'Allentown and the Lehigh Valley'),
             (G.format('philadelphia'), 'Philadelphia'), (STATE_G, 'Pennsylvania')],
         faq_events=['hersheypark-christmas-candylane-pa', 'the-christmas-tree-showcase-at-hershey-gardens-pa', 'christmas-at-fort-hunter-mansion-harrisburg-pa',
                     'festival-of-trees-at-fort-hunter-harrisburg-pa', 'george-balanchines-the-nutcracker-central-pennsylvania-youth-harrisburg-pa',
                     'breakfast-with-santa-at-whitaker-center-harrisburg-pa'])

LEDE = ('Christmas around Harrisburg splits between two towns a short drive apart. In Hershey the park turns into Christmas Candylane through January 3 and the '
        'Hershey Gardens conservatory fills with designer trees, while up the Susquehanna in Harrisburg, Fort Hunter opens its mansion for 45 minute holiday tours '
        'and runs free weekend afternoons of decorated trees, model trains and a shop where kids buy the gifts. The Central Pennsylvania Youth Ballet dances '
        'Balanchine&rsquo;s Nutcracker in both towns, and the libraries in Mechanicsburg and York fill the weekdays with story times. '
        'We read every listing on its host&rsquo;s page on December 10.')
WHO = [('With our kids', 'A Saturday afternoon at Fort Hunter: the free <a href="/christmas-events/toy-train-exhibit-at-fort-hunter-harrisburg-pa">toy train exhibit</a> and the Kids Only Holiday Shop in the same park.'),
       ('With the grandparents and cousins', 'A morning in the <a href="/christmas-events/the-christmas-tree-showcase-at-hershey-gardens-pa">Hershey Gardens Christmas Tree Showcase</a>, then Candylane after lunch.'),
       ('Just the two of us', 'A Sunday noon tour of <a href="/christmas-events/christmas-at-fort-hunter-mansion-harrisburg-pa">Christmas at Fort Hunter Mansion</a>, then the 2 pm Nutcracker at Whitaker Center.')]
HOW_H = 'How we&rsquo;d plan a Harrisburg and Hershey Christmas with this guide'
HOW = ['<strong>Split it by town.</strong> Hershey has the park and the gardens; Harrisburg has Fort Hunter on North Front Street and Whitaker Center downtown; York and Mechanicsburg are mostly library mornings.',
       '<strong>Fort Hunter is a weekend place.</strong> The trees, the model trains and the kids&rsquo; shop are open Saturdays and Sundays 12:30 to 4:30 through December 20; the mansion tours run Tuesday to Sunday.',
       '<strong>Open a card</strong> for the times, the price (or the word free when the host says so), the ages and our note, and check Hersheypark&rsquo;s calendar for Candylane&rsquo;s open days.']
BIG_P = 'Twelve we would plan a December around, from Candylane&rsquo;s lights to a free brass concert in a barn. Every date was read on the host&rsquo;s own page; open a card for the details.'
FOUND_WHERE = 'in Harrisburg, Hershey, Mechanicsburg, Camp Hill, York, Hanover and Elizabethville'
DAYS_H = 'Our perfect Christmas day around Harrisburg, three ways'
DAYS_P = 'A Saturday in Harrisburg with our kids, a Hershey day with the whole family, and a Sunday for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Breakfast with Santa, then Fort Hunter', lede='Saturday, December 12, Harrisburg.',
      stops=[('8:30 am', 'breakfast-with-santa-at-whitaker-center-harrisburg-pa', 'Breakfast with Santa at Whitaker Center', 'Buffet, Santa and Mrs. Claus, cookie decorating; buy tickets ahead.'),
             ('12:30 pm', 'toy-train-exhibit-at-fort-hunter-harrisburg-pa', 'Toy Train Exhibit at Fort Hunter', 'Free, in the Centennial Barn.'),
             ('2 pm', 'kids-only-holiday-shop-at-fort-hunter-harrisburg-pa', 'Kids Only Holiday Shop', 'Free entry; every gift under $15, wrapped by the elves.')],
      x=f'Over the river? <a href="#{cid("mrs-claus-returns-again-mechanicsburg-pa")}" data-card="">Mrs. Claus</a> reads stories at the Mechanicsburg Passenger Station from noon to 3 the same day.'),
 dict(k='family', who='With the whole family', ti='Gardens in the morning, Candylane after', lede='Saturday, December 19, Hershey.',
      stops=[('9:30 am', 'calling-all-kids-crafty-christmas-creations-hershey-pa', 'Crafty Christmas Creations at Hershey Gardens', 'Drop-in crafts until 1 pm, included with garden admission.'),
             ('11 am', 'the-christmas-tree-showcase-at-hershey-gardens-pa', 'The Christmas Tree Showcase', 'In the conservatory; the Comet coaster car is there for photos.'),
             ('Afternoon', 'hersheypark-christmas-candylane-pa', 'Hersheypark Christmas Candylane', 'Check the park calendar for the hours that day.')],
      x=f'Rather a show? The <a href="#{cid("george-balanchines-the-nutcracker-central-pennsylvania-youth-ballet-pa")}" data-card="">Nutcracker at Hershey Theatre</a> plays at 1 and 5 pm that day.'),
 dict(k='couple', who='Just the two of us', ti='A mansion tour and the ballet', lede='Sunday, December 13, Harrisburg. We&rsquo;d book the sitter early.',
      stops=[('Noon', 'christmas-at-fort-hunter-mansion-harrisburg-pa', 'Christmas at Fort Hunter Mansion', 'A 45 minute guided tour; reservations suggested.'),
             ('2 pm', 'george-balanchines-the-nutcracker-central-pennsylvania-youth-harrisburg-pa', 'The Nutcracker at Whitaker Center', 'The Central Pennsylvania Youth Ballet&rsquo;s last Harrisburg show this year.')],
      x=f'Next weekend instead? The free <a href="#{cid("brass-triumphant-holiday-concert-harrisburg-pa")}" data-card="">Brass Triumphant concert</a> plays Fort Hunter&rsquo;s barn on December 20 at 2.'),
]
TR_H = 'Christmas train rides near Harrisburg, Hershey and York'
TR_P = 'Santa trains run all around this guide: from Middletown on the Middletown and Hummelstown, at Williams Grove near Mechanicsburg, and south of York at Stewartstown, New Freedom and Muddy Creek Forks.'
TRAINS = trains('Santa trains near Harrisburg and York', [RIDES2['hummelstown'], RIDES2['williamsgrove'], RIDES2['stewartstown'], RIDES2['newfreedom'], RIDES2['muddycreek'], RIDES2['gettysburg']],
                'Each ride&rsquo;s page has its dates, fares and seats.')
BREAK_H = 'Things to do around Harrisburg with kids December 26 to 30, 2026'
BREAK_P = 'Candylane and the Hershey Gardens trees run to January 3, and Hershey Gardens has its craft morning on December 26.'
BREAK = auto_break(E)
CALM_P = 'For a quieter hour, the York County and Cumberland County libraries run short story times and crafts through December 22.'
CALM = auto_calm(E)
NEAR = R['nb']
HIST = dict(h='The story of Christmas around Harrisburg and Hershey',
            lede='A chocolate town&rsquo;s park, an old mansion on the Susquehanna and a ballet school carry the season here.',
            steps=[('Hershey', 'Christmas Candylane', 'Hersheypark opens for the winter as Christmas Candylane, with lights, select rides and Santa, from November 13 to January 3.'),
                   ('The conservatory', 'The Christmas Tree Showcase', 'Hershey Gardens fills the Milton and Catherine Hershey Conservatory with trees decorated by local designers.'),
                   ('Fort Hunter', 'A mansion at Christmas', 'Dauphin County opens Fort Hunter Mansion for holiday tours in December and fills the park&rsquo;s barns with trees and model trains on weekends.'),
                   ('2026', 'This year', 'The Central Pennsylvania Youth Ballet dances George Balanchine&rsquo;s The Nutcracker at Whitaker Center on December 12 and 13 and at Hershey Theatre on December 19 and 20.')],
            today=[('Christmas Candylane', 'Hersheypark, on park calendar days to January 3.'), ('The Christmas Tree Showcase', 'Hershey Gardens, daily to January 3.'),
                   ('Christmas at Fort Hunter Mansion', 'Harrisburg, Tuesday to Sunday to December 23.'), ('Festival of Trees at Fort Hunter', 'free, weekends to December 20.'),
                   ('Toy Train Exhibit at Fort Hunter', 'free, weekends to December 20.')],
            kid='At the Hershey Gardens conservatory, look for the old Hersheypark Comet coaster car among the Christmas trees.')
HIST_FAQ = [('When is Hersheypark Christmas Candylane in 2026?', 'From November 13, 2026 to January 3, 2027, on the days the park&rsquo;s calendar shows. Park admission is required; check the calendar for hours before you go.'),
            ('Is Fort Hunter free at Christmas?', 'The Festival of Trees, the Toy Train Exhibit and the Kids Only Holiday Shop are free, Saturdays and Sundays 12:30 to 4:30 pm through December 20. Mansion tours are $8 for adults and $5 for students and children.'),
            ('Which towns does this guide cover?', 'Harrisburg, Hershey, Mechanicsburg, Camp Hill, Enola, New Cumberland, Shippensburg, York, Hanover and Elizabethville. Lancaster has its own guide.'),
            ('When is the CPYB Nutcracker?', 'At Whitaker Center in Harrisburg on Saturday, December 12 at 1 and 5 pm and Sunday, December 13 at 2 pm, and at Hershey Theatre on Saturday, December 19 at 1 and 5 pm and Sunday, December 20 at 2 pm.')]
EXTRA_SQL = []
