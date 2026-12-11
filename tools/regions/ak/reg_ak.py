"""Alaska state guide (Dec 10 2026, state autopilot, one pass; docs/alaska-regions.md). Alaska had no city or region
guides and 52 upcoming events after the recheck: Anchorage 13, Girdwood 11, Wasilla 10, Palmer 5, Fairbanks and North Pole
4, the Kenai Peninsula 2, Kodiak 2, Juneau 2, Eagle River 2, Seward 1. Anchorage with Eagle River and Girdwood (26) could
pass the 15-event floor, but the state's events are one Anchorage and Mat-Su orbit, and a separate Anchorage guide would
leave the state guide a scatter of small towns, so one state guide takes every town page and /christmas-events/alaska.
Alaska is on Alaska time (America/Anchorage, -09:00 in December).
Pass 2 (Dec 10 2026): Anchorage, Eagle River and Girdwood have their own guide (reg_anc.py); this page keeps the Mat-Su
Valley, Fairbanks and North Pole, the Kenai Peninsula, Kodiak and Juneau, and reuses the Anchorage guide's biggest events."""
import os, re, html as _H
from ev_ak_all import pick
AK = dict(st='AK', state_name='Alaska', state_hub='/alaska-events/best-christmas-activities', folder='alaska-events',
          tz='America/Anchorage', off='-09:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-alaska', 'Alaska Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
STATE = '/alaska-events/best-christmas-activities'
G = '/alaska-events/{}/best-christmas-activities'
ANC = G.format('anchorage')   # Alaska pass 2: the Anchorage, Eagle River and Girdwood region guide
E = pick('ak')
_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026): the Anchorage town page leads (1,112 impressions, 40 clicks at 8.1), then Kenai
# (850, 19 clicks), Wasilla (290, 28 clicks), Palmer (100) and /christmas-events/alaska (82, 6 clicks). Area queries are few;
# the named ones are for events already over (Christmas Comes to Kenai, the Eugene Ballet Nutcracker, the 4th Avenue tree
# lighting) or for "anchorage nutcracker 2026" (276), which the Nutcracker's own page holds (265 impressions, 5 clicks at 7.0).
# The Christmas train ("alaska railroad christmas train" 72) belongs to the Alaska train guide (1,642 impressions, 40 clicks).
# Event pages that already win with clicks keep their queries (guideSkip): the Nutcracker, the Solstice Tree Tour (7 clicks
# at 4.2), the Dimond Center Santa photos (11 clicks at 5.3) and Zoo Lights (3 clicks at 7.7). The guide leads with Bright Up
# the Night in Palmer (no page of ours ranks for it); the weekend page with the Fairbanks Winter Solstice Festival.
# Pass 2 (Dec 10 2026): the Anchorage guide takes the Anchorage town page and "anchorage christmas events" and leads with
# Brighter Winter Nights; this page keeps its own leads and skips the Anchorage ones (guideSkip).
NAV = dict(G=G, state='Alaska',
           regions=[('anchorage', 'Anchorage, Eagle River and Girdwood', 'Anchorage, Eagle River, Girdwood and Alyeska Resort', [])],
           here=['Palmer', 'Wasilla', 'Fairbanks', 'North Pole', 'Soldotna', 'Homer', 'Seward', 'Kodiak', 'Juneau'],
           here_name='The Mat-Su Valley, Fairbanks and the rest of Alaska',
           weekend='/alaska-events/best-christmas-activities/this-weekend',
           intro='Rally covers Alaska on two pages: a guide for Anchorage, Eagle River and Girdwood, and this one for the Mat-Su Valley, Fairbanks and North Pole, the coast and the biggest events statewide.',
           foot='')
R = dict(AK, key='alaska', lat=61.4, lng=-149.6, path=STATE, name='Alaska',
         short='Alaska', say='Alaska', around='across Alaska', area='Alaska', state=True, nav=NAV, **{'in': 'in Alaska'},
         h1='Christmas Events in Alaska for Kids, Families and Couples (2026): Palmer, Wasilla, Fairbanks and Anchorage',
         seo_title='Alaska Christmas Events for Kids 2026: Palmer, Wasilla, Fairbanks',
         seo_desc='Christmas events for kids across Alaska: Bright Up the Night in Palmer, Santa Claus House in North Pole, the Fairbanks solstice festival, reindeer and more.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in Anchorage, Eagle River and Girdwood is in our '
                     '<a href="' + ANC + '">Anchorage Christmas events guide</a>; this page has the Mat-Su Valley, Fairbanks and North Pole, the Kenai Peninsula, Kodiak and Juneau. '
                     'For Christmas Eve, our <a href="/christmas-eve-services/anchorage-ak">Anchorage Christmas Eve services</a> page has service times.</p>'),
         afield='<p>Looking further afield? The <a href="/christmas-events-for-kids">national search</a> sorts every event by distance from your town.</p>',
         towns=['Palmer', 'Wasilla', 'Fairbanks', 'North Pole', 'Soldotna', 'Homer', 'Seward', 'Kodiak', 'Juneau', 'Anchorage', 'Girdwood'],
         picks=['bright-up-the-night-palmer-ak', 'visit-santa-at-santa-claus-house-north-pole-ak', 'winter-solstice-festival-fairbanks-ak', 'the-christmas-factory-palmer-ak',
                'santa-experience-tour-at-williams-reindeer-farm-palmer-ak', 'brighter-winter-nights-anchorage-ak', 'zoo-lights-anchorage-ak',
                'a-christmas-carol-at-fairbanks-drama-association-ak', 'colony-christmas-parade-of-lights-palmer-ak', 'harbor-lights-festival-and-boat-parade-kodiak-ak',
                'santa-skis-free-day-at-alyeska-resort-girdwood-ak', 'new-years-eve-torchlight-parade-and-fireworks-girdwood-ak'],
         nb=[(ANC, 'Anchorage, Eagle River and Girdwood'), ('/christmas-eve-services/anchorage-ak', 'Christmas Eve services in Anchorage'), ('/blog/christmas-train-ride-alaska', 'Alaska Christmas train rides')],
         faq_events=['bright-up-the-night-palmer-ak', 'visit-santa-at-santa-claus-house-north-pole-ak', 'winter-solstice-festival-fairbanks-ak',
                     'the-christmas-factory-palmer-ak', 'colony-christmas-parade-of-lights-palmer-ak', 'santa-skis-free-day-at-alyeska-resort-girdwood-ak'])

LEDE = ('An Alaska Christmas is lived in the dark of short December days, so the lights carry the season. In Palmer, the State Fair&rsquo;s Bright Up the Night is a drive through more than 70 light installations every night to January 2, and next door The Christmas Factory walks families through Santa&rsquo;s workshop; Williams Reindeer Farm has Santa with the herd. '
        'Up north, Santa Claus House in North Pole is open daily while downtown Fairbanks holds its Winter Solstice Festival. Anchorage, Eagle River and Girdwood have a guide of their own now, and their biggest nights are here too. Every listing was checked on the host&rsquo;s own page.')
WHO = [('With our kids', 'A slow drive through <a href="/christmas-events/bright-up-the-night-palmer-ak">Bright Up the Night</a> at the Palmer fairgrounds, radio tuned to the holiday station and everyone warm in the car.'),
       ('With the grandparents and cousins', 'A tour of <a href="/christmas-events/the-christmas-factory-palmer-ak">The Christmas Factory</a>, with a stop at Mrs. Claus&rsquo; Bakery and Santa at the end, one ticket covering it all.'),
       ('Just the two of us', 'A Friday night at <a href="/christmas-events/a-christmas-carol-at-fairbanks-drama-association-ak">A Christmas Carol</a> at the Fairbanks Drama Association, then the solstice lights downtown.')]
HOW_H = 'How we&rsquo;d plan an Alaska Christmas with this guide'
HOW = ['<strong>Start with the region finder.</strong> Anchorage, Eagle River and Girdwood have their own guide; Palmer and Wasilla are about an hour up the Glenn Highway from Anchorage, and Fairbanks, North Pole, Kodiak and Juneau are trips of their own.',
       '<strong>Open any card</strong> for its hours, cost, ages, a map and our parent note. We only call an event free when its host says so.',
       '<strong>Plan around the dark and the cold.</strong> Most of the lights open at 4:30 or 5 pm, the drive-through ones keep little ones in the car, and the outdoor ones ask for real winter layers.']
BIG_P = 'Twelve to plan an Alaska December around, from the Palmer fairgrounds and the reindeer farm to North Pole and Kodiak. Each one is confirmed with its host; tap for hours, prices and our advice.'
FOUND_WHERE = 'in the Mat-Su Valley, Fairbanks and North Pole, the Kenai Peninsula, Kodiak and Juneau, plus the biggest events of our Anchorage guide'
DAYS_H = 'Our perfect Christmas day in Alaska, three ways'
DAYS_P = 'A parade and the big light drive in Palmer with our kids, reindeer and Santa&rsquo;s workshop with the whole family, and a night at the theater in Fairbanks for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Colony Christmas, then the lights', lede='Saturday, December 12, Palmer.',
      stops=[('5 pm', 'colony-christmas-parade-of-lights-palmer-ak', 'Colony Christmas Parade of Lights', 'Downtown Palmer, with fireworks after the parade, the chamber says.'),
             ('After the fireworks', 'bright-up-the-night-palmer-ak', 'Bright Up the Night', 'Open 5 to 9 pm at the State Fairgrounds; $25 a vehicle at the gate for up to 8 people.')],
      x=f'Earlier that day? The <a href="#{cid("colony-christmas-palmer-ak")}" data-card="">Colony Christmas market</a> at the Train Depot runs 11 am to 8 pm.'),
 dict(k='family', who='With the whole family', ti='Reindeer, then Santa&rsquo;s workshop', lede='Sunday, December 13, Palmer.',
      stops=[('Afternoon', 'santa-experience-tour-at-williams-reindeer-farm-palmer-ak', 'Santa Experience Tour', 'About an hour and 15 minutes with Santa and the herd at Williams Reindeer Farm, from $25; limited places.'),
             ('Evening', 'the-christmas-factory-palmer-ak', 'The Christmas Factory', 'A one hour walk through Santa&rsquo;s workshop with costumed elves at the State Fairgrounds, $38 for an evening tour.')],
      x=f'Closer to Wasilla? <a href="#{cid("pictures-with-santa-wasilla-ak")}" data-card="">Free pictures with Santa</a> at Spunky Monkey Alaska run 1 to 3 pm that Sunday.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas Carol and the solstice lights', lede='Friday, December 18, Fairbanks. We&rsquo;d book the sitter early.',
      stops=[('Early evening', 'winter-solstice-festival-fairbanks-ak', 'Winter Solstice Festival', 'Lit storefronts and the Winter Lights Walk of decorated trees in Griffin Park, free.'),
             ('7:30 pm', 'a-christmas-carol-at-fairbanks-drama-association-ak', 'A Christmas Carol', 'Fridays and Saturdays at 7:30 pm at the Fairbanks Drama Association theater on 2nd Avenue; adults $30.')],
      x=f'Near Anchorage instead? <a href="#{cid("brighter-winter-nights-anchorage-ak")}" data-card="">Brighter Winter Nights</a> at the Botanical Garden is open every evening from December 18.'),
]
TRAIN_LINKS = [('/blog/christmas-train-ride-alaska', 'Alaska Christmas train rides'),
               ('/christmas-train-rides/alaska/holiday-train-anchorage', 'The Alaska Railroad Holiday Train, Anchorage')]
TR_H = 'Christmas train rides in Alaska'
TR_P = 'Alaska&rsquo;s Christmas train is the Alaska Railroad&rsquo;s Holiday Train along Turnagain Arm, and the railroad lists every 2026 departure as sold out. For a ride with Santa this month, the North Pole Express bus tour runs from downtown Anchorage to the Palmer lights.'
TRAINS = [dict(k='gone', who='Sold out for 2026', ti='The Holiday Train from Anchorage', lede='The ride page has the details, for next year.',
               rows=[('Sold out', '/christmas-train-rides/alaska/holiday-train-anchorage', 'The Alaska Railroad Holiday Train', 'Anchorage', 'About two and a half hours along Turnagain Arm with Santa aboard; the railroad lists every 2026 departure as sold out.')])]
TR_X = 'Our <a href="/blog/christmas-train-ride-alaska">Alaska Christmas train rides guide</a> has the Holiday Train and the state&rsquo;s other rides.'
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
def _runs_after(e, day): return any((x[3] or x[0]) >= day for x in e['d'])
BREAK_H = 'Things to do in Alaska with kids December 26 to 30, 2026'
BREAK_P = 'Bright Up the Night runs to January 2, Zoo Lights and Brighter Winter Nights go into January, and Alyeska Resort has dog sled rides with Iditarod mushers from December 26.'
BREAK = [('December 26 to 30', [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in E if any('2026-12-26' <= x[0] <= '2026-12-30' or (x[3] and x[0] <= '2026-12-30' and x[3] >= '2026-12-26') for x in e['d'])][:5])]
CALM_P = 'For a calmer visit, Bright Up the Night is seen from the car, and the Wasilla Public Library&rsquo;s puppet show and the Juneau library&rsquo;s gingerbread workshop are short and small.'
CALM = [('Small and short', [('puppet-show-the-north-star-express-wasilla-ak', 'a holiday marionette show at the library, two shows that afternoon.'),
                             ('gingerbread-house-workshop-at-valley-library-juneau-ak', 'a gingerbread workshop at the Mendenhall Valley library.'),
                             ('bright-up-the-night-palmer-ak', 'the whole show from the warm car, at your own pace.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Alaska',
            lede='Alaska&rsquo;s Christmas is lights against long nights, Santa with real reindeer, and a town that took the name North Pole.',
            steps=[('North Pole', 'Santa Claus House', 'Santa Claus House in North Pole has welcomed visitors since 1952, and Santa is in daily through December.'),
                   ('Palmer', 'Bright Up the Night', 'The Alaska State Fair turns its fairgrounds into a drive through more than 70 light installations, which the fair calls the state&rsquo;s largest display.'),
                   ('Fairbanks', 'Winter Solstice Festival', 'Downtown Fairbanks marks the shortest days with lights, skating, dog sled rides and reindeer photos.'),
                   ('2026', 'This year', 'Homer Nutcracker Productions stages its 38th annual Nutcracker, and Fairbanks runs its solstice festival from December 11 to 19.')],
            today=[('Bright Up the Night', 'Nightly to January 2, 5 to 9 pm, Palmer.'), ('Santa Claus House', 'Daily 10 am to 6 pm, closed December 25 to 27.'),
                   ('Winter Solstice Festival', 'December 11 to 19, downtown Fairbanks.'), ('Zoo Lights', 'Weekends, then nightly from December 18, Anchorage.'),
                   ('Harbor Lights Festival', 'Saturday, December 19, Kodiak.')],
            kid='At Santa Claus House, climb into Santa&rsquo;s sleigh and look up at the World&rsquo;s Largest Santa, a statue nearly 50 feet tall.')
HIST_FAQ = [('When is Bright Up the Night in 2026?', 'The Alaska State Fair runs it from 5 to 9 pm, Thursday through Sunday until December 6, then every night from December 10 to January 2. Admission is $25 a vehicle at the gate, for up to 8 people.'),
            ('When is Santa at Santa Claus House in North Pole?', 'Daily from 10 am to 6 pm through December 31, 2026, with short breaks; Santa Claus House is closed December 25, 26 and 27.'),
            ('Which areas does this guide cover?', 'Palmer and Wasilla in the Mat-Su Valley; Fairbanks and North Pole; Soldotna and Homer on the Kenai Peninsula; Seward, Kodiak and Juneau; and the biggest events of Anchorage, Eagle River and Girdwood, which have their own guide.'),
            ('Is there a Christmas train in Alaska?', 'The Alaska Railroad runs the Holiday Train from Anchorage along Turnagain Arm, and it lists every 2026 departure as sold out. The North Pole Express is a Christmas lights bus tour from the Hotel Captain Cook to Bright Up the Night. Our Alaska train guide has the details.')]
EXTRA_SQL = []
