from ev_sc_all import pick
from reg_sc_base import SC, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('lc'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Charleston area is searched by town and by its parades and tree lightings.
# The Charleston town page had 359 impressions and its weekend page 1,090 (14 clicks at 11.9); Mount Pleasant 80, Goose Creek
# 126, Moncks Corner 169 (its weekend page 210), Summerville 53, North Charleston 109. By query: "summerville tree lighting
# 2026" 233 (past), "mount pleasant christmas parade 2026" 110, "summerville christmas parade 2026" 91, "goose creek christmas
# parade 2026" 84, "moncks corner christmas parade 2026" 57, "charleston christmas parade 2026" 51 (past), "hanahan christmas
# parade 2026" 34: parades are well over 14% of the area's impressions, so the guide is a parade guide (GUIDE_PARADE). The
# Holiday Festival of Lights' own page ranks (148 impressions, 5 clicks at 7.4) and keeps its search (guideSkip). The Mount
# Pleasant Christmas Light Parade's page sits at 8.2 (350 impressions, 3 clicks), so the guide may lead with it.
# "Charleston" leads the title; the guide leads with the Mount Pleasant parade (December 13), the weekend page with Aquarium Aglow.
R = dict(SC, key='lowcountry', lat=32.85, lng=-79.95, path=G.format('lowcountry'), name='Charleston and the Lowcountry',
         short='Charleston', say='Charleston and the Lowcountry', **{'in': 'in Charleston and the Lowcountry'},
         h1='Christmas Events in Charleston and the Lowcountry for Kids, Families and Couples (2026)',
         seo_title='Charleston Christmas Events 2026: Parades, Lights and Santa',
         seo_desc='Christmas events in Charleston, Mount Pleasant, Summerville and the Lowcountry: the Mount Pleasant Christmas Light Parade, Aquarium Aglow and free Santa visits, each checked.',
         towns=['Charleston', 'Mount Pleasant', 'North Charleston', 'Summerville', 'Goose Creek', 'Hanahan', 'Moncks Corner', 'Isle of Palms', 'Folly Beach', 'Edisto Beach'],
         picks=['mount-pleasant-christmas-light-parade-sc', 'aquarium-aglow-at-the-south-carolina-aquarium-charleston-sc', 'holiday-festival-of-lights-charleston-sc',
                'christmas-at-boone-hall-plantation-mount-pleasant-sc', 'the-charleston-santa-at-the-best-friend-train-museum-sc', 'folly-beach-christmas-parade-on-center-street-sc',
                'summerville-christmas-parade-sc', 'charleston-christmas-special-at-the-charleston-music-hall-sc', 'charlestons-nutcracker-by-palmetto-city-ballet-at-the-sottile-theatre-sc',
                'holiday-in-the-park-moncks-corner-sc', 'ice-skating-on-the-point-at-charleston-harbor-resort-mount-pleasant-sc', 'a-christmas-carol-charleston-sc'],
         nb=nb('lowcountry'),
         faq_events=['mount-pleasant-christmas-light-parade-sc', 'aquarium-aglow-at-the-south-carolina-aquarium-charleston-sc', 'holiday-festival-of-lights-charleston-sc',
                     'the-charleston-santa-at-the-best-friend-train-museum-sc', 'christmas-at-boone-hall-plantation-mount-pleasant-sc', 'summerville-christmas-parade-sc'])

LEDE = ('The Lowcountry saves its parades for one weekend. On Saturday, December 12, Goose Creek&rsquo;s Christmas in the Creek rolls down St. James Avenue at 9:30 am, Folly Beach&rsquo;s parade takes Center Street at noon and Edisto Beach&rsquo;s follows at 2; on Sunday, December 13, Summerville marches downtown at 2 pm and Mount Pleasant&rsquo;s lighted parade fills Coleman Boulevard from 5:30. '
        'In between there are evenings of lights: Aquarium Aglow on the Charleston harbor, the Holiday Festival of Lights at James Island County Park every night to December 31, and the driving tour at One Riverwood Drive in Moncks Corner. '
        'We checked every listing on the host&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A free visit with <a href="/christmas-events/the-charleston-santa-at-the-best-friend-train-museum-sc">the Charleston Santa</a> at the Best Friend Train Museum, booked in a 15 minute slot.'),
       ('With the grandparents and cousins', 'A curbside spot on Coleman Boulevard for the <a href="/christmas-events/mount-pleasant-christmas-light-parade-sc">Mount Pleasant Christmas Light Parade</a>, with Santa on the last firetruck.'),
       ('Just the two of us', 'The <a href="/christmas-events/charleston-christmas-special-at-the-charleston-music-hall-sc">Charleston Christmas Special</a>, in its 31st season at the Charleston Music Hall.')]
HOW_H = 'How we&rsquo;d plan a Lowcountry Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Downtown Charleston, Mount Pleasant over the Ravenel Bridge and the islands are one cluster; Summerville, Goose Creek, Hanahan and Moncks Corner sit up the I-26 and US 52 side, 30 to 45 minutes from the harbor.',
       '<strong>Tap a card</strong> for times, cost, ages, a map and the note we wrote for parents. Free means the host says free; &ldquo;no price listed&rdquo; means the host did not say.',
       '<strong>Pick a parade, then a light show.</strong> The parades are daytime on Saturday and Sunday except Mount Pleasant&rsquo;s, so a parade in the morning and the James Island lights after dark fit one day without rushing.']
BIG_P = 'Twelve we would plan a Lowcountry December around, from the harbor to the beaches and up to Moncks Corner. Dates come from each host; open a card for prices and our note.'
FOUND_WHERE = 'in Charleston, Mount Pleasant, Summerville, Moncks Corner and the beaches'
DAYS_H = 'Our perfect Christmas day around Charleston, three ways'
DAYS_P = 'Santa and a beach parade with our kids, two parades with the whole family, and a plantation and the ballet for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa by the trains, then a beach parade', lede='Saturday, December 12, downtown Charleston and Folly Beach.',
      stops=[('10 am', 'the-charleston-santa-at-the-best-friend-train-museum-sc', 'The Charleston Santa', 'Free at the Best Friend Train Museum on Ann Street, one photo a family; reserve a slot and bring a new toy for Toys for Tots if you can.'),
             ('Noon', 'folly-beach-christmas-parade-on-center-street-sc', 'Folly Beach Christmas Parade', 'Free on Center Street; roads close by 11:30 am, so park early and walk in.')],
      x=f'Closer to Goose Creek? <a href="#{cid("christmas-in-the-creek-parade-goose-creek-sc")}" data-card="">Christmas in the Creek</a> rolls down St. James Avenue at 9:30 am the same morning.'),
 dict(k='family', who='With the whole family', ti='Two parades on one Sunday', lede='Sunday, December 13, Summerville and Mount Pleasant.',
      stops=[('2 pm', 'summerville-christmas-parade-sc', 'Summerville Christmas Parade', 'A daytime parade downtown; the artisan market is on from 11 am, and barricades go up at 10.'),
             ('5:30 pm', 'mount-pleasant-christmas-light-parade-sc', 'Mount Pleasant Christmas Light Parade', 'Lighted floats and bands on Coleman Boulevard, with Santa on the last firetruck; the road closes at 4.')],
      x=f'Staying north? <a href="#{cid("holiday-in-the-park-moncks-corner-sc")}" data-card="">Holiday in the Park</a> in Moncks Corner has free Santa visits and a laser show that night, $20 a car.'),
 dict(k='couple', who='Just the two of us', ti='A plantation by day, the ballet at night', lede='Saturday, December 19, Mount Pleasant and downtown. We&rsquo;d book the sitter early.',
      stops=[('Afternoon', 'christmas-at-boone-hall-plantation-mount-pleasant-sc', 'Christmas at Boone Hall', 'The decorated mansion tour is included with admission ($30 adults); the gates close at 5.'),
             ('6 pm', 'charlestons-nutcracker-by-palmetto-city-ballet-at-the-sottile-theatre-sc', 'Charleston&rsquo;s Nutcracker', 'Palmetto City Ballet at the Sottile Theatre on George Street; there is a 1 pm show too.')],
      x=f'Rather a play? <a href="#{cid("a-christmas-carol-charleston-sc")}" data-card="">A Christmas Carol</a> plays the Dock Street Theatre through December 20.'),
]
TR_H = 'Christmas trains near Charleston'
TR_P = 'There is no Santa train in the Lowcountry this year; the Charleston Santa at the Best Friend Train Museum is the closest thing, with free visits on December 12, 13, 19 and 20. The nearest rides are about two hours away, in Winnsboro and North Myrtle Beach.'
TRAINS = trains('Santa trains a drive from Charleston', ['npe', 'twi', 'nmb'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do around Charleston with kids December 26 to 30, 2026'
BREAK_P = 'Boone Hall stays decorated to January 1, the skating rink on the Point runs into January, and the James Island lights and Aquarium Aglow keep going to December 31.'
BREAK = auto_break(E)
CALM_P = 'For a calmer visit, Charleston County Parks runs an inclusive visit with Santa at the Holiday Festival of Lights, and the Charleston and Berkeley County libraries keep their holiday programs short.'
CALM = auto_calm(E)
NEAR = nb('lowcountry')
HIST = dict(h='The story of Christmas in the Lowcountry',
            lede='Christmas around Charleston happens on the water and on old ground: a harbor aquarium lit at night, a county park full of lights, a plantation dressed for the season and parades on the beach towns&rsquo; main streets.',
            steps=[('James Island', 'The Holiday Festival of Lights', 'More than 750 lighted displays at James Island County Park, with marshmallow roasting and a giant sand sculpture.'),
                   ('31 seasons', 'The Charleston Christmas Special', 'A two hour holiday musical at the Charleston Music Hall, with singers, dancers and comedy.'),
                   ('Boone Hall', 'A Traditional Christmas', 'The plantation decorates its mansion and grounds the classic way, with the house tour included in admission.'),
                   ('2026', 'This year', 'Five parades in two days: Goose Creek, Folly Beach and Edisto Beach on December 12, Summerville and Mount Pleasant on December 13.')],
            today=[('Mount Pleasant Christmas Light Parade', 'Sunday, December 13, 5:30 to 8 pm.'), ('Folly Beach Christmas Parade', 'Saturday, December 12, noon.'),
                   ('Holiday Festival of Lights', 'Nightly through December 31, 5:30 to 10 pm.'), ('Aquarium Aglow', 'Select nights through December 31, 5:30 to 9 pm.'),
                   ('Christmas at Boone Hall', 'Through January 1, closed Christmas Day.')],
            kid='At the Mount Pleasant parade, watch the end of the line: Santa rides in last, on a Mount Pleasant firetruck.')
HIST_FAQ = [('When is the Mount Pleasant Christmas Light Parade in 2026?', 'Sunday, December 13, 2026, 5:30 to 8 pm along Coleman Boulevard. It is free to watch. Coleman Boulevard closes from Whilden Street to Pherigo Street at 4 pm, so park on a side street early and walk in.'),
            ('When is the Holiday Festival of Lights at James Island County Park?', 'Nightly through December 31, 2026, 5:30 to 10 pm. Admission is sold by the vehicle, with prices that vary by expected crowd, and Santa visits are free every evening through December 23 using a virtual queue.'),
            ('Which towns does this guide cover?', 'Charleston, Mount Pleasant, North Charleston, Summerville, Goose Creek, Hanahan, Moncks Corner, Isle of Palms, Folly Beach and Edisto Beach. Myrtle Beach and Columbia have their own guides.'),
            ('Is there a Christmas train near Charleston?', 'Not in the Lowcountry this year. The Charleston Santa at the Best Friend Train Museum has free Santa visits beside the museum&rsquo;s train on December 12, 13, 19 and 20; the nearest Santa train rides are in Winnsboro and North Myrtle Beach, on our South Carolina train guide.')]
EXTRA_SQL = []
