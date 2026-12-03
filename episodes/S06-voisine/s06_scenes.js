
// ---------- « Mises en situation » episode 6 scenes
const Y0_6 = FY6(0) - ONL6, Y5_6 = FY6(5) - ONL6, Y2_6 = FY6(2) - ONL6; // feet on the hall floor, on the 5th and the 2nd floor landings
const SIMSIT = { x: 520 }, BAGST = [[460, 4], [380, 6]]; // Madame Simone sitting on the flight above the 2nd floor; her bags on the treads above her ([x, tread])
const treadY6 = (k, i) => FY6(k) - i * RISE6; // top of the i-th tread of the front flight F(k)
const DOORB = 1380, BILP = 1120; // 5th floor: Madame Simone at her door, Bilal facing her
// a walker on a path: pushes him into the right layer (back flight / the rest)
function walker6(P, dist, fn, back, items) { const p = pathAt6(P, dist); (p.layer === 'B' ? back : items)(p.y, () => fn(p)); return p; }
const P_IN = pathPts6([[1530, Y0_6], [1150, Y0_6]]); // Bilal comes in from the street door
const P_UP0 = pathPts6([[1150, Y0_6], [610, Y0_6], [HL1 - 4, HY6(0) - 11, onF6(0)]]); // …past Madame Simone and up the first flight
const P_TOP = pathPts6([[300, bLine6(4, 300), onB6(4)], [LR0 - 4, FY6(5) - 11, onB6(4)], [900, Y5_6]]); // up to the 5th floor
const P_DOWN = pathPts6([[700, FY6(3) - ONL6], [LR0 + 4, FY6(3) - 11], [HL1 + 4, HY6(2) - 11, onB6(2)], [HL1 - 110, HY6(2) - ONL6], [HL1 - 2, HY6(2) - ONL6], [330, fLine6(2, 330), onF6(2)]]); // he runs down to her
const P_BACKUP = pathPts6([[330, fLine6(2, 330)], [HL1 - 2, HY6(2) - 11, onF6(2)], [HL1 - 110, HY6(2) - ONL6], [HL1 + 4, HY6(2) - 11], [LR0 - 4, FY6(3) - 11, onB6(2)], [LR0 + 60, FY6(3) - ONL6]]);
const P_SIMUP = pathPts6([[SIMSIT.x, fLine6(2, SIMSIT.x)], [HL1 - 2, HY6(2) - 11, onF6(2)], [HL1 - 110, HY6(2) - ONL6], [HL1 + 4, HY6(2) - 11], [LR0 - 4, FY6(3) - 11, onB6(2)]]);
const bStep6 = d => stepOf(d, 300 * 0.82); // Bilal (child, h 300)
const sStep6 = d => stepOf(d, 268);
// Madame Simone sitting on the steps, her bags above her (k = how out of breath)
const simSit6 = (c, T, k = 1) => push => { const y = fLine6(2, SIMSIT.x);
  BAGST.forEach(([x, i], j) => push(treadY6(2, i) - 1, () => bagS6(c, x, treadY6(2, i), 0.66, { glowK: j === 0 ? 0.25 : 0 })));
  push(y + 1, () => simoneS6(c, T, { x: SIMSIT.x, y: y + 4, pose: 'sit', dir: -1, lean: 0.06 + 0.04 * k * Math.abs(Math.sin(T * 3.2)), sitCane: 62 })); };
const t6 = s => (s || 0); // (readability)

const SCENES = {
  // 1. HOOK — he pretended not to hear his 80-year-old neighbour… and at the bottom of her bag, there was a present for him
  hook: {
    grade: 'rgba(250,220,185,0.04)',
    draw(c, t, d) {
      const tVo = at('hook', 'voisine', 0, 2.6), tAu = at('hook', 'fond', 0, 4.6), tSa = at('hook', 'sac', 0, 5.6), tCa = at('hook', 'cadeau', 0, 6.6), tLu = at('hook', 'lui', 0, 7.4);
      shots(c, t, [
        [0, (cc, q) => { const dist = q * 34; heroS6(cc, t, { z: lerp(1.22, 1.3, ease(seg(q, 0, tAu))), b: { x: BILH.x - dist * 0.826, walk: 0.3 + bStep6(dist) } }); }],
        [tAu - 0.3, (cc, q) => bagCloseS6(cc, t, { z: lerp(1.0, 1.1, ease(seg(q, 0, d - tAu))), glowK: 0.5 + 0.5 * ramp(q, tCa - tAu - 0.3, 0.6), pull: 0.18 * ramp(q, tCa - tAu - 0.2, 0.8), hand: false })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTextsS6(c, 1 - ramp(t, tAu - 0.5, 0.25));
      const a2 = ramp(t, tAu - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET AU FOND DE SON SAC…', 'UN CADEAU POUR LUI', a2, 260, 72, 92, ramp(t, tCa - 0.5, 0.3)); seriesTagS6(c, a2);
    },
  },
  // 2. a situation of every day; the open loop: this flowered bag… wait to see what it was hiding
  promise: {
    grade: 'rgba(250,220,185,0.04)',
    draw(c, t, d) {
      const tJo = at('promise', 'jours', 0, 2.3), tSa = at('promise', 'sac', 0, 3.4), tAt = at('promise', 'attends', 0, 4.6), tCa = at('promise', 'cachait', 0, 6.0);
      shots(c, t, [
        [0, (cc, q) => stairsS6(cc, t, { z: lerp(0.9, 0.95, ease(seg(q, 0, tSa))), cx: 800, cy: 1220, items: push => { push(Y0_6 + 1, () => { bagS6(cc, SIMH.x + 120, Y0_6 + 14, 0.72, { glowK: 0.5 }); bagS6(cc, SIMH.x + 210, Y0_6 + 18, 0.7, {}); }); push(Y0_6, () => simoneS6(cc, t, { x: SIMH.x, y: Y0_6, dir: 1, lean: 0.08 })); } })],
        [tSa - 0.3, (cc, q) => bagCloseS6(cc, t, { z: lerp(1.05, 1.16, ease(seg(q, 0, d - tSa))), glowK: 0.4 + 0.6 * ramp(q, tAt - tSa, 0.8) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tSa - 0.4, 0.25)); quoteS4(c, 'UNE SITUATION', 'DE TOUS LES JOURS', a0, 260, 76, 80, ramp(t, tJo - 0.6, 0.3)); seriesTagS6(c, a0);
      caption(c, 'mise en situation — histoire inventée, leçon du Coran', 480, a0, 30);
      const a1 = ramp(t, tSa - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'CE SAC À FLEURS…', 'ATTENDS DE VOIR CE QU\'IL CACHAIT', a1, 260, 84, 58, ramp(t, tAt - 0.4, 0.3));
    },
  },
  // 3. one Wednesday, Bilal came home from school; on the lift, a notice: « Out of order »; in the hall, Madame Simone, his neighbour on the fifth floor,
  //    was putting down her two big shopping bags, leaning on her cane
  lift: {
    grade: 'rgba(250,220,185,0.05)',
    draw(c, t, d) {
      const tMe = at('lift', 'mercredi', 0, 0.6), tEc = at('lift', 'ecole', 0, 2.4), tAs = at('lift', 'ascenseur', 0, 3.4), tPa = at('lift', 'panne', 0, 5.0), tHa = at('lift', 'hall', 0, 6.0), tSi = at('lift', 'simone', 0, 7.0),
        tCi = at('lift', 'cinquieme', 0, 8.6), tPo = at('lift', 'posait', 0, 9.4), tSc = at('lift', 'sacs', 0, 10.6), tCa = at('lift', 'canne', 0, 12.4);
      const simI = (cc, q, put) => push => { push(Y0_6 + 1, () => { if (put >= 1) { bagS6(cc, SIMH.x + 120, Y0_6 + 14, 0.72, { glowK: 0.3 }); bagS6(cc, SIMH.x + 210, Y0_6 + 18, 0.7, {}); } });
        push(Y0_6, () => simoneS6(cc, t, { x: SIMH.x, y: Y0_6, dir: 1, lean: 0.07 + 0.1 * (1 - put), reach: put < 1 ? 0.35 : 0 }));
        if (put < 1) { const s = 268 / 300, by = lerp(Y0_6 - 40, Y0_6 + 14, ease(put)); push(Y0_6 + 2, () => { bagS6(cc, SIMH.x + 105, by, 0.72, {}); bagS6(cc, SIMH.x + 190, by + 4, 0.7, {}); }); } };
      shots(c, t, [
        [0, (cc, q) => { const dist = Math.max(0, q - 0.3) * 150, p = pathAt6(P_IN, dist); stairsS6(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, tAs))), cx: 1250, cy: 1380,
          items: push => push(p.y, () => bilalS6(cc, t, { x: p.x, y: p.y, dir: -1, walk: p.done ? undefined : bStep6(dist) })) }); }],
        [tAs - 0.3, (cc, q) => stairsS6(cc, t, { z: lerp(2.5, 2.7, ease(seg(q, 0, tHa - tAs))), cx: 1115, cy: 1440,
          items: push => push(Y0_6, () => bilalS6(cc, t, { x: 1150, y: Y0_6, dir: -1, lean: -0.02 })) })],
        [tHa - 0.3, (cc, q) => stairsS6(cc, t, { z: lerp(1.42, 1.48, ease(seg(q, 0, tPo - tHa))), cx: 940, cy: 1400, items: simI(cc, q, 0) })],
        [tPo - 0.3, (cc, q) => stairsS6(cc, t, { z: lerp(1.6, 1.68, ease(seg(q, 0, d - tPo))), cx: 960, cy: 1430, items: push => { simI(cc, q, ramp(q, 0.3, 1.4))(push); push(Y0_6 + 3, () => bilalS6(cc, t, { x: 1150, y: Y0_6, dir: -1 })); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAs - 0.4, 0.25)); quoteS4(c, 'UN MERCREDI,', 'BILAL RENTRAIT DE L\'ÉCOLE', a1, 260, 88, 72, ramp(t, tEc - 0.8, 0.3));
      const a2 = ramp(t, tAs - 0.3, 0.25) * (1 - ramp(t, tHa - 0.4, 0.25)); quoteS4(c, 'SUR L\'ASCENSEUR…', '« EN PANNE »', a2, 260, 80, 100, ramp(t, tPa - 0.5, 0.3));
      const a3 = ramp(t, tHa - 0.3, 0.25) * (1 - ramp(t, tPo - 0.4, 0.25)); quoteS4(c, 'MADAME SIMONE,', 'SA VOISINE DU 5e ÉTAGE', a3, 260, 88, 76, ramp(t, tCi - 0.6, 0.3));
      const a4 = ramp(t, tPo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'DEUX GROS SACS…', 'ET SA CANNE', a4, 260, 88, 92, ramp(t, tCa - 0.5, 0.3));
    },
  },
  // 4. « Bilal, my dear… can you help me? » He had heard her, in spite of his earbuds. But he lowered his head and ran up the stairs four at a time,
  //    as if he had heard nothing
  ignore: {
    grade: 'rgba(240,220,200,0.05)',
    draw(c, t, d) {
      const tBi = at('ignore', 'bilal', 0, 0.4), tGr = at('ignore', 'grand', 0, 1.4), tAi = at('ignore', 'aider', 0, 2.6), tEn = at('ignore', 'entendue', 0, 4.0), tEc = at('ignore', 'ecouteurs', 0, 5.6),
        tMa = at('ignore', 'mais', 0, 6.6), tBa = at('ignore', 'baissa', 0, 7.4), tMo = at('ignore', 'monta', 0, 8.6), tQu = at('ignore', 'quatre', 0, 9.6), tCo = at('ignore', 'comme', 0, 10.8), tRi = at('ignore', 'rien', 0, 12.0);
      const bags = cc => push => push(Y0_6 + 1, () => { bagS6(cc, SIMH.x + 120, Y0_6 + 14, 0.72, { glowK: 0.3 }); bagS6(cc, SIMH.x + 210, Y0_6 + 18, 0.7, {}); });
      shots(c, t, [
        [0, (cc, q) => stairsS6(cc, t, { z: lerp(1.5, 1.56, ease(seg(q, 0, tEn))), cx: 1000, cy: 1420, items: push => { bags(cc)(push);
          push(Y0_6, () => simoneS6(cc, t, { x: SIMH.x, y: Y0_6, dir: 1, lean: 0.06, reach: 0.5 * ramp(q, tBi - 0.2, 0.5) }));
          push(Y0_6 + 3, () => bilalS6(cc, t, { x: 1150, y: Y0_6, dir: -1, lean: 0.03 * ramp(q, tAi, 0.5) })); } })],
        [tEn - 0.3, (cc, q) => { stairsS6(cc, t, { z: lerp(3.0, 3.2, ease(seg(q, 0, tMa - tEn))), cx: 1135, cy: Y0_6 - 225, items: push => push(Y0_6 + 3, () => bilalS6(cc, t, { x: 1150, y: Y0_6, dir: -1, lean: 0.04 })),
          post: c2 => notesS6(c2, t, 1172, Y0_6 - 232, 1, 0.7) }); }],
        [tBa - 0.3, (cc, q) => { const dist = Math.max(0, q - 0.5) * 330, p = pathAt6(P_UP0, dist); stairsS6(cc, t, { z: lerp(1.12, 1.16, ease(seg(q, 0, tCo - tBa))), cx: 760, cy: 1330,
          items: push => { bags(cc)(push); push(Y0_6, () => simoneS6(cc, t, { x: SIMH.x, y: Y0_6, dir: p.x < SIMH.x ? -1 : 1, lean: 0.06, reach: 0.5 - 0.2 * ramp(q, 2.0, 1) }));
            push(p.y + 3, () => bilalS6(cc, t, { x: p.x, y: p.y, dir: -1, walk: p.done ? undefined : bStep6(dist), lean: q < 0.5 ? 0.08 * ramp(q, 0, 0.4) : 0.1 })); } }); }],
        [tCo - 0.3, (cc, q) => stairsS6(cc, t, { z: lerp(1.7, 1.78, ease(seg(q, 0, d - tCo))), cx: 860, cy: 1460, dim: 0.25 * ramp(q, 0.4, 1),
          items: push => { bags(cc)(push); push(Y0_6, () => simoneS6(cc, t, { x: SIMH.x, y: Y0_6, dir: -1, lean: 0.07, reach: 0.3 * (1 - ramp(q, 0.3, 1.2)) })); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tEn - 0.4, 0.25)); quoteS4(c, '« BILAL, MON GRAND…', 'TU PEUX M\'AIDER ? »', a1, 260, 84, 96, ramp(t, tAi - 0.8, 0.3));
      const a2 = ramp(t, tEn - 0.3, 0.25) * (1 - ramp(t, tBa - 0.4, 0.25)); quoteS4(c, 'IL L\'AVAIT ENTENDUE…', 'MALGRÉ SES ÉCOUTEURS', a2, 260, 84, 84, ramp(t, tEc - 0.6, 0.3));
      const a3 = ramp(t, tBa - 0.3, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); quoteS4(c, 'IL BAISSA LA TÊTE…', 'ET MONTA QUATRE À QUATRE', a3, 260, 88, 70, ramp(t, tMo - 0.4, 0.3));
      const a4 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'COMME S\'IL', 'N\'AVAIT RIEN ENTENDU', a4, 260, 92, 84, ramp(t, tRi - 0.8, 0.3));
    },
  },
  // 5. upstairs his mother opened: « Did you meet Madame Simone? With the lift out of order, poor thing… » Bilal said nothing.
  //    In the stairwell, her cane could be heard: knock… knock… step after step
  home: {
    grade: 'rgba(245,220,195,0.05)',
    draw(c, t, d) {
      const tHa = at('home', 'haut', 0, 0.4), tMe = at('home', 'mere', 0, 1.2), tOu = at('home', 'ouvrit', 0, 2.0), tCr = at('home', 'croise', 0, 3.0), tSi = at('home', 'simone', 0, 4.0), tAv = at('home', 'avec', 0, 4.8),
        tPv = at('home', 'pauvre', 0, 7.0), tRe = at('home', 'repondit', 0, 8.6), tEs = at('home', 'escalier', 0, 10.2), tCn = at('home', 'canne', 0, 11.4), tT1 = at('home', 'toc', 0, 12.0), tT2 = at('home', 'toc', 1, 13.0), tMa = at('home', 'marche', 0, 14.0);
      const gap = Math.max(0.8, tT2 - tT1), stepAt = tt => Math.max(0, 0.18 + (tt - tT1) / gap);
      shots(c, t, [
        [0, (cc, q) => { const dist = q * 260, p = pathAt6(P_TOP, dist); stairsS6(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, tCr))), cx: 760, cy: FY6(5) - 330, openA: { k: 5, v: ramp(q, tOu - 0.3, 0.6) },
          back: push => { if (p.layer === 'B') push(p.y, () => bilalS6(cc, t, { x: p.x, y: p.y, dir: 1, walk: bStep6(dist), lean: 0.08 })); },
          items: push => { if (q > tOu - 0.1) push(Y5_6 - 2, () => mereS6(cc, t, { x: 785, y: Y5_6, dir: 1 })); if (p.layer !== 'B') push(p.y, () => bilalS6(cc, t, { x: p.x, y: p.y, dir: p.done && q > tOu ? -1 : 1, walk: p.done ? undefined : bStep6(dist), lean: p.done ? 0 : 0.05 })); } }); }],
        [tCr - 0.3, (cc, q) => stairsS6(cc, t, { z: lerp(1.85, 1.92, ease(seg(q, 0, tRe - tCr))), cx: 860, cy: FY6(5) - 220, openA: { k: 5, v: 1 },
          items: push => { push(Y5_6 - 2, () => mereS6(cc, t, { x: 785, y: Y5_6, dir: 1, armUp: 0.25 + 0.1 * Math.sin(q * 3) * ramp(q, tAv - tCr, 0.5) })); push(Y5_6, () => bilalS6(cc, t, { x: 900, y: Y5_6, dir: -1 })); } })],
        [tRe - 0.3, (cc, q) => stairsS6(cc, t, { z: lerp(2.5, 2.6, ease(seg(q, 0, tEs - tRe))), cx: 880, cy: FY6(5) - 200, openA: { k: 5, v: 1 }, dim: 0.3,
          items: push => { push(Y5_6 - 2, () => mereS6(cc, t, { x: 785, y: Y5_6, dir: 1 })); push(Y5_6, () => bilalS6(cc, t, { x: 900, y: Y5_6, dir: -1, lean: 0.07 * ramp(q, 0.2, 0.8) })); } })],
        [tEs - 0.3, (cc, q) => caneCloseS6(cc, t, { z: 1.0, step: stepAt(t) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      [tT1, tT2, tT1 + 2 * gap].forEach(ts => { const [x, y] = caneTipS6(stepAt(ts) + 0.02, 1.0); if (t > tEs - 0.3) tocS6(c, x - 40, y - 120, seg(t, ts - 0.05, ts + 1.0), 80); });
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCr - 0.4, 0.25)); quoteS4(c, 'EN HAUT,', 'SA MÈRE LUI OUVRIT', a1, 260, 88, 80, ramp(t, tMe - 0.5, 0.3));
      const a2 = ramp(t, tCr - 0.3, 0.25) * (1 - ramp(t, tAv - 0.4, 0.25)); quoteS4(c, '« TU AS CROISÉ', 'MADAME SIMONE ? »', a2, 260, 88, 88, ramp(t, tSi - 0.6, 0.3));
      const a3 = ramp(t, tAv - 0.3, 0.25) * (1 - ramp(t, tRe - 0.4, 0.25)); quoteS4(c, '« AVEC L\'ASCENSEUR EN PANNE,', 'LA PAUVRE… »', a3, 260, 62, 92, ramp(t, tPv - 0.6, 0.3));
      const a4 = ramp(t, tRe - 0.3, 0.25) * (1 - ramp(t, tEs - 0.4, 0.25)); quoteS4(c, 'BILAL', 'NE RÉPONDIT RIEN', a4, 260, 92, 88, ramp(t, tRe - 0.1, 0.3));
      const a5 = ramp(t, tEs - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'DANS L\'ESCALIER, SA CANNE…', 'MARCHE APRÈS MARCHE', a5, 260, 66, 84, ramp(t, tMa - 0.5, 0.3));
    },
  },
  // 6. then, nothing. Bilal leaned over the banister. Three floors down, Madame Simone was sitting on a step, out of breath, her bags at her feet
  stop: {
    grade: 'rgba(225,220,235,0.05)',
    draw(c, t, d) {
      const tPu = at('stop', 'puis', 0, 0.3), tRi = at('stop', 'rien', 0, 1.2), tPe = at('stop', 'pencha', 0, 2.6), tRa = at('stop', 'rampe', 0, 3.8), tTr = at('stop', 'trois', 0, 4.6), tSi = at('stop', 'simone', 0, 6.4),
        tAs = at('stop', 'assise', 0, 7.2), tSo = at('stop', 'souffle', 0, 9.2), tPi = at('stop', 'pieds', 0, 10.4);
      const lastStep = Math.floor(0.18 + 3) + 0.18; // the cane stays planted
      const bil = cc => push => push(Y5_6, () => bilalS6(cc, t, { x: 650, y: Y5_6, dir: -1, lean: 0.16 * ramp(t, tPe, 0.6), reach: 0.3 }));
      shots(c, t, [
        [0, (cc, q) => caneCloseS6(cc, t, { z: 1.0, step: lastStep, dim: 0.5 * ramp(q, 0.3, 1.2) })],
        [tPe - 0.4, (cc, q) => stairsS6(cc, t, { z: lerp(1.65, 1.72, ease(seg(q, 0, tTr - tPe))), cx: 700, cy: FY6(5) - 260, openA: { k: 5, v: 1 }, items: bil(cc) })],
        [tTr - 0.3, (cc, q) => { const k = ease(seg(q, 0.2, tAs - tTr + 0.6)), z = lerp(0.95, 1.45, ease(seg(q, tSo - tTr - 0.6, tSo - tTr + 1.4)));
          stairsS6(cc, t, { z, cx: lerp(560, 480, ease(seg(q, tSo - tTr - 0.6, tSo - tTr + 1.4))), cy: lerp(FY6(5) - 500, FY6(2) - 320, k), openA: { k: 5, v: 1 }, items: push => { bil(cc)(push); simSit6(cc, t, 1)(push); } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.3) * (1 - ramp(t, tPe - 0.5, 0.25)); quoteS4(c, 'PUIS…', 'PLUS RIEN.', a1, 260, 96, 100, ramp(t, tRi - 0.5, 0.3));
      const a2 = ramp(t, tPe - 0.3, 0.25) * (1 - ramp(t, tTr - 0.4, 0.25)); quoteS4(c, 'BILAL SE PENCHA', 'PAR-DESSUS LA RAMPE', a2, 260, 84, 84, ramp(t, tRa - 0.6, 0.3));
      const a3 = ramp(t, tTr - 0.3, 0.25) * (1 - ramp(t, tSo - 0.5, 0.25)); quoteS4(c, 'TROIS ÉTAGES PLUS BAS…', 'ASSISE SUR UNE MARCHE', a3, 260, 76, 80, ramp(t, tAs - 0.5, 0.3));
      const a4 = ramp(t, tSo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'À BOUT DE SOUFFLE,', 'SES SACS À SES PIEDS', a4, 260, 88, 80, ramp(t, tPi - 0.6, 0.3));
    },
  },
  // 7. he remembered a saying of the Prophet ﷺ: « Jibril kept recommending the neighbour to me, until I thought he would make him an heir » (Bukhari 6014, Muslim 2624)
  hadith: {
    grade: 'rgba(210,214,245,0.05)',
    draw(c, t, d) {
      const tRa = at('hadith', 'rappela', 0, 0.8), tPr = at('hadith', 'prophete', 0, 2.4), tJi = at('hadith', 'jibril', 0, 5.6), tVo = at('hadith', 'voisin', 0, 8.0), tPo = at('hadith', 'point', 0, 8.8), tHe = at('hadith', 'heriter', 0, 11.4);
      shots(c, t, [
        [0, (cc, q) => stairsS6(cc, t, { z: lerp(2.4, 2.5, ease(seg(q, 0, tJi))), cx: 640, cy: FY6(5) - 210, openA: { k: 5, v: 1 }, dim: 0.35, tint: 'rgba(60,80,150,0.14)',
          items: push => push(Y5_6, () => bilalS6(cc, t, { x: 650, y: Y5_6, dir: -1, lean: 0.16, reach: 0.3 })) })],
        [tJi - 0.4, (cc, q) => stairsS6(cc, t, { z: lerp(0.82, 0.78, ease(seg(q, 0, d - tJi))), cx: 620, cy: lerp(FY6(3) + 120, FY6(3) + 60, seg(q, 0, d - tJi)), openA: { k: 5, v: 1 }, dim: 0.45, lamps: 0.6,
          items: push => { push(Y5_6, () => bilalS6(cc, t, { x: 650, y: Y5_6, dir: -1, lean: 0.16, reach: 0.3 })); simSit6(cc, t, 0.6)(push); },
          post: c2 => { const k = ramp(q, 0.5, 1.5); c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, SIMSIT.x, fLine6(2, SIMSIT.x) - 120, 320, '#ffd8a0', 0.22 * k); glow(c2, 650, Y5_6 - 120, 260, '#ffd8a0', 0.18 * k); c2.restore(); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tJi - 0.5, 0.25)); quoteS4(c, 'IL SE RAPPELA', 'UNE PAROLE DU PROPHÈTE', a1, 260, 88, 66, ramp(t, tPr - 0.8, 0.3));
      const a2 = ramp(t, tJi - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2); arabic(c, 'ما زال جبريل يوصيني بالجار', 230, a2, 76);
      caption(c, 'le Prophète, paix et bénédictions sur lui — Bukhari 6014, Muslim 2624', 318, a2, 25);
      bigWord27(c, '« JIBRIL N\'A CESSÉ DE ME', 410, a2, 58, '#fff6e0'); bigWord27(c, 'RECOMMANDER LE VOISIN…', 486, a2 * ramp(t, tVo - 0.8, 0.3), 58, '#f6c453');
      bigWord27(c, 'AU POINT QUE J\'AI CRU QU\'IL', 572, a2 * ramp(t, tPo - 0.4, 0.3), 50, '#fff6e0'); bigWord27(c, 'ALLAIT LE FAIRE HÉRITER »', 640, a2 * ramp(t, tHe - 1.0, 0.3), 54, '#f6c453');
    },
  },
  // 8. Bilal raced down the stairs: « Give them to me, Madame, I'll carry them up! » He carried both bags to the fifth floor, and she climbed behind him, slowly
  run: {
    grade: 'rgba(250,222,190,0.05)',
    draw(c, t, d) {
      const tDe = at('run', 'devala', 0, 0.6), tDo = at('run', 'donnez', 0, 2.2), tMo = at('run', 'monte', 0, 3.6), tPo = at('run', 'porta', 0, 4.6), tCi = at('run', 'cinquieme', 0, 6.8), tDe2 = at('run', 'derriere', 0, 8.0), tDc = at('run', 'doucement', 0, 9.2);
      const dRun = P_DOWN.L, vRun = dRun / Math.max(1.2, tDo - 0.5);
      shots(c, t, [
        [0, (cc, q) => { const dist = q * vRun, p = pathAt6(P_DOWN, dist), ly = p.y; stairsS6(cc, t, { z: 1.12, cx: 430, cy: clamp(ly - 260, FY6(2) - 420, FY6(3) - 300),
          back: push => { if (p.layer === 'B') push(p.y, () => bilalS6(cc, t, { x: p.x, y: p.y, dir: p.dir, walk: bStep6(dist), lean: -0.05 })); },
          items: push => { simSit6(cc, t, 1)(push); if (p.layer !== 'B') push(p.y, () => bilalS6(cc, t, { x: p.x, y: p.y, dir: p.done ? 1 : p.dir, walk: p.done ? undefined : bStep6(dist), lean: p.done ? 0 : -0.04 })); } }); }],
        [tDo - 0.3, (cc, q) => { const tk = ramp(q, tMo - tDo + 0.2, 0.6); stairsS6(cc, t, { z: lerp(2.0, 2.08, ease(seg(q, 0, tPo - tDo))), cx: 430, cy: FY6(2) - 300,
          items: push => { const y = fLine6(2, SIMSIT.x); push(y + 1, () => simoneS6(cc, t, { x: SIMSIT.x, y: y + 4, pose: 'sit', dir: -1, lean: 0.05, sitCane: 62 }));
            if (tk < 0.5) BAGST.forEach(([x, i], j) => push(treadY6(2, i) - 1, () => bagS6(cc, x, treadY6(2, i), 0.66, { glowK: j === 0 ? 0.25 : 0 })));
            push(fLine6(2, 330), () => bilalS6(cc, t, { x: 330, y: fLine6(2, 330), dir: 1, reach: 0.55 * ramp(q, 0.2, 0.5) * (1 - tk), lean: 0.06, bags: tk >= 0.5, buds: 0 })); } }); }],
        [tPo - 0.3, (cc, q) => { const dB = q * 175, pB = pathAt6(P_BACKUP, dB), dS = Math.max(0, q - 0.8) * 70, pS = pathAt6(P_SIMUP, dS);
          stairsS6(cc, t, { z: 1.25, cx: 400, cy: lerp(FY6(2) - 330, FY6(3) - 160, ease(seg(q, 0, d - tPo))),
            back: push => { if (pB.layer === 'B') push(pB.y, () => bilalS6(cc, t, { x: pB.x, y: pB.y, dir: pB.dir, walk: bStep6(dB), lean: 0.08, bags: 1, buds: 0 })); if (pS.layer === 'B') push(pS.y, () => simoneS6(cc, t, { x: pS.x, y: pS.y, dir: pS.dir, walk: sStep6(dS) })); },
            items: push => { if (pB.layer !== 'B') push(pB.y, () => bilalS6(cc, t, { x: pB.x, y: pB.y, dir: pB.done ? 1 : pB.dir, walk: pB.done ? undefined : bStep6(dB), lean: 0.08, bags: 1, buds: 0 }));
              if (pS.layer !== 'B') push(pS.y, () => simoneS6(cc, t, { x: pS.x, y: pS.y, dir: pS.dir, walk: dS > 0 ? sStep6(dS) : undefined, lean: 0.1 })); } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tDo - 0.4, 0.25)); quoteS4(c, 'BILAL DÉVALA', 'L\'ESCALIER', a1, 260, 96, 96, ramp(t, tDe - 0.2, 0.3));
      const a2 = ramp(t, tDo - 0.3, 0.25) * (1 - ramp(t, tPo - 0.4, 0.25)); quoteS4(c, '« DONNEZ, MADAME,', 'JE LES MONTE ! »', a2, 260, 88, 96, ramp(t, tMo - 0.6, 0.3));
      const a3 = ramp(t, tPo - 0.3, 0.25) * (1 - ramp(t, tDe2 - 0.4, 0.25)); quoteS4(c, 'IL PORTA LES DEUX SACS', 'JUSQU\'AU 5e ÉTAGE', a3, 260, 72, 88, ramp(t, tCi - 0.6, 0.3));
      const a4 = ramp(t, tDe2 - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET ELLE MONTA DERRIÈRE LUI,', 'DOUCEMENT', a4, 260, 66, 96, ramp(t, tDc - 0.5, 0.3));
    },
  },
  // 9. PEAK — at her door she took out of the flowered bag a packet of madeleines: « I had bought them for you. You always say hello to me. »
  //    Bilal lowered his head: « I'm sorry, Madame… I had heard you. »
  peak: {
    grade: 'rgba(255,222,185,0.06)',
    draw(c, t, d) {
      const tPt = at('peak', 'porte', 0, 0.8), tSo = at('peak', 'sortit', 0, 1.6), tFl = at('peak', 'fleurs', 0, 3.0), tPa = at('peak', 'paquet', 0, 3.6), tMd = at('peak', 'madeleines', 0, 4.4), tAc = at('peak', 'achetees', 0, 6.4),
        tTo = at('peak', 'toi', 0, 7.2), tBo = at('peak', 'bonjour', 0, 9.0), tBa = at('peak', 'baissa', 0, 10.0), tPr = at('peak', 'pardon', 0, 11.4), tEn = at('peak', 'entendue', 0, 13.6);
      const bagsF = (cc, glowK = 0) => push => push(Y5_6 + 1, () => { bagS6(cc, 1250, Y5_6 + 12, 0.7, { glowK }); bagS6(cc, 1185, Y5_6 + 18, 0.7, {}); });
      const pair = (cc, q, so = {}, bo = {}) => push => { push(Y5_6, () => simoneS6(cc, t, NXS({ x: DOORB, y: Y5_6, dir: -1, lean: 0.06 }, so))); push(Y5_6 + 2, () => bilalS6(cc, t, NXS({ x: BILP, y: Y5_6, dir: 1, buds: 0 }, bo))); };
      shots(c, t, [
        [0, (cc, q) => stairsS6(cc, t, { z: lerp(1.55, 1.62, ease(seg(q, 0, tPa))), cx: 1250, cy: FY6(5) - 190, items: push => { bagsF(cc, 0.4)(push); pair(cc, q, { lean: 0.06 + 0.12 * ramp(q, tSo - 0.4, 0.6), reach: 0.3 * ramp(q, tSo - 0.4, 0.6) })(push); } })],
        [tPa - 0.3, (cc, q) => bagCloseS6(cc, t, { bg: 'top', z: lerp(1.0, 1.06, ease(seg(q, 0, tAc - tPa))), glowK: 1, pull: ramp(q, 0.2, 1.6) })],
        [tAc - 0.8, (cc, q) => stairsS6(cc, t, { z: lerp(1.95, 2.02, ease(seg(q, 0, tBa - tAc))), cx: 1250, cy: FY6(5) - 170, items: push => { bagsF(cc)(push); pair(cc, q, { armUp: 0.36, packet: 1 }, { lean: 0.02 })(push); },
          post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 1300, Y5_6 - 170, 200, '#ffd890', 0.3); c2.restore(); } })],
        [tBa - 0.3, (cc, q) => { const k = ramp(q, tPr - tBa, 1.0); stairsS6(cc, t, { z: lerp(2.1, 2.2, ease(seg(q, 0, d - tBa))), cx: 1230, cy: FY6(5) - 170, items: push => { bagsF(cc)(push); pair(cc, q, { armUp: 0.34, packet: 1, lean: 0.05 }, { lean: 0.12 * ramp(q, 0, 0.6) })(push); },
          post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 1250, Y5_6 - 200, 420, '#ffd8a0', 0.25 * k); c2.restore(); } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPa - 0.4, 0.25)); quoteS4(c, 'DEVANT SA PORTE,', 'ELLE SORTIT DU SAC À FLEURS…', a1, 260, 84, 62, ramp(t, tSo - 0.4, 0.3));
      const a2 = ramp(t, tPa - 0.3, 0.25) * (1 - ramp(t, tAc - 0.9, 0.25)); quoteS4(c, 'UN PAQUET', 'DE MADELEINES…', a2, 260, 92, 92, ramp(t, tMd - 0.6, 0.3));
      caption(c, 'voilà ce qu\'il cachait', 480, a2 * ramp(t, tMd + 0.4, 0.4), 36);
      const a3 = ramp(t, tAc - 0.8, 0.25) * (1 - ramp(t, tBa - 0.4, 0.25)); quoteS4(c, '« JE LES AVAIS ACHETÉES POUR TOI.', 'TU ME DIS TOUJOURS BONJOUR. »', a3, 260, 54, 58, ramp(t, tBo - 1.0, 0.3));
      const a4 = ramp(t, tBa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« PARDON, MADAME…', 'JE VOUS AVAIS ENTENDUE. »', a4, 260, 84, 70, ramp(t, tEn - 1.2, 0.3));
    },
  },
  // 10. the question to the viewer, then the Qur'an: « Be good to… the near neighbour and the far neighbour » (An-Nisa 36)
  question: {
    grade: 'rgba(255,222,190,0.06)',
    draw(c, t, d) {
      const tSe = at('question', 'semblant', 0, 1.6), tVo = at('question', 'voir', 0, 3.0), tBe = at('question', 'besoin', 0, 4.6), tAi = at('question', 'aide', 0, 5.2), tCo = at('question', 'coran', 0, 6.4), tAg = at('question', 'agissez', 0, 7.2),
        tBo = at('question', 'bonte', 0, 8.0), tPr = at('question', 'proche', 0, 9.6), tLo = at('question', 'lointain', 0, 11.0);
      shots(c, t, [
        [0, (cc, q) => heroS6(cc, t, { z: lerp(1.2, 1.26, ease(seg(q, 0, tCo))), dim: 0.6, tint: 'rgba(60,80,150,0.12)', glow: 0.4, b: { x: BILH.x - 30 - q * 20, walk: 0.3 + bStep6(30 + q * 24) } })],
        [tCo - 0.3, (cc, q) => stairsS6(cc, t, { z: 0.58, cx: 640, cy: lerp(FY6(2) + 120, FY6(3) + 40, ease(seg(q, 0, d - tCo))), openA: { k: 5, v: 1 }, openB: { k: 5, v: 1 }, lamps: 1,
          items: push => { push(Y5_6, () => simoneS6(cc, t, { x: DOORB, y: Y5_6, dir: -1, reach: 0.5, packet: 0 })); push(Y5_6 + 2, () => bilalS6(cc, t, { x: BILP, y: Y5_6, dir: 1, buds: 0, packet: 1 })); push(Y5_6 - 2, () => mereS6(cc, t, { x: 785, y: Y5_6, dir: 1 })); },
          post: c2 => { const k = ramp(q, tAg - tCo, 1.2); c2.save(); c2.globalCompositeOperation = 'lighter'; for (let f = 0; f <= 5; f++) glow(c2, 1100, FY6(f) - 160, 420, '#ffd8a0', 0.12 * k); c2.restore(); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShadeS4(c, a1); bigWord27(c, 'ET TOI… TU AS DÉJÀ FAIT SEMBLANT', 280, a1, 52); bigWord27(c, 'DE NE PAS VOIR QUELQU\'UN', 370, a1 * ramp(t, tVo - 0.5, 0.3), 64, '#f6c453');
      bigWord27(c, 'QUI AVAIT BESOIN D\'AIDE ?', 460, a1 * ramp(t, tBe - 0.4, 0.3), 64, '#f6c453'); caption(c, 'ta réponse en commentaire', 540, a1 * ramp(t, tAi, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2); arabic(c, 'والجار ذي القربى والجار الجنب', 240, a2, 80);
      bigWord27(c, '« AGISSEZ AVEC BONTÉ ENVERS…', 360, a2 * ramp(t, tAg - 0.5, 0.3), 54); bigWord27(c, 'LE VOISIN PROCHE', 440, a2 * ramp(t, tPr - 0.7, 0.3), 64, '#f6c453');
      bigWord27(c, 'ET LE VOISIN LOINTAIN »', 520, a2 * ramp(t, tLo - 0.7, 0.3), 64, '#f6c453'); caption(c, 'An-Nisa, verset 36', 590, a2, 30);
    },
  },
  // 11. the lesson: your neighbour isn't a stranger: Allah recommended him to you. Sometimes all it takes is to take out your earbuds… and to say: I'll help you
  lesson: {
    grade: 'rgba(255,220,180,0.07)',
    draw(c, t, d) {
      const tIn = at('lesson', 'inconnu', 0, 2.0), tAl = at('lesson', 'allah', 0, 2.8), tRe = at('lesson', 'recommande', 0, 3.6), tPa = at('lesson', 'parfois', 0, 4.8), tEn = at('lesson', 'enlever', 0, 6.2), tEc = at('lesson', 'ecouteurs', 0, 7.0),
        tDi = at('lesson', 'dire', 0, 8.4), tAi = at('lesson', 'aider', 0, 9.6);
      shots(c, t, [
        [0, (cc, q) => stairsS6(cc, t, { z: lerp(1.55, 1.5, ease(seg(q, 0, tPa))), cx: 1250, cy: FY6(5) - 250, openB: { k: 5, v: 1 },
          items: push => { push(Y5_6, () => simoneS6(cc, t, { x: DOORB + 20, y: Y5_6, dir: -1, reach: 0.45 })); push(Y5_6 + 2, () => bilalS6(cc, t, { x: BILP + 40, y: Y5_6, dir: 1, buds: 0, packet: 1 })); },
          post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 1260, Y5_6 - 160, 380, '#ffd8a0', 0.25 * ramp(q, tAl, 1)); c2.restore(); } })],
        [tPa - 0.3, (cc, q) => { const up = ramp(q, tEn - tPa - 0.4, 0.5) * (1 - ramp(q, tEc - tPa + 0.3, 0.5)), off = q > tEc - tPa ? 0 : 1; stairsS6(cc, t, { z: lerp(2.8, 2.6, ease(seg(q, 0, tDi - tPa))), cx: 1150, cy: Y0_6 - 210,
          items: push => { push(Y0_6, () => bilalS6(cc, t, { x: 1150, y: Y0_6, dir: -1, armUp: 0.62 * up, buds: off })); }, post: c2 => notesS6(c2, t, 1172, Y0_6 - 232, off * (1 - up), 0.7) }); }],
        [tDi - 0.3, (cc, q) => stairsS6(cc, t, { z: lerp(1.45, 1.5, ease(seg(q, 0, d - tDi))), cx: 950, cy: 1420,
          items: push => { push(Y0_6 + 1, () => { bagS6(cc, SIMH.x + 120, Y0_6 + 14, 0.72, {}); bagS6(cc, SIMH.x + 210, Y0_6 + 18, 0.7, {}); }); push(Y0_6, () => simoneS6(cc, t, { x: SIMH.x, y: Y0_6, dir: 1, lean: 0.06 })); push(Y0_6 + 3, () => bilalS6(cc, t, { x: 1110, y: Y0_6, dir: -1, buds: 0, reach: 0.5 * ramp(q, 0.3, 0.6) })); },
          post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 1000, Y0_6 - 150, 420, '#ffd8a0', 0.25 * ramp(q, 0.3, 1)); c2.restore(); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPa - 0.4, 0.25)); topShadeS4(c, a1);
      bigWord27(c, 'TON VOISIN,', 290, a1, 80); bigWord27(c, 'CE N\'EST PAS UN INCONNU', 390, a1 * ramp(t, tIn - 0.8, 0.3), 70, '#f6c453'); bigWord27(c, 'ALLAH TE L\'A RECOMMANDÉ', 480, a1 * ramp(t, tRe - 0.6, 0.3), 62, '#f6c453');
      const a2 = ramp(t, tPa - 0.3, 0.25) * (1 - ramp(t, tDi - 0.4, 0.25)); quoteS4(c, 'PARFOIS, IL SUFFIT', 'D\'ENLEVER SES ÉCOUTEURS…', a2, 260, 84, 76, ramp(t, tEn - 0.4, 0.3));
      const a3 = ramp(t, tDi - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET DE DIRE :', '« JE VAIS VOUS AIDER »', a3, 260, 92, 88, ramp(t, tAi - 0.6, 0.3));
    },
  },
  cta: {
    grade: 'rgba(250,220,185,0.04)',
    draw(c, t, d) {
      heroS6(c, 60 + t, { z: lerp(1.36, 1.3, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaTextS1(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(250,220,185,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) heroS6(c, 60 + t + 7, { z: lerp(1.3, 1.24, seg(t, 0, d - 0.8)) }); else heroS6(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaTextS1(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTextsS6(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      heroS6(c, 3, { z: 1.3, cy: 1300, glow: 1 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS6(c, 1);
      textS(c, 'IL A FAIT SEMBLANT DE NE PAS', 250, 1, '700 56px Lora', 56, '#fff6e0', 24);
      textGlow(c, 'ENTENDRE SA VOISINE…', W / 2, 368, '700 74px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et dans son sac, un cadeau pour lui', W / 2, 466, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'والجار ذي القربى والجار الجنب', 1660, 1, 84);
      textGlow(c, 'An-Nisa, verset 36', W / 2, 1790, 'italic 500 50px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
