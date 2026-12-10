from ev_il_all import pick
from reg_il_base import IL, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('dp'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Winter Lights at Central Park in Oak Brook is the most searched event here
# (its page: 2,582 impressions), then Holiday Lights in Lilacia Park in Lombard (957), the Wheaton parade (past) and the
# Bloomingdale and Downers Grove tree lightings (past). The guide leads with Oak Brook's lights, the weekend page with Lilacia
# Park. The towns people type most are Wheaton, Elmhurst, Oak Park and Glen Ellyn; the title says DuPage County.
R = dict(IL, key='dupage-county', lat=41.86, lng=-88.03, path=G.format('dupage-county'), name='Wheaton and DuPage County',
         short='DuPage County', say='DuPage County', **{'in': 'in Wheaton and DuPage County'},
         h1='Christmas Events in Wheaton, DuPage County and Oak Park for Kids, Families and Couples (2026)',
         seo_title='DuPage County Christmas Events 2026: Lights, Santa and More',
         seo_desc='Christmas in DuPage County and Oak Park: free Winter Lights in Oak Brook, Lilacia Park in Lombard, Cantigny, Kline Creek Farm and Santa in Wheaton.',
         towns=['Wheaton', 'Glen Ellyn', 'Elmhurst', 'Lombard', 'Oak Brook', 'Downers Grove', 'Hinsdale', 'Bloomingdale', 'Carol Stream', 'West Chicago',
                'Westmont', 'Darien', 'Addison', 'Bensenville', 'Oak Park', 'Berwyn', 'Cicero', 'La Grange', 'Franklin Park', 'Woodridge'],
         picks=['winter-lights-at-central-park-in-oak-brook-il', 'holiday-lights-in-lilacia-park-lombard-il', 'a-marvelous-christmas-light-show-wheaton-il',
                'ice-skating-at-christmas-at-cantigny-wheaton-il', 'winter-holidays-at-kline-creek-farm-west-chicago-il', 'nights-of-lights-in-adams-park-wheaton-il',
                'holiday-flower-show-at-wilder-park-conservatory-elmhurst-il', 'salt-creek-ballet-the-nutcracker-glen-ellyn-il',
                'santa-house-in-downtown-glen-ellyn-il', 'visits-with-santa-at-his-house-in-downtown-downers-grove-il',
                'home-for-the-holidays-in-downtown-oak-park-il', 'hinsdale-for-the-holidays-il'],
         nb=nb('dupage-county'),
         faq_events=['winter-lights-at-central-park-in-oak-brook-il', 'holiday-lights-in-lilacia-park-lombard-il', 'ice-skating-at-christmas-at-cantigny-wheaton-il',
                     'winter-holidays-at-kline-creek-farm-west-chicago-il', 'salt-creek-ballet-the-nutcracker-glen-ellyn-il', 'hinsdale-for-the-holidays-il'])

LEDE = ('DuPage County is where we would go for free Christmas lights. Winter Lights at Central Park in Oak Brook is on every evening to January 3, Lilacia Park in Lombard lights up nightly from 4:30, '
        'and Adams Park in Wheaton glows downtown. For a paid night out there is Cantigny in Wheaton, with its rink and Sunday light shows. Around them: Kline Creek Farm&rsquo;s 1890s farmhouse, '
        'the Wilder Park flower show, Santa houses in Glen Ellyn and Downers Grove, and Oak Park and Berwyn next door. We checked every listing with its host, and past events are gone.')
WHO = [('With our kids', f'A Saturday at the free <a href="/christmas-events/santa-house-in-downtown-glen-ellyn-il">Santa House in Glen Ellyn</a>, then the lights in Lilacia Park after dark.'),
       ('With the grandparents and cousins', 'A daytime visit to <a href="/christmas-events/winter-holidays-at-kline-creek-farm-west-chicago-il">Kline Creek Farm</a>, free, and the Wilder Park conservatory&rsquo;s holiday flower show.'),
       ('Just the two of us', 'An evening skate at <a href="/christmas-events/ice-skating-at-christmas-at-cantigny-wheaton-il">Christmas at Cantigny</a>, then a walk through Oak Brook&rsquo;s Winter Lights.')]
HOW_H = 'How we&rsquo;d plan a DuPage County Christmas with this guide'
HOW = ['<strong><a href="#find">Narrow it by town</a></strong>. Wheaton, Glen Ellyn and Lombard sit in the middle of the county; Elmhurst, Oak Brook and Hinsdale are east toward the city; Oak Park, Berwyn and Cicero border Chicago.',
       '<strong>Open a card</strong> for its times, price, ages and map, our note for parents, and a button to save it to your calendar.',
       '<strong>Make it a lights night.</strong> Oak Brook, Lilacia Park and Adams Park are free and a short drive apart, so two fit in one evening.']
BIG_P = 'The twelve we would plan a DuPage December around, from Oak Brook&rsquo;s lights to Oak Park&rsquo;s downtown Saturday. Dates match each organizer&rsquo;s own listing; tap a card for the details.'
FOUND_WHERE = 'in Wheaton, Glen Ellyn, Elmhurst, Lombard, Oak Brook, Downers Grove, Hinsdale, Bloomingdale, West Chicago and Oak Park'
DAYS_H = 'Our perfect DuPage County Christmas day, three ways'
DAYS_P = 'A Santa Saturday with our kids, a farm and lights day with the family, and a Cantigny evening for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa downtown, then free lights', lede='Saturday, December 12, Wheaton, Glen Ellyn and Lombard.',
      stops=[('11 am', 'santa-and-mrs-claus-at-the-w-tent-wheaton-il', 'Santa and Mrs. Claus at the W Tent', 'Free, 11 am to 1 pm.'),
             ('Afternoon', 'santa-house-in-downtown-glen-ellyn-il', 'Santa House in Downtown Glen Ellyn', 'Free; toy and pantry donations collected.'),
             ('After dark', 'holiday-lights-in-lilacia-park-lombard-il', 'Holiday Lights in Lilacia Park', 'Free, 4:30 to 10 pm.')],
      x=f'Rather Hinsdale? <a href="#{cid("hinsdale-for-the-holidays-il")}" data-card="">Hinsdale for the Holidays</a> is free that day, 11 am to 2 pm in Burlington Park.'),
 dict(k='family', who='With the whole family', ti='A farm, a conservatory and the Oak Brook lights', lede='A Saturday or Sunday to January 3 (the farm is open Thursday to Monday).',
      stops=[('10 am', 'winter-holidays-at-kline-creek-farm-west-chicago-il', 'Winter Holidays at Kline Creek Farm', 'Free house tours on the hour, 10 am to 4 pm.'),
             ('2 pm', 'holiday-flower-show-at-wilder-park-conservatory-elmhurst-il', 'Holiday Flower Show at Wilder Park', 'Free, 8 am to 6 pm.'),
             ('4:30 pm', 'winter-lights-at-central-park-in-oak-brook-il', 'Winter Lights at Central Park', 'Free, every evening 4:30 to 9:30.')],
      x=f'On a Saturday? The free <a href="#{cid("explore-elmhurst-holly-trolley-il")}" data-card="">Holly Trolley</a> loops downtown Elmhurst.'),
 dict(k='couple', who='Just the two of us', ti='Skating and a light show at Cantigny', lede='Sunday, December 13, Wheaton.',
      stops=[('Afternoon', 'ice-skating-at-christmas-at-cantigny-wheaton-il', 'Ice Skating at Christmas at Cantigny', '$7 rink admission.'),
             ('Evening', 'a-marvelous-christmas-light-show-wheaton-il', 'A Marvelous Christmas Light Show', 'One of five Sundays at Cantigny.')],
      x=f'Rather ballet? <a href="#{cid("salt-creek-ballet-the-nutcracker-glen-ellyn-il")}" data-card="">Salt Creek Ballet&rsquo;s Nutcracker</a> plays Glen Ellyn December 18 to 20.'),
]
TR_H = 'Christmas train rides near DuPage County'
TR_P = 'The Santa Express runs on Metra from Wheaton and was sold out when we checked. The Happy Holiday Railway in Union and the trolley in South Elgin are about 45 minutes away.'
TRAINS = trains('Santa trains near DuPage County', [TRAIN_ROWS['wheaton'], TRAIN_ROWS['elgin'], TRAIN_ROWS['union']],
                'Metra out of Wheaton, the Fox River Trolley Museum in South Elgin and the Illinois Railway Museum in Union.')
BREAK_H = 'Things to do in DuPage County with kids December 26 to 30, 2026'
BREAK_P = 'The free lights in Oak Brook, Lombard and Wheaton, Kline Creek Farm and the Wilder Park flower show all stay open over the break.'
BREAK = auto_break(E)
CALM_P = 'Oak Brook&rsquo;s Winter Lights sets aside a sensory friendly half hour every evening, 4 to 4:30, with static lights and no music, and the library storytimes in Bloomingdale are small and short.'
CALM = auto_calm(E)
NEAR = nb('dupage-county')
HIST = dict(h='The story of Christmas in DuPage County',
            lede='DuPage keeps Christmas in its parks: a living history farm, a Victorian cottage and the lights in Lombard&rsquo;s lilac garden.',
            steps=[('1890s', 'Kline Creek Farm', 'The forest preserve&rsquo;s farmhouse in West Chicago shows winter holidays as a DuPage farm family kept them in the 1890s.'),
                   ('Victorian', 'The Victorian Cottage Museum', 'The Lombard Historical Society opens its cottage for Christmas tours in December.'),
                   ('Wheaton', 'Christmas at Cantigny', 'Cantigny Park lights its gardens and opens a rink for the season.'),
                   ('2026', 'This year', 'Oak Brook&rsquo;s Winter Lights at Central Park run every evening from November 20 to January 3.')],
            today=[('Winter Lights at Central Park', 'Oak Brook, free to January 3.'), ('Holiday Lights in Lilacia Park', 'Lombard, free to January 3.'),
                   ('Christmas at Cantigny', 'Wheaton, skating to January 3.'), ('Kline Creek Farm', 'West Chicago, free to January 4.'),
                   ('Salt Creek Ballet&rsquo;s Nutcracker', 'Glen Ellyn, December 18 to 20.')],
            kid='At the Santa House in downtown Glen Ellyn, Santa waits in the Main Street pedway on weekends through December 20.')
HIST_FAQ = [('When are the Oak Brook Winter Lights in 2026?', 'Every evening from November 20, 2026 to January 3, 2027, 4:30 to 9:30 pm, at Central Park in Oak Brook. The Oak Brook Park District lists it as free.'),
            ('Are the Lilacia Park lights in Lombard free?', 'Yes. The lights are on daily from 4:30 to 10 pm from December 6 to January 3, and the Lombard Park District lists them as free.'),
            ('Which towns does this guide cover?', 'Wheaton, Glen Ellyn, Elmhurst, Lombard, Oak Brook, Downers Grove, Hinsdale, Bloomingdale, Carol Stream, West Chicago, Westmont, Darien, Addison and Bensenville, plus Oak Park, Berwyn, Cicero and La Grange.'),
            ('What is free at Christmas in DuPage County?', 'The lights in Oak Brook, Lombard and Wheaton, Kline Creek Farm, the Wilder Park flower show, the Elmhurst Holly Trolley and the Santa houses in Glen Ellyn and Downers Grove are free.')]
EXTRA_SQL = []
