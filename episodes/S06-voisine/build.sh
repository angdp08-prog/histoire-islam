#!/bin/bash
# assemble scenes.js: shared library (up to S05, i.e. episodes up to 40 + the S01..S05 sections) + « Mises en situation » episode 6 section + SCENES
cd "$(dirname "$0")"
N=$(grep -n '^// ---------- « Mises en situation » episode 5 scenes' ../S05-monnaie/scenes.js | cut -d: -f1)
{ echo "// Mises en situation, épisode 6 — le voisin (« Tu peux m'aider ? »). Qur'an, An-Nisa 36; Bukhari 6014, Muslim 2624."
  echo "// Shared library carried over from S05 (episodes up to 40 + S01's to S05's sets and people), then this episode's section at the end."
  sed -n "3,$((N - 1))p" ../S05-monnaie/scenes.js; cat s06_lib.js s06_scenes.js; } > scenes.js
