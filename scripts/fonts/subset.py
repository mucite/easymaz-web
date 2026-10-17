"""Builds the two self-hosted web fonts in src/assets/fonts/ from the npm packages.

  manrope.woff2   Manrope, Latin only, variable weight 400 to 800. One file for the whole Latin
                  page (body and headings), so one preload covers everything above the fold.
  ethiopic.woff2  Noto Sans Ethiopic, the Ethiopic syllabary block (U+1200 to U+137F, what
                  Amharic uses), variable weight 400 to 700. Fetched only when Ethiopic text is
                  on the page (unicode-range).

Run when a face is upgraded:
  python3 -m pip install fonttools brotli && python3 scripts/fonts/subset.py
"""
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

PUNCT = [0x2013, 0x2018, 0x2019, 0x201C, 0x201D, 0x2026, 0x2022, 0x2212, 0xD7]


def build(src, out, unicodes, limits, features):
    font = TTFont(src, lazy=False)
    options = subset.Options()
    options.flavor = 'woff2'
    options.layout_features = features
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=unicodes)
    subsetter.subset(font)
    font = instancer.instantiateVariableFont(font, limits)
    font.flavor = 'woff2'
    font.save(out)


build(
    'node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
    'src/assets/fonts/manrope.woff2',
    [*range(0x20, 0x7F), *range(0xA0, 0x100), *PUNCT],
    {'wght': (400, 800)},
    ['kern', 'liga', 'calt', 'tnum', 'lnum', 'case'],
)
build(
    'node_modules/@fontsource-variable/noto-sans-ethiopic/files/noto-sans-ethiopic-ethiopic-wght-normal.woff2',
    'src/assets/fonts/ethiopic.woff2',
    [*range(0x1200, 0x1380), 0x20, 0xA0],
    {'wght': (400, 700)},
    ['*'],
)
