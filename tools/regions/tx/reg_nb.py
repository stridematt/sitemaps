import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fin'))
from ev_fin import pick
from reg_tx2_base import TX, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('new-braunfels-san-marcos'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): between Austin and San Antonio the searches are for Wassailfest in New Braunfels
# (about 1,000 impressions, over), Buda's Trail of Lights (352 plus 162 for 2026; the Buda Holiday Lights event page holds it at
# 8.4 with clicks), Sights and Sounds in San Marcos (266; its page sits at 9.8 with no clicks), Cowboy Kringle in Gruene (its page
# wins at 5.4 with 23 clicks; the host could not be read this week, so it is off the guide), the Seguin Sip and Stroll (past) and
# the Helotes parade. The town pages: San Marcos 673 impressions (14 clicks), Kyle 611 (16), New Braunfels 370, Boerne 97.
# "New Braunfels" leads the title; the guide's description leads with the Gruene Ice Rink (to January 4; Santa's Ranch leads the
# picks, but the description names one Santa event and a Santa event scores higher), the weekend page with Kinder Fest in Boerne.
# Buda's lights, Wassailfest and Cowboy Kringle stay out of the description (guideSkip).
R = dict(TX, key='new-braunfels-san-marcos', lat=29.80, lng=-98.05, path=G.format('new-braunfels-san-marcos'), name='New Braunfels, San Marcos and Boerne',
         short='New Braunfels', say='New Braunfels, San Marcos and Boerne', **{'in': 'in New Braunfels, San Marcos and Boerne'},
         h1='Christmas Events in New Braunfels, San Marcos and Boerne for Kids, Families and Couples (2026)',
         seo_title='New Braunfels, San Marcos and Boerne Christmas Events 2026',
         seo_desc='Christmas events in New Braunfels, Gruene, San Marcos, Kyle, Seguin and Boerne: Santa&rsquo;s Ranch, the Gruene ice rink and drive-through lights, each checked.',
         towns=['New Braunfels', 'Gruene', 'San Marcos', 'Kyle', 'Buda', 'Seguin', 'Schertz', 'Cibolo', 'Universal City', 'Canyon Lake', 'Boerne', 'Helotes'],
         picks=['santas-ranch-new-braunfels-tx', 'gruene-ice-rink-and-holiday-ice-park-in-gruene-new-braunfels-tx', 'sights-and-sounds-of-christmas-san-marcos-tx',
                'the-jones-christmas-ranch-drive-through-lights-boerne-tx', 'northern-lights-drive-thru-christmas-lights-on-church-road-seguin-tx', 'old-west-christmas-light-fest-at-enchanted-springs-ranch-boerne-tx',
                'christmas-at-the-farm-at-sundrop-springs-farm-new-braunfels-tx', 'buda-holiday-lights-tx', 'light-up-landa-lighted-train-rides-at-landa-park-new-braunfels-tx',
                'kinder-fest-santa-scavenger-hunt-on-the-hill-country-mile-boerne-tx', 'christmas-in-bethlehem-living-village-at-everyday-christian-fellowship-cibolo-tx', 'helotes-hill-country-christmas-parade-tx'],
         nb=nb('new-braunfels-san-marcos'),
         faq_events=['santas-ranch-new-braunfels-tx', 'gruene-ice-rink-and-holiday-ice-park-in-gruene-new-braunfels-tx', 'sights-and-sounds-of-christmas-san-marcos-tx',
                     'the-jones-christmas-ranch-drive-through-lights-boerne-tx', 'northern-lights-drive-thru-christmas-lights-on-church-road-seguin-tx', 'kinder-fest-santa-scavenger-hunt-on-the-hill-country-mile-boerne-tx'])

LEDE = ('Between Austin and San Antonio, the Hill Country does Christmas by car and by skate. Santa&rsquo;s Ranch outside New Braunfels is a drive-through every night to January 3, the Gruene Ice Rink runs to January 4, '
        'and Seguin&rsquo;s Northern Lights and Boerne&rsquo;s Jones CHRISTmas Ranch light up long country roads. San Marcos holds its last Sights and Sounds of Christmas nights December 10 to 12, '
        'Kyle, Buda and Cibolo fill the middle of the month with free evenings, and Boerne&rsquo;s Hill Country Mile runs a Santa scavenger hunt. We checked each listing on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A free Santa scavenger hunt along the <a href="/christmas-events/kinder-fest-santa-scavenger-hunt-on-the-hill-country-mile-boerne-tx">Hill Country Mile</a> in Boerne.'),
       ('With the grandparents and cousins', 'One car for everyone through <a href="/christmas-events/santas-ranch-new-braunfels-tx">Santa&rsquo;s Ranch</a>, $37 plus tax a vehicle for a single pass.'),
       ('Just the two of us', 'An hour on the <a href="/christmas-events/gruene-ice-rink-and-holiday-ice-park-in-gruene-new-braunfels-tx">Gruene Ice Rink</a>, then a walk through Gruene.')]
HOW_H = 'How we&rsquo;d use this guide between Austin and San Antonio'
HOW = ['<strong><a href="#find">Pick your stretch of I-35 first</a></strong>. Buda, Kyle and San Marcos sit at the Austin end, New Braunfels, Gruene and Canyon Lake in the middle, Schertz, Cibolo, Universal City and Seguin toward San Antonio, and Boerne and Helotes out on its northwest side.',
       '<strong>Tap a card</strong> for the times, the price or the word free when the host says so, a map and our note.',
       '<strong>Buy the drive-throughs online.</strong> Northern Lights in Seguin costs less a car online than at the gate, and Santa&rsquo;s Ranch sells a season pass for a second visit.']
BIG_P = 'Twelve we would cross the Hill Country for, from Buda to Boerne. Every date matches the host&rsquo;s own page; open a card for the price and our note.'
FOUND_WHERE = 'in New Braunfels, Gruene, San Marcos, Kyle, Buda, Seguin, Schertz, Cibolo, Universal City, Canyon Lake, Boerne and Helotes'
DAYS_H = 'Our perfect Christmas day in the Hill Country, three ways'
DAYS_P = 'A Saturday in New Braunfels with our kids, a Boerne day with the whole family, and an evening in Seguin for two. Each linked stop opens its card.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A Santa garden, an Elf movie and the ranch lights', lede='Saturday, December 12, New Braunfels.',
      stops=[('Morning', 'lowes-kids-workshop-holiday-trolley-car-at-lowes-of-schertz-tx', 'Lowe&rsquo;s Kids Workshop in Schertz', 'Free, 10 am to 1 pm; build a holiday trolley car.'),
             ('4 pm', 'santas-holiday-garden-and-elf-movie-party-at-fischer-park-new-braunfels-tx', 'Santa&rsquo;s Holiday Garden and Elf Movie Party', 'Fischer Park, 4 to 8 pm.'),
             ('After dark', 'santas-ranch-new-braunfels-tx', 'Santa&rsquo;s Ranch', 'Open to 11 pm on Fridays and Saturdays.')],
      x=f'Rather skate? The <a href="#{cid("gruene-ice-rink-and-holiday-ice-park-in-gruene-new-braunfels-tx")}" data-card="">Gruene Ice Rink</a> is $18 a skater, skates included.'),
 dict(k='family', who='With the whole family', ti='Old toys, a Santa hunt and a drive-through ranch', lede='Saturday, December 12, Boerne.',
      stops=[('10 am', 'historic-toys-from-boerne-holiday-exhibit-at-the-kuhlmann-king-museum-tx', 'Historic Toys from Boerne', 'Free, at the Kuhlmann-King Museum, 10 am to noon.'),
             ('Midday', 'kinder-fest-santa-scavenger-hunt-on-the-hill-country-mile-boerne-tx', 'Kinder Fest Santa Scavenger Hunt', 'Free along the Hill Country Mile, 10 am to 5 pm.'),
             ('6 pm', 'the-jones-christmas-ranch-drive-through-lights-boerne-tx', 'The Jones CHRISTmas Ranch', '$40 a vehicle, 6 to 10 pm.')],
      x=f'Further south? The <a href="#{cid("helotes-hill-country-christmas-parade-tx")}" data-card="">Helotes Hill Country Christmas Parade</a> is 7 pm the same night.'),
 dict(k='couple', who='Just the two of us', ti='A symphony, then the country lights', lede='Sunday, December 13, Seguin. We&rsquo;d book the sitter early.',
      stops=[('4 pm', 'hallelujah-a-christmas-celebration-with-the-mid-texas-symphony-at-tlu-seguin-tx', 'Hallelujah with the Mid-Texas Symphony', 'At Texas Lutheran University.'),
             ('Evening', 'northern-lights-drive-thru-christmas-lights-on-church-road-seguin-tx', 'Northern Lights Drive-Thru', 'On Church Road, 6 to 10 pm.')],
      x=f'A week later? <a href="#{cid("irving-berlins-white-christmas-at-the-texas-theatre-seguin-tx")}" data-card="">White Christmas</a> plays the Texas Theatre in Seguin December 18 to 21.'),
]
TR_H = 'Christmas train rides near New Braunfels'
TR_P = 'Santa&rsquo;s Railroad Wonderland is at the Texas Transportation Museum in San Antonio, and the Austin Steam Train runs the North Pole Flyer from Bertram. In New Braunfels, Light Up Landa runs lighted train rides in Landa Park on December 18.'
TRAINS = trains(['sanantonio', 'bertram'], 'Each ride&rsquo;s page has its dates, prices and seats.', ti='Santa trains in the Hill Country')
BREAK_H = 'Things to do in the Hill Country with kids December 26 to 30, 2026'
BREAK_P = 'Santa&rsquo;s Ranch, the Gruene Ice Rink, Northern Lights and the Jones CHRISTmas Ranch all run into the last week of the year.'
BREAK = auto_break(E)
CALM_P = 'Kyle&rsquo;s Winter Wonderland for All Abilities dance is planned for every kind of kid, and the Buda and Kyle library hours are small and short.'
CALM = auto_calm(E)
NEAR = nb('new-braunfels-san-marcos')
HIST = dict(h='The story of Christmas in the Hill Country',
            lede='New Braunfels, Gruene, Seguin and Boerne keep old main streets, and those streets still host the season.',
            steps=[('Gruene', 'The ice rink', 'The Gruene Ice Rink and Holiday Ice Park opens November 21 and runs to January 4.'),
                   ('I-35', 'Santa&rsquo;s Ranch', 'Santa&rsquo;s Ranch, on I-35 North at New Braunfels, is open every night, holidays included, to January 3.'),
                   ('San Marcos', 'Sights and Sounds of Christmas', 'San Marcos&rsquo; festival runs two long weekends in December; this year&rsquo;s last nights are December 10 to 12.'),
                   ('2026', 'This year', 'Boerne&rsquo;s Old West Christmas Light Fest at Enchanted Springs Ranch runs 15 nights to December 23.')],
            today=[('Santa&rsquo;s Ranch', 'New Braunfels, nightly to January 3.'), ('Gruene Ice Rink', 'Gruene, to January 4.'),
                   ('Northern Lights', 'Seguin, nightly to January 2.'), ('The Jones CHRISTmas Ranch', 'Boerne, nightly to December 31.'),
                   ('Sights and Sounds of Christmas', 'San Marcos, December 10 to 12.')],
            kid='At the Kuhlmann-King Museum in Boerne, the holiday exhibit shows toys children in Boerne played with long ago. Which one would you pick?')
HIST_FAQ = [('How much is Santa&rsquo;s Ranch in New Braunfels?', 'A single pass is $37 plus tax per vehicle, and a season pass is $74 plus tax for unlimited visits. It is open every night to January 3, 2027, from 6 pm.'),
            ('When is Sights and Sounds of Christmas in San Marcos?', 'The last nights this year are Thursday to Saturday, December 10 to 12, 2026; the host lists $10 a night.'),
            ('Which towns does this guide cover?', 'New Braunfels and Gruene, San Marcos, Kyle, Buda, Seguin, Schertz, Cibolo, Universal City, Canyon Lake, Boerne and Helotes. San Antonio and Austin have their own city guides.'),
            ('Where are drive-through Christmas lights near New Braunfels?', 'Santa&rsquo;s Ranch on I-35, Northern Lights on Church Road in Seguin, and the Jones CHRISTmas Ranch in Boerne, each priced by the vehicle.')]
EXTRA_SQL = []
