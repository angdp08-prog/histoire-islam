#!/bin/bash
# assemble scenes.js: shared library (up to S07, i.e. episodes up to 40 + the S01..S07 sections) + « Mises en situation » episode 8 section + SCENES
cd "$(dirname "$0")"
N=$(grep -n '^// ---------- « Mises en situation » episode 7 scenes' ../S07-priere/scenes.js | cut -d: -f1)
{ echo "// Mises en situation, épisode 8 — la médisance (« Elle copie tout sur moi »). Qur'an, Al-Hujurat 12; Sahih Muslim 2589."
  echo "// Shared library carried over from S07 (episodes up to 40 + S01's to S07's sets and people), then this episode's section at the end."
  sed -n "3,$((N - 1))p" ../S07-priere/scenes.js; cat s08_lib.js s08_scenes.js; } > scenes.js
