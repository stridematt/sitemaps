from ev_tn_all import pick
from reg_tn_base import TN, G, NASHVILLE, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# Clarksville (Tennessee pass 3, Dec 10 2026; docs/tennessee-regions.md "Pass 3"). Matt approved a guide of its own at 18:43.
# After the Dec 10 evening host recheck the city has 7 cards (3 free) from December 11: D1 had 15 live Clarksville event pages,
# of which the parade, Noel Night, the tree lighting, the Gingerbuild, Spiritfest and the APSU showcase are over, the Polar
# Express listing was dropped on Dec 9 (no Clarksville showing confirmed), and the Christmas Light Run's host page says
# registration closed December 8. Visit Clarksville answers a plain fetch with 403, so its five listings were read in our own
# browser tab. Under the 12-card line: built because Matt decided it, for the Clarksville town page (597 impressions, 12 clicks
# at 8.9 in 28 days).
E = pick('cv'); cid = cid_for(E)
CV = G.format('clarksville')

# Search Console (GW, 28 days to Dec 10 2026): "clarksville christmas parade 2026" (261 at 9.9) and its variants (about 600
# together) go to the Lighted Christmas Parade page, over for 2026. Christmas on the Cumberland keeps its own page (7.2 with
# clicks on the state guide's numbers), so it stays out of the description (guideSkip). The guide leads with the Drive Thru
# Christmas Light Show at the speedway; the weekend page with the Snowflake Special at the Customs House Museum.
R = dict(TN, key='clarksville-area', lat=36.53, lng=-87.36, path=CV, name='Clarksville',
         short='Clarksville', say='Clarksville', **{'in': 'in Clarksville'},
         h1='Christmas Events in Clarksville, TN for Kids, Families and Couples (2026)',
         seo_title='Clarksville, TN Christmas Events 2026: Light Show, Santa, Museum',
         seo_desc='Christmas in Clarksville for kids: the drive thru light show, model trains at the Customs House Museum, Fort Defiance and a free movie night.',
         towns=['Clarksville'],
         picks=['drive-thru-christmas-light-show-clarksville-tn', 'christmas-on-the-cumberland-clarksville-tn', 'the-snowflake-special-experience-clarksville-tn',
                'a-19th-century-christmas-clarksville-tn', 'a-christmas-of-kindness-sensory-friendly-visit-with-santa-clarksville-tn',
                'live-ice-sculpting-and-movie-night-clarksville-tn', 'cirque-musica-holiday-wonderland-clarksville-tn'],
         nb=[(STATE, 'Tennessee'), (NASHVILLE, 'Nashville'), ('/kentucky-events/bowling-green/best-christmas-activities', 'Bowling Green, Kentucky')],
         faq_events=['drive-thru-christmas-light-show-clarksville-tn', 'christmas-on-the-cumberland-clarksville-tn', 'the-snowflake-special-experience-clarksville-tn',
                     'a-19th-century-christmas-clarksville-tn', 'a-christmas-of-kindness-sensory-friendly-visit-with-santa-clarksville-tn', 'live-ice-sculpting-and-movie-night-clarksville-tn'],
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in Clarksville is below; '
                     '<a href="' + NASHVILLE + '">Nashville</a> is about an hour southeast, and Chattanooga and the rest of the state are in our '
                     '<a href="' + STATE + '">Tennessee Christmas events guide</a>.</p>'))

LEDE = ('Clarksville does its Christmas big and close to the river. More than a million lights line McGregor Park and the Cumberland Riverwalk every night into January, free, and out at the speedway the Drive Thru Christmas Light Show takes a carload of seven for one price until January 2. '
        'On December 12 the Customs House Museum runs its model trains for the Snowflake Special, and Fort Defiance shows how the town kept Christmas in the 1860s; on December 21, Downtown Commons screens The Polar Express while an ice sculptor carves. '
        'Every event here was checked on its host&rsquo;s own page, and the parade, Noel Night and the other early December nights that are already over are off the page.')
WHO = [('With our kids', 'The <a href="/christmas-events/the-snowflake-special-experience-clarksville-tn">Snowflake Special</a> at the Customs House Museum: model trains, a story, a craft and a visit from Santa.'),
       ('With the grandparents and cousins', 'One carload through the <a href="/christmas-events/drive-thru-christmas-light-show-clarksville-tn">Drive Thru Christmas Light Show</a> at the speedway, everyone in their seats.'),
       ('Just the two of us', 'A slow walk along the Riverwalk at <a href="/christmas-events/christmas-on-the-cumberland-clarksville-tn">Christmas on the Cumberland</a> on a weeknight.')]
HOW_H = 'How we&rsquo;d plan a Clarksville Christmas with this guide'
HOW = ['<strong><a href="#find">Book Saturday, December 12 first.</a></strong> The Snowflake Special and A 19th Century Christmas are both that day and both need a ticket or a sign-up ahead.',
       '<strong>Open a card</strong> for its times, cost, ages, a map and our note. Free means the host says free; &ldquo;no price listed&rdquo; means the host did not say.',
       '<strong>Keep the lights for any night.</strong> The Riverwalk and the speedway show both run every evening into January, so they fit around school nights as easily as weekends.']
BIG_P = 'Seven we would plan a Clarksville December around, from the speedway lights to a movie night downtown. The dates come from each host; open a card for prices and our note.'
FOUND_WHERE = 'in Clarksville'
DAYS_H = 'Our Christmas days in Clarksville, three ways'
DAYS_P = 'Model trains and an 1860s Christmas with our kids, the lights with the whole family, and the Riverwalk for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Model trains, an old-fashioned Christmas, then the lights', lede='Saturday, December 12, Clarksville.',
      stops=[('10:30 am', 'the-snowflake-special-experience-clarksville-tn', 'The Snowflake Special', 'The Customs House Museum&rsquo;s model trains, a story and a craft for ages 3 to 12; $8 a child.'),
             ('3 pm', 'a-19th-century-christmas-clarksville-tn', 'A 19th Century Christmas', 'Fort Defiance, 3 to 4:30; $10, sign up with the city first.'),
             ('After dark', 'christmas-on-the-cumberland-clarksville-tn', 'Christmas on the Cumberland', 'Free, along the Riverwalk at McGregor Park.')],
      x=f'Rather stay in the car? The <a href="#{cid("drive-thru-christmas-light-show-clarksville-tn")}" data-card="">Drive Thru Christmas Light Show</a> is one price a carload.'),
 dict(k='family', who='With the whole family', ti='A carload through the lights', lede='Any evening to January 2, Clarksville Speedway.',
      stops=[('5:30 pm', 'drive-thru-christmas-light-show-clarksville-tn', 'Drive Thru Christmas Light Show', '$30.08 a carload of seven or fewer, plus taxes and card fees; open until 9 Sunday to Thursday, 10 on Fridays and Saturdays.'),
             ('After', 'christmas-on-the-cumberland-clarksville-tn', 'Christmas on the Cumberland', 'Then a free walk by the river to finish the night.')],
      x=f'On Monday, December 21? <a href="#{cid("live-ice-sculpting-and-movie-night-clarksville-tn")}" data-card="">The Polar Express at Downtown Commons</a> is free at 6, with an ice sculptor at work.'),
 dict(k='couple', who='Just the two of us', ti='A circus night, then the Riverwalk', lede='Friday, December 11, downtown Clarksville. We&rsquo;d book the sitter early.',
      stops=[('7 pm', 'cirque-musica-holiday-wonderland-clarksville-tn', 'Cirque Musica Holiday Wonderland', 'Acrobats and aerialists set to holiday music at F&amp;M Bank Arena; doors at 6.'),
             ('After', 'christmas-on-the-cumberland-clarksville-tn', 'Christmas on the Cumberland', 'A short drive to McGregor Park for the lights.')],
      x=f'For a family that needs a quieter Santa, <a href="#{cid("a-christmas-of-kindness-sensory-friendly-visit-with-santa-clarksville-tn")}" data-card="">A Christmas of Kindness</a> is sensory friendly, on December 14.'),
]
TR_H = 'Christmas train rides near Clarksville'
TR_P = 'Nashville&rsquo;s Santa Express is sold out for 2026. The Tennessee Valley Railroad Museum&rsquo;s trains in and near Chattanooga still had seats when we checked; each ride page has the details.'
TRAINS = trains(['hiwassee', 'lights'], ['nash'], 'Both from the Tennessee Valley Railroad Museum, in and near Chattanooga.')
BREAK_H = 'Things to do in Clarksville with kids December 26 to 30, 2026'
BREAK_P = 'Both light shows keep going after Christmas: the Riverwalk lights and the speedway drive through to January 2.'
BREAK = auto_break(E)
CALM_P = 'A Christmas of Kindness is a sensory friendly visit with Santa, and the speedway lights are seen from your own car.'
CALM = [('Sensory friendly', [('a-christmas-of-kindness-sensory-friendly-visit-with-santa-clarksville-tn', 'a quieter Santa visit, free, registration required.')]),
        ('From the car', [('drive-thru-christmas-light-show-clarksville-tn', 'a drive through show at the speedway.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Clarksville',
            lede='Clarksville&rsquo;s Christmas leans on its river and its history: a Riverwalk of lights, a fort from the 1860s and a museum in the old customs house.',
            steps=[('The Riverwalk', 'Christmas on the Cumberland', 'More than a million lights along McGregor Park and the Cumberland Riverwalk, free every night.'),
                   ('Fort Defiance', 'A 19th Century Christmas', 'The interpretive center shows how Clarksville celebrated Christmas during the Civil War era.'),
                   ('Customs House Museum', 'The Snowflake Special', 'Model trains, a holiday story and a keepsake sleigh bell for every child with a ticket.'),
                   ('2026', 'This year', 'Downtown Commons pairs The Polar Express with a live ice sculptor on December 21.')],
            today=[('Christmas on the Cumberland', 'Nightly to January 2, 2027.'), ('Drive Thru Christmas Light Show', 'Clarksville Speedway, nightly to January 2.'),
                   ('The Snowflake Special', 'Customs House Museum, Saturday, December 12.'), ('A 19th Century Christmas', 'Fort Defiance, Saturday, December 12.'),
                   ('Live Ice Sculpting and Movie Night', 'Downtown Commons, Monday, December 21.')],
            kid='At the Snowflake Special, listen for the sleigh bell you take home and see if you can hear one on the model trains too.')
HIST_FAQ = [('When is the Drive Thru Christmas Light Show in Clarksville?', 'Nightly from November 24, 2026 to January 2, 2027 at the Clarksville Speedway and Fairgrounds, 5:30 to 9 pm Sunday to Thursday and 5:30 to 10 pm on Fridays, Saturdays and holidays, with shorter hours, 5:30 to 8, from December 27 to 30. It is $30.08 a carload of seven or fewer, plus taxes and card fees.'),
            ('Is Christmas on the Cumberland free?', 'Yes, the city lists it as free. More than a million lights line McGregor Park and the Cumberland Riverwalk nightly to January 2, 2027, weather permitting.'),
            ('Which areas does this guide cover?', 'Clarksville. Nashville and its suburbs have their own guide, and Chattanooga, the Tri-Cities and the rest of the state are on our Tennessee guide.'),
            ('Is there a Christmas train near Clarksville?', 'Nashville&rsquo;s Santa Express is sold out for 2026. The Tennessee Valley Railroad Museum runs Santa&rsquo;s Hiwassee Holiday from Delano to December 22 and the Holiday Lights Train in Chattanooga after Christmas. Our Tennessee train guide has every ride.')]
EXTRA_SQL = []
