#!/bin/bash
# assemble scenes.js: shared library (episodes up to 55, episode 55 section included) + episode 56 section + SCENES
cd "$(dirname "$0")"
L=$(grep -n '^// ---------- episode 55 scenes' ../55-terre-sainte/scenes.js | cut -d: -f1)
{ echo "// Episode 56 — The birth of Maryam: the girl vowed to Allah. Qur'an, Al-Imran 33-37, 42-44; Maryam 28; Bukhari 3431, Muslim 2366; Ibn Kathir, al-Tabari, al-Qurtubi."
  echo "// Shared library carried over from the previous episodes (up to 55: episode 55 section included), then the episode 56 section at the end."
  sed -n "3,$((L - 1))p" ../55-terre-sainte/scenes.js; cat ep56_lib.js ep56_scenes.js; } > scenes.js
