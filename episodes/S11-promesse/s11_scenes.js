
// ---------- « Mises en situation » episode 11 scenes
// someone walking from p0 to p1 at speed v (px/s) from time q0: position, distance, moving?, arrived?
const walkS11 = (q, q0, p0, p1, v = 240) => { const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), dist = Math.min(L, Math.max(0, q - q0) * v), k = L ? dist / L : 1;
  return { x: lerp(p0[0], p1[0], k), y: lerp(p0[1], p1[1], k), dist, moving: q > q0 && dist < L, done: dist >= L }; };
const both11 = (...f) => push => f.forEach(g => g && g(push));
const amineAt11 = (c, T, o) => push => push(o.y, () => amineS11(c, T, NXS({ h: aH11(o.y) }, o)));
const safaAt11 = (c, T, o) => push => push(o.y, () => safaS11(c, T, NXS({ h: sH11(o.y) }, o)));
const sleepItem11 = (c, T, o = {}) => push => push(1600, () => safaSleepS11(c, T, o)); // drawn with the sofa layer (after the sofa itself, which is part of the room)
// the lamp light pooling in the evening / night shots
const lampPost11 = (x, y, r, k) => c2 => { if (k <= 0) return; c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, x, y, r, '#ffd8a0', 0.22 * k); c2.restore(); };
// the park: positions are on the lawn; heights follow hP11
const kidP11 = (c, T, base, sh, o) => push => push(o.y, () => kidS3(c, T, base, sh, NXS({ h: hP11(o.y) * (o.k || 0.95) }, o)));

const SCENES = {
  // 1. HOOK — he had promised his little sister to take her to the park… and she waited for him all afternoon, her kite in her arms
  hook: {
    grade: 'rgba(255,215,180,0.05)',
    draw(c, t, d) {
      const tAt = at('hook', 'attendu', 0, 5.0), tCe = at('hook', 'cerf', 0, 7.1);
      heroS11(c, t, { z: lerp(1.45, 1.55, ease(seg(t, 0, d))), clock: 300 + 25 * ease(seg(t, tAt - 0.5, d)), s: { kiteGlow: 0.6 * ramp(t, tCe - 0.4, 0.6) } });
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTextsS11(c, 1 - ramp(t, tAt - 0.6, 0.25));
      const a2 = ramp(t, tAt - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET ELLE L\'A ATTENDU', 'TOUT L\'APRÈS-MIDI', a2, 260, 80, 84, ramp(t, tAt + 0.3, 0.3)); seriesTagS11(c, a2);
    },
  },
  // 2. a situation of every day; the open loop: this red kite… wait to see what she had written on it
  promise: {
    grade: 'rgba(255,220,185,0.04)',
    draw(c, t, d) {
      const tJo = at('promise', 'jours', 0, 2.3), tCe = at('promise', 'cerf', 0, 3.5), tEc = at('promise', 'ecrit', 0, 7.2);
      shots(c, t, [
        [0, (cc, q) => homeS11(cc, t, { sun: 0.95, clock: 290, lamp: 0.6, z: lerp(0.9, 0.95, ease(seg(q, 0, tCe))), cx: 700, cy: 1220, items: safaPoufS11(cc, t, {}) })],
        [tCe - 0.3, (cc, q) => kiteCloseS11(cc, t, { bg: 'dusk', glow: ramp(q, 0.2, 0.6) * (0.75 + 0.25 * Math.sin(q * 3)), rot: -0.05 + 0.03 * Math.sin(q * 1.3), z: lerp(0.95, 1.1, ease(seg(q, 0, d - tCe))), cy: 1240 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tCe - 0.4, 0.25)); quoteS4(c, 'UNE SITUATION', 'DE TOUS LES JOURS', a0, 260, 76, 80, ramp(t, tJo - 0.6, 0.3)); seriesTagS11(c, a0);
      caption(c, 'mise en situation — histoire inventée, leçon du Coran', 480, a0, 30);
      const a1 = ramp(t, tCe - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'CE CERF-VOLANT ROUGE…', 'QU\'AVAIT-ELLE ÉCRIT DESSUS ?', a1, 260, 72, 62, ramp(t, tEc - 0.8, 0.3));
    },
  },
  // 3. Friday evening, Safa, six, shows her big brother the kite she made. « Amine, will you teach me to fly it? » He smiles: « Promise. Tomorrow, two o'clock, at the park. »
  friday: {
    grade: 'rgba(255,210,170,0.06)',
    draw(c, t, d) {
      const tVe = at('friday', 'vendredi', 0, 0.2), tMo = at('friday', 'montre', 0, 2.6), tFa = at('friday', 'fabrique', 0, 5.9), tAm = at('friday', 'amine', 0, 6.9), tVo = at('friday', 'voler', 0, 9.2),
        tSo = at('friday', 'sourit', 0, 10.7), tPr = at('friday', 'promis', 0, 11.7), tDe = at('friday', 'demain', 0, 12.7), tPa = at('friday', 'parc', 0, 14.8);
      const NIGHT = { sun: 2, clock: 480, lamp: 1.3 }, SX = 800, SY = 1560;
      const amSofa = (cc, q, o = {}) => push => push(1600, () => amineS11(cc, t, NXS({ x: BOYSOFA.x, y: BOYSOFA.y, h: 480, pose: 'sit', dir: 1, phone: o.phone === undefined ? 0.8 : o.phone }, o)));
      shots(c, t, [
        [0, (cc, q) => { const s = walkS11(q, 0.3, [1350, 1600], [SX, SY], 230);
          homeS11(cc, t, NXS(NIGHT, { z: lerp(0.92, 0.98, ease(seg(q, 0, tAm))), cx: 820, cy: 1240, items: both11(amSofa(cc, q), safaAt11(cc, t, { x: s.x, y: s.y, dir: -1, walk: s.moving ? stepOf(s.dist, sH11(s.y) * 0.82) : undefined, kite: s.done ? 'up' : 'hug', reach: 0.7 * ramp(q, tMo, 0.5) })),
            post: lampPost11(717, 970, 600, 1) })); }],
        [tAm - 0.3, (cc, q) => { const qq = q + tAm - 0.3, up = ramp(qq, tAm, 0.5);
          homeS11(cc, t, NXS(NIGHT, { z: lerp(1.6, 1.68, ease(seg(q, 0, tSo - tAm))), cx: 640, cy: 1170, items: both11(amSofa(cc, q, { phone: 0.8 * (1 - ramp(qq, tAm + 0.3, 0.5)) }), safaAt11(cc, t, { x: SX, y: SY, dir: -1, kite: 'up', reach: 0.7 + 0.25 * up, talk: qq < tVo + 0.6 ? 1 : 0, kiteGlow: 0.3 * up })),
            post: lampPost11(717, 970, 600, 1) })); }],
        [tSo - 0.3, (cc, q) => { const qq = q + tSo - 0.3, pr = ramp(qq, tPr - 0.2, 0.5);
          homeS11(cc, t, NXS(NIGHT, { z: lerp(1.75, 1.85, ease(seg(q, 0, d - tSo))), cx: 600, cy: 1150, items: both11(amSofa(cc, q, { phone: undefined, reach: 0.55 * pr, lean: 0.05 * pr }), safaAt11(cc, t, { x: SX, y: SY, dir: -1, kite: 'up', reach: 0.95, kiteGlow: 0.6 * pr, laugh: 0.6 * ramp(qq, tPr + 0.4, 0.4) })),
            post: c2 => { lampPost11(717, 970, 600, 1)(c2); const k = ramp(qq, tPr, 0.6); if (k > 0) { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 640, 1180, 340, '#ffe0a0', 0.25 * k); c2.restore(); } } })); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tAm - 0.4, 0.25)); quoteS4(c, 'VENDREDI SOIR…', 'LE CERF-VOLANT DE SAFA', a1, 260, 80, 72, ramp(t, tFa - 1.2, 0.3)); caption(c, 'Safa, 6 ans — Amine, 13 ans', 470, a1 * ramp(t, tMo, 0.4), 32);
      const a2 = ramp(t, tAm - 0.3, 0.25) * (1 - ramp(t, tSo - 0.4, 0.25)); quoteS4(c, '« AMINE, TU M\'APPRENDS', 'À LE FAIRE VOLER ? »', a2, 260, 70, 80, ramp(t, tVo - 0.6, 0.3));
      const a3 = ramp(t, tSo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« PROMIS.', 'DEMAIN, 14 H, AU PARC. »', a3, 260, 100, 78, ramp(t, tDe - 0.3, 0.3));
    },
  },
  // 4. Saturday noon, his phone buzzes. His friends: « Football match at two, you in? » Amine looks at Safa, already in her coat, the kite in her hand… then he grabs his ball
  phone: {
    grade: 'rgba(255,235,205,0.04)',
    draw(c, t, d) {
      const tSa = at('phone', 'samedi', 0, 0.2), tVi = at('phone', 'vibre', 0, 2.1), tMa = at('phone', 'match', 0, 4.2), tLa = at('phone', 'la', 0, 6.9), tAm = at('phone', 'amine', 0, 8.1), tRe = at('phone', 'regarde', 0, 8.5),
        tMn = at('phone', 'manteau', 0, 10.0), tPu = at('phone', 'puis', 0, 12.8), tAt = at('phone', 'attrape', 0, 13.3), tBa = at('phone', 'ballon', 0, 14.1);
      const NOON = { sun: 0.25, clock: 5, lamp: 0.3 }, AX = 760, AY = 1600, BX = 900;
      shots(c, t, [
        [0, (cc, q) => chatS11(cc, t, { vib: (1 - ramp(q, tVi + 0.8, 0.4)) * ramp(q, tVi - 0.4, 0.2) + 0.7 * Math.max(0, 1 - Math.abs(q - tMa) * 2.5), n: lerp(0, 1, ramp(q, tMa - 0.3, 0.4)) + ramp(q, tLa - 0.5, 0.4) + ramp(q, tLa + 0.4, 0.4), z: lerp(1.0, 1.05, ease(seg(q, 0, tAm))) })],
        [tAm - 0.3, (cc, q) => { const qq = q + tAm - 0.3, pick = ramp(qq, tAt - 0.1, 0.5), got = qq > tAt + 0.45, tr = turnDir(qq, tPu - 0.2, -1, 1, 0.5);
          homeS11(cc, t, NXS(NOON, { z: lerp(1.12, 1.18, ease(seg(q, 0, d - tAm))), cx: 470, cy: 1230, ball: got ? false : { x: BX, y: AY + 6 },
            items: both11(amineAt11(cc, t, { x: AX, y: AY, dir: tr, phone: got ? undefined : (qq < tPu ? 0.6 : undefined), lean: got ? 0.02 : 0.16 * Math.sin(Math.PI * pick), reach: got ? 0.3 : 0, ball: got ? 'hand' : undefined }),
              safaAt11(cc, t, { x: 120, y: 1540, dir: 1, kite: 'hug', kiteGlow: 0.5 * ramp(qq, tMn, 0.5) * (1 - ramp(qq, tPu, 0.5)) })) })); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tMa - 0.5, 0.25)); quoteS4(c, 'SAMEDI MIDI…', 'SON TÉLÉPHONE VIBRE', a1, 260, 84, 78, ramp(t, tVi - 0.5, 0.3));
      const a2 = ramp(t, tAm - 0.3, 0.25) * (1 - ramp(t, tPu - 0.4, 0.25)); quoteS4(c, 'SAFA EST DÉJÀ PRÊTE,', 'LE CERF-VOLANT À LA MAIN…', a2, 260, 70, 66, ramp(t, tMn - 0.3, 0.3));
      const a3 = ramp(t, tPu - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '… PUIS IL ATTRAPE', 'SON BALLON', a3, 260, 80, 96, ramp(t, tBa - 0.5, 0.3));
    },
  },
  // 5. « Shall we go, Amine? » He doesn't even look at her: « Later, Safa. Just one match, promise. » And the door closes
  door: {
    grade: 'rgba(255,230,200,0.05)',
    draw(c, t, d) {
      const tVa = at('door', 'va', 0, 0.7), tRe = at('door', 'regarde', 0, 3.0), tPl = at('door', 'plus', 0, 4.6), tTa = at('door', 'tard', 0, 5.1), tMa = at('door', 'match', 0, 6.9), tPr = at('door', 'promis', 0, 7.5),
        tPo = at('door', 'porte', 0, 9.3), tRf = at('door', 'referme', 0, 9.8);
      const NOON = { sun: 0.3, clock: 10, lamp: 0.3 }, SX = 20, SY = 1560, DX = -250, DY = 1478;
      shots(c, t, [
        [0, (cc, q) => { const a = walkS11(q, 0.5, [760, 1610], [DX + 60, DY], 250);
          homeS11(cc, t, NXS(NOON, { z: lerp(1.08, 1.14, ease(seg(q, 0, tPl))), cx: 260, cy: 1230, door: ramp(q, tRe, 0.8),
            items: both11(safaAt11(cc, t, { x: SX, y: SY, dir: turnDir(q, 1.6, 1, -1, 0.5), kite: 'up', reach: 0.8, talk: q < tVa + 0.8 ? 1 : 0 }),
              amineAt11(cc, t, { x: a.x, y: a.y, dir: -1, walk: a.moving ? stepOf(a.dist, aH11(a.y) * 0.82) : undefined, ball: 'hand' })) })); }],
        [tPl - 0.3, (cc, q) => { const qq = q + tPl - 0.3;
          homeS11(cc, t, NXS(NOON, { z: lerp(1.75, 1.82, ease(seg(q, 0, tPo - tPl))), cx: -110, cy: 1170, door: 1,
            items: both11(safaAt11(cc, t, { x: SX, y: SY, dir: -1, kite: qq < tMa ? 'up' : 'low', reach: 0.8 * (1 - ramp(qq, tTa, 0.6)) }),
              amineAt11(cc, t, { x: DX + 60, y: DY, dir: turnDir(qq, tPl - 0.4, -1, 1, 0.4), ball: 'hand', reach: 0.3 * ramp(qq, tPl, 0.3) * (1 - ramp(qq, tPr + 0.4, 0.4)) })) })); }],
        [tPo - 0.4, (cc, q) => { const qq = q + tPo - 0.4;
          homeS11(cc, t, NXS(NOON, { z: lerp(1.3, 1.36, ease(seg(q, 0, d - tPo))), cx: 60, cy: 1220, door: 1 - ease(seg(qq, tRf - 0.3, tRf + 0.4)),
            items: safaAt11(cc, t, { x: SX, y: SY, dir: -1, kite: 'low', lean: 0.06 * ramp(qq, tRf + 0.3, 0.6) }) })); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tPl - 0.4, 0.25)); quoteS4(c, '« ON Y VA, AMINE ? »', 'IL NE LA REGARDE MÊME PAS', a1, 260, 76, 62, ramp(t, tRe - 0.3, 0.3));
      const a2 = ramp(t, tPl - 0.3, 0.25) * (1 - ramp(t, tPo - 0.5, 0.25)); quoteS4(c, '« PLUS TARD, SAFA.', 'JUSTE UN MATCH, PROMIS. »', a2, 260, 80, 70, ramp(t, tMa - 0.4, 0.3));
      const a3 = ramp(t, tPo - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET LA PORTE', 'SE REFERME', a3, 260, 84, 96, ramp(t, tRf - 0.3, 0.3));
      if (t > tRf - 0.1 && t < tRf + 0.8) { const k = Math.sin(Math.PI * seg(t, tRf - 0.1, tRf + 0.8)); textGlow(c, 'CLAC', 300, 900, 'italic 700 64px Lora', '#fff1d6', 0.9 * k, '#000', 12); }
    },
  },
  // 6. at the park, Amine runs and scores with his friends. At home, the hours go by: two… three… five o'clock. Safa doesn't leave the window
  wait: {
    grade: 'rgba(255,225,190,0.05)',
    draw(c, t, d) {
      const tCo = at('wait', 'court', 0, 1.4), tMq = at('wait', 'marque', 0, 1.9), tMa = at('wait', 'maison', 0, 4.2), tHe = at('wait', 'heures', 0, 5.2), tQa = at('wait', 'quatorze', 0, 6.6), tQi = at('wait', 'quinze', 0, 8.1),
        tDs = at('wait', 'dixsept', 0, 9.4), tSa = at('wait', 'safa', 0, 10.8), tFe = at('wait', 'fenetre', 0, 12.2);
      shots(c, t, [
        [0, (cc, q) => { const kick = tMq - 0.15, run = Math.min(q, kick), ax = 300 + run * 330, ay = 1640, dist = run * 330, kq = seg(q, kick, kick + 0.7), cel = ramp(q, kick + 0.8, 0.4);
          const bx = q < kick ? ax + 70 : lerp(ax + 70, 1460, ease(kq)), by = q < kick ? ay - 20 : lerp(ay - 20, 1300, ease(kq)) - 160 * Math.sin(Math.PI * kq), br = ballR11(ay) * lerp(1, 0.75, ease(kq));
          const fx = 300 + Math.min(q, kick + 1.2) * 300 - 280, fy = 1530, gk = ramp(q, kick + 0.2, 0.35);
          parkS11(cc, t, { tod: 0.45, z: lerp(0.86, 0.9, ease(seg(q, 0, tMa))), cx: lerp(840, 1110, ease(seg(q, 0.2, kick + 0.7))), cy: 1300,
            items: both11(kidP11(cc, t, KIDA3, SH_KA, { x: fx, y: fy, dir: 1, k: 0.98, walk: stepOf(Math.min(q, kick + 1.2) * 300, hP11(fy) * 0.98 * 0.82), armUp: 0.7 * cel, ph: 4 }),
              kidP11(cc, t, KIDB3, SH_KB, { x: 1470 + 30 * gk, y: 1410, dir: -1, k: 0.96, reach: 0.9 * gk, lean: -0.25 * gk, ph: 5 }),
              push => push(ay, () => amineS11(cc, t, { x: ax, y: ay, h: hP11(ay) * 1.06, dir: 1, walk: q < kick ? stepOf(dist, hP11(ay) * 1.06 * 0.82) : undefined, reach: q > kick && q < kick + 0.5 ? 0.4 : 0, armUp: 0.95 * cel, laugh: 0.6 * cel })),
              push => push(q < kick + 0.4 ? ay + 1 : 1381, () => ballS11(cc, bx, by - br, br, (q < kick ? dist : 300 + kq * 900) / br, q < kick ? ay : undefined))) }); }],
        [tMa - 0.3, (cc, q) => { const qq = q + tMa - 0.3, cl = qq < tQa ? lerp(80, 120, ramp(qq, tMa, 1.5)) : qq < tQi ? lerp(120, 180, ease(seg(qq, tQa + 0.2, tQi))) : lerp(180, 300, ease(seg(qq, tQi + 0.2, tDs))), sun = lerp(0.3, 1.0, clamp((cl - 80) / 220));
          homeS11(cc, t, { sun, clock: cl, lamp: 0.4, z: lerp(1.22, 1.32, ease(seg(q, 0, d - tMa))), cx: 900, cy: 1090, items: safaPoufS11(cc, t, { kiteGlow: 0.4 * ramp(qq, tSa, 0.6) }) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tMa - 0.4, 0.25)); quoteS4(c, 'AU PARC,', 'AMINE MARQUE !', a1, 260, 84, 96, ramp(t, tMq - 0.2, 0.3));
      const a2 = ramp(t, tMa - 0.3, 0.25) * (1 - ramp(t, tQa - 0.55, 0.25)); quoteS4(c, 'À LA MAISON…', 'LES HEURES PASSENT', a2, 260, 84, 80, ramp(t, tHe - 0.3, 0.3));
      const a3 = ramp(t, tQa - 0.25, 0.25) * (1 - ramp(t, tSa - 0.4, 0.25)); if (a3 > 0) { topShadeS4(c, a3); const lab = t < tQi - 0.1 ? '14 H' : t < tDs - 0.1 ? '15 H' : '17 H', pop = t < tQi - 0.1 ? tQa : t < tDs - 0.1 ? tQi : tDs;
        bigWord27(c, lab, 330, a3, 130 * (0.85 + 0.15 * ease(seg(t, pop - 0.1, pop + 0.25))), '#f6c453'); }
      const a4 = ramp(t, tSa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'SAFA NE QUITTE PAS', 'LA FENÊTRE', a4, 260, 80, 96, ramp(t, tFe - 0.5, 0.3));
    },
  },
  // 7. when Amine comes home, it's night. On the sofa, Safa has fallen asleep in her coat, the kite held tight against her
  asleep: {
    grade: 'rgba(200,205,255,0.05)',
    draw(c, t, d) {
      const tRe = at('asleep', 'rentre', 0, 1.0), tNu = at('asleep', 'nuit', 0, 2.2), tCa = at('asleep', 'canape', 0, 3.4), tEn = at('asleep', 'endormie', 0, 4.8), tCe = at('asleep', 'cerf', 0, 6.9), tSe = at('asleep', 'serre', 0, 7.6);
      const NIGHT = { sun: 2, clock: 570, lamp: 1.3 };
      shots(c, t, [
        [0, (cc, q) => { const a = walkS11(q, tRe - 0.1, [-250, 1478], [760, 1590], 220), st = a.done ? ramp(q, tRe + 4.4, 0.6) : 0;
          homeS11(cc, t, NXS(NIGHT, { z: lerp(0.92, 0.97, ease(seg(q, 0, tCa))), cx: 280, cy: 1250, door: ramp(q, 0.1, 0.6) * (1 - ramp(q, tRe + 1.6, 0.6)), doorLight: 0.5 * (1 - ramp(q, tRe + 1.6, 0.6)),
            items: both11(sleepItem11(cc, t, {}), q > tRe - 0.2 ? amineAt11(cc, t, { x: a.x, y: a.y, dir: 1, walk: a.moving ? stepOf(a.dist, aH11(a.y) * 0.82) : undefined, ball: 'hand', lean: -0.03 * st }) : null),
            post: lampPost11(717, 970, 620, 1) })); }],
        [tCa - 0.3, (cc, q) => { const qq = q + tCa - 0.3;
          homeS11(cc, t, NXS(NIGHT, { z: lerp(1.9, 2.02, ease(seg(q, 0, d - tCa))), cx: 340, cy: 1210, items: sleepItem11(cc, t, { zz: ramp(qq, tEn, 0.6), kiteGlow: 0.6 * ramp(qq, tCe - 0.3, 0.5) }), post: lampPost11(717, 970, 620, 1.2) })); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tCa - 0.4, 0.25)); quoteS4(c, 'QUAND AMINE RENTRE…', 'IL FAIT NUIT', a1, 260, 76, 96, ramp(t, tNu - 0.4, 0.3));
      const a2 = ramp(t, tCa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'SAFA S\'EST ENDORMIE…', 'LE CERF-VOLANT SERRÉ CONTRE ELLE', a2, 260, 76, 54, ramp(t, tSe - 0.8, 0.3));
    },
  },
  // 8. PEAK / PROMISE PAID — he takes it gently, and turns it over. On the back, in felt pen, she had written: « Saturday, with my big brother. » With two stick people holding hands. Amine feels his throat tighten
  kite: {
    grade: 'rgba(205,205,255,0.05)',
    draw(c, t, d) {
      const tPr = at('kite', 'prend', 0, 0.6), tRt = at('kite', 'retourne', 0, 2.3), tFe = at('kite', 'feutre', 0, 4.1), tEc = at('kite', 'ecrit', 0, 5.5), tSm = at('kite', 'samedi', 0, 6.4), tFr = at('kite', 'frere', 0, 8.1),
        tBo = at('kite', 'bonshommes', 0, 10.1), tMa = at('kite', 'main', 0, 12.0), tGo = at('kite', 'gorge', 0, 13.6), tSe = at('kite', 'serrer', 0, 14.2);
      const NIGHT = { sun: 2, clock: 575, lamp: 1.3 }, AX = 600, AY = 1520;
      shots(c, t, [
        [0, (cc, q) => { const take = ramp(q, tPr - 0.2, 0.6), got = q > tPr + 0.5;
          homeS11(cc, t, NXS(NIGHT, { z: lerp(1.55, 1.6, ease(seg(q, 0, tRt))), cx: 430, cy: 1200, items: both11(sleepItem11(cc, t, { kite: !got }),
            amineAt11(cc, t, { x: AX, y: AY, dir: -1, lean: got ? 0.04 : 0.14 * take, reach: got ? 0.75 : 0.6 * take, kite: got ? { rot: 0.1, glowK: 0.3 } : undefined })), post: lampPost11(717, 970, 620, 1) })); }],
        [tRt - 0.3, (cc, q) => { const qq = q + tRt - 0.3, fl = ease(seg(qq, tRt - 0.1, tRt + 0.9)), wr = seg(qq, tFe, tFr) * 0.8 + 0.2 * seg(qq, tBo - 0.4, tBo + 0.3), zb = ease(seg(qq, tBo - 0.5, tBo + 0.5));
          kiteCloseS11(cc, t, { bg: 'night', flip: fl, write: fl > 0.5 ? wr : 0, hands: AMINE11, glow: 0.5 + 0.3 * ramp(qq, tFr - 0.3, 0.5), z: lerp(1.0, 1.08, ease(seg(q, 0, tBo - tRt))) * (1 + 0.12 * zb), cy: lerp(1210, 1290, zb), rot: 0.02 * Math.sin(qq * 1.3) }); }],
        [tGo - 0.4, (cc, q) => { const qq = q + tGo - 0.4;
          homeS11(cc, t, NXS(NIGHT, { z: lerp(1.4, 1.46, ease(seg(q, 0, d - tGo))), cx: 610, cy: 1180, items: both11(sleepItem11(cc, t, { kite: false }), push => push(1530, () => amineS11(cc, t, { x: 690, y: 1530, h: aH11(1530), dir: -1, pose: 'kneel', lean: 0.1 * ramp(qq, tGo, 0.6), kite: { rot: -0.15, back: true, glowK: 0.4 } }))),
            post: lampPost11(717, 970, 620, 1.3) })); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tRt - 0.4, 0.25)); quoteS4(c, 'IL LE PREND DOUCEMENT…', 'ET LE RETOURNE', a1, 260, 76, 90, ramp(t, tRt - 0.5, 0.3));
      const a2 = ramp(t, tRt - 0.3, 0.25) * (1 - ramp(t, tBo - 0.5, 0.25)); quoteS4(c, 'AU DOS, AU FEUTRE :', '« SAMEDI, AVEC MON GRAND FRÈRE »', a2, 260, 72, 56, ramp(t, tSm - 0.3, 0.3));
      const a3 = ramp(t, tBo - 0.4, 0.25) * (1 - ramp(t, tGo - 0.5, 0.25)); quoteS4(c, 'DEUX BONSHOMMES', 'QUI SE TIENNENT LA MAIN', a3, 260, 80, 70, ramp(t, tMa - 0.6, 0.3));
      const a4 = ramp(t, tGo - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'AMINE SENT', 'SA GORGE SE SERRER', a4, 260, 84, 84, ramp(t, tSe - 0.5, 0.3));
    },
  },
  // 9. the next morning, it's him who wakes her: « Come, Safa. A promise is a promise. » At the park, the kite goes up, up… and Safa bursts out laughing
  morning: {
    grade: 'rgba(255,240,210,0.05)',
    draw(c, t, d) {
      const tLe = at('morning', 'lendemain', 0, 0.4), tRe = at('morning', 'reveille', 0, 2.8), tVi = at('morning', 'viens', 0, 3.8), tPm = at('morning', 'promesse', 1, 7.0), tPa = at('morning', 'parc', 0, 8.7),
        tM1 = at('morning', 'monte', 0, 10.2), tM2 = at('morning', 'monte', 1, 10.8), tEc = at('morning', 'eclate', 0, 12.1), tRi = at('morning', 'rire', 0, 12.8);
      shots(c, t, [
        [0, (cc, q) => { const wake = ramp(q, tRe - 0.2, 0.6);
          homeS11(cc, t, { sun: 0.02, clock: 480, lamp: 0, z: lerp(1.3, 1.36, ease(seg(q, 0, tPa))), cx: 470, cy: 1200,
            items: both11(wake < 0.5 ? sleepItem11(cc, t, { kite: false, arm: false }) : push => push(1600, () => safaS11(cc, t, { x: 300, y: SOFA.seat - 14, h: 400, pose: 'sit', dir: 1 })),
              amineAt11(cc, t, { x: 720, y: 1560, dir: -1, kite: { rot: 0.1 }, reach: 0.65 + 0.15 * ramp(q, tVi, 0.4), lean: 0.05 * wake })),
            post: c2 => { const k = ramp(q, tPm - 0.4, 0.6); if (k > 0) { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 520, 1200, 380, '#fff0c0', 0.22 * k); c2.restore(); } } }); }],
        [tPa - 0.3, (cc, q) => { const qq = q + tPa - 0.3, up = ease(seg(qq, tM1 - 0.6, tM2 + 0.8)), kx = lerp(920, 1060, up) + 14 * Math.sin((t + 100) * 1.1), ky = lerp(1050, -150, up) + 12 * Math.sin((t + 100) * 1.4), laugh = ramp(qq, tEc - 0.2, 0.4);
          const camY = lerp(1260, 640, ease(seg(qq, tM1 - 0.7, tM2 + 0.6))) + (1260 - 640) * ease(seg(qq, tEc - 0.6, tEc + 0.3)) * 0.9, SY = 1700;
          parkS11(cc, t, { tod: 0, goal: false, z: lerp(0.92, 0.98, ease(seg(q, 0, d - tPa))), cx: 640, cy: camY,
            items: both11(push => push(1660, () => amineS11(cc, t, { x: 440, y: 1660, h: hP11(1660) * 1.06, dir: 1, armUp: 0.85, laugh: 0.4 * laugh })),
              push => push(SY, () => safaS11(cc, t, { x: 650, y: SY, h: hP11(SY) * 0.66, dir: 1, armUp: 0.55, string: [kx - 30, ky + 120], laugh, ph: 2 })),
              push => push(-9999, () => kiteS11(cc, kx, ky, 0.9, 0.3 + 0.08 * Math.sin((t + 100) * 1.2), t, { tA: 0.5, wave: 1.2 }))),
            post: c2 => { if (laugh > 0) { const [hx, hy] = headS8({ x: 650, y: SY, h: hP11(SY) * 0.66 }); haS3(c2, hx, hy - 10, laugh, t, 1, 40); } } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tVi - 0.4, 0.25)); quoteS4(c, 'LE LENDEMAIN MATIN,', 'C\'EST LUI QUI LA RÉVEILLE', a1, 260, 76, 66, ramp(t, tRe - 0.6, 0.3));
      const a2 = ramp(t, tVi - 0.3, 0.25) * (1 - ramp(t, tPa - 0.4, 0.25)); quoteS4(c, '« VIENS, SAFA. UNE PROMESSE,', 'C\'EST UNE PROMESSE. »', a2, 260, 60, 80, ramp(t, tPm - 0.8, 0.3));
      const a3 = ramp(t, tPa - 0.3, 0.25) * (1 - ramp(t, tEc - 0.4, 0.25)); quoteS4(c, 'LE CERF-VOLANT MONTE,', 'MONTE…', a3, 260, 76, 100, ramp(t, tM2 - 0.3, 0.3));
      const a4 = ramp(t, tEc - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET SAFA', 'ÉCLATE DE RIRE', a4, 260, 84, 96, ramp(t, tRi - 0.6, 0.3));
    },
  },
  // 10. the question to the viewer; the Qur'an: « And fulfil the covenant: the covenant will be asked about » (Al-Isra 34)
  question: {
    grade: 'rgba(255,235,205,0.06)',
    draw(c, t, d) {
      const tCb = at('question', 'combien', 0, 1.1), tPm = at('question', 'promis', 0, 2.8), tPa = at('question', 'parole', 0, 4.8), tCo = at('question', 'coran', 0, 5.9), tRm = at('question', 'remplissez', 0, 7.4), tEn = at('question', 'engagement', 0, 8.1),
        tIn = at('question', 'interroge', 0, 9.9);
      shots(c, t, [
        [0, (cc, q) => { const kx = 1000 + 14 * Math.sin((t + 100) * 1.1), ky = 620 + 12 * Math.sin((t + 100) * 1.4), SY = 1700;
          parkS11(cc, t, { tod: 0, goal: false, z: lerp(0.84, 0.88, ease(seg(q, 0, tCo))), cx: 700, cy: 1100, dim: 0.35,
            items: both11(push => push(1660, () => amineS11(cc, t, { x: 440, y: 1660, h: hP11(1660) * 1.06, dir: 1, armUp: 0.5 })), push => push(SY, () => safaS11(cc, t, { x: 650, y: SY, h: hP11(SY) * 0.66, dir: 1, armUp: 0.55, string: [kx - 30, ky + 120], ph: 2 })),
              push => push(-9999, () => kiteS11(cc, kx, ky, 0.9, 0.3 + 0.08 * Math.sin((t + 100) * 1.2), t, { tA: 0.5, wave: 1.2 }))) }); }],
        [tCo - 0.3, (cc, q) => skyKiteS11(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, d - tCo))), dim: 0.4, glow: ramp(q, tIn - tCo, 0.8) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShadeS4(c, a1); bigWord27(c, 'ET TOI…', 280, a1, 76); bigWord27(c, 'COMBIEN DE FOIS AS-TU DIT', 380, a1 * ramp(t, tCb - 0.4, 0.3), 56, '#f6c453');
      bigWord27(c, '« PROMIS »… SANS TENIR PAROLE ?', 465, a1 * ramp(t, tPm - 0.3, 0.3), 54, '#f6c453'); caption(c, 'ta réponse en commentaire', 545, a1 * ramp(t, tPa + 0.2, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2); arabic(c, 'وأوفوا بالعهد', 225, a2, 78);
      arabic(c, 'إن العهد كان مسئولا', 325, a2 * ramp(t, tIn - 0.8, 0.3), 66);
      bigWord27(c, '« REMPLISSEZ L\'ENGAGEMENT,', 415, a2 * ramp(t, tRm - 0.3, 0.3), 50); bigWord27(c, 'CAR ON SERA INTERROGÉ', 480, a2 * ramp(t, tIn - 0.6, 0.3), 54, '#f6c453');
      bigWord27(c, 'SUR LES ENGAGEMENTS »', 545, a2 * ramp(t, tIn - 0.2, 0.3), 46, '#f6c453'); caption(c, 'Al-Isra, verset 34', 610, a2, 30);
    },
  },
  // 11. the lesson: among the signs of the hypocrite, « when he promises, he breaks his promise » (Bukhari 33, Muslim 59); a promise, even to a child, counts
  lesson: {
    grade: 'rgba(255,230,200,0.07)',
    draw(c, t, d) {
      const tPr = at('lesson', 'prophete', 0, 0.4), tSi = at('lesson', 'signes', 0, 4.4), tHy = at('lesson', 'hypocrite', 0, 5.1), tPo = at('lesson', 'promet', 0, 7.0), tTi = at('lesson', 'tient', 0, 8.1),
        tUn = at('lesson', 'promesse', 1, 10.7), tEn = at('lesson', 'enfant', 0, 12.1), tCm = at('lesson', 'compte', 0, 13.0), tPs = at('lesson', 'promets', 0, 14.0), tTe = at('lesson', 'tenir', 0, 15.8), tTl = at('lesson', 'tiensla', 0, 16.8);
      shots(c, t, [
        [0, (cc, q) => heroS11(cc, t, { z: lerp(1.2, 1.26, ease(seg(q, 0, tUn))), cx: 900, cy: 990, dim: 0.5 })],
        [tUn - 0.5, (cc, q) => { const qq = q + tUn - 0.5, kx = 1000 + 14 * Math.sin((t + 100) * 1.1), ky = 720 + 12 * Math.sin((t + 100) * 1.4), SY = 1700, k = ramp(qq, tPs - 0.3, 0.8);
          parkS11(cc, t, { tod: 0.15, goal: false, z: lerp(1.0, 1.06, ease(seg(q, 0, d - tUn))), cx: 640, cy: 1180,
            items: both11(push => push(1680, () => amineS11(cc, t, { x: 500, y: 1680, h: hP11(1680) * 1.06, dir: 1, armUp: 0.45 + 0.1 * Math.sin(qq * 2) })), push => push(SY, () => safaS11(cc, t, { x: 680, y: SY, h: hP11(SY) * 0.66, dir: 1, armUp: 0.55, string: [kx - 30, ky + 120], laugh: 0.3, ph: 2 })),
              push => push(-9999, () => kiteS11(cc, kx, ky, 0.9, 0.3 + 0.08 * Math.sin((t + 100) * 1.2), t, { tA: 0.5, wave: 1.2 }))),
            post: c2 => { if (k > 0) { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 620, 1400, 520, '#ffe0a0', 0.22 * k); c2.restore(); sparkle(c2, t, kx, ky - 120, 8, 260, SEEDS11 + 40, 0.6 * k); } } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tUn - 0.6, 0.25)); topShadeS4(c, a1);
      bigWord27(c, 'LE PROPHÈTE A DIT :', 270, a1, 64); caption(c, 'paix et bénédictions sur lui — Bukhari 33, Muslim 59', 330, a1, 30);
      caption(c, 'parmi les signes de l\'hypocrite…', 395, a1 * ramp(t, tSi - 0.4, 0.3), 36);
      arabic(c, 'وإذا وعد أخلف', 480, a1 * ramp(t, tPo - 0.6, 0.3), 70); bigWord27(c, '« QUAND IL PROMET, IL NE TIENT', 570, a1 * ramp(t, tPo - 0.3, 0.3), 46, '#f6c453');
      bigWord27(c, 'PAS SA PROMESSE »', 635, a1 * ramp(t, tTi - 0.2, 0.3), 54, '#f6c453');
      const a2 = ramp(t, tUn - 0.5, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2);
      bigWord27(c, 'UNE PROMESSE, MÊME', 270, a2, 66); bigWord27(c, 'À UN ENFANT, ÇA COMPTE', 360, a2 * ramp(t, tEn - 0.5, 0.3), 60, '#f6c453'); bigWord27(c, 'NE PROMETS QUE CE QUE TU PEUX TENIR…', 450, a2 * ramp(t, tPs - 0.3, 0.3), 40); bigWord27(c, '… ET TIENS-LA', 545, a2 * ramp(t, tTl - 0.4, 0.3), 76, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(255,215,180,0.05)',
    draw(c, t, d) {
      heroS11(c, 60 + t, { z: lerp(1.55, 1.5, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaTextS1(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(255,215,180,0.05)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) heroS11(c, 60 + t + 7, { z: lerp(1.5, 1.46, seg(t, 0, d - 0.8)) }); else heroS11(c, 0, { z: 1.45 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaTextS1(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTextsS11(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      heroS11(c, 3, { z: 1.55, cx: 940, cy: 1150, s: { kiteGlow: 0.6 } });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS11(c, 1);
      textS(c, 'IL AVAIT PROMIS À SA PETITE SŒUR…', 250, 1, '700 54px Lora', 54, '#fff6e0', 24);
      textGlow(c, 'ELLE L\'A ATTENDU TOUT L\'APRÈS-MIDI', W / 2, 362, '700 50px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et ce qu\'elle avait écrit sur son cerf-volant…', W / 2, 452, 'italic 500 40px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'وأوفوا بالعهد', 1660, 1, 92);
      textGlow(c, 'Al-Isra, verset 34', W / 2, 1790, 'italic 500 50px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
window.NO_INTRO_FADE = true;
