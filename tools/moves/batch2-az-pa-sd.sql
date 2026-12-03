-- Dec 3 2026: Phoenix, Philadelphia and San Diego move to their state collections (one batch, one run).
-- Run once:  npx wrangler d1 execute rally-events --remote --file tools/moves/batch2-az-pa-sd.sql

-- Phoenix
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/phoenix-az' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'arizona-events/phoenix/best-christmas-activities', 'city', 'en', 'Phoenix', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-AZ/phoenix',
         'arizona-events', '/arizona-events/phoenix/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/arizona-events/phoenix/best-christmas-activities');
UPDATE pages SET city_path='/arizona-events/phoenix/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/phoenix-az';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/arizona-events/phoenix/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/phoenix-az'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/phoenix-az',
         '{"to":"/arizona-events/phoenix/best-christmas-activities","place_id":"US-AZ/phoenix"}');
SELECT path, status, folder FROM pages WHERE place_id='US-AZ/phoenix' AND kind='city';


-- Philadelphia
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/philadelphia-pa' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'pennsylvania-events/philadelphia/best-christmas-activities', 'city', 'en', 'Philadelphia', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-PA/philadelphia',
         'pennsylvania-events', '/pennsylvania-events/philadelphia/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/pennsylvania-events/philadelphia/best-christmas-activities');
UPDATE pages SET city_path='/pennsylvania-events/philadelphia/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/philadelphia-pa';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/pennsylvania-events/philadelphia/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/philadelphia-pa'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/philadelphia-pa',
         '{"to":"/pennsylvania-events/philadelphia/best-christmas-activities","place_id":"US-PA/philadelphia"}');
SELECT path, status, folder FROM pages WHERE place_id='US-PA/philadelphia' AND kind='city';


-- San Diego
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/san-diego-ca' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'california-events/san-diego/best-christmas-activities', 'city', 'en', 'San Diego', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-CA/san-diego',
         'california-events', '/california-events/san-diego/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/california-events/san-diego/best-christmas-activities');
UPDATE pages SET city_path='/california-events/san-diego/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/san-diego-ca';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/california-events/san-diego/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/san-diego-ca'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/san-diego-ca',
         '{"to":"/california-events/san-diego/best-christmas-activities","place_id":"US-CA/san-diego"}');
SELECT path, status, folder FROM pages WHERE place_id='US-CA/san-diego' AND kind='city';

