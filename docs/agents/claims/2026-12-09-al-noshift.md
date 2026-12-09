# Claim: layout shift on phones (fold auto-open, 12px floor, section bar inset)
- Agent/session: https://claude.ai/code/session_01Y5NcmQx6SoVqieyMhrEXVo
- Branch: ux/al-noshift
- Started: 2026-12-09 09:50, Pacific
- Scope: shared page parts only (fold bars, 12px floor, section bar), found on /alabama-events/best-christmas-activities; no Alabama data, guides or tools/regions files
- Files I will change: worker/src/index.js (foldBar, MIN_TEXT_CSS, rail track, kwx), worker/test/explorer.test.mjs, worker/test/mintext.test.mjs
- Files I will regenerate: none
- Status: working
