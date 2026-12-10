from ev_ga_all import pick
from reg_ga_base import GA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('mg'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): Middle Georgia is searched by town and by its parades. Town pages: Warner
# Robins 578 impressions (12 clicks), Perry 548 (34 clicks at 3.6), Forsyth 133, Macon 133, Dublin 142. By query: "warner
# robins christmas parade 2026" 182 and "perry christmas parade 2026" 101 (both over), "macon christmas market" 115, "perry
# ga christmas train" 32, "macon christmas light extravaganza" 10. The light extravaganza's own page sits at 8.6 with 1 click,
# so the guide may lead with it; the Robins AFB model railroad page (597 impressions, 16 clicks) ended November 29. The
# title names Macon and Warner Robins; the guide leads with the Macon Christmas Light Extravaganza, the weekend page with the
# Macon Christmas Market (Marche de Noel, to December 13).
R = dict(GA, key='middle-georgia', lat=32.75, lng=-83.55, path=G.format('middle-georgia'), name='Macon, Warner Robins and Middle Georgia',
         short='Macon', say='Macon, Warner Robins and Middle Georgia', **{'in': 'in Macon, Warner Robins and Middle Georgia'},
         h1='Christmas Events in Macon, Warner Robins and Middle Georgia for Kids, Families and Couples (2026)',
         seo_title='Macon and Warner Robins Christmas Events 2026',
         seo_desc='Christmas events in Macon, Warner Robins, Perry, Milledgeville and Dublin: the Macon Christmas Light Extravaganza, Lockerly in Lights and free Festival of Trees.',
         towns=['Macon', 'Warner Robins', 'Robins AFB', 'Perry', 'Milledgeville', 'Dublin', 'Eatonton', 'Hawkinsville'],
         picks=['macon-christmas-light-extravaganza-ga', 'marche-de-noel-macon-christmas-market-ga', 'lockerly-in-lights-at-lockerly-arboretum-milledgeville-ga',
                'festival-of-trees-at-the-museum-of-aviation-robins-afb-ga', 'nutcracker-of-middle-georgia-macon-ga', 'christmas-in-eatonton-parade-and-santa-photos-on-the-courthouse-lawn-ga',
                'public-ice-skating-at-the-macon-coliseum-ga', 'christmas-at-the-creek-macon-ga', 'the-nutcracker-at-theatre-dublin-ga',
                'brookdale-drive-christmas-light-display-in-dublin-ga', 'elf-jr-at-macon-little-theatre-ga', 'perry-buzzard-drop-new-years-eve-with-kiddie-countdown-ga'],
         nb=nb('middle-georgia'),
         faq_events=['macon-christmas-light-extravaganza-ga', 'marche-de-noel-macon-christmas-market-ga', 'lockerly-in-lights-at-lockerly-arboretum-milledgeville-ga',
                     'festival-of-trees-at-the-museum-of-aviation-robins-afb-ga', 'public-ice-skating-at-the-macon-coliseum-ga', 'perry-buzzard-drop-new-years-eve-with-kiddie-countdown-ga'])

LEDE = ('Downtown Macon is the center of a Middle Georgia Christmas: more than a million lights hang over 5.5 city blocks for the Macon Christmas Light Extravaganza, free, with a show at the top of every hour from 6 to 9 pm into January. '
        'Cherry Street holds Marche de Noel, Macon&rsquo;s Christmas market, through Sunday, December 13, and the Nutcracker of Middle Georgia dances at the Grand Opera House the same weekend. South at Robins Air Force Base, the Museum of Aviation fills its Eagle Building with a free Festival of Trees to December 29, and Lockerly in Lights glows on Friday and Saturday nights in Milledgeville. '
        'Eatonton&rsquo;s parade, Dublin&rsquo;s 22nd Nutcracker and Perry&rsquo;s Buzzard Drop on New Year&rsquo;s Eve round it out. We checked every one on its host&rsquo;s page and took off anything already over.')
WHO = [('With our kids', 'A free walk under the <a href="/christmas-events/macon-christmas-light-extravaganza-ga">Macon Christmas Light Extravaganza</a>, timed for the 6 pm show.'),
       ('With the grandparents and cousins', 'The free <a href="/christmas-events/festival-of-trees-at-the-museum-of-aviation-robins-afb-ga">Festival of Trees at the Museum of Aviation</a>, with a vote for the favorite tree.'),
       ('Just the two of us', 'The <a href="/christmas-events/nutcracker-of-middle-georgia-macon-ga">Nutcracker of Middle Georgia</a> at the Grand Opera House on a Saturday night.')]
HOW_H = 'How we&rsquo;d plan a Middle Georgia Christmas with this guide'
HOW = ['<strong><a href="#find">Choose a town in the filters</a></strong>. Macon is the hub, Warner Robins and Perry are 20 to 30 minutes south on I-75, Milledgeville and Eatonton are to the east, and Dublin is about an hour southeast on I-16.',
       '<strong>Each card opens</strong> to its times, cost, ages, a map and our tip. Free means the host says free; no price listed means the host gives none.',
       '<strong>Start in Macon after dark.</strong> The light shows begin on the hour at 6, 7, 8 and 9 pm, so we would eat downtown and walk out for the 7 o&rsquo;clock show.']
BIG_P = 'Twelve Middle Georgia picks for December, from the canopy of lights over downtown Macon to the Buzzard Drop in Perry. Hosts gave us the dates; tap a card for prices and our tip.'
FOUND_WHERE = 'in Macon, Warner Robins, Perry, Milledgeville, Eatonton and Dublin'
DAYS_H = 'Our perfect Christmas day in Macon and Middle Georgia, three ways'
DAYS_P = 'A Macon Saturday with our kids, a Saturday out east with the whole family, and an evening in Macon for two. Tap a stop for its card.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A market, a ballet matinee and the lights', lede='Saturday, December 12, Macon.',
      stops=[('Noon', 'marche-de-noel-macon-christmas-market-ga', 'Macon Christmas Market', 'Free admission on Cherry Street, rain or shine, with a live tree farm and a stage.'),
             ('2:30 pm', 'nutcracker-of-middle-georgia-macon-ga', 'Nutcracker of Middle Georgia', 'The Saturday matinee at the Grand Opera House; $25 to $35.'),
             ('6 pm', 'macon-christmas-light-extravaganza-ga', 'Macon Christmas Light Extravaganza', 'The first show of the night under the lights downtown, free.')],
      x=f'Rather a quieter afternoon? The <a href="#{cid("festival-of-trees-at-the-museum-of-arts-and-sciences-macon-ga")}" data-card="">Festival of Trees at the Museum of Arts and Sciences</a> is open 10 to 5.'),
 dict(k='family', who='With the whole family', ti='A parade, then a path of lights', lede='Saturday, December 12, Eatonton and Milledgeville.',
      stops=[('4 pm', 'christmas-in-eatonton-parade-and-santa-photos-on-the-courthouse-lawn-ga', 'Christmas in Eatonton', 'Food trucks on the courthouse lawn, the parade at 6 and Santa photos after; free.'),
             ('8 pm', 'lockerly-in-lights-at-lockerly-arboretum-milledgeville-ga', 'Lockerly in Lights', 'The last entry time on a Saturday; a mile-long path with tunnels of lights and free popcorn.')],
      x=f'Closer to Dublin? <a href="#{cid("the-nutcracker-at-theatre-dublin-ga")}" data-card="">The Nutcracker at Theatre Dublin</a> plays at 2 and 7 pm that day.'),
 dict(k='couple', who='Just the two of us', ti='Skating, then the lights', lede='Saturday, December 19, Macon. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'public-ice-skating-at-the-macon-coliseum-ga', 'Public Ice Skating at the Macon Coliseum', 'An hour on the ice with rentals included; buy at the box office to save the online fee.'),
             ('8 pm', 'macon-christmas-light-extravaganza-ga', 'Macon Christmas Light Extravaganza', 'The 8 o&rsquo;clock show downtown, then dinner nearby.')],
      x=f'Rather a show? <a href="#{cid("nashville-noel-a-country-christmas-spectacular-at-the-opera-hawkinsville-ga")}" data-card="">Nashville Noel</a> plays the Hawkinsville Opera House on Friday, December 18.'),
]
TR_H = 'Christmas train rides near Macon'
TR_P = 'The closest Santa trains to Macon are the SAM Shortline&rsquo;s holiday runs from Cordele, about an hour south on I-75, and the Stone Mountain train east of Atlanta. Each ride&rsquo;s page on our Georgia train guide has its dates.'
TRAINS = trains('Santa trains near Middle Georgia', ['cordele', 'stonemountain', 'nashville'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Macon and Warner Robins with kids December 26 to 30, 2026'
BREAK_P = 'The Macon lights run nightly into January, the Coliseum rink opens again December 26 to 30, and the Museum of Aviation keeps its trees up to December 29.'
BREAK = auto_break(E)
CALM_P = 'For a calmer outing, the Festival of Trees at the Museum of Aviation is free and indoors, and the Brookdale Drive lights in Dublin are a short walk along one lit trail.'
CALM = auto_calm(E) or [('Small and short', [('festival-of-trees-at-the-museum-of-aviation-robins-afb-ga', 'free, indoors and walk-at-your-own-pace.'),
                                              ('brookdale-drive-christmas-light-display-in-dublin-ga', 'one home&rsquo;s lit trail, a short walk for small legs.')])]
NEAR = nb('middle-georgia')
HIST = dict(h='The story of Christmas in Middle Georgia',
            lede='Middle Georgia&rsquo;s Christmas centers on downtown Macon, with smaller traditions in the courthouse towns around it.',
            steps=[('Macon', 'A canopy of lights', 'More than a million lights over 5.5 blocks downtown, synced to music recorded by Macon Pops.'),
                   ('Robins AFB', 'Festival of Trees', 'The Museum of Aviation fills its Eagle Building rotunda and upper floors with decorated trees, free to walk.'),
                   ('22 years', 'Dublin&rsquo;s Nutcracker', 'Theatre Dublin&rsquo;s Nutcracker has a cast of more than 75 professional and amateur dancers.'),
                   ('2026', 'This year', 'Lockerly in Lights runs Friday and Saturday nights in Milledgeville through January 2.')],
            today=[('Macon Christmas Light Extravaganza', 'Nightly to January 3, shows at 6, 7, 8 and 9 pm.'), ('Macon Christmas Market', 'Cherry Street, to December 13.'),
                   ('Festival of Trees, Museum of Aviation', 'To December 29, free.'), ('Lockerly in Lights', 'Fridays and Saturdays to January 2.'),
                   ('Perry Buzzard Drop', 'Thursday, December 31, kiddie countdown at 9 pm.')],
            kid='Under the Macon lights, wait for the top of the hour and watch the whole canopy change with the music.')
HIST_FAQ = [('When is the Macon Christmas Light Extravaganza in 2026?', 'Nightly from November 27, 2026, through January 3, 2027, downtown. Shows start at the top of each hour at 6, 7, 8 and 9 pm, and the lights stay on until 11 pm. It is free.'),
            ('When is the Macon Christmas Market?', 'Marche de Noel runs December 4 to 13, 2026, on Cherry Street in downtown Macon. Visit Macon lists admission as free, rain or shine.'),
            ('Which towns does this guide cover?', 'Macon, Warner Robins and Robins Air Force Base, Perry, Forsyth, Milledgeville, Eatonton, Dublin and Hawkinsville.'),
            ('Is there a Christmas train near Macon?', 'The SAM Shortline runs holiday trains from Cordele, about an hour south, and the Stone Mountain Christmas Scenic Railroad runs east of Atlanta. Our Georgia train guide has every ride.')]
EXTRA_SQL = []
