#!/bin/bash
# assemble scenes.js: shared library (episodes up to 58, episode 58 section included) + episode 59 section + SCENES
cd "$(dirname "$0")"
L=$(grep -n '^// ---------- episode 58 scenes' ../58-fosse/scenes.js | cut -d: -f1)
{ echo "// Episode 59 — The blind man and the sura 'Abasa. Qur'an, 'Abasa 1-11, Al-Hujurat 13; At-Tirmidhi 3331; Abu Dawud 595, 2931; Bukhari 617; al-Qurtubi, Ibn Kathir."
  echo "// Shared library carried over from the previous episodes (up to 58: episode 58 section included), then the episode 59 section at the end."
  sed -n "3,$((L - 1))p" ../58-fosse/scenes.js; cat ep59_lib.js ep59_scenes.js; } > scenes.js
