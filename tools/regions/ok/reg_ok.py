from ev_ok_all import A, pick
from reg_ok_base import OK, G, OKC, TUL, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: Chickasha, Lawton, Ardmore, Enid, Stillwater, Ponca City and Muskogee, with no one cluster near the
# 15-event floor for a region, plus the biggest events of the Tulsa guide (the same cards, the same checks). The Oklahoma
# City city guide keeps its own cards; the weekend pool and the counts take them in.
REUSE = ['rhema-christmas-lights-broken-arrow-ok', 'botanic-garden-of-lights-tulsa-ok', 'woolaroc-wonderland-of-lights-bartlesville-ok',
         'fantasy-land-of-lights-bartlesville-ok', 'owasso-christmas-parade-ok']
E = pick('ok') + [dict(e, new=False) for s in REUSE for e in A if e['slug'] == s]   # reused cards: their new pages are made by the Tulsa SQL
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are Christmas trains ("christmas train oklahoma" 600, 29
# clicks), which belong to the Oklahoma train guide (8,546 impressions). By town, the state guide's own: Ardmore (the parade's
# page 1,350 with 12 clicks, past; "ardmore christmas lights" 177, the Festival of Lights page 1,004 with 16 clicks at 8.9),
# Muskogee (Garden of Lights page 717 at 8.5), Lawton (Holiday in the Park 647, 10 clicks at 8.4; the town page 178), Enid
# (Lights Up the Plains 601, past), Stillwater (town page 262), Ponca City (Festival of Angels 196); /christmas-events/oklahoma
# had 68. None of those pages ranks at 8 or better with clicks, so the guide may lead with them; the Sapulpa parade and the
# Christmas Chute (Tulsa guide, their own pages rank at 6.5 and 7.8) and the OKC Polar Express stay out (guideSkip). The guide
# leads with the Chickasha Festival of Light (a new event page), the weekend page with Holiday in the Park in Lawton.
NAV = dict(G=G, state='Oklahoma',
           regions=[('oklahoma-city', 'Oklahoma City', 'Oklahoma City, Edmond, Yukon, Norman, Moore, Midwest City, El Reno and Shawnee', []),
                    ('tulsa', 'Tulsa and Green Country', 'Tulsa, Broken Arrow, Owasso, Collinsville, Sapulpa and Bartlesville', [])],
           here=['Chickasha', 'Lawton', 'Ardmore', 'Enid', 'Stillwater', 'Ponca City', 'Muskogee'],
           here_name='Chickasha, Lawton, Ardmore, Enid, Stillwater, Ponca City and Muskogee',
           weekend=STATE + '/this-weekend',
           intro='Rally splits Oklahoma into the Oklahoma City guide, the Tulsa guide and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(OK, key='oklahoma', lat=35.5, lng=-97.5, path=STATE, name='Oklahoma',
         short='Oklahoma', say='Oklahoma', around='across Oklahoma', area='Oklahoma', state=True, nav=NAV, **{'in': 'in Oklahoma'},
         h1='Christmas Events in Oklahoma for Kids, Families and Couples (2026): Chickasha, Lawton, Ardmore and Every Region',
         seo_title='Oklahoma Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Oklahoma: the Chickasha Festival of Light, Holiday in the Park in Lawton, Ardmore&rsquo;s lights and the biggest events of every region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + OKC + '">Oklahoma City</a> '
                     + f'and <a href="{TUL}">Tulsa and Green Country</a>.</p>'),
         towns=['Chickasha', 'Lawton', 'Ardmore', 'Enid', 'Stillwater', 'Ponca City', 'Muskogee', 'Broken Arrow', 'Tulsa', 'Bartlesville', 'Owasso'],
         picks=['chickasha-festival-of-light-ok', 'holiday-in-the-park-lawton-ok', 'festival-of-lights-at-regional-park-ardmore-ok',
                'garden-of-lights-at-honor-heights-park-muskogee-ok', 'festival-of-angels-ponca-city-ok', 'festive-skies-our-holiday-heroes-and-drone-shows-stillwater-ok',
                'the-one-country-christmas-enid-ok', 'holidays-on-ice-enid-ok', 'lawton-ballet-theatre-the-nutcracker-ok',
                'rhema-christmas-lights-broken-arrow-ok', 'botanic-garden-of-lights-tulsa-ok', 'woolaroc-wonderland-of-lights-bartlesville-ok'],
         nb=[(OKC, 'Oklahoma City'), (TUL, 'Tulsa and Green Country')],
         faq_events=['chickasha-festival-of-light-ok', 'holiday-in-the-park-lawton-ok', 'festival-of-lights-at-regional-park-ardmore-ok',
                     'garden-of-lights-at-honor-heights-park-muskogee-ok', 'festival-of-angels-ponca-city-ok', 'christmas-in-the-park-enid-ok'])

LEDE = ('Away from Oklahoma City and Tulsa, an Oklahoma Christmas is a drive through a town park full of lights. Volunteers light all 43 acres of Shannon Springs Park in Chickasha nightly to December 31 with free entry, Lawton&rsquo;s Holiday in the Park fills Elmer Thomas Park to the same night, and Ardmore, Muskogee and Ponca City each keep their own lights going into the last week of the year. '
        'Saturday, December 12 brings Christmas in the Park and a country Christmas at The One in Enid, and Festive Skies in downtown Stillwater, with fire trucks to climb and a drone show at 7. '
        'The biggest events from the Tulsa side are here too, from Rhema&rsquo;s campus lights in Broken Arrow to Woolaroc. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A free drive or walk through the <a href="/christmas-events/chickasha-festival-of-light-ok">Chickasha Festival of Light</a> on a weeknight, gates at 6.'),
       ('With the grandparents and cousins', 'The 150-foot tree of lights at <a href="/christmas-events/holiday-in-the-park-lawton-ok">Holiday in the Park</a> in Lawton, by car or on foot.'),
       ('Just the two of us', '<a href="/christmas-events/lawton-ballet-theatre-the-nutcracker-ok">Lawton Ballet Theatre&rsquo;s Nutcracker</a> at McMahon Memorial Auditorium, December 18 to 20.')]
HOW_H = 'How we&rsquo;d plan an Oklahoma Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Chickasha is about 45 minutes southwest of Oklahoma City, Lawton an hour past it, Ardmore near the Texas line, Enid, Stillwater and Ponca City to the north, and Muskogee east of Tulsa, so we would give each trip its own evening.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Use the city guides.</strong> Oklahoma City and Tulsa have their own guides with every event there; this page carries the biggest of the Tulsa events.']
BIG_P = 'Twelve to build an Oklahoma December around, from Shannon Springs Park in Chickasha to the lake shore in Ponca City. Each one is confirmed with its organizer; open it for hours, prices and our advice.'
FOUND_WHERE = 'in Chickasha, Lawton, Ardmore, Enid, Stillwater, Ponca City and Muskogee and the biggest events of our Tulsa guide'
DAYS_H = 'Our perfect Christmas day in Oklahoma, three ways'
DAYS_P = 'An Enid Saturday with our kids, a Lawton evening with the whole family, and a Chickasha night for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A country Christmas, then the park', lede='Saturday, December 12, Enid.',
      stops=[('4 pm', 'the-one-country-christmas-enid-ok', 'The One: Country Christmas', 'Live reindeer, a petting zoo and photos in Santa&rsquo;s sleigh at The One Campus until 6.'),
             ('5 pm', 'christmas-in-the-park-enid-ok', 'Christmas in the Park', 'Meadowlake Park until 8, with cookie decorating, games and photos with Santa and the Grinch.')],
      x=f'Closer to Stillwater? <a href="#{cid("festive-skies-our-holiday-heroes-and-drone-shows-stillwater-ok")}" data-card="">Festive Skies</a> starts at 6:30 pm downtown, drones at 7.'),
 dict(k='family', who='With the whole family', ti='A park of lights in Lawton', lede='A Friday or Saturday evening, Lawton.',
      stops=[('4 pm', 'holiday-in-the-park-lawton-ok', 'Holiday in the Park', 'Elmer Thomas Park opens at 4 on Fridays, Saturdays and Sundays; drive through or walk to the 150-foot tree of lights.')],
      x=f'Heading south instead? Ardmore&rsquo;s <a href="#{cid("festival-of-lights-at-regional-park-ardmore-ok")}" data-card="">Festival of Lights</a> is a free drive through Regional Park every night to December 30.'),
 dict(k='couple', who='Just the two of us', ti='Lights by the springs', lede='A Friday in December, Chickasha. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'chickasha-festival-of-light-ok', 'Chickasha Festival of Light', 'Free, open to 11 pm on Fridays and Saturdays; a donation helps the volunteers.')],
      x=f'Near Muskogee? The <a href="#{cid("garden-of-lights-at-honor-heights-park-muskogee-ok")}" data-card="">Garden of Lights</a> at Honor Heights Park opens at 5:30 pm, and TravelOK lists Monday nights as free.'),
]
TR_H = 'Christmas train rides in Oklahoma'
TR_P = 'Oklahoma&rsquo;s Santa trains run from the Oklahoma Railway Museum in Oklahoma City, through Yukon&rsquo;s Christmas in the Park and around Muskogee&rsquo;s Depot Green. Each ride&rsquo;s page on our train guide has its dates and seats.'
TRAINS = trains('Santa trains across Oklahoma', ['okc', 'yukon', 'muskogee'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Oklahoma with kids December 26 to 30, 2026'
BREAK_P = 'Most of the park lights stay on after Christmas: Chickasha and Lawton to December 31, Ardmore and Ponca City to December 30, Muskogee to January 1, and Enid&rsquo;s Holidays on Ice to January 3.'
BREAK = auto_break(E)
CALM_P = 'For a calmer evening, the drive-through lights in Ardmore and Lawton let little ones watch from their car seats, and Leonardo&rsquo;s Night of Lights in Enid is two short hours on a Friday evening at the children&rsquo;s museum.'
CALM = auto_calm(E) or [('Small and short', [('leonardos-night-of-lights-enid-ok', 'two hours on a Friday evening at the children&rsquo;s museum.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Oklahoma',
            lede='Outside its two big cities, Oklahoma keeps Christmas in its town parks: Shannon Springs in Chickasha, Elmer Thomas in Lawton, Regional Park in Ardmore and Honor Heights in Muskogee.',
            steps=[('30 years', 'The Chickasha Festival of Light', 'A volunteer-run light display across the 43 acres of Shannon Springs Park, free to enter for more than 30 years.'),
                   ('Lawton', 'Holiday in the Park', 'Elmer Thomas Park opens with a holiday parade, then keeps a 150-foot tree of lights and lit tunnels on through December.'),
                   ('Muskogee', 'The Garden of Lights', 'Honor Heights Park lights its rose and azalea bushes in color to mimic their spring bloom.'),
                   ('2026', 'This year', 'Lawton&rsquo;s parade theme was Christmas Through the Decades, and Stillwater adds a drone show to its holiday heroes night on December 12.')],
            today=[('Chickasha Festival of Light', 'Nightly to December 31, from 6 pm.'), ('Holiday in the Park', 'Lawton, to December 31.'),
                   ('Festival of Lights', 'Ardmore, nightly to December 30.'), ('Garden of Lights', 'Muskogee, nightly to January 1.'),
                   ('Festival of Angels', 'Ponca City, nightly to December 30, 6 to 10 pm.')],
            kid='In Ponca City, find the 30-foot host angel first, then count the angels along the Lake Ponca shore.')
HIST_FAQ = [('When is the Chickasha Festival of Light in 2026?', 'Nightly from November 20 to December 31, 2026, at Shannon Springs Park: 6 to 10 pm Sunday to Thursday and 6 to 11 pm on Friday and Saturday. Entry is free, with donations appreciated.'),
            ('When is Holiday in the Park in Lawton?', 'From November 21 to December 31, 2026, at Elmer Thomas Park: 4 to 10 pm on Fridays, Saturdays and Sundays and 6 to 9 pm Monday to Thursday. Admission is free.'),
            ('Which areas does this guide cover?', 'Chickasha, Lawton, Ardmore, Enid, Stillwater, Ponca City and Muskogee, plus the biggest events from our Tulsa guide. Oklahoma City and Tulsa have their own guides.'),
            ('Is there a Christmas train in Oklahoma?', 'Yes. The Oklahoma Railway Museum runs The Polar Express in Oklahoma City, Yukon&rsquo;s Santa Express rides through Christmas in the Park, and Muskogee runs the Depot Green Christmas Train. Our Oklahoma train guide has every ride.')]
EXTRA_SQL = []
