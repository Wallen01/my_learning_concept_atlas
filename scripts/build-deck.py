#!/usr/bin/env python3
"""Build browser-ready deck data from the validated source files."""

from __future__ import annotations

import json
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "deck-src"
OUTPUT = ROOT / "website" / "deck" / "deck.json"


def load(name: str):
    with (SOURCE / name).open(encoding="utf-8") as file:
        return json.load(file)


def main() -> None:
    config = load("deck-config.json")
    slides = load("slides.json")["slides"]
    source_map = load("source-map.json")["slides"]
    claims_by_slide = {entry["slide_id"]: entry["claims"] for entry in source_map}
    for slide in slides:
        slide["claims"] = claims_by_slide[slide["id"]]

    output = {
        "meta": {
            "title": config["title"],
            "subtitle": config["subtitle"],
            "audience": config["audience"],
            "cover_fields": config["cover_fields"],
            "built_on": str(date.today())
        },
        "slides": slides
    }
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT.open("w", encoding="utf-8") as file:
        json.dump(output, file, ensure_ascii=False, indent=2)
        file.write("\n")
    print(f"Built {OUTPUT.relative_to(ROOT)} with {len(slides)} slides.")


if __name__ == "__main__":
    main()
