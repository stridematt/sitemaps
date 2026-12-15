-- Dec 14 2026 (Matt: "build me a dashboard where i can see what people are searching live"): one row per search event,
-- with its time, for the live feed on the search dashboard. search_log keeps daily totals and stays the record; this
-- keeps about 3 days (the Worker deletes older rows now and then). No personal data: the same filter as search_log.
-- Run once:
--   cd /Users/matt/sitemaps && git checkout main && git pull && npx wrangler d1 execute rally-offers --remote --file worker/offers/search_live.sql --yes
CREATE TABLE IF NOT EXISTS search_live (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  ev TEXT NOT NULL,          -- view (saw results) | zero (no quick results) | pick (opened one) | enter (full finder) | left
  q TEXT NOT NULL, country TEXT NOT NULL DEFAULT '',
  place TEXT, kind TEXT, results INTEGER, url TEXT, type TEXT
);
CREATE INDEX IF NOT EXISTS search_live_at ON search_live (at);
