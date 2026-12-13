#!/usr/bin/env python3
"""Idempotent AYLA -> AYLA OPS migration patch.

Preserves all source missions, actors, music and gameplay. Adds a guarded
Babylon.js operations-hall replacement that activates only with a real,
locally stored and licensed Police Station GLB model.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

def replace_once(path, old, new):
    p = ROOT / path
    s = p.read_text(encoding="utf-8")
    if new in s:
        return
    if old not in s:
        raise RuntimeError("Expected AYLA integration point not found: " + path + " / " + old[:60])
    p.write_text(s.replace(old, new, 1), encoding="utf-8")

def main():
    index = ROOT / "index.html"
    game = ROOT / "game.js"
    if not index.exists() or not game.exists():
        raise RuntimeError("Source game not present; clone AYLA before patching.")
    replace_once(
        "index.html",
        '<script src="game.js?v=6.4.4"></script>',
        '<script src="ops/police-station-ops.js?v=0.1.0"></script>\n  <script src="game.js?v=6.4.4"></script>'
    )
    replace_once(
        "game.js",
        'const historic=window.AYLAVintageV9.install(B,scene);',
        'const historic=window.AYLAVintageV9.install(B,scene);\n    // AYLA OPS: activate only when the licensed local GLB is present and validated.\n    window.AYLAPoliceStationOps?.install(B,scene,{room,historic});'
    )
    # Preserve every original asset and existing behavior when GLB is absent.
    # Navigation and exact station points must be verified against the GLB geometry.
    print("AYLA OPS patch inserted; original scenes, interactions and missions retained.")

if __name__ == "__main__":
    main()
