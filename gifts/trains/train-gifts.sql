-- Built by gifts/trains/build_sql.py from cats.psv and catalog.psv. Do not edit by hand.
CREATE TABLE IF NOT EXISTS train_gift_cats (key TEXT PRIMARY KEY, name TEXT NOT NULL, h2 TEXT NOT NULL, intro TEXT NOT NULL, sort INTEGER NOT NULL, active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS train_gifts (asin TEXT PRIMARY KEY, cat TEXT NOT NULL, name TEXT NOT NULL, brand TEXT, age_min INTEGER NOT NULL, age_max INTEGER NOT NULL, top_age INTEGER, blurb TEXT NOT NULL, note TEXT, kelsey_note TEXT, sort INTEGER NOT NULL, active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT (datetime('now')), updated_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS train_gifts_cat ON train_gifts(cat, active, sort);
UPDATE train_gift_cats SET active = 0;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('wooden','Wooden train sets','Wooden train sets','The first train for most kids. No batteries, no screens, and nearly every brand''s track fits every other brand''s.',1,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('thomas','Thomas & Friends','Thomas & Friends gifts','For the child who can name every engine on Sodor. Check whether they have motorized track or wooden track before you add to it.',2,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('electric','Electric and battery trains','Electric and battery train sets for kids','Trains that run by themselves, made for kids. Everything here is battery powered, so there is no transformer.',3,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('real','Amtrak, subway and real trains','Toy versions of real trains','Trains your child may have ridden, from Amtrak to the New York subway. Good before a trip, better after one.',4,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('building','LEGO and building trains','LEGO trains and building sets','Build it first, then drive it. DUPLO for the little ones, LEGO City from about 6 or 7.',5,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('tables','Train tables and track','Train tables, track, tunnels and engines','What to give when they already have the trains: more track, a tunnel, an engine that moves, or a table that gets it all off the floor.',6,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('books','Train books','Train books for kids','Board books for the ones who chew, flaps for the ones who ask why, and real history for the ones who correct you.',7,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('baby','Toddler and learning trains','Toddler trains and learning trains','Big pieces, simple jobs: stack it, push it, spell with it.',8,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('games','Puzzles and board games','Train puzzles and board games','For rainy days and the whole table.',9,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('rideon','Ride-on trains','Ride-on trains','The big one in the driveway. Measure the space and read the weight limit before you order.',10,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('stem','STEM and model kits','Train STEM kits and wooden models','For kids who want to know what is inside. The wooden models are for teens and adults.',11,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('pretend','Conductor costumes and whistles','Conductor costumes, hats and whistles','Tickets, please. Dress-up for the child who already runs the railroad.',12,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('crafts','Stickers, coloring and crafts','Train stickers, coloring books and crafts','Quiet train time, and most of it costs very little.',13,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('clothes','Pajamas, shirts and lunch boxes','Train pajamas, shirts, socks and lunch boxes','For the child who would wear a train every day if you let them.',14,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('room','Bedding and room decor','Train bedding, night lights and room decor','Turn the bedroom into the sleeper car.',15,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('travel','For the train ride','Gifts for the train ride itself','Quiet, small and hard to lose under a seat. For a real trip, not only a pretend one.',16,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('small','Small gifts and party','Small train gifts, plush and party favors','Bath time, bedtime, goody bags and the birthday table.',17,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('model','Model railroads','Model railroads for teens and grown-ups','The hobby kind, for ages 14 and up or a younger child with a patient grown-up next to them.',18,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gifts(asin,cat,name,brand,age_min,age_max,top_age,blurb,note,sort,active) VALUES
('B07KBQJV5H','wooden','Take-Along Railroad Wooden Play Set','Melissa & Doug',3,6,3,'A 17-piece tabletop railroad with three trains, a truck and animals that packs up and goes with you.','A good first railroad when there is no room to leave track out.',1,1),
('B07DF91SF1','wooden','39-Piece Wooden Train Set','Tiny Land',3,6,NULL,'A starter loop at a starter price: wooden track, trains and scenery that connect to the major wooden brands.',NULL,2,1),
('B09SLRX7V7','wooden','110-Piece Wooden Train Set','Tiny Land',3,7,NULL,'Enough track in one box for a layout that covers the rug, and it fits the wooden track you may already own.','Plan on a big bin to store it.',3,1),
('B0019JZ0HO','wooden','Classic 65th Anniversary Train Set','BRIO',2,6,NULL,'The classic BRIO look: 32 pieces with wooden trains, wagons and a bridge, made with FSC-certified wood.',NULL,4,1),
('B004KU834Q','wooden','Classic Figure 8 Set','BRIO',2,6,2,'A 22-piece figure 8 with a train, a depot and trees. Simple to build, and every BRIO piece you add later fits.',NULL,5,1),
('B00RMLUWGW','wooden','My First Railway Beginner Pack','BRIO',1,3,NULL,'BRIO''s toddler railway, made for 18 months and up, with a rainbow bridge and a rattle wagon.','The age on the box is 18 months, so it is early for a brand new one year old.',6,1),
('B0DVZMKD3X','wooden','World Pull Back Train Set 36102','BRIO',3,5,NULL,'Pull the train back, let go, and it runs the wooden loop with no batteries.',NULL,7,1),
('B000JNE658','wooden','Classic Wooden Figure Eight Train Set','Melissa & Doug',3,6,NULL,'A 22-piece figure eight and nothing extra. The one to buy if you want to see whether trains stick.',NULL,8,1),
('B01B1US01I','wooden','Wooden Magnetic Train Cars','Melissa & Doug',3,6,NULL,'Eight magnetic wooden cars in a storage tray, for the child who already has the track and wants more trains.','Cars only, no track in the box.',9,1),
('B0DHKS9PRL','wooden','12-Piece Magnetic Wooden Train Cars','SYNCFUN',3,6,NULL,'A dozen wooden cars that link with magnets and come in their own gift box.','Cars only, no track in the box.',10,1),
('B08GQZ7TCB','wooden','60-Piece Wooden Train Set with Crane','TOY Life',3,8,NULL,'A cargo railroad with a magnetic crane, loads to lift, a road roller and trees.',NULL,11,1),
('B07VCLZJY4','wooden','Wooden Farm Train Set','Melissa & Doug',2,5,NULL,'Three linking wooden cars with a farm load. No track needed, just a floor.',NULL,12,1),
('B0878YT5SV','wooden','Treetops Train Set','Tender Leaf Toys',3,6,NULL,'A woodland railway in painted wood, for the child who makes up a story while the train goes around.',NULL,13,1),
('B0DXNFN46C','wooden','World Space Station Set','BRIO',3,6,NULL,'A 40-piece wooden railway that goes to space, with a station, a rover and a glowing alien.',NULL,14,1),
('B004RK7F2U','wooden','World Cargo Railway Deluxe','BRIO',3,7,NULL,'A 54-piece freight yard with three cranes, a bridge, a truck and a battery-powered engine.','A big gift that suits grandparents or a group chipping in.',15,1),
('B08NWDQXLS','tables','120-Piece Train Set with Activity Table','Amazon Basics',3,7,NULL,'Table, track, trains and a storage bin in one order, about 47 by 33 inches.','Measure the room first. The table is close to four feet long.',16,1),
('B000KEPCQI','tables','Waterfall Mountain Train Set and Table','KidKraft',3,8,NULL,'A 120-piece table with a mountain, a working crane and three bins, with room for several kids at once.',NULL,17,1),
('B0FX3FJ7YN','tables','32-Inch Wooden Train Table','Best Choice Products',3,6,NULL,'A small-room train table: 56 pieces, a reversible top and a storage drawer.',NULL,18,1),
('B0BGG66875','tables','2-in-1 Wooden Train Table with Drawer','Costzon',3,7,NULL,'A 100-piece railway on a table that flips to a plain top for drawing and puzzles.',NULL,19,1),
('B005AW85YG','tables','52-Piece Wooden Track Expansion','Right Track Toys',3,8,NULL,'Eighteen feet of extra wooden track that fits the major wooden railway brands.','Track only. The gift for a child whose layout always runs out.',20,1)
ON CONFLICT(asin) DO UPDATE SET cat=excluded.cat,name=excluded.name,brand=excluded.brand,age_min=excluded.age_min,age_max=excluded.age_max,top_age=excluded.top_age,blurb=excluded.blurb,note=excluded.note,sort=excluded.sort,active=1,updated_at=datetime('now');
INSERT INTO train_gifts(asin,cat,name,brand,age_min,age_max,top_age,blurb,note,sort,active) VALUES
('B0C4HBYZW2','tables','24-Piece Wooden Track Pack','SainSmart Jr.',3,8,NULL,'A smaller box of extra wooden track when you only need to finish the loop.','Track only, no trains.',21,1),
('B077XKQNG9','tables','68-Piece Track Expansion with Bridge and Dock','Orbrium',3,7,NULL,'Extra track plus the fun parts: an arched bridge, an engine barge and dock, a checkpoint and a signal.',NULL,22,1),
('B0DTHCZS1S','tables','Wooden Bridge and Tunnel','SainSmart Jr.',3,7,NULL,'A hardwood bridge with a tunnel underneath, so one train can go over while another goes through.','Fits Thomas, BRIO and Melissa & Doug wooden track.',23,1),
('B0060FSV7I','tables','Large Wooden Train Tunnel','Orbrium',3,7,NULL,'One solid wood tunnel. A small add-on that changes the whole layout.',NULL,24,1),
('B0876TVFGH','tables','Smart Tech Sound Action Tunnel Station','BRIO',3,7,NULL,'A station tunnel from BRIO''s Smart Tech Sound line, made to add to a wooden railway.','Made to work with BRIO Smart Tech Sound engines, sold separately.',25,1),
('B01FH04300','tables','Battery Powered Engine','Hape',3,6,NULL,'A small battery engine that pulls wooden cars around the track by itself.','Check the listing for the battery size.',26,1),
('B0BPMMBF66','tables','Battery Locomotive for Wooden Track','Z MAYABBO',3,7,NULL,'A low-cost battery engine with magnets that couple to the major wooden train brands.',NULL,27,1),
('B0CS7ZJCN9','electric','Pennsylvania Flyer Battery Train Set','Lionel',4,10,5,'A Lionel set made for kids 4 and up: battery powered, so there is no transformer to plug in.',NULL,28,1),
('B0DS6K5J1P','electric','Pennsylvania Flyer O Gauge with Remote','Lionel',4,12,NULL,'The step up: a battery O gauge set with a remote, lights, sounds, smoke and Bluetooth.',NULL,29,1),
('B0CS7YJ26D','electric','Disney Mickey Mouse Train Set','Lionel',4,8,NULL,'A battery-powered Lionel set with Mickey on board, for ages 4 and up.',NULL,30,1),
('B01D4T7GU0','electric','Ready-to-Play Straight Track, 12 Pieces','Lionel',4,12,NULL,'Twelve more straight pieces so the oval can become a longer run.','For Lionel Ready-to-Play sets only, not O gauge FasTrack.',31,1),
('B0B779GWC5','electric','Classic Train Set with Lights and Sound','JUQU',3,7,NULL,'A budget battery train with cars and track, plus lights and sound.',NULL,32,1),
('B0CQP2X8NR','electric','Remote Control Train Set with Smoke','Hot Bee',3,8,NULL,'A remote control steam engine with smoke, lights and sound.',NULL,33,1),
('B09FG7TQ44','electric','Metal Train Set with Lit Passenger Cars','Hot Bee',3,8,NULL,'A heavier metal engine pulling glowing passenger cars, with smoke, lights and sound.',NULL,34,1),
('B09ZY9NBFZ','electric','Railway Playset with Lights and Sounds','HOLYFUN',3,6,NULL,'A battery railway playset sized for preschoolers, with lights and sounds.',NULL,35,1),
('B0DCZM3DL5','electric','Train and Car Track Set with Light-Up Bridge','Vunrahsg',4,8,NULL,'Train track and road track together, with a bridge that lights up and road signs.',NULL,36,1),
('B0G6NMY8WL','thomas','Motorized Thomas and S.C. Ruffey','Thomas & Friends',3,6,NULL,'The easy first Thomas: a battery-powered engine and one troublesome truck.',NULL,37,1),
('B0FX5Q3VP9','thomas','Push-Along Engine 3-Pack','Thomas & Friends',3,6,NULL,'Thomas, Diesel and James in one pack, with magnetic connectors and no batteries.',NULL,38,1),
('B0GQ798HYG','thomas','Exploring Tidmouth Sheds Set','Thomas & Friends',3,6,NULL,'Thomas and Harold the Helicopter with a turntable that sends trains down different tracks.',NULL,39,1),
('B0DR3YLSFF','thomas','5 Engines and Playmat','Thomas & Friends',3,6,NULL,'Motorized Thomas, Percy and Gordon, push-along Henry and James, and a mat to run them on.',NULL,40,1)
ON CONFLICT(asin) DO UPDATE SET cat=excluded.cat,name=excluded.name,brand=excluded.brand,age_min=excluded.age_min,age_max=excluded.age_max,top_age=excluded.top_age,blurb=excluded.blurb,note=excluded.note,sort=excluded.sort,active=1,updated_at=datetime('now');
INSERT INTO train_gifts(asin,cat,name,brand,age_min,age_max,top_age,blurb,note,sort,active) VALUES
('B0G53ZBTJN','thomas','Talking Thomas Engine','Thomas & Friends',3,5,NULL,'A large Thomas with 15 train noises and sayings.','He talks. A lot. Choose the recipient''s parents wisely.',41,1),
('B0G2767K6D','thomas','Easy Connect Track Kit with Percy','Thomas & Friends',3,6,NULL,'Percy plus 22 track pieces in a bag that stores it all.',NULL,42,1),
('B0G42S29V9','thomas','Bell Station Playset','Thomas & Friends',3,6,NULL,'A station with a bell, a passenger carousel, a tunnel and a gate, and Thomas to run through it.',NULL,43,1),
('B0CS7QR1MB','thomas','Lionel Thomas Battery Train Set','Lionel',4,8,NULL,'Thomas as a real running Lionel set, battery powered, for ages 4 and up.',NULL,44,1),
('B0FN4T42QX','thomas','Wooden Railway Celebration Engines','Thomas & Friends',3,6,NULL,'A gift set of wooden Thomas engines for the Wooden Railway fan.',NULL,45,1),
('B01D6OD9QS','real','Amtrak Wooden Train Set','Daron',3,7,NULL,'A 20-piece wooden set in Amtrak colors. Give it before a real Amtrak trip, or right after one.',NULL,46,1),
('B07RS82BLQ','real','New York City Subway Set with Track','Daron',3,8,NULL,'A battery-operated three-car MTA subway train with its own track, about 39 by 25 inches.',NULL,47,1),
('B07Z6SZ4JK','real','MTA Wooden Subway Set','Daron',3,7,NULL,'An officially licensed wooden subway with MTA markings, for a city kid or a kid who loved the city.',NULL,48,1),
('B0GGTMSMHL','real','Buildable NYC Subway Car','Daron',5,9,NULL,'A licensed MTA subway car to build, then roll.',NULL,49,1),
('B0DB1X66BZ','real','Trains of the World Shinkansen Hayabusa','BRIO',3,7,NULL,'Japan''s Hayabusa bullet train, sized for wooden track.',NULL,50,1),
('B004KU832S','real','Metro Railway Set','BRIO',3,7,NULL,'A 20-piece city metro with a light and sound engine and a kiosk, for wooden track.',NULL,51,1),
('B0FCSR9M6X','real','Die-Cast Subway and Bullet Trains, Set of 4','OTONOPI',3,8,NULL,'Four metal subway and high speed cars that link with magnets.',NULL,52,1),
('B0G29RWKXP','real','Amtrak Pacific Surfliner N Scale Set','Kato',14,99,NULL,'The train Rally rides in our book, as a scale model: a Charger locomotive and Surfliner cars.','A collector''s model, not a toy. Track and power are sold separately.',53,1),
('B0B7ZRBDPT','real','Amtrak ALC-42 and Superliner N Scale Set','Kato',14,99,NULL,'Amtrak''s long distance locomotive with Superliner cars, for a teen or grown-up modeler.','A collector''s model, not a toy. Track and power are sold separately.',54,1),
('B001RG0LLE','model','Pacific Flyer HO Train Set','Bachmann',14,99,NULL,'A ready to run HO scale set, the size most model railroads are built in.','Model trains plug in and have small parts. Bachmann rates its sets for 14 and up.',55,1),
('B001RG7LDU','model','Thoroughbred HO Train Set','Bachmann',14,99,NULL,'A ready to run HO freight set for a first real layout.',NULL,56,1),
('B004NHDW1K','model','Rail Chief HO Train Set, 130 Pieces','Bachmann',14,99,NULL,'Locomotive, cars, track, power pack and speed controller: 130 pieces, everything for a first railroad.',NULL,57,1),
('B000EHJ8XE','model','Yard Boss N Scale Train Set','Bachmann',14,99,NULL,'N scale is about half the size of HO, so a whole railroad fits on a desk.',NULL,58,1),
('B00BFCUJNU','model','The Stallion N Scale Train Set','Bachmann',14,99,NULL,'Another ready to run N scale set, for small rooms.',NULL,59,1),
('B005NMH1TI','model','Santa Fe Super Chief N Scale Starter Set','Kato',14,99,NULL,'The famous Santa Fe Super Chief as an N scale starter set.',NULL,60,1)
ON CONFLICT(asin) DO UPDATE SET cat=excluded.cat,name=excluded.name,brand=excluded.brand,age_min=excluded.age_min,age_max=excluded.age_max,top_age=excluded.top_age,blurb=excluded.blurb,note=excluded.note,sort=excluded.sort,active=1,updated_at=datetime('now');
INSERT INTO train_gifts(asin,cat,name,brand,age_min,age_max,top_age,blurb,note,sort,active) VALUES
('B002HHKC7A','model','G Scale Freight Starter Set with Sound','LGB',14,99,NULL,'Large scale freight with sound, the size people run through a garden.','The splurge on this page.',61,1),
('B001EYTMRI','model','HO General Store Building Kit','Life-Like Trains',14,99,NULL,'A building to put next to the tracks. A thoughtful small gift for someone with an HO layout.','Needs assembly.',62,1),
('B000M5JZMM','model','HO Fire House Building Kit','Life-Like Trains',14,99,NULL,'A fire house for an HO town.','Needs assembly.',63,1),
('B0006KQHOW','model','Mountain Valley Scenery Kit','Woodland Scenics',14,99,NULL,'Everything to turn a plain board into a mountain and a valley around the track.',NULL,64,1),
('B08YP9JRHP','building','DUPLO Number Train 10954','LEGO',1,3,NULL,'Twenty-three big bricks, a train to pull and numbers to stack, for 18 months and up.','The age on the box is 18 months.',65,1),
('B0CV2BX49N','building','DUPLO Interactive Adventure Train 10427','LEGO',2,5,NULL,'A 57-piece DUPLO train with sounds and action bricks.',NULL,66,1),
('B0CV2C4RM4','building','DUPLO Train Bridge and Tracks 10426','LEGO',2,5,NULL,'A bridge and ten extra tracks to grow a DUPLO railroad.','Track and bridge only. Pair it with a DUPLO train.',67,1),
('B08HVZC9BK','building','DUPLO Mickey and Minnie Birthday Train','LEGO',2,4,NULL,'Mickey, Minnie and a birthday train in toddler-size bricks.',NULL,68,1),
('B0CV2KBZMM','building','DUPLO Big Interactive Community Train 10428','LEGO',3,6,NULL,'The big DUPLO railroad: a whole community around the track, for ages 3 and up.',NULL,69,1),
('B01BN24572','building','Magnetic Tiles Train Car Set','Playmags',3,8,NULL,'Fifty-five magnetic tiles with four car bases, so what they build can roll.',NULL,70,1),
('B0G2T3YJ43','building','City Classic Beach Streetcar 60506','LEGO',7,12,7,'A 693-piece trolley with five minifigures. Looks good on a shelf, plays well off it.',NULL,71,1),
('B0DRW5957B','building','City Central Train Station 60469','LEGO',7,12,NULL,'A 752-piece station with six minifigures, for the child who already has the LEGO train.',NULL,72,1),
('B0G2T3FBK7','building','City Vintage Steam Train 60511','LEGO',7,12,NULL,'A classic steam engine to build, for a child ready for a bigger set.','Not motorized.',73,1),
('B09XWPF29F','building','City Express Passenger Train 60337','LEGO',7,12,NULL,'A remote controlled passenger train with working headlights and 24 track pieces.',NULL,74,1),
('B07BGLZ7WK','building','City Train Tracks 60205','LEGO',5,12,NULL,'Twenty more pieces of LEGO track: straight, curved and flexible.','The safest add-on gift for a child with any LEGO City train.',75,1),
('B0943FHF91','stem','Metal Model Train Building Kit','Lucky Doug',8,14,8,'A 340-piece metal train to build, for ages 8 and up.',NULL,76,1),
('B07P5P3RQ5','stem','Design & Drill All Aboard Train','Educational Insights',3,6,NULL,'A train to bolt together and take apart with a kid-size electric drill.',NULL,77,1),
('B0F9W92F1L','stem','Take Apart Train with Electric Drill','Brixlytoys',3,8,NULL,'Build it, drive it, unscrew it and start again. The drill is in the box.',NULL,78,1),
('B078WMKZS5','stem','1-2-3 Build It Rocket, Train, Helicopter','Learning Resources',2,5,NULL,'One set of chunky pieces that becomes a rocket, a train or a helicopter.',NULL,79,1),
('B0CQ1FPW65','stem','Numberblocks Express Train Cube Set','hand2mind',3,6,NULL,'MathLink cubes that build the Numberblocks train while they practice counting.',NULL,80,1)
ON CONFLICT(asin) DO UPDATE SET cat=excluded.cat,name=excluded.name,brand=excluded.brand,age_min=excluded.age_min,age_max=excluded.age_max,top_age=excluded.top_age,blurb=excluded.blurb,note=excluded.note,sort=excluded.sort,active=1,updated_at=datetime('now');
INSERT INTO train_gifts(asin,cat,name,brand,age_min,age_max,top_age,blurb,note,sort,active) VALUES
('B07VMBN62M','stem','Smart Train Starter Set','intelino',3,12,NULL,'A smart train that reads color tiles on the track, with no screen needed. Older kids can code it in Scratch or Python.',NULL,81,1),
('B0B4ZKNXSV','stem','3D Wooden Steam Train Puzzle','i-CHONY',14,99,NULL,'A small wooden steam engine that snaps together, for a teen or an adult.',NULL,82,1),
('B08351H52R','stem','Prime Steam Express Wooden Model','ROKR',14,99,NULL,'A 1:80 scale mechanical locomotive in laser-cut wood, sold for teens and adults.',NULL,83,1),
('B0CCVKZ4L4','stem','Mini Locomotive Wooden Model','UGEARS',14,99,NULL,'A little wooden locomotive that runs on a rubber band.',NULL,84,1),
('B0CWLB8SJ2','stem','Motorized Steam Locomotive Wooden Model','Rowood',14,99,NULL,'A wooden locomotive with a motor, three speeds and lights.',NULL,85,1),
('B0D7SNY7ZH','rideon','6V Ride-On Train with Tracks','Costzon',3,5,NULL,'A battery train a small child can sit on and drive around its own track, with lights, music and a seat that stores toys.','Check the weight and age limits on the listing.',86,1),
('B0D7QCR2R5','rideon','6V Ride-On Train, 16 Track Pieces','HONEY JOY',3,5,NULL,'Another sit-on engine with 16 pieces of track, lights and music.','Check the weight and age limits on the listing.',87,1),
('B09S38DQ1T','rideon','3-in-1 Ride-On Train with Curved Tracks','JOYLDIAS',2,4,NULL,'A 6V train with foot rests that fold away, made for toddlers under 39 inches tall.',NULL,88,1),
('B0FQBL24TK','rideon','6V Circus Ride-On Train','Olakids',3,5,NULL,'A circus engine with track, lights and sounds.','Check the weight and age limits on the listing.',89,1),
('B0FJRMWQ4H','rideon','12V Two-Seater Ride-On Train','Miniature Motors',3,7,NULL,'Room for a sibling, with a train whistle, two speeds and Bluetooth music.','Needs outdoor or garage space.',90,1),
('B0F21SXVX6','rideon','12V Ride-On Train with Carriage','JOYLDIAS',3,7,NULL,'An engine with a carriage behind it, so two kids ride. The carriage comes off.','Needs outdoor or garage space.',91,1),
('B079KKTVSW','baby','ABC Musical Train','MEGA BLOKS',1,3,1,'Fifty big blocks and a rolling train that plays music, for ages 1 and up.',NULL,92,1),
('B0FJZ2FVM4','baby','Wood Stacking Train','Fisher-Price',1,3,NULL,'A push-along wooden train with four wood blocks and four silicone shapes to stack.',NULL,93,1),
('B0000658L5','baby','Wooden Stacking Train','Melissa & Doug',2,4,NULL,'A pull-apart wooden train with 15 blocks to sort, stack and rebuild.',NULL,94,1),
('B00IL7IFP6','baby','Train, Blue','Green Toys',2,5,NULL,'A chunky plastic train with no metal axles and no batteries, happy on the floor or at the beach.',NULL,95,1),
('B08D36L8P7','baby','Wooden Alphabet Train with Flash Cards','Wondertoys',3,5,NULL,'Twenty-six magnetic letter cars, an engine and 42 flash cards. Spelling a name makes a train.',NULL,96,1),
('B0CGZHFMS7','baby','Animal Alphabet Train','Vanmor',3,5,NULL,'Letter cars with animals, matching uppercase to lowercase.',NULL,97,1),
('B01LXD64G0','baby','Sit-to-Stand Ultimate Alphabet Train','VTech',1,3,NULL,'A train to sit at, walk behind and ride, with letter blocks to load.',NULL,98,1),
('B0BLJG8VKL','books','Rally Takes the Train','Kelsey Lizee Cecil',1,8,NULL,'Our own book. A corgi takes his first train ride to see his grandparents, painted by hand in watercolor.','Kelsey wrote this one, so we are not neutral.',99,1),
('0448405202','books','The Little Engine That Could','Grosset & Dunlap',3,7,NULL,'The original story in the classic edition. I think I can still works.',NULL,100,1)
ON CONFLICT(asin) DO UPDATE SET cat=excluded.cat,name=excluded.name,brand=excluded.brand,age_min=excluded.age_min,age_max=excluded.age_max,top_age=excluded.top_age,blurb=excluded.blurb,note=excluded.note,sort=excluded.sort,active=1,updated_at=datetime('now');
INSERT INTO train_gifts(asin,cat,name,brand,age_min,age_max,top_age,blurb,note,sort,active) VALUES
('1452109206','books','Steam Train, Dream Train','Chronicle Books',2,6,NULL,'Animals load a night train car by car, in rhyme. A bedtime book that slows kids down.',NULL,101,1),
('1452152179','books','Steam Train, Dream Train board book','Chronicle Books',1,4,NULL,'The same bedtime train in thick board pages.',NULL,102,1),
('0547718985','books','The Goodnight Train','Clarion Books',1,5,NULL,'The beds are the train and everyone is on board for sleep.',NULL,103,1),
('0688149006','books','Freight Train','Greenwillow Books',1,4,NULL,'A Caldecott Honor classic: colors, car names and a train that blurs as it goes.',NULL,104,1),
('1632176106','books','Go, Trains, Go','Blue Star Press',1,3,NULL,'A first train book for toddlers from 1 to 3.',NULL,105,1),
('1536209856','books','Bizzy Bear: Train Engineer','Nosy Crow',1,3,NULL,'Tabs and sliders to push and pull on every page.',NULL,106,1),
('B0CR8X6MPD','books','Make Tracks: Trains','Nosy Crow',2,5,NULL,'A board book where little fingers follow the tracks.',NULL,107,1),
('0694011673','books','Trains','HarperCollins',1,4,NULL,'Bold, simple pictures of a train going through town, past the workers and into the station.',NULL,108,1),
('0553520989','books','Where Do Steam Trains Sleep at Night','Random House',2,6,NULL,'What trains do at bedtime, for the child who needs to know.',NULL,109,1),
('1788683285','books','How Trains Work','Lonely Planet Kids',5,9,NULL,'Flaps to lift, a busy station to explore, and trains from steam to high speed.',NULL,110,1),
('180507038X','books','Look Inside Trains','Usborne',5,8,NULL,'A lift-the-flap look at how trains work and famous trains from around the world.',NULL,111,1),
('1426307772','books','Trains, Kids Readers Level 1','National Geographic Kids',4,7,NULL,'Real photos and short sentences for a child starting to read alone.',NULL,112,1),
('1416994157','books','Locomotive','Simon & Schuster',5,10,NULL,'The Caldecott Medal winner about crossing the country by steam in 1869.',NULL,113,1),
('146545361X','books','The Big Book of Trains','DK',5,9,NULL,'Big photos and facts about trains old and new.',NULL,114,1),
('0744056446','books','Eyewitness Train','DK',8,12,10,'The story of the railroads in photos and captions, for a child who wants the details.',NULL,115,1),
('B0F8PKN4B7','games','Ticket to Ride','Days of Wonder',8,99,9,'Collect train cards and claim routes across North America. Two to five players, 30 to 60 minutes.',NULL,116,1),
('B0HF9MRQTG','games','Ticket to Ride: First Journey','Days of Wonder',6,10,6,'The younger version of the family favorite: a simpler map, and a game that ends in about 30 minutes.',NULL,117,1),
('B0FJVHRJMM','games','Design Your Own Railroad Floor Puzzle','Melissa & Doug',4,7,4,'A 48-piece floor puzzle that becomes a railroad, with two wind-up trains to run on it.',NULL,118,1),
('B0BJHGS1H6','games','Candy Trains','Jumping High Five',4,8,NULL,'Everyone builds track together to deliver the candy. No one loses alone.',NULL,119,1),
('B0CYHC3GM5','games','Kids Express','Ludonaute',5,9,NULL,'Flick pieces at bandits on a 3D train. A cooperative game of about 15 minutes, playable solo.',NULL,120,1)
ON CONFLICT(asin) DO UPDATE SET cat=excluded.cat,name=excluded.name,brand=excluded.brand,age_min=excluded.age_min,age_max=excluded.age_max,top_age=excluded.top_age,blurb=excluded.blurb,note=excluded.note,sort=excluded.sort,active=1,updated_at=datetime('now');
INSERT INTO train_gifts(asin,cat,name,brand,age_min,age_max,top_age,blurb,note,sort,active) VALUES
('B0GGCDMDP8','games','Super Trains: First Ride','The Quest Kids',7,10,NULL,'A train board game for ages 7 to 10 that is competitive without being mean.',NULL,121,1),
('B0GS44PRMD','games','Alphabet Train Floor Puzzle','Darice',3,6,NULL,'Twenty-eight big pieces that make a train ten feet long, one letter at a time.',NULL,122,1),
('B0H7QLCY2K','games','Safari Train Floor Puzzle','LithoConcepts',3,6,NULL,'Twenty-four jumbo pieces, four feet of train and a car full of animals.',NULL,123,1),
('B08QDPC5XJ','pretend','Train Engineer Set: Cap, Whistle and Bandana','CINKCO',3,8,NULL,'The blue and white striped cap, a wooden whistle and a red bandana.',NULL,124,1),
('B08S2SYMX5','pretend','Conductor Dress-Up Set','Dondor',3,8,NULL,'Hat, whistle and neckerchief, which is all it takes to become the conductor.',NULL,125,1),
('B0DBHJVNYG','pretend','Train Engineer Costume','Kyson',3,8,NULL,'A full engineer outfit for parties, career day and any day.','Comes in sizes. Check the size chart on Amazon.',126,1),
('B0D2VVLLTJ','pretend','7-Piece Conductor Costume','Kyson',3,8,NULL,'Seven pieces for the child who takes tickets at the kitchen door.','Comes in sizes. Check the size chart on Amazon.',127,1),
('B0FSDQRCBQ','pretend','Engineer Hat and Bandanna','UGKIamous',3,10,NULL,'Just the hat and the bandanna, for a costume you already half own.',NULL,128,1),
('B002HNGF84','pretend','Wooden Train Whistle','Maple Landmark',3,12,NULL,'Made in the USA, and it comes with a chart of what each whistle blast means.','It sounds like a train. In the car, too.',129,1),
('B0CWRSZDPD','pretend','Wooden Train Whistles, 2-Pack','Crystaljun',3,12,NULL,'Two four-tone whistles, so siblings each get one.',NULL,130,1),
('1805318020','crafts','First Sticker Book Trains','Usborne',3,5,NULL,'More than 150 railway stickers and simple scenes to fill.',NULL,131,1),
('1805070045','crafts','Build Your Own Trains Sticker Book','Usborne',5,9,NULL,'Build each train out of sticker parts, then name it.',NULL,132,1),
('1523511273','crafts','Eyelike Stickers: Trains','Workman Publishing',3,8,NULL,'Photo stickers of real trains.',NULL,133,1),
('2764320981','crafts','Thomas & Friends Sticker Book Treasury','Phidal',3,6,NULL,'Ninety-six pages and 350 stickers that peel off and go again.',NULL,134,1),
('0486440095','crafts','Famous Trains Coloring Book','Dover',7,14,NULL,'Real steam, diesel and passenger trains from around the world to color.',NULL,135,1),
('B0CKHTYYX6','crafts','Train Activity Book for Kids','Majosta',3,8,NULL,'Mazes, dot to dot and coloring, all trains.',NULL,136,1),
('B0FJDSW87R','crafts','Make Your Own Train Stickers, 24 Sheets','DUJAA',3,8,NULL,'Steam, freight, bullet and trolley trains to mix and match. Enough for a class.',NULL,137,1),
('B00S6V14U0','crafts','Wooden Train Craft Kit','Melissa & Doug',4,8,NULL,'One wooden train to paint and keep.',NULL,138,1),
('B016U0TYT6','crafts','8 Wooden Train Cars to Paint','Orbrium',3,8,NULL,'Eight unpainted cars, 12 paints and brushes. When they dry, they run on wooden track.',NULL,139,1),
('B07FQ6FWFS','crafts','Paint Your Own Train and Monster Truck','Melissa & Doug',4,8,NULL,'Two wooden vehicles to paint, one for each sibling.',NULL,140,1)
ON CONFLICT(asin) DO UPDATE SET cat=excluded.cat,name=excluded.name,brand=excluded.brand,age_min=excluded.age_min,age_max=excluded.age_max,top_age=excluded.top_age,blurb=excluded.blurb,note=excluded.note,sort=excluded.sort,active=1,updated_at=datetime('now');
INSERT INTO train_gifts(asin,cat,name,brand,age_min,age_max,top_age,blurb,note,sort,active) VALUES
('B07JVLJ99S','clothes','Cotton Train Pajamas','Popshion',2,7,NULL,'Long sleeve two-piece pajamas in 100% cotton.','The link opens one size. Pick yours on Amazon.',141,1),
('B07MYST6KL','clothes','Long Sleeve Train Pajamas','KikizYe',2,7,NULL,'A second train print for the child who will not take the first pair off.','The link opens one size. Pick yours on Amazon.',142,1),
('B0DG2CL1W1','clothes','Striped Train Shirt','DDSOL',2,7,NULL,'A navy long sleeve cotton shirt with a train on it.','The link opens one size. Pick yours on Amazon.',143,1),
('B0G2J9L6NX','clothes','Trains T-Shirt','Kachibud',2,6,NULL,'A soft cotton tee for a certified train lover.','The link opens one size. Pick yours on Amazon.',144,1),
('B0FC6M35SY','clothes','Train Hoodie','Akyzic',2,7,NULL,'A warm pullover with a pocket, for cold platforms.','The link opens one size. Pick yours on Amazon.',145,1),
('B0CY23GSD7','clothes','Railroad Socks in a Gift Box','HAPPYPOP',7,9,NULL,'Train socks that arrive in their own gift box.',NULL,146,1),
('B0DS3RX3JN','clothes','All Aboard Crew Socks','ooohyeah',4,10,NULL,'All aboard, on both feet.','Check the size range on Amazon.',147,1),
('B004NWLYRO','clothes','Trains, Planes and Trucks Lunch Box','Wildkin',3,9,NULL,'Insulated, wipes clean, and matches the Wildkin backpack and bottle.',NULL,148,1),
('B0C8JSTPM4','clothes','Thomas 3D Lunch Box','Thomas & Friends',3,7,NULL,'An insulated lunch box shaped around Thomas.',NULL,149,1),
('B07GBKBTBX','room','Choo Choo Train Toddler Bedding Set','Everyday Kids',2,5,NULL,'Comforter, two sheets and a reversible pillowcase for a toddler bed.',NULL,150,1),
('B07GC85YXR','room','Choo Choo Train Sheet and Pillowcase','Everyday Kids',2,5,NULL,'The matching fitted sheet and pillowcase, for laundry day.',NULL,151,1),
('B07QQ8VCWL','room','Trains, Planes and Trucks Toddler Bedding','Wildkin',2,5,NULL,'A four-piece cotton toddler bed in a bag with a comforter.',NULL,152,1),
('B07VKR9VQ6','room','3D Train Night Light','FULLOSUN',3,12,NULL,'A flat panel that looks like a train in the dark, with 16 colors and a remote.',NULL,153,1),
('B07V9KVFFC','room','Rechargeable Train Night Light','Tianhaixing',3,10,NULL,'A soft train lamp with touch and remote control. No cord by the bed.',NULL,154,1),
('B0CH3KK4WR','room','Train Throw Blanket','UNIKITTY',3,12,NULL,'A soft 40 by 50 inch throw for the couch or the car.',NULL,155,1),
('B0G4W24SZG','room','Glow in the Dark Train Wall Stickers',NULL,3,10,NULL,'A cartoon train and clouds that glow after lights out, and peel off later.',NULL,156,1),
('B01MD1BWEB','room','Ceramic Train Bank','Child to Cherish',3,12,NULL,'A keepsake ceramic bank, the kind that stays on a shelf for years.','Ceramic, so give it to a shelf and not to a toddler.',157,1),
('B0FP8LD6JJ','room','Wooden Locomotive Bank','Uniwooder',3,10,NULL,'A wooden engine with clear panels, so they can watch the coins pile up.',NULL,158,1),
('B014ELPSB6','small','Train in a Tin','Westminster',3,8,NULL,'A little train and track that live in a tin.',NULL,159,1),
('B0DBVXGZ46','small','Cargo Train Bath Toys, 3-Pack','SplashEZ',1,5,NULL,'A bath train with no holes, so there is nowhere for water to hide.',NULL,160,1)
ON CONFLICT(asin) DO UPDATE SET cat=excluded.cat,name=excluded.name,brand=excluded.brand,age_min=excluded.age_min,age_max=excluded.age_max,top_age=excluded.top_age,blurb=excluded.blurb,note=excluded.note,sort=excluded.sort,active=1,updated_at=datetime('now');
INSERT INTO train_gifts(asin,cat,name,brand,age_min,age_max,top_age,blurb,note,sort,active) VALUES
('B00PHWMNYW','small','Little Boat Train Bath Toys','Munchkin',1,4,NULL,'Boats that hook together like a train. Six pieces for bath time.',NULL,161,1),
('B0FVWWST4D','small','Pull Back Steam Trains, 2 Sets','Hanaive',3,8,NULL,'Two small steam trains with cars. Pull back and let go.',NULL,162,1),
('B0CF2FKPJH','small','Wooden Track Bullet Train','SAIBURAZ',3,7,NULL,'A bullet train for the wooden track they already have.',NULL,163,1),
('B0DS6LNZKG','small','Train Engineer Snoopy','Aurora',3,12,NULL,'A six inch Snoopy in an engineer''s cap.',NULL,164,1),
('B0FGDGVPSX','small','Little Engine That Could Talking Plush','YOTTOY',2,6,NULL,'A soft ten inch engine that says I think I can. Good with the book.',NULL,165,1),
('B0H6M8ZKPR','small','Red Train Plush','ELAINREN',3,8,NULL,'A stuffed locomotive, about 12 inches, for kids who sleep with their trains.',NULL,166,1),
('B0DZD1FN6D','small','Train Stampers, 24-Pack','Cinrobiye',3,8,NULL,'Two dozen train stamps for goody bags or a classroom.',NULL,167,1),
('B07PMFGHFM','small','Wooden Train Whistles, 12-Pack','Bedwina',3,10,NULL,'A dozen whistles for a train party. You have been warned.',NULL,168,1),
('B0GJ4338TM','small','24-Piece Train Party Favor Set','goldentime',3,8,NULL,'Bubbles, paints, brushes, magnets and more for goody bags.',NULL,169,1),
('B0H3WC47HX','small','Train Party Plates and Decorations for 20','MAISAIZHE',1,8,NULL,'Plates, napkins, cups, banner, balloons and tablecloth in one box.',NULL,170,1),
('B0DNF22GKN','small','Train Table Centerpieces, 9-Pack','BonBeeDesign',1,8,NULL,'Honeycomb trains and a railroad crossing for the cake table.',NULL,171,1),
('B009B7F6CA','travel','Water Wow Vehicles','Melissa & Doug',3,6,NULL,'Four boards that color with water and dry clear, so nothing gets on the seat.',NULL,172,1),
('B0FRTXYJKL','travel','Vehicles Reusable Water Color Pad','mushie',3,6,NULL,'Planes, trains and cars that appear with a wet brush.',NULL,173,1),
('B0CX4RLCXW','travel','microMAGS Travel Set','MAGNA-TILES',3,10,NULL,'Twenty-six small magnetic tiles that build on a tray table.',NULL,174,1),
('B000FGECAI','travel','Kanoodle','Educational Insights',7,99,NULL,'A pocket puzzle with 228 challenges, for the long middle of a trip.',NULL,175,1),
('B0CLBF64ZX','travel','Magnetic Drawing Face, 2-Pack','ArtCreativity',3,8,NULL,'The magnet wand and the face with no hair. Two of them, so nobody waits.',NULL,176,1),
('B099XCWH22','travel','Kids Travel Tray','PILLANI',3,8,NULL,'A lap tray with a tablet stand and pockets, so crayons stay off the floor.',NULL,177,1)
ON CONFLICT(asin) DO UPDATE SET cat=excluded.cat,name=excluded.name,brand=excluded.brand,age_min=excluded.age_min,age_max=excluded.age_max,top_age=excluded.top_age,blurb=excluded.blurb,note=excluded.note,sort=excluded.sort,active=1,updated_at=datetime('now');
UPDATE train_gifts SET active = 0 WHERE asin NOT IN ('B07KBQJV5H','B07DF91SF1','B09SLRX7V7','B0019JZ0HO','B004KU834Q','B00RMLUWGW','B0DVZMKD3X','B000JNE658','B01B1US01I','B0DHKS9PRL','B08GQZ7TCB','B07VCLZJY4','B0878YT5SV','B0DXNFN46C','B004RK7F2U','B08NWDQXLS','B000KEPCQI','B0FX3FJ7YN','B0BGG66875','B005AW85YG','B0C4HBYZW2','B077XKQNG9','B0DTHCZS1S','B0060FSV7I','B0876TVFGH','B01FH04300','B0BPMMBF66','B0CS7ZJCN9','B0DS6K5J1P','B0CS7YJ26D','B01D4T7GU0','B0B779GWC5','B0CQP2X8NR','B09FG7TQ44','B09ZY9NBFZ','B0DCZM3DL5','B0G6NMY8WL','B0FX5Q3VP9','B0GQ798HYG','B0DR3YLSFF','B0G53ZBTJN','B0G2767K6D','B0G42S29V9','B0CS7QR1MB','B0FN4T42QX','B01D6OD9QS','B07RS82BLQ','B07Z6SZ4JK','B0GGTMSMHL','B0DB1X66BZ','B004KU832S','B0FCSR9M6X','B0G29RWKXP','B0B7ZRBDPT','B001RG0LLE','B001RG7LDU','B004NHDW1K','B000EHJ8XE','B00BFCUJNU','B005NMH1TI','B002HHKC7A','B001EYTMRI','B000M5JZMM','B0006KQHOW','B08YP9JRHP','B0CV2BX49N','B0CV2C4RM4','B08HVZC9BK','B0CV2KBZMM','B01BN24572','B0G2T3YJ43','B0DRW5957B','B0G2T3FBK7','B09XWPF29F','B07BGLZ7WK','B0943FHF91','B07P5P3RQ5','B0F9W92F1L','B078WMKZS5','B0CQ1FPW65','B07VMBN62M','B0B4ZKNXSV','B08351H52R','B0CCVKZ4L4','B0CWLB8SJ2','B0D7SNY7ZH','B0D7QCR2R5','B09S38DQ1T','B0FQBL24TK','B0FJRMWQ4H','B0F21SXVX6','B079KKTVSW','B0FJZ2FVM4','B0000658L5','B00IL7IFP6','B08D36L8P7','B0CGZHFMS7','B01LXD64G0','B0BLJG8VKL','0448405202','1452109206','1452152179','0547718985','0688149006','1632176106','1536209856','B0CR8X6MPD','0694011673','0553520989','1788683285','180507038X','1426307772','1416994157','146545361X','0744056446','B0F8PKN4B7','B0HF9MRQTG','B0FJVHRJMM','B0BJHGS1H6','B0CYHC3GM5','B0GGCDMDP8','B0GS44PRMD','B0H7QLCY2K','B08QDPC5XJ','B08S2SYMX5','B0DBHJVNYG','B0D2VVLLTJ','B0FSDQRCBQ','B002HNGF84','B0CWRSZDPD','1805318020','1805070045','1523511273','2764320981','0486440095','B0CKHTYYX6','B0FJDSW87R','B00S6V14U0','B016U0TYT6','B07FQ6FWFS','B07JVLJ99S','B07MYST6KL','B0DG2CL1W1','B0G2J9L6NX','B0FC6M35SY','B0CY23GSD7','B0DS3RX3JN','B004NWLYRO','B0C8JSTPM4','B07GBKBTBX','B07GC85YXR','B07QQ8VCWL','B07VKR9VQ6','B07V9KVFFC','B0CH3KK4WR','B0G4W24SZG','B01MD1BWEB','B0FP8LD6JJ','B014ELPSB6','B0DBVXGZ46','B00PHWMNYW','B0FVWWST4D','B0CF2FKPJH','B0DS6LNZKG','B0FGDGVPSX','B0H6M8ZKPR','B0DZD1FN6D','B07PMFGHFM','B0GJ4338TM','B0H3WC47HX','B0DNF22GKN','B009B7F6CA','B0FRTXYJKL','B0CX4RLCXW','B000FGECAI','B0CLBF64ZX','B099XCWH22');
UPDATE train_gifts SET kelsey_note = (SELECT i.kelsey_take FROM gift_items i WHERE i.asin = train_gifts.asin AND i.curated = 1) WHERE asin IN ('B0DVZMKD3X','B08YP9JRHP','B00RMLUWGW','B0878YT5SV','B0DXNFN46C','B0F8PKN4B7','B0G2T3YJ43','B0G2T3FBK7','B0CV2BX49N');
-- the hourly Creators API refresh (rally-gift-hub, refreshAll) reads this list
DELETE FROM gift_watch WHERE source = 'train' AND asin NOT IN (SELECT asin FROM train_gifts WHERE active = 1);
INSERT OR IGNORE INTO gift_watch(asin, source) SELECT asin, 'train' FROM train_gifts WHERE active = 1;
