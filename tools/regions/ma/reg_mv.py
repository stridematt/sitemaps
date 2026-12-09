from ev_ma_all import pick
from reg_ma_base import MA, G, nb, cid_for, EVE, TRAIN_LINKS, TRAINS_ALL, TR_X
E = pick('mv'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the Merrimack Valley's searches are Haverhill's Santa parade (~1,800 across
# its forms, past), the Tyngsboro Festival of Trees (~1,700, ended Dec 5), the Methuen Festival of Trees (392, past), the
# Merrimack Valley Celebration of Lights at Mann Orchards (~400 with "methuen lights", "mann orchards christmas lights";
# its event page sits at position 5 to 8 with 20 clicks), Lowell's City of Lights parade (~250, past), Stoneham's tree
# lighting and ZooLights (~150; ZooLights is also a Boston guide card) and Haverhill's Buttonwoods Festival of Trees (~50).
# "Lowell" names the area in the title; the guide leads with the Mann Orchards lights, whose event page ranks without many
# clicks, and the weekend page with the Buttonwoods Festival of Trees.
R = dict(MA, key='merrimack-valley', lat=42.68, lng=-71.2, path=G.format('merrimack-valley'), name='Lowell and the Merrimack Valley',
         short='the Merrimack Valley', say='Lowell and the Merrimack Valley', **{'in': 'in Lowell and the Merrimack Valley'},
         h1='Christmas Events in Lowell and the Merrimack Valley for Kids, Families and Couples (2026)',
         seo_title='Lowell and Merrimack Valley Christmas Events 2026',
         seo_desc='Christmas events in Lowell and the Merrimack Valley: the Mann Orchards lights in Methuen, ZooLights, Santa Social by horse drawn wagon and more, each checked.',
         towns=['Lowell', 'Methuen', 'Haverhill', 'North Andover', 'Tewksbury', 'Westford', 'Billerica', 'Stoneham'],
         picks=['merrimack-valley-celebration-of-lights-at-mann-orchards-methuen-ma', 'zoolights-at-stone-zoo-stoneham-ma', 'festival-of-trees-at-the-buttonwoods-museum-haverhill-ma',
                'santa-social-at-krochmal-farms-tewksbury-ma', 'santas-workshop-at-smolak-farms-north-andover-ma', 'the-sounds-of-christmas-at-lowell-memorial-auditorium-ma',
                'boston-pops-holiday-pops-lowell-ma', 'a-christmas-carol-by-methuen-young-peoples-theatre-ma', 'festival-of-trees-wreaths-and-more-at-the-westford-museum-ma', 'free-pictures-with-santa-at-the-billerica-senior-center-ma'],
         nb=nb('merrimack-valley'),
         faq_events=['merrimack-valley-celebration-of-lights-at-mann-orchards-methuen-ma', 'zoolights-at-stone-zoo-stoneham-ma', 'festival-of-trees-at-the-buttonwoods-museum-haverhill-ma',
                     'santa-social-at-krochmal-farms-tewksbury-ma', 'santas-workshop-at-smolak-farms-north-andover-ma', 'a-christmas-carol-by-methuen-young-peoples-theatre-ma'])

LEDE = ('The Merrimack Valley&rsquo;s Christmas is farms and lights. Mann Orchards in Methuen has more than a mile of drive-through lights and the longest light tunnel in New England, '
        'Krochmal Farms takes families by horse drawn wagon to meet Santa, and Smolak Farms has a Santa&rsquo;s Workshop in its barn. Stone Zoo lights up in Stoneham, '
        'and Lowell&rsquo;s Memorial Auditorium has the Salvation Army&rsquo;s Sounds of Christmas and the Boston Pops. We read each host&rsquo;s own page before listing an event, and dropped the ones that are already past.')
WHO = [('With our kids', 'Crafts and Mrs. Claus at <a href="/christmas-events/santas-workshop-at-smolak-farms-north-andover-ma">Santa&rsquo;s Workshop at Smolak Farms</a> on a Saturday morning.'),
       ('With the grandparents and cousins', 'A wagon side for ten at the <a href="/christmas-events/santa-social-at-krochmal-farms-tewksbury-ma">Santa Social at Krochmal Farms</a>.'),
       ('Just the two of us', 'One car through the <a href="/christmas-events/merrimack-valley-celebration-of-lights-at-mann-orchards-methuen-ma">Mann Orchards lights</a> on a weeknight.')]
HOW_H = 'How we&rsquo;d plan a Merrimack Valley Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. The valley runs from Westford to Haverhill with Stoneham to the south, so pick a town first; Weekend shows what runs on Saturday and Sunday.',
       '<strong>Open an event</strong>. Each event opens to show when, where, what it costs and who it suits, with a parent tip from us and a button for your calendar.',
       '<strong>Buy the lights online.</strong> Mann Orchards costs $7 to $8 more a car at the gate, and Krochmal&rsquo;s Santa Social sells only online.']
BIG_P = 'The ten we would build a Merrimack Valley December around, from Westford to Haverhill. Dates come straight from each farm, theater and zoo; open one for the details.'
FOUND_WHERE = 'in Lowell, Methuen, Haverhill, North Andover, Tewksbury, Westford, Billerica and Stoneham'
DAYS_H = 'Our perfect Christmas day in the Merrimack Valley, three ways'
DAYS_P = 'A Saturday and two Sundays: Smolak and Haverhill with our kids, Krochmal Farms with the whole family, and Lowell and the lights for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa&rsquo;s Workshop, then the Buttonwoods trees', lede='Saturday, December 12, North Andover and Haverhill.',
      stops=[('10 am', 'santas-workshop-at-smolak-farms-north-andover-ma', 'Santa&rsquo;s Workshop at Smolak Farms', 'Crafts, treats and a story from Mrs. Claus; $22 a child.'),
             ('Noon', 'festival-of-trees-at-the-buttonwoods-museum-haverhill-ma', 'Festival of Trees at the Buttonwoods', 'Family Day: Santa from noon to 2 and crafts until 4.')],
      x=f'Rather see lights? <a href="#{cid("zoolights-at-stone-zoo-stoneham-ma")}" data-card="">ZooLights at Stone Zoo</a> opens at 4.'),
 dict(k='family', who='With the whole family', ti='A wagon to Santa and a Christmas concert', lede='Sunday, December 13, Tewksbury and Lowell.',
      stops=[('Afternoon', 'santa-social-at-krochmal-farms-tewksbury-ma', 'Santa Social at Krochmal Farms', 'Book a time; the wagon side for ten suits a big group.'),
             ('6 pm', 'the-sounds-of-christmas-at-lowell-memorial-auditorium-ma', 'The Sounds of Christmas', 'Come early for the free cocoa and cookies.')],
      x=f'A matinee instead? The <a href="#{cid("boston-pops-holiday-pops-lowell-ma")}" data-card="">Boston Pops</a> play Lowell on Sunday, December 20, at 2:30.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas Carol in Methuen, then the lights', lede='Friday, December 18. We&rsquo;d book the sitter for 6.',
      stops=[('7 pm', 'a-christmas-carol-by-methuen-young-peoples-theatre-ma', 'A Christmas Carol at Methuen Memorial Music Hall', 'Methuen Young People&rsquo;s Theatre&rsquo;s musical version.'),
             ('8 pm', 'merrimack-valley-celebration-of-lights-at-mann-orchards-methuen-ma', 'Merrimack Valley Celebration of Lights', 'Book the 8 to 9 slot; last entry is 8:15.')],
      x=f'Prefer a farm? <a href="#{cid("santa-social-at-krochmal-farms-tewksbury-ma")}" data-card="">Krochmal&rsquo;s Santa Social</a> has a bonfire and cocoa that night too.'),
]
TR_H = 'Christmas train rides near the Merrimack Valley'
TR_P = 'There is no Christmas train in the valley. The closest are south of Boston, at Edaville in Carver and on the Cape Cod Central in Buzzards Bay.'
TRAINS = [TRAINS_ALL]
BREAK_H = 'Things to do in the Merrimack Valley with kids December 26 to 30, 2026'
BREAK_P = 'The lights keep going after Christmas.'
BREAK = [('Every night through December 30', [('merrimack-valley-celebration-of-lights-at-mann-orchards-methuen-ma', 'the Mann Orchards drive-through, 5 to 9 pm.')]),
         ('Every night but Christmas, into January', [('zoolights-at-stone-zoo-stoneham-ma', 'ZooLights through January 3, 4 to 9:30 pm.')]),
         ('Sunday, December 27', [('festival-of-trees-wreaths-and-more-at-the-westford-museum-ma', 'the last day of the Westford trees, noon to 4.')])]
CALM_P = 'None of the hosts here bill an event as sensory friendly. The light shows are seen from your own car, and the Westford trees are open on quiet weekday mornings.'
CALM = [('From the car', [('merrimack-valley-celebration-of-lights-at-mann-orchards-methuen-ma', 'a drive-through, so little ones stay buckled in with their own music.')]),
        ('Quiet hours', [('festival-of-trees-wreaths-and-more-at-the-westford-museum-ma', 'Mondays, Wednesdays and Fridays, 10 am to 2 pm.')])]
NEAR = nb('merrimack-valley')
HIST = dict(h='The story of Christmas in the Merrimack Valley',
            lede='The valley&rsquo;s Christmas leans on its farms and its old mill-city halls. Westford&rsquo;s Family Funfest is in its 16th year.',
            steps=[('16 years', 'Westford&rsquo;s Family Funfest', 'The Westford Museum fills with trees and wreaths decorated by local businesses for the 16th year.'),
                   ('Farm Christmas', 'Smolak and Krochmal Farms', 'Two working farms turn their barns and fields over to Santa, one with crafts and Mrs. Claus, the other with draft horses and a bonfire.'),
                   ('Lights', 'Mann Orchards', 'Fiesta Shows lights more than a mile of the Riverside Farm with what it calls the longest tunnel of lights in New England.'),
                   ('2026', 'This year', 'Stone Zoo turns Yukon Creek into a candy-themed winter wonderland with a model train set.')],
            today=[('Merrimack Valley Celebration of Lights', 'every night through December 30.'), ('ZooLights at Stone Zoo', 'through January 3.'),
                   ('Santa Social at Krochmal Farms', 'a wagon ride to Santa on six December dates.'), ('Festival of Trees at the Buttonwoods', 'through December 13 in Haverhill.')],
            kid='At Krochmal Farms, two draft horses pull the wagon all the way to the farm&rsquo;s own North Pole.')
HIST_FAQ = [('When are the Mann Orchards Christmas lights open in 2026?', 'Every night through December 30, 2026, with entry slots from 5 to 9 pm (last admission 8:15). Tickets are per car: $22.99 online Monday to Thursday and $26.99 online Friday to Sunday and on December 24 and 25.'),
            ('When does ZooLights at Stone Zoo close?', 'January 3, 2027. It is open 4 to 9:30 pm every night except Christmas Day, with member and nonmember tickets online and $10 tickets for Massachusetts EBT and WIC cardholders.'),
            ('Which towns does this guide cover?', 'Lowell, Lawrence, Methuen, Haverhill, Andover, North Andover, Dracut, Billerica, Chelmsford, Tewksbury, Westford and Wilmington, with Woburn, Burlington, Stoneham, Winchester, Reading and Melrose to the south.'),
            ('Is there a Christmas train near Lowell?', 'None runs in the Merrimack Valley this year. The Santa trains are all south of Boston or out west: Edaville in Carver, the Cape Cod Central from Buzzards Bay and the Tinseliner in Adams.')]
EXTRA_SQL = []
