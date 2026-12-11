from ev_in_all import pick
from reg_in_base import IN, G, INDY, LOU, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# Evansville (Indiana pass 3, Dec 10 2026; docs/indiana-regions.md "Pass 3"). Matt approved a guide of its own at 18:43. After
# the Dec 10 evening host recheck the city has 8 cards (2 free) from December 11; the Oaklyn library's Polar Express party is
# cancelled and the parade, Peppermint Pops, the Santa Run, Winterfest and most library Santa hours are already over. Under the
# 12-card line: built because Matt decided it, for the Evansville town page (720 impressions, 26 clicks at 7.2 in 28 days, the
# most searched Indiana town page left on the state guide). Evansville keeps Central Time (ev_in_all.CENTRAL).
E = pick('ev'); cid = cid_for(E)
EVV = G.format('evansville')

# Search Console (GW, 28 days to Dec 10 2026): "evansville christmas parade 2026" (147 at 6.2, 3 clicks) and "evansville santa
# run" (34) go to event pages for events that are over. "fantasy of lights evansville" (41 at 7.0, no clicks) sits on Ritzy's
# own page, weakly, so the guide leads with the Fantasy of Lights as the city's one event still running into January; the
# weekend page leads with Santa Land (December 12, 13, 19 and 20). "nutcracker evansville" (21) stays with Ballet Indiana's
# page as a query. The state guide no longer leads with any Evansville event (its guideSkip has both).
R = dict(IN, key='evansville-area', lat=37.97, lng=-87.56, path=EVV, name='Evansville',
         short='Evansville', say='Evansville', **{'in': 'in Evansville'}, tz='America/Chicago', off='-06:00',
         h1='Christmas Events in Evansville for Kids, Families and Couples (2026)',
         seo_title='Evansville Christmas Events 2026: Fantasy of Lights, Santa Land',
         seo_desc='Christmas in Evansville for kids: Ritzy’s Fantasy of Lights to January 1, free Santa Land at Acorn Plaza, The Nutcracker and Elf at the museum.',
         towns=['Evansville'],
         picks=['ritzys-fantasy-of-lights-evansville-in', 'santa-land-evansville-in', 'ballet-indiana-presents-the-nutcracker-evansville-in',
                'movies-at-the-museum-elf-evansville-in', 'evansville-thunderbolts-hockey-grinch-night-and-free-kid-friday-in', 'ccde-nutcracker-evansville-in',
                'stories-with-santa-at-evpl-east-evansville-in', 'stories-with-santa-at-evpl-mccollough-evansville-in'],
         nb=[(STATE, 'Indiana'), (G.format('southern-indiana'), 'Clarksville and Southern Indiana'), (LOU, 'Louisville'), (INDY, 'Indianapolis')],
         faq_events=['ritzys-fantasy-of-lights-evansville-in', 'santa-land-evansville-in', 'ballet-indiana-presents-the-nutcracker-evansville-in',
                     'movies-at-the-museum-elf-evansville-in', 'evansville-thunderbolts-hockey-grinch-night-and-free-kid-friday-in', 'stories-with-santa-at-evpl-mccollough-evansville-in'],
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in Evansville is below; '
                     'the rest of the state, from Kokomo to Northwest Indiana, is in our <a href="' + STATE + '">Indiana Christmas events guide</a>.</p>'))

LEDE = ('Evansville&rsquo;s December runs on its river town institutions. Ritzy&rsquo;s Fantasy of Lights fills Garvin Park on North Main Street every night to New Year&rsquo;s Day, more than 90 lit displays you see from the car, and the West Side Nut Club hands out free Santa photos, cocoa and cookies at Acorn Plaza on two weekends. '
        'Downtown, Ballet Indiana dances The Nutcracker at the Victory Theatre, the Thunderbolts play a Grinch Night at the Ford Center, and the museum on Riverside Drive shows Elf in its planetarium. '
        'Every event here was checked on its host&rsquo;s own page, and the parade, the Santa Run and the other early December events that are already over are off the page.')
WHO = [('With our kids', '<a href="/christmas-events/santa-land-evansville-in">Santa Land</a> on a weekend afternoon, then the drive through Garvin Park after dark.'),
       ('With the grandparents and cousins', 'A morning showing of <a href="/christmas-events/movies-at-the-museum-elf-evansville-in">Elf in the museum&rsquo;s planetarium</a> on December 19, every age in one row.'),
       ('Just the two of us', 'The 7 pm <a href="/christmas-events/ballet-indiana-presents-the-nutcracker-evansville-in">Nutcracker at the Victory Theatre</a> on Saturday, December 12.')]
HOW_H = 'How we&rsquo;d plan an Evansville Christmas with this guide'
HOW = ['<strong><a href="#find">Start with the weekends.</a></strong> Santa Land is only on December 12, 13, 19 and 20, from 3 to 6 pm, so we would build those Saturdays and Sundays around it and leave the lights for after dark.',
       '<strong>Open a card</strong> for its times, cost, ages, a map and our note. Free means the host says free; &ldquo;no price listed&rdquo; means the host did not say. Times are Central.',
       '<strong>Keep a weeknight for Garvin Park.</strong> Ritzy&rsquo;s Fantasy of Lights runs every night to January 1, and Sunday to Thursday it is open until 9, so a school night works as well as a weekend.']
BIG_P = 'Eight we would plan an Evansville December around, from the Garvin Park lights to a Grinch Night on the ice. The dates come from each host; open a card for prices and our note.'
FOUND_WHERE = 'in Evansville'
DAYS_H = 'Our Christmas days in Evansville, three ways'
DAYS_P = 'Santa and the lights with our kids, a museum morning with the whole family, and the ballet for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Free Santa photos, then a drive through the lights', lede='Saturday, December 12, Evansville.',
      stops=[('3 pm', 'santa-land-evansville-in', 'Santa Land', 'The West Side Nut Club&rsquo;s free Santa photos, hot chocolate and cookies at Acorn Plaza, 3 to 6 pm.'),
             ('After dark', 'ritzys-fantasy-of-lights-evansville-in', 'Ritzy&rsquo;s Fantasy of Lights', '$7 a car for more than 90 lit displays in Garvin Park, open until 10 on Saturdays.')],
      x=f'Rather a show? <a href="#{cid("ballet-indiana-presents-the-nutcracker-evansville-in")}" data-card="">Ballet Indiana&rsquo;s Nutcracker</a> plays the Victory Theatre at 2 pm.'),
 dict(k='family', who='With the whole family', ti='Elf in the planetarium and Santa on the plaza', lede='Saturday, December 19, Evansville.',
      stops=[('11:30 am', 'movies-at-the-museum-elf-evansville-in', 'Movies at the Museum: Elf', 'The Koch Immersive Theater and Planetarium; matinees are $7 adults, $5 youth.'),
             ('3 pm', 'santa-land-evansville-in', 'Santa Land', 'Back to Acorn Plaza for its last weekend, free.')],
      x=f'The night before? The Thunderbolts&rsquo; <a href="#{cid("evansville-thunderbolts-hockey-grinch-night-and-free-kid-friday-in")}" data-card="">Grinch Night</a> is a Free Kid Friday at the Ford Center, box office only.'),
 dict(k='couple', who='Just the two of us', ti='The Nutcracker downtown, then the lights', lede='Saturday, December 12, downtown Evansville. We&rsquo;d book the sitter early.',
      stops=[('7 pm', 'ballet-indiana-presents-the-nutcracker-evansville-in', 'The Nutcracker', 'Ballet Indiana at the Victory Theatre on Main Street; tickets through the theatre.'),
             ('After', 'ritzys-fantasy-of-lights-evansville-in', 'Ritzy&rsquo;s Fantasy of Lights', 'Garvin Park stays open until 10 on Friday and Saturday nights.')],
      x=f'Friday instead? The <a href="#{cid("ccde-nutcracker-evansville-in")}" data-card="">CCDE Nutcracker</a> is at the Aiken Theatre on December 11 and 12.'),
]
TR_H = 'Christmas train rides near Evansville'
TR_P = 'The nearest Santa train is The Polar Express at French Lick, about two hours northeast. Its page and every other Indiana ride are on our train guide.'
TRAINS = trains(['frenchlick', 'snowfall'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Evansville with kids December 26 to 30, 2026'
BREAK_P = 'Ritzy&rsquo;s Fantasy of Lights stays on in Garvin Park every night to January 1.'
BREAK = auto_break(E)
CALM_P = 'The library&rsquo;s Stories with Santa hours are short and small, and the Fantasy of Lights is seen from your own car.'
CALM = auto_calm(E) + [('From the car', [('ritzys-fantasy-of-lights-evansville-in', 'a drive-through show; little ones can stay in their car seats.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Evansville',
            lede='Evansville keeps a Christmas built by its service clubs and charities: lights that raise money for Easterseals, and a Santa the Nut Club has hosted on the west side for years.',
            steps=[('Garvin Park', 'Ritzy&rsquo;s Fantasy of Lights', 'A drive-through show of more than 90 lit displays that benefits Easterseals.'),
                   ('Acorn Plaza', 'Santa Land', 'The West Side Nut Club&rsquo;s free Santa photos, cocoa and cookies, with characters for the kids.'),
                   ('Downtown', 'The Nutcracker', 'Ballet Indiana dances three performances at the Victory Theatre on Main Street.'),
                   ('2026', 'This year', 'The museum shows Elf five times on December 19 in its Koch Immersive Theater and Planetarium.')],
            today=[('Ritzy&rsquo;s Fantasy of Lights', 'Nightly to January 1, 2027.'), ('Santa Land', 'December 12, 13, 19 and 20, 3 to 6 pm.'),
                   ('The Nutcracker', 'Victory Theatre, December 12 and 13.'), ('Grinch Night', 'Ford Center, Friday, December 18, 7 pm.'),
                   ('Movies at the Museum: Elf', 'Saturday, December 19.')],
            kid='In Garvin Park, pick a favorite display before you reach the end, then see if anyone in the car picked the same one.')
HIST_FAQ = [('When is Ritzy&rsquo;s Fantasy of Lights in 2026?', 'Nightly from November 26, 2026 to January 1, 2027 in Garvin Park on North Main Street, 5 to 9 pm Sunday to Thursday and 5 to 10 pm on Friday and Saturday. It is $7 a car for up to six people.'),
            ('When is Santa Land in Evansville?', 'Saturday and Sunday, December 12 and 13 and December 19 and 20, 2026, from 3 to 6 pm at Acorn Plaza, 10th and Franklin Street. The West Side Nut Club says everything is free, photo with Santa included.'),
            ('Which areas does this guide cover?', 'Evansville. Clarksville, New Albany and Jeffersonville have our Southern Indiana guide, and Kokomo, Lafayette, Bloomington and the rest of the state are on our Indiana guide.'),
            ('Is there a Christmas train near Evansville?', 'The nearest is The Polar Express from French Lick, about two hours northeast, running to December 23. Our Indiana train guide has every ride.')]
EXTRA_SQL = []
