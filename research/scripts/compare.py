"""Build before/after images and the example grid.

Usage: python research/scripts/compare.py   (run from repo root; needs Pillow)
"""
from PIL import Image, ImageDraw, ImageFont

EXAMPLES = [
    # name, brief, tells without the file, tells with the file
    ("saas", '"landing page for an AI SaaS that turns sales calls into CRM updates"', 4, 0),
    ("dental", '"landing page for a dental clinic"', 4, 0),
    ("brick", '"brick landing page, color red, 3d"', 4, 0),
    ("lighter", '"design a landing page for a luxury lighter brand"', 3, 0),
    ("gradient-pack", '"build a landing page for a gradient pack"', 7, 0),
]
BG = (17, 17, 16)
FG = (240, 237, 230)
DIM = (150, 147, 140)
RED = (226, 84, 62)
GREEN = (120, 200, 140)


def font(size, bold=False):
    for path in (
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
    ):
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


def hero(path, width):
    im = Image.open(path).convert("RGB")
    h = round(im.height * width / im.width)
    return im.resize((width, h), Image.LANCZOS)


def compare(name, brief, before_n, after_n):
    W, pad, gap, head = 1100, 48, 32, 150
    before = hero(f"examples/without-the-file/{name}/shot-desktop.jpg", W)
    after = hero(f"examples/{name}/shot-desktop.jpg", W)
    H = head + 52 + max(before.height, after.height) + pad
    canvas = Image.new("RGB", (pad * 2 + W * 2 + gap, H), BG)
    d = ImageDraw.Draw(canvas)
    d.text((pad, 40), "Same one-line brief, same model", font=font(26), fill=DIM)
    d.text((pad, 78), brief, font=font(40, True), fill=FG)
    y = head
    for i, (im, label, n, col) in enumerate(
        [(before, "Without ANTI-SLOP.md", before_n, RED), (after, "With ANTI-SLOP.md", after_n, GREEN)]
    ):
        x = pad + i * (W + gap)
        d.text((x, y), label, font=font(28, True), fill=FG)
        tag = f"{n} slop tell{'s' if n != 1 else ''} (slop-check)"
        tw = d.textlength(tag, font=font(24))
        d.text((x + W - tw, y + 4), tag, font=font(24), fill=col)
        canvas.paste(im, (x, y + 52))
    canvas.save(f"examples/before-after/{name}.jpg", quality=84, optimize=True)
    return canvas


GRID = ["saas", "brick", "dental", "lighter"]


def grid():
    W, pad, gap = 1200, 40, 24
    names = GRID
    if len(names) == 5:
        # First example featured full width, the rest in a row beneath it.
        full = W * 2 + gap
        n = len(names) - 1
        small = (full - gap * (n - 1)) // n
        top = hero(f"examples/{names[0]}/shot-desktop.jpg", full)
        row = [hero(f"examples/{n}/shot-desktop.jpg", small) for n in names[1:]]
        canvas = Image.new("RGB", (pad * 2 + full, pad * 2 + top.height + gap + row[0].height), BG)
        canvas.paste(top, (pad, pad))
        for i, t in enumerate(row):
            canvas.paste(t, (pad + i * (small + gap), pad + top.height + gap))
    else:
        tiles = [hero(f"examples/{n}/shot-desktop.jpg", W) for n in names]
        th = tiles[0].height
        canvas = Image.new("RGB", (pad * 2 + W * 2 + gap, pad * 2 + th * 2 + gap), BG)
        for i, t in enumerate(tiles):
            canvas.paste(t, (pad + (i % 2) * (W + gap), pad + (i // 2) * (th + gap)))
    canvas.save("examples/showcase.jpg", quality=84, optimize=True)


if __name__ == "__main__":
    for e in EXAMPLES:
        compare(*e)
    grid()
    print("wrote examples/before-after/*.jpg and examples/showcase.jpg")
