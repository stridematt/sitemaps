from ev_il_all import pick
from reg_il_base import IL, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('sw'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the Romeoville Festival of Lights page is the most searched Illinois event
# page on the site (11,350 impressions, 88 clicks, position 7.3). Then World of Illumination in Orland Park (372), the
# Rialto's Nutcracker in Joliet (past), Santa's North Pole Express in Orland Park (318, 41 clicks) and the Orland Park and
# Tinley Park town pages. The guide leads with Romeoville; the weekend page with Orland Park's Winter WondORLAND.
R = dict(IL, key='joliet-southwest-suburbs', lat=41.58, lng=-87.88, path=G.format('joliet-southwest-suburbs'), name='Joliet and the Southwest Suburbs',
         short='Joliet', say='the southwest suburbs', **{'in': 'in Joliet and the southwest suburbs'},
         h1='Christmas Events in Joliet, Orland Park and the Southwest Suburbs for Kids, Families and Couples (2026)',
         seo_title='Joliet Christmas Events 2026: Romeoville Lights and Orland Park',
         seo_desc='Christmas in Joliet and the southwest suburbs: the Romeoville Festival of Lights, World of Illumination in Orland Park, the Rialto and Lemont&rsquo;s lights.',
         towns=['Joliet', 'Romeoville', 'Orland Park', 'Tinley Park', 'Lockport', 'New Lenox', 'Mokena', 'Frankfort', 'Shorewood', 'Lemont',
                'Oak Lawn', 'Oak Forest', 'Evergreen Park', 'Alsip', 'Flossmoor', 'Olympia Fields'],
         picks=['romeoville-festival-of-lights-il', 'world-of-illumination-drive-thru-light-show-cosmic-sleighride-orland-park-il',
                'winter-wondorland-on-the-orland-park-village-green-il', 'christmas-in-the-commons-new-lenox-il', 'lighting-up-lemont-il',
                'holidays-on-the-green-in-frankfort-il', 'the-wizards-of-winter-at-the-rialto-joliet-il', 'joliet-symphony-orchestra-holiday-concert-at-the-rialto-il',
                'santa-send-off-joliet-il', 'beyond-the-nutcracker-orland-park-il', 'holly-days-holiday-ice-show-oak-lawn-il',
                'light-up-trail-walk-at-irons-oaks-olympia-fields-il'],
         nb=nb('joliet-southwest-suburbs'),
         faq_events=['romeoville-festival-of-lights-il', 'world-of-illumination-drive-thru-light-show-cosmic-sleighride-orland-park-il',
                     'winter-wondorland-on-the-orland-park-village-green-il', 'christmas-in-the-commons-new-lenox-il',
                     'santa-send-off-joliet-il', 'holidays-on-the-green-in-frankfort-il'])

LEDE = ('The southwest suburbs have the lights people drive in for. The Romeoville Festival of Lights is on every night from 4 to 11 pm through January 3, with a 32-foot walk-through castle, '
        'and World of Illumination runs its drive-thru show at Orland Square. Orland Park also fills its Village Green on Saturday evenings, New Lenox and Frankfort have their own weekend festivals, '
        'and Joliet&rsquo;s Rialto has the Wizards of Winter and the symphony. Each listing was checked with its organizer, and past events are off the page.')
WHO = [('With our kids', f'A Saturday evening at <a href="/christmas-events/winter-wondorland-on-the-orland-park-village-green-il">Winter WondORLAND</a> on the Orland Park Village Green, free, then the drive home past the lights.'),
       ('With the grandparents and cousins', 'Walk and drive the <a href="/christmas-events/romeoville-festival-of-lights-il">Romeoville Festival of Lights</a> at Village Hall; it is on until 11 every night.'),
       ('Just the two of us', 'An evening at the Rialto in Joliet for <a href="/christmas-events/the-wizards-of-winter-at-the-rialto-joliet-il">The Wizards of Winter</a> on December 17.')]
HOW_H = 'How we&rsquo;d plan a southwest suburbs Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Joliet, Romeoville, Shorewood and Lockport sit along I-55 and the Des Plaines River; Orland Park, Tinley Park, Mokena, New Lenox and Frankfort are along I-80 and LaGrange Road; Oak Lawn and Evergreen Park border the city.',
       '<strong>Open any card</strong> for times, prices, ages and the map, with our note and a calendar button.',
       '<strong>Save a night for the lights.</strong> Romeoville is open later than most, to 11 pm, so it works after dinner or a game.']
BIG_P = 'Our twelve for a December in Joliet and the southwest suburbs, from Romeoville&rsquo;s castle to the Rialto. Dates match each organizer&rsquo;s page; open a card for prices and our tip.'
FOUND_WHERE = 'in Joliet, Romeoville, Orland Park, Tinley Park, Lockport, New Lenox, Mokena, Frankfort, Lemont and Oak Lawn'
DAYS_H = 'Our perfect southwest suburbs Christmas day, three ways'
DAYS_P = 'A free Saturday with our kids, a Saturday of lights with the whole family, and a night at the Rialto for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='An ice show, a festival and the Village Green', lede='Saturday, December 12, Oak Lawn, Frankfort and Orland Park.',
      stops=[('1 pm', 'holly-days-holiday-ice-show-oak-lawn-il', 'Holly Days Holiday Ice Show', 'Free, 1 to 3 pm.'),
             ('3 pm', 'holidays-on-the-green-in-frankfort-il', 'Holidays on the Green in Frankfort', 'Free, noon to 5 pm on Breidert Green.'),
             ('5 pm', 'winter-wondorland-on-the-orland-park-village-green-il', 'Winter WondORLAND', 'Free, 5 to 8 pm.')],
      x=f'Closer to Joliet? <a href="#{cid("photos-with-santa-at-bird-haven-greenhouse-joliet-il")}" data-card="">Photos with Santa at Bird Haven Greenhouse</a> are free that day, noon to 3.'),
 dict(k='family', who='With the whole family', ti='Santa&rsquo;s send-off, then Romeoville', lede='Saturday, December 19, Joliet and Romeoville.',
      stops=[('Morning', 'santa-send-off-joliet-il', 'Santa Send-Off in Joliet', 'A free citywide route; times on the city&rsquo;s page.'),
             ('Afternoon', 'christmas-in-the-commons-new-lenox-il', 'Christmas in the Commons', 'Free, in New Lenox on December weekends.'),
             ('After dark', 'romeoville-festival-of-lights-il', 'Romeoville Festival of Lights', 'Nightly 4 to 11 pm at Village Hall.')],
      x=f'Rather drive than walk? <a href="#{cid("world-of-illumination-drive-thru-light-show-cosmic-sleighride-orland-park-il")}" data-card="">World of Illumination</a> at Orland Square runs 6 to 10 pm; buy tickets ahead.'),
 dict(k='couple', who='Just the two of us', ti='A night at the Rialto', lede='Thursday, December 17, downtown Joliet.',
      stops=[('7 pm', 'the-wizards-of-winter-at-the-rialto-joliet-il', 'The Wizards of Winter at the Rialto', 'From $40.'),
             ('Later', 'lighting-up-lemont-il', 'Lighting Up Lemont', 'A free stroll through historic downtown Lemont.')],
      x=f'Rather the symphony? The <a href="#{cid("joliet-symphony-orchestra-holiday-concert-at-the-rialto-il")}" data-card="">Joliet Symphony Orchestra</a> plays the Rialto on Sunday, December 20 at 3 pm.'),
]
TR_H = 'Christmas train rides near Joliet'
TR_P = 'Orland Park&rsquo;s North Pole Express rides Metra with Santa from the 143rd Street station on December 10 and 11. The Monticello Polar Express is two hours south, and Union is about 90 minutes north.'
TRAINS = trains('Santa trains near Joliet', [TRAIN_ROWS['monticello'], TRAIN_ROWS['wheaton'], TRAIN_ROWS['union']],
                'The Polar Express in Monticello, the Metra Santa Express from Wheaton and the Illinois Railway Museum in Union.')
BREAK_H = 'Things to do around Joliet with kids December 26 to 30, 2026'
BREAK_P = 'Romeoville&rsquo;s lights, World of Illumination and Lighting Up Lemont all keep going after Christmas.'
BREAK = auto_break(E)
CALM_P = 'The Tinley Park and Shorewood-Troy libraries run short storytimes and Santa photos, a gentler pace than the big light shows.'
CALM = auto_calm(E)
NEAR = nb('joliet-southwest-suburbs')
HIST = dict(h='The story of Christmas in Joliet and the southwest suburbs',
            lede='Joliet&rsquo;s Rialto Square Theatre anchors the area&rsquo;s December stage, and the light shows draw families to Romeoville and Orland Park.',
            steps=[('Downtown Joliet', 'The Rialto Square Theatre', 'The Rialto hosts the Joliet Symphony Orchestra&rsquo;s holiday concert and The Wizards of Winter in December.'),
                   ('Romeoville', 'The Festival of Lights', 'More than 65 lit figures and a 32-foot walk-through castle fill the grounds of Village Hall.'),
                   ('Orland Park', 'Winter WondORLAND', 'The village turns its green into a free festival on December Saturdays.'),
                   ('2026', 'This year', 'Romeoville&rsquo;s lights run nightly from November 19 to January 3, from 4 to 11 pm.')],
            today=[('Romeoville Festival of Lights', 'nightly to January 3.'), ('World of Illumination', 'Orland Square, to January 3.'),
                   ('Winter WondORLAND', 'Orland Park, December 12 and 19.'), ('Christmas in the Commons', 'New Lenox, weekends to December 20.'),
                   ('Lighting Up Lemont', 'downtown Lemont into January.')],
            kid='In Lockport, Rudolph&rsquo;s Reindeer Mail Express takes letters to Santa at City Hall through December 17.')
HIST_FAQ = [('When is the Romeoville Festival of Lights in 2026?', 'Nightly from November 19, 2026 to January 3, 2027, 4 to 11 pm, on the grounds of Village Hall at 1050 W Romeo Road. You can drive or walk through, and the village lists no admission price on its page.'),
            ('When is World of Illumination in Orland Park?', 'November 17, 2026 to January 3, 2027, 6 to 10 pm, at Orland Square. The host says tickets must be bought in advance.'),
            ('Which towns does this guide cover?', 'Joliet, Romeoville, Shorewood, Lockport, New Lenox, Mokena, Frankfort, Orland Park, Tinley Park, Oak Forest, Oak Lawn, Evergreen Park, Alsip, Homewood, Calumet City and Lemont. Naperville has its own guide.'),
            ('What is free at Christmas around Joliet?', 'Winter WondORLAND in Orland Park, Christmas in the Commons in New Lenox, Holidays on the Green in Frankfort, Lighting Up Lemont, the Holly Days ice show in Oak Lawn and Joliet&rsquo;s Santa Send-Off are free.')]
EXTRA_SQL = []
