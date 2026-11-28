#!/bin/bash
# assemble scenes.js: shared library (episodes up to 36) + episode 37 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 37 — The people of the Sabbath. Qur'an, Al-A'raf 163-166, Al-Baqara 65; Ibn Kathir, al-Tabari, al-Qurtubi (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 36), then the episode 37 section at the end."
  sed -n '3,8129p' ../36-saba/scenes.js; cat ep37_lib.js ep37_scenes.js; } > scenes.js
