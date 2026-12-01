
// ---------- episode 44 scenes
const belV44 = (c, T, o = {}) => push => { const y = o.y === undefined ? 1660 : o.y; push(y, () => fig(c, BEL44, NX44({ x: 540, y, h: hY43(y), dir: 1, t: T, light: 1, wind: 0.4, ink: 0.7 }, o))); };
const stepOut44 = (q, t0, x0 = BX44, x1 = 500, sp = 110) => { const d = clamp((q - t0) * sp, 0, x1 - x0); return { x: x0 + d, walk: d > 0 && d < x1 - x0 ? stepOf(d, 424) : null }; };

const SCENES = {
  // 1. HOOK — a man of Pharaoh's own family hid his faith… and one day, before the whole palace, he stood up for Moussa (Ghafir 28)
  hook: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const tFa = at('hook', 'famille', 0, 1.0), tFo = at('hook', 'foi', 0, 3.0), tJo = at('hook', 'jour', 0, 4.2), tPa = at('hook', 'palais', 0, 5.4), tDe = at('hook', 'defense', 0, 6.6), tMo = at('hook', 'moussa', 0, 7.2);
      shots(c, t, [
        [0, (cc, q) => hero44(cc, t, { z: lerp(1.12, 1.18, ease(seg(q, 0, tJo))), cy: lerp(1220, 1240, ease(seg(q, 0, tJo))) })],
        [tJo - 0.3, (cc, q) => court44(cc, t, { z: lerp(0.98, 1.02, ease(seg(q, 0, tDe - tJo))), cy: 1120, phStand: true, point: 0.5, bel: NX44(stepOut44(q, 0, 330, 500, 130), { reach: 0.6 * ramp(q, tDe - tJo - 0.5, 0.4) }), lightBel: ramp(q, 0.3, 0.8) })],
        [tDe - 0.3, (cc, q) => court44(cc, t, { z: lerp(1.9, 2.0, ease(seg(q, 0, d - tDe))), cx: 520, cy: 1440, phStand: true, point: 0.6, bel: { x: 500, reach: 0.75, light: 1.1 }, lightBel: 1, beam: { x: 540, a: 0.35, w: 280 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts44(c, 1 - ramp(t, tJo - 0.5, 0.25));
      const a2 = ramp(t, tJo - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); seriesTag44(c, a2);
      quote44(c, '…ET DEVANT TOUT LE PALAIS,', 'IL A DÉFENDU MOUSSA', a2, 260, 62, 80, ramp(t, tDe - 0.5, 0.3));
      caption(c, 'Coran, sourate Ghafir, verset 28', 480, a2 * ramp(t, tMo, 0.3), 30);
    },
  },
  // 2. sura Ghafir; the open loop: a sentence you can say too, every time you are afraid
  promise: {
    grade: 'rgba(240,215,175,0.05)',
    draw(c, t, d) {
      const tSo = at('promise', 'sourate', 0, 2.4), tPh = at('promise', 'phrase', 0, 5.6), tPe = at('promise', 'peur', 0, 9.0);
      shots(c, t, [
        [0, (cc, q) => outside44(cc, t, { sky: 'gold', sunA: 0.7, build: 0, z: lerp(1.0, 1.05, ease(seg(q, 0, tPh))), cy: 1300 })],
        [tPh - 0.3, (cc, q) => court44(cc, t, { z: lerp(1.85, 1.95, ease(seg(q, 0, d - tPh))), cx: 520, cy: 1440, bel: { x: 500, dua: true, light: 1.1 }, lightBel: 1, beam: { x: 540, a: 0.4, w: 280 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tPh - 0.4, 0.25)); topShade(c, a0 * 1.4); arabic(c, 'غافر', 250, a0, 150); seriesTag44(c, a0);
      bigWord27(c, 'SOURATE GHAFIR', 400, a0 * ramp(t, tSo - 0.4, 0.3), 80, '#f6c453'); caption(c, 'versets 28 à 45', 470, a0 * ramp(t, tSo, 0.3), 34);
      const a1 = ramp(t, tPh - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a1 * 1.5);
      bigWord27(c, 'UNE PHRASE QUE TU PEUX DIRE…', 250, a1, 58); ufawwid44(c, a1 * ramp(t, tPh, 0.5), 380, 96, 14);
      bigWord27(c, 'CHAQUE FOIS QUE TU AS PEUR', 510, a1 * ramp(t, tPe - 0.6, 0.3), 58, '#f6c453');
    },
  },
  // 3. Pharaoh: « Let me kill Moussa, and let him call upon his Lord! » (Ghafir 26)
  threat: {
    grade: 'rgba(240,200,180,0.06)',
    draw(c, t, d) {
      const tCo = at('threat', 'conseil', 0, 4.4), tLa = at('threat', 'laissezmoi', 0, 5.2), tTu = at('threat', 'tuer', 0, 6.0), tAp = at('threat', 'appelle', 0, 7.6), tSe = at('threat', 'seigneur', 0, 8.6);
      shots(c, t, [
        [0, (cc, q) => court44(cc, t, { z: lerp(1.0, 1.05, ease(seg(q, 0, tLa))), cy: 1130, courtReach: 0.3 * ramp(q, tCo - 0.5, 0.5) })],
        [tLa - 0.3, (cc, q) => court44(cc, t, { z: lerp(1.7, 1.78, ease(seg(q, 0, d - tLa))), cx: 760, cy: 1300, phStand: true, point: 0.9 * ramp(q, 0.1, 0.4), tint: `rgba(120,20,10,${0.14 * ramp(q, 0.2, 0.6)})` })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tLa - 0.4, 0.25)); quote44(c, 'PHARAON VOULAIT', 'SE DÉBARRASSER DE MOUSSA', a1, 260, 80, 70, ramp(t, 1.2, 0.3));
      const a2 = ramp(t, tLa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); arabic(c, 'ذروني أقتل موسى وليدع ربه', 240, a2, 88);
      bigWord27(c, '« LAISSEZ-MOI TUER MOUSSA,', 365, a2, 64); bigWord27(c, 'ET QU\'IL APPELLE DONC SON SEIGNEUR ! »', 445, a2 * ramp(t, tAp - 0.5, 0.3), 46, '#f6c453'); caption(c, 'Ghafir, verset 26', 510, a2, 28);
    },
  },
  // 4. a believing man of Pharaoh's family who hid his faith stood up: « Will you kill a man because he says: My Lord is Allah? » (Ghafir 28)
  stand: {
    grade: 'rgba(250,220,180,0.05)',
    draw(c, t, d) {
      const tLe = at('stand', 'leva', 0, 1.0), tCr = at('stand', 'croyant', 0, 1.8), tCa = at('stand', 'cachait', 0, 4.0), tAl = at('stand', 'allezvous', 0, 5.4), tSe = at('stand', 'seigneur', 0, 8.0), tAh = at('stand', 'allah', 0, 8.8), tPr = at('stand', 'preuves', 0, 11.0);
      shots(c, t, [
        [0, (cc, q) => court44(cc, t, { z: lerp(1.0, 1.05, ease(seg(q, 0, tAl))), cy: 1130, bel: NX44(stepOut44(q, tLe - 0.2, 330, 500, 120), { reach: 0 }), lightBel: ramp(q, tLe, 0.8) })],
        [tAl - 0.3, (cc, q) => court44(cc, t, { z: lerp(1.75, 1.85, ease(seg(q, 0, d - tAl))), cx: 560, cy: 1400, bel: { x: 500, reach: 0.7 * ramp(q, 0, 0.4), light: 1.08 }, lightBel: 1, beam: { x: 520, a: 0.3, w: 260 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAl - 0.4, 0.25)); quote44(c, 'UN CROYANT DE LA FAMILLE DE PHARAON', 'QUI CACHAIT SA FOI', a1, 260, 46, 80, ramp(t, tCa - 0.5, 0.3)); caption(c, 'Ghafir, verset 28', 470, a1, 28);
      const a2 = ramp(t, tAl - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); arabic(c, 'أتقتلون رجلا أن يقول ربي الله', 240, a2, 84);
      bigWord27(c, '« ALLEZ-VOUS TUER UN HOMME', 365, a2, 62); bigWord27(c, 'PARCE QU\'IL DIT : MON SEIGNEUR EST ALLAH ? »', 445, a2 * ramp(t, tSe - 0.5, 0.3), 42, '#f6c453');
      words44(c, ramp(t, tAl, 0.6), a2 * ramp(t, tPr - 0.6, 0.3), 600);
    },
  },
  // 5. « If he lies, his lie is upon him; if he tells the truth, some of what he promises will strike you… today the kingdom is yours: who will help us against Allah? » (Ghafir 28-29)
  logic: {
    grade: 'rgba(250,220,180,0.05)',
    draw(c, t, d) {
      const tMe = at('logic', 'ment', 0, 0.6), tMs = at('logic', 'mensonge', 0, 1.2), tVr = at('logic', 'vrai', 0, 3.6), tAt = at('logic', 'atteindra', 0, 6.6), tPe = at('logic', 'peuple', 0, 7.8), tPo = at('logic', 'pouvoir', 0, 9.4), tPr = at('logic', 'protegera', 0, 11.6), tAl = at('logic', 'allah', 0, 12.2);
      shots(c, t, [
        [0, (cc, q) => court44(cc, t, { z: lerp(1.6, 1.68, ease(seg(q, 0, tPe))), cx: 600, cy: 1380, bel: { x: 500, reach: 0.55 + 0.15 * Math.sin(t * 1.3), light: 1.05 }, lightBel: 0.8 })],
        [tPe - 0.3, (cc, q) => court44(cc, t, { z: lerp(1.05, 1.0, ease(seg(q, 0, d - tPe))), cy: 1140, bel: { x: 500, armUp: 0.6 * ramp(q, 0.2, 0.5), light: 1.05 }, lightBel: 0.8, courtReach: 0.4 * ramp(q, tPr - tPe - 0.4, 0.5) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPe - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'وإن يك كاذبا فعليه كذبه', 240, a1, 88);
      bigWord27(c, '« S\'IL MENT, SON MENSONGE', 365, a1, 62); bigWord27(c, 'RETOMBERA SUR LUI…', 445, a1 * ramp(t, tMs - 0.3, 0.3), 72, '#f6c453');
      bigWord27(c, 'ET S\'IL DIT VRAI, VOUS SEREZ ATTEINTS »', 525, a1 * ramp(t, tVr - 0.4, 0.3), 44); caption(c, 'Ghafir, verset 28', 590, a1, 28);
      const a2 = ramp(t, tPe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote44(c, '« LE POUVOIR EST À VOUS…', 'QUI NOUS PROTÉGERA D\'ALLAH ? »', a2, 260, 64, 60, ramp(t, tPr - 0.6, 0.3));
      caption(c, 'Ghafir, verset 29', 470, a2, 28); words44(c, 1 + ramp(t, tPe, 0.6), a2, 620);
    },
  },
  // 6. Pharaoh: « I only show you what I see »; « O Haman, build me a tower, perhaps I will see the God of Moussa » (Ghafir 29, 36-37)
  tower: {
    grade: 'rgba(245,215,175,0.05)',
    draw(c, t, d) {
      const tMo = at('tower', 'montre', 0, 1.4), tVo = at('tower', 'vois', 0, 2.6), tOr = at('tower', 'ordonna', 0, 3.8), tHa = at('tower', 'haman', 0, 5.0), tTo = at('tower', 'tour', 0, 6.4), tPe = at('tower', 'peutetre', 0, 7.2), tDi = at('tower', 'dieu', 0, 8.4);
      shots(c, t, [
        [0, (cc, q) => court44(cc, t, { z: lerp(1.55, 1.62, ease(seg(q, 0, tHa))), cx: 720, cy: 1300, phStand: true, point: 0.4 })],
        [tHa - 0.3, (cc, q) => court44(cc, t, { z: lerp(1.55, 1.6, ease(seg(q, 0, tPe - tHa))), cx: 850, cy: 1330, phStand: true, point: 0.8, haman: { reach: 0.5 * ramp(q, 0.3, 0.5) } })],
        [tPe - 0.3, (cc, q) => outside44(cc, t, { sky: 'day', build: lerp(0.15, 0.85, ease(seg(q, 0, d - tPe + 0.5))), z: lerp(1.0, 0.95, ease(seg(q, 0, d - tPe))), cx: 600, cy: 1260, items: push => push(1760, () => workers44(cc, t, q * 90)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tHa - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'ما أريكم إلا ما أرى', 240, a1, 104);
      bigWord27(c, '« JE NE VOUS MONTRE', 365, a1, 70); bigWord27(c, 'QUE CE QUE JE VOIS »', 445, a1 * ramp(t, tVo - 0.5, 0.3), 76, '#f6c453'); caption(c, 'Ghafir, verset 29', 510, a1, 28);
      const a2 = ramp(t, tHa - 0.3, 0.25) * (1 - ramp(t, tPe - 0.4, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'يا هامان ابن لي صرحا', 240, a2, 104);
      bigWord27(c, '« HAMAN,', 365, a2, 76); bigWord27(c, 'BÂTIS-MOI UNE TOUR ! »', 445, a2 * ramp(t, tTo - 0.5, 0.3), 76, '#f6c453'); caption(c, 'Ghafir, verset 36', 510, a2, 28);
      const a3 = ramp(t, tPe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote44(c, '« PEUT-ÊTRE VERRAI-JE', 'LE DIEU DE MOUSSA »', a3, 260, 70, 80, ramp(t, tDi - 0.5, 0.3));
      caption(c, 'il se moquait — Ghafir, verset 37', 470, a3, 30);
    },
  },
  // 7. « O my people, follow me, I will guide you to the right way; this life is only a passing enjoyment, the Hereafter is the abode that lasts » (Ghafir 38-39)
  appeal: {
    grade: 'rgba(250,215,175,0.06)',
    draw(c, t, d) {
      const tIn = at('appeal', 'insista', 0, 1.0), tSu = at('appeal', 'suivezmoi', 0, 2.4), tCh = at('appeal', 'chemin', 0, 4.6), tVi = at('appeal', 'vie', 0, 5.6), tPa = at('appeal', 'passagere', 0, 7.6), tAu = at('appeal', 'audela', 0, 8.6), tDu = at('appeal', 'dure', 0, 10.4);
      shots(c, t, [
        [0, (cc, q) => court44(cc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, tVi))), cx: 560, cy: 1200, bel: { x: 520, armUp: 0.75 * ramp(q, tSu - 0.5, 0.4), light: 1.08 }, lightBel: 1, beam: { x: 540, a: 0.3, w: 280 } })],
        [tVi - 0.3, (cc, q) => outside44(cc, t, { sky: 'gold', to: 'dusk', k: 0.5 * seg(q, 0, d - tVi), sunA: 0.8, sunX: 240, sunY: 960, build: 0.9, z: lerp(1.05, 1.0, ease(seg(q, 0, d - tVi))), cy: 1250 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tVi - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'يا قوم اتبعون أهدكم سبيل الرشاد', 240, a1, 80);
      bigWord27(c, '« Ô MON PEUPLE, SUIVEZ-MOI,', 365, a1 * ramp(t, tSu - 0.6, 0.3), 60); bigWord27(c, 'JE VOUS GUIDERAI »', 445, a1 * ramp(t, tCh - 0.8, 0.3), 76, '#f6c453'); caption(c, 'Ghafir, verset 38', 510, a1, 28);
      words44(c, 2 + ramp(t, tSu, 0.6), a1, 620);
      const a2 = ramp(t, tVi - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); arabic(c, 'وإن الآخرة هي دار القرار', 240, a2 * ramp(t, tAu - 0.6, 0.3), 96);
      bigWord27(c, 'CETTE VIE EST PASSAGÈRE,', 365, a2, 66); bigWord27(c, 'L\'AU-DELÀ EST LA DEMEURE QUI DURE', 445, a2 * ramp(t, tAu - 0.4, 0.3), 50, '#f6c453'); caption(c, 'Ghafir, verset 39', 510, a2, 28);
    },
  },
  // 8. PEAK — « How is it that I call you to salvation while you call me to the Fire? »; alone before the whole palace: « I entrust my affair to Allah;
  //    Allah sees His servants » (Ghafir 41, 44) — the promise kept
  alone: {
    grade: 'rgba(240,215,190,0.07)',
    draw(c, t, d) {
      const tSa = at('alone', 'salut', 0, 2.6), tFe = at('alone', 'feu', 0, 4.4), tSe = at('alone', 'seul', 0, 5.4), tPa = at('alone', 'palais', 0, 6.6), tCo = at('alone', 'confie', 0, 8.4), tSo = at('alone', 'sort', 0, 9.0), tAl = at('alone', 'allah', 1, 10.0), tVo = at('alone', 'voit', 0, 10.4), tSr = at('alone', 'serviteurs', 0, 11.6);
      shots(c, t, [
        [0, (cc, q) => court44(cc, t, { z: lerp(1.5, 1.56, ease(seg(q, 0, tSe))), cx: 520, cy: 1320, bel: { x: 500, reach: 0.6, light: 1.05 }, lightBel: 0.8, courtReach: 0.6 * ramp(q, tFe - 0.5, 0.4), phStand: true, point: 0.8 * ramp(q, tFe - 0.4, 0.4),
          tint: `rgba(120,20,10,${0.12 * ramp(q, tFe - 0.4, 0.6)})` })],
        [tSe - 0.3, (cc, q) => court44(cc, t, { z: lerp(0.95, 0.92, ease(seg(q, 0, tCo - tSe))), cy: 1100, phStand: true, point: 0.8, courtReach: 0.6, bel: { x: 500, light: 1.1 }, lightBel: 1, beam: { x: 500, a: 0.45, w: 240 }, dim: true })],
        [tCo - 0.3, (cc, q) => court44(cc, t, { z: lerp(2.0, 2.1, ease(seg(q, 0, d - tCo))), cx: 520, cy: 1460, bel: { x: 500, dua: true, light: 1.15 }, lightBel: 1, beam: { x: 540, a: 0.55 * ramp(q, tAl - tCo - 0.4, 0.8), w: 300 },
          post: c2 => sparkle(c2, t, 500, 1100, 10, 220, 4481, 0.45 * ramp(q, tVo - tCo, 0.6)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSe - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'ما لي أدعوكم إلى النجاة وتدعونني إلى النار', 240, a1, 66);
      bigWord27(c, '« JE VOUS APPELLE AU SALUT…', 365, a1 * ramp(t, tSa - 0.6, 0.3), 58); bigWord27(c, 'ET VOUS M\'APPELEZ AU FEU ? »', 445, a1 * ramp(t, tFe - 0.5, 0.3), 64, '#f6c453'); caption(c, 'Ghafir, verset 41', 510, a1, 28);
      words44(c, 3 + ramp(t, 0.4, 0.6), a1, 620);
      const a2 = ramp(t, tSe - 0.3, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); quote44(c, 'SEUL,', 'FACE À TOUT LE PALAIS', a2, 260, 90, 76, ramp(t, tPa - 0.5, 0.3));
      const a3 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.6); ufawwid44(c, a3, 260, 104, 0);
      bigWord27(c, '« JE CONFIE MON SORT À ALLAH.', 390, a3, 62, '#fff6e0'); bigWord27(c, 'ALLAH VOIT PARFAITEMENT', 475, a3 * ramp(t, tVo - 0.5, 0.3), 62, '#f6c453');
      bigWord27(c, 'SES SERVITEURS »', 550, a3 * ramp(t, tSr - 0.5, 0.3), 62, '#f6c453'); caption(c, 'la phrase promise — Ghafir, verset 44', 620, a3 * ramp(t, tSo, 0.3), 30);
    },
  },
  // 9. Allah protected him from their plots; he took refuge in the mountains (exegetes); the evil punishment encompassed Pharaoh's people (Ghafir 45)
  protect: {
    grade: 'rgba(220,215,230,0.06)',
    draw(c, t, d) {
      const tPr = at('protect', 'protegea', 0, 1.0), tRu = at('protect', 'ruses', 0, 2.0), tEx = at('protect', 'exegetes', 0, 3.4), tMo = at('protect', 'montagnes', 0, 5.6), tPh = at('protect', 'pharaon', 0, 7.0), tCh = at('protect', 'chatiment', 0, 8.6);
      shots(c, t, [
        [0, (cc, q) => { const dist = q * 70; valley43(cc, t, { sky: 'night', night: 1, z: lerp(1.25, 1.3, ease(seg(q, 0, tPh))), cx: 480, cy: 1420, light: { x: 380, a: 0.45 * ramp(q, tPr - 0.3, 1.0), w: 300 },
          items: belV44(cc, t, { x: 640 - dist, dir: -1, walk: stepOf(dist, hY43(1660)), light: 0.9 }), post: c2 => sparkle(c2, t, 400, 1200, 8, 260, 4491, 0.4 * ramp(q, tRu, 0.6)) }); }],
        [tPh - 0.3, (cc, q) => outside44(cc, t, { storm: lerp(0.5, 0.9, seg(q, 0, d - tPh)), rain: 0.6, build: 0.9, z: lerp(1.0, 0.96, ease(seg(q, 0, d - tPh))), cy: 1250, shake: 0.15 * ramp(q, tCh - tPh, 0.3),
          bolt: Math.exp(-Math.pow((q - (tCh - tPh) - 0.1) / 0.1, 2)), boltX: 760 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPh - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'فوقاه الله سيئات ما مكروا', 240, a1, 92);
      bigWord27(c, 'ALLAH LE PROTÉGEA', 365, a1, 74); bigWord27(c, 'DE LEURS RUSES', 445, a1 * ramp(t, tRu - 0.5, 0.3), 80, '#f6c453');
      caption(c, 'il trouva refuge dans les montagnes, selon les exégètes — Ghafir, verset 45', 510, a1 * ramp(t, tEx - 0.3, 0.3), 26);
      const a2 = ramp(t, tPh - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); arabic(c, 'وحاق بآل فرعون سوء العذاب', 240, a2, 92);
      bigWord27(c, 'ET LE CHÂTIMENT ENCERCLA', 365, a2 * ramp(t, tCh - 0.6, 0.3), 62); bigWord27(c, 'PHARAON ET LES SIENS', 445, a2, 72, '#f6c453'); caption(c, 'Ghafir, verset 45', 510, a2, 28);
    },
  },
  // 10. the question to the viewer; the hadith: « The best jihad is a word of truth before an unjust ruler » (Abu Dawud 4344, at-Tirmidhi 2174)
  question: {
    grade: 'rgba(240,215,185,0.06)',
    draw(c, t, d) {
      const tOs = at('question', 'ose', 0, 1.2), tSe = at('question', 'seul', 0, 2.2), tPh = at('question', 'pharaon', 0, 3.2), tPr = at('question', 'prophete', 0, 4.4), tMe = at('question', 'meilleur', 0, 8.6), tVe = at('question', 'verite', 0, 10.8), tIn = at('question', 'injuste', 0, 12.4);
      shots(c, t, [
        [0, (cc, q) => hero44(cc, t, { z: lerp(1.0, 0.96, ease(seg(q, 0, tPr))), cy: 1150 })],
        [tPr - 0.3, (cc, q) => { blurLayer(cc, 12, bc => hero44(bc, t, { z: 1.0, cy: 1150 }), 2); cc.fillStyle = 'rgba(10,8,6,0.4)'; cc.fillRect(0, 0, W, H); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPr - 0.4, 0.25)); topShade(c, a1 * 1.6);
      bigWord27(c, 'ET TOI, AURAIS-TU OSÉ PARLER,', 260, a1, 58); bigWord27(c, 'SEUL, DEVANT PHARAON ?', 350, a1 * ramp(t, tSe - 0.4, 0.3), 76, '#f6c453');
      caption(c, 'ta réponse en commentaire', 430, a1 * ramp(t, tPh, 0.3), 36);
      const a2 = ramp(t, tPr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.6);
      textGlow(c, 'LE PROPHÈTE (paix et bénédictions sur lui) A DIT :', W / 2, 270, '600 38px Lora', '#fbe7c6', a2, '#000', 12);
      arabic(c, 'أفضل الجهاد كلمة عدل عند سلطان جائر', 400, a2 * ramp(t, tMe - 1.2, 0.3), 74);
      bigWord27(c, '« LE MEILLEUR COMBAT,', 530, a2 * ramp(t, tMe - 0.5, 0.3), 66); bigWord27(c, 'UNE PAROLE DE VÉRITÉ', 610, a2 * ramp(t, tVe - 0.5, 0.3), 70, '#f6c453');
      bigWord27(c, 'DEVANT UN DIRIGEANT INJUSTE »', 690, a2 * ramp(t, tIn - 0.6, 0.3), 56, '#f6c453'); caption(c, 'Abu Dawud 4344, at-Tirmidhi 2174 (hasan)', 760, a2 * ramp(t, tIn, 0.3), 30);
    },
  },
  // 11. the lesson: when you are afraid, do as he did: say the truth, then entrust your affair to Allah. He sees everything.
  lesson: {
    grade: 'rgba(255,220,180,0.07)',
    draw(c, t, d) {
      const tPe = at('lesson', 'peur', 0, 0.8), tVe = at('lesson', 'verite', 0, 2.6), tCo = at('lesson', 'confie', 0, 3.6), tVo = at('lesson', 'voit', 0, 6.0);
      shots(c, t, [
        [0, (cc, q) => valley43(cc, t, { sky: 'dawn', to: 'gold', k: 0.3, sunA: 0.7, sunX: 560, sunY: 1030, z: lerp(1.5, 1.56, ease(seg(q, 0, tCo))), cx: 560, cy: 1500, peaksLit: [0.6, 0.6, 0.6, 0.6], items: belV44(cc, t, { dua: true, light: 1.05 }) })],
        [tCo - 0.3, (cc, q) => hero44(cc, t, { z: lerp(1.1, 1.05, ease(seg(q, 0, d - tCo))), cy: 1210, post: c2 => sparkle(c2, t, 500, 1100, 10, 260, 4495, 0.45 * ramp(q, tVo - tCo - 0.3, 0.6)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); quote44(c, 'QUAND TU AS PEUR…', 'DIS LA VÉRITÉ', a1, 260, 76, 92, ramp(t, tVe - 0.5, 0.3));
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.6); bigWord27(c, 'PUIS CONFIE TON SORT À ALLAH', 260, a2, 60); ufawwid44(c, a2, 380, 96, 0);
      bigWord27(c, 'IL VOIT TOUT', 510, a2 * ramp(t, tVo - 0.5, 0.3), 92, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      hero44(c, 60 + t, { z: lerp(1.16, 1.13, seg(t, 0, d)), cy: lerp(1235, 1228, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaText44(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero44(c, 60 + cd + t, { z: lerp(1.13, 1.12, seg(t, 0, d - 0.8)), cy: lerp(1228, 1220, seg(t, 0, d - 0.8)) }); }
      else hero44(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaText44(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts44(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero44(c, 3, { z: 1.25, cx: 560, cy: 1300 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag44(c, 1);
      textS(c, 'IL CACHAIT SA FOI', 250, 1, '700 74px Lora', 74, '#fff6e0', 24);
      textGlow(c, 'CHEZ PHARAON…', W / 2, 360, '700 92px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et la phrase qu\'il a dite, seul face au palais', W / 2, 455, 'italic 500 42px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      ufawwid44(c, 1, 1660, 104, 0);
      textGlow(c, 'Le croyant du palais · sourate Ghafir', W / 2, 1790, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
