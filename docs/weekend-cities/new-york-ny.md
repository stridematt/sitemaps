# New York City this-weekend page (Dec 7 2026, the first city)

Settings: `worker/src/wk-cities/new-york-ny.js`. Tests: `worker/test/wk-city-new-york-ny.test.mjs` (the checks every city
passes) and `worker/test/wkmove.test.mjs` (the deep tests every section was built against).

- Old base `/christmas-events/new-york-ny`, guide `/new-york-events/new-york-city/best-christmas-activities`, page
  `/new-york-events/new-york-city/best-christmas-activities/this-weekend`.
- Areas: the five boroughs by ZIP prefix (100 to 102 Manhattan, 112 Brooklyn, 104 The Bronx, 103 Staten Island, 110,
  111, 113, 114, 116 Queens), everything else "Beyond the five boroughs". `hood()` splits Manhattan into Lower Manhattan,
  Downtown, Chelsea and Flatiron, Midtown, the Upper East and West Sides, and Harlem and Upper Manhattan.
- Landmark: Rockefeller Center (`main` the tree). Getting around: the MTA's weekend service changes.
- Stay22 map: Midtown Manhattan (40.7587, -73.9787), campaign `nyc-this-weekend-map`.
- Everything on the page was first built for NYC: the full PR history is in the playbook, section 11. Live check 34 of 34
  on Dec 7.
