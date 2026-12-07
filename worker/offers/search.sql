-- Dec 6 2026: what people search for, and what they ask us to find (src/sitesearch.js). Run once:
--   cd ~/sitemaps && git pull && npx wrangler d1 execute rally-offers --remote --file worker/offers/search.sql
-- One row per day, search and country: how often it was searched, how often it had no results, opened a result,
-- pressed Enter (the full finder) or was left. No personal data.
CREATE TABLE IF NOT EXISTS search_log (
  day TEXT NOT NULL, q TEXT NOT NULL, country TEXT NOT NULL DEFAULT '',
  n INTEGER NOT NULL DEFAULT 0,        -- searches that reached a result list
  zero INTEGER NOT NULL DEFAULT 0,     -- of those, with no quick results
  picks INTEGER NOT NULL DEFAULT 0,    -- a result was opened
  enters INTEGER NOT NULL DEFAULT 0,   -- went on to the full finder
  left_ INTEGER NOT NULL DEFAULT 0,    -- closed without opening anything
  place TEXT, kind TEXT, results INTEGER,
  PRIMARY KEY (day, q, country)
);
-- which result was opened for a search (what people actually want)
CREATE TABLE IF NOT EXISTS search_picks (
  day TEXT NOT NULL, q TEXT NOT NULL, url TEXT NOT NULL, type TEXT, n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, q, url)
);
-- "We'll find it for you": each request, to answer by email
CREATE TABLE IF NOT EXISTS search_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  at TEXT NOT NULL DEFAULT (datetime('now')),
  email TEXT NOT NULL, wants TEXT NOT NULL, q TEXT, place TEXT, page TEXT,
  country TEXT, region TEXT, city TEXT,
  newsletter INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'new',  -- new | answered | added | spam
  answered_at TEXT, note TEXT, ip_hash TEXT
);
CREATE INDEX IF NOT EXISTS search_requests_new ON search_requests (status, at);
-- Dec 7 2026: how many plans each event was added to, per day (Create Your Christmas). Read by the today pages.
CREATE TABLE IF NOT EXISTS plan_counts (
  day TEXT NOT NULL, slug TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, slug)
);
