-- rally-offers: bookable Christmas experiences sold through affiliate ticket sellers (FareHarbor first).
-- Separate from rally-events on purpose: events drive the counts; offers are what families can book right now.
-- An offer can point at an existing event (event_slug), so that event's card gets the ticket button.
-- Apply: npx wrangler d1 execute rally-offers --remote --file worker/offers/schema.sql

CREATE TABLE IF NOT EXISTS providers (
  id TEXT PRIMARY KEY,                 -- 'fareharbor'
  name TEXT NOT NULL,
  aff_id TEXT,                         -- our affiliate id with this seller
  status TEXT NOT NULL DEFAULT 'on',   -- on | paused (paused hides every offer from this seller)
  last_ok TEXT,                        -- last successful refresh (ISO)
  fails INTEGER NOT NULL DEFAULT 0     -- consecutive failed refreshes across the seller
);

CREATE TABLE IF NOT EXISTS offers (
  id TEXT PRIMARY KEY,                 -- '<provider>:<company>:<item>'
  provider TEXT NOT NULL REFERENCES providers(id),
  company TEXT NOT NULL,               -- seller-side account (FareHarbor shortname)
  item TEXT NOT NULL,                  -- seller-side product id
  name TEXT NOT NULL,
  operator TEXT,                       -- who runs it
  place TEXT,                          -- short place label shown on cards
  lat REAL, lng REAL,
  cell4 TEXT, cell5 TEXT,              -- geohash 4 (about 39 x 20 km) and 5 (about 5 km): tile keys
  cc TEXT NOT NULL DEFAULT 'US', region TEXT, tz TEXT NOT NULL DEFAULT 'America/New_York',
  city_path TEXT,                      -- the flagship guide it belongs on, if any
  event_slug TEXT,                     -- matching event in rally-events, if any
  kinds TEXT NOT NULL DEFAULT '',      -- space separated: lights water santa animals show history walk ride food craft private market train eve
  ages TEXT, duration TEXT,
  basis TEXT NOT NULL DEFAULT 'person',-- person | group
  price_text TEXT,                     -- as written by us ("$45 adults, $35 kids 12 and under")
  currency TEXT NOT NULL DEFAULT 'USD',
  blurb TEXT,
  image TEXT,                          -- FareHarbor: a Filestack handle; Viator: a full https photo URL
  url TEXT,                            -- Viator: the productUrl exactly as the API returned it (offers/viator.sql)
  cta TEXT,                            -- custom button text; default "Get tickets"
  tier TEXT NOT NULL DEFAULT 'auto',   -- reviewed (may be Featured) | auto (plain card only)
  status TEXT NOT NULL DEFAULT 'candidate', -- candidate | live | hidden | gone
  hide_reason TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (provider, company, item)
);
CREATE INDEX IF NOT EXISTS offers_cell4 ON offers(cell4, status);
CREATE INDEX IF NOT EXISTS offers_city ON offers(city_path, status);
CREATE INDEX IF NOT EXISTS offers_event ON offers(event_slug);

-- one small row per offer: what is bookable, from the seller's own calendar
CREATE TABLE IF NOT EXISTS offer_avail (
  offer_id TEXT PRIMARY KEY REFERENCES offers(id),
  base TEXT,                           -- first day of the mask (venue local date)
  mask TEXT,                           -- 90 characters, '1' = bookable that day
  next_open TEXT,                      -- first bookable day on or after the check
  last_open TEXT,                      -- last bookable day inside the window
  open_days INTEGER NOT NULL DEFAULT 0,
  price_low REAL, price_high REAL,     -- per person (or per group when basis = group), seller's currency
  checked_at TEXT,                     -- last successful availability check (ISO)
  priced_at TEXT,                      -- last successful price check
  due_at TEXT NOT NULL DEFAULT '1970-01-01T00:00:00Z', -- when the next check is due
  fails INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS offer_avail_due ON offer_avail(due_at);

-- clicks on "Get tickets", counted per day, offer and page (never per person)
CREATE TABLE IF NOT EXISTS offer_clicks (
  day TEXT NOT NULL, offer_id TEXT NOT NULL, page TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, offer_id, page)
);

-- one row per refresh run, for the health report
CREATE TABLE IF NOT EXISTS offer_runs (
  at TEXT NOT NULL, provider TEXT, checked INTEGER, ok INTEGER, failed INTEGER, hidden INTEGER, ms INTEGER
);

INSERT OR IGNORE INTO providers (id, name, aff_id) VALUES ('fareharbor', 'FareHarbor', 'rallytakesthetrain-usd');

-- Dec 4 2026: an offer in another language, for guides in that language (the French Paris guide shows the Paris
-- offers from their English twin's city_path in these words). One row per offer and language; offers without one
-- stay off that language's guide.
CREATE TABLE IF NOT EXISTS offer_text (
  offer_id TEXT NOT NULL REFERENCES offers(id),
  lang TEXT NOT NULL,                  -- 'fr'
  name TEXT NOT NULL, place TEXT, price_text TEXT, blurb TEXT, duration TEXT, ages TEXT,
  PRIMARY KEY (offer_id, lang)
);
