-- Christmas trains in the events directory (D1 rally-events). Run once:
--   npx wrangler d1 execute rally-events --remote --file tools/trains/schema.sql
-- then load the season's rows (rebuilt by tools/trains/build_trains.py):
--   npx wrangler d1 execute rally-events --remote --file tools/trains/seed.sql
--
-- One row per Christmas train ride per season (a railroad that runs two different rides has two rows). The Worker
-- counts from these tables (trains per state, licensed Polar Express rides, running today and this weekend), so the
-- numbers on /christmas-train-rides, the state guides, the train pages and the kids' events page always agree.
-- event_slug ties a ride to its event page (pages.slug / events_v3) when it has one; museum_path to its railroad page.

CREATE TABLE IF NOT EXISTS rtt_trains (
  train_id     TEXT NOT NULL,            -- e.g. ny-utica (state code + the guide's ride anchor)
  season       INTEGER NOT NULL,
  state        TEXT NOT NULL,            -- two-letter code, e.g. NY
  state_slug   TEXT NOT NULL,            -- new-york
  guide_path   TEXT NOT NULL,            -- /blog/christmas-train-ride-new-york (state guide; moves to /christmas-train-rides/<state> in January)
  anchor       TEXT,                     -- the ride card's id on the guide (ride-utica)
  name         TEXT NOT NULL,            -- THE POLAR EXPRESS™ Train Ride at Adirondack Railroad
  headline     TEXT,                     -- the guide's card heading
  town         TEXT,
  railroad     TEXT,
  railroad_url TEXT,
  museum_path  TEXT,                     -- /museums/<railroad> on this site
  page_path    TEXT,                     -- the ride's own page (its event page, or /christmas-train-rides/<state>/<ride>)
  event_slug   TEXT,                     -- /christmas-events/<event_slug> when the ride has an event page
  station      TEXT,
  lat REAL, lng REAL,
  licensed INTEGER DEFAULT 0, santa INTEGER DEFAULT 0, steam INTEGER DEFAULT 0, evening INTEGER DEFAULT 0,
  dinner INTEGER DEFAULT 0, sensory INTEGER DEFAULT 0, free INTEGER DEFAULT 0,
  price_low REAL, price_high REAL,
  minutes INTEGER, age_min INTEGER, age_max INTEGER,
  start_date TEXT, end_date TEXT,
  dated INTEGER DEFAULT 0,               -- the season has real dates (not "dates not posted")
  sold_out INTEGER DEFAULT 0, few_left INTEGER DEFAULT 0,
  ticket_url TEXT,
  season_text TEXT, price_text TEXT, tickets_text TEXT,
  tz TEXT,                               -- UTC offset of the departures, e.g. -05:00
  status TEXT DEFAULT 'live',            -- live | hidden
  dup_of TEXT,                           -- listed in a second state's guide too (Reardan WA/ID): counted in both states, once in the total
  updated_at TEXT DEFAULT (datetime('now')),
  PRIMARY KEY (train_id, season)
);
CREATE INDEX IF NOT EXISTS rtt_trains_state ON rtt_trains (season, state, status);
CREATE INDEX IF NOT EXISTS rtt_trains_event ON rtt_trains (event_slug);

-- Running days (and departure times when the guide gives them). Only rides whose running days are known exactly get
-- rows here; a ride with only a season span ("November 13 to December 30") has start_date/end_date in rtt_trains.
CREATE TABLE IF NOT EXISTS rtt_train_runs (
  train_id TEXT NOT NULL,
  season   INTEGER NOT NULL,
  run_date TEXT NOT NULL,                -- YYYY-MM-DD
  run_time TEXT,                         -- HH:MM local, or NULL
  tz       TEXT
);
CREATE INDEX IF NOT EXISTS rtt_train_runs_day ON rtt_train_runs (season, run_date);
CREATE INDEX IF NOT EXISTS rtt_train_runs_train ON rtt_train_runs (train_id, season);

-- The numbers each train page states, saved by the Worker as it serves them (like rtt_page_counts for city pages).
CREATE TABLE IF NOT EXISTS rtt_train_counts (
  page TEXT PRIMARY KEY,                 -- /christmas-train-rides, /blog/christmas-train-ride-ohio, ...
  trains INTEGER, licensed INTEGER, running_today INTEGER, running_weekend INTEGER,
  at TEXT DEFAULT (datetime('now'))
);
