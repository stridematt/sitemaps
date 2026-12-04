-- Run once against the live D1 (rally-events) before the Worker that reads ce_videos goes out. Safe to re-run except the
-- ALTER, which errors with "duplicate column name" if it already ran: that error is harmless.
ALTER TABLE ce_streams ADD COLUMN channel_name TEXT;
CREATE TABLE IF NOT EXISTS ce_videos (
  video_id     TEXT PRIMARY KEY,
  church_id    TEXT NOT NULL REFERENCES ce_churches(church_id),
  platform     TEXT NOT NULL DEFAULT 'youtube' CHECK (platform IN ('youtube')),
  channel_id   TEXT,
  title        TEXT NOT NULL,
  description  TEXT,
  published_at TEXT NOT NULL,
  duration_sec INTEGER NOT NULL,
  kind         TEXT NOT NULL CHECK (kind IN ('christmas_eve_service','sermon','concert','livestream','other')),
  christmas_year INTEGER,
  rank         INTEGER NOT NULL DEFAULT 100,
  note         TEXT,
  status       TEXT NOT NULL DEFAULT 'live' CHECK (status IN ('live','hidden')),
  verified_on  TEXT NOT NULL,
  source_url   TEXT
);
CREATE INDEX IF NOT EXISTS ix_videos_church ON ce_videos (church_id, status, rank);
