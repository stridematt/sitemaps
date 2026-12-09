# Claim: Christmas Live notification bell
- Agent/session: https://claude.ai/code/session_01HeXbAPW2AFYPAkrEGnY6uT
- Branch: live/notification-bell
- Started: 2026-12-08 22:45 Pacific
- Scope: every page (a small bell that opens the Christmas Live notifications card), in place of the invite card in rally-social's embed.js
- Files I will change: worker/src/bell/ (new), worker/scripts/build_bell.mjs (new), worker/test/bell.test.mjs (new), worker/src/index.js (one import, one call in siteDiet, one in trainDiet, one route), .github/workflows/worker.yml (one test line), docs/browser-notifications.md, docs/squarespace-code-injection.md
- Files I will regenerate: worker/src/bell/bell-assets.js
- Status: working
