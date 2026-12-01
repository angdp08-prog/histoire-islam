#!/bin/bash
# assemble scenes.js: shared library (episodes up to 42) + episode 43 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 43 — the four birds of Ibrahim. Qur'an, Al-Baqara 260; Bukhari 3372; Ibn Kathir, al-Tabari, al-Qurtubi (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 42), then the episode 43 section at the end."
  sed -n '3,9956p' ../42-coffret/scenes.js; cat ep43_lib.js ep43_scenes.js; } > scenes.js
