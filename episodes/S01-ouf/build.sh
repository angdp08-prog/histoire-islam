#!/bin/bash
# assemble scenes.js: shared library (episodes up to 40) + « Mises en situation » episode 1 section + SCENES
cd "$(dirname "$0")"
{ echo "// Mises en situation, épisode 1 — « Ouf ! », le respect de la mère. Qur'an, Al-Isra 23-24; Bukhari 5971."
  echo "// Shared library carried over from the « Histoires du Coran » episodes (up to 40), then this episode's section at the end."
  sed -n '3,9358p' ../40-buisson/scenes.js; cat s01_lib.js s01_scenes.js; } > scenes.js
