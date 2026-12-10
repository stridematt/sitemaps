from ev_oh_all import pick
from reg_oh_base import OH, G, COLUMBUS, CINCINNATI, DAYTON, TOLEDO, STATE, cid_for, EVE, TR_X, trains, auto_break, auto_calm, TP
# Dayton and the Miami Valley (Ohio pass 2, Dec 10 2026; docs/ohio-regions.md): Dayton, Kettering, Centerville, Beavercreek,
# Fairborn, Vandalia, Huber Heights, Englewood, Sidney and Piqua, plus Clifton (Clifton Mill). Matt approved it as a region on
# Dec 10 although its library hours keep it near the 15-event floor; three flagship events it was missing are new event pages.
E = pick('dayton')
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Dayton town page had 618 impressions (18 clicks at 8.0) and its weekend page
# 565 (5 at 10.5); both now point here. By query the area is Woodland Lights (751 impressions, 1 click at 8.7; its event page 980
# at 8.2 with 3 clicks, so no page of ours wins it at 8 or better), the Centerville parade and holiday walk (over), the Kettering
# and Fairborn tree lightings (over) and "carillon park train" (the Carillon Park Railroad museum page, 737 impressions at 9.7,
# a different intent). The guide leads with A Carillon Christmas, the weekend page with Clifton Mill's lights; parades and tree
# lightings stay out of the description (all over). "Englewood holiday express" is Florida's.
R = dict(OH, key='dayton-area', lat=39.76, lng=-84.15, path=DAYTON, name='Dayton and the Miami Valley',
         short='Dayton', say='Dayton and the Miami Valley', **{'in': 'in Dayton and the Miami Valley'},
         h1='Christmas Events in Dayton and the Miami Valley for Kids, Families and Couples (2026)',
         seo_title='Dayton Christmas Events 2026: Carillon, Clifton Mill, Kettering',
         seo_desc='Christmas in Dayton for kids: A Carillon Christmas to December 30, Clifton Mill&rsquo;s lights, Woodland Lights, Santa Saturdays downtown and free library days.',
         towns=['Dayton', 'Kettering', 'Centerville', 'Beavercreek', 'Fairborn', 'Huber Heights', 'Englewood', 'Sidney', 'Clifton'],
         picks=['a-carillon-christmas-dayton-oh', 'legendary-lights-of-historic-clifton-mill-clifton-oh', 'woodland-lights-at-countryside-park-dayton-oh',
                'dayton-holiday-festival-santa-saturdays-dayton-oh', 'a-christmas-carol-at-the-historic-sidney-theatre-oh', 'candy-cane-hunts-kettering-oh',
                'santa-palooza-kettering-oh', 'winter-welcome-at-wartinger-park-beavercreek-oh', 'luminary-walk-centerville-oh',
                'free-holiday-film-the-grinch-sidney-oh', 'gingerbread-house-designers-englewood-oh', 'book-boogie-holiday-edition-huber-heights-oh'],
         nb=[(STATE, 'Ohio'), (CINCINNATI, 'Cincinnati'), (COLUMBUS, 'Columbus'), (TOLEDO, 'Toledo and Northwest Ohio')],
         faq_events=['a-carillon-christmas-dayton-oh', 'legendary-lights-of-historic-clifton-mill-clifton-oh', 'woodland-lights-at-countryside-park-dayton-oh',
                     'dayton-holiday-festival-santa-saturdays-dayton-oh', 'candy-cane-hunts-kettering-oh', 'a-christmas-carol-at-the-historic-sidney-theatre-oh'],
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in Dayton and the Miami Valley is below; '
                     '<a href="' + CINCINNATI + '">Cincinnati</a> is an hour south, and the rest of the state is in our <a href="' + STATE + '">Ohio Christmas events guide</a>.</p>'))

LEDE = ('Dayton keeps a Christmas that grew out of its own history. Carillon Historical Park lights its 65 acres every evening to December 30, with Santa in front of a case of toys made in Dayton and a replica 1851 train running after dark. '
        'Thirty miles east, Historic Clifton Mill turns on more than 5 million lights over the gorge, and Washington Township&rsquo;s Woodland Lights walk is in its 35th year. '
        'Downtown, the Dayton Holiday Festival that Virginia Kettering started in 1972 still has free Santa photos on Saturdays and the old Rike&rsquo;s windows. '
        'The rest is small and local: library crafts, a candy cane hunt in Kettering, A Christmas Carol in Sidney. We checked each one on its host&rsquo;s own page.')
WHO = [('With our kids', 'A Saturday morning with Santa at the <a href="/christmas-events/dayton-holiday-festival-santa-saturdays-dayton-oh">Dayton Arcade</a>, then <a href="/christmas-events/a-carillon-christmas-dayton-oh">A Carillon Christmas</a> after dark.'),
       ('With the grandparents and cousins', 'The free <a href="/christmas-events/woodland-lights-at-countryside-park-dayton-oh">Woodland Lights</a> walk at Countryside Park, with a Santa time booked ahead.'),
       ('Just the two of us', 'A weeknight at the <a href="/christmas-events/legendary-lights-of-historic-clifton-mill-clifton-oh">Legendary Lights of Historic Clifton Mill</a>, when the mill says the crowds are thinnest.')]
HOW_H = 'How we&rsquo;d plan a Dayton Christmas with this guide'
HOW = ['<strong><a href="#find">Start with the town filter</a></strong>. Kettering, Centerville and Washington Township sit just south of downtown, Beavercreek and Fairborn east, Huber Heights and Englewood north, and Sidney is about 40 minutes up I-75.',
       '<strong>Book the ticketed nights first.</strong> Carillon Park charges admission at the gate, Clifton Mill takes $15 a person, and the Kettering candy cane hunt and Santa Palooza need registration for everyone, adults too.',
       '<strong>Fill the gaps with the libraries.</strong> Dayton Metro Library&rsquo;s branches and the libraries in Beavercreek and Fairborn run short free crafts and storytimes all week; a few cap sign-ups at about 10 to 15 spots.']
BIG_P = 'Twelve we would build a Miami Valley December around, from the Carillon to Clifton Mill. Every date is the host&rsquo;s own; open a card for prices, ages and our note.'
FOUND_WHERE = 'in Dayton, Kettering, Centerville, Beavercreek, Fairborn, Huber Heights, Englewood, Sidney and Clifton'
DAYS_H = 'Our Christmas days around Dayton, three ways'
DAYS_P = 'Downtown and the Carillon with our kids, Kettering and Woodland Lights with the whole family, and a quiet weeknight at Clifton Mill for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa downtown, then the Carillon lights', lede='Saturday, December 12, downtown Dayton.',
      stops=[('10 am', 'dayton-holiday-festival-santa-saturdays-dayton-oh', 'Santa Saturday at the Dayton Arcade', 'Free photos with Santa until noon; Rike&rsquo;s windows are a block away at the Schuster Center.'),
             ('5 pm', 'a-carillon-christmas-dayton-oh', 'A Carillon Christmas', 'Open until 10 pm on Saturdays; the train ride runs 6 to 9 pm at $5 a ride.')],
      x=f'North of town instead? The <a href="#{cid("free-holiday-film-the-grinch-sidney-oh")}" data-card="">free Grinch matinee</a> at the Historic Sidney Theatre starts at 2 pm, with seats by reservation.'),
 dict(k='family', who='With the whole family', ti='A candy cane hunt, then Woodland Lights', lede='Sunday, December 13, Kettering and Washington Township.',
      stops=[('5 pm', 'candy-cane-hunts-kettering-oh', 'Twilight Candy Cane Hunt in Kettering', 'For ages 5 and under; the flashlight hunt for older kids starts at 6.'),
             ('6:30 pm', 'woodland-lights-at-countryside-park-dayton-oh', 'Woodland Lights at Countryside Park', 'Free lights; the gate closes at 8:30, and Santa visits are by reservation.')],
      x=f'Bigger lights? <a href="#{cid("legendary-lights-of-historic-clifton-mill-clifton-oh")}" data-card="">Clifton Mill</a> is open every night, lights from 6 to 9 pm.'),
 dict(k='couple', who='Just the two of us', ti='Five million lights on a weeknight', lede='Thursday, December 17, Clifton. We&rsquo;d book the sitter early.',
      stops=[('Early evening', '', 'Dinner on the way east', 'Clifton is about 30 miles east of Dayton; the mill&rsquo;s own kitchen serves soup, sandwiches and pie on light nights.'),
             ('6 pm', 'legendary-lights-of-historic-clifton-mill-clifton-oh', 'Legendary Lights of Historic Clifton Mill', 'Gates open at 5 and the lights come on at 6; on the hour the covered bridge show plays.')],
      x=f'A Friday instead? <a href="#{cid("a-christmas-carol-at-the-historic-sidney-theatre-oh")}" data-card="">A Christmas Carol</a> opens at the Historic Sidney Theatre at 7 pm on December 18.'),
]
TR_H = 'Christmas train rides near Dayton'
TR_P = 'The Carillon Park Railroad runs its replica 1851 train every evening of A Carillon Christmas, 6 to 9 pm. For a full Santa train, the North Pole Express in Lebanon is about 45 minutes south.'
TRAIN_LINKS = [('/blog/christmas-train-ride-ohio', 'Ohio Christmas train rides'),
               ('/museums/carillon-park-railroad-at-carillon-historical-park-dayton-ohio', 'Carillon Park Railroad, Dayton'),
               (TP + 'north-pole-express-lebanon', 'North Pole Express, Lebanon'),
               (TP + 'santa-train-nelsonville', 'Santa Train, Nelsonville')]
TRAINS = trains(['lebanon', 'nelsonville', 'mtperry'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Dayton with kids December 26 to 30, 2026'
BREAK_P = 'A Carillon Christmas and Clifton Mill both stay open through December 30, and Rike&rsquo;s Holiday Windows downtown run to January 3.'
BREAK = auto_break(E)
CALM_P = 'The library programs in Dayton, Huber Heights, Englewood and Beavercreek are an hour or less, and a few are capped at about 10 to 15 spots.'
CALM = auto_calm(E) or [('Small and short', [('family-storytime-winter-holidays-huber-heights-oh', 'a half hour at the library, free.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Dayton',
            lede='Much of what families do here in December is older than the families doing it, from a 1972 downtown festival to a mill that has been lit for 39 years.',
            steps=[('1920s', 'Toy town', 'Dayton History says Dayton was the toy manufacturing capital of the country in the 1920s; Santa sits in front of the Cummings collection of Dayton-made toys at the Carillon.'),
                   ('1972', 'The Dayton Holiday Festival', 'Virginia Kettering started the downtown festival so every child could enjoy the season, and it still runs on free attractions.'),
                   ('39 years', 'Clifton Mill', 'The mill east of Dayton has lit the gorge for 39 seasons, now with more than 5 million lights.'),
                   ('2026', 'This year', 'A Carillon Christmas adds a Scipio scavenger hunt, Victorian carolers and an ice garden, and Woodland Lights marks its 35th season.')],
            today=[('A Carillon Christmas', 'Carillon Historical Park, nightly through December 30.'), ('Legendary Lights of Clifton Mill', 'Clifton, nightly through December 30.'),
                   ('Woodland Lights', 'Countryside Park, December 11 to 13 and 18 to 23.'), ('Santa Saturdays', 'Dayton Arcade, December 12 and 19.'),
                   ('A Christmas Carol', 'Historic Sidney Theatre, December 18 to 20.')],
            kid='At the Carillon, look for Scipio, Orville Wright&rsquo;s St. Bernard, on the scavenger hunt map, then find the 1905 Wright Flyer III in the museum.')
HIST_FAQ = [('When is A Carillon Christmas in 2026?', 'November 24 to December 30, 2026, 5 to 9 pm Sunday to Thursday and 5 to 10 pm Friday and Saturday, closed on Christmas Eve and Christmas Day. Admission is $14 for adults, $12 for seniors and $10 for children 3 to 17; children 2 and under and Dayton History members are free.'),
            ('How much are the Clifton Mill Christmas lights?', '$15 a person for everyone age 4 and up; children 3 and under are free and parking is free. Gates open at 5 pm and the lights run 6 to 9 pm every night through December 30 (to 8 pm on December 24 and 25).'),
            ('Which towns does this guide cover?', 'Dayton, Kettering, Centerville and Washington Township, Beavercreek, Fairborn, Vandalia, Huber Heights, Englewood, Sidney, Piqua and Clifton.'),
            ('Is there a Christmas train near Dayton?', 'The Carillon Park Railroad gives rides of nearly a mile on a replica 1851 train during A Carillon Christmas, 6 to 9 pm, $5 a ride. The North Pole Express in Lebanon runs to December 23; its ride page has the seats.')]
EXTRA_SQL = []
