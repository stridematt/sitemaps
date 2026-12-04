-- Dec 4 2026: batch 7 flagships move to their state collections (one run).
-- Run once:  npx wrangler d1 execute rally-events --remote --file tools/moves/batch7.sql

-- Gainesville
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/gainesville-fl' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'florida-events/gainesville/best-christmas-activities', 'city', 'en', 'Gainesville', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-FL/gainesville',
         'florida-events', '/florida-events/gainesville/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/florida-events/gainesville/best-christmas-activities');
UPDATE pages SET city_path='/florida-events/gainesville/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/gainesville-fl';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/florida-events/gainesville/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/gainesville-fl'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/gainesville-fl',
         '{"to":"/florida-events/gainesville/best-christmas-activities","place_id":"US-FL/gainesville"}');
SELECT path, status, folder FROM pages WHERE place_id='US-FL/gainesville' AND kind='city';


-- Des Moines
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/des-moines-ia' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'iowa-events/des-moines/best-christmas-activities', 'city', 'en', 'Des Moines', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-IA/des-moines',
         'iowa-events', '/iowa-events/des-moines/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/iowa-events/des-moines/best-christmas-activities');
UPDATE pages SET city_path='/iowa-events/des-moines/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/des-moines-ia';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/iowa-events/des-moines/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/des-moines-ia'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/des-moines-ia',
         '{"to":"/iowa-events/des-moines/best-christmas-activities","place_id":"US-IA/des-moines"}');
SELECT path, status, folder FROM pages WHERE place_id='US-IA/des-moines' AND kind='city';


-- Savannah
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/savannah-ga' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'georgia-events/savannah/best-christmas-activities', 'city', 'en', 'Savannah', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-GA/savannah',
         'georgia-events', '/georgia-events/savannah/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/georgia-events/savannah/best-christmas-activities');
UPDATE pages SET city_path='/georgia-events/savannah/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/savannah-ga';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/georgia-events/savannah/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/savannah-ga'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/savannah-ga',
         '{"to":"/georgia-events/savannah/best-christmas-activities","place_id":"US-GA/savannah"}');
SELECT path, status, folder FROM pages WHERE place_id='US-GA/savannah' AND kind='city';


-- Sacramento
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/sacramento-ca' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'california-events/sacramento/best-christmas-activities', 'city', 'en', 'Sacramento', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-CA/sacramento',
         'california-events', '/california-events/sacramento/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/california-events/sacramento/best-christmas-activities');
UPDATE pages SET city_path='/california-events/sacramento/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/sacramento-ca';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/california-events/sacramento/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/sacramento-ca'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/sacramento-ca',
         '{"to":"/california-events/sacramento/best-christmas-activities","place_id":"US-CA/sacramento"}');
SELECT path, status, folder FROM pages WHERE place_id='US-CA/sacramento' AND kind='city';


-- St. Louis
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/st-louis-mo' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'missouri-events/st-louis/best-christmas-activities', 'city', 'en', 'St. Louis', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-MO/st-louis',
         'missouri-events', '/missouri-events/st-louis/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/missouri-events/st-louis/best-christmas-activities');
UPDATE pages SET city_path='/missouri-events/st-louis/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/st-louis-mo';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/missouri-events/st-louis/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/st-louis-mo'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/st-louis-mo',
         '{"to":"/missouri-events/st-louis/best-christmas-activities","place_id":"US-MO/st-louis"}');
SELECT path, status, folder FROM pages WHERE place_id='US-MO/st-louis' AND kind='city';


-- Springfield
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/springfield-mo' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'missouri-events/springfield/best-christmas-activities', 'city', 'en', 'Springfield', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-MO/springfield',
         'missouri-events', '/missouri-events/springfield/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/missouri-events/springfield/best-christmas-activities');
UPDATE pages SET city_path='/missouri-events/springfield/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/springfield-mo';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/missouri-events/springfield/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/springfield-mo'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/springfield-mo',
         '{"to":"/missouri-events/springfield/best-christmas-activities","place_id":"US-MO/springfield"}');
SELECT path, status, folder FROM pages WHERE place_id='US-MO/springfield' AND kind='city';


-- Pittsburgh
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/pittsburgh-pa' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'pennsylvania-events/pittsburgh/best-christmas-activities', 'city', 'en', 'Pittsburgh', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-PA/pittsburgh',
         'pennsylvania-events', '/pennsylvania-events/pittsburgh/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/pennsylvania-events/pittsburgh/best-christmas-activities');
UPDATE pages SET city_path='/pennsylvania-events/pittsburgh/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/pittsburgh-pa';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/pennsylvania-events/pittsburgh/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/pittsburgh-pa'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/pittsburgh-pa',
         '{"to":"/pennsylvania-events/pittsburgh/best-christmas-activities","place_id":"US-PA/pittsburgh"}');
SELECT path, status, folder FROM pages WHERE place_id='US-PA/pittsburgh' AND kind='city';


-- Little Rock
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/little-rock-ar' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'arkansas-events/little-rock/best-christmas-activities', 'city', 'en', 'Little Rock', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-AR/little-rock',
         'arkansas-events', '/arkansas-events/little-rock/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/arkansas-events/little-rock/best-christmas-activities');
UPDATE pages SET city_path='/arkansas-events/little-rock/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/little-rock-ar';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/arkansas-events/little-rock/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/little-rock-ar'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/little-rock-ar',
         '{"to":"/arkansas-events/little-rock/best-christmas-activities","place_id":"US-AR/little-rock"}');
SELECT path, status, folder FROM pages WHERE place_id='US-AR/little-rock' AND kind='city';


-- Aurora
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/aurora-co' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'colorado-events/aurora/best-christmas-activities', 'city', 'en', 'Aurora', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-CO/aurora',
         'colorado-events', '/colorado-events/aurora/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/colorado-events/aurora/best-christmas-activities');
UPDATE pages SET city_path='/colorado-events/aurora/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/aurora-co';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/colorado-events/aurora/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/aurora-co'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/aurora-co',
         '{"to":"/colorado-events/aurora/best-christmas-activities","place_id":"US-CO/aurora"}');
SELECT path, status, folder FROM pages WHERE place_id='US-CO/aurora' AND kind='city';


-- Waukegan
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/waukegan-il' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'illinois-events/waukegan/best-christmas-activities', 'city', 'en', 'Waukegan', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-IL/waukegan',
         'illinois-events', '/illinois-events/waukegan/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/illinois-events/waukegan/best-christmas-activities');
UPDATE pages SET city_path='/illinois-events/waukegan/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/waukegan-il';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/illinois-events/waukegan/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/waukegan-il'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/waukegan-il',
         '{"to":"/illinois-events/waukegan/best-christmas-activities","place_id":"US-IL/waukegan"}');
SELECT path, status, folder FROM pages WHERE place_id='US-IL/waukegan' AND kind='city';


-- Roanoke
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/roanoke-va' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'virginia-events/roanoke/best-christmas-activities', 'city', 'en', 'Roanoke', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-VA/roanoke',
         'virginia-events', '/virginia-events/roanoke/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/virginia-events/roanoke/best-christmas-activities');
UPDATE pages SET city_path='/virginia-events/roanoke/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/roanoke-va';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/virginia-events/roanoke/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/roanoke-va'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/roanoke-va',
         '{"to":"/virginia-events/roanoke/best-christmas-activities","place_id":"US-VA/roanoke"}');
SELECT path, status, folder FROM pages WHERE place_id='US-VA/roanoke' AND kind='city';


-- Durham
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/durham-nc' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'north-carolina-events/durham/best-christmas-activities', 'city', 'en', 'Durham', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-NC/durham',
         'north-carolina-events', '/north-carolina-events/durham/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/north-carolina-events/durham/best-christmas-activities');
UPDATE pages SET city_path='/north-carolina-events/durham/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/durham-nc';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/north-carolina-events/durham/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/durham-nc'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/durham-nc',
         '{"to":"/north-carolina-events/durham/best-christmas-activities","place_id":"US-NC/durham"}');
SELECT path, status, folder FROM pages WHERE place_id='US-NC/durham' AND kind='city';


-- Birmingham
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/birmingham-al' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'alabama-events/birmingham/best-christmas-activities', 'city', 'en', 'Birmingham', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-AL/birmingham',
         'alabama-events', '/alabama-events/birmingham/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/alabama-events/birmingham/best-christmas-activities');
UPDATE pages SET city_path='/alabama-events/birmingham/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/birmingham-al';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/alabama-events/birmingham/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/birmingham-al'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/birmingham-al',
         '{"to":"/alabama-events/birmingham/best-christmas-activities","place_id":"US-AL/birmingham"}');
SELECT path, status, folder FROM pages WHERE place_id='US-AL/birmingham' AND kind='city';


-- Athens
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/athens-ga' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'georgia-events/athens/best-christmas-activities', 'city', 'en', 'Athens', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-GA/athens',
         'georgia-events', '/georgia-events/athens/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/georgia-events/athens/best-christmas-activities');
UPDATE pages SET city_path='/georgia-events/athens/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/athens-ga';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/georgia-events/athens/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/athens-ga'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/athens-ga',
         '{"to":"/georgia-events/athens/best-christmas-activities","place_id":"US-GA/athens"}');
SELECT path, status, folder FROM pages WHERE place_id='US-GA/athens' AND kind='city';


-- Montgomery
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/montgomery-al' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'alabama-events/montgomery/best-christmas-activities', 'city', 'en', 'Montgomery', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-AL/montgomery',
         'alabama-events', '/alabama-events/montgomery/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/alabama-events/montgomery/best-christmas-activities');
UPDATE pages SET city_path='/alabama-events/montgomery/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/montgomery-al';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/alabama-events/montgomery/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/montgomery-al'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/montgomery-al',
         '{"to":"/alabama-events/montgomery/best-christmas-activities","place_id":"US-AL/montgomery"}');
SELECT path, status, folder FROM pages WHERE place_id='US-AL/montgomery' AND kind='city';


-- Cincinnati
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/cincinnati-oh' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'ohio-events/cincinnati/best-christmas-activities', 'city', 'en', 'Cincinnati', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-OH/cincinnati',
         'ohio-events', '/ohio-events/cincinnati/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/ohio-events/cincinnati/best-christmas-activities');
UPDATE pages SET city_path='/ohio-events/cincinnati/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/cincinnati-oh';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/ohio-events/cincinnati/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/cincinnati-oh'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/cincinnati-oh',
         '{"to":"/ohio-events/cincinnati/best-christmas-activities","place_id":"US-OH/cincinnati"}');
SELECT path, status, folder FROM pages WHERE place_id='US-OH/cincinnati' AND kind='city';


-- Fort Worth
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/fort-worth-tx' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'texas-events/fort-worth/best-christmas-activities', 'city', 'en', 'Fort Worth', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-TX/fort-worth',
         'texas-events', '/texas-events/fort-worth/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/texas-events/fort-worth/best-christmas-activities');
UPDATE pages SET city_path='/texas-events/fort-worth/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/fort-worth-tx';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/texas-events/fort-worth/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/fort-worth-tx'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/fort-worth-tx',
         '{"to":"/texas-events/fort-worth/best-christmas-activities","place_id":"US-TX/fort-worth"}');
SELECT path, status, folder FROM pages WHERE place_id='US-TX/fort-worth' AND kind='city';


-- Scottsdale
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/scottsdale-az' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'arizona-events/scottsdale/best-christmas-activities', 'city', 'en', 'Scottsdale', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-AZ/scottsdale',
         'arizona-events', '/arizona-events/scottsdale/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/arizona-events/scottsdale/best-christmas-activities');
UPDATE pages SET city_path='/arizona-events/scottsdale/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/scottsdale-az';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/arizona-events/scottsdale/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/scottsdale-az'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/scottsdale-az',
         '{"to":"/arizona-events/scottsdale/best-christmas-activities","place_id":"US-AZ/scottsdale"}');
SELECT path, status, folder FROM pages WHERE place_id='US-AZ/scottsdale' AND kind='city';


-- Norfolk
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/norfolk-va' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'virginia-events/norfolk/best-christmas-activities', 'city', 'en', 'Norfolk', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-VA/norfolk',
         'virginia-events', '/virginia-events/norfolk/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/virginia-events/norfolk/best-christmas-activities');
UPDATE pages SET city_path='/virginia-events/norfolk/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/norfolk-va';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/virginia-events/norfolk/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/norfolk-va'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/norfolk-va',
         '{"to":"/virginia-events/norfolk/best-christmas-activities","place_id":"US-VA/norfolk"}');
SELECT path, status, folder FROM pages WHERE place_id='US-VA/norfolk' AND kind='city';


-- Lansing
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/lansing-mi' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'michigan-events/lansing/best-christmas-activities', 'city', 'en', 'Lansing', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-MI/lansing',
         'michigan-events', '/michigan-events/lansing/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/michigan-events/lansing/best-christmas-activities');
UPDATE pages SET city_path='/michigan-events/lansing/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/lansing-mi';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/michigan-events/lansing/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/lansing-mi'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/lansing-mi',
         '{"to":"/michigan-events/lansing/best-christmas-activities","place_id":"US-MI/lansing"}');
SELECT path, status, folder FROM pages WHERE place_id='US-MI/lansing' AND kind='city';

