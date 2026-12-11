from ev_ky_all import pick
from reg_ky_base import KY, G, LOU, LEX, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# Bowling Green (Kentucky pass 3, Dec 10 2026; docs/kentucky-regions.md "Pass 3"). Matt approved a guide of its own at 18:43.
# After the Dec 10 evening host recheck the city has 7 cards (4 free) from December 11: D1 had 21 live Bowling Green event pages,
# and the other 14 are over for 2026 (the Jaycees parade, Light Up BGKY, the Railpark's Polar Express storytimes, the library
# Santa visits). Visit Bowling Green answers a plain fetch with 403, so its five listings were read in our own browser tab.
# Under the 12-card line: built because Matt decided it, for the Bowling Green town page (425 impressions, 13 clicks at 8.1 in
# 28 days, the most searched Kentucky town page left on the state guide). Bowling Green keeps Central Time.
E = pick('bg'); cid = cid_for(E)
BG = G.format('bowling-green')

# Search Console (GW, 28 days to Dec 10 2026): "polar express bowling green ky" (133 at 3.5, 4 clicks) and "polar express
# train ride bowling green ky" (59) sit on the Railpark storytime page, now over, and belong to the Kentucky train guide
# (guideSkip). "bowling green christmas parade 2026" (106) is for the Jaycees parade of December 5, over. No query names an
# event still ahead, so the guide and its weekend page lead with the SoKY Ice Rink (to January 30, its tenth season). The state
# guide reuses the rink and Trees of Christmas and leads with neither.
R = dict(KY, key='bowling-green-area', lat=36.99, lng=-86.44, path=BG, name='Bowling Green',
         short='Bowling Green', say='Bowling Green', **{'in': 'in Bowling Green'}, tz='America/Chicago', off='-06:00',
         h1='Christmas Events in Bowling Green, KY for Kids, Families and Couples (2026)',
         seo_title='Bowling Green, KY Christmas Events 2026: Ice Rink, Trees, Santa',
         seo_desc='Christmas in Bowling Green for kids: the SoKY Ice Rink, Trees of Christmas at the Houchens Center, free Santa and Grinch photos and The Nutcracker.',
         towns=['Bowling Green'],
         picks=['soky-ice-rink-bowling-green-ky', 'trees-of-christmas-bowling-green-ky', 'orchestra-kentucky-j-c-kirby-and-son-christmas-spectacular-bowling-green-ky',
                'santa-sundays-at-flea-land-bowling-green-ky', 'meet-and-greet-with-the-grinch-at-flea-land-bowling-green-ky', 'nutcracker-magical-christmas-ballet-bowling-green-ky',
                'sunday-storytime-with-the-grinch-soky-ice-rink-bowling-green-ky'],
         nb=[(STATE, 'Kentucky'), (LOU, 'Louisville'), ('/tennessee-events/nashville/best-christmas-activities', 'Nashville')],
         faq_events=['soky-ice-rink-bowling-green-ky', 'trees-of-christmas-bowling-green-ky', 'orchestra-kentucky-j-c-kirby-and-son-christmas-spectacular-bowling-green-ky',
                     'santa-sundays-at-flea-land-bowling-green-ky', 'nutcracker-magical-christmas-ballet-bowling-green-ky', 'sunday-storytime-with-the-grinch-soky-ice-rink-bowling-green-ky'],
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in Bowling Green is below; '
                     'Elizabethtown, Bardstown and the rest of the state are in our <a href="' + STATE + '">Kentucky Christmas events guide</a>.</p>'))

LEDE = ('Bowling Green keeps its Christmas downtown and close together. The SoKY Ice Rink is in its tenth season at the SOKY Center, an outdoor rink for 175 skaters with skates included, open Thursday to Sunday into January, and a few blocks away the Houchens Center fills its rooms with more than 30 trees for the 48th Trees of Christmas, this year themed on Christmas songs. '
        'SKyPAC has Orchestra Kentucky&rsquo;s Christmas Spectacular on December 12 and a touring Nutcracker on December 14, and out on Three Springs Road, Flea Land gives free photos with the Grinch on Saturdays and with Santa on Sundays. '
        'Every event here was checked on its host&rsquo;s own page, and the parade, the tree lighting and the other early December nights that are already over are off the page.')
WHO = [('With our kids', 'An afternoon skate at the <a href="/christmas-events/soky-ice-rink-bowling-green-ky">SoKY Ice Rink</a>, with the Grinch&rsquo;s free storytime there on December 20.'),
       ('With the grandparents and cousins', '<a href="/christmas-events/trees-of-christmas-bowling-green-ky">Trees of Christmas</a> at the Houchens Center, free, with a dollar each to vote for a favorite tree.'),
       ('Just the two of us', '<a href="/christmas-events/orchestra-kentucky-j-c-kirby-and-son-christmas-spectacular-bowling-green-ky">Orchestra Kentucky&rsquo;s Christmas Spectacular</a> at SKyPAC, Saturday, December 12 at 7:30.')]
HOW_H = 'How we&rsquo;d plan a Bowling Green Christmas with this guide'
HOW = ['<strong><a href="#find">Plan around the weekends.</a></strong> Flea Land has the Grinch on Saturdays and Santa on Sundays through December 20, and the ice rink keeps Thursday to Sunday hours, so most of this list lands on a weekend.',
       '<strong>Open a card</strong> for its times, cost, ages, a map and our note. Free means the host says free; &ldquo;no price listed&rdquo; means the host did not say. Times are Central.',
       '<strong>Walk downtown.</strong> The SOKY Center, SKyPAC on College Street and the Houchens Center on Adams Street are close together, so a skate, the trees and a show can share one afternoon.']
BIG_P = 'Seven we would plan a Bowling Green December around, from the downtown rink to a touring Nutcracker. The dates come from each host; open a card for prices and our note.'
FOUND_WHERE = 'in Bowling Green'
DAYS_H = 'Our Christmas days in Bowling Green, three ways'
DAYS_P = 'Santa and the rink with our kids, the trees and a Grinch storytime with the whole family, and an evening at SKyPAC for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa photos, the trees, then a skate', lede='Sunday, December 13, Bowling Green.',
      stops=[('1 pm', 'santa-sundays-at-flea-land-bowling-green-ky', 'Santa Sundays at Flea Land', 'Free photos with Santa from 1 to 3 on Three Springs Road.'),
             ('3 pm', 'trees-of-christmas-bowling-green-ky', 'Trees of Christmas', 'Free, Sundays 1 to 4 at the Houchens Center on Adams Street.'),
             ('Late afternoon', 'soky-ice-rink-bowling-green-ky', 'SoKY Ice Rink', '$12 adults, $10 under 12, skates included; open until 9.')],
      x=f'Saturday instead? The <a href="#{cid("meet-and-greet-with-the-grinch-at-flea-land-bowling-green-ky")}" data-card="">Grinch is at Flea Land</a> from noon to 3, also free.'),
 dict(k='family', who='With the whole family', ti='A Grinch storytime on the ice', lede='Sunday, December 20, downtown Bowling Green.',
      stops=[('1 pm', 'trees-of-christmas-bowling-green-ky', 'Trees of Christmas', 'The last Sunday before it closes on December 23.'),
             ('3 pm', 'sunday-storytime-with-the-grinch-soky-ice-rink-bowling-green-ky', 'Sunday Storytime with the Grinch', 'Free at the rink, no registration and no skating ticket needed.')],
      x=f'Earlier that day, <a href="#{cid("santa-sundays-at-flea-land-bowling-green-ky")}" data-card="">Santa Sundays at Flea Land</a> has its last afternoon, 1 to 3.'),
 dict(k='couple', who='Just the two of us', ti='An orchestra Christmas at SKyPAC', lede='Saturday, December 12, downtown Bowling Green. We&rsquo;d book the sitter early.',
      stops=[('7:30 pm', 'orchestra-kentucky-j-c-kirby-and-son-christmas-spectacular-bowling-green-ky', 'Christmas Spectacular', 'Orchestra Kentucky&rsquo;s ninth year at SKyPAC; tickets through the theater.')],
      x=f'Monday night instead? The touring <a href="#{cid("nutcracker-magical-christmas-ballet-bowling-green-ky")}" data-card="">Nutcracker</a> plays SKyPAC on December 14 at 7.'),
]
TR_H = 'Christmas train rides near Bowling Green'
TR_P = 'Kentucky&rsquo;s nearest Santa trains are at the Kentucky Railway Museum in New Haven, north toward Bardstown, where the Santa Claus Express is sold out and Brunch with Santa still had seats when we checked.'
TRAINS = trains(['brunch', 'stearns'], ['newhaven'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Bowling Green with kids December 26 to 30, 2026'
BREAK_P = 'The SoKY Ice Rink reopens on December 26 and stays open Thursday to Sunday into January.'
BREAK = auto_break(E)
CALM_P = 'The Grinch storytime at the rink is free and short, and Trees of Christmas is a quiet indoor walk on a weekday morning.'
CALM = [('Small and short', [('sunday-storytime-with-the-grinch-soky-ice-rink-bowling-green-ky', 'a free half hour of stories, no registration.'),
                             ('trees-of-christmas-bowling-green-ky', 'indoors, free, at your own pace.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Bowling Green',
            lede='Bowling Green&rsquo;s Christmas is kept by a few long-running hosts downtown: a center with 48 years of trees, a rink in its tenth season and an orchestra with a holiday show of its own.',
            steps=[('Adams Street', 'The 48th Trees of Christmas', 'More than 30 trees fill the Eloise B. Houchens Center, each one dressed for a Christmas song.'),
                   ('Center Street', 'A tenth winter on the ice', 'The SOKY Center&rsquo;s 6,000 square foot outdoor rink holds 175 skaters, with skate rental in the price.'),
                   ('SKyPAC', 'Christmas Spectacular', 'Orchestra Kentucky&rsquo;s J.C. Kirby and Son Christmas Spectacular is in its ninth year.'),
                   ('2026', 'This year', 'Flea Land gives free photos with the Grinch on Saturdays and Santa on Sundays through December 20.')],
            today=[('SoKY Ice Rink', 'Thursday to Sunday to January 30, 2027.'), ('Trees of Christmas', 'Houchens Center, to December 23.'),
                   ('Christmas Spectacular', 'SKyPAC, Saturday, December 12, 7:30 pm.'), ('Santa Sundays', 'Flea Land, December 13 and 20, 1 to 3 pm.'),
                   ('The Nutcracker', 'SKyPAC, Monday, December 14, 7 pm.')],
            kid='At the rink, count how many laps it takes to spot every lit tree around the SOKY Center, then pick a favorite at the Houchens Center later.')
HIST_FAQ = [('What does the SoKY Ice Rink cost, and when can we skate?', 'Skating is $12 for adults and $10 for children under 12, with skates included, and children 4 and under skate free. The rink in the SOKY Center on Center Street is open Thursday to Sunday afternoons and evenings until 9 through December 20, adds holiday days from December 21 to 24, and opens again December 26 for its last weeks to January 30, 2027.'),
            ('Is Trees of Christmas free?', 'Yes, the Houchens Center says admission is free and asks for donations; a dollar in the jar under a tree is a vote for it. The 48th year runs to December 23 at 1115 Adams Street, weekdays and Saturdays 10 to 4 and Sundays 1 to 4.'),
            ('Which areas does this guide cover?', 'Bowling Green. Elizabethtown, Bardstown, Owensboro, Paducah and the rest of the state are on our Kentucky guide, and Louisville and Lexington have guides of their own.'),
            ('Is there a Christmas train near Bowling Green?', 'The Kentucky Railway Museum in New Haven, north toward Bardstown, has Brunch with Santa on December 13 and 20; its Santa Claus Express is sold out for 2026. Our Kentucky train guide has every ride.')]
EXTRA_SQL = []
