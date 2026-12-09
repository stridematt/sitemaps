-- Dec 9 2026: Ice Skating at Harris Pavilion. The January 6 to February 28 range row made the weekend page's structured
-- data start the event on January 6 although it is open today; the daily rows to January 3 stay, and the edition still
-- ends February 28. Removes one future occurrence row; nothing past is touched.
DELETE FROM occurrences WHERE edition_id=(SELECT edition_id FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='ice-skating-at-harris-pavilion-manassas-va') AND season=2026) AND date='2027-01-06';
SELECT COUNT(*) AS skating_rows FROM occurrences WHERE edition_id=(SELECT edition_id FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug='ice-skating-at-harris-pavilion-manassas-va') AND season=2026);
