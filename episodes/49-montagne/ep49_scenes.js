
// ---------- episode 49 scenes
const fade49 = (t, t0, t1, d) => ramp(t, t0, 0.25) * (t1 === null ? 1 - seg(t, d - 0.4, d) : 1 - ramp(t, t1 - 0.55, 0.25)); // the outgoing text is gone before the next one comes in
const SCENES = {
  // 1. HOOK — Moussa asked to see Allah… and the mountain before him crumbled to dust (Al-A'raf 143)
  hook: {
    grade: 'rgba(240,220,200,0.04)',
    draw(c, t, d) {
      const tMo = at('hook', 'montagne', 0, 3.0), tEf = at('hook', 'effondree', 0, 4.4), tPo = at('hook', 'poussiere', 0, 5.2);
      shots(c, t, [
        [0, (cc, q) => hero49(cc, t, { crumble: lerp(0.4, 0.58, seg(q, 0, tMo)), z: lerp(1.12, 1.18, ease(seg(q, 0, tMo))) })],
        [tMo - 0.25, (cc, q) => tur49(cc, t, NX49(HERO49, { z: lerp(1.45, 1.55, ease(seg(q, 0, 2.5))), cx: 760, cy: 1120, crumble: lerp(0.58, 0.92, seg(q, 0, 2.2)), fall: lerp(0.58, 0.92, seg(q, 0, 2.2)),
          dust: 0.38, spread: lerp(0.5, 0.8, seg(q, 0, 2.2)), manif: 0.8, shake: 0.22 * (1 - seg(q, 1.5, 2.5)) }))],
        [tPo - 0.3, (cc, q) => tur49(cc, t, NX49(HERO49, { z: lerp(1.85, 1.95, ease(seg(q, 0, 3))), cx: 360, cy: 1380, crumble: 0.95, fall: 0.95, dust: 1, spread: lerp(0.85, 1, seg(q, 0, 3)), manif: 0.75,
          items: push => musa49(push, t, { x: 300, h: 440, reach: 0.85, rim: 1, light: 0.95 }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      flashW(c, 0.35 * Math.max(0, Math.sin(Math.PI * clamp((t - tEf + 0.1) / 0.5))));
      hookTexts49(c, 1 - ramp(t, tPo - 0.55, 0.25));
      const a2 = ramp(t, tPo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); seriesTag49(c, a2); quote49(c, 'LA MONTAGNE S\'EST EFFONDRÉE…', 'EN POUSSIÈRE', a2, 260, 60, 96, ramp(t, tPo - 0.2, 0.3));
      caption(c, 'sourate Al-A\'raf, verset 143', 480, a2, 30);
    },
  },
  // 2. sura Al-A'raf; the open loop: he came down from that appointment with Tablets on which Allah had written for him… « of everything » (Al-A'raf 145)
  promise: {
    grade: 'rgba(230,220,210,0.04)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.4), tAr = at('promise', 'al-a\'raf', 0, 2.8), tRe = at('promise', 'rendez', 0, 4.4), tRd = at('promise', 'redescendu', 0, 6.0),
        tMa = at('promise', 'mains', 0, 7.4), tTa = at('promise', 'tablettes', 0, 8.2), tTo = at('promise', 'toute', 0, 11.6);
      shots(c, t, [
        [0, (cc, q) => tur49(cc, t, { sky: 'night', z: lerp(1.0, 1.06, ease(seg(q, 0, tRe))), cx: 560, cy: 1180, moon: { x: 880, y: 560, r: 36, ph: 0.6 }, items: push => musa49(push, t, { x: 300, h: 330, light: 0.7, dua: true }) })],
        [tRe - 0.3, (cc, q) => { const dist = 110 * q, x = 560 - dist;
          tur49(cc, t, { sky: 'dawn', to: 'gold', k: 0.3, crumble: 1, dust: 0.15, spread: 1, z: 1.55, cx: x + 40, cy: 1380, sun: { x: 120, y: 1180, a: 0.8 },
            items: push => musa49(push, t, { x, h: 400, dir: -1, walk: stepOf(dist, 400), tablets: true, tabGlow: 0.6, light: 1 }) }); }],
        [tTa - 0.3, (cc, q) => tabletsClose49(cc, t, { blur: 9, glow: 0.7, write: 1, z: lerp(1.0, 1.05, seg(q, 0, 4)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = fade49(t, 0.05, tRe, d); topShade(c, a0 * 1.4); arabic(c, 'الأعراف', 250, a0, 130); seriesTag49(c, a0);
      bigWord27(c, 'SOURATE AL-A\'RAF', 400, a0 * ramp(t, tAr - 0.5, 0.3), 80, '#f6c453'); caption(c, 'une histoire du Coran', 470, a0 * ramp(t, tCo - 0.3, 0.3), 34);
      const a1 = fade49(t, tRe - 0.3, tTa, d); quote49(c, 'DE CE RENDEZ-VOUS,', 'IL EST REDESCENDU AVEC…', a1, 260, 70, 62, ramp(t, tRd - 0.4, 0.3));
      const a2 = fade49(t, tTa - 0.3, null, d); quote49(c, 'DES TABLETTES OÙ ALLAH', 'AVAIT ÉCRIT « TOUTE CHOSE »', a2, 260, 64, 58, ramp(t, tTo - 0.6, 0.3));
    },
  },
  // 3. after the sea, the appointment: thirty nights completed by ten — forty in all (Al-A'raf 142); « Take my place among my people, and do good »
  rdv: {
    grade: 'rgba(240,220,195,0.04)',
    draw(c, t, d) {
      const tMe = at('rdv', 'mer', 0, 1.4), tFi = at('rdv', 'fixa', 0, 2.2), tTr = at('rdv', 'trente', 0, 5.6), tDi = at('rdv', 'dix', 0, 7.2), tQu = at('rdv', 'quarante', 0, 8.0),
        tHa = at('rdv', 'harun', 0, 10.6), tRm = at('rdv', 'remplace', 0, 11.4), tBi = at('rdv', 'bien', 0, 14.0);
      const n = 30 * ease(seg(t, tTr - 0.3, tTr + 1.2)) + 10 * ease(seg(t, tDi - 0.2, tDi + 0.9));
      shots(c, t, [
        [0, (cc, q) => camp49(cc, t, { sky: 'day', z: lerp(1.0, 1.06, ease(seg(q, 0, tFi))), cx: 540, cy: 1250, people: push => { campPeople49(push, t);
          push(1700, c2 => fig(c2, MUSA49, { x: 540, y: 1700, h: hY34(1700), dir: 1, t, light: 1, wind: 0.3, ink: 0.7, staff: true })); } })],
        [tFi - 0.3, (cc, q) => tur49(cc, t, { sky: 'night', z: lerp(1.0, 1.08, ease(seg(q, 0, tHa - tFi))), cx: 640, cy: 1150, moon: { x: 900, y: 1000, r: 34, ph: 0.6 } })],
        [tHa - 0.3, (cc, q) => camp49(cc, t, { sky: 'day', to: 'gold', k: 0.6, z: lerp(1.5, 1.58, ease(seg(q, 0, d - tHa))), cx: 520, cy: 1440, people: push => {
          campPeople49(push, t, { skip: i => i === 4 || i === 6 });
          push(1660, c2 => fig(c2, HARUN49, { x: 400, y: 1660, h: hY34(1660), dir: 1, t: t + 2, light: 1, wind: 0.3, ink: 0.7 }));
          push(1650, c2 => fig(c2, MUSA49, { x: 640, y: 1650, h: hY34(1650), dir: -1, t, light: 1, wind: 0.3, ink: 0.7, staff: true, reach: 0.6 * ramp(t, tRm - 0.3, 0.5) })); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade49(t, 0.1, tFi, d); quote49(c, 'APRÈS LA TRAVERSÉE', 'DE LA MER…', a1, 260, 70, 84, ramp(t, tMe - 0.5, 0.3));
      const a2 = fade49(t, tFi - 0.3, tTr, d); topShade(c, a2 * 1.5); arabic(c, 'وواعدنا موسى ثلاثين ليلة', 250, a2, 84); bigWord27(c, 'UN RENDEZ-VOUS', 380, a2, 76, '#f6c453');
      const a3 = fade49(t, tTr - 0.3, tHa, d); nights49(c, n, a3, 300); caption(c, tQu > 0 && t > tQu - 0.3 ? 'quarante nuits en tout · Al-A\'raf, verset 142' : 'trente nuits, complétées par dix', 640, a3, 32);
      const a4 = fade49(t, tHa - 0.3, null, d); topShade(c, a4 * 1.5); arabic(c, 'اخلفني في قومي وأصلح', 240, a4, 96);
      bigWord27(c, '« REMPLACE-MOI »', 365, a4 * ramp(t, tRm - 0.5, 0.3), 80, '#f6c453'); caption(c, 'auprès de mon peuple, et agis en bien', 440, a4 * ramp(t, tBi - 1.4, 0.3), 34); caption(c, 'Al-A\'raf, verset 142', 495, a4, 28);
    },
  },
  // 4. he went up alone to Mount Tur; he fasted (exegetes); « What made you hasten ahead of your people? » « I hastened to You, my Lord, that You be pleased » (Ta-Ha 83-84)
  nights: {
    grade: 'rgba(235,220,200,0.04)',
    draw(c, t, d) {
      const tMo = at('nights', 'monta', 0, 0.6), tTo = at('nights', 'tour', 0, 2.2), tSe = at('nights', 'selon', 0, 3.0), tJe = at('nights', 'jeunait', 0, 4.4), tDe = at('nights', 'demanda', 0, 5.8),
        tDv = at('nights', 'devancer', 0, 7.6), tHa = at('nights', 'hate', 0, 10.4), tSa = at('nights', 'satisfait', 0, 13.0);
      const n = lerp(1, 40, seg(t, tSe - 0.3, tDe - 0.2));
      shots(c, t, [
        [0, (cc, q) => { const dist = 150 * q, x = 260 + dist, y = 1640; tuwa40(cc, t, { day: true, dawn: 1, tree: false, z: 1.12, cx: x + 160, cy: 1300,
          items: push => push(y, () => moussa40(cc, t, { x, y, dir: 1, staff: true, light: 1, walk: stepOf(dist, hY40(y)) })) }); }],
        [tSe - 0.3, (cc, q) => tur49(cc, t, { ph: 0.15 + q * 0.42, z: lerp(1.15, 1.22, ease(seg(q, 0, tDe - tSe))), cx: 520, cy: 1300, items: push => musa49(push, t, { x: 320, h: 380, pose: 'sit', dua: true, light: 0.9 }) })],
        [tDe - 0.3, (cc, q) => tur49(cc, t, { sky: 'night', z: lerp(1.75, 1.85, ease(seg(q, 0, d - tDe))), cx: 330, cy: 1420, light: 0.55, lightX: 320, lightW: 220, moon: { x: 900, y: 600, r: 34, ph: 0.6 },
          items: push => musa49(push, t, { x: 320, h: 380, dua: true, rim: 0.6, light: 0.95 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade49(t, 0.1, tSe, d); quote49(c, 'IL MONTA SEUL', 'VERS LE MONT TOUR', a1, 260, 76, 80, ramp(t, tTo - 0.6, 0.3));
      const a2 = fade49(t, tSe - 0.3, tDe, d); nights49(c, n, a2, 300); caption(c, 'il jeûnait, selon les exégètes', 640, a2 * ramp(t, tJe - 0.5, 0.3), 34);
      const a3 = fade49(t, tDe - 0.3, tHa, d); topShade(c, a3 * 1.5); arabic(c, 'وما أعجلك عن قومك يا موسى', 240, a3, 80);
      bigWord27(c, '« QU\'EST-CE QUI T\'A FAIT', 365, a3, 58); bigWord27(c, 'DEVANCER TON PEUPLE ? »', 445, a3 * ramp(t, tDv - 0.5, 0.3), 62, '#f6c453'); caption(c, 'Ta-Ha, verset 83', 510, a3, 28);
      const a4 = fade49(t, tHa - 0.4, null, d); topShade(c, a4 * 1.5); arabic(c, 'وعجلت إليك رب لترضى', 240, a4, 96);
      bigWord27(c, '« JE ME SUIS HÂTÉ VERS TOI,', 365, a4, 56); bigWord27(c, 'POUR QUE TU SOIS SATISFAIT »', 445, a4 * ramp(t, tSa - 0.7, 0.3), 54, '#f6c453'); caption(c, 'Ta-Ha, verset 84', 510, a4, 28);
    },
  },
  // 5. at the appointment his Lord spoke to him; full of love he asked: « My Lord, show Yourself to me, that I may look at You! » (Al-A'raf 143)
  ask: {
    grade: 'rgba(235,225,215,0.05)',
    draw(c, t, d) {
      const tRv = at('ask', 'rendez', 0, 0.6), tPa = at('ask', 'parla', 0, 2.2), tAl = at('ask', 'alors', 0, 3.0), tAm = at('ask', 'amour', 0, 5.0), tDe = at('ask', 'demanda', 0, 5.6),
        tMt = at('ask', 'montre', 0, 7.0), tRg = at('ask', 'regarde', 0, 8.6);
      const L = ramp(t, tPa - 0.6, 1.0), up = ease(seg(t, tMt - 0.3, tMt + 0.7));
      const rings = (cc, x, y) => lightRings(cc, x, y, t, 0.22 * L, 3, 520);
      shots(c, t, [
        [0, (cc, q) => tur49(cc, t, { sky: 'night', z: lerp(1.0, 1.08, ease(seg(q, 0, tAl))), cx: 500, cy: 1220, light: 0.75 * L, lightX: 300, lightW: 240,
          items: push => musa49(push, t, { x: 300, h: 380, dua: true, rim: L, light: 0.85 }), post: cc => rings(cc, 300, 1380) })],
        [tAl - 0.3, (cc, q) => tur49(cc, t, { sky: 'night', z: lerp(2.0, 2.15, ease(seg(q, 0, d - tAl))), cx: 330, cy: 1430, light: 0.75, lightX: 300, lightW: 240,
          items: push => musa49(push, t, { x: 300, h: 380, dua: up < 0.5, armUp: 0.95 * up, rim: 1, light: 0.95 }), post: cc => rings(cc, 300, 1380) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade49(t, 0.1, tMt, d); topShade(c, a1 * 1.5); arabic(c, 'وكلمه ربه', 250, a1 * ramp(t, tPa - 0.6, 0.3), 120);
      bigWord27(c, 'SON SEIGNEUR LUI PARLA', 385, a1 * ramp(t, tPa - 0.5, 0.3), 66, '#f6c453'); caption(c, 'le cœur plein d\'amour…', 460, a1 * ramp(t, tAm - 0.5, 0.3), 36);
      const a2 = fade49(t, tMt - 0.4, null, d); topShade(c, a2 * 1.6); arabicBig(c, 'رب أرني أنظر إليك', 250, a2, 80, ramp(t, tMt - 0.2, 0.4));
      bigWord27(c, '« SEIGNEUR, MONTRE-TOI À MOI,', 380, a2, 52); bigWord27(c, 'QUE JE TE REGARDE ! »', 460, a2 * ramp(t, tRg - 0.6, 0.3), 68, '#f6c453'); caption(c, 'Al-A\'raf, verset 143', 525, a2, 28);
    },
  },
  // 6. « You will not see Me. But look at the mountain: if it stays in its place, then you will see Me » (Al-A'raf 143) — he turned his eyes to the mountain
  answer: {
    grade: 'rgba(235,225,215,0.05)',
    draw(c, t, d) {
      const tRe = at('answer', 'repondit', 0, 0.8), tVe = at('answer', 'verras', 0, 2.2), tMa = at('answer', 'mais', 0, 3.0), tMo = at('answer', 'montagne', 0, 4.2), tTi = at('answer', 'tient', 0, 5.4),
        tV2 = at('answer', 'verras', 1, 7.0), tTo = at('answer', 'tourna', 0, 8.4), tM2 = at('answer', 'montagne', 1, 9.6);
      shots(c, t, [
        [0, (cc, q) => tur49(cc, t, { sky: 'night', z: lerp(2.15, 2.25, ease(seg(q, 0, tMa))), cx: 330, cy: 1430, light: 0.7, lightX: 300, lightW: 240,
          items: push => musa49(push, t, { x: 300, h: 380, dua: true, rim: 1, light: 0.95 }) })],
        [tMa - 0.3, (cc, q) => { const k = ease(seg(q, 0, 2.2)); tur49(cc, t, { sky: 'night', z: lerp(1.7, 1.2, k), cx: lerp(330, 720, k), cy: lerp(1430, 1000, k), light: 0.5 * (1 - k), lightX: 300, lightW: 240,
          items: push => musa49(push, t, { x: 300, h: 380, light: 0.9 }) }); }],
        [tTi - 0.3, (cc, q) => tur49(cc, t, { sky: 'night', z: lerp(1.5, 1.6, ease(seg(q, 0, tTo - tTi))), cx: 760, cy: 860, moon: { x: 300, y: 420, r: 30, ph: 0.6 } })],
        [tTo - 0.3, (cc, q) => tur49(cc, t, { sky: 'night', z: lerp(1.3, 1.38, ease(seg(q, 0, d - tTo))), cx: 520, cy: 1260,
          items: push => musa49(push, t, { x: 260, h: 470, light: 0.9, wind: 0.6 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade49(t, 0.1, tMa, d); topShade(c, a1 * 1.6); arabicBig(c, 'لن تراني', 260, a1, 140, ramp(t, tVe - 0.6, 0.4));
      bigWord27(c, '« TU NE ME VERRAS PAS »', 400, a1 * ramp(t, tVe - 0.7, 0.3), 70, '#f6c453'); caption(c, 'Al-A\'raf, verset 143', 470, a1, 28);
      const a2 = fade49(t, tMa - 0.3, tTo, d); topShade(c, a2 * 1.5); arabic(c, 'ولكن انظر إلى الجبل', 240, a2, 92);
      bigWord27(c, 'MAIS REGARDE LA MONTAGNE', 365, a2 * ramp(t, tMo - 0.6, 0.3), 58); bigWord27(c, 'SI ELLE TIENT EN PLACE…', 450, a2 * ramp(t, tTi - 0.5, 0.3), 62, '#f6c453');
      const a3 = fade49(t, tTo - 0.3, null, d); quote49(c, 'ET MOUSSA TOURNA LES YEUX', 'VERS LA MONTAGNE', a3, 260, 58, 76, ramp(t, tM2 - 0.6, 0.3));
    },
  },
  // 7. EMOTIONAL PEAK — when his Lord manifested Himself to the mountain, He made it crumble to dust, and Moussa fell unconscious (Al-A'raf 143). Light only, no form.
  peak: {
    grade: 'rgba(240,230,220,0.05)',
    draw(c, t, d) {
      const tMa = at('peak', 'manifesta', 0, 2.2), tMo = at('peak', 'montagne', 0, 3.4), tRe = at('peak', 'reduisit', 0, 4.4), tPo = at('peak', 'poussiere', 0, 5.4),
        tMs = at('peak', 'moussa', 0, 6.4), tTo = at('peak', 'tomba', 0, 7.0), tFo = at('peak', 'foudroye', 0, 7.6), tCn = at('peak', 'connaissance', 0, 8.6);
      const cr = seg(t, tRe - 0.2, tPo + 1.6), man = ramp(t, tMa - 0.4, 1.2) * (1 - 0.65 * seg(t, tPo + 1.2, tPo + 4)), du = ramp(t, tRe - 0.1, 1.0) * (1 - 0.4 * seg(t, tPo + 3, d)),
        sp = lerp(0.15, 1, seg(t, tRe - 0.1, tPo + 3)), sh = 0.35 * Math.sin(Math.PI * clamp(cr)) ;
      const fallen = t > tTo - 0.05;
      const base = { sky: 'night', crumble: cr, fall: cr, dust: du, spread: sp, manif: man };
      shots(c, t, [
        [0, (cc, q) => tur49(cc, t, NX49(base, { z: lerp(1.0, 1.08, ease(seg(q, 0, tRe))), cx: 600, cy: 1150, items: push => musa49(push, t, { x: 300, h: 360, reach: 0.4 * man, light: 0.8 + 0.2 * man, rim: man }) }))],
        [tRe - 0.3, (cc, q) => tur49(cc, t, NX49(base, { z: lerp(1.3, 1.4, ease(seg(q, 0, 2.5))), cx: 760, cy: 1130, shake: sh }))],
        [tMs - 0.3, (cc, q) => tur49(cc, t, NX49(base, { z: lerp(1.6, 1.7, ease(seg(q, 0, d - tMs))), cx: 420, cy: 1380, shake: sh * 0.5,
          items: push => musa49(push, t, fallen ? { x: 360, h: 340, pose: 'fallen' } : { x: 300, h: 380, reach: 0.9, rim: 1, light: 0.95 }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      flashW(c, 0.5 * Math.max(0, Math.sin(Math.PI * clamp((t - tRe + 0.1) / 0.6))) + 0.45 * Math.max(0, Math.sin(Math.PI * clamp((t - tTo + 0.15) / 0.4))));
      const a1 = fade49(t, 0.1, tRe, d); topShade(c, a1 * 1.6); arabic(c, 'فلما تجلى ربه للجبل', 240, a1, 96);
      bigWord27(c, 'QUAND SON SEIGNEUR', 365, a1 * ramp(t, tMa - 1.2, 0.3), 66); bigWord27(c, 'SE MANIFESTA À LA MONTAGNE', 445, a1 * ramp(t, tMa - 0.4, 0.3), 54, '#f6c453');
      const a2 = fade49(t, tRe - 0.3, tMs, d); topShade(c, a2 * 1.6); arabic(c, 'جعله دكا', 240, a2, 120);
      bigWord27(c, 'IL LA RÉDUISIT', 370, a2, 72); bigWord27(c, 'EN POUSSIÈRE', 465, a2 * ramp(t, tPo - 0.4, 0.3), 96 * (1 + 0.1 * Math.sin(Math.PI * clamp((t - tPo) / 0.5))), '#f6c453');
      const a3 = fade49(t, tMs - 0.3, null, d); topShade(c, a3 * 1.6); arabic(c, 'وخر موسى صعقا', 240, a3, 104);
      bigWord27(c, 'ET MOUSSA TOMBA,', 370, a3 * ramp(t, tTo - 0.4, 0.3), 70); bigWord27(c, 'FOUDROYÉ', 460, a3 * ramp(t, tFo - 0.4, 0.3), 92, '#f6c453'); caption(c, 'Al-A\'raf, verset 143', 525, a3, 28);
    },
  },
  // 8. when he came to: « Glory be to You! I turn back to You, and I am the first of the believers » (Al-A'raf 143) — dawn on the levelled mountain
  wake: {
    grade: 'rgba(245,225,200,0.05)',
    draw(c, t, d) {
      const tRv = at('wake', 'revint', 0, 0.8), tGl = at('wake', 'gloire', 0, 2.6), tRe = at('wake', 'reviens', 0, 4.0), tPr = at('wake', 'premier', 0, 5.8);
      const dawn = { sky: 'dawn', to: 'gold', k: lerp(0, 0.4, seg(t, 0, d)), crumble: 1, dust: 0.3, spread: 1, sun: { x: 160, y: lerp(1260, 1180, seg(t, 0, d)), a: 0.8 } };
      shots(c, t, [
        [0, (cc, q) => tur49(cc, t, NX49(dawn, { z: lerp(1.8, 1.85, seg(q, 0, 2)), cx: 400, cy: 1440, items: push => musa49(push, t, { x: 360, h: 340, pose: 'fallen' }) }))],
        [tRv + 0.2, (cc, q) => tur49(cc, t, NX49(dawn, { z: lerp(1.35, 1.42, ease(seg(q, 0, tGl - tRv))), cx: 470, cy: 1340, items: push => musa49(push, t, { x: 330, h: 380, pose: 'kneel', light: 1 }) }))],
        [tGl - 0.3, (cc, q) => tur49(cc, t, NX49(dawn, { z: lerp(1.0, 1.06, ease(seg(q, 0, d - tGl))), cx: 600, cy: 1180, light: 0.35, lightX: 330,
          items: push => musa49(push, t, { x: 330, h: 380, pose: 'kneel', dua: true, light: 1, rim: 0.5 }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = fade49(t, 0.1, tGl, d); quote49(c, 'QUAND IL REVINT', 'À LUI…', a0, 260, 76, 84, ramp(t, tRv - 0.3, 0.3));
      const a1 = fade49(t, tGl - 0.3, null, d); topShade(c, a1 * 1.6); arabic(c, 'سبحانك تبت إليك', 240, a1, 104);
      bigWord27(c, '« GLOIRE À TOI !', 365, a1, 74); bigWord27(c, 'JE REVIENS VERS TOI »', 450, a1 * ramp(t, tRe - 0.5, 0.3), 64, '#f6c453');
      caption(c, 'et je suis le premier des croyants', 515, a1 * ramp(t, tPr - 0.5, 0.3), 34); caption(c, 'Al-A\'raf, verset 143', 565, a1, 28);
    },
  },
  // 9. PROMISE KEPT — « O Moussa, I have chosen you by My messages and My speech »; on the Tablets He wrote an exhortation concerning all things; « Take them with firmness » (Al-A'raf 144-145)
  tablets: {
    grade: 'rgba(245,225,200,0.05)',
    draw(c, t, d) {
      const tDi = at('tablets', 'dit', 0, 0.8), tCh = at('tablets', 'choisi', 0, 2.8), tPa = at('tablets', 'parole', 0, 5.0), tTa = at('tablets', 'tablettes', 0, 6.4), tEc = at('tablets', 'ecrivit', 0, 7.2),
        tEx = at('tablets', 'exhortation', 0, 8.4), tTo = at('tablets', 'toute', 0, 9.6), tPr = at('tablets', 'prends', 0, 11.2), tFe = at('tablets', 'fermete', 0, 12.4);
      const wr = ease(seg(t, tEc - 0.4, tTo + 0.9)), gl = ramp(t, tEc - 0.2, 1.2);
      shots(c, t, [
        [0, (cc, q) => tur49(cc, t, { sky: 'dawn', to: 'gold', k: 0.5, crumble: 1, dust: 0.15, spread: 1, sun: { x: 160, y: 1150, a: 0.8 }, z: lerp(1.6, 1.7, ease(seg(q, 0, tTa))), cx: 380, cy: 1400,
          light: 0.85, lightX: 330, lightW: 240, items: push => musa49(push, t, { x: 330, h: 380, dua: true, rim: 1, light: 1 }), post: cc => lightRings(cc, 330, 1380, t, 0.18, 3, 480) })],
        [tTa - 0.3, (cc, q) => tabletsClose49(cc, t, { write: wr, glow: gl, z: lerp(1.0, 1.06, ease(seg(q, 0, tPr - tTa))) })],
        [tPr - 0.3, (cc, q) => tabletsClose49(cc, t, { write: 1, glow: 1, take: ease(seg(q, 0.3, 1.8)), z: lerp(1.06, 1.0, ease(seg(q, 0, d - tPr))), cy: 1180 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade49(t, 0.1, tTa, d); topShade(c, a1 * 1.6); arabic(c, 'يا موسى إني اصطفيتك', 240, a1, 96);
      bigWord27(c, '« Ô MOUSSA, JE T\'AI CHOISI', 365, a1 * ramp(t, tCh - 0.6, 0.3), 58); bigWord27(c, 'PAR MES MESSAGES ET MA PAROLE »', 445, a1 * ramp(t, tPa - 0.9, 0.3), 46, '#f6c453'); caption(c, 'Al-A\'raf, verset 144', 505, a1, 28);
      const a2 = fade49(t, tTa - 0.3, tPr, d); topShade(c, a2 * 1.6); arabic(c, 'وكتبنا له في الألواح', 240, a2, 96);
      bigWord27(c, 'UNE EXHORTATION', 365, a2 * ramp(t, tEx - 0.5, 0.3), 72); bigWord27(c, 'SUR TOUTE CHOSE', 450, a2 * ramp(t, tTo - 0.5, 0.3), 76, '#f6c453'); caption(c, 'Al-A\'raf, verset 145', 515, a2, 28);
      const a3 = fade49(t, tPr - 0.3, null, d); topShade(c, a3 * 1.6); arabic(c, 'فخذها بقوة', 240, a3, 120);
      bigWord27(c, '« PRENDS-LES', 370, a3, 76); bigWord27(c, 'AVEC FERMETÉ »', 460, a3 * ramp(t, tFe - 0.5, 0.3), 80, '#f6c453');
    },
  },
  // 10. the question to the viewer: will we see Allah one day? Yes or no? « Faces that day radiant, looking at their Lord » (Al-Qiyama 22-23);
  //     « You will see your Lord as you see this (full) moon » (Bukhari 554) — the Prophet ﷺ is never depicted: the moon + calligraphy only
  question: {
    grade: 'rgba(230,225,225,0.05)',
    draw(c, t, d) {
      const tVe = at('question', 'verra', 0, 1.2), tJo = at('question', 'jour', 0, 2.2), tOu = at('question', 'oui', 0, 3.0), tCo = at('question', 'coran', 0, 4.6), tVi = at('question', 'visages', 0, 6.6),
        tRg = at('question', 'regarderont', 0, 8.0), tPr = at('question', 'prophete', 0, 9.6), tVv = at('question', 'verrez', 0, 12.6), tLu = at('question', 'lune', 0, 15.6);
      shots(c, t, [
        [0, (cc, q) => tur49(cc, t, { sky: 'night', crumble: 1, z: lerp(1.0, 1.08, ease(seg(q, 0, tCo))), cx: 640, cy: 1150, moon: { x: 300, y: 1000, r: 30, ph: 0.6 } })],
        [tCo - 0.3, (cc, q) => camp49(cc, t, { sky: 'dawn', to: 'gold', k: lerp(0.3, 0.8, seg(q, 0, 4)), z: lerp(1.08, 1.14, ease(seg(q, 0, tPr - tCo))), cx: 540, cy: 1360, light: 0.75, lightX: 540, lightW: 460,
          people: push => campPeople49(push, t, { light: 1.05, fn: i => ({ dir: CAMPP49[i][0] < 540 ? 1 : -1, armUp: [0.5, 0, 0.45, 0, 0, 0.5, 0, 0][i], dua: i % 2 === 1 }) }) })],
        [tPr - 0.3, (cc, q) => tur49(cc, t, { sky: 'night', crumble: 1, z: lerp(1.0, 1.1, ease(seg(q, 0, d - tPr))), cx: 560, cy: 1150, moon: { x: 560, y: 1090, r: 110, ph: 3 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade49(t, 0.1, tCo, d); topShade(c, a1 * 1.6);
      bigWord27(c, 'EST-CE QU\'ON VERRA', 260, a1, 76); bigWord27(c, 'ALLAH UN JOUR ?', 360, a1 * ramp(t, tJo - 0.6, 0.3), 80, '#f6c453');
      bigWord27(c, 'OUI OU NON ?', 460, a1 * ramp(t, tOu - 0.4, 0.3), 70); caption(c, 'réponds en commentaire', 540, a1 * ramp(t, tOu + 0.6, 0.3), 36);
      const a2 = fade49(t, tCo - 0.3, tPr, d); topShade(c, a2 * 1.6); arabic(c, 'وجوه يومئذ ناضرة إلى ربها ناظرة', 240, a2, 72);
      bigWord27(c, 'DES VISAGES RAYONNANTS', 365, a2 * ramp(t, tVi - 0.6, 0.3), 60); bigWord27(c, 'REGARDERONT LEUR SEIGNEUR', 445, a2 * ramp(t, tRg - 0.5, 0.3), 56, '#f6c453'); caption(c, 'Al-Qiyama, versets 22-23', 510, a2, 28);
      const a3 = fade49(t, tPr - 0.3, null, d); topShade(c, a3 * 1.6); arabic(c, 'إنكم سترون ربكم كما ترون هذا القمر', 240, a3, 66);
      bigWord27(c, '« VOUS VERREZ VOTRE SEIGNEUR', 360, a3 * ramp(t, tVv - 0.6, 0.3), 52); bigWord27(c, 'COMME LA PLEINE LUNE »', 440, a3 * ramp(t, tLu - 1.2, 0.3), 62, '#f6c453');
      caption(c, 'le Prophète ﷺ · Sahih al-Bukhari 554', 500, a3, 28);
    },
  },
  // 11. the lesson: here below even a mountain could not hold; the one who is patient and stays faithful… will see Him. Be patient: the most beautiful appointment awaits you
  lesson: {
    grade: 'rgba(245,225,200,0.06)',
    draw(c, t, d) {
      const tIc = at('lesson', 'ici', 0, 0.4), tMo = at('lesson', 'montagne', 0, 1.8), tTe = at('lesson', 'tenu', 0, 2.8), tPa = at('lesson', 'patiente', 0, 4.4), tVe = at('lesson', 'verra', 0, 6.6),
        tAl = at('lesson', 'alors', 0, 7.4), tBe = at('lesson', 'beau', 0, 9.2), tAt = at('lesson', 'attend', 0, 11.0);
      shots(c, t, [
        [0, (cc, q) => tur49(cc, t, { sky: 'dawn', to: 'gold', k: 0.6, crumble: 1, dust: 0.12, spread: 1, sun: { x: 160, y: 1120, a: 0.9 }, z: lerp(1.3, 1.22, ease(seg(q, 0, tPa))), cx: 720, cy: 1220 })],
        [tPa - 0.3, (cc, q) => { const dist = 100 * q, x = 600 - dist; tur49(cc, t, { sky: 'gold', crumble: 1, sun: { x: 160, y: 1100, a: 0.9 }, z: 1.5, cx: x - 20, cy: 1390,
          items: push => musa49(push, t, { x, h: 400, dir: -1, walk: stepOf(dist, 400), tablets: true, tabGlow: 0.7, light: 1.05, rim: 0.5 }) }); }],
        [tAl - 0.3, (cc, q) => tur49(cc, t, { sky: 'night', crumble: 1, z: lerp(1.0, 1.06, ease(seg(q, 0, d - tAl))), cx: 560, cy: 1150, moon: { x: 560, y: 1080, r: 100, ph: 3 },
          items: push => musa49(push, t, { x: 300, h: 330, dir: 1, light: 0.8, tablets: true, tabGlow: 0.6 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade49(t, 0.1, tPa, d); quote49(c, 'ICI-BAS, MÊME UNE MONTAGNE', 'N\'A PAS TENU', a1, 260, 58, 84, ramp(t, tTe - 0.6, 0.3));
      const a2 = fade49(t, tPa - 0.3, tAl, d); quote49(c, 'CELUI QUI PATIENTE…', 'LE VERRA', a2, 260, 72, 100, ramp(t, tVe - 0.5, 0.3));
      const a3 = fade49(t, tAl - 0.3, null, d); topShade(c, a3 * 1.6); arabic(c, 'فاصبر صبرا جميلا', 220, a3, 92);
      bigWord27(c, 'ALORS PATIENTE :', 340, a3, 72); bigWord27(c, 'LE PLUS BEAU DES RENDEZ-VOUS', 425, a3 * ramp(t, tBe - 0.6, 0.3), 52, '#f6c453'); bigWord27(c, 'T\'ATTEND', 500, a3 * ramp(t, tAt - 0.6, 0.3), 70, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(240,225,210,0.04)',
    draw(c, t, d) {
      hero49(c, 60 + t, { crumble: 0.4, z: lerp(1.2, 1.16, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.32)'; c.fillRect(0, 0, W, H);
      ctaText49(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(240,225,210,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero49(c, 60 + cd + t, { crumble: 0.4, z: lerp(1.16, 1.12, seg(t, 0, d - 0.8)) }); }
      else hero49(c, 0, { crumble: 0.4, z: 1.12 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.32 * k})`; c.fillRect(0, 0, W, H);
      ctaText49(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts49(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero49(c, 3, { crumble: 0.6, z: 1.18, cy: 1300 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag49(c, 1);
      textS(c, 'LA MONTAGNE', 250, 1, '700 104px Lora', 104, '#f6c453', 24);
      textGlow(c, 'QUI S\'EFFONDRA', W / 2, 365, '700 84px Lora', '#fff6e0', 1, '#000', 24);
      textGlow(c, 'Moussa a demandé à voir Allah…', W / 2, 455, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'جعله دكا', 1660, 1, 130);
      textGlow(c, 'sourate Al-A\'raf · verset 143', W / 2, 1790, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
