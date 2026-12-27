#!/usr/bin/env python3
"""Deterministic public XPI builder for the exact Modernbird source tag."""
import argparse
import hashlib
import json
import pathlib
import zipfile

RUNTIME = (
    "background.js", "calendar-item-author.css", "experiment.js", "logos.js",
    "manifest.json", "mime.js", "modernbird.svg", "notification.css",
    "options.css", "options.html", "options.js", "schema.json", "theme.css",
)
NOTICES = ("LICENSE", "LICENSING.md", "THIRD-PARTY-NOTICES.md")
root = pathlib.Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("--output", type=pathlib.Path, required=True)
arg = parser.parse_args()
out = arg.output.resolve()
if out.exists():
    parser.error("Refusing to overwrite an existing file.")
entries = [(name, root / "source" / name) for name in RUNTIME]
entries += [(name, root / name) for name in NOTICES]
if any(not p.is_file() or p.is_symlink() for _, p in entries):
    parser.error("Allowlist incomplete or contains a symlink.")
if (root / "source").is_symlink():
    parser.error("Source directory must not be a symlink.")
if {p.name for p in (root / "source").iterdir()} != set(RUNTIME):
    parser.error("Unexpected runtime directory members.")
manifest = json.loads((root / "source" / "manifest.json").read_text(encoding="utf-8"))
if manifest["manifest_version"] != 2:
    parser.error("Unexpected manifest format.")
out.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(out, "x", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for name, file in entries:
        info = zipfile.ZipInfo(name, (1980, 1, 1, 0, 0, 0))
        info.external_attr = 0o100644 << 16
        info.compress_type = zipfile.ZIP_DEFLATED
        z.writestr(info, file.read_bytes(), compresslevel=9)
with zipfile.ZipFile(out) as z:
    if tuple(z.namelist()) != tuple(name for name, _ in entries) or z.testzip() is not None:
        raise RuntimeError("XPI membership or CRC mismatch.")
    if any(z.read(name) != p.read_bytes() for name, p in entries):
        raise RuntimeError("Packaged source byte mismatch.")
print(manifest["version"], hashlib.sha256(out.read_bytes()).hexdigest(), out.name)
