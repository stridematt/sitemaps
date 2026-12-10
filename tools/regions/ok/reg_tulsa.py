from ev_ok_all import pick
from reg_ok_base import OK, G, OKC, TUL, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('tulsa'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Tulsa town page had 432 impressions (12 clicks at 9.8) and its weekend page
# 92; Sapulpa's town page 132. By event: the Route 66 Christmas Chute's own page has 1,190 impressions and 19 clicks at 7.8 and
# the Sapulpa parade's 852 and 15 at 6.5 ("sapulpa christmas parade 2026" 261), so both keep their own pages (guideSkip).
# Woolaroc's page has 662 at 8.6 with 3 clicks ("woolaroc christmas lights" 137) and may be led by a guide. "polar express
# tulsa" (216) and "christmas train tulsa" (55) belong to the train guide. "Tulsa" leads the title; the guide leads with Rhema
# Christmas Lights in Broken Arrow (a new event page, nightly and free), the weekend page with the Tulsa Botanic Garden lights.
R = dict(OK, key='tulsa', lat=36.15, lng=-95.94, path=TUL, name='Tulsa and Green Country',
         short='Tulsa', say='Tulsa and Green Country', **{'in': 'in Tulsa and Green Country'},
         h1='Christmas Events in Tulsa and Green Country for Kids, Families and Couples (2026)',
         seo_title='Tulsa Christmas Events for Kids 2026',
         seo_desc='Christmas events in Tulsa, Broken Arrow, Owasso, Sapulpa and Bartlesville: Rhema Christmas Lights, the Botanic Garden of Lights and Woolaroc, each checked.',
         towns=['Tulsa', 'Broken Arrow', 'Owasso', 'Collinsville', 'Sapulpa', 'Bartlesville'],
         picks=['rhema-christmas-lights-broken-arrow-ok', 'botanic-garden-of-lights-tulsa-ok', 'woolaroc-wonderland-of-lights-bartlesville-ok',
                'route-66-christmas-chute-sapulpa-ok', 'sapulpa-christmas-parade-of-lights-ok', 'owasso-christmas-parade-ok',
                'sweets-with-santa-tulsa-ok', 'the-best-christmas-pageant-ever-broken-arrow-ok', 'ba-ice-rink-in-the-rose-district-broken-arrow-ok',
                'fantasy-land-of-lights-bartlesville-ok', 'christmas-in-the-ville-bartlesville-ok', 'the-polar-express-a-holiday-storytime-and-pajama-party-owasso-ok'],
         nb=[(OKC, 'Oklahoma City'), (STATE, 'Oklahoma')],
         faq_events=['rhema-christmas-lights-broken-arrow-ok', 'botanic-garden-of-lights-tulsa-ok', 'woolaroc-wonderland-of-lights-bartlesville-ok',
                     'sweets-with-santa-tulsa-ok', 'owasso-christmas-parade-ok', 'ba-ice-rink-in-the-rose-district-broken-arrow-ok'])

LEDE = ('Tulsa&rsquo;s Christmas is mostly lights, and most of them are close together. Rhema Bible Church lights its 110-acre campus in Broken Arrow every night through January 1 with free admission, the Tulsa Botanic Garden runs its Garden of Lights on select nights to December 30, and an hour north, Woolaroc&rsquo;s Wonderland of Lights and Bartlesville&rsquo;s Fantasy Land of Lights fill the ranch and Johnstone Park. '
        'Saturday, December 12 is the busy day: the Owasso Christmas Parade at 9 am, Sweets with Santa at the Tulsa Zoo from 10, and the Sapulpa Christmas Parade of Lights on Route 66 at 6 pm, with the Christmas Chute lit along the same downtown. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A free evening walk through <a href="/christmas-events/rhema-christmas-lights-broken-arrow-ok">Rhema Christmas Lights</a>, with a ride on the Rhema Express train.'),
       ('With the grandparents and cousins', 'A wagon ride or a stroll at <a href="/christmas-events/woolaroc-wonderland-of-lights-bartlesville-ok">Woolaroc&rsquo;s Wonderland of Lights</a>, with Santa inside the museum.'),
       ('Just the two of us', '<a href="/christmas-events/the-best-christmas-pageant-ever-broken-arrow-ok">The Best Christmas Pageant Ever</a> at the Broken Arrow Community Playhouse on a Friday night.')]
HOW_H = 'How we&rsquo;d plan a Tulsa Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Broken Arrow is 20 minutes southeast of downtown Tulsa, Owasso and Collinsville are up US 169 to the north, Sapulpa is southwest on Route 66, and Bartlesville is about an hour north.',
       '<strong>Open a card</strong> for the hours, prices, ages, a map and our note. Free means the host says free; the library cards say &ldquo;no fee listed&rdquo; because the library page does not say.',
       '<strong>Save the drive north for one night.</strong> Woolaroc and Fantasy Land of Lights are both in Bartlesville, so one evening there covers the ranch and the park.']
BIG_P = 'Twelve we would build a Tulsa December around, from the church lights in Broken Arrow to the ranch outside Bartlesville. Each date is from its host; open a card for prices and our note.'
FOUND_WHERE = 'in Tulsa, Broken Arrow, Owasso, Sapulpa and Bartlesville'
DAYS_H = 'Our perfect Christmas day in Tulsa, three ways'
DAYS_P = 'A zoo morning and a parade night with our kids, a Bartlesville evening with the whole family, and a Broken Arrow night for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa at the zoo, a parade after dark', lede='Saturday, December 12, Tulsa and Sapulpa.',
      stops=[('10 am', 'sweets-with-santa-tulsa-ok', 'Sweets with Santa', 'Come and go at the Tulsa Zoo until 1 pm; $12 a person, $7 for members, and zoo admission is separate.'),
             ('6 pm', 'sapulpa-christmas-parade-of-lights-ok', 'Sapulpa Christmas Parade of Lights', 'Free on Route 66 and Main Street; walk the Christmas Chute downtown before it starts.')],
      x=f'Up north instead? The <a href="#{cid("owasso-christmas-parade-ok")}" data-card="">Owasso Christmas Parade</a> starts at 9 am the same morning.'),
 dict(k='family', who='With the whole family', ti='A ranch and a park of lights', lede='A weeknight before December 20, Bartlesville.',
      stops=[('Evening', 'woolaroc-wonderland-of-lights-bartlesville-ok', 'Woolaroc Wonderland of Lights', 'Wagon or walk; Santa is inside the museum. Its last night is December 20.'),
             ('After', 'fantasy-land-of-lights-bartlesville-ok', 'Fantasy Land of Lights', 'Johnstone Park, 6 to 10 pm nightly, a short drive back into town.')],
      x=f'Staying closer to Tulsa? The <a href="#{cid("botanic-garden-of-lights-tulsa-ok")}" data-card="">Botanic Garden of Lights</a> is open 5 to 9 pm on its select nights.'),
 dict(k='couple', who='Just the two of us', ti='A play, then the lights', lede='Friday, December 18, Broken Arrow. We&rsquo;d book the sitter early.',
      stops=[('5 pm', 'ba-ice-rink-in-the-rose-district-broken-arrow-ok', 'BA Ice Rink in the Rose District', 'A skate under the lights on Main Street, then dinner nearby.'),
             ('7:30 pm', 'the-best-christmas-pageant-ever-broken-arrow-ok', 'The Best Christmas Pageant Ever', 'Reserved seats at the Broken Arrow Community Playhouse; $22.')],
      x=f'Rather stay out late? <a href="#{cid("rhema-christmas-lights-broken-arrow-ok")}" data-card="">Rhema Christmas Lights</a> stays on until 11:30 pm, a few minutes away.'),
]
TR_H = 'Christmas train rides near Tulsa'
TR_P = 'The closest Santa train to Tulsa is the Depot Green Christmas Train in Muskogee, about an hour southeast, and Rhema runs its own Rhema Express through the lights in Broken Arrow. The Polar Express from the Oklahoma Railway Museum is in Oklahoma City.'
TRAINS = trains('Santa trains near Tulsa', ['muskogee', 'okc', 'yukon'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Tulsa with kids December 26 to 30, 2026'
BREAK_P = 'Rhema&rsquo;s lights stay on nightly to January 1, the Botanic Garden of Lights reopens December 26 to 30 for Character Nights, and the Broken Arrow rink skates into January.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the Tulsa City-County Library holds short holiday programs all month, from a Fab Lab ornament demo to a Polar Express pajama story time in Owasso.'
CALM = auto_calm(E)
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Tulsa and Green Country',
            lede='Green Country&rsquo;s Christmas runs on lights: a church campus in Broken Arrow, a botanic garden north of downtown Tulsa, and the Woolaroc ranch outside Bartlesville.',
            steps=[('1982', 'Rhema Christmas Lights', 'Rhema Bible Church has lit its Broken Arrow campus every season since 1982; the church counts almost half a million visitors a year.'),
                   ('Route 66', 'The Christmas Chute', 'Sapulpa lights themed chutes along the old Mother Road downtown, with music and shops on the way.'),
                   ('Bartlesville', 'Woolaroc', 'The ranch, museum and wildlife preserve decorates its grounds with lights, with Santa inside the museum.'),
                   ('2026', 'This year', 'Rhema adds the Rhema Express, a train ride through its light displays, every night of the season.')],
            today=[('Rhema Christmas Lights', 'Nightly to January 1, 5:30 to 11:30 pm, free.'), ('Botanic Garden of Lights', 'Select nights to December 30, 5 to 9 pm.'),
                   ('Woolaroc Wonderland of Lights', 'To December 20.'), ('Sapulpa Christmas Parade of Lights', 'Saturday, December 12, 6 pm.'),
                   ('Owasso Christmas Parade', 'Saturday, December 12, 9 am.')],
            kid='At Rhema, find the gingerbread family among the lollipops and gumdrops, then count the figures in the big nativity.')
HIST_FAQ = [('When are the Rhema Christmas Lights on in 2026?', 'Every night from November 25, 2026 to January 1, 2027, 5:30 to 11:30 pm, on the Rhema Bible Church campus at 1025 W Kenosha St in Broken Arrow. Admission and parking are free; the Rhema Express train is $5 for kids 4 to 12 and $10 for 13 and up.'),
            ('When is the Botanic Garden of Lights in Tulsa?', 'On select nights from 5 to 9 pm: December 11 to 13, 16 to 23 and 26 to 30, 2026. The garden is closed December 24, 25 and 31. Tickets are $20 for adults and $9 for children, with kids 2 and under free.'),
            ('Which towns does this guide cover?', 'Tulsa, Broken Arrow, Owasso, Collinsville, Sapulpa and Bartlesville. Oklahoma City has its own guide, and our Oklahoma page covers the rest of the state.'),
            ('Is there a Christmas train near Tulsa?', 'Rhema Christmas Lights runs the Rhema Express through its displays every night, and Muskogee&rsquo;s Depot Green Christmas Train is about an hour away. Our Oklahoma train guide lists every ride.')]
EXTRA_SQL = []
