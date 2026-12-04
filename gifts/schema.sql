-- Rally gift hub. New tables only; safe to run in the existing rally-events D1 database.
-- All table names are prefixed gift_ so nothing collides with events/churches tables.

CREATE TABLE IF NOT EXISTS gift_items (
  asin            TEXT PRIMARY KEY,
  title           TEXT NOT NULL,
  brand           TEXT,
  category        TEXT,                -- normalized: stem, games, trains, books, art, outdoor, pretend, building, puzzles, music, plush, stocking
  price_text      TEXT,                -- Kelsey's tier text, e.g. "About $50" / "Under $25"
  price_tier      INTEGER,             -- 1 = under $25, 2 = $25-50, 3 = $50-100, 4 = $100+
  best_for        TEXT,
  description     TEXT,
  kelsey_take     TEXT,
  worth_knowing   TEXT,
  age_min         INTEGER NOT NULL,
  age_max         INTEGER NOT NULL,
  curated         INTEGER NOT NULL DEFAULT 1,   -- 1 = hand-picked by Kelsey, 0 = API-discovered
  active          INTEGER NOT NULL DEFAULT 1,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at      TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Interest/keyword tags with a weight so "dinosaur" can beat "dino" and be tuned over time.
CREATE TABLE IF NOT EXISTS gift_tags (
  asin   TEXT NOT NULL REFERENCES gift_items(asin) ON DELETE CASCADE,
  tag    TEXT NOT NULL,
  weight REAL NOT NULL DEFAULT 1.0,
  PRIMARY KEY (asin, tag)
);
CREATE INDEX IF NOT EXISTS idx_gift_tags_tag ON gift_tags(tag);

-- Full-text index over the writing we own (title, brand, notes). Rebuilt by seed.
CREATE VIRTUAL TABLE IF NOT EXISTS gift_fts USING fts5(
  asin UNINDEXED, title, brand, best_for, description, kelsey_take,
  tokenize = 'porter unicode61'
);

-- Short-lived Creators API cache. Amazon's terms limit how long price/availability data may be stored,
-- so every row carries an expiry and is never served past it. Confirm the current limit in the Operating Agreement.
CREATE TABLE IF NOT EXISTS gift_api_cache (
  cache_key  TEXT PRIMARY KEY,         -- normalized query + age + price filters
  payload    TEXT NOT NULL,            -- JSON from the Worker (ASINs + display fields allowed by terms)
  expires_at TEXT NOT NULL
);

-- Every search, including zero-result ones. This is the demand signal that tells Kelsey what to curate next.
CREATE TABLE IF NOT EXISTS gift_searches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  query         TEXT NOT NULL,
  norm_query    TEXT NOT NULL,
  age           INTEGER,
  interests     TEXT,                  -- JSON array of parsed interests
  budget_tier   INTEGER,
  curated_hits  INTEGER NOT NULL DEFAULT 0,
  api_hits      INTEGER NOT NULL DEFAULT 0,
  page_url      TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_gift_searches_norm ON gift_searches(norm_query);
CREATE INDEX IF NOT EXISTS idx_gift_searches_created ON gift_searches(created_at);

-- Outbound click log from /go/<asin>. Revenue attribution joins this to Associates reports by date + ASIN.
CREATE TABLE IF NOT EXISTS gift_clicks (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  asin       TEXT NOT NULL,
  search_id  INTEGER,
  position   INTEGER,
  source     TEXT,                     -- search | guide | hub
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_gift_clicks_asin ON gift_clicks(asin);
CREATE INDEX IF NOT EXISTS idx_gift_clicks_created ON gift_clicks(created_at);

-- Queries nobody could answer well: Kelsey's curation to-do list.
CREATE VIEW IF NOT EXISTS gift_curation_queue AS
SELECT norm_query, COUNT(*) AS searches, MAX(created_at) AS last_seen, SUM(curated_hits) AS curated_hits
FROM gift_searches
GROUP BY norm_query
HAVING SUM(curated_hits) < 3
ORDER BY searches DESC;
