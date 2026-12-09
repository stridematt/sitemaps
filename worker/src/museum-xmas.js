// Christmas train layer for the railroad and museum pages whose Christmas train Rally can book instantly
// (Dec 8 2026, Matt: "find all train museum pages that we have instant book for, use Supermetrics to optimize the
// SEO title, description and H1, rewrite the opener about their Christmas train, add a mobile friendly Book instantly
// CTA and a sticky CTA with the train's name, and remove the book sections").
//
// One entry per museum page. Used by trMuseumLayer in trains.js:
//   rides   the ride ids (trains.json) of the museum's Christmas trains, the main one first; the sticky CTA books
//           the first one that has seats through Rally's FareHarbor link
//   titles  search titles, {year} filled in; the first that fits 60 characters wins. No ride prices (Nov 2 2026 rule)
//   h1      the page's heading during the season
//   lead    the first sentence of the opener and of the search description; dates, the next train and Book
//           instantly are added from the ride data at request time
//   why     the Search Console queries behind the wording (28 days to Dec 7 2026, Supermetrics)
// Words to avoid in copy (AGENTS.md): no dashes, no exclamation marks, never "magical".
export const MUSEUM_XMAS = {
  "/museums/adirondack-railroad-utica-new-york": {
    rides: ["ny-utica", "ny-utica-return-santa"],
    names: { "ny-utica": "the Polar Express Train Ride" },
    // Dec 9 2026 (batch 8, museum agent G, to the Colebrookdale standard). Search Console, 90 days: the page's one search
    // with 20 or more impressions is the railroad's name, 'adirondack railroad' (33 at 9.1, no click, under its 3% line);
    // the rest are the railroad's name with tickets, schedule and prices ('adirondack railroad tickets price' 3 at 11.3,
    // 'adirondack scenic railroad schedule and prices' 5 at 9.4), its stations and towns ('thendara station', 'tupper
    // lake train ride', 'old forge train ride') and its trip names. Every Polar Express search belongs to the ride page
    // ('polar express utica ny' 635 there at 6.6 in 28 days, 'utica polar express' 173 at 7.7), and this page only showed
    // for them at positions 15 to 82. The old title and H1 led with the Polar Express (the ride page's train); the new
    // ones lead with the railroad's name and Tickets, add Schedule, and name the towns the page owns.
    titles: ["Adirondack Railroad Tickets {year}: Christmas Trains, Schedule", "Adirondack Railroad Tickets {year}: Christmas Trains"],
    h1: "Adirondack Railroad Tickets and Schedule: Christmas Trains and Day Trips to Old Forge and Tupper Lake ({year})",
    desc: "Adirondack Railroad tickets for {year}: every Christmas train and every trip from Utica, Old Forge and Tupper Lake, with dates, cars, history and live prices.",
    lead: "Christmas with the Adirondack Railroad: the Polar Express Train Ride from Utica's Union Station in December, then Return Santa to the North Pole after Christmas.",
    // facts: adirondackrr.com Our History (Dr. William Seward Webb, physician, president of the Wagner Palace Car Company,
    // husband of Lila Vanderbilt, financed the railroad in 1890 to reach Nehasane Park, his hunting preserve; work began
    // the next year and took 18 months; from Remsen the line climbs 1,135 feet to its high point at Big Moose Lake, 2,035
    // feet, with 17 bridges; it carried the Webb, Morgan, Vanderbilt, Whitney and Roosevelt families to their Great Camps;
    // scheduled passenger service ended in April 1965; on July 4, 1992 a group of rail enthusiasts ran a four-mile train
    // out of Thendara; Utica's Union Station opened in May 1914) and New York State's Remsen-Lake Placid Travel Corridor
    // Unit Management Plan, History of the Corridor (DEC and DOT: "When he was refused a right-of-way by the State, he
    // bought land himself for the route"; construction began in 1890 and service in 1892). Read December 9, 2026.
    histLine: "Built in 1892 by a doctor who bought his own route when the state refused him a right-of-way",
    hook: "In 1890 Dr. William Seward Webb, a physician married to Lila Vanderbilt, wanted a railroad to Nehasane, his hunting preserve deep in the Adirondacks, and when New York State refused him a right-of-way, he bought the land for the route himself. His line opened in 1892 after 18 months of work, climbing 1,135 feet from Remsen over 17 bridges to Big Moose, and it carried the Vanderbilts, Morgans and Roosevelts to their Great Camps until scheduled passenger trains stopped in 1965. On July 4, 1992 a group of rail enthusiasts brought it back with a four-mile ride out of Thendara, and today your family can ride from Utica's 1914 Union Station all the way to Tupper Lake.",
    why: "Dec 9 2026, Search Console 90 days, each query's CTR against the line for its position (playbook 3a): 'adirondack railroad' 33 impressions at 9.1, 0% (line 3%), the only query with 20 or more; 'adirondack scenic railroad schedule and prices' 5 at 9.4, 0%; 'adirondack railroad tickets price' 3 at 11.3; 'adirondack railroad utica ny' 3 at 28.3; 'thendara station' 3 at 25.7; 'tupper lake train ride' 3 at 21.7; 'tupper lake explorer train' 1 at 21 (1 click); 'old forge train ride' 2 at 30.5. Polar Express searches reached this page only at 15 to 82 ('polar express utica' 4 at 39.5). The Polar Express ride page owns them (28 days): 'polar express utica ny' 635 at 6.6, 1.1% (line 5%), 'utica polar express' 173 at 7.7, 0.6%, 'polar express utica' 155 at 7.1, 0.6%, 'polar express train ride utica' 30 at 7.7, 0%. Last 28 days: this page 1 click from 163 impressions (position 20.3); the Polar Express ride page 27 from 2,285 (6.7); Tupper Lake's Christmas train page 4 from 119; Thendara Santa Train 1 from 94; the Old Forge Christmas train 1 from 79. Old title 'Adirondack Railroad {year}: Polar Express, Trips and Tickets'. Recheck 'adirondack railroad' and the tickets and schedule searches 28 days after this ships." },
  "/museums/age-of-steam-roundhouse-museum-sugarcreek-ohio": {
    rides: ["oh-sugarcreek"],
    // Dec 9 2026 (batch 6, museum agent F, to the Colebrookdale standard). Search Console, 90 days: this page owns the
    // museum's name with tickets ('age of steam roundhouse tickets' 84 impressions at 9.6, 'age of steam roundhouse
    // museum' 37 at 11.0, 'age of steam roundhouse' 20 at 13.9), all without a click and under their CTR lines, plus
    // small town and museum searches ('sugarcreek train museum', 'sugarcreek ohio train ride schedule'). The ride page
    // has almost no searches of its own yet (71 impressions in 28 days, none over 7 for one query). The old title ended
    // on "Santa Train", the ride page's own words ("Sugarcreek, OH Santa Train"); the new one leads with the exact
    // tickets search and promises tours and Christmas, and the H1 adds the museum's full name and Schedule.
    titles: ["Age of Steam Roundhouse Tickets {year}: Tours and Christmas", "Age of Steam Roundhouse Museum {year}: Tickets and Tours"],
    h1: "Age of Steam Roundhouse Museum Tickets and Schedule: Christmas Train, Roundhouse and Yard Tours ({year})",
    desc: "Age of Steam Roundhouse Museum tickets for {year} in Sugarcreek, Ohio: the Christmas train to Santa and every roundhouse tour, with dates and live prices.",
    lead: "Santa Comes to the Roundhouse: a short ride on a steam-powered train to the Age of Steam Roundhouse near Sugarcreek, to meet Santa among the steam locomotives.",
    // facts: ageofsteamroundhouse.org About us (Jerry Joe Jacobson, board-certified nurse anesthetist from St. Luke's
    // Hospital, Lancaster, 1964 to 1968; bought Ohi-Rail May 1, 1984; the Ohio Central System sold to Genesee & Wyoming
    // September 30, 2008, when construction of the roundhouse began; completed 2010; the Jerry & Laura Jacobson
    // Foundation develops, owns and operates the museum) and the museum's home and collection pages (18-stall brick
    // roundhouse, 115-foot turntable, a working restoration shop, 25 steam locomotives listed); Surface Transportation
    // Board, Finance Docket No. 35177, Federal Register vol. 73 no. 250, December 30, 2008 (decided December 22, 2008:
    // Genesee & Wyoming may acquire control of Summit View, Inc. and its 10 Class III railroads under a stock purchase
    // agreement with Jerry Joe Jacobson, owner of all Summit View shares); the event page (a steam-powered train to the
    // roundhouse). Read December 9, 2026.
    histLine: "The nurse anesthetist who built ten short lines, then a new roundhouse for steam",
    hook: "Jerry Joe Jacobson trained as a nurse anesthetist, then in 1984 bought a small Ohio railroad, Ohi-Rail, and kept adding more. By 2008 he owned every share of the company that controlled ten short lines, and when he sold his Ohio Central System to Genesee & Wyoming that year, work began on something new built for steam: an 18-stall brick roundhouse around a 115-foot turntable near Sugarcreek. Finished in 2010, it is a working shop where the Jerry & Laura Jacobson Foundation cares for a collection of 25 steam locomotives, and at Christmas your family rides a steam-powered train to it to find Santa waiting among the engines.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table): 'age of steam roundhouse tickets' (84 impressions, position 9.6, 0% against a 3% line), 'age of steam roundhouse museum' (37, 11.0, 0% against 1.5%), 'age of steam roundhouse' (20, 13.9, 0% against 1.5%): all under their lines. Smaller: 'sugarcreek train museum' (8, 9.5), 'sugar creek train museum' (7, 11.4), 'sugarcreek ohio train ride schedule' (7, 8.1), 'train museum sugarcreek ohio' (7, 11.0), 'round house museum' (5, 12.0), 'sugarcreek roundhouse' (5, 12.8). 28 days: 'age of steam roundhouse tickets' (45, 9.7), 'age of steam roundhouse museum' (21, 11.0), 'age of steam roundhouse' (12, 16.9). Ride page /christmas-train-rides/ohio/santa-comes-to-the-roundhouse-sugarcreek, 90 days: 'roundhouse' (7, 39) and single searches. Last 28 days: museum 4 clicks from 289 impressions (position 9.8); ride page 2 from 71 (10.5). Old title 'Age of Steam Roundhouse Tickets {year}: Santa Train'. Recheck 'age of steam roundhouse tickets' and the museum's name 28 days after this ships." },
  "/museums/arcade-and-attica-railroad-new-york": {
    rides: ["ny-arcade"],
    // Dec 9 2026 (Matt: the next page to the Colebrookdale standard). Search Console, 90 days: this page owns the
    // railroad and the town ('arcade train ride' 348 impressions at 7.5, 'arcade and attica railroad' 291 at 9.9,
    // 'attica train ride' 241 at 7.7, 'arcade railroad' 81, schedule and tickets searches near 100 more at 5 to 8).
    // The Wonderland Express is sold out for 2026 and its ride page owns its name, so the title and H1 lead with the
    // town's train ride and the railroad, not the Christmas train. 'polar express arcade' searches (about 100) get the
    // page's own answer: this is not a licensed Polar Express.
    titles: ["Arcade Train Ride {year}: Arcade & Attica Railroad Tickets", "Arcade & Attica Railroad Train Rides {year}: Tickets, Schedule"],
    h1: "Arcade & Attica Railroad Tickets and Schedule: Steam, Fall Foliage and Christmas Train Rides ({year})",
    desc: "Arcade & Attica Railroad train rides from Arcade, NY in {year}: the steam, fall foliage and Christmas trains, with dates, fares and what is still on sale.",
    lead: "Santa's Wonderland Express: a heated train from Arcade to a North Pole at Curriers to see Santa and live reindeer, with cookies and cocoa.",
    // facts: aarailroad.com history and ride pages, as researched for the page's story section (1917 purchase by 365
    // stockholders for $79,000; no layoffs through the Depression; No. 18, a 1920 ALCO 2-8-0 bought in 1962; the only
    // steam railroad in New York State running regular passenger trips, in the railroad's words)
    histLine: "The 365 neighbors who bought their railroad in 1917, and the 1920 steam engine you ride behind",
    hook: "In 1917 the railroad through Arcade was about to be shut down, so the farmers and shopkeepers along it bought it. Some 365 of them raised $79,000, and the little corporation they formed still owns the line. It hauled milk, cheese and coal, kept every employee on through the Depression, and in 1962 brought back steam to win riders. Today your family rides behind No. 18, a 1920 steam engine that burns soft coal, on what the railroad calls the only steam line in New York State running regular passenger trips.",
    why: "Dec 9 2026, Search Console 90 days: 'arcade train ride' (348, position 7.5), 'arcade and attica railroad' (291, 9.9), 'attica train ride' (241, 7.7), 'arcade railroad' (81), 'attica arcade railroad' (56), 'arcade & attica railroad tickets price' (55, 5). Earlier: 'arcade train ride' (230), 'arcade and attica railroad' (159). Christmas searches are small and the Wonderland Express is sold out." },
  "/museums/arkansas-and-missouri-railroad-springdale": {
    rides: ["ar-springdale", "ar-vanburen", "mo-monett"],
    // Dec 9 2026 (Matt: the next page after Colebrookdale, "as good as the model"). Search Console, 90 days: this page owns
    // the railroad's name ('arkansas missouri railroad' 859 impressions at 7.3, 'arkansas and missouri railroad' 403 at
    // 7.8, both near 0.2% CTR) and the regular trips ('van buren train ride' 144, 'train rides springdale ar' 118, 'van
    // buren train schedule' 90, 'springdale to van buren train ride tickets' 92). The ride pages own the Christmas
    // searches ('van buren christmas train' at 3.7, 'holiday express pajama train' at 4), so neither the title, the H1
    // nor the description names the Holiday Express; the opener links each train to its ride page instead.
    titles: ["Arkansas & Missouri Railroad {year}: Springdale Train Rides", "Arkansas & Missouri Railroad Tickets {year}: Schedule, Fares"],
    h1: "Arkansas & Missouri Railroad Tickets and Schedule: Springdale, Van Buren and Christmas Train Rides ({year})",
    desc: "Arkansas & Missouri Railroad train rides from Springdale and Van Buren in {year}: every Christmas and day trip, with dates, cars and live prices.",
    lead: "The A&M's Holiday Express Pajama Train: an hour of cocoa, cookies, Christmas stories and Santa, from Springdale, Van Buren and Monett.",
    // facts: Encyclopedia of Arkansas, "Winslow Tunnel" (work from September 26, 1881 to July 1882, 300 men, both
    // ends, the temporary switchback over the top, Summit Home renamed for Frisco president Edward F. Winslow, the
    // Boston Mountains as the highest range between the Alleghenies and the Rockies); amrailroad.com Railroad History
    // (A&M began in September 1986, spun off by Burlington Northern, still a freight railroad, Frisco depots survive)
    histLine: "The tunnel the Frisco dug through the Boston Mountains in 1882, and the freight line you ride today",
    hook: "Getting trains over the Boston Mountains, the highest range between the Alleghenies and the Rockies, took the Frisco ten months of digging. From the fall of 1881 some 300 men cut a tunnel nearly 1,700 feet long through the ridge at Winslow, working in from both ends while supply trains climbed over the top on a temporary switchback, and the little town of Summit Home was renamed for the Frisco's president. The Arkansas & Missouri took over the line from Burlington Northern in 1986 and still runs freight on it, and today your family rides vintage coaches through that same tunnel and over the valley trestles to the old Frisco depot in Van Buren.",
    why: "Dec 9 2026, Search Console 90 days: 'arkansas missouri railroad' (859, position 7.3), 'arkansas and missouri railroad' (403, 7.8), 'van buren train ride' (144), 'train rides springdale ar' (118), 'van buren train schedule' (90), 'springdale to van buren train ride tickets' (92). Earlier (Dec 8): 'springdale train ride' (292), 'springdale train' (208). Christmas searches stay with the ride pages." },
  "/museums/berkshire-scenic-railway-museum-lenox-massachusetts": {
    rides: ["ma-adams", "ma-adams-mistletoe-magic", "ma-adams-silent-night"],
    // the adults-only cabaret train is sold as "Mistletoe Magic"; the house rules keep "magic" off the page, so the
    // opener and the Christmas questions call it by what it is (the structured data keeps the event's real name)
    names: { "ma-adams-mistletoe-magic": "Mistletoe Magic", "ma-adams-silent-night": "Silent Night on the Rails" },
    // Dec 9 2026 (batch 7, museum agent C, to the Colebrookdale standard). Search Console, 90 days to Dec 8: the page
    // shows for the museum's name and for train rides in Adams and the Berkshires, and no query clicks: 'berkshire
    // scenic railway museum' 30 impressions at 8.2 with 0% CTR (line 3%) and 'berkshire train rides' 23 at 10.0 with 0%
    // (line 3%), both under their lines; under 20: 'berkshire scenic railway' 16 at 23.9, 'hoosac tunnel train schedule'
    // 12 at 9.8, 'adams ma train ride' 11 at 9.6, 'adams train ride' 9 at 11.8. The Tinseliner ride page owns the train's
    // name ('tinseliner' 20 at 5.3 with 15% CTR, over its line; 'the tinseliner' 14 at 4.2), so the old title "Berkshire
    // Scenic Railway {year}: Tinseliner Santa Train" reached into its searches. The new title puts the museum's name and
    // the searchers' "Adams MA train ride" first and names no train; title, H1 and description carry "train rides".
    titles: ["Berkshire Scenic Railway Museum: Adams MA Train Rides {year}", "Berkshire Scenic Railway Museum {year}: Adams Train Rides"],
    h1: "Berkshire Scenic Railway Museum Train Rides and Schedule: Adams Christmas and Hoosac Valley Trains ({year})",
    desc: "Berkshire Scenic Railway Museum train rides from Adams, MA in {year}: every Christmas, adults-only holiday and Hoosac Valley train, with dates and live prices.",
    lead: "The Berkshire Scenic Railway Museum's Christmas trains leave Adams Station: the Tinseliner with Santa aboard, and two adults-only holiday evenings.",
    // facts: Adams Historical Society and ProAdams marker "The Railroad Solved A Problem / The Railroad Changed
    // Everything" beside Adams Station, 4 Hoosac Street (text transcribed on hmdb.org, marker 232704): cotton came over
    // the Taconic Hills by oxcart from the Hudson River ports; North Berkshire businessmen offered the railroad a
    // guaranteed profit from a $20,000 fund; the Pittsfield-North Adams Railroad was completed in 1846; six new mills in
    // seven years, property values tripled, breakfast in Adams and dinner in Boston; the 1854 passenger station has
    // housed a tavern since passenger service ended in 1953. berkshiretrains.org Our History (1983 "Steam Dreams", July
    // 1984 first trains Lee to Great Barrington, tickets from a card table on the Lee platform, mainline service ended
    // 1989, easement not renewed spring 2012, first Hoosac Valley ride fall 2015), About (2013 plan with MassDOT, North
    // Adams and Adams; 4 miles of branch line rebuilt and one mile of new track; rides from North Adams in 2016, then
    // Adams, high level platform 2018) and FAQs (the 1955 Budd RDC, historically accurate for the Hoosac Valley route).
    // All read December 9, 2026.
    histLine: "The 1846 railroad that made Adams a mill town, and the volunteers who brought its passenger trains back",
    hook: "In 1846 the railroad reached Adams from Pittsfield, and the valley changed fast. Cotton that had come over the Taconic Hills by oxcart now came by train, six new mills went up in seven years, and a traveler could eat breakfast in Adams and have dinner in Boston, as the Adams Historical Society tells it on its marker beside the platform. Passenger trains stopped calling in 1953. The Berkshire Scenic Railway Museum, which sold its first tickets from a card table at Lee in 1984, lost its track in the south of the county twice; so its volunteers turned north, rebuilt 4 miles of branch line, laid a new mile of track, and in 2015 brought passenger trains back to the Hoosac Valley. Today your family boards in Adams, in a 1955 Budd car of the kind that ran this route.",
    why: "Dec 9 2026, Search Console 90 days (museum page 6 clicks from 690 impressions, position 8.5; last 28 days 1 click from 252 at 10.0; the Tinseliner ride page 31 clicks from 342 at 5.1). Museum page queries with 20+ impressions: 'berkshire scenic railway museum' (30, position 8.2, 0% vs 3%, under), 'berkshire train rides' (23, 10.0, 0% vs 3%, under). Under 20: 'berkshire scenic railway' (16, 23.9), 'hoosac tunnel train schedule' (12, 9.8), 'adams ma train ride' (11, 9.6), 'adams train ride' (9, 11.8), 'berkshire scenic railway museum - lenox station museum' (4, 8.5), 'north adams train ride' (4, 12.8). Ride page: 'tinseliner' (20, 5.3, 15%, over its 7% line), 'the tinseliner' (14, 4.2). Old title 'Berkshire Scenic Railway {year}: Tinseliner Santa Train', old H1 'Berkshire Scenic Railway Museum: The Tinseliner ({year})'. Recheck 'berkshire scenic railway museum' and 'berkshire train rides' 28 days after this ships." },
  "/museums/black-river-and-western-railroad-flemington-new-jersey": {
    rides: ["nj-flemington"],
    // Dec 9 2026 (museum agent A, to the Colebrookdale standard). Search Console, 90 days to Dec 8: the museum page owns
    // the town's train ride and station searches ('flemington train ride' 22 impressions at position 7.0, 'flemington
    // train station' 13 at 11.5, 'black river railroad flemington' 12 at 11.2, 'flemington train' 12 at 11.4, 'black
    // river train flemington nj' 10 at 6.9, 'flemington railroad' 8 at 5.8, all 0% CTR) and the railroad's name (23 at
    // 36). The Santa Express ride page owns the Christmas searches ('flemington santa train' 70 at 5.1, 'santa express
    // flemington nj' 84 at 7.8, 'flemington christmas train' 42 at 5.6), so the old title ("Black River & Western
    // Railroad {year}: Santa Express") reached into its searches; the new title leads with the town's train rides and
    // names no train.
    titles: ["Flemington Train Rides {year}: Black River & Western Railroad", "Black River & Western Railroad Tickets {year}: Train Rides"],
    h1: "Black River & Western Railroad Tickets and Schedule: Flemington Train Rides, Santa and Pumpkin Trains ({year})",
    desc: "Black River & Western Railroad train rides from Flemington and Ringoes, NJ in {year}: Christmas, pumpkin, Easter and summer trains, with dates and live prices.",
    lead: "The Black River & Western's Santa Express runs from Flemington to Ringoes and back, with Santa and Mrs. Claus aboard and a golden ticket for every child.",
    // facts: Hunterdon County Cultural and Heritage Commission marker "Flemington Railroad Company" on Church Street,
    // Flemington ("Opened 1854. First of town's three lines connected to the Bel-Del at Lambertville."); National
    // Register nomination, Lambertville Historic District (the railroad shops, begun after the Lambertville-Flemington
    // branch was completed in 1854, built locomotives and freight and passenger cars; in 1871 the Pennsylvania Railroad
    // took over the Belvidere Delaware and the shops became repair yards); blackriverrailroad.com About (friends with an
    // interest in steam, early 1960s, first trains Flemington to Ringoes on a lease from the Pennsylvania Railroad, later
    // bought the line; the 1854 railroad has never ceased serving local businesses) and Equipment Roster (No. 438, 1952;
    // coaches of 1914, 1923 and 1927)
    histLine: "The 1854 line that has never stopped hauling freight, and the friends who brought passengers back",
    hook: "In 1854 the Flemington Railroad opened its line from Flemington through Ringoes to Lambertville, where it met the Belvidere Delaware Railroad by the river; a Hunterdon County marker calls it the first of Flemington's three railroads. Lambertville soon had railroad shops that built locomotives and passenger cars, until the Pennsylvania Railroad took over the Belvidere Delaware in 1871 and turned them to repairs. In the early 1960s a group of friends who loved steam leased the Flemington line from the Pennsylvania for weekend trains to Ringoes, and later bought it. That 1854 track has never stopped carrying freight for local businesses, and today your family rides it behind a 1952 diesel in coaches from the 1910s and 1920s.",
    why: "Dec 9 2026, Search Console 90 days (28 days: 5 clicks, 732 impressions, position 25.2; the Santa Express ride page 16 clicks from 1,117). Museum page queries with 20+ impressions: 'flemington christmas train' (30, position 10.3, 0% vs 3%, under; the ride page ranks 5.6 for it), 'black river and western railroad' (23, 36.0), 'flemington train ride' (22, 7.0, 0% vs 5%, under), 'flemington santa train' (21, 8.6, 0% vs 3%, under; the ride page ranks 5.1), 'santa express flemington nj' (20, 16.8; the ride page ranks 7.8). Under 20: 'flemington train station' (13, 11.5), 'black river and western 60' (13, 40.5), 'black river railroad flemington' (12, 11.2), 'flemington train' (12, 11.4), 'black river train flemington nj' (10, 6.9), 'flemington railroad' (8, 5.8). The title leads with the searchers' own words for the train ride and keeps the railroad's name; the Christmas searches are left to the ride page, linked by name from the opener. Recheck 'flemington train ride' and the station searches 28 days after this ships." },
  "/museums/blue-ridge-scenic-railway-georgia": {
    rides: ["ga-blueridge"],
    // Dec 9 2026 (Matt: the next page to the Colebrookdale standard, "use Supermetrics to optimize pages so we maximize
    // CTRs"). Search Console, 90 days: the page's searches are the railway's name with tickets and prices; the biggest,
    // 'blue ridge scenic railway tickets' (80 at 13.2), has no click, while the one with "price" in it ('... tickets 2026
    // price', 25 at 8.0, 4%) is the only one on its CTR line. The old title ended on the Christmas train's own name,
    // which the ride page owns ('blue ridge christmas train' 11 at 8.3 there). Title, H1 and description lead with the
    // railway's name, Tickets, Prices and Schedule; the opener links the Holiday Express to its ride page by name.
    titles: ["Blue Ridge Scenic Railway Tickets {year}: Prices and Schedule", "Blue Ridge Train Tickets {year}: Scenic Railway Schedule"],
    h1: "Blue Ridge Scenic Railway Tickets, Prices and Schedule: Christmas, Toccoa River and Rail Bike Rides ({year})",
    desc: "Blue Ridge Scenic Railway tickets and prices for {year}: every Christmas train, Toccoa River ride and rail bike from Blue Ridge, GA, with dates and live prices.",
    lead: "The Blue Ridge Scenic Railway's Christmas train: the one-hour Holiday Express from the Blue Ridge depot, with Santa, carols and The Night Before Christmas.",
    // facts: New Georgia Encyclopedia, "Fannin County" (the Marietta and North Georgia Railroad arrived in summer 1886;
    // Blue Ridge incorporated October 24, 1887 at the terminus of the line; judges and lawyers found it hard to get from
    // the Blue Ridge station to the Morganton courthouse, so a referendum moved the seat, with a two-thirds majority, and
    // the legislature approved it December 13, 1895). brscenic.com/about (the Hook, the horseshoe curve east toward
    // Copperhill, and the conductor's cigar; the line bought twice and run as the L&N by 1905; the 1905 depot; the last
    // passenger train in 1951; L&N freight to 1987; restoration from 1990; excursions from 1998). Read December 9, 2026.
    histLine: "The railroad that built the town, moved the county seat and bent into the Hook",
    hook: "Blue Ridge exists because of this railroad. The Marietta and North Georgia reached the mountains in the summer of 1886, the town was incorporated at the end of its track the next year, and because judges and lawyers found it so hard to get from the train station to the old courthouse in Morganton, Fannin County voted to move its county seat here, approved in 1895. East of town the line bent into a horseshoe curve so sharp that crews called it the Hook, and swore a conductor whose cigar went out could lean from the caboose and get a light from the engineer. Passenger trains ended in 1951 and freight in 1987, people in Blue Ridge began bringing the line back in 1990, and today your family boards at the 1905 depot on Depot Street.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table): 'blue ridge scenic railway tickets' (80 impressions, position 13.2, 0% against a 1.5% line), 'blue ridge scenic railway tickets price' (25, 10.4, 0% against 1.5 to 3%): under their lines. On the line: 'blue ridge scenic railway tickets 2026 price' (25, 8.0, 4% against 3%). Past position 15 (no line): 'blue ridge scenic railway' (24, 31.8, 0%), 'blue ridge train' (20, 26.5, 0%), 'blue ridge train tickets' (20, 25.8, 0%). Smaller: 'blue ridge scenic railway tickets 2026' (17, 14.8), 'toccoa river train ride' (16, 21.6), 'blue ridge railway tickets' (14, 20.1), 'blue ridge ga train ride' (12, 31.7), 'is the blue ridge train running today' (6, 5.5). Ride page /christmas-train-rides/georgia/holiday-express-blue-ridge: 'blue ridge christmas train' (11, 8.3). Last 28 days: museum 7 clicks from 702 impressions (position 14.3); ride page 7 from 449 (13.4). Old title 'Blue Ridge Scenic Railway Tickets {year}: Holiday Express'. Recheck 'blue ridge scenic railway tickets' and the price searches 28 days after this ships." },
  "/museums/buckingham-branch-railroad-dillwyn-virginia": {
    rides: ["va-staunton", "va-louisa"],
    // Dec 9 2026 (batch 8, museum agent C, to the Colebrookdale standard). Search Console, 90 days: this page owns the
    // railroad's own name. The Virginia Scenic Railway and Staunton searches belong to /museums/virginia-scenic-railway-
    // staunton and the ride pages, so neither the title, the H1 nor the description names the Santa Express, Staunton's
    // Christmas train or the Virginia Scenic Railway; the opener links each Santa Express to its ride page instead.
    titles: ["Buckingham Branch Railroad Excursions {year}: Christmas Trains", "Buckingham Branch Railroad {year}: Excursions and Tickets"],
    h1: "Buckingham Branch Railroad Excursions and Schedule: Christmas, Scenic and Dining Trains ({year})",
    desc: "Buckingham Branch Railroad excursions for {year}: every Christmas, scenic and dining train it runs, with dates, seats left and live prices, and its history.",
    lead: "The Santa Express, the railroad's own Christmas train: about an hour with cookies, hot chocolate, holiday music and a personal visit from Santa.",
    names: { "va-staunton": "the Santa Express", "va-louisa": "the Santa Express" },
    // facts: buckinghambranch.com History (Bob Bryant joined the C&O the day after graduating from high school in the
    // early 1950s; retired after more than 30 years and came home from Baltimore to Buckingham County with Annie; the BB
    // created in 1988, the 17-mile Bremo to Dillwyn branch bought from CSXT, first train March 6, 1989, one locomotive and
    // two employees; the 199-mile Richmond & Alleghany Division leased from CSXT in 2004, hosting Amtrak's Cardinal for
    // 125 miles; dispatching from 2007; Virginia Southern 2009; Norfolk Division 2018; 275 miles, 14 locomotives today),
    // its Buckingham Division page (a rented locomotive; the office beside the restored Dillwyn Station), the Virginia
    // Scenic Railway's press room (began operations in 2022, owned and operated by the Buckingham Branch) and the Surface
    // Transportation Board's notice in the Federal Register, 69 FR 35704, June 25, 2004 (the lease application filed May
    // 26, 2004 for an approximately 199.7-mile CSXT line between Clifton Forge and AM Junction near Richmond, called the
    // C&O Line). Read December 9, 2026.
    histLine: "A retired C&O railroader, 17 miles of branch line and a first train pulled by a rented locomotive",
    hook: "Bob Bryant went to work for the Chesapeake & Ohio the day after he finished high school in the early 1950s. More than 30 years later he and his wife, Annie, came home to Buckingham County, and in 1988 they bought 17 miles of branch line between Bremo and Dillwyn from CSX. Their first train ran on March 6, 1989, with a rented locomotive and two employees. In 2004 the family railroad leased 199 miles of the old C&O line between Richmond and Clifton Forge, which also carries Amtrak's Cardinal, and in 2022 it began running passenger trains of its own, the Virginia Scenic Railway, from Staunton and Louisa.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table): 'buckingham branch railroad excursions' (27 impressions, position 8.4, 0% against a 3% line): under its line, so the title and H1 lead with it. 'buckingham branch railroad' (24, 12.5, 4.2% against 1.5%): on its line. Smaller: 'buckingham branch dilywn va' (13, 10.5, 0%), 'buckingham train station' (9, 6.7, 11%), 'buckingham branch' (5, 9.4), 'buckingham railroad' (5, 7.6), 'buckingham train' (4, 8.8). Last 28 days: 'buckingham branch railroad excursions' (17, 8.1, 0%); the page 4 clicks from 225 impressions (8.9). The ride pages /christmas-train-rides/virginia/santa-express-staunton and santa-express-louisa had no Search Console rows in 90 days; the Staunton and Santa Express searches ('staunton christmas train' 42 at 10.0, 'santa train staunton va' 22 at 12.8) land on /museums/virginia-scenic-railway-staunton. Old title 'Buckingham Branch Railroad {year}: Santa Express'. Recheck 'buckingham branch railroad excursions' 28 days after this ships." },
  "/museums/cape-may-seashore-lines-cape-may-county-new-jersey": {
    rides: ["nj-cape-may-county"],
    // Dec 9 2026 (batch 8, museum agent D, to the Colebrookdale standard). Search Console, 90 days: the page's own search,
    // 'cape may seashore lines', shows 60 times at position 8.4 with no click (line 3%), the one query over 20 impressions
    // and under its line. The old title led with "Santa Express Schedule", the train's own name, which the ride page
    // owns ('seashore lines santa express' at 5.2 with 19% CTR there). So the title answers the railroad's name with
    // Tickets, as Colebrookdale does, and names no train. Old title "Cape May Seashore Lines {year}: Santa Express
    // Schedule", old H1 "Cape May Seashore Lines: Santa Express Schedule from Richland and Tuckahoe ({year})".
    titles: ["Cape May Seashore Lines Tickets {year}: Christmas Trains", "Seashore Lines Railroad Tickets {year}: Christmas Trains", "Cape May Seashore Lines Tickets {year}"],
    h1: "Cape May Seashore Lines Tickets and Schedule: Christmas and Event Trains on the Old Reading Line ({year})",
    desc: "Cape May Seashore Lines tickets for {year}: every Christmas and event train with its dates, classes and live prices, from Richland and Tuckahoe stations.",
    names: { "nj-cape-may-county": "the Seashore Lines Santa Express" },
    lead: "The Seashore Lines Santa Express, the Cape May County Christmas train: 85 minutes from Richland or Tuckahoe, with Santa visiting each child at their seat.",
    // facts: seashorelines.org/Passenger/stations (the Woodbine Diamond War: the West Jersey and Seashore posted a night
    // watchman at sunset on May 16, 1894; before dawn on May 17 an Atlantic City Railroad train left Tuckahoe with the
    // assembled diamond and 75 track laborers, forced the watchman into a boxcar and locked it; the WJ&S sent a train
    // with 200 track workers from Belleplain and parked its locomotive on the crossing; ballast, dirt, track tools and
    // spikes thrown until the police and sheriff broke it up; a trial the next morning let the diamond go ahead; steel
    // bridge 1898. The Reading's "steel speedway" between Camden and Cape May City; Conrail commuter service suspended
    // October 2, 1981, freight September 10, 1983; Cape May Seashore Lines began passenger excursion and freight service
    // May 1, 1996. Tuckahoe's 1897 station; Richland's first passenger stop in 70 years on October 8, 2005).
    // FareHarbor items 171112, 171108, 564844, 564841 (the 85-minute trip, about 35 minutes each way). Read December 9, 2026.
    histLine: "The 1894 Woodbine Diamond War, and the steel speedway to the shore brought back in 1996",
    hook: "Before dawn on May 17, 1894, a Reading train left Tuckahoe with a ready-built rail crossing and 75 track men, locked the rival West Jersey line's night watchman in a boxcar at Woodbine and started laying it across his company's track. The West Jersey answered with 200 men from Belleplain and a locomotive parked on the spot, the two gangs threw ballast, spikes and tools until the sheriff broke it up, and a court let the crossing go ahead. That line became the Reading's steel speedway to the shore. Its last passenger train ran in 1981 and its last freight in 1983, and since May 1, 1996 the Seashore Lines has run both again, boarding families today at Tuckahoe's 1897 station and at Richland Village.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table): 'cape may seashore lines' (60 impressions, position 8.4, 0% against a 3% line): under its line, the only query over 20. Smaller: 'cape may christmas train' (7, 9.7), 'seashore lines railroad' (6, 6.0), 'cape may seashore lines railroad' (5, 14.4), 'seashore line' (5, 18.2), 'cape may santa train' (3, 21.0), 'cape may train ride' (3, 20.3), 'cape may seashore lines schedule' (2, 7.0), 'seashore lines santa express' (2, 15.5). Ride page /christmas-train-rides/new-jersey/seashore-lines-santa-express-richland-and-tuckahoe: 'tuckahoe christmas train' (28, 4.0, 7.1%), 'seashore lines santa express' (26, 5.2, 19.2%), 'tuckahoe train christmas' (20, 3.9, 5.0%), 'cape may santa train' (19, 6.8, 0%), 'richland christmas train' (18, 5.1, 0%). Last 28 days: museum 4 clicks from 216 impressions (position 12.6); ride page 35 from 1,053 (5.9). Old title 'Cape May Seashore Lines {year}: Santa Express Schedule'. Recheck 'cape may seashore lines' 28 days after this ships." },
  "/museums/colebrookdale-railroad-boyertown-pennsylvania": {
    rides: ["pa-colebrookdale", "pa-colebrookdale-night"],
    // Dec 8 2026 (Matt: "optimize h1, seo title, and description ... as much christmas train bookings as possible ...
    // without cannibalizing the christmas train ticket page"). Search Console, 90 days: this page owns the railroad's
    // name ('colebrookdale railroad tickets' 916 impressions at 7.5 but 0.66% CTR; schedule and car-name searches),
    // while the two ride pages own the event searches ('santa's polar bear express boyertown pa' at 1, 'boyertown santa
    // train' at 8) with titles "Boyertown, PA Santa Train" and "Boyertown, PA Christmas Train". So this page leads with
    // Colebrookdale and never with "Boyertown Christmas" or a train's own name, and sends Christmas bookings on to the
    // ride pages and FareHarbor from the opener, the Christmas card and the year calendar.
    titles: ["Colebrookdale Railroad Tickets {year}: Christmas Trains", "Colebrookdale Railroad Tickets {year}: Schedule and Fares"],
    h1: "Colebrookdale Railroad Tickets and Schedule: Christmas, Dinner and Secret Valley Trains ({year})",
    desc: "Colebrookdale Railroad tickets for {year}: every Christmas, dinner and Secret Valley train with its dates, cars and live prices, from the depot in Boyertown.",
    lead: "Colebrookdale Railroad tickets from Boyertown: Santa's Polar Bear Express, a pajama story train and dinner trains in Edwardian cars.",
    // Dec 8 2026 (Matt: "an engaging hook ... focused on the history not just booking"): the opener on the page. The lead
    // above stays the meta description (it answers 'colebrookdale railroad tickets'). Facts: colebrookdalerailroad.com
    // history page (Rutter, 1720, Pennsylvania's first blast furnace, Ironstone Creek), and the page's own researched story
    // the line under "Learn the history of Colebrookdale Railroad" on its Christmas train pages
    histLine: "Pennsylvania's first blast furnace, Thomas Edison's weekly rides and the Secret Valley you ride through",
    hook: "Pennsylvania's iron industry was born in this valley. In 1720 Thomas Rutter fired the Colebrook Dale Furnace near Boyertown, the first blast furnace in Pennsylvania, and the railroad still follows Ironstone Creek past the old forge sites. Civil War veterans dug its rock cuts by hand, Thomas Edison rode the line every week for six years hunting a rare iron ore, and today your family rides the same Secret Valley in restored Edwardian cars.",
    why: "Dec 8 2026, last 90 days: 'colebrookdale railroad tickets' (916 impressions, position 7.5) leads by far; then 'boyertown christmas train' (59), 'colebrookdale railroad' (53), 'boyertown train ride' (52), 'boyertown train' (50), 'colebrookdale railroad tickets for seniors' (43, position 4), 'boyertown santa train' (37) and 'colebrookdale railroad ticket prices' (36). Dinner and car names ('dining car', 'woodland car', 'beaver car', 'boyertown train dinner tickets') follow, so the H1 names the dinner trains too." },
  "/museums/conway-scenic-railroad-north-conway-new-hampshire": {
    rides: ["nh-conway-day", "nh-conway-evening"],
    // Dec 9 2026 (museum agent A, to the Colebrookdale standard; the post was also converted to the A&M design). Search
    // Console, 90 days to Dec 8: the museum page owns the railroad's name with tickets and prices ('conway scenic
    // railroad tickets' 334 impressions at position 8.3, 0% CTR; 'north conway scenic railroad ticket prices' 16 at 5.3;
    // 'north conway scenic railroad tickets' 13 at 7.5; 'conway scenic railroad ticket prices for seniors' 12 at 3.2).
    // The official site ranks first for the brand, so the title wins the second click with Prices and Schedule. The
    // Christmas ride pages own their own names ('north conway polar express 2026' 76 at 5.9 on the Journey to the North
    // Pole page), so no train is named in the title, H1 or description.
    titles: ["Conway Scenic Railroad Tickets {year}: Prices and Schedule", "North Conway Scenic Railroad Tickets {year}: Prices"],
    h1: "Conway Scenic Railroad Tickets and Schedule: Valley, Crawford Notch, Snow and Christmas Trains ({year})",
    desc: "Conway Scenic Railroad tickets for {year}: prices and schedule for every valley, Crawford Notch, snow and Christmas train from North Conway, with live prices.",
    lead: "Conway Scenic Railroad's Christmas trains: Santa's Holiday Special by day, and Journey to the North Pole by night from North Conway.",
    // facts: National Register nomination, North Conway Depot and Railroad Yard (listed 1979; station 1874, architect
    // Nathaniel J. Bradlee, said to have been inspired by a Portsmouth, Great Falls and Conway Railroad official's visit to
    // Russia, original black walnut wainscoting, terminus for ski trains from Boston from the 1930s to the 1950s, four-stall
    // roundhouse believed built at the same time by the same carpenters, turntable worked by the locomotives' air
    // brakes); conwayscenic.com Our Story (lines of 1871 and 1872, Levy and Reed bought the property in 1965, Dwight
    // Smith arrived on a re-created Snow Train in February 1968, first 94 tickets on August 4, 1974, Mountain Division
    // since 1995)
    histLine: "The 1874 station built after a trip to Russia, and the Snow Train that brought its rescuer to town",
    hook: "North Conway's station went up in 1874 for the Portsmouth, Great Falls and Conway Railroad, designed by Nathaniel J. Bradlee and said to have been inspired by a railroad official's trip to Russia: twin towers, a curved mansard roof and black walnut wainscoting that is still inside. From the 1930s to the 1950s it was the end of the line for ski trains from Boston. In February 1968 a re-created Snow Train brought Dwight Smith to town, and he saw the old station, the roundhouse and the mountains and set out to save them. On August 4, 1974, his railroad sold its first 94 tickets, and your family still boards at that 1874 depot, with the old roundhouse beside the yard.",
    why: "Dec 9 2026, Search Console 90 days (28 days: 3 clicks, 637 impressions, position 11.4; Journey to the North Pole page 3 from 413, Santa's Holiday Special page 3 from 224). Museum page queries with 20+ impressions: 'conway scenic railroad tickets' (334, position 8.3, 0% vs 3%, under), 'conway scenic railroad' (35, 13.5, 0% vs 1.5%, under). Under 20: 'north conway scenic railroad ticket prices' (16, 5.3), 'north conway scenic railroad tickets' (13, 7.5), 'conway scenic railroad ticket prices for seniors' (12, 3.2, 1 click), 'conway scenic railroad prices' (6, 5.7), 'conway railroad tickets' (6, 5.8). The old title ('Conway Scenic Railroad Tickets {year}: Christmas Trains') was under its line on the tickets search, so the new one promises the prices and the schedule. Recheck 'conway scenic railroad tickets' 28 days after this ships." },
  "/museums/cooperstown-and-charlotte-valley-railroad-milford-new-york": {
    rides: ["ny-milford"],
    names: { "ny-milford": "the Santa Claus Express" },
    // Dec 9 2026 (batch 7, museum agent B; Matt: "use Supermetrics to optimize pages so we maximize CTRs"). Search
    // Console, 90 days: no query on this page reaches 20 impressions. The railroad's name sits on page three
    // ('cooperstown and charlotte valley railroad' 13 at 25.8 and its spellings about 11 more at 22 to 33), while the
    // train ride searches sit near page one ('milford train ride' 9 at 9.6, 'cooperstown train ride' 7 at 10.7,
    // 'cooperstown train schedule today' 3 at 7.7, 'cooperstown railroad ride tickets' 1 at 8). The ride page owns the
    // Christmas searches ('cooperstown christmas train' 23 at 9.0, 'cooperstown santa train' 15 at 8.6). So the title
    // leads with the train ride search and keeps the railroad's name; the old one ended on "Santa Train".
    titles: ["Cooperstown Train Ride {year}: Charlotte Valley Railroad", "Cooperstown & Charlotte Valley Railroad Tickets {year}"],
    h1: "Cooperstown & Charlotte Valley Railroad Tickets and Schedule: Santa, Themed and Fall Foliage Trains ({year})",
    desc: "Cooperstown train ride tickets for {year}: every Santa, Easter, dinosaur, pirate and fall train from the Milford depot, with dates, cars and live prices.",
    lead: "The Santa Claus Express: a 2.5-hour daytime Santa train from the Milford depot along the upper Susquehanna, with goodies and holiday lights.",
    // facts: cooperstowntrain.com, History of the CACV (read December 9, 2026): Articles of Association for the
    // Cooperstown and Susquehanna Valley in 1865; first train July 14, 1869, broad gauge (6 feet) to match the Albany &
    // Susquehanna; on May 28, 1876 the entire 16 miles "narrowed up", "the work being completed by 4 p.m."; the
    // Cooperstown and Charlotte Valley formed in 1888 by "men in Cooperstown" because Thomas Cornell was "procrastinating"
    // in extending the Ulster & Delaware west; the planned route ran up the Charlotte Valley to a connection with the West
    // Shore Railroad; tracklayers reached Davenport Center early in February 1890; Cornell died March 30, 1890, further
    // work stopped, and the track "ended at Davenport Center and there it remained for many a year"; the Leatherstocking
    // Chapter NRHS bought the line in 1996 and reopened it for excursions in 1999. William G. Pomeroy Foundation historic
    // marker "Railroad Junction" (2025, grant to the Leatherstocking Railway Historical Society): the 16-mile line met
    // the Albany & Susquehanna at Cooperstown Junction on a wye; excursions run on 8 miles of the northern portion.
    histLine: "The 1888 railroad that stopped when Thomas Cornell died, and 16 miles regauged in a single day in 1876",
    hook: "In 1888 a group of Cooperstown men grew tired of waiting for Thomas Cornell to push his Ulster and Delaware Railroad west, so they set out to build their own line up the Charlotte Valley toward a connection with the West Shore Railroad. Their tracklayers reached Davenport Center in February 1890. Cornell died that March, the work stopped, and the rails stayed where they ended for years. The line they built from was older still: its first train ran on July 14, 1869, on broad gauge track six feet wide, and on May 28, 1876 crews narrowed all 16 miles to standard gauge, finishing by 4 in the afternoon. Volunteers bought the railroad in 1996, and your family boards at the Milford depot to ride its northern half.",
    why: "Dec 9 2026, Search Console 90 days (CTR line from the playbook table): page total 3 clicks from 525 impressions at 14.3 (28 days: 2 from 255 at 18.4). No query reaches 20 impressions. Train ride searches: 'milford train ride' 9 at 9.6, 0%; 'cooperstown train ride' 7 at 10.7, 0%; 'cooperstown train schedule today' 3 at 7.7; 'milford train' 2 at 8; 'cooperstown railroad ride tickets' 1 at 8. The railroad's name: 'cooperstown and charlotte valley railroad' 13 at 25.8, 'cooperstown & charlotte valley railroad' 4 at 33.3, 'charlotte valley railroad' 3 at 26, 'charlotte valley railroad cooperstown ny' 2 at 7.5; 'cooperstown and charlotte valley railroad photos' 5 at 9; 'columbia to cooperstown train' 9 at 21.1; 'leatherstocking railway museum' 7 at 29. Ride page /christmas-train-rides/new-york/santa-claus-express-milford (8 clicks from 283 at 7.8): 'cooperstown christmas train' 23 at 9.0, 0% (under its 3% line), 'cooperstown santa train' 15 at 8.6, 'santa train cooperstown ny' 12 at 9.7. Old title 'Cooperstown & Charlotte Valley Railroad {year}: Santa Train'. Recheck 'cooperstown train ride' and 'milford train ride' 28 days after this ships." },
  "/museums/coopersville-and-marne-railway-michigan": {
    rides: ["mi-coopersville"],
    // Dec 9 2026 (museum agent 1, to the Colebrookdale standard). Search Console, 90 days to Dec 8: the museum page
    // owns the town's train ride and the railroad's name ('coopersville train' 400 impressions at position 8.2, 0.75%
    // CTR; 'coopersville train ride' 258 at 6.8, 0%; 'coopersville train schedule and prices' 102 at 6.0, 0%), every
    // one far under its CTR line, while the Christmas searches already go to the ride page and the Christmas event page
    // ('coopersville santa train 2026' at 1.3 on the ride page and 4.5 on the event page; 'santa train coopersville'
    // 426 at 5.6 on the event page). The old title ("Coopersville Christmas Train...: Santa Train Tickets") reached
    // into those; the new one leads with the searcher's words for the ride, schedule and prices. The Santa Train is
    // sold out for 2026 (all 12 departures left, FareHarbor, Dec 8), so the title and H1 do not name it.
    titles: ["Coopersville Train Ride {year}: Schedule, Prices and Tickets", "Coopersville & Marne Railway Tickets {year}: Train Schedule"],
    h1: "Coopersville & Marne Railway Tickets and Schedule: Christmas, Pumpkin and Theme Train Rides ({year})",
    desc: "Coopersville train ride schedule and prices for {year}: every Christmas, fall and theme train to Marne, with dates, seat classes, live prices and history.",
    lead: "Coopersville & Marne's Santa Train, west of Grand Rapids: Santa on board with a gift for every child, and elves in every car.",
    // facts: mitrain.net About Us history (track laid through Coopersville and Marne in summer 1858 by the Detroit and
    // Milwaukee; Central Michigan planned to abandon Coopersville to Marne in 1989; company incorporated July 13, 1989;
    // all-volunteer crews; coaches over 100 years old); Michigan Department of Transportation, "Michigan's Railroad
    // History" (July 4, 1858 first regularly scheduled passenger train into Grand Rapids; 1989 Coopersville and Marne
    // Railway bought the line from Central Michigan; July 4, 1990 its first revenue passenger run); Grand Rapids
    // Historical Commission, "Taking the Train" (the Detroit, Grand Haven and Milwaukee gave Grand Rapids its first rails
    // in 1858 and its only rails until 1869; Detroit to Grand Haven, then a steamboat across Lake Michigan to Milwaukee)
    histLine: "The first railroad into Grand Rapids, and the volunteers who saved six miles of it in 1989",
    hook: "Grand Rapids got its first railroad on this line. The Detroit and Milwaukee laid its track through Coopersville and Marne in the summer of 1858, and on July 4 of that year the first scheduled passenger train reached the city; for eleven years it was the only railroad there, running on to Grand Haven, where a steamboat crossed Lake Michigan to Milwaukee. In 1989 a later owner planned to abandon the six miles from Coopersville to Marne, so local railroaders formed a company and bought them, and on July 4, 1990, 132 years to the day after that first train, they carried their first paying passengers. Volunteers still crew every train, and today your family rides coaches more than a century old over the line laid in 1858.",
    why: "Dec 9 2026, Search Console 90 days (28 days: 15 clicks, 1,799 impressions, position 8.4, 0.83% CTR). Museum page queries with 20+ impressions, all under their CTR line: 'coopersville train' (400, position 8.2, 0.75% vs 3%), 'coopersville train ride' (258, 6.8, 0% vs 5%), 'coopersville train schedule and prices' (102, 6.0, 0% vs 5%), 'coopersville christmas train' (79, 9.5, 0%; a ride page search), 'marne train' (51, 6.9, 0%), 'coopersville & marne railway tickets' (49, 7.0, 4.1% vs 5%), 'coopersville & marne railway' (43, 8.4, 0%), '311 danforth street, coopersville' (29, 7.5, 0%), 'mitrain mi' (29, 7.1, 0%), 'christmas train coopersville' (26, 10.1, 0%), 'coopersville and marne railway' (25, 14.5, 0%), 'coopersville marne train' (25, 7.6, 0%), 'marne christmas train' (24, 8.9, 0%), 'train in coopersville' (21, 7.4, 4.8%), 'coopersville train ride schedule' (20, 7.1, 0%), 'santa train coopersville' (20, 11.2, 0%). The ride page and the event page own the Santa searches. Recheck 'coopersville train ride' and 'coopersville train schedule and prices' 28 days after this ships." },
  "/museums/cumbres-and-toltec-scenic-railroad-antonito-colorado": {
    rides: ["co-antonito"],
    // Dec 9 2026 (batch 8, museum agent J, to the Colebrookdale standard). The old title ("Cumbres & Toltec Santa Train
    // {year}: Antonito Holiday Express") was the ride page's own title turned around ("Antonito Santa Train 2026: Cumbres
    // & Toltec Holiday Express"), so the two pages competed for the same search. The museum page now owns the railroad's
    // name with Tickets and Schedule, as the model page does, and names no train; the ride page keeps the Santa searches.
    titles: ["Cumbres & Toltec Tickets {year}: Christmas and Steam Trains", "Cumbres & Toltec Scenic Railroad Tickets {year}"],
    h1: "Cumbres & Toltec Scenic Railroad Tickets and Schedule from Antonito: Christmas and Steam Trains ({year})",
    desc: "Cumbres & Toltec Scenic Railroad tickets for {year}: every Christmas and steam train from the Antonito depot, with dates, classes, live prices and history.",
    lead: "Santa's Holiday Express: a round trip from Antonito to Lava and back with Santa on board, hot chocolate, cookies and candy canes.",
    // facts: cumbrestoltec.com Cumbres & Toltec History (built 1880 as part of the Rio Grande's narrow gauge San Juan
    // Extension to the San Juan silver mines; the 1893 repeal of the Sherman Act kept it from being widened; in 1969 the
    // ICC let the Rio Grande abandon its remaining narrow gauge main line, "ending the last use of steam locomotives in
    // general freight service in the United States"; most of the track was dismantled soon after; in 1970 Colorado and
    // New Mexico jointly bought Antonito to Chama, nine steam locomotives, over 130 freight and work cars and the Chama
    // yard for $547,120; tourists from the next year) and About page (64 miles, 11 state line crossings, National
    // Historic Landmark 2012, owned by both states). National Register of Historic Places nomination, "Cumbres and
    // Toltec Scenic Railroad" (Form 10-300, nominated April 28, 1972, entered February 16, 1973; NPGallery): the line was
    // "laid out and constructed by men using black powder, mules and dump carts", and "the physical appearance of the
    // railroad is much the same today as it was in 1880, when the line was built, except for the size of the locomotives
    // and the weight of the rail". All read December 9, 2026.
    histLine: "The narrow gauge line two states bought in 1970, when the last steam freight service in the U.S. ended",
    hook: "In 1969 the Interstate Commerce Commission let the Rio Grande abandon its last narrow gauge main line, and with it ended the last steam locomotives in general freight service in the United States. Most of that track was torn up, but Colorado and New Mexico bought the most scenic 64 miles together in 1970, from Antonito over Cumbres Pass to Chama, with nine steam engines and more than 130 cars, for $547,120. The line had been built in 1880 by men with black powder, mules and dump carts to reach the silver mines of the San Juans, and when it was nominated to the National Register in 1972 it looked much the same as it had in 1880, apart from bigger locomotives and heavier rail. The two states still own it, and today your family boards at the Antonito depot on the Colorado end.",
    why: "Dec 9 2026, Search Console 90 days: the museum page 107 impressions at an average position of 15.0, 1 click (0.93%); 28 days 31 impressions at 7.8, 1 click. No query has 20 impressions, so none could be measured against the CTR line (playbook 3a). Its own queries are the railroad's name and its calendar and tickets: 'cumbres and toltec calendar' 5 at 38.2, 'cumbres toltec' 5 at 38.6, 'cumbres & toltec scenic railroad tickets' 1 at 3, 'cumbres and toltec dinner train' 1 at 1, 'antonito train' 1 at 9, 'toltec colorado' 2 at 5. The same brand searches show more often on the Chama, New Mexico museum page ('cumbres toltec' 37 at 32.1, 'cumbres and toltec' 35 at 43.9, 'cumbres toltec railroad' 32 at 38.8, 'cumbres & toltec' 30 at 45.7). The Antonito Santa train ride page had no impressions in 90 days. Recheck 'cumbres and toltec calendar' and the tickets search 28 days after this ships." },
  "/museums/danbury-railway-museum-connecticut": {
    rides: ["ct-danbury"],
    // Dec 9 2026 (batch 7, museum agent A, to the Colebrookdale standard). Search Console, 28 days to Dec 8: the page's
    // own search, 'danbury railway museum tickets', shows 54 times at position 6.7 with no click (line 7 to 8%), the
    // biggest miss on the page. The old title led with "Danbury Christmas Train" and its second choice with "Danbury
    // Santa Train", the searches the ride page owns ('danbury christmas train' at 4.2 and 'danbury santa train' at 4.5 on
    // /christmas-train-rides/connecticut/santa-trains-danbury; the museum page shows for them at 9.5 and 9.6 with no
    // click). So the title now answers the tickets search in the searcher's words, adds the hours people come for, and
    // names no train. Old title "Danbury Christmas Train {year}: Danbury Railway Museum", old H1 "Danbury Railway
    // Museum: Santa Trains ({year})".
    titles: ["Danbury Railway Museum Tickets {year}: Santa Train and Hours", "Danbury Railway Museum Tickets {year}: Christmas Trains"],
    h1: "Danbury Railway Museum Tickets and Schedule: Santa Trains, Yard Rides and Cab Rides ({year})",
    desc: "Danbury Railway Museum tickets for {year}: Santa train dates, weekend yard rides, cab rides, hours, admission and live prices at the 1903 Union Station.",
    names: { "ct-danbury": "the First Gift Express" },
    lead: "The Danbury Railway Museum's Santa train: a ride through the lit rail yard, then the first gift of Christmas from Santa and Mrs. Claus.",
    // facts: National Register of Historic Places nomination, "New Haven Railroad Danbury Turntable" (NRIS 05001048,
    // listed September 15, 2005; prepared by Bruce Clouette for the Connecticut Commission on Culture & Tourism): the
    // only surviving intact turntable in Connecticut; Danbury's railroads came under the New Haven in the 1890s (the
    // Housatonic leased 1892, the New England 1898), which gave the city one depot on White Street and moved freight and
    // repairs from Railroad Place to the White Street yards; the old turntable on Railroad Place was only 48 feet across,
    // "appropriate for the small 4-4-0 steam engines of the 1870s"; the 95-foot 4-inch girder, designed and built by Geo.
    // P. Nichols & Bro. of Chicago (fabricated by the American Bridge Company, completed 1916), could handle "all but the
    // very largest" New Haven steam engines; it lies several hundred yards east of the station. Danbury Railway Museum,
    // Turntable page: repair facility begun 1917, roundhouse torn down January 1966, two fires in the back shops,
    // volunteers dug the pit out and had the table turning again in the early 2000s. Union Station page: three
    // railroads, one depot opened July 13, 1903; Hitchcock filmed Strangers on a Train there (1951). All read December
    // 9, 2026. The two sources date the table differently (1916 completed, 1917 begun), so the hook gives no year.
    histLine: "The New Haven's 95-foot steam turntable, the last intact one in Connecticut, beside the 1903 station Hitchcock filmed",
    hook: "Danbury's first railroad turntable, on Railroad Place, was only 48 feet across, sized for the little steam engines of the 1870s. Once the New Haven Railroad had taken over the hat city's railroads in the 1890s, it gave them one depot, the 1903 Union Station on White Street, and moved its repair shops into the yard behind it, where a 95-foot turntable built by George P. Nichols & Bro. of Chicago could swing all but its very largest steam engines. Steam ended, the engine house came down in 1966 and fires gutted the back shops, yet that table is the only intact railroad turntable left in Connecticut. Volunteers dug it out of the rubble and have it turning again, several hundred yards from the curved platform Alfred Hitchcock filmed for Strangers on a Train.",
    why: "Dec 9 2026, Search Console 28 days to Dec 8: museum page 'danbury railway museum tickets' 54 impressions at 6.7 (0% CTR, line 7 to 8%: under), 'danbury christmas train' 40 at 9.5 (0%, line 3%) and 'danbury santa train' 32 at 9.6 (0%, line 3%), both owned by the ride page, which ranks 4.2 and 4.5 for them. Under 20: 'santa train danbury ct' 7 at 7.1, 'danbury railway museum' 6 at 10.5, 'danbury railroad museum' 4 at 10.5. 90 days: 'danbury railway museum tickets' 60 at 6.8, 'danbury christmas train' 44 at 9.1, 'danbury santa train' 38 at 8.8, all 0 clicks. Page totals, 28 days: museum 0 clicks from 268 impressions (8.7); Santa train ride page 15 from 195 (6.1). Recheck 'danbury railway museum tickets' 28 days after this ships." },
  "/museums/east-broad-top-railroad-rockhill-furnace-pennsylvania": {
    rides: ["pa-ebt"],
    // Dec 9 2026 (museum agent C, to the Colebrookdale standard). Search Console, 90 days: 1,388 impressions at an
    // average position of 26.4 and 2 clicks, nearly all on queries too small to be listed; no single query reached 20
    // impressions, so no CTR line applies. The listed ones are the railroad's own name and its schedule ('east broad
    // top railroad schedule', 'east broad top railroad christmas', 'east broad top railroad and coal company upcoming
    // events', 'ebt railroad'). The ride page /christmas-train-rides/pennsylvania/christmas-in-coal-country-rockhill-furnace
    // is titled "Christmas in Coal Country Train Ride {year}: East Broad Top" and owns the train's name (158 impressions
    // at 7.4), so this page leads with the railroad's name, Tickets and Schedule. Old title "East Broad Top Railroad
    // Tickets {year}: Christmas Train", old H1 "East Broad Top Railroad: Christmas in Coal Country ({year})".
    titles: ["East Broad Top Railroad Tickets {year}: Christmas Trains", "East Broad Top Tickets {year}: Christmas and Steam Trains"],
    h1: "East Broad Top Railroad Tickets and Schedule: Christmas, Steam Excursions and Shop Tours ({year})",
    desc: "East Broad Top Railroad tickets for {year}: every Christmas train, steam excursion and shop tour with dates, cars and live prices, from Orbisonia Station.",
    lead: "Christmas in Coal Country: an hour behind a century-old steam engine in coal-stove-heated cars, with Santa visiting every family.",
    // facts: eastbroadtop.com History (abandonment filed November 1955; the last main line runs, pulled by No. 17, on
    // April 6, 1956; the Kovalchick Salvage Company bought the railroad and "almost nothing is scrapped"; the Orbisonia
    // station built in 1906; the EBT Foundation bought the railroad in 2020). National Register of Historic Places /
    // National Historic Landmark nomination, East Broad Top Railroad (NRIS 66000666, NPGallery): "with one exception,
    // the approximately thirty-three miles of the main line are intact", the Rockhill shops still house their original
    // belt-driven machinery, six Baldwin Mikados survive. The 1960 bicentennial restart and the 1964 landmark designation
    // from the railroad's site and the page's own history. Christmas in Coal Country: coal-stove-heated cars, Santa at
    // every family (the FareHarbor listing and the railroad's event page).
    histLine: "The coal railroad a scrap dealer bought in 1956 and never cut up: 33 miles, six steam engines and the shops left where they stood",
    hook: "In November 1955, with its coal business all but gone, the East Broad Top filed to abandon the line, and on April 6, 1956 engine No. 17 pulled its last main line train. A salvage company bought the whole railroad for scrap, and then almost nothing was scrapped. The crews left the six Baldwin steam engines in the roundhouse and the belt-driven tools in the shops, and when the National Park Service wrote up the line for the National Register it found nearly all 33 miles of main line still in place. The Kovalchick family put trains back on a few miles of it for the twin boroughs' bicentennial in 1960, it became a National Historic Landmark in 1964, and the nonprofit EBT Foundation bought it in 2020. Today your family boards at the same 1906 Orbisonia station for an hour in coaches warmed by coal stoves, with Santa coming through the train.",
    why: "Dec 9 2026, Search Console 90 days: museum page 2 clicks from 1,388 impressions at position 26.4; no query had 20 impressions (all under the CTR table's floor), so nothing to measure against its line. Listed: 'east broad top railroad schedule' (1, 54), 'east broad top railroad christmas' (1, 49), 'east broad top railroad and coal company upcoming events' (1, 20), 'east broad top 10' (3, 92). Ride page (Christmas in Coal Country) 158 impressions at 7.4, no clicks. Last 28 days: museum 1 click from 672 impressions (34.7); ride page 0 from 144 (7.1). Recheck the railroad's name and 'east broad top railroad tickets' 28 days after this ships." },
  "/museums/everett-railroad-hollidaysburg-pennsylvania": {
    rides: ["pa-hollidaysburg"],
    names: { "pa-hollidaysburg": "the Santa Express" },
    // Dec 9 2026 (batch 8, museum agent E; Matt: "use Supermetrics to optimize pages so we maximize CTRs"). Search
    // Console, 90 days: the museum page's one search with 20 or more impressions is the railroad's name, 'everett
    // railroad' (21 at 7.9, no click, under its 3% line); then the town's train ride searches ('hollidaysburg train' 9
    // at 8.9, 'hollidaysburg train ride' 7 at 8.1, 'train rides altoona pa' 7 at 8.0, 'everett train ride' 6 at 8.8,
    // 'hollidaysburg train ride schedule' 5 at 10, 'the everett railroad company tickets' 5 at 9.6). Every Santa Express
    // search goes to the ride page ('everett railroad santa express' 94 at 8.1). The old title and H1 named the Santa
    // Express, the ride page's train, so they now lead with the railroad's name and Tickets, then Hollidaysburg Train
    // Rides; the H1 and description cover every kind of train and no train's name.
    titles: ["Everett Railroad Tickets {year}: Hollidaysburg Train Rides", "Hollidaysburg Train Rides {year}: Everett Railroad Tickets"],
    h1: "Everett Railroad Tickets and Schedule: Christmas, Steam and Fall Foliage Train Rides from Hollidaysburg ({year})",
    desc: "Everett Railroad tickets for {year}: every Christmas, steam, summer and fall foliage train from Hollidaysburg near Altoona, with dates, cars and live prices.",
    lead: "The Everett Railroad's Santa Express: a one-hour steam train round trip from Hollidaysburg, near Altoona, with Santa, cocoa and cookies.",
    // facts: everettrailroad.com History and Equipment pages (read December 9, 2026): the Huntingdon & Broad Top
    // Mountain Railroad abandoned operations in March 1954 after 102 years, and No. 38, its last operable engine, was used
    // by the scrap contractor to dismantle the line; in April 1954 the new Everett Railroad Company bought four miles in
    // and around the borough of Everett, and its archives show it meant to buy No. 38 but chose a diesel; dormant since
    // 1982; in 1983 Alan Maples, 21, of Bethesda, Maryland, bought it with the money his parents had saved for his college
    // education; freight again from August 1984; 23 miles today; No. 38 bought at the Knox & Kane auction in fall 2008;
    // No. 11 (Alco, 1920, one of 54 engines built for Cuba's sugar cane fields and left unsold) back in service in fall
    // 2015. ExplorePAHistory.com, Corning and Blossburg Railroad [Bituminous Coal] marker: the Huntingdon and Broad Top
    // was completed through the western Broad Top coal field in 1856, connecting with the Pennsylvania Railroad at
    // Huntingdon.
    histLine: "The short line a 21-year-old bought with his college fund in 1983, and the 1920 steam engine built for Cuba that pulls it",
    hook: "In March 1954 the Huntingdon & Broad Top Mountain Railroad, which had hauled Broad Top coal for 102 years, shut down, and its last working steam engine, No. 38, was put to work helping the scrap crew pull up the line. That April a brand new company bought four miles of it around the borough of Everett and kept serving the town; its papers show it nearly bought No. 38 too. By 1982 the little Everett Railroad had gone dormant. In 1983 Alan Maples, a 21-year-old from Bethesda, Maryland, who had grown up building model railroads, bought it with the money his parents had saved for his college education, and he grew it into 23 miles of working freight line around Hollidaysburg. In 2008 he bought No. 38 at auction, and since 2015 your family has been able to ride from Hollidaysburg behind No. 11, a 1920 steam engine built for Cuba's sugar cane fields and sold instead to a Rhode Island short line.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table): 'everett railroad' (21 impressions, position 7.9, 0% against a 3% line), under its line. Smaller, no clicks: 'hollidaysburg train' (9, 8.9), 'hollidaysburg train ride' (7, 8.1), 'train rides altoona pa' (7, 8.0), 'everett train ride' (6, 8.8), '244 pullman drive hollidaysburg pa' (6, 10.5, plus 4 more for the full address), 'hollidaysburg train ride schedule' (5, 10), 'the everett railroad company tickets' (5, 9.6). Page total 0 clicks from 484 impressions (8.1). Ride page /christmas-train-rides/pennsylvania/santa-express-hollidaysburg: 'everett railroad santa express' (94, 8.1, 0%, under its 3% line), 'santa express everett railroad' (23, 8.2, 0%), 'santa train rides near me' (20, 5.8, 0%), 'hollidaysburg christmas train' (18, 4.3, 0%), 'santa express hollidaysburg pa' (13, 4.5, 0%), 'hollidaysburg santa train' (12, 5.7, 0%), all in the last 7 days. Last 28 days: museum 0 clicks from 180 impressions (8.4); ride page 7 from 713 (7.0). Old title 'Everett Railroad {year}: Santa Express from Hollidaysburg'. Recheck 'everett railroad' and the Hollidaysburg train ride searches 28 days after this ships." },
  "/museums/florida-railroad-museum-parrish": {
    rides: ["fl-parrish"],
    names: { "fl-parrish": "the North Pole Express" },
    // Dec 9 2026 (batch 7, museum agent F, to the Colebrookdale standard). Search Console, 90 days: the museum page
    // shows for the museum's own name and its town's train rides ('frrm', 'florida railroad museum upcoming events',
    // 'florida railroad museum tickets', 'parrish train ride', 'parrish train ride prices', 'parrish railroad museum'),
    // none with 20 impressions yet. Every North Pole Express and Polar Express search ('north pole express parrish fl'
    // 196 impressions, 'polar express parrish fl' 87) goes to the ride page, which owns the train's name, so the title
    // and H1 lead with the museum's name, Tickets and Schedule, never the train's name or a price.
    titles: ["Florida Railroad Museum Tickets {year}: Parrish Train Rides", "Florida Railroad Museum {year}: Tickets and Events"],
    h1: "Florida Railroad Museum Tickets and Schedule: Christmas, Weekend and Themed Train Rides in Parrish ({year})",
    desc: "Florida Railroad Museum tickets for {year}: every Christmas, weekend and themed train from Parrish, with upcoming events, dates, classes and live prices.",
    lead: "The North Pole Express: a 45-minute train from Parrish to the museum's North Pole to see Santa, with cookies, hot chocolate and campfires.",
    // facts: Kent Chetlain, "Railroad Chronology of Southwest Florida" (Manatee County Public Library System, 1992,
    // MCHS-M-0015, page 13: 1902, the Seaboard subsidiary United States & West Indies Railroad & Steamship Co. builds
    // Manatee County's first rail line linked to the rest of the nation, from Durant and Turkey Creek through Parrish and
    // Ellenton to Palmetto; 1967, ACL and SAL merge July 1; 1987, CSX sells its Parrish subdivision, Florida Power &
    // Light buys the right of way through Parrish to keep a rail link to its Parrish generating plant; 1991, the Florida
    // Gulf Coast Railroad Museum of Tampa signs a lease for weekend and holiday trains from Parrish to Willow; 1992,
    // all-volunteer service begins, nearly 40,000 riders the first year); frrm.org About (line downgraded after 1967,
    // abandoned 1986, run entirely by volunteer members), Passenger Rail Cars (Seaboard 6203, Silver Meteor, 1939; ACL
    // 214, Champion, 1940; 6324, Ringling elephant car for some 25 years) and North Pole Express pages (45-minute ride,
    // Santa in his private office). Read December 9, 2026.
    histLine: "The 1902 Seaboard line a power company kept and volunteers brought back, where old rivals' cars now ride in one train",
    hook: "In 1902 a Seaboard Air Line company laid the first railroad to link coastal Manatee County to the rest of the country, south from Hillsborough County through Parrish to Palmetto. Once the Seaboard merged with its rival, the Atlantic Coast Line, in 1967, the branch was downgraded, and in 1987 CSX sold it; a power company bought the track through Parrish to keep a rail link to its generating plant there. In 1991 a volunteer museum from Tampa signed a lease to run trains on it, and when they began in 1992 nearly 40,000 people rode the first year. Today a Seaboard Silver Meteor coach and an Atlantic Coast Line Champion coach ride in the same train, beside an open car that once carried Ringling circus elephants, and at Christmas your family takes it 45 minutes to a North Pole where Santa waits in his private office.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table): no query reached 20 impressions, so none could be measured against its line. Listed: 'frrm' (12 impressions, position 7.1, 0%), 'florida railroad museum upcoming events' (9, 13.3, 0%), 'parrish train ride' (6, 9.7), 'parrish train ride prices' (6, 8.5), 'parrish fl train ride' (6, 10.7), 'parrish railroad museum' (5, 9.6), 'parrish train' (5, 22.6), 'polar express train ride sarasota' (6, 8.2), 'florida railroad museum tickets' (3, 15.7), 'florida railroad museum' (3, 1.0, 1 click). Page totals: 90 days 3 clicks from 453 impressions (0.7%, position 11.2); 28 days 2 from 229 (13.9). Ride page /christmas-train-rides/florida/north-pole-express-parrish, 90 days (all within 28): 34 clicks from 2,039 (1.7%, 8.1); 'north pole express parrish fl' 196 at 9.7, 0% (line 3%); 'polar express parrish fl' 87 at 9.1, 0%; 'polar express parrish' 54 at 9.4, 0%; 'parrish christmas train' 35 at 9.3, 0%; 'polar express train ride parrish, fl' 31 at 8.9, 0%; 'parrish polar express' 30 at 7.5, 0% (line 5%); 'polar express sarasota' 29 at 8.0, 6.9% (over); 'parrish north pole express' 26 at 7.7, 7.7% (over). Old title 'Florida Railroad Museum {year}: North Pole Express, Parrish' named the ride page's train. Recheck 'frrm', the museum's name with tickets and events, and 'parrish train ride' 28 days after this ships." },
  "/museums/grand-canyon-railway-williams-arizona": {
    rides: ["az-williams"],
    names: { "az-williams": "the Polar Express" },
    // Dec 9 2026 (batch 8, museum agent H, to the Colebrookdale standard). Search Console, 90 days: this page owns the
    // railway's own name ('grand canyon railway' 40 impressions at 47.9, 'grand canyon railroad' 33 at 52.3, then
    // 'williams train to grand canyon', 'grand canyon railroad tickets', 'grand canyon train schedule', 'timetable',
    // 'train ride cost' and 'tickets prices for seniors' with a few each), all without a click. The ride page owns every
    // Polar Express search (2,073 impressions in 28 days against this page's 146). The old title and H1 named the ride
    // page's train ("Grand Canyon Railway Polar Express {year}: Williams, AZ"); the new ones lead with the railway's name
    // and Tickets, promise the schedule and fares the searches ask for, and name no train.
    titles: ["Grand Canyon Railway Tickets {year}: Schedule and Fares", "Grand Canyon Railway Tickets {year}: Train Schedule"],
    h1: "Grand Canyon Railway Tickets and Schedule: Day Trains to the South Rim, Christmas Trains and Steam Days ({year})",
    desc: "Grand Canyon Railway tickets for {year}: the daily train from Williams to the South Rim and every Christmas train, with schedules, cars, dates and live prices.",
    lead: "Arizona's only licensed Polar Express: a night train of a little over an hour from the Williams depot to the North Pole and back, with hot chocolate, a cookie and the story.",
    // facts: thetrain.com History (Buckey O'Neill, sheriff of Yavapai County and mayor of Prescott; ore from the Anita
    // mines, 45 miles north of Williams; he sent the Santa Fe ore samples of gold "saying he had mined the samples from
    // the Grand Canyon" and in the same letter spoke to the scenery; the Santa Fe and Grand Canyon Railroad Company
    // incorporated 1897; O'Neill died in 1898 with Roosevelt's Rough Riders; the Atchison, Topeka & Santa Fe completed
    // the line in 1901, the first train September 17, 1901; $3.95 against the $15 eight-hour stagecoach from Flagstaff;
    // three passengers on the last regular train, July 1968; a company that had failed to restore the line was tearing it
    // up for salvage; reopened by Max and Thelma Biegert September 17, 1989, 88 years to the day). National Park Service,
    // Grand Canyon National Park, "Rails and Roads": Grandview was the most popular destination until 1901, and when the
    // Santa Fe refused to extend its line there, that area lost favor to Grand Canyon Village and the El Tovar and Bright
    // Angel hotels; the railroad hauled uranium from the Orphan Mine in the fifties. The Polar Express: thetrain.com Polar
    // Express 2026 page and FareHarbor item 728844 (Polar Express 2026), read December 9, 2026.
    histLine: "The gold samples that sold a railroad, and the 1901 line that still runs to the South Rim",
    hook: "In the 1890s Buckey O'Neill, sheriff of Yavapai County and mayor of Prescott, wanted a railroad north from Williams to the Anita mines, and to win over the Santa Fe he mailed it samples of gold he said came from the Grand Canyon, praising the scenery in the same letter. He was killed with Roosevelt's Rough Riders in 1898 and never saw the line, and when the mines did not pay, the Santa Fe ran the track on to the South Rim. The first train arrived on September 17, 1901, and the National Park Service says the rim's most popular spot until then, Grandview, lost its visitors to the village that grew up around the tracks. The last scheduled train, in 1968, carried three passengers; salvage crews were already tearing up the rails when Max and Thelma Biegert stopped them and brought the trains back in 1989, 88 years to the day after the first.",
    why: "Dec 9 2026, Search Console 90 days, each query's CTR against the line for its position (playbook 3a): 'grand canyon railway' 40 impressions at 47.9, 0%, and 'grand canyon railroad' 33 at 52.3, 0%, the only queries with 20 or more, both past position 15 where the table sets no line (a ranking problem, not a title one); then 'williams train to grand canyon' 7 at 64.9, 'grand canyon railroad tickets' 6 at 13.8, 'train grand canyon' 5 at 15.8, 'grand canyon railway tickets' 4 at 37.8, 'grand canyon railway tickets prices for seniors' 3 at 7.0, 'grand canyon train schedule' 2 at 8.5, 'grand canyon railway timetable' 1 at 23, no clicks. Page totals: 28 days 1 click from 146 impressions (position 20.8). The ride page /christmas-train-rides/arizona/polar-express-train-ride-williams owns the Polar Express searches: 28 days 18 clicks from 2,073 (0.9%, 9.8); 90 days 'polar express arizona 2026' 88 at 9.0, 0% (line 3%), 'polar express tickets' 65 at 7.2, 1.5% (line 5%), 'expreso polar arizona tickets 2026' 51 at 6.5, 0%, 'polar express train' 47 at 6.6, 0%, 'williams polar express train' 46 at 10.9, 0%, 'polar express phoenix' 40 at 9.8, 2.5%, 'williams polar express' 36 at 8.4, 0%, 'polar express williams az tickets' 31 at 11.4, 0%, all under their lines. Old title 'Grand Canyon Railway Polar Express {year}: Williams, AZ' and H1 'Grand Canyon Railway: The Polar Express in Williams ({year})' named the ride page's train. Recheck 'grand canyon railway' and 'grand canyon railroad tickets' 28 days after this ships." },
  "/museums/granite-state-railway-lincoln-new-hampshire": {
    rides: ["nh-lincoln-day", "nh-lincoln-evening"],
    // Dec 9 2026 (batch 6, museum agent D, to the Colebrookdale standard). Search Console, 90 days to Dec 8: people
    // still search the old name, and every such query with 20 or more impressions sits under its CTR line: 'hobo
    // railroad tickets' 87 impressions at 9.9 with 0% CTR (line 3%), 'hobo railroad reviews' 86 at 11.4 with 0% (1.5%),
    // 'hobo railroad lincoln nh' 66 at 9.3 with 1.5% (3%), 'hobo railroad' 48 at 10.9 with 0% (3%). The ride pages own
    // the trains' names ('journey to the north pole lincoln nh' 100 at 6.6 on its ride page; 'lincoln nh santa express'
    // on the Santa Express page), so the old title's "Lincoln NH Christmas Trains" came out: the title now answers the
    // three searches the page shows for (tickets, Lincoln NH, reviews; the FAQ carries the Google rating) and no train is
    // named in the title, H1 or description. Old title "Hobo Railroad Tickets {year}: Lincoln NH Christmas Trains", old
    // H1 "Granite State Railway (Hobo Railroad): Christmas Trains ({year})".
    titles: ["Hobo Railroad Tickets {year}: Lincoln NH Schedule and Reviews", "Hobo Railroad Tickets {year}: Schedule and Reviews"],
    h1: "Hobo Railroad (Granite State Railway) Tickets and Schedule: Christmas, River and Rail Bike Rides ({year})",
    desc: "Hobo Railroad tickets, now Granite State Railway: {year} dates, cars, reviews and live prices for every Christmas train, river ride and rail bike in Lincoln.",
    lead: "Christmas on the Granite State Railway in Lincoln: the Santa Express by day, and Journey to the North Pole by night.",
    // facts: New Hampshire Department of Transportation, "New Hampshire Railroads: Historic Context Statement" (R. Stuart
    // Wallace and Lisa Mausolf, April 2001, 2021 update): the Pemigewasset Valley Railroad, incorporated 1874 to run from
    // Plymouth to Lincoln, built to North Woodstock in 1883 and leased to the Boston, Concord & Montreal, completed to
    // Lincoln in 1895; "built to bring tourists to the southern end of Franconia Notch", it "became the most successful
    // component of the line when it started carrying freight for the mills in Lincoln and Campton. Today it survives,
    // thanks again to the tourists"; the East Branch & Lincoln logging railroad ran out of Lincoln 1893 to 1948 and the
    // town depended almost entirely on it for its logs. Upper Pemigewasset Historical Society, The East Branch & Lincoln
    // Railroad: built by James E. Henry, the largest logging railroad in New England (about 72 miles with sidings),
    // Henry's sawmill, pulp and paper mills made Lincoln "a large municipality ... arising from a wilderness home site
    // in the 1890s", the paper mill ran until 1980. gsscenic.com Our History: Ed and Brenda Clark opened the Hobo
    // Railroad on June 15, 1987 on the state-owned line; Granite State Railway since 2024. All read December 9, 2026.
    histLine: "The branch built in 1895 for a logging town, and the couple who brought tourists back to it in 1987",
    hook: "Lincoln was still a stretch of wilderness in the early 1890s. The Pemigewasset Valley Railroad, incorporated in 1874 to run up the river from Plymouth, got as far as North Woodstock in 1883 to carry summer visitors toward Franconia Notch, and in 1895 its rails arrived in Lincoln, where the lumberman James E. Henry was building a mill town around his own logging line, the largest in New England. The branch laid for tourists made its living hauling the mills' freight until the paper mill closed in 1980. Then the tourists came back: since Ed and Brenda Clark opened the Hobo Railroad in 1987, your family can ride that same track out of the Lincoln depot along the Pemigewasset, now aboard the Granite State Railway.",
    why: "Dec 9 2026, Search Console 90 days: museum page 'hobo railroad tickets' 87 impressions at 9.9 (0% CTR, line 3%), 'hobo railroad reviews' 86 at 11.4 (0%, line 1.5%), 'hobo railroad lincoln nh' 66 at 9.3 (1.52%, line 3%), 'hobo railroad' 48 at 10.9 (0%, line 3%): all four under their line. Under 20: 'hobo train' 17 at 12.5, 'how long is the hobo railroad train ride' 10 at 4.8, 'hobo railroad lincoln new hampshire' 8. Ride pages: 'journey to the north pole lincoln nh' 100 at 6.6 (1%) on the Journey to the North Pole page. Last 28 days: museum 8 clicks from 403 impressions (11.7); Journey to the North Pole page 9 from 470 (11.0); Santa Express page 8 from 325 (7.9). Recheck 'hobo railroad tickets' and 'hobo railroad reviews' 28 days after this ships." },
  "/museums/heart-of-dixie-railroad-museum-calera-alabama": {
    rides: ["al-calera-day", "al-calera-npe"],
    // Dec 9 2026 (museum agent 2, to the Colebrookdale standard). Search Console, 90 days to Dec 8: this page owns the
    // museum's name and the town's everyday train ride, and every one of those queries sits far under its CTR line:
    // 'heart of dixie railroad museum' 601 impressions at 4.8 with 0.33% CTR (line 7%), 'calera train ride' 229 at 5.3
    // with 0.44% (7%), 'heart of dixie railroad' 107 at 4.1 with 0% (8%), 'heart of dixie railroad museum tickets' 105 at
    // 8.2 with 0.95% (3%), 'dixie railroad museum' 87 at 5.5 with 0% (7%), 'calera railroad museum' 74 at 5.2 with 0%,
    // 'calera al train ride' 63 at 4.6 with 0% (8%), 'calera train museum' 56 at 5.5 with 0%, 'calera train' 49 at 4.7
    // with 0%. The old title ("Heart of Dixie Railroad Museum 2026: Christmas Train") promised a train that is now sold
    // out and none of the town searches; the new one keeps the museum's exact name, the year and "Calera Train
    // Tickets". The North Pole Express ride page owns 'polar express calera al' and 'north pole express calera al' (it
    // gets the clicks: 22 of 635 in 28 days, against 7 of 1,425 here), so no train name goes in the title,
    // H1 or description; the opener and the Christmas cards link each train to its ride page instead.
    titles: ["Heart of Dixie Railroad Museum {year}: Calera Train Tickets", "Heart of Dixie Railroad Museum: Calera Train Ride Tickets"],
    h1: "Heart of Dixie Railroad Museum Tickets and Schedule: Calera & Shelby, Christmas and Pumpkin Trains ({year})",
    desc: "Heart of Dixie Railroad Museum tickets and schedule for {year}: every Calera train ride, Christmas and pumpkin train, with dates, cars, live prices and history.",
    lead: "Christmas at the Heart of Dixie Railroad Museum in Calera: the North Pole Express by night, and Christmas at the Station by day with a steam run down Candy Cane Lane.",
    // facts: hodrrm.org Our History (November 1962, The General's L&N tour, thirty members at the Transportation
    // Building, the Frisco team track at $7.50 a month, 10 miles of Alabama Mineral Railroad roadbed with one mile of
    // track left, five more laid to Springs Junction); Encyclopedia of Alabama, "Heart of Dixie Railroad Museum" and
    // "Shelby Iron Works Park" (armor plate for Confederate ironclads, wrecked by Wilson's Raid on March 31, 1865)
    histLine: "The Civil War engine that brought Birmingham's rail fans together in 1962, and the mineral line they rebuilt",
    hook: "In November 1962 the L&N toured The General, the Civil War locomotive it had restored to run again, through Birmingham, and the visit brought the city's rail fans together. Thirty of them met that month to start the Heart of Dixie Railroad Club, and they rented their first yard from the Frisco for $7.50 a month. Driven from downtown by fires and vandals, the club bought ten miles of the old L&N Alabama Mineral line out of Calera, built in 1891 and headed for the Shelby Iron Works, which had rolled armor plate for Confederate ironclads. One mile of track was left. Volunteers have laid five more, and today your family rides vintage coaches over the rails they put back, at what is now Alabama's official railroad museum.",
    why: "Dec 9 2026, Search Console 90 days (CTR line in brackets): 'heart of dixie railroad museum' 601 impressions, position 4.8, CTR 0.33% [7%]; 'calera train ride' 229, 5.3, 0.44% [7%]; 'heart of dixie railroad' 107, 4.1, 0% [8%]; 'heart of dixie railroad museum tickets' 105, 8.2, 0.95% [3%]; 'dixie railroad museum' 87, 5.5, 0% [7%]; 'calera railroad museum' 74, 5.2, 0% [7%]; 'calera al train ride' 63, 4.6, 0% [8%]; 'calera train museum' 56, 5.5, 0% [7%]; 'calera train' 49, 4.7, 0% [7%]; 'heart of dixie train ride' 30, 6.2, 0% [5%]; 'hodrrm' 30, 5.2, 0% [7%]; 'dixie railroad' 24, 3.0, 0% [11%]. Every one is under its line. 28 days: page 7 clicks from 1,425 impressions (0.49%, position 9.9). Christmas train searches ('polar express calera al' 68 at 1.6, 'north pole express calera al' 62 at 4.0, 0 clicks here) belong to the North Pole Express ride page (22 clicks from 635 in 28 days). Recheck these lines 28 days after the title ships." },
  "/museums/hesston-steam-museum-la-porte-indiana": {
    rides: ["in-hesston"],
    // Dec 9 2026 (batch 6, museum agent B, to the Colebrookdale standard). Search Console, 90 days: the page owns the
    // museum's name with tickets, hours, train rides and train museum, and the common misspelling "heston" ('hesston
    // steam museum tickets' 94 impressions at 9.2, 'hesston steam museum' 90 at 12.2, 'heston train museum' 71 at 8.9,
    // 'heston train rides' 55 at 6.2), with no click on any of them. The ride page
    // (/christmas-train-rides/indiana/santas-candy-cane-express-hesston) owns the train's name, so "Candy Cane Express"
    // leaves the title and H1, and the opener links the train to its ride page by name. Old title "Hesston Steam Museum
    // Tickets {year}: Candy Cane Express", old H1 "Hesston Steam Museum: Santa's Candy Cane Express ({year})".
    titles: ["Hesston Steam Museum Tickets {year}: Train Rides and Hours", "Hesston Steam Museum {year}: Tickets, Train Rides, Hours"],
    h1: "Hesston Steam Museum Tickets, Hours and Train Rides: Christmas, Summer Weekends and the Steam Show ({year})",
    desc: "Hesston Steam Museum tickets and train rides for {year}: hours, dates and live prices for every Christmas, summer and Halloween train, near La Porte, Indiana.",
    lead: "Santa's Candy Cane Express: short steam train rides and a visit with Santa in a real caboose at the Hesston Steam Museum.",
    // facts: hesston.org Shay 7 page (Lima Locomotive Works shop number 3345, completed November 1929, the last three
    // foot gauge Shay built, 2,759th of 2,767; New Mexico Lumber Company, repossessed, then the Oregon Lumber Company on
    // its Sumpter Valley Railroad; sold in 1960 to Elliott Donnelley, "Chicago Printing magnate"; restored and unveiled
    // in 1975; badly damaged in the 1985 engine house fire; back on the rails in 2006); hesston.org History (first
    // threshermen's reunion 1957; the rest of the 155 acres bought 1965 to 1968 with Donnelley's help and a dual gauge,
    // 24 and 36 inch, railroad built); National Register of Historic Places nomination, Wright House, Sumpter, Oregon
    // (NPGallery: David Eccles and associates incorporated the Oregon Lumber Company in 1889 and began the narrow gauge
    // Sumpter Valley Railroad out of Baker City in 1890 to reach its timber). FareHarbor item 715919 (Santa in a real
    // railroad caboose this December). Read December 9, 2026.
    histLine: "The last three foot gauge Shay ever built, and the threshermen's club that laid a railroad through the woods",
    hook: "The biggest engine at Hesston was built for a forest out West. Shay No. 7 left the Lima Locomotive Works in Ohio in November 1929, the last three foot gauge Shay ever built, and hauled logs for the Oregon Lumber Company on its Sumpter Valley Railroad, a narrow gauge line the company's founders began building out of Baker City in 1890. In 1960 Elliott Donnelley, a Chicago printing magnate, bought it, and with his help a club of La Porte County threshermen, who had held their first steam reunion here in 1957, bought the woods around their show grounds and laid a railroad with three rails, so two sizes of narrow gauge train could share one track. A fire in 1985 nearly finished the Shay, and volunteers had it steaming again in 2006. Today your family rides on three railroads of different sizes, and in December Santa waits in a real caboose.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table in brackets): 'hesston steam museum tickets' 94 impressions, position 9.2, 0% [3%]; 'hesston steam museum' 90, 12.2, 0% [1.5%]; 'heston train museum' 71, 8.9, 0% [3%]; 'heston train rides' 55, 6.2, 0% [5%]; 'heston train' 47, 8.0, 0% [3%]; 'hesston train museum' 37, 10.8, 0% [1.5%]; 'hesston train rides' 28, 7.3, 0% [5%]. Every one is under its line. Smaller: 'hesston steam museum hours' 19 at 10.9, 'heston steam show' 12 at 7.6, 'hesston train' 10 at 8.5. Page totals: 90 days 2 clicks from 1,108 impressions (0.18%, position 8.8); 28 days 2 from 520 (position 10.0). Ride page /christmas-train-rides/indiana/santas-candy-cane-express-hesston: 7 clicks from 181 (3.9%, position 11.0), 'santas candy cane express' 2 at 8.5. Recheck the tickets, hours and train rides lines 28 days after this ships." },
  "/museums/hoosier-valley-railroad-museum-north-judson-indiana": {
    rides: ["in-north-judson"],
    // the ride data calls it "Santa Trains", which read "This Christmas, Santa Trains runs"; one train, one name (names, playbook 9g)
    names: { "in-north-judson": "the Santa Train" },
    // Dec 9 2026 (batch 7, museum agent E; Matt: "use Supermetrics to optimize pages so we maximize CTRs"). Search
    // Console, 90 days: the page's searches are the town's train rides ('north judson train ride' 96 at 6.4, 'north
    // judson train rides' 31 at 6.6, 'north judson train' 28 at 9.0) and the museum's name ('hoosier valley railroad
    // museum' 71 at 7.8), all without a click and under their CTR lines. The ride page owns the Santa searches ('north
    // judson christmas train' 16 at 8.1, 'north judson santa train' 10 at 6.8, both clicked there). The old title ended
    // on "Hoosier Valley Santa Train", the ride page's words; the new one leads with the town's train rides, then the
    // railroad and Tickets, and the H1 and description cover every kind of train.
    titles: ["North Judson Train Rides {year}: Hoosier Valley Tickets", "Hoosier Valley Railroad Museum Tickets {year}: Train Rides"],
    h1: "Hoosier Valley Railroad Museum Tickets and Schedule: North Judson Train Rides, Christmas and Fall ({year})",
    desc: "North Judson train rides for {year}: every Hoosier Valley Railroad Museum excursion and Christmas, Pumpkin and Easter train, with dates, cars and live prices.",
    lead: "Hoosier Valley Railroad Museum train rides in North Judson: a one-hour Santa Train with Santa and a gift for kids.",
    // facts: hoosiervalley.org Railroad History (the town first called Brantwood, renamed for Judson, a promoter of the
    // Chicago & Great Eastern; the Chicago and Cincinnati 1858 to 1861, later the Pennsylvania; the Indiana, Illinois
    // and Iowa 1881, later the New York Central; the Chicago and Atlantic 1881 to 1883, later the Erie; the Cincinnati,
    // Richmond and Muncie 1902, later the C&O; as many as 125 trains a day; almost everything abandoned in the 1970s and
    // '80s; CSX filed to abandon the C&O through town in 2004 and the museum's efforts saved it); About the Museum
    // (C&O No. 2789, a 2-8-4 Kanawha, out of service 1955, on display in the city park at Peru from 1961, moved to North
    // Judson in 1988; "since the spring of 1988, and with just no. 2789 on the end of a stub track"; track and switches
    // relaid on the abandoned Erie right of way); Federal Railroad Administration, Petition for Waiver of Compliance,
    // Federal Register 81 FR 40394, June 21, 2016 ("The town of North Judson acquired 33 miles of rail line, purchased
    // in 2004 from CSX Transportation to help maintain a rail corridor for railway excursions provided by HVRM").
    // FareHarbor item 457853 (Santa Train: a visit with Santa, family photos, a gift for every child). Read December 9, 2026.
    histLine: "Four railroads and 125 trains a day, then the volunteers who laid track again after they left",
    hook: "North Judson grew up around the railroad. The town was first called Brantwood and took its new name from Judson, a promoter of one of its early lines, and by 1902 four railroads crossed here, the lines that became the Pennsylvania, the New York Central, the Erie and the Chesapeake and Ohio. At the peak as many as 125 trains a day passed through this Starke County farm town, and in the 1970s and 1980s almost all of it was abandoned. In the spring of 1988 volunteers set C&O steam locomotive No. 2789, retired in 1955 and on display in a city park in Peru, at the end of a stub of track and began relaying track and switches on the abandoned Erie right of way. When CSX gave up the old C&O through town in 2004, the Town of North Judson bought 33 miles of it to keep a corridor for the museum's trains. Today your family rides vintage diesels out of the depot on Mulberry Street, and in December the Santa Train brings a visit with Santa and a gift for every child.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table in brackets): 'north judson train ride' 96 impressions, position 6.4, 0% [5%]; 'hoosier valley railroad museum' 71, 7.8, 0% [3%]; 'north judson train rides' 31, 6.6, 0% [5%]; 'north judson train' 28, 9.0, 0% [3%]. Every one is under its line. Smaller: 'north judson santa train' 17 at 8.7, 'north judson train ride pumpkin patch' 14 at 9.1, 'pumpkin train ride indiana' 14 at 11.1, 'north judson train museum' 12 at 9.3, 'hoosier valley railroad museum tickets' 10 at 12.0, 'north judson christmas train ride' 9 at 9.1. Page totals: 90 days 3 clicks from 860 impressions (0.35%, position 8.2); 28 days 2 from 235 (position 8.8). Ride page /christmas-train-rides/indiana/santa-trains-north-judson (28 and 90 days the same, new page): 3 clicks from 213 (1.4%, position 6.8); 'north judson christmas train' 16 at 8.1 (1 click), 'north judson santa train' 10 at 6.8 (1 click), 'santa train north judson' 9 at 7.9, 'santa train north judson indiana' 9 at 6.8, 'north judson holiday train' 8 at 9.1. Old title 'North Judson Train Rides {year}: Hoosier Valley Santa Train' (Dec 8). Recheck the train ride lines and the museum's name 28 days after this ships." },
  "/museums/kentucky-railway-museum-new-haven": {
    rides: ["ky-new-haven-brunch-with-santa", "ky-new-haven-day", "ky-new-haven-evening"],
    names: { "ky-new-haven-day": "the Santa Claus Express", "ky-new-haven-evening": "the North Pole Express" },
    // Dec 9 2026 (batch 8, museum agent I, to the Colebrookdale standard). Search Console, 90 days: the page's own
    // searches are the museum's name with tickets ('kentucky railway museum tickets' 17 impressions at 11.2, no click)
    // and the town's train ride ('new haven train ride' 8 at 8.6, 'new haven train museum' 5 at 9.8); no query reached
    // 20 impressions, so no CTR line applies. The Christmas searches belong to the ride pages: 'new haven christmas
    // train', 'new haven santa train', 'north pole express new haven ky' and the 'polar express new haven' family land on
    // /christmas-train-rides/kentucky/north-pole-express-new-haven at 4.5 to 9.7. So the title answers the tickets search
    // and names no train; "Santa Trains" came out of it because the ride pages' titles say "New Haven Santa Train". Old
    // title "Kentucky Railway Museum Tickets {year}: Santa Trains", old H1 "Kentucky Railway Museum: Christmas Trains in
    // New Haven ({year})".
    titles: ["Kentucky Railway Museum Tickets {year}: Christmas Trains", "Kentucky Railway Museum {year}: Tickets and Schedule"],
    h1: "Kentucky Railway Museum Tickets and Schedule: Christmas, Boston and Gethsemane Trains and Cab Rides ({year})",
    desc: "Kentucky Railway Museum tickets for {year} in New Haven: every Christmas train, Boston and Gethsemane ride and cab ride, with dates, live prices and history.",
    lead: "Brunch with Santa: a 30-minute train from New Haven to Gethsemane, brunch and a visit with Santa at The Legacy at Log Still, then the train back.",
    // facts: National Register of Historic Places nomination, "L & N Steam Locomotive #152" (prepared by David F.
    // Tagliarino for the Kentucky Railway Museum and the Louisville Chapter, NRHS; state certification October 26,
    // 1974): built by Rogers Locomotive Works at Paterson, New Jersey, in 1905 for $13,406; furnished the motive power for
    // Theodore Roosevelt's 1912 campaign train between Louisville and Cincinnati; withdrawn February 17, 1953, the last
    // "K" class Pacific; John E. Tilford, L&N president 1950 to 1959, who decided to dieselize, sent the Master Mechanic a
    // personal order not to scrap it. kyrail.org History (NRHS chapter 1948; chartered 1954 with No. 152 donated; River
    // Road subject to flooding; the Ormsby Village lease not renewed past 1993; 17 miles of the Lebanon Branch bought from
    // CSX at about $30,000 a mile; New Haven opened July 4, 1990) and FAQ ("In 1855 the first rails were laid on the
    // Lebanon Branch", "the most historic and oldest portion of the entire Louisville & Nashville Railroad").
    // Kentucky Historical Society, ExploreKYHistory "Battle at Lebanon" (marker 600, Tim Talbott): Lebanon sat on an L&N
    // spur line, a ready target for Confederate cavalry; on July 5, 1863 Union troops held Lebanon's L&N depot for about
    // five hours until John Hunt Morgan's men set fire to it. All read December 9, 2026.
    histLine: "L&N 152, the engine that pulled Theodore Roosevelt's 1912 campaign train, and the 1855 Lebanon Branch the museum owns",
    hook: "In 1912 an L&N passenger engine built in 1905, No. 152, pulled Theodore Roosevelt's campaign train between Louisville and Cincinnati. When the railroad gave up steam, its president, John E. Tilford, sent a personal order that this one engine was not to be scrapped, and it became the engine that started the Kentucky Railway Museum, chartered in 1954. After a flood-prone first home on River Road and a lease near Ormsby Village that would not be renewed, the museum bought 17 miles of the L&N's Lebanon Branch in 1990: track first laid in 1855, which the museum calls the oldest part of the whole L&N. The branch was a Civil War target too, and in July 1863 John Hunt Morgan's raiders burned the L&N depot at Lebanon to force out the Union soldiers holding it. Today the museum's trains leave a brick depot in New Haven for the Rolling Fork River valley.",
    why: "Dec 9 2026, Search Console 90 days: museum page 'kentucky railway museum tickets' 17 impressions at 11.2 (0 clicks), 'new haven train ride' 8 at 8.6, 'new haven train museum' 5 at 9.8, 'kentucky railway museum' 4 at 19, 'kentucky train museum' 3 at 22.7, 'new haven ky train ride' 3 at 6; none reached 20, so no CTR line applies. Ride pages, 90 days: North Pole Express 'polar express new haven ky' 18 at 4.7 (1 click), 'new haven christmas train' 17 at 9.7, 'new haven santa train' 16 at 7.9, 'new haven polar express' 14 at 5.4, 'north pole express new haven ky' 9 at 4.6; Santa Claus Express 'santa train new haven ky' 5 at 7.2. Page totals, 28 days: museum 1 click from 132 impressions (9.2); North Pole Express 7 from 460 (10.1); Santa Claus Express 2 from 138 (10.2); Brunch with Santa 4 from 68 (7.0). Recheck 'kentucky railway museum tickets' 28 days after this ships." },
  "/museums/leadville-colorado-and-southern-railroad": {
    rides: ["co-leadville"],
    // the opener reads "This Christmas, the Holiday Express runs", as the railroad and the post write it (playbook 9h)
    names: { "co-leadville": "the Holiday Express" },
    // Dec 9 2026 (batch 8, museum agent A; Matt: "use Supermetrics to optimize pages so we maximize CTRs"). Search
    // Console, 90 days: this page's searches are the railroad's tickets ('leadville train tickets' 59 impressions at
    // 13.0, 'leadville railroad tickets' 54 at 9.9), both without a click and under their CTR lines. The ride page owns
    // every Christmas and Holiday Express search ('leadville christmas train' 72 at 6.3, 'leadville holiday express' 60
    // at 7.6), so the old title, which ended on "Holiday Express", only competed with it. The new title leads with the
    // railroad's name and Tickets, then the schedule and fares the official site does not show at a glance; the H1 and
    // description cover every season, and the opener links the Holiday Express to its ride page.
    titles: ["Leadville Railroad Tickets {year}: Train Schedule and Fares", "Leadville Train Tickets {year}: Railroad Schedule and Fares"],
    h1: "Leadville Railroad Tickets and Schedule: Christmas, Winter, Summer and Fall Trains on the High Line ({year})",
    desc: "Leadville Railroad tickets and schedule for {year}: every Christmas, winter, summer and fall train on the old High Line, with dates, cars and live prices.",
    lead: "Leadville Railroad train rides from the depot at 10,152 feet: a two-hour Holiday Express with Santa through the snowy San Isabel National Forest.",
    // facts: leadvillerailroad.com History (the Denver, South Park & Pacific's "highline" completed in 1884 as a narrow
    // gauge line, 151 miles from Denver, crossing the Continental Divide twice; the railroad is the last remaining section
    // of it; in December 1987 Ken and Stephanie Olsen approached Burlington Northern to buy it, "no longer needed to haul
    // freight", with two GP9 diesel electric locomotives, 8 flat cars, 4 boxcars, 5 cabooses, the roundhouse and over 14
    // miles of track; opened Memorial Day weekend 1988; the family still owns it; "Cloud City", 10,152 feet); Colorado
    // Encyclopedia, "Leadville" (the highest incorporated city in the United States; silver found in the black mud in
    // 1874; about 30,000 people by the end of 1879, nearly the size of Denver) and "Climax Molybdenum Mine" (opened 1918
    // beside Fremont Pass; half of Lake County's workforce by 1958; production stopped indefinitely in September 1982,
    // full shutdown ordered in 1987; Lake County lost half its population by the end of the 1980s); Holiday Express page
    // (Santa boards at Santa's Mountain Outpost); FareHarbor item 632884. Read December 9, 2026.
    histLine: "A silver town at 10,152 feet, the 1884 High Line and the family who bought it when the mines went quiet",
    hook: "Leadville sits at 10,152 feet, the highest incorporated city in the country, and silver made it: by the end of 1879 about 30,000 people had crowded in, nearly as many as lived in Denver. In 1884 the Denver, South Park & Pacific finished its narrow gauge High Line into town, 151 miles from Denver and over the Continental Divide twice. A century later the mines had gone quiet. The Climax molybdenum mine on Fremont Pass, which once employed half of Lake County's workers, stopped production in 1982, and by the end of the decade the county had lost half its people. In December 1987, with the High Line no longer needed for freight, Leadville business owners Ken and Stephanie Olsen bought it from Burlington Northern, along with two GP9 diesels, five cabooses, the roundhouse and more than 14 miles of track, and on Memorial Day weekend 1988 they ran their first passenger train. Their family still runs the last remaining stretch of the South Park line, and its conductors tell the town's stories on the way up.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table in brackets): 'leadville train tickets' 59 impressions, position 13.0, 0% [1.5%]; 'leadville railroad tickets' 54, 9.9, 0% [3%]. Both are under their lines. Smaller: 'leadville colorado and southern railroad tickets' 7 at 7.4, 'leadville railroad' 5 at 20.4, 'leadville train ride tickets' 4 at 9.5, 'leadville train route map' 4 at 8.0 (1 click). Page totals: 90 days 1 click from 311 impressions (0.32%, position 9.2); 28 days 1 from 234 (position 9.7). Ride page /christmas-train-rides/colorado/holiday-express-leadville (90 and 28 days the same, new page): 6 clicks from 692 (0.87%, position 8.6); 'leadville christmas train' 72 at 6.3, 'leadville holiday express' 60 at 7.6, 'holiday express leadville' 38 at 8.1, 'leadville holiday express train' 37 at 7.0, 'leadville holiday train' 34 at 6.7, 'holiday express train leadville colorado' 19 at 8.7, 'leadville santa train' 12 at 5.6, all without a click. Old title 'Leadville Train Tickets {year}: Holiday Express'. Recheck the two tickets searches 28 days after this ships." },
  "/museums/lebanon-mason-monroe-railroad-ohio": {
    rides: ["oh-lebanon"],
    // Dec 9 2026 (Matt: the next page to the Colebrookdale standard). Search Console, 90 days: the North Pole Express
    // ride page owns the Christmas searches ('north pole express lebanon ohio' 307 impressions at 7.9 there against 124
    // at 13.8 here; 'lebanon polar express' 188 at 5.8; 'lebanon christmas train' 155 at 7.8), so the old title, which
    // led with the train's name, only competed with it. This page's own searches are the town's train ride and the
    // railroad ('lebanon train ride' 95 at 8.1, 'lebanon train' 72 at 9.3, 'lebanon train ride schedule' 27 at 7.3,
    // 'lebanon mason monroe railroad tickets' 21 at 9.5), all under their CTR line, so the title leads with "Lebanon
    // Train Ride" and the railroad, and the opener links the North Pole Express to its ride page.
    titles: ["Lebanon Train Ride {year}: LM&M Railroad Tickets and Schedule", "Lebanon Mason Monroe Railroad {year}: Tickets and Schedule"],
    h1: "Lebanon Mason Monroe Railroad Tickets and Schedule: Christmas, Pumpkin and Character Train Rides ({year})",
    desc: "Lebanon train rides on the LM&M Railroad in {year}: every Christmas, pumpkin and character train from downtown Lebanon, Ohio, with dates, seats and live prices.",
    lead: "The North Pole Express: a 75-minute Christmas train from downtown Lebanon, Ohio, with Santa and his elves aboard and a souvenir bell for every child.",
    // facts: lebanonrr.com History (1845 Little Miami bypass for the 0.63% grade; much of the Miami Valley Railway's
    // money from Lebanon's citizens; first train 1881; three commuter trains every morning to Court Street; the one-day
    // change to standard gauge in 1894; Conrail 1976 and the city's purchase of six miles; coaches 101 to 104 built in
    // 1930 for the Delaware, Lackawanna and Western as electric cars); Norwood Historical Society, "Transportation"
    // (the whole C., L. & N. switched to standard gauge on September 16, 1894); National Park Service, Thomas Edison
    // NHP photo archive (Edison driving the first electric train on the Lackawanna, Hoboken, September 3, 1930)
    histLine: "The town that paid for its own railroad twice, and the 1930 Lackawanna coaches you ride today",
    hook: "In 1845 the railroad from Cincinnati swung around Lebanon, because the climb into town was too steep for the engines of the day. So the town paid for its own: Lebanon's citizens raised much of the money for a narrow gauge line that arrived in 1881 and ran three commuter trains to Cincinnati every morning, and on September 16, 1894 its whole length was moved to standard gauge in a single day. When Conrail took over the region's railroads in 1976 and this line faced abandonment, the city bought six miles of it. Today your family rides those rails in 1930 Lackawanna coaches, built for the electric commuter line whose first train Thomas Edison drove himself.",
    why: "Dec 9 2026, Search Console 90 days, this page: 'north pole express lebanon ohio' (124 impressions, position 13.8, 0% CTR; the ride page has it at 7.9), 'lebanon train ride' (95, 8.1, 1.05% against a 3% line), 'lebanon train' (72, 9.3, 0% against 3%), 'the north pole express lebanon ohio' (33, 9.9, 0%), 'lebanon mason monroe railroad' (30, 37.3), 'christmas train lebanon ohio' (27, 16.7), 'lebanon train ride schedule' (27, 7.3, 0% against 5%), 'polar express lebanon ohio' (22, 14.4, 4.5%, over its 1.5% line), 'lm&m railroad' (22, 38.6), 'lebanon mason monroe railroad tickets' (21, 9.5, 0% against 3%), 'lebanon ohio christmas train' (20, 15.3, 0%). Last 28 days: this page 15 clicks from 1,752 impressions at 15.9; the North Pole Express page 46 from 3,302 at 7.3. Before: title 'North Pole Express Lebanon Ohio 2026: LM&M Railroad'. Recheck 'lebanon train ride', 'lebanon train' and the tickets search on January 6, 2027." },
  "/museums/ma-and-pa-railroad-heritage-village-muddy-creek-forks-pennsylvania": {
    rides: ["pa-muddycreekforks"],
    // Dec 9 2026 (Matt: every page to the Colebrookdale standard, "use Supermetrics to optimize pages so we maximize
    // CTRs"). The page shows for the railroad's and the village's names and nobody picks it, so the title leads with the
    // name as searched ("ma and pa railroad heritage village") and the place ("muddy creek forks"). The ride page owns
    // the Christmas train's own name, so "Christmas City Express" is not in the title, H1 or description.
    titles: ["Ma & Pa Railroad Heritage Village: Muddy Creek Forks {year}", "Ma & Pa Railroad {year}: Muddy Creek Forks Train Rides"],
    h1: "Ma & Pa Railroad Heritage Village Tickets and Schedule: Motorcar, Christmas and Pumpkin Trains ({year})",
    desc: "Ma & Pa Railroad Heritage Village at Muddy Creek Forks, PA, for {year}: every motorcar, Christmas and pumpkin train with dates, fares, live prices and history.",
    lead: "The Christmas City Express at Muddy Creek Forks: a Christmas story, a motorcar ride and a visit with Santa, with hot chocolate and cookies.",
    // facts: the society's history sheet, maandparailroad.com/homeschool/historypromo.pdf (the narrow gauge Peach Bottom
    // Railway reached Muddy Creek Forks in December 1874; Alexander M. Grove bought 160 acres in 1888 and built the roller
    // mill, the store that sold everything "from food and fabric to dynamite and farm equipment", the grain elevator and
    // the York Eastern Telephone Company; the Baltimore City Dairy milk house; standard gauge and the Ma & Pa in 1901; the
    // Historic District listing) and the National Register nomination for the Ma & Pa's Muddy Creek Bridge (reference
    // 95000540: Peach Bottom Railway founded 1858; the Maryland and Pennsylvania Railroad formed February 1901; freight
    // declined after World War II and the York County section was abandoned in the 1970s). Read December 9, 2026.
    histLine: "How a narrow gauge railroad turned a mill hamlet into a village of store, mill and telephone company",
    hook: "In December 1874 the narrow gauge Peach Bottom Railway reached Muddy Creek Forks, and a farm hamlet that could barely get its grain to market was suddenly a short ride from York. In 1888 Alexander M. Grove bought 160 acres here and rebuilt it around the track: a roller mill and grain elevator, a four-floor store that sold everything from fabric to dynamite, and later his own telephone company. The line became the Maryland & Pennsylvania in 1901, the Ma & Pa that wound from York to Baltimore. Freight faded after World War II and the track through southern York County was abandoned in the 1970s, but the village stayed, and today volunteers run motorcars on the original main line past the store and the mill.",
    why: "Dec 9 2026, Search Console 90 days, each query's CTR against the line for its position (playbook 3a): 'sacramento rivertrain tickets' 493 impressions at 5.4, 0.41% (line 7%); 'river fox train sacramento' 79 at 9.9, 0% (line 3%); 'river fox train cost' 66 at 4.9, 0% (line 7%): all under their lines with the old title 'Sacramento RiverTrain Tickets {year}: Christmas Train'. 'river fox train' 20 at 37.2, 0% (past 15, no line). Smaller, all 0%: 'river fox train route' 18 at 14.1, 'river fox' 16 at 44.9, 'red fox train' 15 at 8, 'foxtrain' 12 at 9.5, 'sacramento rivertrain' 12 at 8.8, 'river fox train tickets' 11 at 10.7, 'river fox train prices' 8 at 5.6. Last 28 days: 'sacramento rivertrain tickets' 284 at 6.2, 0.35%; 'river fox train cost' 18 at 5.5, 0%. So the title keeps the searched old name and Tickets first and adds the new name and Prices, and the description answers cost in its first 100 characters. The ride page /christmas-train-rides/california/magical-christmas-train-west-sacramento owns the train's own name ('river fox christmas train sacramento' 175 at 8.7, 'river fox train magical christmas train' 52 at 8.4, 'magical christmas train sacramento' 49 at 7.7, 'magical christmas train' 45 at 7.8, 'riverfox magical christmas train' 31 at 8.0, 'sacramento christmas train' 26 at 10.2), so that name stays out of the title, H1 and description. Last 28 days: this page 3 clicks from 585 impressions (position 13.4); the ride page 12 from 1,234 (7.5). Recheck 'sacramento rivertrain tickets' and 'river fox train cost' 28 days after this ships." },
  "/museums/minnesota-transportation-museum-st-paul": {
    rides: ["mn-st-paul"],
    // Dec 9 2026 (museum agent A, to the Colebrookdale standard). Search Console, 90 days to Dec 8: the museum page owns
    // the museum's and the roundhouse's names ('minnesota transportation museum' 284 impressions at position 8.3,
    // 'jackson street roundhouse' 78 at 9.7, 'mn transportation museum' 49 at 8.8, all 0% CTR) and its tickets search
    // ('minnesota transportation museum tickets' 25 at 3.6, 4%), every one under its CTR line. The Santa's Train Shop
    // ride page owns the event's name ('santa's train shop & caboose rides' 38 at 6.0, 'santas train shop' 30 at 6.4,
    // 'santas train shop st paul' 17 at 3.5 with 24% CTR), so the old title ("Minnesota Transportation Museum {year}:
    // Santa's Train Shop") reached into its searches; the new title, H1 and description lead with the museum's name and
    // Tickets, add the roundhouse's name and hours, and leave the event's name to the opener's link.
    titles: ["Minnesota Transportation Museum Tickets {year}: Train Rides", "Jackson Street Roundhouse Tickets {year}: Hours, Train Rides"],
    h1: "Minnesota Transportation Museum Tickets and Hours: Jackson Street Roundhouse, Santa and Osceola Trains ({year})",
    desc: "Minnesota Transportation Museum tickets for {year}: Jackson Street Roundhouse hours in St. Paul, caboose rides, Christmas and Osceola trains, with live prices.",
    lead: "Santa's Train Shop at the Jackson Street Roundhouse in St. Paul: Christmas caboose rides, Santa on the North Pole Mail Train, crafts and a Lego village.",
    // facts: Historic American Buildings Survey, "Jackson Street Shops, Engine House", HABS No. MN-67-K (National Park
    // Service, March 1985; Library of Congress): built 1907 (permits October 31, 1906) to replace the original 1881
    // roundhouse the growing railroad had outgrown; 25 stalls in a half circle around a turntable; significant to James
    // J. Hill's Great Northern, the city's oldest known railroad shop complex; extended for diesels; phased out in 1958
    // when locomotive repair moved to the Dale Street shops; sold to George Rutman's steel container business, leased to
    // the Post Office as a mail sorting facility, its machines still in the bays; "recently sold" to the Minnesota
    // Transportation Museum (owner of record, 1985). National Register: the St. Paul, Minneapolis and Manitoba Railway
    // Company Shops Historic District (Minnesota SHPO listings). trainride.org (the 115-foot turntable still in service,
    // the Saturday caboose ride).
    histLine: "The 1907 Great Northern roundhouse that sorted mail for years before the museum brought engines back",
    hook: "In 1907 James J. Hill's Great Northern Railway built a brick engine house on Jackson Street in St. Paul, 25 stalls in a half circle around a turntable, to replace an 1881 roundhouse its growing railroad had outgrown. It kept steam locomotives running, was stretched for the longer diesels, and closed in 1958 when the work moved to the Dale Street shops. A steel container business bought it, the Post Office sorted mail in its stalls, and the sorting machines were still there in the 1980s when the Minnesota Transportation Museum bought the building to bring engines back. Today its turntable still turns locomotives, and your family rides a caboose out back.",
    why: "Dec 9 2026, Search Console 90 days (28 days: 5 clicks, 821 impressions, position 9.7, 0.61% CTR; the Santa's Train Shop ride page 13 clicks from 629). Museum page queries with 20+ impressions: 'minnesota transportation museum' (284, position 8.3, 0% vs 3%, under), 'transportation museum' (79, 13.2, 0% vs 1.5%, under), 'jackson street roundhouse' (78, 9.7, 0% vs 3%, under), 'mn transportation museum' (49, 8.8, 0% vs 3%, under), 'minnesota transportation museum tickets' (25, 3.6, 4% vs 11%, under). Under 20: 'jackson street roundhouse museum' (16, 8.3), 'minnesota transportation museum train ride' (15, 5.1), 'train museum st paul' (15, 12.2), 'trainride.org' (14, 4.4), 'transportation museum st paul' (14, 11.6), 'st paul transportation museum' (13, 10.2), 'transportation museum mn' (13, 9.4), hours searches (about 10 at 5 to 8). The official site ranks first for the brand, so the title wins the second click with Tickets and Train Rides. The ride page owns 'santa's train shop & caboose rides' (38, 6.0), 'santas train shop' (30, 6.4) and 'santas train shop st paul' (17, 3.5, 24% CTR). Recheck the brand, roundhouse and tickets searches 28 days after this ships." },
  "/museums/my-old-kentucky-dinner-train-bardstown": {
    rides: ["ky-bardstown"],
    // Dec 9 2026 (museum agent 1, to the Colebrookdale standard). Search Console, 90 days to Dec 8: the museum page
    // owns the railroad's name with prices and the town's dinner train schedule ('bardstown dinner train schedule and
    // prices' 152 impressions at position 8.2, 1.3% CTR; 'my old kentucky dinner train prices' 138 at 5.7, 0%), both
    // under their CTR line, while the Christmas searches belong to the North Pole Express ride page ('bardstown
    // christmas train' at 5.2 there, 'polar express bardstown' at 7.1). The old title ("Bardstown Dinner Train
    // {year}: North Pole Express") named a train that is sold out for 2026 and whose ride page owns its name, so the
    // new title and description lead with the searchers' own words: prices and schedule.
    titles: ["My Old Kentucky Dinner Train Prices and Schedule {year}", "Bardstown Dinner Train Schedule and Prices {year}"],
    h1: "My Old Kentucky Dinner Train Prices and Schedule: Bardstown Lunch, Dinner, Mystery and Christmas Trains ({year})",
    desc: "Bardstown dinner train schedule and prices for {year}: every lunch, dinner, murder mystery, bourbon and Christmas train, with dates, live seats and history.",
    lead: "The North Pole Express on My Old Kentucky Dinner Train in Bardstown: a three-course meal at your table, with Santa visiting every car.",
    // facts: Kentucky Heritage Council, Kentucky Historic Resources Inventory form NE-B-126 for the Old L & N Station
    // (December 1983, in National Register file 87002613: "Only known dry-stone railroad station in Kentucky"; freight
    // room raised three feet for loading, original scales still there); Kentucky Transportation Cabinet, State Rail Plan
    // chapter 2 (line built by the Bardstown and Louisville Railroad in 1860, bought by the L&N in 1864, R. J. Corman
    // bought the 20-mile branch from CSXT in 1987 and started the dinner train in 1988, depot built 1860, Bernheim Forest
    // and Jim Beam); Bullitt County History Museum, "Louisville & Nashville Railroad", after Kincaid Herr's L&N history
    // (Bardstown's bond issue for the L&N main line narrowly defeated, the Elizabethtown route chosen, Bardstown later
    // voted bonds for its own line to Bardstown Junction, completed March 1860); kydinnertrain.com ride pages (route)
    histLine: "The town that voted down the L&N main line, then built its own branch and Kentucky's only dry-stone depot",
    hook: "When the Louisville & Nashville chose its route south in the 1850s, Bardstown's voters narrowly turned down the bonds to pay for it, and the main line went through Elizabethtown instead. The town soon changed its mind and built its own branch to the L&N, finished in March 1860, with a depot of dry-laid stone that the Kentucky Heritage Council lists as the only known dry-stone railroad station in the state. Freight kept the branch alive through the L&N and CSX years until R. J. Corman bought it in 1987 and, the next year, started serving meals on it. Today your family boards at that same stone depot for a meal cooked aboard 1940s dining cars, rolling past Jim Beam and over the Jackson Hollow Trestle in Bernheim Forest.",
    why: "Dec 9 2026, Search Console 90 days (28 days: 8 clicks, 1,248 impressions, position 14.7, 0.64% CTR). Museum page queries with 20+ impressions: 'bardstown dinner train schedule and prices' (152, position 8.2, 1.3% vs 3%, under), 'my old kentucky dinner train prices' (138, 5.7, 0% vs 7%, under), 'old kentucky dinner train' (130, 33.0), 'bardstown dinner train' (129, 34.5), 'train ride louisville' (90, 42.9), 'train ride kentucky' (43, 41.7), 'bardstown train ride schedule and prices' (28, 7.8, 0% vs 3%, under), 'train tours kentucky' (27, 57.9), 'ky dinner train promo code' (22, 9.3, 0% vs 3%, under; the FAQ answers it), 'bardstown christmas train' (21, 10.0, 0%; the ride page ranks 5.2 for it). Under 20: 'kydinnertrain' (19, 7.8), 'my old kentucky dinner train' (15, 17.6), 'bardstown ky christmas train' (15, 10.2). The North Pole Express page (28 days: 13 clicks, 773 impressions) owns 'polar express bardstown' (41, 7.1) and 'bardstown polar express' (33, 8.6). Recheck the two prices and schedule searches 28 days after this ships." },
  "/museums/napa-valley-wine-train-california": {
    rides: [],
    // Dec 9 2026 (to the Colebrookdale standard, a full conversion of the old layout). The Wine Train books on its own
    // site and on Viator, not on FareHarbor. Matt (Dec 9): "only the napa page, i only want to feature the viator option
    // where we earn money", and the Santa Train comes off the page entirely. So `rides` is empty: trMuseumNoRide gives the
    // page its hook, H1, title and description and nothing Christmas; the four Viator trips are the only booking. Search Console, 90 days: this page shows
    // only for the railroad's own name and its price searches, all far down the results: 'wine train' 71 impressions at
    // 80.4, 'napa valley wine train' 44 at 56.4, 'napa valley train' 43 at 70.7, 'napa valley wine train tickets' 35 at
    // 59.6, 'napa valley wine train cost' 33 at 56.9, 'wine train napa' 33 at 65.2, 'napa valley wine train prices' 32 at
    // 58.8, 'napa wine train' 19 at 55.2, 'napa train' 19 at 59.7; no clicks on any of them. Below position 15 the CTR line
    // does not apply: this is a ranking problem, so the title leads with the searched name, Tickets and Prices (tickets,
    // cost and prices are 100 of the page's 516 impressions) and Schedule, and the page now has the fares, times and
    // cars those searches want. The ride page owns every Christmas and Santa search ('napa christmas train' 93 at 8.4,
    // 'santa train napa' 38 at 6.7, 'napa santa train' 33 at 6.2, 'napa santa train 2026' 20 at 3.4, 'santa train jolly
    // journeys' 19 at 4.7, 'napa valley christmas train' 19 at 8.2), so nothing on this page is about Christmas.
    titles: ["Napa Valley Wine Train Tickets {year}: Prices and Schedule", "Napa Valley Wine Train Tickets {year}: Prices"],
    h1: "Napa Valley Wine Train Tickets, Prices and Schedule: Lunch, Dinner and Vista Dome Trains ({year})",
    desc: "Napa Valley Wine Train tickets for {year}: what each lunch, dinner and Vista Dome journey costs, when it leaves Napa, its cars and its history.",
    lead: "The Napa Valley Wine Train: lunch, dinner and Vista Dome journeys from the McKinstry Street station in Napa to St. Helena and back, with every meal cooked on board.",
    // facts: winetrain.com Preserving Napa's Rail Line (Samuel Brannan, California's first millionaire, bought 2,000 acres
    // in north Napa in 1861 and named it Calistoga; finished the line in 1864 to carry patrons from the San Francisco Bay
    // ferry boats in Vallejo to his Calistoga resort; Southern Pacific bought it in 1885; passenger service ended in the
    // 1930s; Dr. Alvin Lee Block founded Napa Valley Wine Train Inc.; in 1987 Vincent DeDomenico bought most of its shares
    // and became president and CEO; the first passenger voyage on September 16, 1989; Noble House bought the Wine Train
    // at the start of 2016), its FAQ (Brannan "one of California's earliest millionaires"; first guests September 1989),
    // its Railcar Spotlight: Car 1100 (built 1917 by Pullman for the Northern Pacific; one of the four cars on the first
    // journey) and the California Supreme Court, Napa Valley Wine Train, Inc. v. Public Utilities Com. (1990) 50 Cal.3d
    // 370, filed March 19, 1990 (SP applied to abandon the Rocktram to Krug line in 1985; ownership passed in April 1987;
    // freight restarted January 10, 1988 with two carloads of furniture from Utah and Illinois for a vintner; the real
    // parties were the Cities of Napa and St. Helena, the Town of Yountville, the County of Napa and the Napa Valley
    // Vintners Association; the PUC's order to wait for an environmental review was annulled, Panelli, Lucas, Eagleson
    // and Kennard in the majority, Mosk, Kaufman and Broussard dissenting). Read December 9, 2026.
    histLine: "Built in 1864 for a gold rush millionaire's hot springs resort, and saved from abandonment in 1987",
    hook: "Sam Brannan, the gold rush merchant who became one of California's first millionaires, finished this line in 1864 so visitors stepping off the San Francisco Bay ferries at Vallejo could ride up the valley to his hot springs resort, which he had named Calistoga. Southern Pacific ended passenger trains here in the 1930s, and when it moved to abandon the line in 1985, a new company bought it instead and restarted service on January 10, 1988 with two carloads of furniture for a Napa vintner. The Wine Train's first riders boarded on September 16, 1989, in four cars that included car 1100, a 1917 Pullman built for the Northern Pacific, and the next March the California Supreme Court ruled 4 to 3 against the valley's cities and vintners, who had wanted an environmental review first. Today your family rides the same 36-mile round trip from downtown Napa to St. Helena.",
    why: "Dec 9 2026, Search Console (page filter on this exact URL): 90 days 3 clicks from 516 impressions at position 50.2; 28 days 1 click from 200 at 50.6. Every query with 20 or more impressions sits below position 50 ('wine train' 71 at 80.4, 'napa valley wine train' 44 at 56.4, 'napa valley train' 43 at 70.7, 'napa valley wine train tickets' 35 at 59.6, 'napa valley wine train cost' 33 at 56.9, 'wine train napa' 33 at 65.2, 'napa valley wine train prices' 32 at 58.8), so none is measured against the CTR line; the old title 'Napa Valley Wine Train: Tickets, Prices, Schedule and Menu' already named them, but the page had no fares or times to back it; the new title keeps the searched name, Tickets, Prices and Schedule and adds the year, and the page now carries each trip's starting price, departure times and cars. The Santa Train ride page owns the Christmas searches: 13 clicks from 926 impressions at 8.7 in 90 days ('napa christmas train' 93 at 8.4, 'santa train napa' 38 at 6.7, 'napa santa train' 33 at 6.2). Recheck 'napa valley wine train tickets' and 'napa valley wine train cost' 28 days after this ships." },
  "/museums/northern-central-railway-of-york-new-freedom-pennsylvania": {
    rides: ["pa-newfreedom"],
    // Dec 9 2026 (museum agent 1, to the Colebrookdale standard). Search Console, 90 days: this page owns the town's
    // train ride searches ('new freedom train ride' 167 impressions at 9.0, 'new freedom pa train ride' 36 at 9.0, 'new
    // freedom railroad tickets' 32 at 5.6, 'new freedom train schedule' 26 at 6.5, 'new freedom train rides' 27 at 9.5),
    // every one at 0% CTR, under its line (3% at 8 to 10, 5% at 6 to 7). The railroad's own name ranks 19 to 32. The
    // Santa Express ride page owns 'new freedom santa train' (28 at 6.0) and 'new freedom christmas train' (24 at 7.1), so
    // the title, H1 and description never say "New Freedom Christmas" or the train's name. The title puts the searchers'
    // words first and promises tickets and schedule; the H1 carries the railroad's name.
    titles: ["New Freedom Train Ride {year}: Tickets and Schedule", "Northern Central Railway Tickets {year}: New Freedom Trains"],
    h1: "Northern Central Railway Tickets and Schedule: New Freedom Train Rides, Christmas and Steam Trains ({year})",
    desc: "New Freedom train ride schedule and tickets for {year}: every Christmas, steam and tunnel trip on the Northern Central Railway, with cars and live prices.",
    lead: "New Freedom train rides on the Northern Central Railway of York: the one-hour Santa Express to Glen Rock, most trips behind steam engine No. 17.",
    // facts: ExplorePAHistory.com, Hanover Junction state historical marker (Lincoln's special left Washington 12:10 pm on
    // November 18, 1863, Northern Central from Baltimore's Bolton Station at 2 pm, switched to the Hanover Branch at Hanover
    // Junction when Governor Curtin's train was late); northerncentralrailway.com rail line history (Agnes 1972, the
    // Stewartstown Railroad's efforts saved the northern portion), about us (John Hope Anderson Sr., Stewartstown Railroad
    // president and state representative, instrumental in restoring the rails after Agnes; founders Simpson and Reed
    // Anderson), organization history (Jody Anderson Leighty president March 2023, fifth generation of her family to lead a
    // railroad), William H. Simpson No. 17 page
    histLine: "Lincoln's 1863 ride to Gettysburg, the family that saved the line after Agnes, and the replica steam engine you ride behind",
    hook: "On November 18, 1863, Abraham Lincoln's special train ran north from Baltimore on this line to Hanover Junction, where it switched to the Hanover Branch for Gettysburg and the address he gave the next day. When Tropical Storm Agnes wrecked the line in 1972, the little Stewartstown Railroad saved the Pennsylvania end, and state representative John Hope Anderson Sr. helped restore its rails. His son Reed and Bill Simpson later dreamed up a steam railroad for it, and in 2023 Jody Anderson Leighty became the railroad's president, the fifth generation of her family to lead a railroad. Today your family rides 1800s style coaches from New Freedom behind No. 17, a replica 1860s steam engine named for Simpson.",
    why: "Dec 9 2026, Search Console 90 days (position, CTR against the 3a line): 'new freedom train ride' (167, 9.0, 0% vs 3%), 'northern central railway of york' (46, 19.1, 0%), 'northern central railway' (45, 32.3), 'new freedom pa train ride' (36, 9.0, 0% vs 3%), 'new freedom railroad tickets' (32, 5.6, 0% vs 7%), 'new freedom railroad' (28, 12.3, 0% vs 1.5%), 'new freedom train' (28, 13.1, 0% vs 1.5%), 'northern central railway of york reviews' (28, 15.5, 0%), 'new freedom railroad museum' (27, 12.6, 0% vs 1.5%), 'new freedom train rides' (27, 9.5, 0% vs 3%), 'new freedom train schedule' (26, 6.5, 0% vs 5%), 'york railway' (22, 16). Every query with 20 or more impressions was under its line. 28 days: museum page 12 clicks from 1,095 impressions (position 19.6), Santa Express page 7 from 504 (6.4); 'new freedom train ride' 79 at 9.4. Recheck the train ride, tickets and schedule queries 28 days after Dec 9." },
  "/museums/oregon-coast-scenic-railroad-garibaldi": {
    rides: ["or-garibaldi"],
    // Dec 9 2026 (museum agent A, to the Colebrookdale standard). The title written Dec 8 stays (playbook 8.6: a title
    // set the same week is kept until 28 days of data say otherwise); the H1 and the fallback title no longer name the
    // Candy Cane Express, whose ride page owns its name ('candy cane express oregon' 203 at 5.5, 'candy cane express'
    // 124 at 4.8, 'garibaldi christmas train' 36 at 3.6 there).
    titles: ["Oregon Coast Scenic Railroad {year}: Garibaldi Train Schedule", "Oregon Coast Scenic Railroad {year}: Schedule, Depots, Fares"],
    h1: "Oregon Coast Scenic Railroad Tickets and Schedule: Garibaldi, Rockaway Beach and Christmas Trains ({year})",
    desc: "Oregon Coast Scenic Railroad train rides from Garibaldi and Rockaway Beach in {year}: Christmas, coastal and Wheeler trains, with fares and live prices.",
    lead: "The Candy Cane Express: a one-hour steam Christmas train from Garibaldi to Rockaway Beach and back along Tillamook Bay, with cocoa, cookies and Santa.",
    // facts: The Oregon Encyclopedia (Oregon Historical Society and Portland State University), "Wheeler" (the Pacific
    // Railway and Navigation Company completed the railroad connecting Wheeler to Portland in 1911; logs from the
    // mountains to the Wheeler mill; 1920s passenger trains three or four times a day on July and August weekends; a
    // single self-propelled car ran south to Tillamook in an hour, serving Rockaway, Garibaldi and Bay City; passenger
    // service died with the Depression; lumber trains until a 2007 storm damaged the tracks beyond repair);
    // oregoncoastscenic.org About and the McCloud River Railroad roster (No. 25, Alco, September 1925)
    histLine: "The 1911 logging line over the Coast Range, and the volunteers who brought trains back to its shore",
    hook: "In 1911 the Pacific Railway and Navigation Company finished a railroad over the Coast Range from Portland to Wheeler, bringing logs down from the mountains to the mill at Wheeler on Nehalem Bay. By the 1920s, summer weekends brought three or four passenger trains a day, and a single motor car could run from Wheeler to Tillamook in an hour, stopping at Rockaway and Garibaldi, so families could reach the county seat and be home the same day. The Depression ended the passenger trains, and a storm in 2007 ended the lumber trains over the mountains. Today a volunteer nonprofit runs that shoreline track again, and your family rides it along Tillamook Bay behind a 1925 logging steam engine.",
    why: "Dec 9 2026, Search Console 90 days (28 days: 5 clicks, 534 impressions, position 10.5; the Candy Cane Express page 20 clicks from 989). Museum page queries with 20+ impressions: 'rockaway beach train depot' (27, position 16.2, 0%), 'oregon coast scenic railroad' (23, 19.7, 0%), 'tillamook train ride' (21, 12.5, 0% vs 1.5%, under). Under 20: 'oregon coast scenic railroad promo code' (17, 7.5), 'garibaldi train schedule' (15, 11.1), 'oregon coast scenic railroad - garibaldi station' (15, 9.7), 'garibaldi to rockaway beach train schedule' (10, 9.8), 'rockaway train ride' (10, 11.3). Earlier (Dec 8): 'rockaway beach train depot' (27), 'oregon coast scenic railroad' (23), 'tillamook train ride' (21). The FAQ answers the depot, schedule, promo code and Tillamook questions. Recheck the schedule and depot searches 28 days after the Dec 8 title." },
  "/museums/oregon-rail-heritage-center-portland": {
    rides: ["or-portland"],
    // Dec 9 2026 (museum agent C, to the Colebrookdale standard). Search Console, 90 days: this page owns the museum's
    // name and Portland's train museum searches ('oregon rail heritage center tickets' 113 impressions at 8.0, one
    // click; 'oregon rail heritage center' 58 at 9.6; 'train museum portland' 34 at 10.6; 'portland train museum' 33
    // at 12.7), all under their CTR lines. The train's name belongs to its ride page
    // (/christmas-train-rides/oregon/holiday-express-portland, 'holiday express train' 181 at 6.7) and event page
    // (/christmas-events/holiday-express-portland-or, 'portland christmas train' 182 at 7.3), so "Holiday Express"
    // leaves the title and H1. Old title "Oregon Rail Heritage Center Tickets {year}: Holiday Express".
    titles: ["Oregon Rail Heritage Center Tickets {year}: Train Museum", "Oregon Rail Heritage Center Tickets {year} and Hours"],
    h1: "Oregon Rail Heritage Center Tickets, Hours and Train Rides: Portland's Train Museum ({year})",
    desc: "Oregon Rail Heritage Center tickets for {year}: Portland's train museum, its hours and every Christmas and weekend train, with dates and live prices.",
    lead: "Portland's Holiday Express: a 45-minute steam train ride along the Willamette River with Santa aboard, running since 2005.",
    // facts: orhf.org Locomotives (1958 donation of SP 4449, SP&S 700 and UP 3203 to the City of Portland, outdoor
    // display at Oaks Amusement Park "exposed to the elements for many years", preservation from 1974, moved over two
    // decades to the Brooklyn roundhouse, at the center since 2012; 4449 the only remaining GS-4 of 28 built 1941 to
    // 1942, built for the Coast Daylight, restored in 1974 for the American Freedom Train "touring all 48 contiguous
    // states"; Polson Logging No. 2, 1912 Baldwin, operates the steam excursions) and About (owned by the City of
    // Portland, the 20,000-square-foot enginehouse opened 2012); the page's own history (opened September 22, 2012,
    // mostly donations plus a city loan). No state encyclopedia entry was found (the Oregon Encyclopedia has none
    // reachable for the engines or the center).
    histLine: "The three steam engines Portland was given in 1958 and left out in the rain, including the Daylight that led the Freedom Train",
    hook: "In 1958 the railroads gave Portland three steam locomotives they had retired, and the city set them out at Oaks Amusement Park, where they stood in the Oregon weather for years. One was Southern Pacific 4449, built to pull the Coast Daylight and the only one left of the 28 engines of its class. In 1974 it was restored to steam to pull the American Freedom Train on its Bicentennial tour of the 48 contiguous states, and over the next two decades volunteers moved all three engines into the Brooklyn roundhouse. When that roundhouse was set to come down, the groups who cared for them built this enginehouse beside the Willamette, mostly with donations, and opened it in 2012; the city still owns all three. Every December your family boards at its door for a ride along the river behind a 1912 logging engine strung with lights, with Santa in every car.",
    why: "Dec 9 2026, Search Console 90 days (museum page 10 clicks from 1,388 impressions in all): 'oregon rail heritage center tickets' (113 impressions, position 8.0, CTR 0.9%, line 3%), 'oregon rail heritage center' (58, 9.6, 0%, line 3%; the official site ranks first), 'train museum portland' (34, 10.6, 0%, line 1.5%), 'portland train museum' (33, 12.7, 0%, line 1.5%): all under their lines. Smaller: 'portland railroad museum' (13, 13.2), 'heritage train museum' (13, 9.8), 'oregon rail' (11, 27.4), 'orhf' (10, 8.9), 'portland rail museum' (10, 11.8), 'oregon heritage rail center' (10, 11.7). Last 28 days: museum 3 clicks from 577 impressions (12.8); ride page 14 from 1,731 (7.3); event page 38 from 2,732 (6.7). Recheck the tickets and train museum searches 28 days after this ships." },
  "/museums/pennsylvania-trolley-museum-washington": {
    rides: ["pa-trolley"],
    // Dec 9 2026 (batch 8, museum agent B, to the Colebrookdale standard; the post was also converted to the A&M design).
    // Search Console, 90 days: the museum page owns the museum's name with tickets ('pennsylvania trolley museum tickets'
    // 50 impressions at 9.6, no click) and the visit searches (hours, events, upcoming events, 'train museum washington pa');
    // the Christmas searches ('santa trolley', 'santa trolley washington pa', 'trolley museum santa') land on the event
    // pages and the ride page, so the title, H1 and description name no train. The old title ended on "Santa Trolley".
    titles: ["Pennsylvania Trolley Museum Tickets {year}: Hours and Events", "Pennsylvania Trolley Museum Tickets and Hours {year}"],
    h1: "Pennsylvania Trolley Museum Tickets, Hours and Events: Christmas Trolley Rides and Over 50 Streetcars ({year})",
    desc: "Pennsylvania Trolley Museum tickets for {year}: hours, admission and every Christmas and seasonal trolley ride with dates and live prices, near Washington, PA.",
    lead: "The Santa Trolley: an antique streetcar ride with Santa near Pittsburgh, with carols and a family photo.",
    names: { "pa-trolley": "the Santa Trolley" },
    // facts: pa-trolley.org, the museum's own history ("70 Years of History", four posts by Larissa Gula, 2024: the
    // Pittsburgh Electric Railway Club, M1 bought 1949, West Penn 832 in 1952, 3756 in 1953, a 2,000-foot segment of the
    // Washington interurban, February 7, 1954 under their own power from Ingram Car House to Arden, the last cars over the
    // line; first rides under their own power December 8, 1962; opened June 23, 1963 as the Arden Trolley Museum; Santa
    // first came in 1988; Pennsylvania Trolley Museum from 1992; Arden loop 1995; McClane Loop 2004 and the four-mile round
    // trip; Trolley Display Building, 28,000 square feet, opened 2005); the collection pages (M1: an 1890 car that was the
    // United Traction Company's payroll car from 1897, "one of the oldest electric cars in existence at any museum");
    // the museum's 2025 visitor services training manual (5326 in a 1983 Mister Rogers' Neighborhood episode, aired 1984)
    histLine: "The 1890 payroll car that started it all, and the last three trolleys ever to run the Washington interurban",
    hook: "In 1949 a club of Pittsburgh trolley fans bought an 1890 streetcar that had spent half a century as a rolling payroll office, carrying cash and armed guards to every Pittsburgh Railways car house. On February 7, 1954, they drove it and two more cars under their own power out of Pittsburgh to a 2,000-foot stretch of the Washington interurban near Arden, the last cars ever to make that trip. Volunteers built a car barn by hand, ran their first trolleys there in December 1962, and opened the Arden Trolley Museum in June 1963. It is now the Pennsylvania Trolley Museum, with more than 50 cars and a four-mile round trip that still runs on part of that old interurban.",
    why: "Dec 9 2026, Search Console 90 days (museum page 2 clicks from about 520 impressions; the ride page had no impressions yet; the Christmas searches land on the event pages: 'santa trolley' 158 at 5.1 and 'santa trolley washington pa' 92 at 7.3 on /christmas-events/santa-trolley-washington-pa). Museum page queries with 20+ impressions: 'pennsylvania trolley museum tickets' (50, position 9.6, 0% vs 3%, under). Under 20: 'trolley museum' (17, 20.6), 'pennsylvania trolley museum' (14, 24.8), 'train museum washington pa' (11, 6.7), 'trolley museum hours' (11, 11.2), 'trolley museum events' (8, 6.4), 'pennsylvania trolley museum upcoming events' (5, 8.6), 'pa trolley museum hours' (2, 12). Last 28 days: 'pennsylvania trolley museum tickets' 41 at 9.9, 0 clicks. The old title ('Pennsylvania Trolley Museum Tickets {year}: Santa Trolley') was under its line and named the ride page's train; the new one keeps the tickets search first and promises the hours and events the page now lists. Recheck 'pennsylvania trolley museum tickets' 28 days after this ships." },
  "/museums/potomac-eagle-scenic-railroad-romney-west-virginia": {
    rides: ["wv-romney"],
    // Dec 9 2026 (Matt: the next page to the Colebrookdale standard, "use Supermetrics to optimize pages so we maximize
    // CTRs"). Search Console, 90 days: the page's biggest search is the railroad's name with tickets ('potomac eagle
    // scenic railroad tickets' 177 impressions at 9.8 with no click), then train ride, price and schedule searches at 6
    // to 10, every one at 0% where 3 to 5% is usual. The Christmas train's own searches ('romney polar express', 'polar
    // express romney wv', 'romney christmas train', 'north pole express west virginia') belong to the ride page, which
    // ranks 4 to 9 for them; the old title "Potomac Eagle Scenic Railroad {year}: North Pole Express" only competed
    // with it. Title, H1 and description lead with the railroad's name, Tickets and Schedule, and the opener links the
    // North Pole Express to its ride page by name.
    titles: ["Potomac Eagle Scenic Railroad Tickets {year}: Train Schedule", "Potomac Eagle Train Ride Tickets {year}: Romney Schedule"],
    h1: "Potomac Eagle Scenic Railroad Tickets and Schedule: Christmas, Trough Canyon and Dining Train Rides ({year})",
    desc: "Potomac Eagle Scenic Railroad tickets and train schedule for {year}: every Christmas, eagle and dining train ride from Romney, WV, with dates and live prices.",
    lead: "The Potomac Eagle's Christmas trains from Romney: the North Pole Express with Santa, and the Holiday Trough dining train through the eagle canyon.",
    // facts: e-WV, The West Virginia Encyclopedia, "The Trough" (revised February 14, 2024): Washington's 1748 journal
    // line ("a couple of Ledges of Mountains, Impassable, running side and side together for above 7 or 8 miles and ye
    // River down between them"), the young surveyor "supposed to have raced through in a canoe", historically reached
    // only by water or on foot, a B&O branch through it about 1910, the State Rail Authority from 1978, bald eagles back
    // in the early 1980s, the 1985 flood backing water up 90 feet at the head of the canyon. potomaceagle.com/history
    // (from the Hampshire Review's Eagle Extra, August 2005): the Hampshire Southern's first trains Romney to Moorefield
    // in 1910, the B&O from 1913, the state's takeover on October 11, 1978, the 1985 flood leaving rails and ties hanging
    // in mid-air in the Trough, the first Potomac Eagle out of Romney in 1991. Read December 9, 2026.
    histLine: "The canyon George Washington called impassable in 1748, the 1985 flood and the eagles that came back",
    hook: "In 1748 a young surveyor named George Washington wrote in his journal that the Trough was a couple of mountain ledges, impassable, running side by side for seven or eight miles with the river down between them, and he is said to have raced through it in a canoe. For more than 150 years only boats and walkers got in, until about 1910 a railroad was cut through the canyon on a line the B&O took over in 1913. The flood of 1985 left its rails hanging in the air there, the state rebuilt it, and bald eagles came back to nest on the cliffs. Today your family rides it from Romney: south into the Trough for the eagles, or north to meet Santa.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table): 'potomac eagle scenic railroad tickets' (177 impressions, position 9.8, 0% against a 3% line), 'romney train' (30, 6.3, 0% against 5%), 'romney train ride' (29, 6.5, 0% against 5%), 'potomac eagle train ride' (26, 7.7, 0% against 5%), 'potomac eagle train ride tickets price' (26, 7.4, 0% against 5%), 'potomac eagle train schedule' (26, 9.8, 0% against 3%): all under their lines. Past position 15 (no line): 'potomac eagle scenic railroad' (95, 30.3, 1.1%), 'potomac eagle' (34, 19.1, 2.9%), 'potomac eagle train' (23, 22.0, 0%). Smaller: 'trough canyon train ride' (18, 7.6), 'romney wv train ride' (14, 28.1), 'potomac eagle scenic railroad schedule' (8, 14.1). Ride page /christmas-train-rides/west-virginia/north-pole-express-romney owns the Christmas searches: 'polar express romney wv' (126, 5.1), 'romney polar express' (66, 4.7), 'romney christmas train' (35, 5.8), 'north pole express west virginia' (27, 8.8), 'romney wv polar express' (25, 4.6). Last 28 days: museum 6 clicks from 715 impressions (position 20.2); ride page 6 from 1,098 (6.5). Old title 'Potomac Eagle Scenic Railroad {year}: North Pole Express'. Recheck 'potomac eagle scenic railroad tickets' and the train ride and schedule searches 28 days after this ships." },
  "/museums/river-fox-train-west-sacramento-california": {
    rides: ["ca-wsac"],
    names: { "ca-wsac": "the River Fox Christmas Train" },
    // Dec 9 2026 (Matt: every page to the Colebrookdale standard, "use Supermetrics to optimize pages so we maximize
    // CTRs"). The page ranks well for the railroad's old name and its prices and almost nobody picks it, so the title
    // keeps the searched name first ("sacramento rivertrain tickets") and adds the new name and "Prices" for the cost
    // searches. The ride page owns the Christmas train's own name, so it is not in the title, H1 or description.
    titles: ["Sacramento RiverTrain Tickets {year}: River Fox Train Prices", "River Fox Train Tickets {year}: Prices and Schedule"],
    h1: "River Fox Train (Sacramento RiverTrain) Tickets and Schedule: Christmas, Railbike and Family Trains ({year})",
    desc: "Sacramento RiverTrain, now the River Fox Train: {year} tickets, cost and dates for every Christmas, Railbike, tea and family trip, with live prices.",
    lead: "Sacramento RiverTrain, now the River Fox Train: the Christmas train with Santa to Christmas Eve, plus Railbikes, the Yolo Explorer and themed trains from the riverside station.",
    // facts: riverfoxtrain.com Train Info (built 1911 by Northern Electric Co., the 14-mile track carried passengers in
    // the Sacramento area; electric passenger travel ended 1941, then diesel freight linked the Sacramento Valley's
    // farmland with the rest of California; the 2003 Sierra Railroad and Yolo Short Line merger continued freight and
    // revived passenger excursions as the Sacramento River Train; Mendocino Railway, the Skunk Train of 1885) and the
    // Surface Transportation Board's notice, Federal Register April 8, 2020 (85 FR 19791: on March 19, 2020 Sierra
    // Northern petitioned to abandon about 0.70 mile, part of it atop the Sacramento Weir, the flood safety valve for
    // Sacramento and West Sacramento, so the Corps of Engineers and SAFCA could widen the weir; its three Woodland
    // customers planned to use trucks). The notice does not say when the track came up or that the line is now cut off
    // (only Wikipedia does), so the hook says neither. Read December 9, 2026.
    histLine: "The 1911 Northern Electric line that went from electric cars to valley freight to Santa's Christmas train",
    hook: "The track under the River Fox was laid in 1911 by the Northern Electric company for electric passenger cars around Sacramento. The electrics stopped in 1941, but diesel freight kept the line going as a link between the Sacramento Valley's farmland and the rest of California, and in 2003 its owners brought passengers back as the Sacramento River Train. In 2020 the railroad asked federal regulators to let it give up 0.7 mile of track, part of it running across the top of the Sacramento Weir, the flood safety valve that protects the city, so the weir could be widened; its three freight customers in Woodland planned to switch to trucks. Today your family rides the line out from its riverside station into the Yolo County fields.",
    why: "Dec 9 2026, Search Console 90 days, each query's CTR against the line for its position (playbook 3a): 'sacramento rivertrain tickets' 493 impressions at 5.4, 0.4% (line 7%); 'river fox train sacramento' 79 at 9.9, 0% (line 3%); 'river fox train cost' 66 at 4.9, 0% (line 7 to 8%): all under their lines with the old title 'Sacramento RiverTrain Tickets {year}: Christmas Train'. Smaller, all 0%: 'river fox train' 20 at 37.2, 'river fox train route' 18 at 14.1, 'river fox' 16 at 44.9, 'red fox train' 15 at 8, 'foxtrain' 12 at 9.5, 'sacramento rivertrain' 12 at 8.8, 'river fox train tickets' 11 at 10.7, 'river fox train prices' 8 at 5.6. The ride page owns the train's own name ('river fox train magical christmas train' 52 at 8.4, 'magical christmas train sacramento' 49 at 7.7, 'river fox christmas train sacramento' 173 at 8.7). Last 28 days: this page 3 clicks from 583 impressions (position 13.4); the Christmas train ride page 11 from 1,182 (7.6). Recheck 'sacramento rivertrain tickets' and 'river fox train cost' 28 days after this ships." },
  "/museums/roaring-camp-railroads-felton-california": {
    rides: ["ca-santacruz", "ca-santacruz-new-years-lights-train"],
    names: { "ca-santacruz": "the Santa Cruz Holiday Lights Train", "ca-santacruz-new-years-lights-train": "the New Year's Holiday Lights Train" },
    // Dec 9 2026 (batch 7, museum agent D, to the Colebrookdale standard). Search Console, 90 days: the page's one search
    // with 20 or more impressions is an AI-style query, 'outline roaring camp railroad routes, ride durations, and ticket
    // pricing' (28 at 5.1, no click, under its 7% line); then 'roaring camp christmas train tickets' (8 at 10.8 here, 28
    // at 8.3 on the Holiday Lights ride page, no click on either), the railroad's name with Felton ('roaring camp
    // railroads felton ca' 6 at 24) and about 25 impressions of Felton train searches ('felton train ride', 'felton ca
    // train', 'felton steam train', 'felton christmas train'). The ride pages never say Felton or Roaring Camp in their
    // titles, so this page owns both; the ride page keeps 'santa cruz christmas train'. The old title ('Roaring Camp
    // Railroads {year}: Holiday Lights Train') named the ride page's train.
    titles: ["Roaring Camp Tickets {year}: Christmas and Felton Steam Trains", "Roaring Camp Railroads Tickets {year}: Christmas Trains"],
    h1: "Roaring Camp Railroads Tickets and Schedule: Christmas, Redwood Forest Steam and Beach Trains ({year})",
    desc: "Roaring Camp Railroads tickets for {year}: every Christmas train and the Felton steam train to Bear Mountain, with routes, ride times, dates and live prices.",
    lead: "Christmas with Roaring Camp: the Holiday Lights Train from the Santa Cruz Beach Boardwalk with Santa, then the same lighted cars for New Year's.",
    // facts: roaringcamp.com Historical Facts (Isaac Graham in the 1830s; the first sawmill west of the Mississippi, 1842;
    // the Big Trees spared; F. Norman Clark's first steam train April 6, 1963; 8% grades, "the steepest in western
    // America") and California State Parks, Henry Cowell Redwoods State Park Cultural History (Joseph Warren Welch Sr.
    // bought 350 acres in 1867 and advertised the uncut grove, owned it from 1867; in 1899 Andrew P. Hill, a San Jose
    // artist and photographer working for an English magazine, came by narrow gauge railway to Big Trees Station just
    // outside Felton and Welch chased him off; Hill went to Big Basin, formed the Sempervirens Club with friends, and their
    // campaign established California's first State Park; the grove is now Henry Cowell Redwoods State Park, dedicated
    // August 18, 1954). The Holiday Tree Walk (Santa and cider at the Bear Mountain summit) and the Holiday Lights Train
    // from the Boardwalk: roaringcamp.com Holiday Lights page and FareHarbor items 85798, 188950, 188951. Read December 9, 2026.
    histLine: "The redwood grove that turned away a photographer in 1899, and the steam railroad beside it",
    hook: "In 1899 a San Jose artist and photographer, Andrew P. Hill, rode a narrow gauge train to Big Trees Station just outside Felton to photograph the giant redwoods for an English magazine, and the grove's owner, Joseph Welch, chased him off before he could take a picture. Hill went deeper into the mountains instead, and the club he and his friends formed there won California its first state park. The grove he was turned away from, owned by the Welch family since 1867, is now Henry Cowell Redwoods State Park, and beside it F. Norman Clark opened Roaring Camp in 1963 to run geared logging engines up grades the railroad calls the steepest in western America. At Christmas your family rides the train up Bear Mountain to Santa, or the lighted cars that leave from the Santa Cruz Beach Boardwalk.",
    why: "Dec 9 2026, Search Console 90 days, each query's CTR against the line for its position (playbook 3a): 'outline roaring camp railroad routes, ride durations, and ticket pricing' 28 impressions at 5.1, 0% (line 7%), the only query with 20 or more; 'roaring camp christmas train tickets' 8 at 10.8, 0%; 'roaring camp railroads felton ca' 6 at 24.0; 'felton christmas train' 3 at 8.3 (1 click); 'train camp' 4 at 3.8; Felton train searches ('felton train ride' 2 at 12, 'felton ca train' 3 at 10, 'felton california train ride' 2 at 10.5, 'felton steam train' 2 at 25.5, 'felton train ride schedule' 1 at 7). The Holiday Lights ride page owns the train's searches: 'christmas train santa cruz' 70 at 7.3, 1.4% (line 5%), 'santa cruz christmas train' 29 at 9.6, 0%, and 'roaring camp christmas train tickets' 28 at 8.3, 0%. Last 28 days: this page 4 clicks from 242 impressions (position 11.5); the Holiday Lights ride page 8 from 471 (8.4). Old title 'Roaring Camp Railroads {year}: Holiday Lights Train'. Recheck 'roaring camp christmas train tickets' and the Felton train searches 28 days after this ships." },
  "/museums/rockhill-trolley-museum-rockhill-furnace-pennsylvania": {
    rides: ["pa-rockhill-santas-trolley"],
    // Dec 9 2026 (batch 8, museum agent F, to the Colebrookdale standard; Matt: "use Supermetrics to optimize pages so we
    // maximize CTRs"). Search Console, 90 days: the page's searches are the museum's own name ('rockhill trolley museum'
    // 201 impressions at 7.5, 1.0%, under its 3 to 5% line; 'rockhill trolley' 30 at 8.0, no click, under 3%;
    // 'rockhill trolley museum tickets' 10 at 8.3; 'rock hill trolley museum' 8 at 7.5; 'trolley museum' 7 at 8.3). No
    // Santa or Christmas search reaches either page yet. The old title ended on the ride page's train name ("Santa's
    // Trolley") and promised nothing for a name search; the new one leads with the name and Tickets, then what a name
    // searcher wants (hours, fares), and keeps the season in one word.
    titles: ["Rockhill Trolley Museum Tickets {year}: Hours, Fares, Santa", "Rockhill Trolley Museum Tickets {year}: Hours and Fares"],
    h1: "Rockhill Trolley Museum Tickets and Schedule: Christmas, Trolley Rides and Run-A-Trolley ({year})",
    desc: "Rockhill Trolley Museum tickets for {year} in Rockhill Furnace, PA: hours, fares, Santa day in December and every trolley ride, with dates and live prices.",
    lead: "Santa's Trolley: a heated antique trolley out to Blacklog Narrows, where Santa climbs aboard and visits every child.",
    // facts: rockhilltrolley.org, read December 9, 2026: Johnstown #311 (built by Wason in 1922 for Bangor, Maine, as
    // No. 14; to Johnstown Traction in 1941; "the last Birney type car to be operated in any United States city on a
    // regular schedule"; after the last day of service in Johnstown on June 11, 1960 it was "purchased by our newly formed
    // trolley museum" and became "the first trolley to operate on any museum line in Pennsylvania"); "Celebrating 60
    // Years" ("the idea and concept of a few gentlemen in 1960"); Porto #172 (built in Porto in 1929, came across the
    // Atlantic in 1967; "our Museum was the first to import cars from that city"); York #163 (a summer home on
    // Conewago Creek after York Railways quit on February 4, 1939, until Hurricane Agnes flooded it in 1972) and the
    // November 14, 2024 release (163 "restored and operating at the museum since 1989"); "Your Visit" (the line runs on
    // the former Shade Gap Branch of the East Broad Top; the Rockhill Iron Company ran here around the clock with 700
    // employees); Santa's Trolley page and FareHarbor item 414978 (Saturdays December 5 and 12, 10 am to 2 pm, trips
    // every half hour, $5 for everyone 2 and up).
    histLine: "The Johnstown streetcar that became Pennsylvania's first museum trolley in 1960, still on the roster",
    hook: "On June 11, 1960, Johnstown's streetcars made their last runs, and car 311, the last Birney safety car running on a regular schedule in any American city, was bought by a trolley museum that a few men had just formed in Rockhill Furnace. It became the first trolley to run on any museum line in Pennsylvania, and it is still on the roster here, beside a 1929 car from Porto, Portugal, that made Rockhill the first American museum to bring trolleys from that city, and York Railways 163, a summer cottage on Conewago Creek until Hurricane Agnes flooded it in 1972. The cars run on the old Shade Gap Branch of the East Broad Top, past the ruins of an iron company that once kept 700 people at work around the clock.",
    why: "Dec 9 2026, Search Console 90 days, each query's CTR against the line for its position (playbook 3a): 'rockhill trolley museum' 201 impressions at 7.5, 1.0%, 2 clicks (line 3 to 5%); 'rockhill trolley' 30 at 8.0, 0% (line 3%); 'hill trolley' 27 at 84.5 (not a real ranking); smaller: 'rockhill trolley museum tickets' 10 at 8.3, 'rock hill trolley museum' 8 at 7.5, 'trolley museum' 7 at 8.3, 'east broad top' 4 at 15.5. The Santa's Trolley ride page has no query of its own over 1 impression. Last 28 days: this page 1 click from 171 impressions (position 15.2); the ride page 1 from 51 (8.3). Old title 'Rockhill Trolley Museum {year}: Santa's Trolley'. Recheck 'rockhill trolley museum' and 'rockhill trolley' 28 days after this ships." },
  "/museums/sam-shortline-excursion-train-cordele-georgia": {
    rides: ["ga-cordele", "ga-candycane", "ga-plains"],
    // Dec 9 2026 (batch 6, museum agent E; Matt: "use Supermetrics to optimize pages so we maximize CTRs"). Search
    // Console, 90 days: the page's one search with 20 or more impressions is 'cordele ga train ride' (20 at 10.6, no
    // click, under its 2 to 3% line); the railroad's name follows ('sam shortline' 7 at 9.0, 'sam shortline excursion
    // train' 7 at 12.0, no clicks). The ride page owns 'cordele holiday train' (35 at 8.3, 5.7%). The old title ended on
    // "Holiday Train", the Christmas train's own name. The title now leads with the searcher's words, then the railroad
    // and Tickets; the H1 and description cover every kind of train; the opener links each Christmas train by name.
    titles: ["Cordele GA Train Ride {year}: SAM Shortline Tickets", "SAM Shortline Tickets {year}: Cordele Train Rides"],
    h1: "SAM Shortline Excursion Train Tickets and Schedule: Cordele Train Rides to Plains, Christmas and Thomas ({year})",
    desc: "Cordele, GA train ride tickets for {year}: every SAM Shortline trip to Plains, plus Christmas, Thomas and dinner trains, with dates, classes and live prices.",
    lead: "The Cordele Holiday Train: a one-hour SAM Shortline ride from downtown Cordele, with Santa and a gift for every passenger.",
    // facts: samshortline.com, History of the SAM (read December 9, 2026): the South Western and its lessee the Central
    // charged rates Americus called exorbitant and discriminatory, and the Central "allegedly retaliated" by taking
    // Americus off its system maps as "Way Station No. 9"; Samuel Hugh Hawkins, an Americus lawyer and banker, led local
    // investors in forming the Americus, Preston & Lumpkin in 1884; renamed the Savannah, Americus & Montgomery in 1888;
    // its holding company laid out towns east of Americus, Cordele among them. New Georgia Encyclopedia, "Cordele"
    // (Carlise E. Womack, last edited June 22, 2022): Cordele founded in 1888, named after Cordelia, the eldest daughter
    // of Colonel Samuel Hawkins (1835 to 1905), president of the SAM; in 1999 the state began buying portions of the old
    // SAM main line, and the SAM Shortline began to run again in 2002 from Georgia Veterans Memorial State Park to Plains.
    histLine: "Why Americus built its own railroad in 1884, and the towns it laid out along the track, Cordele among them",
    hook: "The SAM Shortline rides a railroad that a snubbed town built for itself. In the early 1880s the merchants of Americus said the only line through town charged them unfair rates, and its owners reportedly struck the name Americus from their maps and called it Way Station No. 9. So in 1884 Samuel Hugh Hawkins, an Americus lawyer and banker, led local investors in building their own railroad, and as it pushed east it laid out new towns along the track. Cordele, founded in 1888, is named for his eldest daughter, Cordelia. The state began buying back the old main line in 1999, and since 2002 your family can ride its vintage coaches across Lake Blackshear to Plains.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table): 'cordele ga train ride' (20 impressions, position 10.6, 0% against a 2 to 3% line), under its line. Smaller: 'sam shortline' (7, 9.0, 0%), 'sam shortline excursion train' (7, 12.0, 0%), 'cordele ga train' (2, 19), 'thomas the train cordele ga' (2, 19.5), 'sam train' (2, 13.5), 'sam shortline excursion train tickets' (1, 17). Page total 5 clicks from 483 impressions (position 11.1). Ride page /christmas-train-rides/georgia/cordele-holiday-train: 'cordele holiday train' (35, 8.3, 5.7%, over its line). Last 28 days: museum 1 click from 305 impressions (11.2); Cordele Holiday Train page 7 from 258 (8.2); Candy Cane Express page 4 from 194 (9.6); Plains Christmas Lighting page 1 from 112 (10.9). Old title 'SAM Shortline Cordele Train Ride {year}: Holiday Train'. Recheck 'cordele ga train ride' and the railroad's name 28 days after this ships." },
  "/museums/saratoga-corinth-and-hudson-railway-new-york": {
    rides: ["ny-corinth"],
    // Dec 9 2026 (Matt: the next page to the Colebrookdale standard, "use Supermetrics to optimize pages so we maximize
    // CTRs"). Search Console, 90 days: most of this page's impressions were the Christmas train's own name ('candy cane
    // express' 610 at 8.7, 'candy cane express saratoga' 249 at 9.6, 'candy cane express corinth' 97 at 11.1), every one
    // far under its CTR line (0 to 0.2% where 1.5 to 3% is usual), while the ride page ranks higher for the same searches
    // (4.5 to 6) and owns them. The old title led with "Candy Cane Express" and only competed with it. The one query on
    // its line is the railroad's own: 'saratoga corinth & hudson railway prices' (39 at 5.2, 7.7% against 7%). So the
    // title and H1 lead with the railroad's name, its prices and tickets, and the opener links the Candy Cane Express to
    // its ride page by name.
    titles: ["Saratoga Corinth & Hudson Railway Prices and Tickets {year}", "Saratoga Corinth & Hudson Railway Tickets {year}: Schedule"],
    h1: "Saratoga Corinth & Hudson Railway Tickets, Prices and Schedule: Christmas, Scenic and Fall Trains ({year})",
    desc: "Saratoga Corinth & Hudson Railway tickets and prices for {year}: every Christmas, scenic and fall train from Corinth, NY, with dates, cars and live prices.",
    lead: "Saratoga Corinth & Hudson Railway tickets from Corinth: the Candy Cane Express with Santa in December, and scenic, fall and pumpkin trains the rest of the year.",
    // facts: North Creek Depot Museum, About (the station on the State and National Registers; Roosevelt learned there on
    // September 14, 1901 of McKinley's death and his own succession; Dr. Thomas C. Durant, vice president of the Union
    // Pacific, built the Adirondack line from Saratoga to North Creek, 1866 to 1871; North Creek its northern end until
    // the 1944 Tahawus extension; his "Night Ride to the Presidency"; the D&H's 1930s ski trains); corinthtrain.com
    // About Us (the 1864 date, Durant, the family's rides from 2022 with friends and family rehabilitating the line).
    // North Creek was the end of the track in 1901, so the train Roosevelt left on ran south over the Corinth section
    histLine: "The line Theodore Roosevelt rode out of the mountains in 1901 to become President, and the family that brought it back",
    hook: "On September 14, 1901, at the end of a night ride through the mountains, Vice President Theodore Roosevelt reached the station at the far end of this line, in North Creek, and learned there that President McKinley had died and that he was President. The track he left on runs south through Corinth. Dr. Thomas Durant of the Union Pacific had pushed it up from Saratoga Springs by 1871, and the Delaware & Hudson later ran ski trains on it. After years with no trains, a family rebuilt the southern end with friends and relatives and began rides in 2022, and today your family rides it behind historic Alco diesels into the Southern Adirondacks.",
    why: "Dec 9 2026, Search Console 90 days: 'candy cane express' (610 impressions, position 8.7, CTR 0.16%, line 3%), 'candy cane express saratoga' (249, 9.6, 0%, line 3%), 'candy cane express corinth' (97, 11.1, 0%, line 1.5%), 'corinth christmas train' (72, 8.6, 0%), 'candy cane express train' (55, 8.9, 0%), 'the candy cane express' (54, 9.1, 0%), 'christmas train saratoga springs ny' (44, 8.5, 0%), 'saratoga christmas train' (43, 9.6, 0%), 'corinth holiday train' (31, 10, 0%), 'candy cane express corinth ny' (30, 9.1, 0%), 'candy cane express train ride' (30, 7.9, 0%), 'saratoga corinth & hudson railway photos' (27, 10.1, 0%, line 3%), 'corinth candy cane express' (24, 8.0, 0%): all under their lines, and the ride page ranks 4.5 to 6 for the Candy Cane names. On the line: 'saratoga corinth & hudson railway prices' (39, 5.2, 7.7%, line 7%). Smaller railroad searches: 'saratoga corinth & hudson railway' (15, 21.9), 'saratoga corinth & hudson railway roster' (10, 7), '9 railroad place corinth ny' (17, 11.5), 'corinth train ride' (15, 7.6). Last 28 days: museum 13 clicks from 2,026 impressions (position 11.1); Candy Cane Express ride page 15 from 1,692 (6.0). Old title 'Candy Cane Express Saratoga {year}: Corinth Santa Train'. Recheck 'saratoga corinth & hudson railway prices' and the railroad's name 28 days after this ships." },
  "/museums/sky-railway-santa-fe-new-mexico": {
    rides: ["nm-lamy"],
    // Dec 9 2026 (museum agent C, to the Colebrookdale standard). Search Console, 90 days: the page's Christmas
    // searches are the city's, not the train's: 'santa fe christmas train' (37 impressions, position 9.5, no click)
    // and 'christmas train santa fe' (9, 8.1). The ride page /christmas-train-rides/new-mexico/pablos-holiday-express-lamy
    // is titled with the train's name, so 'pablo's holiday express' (38 at 8.6 on this page) is left to it and the
    // opener links it by name. The railroad's name is this page's: 'sky railway' (16 at 17.8), 'skyrailway' (7 at 10.7),
    // 'sky railway prices' (5 at 7.4), 'santa fe train ride to lamy' (10 at 9.5). Old title "Pablo's Holiday Express
    // {year}: Santa Fe Christmas Train".
    titles: ["Santa Fe Christmas Train {year}: Sky Railway Tickets", "Sky Railway Tickets {year}: Santa Fe Christmas Train"],
    h1: "Sky Railway Tickets and Schedule: the Santa Fe Christmas Train, Sunset and Stargazing Trains ({year})",
    desc: "Santa Fe Christmas train tickets for {year}: Sky Railway's holiday train from the Lamy Depot and every daytime and evening trip, with dates and live prices.",
    lead: "Pablo's Holiday Express: hot cocoa and a story with Mrs. Claus at the Lamy Depot, then a holiday train ride with Santa.",
    // facts: National Park Service, Santa Fe National Historic Trail, "Travel the Trail: Map Timeline 1878 - 1880"
    // (Santa Fe County voters funded the 18-mile spur in an October 1879 bond election; first train into Santa Fe
    // February 9, 1880; after that the trail served local needs or fell into disuse). Fred Friedman, "Tracks Through
    // Time, Part 2: The Lamy Branch Line 1880 to present", El Palacio (Museum of New Mexico), Spring 2022 (Teller,
    // Szilard, Seaborg and Fuchs arrived by train at Lamy; the 18.1-mile branch entered ICC abandonment in May 1991; at
    // the August 5, 1991 hearing only a salvage company with money in hand and a group of local entrepreneurs, "Dreamers,
    // some said", wanted it; $300,000 raised in March 1992; named Santa Fe Southern Railway). skyrailway.com History
    // (Manhattan Project scientists incognito; Sky Railway born in 2020 from the Santa Fe Southern), FAQ (trains ride the
    // spur between Santa Fe and Lamy) and Locations (every Pablo's Holiday Express train departs and returns to Lamy).
    histLine: "The 18 miles Santa Fe's voters paid for in 1879 when the main line passed them by, saved from the scrappers in 1992",
    hook: "The Atchison, Topeka and Santa Fe Railway carried the name of Santa Fe, then built its main line through Galisteo Junction, 18 miles to the south. So Santa Fe County voters paid for a branch themselves in an October 1879 bond election, and on February 9, 1880 the first train climbed into town, ending the Santa Fe Trail as a long-distance road. Manhattan Project scientists later rode the branch on their way to Los Alamos. In 1991 the railroad moved to abandon the branch, with a salvage company ready to buy the rails, until a group of local dreamers raised $300,000 in 1992 and kept it running. Today your family rides it from the old junction, now called Lamy, with Mrs. Claus, Santa and a dragon named Pablito.",
    why: "Dec 9 2026, Search Console 90 days (museum page 12 clicks from 1,380 impressions at 8.3 in all; the ride page none yet): 'pablo's holiday express' (38 impressions, position 8.6, CTR 0%, line 3%), 'santa fe christmas train' (37, 9.5, 0%, line 3%): both under their lines; the first now goes to the ride page by name, the title leads with the second. Smaller: 'sky railway' (16, 17.8), 'santa fe train' (11, 31.9), 'santa fe train ride to lamy' (10, 9.5), 'christmas train santa fe' (9, 8.1), 'train rides in new mexico' (9, 30.1), 'sky railway santa fe' (9, 30.7), 'skyrailway' (7, 10.7), 'sky railway prices' (5, 7.4). Last 28 days: museum 4 clicks from 741 impressions (position 11.1). Recheck 'santa fe christmas train' and 'sky railway' 28 days after this ships." },
  "/museums/south-carolina-railroad-museum-winnsboro": {
    rides: ["sc-winnsboro-day", "sc-winnsboro-twilight"],
    // Dec 9 2026 (Matt: every page to the Colebrookdale standard, "use Supermetrics to optimize pages so we maximize
    // CTRs"). The page shows for the town's train ride searches and the museum's name and almost nobody picks it, so the
    // title leads with the searcher's words ("winnsboro train ride") and the museum's name follows. The ride pages own
    // the Christmas train names ("north pole express winnsboro sc", "polar express winnsboro", "winnsboro christmas
    // train"), so no train name goes in the title, H1 or description.
    titles: ["Winnsboro Train Ride {year}: South Carolina Railroad Museum", "South Carolina Railroad Museum {year}: Train Ride Schedule"],
    h1: "South Carolina Railroad Museum Tickets and Schedule: Winnsboro Train Rides, Santa and Pumpkin Trains ({year})",
    desc: "Winnsboro train rides at the South Carolina Railroad Museum in {year}: every Santa, pumpkin, Easter and summer train with dates, cars, live prices and history.",
    lead: "Train rides at the South Carolina Railroad Museum in Winnsboro: Santa trains by day and by twilight in December, and pumpkin, Easter and summer trains the rest of the year.",
    // facts: National Register of Historic Places nomination, Rockton and Rion Railroad Historic District (South Carolina
    // Department of Archives and History, listed December 6, 1984): Winnsboro blue granite, the "Silk of the Trade"; the
    // Winnsboro Granite Company's stone in the Flat-Iron Building in New York and the Land Title and Trust Building in
    // Philadelphia; the 1883 steam tramway from Woodward's Rock City (Rion) quarry to the Southern at Rockton; the standard
    // gauge line from Anderson Quarry through Rion to Rockton, about 1893 to 1897; stonecutters recruited from Scotland and
    // Italy; one of the last railroads in the Southeast on steam, diesel in 1967. scrm.org Our History and home page (1973;
    // Martin Marietta Aggregates' donation of the 11.5-mile line in October 1983; the RR&W name); scrm.org Blue Granite
    // Express (the ride passes buildings made of the granite hauled on this railroad). All read December 9, 2026.
    histLine: "The railroad that carried the granite for New York's Flatiron Building, rebuilt by volunteers",
    hook: "Winnsboro blue granite, known in the stone business as the Silk of the Trade, went into New York's Flatiron Building, and this railroad is how it left Fairfield County. A steam tramway reached the Rion quarry in 1883, and by about 1897 the Winnsboro Granite Company had a standard gauge line from its Anderson Quarry through Rion to the Southern line at Rockton, with stonecutters brought over from Scotland and Italy. The Rockton and Rion ran on steam until 1967, one of the last railroads in the Southeast to give it up. In 1983 Martin Marietta gave the line to the South Carolina Railroad Museum, its volunteers rebuilt it, and today your family rides it past buildings made of that same granite.",
    why: "Dec 9 2026, Search Console 90 days, each query's CTR against the line for its position (playbook 3a): 'south carolina railroad museum' 137 impressions at 11.0, 0% (line 1.5%); 'winnsboro train ride' 129 at 8.0, 0% (line 3%); 'scrm.org' 70 at 5.4, 1.4% (line 7%); 'winnsboro train' 62 at 6.1, 0% (line 5%); 'winnsboro sc train ride' 46 at 8.9, 0% (line 3%); 'what can visitors do at the south carolina railroad museum?' 34 at 3.9, 0% (line 8%); 'winnsboro train museum' 33 at 8.9, 0% (line 3%); 'sc train museum' 26 at 10.1, 0% (line 3%); 'train museum columbia sc' 20 at 7.6, 0% (line 5%): all under their lines with the old title 'South Carolina Railroad Museum {year}: Santa Trains'. On the line: 'winnsboro train ride schedule today' 20 at 7.5, 5%. The ride pages own the train names: 'polar express winnsboro' 28 at 4.1 and 'winnsboro christmas train' 19 at 5.3 (North Pole Express page). Last 28 days: this page 8 clicks from 777 impressions (position 11.0); Santa's North Pole Express page 25 from 875 (7.2); Santa's Twilight Express page 8 from 184 (8.7). Recheck 'winnsboro train ride' and 'south carolina railroad museum' 28 days after this ships." },
  "/museums/sugar-express-clewiston-florida": {
    rides: ["fl-clewiston", "fl-sebring-santa-express"],
    // Dec 9 2026 (Matt: every page to the Colebrookdale standard, "use Supermetrics to optimize pages so we maximize
    // CTRs"). Search Console, 90 days (Sept 10 to Dec 8): the page shows for the railroad and its town, and almost
    // nobody picks it (14 clicks from 1,732 impressions, 0.8% at 8.4). The ride pages own the train's own name ("Clewiston
    // Santa Express Train", "Sebring Christmas Train"), so the title and H1 lead with Sugar Express, Clewiston, tickets,
    // schedule and fares, never "Santa Express". The description answers the price searches (seniors included) first.
    titles: ["Sugar Express Clewiston Train Tickets {year}: Schedule, Fares", "Sugar Express Tickets {year}: Clewiston Schedule and Fares"],
    h1: "Sugar Express Tickets and Schedule: Christmas, Brunch, Steam and Lake Placid Trains from Clewiston ({year})",
    desc: "Sugar Express tickets and prices for {year}: every Christmas, brunch, steam and Lake Placid day train from Clewiston, with dates, fares by car and live prices.",
    lead: "Sugar Express tickets from Clewiston: Santa Express trains from Clewiston and Sebring, brunch and ice cream trains, and the Lake Placid Limited behind steam engine No. 148.",
    // facts: sugarexpress.com "U.S. Sugar 148" history page (ALCO Richmond, April 1920, for the FEC; Overseas Railroad,
    // 1935 Labor Day Hurricane; U.S. Sugar 1952; Sam Freeman 1969, Black River & Western, New Hope & Ivyland; Connecticut
    // Valley Railroad Museum 1982; private owners, Michigan, Monte Vista, Colorado 2005; bought back 2016; employees and
    // preservation experts, April 2020) and its route map page ("the first regular passenger trains over this route
    // since the Atlantic Coast Line and Florida East Coast Railways abandoned passenger service more than 50 years ago").
    // Flagler and the Overseas Railroad's first train into Key West (January 22, 1912): State Archives of Florida,
    // Florida Memory, item 26696.
    histLine: "The 1920 steam engine that worked Flagler's Overseas Railroad to Key West, and the cane line it came home to",
    hook: "Sugar Express's steam engine was built in 1920 for Henry Flagler's Florida East Coast Railway and hauled trains over the Overseas Railroad to Key West, until the Labor Day Hurricane of 1935 ended the line. U.S. Sugar bought No. 148 in 1952 to pull cane, sold it in 1969, and watched it drift through New Jersey, a Connecticut museum and owners as far off as Colorado. In 2016 the company bought it back, and four years of work by its own employees and outside experts returned it to steam in April 2020, the month it turned 100. Today it leads some of the first regular passenger trains on this route in more than 50 years, out through the cane fields around Lake Okeechobee.",
    why: "Dec 9 2026, Search Console 90 days, with each query's CTR against the line for its position (playbook 3a): 'sugarexpress' 110 impressions at 10.1, 0% (line 3%); 'sugar express tickets for seniors price' 91 at 6.7, 1.1% (line 5%); 'santa express clewiston' 65 at 10.7, 0% (line 1.5 to 3%, the ride page's search); 'sugar express clewiston' 41 at 8.1, 0% (line 3%); '165 basilan crescent, clewiston, fl 33440, us' 38 at 7.1, 0% (line 5%); 'clewiston train' 37 at 8.1, 0% (line 3%); 'sugar express train' 34 at 16.3, 2.9% (over its line); 'sugar express christmas train' 24 at 10.9, 0% (line 1.5 to 3%); 'clewiston train ride' 22 at 8, 0% (line 3%); 'sugar express' 22 at 11.4, 0% (line 1.5%). Every query but one was under its line with the old title 'Sugar Express Clewiston 2026: Santa Express Tickets'. Last 28 days: this page 9 clicks from 831 impressions (1.1%, position 9.3); the Sebring ride page 3 from 379, the Clewiston ride page 2 from 133. Recheck the tickets, Clewiston and senior price searches 28 days after this ships." },
  "/museums/tennessee-valley-railroad-museum-chattanooga": {
    rides: ["tn-chattanooga", "tn-delano-hiwassee-holiday", "ga-summerville-santa-special", "tn-chattanooga-christmas-dinner-train", "tn-chattanooga-holiday-lights-train"],
    // Dec 9 2026 (Matt: the next page to the Colebrookdale standard). Search Console, 90 days: this page owns the
    // museum's name and its tickets ('tennessee valley railroad museum tickets' 165 impressions at 8.5 with no click,
    // 'tennessee valley railroad museum' 52 at 16.8) and the town's train ride searches ('chattanooga choo choo train
    // ride tickets price' 58 at 7.2, 'chattanooga train ride schedule today' 23 at 9.8, 'grand junction depot
    // chattanooga tn' 25 at 9.7). The North Pole Limited's searches go to its event and ride pages
    // (/christmas-events/north-pole-limited-chattanooga-tn: 6,333 impressions at 7.5 in 28 days), so the old fallback
    // title "Chattanooga Christmas Train {year}: North Pole Limited" only competed with them. Title, H1 and description
    // lead with the museum's name, Tickets and Schedule; the opener links each Christmas train to its ride page.
    titles: ["Tennessee Valley Railroad Museum Tickets {year} and Schedule", "Chattanooga Train Ride Tickets {year}: TVRM Schedule"],
    h1: "Tennessee Valley Railroad Museum Tickets and Schedule: Christmas, Dinner and Missionary Ridge Trains ({year})",
    desc: "Tennessee Valley Railroad Museum tickets for {year}: the Chattanooga train ride schedule, every Christmas, dinner and Missionary Ridge train, with live prices.",
    lead: "The Tennessee Valley Railroad Museum's Christmas trains: the North Pole Limited, a Holiday Lights Train, a Christmas dinner train and Santa's Hiwassee Holiday.",
    // facts: National Register of Historic Places nomination and additional documentation for the Chattanooga,
    // Harrison, Georgetown & Charleston Railroad Tunnel (the Missionary Ridge Tunnel; listed August 24, 1978): enslaved
    // workers with white laborers "probably" cut it about 1854 to 1856 by hand-drilling the rock and firing black powder;
    // one of the earliest, if not the earliest, railroad tunnels in Tennessee; Confederate artillery on top of it on
    // November 25, 1863, and Fifth Iowa soldiers crying "They're coming through the tunnel" (Byers, via Cozzens);
    // Southern Railway abandoned it in 1954 and gave the right-of-way to the museum. tvrail.com About Us: founded
    // August 11, 1961; the East Chattanooga site opened May 7, 1972 after volunteers relaid track through the tunnel.
    // The Holiday Lights Train runs through the tunnel (its ride data).
    histLine: "The 1850s tunnel cut by hand through Missionary Ridge, fought over in 1863, that your train still runs through",
    hook: "In the 1850s, workers who were most likely enslaved men alongside hired laborers cut a tunnel through Missionary Ridge by hand, drilling the rock, packing the holes with black powder and running for cover, in what may be the oldest railroad tunnel in Tennessee. In November 1863 Confederate cannon stood on top of it in the Battle of Missionary Ridge, and Union soldiers below, fooled by a fold in the hill, cried that the enemy was coming through the tunnel. Southern Railway closed it in 1954, and the volunteers of the Tennessee Valley Railroad Museum, founded in 1961, relaid the track through it and opened their line in 1972. Today your family rides through that same dark bore on the Missionary Ridge Local and on the Holiday Lights Train after Christmas.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table): 'tennessee valley railroad museum tickets' (165 impressions, position 8.5, 0% CTR against a 3% line), 'chattanooga choo choo train ride tickets price' (58, 7.2, 1.7% against 5%), 'tennessee valley railroad museum' (52, 16.8, 0% against about 1%), 'grand junction depot chattanooga tn' (25, 9.7, 0% against 3%), 'chattanooga train ride schedule today' (23, 9.8, 0% against 3%), 'grand junction station chattanooga' (20, 10.9, 0% against 1.5%), 'railroad museum chattanooga' (20, 17.7, 0%). Every one is under its line. Smaller: 'chattanooga choo choo train tickets' (19, 10), 'tennessee valley railroad museum events' (19, 12.5), 'chattanooga train museum' (18, 9.9), 'tvrail.com chattanooga' (17, 6.8). Last 28 days: this page 4 clicks from 1,177 impressions at 9.8 ('tennessee valley railroad museum tickets' 101 at 9.0, 0%); the North Pole Limited event page 81 from 6,333 at 7.5; Holiday Lights Train page 21 from 1,070 at 8.8; Hiwassee Holiday page 8 from 307; Christmas Dinner Train page 4 from 329. Before: title 'Tennessee Valley Railroad Museum 2026: Christmas Trains', H1 'Tennessee Valley Railroad Museum: Christmas Trains (2026)'. Recheck the tickets and Chattanooga train ride searches 28 days after it ships." },
  "/museums/walkersville-southern-railroad-and-museum-maryland": {
    rides: ["md-walkersville", "md-walkersville-christmas-lights-train"],
    // Dec 9 2026 (Matt: the next page to the Colebrookdale standard, "use Supermetrics to optimize pages so we maximize
    // CTRs"). Search Console, 90 days: most of this page's impressions are the Santa Train's own searches ('walkersville
    // santa train' 139 at 8.4, 2.2%, under its 3% line), but the ride page ranks higher for the same search (51 at 4.9)
    // and earns more of its clicks, so it owns them, as the ride pages own 'walkersville christmas train' (17 at 4.5).
    // The old title led with "Walkersville Santa Train" and only competed with it. The museum page's own searches are the
    // railroad's name ('walkersville southern railroad' 39 at 31.5, 'walkersville southern railroad tickets' 14 at 14.6,
    // 'walkersville train ride', 'walkersville train station'), so title, H1 and description lead with the railroad's
    // name, Tickets and Schedule, and the opener links both Christmas trains to their ride pages by name.
    titles: ["Walkersville Southern Railroad Tickets {year}: Train Schedule", "Walkersville Train Ride Tickets {year}: Southern Railroad"],
    h1: "Walkersville Southern Railroad Tickets and Schedule: Christmas, Steam and Excursion Train Rides ({year})",
    desc: "Walkersville Southern Railroad tickets and schedule for {year}: every Christmas, steam and excursion train from the depot near Frederick, MD, with live prices.",
    lead: "The Walkersville Southern's Christmas trains: the 70-minute Santa Train near Frederick, and the Christmas Lights Train on Friday nights.",
    // facts: Maryland Historical Trust, Determination of Eligibility for the Walkersville Railroad Station (F-8-39,
    // Dovetail Cultural Resource Group for the MTA, 2017): the Frederick and Pennsylvania Line chartered March 1867,
    // built from summer 1869, opened October 1872, leased by the Pennsylvania Railroad in 1875; the circa 1872 depot
    // stood in "Georgetown" in a local paper and the 1873 atlas, and the two villages grew together as Walkersville
    // because Walkersville had a post office and Georgetown did not (Trout et al. 1977); the depot as "a great shipping
    // point for grain and agricultural implements, fertilizers" (The Citizen 1904), with public auctions and at least
    // one funeral; an early 20th century fire, its charred studs found in recent repairs. wsrr.org (excursions since the
    // early 1990s on state-owned track; the critter collection). Read December 9, 2026.
    histLine: "The 1872 depot that stood in a village called Georgetown, and how a post office gave the town its name",
    hook: "When the Frederick and Pennsylvania Line opened in October 1872, the little frame depot you board at stood in a village the local paper and the 1873 atlas called Georgetown. The settlement down the road had a post office and Georgetown did not, so letters came addressed to Walkersville, and the two villages grew together under that name. The depot shipped grain, farm machinery and fertilizer, held public auctions and at least one funeral, and came through an early 1900s fire whose charred studs turned up in recent repairs. Today volunteers run vintage coaches from it over the 1872 line behind their little critter locomotives, and your family checks in at the same depot.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table): 'walkersville santa train' (139 impressions, position 8.4, 2.2% against a 3% line), 'santa train walkersville' (52, 9.2, 3.8% against 3%), 'walkersville christmas train' (15, 10.0, 0%), 'santa train walkersville md' (10, 8.8, 0%); the ride pages own these: 'walkersville santa train' (51, 4.9, 3.9%), 'walkersville christmas train' (17, 4.5, 11.8%), 'santa train frederick md' (21, 8.3, 9.5%). The railroad's own searches: 'walkersville southern railroad' (39, 31.5, 0%, past the table), 'walkersville southern railroad tickets' (14, 14.6, 0%), 'walkersville train station' (9, 15.0), 'walkersville train ride' (8, 15.6). Last 28 days: museum 9 clicks from 627 impressions (position 20.0); Santa Trains ride page 23 from 365 (5.7); Christmas Lights Train page 22 from 366 (6.3). Old title 'Walkersville Santa Train {year}: Walkersville Southern'. Recheck 'walkersville southern railroad' and its tickets search 28 days after this ships." },
  "/museums/wilmington-and-western-railroad-delaware": {
    rides: ["de-santa", "de-lights"],
    titles: ["Wilmington & Western Railroad Schedule {year}: Dates and Fares", "Wilmington & Western Railroad Schedule {year}: Every Train", "Wilmington & Western Railroad Schedule {year}"],
    h1: "Wilmington & Western Railroad Schedule and Tickets: Christmas, Doodlebug and Red Clay Valley Trains ({year})",
    desc: "Wilmington & Western Railroad schedule for {year}: every Christmas departure from Greenbank, by day and after dark, with dates, cars, live prices and history.",
    lead: "The Wilmington & Western's Christmas trains from Greenbank Station: the Santa Claus Special by day, with Santa greeting every child, and the Holiday Lights Express after dark.",
    // Sources for the hook and histLine: the National Register of Historic Places nomination, "Wilmington and Western
    // Railroad" (John C. Rumm, University of Delaware, 1978; listed 1980; NPGallery): groundbreaking by director Joshua T.
    // Heald before hundreds of onlookers on July 8, 1871; a force of 200 men at work in 16 places by August 1871;
    // cuts blasted through the granite hills, the Wooddale Cut a path "eleven feet wide" where "there was danger of the
    // swaying cars scraping against the sides"; the 1870 prospectus's freight from Garrett's snuff mills, C. Fell's
    // spice mill, the kaolin works and the rolling mills; opened October 19, 1872; the Greenbank station house is the
    // old Yorklyn station, moved there in 1968 by Historic Red Clay Valley, "the only surviving building from the time
    // of the original Wilmington and Western Railroad". wwrr.com/history (the 1982 purchase of the remaining 10.2
    // miles; the floods of 1999 and 2003). Coaches: the Boonton coaches of 1914 and 1915 (wwrr.com/equipment,
    // FareHarbor's "100-Year-Old Heated Coaches"). Read December 9, 2026.
    histLine: "The cuts blasted through granite in 1871, and the volunteers who bought the whole railroad in 1982",
    hook: "On July 8, 1871, hundreds of people watched ground broken for the railroad the Red Clay Valley's mill owners had long wanted, a line to carry their snuff, spice, kaolin clay and iron to the port of Wilmington. Some 200 men blasted cuts through the granite hills, one only eleven feet wide, so narrow that swaying cars risked scraping the rock, and the Wilmington & Western opened on October 19, 1872. At Greenbank, look for the old Yorklyn station, which a 1978 National Register survey found to be the only building left from the original line. Volunteers moved it there in 1968, and in 1982 they bought the railroad itself. Today your family rides their century-old coaches through those same cuts.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table): 'wilmington western railroad schedule' (65 impressions, position 8.3, 0% against a 3% line), 'wilmington and western railroad schedule today' (45, 8.8, 0% against 3%), 'wilmington christmas train' (29, 8.8, 0% against 3%), 'wilmington western railroad' (20, 12.1, 0% against 1.5%); under 20: 'wilmington and western railroad' (14, 12.6), 'wilmington santa train' (14, 9.6), 'wilmington and western railroad schedule' (10, 7.7), 'wilmington train ride' (9, 11.3), 'wilmington and western railroad reviews' (7, 8.9). Every query is under its line: the page shows and nobody picks it, so the title leads with the searchers' words (railroad name, then Schedule) and promises what wwrr.com does not show at a glance (every date and every fare). The ride pages own the Christmas searches and keep them: 'wilmington christmas train' (Santa page 24 at 8.5, Lights page 17 at 8.5), 'wilmington santa train' (Santa page 28 at 6.6), 'wilmington railroad santa' (Santa page 69 at 8.2, 1.4%), 'holiday lights express' (Lights page 32 at 8.9); so 'Santa Train' comes out of this page's title (old: 'Wilmington & Western Railroad Schedule {year}: Santa Train', set Dec 8). Last 28 days: museum 5 clicks from 416 impressions (position 9.6); Santa Claus Special page 8 from 541 (6.7); Holiday Lights Express page 8 from 554 (7.7). Recheck the two schedule searches 28 days after this ships." },
  "/museums/zanesville-and-western-scenic-railroad-mt-perry-ohio": {
    rides: ["oh-mount-perry-santa-train"],
    // Dec 9 2026 (Matt: the next page to the Colebrookdale standard, "use Supermetrics to optimize pages so we maximize
    // CTRs"). Search Console, 90 days: the page's two big searches are 'zanesville train ride' (84 at 8.0, 1.2%) and the
    // railroad's name ('zanesville and western scenic railroad' 74 at 10.7, no click), both under their CTR lines; the
    // ride page owns 'zanesville santa train' (18 at 6.4). The old title ended on "Santa Train" and the H1 named only the
    // Santa Train. The title now leads with the searcher's own words, then the railroad's name and Tickets; the H1 and
    // description cover every train, and the opener links the Santa Train to its ride page by name.
    titles: ["Zanesville Train Ride {year}: Zanesville & Western Tickets", "Zanesville & Western Scenic Railroad Tickets {year}: Schedule"],
    h1: "Zanesville & Western Scenic Railroad Tickets and Schedule: Mt. Perry Train Rides, Christmas and Fall ({year})",
    desc: "Zanesville train ride tickets for {year}: every Christmas, fall and family train on the Zanesville & Western Scenic Railroad in Mt. Perry, with live prices.",
    lead: "The Zanesville & Western's Christmas train: the 40-minute Santa Train from Mt. Perry, Ohio, with Santa and Mrs. Claus, treats and a gift for every child.",
    // facts: Interstate Commerce Commission, Valuation Reports, vol. 28, "The Zanesville and Western Railway" (valuation
    // as of 1918): incorporated October 17, 1902; about 75 miles bought at the foreclosure sale of the Columbus,
    // Sandusky and Hocking and deeded by the purchaser, Paul D. Cravath, on October 16, 1902; built by predecessors
    // 1884 to 1890 (Thurston to Drakes through Fultonham, and Fultonham to Cannelville); controlled through the Toledo
    // and Ohio Central by the New York Central, "an important link" in its reach into "the coal-mining region of
    // southeastern Ohio"; run by the United States Railroad Administration from January 1, 1918. zwsr.org (the Glass
    // Rock Spur; the 40-minute out-and-back ride through woods and farmland; volunteers). Read December 9, 2026.
    histLine: "A coal road sold at a foreclosure sale in 1902, and the volunteers who run a train on it now",
    hook: "The track at Mt. Perry belongs to a coal road. In October 1902 a new company, the Zanesville and Western, took over about 75 miles of line that an earlier railroad had built through southeastern Ohio from 1884 to 1890 and lost at a foreclosure sale, and the Interstate Commerce Commission later called it an important link in the New York Central's reach into the region's coal mines. During World War I the federal government took over running it. Today a volunteer crew runs a short train on its Glass Rock Spur, and your family rides out through the woods and farmland and back in about 40 minutes.",
    why: "Dec 9 2026, Search Console 90 days, this page (CTR line from the playbook table): 'zanesville train ride' (84 impressions, position 8.0, 1.2% against a 3% line), 'zanesville and western scenic railroad' (74, 10.7, 0% against 1.5 to 3%), 'train rides near me' (20, 9.4, 0%): all under their lines. Smaller: 'mt perry train ride' (19, 7.6), 'zanesville and western scenic railroad reviews' (19, 8.9), 'the santa train zanesville ohio' (16, 8.7), 'zanesville scenic railroad' (14, 9.1), 'zwsr' (8, 8.3). Ride page /christmas-train-rides/ohio/santa-train-mount-perry: 'zanesville santa train' (18, 6.4). Last 28 days: museum 4 clicks from 289 impressions (position 8.7); ride page 8 from 214 (5.6). Old title 'Zanesville & Western Scenic Railroad {year}: Santa Train'. Recheck 'zanesville train ride' and the railroad's name 28 days after this ships." },
};
