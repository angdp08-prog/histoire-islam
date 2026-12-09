
// ---------- episode 63 scenes
const SCENES = {
  // 1. HOOK — she lived in Pharaoh's palace, surrounded by gold… and she begged Allah to build her one single house: in Paradise (At-Tahrim 11)
  hook: {
    grade: 'rgba(255,240,215,0.05)',
    draw(c, t, d) {
      const tOr = at('hook', 'or', 0, 3.0), tSu = at('hook', 'supplie', 0, 4.0), tMa = at('hook', 'maison', 0, 6.4), tPa = at('hook', 'paradis', 0, 7.2);
      const hk = 0.35 + 0.65 * ramp(t, tPa - 0.3, 1.0);
      shots(c, t, [
        [0, (cc, q) => hero63(cc, t, { z: lerp(1.41, 1.46, ease(seg(q, 0, tSu))), cy: 1018, houseK: hk })],
        [tSu - 0.3, (cc, q) => hero63(cc, t, { z: lerp(1.7, 1.5, ease(seg(q, 0, d - tSu))), cx: 540, cy: lerp(1090, 1035, ease(seg(q, 0, d - tSu))), houseK: hk })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts63(c, 1 - seg(t, d - 0.4, d), ramp(t, tMa - 0.5, 0.3));
      caption(c, 'entourée d\'or', 1600, ramp(t, tOr - 0.3, 0.3) * (1 - ramp(t, tMa - 0.6, 0.3)), 34);
      caption(c, 'sourate At-Tahrim, verset 11', 1600, ramp(t, tPa + 0.2, 0.3) * (1 - seg(t, d - 0.4, d)), 32);
    },
  },
  // 2. Asiya, the wife of Pharaoh (At-Tahrim 11); the open loop: in her prayer, one little word, just before the word « house »
  promise: {
    grade: 'rgba(255,232,200,0.05)',
    draw(c, t, d) {
      const tAs = at('promise', 'asiya', 0, 1.4), tFe = at('promise', 'femme', 0, 2.2), tSo = at('promise', 'sourate', 0, 3.4), tPr = at('promise', 'priere', 0, 5.6), tMo = at('promise', 'mot', 0, 7.0),
        tAv = at('promise', 'avant', 0, 7.6), tMa = at('promise', 'maison', 0, 8.6), tCo = at('promise', 'cœur', 0, 10.4);
      shots(c, t, [
        [0, (cc, q) => court63(cc, t, { sky: 'gold', sunA: 0.8, sunX: 250, sunY: 640, z: lerp(1.08, 1.16, ease(seg(q, 0, tPr))), cy: 1000, haze: '#f6dcc0',
          items: all63(maids63(cc, t), asiyaAt63(cc, t, { x: 540, y: 1300, walk: null, reach: 0.15 * ramp(q, tFe, 0.6), glow: 0 }),
            push => { push(1150, () => vessel63(cc, 380, 1150, hC63(1150) / 300 * 1.1)); push(1160, () => vessel63(cc, 700, 1160, hC63(1160) / 300 * 1.1)); }), fg: true })],
        [tPr - 0.3, (cc, q) => card59(cc, bc => court63(bc, t, { sky: 'gold', sunA: 0.8, sunX: 250, sunY: 640, z: 1.2, cy: 1000, items: asiyaAt63(bc, t, { x: 540, y: 1300 }) }), 1)],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade63(t, 0.05, tPr, d); shade63(c, a1, 760); seriesTag63(c, a1); arabic(c, 'آسية', 260, a1 * ramp(t, tAs - 0.4, 0.3), 120);
      bigWord27(c, 'ASIYA', 390, a1 * ramp(t, tAs - 0.3, 0.3), 100, '#f6c453'); caption(c, 'la femme de Pharaon', 470, a1 * ramp(t, tFe - 0.3, 0.3), 40);
      caption(c, 'sourate At-Tahrim', 530, a1 * ramp(t, tSo - 0.2, 0.3), 32);
      const a2 = fade63(t, tPr - 0.3, null, d); topShade(c, a2 * 1.9); seriesTag63(c, a2);
      bigWord27(c, 'DANS SA PRIÈRE,', 280, a2, 64); bigWord27(c, 'UN PETIT MOT…', 370, a2 * ramp(t, tMo - 0.4, 0.3), 74, '#f6c453');
      dua63(c, a2 * ramp(t, tPr, 0.4), 700, { blur: lerp(7, 3, ramp(t, tAv - 0.3, 0.8)), hide: ramp(t, tAv - 0.2, 0.4), size: 80 });
      caption(c, 'juste avant le mot « maison »', 840, a2 * ramp(t, tMa - 0.4, 0.3), 38);
      caption(c, 'qui dit tout de son cœur', 900, a2 * ramp(t, tCo - 0.4, 0.3), 34);
    },
  },
  // 3. her husband took himself for a god: « I am your lord, the most high » (An-Nazi'at 24); he killed the newborns of the Children of Israel (Al-Qasas 4)
  palace: {
    grade: 'rgba(250,220,190,0.05)',
    draw(c, t, d) {
      const tDi = at('palace', 'dieu', 0, 1.6), tPr = at('palace', 'proclamait', 0, 2.2), tSe = at('palace', 'seigneur', 0, 3.8), tTr = at('palace', 'tres', 0, 4.6), tFa = at('palace', 'faisait', 0, 6.0),
        tNo = at('palace', 'nouveaunes', 0, 7.0), tIs = at('palace', 'israel', 0, 8.2), tEg = at('palace', 'egypte', 0, 9.4), tTm = at('palace', 'tremblait', 0, 10.2);
      shots(c, t, [
        [0, (cc, q) => hall63(cc, t, { z: lerp(1.0, 1.05, ease(seg(q, 0, tPr))), cx: 600, cy: 1100 })],
        [tPr - 0.3, (cc, q) => hall63(cc, t, { z: lerp(1.6, 1.68, ease(seg(q, 0, tFa - tPr))), cx: 720, cy: 1260, phStand: true, armUp: 0.85 * ramp(q, tSe - tPr - 0.6, 0.6), tint: `rgba(120,30,10,${0.08 * ramp(q, 0.4, 0.6)})` })],
        [tFa - 0.3, (cc, q) => { const dist = (q + 0.3) * 95, lampK = 1 - ramp(dist, 520, 120);
          nile42(cc, t, { sky: 'night', night: 1, moon: { x: 820, y: 420 }, z: lerp(1.0, 1.04, seg(q, 0, d - tFa)), cx: 560, cy: 1400, lamp: 0.6, house: { x: 230, y: 1760, w: 540, h: 480, lamp: lampK },
            items: push => push(1800, () => soldiers63(cc, t, dist)),
            post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; [0, 1, 2].forEach(i => glow(c2, 1150 + i * 210 - dist + 70, 1450, 260, '#ff9a4a', 0.08)); c2.restore(); } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade63(t, 0.05, tPr, d); quote63(c, 'SON MARI', 'SE PRENAIT POUR UN DIEU', a1, 260, 70, 66, ramp(t, tDi - 0.5, 0.3)); seriesTag63(c, a1);
      const a2 = fade63(t, tPr - 0.3, tFa, d); topShade(c, a2 * 1.9); seriesTag63(c, a2); arabic(c, 'أنا ربكم الأعلى', 260, a2 * ramp(t, tSe - 0.6, 0.3), 100);
      bigWord27(c, '« JE SUIS VOTRE SEIGNEUR,', 380, a2 * ramp(t, tSe - 0.4, 0.3), 54); bigWord27(c, 'LE TRÈS-HAUT »', 460, a2 * ramp(t, tTr - 0.4, 0.3), 70, '#f6c453');
      caption(c, 'An-Nazi\'at, verset 24', 530, a2 * ramp(t, tTr + 0.4, 0.3), 30);
      const a3 = fade63(t, tFa - 0.3, null, d); topShade(c, a3 * 1.9); seriesTag63(c, a3); bigWord27(c, 'IL FAISAIT TUER', 280, a3, 66);
      bigWord27(c, 'LES NOUVEAU-NÉS', 370, a3 * ramp(t, tNo - 0.4, 0.3), 74, '#f6c453'); caption(c, 'des fils d\'Israël · Al-Qasas, verset 4', 440, a3 * ramp(t, tIs - 0.3, 0.3), 32);
      caption(c, 'et toute l\'Égypte tremblait devant lui', 500, a3 * ramp(t, tTm - 0.5, 0.3), 34);
      stages63(c, 1, ramp(t, tEg - 0.4, 0.4) * (1 - seg(t, d - 0.4, d)));
    },
  },
  // 4. one day the Nile brought a chest to the palace, with a baby inside; (exegetes) Pharaoh wanted to kill him; she said: « a joy of the eye for me
  //    and for you; do not kill him! » (Al-Qasas 9). It was Moussa
  baby: {
    grade: 'rgba(250,222,182,0.05)',
    draw(c, t, d) {
      const tNi = at('baby', 'nil', 0, 1.0), tCf = at('baby', 'coffre', 0, 2.8), tBe = at('baby', 'bebe', 0, 3.6), tSe = at('baby', 'selon', 0, 5.0), tTu = at('baby', 'tuer', 0, 7.0),
        tMa = at('baby', 'mais', 0, 7.6), tJo = at('baby', 'joie', 0, 9.0), tTi = at('baby', 'tiens', 0, 10.4), tNe = at('baby', 'ne', 0, 11.0), tTz = at('baby', 'tuez', 0, 11.6),
        tCe = at('baby', 'ce', 0, 12.6), tMo = at('baby', 'moussa', 0, 13.8), tPx = at('baby', 'paix', 0, 14.4);
      shots(c, t, [
        [0, (cc, q) => landing42(cc, t, { sky: 'gold', sunA: 0.8, z: lerp(1.0, 1.04, ease(seg(q, 0, tCf))), cy: 1300, chests: [{ x: lerp(-120, 540, easeOut(seg(q, 0, tCf + 0.6))), y: 1680, lid: 0.22, glow: 1 }],
          items: push => push(1414, () => who63(cc, ASIYA63, { x: 800, y: 1372, h: hL42(1372), dir: -1, T: t + 1, light: 1, reach: 0.4 * ramp(q, tCf - 0.6, 0.5) })) })],
        [tCf - 0.3, (cc, q) => landing42(cc, t, { sky: 'gold', sunA: 0.8, z: lerp(2.5, 2.6, ease(seg(q, 0, tSe - tCf))), cx: 600, cy: 1415, chests: [{ x: 550, y: 1498, onStep: true, lid: ease(seg(q, 0.2, tBe - tCf + 0.4)), glow: 1 }],
          items: push => push(1499, () => who63(cc, ASIYA63, { x: 690, y: 1498, h: hL42(1498), pose: 'kneel', dir: -1, T: t + 1, light: 1.05, reach: 0.55 * ramp(q, 0, 0.5) })),
          post: c2 => sparkle(c2, t, 540, 1330, 8, 90, SEED63 + 21, 0.5 * ramp(q, tBe - tCf, 0.6)) })],
        [tSe - 0.3, (cc, q) => hall63(cc, t, { z: lerp(1.6, 1.68, ease(seg(q, 0, tMa - tSe))), cx: 720, cy: 1260, phStand: true, point: 0.9 * ramp(q, tTu - tSe - 0.6, 0.5), tint: `rgba(120,20,10,${0.12 * ramp(q, tTu - tSe - 0.6, 0.6)})` })],
        [tMa - 0.3, (cc, q) => hall63(cc, t, { z: lerp(1.12, 1.18, ease(seg(q, 0, d - tMa))), cx: 560, cy: 1180, guards: true,
          people: c2 => asiyaH63(c2, t, { x: 470, y: 1612, h: 410, dir: 1, baby: 0.9, reach: 0 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade63(t, 0.05, tSe, d); quote63(c, 'LE NIL APPORTA AU PALAIS', 'UN COFFRE', a1, 260, 56, 84, ramp(t, tCf - 0.5, 0.3)); seriesTag63(c, a1);
      caption(c, 'avec un bébé à l\'intérieur', 470, a1 * ramp(t, tBe - 0.3, 0.3), 36);
      const a2 = fade63(t, tSe - 0.3, tMa, d); topShade(c, a2 * 1.9); seriesTag63(c, a2); caption(c, 'selon les exégètes', 260, a2, 34);
      bigWord27(c, 'PHARAON VOULUT LE TUER', 350, a2 * ramp(t, tTu - 0.6, 0.3), 58, '#f6c453');
      const a3 = fade63(t, tMa - 0.3, null, d); topShade(c, a3 * 1.9); seriesTag63(c, a3); arabic(c, 'قرت عين لي ولك', 250, a3 * ramp(t, tJo - 0.6, 0.3), 92);
      bigWord27(c, '« LA JOIE DE MES YEUX', 360, a3 * ramp(t, tJo - 0.4, 0.3), 56); bigWord27(c, 'ET DES TIENS.', 430, a3 * ramp(t, tTi - 0.4, 0.3), 56);
      bigWord27(c, 'NE LE TUEZ PAS ! »', 520, a3 * ramp(t, tTz - 0.5, 0.3), 70, '#f6c453'); caption(c, 'Al-Qasas, verset 9', 590, a3 * ramp(t, tTz + 0.3, 0.3) * (1 - ramp(t, tCe - 0.3, 0.3)), 30);
      caption(c, 'c\'était Moussa, paix sur lui', 590, a3 * ramp(t, tMo - 0.4, 0.3), 36);
      stages63(c, 1 + ramp(t, tBe - 0.3, 0.6), ramp(t, 0.1, 0.4) * (1 - seg(t, d - 0.4, d)));
    },
  },
  // 5. years later Moussa came back with the message of Allah; (exegetes) when the magicians believed, Asiya believed too… in secret, inside the palace
  faith: {
    grade: 'rgba(225,230,250,0.05)',
    draw(c, t, d) {
      const tAn = at('faith', 'annees', 0, 0.8), tMo = at('faith', 'moussa', 0, 1.8), tMe = at('faith', 'message', 0, 2.8), tSe = at('faith', 'selon', 0, 4.0), tMg = at('faith', 'magiciens', 0, 5.4),
        tCr = at('faith', 'crurent', 0, 6.0), tAs = at('faith', 'asiya', 0, 7.0), tAu = at('faith', 'aussi', 0, 7.8), tSc = at('faith', 'secret', 0, 8.6), tCo = at('faith', 'cœur', 0, 9.4), tPa = at('faith', 'palais', 0, 10.4);
      shots(c, t, [
        [0, (cc, q) => arena63(cc, t, { z: lerp(1.0, 1.04, ease(seg(q, 0, tSe))), cy: 1250, bow: 0 })],
        [tSe - 0.3, (cc, q) => arena63(cc, t, { z: lerp(1.9, 1.95, ease(seg(q, 0, tAs - tSe))), cx: 830, cy: 1400, crowd: false, bow: ease(seg(q, tCr - tSe - 0.8, tCr - tSe + 1.0)) })],
        [tAs - 0.3, (cc, q) => court63(cc, t, { night: 1, moon: { x: 760, y: 420 }, z: lerp(1.3, 1.38, ease(seg(q, 0, d - tAs))), cy: 1080, lamp: { x: 620, y: 1336 },
          items: asiyaAt63(cc, t, { x: 520, y: 1330, pose: 'kneel', dua: true, dir: 1, light: 0.85, glow: 0.3 * ramp(q, tSc - tAs - 0.3, 0.8) }), fg: true })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade63(t, 0.05, tSe, d); quote63(c, 'DES ANNÉES PLUS TARD,', 'MOUSSA REVINT', a1, 260, 62, 84, ramp(t, tMo - 0.4, 0.3)); seriesTag63(c, a1);
      caption(c, 'avec le message d\'Allah · paix sur lui', 470, a1 * ramp(t, tMe - 0.3, 0.3), 34);
      const a2 = fade63(t, tSe - 0.3, tAs, d); topShade(c, a2 * 1.9); seriesTag63(c, a2); caption(c, 'selon les exégètes', 260, a2, 34);
      bigWord27(c, 'LES MAGICIENS CRURENT', 350, a2 * ramp(t, tCr - 0.6, 0.3), 62, '#f6c453');
      const a3 = fade63(t, tAs - 0.3, null, d); quote63(c, 'ASIYA CRUT AUSSI…', 'EN SECRET', a3, 260, 70, 92, ramp(t, tSc - 0.5, 0.3)); seriesTag63(c, a3);
      caption(c, 'au cœur même du palais', 470, a3 * ramp(t, tCo - 0.3, 0.3), 36);
      stages63(c, 2 + ramp(t, tAs - 0.2, 0.6), ramp(t, 0.1, 0.4) * (1 - seg(t, d - 0.4, d)));
    },
  },
  // 6. Pharaoh found out; (narrations) he ordered her to deny her Lord; she refused: she had chosen Allah. So he had her punished under the burning sun
  refuse: {
    grade: 'rgba(250,215,190,0.05)',
    draw(c, t, d) {
      const tAp = at('refuse', 'l\'apprit', 0, 1.0), tSe = at('refuse', 'selon', 0, 1.8), tOr = at('refuse', 'ordonna', 0, 3.2), tRe = at('refuse', 'renier', 0, 4.0), tRf = at('refuse', 'refusa', 0, 5.4),
        tCh = at('refuse', 'choisi', 0, 6.8), tAl = at('refuse', 'alors', 0, 7.8), tPu = at('refuse', 'punir', 0, 8.6), tSo = at('refuse', 'soleil', 0, 9.6), tBr = at('refuse', 'brulant', 0, 10.2);
      shots(c, t, [
        [0, (cc, q) => hall63(cc, t, { z: lerp(1.12, 1.18, ease(seg(q, 0, tRf))), cx: 560, cy: 1180, guards: true, phStand: true, point: 0.9 * ramp(q, tOr - 0.5, 0.5),
          tint: `rgba(120,20,10,${0.1 * ramp(q, tOr - 0.5, 0.6)})`, people: c2 => asiyaH63(c2, t, { x: 420, y: 1612, h: 410, dir: 1, reach: 0 }) })],
        [tRf - 0.3, (cc, q) => hall63(cc, t, { z: lerp(1.75, 1.82, ease(seg(q, 0, tAl - tRf))), cx: 470, cy: 1330, guards: false, phStand: true, point: 0.9,
          people: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 420, 1440, 300, '#ffe6b0', 0.16 * ramp(q, tCh - tRf - 0.4, 0.8)); c2.restore(); asiyaH63(c2, t, { x: 420, y: 1612, h: 410, dir: 1, reach: 0 }); } })],
        [tAl - 0.3, (cc, q) => court63(cc, t, NX63(HERO63, { z: lerp(0.98, 1.06, ease(seg(q, 0, d - tAl))), cy: 1000, heat: 0.4 + 0.5 * ramp(q, tSo - tAl - 0.4, 1.0), guards: true,
          items: asiyaAt63(cc, t, { x: 540, y: 1330, pose: 'kneel', dir: 1, light: 1.05 }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade63(t, 0.05, tRf, d); quote63(c, 'MAIS PHARAON L\'APPRIT', 'RENIE TON SEIGNEUR !', a1, 260, 60, 70, ramp(t, tRe - 0.4, 0.3)); seriesTag63(c, a1);
      caption(c, 'selon les récits, il lui ordonna de renier Allah', 470, a1 * ramp(t, tOr - 0.3, 0.3), 32);
      const a2 = fade63(t, tRf - 0.3, tAl, d); quote63(c, 'ELLE REFUSA.', 'ELLE AVAIT CHOISI ALLAH', a2, 260, 92, 66, ramp(t, tCh - 0.5, 0.3)); seriesTag63(c, a2);
      const a3 = fade63(t, tAl - 0.3, null, d); quote63(c, 'ALORS IL LA FIT PUNIR', 'SOUS LE SOLEIL BRÛLANT', a3, 260, 62, 64, ramp(t, tSo - 0.5, 0.3)); seriesTag63(c, a3);
      stages63(c, 3 + ramp(t, tPu - 0.2, 0.6), ramp(t, 0.1, 0.4) * (1 - seg(t, d - 0.4, d)));
    },
  },
  // 7. alone, she raised her hands: « My Lord, build for me near You a house in Paradise, save me from Pharaoh and his deeds, and save me from the
  //    wrongdoing people » (At-Tahrim 11)
  dua: {
    grade: 'rgba(255,240,215,0.05)',
    draw(c, t, d) {
      const tSl = at('dua', 'seule', 0, 0.4), tLe = at('dua', 'leva', 0, 1.0), tMn = at('dua', 'mains', 0, 1.6), tSg = at('dua', 'seigneur', 0, 2.4), tBa = at('dua', 'batismoi', 0, 3.2),
        tAu = at('dua', 'aupres', 0, 4.0), tMa = at('dua', 'maison', 0, 5.2), tPa = at('dua', 'paradis', 0, 6.0), tSv = at('dua', 'sauvemoi', 0, 6.8), tPh = at('dua', 'pharaon', 0, 7.6),
        tS2 = at('dua', 'sauvemoi', 1, 9.0), tPe = at('dua', 'peuple', 0, 9.8), tIn = at('dua', 'injuste', 0, 10.4);
      const arm = ease(seg(t, tLe - 0.2, tMn + 0.2)), duaOn = t > tMn + 0.1, hk = 0.6 * ramp(t, tPa - 0.3, 1.2);
      const her = cc => asiyaAt63(cc, t, duaOn ? { x: 540, y: 1330, pose: 'kneel', dua: true, dir: 1, light: 1.05, glow: 0.2 * hk } : { x: 540, y: 1330, pose: 'kneel', dir: 1, light: 1.05, armUp: 0 });
      shots(c, t, [
        [0, (cc, q) => court63(cc, t, NX63(HERO63, { z: lerp(1.25, 1.4, ease(seg(q, 0, tSg))), cy: lerp(1060, 1100, ease(seg(q, 0, tSg))), items: her(cc), fg: true, house: { x: 540, y: 770, s: 0.95, k: hk } }))],
        [tSg - 0.3, (cc, q) => court63(cc, t, NX63(HERO63, { z: lerp(1.5, 1.6, ease(seg(q, 0, d - tSg))), cy: lerp(1110, 1080, ease(seg(q, 0, d - tSg))), items: her(cc), fg: true, house: { x: 540, y: 770, s: 0.95, k: hk } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade63(t, 0.05, tSg, d); quote63(c, 'SEULE,', 'ELLE LEVA LES MAINS', a1, 260, 92, 70, ramp(t, tLe - 0.4, 0.3)); seriesTag63(c, a1);
      const a2 = fade63(t, tSg - 0.3, null, d); shade63(c, a2, 860); seriesTag63(c, a2);
      dua63(c, a2, 250, { size: 70, ks: [ramp(t, tSg - 0.3, 0.3), ramp(t, tBa - 0.3, 0.3), ramp(t, tBa, 0.3), ramp(t, tAu - 0.3, 0.3), ramp(t, tMa - 0.3, 0.3), ramp(t, tPa - 0.4, 0.3), ramp(t, tPa - 0.2, 0.3)] });
      bigWord27(c, '« SEIGNEUR, BÂTIS-MOI,', 360, a2 * ramp(t, tBa - 0.4, 0.3), 52); bigWord27(c, 'AUPRÈS DE TOI,', 430, a2 * ramp(t, tAu - 0.4, 0.3), 56, '#f6c453');
      bigWord27(c, 'UNE MAISON AU PARADIS', 500, a2 * ramp(t, tMa - 0.4, 0.3), 54);
      caption(c, 'sauve-moi de Pharaon et de ses œuvres', 570, a2 * ramp(t, tSv - 0.3, 0.3), 34); caption(c, 'et sauve-moi du peuple injuste »', 620, a2 * ramp(t, tS2 - 0.3, 0.3), 34);
      caption(c, 'At-Tahrim, verset 11', 680, a2 * ramp(t, tIn + 0.3, 0.3), 28);
    },
  },
  // 8. the promise kept: before saying « house », she said « near You »; (scholars) she wanted to be close to Allah before the house itself
  word: {
    grade: 'rgba(255,240,215,0.05)',
    draw(c, t, d) {
      const tRe = at('word', 'remarque', 0, 0.6), tAv = at('word', 'avant', 0, 1.2), tMa = at('word', 'maison', 0, 2.2), tAu = at('word', 'aupres', 0, 3.8), tSe = at('word', 'selon', 0, 5.0),
        tVo = at('word', 'voulu', 0, 6.4), tPr = at('word', 'proche', 0, 7.2), tAl = at('word', 'd\'allah', 0, 7.8), tMe = at('word', 'meme', 0, 8.6), tM2 = at('word', 'maison', 1, 9.0);
      card59(c, bc => court63(bc, t, NX63(HERO63, { z: 1.45, cy: 1080, items: asiyaAt63(bc, t, { x: 540, y: 1330, pose: 'kneel', dua: true, dir: 1, glow: 0.3 }), house: { x: 540, y: 770, s: 0.95, k: 0.7 } })), 1);
      c.setTransform(1, 0, 0, 1, 0, 0);
      seriesTag63(c, 1 - seg(t, d - 0.4, d)); const a = 1 - seg(t, d - 0.4, d);
      bigWord27(c, 'TU AS REMARQUÉ ?', 260, a * ramp(t, 0.1, 0.3), 70, '#f6c453');
      const hl = ramp(t, tAu - 0.4, 0.6);
      dua63(c, a * ramp(t, 0.2, 0.4), 540, { size: 84, hl });
      duaFr63(c, a, 740, ramp(t, tAu - 0.4, 0.5), ramp(t, tMa - 0.3, 0.5) * 0.4 + 0.6 * ramp(t, tAu + 0.3, 0.6));
      caption(c, 'avant « une maison », elle a dit « auprès de Toi »', 820, a * ramp(t, tAu + 0.2, 0.3), 32);
      caption(c, 'selon les savants', 960, a * ramp(t, tSe - 0.2, 0.3), 34);
      bigWord27(c, 'ÊTRE PROCHE D\'ALLAH…', 1050, a * ramp(t, tPr - 0.5, 0.3), 62, '#f6c453'); bigWord27(c, 'AVANT MÊME LA MAISON', 1140, a * ramp(t, tMe - 0.5, 0.3), 56);
    },
  },
  // 9. EMOTIONAL PEAK — (narrations, Ibn Kathir) Allah showed her her house in Paradise… and, in the middle of the suffering, she smiled.
  //    « And Allah has set forth as an example, for those who believe, the wife of Pharaoh » (At-Tahrim 11)
  vision: {
    grade: 'rgba(255,240,220,0.05)',
    draw(c, t, d) {
      const tSe = at('vision', 'selon', 0, 0.3), tMo = at('vision', 'montra', 0, 1.6), tMa = at('vision', 'maison', 0, 2.6), tPa = at('vision', 'paradis', 0, 3.4), tMi = at('vision', 'milieu', 0, 4.6),
        tSf = at('vision', 'souffrance', 0, 5.4), tSo = at('vision', 'sourit', 0, 6.4), tEt = at('vision', 'et', 1, 7.2), tEx = at('vision', 'exemple', 0, 8.6), tCr = at('vision', 'croient', 0, 9.8), tFe = at('vision', 'femme', 0, 10.6);
      const op = ramp(t, tMo - 0.3, 1.4), smile = ramp(t, tSo - 0.3, 0.9);
      const her = cc => asiyaAt63(cc, t, { x: 540, y: 1330, pose: 'kneel', dua: true, dir: 1, light: 1.05 + 0.1 * smile, glow: 0.35 + 0.55 * smile, shade: ramp(t, tMi - 0.4, 1.2) });
      shots(c, t, [
        [0, (cc, q) => court63(cc, t, NX63(HERO63, { z: lerp(1.0, 0.94, ease(seg(q, 0, tMi))), cy: lerp(960, 930, ease(seg(q, 0, tMi))), heat: 0.6 * (1 - 0.6 * op), items: her(cc),
          house: { x: 540, y: 770, s: lerp(0.95, 1.1, op), k: 0.7 + 0.3 * op, open: op }, light: { x: 540, k: 0.6 * op } }))],
        [tMi - 0.3, (cc, q) => court63(cc, t, NX63(HERO63, { z: lerp(1.75, 1.85, ease(seg(q, 0, tEt - tMi))), cy: 1180, heat: 0.25, items: her(cc), house: { x: 540, y: 770, s: 1.1, k: 1, open: 1 }, light: { x: 540, k: 0.7 } }))],
        [tEt - 0.3, (cc, q) => court63(cc, t, NX63(HERO63, { z: lerp(1.0, 1.08, ease(seg(q, 0, d - tEt))), cy: 990, sky: 'noon', to: 'gold', k: 0.35, heat: 0.15, sunA: 0.5, items: her(cc), house: { x: 540, y: 770, s: 1.1, k: 1, open: 1 }, light: { x: 540, k: 0.6 }, fg: true }))],
      ]);
      flashW(c, 0.1 * Math.sin(Math.PI * seg(t, tMo - 0.4, tMo + 0.6)));
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade63(t, 0.05, tMi, d); topShade(c, a1 * 1.9); seriesTag63(c, a1); caption(c, 'selon les récits', 250, a1, 34);
      bigWord27(c, 'ALLAH LUI MONTRA', 330, a1 * ramp(t, tMo - 0.4, 0.3), 62); bigWord27(c, 'SA MAISON AU PARADIS', 410, a1 * ramp(t, tMa - 0.4, 0.3), 62, '#f6c453');
      const a2 = fade63(t, tMi - 0.3, tEt, d); quote63(c, 'AU MILIEU DE LA SOUFFRANCE…', 'ELLE SOURIT', a2, 260, 52, 96, ramp(t, tSo - 0.5, 0.3)); seriesTag63(c, a2);
      caption(c, 'rapporté par Ibn Kathir, dans son tafsir', 470, a2 * ramp(t, tSo + 0.4, 0.3), 30);
      const a3 = fade63(t, tEt - 0.3, null, d); topShade(c, a3 * 1.9); seriesTag63(c, a3); arabic(c, 'وضرب الله مثلا للذين آمنوا امرأت فرعون', 240, a3, 54);
      bigWord27(c, '« ALLAH A CITÉ EN EXEMPLE,', 330, a3 * ramp(t, tEx - 0.6, 0.3), 46); bigWord27(c, 'POUR CEUX QUI CROIENT,', 395, a3 * ramp(t, tCr - 0.5, 0.3), 46);
      bigWord27(c, 'LA FEMME DE PHARAON »', 470, a3 * ramp(t, tFe - 0.4, 0.3), 60, '#f6c453');
      stages63(c, 4 + ramp(t, tMa - 0.2, 0.6), ramp(t, 0.1, 0.4) * (1 - seg(t, d - 0.4, d)));
    },
  },
  // 10. the question to the viewer: how many women reached perfection, according to the Prophet ﷺ? One? Two? Four? → two: Maryam and Asiya (Bukhari 3411)
  question: {
    grade: 'rgba(240,232,255,0.04)',
    draw(c, t, d) {
      const tAv = at('question', 'avis', 0, 0.4), tCo = at('question', 'combien', 0, 1.0), tPf = at('question', 'perfection', 0, 3.0), tPr = at('question', 'prophete', 0, 4.0), tUn = at('question', 'une', 0, 7.0),
        tDe = at('question', 'deux', 0, 7.6), tQu = at('question', 'quatre', 0, 8.2), tIl = at('question', 'il', 0, 9.0), tCi = at('question', 'cite', 0, 9.6), tD2 = at('question', 'deux', 1, 10.2), tMy = at('question', 'maryam', 0, 10.8), tAs = at('question', 'asiya', 0, 11.6);
      blurLayer(c, 9, bc => hero63(bc, t, { z: 1.1, cy: 990 }), 2);
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = 'rgba(8,8,20,0.32)'; c.fillRect(0, 0, W, H);
      const a1 = fade63(t, 0.1, tIl, d); quote63(c, 'À TON AVIS…', 'COMBIEN DE FEMMES', a1, 260, 84, 70, ramp(t, tCo - 0.3, 0.3)); seriesTag63(c, a1);
      bigWord27(c, 'ONT ATTEINT LA PERFECTION ?', 470, a1 * ramp(t, tPf - 0.5, 0.3), 50); caption(c, 'selon le Prophète, paix et bénédictions sur lui', 540, a1 * ramp(t, tPr - 0.3, 0.3), 30);
      caption(c, 'réponds en commentaire', 620, a1 * ramp(t, tPr + 1.2, 0.3), 34);
      guess63(c, [ramp(t, tUn - 0.3, 0.25), ramp(t, tDe - 0.3, 0.25), ramp(t, tQu - 0.3, 0.25)], a1, 740);
      const a2 = fade63(t, tIl - 0.3, null, d); topShade(c, a2 * 1.9); seriesTag63(c, a2);
      bigWord27(c, 'IL EN A CITÉ DEUX', 300, a2 * ramp(t, tD2 - 0.5, 0.3), 78, '#f6c453');
      names63(c, ramp(t, tMy - 0.4, 0.5), ramp(t, tAs - 0.4, 0.5), a2, 560);
      caption(c, 'Sahih al-Bukhari 3411 · Sahih Muslim 2431', 860, a2 * ramp(t, tAs + 0.4, 0.3), 28);
    },
  },
  // 11. the lesson: she had a palace on earth, and she chose a house near Allah. When everything holds you back, choose Allah first
  lesson: {
    grade: 'rgba(255,240,215,0.05)',
    draw(c, t, d) {
      const tPl = at('lesson', 'palais', 0, 0.8), tTe = at('lesson', 'terre', 0, 1.6), tCh = at('lesson', 'choisi', 0, 2.6), tMa = at('lesson', 'maison', 0, 3.6), tQu = at('lesson', 'quand', 0, 5.0),
        tRt = at('lesson', 'retient', 0, 6.0), tAb = at('lesson', 'd\'abord', 0, 7.0), tLe = at('lesson', 'reste', 0, 8.0), tCg = at('lesson', 'charge', 0, 8.8);
      shots(c, t, [
        [0, (cc, q) => court63(cc, t, { sky: 'gold', sunA: 0.8, sunX: 250, sunY: 640, z: lerp(1.0, 1.06, ease(seg(q, 0, tCh))), cy: 1000, haze: '#f6dcc0',
          items: all63(maids63(cc, t), push => { push(1150, () => vessel63(cc, 380, 1150, hC63(1150) / 300 * 1.1)); push(1160, () => vessel63(cc, 700, 1160, hC63(1160) / 300 * 1.1)); }, asiyaAt63(cc, t, { x: 540, y: 1300 })), fg: true })],
        [tCh - 0.3, (cc, q) => hero63(cc, t, { z: lerp(1.05, 1.12, ease(seg(q, 0, tQu - tCh))), cy: 990 })],
        [tQu - 0.4, (cc, q) => hero63(cc, t, { z: lerp(1.2, 1.28, ease(seg(q, 0, d - tQu))), cy: 1020 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade63(t, 0.05, tQu, d); quote63(c, 'UN PALAIS SUR TERRE…', 'ELLE A CHOISI ALLAH', a1, 260, 70, 70, ramp(t, tCh - 0.4, 0.3)); seriesTag63(c, a1);
      caption(c, 'une maison auprès de Lui', 470, a1 * ramp(t, tMa - 0.4, 0.3), 38);
      const a2 = fade63(t, tQu - 0.4, null, d); shade63(c, a2, 780); seriesTag63(c, a2);
      caption(c, 'quand tout te retient…', 260, a2 * ramp(t, tRt - 0.5, 0.3), 40);
      bigWord27(c, 'CHOISIS D\'ABORD ALLAH.', 360, a2 * ramp(t, tAb - 0.6, 0.3), 74, '#f6c453'); bigWord27(c, 'LE RESTE, IL S\'EN CHARGE.', 450, a2 * ramp(t, tLe - 0.3, 0.3), 54);
    },
  },
  cta: {
    grade: 'rgba(255,240,215,0.05)',
    draw(c, t, d) {
      hero63(c, 60 + t, { z: lerp(1.28, 1.2, seg(t, 0, d)), cy: 1020 });
      c.fillStyle = 'rgba(8,6,14,0.34)'; c.fillRect(0, 0, W, H);
      ctaText63(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(255,240,215,0.05)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero63(c, 60 + cd + t, { z: lerp(1.2, 1.18, seg(t, 0, d - 0.8)), cy: lerp(1020, 1010, seg(t, 0, d - 0.8)), houseK: lerp(1, 0.35, seg(t, d - 2.0, d - 0.8)) }); }
      else hero63(c, 0, { z: 1.18, cy: 1010, houseK: 0.35 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(8,6,14,${0.34 * k})`; c.fillRect(0, 0, W, H);
      ctaText63(c, k);
      flashW(c, 0.18 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts63(c, 1, 0); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero63(c, 3.0, { z: 1.41, cy: 1040, sunA: 0 });
      const g = c.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, 'rgba(8,6,14,0.85)'); g.addColorStop(1, 'rgba(8,6,14,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 560);
      seriesTag63(c, 1);
      arabic(c, 'رب ابن لي عندك بيتا في الجنة', 220, 1, 66);
      textGlow(c, 'Elle vivait chez Pharaon…', W / 2, 320, 'italic 500 58px Lora', '#fff6e0', 1, '#000', 22);
      textGlow(c, 'et elle a demandé une maison au Paradis', W / 2, 390, 'italic 500 42px Lora', '#fff6e0', 1, '#000', 22);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(8,6,14,0)'); g2.addColorStop(1, 'rgba(8,6,14,0.88)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      textS(c, 'ASIYA', 1690, 1, '700 120px Lora', 120, '#f6c453', 22);
      textGlow(c, 'la femme de Pharaon · sourate At-Tahrim, verset 11', W / 2, 1790, 'italic 500 36px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
