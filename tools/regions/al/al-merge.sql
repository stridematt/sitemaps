-- Alabama: town pages and their events move to the Alabama guides (Dec 9 2026, Matt). Written from AL_GUIDES in worker/src/index.js.
-- Events: city_path points at the guide; listings are copied to the guide (the town rows stay); town rows become 'gone' (they 301).
-- /alabama-events/north-alabama/best-christmas-activities
UPDATE pages SET city_path='/alabama-events/north-alabama/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/albertville-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/north-alabama/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/albertville-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/albertville-al' AND status='live';
UPDATE pages SET city_path='/alabama-events/north-alabama/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/decatur-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/north-alabama/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/decatur-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/decatur-al' AND status='live';
UPDATE pages SET city_path='/alabama-events/north-alabama/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/gadsden-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/north-alabama/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/gadsden-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/gadsden-al' AND status='live';
UPDATE pages SET city_path='/alabama-events/north-alabama/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/huntsville-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/north-alabama/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/huntsville-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/huntsville-al' AND status='live';
-- /alabama-events/mobile-gulf-coast/best-christmas-activities
UPDATE pages SET city_path='/alabama-events/mobile-gulf-coast/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/daphne-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/mobile-gulf-coast/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/daphne-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/daphne-al' AND status='live';
UPDATE pages SET city_path='/alabama-events/mobile-gulf-coast/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/foley-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/mobile-gulf-coast/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/foley-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/foley-al' AND status='live';
UPDATE pages SET city_path='/alabama-events/mobile-gulf-coast/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/mobile-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/mobile-gulf-coast/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/mobile-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/mobile-al' AND status='live';
UPDATE pages SET city_path='/alabama-events/mobile-gulf-coast/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/saraland-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/mobile-gulf-coast/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/saraland-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/saraland-al' AND status='live';
-- /alabama-events/birmingham/best-christmas-activities
UPDATE pages SET city_path='/alabama-events/birmingham/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/alabaster-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/birmingham/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/alabaster-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/alabaster-al' AND status='live';
UPDATE pages SET city_path='/alabama-events/birmingham/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/homewood-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/birmingham/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/homewood-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/homewood-al' AND status='live';
UPDATE pages SET city_path='/alabama-events/birmingham/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/vestavia-hills-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/birmingham/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/vestavia-hills-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/vestavia-hills-al' AND status='live';
-- /alabama-events/montgomery/best-christmas-activities
UPDATE pages SET city_path='/alabama-events/montgomery/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/millbrook-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/montgomery/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/millbrook-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/millbrook-al' AND status='live';
UPDATE pages SET city_path='/alabama-events/montgomery/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/prattville-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/montgomery/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/prattville-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/prattville-al' AND status='live';
-- /alabama-events/best-christmas-activities
UPDATE pages SET city_path='/alabama-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/auburn-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/auburn-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/auburn-al' AND status='live';
UPDATE pages SET city_path='/alabama-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/dothan-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/dothan-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/dothan-al' AND status='live';
UPDATE pages SET city_path='/alabama-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/enterprise-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/enterprise-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/enterprise-al' AND status='live';
UPDATE pages SET city_path='/alabama-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/opelika-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/opelika-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/opelika-al' AND status='live';
UPDATE pages SET city_path='/alabama-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/tuscaloosa-al';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/alabama-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/tuscaloosa-al';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/tuscaloosa-al' AND status='live';
