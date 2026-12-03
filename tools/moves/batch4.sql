-- Dec 3 2026: batch 4 flagships move to their state collections (one run).
-- Run once:  npx wrangler d1 execute rally-events --remote --file tools/moves/batch4.sql

-- Wichita
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/wichita-ks' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'kansas-events/wichita/best-christmas-activities', 'city', 'en', 'Wichita', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-KS/wichita',
         'kansas-events', '/kansas-events/wichita/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/kansas-events/wichita/best-christmas-activities');
UPDATE pages SET city_path='/kansas-events/wichita/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/wichita-ks';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/kansas-events/wichita/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/wichita-ks'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/wichita-ks',
         '{"to":"/kansas-events/wichita/best-christmas-activities","place_id":"US-KS/wichita"}');
SELECT path, status, folder FROM pages WHERE place_id='US-KS/wichita' AND kind='city';


-- Kansas City
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/kansas-city-mo' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'missouri-events/kansas-city/best-christmas-activities', 'city', 'en', 'Kansas City', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-MO/kansas-city',
         'missouri-events', '/missouri-events/kansas-city/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/missouri-events/kansas-city/best-christmas-activities');
UPDATE pages SET city_path='/missouri-events/kansas-city/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/kansas-city-mo';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/missouri-events/kansas-city/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/kansas-city-mo'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/kansas-city-mo',
         '{"to":"/missouri-events/kansas-city/best-christmas-activities","place_id":"US-MO/kansas-city"}');
SELECT path, status, folder FROM pages WHERE place_id='US-MO/kansas-city' AND kind='city';


-- Orlando
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/orlando-fl' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'florida-events/orlando/best-christmas-activities', 'city', 'en', 'Orlando', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-FL/orlando',
         'florida-events', '/florida-events/orlando/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/florida-events/orlando/best-christmas-activities');
UPDATE pages SET city_path='/florida-events/orlando/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/orlando-fl';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/florida-events/orlando/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/orlando-fl'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/orlando-fl',
         '{"to":"/florida-events/orlando/best-christmas-activities","place_id":"US-FL/orlando"}');
SELECT path, status, folder FROM pages WHERE place_id='US-FL/orlando' AND kind='city';


-- Salt Lake City
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/salt-lake-city-ut' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'utah-events/salt-lake-city/best-christmas-activities', 'city', 'en', 'Salt Lake City', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-UT/salt-lake-city',
         'utah-events', '/utah-events/salt-lake-city/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/utah-events/salt-lake-city/best-christmas-activities');
UPDATE pages SET city_path='/utah-events/salt-lake-city/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/salt-lake-city-ut';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/utah-events/salt-lake-city/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/salt-lake-city-ut'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/salt-lake-city-ut',
         '{"to":"/utah-events/salt-lake-city/best-christmas-activities","place_id":"US-UT/salt-lake-city"}');
SELECT path, status, folder FROM pages WHERE place_id='US-UT/salt-lake-city' AND kind='city';


-- Atlanta
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/atlanta-ga' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'georgia-events/atlanta/best-christmas-activities', 'city', 'en', 'Atlanta', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-GA/atlanta',
         'georgia-events', '/georgia-events/atlanta/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/georgia-events/atlanta/best-christmas-activities');
UPDATE pages SET city_path='/georgia-events/atlanta/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/atlanta-ga';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/georgia-events/atlanta/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/atlanta-ga'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/atlanta-ga',
         '{"to":"/georgia-events/atlanta/best-christmas-activities","place_id":"US-GA/atlanta"}');
SELECT path, status, folder FROM pages WHERE place_id='US-GA/atlanta' AND kind='city';


-- Baltimore
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/baltimore-md' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'maryland-events/baltimore/best-christmas-activities', 'city', 'en', 'Baltimore', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-MD/baltimore',
         'maryland-events', '/maryland-events/baltimore/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/maryland-events/baltimore/best-christmas-activities');
UPDATE pages SET city_path='/maryland-events/baltimore/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/baltimore-md';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/maryland-events/baltimore/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/baltimore-md'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/baltimore-md',
         '{"to":"/maryland-events/baltimore/best-christmas-activities","place_id":"US-MD/baltimore"}');
SELECT path, status, folder FROM pages WHERE place_id='US-MD/baltimore' AND kind='city';


-- St. Petersburg
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/st-petersburg-fl' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'florida-events/st-petersburg/best-christmas-activities', 'city', 'en', 'St. Petersburg', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-FL/st-petersburg',
         'florida-events', '/florida-events/st-petersburg/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/florida-events/st-petersburg/best-christmas-activities');
UPDATE pages SET city_path='/florida-events/st-petersburg/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/st-petersburg-fl';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/florida-events/st-petersburg/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/st-petersburg-fl'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/st-petersburg-fl',
         '{"to":"/florida-events/st-petersburg/best-christmas-activities","place_id":"US-FL/st-petersburg"}');
SELECT path, status, folder FROM pages WHERE place_id='US-FL/st-petersburg' AND kind='city';


-- Grand Rapids
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/grand-rapids-mi' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'michigan-events/grand-rapids/best-christmas-activities', 'city', 'en', 'Grand Rapids', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-MI/grand-rapids',
         'michigan-events', '/michigan-events/grand-rapids/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/michigan-events/grand-rapids/best-christmas-activities');
UPDATE pages SET city_path='/michigan-events/grand-rapids/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/grand-rapids-mi';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/michigan-events/grand-rapids/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/grand-rapids-mi'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/grand-rapids-mi',
         '{"to":"/michigan-events/grand-rapids/best-christmas-activities","place_id":"US-MI/grand-rapids"}');
SELECT path, status, folder FROM pages WHERE place_id='US-MI/grand-rapids' AND kind='city';


-- Raleigh
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/raleigh-nc' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'north-carolina-events/raleigh/best-christmas-activities', 'city', 'en', 'Raleigh', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-NC/raleigh',
         'north-carolina-events', '/north-carolina-events/raleigh/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/north-carolina-events/raleigh/best-christmas-activities');
UPDATE pages SET city_path='/north-carolina-events/raleigh/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/raleigh-nc';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/north-carolina-events/raleigh/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/raleigh-nc'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/raleigh-nc',
         '{"to":"/north-carolina-events/raleigh/best-christmas-activities","place_id":"US-NC/raleigh"}');
SELECT path, status, folder FROM pages WHERE place_id='US-NC/raleigh' AND kind='city';


-- Fort Myers
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/fort-myers-fl' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'florida-events/fort-myers/best-christmas-activities', 'city', 'en', 'Fort Myers', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-FL/fort-myers',
         'florida-events', '/florida-events/fort-myers/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/florida-events/fort-myers/best-christmas-activities');
UPDATE pages SET city_path='/florida-events/fort-myers/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/fort-myers-fl';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/florida-events/fort-myers/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/fort-myers-fl'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/fort-myers-fl',
         '{"to":"/florida-events/fort-myers/best-christmas-activities","place_id":"US-FL/fort-myers"}');
SELECT path, status, folder FROM pages WHERE place_id='US-FL/fort-myers' AND kind='city';

