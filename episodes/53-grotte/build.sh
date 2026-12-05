#!/bin/bash
# assemble scenes.js: shared library (episodes up to 52, episode 52 section included) + episode 53 section + SCENES
cd "$(dirname "$0")"
{ echo "// Episode 53 — the cave of Thawr: « do not be sad, Allah is with us ». Qur'an, At-Tawba 40, Al-Anfal 30; Sahih al-Bukhari 3653, 3905, 3906; Sahih Muslim 2381; Ibn Ishaq, Ibn Kathir."
  echo "// Shared library carried over from the previous episodes (up to 52: episode 52 section included), then the episode 53 section at the end."
  sed -n '3,12427p' ../52-kaab/scenes.js; cat ep53_lib.js ep53_scenes.js; } > scenes.js
