# Claim: Viator banner on individual Christmas event pages
- Agent/session: https://claude.ai/code/session_01HeXbARfHaEacxiMc2uLDq8
- Branch: feat/viator-event-banner
- Started: 2026-12-07 23:55 Pacific
- Scope: every individual event page (article#rvx with one event card). No city, state, hub, train or church page.
- Files I will change: worker/src/viator-banner.js (new), worker/test/viatorbanner.test.mjs (new), worker/src/index.js
  (one import, three lines in discover() beside the event rail), worker/wrangler.toml (build tests),
  .github/workflows/worker.yml (one test line), README.md (one section)
- Files I will regenerate: none
- Status: working
