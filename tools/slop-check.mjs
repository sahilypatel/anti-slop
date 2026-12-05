#!/usr/bin/env node
// slop-check: load a page and count the mechanically detectable tells from ANTI-SLOP.md §15.
// Usage: node tools/slop-check.mjs <url-or-html-file> [more...] [--json]
// Requires: npm i playwright && npx playwright install chromium
import { chromium } from 'playwright';
import path from 'node:path';

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const targets = args.filter((a) => a !== '--json');
if (!targets.length) {
  console.error('Usage: node tools/slop-check.mjs <url-or-html-file> [more...] [--json]');
  process.exit(1);
}

const BANNED = ['unlock', 'unleash', 'elevate', 'empower', 'supercharge', 'revolutioniz', 'revolutionis', 'transform the way', 'reimagine', 'redefine', 'seamless', 'effortless', 'cutting-edge', 'next-gen', 'state-of-the-art', 'game-changer', 'best-in-class', 'world-class', 'robust', 'leverage', 'harness', 'streamline', 'synergy', 'holistic', 'bespoke solution', 'tailored solution', 'innovative', 'all-in-one platform', 'at the intersection of', 'fast-paced world', 'to the next level', 'on a mission to', 'crafted with care', 'designed for the modern', 'connoisseur', 'timeless elegance', 'trusted by the best', 'loved by teams', 'and so much more', 'say goodbye to'];
const DEFAULT_FACES = /^(inter|inter variable|inter tight|space grotesk|dm sans|plus jakarta sans|poppins|montserrat|manrope|outfit|sora|instrument serif|playfair display|fraunces|cormorant|cormorant garamond|dm serif display|clash display|satoshi|bebas neue|cinzel|geist)$/i;

function audit({ BANNED, DEFAULT_FACES_SRC }) {
  const DEFAULT_FACES = new RegExp(DEFAULT_FACES_SRC, 'i');
  const vis = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity) > 0.05; };
  const fam = (s) => s.fontFamily.split(',')[0].replace(/["']/g, '').trim();
  const lum = (c) => { const m = (c.match(/[\d.]+/g) || [255, 255, 255]).map(Number); const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]); };
  const bgOf = (el) => { let e = el; while (e) { const c = getComputedStyle(e).backgroundColor; if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') return c; e = e.parentElement; } return 'rgb(255, 255, 255)'; };
  const text = document.body.innerText || '';
  const low = text.toLowerCase();
  const found = {};
  const add = (k, ex) => { (found[k] ||= []).push(ex); };

  // Typography
  for (const h of document.querySelectorAll('h1,h2,h3')) {
    if (!vis(h)) continue;
    const hs = getComputedStyle(h);
    for (const c of h.querySelectorAll('em,i,span,strong,b,mark')) {
      const cs = getComputedStyle(c);
      const t = (c.innerText || '').trim();
      if (!t || t.length > 40 || t.length === h.innerText.trim().length || !/\p{L}{3}/u.test(t)) continue;
      if (parseFloat(cs.fontSize) < parseFloat(hs.fontSize) * 0.8 || cs.display === 'block' || cs.display === 'flex') continue;
      if (cs.fontStyle !== hs.fontStyle || cs.color !== hs.color || cs.fontFamily !== hs.fontFamily || Math.abs(parseInt(cs.fontWeight) - parseInt(hs.fontWeight)) >= 200 || (cs.backgroundImage.includes('gradient') && cs.webkitBackgroundClip === 'text')) {
        add('accent word in headline', `${h.innerText.trim().slice(0, 60)} → "${t}"`); break;
      }
    }
  }
  for (const h of document.querySelectorAll('h1,h2')) {
    let prev = h.previousElementSibling;
    if (!prev && h.parentElement) prev = h.parentElement.previousElementSibling;
    if (!prev || !vis(prev)) continue;
    const ps = getComputedStyle(prev);
    const ls = ps.letterSpacing === 'normal' ? 0 : parseFloat(ps.letterSpacing) / parseFloat(ps.fontSize);
    const t = (prev.innerText || '').trim();
    if (t && t.length < 60 && parseFloat(ps.fontSize) <= 15 && (ps.textTransform === 'uppercase' || t === t.toUpperCase()) && ls >= 0.04) add('tracked caps eyebrow above heading', t);
  }
  const hero = [...document.querySelectorAll('h1')].find(vis);
  if (hero) {
    const hs = getComputedStyle(hero);
    if (DEFAULT_FACES.test(fam(hs))) add('overused default face for display', fam(hs));
    const ls = hs.letterSpacing === 'normal' ? 0 : parseFloat(hs.letterSpacing) / parseFloat(hs.fontSize);
    const lh = hs.lineHeight === 'normal' ? 1.2 : parseFloat(hs.lineHeight) / parseFloat(hs.fontSize);
    if (lh > 1.2 && parseFloat(hs.fontSize) >= 48) add('loose display leading', lh.toFixed(2));
  }
  const fams = new Set();
  for (const el of document.querySelectorAll('body *')) { if (el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && vis(el)) fams.add(fam(getComputedStyle(el))); }
  if (fams.size > 3) add('more than three type families', [...fams].join(', '));

  // Color & surface
  let grad = 0, blur = 0, gradText = 0, glow = 0, bubbly = 0, rounded = 0;
  for (const el of document.querySelectorAll('body *')) {
    if (!vis(el)) continue;
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const stops = new Set((s.backgroundImage.match(/rgba?\([^)]*\)/g) || []).filter((c) => !/,\s*0\)$/.test(c)));
    if (s.backgroundImage.includes('gradient') && stops.size > 1 && r.width * r.height > 20000) grad++;
    if (s.backdropFilter && s.backdropFilter !== 'none') blur++;
    if (s.backgroundImage.includes('gradient') && (s.webkitBackgroundClip === 'text' || s.backgroundClip === 'text')) gradText++;
    if (s.boxShadow !== 'none' && /rgba?\((?!0, 0, 0)/.test(s.boxShadow) && /\d{2,}px/.test(s.boxShadow)) glow++;
    const rad = parseFloat(s.borderTopLeftRadius);
    if (r.width > 120 && r.height > 80 && (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.borderTopWidth !== '0px')) { rounded++; if (rad >= 12 && rad <= 30) bubbly++; }
  }
  if (grad > 3) add('decorative gradients', `${grad} elements`);
  if (gradText) add('gradient text', `${gradText} elements`);
  if (blur > 1) add('glassmorphism (backdrop blur)', `${blur} elements`);
  if (glow > 2) add('colored glows / shadows', `${glow} elements`);
  if (rounded >= 4 && bubbly / rounded > 0.6) add('12–30px rounded corners on most surfaces', `${bubbly}/${rounded}`);

  // Copy & proof
  for (const b of BANNED) { const i = low.indexOf(b); if (i >= 0) add('banned phrase', b); }
  const dots = text.match(/[^\n·•]{2,40}\s[·•]\s[^\n·•]{2,40}\s[·•]\s[^\n·•]{2,40}/g) || [];
  if (dots.length >= 2) add('middle-dot meta strings', `${dots.length}× e.g. "${dots[0].trim().slice(0, 50)}"`);
  const arrows = [...document.querySelectorAll('a,button')].filter((a) => vis(a) && /[→↗➝⟶]\s*$/.test((a.innerText || '').trim()));
  if (arrows.length >= 3) add('→ appended to links/buttons', `${arrows.length}×`);
  const stars = (text.match(/★|⭐/g) || []).length;
  if (stars) add('star ratings (verify they are real)', `${stars} stars`);
  const reviewClaims = text.match(/\b\d[\d,.]*\s*(\+\s*)?(reviews|ratings|happy (customers|patients|clients)|customers|users|teams)\b/gi) || [];
  if (reviewClaims.length) add('review / user-count claims (verify they are real)', reviewClaims.slice(0, 3).join(' | '));
  const vanity = [];
  for (const el of document.querySelectorAll('body *')) {
    if (!vis(el) || el.children.length) continue;
    const t = (el.innerText || '').trim();
    if (/^\d{1,4}(\.\d)?\s?(\+|%|x|k\+?|m\+?)$/i.test(t) && parseFloat(getComputedStyle(el).fontSize) >= 28) vanity.push(t);
  }
  if (vanity.length >= 2) add('vanity stat band', vanity.slice(0, 6).join(' · '));
  for (const h of document.querySelectorAll('h2,h3')) { const t = (h.innerText || '').trim().toLowerCase(); if (/^(our process|our numbers|selected (projects|work)|why choose us|what our (clients|customers) say|trusted by)/.test(t)) add('template section title', h.innerText.trim()); }
  const emoji = (text.match(/\p{Emoji_Presentation}/gu) || []).length;
  if (emoji) add('emoji', `${emoji}`);
  const quotes = [...document.querySelectorAll('blockquote, [class*="testimonial" i], [class*="review" i]')].filter((el) => vis(el) && !el.parentElement.closest('blockquote, [class*="testimonial" i], [class*="review" i]')).length;
  if (quotes >= 3) add('testimonial wall (verify quotes are real)', `${quotes} blocks`);

  // Motion
  const marquee = [...document.querySelectorAll('[class*="marquee" i], [class*="ticker" i], marquee')].filter(vis).length;
  if (marquee) add('marquee / ticker', `${marquee}`);

  // Rhythm: light/dark switches between full-width sections
  const VW = innerWidth;
  const blocks = [...document.querySelectorAll('section, header, footer, main > div, body > div > div')].filter((el) => { const r = el.getBoundingClientRect(); return vis(el) && r.width >= VW * 0.9 && r.height >= 200; });
  const seq = [];
  for (const b of blocks.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)) { const y = b.getBoundingClientRect().top + scrollY; if (!seq.length || y > seq[seq.length - 1].y + 100) seq.push({ y, dark: lum(bgOf(b)) < 0.2 }); }
  let sw = 0; for (let i = 1; i < seq.length; i++) if (seq[i].dark !== seq[i - 1].dark) sw++;
  if (sw >= 4) add('dark/light section banding', `${sw} switches`);

  return { title: document.title, found };
}

const browser = await chromium.launch();
const results = [];
for (const t of targets) {
  const url = /^https?:/.test(t) ? t : 'file://' + path.resolve(t);
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } scrollTo(0, 0); });
    await page.waitForTimeout(800);
    const r = await page.evaluate(audit, { BANNED, DEFAULT_FACES_SRC: DEFAULT_FACES.source });
    const score = Object.keys(r.found).length;
    results.push({ target: t, score, ...r });
  } catch (e) {
    results.push({ target: t, error: String(e.message).slice(0, 200) });
  }
  await page.close();
}
await browser.close();

if (asJson) { console.log(JSON.stringify(results, null, 2)); process.exit(0); }
for (const r of results) {
  if (r.error) { console.log(`\n${r.target}\n  error: ${r.error}`); continue; }
  console.log(`\n${r.target}  —  ${r.score} tell${r.score === 1 ? '' : 's'} detected`);
  for (const [k, v] of Object.entries(r.found)) console.log(`  • ${k}: ${v.slice(0, 3).join(' | ')}`);
  if (!r.score) console.log('  (no mechanical tells found; still run the human critique in ANTI-SLOP.md §16)');
}
console.log('\nslop-check catches mechanical tells only. Concept, desire, and swap tests need a human or an agent with eyes (§16).');
