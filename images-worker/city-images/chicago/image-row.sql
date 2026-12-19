-- Chicago guide lead image (Dec 18 2026): Matt's own Canva line drawing of Cloud Gate with Santa's sleigh.
-- rtt-images uses this row for the guide's og:image, twitter:image, structured-data images and the event image sitemap.
INSERT OR REPLACE INTO rtt_event_images (slug, file, alt, caption, title, free, lang, cur, updated_at) VALUES (
  'illinois-events/chicago/best-christmas-activities',
  'christmas-events-chicago-2026-bean',
  'Line drawing of Chicago''s Cloud Gate, the Bean, reflecting the city skyline, with Santa''s sleigh and reindeer flying between the towers',
  'Christmas events in Chicago for kids and families, 2026',
  'Christmas Events in Chicago 2026',
  NULL, 'en-US', NULL, datetime('now'));
