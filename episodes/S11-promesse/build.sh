#!/bin/bash
# assemble scenes.js: shared library (up to S10, i.e. episodes up to 40 + the S01..S10 sections) + « Mises en situation » episode 11 section + SCENES
cd "$(dirname "$0")"
N=$(grep -n '^// ---------- « Mises en situation » episode 10 scenes' ../S10-gaspillage/scenes.js | cut -d: -f1)
{ echo "// Mises en situation, épisode 11 — la promesse (« Promis. Demain, au parc. »). Qur'an, Al-Isra 34; Bukhari 33, Muslim 59."
  echo "// Shared library carried over from S10 (episodes up to 40 + S01's to S10's sets and people), then this episode's section at the end."
  sed -n "3,$((N - 1))p" ../S10-gaspillage/scenes.js; cat s11_lib.js s11_scenes.js; } > scenes.js
