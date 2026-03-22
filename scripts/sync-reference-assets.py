#!/usr/bin/env python3
from __future__ import annotations

import json
import shutil
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "reference" / "bvo_assets"
DESTINATION = ROOT / "public" / "assets" / "bianca"
MANIFEST = SOURCE / "reports" / "asset_manifest.json"


def get_tracked_files() -> list[Path]:
    if not MANIFEST.exists():
        raise SystemExit(f"Missing asset manifest: {MANIFEST}")

    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    asset_paths = {Path(asset["local_path"]) for asset in manifest.get("assets", [])}
    report_paths = {
        path.relative_to(SOURCE)
        for path in (SOURCE / "reports").rglob("*")
        if path.is_file()
    }

    tracked = sorted(asset_paths | report_paths)

    for relative in tracked:
        if not (SOURCE / relative).exists():
            raise SystemExit(f"Manifest entry is missing on disk: {SOURCE / relative}")

    return tracked


def main() -> int:
    if not SOURCE.exists():
        raise SystemExit(f"Missing source directory: {SOURCE}")

    DESTINATION.mkdir(parents=True, exist_ok=True)

    copied = 0
    for relative in get_tracked_files():
        path = SOURCE / relative
        target = DESTINATION / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, target)
        copied += 1

    print(f"Copied {copied} tracked file(s) from {SOURCE} to {DESTINATION}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
