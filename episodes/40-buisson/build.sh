#!/bin/bash
# assemble scenes.js: shared library (episodes up to 39) + episode 40 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 40 — Moussa and the fire of the sacred valley. Qur'an, Ta-Ha 9-36, Al-Qasas 22-35, An-Naml 7-12; Ibn Kathir, al-Tabari (tafsir), Bukhari 2684."
  echo "// Shared library carried over from the previous episodes (up to 39), then the episode 40 section at the end."
  sed -n '3,9120p' ../39-magiciens/scenes.js; cat ep40_lib.js ep40_scenes.js; } > scenes.js
