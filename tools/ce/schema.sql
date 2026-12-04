-- Christmas Eve services in the events directory (D1 rally-events). Run once:
--   npx wrangler d1 execute rally-events --remote --file tools/ce/schema.sql
-- then load rows (built by tools/ce/build_sql.mjs from tools/ce/data/<city>.json):
--   npx wrangler d1 execute rally-events --remote --file tools/ce/out/<city>.sql
--
-- The source of truth for Christmas Eve services. Pages, schema, counts, sitemaps and the church-page generator all
-- read from here, so every number on the site agrees and a city can be rebuilt from rows instead of hand-edited HTML.
--
--   ce_cities      one row per city guide (/christmas-eve-services/<city>), flagship or not
--   ce_churches    one row per church (its own /churches/<slug> page); slug is the join key to Squarespace
--   ce_services    one row per service per season: date, local start time, kind, language, verification
--   ce_sources     every page a fact was read from, with the date it was checked (a service points at one)
--   ce_streams     online / livestream channels, with whether Christmas Eve is confirmed to be streamed
--   ce_runs        one row per research or import pass (what ran, when, how many rows changed)
--   ce_changes     append-only audit of what changed and why (e.g. "Mountain Life added a 7 PM service")
--
-- Rules: a service is `verified` only when read on the church's own page (or its own calendar) this season; counts on
-- the site use verified rows only. Times are local wall-clock (start_time HH:MM, 24h) with the church's IANA zone
-- in tz, never an offset, so DST never breaks a row. Nothing here is inferred: a missing value is NULL.

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS ce_cities (
  city_id      TEXT PRIMARY KEY,           -- chico-ca ; country-qualified outside the US: london-uk
  guide_path   TEXT NOT NULL UNIQUE,       -- /christmas-eve-services/chico-ca
  name         TEXT NOT NULL,              -- Chico
  region       TEXT,                       -- CA (state / province / prefecture code)
  country      TEXT NOT NULL DEFAULT 'US', -- ISO 3166-1 alpha-2
  tz           TEXT,                       -- America/Los_Angeles
  lat REAL, lng REAL,
  place_id     TEXT,                       -- joins places.place_id in this database
  flagship     INTEGER NOT NULL DEFAULT 0, -- 1 = one of the flagship city guides (EXT_PAGES in the Worker)
  flagship_path TEXT,                      -- /california-events/<city>/best-christmas-activities
  listed_churches INTEGER,                 -- churches listed on the guide (verified or not)
  status       TEXT NOT NULL DEFAULT 'live' CHECK (status IN ('live','hidden','noindex')),
  updated_at   TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS ce_cities_flag ON ce_cities (flagship, country, region);

CREATE TABLE IF NOT EXISTS ce_churches (
  church_id    TEXT PRIMARY KEY,           -- the church page slug: bidwell-memorial-presbyterian-church-chico-ca
  city_id      TEXT NOT NULL REFERENCES ce_cities(city_id),
  name         TEXT NOT NULL,
  short_name   TEXT,                       -- Bidwell
  page_path    TEXT UNIQUE,                -- /churches/<church_id>; NULL for a church with no page of its own
  squarespace_id TEXT,                     -- item id in the church collection (6afeb36328735f61ebf24095)
  denomination TEXT,                       -- presbyterian | catholic | anglican | ... (same slugs as the directory pages)
  tradition    TEXT,                       -- liturgical | evangelical | ... only when the church says so
  street       TEXT, locality TEXT, region TEXT, postal_code TEXT, country TEXT DEFAULT 'US',
  area         TEXT,                       -- downtown | north | east ... (city guide grouping)
  lat REAL, lng REAL,
  phone        TEXT,                       -- E.164 when known
  website      TEXT,
  research_status TEXT NOT NULL DEFAULT 'needs_research' CHECK (research_status IN ('needs_research','imported','verified')), -- no service times yet | times imported from the site, not yet verified | verified on the church's own page
  indexable    INTEGER NOT NULL DEFAULT 0, -- 0 for needs_research: a church with no service times is thin and is never indexed (no page, or noindex) until it is researched
  design       TEXT,                       -- page design version applied (c2v8 = near-me layout)
  last_verified TEXT,                      -- YYYY-MM-DD of the latest verification of any of its services
  status       TEXT NOT NULL DEFAULT 'live' CHECK (status IN ('live','hidden','gone')),
  updated_at   TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS ce_churches_city ON ce_churches (city_id, status);
CREATE INDEX IF NOT EXISTS ce_churches_denom ON ce_churches (denomination);

CREATE TABLE IF NOT EXISTS ce_sources (
  source_id    INTEGER PRIMARY KEY AUTOINCREMENT,
  church_id    TEXT REFERENCES ce_churches(church_id),
  url          TEXT NOT NULL,
  kind         TEXT NOT NULL DEFAULT 'church_site' CHECK (kind IN ('church_site','church_calendar','churchcenter','subsplash','facebook','email','other')),
  checked_on   TEXT NOT NULL,              -- YYYY-MM-DD the page was read
  http_status  INTEGER,
  note         TEXT,                       -- e.g. "email from Lead Pastor, matches mountainlife.church/christmaseve"
  UNIQUE (church_id, url, checked_on)
);
CREATE INDEX IF NOT EXISTS ce_sources_church ON ce_sources (church_id);

CREATE TABLE IF NOT EXISTS ce_services (
  service_id   INTEGER PRIMARY KEY AUTOINCREMENT,
  church_id    TEXT NOT NULL REFERENCES ce_churches(church_id),
  season       INTEGER NOT NULL,           -- 2026
  service_date TEXT NOT NULL,              -- YYYY-MM-DD (Dec 24, or Dec 23 / 25 for Eve-adjacent services)
  start_time   TEXT,                       -- HH:MM local 24h; NULL when the church lists the day but not a time
  end_time     TEXT,
  tz           TEXT,                       -- America/Los_Angeles
  title        TEXT,                       -- "Christmas Eve Candlelight Service"
  kind         TEXT NOT NULL DEFAULT 'service' CHECK (kind IN ('service','family','candlelight','communion','midnight','vigil','pageant','carols','other')),
  language     TEXT NOT NULL DEFAULT 'en', -- BCP-47 primary subtag
  candlelight  INTEGER NOT NULL DEFAULT 0,
  family       INTEGER NOT NULL DEFAULT 0, -- child-friendly / family service
  communion    INTEGER NOT NULL DEFAULT 0,
  childcare    INTEGER NOT NULL DEFAULT 0,
  online       INTEGER NOT NULL DEFAULT 0, -- the church says this service is streamed
  venue_note   TEXT,                       -- "at 4 Eagle Ranch" when it is not the church's own address
  verified     INTEGER NOT NULL DEFAULT 0, -- 1 = read on the church's own page this season
  verified_on  TEXT,
  source_id    INTEGER REFERENCES ce_sources(source_id),
  status       TEXT NOT NULL DEFAULT 'live' CHECK (status IN ('live','cancelled','replaced')),
  updated_at   TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (church_id, season, service_date, start_time, title)
);
CREATE INDEX IF NOT EXISTS ce_services_church ON ce_services (church_id, season, status);
CREATE INDEX IF NOT EXISTS ce_services_day ON ce_services (season, service_date, verified);

CREATE TABLE IF NOT EXISTS ce_streams (
  stream_id    INTEGER PRIMARY KEY AUTOINCREMENT,
  church_id    TEXT NOT NULL REFERENCES ce_churches(church_id),
  platform     TEXT NOT NULL CHECK (platform IN ('youtube','facebook','subsplash','vimeo','church_site','other')),
  channel_id   TEXT,                       -- YouTube UC… id
  embed_ref    TEXT,                       -- YouTube uploads playlist (UU…) or playlist id the player loads
  channel_url  TEXT,
  channel_name TEXT,                       -- how the channel is titled on YouTube
  streams_live INTEGER NOT NULL DEFAULT 0, -- streams its regular services live
  christmas_eve_confirmed INTEGER NOT NULL DEFAULT 0, -- the church says Christmas Eve will be streamed
  source_url   TEXT,
  checked_on   TEXT NOT NULL,
  UNIQUE (church_id, platform, channel_id, embed_ref)
);

CREATE TABLE IF NOT EXISTS ce_runs (
  run_id       INTEGER PRIMARY KEY AUTOINCREMENT,
  kind         TEXT NOT NULL,              -- import | research | design | audit
  city_id      TEXT,
  started_at   TEXT NOT NULL DEFAULT (datetime('now')),
  finished_at  TEXT,
  tool         TEXT,                       -- build_sql.mjs@<git sha>
  churches     INTEGER, services INTEGER, verified INTEGER,
  note         TEXT
);

CREATE TABLE IF NOT EXISTS ce_changes (
  change_id    INTEGER PRIMARY KEY AUTOINCREMENT,
  at           TEXT NOT NULL DEFAULT (datetime('now')),
  church_id    TEXT,
  what         TEXT NOT NULL,              -- service_added | service_removed | time_changed | page_noindexed | stream_added ...
  detail       TEXT,
  source       TEXT,                       -- who or what asked: email, research run, Matt
  run_id       INTEGER REFERENCES ce_runs(run_id)
);
CREATE INDEX IF NOT EXISTS ce_changes_church ON ce_changes (church_id, at);

-- Editorial content per church page and per city (Dec 4 2026). profile_id is a church_id, or 'city:<city_id>' for what every
-- church in a city shares (trains to ride, hub links, default events). json is the profile object the page renderer reads
-- (story, families, know, faq_extra, also, svc_notes, svc_links, stream, nearby_events, trains, hubs, transit, train_tip...).
-- Facts (services, times, sources, streams) stay in the tables above; this holds only what the church or Rally wrote about them.
CREATE TABLE IF NOT EXISTS ce_profiles (
  profile_id   TEXT PRIMARY KEY,
  kind         TEXT NOT NULL DEFAULT 'church' CHECK (kind IN ('church','city')),
  json         TEXT NOT NULL,
  updated_at   TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Counts the site states: verified services only, per city. A view, so it can never drift from the rows.
CREATE VIEW IF NOT EXISTS ce_city_counts AS
SELECT c.city_id, c.name, c.region, c.flagship,
       COUNT(DISTINCT ch.church_id)                                         AS churches,
       COUNT(DISTINCT CASE WHEN s.verified = 1 AND s.status = 'live' THEN ch.church_id END) AS churches_with_verified,
       SUM(CASE WHEN s.verified = 1 AND s.status = 'live' THEN 1 ELSE 0 END) AS verified_services,
       SUM(CASE WHEN s.verified = 1 AND s.status = 'live' AND s.candlelight = 1 THEN 1 ELSE 0 END) AS candlelight_services
FROM ce_cities c
LEFT JOIN ce_churches ch ON ch.city_id = c.city_id AND ch.status = 'live'
LEFT JOIN ce_services s ON s.church_id = ch.church_id AND s.season = 2026
GROUP BY c.city_id;

-- The day's schedule for a church page or the Events schema: one ordered list per church.
CREATE VIEW IF NOT EXISTS ce_church_schedule AS
SELECT s.church_id, s.season, s.service_date, s.start_time, s.tz, s.title, s.kind,
       s.candlelight, s.family, s.communion, s.childcare, s.online, s.venue_note, s.verified_on, src.url AS source_url
FROM ce_services s LEFT JOIN ce_sources src ON src.source_id = s.source_id
WHERE s.verified = 1 AND s.status = 'live'
ORDER BY s.church_id, s.service_date, s.start_time;

-- Churches still to research: no service times anywhere on the site. Thin, so never indexed until they have times.
CREATE VIEW IF NOT EXISTS ce_research_queue AS
SELECT c.city_id, ci.name AS city, ci.flagship, c.church_id, c.name, c.street, c.website, c.page_path
FROM ce_churches c JOIN ce_cities ci ON ci.city_id = c.city_id
WHERE c.status = 'live' AND c.research_status = 'needs_research'
ORDER BY ci.flagship DESC, ci.name, c.name;

-- Must always be empty: an indexable church with no service times.
CREATE VIEW IF NOT EXISTS ce_indexable_violations AS
SELECT church_id, name, page_path FROM ce_churches c
WHERE c.indexable = 1 AND NOT EXISTS (SELECT 1 FROM ce_services s WHERE s.church_id = c.church_id AND s.status = 'live');

-- Videos a church page can play in place: a replay of its Christmas Eve service, a sermon, a concert. A page shows only
-- rows read from the platform itself (verified_on is the day), newest Christmas first, then rank. Nothing is invented:
-- title, length and publish date come from YouTube; `note` is our own one-line reason it is on the page.
CREATE TABLE IF NOT EXISTS ce_videos (
  video_id     TEXT PRIMARY KEY,           -- YouTube video id (11 chars)
  church_id    TEXT NOT NULL REFERENCES ce_churches(church_id),
  platform     TEXT NOT NULL DEFAULT 'youtube' CHECK (platform IN ('youtube')),
  channel_id   TEXT,                       -- YouTube UC… id of the uploading channel
  title        TEXT NOT NULL,
  description  TEXT,                       -- first lines of the YouTube description (schema.org VideoObject.description)
  published_at TEXT NOT NULL,              -- ISO 8601 with offset, as YouTube gives it
  duration_sec INTEGER NOT NULL,
  kind         TEXT NOT NULL CHECK (kind IN ('christmas_eve_service','sermon','concert','livestream','other')),
  christmas_year INTEGER,                  -- the Christmas it belongs to (2022 for a Dec 2022 service)
  rank         INTEGER NOT NULL DEFAULT 100, -- lower plays first
  note         TEXT,                       -- our own line shown with the video
  status       TEXT NOT NULL DEFAULT 'live' CHECK (status IN ('live','hidden')),
  verified_on  TEXT NOT NULL,
  source_url   TEXT
);
CREATE INDEX IF NOT EXISTS ix_videos_church ON ce_videos (church_id, status, rank);
