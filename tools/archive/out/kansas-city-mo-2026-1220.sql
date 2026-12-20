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

