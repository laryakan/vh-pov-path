#!/usr/bin/env python3
"""Replace one preset path with an explicit, connected local JSON route."""

import argparse
import json
import re
from pathlib import Path

from inspect_preset import load_catalog


ROOT = Path(__file__).resolve().parents[1]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("preset", help="Preset ID in presets/catalog.js")
    parser.add_argument("route", type=Path, help="JSON array of {id, description, mastery?}")
    parser.add_argument("--kind", choices=("passive", "asc"), default="passive")
    args = parser.parse_args()
    try:
        entries = json.loads(args.route.read_text(encoding="utf-8"))
        if not isinstance(entries, list) or not entries:
            raise ValueError("Route must be a non-empty JSON array")
        catalog_path = ROOT / "presets/catalog.js"
        presets = load_catalog(catalog_path)
        matches = [preset for preset in presets if preset.get("id") == args.preset]
        if len(matches) != 1:
            raise ValueError(f"Preset ID not found or duplicated: {args.preset}")
        matches[0]["paths"][args.kind] = entries
        catalog_path.write_text(
            "const PRESETS = " + json.dumps(presets, ensure_ascii=False, indent=2) + ";\n",
            encoding="utf-8",
        )
    except (OSError, ValueError, TypeError, KeyError, json.JSONDecodeError) as exc:
        print(exc)
        return 1
    print(f"Updated {args.preset} {args.kind}: {len(entries)} entries")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
