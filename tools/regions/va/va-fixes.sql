-- Dec 8 2026: every Virginia region correction in one run (Blue Ridge, Northern Virginia, Hampton Roads, statewide towns).
-- Run once: npx wrangler d1 execute rally-events --remote --file tools/regions/va/va-fixes.sql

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

-- Dec 8 2026: Northern Virginia, Hampton Roads and statewide-town corrections (tools/regions/va/mk_va.py).
-- Corrections only; nothing deleted. Each line's source is the host's own page, named in the ledger.

-- Venues with checked addresses and coordinates
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-american-revolution-museum-at-yorktown-yorktown','American Revolution Museum at Yorktown','american revolution museum at yorktown','200 Water St','23690',NULL,37.23877,-76.50972) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-ashland-branch-library-ashland','Ashland Branch Library','ashland branch library','201 S Railroad Ave','23005',NULL,37.75826,-77.48134) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-brentsville-courthouse-historic-centre-bristow','Brentsville Courthouse Historic Centre','brentsville courthouse historic centre','12239 Bristow Rd','20136',NULL,38.6902,-77.50309) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-bull-run-regional-park-centreville','Bull Run Regional Park','bull run regional park','7700 Bull Run Dr','20121',NULL,38.80483,-77.48864) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-burke-lake-park-fairfax-station','Burke Lake Park','burke lake park','7315 Ox Rd','22039',NULL,38.75803,-77.30692) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-busch-gardens-williamsburg-williamsburg','Busch Gardens Williamsburg','busch gardens williamsburg','1 Busch Gardens Blvd','23185',NULL,37.23372,-76.64399) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-cameron-run-regional-park-alexandria','Cameron Run Regional Park','cameron run regional park','4001 Eisenhower Ave','22304',NULL,38.80422,-77.09981) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-center-for-the-arts-at-george-mason-university-fairfax','Center for the Arts at George Mason University','center for the arts at george mason university','4373 Mason Pond Dr','22030',NULL,38.8287,-77.3092) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-central-library-chesapeake','Central Library','central library','298 Cedar Rd','23322',NULL,36.71442,-76.2485) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-chantilly-regional-library-chantilly','Chantilly Regional Library','chantilly regional library','4000 Stringfellow Rd','20151',NULL,38.88153,-77.40759) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-chesapeake-city-hall-chesapeake','Chesapeake City Hall','chesapeake city hall','306 Cedar Rd','23322',NULL,36.71462,-76.25) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-chesapeake-conference-center-chesapeake','Chesapeake Conference Center','chesapeake conference center','700 Conference Center Dr','23320',NULL,36.78943,-76.23238) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-children-s-museum-of-virginia-portsmouth','Children''s Museum of Virginia','children s museum of virginia','221 High St','23704',NULL,36.83533,-76.29821) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-chinn-aquatics-and-fitness-center-woodbridge','Chinn Aquatics and Fitness Center','chinn aquatics and fitness center','13025 Chinn Park Dr','22192',NULL,38.67133,-77.3334) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-city-center-at-oyster-point-newport-news','City Center at Oyster Point','city center at oyster point','701 Town Center Dr','23606',NULL,37.08656,-76.475) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-city-of-fairfax-regional-library-fairfax','City of Fairfax Regional Library','city of fairfax regional library','10360 North St','22030',NULL,38.84676,-77.30447) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-claude-moore-park-sterling','Claude Moore Park','claude moore park','46150 Loudoun Park Ln','20164',NULL,39.01411,-77.40513) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-colonial-williamsburg-visitor-center-williamsburg','Colonial Williamsburg Visitor Center','colonial williamsburg visitor center','101 Visitor Center Dr','23185',NULL,37.27891,-76.70026) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-community-baptist-church-chantilly','Community Baptist Church','community baptist church','43100 Center St','20152',NULL,38.91338,-77.51151) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-dale-city-library-dale-city','Dale City Library','dale city library','4249 Dale Blvd','22193',NULL,38.64598,-77.33738) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-downing-gross-cultural-arts-center-newport-news','Downing-Gross Cultural Arts Center','downing gross cultural arts center','2410 Wickham Ave','23607',NULL,36.98414,-76.41258) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-downtown-franklin-franklin','Downtown Franklin','downtown franklin','309 N Main St','23851',NULL,36.67845,-76.92331) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-downtown-purcellville-main-st-purcellville','Downtown Purcellville (Main St)','downtown purcellville main st','E Main St','20132',NULL,39.13776,-77.70379) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-downtown-smithfield-smithfield','Downtown Smithfield','downtown smithfield','319 Main St','23430',NULL,36.98033,-76.63465) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-downtown-suffolk-library-suffolk','Downtown Suffolk Library','downtown suffolk library','325 W Washington St','23434',NULL,36.72934,-76.58645) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-downtown-suffolk-n-main-st-at-w-washington-st-suffolk','Downtown Suffolk (N Main St at W Washington St)','downtown suffolk n main st at w washington st','N Main St','23434',NULL,36.72821,-76.58325) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-dr-clarence-v-cuffee-library-chesapeake','Dr. Clarence V. Cuffee Library','dr clarence v cuffee library','2726 Border Rd','23324',NULL,36.81627,-76.25229) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-franklin-baptist-church-franklin','Franklin Baptist Church','franklin baptist church','208 N High St','23851',NULL,36.67664,-76.92496) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-fraternal-order-of-eagles-lodge-4123-fredericksburg','Fraternal Order of Eagles Lodge 4123','fraternal order of eagles lodge 4123','21 Cool Springs Rd','22405',NULL,38.31042,-77.44475) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-fredericksburg-visitor-center-fredericksburg','Fredericksburg Visitor Center','fredericksburg visitor center','601 Caroline St','22401',NULL,38.29987,-77.45711) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-fredericksburg-vre-station-fredericksburg','Fredericksburg VRE Station','fredericksburg vre station','425 Princess Anne St','22401',NULL,38.29766,-77.457) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-frying-pan-farm-park-herndon','Frying Pan Farm Park','frying pan farm park','2709 W Ox Rd','20171',NULL,38.93665,-77.41137) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-gar-field-senior-high-school-woodbridge','Gar-Field Senior High School','gar field senior high school','14000 Smoketown Rd','22192',NULL,38.64452,-77.30169) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-gatherings-at-soco-franklin','Gatherings at SoCo','gatherings at soco','31001 Smiths Ferry Rd','23851',NULL,36.5937,-76.92747) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-george-washington-s-mount-vernon-mount-vernon','George Washington''s Mount Vernon','george washington s mount vernon','3200 Mount Vernon Memorial Hwy','22121',NULL,38.70798,-77.08618) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-government-island-stafford','Government Island','government island','191 Coal Landing Rd','22554',NULL,38.44647,-77.38952) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-greenbrier-library-chesapeake','Greenbrier Library','greenbrier library','1214 Volvo Pkwy','23320',NULL,36.76887,-76.21909) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-hampton-carousel-hampton','Hampton Carousel','hampton carousel','602 Settlers Landing Rd','23669',NULL,37.02392,-76.34331) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-hampton-coliseum-hampton','Hampton Coliseum','hampton coliseum','1000 Coliseum Dr','23666',NULL,37.03473,-76.38132) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-hampton-maritime-center-hampton','Hampton Maritime Center','hampton maritime center','710 Settlers Landing Rd','23669',NULL,37.0248,-76.34251) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-hanover-arts-and-activities-center-ashland','Hanover Arts and Activities Center','hanover arts and activities center','500 S Center St','23005',NULL,37.75675,-77.48211) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-harris-pavilion-manassas','Harris Pavilion','harris pavilion','9201 Center St','20110',NULL,38.75067,-77.47363) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-herndon-municipal-center-herndon','Herndon Municipal Center','herndon municipal center','777 Lynn St','20170',NULL,38.97173,-77.38601) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-hunters-woods-plaza-reston','Hunters Woods Plaza','hunters woods plaza','2310 Colts Neck Rd','20191',NULL,38.93646,-77.36053) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-hylton-performing-arts-center-manassas','Hylton Performing Arts Center','hylton performing arts center','10960 George Mason Cir','20110',NULL,38.75649,-77.52349) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-jeff-rouse-swim-and-sport-center-stafford','Jeff Rouse Swim and Sport Center','jeff rouse swim and sport center','1600 Mine Rd','22554',NULL,38.42942,-77.4358) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-john-barton-payne-building-warrenton','John Barton Payne Building','john barton payne building','5 Waterloo St','20186',NULL,38.71396,-77.79617) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-john-lee-pratt-memorial-park-fredericksburg','John Lee Pratt Memorial Park','john lee pratt memorial park','120 River Rd','22405',NULL,38.31292,-77.45921) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-lake-ridge-library-woodbridge','Lake Ridge Library','lake ridge library','2239 Old Bridge Rd','22192',NULL,38.67814,-77.2814) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-langley-high-school-mclean','Langley High School','langley high school','6520 Georgetown Pike','22101',NULL,38.94815,-77.16513) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-manassas-mall-manassas','Manassas Mall','manassas mall','8300 Sudley Rd','20109',NULL,38.77656,-77.50546) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-manassas-railroad-depot-manassas','Manassas Railroad Depot','manassas railroad depot','9431 West St','20110',NULL,38.75017,-77.47312) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-melwood-arlington-arlington','Melwood Arlington','melwood arlington','750 23rd St S','22202',NULL,38.85322,-77.05852) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-middleburg-library-middleburg','Middleburg Library','middleburg library','101 Reed St','20117',NULL,38.96827,-77.7408) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-monumental-united-methodist-church-portsmouth','Monumental United Methodist Church','monumental united methodist church','450 Dinwiddie St','23704',NULL,36.83589,-76.3027) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-national-museum-of-the-marine-corps-triangle','National Museum of the Marine Corps','national museum of the marine corps','18739 Jefferson Davis Hwy','22172',NULL,38.54596,-77.33646) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-neabsco-regional-park-woodbridge','Neabsco Regional Park','neabsco regional park','15125 Blackburn Rd','22191',NULL,38.62377,-77.26864) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-newport-news-opportunity-center-newport-news','Newport News Opportunity Center','newport news opportunity center','550 30th St','23607',NULL,36.98412,-76.42419) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-newport-news-park-newport-news','Newport News Park','newport news park','13560 Jefferson Ave','23603',NULL,37.17977,-76.55232) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-newsoms-united-methodist-church-newsoms','Newsoms United Methodist Church','newsoms united methodist church','29193 S Main St','23874',NULL,36.62341,-77.12386) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-olde-towne-portsmouth-high-st-portsmouth','Olde Towne Portsmouth (High St)','olde towne portsmouth high st','400 High St','23704',NULL,36.83537,-76.30094) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-olde-towne-portsmouth-portsmouth','Olde Towne Portsmouth','olde towne portsmouth','400 High St','23704',NULL,36.83537,-76.30094) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-portsmouth-art-and-cultural-center-portsmouth','Portsmouth Art and Cultural Center','portsmouth art and cultural center','400 High St','23704',NULL,36.83537,-76.30094) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-portsmouth-city-park-portsmouth','Portsmouth City Park','portsmouth city park','Cpl J M Williams Ave','23701',NULL,36.83142,-76.37032) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-pugh-family-christmas-light-show-chesapeake','Pugh Family Christmas Light Show','pugh family christmas light show','902 Heydon Ct','23322',NULL,36.72156,-76.2758) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-rippon-lodge-historic-site-woodbridge','Rippon Lodge Historic Site','rippon lodge historic site','2150 Silversmith Ct','22192',NULL,38.61687,-77.27867) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-riverwalk-landing-yorktown','Riverwalk Landing','riverwalk landing','331 Water St','23690',NULL,37.23883,-76.50951) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-riverwalk-restaurant-yorktown','Riverwalk Restaurant','riverwalk restaurant','331 Water St','23690',NULL,37.23883,-76.50951) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-serve-restaurant-franklin','Serve Restaurant','serve restaurant','102 N Main St','23851',NULL,36.67734,-76.92216) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-sleepy-hole-park-suffolk','Sleepy Hole Park','sleepy hole park','4616 Sleepy Hole Rd','23435',NULL,36.83649,-76.52475) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-south-riding-center-south-riding','South Riding Center','south riding center','42420 Unicorn Dr','20152',NULL,38.9182,-77.53535) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-springfield-town-center-springfield','Springfield Town Center','springfield town center','6500 Springfield Mall','22150',NULL,38.77789,-77.1854) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-stryker-center-williamsburg','Stryker Center','stryker center','412 N Boundary St','23185',NULL,37.27444,-76.70779) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-suffolk-center-for-cultural-arts-suffolk','Suffolk Center for Cultural Arts','suffolk center for cultural arts','110 W Finney Ave','23434',NULL,36.73234,-76.58384) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-tabernacle-umc-poquoson','Tabernacle UMC','tabernacle umc','831 Poquoson Ave','23662',NULL,37.13301,-76.37608) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-the-american-theatre-hampton','The American Theatre','the american theatre','125 E Mellen St','23663',NULL,37.01719,-76.32017) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-the-manassas-museum-manassas','The Manassas Museum','the manassas museum','9101 Prince William St','20110',NULL,38.74858,-77.47215) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-town-of-boykins-boykins','Town of Boykins','town of boykins','18206 Virginia Ave','23827',NULL,36.58348,-77.19892) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-virginia-air-and-space-science-center-hampton','Virginia Air and Space Science Center','virginia air and space science center','600 Settlers Landing Rd','23669',NULL,37.02433,-76.34489) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-virginia-living-museum-newport-news','Virginia Living Museum','virginia living museum','524 J Clyde Morris Blvd','23601',NULL,37.07059,-76.48059) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-walker-nature-center-reston','Walker Nature Center','walker nature center','11450 Glade Dr','20191',NULL,38.92569,-77.34211) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-water-walk-trail-behind-hampton-coliseum-hampton','Water Walk Trail behind Hampton Coliseum','water walk trail behind hampton coliseum','1000 Coliseum Dr','23666',NULL,37.03473,-76.38132) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-waterfront-park-alexandria','Waterfront Park','waterfront park','1A Prince St','22314',NULL,38.80311,-77.04003) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-welburn-square-arlington','Welburn Square','welburn square','909 N Taylor St','22203',NULL,38.88115,-77.11251) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-wilderness-presidential-resort-spotsylvania','Wilderness Presidential Resort','wilderness presidential resort','9220 Plank Rd','22553',NULL,38.31074,-77.6566) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-williamsburg-christmas-market-williamsburg','Williamsburg Christmas Market','williamsburg christmas market','320 W Court St','23185',NULL,37.26763,-76.70418) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;
INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-va-williamsburg-library-williamsburg','Williamsburg Library','williamsburg library','515 Scotland St','23185',NULL,37.27354,-76.70786) ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;

-- bull-run-festival-of-lights-and-holiday-village-centreville-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-bull-run-regional-park-centreville' WHERE event_id=(SELECT event_id FROM pages WHERE slug='bull-run-festival-of-lights-and-holiday-village-centreville-va');
UPDATE page_detail SET venue='Bull Run Regional Park', street='7700 Bull Run Dr', locality='Centreville', postal='20121' WHERE slug='bull-run-festival-of-lights-and-holiday-village-centreville-va';
UPDATE editions SET source_url='https://www.novaparks.com/events/bull-run-festival-of-lights' WHERE event_id=(SELECT event_id FROM pages WHERE slug='bull-run-festival-of-lights-and-holiday-village-centreville-va') AND season=2026;
UPDATE editions SET start_date='2026-11-14', end_date='2027-01-03' WHERE event_id=(SELECT event_id FROM pages WHERE slug='bull-run-festival-of-lights-and-holiday-village-centreville-va') AND season=2026;
UPDATE page_detail SET first_date='2026-11-14', end_date='2027-01-03' WHERE slug='bull-run-festival-of-lights-and-holiday-village-centreville-va';
UPDATE editions SET is_free=0, price_text='$30 to $45 per vehicle in advance, by date' WHERE event_id=(SELECT event_id FROM pages WHERE slug='bull-run-festival-of-lights-and-holiday-village-centreville-va') AND season=2026;

-- mount-vernon-by-candlelight-va: fix (select nights, not every night Nov 27 to Dec 22)
UPDATE events_v3 SET venue_id='VEN-va-george-washington-s-mount-vernon-mount-vernon' WHERE event_id=(SELECT event_id FROM pages WHERE slug='mount-vernon-by-candlelight-va');
UPDATE page_detail SET venue='George Washington''s Mount Vernon', street='3200 Mount Vernon Memorial Hwy', locality='Mount Vernon', postal='22121' WHERE slug='mount-vernon-by-candlelight-va';
UPDATE editions SET source_url='https://www.mountvernon.org/plan-your-visit/calendar/events/mount-vernon-by-candlelight' WHERE event_id=(SELECT event_id FROM pages WHERE slug='mount-vernon-by-candlelight-va') AND season=2026;

-- christmas-illuminations-at-mount-vernon-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-george-washington-s-mount-vernon-mount-vernon' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-illuminations-at-mount-vernon-va');
UPDATE page_detail SET venue='George Washington''s Mount Vernon', street='3200 Mount Vernon Memorial Hwy', locality='Mount Vernon', postal='22121' WHERE slug='christmas-illuminations-at-mount-vernon-va';
UPDATE editions SET source_url='https://www.mountvernon.org/plan-your-visit/calendar/events/christmas-illuminations-at-mount-vernon' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-illuminations-at-mount-vernon-va') AND season=2026;
UPDATE editions SET start_date='2026-12-19', end_date='2026-12-20' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-illuminations-at-mount-vernon-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-19', end_date='2026-12-20' WHERE slug='christmas-illuminations-at-mount-vernon-va';

-- aladdin-the-christmas-camel-at-mount-vernon-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-george-washington-s-mount-vernon-mount-vernon' WHERE event_id=(SELECT event_id FROM pages WHERE slug='aladdin-the-christmas-camel-at-mount-vernon-va');
UPDATE page_detail SET venue='George Washington''s Mount Vernon', street='3200 Mount Vernon Memorial Hwy', locality='Mount Vernon', postal='22121' WHERE slug='aladdin-the-christmas-camel-at-mount-vernon-va';
UPDATE editions SET source_url='https://www.mountvernon.org/plan-your-visit/calendar/events/aladdin-the-camel' WHERE event_id=(SELECT event_id FROM pages WHERE slug='aladdin-the-christmas-camel-at-mount-vernon-va') AND season=2026;
UPDATE editions SET start_date='2026-11-24', end_date='2027-01-07' WHERE event_id=(SELECT event_id FROM pages WHERE slug='aladdin-the-christmas-camel-at-mount-vernon-va') AND season=2026;
UPDATE page_detail SET first_date='2026-11-24', end_date='2027-01-07' WHERE slug='aladdin-the-christmas-camel-at-mount-vernon-va';

-- vre-santa-train-manassas-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-manassas-railroad-depot-manassas' WHERE event_id=(SELECT event_id FROM pages WHERE slug='vre-santa-train-manassas-va');
UPDATE page_detail SET venue='Manassas Railroad Depot', street='9431 West St', locality='Manassas', postal='20110' WHERE slug='vre-santa-train-manassas-va';
UPDATE editions SET source_url='https://www.vre.org/events/santa-trains/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='vre-santa-train-manassas-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='vre-santa-train-manassas-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='vre-santa-train-manassas-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12',NULL,NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='vre-santa-train-manassas-va') AND season=2026;

-- manassas-ballet-theatre-nutcracker-va: fix
UPDATE events_v3 SET venue_id='VEN-va-hylton-performing-arts-center-manassas' WHERE event_id=(SELECT event_id FROM pages WHERE slug='manassas-ballet-theatre-nutcracker-va');
UPDATE page_detail SET venue='Hylton Performing Arts Center', street='10960 George Mason Cir', locality='Manassas', postal='20110' WHERE slug='manassas-ballet-theatre-nutcracker-va';
UPDATE editions SET source_url='https://hylton.calendar.gmu.edu/manassas-ballet-theatre-nutcracker' WHERE event_id=(SELECT event_id FROM pages WHERE slug='manassas-ballet-theatre-nutcracker-va') AND season=2026;
UPDATE editions SET start_date='2026-12-16', end_date='2026-12-23' WHERE event_id=(SELECT event_id FROM pages WHERE slug='manassas-ballet-theatre-nutcracker-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-16', end_date='2026-12-23' WHERE slug='manassas-ballet-theatre-nutcracker-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-16','19:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='manassas-ballet-theatre-nutcracker-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-17','19:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='manassas-ballet-theatre-nutcracker-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-18','19:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='manassas-ballet-theatre-nutcracker-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','15:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='manassas-ballet-theatre-nutcracker-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','19:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='manassas-ballet-theatre-nutcracker-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-20','15:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='manassas-ballet-theatre-nutcracker-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-20','19:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='manassas-ballet-theatre-nutcracker-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-21','15:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='manassas-ballet-theatre-nutcracker-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-22','15:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='manassas-ballet-theatre-nutcracker-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-23','15:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='manassas-ballet-theatre-nutcracker-va') AND season=2026;

-- ice-skating-at-harris-pavilion-manassas-va: fix (opens Dec 1, not Nov 20; closed Christmas Day)
UPDATE events_v3 SET venue_id='VEN-va-harris-pavilion-manassas' WHERE event_id=(SELECT event_id FROM pages WHERE slug='ice-skating-at-harris-pavilion-manassas-va');
UPDATE page_detail SET venue='Harris Pavilion', street='9201 Center St', locality='Manassas', postal='20110' WHERE slug='ice-skating-at-harris-pavilion-manassas-va';
UPDATE editions SET source_url='https://www.manassasva.gov/parks_culture_and_recreation/ice_skating.php' WHERE event_id=(SELECT event_id FROM pages WHERE slug='ice-skating-at-harris-pavilion-manassas-va') AND season=2026;
UPDATE editions SET start_date='2026-12-01', end_date='2027-02-28' WHERE event_id=(SELECT event_id FROM pages WHERE slug='ice-skating-at-harris-pavilion-manassas-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-01', end_date='2027-02-28' WHERE slug='ice-skating-at-harris-pavilion-manassas-va';

-- waterskiing-santa-show-at-the-alexandria-waterfront-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-waterfront-park-alexandria' WHERE event_id=(SELECT event_id FROM pages WHERE slug='waterskiing-santa-show-at-the-alexandria-waterfront-va');
UPDATE page_detail SET venue='Waterfront Park', street='1A Prince St', locality='Alexandria', postal='22314' WHERE slug='waterskiing-santa-show-at-the-alexandria-waterfront-va';
UPDATE editions SET source_url='https://visitalexandria.com/events/waterskiing-santa-show-2/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='waterskiing-santa-show-at-the-alexandria-waterfront-va') AND season=2026;
UPDATE editions SET start_date='2026-12-24', end_date='2026-12-24' WHERE event_id=(SELECT event_id FROM pages WHERE slug='waterskiing-santa-show-at-the-alexandria-waterfront-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-24', end_date='2026-12-24' WHERE slug='waterskiing-santa-show-at-the-alexandria-waterfront-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-24','13:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='waterskiing-santa-show-at-the-alexandria-waterfront-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='waterskiing-santa-show-at-the-alexandria-waterfront-va') AND season=2026;

-- santa-photos-at-springfield-town-center-va: fix (starts Nov 13; pet photos Mondays through Dec 14)
UPDATE events_v3 SET venue_id='VEN-va-springfield-town-center-springfield' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-photos-at-springfield-town-center-va');
UPDATE page_detail SET venue='Springfield Town Center', street='6500 Springfield Mall', locality='Springfield', postal='22150' WHERE slug='santa-photos-at-springfield-town-center-va';
UPDATE editions SET source_url='https://www.springfieldtowncenter.com/santa' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-photos-at-springfield-town-center-va') AND season=2026;
UPDATE editions SET start_date='2026-11-13', end_date='2026-12-24' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-photos-at-springfield-town-center-va') AND season=2026;
UPDATE page_detail SET first_date='2026-11-13', end_date='2026-12-24' WHERE slug='santa-photos-at-springfield-town-center-va';

-- holiday-walk-of-lights-at-neabsco-regional-park-woodbridge-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-neabsco-regional-park-woodbridge' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-walk-of-lights-at-neabsco-regional-park-woodbridge-va');
UPDATE page_detail SET venue='Neabsco Regional Park', street='15125 Blackburn Rd', locality='Woodbridge', postal='22191' WHERE slug='holiday-walk-of-lights-at-neabsco-regional-park-woodbridge-va';
UPDATE editions SET source_url='https://www.pwcva.gov/events/holiday-walk-lights-42' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-walk-of-lights-at-neabsco-regional-park-woodbridge-va') AND season=2026;
UPDATE editions SET start_date='2026-12-01', end_date='2026-12-30' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-walk-of-lights-at-neabsco-regional-park-woodbridge-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-01', end_date='2026-12-30' WHERE slug='holiday-walk-of-lights-at-neabsco-regional-park-woodbridge-va';

-- selfies-with-santa-south-riding-va: fix (Dec 11 and 12 only (stored to Dec 13))
UPDATE events_v3 SET venue_id='VEN-va-south-riding-center-south-riding' WHERE event_id=(SELECT event_id FROM pages WHERE slug='selfies-with-santa-south-riding-va');
UPDATE page_detail SET venue='South Riding Center', street='42420 Unicorn Dr', locality='South Riding', postal='20152' WHERE slug='selfies-with-santa-south-riding-va';
UPDATE editions SET source_url='https://www.southriding.net/events/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='selfies-with-santa-south-riding-va') AND season=2026;
UPDATE editions SET start_date='2026-12-11', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='selfies-with-santa-south-riding-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-11', end_date='2026-12-12' WHERE slug='selfies-with-santa-south-riding-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','16:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='selfies-with-santa-south-riding-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='selfies-with-santa-south-riding-va') AND season=2026;

-- starry-nights-and-winter-lights-sterling-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-claude-moore-park-sterling' WHERE event_id=(SELECT event_id FROM pages WHERE slug='starry-nights-and-winter-lights-sterling-va');
UPDATE page_detail SET venue='Claude Moore Park', street='46150 Loudoun Park Ln', locality='Sterling', postal='20164' WHERE slug='starry-nights-and-winter-lights-sterling-va';
UPDATE editions SET source_url='https://www.visitloudoun.org/event/starry-nights-%26-winter-lights/53106/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='starry-nights-and-winter-lights-sterling-va') AND season=2026;
UPDATE editions SET start_date='2026-12-05', end_date='2027-01-03' WHERE event_id=(SELECT event_id FROM pages WHERE slug='starry-nights-and-winter-lights-sterling-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-05', end_date='2027-01-03' WHERE slug='starry-nights-and-winter-lights-sterling-va';

-- gumdrop-square-at-old-town-warrenton-va: fix (Fri 6-8 pm, Sat 11 am-3 pm, Sun 1-4 pm)
UPDATE events_v3 SET venue_id='VEN-va-john-barton-payne-building-warrenton' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gumdrop-square-at-old-town-warrenton-va');
UPDATE page_detail SET venue='John Barton Payne Building', street='5 Waterloo St', locality='Warrenton', postal='20186' WHERE slug='gumdrop-square-at-old-town-warrenton-va';
UPDATE editions SET source_url='https://oldtownwarrenton.org/gumdrop-square' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gumdrop-square-at-old-town-warrenton-va') AND season=2026;
UPDATE editions SET start_date='2026-12-11', end_date='2026-12-20' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gumdrop-square-at-old-town-warrenton-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-11', end_date='2026-12-20' WHERE slug='gumdrop-square-at-old-town-warrenton-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','18:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gumdrop-square-at-old-town-warrenton-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gumdrop-square-at-old-town-warrenton-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','13:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gumdrop-square-at-old-town-warrenton-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-18','18:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gumdrop-square-at-old-town-warrenton-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gumdrop-square-at-old-town-warrenton-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-20','13:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gumdrop-square-at-old-town-warrenton-va') AND season=2026;

-- winter-wonderland-at-burke-lake-park-fairfax-station-va: fix (weekends only, 11 am-5 pm)
UPDATE events_v3 SET venue_id='VEN-va-burke-lake-park-fairfax-station' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-wonderland-at-burke-lake-park-fairfax-station-va');
UPDATE page_detail SET venue='Burke Lake Park', street='7315 Ox Rd', locality='Fairfax Station', postal='22039' WHERE slug='winter-wonderland-at-burke-lake-park-fairfax-station-va';
UPDATE editions SET source_url='https://www.fairfaxcounty.gov/parks/burke-lake/winter-wonderland/122026' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-wonderland-at-burke-lake-park-fairfax-station-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-20' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-wonderland-at-burke-lake-park-fairfax-station-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-20' WHERE slug='winter-wonderland-at-burke-lake-park-fairfax-station-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-wonderland-at-burke-lake-park-fairfax-station-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-wonderland-at-burke-lake-park-fairfax-station-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-wonderland-at-burke-lake-park-fairfax-station-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-20','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-wonderland-at-burke-lake-park-fairfax-station-va') AND season=2026;
UPDATE editions SET is_free=0, price_text='$20 to $25' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-wonderland-at-burke-lake-park-fairfax-station-va') AND season=2026;

-- holiday-on-the-farm-at-frying-pan-farm-park-herndon-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-frying-pan-farm-park-herndon' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-on-the-farm-at-frying-pan-farm-park-herndon-va');
UPDATE page_detail SET venue='Frying Pan Farm Park', street='2709 W Ox Rd', locality='Herndon', postal='20171' WHERE slug='holiday-on-the-farm-at-frying-pan-farm-park-herndon-va';
UPDATE editions SET source_url='https://fryingpanfarmpark.com/events/holiday-on-the-farm-2026.html' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-on-the-farm-at-frying-pan-farm-park-herndon-va') AND season=2026;
UPDATE editions SET start_date='2026-12-05', end_date='2026-12-19' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-on-the-farm-at-frying-pan-farm-park-herndon-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-05', end_date='2026-12-19' WHERE slug='holiday-on-the-farm-at-frying-pan-farm-park-herndon-va';
UPDATE editions SET is_free=0, price_text='$12 online, $15 at the door; includes a wagon ride' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-on-the-farm-at-frying-pan-farm-park-herndon-va') AND season=2026;

-- holidays-through-the-ages-at-rippon-lodge-woodbridge-va: fix (set days, 10 am-3 pm; guided tours 11 am and 2 pm)
UPDATE events_v3 SET venue_id='VEN-va-rippon-lodge-historic-site-woodbridge' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va');
UPDATE page_detail SET venue='Rippon Lodge Historic Site', street='2150 Silversmith Ct', locality='Woodbridge', postal='22192' WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va';
UPDATE editions SET source_url='https://www.pwcva.gov/events/holidays-through-ages-rippon-lodge-26' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va') AND season=2026;
UPDATE editions SET start_date='2026-12-11', end_date='2026-12-28' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-11', end_date='2026-12-28' WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-14','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-18','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-20','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-21','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-26','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-27','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-28','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va') AND season=2026;
UPDATE editions SET is_free=0, price_text='$5; under 6 free' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-through-the-ages-at-rippon-lodge-woodbridge-va') AND season=2026;

-- christmas-carriage-rides-in-historic-downtown-manassas-va: fix (Sundays 10 am-2 pm from The Manassas Museum, not the depot; free)
UPDATE events_v3 SET venue_id='VEN-va-the-manassas-museum-manassas' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-carriage-rides-in-historic-downtown-manassas-va');
UPDATE page_detail SET venue='The Manassas Museum', street='9101 Prince William St', locality='Manassas', postal='20110' WHERE slug='christmas-carriage-rides-in-historic-downtown-manassas-va';
UPDATE editions SET source_url='https://historicmanassas.org/holiday-market/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-carriage-rides-in-historic-downtown-manassas-va') AND season=2026;
UPDATE editions SET start_date='2026-12-13', end_date='2026-12-20' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-carriage-rides-in-historic-downtown-manassas-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-13', end_date='2026-12-20' WHERE slug='christmas-carriage-rides-in-historic-downtown-manassas-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-carriage-rides-in-historic-downtown-manassas-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-20','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-carriage-rides-in-historic-downtown-manassas-va') AND season=2026;

-- holidays-at-the-national-museum-of-the-marine-corps-triangle-va: fix (Quantico Marine Band concert Dec 11 7 pm and Dec 12 1:30 pm; Family Day with Santa Dec 12 11 am-3 pm and Dec 15 2:30-6:30 pm; free photos)
UPDATE events_v3 SET venue_id='VEN-va-national-museum-of-the-marine-corps-triangle' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-at-the-national-museum-of-the-marine-corps-triangle-va');
UPDATE page_detail SET venue='National Museum of the Marine Corps', street='18739 Jefferson Davis Hwy', locality='Triangle', postal='22172' WHERE slug='holidays-at-the-national-museum-of-the-marine-corps-triangle-va';
UPDATE editions SET source_url='https://www.marineheritage.org/holidays-at-the-museum' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-at-the-national-museum-of-the-marine-corps-triangle-va') AND season=2026;
UPDATE editions SET start_date='2026-12-11', end_date='2026-12-15' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-at-the-national-museum-of-the-marine-corps-triangle-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-11', end_date='2026-12-15' WHERE slug='holidays-at-the-national-museum-of-the-marine-corps-triangle-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','19:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-at-the-national-museum-of-the-marine-corps-triangle-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-at-the-national-museum-of-the-marine-corps-triangle-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-15','14:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holidays-at-the-national-museum-of-the-marine-corps-triangle-va') AND season=2026;

-- herndon-wintermarkt-on-lynn-street-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-herndon-municipal-center-herndon' WHERE event_id=(SELECT event_id FROM pages WHERE slug='herndon-wintermarkt-on-lynn-street-va');
UPDATE page_detail SET venue='Herndon Municipal Center', street='777 Lynn St', locality='Herndon', postal='20170' WHERE slug='herndon-wintermarkt-on-lynn-street-va';
UPDATE editions SET source_url='https://herndonwintermarkt.com/faq/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='herndon-wintermarkt-on-lynn-street-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='herndon-wintermarkt-on-lynn-street-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='herndon-wintermarkt-on-lynn-street-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','12:00','18:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='herndon-wintermarkt-on-lynn-street-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='herndon-wintermarkt-on-lynn-street-va') AND season=2026;

-- purcellville-holiday-parade-va: fix (add noon start)
UPDATE events_v3 SET venue_id='VEN-va-downtown-purcellville-main-st-purcellville' WHERE event_id=(SELECT event_id FROM pages WHERE slug='purcellville-holiday-parade-va');
UPDATE page_detail SET venue='Downtown Purcellville (Main St)', street='E Main St', locality='Purcellville', postal='20132' WHERE slug='purcellville-holiday-parade-va';
UPDATE editions SET source_url='https://www.purcellvilleva.gov/CivicAlerts.aspx?AID=3620' WHERE event_id=(SELECT event_id FROM pages WHERE slug='purcellville-holiday-parade-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='purcellville-holiday-parade-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='purcellville-holiday-parade-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','12:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='purcellville-holiday-parade-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='purcellville-holiday-parade-va') AND season=2026;

-- stafford-christmas-parade-va: fix (add 3 pm start and park address)
UPDATE events_v3 SET venue_id='VEN-va-john-lee-pratt-memorial-park-fredericksburg' WHERE event_id=(SELECT event_id FROM pages WHERE slug='stafford-christmas-parade-va');
UPDATE page_detail SET venue='John Lee Pratt Memorial Park', street='120 River Rd', locality='Fredericksburg', postal='22405' WHERE slug='stafford-christmas-parade-va';
UPDATE editions SET source_url='https://staffordchristmasparade.com/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='stafford-christmas-parade-va') AND season=2026;
UPDATE editions SET start_date='2026-12-19', end_date='2026-12-19' WHERE event_id=(SELECT event_id FROM pages WHERE slug='stafford-christmas-parade-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-19', end_date='2026-12-19' WHERE slug='stafford-christmas-parade-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','15:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='stafford-christmas-parade-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='stafford-christmas-parade-va') AND season=2026;

-- the-nutcracker-with-the-fairfax-symphony-and-fairfax-ballet-va: fix
UPDATE events_v3 SET venue_id='VEN-va-center-for-the-arts-at-george-mason-university-fairfax' WHERE event_id=(SELECT event_id FROM pages WHERE slug='the-nutcracker-with-the-fairfax-symphony-and-fairfax-ballet-va');
UPDATE page_detail SET venue='Center for the Arts at George Mason University', street='4373 Mason Pond Dr', locality='Fairfax', postal='22030' WHERE slug='the-nutcracker-with-the-fairfax-symphony-and-fairfax-ballet-va';
UPDATE editions SET source_url='https://cfa.calendar.gmu.edu/the-nutcracker-with-the-fairfax-symphony-and-fairfax-ballet' WHERE event_id=(SELECT event_id FROM pages WHERE slug='the-nutcracker-with-the-fairfax-symphony-and-fairfax-ballet-va') AND season=2026;
UPDATE editions SET start_date='2026-12-19', end_date='2026-12-20' WHERE event_id=(SELECT event_id FROM pages WHERE slug='the-nutcracker-with-the-fairfax-symphony-and-fairfax-ballet-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-19', end_date='2026-12-20' WHERE slug='the-nutcracker-with-the-fairfax-symphony-and-fairfax-ballet-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','16:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='the-nutcracker-with-the-fairfax-symphony-and-fairfax-ballet-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-20','16:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='the-nutcracker-with-the-fairfax-symphony-and-fairfax-ballet-va') AND season=2026;

-- conservatory-ballet-the-nutcracker-mclean-va: fix
UPDATE events_v3 SET venue_id='VEN-va-langley-high-school-mclean' WHERE event_id=(SELECT event_id FROM pages WHERE slug='conservatory-ballet-the-nutcracker-mclean-va');
UPDATE page_detail SET venue='Langley High School', street='6520 Georgetown Pike', locality='McLean', postal='22101' WHERE slug='conservatory-ballet-the-nutcracker-mclean-va';
UPDATE editions SET source_url='https://conservatoryballet.org/nutcracker/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='conservatory-ballet-the-nutcracker-mclean-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-13' WHERE event_id=(SELECT event_id FROM pages WHERE slug='conservatory-ballet-the-nutcracker-mclean-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-13' WHERE slug='conservatory-ballet-the-nutcracker-mclean-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','13:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='conservatory-ballet-the-nutcracker-mclean-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','17:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='conservatory-ballet-the-nutcracker-mclean-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','11:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='conservatory-ballet-the-nutcracker-mclean-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','15:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='conservatory-ballet-the-nutcracker-mclean-va') AND season=2026;

-- ballston-holiday-market-at-welburn-square-arlington-va: fix (name, venue and time were empty in our data)
UPDATE events_v3 SET venue_id='VEN-va-welburn-square-arlington' WHERE event_id=(SELECT event_id FROM pages WHERE slug='ballston-holiday-market-at-welburn-square-arlington-va');
UPDATE page_detail SET venue='Welburn Square', street='909 N Taylor St', locality='Arlington', postal='22203' WHERE slug='ballston-holiday-market-at-welburn-square-arlington-va';
UPDATE editions SET source_url='https://www.ballstonva.org/event/ballston-holiday-market/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='ballston-holiday-market-at-welburn-square-arlington-va') AND season=2026;
UPDATE editions SET start_date='2026-12-11', end_date='2026-12-11' WHERE event_id=(SELECT event_id FROM pages WHERE slug='ballston-holiday-market-at-welburn-square-arlington-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-11', end_date='2026-12-11' WHERE slug='ballston-holiday-market-at-welburn-square-arlington-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','15:00','19:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='ballston-holiday-market-at-welburn-square-arlington-va') AND season=2026;

-- miracle-on-23rd-street-at-melwood-arlington-va: fix (add time)
UPDATE events_v3 SET venue_id='VEN-va-melwood-arlington-arlington' WHERE event_id=(SELECT event_id FROM pages WHERE slug='miracle-on-23rd-street-at-melwood-arlington-va');
UPDATE page_detail SET venue='Melwood Arlington', street='750 23rd St S', locality='Arlington', postal='22202' WHERE slug='miracle-on-23rd-street-at-melwood-arlington-va';
UPDATE editions SET source_url='https://melwood.org/event/miracle-on-23rd-street-2026/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='miracle-on-23rd-street-at-melwood-arlington-va') AND season=2026;
UPDATE editions SET start_date='2026-12-11', end_date='2026-12-11' WHERE event_id=(SELECT event_id FROM pages WHERE slug='miracle-on-23rd-street-at-melwood-arlington-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-11', end_date='2026-12-11' WHERE slug='miracle-on-23rd-street-at-melwood-arlington-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','17:00','20:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='miracle-on-23rd-street-at-melwood-arlington-va') AND season=2026;

-- holiday-open-house-at-walker-nature-center-reston-va: fix (add time and free)
UPDATE events_v3 SET venue_id='VEN-va-walker-nature-center-reston' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-open-house-at-walker-nature-center-reston-va');
UPDATE page_detail SET venue='Walker Nature Center', street='11450 Glade Dr', locality='Reston', postal='20191' WHERE slug='holiday-open-house-at-walker-nature-center-reston-va';
UPDATE editions SET source_url='https://www.reston.org/Calendar.aspx?EID=1564' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-open-house-at-walker-nature-center-reston-va') AND season=2026;
UPDATE editions SET start_date='2026-12-13', end_date='2026-12-13' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-open-house-at-walker-nature-center-reston-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-13', end_date='2026-12-13' WHERE slug='holiday-open-house-at-walker-nature-center-reston-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','13:00','16:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-open-house-at-walker-nature-center-reston-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-open-house-at-walker-nature-center-reston-va') AND season=2026;

-- one-hunters-woods-jingle-and-mingle-reston-va: fix (holiday sing-along and community coffee; add time)
UPDATE events_v3 SET venue_id='VEN-va-hunters-woods-plaza-reston' WHERE event_id=(SELECT event_id FROM pages WHERE slug='one-hunters-woods-jingle-and-mingle-reston-va');
UPDATE page_detail SET venue='Hunters Woods Plaza', street='2310 Colts Neck Rd', locality='Reston', postal='20191' WHERE slug='one-hunters-woods-jingle-and-mingle-reston-va';
UPDATE editions SET source_url='https://restoncommunitycenter.com/event/one-hunters-woods-jingle-mingle/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='one-hunters-woods-jingle-and-mingle-reston-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='one-hunters-woods-jingle-and-mingle-reston-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='one-hunters-woods-jingle-and-mingle-reston-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','10:00','10:45' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='one-hunters-woods-jingle-and-mingle-reston-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='one-hunters-woods-jingle-and-mingle-reston-va') AND season=2026;

-- saturday-cinema-the-polar-express-chantilly-va: fix
UPDATE events_v3 SET venue_id='VEN-va-chantilly-regional-library-chantilly' WHERE event_id=(SELECT event_id FROM pages WHERE slug='saturday-cinema-the-polar-express-chantilly-va');
UPDATE page_detail SET venue='Chantilly Regional Library', street='4000 Stringfellow Rd', locality='Chantilly', postal='20151' WHERE slug='saturday-cinema-the-polar-express-chantilly-va';
UPDATE editions SET source_url='https://librarycalendar.fairfaxcounty.gov/event/17361081' WHERE event_id=(SELECT event_id FROM pages WHERE slug='saturday-cinema-the-polar-express-chantilly-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='saturday-cinema-the-polar-express-chantilly-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='saturday-cinema-the-polar-express-chantilly-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','14:00','16:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='saturday-cinema-the-polar-express-chantilly-va') AND season=2026;

-- santa-story-time-at-dale-city-library-va: fix
UPDATE events_v3 SET venue_id='VEN-va-dale-city-library-dale-city' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-story-time-at-dale-city-library-va');
UPDATE page_detail SET venue='Dale City Library', street='4249 Dale Blvd', locality='Dale City', postal='22193' WHERE slug='santa-story-time-at-dale-city-library-va';
UPDATE editions SET source_url='https://www.pwcva.gov/department/library' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-story-time-at-dale-city-library-va') AND season=2026;
UPDATE editions SET start_date='2026-12-09', end_date='2026-12-09' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-story-time-at-dale-city-library-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-09', end_date='2026-12-09' WHERE slug='santa-story-time-at-dale-city-library-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-09','10:30','11:15' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-story-time-at-dale-city-library-va') AND season=2026;

-- santa-visits-family-story-time-at-lake-ridge-library-woodbridge-va: fix
UPDATE events_v3 SET venue_id='VEN-va-lake-ridge-library-woodbridge' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-visits-family-story-time-at-lake-ridge-library-woodbridge-va');
UPDATE page_detail SET venue='Lake Ridge Library', street='2239 Old Bridge Rd', locality='Woodbridge', postal='22192' WHERE slug='santa-visits-family-story-time-at-lake-ridge-library-woodbridge-va';
UPDATE editions SET source_url='https://www.pwcva.gov/department/library' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-visits-family-story-time-at-lake-ridge-library-woodbridge-va') AND season=2026;
UPDATE editions SET start_date='2026-12-15', end_date='2026-12-15' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-visits-family-story-time-at-lake-ridge-library-woodbridge-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-15', end_date='2026-12-15' WHERE slug='santa-visits-family-story-time-at-lake-ridge-library-woodbridge-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-15','10:30','11:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-visits-family-story-time-at-lake-ridge-library-woodbridge-va') AND season=2026;

-- build-a-gingerbread-house-middleburg-va: fix
UPDATE events_v3 SET venue_id='VEN-va-middleburg-library-middleburg' WHERE event_id=(SELECT event_id FROM pages WHERE slug='build-a-gingerbread-house-middleburg-va');
UPDATE page_detail SET venue='Middleburg Library', street='101 Reed St', locality='Middleburg', postal='20117' WHERE slug='build-a-gingerbread-house-middleburg-va';
UPDATE editions SET source_url='https://loudoun.communico.co/event/17217569' WHERE event_id=(SELECT event_id FROM pages WHERE slug='build-a-gingerbread-house-middleburg-va') AND season=2026;
UPDATE editions SET start_date='2026-12-09', end_date='2026-12-09' WHERE event_id=(SELECT event_id FROM pages WHERE slug='build-a-gingerbread-house-middleburg-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-09', end_date='2026-12-09' WHERE slug='build-a-gingerbread-house-middleburg-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-09','18:00','20:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='build-a-gingerbread-house-middleburg-va') AND season=2026;

-- christmas-craft-market-chantilly-va: fix
UPDATE events_v3 SET venue_id='VEN-va-community-baptist-church-chantilly' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-craft-market-chantilly-va');
UPDATE page_detail SET venue='Community Baptist Church', street='43100 Center St', locality='Chantilly', postal='20152' WHERE slug='christmas-craft-market-chantilly-va';
UPDATE editions SET source_url='https://cbc4me.org/event/christmas-craft-market-2/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-craft-market-chantilly-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-craft-market-chantilly-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='christmas-craft-market-chantilly-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','09:00','12:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-craft-market-chantilly-va') AND season=2026;

-- community-christmas-celebration-chantilly-va: fix
UPDATE events_v3 SET venue_id='VEN-va-community-baptist-church-chantilly' WHERE event_id=(SELECT event_id FROM pages WHERE slug='community-christmas-celebration-chantilly-va');
UPDATE page_detail SET venue='Community Baptist Church', street='43100 Center St', locality='Chantilly', postal='20152' WHERE slug='community-christmas-celebration-chantilly-va';
UPDATE editions SET source_url='https://cbc4me.org/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='community-christmas-celebration-chantilly-va') AND season=2026;
UPDATE editions SET start_date='2026-12-20', end_date='2026-12-20' WHERE event_id=(SELECT event_id FROM pages WHERE slug='community-christmas-celebration-chantilly-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-20', end_date='2026-12-20' WHERE slug='community-christmas-celebration-chantilly-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-20','17:00','19:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='community-christmas-celebration-chantilly-va') AND season=2026;

-- historic-holiday-concert-at-brentsville-courthouse-va: fix
UPDATE events_v3 SET venue_id='VEN-va-brentsville-courthouse-historic-centre-bristow' WHERE event_id=(SELECT event_id FROM pages WHERE slug='historic-holiday-concert-at-brentsville-courthouse-va');
UPDATE page_detail SET venue='Brentsville Courthouse Historic Centre', street='12239 Bristow Rd', locality='Bristow', postal='20136' WHERE slug='historic-holiday-concert-at-brentsville-courthouse-va';
UPDATE editions SET source_url='https://www.pwcva.gov/events/historic-holiday-concert-brentsville-0' WHERE event_id=(SELECT event_id FROM pages WHERE slug='historic-holiday-concert-at-brentsville-courthouse-va') AND season=2026;
UPDATE editions SET start_date='2026-12-11', end_date='2026-12-11' WHERE event_id=(SELECT event_id FROM pages WHERE slug='historic-holiday-concert-at-brentsville-courthouse-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-11', end_date='2026-12-11' WHERE slug='historic-holiday-concert-at-brentsville-courthouse-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','19:00','20:30' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='historic-holiday-concert-at-brentsville-courthouse-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='historic-holiday-concert-at-brentsville-courthouse-va') AND season=2026;

-- photos-with-santa-at-chinn-aquatics-and-fitness-center-woodbridge-va: fix (add time; address 13025 Chinn Park Dr confirmed)
UPDATE events_v3 SET venue_id='VEN-va-chinn-aquatics-and-fitness-center-woodbridge' WHERE event_id=(SELECT event_id FROM pages WHERE slug='photos-with-santa-at-chinn-aquatics-and-fitness-center-woodbridge-va');
UPDATE page_detail SET venue='Chinn Aquatics and Fitness Center', street='13025 Chinn Park Dr', locality='Woodbridge', postal='22192' WHERE slug='photos-with-santa-at-chinn-aquatics-and-fitness-center-woodbridge-va';
UPDATE editions SET source_url='https://parksandrec.pwcgov.org/webtrac/web/iteminfo.html?Module=AR&FMID=218649711' WHERE event_id=(SELECT event_id FROM pages WHERE slug='photos-with-santa-at-chinn-aquatics-and-fitness-center-woodbridge-va') AND season=2026;
UPDATE editions SET start_date='2026-12-19', end_date='2026-12-19' WHERE event_id=(SELECT event_id FROM pages WHERE slug='photos-with-santa-at-chinn-aquatics-and-fitness-center-woodbridge-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-19', end_date='2026-12-19' WHERE slug='photos-with-santa-at-chinn-aquatics-and-fitness-center-woodbridge-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','14:00','16:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='photos-with-santa-at-chinn-aquatics-and-fitness-center-woodbridge-va') AND season=2026;

-- christmas-model-train-show-by-rappahannock-model-railroaders-stafford-va: fix (name, venue and hours were empty; Sat 9 am-5 pm, Sun 10 am-4 pm; Santa Sat 11-3, Sun 11-2; at the Eagles Lodge (address to confirm))
UPDATE events_v3 SET venue_id='VEN-va-fraternal-order-of-eagles-lodge-4123-fredericksburg' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-model-train-show-by-rappahannock-model-railroaders-stafford-va');
UPDATE page_detail SET venue='Fraternal Order of Eagles Lodge 4123', street='21 Cool Springs Rd', locality='Fredericksburg', postal='22405' WHERE slug='christmas-model-train-show-by-rappahannock-model-railroaders-stafford-va';
UPDATE editions SET source_url='https://www.rmrailroaders.com/schedule-of-events' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-model-train-show-by-rappahannock-model-railroaders-stafford-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-13' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-model-train-show-by-rappahannock-model-railroaders-stafford-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-13' WHERE slug='christmas-model-train-show-by-rappahannock-model-railroaders-stafford-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','09:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-model-train-show-by-rappahannock-model-railroaders-stafford-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-model-train-show-by-rappahannock-model-railroaders-stafford-va') AND season=2026;

-- cookies-with-santa-at-jeff-rouse-swim-and-sport-center-stafford-va: fix (name, venue and time were empty)
UPDATE events_v3 SET venue_id='VEN-va-jeff-rouse-swim-and-sport-center-stafford' WHERE event_id=(SELECT event_id FROM pages WHERE slug='cookies-with-santa-at-jeff-rouse-swim-and-sport-center-stafford-va');
UPDATE page_detail SET venue='Jeff Rouse Swim and Sport Center', street='1600 Mine Rd', locality='Stafford', postal='22554' WHERE slug='cookies-with-santa-at-jeff-rouse-swim-and-sport-center-stafford-va';
UPDATE editions SET source_url='https://www.rousecenter.com/upcoming-events/cookies-with-santa' WHERE event_id=(SELECT event_id FROM pages WHERE slug='cookies-with-santa-at-jeff-rouse-swim-and-sport-center-stafford-va') AND season=2026;
UPDATE editions SET start_date='2026-12-10', end_date='2026-12-10' WHERE event_id=(SELECT event_id FROM pages WHERE slug='cookies-with-santa-at-jeff-rouse-swim-and-sport-center-stafford-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-10', end_date='2026-12-10' WHERE slug='cookies-with-santa-at-jeff-rouse-swim-and-sport-center-stafford-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-10','17:30','19:30' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='cookies-with-santa-at-jeff-rouse-swim-and-sport-center-stafford-va') AND season=2026;

-- candy-cane-hunt-at-government-island-stafford-va: fix (name and venue were empty; registration required; time not listed)
UPDATE events_v3 SET venue_id='VEN-va-government-island-stafford' WHERE event_id=(SELECT event_id FROM pages WHERE slug='candy-cane-hunt-at-government-island-stafford-va');
UPDATE page_detail SET venue='Government Island', street='191 Coal Landing Rd', locality='Stafford', postal='22554' WHERE slug='candy-cane-hunt-at-government-island-stafford-va';
UPDATE editions SET source_url='https://www.tourstaffordva.com/stafford-for-the-holidays/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='candy-cane-hunt-at-government-island-stafford-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='candy-cane-hunt-at-government-island-stafford-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='candy-cane-hunt-at-government-island-stafford-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12',NULL,NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='candy-cane-hunt-at-government-island-stafford-va') AND season=2026;

-- santa-at-manassas-mall-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-manassas-mall-manassas' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-at-manassas-mall-va');
UPDATE page_detail SET venue='Manassas Mall', street='8300 Sudley Rd', locality='Manassas', postal='20109' WHERE slug='santa-at-manassas-mall-va';
UPDATE editions SET source_url='https://www.manassasmall.com/events/santa-photo-hours-at-manassas-mall/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-at-manassas-mall-va') AND season=2026;
UPDATE editions SET start_date='2026-11-27', end_date='2026-12-24' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-at-manassas-mall-va') AND season=2026;
UPDATE page_detail SET first_date='2026-11-27', end_date='2026-12-24' WHERE slug='santa-at-manassas-mall-va';

-- winterfest-market-and-ice-rink-south-riding-va: fix
UPDATE events_v3 SET venue_id='VEN-va-south-riding-center-south-riding' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winterfest-market-and-ice-rink-south-riding-va');
UPDATE page_detail SET venue='South Riding Center', street='42420 Unicorn Dr', locality='South Riding', postal='20152' WHERE slug='winterfest-market-and-ice-rink-south-riding-va';
UPDATE editions SET source_url='https://www.southriding.net/sr-events/winter-market-and-ice-rink/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winterfest-market-and-ice-rink-south-riding-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winterfest-market-and-ice-rink-south-riding-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='winterfest-market-and-ice-rink-south-riding-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','11:00','19:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='winterfest-market-and-ice-rink-south-riding-va') AND season=2026;

-- holiday-songs-and-winter-stories-fairfax-va: fix (one session on Dec 19, not a Dec 19-26 run)
UPDATE events_v3 SET venue_id='VEN-va-city-of-fairfax-regional-library-fairfax' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-songs-and-winter-stories-fairfax-va');
UPDATE page_detail SET venue='City of Fairfax Regional Library', street='10360 North St', locality='Fairfax', postal='22030' WHERE slug='holiday-songs-and-winter-stories-fairfax-va';
UPDATE editions SET source_url='https://librarycalendar.fairfaxcounty.gov/event/17249656' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-songs-and-winter-stories-fairfax-va') AND season=2026;
UPDATE editions SET start_date='2026-12-19', end_date='2026-12-19' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-songs-and-winter-stories-fairfax-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-19', end_date='2026-12-19' WHERE slug='holiday-songs-and-winter-stories-fairfax-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','10:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-songs-and-winter-stories-fairfax-va') AND season=2026;

-- the-nutcracker-after-midnight-sbdcrc-school-of-dance-winter-woodbridge-va: fix
UPDATE events_v3 SET venue_id='VEN-va-gar-field-senior-high-school-woodbridge' WHERE event_id=(SELECT event_id FROM pages WHERE slug='the-nutcracker-after-midnight-sbdcrc-school-of-dance-winter-woodbridge-va');
UPDATE page_detail SET venue='Gar-Field Senior High School', street='14000 Smoketown Rd', locality='Woodbridge', postal='22192' WHERE slug='the-nutcracker-after-midnight-sbdcrc-school-of-dance-winter-woodbridge-va';
UPDATE editions SET source_url='https://occoquandistrict.net/event/sbdcrc-school-of-dances-the-nutcracker-after-midnight/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='the-nutcracker-after-midnight-sbdcrc-school-of-dance-winter-woodbridge-va') AND season=2026;
UPDATE editions SET start_date='2026-12-19', end_date='2026-12-19' WHERE event_id=(SELECT event_id FROM pages WHERE slug='the-nutcracker-after-midnight-sbdcrc-school-of-dance-winter-woodbridge-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-19', end_date='2026-12-19' WHERE slug='the-nutcracker-after-midnight-sbdcrc-school-of-dance-winter-woodbridge-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','15:30','17:30' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='the-nutcracker-after-midnight-sbdcrc-school-of-dance-winter-woodbridge-va') AND season=2026;

-- bright-nights-at-cameron-run-alexandria-va: fix (venue and street were empty)
UPDATE events_v3 SET venue_id='VEN-va-cameron-run-regional-park-alexandria' WHERE event_id=(SELECT event_id FROM pages WHERE slug='bright-nights-at-cameron-run-alexandria-va');
UPDATE page_detail SET venue='Cameron Run Regional Park', street='4001 Eisenhower Ave', locality='Alexandria', postal='22304' WHERE slug='bright-nights-at-cameron-run-alexandria-va';
UPDATE editions SET source_url='https://www.novaparks.com/events/bright-nights' WHERE event_id=(SELECT event_id FROM pages WHERE slug='bright-nights-at-cameron-run-alexandria-va') AND season=2026;

-- craft-and-wrap-elves-workshop-chesapeake-va: fix
UPDATE events_v3 SET venue_id='VEN-va-central-library-chesapeake' WHERE event_id=(SELECT event_id FROM pages WHERE slug='craft-and-wrap-elves-workshop-chesapeake-va');
UPDATE page_detail SET venue='Central Library', street='298 Cedar Rd', locality='Chesapeake', postal='23322' WHERE slug='craft-and-wrap-elves-workshop-chesapeake-va';
UPDATE editions SET source_url='https://events.chesapeakelibrary.org/event/17843957' WHERE event_id=(SELECT event_id FROM pages WHERE slug='craft-and-wrap-elves-workshop-chesapeake-va') AND season=2026;
UPDATE editions SET start_date='2026-12-09', end_date='2026-12-09' WHERE event_id=(SELECT event_id FROM pages WHERE slug='craft-and-wrap-elves-workshop-chesapeake-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-09', end_date='2026-12-09' WHERE slug='craft-and-wrap-elves-workshop-chesapeake-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-09','16:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='craft-and-wrap-elves-workshop-chesapeake-va') AND season=2026;

-- holiday-storytime-with-santa-chesapeake-va: fix
UPDATE events_v3 SET venue_id='VEN-va-dr-clarence-v-cuffee-library-chesapeake' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-storytime-with-santa-chesapeake-va');
UPDATE page_detail SET venue='Dr. Clarence V. Cuffee Library', street='2726 Border Rd', locality='Chesapeake', postal='23324' WHERE slug='holiday-storytime-with-santa-chesapeake-va';
UPDATE editions SET source_url='https://events.chesapeakelibrary.org/event/16885950' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-storytime-with-santa-chesapeake-va') AND season=2026;
UPDATE editions SET start_date='2026-12-10', end_date='2026-12-10' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-storytime-with-santa-chesapeake-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-10', end_date='2026-12-10' WHERE slug='holiday-storytime-with-santa-chesapeake-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-10','10:15',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-storytime-with-santa-chesapeake-va') AND season=2026;

-- steam-team-nature-detectives-build-a-reindeer-habitat-chesapeake-va: fix
UPDATE events_v3 SET venue_id='VEN-va-greenbrier-library-chesapeake' WHERE event_id=(SELECT event_id FROM pages WHERE slug='steam-team-nature-detectives-build-a-reindeer-habitat-chesapeake-va');
UPDATE page_detail SET venue='Greenbrier Library', street='1214 Volvo Pkwy', locality='Chesapeake', postal='23320' WHERE slug='steam-team-nature-detectives-build-a-reindeer-habitat-chesapeake-va';
UPDATE editions SET source_url='https://events.chesapeakelibrary.org/event/17616215' WHERE event_id=(SELECT event_id FROM pages WHERE slug='steam-team-nature-detectives-build-a-reindeer-habitat-chesapeake-va') AND season=2026;
UPDATE editions SET start_date='2026-12-10', end_date='2026-12-10' WHERE event_id=(SELECT event_id FROM pages WHERE slug='steam-team-nature-detectives-build-a-reindeer-habitat-chesapeake-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-10', end_date='2026-12-10' WHERE slug='steam-team-nature-detectives-build-a-reindeer-habitat-chesapeake-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-10','16:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='steam-team-nature-detectives-build-a-reindeer-habitat-chesapeake-va') AND season=2026;

-- christmas-around-the-world-holiday-traditions-from-near-and-far-chesapeake-va: fix
UPDATE events_v3 SET venue_id='VEN-va-dr-clarence-v-cuffee-library-chesapeake' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-around-the-world-holiday-traditions-from-near-and-far-chesapeake-va');
UPDATE page_detail SET venue='Dr. Clarence V. Cuffee Library', street='2726 Border Rd', locality='Chesapeake', postal='23324' WHERE slug='christmas-around-the-world-holiday-traditions-from-near-and-far-chesapeake-va';
UPDATE editions SET source_url='https://events.chesapeakelibrary.org/event/17347428' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-around-the-world-holiday-traditions-from-near-and-far-chesapeake-va') AND season=2026;
UPDATE editions SET start_date='2026-12-16', end_date='2026-12-16' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-around-the-world-holiday-traditions-from-near-and-far-chesapeake-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-16', end_date='2026-12-16' WHERE slug='christmas-around-the-world-holiday-traditions-from-near-and-far-chesapeake-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-16','15:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-around-the-world-holiday-traditions-from-near-and-far-chesapeake-va') AND season=2026;

-- tween-scene-holiday-gift-lab-chesapeake-va: fix
UPDATE events_v3 SET venue_id='VEN-va-greenbrier-library-chesapeake' WHERE event_id=(SELECT event_id FROM pages WHERE slug='tween-scene-holiday-gift-lab-chesapeake-va');
UPDATE page_detail SET venue='Greenbrier Library', street='1214 Volvo Pkwy', locality='Chesapeake', postal='23320' WHERE slug='tween-scene-holiday-gift-lab-chesapeake-va';
UPDATE editions SET source_url='https://events.chesapeakelibrary.org/event/17618507' WHERE event_id=(SELECT event_id FROM pages WHERE slug='tween-scene-holiday-gift-lab-chesapeake-va') AND season=2026;
UPDATE editions SET start_date='2026-12-16', end_date='2026-12-16' WHERE event_id=(SELECT event_id FROM pages WHERE slug='tween-scene-holiday-gift-lab-chesapeake-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-16', end_date='2026-12-16' WHERE slug='tween-scene-holiday-gift-lab-chesapeake-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-16','16:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='tween-scene-holiday-gift-lab-chesapeake-va') AND season=2026;

-- dinner-and-a-story-soup-and-gingerbread-suffolk-va: fix
UPDATE events_v3 SET venue_id='VEN-va-downtown-suffolk-library-suffolk' WHERE event_id=(SELECT event_id FROM pages WHERE slug='dinner-and-a-story-soup-and-gingerbread-suffolk-va');
UPDATE page_detail SET venue='Downtown Suffolk Library', street='325 W Washington St', locality='Suffolk', postal='23434' WHERE slug='dinner-and-a-story-soup-and-gingerbread-suffolk-va';
UPDATE editions SET source_url='https://suffolkpubliclibrary.libcal.com/event/16894186' WHERE event_id=(SELECT event_id FROM pages WHERE slug='dinner-and-a-story-soup-and-gingerbread-suffolk-va') AND season=2026;
UPDATE editions SET start_date='2026-12-10', end_date='2026-12-10' WHERE event_id=(SELECT event_id FROM pages WHERE slug='dinner-and-a-story-soup-and-gingerbread-suffolk-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-10', end_date='2026-12-10' WHERE slug='dinner-and-a-story-soup-and-gingerbread-suffolk-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-10','18:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='dinner-and-a-story-soup-and-gingerbread-suffolk-va') AND season=2026;

-- downtown-librarys-frosty-fest-suffolk-va: fix (name and venue were empty)
UPDATE events_v3 SET venue_id='VEN-va-downtown-suffolk-library-suffolk' WHERE event_id=(SELECT event_id FROM pages WHERE slug='downtown-librarys-frosty-fest-suffolk-va');
UPDATE page_detail SET venue='Downtown Suffolk Library', street='325 W Washington St', locality='Suffolk', postal='23434' WHERE slug='downtown-librarys-frosty-fest-suffolk-va';
UPDATE editions SET source_url='https://suffolkpubliclibrary.libcal.com/event/17058981' WHERE event_id=(SELECT event_id FROM pages WHERE slug='downtown-librarys-frosty-fest-suffolk-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='downtown-librarys-frosty-fest-suffolk-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='downtown-librarys-frosty-fest-suffolk-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','14:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='downtown-librarys-frosty-fest-suffolk-va') AND season=2026;

-- 3d-pen-gingerbread-houses-williamsburg-va: fix
UPDATE events_v3 SET venue_id='VEN-va-williamsburg-library-williamsburg' WHERE event_id=(SELECT event_id FROM pages WHERE slug='3d-pen-gingerbread-houses-williamsburg-va');
UPDATE page_detail SET venue='Williamsburg Library', street='515 Scotland St', locality='Williamsburg', postal='23185' WHERE slug='3d-pen-gingerbread-houses-williamsburg-va';
UPDATE editions SET source_url='https://libcal.wrl.org/event/17855405' WHERE event_id=(SELECT event_id FROM pages WHERE slug='3d-pen-gingerbread-houses-williamsburg-va') AND season=2026;
UPDATE editions SET start_date='2026-12-11', end_date='2026-12-11' WHERE event_id=(SELECT event_id FROM pages WHERE slug='3d-pen-gingerbread-houses-williamsburg-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-11', end_date='2026-12-11' WHERE slug='3d-pen-gingerbread-houses-williamsburg-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='3d-pen-gingerbread-houses-williamsburg-va') AND season=2026;

-- twas-the-night-before-christmas-exhibit-and-craft-williamsburg-va: fix
UPDATE events_v3 SET venue_id='VEN-va-stryker-center-williamsburg' WHERE event_id=(SELECT event_id FROM pages WHERE slug='twas-the-night-before-christmas-exhibit-and-craft-williamsburg-va');
UPDATE page_detail SET venue='Stryker Center', street='412 N Boundary St', locality='Williamsburg', postal='23185' WHERE slug='twas-the-night-before-christmas-exhibit-and-craft-williamsburg-va';
UPDATE editions SET source_url='https://libcal.wrl.org/event/17823494' WHERE event_id=(SELECT event_id FROM pages WHERE slug='twas-the-night-before-christmas-exhibit-and-craft-williamsburg-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='twas-the-night-before-christmas-exhibit-and-craft-williamsburg-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='twas-the-night-before-christmas-exhibit-and-craft-williamsburg-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='twas-the-night-before-christmas-exhibit-and-craft-williamsburg-va') AND season=2026;

-- christmas-town-at-busch-gardens-williamsburg-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-busch-gardens-williamsburg-williamsburg' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-town-at-busch-gardens-williamsburg-va');
UPDATE page_detail SET venue='Busch Gardens Williamsburg', street='1 Busch Gardens Blvd', locality='Williamsburg', postal='23185' WHERE slug='christmas-town-at-busch-gardens-williamsburg-va';
UPDATE editions SET source_url='https://buschgardens.com/williamsburg/park-info/theme-park-hours/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-town-at-busch-gardens-williamsburg-va') AND season=2026;
UPDATE editions SET start_date='2026-11-26', end_date='2027-01-03' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-town-at-busch-gardens-williamsburg-va') AND season=2026;
UPDATE page_detail SET first_date='2026-11-26', end_date='2027-01-03' WHERE slug='christmas-town-at-busch-gardens-williamsburg-va';

-- celebration-in-lights-newport-news-va: fix (add hours and prices)
UPDATE events_v3 SET venue_id='VEN-va-newport-news-park-newport-news' WHERE event_id=(SELECT event_id FROM pages WHERE slug='celebration-in-lights-newport-news-va');
UPDATE page_detail SET venue='Newport News Park', street='13560 Jefferson Ave', locality='Newport News', postal='23603' WHERE slug='celebration-in-lights-newport-news-va';
UPDATE editions SET source_url='https://nnparksandrec.org/event/celebration-in-lights/2026-11-26/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='celebration-in-lights-newport-news-va') AND season=2026;
UPDATE editions SET start_date='2026-11-26', end_date='2027-01-01' WHERE event_id=(SELECT event_id FROM pages WHERE slug='celebration-in-lights-newport-news-va') AND season=2026;
UPDATE page_detail SET first_date='2026-11-26', end_date='2027-01-01' WHERE slug='celebration-in-lights-newport-news-va';
UPDATE editions SET is_free=0, price_text='cars $15 Mon-Thu, $20 Fri-Sun; $12 advance car tickets at the Newport News Visitor Center' WHERE event_id=(SELECT event_id FROM pages WHERE slug='celebration-in-lights-newport-news-va') AND season=2026;

-- grand-illumination-at-colonial-williamsburg-va: fix (three Saturdays, 5-7 pm, fireworks at the Governor's Palace and the Capitol; not a Dec 5-19 run)
UPDATE events_v3 SET venue_id='VEN-va-colonial-williamsburg-visitor-center-williamsburg' WHERE event_id=(SELECT event_id FROM pages WHERE slug='grand-illumination-at-colonial-williamsburg-va');
UPDATE page_detail SET venue='Colonial Williamsburg Visitor Center', street='101 Visitor Center Dr', locality='Williamsburg', postal='23185' WHERE slug='grand-illumination-at-colonial-williamsburg-va';
UPDATE editions SET source_url='https://www.colonialwilliamsburg.org/visit/through-the-seasons/grand-illumination/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='grand-illumination-at-colonial-williamsburg-va') AND season=2026;
UPDATE editions SET start_date='2026-12-05', end_date='2026-12-19' WHERE event_id=(SELECT event_id FROM pages WHERE slug='grand-illumination-at-colonial-williamsburg-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-05', end_date='2026-12-19' WHERE slug='grand-illumination-at-colonial-williamsburg-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-05','17:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='grand-illumination-at-colonial-williamsburg-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','17:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='grand-illumination-at-colonial-williamsburg-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','17:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='grand-illumination-at-colonial-williamsburg-va') AND season=2026;

-- festival-of-lights-at-sleepy-hole-park-suffolk-va: fix
UPDATE events_v3 SET venue_id='VEN-va-sleepy-hole-park-suffolk' WHERE event_id=(SELECT event_id FROM pages WHERE slug='festival-of-lights-at-sleepy-hole-park-suffolk-va');
UPDATE page_detail SET venue='Sleepy Hole Park', street='4616 Sleepy Hole Rd', locality='Suffolk', postal='23435' WHERE slug='festival-of-lights-at-sleepy-hole-park-suffolk-va';
UPDATE editions SET source_url='https://www.visitsuffolkva.com/events/festival-of-lights-3/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='festival-of-lights-at-sleepy-hole-park-suffolk-va') AND season=2026;
UPDATE editions SET start_date='2026-11-27', end_date='2026-12-30' WHERE event_id=(SELECT event_id FROM pages WHERE slug='festival-of-lights-at-sleepy-hole-park-suffolk-va') AND season=2026;
UPDATE page_detail SET first_date='2026-11-27', end_date='2026-12-30' WHERE slug='festival-of-lights-at-sleepy-hole-park-suffolk-va';
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='festival-of-lights-at-sleepy-hole-park-suffolk-va') AND season=2026;

-- williamsburg-christmas-market-on-court-street-va: fix
UPDATE events_v3 SET venue_id='VEN-va-williamsburg-christmas-market-williamsburg' WHERE event_id=(SELECT event_id FROM pages WHERE slug='williamsburg-christmas-market-on-court-street-va');
UPDATE page_detail SET venue='Williamsburg Christmas Market', street='320 W Court St', locality='Williamsburg', postal='23185' WHERE slug='williamsburg-christmas-market-on-court-street-va';
UPDATE editions SET source_url='https://www.culture-fix.org/christmasmarket' WHERE event_id=(SELECT event_id FROM pages WHERE slug='williamsburg-christmas-market-on-court-street-va') AND season=2026;
UPDATE editions SET start_date='2026-12-10', end_date='2026-12-20' WHERE event_id=(SELECT event_id FROM pages WHERE slug='williamsburg-christmas-market-on-court-street-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-10', end_date='2026-12-20' WHERE slug='williamsburg-christmas-market-on-court-street-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-10','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='williamsburg-christmas-market-on-court-street-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='williamsburg-christmas-market-on-court-street-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='williamsburg-christmas-market-on-court-street-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='williamsburg-christmas-market-on-court-street-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-17','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='williamsburg-christmas-market-on-court-street-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-18','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='williamsburg-christmas-market-on-court-street-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='williamsburg-christmas-market-on-court-street-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-20','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='williamsburg-christmas-market-on-court-street-va') AND season=2026;
UPDATE editions SET is_free=0, price_text='Thursdays free; one-time $6 fee Fri-Sun; 18 and under free' WHERE event_id=(SELECT event_id FROM pages WHERE slug='williamsburg-christmas-market-on-court-street-va') AND season=2026;

-- snow-wonders-at-the-childrens-museum-of-virginia-portsmouth-va: fix (Saturdays, 6-6:30 pm (falling snow outside); museum tickets needed to go inside)
UPDATE events_v3 SET venue_id='VEN-va-children-s-museum-of-virginia-portsmouth' WHERE event_id=(SELECT event_id FROM pages WHERE slug='snow-wonders-at-the-childrens-museum-of-virginia-portsmouth-va');
UPDATE page_detail SET venue='Children''s Museum of Virginia', street='221 High St', locality='Portsmouth', postal='23704' WHERE slug='snow-wonders-at-the-childrens-museum-of-virginia-portsmouth-va';
UPDATE editions SET source_url='https://childrensmuseumvirginia.com/events/49636' WHERE event_id=(SELECT event_id FROM pages WHERE slug='snow-wonders-at-the-childrens-museum-of-virginia-portsmouth-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-19' WHERE event_id=(SELECT event_id FROM pages WHERE slug='snow-wonders-at-the-childrens-museum-of-virginia-portsmouth-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-19' WHERE slug='snow-wonders-at-the-childrens-museum-of-virginia-portsmouth-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','18:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='snow-wonders-at-the-childrens-museum-of-virginia-portsmouth-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','18:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='snow-wonders-at-the-childrens-museum-of-virginia-portsmouth-va') AND season=2026;

-- winter-wonderland-at-portsmouth-art-and-cultural-center-va: fix
UPDATE events_v3 SET venue_id='VEN-va-portsmouth-art-and-cultural-center-portsmouth' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-wonderland-at-portsmouth-art-and-cultural-center-va');
UPDATE page_detail SET venue='Portsmouth Art and Cultural Center', street='400 High St', locality='Portsmouth', postal='23704' WHERE slug='winter-wonderland-at-portsmouth-art-and-cultural-center-va';
UPDATE editions SET source_url='https://www.portsmouthartcenter.com/events/49671' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-wonderland-at-portsmouth-art-and-cultural-center-va') AND season=2026;
UPDATE editions SET start_date='2026-11-20', end_date='2026-12-31' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-wonderland-at-portsmouth-art-and-cultural-center-va') AND season=2026;
UPDATE page_detail SET first_date='2026-11-20', end_date='2026-12-31' WHERE slug='winter-wonderland-at-portsmouth-art-and-cultural-center-va';
UPDATE editions SET is_free=0, price_text='$1; under 2 free' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-wonderland-at-portsmouth-art-and-cultural-center-va') AND season=2026;

-- winter-whimsy-at-the-hampton-carousel-va: fix (hours from the carousel's 2026 event; season end date not stated)
UPDATE events_v3 SET venue_id='VEN-va-hampton-carousel-hampton' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-whimsy-at-the-hampton-carousel-va');
UPDATE page_detail SET venue='Hampton Carousel', street='602 Settlers Landing Rd', locality='Hampton', postal='23669' WHERE slug='winter-whimsy-at-the-hampton-carousel-va';
UPDATE editions SET source_url='https://www.facebook.com/events/hampton-carousel/winter-whimsy-at-the-hampton-carousel/1170578465415809/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-whimsy-at-the-hampton-carousel-va') AND season=2026;

-- lights-at-the-fountain-newport-news-va: fix (address was empty)
UPDATE events_v3 SET venue_id='VEN-va-city-center-at-oyster-point-newport-news' WHERE event_id=(SELECT event_id FROM pages WHERE slug='lights-at-the-fountain-newport-news-va');
UPDATE page_detail SET venue='City Center at Oyster Point', street='701 Town Center Dr', locality='Newport News', postal='23606' WHERE slug='lights-at-the-fountain-newport-news-va';
UPDATE editions SET source_url='https://nnparksandrec.org/event/lights-at-the-fountain/2026-12-06/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='lights-at-the-fountain-newport-news-va') AND season=2026;
UPDATE editions SET start_date='2026-12-06', end_date='2027-01-01' WHERE event_id=(SELECT event_id FROM pages WHERE slug='lights-at-the-fountain-newport-news-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-06', end_date='2027-01-01' WHERE slug='lights-at-the-fountain-newport-news-va';
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='lights-at-the-fountain-newport-news-va') AND season=2026;

-- lighted-boat-parade-and-santas-boathouse-hampton-va: fix
UPDATE events_v3 SET venue_id='VEN-va-hampton-maritime-center-hampton' WHERE event_id=(SELECT event_id FROM pages WHERE slug='lighted-boat-parade-and-santas-boathouse-hampton-va');
UPDATE page_detail SET venue='Hampton Maritime Center', street='710 Settlers Landing Rd', locality='Hampton', postal='23669' WHERE slug='lighted-boat-parade-and-santas-boathouse-hampton-va';
UPDATE editions SET source_url='https://www.downtownhampton.com/lightedboatparade' WHERE event_id=(SELECT event_id FROM pages WHERE slug='lighted-boat-parade-and-santas-boathouse-hampton-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='lighted-boat-parade-and-santas-boathouse-hampton-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='lighted-boat-parade-and-santas-boathouse-hampton-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','18:00','19:30' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='lighted-boat-parade-and-santas-boathouse-hampton-va') AND season=2026;

-- disney-on-ice-presents-magic-in-the-stars-at-hampton-coliseum-va: fix (name, venue and times were empty)
UPDATE events_v3 SET venue_id='VEN-va-hampton-coliseum-hampton' WHERE event_id=(SELECT event_id FROM pages WHERE slug='disney-on-ice-presents-magic-in-the-stars-at-hampton-coliseum-va');
UPDATE page_detail SET venue='Hampton Coliseum', street='1000 Coliseum Dr', locality='Hampton', postal='23666' WHERE slug='disney-on-ice-presents-magic-in-the-stars-at-hampton-coliseum-va';
UPDATE editions SET source_url='https://www.hamptoncoliseum.org/events/detail/disney-on-ice-2' WHERE event_id=(SELECT event_id FROM pages WHERE slug='disney-on-ice-presents-magic-in-the-stars-at-hampton-coliseum-va') AND season=2026;
UPDATE editions SET start_date='2026-12-10', end_date='2026-12-13' WHERE event_id=(SELECT event_id FROM pages WHERE slug='disney-on-ice-presents-magic-in-the-stars-at-hampton-coliseum-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-10', end_date='2026-12-13' WHERE slug='disney-on-ice-presents-magic-in-the-stars-at-hampton-coliseum-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-10','19:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='disney-on-ice-presents-magic-in-the-stars-at-hampton-coliseum-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','19:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='disney-on-ice-presents-magic-in-the-stars-at-hampton-coliseum-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='disney-on-ice-presents-magic-in-the-stars-at-hampton-coliseum-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','15:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='disney-on-ice-presents-magic-in-the-stars-at-hampton-coliseum-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','19:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='disney-on-ice-presents-magic-in-the-stars-at-hampton-coliseum-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','11:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='disney-on-ice-presents-magic-in-the-stars-at-hampton-coliseum-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','15:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='disney-on-ice-presents-magic-in-the-stars-at-hampton-coliseum-va') AND season=2026;

-- german-christmas-market-weihnachtsmarkt-newport-news-va: fix
UPDATE events_v3 SET venue_id='VEN-va-city-center-at-oyster-point-newport-news' WHERE event_id=(SELECT event_id FROM pages WHERE slug='german-christmas-market-weihnachtsmarkt-newport-news-va');
UPDATE page_detail SET venue='City Center at Oyster Point', street='701 Town Center Dr', locality='Newport News', postal='23606' WHERE slug='german-christmas-market-weihnachtsmarkt-newport-news-va';
UPDATE editions SET source_url='https://www.sistercities-nn.com/german-market.html' WHERE event_id=(SELECT event_id FROM pages WHERE slug='german-christmas-market-weihnachtsmarkt-newport-news-va') AND season=2026;
UPDATE editions SET start_date='2026-12-11', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='german-christmas-market-weihnachtsmarkt-newport-news-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-11', end_date='2026-12-12' WHERE slug='german-christmas-market-weihnachtsmarkt-newport-news-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','15:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='german-christmas-market-weihnachtsmarkt-newport-news-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','15:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='german-christmas-market-weihnachtsmarkt-newport-news-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='german-christmas-market-weihnachtsmarkt-newport-news-va') AND season=2026;

-- holiday-frost-polar-express-experience-newport-news-va: fix
UPDATE events_v3 SET venue_id='VEN-va-downing-gross-cultural-arts-center-newport-news' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-frost-polar-express-experience-newport-news-va');
UPDATE page_detail SET venue='Downing-Gross Cultural Arts Center', street='2410 Wickham Ave', locality='Newport News', postal='23607' WHERE slug='holiday-frost-polar-express-experience-newport-news-va';
UPDATE editions SET source_url='https://nnparksandrec.org/event/holiday-frost-3/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-frost-polar-express-experience-newport-news-va') AND season=2026;
UPDATE editions SET start_date='2026-12-11', end_date='2026-12-11' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-frost-polar-express-experience-newport-news-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-11', end_date='2026-12-11' WHERE slug='holiday-frost-polar-express-experience-newport-news-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-11','17:00','20:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-frost-polar-express-experience-newport-news-va') AND season=2026;

-- let-it-glow-newport-news-va: fix
UPDATE events_v3 SET venue_id='VEN-va-newport-news-opportunity-center-newport-news' WHERE event_id=(SELECT event_id FROM pages WHERE slug='let-it-glow-newport-news-va');
UPDATE page_detail SET venue='Newport News Opportunity Center', street='550 30th St', locality='Newport News', postal='23607' WHERE slug='let-it-glow-newport-news-va';
UPDATE editions SET source_url='https://nnparksandrec.org/event/let-it-glow/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='let-it-glow-newport-news-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='let-it-glow-newport-news-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='let-it-glow-newport-news-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','17:00','21:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='let-it-glow-newport-news-va') AND season=2026;

-- winter-nature-nights-at-virginia-living-museum-newport-news-va: fix
UPDATE events_v3 SET venue_id='VEN-va-virginia-living-museum-newport-news' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-nature-nights-at-virginia-living-museum-newport-news-va');
UPDATE page_detail SET venue='Virginia Living Museum', street='524 J Clyde Morris Blvd', locality='Newport News', postal='23601' WHERE slug='winter-nature-nights-at-virginia-living-museum-newport-news-va';
UPDATE editions SET source_url='https://thevlm.org/winter-nature-nights/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-nature-nights-at-virginia-living-museum-newport-news-va') AND season=2026;
UPDATE editions SET start_date='2026-12-18', end_date='2026-12-23' WHERE event_id=(SELECT event_id FROM pages WHERE slug='winter-nature-nights-at-virginia-living-museum-newport-news-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-18', end_date='2026-12-23' WHERE slug='winter-nature-nights-at-virginia-living-museum-newport-news-va';

-- holiday-wonder-walk-on-the-water-walk-trail-at-coliseum-central-hampton-va: fix (name, venue and dates were empty; nightly Dec 19 to 24)
UPDATE events_v3 SET venue_id='VEN-va-water-walk-trail-behind-hampton-coliseum-hampton' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-wonder-walk-on-the-water-walk-trail-at-coliseum-central-hampton-va');
UPDATE page_detail SET venue='Water Walk Trail behind Hampton Coliseum', street='1000 Coliseum Dr', locality='Hampton', postal='23666' WHERE slug='holiday-wonder-walk-on-the-water-walk-trail-at-coliseum-central-hampton-va';
UPDATE editions SET source_url='https://www.hampton.gov/3812/Wonder-Walk' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-wonder-walk-on-the-water-walk-trail-at-coliseum-central-hampton-va') AND season=2026;
UPDATE editions SET start_date='2026-12-19', end_date='2026-12-24' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-wonder-walk-on-the-water-walk-trail-at-coliseum-central-hampton-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-19', end_date='2026-12-24' WHERE slug='holiday-wonder-walk-on-the-water-walk-trail-at-coliseum-central-hampton-va';

-- deck-the-hall-and-fa-la-la-land-chesapeake-va: fix (runs nightly Nov 26 to Jan 2, not Dec 12 to 19; Fa La La Land night Dec 12 from 4 pm)
UPDATE events_v3 SET venue_id='VEN-va-chesapeake-city-hall-chesapeake' WHERE event_id=(SELECT event_id FROM pages WHERE slug='deck-the-hall-and-fa-la-la-land-chesapeake-va');
UPDATE page_detail SET venue='Chesapeake City Hall', street='306 Cedar Rd', locality='Chesapeake', postal='23322' WHERE slug='deck-the-hall-and-fa-la-la-land-chesapeake-va';
UPDATE editions SET source_url='https://www.cityofchesapeake.net/809/Deck-the-Hall-Fa-La-La-Land' WHERE event_id=(SELECT event_id FROM pages WHERE slug='deck-the-hall-and-fa-la-la-land-chesapeake-va') AND season=2026;
UPDATE editions SET start_date='2026-11-26', end_date='2027-01-02' WHERE event_id=(SELECT event_id FROM pages WHERE slug='deck-the-hall-and-fa-la-la-land-chesapeake-va') AND season=2026;
UPDATE page_detail SET first_date='2026-11-26', end_date='2027-01-02' WHERE slug='deck-the-hall-and-fa-la-la-land-chesapeake-va';

-- pjs-and-pancakes-with-the-grinch-hampton-va: fix (add time, price and address)
UPDATE events_v3 SET venue_id='VEN-va-virginia-air-and-space-science-center-hampton' WHERE event_id=(SELECT event_id FROM pages WHERE slug='pjs-and-pancakes-with-the-grinch-hampton-va');
UPDATE page_detail SET venue='Virginia Air and Space Science Center', street='600 Settlers Landing Rd', locality='Hampton', postal='23669' WHERE slug='pjs-and-pancakes-with-the-grinch-hampton-va';
UPDATE editions SET source_url='https://sales.vasc.org/Performance.aspx?pid=39209' WHERE event_id=(SELECT event_id FROM pages WHERE slug='pjs-and-pancakes-with-the-grinch-hampton-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='pjs-and-pancakes-with-the-grinch-hampton-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='pjs-and-pancakes-with-the-grinch-hampton-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','08:00','10:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='pjs-and-pancakes-with-the-grinch-hampton-va') AND season=2026;
UPDATE editions SET is_free=0, price_text='$25; members $20' WHERE event_id=(SELECT event_id FROM pages WHERE slug='pjs-and-pancakes-with-the-grinch-hampton-va') AND season=2026;

-- breakfast-with-santa-yorktown-va: fix
UPDATE events_v3 SET venue_id='VEN-va-riverwalk-restaurant-yorktown' WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-santa-yorktown-va');
UPDATE page_detail SET venue='Riverwalk Restaurant', street='331 Water St', locality='Yorktown', postal='23690' WHERE slug='breakfast-with-santa-yorktown-va';
UPDATE editions SET source_url='https://visityorktown.org/976/Holidays-2026' WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-santa-yorktown-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-santa-yorktown-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='breakfast-with-santa-yorktown-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','08:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-santa-yorktown-va') AND season=2026;

-- yorktown-market-days-mistletoe-market-and-toyland-parade-va: fix
UPDATE events_v3 SET venue_id='VEN-va-riverwalk-landing-yorktown' WHERE event_id=(SELECT event_id FROM pages WHERE slug='yorktown-market-days-mistletoe-market-and-toyland-parade-va');
UPDATE page_detail SET venue='Riverwalk Landing', street='331 Water St', locality='Yorktown', postal='23690' WHERE slug='yorktown-market-days-mistletoe-market-and-toyland-parade-va';
UPDATE editions SET source_url='https://www.yorkcounty.gov/m/newsflash/Home/Detail/5063' WHERE event_id=(SELECT event_id FROM pages WHERE slug='yorktown-market-days-mistletoe-market-and-toyland-parade-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='yorktown-market-days-mistletoe-market-and-toyland-parade-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='yorktown-market-days-mistletoe-market-and-toyland-parade-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','09:00','15:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='yorktown-market-days-mistletoe-market-and-toyland-parade-va') AND season=2026;

-- family-day-winter-traditions-at-american-revolution-museum-at-yorktown-va: fix
UPDATE events_v3 SET venue_id='VEN-va-american-revolution-museum-at-yorktown-yorktown' WHERE event_id=(SELECT event_id FROM pages WHERE slug='family-day-winter-traditions-at-american-revolution-museum-at-yorktown-va');
UPDATE page_detail SET venue='American Revolution Museum at Yorktown', street='200 Water St', locality='Yorktown', postal='23690' WHERE slug='family-day-winter-traditions-at-american-revolution-museum-at-yorktown-va';
UPDATE editions SET source_url='https://www.jyfmuseums.org/events/programs-activities/family-days-winter-traditions' WHERE event_id=(SELECT event_id FROM pages WHERE slug='family-day-winter-traditions-at-american-revolution-museum-at-yorktown-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='family-day-winter-traditions-at-american-revolution-museum-at-yorktown-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='family-day-winter-traditions-at-american-revolution-museum-at-yorktown-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','10:00','15:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='family-day-winter-traditions-at-american-revolution-museum-at-yorktown-va') AND season=2026;

-- smithfield-christmas-parade-va: fix
UPDATE events_v3 SET venue_id='VEN-va-downtown-smithfield-smithfield' WHERE event_id=(SELECT event_id FROM pages WHERE slug='smithfield-christmas-parade-va');
UPDATE page_detail SET venue='Downtown Smithfield', street='319 Main St', locality='Smithfield', postal='23430' WHERE slug='smithfield-christmas-parade-va';
UPDATE editions SET source_url='https://www.genuinesmithfieldva.com/events/christmas-parade/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='smithfield-christmas-parade-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='smithfield-christmas-parade-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='smithfield-christmas-parade-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','10:30','12:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='smithfield-christmas-parade-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='smithfield-christmas-parade-va') AND season=2026;

-- suffolk-holiday-parade-va: fix
UPDATE events_v3 SET venue_id='VEN-va-downtown-suffolk-n-main-st-at-w-washington-st-suffolk' WHERE event_id=(SELECT event_id FROM pages WHERE slug='suffolk-holiday-parade-va');
UPDATE page_detail SET venue='Downtown Suffolk (N Main St at W Washington St)', street='N Main St', locality='Suffolk', postal='23434' WHERE slug='suffolk-holiday-parade-va';
UPDATE editions SET source_url='https://www.visitsuffolkva.com/events/suffolk-holiday-parade/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='suffolk-holiday-parade-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='suffolk-holiday-parade-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='suffolk-holiday-parade-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','19:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='suffolk-holiday-parade-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='suffolk-holiday-parade-va') AND season=2026;

-- olde-towne-holiday-music-festival-portsmouth-va: fix (name, venue and time were empty)
UPDATE events_v3 SET venue_id='VEN-va-olde-towne-portsmouth-portsmouth' WHERE event_id=(SELECT event_id FROM pages WHERE slug='olde-towne-holiday-music-festival-portsmouth-va');
UPDATE page_detail SET venue='Olde Towne Portsmouth', street='400 High St', locality='Portsmouth', postal='23704' WHERE slug='olde-towne-holiday-music-festival-portsmouth-va';
UPDATE editions SET source_url='https://www.portsmouthva.gov/olde-towne-holiday-music-festival' WHERE event_id=(SELECT event_id FROM pages WHERE slug='olde-towne-holiday-music-festival-portsmouth-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='olde-towne-holiday-music-festival-portsmouth-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='olde-towne-holiday-music-festival-portsmouth-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','11:00','15:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='olde-towne-holiday-music-festival-portsmouth-va') AND season=2026;

-- breakfast-with-santa-suffolk-va: fix
UPDATE events_v3 SET venue_id='VEN-va-suffolk-center-for-cultural-arts-suffolk' WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-santa-suffolk-va');
UPDATE page_detail SET venue='Suffolk Center for Cultural Arts', street='110 W Finney Ave', locality='Suffolk', postal='23434' WHERE slug='breakfast-with-santa-suffolk-va';
UPDATE editions SET source_url='https://suffolkcenter.org/performances_events/breakfast-with-santa/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-santa-suffolk-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-santa-suffolk-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='breakfast-with-santa-suffolk-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','08:00','10:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-santa-suffolk-va') AND season=2026;
UPDATE editions SET is_free=0, price_text='$12 to $17' WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-santa-suffolk-va') AND season=2026;

-- franklin-holiday-happening-va: fix
UPDATE events_v3 SET venue_id='VEN-va-franklin-baptist-church-franklin' WHERE event_id=(SELECT event_id FROM pages WHERE slug='franklin-holiday-happening-va');
UPDATE page_detail SET venue='Franklin Baptist Church', street='208 N High St', locality='Franklin', postal='23851' WHERE slug='franklin-holiday-happening-va';
UPDATE editions SET source_url='https://visitfranklinsouthamptonva.com/event/franklin-holiday-happening/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='franklin-holiday-happening-va') AND season=2026;
UPDATE editions SET start_date='2026-12-15', end_date='2026-12-15' WHERE event_id=(SELECT event_id FROM pages WHERE slug='franklin-holiday-happening-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-15', end_date='2026-12-15' WHERE slug='franklin-holiday-happening-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-15','19:00','21:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='franklin-holiday-happening-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='franklin-holiday-happening-va') AND season=2026;

-- holiday-brass-concert-by-the-virginia-symphony-orchestra-at-chesapeake-va: fix (name, venue and time were empty; conference center address to confirm)
UPDATE events_v3 SET venue_id='VEN-va-chesapeake-conference-center-chesapeake' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-brass-concert-by-the-virginia-symphony-orchestra-at-chesapeake-va');
UPDATE page_detail SET venue='Chesapeake Conference Center', street='700 Conference Center Dr', locality='Chesapeake', postal='23320' WHERE slug='holiday-brass-concert-by-the-virginia-symphony-orchestra-at-chesapeake-va';
UPDATE editions SET source_url='https://www.cityofchesapeake.net/CivicAlerts.aspx?AID=802' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-brass-concert-by-the-virginia-symphony-orchestra-at-chesapeake-va') AND season=2026;
UPDATE editions SET start_date='2026-12-10', end_date='2026-12-10' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-brass-concert-by-the-virginia-symphony-orchestra-at-chesapeake-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-10', end_date='2026-12-10' WHERE slug='holiday-brass-concert-by-the-virginia-symphony-orchestra-at-chesapeake-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-10','19:00','21:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-brass-concert-by-the-virginia-symphony-orchestra-at-chesapeake-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-brass-concert-by-the-virginia-symphony-orchestra-at-chesapeake-va') AND season=2026;

-- hampton-roads-philharmonic-winter-classics-and-holiday-favorites-va: fix (name, venue and time were empty; child price only at the box office)
UPDATE events_v3 SET venue_id='VEN-va-the-american-theatre-hampton' WHERE event_id=(SELECT event_id FROM pages WHERE slug='hampton-roads-philharmonic-winter-classics-and-holiday-favorites-va');
UPDATE page_detail SET venue='The American Theatre', street='125 E Mellen St', locality='Hampton', postal='23663' WHERE slug='hampton-roads-philharmonic-winter-classics-and-holiday-favorites-va';
UPDATE editions SET source_url='https://www.hamptonarts.org/events/detail/hampton-roads-philharmonic-holiday-classics-1' WHERE event_id=(SELECT event_id FROM pages WHERE slug='hampton-roads-philharmonic-winter-classics-and-holiday-favorites-va') AND season=2026;
UPDATE editions SET start_date='2026-12-13', end_date='2026-12-13' WHERE event_id=(SELECT event_id FROM pages WHERE slug='hampton-roads-philharmonic-winter-classics-and-holiday-favorites-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-13', end_date='2026-12-13' WHERE slug='hampton-roads-philharmonic-winter-classics-and-holiday-favorites-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','14:30',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='hampton-roads-philharmonic-winter-classics-and-holiday-favorites-va') AND season=2026;

-- cookies-with-the-grinch-at-tabernacle-umc-in-poquoson-va: fix (name, venue and time were empty)
UPDATE events_v3 SET venue_id='VEN-va-tabernacle-umc-poquoson' WHERE event_id=(SELECT event_id FROM pages WHERE slug='cookies-with-the-grinch-at-tabernacle-umc-in-poquoson-va');
UPDATE page_detail SET venue='Tabernacle UMC', street='831 Poquoson Ave', locality='Poquoson', postal='23662' WHERE slug='cookies-with-the-grinch-at-tabernacle-umc-in-poquoson-va';
UPDATE editions SET source_url='https://www.visitpoquoson.com/holiday-events' WHERE event_id=(SELECT event_id FROM pages WHERE slug='cookies-with-the-grinch-at-tabernacle-umc-in-poquoson-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='cookies-with-the-grinch-at-tabernacle-umc-in-poquoson-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='cookies-with-the-grinch-at-tabernacle-umc-in-poquoson-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','12:00','16:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='cookies-with-the-grinch-at-tabernacle-umc-in-poquoson-va') AND season=2026;
UPDATE editions SET is_free=0, price_text='$8 per child over 3' WHERE event_id=(SELECT event_id FROM pages WHERE slug='cookies-with-the-grinch-at-tabernacle-umc-in-poquoson-va') AND season=2026;

-- a-magical-evening-with-singing-santa-and-friends-at-newsoms-united-methodist-va: fix (name, venue and time were empty)
UPDATE events_v3 SET venue_id='VEN-va-newsoms-united-methodist-church-newsoms' WHERE event_id=(SELECT event_id FROM pages WHERE slug='a-magical-evening-with-singing-santa-and-friends-at-newsoms-united-methodist-va');
UPDATE page_detail SET venue='Newsoms United Methodist Church', street='29193 S Main St', locality='Newsoms', postal='23874' WHERE slug='a-magical-evening-with-singing-santa-and-friends-at-newsoms-united-methodist-va';
UPDATE editions SET source_url='https://visitfranklinsouthamptonva.com/event/a-magical-evening-with-singing-santa-friends/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='a-magical-evening-with-singing-santa-and-friends-at-newsoms-united-methodist-va') AND season=2026;
UPDATE editions SET start_date='2026-12-09', end_date='2026-12-09' WHERE event_id=(SELECT event_id FROM pages WHERE slug='a-magical-evening-with-singing-santa-and-friends-at-newsoms-united-methodist-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-09', end_date='2026-12-09' WHERE slug='a-magical-evening-with-singing-santa-and-friends-at-newsoms-united-methodist-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-09','18:00','19:30' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='a-magical-evening-with-singing-santa-and-friends-at-newsoms-united-methodist-va') AND season=2026;
UPDATE editions SET is_free=0, price_text='$20' WHERE event_id=(SELECT event_id FROM pages WHERE slug='a-magical-evening-with-singing-santa-and-friends-at-newsoms-united-methodist-va') AND season=2026;

-- free-pictures-with-santa-claus-in-downtown-franklin-va: fix
UPDATE events_v3 SET venue_id='VEN-va-downtown-franklin-franklin' WHERE event_id=(SELECT event_id FROM pages WHERE slug='free-pictures-with-santa-claus-in-downtown-franklin-va');
UPDATE page_detail SET venue='Downtown Franklin', street='309 N Main St', locality='Franklin', postal='23851' WHERE slug='free-pictures-with-santa-claus-in-downtown-franklin-va';
UPDATE editions SET source_url='https://visitfranklinsouthamptonva.com/event/free-pictures-with-santa-franklin-va/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='free-pictures-with-santa-claus-in-downtown-franklin-va') AND season=2026;
UPDATE editions SET start_date='2026-12-13', end_date='2026-12-13' WHERE event_id=(SELECT event_id FROM pages WHERE slug='free-pictures-with-santa-claus-in-downtown-franklin-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-13', end_date='2026-12-13' WHERE slug='free-pictures-with-santa-claus-in-downtown-franklin-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','12:00','17:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='free-pictures-with-santa-claus-in-downtown-franklin-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='free-pictures-with-santa-claus-in-downtown-franklin-va') AND season=2026;

-- singing-santa-holiday-brunch-at-serve-franklin-va: fix
UPDATE events_v3 SET venue_id='VEN-va-serve-restaurant-franklin' WHERE event_id=(SELECT event_id FROM pages WHERE slug='singing-santa-holiday-brunch-at-serve-franklin-va');
UPDATE page_detail SET venue='Serve Restaurant', street='102 N Main St', locality='Franklin', postal='23851' WHERE slug='singing-santa-holiday-brunch-at-serve-franklin-va';
UPDATE editions SET source_url='https://visitfranklinsouthamptonva.com/event/singing-santa-holiday-brunch-at-serve/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='singing-santa-holiday-brunch-at-serve-franklin-va') AND season=2026;
UPDATE editions SET start_date='2026-12-13', end_date='2026-12-13' WHERE event_id=(SELECT event_id FROM pages WHERE slug='singing-santa-holiday-brunch-at-serve-franklin-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-13', end_date='2026-12-13' WHERE slug='singing-santa-holiday-brunch-at-serve-franklin-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','11:00','13:30' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='singing-santa-holiday-brunch-at-serve-franklin-va') AND season=2026;
UPDATE editions SET is_free=0, price_text='$50' WHERE event_id=(SELECT event_id FROM pages WHERE slug='singing-santa-holiday-brunch-at-serve-franklin-va') AND season=2026;

-- boykins-christmas-parade-va: fix (name, venue and time were empty)
UPDATE events_v3 SET venue_id='VEN-va-town-of-boykins-boykins' WHERE event_id=(SELECT event_id FROM pages WHERE slug='boykins-christmas-parade-va');
UPDATE page_detail SET venue='Town of Boykins', street='18206 Virginia Ave', locality='Boykins', postal='23827' WHERE slug='boykins-christmas-parade-va';
UPDATE editions SET source_url='https://visitfranklinsouthamptonva.com/event/boykins-christmas-parade/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='boykins-christmas-parade-va') AND season=2026;
UPDATE editions SET start_date='2026-12-13', end_date='2026-12-13' WHERE event_id=(SELECT event_id FROM pages WHERE slug='boykins-christmas-parade-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-13', end_date='2026-12-13' WHERE slug='boykins-christmas-parade-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','15:00','17:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='boykins-christmas-parade-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='boykins-christmas-parade-va') AND season=2026;

-- santas-barn-at-gatherings-in-soco-franklin-va: fix (name, venue and time were empty)
UPDATE events_v3 SET venue_id='VEN-va-gatherings-at-soco-franklin' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santas-barn-at-gatherings-in-soco-franklin-va');
UPDATE page_detail SET venue='Gatherings at SoCo', street='31001 Smiths Ferry Rd', locality='Franklin', postal='23851' WHERE slug='santas-barn-at-gatherings-in-soco-franklin-va';
UPDATE editions SET source_url='https://visitfranklinsouthamptonva.com/event/santas-barn-at-gatherings-in-soco/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santas-barn-at-gatherings-in-soco-franklin-va') AND season=2026;
UPDATE editions SET start_date='2026-12-18', end_date='2026-12-18' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santas-barn-at-gatherings-in-soco-franklin-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-18', end_date='2026-12-18' WHERE slug='santas-barn-at-gatherings-in-soco-franklin-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-18','14:00','17:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='santas-barn-at-gatherings-in-soco-franklin-va') AND season=2026;
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='santas-barn-at-gatherings-in-soco-franklin-va') AND season=2026;

-- pugh-family-christmas-light-show-chesapeake-va: fix (venue and street were empty)
UPDATE events_v3 SET venue_id='VEN-va-pugh-family-christmas-light-show-chesapeake' WHERE event_id=(SELECT event_id FROM pages WHERE slug='pugh-family-christmas-light-show-chesapeake-va');
UPDATE page_detail SET venue='Pugh Family Christmas Light Show', street='902 Heydon Ct', locality='Chesapeake', postal='23322' WHERE slug='pugh-family-christmas-light-show-chesapeake-va';
UPDATE editions SET source_url='https://www.facebook.com/PughFamilyChristmasLightShow/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='pugh-family-christmas-light-show-chesapeake-va') AND season=2026;

-- holiday-nights-at-the-park-portsmouth-va: fix (venue and dates were empty)
UPDATE events_v3 SET venue_id='VEN-va-portsmouth-city-park-portsmouth' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-nights-at-the-park-portsmouth-va');
UPDATE page_detail SET venue='Portsmouth City Park', street='Cpl J M Williams Ave', locality='Portsmouth', postal='23701' WHERE slug='holiday-nights-at-the-park-portsmouth-va';
UPDATE editions SET source_url='https://eventcreate.com/e/holiday-nights-at-the-park-667276-def5ef' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-nights-at-the-park-portsmouth-va') AND season=2026;
UPDATE editions SET start_date='2026-11-28', end_date='2026-12-20' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-nights-at-the-park-portsmouth-va') AND season=2026;
UPDATE page_detail SET first_date='2026-11-28', end_date='2026-12-20' WHERE slug='holiday-nights-at-the-park-portsmouth-va';
UPDATE editions SET is_free=0, price_text='train tickets $2' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-nights-at-the-park-portsmouth-va') AND season=2026;

-- holiday-market-on-high-street-portsmouth-va: fix
UPDATE events_v3 SET venue_id='VEN-va-olde-towne-portsmouth-high-st-portsmouth' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-market-on-high-street-portsmouth-va');
UPDATE page_detail SET venue='Olde Towne Portsmouth (High St)', street='400 High St', locality='Portsmouth', postal='23704' WHERE slug='holiday-market-on-high-street-portsmouth-va';
UPDATE editions SET source_url='https://portsvaevents.com/event/holiday-market-on-high-street/2026-11-28/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-market-on-high-street-portsmouth-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-market-on-high-street-portsmouth-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='holiday-market-on-high-street-portsmouth-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','10:00','19:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='holiday-market-on-high-street-portsmouth-va') AND season=2026;

-- coleman-collection-nativity-scene-at-monumental-united-methodist-portsmouth-va: fix (venue and dates were empty)
UPDATE events_v3 SET venue_id='VEN-va-monumental-united-methodist-church-portsmouth' WHERE event_id=(SELECT event_id FROM pages WHERE slug='coleman-collection-nativity-scene-at-monumental-united-methodist-portsmouth-va');
UPDATE page_detail SET venue='Monumental United Methodist Church', street='450 Dinwiddie St', locality='Portsmouth', postal='23704' WHERE slug='coleman-collection-nativity-scene-at-monumental-united-methodist-portsmouth-va';
UPDATE editions SET source_url='https://portsvaevents.com/event/coleman-collection-nativity-scene-at-monumental-methodist-church/2026-12-06/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='coleman-collection-nativity-scene-at-monumental-united-methodist-portsmouth-va') AND season=2026;

-- 3rd-annual-magical-christmas-tree-tour-at-the-suffolk-center-for-cultural-va: fix
UPDATE events_v3 SET venue_id='VEN-va-suffolk-center-for-cultural-arts-suffolk' WHERE event_id=(SELECT event_id FROM pages WHERE slug='3rd-annual-magical-christmas-tree-tour-at-the-suffolk-center-for-cultural-va');
UPDATE page_detail SET venue='Suffolk Center for Cultural Arts', street='110 W Finney Ave', locality='Suffolk', postal='23434' WHERE slug='3rd-annual-magical-christmas-tree-tour-at-the-suffolk-center-for-cultural-va';
UPDATE editions SET source_url='https://suffolkcenter.org/exhibit/mctt/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='3rd-annual-magical-christmas-tree-tour-at-the-suffolk-center-for-cultural-va') AND season=2026;
UPDATE editions SET start_date='2026-11-28', end_date='2027-01-02' WHERE event_id=(SELECT event_id FROM pages WHERE slug='3rd-annual-magical-christmas-tree-tour-at-the-suffolk-center-for-cultural-va') AND season=2026;
UPDATE page_detail SET first_date='2026-11-28', end_date='2027-01-02' WHERE slug='3rd-annual-magical-christmas-tree-tour-at-the-suffolk-center-for-cultural-va';
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='3rd-annual-magical-christmas-tree-tour-at-the-suffolk-center-for-cultural-va') AND season=2026;

-- pictures-with-santa-at-the-fredericksburg-visitor-center-va: fix (set days, 10 am-2 pm, ticketed; not a Dec 4-21 run)
UPDATE events_v3 SET venue_id='VEN-va-fredericksburg-visitor-center-fredericksburg' WHERE event_id=(SELECT event_id FROM pages WHERE slug='pictures-with-santa-at-the-fredericksburg-visitor-center-va');
UPDATE page_detail SET venue='Fredericksburg Visitor Center', street='601 Caroline St', locality='Fredericksburg', postal='22401' WHERE slug='pictures-with-santa-at-the-fredericksburg-visitor-center-va';
UPDATE editions SET source_url='https://fxbg.com/pictures-with-santa/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='pictures-with-santa-at-the-fredericksburg-visitor-center-va') AND season=2026;
UPDATE editions SET start_date='2026-12-13', end_date='2026-12-21' WHERE event_id=(SELECT event_id FROM pages WHERE slug='pictures-with-santa-at-the-fredericksburg-visitor-center-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-13', end_date='2026-12-21' WHERE slug='pictures-with-santa-at-the-fredericksburg-visitor-center-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-13','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='pictures-with-santa-at-the-fredericksburg-visitor-center-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-19','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='pictures-with-santa-at-the-fredericksburg-visitor-center-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-20','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='pictures-with-santa-at-the-fredericksburg-visitor-center-va') AND season=2026;
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-21','10:00',NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='pictures-with-santa-at-the-fredericksburg-visitor-center-va') AND season=2026;

-- gingerbread-houses-make-your-own-ashland-va: fix
UPDATE events_v3 SET venue_id='VEN-va-ashland-branch-library-ashland' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-make-your-own-ashland-va');
UPDATE page_detail SET venue='Ashland Branch Library', street='201 S Railroad Ave', locality='Ashland', postal='23005' WHERE slug='gingerbread-houses-make-your-own-ashland-va';
UPDATE editions SET source_url='https://pamunkeylibrary.libcal.com/event/16532250' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-make-your-own-ashland-va') AND season=2026;
UPDATE editions SET start_date='2026-12-10', end_date='2026-12-10' WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-make-your-own-ashland-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-10', end_date='2026-12-10' WHERE slug='gingerbread-houses-make-your-own-ashland-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-10','16:30','17:30' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='gingerbread-houses-make-your-own-ashland-va') AND season=2026;

-- santa-visits-the-library-ashland-va: fix
UPDATE events_v3 SET venue_id='VEN-va-ashland-branch-library-ashland' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-visits-the-library-ashland-va');
UPDATE page_detail SET venue='Ashland Branch Library', street='201 S Railroad Ave', locality='Ashland', postal='23005' WHERE slug='santa-visits-the-library-ashland-va';
UPDATE editions SET source_url='https://pamunkeylibrary.libcal.com/event/16250644' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-visits-the-library-ashland-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-visits-the-library-ashland-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='santa-visits-the-library-ashland-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12','11:00','12:00' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='santa-visits-the-library-ashland-va') AND season=2026;

-- christmas-market-ashland-va: fix
UPDATE events_v3 SET venue_id='VEN-va-hanover-arts-and-activities-center-ashland' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-market-ashland-va');
UPDATE page_detail SET venue='Hanover Arts and Activities Center', street='500 S Center St', locality='Ashland', postal='23005' WHERE slug='christmas-market-ashland-va';
UPDATE editions SET source_url='https://www.hanoverarts.net/events/christmas-market-dec-11' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-market-ashland-va') AND season=2026;
UPDATE editions SET start_date='2026-12-11', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-market-ashland-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-11', end_date='2026-12-12' WHERE slug='christmas-market-ashland-va';
UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug='christmas-market-ashland-va') AND season=2026;

-- vre-santa-train-from-the-fredericksburg-station-va: confirmed
UPDATE events_v3 SET venue_id='VEN-va-fredericksburg-vre-station-fredericksburg' WHERE event_id=(SELECT event_id FROM pages WHERE slug='vre-santa-train-from-the-fredericksburg-station-va');
UPDATE page_detail SET venue='Fredericksburg VRE Station', street='425 Princess Anne St', locality='Fredericksburg', postal='22401' WHERE slug='vre-santa-train-from-the-fredericksburg-station-va';
UPDATE editions SET source_url='https://www.vre.org/events/santa-trains/' WHERE event_id=(SELECT event_id FROM pages WHERE slug='vre-santa-train-from-the-fredericksburg-station-va') AND season=2026;
UPDATE editions SET start_date='2026-12-12', end_date='2026-12-12' WHERE event_id=(SELECT event_id FROM pages WHERE slug='vre-santa-train-from-the-fredericksburg-station-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-12', end_date='2026-12-12' WHERE slug='vre-santa-train-from-the-fredericksburg-station-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-12',NULL,NULL FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='vre-santa-train-from-the-fredericksburg-station-va') AND season=2026;

-- breakfast-with-the-grinch-spotsylvania-courthouse-va: fix
UPDATE events_v3 SET venue_id='VEN-va-wilderness-presidential-resort-spotsylvania' WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-the-grinch-spotsylvania-courthouse-va');
UPDATE page_detail SET venue='Wilderness Presidential Resort', street='9220 Plank Rd', locality='Spotsylvania', postal='22553' WHERE slug='breakfast-with-the-grinch-spotsylvania-courthouse-va';
UPDATE editions SET source_url='https://www.spotsylvania.va.us/Calendar.aspx?EID=4241' WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-the-grinch-spotsylvania-courthouse-va') AND season=2026;
UPDATE editions SET start_date='2026-12-20', end_date='2026-12-20' WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-the-grinch-spotsylvania-courthouse-va') AND season=2026;
UPDATE page_detail SET first_date='2026-12-20', end_date='2026-12-20' WHERE slug='breakfast-with-the-grinch-spotsylvania-courthouse-va';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,'2026-12-20','09:30','11:30' FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-the-grinch-spotsylvania-courthouse-va') AND season=2026;
UPDATE editions SET is_free=0, price_text='$10 per person' WHERE event_id=(SELECT event_id FROM pages WHERE slug='breakfast-with-the-grinch-spotsylvania-courthouse-va') AND season=2026;

SELECT COUNT(*) AS va_venues FROM venues WHERE venue_id LIKE 'VEN-va-%';
