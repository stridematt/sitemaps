// "Book ahead" picks on the flagship city guides (Dec 4 2026): Christmas tours and experiences families can book
// online, sold through FareHarbor. Each link is a FareHarbor Distribution Network (FHDN) referral for the affiliate
// account rallytakesthetrain-usd, so Rally may earn a commission at no extra cost to the family.
// Source: FareHarbor Marketplace search "christmas" (Dec 4 2026), matched to the 55 flagship guides within about
// 30 miles; open dates and prices read from each item's own FareHarbor calendar the same day. Picks are hand-chosen
// for families: adults-only, transport-only, dinner-only and unclear items were left out.
// An item disappears from the page the day after `until` (its last open date), and the section goes when none are
// left. Prices are shown as checked; FareHarbor's booking page always has the live price.
import { FHDN_AFF } from "./fhdn.js";
import { openDays, localDay, visible, tileRow, fhAsn } from "./offers.js";

export const BA_CHECKED = "2026-12-04";

export function baLink(co, id, cur = "USD") {
  return `https://fareharbor.com/embeds/book/${co}/items/${id}/?asn=${fhAsn(cur)}&asn-ref=${FHDN_AFF}&ref=${FHDN_AFF}&bookable-only=yes&full-items=yes&marketplace=yes&flow=no`;
}

/* Dec 6 2026: guide names the path cannot spell (hyphenated cities, province qualifiers) */
export const BA_CITY = { "/ontario-events/kitchener-waterloo/best-christmas-activities": "Kitchener-Waterloo", "/ontario-events/london/best-christmas-activities": "London, Ontario" };
// guide path -> [city name, items]
// item: [company, item id, name, operator, where, when, until (last open date), price text, lowest price, blurb, image]
const FS = "https://cdn.filestackcontent.com/";
export const BA = {
  "/new-york-events/new-york-city/best-christmas-activities": ["New York City", [
    ["brooklynunpluggedtours", 128260, "Dyker Heights Christmas Lights Walking Tour", "Brooklyn Unplugged Tours", "Dyker Heights, Brooklyn", "Dec 5 to 30", "2026-12-30", "$21 a person", 21,
      "The cheapest way to see Dyker Heights with someone who knows the stories: a 90-minute walk past the famous houses, including the rival neighbors who try to outdo each other every year.", "CAyCmpuVSFaJH2r6NY3B"],
    ["touramerica", 342088, "Dyker Heights Christmas Lights and Skyline Views Tour", "Tour America", "From Midtown Manhattan", "Dec 7 to Jan 3", "2027-01-03", "$49 a person (ages 3 and up), under 3 free on a lap", 49,
      "No subway with tired kids: you ride to Bay Ridge and Dyker Heights, walk the lit-up streets with a guide, and come back past the skyline to Midtown. It takes four hours, so it suits kids who can stay up.", "yyUWc1eTFmHfvortQTg4"],
    ["nyseetours", 24328, "Dyker Heights Christmas Lights Tour", "NYSee Tours", "From Manhattan", "Dec 4 to 27", "2026-12-27", "$95 adults, $75 kids 12 and under", 75,
      "A bus and walking tour that strolls Dyker Heights, stops at Brooklyn Bridge Park for the skyline, then Washington Square Park, and ends at the Rockefeller Center tree.", "uabJQrFfSEiNQmZRNPPg"],
    ["boweryboyswalks", 336636, "Christmas in Old New York", "Bowery Boys Walks", "Midtown Manhattan", "Dec 4 to 27", "2026-12-27", "$50 a person", 50,
      "A two-hour walk from Macy's Herald Square past Bryant Park, Rockefeller Center, Radio City, the Saks windows and FAO Schwarz, with the history of how New York shaped the American Christmas.", "vVwextyRICCDig20a5Ug"],
    ["insideouttours", 13896, "New York Holiday Markets and Christmas Lights Tour", "Inside Out Tours", "Columbus Circle to Grand Central", "Dec 9 to 27", "2026-12-27", "$55 adults, $45 ages 5 to 11", 45,
      "Three holiday markets, the department store windows and Christmas movie spots in one walking and subway tour, starting at Columbus Circle and ending at Grand Central.", "Zki8qf1SxWq5HIrp5mFQ"],
    ["empirestatecarriageride", 725436, "Christmas Carriage Ride", "Empire State Carriage Ride", "Central Park", "Dec 4 to Jan 10", "2027-01-10", "$225 a carriage", 225,
      "A private horse-drawn carriage for your family, 40 to 45 minutes through Central Park. One price for the whole carriage.", "JM07GZSvQZCJjamb8SNl"],
    ["tophatnyhorseandcarriagerides", 308260, "Christmas Lights Carriage Tour", "Top Hat NY Horse and Carriage Rides", "Fifth Avenue and Rockefeller Center", "Evenings, Dec 4 to Jan 10", "2027-01-10", "$329.99 a carriage (4 adults, or 2 adults and 4 kids 12 and under)", 329.99,
      "An evening carriage past Fifth Avenue, the Saks windows and St. Patrick's Cathedral. Good to know: the carriage can't stop at the Rockefeller tree, so you see it from Fifth Avenue, and photos happen at the start or end.", "NEztmjx5SJW8QB7PxvH9"],
    ["sail-nyc", 433850, "Holy Cocoa and Carols Holiday Cruise", "Classic Harbor Line", "New York Harbor", "Dec 6 to 27", "2026-12-27", "$98 to $132 a person", 98,
      "A 90-minute harbor cruise with live traditional carols and hymns and a hot cocoa each. Child tickets are sold on the 1:30 and 1:45 pm sailings.", "wYcMjhZcQq20wM2cxIIN"],
    ["historicrichmondtown", 503018, "Christmas in Historic Richmond Town", "Historic Richmond Town", "Staten Island", "Dec 5 and 6", "2026-12-06", "$12 adults, $8 ages 3 to 11, under 3 free", 8,
      "New York's only living history village turns Dickensian for one weekend: demonstrations, crafts and holiday shopping in the old buildings.", "38ZI2a5XT1KhULyWus2i"],
    ["historicrichmondtown", 488152, "A Christmas Carol with Jonathan Kruk", "Historic Richmond Town", "Staten Island", "Dec 18, 6 pm", "2026-12-18", "$50, kids 11 and under $40", 40,
      "Storyteller Jonathan Kruk performs Dickens' A Christmas Carol, with a harpist, inside the old Third County Courthouse.", "GTyuw16uQaacnsfIs1yw"]]],
  "/california-events/los-angeles/best-christmas-activities": ["Los Angeles", [
    ["pchelectricboats", 767171, "Christmas Duffy Boat Rental", "PCH Electric Boats", "Huntington Harbour", "Evenings, Dec 4 to 31", "2026-12-31", "$330.72 for 2 hours", 330.72,
      "A Duffy electric boat decorated with lights, for your group for two hours after 4 pm, to see Huntington Harbour's waterfront homes lit up for Christmas.", "DF3oMkQrC1akvWwbJzHg"]]],
  "/texas-events/houston/best-christmas-activities": ["Houston", [
    ["lifeofthepartybus", 764776, "Lost in Houston: A Home Alone Christmas Adventure", "Life of the Party Bus", "Houston", "Dec 4 to Jan 2", "2027-01-02", "$56 adults, $42.40 kids 12 and under", 42.4,
      "A two-hour Home Alone themed ride around Houston's holiday sights, with pizza.", "v8gOOQUnRY6PW9gslkct"]]],
  "/texas-events/san-antonio/best-christmas-activities": ["San Antonio", [
    ["tejasrodeo", 577241, "Cowboy Christmas: Visit with Cowboy Santa", "Tejas Rodeo Company", "Tejas Rodeo", "Dec 19, 4 pm", "2026-12-19", "$10.60 a person", 10.6,
      "Santa in boots and a hat at the Tejas Rodeo, about 20 miles from downtown, before the Saturday night rodeo.", "yhlazfmFSk6qXTwQqXvs"]]],
  "/texas-events/austin/best-christmas-activities": ["Austin", [
    ["austinboatadventures", 694005, "Christmas Lights Lake Tour", "Austin Boat Adventures", "Lake Austin", "Daily, Dec 4 to Jan 10", "2027-01-10", "$45 a person, any age", 45,
      "A one-hour public boat ride on Lake Austin past the lakeside estates and the 360 Bridge, about 20 minutes from downtown. It's BYOB, so pack the kids' hot cocoa.", "tQKTp1M1Q3a4QljPgvTq"]]],
  "/texas-events/dallas/best-christmas-activities": ["Dallas", [
    ["bestdfwtours", 404438, "Christmas Lights Tour: Highland Park or Vitruvian Park", "Best DFW Tours", "Pickup anywhere in Dallas-Fort Worth", "Dec 4 to 27", "2026-12-27", "$45 adults, $35 kids 12 and under", 35,
      "A private tour for just your group with round-trip pickup: pick Highland Park's famous decorated streets or Addison's Vitruvian Park, with its 1.5 million lights on 550 trees.", "x9aO2aDwRuWJI6G3iHWT"]]],
  "/texas-events/plano/best-christmas-activities": ["Plano", [
    ["starlightflight", 746159, "Christmas Light Tour From the Air", "Starlight Flight", "Dallas area", "Dec 4 to Jan 9", "2027-01-09", "$280 for two people, $355 for three", 280,
      "See the Christmas lights of Dallas from above on a private flight for two or three people.", "FoCqxXKkRY2eULv3Ai13"]]],
  "/pennsylvania-events/philadelphia/best-christmas-activities": ["Philadelphia", [
    ["glencairnmuseum", 190395, "Christmas in the Castle Tour", "Glencairn Museum", "Bryn Athyn", "Dec 4 to Jan 3", "2027-01-03", "$15 adults, $12 seniors and students", 12,
      "A one-hour guided tour of the Pitcairn family's castle, up to the tower, telling how they celebrated Christmas there for forty years. It includes the World Nativities exhibition.", "L8B0A19SKiO31UQtADZw"],
    ["glencairnmuseum", 666139, "Christmas Homeschool Mornings", "Glencairn Museum", "Bryn Athyn", "Dec 11 to 17, 9:45 am", "2026-12-17", "$8 a person", 8,
      "A calm, small-group Christmas morning at the castle made for homeschool families, with time to talk to museum staff.", "l6EHY6hbSBu96kbc03fa"],
    ["rosebridgefarmandsanctuary", 775265, "Moo-ry Christmas Holiday Photo Shoots", "Rose Bridge Farm and Sanctuary", "Near Philadelphia", "Dec 5 to 19", "2026-12-19", "$199 for a group of up to 10", 199,
      "Fifteen minutes of holiday photos with mini cows and baby goats. Bring your own camera; ages 8 and up.", "wazAS8UVRJmgJ5qAqVnp"]]],
  "/california-events/san-diego/best-christmas-activities": ["San Diego", [
    ["fivestartours", 681728, "Holiday Lights and Coastal Tour", "Five Star Tours", "San Diego", "Dec 12 to 30", "2026-12-30", "$62.54 adults, $30.74 kids 12 and under", 30.74,
      "An evening guided tour of San Diego's Christmas lights and coastline, so nobody has to drive or park.", "92C2ooiRuuEhgceriwwq"]]],
  "/tennessee-events/nashville/best-christmas-activities": ["Nashville", [
    ["belmontmansion", 107857, "Christmas Tour of Belmont Mansion", "Belmont Mansion", "Nashville", "Dec 7 to 29", "2026-12-29", "$26 adults, $14 ages 6 to 18", 14,
      "A tour of about an hour and 15 minutes through the decorated mansion, on how Victorians celebrated Christmas. Groups are capped at 12.", "9YQspB0sSuWSTPzQKAy7"]]],
  "/washington-events/seattle/best-christmas-activities": ["Seattle", [
    ["sammamishanimalsanctuary", 774702, "Christmas Holiday Event", "Sammamish Animal Sanctuary", "Sammamish", "Dec 12, noon", "2026-12-12", "$20 a person, $50 for a family of four", 50,
      "Santa and Mrs. Claus visit the barn: a hot cocoa bar, a photo with Santa, a keepsake and treats for the farm animals.", "Di0LBOMrT7KwknXgS9Lj"],
    ["oktaytoursandtravel", 674596, "Leavenworth Christmas Lights Tour From Seattle", "Oktay Tours and Travel", "From Seattle", "Dec 4 to 31", "2026-12-31", "From $302.51 (kids 3 to 9), adults $343.23", 302.51,
      "Skip the winter drive over the pass: a guided trip from Seattle to Leavenworth's Bavarian village and its Christmas lights.", "RWruqT9RSKutNdFLMajg"]]],
  "/colorado-events/denver/best-christmas-activities": ["Denver", [
    ["coloradorailbikeadventures", 649281, "Illuminated Christmas Railbike Ride", "Colorado Railbike Adventures", "Near Denver", "Dec 4 to 30", "2026-12-30", "$212 a railbike (up to 4 people)", 212,
      "Pedal a four-seat railbike two miles down a lit-up track, 60 to 75 minutes. Each bike needs at least two adults.", "VYKszaQCTKKg09iC17pX"],
    ["littleglassart", 768652, "Fused Glass Christmas Ornaments", "Little Glass Art", "Denver", "Dec 19, noon", "2026-12-19", "$79.50 a person", 79.5,
      "A two-hour class where kids 6 and up and their grown-ups make glass ornaments to keep.", "qXOsg406TGCxY2O9wPVS"]]],
  "/kentucky-events/louisville/best-christmas-activities": ["Louisville", [
    ["conrad-caldwell", 471408, "Candlelight Christmas Tour", "Conrad-Caldwell House Museum", "Old Louisville", "Dec 18 to 20", "2026-12-20", "$15 adults, $11 students 5 to 17", 11,
      "A self-guided hour through Louisville's grandest Victorian home, every room decorated for Christmas.", "KAaYs1ZpSLjVjRnTotcQ"]]],
  "/florida-events/orlando/best-christmas-activities": ["Orlando", [
    ["santasfarm", 764009, "Santa's Christmas Tree Forest", "Santa's Farm", "Outside Orlando", "Dec 4 to 20", "2026-12-20", "$10, 2 and under free", 10,
      "A Christmas tree farm outside Orlando; your ticket time is when you arrive and you can stay until closing. Buying online saves a little on the gate price.", "X7mt32kASjifZWXzwwe7"],
    ["originalorlando-bbmamericallc", 679744, "Winter Park Old Fashioned Christmas Cruise", "Original Orlando Tours", "Winter Park", "Dec 4 to 18", "2026-12-18", "$82 for two people", 41,
      "An evening old-fashioned Christmas cruise in Winter Park. Each ticket covers two people.", "uK5XhUcTRci6qKZvPK1W"]]],
  "/georgia-events/atlanta/best-christmas-activities": ["Atlanta", [
    ["stonemountainpark-aramark", 754507, "Stone Mountain Christmas", "Stone Mountain Park", "Stone Mountain", "Dec 4 to Jan 3", "2027-01-03", "$29.99 ages 3 and up", 29.99,
      "One ticket for Stone Mountain's Christmas festival and its attractions. Booking online locks in your date.", "HQbjqvFpSXk8GO5vJI6g"]]],
  "/maryland-events/baltimore/best-christmas-activities": ["Baltimore", [
    ["blackbarnalpacas", 587525, "Fleece Navidad: A Camelid Christmas", "Black Barn Alpacas", "Finksburg", "Weekends, Dec 5 to 20", "2026-12-20", "$18 online ($20 at the gate), 3 and under $9", 9,
      "A Christmas festival with alpacas on a farm in Finksburg, about 30 minutes from Baltimore, on December weekends until Christmas.", "xD1p0NWgQwOJ4erAKkIS"]]],
  "/florida-events/st-petersburg/best-christmas-activities": ["St. Petersburg", [
    ["coastalcruises", 767147, "Island Sunset and Christmas Boat Parade Cruise", "Coastal Cruises", "Gulfport Marina", "Dec 11 and 18", "2026-12-18", "$89 adults, $59 kids 12 and under", 59,
      "Watch the decorated boat parade from the water after a sunset cruise out of Gulfport.", "Gv2vDJwbQfS9dtk6v3GZ"],
    ["tradewindsresort", 674617, "Christmas Light Canal and Shelling Cruise", "Scuppers TradeWinds", "St. Pete Beach", "Dec 20 to 25", "2026-12-25", "$80 adults, $60 under 21", 60,
      "Three hours on the water: shelling, then the canal homes lit for Christmas.", "qrFkCIRsRem7VMi7WUuv"],
    ["mysticbreezecharters", 687868, "Private Christmas Lights Boat Tour", "Mystic Breeze Charters", "Tampa Bay area", "Dec 5 to 31", "2026-12-31", "$200 for up to 6, $300 for up to 13", 200,
      "A private hour-long boat tour of Christmas lights for your own group.", "y9GYZUAwSyKaEfdyVqzy"]]],
  "/north-carolina-events/raleigh/best-christmas-activities": ["Raleigh", [
    ["greatraleightrolley", 653161, "Hidden Holiday: Raleigh Christmas Past", "The Great Raleigh Trolley", "Raleigh", "Dec 12 to 23", "2026-12-23", "$25 ages 2 and up, lap babies free", 25,
      "An hour on the trolley with local storyteller Heather Leah, on how Raleigh celebrated Christmas long ago.", "cMipCAj1SQaZrSkZGdCP"],
    ["oldmillfarmdurham", 340296, "Christmas Celebration at Old Mill Farm", "Old Mill Farm Durham", "Durham", "Dec 5 to 24, 11 am to 3 pm", "2026-12-24", "$15 ages 3 and up, $50 for four", 12.5,
      "Animals in costume, Santa, campfires and a candy and toy scavenger hunt, plus two extras each such as s'mores or cookie decorating. The farm says plainly that its Santa's beard isn't real.", "53Y6Y2mSQw68CSk1aML4"],
    ["grasshopperfarmsnc", 727960, "Christmas Wonderland", "Grasshopper Farms", "Near Raleigh", "Dec 4 to 26", "2026-12-26", "$15.99 a person", 15.99,
      "An evening Christmas wonderland on a farm outside Raleigh, about three hours of fun for all ages.", "o3IjyJ7LTgu3yxJp0h90"]]],
  "/florida-events/fort-myers/best-christmas-activities": ["Fort Myers", [
    ["hopeandjoysanctuary", 772111, "Slothmas Christmas Weekend", "Hope and Joy Sanctuary", "Near Fort Myers", "Dec 4 to 6", "2026-12-06", "$20, under 3 free", 20,
      "A Christmas weekend with the sanctuary's sloths, in the evening.", "tLTflSGQRNy24cu2wViK"],
    ["hopeandjoysanctuary", 772116, "Christmas on the Wild Side", "Hope and Joy Sanctuary", "Near Fort Myers", "Dec 10 to 13", "2026-12-13", "$20, under 3 free", 20,
      "The sanctuary's second Christmas weekend, an evening with the animals.", "1HWX8qwGQmyHMrINrvCp"],
    ["hopeandjoysanctuary", 772099, "Capybaras, Cocoa and Christmas Lights", "Hope and Joy Sanctuary", "Near Fort Myers", "Dec 17 to 20", "2026-12-20", "$20, under 3 free", 20,
      "Capybaras, hot cocoa and Christmas lights. Add the capybara Christmas photo for $25.", "IEtQqlKXRDrgTfyl074w"],
    ["adventureinparadiseinc-fortmyersbeach", 166557, "Christmas Eve Sunset Dolphin Cruise", "Adventures in Paradise", "Fort Myers Beach", "Dec 24, 4:45 to 6:15 pm", "2026-12-24", "$79 a person, any age", 79,
      "A Christmas Eve sunset cruise on San Carlos Bay looking for dolphins and manatees, with cookies, eggnog and soft drinks on board.", "4nLVEW9LSyed7R9e90G5"]]],
  "/florida-events/miami/best-christmas-activities": ["Miami", [
    ["searocketftlauderdale", 598844, "Sea Rocket Christmas Lights Cruise", "Sea Rocket", "Fort Lauderdale", "Dec 4 to Jan 4", "2027-01-04", "$29.99 adults, $19.99 kids 12 and under, babies $4.99", 19.99,
      "About 40 minutes north of Miami: a speedboat ride along Fort Lauderdale's Intracoastal to see the waterfront homes lit for Christmas.", "KeBVUFAZSSndsR5zo10c"],
    ["stranahanhouse", 332886, "Victorian Christmas at Stranahan House", "Historic Stranahan House Museum", "Fort Lauderdale", "Dec 16 to 20", "2026-12-20", "$30 a person", 30,
      "Costumed guides show how Fort Lauderdale's pioneers celebrated Christmas in the historic Stranahan House, decorated for the season.", "QmvDYmQASOqBcuTn2bv6"]]],
  "/wisconsin-events/milwaukee/best-christmas-activities": ["Milwaukee", [
    ["milwaukeecitytours", 345931, "Christmas Lights and Dessert Tour", "Milwaukee Food and City Tours", "Downtown Milwaukee", "Dec 4 to 22", "2026-12-22", "$115 adults, $55 ages 6 to 15, 5 and under free", 55,
      "A bus tour with a singing guide and carols, walking stops in Cathedral Square and Zeidler Union Square, and hot chocolate and desserts from three local spots. Not wheelchair accessible.", "xq1EDtiRB6XDCPBnEjaA"],
    ["milwaukeecitytours", 345930, "Christmas Bakery Bus", "Milwaukee Food and City Tours", "Milwaukee", "Dec 5 to 22", "2026-12-22", "$115 adults, $55 ages 6 to 15, 5 and under free", 55,
      "Holiday cookies and pastries from five to seven Milwaukee bakeries in one bus tour. It can't cater for allergies.", "yif6n4OITk6s0PRytM8g"]]],
  "/virginia-events/richmond/best-christmas-activities": ["Richmond", [
    ["goatyogarva", 665492, "Christmas Wreath Making with Baby Goats", "Goat Yoga RVA", "Pactamere Farm", "Dec 4 to 10", "2026-12-10", "$90.10 a person", 90.1,
      "Make a fresh evergreen wreath while baby goats wander around. Two hours, all ages, snacks and a drink included.", "Zg2bkz5TuevDImVpgKma"]]],
  "/florida-events/west-palm-beach/best-christmas-activities": ["West Palm Beach", [
    ["getwetwatersports-fl", 352103, "Christmas Lights Cruise From Singer Island", "Get Wet Watersports", "Singer Island", "Dec 6 to 30", "2026-12-30", "$65 a person, any age", 65,
      "Two hours on a catamaran from North Palm Beach up toward Jupiter to see the decorated waterfront homes. Snacks and drinks are included.", "DpsxF1oTXCMtaqc2CZug"],
    ["jupiterohanacruises", 771665, "Private Christmas Lights Cruise", "Ohana Cruises", "Jupiter", "Dec 4 to 31", "2026-12-31", "$375 for three hours, up to 12 people", 375,
      "A private boat for your group: sandbars or a swim at sunset, then the best spots for Christmas lights.", "HnIKXrVlQRKAn3FClIxQ"]]],
  "/florida-events/tampa/best-christmas-activities": ["Tampa", [
    ["tampapirateship", 585698, "A Pirate's Christmas Cruise", "The Lost Pearl", "Tampa", "Dec 4 to 30", "2026-12-30", "$34.95 adults, $29.95 ages 2 to 12, under 2 free", 29.95,
      "An hour on a pirate ship with Christmas games, and kids can mail letters to Santa from on board.", "3ftyHlyXTZSGckRz3fOX"],
    ["pinkcruisestampa", 590130, "Pink Sunset Cruise With Christmas Lights", "Pink Cruises Tampa", "Tampa", "Dec 4 to Jan 10", "2027-01-10", "$399 for up to 6 people", 399,
      "A private two-hour pink boat for up to six, with Christmas lights through December. Bring your own food and drinks.", "PYXfuVlATeaWpSv6jrB9"]]],
  "/pennsylvania-events/lancaster/best-christmas-activities": ["Lancaster", [
    ["stonegablesestate", 613690, "Christmas Light Drive-Thru", "Stone Gables Estate", "Near Lancaster", "Dec 4 to Jan 2", "2027-01-02", "$30 a car (up to 8 people)", 30,
      "Three miles of more than a million LED lights from the warm car, with the Christmas story told along the way. One price per car.", "zq7Ys8AuRNOHxaGqRoYl"],
    ["stonegablesestate", 681778, "Santa Express Christmas Light Train", "Stone Gables Estate", "Near Lancaster", "Dec 4 to Jan 2", "2027-01-02", "$35 ages 3 and up, 2 and under free", 35,
      "The Santa Express train ride at dusk, with the lights on.", "6CFBtfuoQlSlmXH0HQO5"],
    ["amishfarmandhouse", 441779, "Amish Christmas Cookie Tour", "The Amish Farm and House", "Lancaster", "Dec 4 to 19", "2026-12-19", "$59.95 adults, $44.95 ages 3 to 11", 44.95,
      "Three hours visiting Amish families at home, tasting their Christmas cookies and swapping recipes.", "mhX9dA8MTtWOh5d1JOzT"],
    ["terrehilldays", 417659, "Christmas in the Park Light Trail", "Terre Hill Park Association", "Terre Hill", "Dec 4 to 13, 5 to 8:30 pm", "2026-12-13", "$8 ages 4 and up", 8,
      "A quarter-mile walk through tens of thousands of lights, with a live nativity at times. Park in New Holland ($5) and take the shuttle. Add a 10-minute carriage ride for $5.", "gZU9blQSRCf07VYy0kkV"],
    ["stonegablesestate", 617184, "Christmas Village at Ironstone Ranch", "Stone Gables Estate", "Near Lancaster", "Dec 12 and 19", "2026-12-19", "$25 a car (up to 8 people)", 25,
      "A Christmas village with kids' activities, food trucks, artisans, photo spots and train displays in the barn.", "ZUlRrk6qSrux1D7w8K13"]]],
  "/oregon-events/portland/best-christmas-activities": ["Portland", [
    ["portlandrivertours", 694897, "Christmas Ships Tour", "Portland River Tours", "Willamette River", "Dec 9 to 20", "2026-12-20", "$90.10 a person", 90.1,
      "Two hours on the Willamette in a small boat of up to 18 people to see the Christmas Ships.", "opi223T5R7eHrFvatWbW"]]],
  "/louisiana-events/new-orleans/best-christmas-activities": ["New Orleans", [
    ["destrehanplantation", 583955, "The Spirit of Christmas Light Show", "Destrehan Plantation", "Destrehan", "Dec 4 to 30", "2026-12-30", "$5 a person", 5,
      "A Christmas light show on the grounds of Destrehan, about 30 minutes from New Orleans.", "RvptMKPFSrKHJagElskT"]]],
  "/texas-events/corpus-christi/best-christmas-activities": ["Corpus Christi", [
    ["baywatchtourscorpus", 474445, "Christmas Lights in the Padre Canals Boat Tour", "Baywatch Tours", "North Padre Island", "Dec 4 to Jan 10", "2027-01-10", "$55 ages 12 and up, $10 kids 10 and under", 10,
      "A 90-minute small-boat tour, 2 to 6 guests, past canal homes decorated for Christmas that you can only see from the water. Free hot cocoa through December 15.", "AklkO8rSICGm8wogMH0g"]]],
  "/tennessee-events/knoxville/best-christmas-activities": ["Knoxville", [
    ["gsmheritagecenter", 769302, "Christmas in the Village", "Great Smoky Mountains Heritage Center", "Townsend", "Dec 4 to 19", "2026-12-19", "$20 adults, $17 kids 12 and under, 4 and under $5", 17,
      "Smoky Mountain Christmas traditions in the heritage center's historic village, in the evening.", "2AHeSeaMS8CxHNdGcJiB"],
    ["terryevanswoodmagictheater", 760138, "The Magic of Christmas", "Terry Evanswood Magic Theater", "Pigeon Forge", "Dec 4 to 30", "2026-12-30", "$41.37 adults, $23.64 ages 4 to 12, lap kids free", 23.64,
      "A two-hour Christmas magic show in Pigeon Forge, about 45 minutes from Knoxville.", "iz3ZY4VSBKukfMLonncQ"],
    ["mountainofentertainmenttheater", 539555, "Illusionation Christmas: Believe in the Magic", "Mountain of Entertainment Theater", "Pigeon Forge", "Dec 4 to Jan 2", "2027-01-02", "$39.95 adults, $14.95 ages 4 to 14", 14.95,
      "Magician Jason Hudy's Christmas show on the Parkway in Pigeon Forge.", "d8ufS3iR22hxVJWldTAA"],
    ["mountainofentertainmenttheater", 548548, "Christmas at Array", "Mountain of Entertainment Theater", "Pigeon Forge", "Dec 4 to 31", "2026-12-31", "$49.95 adults, $14.95 ages 4 to 14", 14.95,
      "A two-hour Christmas variety show with music, lights and costumes in Pigeon Forge.", "34HGYqvISKBxhTuWGupN"]]],
};

// Per pick: [duration, ages, price basis ("person" or "group"), kinds]. Only facts from the operator's listing.
// kinds: lights, water, santa, animals, history, show, walk, ride, food, craft, private
export const BA_META = {
  128260: ["90 min", "", "person", "lights walk"], 342088: ["4 hours", "All ages", "person", "lights ride"],
  24328: ["", "", "person", "lights ride walk"], 336636: ["2 hours", "", "person", "walk history"],
  13896: ["", "", "person", "walk lights food"], 725436: ["40 to 45 min", "All ages", "group", "ride private"],
  308260: ["40 to 45 min", "", "group", "ride lights private"], 433850: ["90 min", "", "person", "water show"],
  503018: ["", "All ages", "person", "history"], 488152: ["", "All ages", "person", "show history"],
  767171: ["2 hours", "", "group", "water lights private"], 764776: ["2 hours", "", "person", "ride lights"],
  577241: ["", "All ages", "person", "santa"], 694005: ["1 hour", "All ages", "person", "water lights"],
  404438: ["", "All ages", "person", "lights ride private"], 746159: ["", "", "group", "lights ride private"],
  190395: ["1 hour", "", "person", "history"], 666139: ["9:45 am to noon", "", "person", "history"],
  775265: ["15 min", "Ages 8 and up", "group", "animals private"], 681728: ["", "", "person", "lights ride"],
  107857: ["About 75 min", "", "person", "history"], 774702: ["", "", "person", "santa animals"],
  674596: ["", "", "person", "lights ride"], 649281: ["60 to 75 min", "All ages", "group", "lights ride private"],
  768652: ["2 hours", "Ages 6 and up", "person", "craft"], 471408: ["1 hour", "All ages", "person", "history"],
  764009: ["", "", "person", "santa"], 679744: ["", "", "person", "water"],
  754507: ["", "", "person", "lights"], 587525: ["", "", "person", "animals"],
  767147: ["", "All ages", "person", "water parade"], 674617: ["3 hours", "All ages", "person", "water lights"],
  687868: ["1 hour", "All ages", "group", "water lights private"], 653161: ["1 hour", "", "person", "ride history"],
  340296: ["11 am to 3 pm", "", "person", "santa animals"], 727960: ["3 hours", "All ages", "person", "lights"],
  772111: ["", "", "person", "animals"], 772116: ["", "", "person", "animals"], 772099: ["", "", "person", "animals lights"],
  166557: ["90 min", "All ages", "person", "water"], 598844: ["", "All ages", "person", "water lights"],
  332886: ["", "", "person", "history"], 345931: ["", "", "person", "lights ride food"], 345930: ["", "", "person", "food ride"],
  665492: ["2 hours", "All ages", "person", "animals craft"], 352103: ["2 hours", "All ages", "person", "water lights"],
  771665: ["3 hours", "All ages", "group", "water lights private"], 585698: ["1 hour", "All ages", "person", "water"],
  590130: ["2 hours", "All ages", "group", "water lights private"], 613690: ["", "", "group", "lights"],
  681778: ["", "", "person", "ride lights train"], 441779: ["3 hours", "All ages", "person", "food history"],
  417659: ["", "", "person", "lights walk"], 617184: ["", "", "group", "santa"],
  694897: ["2 hours", "", "person", "water lights"], 583955: ["", "", "person", "lights"],
  474445: ["90 min", "All ages", "person", "water lights"], 769302: ["", "", "person", "history"],
  760138: ["2 hours", "All ages", "person", "show"], 539555: ["2 hours", "All ages", "person", "show"],
  548548: ["2 hours", "All ages", "person", "show"],
};
// filter chips, in this order; a chip shows only when 2 or more picks have it
const KINDS = [["lights", "Christmas lights"], ["water", "On the water"], ["santa", "Santa"], ["animals", "Animals"], ["show", "Shows"], ["history", "History"], ["private", "Just your group"]];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const SYM = { USD: "$", EUR: "€", GBP: "£", CAD: "C$", AUD: "A$" };
// "$21", "€41", or in French "41 €" and "93,85 €" (narrow no-break space before the sign, comma decimals)
export function baMoney(n, cur = "USD", lang = "en") {
  const v = Number.isInteger(n) ? String(n) : n.toFixed(2), c = String(cur || "USD").toUpperCase(), sym = SYM[c] || c + " ";
  if (lang === "de") return v.replace(".", ",") + "\u00a0" + (SYM[c] || c);   // German: "41 €", "93,85 €"
  return lang === "fr" ? v.replace(".", ",") + "\u202f" + (SYM[c] || c) : sym + v;
}
const money = (n) => baMoney(n);
// the section's words; English is the default, French for the French guides (Dec 4 2026: Paris)
const BA_T = {
  en: { after: "Open after Christmas", see: "See prices", onPage: "on the booking page", from: "From ", group: "One price for your group",
    btn: "See dates", sr: (n) => ` and book ${n} on FareHarbor (opens in a new tab)`, low: "Lowest price", soon: "Ends soon",
    more: (n, c) => `Show ${n} more to book in ${c}`, all: "All", under: (m) => `Under ${m}`, only: "Show only",
    kicker: "Book ahead", h: (c) => `Christmas tours and experiences to book ahead in ${c}`,
    lede1: (c) => `One Christmas outing near ${c} sells timed tickets online, so it's worth booking before you go. The dates under it come from the booking calendar.`,
    lede: (n, c) => `${n} Christmas tours and outings in and near ${c} sell timed tickets, and the best nights go first. Each card shows the next open date from the booking calendar, the price, and whether that price is per person or for your whole group.`,
    none: "Nothing matches that. Tap All to see every pick.",
    aff: "Dates come from each booking calendar and are checked several times a day; the booking page always has today's price. Tickets are sold by each company through FareHarbor. If you book through these links, Rally may earn a commission from FareHarbor at no extra cost to you. It never decides what we list.",
    ldName: (c) => `Christmas tours and experiences to book ahead in ${c}`, tourist: "Families",
    kinds: { lights: "Christmas lights", water: "On the water", santa: "Santa", animals: "Animals", show: "Shows", history: "History", private: "Just your group" } },
  fr: { after: "Ouvert après Noël", see: "Voir les prix", onPage: "sur la page de réservation", from: "Dès ", group: "Un seul prix pour votre groupe",
    btn: "Voir les dates", sr: (n) => ` et réserver ${n} sur FareHarbor (nouvel onglet)`, low: "Prix le plus bas", soon: "Bientôt fini",
    more: (n, c) => `Voir ${n} autre${n > 1 ? "s" : ""} sortie${n > 1 ? "s" : ""} à réserver à ${c}`, all: "Tout", under: (m) => `Moins de ${m}`, only: "Afficher seulement",
    kicker: "À réserver", h: (c) => `Visites et sorties de Noël à réserver à ${c}`,
    lede1: (c) => `Une sortie de Noël à ${c} se réserve en ligne, à date et heure fixes\u00a0: mieux vaut réserver avant de partir. Les dates affichées viennent de son calendrier de réservation.`,
    lede: (n, c) => `${n} visites et sorties de Noël à ${c} se réservent en ligne, à date et heure fixes, et les meilleurs soirs partent en premier. Chaque carte donne la prochaine date libre d’après le calendrier de réservation, le prix, et précise s’il s’entend par personne ou pour tout votre groupe.`,
    none: "Aucune sortie ne correspond. Touchez Tout pour tout revoir.",
    aff: "Les dates viennent du calendrier de réservation de chaque prestataire et sont vérifiées plusieurs fois par jour\u00a0; la page de réservation affiche toujours le prix du jour. Les billets sont vendus par chaque entreprise via FareHarbor. Si vous réservez par ces liens, Rally peut toucher une commission de FareHarbor, sans frais pour vous. Cela ne décide jamais de ce que nous présentons.",
    ldName: (c) => `Visites et sorties de Noël à réserver à ${c}`, tourist: "Familles",
    kinds: { lights: "Illuminations", water: "Sur l’eau", santa: "Père Noël", animals: "Animaux", show: "Spectacles", history: "Histoire", private: "Rien que vous" } },
};
// Dec 4 2026: German for the German guides (Frankfurt), same shape as French
BA_T.de = { after: "Nach Weihnachten frei", see: "Preise ansehen", onPage: "auf der Buchungsseite", from: "Ab ", group: "Ein Preis für die ganze Gruppe",
  btn: "Termine ansehen", sr: (n) => ` und ${n} bei FareHarbor buchen (neuer Tab)`, low: "Günstigster Preis", soon: "Bald vorbei",
  more: (n, c) => `${n} weitere Angebote in ${c} anzeigen`, all: "Alle", under: (m) => `Unter ${m}`, only: "Nur anzeigen",
  kicker: "Vorab buchen", h: (c) => `Weihnachtliche Touren und Erlebnisse in ${c} zum Vorab-Buchen`,
  lede1: (c) => `Ein weihnachtliches Angebot bei ${c} verkauft Tickets mit festem Termin online, deshalb lohnt es sich, vorher zu buchen. Die Termine darunter kommen aus dem Buchungskalender.`,
  lede: (n, c) => `${n} weihnachtliche Touren und Ausflüge in und um ${c} verkaufen Tickets mit festem Termin, und die besten Abende sind zuerst weg. Jede Karte zeigt den nächsten freien Termin laut Buchungskalender, den Preis und ob er pro Person oder für die ganze Gruppe gilt.`,
  none: "Dazu passt nichts. Tippen Sie auf Alle, um alles zu sehen.",
  aff: "Die Termine kommen aus dem Buchungskalender des jeweiligen Anbieters und werden mehrmals am Tag geprüft; die Buchungsseite zeigt immer den aktuellen Preis. Die Tickets verkauft jeder Anbieter über FareHarbor. Wenn Sie über diese Links buchen, erhält Rally eventuell eine Provision von FareHarbor, ohne Mehrkosten für Sie. Sie entscheidet nie darüber, was wir zeigen.",
  ldName: (c) => `Weihnachtliche Touren und Erlebnisse in ${c} zum Vorab-Buchen`, tourist: "Familien",
  kinds: { lights: "Lichter", water: "Auf dem Wasser", santa: "Nikolaus", animals: "Tiere", show: "Shows", history: "Geschichte", private: "Nur Ihre Gruppe" } };
const baT = (lang) => BA_T[lang] || BA_T.en;
const SHOW = 3;
// Dec 10 2026 (Matt): every English guide's Book ahead section ends with a button to the experiences hub
const EXP_LINK = "https://www.rallytakesthetrain.com/experiences";

export const BA_CSS = `<style id="rtt-ba-css">
#rtt-book .rtt-ba__bar{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 4px;padding:0;list-style:none}
#rtt-book .rtt-ba__chip{appearance:none;border:1.5px solid #d9cbbb;background:#fff;color:#2b2622;border-radius:999px;min-height:38px;padding:0 14px;font:700 14px/1 "Nunito",sans-serif;cursor:pointer}
#rtt-book .rtt-ba__chip[aria-pressed="true"]{background:#2b2622;border-color:#2b2622;color:#fff}
#rtt-book .rtt-ba__chip:focus-visible{outline:3px solid #b3262d;outline-offset:2px}
#rtt-book .rtt-ba__chip b{font-weight:800;opacity:.7;margin-left:6px}
#rtt-book .rtt-ba__l{list-style:none!important;margin:12px 0 0!important;padding:0!important;display:grid;gap:14px}
#rtt-book .rtt-ba__c{position:relative;margin:0!important;padding:14px!important;border:1px solid #eadfd3;border-radius:16px;background:#fff;box-shadow:0 1px 0 rgba(43,38,34,.04)}
#rtt-book .rtt-ba__c[hidden]{display:none}
#rtt-book .rtt-ba__top{display:flex;gap:12px;align-items:flex-start}
#rtt-book .rtt-ba__img{flex:0 0 72px;width:72px!important;height:72px!important;border-radius:12px;object-fit:cover;background:#f3ebe1;margin:0!important}
#rtt-book .rtt-ba__c h3{margin:0!important;font-size:18px!important;line-height:1.25!important;letter-spacing:0!important}
#rtt-book .rtt-ba__c p{margin:0!important}
#rtt-book p.rtt-ba__w{margin-top:3px!important;font:600 13.5px/1.35 "Nunito",sans-serif!important;color:#6b625b!important}
#rtt-book .rtt-ba__badge{display:inline-block;margin:0 0 6px;padding:3px 9px;border-radius:999px;background:#fff1d6;color:#7a4a00;font:800 12px/1.3 "Nunito",sans-serif;letter-spacing:.02em}
#rtt-book .rtt-ba__facts{display:flex;flex-wrap:wrap;gap:6px;list-style:none!important;margin:12px 0 0!important;padding:0!important}
#rtt-book .rtt-ba__facts li{margin:0!important;padding:4px 10px!important;border-radius:8px;background:#f6f0e8;color:#2b2622;font:700 13px/1.35 "Nunito",sans-serif!important}
#rtt-book .rtt-ba__facts li::before{content:none!important}
#rtt-book .rtt-ba__facts li[hidden]{display:none!important}
#rtt-book p.rtt-ba__p .rtt-ba__grp{display:block;margin-top:2px;color:#1f5f33;font-weight:800}
#rtt-book .rtt-ba__facts .is-next{background:#e7f3ea;color:#1f5f33}
#rtt-book .rtt-ba__facts .is-none{background:#fbe9e7;color:#8e1d23}
#rtt-book p.rtt-ba__d{margin-top:10px!important;font-size:15.5px!important;line-height:1.55!important;color:#2b2622!important}
#rtt-book .rtt-ba__f{display:flex;align-items:center;justify-content:space-between;gap:10px 14px;flex-wrap:wrap;margin-top:12px;padding-top:12px;border-top:1px dashed #eadfd3}
#rtt-book p.rtt-ba__p{font:600 13.5px/1.35 "Nunito",sans-serif!important;color:#6b625b!important;max-width:62%}
#rtt-book p.rtt-ba__p b{display:block;font:800 20px/1.2 "Nunito",sans-serif!important;color:#2b2622!important}
#rtt-book .rtt-ba__b{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 18px;border-radius:999px;background:#b3262d;color:#fff!important;font:800 15px/1 "Nunito",sans-serif;text-decoration:none!important;white-space:nowrap}
#rtt-book .rtt-ba__b:hover{background:#8e1d23}
#rtt-book .rtt-ba__b:focus-visible{outline:3px solid #2b2622;outline-offset:2px}
#rtt-book .rtt-ba__sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}
#rtt-book .rtt-ba__more{margin-top:14px}
#rtt-book .rtt-ba__more>summary{cursor:pointer;display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border:2px solid #b3262d;border-radius:999px;color:#b3262d;font:800 15px/1 "Nunito",sans-serif;list-style:none}
#rtt-book .rtt-ba__more>summary::-webkit-details-marker{display:none}
#rtt-book .rtt-ba__exp{margin:14px 0 0}
#rtt-book .rtt-ba__exp a{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;background:#b3262d;color:#fff;font:800 15px/1.2 "Nunito",sans-serif;text-decoration:none}
#rtt-book .rtt-ba__exp a:focus-visible{outline:3px solid #2b2622;outline-offset:2px}
#rtt-book .rtt-ba__more[open]>summary{display:none}
#rtt-book .rtt-ba__none{display:none;margin:12px 0 0!important;font-size:15px!important}
#rtt-book.is-empty .rtt-ba__none{display:block}
#rtt-book p.rtt-ba__aff{margin-top:14px!important;font:500 13px/1.5 "Nunito",sans-serif!important;color:#6b625b!important}
#rtt-book .rtt-ba__c{display:block}
@media (prefers-reduced-motion:no-preference){#rtt-book .rtt-ba__b{transition:background .15s}}
</style>`;

function baBasis(it, META = BA_META) {
  const m = META[it[1]] || [];
  return m[2] === "group" ? "group" : "person";
}

function baCard(it, badge, day, META = BA_META, cur = "USD", lang = "en") {
  const T = baT(lang), mon = (n) => baMoney(n, cur, lang);
  const [co, id, name, by, where, when, until, price, low, blurb, img] = it;
  const m = META[id] || ["", "", "person", ""];
  const grp = m[2] === "group";
  const pic = img ? `<img class="rtt-ba__img" src="${FS}resize=width:160,height:160,fit:crop/${img}" alt="" width="72" height="72" loading="lazy" decoding="async">` : "";
  const facts = [`<li class="is-next" data-ba-next hidden></li>`, `<li>${esc(when)}</li>`];
  if (m[0]) facts.push(`<li>${esc(m[0])}</li>`);
  if (m[1]) facts.push(`<li>${esc(m[1])}</li>`);
  if (until >= "2026-12-26") facts.push(`<li>${T.after}</li>`);
  const lm = low ? mon(low) : "", starts = !!lm && (price.startsWith(lm + " ") || price === lm);
  const lead = !lm ? T.see : starts ? lm : T.from + lm, detail = !lm ? T.onPage : starts ? price.slice(lm.length).trim() : price;
  return `<li class="rtt-ba__c" id="book-${id}" data-ba="${id}" data-k="${esc(m[3])}${grp ? " private" : ""}" data-low="${low || ""}" data-basis="${grp ? "group" : "person"}">`
    + (badge ? `<span class="rtt-ba__badge">${esc(badge)}</span>` : "")
    + `<div class="rtt-ba__top">${pic}<div><h3>${esc(name)}</h3><p class="rtt-ba__w">${esc(by)} · ${esc(where)}</p></div></div>`
    + `<ul class="rtt-ba__facts">${facts.join("")}</ul>`
    + (blurb ? `<p class="rtt-ba__d">${esc(blurb)}</p>` : "")
    + `<div class="rtt-ba__f"><p class="rtt-ba__p"><b>${esc(lead)}</b>${esc(detail)}${grp ? `<span class="rtt-ba__grp">${T.group}</span>` : ""}</p>`
    + `<a class="rtt-ba__b" href="${esc(baLink(co, id, cur))}" target="_blank" rel="sponsored noopener" data-ke-skip data-rtt-ba="${id}">${T.btn}<span class="rtt-ba__sr">${esc(T.sr(name))}</span></a></div></li>`;
}

export function baItems(path, today) {
  const g = BA[path];
  if (!g) return null;
  const items = g[1].filter((it) => it[6] >= today);
  return items.length ? { city: g[0], items } : null;
}

// badges: "Lowest price" on the cheapest per-person pick and "Book soon" on the pick whose season ends first
// (only when there are 3 or more picks, so a badge always means something)
function baBadges(items, today, META = BA_META, lang = "en") {
  const b = new Map();
  if (items.length < 3) return b;
  const per = items.filter((it) => baBasis(it, META) === "person");
  const priced = per.filter((x) => x[8] > 0);
  if (priced.length) { const c = priced.reduce((a, x) => (x[8] < a[8] ? x : a)); b.set(c[1], baT(lang).low); }
  const soon = items.reduce((a, x) => (x[6] < a[6] ? x : a));
  if (!b.has(soon[1]) && soon[6] <= addDays(today, 10)) b.set(soon[1], baT(lang).soon);
  return b;
}
function addDays(d, n) { const t = new Date(d + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); }

export function baLd(path, city, items, cur = "USD", lang = "en") {
  const page = "https://www.rallytakesthetrain.com" + path;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": page + "#book-ahead",
    name: baT(lang).ldName(city),
    ...(lang !== "en" ? { inLanguage: lang } : {}),
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "TouristTrip",
        "@id": page + "#book-" + it[1],
        name: it[2],
        description: it[9],
        touristType: baT(lang).tourist,
        provider: { "@type": "Organization", name: it[3] },
        ...(it[10] ? { image: FS + it[10] } : {}),
        offers: { "@type": "Offer", price: String(it[8]), priceCurrency: String(cur || "USD").toUpperCase(), url: baLink(it[0], it[1], cur), availability: "https://schema.org/InStock", validThrough: it[6] },
      },
    })),
  };
}

// The page script: filter chips, the "Show more" fold opening when a filter is used, a click event for GA4, and the
// next open date of each pick from /__rtt/ba-avail (FareHarbor's own calendar, cached by the Worker). If that call
// fails nothing changes: the cards already carry their date range.
const BA_JS_EN = `<script id="rtt-ba-js">(function(){var r=document.getElementById("rtt-book");if(!r)return;var cards=[].slice.call(r.querySelectorAll("[data-ba]")),more=r.querySelector(".rtt-ba__more");
function show(k){var n=0;cards.forEach(function(c){var on=!k||(k==="under30"?(c.getAttribute("data-basis")==="person"&&+c.getAttribute("data-low")>0&&+c.getAttribute("data-low")<=30):(" "+c.getAttribute("data-k")+" ").indexOf(" "+k+" ")>=0);c.hidden=!on;if(on)n++});if(more&&k)more.open=true;r.classList.toggle("is-empty",!n)}
[].forEach.call(r.querySelectorAll("[data-ba-k]"),function(b){b.addEventListener("click",function(){var k=b.getAttribute("data-ba-k"),on=b.getAttribute("aria-pressed")!=="true";[].forEach.call(r.querySelectorAll("[data-ba-k]"),function(x){x.setAttribute("aria-pressed",x===b&&on?"true":(x.getAttribute("data-ba-k")===""&&!on?"true":"false"))});show(on?k:"");try{if(window.gtag)window.gtag("event","book_ahead_filter",{filter:k||"all"})}catch(e){}})});
r.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-rtt-ba]");if(!a)return;try{if(window.gtag)window.gtag("event","book_ahead_ticket_click",{section:"city_guide_book_ahead",item_id:a.getAttribute("data-rtt-ba"),item_name:(a.closest("[data-ba]")&&a.closest("[data-ba]").querySelector("h3")||{}).textContent||"",link_url:a.href,page_path:location.pathname})}catch(x){}});
var D=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function lab(s){var p=s.split("-"),d=new Date(Date.UTC(+p[0],+p[1]-1,+p[2]));return D[d.getUTCDay()]+", "+M[+p[1]-1]+" "+(+p[2])}
function nx(t,ds){return (ds[0]===t?"Open today":"Next open "+lab(ds[0]))+(ds.length>1?" · "+(ds.length-1)+" more date"+(ds.length>2?"s":""):"")}var NONE="No open dates right now";
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
if(!window.fetch)return;fetch("/__rtt/ba-avail?p="+encodeURIComponent(location.pathname),{credentials:"omit"}).then(function(x){return x.ok?x.json():null}).then(function(j){if(!j||!j.items)return;var t=today();cards.forEach(function(c){var v=j.items[c.getAttribute("data-ba")],el=c.querySelector("[data-ba-next]");if(!v||!el)return;var ds=(v.dates||[]).filter(function(d){return d>=t});if(!ds.length){el.className="is-none";el.textContent=NONE;el.hidden=false;c.parentNode.appendChild(c);return}el.textContent=nx(t,ds);el.hidden=false})}).catch(function(){})})();</script>`;
// French: "Prochaine date : sam. 5 déc. · 11 autres dates"
const BA_JS_FR = BA_JS_EN.replace(/var D=\[[\s\S]*?var NONE="No open dates right now";/, () => 'var D=["dim.","lun.","mar.","mer.","jeu.","ven.","sam."],M=["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];function lab(s){var p=s.split("-"),d=new Date(Date.UTC(+p[0],+p[1]-1,+p[2]));return D[d.getUTCDay()]+" "+(+p[2]===1?"1er":+p[2])+" "+M[+p[1]-1]}\nfunction nx(t,ds){return (ds[0]===t?"Libre aujourd’hui":"Prochaine date\u00a0: "+lab(ds[0]))+(ds.length>1?" · "+(ds.length-1)+" autre"+(ds.length>2?"s":"")+" date"+(ds.length>2?"s":""):"")}var NONE="Aucune date libre pour le moment";');
if (BA_JS_FR === BA_JS_EN) throw new Error("book ahead: French script not built");
// German: "Nächster Termin: Sa., 5. Dez. · 11 weitere Termine"
const BA_JS_DE = BA_JS_EN.replace(/var D=\[[\s\S]*?var NONE="No open dates right now";/, () => 'var D=["So.","Mo.","Di.","Mi.","Do.","Fr.","Sa."],M=["Jan.","Feb.","März","Apr.","Mai","Juni","Juli","Aug.","Sept.","Okt.","Nov.","Dez."];function lab(s){var p=s.split("-"),d=new Date(Date.UTC(+p[0],+p[1]-1,+p[2]));return D[d.getUTCDay()]+", "+(+p[2])+". "+M[+p[1]-1]}\nfunction nx(t,ds){return (ds[0]===t?"Heute frei":"Nächster Termin: "+lab(ds[0]))+(ds.length>1?" · "+(ds.length-1)+" weitere"+(ds.length>2?"":"r")+" Termin"+(ds.length>2?"e":""):"")}var NONE="Gerade keine freien Termine";');
if (BA_JS_DE === BA_JS_EN) throw new Error("book ahead: German script not built");
const BA_JS = BA_JS_EN;

export function baHtml(path, today, src = null) {
  const got = src || baItems(path, today);
  const META = (got && got.meta) || BA_META;
  if (!got) return "";
  const { city, items } = got;
  const cur = got.cur || "USD", lang = got.lang || "en", T = baT(lang);
  const badges = baBadges(items, today, META, lang);
  const cards = items.map((it) => baCard(it, badges.get(it[1]), today, META, cur, lang));
  const head = cards.slice(0, SHOW).join(""), rest = cards.slice(SHOW);
  const more = rest.length ? `<details class="rtt-ba__more"><summary>${esc(T.more(rest.length, city))}</summary><ol class="rtt-ba__l">${rest.join("")}</ol></details>` : "";
  const n = items.length;
  // filter chips only when there is something to choose between
  let bar = "";
  if (n >= 5) {
    const has = (k) => items.filter((it) => { const m = META[it[1]] || []; return (" " + (m[3] || "") + (m[2] === "group" ? " private" : "") + " ").includes(" " + k + " "); }).length;
    const cheap = items.filter((it) => baBasis(it, META) === "person" && it[8] > 0 && it[8] <= 30).length;
    const chips = [`<li><button type="button" class="rtt-ba__chip" data-ba-k="" aria-pressed="true">${T.all}<b>${n}</b></button></li>`];
    if (cheap >= 2 && cheap < n) chips.push(`<li><button type="button" class="rtt-ba__chip" data-ba-k="under30" aria-pressed="false">${esc(T.under(baMoney(30, cur, lang)))}<b>${cheap}</b></button></li>`);
    for (const [k, label0] of KINDS) { const label = T.kinds[k] || label0; const c = has(k); if (c >= 2 && c < n) chips.push(`<li><button type="button" class="rtt-ba__chip" data-ba-k="${k}" aria-pressed="false">${label}<b>${c}</b></button></li>`); }
    if (chips.length > 2) bar = `<ul class="rtt-ba__bar" aria-label="${T.only}">${chips.join("")}</ul>`;
  }
  const lede = esc(n === 1 ? T.lede1(city) : T.lede(n, city));
  const ld = JSON.stringify(baLd(path, city, items, cur, lang)).replace(/</g, "\\u003c");
  return `${BA_CSS}<section class="h rtt-plan rtt-plan--book" id="rtt-book" aria-labelledby="rtt-book-h"><p class="rtt-plan__k">${T.kicker}</p><h2 id="rtt-book-h">${esc(T.h(city))}</h2><p class="rtt-plan__lede">${lede}</p>${bar}<ol class="rtt-ba__l">${head}</ol>${more}${lang === "en" ? `<p class="rtt-ba__exp"><a href="${EXP_LINK}">${esc(`See more experiences in ${city}`)}</a></p>` : ""}<p class="rtt-ba__none">${T.none}</p><p class="rtt-ba__aff">${esc(T.aff)}</p></section><script type="application/ld+json" id="rtt-ba-ld">${ld}</script>${lang === "fr" ? BA_JS_FR : lang === "de" ? BA_JS_DE : BA_JS}`;
}

// Insert the section after the trains section (before the confirmed-count box). Falls back to before the free
// events heading. Never inserts twice.
export function bookAhead(html, path, today, src = null) {
  if ((!src && !BA[path]) || html.includes('id="rtt-book"')) return html;
  const sec = baHtml(path, today, src);
  if (!sec) return html;
  let at = html.indexOf('<section class="rtt-conf');
  if (at < 0) at = html.indexOf('<aside class="rtt-conf');
  if (at < 0) { const f = html.indexOf('id="find"'); at = f < 0 ? -1 : html.lastIndexOf("<", f); }   // Dec 4 2026: Paris (no count box)
  if (at < 0) { const f = html.indexOf("rtt-fp__h--free"); at = f < 0 ? -1 : html.lastIndexOf("<h2", f); }
  if (at < 0) return html;
  return html.slice(0, at) + sec + " " + html.slice(at);
}

// GET /__rtt/ba-avail?p=<guide path>: the open dates of each pick on that guide for the next 40 days, read from
// FareHarbor's public booking calendar and cached for 3 hours. { items: { <item id>: { dates: [...] } } }
export const BA_AVAIL_PATH = "/__rtt/ba-avail";
export async function baAvail(request, ctx, fetcher = fetch, now = Date.now(), env = null) {
  // once rally-offers is live, the dates come from it (kept fresh by the offers cron), not from a call per visit
  if (env && env.OFFERS_DB) { try { const r = await baAvailDb(request, env, now); if (r) return r; } catch (e) { } }
  const u = new URL(request.url), path = u.searchParams.get("p") || "";
  const g = BA[path];
  const hdr = { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=1800", "x-robots-tag": "noindex" };
  if (!g) return new Response('{"items":{}}', { status: 404, headers: hdr });
  const day = new Date(now - 8 * 3600 * 1e3).toISOString().slice(0, 10), bucket = Math.floor(now / (3 * 3600 * 1e3));
  const key = new Request(`https://rtt-cache.internal/ba-avail?p=${encodeURIComponent(path)}&b=${bucket}`);
  const cache = typeof caches !== "undefined" ? caches.default : null;
  if (cache) { const hit = await cache.match(key); if (hit) return new Response(hit.body, { headers: { ...hdr, "x-rtt-ba": "hit" } }); }
  const end = addDays(day, 40), items = {};
  await Promise.all(g[1].filter((it) => it[6] >= day).map(async (it) => {
    try {
      const r = await fetcher(`https://fareharbor.com/api/embed/${it[0]}/bookability/v1/?start_date=${day}&end_date=${end}&item_pks=${it[1]}&allow_unlisted_items=yes`, { headers: { accept: "application/json" }, cf: { cacheTtl: 3600 } });
      if (!r.ok) return;
      const j = await r.json();
      const dates = [...new Set((j.availabilities || []).filter((a) => a && a.status === "bookable").map((a) => String(a.date)))].sort();
      items[it[1]] = { dates };
    } catch (e) { }
  }));
  const body = JSON.stringify({ items, at: new Date(now).toISOString() });
  if (cache && Object.keys(items).length && ctx && ctx.waitUntil) ctx.waitUntil(cache.put(key, new Response(body, { headers: { ...hdr, "cache-control": "public, max-age=10800" } })));
  return new Response(body, { headers: { ...hdr, "x-rtt-ba": "miss" } });
}

async function baAvailDb(request, env, now) {
  const p0 = new URL(request.url).searchParams.get("p") || "", path = BA_ALIAS[p0] ? BA_ALIAS[p0].path : p0;
  const rows = (await env.OFFERS_DB.prepare("SELECT o.item, o.tz, a.base, a.mask, a.checked_at, a.fails FROM offers o JOIN offer_avail a ON a.offer_id = o.id WHERE o.city_path = ?1 AND o.status = 'live'").bind(path).all()).results || [];
  if (!rows.some((r) => r.checked_at)) return null;
  const items = {};
  for (const r of rows) if (r.checked_at && Date.parse(r.checked_at) > now - 14 * 3600e3 && !(r.fails >= 3)) items[r.item] = { dates: openDays(r.base, r.mask, localDay(r.tz, now)) };
  return new Response(JSON.stringify({ items, at: new Date(now).toISOString(), src: "db" }), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=900", "x-robots-tag": "noindex", "x-rtt-ba": "db" } });
}

/* ---------- the guide's picks from rally-offers (Dec 4 2026: every fact-checked guide) ----------
   Every live offer whose city_path is this guide, shown only while it is visible (open date today or later, checked
   recently, seller healthy). Cached at the edge for 10 minutes per guide. Falls back to the hand-kept BA list. */
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function shortDay(d) { return MON[+d.slice(5, 7) - 1] + " " + (+d.slice(8, 10)); }
const MON_FR = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const dFr = (d) => (+d.slice(8, 10) === 1 ? "1er" : String(+d.slice(8, 10)));
export function baWhen(next, last, lang = "en") {
  if (!next) return "";
  if (lang === "de") {   // "5. Dez.", "5. bis 31. Dez.", "5. Dez. bis 3. Jan."
    const M = ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sept.", "Okt.", "Nov.", "Dez."], d = (x) => +x.slice(8, 10) + ".", m = (x) => M[+x.slice(5, 7) - 1];
    if (!last || last === next) return `${d(next)} ${m(next)}`;
    return next.slice(5, 7) === last.slice(5, 7) ? `${d(next)} bis ${d(last)} ${m(last)}` : `${d(next)} ${m(next)} bis ${d(last)} ${m(last)}`;
  }
  if (lang === "fr") {   // "5 déc.", "du 5 au 31 déc.", "du 5 déc. au 3 janv."
    if (!last || last === next) return `${dFr(next)} ${MON_FR[+next.slice(5, 7) - 1]}`;
    return next.slice(5, 7) === last.slice(5, 7) ? `du ${dFr(next)} au ${dFr(last)} ${MON_FR[+last.slice(5, 7) - 1]}` : `du ${dFr(next)} ${MON_FR[+next.slice(5, 7) - 1]} au ${dFr(last)} ${MON_FR[+last.slice(5, 7) - 1]}`;
  }
  if (!last || last === next) return shortDay(next);
  return next.slice(5, 7) === last.slice(5, 7) ? `${shortDay(next)} to ${+last.slice(8, 10)}` : `${shortDay(next)} to ${shortDay(last)}`;
}
// A guide in another language shows the same offers as its English twin, in its own words (offer_text).
// Offers without a translation stay off the translated guide rather than showing in English.
export const BA_ALIAS = {
  "/noel-avec-les-enfants/paris": { path: "/france-events/paris/best-christmas-activities", lang: "fr", city: "Paris" },
  "/weihnachten-mit-kindern/frankfurt": { path: "/germany-events/frankfurt/best-christmas-activities", lang: "de", city: "Frankfurt" },
};
export function baFromRows(path, rows, now = Date.now(), lang = "en") {
  if (lang !== "en") rows = rows.filter((r) => r.t_name).map((r) => ({ ...r, name: r.t_name, place: r.t_place || r.place, price_text: r.t_price_text || "", blurb: r.t_blurb || "", duration: r.t_duration || "", ages: r.t_ages || "" }));
  const vis = rows.filter((r) => visible(tileRow(r), now));
  if (!vis.length) return null;
  vis.sort((a, b) => (a.tier === "reviewed" ? 0 : 1) - (b.tier === "reviewed" ? 0 : 1) || String(a.next_open).localeCompare(String(b.next_open)));
  const meta = {}, items = vis.map((r) => {
    meta[r.item] = [r.duration || "", r.ages || "", r.basis === "group" ? "group" : "person", r.kinds || ""];
    return [r.company, +r.item, r.name, r.operator || "", r.place || "", baWhen(r.next_open, r.last_open, lang), r.last_open || r.next_open, r.price_text || "", r.price_low || 0, r.blurb || "", r.image || ""];
  });
  const city = (BA_ALIAS[path] && BA_ALIAS[path].city) || (BA[path] && BA[path][0]) || BA_CITY[path] || (path.split("/")[2] || "").split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ").replace(/^St /, "St. ");
  return { city, items, meta, cur: String(vis[0].currency || "USD").toUpperCase(), lang };
}
// Dec 8 2026: Viator tours now carry a flagship guide's path too; the book-ahead block is FareHarbor's (numeric items,
// our booking sheet), so Viator stays out of it
export async function baFromDb(env, path, now = Date.now()) {
  const db = env && env.OFFERS_DB; if (!db) return null;
  const al = BA_ALIAS[path], lang = al ? al.lang : "en";
  const rows = (await db.prepare(`SELECT ${lang !== "en" ? "t.name AS t_name, t.place AS t_place, t.price_text AS t_price_text, t.blurb AS t_blurb, t.duration AS t_duration, t.ages AS t_ages, " : ""}o.id, o.provider, o.company, o.item, o.name, o.operator, o.place, o.lat, o.lng, o.cc, o.region, o.tz, o.city_path, o.event_slug, o.kinds, o.ages, o.duration, o.basis, o.price_text, o.currency, o.blurb, o.image, o.cta, o.tier, a.base, a.mask, a.next_open, a.last_open, a.open_days, a.price_low, a.price_high, a.checked_at, a.fails, p.status AS pstatus, p.fails AS pfails
    FROM offers o JOIN offer_avail a ON a.offer_id = o.id JOIN providers p ON p.id = o.provider${lang !== "en" ? " LEFT JOIN offer_text t ON t.offer_id = o.id AND t.lang = ?2" : ""} WHERE o.city_path = ?1 AND o.status = 'live' AND o.provider <> 'viator'`).bind(...(lang !== "en" ? [al.path, lang] : [path])).all()).results || [];
  return baFromRows(path, rows, now, lang);
}
