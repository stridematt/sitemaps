-- Dec 2 2026: San Antonio, Austin and Dallas move to the Texas Events collection (one batch, one run).
-- Run once:  npx wrangler d1 execute rally-events --remote --file tools/moves/texas-batch1.sql

-- San Antonio
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/san-antonio-tx' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'texas-events/san-antonio/best-christmas-activities', 'city', 'en', 'San Antonio', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-TX/san-antonio',
         'texas-events', '/texas-events/san-antonio/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/texas-events/san-antonio/best-christmas-activities');
UPDATE pages SET city_path='/texas-events/san-antonio/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/san-antonio-tx';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/texas-events/san-antonio/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/san-antonio-tx'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/san-antonio-tx',
         '{"to":"/texas-events/san-antonio/best-christmas-activities","place_id":"US-TX/san-antonio"}');
SELECT path, status, folder FROM pages WHERE place_id='US-TX/san-antonio' AND kind='city';

-- Austin
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/austin-tx' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'texas-events/austin/best-christmas-activities', 'city', 'en', 'Austin', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-TX/austin',
         'texas-events', '/texas-events/austin/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/texas-events/austin/best-christmas-activities');
UPDATE pages SET city_path='/texas-events/austin/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/austin-tx';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/texas-events/austin/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/austin-tx'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/austin-tx',
         '{"to":"/texas-events/austin/best-christmas-activities","place_id":"US-TX/austin"}');
SELECT path, status, folder FROM pages WHERE place_id='US-TX/austin' AND kind='city';

-- Dallas
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/dallas-tx' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'texas-events/dallas/best-christmas-activities', 'city', 'en', 'Dallas', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-TX/dallas',
         'texas-events', '/texas-events/dallas/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/texas-events/dallas/best-christmas-activities');
UPDATE pages SET city_path='/texas-events/dallas/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/dallas-tx';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/texas-events/dallas/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/dallas-tx'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/dallas-tx',
         '{"to":"/texas-events/dallas/best-christmas-activities","place_id":"US-TX/dallas"}');
SELECT path, status, folder FROM pages WHERE place_id='US-TX/dallas' AND kind='city';
