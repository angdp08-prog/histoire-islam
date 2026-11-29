#!/bin/bash
# assemble scenes.js: shared library (episodes up to 37) + episode 38 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 38 — The two sons of Adam (Habil and Qabil). Qur'an, Al-Ma'ida 27-32; Bukhari 3335, Muslim 1677; Ibn Kathir, al-Tabari, al-Qurtubi (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 37), then the episode 38 section at the end."
  sed -n '3,8472p' ../37-sabbat/scenes.js; cat ep38_lib.js ep38_scenes.js; } > scenes.js
