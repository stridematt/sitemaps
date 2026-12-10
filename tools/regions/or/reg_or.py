from ev_or_all import A, pick
from reg_or_base import OR, G, GUIDES, PORTLAND, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
# The state guide: the coast (Coos Bay, Charleston, Florence, Mapleton) and Medford as its own cards, plus the biggest
# events of the region guides (the same cards, the same checks). Bend, Redmond and Gold Hill have no upcoming event pages;
# their town pages come here too.
REUSE = ['christmas-storybook-land-at-the-linn-county-expo-center-albany-or', 'glow-oregon-glow-around-the-world-in-keizer-or',
         'candy-cane-express-at-santiam-excursion-trains-lebanon-or', 'walking-in-a-winter-wonderland-at-cottage-grove-speedway-or',
         'candlelight-tours-at-shelton-mcmurphey-johnson-house-eugene-or', 'santa-and-mrs-claus-at-frog-pond-farm-wilsonville-or',
         'winter-wonderland-at-jackson-bottom-wetlands-preserve-hillsboro-or', 'the-north-pole-at-eagle-crest-in-newberg-or']
E = pick('or') + [e for s in REUSE for e in A if e['slug'] == s]
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): statewide searches are Christmas trains (the Oregon train guide and ride
# pages win them: "polar express train ride oregon" 733, "candy cane express oregon" 230) and town names. By event:
# "santa train north bend" (482; a ride page), the Coos Bay tree lighting (past), "medford dickens festival" (61, past).
# /christmas-events/oregon had 209 impressions. The state guide leads with Shore Acres, which only it carries; the
# weekend page with Breakfast with Santa at RogueX in Medford. The region guides' leads stay out (guideSkip).
NAV = dict(G=G, state='Oregon',
           regions=[('portland', 'Portland', 'Portland, Gresham, Happy Valley, Milwaukie, Oregon City, Lake Oswego, West Linn and Sandy', []),
                    ('beaverton-hillsboro', 'Beaverton and Hillsboro', 'Beaverton, Hillsboro, Tigard, Forest Grove, Tualatin, Sherwood and Wilsonville', []),
                    ('salem', 'Salem and the Mid-Valley', 'Salem, Keizer, Silverton, Woodburn, McMinnville, Newberg, Albany, Corvallis and Lebanon', []),
                    ('eugene', 'Eugene and Springfield', 'Eugene, Springfield, Cottage Grove, Creswell and Pleasant Hill', [])],
           here=['Charleston', 'Coos Bay', 'Florence', 'Mapleton', 'Medford'],
           here_name='The coast and Southern Oregon',
           weekend='/oregon-events/best-christmas-activities/this-weekend',
           intro='Rally splits Oregon into the Portland city guide, three region guides and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(OR, key='oregon', lat=44.0, lng=-122.0, path=STATE, name='Oregon',
         short='Oregon', say='Oregon', around='across Oregon', area='Oregon', state=True, nav=NAV, **{'in': 'in Oregon'},
         h1='Christmas Events in Oregon for Kids, Families and Couples (2026)',  # Dec 9 2026: the Worker reads the place from "Christmas Events in <place>" and adds the whole-state count (as Massachusetts)
         seo_title='Oregon Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Oregon: Shore Acres holiday lights on the coast, Breakfast with Santa in Medford and the biggest events of every region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + PORTLAND + '">Portland</a>, '
                     + ', '.join(f'<a href="{G.format(k)}">{n}</a>' for k, n in GUIDES[:-1]) + f' and <a href="{G.format(GUIDES[-1][0])}">{GUIDES[-1][1]}</a>.</p>'),
         towns=['Charleston', 'Coos Bay', 'Florence', 'Mapleton', 'Medford', 'Albany', 'Keizer', 'Lebanon', 'Cottage Grove', 'Eugene', 'Wilsonville', 'Hillsboro', 'Newberg'],
         picks=['holiday-lights-at-shore-acres-state-park-charleston-or', 'oregon-coast-historic-railway-museum-holiday-lights-coos-bay-or',
                'breakfast-with-santa-at-roguex-medford-or', 'sleigh-bells-and-silver-screens-holiday-concert-florence-or', 'florence-winter-solstice-lantern-walk-or',
                'christmas-storybook-land-at-the-linn-county-expo-center-albany-or', 'glow-oregon-glow-around-the-world-in-keizer-or',
                'candy-cane-express-at-santiam-excursion-trains-lebanon-or', 'walking-in-a-winter-wonderland-at-cottage-grove-speedway-or',
                'candlelight-tours-at-shelton-mcmurphey-johnson-house-eugene-or', 'santa-and-mrs-claus-at-frog-pond-farm-wilsonville-or',
                'nana-js-craft-club-holiday-classes-mapleton-or'],
         nb=[(PORTLAND, 'Portland')] + [(G.format(k), n) for k, n in GUIDES],
         faq_events=['holiday-lights-at-shore-acres-state-park-charleston-or', 'oregon-coast-historic-railway-museum-holiday-lights-coos-bay-or',
                     'breakfast-with-santa-at-roguex-medford-or', 'sleigh-bells-and-silver-screens-holiday-concert-florence-or',
                     'florence-winter-solstice-lantern-walk-or', 'walking-in-a-winter-wonderland-at-cottage-grove-speedway-or'])

LEDE = ('Oregon&rsquo;s Christmas runs from the Pacific to the Rogue Valley. The formal garden at Shore Acres State Park above the ocean lights up every night through December 31, '
        'the Oregon Coast Historic Railway Museum in Coos Bay wraps its engines and cabooses in 100,000 lights, and Medford has Breakfast with Santa on December 12. '
        'The biggest events from our region guides are here too, from free Christmas Storybook Land in Albany to the Santa trains in Lebanon and the speedway lights in Cottage Grove. '
        'Every date comes from the people who run the event, and what has passed is off the page.')
WHO = [('With our kids', 'The engines lit up at the <a href="/christmas-events/oregon-coast-historic-railway-museum-holiday-lights-coos-bay-or">Oregon Coast Historic Railway Museum</a>, free from the street.'),
       ('With the grandparents and cousins', 'A timed evening at <a href="/christmas-events/holiday-lights-at-shore-acres-state-park-charleston-or">Holiday Lights at Shore Acres</a>; book the parking slot first.'),
       ('Just the two of us', 'The <a href="/christmas-events/florence-winter-solstice-lantern-walk-or">Winter Solstice Lantern Walk</a> along the Florence boardwalk on December 21.')]
HOW_H = 'How we&rsquo;d plan an Oregon Christmas with this guide'
HOW = ['<strong><a href="#find">Choose a town in the filters</a></strong>. Oregon is big: Coos Bay is four hours from Portland, so the region guides carry each part of the valley in full.',
       '<strong>Open any card</strong> for hours, prices, ages, a map, our note for parents and a calendar link.',
       '<strong>Reserve Shore Acres ahead.</strong> Oregon State Parks sells timed parking for the lights before you arrive, with slots from 4:30 to 7:30 pm.']
BIG_P = 'The twelve we would build an Oregon December around, from the coast to the mid-valley. Each date matches its organizer; tap a card for prices and our note.'
FOUND_WHERE = 'in Coos Bay, Charleston, Florence and Medford and the biggest events of our region guides'
DAYS_H = 'Our perfect Christmas day in Oregon, three ways'
DAYS_P = 'A Saturday and a Sunday on the south coast, and a solstice evening in Florence for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A craft class, then the lit-up engines', lede='Saturday, December 12, Mapleton and Coos Bay.',
      stops=[('Noon', 'nana-js-craft-club-holiday-classes-mapleton-or', 'Nana J&rsquo;s Craft Club Holiday Class', '$10 a class, noon to 1 pm.'),
             ('Dusk', 'oregon-coast-historic-railway-museum-holiday-lights-coos-bay-or', 'Railway Museum Holiday Lights', 'Free; on from dusk until 11 pm.')],
      x=f'In the Rogue Valley? <a href="#{cid("breakfast-with-santa-at-roguex-medford-or")}" data-card="">Breakfast with Santa at RogueX</a> in Medford is that morning; ages 12 and under free.'),
 dict(k='family', who='With the whole family', ti='A concert in Florence, then Shore Acres', lede='Sunday, December 13, Florence and Charleston.',
      stops=[('2 pm', 'sleigh-bells-and-silver-screens-holiday-concert-florence-or', 'Sleigh Bells and Silver Screens', 'Free, at the Florence Events Center.'),
             ('5:30 pm', 'holiday-lights-at-shore-acres-state-park-charleston-or', 'Holiday Lights at Shore Acres', 'Timed parking, $10, bought ahead.')],
      x=f'In the valley? <a href="#{cid("christmas-storybook-land-at-the-linn-county-expo-center-albany-or")}" data-card="">Christmas Storybook Land</a> in Albany is free on its open evenings.'),
 dict(k='couple', who='Just the two of us', ti='A lantern walk on the solstice', lede='Monday, December 21, Florence.',
      stops=[('5 pm', 'florence-winter-solstice-lantern-walk-or', 'Florence Winter Solstice Lantern Walk', 'Free; doors open at 4:45 pm.'),
             ('Later', '', 'Dinner in Old Town Florence', 'The walk ends back at the studio on Maple Street.')],
      x=f'Closer to Eugene? <a href="#{cid("candlelight-tours-at-shelton-mcmurphey-johnson-house-eugene-or")}" data-card="">Candlelight tours at the Shelton McMurphey Johnson House</a> are on December 15 and 22.'),
]
TR_H = 'Christmas train rides in Oregon'
TR_P = 'Oregon has Santa trains on the coast, in the Columbia Gorge, in Portland and in the mid-valley. Each ride page has its dates and prices.'
TRAINS = trains([TRAIN_ROWS['garibaldi'], TRAIN_ROWS['hood'], TRAIN_ROWS['holiday'], TRAIN_ROWS['lebanon']], 'Garibaldi on the coast, Hood River, Portland and Lebanon.')
BREAK_H = 'Things to do in Oregon with kids December 26 to 30, 2026'
BREAK_P = 'The coast&rsquo;s lights stay on after Christmas: Shore Acres to December 31 and the railway museum to New Year&rsquo;s Day.'
BREAK = auto_break(E)
CALM_P = 'A few events are small and quiet: Nana J&rsquo;s craft hour in Mapleton and the lantern walk in Florence.'
CALM = auto_calm(E)
NEAR = [(PORTLAND, 'Portland')] + [(G.format(k), n) for k, n in GUIDES]
HIST = dict(h='The story of Christmas in Oregon',
            lede='From coastal gardens to valley carousels, Oregon&rsquo;s Christmas is spread across a big state.',
            steps=[('Coast', 'Shore Acres', 'The formal garden above the Pacific lights up every night through December 31.'),
                   ('Rails', 'Oregon Coast Historic Railway Museum', 'Coos Bay&rsquo;s museum lights its engines in 100,000 lights.'),
                   ('Valley', 'Christmas Storybook Land', 'Albany&rsquo;s free walk-through lights fill the Linn County Expo Center.'),
                   ('2026', 'This year', 'The Florence lantern walk marks the solstice on December 21.')],
            today=[('Holiday Lights at Shore Acres', 'nightly to December 31.'), ('Railway Museum Holiday Lights', 'Coos Bay, to January 1.'),
                   ('Breakfast with Santa at RogueX', 'Medford, December 12.'), ('Christmas Storybook Land', 'Albany, free.'),
                   ('Candy Cane Express', 'Lebanon, to December 23.')],
            kid='At the railway museum in Coos Bay, the lights are on the real engines and cabooses, and you can see them from Highway 101.')
HIST_FAQ = [('When are the Holiday Lights at Shore Acres in 2026?', 'Every night from November 26 to December 31, 2026, 4:30 to 9 pm. Oregon State Parks sells timed entry with $10 parking ahead of time.'),
            ('Are the railway museum lights in Coos Bay free?', 'Yes. The host lists them as free, on from dusk until 11 pm each night from November 26, 2026, to January 1, 2027.'),
            ('Which parts of Oregon does this guide cover?', 'The coast from Florence to Coos Bay, Medford and Southern Oregon, Bend and Redmond, and the biggest events of the Portland, Beaverton, Salem and Eugene guides.'),
            ('Where are the Christmas trains in Oregon?', 'Garibaldi on the coast, Hood River in the Columbia Gorge, the Holiday Express in Portland and the Santiam trains in Lebanon. Our Oregon train guide has every ride.')]
EXTRA_SQL = []
