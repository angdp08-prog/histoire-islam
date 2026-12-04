#!/bin/bash
# assemble scenes.js: shared library (episodes up to 51, episode 51 section included) + episode 52 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 52 — the three who stayed behind: Ka'b ibn Malik and the fifty days of silence. Qur'an, At-Tawba 117-119; Sahih al-Bukhari 4418, Sahih Muslim 2769; Ibn Kathir (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 51: episode 51 section included), then the episode 52 section at the end."
  sed -n '3,12050p' ../51-vigne/scenes.js; cat ep52_lib.js ep52_scenes.js; } > scenes.js
