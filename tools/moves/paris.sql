-- Dec 4 2026: Paris flagships (English and French) move to their new collections.
-- Run once, from the repo root:  npx wrangler d1 execute rally-events --remote --file tools/moves/paris.sql
-- The new row is added as 'pending' first and switched to 'live' after the old row is 'gone', so the
-- one-live-main-city-per-place-and-language index never sees two live rows.

-- Paris (en)
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'france-events/paris/best-christmas-activities', 'city', 'en', 'Paris', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'),
         (SELECT place_id FROM pages WHERE path='/christmas-events/christmas-in-paris-with-kids' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'france-events', '/france-events/paris/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/france-events/paris/best-christmas-activities');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/christmas-in-paris-with-kids' AND kind='city' AND status='live';
UPDATE pages SET status='live' WHERE path='/france-events/paris/best-christmas-activities' AND status='pending';
UPDATE pages SET city_path='/france-events/paris/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/christmas-in-paris-with-kids';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/france-events/paris/best-christmas-activities', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/christmas-in-paris-with-kids'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/christmas-in-paris-with-kids', '{"to":"/france-events/paris/best-christmas-activities"}');
SELECT path, status, folder, lang, place_id, role FROM pages WHERE path IN ('/christmas-events/christmas-in-paris-with-kids','/france-events/paris/best-christmas-activities');

-- Paris (fr)
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'noel-avec-les-enfants/paris', 'city', 'fr', 'Paris', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'),
         (SELECT place_id FROM pages WHERE path='/christmas-events/noel-avec-les-enfants-paris' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'noel-avec-les-enfants', '/noel-avec-les-enfants/paris', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/noel-avec-les-enfants/paris');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/noel-avec-les-enfants-paris' AND kind='city' AND status='live';
UPDATE pages SET status='live' WHERE path='/noel-avec-les-enfants/paris' AND status='pending';
UPDATE pages SET city_path='/noel-avec-les-enfants/paris' WHERE kind='event' AND city_path='/christmas-events/noel-avec-les-enfants-paris';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/noel-avec-les-enfants/paris', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/noel-avec-les-enfants-paris'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/noel-avec-les-enfants-paris', '{"to":"/noel-avec-les-enfants/paris"}');
SELECT path, status, folder, lang, place_id, role FROM pages WHERE path IN ('/christmas-events/noel-avec-les-enfants-paris','/noel-avec-les-enfants/paris');
