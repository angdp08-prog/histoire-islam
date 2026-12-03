#!/bin/bash
# assemble scenes.js: shared library (episodes up to 48, episode 48 section included) + episode 49 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 49 — the mountain that crumbled (Moussa's appointment). Qur'an, Al-A'raf 142-145, Ta-Ha 83-84, Al-Qiyama 22-23; Bukhari 554; Ibn Kathir, al-Tabari, al-Qurtubi (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 48: episode 48 section included), then the episode 49 section at the end."
  sed -n '3,11268p' ../48-coupe/scenes.js; cat ep49_lib.js ep49_scenes.js; } > scenes.js
