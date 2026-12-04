# rally-push (Cloudflare dashboard Worker, copy of the deployed source)

This Worker is deployed from the Cloudflare dashboard, not by Workers Builds. This folder is the record of what is live.

- `worker.js`: the exact deployed file.
- `worker.template.js` + `badge.png`: the readable source; `worker.js` = the template with `__BADGE_B64__` replaced by the base64 of `badge.png`.

See [docs/browser-notifications.md](../../docs/browser-notifications.md).
