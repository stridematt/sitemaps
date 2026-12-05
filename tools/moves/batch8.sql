-- Dec 5 2026: batch 8 flagships move to their state collections (one run).
-- Run once:  npx wrangler d1 execute rally-events --remote --file tools/moves/batch8.sql

-- Shreveport
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/shreveport-la' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'louisiana-events/shreveport/best-christmas-activities', 'city', 'en', 'Shreveport', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-LA/shreveport',
         'louisiana-events', '/louisiana-events/shreveport/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/louisiana-events/shreveport/best-christmas-activities');
UPDATE pages SET city_path='/louisiana-events/shreveport/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/shreveport-la';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/louisiana-events/shreveport/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/shreveport-la'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/shreveport-la',
         '{"to":"/louisiana-events/shreveport/best-christmas-activities","place_id":"US-LA/shreveport"}');
SELECT path, status, folder FROM pages WHERE place_id='US-LA/shreveport' AND kind='city';


-- Memphis
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/memphis-tn' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'tennessee-events/memphis/best-christmas-activities', 'city', 'en', 'Memphis', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-TN/memphis',
         'tennessee-events', '/tennessee-events/memphis/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/tennessee-events/memphis/best-christmas-activities');
UPDATE pages SET city_path='/tennessee-events/memphis/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/memphis-tn';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/tennessee-events/memphis/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/memphis-tn'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/memphis-tn',
         '{"to":"/tennessee-events/memphis/best-christmas-activities","place_id":"US-TN/memphis"}');
SELECT path, status, folder FROM pages WHERE place_id='US-TN/memphis' AND kind='city';


-- Virginia Beach
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/virginia-beach-va' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'virginia-events/virginia-beach/best-christmas-activities', 'city', 'en', 'Virginia Beach', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-VA/virginia-beach',
         'virginia-events', '/virginia-events/virginia-beach/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/virginia-events/virginia-beach/best-christmas-activities');
UPDATE pages SET city_path='/virginia-events/virginia-beach/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/virginia-beach-va';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/virginia-events/virginia-beach/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/virginia-beach-va'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/virginia-beach-va',
         '{"to":"/virginia-events/virginia-beach/best-christmas-activities","place_id":"US-VA/virginia-beach"}');
SELECT path, status, folder FROM pages WHERE place_id='US-VA/virginia-beach' AND kind='city';


-- Syracuse
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/syracuse-ny' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'new-york-events/syracuse/best-christmas-activities', 'city', 'en', 'Syracuse', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-NY/syracuse',
         'new-york-events', '/new-york-events/syracuse/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/new-york-events/syracuse/best-christmas-activities');
UPDATE pages SET city_path='/new-york-events/syracuse/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/syracuse-ny';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/new-york-events/syracuse/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/syracuse-ny'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/syracuse-ny',
         '{"to":"/new-york-events/syracuse/best-christmas-activities","place_id":"US-NY/syracuse"}');
SELECT path, status, folder FROM pages WHERE place_id='US-NY/syracuse' AND kind='city';


-- Riverside
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/riverside-ca' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'california-events/riverside/best-christmas-activities', 'city', 'en', 'Riverside', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-CA/riverside',
         'california-events', '/california-events/riverside/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/california-events/riverside/best-christmas-activities');
UPDATE pages SET city_path='/california-events/riverside/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/riverside-ca';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/california-events/riverside/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/riverside-ca'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/riverside-ca',
         '{"to":"/california-events/riverside/best-christmas-activities","place_id":"US-CA/riverside"}');
SELECT path, status, folder FROM pages WHERE place_id='US-CA/riverside' AND kind='city';


-- Omaha
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/omaha-ne' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'nebraska-events/omaha/best-christmas-activities', 'city', 'en', 'Omaha', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-NE/omaha',
         'nebraska-events', '/nebraska-events/omaha/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/nebraska-events/omaha/best-christmas-activities');
UPDATE pages SET city_path='/nebraska-events/omaha/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/omaha-ne';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/nebraska-events/omaha/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/omaha-ne'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/omaha-ne',
         '{"to":"/nebraska-events/omaha/best-christmas-activities","place_id":"US-NE/omaha"}');
SELECT path, status, folder FROM pages WHERE place_id='US-NE/omaha' AND kind='city';


-- Mesa
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/mesa-az' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'arizona-events/mesa/best-christmas-activities', 'city', 'en', 'Mesa', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-AZ/mesa',
         'arizona-events', '/arizona-events/mesa/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/arizona-events/mesa/best-christmas-activities');
UPDATE pages SET city_path='/arizona-events/mesa/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/mesa-az';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/arizona-events/mesa/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/mesa-az'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/mesa-az',
         '{"to":"/arizona-events/mesa/best-christmas-activities","place_id":"US-AZ/mesa"}');
SELECT path, status, folder FROM pages WHERE place_id='US-AZ/mesa' AND kind='city';


-- Minneapolis
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/minneapolis-mn' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'minnesota-events/minneapolis/best-christmas-activities', 'city', 'en', 'Minneapolis', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-MN/minneapolis',
         'minnesota-events', '/minnesota-events/minneapolis/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/minnesota-events/minneapolis/best-christmas-activities');
UPDATE pages SET city_path='/minnesota-events/minneapolis/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/minneapolis-mn';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/minnesota-events/minneapolis/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/minneapolis-mn'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/minneapolis-mn',
         '{"to":"/minnesota-events/minneapolis/best-christmas-activities","place_id":"US-MN/minneapolis"}');
SELECT path, status, folder FROM pages WHERE place_id='US-MN/minneapolis' AND kind='city';


-- Saint Paul
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/saint-paul-mn' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'minnesota-events/saint-paul/best-christmas-activities', 'city', 'en', 'Saint Paul', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-MN/saint-paul',
         'minnesota-events', '/minnesota-events/saint-paul/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/minnesota-events/saint-paul/best-christmas-activities');
UPDATE pages SET city_path='/minnesota-events/saint-paul/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/saint-paul-mn';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/minnesota-events/saint-paul/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/saint-paul-mn'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/saint-paul-mn',
         '{"to":"/minnesota-events/saint-paul/best-christmas-activities","place_id":"US-MN/saint-paul"}');
SELECT path, status, folder FROM pages WHERE place_id='US-MN/saint-paul' AND kind='city';


-- Hartford
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/hartford-ct' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'connecticut-events/hartford/best-christmas-activities', 'city', 'en', 'Hartford', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-CT/hartford',
         'connecticut-events', '/connecticut-events/hartford/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/connecticut-events/hartford/best-christmas-activities');
UPDATE pages SET city_path='/connecticut-events/hartford/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/hartford-ct';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/connecticut-events/hartford/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/hartford-ct'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/hartford-ct',
         '{"to":"/connecticut-events/hartford/best-christmas-activities","place_id":"US-CT/hartford"}');
SELECT path, status, folder FROM pages WHERE place_id='US-CT/hartford' AND kind='city';


-- Buffalo
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/buffalo-ny' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'new-york-events/buffalo/best-christmas-activities', 'city', 'en', 'Buffalo', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-NY/buffalo',
         'new-york-events', '/new-york-events/buffalo/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/new-york-events/buffalo/best-christmas-activities');
UPDATE pages SET city_path='/new-york-events/buffalo/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/buffalo-ny';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/new-york-events/buffalo/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/buffalo-ny'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/buffalo-ny',
         '{"to":"/new-york-events/buffalo/best-christmas-activities","place_id":"US-NY/buffalo"}');
SELECT path, status, folder FROM pages WHERE place_id='US-NY/buffalo' AND kind='city';


-- Stockton
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/stockton-ca' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'california-events/stockton/best-christmas-activities', 'city', 'en', 'Stockton', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-CA/stockton',
         'california-events', '/california-events/stockton/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/california-events/stockton/best-christmas-activities');
UPDATE pages SET city_path='/california-events/stockton/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/stockton-ca';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/california-events/stockton/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/stockton-ca'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/stockton-ca',
         '{"to":"/california-events/stockton/best-christmas-activities","place_id":"US-CA/stockton"}');
SELECT path, status, folder FROM pages WHERE place_id='US-CA/stockton' AND kind='city';


-- South Bend
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/south-bend-in' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'indiana-events/south-bend/best-christmas-activities', 'city', 'en', 'South Bend', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-IN/south-bend',
         'indiana-events', '/indiana-events/south-bend/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/indiana-events/south-bend/best-christmas-activities');
UPDATE pages SET city_path='/indiana-events/south-bend/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/south-bend-in';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/indiana-events/south-bend/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/south-bend-in'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/south-bend-in',
         '{"to":"/indiana-events/south-bend/best-christmas-activities","place_id":"US-IN/south-bend"}');
SELECT path, status, folder FROM pages WHERE place_id='US-IN/south-bend' AND kind='city';


-- Fresno
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/fresno-ca' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'california-events/fresno/best-christmas-activities', 'city', 'en', 'Fresno', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-CA/fresno',
         'california-events', '/california-events/fresno/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/california-events/fresno/best-christmas-activities');
UPDATE pages SET city_path='/california-events/fresno/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/fresno-ca';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/california-events/fresno/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/fresno-ca'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/fresno-ca',
         '{"to":"/california-events/fresno/best-christmas-activities","place_id":"US-CA/fresno"}');
SELECT path, status, folder FROM pages WHERE place_id='US-CA/fresno' AND kind='city';


-- Cleveland
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/cleveland-oh' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'ohio-events/cleveland/best-christmas-activities', 'city', 'en', 'Cleveland', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-OH/cleveland',
         'ohio-events', '/ohio-events/cleveland/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/ohio-events/cleveland/best-christmas-activities');
UPDATE pages SET city_path='/ohio-events/cleveland/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/cleveland-oh';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/ohio-events/cleveland/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/cleveland-oh'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/cleveland-oh',
         '{"to":"/ohio-events/cleveland/best-christmas-activities","place_id":"US-OH/cleveland"}');
SELECT path, status, folder FROM pages WHERE place_id='US-OH/cleveland' AND kind='city';


-- Topeka
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/topeka-ks' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'kansas-events/topeka/best-christmas-activities', 'city', 'en', 'Topeka', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-KS/topeka',
         'kansas-events', '/kansas-events/topeka/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/kansas-events/topeka/best-christmas-activities');
UPDATE pages SET city_path='/kansas-events/topeka/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/topeka-ks';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/kansas-events/topeka/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/topeka-ks'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/topeka-ks',
         '{"to":"/kansas-events/topeka/best-christmas-activities","place_id":"US-KS/topeka"}');
SELECT path, status, folder FROM pages WHERE place_id='US-KS/topeka' AND kind='city';


-- Santa Rosa
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/santa-rosa-ca' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'california-events/santa-rosa/best-christmas-activities', 'city', 'en', 'Santa Rosa', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-CA/santa-rosa',
         'california-events', '/california-events/santa-rosa/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/california-events/santa-rosa/best-christmas-activities');
UPDATE pages SET city_path='/california-events/santa-rosa/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/santa-rosa-ca';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/california-events/santa-rosa/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/santa-rosa-ca'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/santa-rosa-ca',
         '{"to":"/california-events/santa-rosa/best-christmas-activities","place_id":"US-CA/santa-rosa"}');
SELECT path, status, folder FROM pages WHERE place_id='US-CA/santa-rosa' AND kind='city';


-- Port Saint Lucie
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/port-saint-lucie-fl' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'florida-events/port-saint-lucie/best-christmas-activities', 'city', 'en', 'Port Saint Lucie', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-FL/port-saint-lucie',
         'florida-events', '/florida-events/port-saint-lucie/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/florida-events/port-saint-lucie/best-christmas-activities');
UPDATE pages SET city_path='/florida-events/port-saint-lucie/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/port-saint-lucie-fl';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/florida-events/port-saint-lucie/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/port-saint-lucie-fl'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/port-saint-lucie-fl',
         '{"to":"/florida-events/port-saint-lucie/best-christmas-activities","place_id":"US-FL/port-saint-lucie"}');
SELECT path, status, folder FROM pages WHERE place_id='US-FL/port-saint-lucie' AND kind='city';


-- Port Orange
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/port-orange-fl' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'florida-events/port-orange/best-christmas-activities', 'city', 'en', 'Port Orange', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-FL/port-orange',
         'florida-events', '/florida-events/port-orange/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/florida-events/port-orange/best-christmas-activities');
UPDATE pages SET city_path='/florida-events/port-orange/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/port-orange-fl';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/florida-events/port-orange/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/port-orange-fl'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/port-orange-fl',
         '{"to":"/florida-events/port-orange/best-christmas-activities","place_id":"US-FL/port-orange"}');
SELECT path, status, folder FROM pages WHERE place_id='US-FL/port-orange' AND kind='city';


-- Naperville
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE path='/christmas-events/naperville-il' AND kind='city' AND status='live';
INSERT INTO pages(slug, kind, lang, title, status, origin, added_at, seen_at, place_id, folder, path, role)
  SELECT 'illinois-events/naperville/best-christmas-activities', 'city', 'en', 'Naperville', 'live', 'move',
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'US-IL/naperville',
         'illinois-events', '/illinois-events/naperville/best-christmas-activities', 'main'
  WHERE NOT EXISTS (SELECT 1 FROM pages WHERE path='/illinois-events/naperville/best-christmas-activities');
UPDATE pages SET city_path='/illinois-events/naperville/best-christmas-activities'
  WHERE kind='event' AND city_path='/christmas-events/naperville-il';
INSERT INTO page_listings(city_path, event_slug, first_seen, seen_at)
  SELECT '/illinois-events/naperville/best-christmas-activities', event_slug,
         strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now')
  FROM page_listings WHERE city_path='/christmas-events/naperville-il'
  ON CONFLICT(city_path, event_slug) DO UPDATE SET seen_at=excluded.seen_at;
INSERT INTO audit(at, actor, role, action, target, detail)
  VALUES(strftime('%Y-%m-%dT%H:%M:%fZ','now'), 'matt', 'admin', 'city-move', '/christmas-events/naperville-il',
         '{"to":"/illinois-events/naperville/best-christmas-activities","place_id":"US-IL/naperville"}');
SELECT path, status, folder FROM pages WHERE place_id='US-IL/naperville' AND kind='city';

