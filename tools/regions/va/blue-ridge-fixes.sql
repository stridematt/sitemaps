-- Dec 8 2026: Roanoke and the Blue Ridge corrections (tools/regions/va/mk_fixes.py). Corrections only; nothing deleted.
-- Run once: npx wrangler d1 execute rally-events --remote --file tools/regions/va/blue-ridge-fixes.sql

-- Venues with checked addresses and coordinates
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-bedford-central','Bedford Central Library','bedford central library','321 N Bridge St','24523','US-VA/bedford',37.33656,-79.52274) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-blue-ridge-library','Blue Ridge Library','blue ridge library','28 Avery Row','24012','US-VA/roanoke',37.32975,-79.86559) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-cburg-main-st','Downtown Christiansburg, Main St from Pepper St to Phlegar St','downtown christiansburg main st from pepper st to phlegar st','Main St at Pepper St','24073','US-VA/christiansburg',37.12946,-80.40908) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-forest-library','Forest Library','forest library','15583 Forest Rd','24551','US-VA/forest',37.36551,-79.28485) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-gainsboro','Gainsboro Library','gainsboro library','15 Patton Ave NW','24016','US-VA/roanoke',37.27708,-79.94057) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-glenvar','Glenvar Library','glenvar library','3917 Daugherty Rd','24153','US-VA/salem',37.27896,-80.1314) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-hollins-express','Hollins Express Library at Green Ridge Recreation Center','hollins express library at green ridge recreation center','7415 Wood Haven Rd','24019','US-VA/roanoke',37.33653,-79.99441) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-liberty-baptist-appomattox','Liberty Baptist Church','liberty baptist church','1709 Church St','24522','US-VA/appomattox',37.35355,-78.82716) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-main-library','Main Library','main library','706 S Jefferson St','24016','US-VA/roanoke',37.26831,-79.9406) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-meadowbrook','Meadowbrook Public Library','meadowbrook public library','267 Alleghany Spring Rd','24162','US-VA/shawsville',37.16857,-80.25584) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-melrose','Melrose Library','melrose library','2607 Salem Tpke NW','24017','US-VA/roanoke',37.28494,-79.98061) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-miller-center','Miller Center Library Hub','miller center library hub','301 Grove St','24501','US-VA/lynchburg',37.40287,-79.16455) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-moss-arts','Center for the Arts at Virginia Tech (Moss Arts Center)','center for the arts at virginia tech moss arts center','190 Alumni Mall','24061','US-VA/blacksburg',37.23054,-80.41796) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-mt-pleasant','Mt. Pleasant Library','mt pleasant library','2918 Jae Valley Rd','24014','US-VA/roanoke',37.23826,-79.91011) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-raleigh-court','Raleigh Court Library','raleigh court library','2112 Grandin Rd SW','24015','US-VA/roanoke',37.25656,-79.9848) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-scrappy-elephant','The Scrappy Elephant','the scrappy elephant','400 12th St','24504','US-VA/lynchburg',37.41129,-79.14196) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-smithfield','Historic Smithfield','historic smithfield','1000 Merry Oak Way','24060','US-VA/blacksburg',37.21796,-80.43207) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-south-county','South County Library','south county library','6303 Merriman Rd','24018','US-VA/roanoke',37.2039,-80.0036) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-stewartsville','Stewartsville Library','stewartsville library','45 Cascade Dr','24179','US-VA/vinton',37.27231,-79.80893) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-valley-view-mall','Valley View Mall','valley view mall','4802 Valley View Blvd NW','24012','US-VA/roanoke',37.30412,-79.95954) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-vinton-library','Vinton Library','vinton library','300 S Pollard St','24179','US-VA/vinton',37.27899,-79.89793) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-williamson-road','Williamson Road Library','williamson road library','3837 Williamson Rd NW','24012','US-VA/roanoke',37.30778,-79.94778) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;

-- photos-with-santa-at-valley-view-mall-roanoke-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-valley-view-mall' WHERE event_id=(SELECT event_id FROM pages WHERE slug='photos-with-santa-at-valley-view-mall-roanoke-va');
UPDATE page_detail SET venue='Valley View Mall', street='4802 Valley View Blvd NW', locality='Roanoke', postal='24012' WHERE slug='photos-with-santa-at-valley-view-mall-roanoke-va';
UPDATE editions SET source_url='https://vipholidayphotos.com/mall/H-VVM' WHERE event_id=(SELECT event_id FROM pages WHERE slug='photos-with-santa-at-valley-view-mall-roanoke-va') AND season=2026;
UPDATE editions SET start_date='2026-11-15', end_date='2026-12-24' WHERE event_id=(SELECT event_id FROM pages WHERE slug='photos-with-santa-at-valley-view-mall-roanoke-va') AND season=2026;
UPDATE page_detail SET first_date='2026-11-15', end_date='2026-12-24' WHERE slug='photos-with-santa-at-valley-view-mall-roanoke-va';

-- dinner-with-santa-roanoke-va: fix (address and name)
UPDATE events_v3 SET venue_id='VEN-va-melrose' WHERE event_id=(SELECT event_id FROM pages WHERE slug='dinner-with-santa-roanoke-va');
UPDATE page_detail SET venue='Melrose Library', street='2607 Salem Tpke NW', locality='Roanoke', postal='24017' WHERE slug='dinner-with-santa-roanoke-va';
UPDATE page_detail SET real_name='Dinner & Songs with Santa' WHERE slug='dinner-with-santa-roanoke-va';
UPDATE editions SET source_url='https://roanokeva.libcal.com/event/15672540' WHERE event_id=(SELECT event_id FROM pages WHERE slug='dinner-with-santa-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-09','17:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='dinner-with-santa-roanoke-va') AND season=2026;

-- gainsboro-community-tree-lighting-roanoke-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-gainsboro' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gainsboro-community-tree-lighting-roanoke-va');
UPDATE page_detail SET venue='Gainsboro Library', street='15 Patton Ave NW', locality='Roanoke', postal='24016' WHERE slug='gainsboro-community-tree-lighting-roanoke-va';
UPDATE editions SET source_url='https://roanokeva.libcal.com/event/17932974' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gainsboro-community-tree-lighting-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-10','17:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gainsboro-community-tree-lighting-roanoke-va') AND season=2026;

-- gingerbread-houses-roanoke-va: fix (address (stored 1901 Memorial Ave))
UPDATE events_v3 SET venue_id='VEN-va-raleigh-court' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-roanoke-va');
UPDATE page_detail SET venue='Raleigh Court Library', street='2112 Grandin Rd SW', locality='Roanoke', postal='24015' WHERE slug='gingerbread-houses-roanoke-va';
UPDATE editions SET source_url='https://roanokeva.libcal.com/event/17863245' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-10','18:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-roanoke-va') AND season=2026;

-- christmas-stocking-craft-roanoke-va: fix (address)
UPDATE events_v3 SET venue_id='VEN-va-melrose' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-stocking-craft-roanoke-va');
UPDATE page_detail SET venue='Melrose Library', street='2607 Salem Tpke NW', locality='Roanoke', postal='24017' WHERE slug='christmas-stocking-craft-roanoke-va';
UPDATE editions SET source_url='https://roanokeva.libcal.com/event/17987419' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-stocking-craft-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','14:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-stocking-craft-roanoke-va') AND season=2026;

-- hot-coco-roanoke-va: fix (name spelling)
UPDATE events_v3 SET venue_id='VEN-va-main-library' WHERE event_id=(SELECT event_id FROM pages WHERE slug='hot-coco-roanoke-va');
UPDATE page_detail SET venue='Main Library', street='706 S Jefferson St', locality='Roanoke', postal='24016' WHERE slug='hot-coco-roanoke-va';
UPDATE page_detail SET real_name='Hot Cocoa' WHERE slug='hot-coco-roanoke-va';
UPDATE editions SET source_url='https://roanokeva.libcal.com/event/17737318' WHERE event_id=(SELECT event_id FROM pages WHERE slug='hot-coco-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','18:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='hot-coco-roanoke-va') AND season=2026;

-- the-grinch-at-main-roanoke-va: fix
UPDATE events_v3 SET venue_id='VEN-va-main-library' WHERE event_id=(SELECT event_id FROM pages WHERE slug='the-grinch-at-main-roanoke-va');
UPDATE page_detail SET venue='Main Library', street='706 S Jefferson St', locality='Roanoke', postal='24016' WHERE slug='the-grinch-at-main-roanoke-va';
UPDATE page_detail SET real_name='Meet the Gri-NCH' WHERE slug='the-grinch-at-main-roanoke-va';
UPDATE editions SET source_url='https://roanokeva.libcal.com/event/17441706' WHERE event_id=(SELECT event_id FROM pages WHERE slug='the-grinch-at-main-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='the-grinch-at-main-roanoke-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='the-grinch-at-main-roanoke-va') AND season=2026;

-- storytime-with-santa-roanoke-va: fix (address)
UPDATE events_v3 SET venue_id='VEN-va-raleigh-court' WHERE event_id=(SELECT event_id FROM pages WHERE slug='storytime-with-santa-roanoke-va');
UPDATE page_detail SET venue='Raleigh Court Library', street='2112 Grandin Rd SW', locality='Roanoke', postal='24015' WHERE slug='storytime-with-santa-roanoke-va';
UPDATE editions SET source_url='https://roanokeva.libcal.com/event/17837850' WHERE event_id=(SELECT event_id FROM pages WHERE slug='storytime-with-santa-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-15','18:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='storytime-with-santa-roanoke-va') AND season=2026;

-- meet-santa-at-main-roanoke-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-main-library' WHERE event_id=(SELECT event_id FROM pages WHERE slug='meet-santa-at-main-roanoke-va');
UPDATE page_detail SET venue='Main Library', street='706 S Jefferson St', locality='Roanoke', postal='24016' WHERE slug='meet-santa-at-main-roanoke-va';
UPDATE editions SET source_url='https://roanokeva.libcal.com/event/17851534' WHERE event_id=(SELECT event_id FROM pages WHERE slug='meet-santa-at-main-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-16','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='meet-santa-at-main-roanoke-va') AND season=2026;

-- family-movie-night-the-polar-express-roanoke-va: fix (address (stored 3437 Hershberger Rd) [library's own Facebook page, Apple Maps, 211 Virginia])
UPDATE events_v3 SET venue_id='VEN-va-williamson-road' WHERE event_id=(SELECT event_id FROM pages WHERE slug='family-movie-night-the-polar-express-roanoke-va');
UPDATE page_detail SET venue='Williamson Road Library', street='3837 Williamson Rd NW', locality='Roanoke', postal='24012' WHERE slug='family-movie-night-the-polar-express-roanoke-va';
UPDATE editions SET source_url='https://roanokeva.libcal.com/event/17185637' WHERE event_id=(SELECT event_id FROM pages WHERE slug='family-movie-night-the-polar-express-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-16','18:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='family-movie-night-the-polar-express-roanoke-va') AND season=2026;

-- christmas-cookie-decorating-roanoke-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-melrose' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-cookie-decorating-roanoke-va');
UPDATE page_detail SET venue='Melrose Library', street='2607 Salem Tpke NW', locality='Roanoke', postal='24017' WHERE slug='christmas-cookie-decorating-roanoke-va';
UPDATE editions SET source_url='https://roanokeva.libcal.com/event/17554665' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-cookie-decorating-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-22','15:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-cookie-decorating-roanoke-va') AND season=2026;

-- santa-at-the-library-at-vinton-library-va: fix (address and two sessions, not a Dec 9-12 run)
UPDATE events_v3 SET venue_id='VEN-va-vinton-library' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-at-the-library-at-vinton-library-va');
UPDATE page_detail SET venue='Vinton Library', street='300 S Pollard St', locality='Vinton', postal='24179' WHERE slug='santa-at-the-library-at-vinton-library-va';
UPDATE editions SET source_url='https://roanokecountyva.libcal.com/event/17161163' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-at-the-library-at-vinton-library-va') AND season=2026;
UPDATE editions SET start_date='2026-12-09', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-at-the-library-at-vinton-library-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time) SELECT edition_id,'2026-12-09','11:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-at-the-library-at-vinton-library-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time) SELECT edition_id,'2026-12-12','11:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-at-the-library-at-vinton-library-va') AND season=2026;

-- holiday-party-with-santa-roanoke-va: fix (address)
UPDATE events_v3 SET venue_id='VEN-va-hollins-express' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-party-with-santa-roanoke-va');
UPDATE page_detail SET venue='Hollins Express Library at Green Ridge Recreation Center', street='7415 Wood Haven Rd', locality='Roanoke', postal='24019' WHERE slug='holiday-party-with-santa-roanoke-va';
UPDATE editions SET source_url='https://roanokecountyva.libcal.com/event/17456607' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-party-with-santa-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-14','18:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-party-with-santa-roanoke-va') AND season=2026;

-- holiday-puppet-show-roanoke-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-south-county' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-puppet-show-roanoke-va');
UPDATE page_detail SET venue='South County Library', street='6303 Merriman Rd', locality='Roanoke', postal='24018' WHERE slug='holiday-puppet-show-roanoke-va';
UPDATE editions SET source_url='https://roanokecountyva.libcal.com/event/16849397' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-puppet-show-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-14','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-puppet-show-roanoke-va') AND season=2026;

-- santa-at-the-library-at-glenvar-library-salem-va: fix (address)
UPDATE events_v3 SET venue_id='VEN-va-glenvar' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-at-the-library-at-glenvar-library-salem-va');
UPDATE page_detail SET venue='Glenvar Library', street='3917 Daugherty Rd', locality='Salem', postal='24153' WHERE slug='santa-at-the-library-at-glenvar-library-salem-va';
UPDATE editions SET source_url='https://roanokecountyva.libcal.com/event/17123652' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-at-the-library-at-glenvar-library-salem-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-15','10:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-at-the-library-at-glenvar-library-salem-va') AND season=2026;

-- gingerbread-houses-at-south-county-library-roanoke-va: fix (two sessions)
UPDATE events_v3 SET venue_id='VEN-va-south-county' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-at-south-county-library-roanoke-va');
UPDATE page_detail SET venue='South County Library', street='6303 Merriman Rd', locality='Roanoke', postal='24018' WHERE slug='gingerbread-houses-at-south-county-library-roanoke-va';
UPDATE editions SET source_url='https://roanokecountyva.libcal.com/event/16850398' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-at-south-county-library-roanoke-va') AND season=2026;
UPDATE editions SET start_date='2026-12-16', end_date='2026-12-16' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-at-south-county-library-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time) SELECT edition_id,'2026-12-16','15:30' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-at-south-county-library-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time) SELECT edition_id,'2026-12-16','18:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-at-south-county-library-roanoke-va') AND season=2026;

-- lego-challenge-holiday-edition-vinton-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-vinton-library' WHERE event_id=(SELECT event_id FROM pages WHERE slug='lego-challenge-holiday-edition-vinton-va');
UPDATE page_detail SET venue='Vinton Library', street='300 S Pollard St', locality='Vinton', postal='24179' WHERE slug='lego-challenge-holiday-edition-vinton-va';
UPDATE editions SET source_url='https://roanokecountyva.libcal.com/event/17280871' WHERE event_id=(SELECT event_id FROM pages WHERE slug='lego-challenge-holiday-edition-vinton-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-16','16:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='lego-challenge-holiday-edition-vinton-va') AND season=2026;

-- gingerbread-house-engineering-roanoke-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-mt-pleasant' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-house-engineering-roanoke-va');
UPDATE page_detail SET venue='Mt. Pleasant Library', street='2918 Jae Valley Rd', locality='Roanoke', postal='24014' WHERE slug='gingerbread-house-engineering-roanoke-va';
UPDATE editions SET source_url='https://roanokecountyva.libcal.com/event/16092385' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-house-engineering-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-17','18:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-house-engineering-roanoke-va') AND season=2026;

-- gingerbread-houses-at-glenvar-library-salem-va: fix (address)
UPDATE events_v3 SET venue_id='VEN-va-glenvar' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-at-glenvar-library-salem-va');
UPDATE page_detail SET venue='Glenvar Library', street='3917 Daugherty Rd', locality='Salem', postal='24153' WHERE slug='gingerbread-houses-at-glenvar-library-salem-va';
UPDATE editions SET source_url='https://roanokecountyva.libcal.com/event/17405915' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-at-glenvar-library-salem-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-17','17:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-at-glenvar-library-salem-va') AND season=2026;

-- lego-challenge-holiday-edition-roanoke-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-south-county' WHERE event_id=(SELECT event_id FROM pages WHERE slug='lego-challenge-holiday-edition-roanoke-va');
UPDATE page_detail SET venue='South County Library', street='6303 Merriman Rd', locality='Roanoke', postal='24018' WHERE slug='lego-challenge-holiday-edition-roanoke-va';
UPDATE editions SET source_url='https://roanokecountyva.libcal.com/event/16912115' WHERE event_id=(SELECT event_id FROM pages WHERE slug='lego-challenge-holiday-edition-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-21','15:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='lego-challenge-holiday-edition-roanoke-va') AND season=2026;

-- nutcracker-tea-party-roanoke-va: fix (address (stored 28 State Rte 1400); Roanoke is the branch's own mailing town [botetourtva.gov resource directory])
UPDATE events_v3 SET venue_id='VEN-va-blue-ridge-library' WHERE event_id=(SELECT event_id FROM pages WHERE slug='nutcracker-tea-party-roanoke-va');
UPDATE page_detail SET venue='Blue Ridge Library', street='28 Avery Row', locality='Roanoke', postal='24012' WHERE slug='nutcracker-tea-party-roanoke-va';
UPDATE editions SET source_url='https://botetourtva.libcal.com/event/17658915' WHERE event_id=(SELECT event_id FROM pages WHERE slug='nutcracker-tea-party-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-10','16:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='nutcracker-tea-party-roanoke-va') AND season=2026;

-- painting-in-pjs-roanoke-va: fix (address (stored 28 State Rte 1400); Roanoke is the branch's own mailing town [botetourtva.gov resource directory])
UPDATE events_v3 SET venue_id='VEN-va-blue-ridge-library' WHERE event_id=(SELECT event_id FROM pages WHERE slug='painting-in-pjs-roanoke-va');
UPDATE page_detail SET venue='Blue Ridge Library', street='28 Avery Row', locality='Roanoke', postal='24012' WHERE slug='painting-in-pjs-roanoke-va';
UPDATE editions SET source_url='https://botetourtva.libcal.com/event/17658490' WHERE event_id=(SELECT event_id FROM pages WHERE slug='painting-in-pjs-roanoke-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-21','18:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='painting-in-pjs-roanoke-va') AND season=2026;

-- gingerbread-adventure-shawsville-va: fix (runs to Dec 31, not Dec 16)
UPDATE events_v3 SET venue_id='VEN-va-meadowbrook' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-adventure-shawsville-va');
UPDATE page_detail SET venue='Meadowbrook Public Library', street='267 Alleghany Spring Rd', locality='Shawsville', postal='24162' WHERE slug='gingerbread-adventure-shawsville-va';
UPDATE editions SET source_url='https://mfrl.libcal.com/event/17843883' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-adventure-shawsville-va') AND season=2026;
UPDATE editions SET start_date='2026-12-01', end_date='2026-12-31' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-adventure-shawsville-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-01', end_date='2026-12-31' WHERE slug='gingerbread-adventure-shawsville-va';

-- gingerbread-houses-shawsville-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-meadowbrook' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-shawsville-va');
UPDATE page_detail SET venue='Meadowbrook Public Library', street='267 Alleghany Spring Rd', locality='Shawsville', postal='24162' WHERE slug='gingerbread-houses-shawsville-va';
UPDATE editions SET source_url='https://mfrl.libcal.com/event/17631084' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-shawsville-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-28','14:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-shawsville-va') AND season=2026;

-- christiansburg-christmas-parade-va: fix (source was the library; town page says parade 7 pm, Christmas on Main 5 to 8 pm with market and tree lighting)
UPDATE events_v3 SET venue_id='VEN-va-cburg-main-st' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christiansburg-christmas-parade-va');
UPDATE page_detail SET venue='Downtown Christiansburg, Main St from Pepper St to Phlegar St', street='Main St at Pepper St', locality='Christiansburg', postal='24073' WHERE slug='christiansburg-christmas-parade-va';
UPDATE page_detail SET real_name='Christmas on Main and Christmas Parade' WHERE slug='christiansburg-christmas-parade-va';
UPDATE editions SET source_url='https://www.christiansburg.org/1101/The-Joys-of-Christmas' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christiansburg-christmas-parade-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','19:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='christiansburg-christmas-parade-va') AND season=2026;

-- blacksburg-ballets-the-nutcracker-va: fix
UPDATE events_v3 SET venue_id='VEN-va-moss-arts' WHERE event_id=(SELECT event_id FROM pages WHERE slug='blacksburg-ballets-the-nutcracker-va');
UPDATE page_detail SET venue='Center for the Arts at Virginia Tech (Moss Arts Center)', street='190 Alumni Mall', locality='Blacksburg', postal='24061' WHERE slug='blacksburg-ballets-the-nutcracker-va';
UPDATE editions SET source_url='https://artscenter.vt.edu/all-events/guest-event-blacksburg-ballet-nutcracker.html' WHERE event_id=(SELECT event_id FROM pages WHERE slug='blacksburg-ballets-the-nutcracker-va') AND season=2026;
UPDATE editions SET start_date='2026-12-19', end_date='2026-12-19' WHERE event_id=(SELECT event_id FROM pages WHERE slug='blacksburg-ballets-the-nutcracker-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time) SELECT edition_id,'2026-12-19','13:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='blacksburg-ballets-the-nutcracker-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time) SELECT edition_id,'2026-12-19','18:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='blacksburg-ballets-the-nutcracker-va') AND season=2026;

-- yuletide-at-historic-smithfield-blacksburg-va: fix (add time and free)
UPDATE events_v3 SET venue_id='VEN-va-smithfield' WHERE event_id=(SELECT event_id FROM pages WHERE slug='yuletide-at-historic-smithfield-blacksburg-va');
UPDATE page_detail SET venue='Historic Smithfield', street='1000 Merry Oak Way', locality='Blacksburg', postal='24060' WHERE slug='yuletide-at-historic-smithfield-blacksburg-va';
UPDATE editions SET source_url='https://www.historicsmithfield.org/events/yuletide-at-historic-smithfield' WHERE event_id=(SELECT event_id FROM pages WHERE slug='yuletide-at-historic-smithfield-blacksburg-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','11:00','15:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='yuletide-at-historic-smithfield-blacksburg-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='yuletide-at-historic-smithfield-blacksburg-va') AND season=2026;

-- christmas-angel-palette-painting-lynchburg-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-scrappy-elephant' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-angel-palette-painting-lynchburg-va');
UPDATE page_detail SET venue='The Scrappy Elephant', street='400 12th St', locality='Lynchburg', postal='24504' WHERE slug='christmas-angel-palette-painting-lynchburg-va';
UPDATE editions SET source_url='https://www.scrappyelephant.com/lyh-classes-2026/christmas-angel-palette-painting' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-angel-palette-painting-lynchburg-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','13:00','15:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-angel-palette-painting-lynchburg-va') AND season=2026;

-- beads-and-baubles-diy-christmas-ornaments-bedford-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-bedford-central' WHERE event_id=(SELECT event_id FROM pages WHERE slug='beads-and-baubles-diy-christmas-ornaments-bedford-va');
UPDATE page_detail SET venue='Bedford Central Library', street='321 N Bridge St', locality='Bedford', postal='24523' WHERE slug='beads-and-baubles-diy-christmas-ornaments-bedford-va';
UPDATE editions SET source_url='https://bedford.librarycalendar.com/event/beads-baubles-diy-christmas-ornaments-97350' WHERE event_id=(SELECT event_id FROM pages WHERE slug='beads-and-baubles-diy-christmas-ornaments-bedford-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-09','17:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='beads-and-baubles-diy-christmas-ornaments-bedford-va') AND season=2026;

-- christmas-concert-with-riddle-on-the-harp-forest-va: fix (registration required)
UPDATE events_v3 SET venue_id='VEN-va-forest-library' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-concert-with-riddle-on-the-harp-forest-va');
UPDATE page_detail SET venue='Forest Library', street='15583 Forest Rd', locality='Forest', postal='24551' WHERE slug='christmas-concert-with-riddle-on-the-harp-forest-va';
UPDATE editions SET source_url='https://bedford.librarycalendar.com/event/christmas-concert-riddle-harp-92877' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-concert-with-riddle-on-the-harp-forest-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-09','13:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-concert-with-riddle-on-the-harp-forest-va') AND season=2026;

-- breakfast-with-santa-bedford-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-bedford-central' WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-santa-bedford-va');
UPDATE page_detail SET venue='Bedford Central Library', street='321 N Bridge St', locality='Bedford', postal='24523' WHERE slug='breakfast-with-santa-bedford-va';
UPDATE editions SET source_url='https://bedford.librarycalendar.com/event/breakfast-santa-97305' WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-santa-bedford-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','10:00','12:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-santa-bedford-va') AND season=2026;

-- grinch-costume-contest-bedford-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-bedford-central' WHERE event_id=(SELECT event_id FROM pages WHERE slug='grinch-costume-contest-bedford-va');
UPDATE page_detail SET venue='Bedford Central Library', street='321 N Bridge St', locality='Bedford', postal='24523' WHERE slug='grinch-costume-contest-bedford-va';
UPDATE editions SET source_url='https://bedford.librarycalendar.com/event/grinch-costume-contest-97310' WHERE event_id=(SELECT event_id FROM pages WHERE slug='grinch-costume-contest-bedford-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','12:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='grinch-costume-contest-bedford-va') AND season=2026;

-- whos-ready-for-reptiles-a-christmas-petting-zoo-bedford-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-bedford-central' WHERE event_id=(SELECT event_id FROM pages WHERE slug='whos-ready-for-reptiles-a-christmas-petting-zoo-bedford-va');
UPDATE page_detail SET venue='Bedford Central Library', street='321 N Bridge St', locality='Bedford', postal='24523' WHERE slug='whos-ready-for-reptiles-a-christmas-petting-zoo-bedford-va';
UPDATE editions SET source_url='https://bedford.librarycalendar.com/event/whos-ready-reptiles-christmas-petting-zoo-97354' WHERE event_id=(SELECT event_id FROM pages WHERE slug='whos-ready-for-reptiles-a-christmas-petting-zoo-bedford-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','13:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='whos-ready-for-reptiles-a-christmas-petting-zoo-bedford-va') AND season=2026;

-- family-movie-the-nightmare-before-christmas-vinton-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-stewartsville' WHERE event_id=(SELECT event_id FROM pages WHERE slug='family-movie-the-nightmare-before-christmas-vinton-va');
UPDATE page_detail SET venue='Stewartsville Library', street='45 Cascade Dr', locality='Vinton', postal='24179' WHERE slug='family-movie-the-nightmare-before-christmas-vinton-va';
UPDATE editions SET source_url='https://bedford.librarycalendar.com/event/family-movie-nightmare-christmas-95874' WHERE event_id=(SELECT event_id FROM pages WHERE slug='family-movie-the-nightmare-before-christmas-vinton-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-15','17:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='family-movie-the-nightmare-before-christmas-vinton-va') AND season=2026;

-- saturday-with-santa-forest-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-forest-library' WHERE event_id=(SELECT event_id FROM pages WHERE slug='saturday-with-santa-forest-va');
UPDATE page_detail SET venue='Forest Library', street='15583 Forest Rd', locality='Forest', postal='24551' WHERE slug='saturday-with-santa-forest-va';
UPDATE editions SET source_url='https://bedford.librarycalendar.com/event/saturday-santa-79782' WHERE event_id=(SELECT event_id FROM pages WHERE slug='saturday-with-santa-forest-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','10:00','12:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='saturday-with-santa-forest-va') AND season=2026;

-- gingerbread-storytime-and-craft-lynchburg-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-miller-center' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-storytime-and-craft-lynchburg-va');
UPDATE page_detail SET venue='Miller Center Library Hub', street='301 Grove St', locality='Lynchburg', postal='24501' WHERE slug='gingerbread-storytime-and-craft-lynchburg-va';
UPDATE editions SET source_url='https://lynchburg.librarycalendar.com/event/gingerbread-storytime-craft-9762' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-storytime-and-craft-lynchburg-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-16','10:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-storytime-and-craft-lynchburg-va') AND season=2026;

-- celebracion-de-navidad-appomattox-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-liberty-baptist-appomattox' WHERE event_id=(SELECT event_id FROM pages WHERE slug='celebracion-de-navidad-appomattox-va');
UPDATE page_detail SET venue='Liberty Baptist Church', street='1709 Church St', locality='Appomattox', postal='24522' WHERE slug='celebracion-de-navidad-appomattox-va';
UPDATE editions SET source_url='https://www.libertybconline.org/events/2026/12/18/celebracin-de-navidad' WHERE event_id=(SELECT event_id FROM pages WHERE slug='celebracion-de-navidad-appomattox-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-18','18:00','20:30' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='celebracion-de-navidad-appomattox-va') AND season=2026;

-- churchwide-christmas-caroling-appomattox-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-liberty-baptist-appomattox' WHERE event_id=(SELECT event_id FROM pages WHERE slug='churchwide-christmas-caroling-appomattox-va');
UPDATE page_detail SET venue='Liberty Baptist Church', street='1709 Church St', locality='Appomattox', postal='24522' WHERE slug='churchwide-christmas-caroling-appomattox-va';
UPDATE editions SET source_url='https://www.libertybconline.org/events/2026/12/20/churchwide-christmas-caroling' WHERE event_id=(SELECT event_id FROM pages WHERE slug='churchwide-christmas-caroling-appomattox-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-20','16:00','17:30' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='churchwide-christmas-caroling-appomattox-va') AND season=2026;

SELECT COUNT(*) AS venues_va FROM venues WHERE venue_id LIKE 'VEN-va-%';
