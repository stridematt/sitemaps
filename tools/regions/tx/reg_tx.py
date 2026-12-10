import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fin'))
from ev_fin import pick
from reg_tx2_base import TX, G, STATE, NAMES, CITY, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The Texas state guide (Dec 10 2026, state autopilot, the finish; docs/texas-regions.md): the towns no city or region guide
# reaches (Abilene and Clyde, San Angelo, Midland and Odessa, Wichita Falls, Denison, Tyler, Longview and Marshall, Nacogdoches,
# Beaumont, Port Arthur and Orange, Victoria, the Coastal Bend around Rockport and Portland, the Rio Grande Valley, Laredo,
# Bryan and College Station, Huntsville, Lubbock and Amarillo), plus the lead events of the Texas region guides.
E = pick('texas')
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide queries are mostly trains ("polar express galveston", "polar express
# palestine texas", the Grapevine train), which belong to the ride pages, and /christmas-events/texas had 383 impressions (9
# clicks). The towns this page takes in are searched by town: Longview 899 impressions, Lubbock 812, Amarillo 695, Harlingen 677,
# San Angelo 519, Wichita Falls 378, Abilene 334, Tyler 323, Midland 276. By event, Christmas in the Park in College Station (2,780
# impressions, 22 clicks at 8.1), the Tyler Nutcracker (970, 12 clicks at 5.4), Carol of Lights in Lubbock and the region guides'
# leads win on their own pages and stay out of the description (guideSkip), and every parade is left out. The guide leads with
# the Concho Christmas Celebration in San Angelo (its page sits at 8.5), the weekend page with Starbright Village in Odessa.
NAV = dict(G=G, state='Texas',
           regions=[('dallas', 'Dallas and Fort Worth', 'Dallas, Fort Worth and Plano, with five region guides for the suburbs around them',
                     [('fort-worth', 'Fort Worth'), ('plano', 'Plano'), ('mid-cities', NAMES['mid-cities']), ('frisco-mckinney', NAMES['frisco-mckinney']),
                      ('denton-lewisville', NAMES['denton-lewisville']), ('rockwall-garland', NAMES['rockwall-garland']), ('waxahachie-cedar-hill', NAMES['waxahachie-cedar-hill'])]),
                    ('houston', 'Houston', 'Houston, then The Woodlands, Katy and Spring to the north and west, and Galveston, Pearland and Sugar Land to the south',
                     [('woodlands-katy', NAMES['woodlands-katy']), ('galveston-pearland', NAMES['galveston-pearland'])]),
                    ('austin', 'Austin', 'Austin, then Round Rock, Georgetown, Cedar Park, Hutto and Lakeway to the north',
                     [('round-rock-georgetown', NAMES['round-rock-georgetown'])]),
                    ('san-antonio', 'San Antonio', 'San Antonio, then New Braunfels, Gruene, San Marcos, Kyle, Seguin and Boerne in the Hill Country',
                     [('new-braunfels-san-marcos', NAMES['new-braunfels-san-marcos'])]),
                    ('waco-killeen', 'Waco, Temple and Killeen', 'Waco, Woodway, Salado, Temple, Killeen, Harker Heights, Gatesville and Cameron', []),
                    ('corpus-christi', 'Corpus Christi', 'Corpus Christi and the Coastal Bend', []),
                    ('el-paso', 'El Paso', 'El Paso and far West Texas', [])],
           here=['San Angelo', 'Abilene', 'Midland', 'Odessa', 'Wichita Falls', 'Denison', 'Tyler', 'Longview', 'Marshall', 'Beaumont', 'Port Arthur', 'Victoria', 'Rockport', 'McAllen', 'Brownsville', 'Laredo', 'College Station', 'Lubbock', 'Amarillo'],
           here_name='West, East and South Texas, from San Angelo to the Valley',
           weekend=STATE + '/this-weekend',
           intro='Rally splits Texas into eight city guides, ten region guides and this page. Pick your part of the state: each guide has every event we checked there, suburbs included.',
           foot='')
R = dict(TX, key='texas', lat=31.0, lng=-99.0, path=STATE, name='Texas',
         short='Texas', say='Texas', around='across Texas', area='Texas', state=True, nav=NAV, **{'in': 'in Texas'},
         h1='Christmas Events in Texas for Kids, Families and Couples (2026): San Angelo, Midland, Tyler and Every City and Region Guide',
         seo_title='Texas Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Texas: the Concho Christmas Celebration in San Angelo, Starbright Village in Odessa, Christmas at the Farm near Abilene and every guide.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our city guides cover <a href="' + CITY['dallas'] + '">Dallas</a>, <a href="' + CITY['fort-worth'] + '">Fort Worth</a>, '
                     '<a href="' + CITY['houston'] + '">Houston</a>, <a href="' + CITY['austin'] + '">Austin</a>, <a href="' + CITY['san-antonio'] + '">San Antonio</a>, <a href="' + CITY['plano'] + '">Plano</a>, '
                     '<a href="' + CITY['corpus-christi'] + '">Corpus Christi</a> and <a href="' + CITY['el-paso'] + '">El Paso</a>, and our region guides the suburbs around them, from '
                     '<a href="' + G.format('woodlands-katy') + '">The Woodlands</a> to <a href="' + G.format('new-braunfels-san-marcos') + '">New Braunfels</a> and <a href="' + G.format('waco-killeen') + '">Waco</a>.</p>'),
         towns=['San Angelo', 'Abilene', 'Midland', 'Odessa', 'Wichita Falls', 'Denison', 'Tyler', 'Longview', 'Marshall', 'Nacogdoches', 'Beaumont', 'Port Arthur', 'Victoria', 'Rockport', 'Portland', 'McAllen', 'Brownsville', 'Laredo', 'College Station', 'Huntsville'],
         picks=['concho-christmas-celebration-tour-of-lights-san-angelo-tx', 'starbright-village-at-mckinney-park-odessa-tx', 'christmas-at-the-farm-denton-tx',
                'christmas-celebration-at-the-abilene-zoo-tx', 'msu-burns-fantasy-of-lights-wichita-falls-tx', 'bright-a-season-of-lights-longview-tx',
                'denison-on-ice-tx', 'south-pole-illuminated-festival-mcallen-tx', 'christmas-on-the-beach-at-rockport-beach-tx',
                'wonderland-of-lights-in-downtown-marshall-tx', 'christmas-at-gaylord-texan-grapevine-tx', 'holiday-in-the-gardens-galveston-tx'],
         nb=[(CITY['dallas'], 'Dallas'), (CITY['houston'], 'Houston'), (CITY['austin'], 'Austin'), (CITY['san-antonio'], 'San Antonio'),
             (G.format('waco-killeen'), NAMES['waco-killeen']), (CITY['corpus-christi'], 'Corpus Christi')],
         faq_events=['concho-christmas-celebration-tour-of-lights-san-angelo-tx', 'starbright-village-at-mckinney-park-odessa-tx', 'christmas-at-the-farm-denton-tx',
                     'bright-a-season-of-lights-longview-tx', 'denison-on-ice-tx', 'msu-burns-fantasy-of-lights-wichita-falls-tx'])

LEDE = ('Beyond the big cities, a Texas December is a long drive between lit-up towns, and each one does its own thing. '
        'San Angelo lights a 2.5-mile drive along the Concho River every night to New Year&rsquo;s Eve, Odessa&rsquo;s Starbright Village in McKinney Park is free nightly to January 3, '
        'and Denton Valley Farms in Clyde, outside Abilene, runs Christmas at the Farm on select nights to December 22. In East Texas, Longview&rsquo;s Bright and Marshall&rsquo;s Wonderland of Lights fill the evenings; down south, McAllen&rsquo;s South Pole festival and Rockport&rsquo;s Christmas on the Beach run past the holiday. '
        'The biggest events from our region guides are here as well. Every listing was checked on the organizer&rsquo;s own site.')
WHO = [('With our kids', 'A free evening at <a href="/christmas-events/starbright-village-at-mckinney-park-odessa-tx">Starbright Village</a> in Odessa, with Santa Land on Friday and Saturday nights.'),
       ('With the grandparents and cousins', 'A slow drive along the river for the <a href="/christmas-events/concho-christmas-celebration-tour-of-lights-san-angelo-tx">Concho Christmas Celebration</a> in San Angelo.'),
       ('Just the two of us', 'An evening skate at <a href="/christmas-events/denison-on-ice-tx">Denison on Ice</a>, then the shop windows on Main Street.')]
HOW_H = 'How we&rsquo;d plan a Texas Christmas with this guide'
HOW = ['<strong>Use the region finder first.</strong> Dallas and Fort Worth, Houston, Austin, San Antonio, Central Texas, Corpus Christi and El Paso each have their own guides with every event we checked there; this page holds the rest of the state.',
       '<strong>Open a card before you drive</strong>. Texas distances are long, so each card has the hours, the price or the word free when the host says so, a map and our note.',
       '<strong>Plan around the nightly lights.</strong> San Angelo, Odessa, Wichita Falls, Longview, Marshall and McAllen all run light shows most nights through Christmas, so they fit any evening on a trip.']
BIG_P = 'Twelve we would cross Texas for, from the Concho River to the Gulf, with two of the biggest from our city regions. Every date matches the host&rsquo;s own page; open one for prices and our note.'
FOUND_WHERE = 'in San Angelo, Abilene, Clyde, Midland, Odessa, Wichita Falls, Denison, Tyler, Longview, Marshall, Nacogdoches, Beaumont, Port Arthur, Orange, Victoria, Rockport, Portland, McAllen, Brownsville, Laredo, College Station, Bryan, Huntsville, Lubbock and Amarillo, plus the biggest events of our region guides'
DAYS_H = 'Our perfect Christmas day across Texas, three ways'
DAYS_P = 'A West Texas Saturday with our kids, the Concho River with the whole family, and an East Texas evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A fun fest, then Starbright Village', lede='Saturday, December 12, Odessa.',
      stops=[('9 am', 'santas-fun-fest-at-grace-christian-fellowship-odessa-tx', 'Santa&rsquo;s Fun Fest', 'Free, at Grace Christian Fellowship.'),
             ('6 pm', 'santa-land-at-starbright-village-odessa-tx', 'Santa Land at Starbright Village', 'Free, 6 to 8 pm.'),
             ('After', 'starbright-village-at-mckinney-park-odessa-tx', 'Starbright Village at McKinney Park', 'Free, open to 10 pm.')],
      x=f'In Midland instead? <a href="#{cid("grinchfest-midland-tx")}" data-card="">Grinchfest</a> runs 11 am to 3 pm that day.'),
 dict(k='family', who='With the whole family', ti='Santa on the Santa Fe, then the river lights', lede='Saturday, December 12, San Angelo.',
      stops=[('10 am', 'santas-santa-fe-christmas-san-angelo-tx', 'Santa&rsquo;s Santa Fe Christmas', 'Meeting Santa is free, 10 am to 4 pm.'),
             ('6 pm', 'holly-days-san-angelo-tx', 'Holly Days', 'Free entry, 6 to 8 pm.'),
             ('After dark', 'concho-christmas-celebration-tour-of-lights-san-angelo-tx', 'Concho Christmas Celebration', 'The 2.5-mile drive along the river, nightly to December 31.')],
      x=f'Near Abilene? <a href="#{cid("christmas-at-the-farm-denton-tx")}" data-card="">Christmas at the Farm</a> in Clyde is open 4:30 to 9:30 pm that night.'),
 dict(k='couple', who='Just the two of us', ti='Pineywoods Christmas and a Nutcracker', lede='Saturday, December 12, Tyler. We&rsquo;d book the sitter early.',
      stops=[('2 pm', 'the-nutcracker-at-tyler-junior-college-tx', 'The Nutcracker at Tyler Junior College', 'Ticketed; a 2 pm and a 7 pm show.'),
             ('5 pm', 'a-pineywoods-christmas-tyler-tx', 'A Pineywoods Christmas', 'Free entrance, 5 to 9 pm.')],
      x=f'Further east? <a href="#{cid("wonderland-of-lights-in-downtown-marshall-tx")}" data-card="">Wonderland of Lights</a> in Marshall is lit 6 to 10 pm.'),
]
TR_H = 'Christmas train rides in Texas'
TR_P = 'Texas has Santa trains in every corner: The Polar Express in Palestine and Galveston, Santa&rsquo;s North Pole Express in Grapevine, Christmas at the Depot in Denison, the North Pole Flyer from Bertram and Santa&rsquo;s Railroad Wonderland in San Antonio.'
TRAINS = trains(['palestine', 'galveston', 'grapevine', 'denison', 'bertram', 'sanantonio'], 'Each ride&rsquo;s page has its dates, prices and seats.', ti='Santa trains across Texas')
BREAK_H = 'Things to do in Texas with kids December 26 to 30, 2026'
BREAK_P = 'The river lights in San Angelo, Starbright Village, Denison on Ice, Rockport&rsquo;s beach lights and McAllen&rsquo;s tree forest all run into the last week of the year.'
BREAK = auto_break(E)
CALM_P = 'The library programs in McAllen, Laredo, Odessa and Huntsville are short and small, a quieter pick for little ones.'
CALM = auto_calm(E)
NEAR = R['nb']
HIST = dict(h='The story of Christmas across Texas',
            lede='Texas towns far from the big cities each built their own December, from river lights to ice rinks on Main Street.',
            steps=[('The Concho River', 'Concho Christmas Celebration', 'San Angelo&rsquo;s Tour of Lights is a 2.5-mile drive along the Concho River, nightly from December 5 to December 31.'),
                   ('McKinney Park', 'Starbright Village', 'Odessa&rsquo;s light park is free and open nightly from December 4 to January 3, with Santa Land on Friday and Saturday nights.'),
                   ('Main Street', 'Denison on Ice', 'Denison on Ice, at 111 Main Street, is in its 11th season, open November 21 to January 3.'),
                   ('2026', 'This year', 'Rally now has eight city guides and ten region guides in Texas; this page keeps the towns between them and the biggest events from each region.')],
            today=[('Concho Christmas Celebration', 'San Angelo, nightly to December 31.'), ('Starbright Village', 'Odessa, nightly to January 3.'),
                   ('Christmas at the Farm', 'Clyde, near Abilene, select nights to December 22.'), ('Denison on Ice', 'Denison, to January 3.'),
                   ('South Pole Illuminated Festival', 'McAllen, to December 27.')],
            kid='At the Concho Christmas Celebration in San Angelo, 78 oversized Christmas cards line the drive. Count them from the back seat.')
HIST_FAQ = [('When is the Concho Christmas Celebration in San Angelo?', 'Nightly from Saturday, December 5 to Thursday, December 31, 2026, as a 2.5-mile drive along the Concho River, entering at Bryant Boulevard and 1st Street. Hours and admission are on the host&rsquo;s site.'),
            ('Is Starbright Village in Odessa free?', 'Yes. The host lists it as free, open nightly from 6 to 10 pm, December 4, 2026 to January 3, 2027, at McKinney Park.'),
            ('Which areas does this guide cover?', 'West Texas (San Angelo, Abilene, Midland, Odessa, Lubbock, Amarillo, Wichita Falls), North and East Texas (Denison, Tyler, Longview, Marshall, Nacogdoches), the Gulf Coast east and west (Beaumont, Port Arthur, Orange, Victoria, Rockport, Portland), South Texas (McAllen, Brownsville, Laredo) and Bryan, College Station and Huntsville.'),
            ('Is there a Christmas train in Texas?', 'Yes, several. The Polar Express runs from Palestine and from Galveston, Santa&rsquo;s North Pole Express from Grapevine, and the North Pole Flyer from Bertram. Each ride&rsquo;s page has the dates and seats.')]
EXTRA_SQL = []
