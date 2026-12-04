-- Dec 3 2026: batch 4 flagships move to their state collections (one run).
-- Run once:  npx wrangler d1 execute rally-events --remote --file tools/moves/batch5.sql

-- Miami
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/miami-fl' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'florida-events/miami/best-christmas-activities', 'city', 'en', 'Miami', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-FL/miami',
         'florida-events', '/florida-events/miami/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/florida-events/miami/best-christmas-activities');
UPDATE pages SET city_path='/florida-events/miami/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/miami-fl';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/florida-events/miami/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/miami-fl'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/miami-fl',
         '{"to":"/florida-events/miami/best-christmas-activities","place_id":"US-FL/miami"}');
SELECT path, status, folder FROM pages WHERE place_id='US-FL/miami' AND kind='city';


-- Milwaukee
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/milwaukee-wi' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'wisconsin-events/milwaukee/best-christmas-activities', 'city', 'en', 'Milwaukee', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-WI/milwaukee',
         'wisconsin-events', '/wisconsin-events/milwaukee/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/wisconsin-events/milwaukee/best-christmas-activities');
UPDATE pages SET city_path='/wisconsin-events/milwaukee/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/milwaukee-wi';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/wisconsin-events/milwaukee/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/milwaukee-wi'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/milwaukee-wi',
         '{"to":"/wisconsin-events/milwaukee/best-christmas-activities","place_id":"US-WI/milwaukee"}');
SELECT path, status, folder FROM pages WHERE place_id='US-WI/milwaukee' AND kind='city';


-- Plano
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/plano-tx' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'texas-events/plano/best-christmas-activities', 'city', 'en', 'Plano', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-TX/plano',
         'texas-events', '/texas-events/plano/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/texas-events/plano/best-christmas-activities');
UPDATE pages SET city_path='/texas-events/plano/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/plano-tx';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/texas-events/plano/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/plano-tx'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/plano-tx',
         '{"to":"/texas-events/plano/best-christmas-activities","place_id":"US-TX/plano"}');
SELECT path, status, folder FROM pages WHERE place_id='US-TX/plano' AND kind='city';


-- Richmond
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/richmond-va' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'virginia-events/richmond/best-christmas-activities', 'city', 'en', 'Richmond', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-VA/richmond',
         'virginia-events', '/virginia-events/richmond/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/virginia-events/richmond/best-christmas-activities');
UPDATE pages SET city_path='/virginia-events/richmond/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/richmond-va';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/virginia-events/richmond/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/richmond-va'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/richmond-va',
         '{"to":"/virginia-events/richmond/best-christmas-activities","place_id":"US-VA/richmond"}');
SELECT path, status, folder FROM pages WHERE place_id='US-VA/richmond' AND kind='city';


-- West Palm Beach
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/west-palm-beach-fl' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'florida-events/west-palm-beach/best-christmas-activities', 'city', 'en', 'West Palm Beach', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-FL/west-palm-beach',
         'florida-events', '/florida-events/west-palm-beach/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/florida-events/west-palm-beach/best-christmas-activities');
UPDATE pages SET city_path='/florida-events/west-palm-beach/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/west-palm-beach-fl';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/florida-events/west-palm-beach/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/west-palm-beach-fl'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/west-palm-beach-fl',
         '{"to":"/florida-events/west-palm-beach/best-christmas-activities","place_id":"US-FL/west-palm-beach"}');
SELECT path, status, folder FROM pages WHERE place_id='US-FL/west-palm-beach' AND kind='city';


-- Albuquerque
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/albuquerque-nm' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'new-mexico-events/albuquerque/best-christmas-activities', 'city', 'en', 'Albuquerque', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-NM/albuquerque',
         'new-mexico-events', '/new-mexico-events/albuquerque/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/new-mexico-events/albuquerque/best-christmas-activities');
UPDATE pages SET city_path='/new-mexico-events/albuquerque/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/albuquerque-nm';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/new-mexico-events/albuquerque/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/albuquerque-nm'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/albuquerque-nm',
         '{"to":"/new-mexico-events/albuquerque/best-christmas-activities","place_id":"US-NM/albuquerque"}');
SELECT path, status, folder FROM pages WHERE place_id='US-NM/albuquerque' AND kind='city';


-- Sarasota
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/sarasota-fl' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'florida-events/sarasota/best-christmas-activities', 'city', 'en', 'Sarasota', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-FL/sarasota',
         'florida-events', '/florida-events/sarasota/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/florida-events/sarasota/best-christmas-activities');
UPDATE pages SET city_path='/florida-events/sarasota/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/sarasota-fl';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/florida-events/sarasota/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/sarasota-fl'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/sarasota-fl',
         '{"to":"/florida-events/sarasota/best-christmas-activities","place_id":"US-FL/sarasota"}');
SELECT path, status, folder FROM pages WHERE place_id='US-FL/sarasota' AND kind='city';


-- Tucson
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/tucson-az' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'arizona-events/tucson/best-christmas-activities', 'city', 'en', 'Tucson', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-AZ/tucson',
         'arizona-events', '/arizona-events/tucson/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/arizona-events/tucson/best-christmas-activities');
UPDATE pages SET city_path='/arizona-events/tucson/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/tucson-az';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/arizona-events/tucson/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/tucson-az'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/tucson-az',
         '{"to":"/arizona-events/tucson/best-christmas-activities","place_id":"US-AZ/tucson"}');
SELECT path, status, folder FROM pages WHERE place_id='US-AZ/tucson' AND kind='city';


-- Akron
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/akron-oh' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'ohio-events/akron/best-christmas-activities', 'city', 'en', 'Akron', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-OH/akron',
         'ohio-events', '/ohio-events/akron/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/ohio-events/akron/best-christmas-activities');
UPDATE pages SET city_path='/ohio-events/akron/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/akron-oh';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/ohio-events/akron/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/akron-oh'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/akron-oh',
         '{"to":"/ohio-events/akron/best-christmas-activities","place_id":"US-OH/akron"}');
SELECT path, status, folder FROM pages WHERE place_id='US-OH/akron' AND kind='city';


-- Tampa
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/tampa-fl' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'florida-events/tampa/best-christmas-activities', 'city', 'en', 'Tampa', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-FL/tampa',
         'florida-events', '/florida-events/tampa/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/florida-events/tampa/best-christmas-activities');
UPDATE pages SET city_path='/florida-events/tampa/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/tampa-fl';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/florida-events/tampa/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/tampa-fl'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/tampa-fl',
         '{"to":"/florida-events/tampa/best-christmas-activities","place_id":"US-FL/tampa"}');
SELECT path, status, folder FROM pages WHERE place_id='US-FL/tampa' AND kind='city';

