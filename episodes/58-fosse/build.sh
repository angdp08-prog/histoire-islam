#!/bin/bash
# assemble scenes.js: shared library (episodes up to 57, episode 57 section included) + episode 58 section + SCENES
cd "$(dirname "$0")"
L=$(grep -n '^// ---------- episode 57 scenes' ../57-table/scenes.js | cut -d: -f1)
{ echo "// Episode 58 — The Trench and the Confederates (al-Ahzab). Qur'an, Al-Ahzab 9-25; Bukhari 4101, 2834-2837, 2933, 4114, 1035; Ibn Ishaq, Ibn Kathir."
  echo "// Shared library carried over from the previous episodes (up to 57: episode 57 section included), then the episode 58 section at the end."
  sed -n "3,$((L - 1))p" ../57-table/scenes.js; cat ep58_lib.js ep58_scenes.js; } > scenes.js
