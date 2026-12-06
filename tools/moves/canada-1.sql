-- Dec 6 2026: English Canada flagships move to their province collections (one run).
-- Run once, from the repo root:  npx wrangler d1 execute rally-events --remote --file tools/moves/canada-1.sql
-- Safe order (Paris pattern): add the new row as pending, retire the old row only if no other live main row shares
-- its place, then switch the new row live once the old row is gone. A conflict leaves the old page live and the new
-- row pending, and the last SELECT shows it.

-- Vancouver
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'british-columbia-events/vancouver/best-christmas-activities', 'city', 'en', 'Vancouver', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), (SELECT place_id FROM pages WHERE path='/christmas-events/vancouver-bc' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'british-columbia-events', '/british-columbia-events/vancouver/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/british-columbia-events/vancouver/best-christmas-activities');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/vancouver-bc' AND kind='city' AND status='live'
    AND NOT EXISTS (SELECT 1 FROM pages o WHERE o.kind='city' AND o.role='main' AND o.status='live' AND o.lang='en'
                    AND o.place_id=(SELECT place_id FROM pages WHERE path='/christmas-events/vancouver-bc' AND kind='city' ORDER BY status='live' DESC LIMIT 1) AND o.path NOT IN ('/christmas-events/vancouver-bc','/british-columbia-events/vancouver/best-christmas-activities'));
UPDATE pages SET status='live' WHERE path='/british-columbia-events/vancouver/best-christmas-activities' AND status='pending'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/christmas-events/vancouver-bc' AND kind='city' AND status='gone');
UPDATE pages SET city_path='/british-columbia-events/vancouver/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/vancouver-bc'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/british-columbia-events/vancouver/best-christmas-activities' AND status='live');
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/british-columbia-events/vancouver/best-christmas-activities', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/vancouver-bc'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/vancouver-bc', '{"to":"/british-columbia-events/vancouver/best-christmas-activities"}');

-- Toronto
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'ontario-events/toronto/best-christmas-activities', 'city', 'en', 'Toronto', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), (SELECT place_id FROM pages WHERE path='/christmas-events/toronto-on' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'ontario-events', '/ontario-events/toronto/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/ontario-events/toronto/best-christmas-activities');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/toronto-on' AND kind='city' AND status='live'
    AND NOT EXISTS (SELECT 1 FROM pages o WHERE o.kind='city' AND o.role='main' AND o.status='live' AND o.lang='en'
                    AND o.place_id=(SELECT place_id FROM pages WHERE path='/christmas-events/toronto-on' AND kind='city' ORDER BY status='live' DESC LIMIT 1) AND o.path NOT IN ('/christmas-events/toronto-on','/ontario-events/toronto/best-christmas-activities'));
UPDATE pages SET status='live' WHERE path='/ontario-events/toronto/best-christmas-activities' AND status='pending'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/christmas-events/toronto-on' AND kind='city' AND status='gone');
UPDATE pages SET city_path='/ontario-events/toronto/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/toronto-on'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/ontario-events/toronto/best-christmas-activities' AND status='live');
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/ontario-events/toronto/best-christmas-activities', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/toronto-on'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/toronto-on', '{"to":"/ontario-events/toronto/best-christmas-activities"}');

-- Kitchener-Waterloo
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'ontario-events/kitchener-waterloo/best-christmas-activities', 'city', 'en', 'Kitchener-Waterloo', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), (SELECT place_id FROM pages WHERE path='/christmas-events/kitchener-waterloo-on' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'ontario-events', '/ontario-events/kitchener-waterloo/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/ontario-events/kitchener-waterloo/best-christmas-activities');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/kitchener-waterloo-on' AND kind='city' AND status='live'
    AND NOT EXISTS (SELECT 1 FROM pages o WHERE o.kind='city' AND o.role='main' AND o.status='live' AND o.lang='en'
                    AND o.place_id=(SELECT place_id FROM pages WHERE path='/christmas-events/kitchener-waterloo-on' AND kind='city' ORDER BY status='live' DESC LIMIT 1) AND o.path NOT IN ('/christmas-events/kitchener-waterloo-on','/ontario-events/kitchener-waterloo/best-christmas-activities'));
UPDATE pages SET status='live' WHERE path='/ontario-events/kitchener-waterloo/best-christmas-activities' AND status='pending'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/christmas-events/kitchener-waterloo-on' AND kind='city' AND status='gone');
UPDATE pages SET city_path='/ontario-events/kitchener-waterloo/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/kitchener-waterloo-on'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/ontario-events/kitchener-waterloo/best-christmas-activities' AND status='live');
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/ontario-events/kitchener-waterloo/best-christmas-activities', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/kitchener-waterloo-on'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/kitchener-waterloo-on', '{"to":"/ontario-events/kitchener-waterloo/best-christmas-activities"}');

-- London
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'ontario-events/london/best-christmas-activities', 'city', 'en', 'London', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), (SELECT place_id FROM pages WHERE path='/christmas-events/london-on' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'ontario-events', '/ontario-events/london/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/ontario-events/london/best-christmas-activities');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/london-on' AND kind='city' AND status='live'
    AND NOT EXISTS (SELECT 1 FROM pages o WHERE o.kind='city' AND o.role='main' AND o.status='live' AND o.lang='en'
                    AND o.place_id=(SELECT place_id FROM pages WHERE path='/christmas-events/london-on' AND kind='city' ORDER BY status='live' DESC LIMIT 1) AND o.path NOT IN ('/christmas-events/london-on','/ontario-events/london/best-christmas-activities'));
UPDATE pages SET status='live' WHERE path='/ontario-events/london/best-christmas-activities' AND status='pending'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/christmas-events/london-on' AND kind='city' AND status='gone');
UPDATE pages SET city_path='/ontario-events/london/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/london-on'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/ontario-events/london/best-christmas-activities' AND status='live');
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/ontario-events/london/best-christmas-activities', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/london-on'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/london-on', '{"to":"/ontario-events/london/best-christmas-activities"}');

-- Edmonton
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'alberta-events/edmonton/best-christmas-activities', 'city', 'en', 'Edmonton', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), (SELECT place_id FROM pages WHERE path='/christmas-events/edmonton-ab' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'alberta-events', '/alberta-events/edmonton/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/alberta-events/edmonton/best-christmas-activities');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/edmonton-ab' AND kind='city' AND status='live'
    AND NOT EXISTS (SELECT 1 FROM pages o WHERE o.kind='city' AND o.role='main' AND o.status='live' AND o.lang='en'
                    AND o.place_id=(SELECT place_id FROM pages WHERE path='/christmas-events/edmonton-ab' AND kind='city' ORDER BY status='live' DESC LIMIT 1) AND o.path NOT IN ('/christmas-events/edmonton-ab','/alberta-events/edmonton/best-christmas-activities'));
UPDATE pages SET status='live' WHERE path='/alberta-events/edmonton/best-christmas-activities' AND status='pending'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/christmas-events/edmonton-ab' AND kind='city' AND status='gone');
UPDATE pages SET city_path='/alberta-events/edmonton/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/edmonton-ab'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/alberta-events/edmonton/best-christmas-activities' AND status='live');
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/alberta-events/edmonton/best-christmas-activities', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/edmonton-ab'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/edmonton-ab', '{"to":"/alberta-events/edmonton/best-christmas-activities"}');

SELECT path, status, folder, place_id, role FROM pages WHERE kind='city' AND path IN ('/christmas-events/vancouver-bc','/british-columbia-events/vancouver/best-christmas-activities', '/christmas-events/toronto-on','/ontario-events/toronto/best-christmas-activities', '/christmas-events/kitchener-waterloo-on','/ontario-events/kitchener-waterloo/best-christmas-activities', '/christmas-events/london-on','/ontario-events/london/best-christmas-activities', '/christmas-events/edmonton-ab','/alberta-events/edmonton/best-christmas-activities') ORDER BY path;
