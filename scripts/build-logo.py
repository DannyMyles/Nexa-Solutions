"""Builds the NexaGen logo lockup as self-contained SVG files.

  public/images/brand/nexagen-logo.svg        green, for light backgrounds
  public/images/brand/nexagen-logo-light.svg  white name, for the dark photo header

Layout follows the Quality Care logo: the N mark, then "NexaGen Solutions" on one line and the
tagline in small italic underneath. The letters are converted to outlines from the Montserrat files
in src/fonts, so the logo looks the same everywhere and needs no web font.

Run from the project root: python3 scripts/build-logo.py
"""
import math
import os
import re

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FONT = os.path.join(ROOT, "src", "fonts", "Montserrat-SemiBold.ttf")
MARK = os.path.join(ROOT, "public", "images", "brand", "nexagen-mark.svg")
OUT = os.path.join(ROOT, "public", "images", "brand")

NAME = [("Nexa", "dark"), ("Gen", "mint"), (" Solutions", "dark")]
TAGLINE = "Innovate. Integrate. Elevate."

MARK_H = 64  # mark height; everything else is sized against it
GAP = 14  # space between mark and text
NAME_SIZE, NAME_TRACK, NAME_BASE = 30, -0.035, 33
TAG_SIZE, TAG_TRACK, TAG_BASE, TAG_SLANT = 13.4, 0.0, 55, 12  # slant in degrees, like a browser's synthetic italic

TONES = {
    "nexagen-logo.svg": {"dark": "#1C714A", "mint": "#43BB92", "tag": "#1F7A55"},
    "nexagen-logo-light.svg": {"dark": "#FFFFFF", "mint": "#43BB92", "tag": "#9FE0C6"},
}

font = TTFont(FONT)
glyphs = font.getGlyphSet()
cmap = font.getBestCmap()
hmtx = font["hmtx"]
upm = font["head"].unitsPerEm


def kern_pairs():
    """Pair kerning from the font's GPOS table (format 1 and 2 pair adjustments)."""
    pairs = {}
    if "GPOS" not in font:
        return pairs
    for lookup in font["GPOS"].table.LookupList.Lookup:
        for st in lookup.SubTable:
            if lookup.LookupType == 9:
                st = st.ExtSubTable
            if getattr(st, "LookupType", lookup.LookupType) != 2:
                continue
            cov = st.Coverage.glyphs
            if st.Format == 1:
                for i, first in enumerate(cov):
                    for pvr in st.PairSet[i].PairValueRecord:
                        v = pvr.Value1.XAdvance if pvr.Value1 and hasattr(pvr.Value1, "XAdvance") else 0
                        if v:
                            pairs.setdefault((first, pvr.SecondGlyph), v)
            elif st.Format == 2:
                c1 = st.ClassDef1.classDefs
                c2 = st.ClassDef2.classDefs
                for first in cov:
                    k1 = c1.get(first, 0)
                    rec = st.Class1Record[k1]
                    for second, k2 in c2.items():
                        v1 = rec.Class2Record[k2].Value1
                        v = getattr(v1, "XAdvance", 0) if v1 else 0
                        if v:
                            pairs.setdefault((first, second), v)
    return pairs


KERN = kern_pairs()


def text_paths(text, x, base, size, track, slant=0.0):
    """Outline path data for text starting at x on the given baseline; returns (path_d, end_x)."""
    s = size / upm
    tan = math.tan(math.radians(slant))
    ds, prev = [], None
    for ch in text:
        g = cmap.get(ord(ch))
        if g is None:
            raise SystemExit(f"Glyph missing for {ch!r}")
        if prev is not None:
            x += KERN.get((prev, g), 0) * s
        pen = SVGPathPen(glyphs)
        glyphs[g].draw(TransformPen(pen, (s, 0, s * tan, -s, x, base)))
        d = pen.getCommands()
        if d:
            ds.append(d)
        x += hmtx[g][0] * s + track * size
        prev = g
    return " ".join(ds), x - track * size


def mark_svg():
    raw = open(MARK, encoding="utf-8").read()
    raw = re.sub(r"<\?xml[^>]*>\s*", "", raw)
    vb = re.search(r'viewBox="([^"]+)"', raw).group(1)
    _, _, w, h = (float(v) for v in vb.split())
    inner = raw[raw.index(">", raw.index("<svg")) + 1 : raw.rindex("</svg>")]
    width = MARK_H * w / h
    return f'<svg x="0" y="0" width="{width:.2f}" height="{MARK_H}" viewBox="{vb}">{inner}</svg>', width


def build():
    mark, mark_w = mark_svg()
    tx = mark_w + GAP
    for fname, colours in TONES.items():
        parts, x = [], tx
        for chunk, tone in NAME:
            d, x = text_paths(chunk, x, NAME_BASE, NAME_SIZE, NAME_TRACK)
            if d:
                parts.append(f'<path fill="{colours[tone]}" d="{d}"/>')
            x += NAME_TRACK * NAME_SIZE
        name_end = x
        d, tag_end = text_paths(TAGLINE, tx, TAG_BASE, TAG_SIZE, TAG_TRACK, TAG_SLANT)
        parts.append(f'<path fill="{colours["tag"]}" d="{d}"/>')
        width = math.ceil(max(name_end, tag_end) + 2)
        svg = (
            f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {width} {MARK_H}" width="{width}" height="{MARK_H}" '
            f'role="img" aria-label="NexaGen Solutions. {TAGLINE}">'
            f"<title>NexaGen Solutions. {TAGLINE}</title>{mark}{''.join(parts)}</svg>\n"
        )
        with open(os.path.join(OUT, fname), "w", encoding="utf-8") as f:
            f.write(svg)
        print(f"{fname}: {width} x {MARK_H}")


build()
