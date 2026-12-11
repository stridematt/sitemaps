from ev_nd_all import A
from reg_nd_base import ND, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break
# One state guide takes every North Dakota town page (11 cards after the recheck: Fargo and West Fargo 9, Bismarck and Mandan
# 2). Its weekend page is a plain one (no other North Dakota guide to pool).
E = A
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are Christmas trains (the North Dakota train guide, 4,072
# impressions, 89 clicks). Town pages: Fargo 632 (22 clicks), Bismarck 380 (18), Grand Forks 319 (11), West Fargo 15;
# /christmas-events/north-dakota 40. Event pages: Mandan Holiday Lights on Main (754, 15 clicks at 8.2) may be led; Holiday
# Lights at the Fairgrounds in West Fargo (628, 9 clicks at 8.0) keeps its own page (guideSkip). The guide leads with Mandan
# Holiday Lights on Main, the weekend page with the Santa Fly-In at the Fargo Air Museum.
R = dict(ND, key='north-dakota', lat=47.0, lng=-99.5, path=STATE, name='North Dakota',
         short='North Dakota', say='North Dakota', around='across North Dakota', area='North Dakota', state=True, nav=None, **{'in': 'in North Dakota'},
         h1='Christmas Events in North Dakota for Kids, Families and Couples (2026): Fargo, West Fargo, Bismarck and Mandan',
         seo_title='North Dakota Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across North Dakota: Mandan Holiday Lights on Main, the Santa Fly-In at the Fargo Air Museum and Santa at the Dakota Zoo, each checked.',
         state_line=('<p class="rb-q">Looking for a Santa train? Our <a href="/blog/christmas-train-ride-north-dakota">North Dakota Christmas train rides</a> guide has the holiday trains nearest the state.</p>'),
         towns=['Fargo', 'West Fargo', 'Bismarck', 'Mandan'],
         picks=['mandan-holiday-lights-on-main-nd', 'holiday-lights-at-the-fairgrounds-west-fargo-nd', 'santa-fly-in-fargo-nd',
                'story-time-with-santa-and-pictures-with-santa-bismarck-nd', 'skate-with-santa-west-fargo-nd', 'jolabokaflod-christmas-book-flood-party-fargo-nd',
                'window-wonderland-fargo-nd', 'stories-with-santa-at-west-acres-fargo-nd', 'reindeer-storytime-fun-and-crafts-fargo-nd',
                'elephant-and-piggies-noon-years-party-fargo-nd', 'holiday-performances-at-west-acres-fargo-nd'],
         nb=[('/minnesota-events/best-christmas-activities', 'Minnesota'), ('/minnesota-events/minneapolis/best-christmas-activities', 'Minneapolis')],
         faq_events=['mandan-holiday-lights-on-main-nd', 'holiday-lights-at-the-fairgrounds-west-fargo-nd', 'santa-fly-in-fargo-nd',
                     'story-time-with-santa-and-pictures-with-santa-bismarck-nd', 'skate-with-santa-west-fargo-nd', 'jolabokaflod-christmas-book-flood-party-fargo-nd'])

LEDE = ('A North Dakota Christmas is short days and long nights, so the lights carry it. Mandan keeps Holiday Lights on Main glowing in Dykshoorn and Heritage Parks every night to January 9, and in West Fargo the Red River Valley Fairgrounds runs a mile and a half of drive-through lights to New Year&rsquo;s Eve. '
        'Saturday, December 12 is the busy day in Fargo: Santa flies in to the Fargo Air Museum in the morning and the Main Library throws a Christmas Book Flood party that afternoon, while the Dakota Zoo in Bismarck has Santa story times on both weekend afternoons. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'The <a href="/christmas-events/santa-fly-in-fargo-nd">Santa Fly-In</a> at the Fargo Air Museum, with time for the planes after.'),
       ('With the grandparents and cousins', 'One car through <a href="/christmas-events/holiday-lights-at-the-fairgrounds-west-fargo-nd">Holiday Lights at the Fairgrounds</a>, $25 for the whole carload.'),
       ('Just the two of us', 'A cold, clear walk under <a href="/christmas-events/mandan-holiday-lights-on-main-nd">Mandan Holiday Lights on Main</a> after dinner.')]
HOW_H = 'How we&rsquo;d plan a North Dakota Christmas with this guide'
HOW = ['<strong><a href="#find">Pick Fargo or Bismarck</a></strong>. Fargo and West Fargo sit side by side on the Red River; Bismarck and Mandan face each other across the Missouri River, about three hours west on I-94.',
       '<strong>Open a card</strong> for its hours, prices, ages, a map and our note. Free means the organizer says free; the library programs say &ldquo;no fee listed&rdquo; because the library page does not say.',
       '<strong>Plan around the cold.</strong> The two light shows can be seen from a warm car, and most of the Santa visits are indoors.']
BIG_P = 'Eleven we would plan a North Dakota December around, from Mandan&rsquo;s lit parks to Santa landing at the Fargo Air Museum. Each date comes from its organizer; open a card for prices and our note.'
FOUND_WHERE = 'in Fargo, West Fargo, Bismarck and Mandan'
DAYS_H = 'Our perfect Christmas day in North Dakota, three ways'
DAYS_P = 'A Fargo Saturday with our kids, a Bismarck afternoon with the whole family, and a night of lights for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa lands, then a book party', lede='Saturday, December 12, Fargo.',
      stops=[('9:30 am', 'santa-fly-in-fargo-nd', 'Santa Fly-In', 'Doors open at 9:30 and Santa lands around 10, weather permitting; regular museum admission.'),
             ('2 pm', 'jolabokaflod-christmas-book-flood-party-fargo-nd', 'Christmas Book Flood party', 'The Main Library&rsquo;s Icelandic book swap, crafts and Scandinavian music until 4.')],
      x=f'After dark? <a href="#{cid("holiday-lights-at-the-fairgrounds-west-fargo-nd")}" data-card="">Holiday Lights at the Fairgrounds</a> opens at 5 in West Fargo.'),
 dict(k='family', who='With the whole family', ti='Santa at the zoo, lights on Main', lede='Sunday, December 13, Bismarck and Mandan.',
      stops=[('1:15 pm', 'story-time-with-santa-and-pictures-with-santa-bismarck-nd', 'Story Time with Santa', 'At the Dakota Zoo until 4; winter admission applies.'),
             ('5 pm', 'mandan-holiday-lights-on-main-nd', 'Mandan Holiday Lights on Main', 'Across the river in Dykshoorn and Heritage Parks, on until 10.')],
      x=f'Still in Fargo? <a href="#{cid("window-wonderland-fargo-nd")}" data-card="">Window Wonderland</a> downtown ends that day.'),
 dict(k='couple', who='Just the two of us', ti='A skate with Santa, then the lights', lede='Monday, December 21, West Fargo.',
      stops=[('Evening', 'skate-with-santa-west-fargo-nd', 'Skate with Santa', 'Free at The Lights Essentia Plaza, with cookies and hot chocolate; skate rentals on site.'),
             ('After', 'holiday-lights-at-the-fairgrounds-west-fargo-nd', 'Holiday Lights at the Fairgrounds', 'A slow drive through the tunnels, $25 a car.')],
      x=f'New Year&rsquo;s Eve with little ones? The <a href="#{cid("elephant-and-piggies-noon-years-party-fargo-nd")}" data-card="">Noon Year&rsquo;s Party</a> at the Main Library rings it in at noon.'),
]
TR_H = 'Christmas train rides near North Dakota'
TR_P = 'North Dakota has no Santa train this year. The nearest for Fargo and Grand Forks families is the Christmas City Express in Duluth, about four hours east.'
TRAINS = trains('Santa trains near North Dakota', 'The ride page has the dates, prices and seats.')
BREAK_H = 'Things to do in North Dakota with kids December 26 to 31, 2026'
BREAK_P = 'Both light shows outlast Christmas: the West Fargo fairgrounds to December 31 and Mandan&rsquo;s Main Street parks to January 9. The Fargo library closes the year with a Noon Year&rsquo;s Party on December 31.'
BREAK = auto_break(E)
CALM_P = 'For a gentler outing, the Fargo library&rsquo;s reindeer story time is an hour for ages 2 to 6 with no sign-up, and the drive-through lights let little ones watch from their car seats.'
CALM = [('Small and short', [('reindeer-storytime-fun-and-crafts-fargo-nd', 'an hour for ages 2 to 6, no sign-up.'),
                             ('holiday-lights-at-the-fairgrounds-west-fargo-nd', 'lights from the warm car.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in North Dakota',
            lede='North Dakota&rsquo;s two biggest light shows sit at either end of I-94: a fairgrounds on the Red River and a Main Street on the Missouri River.',
            steps=[('Mandan', 'Holiday Lights on Main', 'Mandan opens its season with a Grand Lighting on Main Street, then keeps two parks lit nightly into January.'),
                   ('West Fargo', 'Holiday Lights at the Fairgrounds', 'The drive-through show moved from Lindenwood Park to the Red River Valley Fairgrounds, run by the fair association.'),
                   ('Fargo', 'A Christmas Book Flood', 'The Main Library marks Iceland&rsquo;s Jólabókaflód, the custom of giving books on Christmas Eve and reading through the night.'),
                   ('2026', 'This year', 'The fairgrounds show adds RGB effect lighting and more drive-through tunnels on its mile and a half of road.')],
            today=[('Mandan Holiday Lights on Main', 'Nightly to January 9, 5 to 10 pm.'), ('Holiday Lights at the Fairgrounds', 'West Fargo, nightly to December 31, closed Christmas Day.'),
                   ('Santa Fly-In', 'Fargo Air Museum, Saturday, December 12.'), ('Story Time with Santa', 'Dakota Zoo, December 12, 13, 19 and 20.'),
                   ('Skate with Santa', 'West Fargo, Monday, December 21, free.')],
            kid='At the fairgrounds, count the tunnels you drive through, then pick a favorite to go back for.')
HIST_FAQ = [('When are Mandan Holiday Lights on Main in 2026?', 'The lights run nightly from November 27, 2026 to January 9, 2027, 5 to 10 pm, in Dykshoorn and Heritage Parks in Mandan. Visit Mandan&rsquo;s page has the full schedule of activities.'),
            ('When is Holiday Lights at the Fairgrounds in West Fargo?', 'Nightly from November 27 to December 31, 2026, 5 to 10 pm, closed Christmas Day, at the Red River Valley Fairgrounds. Admission is $25 a car, $60 for a limo or bus.'),
            ('Which towns does this guide cover?', 'All of North Dakota: Fargo, West Fargo, Bismarck and Mandan have events this season.'),
            ('Is there a Christmas train in North Dakota?', 'Not this year. The nearest is the Christmas City Express in Duluth, Minnesota; our North Dakota train guide has the details.')]
EXTRA_SQL = []
