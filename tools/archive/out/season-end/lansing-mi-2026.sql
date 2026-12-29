-- Past and removed guide cards, kept for next season (rally-events D1). Dec 18 2026, Matt: "i am ok removing events
-- but i want the data stored in d1 so that next year we can rebuild", then "all of the data extracted into columns to
-- make it easy to use next year".
--
-- guide_card_archive   one row per card per guide per season: every fact in its own column (dates, times, place,
--                      prices, ages, host, kind of event, our copy), plus the card and its structured data as published.
-- guide_card_dates     one row per date the card listed (and per showtime), so "what ran on Saturdays in December" or
--                      "which evening shows" is a plain query.
-- Rows are never deleted; capturing the same card again updates its row and replaces its dates.

CREATE TABLE IF NOT EXISTS guide_card_archive (
  -- which card
  guide_path        TEXT NOT NULL,      -- /illinois-events/chicago/best-christmas-activities
  card_id           TEXT NOT NULL,      -- ev-chicago-zoolights-presented-by-invesco-and
  season            INTEGER NOT NULL,   -- 2026 (an event that ends in January belongs to the season before)
  country           TEXT,               -- US
  state             TEXT,               -- IL
  city              TEXT,               -- the guide's city: Chicago
  town              TEXT,               -- where the event is: Wheaton, Glenview ...
  event_slug        TEXT,               -- zoolights-presented-by-invesco-and-comed-chicago-il
  event_page_url    TEXT,               -- https://www.rallytakesthetrain.com/christmas-events/<slug>
  name              TEXT NOT NULL,      -- as the card shows it
  short_name        TEXT,               -- the name without "in Chicago, IL" (schema alternateName)
  -- why it is here
  status            TEXT NOT NULL CHECK (status IN ('past', 'cancelled', 'removed', 'live')),
  status_note       TEXT,
  event_status      TEXT,               -- Scheduled, Cancelled, Postponed (schema eventStatus)
  -- when
  first_date        TEXT,               -- YYYY-MM-DD
  last_date         TEXT,
  date_count        INTEGER,            -- dated rows on the card (a run counts as 1)
  is_run            INTEGER,            -- 1 when it runs every day or most days across a span (a market, a rink)
  start_time        TEXT,               -- HH:MM of the first listed date, when the card had one
  end_time          TEXT,
  weekdays          TEXT,               -- the days of the week its dates fell on: Fri Sat Sun
  when_text         TEXT,               -- the card's When line, word for word
  -- what kind
  tag               TEXT,               -- the label on the card: Santa visit, Holiday lights ...
  types             TEXT,               -- data-xf-ty: santa lights show ...
  is_santa INTEGER, is_lights INTEGER, is_trains INTEGER, is_show INTEGER, is_market INTEGER, is_parade INTEGER,
  is_tree INTEGER, is_crafts INTEGER, is_food INTEGER, is_story INTEGER, is_skating INTEGER, is_music INTEGER,
  is_outing INTEGER,
  is_free           INTEGER,
  is_indoor         INTEGER,
  is_weekend        INTEGER,            -- had dates on a Saturday or Sunday
  is_little_ones    INTEGER,            -- flagged for toddlers and preschoolers
  -- where
  venue_name        TEXT,
  street            TEXT,
  locality          TEXT,
  region            TEXT,
  postal_code       TEXT,
  country_code      TEXT,
  latitude          REAL,
  longitude         REAL,
  address           TEXT,               -- the full address line the card used
  map_url           TEXT,
  -- price
  cost_text         TEXT,               -- the card's Cost line, word for word
  price             REAL,               -- one price, when there was one
  price_low         REAL,
  price_high        REAL,
  currency          TEXT,
  ticket_url        TEXT,               -- where tickets were sold (schema offers.url)
  availability      TEXT,               -- InStock, SoldOut ...
  -- who it is for
  ages_text         TEXT,
  age_min           INTEGER,
  age_max           INTEGER,
  audience          TEXT,               -- Families with children ...
  signup_text       TEXT,               -- Tickets required, Required ahead of time, Recommended ...
  needs_signup      INTEGER,            -- 1 when tickets, registration or a reservation were needed
  -- who runs it
  host_name         TEXT,
  host_url          TEXT,               -- the organizer's own event page: start here next year
  organizer_name    TEXT,
  organizer_url     TEXT,
  performer_name    TEXT,
  other_url         TEXT,               -- another listing we used (schema sameAs)
  -- our words
  description       TEXT,               -- the card's paragraphs, plain text
  summary           TEXT,               -- the one-line description from the structured data
  parent_tip        TEXT,
  checked_on        TEXT,               -- the "checked on the host's page" date
  image_url         TEXT,
  -- exactly as published
  dates_json        TEXT,               -- data-cal: {"n","l","u","m","d":[[date,start,end,run_end],...]}
  schema_json       TEXT,               -- the card's Event node(s)
  card_html         TEXT NOT NULL,
  captured_at       TEXT NOT NULL,
  source            TEXT,
  PRIMARY KEY (guide_path, card_id, season)
);
CREATE INDEX IF NOT EXISTS gca_city ON guide_card_archive (state, city, season);
CREATE INDEX IF NOT EXISTS gca_slug ON guide_card_archive (event_slug);
CREATE INDEX IF NOT EXISTS gca_status ON guide_card_archive (status, season);
CREATE INDEX IF NOT EXISTS gca_host ON guide_card_archive (host_url);

CREATE TABLE IF NOT EXISTS guide_card_dates (
  guide_path    TEXT NOT NULL,
  card_id       TEXT NOT NULL,
  season        INTEGER NOT NULL,
  date          TEXT NOT NULL,          -- YYYY-MM-DD (the first day, for a run)
  start_time    TEXT NOT NULL DEFAULT '',  -- HH:MM, '' when none was listed
  end_time      TEXT,
  run_end_date  TEXT,                   -- set when this row is a run (open every day to this date)
  weekday       TEXT,                   -- Mon ... Sun, of date
  PRIMARY KEY (guide_path, card_id, season, date, start_time)
);
CREATE INDEX IF NOT EXISTS gcd_date ON guide_card_dates (date);

INSERT INTO guide_card_archive (guide_path, card_id, season, country, state, city, town, event_slug, event_page_url, name, short_name, status, status_note, event_status, first_date, last_date, date_count, is_run, start_time, end_time, weekdays, when_text, tag, types, is_santa, is_lights, is_trains, is_show, is_market, is_parade, is_tree, is_crafts, is_food, is_story, is_skating, is_music, is_outing, is_free, is_indoor, is_weekend, is_little_ones, venue_name, street, locality, region, postal_code, country_code, latitude, longitude, address, map_url, cost_text, price, price_low, price_high, currency, ticket_url, availability, ages_text, age_min, age_max, audience, signup_text, needs_signup, host_name, host_url, organizer_name, organizer_url, performer_name, other_url, description, summary, parent_tip, checked_on, image_url, dates_json, schema_json, card_html, captured_at, source) VALUES ('/michigan-events/lansing/best-christmas-activities', 'ev-lansing-wonderland-of-lights', 2026, 'US', 'MI', 'Lansing', 'Lansing', 'wonderland-of-lights-lansing-mi', 'https://www.rallytakesthetrain.com/christmas-events/wonderland-of-lights-lansing-mi', 'Wonderland of Lights', 'Wonderland of Lights', 'past', NULL, 'Scheduled', '2026-11-21', '2026-12-23', 1, 1, '17:00', '20:00', 'Mon Tue Wed Thu Fri Sat Sun', 'Saturday, November 21, 2026 to Wednesday, December 23, 2026 (Thursdays to Sundays, through December 23; closed Thanksgiving evening), 5 to 8 pm', 'Holiday lights', 'lights outing', 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 'Potter Park Zoo', '1301 S Pennsylvania Ave', 'Lansing', 'MI', '48912', 'US', 42.71923, -84.53803, 'Potter Park Zoo, 1301 S Pennsylvania Ave, Lansing, MI 48912', 'https://www.google.com/maps/search/?api=1&query=Potter%20Park%20Zoo%2C%201301%20S%20Pennsylvania%20Ave%2C%20Lansing%2C%20MI%2048912', 'Ticketed, see zoo site', NULL, NULL, NULL, NULL, NULL, NULL, 'All ages', 0, NULL, 'Families with children', NULL, NULL, 'Potter Park Zoo', 'https://potterparkzoo.org/', 'Potter Park Zoo', 'https://potterparkzoo.org/', 'Santa Claus', 'https://potterparkzoo.org/event/wonderland-of-lights-5/', 'Wonderland of Lights is a Lansing holiday tradition now in its 34th year. Thousands of shimmering lights turn the paths of Potter Park Zoo into a winter wonderland, and families can stroll the illuminated walkways while festive music plays.

Santa came for photos on Fridays and Saturdays only, and the last of those nights before the close has passed, so go for the lights. The lights run Thursday through Sunday evenings from 5 to 8 pm and the season ends Wednesday, December 23, so check the zoo calendar for which of the final nights are open. Some animals may not be visible because of the cold and the time of day.', 'Holiday lights. Potter Park Zoo''s 34th annual Wonderland of Lights fills Lansing zoo paths with thousands of lights and festive music, with Santa photos on Friday and Saturday nights.', 'Dress warmly, since this is an outdoor walk after dark.', '2026-11-09', 'https://res.cloudinary.com/hxoymedx/image/upload/c_fill,ar_1:1,g_auto,w_1000/f_auto,q_auto/v1791955374/Rally_Takes_The_Christmas_Train.png', '{"n": "Wonderland of Lights", "l": "Potter Park Zoo, 1301 S Pennsylvania Ave, Lansing, MI 48912", "u": "https://potterparkzoo.org/event/wonderland-of-lights-5/", "m": "https://www.google.com/maps/search/?api=1&query=Potter%20Park%20Zoo%2C%201301%20S%20Pennsylvania%20Ave%2C%20Lansing%2C%20MI%2048912", "d": [["2026-11-21", "17:00", "20:00", "2026-12-23"]]}', '[{"@type": "Event", "@id": "https://www.rallytakesthetrain.com/michigan-events/lansing/best-christmas-activities#event-lansing-wonderland-of-lights", "name": "Wonderland of Lights in Lansing, MI", "alternateName": "Wonderland of Lights", "description": "Holiday lights. Potter Park Zoo''s 34th annual Wonderland of Lights fills Lansing zoo paths with thousands of lights and festive music, with Santa photos on Friday and Saturday nights.", "startDate": "2026-11-21T17:00:00-05:00", "endDate": "2026-12-23T20:00:00-05:00", "eventStatus": "https://schema.org/EventScheduled", "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode", "location": {"@type": "Place", "name": "Potter Park Zoo", "address": {"@type": "PostalAddress", "addressLocality": "Lansing", "addressRegion": "MI", "addressCountry": "US", "streetAddress": "1301 S Pennsylvania Ave", "postalCode": "48912"}, "hasMap": "https://www.google.com/maps/search/?api=1&query=Potter%20Park%20Zoo%2C%201301%20S%20Pennsylvania%20Ave%2C%20Lansing%2C%20MI%2048912", "geo": {"@type": "GeoCoordinates", "latitude": 42.71923, "longitude": -84.53803}}, "organizer": {"@type": "Organization", "name": "Potter Park Zoo", "url": "https://potterparkzoo.org/"}, "image": ["https://res.cloudinary.com/hxoymedx/image/upload/c_fill,ar_1:1,g_auto,w_1000/f_auto,q_auto/v1791955374/Rally_Takes_The_Christmas_Train.png", "https://res.cloudinary.com/hxoymedx/image/upload/c_fill,ar_4:3,g_auto,w_1200/f_auto,q_auto/v1791955374/Rally_Takes_The_Christmas_Train.png", "https://res.cloudinary.com/hxoymedx/image/upload/c_fill,ar_16:9,g_auto,w_1200/f_auto,q_auto/v1791955374/Rally_Takes_The_Christmas_Train.png"], "url": "https://www.rallytakesthetrain.com/christmas-events/wonderland-of-lights-lansing-mi", "sameAs": "https://potterparkzoo.org/event/wonderland-of-lights-5/", "inLanguage": "en-US", "audience": {"@type": "PeopleAudience", "audienceType": "Families with children"}, "subjectOf": {"@id": "https://www.rallytakesthetrain.com/michigan-events/lansing/best-christmas-activities#post"}, "performer": {"@type": "Person", "name": "Santa Claus"}, "mainEntityOfPage": "https://www.rallytakesthetrain.com/christmas-events/wonderland-of-lights-lansing-mi"}]', '<section class="rtt-pe-ride" id="ev-lansing-wonderland-of-lights" aria-labelledby="ev-lansing-wonderland-of-lights-h" data-xf-ty="lights outing" data-xf-fl="weekend" data-xf-town="Lansing" data-cal="{&quot;n&quot;:&quot;Wonderland of Lights&quot;,&quot;l&quot;:&quot;Potter Park Zoo, 1301 S Pennsylvania Ave, Lansing, MI 48912&quot;,&quot;u&quot;:&quot;https://potterparkzoo.org/event/wonderland-of-lights-5/&quot;,&quot;m&quot;:&quot;https://www.google.com/maps/search/?api=1&amp;query=Potter%20Park%20Zoo%2C%201301%20S%20Pennsylvania%20Ave%2C%20Lansing%2C%20MI%2048912&quot;,&quot;d&quot;:[[&quot;2026-11-21&quot;,&quot;17:00&quot;,&quot;20:00&quot;,&quot;2026-12-23&quot;]]}">
  <div class="rtt-xh"><div class="rtt-xt" aria-hidden="true"><span class="rtt-xt__m">Nov</span><span class="rtt-xt__d">21</span><span class="rtt-xt__s">to Dec 23</span></div><div><p class="rtt-pe-ride__op"><span class="rtt-pe-tag rtt-pe-tag--lic">Holiday lights</span></p>
  <h3 id="ev-lansing-wonderland-of-lights-h"><a class="rtt-evp-h" href="/christmas-events/wonderland-of-lights-lansing-mi" data-rtt-evp="wonderland-of-lights-lansing-mi">Wonderland of Lights</a></h3></div></div>
  <ul class="rtt-xc" role="list"><li><span class="rtt-xc__i" title="When"><svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="15" rx="3"></rect><path d="M4 10h16M9 3v4M15 3v4"></path></svg></span><span class="rtt-xc__sr">When: </span><span class="rtt-xc__v">Saturday, November 21, 2026 to Wednesday, December 23, 2026 (Thursdays to Sundays, through December 23; closed Thanksgiving evening), 5 to 8 pm</span></li><li><span class="rtt-xc__i" title="Where"><svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"></path><circle cx="12" cy="10" r="2.2"></circle></svg></span><span class="rtt-xc__sr">Where: </span><span class="rtt-xc__v"><a class="rtt-map" href="https://www.google.com/maps/search/?api=1&amp;query=Potter%20Park%20Zoo%2C%201301%20S%20Pennsylvania%20Ave%2C%20Lansing%2C%20MI%2048912" target="_blank" rel="noopener" data-map="" data-ke-skip="" data-map-n="Wonderland of Lights">Potter Park Zoo, 1301 S Pennsylvania Ave, Lansing, MI 48912<span class="rtt-map__sr"> (opens in maps)</span></a></span></li><li><span class="rtt-xc__i" title="Cost"><svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"></path><path d="M14 8v10" stroke-dasharray="2 2"></path></svg></span><span class="rtt-xc__sr">Cost: </span><span class="rtt-xc__v">Ticketed, see zoo site</span></li><li><span class="rtt-xc__i" title="Ages"><svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="3"></circle><path d="M6 20c0-4 2.7-6.5 6-6.5s6 2.5 6 6.5"></path></svg></span><span class="rtt-xc__sr">Ages: </span><span class="rtt-xc__v">All ages</span></li></ul>
  <details class="rtt-xd rtt-xd--tip"><summary><span class="rtt-xd__sp" aria-hidden="true">✦</span><span>Expand to see the parent tip</span><span class="rtt-xd__sp rtt-xd__sp--2" aria-hidden="true">✦</span></summary><div class="rtt-xd__b"><p>Wonderland of Lights is a Lansing holiday tradition now in its 34th year. Thousands of shimmering lights turn the paths of Potter Park Zoo into a winter wonderland, and families can stroll the illuminated walkways while festive music plays.</p><p>Santa came for photos on Fridays and Saturdays only, and the last of those nights before the close has passed, so go for the lights. The lights run Thursday through Sunday evenings from 5 to 8 pm and the season ends Wednesday, December 23, so check the zoo calendar for which of the final nights are open. Some animals may not be visible because of the cold and the time of day.</p><p class="rtt-ev__tip"><b>Parent tip:</b> Dress warmly, since this is an outdoor walk after dark.</p><dl><dt>Host</dt><dd><a href="https://potterparkzoo.org/" target="_blank" rel="noopener">Potter Park Zoo<span class="rtt-sr"> (opens in a new tab)</span></a></dd><dt>Address</dt><dd><a class="rtt-map" href="https://www.google.com/maps/search/?api=1&amp;query=Potter%20Park%20Zoo%2C%201301%20S%20Pennsylvania%20Ave%2C%20Lansing%2C%20MI%2048912" target="_blank" rel="noopener" data-map="" data-ke-skip="" data-map-n="Wonderland of Lights">Potter Park Zoo, 1301 S Pennsylvania Ave, Lansing, MI 48912<span class="rtt-map__sr"> (opens in maps)</span></a></dd><dt>Confirmed</dt><dd>On the host’s page, checked <time datetime="2026-11-09">November 9, 2026</time></dd></dl></div></details>
  <a class="rtt-pe-ride__book" href="/christmas-events/wonderland-of-lights-lansing-mi" data-rtt-evp="wonderland-of-lights-lansing-mi"><span class="rtt-xb"><span>See photos, dates and full details</span><small>Hours, prices and directions</small></span></a>
  <div class="rtt-alc" data-al-src="event_card" data-al-ev="lansing-wonderland-of-lights" data-al-name="Wonderland of Lights"><div class="rtt-alc__p"><h4><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.7 21a2 2 0 0 1-3.4 0"></path></svg><span>New events in Lansing every week</span></h4><p>Rally looks for new Christmas events in Lansing every day and adds them to this page. Enter your email for one weekly update with the latest finds.</p><form data-al="" novalidate=""><label class="sr" for="rtt-alc-lansing-wonderland-of-lights">Your email</label><input id="rtt-alc-lansing-wonderland-of-lights" type="email" autocomplete="email" placeholder="Your email" required=""><button type="submit">Get weekly updates</button></form><p class="rtt-alc__err" role="alert"></p><p class="rtt-alc__fine">Free. Unsubscribe at any time. <a href="/privacy" target="_blank" rel="noopener">Privacy policy<span class="sr"> (opens in a new tab)</span></a></p></div></div><button type="button" class="rtt-shc" aria-haspopup="dialog" data-ke-skip="" data-sh-ev="lansing-wonderland-of-lights" data-sh-name="Wonderland of Lights"><span class="rtt-shc__i" aria-hidden="true"><svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12 M7.5 7.5L12 3l4.5 4.5 M5 12v7.5h14V12"></path></svg></span><span class="rtt-shc__t"><b>Share Wonderland of Lights</b><small>Unlock a surprise in Rally''s Christmas Eve Express</small></span><span class="rtt-shc__sp" aria-hidden="true">✦</span></button>
</section>', '2026-12-29T19:13:35Z', 'Season end capture Dec 29 2026') ON CONFLICT(guide_path, card_id, season) DO UPDATE SET country=excluded.country, state=excluded.state, city=excluded.city, town=excluded.town, event_slug=excluded.event_slug, event_page_url=excluded.event_page_url, name=excluded.name, short_name=excluded.short_name, status=excluded.status, status_note=excluded.status_note, event_status=excluded.event_status, first_date=excluded.first_date, last_date=excluded.last_date, date_count=excluded.date_count, is_run=excluded.is_run, start_time=excluded.start_time, end_time=excluded.end_time, weekdays=excluded.weekdays, when_text=excluded.when_text, tag=excluded.tag, types=excluded.types, is_santa=excluded.is_santa, is_lights=excluded.is_lights, is_trains=excluded.is_trains, is_show=excluded.is_show, is_market=excluded.is_market, is_parade=excluded.is_parade, is_tree=excluded.is_tree, is_crafts=excluded.is_crafts, is_food=excluded.is_food, is_story=excluded.is_story, is_skating=excluded.is_skating, is_music=excluded.is_music, is_outing=excluded.is_outing, is_free=excluded.is_free, is_indoor=excluded.is_indoor, is_weekend=excluded.is_weekend, is_little_ones=excluded.is_little_ones, venue_name=excluded.venue_name, street=excluded.street, locality=excluded.locality, region=excluded.region, postal_code=excluded.postal_code, country_code=excluded.country_code, latitude=excluded.latitude, longitude=excluded.longitude, address=excluded.address, map_url=excluded.map_url, cost_text=excluded.cost_text, price=excluded.price, price_low=excluded.price_low, price_high=excluded.price_high, currency=excluded.currency, ticket_url=excluded.ticket_url, availability=excluded.availability, ages_text=excluded.ages_text, age_min=excluded.age_min, age_max=excluded.age_max, audience=excluded.audience, signup_text=excluded.signup_text, needs_signup=excluded.needs_signup, host_name=excluded.host_name, host_url=excluded.host_url, organizer_name=excluded.organizer_name, organizer_url=excluded.organizer_url, performer_name=excluded.performer_name, other_url=excluded.other_url, description=excluded.description, summary=excluded.summary, parent_tip=excluded.parent_tip, checked_on=excluded.checked_on, image_url=excluded.image_url, dates_json=excluded.dates_json, schema_json=excluded.schema_json, card_html=excluded.card_html, captured_at=excluded.captured_at, source=excluded.source;
DELETE FROM guide_card_dates WHERE guide_path='/michigan-events/lansing/best-christmas-activities' AND card_id='ev-lansing-wonderland-of-lights' AND season=2026;
INSERT INTO guide_card_dates (guide_path, card_id, season, date, start_time, end_time, run_end_date, weekday) VALUES ('/michigan-events/lansing/best-christmas-activities', 'ev-lansing-wonderland-of-lights', 2026, '2026-11-21', '17:00', '20:00', '2026-12-23', 'Sat') ON CONFLICT(guide_path, card_id, season, date, start_time) DO UPDATE SET end_time=excluded.end_time, run_end_date=excluded.run_end_date, weekday=excluded.weekday;
