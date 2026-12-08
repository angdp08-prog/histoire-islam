#!/bin/bash
# assemble scenes.js: shared library (episodes up to 61, episode 61 section included) + episode 62 section + SCENES
cd "$(dirname "$0")"
L=$(grep -n '^// ---------- episode 61 scenes' ../61-brebis/scenes.js | cut -d: -f1)
{ echo "// Episode 62 — The Night Journey (al-Isra wal-Mi'raj). Qur'an, Al-Isra 1, An-Najm 13-18; Bukhari 349, 3207, 3886, 3887; Muslim 162, 172, 173; al-Hakim 4407."
  echo "// Shared library carried over from the previous episodes (up to 61: episode 61 section included), then the episode 62 section at the end."
  sed -n "3,$((L - 1))p" ../61-brebis/scenes.js; cat ep62_lib.js ep62_scenes.js; } > scenes.js
