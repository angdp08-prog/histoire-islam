#!/bin/bash
# assemble scenes.js: shared library (episodes up to 47, episode 47 section included) + episode 48 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 48 — the king's cup. Qur'an, Yusuf 58-82; Ibn Kathir, al-Tabari, al-Qurtubi (tafsir)."
  echo "// Shared library carried over from the previous episodes (up to 47: episode 47 section included), then the episode 48 section at the end."
  sed -n '3,10865p' ../47-sources/scenes.js; cat ep48_lib.js ep48_scenes.js; } > scenes.js
