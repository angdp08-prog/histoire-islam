#!/bin/bash
# assemble scenes.js: shared library (episodes up to 38) + episode 39 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 39 — Pharaoh's magicians. Qur'an, Ta-Ha 56-76, Al-A'raf 103-126, Ash-Shu'ara 34-51; Ibn Kathir, al-Tabari, al-Qurtubi (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 38), then the episode 39 section at the end."
  sed -n '3,8735p' ../38-fils-adam/scenes.js; cat ep39_lib.js ep39_scenes.js; } > scenes.js
