# Browser notifications (Christmas Live)

Status on Dec 4 2026. Visitors can turn on browser notifications for **Christmas Live around the world**
(`/christmas-live-around-the-world`). Once a day, December 1 to 25, they get "Christmas Live: new videos today" with
the cities that have new videos.

## Where the code lives

None of this is in this repo. It is in two Cloudflare Workers that are edited in the Cloudflare dashboard (no git
connection), so this page is the record of how they work and what changed.

| Piece | Where | What it does |
|---|---|---|
| Opt-in prompt and buttons | `rally-social` Worker, `https://rally-social.billowing-wave-c5de.workers.dev/embed.js`, loaded by the "RTT Christmas Live loader" block in the Squarespace header code injection | Asks for permission, registers the service worker, subscribes, and sends the subscription to `rally-push`. Also the "Remind me every day" / "Notifications are off" toggle. |
| Service worker | `rally-push` Worker, served at `https://www.rallytakesthetrain.com/rtl-sw.js` (Workers route `www.rallytakesthetrain.com/rtl-sw.js` → `rally-push`) | Shows the notification when a push arrives and opens the page on click. Its source is the `SW` template string near the top of the `rally-push` worker. |
| Push sender | `rally-push` Worker, `https://rally-push.billowing-wave-c5de.workers.dev` | `GET /key` (public VAPID key), `POST /sub`, `POST /unsub`, `POST /test`, `GET /stats`. Sends one push per subscriber at 6 pm in the subscriber's own time zone. |
| Storage | D1 `rally-events`, bound as `DB` in `rally-push` | Tables `push_subs` (subscriptions) and `push_meta` (the VAPID key pair, made on first use). |

How a notification is built: pushes carry no payload. When one arrives, the service worker fetches
`https://rally-social.billowing-wave-c5de.workers.dev/api/globe`, takes the cities with videos from the last 24 hours,
skips cities it already announced (cache `rtl-notify`, key `/rtl-last`), names up to 3, and links to Christmas Live with
`utm_source=push&utm_medium=notification&utm_campaign=christmas-live` plus `&city=` for the first city.

## When the prompt shows

`embed.js` only asks when: the browser supports service workers, PushManager and Notification; permission is still
"default"; it is before Dec 25 2026, 12:00; the page is not `/config`, `/cart`, `/checkout`, `/commerce` or `/account`.
It counts asks in `localStorage` `rtl-ask-n`; the header loader stops loading the promo after 2 asks or once
`rg-push` is `1`.

GA4 events: `live_push_invite_answer` (`answer`, `source`), `live_keep_click` (`action`: `push_ask`, `push_granted`,
`push_denied`, `push_off`).

## Notifications stay on screen (Dec 4 2026)

Problem: on desktop, when Chrome shows its own notifications (not the operating system's), the notification flashed
for a few seconds and disappeared.

Fix, in `rally-push` version `8aace8cf`, the `showNotification` call in the service worker now has:

```js
tag: "rtl-daily",
requireInteraction: true, // stays until the visitor clicks or closes it
renotify: true,           // the next day's notification alerts again instead of silently replacing the old one
```

Existing subscribers pick it up on their own: the service worker calls `skipWaiting()` and `clients.claim()`, and
browsers check `/rtl-sw.js` for updates on the next site visit or push. Nobody needs to subscribe again.
Checked live: `/rtl-sw.js` contains both settings.

What the site cannot control:
- **macOS native notifications** (Chrome's default on Mac, and Safari): macOS decides. They stay only when the visitor
  sets Chrome's notification style to Persistent / Alerts in System Settings → Notifications. Banners close on their own.
- **Safari** ignores `requireInteraction`.
- **Windows, Linux and ChromeOS Chrome or Edge, and Firefox:** honour it, so the notification stays.

## Open question

The `rally-push` header comment says a cron runs every 5 minutes to send the 6 pm pushes, but on Dec 4 2026 the
Worker's Settings → Trigger events showed **no cron triggers configured**. If daily notifications are not arriving,
check this first.

## Changing it

1. Cloudflare dashboard → Workers & Pages → `rally-push` → Edit code. The service worker is the `SW` string; there is
   one `showNotification` call.
2. Deploy, then check `https://www.rallytakesthetrain.com/rtl-sw.js` shows the change.
3. Add a line to this page with the date, the new version id and what changed.
