#!/bin/bash
# assemble scenes.js: shared library (up to S08, i.e. episodes up to 40 + the S01..S08 sections) + « Mises en situation » episode 9 section + SCENES
cd "$(dirname "$0")"
N=$(grep -n '^// ---------- « Mises en situation » episode 8 scenes' ../S08-medisance/scenes.js | cut -d: -f1)
{ echo "// Mises en situation, épisode 9 — la jalousie (« Pourquoi c'est toujours lui ? »). Qur'an, An-Nisa 32; Sahih Muslim 2963."
  echo "// Shared library carried over from S08 (episodes up to 40 + S01's to S08's sets and people), then this episode's section at the end."
  sed -n "3,$((N - 1))p" ../S08-medisance/scenes.js; cat s09_lib.js s09_scenes.js; } > scenes.js
