#!/usr/bin/env node
// side-by-side: put your page next to reference sites so you can see where it's weaker (ANTI-SLOP.md §16).
// Usage: node tools/side-by-side.mjs <your-page.html|url> <reference-url|screenshot.jpg> [more refs...] [--out file.jpg]
// Writes <out>-hero.jpg (first viewports in a grid) and <out>-full.jpg (whole pages as columns).
// Requires: npm i playwright && npx playwright install chromium
import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs/promises';

const args = process.argv.slice(2);
const outIdx = args.indexOf('--out');
const out = outIdx >= 0 ? args.splice(outIdx, 2)[1].replace(/\.jpe?g$/, '') : 'side-by-side';
if (args.length < 2) {
  console.error('Usage: node tools/side-by-side.mjs <your-page.html|url> <reference-url|screenshot.jpg> [more refs...] [--out file.jpg]');
  process.exit(1);
}
const targets = args.map((t, i) => ({ label: i === 0 ? `YOURS: ${path.basename(t)}` : t.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), url: /^https?:/.test(t) ? t : 'file://' + path.resolve(t) }));

async function dismiss(page) {
  for (const s of ['#onetrust-accept-btn-handler', '[data-testid="uc-accept-all-button"]', '#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll', 'button[aria-label*="accept" i]']) {
    try { const el = await page.$(s); if (el && (await el.isVisible())) await el.click({ timeout: 1500 }); } catch {}
  }
  try {
    const b = page.getByRole('button', { name: /^(accept|accept all|accept all cookies|allow all|agree|i agree|got it|ok|okay)$/i }).first();
    if (await b.isVisible({ timeout: 800 })) await b.click({ timeout: 1500 });
  } catch {}
}

const browser = await chromium.launch();
const shots = [];
for (const t of targets) {
  if (/\.(jpe?g|png|webp)$/i.test(t.url)) {
    const data = (await fs.readFile(t.url.replace('file://', ''))).toString('base64');
    shots.push({ ...t, hero: data, full: data, mime: t.url.match(/png$/i) ? 'image/png' : t.url.match(/webp$/i) ? 'image/webp' : 'image/jpeg' });
    console.log('using image', t.label);
    continue;
  }
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  try {
    await page.goto(t.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForLoadState('networkidle', { timeout: 12000 }).catch(() => {});
    await dismiss(page);
    await page.evaluate(async () => {
      document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; });
      const H = Math.min(document.body.scrollHeight, 14000);
      for (let y = 0; y < H; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
      await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 8000); }))));
      scrollTo(0, 0);
    });
    await page.waitForTimeout(1200);
    const hero = await page.screenshot({ type: 'jpeg', quality: 80 });
    const h = await page.evaluate(() => Math.min(document.documentElement.scrollHeight, 14000));
    const full = await page.screenshot({ type: 'jpeg', quality: 70, fullPage: true, clip: { x: 0, y: 0, width: 1440, height: h } });
    shots.push({ ...t, hero: hero.toString('base64'), full: full.toString('base64') });
    const walled = await page.evaluate(() => /verify you are human|security verification|access denied|are you a robot|enable javascript and cookies/i.test(document.body.innerText.slice(0, 2000)));
    console.log(walled ? `captured ${t.label}, but it looks like a bot wall; swap in another reference or pass a screenshot file` : `captured ${t.label}`);
  } catch (e) {
    console.log('failed', t.label, String(e.message).slice(0, 120));
  }
  await page.close();
}

const css = 'body{margin:0;background:#111;font:600 15px/1.3 system-ui,sans-serif;color:#eee}figure{margin:0}figcaption{padding:10px 2px}img{display:block;width:100%}';
const heroHtml = `<style>${css}.g{display:grid;grid-template-columns:repeat(2,1fr);gap:24px;padding:24px;width:1680px}</style><div class="g">${shots.map((s) => `<figure><figcaption>${s.label}</figcaption><img src="data:${s.mime || "image/jpeg"};base64,${s.hero}"></figure>`).join('')}</div>`;
const fullHtml = `<style>${css}.g{display:flex;gap:24px;padding:24px;align-items:flex-start;width:${shots.length * 384 + 24}px}figure{width:360px;flex:none}</style><div class="g">${shots.map((s) => `<figure><figcaption>${s.label}</figcaption><img src="data:${s.mime || "image/jpeg"};base64,${s.full}"></figure>`).join('')}</div>`;

const canvas = await browser.newPage({ viewport: { width: 1000, height: 800 } });
for (const [name, html] of [['hero', heroHtml], ['full', fullHtml]]) {
  await canvas.setContent(html);
  await canvas.waitForTimeout(300);
  const el = await canvas.$('.g');
  await el.screenshot({ path: `${out}-${name}.jpg`, type: 'jpeg', quality: 82 });
}
await browser.close();
console.log(`wrote ${out}-hero.jpg and ${out}-full.jpg`);
console.log('Now name three concrete places where yours is weaker (type setting, image, spacing, detail, identity, what happens below the fold) and fix them.');
