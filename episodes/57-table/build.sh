#!/bin/bash
# assemble scenes.js: shared library (episodes up to 56, episode 56 section included) + episode 57 section + SCENES
cd "$(dirname "$0")"
L=$(grep -n '^// ---------- episode 56 scenes' ../56-maryam/scenes.js | cut -d: -f1)
{ echo "// Episode 57 — The Table spread (al-Ma'ida). Qur'an, Al-Ma'ida 111-115; At-Tirmidhi 3061 (report of 'Ammar ibn Yasir); Ibn Kathir, al-Tabari, al-Qurtubi."
  echo "// Shared library carried over from the previous episodes (up to 56: episode 56 section included), then the episode 57 section at the end."
  sed -n "3,$((L - 1))p" ../56-maryam/scenes.js; cat ep57_lib.js ep57_scenes.js; } > scenes.js
