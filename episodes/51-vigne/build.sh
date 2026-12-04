#!/bin/bash
# assemble scenes.js: shared library (episodes up to 50, episode 50 section included) + episode 51 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 51 — the judgment of the vineyard (Dawud, Sulayman and the sheep that grazed at night). Qur'an, Al-Anbiya 78-79; Bukhari 7352, Muslim 1716; Ibn Kathir, al-Tabari, al-Qurtubi (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 50: episode 50 section included), then the episode 51 section at the end."
  sed -n '3,11799p' ../50-puits/scenes.js; cat ep51_lib.js ep51_scenes.js; } > scenes.js
