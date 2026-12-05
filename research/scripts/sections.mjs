// Fast full-page capture + DOM section segmentation.
// Usage: node sections.mjs <sites.json> <outDir> [concurrency]   (REAL_CHROME=1 to use installed Chrome)
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { dismissBanners, collectMetrics } from './lib.mjs';

const [, , listFile, outDir, concArg = '10'] = process.argv;
const CONC = parseInt(concArg, 10);
const groups = JSON.parse(fs.readFileSync(listFile, 'utf8'));
const jobs = [];
for (const [industry, urls] of Object.entries(groups)) for (const url of urls) jobs.push({ industry, url });
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'pages.jsonl');
const done = new Set(fs.existsSync(outFile) ? fs.readFileSync(outFile, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l).url) : []);
const slug = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/[^a-z0-9]+/gi, '-').replace(/-+$/, '').toLowerCase();
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36';
const BLOCK = /google-analytics|googletagmanager|doubleclick|segment\.(io|com)|hotjar|facebook\.net|connect\.facebook|clarity\.ms|hubspot|intercomcdn|intercom\.io|fullstory|mixpanel|amplitude|sentry-cdn|datadoghq-browser|optimizely|tiktok|snapchat|linkedin\.com\/px|bing\.com\/bat|cookielaw|onetrust|cookiebot|usercentrics|trustarc/i;

function segment() {
  const VW = window.innerWidth;
  const sy = window.scrollY;
  const box = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top + sy, w: r.width, h: r.height }; };
  const isBlock = (el) => {
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || s.position === 'fixed') return false;
    const b = box(el);
    return b.w >= VW * 0.8 && b.h >= 160;
  };
  const out = [];
  const MEDIA = /^(IMG|PICTURE|VIDEO|CANVAS|SVG|PATH|IFRAME|SOURCE)$/i;
  const walk = (el, depth) => {
    const kids = [...el.children].filter((k) => !MEDIA.test(k.tagName) && isBlock(k));
    if (depth < 8 && kids.length >= 2) {
      const bs = kids.map(box).sort((a, b) => a.y - b.y);
      let overlap = 0;
      for (let i = 1; i < bs.length; i++) overlap += Math.max(0, bs[i - 1].y + bs[i - 1].h - bs[i].y);
      const total = bs.reduce((s, b) => s + b.h, 0);
      if (overlap > total * 0.25) {
        if (depth < 3) { const tallest = kids.reduce((a, b) => (box(b).h > box(a).h ? b : a)); if (box(tallest).h > window.innerHeight * 2) { walk(tallest, depth + 1); return; } }
        if (el !== document.body) out.push(el);
        return;
      }
      kids.forEach((k) => walk(k, depth + 1));
      return;
    }
    if (depth < 8 && kids.length === 1 && box(kids[0]).h >= box(el).h * 0.85) { walk(kids[0], depth + 1); return; }
    if (el !== document.body) out.push(el);
  };
  walk(document.body, 0);
  const bgOf = (el) => { let e = el; while (e) { const c = getComputedStyle(e).backgroundColor; if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') return c; e = e.parentElement; } return 'rgb(255, 255, 255)'; };
  const res = [];
  for (const el of out) {
    const b = box(el);
    if (b.h > 6000) continue;
    const text = (el.innerText || '').replace(/\s+/g, ' ').trim();
    const heads = [...el.querySelectorAll('h1,h2,h3')].map((h) => h.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean);
    let maxFont = 0;
    for (const t of el.querySelectorAll('h1,h2,h3,p,span,div,a')) { const f = parseFloat(getComputedStyle(t).fontSize); if (f > maxFont && (t.innerText || '').trim().length > 1) maxFont = f; }
    // repeated siblings = cards/grid items
    let rep = 0, repW = 0;
    for (const p of el.querySelectorAll('*')) {
      const ks = [...p.children].filter((k) => { const r = k.getBoundingClientRect(); return r.width > 120 && r.height > 80; });
      if (ks.length >= 3 && ks.length > rep) {
        const ws = ks.map((k) => Math.round(k.getBoundingClientRect().width / 10));
        const same = ws.filter((w) => w === ws[0]).length;
        if (same >= ks.length * 0.6) { rep = ks.length; repW = ws[0] * 10; }
      }
    }
    const idc = ((el.id || '') + ' ' + (typeof el.className === 'string' ? el.className : '')).toLowerCase().slice(0, 160);
    res.push({
      y: Math.round(b.y), h: Math.round(b.h), tag: el.tagName.toLowerCase(), idc,
      bg: bgOf(el), heads: heads.slice(0, 3).map((h) => h.slice(0, 90)), words: text ? text.split(' ').length : 0,
      snippet: text.slice(0, 160), maxFont: Math.round(maxFont),
      imgs: el.querySelectorAll('img,picture').length, svgs: el.querySelectorAll('svg').length, videos: el.querySelectorAll('video').length,
      canvas: el.querySelectorAll('canvas').length, buttons: el.querySelectorAll('button,a[class*="btn" i],a[class*="button" i]').length,
      inputs: el.querySelectorAll('input,textarea,select').length, tables: el.querySelectorAll('table').length, details: el.querySelectorAll('details,[aria-expanded]').length,
      price: /[$€£]\s?\d|\/\s?(mo|month|yr|year)\b|per (month|user|seat)/i.test(text), quote: /[“"]{1}[^”"]{30,}[”"]/.test(text) || el.querySelectorAll('blockquote,figure').length > 0,
      bigNum: /\b\d{1,3}(?:[.,]\d+)?\s?(%|x|k|m|\+)(?=\s|$)/i.test(text), rep, repW,
    });
  }
  return res;
}

async function run(job, browser) {
  const s = slug(job.url);
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: UA, locale: 'en-US' });
  const page = await ctx.newPage();
  await page.route('**/*', (r) => {
    const u = r.request().url(); const t = r.request().resourceType();
    if (BLOCK.test(u) || t === 'media') return r.abort();
    return r.continue();
  });
  const t0 = Date.now();
  try {
    await page.goto(job.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(2200);
    await dismissBanners(page);
    await page.screenshot({ path: path.join(outDir, `${s}__hero.jpg`), type: 'jpeg', quality: 70 });
    await page.evaluate(async () => {
      const H = Math.min(document.documentElement.scrollHeight, 18000);
      for (let y = 0; y < H; y += 900) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 110)); }
      await new Promise((r) => setTimeout(r, 400)); window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 300));
    });
    const m = await page.evaluate(collectMetrics);
    const sections = await page.evaluate(segment);
    const h = Math.min(m.pageHeight, 16000);
    await page.screenshot({ path: path.join(outDir, `${s}__full.jpg`), type: 'jpeg', quality: 60, fullPage: true, clip: { x: 0, y: 0, width: 1440, height: h }, timeout: 45000 });
    fs.appendFileSync(outFile, JSON.stringify({ ...job, slug: s, ok: true, ms: Date.now() - t0, ...m, sections }) + '\n');
    console.log('ok', job.url, sections.length, Date.now() - t0);
  } catch (e) {
    fs.appendFileSync(outFile, JSON.stringify({ ...job, slug: s, ok: false, err: String(e.message).slice(0, 200) }) + '\n');
    console.log('ERR', job.url, String(e.message).slice(0, 100));
  } finally { await ctx.close(); }
}

const launch = () => chromium.launch({ args: ['--disable-blink-features=AutomationControlled'], ...(process.env.REAL_CHROME ? { channel: 'chrome', headless: process.env.REAL_CHROME !== 'headful' } : {}) });
const queue = jobs.filter((j) => !done.has(j.url));
console.log('jobs', queue.length);
const PER = 2;
await Promise.all(Array.from({ length: Math.ceil(CONC / PER) }, async () => {
  const browser = await launch();
  await Promise.all(Array.from({ length: PER }, async () => { while (queue.length) await run(queue.shift(), browser); }));
  await browser.close();
}));
