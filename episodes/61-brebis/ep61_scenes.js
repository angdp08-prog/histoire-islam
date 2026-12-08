
// ---------- episode 61 scenes
const SCENES = {
  // 1. HOOK — he had ninety-nine ewes… and he still wanted his brother's only ewe (Sad 23)
  hook: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const tVo = at('hook', 'voulait', 0, 3.2), tSe = at('hook', 'seule', 0, 4.1), tFr = at('hook', 'frere', 0, 5.4);
      shots(c, t, [
        [0, (cc, q) => hero61(cc, t, { z: lerp(1.1, 1.16, ease(seg(q, 0, tSe))) })],
        [tSe - 0.3, (cc, q) => pasture61(cc, t, { z: lerp(1.8, 1.88, ease(seg(q, 0, d - tSe))), cx: 740, cy: 1480, poor: { x: 860, y: 1640, dir: -1, reach: 0.45 }, ewe: { x: 700, y: 1620, dir: -1, glow: ramp(t, tSe, 0.6) }, fg: false })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts61(c, 1 - ramp(t, tSe - 0.55, 0.25), ramp(t, tVo - 0.3, 0.3));
      const a2 = fade61(t, tSe - 0.3, null, d); topShade(c, a2 * 1.9); seriesTag61(c, a2); arabic(c, 'ولي نعجة واحدة', 250, a2, 90);
      bigWord27(c, 'LA SEULE BREBIS', 385, a2, 86, '#f6c453'); bigWord27(c, 'DE SON FRÈRE', 480, a2 * ramp(t, tFr - 0.4, 0.3), 70);
    },
  },
  // 2. the story of the Qur'an (sura Sad); the open loop: at the end the judge himself fell prostrate (blurred)… a prostration Muslims still make today
  promise: {
    grade: 'rgba(245,232,215,0.04)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.4), tSa = at('promise', 'sad', 0, 2.6), tFi = at('promise', 'fin', 0, 3.7), tJu = at('promise', 'juge', 0, 4.6), tTo = at('promise', 'tomba', 0, 5.9),
        tPr = at('promise', 'prosternation', 0, 7.6), tMu = at('promise', 'musulmans', 0, 8.9), tAu = at('promise', 'aujourd', 0, 10.6);
      shots(c, t, [
        [0, (cc, q) => mihrab61(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tFi))), cy: 1250, dk: { pose: 'kneel', dua: false }, book: 1 })],
        [tFi - 0.3, (cc, q) => blurLayer(cc, lerp(16, 7, ease(seg(q, 0, tPr - tFi))), bc => mihrab61(bc, t, { z: 1.5, cx: 500, cy: 1420, dk: { pose: 'prostrate' }, light: { x: 470, a: 0.14, w: 300 }, fg: false }), 2)],
        [tPr - 0.3, (cc, q) => blurLayer(cc, lerp(14, 6, ease(seg(q, 0, d - tPr))), bc => rows61(bc, t, { z: lerp(1.1, 1.14, ease(seg(q, 0, d - tPr))) }), 2)],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade61(t, 0.05, tFi, d); if (a1 > 0) { topShade(c, a1 * 1.9); seriesTag61(c, a1); arabic(c, 'ص', 300, a1 * ramp(t, tSa - 0.4, 0.3), 170);
        caption(c, 'une histoire du Coran', 460, a1 * ramp(t, tCo - 0.5, 0.3), 40); bigWord27(c, 'SOURATE SAD', 550, a1 * ramp(t, tSa - 0.3, 0.3), 80, '#f6c453'); }
      const a2 = fade61(t, tFi - 0.3, tPr, d); quote61(c, 'À LA FIN, LE JUGE LUI-MÊME…', 'TOMBA PROSTERNÉ', a2 * ramp(t, tJu - 0.5, 0.3), 260, 58, 84, ramp(t, tTo - 0.4, 0.3)); seriesTag61(c, a2);
      const a3 = fade61(t, tPr - 0.3, null, d); quote61(c, 'UNE PROSTERNATION', 'QU\'ON REFAIT ENCORE AUJOURD\'HUI', a3, 260, 80, 56, ramp(t, tAu - 0.6, 0.3)); seriesTag61(c, a3);
      caption(c, 'Sad, versets 21 à 26', 520, a3 * ramp(t, tAu + 0.3, 0.3), 30);
    },
  },
  // 3. Dawud, prophet and king; « We gave him wisdom and decisive speech » (20); (exegetes) his days of worship alone in the mihrab, the door guarded
  king: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const tDa = at('king', 'dawud', 0, 0.2), tRo = at('king', 'roi', 0, 2.6), tAl = at('king', 'allah', 0, 3.4), tSg = at('king', 'sagesse', 0, 5.0), tTr = at('king', 'trancher', 0, 6.4),
        tSl = at('king', 'selon', 0, 7.3), tAd = at('king', 'l\'adoration', 0, 9.6), tSe = at('king', 'seul', 0, 10.4), tPo = at('king', 'porte', 0, 12.0), tGa = at('king', 'gardee', 0, 12.8);
      shots(c, t, [
        [0, (cc, q) => court51(cc, t, { z: lerp(1.0, 1.05, ease(seg(q, 0, tAl))), cy: 1300, sk: { a: 0 }, own: false, shep: false, thGlow: 0.3 })],
        [tAl - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.55, 1.62, ease(seg(q, 0, tSl - tAl))), cx: 480, cy: 1180, sk: { a: 0 }, own: false, shep: false, thGlow: 0.3 + 0.7 * ramp(t, tSg - 0.3, 0.8), fg: false })],
        [tSl - 0.3, (cc, q) => mihrab61(cc, t, { z: lerp(1.12, 1.18, ease(seg(q, 0, tPo - tSl))), cx: 520, cy: 1330, dk: { pose: 'kneel', dua: true }, book: 0.6 })],
        [tPo - 0.3, (cc, q) => wall61(cc, t, { z: lerp(1.25, 1.3, ease(seg(q, 0, d - tPo))), cx: 160, cy: 1240 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade61(t, 0.05, tAl, d); topShade(c, a1 * 1.9); seriesTag61(c, a1); arabic(c, 'داوود', 290, a1, 150);
      bigWord27(c, 'PROPHÈTE ET ROI', 450, a1 * ramp(t, tRo - 0.6, 0.3), 84, '#f6c453'); caption(c, 'Dawud, paix sur lui', 540, a1 * ramp(t, tDa + 0.4, 0.3), 36);
      const a2 = fade61(t, tAl - 0.3, tSl, d); topShade(c, a2 * 1.9); arabic(c, 'وآتيناه الحكمة وفصل الخطاب', 250, a2, 64);
      bigWord27(c, 'LA SAGESSE', 380, a2 * ramp(t, tSg - 0.4, 0.3), 84, '#f6c453'); bigWord27(c, 'ET L\'ART DE TRANCHER', 470, a2 * ramp(t, tTr - 0.5, 0.3), 64); caption(c, 'Sad, verset 20', 545, a2 * ramp(t, tTr + 0.2, 0.3), 30);
      const a3 = fade61(t, tSl - 0.3, tPo, d); quote61(c, 'DES JOURS POUR L\'ADORATION', 'SEUL DANS SON MIHRAB', a3 * ramp(t, tAd - 0.6, 0.3), 260, 58, 76, ramp(t, tSe - 0.4, 0.3));
      caption(c, 'selon les exégètes', 500, a3, 32); seriesTag61(c, a3);
      const a4 = fade61(t, tPo - 0.3, null, d); quote61(c, 'LA PORTE', 'BIEN GARDÉE', a4, 260, 96, 90, ramp(t, tGa - 0.4, 0.3)); seriesTag61(c, a4);
    },
  },
  // 4. « when they climbed over the wall of the mihrab… they entered upon Dawud and he was alarmed by them. They said: Fear not. We are two litigants » (21-22)
  wall: {
    grade: 'rgba(225,230,245,0.04)',
    draw(c, t, d) {
      const tDe = at('wall', 'deux', 0, 1.0), tEs = at('wall', 'escaladerent', 0, 2.0), tMu = at('wall', 'mur', 0, 3.2), tEn = at('wall', 'entrerent', 0, 3.8), tDa = at('wall', 'dawud', 0, 5.4), tPe = at('wall', 'peur', 0, 6.2),
        tNa = at('wall', 'n\'aie', 0, 6.9), tPl = at('wall', 'plaideurs', 0, 9.0), tJu = at('wall', 'juge', 0, 9.8), tEq = at('wall', 'equite', 0, 11.6);
      const wk = 420 * ease(seg(t, tEn - 0.3, tPe + 0.4)), ha = 500, hb = 555;
      const lits = { a: { x: 1220 - wk, y: 1640, dir: -1, walk: wk > 0 && wk < 419 ? stepOf(wk, ha) : null }, b: { x: 1380 - wk, y: 1690, dir: -1, walk: wk > 0 && wk < 419 ? stepOf(wk, hb) + 0.4 : null } };
      const fear = ramp(t, tPe - 0.3, 0.4) * (1 - ramp(t, tNa + 0.6, 1.2));
      shots(c, t, [
        [0, (cc, q) => wall61(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, tEn))), cx: lerp(520, 760, ease(seg(q, 0, tEn))), cy: 1250, climb: seg(t, 0, tEn) })],
        [tEn - 0.3, (cc, q) => mihrab61(cc, t, { z: 1.1, cx: 640, cy: 1360, dk: { pose: 'kneel', fear, reach: 0.5 * fear }, lits })],
        [tNa - 0.3, (cc, q) => mihrab61(cc, t, { z: lerp(1.3, 1.35, ease(seg(q, 0, d - tNa))), cx: 640, cy: 1430, dk: { pose: 'kneel', fear }, lits: { a: { x: 800, y: 1640, dir: -1, reach: 0.55 * ramp(t, tNa, 0.4) }, b: { x: 960, y: 1690, dir: -1 }, glow: 0.2 }, fg: false })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade61(t, 0.05, tEn, d); topShade(c, a1 * 1.9); seriesTag61(c, a1); arabic(c, 'إذ تسوروا المحراب', 250, a1, 84);
      bigWord27(c, 'DEUX HOMMES', 385, a1 * ramp(t, tDe - 0.4, 0.3), 80); bigWord27(c, 'ESCALADÈRENT LE MUR', 475, a1 * ramp(t, tEs - 0.4, 0.3), 68, '#f6c453'); caption(c, 'Sad, verset 21', 550, a1 * ramp(t, tMu, 0.3), 30);
      const a2 = fade61(t, tEn - 0.3, tNa, d); topShade(c, a2 * 1.9); arabic(c, 'ففزع منهم', 260, a2 * ramp(t, tDa - 0.5, 0.3), 100);
      bigWord27(c, 'DAWUD PRIT PEUR', 400, a2 * ramp(t, tPe - 0.5, 0.3), 80, '#f6c453'); caption(c, 'ils entrèrent auprès de lui', 490, a2, 34);
      const a3 = fade61(t, tNa - 0.3, null, d); topShade(c, a3 * 1.9); arabic(c, 'لا تخف خصمان', 250, a3, 96);
      bigWord27(c, '« N\'AIE PAS PEUR !', 380, a3, 72); bigWord27(c, 'NOUS SOMMES DEUX PLAIDEURS »', 465, a3 * ramp(t, tPl - 0.6, 0.3), 54, '#f6c453');
      caption(c, 'juge entre nous avec équité · Sad 22', 540, a3 * ramp(t, tJu - 0.2, 0.3), 32);
    },
  },
  // 5. « This is my brother: he has ninety-nine ewes and I have one ewe. He said: Entrust her to me, and he overpowered me in speech » (23)
  sheep: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const tVo = at('sheep', 'voici', 0, 1.3), tFr = at('sheep', 'frere', 0, 2.2), tQu = at('sheep', 'quatre', 0, 3.0), tUn = at('sheep', 'une', 0, 5.3), tSe = at('sheep', 'seule', 0, 5.8),
        tCf = at('sheep', 'confie', 0, 7.4), tEm = at('sheep', 'emporte', 0, 9.3), tDi = at('sheep', 'discussion', 0, 11.0);
      const rw = 220 * ease(seg(t, tCf - 0.4, tCf + 1.4)), rich = { x: 340 + rw, y: 1600, dir: 1, walk: rw > 0 && rw < 219 ? stepOf(rw, hP61(1600)) : null, reach: 0.7 * ramp(t, tCf + 1.2, 0.5), staff: false };
      shots(c, t, [
        [0, (cc, q) => mihrab61(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, tQu))), cx: 820, cy: 1420, dk: { pose: 'kneel' }, lits: { a: { x: 800, y: 1640, dir: 1, reach: 0.7 * ramp(t, tVo - 0.2, 0.4) }, b: { x: 960, y: 1690, dir: -1 }, glow: 0.2 }, fg: false })],
        [tQu - 0.3, (cc, q) => pasture61(cc, t, { z: lerp(1.0, 1.12, ease(seg(q, 0, tUn - tQu))), cx: lerp(330, 560, ease(seg(q, 0, tUn - tQu))), cy: 1300, rich: { x: 260, y: 1440 }, fg: false })],
        [tUn - 0.3, (cc, q) => pasture61(cc, t, { z: lerp(1.8, 1.88, ease(seg(q, 0, tCf - tUn))), cx: 740, cy: 1480, poor: { x: 860, y: 1640, dir: -1, reach: 0.45 }, ewe: { x: 700, y: 1620, dir: -1, glow: 0.6 }, fg: false })],
        [tCf - 0.3, (cc, q) => pasture61(cc, t, { z: lerp(1.5, 1.56, ease(seg(q, 0, tEm - tCf))), cx: 620, cy: 1480, rich, poor: { x: 860, y: 1640, dir: -1 }, ewe: { x: 700, y: 1620, dir: -1 }, fg: false })],
        [tEm - 0.3, (cc, q) => mihrab61(cc, t, { z: lerp(1.35, 1.4, ease(seg(q, 0, d - tEm))), cx: 760, cy: 1430, dk: { pose: 'kneel' }, lits: { a: { x: 800, y: 1640, dir: -1 }, b: { x: 960, y: 1690, dir: -1 }, glow: 0.2 }, fg: false, dark: 0.08 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade61(t, 0.05, tQu, d); quote61(c, 'L\'UN D\'EUX DIT :', '« VOICI MON FRÈRE »', a1, 260, 72, 80, ramp(t, tVo - 0.4, 0.3)); seriesTag61(c, a1);
      const a2 = fade61(t, tQu - 0.3, tUn, d); topShade(c, a2 * 1.9); arabic(c, 'له تسع وتسعون نعجة', 240, a2, 76); bigWord27(c, '99 BREBIS', 360, a2, 84, '#f6c453');
      count61(c, 99 * ease(seg(t, tQu, tQu + 1.8)), 0, 0, a2, 900);
      const a3 = fade61(t, tUn - 0.3, tCf, d); topShade(c, a3 * 1.9); arabic(c, 'ولي نعجة واحدة', 250, a3, 92); bigWord27(c, 'ET MOI, UNE SEULE', 390, a3 * ramp(t, tSe - 0.5, 0.3), 80, '#f6c453');
      const a4 = fade61(t, tCf - 0.3, tEm, d); topShade(c, a4 * 1.9); arabic(c, 'أكفلنيها', 260, a4, 120); bigWord27(c, '« CONFIE-LA-MOI »', 410, a4, 84, '#f6c453');
      const a5 = fade61(t, tEm - 0.3, null, d); topShade(c, a5 * 1.9); arabic(c, 'وعزني في الخطاب', 250, a5, 90);
      bigWord27(c, 'IL L\'A EMPORTÉ SUR MOI', 380, a5, 66); bigWord27(c, 'DANS LA DISCUSSION »', 465, a5 * ramp(t, tDi - 0.5, 0.3), 66, '#f6c453'); caption(c, 'Sad, verset 23', 540, a5 * ramp(t, tDi + 0.3, 0.3), 30);
    },
  },
  // 6. « He has wronged you in demanding your ewe in addition to his ewes. Many partners wrong one another, except those who believe… and how few they are » (24)
  verdict: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const tRe = at('verdict', 'repondit', 0, 0.6), tIn = at('verdict', 'injuste', 0, 2.2), tTo = at('verdict', 'toi', 0, 3.2), tAj = at('verdict', 'd\'ajouter', 0, 4.6), tSe = at('verdict', 'ses', 0, 6.0),
        tBe = at('verdict', 'beaucoup', 0, 7.0), tSa = at('verdict', 'sauf', 0, 9.6), tPe = at('verdict', 'peu', 0, 12.2);
      const ew = 200 * ease(seg(t, tAj - 0.1, tAj + 1.8));
      shots(c, t, [
        [0, (cc, q) => mihrab61(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, tAj))), cx: 560, cy: 1420, dk: { pose: 'kneel', reach: 0.65 * ramp(t, tRe - 0.2, 0.5) }, lits: { a: { x: 800, y: 1640, dir: -1 }, b: { x: 960, y: 1690, dir: -1 }, glow: 0.2 }, fg: false })],
        [tAj - 0.3, (cc, q) => blurLayer(cc, 9, bc => pasture61(bc, t, { z: 1.4, cx: 560, cy: 1440, rich: { x: 330, y: 1560, dir: 1, staff: true }, ewe: { x: 780 - ew, y: 1620, dir: -1, walk: ew > 0 && ew < 199 ? sheepStep51(ew, hP61(1620) / 300 * 0.62) : null }, fg: false }), 2)],
        [tBe - 0.3, (cc, q) => mihrab61(cc, t, { z: lerp(1.05, 1.0, ease(seg(q, 0, d - tBe))), cx: 600, cy: 1300, dk: { pose: 'kneel', reach: 0.4 }, lits: { a: { x: 800, y: 1640, dir: -1 }, b: { x: 960, y: 1690, dir: -1 }, glow: 0.2 }, light: { x: 430, a: 0.08, w: 300 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade61(t, 0.05, tAj, d); topShade(c, a1 * 1.9); seriesTag61(c, a1); arabic(c, 'لقد ظلمك', 260, a1 * ramp(t, tIn - 0.5, 0.3), 120);
      bigWord27(c, '« IL A ÉTÉ INJUSTE', 400, a1 * ramp(t, tIn - 0.4, 0.3), 76); bigWord27(c, 'ENVERS TOI »', 490, a1 * ramp(t, tTo - 0.4, 0.3), 76, '#f6c453'); caption(c, 'Dawud répondit', 560, a1 * ramp(t, tRe, 0.3), 32);
      const a2 = fade61(t, tAj - 0.3, tBe, d); topShade(c, a2 * 1.9); bigWord27(c, 'AJOUTER TA BREBIS', 270, a2, 70); bigWord27(c, 'À SES BREBIS', 360, a2 * ramp(t, tSe - 0.4, 0.3), 70, '#f6c453');
      count61(c, 99, 1, seg(t, tAj + 0.2, tAj + 1.6), a2, 900);
      const a3 = fade61(t, tBe - 0.3, null, d); topShade(c, a3 * 1.9); arabic(c, 'وقليل ما هم', 250, a3 * ramp(t, tSa - 0.4, 0.3), 104);
      caption(c, 'beaucoup d\'associés se font du tort…', 330, a3, 36); bigWord27(c, 'SAUF CEUX QUI CROIENT…', 410, a3 * ramp(t, tSa - 0.4, 0.3), 66); bigWord27(c, 'ET ILS SONT SI PEU »', 500, a3 * ramp(t, tPe - 0.6, 0.3), 76, '#f6c453');
    },
  },
  // 7. « And Dawud realised that We had tested him » (24): the two men are gone from the frame; the light of the window on him
  test: {
    grade: 'rgba(235,232,240,0.04)',
    draw(c, t, d) {
      const tSo = at('test', 'soudain', 0, 0.4), tCm = at('test', 'comprit', 0, 1.4), tCe = at('test', 'celui', 0, 2.2), tEp = at('test', 'd\'eprouver', 0, 3.6), tLu = at('test', 'lui', 0, 5.2);
      shots(c, t, [
        [0, (cc, q) => mihrab61(cc, t, { z: lerp(1.15, 1.3, ease(seg(q, 0, tCe))), cx: 560, cy: 1400, dk: { pose: 'kneel' }, lits: { a: { x: 800, y: 1640, dir: -1 }, b: { x: 960, y: 1690, dir: -1 }, glow: 0.3 * ramp(t, tSo, 0.6) }, fg: false })],
        [tCe - 0.3, (cc, q) => mihrab61(cc, t, { z: lerp(1.75, 1.9, ease(seg(q, 0, d - tCe))), cx: 470, cy: 1300, dk: { pose: 'kneel', dua: t > tLu + 0.3 }, dark: 0.22 - 0.12 * ramp(t, tLu, 0.8), light: { x: 470, a: 0.16 * ramp(t, tLu - 0.2, 0.6), w: 260 }, fg: false })],
      ]);
      flashW(c, 0.16 * Math.sin(Math.PI * seg(t, tLu - 0.1, tLu + 0.6)));
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade61(t, 0.05, tCe, d); quote61(c, 'ET SOUDAIN,', 'DAWUD COMPRIT', a1, 260, 90, 84, ramp(t, tCm - 0.5, 0.3)); seriesTag61(c, a1);
      const a2 = fade61(t, tCe - 0.3, null, d); topShade(c, a2 * 1.9); arabic(c, 'وظن داوود أنما فتناه', 250, a2, 76);
      bigWord27(c, 'CELUI QU\'ALLAH VENAIT', 370, a2, 58); bigWord27(c, 'D\'ÉPROUVER…', 445, a2 * ramp(t, tEp - 0.4, 0.3), 58); bigWord27(c, 'C\'ÉTAIT LUI.', 560, a2 * ramp(t, tLu - 0.3, 0.3), 110, '#f6c453');
    },
  },
  // 8. EMOTIONAL PEAK + PROMISE (1): « he asked forgiveness of his Lord, fell down bowing and turned back. So We forgave him that; and he has nearness to Us and a good place of return » (24-25)
  sujud: {
    grade: 'rgba(255,240,215,0.05)',
    draw(c, t, d) {
      const tDe = at('sujud', 'demanda', 0, 0.4), tPa = at('sujud', 'pardon', 0, 1.2), tTo = at('sujud', 'tomba', 0, 2.6), tRe = at('sujud', 'revint', 0, 4.0), tNo = at('sujud', 'nous', 0, 5.2),
        tPd = at('sujud', 'pardonne', 0, 6.4), tPl = at('sujud', 'place', 0, 8.9), tBe = at('sujud', 'beau', 0, 10.4);
      const pm = ease(seg(t, tTo - 0.2, tTo + 0.7)), lit = ramp(t, tNo, 1.5);
      shots(c, t, [
        [0, (cc, q) => mihrab61(cc, t, { z: lerp(1.45, 1.55, ease(seg(q, 0, tNo))), cx: 520, cy: 1430, dk: { pose: pm > 0 ? 'prostrate' : 'kneel', mix: pm, dua: true }, fg: false, light: { x: 470, a: 0.08 + 0.06 * pm, w: 280 } })],
        [tNo - 0.3, (cc, q) => mihrab61(cc, t, { z: lerp(1.08, 1.0, ease(seg(q, 0, d - tNo))), cx: 540, cy: 1300, night: 1 - 0.6 * lit, dawn: lit, dk: { pose: 'prostrate' }, rays: lit, light: { x: 460, a: 0.12 + 0.12 * lit, w: 320 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade61(t, 0.05, tNo, d); topShade(c, a1 * 1.9); seriesTag61(c, a1); arabic(c, 'فاستغفر ربه وخر راكعا وأناب', 250, a1, 66);
      bigWord27(c, 'IL DEMANDA PARDON', 380, a1 * ramp(t, tPa - 0.5, 0.3), 72); bigWord27(c, 'ET TOMBA PROSTERNÉ', 470, a1 * ramp(t, tTo - 0.4, 0.3), 72, '#f6c453'); caption(c, 'et revint vers Lui · Sad 24', 545, a1 * ramp(t, tRe - 0.2, 0.3), 32);
      const a2 = fade61(t, tNo - 0.3, null, d); shade61(c, a2, 740); arabic(c, 'فغفرنا له ذلك', 250, a2, 100);
      bigWord27(c, '« NOUS LUI AVONS PARDONNÉ »', 385, a2 * ramp(t, tPd - 0.6, 0.3), 56, '#f6c453'); bigWord27(c, 'UNE PLACE PROCHE', 470, a2 * ramp(t, tPl - 0.4, 0.3), 62); bigWord27(c, 'ET UN BEAU RETOUR', 550, a2 * ramp(t, tBe - 0.4, 0.3), 62);
      caption(c, 'Sad, verset 25', 620, a2 * ramp(t, tBe + 0.4, 0.3), 30);
    },
  },
  // 9. « O Dawud, We have made you a successor upon the earth, so judge between the people in truth and do not follow desire » (26)
  caliph: {
    grade: 'rgba(255,236,210,0.04)',
    draw(c, t, d) {
      const tDa = at('caliph', 'dawud', 0, 0.4), tCa = at('caliph', 'calife', 0, 2.6), tJu = at('caliph', 'juge', 0, 4.0), tVe = at('caliph', 'verite', 0, 5.6), tPa = at('caliph', 'passion', 0, 7.2);
      shots(c, t, [
        [0, (cc, q) => court51(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tJu))), cy: 1300, sk: { a: 0 }, own: false, shep: false, thGlow: 0.5 + 0.5 * ramp(t, tCa - 0.3, 0.8) })],
        [tJu - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.2, 1.26, ease(seg(q, 0, d - tJu))), cx: 560, cy: 1260, sk: { a: 0 }, own: { x: 250, reach: 0.4 }, shep: { x: 860 }, dk: { reach: 0.6 * ramp(t, tVe - 0.3, 0.5) }, thGlow: 0.6, fg: false })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade61(t, 0.05, tJu, d); topShade(c, a1 * 1.9); seriesTag61(c, a1); arabic(c, 'يا داوود إنا جعلناك خليفة في الأرض', 250, a1, 56);
      bigWord27(c, '« Ô DAWUD,', 380, a1 * ramp(t, tDa - 0.4, 0.3), 80); bigWord27(c, 'UN CALIFE SUR TERRE »', 470, a1 * ramp(t, tCa - 0.5, 0.3), 70, '#f6c453');
      const a2 = fade61(t, tJu - 0.3, null, d); topShade(c, a2 * 1.9); arabic(c, 'فاحكم بين الناس بالحق', 250, a2, 76);
      bigWord27(c, 'JUGE AVEC VÉRITÉ', 380, a2 * ramp(t, tVe - 0.5, 0.3), 76, '#f6c453'); bigWord27(c, 'ET NE SUIS PAS LA PASSION »', 470, a2 * ramp(t, tPa - 0.6, 0.3), 56); caption(c, 'Sad, verset 26', 545, a2 * ramp(t, tPa + 0.3, 0.3), 30);
    },
  },
  // 10. PROMISE KEPT: a verse of prostration; the Prophet ﷺ prostrated reciting it (Bukhari 1069); « Dawud made it in repentance, we make it in gratitude » (an-Nasa'i 957)
  sajda: {
    grade: 'rgba(255,236,210,0.04)',
    draw(c, t, d) {
      const tVe = at('sajda', 'verset', 0, 0.3), tPr = at('sajda', 'prosternation', 0, 2.0), tPh = at('sajda', 'prophete', 0, 3.6), tSe = at('sajda', 'prosternait', 0, 6.4), tRe = at('sajda', 'recitant', 0, 8.0),
        tDi = at('sajda', 'dit', 0, 9.0), tDa = at('sajda', 'dawud', 0, 9.6), tRp = at('sajda', 'repentir', 0, 10.8), tNo = at('sajda', 'nous', 0, 11.8), tRc = at('sajda', 'reconnaissance', 0, 13.0);
      shots(c, t, [
        [0, (cc, q) => mushaf61(cc, t, { z: lerp(1.0, 1.12, ease(seg(q, 0, tPh))), glow: ramp(t, tPr - 0.3, 0.8) })],
        [tPh - 0.3, (cc, q) => rows61(cc, t, { z: lerp(1.1, 1.15, ease(seg(q, 0, tDa - tPh))), bow: ease(seg(t, tSe - 0.4, tSe + 0.8)) })],
        [tDa - 0.3, (cc, q) => rows61(cc, t, { z: lerp(1.0, 0.96, ease(seg(q, 0, d - tDa))), cy: 1200, bow: 1, lit: 1.3 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade61(t, 0.05, tPh, d); topShade(c, a1 * 1.9); seriesTag61(c, a1);
      bigWord27(c, 'UN VERSET', 300, a1 * ramp(t, tVe - 0.4, 0.3), 80); bigWord27(c, 'DE PROSTERNATION', 395, a1 * ramp(t, tPr - 0.4, 0.3), 80, '#f6c453'); caption(c, 'Sad, verset 24 · le signe ۩ dans le mushaf', 470, a1 * ramp(t, tPr + 0.3, 0.3), 30);
      const a2 = fade61(t, tPh - 0.3, tDa, d); quote61(c, 'LE PROPHÈTE SE PROSTERNAIT', 'EN LE RÉCITANT', a2 * ramp(t, tSe - 0.8, 0.3), 260, 56, 80, ramp(t, tRe - 0.4, 0.3)); seriesTag61(c, a2);
      caption(c, 'paix et bénédictions sur lui · Sahih al-Bukhari 1069', 490, a2 * ramp(t, tPh, 0.3), 30);
      const a3 = fade61(t, tDa - 0.3, null, d); topShade(c, a3 * 1.9); seriesTag61(c, a3); arabic(c, 'سجدها داود توبة ونسجدها شكرا', 250, a3, 64);
      two61(c, ramp(t, tRp - 0.5, 0.3), ramp(t, tRc - 0.6, 0.3), a3, 450); caption(c, 'hadith rapporté par an-Nasa\'i (957)', 620, a3 * ramp(t, tRc + 0.4, 0.3), 30);
    },
  },
  // 11. the question to the viewer: who were the two men? real litigants… or two angels? The Qur'an does not say; many exegetes: two angels (never drawn: they dissolve into light)
  question: {
    grade: 'rgba(240,236,232,0.04)',
    draw(c, t, d) {
      const tAv = at('question', 'avis', 0, 0.4), tQu = at('question', 'qui', 0, 0.9), tVr = at('question', 'vrais', 0, 3.2), tAn = at('question', 'anges', 0, 4.6), tCo = at('question', 'coran', 0, 5.6),
        tSe = at('question', 'selon', 0, 7.4), tAn2 = at('question', 'anges', 1, 9.4), tEp = at('question', 'l\'eprouver', 0, 10.6);
      const v = ease(seg(t, tAn2 - 0.4, tAn2 + 1.8));
      shots(c, t, [
        [0, (cc, q) => mihrab61(cc, t, { z: lerp(1.1, 1.15, ease(seg(q, 0, tSe))), cx: 760, cy: 1250, dk: { pose: 'kneel' }, lits: { a: { x: 800, y: 1640, dir: -1 }, b: { x: 960, y: 1690, dir: -1 }, glow: 0.2 + 0.4 * ramp(t, tAn - 0.2, 0.6) }, fg: false })],
        [tSe - 0.3, (cc, q) => mihrab61(cc, t, { z: lerp(1.1, 1.14, ease(seg(q, 0, d - tSe))), cx: 700, cy: 1290, dk: { pose: 'kneel' }, lits: { a: { x: 800, y: 1640, dir: -1 }, b: { x: 960, y: 1690, dir: -1 }, glow: 0.5, vanish: v } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade61(t, 0.1, tSe, d); quote61(c, 'À TON AVIS…', 'QUI ÉTAIENT CES DEUX HOMMES ?', a1, 260, 90, 54, ramp(t, tQu - 0.3, 0.3)); seriesTag61(c, a1); caption(c, 'réponds en commentaire', 500, a1 * ramp(t, tQu + 1.0, 0.3), 34);
      guess61(c, [ramp(t, tVr - 0.3, 0.25), ramp(t, tAn - 0.3, 0.25)], a1 * (1 - ramp(t, tCo - 0.4, 0.3)), 600); bigWord27(c, 'LE CORAN NE LE DIT PAS', 640, a1 * ramp(t, tCo - 0.05, 0.3), 56, '#f6c453');
      const a2 = fade61(t, tSe - 0.3, null, d); topShade(c, a2 * 1.9); seriesTag61(c, a2); caption(c, 'selon beaucoup d\'exégètes', 300, a2, 40);
      bigWord27(c, 'DEUX ANGES', 420, a2 * ramp(t, tAn2 - 0.4, 0.3), 110, '#f6c453'); caption(c, 'venus l\'éprouver · les anges ne sont jamais représentés', 510, a2 * ramp(t, tEp - 0.3, 0.3), 30);
    },
  },
  // 12. the lesson: the Qur'an calls Dawud « awwab » (17), the one who keeps turning back to Allah; when you are wrong, no excuse: turn back to Him
  lesson: {
    grade: 'rgba(255,236,205,0.05)',
    draw(c, t, d) {
      const tAp = at('lesson', 'appelle', 0, 0.7), tAw = at('lesson', 'awwab', 0, 1.7), tRv = at('lesson', 'revient', 0, 3.0), tQu = at('lesson', 'quand', 0, 5.0), tTr = at('lesson', 'trompes', 0, 5.8),
        tEx = at('lesson', 'd\'excuse', 0, 7.6), tRe = at('lesson', 'reviens', 0, 8.6), tLu = at('lesson', 'lui', 0, 9.4);
      shots(c, t, [
        [0, (cc, q) => mihrab61(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tQu))), cy: 1300, win: 'day', night: 0.4, dawn: 1, dk: { pose: 'prostrate' }, rays: 0.8, light: { x: 460, a: 0.2, w: 320 } })],
        [tQu - 0.3, (cc, q) => mihrab61(cc, t, { z: lerp(1.9, 2.0, ease(seg(q, 0, tRe - tQu))), cx: 470, cy: 1330, win: 'day', night: 0.4, dawn: 1, dk: { pose: 'kneel', dua: true }, light: { x: 470, a: 0.16, w: 280 }, fg: false })],
        [tRe - 0.4, (cc, q) => hero61(cc, t, { z: lerp(1.25, 1.3, ease(seg(q, 0, d - tRe))), cx: 640, cy: 1420, lit: ramp(t, tLu - 0.3, 1.0) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade61(t, 0.05, tQu, d); topShade(c, a1 * 1.9); seriesTag61(c, a1); arabic(c, 'إنه أواب', 280, a1 * ramp(t, tAw - 0.6, 0.3), 130);
      bigWord27(c, '« AWWAB »', 430, a1 * ramp(t, tAw - 0.3, 0.3), 96, '#f6c453'); caption(c, 'celui qui revient sans cesse vers Allah · Sad 17', 520, a1 * ramp(t, tRv - 0.3, 0.3), 32);
      const a2 = fade61(t, tQu - 0.3, tRe, d); quote61(c, 'QUAND TU TE TROMPES…', 'NE CHERCHE PAS D\'EXCUSE', a2 * ramp(t, tTr - 0.6, 0.3), 260, 74, 64, ramp(t, tEx - 0.6, 0.3)); seriesTag61(c, a2);
      const a3 = fade61(t, tRe - 0.4, null, d); topShade(c, a3 * 1.9); seriesTag61(c, a3); bigWord27(c, 'REVIENS VERS LUI.', 400, a3, 96, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      hero61(c, 60 + t, { z: lerp(1.16, 1.12, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.34)'; c.fillRect(0, 0, W, H);
      ctaText61(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero61(c, 60 + cd + t, { z: lerp(1.12, 1.1, seg(t, 0, d - 0.8)) }); }
      else hero61(c, 0, { z: 1.1 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.34 * k})`; c.fillRect(0, 0, W, H);
      ctaText61(c, k);
      flashW(c, 0.2 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts61(c, 1, 0); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero61(c, 3.0, { z: 1.35, cx: 700, cy: 1500, lit: 0.8 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.9)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag61(c, 1);
      arabic(c, 'تسع وتسعون نعجة', 290, 1, 110);
      textGlow(c, 'Il avait 99 brebis…', W / 2, 450, 'italic 500 64px Lora', '#fff6e0', 1, '#000', 22);
      textGlow(c, 'et il voulait la seule de son frère', W / 2, 530, 'italic 500 52px Lora', '#fff6e0', 1, '#000', 22);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.88)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      textS(c, 'LES 99 BREBIS', 1700, 1, '700 104px Lora', 104, '#f6c453', 22);
      textGlow(c, 'Dawud · sourate Sad, 21 à 26', W / 2, 1790, 'italic 500 42px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
