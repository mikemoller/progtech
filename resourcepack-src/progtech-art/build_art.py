#!/usr/bin/env python3
"""
ProgTech Art Pack Builder (PureBDcraft-inspired Comic Magitech)

Generates all visual assets for ProgTech from raw generated key art + vector specs:
  1. Emblem / Launcher Icon (512, 256, 128, 64, 32, 16) with transparent octagonal corners
  2. Transparent PROGTECH comic wordmark logo (title screen, loading screen, README)
  3. Main Menu & Loading Screen backdrops + composited README Hero Banner
  4. PureBDcraft comic UI sprites (buttons, square icon buttons, loading bar, version pill)
  5. All 8 custom ProgTech KubeJS item textures (128x PNG-8, PureBDcraft-compliant)
  6. Visual contact sheet for verification
"""

from __future__ import annotations

import math
import os
import sys
from collections import deque
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[2]
RAW_DIR = Path(__file__).resolve().parent / "raw"
DOCS_ASSETS = ROOT / "docs" / "assets"
FM_ASSETS = ROOT / "config" / "fancymenu" / "assets" / "progtech"
PROGTECH_CFG = ROOT / "config" / "progtech"
KUBEJS_ITEMS = ROOT / "kubejs" / "assets" / "progtech" / "textures" / "item"
PREVIEW_DIR = Path(__file__).resolve().parent / "previews"


def ensure_dirs() -> None:
    for d in (DOCS_ASSETS, FM_ASSETS, PROGTECH_CFG, KUBEJS_ITEMS, PREVIEW_DIR):
        d.mkdir(parents=True, exist_ok=True)


# ---------------------------------------------------------------------------
# Color & PureBDcraft Helpers
# ---------------------------------------------------------------------------

def hex_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def rgb_rgba(c: tuple[int, int, int], a: int = 255) -> tuple[int, int, int, int]:
    return (c[0], c[1], c[2], a)


def overlay_blend(base: tuple[int, int, int], top: tuple[int, int, int], opacity: float) -> tuple[int, int, int]:
    out = []
    for b, t in zip(base, top):
        bf = b / 255.0
        tf = t / 255.0
        ov = (2 * bf * tf) if bf < 0.5 else (1 - 2 * (1 - bf) * (1 - tf))
        res = bf * (1 - opacity) + ov * opacity
        out.append(max(0, min(255, int(round(res * 255)))))
    return (out[0], out[1], out[2])


def tone_light(h: str, amt: float = 0.34) -> tuple[int, int, int]:
    return overlay_blend(hex_rgb(h), (255, 255, 255), amt)


def tone_dark(h: str, amt: float = 0.38) -> tuple[int, int, int]:
    return overlay_blend(hex_rgb(h), (0, 0, 0), amt)


def reg_poly(cx: float, cy: float, r: float, sides: int, angle_deg: float = -90.0) -> list[tuple[float, float]]:
    pts = []
    for i in range(sides):
        a = math.radians(angle_deg + i * (360.0 / sides))
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def chamfer_rect(x0: float, y0: float, x1: float, y1: float, c: float) -> list[tuple[float, float]]:
    return [
        (x0 + c, y0), (x1 - c, y0),
        (x1, y0 + c), (x1, y1 - c),
        (x1 - c, y1), (x0 + c, y1),
        (x0, y1 - c), (x0, y0 + c),
    ]


def save_clean_png(im: Image.Image, path: Path, png8: bool = False) -> None:
    """Save non-interlaced PNG with zero ICC profile; optional crisp PNG-8."""
    im = im.convert("RGBA")
    if png8:
        # Enforce strict binary alpha and quantize RGB to <=255 colors + 1 transparent index
        px = im.load()
        w, h = im.size
        alpha_mask = Image.new("L", (w, h), 0)
        am = alpha_mask.load()
        rgb_im = Image.new("RGB", (w, h), (0, 0, 0))
        rp = rgb_im.load()
        for y in range(h):
            for x in range(w):
                r, g, b, a = px[x, y]
                if a >= 128:
                    am[x, y] = 255
                    rp[x, y] = (r, g, b)
                else:
                    am[x, y] = 0
                    rp[x, y] = (0, 0, 0)
        q = rgb_im.quantize(colors=254, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
        pal = q.getpalette()[: 254 * 3]
        # Pad palette to 256 entries; index 255 = transparent
        while len(pal) < 255 * 3:
            pal.extend([0, 0, 0])
        pal.extend([0, 0, 0])
        out = Image.new("P", (w, h), 255)
        out.putpalette(pal)
        qp = q.load()
        op = out.load()
        for y in range(h):
            for x in range(w):
                op[x, y] = qp[x, y] if am[x, y] == 255 else 255
        out.save(path, format="PNG", optimize=True, transparency=255)
    else:
        im.save(path, format="PNG", optimize=True)


# ---------------------------------------------------------------------------
# 1. Flood-Fill Cutouts (Emblem from white, Wordmark from black)
# ---------------------------------------------------------------------------

def cutout_emblem(raw_path: Path) -> Image.Image:
    """Cut out the emblem cleanly from its pure white background via edge flood-fill."""
    im = Image.open(raw_path).convert("RGBA")
    w, h = im.size
    px = im.load()

    visited = [[False] * w for _ in range(h)]
    bg = [[False] * w for _ in range(h)]
    q: deque[tuple[int, int]] = deque()

    def is_white(r: int, g: int, b: int) -> bool:
        return r > 232 and g > 232 and b > 232 and (max(r, g, b) - min(r, g, b)) < 22

    for x in range(w):
        for y in (0, h - 1):
            r, g, b, _ = px[x, y]
            if is_white(r, g, b):
                visited[y][x] = True
                bg[y][x] = True
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if not visited[y][x]:
                r, g, b, _ = px[x, y]
                if is_white(r, g, b):
                    visited[y][x] = True
                    bg[y][x] = True
                    q.append((x, y))

    while q:
        x, y = q.popleft()
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h and not visited[ny][nx]:
                r, g, b, _ = px[nx, ny]
                if is_white(r, g, b):
                    visited[ny][nx] = True
                    bg[ny][nx] = True
                    q.append((nx, ny))

    # Strip 2px white/light-gray JPEG fringe right next to background
    for _ in range(2):
        to_mark = []
        for y in range(h):
            for x in range(w):
                if not bg[y][x]:
                    r, g, b, _ = px[x, y]
                    lum = (r + g + b) / 3.0
                    if lum > 155:
                        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                            if 0 <= nx < w and 0 <= ny < h and bg[ny][nx]:
                                to_mark.append((x, y))
                                break
        for x, y in to_mark:
            bg[y][x] = True

    # Build smooth anti-aliased edge for large emblem (and darken any remaining pale fringe)
    for y in range(h):
        for x in range(w):
            if bg[y][x]:
                px[x, y] = (0, 0, 0, 0)
            else:
                # If touching bg and light-colored, push toward dark outline color
                touches_bg = False
                for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                    if 0 <= nx < w and 0 <= ny < h and bg[ny][nx]:
                        touches_bg = True
                        break
                if touches_bg:
                    r, g, b, _ = px[x, y]
                    lum = (r + g + b) / 3.0
                    if lum > 95:
                        px[x, y] = (46, 33, 14, 255)

    # Tight square crop with ~4% breathing margin
    bbox = im.getbbox()
    cropped = im.crop(bbox)
    side = int(max(cropped.size) * 1.06)
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    canvas.paste(cropped, ((side - cropped.width) // 2, (side - cropped.height) // 2), cropped)
    return canvas


def cutout_wordmark(raw_path: Path) -> Image.Image:
    """Cut out the PROGTECH comic wordmark cleanly from its uniform pitch-black background."""
    im = Image.open(raw_path).convert("RGBA")
    w, h = im.size
    px = im.load()

    # Exterior + enclosed pure-black background detection:
    # The raw image has pure black (#000000..#141414) background and interior letter holes (P, R, O, G).
    # Letter comic outlines are dark brown/slate (~lum 18-55) or bounded cleanly against pitch black (<14).
    # Step 1: mark every near-black pixel (r,g,b all <= 14) as candidate bg, then keep connected components
    # of size >= 40 pixels (eliminates exterior + big holes inside P/R/O without touching thin dark seams).
    visited = [[False] * w for _ in range(h)]
    bg = [[False] * w for _ in range(h)]

    def is_pitch_black(r: int, g: int, b: int) -> bool:
        return r <= 14 and g <= 14 and b <= 14

    for y in range(h):
        for x in range(w):
            if not visited[y][x]:
                r, g, b, _ = px[x, y]
                if is_pitch_black(r, g, b):
                    comp = []
                    q: deque[tuple[int, int]] = deque([(x, y)])
                    visited[y][x] = True
                    touches_border = False
                    while q:
                        cx, cy = q.popleft()
                        comp.append((cx, cy))
                        if cx == 0 or cy == 0 or cx == w - 1 or cy == h - 1:
                            touches_border = True
                        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                            if 0 <= nx < w and 0 <= ny < h and not visited[ny][nx]:
                                nr, ng, nb, _ = px[nx, ny]
                                if is_pitch_black(nr, ng, nb):
                                    visited[ny][nx] = True
                                    q.append((nx, ny))
                    # Exterior or genuine letter counter-holes (P/R/O inner holes are >250px)
                    if touches_border or len(comp) >= 220:
                        for cx, cy in comp:
                            bg[cy][cx] = True

    # Softly remove 1px near-black JPEG dust adjacent to bg
    to_clear = []
    for y in range(h):
        for x in range(w):
            if not bg[y][x]:
                r, g, b, _ = px[x, y]
                if r <= 20 and g <= 20 and b <= 20:
                    for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                        if 0 <= nx < w and 0 <= ny < h and bg[ny][nx]:
                            to_clear.append((x, y))
                            break
    for x, y in to_clear:
        bg[y][x] = True

    for y in range(h):
        for x in range(w):
            if bg[y][x]:
                px[x, y] = (0, 0, 0, 0)

    # Add a crisp dark comic outer drop-border (4px solid dark obsidian outline + subtle drop shadow)
    # so the wordmark pops cleanly over BOTH bright skies (hero backdrop) and dark slate (loading screen)!
    bbox = im.getbbox()
    pad = 24
    cropped = im.crop((max(0, bbox[0] - pad), max(0, bbox[1] - pad),
                       min(w, bbox[2] + pad), min(h, bbox[3] + pad)))
    alpha = cropped.getchannel("A")
    # Crisp 4px dark ink outline around the wordmark
    outline_mask = alpha.filter(ImageFilter.MaxFilter(9))
    outline_layer = Image.new("RGBA", cropped.size, (18, 20, 28, 255))
    outline_layer.putalpha(outline_mask)

    # Hard comic offset drop shadow (bottom-right, 135 deg light!)
    shadow_mask = alpha.filter(ImageFilter.MaxFilter(7))
    shadow_layer = Image.new("RGBA", cropped.size, (10, 12, 18, 165))
    shadow_layer.putalpha(shadow_mask)

    out = Image.new("RGBA", (cropped.width + 12, cropped.height + 12), (0, 0, 0, 0))
    out.alpha_composite(shadow_layer, (8, 9))
    out.alpha_composite(outline_layer, (0, 0))
    out.alpha_composite(cropped, (0, 0))
    return out


# ---------------------------------------------------------------------------
# 2. README Banner Composition
# ---------------------------------------------------------------------------

def build_readme_banner(hero_path: Path, wordmark: Image.Image, emblem: Image.Image) -> Image.Image:
    """Compose the flagship README hero banner with wordmark + PureBDcraft tagline pill."""
    hero = Image.open(hero_path).convert("RGBA")
    # Keep full upper sky (so the floating Singularity orb has clean breathing room at top)
    W, H = 1600, 820
    scale = max(W / hero.width, H / hero.height)
    nh = int(round(hero.height * scale))
    nw = int(round(hero.width * scale))
    hero_r = hero.resize((nw, nh), Image.Resampling.LANCZOS)
    x0 = (nw - W) // 2
    y0 = 0
    banner = hero_r.crop((x0, y0, x0 + W, y0 + H))

    # Subtle top-center atmospheric darkening ONLY behind logo area for razor-sharp contrast
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    for r in range(260, 0, -4):
        a = int(68 * (1 - r / 260.0) ** 1.6)
        od.ellipse((W // 2 - r * 2.1, 180 - r * 0.65, W // 2 + r * 2.1, 180 + r * 0.65), fill=(12, 16, 26, a))
    banner.alpha_composite(overlay)

    # Place wordmark neatly in the upper-center open sky (below the floating Singularity!)
    wm_w = 690
    wm_h = int(round(wordmark.height * (wm_w / wordmark.width)))
    wm_r = wordmark.resize((wm_w, wm_h), Image.Resampling.LANCZOS)
    wm_y = 172
    banner.alpha_composite(wm_r, ((W - wm_w) // 2, wm_y))

    # Draw a crisp PureBDcraft chamfered subtitle bar dynamically sized to fit text + studs cleanly
    font_paths = [
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
        r"C:\Windows\Fonts\calibrib.ttf",
    ]
    font = None
    for fp in font_paths:
        if os.path.exists(fp):
            font = ImageFont.truetype(fp, 17)
            break
    if font is None:
        font = ImageFont.load_default()
    tagline = "1.21.1 NEOFORGE   •   VISIBLE LOGISTICS   •   TECH & MAGITECH   •   CO-OP RAIDS"
    dummy_d = ImageDraw.Draw(Image.new("RGBA", (10, 10)))
    tb = dummy_d.textbbox((0, 0), tagline, font=font)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]

    pill_w = tw + 88
    pill_h = 42
    pill_x = (W - pill_w) // 2
    pill_y = wm_y + wm_h + 12
    pill = Image.new("RGBA", (pill_w, pill_h), (0, 0, 0, 0))
    pd = ImageDraw.Draw(pill)
    outer = chamfer_rect(2, 2, pill_w - 3, pill_h - 3, 10)
    inner = chamfer_rect(5, 5, pill_w - 6, pill_h - 6, 8)
    pd.polygon(outer, fill=(24, 30, 42, 228), outline=(99, 72, 24, 255))
    pd.line(outer + [outer[0]], fill=(201, 157, 68, 255), width=2)
    pd.polygon(inner, fill=(20, 26, 38, 215))
    # Corner brass pentagon studs
    for sx in (22, pill_w - 23):
        pd.polygon(reg_poly(sx, pill_h // 2, 6, 5, -90), fill=hex_rgb("#C99D44"), outline=hex_rgb("#4A3410"))
    tx = (pill_w - tw) // 2 - tb[0]
    ty = (pill_h - th) // 2 - tb[1]
    pd.text((tx + 1, ty + 2), tagline, font=font, fill=(8, 10, 16, 230))
    pd.text((tx, ty), tagline, font=font, fill=(235, 224, 198, 255))
    banner.alpha_composite(pill, (pill_x, pill_y))

    # Crisp PureBDcraft 4px dark steel outer border around banner
    bd = ImageDraw.Draw(banner)
    bd.rectangle((0, 0, W - 1, H - 1), outline=(36, 42, 54, 255), width=4)
    bd.rectangle((4, 4, W - 5, H - 5), outline=(201, 157, 68, 180), width=2)
    return banner


# ---------------------------------------------------------------------------
# 3. PureBDcraft Comic UI Sprites (Buttons, Loading Bar, Version Pill)
# ---------------------------------------------------------------------------

def draw_pbdc_button(
    w: int,
    h: int,
    frame_hex: str,
    inner_hex: str,
    outline_hex: str,
    rivet_hex: str,
    sheen: bool = True,
    glow_edge: str | None = None,
) -> Image.Image:
    """Draw a 4x supersampled PureBDcraft comic chamfered button with 45-deg miter bevels."""
    S = 2
    W, H = w * S, h * S
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)

    c = int(H * 0.22)
    b = int(H * 0.14)
    ow = 3 * S

    # Outer polygon silhouette
    outer = chamfer_rect(ow // 2, ow // 2, W - 1 - ow // 2, H - 1 - ow // 2, c)
    # 4-piece mitered bevel frame
    f_base = hex_rgb(frame_hex)
    f_lit = tone_light(frame_hex, 0.36)
    f_dark = tone_dark(frame_hex, 0.38)
    ol = hex_rgb(outline_hex)

    # Fill frame base
    d.polygon(outer, fill=rgb_rgba(f_base))
    # Top lit bevel strip
    d.polygon([
        (ow // 2 + c, ow // 2), (W - 1 - ow // 2 - c, ow // 2),
        (W - 1 - ow // 2 - c, ow // 2 + b), (ow // 2 + c, ow // 2 + b),
    ], fill=rgb_rgba(f_lit))
    # Left lit bevel strip
    d.polygon([
        (ow // 2, ow // 2 + c), (ow // 2 + c, ow // 2),
        (ow // 2 + c, H - 1 - ow // 2), (ow // 2, H - 1 - ow // 2 - c),
    ], fill=rgb_rgba(f_lit))
    # Bottom dark bevel strip
    d.polygon([
        (ow // 2 + c, H - 1 - ow // 2 - b), (W - 1 - ow // 2 - c, H - 1 - ow // 2 - b),
        (W - 1 - ow // 2 - c, H - 1 - ow // 2), (ow // 2 + c, H - 1 - ow // 2),
    ], fill=rgb_rgba(f_dark))
    # Right dark bevel strip
    d.polygon([
        (W - 1 - ow // 2 - c, ow // 2 + b), (W - 1 - ow // 2, ow // 2 + c),
        (W - 1 - ow // 2, H - 1 - ow // 2 - c), (W - 1 - ow // 2 - c, H - 1 - ow // 2),
    ], fill=rgb_rgba(f_dark))

    # Recessed center panel
    ix0, iy0 = ow // 2 + b + 2, ow // 2 + b + 2
    ix1, iy1 = W - 1 - ow // 2 - b - 2, H - 1 - ow // 2 - b - 2
    ic = max(4, c - b // 2)
    inner = chamfer_rect(ix0, iy0, ix1, iy1, ic)
    i_base = hex_rgb(inner_hex)
    i_lit = tone_light(inner_hex, 0.24)
    i_dark = tone_dark(inner_hex, 0.26)
    d.polygon(inner, fill=rgb_rgba(i_base))

    # Crisp diagonal brushed-steel sheen bands (clipped to inner polygon)
    if sheen:
        sheen_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        sd = ImageDraw.Draw(sheen_layer)
        # Hard 135-deg top-left highlight stripe & lower-right shadow stripe
        sd.polygon([(ix0, iy0), (ix1, iy0), (ix1, iy0 + (iy1 - iy0) * 0.42), (ix0, iy0 + (iy1 - iy0) * 0.42)],
                   fill=rgb_rgba(i_lit, 110))
        sd.polygon([(ix0, iy1 - (iy1 - iy0) * 0.28), (ix1, iy1 - (iy1 - iy0) * 0.28), (ix1, iy1), (ix0, iy1)],
                   fill=rgb_rgba(i_dark, 115))
        # Diagonal brushed bands
        for sx in range(int(W * 0.14), int(W * 0.88), int(H * 1.4)):
            bw = int(H * 0.34)
            sd.polygon([(sx, iy0), (sx + bw, iy0), (sx + bw - H, iy1), (sx - H, iy1)],
                       fill=rgb_rgba(i_lit, 55))
        mask = Image.new("L", (W, H), 0)
        ImageDraw.Draw(mask).polygon(inner, fill=255)
        sheen_layer.putalpha(ImageChops.multiply(sheen_layer.getchannel("A"), mask))
        im.alpha_composite(sheen_layer)
        d = ImageDraw.Draw(im)

    # Inner seam outline
    d.line(inner + [inner[0]], fill=rgb_rgba(ol), width=max(2, S))
    if glow_edge:
        d.line(inner + [inner[0]], fill=rgb_rgba(hex_rgb(glow_edge), 200), width=S)

    # Corner pentagonal rivets (only on wide buttons so square icons stay uncluttered)
    if w >= 140:
        rv = hex_rgb(rivet_hex)
        rv_ol = tone_dark(rivet_hex, 0.55)
        r_rad = max(5, int(H * 0.12))
        for rx in (ix0 + r_rad + 10, ix1 - r_rad - 10):
            poly = reg_poly(rx, H // 2, r_rad, 5, -90)
            d.polygon(poly, fill=rgb_rgba(rv), outline=rgb_rgba(rv_ol))

    # Crisp outer comic outline
    d.line(outer + [outer[0]], fill=rgb_rgba(ol), width=ow)

    return im.resize((w, h), Image.Resampling.LANCZOS)


def build_loading_bar_assets() -> tuple[Image.Image, Image.Image]:
    """Build PureBDcraft chamfered steel progress bar frame + cyan-to-violet energy fill."""
    w, h = 640, 28
    S = 2
    W, H = w * S, h * S

    # Background track
    bg = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(bg)
    c = 12
    outer = chamfer_rect(3, 3, W - 4, H - 4, c)
    inner = chamfer_rect(10, 10, W - 11, H - 11, 6)
    d.polygon(outer, fill=rgb_rgba(hex_rgb("#5A6068")))
    d.polygon([(12, 3), (W - 13, 3), (W - 13, 12), (12, 12)], fill=rgb_rgba(tone_light("#5A6068", 0.35)))
    d.polygon([(12, H - 13), (W - 13, H - 13), (W - 13, H - 4), (12, H - 4)], fill=rgb_rgba(tone_dark("#5A6068", 0.42)))
    # Brass endcaps
    d.polygon(chamfer_rect(3, 3, 28, H - 4, c), fill=rgb_rgba(hex_rgb("#C99D44")), outline=rgb_rgba(hex_rgb("#4A3410")))
    d.polygon(chamfer_rect(W - 29, 3, W - 4, H - 4, c), fill=rgb_rgba(hex_rgb("#C99D44")), outline=rgb_rgba(hex_rgb("#4A3410")))
    d.polygon(inner, fill=rgb_rgba(hex_rgb("#161B24")), outline=rgb_rgba(hex_rgb("#24282E")))
    d.line(outer + [outer[0]], fill=rgb_rgba(hex_rgb("#1E222A")), width=5)

    # Progress fill (segmented cyan -> osmium -> violet comic energy bar)
    fill = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    fd = ImageDraw.Draw(fill)
    ix0, iy0, ix1, iy1 = 12, 12, W - 13, H - 13
    segs = 24
    seg_w = (ix1 - ix0) / segs
    c1 = hex_rgb("#57C5C2")  # sea-glass cyan
    c2 = hex_rgb("#72A6C7")  # osmium blue
    c3 = hex_rgb("#8D54B5")  # antimatter violet
    for i in range(segs):
        t = i / max(1, segs - 1)
        if t < 0.55:
            u = t / 0.55
            col = tuple(int(c1[k] * (1 - u) + c2[k] * u) for k in range(3))
        else:
            u = (t - 0.55) / 0.45
            col = tuple(int(c2[k] * (1 - u) + c3[k] * u) for k in range(3))
        lit = overlay_blend(col, (255, 255, 255), 0.38)
        dark = overlay_blend(col, (0, 0, 0), 0.34)
        sx0 = int(ix0 + i * seg_w) + 2
        sx1 = int(ix0 + (i + 1) * seg_w) - 2
        fd.rectangle((sx0, iy0, sx1, iy1), fill=rgb_rgba(col))
        fd.rectangle((sx0, iy0, sx1, iy0 + (iy1 - iy0) // 3), fill=rgb_rgba(lit))
        fd.rectangle((sx0, iy1 - (iy1 - iy0) // 4, sx1, iy1), fill=rgb_rgba(dark))

    # Clip fill to inner track chamfer
    mask = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mask).polygon(chamfer_rect(ix0, iy0, ix1, iy1, 5), fill=255)
    fill.putalpha(ImageChops.multiply(fill.getchannel("A"), mask))

    return bg.resize((w, h), Image.Resampling.LANCZOS), fill.resize((w, h), Image.Resampling.LANCZOS)


def build_version_pill() -> Image.Image:
    """PureBDcraft dark-slate + brass chamfered pill backdrop for version/status badges."""
    w, h = 440, 40
    S = 2
    W, H = w * S, h * S
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    outer = chamfer_rect(3, 3, W - 4, H - 4, 14)
    inner = chamfer_rect(8, 8, W - 9, H - 9, 10)
    d.polygon(outer, fill=(28, 34, 46, 224))
    d.polygon(inner, fill=(18, 22, 32, 220))
    d.line(outer + [outer[0]], fill=(201, 157, 68, 235), width=4)
    d.line(inner + [inner[0]], fill=(64, 76, 94, 200), width=2)
    return im.resize((w, h), Image.Resampling.LANCZOS)


# ---------------------------------------------------------------------------
# 4. Authentic PureBDcraft 128x Custom KubeJS Items (8 items, PNG-8, 0 AA!)
# ---------------------------------------------------------------------------

def pbdc_poly(
    im: Image.Image,
    pts: list[tuple[float, float]],
    fill_hex: str,
    outline_hex: str,
    stroke: int = 4,
    lit_frac: float = 0.34,
    dark_frac: float = 0.36,
    highlight_dir: str = "tl",
) -> None:
    """
    Draw a PureBDcraft 512x component polygon with:
      - 3-tone hard flat Overlay shading (135 deg top-left light)
      - Darker-than-primary crisp centered comic outline (4px @ 512x -> 1px @ 128x)
      - Hard inner shadow / inner glow feel without gradients
    """
    W, H = im.size
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    base = hex_rgb(fill_hex)
    lit = tone_light(fill_hex, lit_frac)
    dark = tone_dark(fill_hex, dark_frac)
    ol = hex_rgb(outline_hex)

    # Mask of the polygon
    mask = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mask).polygon(pts, fill=255)

    xs = [p[0] for p in pts]
    ys = [p[1] for p in pts]
    x0, x1 = min(xs), max(xs)
    y0, y1 = min(ys), max(ys)
    cx, cy = (x0 + x1) / 2.0, (y0 + y1) / 2.0
    bw, bh = max(1.0, x1 - x0), max(1.0, y1 - y0)

    # Base fill
    ld.polygon(pts, fill=rgb_rgba(base))

    # Hard 135-deg top-left lit plane + bottom-right shadow plane
    if highlight_dir == "tl":
        # Top-left diagonal highlight slice
        lit_poly = [(x0 - 20, y0 - 20), (x0 + bw * 0.72, y0 - 20), (x0 - 20, y0 + bh * 0.72)]
        dark_poly = [(x1 + 20, y1 + 20), (x1 - bw * 0.62, y1 + 20), (x1 + 20, y1 - bh * 0.62)]
        ld.polygon(lit_poly, fill=rgb_rgba(lit))
        ld.polygon(dark_poly, fill=rgb_rgba(dark))
    elif highlight_dir == "top":
        ld.rectangle((x0 - 10, y0 - 10, x1 + 10, y0 + bh * 0.34), fill=rgb_rgba(lit))
        ld.rectangle((x0 - 10, y1 - bh * 0.30, x1 + 10, y1 + 10), fill=rgb_rgba(dark))

    # Inner shadow edge (subtle dark rim along bottom-right inside polygon)
    layer.putalpha(mask)
    im.alpha_composite(layer)

    # Crisp darker-than-primary outline
    d = ImageDraw.Draw(im)
    closed = pts + [pts[0]]
    d.line(closed, fill=rgb_rgba(ol), width=stroke, joint="curve")
    # Reinforce vertices cleanly
    r = max(1, stroke // 2)
    for vx, vy in pts:
        d.rectangle((vx - r, vy - r, vx + r, vy + r), fill=rgb_rgba(ol))


def finalize_128_item(im512: Image.Image) -> Image.Image:
    """Downsample 512x vector item cleanly to 128x with ZERO outer anti-aliasing fringe."""
    # Downsample RGB and alpha separately, threshold alpha cleanly so outer edge is 100% binary!
    im128 = im512.resize((128, 128), Image.Resampling.NEAREST)
    # Use LANCZOS for crisp interior colors while keeping binary silhouette from thresholded alpha
    smooth = im512.resize((128, 128), Image.Resampling.LANCZOS)
    px_s = smooth.load()
    px_n = im128.load()
    out = Image.new("RGBA", (128, 128), (0, 0, 0, 0))
    op = out.load()
    for y in range(128):
        for x in range(128):
            r, g, b, a = px_s[x, y]
            if a >= 145:
                # If near edge (a < 250), use un-premultiplied/nearest color so no pale fringe bleeds in
                if a < 245:
                    nr, ng, nb, na = px_n[x, y]
                    if na >= 128:
                        op[x, y] = (nr, ng, nb, 255)
                    else:
                        op[x, y] = (r, g, b, 255)
                else:
                    op[x, y] = (r, g, b, 255)
            else:
                op[x, y] = (0, 0, 0, 0)
    return out


def make_blueprint_item(
    plate_hex: str,
    plate_ol: str,
    trim_hex: str,
    trim_ol: str,
    emblem_kind: str,
) -> Image.Image:
    """512x PureBDcraft Reusable Blueprint Seed tablet."""
    im = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    # 3D extruded dark underside slab
    extrude = chamfer_rect(54, 72, 458, 466, 36)
    pbdc_poly(im, extrude, trim_ol, "#141820", stroke=6, lit_frac=0.1, dark_frac=0.3)

    # Outer metal frame (chamfered octagon tablet)
    frame = chamfer_rect(54, 48, 458, 442, 36)
    pbdc_poly(im, frame, trim_hex, trim_ol, stroke=6, lit_frac=0.35, dark_frac=0.38)

    # Inner blueprint slate plate
    plate = chamfer_rect(90, 84, 422, 406, 22)
    pbdc_poly(im, plate, plate_hex, plate_ol, stroke=5, lit_frac=0.25, dark_frac=0.28)

    # Blueprint grid lines inside plate (crisp comic schematic ticks)
    d = ImageDraw.Draw(im)
    grid_col = rgb_rgba(tone_light(plate_hex, 0.25), 255)
    for gx in range(136, 400, 56):
        d.line([(gx, 96), (gx, 394)], fill=grid_col, width=4)
    for gy in range(130, 390, 56):
        d.line([(102, gy), (410, gy)], fill=grid_col, width=4)

    # Corner pentagonal rivets
    for rx, ry in ((92, 86), (420, 86), (92, 404), (420, 404)):
        pbdc_poly(im, reg_poly(rx, ry, 18, 5, -90), "#D4A53B", "#5E4110", stroke=4)

    # Center reusable-catalyst emblem
    cx, cy = 256, 246
    if emblem_kind == "nether":
        # Authentic Nether curve exception! Molten flame crest inside a crimson ring
        # Outer jagged flame silhouette using smooth cubic-like curved flame polygon
        flame_outer = []
        for i in range(28):
            t = i / 28.0 * 2 * math.pi
            # Teardrop curling flame
            rx = 74 * math.sin(t)
            ry = 86 * math.cos(t)
            if math.cos(t) < 0:
                rx *= (1.0 + 0.35 * math.cos(t))
                rx += 16 * math.sin(t * 2)
            flame_outer.append((cx + rx, cy + ry))
        pbdc_poly(im, flame_outer, "#C86D44", "#541A0E", stroke=6, lit_frac=0.36, dark_frac=0.36)
        flame_inner = []
        for i in range(24):
            t = i / 24.0 * 2 * math.pi
            rx = 38 * math.sin(t)
            ry = 48 * math.cos(t)
            if math.cos(t) < 0:
                rx *= (1.0 + 0.3 * math.cos(t))
            flame_inner.append((cx + rx, cy + 12 + ry))
        pbdc_poly(im, flame_inner, "#E0B434", "#694B12", stroke=5, lit_frac=0.38, dark_frac=0.25)
    elif emblem_kind == "raid1":
        # Sovereign Core Blueprint: Faceted crimson/gold crowned pentagon
        pbdc_poly(im, reg_poly(cx, cy + 12, 92, 5, -90), "#C93035", "#541015", stroke=6)
        pbdc_poly(im, reg_poly(cx, cy + 12, 50, 5, 90), "#D4A53B", "#634818", stroke=5)
        # Angular crown spikes on top
        crown = [(cx - 66, cy - 52), (cx - 50, cy - 102), (cx - 18, cy - 68),
                 (cx, cy - 114), (cx + 18, cy - 68), (cx + 50, cy - 102), (cx + 66, cy - 52)]
        pbdc_poly(im, crown, "#C99D44", "#5A3E12", stroke=5)
    elif emblem_kind == "raid2":
        # Harbinger Matrix Blueprint: Octagonal dark-steel tech eye with crimson/violet pentagon core
        pbdc_poly(im, reg_poly(cx, cy, 98, 8, 22.5), "#5A6068", "#20242A", stroke=6)
        pbdc_poly(im, reg_poly(cx, cy, 66, 6, 0), "#8D54B5", "#3B1B54", stroke=5)
        pbdc_poly(im, reg_poly(cx, cy, 36, 5, -90), "#C93035", "#541015", stroke=5)

    return finalize_128_item(im)


def make_catalyst_item(
    body_hex: str,
    body_ol: str,
    trim_hex: str,
    trim_ol: str,
    core_hex: str,
    core_ol: str,
    pin_hex: str,
    tier: int,
) -> Image.Image:
    """512x PureBDcraft 3/4 isometric chamfered tech-catalyst chip/core."""
    im = Image.new("RGBA", (512, 512), (0, 0, 0, 0))

    # Gold/brass contact pins protruding along bottom-left & bottom-right
    pin_ol = tone_dark(pin_hex, 0.55)
    pin_ol_hex = "#{:02X}{:02X}{:02X}".format(*pin_ol)
    for i in range(4):
        ox = 114 + i * 34
        oy = 354 + i * 20
        pin = [(ox - 12, oy - 12), (ox + 12, oy), (ox + 4, oy + 34), (ox - 20, oy + 22)]
        pbdc_poly(im, pin, pin_hex, pin_ol_hex, stroke=4)
        ox2 = 398 - i * 34
        oy2 = 354 + i * 20
        pin2 = [(ox2 - 12, oy2), (ox2 + 12, oy2 - 12), (ox2 + 20, oy2 + 22), (ox2 - 4, oy2 + 34)]
        pbdc_poly(im, pin2, pin_hex, pin_ol_hex, stroke=4)

    # Isometric octagonal slab (extruded 3D bottom wall)
    top_pts = [
        (256, 76), (382, 134), (446, 232), (382, 330),
        (256, 388), (130, 330), (66, 232), (130, 134),
    ]
    bot_pts = [(x, y + 52) for (x, y) in top_pts]
    # Extruded bottom wall polygon
    wall = [top_pts[6], top_pts[5], top_pts[4], top_pts[3], top_pts[2],
            bot_pts[2], bot_pts[3], bot_pts[4], bot_pts[5], bot_pts[6]]
    pbdc_poly(im, wall, body_ol, "#161A20", stroke=6, lit_frac=0.12, dark_frac=0.35)

    # Top main chassis plate
    pbdc_poly(im, top_pts, body_hex, body_ol, stroke=6, lit_frac=0.35, dark_frac=0.35)

    # Inner recessed octagonal trim ring
    inner_pts = [
        (256, 114), (350, 158), (398, 232), (350, 306),
        (256, 350), (162, 306), (114, 232), (162, 158),
    ]
    pbdc_poly(im, inner_pts, trim_hex, trim_ol, stroke=5, lit_frac=0.30, dark_frac=0.32)

    # Glowing centered pentagon core
    core = reg_poly(256, 232, 82, 5, -90)
    pbdc_poly(im, core, core_hex, core_ol, stroke=6, lit_frac=0.45, dark_frac=0.34)
    # Inner bright crystal facet
    core_in = reg_poly(250, 224, 38, 5, -90)
    pbdc_poly(im, core_in, "#{:02X}{:02X}{:02X}".format(*tone_light(core_hex, 0.55)), core_ol, stroke=4)

    # Tier-indicator corner studs (2 for Adv, 3 for Elite, 4 for Ultimate)
    stud_coords = [(164, 158), (348, 158), (164, 306), (348, 306)]
    for idx in range(min(4, tier)):
        sx, sy = stud_coords[idx]
        pbdc_poly(im, reg_poly(sx, sy, 20, 5, -90), "#C93035", "#541015", stroke=4)

    return finalize_128_item(im)


def make_singularity_chassis() -> Image.Image:
    """512x PureBDcraft octagonal brass-and-steel hollow containment chassis."""
    im = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    cx, cy = 256, 256

    # 8 gear teeth behind the octagonal ring
    for i in range(8):
        a = math.radians(i * 45)
        a1 = a - 0.17
        a2 = a + 0.17
        r_in, r_out = 166, 226
        tooth = [
            (cx + r_in * math.cos(a1), cy + r_in * math.sin(a1)),
            (cx + r_out * math.cos(a1 + 0.04), cy + r_out * math.sin(a1 + 0.04)),
            (cx + r_out * math.cos(a2 - 0.04), cy + r_out * math.sin(a2 - 0.04)),
            (cx + r_in * math.cos(a2), cy + r_in * math.sin(a2)),
        ]
        pbdc_poly(im, tooth, "#C99D44", "#5A3E12", stroke=5)

    # Outer brass octagon
    pbdc_poly(im, reg_poly(cx, cy, 188, 8, 22.5), "#C99D44", "#5A3E12", stroke=6)
    # Dark steel inner frame
    pbdc_poly(im, reg_poly(cx, cy, 146, 8, 22.5), "#5A6068", "#22262C", stroke=6)
    # Hollow empty core socket (dark recessed cavity waiting for the Singularity!)
    pbdc_poly(im, reg_poly(cx, cy, 86, 5, -90), "#242A34", "#12161C", stroke=6, lit_frac=0.1, dark_frac=0.4)

    # 4 cardinal crimson Neo Vitae ruby sockets
    for deg in (-90, 0, 90, 180):
        rad = math.radians(deg)
        pbdc_poly(im, reg_poly(cx + 118 * math.cos(rad), cy + 118 * math.sin(rad), 24, 5, -90),
                  "#C93035", "#541015", stroke=4)

    return finalize_128_item(im)


def make_progtech_singularity() -> Image.Image:
    """512x PureBDcraft Endgame Capstone: The ProgTech Singularity."""
    im = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    cx, cy = 256, 256

    # 8 brass gear teeth
    for i in range(8):
        a = math.radians(i * 45)
        a1, a2 = a - 0.17, a + 0.17
        r_in, r_out = 166, 228
        tooth = [
            (cx + r_in * math.cos(a1), cy + r_in * math.sin(a1)),
            (cx + r_out * math.cos(a1 + 0.04), cy + r_out * math.sin(a1 + 0.04)),
            (cx + r_out * math.cos(a2 - 0.04), cy + r_out * math.sin(a2 - 0.04)),
            (cx + r_in * math.cos(a2), cy + r_in * math.sin(a2)),
        ]
        pbdc_poly(im, tooth, "#D4A53B", "#5E4110", stroke=5)

    # Outer brass octagon + osmium steel inner collar
    pbdc_poly(im, reg_poly(cx, cy, 188, 8, 22.5), "#C99D44", "#5A3E12", stroke=6)
    pbdc_poly(im, reg_poly(cx, cy, 148, 8, 22.5), "#72A6C7", "#2B4A60", stroke=6)
    pbdc_poly(im, reg_poly(cx, cy, 122, 8, 22.5), "#4E525A", "#1E222A", stroke=5)

    # 4 cardinal crimson Neo Vitae ruby pentagons
    for deg in (-90, 0, 90, 180):
        rad = math.radians(deg)
        pbdc_poly(im, reg_poly(cx + 132 * math.cos(rad), cy + 132 * math.sin(rad), 24, 5, -90),
                  "#C93035", "#541015", stroke=4)

    # Faceted dual-tone Cyan + Violet Singularity Pentagon Core!
    outer_p = reg_poly(cx, cy, 94, 5, -90)
    pbdc_poly(im, outer_p, "#57C5C2", "#1A5256", stroke=6, lit_frac=0.45, dark_frac=0.28)
    # Split right/bottom facets in antimatter royal violet
    violet_tri1 = [(cx, cy), outer_p[1], outer_p[2]]
    violet_tri2 = [(cx, cy), outer_p[2], outer_p[3]]
    pbdc_poly(im, violet_tri1, "#8D54B5", "#3A1C54", stroke=4, lit_frac=0.32, dark_frac=0.35)
    pbdc_poly(im, violet_tri2, "#7A42A6", "#3A1C54", stroke=4, lit_frac=0.22, dark_frac=0.40)
    # Center bright star-pentagon heart
    pbdc_poly(im, reg_poly(cx - 6, cy - 6, 36, 5, -90), "#A8ECE9", "#1C595D", stroke=4, lit_frac=0.5, dark_frac=0.15)

    return finalize_128_item(im)


# ---------------------------------------------------------------------------
# Main Build Pipeline
# ---------------------------------------------------------------------------

def main() -> None:
    ensure_dirs()
    print("[1/5] Cutting out ProgTech emblem & icons...")
    emblem = cutout_emblem(RAW_DIR / "emblem_raw.jpg")
    save_clean_png(emblem.resize((512, 512), Image.Resampling.LANCZOS), DOCS_ASSETS / "icon.png")
    save_clean_png(emblem.resize((256, 256), Image.Resampling.LANCZOS), PROGTECH_CFG / "progtech-icon.png")
    save_clean_png(emblem.resize((128, 128), Image.Resampling.LANCZOS), FM_ASSETS / "emblem.png")
    save_clean_png(emblem.resize((32, 32), Image.Resampling.LANCZOS), FM_ASSETS / "icon_32.png")
    save_clean_png(emblem.resize((16, 16), Image.Resampling.LANCZOS), FM_ASSETS / "icon_16.png")

    print("[2/5] Cutting out PROGTECH comic wordmark...")
    wordmark = cutout_wordmark(RAW_DIR / "wordmark_raw.jpg")
    # Save crisp 1024px-wide transparent wordmark
    wm_w = 1024
    wm_h = int(round(wordmark.height * (wm_w / wordmark.width)))
    wm_final = wordmark.resize((wm_w, wm_h), Image.Resampling.LANCZOS)
    save_clean_png(wm_final, FM_ASSETS / "logo.png")
    save_clean_png(wm_final, DOCS_ASSETS / "logo.png")
    print(f"    Wordmark size: {wm_final.size}")

    print("[3/5] Exporting Hero backdrop, Loading backdrop, and README banner...")
    hero_im = Image.open(RAW_DIR / "hero_raw.jpg").convert("RGBA")
    loading_im = Image.open(RAW_DIR / "loading_raw.jpg").convert("RGBA")
    # Crisp 1376x768 -> 1920x1080 or keep native 1376x768 (16:9, lightweight ~1.1MB, sharp in MC!)
    # Let's keep crisp 1376x768 PNGs (quantized nicely? No, full RGB PNG for scenic art, crisp & reasonable size!)
    hero_im.convert("RGB").save(FM_ASSETS / "title_bg.png", format="PNG", optimize=True)
    loading_im.convert("RGB").save(FM_ASSETS / "loading_bg.png", format="PNG", optimize=True)
    # Also save hero clean copy in docs/assets for showcase
    banner = build_readme_banner(RAW_DIR / "hero_raw.jpg", wordmark, emblem)
    banner.convert("RGB").save(DOCS_ASSETS / "banner.png", format="PNG", optimize=True)
    # Also save a nice README loading-screen mockup preview? We'll generate a full preview sheet!

    print("[4/5] Generating PureBDcraft comic UI sprites...")
    btn_norm = draw_pbdc_button(400, 44, "#6D7682", "#3A414D", "#1B2028", "#C99D44", sheen=True)
    btn_hov = draw_pbdc_button(400, 44, "#C99D44", "#49689E", "#1B2840", "#57C5C2", sheen=True, glow_edge="#7AD9D6")
    btn_dis = draw_pbdc_button(400, 44, "#474C54", "#282C33", "#16191E", "#646970", sheen=False)
    btn_sq_n = draw_pbdc_button(64, 64, "#6D7682", "#3A414D", "#1B2028", "#C99D44", sheen=True)
    btn_sq_h = draw_pbdc_button(64, 64, "#C99D44", "#49689E", "#1B2840", "#57C5C2", sheen=True, glow_edge="#7AD9D6")
    bar_bg, bar_fill = build_loading_bar_assets()
    pill = build_version_pill()

    save_clean_png(btn_norm, FM_ASSETS / "btn_normal.png")
    save_clean_png(btn_hov, FM_ASSETS / "btn_hover.png")
    save_clean_png(btn_dis, FM_ASSETS / "btn_disabled.png")
    save_clean_png(btn_sq_n, FM_ASSETS / "btn_sq_normal.png")
    save_clean_png(btn_sq_h, FM_ASSETS / "btn_sq_hover.png")
    save_clean_png(bar_bg, FM_ASSETS / "loading_bar_bg.png")
    save_clean_png(bar_fill, FM_ASSETS / "loading_bar_fill.png")
    save_clean_png(pill, FM_ASSETS / "badge_bg.png")

    print("[5/5] Generating 8 PureBDcraft 128x KubeJS custom item textures (PNG-8)...")
    items = {
        "nether_structure_blueprint.png": make_blueprint_item("#1E7DA8", "#0E3D54", "#C99D44", "#5A3E12", "nether"),
        "raid_1_blueprint.png": make_blueprint_item("#27628C", "#12324A", "#C99D44", "#5A3E12", "raid1"),
        "raid_2_blueprint.png": make_blueprint_item("#353F75", "#191E3B", "#72A6C7", "#2B4A60", "raid2"),
        "stabilized_advanced_catalyst.png": make_catalyst_item("#6D747E", "#2A2F36", "#C99D44", "#5E4110", "#D9752B", "#692D0E", "#D4A53B", 2),
        "stabilized_elite_catalyst.png": make_catalyst_item("#5E6E7D", "#25303A", "#72A6C7", "#2B4A60", "#45B6CC", "#175260", "#C99D44", 3),
        "stabilized_ultimate_catalyst.png": make_catalyst_item("#4C4F59", "#1E2028", "#8D54B5", "#3A1C54", "#B845A8", "#54184E", "#E0B434", 4),
        "singularity_chassis.png": make_singularity_chassis(),
        "progtech_singularity.png": make_progtech_singularity(),
    }
    for fname, im128 in items.items():
        save_clean_png(im128, KUBEJS_ITEMS / fname, png8=True)

    # Build visual preview sheets for inspection
    # Sheet A: 8 custom items on checkerboard + UI sprites + emblem + wordmark
    sheet = Image.new("RGBA", (1200, 920), (26, 30, 38, 255))
    sd = ImageDraw.Draw(sheet)
    # Checkerboard tiles behind transparent previews
    def draw_checker(x0: int, y0: int, cw: int, ch: int, step: int = 16) -> None:
        for yy in range(y0, y0 + ch, step):
            for xx in range(x0, x0 + cw, step):
                c = (44, 50, 62, 255) if ((xx // step + yy // step) % 2 == 0) else (34, 39, 49, 255)
                sd.rectangle((xx, yy, min(x0 + cw, xx + step), min(y0 + ch, yy + step)), fill=c)

    # Top row: Emblem (200x200) + Wordmark (860x200)
    draw_checker(24, 24, 200, 200)
    sheet.alpha_composite(emblem.resize((184, 184), Image.Resampling.LANCZOS), (32, 32))
    draw_checker(244, 24, 932, 200)
    wm_p = wm_final.resize((880, int(wm_final.height * 880 / wm_final.width)), Image.Resampling.LANCZOS)
    sheet.alpha_composite(wm_p, (270, 24 + (200 - wm_p.height) // 2))

    # Mid row: UI buttons & loading bar
    draw_checker(24, 248, 1152, 160)
    sheet.alpha_composite(btn_norm, (44, 268))
    sheet.alpha_composite(btn_hov, (464, 268))
    sheet.alpha_composite(btn_dis, (884, 268))
    sheet.alpha_composite(bar_bg, (44, 344))
    sheet.alpha_composite(bar_fill.crop((0, 0, int(640 * 0.72), 28)), (44, 344))
    sheet.alpha_composite(pill, (714, 338))

    # Bottom 2x4 grid: All 8 KubeJS 128x items (shown at 1.5x = 192x192 nearest for pixel-crisp inspection)
    item_list = list(items.items())
    for idx, (fname, im128) in enumerate(item_list):
        col = idx % 4
        row = idx // 4
        bx = 24 + col * 292
        by = 432 + row * 234
        draw_checker(bx, by, 272, 214)
        big = im128.resize((192, 192), Image.Resampling.NEAREST)
        sheet.alpha_composite(big, (bx + 40, by + 4))
        sd.text((bx + 8, by + 198), fname.replace(".png", ""), fill=(220, 224, 232, 255))

    sheet.convert("RGB").save(PREVIEW_DIR / "art_pack_sheet.png", format="PNG")
    print("Done! Preview sheet written to:", PREVIEW_DIR / "art_pack_sheet.png")


if __name__ == "__main__":
    main()
