# Sugar Express (Clewiston, Florida): the Dec 9 2026 pass to the Colebrookdale standard, as find and replace edits on
# the stored post body (sugar-express-clewiston-florida.prev.html). Every replacement must match exactly the given
# number of times; rerunning this on the old body gives sugar-express-clewiston-florida.html.
# Facts: sugarexpress.com (schedule, Santa Express Clewiston and Sebring, U.S. Sugar 148 history, route map, FAQ, the
# No. 1504 news post), the Sugar Express FareHarbor items and calendars (fares scraped from one availability per item,
# Dec 9 2026), and the State Archives of Florida (Florida Memory item 26696, the first train into Key West).
import sys
SRC = sys.argv[1] if len(sys.argv) > 1 else '/tmp/sugar-express-clewiston-florida/prev.html'
OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp/sugar-express-clewiston-florida/new.html'
PUB = sys.argv[3] if len(sys.argv) > 3 else '2026-12-09T00:20:00-08:00'
src = open(SRC).read(); s = src
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:120]); s = s.replace(a, b)
FH = 'https://fareharbor.com/embeds/book/sugarexpress/items/{}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
CAL = 'https://fareharbor.com/embeds/book/sugarexpress/items/{}/calendar/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
CAL12 = 'https://fareharbor.com/embeds/book/sugarexpress/items/{}/calendar/2026/12/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
ATTR = 'target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
def go(pk, key, label='See live pricing', cls='amx-btn amx-btn--go'):
    return f'<a class="{cls}" href="{FH.format(pk)}" {ATTR} data-amx-book="{key}">{label}{NT}</a>'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'

# header date
rep('Updated December 8, 2026 &middot;', 'Updated December 9, 2026 &middot;')

# ---- Christmas section
rep('read from the railroad&rsquo;s schedule page and its FareHarbor calendar on December 8, 2026.',
    'read from the railroad&rsquo;s schedule page and its FareHarbor calendar on December 9, 2026.')
# the Santa-at-the-window photo now leads the page (MUSEUM_HERO); it is not repeated here
rep('<figure class="amx-ph"><img src="https://sugarexpress.com/wp-content/uploads/sites/8537/2026/04/florida-santa-train-ride.jpg?w=1200" width="1200" height="809" alt="Santa in his red suit leaning out of a silver passenger car window and waving as the train runs behind a steam engine" loading="lazy" decoding="async"><figcaption>Santa waving from a coach window on the Santa Express. <span>Photo: Sugar Express</span></figcaption></figure>\n', '')
# Clewiston card: projected price, See live pricing to the item, the ride page link names the train
rep(f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{CAL12.format(694159)}" {ATTR} data-amx-book="clew">See every Clewiston seat{NT}</a><a class="amx-btn" href="/christmas-train-rides/florida/santa-express-clewiston">Our Clewiston Santa guide</a></div>',
    '<p class="amx-trip__fare"><b>$50 to $105</b> projected price a seat ($60 adults and $50 ages 4 to 14 in a Deluxe Coach; a Palmdale family table for four is $340). Select the button below to see live pricing.</p>'
    f'<div class="amx-trip__act">{go(694159, "clew")}<a class="amx-link" href="/christmas-train-rides/florida/santa-express-clewiston">Santa Express in Clewiston: our full guide</a></div>')
rep(f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{CAL12.format(694143)}" {ATTR} data-amx-book="seb">See every Sebring seat{NT}</a><a class="amx-btn" href="/christmas-train-rides/florida/santa-express-sebring">Our Sebring Santa guide</a></div>',
    '<p class="amx-trip__fare"><b>$50 to $105</b> projected price a seat, the same fares as Clewiston. Select the button below to see live pricing.</p>'
    f'<div class="amx-trip__act">{go(694143, "seb")}<a class="amx-link" href="/christmas-train-rides/florida/santa-express-sebring">Santa Express in Sebring: our full guide</a></div>')
rep('<h3 class="amx-h3">Santa Express seats and prices</h3>', '<h3 class="amx-h3" id="fares">Santa Express seats and prices</h3>')
rep('<caption class="rtt-sr">Santa Express fares by car, as posted December 8, 2026</caption>',
    '<caption class="rtt-sr">Santa Express fares by car, checked on FareHarbor December 9, 2026</caption>')
rep('The fare list has no separate line for children under 4; email <a href="mailto:contact@sugarexpress.com">contact@sugarexpress.com</a> before you book if you are bringing a lap baby.</p>',
    'The Santa Express fare list has no line for children under 4 (every other trip lists lap riders 3 and under); email <a href="mailto:contact@sugarexpress.com">contact@sugarexpress.com</a> before you book if you are bringing a lap baby. These are projected prices: the booking page has the live ones, and the <a href="/christmas-train-rides/florida/santa-express-clewiston">Santa Express in Clewiston</a> and <a href="/christmas-train-rides/florida/santa-express-sebring">Santa Express in Sebring</a> guides have every date and time.</p>')
# the short disclosure; refunds move to Before you go
rep('<p class="amx-note">Dates, times, power and fares from sugarexpress.com (schedule, Santa Express Clewiston and Sebring pages) and the Sugar Express FareHarbor calendars, checked December 8, 2026. Refunds are only possible more than 30 days out, carry a 25% service charge and depend on a waitlist, so pick your date with care. More Santa trains around the state are in our <a href="/christmas-train-rides/florida">Florida Christmas train rides</a> list.</p>',
    DISC)

# ---- history: the first train into Key West (State Archives of Florida); a Facebook-only claim is cut
rep('The Labor Day Hurricane of 1935 wrecked long stretches of the viaducts between the islands, and with the Depression on, the line never ran again.</p>',
    'The line was new when No. 148 arrived: the first train reached Key West on January 22, 1912, with Henry Flagler aboard, and crowds and Mayor Joseph Fogarty met him there, a scene the State Archives of Florida keeps in its photograph collection. Flagler died the next year. The Labor Day Hurricane of 1935 wrecked long stretches of the viaducts between the islands, and with the Depression on, the line never ran again.</p>')
rep('and the railroad bills itself as Florida&rsquo;s only mainline excursion railroad; its Facebook page calls it the state&rsquo;s only steam-powered passenger excursion train.',
    'and the railroad bills itself as Florida&rsquo;s only mainline excursion railroad.')

# ---- other trips: projected prices, See live pricing to each trip's own item
rep('Dates come from the 2026 to 2027 schedule as posted on December 8, 2026; it runs through May.',
    'Dates come from the 2026 to 2027 schedule and the FareHarbor calendars, checked December 9, 2026; the season runs through May.')
rep(f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{CAL.format(694113)}" {ATTR} data-amx-book="lpl">Book Lake Placid Limited{NT}</a>',
    '<p class="amx-trip__fare"><b>$85 to $212</b> projected price a seat (a Palmdale table for four is $620). Select the button below to see live pricing.</p>'
    f'<div class="amx-trip__act">{go(694113, "lpl")}')
rep(f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{CAL.format(752312)}" {ATTR} data-amx-book="ice">Book Ice Cream Train{NT}</a></div>',
    '<p class="amx-trip__fare"><b>$55 to $105</b> projected price a seat (a Palmdale table for four is $320; lap riders 3 and under have their own line). Select the button below to see live pricing.</p>'
    f'<div class="amx-trip__act">{go(752312, "ice")}</div>')
rep('<p class="amx-trip__k">Valentine&rsquo;s Brunch February 13, 2027, 11 am; Sunday Brunch May 16, 2027; diesel, toward Palmdale and Fisheating Creek</p>',
    '<p class="amx-trip__k">Valentine&rsquo;s Brunch February 13, 2027, 11 am; Sunday Brunch May 16, 2027, 1 pm; diesel, toward Palmdale and Fisheating Creek</p>')
rep(f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{CAL.format(752326)}" {ATTR} data-amx-book="val">Book Valentine&rsquo;s Brunch{NT}</a><a class="amx-btn" href="{CAL.format(752319)}" {ATTR} data-amx-book="brunch">Book Sunday Brunch{NT}</a></div>',
    '<p class="amx-trip__fare">Valentine&rsquo;s Brunch <b>$85 to $212</b> a seat, Sunday Brunch <b>$55 to $125</b>; projected prices. Select a button below to see live pricing.</p>'
    f'<div class="amx-trip__act">{go(752326, "val", "Valentine&rsquo;s Brunch")}{go(752319, "brunch", "Sunday Brunch", "amx-btn")}</div>')
rep('<div class="amx-trip__n"><b>2</b><span>hours, steam</span></div><div class="amx-trip__b"><h3>Sugar Fest trains</h3>',
    '<div class="amx-trip__n"><b>1.5</b><span>hours, steam</span></div><div class="amx-trip__b"><h3>Sugar Fest trains</h3>')
rep('The Spritzer is the grown-up evening run; the Saturday trains, which the railroad calls the family-friendly Sugar Fest Local, run about an hour and a half.</p>',
    'The Spritzer is the grown-up evening run; the Saturday trains, which the railroad calls the family-friendly Sugar Fest Local, have one fare for ages 4 and up. Both run about an hour and a half.</p>')
rep(f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{CAL.format(694142)}" {ATTR} data-amx-book="fest">Book Sugar Fest trains{NT}</a></div>',
    '<p class="amx-trip__fare">Sugar Fest Local <b>$50</b> a seat, ages 4 and up (lap riders 3 and under have their own line); Spritzer <b>$55 to $105</b>. Projected prices; select the button below to see live pricing.</p>'
    f'<div class="amx-trip__act">{go(694142, "fest")}</div>')
rep('A longer run north to Archbold. The schedule lists it, but no booking page was posted when we checked, so watch the schedule page.',
    'A longer run north to Archbold. The schedule lists it, but FareHarbor had no booking page for it when we checked on December 9, 2026, so watch the schedule page.')
rep('<h3>Rum Train, New Year Meteor and Sunset &amp; Suds</h3><p class="amx-trip__k">New Year Moore Haven Meteor January 2, 2027, 4 pm, steam; Rum Train April 10, 2027, 5 pm</p><p>Adults-only evening trips. The New Year train runs behind No. 148 from Clewiston to Moore Haven and back. Sunset &amp; Suds is a late-afternoon happy hour run; it had no 2027 date when we checked.</p>',
    '<h3>Rum Train, New Year Meteor and Sunset &amp; Suds</h3><p class="amx-trip__k">New Year Moore Haven Meteor January 2, 2027, 4 pm, steam; Sunset &amp; Suds January 22, 2027, 4 pm, and April 23, 2027, 5 pm; Rum Train April 10, 2027, 5 pm</p><p>Adults-only evening trips. The New Year train runs behind No. 148 from Clewiston to Moore Haven and back. Sunset &amp; Suds is a late-afternoon happy hour run; its two 2027 dates are on FareHarbor, though the printed schedule does not list them yet.</p>'
    '<p class="amx-trip__fare"><b>$55 to $105</b> projected price a seat on all three (a Palmdale table for four is $320). Select a button below to see live pricing.</p>')
rep(f'<div class="amx-trip__act"><a class="amx-btn" href="{CAL.format(752324)}" {ATTR} data-amx-book="ny">Book New Year Meteor{NT}</a><a class="amx-btn" href="{CAL.format(752316)}" {ATTR} data-amx-book="rum">Book Rum Train{NT}</a></div>',
    f'<div class="amx-trip__act">{go(752324, "ny", "New Year Meteor")}{go(694058, "suds", "Sunset &amp; Suds", "amx-btn")}{go(752316, "rum", "Rum Train", "amx-btn")}</div>')
# one disclosure after the trips' buttons
rep('<a class="amx-link" href="https://sugarexpress.com/train-rides/group-sales/" target="_blank" rel="noopener">Group sales form<span class="rtt-sr"> (opens in a new tab)</span></a>.</p></section>',
    '<a class="amx-link" href="https://sugarexpress.com/train-rides/group-sales/" target="_blank" rel="noopener">Group sales form<span class="rtt-sr"> (opens in a new tab)</span></a>.</p>' + DISC + '</section>')

# ---- cars and fares
rep('<h3 class="amx-h3">What each seat costs on the other trips</h3>', '<h3 class="amx-h3" id="fares-trips">What each seat costs on the other trips</h3>')
rep('<caption class="rtt-sr">Sugar Express fares per seat by trip type, as posted December 8, 2026</caption>',
    '<caption class="rtt-sr">Sugar Express fares per seat by trip type, checked on FareHarbor December 9, 2026</caption>')
rep('<p>&ldquo;2-hour trips&rdquo; means the Ice Cream Train, the Rum Train, the New Year Meteor and the Sugar Fest trains. No separate senior fare is posted for any trip; fares go by car, not by age, except on the Santa Express. Ask the railroad by email whether any discount applies before you book.</p>',
    '<p>&ldquo;2-hour trips&rdquo; means the Ice Cream Train, the Rum Train, the New Year Meteor, Sunset &amp; Suds and the Sugar Fest Spritzer. The Saturday Sugar Fest Local has a single fare, $50 for ages 4 and up. Every trip except the Santa Express lists lap riders 3 and under on its booking page. No separate senior fare is posted for any trip; fares go by car, not by age, except on the Santa Express. Ask the railroad by email whether any discount applies before you book.</p>')
rep('<p class="amx-note">Car histories from the railroad&rsquo;s Tour Our Train page; fares from each trip page on sugarexpress.com, read December 8, 2026. FareHarbor shows the final price at checkout.</p>',
    '<p class="amx-note">Car histories from the railroad&rsquo;s Tour Our Train page; fares from each trip&rsquo;s FareHarbor booking page, checked December 9, 2026. They are projected prices: the booking page has the live ones.</p>')

# ---- calendar
rep('<b>January</b><span>New Year Moore Haven Meteor, Archbold Arrow, Lake Placid Limited</span>',
    '<b>January</b><span>New Year Moore Haven Meteor, Archbold Arrow, Sunset &amp; Suds, Lake Placid Limited</span>')
rep('<b>April and May</b><span>Ice Cream and Rum Trains, more Lake Placid Limiteds, a May Sunday Brunch</span>',
    '<b>April and May</b><span>Ice Cream and Rum Trains, Sunset &amp; Suds, more Lake Placid Limiteds, a May Sunday Brunch</span>')

# ---- before you go: refunds (moved from the Christmas note)
rep('<li><b>Food is fine.</b> Bring snacks and drinks; on-board sales are card only.</li>',
    '<li><b>Refunds are limited.</b> Refunds are only possible more than 30 days out, carry a 25% service charge and depend on a waitlist, so pick your date with care.</li><li><b>Food is fine.</b> Bring snacks and drinks; on-board sales are card only.</li>')
rep('Two-hour trips from $55, the Lake Placid Limited from $85 (posted December 8, 2026)</dd>',
    'Two-hour trips from $55, the Lake Placid Limited from $85 (checked December 9, 2026)</dd>')
rep('<dd>Santa Express (Clewiston and Sebring), New Year Moore Haven Meteor, Archbold Arrow, Valentine&rsquo;s Brunch Train, Ice Cream Train, Sugar Fest trains, Rum Train</dd>',
    '<dd>Santa Express (Clewiston and Sebring), New Year Moore Haven Meteor, Archbold Arrow, Sunset &amp; Suds, Valentine&rsquo;s Brunch Train, Ice Cream Train, Sugar Fest trains, Rum Train</dd>')
rep('Fares and policies as the railroad posts them, checked December 8, 2026.', 'Fares and policies as the railroad posts them, checked December 9, 2026.')

# ---- sources
rep(f'<li><a href="{CAL12.format(694159)}" {ATTR}>Sugar Express on FareHarbor{NT}</a></li></ul>',
    f'<li><a href="https://sugarexpress.com/news/us-sugar-donates-historic-steam-locomotive-no-1504-to-tennessee-valley-railroad-museum/" target="_blank" rel="noopener">Sugar Express: U.S. Sugar donates No. 1504 to the Tennessee Valley Railroad Museum{NT}</a></li>'
    f'<li><a href="https://www.floridamemory.com/items/show/26696" target="_blank" rel="noopener">State Archives of Florida, Florida Memory: Crowds greet arrival of Henry Flagler and the first train, Key West, January 22, 1912{NT}</a></li>'
    f'<li><a href="{CAL12.format(694159)}" {ATTR}>Sugar Express on FareHarbor{NT}</a></li></ul>')
rep('<p>Dates, fares, policies and history come from the railroad&rsquo;s own website, its FareHarbor booking calendars and its social pages, read December 8, 2026, with some background first gathered from Wikipedia. Photos are the railroad&rsquo;s own, from sugarexpress.com.</p>',
    '<p>Dates, fares, policies and history come from the railroad&rsquo;s own website and its FareHarbor booking pages and calendars, checked December 9, 2026; the first train into Key West from the State Archives of Florida. Photos are the railroad&rsquo;s own, from sugarexpress.com.</p>')

# ---- FAQ (the visible answers and the FAQPage text in the structured data)
rep('In 2026 the remaining dates are December 11, 12, 13, 22 and 23 from Clewiston and December 18, 19 and 20 from Sebring, at 10 am, 1 pm and 4 pm (Clewiston has no 10 am train on December 11, 22 and 23). See our <a href="/christmas-train-rides/florida/santa-express-clewiston">Clewiston Santa Express guide</a>.</p>',
    'In 2026 the remaining dates are December 11, 12, 13, 22 and 23 from Clewiston and December 18, 19 and 20 from Sebring, at 10 am, 1 pm and 4 pm (Clewiston has no 10 am train on December 11, 22 and 23). Our guides to the <a href="/christmas-train-rides/florida/santa-express-clewiston">Santa Express in Clewiston</a> and the <a href="/christmas-train-rides/florida/santa-express-sebring">Santa Express in Sebring</a> have every time.</p>')
rep('and the private car is $1,800. Prices as posted December 8, 2026.</p></details>',
    'and the private car is $1,800. Prices checked December 9, 2026; the <a href="#fares">fare table</a> has every car.</p></details>')
rep('and the private car is $1,800. Prices as posted December 8, 2026."',
    'and the private car is $1,800. Prices checked December 9, 2026."')
rep('Email contact@sugarexpress.com to ask whether any discount applies.</p></details>',
    'Email contact@sugarexpress.com to ask whether any discount applies. The <a href="#fares">Santa Express fares</a> and the <a href="#fares-trips">fares for every other trip</a> are in this guide.</p></details>')
assert s.count('the Archbold Arrow (January 16), Lake Placid Limiteds') == 2
s = s.replace('the Archbold Arrow (January 16), Lake Placid Limiteds', 'the Archbold Arrow (January 16), Sunset &amp; Suds (January 22 and April 23), Lake Placid Limiteds', 1)  # the visible answer
s = s.replace('the Archbold Arrow (January 16), Lake Placid Limiteds', 'the Archbold Arrow (January 16), Sunset & Suds (January 22 and April 23), Lake Placid Limiteds', 1)  # FAQPage text
rep('the Sugar Fest trains about an hour and a half to two hours,', 'the Sugar Fest trains about an hour and a half,', 2)
rep('Fares start at $85 for the open-air car.</p></details>', 'Fares start at $85 for the open-air car; the <a href="#fares-trips">fare table</a> has every seat.</p></details>')

# ---- structured data: published now (playbook step 10)
rep('"datePublished": "2026-10-19"', f'"datePublished": "{PUB}"')
rep('"datePublished": "2026-10-19T08:00:00-07:00"', f'"datePublished": "{PUB}"')
rep('"dateModified": "2026-12-08"', f'"dateModified": "{PUB}"', 2)

# ---- contrast: the breadcrumb's current page (axe, Dec 9; it sits outside .amx-page)
rep('.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}\n</style>',
    '.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}\n.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}\n</style>')

for bad in ('—', '–', '&mdash;', '&ndash;', 'magical', 'Magical'):
    assert bad not in s.replace(src, ''), bad
open(OUT, 'w').write(s)
print(len(src), len(s))
