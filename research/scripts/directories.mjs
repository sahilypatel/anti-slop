import { chromium } from 'playwright';
import fs from 'node:fs';

const dirs = {
  godly: 'https://godly.website/',
  siteinspire: 'https://www.siteinspire.com/',
  awwwards_sotd: 'https://www.awwwards.com/websites/sites_of_the_day/',
  awwwards_sotm: 'https://www.awwwards.com/websites/sites_of_the_month/',
  minimal_gallery: 'https://minimal.gallery/',
  lapa: 'https://www.lapa.ninja/',
  landbook: 'https://land-book.com/',
  onepagelove: 'https://onepagelove.com/',
  httpster: 'https://httpster.net/',
  saaspo: 'https://saaspo.com/',
  curated: 'https://www.curated.design/',
  hoverstates: 'https://www.hoverstat.es/',
  darkmode: 'https://www.darkmodedesign.com/',
  commercecream: 'https://commercecream.com/',
  bestwebsitegallery: 'https://bestwebsite.gallery/',
  cssda: 'https://www.cssdesignawards.com/',
  maxibestof: 'https://maxibestof.one/',
  typewolf: 'https://www.typewolf.com/site-of-the-day',
  fwa: 'https://thefwa.com/',
  admiretheweb: 'https://www.admiretheweb.com/',
  footerdesign: 'https://www.footer.design/',
  navbargallery: 'https://www.navbar.gallery/',
  landingfolio: 'https://www.landingfolio.com/',
  saaslandingpage: 'https://saaslandingpage.com/',
  webdesigninspiration: 'https://www.webdesign-inspiration.com/',
  fontsinuse: 'https://fontsinuse.com/',
};

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36';
fs.mkdirSync('dirs', { recursive: true });
const browser = await chromium.launch();
const out = {};
const entries = Object.entries(dirs);
await Promise.all(Array.from({ length: 5 }, async () => {
  while (entries.length) {
    const [name, url] = entries.shift();
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: UA });
    const page = await ctx.newPage();
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForTimeout(3000);
      await page.evaluate(async () => {
        for (let y = 0; y < 9000; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 250)); }
        window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 500));
      });
      const host = new URL(url).hostname.replace(/^www\./, '');
      const links = await page.evaluate((host) => {
        const res = [];
        for (const a of document.querySelectorAll('a[href]')) {
          try {
            const u = new URL(a.href);
            const h = u.hostname.replace(/^www\./, '');
            if (!/^https?:$/.test(u.protocol) || h.includes(host) || /twitter|x\.com|instagram|facebook|linkedin|youtube|dribbble|behance|google|apple\.com\/app|pinterest|tiktok|github\.com|webflow\.com\/(?!made)|framer\.com\/(?!@)|figma\.com|cdn|vimeo|discord|threads|medium/.test(h)) continue;
            res.push({ href: u.origin + u.pathname, text: (a.innerText || a.title || '').trim().slice(0, 80) });
          } catch {}
        }
        return res;
      }, host);
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      await page.screenshot({ path: `dirs/${name}.jpg`, type: 'jpeg', quality: 55, fullPage: true, clip: { x: 0, y: 0, width: 1440, height: Math.min(h, 6000) } });
      out[name] = { url, links };
      console.log('ok', name, links.length);
    } catch (e) {
      out[name] = { url, err: String(e.message).slice(0, 150) };
      console.log('ERR', name, String(e.message).slice(0, 100));
    }
    await ctx.close();
  }
}));
fs.writeFileSync('dirs/links.json', JSON.stringify(out, null, 1));
await browser.close();
