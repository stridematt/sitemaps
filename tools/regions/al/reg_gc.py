import re, html as _H
from ev_gc import E
from reg_nal import AL
_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    """the card anchor build_region.py gives an event (ev-<town>-<name, 40 chars>)"""
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 9 2026), the area's own queries: Christmas Nights in Lights (~180 impressions across
# "christmas nights of lights mobile al", "dauphin way baptist church christmas lights", "drive through christmas lights
# mobile al"; its event page sits at position 9.5 with 3 clicks), "polar express mobile al" (111; the library's Polar
# Express Experience page holds position 2, and it is past after today), the Semmes parade (104; its event page holds
# position 4), Daphne's and Saraland's parades and tree lightings (~260, all past) and Mobile Ballet's Nutcracker (9).
# "mobile al" is how people search the area ("gulf coast" brings nothing), so the address keeps "mobile-gulf-coast".
R = dict(AL, key='gulf-coast', lat=30.6, lng=-88.0, path='/alabama-events/mobile-gulf-coast/best-christmas-activities', name='Mobile and the Gulf Coast',
         short='the Gulf Coast', say='Mobile and the Gulf Coast', **{'in': 'in Mobile and the Gulf Coast'},
         h1='Christmas Events in Mobile and the Gulf Coast for Kids (2026)',
         seo_title='Mobile and Gulf Coast Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids in Mobile and the Gulf Coast: Bellingrath&rsquo;s lights, Christmas at OWA in Foley, the Coastal Christmas Walk in Daphne and The Nutcracker, each checked.',
         towns=['Mobile', 'Theodore', 'Grand Bay', 'Semmes', 'Saraland', 'Citronelle', 'Daphne', 'Foley'],
         picks=['magic-christmas-in-lights-theodore-al', 'christmas-nights-in-lights-mobile-al', 'christmas-at-owa-foley-al', 'coastal-christmas-walk-daphne-al',
                'mobile-ballet-presents-the-nutcracker-al', 'swing-into-the-holidays-mobile-al', 'loda-artwalk-celebrates-christmas-mobile-al', 'christmas-at-colonial-fort-conde-mobile-al',
                'mistletoe-market-saraland-al', 'skating-with-santa-daphne-al', 'semmes-christmas-parade-al', '3rd-annual-gingerbread-brunch-mobile-al'],
         nb=[('/alabama-events/north-alabama/best-christmas-activities', 'North Alabama'), ('/alabama-events/birmingham/best-christmas-activities', 'Birmingham'),
             ('/alabama-events/montgomery/best-christmas-activities', 'Montgomery'), ('/christmas-events/alabama', 'Alabama')],
         faq_events=['magic-christmas-in-lights-theodore-al', 'christmas-nights-in-lights-mobile-al', 'christmas-at-owa-foley-al', 'coastal-christmas-walk-daphne-al',
                     'mobile-ballet-presents-the-nutcracker-al', 'swing-into-the-holidays-mobile-al', 'mistletoe-market-saraland-al', 'skating-with-santa-daphne-al'])

LEDE = ('Christmas on the Gulf Coast runs from the gardens south of Mobile to the outlets and resort in Foley. Bellingrath lights its 65 acres every night into January, a million lights play to your car radio at Dauphin Way, '
        'and across the bay Daphne has a walk-through with Santa every night it is open. Foley&rsquo;s OWA has elf school, crafts and breakfast with Santa, and the Saenger downtown has The Nutcracker and the symphony. '
        'We checked every event here on its host&rsquo;s page, so this guide lists only what is still to come.')
WHO = [('With our kids', f'<a href="/christmas-events/christmas-at-owa-foley-al">Breakfast with Santa at OWA</a>, then the free crafts with Santa that afternoon.'),
       ('With the grandparents and cousins', 'A night at <a href="/christmas-events/magic-christmas-in-lights-theodore-al">Bellingrath&rsquo;s Magic Christmas in Lights</a>, with no timed ticket to juggle for a big group.'),
       ('Just the two of us', '<a href="/christmas-events/swing-into-the-holidays-mobile-al">Swing into the Holidays</a> at the Saenger on Saturday night, with dinner downtown first.')]
HOW_H = 'How we&rsquo;d plan a Gulf Coast Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Mobile and the Eastern Shore are on opposite sides of the bay, so pick your side first; Weekend shows what runs on Saturday and Sunday.',
       '<strong>Open an event</strong> for times, prices, ages and a map. A short note for parents from us sits inside each one, with a calendar button below it.',
       '<strong>Plan the lights by night.</strong> Bellingrath sells garden tickets until 9 pm every night but Christmas and New Year&rsquo;s Day, the Dauphin Way drive-through ends on December 27, and the Daphne walk-through is open only on set nights.']
BIG_P = 'The twelve we would build a December around, from Bellingrath to Foley. Every date is confirmed on the host&rsquo;s own page. Tap one for times, cost and a parent tip.'
TRAIN_LINKS = [('/christmas-train-rides/alabama/arctic-express-silverhill', 'Arctic Express, Silverhill'), ('/blog/christmas-train-ride-alabama', 'Alabama Christmas train rides'),
               ('/museums/wales-west-light-railway-silverhill-alabama', 'Wales West Light Railway'), ('/christmas-train-rides/mississippi/polar-experience-gulfport', 'Polar Experience, Gulfport')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and see Christmas Eve service times in <a href="/christmas-eve-services/mobile-al">Mobile</a> '
       'and <a href="/christmas-eve-services/daphne-al">Daphne</a>.')
FOUND_WHERE = 'in Mobile, Theodore, Semmes, Saraland, Daphne and Foley'
DAYS_H = 'Our perfect Christmas day on the Gulf Coast, three ways'
DAYS_P = 'Two Saturdays: Santa, a colonial Christmas and Bellingrath with our kids, a Santa breakfast and a walk through the lights on the Eastern Shore with the whole family, and the symphony for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa in Saraland, a colonial Christmas and Bellingrath&rsquo;s lights', lede='Saturday, December 12, Saraland, Mobile and Theodore.',
      stops=[('9 am', 'mistletoe-market-saraland-al', 'Mistletoe Market in Saraland', 'Santa photos from 9 to 11 in Town Center Park, then a lap of the vendors.'),
             ('1 pm', 'christmas-at-colonial-fort-conde-mobile-al', 'Christmas at Colonial Fort Cond&eacute;', 'Free, 1 to 4 pm, about 20 minutes south downtown.'),
             ('5 pm', 'magic-christmas-in-lights-theodore-al', 'Magic Christmas in Lights at Bellingrath', 'The lights come on at 5; rent a wagon for $6 for small legs.')],
      x=f'Rather see a parade? The <a href="#{cid("semmes-christmas-parade-al")}" data-card="">Semmes Christmas Parade</a> is the same morning.'),
 dict(k='family', who='With the whole family', ti='Breakfast with Santa at OWA, then the Coastal Christmas Walk', lede='Saturday, December 19, Foley and Daphne.',
      stops=[('8:30 am', 'christmas-at-owa-foley-al', 'Breakfast with Santa at OWA', 'A holiday breakfast, a photo with Santa and reindeer food to take home.'),
             ('2 pm', 'christmas-at-owa-foley-al', 'Crafts with Santa at OWA', 'Free craft stations, cookies and cocoa back in Downtown OWA.'),
             ('6 pm', 'coastal-christmas-walk-daphne-al', 'Coastal Christmas Walk in Daphne', 'About 40 minutes north; Santa is there every night it is open.')],
      x=f'Would rather stay in Mobile? <a href="#{cid("mobile-ballet-presents-the-nutcracker-al")}" data-card="">The Nutcracker</a> has a 2 pm show that Saturday.'),
 dict(k='couple', who='Just the two of us', ti='Dinner downtown and the symphony at the Saenger', lede='Saturday, December 12. We&rsquo;d book the sitter for 5.',
      stops=[('5:30 pm', '', 'Dinner in downtown Mobile', 'Dauphin Street is a short walk from the Saenger.'),
             ('7:30 pm', 'swing-into-the-holidays-mobile-al', 'Swing into the Holidays', 'Jazz and swing with Byron Stripling on trumpet and Mamie Parris singing.')],
      x=f'Free on Friday instead? <a href="#{cid("loda-artwalk-celebrates-christmas-mobile-al")}" data-card="">LoDa ArtWalk</a> fills Dauphin Street from 6 to 9 pm.'),
]
TR_H = 'Christmas train rides near Mobile and the Gulf Coast'
TR_P = 'The closest Christmas train is the Arctic Express at Wales West in Silverhill, across the bay in Baldwin County. Two more run along the coast in Milton, Florida and Gulfport, Mississippi.'
TRAINS = [
 dict(k='near', who='Still running', ti='Across the bay in Silverhill', lede='Wales West Light Railway, about 40 minutes from Mobile.',
      rows=[('to Dec 24', '/christmas-train-rides/alabama/arctic-express-silverhill', 'Arctic Express', 'Silverhill', 'A Santa train; departures every 30 minutes from 4:20 pm, nightly from December 16.')]),
 dict(k='gone', who='Along the coast', ti='Over the state lines', lede='An hour or so east or west of Mobile.',
      rows=[('Dec 19', '/christmas-train-rides/florida/santa-express-milton', 'Santa Express', 'Milton, Florida', 'Free admission, pictures with Santa from 11 am to 2 pm.'),
            ('to Dec 22', '/christmas-train-rides/mississippi/polar-experience-gulfport', 'Polar Experience', 'Gulfport, Mississippi', 'Evenings at TrainTastic; $20 adults, $30 children taking part.')]),
]
TR_X = 'Our <a href="/blog/christmas-train-ride-alabama">Alabama Christmas train rides guide</a> lists every ride in the state, and <a href="/museums/train-museums-alabama">Alabama train museums</a> covers the year-round stops.'
BREAK_H = 'Things to do in Mobile and the Gulf Coast with kids December 26 to 30, 2026'
BREAK_P = 'The week after Christmas is quieter, but the biggest light show stays on into January.'
BREAK = [('Saturday and Sunday, December 26 and 27', [('christmas-nights-in-lights-mobile-al', 'the last two nights of the drive-through, 6 to 9 pm.')]),
         ('Every night of the week', [('magic-christmas-in-lights-theodore-al', 'every night through January 9 except New Year&rsquo;s Day, 5 to 9 pm.')])]
CALM_P = 'None of the hosts here bill an event as sensory friendly. The library programs are small rooms and short visits, and the Dauphin Way lights are seen from your own car.'
CALM = [('From the car', [('christmas-nights-in-lights-mobile-al', 'a drive-through, so little ones can stay buckled in with their own music.')]),
        ('Short and early', [('polar-express-storytime-semmes-al', 'Thursday, December 17, half an hour in pajamas.'),
                             ('holiday-movie-matinee-mobile-al', 'Friday, December 18, two 25-minute films.')])]
NEAR = [('/alabama-events/north-alabama/best-christmas-activities', 'North Alabama'), ('/alabama-events/birmingham/best-christmas-activities', 'Birmingham'),
        ('/alabama-events/montgomery/best-christmas-activities', 'Montgomery'), ('/christmas-events/alabama', 'Every Alabama town')]
HIST = dict(h='The story of Christmas on the Gulf Coast',
            lede='Some of the coast&rsquo;s Christmas traditions are older than the parents taking their kids to them. Bellingrath&rsquo;s lights are in their 31st season and Saraland&rsquo;s Mistletoe Market in its 10th.',
            steps=[('31 seasons', 'Magic Christmas in Lights', 'Bellingrath Gardens and Home has lit its gardens for Christmas for 31 seasons, with the home decorated for the holidays as well.'),
                   ('10 years', 'The Mistletoe Market', 'The Saraland Area Chamber has filled Town Center Park with local makers on a Saturday in December for ten years.'),
                   ('2nd season', 'Nights in Lights at Dauphin Way', 'The drive-through moved to Dauphin Way Baptist Church last year, and its team runs the walk-through at Coastal Church in Daphne too.'),
                   ('2026', 'This year', 'OWA brings back Elf Academy and Breakfast with Santa, and the Coastal Christmas Walk adds an ice skating rink.')],
            today=[('Magic Christmas in Lights', 'the gardens lit every night through January 9.'), ('Christmas Nights in Lights', 'a drive-through in Mobile through December 27.'),
                   ('Coastal Christmas Walk', 'a walk-through with Santa in Daphne.'), ('Christmas at OWA', 'elf school, crafts and breakfast with Santa in Foley.'),
                   ('The Nutcracker', 'Mobile Ballet at the Saenger, December 19 and 20.')],
            kid='At breakfast with Santa at OWA, children make their own reindeer food to take home. On Christmas Eve they sprinkle it on the lawn to help guide Santa&rsquo;s reindeer on their way.')
HIST_FAQ = [('When is Magic Christmas in Lights at Bellingrath in 2026?', 'Every night through January 9, 2027, except December 25 and January 1, from 5 to 9 pm, with the gardens closing at 10. The last home tour ticket is sold at 7:30 pm, and no timed ticket is needed for the gardens.'),
            ('When does Christmas Nights in Lights close?', 'December 27, 2026. The drive-through at Dauphin Way Baptist Church is open every night from 6 to 9 pm until then, priced per person, with children 3 and under free.'),
            ('Which towns does this guide cover?', 'Mobile, Theodore and Grand Bay, Semmes, Saraland and Citronelle, and Daphne and Foley on the Eastern Shore. Birmingham, Montgomery and North Alabama have their own guides.'),
            ('Is there a Christmas train near Mobile?', 'Yes: the Arctic Express at Wales West Light Railway in Silverhill runs through December 24, nightly from December 16. The Santa Express in Milton, Florida is free on December 19.'),
            ('Is there a light show we can walk through?', 'The Coastal Christmas Walk at Coastal Church in Daphne is a walk-through, December 11 to 13 and 18 to 23 from 6 to 9 pm, with Santa every night. Bellingrath&rsquo;s gardens are on foot too.'),
            ('Where can our family go to church on Christmas Eve on the Gulf Coast?', 'We list 2026 Christmas Eve services and Masses by city, with times and denominations side by side: <a href="/christmas-eve-services/mobile-al">Mobile</a> and <a href="/christmas-eve-services/daphne-al">Daphne</a>.')]
EXTRA_SQL = []
