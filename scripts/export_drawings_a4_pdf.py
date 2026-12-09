#!/usr/bin/env python3
"""
CAD-HST Batch A4 Color Vector PDF Exporter
- Scope: All child & standalone drawings (excluding redundant Master parents)
- Pure Vector PDF (matplotlib PdfPages + embedded TrueType DejaVu Sans, full Vietnamese)
- Auto orientation per page: A4 Landscape (297x210mm) if W>=H, Portrait (210x297mm) if H>W
- Title block aligned to page orientation, filename standardized per rang.dwg convention
- Strict tight-framing inside stored BBOX to prevent outlier ("văng khung") issues
"""

import json
import math
import os
import re
import sys
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.backends.backend_pdf import PdfPages
from matplotlib.collections import LineCollection
from matplotlib.patches import Arc, Circle, Rectangle

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_DIR = ROOT / "public"
OUT_PDF = PUBLIC_DIR / "exports" / "CAD-HST_Toan_Bo_Ban_Ve_Con_A4.pdf"

# Configure pure vector TrueType font embedding (full Vietnamese + Ø + □)
plt.rcParams["pdf.fonttype"] = 42
plt.rcParams["ps.fonttype"] = 42
plt.rcParams["font.family"] = "DejaVu Sans"

MM_TO_INCH = 1.0 / 25.4
A4_SHORT_MM = 210.0
A4_LONG_MM = 297.0


def load_metadata():
    """Parse slug -> {name, filename, category} from drawings/data/*.ts."""
    meta = {}
    for ts_file in sorted((ROOT / "drawings" / "data").glob("*.ts")):
        txt = ts_file.read_text(encoding="utf-8")
        # Split by top-level entry keys
        pattern = re.compile(
            r"^\s*'([a-z0-9-]+)':\s*\{(.*?)^\s*\},",
            re.MULTILINE | re.DOTALL,
        )
        for m in pattern.finditer(txt):
            slug = m.group(1)
            body = m.group(2)
            name_m = re.search(r"name:\s*'([^']+)'", body)
            file_m = re.search(r"filename:\s*'([^']+)'", body)
            cat_m = re.search(r"category:\s*'([^']+)'", body)
            inferred_dwg = slug.replace("-", "_") + ".dwg"
            meta[slug] = {
                "name": name_m.group(1) if name_m else slug.replace("-", " ").title(),
                "filename": file_m.group(1) if file_m else inferred_dwg,
                "category": cat_m.group(1) if cat_m else "AutoCAD DWG",
            }
    return meta


def get_target_drawings():
    """Return ordered list of (slug, json_path) for all non-redundant child/standalone drawings."""
    vm_text = (ROOT / "drawings" / "viewerMap.ts").read_text(encoding="utf-8")
    slug_to_json = dict(re.findall(r"'([^']+)':\s*'(/drawings/[^']+)'", vm_text))

    mg_text = (ROOT / "drawings" / "masterGroups.ts").read_text(encoding="utf-8")
    parents = set(re.findall(r"parentSlug:\s*'([^']+)'", mg_text))
    children = set(re.findall(r"slug:\s*'([^']+)'", mg_text))

    # Exclude pure Master parents (duplicated by their children), plus giant master 'rang'
    # and 'so-do-bo-tri-he-thong' (union of 5-may-rang + 6-mang-nuoc).
    # Keep 'so-do-bo-tri-mat-bang-5-may-rang-va-duong-ray-v' because it covers the 5 roasters top half.
    pure_masters = (parents - children) | {
        "rang",
        "so-do-bo-tri-he-thong",
        "chi-tiet-cot-dam-thep-ket-cau-9m",
        "he-thong-6-mang-nuoc-dap-bui-va-ong-khoi-thai",
        "so-do-mat-bang-ham-loc-nuoc-thai-va-ham-cat",
        "he-thong-mang-gom-khoi-va-xilon-bui-ngoc-phong",
    }
    pure_masters.discard("so-do-bo-tri-mat-bang-5-may-rang-va-duong-ray-v")

    targets = []
    for slug, rel_json in slug_to_json.items():
        if slug in pure_masters:
            continue
        json_path = PUBLIC_DIR / rel_json.lstrip("/")
        if json_path.exists():
            targets.append((slug, json_path))
    return targets


def filter_and_tight_bbox(data):
    """
    Filter entities strictly inside stored BBOX (with 2% tolerance so edge labels aren't lost),
    then compute tight bounding box of the surviving geometry & text positions.
    """
    sb = data.get("bbox") or {}
    has_sb = all(k in sb for k in ("minX", "maxX", "minY", "maxY"))
    if has_sb:
        sb_minx, sb_maxx = float(sb["minX"]), float(sb["maxX"])
        sb_miny, sb_maxy = float(sb["minY"]), float(sb["maxY"])
        tol_x = max(50.0, (sb_maxx - sb_minx) * 0.025)
        tol_y = max(50.0, (sb_maxy - sb_miny) * 0.025)
    else:
        sb_minx = sb_miny = -1e12
        sb_maxx = sb_maxy = 1e12
        tol_x = tol_y = 0.0

    def pt_in(x, y):
        return (sb_minx - tol_x <= x <= sb_maxx + tol_x) and (sb_miny - tol_y <= y <= sb_maxy + tol_y)

    def seg_in(x1, y1, x2, y2):
        # Keep segment if at least one endpoint is inside stored bbox and the other isn't wildly far
        if pt_in(x1, y1) and pt_in(x2, y2):
            return True
        return False

    filtered = {}
    xs, ys = [], []

    for k in ("lines_white", "lines_cyan", "lines_red"):
        arr = data.get(k, [])
        segs = []
        for i in range(0, len(arr) - 3, 4):
            x1, y1, x2, y2 = arr[i], arr[i + 1], arr[i + 2], arr[i + 3]
            if seg_in(x1, y1, x2, y2):
                segs.append([(x1, y1), (x2, y2)])
                xs.extend((x1, x2))
                ys.extend((y1, y2))
        filtered[k] = segs

    for k in ("circles_white", "circles_red"):
        arr = data.get(k, [])
        circs = []
        for i in range(0, len(arr) - 2, 3):
            cx, cy, r = arr[i], arr[i + 1], arr[i + 2]
            if r > 0 and pt_in(cx, cy):
                circs.append((cx, cy, r))
                xs.extend((cx - r, cx + r))
                ys.extend((cy - r, cy + r))
        filtered[k] = circs

    for k in ("arcs_white", "arcs_red"):
        arr = data.get(k, [])
        arcs = []
        for i in range(0, len(arr) - 4, 5):
            cx, cy, r, sa, ea = arr[i], arr[i + 1], arr[i + 2], arr[i + 3], arr[i + 4]
            if r > 0 and pt_in(cx, cy):
                arcs.append((cx, cy, r, sa, ea))
                # Approximate arc bounds using endpoints + cardinal angles inside arc
                a1 = sa % 360.0
                a2 = ea % 360.0
                sweep = (a2 - a1) % 360.0
                if sweep == 0:
                    sweep = 360.0
                test_angles = [a1, a2]
                for card in (0.0, 90.0, 180.0, 270.0):
                    if (card - a1) % 360.0 <= sweep:
                        test_angles.append(card)
                for ang in test_angles:
                    rad = math.radians(ang)
                    xs.append(cx + r * math.cos(rad))
                    ys.append(cy + r * math.sin(rad))
        filtered[k] = arcs

    texts = []
    for t in data.get("texts", []):
        tx, ty = float(t[0]), float(t[1])
        if pt_in(tx, ty):
            texts.append(t)
            xs.append(tx)
            ys.append(ty)
    filtered["texts"] = texts

    if not xs or not ys:
        return filtered, {"minX": 0.0, "maxX": 100.0, "minY": 0.0, "maxY": 100.0}

    minx, maxx = min(xs), max(xs)
    miny, maxy = min(ys), max(ys)
    w = max(1.0, maxx - minx)
    h = max(1.0, maxy - miny)

    # Add 3.5% visual padding around tight geometry so edge labels and strokes never touch border
    pad_x = w * 0.035
    pad_y = h * 0.035
    tight = {
        "minX": minx - pad_x,
        "maxX": maxx + pad_x,
        "minY": miny - pad_y,
        "maxY": maxy + pad_y,
    }
    return filtered, tight


def nice_scale_label(cad_w_mm, cad_h_mm, box_w_mm, box_h_mm):
    ratio = max(cad_w_mm / box_w_mm, cad_h_mm / box_h_mm)
    if ratio <= 1.0:
        return f"~{1.0 / max(ratio, 0.01):.1f}:1"
    return f"~1:{ratio:.1f}"


def draw_filtered_on_ax(ax, filtered, tight, draw_w_mm, draw_h_mm, font_boost=1.0, mask_text=False):
    cad_w = max(1.0, tight["maxX"] - tight["minX"])
    cad_h = max(1.0, tight["maxY"] - tight["minY"])
    ax.set_aspect("equal", adjustable="box")
    ax.set_xlim(tight["minX"], tight["maxX"])
    ax.set_ylim(tight["minY"], tight["maxY"])
    ax.axis("off")

    mm_per_cad = min(draw_w_mm / cad_w, draw_h_mm / cad_h)
    pt_per_mm = 72.0 / 25.4

    # 1. Red Centerlines
    if filtered["lines_red"]:
        ax.add_collection(
            LineCollection(
                filtered["lines_red"],
                colors="#dc2626",
                linewidths=0.38,
                linestyles=(0, (6, 2, 1.2, 2)),
                zorder=1,
            )
        )
    for cx, cy, r in filtered["circles_red"]:
        ax.add_patch(
            Circle((cx, cy), r, fill=False, edgecolor="#dc2626", linewidth=0.38, linestyle="-.", zorder=1)
        )
    for cx, cy, r, sa, ea in filtered["arcs_red"]:
        ax.add_patch(
            Arc((cx, cy), 2 * r, 2 * r, angle=0, theta1=sa, theta2=ea, edgecolor="#dc2626", linewidth=0.38, linestyle="-.", zorder=1)
        )

    # 2. Primary Geometry
    if filtered["lines_white"]:
        ax.add_collection(
            LineCollection(
                filtered["lines_white"],
                colors="#111827",
                linewidths=0.58,
                zorder=2,
            )
        )
    for cx, cy, r in filtered["circles_white"]:
        ax.add_patch(Circle((cx, cy), r, fill=False, edgecolor="#111827", linewidth=0.58, zorder=2))
    for cx, cy, r, sa, ea in filtered["arcs_white"]:
        ax.add_patch(
            Arc((cx, cy), 2 * r, 2 * r, angle=0, theta1=sa, theta2=ea, edgecolor="#111827", linewidth=0.58, zorder=2)
        )

    # 3. Cyan Dimensions
    if filtered["lines_cyan"]:
        ax.add_collection(
            LineCollection(
                filtered["lines_cyan"],
                colors="#0284c7",
                linewidths=0.40,
                zorder=3,
            )
        )

    # 4. Texts
    for item in filtered["texts"]:
        tx, ty, th, tstr, trot = float(item[0]), float(item[1]), float(item[2]), str(item[3]), float(item[4])
        halign = item[5] if len(item) > 5 else 0
        valign = item[6] if len(item) > 6 else 0
        color_type = item[7] if len(item) > 7 else 0

        tstr_clean = tstr.strip()
        if not tstr_clean:
            continue

        fs_pt = th * mm_per_cad * pt_per_mm * 0.92 * font_boost
        fs_pt = max(3.2, min(14.0, fs_pt))

        ha = "center" if halign == 1 else ("right" if halign == 2 else "left")
        va = "center" if valign == 2 else ("top" if valign == 3 else ("bottom" if valign == 1 else "baseline"))
        color = "#0284c7" if color_type == 1 else ("#b45309" if color_type == 2 else "#111827")
        weight = "bold" if color_type == 2 else "normal"
        display_str = re.sub(r"\s{3,}", "\n", tstr_clean)

        text_kwargs = dict(
            fontsize=fs_pt,
            color=color,
            fontweight=weight,
            ha=ha,
            va=va,
            rotation=trot,
            rotation_mode="anchor",
            clip_on=True,
            zorder=4,
        )
        if mask_text:
            text_kwargs["bbox"] = dict(facecolor="white", edgecolor="none", pad=0.8)
        ax.text(tx, ty, display_str, **text_kwargs)


def slice_by_x_range(data, x_min, x_max, skip_labels=None):
    """Extract sub-part entities falling inside [x_min, x_max] and compute tight bbox."""
    skip_labels = skip_labels or set()
    sub = {
        "lines_white": [],
        "lines_cyan": [],
        "lines_red": [],
        "circles_white": [],
        "circles_red": [],
        "arcs_white": [],
        "arcs_red": [],
        "texts": [],
    }
    xs, ys = [], []
    for k in ("lines_white", "lines_cyan", "lines_red"):
        arr = data.get(k, [])
        for i in range(0, len(arr) - 3, 4):
            x1, y1, x2, y2 = arr[i], arr[i + 1], arr[i + 2], arr[i + 3]
            if x_min <= x1 <= x_max and x_min <= x2 <= x_max:
                sub[k].append([(x1, y1), (x2, y2)])
                xs.extend((x1, x2))
                ys.extend((y1, y2))
    for k in ("circles_white", "circles_red"):
        arr = data.get(k, [])
        for i in range(0, len(arr) - 2, 3):
            cx, cy, r = arr[i], arr[i + 1], arr[i + 2]
            if r > 0 and x_min <= cx <= x_max:
                sub[k].append((cx, cy, r))
                xs.extend((cx - r, cx + r))
                ys.extend((cy - r, cy + r))
    for k in ("arcs_white", "arcs_red"):
        arr = data.get(k, [])
        for i in range(0, len(arr) - 4, 5):
            cx, cy, r, sa, ea = arr[i], arr[i + 1], arr[i + 2], arr[i + 3], arr[i + 4]
            if r > 0 and x_min <= cx <= x_max:
                sub[k].append((cx, cy, r, sa, ea))
                xs.extend((cx - r, cx + r))
                ys.extend((cy - r, cy + r))
    for t in data.get("texts", []):
        tx, ty, tstr = float(t[0]), float(t[1]), str(t[3]).strip()
        if tstr in skip_labels:
            continue
        if x_min <= tx <= x_max:
            sub["texts"].append(t)
            xs.append(tx)
            ys.append(ty)

    minx, maxx = min(xs), max(xs)
    miny, maxy = min(ys), max(ys)
    w, h = max(1.0, maxx - minx), max(1.0, maxy - miny)
    tight = {
        "minX": minx - w * 0.05,
        "maxX": maxx + w * 0.05,
        "minY": miny - h * 0.05,
        "maxY": maxy + h * 0.05,
    }
    return sub, tight


def draw_filtered_fixed_scale(ax, filtered, tight, box_w_mm, box_h_mm, scale_denom, font_boost=1.0, mask_text=False):
    """Draw filtered vector entities at an EXACT physical CAD scale (1:scale_denom), centered in box_w_mm x box_h_mm."""
    mid_x = (tight["minX"] + tight["maxX"]) / 2.0
    mid_y = (tight["minY"] + tight["maxY"]) / 2.0
    half_cad_w = (box_w_mm * scale_denom) / 2.0
    half_cad_h = (box_h_mm * scale_denom) / 2.0

    ax.set_aspect("equal", adjustable="box")
    ax.set_xlim(mid_x - half_cad_w, mid_x + half_cad_w)
    ax.set_ylim(mid_y - half_cad_h, mid_y + half_cad_h)
    ax.axis("off")

    mm_per_cad = 1.0 / scale_denom
    pt_per_mm = 72.0 / 25.4

    if filtered["lines_red"]:
        ax.add_collection(
            LineCollection(
                filtered["lines_red"],
                colors="#dc2626",
                linewidths=0.40,
                linestyles=(0, (6, 2, 1.2, 2)),
                zorder=1,
            )
        )
    for cx, cy, r in filtered["circles_red"]:
        ax.add_patch(Circle((cx, cy), r, fill=False, edgecolor="#dc2626", linewidth=0.40, linestyle="-.", zorder=1))
    for cx, cy, r, sa, ea in filtered["arcs_red"]:
        ax.add_patch(Arc((cx, cy), 2 * r, 2 * r, angle=0, theta1=sa, theta2=ea, edgecolor="#dc2626", linewidth=0.40, linestyle="-.", zorder=1))

    if filtered["lines_white"]:
        ax.add_collection(LineCollection(filtered["lines_white"], colors="#111827", linewidths=0.62, zorder=2))
    for cx, cy, r in filtered["circles_white"]:
        ax.add_patch(Circle((cx, cy), r, fill=False, edgecolor="#111827", linewidth=0.62, zorder=2))
    for cx, cy, r, sa, ea in filtered["arcs_white"]:
        ax.add_patch(Arc((cx, cy), 2 * r, 2 * r, angle=0, theta1=sa, theta2=ea, edgecolor="#111827", linewidth=0.62, zorder=2))

    if filtered["lines_cyan"]:
        ax.add_collection(LineCollection(filtered["lines_cyan"], colors="#0284c7", linewidths=0.42, zorder=3))

    for item in filtered["texts"]:
        tx, ty, th, tstr, trot = float(item[0]), float(item[1]), float(item[2]), str(item[3]), float(item[4])
        halign = item[5] if len(item) > 5 else 0
        valign = item[6] if len(item) > 6 else 0
        color_type = item[7] if len(item) > 7 else 0

        tstr_clean = tstr.strip()
        if not tstr_clean:
            continue

        fs_pt = th * mm_per_cad * pt_per_mm * 0.92 * font_boost
        fs_pt = max(3.6, min(14.0, fs_pt))

        ha = "center" if halign == 1 else ("right" if halign == 2 else "left")
        va = "center" if valign == 2 else ("top" if valign == 3 else ("bottom" if valign == 1 else "baseline"))
        color = "#0284c7" if color_type == 1 else ("#b45309" if color_type == 2 else "#111827")
        weight = "bold" if color_type == 2 else "normal"
        display_str = re.sub(r"\s{3,}", "\n", tstr_clean)

        text_kwargs = dict(
            fontsize=fs_pt,
            color=color,
            fontweight=weight,
            ha=ha,
            va=va,
            rotation=trot,
            rotation_mode="anchor",
            clip_on=True,
            zorder=4,
        )
        if mask_text:
            text_kwargs["bbox"] = dict(facecolor="white", edgecolor="none", pad=0.8)
        ax.text(tx, ty, display_str, **text_kwargs)


def render_page_71_custom(pdf, slug, meta_entry, data, page_idx, total_pages):
    """
    Custom enlarged A4 Landscape layout for cum-may-rang-120kg-than-da-ban-sao-xa:
    - NO bottom title strip (all metadata & page number integrated cleanly into Right Detail panel)
    - Exact physical scale 1:16 (max printable scale on A4 without clipping 5mm printer margins; pure vector)
    - Top-Left: 2 arched flange faces (Front & Rear) enlarged side-by-side
    - Bottom-Left: Rectangular casing plate (1300x1120mm) enlarged
    - Right: Structured Technical Detail Panel + CAD-HST footer & Page 71/71
    """
    page_w_mm, page_h_mm = A4_LONG_MM, A4_SHORT_MM
    fig = plt.figure(figsize=(page_w_mm * MM_TO_INCH, page_h_mm * MM_TO_INCH), facecolor="white")

    scale_denom = 17.0  # Exact 1:17: airy margins, zero overlapping labels, crisp vector

    m_left, m_right, m_top, m_bottom = 8.0, 6.0, 6.0, 6.0
    frame_w = page_w_mm - m_left - m_right  # 283mm
    frame_h = page_h_mm - m_top - m_bottom  # 198mm

    ax_frame = fig.add_axes([0, 0, 1, 1], facecolor="none")
    ax_frame.set_xlim(0, page_w_mm)
    ax_frame.set_ylim(0, page_h_mm)
    ax_frame.axis("off")

    # Outer border (full height, NO bottom strip)
    ax_frame.add_patch(Rectangle((m_left, m_bottom), frame_w, frame_h, fill=False, edgecolor="#1e293b", linewidth=1.1))

    # Split content area into Left (drawings: 201mm) and Right (compact Detail panel: 82mm)
    left_w = 201.0
    right_w = frame_w - left_w  # 82mm
    split_x = m_left + left_w
    top_h = 106.0
    bot_h = frame_h - top_h     # 92mm
    split_y = m_bottom + bot_h

    # Panel dividers
    ax_frame.plot([split_x, split_x], [m_bottom, m_bottom + frame_h], color="#334155", linewidth=0.9)
    ax_frame.plot([m_left, split_x], [split_y, split_y], color="#cbd5e1", linewidth=0.7, linestyle="--")

    # Sub-panel labels positioned with generous clearance above/beside drawings
    ax_frame.text(m_left + 3.0, m_bottom + frame_h - 2.2, "1. MẶT BÍCH TRƯỚC (1100×1500)", ha="left", va="top", fontsize=6.0, fontweight="bold", color="#0f172a")
    ax_frame.text(m_left + left_w / 2.0 + 2.0, m_bottom + frame_h - 2.2, "2. MẶT BÍCH SAU (1100×1500)", ha="left", va="top", fontsize=6.0, fontweight="bold", color="#0f172a")
    ax_frame.text(m_left + 3.0, split_y - 3.0, "3. TẤM VỎ CHỮ NHẬT\n(1300 × 1120 mm)", ha="left", va="top", fontsize=6.0, fontweight="bold", color="#0f172a")

    # Extract 3 parts cleanly
    rect_sub, rect_tight = slice_by_x_range(data, 176000, 178900, {"120 kg than da"})
    front_sub, front_tight = slice_by_x_range(data, 178900, 180750, {"120 kg than da"})
    rear_sub, rear_tight = slice_by_x_range(data, 180750, 183000, {"120 kg than da"})

    # Top-Left 1A: Mặt bích trước (exact 1:17 -> 71.5 x 95.3 mm inside 95 x 96.5 mm box)
    f_w, f_h = left_w / 2.0 - 5.0, top_h - 9.5
    ax_front = fig.add_axes([
        (m_left + 2.5) / page_w_mm,
        (split_y + 2.0) / page_h_mm,
        f_w / page_w_mm,
        f_h / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_front, front_sub, front_tight, f_w, f_h, scale_denom, font_boost=1.2)

    # Top-Left 1B: Mặt bích sau (exact 1:17 -> 75.7 x 93.9 mm inside 95 x 96.5 mm box)
    r_w, r_h = left_w / 2.0 - 5.0, top_h - 9.5
    ax_rear = fig.add_axes([
        (m_left + left_w / 2.0 + 2.5) / page_w_mm,
        (split_y + 2.0) / page_h_mm,
        r_w / page_w_mm,
        r_h / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_rear, rear_sub, rear_tight, r_w, r_h, scale_denom, font_boost=1.2)

    # Bottom-Left: Tấm vỏ chữ nhật (exact 1:17 -> 110.2 x 84.4 mm inside 155 x 85.5 mm box)
    b_w, b_h = left_w - 46.0, bot_h - 6.5
    ax_rect = fig.add_axes([
        (m_left + 42.0) / page_w_mm,
        (m_bottom + 3.2) / page_h_mm,
        b_w / page_w_mm,
        b_h / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_rect, rect_sub, rect_tight, b_w, b_h, scale_denom, font_boost=1.15)

    # Right Column: Compact Technical Detail Panel (82mm wide, full 198mm height)
    rx0 = split_x + 2.8
    ry_top = m_bottom + frame_h - 2.8

    # Detail Header Banner
    ax_frame.add_patch(Rectangle((split_x + 1.8, ry_top - 10.5), right_w - 3.6, 10.5, facecolor="#0f172a", edgecolor="none"))
    ax_frame.text(split_x + right_w / 2.0, ry_top - 3.6, "BẢNG CHI TIẾT KỸ THUẬT", ha="center", va="center", fontsize=7.2, fontweight="bold", color="#ffffff")
    ax_frame.text(split_x + right_w / 2.0, ry_top - 7.8, "MÁY RANG 120KG THAN ĐÁ  |  BV-CK-MR-060", ha="center", va="center", fontsize=5.2, color="#38bdf8")

    detail_sections = [
        (
            "THÔNG TIN CHUNG",
            [
                ("Cụm máy", "Máy Rang 120kg Than Đá (Trạm xa)"),
                ("File CAD", "cum_may_rang_120kg_than_da_…dwg"),
                ("Tỷ lệ vẽ", "1:17 chuẩn xác (đồng nhất 3 hình)"),
                ("Nhiên liệu", "Than đá / củi nhiệt lượng cao"),
            ],
        ),
        (
            "1. MẶT BÍCH TRƯỚC (TRÁI TRÊN)",
            [
                ("Tổng thể", "1100 × 1500 mm (Vòm Ø1100)"),
                ("Cửa nạp", "Chữ nhật 300 × 200 mm"),
                ("Trục chính", "Lỗ tâm Ø70 + 2 lỗ Ø40 (bước 330)"),
                ("Cửa xả đáy", "Cung R459, cao 491, rộng 500, Ø100"),
            ],
        ),
        (
            "2. MẶT BÍCH SAU (PHẢI TRÊN)",
            [
                ("Tổng thể", "1100 × 1500 mm"),
                ("Tang trống", "Vòng chuẩn Ø1060, lỗ tâm Ø70"),
                ("4 lỗ tai gá", "Ø26 (ngang 530, cách mép 20)"),
                ("Cửa đốt đáy", "Khoét 600 × 400 (cách đáy 50)"),
            ],
        ),
        (
            "3. TẤM VỎ CHỮ NHẬT (TRÁI DƯỚI)",
            [
                ("Phôi tấm", "Dài 1300 × Rộng 1120 mm"),
                ("Khoét lòng", "1050 × 600 (đỉnh 260, biên 100)"),
                ("Rãnh hông", "Rãnh 27 × 80 (tâm cách mép 60)"),
            ],
        ),
        (
            "4. VẬT LIỆU & GIA CÔNG",
            [
                ("Vật liệu", "Thép tấm chịu nhiệt SS400"),
                ("Cắt phôi", "Cắt Laser CNC theo DXF/STEP"),
                ("Gia công", "Tiện doa đồng tâm lỗ bi Ø70"),
                ("Kiểm định", "Đo lỗ bulong & độ phẳng trước hàn"),
            ],
        ),
    ]

    cy = ry_top - 13.8
    for sec_title, rows in detail_sections:
        ax_frame.add_patch(Rectangle((split_x + 1.8, cy - 4.2), right_w - 3.6, 4.5, facecolor="#e2e8f0", edgecolor="none"))
        ax_frame.text(rx0, cy - 1.9, sec_title, ha="left", va="center", fontsize=5.5, fontweight="bold", color="#0f172a")
        cy -= 6.1
        for lbl, val in rows:
            ax_frame.text(rx0, cy, f"• {lbl}:", ha="left", va="top", fontsize=5.1, fontweight="bold", color="#334155")
            ax_frame.text(rx0 + 21.5, cy, val, ha="left", va="top", fontsize=5.0, color="#0f172a")
            cy -= 5.0
        cy -= 2.1

    # Compact Footer integrated at bottom of Right Detail Panel
    foot_h = 13.5
    ax_frame.plot([split_x, m_left + frame_w], [m_bottom + foot_h, m_bottom + foot_h], color="#1e293b", linewidth=0.9)
    foot_div_x = m_left + frame_w - 21.0
    ax_frame.plot([foot_div_x, foot_div_x], [m_bottom, m_bottom + foot_h], color="#1e293b", linewidth=0.7)

    ax_frame.text(rx0, m_bottom + foot_h * 0.66, "CAD-HST | A4 NGANG | 1:17", ha="left", va="center", fontsize=6.0, fontweight="bold", color="#0f172a")
    ax_frame.text(rx0, m_bottom + foot_h * 0.27, "Hồ sơ chế tạo — AutoCAD Vector", ha="left", va="center", fontsize=5.0, color="#475569")

    ax_frame.text(foot_div_x + 10.5, m_bottom + foot_h * 0.64, f"{page_idx:02d} / {total_pages:02d}", ha="center", va="center", fontsize=7.8, fontweight="bold", color="#0f172a")
    ax_frame.text(foot_div_x + 10.5, m_bottom + foot_h * 0.24, "TRANG", ha="center", va="center", fontsize=5.0, color="#64748b")

    pdf.savefig(fig)
    plt.close(fig)
    return True, 6087.0, 2366.0


def rotate_sub_90_ccw(sub):
    """Rotate a sliced sub-drawing 90 degrees CCW: (x, y) -> (-y, x), keeping all text upright/readable."""
    rot = {
        "lines_white": [],
        "lines_cyan": [],
        "lines_red": [],
        "circles_white": [],
        "circles_red": [],
        "arcs_white": [],
        "arcs_red": [],
        "texts": [],
    }
    xs, ys = [], []
    for k in ("lines_white", "lines_cyan", "lines_red"):
        for (x1, y1), (x2, y2) in sub[k]:
            nx1, ny1 = -y1, x1
            nx2, ny2 = -y2, x2
            rot[k].append([(nx1, ny1), (nx2, ny2)])
            xs.extend((nx1, nx2))
            ys.extend((ny1, ny2))
    for k in ("circles_white", "circles_red"):
        for cx, cy, r in sub[k]:
            ncx, ncy = -cy, cx
            rot[k].append((ncx, ncy, r))
            xs.extend((ncx - r, ncx + r))
            ys.extend((ncy - r, ncy + r))
    for k in ("arcs_white", "arcs_red"):
        for cx, cy, r, sa, ea in sub[k]:
            ncx, ncy = -cy, cx
            rot[k].append((ncx, ncy, r, (sa + 90.0) % 360.0, (ea + 90.0) % 360.0))
            xs.extend((ncx - r, ncx + r))
            ys.extend((ncy - r, ncy + r))
    for t in sub["texts"]:
        tx, ty, th, tstr, trot = float(t[0]), float(t[1]), float(t[2]), t[3], float(t[4])
        ntx, nty = -ty, tx
        # Keep dimension numbers upright (0 deg) matching Front & Rear views
        new_t = list(t)
        new_t[0] = ntx
        new_t[1] = nty
        new_t[4] = 0.0
        if len(new_t) > 5:
            new_t[5] = 1  # center halign
        if len(new_t) > 6:
            new_t[6] = 2  # middle valign
        rot["texts"].append(new_t)
        xs.append(ntx)
        ys.append(nty)

    minx, maxx = min(xs), max(xs)
    miny, maxy = min(ys), max(ys)
    w, h = max(1.0, maxx - minx), max(1.0, maxy - miny)
    tight = {
        "minX": minx - w * 0.04,
        "maxX": maxx + w * 0.04,
        "minY": miny - h * 0.04,
        "maxY": maxy + h * 0.04,
    }
    return rot, tight


def render_page_72_portrait_custom(pdf, slug, meta_entry, data, page_idx, total_pages):
    """
    A4 Portrait (210x297mm) 4-EQUAL-QUADRANT layout for cum-may-rang-120kg-than-da-ban-sao-xa:
    - Locked unified exact scale 1:17 across ALL 3 parts
    - 4 equal quadrants (98 x 142.5 mm each):
      * Q1 (Top-Left):    1. MẶT TRƯỚC (1100 x 1500 mm)
      * Q2 (Top-Right):   2. MẶT SAU   (1100 x 1500 mm)
      * Q3 (Bottom-Left): 3. MẶT ĐÁY   (1300 x 1120 mm, rotated 90° vertically)
      * Q4 (Bottom-Right): Bảng Chi Tiết Kỹ Thuật (Detail) + Footer 72/72
    """
    page_w_mm, page_h_mm = A4_SHORT_MM, A4_LONG_MM  # 210 x 297 mm
    fig = plt.figure(figsize=(page_w_mm * MM_TO_INCH, page_h_mm * MM_TO_INCH), facecolor="white")

    scale_denom = 17.0  # Unified exact 1:17 for all 3 parts

    m_left, m_right, m_top, m_bottom = 8.0, 6.0, 6.0, 6.0
    frame_w = page_w_mm - m_left - m_right  # 196mm
    frame_h = page_h_mm - m_top - m_bottom  # 285mm

    # Exact 4 equal quadrants: 98.0 x 142.5 mm each
    q_w = frame_w / 2.0  # 98.0mm
    q_h = frame_h / 2.0  # 142.5mm
    mid_x = m_left + q_w
    mid_y = m_bottom + q_h

    ax_frame = fig.add_axes([0, 0, 1, 1], facecolor="none")
    ax_frame.set_xlim(0, page_w_mm)
    ax_frame.set_ylim(0, page_h_mm)
    ax_frame.axis("off")

    # Compact Detail card anchored cleanly at bottom-right (76 x 106 mm)
    card_w = 76.0
    card_h = 106.0
    card_x0 = m_left + frame_w - card_w - 2.0
    card_y0 = m_bottom + 2.0
    ax_frame.add_patch(Rectangle((card_x0, card_y0), card_w, card_h, fill=False, edgecolor="#cbd5e1", linewidth=0.75))

    # Quadrant labels
    ax_frame.text(m_left + 3.0, m_bottom + frame_h - 3.0, "1. MẶT TRƯỚC (1100 × 1500 mm)", ha="left", va="top", fontsize=6.4, fontweight="bold", color="#0f172a")
    ax_frame.text(mid_x + 3.0, m_bottom + frame_h - 3.0, "2. MẶT SAU (1100 × 1500 mm)", ha="left", va="top", fontsize=6.4, fontweight="bold", color="#0f172a")
    ax_frame.text(m_left + 3.0, mid_y - 3.0, "3. MẶT ĐÁY (1300 × 1120 mm — Xoay dọc)", ha="left", va="top", fontsize=6.2, fontweight="bold", color="#0f172a")

    # Extract 3 parts & rotate Mặt Đáy 90° CCW
    rect_sub_raw, _ = slice_by_x_range(data, 176000, 178900, {"120 kg than da"})
    rect_sub, rect_tight = rotate_sub_90_ccw(rect_sub_raw)
    front_sub, front_tight = slice_by_x_range(data, 178900, 180750, {"120 kg than da"})
    rear_sub, rear_tight = slice_by_x_range(data, 180750, 183000, {"120 kg than da"})

    # Q1 (Top-Left): 1. MẶT TRƯỚC (71.5 x 95.3 mm inside 92 x 128 mm)
    f_w, f_h = q_w - 6.0, q_h - 14.0
    ax_front = fig.add_axes([
        (m_left + 3.0) / page_w_mm,
        (mid_y + 4.0) / page_h_mm,
        f_w / page_w_mm,
        f_h / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_front, front_sub, front_tight, f_w, f_h, scale_denom, font_boost=1.2)

    # Q2 (Top-Right): 2. MẶT SAU (75.7 x 93.9 mm inside 92 x 128 mm)
    r_w, r_h = q_w - 6.0, q_h - 14.0
    ax_rear = fig.add_axes([
        (mid_x + 3.0) / page_w_mm,
        (mid_y + 4.0) / page_h_mm,
        r_w / page_w_mm,
        r_h / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_rear, rear_sub, rear_tight, r_w, r_h, scale_denom, font_boost=1.2)

    # Q3 (Bottom-Left): 3. MẶT ĐÁY rotated 90° vertically (84.4 x 110.2 mm inside 92 x 128 mm)
    b_w, b_h = q_w - 6.0, q_h - 14.0
    ax_rect = fig.add_axes([
        (m_left + 3.0) / page_w_mm,
        (m_bottom + 4.0) / page_h_mm,
        b_w / page_w_mm,
        b_h / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_rect, rect_sub, rect_tight, b_w, b_h, scale_denom, font_boost=1.18, mask_text=True)

    # Q4 (Bottom-Right): Compact Technical Detail Card (76 x 106 mm)
    rx0 = card_x0 + 2.2
    ry_top = card_y0 + card_h

    ax_frame.add_patch(Rectangle((card_x0, ry_top - 8.2), card_w, 8.2, facecolor="#0f172a", edgecolor="none"))
    ax_frame.text(card_x0 + card_w / 2.0, ry_top - 2.9, "BẢNG CHI TIẾT KỸ THUẬT", ha="center", va="center", fontsize=6.2, fontweight="bold", color="#ffffff")
    ax_frame.text(card_x0 + card_w / 2.0, ry_top - 6.1, "MÁY RANG 120KG THAN ĐÁ | BV-CK-MR-060", ha="center", va="center", fontsize=4.5, color="#38bdf8")

    detail_sections = [
        (
            "THÔNG TIN CHUNG",
            [
                ("Cụm máy", "Máy Rang 120kg Than Đá (Trạm xa)"),
                ("File CAD", "cum_may_rang_120kg_than_da_…dwg"),
                ("Tỷ lệ vẽ", "1:17 khóa cứng (đồng nhất 3 mặt)"),
            ],
        ),
        (
            "1. MẶT TRƯỚC (TRÁI TRÊN)",
            [
                ("Tổng thể", "1100 × 1500 mm (Vòm Ø1100)"),
                ("Cửa nạp", "300 × 200 mm | Trục Ø70, 2×Ø40"),
                ("Cửa xả", "Cung R459, cao 491, rộng 500, Ø100"),
            ],
        ),
        (
            "2. MẶT SAU (PHẢI TRÊN)",
            [
                ("Tổng thể", "1100 × 1500 mm | Tang Ø1060, Ø70"),
                ("4 lỗ tai", "Ø26 (ngang 530, cách mép 20)"),
                ("Cửa đốt", "Khoét 600 × 400 (cách đáy 50)"),
            ],
        ),
        (
            "3. MẶT ĐÁY (TRÁI DƯỚI — XOAY DỌC)",
            [
                ("Phôi tấm", "1300 × 1120 mm | Rãnh 27×80 (60)"),
                ("Khoét lòng", "1050 × 600 (đỉnh 260, biên 100)"),
            ],
        ),
        (
            "4. VẬT LIỆU & GIA CÔNG",
            [
                ("Vật liệu", "Thép SS400 — Laser CNC, doa Ø70"),
            ],
        ),
    ]

    cy = ry_top - 9.8
    for sec_title, rows in detail_sections:
        ax_frame.add_patch(Rectangle((card_x0 + 1.2, cy - 3.0), card_w - 2.4, 3.2, facecolor="#e2e8f0", edgecolor="none"))
        ax_frame.text(rx0, cy - 1.4, sec_title, ha="left", va="center", fontsize=4.6, fontweight="bold", color="#0f172a")
        cy -= 4.2
        for lbl, val in rows:
            ax_frame.text(rx0, cy, f"• {lbl}:", ha="left", va="top", fontsize=4.4, fontweight="bold", color="#334155")
            ax_frame.text(rx0 + 17.5, cy, val, ha="left", va="top", fontsize=4.3, color="#0f172a")
            cy -= 3.7
        cy -= 0.9

    # Compact Footer inside bottom of Detail card
    foot_h = 10.5
    ax_frame.plot([card_x0, card_x0 + card_w], [card_y0 + foot_h, card_y0 + foot_h], color="#1e293b", linewidth=0.8)
    foot_div_x = card_x0 + card_w - 19.0
    ax_frame.plot([foot_div_x, foot_div_x], [card_y0, card_y0 + foot_h], color="#1e293b", linewidth=0.7)

    ax_frame.text(rx0, card_y0 + foot_h * 0.66, "CAD-HST | A4 DỌC | 1:17", ha="left", va="center", fontsize=5.3, fontweight="bold", color="#0f172a")
    ax_frame.text(rx0, card_y0 + foot_h * 0.27, "Hồ sơ chế tạo — AutoCAD Vector", ha="left", va="center", fontsize=4.4, color="#475569")

    ax_frame.text(foot_div_x + 9.5, card_y0 + foot_h * 0.64, f"{page_idx:02d} / {total_pages:02d}", ha="center", va="center", fontsize=7.0, fontweight="bold", color="#0f172a")
    ax_frame.text(foot_div_x + 9.5, card_y0 + foot_h * 0.24, "TRANG", ha="center", va="center", fontsize=4.3, color="#64748b")

    pdf.savefig(fig)
    plt.close(fig)
    return False, 6087.0, 2366.0


def slice_by_xy_box(data, x_min, x_max, y_min, y_max):
    """Extract sub-part entities falling inside [x_min, x_max] x [y_min, y_max] and compute tight bbox."""
    sub = {
        "lines_white": [],
        "lines_cyan": [],
        "lines_red": [],
        "circles_white": [],
        "circles_red": [],
        "arcs_white": [],
        "arcs_red": [],
        "texts": [],
    }
    xs, ys = [], []
    for k in ("lines_white", "lines_cyan", "lines_red"):
        arr = data.get(k, [])
        for i in range(0, len(arr) - 3, 4):
            x1, y1, x2, y2 = arr[i], arr[i + 1], arr[i + 2], arr[i + 3]
            if x_min <= x1 <= x_max and x_min <= x2 <= x_max and y_min <= y1 <= y_max and y_min <= y2 <= y_max:
                sub[k].append([(x1, y1), (x2, y2)])
                xs.extend((x1, x2))
                ys.extend((y1, y2))
    for k in ("circles_white", "circles_red"):
        arr = data.get(k, [])
        for i in range(0, len(arr) - 2, 3):
            cx, cy, r = arr[i], arr[i + 1], arr[i + 2]
            if r > 0 and x_min <= cx <= x_max and y_min <= cy <= y_max:
                sub[k].append((cx, cy, r))
                xs.extend((cx - r, cx + r))
                ys.extend((cy - r, cy + r))
    for k in ("arcs_white", "arcs_red"):
        arr = data.get(k, [])
        for i in range(0, len(arr) - 4, 5):
            cx, cy, r, sa, ea = arr[i], arr[i + 1], arr[i + 2], arr[i + 3], arr[i + 4]
            if r > 0 and x_min <= cx <= x_max and y_min <= cy <= y_max:
                sub[k].append((cx, cy, r, sa, ea))
                xs.extend((cx - r, cx + r))
                ys.extend((cy - r, cy + r))
    for t in data.get("texts", []):
        tx, ty = float(t[0]), float(t[1])
        if x_min <= tx <= x_max and y_min <= ty <= y_max:
            sub["texts"].append(t)
            xs.append(tx)
            ys.append(ty)

    minx, maxx = min(xs), max(xs)
    miny, maxy = min(ys), max(ys)
    w, h = max(1.0, maxx - minx), max(1.0, maxy - miny)
    tight = {
        "minX": minx - w * 0.05,
        "maxX": maxx + w * 0.05,
        "minY": miny - h * 0.05,
        "maxY": maxy + h * 0.05,
    }
    return sub, tight


def render_page_69_portrait_custom(pdf, slug, meta_entry, data, page_idx, total_pages):
    """
    Borderless A4 Portrait (210x297mm) layout for chi-tiet-cua-va-ban-le-khoa-400mm
    matching the exact clean template of the final page:
    - Locked unified exact scale 1:15 across ALL 3 parts
    - Top-Left:  1. MẶT ĐỨNG KHUNG & CỬA 400 (900 x 1200 mm)
    - Top-Right: 2. MẶT CẠNH KHUNG & CỬA 400 (800 x 1300 mm)
    - Bottom-Left: 3. HÌNH CHIẾU BẰNG (Ø600 mm)
    - Bottom-Right: Compact Detail Card (76 x 106 mm) + Footer 69/70
    """
    page_w_mm, page_h_mm = A4_SHORT_MM, A4_LONG_MM  # 210 x 297 mm
    fig = plt.figure(figsize=(page_w_mm * MM_TO_INCH, page_h_mm * MM_TO_INCH), facecolor="white")

    scale_denom = 15.0  # Unified exact 1:15 for all 3 parts

    m_left, m_right, m_top, m_bottom = 8.0, 6.0, 6.0, 6.0
    frame_w = page_w_mm - m_left - m_right  # 196mm
    frame_h = page_h_mm - m_top - m_bottom  # 285mm

    q_w = frame_w / 2.0  # 98.0mm
    q_h = frame_h / 2.0  # 142.5mm
    mid_x = m_left + q_w
    mid_y = m_bottom + q_h

    ax_frame = fig.add_axes([0, 0, 1, 1], facecolor="none")
    ax_frame.set_xlim(0, page_w_mm)
    ax_frame.set_ylim(0, page_h_mm)
    ax_frame.axis("off")

    # Compact Detail card anchored cleanly at bottom-right (76 x 106 mm, no outer page border)
    card_w = 76.0
    card_h = 106.0
    card_x0 = m_left + frame_w - card_w - 2.0
    card_y0 = m_bottom + 2.0
    ax_frame.add_patch(Rectangle((card_x0, card_y0), card_w, card_h, fill=False, edgecolor="#cbd5e1", linewidth=0.75))

    # Quadrant labels
    ax_frame.text(m_left + 3.0, m_bottom + frame_h - 3.0, "1. MẶT ĐỨNG KHUNG & CỬA 400 (900 × 1200 mm)", ha="left", va="top", fontsize=6.2, fontweight="bold", color="#0f172a")
    ax_frame.text(mid_x + 3.0, m_bottom + frame_h - 3.0, "2. MẶT CẠNH KHUNG & CỬA 400 (800 × 1300 mm)", ha="left", va="top", fontsize=6.2, fontweight="bold", color="#0f172a")
    ax_frame.text(m_left + 3.0, mid_y - 3.0, "3. HÌNH CHIẾU BẰNG CỤM TRỤC (Ø600 mm)", ha="left", va="top", fontsize=6.2, fontweight="bold", color="#0f172a")

    # Extract 3 distinct parts cleanly by XY bounding regions
    front_sub, front_tight = slice_by_xy_box(data, 39100, 41200, 1600, 3600)
    side_sub, side_tight = slice_by_xy_box(data, 43000, 45000, 0, 2000)
    top_sub, top_tight = slice_by_xy_box(data, 40000, 41500, -300, 700)

    # Q1 (Top-Left): 1. MẶT ĐỨNG (70.8 x 102.8 mm inside 92 x 128 mm)
    f_w, f_h = q_w - 6.0, q_h - 14.0
    ax_front = fig.add_axes([
        (m_left + 3.0) / page_w_mm,
        (mid_y + 4.0) / page_h_mm,
        f_w / page_w_mm,
        f_h / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_front, front_sub, front_tight, f_w, f_h, scale_denom, font_boost=1.05, mask_text=True)

    # Q2 (Top-Right): 2. MẶT CẠNH (75.0 x 109.5 mm inside 92 x 128 mm)
    r_w, r_h = q_w - 6.0, q_h - 14.0
    ax_side = fig.add_axes([
        (mid_x + 3.0) / page_w_mm,
        (mid_y + 4.0) / page_h_mm,
        r_w / page_w_mm,
        r_h / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_side, side_sub, side_tight, r_w, r_h, scale_denom, font_boost=1.05, mask_text=True)

    # Q3 (Bottom-Left): 3. HÌNH CHIẾU BẰNG (55.7 x 40.0 mm inside 92 x 120 mm)
    b_w, b_h = q_w - 6.0, q_h - 22.0
    ax_top = fig.add_axes([
        (m_left + 3.0) / page_w_mm,
        (m_bottom + 10.0) / page_h_mm,
        b_w / page_w_mm,
        b_h / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_top, top_sub, top_tight, b_w, b_h, scale_denom, font_boost=1.05, mask_text=True)

    # Q4 (Bottom-Right): Compact Technical Detail Card (76 x 106 mm)
    rx0 = card_x0 + 2.2
    ry_top = card_y0 + card_h

    ax_frame.add_patch(Rectangle((card_x0, ry_top - 8.2), card_w, 8.2, facecolor="#0f172a", edgecolor="none"))
    ax_frame.text(card_x0 + card_w / 2.0, ry_top - 2.9, "BẢNG CHI TIẾT KỸ THUẬT", ha="center", va="center", fontsize=6.2, fontweight="bold", color="#ffffff")
    ax_frame.text(card_x0 + card_w / 2.0, ry_top - 6.1, "CỬA & BẢN LỀ KHÓA 400MM | BV-CT-BL-057", ha="center", va="center", fontsize=4.5, color="#38bdf8")

    detail_sections = [
        (
            "THÔNG TIN CHUNG",
            [
                ("Chi tiết", "Cửa Nắp Thao Tác & Bản Lề Khóa 400"),
                ("File CAD", "chi_tiet_cua_va_ban_le_khoa_400mm.dwg"),
                ("Tỷ lệ vẽ", "1:15 khóa cứng (đồng nhất 3 hình)"),
            ],
        ),
        (
            "1. MẶT ĐỨNG KHUNG & CỬA (TRÁI TRÊN)",
            [
                ("Thân khung", "Rộng 900 × Cao 1200 mm"),
                ("Cửa thao tác", "Rộng 400 × Cao 300 mm (bản lề + khóa)"),
                ("Chân & xả đáy", "Chân 50 × 200 mm | Cổ xả 100 × 100"),
            ],
        ),
        (
            "2. MẶT CẠNH KHUNG & CỬA (PHẢI TRÊN)",
            [
                ("Thân khung", "Rộng 800 × Cao 1300 mm"),
                ("Cửa thao tác", "Rộng 400 × Cao 300 mm (4 cụm bản lề)"),
                ("Chân đế", "Bản mã chân 50 × 200 mm đối xứng 2 bên"),
            ],
        ),
        (
            "3. HÌNH CHIẾU BẰNG (TRÁI DƯỚI)",
            [
                ("Vòng thân", "Đường kính Ø600 mm (R300)"),
                ("Tai trục", "2 tai đỡ đối xứng 2 bên, tổng rộng 836"),
            ],
        ),
        (
            "4. VẬT LIỆU & GIA CÔNG",
            [
                ("Vật liệu", "Thép tấm / Inox — Cắt Laser, khoan Ø8"),
            ],
        ),
    ]

    cy = ry_top - 9.8
    for sec_title, rows in detail_sections:
        ax_frame.add_patch(Rectangle((card_x0 + 1.2, cy - 3.0), card_w - 2.4, 3.2, facecolor="#e2e8f0", edgecolor="none"))
        ax_frame.text(rx0, cy - 1.4, sec_title, ha="left", va="center", fontsize=4.6, fontweight="bold", color="#0f172a")
        cy -= 4.2
        for lbl, val in rows:
            ax_frame.text(rx0, cy, f"• {lbl}:", ha="left", va="top", fontsize=4.4, fontweight="bold", color="#334155")
            ax_frame.text(rx0 + 18.0, cy, val, ha="left", va="top", fontsize=4.3, color="#0f172a")
            cy -= 3.7
        cy -= 0.9

    # Compact Footer inside bottom of Detail card
    foot_h = 10.5
    ax_frame.plot([card_x0, card_x0 + card_w], [card_y0 + foot_h, card_y0 + foot_h], color="#1e293b", linewidth=0.8)
    foot_div_x = card_x0 + card_w - 19.0
    ax_frame.plot([foot_div_x, foot_div_x], [card_y0, card_y0 + foot_h], color="#1e293b", linewidth=0.7)

    ax_frame.text(rx0, card_y0 + foot_h * 0.66, "CAD-HST | A4 DỌC | 1:15", ha="left", va="center", fontsize=5.3, fontweight="bold", color="#0f172a")
    ax_frame.text(rx0, card_y0 + foot_h * 0.27, "Hồ sơ chế tạo — AutoCAD Vector", ha="left", va="center", fontsize=4.4, color="#475569")

    ax_frame.text(foot_div_x + 9.5, card_y0 + foot_h * 0.64, f"{page_idx:02d} / {total_pages:02d}", ha="center", va="center", fontsize=7.0, fontweight="bold", color="#0f172a")
    ax_frame.text(foot_div_x + 9.5, card_y0 + foot_h * 0.24, "TRANG", ha="center", va="center", fontsize=4.3, color="#64748b")

    pdf.savefig(fig)
    plt.close(fig)
    return False, 5427.0, 3687.0


def render_page_68_portrait_custom(pdf, slug, meta_entry, data, page_idx, total_pages):
    """
    Borderless A4 Portrait (210x297mm) layout for cum-dia-con-gom-hat-d2066-va-ong-hut-day-bon:
    - Locked unified exact scale 1:24 across BOTH parts (eliminates giant 4000mm empty gap)
    - Top: 1. ĐĨA CÔN GOM HẠT & MẶT CẮT (Ø2066 mm)
    - Bottom-Left: 2. KHAI TRIỂN PHÔI CÔN (R1033 mm)
    - Bottom-Right: Compact Detail Card (76 x 106 mm) + Footer 68/70
    """
    page_w_mm, page_h_mm = A4_SHORT_MM, A4_LONG_MM  # 210 x 297 mm
    fig = plt.figure(figsize=(page_w_mm * MM_TO_INCH, page_h_mm * MM_TO_INCH), facecolor="white")

    scale_denom = 24.0  # Unified exact 1:24 for both parts

    m_left, m_right, m_top, m_bottom = 8.0, 6.0, 6.0, 6.0
    frame_w = page_w_mm - m_left - m_right  # 196mm
    frame_h = page_h_mm - m_top - m_bottom  # 285mm
    mid_y = m_bottom + frame_h / 2.0        # 148.5mm

    ax_frame = fig.add_axes([0, 0, 1, 1], facecolor="none")
    ax_frame.set_xlim(0, page_w_mm)
    ax_frame.set_ylim(0, page_h_mm)
    ax_frame.axis("off")

    # Compact Detail card anchored cleanly at bottom-right (76 x 106 mm, no outer border)
    card_w = 76.0
    card_h = 106.0
    card_x0 = m_left + frame_w - card_w - 2.0
    card_y0 = m_bottom + 2.0
    ax_frame.add_patch(Rectangle((card_x0, card_y0), card_w, card_h, fill=False, edgecolor="#cbd5e1", linewidth=0.75))

    # Labels
    ax_frame.text(m_left + 3.0, m_bottom + frame_h - 3.0, "1. ĐĨA CÔN GOM HẠT & MẶT CẮT (Ø2066 mm — H1141)", ha="left", va="top", fontsize=6.4, fontweight="bold", color="#0f172a")
    ax_frame.text(m_left + 3.0, mid_y - 3.0, "2. KHAI TRIỂN PHÔI CÔN (R1033 mm)", ha="left", va="top", fontsize=6.4, fontweight="bold", color="#0f172a")

    # Extract 2 parts cleanly by X split (gap is between X=71800 and X=75100)
    cone_sub, cone_tight = slice_by_xy_box(data, 69000, 73000, -24500, -21500)
    dev_sub, dev_tight = slice_by_xy_box(data, 74500, 78500, -24500, -21500)

    # Top: 1. ĐĨA CÔN GOM HẠT (91.8 x 86.1 mm inside 116 x 124 mm, aligned cleanly with bottom-left)
    t_w, t_h = 118.0, 126.0
    ax_cone = fig.add_axes([
        (m_left + 2.0) / page_w_mm,
        (mid_y + 4.0) / page_h_mm,
        t_w / page_w_mm,
        t_h / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_cone, cone_sub, cone_tight, t_w, t_h, scale_denom, font_boost=2.4, mask_text=True)

    # Bottom-Left: 2. KHAI TRIỂN PHÔI CÔN (111.4 x 91.8 mm inside 116 x 124 mm)
    b_w, b_h = 116.0, 126.0
    ax_dev = fig.add_axes([
        (m_left + 1.0) / page_w_mm,
        (m_bottom + 4.0) / page_h_mm,
        b_w / page_w_mm,
        b_h / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_dev, dev_sub, dev_tight, b_w, b_h, scale_denom, font_boost=2.4, mask_text=True)

    # Bottom-Right: Compact Detail Card (76 x 106 mm)
    rx0 = card_x0 + 2.2
    ry_top = card_y0 + card_h

    ax_frame.add_patch(Rectangle((card_x0, ry_top - 8.2), card_w, 8.2, facecolor="#0f172a", edgecolor="none"))
    ax_frame.text(card_x0 + card_w / 2.0, ry_top - 2.9, "BẢNG CHI TIẾT KỸ THUẬT", ha="center", va="center", fontsize=6.2, fontweight="bold", color="#ffffff")
    ax_frame.text(card_x0 + card_w / 2.0, ry_top - 6.1, "ĐĨA CÔN GOM HẠT Ø2066 | BV-CT-DCG-056", ha="center", va="center", fontsize=4.5, color="#38bdf8")

    detail_sections = [
        (
            "THÔNG TIN CHUNG",
            [
                ("Cụm chi tiết", "Đĩa Côn Gom Hạt Ø2066 & Ống Hút Đáy"),
                ("File CAD", "cum_dia_con_gom_hat_d2066_…dwg"),
                ("Tỷ lệ vẽ", "1:24 khóa cứng (đồng nhất 2 hình)"),
            ],
        ),
        (
            "1. ĐĨA CÔN GOM HẠT (TRÁI TRÊN)",
            [
                ("Đường kính", "Ngoài Ø2066 mm (bán kính R1033)"),
                ("Cổ ống hút", "Đường kính trong Ø304 mm (R152)"),
                ("Chiều dài dốc", "Đường sinh côn thoát hạt L = 1141 mm"),
                ("Đáy phễu", "Khẩu độ chân côn rộng 1700 mm"),
            ],
        ),
        (
            "2. KHAI TRIỂN PHÔI CÔN (TRÁI DƯỚI)",
            [
                ("Biên dạng cắt", "Hình quạt tròn R1033 mm, góc mở 295°"),
                ("Khoét tâm", "Lỗ tròn tâm Ø304 mm (cổ nối ống hút)"),
            ],
        ),
        (
            "3. CÔNG NĂNG & GIA CÔNG",
            [
                ("Công năng", "Gom hạt sau làm nguội, hút về cyclone"),
                ("Gia công", "Cắt Laser CNC phôi tôn + lốc côn, hàn TIG"),
            ],
        ),
    ]

    cy = ry_top - 10.0
    for sec_title, rows in detail_sections:
        ax_frame.add_patch(Rectangle((card_x0 + 1.2, cy - 3.0), card_w - 2.4, 3.2, facecolor="#e2e8f0", edgecolor="none"))
        ax_frame.text(rx0, cy - 1.4, sec_title, ha="left", va="center", fontsize=4.6, fontweight="bold", color="#0f172a")
        cy -= 4.3
        for lbl, val in rows:
            ax_frame.text(rx0, cy, f"• {lbl}:", ha="left", va="top", fontsize=4.4, fontweight="bold", color="#334155")
            ax_frame.text(rx0 + 18.5, cy, val, ha="left", va="top", fontsize=4.3, color="#0f172a")
            cy -= 3.9
        cy -= 1.2

    # Compact Footer inside bottom of Detail card
    foot_h = 10.5
    ax_frame.plot([card_x0, card_x0 + card_w], [card_y0 + foot_h, card_y0 + foot_h], color="#1e293b", linewidth=0.8)
    foot_div_x = card_x0 + card_w - 19.0
    ax_frame.plot([foot_div_x, foot_div_x], [card_y0, card_y0 + foot_h], color="#1e293b", linewidth=0.7)

    ax_frame.text(rx0, card_y0 + foot_h * 0.66, "CAD-HST | A4 DỌC | 1:24", ha="left", va="center", fontsize=5.3, fontweight="bold", color="#0f172a")
    ax_frame.text(rx0, card_y0 + foot_h * 0.27, "Hồ sơ chế tạo — AutoCAD Vector", ha="left", va="center", fontsize=4.4, color="#475569")

    ax_frame.text(foot_div_x + 9.5, card_y0 + foot_h * 0.64, f"{page_idx:02d} / {total_pages:02d}", ha="center", va="center", fontsize=7.0, fontweight="bold", color="#0f172a")
    ax_frame.text(foot_div_x + 9.5, card_y0 + foot_h * 0.24, "TRANG", ha="center", va="center", fontsize=4.3, color="#64748b")

    pdf.savefig(fig)
    plt.close(fig)
    return False, 8877.0, 2434.0


def pack_subs_horizontally(subs_and_tights, gap_cad=350.0, align_bottom=True):
    """Pack multiple (sub, tight) items horizontally with uniform gap_cad and shared baseline."""
    merged = {
        "lines_white": [],
        "lines_cyan": [],
        "lines_red": [],
        "circles_white": [],
        "circles_red": [],
        "arcs_white": [],
        "arcs_red": [],
        "texts": [],
    }
    cur_x = 0.0
    xs, ys = [], []
    for sub, tight in subs_and_tights:
        dx = cur_x - tight["minX"]
        dy = -tight["minY"] if align_bottom else -(tight["minY"] + tight["maxY"]) / 2.0
        for k in ("lines_white", "lines_cyan", "lines_red"):
            for (x1, y1), (x2, y2) in sub[k]:
                nx1, ny1, nx2, ny2 = x1 + dx, y1 + dy, x2 + dx, y2 + dy
                merged[k].append([(nx1, ny1), (nx2, ny2)])
                xs.extend((nx1, nx2))
                ys.extend((ny1, ny2))
        for k in ("circles_white", "circles_red"):
            for cx, cy, r in sub[k]:
                ncx, ncy = cx + dx, cy + dy
                merged[k].append((ncx, ncy, r))
                xs.extend((ncx - r, ncx + r))
                ys.extend((ncy - r, ncy + r))
        for k in ("arcs_white", "arcs_red"):
            for cx, cy, r, sa, ea in sub[k]:
                ncx, ncy = cx + dx, cy + dy
                merged[k].append((ncx, ncy, r, sa, ea))
                xs.extend((ncx - r, ncx + r))
                ys.extend((ncy - r, ncy + r))
        for t in sub["texts"]:
            nt = list(t)
            nt[0] = float(t[0]) + dx
            nt[1] = float(t[1]) + dy
            merged["texts"].append(nt)
            xs.append(nt[0])
            ys.append(nt[1])
        cur_x += (tight["maxX"] - tight["minX"]) + gap_cad

    minx, maxx = min(xs), max(xs)
    miny, maxy = min(ys), max(ys)
    w, h = max(1.0, maxx - minx), max(1.0, maxy - miny)
    return merged, {
        "minX": minx - w * 0.02,
        "maxX": maxx + w * 0.02,
        "minY": miny - h * 0.03,
        "maxY": maxy + h * 0.03,
    }


def render_page_65_landscape_custom(pdf, slug, meta_entry, data, page_idx, total_pages):
    """
    Borderless A4 Landscape (297x210mm) tightly packed & enlarged layout for
    be-may-4-chan-va-cap-mat-bich-vanh-tron-minh-an:
    - Collapses all wasted inter-view gaps so views jump from 1:97 -> 1:26 (top) & 1:16 (bottom)
    - Top (283 x 114 mm): 4-Leg Frame 4 views packed at exact 1:26
    - Bottom-Left (202 x 78 mm): Funnel + Circular Flanges Ø600 / Ø700 / Ø818 packed at exact 1:16
    - Bottom-Right (76 x 82 mm): Compact Detail Card + Footer 65/69
    """
    page_w_mm, page_h_mm = A4_LONG_MM, A4_SHORT_MM  # 297 x 210 mm
    fig = plt.figure(figsize=(page_w_mm * MM_TO_INCH, page_h_mm * MM_TO_INCH), facecolor="white")

    m_left, m_right, m_top, m_bottom = 7.0, 6.0, 5.0, 5.0
    frame_w = page_w_mm - m_left - m_right  # 284mm
    frame_h = page_h_mm - m_top - m_bottom  # 200mm

    ax_frame = fig.add_axes([0, 0, 1, 1], facecolor="none")
    ax_frame.set_xlim(0, page_w_mm)
    ax_frame.set_ylim(0, page_h_mm)
    ax_frame.axis("off")

    # Compact Detail card at bottom-right (76 x 82 mm)
    card_w = 76.0
    card_h = 82.0
    card_x0 = m_left + frame_w - card_w - 1.0
    card_y0 = m_bottom + 1.0
    ax_frame.add_patch(Rectangle((card_x0, card_y0), card_w, card_h, fill=False, edgecolor="#cbd5e1", linewidth=0.75))

    # Section labels
    ax_frame.text(m_left + 1.5, m_bottom + frame_h - 0.5, "1. TỔNG THỂ BỆ MÁY 4 CHÂN — 4 HÌNH CHIẾU (Tỷ lệ 1:26)", ha="left", va="top", fontsize=6.4, fontweight="bold", color="#0f172a")
    ax_frame.text(m_left + 1.5, m_bottom + 77.5, "2. PHỄU & CẶP MẶT BÍCH VÀNH TRÒN LỚN Ø600 / Ø700 / Ø818 (Tỷ lệ 1:16)", ha="left", va="top", fontsize=6.2, fontweight="bold", color="#0f172a")

    # Slice and pack the 4 top views (remove 1800mm empty gap)
    top_views = [
        slice_by_xy_box(data, 61300, 63000, 14500, 17750),
        slice_by_xy_box(data, 63000, 65800, 14500, 17750),
        slice_by_xy_box(data, 65900, 67800, 14500, 17750),
        slice_by_xy_box(data, 68600, 71200, 14500, 17750),
    ]
    top_packed, top_tight = pack_subs_horizontally(top_views, gap_cad=360.0, align_bottom=True)

    # Slice and pack the 3 bottom views (funnel + 2 circular flanges)
    bot_views = [
        slice_by_xy_box(data, 67800, 69200, 13100, 14000),
        slice_by_xy_box(data, 69400, 70520, 12300, 13800),
        slice_by_xy_box(data, 70520, 71900, 12200, 13900),
    ]
    bot_packed, bot_tight = pack_subs_horizontally(bot_views, gap_cad=180.0, align_bottom=False)

    # Top: 4-Leg Frame Assembly packed at exact 1:26
    t_w, t_h = frame_w - 2.0, 113.0
    ax_top = fig.add_axes([
        (m_left + 1.0) / page_w_mm,
        (m_bottom + 85.0) / page_h_mm,
        t_w / page_w_mm,
        t_h / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_top, top_packed, top_tight, t_w, t_h, 26.0, font_boost=1.45, mask_text=True)

    # Bottom-Left: Funnel + Circular Flanges packed at exact 1:16
    b_w, b_h = frame_w - card_w - 6.0, 73.0
    ax_bot = fig.add_axes([
        (m_left + 1.0) / page_w_mm,
        (m_bottom + 1.0) / page_h_mm,
        b_w / page_w_mm,
        b_h / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_bot, bot_packed, bot_tight, b_w, b_h, 16.0, font_boost=1.35, mask_text=True)

    # Bottom-Right: Compact Detail Card (76 x 82 mm)
    rx0 = card_x0 + 2.2
    ry_top = card_y0 + card_h

    ax_frame.add_patch(Rectangle((card_x0, ry_top - 7.6), card_w, 7.6, facecolor="#0f172a", edgecolor="none"))
    ax_frame.text(card_x0 + card_w / 2.0, ry_top - 2.6, "BẢNG CHI TIẾT KỸ THUẬT", ha="center", va="center", fontsize=6.1, fontweight="bold", color="#ffffff")
    ax_frame.text(card_x0 + card_w / 2.0, ry_top - 5.6, "BỆ MÁY 4 CHÂN & BÍCH TRÒN | BV-CK-BMA-053", ha="center", va="center", fontsize=4.2, color="#38bdf8")

    detail_sections = [
        (
            "THÔNG TIN CHUNG",
            [
                ("Cụm máy", "Bệ Máy 4 Chân & Cặp Bích Vành Tròn"),
                ("Tỷ lệ vẽ", "Hình 1: 1:26  |  Hình 2: 1:16"),
            ],
        ),
        (
            "1. KHUNG BỆ 4 CHÂN & BUỒNG RANG",
            [
                ("Bệ đỡ", "Dài 1253 / 1245 | Cao 2256 / 2101"),
                ("Trục đỡ", "Tiện bậc Ø72, Ø55, Ø30, M120×2.0"),
                ("Cửa hông", "600 × 600 mm, bản lề & khóa gài"),
            ],
        ),
        (
            "2. PHỄU & BÍCH VÀNH TRÒN LỚN",
            [
                ("Bích ngoài", "Ø818 / Ø700 / Ø600 (R409, R350)"),
                ("Phễu & CNC", "Phễu 885×278 | SS400 Laser + Tiện"),
            ],
        ),
    ]

    cy = ry_top - 9.0
    for sec_title, rows in detail_sections:
        ax_frame.add_patch(Rectangle((card_x0 + 1.2, cy - 2.8), card_w - 2.4, 3.0, facecolor="#e2e8f0", edgecolor="none"))
        ax_frame.text(rx0, cy - 1.3, sec_title, ha="left", va="center", fontsize=4.5, fontweight="bold", color="#0f172a")
        cy -= 3.9
        for lbl, val in rows:
            ax_frame.text(rx0, cy, f"• {lbl}:", ha="left", va="top", fontsize=4.3, fontweight="bold", color="#334155")
            ax_frame.text(rx0 + 17.5, cy, val, ha="left", va="top", fontsize=4.2, color="#0f172a")
            cy -= 3.6
        cy -= 0.8

    # Compact Footer inside bottom of Detail card
    foot_h = 10.0
    ax_frame.plot([card_x0, card_x0 + card_w], [card_y0 + foot_h, card_y0 + foot_h], color="#1e293b", linewidth=0.8)
    foot_div_x = card_x0 + card_w - 19.0
    ax_frame.plot([foot_div_x, foot_div_x], [card_y0, card_y0 + foot_h], color="#1e293b", linewidth=0.7)

    ax_frame.text(rx0, card_y0 + foot_h * 0.66, "CAD-HST | A4 NGANG | 1:26 & 1:16", ha="left", va="center", fontsize=5.0, fontweight="bold", color="#0f172a")
    ax_frame.text(rx0, card_y0 + foot_h * 0.27, "Hồ sơ chế tạo — AutoCAD Vector", ha="left", va="center", fontsize=4.2, color="#475569")

    ax_frame.text(foot_div_x + 9.5, card_y0 + foot_h * 0.64, f"{page_idx:02d} / {total_pages:02d}", ha="center", va="center", fontsize=6.8, fontweight="bold", color="#0f172a")
    ax_frame.text(foot_div_x + 9.5, card_y0 + foot_h * 0.24, "TRANG", ha="center", va="center", fontsize=4.2, color="#64748b")

    pdf.savefig(fig)
    plt.close(fig)
    return True, 6700.0, 4200.0


def render_page_62_split_2pages(pdf, slug, meta_entry, data, page_idx, total_pages):
    """
    Split chi-tiet-mat-bich-vom-phoi-tam-6-20li into TWO enlarged borderless A4 Landscape pages:
    - Page 62 (Part 1/2):
        * Left (104 x 196mm): 1. CỤM MẶT BÍCH VÒM Ø840 / Ø850 & VỎ BỌC (exact 1:18)
        * Top-Right (176 x 116mm): 2. CỤM MÁY RANG 2160, VÒM Ø840 & CUỘN 950 (exact 1:22)
        * Bottom-Right-Left (96 x 76mm): 3. BÍCH GỐI 8–20 LI (exact 1:14)
        * Bottom-Right (76 x 74mm): Compact Detail Card + Footer 62/68
    - Page 63 (Part 2/2):
        * Left (96 x 196mm): 1. BÍCH TRÒN Ø720 & 2 BỘ BÍCH GỐI 6–20 LI (exact 1:18)
        * Top-Right (184 x 122mm): 2. THANH DẦM 2050 & MA TRẬN 6 BÍCH VUÔNG 450 (exact 1:20)
        * Bottom-Right-Left (102 x 68mm): 3. CỤM PHỄU VÁT 250 / 44° (exact 1:20)
        * Bottom-Right (76 x 72mm): Compact Detail Card + Footer 63/68
    """
    page_w_mm, page_h_mm = A4_LONG_MM, A4_SHORT_MM  # 297 x 210 mm
    m_left, m_right, m_top, m_bottom = 7.0, 6.0, 5.0, 5.0
    frame_w = page_w_mm - m_left - m_right  # 284mm
    frame_h = page_h_mm - m_top - m_bottom  # 200mm

    # ===================== PAGE 62 (PART 1 / 2) =====================
    fig1 = plt.figure(figsize=(page_w_mm * MM_TO_INCH, page_h_mm * MM_TO_INCH), facecolor="white")
    ax1 = fig1.add_axes([0, 0, 1, 1], facecolor="none")
    ax1.set_xlim(0, page_w_mm)
    ax1.set_ylim(0, page_h_mm)
    ax1.axis("off")

    card1_w, card1_h = 76.0, 74.0
    card1_x0 = m_left + frame_w - card1_w - 1.0
    card1_y0 = m_bottom + 1.0
    ax1.add_patch(Rectangle((card1_x0, card1_y0), card1_w, card1_h, fill=False, edgecolor="#cbd5e1", linewidth=0.75))

    ax1.text(m_left + 1.5, m_bottom + frame_h - 0.5, "1. CỤM MẶT BÍCH VÒM Ø840 / Ø850 & VỎ BỌC (Tỷ lệ 1:20)", ha="left", va="top", fontsize=6.2, fontweight="bold", color="#0f172a")
    ax1.text(m_left + 114.0, m_bottom + frame_h - 0.5, "2. CỤM MÁY RANG 2160, VÒM Ø840 & CUỘN 950 (Tỷ lệ 1:27)", ha="left", va="top", fontsize=6.2, fontweight="bold", color="#0f172a")
    ax1.text(m_left + 114.0, m_bottom + 78.0, "3. CỤM BÍCH GỐI 8–20 LI (Tỷ lệ 1:16)", ha="left", va="top", fontsize=6.0, fontweight="bold", color="#0f172a")

    # Part 1A: Arches Ø840/Ø850 (2200 x 3150 mm -> at 1:18 = 122 x 175 mm, fits cleanly in 110 x 192 mm? Use 1:19 -> 115 x 165 mm, or 1:20 -> 110 x 157 mm)
    sub_arches, tight_arches = slice_by_xy_box(data, 78500, 81150, -51100, -47550)
    ax_p1a = fig1.add_axes([
        (m_left + 1.0) / page_w_mm,
        (m_bottom + 2.0) / page_h_mm,
        110.0 / page_w_mm,
        190.0 / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_p1a, sub_arches, tight_arches, 110.0, 190.0, 20.0, font_boost=1.18, mask_text=True)

    # Part 1B: Dome + Scroll + Roaster 2160 packed horizontally at 1:24
    p1b_parts = [
        slice_by_xy_box(data, 77200, 79050, -45800, -42850),
        slice_by_xy_box(data, 84300, 86800, -45800, -43550),
    ]
    sub_p1b, tight_p1b = pack_subs_horizontally(p1b_parts, gap_cad=260.0, align_bottom=False)
    ax_p1b = fig1.add_axes([
        (m_left + 114.0) / page_w_mm,
        (m_bottom + 80.0) / page_h_mm,
        169.0 / page_w_mm,
        114.0 / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_p1b, sub_p1b, tight_p1b, 169.0, 114.0, 27.0, font_boost=1.22, mask_text=True)

    # Part 1C: 2 sets of 8-20li bearing plates (X=[87500, 88500], Y=[-46300, -43850]) packed side-by-side at 1:14
    p1c_parts = [
        slice_by_xy_box(data, 87500, 88500, -44850, -43850),
        slice_by_xy_box(data, 87500, 88500, -46300, -45200),
    ]
    sub_p1c, tight_p1c = pack_subs_horizontally(p1c_parts, gap_cad=140.0, align_bottom=True)
    ax_p1c = fig1.add_axes([
        (m_left + 114.0) / page_w_mm,
        (m_bottom + 1.5) / page_h_mm,
        90.0 / page_w_mm,
        72.0 / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_p1c, sub_p1c, tight_p1c, 90.0, 72.0, 16.0, font_boost=1.18, mask_text=True)

    # Detail Card 1
    rx0 = card1_x0 + 2.2
    ry_top = card1_y0 + card1_h
    ax1.add_patch(Rectangle((card1_x0, ry_top - 7.4), card1_w, 7.4, facecolor="#0f172a", edgecolor="none"))
    ax1.text(card1_x0 + card1_w / 2.0, ry_top - 2.5, "BẢNG CHI TIẾT (PHẦN 1/2)", ha="center", va="center", fontsize=6.0, fontweight="bold", color="#ffffff")
    ax1.text(card1_x0 + card1_w / 2.0, ry_top - 5.4, "MẶT BÍCH VÒM Ø840/850 & MÁY 2160 | BV-CT-MR-050A", ha="center", va="center", fontsize=4.0, color="#38bdf8")

    sec1 = [
        ("1. MẶT BÍCH VÒM & VỎ BỌC (1:20)", [
            ("Biên dạng", "Vòm Ø840 / Ø850, R420, R355, cao 1100"),
            ("Lỗ & cửa", "Cửa 200×250, tâm Ø50/Ø55/Ø65, 600"),
        ]),
        ("2. MÁY RANG 2160 & BÍCH GỐI (1:27 / 1:16)", [
            ("Cụm máy", "Dài 2160, rộng 650, cao 738, cuộn 950"),
            ("Phôi tấm", "1 tấm 8 li, 1 tấm 10 li, 1 tấm 20 li (CNC)"),
        ]),
    ]
    cy = ry_top - 8.6
    for st, rows in sec1:
        ax1.add_patch(Rectangle((card1_x0 + 1.2, cy - 2.7), card1_w - 2.4, 2.9, facecolor="#e2e8f0", edgecolor="none"))
        ax1.text(rx0, cy - 1.25, st, ha="left", va="center", fontsize=4.4, fontweight="bold", color="#0f172a")
        cy -= 3.8
        for lbl, val in rows:
            ax1.text(rx0, cy, f"• {lbl}:", ha="left", va="top", fontsize=4.2, fontweight="bold", color="#334155")
            ax1.text(rx0 + 17.0, cy, val, ha="left", va="top", fontsize=4.1, color="#0f172a")
            cy -= 3.7
        cy -= 0.9

    foot_h = 9.8
    ax1.plot([card1_x0, card1_x0 + card1_w], [card1_y0 + foot_h, card1_y0 + foot_h], color="#1e293b", linewidth=0.8)
    fdiv1 = card1_x0 + card1_w - 19.0
    ax1.plot([fdiv1, fdiv1], [card1_y0, card1_y0 + foot_h], color="#1e293b", linewidth=0.7)
    ax1.text(rx0, card1_y0 + foot_h * 0.66, "CAD-HST | A4 NGANG | 1:20–27", ha="left", va="center", fontsize=4.9, fontweight="bold", color="#0f172a")
    ax1.text(rx0, card1_y0 + foot_h * 0.27, "Phôi Tấm 6–20 Li (Phần 1/2)", ha="left", va="center", fontsize=4.1, color="#475569")
    ax1.text(fdiv1 + 9.5, card1_y0 + foot_h * 0.64, f"{page_idx:02d} / {total_pages:02d}", ha="center", va="center", fontsize=6.8, fontweight="bold", color="#0f172a")
    ax1.text(fdiv1 + 9.5, card1_y0 + foot_h * 0.24, "TRANG", ha="center", va="center", fontsize=4.1, color="#64748b")

    pdf.savefig(fig1)
    plt.close(fig1)

    # ===================== PAGE 63 (PART 2 / 2) =====================
    page_idx2 = page_idx + 1
    fig2 = plt.figure(figsize=(page_w_mm * MM_TO_INCH, page_h_mm * MM_TO_INCH), facecolor="white")
    ax2 = fig2.add_axes([0, 0, 1, 1], facecolor="none")
    ax2.set_xlim(0, page_w_mm)
    ax2.set_ylim(0, page_h_mm)
    ax2.axis("off")

    card2_w, card2_h = 76.0, 72.0
    card2_x0 = m_left + frame_w - card2_w - 1.0
    card2_y0 = m_bottom + 1.0
    ax2.add_patch(Rectangle((card2_x0, card2_y0), card2_w, card2_h, fill=False, edgecolor="#cbd5e1", linewidth=0.75))

    ax2.text(m_left + 1.5, m_bottom + frame_h - 0.5, "1. BÍCH TRÒN Ø720 & 2 BỘ BÍCH GỐI 6–20 LI (Tỷ lệ 1:18)", ha="left", va="top", fontsize=6.2, fontweight="bold", color="#0f172a")
    ax2.text(m_left + 94.0, m_bottom + frame_h - 0.5, "2. THANH DẦM 2050 & MA TRẬN 6 BÍCH VUÔNG 450 (Tỷ lệ 1:20)", ha="left", va="top", fontsize=6.2, fontweight="bold", color="#0f172a")
    ax2.text(m_left + 94.0, m_bottom + 75.0, "3. CỤM PHỄU VÁT 250 / 44° (Tỷ lệ 1:20)", ha="left", va="top", fontsize=6.0, fontweight="bold", color="#0f172a")

    # Part 2A: Left column — Ø720 + 2 sets of 6/10/15/20li bearing plates (X=[81200, 82350], Y=[-49850, -46350])
    sub_p2a, tight_p2a = slice_by_xy_box(data, 81200, 82350, -49850, -46350)
    ax_p2a = fig2.add_axes([
        (m_left + 1.0) / page_w_mm,
        (m_bottom + 2.0) / page_h_mm,
        90.0 / page_w_mm,
        190.0 / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_p2a, sub_p2a, tight_p2a, 90.0, 190.0, 18.0, font_boost=1.22, mask_text=True)

    # Part 2B: Top-Right — Bar 2050 + 6 square bearing flanges 450x350 (X=[82400, 86400], Y=[-48450, -46200])
    sub_p2b, tight_p2b = slice_by_xy_box(data, 82400, 86400, -48450, -46200)
    ax_p2b = fig2.add_axes([
        (m_left + 94.0) / page_w_mm,
        (m_bottom + 77.0) / page_h_mm,
        188.0 / page_w_mm,
        117.0 / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_p2b, sub_p2b, tight_p2b, 188.0, 117.0, 20.0, font_boost=1.22, mask_text=True)

    # Part 2C: Bottom-Middle — 2 Hoppers 250 / 44° (X=[82400, 85500], Y=[-49200, -48400])
    sub_p2c, tight_p2c = slice_by_xy_box(data, 82400, 85500, -49200, -48350)
    ax_p2c = fig2.add_axes([
        (m_left + 94.0) / page_w_mm,
        (m_bottom + 2.0) / page_h_mm,
        108.0 / page_w_mm,
        69.0 / page_h_mm,
    ], facecolor="white")
    draw_filtered_fixed_scale(ax_p2c, sub_p2c, tight_p2c, 108.0, 69.0, 20.0, font_boost=1.2, mask_text=True)

    # Detail Card 2
    rx2 = card2_x0 + 2.2
    ry2_top = card2_y0 + card2_h
    ax2.add_patch(Rectangle((card2_x0, ry2_top - 7.4), card2_w, 7.4, facecolor="#0f172a", edgecolor="none"))
    ax2.text(card2_x0 + card2_w / 2.0, ry2_top - 2.5, "BẢNG CHI TIẾT (PHẦN 2/2)", ha="center", va="center", fontsize=6.0, fontweight="bold", color="#ffffff")
    ax2.text(card2_x0 + card2_w / 2.0, ry2_top - 5.4, "PHÔI TẤM 6–20 LI & BÍCH Ø720 | BV-CT-MR-050B", ha="center", va="center", fontsize=4.0, color="#38bdf8")

    sec2 = [
        ("1. BÍCH TRÒN & GỐI TẤM 6–20 LI (1:18)", [
            ("Bích tròn", "Ø720 / Ø700 / Ø680, tâm Ø45 / Ø85"),
            ("Phôi tấm", "1 tấm 6, 10, 15, 20 li (Ø120–Ø196)"),
        ]),
        ("2. DẦM 2050 & MA TRẬN BÍCH 450 (1:20)", [
            ("Thanh dầm", "Dài 2050 / 1950 mm, rộng 315 mm"),
            ("Bích vuông", "450×350 / 312 / 375, lỗ Ø150/Ø274/Ø34"),
        ]),
    ]
    cy2 = ry2_top - 8.6
    for st, rows in sec2:
        ax2.add_patch(Rectangle((card2_x0 + 1.2, cy2 - 2.7), card2_w - 2.4, 2.9, facecolor="#e2e8f0", edgecolor="none"))
        ax2.text(rx2, cy2 - 1.25, st, ha="left", va="center", fontsize=4.4, fontweight="bold", color="#0f172a")
        cy2 -= 3.8
        for lbl, val in rows:
            ax2.text(rx2, cy2, f"• {lbl}:", ha="left", va="top", fontsize=4.2, fontweight="bold", color="#334155")
            ax2.text(rx2 + 17.0, cy2, val, ha="left", va="top", fontsize=4.1, color="#0f172a")
            cy2 -= 3.7
        cy2 -= 0.9

    ax2.plot([card2_x0, card2_x0 + card2_w], [card2_y0 + foot_h, card2_y0 + foot_h], color="#1e293b", linewidth=0.8)
    fdiv2 = card2_x0 + card2_w - 19.0
    ax2.plot([fdiv2, fdiv2], [card2_y0, card2_y0 + foot_h], color="#1e293b", linewidth=0.7)
    ax2.text(rx2, card2_y0 + foot_h * 0.66, "CAD-HST | A4 NGANG | 1:18 & 1:20", ha="left", va="center", fontsize=4.8, fontweight="bold", color="#0f172a")
    ax2.text(rx2, card2_y0 + foot_h * 0.27, "Phôi Tấm 6–20 Li (Phần 2/2)", ha="left", va="center", fontsize=4.1, color="#475569")
    ax2.text(fdiv2 + 9.5, card2_y0 + foot_h * 0.64, f"{page_idx2:02d} / {total_pages:02d}", ha="center", va="center", fontsize=6.8, fontweight="bold", color="#0f172a")
    ax2.text(fdiv2 + 9.5, card2_y0 + foot_h * 0.24, "TRANG", ha="center", va="center", fontsize=4.1, color="#64748b")

    pdf.savefig(fig2)
    plt.close(fig2)
    return 2, 2, 0


def render_page(pdf, slug, meta_entry, data, page_idx, total_pages, mask_text=False):
    if slug == "be-may-4-chan-va-cap-mat-bich-vanh-tron-minh-an":
        return render_page_65_landscape_custom(pdf, slug, meta_entry, data, page_idx, total_pages)
    if slug == "cum-dia-con-gom-hat-d2066-va-ong-hut-day-bon":
        return render_page_68_portrait_custom(pdf, slug, meta_entry, data, page_idx, total_pages)
    if slug == "chi-tiet-cua-va-ban-le-khoa-400mm":
        return render_page_69_portrait_custom(pdf, slug, meta_entry, data, page_idx, total_pages)
    if slug == "cum-may-rang-120kg-than-da-ban-sao-xa":
        return render_page_72_portrait_custom(pdf, slug, meta_entry, data, page_idx, total_pages)
    filtered, tight = filter_and_tight_bbox(data)
    cad_w = tight["maxX"] - tight["minX"]
    cad_h = tight["maxY"] - tight["minY"]

    is_landscape = cad_w >= cad_h
    page_w_mm = A4_LONG_MM if is_landscape else A4_SHORT_MM
    page_h_mm = A4_SHORT_MM if is_landscape else A4_LONG_MM

    fig = plt.figure(figsize=(page_w_mm * MM_TO_INCH, page_h_mm * MM_TO_INCH), facecolor="white")

    # Technical sheet margins (mm): Left 10mm (binding), Right/Top/Bottom 7mm
    m_left = 10.0
    m_right = 7.0
    m_top = 7.0
    m_bottom = 7.0
    title_h = 14.0  # Bottom title strip height in mm

    # Outer frame axes in page-mm coordinates
    ax_frame = fig.add_axes([0, 0, 1, 1], facecolor="none")
    ax_frame.set_xlim(0, page_w_mm)
    ax_frame.set_ylim(0, page_h_mm)
    ax_frame.axis("off")

    frame_w = page_w_mm - m_left - m_right
    frame_h = page_h_mm - m_top - m_bottom

    # Draw outer engineering border & title block (aligned to page orientation)
    ax_frame.add_patch(
        Rectangle(
            (m_left, m_bottom),
            frame_w,
            frame_h,
            fill=False,
            edgecolor="#1e293b",
            linewidth=1.1,
        )
    )
    # Divider between drawing area and bottom title block
    tb_top = m_bottom + title_h
    ax_frame.plot([m_left, m_left + frame_w], [tb_top, tb_top], color="#1e293b", linewidth=0.9)

    # Vertical dividers in title block: [Logo/Code | Drawing Name | File & Scale | Page]
    col1_x = m_left + 28.0
    col3_w = 24.0
    col2_w = 56.0 if is_landscape else 46.0
    col3_x = m_left + frame_w - col3_w
    col2_x = col3_x - col2_w

    for vx in (col1_x, col2_x, col3_x):
        ax_frame.plot([vx, vx], [m_bottom, tb_top], color="#1e293b", linewidth=0.7)

    # Drawing viewport box (mm)
    draw_x0 = m_left + 2.0
    draw_y0 = tb_top + 2.0
    draw_w_mm = frame_w - 4.0
    draw_h_mm = frame_h - title_h - 4.0

    # Title block text (always horizontal relative to page orientation: landscape -> horizontal, portrait -> portrait)
    orient_tag = "A4 NGANG" if is_landscape else "A4 DỌC"
    scale_str = nice_scale_label(cad_w, cad_h, draw_w_mm, draw_h_mm)
    name_str = meta_entry["name"]
    fname_str = meta_entry["filename"]

    # Truncate super-long drawing names gracefully so they never overflow title box
    max_name_chars = 78 if is_landscape else 48
    if len(name_str) > max_name_chars:
        name_str = name_str[: max_name_chars - 1].rstrip() + "…"
    max_fname_chars = 34 if is_landscape else 26
    if len(fname_str) > max_fname_chars:
        fname_str = fname_str[: max_fname_chars - 1].rstrip() + "…"

    ax_frame.text(
        m_left + 14.0,
        m_bottom + title_h * 0.63,
        "CAD-HST",
        ha="center",
        va="center",
        fontsize=8.5,
        fontweight="bold",
        color="#0f172a",
    )
    ax_frame.text(
        m_left + 14.0,
        m_bottom + title_h * 0.27,
        orient_tag,
        ha="center",
        va="center",
        fontsize=6.0,
        color="#475569",
    )

    ax_frame.text(
        col1_x + 2.5,
        m_bottom + title_h * 0.66,
        name_str,
        ha="left",
        va="center",
        fontsize=7.8 if is_landscape else 7.0,
        fontweight="bold",
        color="#0f172a",
    )
    ax_frame.text(
        col1_x + 2.5,
        m_bottom + title_h * 0.27,
        f"Phân loại: {meta_entry['category']}   |   Kích thước thực: {cad_w:.0f} × {cad_h:.0f} mm",
        ha="left",
        va="center",
        fontsize=5.8,
        color="#475569",
    )

    ax_frame.text(
        col2_x + 2.0,
        m_bottom + title_h * 0.66,
        fname_str,
        ha="left",
        va="center",
        fontsize=6.2,
        fontweight="bold",
        color="#0284c7",
    )
    ax_frame.text(
        col2_x + 2.0,
        m_bottom + title_h * 0.27,
        f"Tỷ lệ: {scale_str}",
        ha="left",
        va="center",
        fontsize=6.0,
        color="#334155",
    )

    ax_frame.text(
        col3_x + col3_w / 2.0,
        m_bottom + title_h * 0.64,
        f"{page_idx:02d} / {total_pages:02d}",
        ha="center",
        va="center",
        fontsize=8.5,
        fontweight="bold",
        color="#0f172a",
    )
    ax_frame.text(
        col3_x + col3_w / 2.0,
        m_bottom + title_h * 0.25,
        "TRANG",
        ha="center",
        va="center",
        fontsize=5.5,
        color="#64748b",
    )

    # Create clipped drawing axes inside the drawing viewport
    ax = fig.add_axes(
        [
            draw_x0 / page_w_mm,
            draw_y0 / page_h_mm,
            draw_w_mm / page_w_mm,
            draw_h_mm / page_h_mm,
        ],
        facecolor="white",
    )
    ax.set_aspect("equal", adjustable="box")
    ax.set_xlim(tight["minX"], tight["maxX"])
    ax.set_ylim(tight["minY"], tight["maxY"])
    ax.axis("off")

    # Compute mm-per-CAD-unit scale so text sizes match physical drawing scale nicely
    mm_per_cad = min(draw_w_mm / cad_w, draw_h_mm / cad_h)
    pt_per_mm = 72.0 / 25.4

    # 1. Red Centerlines (dashdot)
    if filtered["lines_red"]:
        lc_red = LineCollection(
            filtered["lines_red"],
            colors="#dc2626",
            linewidths=0.35,
            linestyles=(0, (6, 2, 1.2, 2)),
            zorder=1,
        )
        ax.add_collection(lc_red)
    for cx, cy, r in filtered["circles_red"]:
        ax.add_patch(
            Circle((cx, cy), r, fill=False, edgecolor="#dc2626", linewidth=0.35, linestyle="-.", zorder=1)
        )
    for cx, cy, r, sa, ea in filtered["arcs_red"]:
        ax.add_patch(
            Arc((cx, cy), 2 * r, 2 * r, angle=0, theta1=sa, theta2=ea, edgecolor="#dc2626", linewidth=0.35, linestyle="-.", zorder=1)
        )

    # 2. Primary Geometry (dark technical charcoal/black)
    if filtered["lines_white"]:
        lc_white = LineCollection(
            filtered["lines_white"],
            colors="#111827",
            linewidths=0.52,
            zorder=2,
        )
        ax.add_collection(lc_white)
    for cx, cy, r in filtered["circles_white"]:
        ax.add_patch(Circle((cx, cy), r, fill=False, edgecolor="#111827", linewidth=0.52, zorder=2))
    for cx, cy, r, sa, ea in filtered["arcs_white"]:
        ax.add_patch(
            Arc((cx, cy), 2 * r, 2 * r, angle=0, theta1=sa, theta2=ea, edgecolor="#111827", linewidth=0.52, zorder=2)
        )

    # 3. Cyan Dimensions (technical blue)
    if filtered["lines_cyan"]:
        lc_cyan = LineCollection(
            filtered["lines_cyan"],
            colors="#0284c7",
            linewidths=0.36,
            zorder=3,
        )
        ax.add_collection(lc_cyan)

    # 4. Texts (vector TrueType, scaled to CAD height, clamped to readable range)
    for item in filtered["texts"]:
        tx, ty, th, tstr, trot = float(item[0]), float(item[1]), float(item[2]), str(item[3]), float(item[4])
        halign = item[5] if len(item) > 5 else 0
        valign = item[6] if len(item) > 6 else 0
        color_type = item[7] if len(item) > 7 else 0

        tstr_clean = tstr.strip()
        if not tstr_clean:
            continue

        # Convert CAD text height (mm) to PDF points on A4, with sensible readable clamp
        fs_pt = th * mm_per_cad * pt_per_mm * 0.92
        fs_pt = max(2.8, min(14.0, fs_pt))

        ha = "center" if halign == 1 else ("right" if halign == 2 else "left")
        va = "center" if valign == 2 else ("top" if valign == 3 else ("bottom" if valign == 1 else "baseline"))
        color = "#0284c7" if color_type == 1 else ("#b45309" if color_type == 2 else "#111827")
        weight = "bold" if color_type == 2 else "normal"

        # Handle multi-space line breaks just like cad-viewer.html
        display_str = re.sub(r"\s{3,}", "\n", tstr_clean)

        text_kwargs = dict(
            fontsize=fs_pt,
            color=color,
            fontweight=weight,
            ha=ha,
            va=va,
            rotation=trot,
            rotation_mode="anchor",
            clip_on=True,
            zorder=4,
        )
        if mask_text:
            text_kwargs["bbox"] = dict(facecolor="white", edgecolor="none", pad=0.8)
        ax.text(tx, ty, display_str, **text_kwargs)

    pdf.savefig(fig)
    plt.close(fig)
    return is_landscape, cad_w, cad_h


def main():
    meta = load_metadata()
    targets = get_target_drawings()
    multi_page_slugs = {"chi-tiet-mat-bich-vom-phoi-tam-6-20li": 2}
    total = sum(multi_page_slugs.get(s, 1) for s, _ in targets)
    print(f"Exporting {total} pages to {OUT_PDF} ...")
    OUT_PDF.parent.mkdir(parents=True, exist_ok=True)

    landscape_cnt = 0
    portrait_cnt = 0

    with PdfPages(OUT_PDF) as pdf:
        d_info = pdf.infodict()
        d_info["Title"] = "CAD-HST - Toàn Bộ Bản Vẽ Con Kỹ Thuật (A4)"
        d_info["Author"] = "CAD-HST Ecosystem"
        d_info["Subject"] = "Hồ sơ bản vẽ kỹ thuật in màu khổ A4"

        page_idx = 1
        for slug, json_path in targets:
            with open(json_path, encoding="utf-8") as f:
                data = json.load(f)
            m_entry = meta.get(
                slug,
                {
                    "name": slug.replace("-", " ").title(),
                    "filename": slug.replace("-", "_") + ".dwg",
                    "category": "AutoCAD DWG",
                },
            )
            if slug == "chi-tiet-mat-bich-vom-phoi-tam-6-20li":
                n_pages, n_land, n_port = render_page_62_split_2pages(pdf, slug, m_entry, data, page_idx, total)
                landscape_cnt += n_land
                portrait_cnt += n_port
                page_idx += n_pages
            else:
                is_land, cw, ch = render_page(pdf, slug, m_entry, data, page_idx, total)
                if is_land:
                    landscape_cnt += 1
                else:
                    portrait_cnt += 1
                page_idx += 1
            if (page_idx - 1) % 10 == 0 or (page_idx - 1) == total:
                print(f"  [{page_idx - 1:02d}/{total}] done...")

    size_mb = OUT_PDF.stat().st_size / (1024 * 1024)
    print(f"DONE: {OUT_PDF}")
    print(f"Total pages: {total} (Landscape: {landscape_cnt}, Portrait: {portrait_cnt}), Size: {size_mb:.2f} MB")


if __name__ == "__main__":
    main()
