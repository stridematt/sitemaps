-- US English event pages with everything the images need. Save the output as rows.json:
--   npx wrangler d1 execute rally-events --remote --json --file export_rows.sql > rows.json
SELECT pg.slug||'|'||COALESCE(pg.title,e.canonical_name,'')||'|'||COALESCE(p.name,'')||'|'||COALESCE(substr(p.subdivision_iso,4),'')||'|'||
       COALESCE(ed.start_date,'')||'|'||COALESCE(ed.end_date,'')||'|'||COALESCE(ed.is_free,'')||'|'||COALESCE(e.kind,'') r
FROM pages pg JOIN events_v3 e ON e.event_id=pg.event_id
LEFT JOIN places p ON p.place_id=e.place_id
LEFT JOIN editions ed ON ed.event_id=pg.event_id AND ed.season=2026
WHERE pg.kind='event' AND pg.status='live' AND pg.lang='en-US' AND COALESCE(ed.status,'')<>'cancelled'  -- cancelled events get no image
ORDER BY pg.slug;
