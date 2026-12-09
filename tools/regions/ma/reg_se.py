from ev_ma_all import pick
from reg_ma_base import MA, G, nb, cid_for, EVE, TRAIN_LINKS, TRAINS_ALL, TR_X
E = pick('se'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): this area's searches are La Salette (~500 across "la salette christmas lights
# 2026", "la salette lights"; its event page sits at position 9 to 11 with 23 clicks, and it is a Boston guide card),
# Taunton's Lights On and parade (~600, past), the Easton Festival of Trees (~360, past), Brockton's parade (~280, past),
# Mansfield's parade (~200, past) and the Walpole Santa parade (~260, past). Nothing names the area as a whole, so the title
# uses the towns people search; the guide leads with La Salette, whose page ranks without many clicks, and the weekend page
# with breakfast with Santa at Buttonwood Park Zoo.
R = dict(MA, key='southeastern-massachusetts', lat=41.9, lng=-71.1, path=G.format('southeastern-massachusetts'), name='Southeastern Massachusetts',
         short='Southeastern Massachusetts', say='Southeastern Massachusetts', **{'in': 'in Southeastern Massachusetts'},
         h1='Christmas Events in Southeastern Massachusetts for Kids, Families and Couples (2026): Attleboro, Foxborough and New Bedford',
         seo_title='Attleboro, Foxborough and New Bedford Christmas Events 2026',
         seo_desc='Christmas events in Southeastern Massachusetts: La Salette&rsquo;s million lights in Attleboro, breakfast with Santa at Buttonwood Park Zoo and two shows in Foxborough, each checked.',
         towns=['Attleboro', 'Foxborough', 'North Easton', 'New Bedford'],
         picks=['la-salette-christmas-festival-of-lights-attleboro-ma', 'breakfast-with-santa-new-bedford-ma', 'grinchy-gifts-at-the-childrens-museum-in-easton-north-easton-ma',
                'the-muppet-christmas-carol-new-bedford-ma', 'brunch-with-santa-at-davios-foxborough-ma', 'the-nutcracker-by-foxboro-classical-ballet-academy-at-the-marilyn-foxborough-ma',
                'a-christmas-carol-the-musical-at-the-marilyn-rodman-performing-foxborough-ma'],
         nb=nb('southeastern-massachusetts'),
         faq_events=['la-salette-christmas-festival-of-lights-attleboro-ma', 'breakfast-with-santa-new-bedford-ma', 'grinchy-gifts-at-the-childrens-museum-in-easton-north-easton-ma',
                     'the-muppet-christmas-carol-new-bedford-ma', 'brunch-with-santa-at-davios-foxborough-ma', 'the-nutcracker-by-foxboro-classical-ballet-academy-at-the-marilyn-foxborough-ma'])

LEDE = ('Southeastern Massachusetts has a free light show of more than a million lights at the La Salette shrine in Attleboro, every night into January. '
        'New Bedford has breakfast with Santa and the Grinch at Buttonwood Park Zoo and The Muppet Christmas Carol at the Zeiterion, Easton&rsquo;s children&rsquo;s museum brings in the Grinch, '
        'and Foxborough has a Nutcracker, a musical Christmas Carol and brunch with Santa at Patriot Place. Before listing anything we checked the shrine&rsquo;s, zoo&rsquo;s or theater&rsquo;s own page, and we left out what has already happened.')
WHO = [('With our kids', 'Breakfast with Santa at <a href="/christmas-events/breakfast-with-santa-new-bedford-ma">Buttonwood Park Zoo</a> on a Saturday morning.'),
       ('With the grandparents and cousins', 'A free night at the <a href="/christmas-events/la-salette-christmas-festival-of-lights-attleboro-ma">La Salette Festival of Lights</a>, with Santa photos on weekends.'),
       ('Just the two of us', '<a href="/christmas-events/a-christmas-carol-the-musical-at-the-marilyn-rodman-performing-foxborough-ma">A Christmas Carol, The Musical</a> in Foxborough, then dinner at Patriot Place.')]
HOW_H = 'How we&rsquo;d plan a Southeastern Massachusetts Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. The towns here are spread from Foxborough to New Bedford, so pick one first; Weekend shows what runs on Saturday and Sunday.',
       '<strong>Open an event</strong>. Click into an event for the date and hours, prices, ages and a map, with a short tip from us and a way to save it to your calendar.',
       '<strong>Go early to La Salette.</strong> The shrine says traffic builds 30 minutes to an hour before the lights come on at 5, and up to a quarter mile each way on weekends near Christmas.']
BIG_P = 'The seven we would build a December around, from Attleboro to New Bedford. Hosts&rsquo; own pages confirm each date; open one for hours and our note.'
FOUND_WHERE = 'in Attleboro, Foxborough, North Easton and New Bedford'
DAYS_H = 'Our perfect Christmas day in Southeastern Massachusetts, three ways'
DAYS_P = 'Two Saturdays and a Sunday: Easton and Attleboro with our kids, New Bedford with the whole family, and Foxborough for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='The Grinch in Easton, then La Salette&rsquo;s lights', lede='Saturday, December 12, North Easton and Attleboro.',
      stops=[('9:30 am', 'grinchy-gifts-at-the-childrens-museum-in-easton-north-easton-ma', 'Grinchy Gifts and Whoville Giggles', 'Kids shop with the Grinch; best for ages 1 to 7.'),
             ('5 pm', 'la-salette-christmas-festival-of-lights-attleboro-ma', 'La Salette Christmas Festival of Lights', 'Free, with Santa photos in the Welcome Center.')],
      x=f'Rather see a ballet? The <a href="#{cid("the-nutcracker-by-foxboro-classical-ballet-academy-at-the-marilyn-foxborough-ma")}" data-card="">Foxboro Classical Ballet Nutcracker</a> is that weekend.'),
 dict(k='family', who='With the whole family', ti='Breakfast at the zoo, then the Muppets', lede='Sunday, December 13, New Bedford.',
      stops=[('10 am', 'breakfast-with-santa-new-bedford-ma', 'Breakfast with Santa at Buttonwood Park Zoo', 'A hot breakfast and Santa; bring a phone for the photo.'),
             ('2 pm', 'the-muppet-christmas-carol-new-bedford-ma', 'The Muppet Christmas Carol at the Zeiterion', '$12 a seat downtown.')],
      x=f'In Foxborough instead? <a href="#{cid("brunch-with-santa-at-davios-foxborough-ma")}" data-card="">Brunch with Santa at Davio&rsquo;s</a> runs 11 to 1:30 that day.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas Carol and dinner at Patriot Place', lede='Saturday, December 19, Foxborough.',
      stops=[('Show time', 'a-christmas-carol-the-musical-at-the-marilyn-rodman-performing-foxborough-ma', 'A Christmas Carol, The Musical', 'Emerald City Theatrical at the Marilyn Rodman center.'),
             ('After', '', 'Dinner at Patriot Place', 'A short drive from the theater.')],
      x=f'A quiet night instead? <a href="#{cid("la-salette-christmas-festival-of-lights-attleboro-ma")}" data-card="">La Salette</a> is lit until 9.'),
]
TR_H = 'Christmas train rides near Southeastern Massachusetts'
TR_P = 'Edaville is east of here in Carver, and THE POLAR EXPRESS on the Cape Cod Central leaves from Buzzards Bay.'
TRAINS = [TRAINS_ALL]
BREAK_H = 'Things to do in Southeastern Massachusetts with kids December 26 to 30, 2026'
BREAK_P = 'La Salette stays lit into January.'
BREAK = [('Every night into January', [('la-salette-christmas-festival-of-lights-attleboro-ma', 'the lights through January 3, 5 to 9 pm, free.')])]
CALM_P = 'None of the hosts here bill an event as sensory friendly. The Children&rsquo;s Museum in Easton is built for ages 1 to 7, and its Grinch morning lets you arrive at any time.'
CALM = [('Made for little ones', [('grinchy-gifts-at-the-childrens-museum-in-easton-north-easton-ma', 'arrive any time between 9:30 and noon.')]),
        ('Short and early', [('breakfast-with-santa-new-bedford-ma', 'the 10 am seating, before the zoo gets busy.')])]
NEAR = nb('southeastern-massachusetts')
HIST = dict(h='The story of Christmas in Southeastern Massachusetts',
            lede='La Salette&rsquo;s Festival of Lights covers the shrine in Attleboro with more than a million lights.',
            steps=[('1,000,000 lights', 'La Salette', 'The National Shrine of Our Lady of La Salette lights its grounds every night from late November into January, free to visit.'),
                   ('Creches', 'The International Creche Museum', 'Nativity scenes from around the world are on view at La Salette during the season, free with donations welcome.'),
                   ('Zoo mornings', 'Buttonwood Park Zoo', 'New Bedford&rsquo;s zoo hosts Santa for breakfast three mornings, and Cindy Lou and the Grinch for a fourth.'),
                   ('2026', 'This year', 'La Salette&rsquo;s theme is Christ, Light of Peace, drawn from Isaiah 11:6.')],
            today=[('La Salette Christmas Festival of Lights', 'every night through January 3.'), ('Breakfast with Santa', 'Buttonwood Park Zoo, December 12, 13 and 19.'),
                   ('The Nutcracker', 'Foxboro Classical Ballet Academy, December 12 and 13.'), ('A Christmas Carol, The Musical', 'Foxborough, December 18 to 20.')],
            kid='At La Salette the lights stay on even on Christmas night, when the shrine itself is closed.')
HIST_FAQ = [('Is La Salette&rsquo;s Festival of Lights free in 2026?', 'Yes. Entry is free, with places to give a donation. The lights are on every night from 5 to 9 pm through January 3, 2027, and Santa takes photos Fridays to Sundays from 5 to 9 pm.'),
            ('When is breakfast with Santa at Buttonwood Park Zoo?', 'December 12, 13 and 19, with seatings at 10, 11:30 am and 1 pm; Breakfast with the Grinch is December 20. Nonmembers pay $25 adults and $20 children 1 to 12.'),
            ('Which towns does this guide cover?', 'Attleboro, Seekonk, Rehoboth, Taunton, New Bedford, Mansfield, Foxborough, Easton, Brockton and Stoughton, with Norwood, Westwood, Walpole, Dedham and Franklin to the north.'),
            ('Is there a Christmas train near Attleboro?', 'Not in Attleboro itself. Head east to Carver for Edaville&rsquo;s weekend Holiday Express, or to Buzzards Bay for THE POLAR EXPRESS on the Cape Cod Central, which runs through December 23.')]
EXTRA_SQL = []
