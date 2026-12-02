# Los Angeles flagship: 8 new cards (+ event JSONs for build_listed), perfect days, Christmas break, sensory list,
# trains section, and schema. Facts from the hosts' own pages, checked 2026-12-02 (see inventory.md). Matt and Kelsey's voice.
import json, html, copy, re, sys
sys.path.insert(0, '/home/claude/nyc')
SITE = "https://www.rallytakesthetrain.com"
PAGE = SITE + "/christmas-events/los-angeles-ca"
E = lambda s: html.escape(s, quote=True)
CHECKED = "2026-12-02"
MON = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

# ---------- new events ----------
EVS = [
 dict(slug="holiday-lights-train-ride-at-griffith-park-and-southern-railroad-los-angeles-ca", id="los-angeles-holiday-lights-train-ride-griffith-park",
  name="Holiday Lights Train Ride at Griffith Park & Southern Railroad", town="Los Angeles", free=False, tag="Holiday train", ty="trains lights", fl="weekend",
  badge=["Nov", "21", "to Jan 3"],
  when="Saturday, November 21, 2026 to Sunday, January 3, 2027; Monday to Thursday 5 to 8 pm, Friday to Sunday 5 to 9 pm; closed Nov 26, Dec 24, Dec 25 and Dec 31",
  addr="Griffith Park & Southern Railroad, 4400 Crystal Springs Dr, Los Angeles, CA 90027", place="Griffith Park & Southern Railroad", street="4400 Crystal Springs Dr", zip="90027",
  cost="From $10 a person; 18 months and under ride free with a paid adult", ages="All ages", signup="Tickets online",
  host=("Griffith Park Train Rides", "https://www.griffithparktrainrides.com/holiday-lights-train-ride/"),
  d=[["2026-11-21", "17:00", "", "2027-01-03"]],
  paras=["This is the Griffith Park Christmas train people mean when they search for it: the little train on the east side of the park, by the pony rides, runs a mile-long loop at night through tunnels and scenes lit with thousands of lights. It has been running since 1948, and the holiday ride is one of the cheapest Christmas outings in Los Angeles.",
         "Trains leave about every 20 minutes from 5 pm, with the last train at 8 pm Monday to Thursday and 9 pm Friday to Sunday, from November 21 through January 3. It's closed Thanksgiving, December 24, 25 and 31. Heavy rain or high wind can close it, so check their Instagram on a wet night."],
  tip="Santa isn't part of this ride, so pair it with the North Pole Railway at Travel Town or Zoo Lights on the same night if your kids want him. Go on a weeknight for the shortest line."),
 dict(slug="las-posadas-at-olvera-street-los-angeles-ca", id="los-angeles-las-posadas-at-olvera-street",
  name="Las Posadas at Olvera Street", town="Los Angeles", free=True, tag="Christmas tradition", ty="culture santa", fl="free",
  badge=["Dec", "16", "to Dec 24"],
  when="Nightly, Wednesday, December 16 to Thursday, December 24, 2026; children's piñata 6:30 pm, procession 7:15 pm",
  addr="Olvera Street, Avila Adobe, 125 Paseo de la Plaza, Los Angeles, CA 90012", place="Olvera Street, El Pueblo de Los Angeles", street="125 Paseo de la Plaza", zip="90012",
  cost="Free", ages="All ages", signup="",
  host=("Olvera Street Events", "https://www.olveraevents.com/olvera-street-las-posadas"),
  d=[["2026-12-16", "18:30", "", "2026-12-24"]],
  paras=["Las Posadas has been part of Olvera Street since 1930, and it's the most moving free thing we know of in Los Angeles at Christmas. Every night from December 16 to 24, a candlelit procession follows Mary and Joseph from shop to shop asking for shelter, singing the old songs, until they're finally let in.",
         "Each night starts with a children's piñata in the plaza at 6:30 pm, and the procession begins at 7:15 pm in front of the Avila Adobe, the oldest house in Los Angeles. On Christmas Eve, a live Mary and Joseph walk the procession. Union Station is right across Alameda Street, so the Metro is the easy way in."],
  tip="Eat early, because most Olvera Street restaurants close around 7 pm. Kids 3 to 12 can join the piñata, so get to the plaza before 6:30."),
 dict(slug="candy-cane-lane-el-segundo-ca", id="el-segundo-candy-cane-lane",
  name="Candy Cane Lane in El Segundo", town="El Segundo", free=True, tag="Christmas lights", ty="lights", fl="free",
  badge=["Dec", "12", "to Dec 23"],
  when="Nightly, Saturday, December 12 to Wednesday, December 23, 2026, 5 to 10 pm; Santa arrives at 7 pm on December 12",
  addr="Candy Cane Lane, 1200 block of E Acacia Ave, El Segundo, CA 90245", place="Candy Cane Lane", street="1200 E Acacia Ave", zip="90245",
  cost="Free", ages="All ages", signup="",
  host=("City of El Segundo", "https://www.elsegundo.gov/our-city/candy-cane-lane-in-el-segundo-information-for-visitors"),
  d=[["2026-12-12", "17:00", "22:00", "2026-12-23"]],
  paras=["The block of East Acacia Avenue that inspired the Eddie Murphy movie, and in our opinion the best neighborhood lights in Los Angeles County. This is its 76th year, and the street is walking only from 5 to 10 pm every night from December 12 to 23.",
         "Santa arrives at the kickoff at 7 pm on Saturday, December 12. Parking around the block is closed to visitors, so use the free shuttle from Recreation Park or the El Segundo Public Library, which runs 4:30 to 10 pm every night of the season."],
  tip="Take the shuttle and come on a weeknight. The homeowners turn the lights off at 10 pm, so aim to arrive by 8."),
 dict(slug="a-christmas-carol-at-a-noise-within-pasadena-ca", id="pasadena-a-christmas-carol-at-a-noise-within",
  name="A Christmas Carol at A Noise Within", town="Pasadena", free=False, tag="Holiday show", ty="shows", fl="weekend",
  badge=["Nov", "28", "to Dec 24"],
  when="Saturday, November 28 to Thursday, December 24, 2026 (matinees and evenings)",
  addr="A Noise Within, 3352 E Foothill Blvd, Pasadena, CA 91107", place="A Noise Within", street="3352 E Foothill Blvd", zip="91107",
  cost="Ticketed; prices on A Noise Within's site", ages="Families", signup="Tickets online",
  host=("A Noise Within", "https://www.anoisewithin.org/play/a-christmas-carol-5/"),
  d=[["2026-11-28", "14:00", "", "2026-12-24"]],
  paras=["The Christmas Carol we'd pick for a first family theater trip in Los Angeles. A Noise Within's version is full of music, and the company publishes a family guide so you can prepare kids for the ghosts before you go.",
         "It runs November 28 through December 24 in east Pasadena, with weekend matinees. The show runs 1 hour 45 minutes with a 15-minute intermission. December 19 at 2 pm has audio description, and December 19 and 20 at 2 pm have closed captioning."],
  tip="Read the theater's family guide together the night before, so the Ghost of Christmas Yet to Come is a familiar face rather than a surprise."),
 dict(slug="debbie-allens-hot-chocolate-nutcracker-redondo-beach-ca", id="redondo-beach-hot-chocolate-nutcracker",
  name="Debbie Allen's Hot Chocolate Nutcracker", town="Redondo Beach", free=False, tag="Holiday show", ty="shows", fl="weekend",
  badge=["Dec", "10", "to Dec 13"],
  when="Thursday, December 10 and Friday, December 11, 2026 at 7:30 pm; Saturday, December 12 at 2 and 7:30 pm; Sunday, December 13 at 2 pm",
  addr="Redondo Beach Performing Arts Center, 1935 Manhattan Beach Blvd, Redondo Beach, CA 90278", place="Redondo Beach Performing Arts Center", street="1935 Manhattan Beach Blvd", zip="90278",
  cost="Ticketed; tickets through the academy's Eventbrite page", ages="All ages", signup="Tickets online",
  host=("Debbie Allen Dance Academy", "https://www.debbieallendanceacademy.com/hcnperformances"),
  d=[["2026-12-10", "19:30", "", ""], ["2026-12-11", "19:30", "", ""], ["2026-12-12", "14:00", "", ""], ["2026-12-12", "19:30", "", ""], ["2026-12-13", "14:00", "", ""]],
  paras=["Debbie Allen's version of the Nutcracker trades the snow kingdom for a trip around the world, mixing hip-hop, jazz, flamenco and ballet, and it's the one our kids would rather watch than the classic. The making of it is the Netflix documentary Dance Dreams, which is a great thing to watch the week before.",
         "There are only five public performances: December 10 and 11 at 7:30 pm, December 12 at 2 and 7:30 pm, and December 13 at 2 pm, all at the Redondo Beach Performing Arts Center. Proceeds go to the students of the Debbie Allen Dance Academy."],
  tip="With so few shows, the matinees go first. Book the Saturday 2 pm if you have little ones who fade by bedtime."),
 dict(slug="santa-cares-sensory-friendly-santa-at-citadel-outlets-commerce-ca", id="commerce-santa-cares-at-citadel-outlets",
  name="Santa Cares at Citadel Outlets", town="Commerce", free=True, tag="Santa visit", ty="santa sensory", fl="free",
  badge=["Dec", "13", "9 to 12"],
  when="Sunday, December 13, 2026, 9 am to 12 pm, by reservation",
  addr="Citadel Outlets, 100 Citadel Dr, Commerce, CA 90040", place="Citadel Outlets", street="100 Citadel Dr", zip="90040",
  cost="Free; $19.99 deposit to hold a spot, refunded after the visit or credited to photos", ages="Children with autism and other sensory needs", signup="Reservation required",
  host=("Citadel Outlets", "https://www.citadeloutlets.com/event/33899-santa-cares"),
  d=[["2026-12-13", "09:00", "12:00", ""]],
  paras=["Santa Cares is a calm Santa visit for children with autism and other sensory needs, held in the morning before the crowds at Citadel Outlets, right off the 5 in Commerce. Visits are by reservation, so nobody waits in a long line.",
         "Citadel asks for a $19.99 deposit to hold a spot. You get it back after the visit if you don't buy photos, or it goes toward a photo package if you do, and you can cancel up to 2 hours ahead for a full refund."],
  tip="When you book, choose the Santa Cares option, not regular Santa photos. Pick the earliest slot if your child does best before the mall fills up."),
 dict(slug="holidays-at-the-disneyland-resort-anaheim-ca", id="anaheim-holidays-at-the-disneyland-resort",
  name="Holidays at the Disneyland Resort", town="Anaheim", free=False, tag="Holiday event", ty="theme park lights", fl="weekend",
  badge=["Nov", "13", "to Jan 6"],
  when="Friday, November 13, 2026 to Wednesday, January 6, 2027 (during park hours)",
  addr="Disneyland Resort, 1313 Disneyland Dr, Anaheim, CA 92802", place="Disneyland Resort", street="1313 Disneyland Dr", zip="92802",
  cost="Included with a Disneyland or Disney California Adventure ticket", ages="All ages", signup="Theme park reservation and ticket",
  host=("Disneyland Resort", "https://disneyparksblog.com/dlr/disneyland-resort-2026-calendar-events-and-offers/"),
  d=[["2026-11-13", "", "", "2027-01-06"]],
  paras=["Both parks dress for Christmas from November 13 through January 6. At Disney California Adventure, Mickey and the Pixar friends ride through in the Mickey's Happy Holidays cavalcade, and the Festival of Holidays fills the park with food from around the world. Cars Land gets its winter overlays too.",
         "Disney ¡Viva Navidad! celebrates the season with familia and Latin music, and the hotels add holiday character meals like Goofy's Kitchen at the Disneyland Hotel."],
  tip="The Mickey's Happy Holidays cavalcade is at Disney California Adventure, so make that your afternoon park if you're only doing one."),
 dict(slug="knotts-merry-farm-buena-park-ca", id="buena-park-knotts-merry-farm",
  name="Knott's Merry Farm", town="Buena Park", free=False, tag="Holiday event", ty="theme park santa", fl="weekend",
  badge=["Nov", "20", "to Jan 3"],
  when="Friday, November 20, 2026 to Sunday, January 3, 2027 (during park hours)",
  addr="Knott's Berry Farm, 8039 Beach Blvd, Buena Park, CA 90620", place="Knott's Berry Farm", street="8039 Beach Blvd", zip="90620",
  cost="Included with park admission (tickets from $65 online); food, drinks and some holiday experiences cost extra", ages="All ages", signup="Theme park ticket",
  host=("Knott's Berry Farm", "https://www.sixflags.com/knotts/events/merry-farm"),
  d=[["2026-11-20", "", "", "2027-01-03"]],
  paras=["From November 20 to January 3, Knott's dresses the whole park for Christmas, and the shows, the light displays and most rides come with regular admission. The two we'd plan the day around: the ice show starring Snoopy and the Peanuts gang, and Santa's Christmas Cabin, where kids meet Santa over cookies and hot chocolate.",
         "Ghost Town becomes a Christmas Crafts Village with local artisans, glass blowers and chainsaw carvers, Calico has a Snow and Glow moment set to music, and the whole park lights up together once a night. Santa's Cabin opens about 30 minutes after the park does."],
  tip="Show times change by day, so check the Knott's app for the ice show before you go and plan the rest around it."),
]

def badge(d): return d
def card(e):
    first, last = e["d"][0][0], max((r[3] or r[0]) for r in e["d"])
    return {"id": "ev-" + e["id"], "name": e["name"], "tags": ([e["tag"]] + (["Free"] if e["free"] else [])), "ty": e["ty"], "fl": e["fl"], "town": e["town"],
            "badge": e["badge"], "facts": {"When": e["when"], "Where": e["addr"], "Cost": e["cost"], "Ages": e["ages"]},
            "dl": {"Host": {"t": e["host"][0], "href": e["host"][1]}, "Address": {"t": e["addr"]}, **({"Sign-up": {"t": e["signup"]}} if e["signup"] else {})},
            "paras": e["paras"], "tip": e["tip"], "cal": {"n": e["name"], "l": e["addr"], "u": e["host"][1], "d": e["d"]}, "checked": CHECKED}

# ---------- event JSONs (listed-event format; template = Lightscape) ----------
T = json.load(open('/home/claude/evb/events/lightscape-brooklyn-ny.json'))
LA_CITY = {"name": "Los Angeles", "url": "/christmas-events/los-angeles-ca", "primary": True}
NEAR = [{"url": "/christmas-events/north-pole-railway-at-travel-town-los-angeles-ca", "tag": "Holiday train", "name": "North Pole Railway at Travel Town", "when": "Nov 27 to Dec 24", "where": "Griffith Park", "near": "Ticketed"},
        {"url": "/christmas-events/l-a-zoo-lights-los-angeles-ca", "tag": "Holiday lights", "name": "L.A. Zoo Lights", "when": "Nov 20 to Jan 10", "where": "Griffith Park", "near": "From $19"},
        {"url": "/christmas-events/enchanted-forest-of-light-la-canada-flintridge-ca", "tag": "Holiday lights", "name": "Enchanted Forest of Light", "when": "Nov 22 to Jan 9", "where": "Descanso Gardens", "near": "Ticketed"}]
def nd(s): y, m, d = map(int, s.split('-')); return f"{['January','February','March','April','May','June','July','August','September','October','November','December'][m-1]} {d}, {y}"
def short_when(e):
    a = e["d"][0][0]; b = max((r[3] or r[0]) for r in e["d"])
    f = lambda s: f"{MON[int(s[5:7])]} {int(s[8:])}"
    return f(a) if a == b else f"{f(a)} to {f(b)}"
def evjson(e):
    j = copy.deepcopy(T); p = j["page"]; sv = j["survey"]
    st = e["d"][0][0]; en = max((r[3] or r[0]) for r in e["d"])
    j.update(slug=e["slug"], checked=CHECKED, published=CHECKED, source_card="ev-" + e["id"])
    sv.update(event_name=e["name"], start_date=st, end_date=en, start_time=e["d"][0][1], website=e["host"][1], ticket_link=e["host"][1],
              venue_name=e["place"], venue_city=e["town"], venue_state="CA", cost="Free" if e["free"] else "Paid", organizer_name=e["host"][0], timezone="America/Los_Angeles")
    sw = short_when(e); cs = "Free" if e["free"] else "Ticketed"
    p.update(h1=e["name"], title=f"{e['name']} 2026 | {'LA' if e['town']=='Los Angeles' else e['town']}"[:62],
      description=f"{e['name']} 2026: {sw}, {e['place']}, {e['town']}. {cs}."[:158],
      where_short=f"{e['place']}, {e['town']}", when_long=e["when"], when_short=sw, cost_short=cs, ages_short=e["ages"],
      about=e["paras"], ld_description=" ".join(e["paras"]),
      schedule_note=f"Dates and times come from {e['host'][0]}'s own site. Check there before you go, since hosts sometimes change plans.",
      price_rows=[["Admission", e["cost"]]], price_note="Rally Takes the Train doesn't sell tickets.",
      locations=[{"area": e["place"], "name": e["place"], "street": e["street"], "city": e["town"], "zip": e["zip"]}],
      tip=e["tip"], faq=[[f"When is {e['name']} in 2026?", e["when"] + "."], [f"Where is {e['name']}?", e["addr"] + "."], [f"How much does {e['name']} cost?", e["cost"] + "."]],
      cities=[LA_CITY], filter={"ty": e["ty"], "fl": e["fl"], "town": e["town"]}, hero_sub=e["paras"][0].split(". ")[0] + ".",
      eyebrow=f"Christmas event · {e['town']}, CA", hero_chips=[sw, cs, "Confirmed on the host's site"], by=f"Hosted by {e['host'][0]}.",
      card_pills=[e["tag"]], facts2=[["when", e["when"].split(";")[0], e["when"].split(";")[1].strip() if ";" in e["when"] else ""], ["where", e["place"], f"{e['street']}, {e['town']}"], ["cost", cs, e["cost"]]],
      table=[["Host", e["host"][0]]], booking_line=f"Details and any sign-up are with {e['host'][0]}.", organizer_url=e["host"][1],
      dates_list=[[f"{nd(st)}" + ("" if st == en else f" to {nd(en)}"), e["when"].split(";")[-1].strip()]], nearby_events=NEAR, nearby_h="More Christmas events around Los Angeles",
      quick=[[f"When is {e['name']} in 2026?", f"{e['name']} runs {e['when']}."], [f"Where is {e['name']}?", f"{e['name']} is at {e['addr']}."],
             [f"How much does {e['name']} cost?", e["cost"] + ". Rally Takes the Train doesn't sell tickets."],
             [f"Is {e['name']} good for kids?", f"Yes. {e['tip']}"],
             [f"Who runs {e['name']}?", f"{e['name']} is run by {e['host'][0]}. Rally Takes the Train checked these details on {e['host'][0]}'s own website on December 2, 2026. Check there before you go, since hosts sometimes change plans."]],
      ld_extra={"sameAs": e["host"][1], "offers": dict({"@type": "Offer", "url": e["host"][1], "priceCurrency": "USD", "availability": "https://schema.org/InStock"}, **({"price": 0} if e["free"] else {})), "isAccessibleForFree": e["free"]})
    p["card"].update(tag=e["tag"], date_badge=e["badge"], when=e["when"], where=f"{e['place']}, {e['town']}", cost=cs, ages=e["ages"])
    p["state"] = {"name": "California", "url": "/christmas-events/california"}
    for k in ("start_time", "end_time"): pass
    return j

# ---------- sections ----------
def L(cid, label): return f'<a href="#ev-{cid}" data-card="">{E(label)}</a>'
def stop(t, a, b): return f'<li><span class="rtt-pl__t">{t}</span><div><b>{a}</b><p>{b}</p></div></li>'
def plan(kind, label, title, lede, stops, extra, opened=False):
    return (f'<details class="rtt-pl__d" data-plan="{kind}"{" open" if opened else ""}><summary><span class="rtt-pl__who">{label}</span><span class="rtt-pl__ti">{title}</span>'
            f'<span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">{lede}</p><ol class="rtt-pl__l">{"".join(stops)}</ol><p class="rtt-pl__x">{extra}</p></div></details>')
ID = {"kidspace": "pasadena-winter-frolic", "gpsr": "los-angeles-holiday-lights-train-ride-griffith-park", "zoo": "los-angeles-l-a-zoo-lights",
      "npr": "los-angeles-north-pole-railway", "carol": "pasadena-a-christmas-carol-at-a-noise-within", "descanso": "la-ca-ada-flintridge-enchanted-forest",
      "enchant": "arcadia-enchant-christmas-los-angeles", "bobbaker": "sierra-madre-bob-baker-s-nutcracker-at-sierra", "pershing": "los-angeles-pershing-square-holiday-ice-rink",
      "posadas": "los-angeles-las-posadas-at-olvera-street", "sparkle": "downtown-los-angeles-sparkle-dtla-nightly-light-show", "kings": "los-angeles-la-kings-holiday-ice-festival-at",
      "candy": "el-segundo-candy-cane-lane", "grove": "los-angeles-nightly-snowfall-at-the", "grovesanta": "los-angeles-santa-s-workshop-at", "universal": "universal-city-holidays-at-universal-studios-hollywood",
      "hotchoc": "redondo-beach-hot-chocolate-nutcracker", "ballet": "los-angeles-los-angeles-ballet-s", "frost": "santa-monica-frost-on-fifth-ice-skating-rink", "swiss": "santa-monica-swiss-winter-village",
      "americana": "glendale-nightly-snowfall-at-the-americana", "disney": "anaheim-holidays-at-the-disneyland-resort", "knotts": "buena-park-knotts-merry-farm",
      "santacares": "commerce-santa-cares-at-citadel-outlets", "sensitive": "los-angeles-sensitive-santa-at-we-rock-the-spectrum-northridge", "harbor": "san-pedro-harbor-glow-at-west-harbor",
      "nighttales": "los-angeles-nighttales", "decor": "pasadena-decorating-places", "tinker": "palos-verdes-estates-tinker-bell-s-neverland", "valencia": "valencia-holiday-in-the-park-at-six"}

KIDS = [stop("10 am", L(ID["kidspace"], "Winter Frolic at Kidspace"), "Kidspace opens at 10 and is closed Mondays. Its Winter Frolic is the closest thing to snow little Angelenos will get: a no-ice sock skating rink ($6), frost-free ice blocks for building forts and a life-size Snow Family to dress up. It's next to the Rose Bowl in Pasadena."),
        stop("2 pm", "Nap in the car", "Drive about 20 minutes over to Griffith Park. This is the gap where little ones sleep and the big ones get a snack."),
        stop("5 pm", L(ID["gpsr"], "The Griffith Park holiday train"), "Buy tickets online the day before, because it sells out most weekend nights and there's no ticket line to stand in that way. It's a 10-minute loop on a mile of track through the lights, trains leave about every 20 minutes, and tickets start at $10."),
        stop("6:30 pm", L(ID["zoo"], "L.A. Zoo Lights"), "Five minutes up Zoo Drive. Tickets start at $19, parking is free, and the box office is open 5:45 to 8:45 pm on event nights. It's closed some nights, including Dec 1, 7, 14, 15 and 16, so check the date.")]
KIDS_X = ("Want Santa too? Swap Zoo Lights for the " + L(ID["npr"], "North Pole Railway at Travel Town") +
          ", on the same road in Griffith Park through December 24. Book it ahead.")
FAM = [stop("2 pm", L(ID["carol"], "A Christmas Carol at A Noise Within"), "A 2 pm show gets everyone out by 4. It runs 1 hour 45 minutes with a 15-minute intermission, it's full of music, and the theater publishes a family guide to prepare kids for the ghosts."),
       stop("5:30 pm", L(ID["descanso"], "Enchanted Forest of Light"), "About 20 minutes west at Descanso Gardens. A one-mile walk of light installations, open 5:30 to 10 pm, on a route the garden says works for strollers, wheelchairs and walkers. Kids 2 and under are free; book ahead, because popular nights sell out."),
       stop("After", "Dinner in Montrose or La Cañada", "Both are five minutes from Descanso and much quieter than anywhere in the city on a December night.")]
FAM_X = ("With younger cousins, trade the play for " + L(ID["bobbaker"], "Bob Baker's Nutcracker") +
         " at the Sierra Madre Playhouse: the marionettes are LA history, and the run goes into January.")
DATE = [stop("4 pm", L(ID["pershing"], "Skate at Pershing Square"), "The outdoor rink in the middle of Downtown, open through January 3."),
        stop("6:30 pm", L(ID["posadas"], "Las Posadas on Olvera Street"), "From December 16 to 24 only. Take the Metro two stops to Union Station, then walk across Alameda. The procession starts at 7:15 pm at the Avila Adobe; it's free."),
        stop("8 pm", L(ID["sparkle"], "Sparkle DTLA"), "Back Downtown for the light show at The Bloc, nightly through December 31, on the hour from 5 to 9 pm. Then dinner.")]
DATE_X = ("Our free version: walk " + L(ID["candy"], "Candy Cane Lane in El Segundo") + " (December 12 to 23, 5 to 10 pm, free shuttle), then walk out on the Manhattan Beach Pier ten minutes south. Total cost: nothing.")
SEC_DAYS = ('<section class="h rtt-plan" id="rtt-days" aria-labelledby="rtt-days-h"><p class="rtt-plan__k">Our perfect day</p>'
  '<h2 id="rtt-days-h">Our perfect Christmas day in Los Angeles, three ways</h2>'
  '<p class="rtt-plan__lede">Los Angeles is too big to wing at Christmas. The freeways decide your day before you do, so each of these three plans stays in one corner of the county: Pasadena and Griffith Park with the kids, the foothills with the grandparents, and Downtown for the two of you. Stops are in driving order, with times.</p>'
  + plan("kids", "With the kids", "Sock skating, the Griffith Park train and Zoo Lights", "A Pasadena morning and a Griffith Park evening, with the nap in the middle. Best Tuesday to Thursday: Kidspace is closed Mondays and the train is calmest midweek.", KIDS, KIDS_X, True)
  + plan("family", "With the whole family", "A Christmas Carol, then a forest of lights", "For the cousins-and-grandparents day: everyone gets a seat for the show, then a paved walk under the lights.", FAM, FAM_X)
  + plan("date", "Just the two of us", "Skating, Las Posadas and the lights Downtown", "Book the sitter. Park once Downtown and let the Metro do the rest: Olvera Street is two stops away.", DATE, DATE_X) + '</section>')

def li(k, label, text): return f'<li>{L(ID[k], label)} <span>{text}</span></li>'
def groups(gs, cls): return "".join(f'<div class="{cls}"><h3>{h}</h3><ul>{"".join(items)}</ul></div>' for h, items in gs)
BREAK_DAYS = [("Saturday, December 26 to Wednesday, December 30", [
   li("decor", "Decorating Places at Kidspace", "Special days December 28, 29 and 30."),
   li("gpsr", "Griffith Park holiday train", "Every night that week from the 26th to the 30th, 5 to 8 pm, and until 9 pm on Saturday and Sunday. It closes December 31."),
   li("zoo", "L.A. Zoo Lights", "Open every night December 26 to 30; closed December 31."),
 ])]
BREAK_WEEK = [("Lights and snow", [
   li("descanso", "Enchanted Forest of Light", "nightly through January 9"), li("enchant", "Enchant at Santa Anita Park", "through December 27"),
   li("grove", "Snowfall at The Grove", "6 and 8 pm nightly through January 3"), li("americana", "Snowfall at the Americana at Brand", "nightly through December 31"),
   li("sparkle", "Sparkle DTLA", "on the hour 5 to 9 pm through December 31"), li("harbor", "Harbor Glow in San Pedro", "through January 3")]),
  ("Skating", [li("pershing", "Pershing Square rink", "through January 3"), li("kings", "LA Kings Holiday Ice at L.A. Live", "through January 3"),
   li("frost", "Frost on Fifth in Santa Monica", "through January 18"), li("swiss", "Swiss Winter Village on the Santa Monica Pier", "through January 3")]),
  ("Shows", [li("ballet", "Los Angeles Ballet's Nutcracker", "at the Dolby on December 26 (2 and 7:30 pm) and December 27 (2 pm); the 26th at 2 pm is a relaxed, sensory-friendly show"), li("bobbaker", "Bob Baker's Nutcracker", "through January 3")]),
  ("Theme parks and big days out", [li("universal", "Holidays at Universal Studios Hollywood", "through January 3"), li("disney", "Holidays at the Disneyland Resort", "through January 6"),
   li("knotts", "Knott's Merry Farm", "through January 3"), li("valencia", "Holiday in the Park at Six Flags Magic Mountain", "through January 3"), li("kidspace", "Winter Frolic at Kidspace", "through January 10")])]
SEC_BREAK = ('<section class="h rtt-plan rtt-plan--break" id="rtt-break" aria-labelledby="rtt-break-h"><p class="rtt-plan__k">Christmas break</p>'
  '<h2 id="rtt-break-h">Things to do in Los Angeles with kids December 26 to 30, 2026</h2>'
  '<p class="rtt-plan__lede">School’s out, the relatives are still here, and the afternoons are usually mild. Here’s what on this page is still running from Saturday, December 26 to Wednesday, December 30, day-specific things first. Lots of LA’s Christmas lights stay on into January, so this week is a good time to catch the ones you missed.</p>'
  '<div class="rtt-plan__cols">' + groups(BREAK_DAYS, "rtt-plan__g rtt-plan__g--day") + '</div><h3 class="rtt-plan__sub">Open all week</h3><div class="rtt-plan__cols">' + groups(BREAK_WEEK, "rtt-plan__g") + '</div>'
  '<p class="rtt-plan__note">Closed days to know: Zoo Lights and the Griffith Park train are both closed December 31, and Enchanted Forest of Light is closed Christmas Day.</p></section>')
CALM = [("Made for sensory needs", [
   li("zoo", "Sensory-Inclusive Zoo Lights", "Tuesday, December 8, 6 to 10 pm: smaller crowds, quieter music, and you can leave and come back in. Free KultureCity sensory bags with noise-canceling headphones and fidgets, while they last, and Santa is there that night."),
   li("sensitive", "Sensitive Santa at We Rock the Spectrum", "Saturday, December 12, 10 am to 3 pm in Northridge; free, registration required."),
   li("santacares", "Santa Cares at Citadel Outlets", "Sunday, December 13, 9 am to noon, by reservation, before the mall gets busy.")]),
  ("Calmer by design", [
   li("gpsr", "Griffith Park holiday train", "a 10-minute outdoor loop. Lines peak 5 to 7 pm every night, so go after 7 on a weeknight with tickets bought online. The antique cars need an 8-inch step up and can't take a wheelchair."),
   li("ballet", "Los Angeles Ballet's relaxed Nutcracker", "Saturday, December 26 at 2 pm at the Dolby: a relaxed, sensory-friendly performance."),
   li("kidspace", "Winter Frolic at Kidspace", "much of the museum is outdoors, so there's room to step away; go at the 10 am opening."),
   li("candy", "Candy Cane Lane", "walking only, no cars, and quieter on weeknights right at 5 pm."),
   li("carol", "A Christmas Carol at A Noise Within", "a family guide to prepare kids for the ghosts, closed captioning on December 19 and 20 at 2 pm, and audio description on December 19 at 2 pm.")])]
SEC_CALM = ('<section class="h rtt-plan rtt-plan--calm" id="rtt-calm" aria-labelledby="rtt-calm-h"><p class="rtt-plan__k">Sensory-friendly</p>'
  '<h2 id="rtt-calm-h">Sensory-friendly Christmas in Los Angeles</h2>'
  '<p class="rtt-plan__lede">For kids who find crowds, noise and flashing lights hard. These are the Los Angeles events that hold a quiet session, plus the ones we’d pick because they’re short, outdoors or easy to leave.</p>'
  '<div class="rtt-plan__cols">' + groups(CALM, "rtt-plan__g") + '</div></section>')

# ---------- trains ----------
TR = [("la", "In Griffith Park", "Two Christmas trains and two everyday ones", True, "Griffith Park is LA's train park. Travel Town and the Griffith Park & Southern Railroad are a few minutes' drive apart, so a train-crazy kid can do both Christmas trains in one evening.",
   [("Holiday Lights Train Ride at Griffith Park & Southern Railroad", "Griffith Park", E_ := "/christmas-events/holiday-lights-train-ride-at-griffith-park-and-southern-railroad-los-angeles-ca", "Nov 21 to Jan 3", "A mile of track through tunnels of lights, from $10."),
    ("North Pole Railway at Travel Town", "Griffith Park", "/christmas-events/north-pole-railway-at-travel-town-los-angeles-ca", "Nov 27 to Dec 24", "Santa, cocoa and a train to the North Pole at the train museum."),
    ("Griffith Park & Southern Railroad", "Griffith Park", "/museums/griffith-park-and-southern-railroad-los-angeles-california", "Open daily", "The everyday ride, 1948 to now: tunnel, Western town, pony rides."),
    ("Travel Town Museum", "Griffith Park", "/museums/travel-town-museum-los-angeles-california", "Open daily", "Free, with old locomotives kids can climb on.")]),
  ("near", "A short drive", "South Bay and the Inland Empire", False, "Worth a Saturday.",
   [("Holiday Lights Train at Wilson Park", "Torrance", "/christmas-events/holiday-lights-train-at-wilson-park-torrance-ca", "Dec 18 and 19", "Two nights only, $10 a rider, riders 32 inches and up."),
    ("The Polar Express at the Southern California Railway Museum", "Perris", "/christmas-events/the-polar-express-train-ride-perris-ca", "Nov 11 to Dec 31", "LA's nearest licensed Polar Express."),
    ("Train of Lights at Irvine Park Railroad", "Orange", "/christmas-events/train-of-lights-at-irvine-park-railroad-orange-ca", "Nov 27 to Dec 23", "Santa's Village and a train through the park.")]),
  ("far", "Worth a weekend", "Further out in California", False, "For a trip away: one near San Diego, one by Yosemite and one on the coast.",
   [("North Pole Limited", "Campo", "/christmas-events/north-pole-limited-campo-ca", "Nov 27 to Dec 20", "East of San Diego."),
    ("Holiday Magic Train", "Fish Camp", "/christmas-train-rides/california/holiday-magic-train-fish-camp", "Nov 20 to Dec 30", "By Yosemite."),
    ("Santa Cruz Holiday Lights Train", "Santa Cruz", "/christmas-train-rides/california/santa-cruz-holiday-lights-train", "Nov 27 to Dec 23", "On the Central Coast.")])]
def trow(it):
    n, town, url, w, note = it
    return f'<li><span class="rtt-pl__t">{E(w)}</span><div><b><a href="{E(url)}">{E(n)}</a></b><span class="rtt-tr__w">{E(town)}</span><p>{E(note)}</p></div></li>'
def tgroup(g):
    k, label, title, opened, lede, items = g
    return (f'<details class="rtt-pl__d" data-tr="{k}"{" open" if opened else ""}><summary><span class="rtt-pl__who">{E(label)}</span><span class="rtt-pl__ti">{E(title)}</span>'
            f'<span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">{E(lede)}</p><ol class="rtt-pl__l rtt-tr__l">{"".join(trow(i) for i in items)}</ol></div></details>')
NT = sum(len(g[5]) for g in TR)
SEC_TR = ('<section class="h rtt-plan rtt-plan--train" id="rtt-trains" aria-labelledby="rtt-trains-h"><p class="rtt-plan__k">Christmas trains</p>'
  '<h2 id="rtt-trains-h">Christmas train rides in and near Los Angeles</h2>'
  f'<p class="rtt-plan__lede">Rally is a corgi who rides the train, so every city we cover gets a trains section, and Los Angeles has more than most people expect: two little railroads in Griffith Park, a live-steam club in Torrance, and Polar Express and Santa trains a drive away. Here are {NT}, sorted by drive time.</p>'
  + "".join(tgroup(g) for g in TR) +
  '<p class="rtt-pl__x">Comparing Polar Express rides? Our guide lines them all up: <a href="/blog/christmas-train-ride-california">Christmas train rides in California</a>.</p></section>')

css = json.load(open('/home/claude/nyc/payload_plan.json'))['css'] + "\n" + json.load(open('/home/claude/nyc/payload_trains.json'))['css'] + "\nsection.h.rtt-plan b>a,section.h.rtt-plan .rtt-tr__n a{display:inline-block;min-height:24px;line-height:24px}"

# ---------- schema additions ----------
def ref(cid): return {"@id": f"{PAGE}#event-{cid}"}
def ids_in(s): return list(dict.fromkeys(re.findall(r'href="#ev-([^"]+)"', s)))
def trip(i, name, desc, aud, s):
    return {"@type": "TouristTrip", "@id": f"{PAGE}#{i}", "name": name, "description": desc, "touristType": aud, "provider": {"@id": SITE + "/#org"},
            "itinerary": {"@type": "ItemList", "itemListOrder": "https://schema.org/ItemListOrderAscending", "itemListElement": [{"@type": "ListItem", "position": k + 1, "item": ref(c)} for k, c in enumerate(ids_in("".join(s)))]}}
def ilist(i, name, s):
    xs = ids_in(s); return {"@type": "ItemList", "@id": f"{PAGE}#{i}", "name": name, "itemListOrder": "https://schema.org/ItemListUnordered", "numberOfItems": len(xs),
            "itemListElement": [{"@type": "ListItem", "position": k + 1, "item": ref(c)} for k, c in enumerate(xs)]}
trains_items = [it for g in TR for it in g[5]]
LD = [trip("trip-kids", "A Christmas day in Los Angeles with kids", "Matt and Kelsey's plan: Winter Frolic at Kidspace, the Griffith Park holiday lights train and L.A. Zoo Lights.", "Families with young children", KIDS),
      trip("trip-family", "A Christmas day in Los Angeles with grandparents and cousins", "A Christmas Carol at A Noise Within, then Enchanted Forest of Light at Descanso Gardens.", "Extended families and grandparents", FAM),
      trip("trip-date", "A Christmas date night in Los Angeles", "Skating at Pershing Square, Las Posadas on Olvera Street and the Sparkle DTLA light show.", "Couples", DATE),
      ilist("list-christmas-break", "Christmas events in Los Angeles for kids, December 26 to 30, 2026", SEC_BREAK),
      ilist("list-sensory-friendly", "Sensory-friendly Christmas events in Los Angeles", SEC_CALM),
      {"@type": "ItemList", "@id": PAGE + "#christmas-trains", "name": "Christmas train rides in and near Los Angeles", "itemListOrder": "https://schema.org/ItemListUnordered", "numberOfItems": len(trains_items),
       "itemListElement": [{"@type": "ListItem", "position": k + 1, "name": f"{it[0]}, {it[1]}", "url": SITE + it[2]} for k, it in enumerate(trains_items)]}]

used = set(ids_in(SEC_DAYS + SEC_BREAK + SEC_CALM))
json.dump({"cards": [{"slug": e["slug"], "card": card(e)} for e in EVS], "css": css, "days": SEC_DAYS, "brk": SEC_BREAK, "calm": SEC_CALM, "trains": SEC_TR, "ld": LD,
           "need_ids": sorted(used)}, open('/home/claude/la/payload_la.json', 'w'), ensure_ascii=False)
import os; os.makedirs('/home/claude/evb/events_la', exist_ok=True)
for e in EVS: json.dump(evjson(e), open(f'/home/claude/evb/events_la/{e["slug"]}.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(EVS), "need ids", len(used), "trains", NT)
for s in (SEC_DAYS, SEC_BREAK, SEC_CALM, SEC_TR):
    assert not re.search('[–—]', s), re.search('.{20}[–—].{20}', s).group(0)
