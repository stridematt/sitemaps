-- Per-city readiness, straight from D1 (run: npx wrangler d1 execute rally-events --remote --file tools/ce/coverage.sql)
-- A city is ready to scale when: every live church has verified Dec 24 services, a profile, design 'edge1' and coordinates,
-- and the city has a "city:<id>" profile (events with lat/lng, trains, hubs; "guide_sync": true keeps its guide page in step).
SELECT ci.city_id,
  COUNT(DISTINCT c.church_id) AS churches,
  COUNT(DISTINCT CASE WHEN c.status='live' AND EXISTS (SELECT 1 FROM ce_services s WHERE s.church_id=c.church_id AND s.season=2026 AND s.service_date='2026-12-24' AND s.status='live' AND s.verified=1) THEN c.church_id END) AS verified_eve,
  COUNT(DISTINCT CASE WHEN c.design='edge1' THEN c.church_id END) AS edge_pages,
  COUNT(DISTINCT CASE WHEN EXISTS (SELECT 1 FROM ce_profiles p WHERE p.profile_id=c.church_id) THEN c.church_id END) AS with_profile,
  COUNT(DISTINCT CASE WHEN c.lat IS NULL THEN c.church_id END) AS missing_coords,
  EXISTS (SELECT 1 FROM ce_profiles p WHERE p.profile_id='city:'||ci.city_id) AS city_profile,
  EXISTS (SELECT 1 FROM ce_profiles p WHERE p.profile_id='city:'||ci.city_id AND p.json LIKE '%"guide_sync": true%') AS guide_sync
FROM ce_cities ci LEFT JOIN ce_churches c ON c.city_id=ci.city_id
GROUP BY ci.city_id ORDER BY verified_eve DESC;
