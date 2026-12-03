#!/bin/bash
# assemble scenes.js: shared library (up to S06, i.e. episodes up to 40 + the S01..S06 sections) + « Mises en situation » episode 7 section + SCENES
cd "$(dirname "$0")"
N=$(grep -n '^// ---------- « Mises en situation » episode 6 scenes' ../S06-voisine/scenes.js | cut -d: -f1)
{ echo "// Mises en situation, épisode 7 — la prière à son heure (« Encore une partie ! »). Qur'an, An-Nisa 103; Bukhari 527, Muslim 85."
  echo "// Shared library carried over from S06 (episodes up to 40 + S01's to S06's sets and people), then this episode's section at the end."
  sed -n "3,$((N - 1))p" ../S06-voisine/scenes.js; cat s07_lib.js s07_scenes.js; } > scenes.js
