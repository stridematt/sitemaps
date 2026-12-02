# Builds payload_plan.json: new NYC cards, Event nodes, and three new sections
# (perfect days, Christmas break Dec 26-30, sensory-friendly list), in Matt and Kelsey's voice.
# Every fact comes from the page's own cards, Rally's existing event pages, or the host pages checked 2026-12-02.
import json, html

PAGE = "https://www.rallytakesthetrain.com/new-york-events/new-york-city/best-christmas-activities"
CHECKED = ("2026-12-02", "December 2, 2026")
IMG = "https://res.cloudinary.com/hxoymedx/image/upload/c_fill,ar_1:1,g_auto,w_1000/f_auto,q_auto/v1791955374/Rally_Takes_The_Christmas_Train.png"

def gmap(addr):
    from urllib.parse import quote
    return "https://www.google.com/maps/search/?api=1&query=" + quote(addr)

def nights(spec, t1, t2):
    out = []
    for ym, days in spec:
        for d in days:
            out.append([f"{ym}-{d:02d}", t1, t2, ""])
    return out

zoo_nights = nights([("2026-11", [21, 22, 27, 28, 29]),
                     ("2026-12", [3, 4, 5, 6, 10, 11, 12, 13, 17, 18, 19, 20, 21, 22, 23, 26, 27, 28, 29, 30, 31]),
                     ("2027-01", [2, 3])], "16:30", "20:00")

CARDS = [
 dict(slug="holiday-train-show-at-the-new-york-botanical-garden", section="paid",
  name="Holiday Train Show at the New York Botanical Garden", town="Bronx",
  evp="holiday-train-show-bronx-ny", ty="trains lights", fl="weekend indoor little", tag="Holiday event",
  xt=("Nov", "14", "to Jan 10"),
  when="Saturday, November 14, 2026 to Sunday, January 10, 2027 (evening hours 5 to 8 pm on select dates)",
  where="Enid A. Haupt Conservatory, 2900 Southern Blvd, Bronx, NY 10458", place="New York Botanical Garden",
  postal="10458", locality="Bronx",
  cost="Timed tickets required; adult and child prices on NYBG's ticket page", ages="All ages",
  host=("New York Botanical Garden", "https://www.nybg.org"),
  cal=[["2026-11-14", "", "", "2027-01-10"]], free=False,
  paras=["If you have a train-loving kid, this is the one we’d cross the city for. Model trains run past close to 200 New York landmarks built from bark, pinecones, cinnamon sticks and other plant parts, inside the garden’s Enid A. Haupt Conservatory in the Bronx. Tickets are timed, so book before you go.",
         "Outside, the Evergreen Express in the Everett Children’s Adventure Garden runs daily from 10 am to 5 pm, with a story trail based on the picture book Snow Birds, a Tree Top Walk, a small evergreen craft to take home and big outdoor train toys to conduct. On select evenings the show stays open 5 to 8 pm, including every night from December 26 to 30, with last entry at 7:15 pm."],
  tip="For a calmer visit, the garden holds a sensory-friendly viewing on Saturday, January 9, 2027, with the videos and music turned off and a quiet space set aside."),
 dict(slug="holiday-lights-at-the-bronx-zoo", section="paid",
  name="Holiday Lights at the Bronx Zoo", town="Bronx",
  evp="holiday-lights-at-the-bronx-zoo-ny", ty="lights outing", fl="weekend little", tag="Holiday lights",
  xt=("Nov", "21", "to Jan 3"),
  when="Select nights, Saturday, November 21, 2026 to Sunday, January 3, 2027; lights on at 4:30 pm, last entry 8 pm",
  where="Bronx Zoo, 2300 Southern Blvd, Bronx, NY 10460", place="Bronx Zoo", postal="10460", locality="Bronx",
  cost="Timed tickets sold online only, not at the gate; Holiday Train ride $4", ages="All ages",
  host=("Bronx Zoo", "https://bronxzoo.com/"), cal=zoo_nights, free=False,
  paras=["This is our pick for a cold-night family outing that still feels like an adventure. Animal lanterns line six trails, with walk-through light tunnels and a tree that plays synchronized musical light shows. Kids can draw on glowing walls and stones, and there’s ice carving plus puppet and illuminated performers.",
         "Your ticket gets you in at 1 pm, so you can see the animals in daylight before the lights come on at 4:30 pm; last entry is 8 pm. Extras include a $4 Holiday Train around Fountain Circle, the Freeze Zone with a snow tube slide, and the Children’s Zoo Farmyard. December nights are the 3rd to 6th, 10th to 13th, 17th to 23rd and 26th to 31st, plus January 2 and 3."],
  tip="Tickets are timed and sold online only, never at the gate, and the event runs rain or shine. Hot chocolate, cider and s’mores are sold inside, so bring a little extra for treats."),
 dict(slug="dyker-heights-christmas-lights-tour", section="paid",
  name="Dyker Heights Christmas Lights Tour", town="Brooklyn",
  evp="dyker-heights-christmas-lights-tour-brooklyn-ny", ty="lights outing", fl="weekend", tag="Christmas lights",
  xt=("Nov", "27", "to Jan 6"),
  when="Friday, November 27, 2026 to Wednesday, January 6, 2027 (tour dates on the operator’s booking calendar)",
  where="86th St and 12th Ave, Brooklyn, NY 11228", place="Dyker Heights", postal="11228", locality="Brooklyn",
  cost="Walking tour $35 per person; bus tour from Midtown $75 per seat", ages="All ages; under 2 free on a lap",
  host=("Dyker Heights Christmas Lights", "https://www.dykerheightschristmaslights.com/book-now.php"),
  cal=[["2026-11-27", "", "", "2027-01-06"]], free=False, price="35",
  paras=["Dyker Heights is the Brooklyn neighborhood where whole blocks of homes go all out, and the lights usually go on Thanksgiving evening and come down January 6. The guided walking tour meets at 86th Street and 12th Avenue, takes about 90 minutes and costs $35 a person.",
         "If you’d rather not do the subway with kids and grandparents, the bus tour leaves Midtown near the New York Public Library, runs about four hours door to door with roughly 90 minutes on foot, and costs $75 a seat. Little ones up to age 2 ride free on a lap, and kids 3 to 12 get a gift."],
  tip="Tours go ahead in rain or snow and cancel only for severe weather, so dress everyone for 90 minutes of walking and standing outside."),
 dict(slug="lightscape-at-brooklyn-botanic-garden", section="paid",
  name="Lightscape at Brooklyn Botanic Garden", town="Brooklyn",
  evp="lightscape-brooklyn-ny", ty="lights outing", fl="weekend", tag="Holiday lights",
  xt=("Nov", "20", "to Jan 3"),
  when="Evenings, Friday, November 20, 2026 to Sunday, January 3, 2027 (nightly times on the garden’s ticket page)",
  where="Brooklyn Botanic Garden, 990 Washington Ave, Brooklyn, NY 11225", place="Brooklyn Botanic Garden",
  postal="11225", locality="Brooklyn",
  cost="Ticketed; prices set by Brooklyn Botanic Garden", ages="All ages",
  host=("Brooklyn Botanic Garden", "https://www.bbg.org"), cal=[["2026-11-20", "", "", "2027-01-03"]], free=False,
  paras=["Lightscape is the light trail we’d pick for a date night that still works with the kids along. About one million lights wind through Brooklyn Botanic Garden after dark, with the Cathedral Tunnel, installations by local artists and a new section added this year.",
         "It runs in the evenings from Friday, November 20, 2026 to Sunday, January 3, 2027, with timed tickets sold by the garden. Holiday music plays along the route and food treats are sold on the trail."],
  tip="With little walkers, pick an early entry time and dress them warmly, since the whole trail is outdoors at night."),
 dict(slug="union-square-holiday-market", section="free",
  name="Union Square Holiday Market", town="New York", evp=None, ty="market food", fl="free weekend", tag="Christmas event",
  xt=("Nov", "12", "to Dec 24"),
  when="Thursday, November 12 to Thursday, December 24, 2026; Sunday to Wednesday 11 am to 8 pm, Thursday and Friday 11 am to 9 pm, Saturday 10 am to 9 pm",
  where="Union Square Park, Broadway and E 14th St, New York, NY 10003", place="Union Square Park", postal="10003", locality="New York",
  cost="Free to walk; vendors sell gifts and food", ages="All ages",
  host=("Urbanspace", "https://urbanspacemarkets.com/pages/union-square"), cal=[["2026-11-12", "", "", "2026-12-24"]], free=True,
  paras=["Union Square is the market we’d send you to for gifts made by real people, and walking it costs nothing. Urbanspace sets up the open-air market in Union Square Park from November 12 to Christmas Eve, with about 200 vendors of local crafts and food.",
         "It’s open 11 am to 8 pm Sunday to Wednesday, 11 am to 9 pm Thursday and Friday, and 10 am to 9 pm Saturday. The 4, 5, 6, L, N, Q, R and W trains all stop at 14 St-Union Sq, right at the edge of the market."],
  tip="The last day is December 24, so finish your Union Square shopping before Christmas. Weekday afternoons are easier with a stroller than Saturday evenings."),
 dict(slug="columbus-circle-holiday-market", section="free",
  name="Columbus Circle Holiday Market", town="New York", evp=None, ty="market food", fl="free weekend", tag="Christmas event",
  xt=("Dec", "1", "to Dec 31"),
  when="Tuesday, December 1 to Thursday, December 31, 2026; Monday to Thursday 11 am to 7 pm, Friday to Sunday 10 am to 8 pm",
  where="Columbus Circle at Central Park West and W 59th St, New York, NY 10019", place="Columbus Circle", postal="10019", locality="New York",
  cost="Free to walk; vendors sell gifts and food", ages="All ages",
  host=("Urbanspace", "https://urbanspacemarkets.com/pages/columbus-circle"), cal=[["2026-12-01", "", "", "2026-12-31"]], free=True,
  paras=["This is the smaller market at the southwest corner of Central Park, and we like pairing it with a walk in the park. Urbanspace runs it from December 1 to 31, 2026, with gifts and food stalls right at the park entrance.",
         "It’s open 11 am to 7 pm Monday to Thursday and 10 am to 8 pm Friday to Sunday. The A, B, C, D and 1 trains stop at 59 St-Columbus Circle."],
  tip="It runs through December 31, which makes it one of the few markets still open in Christmas week. Check Urbanspace’s hours page before going on Christmas Day itself."),
 dict(slug="saks-fifth-avenue-holiday-light-show-and-windows", section="free",
  name="Saks Fifth Avenue Holiday Light Show and Windows", town="New York", evp=None, ty="lights", fl="free weekend", tag="Christmas lights",
  xt=("Nov", "23", "to Jan 3"),
  when="Nightly from Monday, November 23, 2026 to Sunday, January 3, 2027, every 10 minutes from sundown",
  where="Saks Fifth Avenue, 611 Fifth Ave, New York, NY 10022", place="Saks Fifth Avenue", postal="10022", locality="New York",
  cost="Free to watch from the sidewalk", ages="All ages",
  host=("Saks Fifth Avenue", "https://www.saksfifthavenue.com"), cal=[["2026-11-23", "", "", "2027-01-03"]], free=True,
  paras=["On a December night in Midtown, our favorite free five minutes is standing across from Saks. The store’s facade at 611 Fifth Avenue lights up in time with music, and its six central windows tell an animated story of a holiday journey through New York City. The show and windows were unveiled on Monday, November 23, 2026.",
         "Since the unveiling, the show has played every 10 minutes from sundown, and it runs through January 3, 2027. Saks hasn’t posted a nightly finish time; last season the shows ran until 11 pm. It faces Rockefeller Center across Fifth Avenue, so it pairs perfectly with the tree."],
  tip="Watch from the Rockefeller Center side of Fifth Avenue to see the whole facade at once, and hold small hands, because the sidewalks fill up after dark."),
]

def ev_url(c):
    return f"https://www.rallytakesthetrain.com/christmas-events/{c['evp']}" if c["evp"] else c["host"][1]

def ld_event(c):
    first = c["cal"][0]
    start = first[0] + (f"T{first[1]}:00-05:00" if first[1] else "")
    end = (c["cal"][-1][3] or c["cal"][-1][0])
    n = {"@type": "Event", "@id": f"{PAGE}#event-new-york-{c['slug']}",
         "name": f"{c['name']} in {c['locality']}, NY", "alternateName": c["name"],
         "description": f"{c['tag']}. " + " ".join(c["paras"]) + " Parent tip: " + c["tip"],
         "startDate": start, "endDate": end,
         "eventStatus": "https://schema.org/EventScheduled",
         "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
         "location": {"@type": "Place", "name": c["place"],
                      "address": {"@type": "PostalAddress", "streetAddress": ", ".join(c["where"].split(", ")[:-2]),
                                  "addressLocality": c["locality"], "addressRegion": "NY", "addressCountry": "US", "postalCode": c["postal"]}},
         "organizer": {"@type": "Organization", "name": c["host"][0], "url": c["host"][1]},
         "image": [IMG], "url": ev_url(c), "inLanguage": "en-US",
         "audience": {"@type": "PeopleAudience", "audienceType": "Families with children"},
         "performer": {"@type": "PerformingGroup", "name": c["host"][0]},
         "offers": {"@type": "Offer", "url": c["host"][1], "priceCurrency": "USD", "availability": "https://schema.org/InStock"},
         "isAccessibleForFree": c["free"], "sameAs": c["host"][1]}
    if c["free"]:
        n["offers"]["price"] = 0
    elif c.get("price"):
        n["offers"]["price"] = float(c["price"])
    if c["evp"]:
        n["mainEntityOfPage"] = ev_url(c)
    if c["slug"].startswith("holiday-lights-at-the-bronx") or c["slug"].startswith("holiday-train-show"):
        pass
    return n

E = html.escape
def card_link(name, label=None):
    return f'<a href="#" data-card="{E(name)}">{E(label or name)}</a>'

# ---------- Section 1: perfect days ----------
def stop(time, title_html, body):
    return f'<li><span class="rtt-pl__t">{time}</span><div><b>{title_html}</b><p>{body}</p></div></li>'

KIDS = [
 stop("10 am", card_link("New York Transit Museum Holiday Train Show at Grand Central", "Trains at Grand Central"),
      "The free train show opens at 10, and a weekday morning is the calmest time for little train fans. It sits in the Shuttle Passage of Grand Central Terminal."),
 stop("11 am", card_link("Bank of America Winter Village at Bryant Park", "Skate and lunch at Bryant Park"),
      "Walk west on 42nd Street to the rink. Skating is free with your own skates (reserve a free entry time), sessions run about 70 minutes, and the Holiday Shops around the rink are where we’d grab lunch."),
 stop("1:30 pm", card_link("Herald Holiday Fair with Christmas Carousel at Greeley Square", "The double-decker carousel"),
      "Head down Sixth Avenue to Greeley Square at 33rd Street. The carousel is $10 a rider (42 inches tall to ride alone), and the Snow Slide is $7 for kids 5 and up."),
 stop("4:30 pm", card_link("Saks Fifth Avenue Holiday Light Show and Windows", "The tree, then the Saks lights"),
      "Ride up to Rockefeller Center as it gets dark, see the tree, then cross Fifth Avenue for the Saks light show and windows. It’s free, and it’s the moment we’d save for last."),
]
KIDS_SUN = ('On a Sunday until December 27, swap the walking for the free-with-fare ' + card_link("Holiday Nostalgia Rides", "vintage 1930s subway train") +
            ': it stops at 42 St-Bryant Park, 34 St-Herald Sq and 47-50 Sts-Rockefeller Center, the exact stops on this plan.')

FAM = [
 stop("Morning", card_link("Christmas Tree and Neapolitan Baroque Creche", "The Met’s tree and creche"),
      "Grandparents love this one. The tree and the Neapolitan Baroque creche are in Gallery 305 on the first floor of The Met Fifth Avenue, kids 12 and under get in free, and the 81st Street Studio has hands-on activities for the cousins."),
 stop("Afternoon", card_link("Christmas Spectacular Starring the Radio City Rockettes", "A Rockettes matinee"),
      "Ninety minutes with no intermission works for every age at the table, from toddlers to great-grandma. Children under 2 can sit on a lap, and accessible and companion seating can be arranged through Radio City’s Accessibility Services at 888-609-7599."),
 stop("After", card_link("The Rink at Rockefeller Center Ice Skating", "The tree and the rink"),
      "The tree is a short walk from Radio City. If the cousins want to skate, General Skate is 60 minutes from $22, and the rinkside chalets hold up to six people, so the grandparents can watch warm."),
 stop("Dusk", card_link("Saks Fifth Avenue Holiday Light Show and Windows", "Saks lights across Fifth"),
      "End the day across the street with the Saks light show and windows. No tickets, no lines to wait in, and everyone gets the same view."),
]
FAM_ALT = ('With teens or ballet lovers in the group, trade the Rockettes for ' + card_link("George Balanchine's The Nutcracker") +
           ' at Lincoln Center, about two hours, recommended for ages 5 and up, and every person needs a ticket, including lap babies.')

DATE = [
 stop("4 pm", card_link("The Rink at Rockefeller Center Ice Skating", "Skate under the tree"),
      "Book a timed General Skate (60 minutes, from $22). Rockefeller Center says holiday weekends and the days around Christmas Eve sell out first, so book early for those."),
 stop("5:15 pm", card_link("Saks Fifth Avenue Holiday Light Show and Windows", "The Saks light show"),
      "Cross Fifth Avenue and watch it together. Then walk the windows."),
 stop("5:45 pm", card_link("Bank of America Winter Village at Bryant Park", "Holiday Shops at Bryant Park"),
      "Walk down to 42nd Street and stroll the little shops around the rink with something warm to drink. On weeknights they close at 8."),
 stop("Evening show", card_link("A Christmas Carol", "A Christmas Carol"),
      "Pick an evening performance downtown at the Perelman Performing Arts Center and leave time for the ride there. The staging surrounds the audience, they hand out gingerbread cookies and clementines, and it runs about two hours with a short intermission."),
]
DATE_FREE = ('Our free version: skate at Bryant Park with your own skates, walk the Holiday Shops, catch the Saks show, then take in the two million lights at ' +
             card_link("Shine Bright at Hudson Yards and Vessel Holiday Lighting Ceremony", "Hudson Yards") + ' and the Vessel show from the Public Square. Total cost: nothing.')

def plan(kind, label, title, lede, stops, extra, opened=False):
    return (f'<details class="rtt-pl__d" data-plan="{kind}"{" open" if opened else ""}><summary>'
            f'<span class="rtt-pl__who">{label}</span><span class="rtt-pl__ti">{title}</span>'
            f'<span class="rtt-pl__go" aria-hidden="true"></span></summary>'
            f'<div class="rtt-pl__b"><p class="rtt-pl__lede">{lede}</p><ol class="rtt-pl__l">{"".join(stops)}</ol>'
            f'<p class="rtt-pl__x">{extra}</p></div></details>')

SEC_DAYS = (
 '<section class="h rtt-plan" id="rtt-days" aria-labelledby="rtt-days-h">'
 '<p class="rtt-plan__k">Our perfect day</p>'
 '<h2 id="rtt-days-h">Our perfect Christmas day in New York City, three ways</h2>'
 '<p class="rtt-plan__lede">Most lists give you 50 things and leave you to figure out the day. These are the three days we’d actually plan: one with our kids, one with the grandparents and cousins, and one just the two of us. Each stop is on this page, in walking order, with the times that make it work.</p>'
 + plan("kids", "With the kids", "Trains, skating, a carousel and the tree",
        "A Midtown day built around short walks, free stops and one big moment at the end. Best on a weekday, when the train show and the rink are calmer.", KIDS, KIDS_SUN, True)
 + plan("family", "With the whole family", "The Met, the Rockettes and the tree",
        "For the day the grandparents and cousins are in town: one sit-down show everyone can enjoy, and nothing that needs a long walk.", FAM, FAM_ALT)
 + plan("date", "Just the two of us", "Skating, lights and a Christmas Carol",
        "Book the sitter. This is our favorite Christmas date in the city, and there’s a free version below it.", DATE, DATE_FREE)
 + '</section>')

# ---------- Section 2: Christmas break ----------
def li(name, label, text):
    return f'<li>{card_link(name, label)} <span>{text}</span></li>'

BREAK_DAYS = [
 ("Saturday, December 26", [
   li("Christmas at the Children's Museum of Manhattan", "Children’s Museum of Manhattan", "Carols with the New York Holiday Singers, 10:30 am to noon, plus the Winter Metropolis build-a-city installation."),
   li("The Magic Flute Holiday Presentation at the Metropolitan Opera", "The Magic Flute at the Met", "The matinee is a relaxed performance, under 90 minutes, in English."),
 ]),
 ("Sunday, December 27", [
   li("Holiday Nostalgia Rides", "Holiday Nostalgia Rides", "Last ride of the season on the 1930s subway cars, 10 am to 5 pm, free with your fare."),
   li("Santa Brunch at American Girl New York", "Santa Send Off Brunch at American Girl", "8:45 to 10 am, $55 a guest, ages 3 and up, reservation required."),
 ]),
 ("Monday, December 28", [
   li("Dawny Dew Holiday Singing Party", "Dawny Dew Holiday Singing Party", "11 to 11:30 am at Eastchester Public Library, free with registration, for ages 6 months to 6 years."),
 ]),
 ("Every evening, December 26 to 30", [
   li("Holiday Train Show at the New York Botanical Garden", "Holiday Train Show at NYBG", "Open late, 5 to 8 pm, with last entry at 7:15 pm."),
   li("Holiday Lights at the Bronx Zoo", "Bronx Zoo Holiday Lights", "On every night that week, 4:30 to 8 pm, with timed tickets online only."),
 ]),
]
BREAK_WEEK = [
 ("Shows still running", [
   li("Christmas Spectacular Starring the Radio City Rockettes", "Radio City Rockettes", "through January 4"),
   li("George Balanchine's The Nutcracker", "The Nutcracker", "through January 2"),
   li("A Christmas Carol", "A Christmas Carol", "through January 3"),
   li("Tilt: An '80s Circus Thrill Ride at the New Victory Theater", "Tilt at the New Victory", "through January 3, ages 5 and up"),
 ]),
 ("Skating and Santa", [
   li("Bank of America Winter Village at Bryant Park", "Bryant Park rink", "free with your own skates, through January 3"),
   li("The Rink at Rockefeller Center Ice Skating", "Rockefeller Center rink", "from $22 for 60 minutes, through January 3"),
   li("Santa Photo Experience at Top of the Rock, Rockefeller Center", "Santa at Top of the Rock", "Santa is still taking photos through January 3, for kids who missed him"),
 ]),
 ("Free or nearly free", [
   li("New York Transit Museum Holiday Train Show at Grand Central", "Grand Central train show", "free, closed on major holidays"),
   li("The Origami Holiday Tree", "Origami Holiday Tree", "with museum admission, through January 15"),
   li("Christmas Tree and Neapolitan Baroque Creche", "The Met’s tree and creche", "kids 12 and under free, through January 6"),
   li("Shine Bright at Hudson Yards and Vessel Holiday Lighting Ceremony", "Hudson Yards lights", "free, through January 7"),
   li("Saks Fifth Avenue Holiday Light Show and Windows", "Saks light show", "free from the sidewalk"),
   li("Herald Holiday Fair with Christmas Carousel at Greeley Square", "Herald Square carousel", "$10 a ride, through January 2"),
   li("Columbus Circle Holiday Market", "Columbus Circle market", "through December 31"),
 ]),
 ("Lights worth the trip", [
   li("Dyker Heights Christmas Lights Tour", "Dyker Heights", "lights stay up until January 6"),
   li("Lightscape at Brooklyn Botanic Garden", "Lightscape", "evenings through January 3"),
 ]),
]

def groups(gs, cls):
    return "".join(f'<div class="{cls}"><h3>{h}</h3><ul>{"".join(items)}</ul></div>' for h, items in gs)

SEC_BREAK = (
 '<section class="h rtt-plan rtt-plan--break" id="rtt-break" aria-labelledby="rtt-break-h">'
 '<p class="rtt-plan__k">Christmas break</p>'
 '<h2 id="rtt-break-h">Things to do in New York City with kids December 26 to 30, 2026</h2>'
 '<p class="rtt-plan__lede">The week after Christmas is when our kids are home, the grandparents are often still in town, and everyone needs to get out of the house. Here’s what on this page is still going from Saturday, December 26 to Wednesday, December 30, starting with the things that only happen on certain days.</p>'
 '<div class="rtt-plan__cols">' + groups(BREAK_DAYS, "rtt-plan__g rtt-plan__g--day") + '</div>'
 '<h3 class="rtt-plan__sub">Open all week</h3>'
 '<div class="rtt-plan__cols">' + groups(BREAK_WEEK, "rtt-plan__g") + '</div>'
 '<p class="rtt-plan__note"><b>Kelsey’s tip:</b> the Union Square market and the Grand Central Holiday Fair both close on Christmas Eve, so if they’re on your list, go before the 25th. And save January 6 for the ' + card_link("49th Annual Three Kings Day Parade and Community Celebration", "Three Kings Day Parade") + ' in East Harlem.</p>'
 '</section>')

# ---------- Section 3: sensory-friendly ----------
CALM = [
 ("Sensory-friendly performances", [
   li("Tilt: An '80s Circus Thrill Ride at the New Victory Theater", "Tilt at the New Victory", "Saturday, December 12, 5 pm. Sensory-friendly, with sign interpretation and audio description. Ages 5 and up; the theater notes a simulated choking moment in a juggling scene."),
   li("My First Nutcracker at Theatre Row by New York City Children's Theater", "My First Nutcracker", "Sunday, December 13 at 2:30 pm and Saturday, December 19 at 11 am. Made for ages 3 to 8."),
   li("The Magic Flute Holiday Presentation at the Metropolitan Opera", "The Magic Flute at the Met", "Saturday, December 26 matinee is a relaxed performance, and the show runs under 90 minutes."),
   li("George Balanchine's The Nutcracker", "George Balanchine’s The Nutcracker", "Sunday, January 3, 2027 at 1 pm, with adjusted lighting and sound levels."),
   li("Holiday Train Show at the New York Botanical Garden", "Holiday Train Show at NYBG", "Sensory-friendly viewing on Saturday, January 9, 2027: videos and music off, with a quiet space."),
 ]),
 ("Quieter times and places", [
   li("Herald Holiday Fair with Christmas Carousel at Greeley Square", "Herald Square Christmas Carousel", "Weekday mornings 10 to 11 am, music and extra lighting turned off (not December 24, 25, 31 or January 1)."),
   li("New York Transit Museum Holiday Train Show at Grand Central", "Grand Central train show", "Free, and calmest on a weekday morning right at the 10 am opening."),
   li("Hanukkah Family Day at The Jewish Museum", "Hanukkah Family Day at The Jewish Museum", "Sunday, December 6: the PJ Library Book Nook is a quiet space to read between activities."),
 ]),
 ("Good to know before you book", [
   li("Christmas Spectacular Starring the Radio City Rockettes", "Radio City Rockettes", "Accessible and companion seating through Accessibility Services at 888-609-7599. Ninety minutes, no intermission, so plan a restroom stop first."),
   li("A Christmas Carol", "A Christmas Carol", "The production uses haze, smoke, light effects and loud noises, and the cookies they hand out contain wheat, milk and eggs."),
 ]),
]
SEC_CALM = (
 '<section class="h rtt-plan rtt-plan--calm" id="rtt-calm" aria-labelledby="rtt-calm-h">'
 '<p class="rtt-plan__k">Sensory-friendly</p>'
 '<h2 id="rtt-calm-h">Sensory-friendly and accessible Christmas events in New York City</h2>'
 '<p class="rtt-plan__lede">Some families we love need Christmas a little quieter: softer sound, fewer flashing lights, a place to step away. These are the performances and times where the host has planned for that, pulled together so you don’t have to dig through every event page.</p>'
 '<div class="rtt-plan__cols">' + groups(CALM, "rtt-plan__g") + '</div>'
 '</section>')

CSS = """
.rtt-soon>section.h.rtt-plan,section.h.rtt-plan{content-visibility:visible;contain-intrinsic-size:none;margin:44px 0;padding:28px 24px 22px;border-radius:22px;background:linear-gradient(180deg,#fff8ee 0%,#fffdf8 60%);border:1px solid #efe3cf;box-shadow:0 24px 44px -34px rgba(43,38,34,.45)}
.rtt-plan--calm{background:linear-gradient(180deg,#f1f6f3 0%,#fbfdfc 60%)!important;border-color:#d8e6dd!important}
.rtt-plan .rtt-plan__k{margin:0 0 6px!important;font:800 11.5px/1.2 "Nunito",sans-serif!important;letter-spacing:.16em;text-transform:uppercase;color:#b8443a}
.rtt-plan--calm .rtt-plan__k{color:#2f6b4f}
.rtt-plan h2{margin:0 0 10px!important;font-family:"Fraunces",Georgia,serif!important;font-size:clamp(24px,4.4vw,32px)!important;line-height:1.15!important;color:#2b2622}
.rtt-plan .rtt-plan__lede{margin:0 0 18px!important;font-size:17px!important;line-height:1.6!important;color:#4a423b}
.rtt-plan a[data-card]{color:#9b3329;font-weight:800;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:3px}
.rtt-plan--calm a[data-card]{color:#24593f}
.rtt-pl__d{margin:0 0 12px;border-radius:16px;background:#fff;border:1px solid #efe3cf;overflow:hidden}
.rtt-pl__d>summary{list-style:none;display:grid;grid-template-columns:1fr auto;gap:2px 12px;padding:16px 18px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.rtt-pl__d>summary::-webkit-details-marker{display:none}
.rtt-pl__who{grid-column:1;font:800 12px/1.2 "Nunito",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#b8443a}
.rtt-pl__ti{grid-column:1;font:700 19px/1.3 "Fraunces",Georgia,serif;color:#2b2622}
.rtt-pl__go{grid-column:2;grid-row:1/3;align-self:center;width:34px;height:34px;border-radius:50%;background:#2b2622;position:relative;transition:transform .3s cubic-bezier(.22,1,.36,1)}
.rtt-pl__go:after{content:"";position:absolute;left:12px;top:10px;width:8px;height:8px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}
.rtt-pl__d[open] .rtt-pl__go{transform:rotate(180deg)}
.rtt-pl__b{padding:0 18px 18px}
.rtt-pl__lede{margin:0 0 12px!important;color:#4a423b;font-size:16px!important}
.rtt-pl__l{list-style:none;margin:0!important;padding:0!important;position:relative}
.rtt-pl__l:before{content:"";position:absolute;left:37px;top:8px;bottom:8px;width:2px;background:#efd9c8}
.rtt-pl__l>li{display:grid;grid-template-columns:76px 1fr;gap:12px;margin:0 0 14px!important;padding:0!important;position:relative}
.rtt-pl__t{justify-self:start;position:relative;z-index:1;display:inline-block;padding:4px 8px;border-radius:999px;background:#f6c453;color:#2b2622;font:800 12px/1.3 "Nunito",sans-serif;white-space:nowrap;height:max-content}
.rtt-pl__l b{display:block;font-size:16.5px;margin:2px 0 2px}
.rtt-pl__l p{margin:0!important;font-size:15.5px!important;line-height:1.55!important;color:#4a423b}
.rtt-pl__x{margin:4px 0 0!important;padding:12px 14px;border-radius:12px;background:#fff3e2;font-size:15px!important;line-height:1.55!important}
.rtt-plan__cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.rtt-plan__g{padding:14px 16px;border-radius:14px;background:#fff;border:1px solid #efe3cf}
.rtt-plan--calm .rtt-plan__g{border-color:#d8e6dd}
.rtt-plan__g--day{border-left:4px solid #b8443a}
.rtt-plan__g h3{margin:0 0 8px!important;font:800 15px/1.3 "Nunito",sans-serif!important;color:#2b2622}
.rtt-plan__g ul{margin:0!important;padding:0!important;list-style:none}
.rtt-plan__g li{margin:0 0 8px!important;padding:0!important;font-size:15px!important;line-height:1.5!important;color:#4a423b}
.rtt-plan__g li span{display:block}
.rtt-plan__sub{margin:22px 0 10px!important;font:700 20px/1.25 "Fraunces",Georgia,serif!important;color:#2b2622}
.rtt-plan__note{margin:16px 0 0!important;padding:12px 14px;border-radius:12px;background:#fff3e2;font-size:15.5px!important;line-height:1.55!important}
@media (max-width:640px){section.h.rtt-plan{padding:22px 16px 16px;margin:32px -4px}.rtt-plan__cols{grid-template-columns:1fr}.rtt-pl__l>li{grid-template-columns:64px 1fr;gap:10px}.rtt-pl__l:before{left:31px}.rtt-pl__ti{font-size:17px}}
""".strip()

# ---------- schema ----------
def item_list(id_, name, names):
    return {"@type": "ItemList", "@id": f"{PAGE}#{id_}", "name": name, "itemListOrder": "https://schema.org/ItemListUnordered",
            "numberOfItems": len(names),
            "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": {"@id": "CARD:" + n}} for i, n in enumerate(names)]}

import re
def names_in(s):
    return list(dict.fromkeys(html.unescape(m) for m in re.findall(r'data-card="([^"]+)"', s)))

def trip(id_, name, desc, aud, s):
    return {"@type": "TouristTrip", "@id": f"{PAGE}#{id_}", "name": name, "description": desc,
            "touristType": aud, "provider": {"@id": "https://www.rallytakesthetrain.com/#org"},
            "itinerary": {"@type": "ItemList", "itemListOrder": "https://schema.org/ItemListOrderAscending",
                          "itemListElement": [{"@type": "ListItem", "position": i + 1, "item": {"@id": "CARD:" + n}} for i, n in enumerate(names_in("".join(s)))]}}

LD = [ld_event(c) for c in CARDS] + [
 trip("trip-kids", "A Christmas day in New York City with kids", "Matt and Kelsey’s Midtown plan with kids: the Grand Central train show, skating at Bryant Park, the Herald Square carousel, the Rockefeller Center tree and the Saks light show.", "Families with young children", KIDS),
 trip("trip-family", "A Christmas day in New York City with grandparents and cousins", "A multi-generation plan: The Met’s Christmas tree and creche, a Radio City Rockettes matinee, the Rockefeller Center tree and rink, and the Saks light show.", "Extended families and grandparents", FAM),
 trip("trip-date", "A Christmas date night in New York City", "A couples’ evening: skating at Rockefeller Center, the Saks light show, the Bryant Park Holiday Shops and A Christmas Carol.", "Couples", DATE),
 item_list("list-christmas-break", "Christmas events in New York City for kids, December 26 to 30, 2026", names_in(SEC_BREAK)),
 item_list("list-sensory-friendly", "Sensory-friendly and accessible Christmas events in New York City", names_in(SEC_CALM)),
]

payload = {"css": CSS, "days": SEC_DAYS, "brk": SEC_BREAK, "calm": SEC_CALM,
           "cards": [{k: v for k, v in c.items() if k not in ()} | {"url": ev_url(c), "map": gmap(c["where"])} for c in CARDS],
           "ld": LD, "checked": CHECKED}
json.dump(payload, open("payload_plan.json", "w"), ensure_ascii=False)
print("ok", len(json.dumps(payload)), [len(x) for x in (SEC_DAYS, SEC_BREAK, SEC_CALM)])
print(names_in(SEC_DAYS + SEC_BREAK + SEC_CALM))
