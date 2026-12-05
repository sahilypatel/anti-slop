// shot: desktop (1440x900) and mobile (390x844) screenshots, first screen and full page, of a local HTML file or URL.
// Usage: node tools/shot.mjs <path-to-html-or-url> <out-prefix>
// Writes <out-prefix>-desktop.jpg (1440 hero), <out-prefix>-desktop-full.jpg, <out-prefix>-mobile.jpg (390 hero), <out-prefix>-mobile-full.jpg
import { chromium } from 'playwright';
import path from 'node:path';

const [, , target, prefix] = process.argv;
const url = /^https?:/.test(target) ? target : 'file://' + path.resolve(target);
const browser = await chromium.launch();
for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: name === 'mobile' ? 2 : 1 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${prefix}-${name}.jpg`, type: 'jpeg', quality: 80 });
  await page.evaluate(async () => {
    document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; });
    for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
    await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 8000); }))));
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${prefix}-${name}-full.jpg`, type: 'jpeg', quality: 70, fullPage: true });
  await ctx.close();
}
await browser.close();
console.log('saved', prefix);
