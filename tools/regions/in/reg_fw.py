from ev_in_all import pick
from reg_in_base import IN, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('fw'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Fort Wayne town page had 1,078 impressions (31 clicks), the most of any
# Indiana town page. By event: Blue Jacket's Fantasy of Lights' own page 3,455 impressions with 14 clicks at 7.9 ("fantasy
# of lights fort wayne" 420, "blue jacket lights fort wayne" 75), so it keeps its page (guideSkip), as does the Holiday
# Promenade at the Pitch (235, 5 clicks at 8.0). The Festival of Gingerbread's page sits at 9.1 (851 impressions, 4 clicks;
# "gingerbread festival fort wayne" 291 and "festival of gingerbread fort wayne" 85), and Wild Lights at the zoo at 8.5 (849,
# 2 clicks; "fort wayne zoo lights 2026" 167). "Fort Wayne" leads the title; the guide leads with Wild Lights, the weekend
# page with the Festival of Gingerbread. The Festival of Trees and the Night of Lights are over for 2026.
R = dict(IN, key='fort-wayne-area', lat=41.08, lng=-85.14, path=G.format('fort-wayne'), name='Fort Wayne and Northeast Indiana',
         short='Fort Wayne', say='Fort Wayne and Northeast Indiana', **{'in': 'in Fort Wayne and Northeast Indiana'},
         h1='Christmas Events in Fort Wayne and Northeast Indiana for Kids, Families and Couples (2026)',
         seo_title='Fort Wayne Christmas Events 2026 for Kids',
         seo_desc='Christmas events in Fort Wayne and New Haven: Wild Lights at the zoo, the Festival of Gingerbread, Santa Saturdays and the Indiana Christmas Train, each checked.',
         towns=['Fort Wayne', 'New Haven', 'Monroeville', 'Pleasant Lake'],
         picks=['wild-lights-at-the-fort-wayne-zoo-in', 'festival-of-gingerbread-fort-wayne-in', 'blue-jackets-fantasy-of-lights-fort-wayne-in',
                'holiday-promenade-at-the-pitch-fort-wayne-in', 'winter-wonderlab-fort-wayne-in', 'santa-saturdays-fort-wayne-in',
                '1-night-light-display-at-the-botanical-conservatory-fort-wayne-in', 'indiana-christmas-train-pleasant-lake-in',
                'fort-wayne-ballet-the-nutcracker-in', 'a-christmas-carol-a-fort-wayne-tradition-in', 'fort-wayne-philharmonic-holiday-pops-in',
                'boars-head-and-yule-log-festival-at-plymouth-congregational-church-fort-wayne-in'],
         nb=nb('fort-wayne'),
         faq_events=['wild-lights-at-the-fort-wayne-zoo-in', 'festival-of-gingerbread-fort-wayne-in', 'santa-saturdays-fort-wayne-in',
                     'winter-wonderlab-fort-wayne-in', 'countdown-to-noon-fort-wayne-in', 'breakfast-with-santa-new-haven-in'])

LEDE = ('Fort Wayne does its Christmas in lights, and most of them are a short drive apart on the north side. Wild Lights fills the Fort Wayne Zoo on select nights into the new year, Blue Jacket&rsquo;s Fantasy of Lights winds three miles through Franke Park next door, and the Holiday Promenade fills Ruoff Mortgage Stadium on Bass Road. '
        'Indoors, the Festival of Gingerbread is in the Shields Room at The History Center until December 20, Santa sits in the Botanical Conservatory on Saturday afternoons, and Science Central&rsquo;s Winter WonderLab runs into January. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'An early evening at <a href="/christmas-events/wild-lights-at-the-fort-wayne-zoo-in">Wild Lights</a>, with cookies to decorate and the zoo railroad.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/festival-of-gingerbread-fort-wayne-in">Festival of Gingerbread</a> at The History Center, an easy indoor hour for every age.'),
       ('Just the two of us', '<a href="/christmas-events/a-christmas-carol-a-fort-wayne-tradition-in">A Christmas Carol</a> in the Old Barn at Salomon Farm Park.')]
HOW_H = 'How we&rsquo;d plan a Fort Wayne Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Almost everything is inside Fort Wayne, with the zoo and Franke Park on the north side, the museums downtown, Ruoff Mortgage Stadium on the northwest side, New Haven just east and Pleasant Lake&rsquo;s train about 40 minutes north.',
       '<strong>Open a card</strong> for its times, cost, ages, a map and our note. Free means the host says free; &ldquo;no price listed&rdquo; means the host did not say.',
       '<strong>Pair the lights by the map.</strong> The zoo and Franke Park share a corner of the north side, so Wild Lights on foot and the Fantasy of Lights by car fit one evening if the kids last.']
BIG_P = 'Twelve we would build a Fort Wayne December around, from the zoo and the gingerbread room to a train out of Pleasant Lake. Dates come from each host; tap a card for prices and our note.'
FOUND_WHERE = 'in Fort Wayne, New Haven, Monroeville and Pleasant Lake'
DAYS_H = 'Our perfect Christmas day in Fort Wayne, three ways'
DAYS_P = 'A Saturday of Santa and lights with our kids, an indoor day with the whole family, and a night out for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa in the garden, lights at the zoo', lede='Saturday, December 12, Fort Wayne.',
      stops=[('Noon', 'santa-saturdays-fort-wayne-in', 'Santa Saturdays', 'Santa sits in the Botanical Conservatory from noon to 4, with a cookie break at 2.'),
             ('5:30 pm', 'wild-lights-at-the-fort-wayne-zoo-in', 'Wild Lights', 'The gates open at 5:30; decorate a cookie and ride the zoo railroad before bedtime.')],
      x=f'Rather drive than walk? <a href="#{cid("blue-jackets-fantasy-of-lights-fort-wayne-in")}" data-card="">Blue Jacket&rsquo;s Fantasy of Lights</a> is a three-mile loop through Franke Park.'),
 dict(k='family', who='With the whole family', ti='Gingerbread and a science day', lede='Sunday, December 13, downtown Fort Wayne.',
      stops=[('10 am', 'winter-wonderlab-fort-wayne-in', 'Winter WonderLab', 'Sled races and a marshmallow launcher at Science Central, included with admission.'),
             ('After lunch', 'festival-of-gingerbread-fort-wayne-in', 'Festival of Gingerbread', 'The gingerbread houses in The History Center&rsquo;s Shields Room, a short drive away.')],
      x=f'Want a show too? <a href="#{cid("a-christmas-carol-a-fort-wayne-tradition-in")}" data-card="">A Christmas Carol</a> plays its last weekend in the Old Barn at Salomon Farm Park.'),
 dict(k='couple', who='Just the two of us', ti='Lights at the stadium, then The Nutcracker', lede='Friday, December 11, Fort Wayne. We&rsquo;d book the sitter early.',
      stops=[('5 pm', 'holiday-promenade-at-the-pitch-fort-wayne-in', 'Holiday Promenade', 'A walk through the lights at Ruoff Mortgage Stadium; Friday hours run to 9:30.'),
             ('7:30 pm', 'fort-wayne-ballet-the-nutcracker-in', 'The Nutcracker', 'Fort Wayne Ballet&rsquo;s 70th season Nutcracker at the Arts United Center, its last weekend.')],
      x=f'Thursday instead? The <a href="#{cid("1-night-light-display-at-the-botanical-conservatory-fort-wayne-in")}" data-card="">$1 Night Light Display</a> at the conservatory runs 5 to 8 pm.'),
]
TR_H = 'Christmas train rides near Fort Wayne'
TR_P = 'The Indiana Christmas Train leaves Pleasant Lake, about 40 minutes north, on December weekends, with Santa on every ride. Its page and the other Indiana rides are on our train guide.'
TRAINS = trains(['pleasantlake', 'noblesville', 'northjudson', 'frenchlick'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Fort Wayne with kids December 26 to 30, 2026'
BREAK_P = 'The zoo, the stadium lights and Science Central all keep going after Christmas, and the Boar&rsquo;s Head and Yule Log Festival is December 28 to 30.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the Allen County Public Library keeps its Santa storytime short and small, and the conservatory&rsquo;s weekday light nights are rarely crowded.'
CALM = auto_calm(E)
NEAR = nb('fort-wayne')
HIST = dict(h='The story of Christmas in Fort Wayne',
            lede='Fort Wayne&rsquo;s Christmas leans on its institutions: a zoo, a history museum full of gingerbread, a ballet with a seventy year Nutcracker and a church festival that turns fifty this year.',
            steps=[('70 seasons', 'The Fort Wayne Ballet', 'The company&rsquo;s Nutcracker opens its 70th season this December at the Arts United Center.'),
                   ('50 years', 'Boar&rsquo;s Head and Yule Log', 'Plymouth Congregational Church holds its 50th Boar&rsquo;s Head and Yule Log Festival December 28 to 30.'),
                   ('Franke Park', 'Fantasy of Lights', 'Blue Jacket&rsquo;s three-mile drive-through show winds through the park beside the zoo.'),
                   ('2026', 'This year', 'Wild Lights adds 300,000 new lights to the zoo, for more than a million in all.')],
            today=[('Wild Lights', 'Select nights to January 3, 2027, 5:30 to 9 pm.'), ('Festival of Gingerbread', 'Daily at The History Center to December 20.'),
                   ('Santa Saturdays', 'December 12 and 19, noon to 4 pm, Botanical Conservatory.'), ('Holiday Promenade', 'To January 2, 2027, closed Mondays.'),
                   ('Winter WonderLab', 'Science Central, to January 31, 2027.')],
            kid='At Wild Lights, look for the tree the elves light each night, then count the animals you can spot made of lights.')
HIST_FAQ = [('When is Wild Lights at the Fort Wayne Zoo in 2026?', 'On select nights from November 13, 2026 to January 3, 2027, 5:30 to 9 pm. In December it is open Wednesday to Sunday through December 13, then nightly from December 16 to 31, closed December 24 and 25. General admission is $12 in December.'),
            ('When is the Festival of Gingerbread in Fort Wayne?', 'Daily at The History Center&rsquo;s Shields Room from November 27 to December 20, 2026.'),
            ('Which towns does this guide cover?', 'Fort Wayne, New Haven, Monroeville and Pleasant Lake, the home of the Indiana Christmas Train. Indianapolis and South Bend have their own guides.'),
            ('Is there a Christmas train near Fort Wayne?', 'The Indiana Christmas Train runs from Pleasant Lake on December 12, 13, 19, 20, 21 and 22, with Santa on every ride. It is on our Indiana train guide.')]
EXTRA_SQL = []
