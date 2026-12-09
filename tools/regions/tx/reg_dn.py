from ev_tx_all import pick
from reg_tx_base import TX, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('dn'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Denton is searched for its tree lighting and Wassail Fest (both over by
# December 5) and Lewisville and Flower Mound for their parades (over). What is still ahead and searched: "addison aglow"
# and "vitruvian lights addison" (the event page is at position 8.3 with 4 clicks). This guide leads with Vitruvian Lights;
# its weekend page leads with Christmas at the Cabin at LLELA.
R = dict(TX, key='denton-lewisville', lat=33.05, lng=-96.95, path=G.format('denton-lewisville'), name='Denton, Lewisville and Addison',
         short='Denton', say='Denton, Lewisville and Addison', **{'in': 'in Denton, Lewisville and Addison'},
         h1='Christmas Events in Denton, Lewisville and Addison for Kids, Families and Couples (2026)',
         seo_title='Denton, Lewisville and Addison Christmas Events 2026',
         seo_desc='Christmas events in Denton, Lewisville, Addison and The Colony: Vitruvian Lights, the Christmas Spectacular, holiday shows and Santa, each one checked.',
         towns=['Addison', 'Denton', 'Lewisville', 'The Colony', 'Little Elm', 'Carrollton', 'Farmers Branch', 'Highland Village'],
         picks=['vitruvian-lights-at-vitruvian-park-addison-tx', 'the-colony-christmas-spectacular-tx', 'a-charlie-brown-christmas-addison-tx',
                'elf-jr-addison-tx', 'christmas-at-the-cabin-at-llela-lewisville-tx', 'christmas-at-the-perry-carrollton-tx',
                'a-night-before-christmas-by-do-portugal-circus-at-little-elm-park-tx', 'grinchmas-at-the-cove-little-elm-tx', 'christmas-movie-festival-at-the-addison-tx',
                'photos-with-santa-at-golden-triangle-mall-denton-tx', 'santa-photos-and-free-carriage-rides-at-the-shops-at-highland-village-tx', 'pancakes-and-pajamas-at-the-farmers-branch-community-recreation-center-tx'],
         nb=nb('denton-lewisville'),
         faq_events=['vitruvian-lights-at-vitruvian-park-addison-tx', 'the-colony-christmas-spectacular-tx', 'a-charlie-brown-christmas-addison-tx',
                     'christmas-at-the-cabin-at-llela-lewisville-tx', 'a-night-before-christmas-by-do-portugal-circus-at-little-elm-park-tx', 'christmas-at-the-perry-carrollton-tx'])

LEDE = ('Up the I-35E corridor from Dallas, the lights are free and the shows are cheap. Vitruvian Lights in Addison is free every night to January 1, The Colony&rsquo;s Christmas Spectacular plays music to its displays nightly to January 3, '
        'and the Addison theater has A Charlie Brown Christmas, Elf Jr. and a run of one-dollar holiday movies. Lewisville&rsquo;s nature area hosts Christmas at the Cabin, and a circus pitches its tent in Little Elm. '
        'We checked every listing on its organizer&rsquo;s own page, and anything already over is off the list.')
WHO = [('With our kids', 'A one-dollar movie at <a href="/christmas-events/christmas-movie-festival-at-the-addison-tx">the Addison Christmas Movie Festival</a>, pajamas welcome, then the Vitruvian Park lights.'),
       ('With the grandparents and cousins', 'Tune the car radio to 99.9 FM for <a href="/christmas-events/the-colony-christmas-spectacular-tx">The Colony Christmas Spectacular</a>, or get out and watch the displays.'),
       ('Just the two of us', 'An evening walk under <a href="/christmas-events/vitruvian-lights-at-vitruvian-park-addison-tx">Vitruvian Lights</a>, then dinner in Addison.')]
HOW_H = 'How we&rsquo;d plan a Christmas around Denton, Lewisville and Addison'
HOW = ['<strong><a href="#find">Start with a town</a></strong>. Addison, Carrollton and Farmers Branch sit just north of Dallas; Lewisville, The Colony and Little Elm are by the lake; Denton is at the top.',
       '<strong>Tap an event</strong> for the times, prices, ages and map, our note for parents and an add-to-calendar button.',
       '<strong>Mix free and cheap.</strong> The lights in Addison and The Colony are free, and the Addison holiday movies are a dollar a ticket.']
BIG_P = 'The twelve we would pick for December between Addison and Denton. Dates match the organizers&rsquo; sites; open a card for prices and our note.'
FOUND_WHERE = 'in Addison, Denton, Lewisville, The Colony, Little Elm, Carrollton, Farmers Branch and Highland Village'
DAYS_H = 'Our perfect Christmas day from Addison to Denton, three ways'
DAYS_P = 'A Saturday by the lake with our kids, an Addison evening with the whole family, and a night of lights for the two of us. Each linked stop opens its card.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Pancakes, a log cabin and a circus', lede='Saturday, December 12, Farmers Branch, Lewisville and Little Elm.',
      stops=[('9 am', 'pancakes-and-pajamas-at-the-farmers-branch-community-recreation-center-tx', 'Pancakes and Pajamas', '$8 for residents, 9 to 11 am.'),
             ('11 am', 'christmas-at-the-cabin-at-llela-lewisville-tx', 'Christmas at the Cabin at LLELA', 'Free with the $5 park entry per vehicle.'),
             ('Evening', 'a-night-before-christmas-by-do-portugal-circus-at-little-elm-park-tx', 'A Night Before Christmas circus', 'Tickets $15 to $50.')],
      x=f'For a gentler visit, <a href="#{cid("santas-gentle-greetings-at-denia-recreation-center-denton-tx")}" data-card="">Santa&rsquo;s Gentle Greetings</a> in Denton runs noon to 2 pm the same day.'),
 dict(k='family', who='With the whole family', ti='A Peanuts show and the park lights', lede='Saturday, December 12 or Sunday, December 13, Addison.',
      stops=[('Afternoon', 'a-charlie-brown-christmas-addison-tx', 'A Charlie Brown Christmas', '$12 a ticket, through December 13.'),
             ('After dark', 'vitruvian-lights-at-vitruvian-park-addison-tx', 'Vitruvian Lights', 'Free, every night to January 1.')],
      x=f'Rather a musical? <a href="#{cid("elf-jr-addison-tx")}" data-card="">Elf Jr.</a> is on the Addison main stage December 11 to 13.'),
 dict(k='couple', who='Just the two of us', ti='Two light shows in one night', lede='Any evening into January. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'the-colony-christmas-spectacular-tx', 'The Colony Christmas Spectacular', 'Nightly from 5:30 pm, to January 3.'),
             ('Later', 'vitruvian-lights-at-vitruvian-park-addison-tx', 'Vitruvian Lights', 'Free, a short drive south.')],
      x=f'Rather a house museum? <a href="#{cid("christmas-at-the-perry-carrollton-tx")}" data-card="">Christmas at the Perry</a> in Carrollton is free on December 10 and 17.'),
]
TR_H = 'Christmas train rides near Denton and Lewisville'
TR_P = 'Christmas at the Depot in Denison is the closest Santa train, about an hour north. Grapevine&rsquo;s North Pole Express is a short drive south of Lewisville.'
TRAINS = trains([TRAIN_ROWS['denison'], TRAIN_ROWS['grapevine'], TRAIN_ROWS['frisco']], 'Two Santa trains and a train museum within an hour.', ti='Santa trains near Denton')
BREAK_H = 'Things to do around Denton and Addison with kids December 26 to 30, 2026'
BREAK_P = 'The Little Elm circus runs to December 27, and the Addison and The Colony lights carry on into the new year.'
BREAK = auto_break(E)
CALM_P = 'Santa&rsquo;s Gentle Greetings at the Denia Recreation Center in Denton is a calmer visit with Santa, $10 a child; the Addison dollar movies are short and seated.'
CALM = auto_calm(E)
NEAR = nb('denton-lewisville')
HIST = dict(h='The story of Christmas from Addison to Denton',
            lede='The towns along I-35E each light something of their own in December.',
            steps=[('Park', 'Vitruvian Lights', 'Addison lights the trees of Vitruvian Park, free, November 28 to January 1.'),
                   ('Firehouse', 'The Colony Christmas Spectacular', 'Displays set to music on 99.9 FM, nightly December 5 to January 3.'),
                   ('Homestead', 'Christmas at the Perry', 'Carrollton&rsquo;s A.W. Perry Homestead Museum opens two free December evenings.'),
                   ('2026', 'This year', 'A Night Before Christmas by Do Portugal Circus plays Little Elm Park, December 11 to 27.')],
            today=[('Vitruvian Lights', 'Addison, free, to January 1.'), ('The Colony Christmas Spectacular', 'nightly to January 3.'),
                   ('A Charlie Brown Christmas', 'The Addison, through December 13.'), ('Christmas at the Cabin', 'LLELA, Lewisville, December 12.'),
                   ('Grinchmas at The Cove', 'Little Elm, December 13.')],
            kid='At the Golden Triangle Mall in Denton, Santa is in Center Court through December 24, and it is free to visit him.')
HIST_FAQ = [('When are Vitruvian Lights on in 2026?', 'Saturday, November 28, 2026 to Friday, January 1, 2027, at Vitruvian Park in Addison. The Town of Addison lists it as free.'),
            ('How does The Colony Christmas Spectacular work?', 'The displays play to music every night from December 5 to January 3; tune the car radio to 99.9 FM or watch from nearby. Hours are 5:30 to 10:30 pm, later on Friday and Saturday.'),
            ('Which towns does this guide cover?', 'Addison, Carrollton, Farmers Branch, Lewisville, Flower Mound, Highland Village, The Colony, Little Elm and Denton. Dallas and Plano have their own city guides.'),
            ('What is free at Christmas around Denton and Addison?', 'Vitruvian Lights, The Colony Christmas Spectacular, Christmas at the Perry in Carrollton, Santa at the Golden Triangle Mall, and Christmas at the Cabin with the LLELA park entry.')]
EXTRA_SQL = []
