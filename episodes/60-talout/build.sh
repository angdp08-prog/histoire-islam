#!/bin/bash
# assemble scenes.js: shared library (episodes up to 59, episode 59 section included) + episode 60 section + SCENES
cd "$(dirname "$0")"
L=$(grep -n '^// ---------- episode 59 scenes' ../59-aveugle/scenes.js | cut -d: -f1)
{ echo "// Episode 60 — Talut and the test of the river. Qur'an, Al-Baqara 246-251; Bukhari 3957-3959; Ibn Kathir, al-Tabari, al-Qurtubi."
  echo "// Shared library carried over from the previous episodes (up to 59: episode 59 section included), then the episode 60 section at the end."
  sed -n "3,$((L - 1))p" ../59-aveugle/scenes.js; cat ep60_lib.js ep60_scenes.js; } > scenes.js
