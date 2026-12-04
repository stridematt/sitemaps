#!/usr/bin/env python3
"""NYC church profile content (Dec 4 2026), written from each church's own site. Merges story / know / families / faq_extra /
transit / also / ready / bingo into tools/ce/page/profiles/<church_id>.json without touching the fields already there.
Every claim carries the church page it came from (source / src). Re-run is safe: it replaces only the keys it sets.
Then: python3 tools/ce/profiles_sql.py  and load tools/ce/out/profiles.sql."""
import json, os
here = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(here, 'profiles')
S = lambda label, url: {'label': label, 'url': url}

D = {}

D['cathedral-of-st-john-the-divine-new-york-ny'] = dict(
    story={'title': "A cathedral still being built", 'paras': [
        "Work on the Cathedral of St. John the Divine began in 1892 and has never finished. The cathedral calls itself the largest Gothic cathedral in the world, meaning a church that is also a bishop's seat, and says that by length or inside volume it sits among the five largest church buildings anywhere.",
        "It went up in phases, from east to west. The first architects planned a Romanesque and Byzantine building, and you can still see that in the crossing, the apse and the chapels. Later work followed a stricter Gothic plan. In the earliest years, worship took place in the crypt."],
        'source': S("Cathedral of St. John the Divine: Explore the Cathedral", "https://www.stjohndivine.org/visit/explore-the-cathedral")},
    know=[
        {'h': "Step-free entrance", 'p': "A ramp just north of the main doors, off Amsterdam Avenue, brings you into the ground floor. Lifts inside reach the apsidal chapels, the Great Choir and the High Altar.", 'src': S("Plan Your Visit", "https://www.stjohndivine.org/visit")},
        {'h': "Travel light", 'p': "The cathedral says it has no luggage or coat check, so wear what you can carry on a cold December night.", 'src': S("About", "https://www.stjohndivine.org/about")},
        {'h': "Before or after", 'p': "The Hungarian Pastry Shop and V&T Pizzeria sit between 110th and 111th Streets on Amsterdam Avenue, facing the Close, as the cathedral's own page points out.", 'src': S("About", "https://www.stjohndivine.org/about")}],
    transit="The 1 train stops at Cathedral Parkway (110th Street), a short walk from Amsterdam Avenue and 112th Street.",
    faq_extra=[
        ["Is the Cathedral of St. John the Divine wheelchair accessible?", "Yes. The ground floor is reached by a ramp just north of the main doors on Amsterdam Avenue, and lifts serve the apsidal chapels, the Great Choir and the High Altar, according to the cathedral."],
        ["Is there a coat check at St. John the Divine?", "No. The cathedral says it has no luggage or coat check, so bring only what you are happy to keep with you."]],
    ready=["There is no coat check at the cathedral, so travel light and dress warm"],
    bingo=["A soaring Gothic arch", "Someone in red", "A carol you know", "A bell rings", "Rally says hi!", "The rose window", "A wreath or garland", "A little one yawns", "Someone says Merry Christmas"],
)

D['christ-church-nyc-united-methodist-new-york-ny'] = dict(
    story={'title': "A Methodist church on the corner of Park and 60th", 'paras': [
        "Christ Church stands on the northwest corner of Park Avenue and 60th Street. It is a Methodist congregation, part of the movement John Wesley began at Oxford in 1729, and it describes itself as a Reconciling Congregation that is open and affirming of LGBTQIA+ people.",
        "On a normal Sunday the church worships at 11 AM with a professional choir and holds communion once a month. It streams worship and keeps the video up afterward for anyone who wants to watch again."],
        'source': S("Christ Church NYC: Our History", "https://www.christchurchnyc.online/our-history")},
    know=[
        {'h': "Where to find it", 'p': "524 Park Avenue at 60th Street, on the northwest corner.", 'src': S("Christ Church NYC: Location", "https://www.christchurchnyc.online/location")},
        {'h': "Two services, two moods", 'p': "The 4 PM Family Service is the one built for children. The 6:30 PM Christmas Eve Service is the evening service for everyone.", 'src': S("Christ Church NYC: Events", "https://www.christchurchnyc.online/events")}],
    families={'title': "For families with children", 'paras': [
        "The 4:00 PM Christmas Eve Family Service is the one aimed at young children. Earlier in the month, on Sunday, Dec 13 at 12:30 PM, the church holds its Kids & Youth Christmas Pageant & Feast, and the children's choir sings in worship that morning.",
        "If your child wants to take part, ask the church before the 13th. Its calendar lists the pageant but does not say how to sign up."],
        'links': [{'label': "Christ Church: Kids & Youth Christmas Pageant & Feast", 'url': "https://www.christchurchnyc.online/events/christ-church-christmas-pageant"}]},
    transit="The 4, 5, 6, N, R and W stop at Lexington Avenue and 59th Street, a short walk east to Park Avenue.",
    also=[
        {'when': "Fri, Dec 11 · 7:30 PM", 'what': "Christmas Choir Concert", 'where': "Christ Church", 'note': "", 'url': "https://www.christchurchnyc.online/events/christmas-choir-concert"},
        {'when': "Sun, Dec 13 · 12:30 PM", 'what': "Kids & Youth Christmas Pageant & Feast", 'where': "Christ Church", 'note': "", 'url': "https://www.christchurchnyc.online/events/christ-church-christmas-pageant"},
        {'when': "Mon, Dec 21 · 6:30 PM", 'what': "The Longest Night", 'where': "Christ Church", 'note': "", 'url': "https://www.christchurchnyc.online/events/the-longest-night"},
        {'when': "Thu, Dec 31 · 6:30 PM", 'what': "Watchnight Service", 'where': "Christ Church", 'note': "", 'url': "https://www.christchurchnyc.online/events/watchnight-service"}],
    faq_extra=[
        ["Which Christmas Eve service at Christ Church is best for young children?", "The 4:00 PM Family Service. The 6:30 PM service is the evening Christmas Eve service for the whole congregation."],
        ["Does Christ Church livestream its services?", "Christ Church livestreams its Sunday worship and keeps the video up afterward. Its pages do not say whether the Christmas Eve services will be streamed, so check with the church."]],
    ready=["The 4 PM Family Service is the shorter, child-friendly one, and the 6:30 PM service is the evening service"],
    bingo=["A glowing candle", "Someone in red", "A carol you know", "A bell rings", "Rally says hi!", "A choir sings", "A wreath or garland", "A little one yawns", "Someone says Merry Christmas"],
)

D['church-of-the-heavenly-rest-new-york-ny'] = dict(
    story={'title': "An Art Deco church on Fifth Avenue", 'paras': [
        "Heavenly Rest was formally established as an Episcopal parish on May 18, 1868. Its first church stood at 551 Fifth Avenue.",
        "The parish later moved up Fifth Avenue to 1085 Fifth Avenue, where it worships today in a landmark Art Deco building known for its stained glass. The Christmas Eve service is a single evening Holy Eucharist, so the whole parish gathers at once."],
        'source': S("Church of the Heavenly Rest: Our Episcopal Church's History", "https://www.heavenlyrest.org/our-history-long-view")},
    know=[
        {'h': "Arrive for the prelude", 'p': "The 8:30 PM Holy Eucharist opens with a choral prelude, so getting there a little early means you hear it from the start.", 'src': S("Christmas Eve Holy Eucharist", "https://www.heavenlyrest.org/calendar/christmas-eve-holy-eucharist")},
        {'h': "One service, no choice to make", 'p': "Heavenly Rest holds one Christmas Eve service. If you want a children's or early service, look at the nearby churches listed further down this page.", 'src': S("Christmas Eve Holy Eucharist", "https://www.heavenlyrest.org/calendar/christmas-eve-holy-eucharist")}],
    transit="The 6 train stops at 86th Street and 96th Street. The church is on Fifth Avenue at East 90th Street, so plan on a crosstown walk from either.",
    faq_extra=[
        ["Is there only one Christmas Eve service at Church of the Heavenly Rest?", "Yes. The church lists a single Christmas Eve Holy Eucharist, at 8:30 PM, with a choral prelude before it."]],
    ready=["Aim to be in your seat for the choral prelude before the 8:30 PM Eucharist"],
    bingo=["A glowing candle", "Someone in red", "A carol you know", "A bell rings", "Rally says hi!", "Art Deco stained glass", "A wreath or garland", "A little one yawns", "Someone says Merry Christmas"],
)

D['hope-church-nyc-new-york-ny'] = dict(
    story={'title': "One church, three Manhattan neighborhoods", 'paras': [
        "Hope Church NYC meets in three parts of Manhattan: Midtown, the Upper West Side and the East Village. The East Village congregation gathers at 418 E. 11th Street, between First Avenue and Avenue A,.",
        "On an ordinary Sunday the East Village church holds two services, at 10:00 AM and 11:45 AM, with music, preaching and children's programming at the first."],
        'source': S("Hope Church NYC: East Village", "https://www.hopechurchnyc.org/east-village")},
    know=[
        {'h': "Two Christmas Eve times", 'p': "Hope holds its Christmas Eve service twice, at 4:00 PM and at 5:30 PM.", 'src': S("Hope Church NYC: Christmas", "https://www.hopechurchnyc.org/christmas")},
        {'h': "Which location", 'p': "Hope runs three locations. The address on this page, 418 E. 11th Street, is the East Village one, so check the church's Christmas page if you meant Midtown or the Upper West Side.", 'src': S("Hope Church NYC: East Village", "https://www.hopechurchnyc.org/east-village")}],
    families={'title': "For families with children", 'paras': [
        "Hope's family ministry runs a nursery, a tots program and a kids program through fifth grade. On a normal East Village Sunday the kids program is at 10:00 AM only, with none during the 11:45 service. That is the Sunday schedule, not Christmas Eve, so ask the church what it offers for children at the 4:00 and 5:30 PM services."],
        'links': [{'label': "Hope Church NYC: Family Ministries", 'url': "https://www.hopechurchnyc.org/families-ministries"}]},
    transit="The L train stops at First Avenue (at 14th Street), a few blocks north of the church.",
    faq_extra=[
        ["Which Hope Church location is this?", "This page is for the East Village church at 418 E. 11th Street, between First Avenue and Avenue A. Hope also meets in Midtown and on the Upper West Side."],
        ["Does Hope Church have children's programming?", "Yes, on Sundays: a nursery, tots and a kids program through fifth grade. At the East Village it runs at 10:00 AM only. Ask the church what is offered at the Christmas Eve services."]],
    ready=["Check the church's Christmas page for which Hope location holds your service"],
    bingo=["A glowing candle", "Someone in red", "A carol you know", "A bell rings", "Rally says hi!", "A twinkling light", "A wreath or garland", "A little one yawns", "A friendly neighbor says hello"],
)

D['marble-collegiate-church-new-york-ny'] = dict(
    story={'title': "The oldest congregation in the city, in a marble church", 'paras': [
        "Marble's roots reach back to 1628, when the Rev. Jonas Michaelius arrived from Holland to organize the congregation that became the Collegiate Church of New York. Marble calls itself part of the oldest congregation in New York with continuous worship. The church building on Fifth Avenue was dedicated on October 11, 1854, and takes its name from the white marble of its front.",
        "Inside, the balconies hang without any visible support, which the church believes was a first for an American church, and the original mahogany pews with swinging doors are still used. New York City designated the church a landmark in 1967."],
        'source': S("Marble Collegiate Church: History", "https://www.marblechurch.org/history")},
    know=[
        {'h': "Step-free entrance", 'p': "The 29th Street ramp opens along with the Fifth Avenue doors, usually about half an hour before a service.", 'src': S("Marble Collegiate Church: Visitor Info", "https://www.marblechurch.org/visitor-info")},
        {'h': "In the churchyard", 'p': "A bronze statue of Dr. Norman Vincent Peale stands in the Fifth Avenue churchyard, along with a bell cast in Amsterdam in 1795.", 'src': S("Marble Collegiate Church: History", "https://www.marblechurch.org/history")}],
    transit="The N, R and W stop at 28th Street and Broadway, and the 6 stops at 28th Street on Park Avenue South. Both are a short walk from Fifth Avenue and 29th Street.",
    faq_extra=[
        ["Is Marble Collegiate Church wheelchair accessible?", "The church says the 29th Street ramp opens with the Fifth Avenue doors, usually about half an hour before a service."],
        ["When was the Marble Collegiate Church building dedicated?", "On October 11, 1854. The front is white Tuckahoe marble, which gives the church its name."]],
    ready=["Use the 29th Street ramp if you need step-free entry. It usually opens half an hour before the service"],
    bingo=["A glowing candle", "Someone in red", "A carol you know", "A bell rings", "Rally says hi!", "A marble front", "A wreath or garland", "A little one yawns", "Someone says Merry Christmas"],
)

D['plymouth-church-brooklyn-ny'] = dict(
    story={'title': "Where Lincoln sat, in Brooklyn Heights", 'paras': [
        "Twenty-one men and women founded Plymouth Church in Brooklyn Heights and called Henry Ward Beecher, an abolitionist preacher, as their first pastor. The church remembers that Abraham Lincoln worshipped here, and its basement as a stopping place on the Underground Railroad.",
        "Plymouth's own history page also recalls Branch Rickey, a member who ran the Brooklyn Dodgers, praying in the pastor's office before he decided to invite Jackie Robinson to integrate baseball. Beecher Garden holds a statue of Beecher and a relief of Lincoln, both by Gutzon Borglum, who later carved Mount Rushmore."],
        'source': S("Plymouth Church: Our History", "https://www.plymouthchurch.org/history")},
    know=[
        {'h': "Three services for three kinds of night", 'p': "The 3 PM Children's Service is for young families, the 6 PM service is the early-evening one, and the 10 PM Candlelight Communion is the late one.", 'src': S("Plymouth Church: Advent and Christmas", "https://www.plymouthchurch.org/advent-and-christmas")},
        {'h': "Read the history first", 'p': "Plymouth's own history pages cover Beecher, Lincoln's pew and the Underground Railroad, and are worth a look before you go.", 'src': S("Plymouth Church: More History", "https://www.plymouthchurch.org/more-history")}],
    transit="The 2 and 3 stop at Clark Street, the A and C at High Street, and the 4 and 5 at Borough Hall. All three are a short walk through Brooklyn Heights.",
    faq_extra=[
        ["Is Plymouth Church part of Manhattan?", "No. Plymouth Church is in Brooklyn Heights, across the East River from Manhattan, and is listed with the New York City services on this site."],
        ["Which Plymouth Christmas Eve service is for young children?", "The 3:00 PM Children's Service. The 6:00 PM service and the 10:00 PM Candlelight Communion are the evening services."]],
    ready=["Plan for the walk through Brooklyn Heights, since the church sits a few blocks from the nearest subway stops"],
    bingo=["A glowing candle", "Someone in red", "A carol you know", "A bell rings", "Rally says hi!", "Beecher Garden", "A wreath or garland", "A little one yawns", "Someone says Merry Christmas"],
)

D['saint-peters-church-new-york-ny'] = dict(
    story={'title': "A Lutheran church with a jazz tradition", 'paras': [
        "Saint Peter's Church sits at Lexington Avenue and 54th Street and describes itself as a place of hospitality and welcome, an affirmation of God's work in midtown Manhattan. It is a Lutheran congregation, and the building holds the Nevelson Chapel, a work by the artist Louise Nevelson.",
        "Its Sunday Jazz Vespers at 5 PM has been a Saint Peter's tradition since 1965. On an ordinary Sunday the church also holds an English Mass at 11 AM and a Spanish-language Mass at 1 PM."],
        'source': S("Saint Peter's Church: The Space", "https://www.saintpeters.org/the-space")},
    know=[
        {'h': "Vespers or ChristMass", 'p': "The 5 PM Christmas Eve Vespers is the early service, and the 10:30 PM Solemn ChristMass, is the late one.", 'src': S("Saint Peter's Church: Christmas 2026", "https://www.saintpeters.org/parish-life/christmas-2026")},
        {'h': "Spanish-language worship", 'p': "Saint Peter's holds a Spanish-language Mass at 1 PM on Sundays. Ask the church about Spanish at the Christmas Eve services.", 'src': S("Saint Peter's Church", "https://www.saintpeters.org/")}],
    transit="The E and M stop at Lexington Avenue and 53rd Street, and the 6 stops at 51st Street.",
    faq_extra=[
        ["Is Saint Peter's Church Lutheran or Catholic?", "Saint Peter's is a Lutheran church, even though its Christmas Eve service is called a ChristMass."]],
    ready=["Vespers at 5 PM is the earlier, gentler service. The ChristMass at 10:30 PM is the late one"],
    bingo=["A glowing candle", "Someone in red", "A carol you know", "A bell rings", "Rally says hi!", "A jazz note", "A wreath or garland", "A little one yawns", "Someone says Merry Christmas"],
)

D['saint-thomas-church-fifth-avenue-new-york-ny'] = dict(
    story={'title': "A Gothic church and a choir of boys", 'paras': [
        "Saint Thomas Church celebrated its bicentennial in October 2023. The parish describes the building as one of the finest Gothic churches in North America and an oasis of prayer in Midtown, open every day of the year.",
        "It is home to the Saint Thomas Choir School, a boarding school for boys in grades three to eight where the choristers make up the whole student body. The church says it is one of only three boarding schools where the choristers make up the whole student body, and Westminster Abbey is another. Inside is a memorial to British and Commonwealth victims of September 11, with words from Queen Elizabeth II."],
        'source': S("Saint Thomas Church: Who's Who", "https://www.saintthomaschurch.org/parish-life/connect/whos-who/")},
    know=[
        {'h': "Open every day", 'p': "The church says it is open every day of the year, so you can step in and see the building even outside a service.", 'src': S("Saint Thomas Church: Who's Who", "https://www.saintthomaschurch.org/parish-life/connect/whos-who/")},
        {'h': "Four services, four kinds of music", 'p': "The day runs from a Festival of Nine Lessons and Carols at 4 PM, through the 6 PM Vigil Mass and a 10 PM organ recital, to the 10:30 PM Solemn Eucharist.", 'src': S("Saint Thomas Church: Advent and Christmas", "https://www.saintthomaschurch.org/advent-and-christmas-at-saint-thomas-church/")}],
    transit="The E and M stop at Fifth Avenue and 53rd Street, right at the church.",
    faq_extra=[
        ["Is Saint Thomas Church open during the day on Christmas Eve?", "The church says it is open every day of the year. Check its Christmas page for the hours around the services."],
        ["What is the Saint Thomas Choir School?", "A boarding school for boys in grades three to eight whose students are the church's treble choristers. The church says it is one of only three left in the world where the choristers make up the whole student body."]],
    ready=["Pick the service by its music: carols at 4, the Vigil Mass at 6, an organ recital at 10, then the Solemn Eucharist at 10:30"],
    bingo=["A glowing candle", "Someone in red", "A carol you know", "A bell rings", "Rally says hi!", "A boy chorister", "A wreath or garland", "A little one yawns", "Someone says Merry Christmas"],
)

D['st-bartholomews-church-new-york-ny'] = dict(
    story={'title': "A Byzantine church on Park Avenue", 'paras': [
        "St. Bartholomew's was founded in January 1835. The interior was decorated in the Byzantine style, with large mosaics in the narthex and over the high altar. The church describes itself today as an inclusive Episcopal community in the heart of Midtown.",
        "Its Christmas Eve schedule runs the whole day, from a quiet noon Eucharist, through a children's pageant at 4 PM, to the Festival Eucharists at 7 PM and 11 PM."],
        'source': S("St. Bart's: History and Architecture", "https://stbarts.org/connect/history-and-architecture/")},
    know=[
        {'h': "Accessible entrance", 'p': "The church's accessible entrance is currently at 109 East 50th Street. Accessible restrooms are off the lobby inside the Park Avenue entrance.", 'src': S("St. Bart's: Directions and Parking", "https://stbarts.org/connect/directions-and-parking/")},
        {'h': "A quiet start", 'p': "The 12:05 PM Quiet Christmas Eucharist is the earliest service of the day, a calm option before the evening ones.", 'src': S("St. Bart's: Advent and Christmastide", "https://stbarts.org/worship/advent-and-christmastide/")}],
    transit="The 6 train stops at 51st Street and Lexington Avenue, and the E and M stop at Lexington Avenue and 53rd Street. Both are a short walk to Park Avenue.",
    faq_extra=[
        ["Where is the accessible entrance at St. Bartholomew's?", "The church says its accessible entrance is currently at 109 East 50th Street, with accessible restrooms off the lobby inside the Park Avenue entrance."],
        ["Does St. Bart's have a children's Christmas Eve service?", "Yes. The 4:00 PM service is the Christmas Pageant and Eucharist."]],
    ready=["If you need step-free entry, the accessible entrance is at 109 East 50th Street"],
    bingo=["A glowing candle", "Someone in red", "A carol you know", "A bell rings", "Rally says hi!", "Byzantine mosaics", "A wreath or garland", "A little one yawns", "Someone says Merry Christmas"],
)

D['the-brick-presbyterian-church-new-york-ny'] = dict(
    story={'title': "Why it is called the Brick Church", 'paras': [
        "Brick Presbyterian has served New York since 1767. It is named for its building material: the congregation raised a brick church near City Hall Park that year, at a time when a brick church was a surprise. A second brick church stood at Fifth Avenue and 37th Street, on a site Lord & Taylor later occupied.",
        "The present church, at Park Avenue and 91st Street, was finished in 1940."],
        'source': S("Brick Presbyterian Church: How the Brick Church Got Its Name", "https://www.brickchurch.org/post/how-the-brick-church-got-its-name")},
    know=[
        {'h': "A children's pageant, then candlelight", 'p': "The 4 PM service is the Children's Christmas Pageant. The 10 PM Candlelight Communion Service is the late one.", 'src': S("Brick Church: Christmas Eve Day Services", "https://www.brickchurch.org/events-1/christmas-eve-day-services-4")},
        {'h': "Children lead the story", 'p': "Brick says its Christmas pageant is led by children as the Christmas storytellers.", 'src': S("Brick Presbyterian Church", "https://www.brickchurch.org/")}],
    transit="The 6 train stops at 86th Street and 96th Street, each a walk of several blocks to Park Avenue and 91st Street.",
    also=[{'when': "Sun, Dec 6 · 6:30 PM", 'what': "Park Avenue Tree Lighting", 'where': "The Sanctuary Steps, 1140 Park Avenue", 'note': "", 'url': "https://www.brickchurch.org/events-1/park-avenue-tree-lighting-4"}],
    faq_extra=[
        ["Why is it called the Brick Church?", "Because of its building material. The congregation's first church, built in 1767, was brick, and each of its three buildings since has been too, according to the church."],
        ["Is there a children's service at Brick Church on Christmas Eve?", "Yes. The 4:00 PM service is the Children's Christmas Pageant."]],
    ready=["The 4 PM Children's Christmas Pageant is the family service. The 10 PM Candlelight Communion is the late one"],
    bingo=["A glowing candle", "Someone in red", "A carol you know", "A bell rings", "Rally says hi!", "A red brick wall", "A wreath or garland", "A little one yawns", "A child tells the story"],
)

D['the-church-of-the-holy-trinity-new-york-ny'] = dict(
    story={'title': "French Gothic on East 88th Street", 'paras': [
        "Holy Trinity grew from Serena Rhinelander's wish to build a memorial to her father and grandfather. The architect J. Stewart Barney designed the complex in a 13th-century French Gothic style, finishing the mission house in 1897 and the church in 1899.",
        "A cloister joins the buildings around a garden. The complex is faced in golden brick and terra-cotta."],
        'source': S("Church of the Holy Trinity: Architecture", "https://www.holytrinity-nyc.org/architecture")},
    know=[
        {'h': "Three services", 'p': "The 5 PM Family Service, the 7 PM Lessons and Carols and the 11 PM Midnight Mass cover a family hour, a service of readings and music, and the late Mass.", 'src': S("Holy Trinity: Christmas Schedule 2026", "https://www.holytrinity-nyc.org/christmas-schedule-2026")},
        {'h': "The prelude comes first", 'p': "Holy Trinity says its 10:30 PM prelude comes before the 11 PM Midnight Mass, so the music starts half an hour before the service.", 'src': S("Holy Trinity: Christmas Schedule 2026", "https://www.holytrinity-nyc.org/christmas-schedule-2026")}],
    transit="The 4, 5 and 6 stop at 86th Street and Lexington Avenue, and the Q stops at 86th Street and Second Avenue.",
    faq_extra=[
        ["Is the Church of the Holy Trinity on the Upper East Side?", "Yes, at 316 East 88th Street in the Yorkville neighborhood. It is an Episcopal church."],
        ["Is there a prelude before Midnight Mass at Holy Trinity?", "Yes. The church lists a 10:30 PM prelude before the 11:00 PM Midnight Mass."]],
    ready=["For Midnight Mass, the prelude starts at 10:30 PM, half an hour before the 11 PM service"],
    bingo=["A glowing candle", "Someone in red", "A carol you know", "A bell rings", "Rally says hi!", "The cloister garden", "A wreath or garland", "A little one yawns", "Someone says Merry Christmas"],
)

D['the-first-baptist-church-in-the-city-of-new-york-ny'] = dict(
    story={'title': "A Bible-teaching church on Broadway at 79th", 'paras': [
        "First Baptist meets on the northwest corner of 79th Street and Broadway, on the Upper West Side. The church says it is committed first to teaching and preaching the Bible, and that everything it does is built around careful study of Scripture.",
        "On a normal Sunday, worship begins at 11 AM with traditional hymns and contemporary choruses, then Scripture, prayer and a sermon that explains a passage and applies it. The service usually ends around 12:30 PM, so the Christmas Eve service is a different shape from a Sunday."],
        'source': S("First Baptist Church: What to Expect", "https://www.firstnyc.org/what-to-expect")},
    know=[
        {'h': "What a Sunday looks like", 'p': "Sunday school meets at 9:45 AM and worship at 11 AM, with a nursery for ages 0 to 2 and children's church for ages 3 to 6 during the service. Ask the church whether care is offered at the Christmas Eve service.", 'src': S("First Baptist Church: What to Expect", "https://www.firstnyc.org/what-to-expect")},
        {'h': "One evening service", 'p': "First Baptist holds a single Christmas Eve service, at 6 PM, with a listed end time of 8 PM.", 'src': S("First Baptist: Christmas Eve Service, 6 PM", "https://www.firstnyc.org/events/event/203/christmas-eve-service-6-pm/2026-12-24")}],
    transit="The 1 train stops at 79th Street and Broadway, at the church's own corner.",
    faq_extra=[
        ["Does First Baptist have programs for children?", "On Sundays it runs a nursery for ages 0 to 2 and children's church for ages 3 to 6 during worship. Its pages do not say whether these run at the Christmas Eve service, so ask the church."]],
    ready=["Expect a service that follows the church's Sunday pattern of hymns, Scripture, prayer and a sermon"],
    bingo=["A glowing candle", "Someone in red", "A hymn you know", "A bell rings", "Rally says hi!", "A twinkling light", "A wreath or garland", "A little one yawns", "Someone says Merry Christmas"],
)

D['the-riverside-church-new-york-ny'] = dict(
    story={'title': "A carillon of 74 bells above Morningside Heights", 'paras': [
        "Work on The Riverside Church began in 1927, and the first service took place on October 5, 1930. John D. Rockefeller Jr. gave the Laura Spelman Rockefeller Memorial Carillon in memory of his mother. It has 74 bells, and when it was enlarged for the new church it became the first carillon to pass five musical octaves.",
        "The church is open to visitors Wednesday through Sunday from 9 AM to 5 PM, except on major holidays. Its Sunday carillon recitals can be heard online, and the 4 PM Christmas Eve service for children and families is held in the nave and online."],
        'source': S("The Riverside Church: History & Archives", "https://www.trcnyc.org/history/")},
    know=[
        {'h': "Step-free entrance", 'p': "The accessible entrance is at 91 Claremont Avenue.", 'src': S("The Riverside Church: Visit", "https://www.trcnyc.org/visit/")},
        {'h': "Driving", 'p': "The Claremont Avenue Garage, run by iPark, is reached from 120th Street between Riverside Drive and Claremont Avenue. It charges a fee, with reduced rates for most worship services.", 'src': S("The Riverside Church: Visit", "https://www.trcnyc.org/visit/")},
        {'h': "In the nave and online", 'p': "The 4 PM children and families service lists its venue as the nave and online, so you can join in person or from home.", 'src': S("Riverside Church: Christmas Eve for Children and Families", "https://www.trcnyc.org/event/christmasevechildrenandfamilies/")}],
    families={'title': "For families with children", 'paras': [
        "Riverside's only listed Christmas Eve service is the one for children and families, at 4:00 PM until about 5:30 PM, held in the nave and online. The church's event page says more details are coming, so check it again closer to Christmas."],
        'links': [{'label': "Riverside: Service for Children and Families", 'url': "https://www.trcnyc.org/event/christmasevechildrenandfamilies/"}]},
    transit="Take the 1 train to 116th Street, walk north on Broadway to 120th Street, turn left for one block to Claremont Avenue and turn right. The M104, M4 and M5 buses also serve the area.",
    faq_extra=[
        ["Where is the accessible entrance at The Riverside Church?", "At 91 Claremont Avenue, according to the church."],
        ["Where can I park for Christmas Eve at Riverside?", "The Claremont Avenue Garage, operated by iPark, is reached from 120th Street between Riverside Drive and Claremont Avenue. There is a fee, with reduced rates for most worship services,."]],
    ready=["Use the Claremont Avenue entrance at 91 Claremont Avenue if you need step-free access"],
    bingo=["A glowing candle", "Someone in red", "A carol you know", "The carillon bells", "Rally says hi!", "A twinkling light", "A wreath or garland", "A little one yawns", "Someone says Merry Christmas"],
)

for cid, add in D.items():
    f = os.path.join(P, cid + '.json')
    p = json.load(open(f))
    p.update(add)
    json.dump(p, open(f, 'w'), indent=2, ensure_ascii=False)
    print('enriched', cid)

# Extra sourced "know" items (Dec 4): one more church-specific fact each, from the church's own pages.
EXTRA = {
 'plymouth-church-brooklyn-ny': {'h': "The Lincoln pew", 'p': "Plymouth's history page points to pew 89 as the pew where Abraham Lincoln sat.", 'src': S("Plymouth Church: Our History", "https://www.plymouthchurch.org/history")},
 'saint-peters-church-new-york-ny': {'h': "The architect", 'p': "The church building was designed by Hugh Stubbins, and the Nevelson Chapel sits inside it.", 'src': S("Saint Peter's Church: The Space", "https://www.saintpeters.org/the-space")},
 'the-first-baptist-church-in-the-city-of-new-york-ny': {'h': "If you want to come back", 'p': "Sunday worship is at 11 AM, and there is a midweek Bible study on Wednesday at 7 PM.", 'src': S("First Baptist Church: What to Expect", "https://www.firstnyc.org/what-to-expect")},
 'the-church-of-the-holy-trinity-new-york-ny': {'h': "The block", 'p': "The complex runs about 150 feet along East 88th Street, with a cloister and garden joining the buildings.", 'src': S("Church of the Holy Trinity: Architecture", "https://www.holytrinity-nyc.org/architecture")},
}
for cid, item in EXTRA.items():
    f = os.path.join(P, cid + '.json')
    p = json.load(open(f))
    p['know'] = [k for k in p.get('know', []) if k.get('h') != item['h']] + [item]
    json.dump(p, open(f, 'w'), indent=2, ensure_ascii=False)
