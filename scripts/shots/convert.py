#!/usr/bin/env python3
"""Resize the captures to the widths the page draws them at, and encode webp.

A screenshot is evidence only while it is legible, so each width here is the one
the component actually renders the image at (times a little, for a 2x screen) —
see the LAYOUT table in src/components/HowItWorks.tsx. Shipping the raw 3x phone
capture would be 1242px of image for a 330px slot.
"""
import os
import subprocess
import sys

from PIL import Image

# name -> width to ship. Both languages of each.
WIDTHS = {
    "menu": 828,
    "order": 828,
    "kitchen": 1600,
    "receipt": 760,
    "register": 1600,
}
QUALITY = "82"


def main(src_dir: str, out_dir: str) -> int:
    os.makedirs(out_dir, exist_ok=True)
    missing = []
    for name, width in WIDTHS.items():
        for lang in ("en", "am"):
            src = os.path.join(src_dir, f"shot-{name}-{lang}.png")
            if not os.path.exists(src):
                missing.append(src)
                continue
            image = Image.open(src).convert("RGB")
            if image.width > width:
                height = round(image.height * width / image.width)
                image = image.resize((width, height), Image.LANCZOS)
            tmp = os.path.join(src_dir, f"resized-{name}-{lang}.png")
            image.save(tmp)
            dst = os.path.join(out_dir, f"{name}-{lang}.webp")
            subprocess.run(["cwebp", "-q", QUALITY, "-quiet", tmp, "-o", dst], check=True)
            os.remove(tmp)
            print(f"{dst}  {image.width}x{image.height}  {os.path.getsize(dst) // 1024} KB")

    if missing:
        print("\nmissing captures:", *missing, sep="\n  ", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print(__doc__, file=sys.stderr)
        print("usage: convert.py <capture-dir> <out-dir>", file=sys.stderr)
        raise SystemExit(2)
    raise SystemExit(main(sys.argv[1], sys.argv[2]))
