"""Aggregate design measurements across captured sites."""
import json, re, statistics as st, sys
from collections import Counter, defaultdict

files = sys.argv[1:] or ['shots/metrics.jsonl', 'shots_dirs/metrics.jsonl']
recs = []
for f in files:
    for l in open(f):
        if l.strip():
            r = json.loads(l)
            if r.get('ok'):
                recs.append(r)
print('N sites', len(recs))


def rgb(s):
    m = re.findall(r'[\d.]+', s or '')
    return tuple(float(x) for x in m[:4]) if len(m) >= 3 else None


def lum(c):
    r, g, b = [x / 255 for x in c[:3]]
    f = lambda v: v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def sat(c):
    r, g, b = [x / 255 for x in c[:3]]
    mx, mn = max(r, g, b), min(r, g, b)
    return 0 if mx == 0 else (mx - mn) / mx


def pct(vals, ps=(10, 25, 50, 75, 90)):
    v = sorted(x for x in vals if x is not None)
    if not v:
        return {}
    return {p: round(v[min(len(v) - 1, int(len(v) * p / 100))], 3) for p in ps}


def show(name, vals):
    print(f'{name:38s} n={len([v for v in vals if v is not None]):3d}', pct(vals))


H = [r['hero'] for r in recs if r.get('hero')]
print('\n== HERO HEADLINE ==')
show('hero size px', [h['size'] for h in H])
show('hero size vw', [h['sizeVw'] for h in H])
show('hero letter-spacing em', [h['ls'] for h in H])
show('hero line-height', [h['lh'] for h in H])
show('hero words', [h['words'] for h in H])
print('hero weight', Counter(h['weight'] for h in H).most_common(8))
print('hero transform', Counter(h['transform'] for h in H).most_common())
print('hero align', Counter(h['align'] for h in H).most_common())
print('hero italic', Counter(h['style'] for h in H).most_common())
big = [h for h in H if h['size'] >= 48]
show('hero ls (size>=48)', [h['ls'] for h in big])
show('hero lh (size>=48)', [h['lh'] for h in big])
print('share of heroes with negative tracking (>=48px):', round(sum(1 for h in big if h['ls'] < 0) / max(len(big), 1), 2))
print('share of heroes with lh <= 1.1 (>=48px):', round(sum(1 for h in big if h['lh'] <= 1.1) / max(len(big), 1), 2))

print('\n== TYPOGRAPHY SYSTEM ==')
show('font families used', [r['fontCount'] for r in recs])
show('distinct font sizes', [r['sizeCount'] for r in recs])
show('uppercase share of text', [r['uppercaseShare'] for r in recs])
fam = Counter()
for r in recs:
    for f, s in r['fonts'][:2]:
        fam[f] += 1
print('top families (primary/secondary):', fam.most_common(60))
mono = sum(1 for r in recs if any(re.search(r'mono|code|courier|plex mono|jetbrains', f, re.I) for f, _ in r['fonts']))
print('sites using a mono face anywhere:', mono, '/', len(recs))
DEFAULTS = re.compile(r'^(inter|inter variable|intervariable|roboto|open sans|poppins|montserrat|lato|system-ui|-apple-system|ui-sans-serif|arial|helvetica|helvetica neue|space grotesk|dm sans|playfair display|instrument serif|geist|geistsans|manrope|plus jakarta sans|outfit|sora|figtree|nunito|raleway|work sans)$', re.I)
prim = [r['fonts'][0][0] for r in recs if r['fonts']]
print('primary family is a free/default face:', sum(1 for f in prim if DEFAULTS.match(f.strip())), '/', len(prim))
print('hero family is a free/default face:', sum(1 for h in H if DEFAULTS.match(h['family'].strip())), '/', len(H))
serif_kw = re.compile(r'serif|garamond|times|georgia|tiempos|canela|freight|lyon|caslon|didot|bodoni|baskerville|signifier|editorial|recoleta|domaine|gt super|ogg|reckless|financier|publico|playfair|cormorant|newsreader|instrument serif|portrait|noe|sabon|minion|lora|merriweather|copernicus|styrene b|times', re.I)
print('hero uses serif-ish family:', sum(1 for h in H if serif_kw.search(h['family']) and 'sans' not in h['family'].lower()), '/', len(H))
weights = Counter()
for r in recs:
    for w, s in r['weights']:
        weights[w] += s
print('body-text weight mass:', [(w, round(v, 1)) for w, v in weights.most_common(8)])

print('\n== BODY TEXT ==')
B = [r['body'] for r in recs if r.get('body') and r['body'].get('fs')]
show('body font-size px', [b['fs'] for b in B])
show('body line-height', [b['lh'] for b in B])
show('body chars/line (est)', [b['cpl'] for b in B])
show('body paragraph width px', [b['width'] for b in B])

print('\n== COLOR ==')
bgl, tints = [], Counter()
dark = 0
for r in recs:
    c = rgb(r['bgs'][0][0]) if r.get('bgs') else rgb(r['bodyBg'])
    if not c or (len(c) == 4 and c[3] == 0):
        c = (255, 255, 255)
    L = lum(c)
    bgl.append(L)
    if L < 0.05:
        dark += 1
    key = 'pure white' if c[:3] == (255, 255, 255) else 'pure black' if c[:3] == (0, 0, 0) else ('near-white tinted' if L > 0.8 else 'near-black tinted' if L < 0.05 else 'mid/colored')
    tints[key] += 1
print('dominant bg:', tints.most_common())
print('dark-dominant sites:', dark, '/', len(recs))
txt = Counter()
for r in recs:
    c = rgb(r['textColors'][0][0]) if r.get('textColors') else None
    if c:
        txt['pure black' if c[:3] == (0, 0, 0) else 'pure white' if c[:3] == (255, 255, 255) else 'near-black' if lum(c) < 0.05 else 'near-white' if lum(c) > 0.8 else 'grey/colored'] += 1
print('dominant text color:', txt.most_common())
accent_counts = []
for r in recs:
    cols = set()
    for c, _ in r.get('bgs', []) + r.get('textColors', []):
        cc = rgb(c)
        if cc and sat(cc) > 0.35 and 0.03 < lum(cc) < 0.9:
            cols.add(tuple(int(x) // 24 for x in cc[:3]))
    accent_counts.append(len(cols))
show('saturated colors among top bg/text', accent_counts)

print('\n== SURFACES ==')
show('elements with gradient bg', [r['gradients'] for r in recs])
show('elements with box-shadow', [r['shadows'] for r in recs])
show('elements with backdrop blur', [r['blur'] for r in recs])
show('elements with borders', [r['borders'] for r in recs])
rad = Counter()
for r in recs:
    for k, v in r['ctaRadii'].items():
        px = re.findall(r'[\d.]+', k)
        if not px:
            continue
        p = float(px[0])
        b = '0' if p == 0 else '1-4' if p <= 4 else '5-8' if p <= 8 else '9-16' if p <= 16 else '17-30' if p <= 30 else 'pill(>30)'
        rad[b] += 1
print('CTA radius buckets:', rad.most_common())

print('\n== CONTENT ==')
show('page height px', [r['pageHeight'] for r in recs])
show('words on page', [r['words'] for r in recs])
show('emoji count', [r['emoji'] for r in recs])
print('sites with any emoji:', sum(1 for r in recs if r['emoji'] > 0), '/', len(recs))
show('videos', [r['videos'] for r in recs])
show('canvas (webgl/2d)', [r['canvases'] for r in recs])
show('imgs', [r['imgs'] for r in recs])
cta = Counter()
for r in recs:
    for c in r['ctas']:
        if c['inHero']:
            cta[c['text'].lower()] += 1
print('hero CTA texts:', cta.most_common(60))
heroes_cta = [sum(1 for c in r['ctas'] if c['inHero']) for r in recs]
show('bordered/filled CTAs in first viewport', heroes_cta)

print('\n== HERO HEADLINES (sample) ==')
by = defaultdict(list)
for r in recs:
    if r.get('hero'):
        by[r['industry']].append(f"{r['slug']}: {r['hero']['text'][:110]} [{r['hero']['family']} {int(r['hero']['size'])}px w{r['hero']['weight']} ls{r['hero']['ls']} lh{r['hero']['lh']}]")
for k, v in by.items():
    print('\n#', k)
    for x in v:
        print('  ', x)
