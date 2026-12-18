-- Past and removed guide cards, kept for next season (rally-events D1). Dec 18 2026, Matt: "i am ok removing events
-- but i want the data stored in d1 so that next year we can rebuild".
--
-- One row per card per guide per season. The events directory (events, editions, arch_pages, page_detail) already keeps
-- a row for every event; this table keeps what only the guide page had: the card exactly as published (HTML), its
-- structured data node, the copy we wrote (description and parent tip), the dates as the card stored them, and why it
-- left the page. Rows are never deleted; a later capture of the same card updates it.
CREATE TABLE IF NOT EXISTS guide_card_archive (
  guide_path   TEXT NOT NULL,             -- /illinois-events/chicago/best-christmas-activities
  card_id      TEXT NOT NULL,             -- the card's id on the page, ev-chicago-...
  season       INTEGER NOT NULL,          -- 2026 (an event that ends in January belongs to the season before)
  city         TEXT,                      -- Chicago
  state        TEXT,                      -- IL
  town         TEXT,                      -- data-xf-town (Wheaton, Glenview, ...)
  event_slug   TEXT,                      -- the event page, /christmas-events/<slug> (data-rtt-evp)
  name         TEXT NOT NULL,
  status       TEXT NOT NULL CHECK (status IN ('past', 'cancelled', 'removed', 'live')),
  status_note  TEXT,                      -- why it was cancelled or removed
  first_date   TEXT,                      -- YYYY-MM-DD
  last_date    TEXT,
  dates_json   TEXT,                      -- data-cal as stored on the card: {"n","l","u","m","d":[[date,start,end,run_end],...]}
  is_free      INTEGER,
  types        TEXT,                      -- data-xf-ty (santa lights show ...)
  flags        TEXT,                      -- data-xf-fl (free weekend indoor ...)
  tag          TEXT,                      -- the label on the card (Santa visit, Holiday lights, ...)
  when_text    TEXT,
  where_text   TEXT,
  cost_text    TEXT,
  ages_text    TEXT,
  signup_text  TEXT,
  host_name    TEXT,
  host_url     TEXT,                      -- the organizer's own page
  address      TEXT,
  map_url      TEXT,
  description  TEXT,                      -- the card's paragraphs, plain text
  parent_tip   TEXT,
  checked_on   TEXT,                      -- the "checked on the host's page" date, YYYY-MM-DD
  schema_json  TEXT,                      -- the card's Event node(s) from the page's structured data
  card_html    TEXT NOT NULL,             -- the card exactly as it was published
  captured_at  TEXT NOT NULL,             -- when this row was written (UTC ISO)
  source       TEXT,                      -- what it was read from (stored post, live page)
  PRIMARY KEY (guide_path, card_id, season)
);
CREATE INDEX IF NOT EXISTS gca_city ON guide_card_archive (state, city, season);
CREATE INDEX IF NOT EXISTS gca_slug ON guide_card_archive (event_slug);
CREATE INDEX IF NOT EXISTS gca_status ON guide_card_archive (status, season);
