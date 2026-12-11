from ev_ar_all import pick
from reg_ar_base import AR, G, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS
# Fort Smith and Van Buren (Arkansas pass 2, Dec 10 2026; docs/arkansas-regions.md "Pass 2"). Matt, Dec 10 4:42 pm: "make sure
# we didn't get lazy here". The two river towns hold 13 cards on December 12 (6 free) and the Fort Smith town page is the second
# most searched in Arkansas (812 impressions, 25 clicks at 7.1 in 28 days); Matt accepted 12-card guides with search demand.
E = pick('fs'); cid = cid_for(E)
FS = G.format('fort-smith')

# Search Console (GW, 28 days to Dec 10 2026): the area's queries are trains ("van buren christmas train" 341 at 4.1 with 41
# clicks and about 1,000 more across "holiday express", "polar express van buren" and "christmas train ride van buren"), which
# belong to the Arkansas train guide and the Holiday Express ride page; this guide leads with no train (guideSkip). "creekmore
# park train schedule 2026" (54 at 3.6) stays with its event page. "van buren christmas parade 2026" (106 at 4.9, 2 clicks) stays
# with the parade's page as a query; the weekend page leads with the parade on December 12, as the state weekend page did. "van
# buren christmas lights" (51) and "van buren christmas" (67) have no page of ours winning them, so the guide leads with
# Christmas at the Parks. "fort smith christmas parade 2026" (62) is past.
R = dict(AR, key='fort-smith-area', lat=35.42, lng=-94.38, path=FS, name='Fort Smith and Van Buren',
         short='Fort Smith', say='Fort Smith and Van Buren', **{'in': 'in Fort Smith and Van Buren'},
         h1='Christmas Events in Fort Smith and Van Buren for Kids, Families and Couples (2026)',
         seo_title='Fort Smith Christmas Events 2026: Van Buren Lights, Santa, Parade',
         seo_desc='Christmas in Fort Smith and Van Buren for kids: Christmas at the Parks to January 1, Holiday in Whoville, the library open house and free Santa days.',
         towns=['Fort Smith', 'Van Buren'],
         picks=['van-burens-christmas-at-the-parks-ar', 'van-buren-christmas-parade-ar', 'holiday-in-whoville-van-buren-ar',
                'holiday-express-train-at-creekmore-park-fort-smith-ar', 'fort-smith-public-library-24th-annual-holiday-open-house-ar', 'river-valley-community-band-christmas-concert-fort-smith-ar',
                'photos-with-santa-at-central-mall-fort-smith-ar', 'pajama-party-with-santa-fort-smith-ar', 'candy-canes-and-gingerbread-lanes-fort-smith-ar',
                'santa-cares-sensory-friendly-santa-visit-fort-smith-ar', 'december-crafts-and-cookies-day-fort-smith-ar', 'noon-years-eve-at-the-main-library-fort-smith-ar'],
         nb=[(STATE, 'Arkansas'), (G.format('northwest-arkansas'), 'Fayetteville and Northwest Arkansas'), ('/oklahoma-events/tulsa/best-christmas-activities', 'Tulsa')],
         faq_events=['van-burens-christmas-at-the-parks-ar', 'van-buren-christmas-parade-ar', 'holiday-in-whoville-van-buren-ar',
                     'holiday-express-train-at-creekmore-park-fort-smith-ar', 'fort-smith-public-library-24th-annual-holiday-open-house-ar', 'river-valley-community-band-christmas-concert-fort-smith-ar'],
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in Fort Smith and Van Buren is below; '
                     '<a href="' + G.format('northwest-arkansas') + '">Fayetteville and Northwest Arkansas</a> is an hour up I-49, and the rest of the state is in our '
                     '<a href="' + STATE + '">Arkansas Christmas events guide</a>.</p>'))

LEDE = ('Fort Smith and Van Buren face each other across the Arkansas River, and their Christmas is mostly free and close to home. '
        'Van Buren lights Freedom Park downtown and Peer Park through New Year&rsquo;s Day, carrying on the display Richard Hodo gave the city, and on December 12 its merchants turn historic Main Street into Holiday in Whoville before the evening parade. '
        'Across the river, Fort Smith Parks runs a little train around Creekmore Park six nights a week, the Main Library holds its 24th Holiday Open House, and Central Mall keeps Santa in Center Court to Christmas Eve, with a sensory-friendly hour on December 15. '
        'We checked every event on its host&rsquo;s own page.')
WHO = [('With our kids', 'Holiday in Whoville on Van Buren&rsquo;s Main Street, then the <a href="/christmas-events/van-buren-christmas-parade-ar">Christmas Parade</a> at 6.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/fort-smith-public-library-24th-annual-holiday-open-house-ar">library&rsquo;s Holiday Open House</a> on a Sunday afternoon, music and crafts for every age.'),
       ('Just the two of us', 'A slow evening walk through <a href="/christmas-events/van-burens-christmas-at-the-parks-ar">Christmas at the Parks</a>, past the Freedom Christmas Tree.')]
HOW_H = 'How we&rsquo;d plan a Fort Smith Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a side of the river</a></strong>. Downtown Van Buren and Freedom Park sit just across the Arkansas River from Creekmore Park and Central Mall in Fort Smith, so one evening can take in both.',
       '<strong>Book the Santa visits.</strong> Central Mall reserves its photo times, the pajama party and the sensory-friendly hour online; the library days and the band concert need nothing but the drive.',
       '<strong>Save a weeknight for the lights.</strong> Christmas at the Parks stays up to January 1, and the Creekmore Park train runs Monday to Saturday from 5:30, so neither needs a weekend.']
BIG_P = 'Twelve we would plan a river valley December around, from the Van Buren parks to the Fort Smith library. Every date comes from the host; open a card for hours, prices and our note.'
FOUND_WHERE = 'in Fort Smith and Van Buren'
DAYS_H = 'Our Christmas days around Fort Smith, three ways'
DAYS_P = 'Whoville and a parade with our kids, a Sunday of music and the library with the whole family, and the park lights for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Whoville by day, a parade at night', lede='Saturday, December 12, Van Buren and Fort Smith.',
      stops=[('10 am', 'holiday-in-whoville-van-buren-ar', 'Holiday in Whoville', 'Historic Main Street in Van Buren, 10 am to 3 pm.'),
             ('5:30 pm', 'holiday-express-train-at-creekmore-park-fort-smith-ar', 'Holiday Express at Creekmore Park', 'A short train loop past the park&rsquo;s lights; it runs Monday to Saturday.'),
             ('6 pm', 'van-buren-christmas-parade-ar', 'Van Buren Christmas Parade', 'Back on Main Street, free; the street is closed to cars.')],
      x=f'Rather stay in Fort Smith? <a href="#{cid("photos-with-santa-at-central-mall-fort-smith-ar")}" data-card="">Santa at Central Mall</a> takes reserved photo times in Center Court.'),
 dict(k='family', who='With the whole family', ti='The library open house and a band concert', lede='Sunday, December 13, Fort Smith.',
      stops=[('1 pm', 'fort-smith-public-library-24th-annual-holiday-open-house-ar', 'Holiday Open House', 'The Main Library on Rogers Avenue, 1 to 5 pm, free: music, crafts, games and stories.'),
             ('3 pm', 'river-valley-community-band-christmas-concert-fort-smith-ar', 'River Valley Community Band', 'Free at the Southside High School auditorium, with Western Arkansas Ballet dancing The Nutcracker Suite.')],
      x=f'A school-day morning instead? <a href="#{cid("candy-canes-and-gingerbread-lanes-fort-smith-ar")}" data-card="">Candy Canes and Gingerbread Lanes</a> is free for little ones on Friday, December 18.'),
 dict(k='couple', who='Just the two of us', ti='The parks after dark', lede='An evening before January 1, Van Buren. We&rsquo;d book the sitter early.',
      stops=[('After dark', 'van-burens-christmas-at-the-parks-ar', 'Christmas at the Parks', 'Walk Freedom Park downtown, where the 40-foot Freedom Christmas Tree&rsquo;s lights dance to music, then drive over to Peer Park.')],
      x=f'Across the river? The <a href="#{cid("holiday-express-train-at-creekmore-park-fort-smith-ar")}" data-card="">Creekmore Park train</a> runs until 8:30 pm, Monday to Saturday.'),
]
TR_H = 'Christmas train rides near Fort Smith'
TR_P = 'The Arkansas and Missouri Railroad&rsquo;s Holiday Express ran from Van Buren in early December; this month it leaves from Springdale, about an hour north. Fort Smith Parks&rsquo; little Creekmore Park train runs to December 26.'
TRAINS = trains('Santa trains near Fort Smith', [TRAIN_ROWS['springdale'], TRAIN_ROWS['vanburen']], 'The Holiday Express from Springdale this month; the Van Buren ride page has next year&rsquo;s details.')
BREAK_H = 'Things to do in Fort Smith with kids December 26 to 30, 2026'
BREAK_P = 'Christmas at the Parks stays lit in Van Buren to January 1, the Creekmore Park train makes its last run on December 26, and the Main Library counts down to a Noon Year&rsquo;s Eve on December 31.'
BREAK = [('December 26 to 31', [('van-burens-christmas-at-the-parks-ar', 'Freedom Park and Peer Park to January 1.'),
                                 ('holiday-express-train-at-creekmore-park-fort-smith-ar', 'December 26 is the last night.'),
                                 ('noon-years-eve-at-the-main-library-fort-smith-ar', 'Thursday, December 31, 11:30 am.')])]
CALM_P = 'Central Mall sets aside an hour for a sensory-friendly Santa, and the Dallas Street library branch keeps a drop-in card craft out all month.'
CALM = [('Sensory friendly', [('santa-cares-sensory-friendly-santa-visit-fort-smith-ar', 'the mall plans it for guests of all ages and abilities.')]),
        ('Small and short', [('christmas-card-craft-fort-smith-ar', 'a drop-in craft table, no set session.'),
                             ('december-crafts-and-cookies-day-fort-smith-ar', 'stop in any time that day, free.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Fort Smith and Van Buren',
            lede='The river towns keep a Christmas built by their parks departments, merchants and library, and one family&rsquo;s gift of lights.',
            steps=[('Van Buren', 'Christmas at the Parks', 'The display carries on Richard Hodo&rsquo;s Christmas lights, which he donated to the city.'),
                   ('Main Street', 'Holiday in Whoville', 'The Old Town Merchants Association themes the street and the parade around Whoville this year.'),
                   ('Fort Smith', 'The library open house', 'The Fort Smith Public Library holds its 24th annual Holiday Open House at the Main Library.'),
                   ('2026', 'This year', 'Fort Smith Parks runs its Holiday Express around Creekmore Park from November 30 to December 26.')],
            today=[('Christmas at the Parks', 'Van Buren, to January 1.'), ('Holiday Express at Creekmore Park', 'Fort Smith, Monday to Saturday to December 26.'),
                   ('Van Buren Christmas Parade', 'Saturday, December 12, 6 pm.'), ('Holiday Open House', 'Main Library, Sunday, December 13.'),
                   ('Santa at Central Mall', 'Center Court, to December 24.')],
            kid='At Freedom Park, stand under the 40-foot Freedom Christmas Tree when the music starts and watch its lights move with the song.')
HIST_FAQ = [('When is Christmas at the Parks in Van Buren?', 'From November 20, 2026 to January 1, 2027, at Freedom Park downtown and Dr. Louis Peer Memorial Park. Freedom Park is a walk-through display built around a 40-foot tree with lights that dance to music. The city lists no price.'),
            ('When is the Van Buren Christmas Parade?', 'Saturday, December 12, 2026, at 6 pm on historic Main Street, free to attend; Holiday in Whoville fills Main Street the same day from 10 am to 3 pm.'),
            ('Which towns does this guide cover?', 'Fort Smith and Van Buren. Fayetteville, Springdale, Rogers and Bentonville have their own guide, and Hot Springs, Jonesboro and the rest of the state are on our Arkansas guide.'),
            ('Is there a Christmas train near Fort Smith?', 'Fort Smith Parks runs the Holiday Express around Creekmore Park, Monday to Saturday from 5:30 to 8:30 pm through December 26 (not December 24 or 25). The Arkansas and Missouri Railroad&rsquo;s Holiday Express ran from Van Buren in early December and leaves from Springdale this month.')]
EXTRA_SQL = []
