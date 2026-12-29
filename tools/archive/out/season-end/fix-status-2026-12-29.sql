-- Dec 29 2026: cards archived as "live" during the refresh and later taken off their guides
-- (so the season end capture could not update them). 182 have ended: mark them past.
-- Two are older copies of cards still on the page under a new card id: mark them removed.
UPDATE guide_card_archive SET status='removed', status_note='Duplicate: the card is on the guide as ev-jacksonville-glowing-gardens'
 WHERE season=2026 AND guide_path='/florida-events/jacksonville/best-christmas-activities' AND card_id='ev-glowing-gardens-jacksonville-fl';
UPDATE guide_card_archive SET status='removed', status_note='Duplicate: the card is on the guide as ev-kansas-city-holiday-reflections'
 WHERE season=2026 AND guide_path='/missouri-events/kansas-city/best-christmas-activities' AND card_id='ev-kansas-city-holiday-reflections-at-union-station';
UPDATE guide_card_archive SET status='past'
 WHERE season=2026 AND status='live' AND source<>'Season end capture Dec 29 2026' AND last_date < '2026-12-29';
