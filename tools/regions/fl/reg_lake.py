from ev_fl_all import pick
from reg_fl_base import FL, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('lake-county'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): parades lead ("leesburg christmas parade 2026" 341 impressions, Winter Garden
# 95, Mount Dora 42, Tavares 23, Eustis 14), then the light-ups that are already over (Light Up Lady Lake, Light Up the
# Villages, Light Up Mount Dora, Light Up Clermont). Leesburg's festival and parade on December 12 is still to come and its
# event page does not rank, so the guide leads with it; the weekend page leads with Groveland's parade. The light-up event
# pages that win with clicks stay out of the description (guideSkip in wk-cities/lake-county-fl.js).
R = dict(FL, key='lake-county', lat=28.72, lng=-81.80, path=G.format('lake-county'), name='Clermont and Lake County',
         short='Lake County', say='Clermont and Lake County', **{'in': 'in Clermont and Lake County'},
         h1='Christmas Events in Clermont and Lake County for Kids, Families and Couples (2026)',
         seo_title='Lake County FL Christmas Events 2026: Leesburg, Clermont, Eustis',
         seo_desc='Christmas events in Lake County: the Leesburg Christmas Festival and parade, Holly Jolly in The Villages and parades in Groveland and Eustis, each checked.',
         towns=['Clermont', 'Minneola', 'Groveland', 'Winter Garden', 'Leesburg', 'Eustis', 'Tavares', 'Umatilla', 'The Villages', 'Fruitland Park'],
         picks=['leesburg-christmas-festival-and-59th-annual-christmas-parade-fl', 'every-christmas-story-ever-told-and-then-some-leesburg-fl',
                'holly-jolly-arts-and-crafts-festival-the-villages-fl', 'groveland-35th-annual-christmas-parade-fl', '51st-annual-cracker-christmas-parade-and-festival-in-umatilla-fl',
                'moonlight-christmas-parade-and-santas-workshop-in-minneola-fl', 'festive-friday-in-ferran-eustis-fl', 'winter-fest-and-christmas-parade-at-carver-park-eustis-fl',
                'the-nutcracker-suite-by-orlando-dance-conservatory-winter-garden-fl', 'in-his-name-we-dance-winter-garden-fl',
                '2nd-friday-block-party-and-tree-lighting-at-lake-david-park-groveland-fl', 'fruitland-park-hometown-christmas-fl'],
         nb=nb('lake-county'),
         faq_events=['leesburg-christmas-festival-and-59th-annual-christmas-parade-fl', 'every-christmas-story-ever-told-and-then-some-leesburg-fl',
                     'holly-jolly-arts-and-crafts-festival-the-villages-fl', 'groveland-35th-annual-christmas-parade-fl', 'festive-friday-in-ferran-eustis-fl',
                     'winter-fest-and-christmas-parade-at-carver-park-eustis-fl'])

LEDE = ('Lake County saves its biggest Christmas day for Saturday, December 12. Umatilla&rsquo;s Cracker Christmas Parade starts the morning, Groveland parades at 10, '
        'Leesburg opens an ice rink and snow slide downtown at 1 pm before its 59th parade, and Minneola&rsquo;s Moonlight Parade ends the night. '
        'The Villages has a free arts and crafts weekend, Eustis has two free family nights, and the Melon Patch Players stage a Christmas comedy in Leesburg. '
        'Each listing was checked against its host&rsquo;s own page; nothing already over is on it.')
WHO = [('With our kids', 'The free <a href="/christmas-events/festive-friday-in-ferran-eustis-fl">Festive Friday in Ferran Park</a> in Eustis: The Grinch on a big screen, a trackless train and Santa on the bandshell.'),
       ('With the grandparents and cousins', 'An afternoon at the <a href="/christmas-events/leesburg-christmas-festival-and-59th-annual-christmas-parade-fl">Leesburg Christmas Festival</a>, then a curb on Main Street for the 6 pm parade.'),
       ('Just the two of us', '<a href="/christmas-events/every-christmas-story-ever-told-and-then-some-leesburg-fl">Every Christmas Story Ever Told</a> at the Melon Patch Theatre on West Main Street in Leesburg.')]
HOW_H = 'How we&rsquo;d plan a Lake County Christmas with this guide'
HOW = ['<strong><a href="#find">Narrow it by town</a></strong>. South Lake (Clermont, Minneola, Groveland) and Winter Garden sit together on State Road 50; Leesburg, Eustis, Tavares and Umatilla are up the lakes; The Villages is north.',
       '<strong>Open any card</strong> for times, price, ages and a map, our parents&rsquo; note and a calendar button.',
       '<strong>Pick one Saturday.</strong> Four of the parades fall on December 12, so choose a morning one and an evening one in towns close together.']
BIG_P = 'The twelve we would build a Lake County December on, from the Leesburg parade to the Garden Theatre. Every date matches its host&rsquo;s page; tap a card for prices and our note.'
FOUND_WHERE = 'in Clermont, Minneola, Groveland, Winter Garden, Leesburg, Eustis, Tavares, Umatilla and The Villages'
DAYS_H = 'Our three Lake County Christmas days'
DAYS_P = 'Two Saturdays and a show night: south Lake and Winter Garden with our kids, Leesburg with the whole family, and the theater for the two of us. Each linked stop opens its card.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A morning parade and a cookie class', lede='Saturday, December 12, Groveland and Winter Garden.',
      stops=[('10 am', 'groveland-35th-annual-christmas-parade-fl', 'Groveland Christmas Parade', 'The 35th parade, at Lake David Park, 10 am to noon.'),
             ('1 pm', 'holiday-cookie-decorating-winter-garden-fl', 'Holiday Cookie Decorating', 'Free at the Horizon West library for ages 6 to 12; register first.')],
      x=f'Staying out late? The <a href="#{cid("moonlight-christmas-parade-and-santas-workshop-in-minneola-fl")}" data-card="">Moonlight Christmas Parade</a> in Minneola starts at 6 that evening.'),
 dict(k='family', who='With the whole family', ti='Snow slide, skating and the Leesburg parade', lede='Saturday, December 12, downtown Leesburg.',
      stops=[('1 pm', 'leesburg-christmas-festival-and-59th-annual-christmas-parade-fl', 'Leesburg Christmas Festival', 'Ice skating, a snow slide and Santa in Towne Square.'),
             ('6 pm', '', 'The 59th Leesburg Christmas Parade', 'Along Main Street; this year&rsquo;s theme is Let It Snow.')],
      x=f'Prefer a slower day? The <a href="#{cid("holly-jolly-arts-and-crafts-festival-the-villages-fl")}" data-card="">Holly Jolly Arts and Crafts Festival</a> in The Villages is free, 10 to 5 both days.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas comedy on Main Street', lede='Friday, December 18, Leesburg.',
      stops=[('7 pm', 'every-christmas-story-ever-told-and-then-some-leesburg-fl', 'Every Christmas Story Ever Told (And Then Some)', 'Melon Patch Players; $25 adults.'),
             ('After', '', 'A late dinner downtown', 'The theatre is at 122 West Main Street in historic downtown Leesburg.')],
      x=f'Rather ballet? <a href="#{cid("the-nutcracker-suite-by-orlando-dance-conservatory-winter-garden-fl")}" data-card="">The Nutcracker Suite</a> is on December 19 at 6 pm in Horizon West.'),
]
TR_H = 'Christmas trains near Lake County'
TR_P = 'Lake County has two railroad stops of its own: the Orange Blossom Cannonball in Tavares and the small railroad museum in the Winter Garden depot. Check their pages for December dates.'
TRAINS = trains([TRAIN_ROWS['tavares'], TRAIN_ROWS['wgarden'], TRAIN_ROWS['sebring']], 'The Orange Blossom Cannonball in Tavares, the Central Florida Railroad Museum in Winter Garden and the Santa Express in Sebring.')
BREAK_H = 'Things to do in Lake County with kids December 26 to 30, 2026'
BREAK_P = 'The parades and festivals are all before Christmas here; the library programs pick up again after the holiday.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the libraries in Clermont, Minneola, Groveland and Tavares run short Santa storytimes and holiday crafts.'
CALM = auto_calm(E)
NEAR = nb('lake-county')
HIST = dict(h='The story of Christmas in Lake County',
            lede='Lake County&rsquo;s small towns have been lining their main streets for Christmas parades for decades, and several are counting.',
            steps=[('51 years', 'The Cracker Christmas Parade', 'Umatilla&rsquo;s parade and festival reaches its 51st year in 2026.'),
                   ('59 years', 'The Leesburg Christmas Parade', 'Leesburg holds its 59th parade on Main Street after an afternoon festival in Towne Square.'),
                   ('35 years', 'The Groveland parade', 'Groveland&rsquo;s 35th Christmas parade starts at Lake David Park, the morning after its tree lighting.'),
                   ('2026', 'This year', 'Minneola holds its 9th Moonlight Christmas Parade on South Main Avenue, with Santa&rsquo;s Workshop after.')],
            today=[('Leesburg Christmas Festival and parade', 'Saturday, December 12.'), ('Holly Jolly Arts and Crafts Festival', 'The Villages, December 12 and 13.'),
                   ('Every Christmas Story Ever Told', 'Leesburg, weekends to December 20.'), ('Winter Fest and Christmas Parade', 'Eustis, December 19.'),
                   ('The Nutcracker Suite', 'Horizon West, December 19.')],
            kid='At Minneola&rsquo;s Moonlight Parade, the city asks everyone watching to bring an unwrapped toy for Santa&rsquo;s sleigh.')
HIST_FAQ = [('When is the Leesburg Christmas parade in 2026?', 'Saturday, December 12, 2026. The festival opens at 1 pm in Towne Square in historic downtown Leesburg, with an ice rink, a snow slide and Santa, and the 59th parade starts at 6 pm along Main Street.'),
            ('What is on in The Villages at Christmas?', 'The Holly Jolly Arts and Crafts Festival fills Lake Sumter Landing Market Square on December 12 and 13, 10 am to 5 pm, with free admission, and Wildwood has Cookies with Santa on December 18.'),
            ('Which towns does this guide cover?', 'Clermont, Minneola, Groveland, Leesburg, Eustis, Tavares, Mount Dora, Umatilla and Fruitland Park in Lake County, plus Winter Garden and Windermere next door and The Villages, Lady Lake and Wildwood to the north. Orlando has its own guide.'),
            ('What is free at Christmas in Lake County?', 'Festive Friday in Ferran Park and Winter Fest at Carver Park in Eustis, the Holly Jolly festival in The Villages, Cookies with Santa in Tavares and Wildwood, and the cookie class at the Horizon West library are free.')]
EXTRA_SQL = []
