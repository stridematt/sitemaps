// Shared browser setup for the audit tools. Chrome path: $CHROME_PATH, else Playwright's own Chromium.
// Only Squarespace, its CDN, Google Fonts, YouTube thumbnails and Cloudinary load, so a page looks the way the site's CSS
// draws it, with no ads or trackers.
import { chromium } from 'playwright';
export const ALLOW = /(squarespace\.com|sqspcdn|fonts\.(googleapis|gstatic)\.com|ytimg\.com|cloudinary)/;
export async function launch() {
  return chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
}
export async function open(b, file, width, query = '') {
  const p = await b.newPage({ viewport: { width, height: 900 } });
  await p.route(/^https?:/, (r) => (ALLOW.test(r.request().url()) ? r.continue() : r.abort()));
  await p.goto('file://' + file + query, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2500);
  return p;
}
