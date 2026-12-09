# Claim: Alabama region guides, state flagship and merge
- Agent/session: https://claude.ai/code/session_01HeXbASnxihUG2U4tZNt37f
- Branch: al/regions (then one branch per guide)
- Started: 2026-12-09 Pacific
- Scope: North Alabama guide (Huntsville, Decatur, Albertville, Gadsden), Mobile and the Gulf Coast guide (Mobile, Daphne,
  Saraland, Foley), Alabama state guide /alabama-events/best-christmas-activities, suburbs into the Birmingham and
  Montgomery city guides, Alabama redirects and breadcrumbs. Split recorded in docs/alabama-regions.md.
- Files I will change: tools/regions/va/*.py (state-aware, Virginia output unchanged), tools/regions/al/*, worker/src/wk-cities/*-al.js,
  worker/src/wk-cities/index.js, worker/src/flagship-pages.js, worker/src/index.js (AL redirects, crumbs, holds), worker/test/*al*
- Files I will regenerate: tools/regions/al/*.sql
- Status: every guide done and released (North Alabama #899/#900, Gulf Coast #916/#925, state guide #925). Suburb cards live on the Birmingham and Montgomery guides Dec 9. Merge (redirects, breadcrumbs, al-merge.sql) on branch al-merge, session https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
