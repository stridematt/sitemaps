# Page-level copy for the NYC page, in Matt and Kelsey's voice.
# Facts come only from the page's own checked cards. No invented visits, quotes or kids' details.
EV = "/christmas-events/"

def a(slug, text):
    return f'<a href="{EV}{slug}">{text}</a>'

LEDE = (
    '<p class="rtt-post__lede" data-own>'
    "We’re Matt and Kelsey Cecil, and December is our favorite month to get out of the house. "
    "We love Christmas events with our kids, big outings with our extended family, and a date night for just the two of us. "
    "So we researched every Christmas event in New York City we could find for 2026 and kept the ones worth the trip: "
    f"Santa visits, tree lightings, the Rockettes, the free {a('new-york-transit-museum-holiday-train-show-at-grand-central-ny', 'Holiday Train Show at Grand Central')}, "
    f"skating under the tree at {a('the-rink-at-rockefeller-center-ice-skating-new-york-ny', 'Rockefeller Center')} and a long list of free things to do. "
    "We check every date, time and price on the organizer’s own website, and every listing links straight there."
    "</p>"
)

WHO = (
    '<section class="rtt-how rtt-how--own" data-own aria-labelledby="rtt-how-h">'
    '<ul class="rtt-how__who">'
    "<li><strong>With our kids:</strong> we look for Santa, trains and anything short enough to finish before nap time. "
    f"Start with the free {a('new-york-transit-museum-holiday-train-show-at-grand-central-ny', 'Holiday Train Show at Grand Central')}, "
    f"free photos with Santa at {a('here-comes-santa-new-york-ny', 'Here Comes Santa')} at Hudson Yards on weekday evenings, "
    f"and the Sunday {a('holiday-nostalgia-rides-new-york-ny', 'Holiday Nostalgia Rides')} on 1930s subway cars for the price of a subway fare.</li>"
    "<li><strong>With the whole family:</strong> when grandparents, aunts and cousins come along, we pick things every age enjoys. "
    f"The free {a('30th-annual-central-park-holiday-lighting-at-the-dana-discovery-new-york-ny', 'Central Park Holiday Lighting')} on December 3 has Santa, carols and hot cocoa, "
    f"the {a('christmas-spectacular-starring-the-radio-city-rockettes-new-york-ny', 'Christmas Spectacular')} runs 90 minutes with no intermission, "
    f"and {a('george-balanchines-the-nutcracker-new-york-ny', 'The Nutcracker')} at Lincoln Center is the classic for ages 5 and up.</li>"
    "<li><strong>Just the two of us:</strong> for a Christmas date night in New York, "
    f"skate at {a('the-rink-at-rockefeller-center-ice-skating-new-york-ny', 'The Rink at Rockefeller Center')}, "
    f"walk the Holiday Shops at {a('bank-of-america-winter-village-at-bryant-park-new-york-ny', 'Winter Village in Bryant Park')} after dark, "
    f"then see {a('a-christmas-carol-new-york-ny', 'A Christmas Carol')}, where the audience is handed gingerbread cookies and clementines.</li>"
    "</ul>"
    '<h2 class="rtt-how__h" id="rtt-how-h">How we’d use this guide</h2>'
    '<ol class="rtt-how__steps">'
    '<li class="rtt-how__f"><strong><a href="#find">Use the filters</a></strong> to narrow it down: Free, Paid, Indoor, Little ones, This weekend, or a kind of event like Santa, Lights or Shows.</li>'
    "<li><strong>Open any event</strong> for the times, prices, ages and directions, plus the tip we’d give a friend, then add it to your calendar in one tap.</li>"
    '<li><strong>Book the ticketed favorites early.</strong> Breakfast with Santa, Club Santa and the best seats for the Rockettes go first, while most tree lightings are free and walk-in.</li>'
    "</ol>"
    '<p class="rtt-how__more">Written by Matt and Kelsey Cecil, the husband and wife behind Rally Takes the Train.</p>'
    "</section>"
)

DESC = ("Matt and Kelsey’s 2026 guide to NYC Christmas events for kids, families and date nights: "
        "Santa, the Rockettes, tree lightings, skating and free fun.")

FREE_NOTE = ('<p class="rtt-fp__note">Our favorite kind of Christmas outing: no tickets and no budget math. '
             "A few free events still ask you to reserve a spot, and the listing tells you when.</p>")

PAID_NOTE_OLD = '<p class="rtt-fp__note">Admission, tickets or a fee apply. Where a host has not posted a price yet, the listing says so.</p>'
PAID_NOTE_NEW = ('<p class="rtt-fp__note">These need a ticket or a fee, and they are the ones we book first. '
                 "Where a host has not posted a price yet, the listing says so.</p>")

if __name__ == "__main__":
    print(len(DESC), DESC)
