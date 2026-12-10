from ev_sc_all import pick
from reg_sc_base import SC, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('mid'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Columbia town page had 757 impressions (26 clicks at 8.9) and its weekend
# page 138; the Midlands have 12 upcoming events, under the 15-event floor, and that demand is why it has a guide of its own.
# The area's events that rank keep their searches (guideSkip): Swan Lake Fantasy of Lights in Sumter (1,984 impressions, 26
# clicks at 5.2; "swan lake christmas lights" 213), Wild Lights at Riverbanks Zoo (341, 14 clicks at 7.4), Santa's Village at
# Swan Lake (155, 8 clicks at 7.0), Santa Saturdays at the State Museum (88, 6 clicks at 6.1) and the Polar Express movie
# afternoon (65, 3 clicks at 5.5). "polar express columbia sc" (177) is the train guide's. Parade searches here are small
# ("lexington sc christmas parade 2026" 17), so no parade word. "Columbia" leads the title; the guide leads with Fireflies
# Holiday Lights at the ballpark, the weekend page with the West Columbia Parade of Lights.
R = dict(SC, key='midlands', lat=33.95, lng=-80.95, path=G.format('midlands'), name='Columbia and the Midlands',
         short='Columbia', say='Columbia and the Midlands', **{'in': 'in Columbia and the Midlands'},
         h1='Christmas Events in Columbia and the Midlands for Kids, Families and Couples (2026)',
         seo_title='Columbia SC Christmas Events 2026: Lights, Santa and More',
         seo_desc='Christmas events in Columbia, West Columbia, Lexington and Sumter: Fireflies Holiday Lights, the West Columbia Parade of Lights and free library Santa visits, each checked.',
         towns=['Columbia', 'West Columbia', 'Lexington', 'Gaston', 'Sumter'],
         picks=['fireflies-holiday-lights-columbia-sc', 'wild-lights-columbia-sc', 'swan-lake-fantasy-of-lights-sumter-sc', 'west-columbia-holiday-parade-of-lights-and-parade-day-sc',
                'santa-saturdays-columbia-sc', 'santas-village-at-swan-lake-sumter-sc', 'watch-freely-polar-express-and-pajamas-columbia-sc', 'christmas-cookie-decorating-columbia-sc',
                'family-palooza-visit-with-santa-west-columbia-sc', 'hollys-festive-fiasco-lexington-sc', 'family-palooza-holiday-cookie-party-lexington-sc', 'family-palooza-santa-visit-at-gaston-library-sc'],
         nb=nb('midlands'),
         faq_events=['fireflies-holiday-lights-columbia-sc', 'wild-lights-columbia-sc', 'swan-lake-fantasy-of-lights-sumter-sc',
                     'west-columbia-holiday-parade-of-lights-and-parade-day-sc', 'santa-saturdays-columbia-sc', 'santas-village-at-swan-lake-sumter-sc'])

LEDE = ('In the Midlands, Christmas is mostly a matter of lights. The Columbia Fireflies fill their ballpark with more than 2 million of them every night from 6 to 9 pm, Riverbanks Zoo walks families through Wild Lights with a nightly snowfall, and an hour east in Sumter, Swan Lake Iris Gardens runs its free Fantasy of Lights drive every night to December 31. '
        'Saturday, December 12 is the busy day: Santa is at the State Museum from 11 am, and West Columbia&rsquo;s Parade Day starts at noon on 12th Street before its Parade of Lights at 5:30. The Richland and Lexington County libraries fill the weekdays with cookie parties, Santa hours and a pajama movie. '
        'All of it was checked against the organizer&rsquo;s own page, and past events have been dropped.')
WHO = [('With our kids', 'A night at <a href="/christmas-events/fireflies-holiday-lights-columbia-sc">Fireflies Holiday Lights</a>, with a $5 ride on the Fireflies Express for anyone 12 and under.'),
       ('With the grandparents and cousins', 'The free <a href="/christmas-events/swan-lake-fantasy-of-lights-sumter-sc">Fantasy of Lights</a> drive at Swan Lake in Sumter, with Santa&rsquo;s Village on Friday and Saturday nights.'),
       ('Just the two of us', 'A Saturday stroll through <a href="/christmas-events/wild-lights-columbia-sc">Wild Lights</a> at Riverbanks Zoo, or one of its heated igloos with cocoa.')]
HOW_H = 'How we&rsquo;d plan a Midlands Christmas with this guide'
HOW = ['<strong><a href="#find">Choose a town in the filter</a></strong>. Columbia and West Columbia face each other across the river, Lexington is 20 minutes west, and Sumter is about an hour east on US 378.',
       '<strong>Each card opens</strong> to the hours, cost, ages, a map and our parent note. Only events whose hosts say free are tagged free; the rest show what the host lists.',
       '<strong>Save the libraries for the weekdays.</strong> The Lexington County Family Palooza hours and the Richland Library programs are short and close to home, and the big lights are best on a weekend night.']
BIG_P = 'Twelve we would plan a Midlands December around, from the ballpark and the zoo to the lake in Sumter. Hosts set the dates; tap any card for the price and our note.'
FOUND_WHERE = 'in Columbia, West Columbia, Lexington and Sumter'
DAYS_H = 'Our perfect Christmas day in and around Columbia, three ways'
DAYS_P = 'Santa and a parade with our kids, the Sumter lights with the whole family, and the zoo for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa at the museum, a parade after dark', lede='Saturday, December 12, Columbia and West Columbia.',
      stops=[('11 am', 'santa-saturdays-columbia-sc', 'Santa Saturdays', 'Santa is included with State Museum admission ($13 adults, $10 ages 3 to 12); the Rudolph 4D film costs extra.'),
             ('5:30 pm', 'west-columbia-holiday-parade-of-lights-and-parade-day-sc', 'West Columbia Parade of Lights', 'Free on 12th Street; Parade Day at the North Pole starts at noon.')],
      x=f'Rather stay in? <a href="#{cid("christmas-cookie-decorating-columbia-sc")}" data-card="">Christmas cookie decorating</a> at the Richland Library runs 2:30 to 4:30 pm with the Grinch on screen.'),
 dict(k='family', who='With the whole family', ti='A free night at Swan Lake', lede='Friday, December 18, Sumter.',
      stops=[('6 pm', 'santas-village-at-swan-lake-sumter-sc', 'Santa&rsquo;s Village at Swan Lake', 'Free, 6 to 8 pm beside the Visitors Center; bring your own camera for Santa.'),
             ('After', 'swan-lake-fantasy-of-lights-sumter-sc', 'Swan Lake Fantasy of Lights', 'A free drive through more than a million lights; open to 10 pm on Fridays.')],
      x=f'Staying in Columbia? <a href="#{cid("fireflies-holiday-lights-columbia-sc")}" data-card="">Fireflies Holiday Lights</a> is open every night from 6, last entry 8:30.'),
 dict(k='couple', who='Just the two of us', ti='The zoo after dark', lede='Saturday, December 19, Columbia. We&rsquo;d book the sitter early.',
      stops=[('5 pm', 'wild-lights-columbia-sc', 'Wild Lights at Riverbanks Zoo', 'Buy online ahead, since capacity is limited; a heated igloo with cocoa and s&rsquo;mores can be reserved.')],
      x=f'Rather the ballpark? <a href="#{cid("fireflies-holiday-lights-columbia-sc")}" data-card="">Fireflies Holiday Lights</a> fills the stadium with more than 2 million lights.'),
]
TR_H = 'Christmas train rides near Columbia'
TR_P = 'The South Carolina Railroad Museum in Winnsboro, about 40 minutes north of Columbia, runs Santa&rsquo;s North Pole Express by day and Santa&rsquo;s Twilight Express in the evening. Closer in, the Fireflies Express rides around the ballpark lights for $5.'
TRAINS = trains('Santa trains near Columbia', ['npe', 'twi', 'nmb'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do around Columbia with kids December 26 to 30, 2026'
BREAK_P = 'Fireflies Holiday Lights and the Swan Lake lights run to December 31, and Wild Lights at Riverbanks keeps select nights into January.'
BREAK = auto_break(E)
CALM_P = 'For a calmer visit, the Lexington County library Santa hours and cookie parties are drop-in, and Swan Lake&rsquo;s lights can be seen from the car.'
CALM = auto_calm(E)
NEAR = nb('midlands')
HIST = dict(h='The story of Christmas in the Midlands',
            lede='The Midlands keep Christmas in their parks and public places: a minor league ballpark, the zoo, a former textile mill turned state museum and an iris garden in Sumter.',
            steps=[('Sumter', 'Fantasy of Lights at Swan Lake', 'More than a million lights over Swan Lake Iris Gardens, with a floating Christmas tree, free every night of December.'),
                   ('Riverbanks', 'Wild Lights', 'The zoo&rsquo;s paths lit for the season, with a nightly snowfall and Santa through December 23.'),
                   ('301 Gervais St', 'Santa at the State Museum', 'Santa Saturdays in a former textile mill, with Santa included in admission.'),
                   ('2026', 'This year', 'Wild Lights adds a Twinkle Rides Pass for unlimited train and carousel rides.')],
            today=[('Fireflies Holiday Lights', 'Nightly 6 to 9 pm; closed Christmas Day.'), ('Wild Lights', 'Select nights to January 10.'),
                   ('Swan Lake Fantasy of Lights', 'Nightly to December 31, free.'), ('West Columbia Parade of Lights', 'Saturday, December 12, 5:30 pm.'),
                   ('Santa Saturdays', 'December 12 and 19, 11 am to 3 pm.')],
            kid='At Swan Lake, look for the Christmas tree that floats on the water.')
HIST_FAQ = [('When is Fireflies Holiday Lights in Columbia?', 'Every night from 6 to 9 pm, with last entry at 8:30 pm, through the season at the Columbia Fireflies&rsquo; ballpark at 1640 Freed Street. It is closed Christmas Day, and New Year&rsquo;s Eve hours are 5 to 8 pm. The Fireflies Express train is $5 a rider for children 12 and under.'),
            ('Is the Swan Lake Fantasy of Lights free?', 'Yes. The City of Sumter lists the Fantasy of Lights at Swan Lake Iris Gardens as free, nightly through December 31, 2026, open to 9 pm Sunday to Thursday and 10 pm Friday and Saturday.'),
            ('Which towns does this guide cover?', 'Columbia, West Columbia, Lexington, Gaston and Sumter. Charleston and Myrtle Beach have their own guides, and the rest of South Carolina is on our state guide.'),
            ('Is there a Christmas train near Columbia?', 'Yes. The South Carolina Railroad Museum in Winnsboro runs Santa&rsquo;s North Pole Express and Santa&rsquo;s Twilight Express on December weekends; both are on our South Carolina train guide.')]
EXTRA_SQL = []
