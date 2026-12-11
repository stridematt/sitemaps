"""Anchorage, Eagle River and Girdwood (Alaska pass 2, Dec 10 2026; docs/alaska-regions.md "Pass 2").
Matt, Dec 10: "make sure we didn't get lazy here". The Municipality of Anchorage (Anchorage, Eagle River and Girdwood) held 26 of
the Alaska state guide's 52 cards and the Anchorage town page is the state's most searched (1,049 impressions, 37 clicks in 28
days), so it gets a region guide of its own; the state guide keeps the Mat-Su Valley, Fairbanks, the Kenai Peninsula, Kodiak and
Juneau and reuses this guide's biggest events."""
import re, html as _H
from ev_ak_all import pick
from reg_ak import AK, G, STATE

E = pick('anc')
ANC = G.format('anchorage')
_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026): the Anchorage town page had 1,049 impressions (37 clicks at 7.8); it now points
# here, as do Eagle River and Girdwood. By query the city is mostly events that are over ("anchorage tree lighting" about 175
# across its variants, the Anchorage Museum craft fair) or names our own pages win: "anchorage nutcracker 2026" and its variants
# (about 330; the Nutcracker's page 265 impressions, 5 clicks at 7.0), the Solstice Tree Tour, the Dimond Center Santa photos
# and Zoo Lights stay with their pages (guideSkip). "christmas train anchorage" (23, 3 clicks) and the Holiday Train belong to the
# Alaska train guide. "anchorage christmas events" (16, 2 clicks at 7.9) is this guide's head term. The guide leads with the
# Alaska Botanical Garden's Brighter Winter Nights (no page of ours ranks for it), the weekend page with the Nordic Noel Market.
R = dict(AK, key='anchorage-area', lat=61.2, lng=-149.7, path=ANC, name='Anchorage, Eagle River and Girdwood',
         short='Anchorage', say='Anchorage, Eagle River and Girdwood', **{'in': 'in Anchorage, Eagle River and Girdwood'},
         h1='Christmas Events in Anchorage, Eagle River and Girdwood for Kids, Families and Couples (2026)',
         seo_title='Anchorage Christmas Events 2026: Brighter Winter Nights, Alyeska',
         seo_desc='Christmas in Anchorage for kids: Brighter Winter Nights at the Botanical Garden, Santa Skis Free Day at Alyeska, the Winter Solstice Festival and more.',
         towns=['Anchorage', 'Eagle River', 'Girdwood'],
         picks=['brighter-winter-nights-anchorage-ak', 'zoo-lights-anchorage-ak', 'winter-solstice-festival-anchorage-ak', 'santa-skis-free-day-at-alyeska-resort-girdwood-ak',
                'christmas-for-the-animals-artisans-bazaar-anchorage-ak', 'the-north-pole-express-christmas-lights-tour-anchorage-ak', 'an-alaskan-holiday-featuring-the-land-of-the-sweets-anchorage-ak',
                'skate-with-santa-at-alyeska-resort-girdwood-ak', 'santa-visits-alyeska-girdwood-ak', 'ice-lantern-making-at-eagle-river-nature-center-ak',
                'new-years-eve-torchlight-parade-and-fireworks-girdwood-ak', 'downtown-anchorage-new-years-eve-celebration-ak'],
         nb=[(STATE, 'Alaska'), ('/christmas-eve-services/anchorage-ak', 'Christmas Eve services in Anchorage'), ('/blog/christmas-train-ride-alaska', 'Alaska Christmas train rides')],
         faq_events=['brighter-winter-nights-anchorage-ak', 'zoo-lights-anchorage-ak', 'winter-solstice-festival-anchorage-ak', 'santa-skis-free-day-at-alyeska-resort-girdwood-ak',
                     'christmas-for-the-animals-artisans-bazaar-anchorage-ak', 'new-years-eve-torchlight-parade-and-fireworks-girdwood-ak'],
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in Anchorage, Eagle River and Girdwood is below; '
                     'Palmer, Wasilla, Fairbanks and North Pole are in our <a href="' + STATE + '">Alaska Christmas events guide</a>.</p>'))

LEDE = ('Anchorage keeps Christmas outdoors and after dark, the long part of a December day here. '
        'The Alaska Botanical Garden lights Brighter Winter Nights with ice luminarias, firepits and a kicksled trail, every evening from December 18, and the Alaska Zoo opens its trails after dark for Zoo Lights through January 3. '
        'On December 18 the city fills Cuddy Family Midtown Park for a free Winter Solstice Festival, with skating, wagon rides and Santa&rsquo;s reindeer. '
        'Forty minutes down Turnagain Arm, Alyeska Resort in Girdwood runs a free Santa day on the mountain, Skate with Santa on its pond and a torchlight parade on New Year&rsquo;s Eve. We checked every event on its host&rsquo;s own page.')
WHO = [('With our kids', 'The free <a href="/christmas-events/winter-solstice-festival-anchorage-ak">Winter Solstice Festival</a> at Cuddy Park: skating, a wagon ride and Santa&rsquo;s reindeer.'),
       ('With the grandparents and cousins', 'Stockings for the animals at <a href="/christmas-events/christmas-for-the-animals-artisans-bazaar-anchorage-ak">Christmas for the Animals</a>, staying on for Zoo Lights after 5.'),
       ('Just the two of us', 'A late walk through <a href="/christmas-events/brighter-winter-nights-anchorage-ak">Brighter Winter Nights</a> at the Botanical Garden, our own mugs of hot chocolate in hand.')]
HOW_H = 'How we&rsquo;d plan an Anchorage Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filter</a></strong>. Midtown, the zoo and the Botanical Garden are a few minutes apart, Eagle River is about 20 minutes north on the Glenn Highway, and Girdwood is about 40 minutes south on the Seward Highway.',
       '<strong>Dress for an outdoor evening.</strong> The garden, the zoo trails and Kincaid Park are almost all outside after dark; we would pack the warmest layers we own and a thermos.',
       '<strong>Keep a Girdwood day for Alyeska.</strong> The resort&rsquo;s Santa days, the pond skate and the Harding Room story hours are free, and it is a long enough drive to plan the day around.']
BIG_P = 'Twelve we would build an Anchorage December around, from the Botanical Garden lights to a torchlit mountain on New Year&rsquo;s Eve. Each one is confirmed with its host; tap for hours, prices and our note.'
FOUND_WHERE = 'in Anchorage, Eagle River and Girdwood'
DAYS_H = 'Our Christmas days around Anchorage, three ways'
DAYS_P = 'The zoo with our kids, a mountain day in Girdwood with the whole family, and the garden lights for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Stockings for the animals, then Zoo Lights', lede='Sunday, December 13, the Alaska Zoo.',
      stops=[('10 am', 'christmas-for-the-animals-artisans-bazaar-anchorage-ak', 'Christmas for the Animals', 'Bring food from the zoo&rsquo;s list to stuff the stockings at each habitat; storytime and Santa photos too.'),
             ('5 pm', 'zoo-lights-anchorage-ak', 'Zoo Lights', 'The same trails after dark, 5 to 8 pm; Zoo Lights rates apply after 5.')],
      x=f'In Girdwood that day? The <a href="#{cid("nordic-noel-market-girdwood-ak")}" data-card="">Nordic Noel Market</a> at Alyeska runs 11 am to 5 pm, with sled dog puppies.'),
 dict(k='family', who='With the whole family', ti='Santa on the pond, then the lights', lede='Sunday, December 20, Girdwood and Anchorage.',
      stops=[('2 pm', 'skate-with-santa-at-alyeska-resort-girdwood-ak', 'Skate with Santa', 'Two free hours on Alyeska Resort&rsquo;s outdoor pond, with hot cocoa between laps.'),
             ('6 pm', 'brighter-winter-nights-anchorage-ak', 'Brighter Winter Nights', 'Peak nights from December 18 have longer hours; bring your own mug for the hot chocolate.')],
      x=f'Staying in town? The <a href="#{cid("anchorage-concert-chorus-family-holiday-pops-ak")}" data-card="">Family Holiday Pops</a> is at Atwood Concert Hall at 4 pm.'),
 dict(k='couple', who='Just the two of us', ti='A lighted ski loop at Kincaid Park', lede='Saturday, December 12, Anchorage. We&rsquo;d book the sitter early.',
      stops=[('4 pm', 'solstice-tree-tour-a-decade-of-lights-anchorage-ak', 'Solstice Tree Tour', 'Decorated trees along the Mize Loop, open to walkers and snowshoers as well as skiers until 8 pm.')],
      x=f'A show instead? <a href="#{cid("an-alaskan-holiday-featuring-the-land-of-the-sweets-anchorage-ak")}" data-card="">An Alaskan Holiday</a> plays the Discovery Theatre that weekend, with its own short Nutcracker in the second act.'),
]
TRAIN_LINKS = [('/blog/christmas-train-ride-alaska', 'Alaska Christmas train rides'),
               ('/christmas-train-rides/alaska/holiday-train-anchorage', 'The Alaska Railroad Holiday Train, Anchorage')]
TR_H = 'Christmas trains from Anchorage'
TR_P = 'The Alaska Railroad&rsquo;s Holiday Train leaves from Anchorage along Turnagain Arm, and the railroad lists every 2026 departure as sold out. The North Pole Express bus tour is the ride with songs this year, from the Hotel Captain Cook to the Palmer lights.'
TRAINS = [dict(k='gone', who='Sold out for 2026', ti='The Holiday Train from Anchorage', lede='The ride page has the details, for next year.',
               rows=[('Sold out', '/christmas-train-rides/alaska/holiday-train-anchorage', 'The Alaska Railroad Holiday Train', 'Anchorage', 'About two and a half hours along Turnagain Arm with Santa aboard; the railroad lists every 2026 departure as sold out.')])]
TR_X = 'Our <a href="/blog/christmas-train-ride-alaska">Alaska Christmas train rides guide</a> has the Holiday Train and the state&rsquo;s other rides.'
EVE = ('Planning Christmas Eve in Anchorage? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times with '
       'our <a href="/christmas-eve-services/anchorage-ak">Anchorage Christmas Eve services</a> list.')
BREAK_H = 'Things to do in Anchorage with kids December 26 to 30, 2026'
BREAK_P = 'Zoo Lights and Brighter Winter Nights run into January, Alyeska has dog sled rides with Iditarod mushers from December 26, and the Loussac Library counts down to a Noon Year&rsquo;s Eve on December 31.'
BREAK = [('December 26 to 31', [('zoo-lights-anchorage-ak', 'nightly to January 3, except Christmas Day.'),
                                 ('brighter-winter-nights-anchorage-ak', 'every evening except Christmas and New Year&rsquo;s Day.'),
                                 ('sledding-with-champions-dog-mushing-experience-girdwood-ak', 'December 26 to 31, weather permitting.'),
                                 ('noon-years-eve-dance-party-at-loussac-library-anchorage-ak', 'Thursday, December 31, 11 am.')])]
CALM_P = 'For a quieter outing, the Alyeska story hours and movie nights are in one warm room, and the Eagle River Nature Center&rsquo;s lantern making is a small, registered group.'
CALM = [('Small and short', [('elf-tales-storybook-sessions-girdwood-ak', 'a bedtime story hour in a quiet room at Alyeska Resort.'),
                             ('ice-lantern-making-at-eagle-river-nature-center-ak', 'two hours of lantern making; register first.'),
                             ('community-christmas-concert-in-eagle-river-ak', 'an hour and a half of carols, free.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Anchorage',
            lede='The municipality&rsquo;s Christmas runs from Midtown to the mountain: the Alaska Zoo and the Botanical Garden, Cuddy Park in Midtown, Kincaid Park on the coast and Alyeska above Girdwood.',
            steps=[('Midtown', 'Winter Solstice Festival', 'The city&rsquo;s free festival at Cuddy Family Midtown Park has skating on the lighted oval, wagon rides and Santa&rsquo;s reindeer.'),
                   ('Zoo and garden', 'Zoo Lights and Brighter Winter Nights', 'The Alaska Zoo and the Alaska Botanical Garden both open their trails after dark through the holidays.'),
                   ('Girdwood', 'Merry Alyeska', 'Alyeska Resort opens its Christmas season with Santa Skis Free Day and closes the year with a torchlight parade down the mountain.'),
                   ('2026', 'This year', 'The Solstice Tree Tour at Kincaid Park marks a decade of lights, and the Botanical Garden adds peak nights with longer hours from December 18.')],
            today=[('Brighter Winter Nights', 'Alaska Botanical Garden, every evening from December 18.'), ('Zoo Lights', 'Alaska Zoo, nightly December 18 to January 3.'),
                   ('Winter Solstice Festival', 'Cuddy Family Midtown Park, Friday, December 18.'), ('Santa Skis Free Day', 'Alyeska Resort, Wednesday, December 16.'),
                   ('Torchlight Parade', 'Alyeska Resort, Thursday, December 31.')],
            kid='On Santa Skis Free Day, count the Santas as the costumed crowd comes down Christmas Run together at the noon rope drop.')
HIST_FAQ = [('When is Brighter Winter Nights in 2026?', 'From December 3 to 17 it is open Thursdays through Sundays, 5 to 8 pm, with $12 tickets for non-members. From December 18 the peak nights run every evening except Christmas and New Year&rsquo;s Day, with longer hours and $16 tickets, and it continues on select evenings to January 31. Garden members and kids 6 and under are free.'),
            ('When is Zoo Lights at the Alaska Zoo?', 'Friday to Sunday through December 13, then every night from December 18, 2026 to January 3, 2027, closed Christmas Day, 5 to 8 pm. Tickets are $25 for ages 16 and up and $15 for ages 15 and under; ages 2 and under are free.'),
            ('Which towns does this guide cover?', 'Anchorage, Eagle River and Girdwood, the Municipality of Anchorage. Palmer, Wasilla, Fairbanks, North Pole and the rest of the state are on our Alaska guide.'),
            ('Is there a Christmas train from Anchorage?', 'The Alaska Railroad runs the Holiday Train from Anchorage along Turnagain Arm, and it lists every 2026 departure as sold out. The North Pole Express is a Christmas lights bus tour from the Hotel Captain Cook to Bright Up the Night in Palmer.')]
EXTRA_SQL = []
