from ev_ia_all import pick
from reg_ia_base import IA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('cr'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Cedar Rapids town page had 480 impressions (25 clicks at 7.3) and Iowa City's
# 413 (25 clicks at 7.5), the fourth and fifth most of any Iowa town page; Amana's 108. 12 upcoming events after the recheck,
# under the 15-event floor, but two of the state's most searched town pages share this corridor (about 30 minutes apart on
# I-380), so they get one guide. Event pages that rank with clicks keep their names (guideSkip): Santa's Holiday Photo
# Experience at Lindale Mall (197 impressions, 12 clicks at 5.0), Christmas in His Light (121, 4 at 7.3), A Christmas Carol at
# Theatre Cedar Rapids (87, 5 at 5.7) and the Merry TubaChristmas (48, 4 at 4.1). A Brucemore Christmas (daytime) and the
# Amana Colonies' Prelude to Christmas and Tannenbaum Forest are over for 2026. The guide leads with Holiday Nights at
# Brucemore; the weekend page with Skate with Santa at ImOn Ice Arena. "Cedar Rapids" leads the title.
R = dict(IA, key='cedar-rapids-iowa-city', lat=41.83, lng=-91.62, path=G.format('cedar-rapids-iowa-city'), name='Cedar Rapids and Iowa City',
         short='Cedar Rapids', say='Cedar Rapids and Iowa City', **{'in': 'in Cedar Rapids and Iowa City'},
         h1='Christmas Events in Cedar Rapids and Iowa City for Kids, Families and Couples (2026)',
         seo_title='Cedar Rapids Christmas Events 2026 for Kids',
         seo_desc='Christmas events in Cedar Rapids, Marion, Iowa City and Coralville: Brucemore Holiday Nights, Skate with Santa and holiday films at FilmScene, each checked.',
         towns=['Cedar Rapids', 'Marion', 'Iowa City', 'Coralville'],
         picks=['holiday-nights-cedar-rapids-ia', 'christmas-in-his-light-cedar-rapids-ia', 'a-christmas-carol-at-theatre-cedar-rapids-ia',
                'skate-with-santa-cedar-rapids-ia', 'santas-holiday-photo-experience-cedar-rapids-ia', '25th-annual-cedar-rapids-area-merry-tubachristmas-ia',
                'breakfast-with-santa-at-hyatt-regency-coralville-ia', 'the-muppet-christmas-carol-iowa-city-ia', 'jingle-all-the-way-iowa-city-ia',
                'rex-a-dinosaurs-story-iowa-city-ia', 'francis-marion-intermediate-school-carolers-ia', 'new-years-family-story-time-and-craft-cedar-rapids-ia'],
         nb=nb('cedar-rapids-iowa-city'),
         faq_events=['holiday-nights-cedar-rapids-ia', 'christmas-in-his-light-cedar-rapids-ia', 'a-christmas-carol-at-theatre-cedar-rapids-ia',
                     'skate-with-santa-cedar-rapids-ia', 'breakfast-with-santa-at-hyatt-regency-coralville-ia', 'the-muppet-christmas-carol-iowa-city-ia'])

LEDE = ('Cedar Rapids and Iowa City sit half an hour apart on I-380, and their Christmas splits the same way: lights and a mansion on the Cedar Rapids side, holiday films on the Iowa City side. '
        'Brucemore opens its mansion for Holiday Nights on nine December evenings, King of Kings Lutheran Church plays a drive-up light show to music nightly through December 27, and Theatre Cedar Rapids runs A Christmas Carol until December 20. '
        'In Iowa City, FilmScene&rsquo;s Holiday Classics put Jingle All the Way and The Muppet Christmas Carol back on the big screen, and the Hyatt Regency in Coralville serves breakfast with Santa and Mrs. Claus on December 19. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A pajama drive past <a href="/christmas-events/christmas-in-his-light-cedar-rapids-ia">Christmas in His Light</a>, the music on the car radio and nobody getting out.'),
       ('With the grandparents and cousins', '<a href="/christmas-events/holiday-nights-cedar-rapids-ia">Holiday Nights at Brucemore</a>, a decorated mansion after dark that suits every generation.'),
       ('Just the two of us', 'A matinee of <a href="/christmas-events/a-christmas-carol-at-theatre-cedar-rapids-ia">A Christmas Carol</a> at Theatre Cedar Rapids, then dinner downtown.')]
HOW_H = 'How we&rsquo;d plan a Cedar Rapids and Iowa City Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Cedar Rapids and Marion are the north end of the corridor; Iowa City and Coralville are the south end, about 30 minutes down I-380.',
       '<strong>Tap any event</strong> to see the hours, what it costs, who it suits, where to park and what we would do. Only one host here, the drive-up light show, says free, and we only use the word when a host does.',
       '<strong>Book the ticketed ones first.</strong> Brucemore&rsquo;s evenings, the Hyatt breakfast and FilmScene&rsquo;s screenings each sell a fixed number of places, while the light show and the library programs take whoever turns up.']
BIG_P = 'Twelve to plan a Cedar Rapids and Iowa City December around, from a mansion after dark to a Muppet matinee. Every date came off the organizer&rsquo;s own listing; the cards have prices and a parent&rsquo;s tip.'
FOUND_WHERE = 'in Cedar Rapids, Marion, Iowa City and Coralville'
DAYS_H = 'Our perfect Christmas day in Cedar Rapids and Iowa City, three ways'
DAYS_P = 'A Saturday of tubas and lights with our kids, a Sunday on the ice and at Brucemore with the whole family, and a theatre afternoon for two. Tap a stop to jump to its listing.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A hundred tubas, then lights from the car', lede='Saturday, December 12, Cedar Rapids.',
      stops=[('3 pm', '25th-annual-cedar-rapids-area-merry-tubachristmas-ia', 'Merry TubaChristmas', 'Tuba players fill the Downtown Library Commons with carols; bring a folding chair.'),
             ('5 pm', 'christmas-in-his-light-cedar-rapids-ia', 'Christmas in His Light', 'The drive-up show at King of Kings Lutheran Church starts at 5; free.')],
      x=f'In Iowa City instead? <a href="#{cid("jingle-all-the-way-iowa-city-ia")}" data-card="">Jingle All the Way</a> plays FilmScene at 4:10 pm that day.'),
 dict(k='family', who='With the whole family', ti='Skate with Santa, then a mansion after dark', lede='Sunday, December 13, Cedar Rapids.',
      stops=[('1:30 pm', 'skate-with-santa-cedar-rapids-ia', 'Skate with Santa', 'Crafts, cookie decorating and Santa at ImOn Ice Arena; $15.'),
             ('5 pm', 'holiday-nights-cedar-rapids-ia', 'Holiday Nights at Brucemore', 'The mansion in its Christmas best, 5 to 8 pm; $18 adults, $10 students 4 and up.')],
      x=f'Saturday instead? <a href="#{cid("breakfast-with-santa-at-hyatt-regency-coralville-ia")}" data-card="">Breakfast with Santa at the Hyatt Regency Coralville</a> is December 19; there are no walk-ins.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas Carol, then Brucemore by lamplight', lede='Sunday, December 20, Cedar Rapids. We&rsquo;d book the sitter early.',
      stops=[('2:30 pm', 'a-christmas-carol-at-theatre-cedar-rapids-ia', 'A Christmas Carol', 'The final Sunday matinee at Theatre Cedar Rapids.'),
             ('5 pm', 'holiday-nights-cedar-rapids-ia', 'Holiday Nights at Brucemore', 'One of the last Holiday Nights before Christmas.')],
      x=f'An Iowa City afternoon instead? <a href="#{cid("the-muppet-christmas-carol-iowa-city-ia")}" data-card="">The Muppet Christmas Carol</a> plays FilmScene at 1 pm.'),
]
TR_H = 'Christmas train rides near Cedar Rapids and Iowa City'
TR_P = 'No railroad between Cedar Rapids and Iowa City runs a Santa train in 2026, so families here drive to one. Boone&rsquo;s Santa Express is the bigger trip, with a dinner-style Table Class; Mount Pleasant&rsquo;s North Pole Express is the shorter drive from Iowa City.'
TRAINS = trains(['boone', 'mtpleasant'], 'Open a ride for the railroad&rsquo;s own fares and the seats left.')
BREAK_H = 'Things to do in Cedar Rapids and Iowa City with kids December 26 to 30, 2026'
BREAK_P = 'Brucemore&rsquo;s last Holiday Night is December 27, the light show runs to the same night, and the Cedar Rapids Downtown Library holds a New Year&rsquo;s story time and crown craft on December 30.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the Marion carolers sing for half an hour on a weekday morning, and the drive-up light show can be watched without leaving the car.'
CALM = auto_calm(E)
NEAR = nb('cedar-rapids-iowa-city')
HIST = dict(h='The story of Christmas in Cedar Rapids and Iowa City',
            lede='The corridor&rsquo;s Christmas leans on its old places: a mansion on Linden Drive, a downtown theatre, a library commons full of tubas and a movie house on College Street.',
            steps=[('Brucemore', 'Holiday Nights', 'The Cedar Rapids estate opens its mansion after dark on nine evenings in December.'),
                   ('25 years', 'Merry TubaChristmas', 'The Cedar Rapids area concert marks its 25th year at the Downtown Library.'),
                   ('Theatre Cedar Rapids', 'A Christmas Carol', 'Scrooge and his three spirits play downtown from November 27 to December 20.'),
                   ('2026', 'This year', 'FilmScene&rsquo;s Holiday Classics series brings back Jingle All the Way and The Muppet Christmas Carol.')],
            today=[('Holiday Nights at Brucemore', 'December 13, 17, 20 to 23 and 27, 5 to 8 pm.'), ('Christmas in His Light', 'Nightly to December 27, 5 to 9 pm, free.'),
                   ('A Christmas Carol', 'Theatre Cedar Rapids, to December 20.'), ('Skate with Santa', 'ImOn Ice Arena, Sunday, December 13.'),
                   ('The Muppet Christmas Carol', 'FilmScene, December 18 to 23.')],
            kid='At Christmas in His Light, see if you can guess the next song from the first few lights.')
HIST_FAQ = [('When are Holiday Nights at Brucemore in 2026?', 'December 13, 17, 20, 21, 22, 23 and 27, 2026, from 5 to 8 pm at the Brucemore mansion, 2160 Linden Drive SE in Cedar Rapids. Admission is $18 for adults and $10 for students 4 and up; ages 3 and under are free.'),
            ('Is Christmas in His Light free?', 'Yes. Cedar Rapids Tourism lists the drive-up light show at King of Kings Lutheran Church as free, nightly from 5 to 9 pm through December 27, 2026.'),
            ('Which towns does this guide cover?', 'Cedar Rapids, Marion, Iowa City and Coralville. Des Moines and the Quad Cities have their own guides, and the rest of Iowa is on our state guide.'),
            ('Is there a Christmas train near Cedar Rapids?', 'Not in Linn or Johnson County this season. For a ride with Santa, Boone&rsquo;s Santa Express and Mount Pleasant&rsquo;s North Pole Express both run into the third week of December; our Iowa train guide lists them with fares.')]
EXTRA_SQL = []
