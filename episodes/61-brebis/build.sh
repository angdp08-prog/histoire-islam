#!/bin/bash
# assemble scenes.js: shared library (episodes up to 60, episode 60 section included) + episode 61 section + SCENES
cd "$(dirname "$0")"
L=$(grep -n '^// ---------- episode 60 scenes' ../60-talout/scenes.js | cut -d: -f1)
{ echo "// Episode 61 — Dawud and the two litigants: the 99 ewes. Qur'an, Sad 17-26; Bukhari 1069, 3421; an-Nasa'i 957; Ibn Kathir, al-Tabari, al-Qurtubi."
  echo "// Shared library carried over from the previous episodes (up to 60: episode 60 section included), then the episode 61 section at the end."
  sed -n "3,$((L - 1))p" ../60-talout/scenes.js; cat ep61_lib.js ep61_scenes.js; } > scenes.js
