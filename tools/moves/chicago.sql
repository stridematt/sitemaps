-- Dec 2 2026: Chicago moves to the per-state collection, the same way New York City did.
-- Old: /christmas-events/chicago-il  ->  New: /illinois-events/chicago/best-christmas-activities
-- Mirrors moveCity() in rally-events/src/citypages.js (its path check only knows the old folders): the old row is kept
-- as 'gone', the new page is added as the live main page for the same place, events and listings point at it.
-- Run once:  npx wrangler d1 execute rally-events --remote --file tools/moves/chicago.sql
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/chicago-il' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'illinois-events/chicago/best-christmas-activities', 'city', 'en', 'Chicago', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-IL/chicago',
         'illinois-events', '/illinois-events/chicago/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/illinois-events/chicago/best-christmas-activities');
UPDATE pages SET city_path='/illinois-events/chicago/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/chicago-il';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/illinois-events/chicago/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/chicago-il'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/chicago-il',
         '{"to":"/illinois-events/chicago/best-christmas-activities","place_id":"US-IL/chicago"}');
SELECT path, status, folder FROM pages WHERE place_id='US-IL/chicago' AND kind='city';
