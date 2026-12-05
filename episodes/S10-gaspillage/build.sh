#!/bin/bash
# assemble scenes.js: shared library (up to S09, i.e. episodes up to 40 + the S01..S09 sections) + « Mises en situation » episode 10 section + SCENES
cd "$(dirname "$0")"
N=$(grep -n '^// ---------- « Mises en situation » episode 9 scenes' ../S09-jalousie/scenes.js | cut -d: -f1)
{ echo "// Mises en situation, épisode 10 — le gaspillage (« Beurk, j'aime pas les légumes ! »). Qur'an, Al-A'raf 31; Sahih Muslim 2033."
  echo "// Shared library carried over from S09 (episodes up to 40 + S01's to S09's sets and people), then this episode's section at the end."
  sed -n "3,$((N - 1))p" ../S09-jalousie/scenes.js; cat s10_lib.js s10_scenes.js; } > scenes.js
