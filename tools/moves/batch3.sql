-- Dec 3 2026: batch 3 flagships move to their state collections (one run).
-- Run once:  npx wrangler d1 execute rally-events --remote --file tools/moves/batch3.sql

-- Columbus
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/columbus-oh' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'ohio-events/columbus/best-christmas-activities', 'city', 'en', 'Columbus', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-OH/columbus',
         'ohio-events', '/ohio-events/columbus/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/ohio-events/columbus/best-christmas-activities');
UPDATE pages SET city_path='/ohio-events/columbus/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/columbus-oh';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/ohio-events/columbus/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/columbus-oh'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/columbus-oh',
         '{"to":"/ohio-events/columbus/best-christmas-activities","place_id":"US-OH/columbus"}');
SELECT path, status, folder FROM pages WHERE place_id='US-OH/columbus' AND kind='city';


-- Jacksonville
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/jacksonville-fl' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'florida-events/jacksonville/best-christmas-activities', 'city', 'en', 'Jacksonville', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-FL/jacksonville',
         'florida-events', '/florida-events/jacksonville/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/florida-events/jacksonville/best-christmas-activities');
UPDATE pages SET city_path='/florida-events/jacksonville/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/jacksonville-fl';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/florida-events/jacksonville/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/jacksonville-fl'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/jacksonville-fl',
         '{"to":"/florida-events/jacksonville/best-christmas-activities","place_id":"US-FL/jacksonville"}');
SELECT path, status, folder FROM pages WHERE place_id='US-FL/jacksonville' AND kind='city';


-- San Jose
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/san-jose-ca' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'california-events/san-jose/best-christmas-activities', 'city', 'en', 'San Jose', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-CA/san-jose',
         'california-events', '/california-events/san-jose/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/california-events/san-jose/best-christmas-activities');
UPDATE pages SET city_path='/california-events/san-jose/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/san-jose-ca';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/california-events/san-jose/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/san-jose-ca'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/san-jose-ca',
         '{"to":"/california-events/san-jose/best-christmas-activities","place_id":"US-CA/san-jose"}');
SELECT path, status, folder FROM pages WHERE place_id='US-CA/san-jose' AND kind='city';


-- Charlotte
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/charlotte-nc' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'north-carolina-events/charlotte/best-christmas-activities', 'city', 'en', 'Charlotte', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-NC/charlotte',
         'north-carolina-events', '/north-carolina-events/charlotte/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/north-carolina-events/charlotte/best-christmas-activities');
UPDATE pages SET city_path='/north-carolina-events/charlotte/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/charlotte-nc';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/north-carolina-events/charlotte/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/charlotte-nc'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/charlotte-nc',
         '{"to":"/north-carolina-events/charlotte/best-christmas-activities","place_id":"US-NC/charlotte"}');
SELECT path, status, folder FROM pages WHERE place_id='US-NC/charlotte' AND kind='city';


-- San Francisco
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/san-francisco-ca' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'california-events/san-francisco/best-christmas-activities', 'city', 'en', 'San Francisco', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-CA/san-francisco',
         'california-events', '/california-events/san-francisco/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/california-events/san-francisco/best-christmas-activities');
UPDATE pages SET city_path='/california-events/san-francisco/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/san-francisco-ca';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/california-events/san-francisco/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/san-francisco-ca'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/san-francisco-ca',
         '{"to":"/california-events/san-francisco/best-christmas-activities","place_id":"US-CA/san-francisco"}');
SELECT path, status, folder FROM pages WHERE place_id='US-CA/san-francisco' AND kind='city';


-- Indianapolis
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/indianapolis-in' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'indiana-events/indianapolis/best-christmas-activities', 'city', 'en', 'Indianapolis', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-IN/indianapolis',
         'indiana-events', '/indiana-events/indianapolis/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/indiana-events/indianapolis/best-christmas-activities');
UPDATE pages SET city_path='/indiana-events/indianapolis/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/indianapolis-in';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/indiana-events/indianapolis/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/indianapolis-in'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/indianapolis-in',
         '{"to":"/indiana-events/indianapolis/best-christmas-activities","place_id":"US-IN/indianapolis"}');
SELECT path, status, folder FROM pages WHERE place_id='US-IN/indianapolis' AND kind='city';


-- Nashville
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/nashville-tn' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'tennessee-events/nashville/best-christmas-activities', 'city', 'en', 'Nashville', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-TN/nashville',
         'tennessee-events', '/tennessee-events/nashville/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/tennessee-events/nashville/best-christmas-activities');
UPDATE pages SET city_path='/tennessee-events/nashville/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/nashville-tn';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/tennessee-events/nashville/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/nashville-tn'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/nashville-tn',
         '{"to":"/tennessee-events/nashville/best-christmas-activities","place_id":"US-TN/nashville"}');
SELECT path, status, folder FROM pages WHERE place_id='US-TN/nashville' AND kind='city';


-- Seattle
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/seattle-wa' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'washington-events/seattle/best-christmas-activities', 'city', 'en', 'Seattle', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-WA/seattle',
         'washington-events', '/washington-events/seattle/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/washington-events/seattle/best-christmas-activities');
UPDATE pages SET city_path='/washington-events/seattle/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/seattle-wa';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/washington-events/seattle/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/seattle-wa'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/seattle-wa',
         '{"to":"/washington-events/seattle/best-christmas-activities","place_id":"US-WA/seattle"}');
SELECT path, status, folder FROM pages WHERE place_id='US-WA/seattle' AND kind='city';


-- Denver
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/denver-co' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'colorado-events/denver/best-christmas-activities', 'city', 'en', 'Denver', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-CO/denver',
         'colorado-events', '/colorado-events/denver/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/colorado-events/denver/best-christmas-activities');
UPDATE pages SET city_path='/colorado-events/denver/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/denver-co';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/colorado-events/denver/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/denver-co'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/denver-co',
         '{"to":"/colorado-events/denver/best-christmas-activities","place_id":"US-CO/denver"}');
SELECT path, status, folder FROM pages WHERE place_id='US-CO/denver' AND kind='city';


-- Oklahoma City
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/oklahoma-city-ok' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'oklahoma-events/oklahoma-city/best-christmas-activities', 'city', 'en', 'Oklahoma City', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-OK/oklahoma-city',
         'oklahoma-events', '/oklahoma-events/oklahoma-city/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/oklahoma-events/oklahoma-city/best-christmas-activities');
UPDATE pages SET city_path='/oklahoma-events/oklahoma-city/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/oklahoma-city-ok';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/oklahoma-events/oklahoma-city/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/oklahoma-city-ok'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/oklahoma-city-ok',
         '{"to":"/oklahoma-events/oklahoma-city/best-christmas-activities","place_id":"US-OK/oklahoma-city"}');
SELECT path, status, folder FROM pages WHERE place_id='US-OK/oklahoma-city' AND kind='city';


-- El Paso
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/el-paso-tx' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'texas-events/el-paso/best-christmas-activities', 'city', 'en', 'El Paso', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-TX/el-paso',
         'texas-events', '/texas-events/el-paso/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/texas-events/el-paso/best-christmas-activities');
UPDATE pages SET city_path='/texas-events/el-paso/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/el-paso-tx';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/texas-events/el-paso/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/el-paso-tx'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/el-paso-tx',
         '{"to":"/texas-events/el-paso/best-christmas-activities","place_id":"US-TX/el-paso"}');
SELECT path, status, folder FROM pages WHERE place_id='US-TX/el-paso' AND kind='city';


-- Boston
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/boston-ma' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'massachusetts-events/boston/best-christmas-activities', 'city', 'en', 'Boston', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-MA/boston',
         'massachusetts-events', '/massachusetts-events/boston/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/massachusetts-events/boston/best-christmas-activities');
UPDATE pages SET city_path='/massachusetts-events/boston/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/boston-ma';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/massachusetts-events/boston/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/boston-ma'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/boston-ma',
         '{"to":"/massachusetts-events/boston/best-christmas-activities","place_id":"US-MA/boston"}');
SELECT path, status, folder FROM pages WHERE place_id='US-MA/boston' AND kind='city';


-- Las Vegas
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/las-vegas-nv' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'nevada-events/las-vegas/best-christmas-activities', 'city', 'en', 'Las Vegas', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-NV/las-vegas',
         'nevada-events', '/nevada-events/las-vegas/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/nevada-events/las-vegas/best-christmas-activities');
UPDATE pages SET city_path='/nevada-events/las-vegas/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/las-vegas-nv';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/nevada-events/las-vegas/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/las-vegas-nv'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/las-vegas-nv',
         '{"to":"/nevada-events/las-vegas/best-christmas-activities","place_id":"US-NV/las-vegas"}');
SELECT path, status, folder FROM pages WHERE place_id='US-NV/las-vegas' AND kind='city';


-- Detroit
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/detroit-mi' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'michigan-events/detroit/best-christmas-activities', 'city', 'en', 'Detroit', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-MI/detroit',
         'michigan-events', '/michigan-events/detroit/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/michigan-events/detroit/best-christmas-activities');
UPDATE pages SET city_path='/michigan-events/detroit/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/detroit-mi';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/michigan-events/detroit/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/detroit-mi'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/detroit-mi',
         '{"to":"/michigan-events/detroit/best-christmas-activities","place_id":"US-MI/detroit"}');
SELECT path, status, folder FROM pages WHERE place_id='US-MI/detroit' AND kind='city';


-- Louisville
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/louisville-ky' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'kentucky-events/louisville/best-christmas-activities', 'city', 'en', 'Louisville', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-KY/louisville',
         'kentucky-events', '/kentucky-events/louisville/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/kentucky-events/louisville/best-christmas-activities');
UPDATE pages SET city_path='/kentucky-events/louisville/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/louisville-ky';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/kentucky-events/louisville/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/louisville-ky'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/louisville-ky',
         '{"to":"/kentucky-events/louisville/best-christmas-activities","place_id":"US-KY/louisville"}');
SELECT path, status, folder FROM pages WHERE place_id='US-KY/louisville' AND kind='city';

