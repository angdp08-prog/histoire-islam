#!/bin/bash
# assemble scenes.js: shared library (episodes up to 46, episode 46 section included) + episode 47 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 47 — the twelve springs. Qur'an, Al-Baqara 57, 60-61 (and Al-A'raf 160); Ibn Kathir, al-Tabari, al-Qurtubi (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 46: episode 46 section included), then the episode 47 section at the end."
  sed -n '3,10483p' ../46-baton/scenes.js; cat ep47_lib.js ep47_scenes.js; } > scenes.js
