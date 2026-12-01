#!/bin/bash
# assemble scenes.js: shared library (episodes up to 42) + episode 44 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 44 — the believer of Pharaoh's family. Qur'an, Ghafir 23-46; Abu Dawud 4344; Ibn Kathir, al-Tabari, al-Qurtubi (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 43: episode 43 section included), then the episode 44 section at the end."
  sed -n '3,9956p' ../42-coffret/scenes.js; cat ../43-oiseaux/ep43_lib.js ep44_lib.js ep44_scenes.js; } > scenes.js
