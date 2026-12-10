from ev_pa_all import pick
from reg_pa_base import PA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('ps'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the suburbs are searched town by town and mostly for past events (Media's
# Santa parade 1,951 impressions, Christmas in Wayne 808 with 30 clicks, Doylestown, Perkasie and Wayne tree lightings, the
# West Chester parade). Still to come and searched: Elmwood Park Zoo's Wild Lights (its event page wins at position 8 to 9
# with a click, so it stayed out of the description until Dec 9, when #984 took every event page out of Google; now the guide leads with it), the New Hope Santa train (its ride page ranks), Shady
# Brook Farm (499, position 8.3, no clicks), Linvilla, the Malvern market (past). Longwood, Shady Brook, Sesame Place and
# Linvilla are on the Philadelphia city guide too, so the Worker's lead (landmark) is the Brandywine Railroad, which no other
# guide carries; the weekend page leads with the free Rose Tree Park lights.
R = dict(PA, key='philadelphia-suburbs', lat=40.08, lng=-75.35, path=G.format('philadelphia-suburbs'), name='Philadelphia Suburbs',
         short='Philly Suburbs', say='the Philadelphia suburbs', **{'in': 'in the Philadelphia suburbs'},
         h1='Christmas Events in the Philadelphia Suburbs for Kids, Families and Couples (2026)',
         seo_title='Philadelphia Suburbs Christmas Events 2026: Longwood and More',
         seo_desc='Christmas outside Philadelphia: Wild Lights at Elmwood Park Zoo, A Longwood Christmas, Shady Brook Farm lights, Sesame Place and free Rose Tree Park lights.',
         towns=['West Chester', 'Kennett Square', 'Media', 'Wayne', 'Doylestown', 'New Hope', 'Bristol', 'Norristown', 'Downingtown', 'Lansdale'],
         picks=['a-longwood-christmas-kennett-square-pa', 'shady-brook-farm-holiday-light-show-yardley-pa', 'wild-lights-at-elmwood-park-zoo-norristown-pa',
                'a-very-furry-christmas-at-sesame-place-langhorne-pa', 'christmasland-at-linvilla-orchards-media-pa', 'santas-north-pole-express-train-at-new-hope-railroad-pa',
                'rose-tree-festival-of-lights-at-rose-tree-park-media-pa', 'holidays-at-brandywine-brandywine-railroad-chadds-ford-pa',
                'christmas-at-glencairn-world-nativities-and-christmas-bryn-athyn-pa', 'a-christmas-story-the-play-at-bristol-riverside-theatre-pa',
                'brunch-with-santa-at-cock-n-bull-in-peddlers-village-lahaska-pa', 'phoenixville-firebird-festival-at-reservoir-park-pa'],
         nb=nb('philadelphia-suburbs'),
         faq_events=['a-longwood-christmas-kennett-square-pa', 'shady-brook-farm-holiday-light-show-yardley-pa', 'wild-lights-at-elmwood-park-zoo-norristown-pa',
                     'rose-tree-festival-of-lights-at-rose-tree-park-media-pa', 'a-very-furry-christmas-at-sesame-place-langhorne-pa', 'phoenixville-firebird-festival-at-reservoir-park-pa'])

LEDE = ('The suburbs ring Philadelphia with some of the biggest Christmas shows in the state. Longwood Gardens in Kennett Square is lit every day to January 10, '
        'Shady Brook Farm in Yardley runs its drive-through lights for the last time in this form, and Elmwood Park Zoo opens Wild Lights nightly from December 11. '
        'Closer to home there are town parades, a firebird burning in Phoenixville, model trains at the Brandywine and Santa at Peddler&rsquo;s Village. '
        'Every listing was checked against its organizer&rsquo;s own page on December 9, and anything sold out or already past is off the list.')
WHO = [('With our kids', 'A Saturday morning at <a href="/christmas-events/santafest-at-the-american-helicopter-museum-west-chester-pa">SantaFest at the American Helicopter Museum</a>, where Santa arrives by helicopter, then the Downingtown parade at 3.'),
       ('With the grandparents and cousins', 'A drive through the <a href="/christmas-events/shady-brook-farm-holiday-light-show-yardley-pa">Shady Brook Farm Holiday Light Show</a>, which the farm says is the last year of its classic route.'),
       ('Just the two of us', 'An evening at <a href="/christmas-events/a-longwood-christmas-kennett-square-pa">A Longwood Christmas</a>, with timed tickets, then dinner in Kennett Square.')]
HOW_H = 'How we&rsquo;d plan a December around the Philadelphia suburbs'
HOW = ['<strong><a href="#find">Narrow it by county first</a></strong>. Chester and Delaware counties sit west and south of the city, Montgomery County north, and Bucks County runs up the Delaware River to New Hope.',
       '<strong>Open a card</strong> for the times, price, ages and a map, with a note from us and a calendar button.',
       '<strong>Book the big four early.</strong> Longwood, Wild Lights, Shady Brook and the New Hope train sell by the date and the hour, so weekend slots go first.']
BIG_P = 'The twelve we would plan a suburban December around, from the gardens of Chester County to the farms and river towns of Bucks. Dates come from each organizer; tap a card for prices.'
FOUND_WHERE = 'in Chester, Delaware, Montgomery and Bucks counties'
DAYS_H = 'Our perfect Christmas day in the Philadelphia suburbs, three ways'
DAYS_P = 'A busy Saturday in Chester and Delaware counties with our kids, a Bucks County day with everyone, and an evening for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa by helicopter, a parade and free lights', lede='Saturday, December 12, West Chester, Downingtown and Media.',
      stops=[('10 am', 'santafest-at-the-american-helicopter-museum-west-chester-pa', 'SantaFest at the American Helicopter Museum', 'Adults $15, children 2 to 12 $14; 10 am to 1 pm.'),
             ('3 pm', 'downingtown-christmas-parade-pa', 'Downingtown Christmas Parade', 'Free; Kerr Park, 3 to 5 pm.'),
             ('After dark', 'rose-tree-festival-of-lights-at-rose-tree-park-media-pa', 'Rose Tree Festival of Lights', 'Free admission and parking in Media.')],
      x=f'Up in Montgomery County instead? <a href="#{cid("santas-visit-at-school-road-park-in-hatfield-pa")}" data-card="">Santa&rsquo;s Visit at School Road Park</a> in Hatfield runs 4 to 6 pm.'),
 dict(k='family', who='With the whole family', ti='Brunch with Santa, then the farm lights', lede='Saturday, December 19, Lahaska and Yardley.',
      stops=[('9:30 am', 'brunch-with-santa-at-cock-n-bull-in-peddlers-village-lahaska-pa', 'Brunch with Santa at Cock &rsquo;n Bull', 'Reservations through Peddler&rsquo;s Village; adults $60.50.'),
             ('5 pm', 'shady-brook-farm-holiday-light-show-yardley-pa', 'Shady Brook Farm Holiday Light Show', 'Drive through from 5 pm; ticket prices vary by date.')],
      x=f'Little ones who love Elmo? <a href="#{cid("a-very-furry-christmas-at-sesame-place-langhorne-pa")}" data-card="">A Very Furry Christmas</a> at Sesame Place is in Langhorne, a short drive from Yardley.'),
 dict(k='couple', who='Just the two of us', ti='Longwood at night and a show', lede='A Friday or Saturday evening; we&rsquo;d book the sitter and the tickets early.',
      stops=[('Dusk', 'a-longwood-christmas-kennett-square-pa', 'A Longwood Christmas', 'Timed tickets; the gardens stay open until 11 pm.'),
             ('7:30 pm', 'irving-berlins-white-christmas-west-chester-pa', 'Irving Berlin&rsquo;s White Christmas', 'Uptown in West Chester; some dates were sold out on December 9.')],
      x=f'Rather ballet? <a href="#{cid("the-nutcracker-west-chester-pa")}" data-card="">The Nutcracker</a> plays West Chester December 18 to 20.'),
]
TR_H = 'Christmas train rides near the Philadelphia suburbs'
TR_P = 'The New Hope Railroad runs Santa&rsquo;s North Pole Express from the middle of New Hope. West Chester&rsquo;s Santa&rsquo;s Express is sold out this year, and the Colebrookdale Railroad in Boyertown is a short drive past Pottstown.'
TRAINS = trains('Santa trains near the Philadelphia suburbs', [TRAIN_ROWS['newhope'], TRAIN_ROWS['boyertown'], TRAIN_ROWS['westchester']],
                'New Hope, Boyertown and West Chester, each with Santa on board.')
BREAK_H = 'Things to do in the Philadelphia suburbs with kids December 26 to 30, 2026'
BREAK_P = 'Longwood, Wild Lights, the Brandywine trains and the farm lights all stay open into the week after Christmas.'
BREAK = auto_break(E)
CALM_P = 'For a quieter hour, the county libraries run short holiday storytimes and craft nights, and the Lolly Hopwood concert in Southampton lasts 45 minutes.'
CALM = auto_calm(E)
NEAR = nb('philadelphia-suburbs')
HIST = dict(h='The story of Christmas in the Philadelphia suburbs',
            lede='The suburbs grew up around old estates, mills and railroads, and many of them open their doors for Christmas.',
            steps=[('Gardens', 'A Longwood Christmas', 'Longwood Gardens in Kennett Square lights its conservatory and grounds every day from November 20 to January 10.'),
                   ('Railroads', 'Trains at Christmas', 'The Brandywine Railroad model trains run in Chadds Ford, and the New Hope Railroad puts Santa on its trains.'),
                   ('Castles', 'Christmas at Glencairn', 'Glencairn Museum in Bryn Athyn shows nativities from around the world through January 24.'),
                   ('2026', 'This year', 'Shady Brook Farm says 2026 is the final season of its classic drive-through light show.')],
            today=[('A Longwood Christmas', 'daily to January 10.'), ('Wild Lights at Elmwood Park Zoo', 'nightly from December 11.'),
                   ('Shady Brook Farm Holiday Light Show', 'Yardley, from 5 pm.'), ('Rose Tree Festival of Lights', 'free in Media.'),
                   ('Phoenixville Firebird Festival', 'Saturday, December 12.')],
            kid='At the American Helicopter Museum in West Chester, Santa arrives by helicopter on Saturday morning, December 12.')
HIST_FAQ = [('When is A Longwood Christmas in 2026?', 'Daily from Friday, November 20, 2026 to Sunday, January 10, 2027. Timed tickets are required, and Longwood sells them on its own ticket site.'),
            ('Is 2026 the last year of the Shady Brook Farm light show?', 'Shady Brook Farm says 2026 marks the final season of its classic drive-through experience, and that it is reimagining the show for 2027.'),
            ('Which towns does this guide cover?', 'The suburbs in Chester, Delaware, Montgomery and Bucks counties, from West Chester, Kennett Square, Media and Wayne to Norristown, Lansdale, Doylestown, New Hope and Bristol. Philadelphia has its own guide.'),
            ('What is free at Christmas in the Philadelphia suburbs?', 'The Rose Tree Festival of Lights in Media is free with free parking, the Downingtown Christmas Parade is free to watch, and Santa&rsquo;s Cottage in Doylestown is free.')]
EXTRA_SQL = []
