# Popup email drafts (for Sender)

From: Matt Cecil, hello@rallytakesthetrain.com. Fields in {braces} come from the signup (Zapier maps them to Sender
custom fields: ride, book_link, ride_page, town, wants_next_season). Every link to book is {book_link}, which goes to
the FareHarbor referral link, so the commission tracks. Voice: no dashes, no exclamation marks, never "magical".

## 1. Right away

**Subject:** Your booking link for {ride}
**Preview:** Here it is, so you can book when you're ready.

Hi,

Here's the booking link you asked for, for {ride} in {town}:

[See current price and availability] → {book_link}

Christmas train seats sell in real time, and the best days usually go first. The link shows every open date and
price, live from the railroad.

If you want to read more first, everything we know about the ride is here: {ride_page}

Merry Christmas,
Matt
Rally Takes the Train

## 2. About a day later (Sender sends to everyone in the flow; the link sends a sold out ride to its page)

**Subject:** Seats for {ride} are still open
**Preview:** Your link, in case you're ready now.

Hi,

Christmas is close and seats for {ride} sell in real time, so if you're still thinking about it, now is a good
time to look. The link shows what's open right now.

[Check open dates] → {book_link}

Merry Christmas,
Matt

## 3. When seats run low (needs a low seats signal from the site; a later build)

**Subject:** Only a few dates left for {ride}
**Preview:** The last open days are going.

Hi,

{ride} is down to its last few dates with open seats. If you were planning on it this year, here's your link one
more time:

[See what's left] → {book_link}

Merry Christmas,
Matt

## After Christmas

Only people who ticked "Also tell me when 2027 Christmas trains open" (wants_next_season = yes) stay on the
Christmas train alerts list and hear from us when 2027 tickets go on sale. Everyone else gets nothing more.
