from ev_ny2 import pick, STATE
from reg_ny_base import NY, G, cid_for, EVE, TR
# Albany and the Capital Region (New York pass 3, Dec 10 2026; docs/new-york-regions.md "Pass 3"). Matt, Dec 10 4:42 pm: "make
# sure we didn't get lazy here". Albany, Altamont, Clifton Park, Saratoga Springs and Schenectady hold 13 cards on December 12 (4
# free); pass 2 kept them on the state guide under the 15-event floor, and Matt has since accepted 12-card guides with search
# demand: the Albany town page is the most clicked upstate (936 impressions, 33 clicks at 7.5 in 28 days), Saratoga Springs 186.
E = pick('capital-region')
cid = cid_for(E)
CAP = G.format('albany')
SYR = G.format('syracuse')

# Search Console (GW, 28 days to Dec 10 2026): the area's queries are past parades ("schenectady holiday parade 2026" 200,
# "schenectady christmas parade 2026" 172) and tree lightings ("saratoga tree lighting" about 180 across variants), the Candy
# Cane Express (253, the ride page's) and look-alikes from other states (New Albany, Ohio; Storybook Land in Albany, Oregon). No
# page of ours wins a Capital Region event at 8 or better, so the guide leads with the Festival of Trees in Schenectady and the
# weekend page with A Very Fairy Christmas Village in Altamont; parades, tree lightings and the trains stay out (guideSkip).
R = dict(NY, key='capital-region', lat=42.8, lng=-73.85, path=CAP, name='Albany and the Capital Region',
         short='Albany', say='Albany and the Capital Region', **{'in': 'in Albany and the Capital Region'},
         h1='Christmas Events in Albany and the Capital Region for Kids, Families and Couples (2026)',
         seo_title='Albany Christmas Events 2026: Schenectady, Saratoga, Clifton Park',
         seo_desc='Christmas in Albany and the Capital Region for kids: the Festival of Trees in Schenectady, a fairy village in Altamont, Nutcracker Notes in Saratoga and more.',
         towns=['Albany', 'Altamont', 'Clifton Park', 'Saratoga Springs', 'Schenectady'],
         picks=['festival-of-trees-schenectady-ny', 'a-very-fairy-christmas-village-albany-ny', 'nutcracker-notes-with-mozart-for-munchkins-saratoga-springs-ny',
                'saratoga-springs-youth-ballet-presents-the-nutcracker-ny', 'holiday-movie-series-the-muppet-christmas-carol-albany-ny', 'winter-classics-with-stringwynde-albany-ny',
                'concert-clifton-park-senior-chorus-ny', 'if-you-give-a-mouse-a-cookie-scavenger-hunt-saratoga-springs-ny', 'say-it-aint-snow-winter-crafts-at-apl-albany-ny',
                'make-it-monday-embroidered-ornaments-clifton-park-ny', 'pokemon-club-special-edition-lets-get-ornamental-albany-ny', 'drop-in-craft-lacing-snowflake-saratoga-springs-ny'],
         nb=[(STATE, 'New York State'), (SYR, 'Syracuse'), (G.format('westchester-hudson-valley'), 'Westchester and the Hudson Valley')],
         faq_events=['festival-of-trees-schenectady-ny', 'a-very-fairy-christmas-village-albany-ny', 'nutcracker-notes-with-mozart-for-munchkins-saratoga-springs-ny',
                     'holiday-movie-series-the-muppet-christmas-carol-albany-ny', 'saratoga-springs-youth-ballet-presents-the-nutcracker-ny', 'say-it-aint-snow-winter-crafts-at-apl-albany-ny'],
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in Albany, Schenectady, Saratoga Springs, Clifton Park and Altamont is below; '
                     'Rochester, Utica and the rest of upstate are in our <a href="' + STATE + '">New York State Christmas events guide</a>.</p>'))

LEDE = ('The Capital Region does Christmas on a smaller, closer scale than New York City, and much of it is free. '
        'In Schenectady, the County Historical Society fills its galleries with more than 70 decorated firs for the Festival of Trees, daily to December 27, and out at the Altamont Fairgrounds A Very Fairy Christmas Village has Santa, cider donuts and s&rsquo;mores on December 12, free to get in. '
        'Saratoga Springs has two ways into The Nutcracker for small children: SPAC&rsquo;s Nutcracker Notes concert at Skidmore on December 19 and the Youth Ballet&rsquo;s half-hour suite at the library on December 13. '
        'Albany&rsquo;s Palace Theatre shows The Muppet Christmas Carol free on December 15, and the Albany, Clifton Park and Saratoga libraries carry the rest of the month. We checked every event on its host&rsquo;s own page.')
WHO = [('With our kids', 'Santa, cookies and s&rsquo;mores at <a href="/christmas-events/a-very-fairy-christmas-village-albany-ny">A Very Fairy Christmas Village</a> in Altamont, free admission.'),
       ('With the grandparents and cousins', 'An afternoon among the 70 decorated firs of the <a href="/christmas-events/festival-of-trees-schenectady-ny">Festival of Trees</a> in Schenectady.'),
       ('Just the two of us', 'The free screening of <a href="/christmas-events/holiday-movie-series-the-muppet-christmas-carol-albany-ny">The Muppet Christmas Carol</a> at the Palace Theatre, doors at 6.')]
HOW_H = 'How we&rsquo;d plan an Albany Christmas with this guide'
HOW = ['<strong><a href="#find">Use the town filter</a></strong>. Albany and Schenectady are about 25 minutes apart on I-890, Clifton Park sits halfway up the Northway, and Saratoga Springs is about 40 minutes north of Albany.',
       '<strong>Register for the library programs.</strong> The Saratoga Youth Ballet&rsquo;s Nutcracker and the Clifton Park ornament class take online sign-ups and fill; the Albany crafts and the Saratoga scavenger hunt are drop-in.',
       '<strong>Save Christmas break for the libraries.</strong> The Albany Public Library has a different winter craft on most days from December 26 to 31, and the Saratoga scavenger hunt runs to January 3.']
BIG_P = 'Twelve we would plan a Capital Region December around, from the firs in Schenectady to a Nutcracker concert in Saratoga. Every date matches the host&rsquo;s own page; open one for prices and our note.'
FOUND_WHERE = 'in Albany, Schenectady, Saratoga Springs, Clifton Park and Altamont'
DAYS_H = 'Our Christmas days around Albany, three ways'
DAYS_P = 'A fairy village with our kids, the Festival of Trees and a library concert with the whole family, and a free movie night for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='The Festival of Trees, then a fairy village', lede='Saturday, December 12, Schenectady and Altamont.',
      stops=[('10 am', 'festival-of-trees-schenectady-ny', 'Festival of Trees', 'More than 70 decorated firs at the Schenectady County Historical Society; $8 for adults.'),
             ('2 pm', 'a-very-fairy-christmas-village-albany-ny', 'A Very Fairy Christmas Village', 'The Altamont Fairgrounds, 2 to 8 pm, free admission; Santa photos and cider donuts.')],
      x=f'The next day? The <a href="#{cid("saratoga-springs-youth-ballet-presents-the-nutcracker-ny")}" data-card="">Saratoga Springs Youth Ballet</a> dances The Nutcracker Suite at the library at 1 pm; register online.'),
 dict(k='family', who='With the whole family', ti='Nutcracker Notes, then the library', lede='Saturday, December 19, Saratoga Springs and Albany.',
      stops=[('11 am', 'nutcracker-notes-with-mozart-for-munchkins-saratoga-springs-ny', 'Nutcracker Notes with Mozart for Munchkins', 'SPAC&rsquo;s concert for small children at Skidmore&rsquo;s Zankel Music Center, $15.'),
             ('2 pm', 'winter-classics-with-stringwynde-albany-ny', 'Winter Classics with Stringwynde', 'A short string concert at the Albany Public Library, open to all ages.')],
      x=f'Closer to Clifton Park? The <a href="#{cid("concert-clifton-park-senior-chorus-ny")}" data-card="">Clifton Park Senior Chorus</a> sings free at the library on Sunday, December 13 at 2 pm.'),
 dict(k='couple', who='Just the two of us', ti='A free movie at the Palace', lede='Tuesday, December 15, Albany. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'holiday-movie-series-the-muppet-christmas-carol-albany-ny', 'The Muppet Christmas Carol at the Palace Theatre', 'Doors at 6 and the film at 7; free.')],
      x=f'A daytime outing instead? The <a href="#{cid("festival-of-trees-schenectady-ny")}" data-card="">Festival of Trees</a> is open daily to December 27, closed December 24 and 25.'),
]
TR_H = 'Christmas train rides near Albany'
TR_P = 'The Saratoga, Corinth and Hudson Railway&rsquo;s Candy Cane Express runs north from Saratoga Springs to Corinth, about 40 minutes from Albany. Its ride page has the dates, seats and prices.'
TRAIN_LINKS = [('/blog/christmas-train-ride-new-york', 'New York Christmas train rides'),
               (TR + 'candy-cane-express-corinth', 'Candy Cane Express, Corinth'),
               (TR + 'polar-express-train-ride-utica', 'The Polar Express, Utica')]
TR_X = 'Our <a href="/blog/christmas-train-ride-new-york">New York Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAINS = [dict(k='near', who='Christmas trains', ti='Santa trains near the Capital Region', lede='Each ride&rsquo;s page has its dates, prices and seats.',
               rows=[('Dates on its page', TR + 'candy-cane-express-corinth', 'Candy Cane Express', 'Corinth', 'Saratoga, Corinth and Hudson Railway; standard coaches $40 for adults and $30 for kids 12 and under.'),
                     ('Dates on its page', TR + 'polar-express-train-ride-utica', 'THE POLAR EXPRESS Train Ride', 'Utica', 'Adirondack Railroad, from Utica Union Station, about 90 minutes west on the Thruway.')])]
BREAK_H = 'Things to do in Albany with kids December 26 to 30, 2026'
BREAK_P = 'The Festival of Trees stays open to December 27, the Albany Public Library has a different winter craft on most afternoons, and the Saratoga library&rsquo;s mouse and cookie scavenger hunt runs to January 3.'
BREAK = [('December 26 to 31', [('festival-of-trees-schenectady-ny', 'daily to December 27.'),
                                 ('say-it-aint-snow-winter-crafts-at-apl-albany-ny', 'a different craft December 26 and 28 to 31.'),
                                 ('if-you-give-a-mouse-a-cookie-scavenger-hunt-saratoga-springs-ny', 'during library hours to January 3.'),
                                 ('drop-in-craft-snowy-scene-saratoga-springs-ny', 'Tuesday, December 29, 11:30 am.')])]
CALM_P = 'Most of the Capital Region&rsquo;s December is in its libraries: an hour or less, small rooms, and many with no sign-up.'
CALM = [('Small and short', [('drop-in-craft-lacing-snowflake-saratoga-springs-ny', 'an hour at the library, drop in any time.'),
                             ('make-it-monday-embroidered-ornaments-clifton-park-ny', 'an hour for grades 3 to 5; register first.'),
                             ('winter-classics-with-stringwynde-albany-ny', 'a short concert in a library meeting room.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in the Capital Region',
            lede='The region&rsquo;s December is old towns and long-running institutions: a historical society, a fairground, a downtown theater and a lot of public libraries.',
            steps=[('70 firs', 'Festival of Trees', 'The Schenectady County Historical Society fills its galleries with more than 70 trees, each decorated by a local artist, business or nonprofit.'),
                   ('Altamont', 'A Very Fairy Christmas Village', 'The Altamont Fair opens its fairgrounds on two December Saturdays with a Cookie House, Mrs. Claus&rsquo; Bake Shop and Santa.'),
                   ('Saratoga', 'Nutcracker Notes', 'The Saratoga Performing Arts Center presents its Mozart for Munchkins concerts at Skidmore&rsquo;s Zankel Music Center this season.'),
                   ('2026', 'This year', 'The Albany Public Library runs a different winter craft on each day of Christmas break, from Northern Lights pastels to a paper penguin.')],
            today=[('Festival of Trees', 'Schenectady, daily through December 27.'), ('A Very Fairy Christmas Village', 'Altamont, Saturday, December 12.'),
                   ('Nutcracker Notes', 'Saratoga Springs, Saturday, December 19.'), ('The Muppet Christmas Carol', 'Palace Theatre, Albany, Tuesday, December 15.'),
                   ('Say It Ain&rsquo;t Snow crafts', 'Albany Public Library, December 26 to 31.')],
            kid='At the Saratoga Springs library over Christmas break, read If You Give a Mouse a Cookie first, then hunt the room for everything the mouse asks for; find them all and there is a small prize.')
HIST_FAQ = [('When is the Festival of Trees in Schenectady?', 'Saturday, December 5 to December 27, 2026, daily from 10 am to 4:30 pm at the Schenectady County Historical Society, closed December 24 and 25. Admission is $8 for adults.'),
            ('When is A Very Fairy Christmas Village in Altamont?', 'Saturday, December 12, 2026, from 2 to 8 pm at the Altamont Fairgrounds. The Altamont Fair says admission is free; Santa photos, cider donuts, cocoa and s&rsquo;mores are on the grounds.'),
            ('Which towns does this guide cover?', 'Albany, Schenectady, Saratoga Springs, Clifton Park and Altamont. Rochester, Utica, Binghamton and the rest of upstate are on our New York State guide.'),
            ('Is there a Christmas train near Albany?', 'The Candy Cane Express runs from Saratoga Springs to Corinth with the Saratoga, Corinth and Hudson Railway, and the Polar Express leaves Utica Union Station. Each ride page has its dates and seats.')]
EXTRA_SQL = []
