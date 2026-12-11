"""The Vermont state guide (Dec 10 2026, state autopilot, one pass; docs/vermont-regions.md).
Vermont on the site: 3 town pages (Burlington, Montpelier, Rutland) and no city or region guide, with 3 events still to come
around Montpelier and Barre. Woodstock's Wassail Weekend and Billings Farm's Winter Celebration, the state's best-known
Christmas events, were missing and get new event pages. One state guide takes every town page and /christmas-events/vermont;
with no other guide, its weekend page lists its own cards."""
import os, re, html as _H
from ev_vt_all import A, pick
VT = dict(st='VT', state_name='Vermont', state_hub='/vermont-events/best-christmas-activities', folder='vermont-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-vermont', 'Vermont Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
STATE = '/vermont-events/best-christmas-activities'
E = pick('vt')

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026): Vermont's searches are trains: the Vermont train guide (5,477 impressions, 300
# clicks), the Polar Express in Burlington (2,231, 79 clicks at 4.1) and the North Pole Express in Lyndonville (586, 117), so the
# description names no train (guideSkip). The town pages draw little. The guide leads with Billings Farm's Winter Celebration
# (new page); the weekend page with Woodstock's Wassail Weekend (new page), which is this weekend.
R = dict(VT, key='vermont', lat=44.0, lng=-72.7, path=STATE, name='Vermont',
         short='Vermont', say='Vermont', around='across Vermont', area='Vermont', state=True, nav=None, **{'in': 'in Vermont'},
         h1='Christmas Events in Vermont for Kids, Families and Couples (2026): Woodstock, Montpelier and Barre',
         seo_title='Vermont Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Vermont: Wassail Weekend in Woodstock, a Victorian Christmas at Billings Farm, the Green Mountain Nutcracker and more.',
         state_line=('<p class="rb-q">Looking for a Christmas train? Our <a href="/blog/christmas-train-ride-vermont">Vermont Christmas train rides guide</a> '
                     'has every ride in the state, from Burlington to Chester and Lyndonville.</p>'),
         towns=['Woodstock', 'Montpelier', 'Barre', 'Berlin'],
         picks=['winter-celebration-on-the-farm-billings-farm-woodstock-vt', 'woodstock-wassail-weekend-vt', 'green-mountain-nutcracker-presented-by-moving-light-dance-co-barre-vt',
                'cozy-up-at-khl-montpelier-vt', 'holiday-sing-along-berlin-vt'],
         nb=[('/blog/christmas-train-ride-vermont', 'Vermont Christmas trains')],
         faq_events=['winter-celebration-on-the-farm-billings-farm-woodstock-vt', 'woodstock-wassail-weekend-vt', 'green-mountain-nutcracker-presented-by-moving-light-dance-co-barre-vt',
                     'cozy-up-at-khl-montpelier-vt', 'holiday-sing-along-berlin-vt'])

LEDE = ('Vermont keeps Christmas small and old-fashioned: a horse parade and a bonfire on the green in Woodstock, a Victorian farmhouse at Billings Farm, a homegrown Nutcracker in the Barre Opera House and sled dogs on a library lawn in Montpelier. '
        'Wassail Weekend fills Woodstock from December 11 to 13, Billings Farm opens its Winter Celebration every day from December 19 to January 3, and Moving Light Dance Company dances its 20th Green Mountain Nutcracker on December 19 and 20. '
        'Most of Vermont&rsquo;s searched-for Christmas outings are its Santa trains, which have their own pages. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A Saturday morning at <a href="/christmas-events/cozy-up-at-khl-montpelier-vt">Cozy Up at KHL</a> in Montpelier: sled dogs on the lawn, then cocoa by the fire.'),
       ('With the grandparents and cousins', 'A day at <a href="/christmas-events/winter-celebration-on-the-farm-billings-farm-woodstock-vt">Billings Farm</a>, with candle dipping and a sleigh around the pasture.'),
       ('Just the two of us', 'The luminaries and bonfire on the green at <a href="/christmas-events/woodstock-wassail-weekend-vt">Wassail Weekend</a>, with a cup of warm wassail punch.')]
HOW_H = 'How we&rsquo;d plan a Vermont Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Montpelier, Berlin and Barre are ten minutes apart in central Vermont; Woodstock is about an hour south, so we would give it its own day.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Watch the weather.</strong> Vermont roads can close quickly in a December storm, and the sleigh rides at Billings Farm run only on select days.']
BIG_P = 'Five to build a Vermont December around, from Wassail Weekend in Woodstock to the Nutcracker in Barre. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Woodstock, Montpelier, Berlin and Barre'
DAYS_H = 'Our perfect Christmas day in Vermont, three ways'
DAYS_P = 'A Montpelier Saturday with our kids, a Woodstock day with the whole family, and a Wassail evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Sled dogs in the morning, the Nutcracker at night', lede='Saturday, December 19, Montpelier and Barre.',
      stops=[('10:30 am', 'cozy-up-at-khl-montpelier-vt', 'Cozy Up at KHL', 'Sled dogs on the library lawn until 11:30, then cocoa and a craft inside.'),
             ('7 pm', 'green-mountain-nutcracker-presented-by-moving-light-dance-co-barre-vt', 'Green Mountain Nutcracker', 'The Barre Opera House, ten minutes away.')],
      x=f'Sunday instead? The <a href="#{cid("holiday-sing-along-berlin-vt")}" data-card="">Holiday Sing-Along</a> at the Capital City Grange in Berlin is free on December 20.'),
 dict(k='family', who='With the whole family', ti='A Victorian farm Christmas', lede='Sunday, December 20, Woodstock.',
      stops=[('10 am', 'winter-celebration-on-the-farm-billings-farm-woodstock-vt', 'Winter Celebration on the Farm', 'The farmhouse, candle dipping and butter making; sleigh rides on select days.')],
      x=f'Back in Barre that afternoon? The <a href="#{cid("green-mountain-nutcracker-presented-by-moving-light-dance-co-barre-vt")}" data-card="">Nutcracker</a> matinee is at 2 pm.'),
 dict(k='couple', who='Just the two of us', ti='A horse parade, a bonfire and luminaries', lede='Saturday, December 12, Woodstock. We&rsquo;d book the sitter early.',
      stops=[('2 pm', 'woodstock-wassail-weekend-vt', 'Wassail Weekend horse parade', 'Then the Yule log bonfire at 3 and the luminaries on the Green at 4.')],
      x=f'A later weekend? <a href="#{cid("winter-celebration-on-the-farm-billings-farm-woodstock-vt")}" data-card="">Billings Farm</a> opens its Winter Celebration on December 19.'),
]
TR_H = 'Christmas train rides in Vermont'
TR_P = 'Vermont&rsquo;s Christmas trains run from Burlington, Chester, Bellows Falls, White River Junction and Lyndonville. Each ride page on our train guide has the dates and seats.'
TRAINS = [dict(k='near', who='Christmas trains', ti='Santa trains in Vermont', lede='Each ride page has the dates, prices and seats.',
               rows=[('Dates on its page', '/christmas-train-rides/vermont/polar-express-train-ride-burlington', 'The Polar Express Train Ride', 'Burlington', 'The story&rsquo;s train from Burlington.'),
                     ('Dates on its page', '/christmas-train-rides/vermont/okemo-valley-holiday-express-chester', 'Okemo Valley Holiday Express', 'Chester', 'A holiday train from Chester.'),
                     ('Dates on its page', '/christmas-train-rides/vermont/bellows-falls-santa-train', 'Santa Train', 'Bellows Falls', 'A Santa ride from Bellows Falls.'),
                     ('Dates on its page', '/christmas-train-rides/vermont/north-pole-express-lyndonville', 'North Pole Express', 'Lyndonville', 'A Christmas train in the Northeast Kingdom.')])]
TR_X = 'Our <a href="/blog/christmas-train-ride-vermont">Vermont Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_LINKS = [('/blog/christmas-train-ride-vermont', 'Vermont Christmas train rides'),
               ('/christmas-train-rides/vermont/polar-express-train-ride-burlington', 'The Polar Express, Burlington')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
BREAK_H = 'Things to do in Vermont with kids December 26 to 30, 2026'
BREAK_P = 'After Christmas, Billings Farm&rsquo;s Winter Celebration is open every day to January 3, and the Santa trains on our Vermont train guide have their own holiday dates.'
BREAK = [('December 26 to 30', [('winter-celebration-on-the-farm-billings-farm-woodstock-vt', 'daily, 10 am to 4 pm, to January 3.')])]
CALM_P = 'The Montpelier library morning lets families drop in and leave when they like, and the Grange sing-along is an easy afternoon.'
CALM = [('Small and short', [('cozy-up-at-khl-montpelier-vt', 'drop in any time from 10:30 to noon on December 19.'),
                             ('holiday-sing-along-berlin-vt', 'carols with the words on a screen, December 20.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Vermont',
            lede='Vermont&rsquo;s best-known Christmas tradition is a small town&rsquo;s: Woodstock has held Wassail Weekend for 42 years, and Billings Farm just outside the village keeps a Victorian farm Christmas alive.',
            steps=[('42 years', 'Wassail Weekend', 'Woodstock celebrates with a horse parade, a Yule log bonfire and luminaries on the Village Green.'),
                   ('Billings Farm', 'Wassailing the orchard', 'The farm keeps the old custom of singing to the apple trees and hanging cider-soaked bread in their branches.'),
                   ('Barre', 'Green Mountain Nutcracker', 'Moving Light Dance Company&rsquo;s Nutcracker reaches its 20th year with an all-ages cast of 62.'),
                   ('2026', 'This year', 'Billings Farm&rsquo;s Winter Celebration runs daily from December 19 to January 3.')],
            today=[('Woodstock Wassail Weekend', 'Woodstock, December 11 to 13.'), ('Winter Celebration on the Farm', 'Billings Farm, December 19 to January 3, 2027.'),
                   ('Green Mountain Nutcracker', 'Barre Opera House, December 19 and 20.'), ('Cozy Up at KHL', 'Montpelier, December 19.'),
                   ('Holiday Sing-Along', 'Berlin, December 20.')],
            kid='At Billings Farm, wassailing means singing to the apple trees so they give lots of apples next year.')
HIST_FAQ = [('When is Wassail Weekend in Woodstock?', 'December 11 to 13, 2026. The horse parade is Saturday, December 12 at 2 pm, followed by the Memory Tree lighting and Yule log bonfire at 3 pm and the luminaries on the Green at 4 pm.'),
            ('When is the Winter Celebration at Billings Farm?', 'Daily from December 19, 2026 to January 3, 2027, 10 am to 4 pm, closed December 24 and 25, at 69 Old River Road in Woodstock. It is included with admission.'),
            ('Which towns does this guide cover?', 'Woodstock, Montpelier, Berlin and Barre. Burlington and Rutland have no upcoming events on the site right now; their Christmas trains are on our train guide.'),
            ('Is there a Christmas train in Vermont?', 'Yes. The Polar Express runs from Burlington, with Santa trains in Chester, Bellows Falls, White River Junction and Lyndonville. Our Vermont train guide has every ride.')]
EXTRA_SQL = []
