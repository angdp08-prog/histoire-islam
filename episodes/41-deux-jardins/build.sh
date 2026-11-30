#!/bin/bash
# assemble scenes.js: shared library (episodes up to 40) + episode 41 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 41 — the two gardens. Qur'an, Al-Kahf 32-46; Ibn Kathir, al-Tabari, al-Qurtubi (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 40), then the episode 41 section at the end."
  sed -n '3,9358p' ../40-buisson/scenes.js; cat ep41_lib.js ep41_scenes.js; } > scenes.js
