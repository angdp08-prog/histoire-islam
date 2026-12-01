#!/bin/bash
# assemble scenes.js: shared library (episodes up to 45, episode 45 section included) + episode 46 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 46 — the staff of Sulayman. Qur'an, Saba 12-14 (and An-Naml 65); Ibn Kathir, al-Tabari, al-Qurtubi (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 45: episode 45 section included), then the episode 46 section at the end."
  sed -n '3,10203p' ../45-luqman/scenes.js; cat ep46_lib.js ep46_scenes.js; } > scenes.js
