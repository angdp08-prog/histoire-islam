#!/bin/bash
# assemble scenes.js: shared library (up to S01, i.e. episodes up to 40 + the S01 section) + « Mises en situation » episode 2 section + SCENES
cd "$(dirname "$0")"
{ echo "// Mises en situation, épisode 2 — la colère (« Tu as tout gâché ! »). Qur'an, Al-Imran 134; Bukhari 6114, Muslim 2609."
  echo "// Shared library carried over from S01 (episodes up to 40 + S01's sets and people), then this episode's section at the end."
  sed -n '3,9577p' ../S01-ouf/scenes.js; cat s02_lib.js s02_scenes.js; } > scenes.js
