#!/usr/bin/env python3
"""Validate deck structure and traceability against the local Wiki."""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DECK = ROOT / "deck-src"


def load(name: str):
    with (DECK / name).open(encoding="utf-8") as file:
        return json.load(file)


def fail(errors: list[str], message: str) -> None:
    errors.append(message)


def main() -> int:
    config = load("deck-config.json")
    outline = load("outline.json")
    slides_data = load("slides.json")
    source_map = load("source-map.json")
    errors: list[str] = []

    slides = slides_data.get("slides", [])
    outline_slides = outline.get("slides", [])
    map_slides = source_map.get("slides", [])
    slide_ids = [slide.get("id") for slide in slides]
    outline_ids = [slide.get("id") for slide in outline_slides]
    map_by_id = {slide.get("slide_id"): slide for slide in map_slides}

    if len(slides) > config.get("slide_limit", 0):
        fail(errors, "slides.json exceeds deck-config.json slide_limit")
    if len(set(slide_ids)) != len(slide_ids) or any(not item for item in slide_ids):
        fail(errors, "slides.json must contain unique, non-empty slide IDs")
    if slide_ids != outline_ids:
        fail(errors, "outline.json slide IDs must match slides.json in the same order")
    if set(map_by_id) != set(slide_ids):
        fail(errors, "source-map.json must contain exactly one entry for every slide")

    for path in config.get("wiki_scope", []):
        if not (ROOT / path).is_file():
            fail(errors, f"wiki_scope path does not exist: {path}")

    for section in source_map.get("initial_sections", []):
        if not section.get("section"):
            fail(errors, "initial_sections has an entry without a section name")
        if not section.get("sources"):
            fail(errors, f"initial section has no Wiki source: {section.get('section', '')}")
        for source in section.get("sources", []):
            if not (ROOT / source).is_file():
                fail(errors, f"initial section references missing Wiki file: {source}")

    for slide in slides:
        slide_id = slide["id"]
        claims = map_by_id.get(slide_id, {}).get("claims", [])
        slide_sources = set(slide.get("sources", []))
        if slide_id != "slide-01" and not claims:
            fail(errors, f"{slide_id} needs at least one traceable core claim")
        for claim in claims:
            if not claim.get("text"):
                fail(errors, f"{slide_id} has a claim without text")
            sources = claim.get("sources", [])
            if not sources:
                fail(errors, f"{slide_id} claim has no Wiki source: {claim.get('text', '')}")
            for source in sources:
                source_path = ROOT / source
                if not source_path.is_file():
                    fail(errors, f"{slide_id} references missing Wiki file: {source}")
                elif not source.startswith(("vault/concepts/", "vault/sources/")):
                    fail(errors, f"{slide_id} source is outside allowed Wiki paths: {source}")
                elif source not in slide_sources:
                    fail(errors, f"{slide_id} claim source is absent from the slide source list: {source}")

    if errors:
        print("Deck validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1
    print(f"Deck validation passed: {len(slides)} slides; A1/A2 structure and Wiki paths are valid.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
