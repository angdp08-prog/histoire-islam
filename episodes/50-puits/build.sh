#!/bin/bash
# assemble scenes.js: shared library (episodes up to 49, episode 49 section included) + episode 50 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 50 — the well of Madyan (Moussa, the two women and the prayer in the shade). Qur'an, Al-Qasas 20-28; Bukhari 2684; Ibn Kathir, al-Tabari, al-Qurtubi (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 49: episode 49 section included), then the episode 50 section at the end."
  sed -n '3,11506p' ../49-montagne/scenes.js; cat ep50_lib.js ep50_scenes.js; } > scenes.js
