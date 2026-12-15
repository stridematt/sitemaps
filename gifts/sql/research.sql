-- Research queue for the decoration guide rebuild (Dec 14 2026). See runResearch in worker/src/index.js.
CREATE TABLE IF NOT EXISTS gift_research(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  keywords TEXT NOT NULL,
  search_index TEXT DEFAULT 'All',
  min_rating INTEGER DEFAULT 4,
  sort_by TEXT DEFAULT 'Relevance',
  page INTEGER DEFAULT 1,
  min_price INTEGER,
  max_price INTEGER,
  tag TEXT,
  status TEXT DEFAULT 'queued',
  result TEXT,
  err TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  done_at TEXT
);
