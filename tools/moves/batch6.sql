-- Dec 3 2026: batch 6 flagships move to their state collections (one run).
-- Run once:  npx wrangler d1 execute rally-events --remote --file tools/moves/batch6.sql

-- Baton Rouge
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/baton-rouge-la' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'louisiana-events/baton-rouge/best-christmas-activities', 'city', 'en', 'Baton Rouge', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-LA/baton-rouge',
         'louisiana-events', '/louisiana-events/baton-rouge/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/louisiana-events/baton-rouge/best-christmas-activities');
UPDATE pages SET city_path='/louisiana-events/baton-rouge/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/baton-rouge-la';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/louisiana-events/baton-rouge/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/baton-rouge-la'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/baton-rouge-la',
         '{"to":"/louisiana-events/baton-rouge/best-christmas-activities","place_id":"US-LA/baton-rouge"}');
SELECT path, status, folder FROM pages WHERE place_id='US-LA/baton-rouge' AND kind='city';


-- Winston-Salem
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/winston-salem-nc' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'north-carolina-events/winston-salem/best-christmas-activities', 'city', 'en', 'Winston-Salem', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-NC/winston-salem',
         'north-carolina-events', '/north-carolina-events/winston-salem/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/north-carolina-events/winston-salem/best-christmas-activities');
UPDATE pages SET city_path='/north-carolina-events/winston-salem/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/winston-salem-nc';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/north-carolina-events/winston-salem/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/winston-salem-nc'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/winston-salem-nc',
         '{"to":"/north-carolina-events/winston-salem/best-christmas-activities","place_id":"US-NC/winston-salem"}');
SELECT path, status, folder FROM pages WHERE place_id='US-NC/winston-salem' AND kind='city';


-- Lancaster
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/lancaster-pa' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'pennsylvania-events/lancaster/best-christmas-activities', 'city', 'en', 'Lancaster', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-PA/lancaster',
         'pennsylvania-events', '/pennsylvania-events/lancaster/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/pennsylvania-events/lancaster/best-christmas-activities');
UPDATE pages SET city_path='/pennsylvania-events/lancaster/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/lancaster-pa';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/pennsylvania-events/lancaster/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/lancaster-pa'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/lancaster-pa',
         '{"to":"/pennsylvania-events/lancaster/best-christmas-activities","place_id":"US-PA/lancaster"}');
SELECT path, status, folder FROM pages WHERE place_id='US-PA/lancaster' AND kind='city';


-- Portland
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/portland-or' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'oregon-events/portland/best-christmas-activities', 'city', 'en', 'Portland', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-OR/portland',
         'oregon-events', '/oregon-events/portland/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/oregon-events/portland/best-christmas-activities');
UPDATE pages SET city_path='/oregon-events/portland/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/portland-or';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/oregon-events/portland/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/portland-or'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/portland-or',
         '{"to":"/oregon-events/portland/best-christmas-activities","place_id":"US-OR/portland"}');
SELECT path, status, folder FROM pages WHERE place_id='US-OR/portland' AND kind='city';


-- Reno
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/reno-nv' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'nevada-events/reno/best-christmas-activities', 'city', 'en', 'Reno', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-NV/reno',
         'nevada-events', '/nevada-events/reno/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/nevada-events/reno/best-christmas-activities');
UPDATE pages SET city_path='/nevada-events/reno/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/reno-nv';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/nevada-events/reno/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/reno-nv'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/reno-nv',
         '{"to":"/nevada-events/reno/best-christmas-activities","place_id":"US-NV/reno"}');
SELECT path, status, folder FROM pages WHERE place_id='US-NV/reno' AND kind='city';


-- New Orleans
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/new-orleans-la' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'louisiana-events/new-orleans/best-christmas-activities', 'city', 'en', 'New Orleans', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-LA/new-orleans',
         'louisiana-events', '/louisiana-events/new-orleans/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/louisiana-events/new-orleans/best-christmas-activities');
UPDATE pages SET city_path='/louisiana-events/new-orleans/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/new-orleans-la';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/louisiana-events/new-orleans/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/new-orleans-la'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/new-orleans-la',
         '{"to":"/louisiana-events/new-orleans/best-christmas-activities","place_id":"US-LA/new-orleans"}');
SELECT path, status, folder FROM pages WHERE place_id='US-LA/new-orleans' AND kind='city';


-- Tacoma
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/tacoma-wa' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'washington-events/tacoma/best-christmas-activities', 'city', 'en', 'Tacoma', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-WA/tacoma',
         'washington-events', '/washington-events/tacoma/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/washington-events/tacoma/best-christmas-activities');
UPDATE pages SET city_path='/washington-events/tacoma/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/tacoma-wa';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/washington-events/tacoma/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/tacoma-wa'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/tacoma-wa',
         '{"to":"/washington-events/tacoma/best-christmas-activities","place_id":"US-WA/tacoma"}');
SELECT path, status, folder FROM pages WHERE place_id='US-WA/tacoma' AND kind='city';


-- Corpus Christi
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/corpus-christi-tx' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'texas-events/corpus-christi/best-christmas-activities', 'city', 'en', 'Corpus Christi', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-TX/corpus-christi',
         'texas-events', '/texas-events/corpus-christi/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/texas-events/corpus-christi/best-christmas-activities');
UPDATE pages SET city_path='/texas-events/corpus-christi/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/corpus-christi-tx';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/texas-events/corpus-christi/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/corpus-christi-tx'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/corpus-christi-tx',
         '{"to":"/texas-events/corpus-christi/best-christmas-activities","place_id":"US-TX/corpus-christi"}');
SELECT path, status, folder FROM pages WHERE place_id='US-TX/corpus-christi' AND kind='city';


-- Greensboro
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/greensboro-nc' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'north-carolina-events/greensboro/best-christmas-activities', 'city', 'en', 'Greensboro', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-NC/greensboro',
         'north-carolina-events', '/north-carolina-events/greensboro/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/north-carolina-events/greensboro/best-christmas-activities');
UPDATE pages SET city_path='/north-carolina-events/greensboro/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/greensboro-nc';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/north-carolina-events/greensboro/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/greensboro-nc'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/greensboro-nc',
         '{"to":"/north-carolina-events/greensboro/best-christmas-activities","place_id":"US-NC/greensboro"}');
SELECT path, status, folder FROM pages WHERE place_id='US-NC/greensboro' AND kind='city';


-- Knoxville
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/knoxville-tn' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'tennessee-events/knoxville/best-christmas-activities', 'city', 'en', 'Knoxville', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-TN/knoxville',
         'tennessee-events', '/tennessee-events/knoxville/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/tennessee-events/knoxville/best-christmas-activities');
UPDATE pages SET city_path='/tennessee-events/knoxville/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/knoxville-tn';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/tennessee-events/knoxville/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/knoxville-tn'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/knoxville-tn',
         '{"to":"/tennessee-events/knoxville/best-christmas-activities","place_id":"US-TN/knoxville"}');
SELECT path, status, folder FROM pages WHERE place_id='US-TN/knoxville' AND kind='city';

