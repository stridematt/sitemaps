from ev_wa_all import pick
from reg_wa_base import WA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('es'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the Eastside is searched by town and event: the North Bend and Snoqualmie
# Santa trains (~900 impressions together; the North Pole Limited event page ranks 6.5 with 54 clicks and both trains are
# sold out, so neither leads), Redmond's parade and lights (~300, the parade is past), Kirkland's tree lighting and
# Winterfest (past), Snowflake Lane (~390 on its event page at position 8.9 with no clicks), the Issaquah Reindeer Festival
# (~70) and Bellevue by name. "Bellevue" is the name searchers use, so it leads the title; the guide leads with Snowflake
# Lane and the weekend page with the Woodinville Christmas Light Parade.
R = dict(WA, key='eastside', lat=47.62, lng=-122.15, path=G.format('eastside'), name='Bellevue and the Eastside',
         short='the Eastside', say='Bellevue and the Eastside', **{'in': 'in Bellevue and the Eastside'},
         h1='Christmas Events in Bellevue and the Eastside for Kids, Families and Couples (2026)',
         seo_title='Bellevue and Eastside Christmas Events for Kids 2026',
         seo_desc='Christmas events in Bellevue and the Eastside: Snowflake Lane, Garden d&rsquo;Lights, Redmond Lights and the Woodinville light parade, each checked.',
         towns=['Bellevue', 'Redmond', 'Kirkland', 'Bothell', 'Woodinville', 'Issaquah', 'Sammamish', 'Mercer Island', 'Snoqualmie', 'North Bend'],
         picks=['snowflake-lane-nightly-holiday-parade-bellevue-wa', 'garden-dlights-bellevue-wa', 'redmond-lights-art-light-installations-wa',
                'woodinville-christmas-light-parade-and-festival-wa', 'bellevue-festival-of-the-nativity-wa', 'google-holiday-lights-at-feriton-spur-park-kirkland-wa',
                'lights-at-the-landing-at-the-park-at-bothell-landing-wa', 'evergreen-christmas-lights-at-evergreen-church-bothell-wa',
                'reindeer-and-reels-at-peter-kirk-park-kirkland-wa', 'bellevue-downtown-ice-rink-at-downtown-park-wa',
                'international-ballet-theatres-the-nutcracker-bellevue-wa', 'the-holiday-express-a-golden-ticket-christmas-north-bend-wa'],
         nb=nb('eastside'),
         faq_events=['snowflake-lane-nightly-holiday-parade-bellevue-wa', 'garden-dlights-bellevue-wa', 'redmond-lights-art-light-installations-wa',
                     'woodinville-christmas-light-parade-and-festival-wa', 'bellevue-festival-of-the-nativity-wa', 'google-holiday-lights-at-feriton-spur-park-kirkland-wa'])

LEDE = ('The Eastside does its Christmas after dark. Snowflake Lane fills Bellevue Way with a parade at 7 every night through Christmas Eve, Bellevue Botanical Garden lights its paths for Garden d&rsquo;Lights, '
        'and Redmond Lights puts art and light installations in Downtown Park and Esterra Park into January. Kirkland and Bothell add free light displays in their parks, and Woodinville sends more than 150 decorated vehicles down its streets on December 13. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'The free <a href="/christmas-events/snowflake-lane-nightly-holiday-parade-bellevue-wa">Snowflake Lane</a> parade at 7 pm, with the Bellevue Collection garages free for parking.'),
       ('With the grandparents and cousins', 'An evening walk through <a href="/christmas-events/garden-dlights-bellevue-wa">Garden d&rsquo;Lights</a>, where kids 10 and under are always free.'),
       ('Just the two of us', 'An after-dinner walk through <a href="/christmas-events/redmond-lights-art-light-installations-wa">Redmond Lights</a>, free and on every day into January.')]
HOW_H = 'How we&rsquo;d plan an Eastside Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. The Eastside runs from Bothell and Woodinville down to Issaquah and out to North Bend, so pick your town first and let Weekend narrow it to Saturday and Sunday.',
       '<strong>Open an event</strong>. Each card has its times, prices, ages and map, our note for parents and a button to add it to your calendar.',
       '<strong>Save the evenings for the lights.</strong> Snowflake Lane starts at 7 pm, Garden d&rsquo;Lights takes its last entry at 9, and the Kirkland and Bothell displays are free, so one night can hold two of them.']
BIG_P = 'The twelve we would build an Eastside December around, from Bothell to North Bend. Each date matches the organizer&rsquo;s site; tap a card for prices and our note.'
FOUND_WHERE = 'in Bellevue, Redmond, Kirkland, Bothell, Woodinville, Issaquah, Sammamish, Mercer Island, Snoqualmie and North Bend'
DAYS_H = 'Our perfect Christmas day on the Eastside, three ways'
DAYS_P = 'A Friday, a Sunday and any evening: Kirkland with our kids, Bellevue and Woodinville with the whole family, and Redmond for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Reindeer in Kirkland, then the lights', lede='Friday, December 11, Kirkland.',
      stops=[('5:30 pm', 'reindeer-and-reels-at-peter-kirk-park-kirkland-wa', 'Reindeer and Reels at Peter Kirk Park', 'Free; real reindeer and winter princesses, 5:30 to 8:30 pm.'),
             ('After', 'google-holiday-lights-at-feriton-spur-park-kirkland-wa', 'Google Holiday Lights at Feriton Spur Park', 'Free, 4 to 9 pm nightly.')],
      x=f'In Sammamish instead? <a href="#{cid("frosty-fest-magical-movie-in-a-winter-wonderland-sammamish-wa")}" data-card="">Frosty Fest</a> is a free movie night that evening, 5 to 8 pm.'),
 dict(k='family', who='With the whole family', ti='The Nativity festival, then a light parade', lede='Sunday, December 13, Bellevue and Woodinville.',
      stops=[('1 pm', 'bellevue-festival-of-the-nativity-wa', 'Bellevue Festival of the Nativity', 'Free; more than 500 creches, 1 to 9 pm, last day.'),
             ('6 pm', 'woodinville-christmas-light-parade-and-festival-wa', 'Woodinville Christmas Light Parade', 'Free; more than 150 decorated vehicles in about 45 minutes.')],
      x=f'Rather a ballet? <a href="#{cid("international-ballet-theatres-the-nutcracker-bellevue-wa")}" data-card="">International Ballet Theatre&rsquo;s The Nutcracker</a> plays Bellevue that weekend.'),
 dict(k='couple', who='Just the two of us', ti='Dinner, then Redmond Lights', lede='Any evening through January 4. We&rsquo;d book the sitter early.',
      stops=[('Evening', '', 'Dinner in downtown Redmond', 'Downtown Park is the first stop, so dinner nearby keeps the walk short.'),
             ('After', 'redmond-lights-art-light-installations-wa', 'Redmond Lights', 'Free installations in Downtown Park and Esterra Park; some react as you walk past.')],
      x=f'Rather a garden? <a href="#{cid("garden-dlights-bellevue-wa")}" data-card="">Garden d&rsquo;Lights</a> takes its last entry at 9 pm.'),
]
TR_H = 'Christmas train rides near the Eastside'
TR_P = 'The Northwest Railway Museum&rsquo;s Santa trains in North Bend and Snoqualmie are fully booked for 2026. The North Bend Depot still has one Golden Ticket Christmas ride on December 12, and the closest trains with seats are south, in Elbe and Chehalis.'
TRAINS = trains(['elbe', 'chehalis'], ['northbend', 'snoqualmie'], 'Two south of Seattle, both with later trains left.')
BREAK_H = 'Things to do on the Eastside with kids December 26 to 30, 2026'
BREAK_P = 'The light displays and the ice rink carry on after Christmas, most of them into January.'
BREAK = auto_break(E)
CALM_P = 'For a quieter start, Snoqualmie&rsquo;s visit with Santa keeps its first half hour for special needs families, and the library and storytime hours are short and small.'
CALM = auto_calm(E) or [('Quieter visits', [('visit-with-santa-at-mini-treehouse-snoqualmie-wa', 'the first 30 minutes are for special needs families.')])]
NEAR = nb('eastside')
HIST = dict(h='The story of Christmas on the Eastside',
            lede='Some Eastside traditions are older than the kids who come to see them. Garden d&rsquo;Lights is in its 32nd year, and the Bellevue Downtown Ice Rink in its 29th season.',
            steps=[('32 years', 'Garden d&rsquo;Lights', 'Bellevue Botanical Garden has lit its paths for Garden d&rsquo;Lights for 32 winters.'),
                   ('29 seasons', 'The Bellevue Downtown Ice Rink', 'The covered rink in Downtown Park opens every November and stays into January.'),
                   ('10 years', 'The Woodinville light parade', 'The Woodinville Christmas Light Parade and Festival is in its 10th year in 2026.'),
                   ('2026', 'This year', 'Kirkland adds a brand new event, Reindeer and Reels in Peter Kirk Park, on December 11.')],
            today=[('Snowflake Lane', 'a parade on Bellevue Way at 7 pm nightly through December 24.'), ('Garden d&rsquo;Lights', 'nightly through January 3, closed Christmas Day.'),
                   ('Redmond Lights', 'art and light installations through January 4.'), ('Woodinville Christmas Light Parade', 'Sunday, December 13, from 6 pm.'),
                   ('Bellevue Festival of the Nativity', 'free, through December 13.')],
            kid='At the Bellevue Festival of the Nativity, there are more than 500 creches from around the world to find.')
HIST_FAQ = [('When is Snowflake Lane in Bellevue in 2026?', 'Every night at 7 pm from November 27 through December 24, 2026, on Bellevue Way. It is free, and the garages at The Bellevue Collection are free to park in.'),
            ('How much is Garden d&rsquo;Lights?', '$10 for ages 11 and up, and kids 10 and under are always free. It is open nightly through January 3, 2027, except Christmas Day, with first entry at 4:30 pm and last entry at 9 pm.'),
            ('Which towns does this guide cover?', 'Bellevue, Redmond, Kirkland, Bothell, Woodinville, Kenmore, Issaquah, Sammamish, Mercer Island, Snoqualmie and North Bend. Seattle has its own guide.'),
            ('Is there a Christmas train on the Eastside?', 'The Northwest Railway Museum&rsquo;s North Pole Limited and Yuletide Express are fully booked for 2026. The Holiday Express: A Golden Ticket Christmas leaves the North Bend Depot on December 12 at 4 pm, $40.')]
EXTRA_SQL = []
