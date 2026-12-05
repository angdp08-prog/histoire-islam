#!/bin/bash
# assemble scenes.js: shared library (episodes up to 53, episode 53 section included) + episode 54 section + SCENES
cd "$(dirname "$0")"
L=$(grep -n '^// ---------- episode 53 scenes' ../53-grotte/scenes.js | cut -d: -f1)
{ echo "// Episode 54 — Pharaoh and the sea: « Now? When before you disobeyed? ». Qur'an, Yunus 90-92, Ash-Shu'ara 52-66, Ta-Ha 77-78, Ad-Dukhan 23-24; At-Tirmidhi 3537; Ibn Kathir, al-Tabari, al-Qurtubi."
  echo "// Shared library carried over from the previous episodes (up to 53: episode 53 section included), then the episode 54 section at the end."
  sed -n "3,$((L - 1))p" ../53-grotte/scenes.js; cat ep54_lib.js ep54_scenes.js; } > scenes.js
