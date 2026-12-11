"""The Idaho state guide (Dec 10 2026, state autopilot, one pass; docs/idaho-regions.md).
Idaho on the site: no city guide yet, 8 town pages (Boise, Nampa, Meridian, Caldwell, Kuna, Coeur d'Alene, Pocatello, Idaho
Falls) with 52 live event pages, 34 of them still to come and confirmed on their hosts' pages. One state guide takes every
town page and /christmas-events/idaho, as the brief for small states says; the Boise and Treasure Valley towns hold 20 of the
34 cards, so a Boise guide is the option for a later pass (docs/idaho-regions.md)."""
import os, re, html as _H
from ev_id_all import A, pick
ID = dict(st='ID', state_name='Idaho', state_hub='/idaho-events/best-christmas-activities', folder='idaho-events',
          tz='America/Boise', off='-07:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-idaho', 'Idaho Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/idaho-events/{}/best-christmas-activities'
STATE = '/idaho-events/best-christmas-activities'
# Coeur d'Alene and Post Falls keep Pacific time; the rest of the state is on Mountain time
for _e in A:
    if _e['town'] in ("Coeur d'Alene", 'Coeur d&rsquo;Alene', 'Post Falls', 'Hayden'): _e['tz'] = 'America/Los_Angeles'; _e['off'] = '-08:00'
E = pick('id')

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026): the Idaho train guide has 3,114 impressions and 257 clicks; the town pages this
# guide takes in: Boise (1,418 impressions, 47 clicks), Idaho Falls (1,254, 40), Coeur d'Alene (479, 23), Pocatello (425, 21),
# Nampa (162), Meridian (43); /christmas-events/idaho (172, 7). Boise's Festival of Trees (4,338 impressions on its page) and
# the Pocatello parades are past for 2026. Pages that win their names stay out of the description (guideSkip): Santa at The
# Village at Meridian (527 impressions, 8 clicks at 7.1; "santa at the village meridian" 113) and the Village rink (291, 5 at
# 7.7). The guide leads with Winter Garden aGlow at the Idaho Botanical Garden in Boise (its page: 279 impressions, 5 clicks at
# 8.7; "winter garden aglow" and variants about 110); the weekend page with the Coeur d'Alene Resort's North Pole cruise (431
# impressions at 10.5).
NAV = dict(G=G, state='Idaho', regions=[],
           here=['Boise', 'Meridian', 'Nampa', 'Caldwell', 'Kuna', 'Coeur d&rsquo;Alene', 'Post Falls', 'Pocatello', 'Chubbuck', 'Lava Hot Springs', 'Idaho Falls'],
           here_name='Boise, the Treasure Valley, Coeur d&rsquo;Alene, Pocatello and Idaho Falls',
           weekend='/idaho-events/best-christmas-activities/this-weekend',
           intro='Rally covers Idaho on this one page, from the Treasure Valley to North Idaho and the east. Pick your part of the state below.',
           foot='')
R = dict(ID, key='idaho', lat=44.2, lng=-114.6, path=STATE, name='Idaho',
         short='Idaho', say='Idaho', around='across Idaho', area='Idaho', state=True, nav=NAV, **{'in': 'in Idaho'},
         h1='Christmas Events in Idaho for Kids, Families and Couples (2026): Boise, Coeur d&rsquo;Alene, Pocatello and Idaho Falls',
         seo_title='Idaho Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Idaho: Winter Garden aGlow in Boise, the North Pole cruise in Coeur d&rsquo;Alene, Lava Lights in Lava Hot Springs and more.',
         state_line='',
         towns=['Boise', 'Meridian', 'Nampa', 'Caldwell', 'Kuna', 'Coeur d&rsquo;Alene', 'Post Falls', 'Pocatello', 'Chubbuck', 'Lava Hot Springs', 'Idaho Falls'],
         picks=['winter-garden-aglow-boise-id', 'journey-to-the-north-pole-holiday-light-show-cruise-coeur-dalene-id', 'holidays-on-the-grove-boise-id',
                'holiday-skating-on-the-indian-creek-plaza-ice-ribbon-caldwell-id', 'ballet-idaho-the-nutcracker-boise-id', 'lava-lights-winter-nights-lava-hot-springs-id',
                'santas-wild-workshop-at-the-idaho-falls-zoo-id', 'childrens-winterland-festival-meridian-id', 'mannheim-steamroller-christmas-nampa-id',
                'white-christmas-at-the-palace-theatre-chubbuck-id', 'stockings-for-wildlife-at-zoo-idaho-pocatello-id', 'kuna-new-year-gem-drop-id'],
         nb=[('/washington-events/best-christmas-activities', 'Washington'), ('/oregon-events/best-christmas-activities', 'Oregon'),
             ('/utah-events/salt-lake-city/best-christmas-activities', 'Salt Lake City')],   # Idaho has no other guide yet: the neighbors' guides
         faq_events=['winter-garden-aglow-boise-id', 'journey-to-the-north-pole-holiday-light-show-cruise-coeur-dalene-id', 'holidays-on-the-grove-boise-id',
                     'holiday-skating-on-the-indian-creek-plaza-ice-ribbon-caldwell-id', 'lava-lights-winter-nights-lava-hot-springs-id', 'santas-wild-workshop-at-the-idaho-falls-zoo-id'])

LEDE = ('Idaho does Christmas in three corners: the Treasure Valley around Boise, the lake at Coeur d&rsquo;Alene and the east side from Pocatello to Idaho Falls. '
        'Winter Garden aGlow lights the Idaho Botanical Garden on most December evenings, Boise&rsquo;s Grove Plaza holds Holidays on the Grove on Friday and Saturday nights to December 19, and Caldwell&rsquo;s Indian Creek Plaza ice ribbon is open daily into February. '
        'Up north, the Coeur d&rsquo;Alene Resort&rsquo;s cruises sail to Santa at the North Pole every evening, and in the east Lava Hot Springs holds Lava Lights on December 12. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A lake cruise to Santa on the <a href="/christmas-events/journey-to-the-north-pole-holiday-light-show-cruise-coeur-dalene-id">Journey to the North Pole</a> in Coeur d&rsquo;Alene.'),
       ('With the grandparents and cousins', 'A skate on the <a href="/christmas-events/holiday-skating-on-the-indian-creek-plaza-ice-ribbon-caldwell-id">Indian Creek Plaza ice ribbon</a> in Caldwell, helmets free.'),
       ('Just the two of us', 'An evening walk through <a href="/christmas-events/winter-garden-aglow-boise-id">Winter Garden aGlow</a> at the Idaho Botanical Garden.')]
HOW_H = 'How we&rsquo;d plan an Idaho Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Coeur d&rsquo;Alene is about seven hours north of Boise and Pocatello about four hours east, so each corner of Idaho is its own trip.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Watch the clock up north.</strong> Coeur d&rsquo;Alene and Post Falls keep Pacific time, an hour behind Boise and Pocatello; the times on their cards are local.']
BIG_P = 'Twelve to build an Idaho December around, from the botanical garden in Boise to the zoo in Idaho Falls. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Boise, Meridian, Nampa, Caldwell, Kuna, Coeur d&rsquo;Alene, Post Falls, Pocatello, Chubbuck, Lava Hot Springs and Idaho Falls'
DAYS_H = 'Our perfect Christmas day in Idaho, three ways'
DAYS_P = 'A Treasure Valley Saturday with our kids, a Lava Hot Springs day with the whole family, and a Coeur d&rsquo;Alene evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A winterland morning, the Grove at night', lede='Saturday, December 12, Meridian and Boise.',
      stops=[('10 am', 'childrens-winterland-festival-meridian-id', 'Children&rsquo;s Winterland Festival', 'Meridian Homecourt, 10 am to 2 pm, free; come early for the shortest Santa line.'),
             ('5 pm', 'holidays-on-the-grove-boise-id', 'Holidays on the Grove', 'The Grove Plaza in downtown Boise; Santa is there Saturday evenings from 5 to 7 pm.')],
      x=f'In Nampa that day? The library&rsquo;s <a href="#{cid("12th-annual-christmas-at-the-library-nampa-id")}" data-card="">Christmas at the Library</a> runs 10:45 am to 4 pm.'),
 dict(k='family', who='With the whole family', ti='A swim with Santa and a lantern parade', lede='Saturday, December 12, Lava Hot Springs.',
      stops=[('Noon', 'toys-for-tots-and-swim-with-santa-lava-hot-springs-id', 'Swim with Santa', 'Free with a new unwrapped toy for Toys for Tots, noon to 3 pm at the indoor pool.'),
             ('5 pm', 'lava-lights-winter-nights-lava-hot-springs-id', 'Lava Lights children&rsquo;s light parade', 'Make a lantern at Santa&rsquo;s Workshop from 3 pm, then carry it in the parade.')],
      x=f'Closer to Idaho Falls? <a href="#{cid("santas-wild-workshop-at-the-idaho-falls-zoo-id")}" data-card="">Santa&rsquo;s Wild Workshop</a> at the zoo runs 11 am to 2 pm that day, $10 a child.'),
 dict(k='couple', who='Just the two of us', ti='A lake cruise to the North Pole', lede='Any December evening, Coeur d&rsquo;Alene. We&rsquo;d book the sitter early.',
      stops=[('6:30 pm', 'journey-to-the-north-pole-holiday-light-show-cruise-coeur-dalene-id', 'Journey to the North Pole cruise', 'A 40-minute cruise past the resort&rsquo;s lights; adults $30.50, boarding 30 minutes before departure.')],
      x=f'In Boise instead? <a href="#{cid("winter-garden-aglow-boise-id")}" data-card="">Winter Garden aGlow</a> sells timed tickets, $20 for adults, and you can stay until close.'),
]
TR_H = 'Christmas train rides near Idaho'
TR_P = 'Idaho&rsquo;s Santa trains are few. North Idaho families have the Inland Northwest Rail Museum&rsquo;s Santa Train in Reardan, Washington, just over the line; our train guide has every ride.'
TRAINS = [dict(k='near', who='Christmas trains', ti='Santa trains near Idaho', lede='The ride page has the dates, prices and seats.',
               rows=[('Dates on its page', '/christmas-train-rides/idaho/santa-train-rides-just-over-the-line', 'Santa Train Rides', 'Reardan',
                      'The Inland Northwest Rail Museum&rsquo;s Santa rides on two December Saturdays, about 25 miles west of Spokane.')])]
TR_X = 'Our <a href="/blog/christmas-train-ride-idaho">Idaho Christmas train rides guide</a> lists every ride in and near the state, with dates and prices.'
TRAIN_LINKS = [('/blog/christmas-train-ride-idaho', 'Idaho Christmas train rides'),
               ('/christmas-train-rides/idaho/santa-train-rides-just-over-the-line', 'Santa Train Rides, just over the line')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
BREAK_H = 'Things to do in Idaho with kids December 26 to 30, 2026'
BREAK_P = 'After Christmas, the Caldwell ice ribbon and the Village rink in Meridian stay open into the new year, the Coeur d&rsquo;Alene cruises sail to January 3, and Deleta Skating in Pocatello holds a New Year&rsquo;s party on December 30.'
BREAK = [('December 26 to 30', [('holiday-skating-on-the-indian-creek-plaza-ice-ribbon-caldwell-id', 'open daily into February.'),
                                 ('journey-to-the-north-pole-holiday-light-show-cruise-coeur-dalene-id', 'cruises through January 3.'),
                                 ('winter-skate-at-the-village-rink-meridian-id', 'open into January.'),
                                 ('new-years-party-at-deleta-skating-pocatello-id', 'Wednesday, December 30.')])]
CALM_P = 'The library hours in Nampa and Coeur d&rsquo;Alene are short and small, and the Boise watershed story time is an hour on a Monday morning.'
CALM = [('Small and short', [('mudgy-millie-and-santa-sing-along-coeur-dalene-id', 'an hour of songs at the library.'),
                             ('literature-in-the-garden-nature-ornaments-nampa-id', 'an hour of ornament making at the library.'),
                             ('story-time-winter-boise-id', 'a winter story time; register first.')])]
NEAR = []
HIST = dict(h='The story of Christmas in Idaho',
            lede='Idaho&rsquo;s Christmas follows its towns&rsquo; gathering places: Boise&rsquo;s Grove Plaza, Caldwell&rsquo;s Indian Creek Plaza, the Coeur d&rsquo;Alene lakefront and the hot springs pools of Lava Hot Springs.',
            steps=[('Boise', 'Winter Garden aGlow', 'The Idaho Botanical Garden lights its grounds for timed evening visits from late November to December 30.'),
                   ('Coeur d&rsquo;Alene', 'Journey to the North Pole', 'The Coeur d&rsquo;Alene Resort&rsquo;s cruise boats sail past its lights to Santa at the North Pole.'),
                   ('Caldwell', 'The ice ribbon', 'Indian Creek Plaza&rsquo;s skating ribbon opens in November and runs into February.'),
                   ('2026', 'This year', 'Lava Hot Springs holds Lava Lights on December 12, with Swim with Santa for a new toy and a children&rsquo;s light parade at 5 pm.')],
            today=[('Winter Garden aGlow', 'Boise, most evenings to December 30.'), ('Journey to the North Pole', 'Coeur d&rsquo;Alene, nightly cruises through January 3.'),
                   ('Holidays on the Grove', 'Boise, Fridays and Saturdays to December 19.'), ('Indian Creek Plaza ice ribbon', 'Caldwell, daily into February.'),
                   ('Lava Lights', 'Lava Hot Springs, Saturday, December 12.')],
            kid='On the Coeur d&rsquo;Alene North Pole cruise, the resort says Santa greets each child by name, so listen for yours.')
HIST_FAQ = [('When is Winter Garden aGlow in Boise?', 'Most evenings from November 27 to December 30, 2026 at the Idaho Botanical Garden, usually 5 to 8 pm or 6 to 9 pm, with some nights closed, including Christmas Day. Timed tickets are $20 for adults and $16 for youth, less on Wednesday and Sunday discount days.'),
            ('When does the Coeur d&rsquo;Alene North Pole cruise run?', 'Daily from November 28, 2026 through January 3, 2027, from the Resort Plaza Shops dock; the 40-minute cruises leave in the early evening. Adults are $30.50, youth 6 to 12 $15, and kids 5 and under ride free.'),
            ('Which areas does this guide cover?', 'Boise, Meridian, Nampa, Caldwell and Kuna in the Treasure Valley, Coeur d&rsquo;Alene and Post Falls in North Idaho, and Pocatello, Chubbuck, Lava Hot Springs and Idaho Falls in the east.'),
            ('Is there a Christmas train in Idaho?', 'Idaho has few. Families in North Idaho can ride the Inland Northwest Rail Museum&rsquo;s Santa Train in Reardan, Washington, on two December Saturdays. Our Idaho train guide has every ride in and near the state.')]
EXTRA_SQL = []
