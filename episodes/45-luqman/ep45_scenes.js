
// ---------- episode 45 scenes
const SCENES = {
  // 1. HOOK — a father gave his son a few counsels… and Allah kept them in the Qur'an, word for word, forever (Luqman 13-19)
  hook: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const tFi = at('hook', 'fils', 0, 2.4), tAl = at('hook', 'allah', 0, 3.4), tCo = at('hook', 'coran', 0, 5.0), tTo = at('hook', 'toujours', 0, 7.0);
      shots(c, t, [
        [0, (cc, q) => hero45(cc, t, { z: lerp(2.4, 2.5, ease(seg(q, 0, tAl))), cy: lerp(1250, 1240, ease(seg(q, 0, tAl))) })],
        [tAl - 0.3, (cc, q) => vale45(cc, t, { z: lerp(1.05, 1.0, ease(seg(q, 0, d - tAl))), cy: 1150, glowPair: ramp(q, 0.3, 0.8) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts45(c, 1 - ramp(t, tAl - 0.5, 0.25));
      const a2 = ramp(t, tAl - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); seriesTag45(c, a2);
      quote45(c, '…ET ALLAH LES A GARDÉS', 'DANS LE CORAN', a2, 260, 70, 96, ramp(t, tCo - 0.5, 0.3));
      caption(c, 'mot pour mot, pour toujours — sourate Luqman, versets 13 à 19', 480, a2 * ramp(t, tTo - 0.6, 0.3), 28);
    },
  },
  // 2. sura Luqman; the open loop: a tiny mustard seed hidden deep in a rock
  promise: {
    grade: 'rgba(240,215,175,0.05)',
    draw(c, t, d) {
      const tLu = at('promise', 'luqman', 0, 2.0), tSo = at('promise', 'sourate', 0, 2.8), tGr = at('promise', 'grain', 0, 6.4), tMo = at('promise', 'moutarde', 0, 7.0), tRo = at('promise', 'rocher', 0, 9.0);
      shots(c, t, [
        [0, (cc, q) => vale45(cc, t, { sky: 'day', sunA: 0.4, z: lerp(1.15, 1.1, ease(seg(q, 0, tGr))), cy: 1180 })],
        [tGr - 0.3, (cc, q) => seed45(cc, t, { where: 'rock', open: 0.12 + 0.04 * Math.sin(t * 2), k: 0.6, z: lerp(1.0, 1.06, seg(q, 0, d - tGr)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tGr - 0.4, 0.25)); topShade(c, a0 * 1.4); arabic(c, 'لقمان', 250, a0, 150); seriesTag45(c, a0);
      bigWord27(c, 'SOURATE LUQMAN', 400, a0 * ramp(t, tSo - 0.4, 0.3), 80, '#f6c453'); caption(c, 'la sourate qui porte son nom', 470, a0 * ramp(t, tSo, 0.3), 34);
      const a1 = ramp(t, tGr - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quote45(c, 'UN TOUT PETIT GRAIN DE MOUTARDE…', 'CACHÉ AU FOND D\'UN ROCHER', a1, 260, 52, 64, ramp(t, tRo - 0.6, 0.3));
    },
  },
  // 3. not a prophet for most scholars; a simple man, a shepherd (reports); « We gave Luqman wisdom » (Luqman 12)
  who: {
    grade: 'rgba(245,220,180,0.05)',
    draw(c, t, d) {
      const tPr = at('who', 'prophete', 0, 2.6), tRe = at('who', 'recits', 0, 4.0), tBe = at('who', 'berger', 0, 6.0), tPa = at('who', 'parlait', 0, 7.0), tAl = at('who', 'allah', 0, 10.4), tSa = at('who', 'sagesse', 0, 12.8);
      const herd = (cc, q) => c2 => { const dist = Math.min(q * 40, 120); fig(c2, LUQ45, { x: 1000 + dist, y: 1430, h: hY38(1430), dir: 1, t, light: 1, wind: 0.4, ink: 0.7, staff: true, walk: dist < 120 ? stepOf(dist, hY38(1430)) : null }); };
      shots(c, t, [
        [0, (cc, q) => vale45(cc, t, { sky: 'day', sunA: 0.4, pair: false, z: lerp(1.4, 1.45, ease(seg(q, 0, tAl))), cx: 960, cy: 1300, extra: herd(cc, q) })],
        [tAl - 0.3, (cc, q) => hero45(cc, t, { z: lerp(2.0, 2.1, ease(seg(q, 0, d - tAl))), glowPair: ramp(q, tSa - tAl - 0.5, 0.8), post: c2 => sparkle(c2, t, 540, 700, 10, 300, 4541, 0.45 * ramp(q, tSa - tAl - 0.3, 0.6)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAl - 0.4, 0.25)); quote45(c, 'PAS UN PROPHÈTE,', 'UN SAGE', a1, 260, 76, 96, ramp(t, tBe - 0.8, 0.3));
      caption(c, 'selon la plupart des savants ; un berger, selon les récits', 470, a1 * ramp(t, tRe - 0.3, 0.3), 30);
      const a2 = ramp(t, tAl - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); arabic(c, 'ولقد آتينا لقمان الحكمة', 240, a2, 96);
      bigWord27(c, '« NOUS AVONS DONNÉ À LUQMAN', 365, a2, 58); bigWord27(c, 'LA SAGESSE »', 445, a2 * ramp(t, tSa - 0.5, 0.3), 92, '#f6c453'); caption(c, 'Luqman, verset 12', 510, a2, 28);
    },
  },
  // 4. counsel 1: « O my son, do not associate anything with Allah: association is an enormous injustice » (Luqman 13)
  first: {
    grade: 'rgba(220,215,235,0.06)',
    draw(c, t, d) {
      const tDo = at('first', 'douceur', 0, 2.4), tFi = at('first', 'fils', 0, 3.4), tAs = at('first', 'associe', 0, 4.4), tIn = at('first', 'injustice', 0, 7.6), tCo = at('first', 'commence', 0, 9.6), tIm = at('first', 'important', 0, 10.6);
      shots(c, t, [
        [0, (cc, q) => hero45(cc, t, { sky: 'gold', to: 'dusk', k: 0.4, z: lerp(2.5, 2.6, ease(seg(q, 0, tAs))) })],
        [tAs - 0.3, (cc, q) => vale45(cc, t, { sky: 'night', night: 0.85, stars: 0.9, moon: 0.8, moonX: 760, moonY: 420, sunA: 0, z: lerp(1.9, 1.8, ease(seg(q, 0, d - tAs))), cx: 920, cy: 1180,
          pair: { lArm: 0.85 * ramp(q, 0.2, 0.5), lLight: 0.9, sLight: 0.85 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAs - 0.4, 0.25)); topShade(c, a1 * 1.5); bunayya45(c, a1 * ramp(t, tFi - 0.4, 0.3), 260, 130);
      bigWord27(c, 'IL DIT À SON FILS, AVEC DOUCEUR :', 400, a1, 54); bigWord27(c, '« Ô MON FILS… »', 480, a1 * ramp(t, tFi - 0.4, 0.3), 80, '#f6c453');
      const a2 = ramp(t, tAs - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); arabic(c, 'لا تشرك بالله إن الشرك لظلم عظيم', 240, a2, 74);
      bigWord27(c, '« N\'ASSOCIE RIEN À ALLAH,', 365, a2 * (1 - ramp(t, tCo - 0.5, 0.25)), 64); bigWord27(c, 'C\'EST UNE INJUSTICE ÉNORME »', 445, a2 * ramp(t, tIn - 0.6, 0.3) * (1 - ramp(t, tCo - 0.5, 0.25)), 58, '#f6c453');
      bigWord27(c, 'LE PLUS IMPORTANT', 405, a2 * ramp(t, tCo - 0.3, 0.3), 76, '#f6c453'); caption(c, 'Luqman, verset 13', 510, a2, 28);
      counsels45(c, ramp(t, tAs, 0.6), a2, 640);
    },
  },
  // 5. counsel 2 (Allah's words in the middle of the counsels): kindness to parents; « his mother carried him, weakness upon weakness… weaning in two years;
  //    be grateful to Me and to your parents » (Luqman 14)
  parents: {
    grade: 'rgba(250,220,185,0.05)',
    draw(c, t, d) {
      const tPa = at('parents', 'parents', 0, 2.4), tMe = at('parents', 'mere', 0, 3.4), tFa = at('parents', 'faiblesse', 0, 4.6), tAl = at('parents', 'allaite', 0, 6.4), tRe = at('parents', 'reconnaissant', 0, 9.0), tP2 = at('parents', 'parents', 1, 11.2);
      const camp = (s0) => (c2, y, s) => { const o = { x: 40, y: y + 2, h: 300 * s * 1.05, dir: 1, t, light: 1, wind: 0.2, ink: 0.6 }; fig(c2, WIFE45, o); babyIn42(c2, o, 0.5, 0, t); };
      shots(c, t, [
        [0, (cc, q) => vale45(cc, t, { sky: 'gold', sunA: 0.75, z: lerp(1.0, 1.04, ease(seg(q, 0, tMe))), cy: 1150 })],
        [tMe - 0.3, (cc, q) => vale45(cc, t, { sky: 'gold', sunA: 0.7, sunX: 420, sunY: 900, camp: true, campLamp: 0.4, campPeople: camp(), pair: false, z: lerp(2.6, 2.7, ease(seg(q, 0, tRe - tMe))), cx: -40, cy: 1180 })],
        [tRe - 0.3, (cc, q) => hero45(cc, t, { z: lerp(2.3, 2.4, ease(seg(q, 0, d - tRe))), pair: { lReach: 0.4, sReach: 0.5 * ramp(q, 0.3, 0.5) }, glowPair: ramp(q, 0.3, 0.8) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMe - 0.4, 0.25)); quote45(c, 'ALLAH AJOUTE :', 'SOIS BON ENVERS TES PARENTS', a1, 260, 76, 66, ramp(t, tPa - 0.6, 0.3)); caption(c, 'Luqman, verset 14', 470, a1, 28);
      const a2 = ramp(t, tMe - 0.3, 0.25) * (1 - ramp(t, tRe - 0.4, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'حملته أمه وهنا على وهن', 240, a2, 96);
      bigWord27(c, 'TA MÈRE T\'A PORTÉ,', 365, a2, 72); bigWord27(c, 'FAIBLESSE SUR FAIBLESSE', 445, a2 * ramp(t, tFa - 0.5, 0.3), 70, '#f6c453'); caption(c, 'et t\'a allaité pendant deux ans — Luqman, verset 14', 510, a2 * ramp(t, tAl - 0.3, 0.3), 28);
      const a3 = ramp(t, tRe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'أن اشكر لي ولوالديك', 240, a3, 104);
      bigWord27(c, '« SOIS RECONNAISSANT ENVERS MOI', 365, a3, 54); bigWord27(c, 'ET ENVERS TES PARENTS »', 445, a3 * ramp(t, tP2 - 0.6, 0.3), 70, '#f6c453');
      counsels45(c, 1 + ramp(t, tRe, 0.6), a3, 620);
    },
  },
  // 6. PEAK + promise kept — counsel 3: « even the weight of a mustard seed, in a rock, in the heavens or in the earth, Allah will bring it » (Luqman 16)
  grain: {
    grade: 'rgba(250,222,180,0.07)',
    draw(c, t, d) {
      const tFi = at('grain', 'fils', 0, 0.8), tGr = at('grain', 'grain', 0, 3.0), tRo = at('grain', 'rocher', 0, 5.0), tCi = at('grain', 'cieux', 0, 6.0), tTe = at('grain', 'terre', 0, 7.2), tVe = at('grain', 'venir', 0, 8.8), tEc = at('grain', 'echappe', 0, 10.4), tAc = at('grain', 'actes', 0, 12.4);
      shots(c, t, [
        [0, (cc, q) => hero45(cc, t, { z: lerp(2.6, 2.7, ease(seg(q, 0, tGr))), pair: { lReach: 0.7 } })],
        [tGr - 0.3, (cc, q) => seed45(cc, t, { where: 'rock', open: ease(seg(q, 0.2, tRo - tGr + 0.4)), k: 1, z: lerp(1.0, 1.08, seg(q, 0, tCi - tGr)) })],
        [tCi - 0.3, (cc, q) => seed45(cc, t, { where: 'sky', k: ramp(q, 0.1, 0.4), z: lerp(1.0, 1.06, seg(q, 0, tTe - tCi)) })],
        [tTe - 0.3, (cc, q) => seed45(cc, t, { where: 'earth', k: ramp(q, 0.1, 0.4), z: lerp(1.0, 1.06, seg(q, 0, tEc - tTe)) })],
        [tEc - 0.3, (cc, q) => vale45(cc, t, { sky: 'gold', sunA: 0.8, z: lerp(1.0, 1.04, ease(seg(q, 0, d - tEc))), cy: 1150, glowPair: 1, post: c2 => sparkle(c2, t, 760, 1050, 14, 360, 4551, 0.5 * ramp(q, 0.3, 0.6)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tEc - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'إنها إن تك مثقال حبة من خردل', 240, a1, 80);
      bigWord27(c, '« MÊME LE POIDS', 365, a1 * (1 - ramp(t, tRo - 0.5, 0.25)), 76); bigWord27(c, 'D\'UN GRAIN DE MOUTARDE…', 445, a1 * ramp(t, tGr - 0.5, 0.3) * (1 - ramp(t, tRo - 0.5, 0.25)), 66, '#f6c453');
      const w = tt => ramp(t, tt - 0.4, 0.25);
      bigWord27(c, 'AU FOND D\'UN ROCHER', 400, a1 * w(tRo) * (1 - w(tCi)), 76, '#f6c453'); bigWord27(c, 'DANS LES CIEUX', 400, a1 * w(tCi) * (1 - w(tTe)), 84, '#f6c453');
      bigWord27(c, 'OU DANS LA TERRE', 400, a1 * w(tTe) * (1 - w(tVe)), 80, '#f6c453'); bigWord27(c, 'ALLAH LE FERAIT VENIR »', 400, a1 * w(tVe), 72, '#f6c453'); arabic(c, 'يأت بها الله', 520, a1 * w(tVe), 90);
      const a2 = ramp(t, tEc - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote45(c, 'RIEN NE LUI ÉCHAPPE,', 'MÊME TON PLUS PETIT ACTE', a2, 260, 76, 64, ramp(t, tAc - 0.8, 0.3));
      caption(c, 'le grain promis — Luqman, verset 16', 470, a2, 30); counsels45(c, 2 + ramp(t, tEc, 0.6), a2, 640);
    },
  },
  // 7. counsel 4: « establish the prayer, enjoin good, forbid evil, and bear with patience what befalls you: that is of the resolve » (Luqman 17)
  prayer: {
    grade: 'rgba(250,215,190,0.05)',
    draw(c, t, d) {
      const tPr = at('prayer', 'priere', 0, 2.0), tBi = at('prayer', 'bien', 0, 3.4), tMa = at('prayer', 'mal', 0, 4.6), tPa = at('prayer', 'patience', 0, 6.0), tRe = at('prayer', 'resolution', 0, 8.6);
      shots(c, t, [
        [0, (cc, q) => vale45(cc, t, { sky: 'dawn', sunA: 0.7, sunX: 300, sunY: 980, z: lerp(2.3, 2.4, ease(seg(q, 0, tBi))), cx: 920, cy: 1240, pair: { lPose: 'stand', lDua: true, sPose: 'prostrate' } })],
        [tBi - 0.3, (cc, q) => vale45(cc, t, { sky: 'dawn', to: 'gold', k: 0.5, sunA: 0.75, sunX: 300, sunY: 970, z: lerp(1.15, 1.1, ease(seg(q, 0, d - tBi))), cy: 1180, pair: { lPose: 'stand', sPose: 'sit' } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tBi - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'يا بني أقم الصلاة', 240, a1, 110);
      bigWord27(c, '« Ô MON FILS,', 365, a1, 76); bigWord27(c, 'ACCOMPLIS LA PRIÈRE »', 445, a1 * ramp(t, tPr - 0.5, 0.3), 76, '#f6c453'); caption(c, 'Luqman, verset 17', 510, a1, 28);
      const a2 = ramp(t, tBi - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote45(c, 'ORDONNE LE BIEN, INTERDIS LE MAL,', 'ET ENDURE AVEC PATIENCE', a2, 260, 50, 70, ramp(t, tPa - 0.6, 0.3));
      caption(c, 'cela demande une vraie résolution', 470, a2 * ramp(t, tRe - 0.4, 0.3), 32); counsels45(c, 3 + ramp(t, tBi, 0.6), a2, 620);
    },
  },
  // 8. counsels 5-6: « do not turn your cheek away from people, nor walk on the earth with arrogance… be moderate in your pace and lower your voice:
  //    the most hideous of voices is the voice of the donkey » (Luqman 18-19)
  humble: {
    grade: 'rgba(250,220,185,0.05)',
    draw(c, t, d) {
      const tVi = at('humble', 'visage', 0, 1.6), tMa = at('humble', 'marche', 0, 3.4), tAr = at('humble', 'arrogance', 0, 5.0), tOr = at('humble', 'orgueilleux', 0, 6.6), tMo = at('humble', 'modeste', 0, 8.4),
        tVo = at('humble', 'voix', 0, 10.4), tLa = at('humble', 'laide', 0, 11.6), tAn = at('humble', 'ane', 0, 13.8);
      const walkers = (cc, q) => c2 => { const y = 1430, h = hY38(y), d1 = q * 55, d2 = q * 60;
        lean(c2, 1180 - d1, y, -0.09, () => fig(c2, RICH41, { x: 1180 - d1, y, h, dir: -1, t, light: 1, wind: 0.4, ink: 0.7, walk: stepOf(d1, h) * 0.8 }));
        fig(c2, SON45, { x: 640 + d2, y: y + 30, h: hY38(y + 30) * 0.92, dir: 1, t: t + 2, light: 1, wind: 0.4, ink: 0.7, walk: stepOf(d2, hY38(y + 30) * 0.92 * 0.82) }); };
      shots(c, t, [
        [0, (cc, q) => vale45(cc, t, { sky: 'day', sunA: 0.4, pair: false, z: lerp(1.9, 1.95, ease(seg(q, 0, tMo))), cx: 900, cy: 1340, extra: walkers(cc, q) })],
        [tMo - 0.3, (cc, q) => vale45(cc, t, { sky: 'day', sunA: 0.4, pair: false, z: lerp(2.3, 2.4, ease(seg(q, 0, tVo - tMo))), cx: 760, cy: 1360, extra: walkers(cc, q + tMo) })],
        [tVo - 0.3, (cc, q) => vale45(cc, t, { sky: 'day', sunA: 0.4, z: lerp(2.0, 2.05, ease(seg(q, 0, d - tVo))), cx: 1040, cy: 1330, extra: c2 => bray45(c2, t, 1140, 1460, 0.48, ramp(q, tAn - tVo - 0.4, 0.3)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMo - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'ولا تمش في الأرض مرحا', 240, a1 * ramp(t, tMa - 0.5, 0.3), 96);
      bigWord27(c, '« NE MARCHE PAS SUR TERRE', 365, a1 * ramp(t, tMa - 0.4, 0.3), 62); bigWord27(c, 'AVEC ARROGANCE »', 445, a1 * ramp(t, tAr - 0.5, 0.3), 80, '#f6c453'); caption(c, 'Luqman, verset 18', 510, a1, 28);
      counsels45(c, 4 + ramp(t, tMa, 0.6), a1, 620);
      const a2 = ramp(t, tMo - 0.3, 0.25) * (1 - ramp(t, tVo - 0.4, 0.25)); quote45(c, '« SOIS MODESTE', 'DANS TA DÉMARCHE »', a2, 260, 80, 80, ramp(t, tMo, 0.3));
      const a3 = ramp(t, tVo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'واغضض من صوتك', 240, a3, 110);
      bigWord27(c, '« BAISSE TA VOIX :', 365, a3, 76); bigWord27(c, 'LA PLUS LAIDE DES VOIX,', 445, a3 * ramp(t, tLa - 0.5, 0.3), 62, '#f6c453'); bigWord27(c, 'C\'EST CELLE DE L\'ÂNE »', 525, a3 * ramp(t, tAn - 0.6, 0.3), 66, '#f6c453');
      caption(c, 'Luqman, verset 19', 590, a3, 28); counsels45(c, 5 + ramp(t, tVo, 0.6), a3, 700);
    },
  },
  // 9. the question to the viewer: if you could pass on only one of these counsels to your child, which one?
  question: {
    grade: 'rgba(250,220,185,0.06)',
    draw(c, t, d) {
      const tSe = at('question', 'seul', 0, 2.4), tEn = at('question', 'enfant', 0, 4.4), tLe = at('question', 'lequel', 0, 5.2), tPr = at('question', 'premier', 0, 7.2), tGr = at('question', 'grain', 0, 8.2), tVo = at('question', 'voix', 0, 9.6), tCo = at('question', 'commentaire', 0, 11.0);
      shots(c, t, [[0, (cc, q) => vale45(cc, t, { sky: 'gold', to: 'dusk', k: 0.3, sunA: 0.7, z: lerp(1.4, 1.35, ease(seg(q, 0, d))), cx: 820, cy: 1200, glowPair: 0.6 })]]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a1 * 1.6);
      bigWord27(c, 'SI TU NE POUVAIS TRANSMETTRE', 250, a1, 58); bigWord27(c, 'QU\'UN SEUL CONSEIL À TON ENFANT…', 330, a1 * ramp(t, tSe - 0.4, 0.3), 54);
      bigWord27(c, 'LEQUEL ?', 440, a1 * ramp(t, tLe - 0.4, 0.3), 110, '#f6c453');
      const hl = [tPr, tGr, tVo].map(tt => ramp(t, tt - 0.3, 0.3)); counsels45(c, 6, a1 * ramp(t, tLe, 0.4), 640);
      caption(c, 'ta réponse en commentaire', 760, a1 * ramp(t, tCo - 0.5, 0.3), 36);
      if (hl[0] + hl[1] + hl[2] > 0) { c.save(); c.globalCompositeOperation = 'lighter'; [[160, hl[0] * (1 - hl[1])], [464, hl[1] * (1 - hl[2])], [920, hl[2]]].forEach(([x, k]) => glow(c, x, 654, 70, '#ffd890', 0.5 * k * a1)); c.restore(); }
    },
  },
  // 10. the lesson: he began every counsel with « O my son »; the best counsels are not shouted, they are given with love; the Qur'an kept them for you
  lesson: {
    grade: 'rgba(255,220,180,0.07)',
    draw(c, t, d) {
      const tCo = at('lesson', 'commencait', 0, 0.8), tFi = at('lesson', 'fils', 0, 3.0), tMe = at('lesson', 'meilleurs', 0, 4.0), tCr = at('lesson', 'crient', 0, 5.6), tAm = at('lesson', 'amour', 0, 7.6), tPr = at('lesson', 'preserves', 0, 9.6);
      shots(c, t, [
        [0, (cc, q) => hero45(cc, t, { z: lerp(2.6, 2.7, ease(seg(q, 0, tMe))), glowPair: 0.7 })],
        [tMe - 0.3, (cc, q) => hero45(cc, t, { z: lerp(1.6, 1.5, ease(seg(q, 0, tPr - tMe))), cy: 1220, glowPair: 1, post: c2 => sparkle(c2, t, 940, 1150, 10, 160, 4561, 0.5 * ramp(q, tAm - tMe - 0.3, 0.6)) })],
        [tPr - 0.3, (cc, q) => vale45(cc, t, { sky: 'gold', to: 'dusk', k: 0.3 * seg(q, 0, d - tPr), sunA: 0.8, z: lerp(1.05, 1.0, ease(seg(q, 0, d - tPr))), cy: 1150, glowPair: 1 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMe - 0.4, 0.25)); topShade(c, a1 * 1.5); bunayya45(c, a1, 260, 140); bigWord27(c, 'CHAQUE CONSEIL COMMENÇAIT PAR', 410, a1, 50); bigWord27(c, '« Ô MON FILS »', 490, a1 * ramp(t, tFi - 0.5, 0.3), 84, '#f6c453');
      const a2 = ramp(t, tMe - 0.3, 0.25) * (1 - ramp(t, tPr - 0.4, 0.25)); quote45(c, 'LES MEILLEURS CONSEILS NE SE CRIENT PAS :', 'ILS SE DONNENT AVEC AMOUR', a2, 260, 44, 66, ramp(t, tAm - 0.6, 0.3));
      const a3 = ramp(t, tPr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote45(c, 'ET LE CORAN', 'LES A PRÉSERVÉS POUR TOI', a3, 260, 80, 72, ramp(t, tPr, 0.3));
    },
  },
  cta: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      hero45(c, 60 + t, { z: lerp(2.46, 2.42, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaText45(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero45(c, 60 + cd + t, { z: lerp(2.42, 2.4, seg(t, 0, d - 0.8)) }); }
      else hero45(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaText45(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts45(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero45(c, 3, { z: 2.3, cy: 1230, glowPair: 0.7 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag45(c, 1);
      textS(c, 'LES CONSEILS D\'UN PÈRE', 250, 1, '700 70px Lora', 70, '#fff6e0', 24);
      textGlow(c, 'GARDÉS DANS LE CORAN', W / 2, 360, '700 80px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et le grain de moutarde caché dans un rocher', W / 2, 455, 'italic 500 42px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      bunayya45(c, 1, 1660, 130);
      textGlow(c, 'Luqman et son fils · sourate Luqman', W / 2, 1790, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
