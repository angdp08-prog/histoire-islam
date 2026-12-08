
// ---------- episode 60 scenes
const SCENES = {
  // 1. HOOK — a king forbade his whole army to drink from the river… and almost all of them drank (Al-Baqara 249)
  hook: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const tFl = at('hook', 'fleuve', 0, 3.4), tPr = at('hook', 'presque', 0, 4.5), tBu = at('hook', 'bu', 0, 5.6);
      shots(c, t, [
        [0, (cc, q) => hero60(cc, t, { z: lerp(1.12, 1.18, ease(seg(q, 0, tPr))), talut: { x: 200, y: 1800, dir: 1, armUp: 0.5 * ramp(t, 0.6, 0.6) * (1 - ramp(t, tFl + 0.4, 0.5)), glowK: 0.5 } })],
        [tPr - 0.3, (cc, q) => jordan60(cc, t, { z: lerp(1.75, 1.85, ease(seg(q, 0, d - tPr))), cx: 520, cy: 1560, drink: {}, fg: false })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts60(c, 1 - ramp(t, tPr - 0.55, 0.25), ramp(t, 1.2, 0.3));
      const a2 = fade60(t, tPr - 0.3, null, d); topShade(c, a2 * 1.9); seriesTag60(c, a2); arabic(c, 'فشربوا منه إلا قليلا منهم', 250, a2, 76);
      bigWord27(c, 'ET PRESQUE TOUS', 385, a2, 84); bigWord27(c, 'ONT BU.', 480, a2 * ramp(t, tBu - 0.4, 0.3), 100, '#f6c453');
    },
  },
  // 2. Talut, the king nobody expected; the open loop: everything was played on a single sip of water… in the hollow of a hand (blurred)
  promise: {
    grade: 'rgba(245,232,215,0.04)',
    draw(c, t, d) {
      const tTa = at('promise', 'talout', 0, 1.5), tAt = at('promise', 'n\'attendait', 0, 3.5), tJo = at('promise', 'joue', 0, 5.6), tGo = at('promise', 'gorgee', 0, 6.9), tCr = at('promise', 'creux', 0, 8.6);
      shots(c, t, [
        [0, (cc, q) => jordan60(cc, t, { z: lerp(1.9, 2.0, ease(seg(q, 0, tJo))), cx: 300, cy: 1610, drink: {}, talut: { x: 200, y: 1800, dir: 1, glowK: 0.6 }, fg: false })],
        [tJo - 0.3, (cc, q) => blurLayer(cc, lerp(18, 8, ease(seg(q, 0, d - tJo))), bc => hands60(bc, t, { lift: 1 }), 2)],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade60(t, 0.05, tJo, d); if (a1 > 0) { topShade(c, a1 * 1.9); seriesTag60(c, a1); arabic(c, 'طالوت', 290, a1 * ramp(t, tTa - 0.4, 0.3), 150);
        bigWord27(c, 'TALOUT', 450, a1 * ramp(t, tTa - 0.3, 0.3), 104, '#f6c453'); caption(c, 'le roi que personne n\'attendait', 540, a1 * ramp(t, tAt - 0.6, 0.3), 40); }
      const a2 = fade60(t, tJo - 0.3, null, d); quote60(c, 'UNE SIMPLE GORGÉE…', 'DANS LE CREUX D\'UNE MAIN', a2 * ramp(t, tGo - 0.6, 0.3), 260, 82, 66, ramp(t, tCr - 0.4, 0.3)); seriesTag60(c, a2);
      caption(c, 'une histoire du Coran · sourate Al-Baqara, versets 246 à 251', 520, a2 * ramp(t, tCr + 0.2, 0.3), 30);
    },
  },
  // 3. after Moussa, the Children of Israel had lost their lands (« we have been driven out of our homes », 246); « Send to us a king, and we will fight in the way of Allah »
  ask: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const tMo = at('ask', 'moussa', 0, 0.6), tPe = at('ask', 'perdu', 0, 3.0), tTe = at('ask', 'terres', 0, 3.8), tDi = at('ask', 'dirent', 0, 4.9), tPh = at('ask', 'prophete', 0, 5.8), tDe = at('ask', 'designe', 0, 6.8), tCo = at('ask', 'combattrons', 0, 9.0), tSe = at('ask', 'sentier', 0, 10.3);
      shots(c, t, [
        [0, (cc, q) => exile60(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, tDi))), cy: 1260, crowd: { sit: true }, gate: 0.5 })],
        [tDi - 0.3, (cc, q) => exile60(cc, t, { z: lerp(1.42, 1.48, ease(seg(q, 0, tDe - tDi))), cx: 640, cy: 1520, crowd: { sit: false }, sam: { x: 780, y: 1640, dir: -1 }, fg: false })],
        [tDe - 0.3, (cc, q) => exile60(cc, t, { z: lerp(1.2, 1.25, ease(seg(q, 0, d - tDe))), cx: 470, cy: 1450, crowd: { sit: false, point: ramp(t, tDe, 0.5), joy: 0.4 * ramp(t, tCo - 0.2, 0.5) }, sam: { x: 780, y: 1640, dir: -1 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade60(t, 0.05, tDi, d); quote60(c, 'APRÈS MOUSSA…', 'ILS AVAIENT PERDU LEURS TERRES', a1, 260, 92, 58, ramp(t, tPe - 0.4, 0.3)); seriesTag60(c, a1);
      caption(c, '« nous avons été chassés de nos demeures » · verset 246', 500, a1 * ramp(t, tTe + 0.2, 0.3), 30);
      const a2 = fade60(t, tDi - 0.3, tDe, d); quote60(c, 'ILS DIRENT', 'À LEUR PROPHÈTE :', a2, 260, 90, 80, ramp(t, tPh - 0.5, 0.3)); caption(c, 'Samwil, selon les exégètes', 500, a2 * ramp(t, tPh, 0.3), 32);
      const a3 = fade60(t, tDe - 0.3, null, d); topShade(c, a3 * 1.9); arabic(c, 'ابعث لنا ملكا نقاتل في سبيل الله', 250, a3, 70);
      bigWord27(c, '« DÉSIGNE-NOUS UN ROI,', 370, a3, 70); bigWord27(c, 'ET NOUS COMBATTRONS »', 460, a3 * ramp(t, tCo - 0.5, 0.3), 66, '#f6c453'); caption(c, 'dans le sentier d\'Allah · Al-Baqara 246', 540, a3 * ramp(t, tSe, 0.3), 32);
    },
  },
  // 4. « Allah has sent to you Talut as king »; « How could he be king? He has not been given much wealth! »; « Allah has chosen him, and increased him in knowledge and stature » (247)
  king: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const tEn = at('king', 'envoye', 0, 2.5), tTa = at('king', 'talout', 0, 2.9), tRo = at('king', 'roi', 0, 3.8), tPr = at('king', 'protesterent', 0, 5.2), tCo = at('king', 'comment', 0, 6.5), tRi = at('king', 'richesse', 0, 10.3),
        tAl = at('king', 'allah', 1, 11.9), tCh = at('king', 'choisi', 0, 12.6), tSc = at('king', 'science', 0, 14.8), tFo = at('king', 'force', 0, 15.7);
      const walk = 300 * ease(seg(t, 0.1, tTa + 0.2)), y = 1700, tk = { x: 1150 - walk, y, dir: -1, walk: walk > 0 && walk < 299 ? stepOf(walk, hS55(y) * 1.12) : null, crownA: ramp(t, tRo - 0.3, 0.6), glowK: 0.5 * ramp(t, tRo - 0.2, 0.8) };
      shots(c, t, [
        [0, (cc, q) => exile60(cc, t, { z: lerp(1.38, 1.42, ease(seg(q, 0, tPr))), cx: 760, cy: 1500, crowd: { sit: false }, sam: { x: 700, y: 1660, dir: 1, reach: 0.7 * ramp(t, tEn - 0.3, 0.5) }, talut: tk, fg: false })],
        [tPr - 0.3, (cc, q) => exile60(cc, t, { z: lerp(1.1, 1.14, ease(seg(q, 0, tAl - tPr))), cx: 560, cy: 1420, crowd: { sit: false, point: ramp(t, tCo - 0.2, 0.5), fear: 0.4 * ramp(t, tRi - 0.6, 0.5) }, sam: { x: 700, y: 1660, dir: 1 }, talut: NX60(tk, { walk: null, glowK: 0.2 }) })],
        [tAl - 0.3, (cc, q) => exile60(cc, t, { z: lerp(1.7, 1.76, ease(seg(q, 0, d - tAl))), cx: 800, cy: 1520, crowd: { sit: false }, sam: { x: 700, y: 1660, dir: 1, armUp: 0.5 }, talut: NX60(tk, { walk: null, glowK: 0.6 + 0.6 * ramp(t, tSc - 0.3, 0.8) }), fg: false, light: { x: 850, a: 0.14 * ramp(t, tCh - 0.3, 0.6), w: 260 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade60(t, 0.05, tPr, d); topShade(c, a1 * 1.9); seriesTag60(c, a1); arabic(c, 'إن الله قد بعث لكم طالوت ملكا', 250, a1, 72);
      bigWord27(c, '« ALLAH VOUS A ENVOYÉ', 370, a1 * ramp(t, tEn - 0.5, 0.3), 64); bigWord27(c, 'TALOUT COMME ROI »', 460, a1 * ramp(t, tTa - 0.4, 0.3), 74, '#f6c453');
      const a2 = fade60(t, tPr - 0.3, tAl, d); quote60(c, '« COMMENT SERAIT-IL ROI ? »', 'PAS BEAUCOUP DE RICHESSE !', a2 * ramp(t, tCo - 0.5, 0.3), 260, 64, 64, ramp(t, tRi - 0.6, 0.3));
      caption(c, 'ils protestèrent · verset 247', 500, a2 * ramp(t, tPr, 0.3), 32);
      const a3 = fade60(t, tAl - 0.3, null, d); shade60(c, a3, 720); arabic(c, 'إن الله اصطفاه عليكم وزاده بسطة في العلم والجسم', 250, a3, 56);
      bigWord27(c, '« ALLAH L\'A CHOISI »', 370, a3 * ramp(t, tCh - 0.5, 0.3), 76, '#f6c453'); bigWord27(c, 'PLUS DE SCIENCE', 460, a3 * ramp(t, tSc - 0.4, 0.3), 64); bigWord27(c, 'ET DE FORCE', 540, a3 * ramp(t, tFo - 0.4, 0.3), 64);
      stages60(c, ramp(t, tCh, 0.5), a3, 1700);
    },
  },
  // 5. the sign of his kingship: the chest will come back to them, carried by the angels (never drawn: a column of light), full of tranquillity (sakina),
  // with a remnant of what the family of Moussa and Haroun left (248)
  ark: {
    grade: 'rgba(255,236,215,0.05)',
    draw(c, t, d) {
      const tSi = at('ark', 'signe', 0, 0.4), tCf = at('ark', 'coffre', 0, 2.4), tRe = at('ark', 'revenir', 0, 3.6), tAn = at('ark', 'anges', 0, 5.3), tSe = at('ark', 'serenite', 0, 6.4), tRl = at('ark', 'reliques', 0, 7.8), tMo = at('ark', 'moussa', 0, 9.5), tHa = at('ark', 'haroun', 0, 10.3);
      const q = ease(seg(t, tCf - 0.4, tSe + 0.2)), ay = lerp(760, 1560, q), aS = 0.62;
      shots(c, t, [
        [0, (cc, qq) => exile60(cc, t, { sky: 'dawn', to: 'gold', k: 0.3 + 0.4 * seg(t, 0, d), sun: { x: 820, y: 1000, a: 0.6 }, z: lerp(1.0, 1.06, ease(seg(qq, 0, tSe))), cy: 1240,
          crowd: { sit: true, joy: 0.6 * ramp(t, tAn - 0.2, 0.8) }, sam: { x: 900, y: 1650, dir: -1, dua: t > tAn }, talut: { x: 300, y: 1690, dir: 1, glowK: 0.3 }, ark: { x: 600, y: ay, s: aS, a: ramp(t, tCf - 0.5, 0.4), glow: 0.5 + 0.5 * q } })],
        [tSe - 0.3, (cc, qq) => { blurLayer(cc, 12, bc => exile60(bc, t, { sky: 'dawn', to: 'gold', k: 0.7, sun: { x: 820, y: 1000, a: 0.6 }, z: 1.6, cx: 600, cy: 1480, crowd: { sit: true, joy: 0.5 }, fg: false }), 2);
          cc.setTransform(1, 0, 0, 1, 0, 0); arkSky60(cc, 520, 1300 + Math.sin(t) * 6, lerp(2.0, 2.1, ease(seg(qq, 0, d - tSe))), t, 1, { glow: 1 }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade60(t, 0.05, tSe, d); quote60(c, 'LE SIGNE DE SA ROYAUTÉ :', 'UN COFFRE ALLAIT REVENIR', a1, 260, 70, 66, ramp(t, tCf - 0.4, 0.3)); seriesTag60(c, a1);
      caption(c, 'porté par les anges — les anges ne sont jamais représentés', 500, a1 * ramp(t, tAn - 0.3, 0.3), 30);
      const a2 = fade60(t, tSe - 0.3, null, d); shade60(c, a2, 700); arabic(c, 'فيه سكينة من ربكم', 250, a2, 96);
      bigWord27(c, 'PLEIN DE SÉRÉNITÉ', 385, a2, 80, '#f6c453'); bigWord27(c, 'ET DES RELIQUES', 470, a2 * ramp(t, tRl - 0.4, 0.3), 62); bigWord27(c, 'DE LA FAMILLE DE MOUSSA ET DE HAROUN', 545, a2 * ramp(t, tMo - 0.5, 0.3), 40);
      caption(c, 'selon les exégètes : des fragments des Tablettes · Al-Baqara 248', 610, a2 * ramp(t, tHa + 0.2, 0.3), 28);
      stages60(c, 1 + ramp(t, tCf, 0.5), fade60(t, 0.05, null, d), 1700);
    },
  },
  // 6. Talut set out with his soldiers: « Allah will test you with a river. Whoever drinks from it is no longer of me… except one who takes a scoop in the hollow of his hand » (249)
  test: {
    grade: 'rgba(255,236,210,0.04)',
    draw(c, t, d) {
      const tSo = at('test', 'soldats', 0, 1.7), tAl = at('test', 'allah', 0, 2.7), tEp = at('test', 'eprouver', 0, 3.8), tFl = at('test', 'fleuve', 0, 4.8), tCe = at('test', 'celui', 0, 5.7), tMi = at('test', 'miens', 0, 8.0),
        tSa = at('test', 'sauf', 0, 8.8), tPu = at('test', 'puisera', 0, 9.8), tGo = at('test', 'gorgee', 0, 10.5), tCr = at('test', 'creux', 0, 11.7);
      const md = 320 + 180 * t, tw = Math.min(260, 40 + 120 * t), ty = 1700, th = hY60(ty) * 1.06;
      const ranks = [[560, 1560, 1, -1, 0], [470, 1620, 3, -1, 0], [600, 1650, 5, -1, 0], [500, 1720, 0, -1, 0], [380, 1590, 6, -1, 0], [430, 1780, 2, -1, 0], [570, 1820, 4, -1, 0]];
      shots(c, t, [
        [0, (cc, q) => jordan60(cc, t, { sky: 'day', to: 'gold', k: 0.4, sun: { x: 860, y: 900, a: 0.6 }, z: lerp(1.0, 1.05, ease(seg(q, 0, tAl))), cy: 1360, march: { dist: md, n: 15 }, talut: { x: tw, y: ty, dir: 1, walk: tw < 259 ? stepOf(tw, th) : null } })],
        [tAl - 0.3, (cc, q) => jordan60(cc, t, { sky: 'day', to: 'gold', k: 0.45, sun: { x: 860, y: 900, a: 0.6 }, z: lerp(1.5, 1.55, ease(seg(q, 0, tCe - tAl))), cx: 380, cy: 1560, fg: false,
          talut: { x: 200, y: 1700, dir: 1, armUp: 0.6 * ramp(t, tAl - 0.2, 0.5) }, stand: ranks.map(([x, y, p]) => [x, y, p, -1, 0]) })],
        [tCe - 0.3, (cc, q) => jordan60(cc, t, { sky: 'day', to: 'gold', k: 0.5, sun: { x: 860, y: 900, a: 0.6 }, z: lerp(1.15, 1.2, ease(seg(q, 0, tSa - tCe))), cx: 620, cy: 1450, stand: ranks.map(([x, y, p]) => [x - 120, y, p, 1, 0]), talut: { x: 150, y: 1760, dir: 1 } })],
        [tSa - 0.3, (cc, q) => hands60(cc, t, { lift: ease(seg(t, tPu - 0.3, tGo + 0.5)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade60(t, 0.05, tAl, d); quote60(c, 'TALOUT PARTIT', 'AVEC SES SOLDATS', a1, 260, 90, 76, ramp(t, tSo - 0.5, 0.3)); seriesTag60(c, a1);
      const a2 = fade60(t, tAl - 0.3, tCe, d); topShade(c, a2 * 1.9); arabic(c, 'إن الله مبتليكم بنهر', 250, a2, 96);
      bigWord27(c, '« ALLAH VA VOUS ÉPROUVER', 380, a2 * ramp(t, tEp - 0.5, 0.3), 62); bigWord27(c, 'PAR UN FLEUVE »', 470, a2 * ramp(t, tFl - 0.4, 0.3), 80, '#f6c453');
      const a3 = fade60(t, tCe - 0.3, tSa, d); quote60(c, 'CELUI QUI EN BOIRA', 'NE SERA PLUS DES MIENS…', a3, 260, 76, 70, ramp(t, tMi - 0.6, 0.3));
      const a4 = fade60(t, tSa - 0.3, null, d); topShade(c, a4 * 1.9); arabic(c, 'إلا من اغترف غرفة بيده', 250, a4, 92);
      bigWord27(c, '« SAUF CELUI QUI PUISERA', 380, a4, 60); bigWord27(c, 'UNE GORGÉE,', 465, a4 * ramp(t, tGo - 0.4, 0.3), 80, '#f6c453'); bigWord27(c, 'DANS LE CREUX DE SA MAIN »', 545, a4 * ramp(t, tCr - 0.4, 0.3), 56, '#f6c453');
      stages60(c, 2 + ramp(t, tFl, 0.5), fade60(t, 0.05, tSa, d), 1700);
    },
  },
  // 7. at the river almost all threw themselves on the water and drank their fill; only a small group made do with one scoop (PROMISE KEPT: the hand);
  // (exegetes) those who drank their fill grew thirstier still
  drink: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const tPr = at('drink', 'presque', 0, 1.1), tJe = at('drink', 'jeterent', 0, 2.1), tBu = at('drink', 'burent', 0, 3.6), tVo = at('drink', 'volonte', 0, 4.1), tSe = at('drink', 'seul', 0, 5.1), tPe = at('drink', 'petit', 0, 5.6), tGo = at('drink', 'gorgee', 0, 7.6),
        tEx = at('drink', 'exegetes', 0, 9.1), tTo = at('drink', 'tout', 0, 11.0), tSo = at('drink', 'soif', 0, 12.7);
      const few = [[300, 1540, 1, 1, 1], [380, 1620, 4, 1, 0], [220, 1640, 6, 1, 1], [330, 1720, 2, 1, 0]];
      shots(c, t, [
        [0, (cc, q) => jordan60(cc, t, { z: lerp(1.02, 1.08, ease(seg(q, 0, tJe))), cy: 1380, march: { dist: 120 + 420 * t, n: 18 }, glit: null })],
        [tJe - 0.3, (cc, q) => jordan60(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, tSe - tJe))), cx: 560, cy: 1480, drink: {}, fg: false })],
        [tSe - 0.3, (cc, q) => jordan60(cc, t, { z: lerp(1.75, 1.8, ease(seg(q, 0, tGo - tSe))), cx: 330, cy: 1580, drink: { light: 0.7 }, stand: few, standLight: 1.1, fg: false, light: { x: 300, a: 0.12 * ramp(t, tPe - 0.3, 0.6), w: 300 } })],
        [tGo - 0.4, (cc, q) => hands60(cc, t, { lift: 1, gold: 1 })],
        [tEx - 0.3, (cc, q) => jordan60(cc, t, { z: lerp(1.25, 1.3, ease(seg(q, 0, d - tEx))), cx: 380, cy: 1520, slumped: 1, dark: 0.12, tint: 'rgba(40,30,20,0.12)' })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade60(t, 0.05, tSe, d); quote60(c, 'PRESQUE TOUS', 'SE JETÈRENT SUR L\'EAU', a1 * ramp(t, tPr - 0.4, 0.3), 260, 92, 70, ramp(t, tJe - 0.4, 0.3)); seriesTag60(c, a1);
      caption(c, 'et burent à volonté', 500, a1 * ramp(t, tBu - 0.3, 0.3), 42, '#f6c453');
      const a2 = fade60(t, tSe - 0.3, tEx, d); topShade(c, a2 * 1.9); arabic(c, 'إلا قليلا منهم', 250, a2, 110);
      bigWord27(c, 'SEUL UN PETIT GROUPE', 385, a2 * ramp(t, tPe - 0.4, 0.3), 70); bigWord27(c, 'SE CONTENTA D\'UNE GORGÉE', 470, a2 * ramp(t, tGo - 0.6, 0.3), 58, '#f6c453');
      const a3 = fade60(t, tEx - 0.3, null, d); quote60(c, 'CEUX QUI AVAIENT TOUT BU…', 'EURENT ENCORE PLUS SOIF', a3 * ramp(t, tTo - 0.6, 0.3), 260, 66, 70, ramp(t, tSo - 0.5, 0.3)); caption(c, 'selon les exégètes (Ibn Kathir)', 500, a3, 30);
      stages60(c, 3, fade60(t, 0.05, tGo - 0.4, d) + fade60(t, tEx - 0.3, null, d), 1700);
    },
  },
  // 8. the few crossed; in front stood Jalut with an immense army; some said: « We have no power today against Jalut » (249)
  jalut: {
    grade: 'rgba(235,228,225,0.04)',
    draw(c, t, d) {
      const tTr = at('jalut', 'traverserent', 0, 0.8), tFa = at('jalut', 'face', 0, 2.2), tJa = at('jalut', 'jalout', 0, 3.3), tIm = at('jalut', 'immense', 0, 4.9), tCe = at('jalut', 'certains', 0, 5.9), tFo = at('jalut', 'force', 0, 8.8), tCo = at('jalut', 'contre', 0, 10.0);
      shots(c, t, [
        [0, (cc, q) => jordan60(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, tFa))), cx: 960, cy: 1440, waders: { cross: 0.15 + 0.7 * seg(t, 0, tFa + 0.4), talut: true }, slumped: 0.7, fg: false })],
        [tFa - 0.3, (cc, q) => battle60(cc, t, { z: lerp(0.98, 1.06, ease(seg(q, 0, tCe - tFa))), cy: 1250 })],
        [tCe - 0.3, (cc, q) => battle60(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, d - tCe))), cx: 430, cy: 1470, fear: ramp(t, tCe, 0.8), fg: false })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade60(t, 0.05, tFa, d); quote60(c, 'CEUX-LÀ', 'TRAVERSÈRENT', a1, 260, 96, 90, ramp(t, tTr - 0.5, 0.3)); seriesTag60(c, a1);
      const a2 = fade60(t, tFa - 0.3, tCe, d); topShade(c, a2 * 1.9); arabic(c, 'جالوت', 270, a2 * ramp(t, tJa - 0.4, 0.3), 130);
      bigWord27(c, 'EN FACE SE DRESSAIT', 410, a2, 64); bigWord27(c, 'JALOUT', 510, a2 * ramp(t, tJa - 0.3, 0.3), 110, '#f6c453'); caption(c, 'avec une armée immense', 590, a2 * ramp(t, tIm - 0.4, 0.3), 40);
      const a3 = fade60(t, tCe - 0.3, null, d); topShade(c, a3 * 1.9); arabic(c, 'لا طاقة لنا اليوم بجالوت وجنوده', 250, a3, 70);
      caption(c, 'certains dirent :', 330, a3, 36); bigWord27(c, '« NOUS N\'AVONS AUCUNE FORCE', 410, a3 * ramp(t, tFo - 0.7, 0.3), 56); bigWord27(c, 'AUJOURD\'HUI CONTRE JALOUT »', 490, a3 * ramp(t, tCo - 0.5, 0.3), 58, '#f6c453');
      stages60(c, 3 + ramp(t, tJa, 0.5), fade60(t, tFa - 0.3, tCe, d), 1700);
    },
  },
  // 9. others answered: « How many a small company has overcome a large company, by the permission of Allah! » (249)
  few: {
    grade: 'rgba(255,236,210,0.04)',
    draw(c, t, d) {
      const tAu = at('few', 'd\'autres', 0, 0.2), tRe = at('few', 'repondirent', 0, 0.7), tCo = at('few', 'combien', 0, 1.9), tPe = at('few', 'petite', 0, 3.3), tVa = at('few', 'vaincu', 0, 4.3), tGr = at('few', 'grande', 0, 5.1), tPm = at('few', 'permission', 0, 6.6);
      shots(c, t, [
        [0, (cc, q) => battle60(cc, t, { z: lerp(1.6, 1.65, ease(seg(q, 0, tCo))), cx: 250, cy: 1540, arm: ramp(t, tRe, 0.5), talutGlow: 0.6, fg: false })],
        [tCo - 0.3, (cc, q) => battle60(cc, t, { z: lerp(1.06, 1.0, ease(seg(q, 0, d - tCo))), cy: 1260, arm: 0.8, talutGlow: 0.8, light: { x: 160, a: 0.1 + 0.08 * ramp(t, tPm - 0.4, 0.8), w: 420 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade60(t, 0.05, tCo, d); quote60(c, 'D\'AUTRES', 'RÉPONDIRENT :', a1, 260, 96, 90, ramp(t, tRe - 0.4, 0.3)); seriesTag60(c, a1);
      caption(c, 'ceux qui étaient certains de rencontrer Allah', 500, a1 * ramp(t, tRe + 0.2, 0.3), 32);
      const a2 = fade60(t, tCo - 0.3, null, d); shade60(c, a2, 720); arabic(c, 'كم من فئة قليلة غلبت فئة كثيرة بإذن الله', 250, a2, 60);
      bigWord27(c, '« COMBIEN DE FOIS', 365, a2, 66); bigWord27(c, 'UNE PETITE TROUPE', 450, a2 * ramp(t, tPe - 0.4, 0.3), 70, '#f6c453'); bigWord27(c, 'A VAINCU UNE GRANDE TROUPE', 530, a2 * ramp(t, tGr - 0.6, 0.3), 54);
      caption(c, 'par la permission d\'Allah ! »', 600, a2 * ramp(t, tPm - 0.3, 0.3), 40, '#f6c453');
    },
  },
  // 10. EMOTIONAL PEAK — they raised their hands: « Our Lord, pour upon us patience, plant firmly our feet, and give us victory » (250)
  dua: {
    grade: 'rgba(255,240,215,0.05)',
    draw(c, t, d) {
      const tLe = at('dua', 'leverent', 0, 0.7), tSe = at('dua', 'seigneur', 0, 2.4), tDe = at('dua', 'deverse', 0, 3.3), tEn = at('dua', 'l\'endurance', 0, 4.4), tAf = at('dua', 'affermis', 0, 5.4), tPa = at('dua', 'pas', 0, 6.3), tDo = at('dua', 'donne-nous', 0, 6.9), tVi = at('dua', 'victoire', 0, 7.8);
      const lit = ramp(t, tSe, 1.5);
      shots(c, t, [
        [0, (cc, q) => battle60(cc, t, { z: lerp(1.6, 1.65, ease(seg(q, 0, tSe))), cx: 200, cy: 1560, dua: ramp(t, tLe - 0.2, 0.3), fg: false, light: { x: 470, a: 0.1 * lit, w: 420 } })],
        [tSe - 0.3, (cc, q) => battle60(cc, t, { z: lerp(1.25, 1.18, ease(seg(q, 0, d - tSe))), cx: 380, cy: 1440, dua: 1, sky: 'day', to: 'gold', k: 0.5 * seg(t, tSe, d), light: { x: 250, a: 0.12 + 0.12 * lit, w: 520 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade60(t, 0.05, tSe, d); quote60(c, 'ET ILS LEVÈRENT', 'LES MAINS', a1, 260, 90, 100, ramp(t, tLe - 0.3, 0.3)); seriesTag60(c, a1);
      const a2 = fade60(t, tSe - 0.3, null, d); shade60(c, a2, 760); arabic(c, 'ربنا أفرغ علينا صبرا', 240, a2, 80); arabic(c, 'وثبت أقدامنا وانصرنا', 340, a2 * ramp(t, tAf - 0.4, 0.4), 70);
      bigWord27(c, '« SEIGNEUR, DÉVERSE SUR NOUS', 450, a2 * ramp(t, tDe - 0.5, 0.3), 50); bigWord27(c, 'L\'ENDURANCE,', 525, a2 * ramp(t, tEn - 0.4, 0.3), 70, '#f6c453');
      bigWord27(c, 'AFFERMIS NOS PAS,', 605, a2 * ramp(t, tAf - 0.4, 0.3), 56); bigWord27(c, 'ET DONNE-NOUS LA VICTOIRE »', 680, a2 * ramp(t, tDo - 0.4, 0.3), 54, '#f6c453');
    },
  },
  // 11. « They defeated them by the permission of Allah, and Dawud killed Jalut » (251): a stone, a flash, the giant falls in the dust; the army flees; no violence shown
  victory: {
    grade: 'rgba(255,236,210,0.04)',
    draw(c, t, d) {
      const tDr = at('victory', 'deroute', 0, 1.5), tPe = at('victory', 'permission', 0, 2.7), tDa = at('victory', 'dawud', 0, 4.6), tTu = at('victory', 'tua', 0, 4.9), tJa = at('victory', 'jalout', 0, 5.2), tJe = at('victory', 'jeune', 0, 6.7), tRa = at('victory', 'rangs', 0, 8.1), tPr = at('victory', 'prophete', 0, 9.6), tRo = at('victory', 'roi', 0, 10.4);
      const step = 150 * ease(seg(t, 0.2, tDr + 0.6)), dx = 400 + step, spin = ramp(t, 0.8, 1.2), rel = t > tTu;
      const hand = handOf({ x: dx, y: 1680, h: hB60(1680) * 0.96, dir: 1, armUp: 1 }), gh = giantHead({ x: GX60, y: GYB60, h: 560, dir: -1 }), sq = seg(t, tTu, tTu + 0.45), hk = Math.sin(Math.PI * seg(t, tTu + 0.4, tTu + 1.0));
      shots(c, t, [
        [0, (cc, q) => battle60(cc, t, { z: lerp(1.1, 1.15, ease(seg(q, 0, tDa))), cx: 560, cy: 1400, daw: { x: dx, walk: step > 0 && step < 149 ? stepOf(step, hB60(1680)) : null, sling: spin }, fg: false })],
        [tDa - 0.3, (cc, q) => battle60(cc, t, { z: 1.15, cx: 600, cy: 1400, daw: { x: dx, sling: rel ? 0 : 1, released: rel }, stone: { x0: hand[0], y0: hand[1], x1: gh[0], y1: gh[1], q: sq }, hit: { x: gh[0], y: gh[1], k: hk }, fall: ease(seg(t, tTu + 0.55, tTu + 1.9)), shake: 0.3 * Math.sin(Math.PI * seg(t, tTu + 1.4, tTu + 2.2)), fg: false })],
        [tJe - 0.3, (cc, q) => battle60(cc, t, { z: lerp(1.08, 1.02, ease(seg(q, 0, d - tJe))), cy: 1270, fall: 1, flee: ease(seg(t, tJe - 0.4, d)), cheer: 1, talut: true, daw: { x: dx }, light: { x: dx, a: 0.16, w: 300 } })],
      ]);
      flashW(c, 0.75 * Math.sin(Math.PI * seg(t, tTu + 0.38, tTu + 0.9)));
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade60(t, 0.05, tDa, d); topShade(c, a1 * 1.9); seriesTag60(c, a1); arabic(c, 'فهزموهم بإذن الله', 250, a1, 90);
      bigWord27(c, '« ILS LES MIRENT EN DÉROUTE,', 370, a1 * ramp(t, tDr - 0.6, 0.3), 54); bigWord27(c, 'PAR LA PERMISSION D\'ALLAH', 455, a1 * ramp(t, tPe - 0.5, 0.3), 56, '#f6c453');
      const a2 = fade60(t, tDa - 0.3, tJe, d); topShade(c, a2 * 1.9); arabic(c, 'وقتل داود جالوت', 250, a2, 100); bigWord27(c, 'ET DAWUD', 385, a2, 90); bigWord27(c, 'TUA JALOUT »', 480, a2 * ramp(t, tTu - 0.3, 0.3), 90, '#f6c453');
      caption(c, 'Al-Baqara 251', 555, a2 * ramp(t, tJa + 0.3, 0.3), 30);
      const a3 = fade60(t, tJe - 0.3, null, d); quote60(c, 'UN JEUNE HOMME DE LEURS RANGS', 'PROPHÈTE ET ROI', a3, 260, 54, 90, ramp(t, tPr - 0.4, 0.3)); seriesTag60(c, a3);
      caption(c, 'il deviendra', 470, a3 * ramp(t, tPr - 0.8, 0.3), 34);
    },
  },
  // 12. the question to the viewer: how many crossed the river? 1000? 500? 300? → Bukhari 3957: « three hundred and ten and some », as many as the people of Badr
  question: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const tAv = at('question', 'avis', 0, 0.6), tTr = at('question', 'traverse', 0, 1.9), tMi = at('question', 'mille', 0, 3.7), tCi = at('question', 'cinq', 0, 4.5), tTo = at('question', 'trois', 0, 5.7), tSe = at('question', 'selon', 0, 7.0), tBu = at('question', 'bukhari', 0, 8.2),
        tPe = at('question', 'peu', 0, 9.1), tTr2 = at('question', 'trois', 1, 9.9), tAu = at('question', 'autant', 0, 11.1), tBa = at('question', 'badr', 0, 12.8);
      shots(c, t, [
        [0, (cc, q) => jordan60(cc, t, { z: lerp(1.1, 1.16, ease(seg(q, 0, tSe))), cx: 700, cy: 1400, waders: { cross: 0.1 + 0.55 * seg(t, 0, tSe), talut: true }, slumped: 0.6 })],
        [tSe - 0.3, (cc, q) => jordan60(cc, t, { sky: 'gold', to: 'dusk', k: 0.3, z: lerp(1.4, 1.46, ease(seg(q, 0, d - tSe))), cx: 1010, cy: 1450, waders: { cross: 0.65 + 0.35 * seg(t, tSe, d), talut: true }, fg: false, light: { x: 760, a: 0.1, w: 420 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade60(t, 0.1, tSe, d); quote60(c, 'À TON AVIS…', 'COMBIEN ONT TRAVERSÉ ?', a1, 260, 90, 66, ramp(t, tTr - 0.5, 0.3)); seriesTag60(c, a1); caption(c, 'réponds en commentaire', 500, a1 * ramp(t, tTr + 0.4, 0.3), 34);
      guess60(c, [ramp(t, tMi - 0.2, 0.25), ramp(t, tCi - 0.2, 0.25), ramp(t, tTo - 0.2, 0.25)], a1, 640);
      const a2 = fade60(t, tSe - 0.3, null, d); topShade(c, a2 * 1.9); seriesTag60(c, a2); arabic(c, 'بضعة عشر وثلاثمائة', 250, a2 * ramp(t, tBu - 0.4, 0.3), 86);
      caption(c, 'selon un hadith de Sahih al-Bukhari (3957)', 335, a2 * ramp(t, tBu - 0.3, 0.3), 32); count60(c, seg(t, tPe - 0.4, tTr2 + 0.4), a2 * ramp(t, tPe - 0.5, 0.3), 470);
      bigWord27(c, 'AUTANT QUE LES CROYANTS', 580, a2 * ramp(t, tAu - 0.4, 0.3), 54); bigWord27(c, 'DE BADR', 665, a2 * ramp(t, tBa - 0.4, 0.3), 80, '#f6c453');
    },
  },
  // 13. the lesson: victory does not come from numbers; sometimes it lies in what you know how to refuse; « And Allah is with the patient » (249)
  lesson: {
    grade: 'rgba(255,236,205,0.05)',
    draw(c, t, d) {
      const tVi = at('lesson', 'victoire', 0, 0.4), tNo = at('lesson', 'nombre', 0, 2.1), tPa = at('lesson', 'parfois', 0, 2.9), tRe = at('lesson', 'refuser', 0, 5.5), tAl = at('lesson', 'allah', 0, 6.7), tEn = at('lesson', 'endurants', 0, 7.9);
      shots(c, t, [
        [0, (cc, q) => hands60(cc, t, { lift: 1, gold: 1 })],
        [tPa - 0.3, (cc, q) => jordan60(cc, t, { z: lerp(1.8, 1.86, ease(seg(q, 0, tAl - tPa))), cx: 330, cy: 1580, drink: { light: 0.65 }, stand: [[300, 1540, 1, 1, 1], [380, 1620, 4, 1, 0], [220, 1640, 6, 1, 1]], standLight: 1.1, fg: false, light: { x: 300, a: 0.16, w: 300 } })],
        [tAl - 0.4, (cc, q) => hero60(cc, t, { z: lerp(1.2, 1.3, ease(seg(q, 0, d - tAl))), cx: 420, cy: 1480, lit: ramp(t, tEn - 0.5, 1.0) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade60(t, 0.05, tPa, d); quote60(c, 'LA VICTOIRE NE VIENT PAS', 'DU NOMBRE', a1, 260, 64, 100, ramp(t, tNo - 0.4, 0.3)); seriesTag60(c, a1);
      const a2 = fade60(t, tPa - 0.3, tAl, d); quote60(c, 'PARFOIS, ELLE TIENT', 'À CE QUE TU SAIS REFUSER', a2, 260, 80, 64, ramp(t, tRe - 0.6, 0.3));
      const a3 = fade60(t, tAl - 0.4, null, d); topShade(c, a3 * 1.9); arabic(c, 'والله مع الصابرين', 250, a3, 110);
      bigWord27(c, '« ET ALLAH EST', 390, a3, 80); bigWord27(c, 'AVEC LES ENDURANTS »', 485, a3 * ramp(t, tEn - 0.5, 0.3), 74, '#f6c453'); caption(c, 'Al-Baqara 249', 560, a3 * ramp(t, tEn + 0.3, 0.3), 30);
    },
  },
  cta: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      hero60(c, 60 + t, { z: lerp(1.24, 1.18, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.34)'; c.fillRect(0, 0, W, H);
      ctaText60(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero60(c, 60 + cd + t, { z: lerp(1.18, 1.12, seg(t, 0, d - 0.8)) }); }
      else hero60(c, 0, { z: 1.12 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.34 * k})`; c.fillRect(0, 0, W, H);
      ctaText60(c, k);
      flashW(c, 0.2 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts60(c, 1, 0); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero60(c, 3.0, { z: 1.3, cx: 430, cy: 1520, lit: 0.8 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.9)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag60(c, 1);
      arabic(c, 'طالوت', 300, 1, 160);
      textGlow(c, 'Un roi a interdit de boire…', W / 2, 450, 'italic 500 62px Lora', '#fff6e0', 1, '#000', 22);
      textGlow(c, 'et presque tous ont bu', W / 2, 530, 'italic 500 58px Lora', '#fff6e0', 1, '#000', 22);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.88)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      textS(c, 'LE FLEUVE', 1700, 1, '700 104px Lora', 104, '#f6c453', 22);
      textGlow(c, 'Talout · Al-Baqara 246 à 251', W / 2, 1790, 'italic 500 42px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
