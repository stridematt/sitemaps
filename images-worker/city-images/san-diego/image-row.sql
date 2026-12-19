-- San Diego guide lead image (Dec 19 2026): Matt's own line drawing of the skyline with Santa's sleigh.
-- rtt-images uses this row for the guide's og:image, twitter:image, structured-data images and the event image sitemap.
INSERT OR REPLACE INTO rtt_event_images (slug, file, alt, caption, title, free, lang, cur, updated_at) VALUES (
  'california-events/san-diego/best-christmas-activities',
  'christmas-events-san-diego-2026-skyline',
  'Line drawing of the San Diego skyline and palm trees, with Santa''s sleigh and reindeer flying above the towers',
  'Christmas events in San Diego for kids and families, 2026',
  'Christmas Events in San Diego 2026',
  NULL, 'en-US', NULL, datetime('now'));
