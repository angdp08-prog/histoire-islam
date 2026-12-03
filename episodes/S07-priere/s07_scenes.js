
// ---------- « Mises en situation » episode 7 scenes
const PAPY7 = MATA7.y, AYY7 = MATB7.y; // feet on the mats
const papiAt7 = (c, T, o = {}) => push => push(PAPY7, () => papiS7(c, T, NXS({ x: PAPX7, y: PAPY7, dir: 1 }, o)));
const sofaAt7 = (c, T, o = {}) => push => push(AYSOFA7.y + 200, () => ayoubSofaS7(c, T, o));
const both7 = (...fs) => push => fs.forEach(f => f && f(push));
const PATH7 = (x0, y0, x1, y1, d) => { const L = Math.hypot(x1 - x0, y1 - y0), k = clamp(d / L); return { x: lerp(x0, x1, k), y: lerp(y0, y1, k), done: k >= 1 }; };

const SCENES = {
  // 1. HOOK — he answered « one more game » to his grandfather… and the sun almost set on his prayer
  hook: {
    grade: 'rgba(250,215,175,0.04)',
    draw(c, t, d) {
      const tGr = at('hook', 'grandpere', 0, 2.6), tSo = at('hook', 'soleil', 0, 3.9), tCo = at('hook', 'coucher', 0, 4.9), tPr = at('hook', 'priere', 0, 5.9);
      shots(c, t, [
        [0, (cc, q) => heroS7(cc, t, { z: lerp(0.95, 1.0, ease(seg(q, 0, tSo))) })],
        [tSo - 0.3, (cc, q) => homeS7(cc, t, { z: lerp(1.55, 1.62, ease(seg(q, 0, d - tSo))), cx: 930, cy: 1290, sun: lerp(1.0, 1.12, seg(q, 0, d - tSo)), clock: 288, mats: { a: 1, b: 1, bGlow: 0.5 },
          items: papiAt7(cc, t, { pose: 'kneel', beads: 1 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTextsS7(c, 1 - ramp(t, tSo - 0.5, 0.25));
      const a2 = ramp(t, tSo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET LE SOLEIL A FAILLI', 'SE COUCHER SUR SA PRIÈRE', a2, 260, 76, 70, ramp(t, tCo - 0.4, 0.3)); seriesTagS7(c, a2);
    },
  },
  // 2. a situation of every day; the open loop: this small green mat, its corner folded over… wait to know whose it was
  promise: {
    grade: 'rgba(250,215,175,0.04)',
    draw(c, t, d) {
      const tJo = at('promise', 'jours', 0, 2.2), tTa = at('promise', 'tapis', 0, 3.3), tCn = at('promise', 'coin', 0, 4.5), tAp = at('promise', 'appartenait', 0, 6.6);
      shots(c, t, [
        [0, (cc, q) => homeS7(cc, t, { z: lerp(0.8, 0.84, ease(seg(q, 0, tTa))), cx: 700, cy: 1290, sun: 0.95, clock: 280, mats: { a: 1, b: 1 },
          items: both7(sofaAt7(cc, t), papiAt7(cc, t, { pose: 'kneel', beads: 1 })) })],
        [tTa - 0.3, (cc, q) => matCloseS7(cc, t, { z: lerp(1.0, 1.1, ease(seg(q, 0, d - tTa))), cx: 560, cy: 1180, fold: 1, sun: 0.7 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tTa - 0.4, 0.25)); quoteS4(c, 'UNE SITUATION', 'DE TOUS LES JOURS', a0, 260, 76, 80, ramp(t, tJo - 0.6, 0.3)); seriesTagS7(c, a0);
      caption(c, 'mise en situation — histoire inventée, leçon du Coran', 480, a0, 30);
      const a1 = ramp(t, tTa - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'CE PETIT TAPIS VERT…', 'À QUI APPARTENAIT-IL ?', a1, 260, 76, 76, ramp(t, tAp - 0.6, 0.3));
    },
  },
  // 3. one Saturday afternoon, Ayoub was playing on his tablet; Papi unrolled two prayer mats, his own and a small green one: « Ayoub, come, it's time for Asr »
  call: {
    grade: 'rgba(250,220,185,0.04)',
    draw(c, t, d) {
      const tSa = at('call', 'samedi', 0, 0.6), tTb = at('call', 'tablette', 0, 3.0), tDe = at('call', 'deroula', 0, 4.8), tVe = at('call', 'vert', 0, 7.6), tAy = at('call', 'ayoub', 1, 8.4), tHe = at('call', 'heure', 0, 10.2);
      shots(c, t, [
        [0, (cc, q) => homeS7(cc, t, { z: lerp(1.9, 2.0, ease(seg(q, 0, tDe))), cx: 520, cy: 1220, sun: 0.35, clock: 190, items: sofaAt7(cc, t) })],
        [tDe - 0.3, (cc, q) => matCloseS7(cc, t, { z: lerp(0.95, 1.0, ease(seg(q, 0, tAy - tDe))), cx: 560, cy: 1300, unroll: ease(seg(q, 0.2, tVe - tDe + 0.4)), fold: 1 })],
        [tAy - 0.3, (cc, q) => homeS7(cc, t, { z: lerp(1.0, 1.05, ease(seg(q, 0, d - tAy))), cx: 720, cy: 1300, sun: 0.35, clock: 192, mats: { a: 1, b: 1 },
          items: both7(sofaAt7(cc, t), papiAt7(cc, t, { dir: -1, armUp: 0.32 * ramp(q, 0.1, 0.5), lean: 0.04 })) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tDe - 0.4, 0.25)); quoteS4(c, 'UN SAMEDI APRÈS-MIDI,', 'AYOUB JOUAIT SUR SA TABLETTE', a1, 260, 74, 60, ramp(t, tTb - 0.6, 0.3));
      const a2 = ramp(t, tDe - 0.3, 0.25) * (1 - ramp(t, tAy - 0.4, 0.25)); quoteS4(c, 'PAPI DÉROULA DEUX TAPIS', 'LE SIEN… ET UN PETIT TAPIS VERT', a2, 260, 66, 56, ramp(t, tVe - 0.7, 0.3));
      const a3 = ramp(t, tAy - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« AYOUB, VIENS,', 'C\'EST L\'HEURE DU ASR »', a3, 260, 80, 80, ramp(t, tHe - 0.6, 0.3));
    },
  },
  // 4. « Yes Papi, I'm coming… one more game! » Papi waited a little, then he prayed alone; next to him, the small green mat stayed empty
  encore: {
    grade: 'rgba(250,215,180,0.05)',
    draw(c, t, d) {
      const tAr = at('encore', 'arrive', 0, 1.0), tEn = at('encore', 'encore', 0, 1.8), tAt = at('encore', 'attendit', 0, 3.4), tPr = at('encore', 'pria', 0, 4.6), tSe = at('encore', 'seul', 0, 5.0), tCo = at('encore', 'cote', 0, 5.8), tVi = at('encore', 'vide', 0, 7.8);
      shots(c, t, [
        [0, (cc, q) => homeS7(cc, t, { z: lerp(2.2, 2.3, ease(seg(q, 0, tAt))), cx: 520, cy: 1190, sun: 0.42, clock: 198, mats: { a: 1, b: 1 }, items: sofaAt7(cc, t) })],
        [tAt - 0.3, (cc, q) => { const k = q + tAt - 0.3; homeS7(cc, t, { z: lerp(1.05, 1.1, ease(seg(q, 0, tCo - tAt))), cx: 760, cy: 1300, sun: 0.45, clock: 205, mats: { a: 1, b: 1 },
          items: both7(sofaAt7(cc, t), push => push(PAPY7, () => k < tPr - 0.2 ? papiS7(cc, t, { x: PAPX7, y: PAPY7, dir: -1, lean: 0.02 }) : prayingS7(cc, t, 'papi', { x: PAPX7, y: PAPY7, dir: 1 }, k - (tPr - 0.2)))) }); }],
        [tCo - 0.3, (cc, q) => { const k = q + tCo - 0.3; homeS7(cc, t, { z: lerp(1.6, 1.7, ease(seg(q, 0, d - tCo))), cx: 900, cy: 1390, sun: 0.48, clock: 210, mats: { a: 1, b: 1, bGlow: ramp(q, tVi - tCo - 0.4, 0.6) },
          items: push => push(PAPY7, () => prayingS7(cc, t, 'papi', { x: PAPX7, y: PAPY7, dir: 1 }, k - (tPr - 0.2))) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tAt - 0.4, 0.25)); quoteS4(c, '« OUI PAPI, J\'ARRIVE…', 'ENCORE UNE PARTIE ! »', a1, 260, 70, 86, ramp(t, tEn - 0.4, 0.3));
      const a2 = ramp(t, tAt - 0.3, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); quoteS4(c, 'PAPI ATTENDIT UN PEU…', 'PUIS IL PRIA SEUL', a2, 260, 72, 84, ramp(t, tSe - 0.6, 0.3));
      const a3 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'À CÔTÉ DE LUI, LE PETIT TAPIS', 'RESTA VIDE', a3, 260, 56, 100, ramp(t, tVi - 0.5, 0.3));
    },
  },
  // 5. one game… then another… then yet another; outside, the sun went down behind the buildings; Papi had not moved: sitting by the small mat, he told his prayer beads
  time: {
    grade: 'rgba(250,205,165,0.05)',
    draw(c, t, d) {
      const tA1 = at('time', 'autre', 0, 2.0), tA2 = at('time', 'autre', 1, 3.6), tDe = at('time', 'dehors', 0, 4.4), tIm = at('time', 'immeubles', 0, 6.6), tPa = at('time', 'papi', 0, 7.6), tBo = at('time', 'bouge', 0, 8.8), tCh = at('time', 'chapelet', 0, 11.2);
      shots(c, t, [
        [0, (cc, q) => tabletCloseS7(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tDe))), part: q < tA1 - 0.2 ? 1 : q < tA2 - 0.2 ? 2 : 3, sun: 0.5 })],
        [tDe - 0.3, (cc, q) => homeS7(cc, t, { z: 2.0, cx: lerp(880, 900, seg(q, 0, tPa - tDe)), cy: 960, sun: lerp(0.55, 0.92, ease(seg(q, 0, tPa - tDe))), clock: lerp(230, 280, ease(seg(q, 0, tPa - tDe))), mats: { a: 1, b: 1 } })],
        [tPa - 0.3, (cc, q) => homeS7(cc, t, { z: lerp(1.75, 1.85, ease(seg(q, 0, d - tPa))), cx: 900, cy: 1400, sun: 0.94, clock: 281, mats: { a: 1, b: 1, bGlow: 0.3 }, items: papiAt7(cc, t, { pose: 'kneel', beads: 1 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tDe - 0.4, 0.25)); quoteS4(c, 'UNE PARTIE…', 'PUIS UNE AUTRE…', a1, 260, 84, 84, ramp(t, tA1 - 0.5, 0.3));
      caption(c, '… puis encore une autre', 500, a1 * ramp(t, tA2 - 0.4, 0.3), 40);
      const a2 = ramp(t, tDe - 0.3, 0.25) * (1 - ramp(t, tPa - 0.4, 0.25)); quoteS4(c, 'DEHORS, LE SOLEIL', 'DESCENDAIT', a2, 260, 80, 96, ramp(t, tIm - 1.4, 0.3));
      const a3 = ramp(t, tPa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'PAPI N\'AVAIT PAS BOUGÉ', 'IL ÉGRENAIT SON CHAPELET', a3, 260, 70, 66, ramp(t, tCh - 1.2, 0.3));
    },
  },
  // 6. suddenly, the screen showed « Battery low »; Ayoub finally looked up: the sky was all orange, and the small mat still empty. « Papi… did I miss Asr? »
  battery: {
    grade: 'rgba(255,200,150,0.06)',
    draw(c, t, d) {
      const tBa = at('battery', 'batterie', 0, 2.2), tLe = at('battery', 'leva', 0, 3.6), tOr = at('battery', 'orange', 0, 5.4), tTa = at('battery', 'tapis', 0, 6.4), tVi = at('battery', 'vide', 0, 7.2), tPa = at('battery', 'papi', 0, 7.8), tRa = at('battery', 'rate', 0, 8.6);
      shots(c, t, [
        [0, (cc, q) => tabletCloseS7(cc, t, { z: lerp(1.0, 1.12, ease(seg(q, 0, tLe))), part: 3, warn: seg(q, tBa - 0.2, tBa + 0.4), off: seg(q, tLe - 0.8, tLe - 0.4), sun: 1, shake: 0.2 * Math.exp(-Math.pow((q - tBa) / 0.2, 2)) })],
        [tLe - 0.3, (cc, q) => homeS7(cc, t, { z: lerp(0.95, 1.0, ease(seg(q, 0, tPa - tLe))), cx: 740, cy: 1320, sun: 1.0, clock: 285, mats: { a: 1, b: 1, bGlow: ramp(q, tTa - tLe - 0.3, 0.6) * 0.8 },
          items: both7(sofaAt7(cc, t, { lean: -0.07 * ramp(q, 0.1, 0.6), tablet: { on: 0 } }), papiAt7(cc, t, { pose: 'kneel', beads: 1 })) })],
        [tPa - 0.3, (cc, q) => homeS7(cc, t, { z: lerp(2.1, 2.2, ease(seg(q, 0, d - tPa))), cx: 560, cy: 1200, sun: 1.02, clock: 286, mats: { a: 1, b: 1 }, items: sofaAt7(cc, t, { lean: 0.06, tablet: { on: 0 } }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tLe - 0.4, 0.25)); quoteS4(c, 'SOUDAIN, L\'ÉCRAN AFFICHA…', '« BATTERIE FAIBLE »', a1, 260, 62, 86, ramp(t, tBa - 0.4, 0.3));
      const a2 = ramp(t, tLe - 0.3, 0.25) * (1 - ramp(t, tPa - 0.4, 0.25)); quoteS4(c, 'LE CIEL ÉTAIT TOUT ORANGE…', 'ET LE TAPIS TOUJOURS VIDE', a2, 260, 64, 70, ramp(t, tTa - 0.6, 0.3));
      const a3 = ramp(t, tPa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« PAPI…', 'J\'AI RATÉ LE ASR ? »', a3, 260, 84, 92, ramp(t, tRa - 0.6, 0.3));
    },
  },
  // 7. Papi held out his hand: « Not yet, my son. There is a little time left… but never make your prayer wait like that again. »
  answer: {
    grade: 'rgba(255,205,160,0.06)',
    draw(c, t, d) {
      const tTe = at('answer', 'tendit', 0, 0.8), tFi = at('answer', 'fils', 0, 3.0), tRe = at('answer', 'reste', 0, 3.6), tTp = at('answer', 'temps', 0, 4.6), tMa = at('answer', 'mais', 0, 5.4), tJa = at('answer', 'jamais', 0, 6.4), tCo = at('answer', 'comme', 0, 8.0);
      shots(c, t, [
        [0, (cc, q) => homeS7(cc, t, { z: lerp(1.05, 1.1, ease(seg(q, 0, tMa))), cx: 730, cy: 1310, sun: 1.04, clock: 287, mats: { a: 1, b: 1, bGlow: 0.4 },
          items: both7(sofaAt7(cc, t, { lean: 0.04, tablet: { on: 0 } }), papiAt7(cc, t, { dir: -1, reach: 0.65 * ramp(q, tTe - 0.4, 0.6), lean: 0.05 })) })],
        [tMa - 0.3, (cc, q) => homeS7(cc, t, { z: lerp(2.0, 2.1, ease(seg(q, 0, d - tMa))), cx: 900, cy: 1230, sun: 1.06, clock: 288, mats: { a: 1, b: 1 },
          items: papiAt7(cc, t, { dir: -1, reach: 0.65, lean: 0.05 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tMa - 0.4, 0.25)); quoteS4(c, '« PAS ENCORE, MON FILS.', 'IL RESTE UN PEU DE TEMPS… »', a1 * ramp(t, tTe + 0.4, 0.3), 260, 68, 66, ramp(t, tRe - 0.5, 0.3));
      const a2 = ramp(t, tMa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« NE FAIS PLUS JAMAIS ATTENDRE', 'TA PRIÈRE COMME ÇA »', a2, 260, 56, 80, ramp(t, tCo - 1.2, 0.3));
    },
  },
  // 8. Ayoub ran to make his ablutions, put the tablet far from the mat and stood on the small green mat; for the first time, he prayed without thinking of the game
  pray: {
    grade: 'rgba(255,210,165,0.06)',
    draw(c, t, d) {
      const tCo = at('pray', 'courut', 0, 0.6), tAb = at('pray', 'ablutions', 0, 1.6), tPo = at('pray', 'posa', 0, 2.6), tLo = at('pray', 'loin', 0, 3.6), tMi = at('pray', 'mit', 0, 4.6), tPm = at('pray', 'premiere', 0, 6.6), tJe = at('pray', 'jeu', 0, 9.0);
      shots(c, t, [
        [0, (cc, q) => { const dist = q * 420, p = PATH7(560, 1560, -240, 1490, dist); homeS7(cc, t, { z: 1.15, cx: lerp(420, 120, seg(q, 0, tPo)), cy: 1260, sun: 1.08, clock: 289, mats: { a: 1, b: 1 }, door: ramp(q, 0.4, 0.6), doorLight: ramp(q, 0.5, 0.6), sofaTablet: { on: 0 },
          items: both7(push => push(p.y, () => ayoubS7(cc, t, { x: p.x, y: p.y, dir: -1, walk: stepOf(dist, hS1(p.y) * 0.98 * 0.82) })), papiAt7(cc, t, { pose: 'kneel', beads: 1 })) }); }],
        [tPo - 0.3, (cc, q) => homeS7(cc, t, { z: lerp(2.5, 2.6, ease(seg(q, 0, tMi - tPo))), cx: 560, cy: 1250, sun: 1.1, clock: 290, sofaTablet: { on: 0 } })],
        [tMi - 0.3, (cc, q) => homeS7(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, d - tMi))), cx: 860, cy: 1400, sun: 1.12, clock: 291, mats: { a: 1, b: 1, bGlow: 0.6 }, sofaTablet: { on: 0 },
          items: both7(papiAt7(cc, t, { pose: 'kneel', beads: 1 }), push => push(AYY7, () => prayingS7(cc, t, 'ayoub', { x: AYX7, y: AYY7, dir: 1 }, q - 0.3))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tPo - 0.4, 0.25)); quoteS4(c, 'AYOUB COURUT', 'FAIRE SES ABLUTIONS', a1, 260, 84, 76, ramp(t, tAb - 0.6, 0.3));
      const a2 = ramp(t, tPo - 0.3, 0.25) * (1 - ramp(t, tMi - 0.4, 0.25)); quoteS4(c, 'LA TABLETTE,', 'LOIN DU TAPIS', a2, 260, 84, 92, ramp(t, tLo - 0.5, 0.3));
      const a3 = ramp(t, tMi - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'POUR LA PREMIÈRE FOIS,', 'IL PRIA SANS PENSER AU JEU', a3 * ramp(t, tPm - 0.6, 0.3), 260, 72, 64, ramp(t, tJe - 1.2, 0.3));
    },
  },
  // 9. PEAK — Papi stroked the mat: « It was your father's, when he was your age. I kept it for you. » Ayoub hugged him: « Sorry, Papi. From now on, prayer first. »
  peak: {
    grade: 'rgba(255,215,170,0.07)',
    draw(c, t, d) {
      const tCa = at('peak', 'caressa', 0, 1.6), tPe = at('peak', 'pere', 0, 4.4), tAg = at('peak', 'age', 0, 5.6), tGa = at('peak', 'garde', 0, 6.6), tSe = at('peak', 'serra', 0, 8.4), tPd = at('peak', 'pardon', 0, 9.6), tMn = at('peak', 'maintenant', 0, 10.6), tAb = at('peak', 'abord', 0, 11.8);
      shots(c, t, [
        [0, (cc, q) => matCloseS7(cc, t, { z: lerp(1.0, 1.55, ease(seg(q, tPe - 0.6, tGa - 0.2))), cx: lerp(560, 700, ease(seg(q, tPe - 0.6, tGa - 0.2))), cy: lerp(1150, 1560, ease(seg(q, tPe - 0.6, tGa - 0.2))), fold: 1 - ease(seg(q, tPe - 0.9, tPe + 0.1)), name: ramp(q, tPe, 0.8), caress: seg(q, 0.2, tPe - 0.9) * (q < tPe - 0.9 ? 1 : 0), sun: 0.8 })],
        [tGa - 0.3, (cc, q) => homeS7(cc, t, { z: lerp(1.5, 1.56, ease(seg(q, 0, tSe - tGa))), cx: 840, cy: 1400, sun: 1.18, clock: 296, mats: { a: 1, b: 1, bGlow: 0.5 },
          items: both7(papiAt7(cc, t, { pose: 'kneel', dir: -1 }), push => push(AYY7, () => ayoubS7(cc, t, { x: AYX7, y: AYY7, pose: 'kneel', dir: 1 }))) })],
        [tSe - 0.3, (cc, q) => homeS7(cc, t, { z: lerp(1.75, 1.85, ease(seg(q, 0, d - tSe))), cx: 860, cy: 1320, sun: 1.2, clock: 297, mats: { a: 1, b: 1 },
          items: push => push(1712, () => hugS7(cc, t, 880, 1712, ramp(q, 0.1, 0.8), { glow: ramp(q, 0.5, 1) })) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tGa - 0.4, 0.25)); quoteS4(c, '« C\'ÉTAIT CELUI DE TON PÈRE,', 'QUAND IL AVAIT TON ÂGE »', a1 * ramp(t, tPe - 0.9, 0.3), 260, 60, 74, ramp(t, tAg - 0.6, 0.3));
      const a2 = ramp(t, tGa - 0.3, 0.25) * (1 - ramp(t, tSe - 0.4, 0.25)); quoteS4(c, '« JE L\'AI GARDÉ', 'POUR TOI »', a2, 260, 84, 104, ramp(t, tGa + 0.2, 0.3));
      const a3 = ramp(t, tSe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« PARDON, PAPI.', 'MAINTENANT, LA PRIÈRE D\'ABORD »', a3 * ramp(t, tPd - 0.5, 0.3), 260, 84, 58, ramp(t, tAb - 1.0, 0.3));
    },
  },
  // 10. the question to the viewer; the Qur'an: « Prayer, for the believers, is a prescription at fixed times » (An-Nisa 103)
  question: {
    grade: 'rgba(255,215,170,0.07)',
    draw(c, t, d) {
      const tCb = at('question', 'combien', 0, 0.8), tEn = at('question', 'encore', 0, 2.2), tHe = at('question', 'heure', 0, 3.6), tCo = at('question', 'coran', 0, 5.0), tDm = at('question', 'demeure', 0, 6.4), tPs = at('question', 'prescription', 0, 8.6), tDt = at('question', 'determines', 0, 10.2);
      shots(c, t, [
        [0, (cc, q) => homeS7(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, tCo))), cx: 860, cy: 1350, sun: 1.22, clock: 298, mats: { a: 1, b: 1 }, dim: 0.15, sofaTablet: { on: 0 },
          items: push => push(1712, () => hugS7(cc, t, 880, 1712, 1, { glow: 0.6 })) })],
        [tCo - 0.3, (cc, q) => homeS7(cc, t, { z: lerp(1.45, 1.52, ease(seg(q, 0, d - tCo))), cx: 860, cy: 1400, sun: lerp(1.24, 1.32, seg(q, 0, d - tCo)), clock: 300, mats: { a: 1, b: 1, bGlow: 0.4 },
          items: both7(papiAt7(cc, t, { pose: 'kneel', dua: q > tDm - tCo - 0.4 }), push => push(AYY7, () => ayoubS7(cc, t, { x: AYX7, y: AYY7, pose: 'kneel', dir: 1, dua: q > tDm - tCo - 0.2 }))),
          post: c2 => { const k = ramp(q, tPs - tCo - 0.4, 0.8); c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 900, 1300, 560, '#ffe0a0', 0.22 * k); c2.restore(); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShadeS4(c, a1); bigWord27(c, 'ET TOI… COMBIEN DE FOIS', 280, a1, 66); bigWord27(c, 'AS-TU DIT « ENCORE UNE PARTIE »', 380, a1 * ramp(t, tEn - 0.5, 0.3), 50, '#f6c453');
      bigWord27(c, 'À L\'HEURE DE LA PRIÈRE ?', 465, a1 * ramp(t, tHe - 0.5, 0.3), 62, '#f6c453'); caption(c, 'ta réponse en commentaire', 545, a1 * ramp(t, tHe + 0.2, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2); arabic(c, 'إن الصلاة كانت على المؤمنين كتابا موقوتا', 235, a2, 62);
      bigWord27(c, '« LA PRIÈRE DEMEURE, POUR LES CROYANTS,', 350, a2 * ramp(t, tDm - 0.6, 0.3), 42); bigWord27(c, 'UNE PRESCRIPTION', 430, a2 * ramp(t, tPs - 0.6, 0.3), 62, '#f6c453');
      bigWord27(c, 'À DES TEMPS DÉTERMINÉS »', 505, a2 * ramp(t, tDt - 0.8, 0.3), 58, '#f6c453'); caption(c, 'An-Nisa, verset 103', 565, a2, 30);
    },
  },
  // 11. the lesson: the deed Allah loves most is prayer at its time (Bukhari 527, Muslim 85); the game can wait… your prayer, no
  lesson: {
    grade: 'rgba(255,215,175,0.07)',
    draw(c, t, d) {
      const tPr = at('lesson', 'prophete', 0, 0.4), tUv = at('lesson', 'uvre', 0, 3.6), tAl = at('lesson', 'allah', 0, 5.0), tHe = at('lesson', 'heure', 0, 6.6), tPc = at('lesson', 'prochaine', 0, 7.8), tAp = at('lesson', 'appel', 0, 9.2), tJe = at('lesson', 'jeu', 0, 9.8), tAt = at('lesson', 'attendre', 0, 10.6), tNo = at('lesson', 'non', 0, 11.8);
      shots(c, t, [
        [0, (cc, q) => homeS7(cc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, tPc))), cx: 820, cy: 1360, sun: lerp(1.32, 1.5, seg(q, 0, tPc)), clock: lerp(300, 305, seg(q, 0, tPc)), mats: { a: 1, b: 1 }, sofaTablet: { on: 0 },
          items: both7(papiAt7(cc, t, { pose: 'kneel', beads: 1 }), push => push(AYY7, () => ayoubS7(cc, t, { x: AYX7, y: AYY7, pose: 'kneel', dir: 1 }))) })],
        [tPc - 0.3, (cc, q) => homeS7(cc, t, { z: lerp(0.95, 0.9, ease(seg(q, 0, d - tPc))), cx: 720, cy: 1320, sun: lerp(1.5, 1.75, seg(q, 0, d - tPc)), clock: 306, mats: { a: 1, b: 1, bGlow: 0.5 }, sofaTablet: { on: 0 },
          items: both7(papiAt7(cc, t, { pose: 'kneel', beads: 1 }), push => push(AYY7, () => ayoubS7(cc, t, { x: AYX7, y: AYY7, pose: 'kneel', dir: 1 }))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tPc - 0.4, 0.25)); topShadeS4(c, a1);
      bigWord27(c, 'L\'ŒUVRE LA PLUS AIMÉE D\'ALLAH ?', 275, a1 * ramp(t, tUv - 0.6, 0.3), 54); caption(c, 'le Prophète, paix et bénédictions sur lui — Bukhari 527, Muslim 85', 335, a1, 26);
      arabic(c, 'الصلاة على وقتها', 440, a1 * ramp(t, tHe - 0.8, 0.3), 80); bigWord27(c, '« LA PRIÈRE À SON HEURE »', 545, a1 * ramp(t, tHe - 0.5, 0.3), 66, '#f6c453');
      const a2 = ramp(t, tPc - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2);
      bigWord27(c, 'À L\'APPEL DE LA PRIÈRE…', 280, a2 * ramp(t, tAp - 0.6, 0.3), 64); bigWord27(c, 'LE JEU PEUT ATTENDRE', 390, a2 * ramp(t, tAt - 0.6, 0.3), 76, '#f6c453'); bigWord27(c, 'TA PRIÈRE, NON.', 495, a2 * ramp(t, tNo - 0.6, 0.3), 92, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(250,215,175,0.04)',
    draw(c, t, d) {
      heroS7(c, 60 + t, { z: lerp(1.04, 1.0, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaTextS1(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(250,215,175,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) heroS7(c, 60 + t + 7, { z: lerp(1.0, 0.96, seg(t, 0, d - 0.8)) }); else heroS7(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaTextS1(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTextsS7(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      heroS7(c, 3, { z: 1.1, cx: 780, cy: 1360 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS7(c, 1);
      textS(c, 'IL A DIT « ENCORE UNE PARTIE »…', 250, 1, '700 56px Lora', 56, '#fff6e0', 24);
      textGlow(c, 'ET LE SOLEIL SE COUCHAIT', W / 2, 368, '700 74px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et ce petit tapis vert l\'attendait', W / 2, 466, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'إن الصلاة كانت على المؤمنين كتابا موقوتا', 1660, 1, 64);
      textGlow(c, 'An-Nisa, verset 103', W / 2, 1790, 'italic 500 50px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
