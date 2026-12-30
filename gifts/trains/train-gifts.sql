-- Built by gifts/trains/build_sql.py from cats.psv and catalog.psv. Do not edit by hand.
CREATE TABLE IF NOT EXISTS train_gift_cats (key TEXT PRIMARY KEY, name TEXT NOT NULL, h2 TEXT NOT NULL, intro TEXT NOT NULL, sort INTEGER NOT NULL, active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS train_gifts (asin TEXT PRIMARY KEY, cat TEXT NOT NULL, name TEXT NOT NULL, brand TEXT, age_min INTEGER NOT NULL, age_max INTEGER NOT NULL, top_age INTEGER, blurb TEXT NOT NULL, note TEXT, kelsey_note TEXT, sort INTEGER NOT NULL, active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT (datetime('now')), updated_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS train_gifts_cat ON train_gifts(cat, active, sort);
UPDATE train_gift_cats SET active = 0;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('wooden','Wooden train sets','Wooden train sets','The first train for most kids. Nearly every brand''s track fits every other brand''s, so you can start small.',1,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('tables','Track, bridges and tables','Track, bridges and train tables','What to give when they already have the trains.',2,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('electric','Thomas, Lionel and subway sets','Thomas, Lionel and subway train sets','Sets with their own track. None of it joins wooden track, so check what they have first.',3,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('building','LEGO and building kits','LEGO trains and building kits','Build it first, then play with it. DUPLO for the little ones, LEGO City from about 6 or 7.',4,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('books','Train books','Train books for kids','One for each kind of listener, from a board book for toddlers to real railroad history.',5,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('baby','Toddler trains','Trains for toddlers','Chunky trains for small hands. Always check the age on the box.',6,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('games','Games, crafts and dress up','Train games, crafts and dress up','For rainy days, long rides and the child who already has every train.',7,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES('model','Model railroads','Model railroads for teens and grown-ups','The hobby kind, for ages 14 and up.',8,1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;
INSERT INTO train_gifts(asin,cat,name,brand,age_min,age_max,top_age,blurb,note,sort,active) VALUES
('B07KBQJV5H','wooden','Take-Along Railroad Wooden Play Set','Melissa & Doug',3,6,3,'A 17-piece tabletop railroad with three trains, a truck and animals that packs up and goes with you.',NULL,1,1),
('B000JNE658','wooden','Classic Wooden Figure Eight Train Set','Melissa & Doug',3,6,NULL,'A 22-piece figure eight and nothing extra. The one to buy if you want to see whether trains stick.',NULL,2,1),
('B09SLRX7V7','wooden','110-Piece Wooden Train Set','Tiny Land',3,7,NULL,'Enough track in one box for a layout that covers the rug, and it fits the wooden track you may already own.',NULL,3,1),
('B004KU834Q','wooden','Classic Figure 8 Set','BRIO',2,6,2,'A 22-piece figure 8 with a train, a depot and trees. Simple to build, and every BRIO piece you add later fits.',NULL,4,1),
('B00RMLUWGW','wooden','My First Railway Beginner Pack','BRIO',1,3,NULL,'BRIO''s toddler railway, made for 18 months and up, with a rainbow bridge and a rattle wagon.',NULL,5,1),
('B0DVZMKD3X','wooden','World Pull Back Train Set 36102','BRIO',3,5,NULL,'Pull the train back, let go, and it runs the wooden loop with no batteries.',NULL,6,1),
('B0878YT5SV','wooden','Treetops Train Set','Tender Leaf Toys',3,6,NULL,'A woodland railway in painted wood, for the child who makes up a story while the train goes around.',NULL,7,1),
('B0DXNFN46C','wooden','World Space Station Set','BRIO',3,6,NULL,'A 40-piece wooden railway that goes to space, with a station, a rover and a glowing alien.',NULL,8,1),
('B01D6OD9QS','wooden','Amtrak Wooden Train Set','Daron',3,7,NULL,'A 20-piece licensed Amtrak set: a locomotive, a dining car, ten pieces of track and scenery.',NULL,9,1),
('B005AW85YG','tables','52-Piece Wooden Track Expansion','Right Track Toys',3,8,NULL,'Eighteen feet of extra wooden track that fits the major wooden railway brands.',NULL,10,1),
('B0DTHCZS1S','tables','Wooden Bridge and Tunnel','SainSmart Jr.',3,7,NULL,'A hardwood bridge with a tunnel underneath, so one train can go over while another goes through.',NULL,11,1),
('B01FH04300','tables','Battery Powered Engine','Hape',3,6,NULL,'A small battery engine that pulls wooden cars around the track by itself.',NULL,12,1),
('B0FX3FJ7YN','tables','32-Inch Wooden Train Table','Best Choice Products',3,6,NULL,'A small-room train table: 56 pieces, a reversible top and a storage drawer.',NULL,13,1),
('B0G2767K6D','electric','Easy Connect Track Kit with Percy','Thomas & Friends',3,6,NULL,'A push along Percy and 22 easy connect track pieces, in a reusable bag.',NULL,14,1),
('B0CS7ZJCN9','electric','Pennsylvania Flyer Battery Train Set','Lionel',4,10,5,'A Lionel set made for kids 4 and up: battery powered, so there is no transformer to plug in.',NULL,15,1),
('B0CS7QR1MB','electric','Lionel Thomas Battery Train Set','Lionel',4,8,NULL,'Thomas as a real running Lionel set, battery powered, for ages 4 and up.',NULL,16,1),
('B07RS82BLQ','electric','New York City Subway Set with Track','Daron',3,8,NULL,'A battery-operated three-car MTA subway train with its own track, about 39 by 25 inches.',NULL,17,1),
('B08YP9JRHP','building','DUPLO Number Train 10954','LEGO',1,3,NULL,'Twenty-three big bricks, a train to pull and numbers to stack, for 18 months and up.',NULL,18,1),
('B0CV2BX49N','building','DUPLO Interactive Adventure Train 10427','LEGO',2,5,NULL,'A 57-piece DUPLO train with sounds and action bricks.',NULL,19,1),
('B0G2T3YJ43','building','City Classic Beach Streetcar 60506','LEGO',7,12,7,'A 693-piece trolley with five minifigures. Looks good on a shelf, plays well off it.',NULL,20,1)
ON CONFLICT(asin) DO UPDATE SET cat=excluded.cat,name=excluded.name,brand=excluded.brand,age_min=excluded.age_min,age_max=excluded.age_max,top_age=excluded.top_age,blurb=excluded.blurb,note=excluded.note,sort=excluded.sort,active=1,updated_at=datetime('now');
INSERT INTO train_gifts(asin,cat,name,brand,age_min,age_max,top_age,blurb,note,sort,active) VALUES
('B0G2T3FBK7','building','City Vintage Steam Train 60511','LEGO',7,12,NULL,'A classic steam engine to build, for a child ready for a bigger set.',NULL,21,1),
('B09XWPF29F','building','City Express Passenger Train 60337','LEGO',7,12,NULL,'A remote controlled passenger train with working headlights and 24 track pieces.',NULL,22,1),
('B07BGLZ7WK','building','City Train Tracks 60205','LEGO',5,12,NULL,'Twenty more pieces of LEGO track: straight, curved and flexible.',NULL,23,1),
('B0943FHF91','building','Metal Model Train Building Kit','Lucky Doug',8,14,8,'A 340-piece metal train to build, for ages 8 and up.',NULL,24,1),
('B0BLJG8VKL','books','Rally Takes the Train','Kelsey Lizee Cecil',1,8,NULL,'Our own book. A corgi takes his first train ride to see his grandparents, painted by hand in watercolor.',NULL,25,1),
('0688149006','books','Freight Train','Greenwillow Books',1,4,NULL,'A Caldecott Honor classic: colors, car names and a train that blurs as it goes.',NULL,26,1),
('1452152179','books','Steam Train, Dream Train board book','Chronicle Books',1,4,NULL,'The same bedtime train in thick board pages.',NULL,27,1),
('180507038X','books','Look Inside Trains','Usborne',5,8,NULL,'A lift-the-flap look at how trains work and famous trains from around the world.',NULL,28,1),
('1416994157','books','Locomotive','Simon & Schuster',5,10,NULL,'The Caldecott Medal winner about crossing the country by steam in 1869.',NULL,29,1),
('0744056446','books','Eyewitness Train','DK',8,12,10,'The story of the railroads in photos and captions, for a child who wants the details.',NULL,30,1),
('B079KKTVSW','baby','ABC Musical Train','MEGA BLOKS',1,3,1,'Fifty big blocks and a rolling train that plays music, for ages 1 and up.',NULL,31,1),
('B00IL7IFP6','baby','Train, Blue','Green Toys',2,5,NULL,'A chunky plastic train with no metal axles and no batteries, happy on the floor or at the beach.',NULL,32,1),
('B0F8PKN4B7','games','Ticket to Ride','Days of Wonder',8,99,9,'Collect train cards and claim routes across North America. Two to five players, 30 to 60 minutes.',NULL,33,1),
('B0HF9MRQTG','games','Ticket to Ride: First Journey','Days of Wonder',6,10,6,'The younger version of the family favorite: a simpler map, and a game that ends in about 30 minutes.',NULL,34,1),
('B0FJVHRJMM','games','Design Your Own Railroad Floor Puzzle','Melissa & Doug',4,7,4,'A 48-piece floor puzzle that becomes a railroad, with two wind-up trains to run on it.',NULL,35,1),
('B009B7F6CA','games','Water Wow Vehicles','Melissa & Doug',3,6,NULL,'Four boards that color with water and dry clear, so nothing gets on the seat.',NULL,36,1),
('B016U0TYT6','games','8 Wooden Train Cars to Paint','Orbrium',3,8,NULL,'Eight unpainted cars, 12 paints and brushes. When they dry, they run on wooden track.',NULL,37,1),
('B002HNGF84','games','Wooden Train Whistle','Maple Landmark',3,12,NULL,'Made in the USA, and it comes with a chart of what each whistle blast means.',NULL,38,1),
('B08S2SYMX5','games','Conductor Dress-Up Set','Dondor',3,8,NULL,'Hat, whistle and neckerchief, which is all it takes to become the conductor.',NULL,39,1),
('B004NHDW1K','model','Rail Chief HO Train Set, 130 Pieces','Bachmann',14,99,NULL,'Locomotive, cars, track, power pack and speed controller: 130 pieces, everything for a first railroad.',NULL,40,1)
ON CONFLICT(asin) DO UPDATE SET cat=excluded.cat,name=excluded.name,brand=excluded.brand,age_min=excluded.age_min,age_max=excluded.age_max,top_age=excluded.top_age,blurb=excluded.blurb,note=excluded.note,sort=excluded.sort,active=1,updated_at=datetime('now');
INSERT INTO train_gifts(asin,cat,name,brand,age_min,age_max,top_age,blurb,note,sort,active) VALUES
('B0G29RWKXP','model','Amtrak Pacific Surfliner N Scale Set','Kato',14,99,NULL,'The train Rally rides in our book, as a scale model: a Charger locomotive and Surfliner cars.',NULL,41,1)
ON CONFLICT(asin) DO UPDATE SET cat=excluded.cat,name=excluded.name,brand=excluded.brand,age_min=excluded.age_min,age_max=excluded.age_max,top_age=excluded.top_age,blurb=excluded.blurb,note=excluded.note,sort=excluded.sort,active=1,updated_at=datetime('now');
CREATE TABLE IF NOT EXISTS train_gift_picks (asin TEXT PRIMARY KEY, who TEXT NOT NULL, why TEXT NOT NULL, catch TEXT NOT NULL);
INSERT INTO train_gift_picks(asin,who,why,catch) VALUES
('B07KBQJV5H','A 3 year old''s first railroad, in a home with no room to leave track out.','It packs up and goes to a grandparent''s house. Most sets here need a bin and a patch of floor.','Three trains share a small loop, so a child who gets hooked will want more track soon.'),
('B000JNE658','Anyone not sure yet whether trains will stick.','The same number of pieces as the BRIO figure 8, usually for a lot less.','Track and trains only, with little scenery to build a story around.'),
('B09SLRX7V7','A child who already loves trains and wants a layout that covers the rug.','The most track of any wooden set we kept, and it joins the wooden track you may already own.','110 pieces to pick up. Plan on a big bin.'),
('B004KU834Q','A 2 year old whose family plans to keep adding to it.','Rated from age 2, when most wooden sets start at 3, and it grows with every BRIO piece you add.','You pay for the BRIO name. The Melissa & Doug figure eight has as many pieces for less.'),
('B00RMLUWGW','A toddler from 18 months who is not ready for a regular wooden set.','The one wooden railway here made for under 2.','It costs more than many bigger sets, and they will outgrow the toddler pieces.'),
('B0DVZMKD3X','A 3 year old who wants the train to go by itself.','It moves without batteries, so there is nothing to charge or replace.','It runs, then it stops. Someone has to pull it back again, and again.'),
('B0878YT5SV','A child who makes up a story while the train goes around.','We kept it for the painted woodland scenery. The plain figure 8 sets are more about track.','They push it themselves. Pick the pull back set for a child who wants it to go.'),
('B0DXNFN46C','A 4 year old who loves space as much as trains.','The only set here with a rover and an alien, and it still joins other BRIO track.','One of the most expensive wooden sets here, and a lot to spend if space is a phase.'),
('B01D6OD9QS','A child about to ride Amtrak, or just home from it.','Real Amtrak markings on a set that fits other wooden track. Most wooden trains are made up ones.','Only two train cars and ten pieces of track, and nothing is powered.'),
('B005AW85YG','A child whose layout always runs out of track.','Eighteen feet of plain, useful track. Smaller packs only finish a loop.','Track only, so it can look like a dull box to open. Add one engine.'),
('B0DTHCZS1S','A child who has a loop and needs a reason to rebuild it.','One train goes over while another goes under, which a tunnel alone cannot do.','It is one piece. They need track and trains already.'),
('B01FH04300','A child with wooden track whose trains only move when pushed.','One engine makes the whole railroad they own run. No new set needed.','It uses batteries, and it is one more small thing to lose. Check the battery size on the listing.'),
('B0FX3FJ7YN','A family tired of stepping on track in a small room.','At 32 inches it fits where bigger tables, some close to four feet long, will not. It has a drawer too.','You have to put it together, and a big layout will not fit on top.'),
('B0G2767K6D','A Thomas fan who likes building the track as much as running the engine.','Track, an engine and a bag to keep it in. Many Thomas gifts are an engine with no track.','Percy is a push along, not motorized, and this track does not join wooden track.'),
('B0CS7ZJCN9','A 5 year old ready for a train set that feels like the real thing.','Lionel made it for ages 4 and up, with no transformer to plug in. Most model trains start at 14.','It needs batteries and a good stretch of floor, and the track fits only other Ready to Play sets.'),
('B0CS7QR1MB','A Thomas fan who has outgrown the small engines.','Thomas as a full Lionel set, so the character they love comes on a bigger railroad.','It will not run on any Thomas track they already own.'),
('B07RS82BLQ','A city kid, or one who came home talking about the subway.','A three car subway that runs on its own track. Most subway toys just sit on a shelf.','The loop takes about 39 by 25 inches of floor, and it needs batteries.'),
('B08YP9JRHP','A toddler from 18 months who likes stacking and pushing.','A train, a building toy and a counting toy in one box. It is one of the lower priced DUPLO sets here.','There is no track, and the box says 18 months, so wait if they just turned one.'),
('B0CV2BX49N','A 2 year old who loves a button that makes something happen.','It makes sounds and responds to action bricks. The Number Train only rolls.','It makes sounds. You will hear all of them.'),
('B0G2T3YJ43','A 7 year old ready for a first big LEGO build.','693 pieces and five minifigures, and it still looks good on a shelf after.','It is a streetcar to push, with no motor. Remote control fans should look at the passenger train.')
ON CONFLICT(asin) DO UPDATE SET who=excluded.who,why=excluded.why,catch=excluded.catch;
INSERT INTO train_gift_picks(asin,who,why,catch) VALUES
('B0G2T3FBK7','A child who likes old steam engines more than fast trains.','The classic steam engine of our LEGO picks. The others are modern or a streetcar.','Not motorized, so it is a build first and a runner second.'),
('B09XWPF29F','A child who wants a LEGO train that really drives.','Remote control, working headlights and track in the same box. Our other LEGO City picks do not run.','It is a big gift, it needs batteries, and it does not fit DUPLO track.'),
('B07BGLZ7WK','A child who already has a LEGO City train.','It is hard to get wrong. Twenty more pieces that fit any LEGO City train.','No use at all without a LEGO City train, and it does not fit DUPLO.'),
('B0943FHF91','An 8 year old who would rather build with metal than bricks.','A metal kit, for a child who already has plenty of LEGO.','340 small pieces. Clear a table and keep it away from younger kids.'),
('B0BLJG8VKL','A child about to take a first train trip or visit grandparents.','It is about the ride itself, from packing the suitcase to seeing who is waiting. Every page is real watercolor.','Kelsey wrote it, so we are not neutral. It is a story, not a book of train facts.'),
('0688149006','A 1 to 3 year old learning colors.','Bold pictures and very few words, so a wiggly toddler gets to the end.','It is over in a minute. Expect to read it again right away.'),
('1452152179','A train lover who fights bedtime.','A rhyming night train with thick pages they can hold. The hardcover is the same story with paper pages.','It is long for a board book, so save it for a child who will sit still.'),
('180507038X','A child who asks how everything works.','Flaps to lift, so they find the answers themselves.','Flaps tear. It is better for a careful 5 year old than a rough 3 year old.'),
('1416994157','A 5 to 10 year old who likes true stories.','A Caldecott Medal winner about crossing the country by steam in 1869. Most train books are for toddlers.','There is a lot to read. It may take more than one bedtime.'),
('0744056446','A 10 year old who corrects you about trains.','Real photos and railroad history, for a child too old for picture books.','It is facts and captions, with no story to follow.'),
('B079KKTVSW','A one year old who likes to dump, stack and push.','Made for ages 1 and up. The DUPLO train says 18 months.','It plays music, and there are 50 blocks to pick up.'),
('B00IL7IFP6','A 2 year old who takes trains outside.','Fine at the beach or in the yard, with no batteries and no metal to rust. Wooden trains need to stay dry.','It does not run on track.'),
('B0F8PKN4B7','A family with kids 8 and up who want one game for everyone.','Easy enough for a child and still fun for the grown-ups. Many train games are only for kids.','Lots of tiny train pieces, and a game can take an hour. Keep it from toddlers.'),
('B0HF9MRQTG','A 6 or 7 year old who wants to play what the big kids play.','The simpler Ticket to Ride, done in about 30 minutes.','They will grow into the full game, so skip this one if your youngest player is 8.'),
('B0FJVHRJMM','A 4 year old who likes puzzles and trains.','The puzzle turns into a railroad with two wind up trains. Most train puzzles go back in the box.','48 pieces take up floor, and one lost piece leaves a gap in the track.'),
('B009B7F6CA','A 3 to 6 year old on a real train ride.','It colors with water and dries clear, so nothing gets on the seat.','It shows all kinds of vehicles, not just trains, and you need water to refill the pen.'),
('B016U0TYT6','A child who likes to make things and has wooden track.','Eight cars that run on the track once they dry. Most craft trains end up on a shelf.','It is real paint. Cover the table and allow time to dry.'),
('B002HNGF84','The child who already runs the railroad at home.','It sounds like a train and comes with a chart of what each whistle blast means.','It is loud. In the car, too.'),
('B08S2SYMX5','A child who plays conductor and hands out tickets.','Hat, whistle and neckerchief, with no costume size to guess.','Another whistle. You have been warned.'),
('B004NHDW1K','A teen or grown-up starting a first model railroad.','Track, power pack and speed controller are all in the box. Many model trains sell those separately.','It plugs in, it is rated 14 and up, and it needs a spot where it can stay set up.')
ON CONFLICT(asin) DO UPDATE SET who=excluded.who,why=excluded.why,catch=excluded.catch;
INSERT INTO train_gift_picks(asin,who,why,catch) VALUES
('B0G29RWKXP','A teen or adult collector who loves the California coast line.','The Pacific Surfliner is the train Rally rides in our book.','A collector''s model, not a toy. Track and power are sold separately.')
ON CONFLICT(asin) DO UPDATE SET who=excluded.who,why=excluded.why,catch=excluded.catch;
UPDATE train_gifts SET active = 0 WHERE asin NOT IN ('B07KBQJV5H','B000JNE658','B09SLRX7V7','B004KU834Q','B00RMLUWGW','B0DVZMKD3X','B0878YT5SV','B0DXNFN46C','B01D6OD9QS','B005AW85YG','B0DTHCZS1S','B01FH04300','B0FX3FJ7YN','B0G2767K6D','B0CS7ZJCN9','B0CS7QR1MB','B07RS82BLQ','B08YP9JRHP','B0CV2BX49N','B0G2T3YJ43','B0G2T3FBK7','B09XWPF29F','B07BGLZ7WK','B0943FHF91','B0BLJG8VKL','0688149006','1452152179','180507038X','1416994157','0744056446','B079KKTVSW','B00IL7IFP6','B0F8PKN4B7','B0HF9MRQTG','B0FJVHRJMM','B009B7F6CA','B016U0TYT6','B002HNGF84','B08S2SYMX5','B004NHDW1K','B0G29RWKXP');
UPDATE train_gifts SET kelsey_note = (SELECT i.kelsey_take FROM gift_items i WHERE i.asin = train_gifts.asin AND i.curated = 1) WHERE asin IN ('B0DVZMKD3X','B08YP9JRHP','B00RMLUWGW','B0878YT5SV','B0DXNFN46C','B0F8PKN4B7','B0G2T3YJ43','B0G2T3FBK7','B0CV2BX49N');
-- the hourly Creators API refresh (rally-gift-hub, refreshAll) reads this list
DELETE FROM gift_watch WHERE source = 'train' AND asin NOT IN (SELECT asin FROM train_gifts WHERE active = 1);
INSERT OR IGNORE INTO gift_watch(asin, source) SELECT asin, 'train' FROM train_gifts WHERE active = 1;
