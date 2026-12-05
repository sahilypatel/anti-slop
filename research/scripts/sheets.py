"""Build per-industry contact sheets: hero grids and full-page strips."""
import json, os, sys
from collections import defaultdict
from PIL import Image, ImageDraw, ImageFont

Image.MAX_IMAGE_PIXELS = None
shots = sys.argv[1] if len(sys.argv) > 1 else 'shots'
out = os.path.join(shots, 'sheets')
os.makedirs(out, exist_ok=True)
font = ImageFont.load_default(size=16)

recs = [json.loads(l) for l in open(os.path.join(shots, 'metrics.jsonl')) if l.strip()]
by = defaultdict(list)
for r in recs:
    if r.get('ok'):
        by[r['industry']].append(r)


def hero_grid(name, items, cols=3, w=560):
    h = int(w * 900 / 1440)
    rows = (len(items) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * (w + 10) + 10, rows * (h + 34) + 10), (40, 40, 40))
    d = ImageDraw.Draw(sheet)
    for i, r in enumerate(items):
        p = os.path.join(shots, f"{r['slug']}__hero.jpg")
        if not os.path.exists(p):
            continue
        im = Image.open(p).convert('RGB').resize((w, h))
        x, y = 10 + (i % cols) * (w + 10), 10 + (i // cols) * (h + 34)
        sheet.paste(im, (x, y + 24))
        d.text((x, y + 2), r['slug'], fill=(230, 230, 230), font=font)
    sheet.save(os.path.join(out, f'{name}__heroes.jpg'), quality=72)


def strips(name, items, per=6, w=300, maxh=2600):
    for k in range(0, len(items), per):
        chunk = items[k:k + per]
        sheet = Image.new('RGB', (len(chunk) * (w + 10) + 10, maxh + 40), (40, 40, 40))
        d = ImageDraw.Draw(sheet)
        for i, r in enumerate(chunk):
            p = os.path.join(shots, f"{r['slug']}__full.jpg")
            if not os.path.exists(p):
                continue
            im = Image.open(p).convert('RGB')
            sc = w / im.width
            im = im.resize((w, max(1, int(im.height * sc))))
            im = im.crop((0, 0, w, min(im.height, maxh)))
            x = 10 + i * (w + 10)
            sheet.paste(im, (x, 34))
            d.text((x, 8), r['slug'][:34], fill=(230, 230, 230), font=font)
        sheet.save(os.path.join(out, f'{name}__full{k // per + 1}.jpg'), quality=70)


for ind, items in by.items():
    for k in range(0, len(items), 9):
        hero_grid(f'{ind}{k // 9 + 1}', items[k:k + 9])
    strips(ind, items)
print('sheets', len(os.listdir(out)))
