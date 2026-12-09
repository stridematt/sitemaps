from ev_ma_all import pick
from reg_ma_base import MA, G, nb, cid_for, EVE, TRAIN_LINKS, TRAINS_ALL, TR_X
E = pick('mw'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): MetroWest's searches are the Festival of Trees at Elm Bank (~700 across
# "festival of trees wellesley", "elm bank festival of trees"; its event page sits at position 8 to 9 with about 20 clicks;
# also a Boston guide card), Waltham's Santa parade (~240, past, its page at position 4 with 79 clicks), the Wellesley holiday
# stroll (~60, past), Concord Museum&rsquo;s Family Trees (23), the Commonwealth Ballet Nutcracker (~90) and Gwendolyn&rsquo;s
# Nutty Nutcracker (38). "MetroWest" is the area's name; the guide leads with Family Trees, which no page of ours ranks
# for, and the weekend page with the Elm Bank Festival of Trees.
R = dict(MA, key='metrowest', lat=42.34, lng=-71.35, path=G.format('metrowest'), name='MetroWest',
         short='MetroWest', say='MetroWest', **{'in': 'in MetroWest'},
         h1='Christmas Events in MetroWest for Kids, Families and Couples (2026): Wellesley, Natick, Concord and Waltham',
         seo_title='MetroWest Christmas Events for Kids 2026',
         seo_desc='Christmas events in MetroWest: Family Trees at the Concord Museum, the Elm Bank Festival of Trees, two Nutcrackers and A Christmas Carol at the Wayside Inn, each checked.',
         towns=['Wellesley', 'Concord', 'Sudbury', 'Weston', 'Waltham', 'Natick'],
         picks=['family-trees-a-celebration-of-childrens-literature-concord-ma', 'festival-of-trees-wellesley-ma', 'the-nutcracker-by-commonwealth-ballet-at-regis-colleges-casey-theater-weston-ma',
                'gwendolyns-nutty-nutcracker-natick-ma', 'a-christmas-carol-at-longfellows-wayside-inn-sudbury-ma', 'christmastime-at-reagle-music-theatre-waltham-ma',
                'holiday-pops-with-the-firebird-pops-orchestra-at-umbrella-arts-concord-ma', 'trimming-the-tavern-at-the-golden-ball-tavern-museum-weston-ma'],
         nb=nb('metrowest'),
         faq_events=['family-trees-a-celebration-of-childrens-literature-concord-ma', 'festival-of-trees-wellesley-ma', 'the-nutcracker-by-commonwealth-ballet-at-regis-colleges-casey-theater-weston-ma',
                     'gwendolyns-nutty-nutcracker-natick-ma', 'a-christmas-carol-at-longfellows-wayside-inn-sudbury-ma', 'christmastime-at-reagle-music-theatre-waltham-ma'])

LEDE = ('MetroWest&rsquo;s Christmas is stories and stages. The Concord Museum turns picture books into decorated trees, the Garden at Elm Bank in Wellesley fills with lights and model trains, '
        'and the Wayside Inn in Sudbury reads A Christmas Carol in its chapel. There are two Nutcrackers, in Weston and a shorter narrated one in Natick, and Reagle&rsquo;s ChristmasTime in Waltham. '
        'We checked every event here on its host&rsquo;s page, so this guide lists only what is still to come.')
WHO = [('With our kids', 'Story trees and a scavenger hunt at <a href="/christmas-events/family-trees-a-celebration-of-childrens-literature-concord-ma">Family Trees at the Concord Museum</a>.'),
       ('With the grandparents and cousins', 'A big cast and a live orchestra at <a href="/christmas-events/christmastime-at-reagle-music-theatre-waltham-ma">Reagle&rsquo;s ChristmasTime</a> in Waltham.'),
       ('Just the two of us', '<a href="/christmas-events/a-christmas-carol-at-longfellows-wayside-inn-sudbury-ma">A Christmas Carol at the Wayside Inn</a>, then dinner in the inn&rsquo;s dining room.')]
HOW_H = 'How we&rsquo;d plan a MetroWest Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. MetroWest runs from Waltham out to Sudbury and Natick, so pick a town first; Weekend shows what runs on Saturday and Sunday.',
       '<strong>Open an event</strong> for times, prices, ages and a map. A short note for parents from us sits inside each one, with a calendar button below it.',
       '<strong>Get timed tickets for Elm Bank.</strong> Every visit to the Festival of Trees needs one, and peak days sell out; off-peak saves $5 an adult.']
BIG_P = 'The eight we would build a MetroWest December around, from Waltham to Sudbury. Every date is confirmed on the host&rsquo;s own page. Tap one for times, cost and a parent tip.'
FOUND_WHERE = 'in Wellesley, Concord, Sudbury, Weston, Waltham and Natick'
DAYS_H = 'Our perfect Christmas day in MetroWest, three ways'
DAYS_P = 'Two Saturdays and a Sunday: Concord with our kids, Waltham and Elm Bank with the whole family, and Sudbury for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Story trees in Concord, then a short Nutcracker', lede='Saturday, December 19, Concord and Natick.',
      stops=[('Morning', 'family-trees-a-celebration-of-childrens-literature-concord-ma', 'Family Trees at the Concord Museum', 'Dozens of picture-book trees and a scavenger hunt.'),
             ('1 pm', 'gwendolyns-nutty-nutcracker-natick-ma', 'Gwendolyn&rsquo;s Nutty Nutcracker', 'An hour long and narrated, in Natick.')],
      x=f'Want the full ballet? <a href="#{cid("the-nutcracker-by-commonwealth-ballet-at-regis-colleges-casey-theater-weston-ma")}" data-card="">Commonwealth Ballet</a> dances at 1 and 6 that day in Weston.'),
 dict(k='family', who='With the whole family', ti='ChristmasTime in Waltham, then Elm Bank', lede='Saturday, December 12, Waltham and Wellesley.',
      stops=[('Noon', 'christmastime-at-reagle-music-theatre-waltham-ma', 'ChristmasTime at Reagle', 'More than 100 performers and a live orchestra.'),
             ('Later', 'festival-of-trees-wellesley-ma', 'Festival of Trees at Elm Bank', 'Book a timed ticket for after the show.')],
      x=f'Free that day? <a href="#{cid("trimming-the-tavern-at-the-golden-ball-tavern-museum-weston-ma")}" data-card="">Trimming the Tavern</a> in Weston is free until 4, its last day.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas Carol and dinner at the Wayside Inn', lede='Sunday, December 13. We&rsquo;d book the sitter for 4.',
      stops=[('4:30 pm', 'a-christmas-carol-at-longfellows-wayside-inn-sudbury-ma', 'A Christmas Carol at the Wayside Inn', 'A staged reading in the Martha-Mary Chapel.'),
             ('After', '', 'Dinner at the Wayside Inn', 'The inn&rsquo;s dining room is on the same grounds.')],
      x=f'Rather hear an orchestra? The <a href="#{cid("holiday-pops-with-the-firebird-pops-orchestra-at-umbrella-arts-concord-ma")}" data-card="">Firebird Pops</a> play Concord on Friday, December 11, at 7:30.'),
]
TR_H = 'Christmas train rides near MetroWest'
TR_P = 'There is no Christmas train in MetroWest itself; the model trains at Elm Bank are the closest. The Santa trains are south of Boston and in the Berkshires.'
TRAINS = [TRAINS_ALL]
BREAK_H = 'Things to do in MetroWest with kids December 26 to 30, 2026'
BREAK_P = 'Two of the biggest stay open into the week after Christmas.'
BREAK = [('Saturday, December 26 to Monday, December 28', [('festival-of-trees-wellesley-ma', 'the last days of the Festival of Trees, closing December 28.')]),
         ('Through January 3', [('family-trees-a-celebration-of-childrens-literature-concord-ma', 'the story trees during museum hours.')])]
CALM_P = 'None of the hosts here bill an event as sensory friendly. Gwendolyn&rsquo;s Nutty Nutcracker is an hour long and narrated, and the Concord Museum&rsquo;s trees can be seen at your own pace.'
CALM = [('Short shows', [('gwendolyns-nutty-nutcracker-natick-ma', 'an hour, narrated, three performances.')]),
        ('At your own pace', [('family-trees-a-celebration-of-childrens-literature-concord-ma', 'a walk-through with books to curl up with.')])]
NEAR = nb('metrowest')
HIST = dict(h='The story of Christmas in MetroWest',
            lede='MetroWest&rsquo;s holiday traditions lean on its old houses and its stages. Commonwealth Ballet&rsquo;s Nutcracker is in its 35th season.',
            steps=[('35 seasons', 'Commonwealth Ballet&rsquo;s Nutcracker', 'The company is in its 35th season, dancing at Regis College in Weston.'),
                   ('6 years', 'Gwendolyn&rsquo;s Nutty Nutcracker', 'The Community Dance Academy&rsquo;s narrated Nutcracker, from a local children&rsquo;s author&rsquo;s story, is in its sixth year.'),
                   ('Old houses', 'The Wayside Inn and the Golden Ball Tavern', 'Two historic stops dress for the season: a Christmas Carol reading in the inn&rsquo;s chapel and the tavern trimmed for A Winter&rsquo;s Tale.'),
                   ('2026', 'This year', 'The Concord Museum&rsquo;s Family Trees adds new titles, including books by local authors and illustrators.')],
            today=[('Family Trees', 'picture-book trees in Concord through January 3.'), ('Festival of Trees at Elm Bank', 'Wednesdays to Sundays through December 28.'),
                   ('The Nutcracker', 'Commonwealth Ballet in Weston, December 18 to 20.'), ('ChristmasTime', 'Reagle&rsquo;s last weekend, December 12 and 13.')],
            kid='Every tree at Family Trees is decorated to tell the story of one picture book, so kids can spot the books they know.')
HIST_FAQ = [('When is the Festival of Trees at Elm Bank in 2026?', 'Wednesdays to Sundays through December 27, 2026, plus Monday, December 28, closed Christmas Day. Every visit needs a timed ticket: $29 adults and $10 kids 3 to 17 on peak days, $24 and $8 off-peak, with 2 and under free.'),
            ('When is Commonwealth Ballet&rsquo;s Nutcracker?', 'Friday, December 18 at 7 pm, Saturday, December 19 at 1 and 6 pm, and Sunday, December 20 at 1 pm, at the Eleanor Welch Casey Theater at Regis College in Weston.'),
            ('Which towns does this guide cover?', 'Natick, Framingham, Wellesley, Weston, Sudbury, Concord, Acton, Lexington, Hopkinton, Milford, Needham and Waltham. Boston has its own city guide.'),
            ('Is there a Christmas train near MetroWest?', 'The model trains at the Elm Bank Festival of Trees are the closest. The Santa trains are Edaville in Carver, the Cape Cod Central in Buzzards Bay and the Tinseliner in Adams.')]
EXTRA_SQL = []
