from ev_mn_all import pick
from reg_mn_base import MN, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('sm'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the south metro is searched by town and by its light shows. Town pages:
# Lakeville 203 impressions (14 clicks), Cottage Grove 141 (7), Eagan 140 (12), Bloomington 124 (6), Burnsville 69,
# Inver Grove Heights 28; queries "eagan tree lighting 2026" 69 (past), "trista lights at severs" 60, "shakopee light show" 13.
# Event pages: Trista Lights 496 impressions, 3 clicks at 8.9 (past position 8: a guide may lead with it); Santa Claus Is
# Coming to the Zoo 135 and 11 clicks at 5.4 and the Farmington parade (past) keep their own pages (guideSkip).
# "Bloomington" is also a town in Illinois and Indiana, so the title leads with "Eagan" (more clicks on its town page);
# the guide leads with Trista Lights in Shakopee, the weekend page with Christmas in the Village at Dakota City.
R = dict(MN, key='south-metro', lat=44.75, lng=-93.2, path=G.format('south-metro'), name='Eagan, Bloomington and the South Metro',
         short='Eagan', say='Eagan, Bloomington and the South Metro', **{'in': 'in Eagan, Bloomington and the South Metro'},
         h1='Christmas Events in Eagan, Bloomington and the South Metro for Kids, Families and Couples (2026)',
         seo_title='Eagan, Bloomington and South Metro Christmas Events 2026',
         seo_desc='Christmas events in Eagan, Bloomington, Burnsville, Shakopee and Hastings: Trista Lights, Magic of Lights at Viking Lakes and the Holiday Train, each checked.',
         towns=['Eagan', 'Bloomington', 'Burnsville', 'Apple Valley', 'Lakeville', 'Farmington', 'Rosemount', 'Inver Grove Heights', 'South St. Paul',
                'Hastings', 'Cottage Grove', 'Shakopee'],
         picks=['trista-lights-at-severs-drive-thru-holiday-light-show-shakopee-mn', 'magic-of-lights-at-viking-lakes-eagan-mn', 'christmas-in-the-village-at-dakota-city-heritage-village-farmington-mn',
                'santa-claus-is-coming-to-the-zoo-at-minnesota-zoo-apple-valley-mn', 'the-santa-experience-at-mall-of-america-bloomington-mn',
                'twin-cities-ballet-a-minnesota-nutcracker-at-the-ames-center-burnsville-mn', 'cpkc-holiday-train-at-depot-park-in-hastings-mn',
                'cpkc-holiday-train-at-cottage-grove-mn', 'christmas-celebration-at-the-pond-house-bloomington-mn', 'bloomington-winter-lights-tour-mn',
                'meet-santa-at-the-tru180-showroom-in-burnsville-mn', 'skate-with-santa-at-doug-woog-arena-south-st-paul-mn'],
         nb=nb('south-metro'),
         faq_events=['trista-lights-at-severs-drive-thru-holiday-light-show-shakopee-mn', 'magic-of-lights-at-viking-lakes-eagan-mn', 'christmas-in-the-village-at-dakota-city-heritage-village-farmington-mn',
                     'cpkc-holiday-train-at-depot-park-in-hastings-mn', 'santa-claus-is-coming-to-the-zoo-at-minnesota-zoo-apple-valley-mn', 'twin-cities-ballet-a-minnesota-nutcracker-at-the-ames-center-burnsville-mn'])

LEDE = ('South of the river, the big December nights are drive-thru light shows. Trista Lights at Sever&rsquo;s in Shakopee is a two-mile route open every night to January 3, and Magic of Lights fills more than a mile of Viking Lakes in Eagan to January 2. '
        'Saturday, December 12 is the busiest day here: breakfasts with Santa in Lakeville, Inver Grove Heights and South St. Paul, Santa on a fire truck through Rosemount, a free Christmas at the Pond House in Bloomington, Christmas in the Village at the Dakota County Fairgrounds, and the CPKC Holiday Train in Hastings at 8:45 pm before it reaches Cottage Grove on Sunday. '
        'Every event was checked on its organizer&rsquo;s page, and past dates are off the list.')
WHO = [('With our kids', 'Santa outside the Gift Shop at the <a href="/christmas-events/santa-claus-is-coming-to-the-zoo-at-minnesota-zoo-apple-valley-mn">Minnesota Zoo</a> on a Saturday morning, included with a Zoo ticket.'),
       ('With the grandparents and cousins', 'One car through <a href="/christmas-events/trista-lights-at-severs-drive-thru-holiday-light-show-shakopee-mn">Trista Lights</a> in Shakopee, priced by the vehicle, so everyone rides for one ticket.'),
       ('Just the two of us', 'An evening of <a href="/christmas-events/twin-cities-ballet-a-minnesota-nutcracker-at-the-ames-center-burnsville-mn">A Minnesota Nutcracker</a> at the Ames Center in Burnsville.')]
HOW_H = 'How we&rsquo;d plan a south metro Christmas with this guide'
HOW = ['<strong><a href="#find">Narrow it by town</a></strong>. Bloomington, Eagan and Burnsville sit along I-35 and the river, Apple Valley, Lakeville, Rosemount and Farmington are farther south, and Hastings and Cottage Grove are east on Highway 61.',
       '<strong>Open a card</strong> for times, cost, ages, a map and our tip. A card says free only when its host does.',
       '<strong>Buy light show tickets by the night.</strong> Trista Lights is cheapest on Tuesdays and Magic of Lights sells weekday tickets for Monday to Thursday, so a school night is the thrifty choice.']
BIG_P = 'Twelve south metro picks for December, from the light shows in Shakopee and Eagan to a lamplit village in Farmington. Every date is the organizer&rsquo;s; open a card for prices and our note.'
FOUND_WHERE = 'in Eagan, Bloomington, Burnsville, Shakopee and Hastings'
DAYS_H = 'Our perfect Christmas day in Eagan and Bloomington, three ways'
DAYS_P = 'A Saturday of Santa stops with our kids, a village evening with the whole family, and a ballet and light show for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa at the Zoo, then the Pond House', lede='Saturday, December 12, Apple Valley and Burnsville.',
      stops=[('10:30 am', 'santa-claus-is-coming-to-the-zoo-at-minnesota-zoo-apple-valley-mn', 'Santa at the Minnesota Zoo', 'Outside the Gift Shop until noon, included with Zoo admission.'),
             ('After lunch', 'christmas-celebration-at-the-pond-house-bloomington-mn', 'Christmas Celebration at the Pond House', 'Free, 1 to 4 pm, with paper star ornaments to make.')],
      x=f'Earlier start? <a href="#{cid("meet-santa-at-the-tru180-showroom-in-burnsville-mn")}" data-card="">Meet Santa at the Tru180 showroom</a> in Burnsville is free, 10 am to 1 pm, with registration.'),
 dict(k='family', who='With the whole family', ti='A lamplit village and the Holiday Train', lede='Saturday, December 12, Farmington and Hastings.',
      stops=[('3 pm', 'christmas-in-the-village-at-dakota-city-heritage-village-farmington-mn', 'Christmas in the Village', 'Dakota City Heritage Village, 3 to 8 pm; $5 cash, under 5 free.'),
             ('8:45 pm', 'cpkc-holiday-train-at-depot-park-in-hastings-mn', 'CPKC Holiday Train in Hastings', 'Depot Park; free, bring a food or cash donation.')],
      x=f'Rather Sunday? The <a href="#{cid("cpkc-holiday-train-at-cottage-grove-mn")}" data-card="">Holiday Train in Cottage Grove</a> arrives at 5:15 pm on December 13.'),
 dict(k='couple', who='Just the two of us', ti='A Nutcracker, then the lights', lede='Friday, December 11, Burnsville and Eagan. We&rsquo;d book the sitter early.',
      stops=[('7 pm', 'twin-cities-ballet-a-minnesota-nutcracker-at-the-ames-center-burnsville-mn', 'A Minnesota Nutcracker', 'Twin Cities Ballet at the Ames Center.'),
             ('After', 'magic-of-lights-at-viking-lakes-eagan-mn', 'Magic of Lights at Viking Lakes', 'Open to 10 pm on Fridays; a mile of lights from the car.')],
      x=f'Another night? <a href="#{cid("trista-lights-at-severs-drive-thru-holiday-light-show-shakopee-mn")}" data-card="">Trista Lights</a> is $15 a car on Tuesdays, except December 22.'),
]
TR_H = 'Christmas train rides near Eagan and Bloomington'
TR_P = 'The CPKC Holiday Train stops in Hastings on December 12 and Cottage Grove on December 13, both free. For a ride, Santa&rsquo;s Train Shop at the Jackson Street Roundhouse in St. Paul is about 20 minutes north of Eagan.'
TRAINS = trains('Santa trains near the south metro', ['trainshop', 'nighttrains'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Eagan and Bloomington with kids December 26 to 30, 2026'
BREAK_P = 'Both light shows stay open after Christmas: Magic of Lights to January 2 and Trista Lights to January 3. Eagan&rsquo;s Noon-Years Eve Dance Party is the morning of December 31.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the Pond House celebration is a drop-in afternoon, and both light shows are seen from your own car.'
CALM = auto_calm(E) or [('Small and short', [('christmas-celebration-at-the-pond-house-bloomington-mn', 'a drop-in afternoon at a historic house, with no registration.'),
                                             ('skate-with-santa-at-doug-woog-arena-south-st-paul-mn', 'an hour and a half on the ice with Santa.')])]
NEAR = nb('south-metro')
HIST = dict(h='The story of Christmas in the south metro',
            lede='The south metro&rsquo;s Christmas mixes the very old and the very new: the historic Pond House in Bloomington and a rebuilt village in Farmington beside light shows that are new every year.',
            steps=[('Bloomington', 'The Pond House', 'Costumed interpreters play Agnes and Rev. Pond and read from their era at the historic house.'),
                   ('Farmington', 'Dakota City Heritage Village', 'The village at the Dakota County Fairgrounds opens its decorated buildings, with carolers and horse-drawn trolley rides.'),
                   ('Shakopee', 'Trista Lights', 'Sever&rsquo;s two-mile drive-thru show, which its host says has triple the lights this year.'),
                   ('2026', 'This year', 'The CPKC Holiday Train ends its December 12 run in Hastings at 8:45 pm.')],
            today=[('Trista Lights', 'Nightly to January 3, 5 to 10 pm, last entry 9.'), ('Magic of Lights', 'Viking Lakes, nightly to January 2 from 5:30 pm.'),
                   ('Christmas in the Village', 'Farmington, December 12 and 13.'), ('CPKC Holiday Train', 'Hastings December 12, Cottage Grove December 13.'),
                   ('Santa at the Zoo', 'Saturdays December 12 and 19, 10:30 am to noon.')],
            kid='In Dakota City, look for the G-scale model train in the library, then count the cars as it goes around.')
HIST_FAQ = [('When is Trista Lights at Sever&rsquo;s open in 2026?', 'Every night from November 26, 2026 to January 3, 2027, 5 to 10 pm, with last entry at 9 pm. Tickets are bought ahead by the vehicle: $15 on Tuesdays and $25 to $35 on other nights for a standard vehicle.'),
            ('When is Magic of Lights at Viking Lakes?', 'Nightly from November 26, 2026 to January 2, 2027 from 5:30 pm, closing at 9 pm Sunday to Thursday and 10 pm on Fridays and Saturdays. It is a drive-through show of more than a mile in Eagan.'),
            ('Which towns does this guide cover?', 'Eagan, Bloomington, Richfield, Burnsville, Apple Valley, Lakeville, Farmington, Rosemount, Inver Grove Heights, South St. Paul, West St. Paul, Hastings, Cottage Grove, Shakopee, Savage, Prior Lake and Edina. Minneapolis and Saint Paul have their own guides.'),
            ('When does the Holiday Train stop in the south metro?', 'Saturday, December 12, 2026 at 8:45 pm at Depot Park in Hastings, and Sunday, December 13 at 5:15 pm in Cottage Grove, at 7064 West Point Douglas Road. Both stops are free; bring a food or cash donation.')]
EXTRA_SQL = []
