# Dennison Railroad Depot Museum (Ohio), Dec 8 2026: A&M design (amx) around a Museum Verified page.
import re, json, html as H
W = '/home/claude/museum-work/dennison-railroad-depot-museum-ohio/'
SLUG = 'dennison-railroad-depot-museum-ohio'
PAGE = 'https://www.rallytakesthetrain.com/museums/' + SLUG
o = open(W + 'orig.html').read()
am = open('/home/claude/museum-work/ref/am.html').read()
NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
def ext(href, label, cls='amx-link'):
    return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
EB = 'https://www.eventbrite.com/cc/2026-polar-express-train-excursions-4830889'
PX = 'https://dennisondepot.org/events/polar-express/'
def rep1(s, a, b):
    assert s.count(a) == 1, a[:80]
    return s.replace(a, b)
def sec(start):
    i = o.find(start); assert i > 0, start
    # find matching </section> (sections are not nested here)
    j = o.find('</section>', i) + 10
    assert o[i+10:j].count('<section') == 0, start
    return o[i:j]

# ---------- top: kept verbatim (crumb, toggle, Rally's Train Explorer, Museum Verified certificate, panel, coloring book, passport) ----------
fb = o.find('<!-- /rtt-post: flip book sits outside the article styles -->')
cut = o.rfind('<div class="rtt-mp-adult">', 0, fb)
top = o[:cut]
top = rep1(top, 'Updated November 2, 2026 &middot; 16 min read', 'Updated December 8, 2026 &middot; 18 min read')
top = rep1(top, 'Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.', 'Hours and prices as the museum posts them, checked December 8, 2026. Confirm before you go.')
top = rep1(top, '<h2 data-say>I ride a train in my book, too!</h2><p data-say>In my book, I take my very first train ride to visit my grand-paw-rents, and Dad gives me a boost up the big train steps. At the Dennison depot,', '<h2 data-say>Take the depot home with you</h2><p data-say>At the Dennison depot,')
top = rep1(top, '<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL" target="_blank" rel="noopener">Get the book</a>', '')
for k in ['id="rtt-mode"', 'id="rtt-kids"', 'id="verified"', 'id="coloringbooks"', 'rtt-mu-pass']:
    assert k in top, k
ad = o.find('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')
assert o[cut:ad].count('rtt-s1') > 0  # flip book dropped (RULE ZERO)
kidcta = o[o.find('<div class="rtt-mp-kidcta">'):o.find('</div>', o.find('<div class="rtt-mp-kidcta">')) + 6]

def amxify(s):  # original sections, restyled inside the amx system
    return s.replace('<section class="rtt-mp-sec rtt-rv"', '<section class="rtt-mp-sec rtt-rv amx amx-kept"', 1)
s_story = amxify(sec('<section class="rtt-mp-sec rtt-rv" aria-labelledby="story">'))
s_video = amxify(sec('<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">'))
s_see = amxify(sec('<section class="rtt-mp-sec rtt-rv" aria-labelledby="see">'))
s_photos = amxify(sec('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">'))
i = o.find('<aside class="rtt-mp-unique rtt-rv"'); s_only = o[i:o.find('</aside>', i) + 8]
s_kids = amxify(sec('<section class="rtt-mp-sec rtt-rv" aria-labelledby="kids">'))
s_plan = amxify(sec('<section class="rtt-mp-sec rtt-rv" aria-labelledby="plan">'))
s_people = amxify(sec('<section class="rtt-mp-sec rtt-rv" aria-labelledby="people">'))
s_near = sec('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">')
s_events = sec('<section class="rtt-mp-sec rtt-rv" aria-labelledby="events">')  # replaced by the Christmas and calendar sections below
s_plan = s_plan.replace('Polar Express tickets go on sale to members first in spring, so watch the events page early.',
                        'Polar Express tickets go on sale to members first in spring (April 7 in 2026) and to everyone in August (August 4 in 2026), so watch the events page early.')

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
 '<li><a href="#christmas">Ohio&rsquo;s only Polar Express</a></li>'
 '<li><a href="#fares">Prime Time, Standard or Downtime</a></li>'
 '<li><a href="#story">The water stop that became Dreamsville, U.S.A.</a></li>'
 '<li><a href="#video">Video</a></li>'
 '<li><a href="#see">A depot, a train of exhibit cars and a town in miniature</a></li>'
 '<li><a href="#photos">Photos</a></li>'
 '<li><a href="#visit">A visit on an ordinary Tuesday</a></li>'
 '<li><a href="#year">The Dennison depot calendar</a></li>'
 '<li><a href="#kids">Dog tags, hobo satchels and a dining car to run</a></li>'
 '<li><a href="#plan">Plan your visit</a></li>'
 '<li><a href="#nearby">Nearby train museums</a></li>'
 '<li><a href="#faq">Questions families ask</a></li></ol></nav>')

# ---------- 1. Christmas ----------
left = [('Thu Dec 10', '6 pm Standard', '8 pm Downtime'), ('Fri Dec 11', '6 pm Prime Time', '8 pm Standard'),
        ('Sat Dec 12', '2 and 4 pm Standard', '6 and 8 pm Prime Time'), ('Sun Dec 13', '2 and 4 pm Standard', '6 pm Prime Time, 8 pm Downtime')]
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="amx-xmas-h"><h2 id="amx-xmas-h">Ohio&rsquo;s only Polar Express, from the canteen platform</h2>
<p>The same platform where volunteers once handed sandwiches through troop train windows is where pajama-clad families line up each December. The depot calls it Ohio&rsquo;s only Polar Express, the authentic ride sanctioned by Warner Bros. and Rail Events. Storytellers read Chris Van Allsburg&rsquo;s book aloud in decorated vintage coaches, elves lead songs and games, hot chocolate and cookies come around, and at the North Pole Santa&rsquo;s workshop glows outside the window. Nobody gets off: the train stops just long enough to collect Santa, who walks the cars and gives every child a bell from his reindeer&rsquo;s harness. The round trip is about 90 minutes.</p>
<div class="amx-show"><p><b>The last four days of 2026</b><span>December 10 to 13. Coach and Deluxe seats are sold on Eventbrite; First Class and private compartments only by phone at (740) 922-6776.</span></p><a class="amx-btn amx-btn--go" href="{EB}" target="_blank" rel="noopener" data-ke-skip data-no-rbo data-amx-book="polar">Find Coach or Deluxe seats{NT}</a></div>
<ol class="amx-list" role="list">''' + ''.join(f'<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>{d.split()[2]}</b><span>December</span></div><div class="amx-trip__b"><h3>{ {'Thu':'Thursday','Fri':'Friday','Sat':'Saturday','Sun':'Sunday'}[d.split()[0]] }</h3><p class="amx-trip__k">{a} &middot; {b}</p></div></li>' for d, a, b in left) + f'''</ol>
<p>On Friday at 6, Saturday at 2 or 6 and Sunday at 2 or 6, come early for the Elf Parade: about 45 minutes before departure the elves march out to board, and everyone on the platform gets to wave. Every elf is a local child who donates the time and the costume, and the storytellers are volunteers too.</p>
<div class="amx-show"><p><b>Our Dennison Polar Express page</b><span>All 2026 dates, the fare tiers and what is included, kept current through the season.</span></p><a class="amx-btn" href="/christmas-train-rides/ohio/polar-express-train-ride-dennison">See the ride page</a></div>
<h3 class="amx-h3" id="fares">Prime Time, Standard or Downtime</h3>
<p>Fares depend on two choices: which class you sit in and which departure you pick. Evening trains on Friday, Saturday and Sunday are Prime Time; the Thursday and Sunday 8 pm trains are the cheapest. Every ticket carries a non-refundable $4 fee, and everyone age 1 and older needs a seat.</p>
<div class="amx-tbl"><table><caption class="rtt-sr">Polar Express fares at the Dennison depot, 2026, per seat</caption><thead><tr><th scope="col">Departure tier</th><th scope="col">Coach</th><th scope="col">Deluxe</th><th scope="col">First Class</th><th scope="col">Which trains</th></tr></thead><tbody>
<tr><th scope="row">Prime Time</th><td>$65</td><td>$74</td><td>$85</td><td>Fri 6 pm, Sat 6 and 8 pm, Sun 6 pm</td></tr>
<tr><th scope="row">Standard</th><td>$60</td><td>$70</td><td>$80</td><td>Thu 6 pm, Fri 8 pm, Sat and Sun 2 and 4 pm</td></tr>
<tr><th scope="row">Downtime</th><td>$55</td><td>$66</td><td>$75</td><td>Thu 8 pm, Sun 8 pm</td></tr>
</tbody></table></div>
<ul class="amx-age" role="list"><li><b>Coach</b><span>Board from outside with the conductor&rsquo;s welcome; dress for cold or rain while you wait.</span></li><li><b>Deluxe</b><span>Indoor First Class Waiting Room, first to board, and an engineer&rsquo;s cap and wooden whistle for each child 1 to 12.</span></li><li><b>First Class</b><span>All of Deluxe plus tables or table trays and an extra treat on board. By phone only.</span></li><li><b>Private</b><span>A First Class compartment for up to 6 is $595 plus a $10 fee. Whole cars rent from $3,000 (28 seats) to $4,800 (72 seats).</span></li></ul>
<h3 class="amx-h3">Before the bell rings</h3>
<ul class="amx-dos" role="list"><li><b>Arrive an hour early.</b> Boarding starts 30 minutes before departure and the gates close 5 minutes before. Arrive at the posted time and you have missed the train, with no refund or exchange.</li><li><b>Tickets</b> were mailed from October; orders placed in the last week are held at Will Call. Check your packet for errors as soon as it arrives.</li><li><b>Sitting together</b> means buying every seat in one order with one payment. You cannot remove people or change the date later; adding someone depends on what is left.</li><li><b>Strollers</b> go to Stroller Parking by the depot; none are allowed in the depot or on the train. A baby carrier needs its own ticketed seat, since the period coaches have no seat belts.</li><li><b>Shoes:</b> skip slippers, heels, open toes, curly elf shoes and long scarves for boarding steps.</li><li><b>Wheelchairs:</b> the vintage cars are not ADA compliant and space is limited. Call (740) 922-6776 before you book.</li><li><b>Weather:</b> trains run in snow and rain with no cancellations or refunds unless the depot or the railroad cancels.</li><li><b>While you wait:</b> Polar Express gifts in the Whistle Stop shop and the Streetside Center across the street, photo spots like the Business Car observation deck and Bing&rsquo;s House, and the outdoor rolling stock. The depot suggests the Dennison Yard and Pangrazio&rsquo;s for dinner.</li></ul>
<p class="amx-note">Dates, times, fares, classes and policies from dennisondepot.org/events/polar-express, checked December 8, 2026. Members could buy from April 7, 2026 and the public from August 4. Seat availability changes by the hour; the Eventbrite page shows what is left. More choices: <a href="/blog/christmas-train-ride-ohio">every Christmas train ride in Ohio</a>.</p></section>'''

# ---------- 3. Booking: everyday visit ----------
visit = f'''<section class="rtt-mp-sec amx amx-cars" id="visit" aria-labelledby="amx-visit-h"><h2 id="amx-visit-h">A visit on an ordinary Tuesday</h2>
<p>Outside December the depot is a walk-through museum, open six days a week, and most families need an hour to an hour and a half. There is no time limit once you pay.</p>
<div class="amx-tbl"><table><caption class="rtt-sr">Dennison Railroad Depot Museum admission</caption><thead><tr><th scope="col">Visitor</th><th scope="col">Walk-in</th><th scope="col">Group of 20+</th><th scope="col">Member</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><th scope="row">Adult</th><td>$8</td><td>$7</td><td>Free</td><td>Seniors and students pay $6 walk-in</td></tr>
<tr><th scope="row">Child 7 to 17</th><td>$4</td><td>$4</td><td>Free</td><td>Every child gets a dog tag</td></tr>
<tr><th scope="row">Under 7</th><td>Free</td><td>Free</td><td>Free</td><td>Children&rsquo;s railroad car is theirs</td></tr>
<tr><th scope="row">Veteran</th><td>Free</td><td>Free</td><td>Free</td><td>The museum&rsquo;s thank you for their service</td></tr>
</tbody></table></div>
<ul class="amx-cal" role="list"><li><b>Tue to Fri</b><span>10 am to 5 pm</span></li><li><b>Saturday</b><span>11 am to 4 pm</span></li><li><b>Sunday</b><span>11 am to 3 pm</span></li><li><b>Closed</b><span>Mondays, Easter, July 4, Thanksgiving, December 24 to 26, December 31 and January 1</span></li></ul>
<p>Membership pays for itself in two visits for most families: a year of free admission, 15 percent off in the Whistle Stop shop, the first chance at Polar Express seats, guided tours on Wednesdays and Saturdays at 11 am from Memorial Day to Labor Day, the newsletter and an invitation to the gala. The rail-car wing has a ramp, but the converted coaches are narrow and some wheelchairs will not fit through; the depot rooms themselves have no steps.</p>
<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://dennisondepot.org/visit/" target="_blank" rel="noopener">Buy museum admission{NT}</a><a class="amx-btn" href="https://dennisondepot.org/support/membership/" target="_blank" rel="noopener">Membership{NT}</a></div>
<p class="amx-note">Hours, admission, accessibility and membership from dennisondepot.org/visit, checked December 8, 2026. Group rates as the museum listed them in October 2026.</p></section>'''

year = '''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="amx-year-h"><h2 id="amx-year-h">The Dennison depot calendar</h2>
<p>The museum warns that every event date is tentative until it is posted. Here is how 2026 ran, which is the best guide to 2027.</p>
<ul class="amx-cal" role="list"><li><b>April</b><span>Day of Giving (April 6), Polar Express member sale (April 7), the 250 Buckeye Train &amp; Transportation Celebration (April 25 and 26)</span></li><li><b>May</b><span>Homeschool Day; the Dennison Railroad Festival, held since 1980 (May 29 to 31); an all-day excursion to the Newark Strawberry Festival (May 30 and 31)</span></li><li><b>June</b><span>Homefront to Warfront, with the WWII canteen brought to life (June 19 and 20)</span></li><li><b>October</b><span>Falliday Collection train rides (October 17 and 18), with open-air cars for the leaves</span></li><li><b>November</b><span>Ice rink opens (13th), Candy Cane Cove lighting (18th), Light Up Dennison parade (20th), Free Museum Community Day with the Christkindlmarket and Holiday Gift Shops Open House (22nd)</span></li><li><b>December</b><span>The Polar Express, December 3 to 6 and 10 to 13</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">A heads-up before Dennison seats go</h3><p>Choose what you want to hear about. We watch the depot&rsquo;s events page and email you once when sales open.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="polar-2027" checked><span>The Polar Express 2027 public sale</span></label><label><input type="checkbox" name="s" value="falliday-2027"><span>Falliday train rides 2027</span></label><label><input type="checkbox" name="s" value="excursion-2027"><span>Spring and summer excursions 2027</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Keep me posted</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This reminder comes from Rally Takes the Train, not from the museum. Leave any time with one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form>
<p class="amx-note">From dennisondepot.org/events, checked December 8, 2026.</p></section>'''

share = '''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><div><h2 id="amx-share-h">Riding with grandparents or cousins?</h2><p>Send them the Polar Express fare tiers, the arrive-early rule and the museum hours in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + \
 ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms","email") else ""} href="#">{l}</a>' for k, l in
   [('sms','Text'),('whatsapp','WhatsApp'),('facebook','Facebook'),('pinterest','Pinterest'),('email','Email'),('x','X'),('threads','Threads'),('bluesky','Bluesky'),('reddit','Reddit')]) + '</div></div></aside>'

# ---------- kept tail ----------
re_ = o.find('<div class="rtt-route-more">')
cs = o.find('<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">')
more = o[re_:cs]; claim = o[cs:o.find('</div>', cs) + 6]
ss = o.find('<details class="rtt-post__box rtt-mu-src">'); se = o.find('</details>', ss) + 10
src = o[ss:se]
add = ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}<span class="rtt-sr"> (opens in a new tab)</span></a></li>' for u, t in [
 (PX, 'The Polar Express at the Dennison Depot, 2026 dates, fares and policies'), ('https://dennisondepot.org/visit/', 'Visit: hours, admission, directions and museum FAQs'),
 ('https://dennisondepot.org/events/', 'Dennison Railroad Depot Museum events'), (EB, 'Polar Express 2026 tickets on Eventbrite')])
assert src.count('</ul>') == 1
src = src.replace('</ul>', add + '</ul>')
src = re.sub(r'Everything on this page comes from[^<]*', 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia. Polar Express, hours and events checked December 8, 2026; the museum reviewed the page on October 22, 2026.', src, count=1)

# ---------- FAQ: museum-reviewed answers kept, dated ones refreshed, Polar Express ones added ----------
fs = o.find('<h2 id="faq">'); fe = o.find('<nav class="rtt-route-crumb"')
of = [(m.group(2), m.group(3)) for m in re.finditer(r'<details id="(faq-\d+)"><summary>(.*?)</summary>(.*?)</details>', o[fs:fe], re.S)]
assert len(of) == 20
of[2] = (of[2][0], '<p>Yes. The Polar Express Train Ride runs from the depot on December 3 to 6 and 10 to 13, 2026, about 90 minutes round trip, with Thursday and Friday trains at 6 and 8 pm and weekend trains at 2, 4, 6 and 8 pm. Coach and Deluxe seats are sold on Eventbrite and First Class by phone at (740) 922-6776. Email polarexpress@dennisondepot.org with questions.</p>')
of[3] = (of[3][0], '<p>Right now, The Polar Express through December 13, 2026. Through the year the museum has run a Day of Giving in April, Homeschool Day and the Dennison Railroad Festival in May, Homefront to Warfront in June, Falliday Collection Train Rides in October and a Free Museum Community Day in November, when the village adds an ice rink, Candy Cane Cove and a Christmas parade. The museum says all dates are tentative.</p>')
new = [
 ('How much are Polar Express tickets in Dennison, Ohio?', '<p>In 2026, Coach seats are $55 to $65, Deluxe $66 to $74 and First Class $75 to $85, depending on whether the train is a Downtime, Standard or Prime Time departure, plus a $4 ticket fee. A private First Class compartment for up to 6 is $595 plus a $10 fee. Everyone age 1 and up needs a seat.</p>'),
 ('What is the difference between Coach, Deluxe and First Class on the Dennison Polar Express?', '<p>Coach riders board from outside. Deluxe and First Class riders wait in the heated First Class Waiting Room, board first and each child 1 to 12 gets an engineer&rsquo;s cap and a wooden whistle. First Class adds tables or table trays and another treat on board.</p>'),
 ('How early should I arrive for the Dennison Polar Express?', '<p>An hour before departure. Boarding begins 30 minutes ahead and the gates close 5 minutes before the train leaves, and the depot does not refund or exchange tickets for anyone who misses it. Allow extra time to park and to pick up Will Call tickets.</p>'),
 ('Can I bring a stroller or car seat on the Polar Express in Dennison?', '<p>Strollers stay in Stroller Parking by the depot; they are not allowed in the depot or on the train. Baby carriers are allowed only if you buy a seat for them, because the period coaches have no seat belts.</p>'),
 ('Is the Dennison Polar Express wheelchair accessible?', '<p>Only in a limited way. The vintage cars are not ADA compliant and can take only a few wheelchairs, so call (740) 922-6776 before booking and mention walking difficulty or special needs when you order.</p>'),
 ('Can I get a refund on Dennison Polar Express tickets?', '<p>No. Sales are final, the $4 fee is non-refundable, and trains run in snow or rain. Refunds are given only if the depot or the railroad cancels the trip. You also cannot change the date or remove people from an order once it is placed.</p>')]
faq = of + new
N = len(faq)
faqh = (f'<h2 id="faq">Dennison Railroad Depot Museum: <em>{N} questions answered</em></h2><div class="rtt-post__faq">' +
        ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary>{a}</details>' for i, (q, a) in enumerate(faq)) + '</div>')
cr_s = o.find('<nav class="rtt-route-crumb"'); crumb = o[cr_s:o.find('</nav>', cr_s) + 6]

# ---------- JSON-LD ----------
ls = o.find('<script type="application/ld+json">'); le = o.find('</script>', ls)
g = json.loads(o[ls + len('<script type="application/ld+json">'):le].replace('<\\/', '</'))
def txt(h): return re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', h))).strip()
drop = {n['@id'] for n in g['@graph'] if n.get('@type') == 'Event' and 'polar-express' in n.get('@id', '')}
g['@graph'] = [n for n in g['@graph'] if n.get('@id') not in drop]
def scrub(x):
    if isinstance(x, dict): return {k: scrub(v) for k, v in x.items() if not (isinstance(v, dict) and v.get('@id') in drop)}
    if isinstance(x, list): return [scrub(v) for v in x if not (isinstance(v, dict) and v.get('@id') in drop)]
    return x
g = scrub(g)
fares = [('Coach, Prime Time', 65), ('Deluxe, Prime Time', 74), ('First Class, Prime Time', 85), ('Coach, Standard', 60), ('Deluxe, Standard', 70), ('First Class, Standard', 80), ('Coach, Downtime', 55), ('Deluxe, Downtime', 66), ('First Class, Downtime', 75)]
for n in g['@graph']:
    t = n.get('@type')
    if t == 'Event': n['@type'] = 'ExhibitionEvent'
    if t == 'FAQPage':
        n['mainEntity'] = [{"@type": "Question", "@id": f"{PAGE}#faq-{i+1}", "url": f"{PAGE}#faq-{i+1}", "name": txt(q), "answerCount": 1,
            "acceptedAnswer": {"@type": "Answer", "url": f"{PAGE}#faq-{i+1}", "text": txt(a)}} for i, (q, a) in enumerate(faq)]
    elif isinstance(t, list) and 'Museum' in t:
        n['priceRange'] = '$4 to $8'
        n['telephone'] = '+1-740-922-6776'
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Tuesday", "https://schema.org/Wednesday", "https://schema.org/Thursday", "https://schema.org/Friday"], "opens": "10:00", "closes": "17:00"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": "https://schema.org/Saturday", "opens": "11:00", "closes": "16:00"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": "https://schema.org/Sunday", "opens": "11:00", "closes": "15:00"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": k, "value": v, "unitCode": "USD"} for k, v in
            [('Adult admission', 8), ('Senior or student admission', 6), ('Child 7 to 17 admission', 4), ('Child under 7 admission', 0), ('Veteran admission', 0)]]
    elif t in ('WebPage', 'BlogPosting'):
        n['dateModified'] = '2026-12-08'
        if 'lastReviewed' in n: n['lastReviewed'] = '2026-12-08'
mus = PAGE + '#museum'
g['@graph'].append({"@type": "TouristTrip", "@id": PAGE + "#polar-express", "name": "THE POLAR EXPRESS Train Ride at the Dennison Depot",
  "description": "About 90 minutes round trip from the Dennison Railroad Depot Museum in vintage coaches, with the story read aloud, elves, hot chocolate and cookies, and Santa boarding at the North Pole. December 3 to 6 and 10 to 13, 2026.",
  "touristType": ["Families"], "provider": {"@id": mus},
  "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": {"@type": "Place", "name": "Dennison Railroad Depot Museum", "address": "400 Center Street, Dennison, OH 44621"}}]},
  "offers": [{"@type": "Offer", "name": k, "price": v, "priceCurrency": "USD", "url": PX, "validThrough": "2026-12-13"} for k, v in fares]})
assert not any(x.get('@type') == 'Event' for x in g['@graph'])
assert 'polar-express-2026-12' not in json.dumps(g)
ld = '<script type="application/ld+json">' + json.dumps(g, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
cs_ = am.find('<link rel="preconnect" href="https://fonts.googleapis.com">'); ce = am.find('<script id="amx-js">')
amcss = am[cs_:ce]
js = am[ce:am.find('</script>', ce) + 9]
reps = [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
        'NAMES={"polar-2027":"The Polar Express 2027, Dennison","falliday-2027":"Falliday train rides 2027","excursion-2027":"Dennison excursions 2027"}'),
 ('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"',
  'var U="https://www.rallytakesthetrain.com/museums/dennison-railroad-depot-museum-ohio",T="Dennison Railroad Depot Museum: Polar Express fares, hours and the WWII canteen story"'),
 ('museum:"arkansas-missouri"', 'museum:"dennison-depot"'), ('item_id:"arkansas-missouri"', 'item_id:"dennison-depot"'),
 ('city:"Springdale"', 'city:"Dennison"'), ('b.set("city","Springdale")', 'b.set("city","Dennison")'),
 ('state:"Arkansas"', 'state:"Ohio"'), ('b.set("gate_version","amx-1")', 'b.set("gate_version","dennison-amx-1")'),
 ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","oh-dennison")'), ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Dennison Railroad Depot Museum")'),
 ('b.set("town","Springdale")', 'b.set("town","Dennison")'), ('b.set("state","Arkansas")', 'b.set("state","Ohio")'),
 ('ride:"ar-springdale"', 'ride:"oh-dennison"'), ('encodeURIComponent("The trips, cars and fares for the A&M train: ")', 'encodeURIComponent("Dennison Polar Express fares and museum hours: ")')]
for a, b in reps:
    assert js.count(a) >= 1, a; js = js.replace(a, b)
assert 'Springdale' not in js and 'arkansas' not in js.lower()
extra = '''<style id="dennison-amx-extra">
.rtt-post.rtt-post.amx-page .amx-kept>h2,.rtt-post.rtt-post.amx-page .rtt-mp-unique h2{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%!important;font-weight:800!important;font-size:clamp(30px,4.8vw,42px)!important;line-height:1.02!important;color:var(--ink)!important;padding-top:18px!important;border-top:6px solid var(--red)}
.rtt-post.rtt-post.amx-page .amx-kept h3{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%!important;font-weight:800!important}
.rtt-post.rtt-post.amx-page .rtt-mp-unique{border-radius:3px!important;border:2px solid var(--ink)!important;background:var(--tint)!important}
.amx-page .rtt-mp-claim{border-radius:3px!important;border:2px solid var(--ink)!important;background:var(--tint)!important}
.amx-page .rtt-route-more{border-top:6px solid var(--red)}
.amx-page .rtt-mp-kidcta{border-radius:3px!important}
.rtt-post.rtt-post .amx-page>h2#faq,.rtt-post.rtt-post.amx-page>h2#faq{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%!important;font-weight:800!important}
.rtt-post.rtt-post .amx .amx-h3[id]{scroll-margin-top:80px}
.rtt-post.rtt-post.amx-page #visit .amx-trip__act{margin-top:14px}
</style>'''
xs = o.find('<section class="rtt-xl"'); xl = o[o.rfind('<style', 0, xs):]
assert xl.count('<section class="rtt-xl"') == 1

A = '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">'
body = (top + A + toc + kidcta + xmas + s_story + s_video + s_see + s_photos + s_only + visit + year + s_kids + s_plan + s_people + s_near + share + more + claim + src + faqh + crumb + ld + '</div>' + amcss + extra + js + '\n' + xl)
nold = body.replace(ld, '')
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', 'barnesandnoble', 'rallytakesthetrain.com/coloring-pages']:
    assert bad not in nold, bad
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', '', body)
vis = re.sub(r'<!--[\s\S]*?-->', '', vis)
vis = H.unescape(re.sub(r'<[^>]+>', ' ', vis))
for bad in ['—', '–', 'magical', 'Magical']:
    assert bad not in vis, (bad, vis[max(0, vis.find(bad)-80):vis.find(bad)+40])
mine = H.unescape(re.sub(r'<[^>]+>', ' ', xmas + visit + year + share))
assert '!' not in mine
open(W + 'body.html', 'w').write(body)
print('ok', len(body), 'faq', N, 'words', len(vis.split()), 'excl in page', vis.count('!'))
