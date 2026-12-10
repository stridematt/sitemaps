from ev_md_all import A, pick
from reg_md_base import MD, G, GUIDES, STATE, BALTIMORE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
# The state guide: Frederick, Western Maryland (Hagerstown, Cumberland), Harford and Cecil counties (Bel Air, Havre de Grace,
# North East) as its own cards, the Timonium light show (also on the Baltimore guide), plus the biggest events of the two
# region guides (the same cards, the same checks).
REUSE = ['garden-of-lights-at-brookside-gardens-wheaton-md', 'christmas-at-gaylord-national-with-ice-national-harbor-md', 'festival-of-lights-kensington-md',
         'eastport-yacht-club-lights-parade-annapolis-md', 'merriweather-symphony-of-lights-columbia-md', 'yuletide-at-savage-mill-with-santa-and-mrs-claus-md']
E = pick('maryland') + [e for s in REUSE for e in A if e['slug'] == s]
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are Christmas trains ("polar express cumberland md" 1,373,
# "polar express train ride maryland" 815, "christmas train ride maryland" 239: the Maryland train guide and the ride pages win
# them, and the last 7 days are almost all trains). Then Frederick: the town page (483 impressions, 14 clicks), the Kris Kringle
# Procession (135 for "kris kringle parade frederick md 2026"; its page 550 at 7.2 with 4 clicks), Frosty Friday (past), the
# Carroll Creek boats ("frederick boat lights 2026" 71; Sailing Through the Winter Solstice's page 1,640 at 9.6 with 16
# clicks), and Hagerstown (176), Bel Air (195), Havre de Grace and the Bel Air train garden (179 at 6.1, 7 clicks).
# /christmas-events/maryland had 215 impressions and 11 clicks. The state guide leads with Sailing Through the Winter Solstice,
# which only it carries as a lead; the weekend page with Museums by Candlelight in Frederick. Every region guide's lead and
# the train rides stay out of its description (guideSkip).
NAV = dict(G=G, state='Maryland',
           regions=[('baltimore', 'Baltimore', 'Baltimore with Towson, Catonsville, White Marsh, Owings Mills, Timonium and Upperco', []),
                    ('dc-suburbs', 'Bethesda, Rockville and the DC Suburbs', 'Bethesda, Rockville, Gaithersburg, Germantown, Kensington, Silver Spring, Wheaton, College Park, Hyattsville, Bowie and National Harbor', []),
                    ('annapolis-columbia', 'Annapolis, Columbia and Central Maryland', 'Annapolis, Severna Park, Glen Burnie, Crownsville, Gambrills, Columbia, Savage and Ellicott City', [])],
           here=['Frederick', 'Hagerstown', 'Fairplay', 'Cumberland', 'Bel Air', 'Havre de Grace', 'North East'],
           here_name='Frederick, Western Maryland and the Upper Bay',
           weekend='/maryland-events/best-christmas-activities/this-weekend',
           intro='Rally splits Maryland into the Baltimore guide, two region guides and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(MD, key='maryland', lat=39.30, lng=-76.80, path=STATE, name='Maryland',
         short='Maryland', say='Maryland', around='across Maryland', area='Maryland', state=True, nav=NAV, **{'in': 'in Maryland'},
         h1='Christmas Events in Maryland for Kids, Families and Couples (2026)',  # the Worker reads the place from "Christmas Events in <place>" and adds the whole-state count
         seo_title='Maryland Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Maryland: lit boats on Carroll Creek in Frederick, train gardens in Bel Air and Havre de Grace, and the best of every region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in '
                     f'<a href="{BALTIMORE}">Baltimore</a>, <a href="{G.format(GUIDES[0][0])}">{GUIDES[0][1]}</a> and <a href="{G.format(GUIDES[1][0])}">{GUIDES[1][1]}</a>.</p>'),
         towns=['Frederick', 'Hagerstown', 'Fairplay', 'Cumberland', 'Bel Air', 'Havre de Grace', 'North East', 'Timonium', 'Wheaton', 'Kensington', 'National Harbor', 'Annapolis', 'Columbia', 'Savage'],
         picks=['sailing-through-the-winter-solstice-frederick-md', 'kris-kringle-procession-frederick-md', 'museums-by-candlelight-frederick-md',
                'a-christmas-carol-frederick-md', 'christmas-train-garden-at-main-street-tower-in-bel-air-md', 'train-garden-at-the-luckiest-light-in-havre-de-grace-md',
                'visit-with-santa-and-mrs-claus-at-the-rosenbaum-cumberland-md', 'maryland-holiday-light-spectacular-timonium-md',
                'garden-of-lights-at-brookside-gardens-wheaton-md', 'christmas-at-gaylord-national-with-ice-national-harbor-md',
                'eastport-yacht-club-lights-parade-annapolis-md', 'merriweather-symphony-of-lights-columbia-md'],
         nb=[(BALTIMORE, 'Baltimore')] + [(G.format(k), n) for k, n in GUIDES],
         faq_events=['sailing-through-the-winter-solstice-frederick-md', 'kris-kringle-procession-frederick-md', 'museums-by-candlelight-frederick-md',
                     'christmas-train-garden-at-main-street-tower-in-bel-air-md', 'train-garden-at-the-luckiest-light-in-havre-de-grace-md', 'maryland-holiday-light-spectacular-timonium-md'])

LEDE = ('Maryland at Christmas runs from mountain towns to the top of the Chesapeake, and this page carries the parts our other guides do not. '
        'In Frederick, lit boats float on Carroll Creek through the winter, the Kris Kringle Procession walks downtown to the City Tree in Baker Park on December 11, and the county&rsquo;s museums open by candlelight the next day, free. '
        'Bel Air and Havre de Grace each have a train garden, Cumberland has Santa and Mrs. Claus on Baltimore Street every Saturday, and the fairgrounds in Timonium light half a mile of trail. '
        'The biggest events of our Baltimore and region guides are here too, from Brookside&rsquo;s Garden of Lights to the Annapolis boat parade. Each date comes from the people who run the event, and what has passed is off the page.')
WHO = [('With our kids', 'A Friday evening at the free <a href="/christmas-events/christmas-train-garden-at-main-street-tower-in-bel-air-md">Christmas Train Garden in Bel Air</a>, in the back room of Main Street Tower.'),
       ('With the grandparents and cousins', 'A walk along Carroll Creek for <a href="/christmas-events/sailing-through-the-winter-solstice-frederick-md">Sailing Through the Winter Solstice</a>, free to watch.'),
       ('Just the two of us', '<a href="/christmas-events/eric-byrd-trio-performs-a-charlie-brown-christmas-frederick-md">A Charlie Brown Christmas with the Eric Byrd Trio</a> at the Weinberg Center in Frederick.')]
HOW_H = 'How we&rsquo;d plan a Maryland Christmas with this guide'
HOW = ['<strong><a href="#find">Choose a town in the filters</a></strong>. This page carries Frederick, Hagerstown and Cumberland to the west and Bel Air, Havre de Grace and North East up the Bay in full; the region guides carry the rest.',
       '<strong>Give Frederick a whole day.</strong> The creek boats, the downtown lights and the Weinberg Center are all within a few blocks, and December Saturdays add carolers on the sidewalks.',
       '<strong>Open any card</strong> for hours, prices, ages, a map, our note for parents and a calendar link.']
BIG_P = 'The twelve we would build a Maryland December around, from Carroll Creek to the harbor at Annapolis. Each date matches its organizer; tap a card for prices and our note.'
FOUND_WHERE = 'in Frederick, Hagerstown, Cumberland, Bel Air, Havre de Grace and North East and the biggest events of our Baltimore and region guides'
DAYS_H = 'Our perfect Christmas day in Maryland, three ways'
DAYS_P = 'Two Saturdays and a Sunday away from the Beltway: Frederick with our kids, Bel Air and Havre de Grace with the whole family, and a Weinberg Center night for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Museums by candlelight, then the boats on the creek', lede='Saturday, December 12, Frederick.',
      stops=[('Noon', 'museums-by-candlelight-frederick-md', 'Museums by Candlelight', 'Free, noon to 7 pm; pick the sites that suit your kids and skip the rest.'),
             ('Afternoon', 'december-saturdays-in-downtown-frederick-md', 'December Saturdays downtown', 'Carolers on the sidewalks and marshmallows by the fire.'),
             ('After dark', 'sailing-through-the-winter-solstice-frederick-md', 'Sailing Through the Winter Solstice', 'The lit boats on Carroll Creek, free to walk past.')],
      x=f'A matinee instead? <a href="#{cid("a-christmas-carol-frederick-md")}" data-card="">A Christmas Carol</a> plays the Weinberg Center at 2 pm that day.'),
 dict(k='family', who='With the whole family', ti='Two train gardens up the Bay', lede='Saturday, December 19, Bel Air and Havre de Grace.',
      stops=[('2 pm', 'christmas-train-garden-at-main-street-tower-in-bel-air-md', 'Christmas Train Garden in Bel Air', 'Free; enter from Burns Alley behind Main Street Tower.'),
             ('Late afternoon', 'train-garden-at-the-luckiest-light-in-havre-de-grace-md', 'Train Garden at The Luckiest Light', 'The Mason Dixon Large Scale Railroad Society&rsquo;s layout, about 20 minutes east.')],
      x=f'On a Saturday in Cumberland? <a href="#{cid("visit-with-santa-and-mrs-claus-at-the-rosenbaum-cumberland-md")}" data-card="">Santa and Mrs. Claus at The Rosenbaum</a> are in from 1 to 3 pm, free.'),
 dict(k='couple', who='Just the two of us', ti='Jazz at the Weinberg Center', lede='Saturday, December 19, Frederick. We&rsquo;d book the sitter early.',
      stops=[('Early evening', '', 'Dinner downtown', 'Market and Patrick Streets keep their holiday lights up into March.'),
             ('8 pm', 'eric-byrd-trio-performs-a-charlie-brown-christmas-frederick-md', 'A Charlie Brown Christmas', 'The Eric Byrd Trio&rsquo;s annual show; seats from $20.')],
      x=f'A Sunday instead? <a href="#{cid("holiday-storytellers-frederick-md")}" data-card="">Holiday Storytellers</a> is at New Spire Arts on December 13 at 3 and 6 pm.'),
]
TR_H = 'Christmas train rides in Maryland'
TR_P = 'Maryland has Santa trains in Walkersville, near Frederick, the Polar Express in Cumberland and at the B&amp;O in Baltimore, streetcars in Colesville and a train garden at the Ellicott City station. Each ride page has its dates and prices.'
TRAINS = trains([TRAIN_ROWS['walkersville'], TRAIN_ROWS['walkersville-lights'], TRAIN_ROWS['cumberland'], TRAIN_ROWS['baltimore'], TRAIN_ROWS['trolley']],
                'Walkersville, Cumberland, Baltimore and Colesville.')
BREAK_H = 'Things to do in Maryland with kids December 26 to 30, 2026'
BREAK_P = 'Frederick&rsquo;s boats and downtown lights stay up into March, the Havre de Grace train garden runs to New Year&rsquo;s, and Timonium&rsquo;s light trail has nights to December 30.'
BREAK = auto_break(E)
CALM_P = 'Some events are small and short: the North East library&rsquo;s preschool art hour and gingerbread afternoon, and a church breakfast with Santa in Fairplay.'
CALM = auto_calm(E)
NEAR = [(BALTIMORE, 'Baltimore')] + [(G.format(k), n) for k, n in GUIDES]
HIST = dict(h='The story of Christmas in Maryland',
            lede='Maryland&rsquo;s Christmas is a string of small downtowns, from the mountain towns in the west to the old ports at the top of the Bay.',
            steps=[('Frederick', 'Kris Kringle', 'Frederick&rsquo;s procession of costumed characters, floats and musicians ends at the lighting of the City Tree in Baker Park.'),
                   ('Carroll Creek', 'Boats in winter', 'Local businesses and community groups design lit boats for the creek, and the display raises money for nonprofits.'),
                   ('Up the Bay', 'Train gardens', 'Bel Air opens a train garden behind Main Street Tower, and a railroad society sets one up in Havre de Grace.'),
                   ('2026', 'This year', 'Frederick&rsquo;s boats are on the creek from November 21 to March, and its downtown lights stay up until March too.')],
            today=[('Kris Kringle Procession', 'Frederick, Friday, December 11, 6:30 pm.'), ('Museums by Candlelight', 'Frederick County, Saturday, December 12, free.'),
                   ('Sailing Through the Winter Solstice', 'Frederick, through March.'), ('Christmas Train Garden', 'Bel Air, to December 19, free.'),
                   ('Maryland Holiday Light Spectacular', 'Timonium, select nights to December 30.')],
            kid='On Carroll Creek in Frederick, every boat is designed by a different local group. Pick your favorite and see if you can find who made it.')
HIST_FAQ = [('When is the Kris Kringle Procession in Frederick in 2026?', 'Friday, December 11, 2026, at 6:30 pm. Costumed characters, floats and musicians march through downtown Frederick, and the route ends with the lighting of the City Tree in Baker Park. It is free.'),
            ('Where are the train gardens in Maryland?', 'This guide has the free Christmas Train Garden behind Main Street Tower in Bel Air and the Train Garden at The Luckiest Light in Havre de Grace. The Baltimore guide has the train gardens at the Fire Museum of Maryland and The Shops at Kenilworth, and the Ellicott City station museum has its own.'),
            ('Which parts of Maryland does this guide cover?', 'Frederick, Hagerstown, Fairplay and Cumberland in the west, and Bel Air, Havre de Grace and North East up the Bay, in full, plus the biggest events of the Baltimore, DC suburbs and Annapolis and Columbia guides.'),
            ('Where are the Christmas trains in Maryland?', 'Walkersville, near Frederick, Cumberland, the B&amp;O Railroad Museum in Baltimore and the trolley museum in Colesville. Our Maryland train guide has every ride.')]
EXTRA_SQL = []
