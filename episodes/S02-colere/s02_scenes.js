
// ---------- « Mises en situation » episode 2 scenes
const INES_K = (c, T, o = {}) => push => push(INESK.y, () => inesS2(c, T, NXS({ x: INESK.x, y: INESK.y, dir: 1, pose: 'kneel' }, o)));
const RAY_AT = (c, T, o = {}) => push => push(o.y || RAYT.y, () => rayanS2(c, T, NXS({ x: RAYT.x, y: RAYT.y, dir: -1 }, o)));
const BOTH2 = (c, T, i = {}, r = {}) => push => { if (i !== false) push(i.y || INESK.y, () => inesS2(c, T, NXS({ x: INESK.x, y: INESK.y, dir: 1 }, i))); if (r !== false) RAY_AT(c, T, r)(push); };
const FINAL2 = { stain: 1, sun: 1, glowS: 1, dusk: 1 }; // the drawing at the end
const stainCam = z => { const [x, y] = artPt(SUN2.x, SUN2.y); return { z, cx: x - 40, cy: y + 120 }; };
const RUNX = (t, t0, t1) => lerp(1900, RAYT.x, clamp((t - t0) / (t1 - t0))); // Rayan running from the kitchen to the rug edge
// the hand tracing the sun: where the pencil is at progress sn (circle first, then the 14 rays one by one)
function sunPen(sn) { if (sn < 0.25) { const a = -1.57 + 6.283 * sn / 0.25; return [SUN2.x + Math.cos(a) * SUN2.r * 1.08, SUN2.y + Math.sin(a) * SUN2.r * 1.08]; }
  const i = Math.min(13, Math.floor((sn - 0.25) / 0.05)), k = clamp((sn - 0.25 - i * 0.05) / 0.06), a = -1.57 + i / 14 * 6.283, r = SUN2.r * 1.3 + (i % 2 ? 60 : 90) * k; return [SUN2.x + Math.cos(a) * r, SUN2.y + Math.sin(a) * r]; }

const SCENES = {
  // 1. HOOK — her little brother had just ruined a week of work… and she chose not to shout (Al-Imran 134)
  hook: {
    grade: 'rgba(250,220,180,0.04)',
    draw(c, t, d) {
      const tRu = at('hook', 'ruiner', 0, 2.0), tTr = at('hook', 'travail', 0, 3.4), tCh = at('hook', 'choisi', 0, 5.0), tCr = at('hook', 'crier', 0, 6.1);
      const sp = q => lerp(SP0, 1, ease(seg(q, 0.15, 2.6)));
      shots(c, t, [
        [0, (cc, q) => heroS2(cc, t, { sp: sp(q), z: lerp(1.4, 1.48, ease(seg(q, 0, tCh))), shake: 0.25 * Math.exp(-Math.pow((q - 1.3) / 0.2, 2)) })],
        [tCh - 0.5, (cc, q) => sheetCloseS2(cc, t, NXS(stainCam(lerp(1.35, 1.45, ease(seg(q, 0, d - tCh)))), { stain: 1, glass: { x: 200, y: 1330, k: 1 }, dim: 0.3 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTextsS2(c, 1 - ramp(t, tCh - 0.7, 0.25));
      const a2 = ramp(t, tCh - 0.5, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.4); seriesTagS2(c, a2);
      bigWord27(c, 'ET ELLE A CHOISI', 250, a2, 76); bigWord27(c, 'DE NE PAS CRIER', 345, a2 * ramp(t, tCr - 0.6, 0.3), 84, '#f6c453');
      arabic(c, 'والكاظمين الغيظ', 470, a2 * ramp(t, tCr - 0.2, 0.4), 84); caption(c, 'Al-Imran, verset 134', 545, a2 * ramp(t, tCr - 0.2, 0.4), 28);
    },
  },
  // 2. a situation of every day; the open loop: this big orange stain on her drawing… wait and see what it became
  promise: {
    grade: 'rgba(250,220,180,0.04)',
    draw(c, t, d) {
      const tSi = at('promise', 'situation', 0, 0.9), tJo = at('promise', 'jours', 0, 2.3), tTa = at('promise', 'tache', 0, 4.1), tOr = at('promise', 'orange', 0, 4.5), tAt = at('promise', 'attends', 0, 6.4), tDv = at('promise', 'devenue', 0, 8.4);
      shots(c, t, [
        [0, (cc, q) => homeS2(cc, t, { z: lerp(0.86, 0.9, ease(seg(q, 0, tTa))), cx: 620, cy: 1240, sheet: { sky: 0.85 }, items: INES_K(cc, t, { lean: 0.1 }) })],
        [tTa - 0.3, (cc, q) => sheetCloseS2(cc, t, NXS(stainCam(lerp(1.55, 1.75, ease(seg(q, 0, d - tTa)))), { stain: 1, sky: 0.85,
          post: c2 => { const [x, y] = artPt(SUN2.x, SUN2.y), k = ramp(q, tAt - tTa - 0.3, 0.5); c2.strokeStyle = `rgba(255,240,200,${0.8 * k})`; c2.lineWidth = 5; c2.setLineDash([16, 12]); c2.beginPath(); c2.arc(x, y, SUN2.r * 1.7 + 6 * Math.sin(t * 4), 0, 6.283); c2.stroke(); c2.setLineDash([]); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tTa - 0.4, 0.25)); quoteS1(c, 'UNE SITUATION', 'DE TOUS LES JOURS', a0, 260, 76, 80, ramp(t, tJo - 0.6, 0.3)); seriesTagS2(c, a0);
      caption(c, 'mise en situation — histoire inventée, leçon du Coran', 480, a0, 30);
      const a1 = ramp(t, tTa - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'CETTE TACHE ORANGE…', 'ATTENDS DE VOIR CE QU\'ELLE EST DEVENUE', a1, 260, 80, 46, ramp(t, tAt - 0.4, 0.3));
    },
  },
  // 3. for a week, Inès had been preparing a drawing for the school contest: a mosque under a big blue sky; that evening only a few colours were missing
  drawing: {
    grade: 'rgba(250,222,185,0.05)',
    draw(c, t, d) {
      const tSe = at('drawing', 'semaine', 0, 1.0), tCo = at('drawing', 'concours', 0, 3.8), tMo = at('drawing', 'mosquee', 0, 5.8), tBl = at('drawing', 'bleu', 0, 7.6), tSo = at('drawing', 'soir', 0, 8.5), tMa = at('drawing', 'manquait', 0, 9.6), tCl = at('drawing', 'couleurs', 0, 11.4);
      const skyK = q => lerp(0.55, 0.85, seg(q, 0, tSo));
      shots(c, t, [
        [0, (cc, q) => { const sk = skyK(q), hx = (AW2 - 36) * sk + 4, hy = 120 + 150 * (0.5 + 0.5 * Math.sin(q * 7)), mo = ease(seg(q, tMo - 0.6, tMo + 0.8));
          sheetCloseS2(cc, t, { z: lerp(1.2, 1.3, ease(seg(q, 0, tSo))), cx: lerp(560, 420, mo), cy: lerp(880, 1040, mo), stain: 0, sky: sk, hand: { x: hx, y: hy, pencil: '#3a6ad8', ang: 0.9 } }); }],
        [tSo - 0.3, (cc, q) => homeS2(cc, t, { z: lerp(1.75, 1.85, ease(seg(q, 0, d - tSo))), cx: 420, cy: 1490, sheet: { sky: 0.85 }, items: INES_K(cc, t, { lean: 0.12 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMo - 0.5, 0.25)); quoteS1(c, 'DEPUIS UNE SEMAINE…', 'UN DESSIN POUR LE CONCOURS', a1, 260, 80, 62, ramp(t, tCo - 0.6, 0.3));
      caption(c, 'de l\'école', 440, a1 * ramp(t, tCo, 0.3), 34);
      const a2 = ramp(t, tMo - 0.3, 0.25) * (1 - ramp(t, tSo - 0.4, 0.25)); quoteS1(c, 'UNE MOSQUÉE', 'SOUS UN GRAND CIEL BLEU', a2, 260, 84, 70, ramp(t, tBl - 0.7, 0.3));
      const a3 = ramp(t, tSo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'IL NE MANQUAIT PLUS', 'QUE QUELQUES COULEURS', a3, 260, 76, 74, ramp(t, tCl - 0.7, 0.3));
    },
  },
  // 4. her little brother Rayan came running, a glass of juice in his hand: « Inès, look how fast I run! » He tripped on the rug… and all the juice spilled on the drawing
  spill: {
    grade: 'rgba(250,215,180,0.05)',
    draw(c, t, d) {
      const tFr = at('spill', 'frere', 0, 0.9), tAr = at('spill', 'arriva', 0, 1.7), tVe = at('spill', 'verre', 0, 3.2), tIn = at('spill', 'ines', 0, 5.2), tCo = at('spill', 'cours', 0, 7.0), tPi = at('spill', 'pieds', 0, 9.6), tTp = at('spill', 'tapis', 0, 10.5),
        tRe = at('spill', 'renversa', 0, 12.5), tDe = at('spill', 'dessin', 0, 13.5);
      const rx = q => RUNX(q, tAr - 0.4, tPi), runner = (cc, q) => push => { const x = rx(q), dist = Math.max(0, x === RAYT.x ? 1900 - RAYT.x : 1900 - x);
        push(RAYT.y, () => rayanS2(cc, t, { x, y: RAYT.y, dir: -1, reach: 0.45, glass: true, walk: x > RAYT.x ? stepOf(dist, hS1(RAYT.y) * 0.8) : undefined, lean: 0.06 })); };
      const sp = q => q < tTp ? lerp(0.06, 0.3, seg(q, tPi - 0.2, tTp)) : q < tRe ? lerp(0.3, 0.72, seg(q, tTp, tRe)) : lerp(0.72, 1, seg(q, tRe, tRe + 1.2));
      shots(c, t, [
        [0, (cc, q) => homeS2(cc, t, { z: 1.55, cx: clamp(rx(q) - 60, 1250, 1720), cy: 1400, sheet: { sky: 0.85 }, items: push => { runner(cc, q)(push); INES_K(cc, t, { lean: 0.12 })(push); } })],
        [tIn - 0.3, (cc, q) => { const k = q + tIn - 0.3; homeS2(cc, t, { z: 1.12, cx: lerp(820, 640, ease(seg(k, tIn, tPi))), cy: 1420, sheet: { sky: 0.85 }, items: push => { runner(cc, k)(push); INES_K(cc, t, { lean: 0.12 * (1 - ramp(k, tCo, 0.6)) })(push); } }); }],
        [tPi - 0.25, (cc, q) => { const k = q + tPi - 0.25; heroS2(cc, t, { sp: sp(k), z: lerp(1.3, 1.38, ease(seg(k, tPi, tRe))), shake: 0.3 * Math.exp(-Math.pow((k - tRe - 0.1) / 0.2, 2)) }); }],
        [tRe + 0.25, (cc, q) => sheetCloseS2(cc, t, NXS(stainCam(lerp(1.3, 1.4, ease(seg(q, 0, d - tRe)))), { stain: ease(seg(q, 0, 1.4)), sky: 0.85, glass: { x: 200, y: 1330, k: ease(seg(q, 0, 1.2)) } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tIn - 0.4, 0.25)); quoteS1(c, 'SON PETIT FRÈRE RAYAN', 'UN VERRE DE JUS À LA MAIN', a1, 260, 70, 64, ramp(t, tVe - 0.5, 0.3));
      const a2 = ramp(t, tIn - 0.3, 0.25) * (1 - ramp(t, tPi - 0.5, 0.25)); quoteS1(c, '« INÈS, REGARDE', 'COMME JE COURS VITE ! »', a2, 260, 84, 74, ramp(t, tCo - 0.6, 0.3));
      const a3 = ramp(t, tPi - 0.3, 0.25) * (1 - ramp(t, tRe - 0.2, 0.25)); quoteS1(c, 'IL SE PRIT LES PIEDS', 'DANS LE TAPIS…', a3, 260, 76, 84, ramp(t, tTp - 0.5, 0.3));
      const a4 = ramp(t, tRe, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'ET TOUT LE JUS', 'SE RENVERSA SUR LE DESSIN', a4, 260, 84, 66, ramp(t, tDe - 0.6, 0.3));
    },
  },
  // 5. Inès sprang to her feet, heart pounding with anger: « You've ruined everything! You always do any… » She stopped dead. Rayan hung his head, tears in his eyes.
  anger: {
    grade: 'rgba(250,205,180,0.05)',
    draw(c, t, d) {
      const tLe = at('anger', 'leva', 0, 0.8), tBa = at('anger', 'battant', 0, 2.5), tCo = at('anger', 'colere', 0, 3.2), tTu = at('anger', 'tu', 0, 4.1), tGa = at('anger', 'gache', 0, 4.9), tFa = at('anger', 'fais', 0, 6.0), tNi = at('anger', "n'importe", 0, 6.9),
        tAr = at('anger', 'arreta', 0, 8.8), tNe = at('anger', 'net', 0, 9.3), tRa = at('anger', 'rayan', 0, 10.0), tTe = at('anger', 'tete', 0, 11.2), tLa = at('anger', 'larmes', 0, 12.0);
      const red = q => 1.4 * ramp(q, tCo - 0.6, 0.8) * (1 - ramp(q, tAr - 0.1, 0.5)) * (0.85 + 0.15 * Math.sin(q * 9));
      const ines = q => ({ x: INESK.x, y: INESK.y, dir: 1, reach: 0.75 * ramp(q, tGa - 0.4, 0.3) * (1 - 0.7 * ramp(q, tAr, 1.2)), lean: 0.06 * ramp(q, tGa - 0.4, 0.3) * (1 - ramp(q, tAr, 0.8)) });
      shots(c, t, [
        [0, (cc, q) => sheetCloseS2(cc, t, NXS(stainCam(lerp(1.2, 1.28, q / 2)), { stain: 1, sky: 0.85, glass: { x: 200, y: 1330, k: 1 }, dim: 0.2 }))],
        [tLe - 0.1, (cc, q) => { const k = q + tLe - 0.1; homeS2(cc, t, { z: lerp(1.18, 1.25, ease(seg(k, tLe, tTu))), cx: 560, cy: 1420, sheet: { stain: 1, sky: 0.85 }, glassFloor: true, red: red(k), shake: 0.35 * Math.exp(-Math.pow((k - tLe - 0.15) / 0.15, 2)),
          items: BOTH2(cc, t, ines(k), { lean: 0.04 }) }); }],
        [tTu - 0.3, (cc, q) => { const k = q + tTu - 0.3; homeS2(cc, t, { z: lerp(1.7, 1.8, ease(seg(k, tTu, tAr))), cx: 440, cy: 1440, sheet: { stain: 1, sky: 0.85 }, glassFloor: true, red: red(k), shake: 0.3 * Math.exp(-Math.pow((k - tGa - 0.1) / 0.18, 2)),
          items: BOTH2(cc, t, ines(k), { lean: 0.04 }) }); }],
        [tAr - 0.2, (cc, q) => { const k = q + tAr - 0.2; homeS2(cc, t, { z: lerp(1.3, 1.34, ease(seg(k, tAr, tRa))), cx: 560, cy: 1420, sheet: { stain: 1, sky: 0.85 }, glassFloor: true, red: red(k), dim: 0.3 * ramp(k, tAr, 0.6),
          items: BOTH2(cc, t, ines(k), { lean: 0.04 + 0.1 * ramp(k, tRa, 0.8) }) }); }],
        [tRa - 0.3, (cc, q) => { const k = q + tRa - 0.3; homeS2(cc, t, { z: lerp(2.3, 2.45, ease(seg(k, tRa, d))), cx: 790, cy: 1420, sheet: { stain: 1, sky: 0.85 }, glassFloor: true, dim: 0.45,
          items: BOTH2(cc, t, false, { lean: 0.14 }) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tTu - 0.4, 0.25)); quoteS1(c, 'INÈS SE LEVA D\'UN BOND', 'LE CŒUR BATTANT DE COLÈRE', a1, 260, 70, 62, ramp(t, tBa - 0.6, 0.3));
      const a2 = ramp(t, tTu - 0.3, 0.25) * (1 - ramp(t, tAr - 0.4, 0.25)); quoteS1(c, '« TU AS TOUT GÂCHÉ !', 'TU FAIS TOUJOURS N\'IMPORTE… »', a2, 260, 80, 60, ramp(t, tFa - 0.4, 0.3));
      const a3 = ramp(t, tAr - 0.2, 0.25) * (1 - ramp(t, tRa - 0.4, 0.25)); bigWord27(c, 'ELLE S\'ARRÊTA NET.', 300, a3, 92);
      const a4 = ramp(t, tRa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'RAYAN BAISSAIT LA TÊTE,', 'LES LARMES AUX YEUX', a4, 260, 70, 78, ramp(t, tLa - 0.6, 0.3));
    },
  },
  // 6. she remembered what her father kept telling her: the Prophet ﷺ said « The strong one is not the one who throws people down; the strong one is the one who controls himself when angry » (Bukhari 6114, Muslim 2609)
  hadith: {
    grade: 'rgba(250,225,185,0.06)',
    draw(c, t, d) {
      const tSv = at('hadith', 'souvint', 0, 0.8), tPe = at('hadith', 'pere', 0, 2.2), tPr = at('hadith', 'prophete', 0, 4.0), tDi = at('hadith', 'dit', 0, 7.0), tFo = at('hadith', 'fort', 0, 8.0), tTe = at('hadith', 'terrasse', 0, 9.6),
        tF2 = at('hadith', 'fort', 1, 11.4), tMa = at('hadith', 'maitrise', 0, 13.2), tCo = at('hadith', 'colere', 0, 14.8);
      const ines = q => ({ x: INESK.x, y: INESK.y, dir: 1, reach: 0.22 * (1 - ramp(q, 0.2, 1.5)) });
      const warm = (c2, k, x, y, r) => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, x, y, r, '#ffe0a0', 0.22 * k); c2.restore(); };
      shots(c, t, [
        [0, (cc, q) => homeS2(cc, t, { z: lerp(2.3, 2.45, ease(seg(q, 0, tPr))), cx: 300, cy: 1360, sheet: { stain: 1, sky: 0.85 }, glassFloor: true, dim: 0.35 * (1 - ramp(q, tSv, 1.5)),
          items: BOTH2(cc, t, ines(q), false), post: c2 => warm(c2, ramp(q, tSv, 1.2), 300, 1200, 380) })],
        [tPr - 0.3, (cc, q) => { const k = q + tPr - 0.3; homeS2(cc, t, { z: lerp(0.98, 0.95, ease(seg(k, tPr, d))), cx: 560, cy: 1180, sheet: { stain: 1, sky: 0.85 }, glassFloor: true, dim: 0.25,
          items: BOTH2(cc, t, ines(k), { lean: 0.14 }), post: c2 => warm(c2, 1, 300, 1260, 420) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPr - 0.4, 0.25)); quoteS1(c, 'ELLE SE SOUVINT', 'DE CE QUE SON PÈRE LUI RÉPÉTAIT', a1, 260, 84, 54, ramp(t, tPe - 0.6, 0.3));
      const a2 = ramp(t, tPr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.6);
      caption(c, 'le Prophète, paix et bénédictions sur lui, a dit :', 190, a2, 32);
      const p1 = a2 * ramp(t, tFo - 0.5, 0.3) * (1 - ramp(t, tF2 - 0.4, 0.25)); bigWord27(c, '« LE FORT N\'EST PAS', 285, p1, 78); bigWord27(c, 'CELUI QUI TERRASSE', 370, p1 * ramp(t, tTe - 0.6, 0.3), 72); bigWord27(c, 'LES GENS…', 448, p1 * ramp(t, tTe - 0.2, 0.3), 72);
      const p2 = a2 * ramp(t, tF2 - 0.3, 0.25); bigWord27(c, 'LE FORT, C\'EST CELUI', 285, p2, 76); bigWord27(c, 'QUI SE MAÎTRISE', 375, p2 * ramp(t, tMa - 0.5, 0.3), 88, '#f6c453'); bigWord27(c, 'QUAND IL EST EN COLÈRE »', 452, p2 * ramp(t, tCo - 0.9, 0.3), 62, '#f6c453');
      caption(c, 'hadith authentique — Bukhari 6114, Muslim 2609', 510, a2 * ramp(t, tFo - 0.5, 0.3), 28);
    },
  },
  // 7. so she sat down and breathed slowly; Rayan whispered « Sorry, Inès… I didn't do it on purpose » — she smiled at him: « It's okay. Come, we'll fix it together »
  calm: {
    grade: 'rgba(250,225,190,0.06)',
    draw(c, t, d) {
      const tAs = at('calm', 'assit', 0, 1.0), tRs = at('calm', 'respira', 0, 1.9), tRa = at('calm', 'rayan', 0, 3.5), tMu = at('calm', 'murmura', 0, 3.8), tPa = at('calm', 'pardon', 0, 4.8), tEx = at('calm', 'expres', 0, 7.5),
        tSo = at('calm', 'sourit', 0, 9.4), tGr = at('calm', 'grave', 0, 11.1), tVi = at('calm', 'viens', 0, 11.9), tRe = at('calm', 'reparer', 0, 13.1);
      const sit = { x: INESK.x, y: INESK.y, dir: 1, pose: 'sit' };
      const rx = q => lerp(RAYT.x, 690, ease(seg(q, tMu - 0.2, tPa + 1.2))), rWalk = q => { const k = seg(q, tMu - 0.2, tPa + 1.2); return k > 0 && k < 1 ? stepOf(RAYT.x - rx(q), hS1(RAYT.y) * 0.8) : undefined; };
      const breath = (c2, q) => { const k = ramp(q, tRs - 0.3, 0.6); if (k <= 0) return; const ph = Math.sin(Math.PI * ((q - tRs) / 1.6)) ** 2; c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, INESK.x + 10, 1360, 260 + 120 * ph, '#bfe0ff', 0.16 * k * (0.5 + 0.5 * ph)); c2.restore(); };
      shots(c, t, [
        [0, (cc, q) => homeS2(cc, t, { z: lerp(2.0, 2.1, ease(seg(q, 0, tRa))), cx: 330, cy: 1420, sheet: { stain: 1, sky: 0.85 }, glassFloor: true, dim: 0.2, items: BOTH2(cc, t, sit, false), post: c2 => breath(c2, q) })],
        [tRa - 0.3, (cc, q) => { const k = q + tRa - 0.3; homeS2(cc, t, { z: lerp(1.25, 1.3, ease(seg(k, tRa, tSo))), cx: 560, cy: 1440, sheet: { stain: 1, sky: 0.85 }, glassFloor: true, dim: 0.1,
          items: BOTH2(cc, t, sit, { x: rx(k), lean: 0.12, walk: rWalk(k) }), post: c2 => breath(c2, k) }); }],
        [tSo - 0.3, (cc, q) => { const k = q + tSo - 0.3; homeS2(cc, t, { z: lerp(1.75, 1.85, ease(seg(k, tSo, d))), cx: 490, cy: 1500, sheet: { stain: 1, sky: 0.85 }, glassFloor: true,
          items: BOTH2(cc, t, sit, { x: 690, lean: 0.12 * (1 - ramp(k, tGr - 0.3, 0.8)), reach: 0.3 * ramp(k, tVi, 0.6) }),
          post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 480, 1360, 460, '#ffd8a0', 0.2 * ramp(k, tSo, 1)); c2.restore(); } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMu - 0.4, 0.25)); quoteS1(c, 'ALORS ELLE S\'ASSIT,', 'ET RESPIRA LENTEMENT', a1, 260, 84, 76, ramp(t, tRs - 0.4, 0.3));
      const a2 = ramp(t, tMu - 0.3, 0.25) * (1 - ramp(t, tSo - 0.4, 0.25)); quoteS1(c, '« PARDON, INÈS…', 'JE L\'AI PAS FAIT EXPRÈS »', a2 * ramp(t, tPa - 0.5, 0.3), 260, 84, 70, ramp(t, tEx - 0.8, 0.3));
      const a3 = ramp(t, tSo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, '« C\'EST PAS GRAVE.', 'VIENS, ON VA LE RÉPARER »', a3 * ramp(t, tGr - 0.6, 0.3), 260, 84, 66, ramp(t, tVi - 0.4, 0.3));
      caption(c, 'ensemble', 470, a3 * ramp(t, tRe + 0.2, 0.3), 40);
    },
  },
  // 8. PAYOFF of the promise — she took a yellow pencil and traced rays all around the stain: the big orange stain became… a setting sun above the mosque
  sun: {
    grade: 'rgba(255,220,170,0.07)',
    draw(c, t, d) {
      const tCr = at('sun', 'crayon', 0, 1.1), tJa = at('sun', 'jaune', 0, 1.5), tAu = at('sun', 'autour', 0, 2.7), tTr = at('sun', 'traca', 0, 4.4), tRy = at('sun', 'rayons', 0, 5.1), tT2 = at('sun', 'tache', 1, 6.6), tDv = at('sun', 'devint', 0, 7.4),
        tSo = at('sun', 'soleil', 0, 8.5), tCo = at('sun', 'couchant', 0, 8.9), tAd = at('sun', 'audessus', 0, 9.5), tMo = at('sun', 'mosquee', 0, 10.5);
      const sn = q => seg(q, tAu - 0.4, tDv - 0.3), gl = q => ramp(q, tDv - 0.2, 1.2), dk = q => ramp(q, tCo - 0.4, 1.4);
      const handAt = q => { const [px, py] = sunPen(Math.min(0.999, sn(q))), inn = ease(seg(q, 0.2, tAu - 0.4)), out = ease(seg(q, tDv - 0.3, tDv + 0.7));
        return { x: lerp(AW2 + 260, px, inn) + out * 600, y: lerp(AH2 + 300, py, inn) + out * 500, pencil: '#f6c432', ang: 0.95 }; };
      shots(c, t, [
        [0, (cc, q) => sheetCloseS2(cc, t, NXS(stainCam(lerp(1.3, 1.4, ease(seg(q, 0, tDv)))), { stain: 1, sky: 0.85, sun: sn(q), glowS: gl(q), dusk: dk(q), hand: handAt(q) }))],
        [tAd - 0.4, (cc, q) => sheetCloseS2(cc, t, { z: lerp(1.15, 1.0, ease(seg(q, 0, d - tAd))), cx: 540, cy: 960, stain: 1, sky: 0.85, sun: 1, glowS: 1, dusk: dk(q + tAd - 0.4) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tDv - 0.6, 0.25)); quoteS1(c, 'UN CRAYON JAUNE…', 'ET TOUT AUTOUR, DES RAYONS', a1, 260, 84, 62, ramp(t, tTr - 0.4, 0.3));
      const a2 = ramp(t, tDv - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'LA TACHE DEVINT…', 'UN SOLEIL COUCHANT', a2, 260, 84, 92, ramp(t, tSo - 0.4, 0.3));
      caption(c, 'au-dessus de la mosquée', 470, a2 * ramp(t, tAd - 0.2, 0.3), 38);
    },
  },
  // 9. PEAK — Rayan's eyes widened: « It's even more beautiful than before! » And he hugged his big sister very tight
  hug: {
    grade: 'rgba(255,225,185,0.07)',
    draw(c, t, d) {
      const tOu = at('hug', 'ouvrit', 0, 0.6), tIl = at('hug', 'il', 0, 2.5), tBe = at('hug', 'beau', 0, 3.9), tSe = at('hug', 'serra', 0, 6.1), tTr = at('hug', 'tres', 0, 7.5);
      const glowAll = (c2, k) => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 470, 1500, 520, '#ffc870', 0.22 * k); c2.restore(); };
      shots(c, t, [
        [0, (cc, q) => homeS2(cc, t, { z: lerp(1.45, 1.55, ease(seg(q, 0, tSe))), cx: 470, cy: 1460, sheet: FINAL2, glassFloor: true, post: c2 => glowAll(c2, ramp(q, 0, 1)),
          items: BOTH2(cc, t, { pose: 'sit' }, { x: 690, pose: 'kneel', lean: -0.06 * ramp(q, tOu, 0.4) + 0.08 * ramp(q, tBe, 0.5) }) })],
        [tSe - 0.3, (cc, q) => homeS2(cc, t, { z: lerp(2.1, 2.25, ease(seg(q, 0, d - tSe))), cx: 300, cy: 1380, sheet: FINAL2, glassFloor: true,
          items: push => push(1620, () => hugS2(cc, t, 270, 1612, ramp(q, 0.1, 0.9), { glow: ramp(q, 0.4, 1.2) })) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSe - 0.4, 0.25)); quoteS1(c, '« IL EST ENCORE', 'PLUS BEAU QU\'AVANT ! »', a1 * ramp(t, tIl - 0.5, 0.3), 260, 84, 84, ramp(t, tBe - 0.5, 0.3));
      const a2 = ramp(t, tSe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'ET IL SERRA SA GRANDE SŒUR', 'TRÈS FORT', a2, 260, 64, 100, ramp(t, tTr - 0.5, 0.3));
    },
  },
  // 10. the question to the viewer; the Qur'an's answer: « those who restrain their anger and pardon people — and Allah loves those who do good » (Al-Imran 134)
  question: {
    grade: 'rgba(255,225,185,0.07)',
    draw(c, t, d) {
      const tTo = at('question', 'toi', 0, 0.4), tDe = at('question', 'derniere', 0, 1.1), tEn = at('question', 'enerve', 0, 2.7), tCr = at('question', 'crie', 0, 3.7), tRt = at('question', 'retenu', 0, 5.2), tCo = at('question', 'coran', 0, 6.3),
        tCe = at('question', 'ceux', 1, 8.8), tRi = at('question', 'retiennent', 0, 9.5), tPa = at('question', 'pardonnent', 0, 11.2), tAl = at('question', 'allah', 0, 13.1), tBi = at('question', 'bienfaisants', 0, 14.1);
      shots(c, t, [
        [0, (cc, q) => homeS2(cc, t, { z: lerp(1.3, 1.38, ease(seg(q, 0, tCo))), cx: 420, cy: 1380, sheet: FINAL2, glassFloor: true, dim: 0.2,
          items: push => push(1620, () => hugS2(cc, t, 270, 1612, 1, { glow: 0.7 })) })],
        [tCo - 0.3, (cc, q) => sheetCloseS2(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, d - tCo))), cx: 540, cy: 1000, stain: 1, sky: 0.85, sun: 1, glowS: 1, dusk: 1,
          post: c2 => { const k = ramp(q, tRi - tCo - 0.4, 0.8); sparkle(c2, t, 540, 640, 8, 220, SEEDS2 + 40, 0.4 * k); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShade(c, a1 * 1.4); bigWord27(c, 'ET TOI, LA DERNIÈRE FOIS', 260, a1, 64); bigWord27(c, 'QU\'ON T\'A ÉNERVÉ…', 350, a1 * ramp(t, tEn - 0.5, 0.3), 70);
      bigWord27(c, 'TU AS CRIÉ… OU TU T\'ES RETENU ?', 445, a1 * ramp(t, tCr - 0.4, 0.3), 54, '#f6c453'); caption(c, 'ta réponse en commentaire', 520, a1 * ramp(t, tRt, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.6);
      arabic(c, 'والكاظمين الغيظ والعافين عن الناس', 200, a2 * ramp(t, tCe - 0.6, 0.3), 64); arabic(c, 'والله يحب المحسنين', 285, a2 * ramp(t, tAl - 0.6, 0.3), 60);
      bigWord27(c, 'LE CORAN DÉCRIT CEUX QU\'ALLAH AIME :', 380, a2 * (1 - ramp(t, tCe - 0.5, 0.25)), 42, '#f6c453');
      bigWord27(c, '« CEUX QUI RETIENNENT LEUR COLÈRE', 375, a2 * ramp(t, tRi - 0.6, 0.3), 44); bigWord27(c, 'ET PARDONNENT AUX GENS »', 445, a2 * ramp(t, tPa - 0.6, 0.3), 54, '#f6c453');
      bigWord27(c, 'ALLAH AIME LES BIENFAISANTS', 520, a2 * ramp(t, tBi - 0.6, 0.3), 48); caption(c, 'Al-Imran, verset 134', 565, a2 * ramp(t, tCe - 0.6, 0.3), 28);
    },
  },
  // 11. the lesson: everyone feels anger; holding it back is real strength; a shout can ruin everything in a second… a pardon can turn it into a sun
  lesson: {
    grade: 'rgba(255,220,180,0.07)',
    draw(c, t, d) {
      const tCo = at('lesson', 'colere', 0, 0.4), tRs = at('lesson', 'ressent', 0, 2.2), tRt = at('lesson', 'retenir', 0, 3.7), tVr = at('lesson', 'vraie', 0, 5.4), tFo = at('lesson', 'force', 0, 5.8), tCr = at('lesson', 'cri', 0, 6.8),
        tGa = at('lesson', 'gacher', 0, 7.7), tSe = at('lesson', 'seconde', 0, 8.6), tPa = at('lesson', 'pardon', 0, 9.7), tSo = at('lesson', 'soleil', 0, 11.2);
      shots(c, t, [
        [0, (cc, q) => homeS2(cc, t, { z: lerp(1.05, 1.12, ease(seg(q, 0, tCr))), cx: 520, cy: 1380, sheet: FINAL2, glassFloor: true,
          items: BOTH2(cc, t, { pose: 'kneel', lean: 0.1 }, { x: 690, pose: 'kneel', lean: 0.08 }), post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 470, 1520, 480, '#ffc870', 0.22); c2.restore(); } })],
        [tCr - 0.3, (cc, q) => sheetCloseS2(cc, t, NXS(stainCam(lerp(0.95, 1.05, ease(seg(q, 0, d - tCr)))), { cy: 1040, stain: 1, sky: 0.85, sun: 1, glowS: 1, dusk: 1 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tRt - 0.4, 0.25)); quoteS1(c, 'LA COLÈRE,', 'TOUT LE MONDE LA RESSENT', a1, 260, 88, 70, ramp(t, tRs - 0.8, 0.3));
      const a2 = ramp(t, tRt - 0.3, 0.25) * (1 - ramp(t, tCr - 0.4, 0.25)); quoteS1(c, 'MAIS LA RETENIR…', 'C\'EST ÇA, LA VRAIE FORCE', a2, 260, 84, 70, ramp(t, tVr - 0.6, 0.3));
      const a3 = ramp(t, tCr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5);
      bigWord27(c, 'UN CRI PEUT TOUT GÂCHER', 240, a3, 66); bigWord27(c, 'EN UNE SECONDE…', 318, a3 * ramp(t, tSe - 0.6, 0.3), 66);
      bigWord27(c, 'UN PARDON', 418, a3 * ramp(t, tPa - 0.4, 0.3), 92, '#f6c453'); bigWord27(c, 'PEUT EN FAIRE UN SOLEIL', 498, a3 * ramp(t, tSo - 0.8, 0.3), 66, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(250,220,180,0.04)',
    draw(c, t, d) {
      heroS2(c, 60 + t, { z: lerp(1.48, 1.42, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaTextS1(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(250,220,180,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) heroS2(c, 60 + t + 7, { z: lerp(1.42, 1.4, seg(t, 0, d - 0.8)) }); else heroS2(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaTextS1(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTextsS2(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      heroS2(c, 3, { z: 1.45, cy: 1470 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS2(c, 1);
      textS(c, 'IL A RUINÉ SON DESSIN…', 250, 1, '700 70px Lora', 70, '#fff6e0', 24);
      textGlow(c, 'ELLE N\'A PAS CRIÉ', W / 2, 372, '700 92px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et la tache est devenue un soleil', W / 2, 470, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'والكاظمين الغيظ', 1660, 1, 110);
      textGlow(c, 'Al-Imran, verset 134', W / 2, 1790, 'italic 500 50px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
