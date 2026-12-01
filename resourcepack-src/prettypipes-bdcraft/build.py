#!/usr/bin/env python3
"""Build the PureBDCraft-style Pretty Pipes patch.

Usage: python build.py <PrettyPipes.jar> <out_pack_dir> [--size 32]

Items/blocks are original vector specs (512 master, 16 units = 1px at 32x) rendered
through the purebdcraft-generator skill renderer. GUIs keep the mod's exact UV layout:
the mod's own 256px sheets are palette-remapped to the PureBDCraft tan/brown inventory
theme, scaled by size/16, and every 16x16 slot gets a subtle pentagon mark.
"""
from __future__ import annotations

import io
import json
import math
import sys
import zipfile
from collections import deque
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / ".claude/skills/purebdcraft-generator/scripts"))
from pbdc_render import render_spec, save_pbdc_png  # noqa: E402

NS = "assets/prettypipes/textures"

# --- palette (skill material defaults) -------------------------------------
STEEL, STEEL_D = "#A8B0B8", "#404750"
DSTEEL, DSTEEL_D = "#5A6068", "#24282E"
SCREEN, SCREEN_D = "#4E555E", "#1F2126"
OAK, OAK_D, OAK_L = "#9B6A41", "#462C17", "#B8865A"
DWOOD, DWOOD_D = "#6B452A", "#2E1B0E"
COPPER, COPPER_D = "#C86D44", "#5E2C18"
GOLD, GOLD_D = "#D4A53B", "#694B12"
DIAMOND, DIAMOND_D = "#57C5C2", "#1C595D"
RED, RED_D = "#C93035", "#591015"
GREEN, GREEN_D = "#3DA35D", "#164A28"
BLUE, BLUE_D = "#4F7FD0", "#182F5E"
ORANGE, ORANGE_D = "#D97A35", "#5E2C18"
PAPER, PAPER_D = "#D8CCAA", "#6E6150"
TIERS = {"low": (COPPER, COPPER_D), "medium": (GOLD, GOLD_D), "high": (DIAMOND, DIAMOND_D)}
COUNT = {"low": 1, "medium": 2, "high": 3}


# --- part helpers ----------------------------------------------------------
def part(shape: dict, fill: str, stroke: str = "auto", shadow: float | None = None,
         glow: float | None = None, facets: list | None = None, **extra) -> dict:
    p = {**shape, "fill": fill, "stroke": stroke, **extra}
    if shadow:
        p["inner_shadow"] = {"opacity": 0.8, "angle": 135, "distance": shadow, "color": "#FFFFFF"}
    if glow:
        p["inner_glow"] = {"opacity": 0.8, "size": glow, "color": "#000000"}
    if facets:
        p["facets"] = facets
    return p


def poly(pts):
    return {"shape": "polygon", "points": [list(p) for p in pts]}


def rect(x, y, w, h):
    return {"shape": "rect", "x": x, "y": y, "w": w, "h": h}


def crect(x, y, w, h, c):
    return {"shape": "chamfer_rect", "x": x, "y": y, "w": w, "h": h, "chamfer": c}


def ngon(cx, cy, r, sides=5, rot=-90):
    return {"shape": "regular_polygon", "cx": cx, "cy": cy, "radius": r, "sides": sides, "rotation": rot}


def arrow(cx, cy, length, half, direction, fill, stroke):
    """Solid arrowhead triangle; `length` along the pointing axis, `half` across it."""
    pts = [(-length / 2, -half), (length / 2, 0), (-length / 2, half)]
    rot = {"right": lambda x, y: (x, y), "down": lambda x, y: (y, x), "up": lambda x, y: (y, -x)}[direction]
    return part(poly([(cx + rot(x, y)[0], cy + rot(x, y)[1]) for x, y in pts]), fill, stroke, shadow=28)


def plus(cx, cy, arm, t, fill, stroke):
    a, h = arm, t / 2
    pts = [(-h, -a), (h, -a), (h, -h), (a, -h), (a, h), (h, h), (h, a), (-h, a), (-h, h), (-a, h), (-a, -h), (-h, -h)]
    # straight-edged cross: 12 vertices but no curves, so the 8-angle cap does not apply
    return part(poly([(cx + x, cy + y) for x, y in pts]), fill, stroke, shadow=24, allow_complex_polygon=True)


def crate(cx, cy, w=128, h=112):
    x, y = cx - w / 2, cy - h / 2
    return [
        part(crect(x, y, w, h, 16), OAK, OAK_D, shadow=32),
        part(rect(x + 16, y + h * 0.36, w - 32, 16), OAK_D, "none"),
        part(rect(cx - 16, y + h * 0.36 - 8, 32, 32), GOLD, "none"),
    ]


# --- module card -------------------------------------------------------------
def card(icon: list, gem: tuple | None = None, badge: bool = False) -> list:
    parts = [
        part(crect(16, 16, 480, 480, 80), STEEL, STEEL_D, shadow=64, glow=16),
        part(crect(80, 80, 352, 352, 48), SCREEN, SCREEN_D),
        *icon,
    ]
    if gem:
        parts.append(part(ngon(424, 424, 76), gem[0], gem[1], shadow=40))
    if badge:
        parts.append(plus(424, 88, 72, 48, ORANGE, ORANGE_D))
    return parts


def speed(n):
    xs = [256 + (i - (n - 1) / 2) * 88 for i in range(n)]
    return [arrow(x, 240, 128, 120, "right", BLUE, BLUE_D) for x in xs]


def extraction(n):
    return crate(256, 160) + [arrow(256, 260 + i * 60, 80, 96, "down", ORANGE, ORANGE_D) for i in range(n)]


def retrieval(n):
    return crate(256, 352) + [arrow(256, 252 - i * 60, 80, 96, "up", GREEN, GREEN_D) for i in range(n)]


def priority(n, high: bool):
    xs = {1: [256], 2: [196, 316], 3: [152, 256, 360]}[n]
    if high:
        marks = [plus(x, 176, 48, 48, GREEN, GREEN_D) for x in xs]
    else:
        marks = [part(rect(x - 48, 144, 96, 64), RED, RED_D, shadow=24) for x in xs]
    return marks + crate(256, 336)


def filter_icon():
    funnel = [(112, 112), (400, 112), (296, 224), (296, 288), (216, 288), (216, 224)]
    return [part(poly(funnel), GREEN, GREEN_D, shadow=40)] + crate(256, 352, 128, 96)


def crafting_icon():
    parts = [part(crect(128, 120, 256, 208, 24), OAK_L, OAK_D, shadow=48),
             part(rect(144, 296, 224, 96), DWOOD, DWOOD_D, shadow=24)]
    for x in (205, 291):
        parts.append(part(rect(x, 136, 16, 176), DWOOD, "none"))
    for y in (180, 248):
        parts.append(part(rect(144, y, 224, 16), DWOOD, "none"))
    return parts


ITEMS: dict[str, list] = {"blank_module": card([])}
for tier, gem in TIERS.items():
    n = COUNT[tier]
    ITEMS[f"{tier}_speed_module"] = card(speed(n), gem)
    ITEMS[f"{tier}_extraction_module"] = card(extraction(n), gem)
    ITEMS[f"{tier}_retrieval_module"] = card(retrieval(n), gem)
    ITEMS[f"{tier}_high_priority_module"] = card(priority(n, True), gem)
    ITEMS[f"{tier}_low_priority_module"] = card(priority(n, False), gem)
    ITEMS[f"{tier}_filter_module"] = card(filter_icon(), gem)
    ITEMS[f"{tier}_crafting_module"] = card(crafting_icon(), gem)

ITEMS["redstone_module"] = card([
    part(ngon(256, 248, 136, rot=-100), RED, RED_D, shadow=72,
         facets=[{"points": [[256, 248], [420, 200], [380, 400], [180, 420]], "color": "#000000", "opacity": 0.3}]),
    part(ngon(248, 236, 52, rot=-80), "#E36B67", RED_D, shadow=24),
])
ITEMS["stack_size_module"] = card(crate(176, 256, 128, 128) + [
    part(rect(264, 136 + i * 80, 144 - i * 32, 64), PAPER, PAPER_D, shadow=24) for i in range(3)
])
ITEMS["damage_filter_modifier"] = card([
    part(poly([(128, 328), (168, 360), (312, 216), (272, 184)]), OAK, OAK_D, shadow=24),
    part(poly([(136, 160), (224, 96), (344, 104), (416, 176), (416, 288), (344, 224), (296, 184), (200, 176)]),
         STEEL, STEEL_D, shadow=40),
    *[part(rect(112 + i * 72, 352, 72, 64), c, "auto") for i, c in enumerate((RED, ORANGE, GOLD, GREEN))],
], badge=True)
ITEMS["filter_increase_modifier"] = card([
    part(rect(208, 112, 176, 224), "#C2B591", PAPER_D, shadow=32),
    part(rect(128, 176, 192, 240), PAPER, PAPER_D, shadow=40),
    *[part(rect(160, y, 128, 16), "#8C7B5A", "none") for y in (232, 280, 328, 376)],
], badge=True)
ITEMS["mod_filter_modifier"] = card([
    part(poly([(96, 176), (176, 152), (400, 152), (400, 240), (160, 240), (112, 216)]), DSTEEL, DSTEEL_D, shadow=40),
    part(rect(216, 232, 96, 96), DSTEEL, DSTEEL_D),
    part(poly([(176, 320), (352, 320), (400, 400), (128, 400)]), DSTEEL, DSTEEL_D, shadow=32),
], badge=True)
ITEMS["nbt_filter_modifier"] = card([
    part(crect(128, 120, 256, 296, 24), OAK, OAK_D, shadow=40),
    part(rect(160, 168, 192, 216), PAPER, PAPER_D),
    part(crect(200, 104, 112, 64, 16), DSTEEL, DSTEEL_D, shadow=24),
    *[part(rect(192, y, 128, 16), "#8C7B5A", "none") for y in (216, 264, 312)],
], badge=True)
ITEMS["tag_filter_modifier"] = card([
    part(poly([(96, 264), (200, 152), (400, 152), (400, 376), (200, 376)]), GOLD, GOLD_D, shadow=56),
    part(ngon(200, 264, 36), SCREEN, SCREEN_D),
], badge=True)
ITEMS["random_sorting_modifier"] = card([
    part(crect(112, 112, 288, 288, 40), "#D9D3C7", "#5E5A52", shadow=64),
    *[part(ngon(x, y, 34), "#2E3238", "none") for x in (188, 324) for y in (188, 324)],
])
_loop = [(128, 312), (128, 176), (176, 128), (320, 128), (320, 192), (192, 192), (192, 312)]
_head = [(296, 88), (392, 160), (296, 232)]
_flip = lambda pts: [(512 - x, 512 - y) for x, y in pts]
ITEMS["round_robin_sorting_modifier"] = card([
    part(poly(_loop), BLUE, BLUE_D, shadow=32), part(poly(_head), BLUE, BLUE_D, shadow=24),
    part(poly(_flip(_loop)), BLUE, BLUE_D, shadow=32), part(poly(_flip(_head)), BLUE, BLUE_D, shadow=24),
])
ITEMS["pipe_frame"] = [
    part(crect(32, 48, 448, 432, 48), OAK, OAK_D, shadow=64, glow=16),
    part(rect(112, 128, 288, 272), DWOOD, DWOOD_D),
    part(crect(176, 192, 160, 144, 24), STEEL, STEEL_D, shadow=40),
    part(ngon(256, 264, 40, 8, 22.5), SCREEN, SCREEN_D),
    part(rect(232, 16, 48, 64), DSTEEL, DSTEEL_D),
]
ITEMS["wrench"] = [
    part(poly([(64, 400), (112, 448), (368, 192), (320, 144)]), STEEL, STEEL_D, shadow=32),
    part(poly([(40, 424), (88, 472), (248, 312), (200, 264)]), RED, RED_D, shadow=40),
    part(poly([(288, 160), (336, 64), (400, 40), (368, 128), (400, 160), (472, 128), (456, 208), (352, 224)]),
         STEEL, STEEL_D, shadow=48),
]


# --- blocks ------------------------------------------------------------------
def casing(inner: list, panel: str = SCREEN) -> list:
    return [
        part(rect(0, 0, 512, 512), "#8C949D", "#2E3238", shadow=48, glow=16),
        part(crect(80, 80, 352, 352, 40), panel, SCREEN_D),
        *inner,
    ]


BLOCKS: dict[str, list] = {
    "item_terminal": casing([
        part(crect(128, 144, 256, 256, 24), OAK, OAK_D, shadow=56),
        part(rect(128, 240, 256, 16), OAK_D, "none"),
        part(rect(224, 216, 64, 80), GOLD, GOLD_D, shadow=16),
    ]),
    "crafting_terminal": casing([
        part(ngon(256, 256, 152, 8, 22.5), COPPER, COPPER_D, shadow=64),
        part(crect(160, 160, 192, 192, 16), OAK_L, OAK_D, shadow=40),
        *[part(rect(x, 176, 16, 160), DWOOD, "none") for x in (213, 283)],
        *[part(rect(176, y, 160, 16), DWOOD, "none") for y in (213, 283)],
    ]),
    "item_terminal_top": casing([part(ngon(256, 256, 80, 5), STEEL, STEEL_D, shadow=40)], panel="#6D737C"),
    "pressurizer": casing([
        part(ngon(256, 256, 104), RED, RED_D, shadow=56),
        *[part(ngon(x, y, 40, rot=-60), "#B02A2F", RED_D, shadow=16) for x in (160, 352) for y in (160, 352)],
    ]),
    # Pipe bars sample only rows 0-1 / cols 0-1 (model UVs); lit top/left, dark bottom/right.
    "pipe": [
        part(rect(0, 0, 512, 512), "#868E97", "none"),
        part(rect(0, 16, 512, 16), DSTEEL, "none"), part(rect(16, 0, 16, 512), DSTEEL, "none"),
        part(rect(0, 0, 512, 16), "#BAC2CA", "none"), part(rect(0, 0, 16, 512), "#BAC2CA", "none"),
    ],
    # Legs: plate top uses px 2..10 square, plate edge row 14..15 (x 0..8), leg sides px 2..6.
    "pipe_legs": [
        part(rect(0, 0, 512, 512), "#868E97", "none"),
        part(rect(32, 32, 128, 128), STEEL, STEEL_D, shadow=32),
        part(rect(0, 224, 128, 16), "#BAC2CA", "none"), part(rect(0, 240, 128, 16), DSTEEL, "none"),
    ],
}


# --- GUI restyle -------------------------------------------------------------
GUI_MAP = {
    (198, 198, 198): (156, 141, 117),  # panel
    (255, 255, 255): (186, 172, 146),  # bevel highlight
    (85, 85, 85): (110, 96, 74),       # bevel shadow
    (0, 0, 0): (58, 39, 18),           # outer outline
    (139, 139, 139): (126, 112, 90),   # slot / field fill
    (55, 55, 55): (74, 58, 38),        # slot inset shadow
}
SLOT, PENT = (139, 139, 139), (114, 101, 80)


def slot_boxes(img: Image.Image) -> list[tuple[int, int]]:
    """Top-left corners of 16x16 connected regions of the vanilla slot color."""
    w, h = img.size
    px, seen, out = img.load(), set(), []
    for y in range(h):
        for x in range(w):
            if (x, y) in seen or px[x, y][:3] != SLOT or px[x, y][3] == 0:
                continue
            q, comp = deque([(x, y)]), []
            seen.add((x, y))
            while q:
                cx, cy = q.popleft()
                comp.append((cx, cy))
                for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if 0 <= nx < w and 0 <= ny < h and (nx, ny) not in seen and px[nx, ny][:3] == SLOT and px[nx, ny][3]:
                        seen.add((nx, ny))
                        q.append((nx, ny))
            xs, ys = [p[0] for p in comp], [p[1] for p in comp]
            if max(xs) - min(xs) == 15 and max(ys) - min(ys) == 15 and len(comp) == 256:
                out.append((min(xs), min(ys)))
    return out


def restyle_gui(src: Image.Image, scale: int) -> Image.Image:
    src = src.convert("RGBA")
    boxes = slot_boxes(src)
    out = Image.new("RGBA", src.size)
    out.putdata([(*GUI_MAP.get(p[:3], p[:3]), p[3]) for p in src.get_flattened_data()])
    out = out.resize((src.width * scale, src.height * scale), Image.Resampling.NEAREST)
    d = ImageDraw.Draw(out)
    r = 5 * scale
    for x, y in boxes:
        cx, cy = (x + 8) * scale, (y + 8) * scale
        d.polygon([(cx + r * math.cos(math.radians(-90 + 72 * i)), cy + 0.5 * scale + r * math.sin(math.radians(-90 + 72 * i)))
                   for i in range(5)], fill=(*PENT, 255))
    return out


def main() -> int:
    jar, out = Path(sys.argv[1]), Path(sys.argv[2])
    size = int(sys.argv[sys.argv.index("--size") + 1]) if "--size" in sys.argv else 32
    for group, specs in (("item", ITEMS), ("block", BLOCKS)):
        for name, parts in specs.items():
            img, warnings = render_spec({"parts": parts, "category": group}, size=size)
            for w in warnings:
                print(f"WARNING [{name}]: {w}")
            save_pbdc_png(img, out / NS / group / f"{name}.png")
    with zipfile.ZipFile(jar) as z:
        for n in z.namelist():
            if n.startswith(NS + "/gui/") and n.endswith(".png"):
                gui = restyle_gui(Image.open(io.BytesIO(z.read(n))), size // 16)
                (out / n).parent.mkdir(parents=True, exist_ok=True)
                gui.save(out / n, optimize=True)
    icon, _ = render_spec({"parts": ITEMS["high_extraction_module"]}, size=128)
    save_pbdc_png(icon, out / "pack.png")
    (out / "pack.mcmeta").write_text(json.dumps({"pack": {
        "pack_format": 34, "supported_formats": [34, 34],
        "description": f"Pretty Pipes PureBDCraft-style patch ({size}x)\n§6By Mike §r| §cPureBDCraft style: bdcraft.net",
    }}, indent=2) + "\n", encoding="utf-8")
    print(f"Built {len(ITEMS)} items, {len(BLOCKS)} blocks, GUIs -> {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
