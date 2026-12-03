-- Dec 2 2026: Los Angeles moves to the per-state collection, the same way New York City did.
-- Old: /christmas-events/los-angeles-ca  ->  New: /california-events/los-angeles/best-christmas-activities
-- Mirrors moveCity() in rally-events/src/citypages.js (its path check only knows the old folders): the old row is kept
-- as 'gone', the new page is added as the live main page for the same place, events and listings point at it.
-- Run once:  npx wrangler d1 execute rally-events --remote --file tools/moves/los-angeles.sql
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/los-angeles-ca' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'california-events/los-angeles/best-christmas-activities', 'city', 'en', 'Los Angeles', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-CA/los-angeles',
         'california-events', '/california-events/los-angeles/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/california-events/los-angeles/best-christmas-activities');
UPDATE pages SET city_path='/california-events/los-angeles/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/los-angeles-ca';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/california-events/los-angeles/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/los-angeles-ca'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/los-angeles-ca',
         '{"to":"/california-events/los-angeles/best-christmas-activities","place_id":"US-CA/los-angeles"}');
SELECT path, status, folder FROM pages WHERE place_id='US-CA/los-angeles' AND kind='city';
