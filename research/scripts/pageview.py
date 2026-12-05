"""Wrap a tall full-page screenshot into side-by-side columns for review."""
import sys, os
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
out = sys.argv[1]
w, colh, cols = 520, 1500, 4
for src in sys.argv[2:]:
    im = Image.open(src).convert('RGB')
    im = im.resize((w, int(im.height * w / im.width)))
    n = min(cols, (im.height + colh - 1) // colh)
    sheet = Image.new('RGB', (n * (w + 12), colh), (30, 30, 30))
    for i in range(n):
        part = im.crop((0, i * colh, w, min(im.height, (i + 1) * colh)))
        sheet.paste(part, (i * (w + 12), 0))
    os.makedirs(out, exist_ok=True)
    sheet.save(os.path.join(out, os.path.basename(src).replace('__full', '__pv')), quality=78)
