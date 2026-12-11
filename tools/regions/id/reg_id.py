"""The Idaho state guide (Dec 10 2026, state autopilot, one pass; docs/idaho-regions.md).
Idaho on the site: no city guide yet, 8 town pages (Boise, Nampa, Meridian, Caldwell, Kuna, Coeur d'Alene, Pocatello, Idaho
Falls) with 52 live event pages, 34 of them still to come and confirmed on their hosts' pages. One state guide takes every
town page and /christmas-events/idaho, as the brief for small states says; the Boise and Treasure Valley towns hold 20 of the
34 cards, so a Boise guide is the option for a later pass (docs/idaho-regions.md).
Pass 2 (Dec 10 2026): Boise and the Treasure Valley has its own guide (reg_tv.py); this page keeps North Idaho and the east
and reuses the valley guide's biggest events (ev_id_all.REUSE)."""
import os, re, html as _H
from ev_id_all import A, pick
ID = dict(st='ID', state_name='Idaho', state_hub='/idaho-events/best-christmas-activities', folder='idaho-events',
          tz='America/Boise', off='-07:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-idaho', 'Idaho Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/idaho-events/{}/best-christmas-activities'
STATE = '/idaho-events/best-christmas-activities'
TV = G.format('boise')   # Idaho pass 2: the Boise and the Treasure Valley region guide
# Coeur d'Alene and Post Falls keep Pacific time; the rest of the state is on Mountain time
for _e in A:
    if _e['town'] in ("Coeur d'Alene", 'Coeur d&rsquo;Alene', 'Post Falls', 'Hayden'): _e['tz'] = 'America/Los_Angeles'; _e['off'] = '-08:00'
E = pick('id')

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026): the Idaho train guide has 3,037 impressions and 251 clicks and keeps the train
# searches; /christmas-events/idaho has 160 (7 clicks). Pass 2 gives Boise and the Treasure Valley its own guide (the Boise town
# page: 1,360 impressions, 45 clicks), which leads with Winter Garden aGlow and its weekend page with Holidays on the Grove; this
# page keeps those as cards but no longer leads with them (guideSkip). Its own towns: Idaho Falls (1,222, 40 clicks), Coeur
# d'Alene (441, 20), Pocatello (399, 20). The guide leads with the Coeur d'Alene Resort's North Pole cruise (its page 431
# impressions at 10.5, no page of ours wins it), the weekend page with White Christmas at the Palace Theatre in Chubbuck. Santa at
# The Village at Meridian (527, 8 clicks at 7.1) and the Village rink (291, 5 at 7.7) stay with their pages; the Pocatello and
# Coeur d'Alene parades and every Festival of Trees are past for 2026.
NAV = dict(G=G, state='Idaho',
           regions=[('boise', 'Boise and the Treasure Valley', 'Boise, Meridian, Nampa, Caldwell and Kuna', [])],
           here=['Coeur d&rsquo;Alene', 'Post Falls', 'Pocatello', 'Chubbuck', 'Lava Hot Springs', 'Idaho Falls'],
           here_name='Coeur d&rsquo;Alene, Pocatello, Idaho Falls and the rest of Idaho',
           weekend='/idaho-events/best-christmas-activities/this-weekend',
           intro='Rally covers Idaho on two pages: a guide for Boise and the Treasure Valley, and this one for North Idaho, the east and the biggest events statewide. Pick your part of the state below.',
           foot='')
R = dict(ID, key='idaho', lat=44.2, lng=-114.6, path=STATE, name='Idaho',
         short='Idaho', say='Idaho', around='across Idaho', area='Idaho', state=True, nav=NAV, **{'in': 'in Idaho'},
         h1='Christmas Events in Idaho for Kids, Families and Couples (2026): Coeur d&rsquo;Alene, Pocatello, Idaho Falls and Boise',
         seo_title='Idaho Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Idaho: the North Pole cruise in Coeur d&rsquo;Alene, Lava Lights in Lava Hot Springs, Zoo Idaho in Pocatello and our Boise guide.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in Boise, Meridian, Nampa, Caldwell and Kuna is in our '
                     '<a href="' + TV + '">Boise and the Treasure Valley guide</a>.</p>'),
         towns=['Coeur d&rsquo;Alene', 'Post Falls', 'Pocatello', 'Chubbuck', 'Lava Hot Springs', 'Idaho Falls', 'Boise', 'Caldwell'],
         picks=['journey-to-the-north-pole-holiday-light-show-cruise-coeur-dalene-id', 'lava-lights-winter-nights-lava-hot-springs-id', 'santas-wild-workshop-at-the-idaho-falls-zoo-id',
                'white-christmas-at-the-palace-theatre-chubbuck-id', 'a-night-in-bethlehem-coeur-dalene-id', 'stockings-for-wildlife-at-zoo-idaho-pocatello-id',
                'toys-for-tots-and-swim-with-santa-lava-hot-springs-id', 'breakfast-with-santa-at-the-palace-theatre-chubbuck-id', 'breakfast-with-santa-coeur-dalene-id',
                'winter-garden-aglow-boise-id', 'holidays-on-the-grove-boise-id', 'ballet-idaho-the-nutcracker-boise-id'],
         nb=[(TV, 'Boise and the Treasure Valley'), ('/washington-events/best-christmas-activities', 'Washington'), ('/oregon-events/best-christmas-activities', 'Oregon'),
             ('/utah-events/salt-lake-city/best-christmas-activities', 'Salt Lake City')],
         faq_events=['journey-to-the-north-pole-holiday-light-show-cruise-coeur-dalene-id', 'lava-lights-winter-nights-lava-hot-springs-id', 'santas-wild-workshop-at-the-idaho-falls-zoo-id',
                     'white-christmas-at-the-palace-theatre-chubbuck-id', 'a-night-in-bethlehem-coeur-dalene-id', 'winter-garden-aglow-boise-id'])

LEDE = ('Outside Boise, an Idaho December is two long drives with a lot of Christmas at the end of each. '
        'Up north, the Coeur d&rsquo;Alene Resort&rsquo;s cruise boats sail past its lakeside lights to Santa at the North Pole every evening, and a church on Hanley Avenue stages A Night in Bethlehem, a free walk through three live nativity scenes, on December 19. '
        'In the east, Lava Hot Springs fills December 12 with Swim with Santa and a children&rsquo;s light parade, the Idaho Falls Zoo holds Santa&rsquo;s Wild Workshop the same day, and the Palace Theatre in Chubbuck plays White Christmas as dinner theater to December 23. '
        'The Treasure Valley has a guide of its own now; its biggest nights are here too. Every listing was checked on the organizer&rsquo;s own site.')
WHO = [('With our kids', 'A lake cruise to Santa on the <a href="/christmas-events/journey-to-the-north-pole-holiday-light-show-cruise-coeur-dalene-id">Journey to the North Pole</a> in Coeur d&rsquo;Alene.'),
       ('With the grandparents and cousins', 'Dinner and <a href="/christmas-events/white-christmas-at-the-palace-theatre-chubbuck-id">White Christmas at the Palace Theatre</a> in Chubbuck, booked by phone well ahead.'),
       ('Just the two of us', 'An evening walk through <a href="/christmas-events/winter-garden-aglow-boise-id">Winter Garden aGlow</a> on a trip to Boise.')]
HOW_H = 'How we&rsquo;d plan an Idaho Christmas with this guide'
HOW = ['<strong>Start with the region finder.</strong> Boise and the Treasure Valley have their own guide; this page holds North Idaho, the Pocatello side and Idaho Falls, each a trip of its own from the capital.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Watch the clock up north.</strong> Coeur d&rsquo;Alene and Post Falls keep Pacific time, an hour behind Boise and Pocatello; the times on their cards are local.']
BIG_P = 'Twelve to plan an Idaho December around, from the lake at Coeur d&rsquo;Alene to the hot springs and the Idaho Falls Zoo. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Coeur d&rsquo;Alene, Post Falls, Pocatello, Chubbuck, Lava Hot Springs and Idaho Falls, plus the biggest events of our Boise and Treasure Valley guide'
DAYS_H = 'Our perfect Christmas day in Idaho, three ways'
DAYS_P = 'A North Idaho Saturday with our kids, a Lava Hot Springs day with the whole family, and a Coeur d&rsquo;Alene evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A Legion party, then Bethlehem', lede='Saturday, December 19, Post Falls and Coeur d&rsquo;Alene.',
      stops=[('1 pm', 'childrens-christmas-party-at-the-american-legion-post-falls-id', 'Children&rsquo;s Christmas Party', 'At American Legion Post 143, 1 to 3 pm, free for kids 12 and under, no reservations.'),
             ('4 pm', 'a-night-in-bethlehem-coeur-dalene-id', 'A Night in Bethlehem', 'Three indoor live nativity scenes; free tickets on Eventbrite for the 4 or 5:30 pm walk.')],
      x=f'In Boise that weekend? Our <a href="{TV}">Boise and the Treasure Valley guide</a> has Reindeer Games in Caldwell and the last Holidays on the Grove.'),
 dict(k='family', who='With the whole family', ti='A swim with Santa and a light parade', lede='Saturday, December 12, Lava Hot Springs.',
      stops=[('Noon', 'toys-for-tots-and-swim-with-santa-lava-hot-springs-id', 'Swim with Santa', 'Free with a new unwrapped toy for Toys for Tots, noon to 3 pm at the indoor pool.'),
             ('5 pm', 'lava-lights-winter-nights-lava-hot-springs-id', 'Lava Lights children&rsquo;s light parade', 'Santa&rsquo;s Workshop with Mrs. Claus runs 3 to 5 pm at the Community Center, then the parade starts at 5.')],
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
BREAK_P = 'After Christmas, the Coeur d&rsquo;Alene cruises sail to January 3, Deleta Skating in Pocatello holds a New Year&rsquo;s party on December 30, and in Boise Winter Garden aGlow stays open to December 30.'
BREAK = [('December 26 to 30', [('journey-to-the-north-pole-holiday-light-show-cruise-coeur-dalene-id', 'cruises through January 3.'),
                                 ('new-years-party-at-deleta-skating-pocatello-id', 'Wednesday, December 30.'),
                                 ('winter-garden-aglow-boise-id', 'most evenings to December 30.'),
                                 ('holiday-skating-on-the-indian-creek-plaza-ice-ribbon-caldwell-id', 'open daily into February.')])]
CALM_P = 'The Coeur d&rsquo;Alene library sing-along and the Zoo Idaho stocking day are short and easy, and the Post Falls Legion party is two hours with no reservations.'
CALM = [('Small and short', [('mudgy-millie-and-santa-sing-along-coeur-dalene-id', 'an hour of songs at the library.'),
                             ('stockings-for-wildlife-at-zoo-idaho-pocatello-id', 'watch the animals open their stockings.'),
                             ('childrens-christmas-party-at-the-american-legion-post-falls-id', 'two hours, free for kids 12 and under.')])]
NEAR = []
HIST = dict(h='The story of Christmas in Idaho',
            lede='Idaho&rsquo;s Christmas follows its towns&rsquo; gathering places: the Coeur d&rsquo;Alene lakefront, the hot springs pools of Lava Hot Springs, the zoos in Pocatello and Idaho Falls, and Boise&rsquo;s Grove Plaza.',
            steps=[('Coeur d&rsquo;Alene', 'Journey to the North Pole', 'The Coeur d&rsquo;Alene Resort&rsquo;s cruise boats sail past its lights to Santa at the North Pole.'),
                   ('Lava Hot Springs', 'Lava Lights', 'The town holds Swim with Santa for a new toy and a children&rsquo;s light parade at 5 pm on December 12.'),
                   ('Pocatello', 'Zoo Idaho', 'The city zoo fills stockings with treats for its animals and lets visitors watch them open their gifts.'),
                   ('Boise', 'Winter Garden aGlow', 'The Idaho Botanical Garden lights its grounds for timed evening visits from late November to December 30; the Boise guide has the rest of the valley.')],
            today=[('Journey to the North Pole', 'Coeur d&rsquo;Alene, nightly cruises through January 3.'), ('White Christmas', 'Palace Theatre, Chubbuck, to December 23.'),
                   ('Lava Lights', 'Lava Hot Springs, Saturday, December 12.'), ('A Night in Bethlehem', 'Coeur d&rsquo;Alene, Saturday, December 19.'),
                   ('Winter Garden aGlow', 'Boise, most evenings to December 30.')],
            kid='On the Coeur d&rsquo;Alene North Pole cruise, the resort says Santa greets each child by name, so listen for yours.')
HIST_FAQ = [('When does the Coeur d&rsquo;Alene North Pole cruise run?', 'Daily from November 28, 2026 through January 3, 2027, from the Resort Plaza Shops dock; the 40-minute cruises leave at 4:30, 5:30, 6:30 and 7:30 pm. Adults are $30.50, youth 6 to 12 $15, and kids 5 and under ride free.'),
            ('What is on at Lava Lights in Lava Hot Springs?', 'Saturday, December 12, 2026: Swim with Santa from noon to 3 pm, free with a new unwrapped toy for Toys for Tots, then Santa&rsquo;s Workshop with Mrs. Claus from 3 to 5 pm ($10 a child or $30 for a family of four), the children&rsquo;s light parade at 5 pm and a downtown holiday stroll until 7.'),
            ('Which areas does this guide cover?', 'Coeur d&rsquo;Alene and Post Falls in North Idaho, and Pocatello, Chubbuck, Lava Hot Springs and Idaho Falls in the east, plus the biggest events of the Treasure Valley. Boise, Meridian, Nampa, Caldwell and Kuna have their own guide.'),
            ('Is there a Christmas train in Idaho?', 'Idaho has few. Families in North Idaho can ride the Inland Northwest Rail Museum&rsquo;s Santa Train in Reardan, Washington, on two December Saturdays. Our Idaho train guide has every ride in and near the state.')]
EXTRA_SQL = []
