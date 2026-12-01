#!/bin/bash
# assemble scenes.js: shared library (episodes up to 43) + episode 45 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 45 — Luqman and his son. Qur'an, Luqman 12-19; Ibn Kathir, al-Tabari, al-Qurtubi (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 43: episode 43 section included), then the episode 45 section at the end."
  sed -n '3,9956p' ../42-coffret/scenes.js; cat ../43-oiseaux/ep43_lib.js ep45_lib.js ep45_scenes.js; } > scenes.js
