#!/bin/bash
# assemble scenes.js: shared library (episodes up to 62, episode 62 section included) + episode 63 section + SCENES
cd "$(dirname "$0")"
L=$(grep -n '^// ---------- episode 62 scenes' ../62-isra/scenes.js | cut -d: -f1)
{ echo "// Episode 63 — Asiya, the wife of Pharaoh: a house near Allah. Qur'an, At-Tahrim 11, Al-Qasas 4, 7-9, An-Nazi'at 24; Bukhari 3411, Muslim 2431; Ibn Kathir (tafsir At-Tahrim 11)."
  echo "// Shared library carried over from the previous episodes (up to 62: episode 62 section included), then the episode 63 section at the end."
  sed -n "3,$((L - 1))p" ../62-isra/scenes.js; cat ep63_lib.js ep63_scenes.js; } > scenes.js
