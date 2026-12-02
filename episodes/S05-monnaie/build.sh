#!/bin/bash
# assemble scenes.js: shared library (up to S04, i.e. episodes up to 40 + the S01..S04 sections) + « Mises en situation » episode 5 section + SCENES
cd "$(dirname "$0")"
N=$(grep -n '^// ---------- « Mises en situation » episode 4 scenes' ../S04-mensonge/scenes.js | cut -d: -f1)
{ echo "// Mises en situation, épisode 5 — rendre la monnaie (« Dix euros de trop »). Qur'an, Al-Baqara 188; Jami' at-Tirmidhi 2518."
  echo "// Shared library carried over from S04 (episodes up to 40 + S01's to S04's sets and people), then this episode's section at the end."
  sed -n "3,$((N - 1))p" ../S04-mensonge/scenes.js; cat s05_lib.js s05_scenes.js; } > scenes.js
