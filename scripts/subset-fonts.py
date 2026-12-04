#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.11"
# dependencies = ["fonttools>=4.55.0", "brotli>=1.1.0"]
# ///
"""
Manual web-font subsetting & instancing script for fuad.work.

Generates committed static WOFF2 subsets under public/fonts/ and matching
@font-face declarations in app/assets/css/fonts.css. Not wired into the Nuxt
build — run by hand via:

    uv run scripts/subset-fonts.py

When to rerun this script:
  - Content or UI adds characters outside Latin-1 / Latin Extended-A + the core
    punctuation set (e.g., Cyrillic, Greek, or new math/arrow symbols that
    should render in Inter / Fuad Mono instead of system fallback).
  - A character currently in `ext` starts appearing on most pages and should
    move into `core` to avoid triggering an extended download on every visit.
  - Stylesheets or components introduce a new Inter weight (other than 500),
    font-style: italic, a new mono weight (other than 500), `hyphens: auto`
    (which synthesizes U+2010), or a previously stripped OpenType feature
    (e.g. ss01, zero, frac).
  - Upgrading upstream Inter or IBM Plex Mono source versions.
"""

from __future__ import annotations

import base64
import hashlib
import io
import sys
import urllib.request
from dataclasses import dataclass
from pathlib import Path

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

REPO_ROOT = Path(__file__).resolve().parent.parent
CACHE_DIR = REPO_ROOT / ".cache" / "fonts"
OUT_FONT_DIR = REPO_ROOT / "public" / "fonts"
OUT_CSS_PATH = REPO_ROOT / "app" / "assets" / "css" / "fonts.css"

# Exact upstream master TTFs matching the live Google Fonts versions:
#   - Inter v4.001 (git-66647c0bb), SIL OFL 1.1, no Reserved Font Name
#   - IBM Plex Mono Medium v2.3, SIL OFL 1.1, Reserved Font Name "Plex"
UPSTREAM_SOURCES = {
    "inter": {
        "filename": "Inter-opsz-wght.ttf",
        "url": "https://raw.githubusercontent.com/google/fonts/main/ofl/inter/Inter%5Bopsz%2Cwght%5D.ttf",
        "sha256": "29160a80ff49ddcab2c97711247e08b1fab27a484a329ce8b813d820dc559031",
    },
    "mono": {
        "filename": "IBMPlexMono-Medium.ttf",
        "url": "https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexmono/IBMPlexMono-Medium.ttf",
        "sha256": "a9b4c49bb299e05b5f6c481e7fb5e78943d2793249a0c8874ab574a2d1ea6755",
    },
}

ASCII_PRINTABLE = set(range(0x0020, 0x007F))
LATIN_1_AND_EXT_A = set(range(0x00A0, 0x0180))
COMMON_PUNCTUATION = {
    0x00A0,  # NO-BREAK SPACE
    0x2013,  # EN DASH –
    0x2014,  # EM DASH —
    0x2018,  # LEFT SINGLE QUOTATION MARK ‘
    0x2019,  # RIGHT SINGLE QUOTATION MARK ’
    0x201C,  # LEFT DOUBLE QUOTATION MARK “
    0x201D,  # RIGHT DOUBLE QUOTATION MARK ”
    0x2026,  # HORIZONTAL ELLIPSIS …
}

# Site-wide footer / homepage symbols that appear in PageShell or Experience so
# standard pages never trigger the extended file.
# Note: U+2190 (←), U+2192 (→), and U+2197 (↗) are intentionally excluded
# because Google Fonts' Inter subsets omit them and they render in system UI.
INTER_SITE_SYMBOLS = {
    0x00A9,  # COPYRIGHT SIGN © (PageShell footer)
    0x00B7,  # MIDDLE DOT · (PageShell footer, metadata separators)
    0x00D7,  # MULTIPLICATION SIGN × (Experience: 2.5×)
    0x2212,  # MINUS SIGN − (Experience: −60%)
}

INTER_CORE_CPS = ASCII_PRINTABLE | COMMON_PUNCTUATION | INTER_SITE_SYMBOLS
INTER_EXT_CPS = LATIN_1_AND_EXT_A - INTER_CORE_CPS

MONO_CORE_CPS = ASCII_PRINTABLE | COMMON_PUNCTUATION
MONO_EXT_CPS = (LATIN_1_AND_EXT_A | {0x2212}) - MONO_CORE_CPS

# OpenType features in use:
#   Inter: kern, liga, calt (from html font-feature-settings), tnum (tabular-nums),
#          plus ccmp, locl, mark, mkmk for accurate Latin-1 / Latin Extended-A shaping.
#   Mono:  ccmp, mark only (IBM Plex Mono has no kern/liga/calt/tnum tables).
INTER_FEATURES = ["kern", "liga", "calt", "tnum", "ccmp", "locl", "mark", "mkmk"]
MONO_FEATURES = ["ccmp", "mark"]

# OFL 1.1 requires renaming IBM Plex Mono because "Plex" is a Reserved Font Name.
MONO_RENAMED_FAMILY = "Fuad Mono"
MONO_NAME_OVERRIDES = {
    1: f"{MONO_RENAMED_FAMILY} Medium",
    2: "Regular",
    3: "2.3;FUAD;FuadMono-Medium",
    4: f"{MONO_RENAMED_FAMILY} Medium",
    6: "FuadMono-Medium",
    16: MONO_RENAMED_FAMILY,
    17: "Medium",
}


# Reference Latin sample and invariant average advance widths (advance / upem)
# for system Arial and Courier New so metric-matched fallback @font-face rules
# can be computed deterministically from the generated WOFF2 files on any host.
FALLBACK_WIDTH_SAMPLE = (
    "Serhii Resnianskyi Software engineer 7+ years shipping fast web interfaces and full-stack "
    "systems across React, Vue, and TypeScript. Based in Chernihiv, Ukraine open to full-time "
    "remote or hybrid roles. Open CV (PDF) serhii.resnyanskyi@gmail.com GitHub LinkedIn Telegram "
    "etaoinshrdlcumwfgypbvkjxqz ETAOINSHRDLCUMWFGYPBVKJXQZ 0123456789"
)
ARIAL_AVG_WIDTH = 0.4766135144589552
COURIER_NEW_AVG_WIDTH = 0.60009765625


@dataclass(frozen=True)
class FallbackMetrics:
    css_family: str
    local_name: str
    size_adjust_pct: float
    ascent_override_pct: float
    descent_override_pct: float
    line_gap_override_pct: float


@dataclass(frozen=True)
class SubsetOutput:
    css_family: str
    filename: str
    role: str  # "core" or "ext"
    bytes_size: int
    glyph_count: int
    cmap: frozenset[int]
    unicode_range: str
    axes: dict[str, tuple[float, float, float]]
    gsub_features: list[str]
    gpos_features: list[str]
    inline_data: bytes | None = None


def fetch_source(key: str) -> Path:
    spec = UPSTREAM_SOURCES[key]
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    dest = CACHE_DIR / spec["filename"]

    if not dest.exists():
        print(f"Downloading {spec['filename']} from upstream google/fonts...")
        req = urllib.request.Request(
            spec["url"], headers={"User-Agent": "fuad.work-font-subsetter/1.0"}
        )
        data = urllib.request.urlopen(req).read()
        dest.write_bytes(data)

    digest = hashlib.sha256(dest.read_bytes()).hexdigest()
    if digest != spec["sha256"]:
        raise RuntimeError(
            f"SHA-256 mismatch for {dest}:\n  expected {spec['sha256']}\n  got      {digest}"
        )
    return dest


def format_unicode_range(codepoints: set[int] | frozenset[int]) -> str:
    """Format an exact CSS unicode-range string from sorted integer codepoints."""
    ordered = sorted(codepoints)
    if not ordered:
        raise ValueError("Cannot build unicode-range from empty codepoint set")

    ranges: list[tuple[int, int]] = []
    start = prev = ordered[0]
    for cp in ordered[1:]:
        if cp == prev + 1:
            prev = cp
        else:
            ranges.append((start, prev))
            start = prev = cp
    ranges.append((start, prev))

    parts = []
    for lo, hi in ranges:
        if lo == hi:
            parts.append(f"U+{lo:04X}")
        else:
            parts.append(f"U+{lo:04X}-{hi:04X}")
    return ", ".join(parts)


def rename_font_for_ofl(font: TTFont, overrides: dict[int, str], forbidden_substring: str) -> None:
    """Rewrite name records in-place to remove OFL Reserved Font Names."""
    name_table = font["name"]
    # Keep copyright (0), version (5), license URL (14), and rebuild all naming IDs cleanly
    preserved = [
        rec
        for rec in name_table.names
        if rec.nameID in (0, 5, 14) and rec.platformID == 3 and rec.langID == 0x0409
    ]
    name_table.names = preserved

    for name_id, value in overrides.items():
        name_table.setName(value, name_id, 3, 1, 0x0409)

    for rec in name_table.names:
        text = rec.toUnicode()
        if forbidden_substring.lower() in text.lower():
            raise AssertionError(
                f"Forbidden RFN {forbidden_substring!r} still present in nameID {rec.nameID}: {text!r}"
            )


def prune_empty_ot_tables(font: TTFont) -> None:
    """Drop empty GSUB/GPOS (and orphaned GDEF) tables after subsetting."""
    for tag in ("GSUB", "GPOS"):
        if tag in font:
            ll = font[tag].table.LookupList
            if ll is None or not ll.Lookup:
                del font[tag]
    if "GSUB" not in font and "GPOS" not in font and "GDEF" in font:
        del font["GDEF"]


def build_subset(
    *,
    source_path: Path,
    out_filename: str,
    css_family: str,
    role: str,
    unicodes: set[int],
    features: list[str],
    pin_wght: int | None = None,
    rename_overrides: dict[int, str] | None = None,
    forbidden_rfn: str | None = None,
    inline_in_css: bool = False,
) -> SubsetOutput:
    source_font = TTFont(source_path)
    source_metrics = (
        source_font["head"].unitsPerEm,
        source_font["hhea"].ascent,
        source_font["hhea"].descent,
        source_font["hhea"].lineGap,
        source_font["OS/2"].sTypoAscender,
        source_font["OS/2"].sTypoDescender,
        source_font["OS/2"].sTypoLineGap,
        source_font["OS/2"].usWinAscent,
        source_font["OS/2"].usWinDescent,
    )
    source_cmap = set((source_font.getBestCmap() or {}).keys())

    font = TTFont(source_path)
    opts = Options()
    opts.layout_features = list(features)
    opts.hinting = False
    opts.desubroutinize = True
    opts.name_IDs = [0, 1, 2, 3, 4, 5, 6, 14, 16, 17]
    opts.name_legacy = False
    opts.name_languages = [0x0409]
    opts.drop_tables += ["DSIG", "meta"]

    # Subset BEFORE instancing to avoid fontTools gvar KeyError on zero-outline
    # glyphs (such as uni00A0.tf) when instancing runs before subsetting.
    subsetter = Subsetter(options=opts)
    subsetter.populate(unicodes=sorted(unicodes))
    subsetter.subset(font)

    if pin_wght is not None:
        font = instancer.instantiateVariableFont(font, {"wght": pin_wght}, inplace=False)

    if rename_overrides is not None:
        assert forbidden_rfn is not None
        rename_font_for_ofl(font, rename_overrides, forbidden_rfn)

    prune_empty_ot_tables(font)

    OUT_FONT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_FONT_DIR / out_filename
    font.flavor = "woff2"
    buf = io.BytesIO()
    font.save(buf)
    data = buf.getvalue()
    if inline_in_css:
        if out_path.exists():
            out_path.unlink()
    else:
        out_path.write_bytes(data)

    # Re-open from the serialized WOFF2 bytes and run thorough sanity assertions
    check = TTFont(io.BytesIO(data if inline_in_css else out_path.read_bytes()))
    actual_cmap = frozenset((check.getBestCmap() or {}).keys())
    expected_cmap = frozenset(unicodes & source_cmap)
    if actual_cmap != expected_cmap:
        missing = sorted(expected_cmap - actual_cmap)
        extra = sorted(actual_cmap - expected_cmap)
        raise AssertionError(
            f"{out_filename}: cmap mismatch! missing={missing[:10]}, extra={extra[:10]}"
        )

    assert check["OS/2"].usWeightClass == 500, (
        f"{out_filename}: expected usWeightClass=500, got {check['OS/2'].usWeightClass}"
    )

    check_metrics = (
        check["head"].unitsPerEm,
        check["hhea"].ascent,
        check["hhea"].descent,
        check["hhea"].lineGap,
        check["OS/2"].sTypoAscender,
        check["OS/2"].sTypoDescender,
        check["OS/2"].sTypoLineGap,
        check["OS/2"].usWinAscent,
        check["OS/2"].usWinDescent,
    )
    assert check_metrics == source_metrics, (
        f"{out_filename}: vertical metrics drifted! {check_metrics} != {source_metrics}"
    )

    # Confirm all hinting tables and glyf bytecode programs were stripped
    for hint_tbl in ("fpgm", "prep", "cvt ", "hdmx", "LTSH", "VDMX"):
        assert hint_tbl not in check, f"{out_filename}: unexpected hinting table {hint_tbl}"
    if "glyf" in check:
        for gname in check.getGlyphOrder():
            glyph = check["glyf"][gname]
            if hasattr(glyph, "program") and glyph.program and len(glyph.program.getBytecode()) > 0:
                raise AssertionError(f"{out_filename}: glyph {gname} still has TrueType hints")

    axes = (
        {a.axisTag: (a.minValue, a.defaultValue, a.maxValue) for a in check["fvar"].axes}
        if "fvar" in check
        else {}
    )
    if pin_wght is not None:
        assert axes == {"opsz": (14.0, 14.0, 32.0)}, (
            f"{out_filename}: unexpected fvar axes {axes}"
        )
    else:
        assert axes == {}, f"{out_filename}: static font should have no fvar axes, got {axes}"
        assert check["post"].isFixedPitch == 1, f"{out_filename}: post.isFixedPitch != 1"
        widths = {check["hmtx"][g][0] for g in check.getGlyphOrder() if g != ".notdef"}
        assert widths <= {0, 600} and 600 in widths, (
            f"{out_filename}: unexpected monospace advance widths: {widths}"
        )

    if forbidden_rfn:
        for rec in check["name"].names:
            text = rec.toUnicode()
            assert forbidden_rfn.lower() not in text.lower(), (
                f"{out_filename}: RFN {forbidden_rfn!r} leaked into nameID {rec.nameID}: {text!r}"
            )

    gsub = (
        sorted({r.FeatureTag for r in check["GSUB"].table.FeatureList.FeatureRecord})
        if "GSUB" in check and check["GSUB"].table.FeatureList
        else []
    )
    gpos = (
        sorted({r.FeatureTag for r in check["GPOS"].table.FeatureList.FeatureRecord})
        if "GPOS" in check and check["GPOS"].table.FeatureList
        else []
    )

    return SubsetOutput(
        css_family=css_family,
        filename=out_filename,
        role=role,
        bytes_size=len(data),
        glyph_count=len(check.getGlyphOrder()),
        cmap=actual_cmap,
        unicode_range=format_unicode_range(actual_cmap),
        axes=axes,
        gsub_features=gsub,
        gpos_features=gpos,
        inline_data=data if inline_in_css else None,
    )


def format_css_unicode_range(unicode_range: str, max_width: int = 100) -> list[str]:
    """Format a CSS unicode-range declaration to match oxfmt's 100-col wrapping."""
    single_line = f"  unicode-range: {unicode_range};"
    if len(single_line) <= max_width:
        return [single_line]

    tokens = [tok.strip() for tok in unicode_range.split(",")]
    out_lines = ["  unicode-range:"]
    current = "   "
    for idx, tok in enumerate(tokens):
        suffix = ";" if idx == len(tokens) - 1 else ","
        piece = f" {tok}{suffix}"
        if len(current) + len(piece) > max_width and current.strip():
            out_lines.append(current)
            current = f"    {tok}{suffix}"
        else:
            current += piece
    if current.strip():
        out_lines.append(current)
    return out_lines


def compute_fallback_metrics(
    woff2_source: Path | bytes, css_family: str, local_name: str, local_avg_width: float
) -> FallbackMetrics:
    """Compute size-adjust and vertical overrides so the fallback matches layout metrics."""
    font = (
        TTFont(io.BytesIO(woff2_source)) if isinstance(woff2_source, bytes) else TTFont(woff2_source)
    )
    cmap = font.getBestCmap() or {}
    upem = font["head"].unitsPerEm
    hmtx = font["hmtx"]
    widths = [hmtx[cmap[ord(ch)]][0] / upem for ch in FALLBACK_WIDTH_SAMPLE if ord(ch) in cmap]
    web_avg = sum(widths) / len(widths)
    size_adjust = web_avg / local_avg_width
    ascent = (font["hhea"].ascent / upem) / size_adjust
    descent = (abs(font["hhea"].descent) / upem) / size_adjust
    line_gap = (font["hhea"].lineGap / upem) / size_adjust
    return FallbackMetrics(
        css_family=css_family,
        local_name=local_name,
        size_adjust_pct=size_adjust * 100.0,
        ascent_override_pct=ascent * 100.0,
        descent_override_pct=descent * 100.0,
        line_gap_override_pct=line_gap * 100.0,
    )


def format_pct(value: float) -> str:
    formatted = f"{value:.2f}".rstrip("0").rstrip(".")
    return f"{formatted}%"


def write_fonts_css(outputs: list[SubsetOutput], fallbacks: list[FallbackMetrics]) -> None:
    lines = [
        "/* Generated by scripts/subset-fonts.py — run `uv run scripts/subset-fonts.py` to regenerate. */",
        "",
    ]
    for out in outputs:
        if out.inline_data is not None:
            b64 = base64.b64encode(out.inline_data).decode("ascii")
            src_line = f"  src: url('data:font/woff2;base64,{b64}') format('woff2');"
            # Inlined bytes live in RAM with 0ms network wait; `block` covers the ~1-3ms
            # WOFF2/OTS decode so frame 1 always paints directly in Inter with 0 FOUT.
            font_display = "block"
            note = f"{out.bytes_size:,} bytes, inlined"
        else:
            src_line = f"  src: url('/fonts/{out.filename}') format('woff2');"
            font_display = "fallback"
            note = f"{out.bytes_size:,} bytes"
        lines.append(f"/* {out.css_family} ({out.role}) — {note} */")
        lines.append("@font-face {")
        lines.append(f"  font-family: '{out.css_family}';")
        lines.append("  font-style: normal;")
        lines.append("  font-weight: 500;")
        lines.append(f"  font-display: {font_display};")
        lines.append(src_line)
        lines.extend(format_css_unicode_range(out.unicode_range))
        lines.append("}")
        lines.append("")

    # Metric-matched fallback faces live under separate family names listed AFTER
    # the real families in --font-sans / --font-mono — never between ext and core.
    for idx, fb in enumerate(fallbacks):
        lines.append(f"/* Metric-matched fallback for {fb.css_family.removesuffix(' Fallback')} */")
        lines.append("@font-face {")
        lines.append(f"  font-family: '{fb.css_family}';")
        lines.append("  font-style: normal;")
        lines.append("  font-weight: 500;")
        lines.append(f"  src: local('{fb.local_name}');")
        lines.append(f"  size-adjust: {format_pct(fb.size_adjust_pct)};")
        lines.append(f"  ascent-override: {format_pct(fb.ascent_override_pct)};")
        lines.append(f"  descent-override: {format_pct(fb.descent_override_pct)};")
        lines.append(f"  line-gap-override: {format_pct(fb.line_gap_override_pct)};")
        lines.append("}")
        if idx < len(fallbacks) - 1:
            lines.append("")
    lines.append("")
    OUT_CSS_PATH.write_text("\n".join(lines), encoding="utf-8")


def main() -> int:
    inter_src = fetch_source("inter")
    mono_src = fetch_source("mono")

    # Declare extended before core per family (strictly disjoint unicode-ranges,
    # zero fallback face between them).
    inter_ext = build_subset(
        source_path=inter_src,
        out_filename="inter-ext.woff2",
        css_family="Inter",
        role="ext",
        unicodes=INTER_EXT_CPS,
        features=INTER_FEATURES,
        pin_wght=500,
    )
    inter_core = build_subset(
        source_path=inter_src,
        out_filename="inter-core.woff2",
        css_family="Inter",
        role="core",
        unicodes=INTER_CORE_CPS,
        features=INTER_FEATURES,
        pin_wght=500,
        inline_in_css=True,
    )
    mono_ext = build_subset(
        source_path=mono_src,
        out_filename="mono-ext.woff2",
        css_family=MONO_RENAMED_FAMILY,
        role="ext",
        unicodes=MONO_EXT_CPS,
        features=MONO_FEATURES,
        pin_wght=None,
        rename_overrides=MONO_NAME_OVERRIDES,
        forbidden_rfn="Plex",
    )
    mono_core = build_subset(
        source_path=mono_src,
        out_filename="mono-core.woff2",
        css_family=MONO_RENAMED_FAMILY,
        role="core",
        unicodes=MONO_CORE_CPS,
        features=MONO_FEATURES,
        pin_wght=None,
        rename_overrides=MONO_NAME_OVERRIDES,
        forbidden_rfn="Plex",
    )

    # Disjointness assertions between core and extended faces
    assert inter_core.cmap.isdisjoint(inter_ext.cmap), "Inter core & ext cmaps overlap!"
    assert mono_core.cmap.isdisjoint(mono_ext.cmap), "Mono core & ext cmaps overlap!"

    outputs = [inter_ext, inter_core, mono_ext, mono_core]
    assert inter_core.inline_data is not None
    fallbacks = [
        compute_fallback_metrics(
            inter_core.inline_data, "Inter Fallback", "Arial", ARIAL_AVG_WIDTH
        ),
        compute_fallback_metrics(
            OUT_FONT_DIR / mono_core.filename,
            f"{MONO_RENAMED_FAMILY} Fallback",
            "Courier New",
            COURIER_NEW_AVG_WIDTH,
        ),
    ]
    write_fonts_css(outputs, fallbacks)

    print("\nGenerated font subsets:")
    for out in outputs:
        axes_str = (
            ", ".join(f"{k}:{v[0]:g}..{v[2]:g}" for k, v in out.axes.items())
            if out.axes
            else "static"
        )
        print(
            f"  {out.filename:18s} | {out.bytes_size:6,d} B | glyphs={out.glyph_count:3d} | "
            f"cmap={len(out.cmap):3d} | axes={axes_str:12s} | "
            f"GSUB={out.gsub_features} GPOS={out.gpos_features}"
        )
    print(f"\nWrote {OUT_CSS_PATH.relative_to(REPO_ROOT)} ({OUT_CSS_PATH.stat().st_size:,d} B)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
