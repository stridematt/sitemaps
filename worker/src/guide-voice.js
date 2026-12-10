/* Dec 9 2026 (Matt: "make the copy on all of these guides more authentic, it feels largely templated ... written from
   the tone of Matt and Kelsey recommending the best Christmas events for kids, families and couples").
   The sentences every guide shared word for word are written per guide here, as two parents picking for other parents:
   - top: the line under "Biggest Christmas events" ("The 8 events X families look for first. Every date is checked...")
   - biggest, free, season: the answers to the three FAQ questions every guide asks ("X, Y and Z lead the list above",
     "Yes. 5 of the 33 events on this page are free", "The first event on this page is ...")
   Facts come only from the guide's own cards and opener (names, dates, free flags), which were checked on each host's
   page. We never say we went. {free} and {total} are filled from the answer the page already gives, so the counts stay
   the page's own. After `until` (default December 26) the page goes back to its built sentences.
   Order: the top 20 guides by Search Console impressions over the 28 days to Dec 9 (guide and weekend page together). */

export const GUIDE_VOICE_UNTIL = "2026-12-26";

export const GUIDE_VOICE = {
  "/pennsylvania-events/pittsburgh/best-christmas-activities": {
    top: "These are the ones we'd plan a Pittsburgh December around. Phipps and Kennywood keep their lights on into January, so we'd fit the one-day events around those two. Tap any card for times, cost and our note for parents.",
    biggest: "For lights, it's Phipps Holiday Magic: Winter Flower Show and Light Garden, through January 10, and Holiday Lights at Kennywood, through January 3. For a kid who loves trains, Season's Speedings at the Kamin Science Center, home of the Miniature Railroad and Village, runs through January 3. Santa's House in the Heinz Hall Courtyard is open through December 24, and Highmark First Night Pittsburgh closes out the year on December 31.",
    free: "Yes, {free} of the {total} events on this page are free. Most of Pittsburgh's free ones are one-day festivals and open houses, so check the date on each card before you head out.",
    season: "The season on this page opened with Holiday Lights at Kennywood on November 13 and runs through January 10, 2027, when the Phipps flower show closes. We'd book the timed-ticket events first and fill in the free ones around them.",
  },
  "/ohio-events/cincinnati/best-christmas-activities": {
    top: "If we had one December weekend in Cincinnati, these are what we'd build it around, starting with the Holiday Trains at Union Terminal. Tap any card for times, cost and our note for parents.",
    biggest: "We'd start at Holiday Junction and the Duke Energy Holiday Trains at Cincinnati Museum Center, through January 4, then see the PNC Festival of Lights at the zoo after dark, through January 3. Scuba Santa's Water Wonderland in Newport runs through December 24, and the Cincinnati Christkindlmarkt is open through December 28.",
    free: "Yes, {free} of the {total} events on this page are free, and they're listed first. A lot of them are library and community programs, like the Winter Walk in Independence, which runs through December 19.",
  },
  "/minnesota-events/minneapolis/best-christmas-activities": {
    top: "Minneapolis does Christmas on stage and on the rails, so these lean toward shows and trolley rides. They're the ones we'd plan around; tap any card for times, cost and our note for parents.",
    biggest: "For a family that loves trains, the heated Minneapolis Christmas Light Tour trolley runs through December 27, and the Minnesota Streetcar Museum's Holly Trolley and Santa's Storytime Trolley are worth a Saturday if a date is still open. For a show, A Christmas Carol at the Guthrie runs through December 27, and Loyce Houlton's Nutcracker Fantasy plays the State Theatre December 12 to 20. The Christkindl Market on the North Loop Green is open through December 19.",
    free: "Yes, {free} of the {total} events on this page are free. The one we'd circle is the free Santa and Albert holiday play, which runs through December 20.",
    season: "The first show on this page opened November 3, and the season runs through January 7, 2027. Most of the big shows end between December 20 and 27, so we'd book those first.",
  },
  "/california-events/sacramento/best-christmas-activities": {
    top: "These are the Sacramento events we'd plan December around, starting by the river in Old Sacramento. Tap any card for times, cost and our note for parents.",
    biggest: "THE POLAR EXPRESS from the Central Pacific depot runs through December 21, and it's the one we'd book first. On weekend nights the free Theatre of Lights plays on the balconies of K Street in Old Sacramento through December 24, a few steps from the train. For Santa, Sustainable Santa at Atrium 916 runs through December 21.",
    free: "Yes, {free} of the {total} events on this page are free, so Sacramento is one of the easier cities to do on a budget. Theatre of Lights in Old Sacramento is the free one we'd plan an evening around, and the Southside Santa Parades on December 19 and 20 cost nothing either.",
    season: "The season on this page started with the Downtown Sacramento Ice Rink on November 4 and runs through January 6, 2027. The Polar Express ends December 21, so we'd book that before anything else.",
  },
  "/texas-events/fort-worth/best-christmas-activities": {
    top: "These are the Fort Worth events we'd plan a December around, from the Stockyards to the steam train in Grapevine. Tap any card for times, cost and our note for parents.",
    biggest: "Santa's North Pole Express in Grapevine runs behind a steam engine through December 30, and it's the one we'd book first. The Nutcracker plays Bass Performance Hall through December 27, Photos with Cowboy Santa run through December 24, and Holiday in the Park at Six Flags Over Texas is on through December 30.",
    free: "Yes, {free} of the {total} events on this page are free, and they're listed first. Most are parades, markets and tree lightings in the towns around Fort Worth, and several are one night only, so check each date.",
  },
  "/alabama-events/birmingham/best-christmas-activities": {
    top: "These are the Birmingham events we'd plan December around, with a Santa train in Calera near the top. Tap any card for times, cost and our note for parents.",
    biggest: "Glow Wild at the Birmingham Zoo is the big one, a lantern festival that runs through January 3. Our train-loving kids would pick the North Pole Express at the Heart of Dixie Railroad Museum in Calera, which runs through December 20. The Red Mountain Theatre Holiday Spectacular plays through December 20, and the Lights of Noel drive-thru is on through December 25.",
    free: "Yes, {free} of the {total} events on this page are free, and they're listed first. The libraries in Hoover and Vestavia Hills host a lot of them, so a weekday story time or craft night is an easy free outing.",
  },
  "/arizona-events/phoenix/best-christmas-activities": {
    top: "Phoenix does Christmas in shirtsleeves, so most of these are lights you see once the sun goes down. They're the ones we'd plan around; tap any card for times, cost and our note for parents.",
    biggest: "ZooLights at the Phoenix Zoo runs through January 15, and it's the one we'd plan a night around. Las Noches de las Luminarias at the Desert Botanical Garden runs through December 31, and The Nutcracker with live music plays through December 27. For a free night of lights, Mesa Temple Lights are on through December 30.",
    free: "Yes, {free} of the {total} events on this page are free. Mesa Temple Lights, through December 30, is the free one we'd cross the Valley for, and Holidays at the Heard Museum is free December 26 to 29.",
    season: "The season on this page started November 18 and runs through January 15, 2027, when ZooLights closes. The light shows run the longest, so we'd do the one-day events first and save the lights for the week after Christmas.",
  },
  "/california-events/riverside/best-christmas-activities": {
    top: "In Riverside it starts and ends at the Mission Inn, so these are the events we'd plan around it. Tap any card for times, cost and our note for parents.",
    biggest: "The Festival of Lights at the Mission Inn runs through January 3, and it's the one we'd build a night around. Breakfast with Santa runs on dates through December 20, and the Riverside Plaza Holiday Celebration is December 19. For a train, the railway museum in Perris, about fifteen minutes south, runs THE POLAR EXPRESS.",
    free: "Yes, {free} of the {total} events on this page are free. Riverside's parks and community centers host free Breakfasts with Santa, and the Festival of Trees Holiday Fair is free too, so a December here doesn't have to cost much.",
    season: "The season on this page started when the Mission Inn switched on its lights on November 21, and it runs through January 3, 2027. We'd see the lights on a weeknight, when it's calmer, and keep the weekends for Santa.",
  },
  "/texas-events/houston/best-christmas-activities": {
    top: "Houston does Christmas without the cold, so plenty of these are outdoors and run late. They're the ones we'd plan around; tap any card for times, cost and our note for parents.",
    biggest: "For our train-loving kids, the Holiday Train on the Hermann Park Railroad runs through January 3, and the Christmas Trains at Second Baptist Woodway through December 27. Winter Wonderlawn at POST Houston is open through January 10, and Christmas Village at Bayou Bend runs on select December nights.",
    free: "Yes, {free} of the {total} events on this page are free. Most are library programs, park festivals and tree lightings, and several are one day only, so check the date on each card.",
    season: "The season on this page started with Winter Wonderlawn at POST Houston on November 6 and runs through January 10, 2027. The lights run longest here, so we'd do the one-day events first and save the lights for the week after Christmas.",
  },
  "/united-kingdom-events/london/best-christmas-activities": {
    top: "London has more Christmas than one family can fit into a month, so these are the ones we'd choose first. Tap any card for times, cost and our note for parents.",
    biggest: "Hyde Park Winter Wonderland runs to 3 January, and Christmas at Kew lights its trail on selected evenings to 3 January, and those are the two we'd book first. For a show, the London Palladium pantomime, Cinderella, runs to 10 January, and Stick Man and Peppa Pig's Big Family Show are good picks for little ones.",
  },
  "/new-york-events/new-york-city/best-christmas-activities": {
    top: "These are the New York events we'd plan a December around, with the Holiday Train Show at Grand Central near the top. Tap any card for times, cost and our note for parents.",
    biggest: "The New York Transit Museum Holiday Train Show at Grand Central is free and runs to February 1, so it's an easy first stop. We'd pair it with a skate at the Bank of America Winter Village at Bryant Park and a walk past the tree at Rockefeller Center. Holiday Express: Toys and Trains at The New York Historical runs on select December dates.",
    free: "Yes, {free} of the {total} events on this page are free. The Holiday Train Show at Grand Central, the Winter Village at Bryant Park and Macy's Santaland at Herald Square are all free to visit.",
    season: "The season on this page started November 13, when the Holiday Train Show opened at Grand Central, and it runs into February 2027. December weekends are crowded, so we'd do the big sights on a weekday morning if we could.",
  },
  "/virginia-events/richmond/best-christmas-activities": {
    top: "These are the Richmond events we'd plan December around, with Legendary Santa near the top. Tap any card for times, cost and our note for parents.",
    biggest: "Dominion Energy GardenFest of Lights at Lewis Ginter runs through January 3, with model trains, and it's our first pick. Legendary Santa, the Miller & Rhoads Santa in his 90th season, is at the Children's Museum, and Richmond Ballet's The Nutcracker runs through December 23.",
    free: "Yes, {free} of the {total} events on this page are free. Henrico's Holiday Express and the libraries' story times and crafts make up most of them.",
  },
  "/texas-events/dallas/best-christmas-activities": {
    top: "Dallas does Christmas at full size, so these are the big ones we'd plan around first. Tap any card for times, cost and our note for parents.",
    biggest: "The Trains at NorthPark, on 1,600 feet of track, run through January 3, and that's our first stop. Santa's North Pole Express leaves from Grapevine through December 30, and for lights, Prairie Lights in Grand Prairie is the drive we'd make.",
    free: "Yes, {free} of the {total} events on this page are free. Library story times, Santa photos and Meet Santa's Reindeer fill most of the free list, so a weekend here doesn't have to cost much.",
    season: "The season on this page started November 14, when the trains at NorthPark opened, and runs through January 3, 2027. The tree lightings and the parade come early in December, and the lights and trains run past Christmas.",
  },
  "/georgia-events/atlanta/best-christmas-activities": {
    top: "These are the Atlanta events we'd plan December around, from the Botanical Garden to Stone Mountain. Tap any card for times, cost and our note for parents.",
    biggest: "Garden Lights, Holiday Nights at the Atlanta Botanical Garden runs through January 10, and Stone Mountain Christmas through January 3, and those are the two we'd book first. Atlanta Ballet's The Nutcracker plays through December 26, and A Christmas Carol runs through December 27.",
    free: "Yes, {free} of the {total} events on this page are free. The Atlanta Christkindl Market in Lawrenceville is free through December 24, and the town squares around Atlanta add free lightings and Santa visits.",
  },
  "/ohio-events/cleveland/best-christmas-activities": {
    top: "This is A Christmas Story's city, and these are the Cleveland events we'd plan around. Tap any card for times, cost and our note for parents.",
    biggest: "Wild Winter Lights at the Cleveland zoo runs through December 30, and Tower City for the Holidays fills weekends downtown with Santa and snow shows, free, through December 31. Playhouse Square has A Christmas Carol and The Nutcracker, and the Botanical Garden holds its Tropical Holiday in University Circle.",
    free: "Yes, {free} of the {total} events on this page are free. Tower City for the Holidays is the big free one, and Noon Year's Eve at Tower City Center is a good way for little kids to ring in the year early.",
    season: "The first event on this page is the North Pole Adventure in November, and the season runs through Noon Year's Eve on December 31. Most of the downtown events are on weekends, so we'd plan a Saturday around Tower City.",
  },
  "/kansas-events/wichita/best-christmas-activities": {
    top: "Most of Wichita's Christmas sits close together along the river, so these are easy to stack into one evening. Tap any card for times, cost and our note for parents.",
    biggest: "Illuminations at Botanica, with more than 2 million lights, is the one we'd plan around, and Watson's Christmas Express runs through December 20. Santa's Wonderland at Cabela's is free through December 24, and Old-Fashioned Christmas at Prairie Pines in Maize has Santa in a barn on select dates.",
    free: "Yes, {free} of the {total} events on this page are free. Santa's Wonderland at Cabela's, through December 24, and the small-town parades around Wichita are the free ones we'd pick.",
    season: "The first event on this page is Santa's Wonderland at Cabela's on November 8, and the season runs past Christmas. The town parades and tree lightings come early in December, so we'd catch those first.",
  },
  "/illinois-events/chicago/best-christmas-activities": {
    top: "Chicago does Christmas properly, cold and all, and these are the ones we'd bundle up for first. Tap any card for times, cost and our note for parents.",
    biggest: "The CTA Holiday Train runs through December 22 with Santa on a flatcar, and for our train-loving kids it's the first one we'd plan. Illumination at The Morton Arboretum runs through January 2, and Winterland at Gallagher Way with Christkindlmarket Wrigleyville is free through December 31. Christkindlmarket on Daley Plaza and Santaland at Macy's on State Street are free to visit too.",
    free: "Yes, {free} of the {total} events on this page are free. Christkindlmarket Chicago, Santaland at Macy's State Street and the Frosty and Bright Winter Flower Show at the Lincoln Park Conservatory are the free ones we'd string into one day.",
    season: "The season on this page started in November with the city tree lighting and the lights festival on the Magnificent Mile, and it runs into January 2027. The CTA Holiday Train ends December 22, so we'd ride that first.",
  },
  "/california-events/stockton/best-christmas-activities": {
    top: "Stockton's Christmas starts on the water, and these are the events we'd plan around. Tap any card for times, cost and our note for parents.",
    biggest: "Lincoln Center's Daily Snowfall on the Brickwalk runs every night through December 31, and it's an easy stop after dinner. The Oak Farm Christmas Stroll in Lodi has family nights in December.",
    free: "Yes, {free} of the {total} events on this page are free. The libraries and museums carry most of them, like the free mini tree decorating on December 20.",
  },
  "/maryland-events/baltimore/best-christmas-activities": {
    top: "Baltimore does Christmas by neighborhood and by train, so these are the ones we'd plan a Saturday around. Tap any card for times, cost and our note for parents.",
    biggest: "The Polar Express Train Ride from the old B&O yard runs on select dates, and the Holiday Festival of Trains is the one our train-loving kids would pick. Santa's Streetcar and the Reindeer Railway train rides run on December dates too. For lights, the Miracle on 34th Street in Hampden is free to walk.",
    free: "Yes, {free} of the {total} events on this page are free. Charm City Lights at Druid Hill Park, the Hampden Holiday Markets and Fell's Point Olde Tyme Christmas are the free ones we'd plan around.",
    season: "The season on this page started with the Holiday Festival of Trains on November 23 and runs through Noon Year's Eve on December 31. We'd book the train rides first and fill in the neighborhoods around them.",
  },
  "/connecticut-events/hartford/best-christmas-activities": {
    top: "Hartford's Christmas centers on Bushnell Park, and these are the events we'd plan a family day around. Tap any card for times, cost and our note for parents.",
    biggest: "Winterfest Hartford, with free skating in Bushnell Park, runs through December 31, and the Tunnel of Lights at the Connecticut Trolley Museum in East Windsor runs through December 30. A Christmas Carol plays Hartford Stage through December 27, and Holiday Enchantment runs through December 23.",
    free: "Yes, {free} of the {total} events on this page are free. Winterfest's free skating and skate rentals are the big one, and the libraries in West Hartford and Manchester add free story times and crafts.",
  },
};
