#!/bin/bash
# assemble scenes.js: shared library (episodes up to 54, episode 54 section included) + episode 55 section + SCENES
cd "$(dirname "$0")"
L=$(grep -n '^// ---------- episode 54 scenes' ../54-pharaon/scenes.js | cut -d: -f1)
{ echo "// Episode 55 — The gates of the Holy Land: forty years in the wilderness. Qur'an, Al-Ma'ida 20-26; Bukhari 1339, Muslim 2372; Bukhari 3124, Muslim 1747; Ibn Kathir, al-Tabari, al-Qurtubi."
  echo "// Shared library carried over from the previous episodes (up to 54: episode 54 section included), then the episode 55 section at the end."
  sed -n "3,$((L - 1))p" ../54-pharaon/scenes.js; cat ep55_lib.js ep55_scenes.js; } > scenes.js
