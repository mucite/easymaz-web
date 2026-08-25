"""Lift another vendor's name off the hero photograph.

The stock shot of the till carries a wordmark in four places — screen bezel, receipt printer,
cash drawer and scanner handle. Three come out by clone-stamping: copy a same-sized piece of the
very same moulding from beside or below the mark, so the patch keeps that panel's own gradient,
grain and highlight. A flat fill sampled from a neighbouring band read as a grey rectangle; the
plastic is lit, not uniform.

The bezel one cannot be cloned. The bezel is a thin tilted band there, and any patch wide enough
to cover the name also crosses its outer edge, which then lands in the wrong place and smears into
the background. A median wide enough to swallow a letter stroke erases the name in place instead:
long straight structures — like the bezel edge — are exactly what a median preserves.

Run from the repo root, against the ORIGINAL photograph: it rewrites the file in place, so a second
run would clone-stamp and median an already-cleaned image. To re-run it, restore the original first:

    git show 2a9c48d~1:public/pos.webp > public/pos.webp && python3 scripts/debrand.py
"""

from PIL import Image, ImageDraw, ImageFilter

SRC = 'public/pos.webp'

CLONE = [
    ((794, 521, 863, 551), (0, 36)),    # printer      <- body below
    ((251, 835, 341, 869), (124, 0)),   # drawer front <- front to its right
    ((309, 572, 367, 601), (0, 30)),    # scanner      <- handle below
]
BEZEL = (418, 416, 542, 452)
BEZEL_PASSES, BEZEL_MEDIAN, PAD = 2, 15, 16

im = Image.open(SRC).convert('RGBA')

for (x0, y0, x1, y1), (dx, dy) in CLONE:
    im.paste(im.crop((x0 + dx, y0 + dy, x1 + dx, y1 + dy)), (x0, y0))

region = im.crop((BEZEL[0] - PAD, BEZEL[1] - PAD, BEZEL[2] + PAD, BEZEL[3] + PAD))
for _ in range(BEZEL_PASSES):
    region = region.filter(ImageFilter.MedianFilter(BEZEL_MEDIAN))
im.paste(region.crop((PAD, PAD, PAD + BEZEL[2] - BEZEL[0], PAD + BEZEL[3] - BEZEL[1])), BEZEL[:2])

mask = Image.new('L', im.size, 0)
md = ImageDraw.Draw(mask)
for box, _ in CLONE:
    md.rectangle((box[0] - 2, box[1] - 2, box[2] + 2, box[3] + 2), fill=255)
im = Image.composite(im.filter(ImageFilter.GaussianBlur(2)), im, mask.filter(ImageFilter.GaussianBlur(3)))

im.save(SRC, 'WEBP', quality=90, method=6)
print('wrote', SRC, im.size)
