#!/bin/bash
# assemble scenes.js: shared library (up to S02, i.e. episodes up to 40 + the S01 and S02 sections) + « Mises en situation » episode 3 section + SCENES
cd "$(dirname "$0")"
N=$(grep -n '^// ---------- « Mises en situation » episode 2 scenes' ../S02-colere/scenes.js | cut -d: -f1)
{ echo "// Mises en situation, épisode 3 — la moquerie (« Elles tiennent avec du scotch ! »). Qur'an, Al-Hujurat 11; Sahih Muslim 2564."
  echo "// Shared library carried over from S02 (episodes up to 40 + S01's and S02's sets and people), then this episode's section at the end."
  sed -n "3,$((N - 1))p" ../S02-colere/scenes.js; cat s03_lib.js s03_scenes.js; } > scenes.js
