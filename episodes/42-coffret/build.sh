#!/bin/bash
# assemble scenes.js: shared library (episodes up to 41) + episode 42 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 42 — the baby Moussa and the chest on the river. Qur'an, Al-Qasas 4-13, Ta-Ha 37-40; Ibn Kathir, al-Tabari, al-Qurtubi (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 41), then the episode 42 section at the end."
  sed -n '3,9661p' ../41-deux-jardins/scenes.js; cat ep42_lib.js ep42_scenes.js; } > scenes.js
