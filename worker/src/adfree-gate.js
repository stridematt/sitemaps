/* The ad-free pass gate (Dec 12 2026, Matt: "close the weak spot").

   The pass check in the site's footer code calls a reader a pass holder when GET /ad-free answers 200 and the text holds
   its marker ("RTT Ad-Free Season Pass member page"). That marker is also in the check's own source, which is on every
   page, so the only real test was the status: Squarespace answers 401, with its paywall, to anyone without the pass.

   Anyone can create a free account from the Login box (38 accounts and 11 passes on Dec 12 2026). If Squarespace ever
   sent the paywall with a 200 to a signed-in reader, every free account would go ad-free.

   So the Worker makes the rule its own: a /ad-free response that holds the paywall's Join button or its pricing plan is
   never a 200, whatever the origin said. Pass holders get the member page, which has neither, so nothing changes for
   them. Neither sign is in the site-wide footer code (checked on /our-story), so an ordinary 200 is never downgraded. */
export const AF_PAYWALL_SIGNS = ["UserAccountApi.joinPricingPlan(", '"isPaywall":true'];
export function afStatus(status, html) {
  const text = String(html || "");
  return status === 200 && AF_PAYWALL_SIGNS.some((k) => text.includes(k)) ? 401 : status;
}
