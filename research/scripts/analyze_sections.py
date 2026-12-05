"""Classify DOM sections, compute section-level stats, and build per-type contact sheets."""
import json, os, re, random, statistics as st, sys
from collections import Counter, defaultdict

src = sys.argv[1] if len(sys.argv) > 1 else 'v2'
SHEETS = '--sheets' in sys.argv
pages = []
for f in [os.path.join(src, 'pages.jsonl')] + [a for a in sys.argv[2:] if a.endswith('.jsonl')]:
    for l in open(f):
        if l.strip():
            r = json.loads(l)
            if r.get('ok') and r.get('sections') is not None:
                r['_dir'] = os.path.dirname(f)
                pages.append(r)
BLOCKT = re.compile(r'access denied|just a moment|security verification|attention required|forbidden|captcha|working on it|not supported', re.I)
pages = [p for p in pages if not BLOCKT.search(p.get('title') or '') and p.get('words', 0) > 30]
seen = {}
for p in pages:
    seen[p['url']] = p
pages = list(seen.values())
print('pages', len(pages))


def rgb(s):
    m = re.findall(r'[\d.]+', s or '')
    return tuple(float(x) for x in m[:3]) if len(m) >= 3 else (255, 255, 255)


def lum(c):
    f = lambda v: (v / 255) / 12.92 if v / 255 <= 0.03928 else (((v / 255) + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2])


def merge(secs):
    secs = sorted([s for s in secs if s['h'] >= 120], key=lambda s: s['y'])
    out = []
    for s in secs:
        if out and s['y'] < out[-1]['y'] + out[-1]['h'] * 0.5:
            continue  # overlapping/nested duplicate
        if out and out[-1].get('_headonly') and not s['heads']:
            p = out[-1]
            p['h'] = s['y'] + s['h'] - p['y']
            for k in ('imgs', 'svgs', 'videos', 'canvas', 'buttons', 'inputs', 'tables', 'details', 'words'):
                p[k] += s[k]
            p['rep'] = max(p['rep'], s['rep']); p['repW'] = p['repW'] or s['repW']
            p['price'] |= s['price']; p['quote'] |= s['quote']; p['bigNum'] |= s['bigNum']
            p['snippet'] += ' ' + s['snippet']
            p['_headonly'] = False
            continue
        s = dict(s)
        s['_headonly'] = s['words'] < 40 and bool(s['heads']) and s['imgs'] == 0 and s['h'] < 320
        out.append(s)
    return out


def classify(s, i, n, page):
    idc, txt = s['idc'], (s['snippet'] + ' ' + ' '.join(s['heads'])).lower()
    media = s['imgs'] + s['videos'] + s['canvas']
    if i == 0 or (s['y'] < 300 and s['maxFont'] >= 32):
        return 'hero'
    if 'footer' in idc or s['tag'] == 'footer' or (i >= n - 2 and s['words'] > 60 and s['maxFont'] <= 20):
        return 'footer'
    if 'faq' in idc or s['details'] >= 4 or 'frequently asked' in txt or 'questions' in ' '.join(s['heads']).lower():
        return 'faq'
    if 'pric' in idc or (s['price'] and s['rep'] >= 2 and re.search(r'/\s?(mo|month|yr|year)|per (month|user|seat)|free|plan', txt)):
        return 'pricing'
    if 'testimon' in idc or 'review' in idc or (s['quote'] and s['words'] < 450 and re.search(r'“|"', s['snippet'])):
        return 'testimonial'
    if ('logo' in idc or 'trusted' in txt or 'used by' in txt or 'customers' in idc) and s['words'] < 60 and s['h'] < 500:
        return 'logos'
    if s['rep'] >= 4 and s['words'] < 45 and media + s['svgs'] >= 4 and s['h'] < 450:
        return 'logos'
    if s['bigNum'] and s['rep'] >= 2 and s['words'] < 90 and s['maxFont'] >= 36:
        return 'stats'
    if i >= n - 3 and s['words'] < 45 and s['buttons'] + s['inputs'] >= 1 and s['h'] < 700:
        return 'cta'
    if s['rep'] >= 3 and 0 < s['repW'] < 620:
        return 'card-grid'
    if media + s['svgs'] >= 1 and s['words'] < 90:
        return 'media'
    if s['words'] >= 90 and s['rep'] < 3:
        return 'text-led'
    return 'split/mixed'


typecounts, perpage, runs, alts, heights, nsecs = Counter(), defaultdict(set), [], [], defaultdict(list), []
dark_sw, cards_share = [], []
samples = defaultdict(list)
for p in pages:
    secs = merge(p['sections'])
    if len(secs) < 2:
        continue
    n = len(secs)
    types = [classify(s, i, n, p) for i, s in enumerate(secs)]
    nsecs.append(n)
    body = [t for t in types if t not in ('hero', 'footer')]
    if body:
        cards_share.append(sum(1 for t in body if t == 'card-grid') / len(body))
    for t, s in zip(types, secs):
        typecounts[t] += 1
        perpage[t].add(p['url'])
        heights[t].append(s['h'])
        samples[t].append((p, s))
    # longest run of same type (excluding hero/footer)
    best = cur = 1
    for a, b in zip(body, body[1:]):
        cur = cur + 1 if a == b else 1
        best = max(best, cur)
    runs.append(best if body else 0)
    L = [lum(rgb(s['bg'])) for s in secs]
    sw = sum(1 for a, b in zip(L, L[1:]) if abs(a - b) > 0.08)
    alts.append(sw / max(1, n - 1))
    dark_sw.append(sum(1 for a, b in zip(L, L[1:]) if (a < 0.2) != (b < 0.2)))

N = len(nsecs)
q = lambda v, p: sorted(v)[int(len(v) * p)] if v else None
print('pages with sections', N)
print('sections/page median', q(nsecs, .5), 'p25', q(nsecs, .25), 'p75', q(nsecs, .75))
print('\nshare of pages containing each section type:')
for t, _ in typecounts.most_common():
    print(f'  {t:12s} {len(perpage[t]) / N:5.0%}   median height {q(heights[t], .5)}px')
print('\ncard-grid share of body sections: median', round(q(cards_share, .5), 2), 'p75', round(q(cards_share, .75), 2), '| pages where >=50% body sections are card grids:', f'{sum(1 for c in cards_share if c >= .5) / len(cards_share):.0%}')
print('longest run of same section type: median', q(runs, .5), 'p75', q(runs, .75), '| pages with run>=3:', f'{sum(1 for r in runs if r >= 3) / len(runs):.0%}')
print('background change rate between adjacent sections: median', round(q(alts, .5), 2), 'p75', round(q(alts, .75), 2))
print('light<->dark switches per page: median', q(dark_sw, .5), 'p75', q(dark_sw, .75), '| pages with 0 switches:', f'{sum(1 for d in dark_sw if d == 0) / len(dark_sw):.0%}')
by_ind = defaultdict(list)
for p in pages:
    by_ind[p['industry']].append(p)
print('\npages per industry:', {k: len(v) for k, v in sorted(by_ind.items(), key=lambda x: -len(x[1]))})

if SHEETS:
    from PIL import Image, ImageDraw, ImageFont
    Image.MAX_IMAGE_PIXELS = None
    font = ImageFont.load_default(size=13)
    os.makedirs(os.path.join(src, 'secsheets'), exist_ok=True)
    random.seed(7)
    cache = {}
    for t, items in samples.items():
        random.shuffle(items)
        for k in range(0, min(len(items), 48), 12):
            chunk = items[k:k + 12]
            W, cols, MH = 470, 3, 520
            tiles = []
            for p, s in chunk:
                fp = os.path.join(p['_dir'], f"{p['slug']}__full.jpg")
                if not os.path.exists(fp):
                    continue
                if fp not in cache:
                    cache.clear(); cache[fp] = Image.open(fp).convert('RGB')
                im = cache[fp]
                y0, y1 = s['y'], min(s['y'] + min(s['h'], 1400), im.height)
                if y1 - y0 < 60:
                    continue
                c = im.crop((0, y0, im.width, y1))
                c = c.resize((W, max(1, int(c.height * W / c.width))))
                tiles.append((p['slug'], c.crop((0, 0, W, min(c.height, MH)))))
            if not tiles:
                continue
            rows = (len(tiles) + cols - 1) // cols
            sheet = Image.new('RGB', (cols * (W + 8) + 8, rows * (MH + 24) + 8), (28, 28, 28))
            d = ImageDraw.Draw(sheet)
            for i, (sl, c) in enumerate(tiles):
                x, y = 8 + (i % cols) * (W + 8), 8 + (i // cols) * (MH + 24)
                sheet.paste(c, (x, y + 20)); d.text((x, y + 3), sl[:40], fill=(220, 220, 220), font=font)
            sheet.save(os.path.join(src, 'secsheets', f"{t.replace('/', '-')}_{k // 12 + 1}.jpg"), quality=70)
    print('sheets written')

SAAS = {'devtools', 'dir_saas', 'ai', 'productivity', 'enterprise_b2b', 'fintech'}
grp = defaultdict(lambda: defaultdict(set)); gn = Counter()
for p in pages:
    secs = merge(p['sections'])
    if len(secs) < 3: continue
    g = 'software' if p['industry'] in SAAS else 'everything else'
    gn[g] += 1
    n = len(secs)
    for i, s in enumerate(secs):
        grp[g][classify(s, i, n, p)].add(p['url'])
print('\nby group:')
for g in gn:
    print(' ', g, gn[g], {t: f"{len(v) / gn[g]:.0%}" for t, v in sorted(grp[g].items())})
