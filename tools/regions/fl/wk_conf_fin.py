"""Per-guide weekend settings for tools/regions/fl/mk_wk_fin.py (Dec 10 2026, Florida finish). Search Console notes are in the
R comments of reg_broward.py, reg_polk.py, reg_nature.py and reg_florida.py. The intros open on the place, not on us (the
Dec 10 uniqueness rewrite of stock openers), and still name Matt and Kelsey."""
G = '/florida-events/{}/best-christmas-activities'
C = {
 'broward': dict(path='fort-lauderdale', seo='Fort Lauderdale', short='Broward', inName='Fort Lauderdale and Broward County', lat=26.12, lng=-80.20, r=0.35, hub='fort-lauderdale-fl', metro='miami',
   stay22=('26.1224', '-80.1373', 'Fort Lauderdale, Broward County'), stayCity='Fort Lauderdale, Florida', todoTerm='Fort Lauderdale, Florida',
   areas=[('Fort Lauderdale and the Beaches', 'fort lauderdale, wilton manors, lauderdale-by-the-sea, lauderdale by the sea, dania beach, hollywood, hallandale beach, west park'),
          ('Pompano, Deerfield and Coral Springs', 'pompano beach, deerfield beach, coconut creek, coral springs, tamarac, margate, parkland'),
          ('Plantation, Davie and the West', 'plantation, sunrise, davie, weston, cooper city, pembroke pines, miramar')],
   landmark=('Winterfest Boat Parade', 'winterfest boat parade', 'Saturday, December 12: the boats leave the New River at 6 pm; the viewing area opens at 4'),
   wk=('Flamingo Gardens Winter Wonderland', "chocolates winter wonderland at flamingo gardens"),
   demand='boat parade|winter wonderland|symphony in lights|fantasy of lights|laser|nutcracker|festival|breakfast with santa|toy drive',
   skip='snowman experience|coral springs holiday parade|polar express|christmas on las olas|light up the beach',
   intro=["Broward's Christmas runs on boats and night lights: Fort Lauderdale's Winterfest parade on the Intracoastal, the gardens in Davie lit after dark, and free light shows in Hallandale Beach every hour. This is Matt and Kelsey's list for the weekend, every event checked on its organizer's page, with Saturday and Sunday set out by part of the county with start times, prices and the forecast.",
          "If the boats are your reason to come, Saturday evening is the one to keep free, and the Pompano Beach parade the night before is the free warm-up. With little ones we would start at a Santa breakfast in Plantation and finish under the Gulfstream Park lights. For a night for two, Flamingo Gardens after dark is our pick."],
   around='Getting around: Broward is a driving county. I-95 runs from Hollywood through Fort Lauderdale to Pompano and Deerfield Beach, I-595 and I-75 reach Davie, Plantation, Sunrise and Weston, and Brightline stops in Fort Lauderdale.',
   stayP='We would pick a base in Fort Lauderdale near Las Olas Boulevard. From there the beaches are minutes east, and Davie and Plantation are a short drive west on I-595.'),
 'polk-county': dict(path='lakeland', seo='Lakeland', short='Polk County', inName='Lakeland and Polk County', lat=27.98, lng=-81.80, r=0.35, hub='lakeland-fl', metro='tampa',
   stay22=('28.0395', '-81.9498', 'Lakeland, Polk County'), stayCity='Lakeland, Florida', todoTerm='Lakeland, Florida',
   areas=[('Lakeland', 'lakeland'),
          ('Winter Haven, Auburndale and Lake Alfred', 'winter haven, auburndale, lake alfred, haines city, davenport'),
          ('Bartow, Lake Wales and the South', 'bartow, lake wales, fort meade, mulberry, frostproof')],
   landmark=('LEGOLAND Christmas Bricktacular', 'christmas bricktacular', 'On select dates to January 3, included with theme park admission'),
   wk=('Fort Meade Christmas Parade', 'fort meade christmas parade'),
   demand='parade|bricktacular|light up|snowfall|winter wonderland|nutcracker|toy bag|breakfast with santa|cinema|jingle',
   skip='lakeland christmas parade|snowfest|frozen|bartow christmas parade',
   intro=["Polk County keeps a citrus-town Christmas between Tampa and Orlando: parades down short main streets, snow on a Lakeland lawn three nights a week, and LEGOLAND's holiday nights in Winter Haven. Matt and Kelsey went through every listing on its host's own page, and this weekend's events are below by area, with start times, prices and the forecast.",
          "Saturday, December 12 belongs to the small towns, with parades in Lake Alfred and Fort Meade after dark and Santa at the Bartow history center by day. With the kids we would chase the snowfall at Lakeside Village; with grandparents, LEGOLAND on one of its event days. Light Up BSP opens its free canopy of lights on December 18."],
   around='Getting around: Polk is a driving county. I-4 crosses Lakeland on its way between Tampa and Orlando, US 17 links Bartow, Winter Haven and Haines City, and US 27 runs south past Lake Wales.',
   stayP='We would pick a base in Lakeland, near Lake Mirror downtown. Winter Haven and LEGOLAND are a short drive east, and Bartow is just south.'),
 'nature-coast': dict(path='spring-hill', seo='Spring Hill', short='Spring Hill', inName='Spring Hill and the Nature Coast', lat=28.50, lng=-82.45, r=0.35, hub='spring-hill-fl', metro='tampa',
   stay22=('28.4769', '-82.5254', 'Spring Hill, Nature Coast'), stayCity='Spring Hill, Florida', todoTerm='Weeki Wachee, Florida',
   areas=[('Spring Hill and Weeki Wachee', 'spring hill, weeki wachee, hernando beach, shady hills'),
          ('Brooksville', 'brooksville, masaryktown'),
          ('Pasco and Citrus', 'holiday, new port richey, port richey, zephyrhills, dade city, inverness, crystal river')],
   landmark=('Weeki Wachee Winter Waterland', 'weeki wachee winter waterland', 'December 11, 12, 18 and 19, 6 to 10 pm, with mermaid shows at 6:30, 7:30 and 8:30'),
   wk=('Weeki Wachee Christmas Boat Parade', 'weeki wachee christmas boat parade'),
   demand='parade|winter waterland|celebration of lights|country christmas|stroll|breakfast with santa|night of lights|sensory|yule ball',
   skip='brooksville christmas parade',
   intro=["On the Nature Coast north of Tampa, Christmas comes with springs, Gulf boat ramps and a state park where mermaids put on a Polar Express show. Matt and Kelsey checked each listing on its host's page, and this weekend's events around Spring Hill, Brooksville and Pasco County are below by area, with start times, prices and the forecast.",
          "Saturday, December 12 is the big one: two lighted boat parades on the Gulf after dark, Inverness's parade at noon, and Santa at breakfast at Weeki Wachee Springs. Winter Waterland runs that Friday and Saturday evening. With little ones we would pick the Rogers Park boats; for two, the lit houses of South Brooksville Avenue the next weekend."],
   around='Getting around: this is driving country. US 19 runs along the Gulf through Spring Hill and Weeki Wachee, the Suncoast Parkway and US 41 reach Brooksville, and State Road 52 crosses Pasco toward Zephyrhills.',
   stayP='We would pick a base in Spring Hill near US 19. Weeki Wachee Springs is a few minutes north, and Brooksville is about twenty minutes inland.'),
 'florida': dict(seo='Florida', short='Florida', inName='Florida', lat=28.6, lng=-82.4, r=1, hub='tallahassee-fl', metro='orlando', placeWord='state',
   stay22=('30.4383', '-84.2807', 'Tallahassee, Florida'), stayCity='Tallahassee, Florida', todoTerm='Tallahassee, Florida',
   areas=[('North Florida and the Panhandle', 'tallahassee, wakulla, crawfordville, pensacola, gulf breeze, pace, milton, navarre, fort walton beach, miramar beach, destin, panama city'),
          ('The First Coast and Ocala', 'st. augustine, st augustine, hastings, palm coast, bunnell, flagler beach, ocala, palatka, east palatka, jacksonville, gainesville'),
          ('Central Florida', 'orlando, kissimmee, winter haven, lakeland, sanford, clermont, melbourne, daytona, spring hill, brooksville'),
          ('South Florida and the Gulf Coast', 'tampa, st. petersburg, sarasota, fort myers, naples, miami, fort lauderdale, west palm beach, port st. lucie, hallandale, davie')],
   landmark=('Oven Park Holiday Light Display', 'oven park holiday light', 'Free, nightly to January 1: weekdays 6 to 10 pm, weekends 5:30 to 11 pm'),
   wk=('Pensacola Winterfest', 'winterfest christmas special stage show'),
   demand='oven park|winterfest christmas|regatta|winter wonderland|wakulla|farmstead|zorayda|boat parade of lights|starlight|elf night|nutcracker',
   skip='nights of lights|enchant|christmas town|gaylord|zoolights|holiday nights|luminosa|north pole express|ocala christmas parade|bricktacular|winter waterland|winterfest boat parade|st\\. augustine christmas parade',
   intro=["Florida's December is spread from the Panhandle to the Keys, and Matt and Kelsey's state weekend page gathers it in one place: the biggest events from every Florida guide this weekend, then the towns between them, Tallahassee, Pensacola, St. Augustine and Ocala. Each event was checked on its host's own page, and Saturday and Sunday are set out by part of the state with times, prices and the forecast.",
          "Up north, Tallahassee's Oven Park lights run every night, Pensacola's Winterfest has its Christmas show on Palafox Place, and the boats light up St. Augustine's bay on Saturday. Down the peninsula, the city and region guides have weekend pages of their own, and the big light shows from Jacksonville to Miami are pooled here."],
   around="Getting around: Florida is a driving state. I-10 crosses the north from Pensacola through Tallahassee to Jacksonville, I-75 runs from the Georgia line through Gainesville, Ocala and Tampa to Naples, and I-95 follows the Atlantic coast from St. Augustine to Miami.",
   stayP='We would pick a base by the part of the state we are visiting. Tallahassee puts Oven Park and Wakulla Springs in reach, Pensacola the Winterfest shows and the beaches, and St. Augustine the bayfront and Nights of Lights.'),
}
B = lambda k: f'/christmas-events/{k}-fl'
C['florida']['links'] = [[G.format(k), f'Christmas events in {n}', note] for k, n, note in (
    ('jacksonville', 'Jacksonville', 'Our city guide, with the beaches and Clay County'), ('orlando', 'Orlando', 'Our city guide, with Kissimmee and Winter Park'),
    ('tampa', 'Tampa', 'Our city guide, with Brandon and Wesley Chapel'), ('miami', 'Miami', 'Our city guide, with Coral Gables and Miami Beach'),
    ('fort-lauderdale', 'Fort Lauderdale and Broward County', 'Our region guide'), ('lakeland', 'Lakeland and Polk County', 'Our region guide'),
    ('spring-hill', 'Spring Hill and the Nature Coast', 'Our region guide'))]
# Dec 10 2026 (state autopilot): the state weekend page pools every Florida guide's cards (serveWeekend, wkPoolMerge), 50 events at
# most (poolTop), each once. The city weekend pages that rank on their own (Search Console, 28 days: Miami 1,222 impressions and 29
# clicks, Orlando 787 and 21, St. Petersburg 745 and 16, West Palm Beach 685 and 20, Jacksonville 677 and 32, Fort Myers 651 and 28,
# Tampa 458 and 17, Gainesville 447 and 16, Sarasota 405 and 13) keep their events (wkLeave), as Virginia did for Richmond.
_POOL = ['orlando', 'jacksonville', 'miami', 'tampa', 'st-petersburg', 'fort-myers', 'west-palm-beach', 'sarasota', 'gainesville', 'port-saint-lucie', 'port-orange',
         'seminole-county', 'lake-county', 'space-coast', 'broward', 'polk-county', 'nature-coast']
_LEAVE = ['miami', 'orlando', 'st-petersburg', 'west-palm-beach', 'jacksonville', 'fort-myers', 'tampa', 'gainesville', 'sarasota']
C['florida']['pool_js'] = ('  poolTop: 50,\n  pool: [' + ', '.join(f'"{B(k)}"' for k in _POOL) + '],\n'
                           '  wkLeave: { bases: [' + ', '.join(f'"{B(k)}"' for k in _LEAVE) + '], ids: /^ev-(?:st-augustine-st-augustine-nights|jacksonville-zoolights|kissimmee-christmas-at-gaylord|tampa-christmas-town|st-petersburg-enchant|fort-myers-51st|miami-luminosa)/ },\n')
