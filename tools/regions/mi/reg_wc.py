from ev_mi_all import pick
from reg_mi_base import MI, G, nb, cid_for, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('wc'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Fantasyland in Lincoln Park is the area's most searched name ("fantasyland
# lincoln park", "fantasy land lincoln park" and variants, about 960 impressions; its event page 1,486 at position 10), then
# Wayne County LightFest in Westland (event page 1,059, position 9.8), Holiday Nights in Greenfield Village (604) and the
# Henry Ford Santa (347). Town searches are small (Livonia 237, Canton 122, Dearborn 92), and the parades people searched
# (Canton, Livonia, Plymouth, Belleville) are over. Since Dec 9 every event page is noindex, so the guide leads with LightFest
# and the weekend page with Fantasyland.
R = dict(MI, key='wayne-county', lat=42.28, lng=-83.30, path=G.format('wayne-county'), name='Dearborn and Wayne County',
         short='Wayne County', say='Dearborn and Wayne County', **{'in': 'in Dearborn and Wayne County'},
         h1='Christmas Events in Dearborn and Wayne County for Kids, Families and Couples (2026)',
         seo_title='Wayne County Christmas Events 2026: LightFest, Fantasyland',
         seo_desc='Christmas in Dearborn and Wayne County: LightFest in Hines Park, Fantasyland in Lincoln Park, Holiday Nights in Greenfield Village and Downriver Santa days.',
         towns=['Dearborn', 'Dearborn Heights', 'Westland', 'Livonia', 'Garden City', 'Redford', 'Northville', 'Plymouth', 'Lincoln Park', 'Taylor',
                'Wyandotte', 'Trenton', 'Brownstown', 'Flat Rock', 'Woodhaven', 'Belleville', 'Grosse Pointe Farms', 'Grosse Pointe Shores'],
         picks=['wayne-county-lightfest-westland-mi', 'fantasyland-lincoln-park-mi', 'holiday-nights-in-greenfield-village-dearborn-mi',
                'light-and-joy-in-the-holiday-season-dearborn-mi', 'home-for-the-holidays-at-ford-house-grosse-pointe-shores-mi', 'country-christmas-at-three-cedars-farm-northville-mi',
                'walk-of-trees-in-kellogg-park-plymouth-mi', 'winterfest-stroll-through-holiday-lights-taylor-mi', 'noel-nights-hot-cocoa-walk-and-train-rides-trenton-mi',
                'model-train-depot-christmas-displays-at-the-flat-rock-train-depot-mi', 'downtown-dearborn-jingle-bell-bash-mi', 'bedtime-stories-with-santa-grosse-pointe-farms-mi'],
         nb=nb('wayne-county'),
         faq_events=['wayne-county-lightfest-westland-mi', 'fantasyland-lincoln-park-mi', 'holiday-nights-in-greenfield-village-dearborn-mi',
                     'winterfest-stroll-through-holiday-lights-taylor-mi', 'home-for-the-holidays-at-ford-house-grosse-pointe-shores-mi', 'noel-nights-hot-cocoa-walk-and-train-rides-trenton-mi'])

LEDE = ('Wayne County outside Detroit does Christmas two ways. There are the big set pieces: LightFest along Hines Park, which costs $5 a car, and Holiday Nights '
        'in Greenfield Village in Dearborn. Then there are the hometown ones, starting with Fantasyland, which the Lincoln Park Chamber has opened every '
        'year since 1964 for $2. Downriver adds Noel Nights in Trenton and a model train depot in Flat Rock; Northville and Plymouth have farm Santas and a park full of '
        'trees; the Grosse Pointes have Ford House by the lake. We checked each event with the people who run it and dropped anything already past.')
WHO = [('With our kids', f'<a href="/christmas-events/fantasyland-lincoln-park-mi">Fantasyland in Lincoln Park</a> on a weekend afternoon, then LightFest from the back seat once it gets dark.'),
       ('With the grandparents and cousins', 'A night at <a href="/christmas-events/holiday-nights-in-greenfield-village-dearborn-mi">Holiday Nights in Greenfield Village</a>: skating is included, and everyone moves at their own pace.'),
       ('Just the two of us', 'An evening at <a href="/christmas-events/home-for-the-holidays-at-ford-house-grosse-pointe-shores-mi">Ford House</a> in Grosse Pointe Shores on a Friday or Saturday evening, when the house opens from 5:30 to 8.')]
HOW_H = 'How we&rsquo;d plan a Wayne County Christmas with this guide'
HOW = ['<strong><a href="#find">Start from your side of the county</a></strong>. Dearborn, Westland and Livonia are the middle; Northville and Plymouth are the western edge; Lincoln Park, Wyandotte, Trenton and Flat Rock are Downriver; the Grosse Pointes sit east of Detroit on Lake St. Clair.',
       '<strong>Open a card</strong> for its hours, price, ages and a map, with a tip from us and a button for your calendar.',
       '<strong>Book the ticketed nights first.</strong> Greenfield Village warns that Holiday Nights sells out, and the Taylor light stroll runs on half-hour entries.']
BIG_P = 'The twelve we would build a Wayne County December on, from Hines Park to the Grosse Pointes. Each date is the organizer&rsquo;s own; open a card for the price and our tip.'
FOUND_WHERE = 'in Dearborn, Dearborn Heights, Westland, Livonia, Garden City, Redford, Northville, Plymouth, Lincoln Park, Taylor, Wyandotte, Trenton, Flat Rock, Belleville and the Grosse Pointes'
DAYS_H = 'Our Wayne County Christmas day, three ways'
DAYS_P = 'A Downriver Saturday with our kids, a Sunday that works for grandparents too, and a night for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Train rides, Fantasyland, then LightFest', lede='Saturday, December 12, Trenton, Lincoln Park and Westland.',
      stops=[('Noon', 'noel-nights-hot-cocoa-walk-and-train-rides-trenton-mi', 'Noel Nights in Trenton', 'Free train rides and a snowflake hunt, noon to 5 pm.'),
             ('2:30 pm', 'fantasyland-lincoln-park-mi', 'Fantasyland in Lincoln Park', '$2; weekends from 2 pm.'),
             ('6 pm', 'wayne-county-lightfest-westland-mi', 'Wayne County LightFest', '$5 a car, Hines Park, 6 to 10 pm.')],
      x=f'Rather a quieter afternoon? The <a href="#{cid("model-train-depot-christmas-displays-at-the-flat-rock-train-depot-mi")}" data-card="">Flat Rock train depot</a> is open 1 to 4 pm, and kids 10 and under get in free.'),
 dict(k='family', who='With the whole family', ti='Santa at a farm, then Greenfield Village', lede='Sunday, December 13, Northville and Dearborn.',
      stops=[('10 am', 'santa-visits-at-maybury-farm-northville-mi', 'Santa Visits at Maybury Farm', '10 am to 3 pm on its second weekend.'),
             ('6:30 pm', 'holiday-nights-in-greenfield-village-dearborn-mi', 'Holiday Nights in Greenfield Village', 'Arrive any time from 6:30; $39 to $48.')],
      x=f'Rather keep it free? The <a href="#{cid("walk-of-trees-in-kellogg-park-plymouth-mi")}" data-card="">Walk of Trees</a> in Plymouth&rsquo;s Kellogg Park is up around the clock.'),
 dict(k='couple', who='Just the two of us', ti='A museum afternoon and a lakeside house', lede='Saturday, December 12, Dearborn and Grosse Pointe Shores.',
      stops=[('10 am', 'light-and-joy-in-the-holiday-season-dearborn-mi', 'Light &amp; Joy at the Henry Ford Museum', 'Programs 10 am to 2 pm, free with admission.'),
             ('5:30 pm', 'home-for-the-holidays-at-ford-house-grosse-pointe-shores-mi', 'Home for the Holidays at Ford House', 'Evenings 5:30 to 8 pm.')],
      x=f'Rather a film? <a href="#{cid("the-polar-express-3d-at-the-giant-screen-experience-dearborn-mi")}" data-card="">The Polar Express 3D</a> plays the Giant Screen Experience daily to January 1.'),
]
TR_H = 'Christmas trains near Wayne County'
TR_P = 'There is no Santa train in Wayne County itself; Trenton&rsquo;s Noel Nights has free train rides on December 12, and the Flat Rock depot runs model trains on Saturdays. Christmas at Crossroads in Flint is about an hour north.'
TRAINS = trains('Santa trains a drive from Wayne County', [TRAIN_ROWS['flint'], TRAIN_ROWS['clinton'], TRAIN_ROWS['owosso']],
                'Crossroads Village in Flint, the Southern Michigan Railroad in Clinton and the steam train in Owosso.')
BREAK_H = 'Things to do in Wayne County with kids, December 26 to 30, 2026'
BREAK_P = 'Holiday Nights and Ford House both have nights after Christmas, the Polar Express film runs to January 1 and the Plymouth trees stay up to January 4.'
BREAK = auto_break(E, 'still running after Christmas; see its card for the dates.')
CALM_P = 'For a calmer outing, the Belleville museum&rsquo;s Santa photos start with a special needs half hour, and the library afternoons in Northville and Dearborn Heights are small and short.'
CALM = auto_calm(E, 'a library hour with a small crowd.')
NEAR = nb('wayne-county')
HIST = dict(h='The story of Christmas in Wayne County',
            lede='Outside Detroit, Wayne County&rsquo;s Christmas leans on a few long traditions: a chamber of commerce North Pole, a county park drive and a village museum.',
            steps=[('1964', 'Fantasyland', 'The Lincoln Park Chamber of Commerce has opened its North Pole display every year since 1964.'),
                   ('Hines Park', 'LightFest', 'Wayne County Parks runs LightFest along Hines Park; families stay in the car for the whole route.'),
                   ('Greenfield Village', 'Holiday Nights', 'The Henry Ford opens Greenfield Village after dark in December, with skating included.'),
                   ('2026', 'This year', 'Taylor&rsquo;s Winterfest Stroll runs nightly December 18 to 23 at Heritage Park, with Santa and Mrs. Claus in the ticket.')],
            today=[('Wayne County LightFest', 'Wednesday to Sunday to December 24.'), ('Fantasyland', 'Lincoln Park, to December 24.'),
                   ('Holiday Nights in Greenfield Village', 'select nights in December.'), ('Noel Nights', 'Trenton, December 12 and 19.'),
                   ('Walk of Trees', 'Kellogg Park, Plymouth, to January 4.')],
            kid='At Fantasyland, kids walk past the elves building, fixing, polishing and baking at the North Pole, and the Fantasyland School children&rsquo;s choir sings carols.')
HIST_FAQ = [('How much is Wayne County LightFest in 2026?', 'The county lists $5 a car. It runs November 19 to December 24, 2026, Wednesday to Sunday from 6 to 10 pm, with bonus nights on December 21 and 22.'),
            ('When is Fantasyland in Lincoln Park open?', 'November 28 to December 24, 2026: Wednesday to Friday 4 to 8 pm, Saturday and Sunday 2 to 8 pm, and Christmas Eve 10 am to 2 pm. Admission is $2.'),
            ('Which towns does this guide cover?', 'Dearborn, Dearborn Heights, Westland, Livonia, Garden City, Redford, Northville, Plymouth, Lincoln Park, Taylor, Wyandotte, Trenton, Brownstown, Flat Rock, Woodhaven, Belleville and the Grosse Pointes. Detroit has its own guide.'),
            ('What is free at Christmas in Wayne County?', 'The Dearborn Jingle Bell Bash, Noel Nights in Trenton, the Westland Winter Market, the Jingle Around the Rock parade in Flat Rock and Santa Day at Westland Historic Village Park are free.')]
EVE = ('Getting ready for Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> on the night, and find a service time with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
EXTRA_SQL = []
