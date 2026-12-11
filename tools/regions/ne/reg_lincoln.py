from ev_ne_all import pick
from reg_ne_base import NE, G, OMA, LIN, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('lin'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Lincoln town page had 1,587 impressions and 45 clicks at 7.3, the state's
# most searched town page, so Lincoln gets its own guide though it has 14 cards after the recheck (one under the 15-event
# floor; the runbook allows a smaller guide for a big town page with search demand). Its weekend page had 29. By event:
# Zoo Lights Powered by LES (its own page 1,254 impressions, 7 clicks at 7.8) keeps its page (guideSkip); the Nebraska
# Christmas Lights Show (234, 7 clicks at 9.2) and the Lincoln Midwest Ballet Nutcracker (408, 2 clicks at 8.3; "nutcracker
# lincoln ne" 74) may be led. The guide leads with the Nebraska Christmas Lights Show, the weekend page with the Nutcracker.
R = dict(NE, key='lincoln', lat=40.81, lng=-96.70, path=LIN, name='Lincoln',
         short='Lincoln', say='Lincoln', **{'in': 'in Lincoln'},
         h1='Christmas Events in Lincoln for Kids, Families and Couples (2026)',
         seo_title='Lincoln, Nebraska Christmas Events for Kids 2026',
         seo_desc='Christmas events in Lincoln, Nebraska: the Nebraska Christmas Lights Show, the Lincoln Midwest Ballet Nutcracker and free Santa visits, each checked.',
         towns=['Lincoln', 'Raymond'],
         picks=['nebraska-christmas-lights-show-lincoln-ne', 'zoo-lights-powered-by-les-lincoln-ne', 'the-nutcracker-lincoln-midwest-ballet-company-ne',
                'how-the-grinch-stole-christmas-jr-lincoln-ne', 'southpointe-pavilions-visits-with-santa-lincoln-ne', 'santa-fun-run-and-walk-lincoln-ne',
                'soup-with-santa-at-james-arthur-vineyards-raymond-ne', 'cookies-with-santa-lincoln-ne', 'santa-milk-and-cookies-at-miracle-at-robbers-cave-lincoln-ne',
                'storytime-with-santa-lincoln-ne', 'candy-cane-course-lincoln-ne', 'make-believe-midnight-lincoln-ne'],
         nb=[(OMA, 'Omaha'), (STATE, 'Nebraska')],
         faq_events=['nebraska-christmas-lights-show-lincoln-ne', 'zoo-lights-powered-by-les-lincoln-ne', 'the-nutcracker-lincoln-midwest-ballet-company-ne',
                     'southpointe-pavilions-visits-with-santa-lincoln-ne', 'santa-fun-run-and-walk-lincoln-ne', 'soup-with-santa-at-james-arthur-vineyards-raymond-ne'])

LEDE = ('Lincoln keeps its biggest Christmas lights on the north and south edges of town. The Nebraska Christmas Lights Show at the Sandhills Global Event Center has turned into a walk-through village of more than a million lights this year, open to December 27, and Zoo Lights fills the Lincoln Children&rsquo;s Zoo with a 140-foot light tunnel and train rides to December 30. '
        'Saturday, December 12 is the full day: a two-mile Santa Fun Run from the Railyard at 9, Cookies with Santa at Makit Takit at 1, and the Lincoln Midwest Ballet Nutcracker at the Lied Center at 2 and 7. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'An evening at <a href="/christmas-events/zoo-lights-powered-by-les-lincoln-ne">Zoo Lights</a>, ideally a Tuesday for the LES Energy Night extras.'),
       ('With the grandparents and cousins', 'The Saturday matinee of <a href="/christmas-events/the-nutcracker-lincoln-midwest-ballet-company-ne">The Nutcracker</a> at the Lied Center.'),
       ('Just the two of us', 'A slow walk through the <a href="/christmas-events/nebraska-christmas-lights-show-lincoln-ne">Nebraska Christmas Lights Show</a> village on a weeknight.')]
HOW_H = 'How we&rsquo;d plan a Lincoln Christmas with this guide'
HOW = ['<strong><a href="#find">Start with the weekend you have</a></strong>. Most Santa visits here are Friday to Sunday only, so we would line up one Santa, one show and one set of lights per weekend.',
       '<strong>Open a card</strong> for its hours, prices, ages, a map and our note. Free means the organizer says free; a card with no price says so.',
       '<strong>Book the indoor things first.</strong> The Nutcracker, the Grinch at the Playhouse and the Children&rsquo;s Museum day camp have fixed seats or spots; the lights can wait for a clear night.']
BIG_P = 'Twelve we would plan a Lincoln December around, from the zoo&rsquo;s light tunnel to a soup lunch with Santa at a Raymond winery. Each date comes from its organizer; open a card for prices and our note.'
FOUND_WHERE = 'in Lincoln and Raymond'
DAYS_H = 'Our perfect Christmas day in Lincoln, three ways'
DAYS_P = 'A Saturday of Santa with our kids, a ballet afternoon with the whole family, and a night of lights for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A Santa run, then cookies', lede='Saturday, December 12, Lincoln.',
      stops=[('9 am', 'santa-fun-run-and-walk-lincoln-ne', 'Santa Fun Run and Walk', 'Two untimed miles from the Railyard in matching Santa suits; kids&rsquo; suits come with registration.'),
             ('1 pm', 'cookies-with-santa-lincoln-ne', 'Cookies with Santa', 'Makit Takit on Normal Blvd: a Santa photo, cookie decorating and an ornament, $30 a person.')],
      x=f'Rather keep it free? <a href="#{cid("southpointe-pavilions-visits-with-santa-lincoln-ne")}" data-card="">Santa at SouthPointe Pavilions</a> is in from 1 to 8 pm the same Saturday.'),
 dict(k='family', who='With the whole family', ti='The Nutcracker and the zoo lights', lede='Sunday, December 13, Lincoln.',
      stops=[('2 pm', 'the-nutcracker-lincoln-midwest-ballet-company-ne', 'The Nutcracker', 'The Sunday matinee at the Lied Center, the last show of the run.'),
             ('Evening', 'zoo-lights-powered-by-les-lincoln-ne', 'Zoo Lights', 'The light tunnel, the 40-foot tree and a holiday train ride at the Children&rsquo;s Zoo.')],
      x=f'Older kids in the group? <a href="#{cid("how-the-grinch-stole-christmas-jr-lincoln-ne")}" data-card="">How the Grinch Stole Christmas JR</a> closes at the Lincoln Community Playhouse the same weekend.'),
 dict(k='couple', who='Just the two of us', ti='Lunch with Santa, lights after dark', lede='Saturday, December 19, Raymond and Lincoln.',
      stops=[('Noon', 'soup-with-santa-at-james-arthur-vineyards-raymond-ne', 'Soup With Santa', 'James Arthur Vineyards, free admission, a soup lunch for charity and live music in the afternoon.'),
             ('Evening', 'nebraska-christmas-lights-show-lincoln-ne', 'Nebraska Christmas Lights Show', 'The walk-through village at the Sandhills Global Event Center; dress for the cold.')],
      x=f'Earlier in the week? <a href="#{cid("santa-milk-and-cookies-at-miracle-at-robbers-cave-lincoln-ne")}" data-card="">Santa Milk and Cookies at Robber&rsquo;s Cave</a> is on Sunday, December 20, $7 a person.'),
]
TR_H = 'Christmas train rides near Lincoln'
TR_P = 'Lincoln has no Santa train of its own this year; the closest holiday train rides are the little trains inside Zoo Lights. Stuhr Museum&rsquo;s North Pole Express in Grand Island ran in November.'
TRAINS = trains('Santa trains near Lincoln', 'The ride pages have the dates and prices.')
BREAK_H = 'Things to do in Lincoln with kids December 26 to 31, 2026'
BREAK_P = 'The lights show runs to December 27 and Zoo Lights to December 30, and the Lincoln Children&rsquo;s Museum closes the year with Make Believe Midnight on December 31, a New Year&rsquo;s countdown for kids that ends by 2 pm.'
BREAK = auto_break(E)
CALM_P = 'For a gentler outing, the Lincoln Children&rsquo;s Museum keeps Storytime With Santa inside its regular Saturday hours, and Santa at SouthPointe is a short, free hello with no ticket.'
CALM = [('Small and short', [('storytime-with-santa-lincoln-ne', 'inside the museum&rsquo;s Saturday hours, no extra ticket.'),
                             ('southpointe-pavilions-visits-with-santa-lincoln-ne', 'a free hello, Friday to Sunday.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Lincoln',
            lede='Nebraska&rsquo;s capital keeps a compact Christmas: a zoo in the middle of town, a big lights show at the event center on the north side, and a ballet company that has danced The Nutcracker for decades.',
            steps=[('Decades', 'The Nutcracker', 'The Lincoln Midwest Ballet Company brings its Nutcracker to the Lied Center every December.'),
                   ('The zoo', 'Zoo Lights', 'The Lincoln Children&rsquo;s Zoo lights a 140-foot cathedral tunnel and more than 30 animal silhouettes, powered by Lincoln Electric System.'),
                   ('North Lincoln', 'Nebraska Christmas Lights Show', 'More than a million lights set to music at the Sandhills Global Event Center.'),
                   ('2026', 'This year', 'The lights show becomes a walk-through Christmas village with ten themed rooms.')],
            today=[('Nebraska Christmas Lights Show', 'To December 27.'), ('Zoo Lights', 'To December 30, evenings.'),
                   ('The Nutcracker', 'December 12 and 13 at the Lied Center.'), ('Santa at SouthPointe', 'Friday to Sunday to December 20, free.'),
                   ('Santa Fun Run and Walk', 'Saturday, December 12, 9 am.')],
            kid='At Zoo Lights, count the lit animal silhouettes on the way through, then find the 40-foot tree.')
HIST_FAQ = [('When is the Nebraska Christmas Lights Show in 2026?', 'From November 19 to December 27, 2026, at the Sandhills Global Event Center, 4100 N 84th Street in Lincoln. This year it is a walk-through: you park and follow a lit trail into a Christmas village. Tickets and nightly hours are on the show&rsquo;s own site.'),
            ('When is Zoo Lights in Lincoln?', 'Evenings from November 20 to December 30, 2026, at the Lincoln Children&rsquo;s Zoo, 1222 S 27th Street. Tickets are sold through the zoo, and Tuesdays are LES Energy Nights.'),
            ('Which towns does this guide cover?', 'Lincoln and Raymond. Omaha has its own guide, and our Nebraska page covers Grand Island, Kearney, North Platte, Fremont and Nebraska City.'),
            ('Is there a Christmas train near Lincoln?', 'Zoo Lights includes holiday train rides at the Children&rsquo;s Zoo. Stuhr Museum&rsquo;s North Pole Express in Grand Island ran in November this year; our Nebraska train guide lists the rest.')]
EXTRA_SQL = []
