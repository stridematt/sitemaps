from ev_la_all import pick
from reg_la_base import LA, G, NAMES, CITY, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: Natchitoches and Cane River, Monroe and Ruston along I-20, Sabine Parish (Many) and Alexandria, none of
# them at the 15-event floor (Natchitoches 9 with the Timber Ridge card, Monroe and Ruston 6), plus the Holiday Light Safari
# at the Alexandria Zoo (a new event page; the Alexandria town page had 385 impressions and no live events), and the lead
# events of the New Orleans, Baton Rouge and Shreveport city guides and the two region guides (the same cards, the same
# checks). Its title, H1 and weekend page count every guide in the state through the weekend pool.
E = pick('la')
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): /christmas-events/louisiana had 514 impressions (27 clicks at 6.7). Statewide
# queries are Christmas trains ("polar express louisiana" 218, "polar express train ride louisiana" 85), which belong to the
# Louisiana train guide (10,614 impressions, 302 clicks) and the New Orleans Polar Express ride page (7,549). The famous
# events keep their own pages (guideSkip): Celebration in the Oaks (1,089 at 8.0, 12 clicks), Louisiana Lights (730 at 8.5),
# Baton Rouge Zoo Lights (509 at 8.3), Timber Ridge (146, 18 clicks at 5.2), the Cane River Kids Christmas Village (93, 30
# clicks at 3.7), the Ruston cookie crawl (171, 18 clicks at 4.8), the Monroe parade (past). The Natchitoches Festival of
# Lights page sits at 9.1 (503 impressions, 3 clicks), so the guide may lead with it; the weekend page leads with the
# Alexandria Zoo's Holiday Light Safari.
NAV = dict(G=G, state='Louisiana',
           regions=[('new-orleans', CITY['new-orleans'], 'New Orleans, Metairie, Kenner, the West Bank, Chalmette and the River Parishes', []),
                    ('baton-rouge', CITY['baton-rouge'], 'Baton Rouge, Denham Springs, Central and Zachary', []),
                    ('shreveport', CITY['shreveport'], 'Shreveport, Bossier City, Haughton, Greenwood and Minden', []),
                    ('northshore', NAMES['northshore'], 'Slidell, Mandeville, Covington, Madisonville, Hammond and Bogalusa', []),
                    ('acadiana', NAMES['acadiana'], 'Lafayette, New Iberia, Morgan City, Houma, Thibodaux and Lake Charles', [])],
           here=['Natchitoches', 'Many', 'Alexandria', 'Ruston', 'Monroe'],
           here_name='Natchitoches, Alexandria, Ruston and Monroe',
           weekend='/louisiana-events/best-christmas-activities/this-weekend',
           intro='Rally splits Louisiana into five guides and this page. Pick your part of the state: each guide has every event we checked there, and its weekend page shows what is on this Saturday and Sunday.',
           foot='')
R = dict(LA, key='louisiana', lat=31.0, lng=-92.0, path=STATE, name='Louisiana',
         short='Louisiana', say='Louisiana', around='across Louisiana', area='Louisiana', state=True, nav=NAV, **{'in': 'in Louisiana'},
         h1='Christmas Events in Louisiana for Kids, Families and Couples (2026)',
         seo_title='Louisiana Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Louisiana: the Natchitoches Festival of Lights, the Alexandria Zoo light safari, Lincoln Lights Up the Pines and every guide&rsquo;s biggest events.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in '
                     + f'<a href="{G.format("new-orleans")}">New Orleans</a>, <a href="{G.format("baton-rouge")}">Baton Rouge</a>, <a href="{G.format("shreveport")}">Shreveport</a>, '
                     + f'<a href="{G.format("northshore")}">Slidell, Mandeville and the Northshore</a> and <a href="{G.format("acadiana")}">Lafayette and Acadiana</a>.</p>'),
         towns=['Natchitoches', 'Many', 'Alexandria', 'Ruston', 'Monroe', 'New Orleans', 'Kenner', 'Baton Rouge', 'Shreveport', 'Greenwood', 'Mandeville', 'Madisonville', 'Lafayette', 'Golden Meadow'],
         picks=['natchitoches-christmas-festival-of-lights-la', 'holiday-light-safari-at-the-alexandria-zoo-la', 'lighted-boat-parade-on-cane-river-natchitoches-la',
                'lincoln-lights-up-the-pines-at-lincoln-parish-park-ruston-la', 'coca-cola-christmas-truck-night-monroe-la', 'santa-claus-house-natchitoches-la',
                'celebration-in-the-oaks-new-orleans-la', 'louisiana-lights-baton-rouge-la', 'christmas-in-roseland-at-the-american-rose-center-shreveport-la',
                'noel-acadien-au-village-lafayette-la', 'merry-madisonville-twinkle-on-the-tchefuncte-lighted-boat-parade-la', 'nola-christmasfest-new-orleans-la'],
         nb=[(G.format(k), n) for k, n in list(CITY.items()) + list(NAMES.items())],
         faq_events=['natchitoches-christmas-festival-of-lights-la', 'holiday-light-safari-at-the-alexandria-zoo-la', 'lighted-boat-parade-on-cane-river-natchitoches-la',
                     'lincoln-lights-up-the-pines-at-lincoln-parish-park-ruston-la', 'coca-cola-christmas-truck-night-monroe-la', 'santa-claus-house-natchitoches-la'])

LEDE = ('Up the middle of Louisiana, Christmas is one old river town and a string of smaller lights. Natchitoches holds its 100th Christmas Festival this year, with more than 300,000 lights and 100 set pieces along Cane River Lake to January 6, a lighted boat parade on Saturday, December 12, fireworks on December 19 and 26, and Santa Claus House free most evenings to December 23. '
        'In Alexandria the zoo reopens after dark as the Holiday Light Safari on select nights to December 26, Lincoln Parish Park near Ruston runs its drive-through lights on December 10 to 12, and Monroe&rsquo;s Biedenharn parks the Coca-Cola Christmas truck outside on December 16. '
        'The biggest events from our New Orleans, Baton Rouge, Shreveport, Northshore and Acadiana guides are here too. We checked every one on its host&rsquo;s own page, and anything already over is gone.')
WHO = [('With our kids', 'A weeknight on the Natchitoches riverbank for the <a href="/christmas-events/natchitoches-christmas-festival-of-lights-la">Festival of Lights</a>, with a stop at the free <a href="/christmas-events/santa-claus-house-natchitoches-la">Santa Claus House</a>.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/holiday-light-safari-at-the-alexandria-zoo-la">Holiday Light Safari</a> at the Alexandria Zoo, a lights walk with a train ride and Santa, $10 a person.'),
       ('Just the two of us', 'The drive through <a href="/christmas-events/lincoln-lights-up-the-pines-at-lincoln-parish-park-ruston-la">Lincoln Lights Up the Pines</a>, three miles of lights in Lincoln Parish Park, $15 a car.')]
HOW_H = 'How we&rsquo;d plan a Louisiana Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Natchitoches and Alexandria are about an hour apart on I-49, and Ruston and Monroe 30 minutes apart on I-20, so we would give each pair its own day.',
       '<strong>Pick your Natchitoches night with care.</strong> The riverbank is free Sunday to Friday and costs $20 a person after 1 pm on festival Saturdays (children 6 and under free), so a weeknight is the easy way in with little ones.',
       '<strong>Use the other guides.</strong> New Orleans, Baton Rouge, Shreveport, the Northshore and Acadiana have guides of their own with every event there; this page carries the biggest of them.']
BIG_P = 'Twelve to build a Louisiana December around, from Cane River Lake to City Park in New Orleans, with the headline events of every guide. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Natchitoches, Alexandria, Ruston, Monroe and Many, and the biggest events of our other Louisiana guides'
DAYS_H = 'Our perfect Christmas day in Louisiana, three ways'
DAYS_P = 'Santa and the lights in Natchitoches with our kids, a zoo light walk with the whole family, and a drive through the pines for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa Claus House, then the river lights', lede='A weeknight before December 23, Natchitoches.',
      stops=[('6 pm', 'santa-claus-house-natchitoches-la', 'Santa Claus House', 'Free visits at the south end of the Downtown Riverbank, 6 to 8:30 pm.'),
             ('After dark', 'natchitoches-christmas-festival-of-lights-la', 'Natchitoches Christmas Festival of Lights', 'No riverbank admission Sunday to Friday; walk Front Street and the lights along Cane River Lake.')],
      x=f'Rather a Saturday? The <a href="#{cid("lighted-boat-parade-on-cane-river-natchitoches-la")}" data-card="">Lighted Boat Parade</a> is at 5 pm on December 12, with a drone show and fireworks at 7.'),
 dict(k='family', who='With the whole family', ti='A light safari at the zoo', lede='Friday, December 11 or 18, Alexandria.',
      stops=[('5:30 pm', 'holiday-light-safari-at-the-alexandria-zoo-la', 'Holiday Light Safari', 'Gates at 5:30, last entry at 8; $10 a person 2 and up, with a train ride, Santa, and a cookie and craft.')],
      x=f'Further north? <a href="#{cid("coca-cola-christmas-truck-night-monroe-la")}" data-card="">Coca-Cola Christmas Truck Night</a> at the Biedenharn in Monroe is free on Wednesday, December 16, 5 to 8 pm.'),
 dict(k='couple', who='Just the two of us', ti='A drive through the pines', lede='Thursday to Saturday, December 10 to 12, Ruston. We&rsquo;d book the sitter early.',
      stops=[('Early evening', '', 'Dinner in downtown Ruston', 'An early table, since the park&rsquo;s lights close at 9.'),
             ('After dinner', 'lincoln-lights-up-the-pines-at-lincoln-parish-park-ruston-la', 'Lincoln Lights Up the Pines', 'Three miles of lights from the car, 5:30 to 9 pm; $15 a car, $20 a van.')],
      x=f'Later in the month? The <a href="#{cid("christmas-season-fireworks-over-cane-river-lake-natchitoches-la")}" data-card="">Christmas Season Fireworks</a> over Cane River Lake are December 19 and 26 at 7 pm.'),
]
TR_H = 'Christmas train rides in Louisiana'
TR_P = 'Louisiana&rsquo;s Christmas trains are in New Orleans: the Polar Express from the Union Passenger Terminal and the miniature train at Celebration in the Oaks in City Park. Each ride&rsquo;s page on our train guide has its dates and seats.'
TRAINS = trains('Christmas trains in New Orleans', ['pe', 'oaks'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Louisiana with kids December 26 to 30, 2026'
BREAK_P = 'The Natchitoches lights stay on to January 6 with fireworks on December 26, the Alexandria Zoo&rsquo;s last safari night is December 26, and in New Orleans NOLA ChristmasFest and Celebration in the Oaks run into January.'
BREAK = auto_break(E)
CALM_P = 'For a calmer outing, the Natchitoches riverbank is free and quieter Sunday to Friday, and Lincoln Lights Up the Pines is seen from the car.'
CALM = auto_calm(E) or [('Quieter visits', [('lincoln-lights-up-the-pines-at-lincoln-parish-park-ruston-la', 'seen from the car, at your own pace.'),
                                             ('santa-claus-house-natchitoches-la', 'free Santa visits on weekday evenings, without the Saturday crowd.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Louisiana',
            lede='Louisiana&rsquo;s Christmas runs from Natchitoches, the state&rsquo;s oldest city, to the bayous and the big city, with lights on rivers and lakes almost everywhere.',
            steps=[('100 years', 'The Natchitoches Christmas Festival', 'Natchitoches lights Cane River Lake with more than 300,000 lights and 100 set pieces for its 100th festival.'),
                   ('Monroe', 'The Biedenharn', 'The museum stands where Coca-Cola was first bottled, and its Christmas season ends with the Coca-Cola Christmas truck outside.'),
                   ('Lafayette', 'Noel Acadien au Village', 'LARC&rsquo;s Acadian Village lights its old Cajun houses for the 45th year.'),
                   ('2026', 'This year', 'The Alexandria Zoo&rsquo;s Holiday Light Safari adds Santa, a train ride and cookies on eight nights from December 11.')],
            today=[('Natchitoches Christmas Festival of Lights', 'nightly to January 6, 2027.'), ('Holiday Light Safari', 'Alexandria Zoo, select nights to December 26.'),
                   ('Lighted Boat Parade on Cane River', 'Saturday, December 12, 5 pm.'), ('Coca-Cola Christmas Truck Night', 'Monroe, Wednesday, December 16.'),
                   ('Celebration in the Oaks', 'New Orleans City Park, select nights to January 1.')],
            kid='In Natchitoches, count the set pieces along the river: the festival says there are more than 100.')
HIST_FAQ = [('When is the Natchitoches Christmas Festival of Lights in 2026?', 'From November 21, 2026 to January 6, 2027, its 100th year. There is no riverbank admission Sunday to Friday; on festival Saturdays the Downtown Riverbank costs $20 a person after 1 pm, with children 6 and under free.'),
            ('When is the Holiday Light Safari at the Alexandria Zoo?', 'December 11, 12, 18, 19, 21, 22, 23 and 26, 2026, 5:30 to 9 pm, last entry at 8. Admission is $10 a person for ages 2 and up, ticketed apart from the daytime zoo.'),
            ('Which areas does this guide cover?', 'Natchitoches and Many, Alexandria, Ruston and Monroe, plus the biggest events from our New Orleans, Baton Rouge, Shreveport, Northshore and Acadiana guides.'),
            ('Is there a Christmas train in Louisiana?', 'Yes, in New Orleans: the Polar Express from the Union Passenger Terminal and the miniature train at Celebration in the Oaks in City Park. Our Louisiana train guide lists every ride.')]
EXTRA_SQL = []
