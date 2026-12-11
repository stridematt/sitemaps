"""The Rhode Island state guide (Dec 10 2026, state autopilot, one pass; docs/rhode-island-regions.md).
Rhode Island on the site: 6 town pages and no city or region guide. 22 live event pages on them (plus Connecticut pages
filed under Westerly, which the Connecticut PR takes), 10 still to come and on their hosts' pages, plus two flagship events
the site was missing (the Newport Mansions and Christmas at Blithewold, new event pages). One state guide takes every town
page and /christmas-events/rhode-island; with no other guide, its weekend page lists the state guide's own cards."""
import os, re, html as _H
from ev_ri_all import A, pick
RI = dict(st='RI', state_name='Rhode Island', state_hub='/rhode-island-events/best-christmas-activities', folder='rhode-island-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-rhode-island', 'Rhode Island Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
STATE = '/rhode-island-events/best-christmas-activities'
E = pick('ri')

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026). Town pages this guide takes in: Providence (803 impressions, 43 clicks), Warwick
# (428, 21). Statewide searches are trains: the Rhode Island train guide (15,769 impressions, 346 clicks) and the Woonsocket
# Polar Express ride page (5,133, 205), so this guide names no train in its description. Event pages that win their names
# stay out of it (guideSkip): the Apponaug Winter Festival (562, 21 at 5.1), Photos with Santa at Garden City (468, 15 at 6.4)
# and the Rhode Island Christmas Festival (611, 18 at 8.2), all three already past. The guide leads with Holidays at the
# Newport Mansions (new page; no page of ours ranks for it); the weekend page with the Holiday Lights Spectacular at Roger
# Williams Park Zoo (627 impressions, 10 clicks at 8.6).
R = dict(RI, key='rhode-island', lat=41.7, lng=-71.5, path=STATE, name='Rhode Island',
         short='Rhode Island', say='Rhode Island', around='across Rhode Island', area='Rhode Island', state=True, nav=None, **{'in': 'in Rhode Island'},
         h1='Christmas Events in Rhode Island for Kids, Families and Couples (2026): Providence, Newport, Warwick and Bristol',
         seo_title='Rhode Island Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Rhode Island: the Newport Mansions dressed for the holidays, Christmas at Blithewold in Bristol, zoo lights and more.',
         state_line=('<p class="rb-q">Looking for a Christmas train? Our <a href="/blog/christmas-train-ride-rhode-island">Rhode Island Christmas train rides guide</a> '
                     'has every ride in the state, the Polar Express in Woonsocket among them.</p>'),
         towns=['Providence', 'Pawtucket', 'East Providence', 'Lincoln', 'Cranston', 'Warwick', 'North Kingstown', 'Bristol', 'Newport', 'Westerly'],
         picks=['holidays-at-the-newport-mansions-ri', 'christmas-at-blithewold-bristol-ri', 'holiday-lights-spectacular-providence-ri', 'lewis-family-christmas-light-show-warwick-ri',
                'a-visit-with-santa-at-the-library-pawtucket-ri', 'warwick-symphony-orchestra-diamond-jubilee-60th-anniversary-north-kingstown-ri', 'christmas-pops-westerly-ri',
                'family-movie-night-the-santa-clause-warwick-ri', 'letters-to-santa-westerly-ri', 'the-snowy-day-painting-oaklawn-cranston-ri',
                'holiday-cards-and-ornaments-drop-in-lincoln-ri', 'once-upon-a-story-hour-east-providence-ri'],
         nb=[('/blog/christmas-train-ride-rhode-island', 'Rhode Island Christmas trains')],
         faq_events=['holidays-at-the-newport-mansions-ri', 'christmas-at-blithewold-bristol-ri', 'holiday-lights-spectacular-providence-ri',
                     'lewis-family-christmas-light-show-warwick-ri', 'a-visit-with-santa-at-the-library-pawtucket-ri', 'christmas-pops-westerly-ri'])

LEDE = ('Rhode Island fits a whole Christmas into an hour&rsquo;s drive: Gilded Age mansions on the cliffs in Newport, a harbor estate in Bristol, a zoo full of lights in Providence and a family light show in Warwick that has run since 1996. '
        'The Breakers and Marble House are dressed for the holidays every day to January 3, Blithewold lights its mansion and gardens from 4 pm Tuesday to Sunday, and Roger Williams Park Zoo&rsquo;s Holiday Lights Spectacular covers 40 acres nightly. '
        'Libraries from Pawtucket to Cranston fill the weekdays with Santa, story hours and crafts. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'An evening walk through the <a href="/christmas-events/holiday-lights-spectacular-providence-ri">Holiday Lights Spectacular</a> at Roger Williams Park Zoo, with cocoa along the way.'),
       ('With the grandparents and cousins', 'A morning at <a href="/christmas-events/holidays-at-the-newport-mansions-ri">The Breakers</a>, where Mr. Vanderbilt&rsquo;s tree is hung with trains and top hats.'),
       ('Just the two of us', 'A Friday night at <a href="/christmas-events/christmas-at-blithewold-bristol-ri">Blithewold</a> in Bristol, with fire pits in the gardens after the lights come on.')]
HOW_H = 'How we&rsquo;d plan a Rhode Island Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Providence, Pawtucket, Cranston and Warwick sit within 20 minutes of each other; Bristol and Newport are about 30 to 45 minutes down the bay, and Westerly an hour south.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Buy the timed tickets first.</strong> The Breakers and the zoo lights sell entry by the time slot; the Lewis show in Warwick is free and needs nothing but the radio on.']
BIG_P = 'Twelve to build a Rhode Island December around, from the Newport Mansions to the zoo lights in Providence. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Providence, Pawtucket, Cranston, Warwick, Bristol, Newport and Westerly'
DAYS_H = 'Our perfect Christmas day in Rhode Island, three ways'
DAYS_P = 'A Providence Saturday with our kids, a Newport day with the whole family, and a Bristol evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa at the library, lights at the zoo', lede='Saturday, December 12, Pawtucket and Providence.',
      stops=[('2:30 pm', 'a-visit-with-santa-at-the-library-pawtucket-ri', 'A Visit with Santa at the Library', 'Pawtucket; Santa reads a story and every child gets a book. Register first.'),
             ('5 pm', 'holiday-lights-spectacular-providence-ri', 'Holiday Lights Spectacular', 'Roger Williams Park Zoo; buy timed tickets online before you go.')],
      x=f'On the way home: the <a href="#{cid("lewis-family-christmas-light-show-warwick-ri")}" data-card="">Lewis Family Light Show</a> in Warwick plays until 9:25 pm on Saturdays.'),
 dict(k='family', who='With the whole family', ti='The mansions by day', lede='Sunday, December 13, Newport and North Kingstown.',
      stops=[('10 am', 'holidays-at-the-newport-mansions-ri', 'Holidays at the Newport Mansions', 'The Breakers first on a timed ticket, then Marble House; Chateau-sur-Mer is open on Sundays too.'),
             ('3 pm', 'warwick-symphony-orchestra-diamond-jubilee-60th-anniversary-north-kingstown-ri', 'Warwick Symphony Diamond Jubilee', 'St. Bernard Church on the drive back; children under 12 are free.')],
      x=f'Rather stay on the bay? <a href="#{cid("christmas-at-blithewold-bristol-ri")}" data-card="">Christmas at Blithewold</a> in Bristol is open that Sunday from 11 am.'),
 dict(k='couple', who='Just the two of us', ti='A harbor mansion by lamplight', lede='Friday, December 18, Bristol. We&rsquo;d book the sitter early.',
      stops=[('3 pm', 'christmas-at-blithewold-bristol-ri', 'Christmas at Blithewold', 'Come in the afternoon and stay for Sparkle at 4; fire pits and s&rsquo;mores on Fridays.')],
      x=f'Sunday instead? The Chorus of Westerly&rsquo;s <a href="#{cid("christmas-pops-westerly-ri")}" data-card="">Christmas Pops</a> is at 5:30 pm on December 20.'),
]
TR_H = 'Christmas train rides in Rhode Island'
TR_P = 'Rhode Island&rsquo;s big Christmas train is the Polar Express from Woonsocket. Its ride page on our train guide has the dates and seats.'
TRAINS = [dict(k='near', who='Christmas trains', ti='The Polar Express in Rhode Island', lede='The ride page has the dates, prices and seats.',
               rows=[('Dates on its page', '/christmas-train-rides/rhode-island/polar-express-train-ride-woonsocket', 'The Polar Express Train Ride', 'Woonsocket', 'The story&rsquo;s train ride from the Woonsocket depot.')])]
TR_X = 'Our <a href="/blog/christmas-train-ride-rhode-island">Rhode Island Christmas train rides guide</a> lists every ride in and near the state, with dates and prices.'
TRAIN_LINKS = [('/blog/christmas-train-ride-rhode-island', 'Rhode Island Christmas train rides'),
               ('/christmas-train-rides/rhode-island/polar-express-train-ride-woonsocket', 'The Polar Express, Woonsocket')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
BREAK_H = 'Things to do in Rhode Island with kids December 26 to 30, 2026'
BREAK_P = 'After Christmas, the Newport Mansions, Blithewold and the zoo lights all run to January 3, the Lewis show plays to December 31, and East Providence has a story hour on December 30.'
BREAK = [('December 26 to 30', [('holidays-at-the-newport-mansions-ri', 'The Breakers and Marble House daily to January 3.'),
                                 ('christmas-at-blithewold-bristol-ri', 'Tuesday to Sunday to January 3.'),
                                 ('holiday-lights-spectacular-providence-ri', 'nightly to January 3, New Year&rsquo;s Eve included.'),
                                 ('lewis-family-christmas-light-show-warwick-ri', 'nightly to December 31.'),
                                 ('once-upon-a-story-hour-east-providence-ri', 'winter tales and a craft on December 30.')])]
CALM_P = 'The library programs are an hour or less, and the Lewis show is watched from your own car seat with the heat on.'
CALM = [('Small and short', [('the-snowy-day-painting-oaklawn-cranston-ri', '45 minutes of story and painting on December 16.'),
                             ('holiday-cards-and-ornaments-drop-in-lincoln-ri', 'drop in any time on December 23.'),
                             ('letters-to-santa-westerly-ri', 'a Santa mailbox in the Kids Room to December 15.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Rhode Island',
            lede='Rhode Island&rsquo;s Christmas leans on its great houses: the Vanderbilts&rsquo; summer palaces in Newport and the Van Wickle and McKee family&rsquo;s Blithewold in Bristol, where the family came back each late December to celebrate.',
            steps=[('Newport', 'The Breakers', 'The Preservation Society decorates The Breakers, Marble House and Chateau-sur-Mer with nearly 30 trees and a 15-foot poinsettia tree.'),
                   ('Bristol', 'Blithewold', 'The household staff once readied the house for the family&rsquo;s Christmas; today the mansion and gardens open for the season, this year on the theme Gifts of Nature.'),
                   ('Since 1996', 'The Lewis show', 'A Warwick family&rsquo;s synchronized light show has raised money for The Autism Project for three decades.'),
                   ('2026', 'This year', 'Roger Williams Park Zoo&rsquo;s Holiday Lights Spectacular spreads more than three and a half million lights over 40 acres.')],
            today=[('Holidays at the Newport Mansions', 'Newport, daily to January 3, 2027.'), ('Christmas at Blithewold', 'Bristol, Tuesday to Sunday to January 3, 2027.'),
                   ('Holiday Lights Spectacular', 'Roger Williams Park Zoo, nightly to January 3, 2027.'), ('Lewis Family Christmas Light Show', 'Warwick, nightly to December 31.'),
                   ('Christmas Pops', 'Westerly, December 20.')],
            kid='In The Breakers, the Vanderbilt family&rsquo;s own Christmas tree is decorated with little trains and top hats.')
HIST_FAQ = [('When are the Newport Mansions decorated for Christmas?', 'November 21, 2026 to January 3, 2027. The Breakers and Marble House are open daily and Chateau-sur-Mer on weekends; all houses close at 2 pm on December 24 and are closed December 25. Daytime visits use regular admission.'),
            ('When is Christmas at Blithewold?', 'November 24, 2026 to January 3, 2027, Tuesday to Sunday, 11 am to 7 pm last entry, at 101 Ferry Road in Bristol. The Sparkle lights start at 4 pm; it is closed December 24 and 25.'),
            ('Which towns does this guide cover?', 'Providence, Pawtucket, East Providence, Lincoln and Cranston, Warwick and North Kingstown, Bristol, Newport and Westerly.'),
            ('Is there a Christmas train in Rhode Island?', 'Yes. The Polar Express Train Ride leaves from Woonsocket. Our Rhode Island train guide has every ride, with dates and prices.')]
EXTRA_SQL = []
