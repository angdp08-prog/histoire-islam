
// ---------- episode 47 scenes
const DAY47 = { sky: 'day', to: 'gold', k: 0.15, sunA: 0.6, sunX: 860, sunY: 760 };
const HOT47 = { sky: 'day', sunA: 1, sunX: 700, sunY: 520, harsh: 1, heat: 1, dry: 1, cloudless: true, haze: '#fff0d8' };
const DAWN47 = { sky: 'dawn', to: 'gold', k: 0.3, sunA: 0.8, sunX: 880, sunY: 1150, haze: '#f4d4c0' };
const DUSK47 = { sky: 'dusk', to: 'gold', k: 0.35, sunA: 0.75, sunX: 200, sunY: 1150, lamp: 0.5, haze: '#e8b8a0' };
const CL47 = { x: 420, y: 560, a: 0.9, s: 0.9 };
// a thirsty crowd on the plain, some shading their eyes, some kneeling
const THIRST47 = [[110, 1600, 0, { armUp: 0.55 }], [260, 1650, 3, { pose: 'kneel' }], [400, 1580, 5, {}], [520, 1700, 9, { armUp: 0.5 }], [660, 1620, 2, { pose: 'sit' }],
  [800, 1680, 8, { reach: 0.5 }], [940, 1600, 4, { armUp: 0.55 }], [330, 1820, 6, { pose: 'kneel' }], [760, 1860, 1, {}], [1010, 1790, 7, { pose: 'kneel' }]];
// the assembly around Moussa near the rock (thirst / complaint / question): people to the right, Moussa on the left
const ASMB47 = [[430, 1610, 0], [560, 1640, 2], [690, 1600, 4], [820, 1630, 6], [950, 1600, 8], [500, 1730, 1], [650, 1760, 3], [800, 1740, 5], [940, 1770, 7], [590, 1880, 9], [760, 1900, 2]];
function asm47(push, T, fn, o = {}) { people47(push, T, ASMB47, { face: -400, light: o.light }); }

const SCENES = {
  // 1. HOOK — a whole people thirsty in the desert… and from one single rock, twelve springs gushed (Al-Baqara 60, Al-A'raf 160)
  hook: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const tSo = at('hook', 'soif', 0, 1.2), tDe = at('hook', 'desert', 0, 2.3), tRo = at('hook', 'rocher', 0, 4.0), tDo = at('hook', 'douze', 0, 4.6), tJa = at('hook', 'jailli', 0, 5.6);
      shots(c, t, [
        [0, (cc, q) => hero47(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, tSo + 0.4))) })],
        [tSo + 0.2, (cc, q) => dryClose47(cc, t, { sky: 'day', sunA: 1, harsh: 1, heat: 1, z: lerp(1.0, 1.08, seg(q, 0, tRo - tSo)), cy: 1080 })],
        [tDe + 0.5, (cc, q) => tih47(cc, t, NX47(HOT47, { rock: true, n: 0, z: lerp(1.25, 1.18, ease(seg(q, 0, tRo - tDe))), cx: 560, cy: 1330, items: push => people47(push, t, THIRST47, { light: 0.8 }) }))],
        [tRo - 0.2, (cc, q) => tih47(cc, t, NX47(DAY47, { n: 12 * ease(seg(q, tDo - tRo, tDo - tRo + 1.6)), wet: seg(q, tDo - tRo, tJa - tRo + 0.6), flow: 0.3 * seg(q, tJa - tRo, d), z: lerp(2.0, 1.75, ease(seg(q, 0, d - tRo))), cx: 540, cy: 1400 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts47(c, 1 - ramp(t, tSo - 0.4, 0.25));
      const a1 = ramp(t, tSo - 0.3, 0.25) * (1 - ramp(t, tRo - 0.5, 0.25)); seriesTag47(c, a1); quote47(c, 'TOUT UN PEUPLE AVAIT SOIF…', 'EN PLEIN DÉSERT', a1, 260, 68, 88, ramp(t, tDe - 0.6, 0.3));
      const a2 = ramp(t, tRo - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); seriesTag47(c, a2); quote47(c, 'D\'UN SEUL ROCHER…', 'DOUZE SOURCES ONT JAILLI', a2, 260, 80, 66, ramp(t, tDo - 0.6, 0.3));
      caption(c, 'sourate Al-Baqara, verset 60', 480, a2 * ramp(t, tJa - 0.3, 0.3), 30);
    },
  },
  // 2. sura Al-Baqara; the open loop: one day this same people preferred onions… to a meal come down from the sky (Al-Baqara 61)
  promise: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.4), tBa = at('promise', 'al-baqara', 0, 2.6), tPo = at('promise', 'pourtant', 0, 4.0), tPr = at('promise', 'prefere', 0, 6.0), tOi = at('promise', 'oignons', 0, 7.0), tRe = at('promise', 'repas', 0, 8.6), tCi = at('promise', 'ciel', 0, 9.8);
      shots(c, t, [
        [0, (cc, q) => tih47(cc, t, NX47(DAY47, { n: 12, flow: 1, wet: 1, cloud: CL47, shade: 0.3, z: lerp(1.0, 1.06, ease(seg(q, 0, tPo))), cx: 540, cy: 1180, items: heroItems47(t, { joy: 0.3 }) }))],
        [tPo - 0.3, (cc, q) => tih47(cc, t, NX47(DUSK47, { n: 12, flow: 1, wet: 1, z: lerp(1.2, 1.14, ease(seg(q, 0, tOi - tPo))), cx: 560, cy: 1400,
          items: push => { asm47(push, t); musaAt47(push, t, { x: 260, y: 1640 }); } }))],
        [tOi - 0.3, (cc, q) => vegMat47(cc, t, { k: { oni: 1 }, big: 0.4, z: lerp(1.25, 1.35, ease(seg(q, 0, tRe - tOi))), cy: 1560 })],
        [tRe - 0.3, (cc, q) => mannaClose47(cc, t, { fill: 0.5, falling: true, z: lerp(1.0, 1.06, ease(seg(q, 0, d - tRe))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tPo - 0.4, 0.25)); topShade(c, a0 * 1.4); arabic(c, 'البقرة', 250, a0, 140); seriesTag47(c, a0);
      bigWord27(c, 'SOURATE AL-BAQARA', 400, a0 * ramp(t, tBa - 0.5, 0.3), 76, '#f6c453'); caption(c, 'une histoire du Coran', 470, a0 * ramp(t, tCo - 0.3, 0.3), 34);
      const a1 = ramp(t, tPo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote47(c, 'UN JOUR, ILS ONT PRÉFÉRÉ', 'DES OIGNONS…', a1, 260, 62, 96, ramp(t, tOi - 0.5, 0.3));
      caption(c, '…à un repas venu du ciel', 480, a1 * ramp(t, tRe - 0.3, 0.3), 40);
    },
  },
  // 3. after the sea, Moussa led the Children of Israel into the desert; no shade, no food, no water, a burning sun (according to the exegetes)
  desert: {
    grade: 'rgba(245,215,175,0.05)',
    draw(c, t, d) {
      const tMe = at('desert', 'mer', 0, 1.4), tMo = at('desert', 'moussa', 0, 2.0), tCo = at('desert', 'conduisit', 0, 3.6), tDe = at('desert', 'desert', 0, 5.6), tEx = at('desert', 'exegetes', 0, 6.6),
        tOm = at('desert', 'ombre', 0, 8.0), tNo = at('desert', 'nourriture', 0, 9.0), tEa = at('desert', 'eau', 0, 10.0), tSo = at('desert', 'soleil', 0, 11.0), tBr = at('desert', 'brulait', 0, 11.6);
      const dist = 70 * t;
      shots(c, t, [
        [0, (cc, q) => tih47(cc, t, NX47(DAWN47, { camp: false, rock: false, z: 1.5, cx: lerp(380, 520, seg(q, 0, tCo)), cy: 1500, items: push => caravan47(push, t, dist, { x0: 340, y: 1640 }) }))],
        [tCo - 0.3, (cc, q) => tih47(cc, t, NX47(DAY47, { camp: false, rock: false, dry: 0.4, z: 1.05, cx: 540, cy: 1250, items: push => caravan47(push, t, dist * 0.7, { x0: 560, y: 1560 }) }))],
        [tEx - 0.3, (cc, q) => tih47(cc, t, NX47(HOT47, { camp: false, rock: false, z: lerp(1.0, 1.1, ease(seg(q, 0, tOm - tEx))), cx: 540, cy: 1100 }))],
        [tOm - 0.3, (cc, q) => tih47(cc, t, NX47(HOT47, { camp: false, rock: false, z: lerp(1.85, 1.75, ease(seg(q, 0, tEa - tOm))), cx: 560, cy: 1540, items: push => caravan47(push, t, 20 * t, { x0: 420, y: 1660, shadeEyes: true, light: 0.8 }) }))],
        [tEa - 0.3, (cc, q) => dryClose47(cc, t, { sunA: 1, harsh: 1, heat: 1, z: lerp(1.0, 1.06, seg(q, 0, tSo - tEa)), cy: 1080 })],
        [tSo - 0.3, (cc, q) => tih47(cc, t, NX47(HOT47, { camp: false, rock: false, sunY: 760, z: lerp(1.2, 1.35, ease(seg(q, 0, d - tSo))), cx: 680, cy: 900 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tEx - 0.4, 0.25)); topShade(c, a1 * 1.4); arabic(c, 'موسى', 240, a1, 130);
      bigWord27(c, 'APRÈS LA MER…', 380, a1 * ramp(t, tMe - 0.5, 0.3), 72); bigWord27(c, 'LE DÉSERT', 470, a1 * ramp(t, tDe - 0.5, 0.3), 92, '#f6c453'); caption(c, 'Moussa, paix sur lui', 540, a1 * ramp(t, tMo, 0.3), 32);
      const a2 = ramp(t, tEx - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)), w = tt => ramp(t, tt - 0.4, 0.3); topShade(c, a2 * 1.5);
      bigWord27(c, 'NI OMBRE,', 270, a2 * w(tOm), 84); bigWord27(c, 'NI NOURRITURE,', 370, a2 * w(tNo), 84); bigWord27(c, 'NI EAU', 480, a2 * w(tEa), 104, '#f6c453');
      caption(c, 'selon les exégètes', 560, a2, 32);
    },
  },
  // 4. the cloud, the manna and the quails (Al-Baqara 57); manna like sweet dew each morning, quails coming by themselves (exegetes)
  cloud: {
    grade: 'rgba(240,220,190,0.05)',
    draw(c, t, d) {
      const tCv = at('cloud', 'couverts', 0, 2.2), tNu = at('cloud', 'nuage', 0, 3.6), tMa = at('cloud', 'manne', 0, 6.4), tCa = at('cloud', 'cailles', 0, 7.4), tEx = at('cloud', 'exegetes', 0, 8.8),
        tRo = at('cloud', 'rosee', 0, 11.4), tCa2 = at('cloud', 'cailles', 1, 13.0), tEl = at('cloud', 'elles-memes', 0, 14.4);
      const clx = lerp(-500, 460, ease(seg(t, 0.2, tNu + 0.6))), cla = ease(seg(t, 0, tNu));
      shots(c, t, [
        [0, (cc, q) => tih47(cc, t, NX47(HOT47, { heat: 1 - cla, harsh: 1 - cla, sunA: 1 - 0.6 * cla, n: 0, dry: 0.7, cloud: { x: clx, y: 720, a: 1, s: 1.0 }, shade: cla, z: lerp(1.0, 1.05, ease(seg(q, 0, tMa))), cx: 540, cy: 1180,
          items: push => people47(push, t, THIRST47, { light: 0.85 - 0.15 * cla }) }))],
        [tMa - 0.3, (cc, q) => tih47(cc, t, NX47(DAWN47, { n: 0, manna: 1, z: lerp(1.7, 1.6, ease(seg(q, 0, tCa - tMa))), cx: 520, cy: 1520,
          items: push => people47(push, t, [[300, 1620, 3, { pose: 'kneel' }], [520, 1680, 9, { pose: 'kneel' }], [760, 1640, 1, { reach: 0.6 }], [420, 1780, 8, { pose: 'kneel' }], [880, 1760, 5, {}]]) }))],
        [tCa - 0.3, (cc, q) => tih47(cc, t, NX47(DUSK47, { n: 0, quail: seg(q, 0, 2.2), z: lerp(1.2, 1.3, ease(seg(q, 0, tEx - tCa))), cx: 540, cy: 1260 }))],
        [tEx - 0.3, (cc, q) => mannaClose47(cc, t, { fill: lerp(0.1, 0.8, seg(q, 0, tCa2 - tEx)), falling: true, z: lerp(1.0, 1.12, ease(seg(q, 0, tCa2 - tEx))) })],
        [tCa2 - 0.3, (cc, q) => tih47(cc, t, NX47(DUSK47, { n: 0, quail: 1, z: lerp(2.6, 2.45, ease(seg(q, 0, d - tCa2))), cx: 980, cy: 1720 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMa - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'وظللنا عليكم الغمام', 240, a1, 96);
      bigWord27(c, '« NOUS VOUS AVONS COUVERTS', 365, a1 * ramp(t, tCv - 0.6, 0.3), 54); bigWord27(c, 'DE L\'OMBRE DU NUAGE »', 445, a1 * ramp(t, tNu - 0.6, 0.3), 70, '#f6c453'); caption(c, 'Al-Baqara, verset 57', 510, a1, 28);
      const a2 = ramp(t, tMa - 0.3, 0.25) * (1 - ramp(t, tEx - 0.4, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'وأنزلنا عليكم المن والسلوى', 240, a2, 84);
      bigWord27(c, 'LA MANNE', 365, a2, 84, '#f6c453'); bigWord27(c, 'ET LES CAILLES', 450, a2 * ramp(t, tCa - 0.5, 0.3), 76, '#f6c453');
      const a3 = ramp(t, tEx - 0.3, 0.25) * (1 - ramp(t, tCa2 - 0.4, 0.25)); quote47(c, 'CHAQUE MATIN,', 'COMME UNE ROSÉE SUCRÉE', a3, 260, 70, 70, ramp(t, tRo - 0.6, 0.3)); caption(c, 'selon les exégètes', 480, a3, 32);
      const a4 = ramp(t, tCa2 - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote47(c, 'ET LES CAILLES', 'VENAIENT D\'ELLES-MÊMES', a4, 260, 76, 70, ramp(t, tEl - 0.7, 0.3)); caption(c, 'selon les exégètes', 480, a4, 32);
    },
  },
  // 5. but they needed water; the people came to Moussa, he asked for water for his people; « Strike the rock with your staff » (Al-Baqara 60)
  thirst: {
    grade: 'rgba(240,215,180,0.05)',
    draw(c, t, d) {
      const tEa = at('thirst', 'eau', 0, 2.4), tBe = at('thirst', 'beaucoup', 0, 3.2), tPe = at('thirst', 'peuple', 0, 4.4), tMo = at('thirst', 'moussa', 1, 6.4), tDe = at('thirst', 'demanda', 0, 6.8),
        tAl = at('thirst', 'allah', 0, 9.6), tFr = at('thirst', 'frappe', 0, 11.0), tBa = at('thirst', 'baton', 0, 13.0);
      shots(c, t, [
        [0, (cc, q) => dryClose47(cc, t, { sky: 'day', sunA: 1, harsh: 0.8, heat: 1, z: lerp(1.08, 1.0, seg(q, 0, tPe)), cy: 1080 })],
        [tPe - 0.3, (cc, q) => tih47(cc, t, NX47(DAY47, { n: 0, dry: 0.8, cloud: CL47, shade: 0.5, z: lerp(1.3, 1.4, ease(seg(q, 0, tDe - tPe))), cx: 560, cy: 1450,
          items: push => { people47(push, t, ASMB47, { face: -400, light: 0.82 }, ); musaAt47(push, t, { x: 240, y: 1640 }); } }))],
        [tDe - 0.3, (cc, q) => tih47(cc, t, NX47(DAY47, { n: 0, dry: 0.8, cloud: CL47, shade: 0.5, z: lerp(2.3, 2.4, ease(seg(q, 0, tAl - tDe))), cx: 300, cy: 1480,
          items: push => musaAt47(push, t, { x: 240, y: 1640, dua: true }) }))],
        [tAl - 0.3, (cc, q) => tih47(cc, t, NX47(DAY47, { n: 0, dry: 0.8, cloud: CL47, shade: 0.5, light: ramp(q, 0.2, 1.2), lightX: 240, lightW: 300, z: lerp(1.55, 1.45, ease(seg(q, 0, d - tAl))), cx: 420, cy: 1380,
          items: push => musaAt47(push, t, { x: 240, y: 1640 }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPe - 0.4, 0.25)); quote47(c, 'IL LEUR FALLAIT DE L\'EAU,', 'BEAUCOUP D\'EAU', a1, 260, 66, 92, ramp(t, tBe - 0.6, 0.3));
      const a2 = ramp(t, tPe - 0.3, 0.25) * (1 - ramp(t, tAl - 0.4, 0.25)); quote47(c, 'MOUSSA DEMANDA À BOIRE', 'POUR SON PEUPLE', a2, 260, 64, 84, ramp(t, tDe - 0.4, 0.3));
      const a3 = ramp(t, tAl - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'اضرب بعصاك الحجر', 240, a3, 104);
      bigWord27(c, '« FRAPPE LE ROCHER', 365, a3 * ramp(t, tFr - 0.6, 0.3), 76); bigWord27(c, 'AVEC TON BÂTON »', 450, a3 * ramp(t, tBa - 0.7, 0.3), 76, '#f6c453'); caption(c, 'Al-Baqara 60 · Al-A\'raf 160', 520, a3, 28);
    },
  },
  // 6. PEAK — Moussa raised his staff and struck the rock; from that dry stone gushed twelve springs (counter 0 → 12)
  springs: {
    grade: 'rgba(235,220,200,0.05)',
    draw(c, t, d) {
      const tLe = at('springs', 'leva', 0, 0.9), tFr = at('springs', 'frappa', 0, 2.0), tPi = at('springs', 'pierre', 0, 4.0), tJa = at('springs', 'jaillirent', 0, 5.0), tDo = at('springs', 'douze', 0, 5.8),
        tFra = at('springs', 'fraiche', 0, 7.4), tDe = at('springs', 'desert', 0, 8.2);
      const raise = seg(t, tLe - 0.2, tLe + 0.7), hit = seg(t, tFr - 0.05, tFr + 0.22), hitF = Math.sin(Math.PI * clamp((t - tFr - 0.17) / 0.5));
      const nS = 12 * ease(seg(t, tJa - 0.1, tDo + 1.9));
      shots(c, t, [
        [0, (cc, q) => tih47(cc, t, NX47(DAY47, { n: 0, dry: 0.8, cloud: CL47, shade: 0.5, hit: Math.max(0, hitF), shake: Math.max(0, hitF) * 0.5, z: lerp(1.9, 2.05, ease(seg(q, 0, tPi))), cx: 360, cy: 1430,
          items: push => musaAt47(push, t, { x: 200, y: 1600, raise, hit }) }))],
        [tPi - 0.3, (cc, q) => tih47(cc, t, NX47(DAY47, { n: nS, wet: seg(t, tJa, tDo + 1.5), dry: 0.8, cloud: CL47, shade: 0.5, z: lerp(2.15, 1.9, ease(seg(q, 0, tFra - tPi))), cx: 560, cy: 1290 }))],
        [tFra - 0.3, (cc, q) => tih47(cc, t, NX47(DAY47, { n: nS, wet: 1, flow: 0.35 * seg(q, 0, 3), dry: 0.6, cloud: CL47, shade: 0.4, z: lerp(1.25, 1.15, ease(seg(q, 0, tDe - tFra))), cx: 540, cy: 1330,
          items: push => { musaAt47(push, t, { x: 200, y: 1600 }); people47(push, t, [[900, 1600, 4, { armUp: 0.8 }], [1010, 1700, 7, { armUp: 0.6 }], [60, 1720, 6, { armUp: 0.7 }]], { light: 0.9 }); } }))],
        [tDe - 0.3, (cc, q) => dryClose47(cc, t, { sky: 'day', water: seg(q, 0.2, 2.6), z: lerp(1.0, 1.05, seg(q, 0, d - tDe)), cy: 1080 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      flashW(c, 0.55 * Math.max(0, hitF));
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tJa - 0.4, 0.25)); quote47(c, 'MOUSSA LEVA SON BÂTON…', 'ET FRAPPA LE ROCHER', a1, 260, 68, 80, ramp(t, tFr - 0.3, 0.25));
      const a2 = ramp(t, tJa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); arabic(c, 'فانفجرت منه اثنتا عشرة عينا', 230, a2, 80);
      bigWord27(c, 'DOUZE SOURCES', 360, a2 * ramp(t, tDo - 0.5, 0.3), 100, '#f6c453'); caption(c, 'd\'eau fraîche, en plein désert — Al-Baqara 60', 440, a2 * ramp(t, tFra - 0.4, 0.3), 30);
      springs47(c, nS, a2 * ramp(t, tJa - 0.2, 0.3), 1700);
    },
  },
  // 7. one spring for each of the twelve tribes; no one had to fight over water; « each tribe knew its drinking place »
  tribes: {
    grade: 'rgba(235,220,200,0.05)',
    draw(c, t, d) {
      const tTr = at('tribes', 'tribus', 0, 2.4), tPl = at('tribes', 'place', 0, 4.0), tPe = at('tribes', 'personne', 0, 5.0), tDi = at('tribes', 'disputer', 0, 6.4), tCo = at('tribes', 'coran', 0, 7.8), tCh = at('tribes', 'chaque', 1, 8.8), tBo = at('tribes', 'boire', 0, 10.4);
      const fl = lerp(0.35, 1, ease(seg(t, 0, tPl + 0.8)));
      const O = NX47(DAY47, { n: 12, wet: 1, flow: fl, dry: 0.3, cloud: CL47, shade: 0.3 });
      shots(c, t, [
        [0, (cc, q) => tih47(cc, t, NX47(O, { z: lerp(0.98, 1.04, ease(seg(q, 0, tPl))), cx: 540, cy: 1360, items: push => { tribes47(push, t, { k: seg(fl, 0.85, 1) }); musaAt47(push, t, { x: 200, y: 1600 }); } }))],
        [tPl - 0.3, (cc, q) => tih47(cc, t, NX47(O, { z: lerp(1.55, 1.5, ease(seg(q, 0, tPe - tPl))), cx: lerp(220, 250, seg(q, 0, 2)), cy: 1600, items: push => tribes47(push, t, { k: 1, joy: 0.2 }) }))],
        [tPe - 0.3, (cc, q) => tih47(cc, t, NX47(O, { z: lerp(1.55, 1.5, ease(seg(q, 0, tCo - tPe))), cx: lerp(900, 860, seg(q, 0, 2)), cy: 1600, items: push => tribes47(push, t, { k: 1, joy: 0.6 }) }))],
        [tCo - 0.3, (cc, q) => hero47(cc, t, { z: lerp(1.15, 1.08, ease(seg(q, 0, d - tCo))), cy: 1320 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPe - 0.4, 0.25)); quote47(c, 'UNE SOURCE POUR CHACUNE', 'DES DOUZE TRIBUS', a1, 260, 62, 84, ramp(t, tTr - 0.6, 0.3));
      springs47(c, 12, a1, 1700, 'DOUZE SOURCES · DOUZE TRIBUS');
      const a2 = ramp(t, tPe - 0.3, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); quote47(c, 'PERSONNE N\'AVAIT', 'À SE DISPUTER L\'EAU', a2, 260, 76, 80, ramp(t, tDi - 0.6, 0.3));
      const a3 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'قد علم كل أناس مشربهم', 240, a3, 96);
      bigWord27(c, '« CHAQUE TRIBU', 365, a3 * ramp(t, tCh - 0.6, 0.3), 80); bigWord27(c, 'SUT OÙ BOIRE »', 455, a3 * ramp(t, tBo - 0.6, 0.3), 88, '#f6c453'); caption(c, 'Al-Baqara, verset 60', 520, a3, 28);
    },
  },
  // 8. « Eat and drink of what Allah provides, and do not spread corruption in the land » (Al-Baqara 60); shade, pure water, a meal from the sky… day after day
  blessing: {
    grade: 'rgba(240,220,190,0.05)',
    draw(c, t, d) {
      const tMa = at('blessing', 'mangez', 0, 0.6), tBu = at('blessing', 'buvez', 0, 1.2), tSe = at('blessing', 'semez', 0, 4.0), tDs = at('blessing', 'desordre', 0, 4.8), tOm = at('blessing', 'ombre', 0, 7.0),
        tEa = at('blessing', 'eau', 0, 7.8), tRe = at('blessing', 'repas', 0, 8.8), tJo = at('blessing', 'jour', 0, 10.4);
      const O = NX47(DAY47, { n: 12, wet: 1, flow: 1, dry: 0.2, cloud: CL47, shade: 0.35 });
      const ph = 0.3 + (t - tJo + 0.3) * 0.55;
      shots(c, t, [
        [0, (cc, q) => tih47(cc, t, NX47(O, { z: lerp(1.05, 1.12, ease(seg(q, 0, tSe))), cx: 540, cy: 1300, items: push => { tribes47(push, t, { k: 1, joy: 0.2 }); musaAt47(push, t, { x: 200, y: 1600 }); } }))],
        [tSe - 0.3, (cc, q) => tih47(cc, t, NX47(DAWN47, { n: 12, wet: 1, flow: 1, manna: 1, cloud: { x: 640, y: 600, a: 0.7, s: 0.9 }, shade: 0.2, z: lerp(1.5, 1.42, ease(seg(q, 0, tOm - tSe))), cx: 620, cy: 1520,
          items: push => { tribes47(push, t, { k: 1 }); people47(push, t, [[760, 1700, 3, { pose: 'kneel' }], [880, 1760, 8, { pose: 'kneel' }]]); } }))],
        [tOm - 0.3, (cc, q) => tih47(cc, t, NX47(O, { z: lerp(1.0, 1.04, ease(seg(q, 0, tEa - tOm))), cx: 480, cy: 900, items: push => tribes47(push, t, { k: 1 }) }))],
        [tEa - 0.3, (cc, q) => tih47(cc, t, NX47(O, { z: lerp(1.35, 1.3, ease(seg(q, 0, tRe - tEa))), cx: 760, cy: 1560, items: push => tribes47(push, t, { k: 1 }) }))],
        [tRe - 0.3, (cc, q) => mannaClose47(cc, t, { fill: 0.9, z: lerp(1.08, 1.0, ease(seg(q, 0, tJo - tRe))) })],
        [tJo - 0.3, (cc, q) => tih47(cc, t, { ph, n: 12, wet: 1, flow: 1, z: 1.08, cx: 540, cy: 1250, sunA: 0, items: push => tribes47(push, t, { k: 1 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tOm - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'كلوا واشربوا من رزق الله', 240, a1, 92);
      bigWord27(c, '« MANGEZ ET BUVEZ', 365, a1 * ramp(t, tMa - 0.5, 0.3) * (1 - ramp(t, tSe - 0.5, 0.25)), 76); bigWord27(c, 'DE CE QU\'ALLAH VOUS ACCORDE', 445, a1 * ramp(t, tBu, 0.3) * (1 - ramp(t, tSe - 0.5, 0.25)), 56, '#f6c453');
      bigWord27(c, 'ET NE SEMEZ PAS', 365, a1 * ramp(t, tSe - 0.4, 0.3), 76); bigWord27(c, 'LE DÉSORDRE SUR LA TERRE »', 445, a1 * ramp(t, tDs - 0.5, 0.3), 58, '#f6c453'); caption(c, 'Al-Baqara, verset 60', 510, a1, 28);
      const a2 = ramp(t, tOm - 0.3, 0.25) * (1 - ramp(t, tJo - 0.4, 0.25)), w = tt => ramp(t, tt - 0.4, 0.3); topShade(c, a2 * 1.5);
      bigWord27(c, 'L\'OMBRE', 270, a2 * w(tOm), 80); bigWord27(c, 'L\'EAU PURE', 370, a2 * w(tEa), 80); bigWord27(c, 'UN REPAS DU CIEL', 470, a2 * w(tRe), 80, '#f6c453');
      const a3 = ramp(t, tJo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote47(c, 'JOUR APRÈS JOUR', '', a3, 300, 92, 80, 0);
    },
  },
  // 9. PROMISE KEPT — they grew weary: « O Moussa, we will not endure one single food! … greens, cucumbers, garlic, lentils… and onions » (Al-Baqara 61)
  onions: {
    grade: 'rgba(240,205,170,0.06)',
    draw(c, t, d) {
      const tTe = at('onions', 'temps', 0, 1.0), tLa = at('onions', 'lasserent', 0, 1.8), tMo = at('onions', 'moussa', 0, 2.8), tSu = at('onions', 'supporterons', 0, 3.8), tNo = at('onions', 'nourriture', 0, 5.2),
        tDe = at('onions', 'demande', 0, 6.0), tLe = at('onions', 'legumes', 0, 7.6), tCc = at('onions', 'concombres', 0, 8.4), tAi = at('onions', 'ail', 0, 9.2), tLn = at('onions', 'lentilles', 0, 10.0), tOi = at('onions', 'oignons', 0, 11.6);
      const K = { veg: seg(t, tLe - 0.2, tLe + 0.4), cuc: seg(t, tCc - 0.2, tCc + 0.4), gar: seg(t, tAi - 0.2, tAi + 0.4), len: seg(t, tLn - 0.2, tLn + 0.4), oni: seg(t, tOi - 0.2, tOi + 0.4) };
      shots(c, t, [
        [0, (cc, q) => tih47(cc, t, NX47(DUSK47, { n: 12, wet: 1, flow: 1, manna: 0.6, z: lerp(1.6, 1.5, ease(seg(q, 0, tMo))), cx: 620, cy: 1560,
          items: push => people47(push, t, [[420, 1640, 0, { dir: -1 }], [560, 1700, 3, {}], [700, 1650, 5, { dir: -1 }], [820, 1720, 8, { reach: 0.4 }], [640, 1820, 2, { pose: 'sit' }]], { face: 640 }), props: cc => { whisper33(cc, 560, 1700 - hY47(1700) * 0.95, 1.3, t, 1, ramp(t, tLa - 0.5, 0.4)); whisper33(cc, 700, 1650 - hY47(1650) * 0.95, 1.2, t + 0.4, -1, ramp(t, tLa - 0.2, 0.4)); } }))],
        [tMo - 0.3, (cc, q) => tih47(cc, t, NX47(DUSK47, { n: 12, wet: 1, flow: 1, z: lerp(1.55, 1.48, ease(seg(q, 0, tLe - tMo))), cx: 600, cy: 1520,
          items: push => { people47(push, t, ASMB47, { face: -400 }, ); musaAt47(push, t, { x: 260, y: 1640 }); }, props: cc => { } }))],
        [tLe - 0.3, (cc, q) => vegMat47(cc, t, { k: K, big: seg(t, tOi, tOi + 1.2), z: lerp(1.0, 1.12, ease(seg(q, 0, d - tLe))), cy: lerp(1300, 1460, ease(seg(q, tOi - tLe, tOi - tLe + 1.4))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMo - 0.4, 0.25)); quote47(c, 'MAIS AVEC LE TEMPS…', 'ILS SE LASSÈRENT', a1, 260, 70, 90, ramp(t, tLa - 0.6, 0.3));
      const a2 = ramp(t, tMo - 0.3, 0.25) * (1 - ramp(t, tLe - 0.4, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'لن نصبر على طعام واحد', 240, a2, 92);
      bigWord27(c, '« NOUS NE SUPPORTERONS PLUS', 365, a2 * ramp(t, tSu - 0.6, 0.3), 52); bigWord27(c, 'UNE SEULE NOURRITURE ! »', 440, a2 * ramp(t, tNo - 0.6, 0.3), 62, '#f6c453'); caption(c, 'Al-Baqara, verset 61', 505, a2, 28);
      const a3 = ramp(t, tLe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)), w = tt => ramp(t, tt - 0.3, 0.25); topShade(c, a3 * 1.6);
      const L = [['DES LÉGUMES', tLe], ['DES CONCOMBRES', tCc], ['DE L\'AIL', tAi], ['DES LENTILLES…', tLn]];
      L.forEach(([s, tt], i) => textGlow(c, s, W / 2, 220 + i * 62, '600 46px Lora', '#fff3dc', a3 * w(tt) * (1 - 0.5 * w(tOi)), '#000', 14));
      bigWord27(c, 'ET DES OIGNONS', 520, a3 * w(tOi), 96 * (1 + 0.15 * Math.sin(Math.PI * clamp((t - tOi) / 0.5))), '#f6c453');
      caption(c, 'à la place d\'un repas venu du ciel', 590, a3 * ramp(t, tOi + 0.6, 0.3), 32);
    },
  },
  // 10. the question to the viewer: what did Moussa answer? « Would you exchange what is better for what is lower? Go down to any town… » (Al-Baqara 61)
  question: {
    grade: 'rgba(240,210,180,0.06)',
    draw(c, t, d) {
      const tAv = at('question', 'avis', 0, 0.6), tRe = at('question', 'repondu', 0, 1.6), tMo = at('question', 'moussa', 0, 2.2), tCo = at('question', 'coran', 0, 3.4), tVo = at('question', 'voulez-vous', 0, 4.6),
        tMe = at('question', 'meilleur', 0, 6.2), tMb = at('question', 'moins', 0, 7.2), tDe = at('question', 'descendez', 0, 8.6), tDm = at('question', 'demandez', 0, 11.6);
      shots(c, t, [
        [0, (cc, q) => tih47(cc, t, NX47(DUSK47, { n: 12, wet: 1, flow: 1, z: lerp(1.25, 1.32, ease(seg(q, 0, tCo))), cx: 520, cy: 1420, items: push => { people47(push, t, ASMB47, { face: -400 }); musaAt47(push, t, { x: 260, y: 1640 }); } }))],
        [tCo - 0.3, (cc, q) => tih47(cc, t, NX47(DUSK47, { n: 12, wet: 1, flow: 1, z: lerp(2.3, 2.2, ease(seg(q, 0, tMe - tCo))), cx: 330, cy: 1480, light: 0.5, lightX: 260, lightW: 280, items: push => musaAt47(push, t, { x: 260, y: 1640, reach: 0.7 }) }))],
        [tMe - 0.3, (cc, q) => mannaClose47(cc, t, { fill: 0.9, z: lerp(1.05, 1.1, ease(seg(q, 0, tMb - tMe))) })],
        [tMb - 0.3, (cc, q) => vegMat47(cc, t, { k: { veg: 1, cuc: 1, gar: 1, len: 1, oni: 1 }, dim: 0.6, z: lerp(1.05, 1.0, ease(seg(q, 0, tDe - tMb))), cy: 1400 })],
        [tDe - 0.3, (cc, q) => tih47(cc, t, NX47(DUSK47, { sky: 'dusk', to: 'night', k: seg(q, 0, 5) * 0.4, n: 12, wet: 1, flow: 1, lamp: 0.7, z: lerp(1.0, 1.06, ease(seg(q, 0, d - tDe))), cx: 540, cy: 1150, items: push => tribes47(push, t, { k: 1 }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShade(c, a1 * 1.6);
      bigWord27(c, 'À TON AVIS…', 250, a1, 70); bigWord27(c, 'QU\'A RÉPONDU', 360, a1 * ramp(t, tRe - 0.5, 0.3), 84); bigWord27(c, 'MOUSSA ?', 460, a1 * ramp(t, tMo - 0.5, 0.3), 104, '#f6c453');
      caption(c, 'réponds en commentaire', 550, a1 * ramp(t, tMo + 0.3, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - ramp(t, tDe - 0.4, 0.25)); topShade(c, a2 * 1.6); arabic(c, 'أتستبدلون الذي هو أدنى بالذي هو خير', 240, a2, 70);
      bigWord27(c, '« VOULEZ-VOUS ÉCHANGER', 360, a2 * ramp(t, tVo - 0.5, 0.3), 64); bigWord27(c, 'LE MEILLEUR', 445, a2 * ramp(t, tMe - 0.5, 0.3), 78, '#f6c453'); bigWord27(c, 'CONTRE LE MOINS BON ? »', 525, a2 * ramp(t, tMb - 0.5, 0.3), 64);
      const a3 = ramp(t, tDe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote47(c, '« DESCENDEZ DANS UNE VILLE,', 'VOUS Y TROUVEREZ CE QUE VOUS DEMANDEZ »', a3, 260, 56, 44, ramp(t, tDe + 1.0, 0.3)); caption(c, 'Al-Baqara, verset 61', 480, a3, 28);
    },
  },
  // 11. the lesson: they had shade, pure water and a meal from the sky… and only looked at what they did not have. Before complaining, look at all Allah has already given you
  lesson: {
    grade: 'rgba(250,220,185,0.07)',
    draw(c, t, d) {
      const tOm = at('lesson', 'l\'ombre', 0, 1.0), tCi = at('lesson', 'ciel', 0, 3.6), tRe = at('lesson', 'regardaient', 0, 5.2), tPa = at('lesson', 'pas', 0, 7.4), tAv = at('lesson', 'avant', 0, 8.4), tPl = at('lesson', 'plaindre', 0, 9.4),
        tRg = at('lesson', 'regarde', 1, 10.0), tDo = at('lesson', 'donne', 0, 12.4);
      shots(c, t, [
        [0, (cc, q) => hero47(cc, t, { z: lerp(1.05, 1.12, ease(seg(q, 0, tRe))), cy: 1250 })],
        [tRe - 0.3, (cc, q) => vegMat47(cc, t, { k: { oni: 1, len: 1 }, dim: 0.5, z: lerp(1.2, 1.1, ease(seg(q, 0, tAv - tRe))), cy: 1480 })],
        [tAv - 0.3, (cc, q) => tih47(cc, t, NX47(DAWN47, { n: 12, wet: 1, flow: 1, manna: 1, cloud: { x: 600, y: 600, a: 0.8, s: 0.9 }, shade: 0.2, z: lerp(1.0, 1.05, ease(seg(q, 0, tDo - tAv))), cx: 540, cy: 1200, items: push => tribes47(push, t, { k: 1, joy: 0.3 }) }))],
        [tDo - 0.3, (cc, q) => hero47(cc, t, { z: lerp(1.2, 1.26, ease(seg(q, 0, d - tDo))), cy: 1300 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tRe - 0.4, 0.25)); quote47(c, 'L\'OMBRE, L\'EAU PURE,', 'UN REPAS VENU DU CIEL…', a1, 260, 70, 70, ramp(t, tCi - 0.8, 0.3));
      const a2 = ramp(t, tRe - 0.3, 0.25) * (1 - ramp(t, tAv - 0.4, 0.25)); quote47(c, 'ET ILS NE REGARDAIENT QUE', 'CE QU\'ILS N\'AVAIENT PAS', a2, 260, 58, 74, ramp(t, tPa - 0.9, 0.3));
      const a3 = ramp(t, tAv - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'الحمد لله', 230, a3, 120);
      bigWord27(c, 'AVANT DE TE PLAINDRE,', 365, a3 * ramp(t, tPl - 0.6, 0.3), 64); bigWord27(c, 'REGARDE CE QU\'ALLAH', 450, a3 * ramp(t, tRg - 0.4, 0.3), 70, '#f6c453'); bigWord27(c, 'T\'A DÉJÀ DONNÉ', 530, a3 * ramp(t, tDo - 0.6, 0.3), 70, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      hero47(c, 60 + t, { z: lerp(1.36, 1.33, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaText47(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero47(c, 60 + cd + t, { z: lerp(1.33, 1.3, seg(t, 0, d - 0.8)) }); }
      else hero47(c, 0, { z: 1.3 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaText47(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts47(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero47(c, 3, { z: 1.42, cy: 1360 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag47(c, 1);
      textS(c, 'D\'UN SEUL ROCHER', 250, 1, '700 84px Lora', 84, '#fff6e0', 24);
      textGlow(c, 'DOUZE SOURCES', W / 2, 365, '700 100px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, '…et ils ont réclamé des oignons', W / 2, 460, 'italic 500 44px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'اثنتا عشرة عينا', 1660, 1, 110);
      textGlow(c, 'Les douze sources · sourate Al-Baqara', W / 2, 1790, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
