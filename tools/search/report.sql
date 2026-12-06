-- What people search for on rallytakesthetrain.com (header search). Run any block:
--   cd ~/sitemaps && npx wrangler d1 execute rally-offers --remote --command "<paste one query>"
-- 1. Top searches, last 7 days
SELECT q, SUM(n) searches, SUM(picks) opened, SUM(enters) to_finder, SUM(zero) no_results FROM search_log WHERE day >= date('now','-7 days') GROUP BY q ORDER BY searches DESC LIMIT 50;
-- 2. Searches with no results (what to add), last 14 days
SELECT q, country, SUM(zero) times FROM search_log WHERE day >= date('now','-14 days') AND zero > 0 GROUP BY q, country ORDER BY times DESC LIMIT 50;
-- 3. Searches people gave up on (results, but nothing opened)
SELECT q, SUM(n) searches, SUM(left_) left_without_opening FROM search_log WHERE day >= date('now','-14 days') GROUP BY q HAVING left_without_opening * 2 >= searches AND searches >= 3 ORDER BY left_without_opening DESC LIMIT 50;
-- 4. What gets opened for each search
SELECT q, type, url, SUM(n) opens FROM search_picks WHERE day >= date('now','-14 days') GROUP BY q, url ORDER BY opens DESC LIMIT 50;
-- 5. Find-it-for-me requests waiting for an answer
SELECT id, at, email, wants, place, city, country, page FROM search_requests WHERE status = 'new' ORDER BY at;
-- 6. Mark one answered:  UPDATE search_requests SET status='answered', answered_at=datetime('now'), note='...' WHERE id=?;
