from ev_ct_all import pick
from reg_ct_base import CT, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('fc'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Fairfield town page had 998 impressions (39 clicks at 7.7), Stamford 496
# (19 clicks), Danbury 414, Bridgeport 286, Greenwich 76 and Norwalk 67. Most "fairfield" searches are for parades already over
# (and Fairfield, Ohio), so no parade word and no lead built on Fairfield. Event pages that rank keep their searches (guideSkip):
# the Holiday Wish Express (717 impressions, 9 clicks at 7.8), the Danbury Santa trains (291, 7 clicks at 5.9; its ride page 283,
# 18 clicks), the Christmas Express at FTC (268, 13 clicks at 5.3) and Heights and Lights (past). The title names Stamford, the
# biggest town people type; the guide leads with GLOW Wild at the Beardsley Zoo, the weekend page with the Greenwich Reindeer
# Festival (38 impressions at 13.8: nothing of ours wins it).
R = dict(CT, key='fairfield-county', lat=41.2, lng=-73.3, path=G.format('fairfield-county'), name='Stamford and Fairfield County',
         short='Stamford', say='Fairfield County', **{'in': 'in Stamford and Fairfield County'},
         h1='Christmas Events in Stamford and Fairfield County for Kids, Families and Couples (2026)',
         seo_title='Stamford and Fairfield County Christmas Events for Kids 2026',
         seo_desc='Christmas events in Stamford, Bridgeport, Norwalk, Greenwich, Fairfield and Danbury: GLOW Wild at the Beardsley Zoo, live reindeer, Santa trains and Nutcrackers.',
         towns=['Stamford', 'Greenwich', 'Norwalk', 'Fairfield', 'Bridgeport', 'Danbury', 'Newtown'],
         picks=['glow-wild-at-connecticuts-beardsley-zoo-bridgeport-ct', '18th-annual-greenwich-reindeer-festival-and-santas-workshop-ct', 'the-holiday-wish-express-stamford-ct',
                'a-christmas-carol-experience-at-burr-mansion-fairfield-ct', 'santa-trains-the-first-gift-express-danbury-ct', 'shark-diving-santa-in-norwalk-ct',
                'connecticut-ballet-presents-the-nutcracker-stamford-ct', 'holiday-market-at-mill-river-park-stamford-ct', 'the-christmas-express-fairfield-ct',
                'rudolph-4d-and-flurry-zone-snow-norwalk-ct', 'breakfast-with-santa-and-the-stews-costumed-characters-danbury-ct', 'world-ballet-company-the-nutcracker-with-a-live-orchestra-stamford-ct'],
         nb=nb('fairfield-county'),
         faq_events=['glow-wild-at-connecticuts-beardsley-zoo-bridgeport-ct', '18th-annual-greenwich-reindeer-festival-and-santas-workshop-ct', 'the-holiday-wish-express-stamford-ct',
                     'a-christmas-carol-experience-at-burr-mansion-fairfield-ct', 'shark-diving-santa-in-norwalk-ct', 'connecticut-ballet-presents-the-nutcracker-stamford-ct'])

LEDE = ('Fairfield County packs its Christmas into a short stretch of the Merritt and I-95, and most of it is easy to reach from the train. '
        'In Bridgeport, the Beardsley Zoo lights its paths for GLOW Wild Thursday to Sunday evenings through December 20; in Greenwich, live reindeer and Santa fill Sam Bridge Nursery every day but Sunday until Christmas Eve; and at Stamford Town Center the Holiday Wish Express runs an indoor walk to the North Pole. '
        'Norwalk&rsquo;s Maritime Aquarium sends Santa into the shark tank on December weekends, the Danbury Railway Museum loads its Santa trains, and Fairfield Center Stage walks small groups through A Christmas Carol room by room at Burr Mansion. '
        'We checked every listing on its organizer&rsquo;s own page, and anything already over is off this guide.')
WHO = [('With our kids', 'An evening at <a href="/christmas-events/glow-wild-at-connecticuts-beardsley-zoo-bridgeport-ct">GLOW Wild</a> at the Beardsley Zoo, then cocoa on the drive home.'),
       ('With the grandparents and cousins', 'A morning with the reindeer at the <a href="/christmas-events/18th-annual-greenwich-reindeer-festival-and-santas-workshop-ct">Greenwich Reindeer Festival</a>; it opens at 9 on Saturdays.'),
       ('Just the two of us', 'A walk through <a href="/christmas-events/a-christmas-carol-experience-at-burr-mansion-fairfield-ct">A Christmas Carol Experience</a> at Burr Mansion in Fairfield, a play that moves from room to room.')]
HOW_H = 'How we&rsquo;d plan Christmas in Fairfield County with this guide'
HOW = ['<strong><a href="#find">Pick a town first</a></strong>. Greenwich, Stamford and Norwalk sit within 20 minutes of each other on the shore; Bridgeport and Fairfield are the next stretch east, and Danbury is its own trip up Route 7.',
       '<strong>Buy the timed tickets early.</strong> GLOW Wild, the Holiday Wish Express and the Danbury Santa trains all sell by date and time, and the Santa trains take no walk-ins.',
       '<strong>Tap any card</strong> for its hours, price or the word free when the host says so, ages, a map and our note for parents.']
BIG_P = 'The twelve we would plan a Fairfield County December around, from Greenwich to Danbury. Each date is the one its host posted; open a card for prices and our tip.'
FOUND_WHERE = 'in Stamford, Greenwich, Norwalk, Fairfield, Bridgeport, Danbury and Newtown'
DAYS_H = 'Our perfect Christmas day in Fairfield County, three ways'
DAYS_P = 'December 12 and 13 is the fullest weekend here: breakfast with Santa and a zoo after dark with our kids, an aquarium Santa and a Nutcracker with everyone, and a Dickens evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Pancakes with Santa, a Grinch party, a zoo after dark', lede='Saturday, December 12, Danbury and Bridgeport.',
      stops=[('8:30 am', 'breakfast-with-santa-and-the-stews-costumed-characters-danbury-ct', 'Breakfast with Santa at Stew Leonard&rsquo;s', 'An hour of pancakes and photos with Santa and the store&rsquo;s costumed characters.'),
             ('1 pm', 'grinchmas-party-at-north-branch-library-bridgeport-ct', 'Grinchmas Party at North Branch Library', 'Green slime, green snacks and the cartoon, 1 to 3 pm.'),
             ('5:30 pm', 'glow-wild-at-connecticuts-beardsley-zoo-bridgeport-ct', 'GLOW Wild at the Beardsley Zoo', 'Timed tickets; $23 for ages 3 to 11 and free under 3.')],
      x=f'Rather ride a train? The <a href="#{cid("santa-trains-the-first-gift-express-danbury-ct")}" data-card="">Danbury Santa Trains</a> run that afternoon; book ahead, there are no walk-ins.'),
 dict(k='family', who='With the whole family', ti='Santa in the shark tank, a market, then the Nutcracker', lede='Sunday, December 13, Norwalk and Stamford.',
      stops=[('10:30 am', 'shark-diving-santa-in-norwalk-ct', 'Shark Diving Santa', 'Santa dives at the Maritime Aquarium; the 12:30 dive adds a shark talk.'),
             ('1 pm', 'holiday-market-at-mill-river-park-stamford-ct', 'Holiday Market at Mill River Park', 'Stalls from 11 to 5, and the carousel runs the same day.'),
             ('5 pm', 'connecticut-ballet-presents-the-nutcracker-stamford-ct', 'Connecticut Ballet&rsquo;s Nutcracker', 'At the Palace Theatre, with a meet and greet after the show.')],
      x=f'Want something sillier? <a href="#{cid("the-christmas-express-fairfield-ct")}" data-card="">The Christmas Express</a> plays The Warehouse at FTC at 2:30 pm, written for preschool and elementary ages.'),
 dict(k='couple', who='Just the two of us', ti='Dickens two ways', lede='Saturday, December 12, Fairfield. We&rsquo;d book the sitter early.',
      stops=[('2 pm', 'a-christmas-carol-experience-at-burr-mansion-fairfield-ct', 'A Christmas Carol Experience', 'Fairfield Center Stage moves the story through Burr Mansion, room by room; $35 for adults.'),
             ('7 pm', 'a-christmas-carol-benefit-reading-by-shakespeare-on-the-sound-fairfield-ct', 'A Christmas Carol reading at Pequot Library', 'Shakespeare on the Sound&rsquo;s benefit reading, then a reception.')],
      x=f'Closer to Stamford? The <a href="#{cid("the-holiday-wish-express-stamford-ct")}" data-card="">Holiday Wish Express</a> sells timed tickets into the evening.'),
]
TR_H = 'Christmas train rides near Stamford and Bridgeport'
TR_P = 'The Danbury Railway Museum runs the closest Santa train, and the Shore Line Trolley Museum in East Haven is about 45 minutes up I-95 from Bridgeport. The Essex Steam Train&rsquo;s North Pole Express is about an hour from Fairfield.'
TRAINS = trains('Santa trains within an hour', ['danbury', 'trolley', 'essex', 'thomaston'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Fairfield County with kids December 26 to 30, 2026'
BREAK_P = 'Shark Diving Santa dives one last weekend on December 26 and 27, Rudolph 4D plays the Maritime Aquarium into January, and World Ballet Company&rsquo;s Nutcracker comes to the Palace Theatre on December 28.'
BREAK = auto_break(E)
CALM_P = 'For a calmer visit, Danbury Fair runs Sensory Santa sessions (ask the mall), and the Bridgeport library hours are small and short.'
CALM = auto_calm(E) or [('Small and short', [('santa-stops-by-newfield-library-bridgeport-ct', 'a library visit with Santa, 90 minutes.')])]
NEAR = nb('fairfield-county')
HIST = dict(h='The story of Christmas in Fairfield County',
            lede='Fairfield County&rsquo;s December runs on its old main streets, its shore and a few long-running family traditions.',
            steps=[('Greenwich', 'The Reindeer Festival', 'Sam Bridge Nursery has hosted live reindeer and Santa every December for 18 years.'),
                   ('Fairfield', 'Burr Mansion', 'Fairfield Center Stage stages its walk-through A Christmas Carol at Burr Mansion for the ninth year.'),
                   ('Danbury', 'The First Gift Express', 'The Danbury Railway Museum&rsquo;s Santa trains leave from its restored 1903 station.'),
                   ('2026', 'This year', 'GLOW Wild lights the Beardsley Zoo Thursday to Sunday through December 20.')],
            today=[('GLOW Wild', 'Bridgeport, Thursday to Sunday to December 20.'), ('Greenwich Reindeer Festival', 'Greenwich, to December 24, closed Sundays.'),
                   ('The Holiday Wish Express', 'Stamford, to December 24.'), ('Shark Diving Santa', 'Norwalk, weekends to December 27.'),
                   ('A Christmas Carol Experience', 'Fairfield, to December 20.')],
            kid='At the Greenwich Reindeer Festival, a baby reindeer is waiting for a name, and Santa announces the winning one on Christmas Eve.')
HIST_FAQ = [('When is GLOW Wild at the Beardsley Zoo in 2026?', 'Thursday to Sunday evenings through December 20, 2026, 5:30 to 9:30 pm, with timed tickets: $25 for ages 12 to 64, $23 for ages 3 to 11, $15 for 65 and up, and free under 3.'),
            ('When is the Greenwich Reindeer Festival?', 'November 27 to December 24, 2026, at Sam Bridge Nursery and Greenhouses, 437 North Street: Monday to Friday noon to 6 pm, Saturday 9 am to 6 pm, closed Sundays, and Christmas Eve 9 am to 3 pm. The reindeer leave on December 23.'),
            ('Which towns does this guide cover?', 'Stamford, Greenwich, Norwalk, Darien, Westport, Fairfield, Bridgeport, Shelton, Danbury and Newtown. New Haven and Hartford have guides of their own.'),
            ('Is there a Christmas train near Stamford?', 'The Danbury Railway Museum runs its Santa Trains on December weekends and December 21, by reservation only. The Shore Line Trolley Museum in East Haven and the Essex Steam Train are farther east; our Connecticut train guide has every ride.')]
EXTRA_SQL = []
