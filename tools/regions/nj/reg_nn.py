from ev_nj_all import pick
from reg_nj_base import NJ, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('north-jersey'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the Turtle Back Zoo lights lead every North Jersey search ("turtle back zoo
# christmas lights" 1,087, "turtle back zoo holiday lights 2026" 914 and a dozen more; its event page had 8,295 impressions and
# 33 clicks at 8.5, and event pages have been noindex since Dec 9). Then the Whippany Polar Express (the ride page wins it),
# the Newark (693) and Jersey City (426) town pages, "jersey city tree lighting" (past) and the Jersey Nutcracker (711).
# The guide leads with the Turtle Back Zoo lights; the weekend page with the Christmas Festival on the Morristown Green.
R = dict(NJ, key='north-jersey', lat=40.80, lng=-74.25, path=G.format('north-jersey'), name='Newark, Jersey City and North Jersey',
         short='North Jersey', say='North Jersey', **{'in': 'in North Jersey'},
         h1='Christmas Events in Newark, Jersey City and Morristown for Kids, Families and Couples (2026)',
         seo_title='North Jersey Christmas Events 2026: Turtle Back Zoo Lights and More',
         seo_desc='Christmas events in North Jersey: Turtle Back Zoo lights in West Orange, the Morristown Green festival, pajama nights at Liberty Science Center and Nutcrackers.',
         towns=['Newark', 'Jersey City', 'Hoboken', 'West Orange', 'Morristown', 'Chatham', 'Paramus', 'Elizabeth', 'Union', 'Rahway', 'Westfield', 'Nutley', 'Bergenfield', 'Clifton', 'Hawthorne', 'Secaucus'],
         picks=['holiday-lights-at-turtle-back-zoo-west-orange-nj', 'christmas-festival-at-the-morristown-green-nj', 'holiday-pajama-party-jersey-city-nj',
                'bergen-countys-winter-wonderland-at-van-saun-county-park-paramus-nj', 'snow-village-winter-wonderland-at-chatham-emergency-squad-nj',
                'new-jersey-ballets-the-nutcracker-with-new-jersey-symphony-morristown-nj', 'jersey-nutcracker-at-loews-jersey-theatre-jersey-city-nj',
                'meet-and-greet-with-santa-at-turtle-back-zoo-west-orange-nj', 'community-day-winter-wonderland-newark-nj', 'kwanzaa-family-festival-and-marketplace-newark-nj',
                'happy-holiday-market-jersey-city-nj', 'santas-circus-rahway-nj'],
         nb=nb('north-jersey'),
         faq_events=['holiday-lights-at-turtle-back-zoo-west-orange-nj', 'christmas-festival-at-the-morristown-green-nj', 'holiday-pajama-party-jersey-city-nj',
                     'bergen-countys-winter-wonderland-at-van-saun-county-park-paramus-nj', 'snow-village-winter-wonderland-at-chatham-emergency-squad-nj',
                     'new-jersey-ballets-the-nutcracker-with-new-jersey-symphony-morristown-nj'])

LEDE = ('North Jersey packs a lot of Christmas into a short drive. The Turtle Back Zoo in West Orange lights more than 50 animal and winter figures every night through December 31, free with no reservation, '
        'and Santa sits in the zoo&rsquo;s gazebo on the same evenings. Morristown turns its Green into a weekend festival with a miniature train, Liberty Science Center holds pajama nights in Jersey City, '
        'and Bergen County runs a Winter Wonderland with skating at Van Saun Park. Each listing comes from its host&rsquo;s own page, and the ones already over are gone.')
WHO = [('With our kids', f'A free evening at <a href="/christmas-events/holiday-lights-at-turtle-back-zoo-west-orange-nj">Holiday Lights at Turtle Back Zoo</a>, with Santa in the gazebo.'),
       ('With the grandparents and cousins', 'Weekend afternoons at the <a href="/christmas-events/christmas-festival-at-the-morristown-green-nj">Christmas Festival on the Morristown Green</a>; the activities are free.'),
       ('Just the two of us', '<a href="/christmas-events/new-jersey-ballets-the-nutcracker-with-new-jersey-symphony-morristown-nj">The Nutcracker with the New Jersey Symphony</a> at Mayo Performing Arts Center.')]
HOW_H = 'How we&rsquo;d use this guide for a North Jersey Christmas'
HOW = ['<strong><a href="#find">Start with the town filter</a></strong>. Newark, Jersey City and Hoboken are minutes apart by PATH; West Orange, Morristown and Chatham sit west along Route 24, and Paramus and Bergenfield are up in Bergen County.',
       '<strong>Open a card</strong> for its hours, prices, ages, a map, our note for parents and an add-to-calendar button.',
       '<strong>Book the ticketed nights early.</strong> The Liberty Science Center pajama nights, the Van Saun Winter Wonderland and the Nutcrackers sell by date, and the Saturdays before Christmas go first.']
BIG_P = 'The twelve we would build a North Jersey December around, from the zoo in West Orange to the waterfront in Jersey City. Every date matches its host; open a card for prices and our note.'
TRAIN_LINKS = TRAIN_LINKS
FOUND_WHERE = 'in Newark, Jersey City, Hoboken, West Orange, Morristown, Paramus, Elizabeth and Rahway'
DAYS_H = 'Our perfect Christmas day in North Jersey, three ways'
DAYS_P = 'Two Saturdays and a Friday night: a museum and the zoo lights with our kids, a Nutcracker and pajama night with the whole family, and the symphony for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A museum afternoon, then the zoo lights', lede='Saturday, December 12, Newark and West Orange.',
      stops=[('Noon', 'community-day-winter-wonderland-newark-nj', 'Community Day: Winter Wonderland', 'Free at the Newark Museum of Art; register ahead.'),
             ('5 pm', 'holiday-lights-at-turtle-back-zoo-west-orange-nj', 'Holiday Lights at Turtle Back Zoo', 'Free, no reservation; Santa is in the gazebo from 5.')],
      x=f'Closer to Morris County? <a href="#{cid("snow-village-winter-wonderland-at-chatham-emergency-squad-nj")}" data-card="">Snow Village in Chatham</a> is free that afternoon from 3 to 6.'),
 dict(k='family', who='With the whole family', ti='A Nutcracker, then pajamas at the science center', lede='Saturday, December 19, Jersey City.',
      stops=[('11 am', 'jersey-nutcracker-at-loews-jersey-theatre-jersey-city-nj', 'Jersey Nutcracker', 'At Loew&rsquo;s Jersey Theatre; a second show at 4 pm.'),
             ('5:30 pm', 'holiday-pajama-party-jersey-city-nj', 'Holiday Pajama Party', 'Liberty Science Center, to 9:30 pm; come in pajamas.')],
      x=f'Rather stay in Newark? The <a href="#{cid("kwanzaa-family-festival-and-marketplace-newark-nj")}" data-card="">Kwanzaa Family Festival</a> at NJPAC is free that day, 1 to 6 pm.'),
 dict(k='couple', who='Just the two of us', ti='The Green, then the symphony', lede='Friday, December 11, Morristown. We&rsquo;d book the sitter early.',
      stops=[('Early evening', 'christmas-festival-at-the-morristown-green-nj', 'Christmas Festival on the Morristown Green', 'Free; the train runs weekends only.'),
             ('7:30 pm', 'new-jersey-ballets-the-nutcracker-with-new-jersey-symphony-morristown-nj', 'The Nutcracker with the New Jersey Symphony', 'Mayo Performing Arts Center, a short walk from the Green.')],
      x=f'Rather laugh? <a href="#{cid("santas-circus-rahway-nj")}" data-card="">Santa&rsquo;s Circus</a> plays Rahway on Friday, December 18, at 8 pm.'),
]
TR_H = 'Christmas train rides near North Jersey'
TR_P = 'The Polar Express leaves Whippany on the Morristown and Erie Railway, and the Tri-State Railway Historical Society runs Ride With Santa in Wayne. Flemington&rsquo;s Santa Express is about an hour west.'
TRAINS = trains([TRAIN_ROWS['whippany'], TRAIN_ROWS['wayne'], TRAIN_ROWS['flemington']], 'Whippany, Wayne and Flemington.', 'Santa trains near North Jersey')
BREAK_H = 'Things to do in North Jersey with kids December 26 to 30, 2026'
BREAK_P = 'The zoo lights stay on to New Year&rsquo;s Eve, Van Saun runs to January 3, and Cirque Dreams plays Newark on December 26.'
BREAK = auto_break(E)
CALM_P = 'Plenty here is small and short: library storytimes with Mrs. Claus in Clifton, Hawthorne and Secaucus, and toddler movie mornings in Bergenfield.'
CALM = auto_calm(E)
NEAR = nb('north-jersey')
HIST = dict(h='The story of Christmas in North Jersey',
            lede='North Jersey&rsquo;s December runs from county parks to big stages, a short train ride from New York.',
            steps=[('Zoo', 'Turtle Back Zoo', 'Essex County&rsquo;s zoo in West Orange lights more than 50 figures each December, free to walk.'),
                   ('Town green', 'Morristown', 'The Green hosts a Christmas festival every weekend before Christmas, with a miniature train.'),
                   ('Stages', 'Nutcrackers', 'Morristown, Jersey City, Newark and Rahway each stage a Nutcracker in December.'),
                   ('2026', 'This year', 'Bergen County&rsquo;s Winter Wonderland at Van Saun Park is in its 11th year.')],
            today=[('Holiday Lights at Turtle Back Zoo', 'nightly to December 31.'), ('Christmas Festival on the Morristown Green', 'weekends to December 20.'),
                   ('Holiday Pajama Party', 'Liberty Science Center, Friday and Saturday nights.'), ('Winter Wonderland at Van Saun', 'Fridays to Sundays, to January 3.'),
                   ('Snow Village in Chatham', 'free, weekends to December 20.')],
            kid='At the Snow Village in Chatham, volunteers from the town&rsquo;s emergency squad build a whole miniature town with a model train, and visiting is free.')
HIST_FAQ = [('When are the Turtle Back Zoo holiday lights in 2026?', 'Nightly from December 4 to December 31, 2026, 5 to 9 pm, closed December 24 and 25. The zoo says admission is free and no reservation is needed.'),
            ('Is the Christmas Festival on the Morristown Green free?', 'Yes. The host lists the activities as free; a photo with Santa is $15, and the miniature train runs on Saturdays and Sundays.'),
            ('Which towns does this guide cover?', 'Newark, Jersey City, Hoboken, Secaucus, Elizabeth, Union, Rahway, Westfield, West Orange, Nutley, Clifton, Hawthorne, Paramus, Bergenfield, Morristown and Chatham. The Jersey Shore and South Jersey have their own guides.'),
            ('What is free at Christmas in North Jersey?', 'The Turtle Back Zoo lights and its Santa meet and greet, the Morristown Green festival, the Snow Village in Chatham, the Newark Museum community day and the Kwanzaa Family Festival at NJPAC are free.')]
EXTRA_SQL = []
