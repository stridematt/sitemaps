from ev_ks_all import pick
from reg_ks_base import KS, G, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('jc'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Overland Park town page is the most searched town page in Kansas (691
# impressions, 29 clicks at 6.9), with the Kansas City, Kansas weekend page at 695 (3 clicks), Leavenworth 146, Olathe 61 and
# Shawnee 54. By name: Holiday Lights on Farmstead Lane (2,631 impressions on its event page, 34 clicks at 5.5), the Sar-Ko Aglow
# lighting in Lenexa (1,671, over), the Luminary Walk (324), the Nutcracker Tea Party (286, over), KC Winter Wonderland (151).
# "shawnee christmas parade 2026" (106) and "overland park christmas tree lighting" (38) are over, so no parade word. Since
# Dec 9 every event page is noindex (PR #984), so the guide leads with the Farmstead Lane lights and the weekend page with the
# Luminary Walk. "Overland Park" leads the title: it is the place people type; "christmas events kansas city" stays with the
# Kansas City, Missouri guide.
R = dict(KS, key='johnson-county', lat=38.95, lng=-94.75, path=G.format('johnson-county'),
         name='Overland Park and Johnson County', short='Overland Park', say='Overland Park and Johnson County',
         **{'in': 'in Overland Park and Johnson County'},
         h1='Christmas Events in Overland Park and Johnson County for Kids, Families and Couples (2026)',
         seo_title='Overland Park Christmas Events 2026: Olathe, Lenexa, Kansas City KS',
         seo_desc='Christmas in Overland Park, Olathe, Lenexa and Kansas City, Kansas: free Farmstead Lane lights, the Luminary Walk, Knights of Lights and Santa visits, each checked.',
         towns=['Overland Park', 'Olathe', 'Lenexa', 'Shawnee', 'Leawood', 'Kansas City', 'Bonner Springs', 'Leavenworth'],
         picks=['holiday-lights-on-farmstead-lane-overland-park-ks', 'luminary-walk-overland-park-ks', 'knights-of-lights-at-the-kansas-city-renaissance-festival-bonner-springs-ks',
                'kc-winter-wonderland-olathe-ks', 'the-twinkle-christmas-experience-at-strouds-overland-park-ks', 'olde-world-christmas-at-strawberry-hill-museum-kansas-city-ks',
                'rudolph-the-red-nosed-reindeer-at-theatre-in-the-park-shawnee-ks', 'electric-glow-at-the-arboretum-overland-park-ks', 'winter-solstice-celebration-olathe-ks',
                'free-photos-with-santa-or-the-grinch-at-the-olathe-community-center-ks', 'santa-at-the-market-at-lenexa-public-market-ks', 'santastravaganza-and-santa-photos-at-nebraska-furniture-mart-kansas-city-ks'],
         nb=[(G.format('wichita'), 'Wichita'), (G.format('topeka'), 'Topeka and Lawrence'), ('/missouri-events/kansas-city/best-christmas-activities', 'Kansas City, Missouri'), (STATE, 'Kansas')],
         faq_events=['holiday-lights-on-farmstead-lane-overland-park-ks', 'luminary-walk-overland-park-ks', 'knights-of-lights-at-the-kansas-city-renaissance-festival-bonner-springs-ks',
                     'kc-winter-wonderland-olathe-ks', 'olde-world-christmas-at-strawberry-hill-museum-kansas-city-ks', 'rudolph-the-red-nosed-reindeer-at-theatre-in-the-park-shawnee-ks'])

LEDE = ('The Kansas side of Kansas City does Christmas in parks and gardens. Deanna Rose Children&rsquo;s Farmstead plays its barn lights to a radio station every night, free, and the Overland Park Arboretum lights its woods for the Luminary Walk on four December nights. '
        'Out in Bonner Springs the Renaissance Festival grounds turn into Knights of Lights, Olathe has a light show and Highland cows at KC Pumpkin Patch, and Strawberry Hill in Kansas City, Kansas, opens its decorated Victorian mansion on weekends. '
        'Santa is busy too, from a sensory-friendly visit in Overland Park to free photos at two garden centers. We checked every listing on its host&rsquo;s page, and the ones that are already over are gone.')
WHO = [('With our kids', 'The free <a href="/christmas-events/holiday-lights-on-farmstead-lane-overland-park-ks">Farmstead Lane lights</a> from the back seat, cocoa in the cup holders and the radio on 90.5.'),
       ('With the grandparents and cousins', 'A Saturday tour of <a href="/christmas-events/olde-world-christmas-at-strawberry-hill-museum-kansas-city-ks">Olde World Christmas at Strawberry Hill</a>, then Knights of Lights in Bonner Springs after dark.'),
       ('Just the two of us', 'An evening on the <a href="/christmas-events/luminary-walk-overland-park-ks">Luminary Walk</a> at the Arboretum, with live music along the candlelit paths.')]
HOW_H = 'How we&rsquo;d plan a Johnson County Christmas with this guide'
HOW = ['<strong><a href="#find">Start with your town</a></strong>. Overland Park, Leawood and Lenexa sit together along I-435; Olathe and Shawnee are a short drive west; Kansas City, Kansas, Bonner Springs and Leavenworth are north along I-70 and K-7.',
       '<strong>Open a card</strong> for the times, the price, the ages and a map, with our note for parents. A card says free only when its host does.',
       '<strong>Book the ticketed nights first.</strong> The Luminary Walk runs only on four nights in December and sells timed tickets, so we would fix that night and fill the free Santa visits and lights in around it.']
BIG_P = 'The twelve we would build a Johnson County December around, from the Farmstead to the Renaissance Festival grounds. Each host set its dates; open a card for prices and our note.'
FOUND_WHERE = 'in Overland Park, Olathe, Lenexa, Shawnee, Leawood, Kansas City, Kansas, Bonner Springs and Leavenworth'
DAYS_H = 'Our perfect Christmas day in Overland Park and Johnson County, three ways'
DAYS_P = 'Santa and the Farmstead lights with our kids, Strawberry Hill and Knights of Lights with the whole family, and the Luminary Walk for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Two free Santas and the Farmstead lights', lede='Saturday, December 12, Overland Park and Olathe.',
      stops=[('10 am', 'santa-visits-family-tree-nursery-in-overland-park-ks', 'Santa at Family Tree Nursery', 'Free photos with your own phone, no reservation, 10 am to 2 pm.'),
             ('11 am', 'free-photos-with-santa-or-the-grinch-at-the-olathe-community-center-ks', 'Santa or the Grinch in Olathe', 'Free photos, cookie decorating and face painting at the community center.'),
             ('5 pm', 'holiday-lights-on-farmstead-lane-overland-park-ks', 'Holiday Lights on Farmstead Lane', 'Free, from the car, with the music on 90.5 FM.')],
      x=f'For a child who finds Santa lines hard, the <a href="#{cid("sensory-friendly-santa-visit-at-cultivate-overland-park-ks")}" data-card="">sensory-friendly Santa visit</a> at Cultivate is the same morning, 10 am to 1 pm, free.'),
 dict(k='family', who='With the whole family', ti='A Victorian mansion, then half a million lights', lede='Saturday, December 19, Kansas City, Kansas and Bonner Springs.',
      stops=[('1 pm', 'olde-world-christmas-at-strawberry-hill-museum-kansas-city-ks', 'Olde World Christmas at Strawberry Hill', 'Guided tours at 11:30, 1 and 2:30; $15 from age 12.'),
             ('After dark', 'knights-of-lights-at-the-kansas-city-renaissance-festival-bonner-springs-ks', 'Knights of Lights', '$17 adults and $9 ages 5 to 12 online; 4 and under free.')],
      x=f'Rather a show? <a href="#{cid("rudolph-the-red-nosed-reindeer-at-theatre-in-the-park-shawnee-ks")}" data-card="">Rudolph at Theatre in the Park</a> in Shawnee has an 11 am performance that day.'),
 dict(k='couple', who='Just the two of us', ti='The Luminary Walk', lede='Friday, December 18, Overland Park.',
      stops=[('5 pm', 'luminary-walk-overland-park-ks', 'Luminary Walk at the Arboretum', 'Timed tickets, $17, with live music and candlelit woods.')],
      x=f'Off a walk night? <a href="#{cid("the-twinkle-christmas-experience-at-strouds-overland-park-ks")}" data-card="">Twinkle at Stroud&rsquo;s</a> on 135th Street has no entrance fee; reserve a table.'),
]
TR_H = 'Christmas train rides near Overland Park'
TR_P = 'Union Station across the state line has a small train inside Holiday Reflections, and the Abilene and Smoky Valley Railroad runs its Cowtown Santa Express about two hours west.'
TRAINS = trains('Santa trains near Johnson County', [TRAIN_ROWS['kcmo'], TRAIN_ROWS['abilene']], 'Each ride&rsquo;s page has its dates and prices.')
BREAK_H = 'Things to do in Overland Park with kids December 26 to 30, 2026'
BREAK_P = 'After Christmas the Farmstead lights stay on to the end of the year, Knights of Lights opens December 26, 27, 30 and 31, and the Arboretum has one last Electric Glow night on the 26th.'
BREAK = auto_break(E)
CALM_P = 'Overland Park has two events planned for calmer visits: a sensory-friendly Santa at Cultivate and the Arboretum&rsquo;s Electric Glow nights, which have smaller crowds and no live music.'
CALM = [('Sensory friendly', [('sensory-friendly-santa-visit-at-cultivate-overland-park-ks', 'the host sets it up for kids who find busy Santa lines hard.'),
                              ('electric-glow-at-the-arboretum-overland-park-ks', 'smaller crowds and a low sensory evening, by the Arboretum&rsquo;s own description.')])] + auto_calm(E)[1:]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Johnson County',
            lede='The biggest traditions on the Kansas side are run by parks and volunteers: a children&rsquo;s farm, an arboretum, a nature center and a historic mansion.',
            steps=[('27 years', 'The Luminary Walk', 'The Arts and Recreation Foundation of Overland Park lists 2026 as the 27th Luminary Walk at the Arboretum.'),
                   ('The Farmstead', 'Holiday Lights on Farmstead Lane', 'Deanna Rose Children&rsquo;s Farmstead sets its lights to music you tune in on the car radio.'),
                   ('Strawberry Hill', 'Olde World Christmas', 'A Victorian mansion in Kansas City, Kansas, decorated for the season and shown on guided tours.'),
                   ('2026', 'This year', 'Knights of Lights lists half a million lights on the Renaissance Festival grounds in Bonner Springs.')],
            today=[('Holiday Lights on Farmstead Lane', 'Free, nightly through December 31.'), ('Luminary Walk', 'December 11, 12, 18 and 19.'),
                   ('Knights of Lights', 'Weekends to December 20, then most nights to December 31.'), ('KC Winter Wonderland', 'Fridays to Sundays to December 20.'),
                   ('Olde World Christmas', 'Weekend tours to December 20.')],
            kid='At the Farmstead, the lights on the barn move with the music, so the radio in your car is part of the show.')
HIST_FAQ = [('When are the Holiday Lights on Farmstead Lane in 2026?', 'Nightly through December 31, 2026, from 5 to 10 pm, at Deanna Rose Children&rsquo;s Farmstead, 13800 Switzer Road. It is free; you watch from your car and tune the radio to 90.5 FM.'),
            ('When is the Luminary Walk in Overland Park?', 'The traditional walk is Friday and Saturday, December 11 and 12, and Friday and Saturday, December 18 and 19, 2026, 5 to 9 pm at the Overland Park Arboretum. Tickets are $17, and children 5 and under are free with a ticket.'),
            ('Which towns does this guide cover?', 'Overland Park, Olathe, Lenexa, Shawnee, Leawood, Kansas City, Kansas, Bonner Springs and Leavenworth. Wichita and Topeka have their own guides, and Kansas City, Missouri has its own guide too.'),
            ('Is there a Christmas train near Overland Park?', 'The nearest is the Mini Holiday Express inside Union Station in Kansas City, Missouri. The Cowtown Santa Express runs from Abilene, about two hours west. Our Kansas train guide has the dates.')]
EXTRA_SQL = []
