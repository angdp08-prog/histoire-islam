#!/bin/bash
# assemble scenes.js: shared library (up to S03, i.e. episodes up to 40 + the S01, S02 and S03 sections) + « Mises en situation » episode 4 section + SCENES
cd "$(dirname "$0")"
N=$(grep -n '^// ---------- « Mises en situation » episode 3 scenes' ../S03-moquerie/scenes.js | cut -d: -f1)
{ echo "// Mises en situation, épisode 4 — le mensonge (« Seize sur vingt ! »). Qur'an, At-Tawba 119; Sahih al-Bukhari 6094, Sahih Muslim 2607."
  echo "// Shared library carried over from S03 (episodes up to 40 + S01's, S02's and S03's sets and people), then this episode's section at the end."
  sed -n "3,$((N - 1))p" ../S03-moquerie/scenes.js; cat s04_lib.js s04_scenes.js; } > scenes.js
