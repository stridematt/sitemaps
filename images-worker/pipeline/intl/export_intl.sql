-- Non-US event pages with their own-language details. Save as intl_rows.json (list of the JSON arrays below, see build_intl.py):
--   npx wrangler d1 execute rally-events --remote --json --file export_intl.sql > intl_raw.json
SELECT json_array(pg.slug,COALESCE(pg.lang,''),COALESCE(pg.title,''),COALESCE(d.locality,''),COALESCE(d.city,''),COALESCE(d.region,''),
  COALESCE(d.country,''),COALESCE(d.first_date,ed.start_date,''),COALESCE(d.end_date,ed.end_date,''),COALESCE(d.is_free,ed.is_free),COALESCE(e.kind,'')) r
FROM pages pg JOIN events_v3 e ON e.event_id=pg.event_id LEFT JOIN page_detail d ON d.slug=pg.slug
LEFT JOIN editions ed ON ed.event_id=pg.event_id AND ed.season=2026
WHERE pg.kind='event' AND pg.status='live' AND COALESCE(pg.lang,'')<>'en-US' AND NOT EXISTS (SELECT 1 FROM editions x WHERE x.event_id=pg.event_id AND x.status='cancelled') ORDER BY pg.slug;
