"""Hawaii state guide (Dec 10 2026, state autopilot, one pass; docs/hawaii-regions.md). Hawaii had no city or region
guides and 35 upcoming events after the recheck, 31 of them on Oahu, so one state guide takes every town page (Honolulu,
the Oahu towns, Kailua-Kona, Kauai) and /christmas-events/hawaii. Hawaii is on Hawaii time (Pacific/Honolulu, -10:00, no
daylight saving)."""
import os, re, html as _H
from ev_hi_all import pick
HI = dict(st='HI', state_name='Hawaii', state_hub='/hawaii-events/best-christmas-activities', folder='hawaii-events',
          tz='Pacific/Honolulu', off='-10:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-hawaii', 'Hawaii Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
STATE = '/hawaii-events/best-christmas-activities'
E = pick('hi')
_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026): the Honolulu town page is the state's most searched (1,457 impressions, 83
# clicks at 8.7), then Ewa Beach (244), /christmas-events/hawaii (262, 17 clicks at 6.8) and Kapolei; Honolulu's weekend page
# 540 at 15.4. Area queries are few and spread out ("christmas events honolulu" 27, "oahu christmas events 2026" 11, "christmas
# in hawaii 2026" 28); the biggest are for events already over (Kapolei City Lights, 2,378 on its own page) and the Christmas
# train ("christmas train oahu" 26 with 11 clicks), which belong to the Hawaii train guide (1,429 impressions, 157 clicks). Event
# pages that already win with clicks keep their queries (guideSkip): 'Twas the Light Before Christmas on Ice (718, 10 clicks at
# 7.7), Windward Mall Santa photos (253, 15 clicks at 6.9). Honolulu City Lights' opening page ranks at 9.1, so the guide leads
# with Honolulu City Lights; the weekend page leads with Santa on the Battleship Missouri.
R = dict(HI, key='hawaii', lat=21.4, lng=-157.95, path=STATE, name='Hawaii',
         short='Hawaii', say='Hawaii', around='across Hawaii', area='Hawaii', state=True, nav=None, **{'in': 'in Hawaii'},
         h1='Christmas Events in Hawaii for Kids, Families and Couples (2026)',
         seo_title='Hawaii Christmas Events for Kids 2026: Honolulu and Oahu',
         seo_desc='Christmas events for kids in Honolulu, on Oahu, Kauai and the Big Island: Honolulu City Lights, Santa on the Battleship Missouri, boat parades and Ballet Hawaii&rsquo;s Nutcracker.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? This page has every Hawaii event we checked, from Honolulu and the rest of Oahu '
                     'to Kailua-Kona and Kauai. For Christmas Eve, our <a href="/christmas-eve-services/honolulu-hi">Honolulu Christmas Eve services</a> page has service times.</p>'),
         afield='<p>Looking further afield? The <a href="/christmas-events-for-kids">national search</a> sorts every event by distance from your town.</p>',
         towns=['Honolulu', 'Kaneohe', 'Hawaii Kai', 'Aiea', 'Ewa Beach', 'Kapolei', 'Waipahu', 'Waianae', 'Haleiwa', 'Kahuku', 'Waimanalo', 'Kailua-Kona', 'Lihue', 'Waimea'],
         picks=['honolulu-city-lights-opening-night-and-public-workers-electric-light-parade-hi', 'honolulu-city-lights-city-department-tree-exhibit-and-outdoor-displays-hi',
                'photos-with-santa-at-battleship-missouri-memorial-honolulu-hi', 'the-nutcracker-honolulu-hi', 'elf-in-concert-with-the-hawaii-symphony-orchestra-honolulu-hi',
                'moolelo-christmas-spectacular-at-sacred-hearts-academy-honolulu-hi', 'waikiki-trolley-holiday-lights-tour-to-honolulu-city-lights-hi',
                'festival-of-lights-christmas-boat-parade-at-hawaii-kai-marina-hi', 'haleiwa-christmas-parade-hi', 'aiea-christmas-parade-and-family-fun-fair-hi',
                'kailua-village-christmas-parade-kailua-kona-hi', 'waimea-light-parade-hi'],
         nb=[('/christmas-eve-services/honolulu-hi', 'Christmas Eve services in Honolulu'), ('/blog/christmas-train-ride-hawaii', 'Hawaii Christmas train rides')],
         faq_events=['honolulu-city-lights-opening-night-and-public-workers-electric-light-parade-hi', 'photos-with-santa-at-battleship-missouri-memorial-honolulu-hi',
                     'moolelo-christmas-spectacular-at-sacred-hearts-academy-honolulu-hi', 'festival-of-lights-christmas-boat-parade-at-hawaii-kai-marina-hi',
                     'weekly-holiday-performance-and-complimentary-photos-with-santa-honolulu-hi', 'santa-claus-story-time-at-honolulu-public-libraries-hi'])

LEDE = ('Christmas in Hawaii comes with warm evenings, so most of what we would plan happens outdoors after dark. In Honolulu, City Lights fills Honolulu Hale and the civic center grounds with trees and big outdoor displays, open daily through December 30; Kaimuki&rsquo;s Mo&rsquo;olelo Christmas Spectacular puts on a free snow and light show on weekend nights; and Santa poses for photos on the deck of the Battleship Missouri on two Saturday mornings. '
        'Away from town, boats light up the Hawaii Kai Marina on December 19, Haleiwa parades down its old main street, and Kauai&rsquo;s west side holds the Waimea Light Parade. Every listing was checked on the host&rsquo;s own page, and anything already over is off the page.')
WHO = [('With our kids', 'An evening walk through <a href="/christmas-events/honolulu-city-lights-city-department-tree-exhibit-and-outdoor-displays-hi">Honolulu City Lights</a>, finding Shaka Santa among the big displays outside Honolulu Hale.'),
       ('With the grandparents and cousins', 'Santa photos at the <a href="/christmas-events/photos-with-santa-at-battleship-missouri-memorial-honolulu-hi">Battleship Missouri Memorial</a>, $15 for the whole family on one reservation.'),
       ('Just the two of us', 'Ballet Hawaii&rsquo;s <a href="/christmas-events/the-nutcracker-honolulu-hi">Nutcracker</a> at the Blaisdell, set at Washington Place with the snow scene on Mauna Kea.')]
HOW_H = 'How we&rsquo;d plan a Hawaii Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Nearly everything here is on Oahu, where Honolulu, the Windward side, the North Shore and the Leeward coast are each a separate trip in holiday traffic; Kailua-Kona and Kauai have their own parades if you are on a neighbor island.',
       '<strong>Open any card</strong> for its hours, cost, ages, a map and our parent note. We only call an event free when its host says so, which is why a few parades here say no price listed.',
       '<strong>Go after dark.</strong> City Lights, the trolley tours, the boat parade and the light parades all start near sunset, so a beach or pool day can come first.']
BIG_P = 'Twelve to plan a Hawaii December around, most of them in and near Honolulu, with the neighbor island parades at the end. Each one is confirmed with its host; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Honolulu, across Oahu, in Kailua-Kona and on Kauai'
DAYS_H = 'Our perfect Christmas day in Hawaii, three ways'
DAYS_P = 'Santa on a battleship and the lights at Honolulu Hale with our kids, a hometown parade and fair with the whole family, and the ballet for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa at Pearl Harbor, then City Lights', lede='Saturday, December 12, Pearl Harbor and downtown Honolulu.',
      stops=[('8 am', 'photos-with-santa-at-battleship-missouri-memorial-honolulu-hi', 'Photos with Santa on the Battleship Missouri', 'Reserve a one-hour slot between 8 and 11 am; $15 covers one family or group.'),
             ('After dark', 'honolulu-city-lights-city-department-tree-exhibit-and-outdoor-displays-hi', 'Honolulu City Lights', 'The tree exhibit in the Honolulu Hale courtyard is open to 10 pm, and the outdoor displays are all around it.')],
      x=f'Rather skip the drive downtown? <a href="#{cid("weekly-holiday-performance-and-complimentary-photos-with-santa-honolulu-hi")}" data-card="">The Royal Grove at Royal Hawaiian Center</a> has a holiday show at 5 pm and free photos with Santa that evening.'),
 dict(k='family', who='With the whole family', ti='A parade and a fun fair', lede='Saturday, December 12, Aiea.',
      stops=[('9 am', 'aiea-christmas-parade-and-family-fun-fair-hi', 'Aiea Christmas Parade and Family Fun Fair', 'From Pearlridge Elementary to the Old Sugar Mill site by the Aiea Library, where the fair follows.'),
             ('Afternoon', 'pearlridge-express-holiday-train-rides-at-pearlridge-center-aiea-hi', 'Pearlridge Express Holiday Train', 'A short indoor train ride at Pearlridge Center, $6 a child under 48 inches.')],
      x=f'On the Leeward side? <a href="#{cid("ewa-beach-lions-club-christmas-parade-hi")}" data-card="">The Ewa Beach Lions Club parade</a> runs 10 am to 1 pm the same morning.'),
 dict(k='couple', who='Just the two of us', ti='The Nutcracker, Hawaii style', lede='Saturday, December 12, Kakaako. We&rsquo;d book the sitter early.',
      stops=[('Showtime', 'the-nutcracker-honolulu-hi', 'Ballet Hawaii&rsquo;s Nutcracker', 'At the Neal Blaisdell Concert Hall; tickets only through the Blaisdell Box Office and Ticketmaster.')],
      x=f'The next weekend instead? <a href="#{cid("elf-in-concert-with-the-hawaii-symphony-orchestra-honolulu-hi")}" data-card="">Elf in Concert</a> with the Hawaii Symphony Orchestra plays the Blaisdell on December 19 and 20.'),
]
TRAIN_LINKS = [('/blog/christmas-train-ride-hawaii', 'Hawaii Christmas train rides'),
               ('/christmas-train-rides/hawaii/hawaiian-railway-society-holiday-express-ewa-beach', 'Hawaiian Railway Society Holiday Express, Ewa Beach')]
TR_H = 'Christmas train rides in Hawaii'
TR_P = 'Hawaii&rsquo;s one historic Christmas train is the Hawaiian Railway Society&rsquo;s Holiday Express out of Ewa Beach, and the society says 2026 is sold out. For a ride this month, the Pearlridge Express runs inside Pearlridge Center, and two trolley tours roll through the lights at Honolulu Hale.'
TRAINS = [dict(k='gone', who='Sold out for 2026', ti='The Holiday Express in Ewa Beach', lede='The ride page has the details, for next year.',
               rows=[('Sold out', '/christmas-train-rides/hawaii/hawaiian-railway-society-holiday-express-ewa-beach', 'Hawaiian Railway Society Holiday Express', 'Ewa Beach', 'A 90-minute evening ride on restored Oahu Railway track, wrapped in lights; the society lists every 2026 ride as sold out.')])]
TR_X = 'Our <a href="/blog/christmas-train-ride-hawaii">Hawaii Christmas train rides guide</a> has the Holiday Express and the islands&rsquo; other train rides.'
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
def _runs_after(e, day): return any((x[3] or x[0]) >= day for x in e['d'])
BREAK_H = 'Things to do in Hawaii with kids December 26 to 30, 2026'
BREAK_P = 'City Lights stays up at Honolulu Hale to December 30, the ice rink at the Hawaii Convention Center runs to January 3, and the Pearlridge Express keeps going to January 10.'
BREAK = [('December 26 to 30', [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in E if _runs_after(e, '2026-12-26')][:5])]
CALM_P = 'For a calmer visit, the library story times are half an hour and small, and the City Lights tree exhibit opens at 7:45 am, long before the evening crowds.'
CALM = [('Small and short', [('santa-claus-story-time-at-honolulu-public-libraries-hi', 'thirty minutes of stories with Santa at a neighborhood library.'),
                             ('santa-claus-story-time-at-waimanalo-public-library-hi', 'a small branch on the Windward side, 1:30 pm on a Tuesday.'),
                             ('kids-movie-matinee-dr-seuss-the-grinch-at-waianae-public-library-hi', 'a morning movie in the library meeting room; bring a cushion.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Hawaii',
            lede='Hawaii&rsquo;s Christmas mixes the mainland&rsquo;s traditions with island ones: Santa arrives by canoe or surfboard, the Nutcracker moves to Washington Place, and parades run on warm December nights.',
            steps=[('Honolulu Hale', 'Honolulu City Lights', 'The city lights its 50-foot tree at Honolulu Hale on the first Saturday of December, with the Public Workers&rsquo; Electric Light Parade down King Street.'),
                   ('Pearl Harbor', 'Santa on the Mighty Mo', 'The Battleship Missouri Memorial invites families aboard for Santa photos on December Saturday mornings.'),
                   ('Blaisdell', 'A Hawaii Nutcracker', 'Ballet Hawaii sets the story at Washington Place, with honu and &rsquo;i&rsquo;iwi in the cast and the snow on Mauna Kea.'),
                   ('2026', 'This year', 'The Haleiwa Christmas Parade reaches its 24th year and the Waimea Light Parade on Kauai its 26th.')],
            today=[('Honolulu City Lights', 'Daily to December 30 at Honolulu Hale.'), ('Photos with Santa on the Battleship Missouri', 'December 12 and 19, 8 to 11 am.'),
                   ('Festival of Lights Boat Parade', 'Saturday, December 19, Hawaii Kai Marina.'), ('Mo&rsquo;olelo Christmas Spectacular', 'Weekend nights to December 22, Kaimuki.'),
                   ('Waimea Light Parade', 'Saturday, December 19, Waimea, Kauai.')],
            kid='At City Lights, look for Shaka Santa and Tutu Mele among the big displays outside Honolulu Hale.')
HIST_FAQ = [('When is Honolulu City Lights in 2026?', 'Opening night was Saturday, December 5, 2026. The City Department Tree Exhibit in the Honolulu Hale courtyard is open daily from 7:45 am to 10 pm, December 6 to 30, and the outdoor displays stay up around it. The city calls it a free celebration.'),
            ('When is Santa on the Battleship Missouri?', 'Saturday, December 12 and Saturday, December 19, 2026, from 8 to 11 am. You reserve a one-hour slot, and the $15 fee covers one family or group.'),
            ('Which areas does this guide cover?', 'Honolulu and Waikiki, Hawaii Kai, Kaneohe and Waimanalo, Aiea, Ewa Beach, Kapolei, Waipahu, Waianae, Haleiwa and Kahuku on Oahu, plus Kailua-Kona on the Big Island and Lihue and Waimea on Kauai.'),
            ('Is there a Christmas train in Hawaii?', 'The Hawaiian Railway Society runs the Holiday Express in Ewa Beach, and it lists every 2026 ride as sold out. The Pearlridge Express is a small indoor holiday train at Pearlridge Center in Aiea, $6 a child. Our Hawaii train guide has the details.')]
EXTRA_SQL = []
