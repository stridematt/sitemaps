-- Dec 6 2026: UK flagships 1 move to the united-kingdom-events collection (one run).
-- Run once, from the repo root:  npx wrangler d1 execute rally-events --remote --file tools/moves/uk-1.sql
-- Same conflict-safe order as canada-1.sql (Paris pattern). A conflict leaves the old page live and the new row pending.

-- London
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'united-kingdom-events/london/best-christmas-activities', 'city', 'en', 'London', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), (SELECT place_id FROM pages WHERE path='/christmas-events/london-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'united-kingdom-events', '/united-kingdom-events/london/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/london/best-christmas-activities');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/london-uk' AND kind='city' AND status='live'
    AND NOT EXISTS (SELECT 1 FROM pages o WHERE o.kind='city' AND o.role='main' AND o.status='live' AND o.lang='en'
                    AND o.place_id=(SELECT place_id FROM pages WHERE path='/christmas-events/london-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1) AND o.path NOT IN ('/christmas-events/london-uk','/united-kingdom-events/london/best-christmas-activities'));
UPDATE pages SET status='live' WHERE path='/united-kingdom-events/london/best-christmas-activities' AND status='pending'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/christmas-events/london-uk' AND kind='city' AND status='gone');
UPDATE pages SET city_path='/united-kingdom-events/london/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/london-uk'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/london/best-christmas-activities' AND status='live');
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/united-kingdom-events/london/best-christmas-activities', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/london-uk'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/london-uk', '{"to":"/united-kingdom-events/london/best-christmas-activities"}');

-- Belfast
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'united-kingdom-events/belfast/best-christmas-activities', 'city', 'en', 'Belfast', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), (SELECT place_id FROM pages WHERE path='/christmas-events/belfast-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'united-kingdom-events', '/united-kingdom-events/belfast/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/belfast/best-christmas-activities');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/belfast-uk' AND kind='city' AND status='live'
    AND NOT EXISTS (SELECT 1 FROM pages o WHERE o.kind='city' AND o.role='main' AND o.status='live' AND o.lang='en'
                    AND o.place_id=(SELECT place_id FROM pages WHERE path='/christmas-events/belfast-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1) AND o.path NOT IN ('/christmas-events/belfast-uk','/united-kingdom-events/belfast/best-christmas-activities'));
UPDATE pages SET status='live' WHERE path='/united-kingdom-events/belfast/best-christmas-activities' AND status='pending'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/christmas-events/belfast-uk' AND kind='city' AND status='gone');
UPDATE pages SET city_path='/united-kingdom-events/belfast/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/belfast-uk'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/belfast/best-christmas-activities' AND status='live');
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/united-kingdom-events/belfast/best-christmas-activities', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/belfast-uk'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/belfast-uk', '{"to":"/united-kingdom-events/belfast/best-christmas-activities"}');

-- Glasgow
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'united-kingdom-events/glasgow/best-christmas-activities', 'city', 'en', 'Glasgow', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), (SELECT place_id FROM pages WHERE path='/christmas-events/glasgow-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'united-kingdom-events', '/united-kingdom-events/glasgow/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/glasgow/best-christmas-activities');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/glasgow-uk' AND kind='city' AND status='live'
    AND NOT EXISTS (SELECT 1 FROM pages o WHERE o.kind='city' AND o.role='main' AND o.status='live' AND o.lang='en'
                    AND o.place_id=(SELECT place_id FROM pages WHERE path='/christmas-events/glasgow-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1) AND o.path NOT IN ('/christmas-events/glasgow-uk','/united-kingdom-events/glasgow/best-christmas-activities'));
UPDATE pages SET status='live' WHERE path='/united-kingdom-events/glasgow/best-christmas-activities' AND status='pending'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/christmas-events/glasgow-uk' AND kind='city' AND status='gone');
UPDATE pages SET city_path='/united-kingdom-events/glasgow/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/glasgow-uk'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/glasgow/best-christmas-activities' AND status='live');
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/united-kingdom-events/glasgow/best-christmas-activities', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/glasgow-uk'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/glasgow-uk', '{"to":"/united-kingdom-events/glasgow/best-christmas-activities"}');

-- Manchester
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'united-kingdom-events/manchester/best-christmas-activities', 'city', 'en', 'Manchester', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), (SELECT place_id FROM pages WHERE path='/christmas-events/manchester-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'united-kingdom-events', '/united-kingdom-events/manchester/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/manchester/best-christmas-activities');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/manchester-uk' AND kind='city' AND status='live'
    AND NOT EXISTS (SELECT 1 FROM pages o WHERE o.kind='city' AND o.role='main' AND o.status='live' AND o.lang='en'
                    AND o.place_id=(SELECT place_id FROM pages WHERE path='/christmas-events/manchester-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1) AND o.path NOT IN ('/christmas-events/manchester-uk','/united-kingdom-events/manchester/best-christmas-activities'));
UPDATE pages SET status='live' WHERE path='/united-kingdom-events/manchester/best-christmas-activities' AND status='pending'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/christmas-events/manchester-uk' AND kind='city' AND status='gone');
UPDATE pages SET city_path='/united-kingdom-events/manchester/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/manchester-uk'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/manchester/best-christmas-activities' AND status='live');
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/united-kingdom-events/manchester/best-christmas-activities', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/manchester-uk'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/manchester-uk', '{"to":"/united-kingdom-events/manchester/best-christmas-activities"}');

-- Nottingham
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'united-kingdom-events/nottingham/best-christmas-activities', 'city', 'en', 'Nottingham', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), (SELECT place_id FROM pages WHERE path='/christmas-events/nottingham-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'united-kingdom-events', '/united-kingdom-events/nottingham/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/nottingham/best-christmas-activities');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/nottingham-uk' AND kind='city' AND status='live'
    AND NOT EXISTS (SELECT 1 FROM pages o WHERE o.kind='city' AND o.role='main' AND o.status='live' AND o.lang='en'
                    AND o.place_id=(SELECT place_id FROM pages WHERE path='/christmas-events/nottingham-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1) AND o.path NOT IN ('/christmas-events/nottingham-uk','/united-kingdom-events/nottingham/best-christmas-activities'));
UPDATE pages SET status='live' WHERE path='/united-kingdom-events/nottingham/best-christmas-activities' AND status='pending'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/christmas-events/nottingham-uk' AND kind='city' AND status='gone');
UPDATE pages SET city_path='/united-kingdom-events/nottingham/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/nottingham-uk'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/nottingham/best-christmas-activities' AND status='live');
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/united-kingdom-events/nottingham/best-christmas-activities', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/nottingham-uk'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/nottingham-uk', '{"to":"/united-kingdom-events/nottingham/best-christmas-activities"}');

-- Sheffield
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'united-kingdom-events/sheffield/best-christmas-activities', 'city', 'en', 'Sheffield', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), (SELECT place_id FROM pages WHERE path='/christmas-events/sheffield-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'united-kingdom-events', '/united-kingdom-events/sheffield/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/sheffield/best-christmas-activities');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/sheffield-uk' AND kind='city' AND status='live'
    AND NOT EXISTS (SELECT 1 FROM pages o WHERE o.kind='city' AND o.role='main' AND o.status='live' AND o.lang='en'
                    AND o.place_id=(SELECT place_id FROM pages WHERE path='/christmas-events/sheffield-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1) AND o.path NOT IN ('/christmas-events/sheffield-uk','/united-kingdom-events/sheffield/best-christmas-activities'));
UPDATE pages SET status='live' WHERE path='/united-kingdom-events/sheffield/best-christmas-activities' AND status='pending'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/christmas-events/sheffield-uk' AND kind='city' AND status='gone');
UPDATE pages SET city_path='/united-kingdom-events/sheffield/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/sheffield-uk'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/sheffield/best-christmas-activities' AND status='live');
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/united-kingdom-events/sheffield/best-christmas-activities', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/sheffield-uk'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/sheffield-uk', '{"to":"/united-kingdom-events/sheffield/best-christmas-activities"}');

-- Cardiff
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'united-kingdom-events/cardiff/best-christmas-activities', 'city', 'en', 'Cardiff', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), (SELECT place_id FROM pages WHERE path='/christmas-events/cardiff-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'united-kingdom-events', '/united-kingdom-events/cardiff/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/cardiff/best-christmas-activities');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/cardiff-uk' AND kind='city' AND status='live'
    AND NOT EXISTS (SELECT 1 FROM pages o WHERE o.kind='city' AND o.role='main' AND o.status='live' AND o.lang='en'
                    AND o.place_id=(SELECT place_id FROM pages WHERE path='/christmas-events/cardiff-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1) AND o.path NOT IN ('/christmas-events/cardiff-uk','/united-kingdom-events/cardiff/best-christmas-activities'));
UPDATE pages SET status='live' WHERE path='/united-kingdom-events/cardiff/best-christmas-activities' AND status='pending'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/christmas-events/cardiff-uk' AND kind='city' AND status='gone');
UPDATE pages SET city_path='/united-kingdom-events/cardiff/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/cardiff-uk'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/cardiff/best-christmas-activities' AND status='live');
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/united-kingdom-events/cardiff/best-christmas-activities', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/cardiff-uk'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/cardiff-uk', '{"to":"/united-kingdom-events/cardiff/best-christmas-activities"}');

-- Exeter
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'united-kingdom-events/exeter/best-christmas-activities', 'city', 'en', 'Exeter', 'pending', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), (SELECT place_id FROM pages WHERE path='/christmas-events/exeter-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1),
         'united-kingdom-events', '/united-kingdom-events/exeter/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/exeter/best-christmas-activities');
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/exeter-uk' AND kind='city' AND status='live'
    AND NOT EXISTS (SELECT 1 FROM pages o WHERE o.kind='city' AND o.role='main' AND o.status='live' AND o.lang='en'
                    AND o.place_id=(SELECT place_id FROM pages WHERE path='/christmas-events/exeter-uk' AND kind='city' ORDER BY status='live' DESC LIMIT 1) AND o.path NOT IN ('/christmas-events/exeter-uk','/united-kingdom-events/exeter/best-christmas-activities'));
UPDATE pages SET status='live' WHERE path='/united-kingdom-events/exeter/best-christmas-activities' AND status='pending'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/christmas-events/exeter-uk' AND kind='city' AND status='gone');
UPDATE pages SET city_path='/united-kingdom-events/exeter/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/exeter-uk'
  AND EXISTS (SELECT 1 FROM pages WHERE path='/united-kingdom-events/exeter/best-christmas-activities' AND status='live');
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/united-kingdom-events/exeter/best-christmas-activities', event_slug, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/exeter-uk'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/exeter-uk', '{"to":"/united-kingdom-events/exeter/best-christmas-activities"}');

SELECT path, status, folder, place_id, role FROM pages WHERE kind='city' AND path IN ('/christmas-events/london-uk','/united-kingdom-events/london/best-christmas-activities', '/christmas-events/belfast-uk','/united-kingdom-events/belfast/best-christmas-activities', '/christmas-events/glasgow-uk','/united-kingdom-events/glasgow/best-christmas-activities', '/christmas-events/manchester-uk','/united-kingdom-events/manchester/best-christmas-activities', '/christmas-events/nottingham-uk','/united-kingdom-events/nottingham/best-christmas-activities', '/christmas-events/sheffield-uk','/united-kingdom-events/sheffield/best-christmas-activities', '/christmas-events/cardiff-uk','/united-kingdom-events/cardiff/best-christmas-activities', '/christmas-events/exeter-uk','/united-kingdom-events/exeter/best-christmas-activities') ORDER BY path;
