-- Los Angeles guide lead image (Dec 19 2026): Matt's own line drawing of the downtown skyline with Santa's sleigh.
-- rtt-images uses this row for the guide's og:image, twitter:image, structured-data images and the event image sitemap.
INSERT OR REPLACE INTO rtt_event_images (slug, file, alt, caption, title, free, lang, cur, updated_at) VALUES (
  'california-events/los-angeles/best-christmas-activities',
  'christmas-events-los-angeles-2026-skyline',
  'Line drawing of the downtown Los Angeles skyline and palm trees, with Santa''s sleigh and reindeer flying above the towers',
  'Christmas events in Los Angeles for kids and families, 2026',
  'Christmas Events in Los Angeles 2026',
  NULL, 'en-US', NULL, datetime('now'));
