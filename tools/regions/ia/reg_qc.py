from ev_ia_all import pick
from reg_ia_base import IA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('qc'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Davenport town page had 516 impressions (18 clicks at 7.7), the third most
# of any Iowa town page; Bettendorf has no town page of its own. 12 upcoming events after the recheck, under the 15-event
# floor, but this is Iowa's biggest metro after Des Moines and its town page has real demand, so it gets its own guide.
# By event: The Polar Express Pajama Party's own page 685 impressions with 19 clicks at 5.7 and Fejervary Holiday Lights' page
# 309 with 9 clicks at 7.0, so both keep their pages (guideSkip); the Festival of Trees (3,323 impressions) is over for 2026.
# "christmas train davenport iowa" (65) and "christmas train quad cities" (36) belong to the Iowa train guide. The guide
# leads with the Family Museum's holiday windows and Train Mountain (its page 67 impressions at 7.0); the weekend page with
# Letters to the North Pole. "Davenport" leads the title. Rock Island and Moline are across the river in Illinois.
R = dict(IA, key='quad-cities', lat=41.54, lng=-90.53, path=G.format('quad-cities'), name='Davenport and the Quad Cities',
         short='Quad Cities', say='Davenport and the Quad Cities', **{'in': 'in Davenport and the Quad Cities'},
         h1='Christmas Events in Davenport and the Quad Cities for Kids, Families and Couples (2026)',
         seo_title='Davenport Christmas Events 2026 for Kids',
         seo_desc='Christmas events in Davenport, Bettendorf and Rock Island: Train Mountain at the Family Museum, Fejervary lights and Santa on the ice, each checked.',
         towns=['Davenport', 'Bettendorf', 'Rock Island'],
         picks=['nostalgic-holiday-displays-and-train-mountain-bettendorf-ia', 'fejervary-holiday-lights-davenport-ia', 'the-polar-express-pajama-party-davenport-ia',
                'skate-with-santa-davenport-ia', 'breakfast-with-santa-at-the-landing-bettendorf-ia', 'holiday-jammie-jam-bettendorf-ia',
                'letters-to-the-north-pole-davenport-ia', 'christmas-at-the-movies-rock-island-il', 'teen-movie-and-craft-home-alone-and-gingerbread-houses-davenport-ia',
                'christmas-crafts-davenport-ia', 'noon-years-eve-glow-skate-davenport-ia', 'new-years-eve-eve-davenport-ia'],
         nb=nb('quad-cities'),
         faq_events=['nostalgic-holiday-displays-and-train-mountain-bettendorf-ia', 'fejervary-holiday-lights-davenport-ia', 'the-polar-express-pajama-party-davenport-ia',
                     'skate-with-santa-davenport-ia', 'breakfast-with-santa-at-the-landing-bettendorf-ia', 'noon-years-eve-glow-skate-davenport-ia'])

LEDE = ('On the Iowa side of the Mississippi, the Quad Cities keep Christmas close to the river. Fejervary Park in Davenport runs a 15-minute light show to music every half hour from 5 pm, the Family Museum in Bettendorf fills its halls with holiday windows and a two-sided Train Mountain until Christmas Eve, and The River&rsquo;s Edge rink puts Santa on skates on December 19. '
        'The Putnam Museum turns into a Polar Express party for three days before Christmas, and the libraries in Davenport and Rock Island fill the gaps with crafts and a Christmas movie matinee with a newsreel and a cartoon. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over or cancelled is off the page.')
WHO = [('With our kids', 'An after-dinner stop at <a href="/christmas-events/fejervary-holiday-lights-davenport-ia">Fejervary Holiday Lights</a>, music on the car radio and no tickets to buy.'),
       ('With the grandparents and cousins', 'A morning at the Family Museum&rsquo;s <a href="/christmas-events/nostalgic-holiday-displays-and-train-mountain-bettendorf-ia">holiday windows and Train Mountain</a>, easy for every age.'),
       ('Just the two of us', '<a href="/christmas-events/christmas-at-the-movies-rock-island-il">Christmas at the Movies</a> in Rock Island: a newsreel, a cartoon and homemade cookies on a weekday afternoon.')]
HOW_H = 'How we&rsquo;d plan a Quad Cities Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Davenport and Bettendorf sit side by side on the Iowa bank; Rock Island is just across the river in Illinois.',
       '<strong>Open a card</strong> for its times, cost, ages, a map and our note. We only call something free when the host does; &ldquo;no fee listed&rdquo; means the host printed no price.',
       '<strong>Mind the Sunday closures.</strong> The Family Museum is shut on Sundays, so its windows and trains are a weekday or Saturday plan, and the libraries keep short holiday hours.']
BIG_P = 'Twelve we would plan a Quad Cities December around, from Train Mountain in Bettendorf to a glow skate at noon on New Year&rsquo;s Eve. Dates come from each host; tap a card for prices and our note.'
FOUND_WHERE = 'in Davenport, Bettendorf and Rock Island'
DAYS_H = 'Our perfect Christmas day in the Quad Cities, three ways'
DAYS_P = 'A Saturday on the ice and under the lights with our kids, a Putnam day with the whole family, and a quiet midweek afternoon for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa on the ice, then lights in the park', lede='Saturday, December 19, Davenport.',
      stops=[('2 pm', 'skate-with-santa-davenport-ia', 'Skate with Santa', 'Public skate at The River&rsquo;s Edge with Santa and crafts; $6 plus tax, skates $3.50.'),
             ('5 pm', 'fejervary-holiday-lights-davenport-ia', 'Fejervary Holiday Lights', 'The first show of the night starts at 5; tune the car to FM 107.5.')],
      x=f'Rather start with breakfast? <a href="#{cid("breakfast-with-santa-at-the-landing-bettendorf-ia")}" data-card="">Breakfast with Santa at The Landing</a> in Bettendorf runs that morning too; sign up by December 13.'),
 dict(k='family', who='With the whole family', ti='A Polar Express day at the Putnam', lede='Friday, December 18, Davenport and Bettendorf.',
      stops=[('1:30 pm', 'the-polar-express-pajama-party-davenport-ia', 'The Polar Express Pajama Party', 'The movie on the Giant Screen, a train through the lobby and a reindeer hunt by flashlight.'),
             ('6:30 pm', 'holiday-jammie-jam-bettendorf-ia', 'Holiday Jammie Jam', 'A free pajama sing-along in the Family Museum&rsquo;s Great Hall; doors at 6.')],
      x=f'A weekday instead? The Family Museum&rsquo;s <a href="#{cid("nostalgic-holiday-displays-and-train-mountain-bettendorf-ia")}" data-card="">holiday windows and Train Mountain</a> are open Monday to Saturday until Christmas Eve.'),
 dict(k='couple', who='Just the two of us', ti='An old-time matinee and a drive through the lights', lede='Wednesday, December 16, Rock Island and Davenport.',
      stops=[('2 pm', 'christmas-at-the-movies-rock-island-il', 'Christmas at the Movies', 'A newsreel, a cartoon, previews and a short feature at the Rock Island Downtown Library, with homemade cookies.'),
             ('After dark', 'fejervary-holiday-lights-davenport-ia', 'Fejervary Holiday Lights', 'Back across the river for a show or two from the car; the last starts at 9:30.')],
      x=f'Saving it for the holidays? The <a href="#{cid("noon-years-eve-glow-skate-davenport-ia")}" data-card="">Noon Year&rsquo;s Eve Glow Skate</a> is a fun date with the kids along.'),
]
TR_H = 'Christmas train rides near the Quad Cities'
TR_P = 'There is no Santa train in the Quad Cities this year. The nearest are the North Pole Express in Mount Pleasant, southwest of the Quad Cities, and the Santa Express in Boone, north of Des Moines. Both pages have their dates and seats.'
TRAINS = trains(['mtpleasant', 'boone'], 'Mount Pleasant is the nearer of the two from Davenport; book ahead, since its sales are final.')
BREAK_H = 'Things to do in the Quad Cities with kids December 26 to 30, 2026'
BREAK_P = 'Fejervary&rsquo;s lights run into January, and the Davenport libraries hold a New Year&rsquo;s Eve Eve party on December 30 with a countdown to noon.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the Davenport and Rock Island library programs are an hour or less, and the Fejervary show can be watched from the car with the windows up.'
CALM = auto_calm(E)
NEAR = nb('quad-cities')
HIST = dict(h='The story of Christmas in the Quad Cities',
            lede='Four cities on two sides of the Mississippi share one December: lights in an old city park, a museum full of trains and a rink on the riverfront.',
            steps=[('Fejervary Park', 'Lights to music', 'Davenport Parks and Recreation runs a 15-minute show synced to music every half hour, nightly into January.'),
                   ('Bettendorf', 'Train Mountain', 'The Family Museum sets up its nostalgic holiday windows and a dual train mountain each season.'),
                   ('The riverfront', 'The River&rsquo;s Edge', 'Davenport&rsquo;s riverfront rink hosts Skate with Santa and a Noon Year&rsquo;s Eve glow skate.'),
                   ('2026', 'This year', 'The Putnam Museum&rsquo;s Polar Express Pajama Party runs December 18 to 20.')],
            today=[('Fejervary Holiday Lights', 'Nightly to January 3, 2027, shows every 30 minutes from 5 pm.'), ('Train Mountain', 'Family Museum, Monday to Saturday to December 24.'),
                   ('Skate with Santa', 'The River&rsquo;s Edge, Saturday, December 19, 2 to 4 pm.'), ('Polar Express Pajama Party', 'Putnam Museum, December 18 to 20.'),
                   ('Noon Year&rsquo;s Eve Glow Skate', 'The River&rsquo;s Edge, December 31, 11 am to 1 pm.')],
            kid='At Fejervary Park, count how many times the lights change color in one song.')
HIST_FAQ = [('When are the Fejervary Holiday Lights in Davenport?', 'Nightly from November 28, 2026 to January 3, 2027. A 15-minute show starts every 30 minutes from 5 pm, with the last at 9:30 pm; the music plays on FM 107.5.'),
            ('When is Skate with Santa in Davenport?', 'Saturday, December 19, 2026, 2 to 4 pm at The River&rsquo;s Edge, 700 W River Drive. Admission is $6 plus tax and skate rental is $3.50.'),
            ('Which towns does this guide cover?', 'Davenport and Bettendorf on the Iowa side, and Rock Island across the river in Illinois. Des Moines and Cedar Rapids have their own guides.'),
            ('Is there a Christmas train near the Quad Cities?', 'Not in the Quad Cities this year. The nearest Santa trains are the North Pole Express in Mount Pleasant and the Santa Express in Boone, both on our Iowa train guide.')]
EXTRA_SQL = []
