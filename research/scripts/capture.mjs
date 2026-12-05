import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const [, , listFile = 'sites.json', outDir = 'shots', concArg = '6'] = process.argv;
const CONC = parseInt(concArg, 10);
const groups = JSON.parse(fs.readFileSync(listFile, 'utf8'));
const jobs = [];
for (const [industry, urls] of Object.entries(groups)) for (const url of urls) jobs.push({ industry, url });

fs.mkdirSync(outDir, { recursive: true });
const metricsFile = path.join(outDir, 'metrics.jsonl');
const done = new Set(
  fs.existsSync(metricsFile)
    ? fs.readFileSync(metricsFile, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l).url)
    : []
);

const slug = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/[^a-z0-9]+/gi, '-').replace(/-+$/, '').toLowerCase();

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36';

async function dismissBanners(page) {
  const sels = ['#onetrust-accept-btn-handler', '[data-testid="uc-accept-all-button"]', '#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll', 'button[aria-label*="accept" i]', 'button[aria-label*="close" i][class*="cookie" i]'];
  for (const s of sels) {
    try { const el = await page.$(s); if (el && (await el.isVisible())) { await el.click({ timeout: 1500 }); await page.waitForTimeout(400); } } catch {}
  }
  try {
    const btn = page.getByRole('button', { name: /^(accept|accept all|accept all cookies|allow all|allow all cookies|agree|i agree|got it|ok|okay|accept cookies|alle akzeptieren|tout accepter|j'accepte)$/i }).first();
    if (await btn.isVisible({ timeout: 800 })) { await btn.click({ timeout: 1500 }); await page.waitForTimeout(400); }
  } catch {}
}

async function autoScroll(page, maxH = 20000) {
  await page.evaluate(async (maxH) => {
    const step = 700;
    for (let y = 0; y < Math.min(document.documentElement.scrollHeight, maxH); y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 160));
    }
    await new Promise((r) => setTimeout(r, 600));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 500));
  }, maxH);
}

function collectMetrics() {
  const VW = window.innerWidth, VH = window.innerHeight;
  const vis = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    const s = getComputedStyle(el);
    return s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity) > 0.05;
  };
  const directText = (el) => { let t = ''; for (const n of Array.from(el.childNodes || [])) if (n.nodeType === 3) t += n.textContent; return t.replace(/\s+/g, ' ').trim(); };
  const famOf = (s) => s.fontFamily.split(',')[0].replace(/["']/g, '').trim();
  const lsEm = (s) => (s.letterSpacing === 'normal' ? 0 : +(parseFloat(s.letterSpacing) / parseFloat(s.fontSize)).toFixed(3));
  const lhRatio = (s) => (s.lineHeight === 'normal' ? 1.2 : +(parseFloat(s.lineHeight) / parseFloat(s.fontSize)).toFixed(2));
  const scrollY = window.scrollY;

  const all = [...document.body.querySelectorAll('*')];
  const textEls = [];
  for (const el of all) {
    if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'PATH'].includes(el.tagName)) continue;
    const t = directText(el);
    if (t.length < 2) continue;
    if (!vis(el)) continue;
    textEls.push([el, t]);
  }
  const fam = {}, sizes = {}, weights = {}, colors = {}, transforms = { upper: 0, none: 0 };
  let totalChars = 0;
  for (const [el, t] of textEls) {
    const s = getComputedStyle(el);
    const n = t.length; totalChars += n;
    fam[famOf(s)] = (fam[famOf(s)] || 0) + n;
    const sz = Math.round(parseFloat(s.fontSize));
    sizes[sz] = (sizes[sz] || 0) + n;
    weights[s.fontWeight] = (weights[s.fontWeight] || 0) + n;
    colors[s.color] = (colors[s.color] || 0) + n;
    if (s.textTransform === 'uppercase') transforms.upper += n; else transforms.none += n;
  }
  const top = (o, k = 8) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, k).map(([key, v]) => [key, +(v / totalChars).toFixed(3)]);

  // hero: largest text in first viewport
  let hero = null;
  for (const [el, t] of textEls) {
    const r = el.getBoundingClientRect();
    if (r.top + scrollY > VH * 1.1) continue;
    const s = getComputedStyle(el);
    const fs = parseFloat(s.fontSize);
    if (!hero || fs > hero.size) hero = { el, size: fs };
  }
  let heroInfo = null;
  if (hero) {
    const s = getComputedStyle(hero.el);
    const block = hero.el.closest('h1,h2,h3,p,div') || hero.el;
    const text = (block.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 200);
    heroInfo = { text, words: text.split(' ').length, size: hero.size, sizeVw: +((hero.size / VW) * 100).toFixed(2), family: famOf(s), weight: s.fontWeight, ls: lsEm(s), lh: lhRatio(s), transform: s.textTransform, color: s.color, align: s.textAlign, style: s.fontStyle };
  }
  const h1 = document.querySelector('h1');
  let h1Info = null;
  if (h1) { const s = getComputedStyle(h1); h1Info = { text: h1.innerText.replace(/\s+/g, ' ').trim().slice(0, 200), size: parseFloat(s.fontSize), family: famOf(s), weight: s.fontWeight, ls: lsEm(s), lh: lhRatio(s) }; }

  // body paragraph style (most common p)
  const ps = [...document.querySelectorAll('p')].filter(vis).filter((p) => p.innerText.trim().length > 60);
  const pStats = ps.slice(0, 40).map((p) => { const s = getComputedStyle(p); const w = p.getBoundingClientRect().width; const fs = parseFloat(s.fontSize); return { fs, lh: lhRatio(s), w, cpl: Math.round(w / (fs * 0.5)), color: s.color, family: famOf(s), ls: lsEm(s) }; });
  const med = (a) => { if (!a.length) return null; const b = [...a].sort((x, y) => x - y); return b[Math.floor(b.length / 2)]; };

  // backgrounds by area
  const bgs = {};
  let gradients = 0, shadows = 0, blur = 0, borders = 0;
  const radii = {};
  for (const el of all) {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const area = r.width * r.height;
    if (area < 400) continue;
    if (s.backgroundColor && s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent') bgs[s.backgroundColor] = (bgs[s.backgroundColor] || 0) + area;
    if (s.backgroundImage.includes('gradient')) gradients++;
    if (s.boxShadow !== 'none') shadows++;
    if (s.backdropFilter && s.backdropFilter !== 'none') blur++;
    if (s.borderTopWidth !== '0px' && s.borderTopStyle !== 'none') borders++;
  }
  const bodyBg = getComputedStyle(document.body).backgroundColor;
  const htmlBg = getComputedStyle(document.documentElement).backgroundColor;

  // buttons / ctas
  const ctas = [...document.querySelectorAll('a,button')].filter(vis).filter((el) => {
    const s = getComputedStyle(el);
    const hasBg = s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent';
    const hasBorder = s.borderTopWidth !== '0px' && s.borderTopStyle !== 'none';
    const r = el.getBoundingClientRect();
    return (hasBg || hasBorder) && r.height >= 28 && r.height <= 72 && r.width < 400 && el.innerText.trim().length > 1 && el.innerText.trim().length < 40;
  });
  const ctaInfo = ctas.slice(0, 30).map((el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return { text: el.innerText.replace(/\s+/g, ' ').trim(), h: Math.round(r.height), radius: s.borderRadius, bg: s.backgroundColor, inHero: r.top + scrollY < VH, fs: parseFloat(s.fontSize), weight: s.fontWeight }; });
  for (const c of ctaInfo) { const k = c.radius; radii[k] = (radii[k] || 0) + 1; }

  const fullText = document.body.innerText || '';
  const emoji = (fullText.match(/\p{Emoji_Presentation}/gu) || []).length;

  return {
    title: document.title,
    pageHeight: document.documentElement.scrollHeight,
    fonts: top(fam, 6),
    fontCount: Object.keys(fam).length,
    sizes: top(sizes, 12),
    sizeCount: Object.keys(sizes).length,
    weights: top(weights, 6),
    textColors: top(colors, 6),
    uppercaseShare: +(transforms.upper / Math.max(totalChars, 1)).toFixed(3),
    hero: heroInfo,
    h1: h1Info,
    body: { fs: med(pStats.map((p) => p.fs)), lh: med(pStats.map((p) => p.lh)), cpl: med(pStats.map((p) => p.cpl)), width: med(pStats.map((p) => p.w)), color: pStats[0]?.color, family: pStats[0]?.family },
    bodyBg, htmlBg,
    bgs: Object.entries(bgs).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([c, a]) => [c, Math.round(a / (VW * 1000))]),
    gradients, shadows, blur, borders,
    ctaRadii: radii,
    ctas: ctaInfo.slice(0, 12),
    imgs: document.querySelectorAll('img').length,
    videos: document.querySelectorAll('video').length,
    canvases: document.querySelectorAll('canvas').length,
    svgs: document.querySelectorAll('svg').length,
    emoji,
    words: fullText.split(/\s+/).length,
  };
}

async function run(job, browser) {
  const s = slug(job.url);
  const mobile = !!process.env.MOBILE;
  const ctx = await browser.newContext(mobile
    ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1', locale: 'en-US' }
    : { viewport: { width: 1440, height: 900 }, userAgent: UA, deviceScaleFactor: 1, locale: 'en-US' });
  const page = await ctx.newPage();
  const t0 = Date.now();
  try {
    await page.goto(job.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(parseInt(process.env.WAIT || '3000', 10));
    await dismissBanners(page);
    await page.screenshot({ path: path.join(outDir, `${s}__hero.jpg`), type: 'jpeg', quality: 70 });
    await autoScroll(page);
    await dismissBanners(page);
    const m = await page.evaluate(collectMetrics);
    const h = Math.min(m.pageHeight, 14000);
    await page.screenshot({ path: path.join(outDir, `${s}__full.jpg`), type: 'jpeg', quality: 55, fullPage: true, clip: { x: 0, y: 0, width: mobile ? 390 : 1440, height: h }, timeout: 60000 });
    fs.appendFileSync(metricsFile, JSON.stringify({ ...job, slug: s, ok: true, ms: Date.now() - t0, ...m }) + '\n');
    console.log('ok', job.url, Date.now() - t0);
  } catch (e) {
    fs.appendFileSync(metricsFile, JSON.stringify({ ...job, slug: s, ok: false, err: String(e.message).slice(0, 200) }) + '\n');
    console.log('ERR', job.url, String(e.message).slice(0, 120));
  } finally {
    await ctx.close();
  }
}

const browser = await chromium.launch({
  args: ['--disable-blink-features=AutomationControlled'],
  ...(process.env.REAL_CHROME ? { channel: 'chrome', headless: process.env.REAL_CHROME !== 'headful' } : {}),
});
const queue = jobs.filter((j) => !done.has(j.url));
console.log('jobs', queue.length);
await Promise.all(Array.from({ length: CONC }, async () => { while (queue.length) await run(queue.shift(), browser); }));
await browser.close();
