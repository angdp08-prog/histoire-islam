
// ---------- episode 56 scenes
const DAWN56 = { sky: 'dawn', to: 'gold', k: 0.35, glow: 1, doves: true };
const NIGHT56 = { sky: 'night', night: 0.85, moon: { x: 300, y: 560 }, lamp: 1 };
const SUNUP56 = { sky: 'dawn', to: 'gold', k: 0.55, night: 0, sun: { x: 260, y: 1020, a: 0.8 }, lamp: 0.3 };
const SCENES = {
  // 1. HOOK — before she was even born, her mother had offered her to Allah… and this child became the only woman named in the Qur'an
  hook: {
    grade: 'rgba(250,225,200,0.04)',
    draw(c, t, d) {
      const tOf = at('hook', 'offerte', 0, 3.0), tEn = at('hook', 'enfant', 0, 5.0), tDe = at('hook', 'devenue', 0, 5.8), tSe = at('hook', 'seule', 0, 6.6), tNo = at('hook', 'nommee', 0, 7.8), tCo = at('hook', 'coran', 0, 8.8);
      shots(c, t, [
        [0, (cc, q) => hero56(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tEn))), cy: 1250 })],
        [tEn - 0.3, (cc, q) => hero56(cc, t, { z: lerp(2.2, 2.35, ease(seg(q, 0, tDe - tEn + 0.3))), cx: 560, cy: 1300, fg: false })],
        [tDe - 0.2, (cc, q) => mihrab56(cc, t, { z: lerp(1.25, 1.18, ease(seg(q, 0, d - tDe))), cx: 520, cy: 1330, rays: 0.6, light: { x: 470, a: 0.2, w: 260 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = 1 - ramp(t, tDe - 0.45, 0.25);
      hookTexts56(c, a1 * (1 - seg(t, d - 0.35, d)), ramp(t, tOf - 0.5, 0.3));
      const a2 = fade56(t, tDe - 0.2, null, d); topShade(c, a2 * 1.8); seriesTagS56(c, a2); arabic(c, 'مريم', 250, a2, 120);
      bigWord27(c, 'LA SEULE FEMME', 390, a2 * ramp(t, tSe - 0.4, 0.3), 84); bigWord27(c, 'NOMMÉE DANS LE CORAN', 485, a2 * ramp(t, tNo - 0.4, 0.3), 66, '#f6c453');
    },
  },
  // 2. sura Al-Imran; the open loop: to decide who would raise her, men threw their pens into a river (blurred river and pens)
  promise: {
    grade: 'rgba(250,225,200,0.04)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.6), tIm = at('promise', 'al-imran', 0, 2.6), tSa = at('promise', 'savoir', 0, 4.2), tHo = at('promise', 'hommes', 0, 6.0), tCa = at('promise', 'calames', 0, 7.4), tFl = at('promise', 'fleuve', 0, 8.6);
      shots(c, t, [
        [0, (cc, q) => court56(cc, t, NX56(DAWN56, { z: lerp(1.2, 1.26, ease(seg(q, 0, tSa))), cx: 560, cy: 1340, items: push => { men56(push, t, { reach: 0.3 }); mother56(push, t, { x: 560, y: 1500, reach: 0.6 }); } }))],
        [tSa - 0.3, (cc, q) => { blurLayer(cc, 5, bc => jordan56(bc, t, { z: lerp(1.9, 2.0, ease(seg(q, 0, d - tSa))), cx: 520, cy: 1320, post: pc => pens56(pc, t, 1.2 + t * 0.15, { flow: 30 }) }), 2); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = fade56(t, 0.05, tSa, d); topShade(c, a0 * 1.5); seriesTagS56(c, a0); arabic(c, 'آل عمران', 250, a0, 110);
      bigWord27(c, 'SOURATE ÂL-IMRAN', 395, a0 * ramp(t, tIm - 0.5, 0.3), 78, '#f6c453'); caption(c, 'une histoire du Coran', 465, a0 * ramp(t, tCo - 0.3, 0.3), 34);
      const a1 = fade56(t, tSa - 0.3, null, d); seriesTagS56(c, a1);
      quote56(c, 'QUI L\'ÉLÈVERAIT ?', 'DES CALAMES DANS UN FLEUVE…', a1, 260, 84, 62, ramp(t, tCa - 0.5, 0.3));
      caption(c, 'des hommes ont jeté leurs calames', 520, a1 * ramp(t, tHo - 0.3, 0.3) * (1 - ramp(t, tFl + 0.3, 0.3)), 32);
    },
  },
  // 3. the vow: « My Lord, I have vowed to You what is in my womb, dedicated, so accept it from me » (35); she hoped for a boy (exegetes)
  vow: {
    grade: 'rgba(200,205,235,0.05)',
    draw(c, t, d) {
      const tIm = at('vow', 'imran', 0, 1.2), tPr = at('vow', 'pria', 0, 3.4), tVo = at('vow', 'voue', 0, 5.4), tVe = at('vow', 'ventre', 0, 7.0), tAc = at('vow', 'accepte-le', 0, 9.0), tSe = at('vow', 'selon', 0, 10.6), tGa = at('vow', 'garcon', 0, 13.6);
      const pray = ramp(t, tPr - 0.3, 0.3) > 0.5, lit = ramp(t, tPr, 1.5);
      const M = push => push(1640, cc => fig(cc, MOTHER56, { x: 470, y: 1640, h: hH56(1640) * 0.9, dir: 1, t: t + 2, light: 1, wind: 0.3, ink: 0.65, pose: 'kneel', dua: pray }));
      shots(c, t, [
        [0, (cc, q) => home56(cc, t, NX56(NIGHT56, { z: lerp(1.0, 1.05, ease(seg(q, 0, tPr))), cy: 1250, items: M }))],
        [tPr - 0.3, (cc, q) => home56(cc, t, NX56(NIGHT56, { z: lerp(1.75, 1.85, ease(seg(q, 0, tAc - tPr))), cx: 500, cy: 1400, items: M, light: { x: 480, a: 0.24 * lit, w: 260 } }))],
        [tAc - 0.3, (cc, q) => home56(cc, t, NX56(NIGHT56, { z: lerp(1.3, 1.36, ease(seg(q, 0, tSe - tAc))), cx: 470, cy: 1330, items: M, light: { x: 480, a: 0.28, w: 300 } }))],
        [tSe - 0.3, (cc, q) => home56(cc, t, NX56(NIGHT56, { z: lerp(1.08, 1.02, ease(seg(q, 0, d - tSe))), cy: 1260, items: M, light: { x: 480, a: 0.2, w: 300 } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade56(t, 0.05, tPr, d); quote56(c, 'LA FEMME D\'IMRAN', 'ATTENDAIT UN ENFANT', a1 * ramp(t, tIm - 0.6, 0.3), 260, 84, 70, ramp(t, tIm + 0.4, 0.3));
      const a2 = fade56(t, tPr - 0.3, tAc, d); topShade(c, a2 * 1.7); arabic(c, 'رب إني نذرت لك ما في بطني محررا', 250, a2 * ramp(t, tPr, 0.3), 60);
      bigWord27(c, '« JE T\'AI VOUÉ', 365, a2 * ramp(t, tVo - 0.4, 0.3), 76); bigWord27(c, 'CE QUI EST DANS MON VENTRE »', 450, a2 * ramp(t, tVe - 0.5, 0.3), 54, '#f6c453'); caption(c, 'Âl-Imran, verset 35', 520, a2 * ramp(t, tVe, 0.3), 30);
      const a3 = fade56(t, tAc - 0.3, tSe, d); quote56(c, '« ACCEPTE-LE', 'DE MOI »', a3, 260, 92, 100, 1);
      const a4 = fade56(t, tSe - 0.3, null, d); quote56(c, 'ELLE ESPÉRAIT', 'UN GARÇON…', a4, 260, 84, 100, ramp(t, tGa - 0.5, 0.3)); caption(c, 'selon les exégètes (Ibn Kathir, al-Tabari)', 520, a4, 30);
    },
  },
  // 4. the birth: « My Lord, the male is not like the female. I have named her Maryam, and I seek refuge for her in You, and for her descendants, from Satan the expelled » (36)
  birth: {
    grade: 'rgba(255,225,200,0.05)',
    draw(c, t, d) {
      const tFi = at('birth', 'fille', 0, 2.2), tGa = at('birth', 'garcon', 0, 3.8), tNo = at('birth', 'nommee', 0, 6.2), tMa = at('birth', 'maryam', 0, 7.0), tPt = at('birth', 'protection', 0, 8.6), tSa = at('birth', 'satan', 0, 12.2), tBa = at('birth', 'banni', 0, 12.8);
      const glowK = 0.6 + 0.6 * ramp(t, tMa - 0.3, 0.8), shield = ramp(t, tPt - 0.2, 1.2);
      const M = push => push(1640, cc => { const o = { x: 440, y: 1640, h: hH56(1640) * 0.95, dir: 1, t: t + 2, light: 1, wind: 0.25, ink: 0.65, pose: 'sit' }; fig(cc, MOTHER56, o); lapBaby56(cc, o, glowK);
        if (shield > 0) { const bx = 440 + 34 * o.h / 300, by = 1640 - 92 * o.h / 300; cc.save(); cc.globalCompositeOperation = 'lighter'; glow(cc, bx, by, 260 * shield, '#fff2cc', 0.22 * shield); cc.restore(); lightRings(cc, bx, by, t, 0.5 * shield, 3, 360); } });
      shots(c, t, [
        [0, (cc, q) => home56(cc, t, NX56(SUNUP56, { z: lerp(1.15, 1.2, ease(seg(q, 0, tGa))), cx: 520, cy: 1330, items: M }))],
        [tGa - 0.3, (cc, q) => home56(cc, t, NX56(SUNUP56, { z: lerp(1.45, 1.5, ease(seg(q, 0, tMa - tGa))), cx: 480, cy: 1420, items: M }))],
        [tMa - 0.3, (cc, q) => home56(cc, t, NX56(SUNUP56, { z: lerp(2.5, 2.65, ease(seg(q, 0, tPt - tMa))), cx: 530, cy: 1470, items: M, fg: false }))],
        [tPt - 0.3, (cc, q) => home56(cc, t, NX56(SUNUP56, { z: lerp(1.3, 1.24, ease(seg(q, 0, d - tPt))), cx: 500, cy: 1390, items: M, light: { x: 520, a: 0.18 * shield, w: 300 } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade56(t, 0.05, tGa, d); quote56(c, 'ET CE FUT…', 'UNE FILLE', a1, 260, 76, 110, ramp(t, tFi - 0.5, 0.3));
      const a2 = fade56(t, tGa - 0.3, tMa, d); topShade(c, a2 * 1.7); arabic(c, 'وليس الذكر كالأنثى', 250, a2, 84); bigWord27(c, '« LE GARÇON N\'EST PAS', 365, a2, 62); bigWord27(c, 'COMME LA FILLE »', 450, a2 * ramp(t, tGa + 0.6, 0.3), 70, '#f6c453');
      const a3 = fade56(t, tMa - 0.3, tPt, d); topShade(c, a3 * 1.7); arabic(c, 'وإني سميتها مريم', 250, a3, 90); bigWord27(c, '« JE L\'AI NOMMÉE', 370, a3 * ramp(t, tNo - 0.6, 0.3), 70); bigWord27(c, 'MARYAM »', 470, a3 * ramp(t, tMa - 0.2, 0.3), 120, '#f6c453');
      const a4 = fade56(t, tPt - 0.3, null, d); quote56(c, '« SOUS TA PROTECTION »', 'CONTRE SATAN LE BANNI', a4, 260, 66, 62, ramp(t, tSa - 0.5, 0.3)); caption(c, 'elle et sa descendance · Âl-Imran, verset 36', 520, a4 * ramp(t, tBa, 0.3), 30);
    },
  },
  // 5. Allah answered her: every newborn is touched by Satan at birth… except Maryam and her son (Bukhari 3431, Muslim 2366)
  shield: {
    grade: 'rgba(255,230,205,0.05)',
    draw(c, t, d) {
      const tEx = at('shield', 'exauca', 0, 1.2), tPr = at('shield', 'prophete', 0, 2.2), tNn = at('shield', 'nouveau-ne', 0, 5.4), tSa = at('shield', 'satan', 0, 7.2), tSf = at('shield', 'sauf', 0, 9.4), tMa = at('shield', 'maryam', 0, 10.2), tFi = at('shield', 'fils', 0, 11.2);
      const dk = ramp(t, tNn - 0.3, 1.0) * (1 - ramp(t, tSf - 0.2, 0.6)), lit = ramp(t, tSf - 0.2, 0.8);
      const M = push => push(1640, cc => { const o = { x: 440, y: 1640, h: hH56(1640) * 0.95, dir: 1, t: t + 2, light: 1, wind: 0.25, ink: 0.65, pose: 'sit' }; fig(cc, MOTHER56, o); lapBaby56(cc, o, 0.9 + 0.6 * lit);
        const bx = 440 + 34 * o.h / 300, by = 1640 - 92 * o.h / 300; cc.save(); cc.globalCompositeOperation = 'lighter'; glow(cc, bx, by, 200 + 300 * lit, '#fff2cc', 0.2 + 0.25 * lit); cc.restore(); if (lit > 0) lightRings(cc, bx, by, t, 0.7 * lit, 4, 600); });
      shots(c, t, [
        [0, (cc, q) => home56(cc, t, NX56(SUNUP56, { z: lerp(1.05, 1.1, ease(seg(q, 0, tPr))), cy: 1290, items: M, light: { x: 520, a: 0.22 * ramp(t, tEx - 0.3, 0.8), w: 360 } }))],
        [tPr - 0.3, (cc, q) => home56(cc, t, NX56(SUNUP56, { z: lerp(1.9, 2.0, ease(seg(q, 0, tSf - tPr))), cx: 510, cy: 1450, items: M, fg: false, dark: 0.35 * dk }))],
        [tSf - 0.3, (cc, q) => home56(cc, t, NX56(SUNUP56, { z: lerp(1.6, 1.45, ease(seg(q, 0, d - tSf))), cx: 500, cy: 1430, items: M, light: { x: 520, a: 0.25 * lit, w: 320 } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      if (dk > 0) { const v = c.createRadialGradient(W / 2, H * 0.62, 200, W / 2, H * 0.62, H * 0.75); v.addColorStop(0, 'rgba(6,4,10,0)'); v.addColorStop(1, `rgba(6,4,10,${0.55 * dk})`); c.fillStyle = v; c.fillRect(0, 0, W, H); }
      const a1 = fade56(t, 0.05, tPr, d); quote56(c, 'ET ALLAH', 'L\'EXAUÇA', a1, 260, 84, 110, ramp(t, tEx - 0.4, 0.3));
      const a2 = fade56(t, tPr - 0.3, tSf, d); topShade(c, a2 * 1.7); caption(c, 'le Prophète, paix et bénédictions sur lui, a dit :', 260, a2, 32);
      bigWord27(c, 'TOUT NOUVEAU-NÉ', 370, a2 * ramp(t, tNn - 0.4, 0.3), 80); bigWord27(c, 'EST TOUCHÉ PAR SATAN…', 460, a2 * ramp(t, tSa - 0.5, 0.3), 62, '#ffb070');
      const a3 = fade56(t, tSf - 0.3, null, d); quote56(c, '… SAUF MARYAM', 'ET SON FILS', a3, 260, 96, 90, ramp(t, tFi - 0.5, 0.3)); caption(c, 'Bukhari 3431, Muslim 2366', 520, a3 * ramp(t, tFi, 0.3), 30);
    },
  },
  // 6. « So her Lord accepted her with a good acceptance » (37); her mother brought her to the Temple of Jerusalem, to the men of prayer; all wanted her (exegetes)
  accept: {
    grade: 'rgba(250,228,200,0.05)',
    draw(c, t, d) {
      const tAc = at('accept', 'accueil', 0, 1.8), tSe = at('accept', 'selon', 0, 2.6), tEm = at('accept', 'emmena', 0, 4.6), tTe = at('accept', 'temple', 0, 5.6), tHo = at('accept', 'hommes', 0, 7.4), tTo = at('accept', 'tous', 0, 9.2), tOc = at('accept', 'occuper', 0, 10.4);
      const wd = Math.max(0, t - tSe + 0.3) * 70, mx = Math.min(470, -40 + wd), want = ramp(t, tTo - 0.3, 0.8);
      const people = (push, k) => { men56(push, t, { reach: 0.2 + 0.7 * k, hands: k }); mother56(push, t, { x: mx, y: 1560, reach: 0.5 + 0.2 * k, walk: mx < 470 ? stepOf(wd, hC56(1560)) : null }); };
      shots(c, t, [
        [0, (cc, q) => court56(cc, t, NX56(DAWN56, { z: lerp(1.6, 1.7, ease(seg(q, 0, tSe))), cx: DX56, cy: 1000, glow: 1, items: push => men56(push, t, {}) }))],
        [tSe - 0.3, (cc, q) => court56(cc, t, NX56(DAWN56, { z: lerp(1.05, 1.0, ease(seg(q, 0, tTo - tSe))), cy: 1260, items: push => people(push, 0) }))],
        [tTo - 0.3, (cc, q) => court56(cc, t, NX56(DAWN56, { z: lerp(1.45, 1.55, ease(seg(q, 0, d - tTo))), cx: 520, cy: 1380, items: push => people(push, want) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade56(t, 0.05, tSe, d); topShade(c, a1 * 1.7); arabic(c, 'فتقبلها ربها بقبول حسن', 250, a1, 80); bigWord27(c, '« ALLAH L\'ACCUEILLIT', 365, a1, 64); bigWord27(c, 'D\'UN BEL ACCUEIL »', 450, a1 * ramp(t, tAc - 0.5, 0.3), 70, '#f6c453');
      const a2 = fade56(t, tSe - 0.3, tTo, d); quote56(c, 'LE TEMPLE', 'DE JÉRUSALEM', a2 * ramp(t, tEm - 0.4, 0.3), 260, 96, 76, ramp(t, tTe - 0.3, 0.3)); caption(c, 'selon les exégètes', 520, a2, 30);
      const a3 = fade56(t, tTo - 0.3, null, d); quote56(c, 'TOUS VOULAIENT', 'S\'OCCUPER D\'ELLE', a3, 260, 80, 80, ramp(t, tOc - 0.5, 0.3));
    },
  },
  // 7. PROMISE KEPT — they cast their pens (44), the pens of the Torah; in the Jordan the current carried them all away… except one: Zakariya's (exegetes)
  pens: {
    grade: 'rgba(255,230,200,0.05)',
    draw(c, t, d) {
      const tJe = at('pens', 'jeterent', 0, 0.8), tCa = at('pens', 'calames', 0, 1.6), tTo = at('pens', 'torah', 0, 3.8), tSe = at('pens', 'selon', 0, 4.6), tJo = at('pens', 'jourdain', 0, 6.0), tCo = at('pens', 'courant', 0, 7.0), tTs = at('pens', 'tous', 0, 8.4), tSf = at('pens', 'sauf', 0, 9.4), tTe = at('pens', 'tete', 0, 11.0), tZa = at('pens', 'zakariya', 0, 12.8);
      const th = ramp(t, tJe - 0.6, 0.4) * (1 - ramp(t, tJe + 0.3, 0.6)), k = t - tJe, zg = ramp(t, tSf - 0.2, 0.6), up = ramp(t, tTe - 0.6, 0.5);
      const P = { flow: 60, zglow: zg, up, wake: up };
      shots(c, t, [
        [0, (cc, q) => jordan56(cc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, tCo))), cx: 540, cy: 1440, items: push => bankMen56(push, t, { throw: th }), post: pc => pens56(pc, t, k, P) })],
        [tCo - 0.3, (cc, q) => jordan56(cc, t, { z: lerp(2.0, 2.1, ease(seg(q, 0, tSf - tCo))), cx: lerp(560, 640, seg(q, 0, tSf - tCo)), cy: 1330, post: pc => pens56(pc, t, k, P) })],
        [tSf - 0.3, (cc, q) => jordan56(cc, t, { z: lerp(3.0, 3.2, ease(seg(q, 0, tZa - tSf))), cx: 540, cy: 1335, post: pc => pens56(pc, t, k, P) })],
        [tZa - 0.3, (cc, q) => jordan56(cc, t, { z: lerp(1.35, 1.3, ease(seg(q, 0, d - tZa))), cx: 540, cy: 1520, items: push => bankMen56(push, t, { look: 1 }), post: pc => pens56(pc, t, k, P), light: { x: 540, a: 0.2, w: 260 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade56(t, 0.05, tSe, d); topShade(c, a1 * 1.7); arabic(c, 'إذ يلقون أقلامهم', 250, a1, 90); bigWord27(c, 'ILS JETÈRENT', 365, a1, 76); bigWord27(c, 'LEURS CALAMES', 455, a1 * ramp(t, tCa - 0.4, 0.3), 84, '#f6c453');
      caption(c, 'ceux qui écrivaient la Torah · Âl-Imran, verset 44', 525, a1 * ramp(t, tTo - 0.6, 0.3), 30);
      const a2 = fade56(t, tSe - 0.3, tSf, d); quote56(c, 'DANS LE JOURDAIN…', 'LE COURANT LES EMPORTA', a2 * ramp(t, tJo - 0.5, 0.3), 260, 76, 64, ramp(t, tCo - 0.3, 0.3)); caption(c, 'selon les récits (Ibn Kathir, al-Tabari)', 520, a2, 30);
      const a3 = fade56(t, tSf - 0.3, tZa, d); quote56(c, '… SAUF UN', 'QUI LUI TINT TÊTE', a3, 260, 100, 76, ramp(t, tTe - 0.6, 0.3));
      const a4 = fade56(t, tZa - 0.3, null, d); quote56(c, 'CELUI DE', 'ZAKARIYA', a4, 260, 70, 110, 1); caption(c, 'paix sur lui', 520, a4, 32);
    },
  },
  // 8. Zakariya took charge of her (37); he gave her the mihrab, a chamber of the Temple; and Allah made her grow a good growth
  zak: {
    grade: 'rgba(250,228,200,0.05)',
    draw(c, t, d) {
      const tCh = at('zak', 'charge', 0, 2.4), tRe = at('zak', 'reserva', 0, 3.6), tMi = at('zak', 'mihrab', 0, 4.6), tAl = at('zak', 'allah', 0, 6.6), tGr = at('zak', 'grandir', 0, 7.6), tCr = at('zak', 'croissance', 0, 9.4);
      const hand = ramp(t, tCh - 0.8, 1.0);
      const two = push => { const zy = 1560, zh = hC56(zy); push(zy, cc => { fig(cc, ZAK56, { x: 650, y: zy, h: zh, dir: -1, t: t + 6, light: 1.05, wind: 0.3, ink: 0.6, reach: 0.25 + 0.3 * hand }); if (hand > 0.5) offerBundle56(cc, { x: 650, y: zy, h: zh, dir: -1 }, 0.5, 0.9); });
        mother56(push, t, { x: 420, y: 1570, reach: lerp(0.75, 0.2, hand), baby: hand <= 0.5, reach0: 0.2 }); };
      shots(c, t, [
        [0, (cc, q) => court56(cc, t, NX56(DAWN56, { z: lerp(1.5, 1.6, ease(seg(q, 0, tMi))), cx: 540, cy: 1360, items: two, light: { x: 650, a: 0.15, w: 260 } }))],
        [tMi - 0.3, (cc, q) => mihrab56(cc, t, { age: 'girl', z: lerp(1.0, 1.06, ease(seg(q, 0, tGr - tMi))), cy: 1250, dua: false })],
        [tGr - 0.3, (cc, q) => mihrab56(cc, t, { z: lerp(1.35, 1.25, ease(seg(q, 0, d - tGr))), cx: 500, cy: 1340, light: { x: 470, a: 0.15 * ramp(t, tGr, 1), w: 260 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade56(t, 0.05, tMi, d); topShade(c, a1 * 1.7); arabic(c, 'وكفلها زكريا', 250, a1, 96); bigWord27(c, 'ZAKARIYA', 375, a1, 100, '#f6c453'); bigWord27(c, 'LA PRIT EN CHARGE', 465, a1 * ramp(t, tCh - 0.5, 0.3), 64);
      const a2 = fade56(t, tMi - 0.3, tGr, d); quote56(c, 'LE MIHRAB', 'UNE PIÈCE DU TEMPLE', a2, 260, 100, 62, ramp(t, tMi + 0.4, 0.3));
      const a3 = fade56(t, tGr - 0.3, null, d); topShade(c, a3 * 1.7); arabic(c, 'وأنبتها نباتا حسنا', 250, a3, 84); bigWord27(c, 'ELLE GRANDIT', 370, a3, 84); bigWord27(c, 'D\'UNE BELLE CROISSANCE', 460, a3 * ramp(t, tCr - 0.5, 0.3), 60, '#f6c453');
    },
  },
  // 9. every time he entered upon her he found provision: summer fruits in winter (exegetes). « O Maryam, from where is this? » « It is from Allah… without account » (37)
  food: {
    grade: 'rgba(250,225,200,0.05)',
    draw(c, t, d) {
      const tEn = at('food', 'entrait', 0, 1.6), tNo = at('food', 'nourriture', 0, 3.4), tFr = at('food', 'fruits', 0, 4.6), tHi = at('food', 'hiver', 0, 6.4), tMa = at('food', 'maryam', 0, 8.6), tCe = at('food', 'cela', 1, 11.0), tAl = at('food', 'allah', 0, 11.8), tDo = at('food', 'donne', 0, 12.6), tCo = at('food', 'compter', 0, 15.0);
      const zw = Math.min(Math.max(0, t) * 90, 230), zx = 1100 - zw, fruit = ramp(t, tNo - 0.4, 0.8), ask = ramp(t, tMa - 0.3, 0.5);
      const Z = { x: zx, walk: zw < 230 ? stepOf(zw, 560) : null, reach: 0.6 * ask };
      const base = { winter: true, fruit, zak: Z };
      shots(c, t, [
        [0, (cc, q) => mihrab56(cc, t, NX56(base, { z: lerp(1.0, 1.04, ease(seg(q, 0, tFr))), cy: 1260 }))],
        [tFr - 0.3, (cc, q) => mihrab56(cc, t, NX56(base, { z: lerp(2.6, 2.75, ease(seg(q, 0, tHi - tFr))), cx: 690, cy: 1560, fg: false }))],
        [tHi - 0.3, (cc, q) => mihrab56(cc, t, NX56(base, { z: lerp(2.5, 2.65, ease(seg(q, 0, tMa - tHi))), cx: 540, cy: 840, fg: false }))],
        [tMa - 0.3, (cc, q) => mihrab56(cc, t, NX56(base, { z: lerp(1.35, 1.4, ease(seg(q, 0, tCe - tMa))), cx: 640, cy: 1380 }))],
        [tCe - 0.3, (cc, q) => mihrab56(cc, t, NX56(base, { z: lerp(1.75, 1.65, ease(seg(q, 0, d - tCe))), cx: 520, cy: 1380, light: { x: 470, a: 0.2 * ramp(t, tAl - 0.3, 0.8), w: 260 } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade56(t, 0.05, tFr, d); quote56(c, 'CHAQUE FOIS…', 'DE LA NOURRITURE', a1 * ramp(t, tEn - 0.6, 0.3), 260, 92, 80, ramp(t, tNo - 0.4, 0.3)); caption(c, 'il trouvait auprès d\'elle', 520, a1 * ramp(t, tNo - 0.4, 0.3), 32);
      const a2 = fade56(t, tFr - 0.3, tMa, d); quote56(c, 'DES FRUITS D\'ÉTÉ', 'EN PLEIN HIVER', a2, 260, 84, 84, ramp(t, tHi - 0.5, 0.3)); caption(c, 'selon les exégètes (Ibn Kathir)', 520, a2, 30);
      const a3 = fade56(t, tMa - 0.3, tCe, d); topShade(c, a3 * 1.7); arabic(c, 'يا مريم أنى لك هذا', 250, a3, 84); bigWord27(c, '« Ô MARYAM,', 370, a3, 80); bigWord27(c, 'D\'OÙ TE VIENT CELA ? »', 460, a3 * ramp(t, tMa + 0.5, 0.3), 66, '#f6c453');
      const a4 = fade56(t, tCe - 0.3, null, d); topShade(c, a4 * 1.7); arabic(c, 'هو من عند الله', 250, a4, 96); bigWord27(c, '« CELA VIENT D\'ALLAH »', 370, a4, 66, '#f6c453'); bigWord27(c, 'SANS COMPTER', 460, a4 * ramp(t, tCo - 0.6, 0.3), 80);
      caption(c, 'Âl-Imran, verset 37', 525, a4 * ramp(t, tCo, 0.3), 30);
    },
  },
  // 10. PEAK — the angels called her: « O Maryam, Allah has chosen you and purified you, and chosen you above the women of the worlds » (42)
  angels: {
    grade: 'rgba(240,230,215,0.05)',
    draw(c, t, d) {
      const tAn = at('angels', 'anges', 0, 1.0), tMa = at('angels', 'maryam', 0, 3.0), tCh = at('angels', 'choisie', 0, 4.6), tPu = at('angels', 'purifiee', 0, 5.6), tC2 = at('angels', 'choisie', 1, 7.2), tFe = at('angels', 'femmes', 0, 8.6), tMo = at('angels', 'mondes', 0, 9.6);
      const L = ramp(t, tAn - 0.4, 1.4);
      shots(c, t, [
        [0, (cc, q) => mihrab56(cc, t, { night: 0.7, lamp: 0.6, z: lerp(1.05, 1.1, ease(seg(q, 0, tCh))), cy: 1260, rays: L, light: { x: 470, a: 0.3 * L, w: 340 } })],
        [tCh - 0.3, (cc, q) => mihrab56(cc, t, { night: 0.7, lamp: 0.6, z: lerp(1.9, 2.0, ease(seg(q, 0, tFe - tCh))), cx: 470, cy: 1330, rays: 1, light: { x: 470, a: 0.32, w: 300 }, vg: 0.32 })],
        [tFe - 0.3, (cc, q) => mihrab56(cc, t, { night: 0.7, lamp: 0.6, z: lerp(1.0, 0.95, ease(seg(q, 0, d - tFe))), cy: 1250, rays: 1, light: [{ x: 470, a: 0.36, w: 340 }, { x: 540, a: 0.12, w: 700 }] })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade56(t, 0.05, tCh, d); quote56(c, 'LES ANGES', 'L\'APPELÈRENT', a1 * ramp(t, tAn - 0.4, 0.3), 260, 96, 84, ramp(t, tAn + 0.4, 0.3));
      const a2 = fade56(t, tCh - 0.3, tFe, d); topShade(c, a2 * 1.8); arabic(c, 'إن الله اصطفاك وطهرك', 250, a2, 84); bigWord27(c, '« ALLAH T\'A CHOISIE', 365, a2, 72); bigWord27(c, 'ET PURIFIÉE »', 455, a2 * ramp(t, tPu - 0.4, 0.3), 84, '#f6c453');
      const a3 = fade56(t, tFe - 0.3, null, d); topShade(c, a3 * 1.8); arabic(c, 'واصطفاك على نساء العالمين', 250, a3, 76); bigWord27(c, 'AU-DESSUS DES FEMMES', 365, a3, 66); bigWord27(c, 'DES MONDES', 460, a3 * ramp(t, tMo - 0.4, 0.3), 96, '#f6c453');
      caption(c, 'Âl-Imran, verset 42', 530, a3 * ramp(t, tMo, 0.3), 30);
    },
  },
  // 11. the question to the viewer: how many times is her name in the Qur'an? 5, 10, 30? Thirty-four. And a whole sura bears her name
  question: {
    grade: 'rgba(250,228,205,0.04)',
    draw(c, t, d) {
      const tCb = at('question', 'combien', 0, 1.2), tNo = at('question', 'nom', 0, 3.0), tCi = at('question', 'cinq', 0, 5.2), tDi = at('question', 'dix', 0, 5.8), tTr = at('question', 'trente', 0, 6.4), tTq = at('question', 'trente-quatre', 0, 7.2), tSo = at('question', 'sourate', 0, 9.4), tN2 = at('question', 'nom', 1, 10.8);
      const n = 34 * ease(seg(t, tTq - 0.1, tTq + 1.4));
      shots(c, t, [
        [0, (cc, q) => court56(cc, t, NX56(DAWN56, { z: lerp(1.1, 1.15, ease(seg(q, 0, tTq))), cy: 1280, glow: 0.9, items: push => men56(push, t, { only: i => i < 4 }) }))],
        [tTq - 0.3, (cc, q) => mihrab56(cc, t, { night: 0.5, lamp: 1, z: lerp(1.0, 1.05, ease(seg(q, 0, tSo - tTq))), cy: 1260, light: { x: 470, a: 0.15, w: 300 } })],
        [tSo - 0.3, (cc, q) => mihrab56(cc, t, { night: 0.5, lamp: 1, z: lerp(1.8, 1.9, ease(seg(q, 0, d - tSo))), cx: 470, cy: 1340, light: { x: 470, a: 0.22, w: 280 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade56(t, 0.1, tTq, d); quote56(c, 'SELON TOI…', 'COMBIEN DE FOIS SON NOM ?', a1, 260, 96, 58, ramp(t, tCb - 0.3, 0.3)); caption(c, 'dans le Coran · réponds en commentaire', 470, a1 * ramp(t, tNo, 0.3), 32);
      guessRow56(c, [ramp(t, tCi - 0.2, 0.25), ramp(t, tDi - 0.2, 0.25), ramp(t, tTr - 0.2, 0.25)], a1, 620);
      const a2 = fade56(t, tTq - 0.3, tSo, d); count56(c, n, a2, 280); caption(c, 'le nom de Maryam dans le Coran', 620, a2 * ramp(t, tTq + 1.2, 0.3), 32);
      const a3 = fade56(t, tSo - 0.3, null, d); topShade(c, a3 * 1.8); arabic(c, 'سورة مريم', 260, a3, 120); bigWord27(c, 'UNE SOURATE ENTIÈRE', 400, a3, 66); bigWord27(c, 'PORTE SON NOM', 490, a3 * ramp(t, tN2 - 0.5, 0.3), 84, '#f6c453');
    },
  },
  // 12. the lesson: her mother offered Allah what she held most dear. What you entrust to Allah, He never lets it be lost
  lesson: {
    grade: 'rgba(255,230,200,0.05)',
    draw(c, t, d) {
      const tOf = at('lesson', 'offert', 0, 1.2), tCh = at('lesson', 'cher', 0, 3.4), tCo = at('lesson', 'confies', 0, 5.0), tJa = at('lesson', 'jamais', 0, 7.2), tPe = at('lesson', 'perdre', 0, 8.2);
      shots(c, t, [
        [0, (cc, q) => hero56(cc, t, { z: lerp(1.2, 1.3, ease(seg(q, 0, tCo))), cx: 520, cy: 1360 })],
        [tCo - 0.3, (cc, q) => mihrab56(cc, t, { z: lerp(1.1, 1.0, ease(seg(q, 0, d - tCo))), cy: 1260, rays: 0.5, light: { x: 470, a: 0.25, w: 320 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade56(t, 0.1, tCo, d); quote56(c, 'ELLE A OFFERT À ALLAH', 'CE QU\'ELLE AVAIT DE PLUS CHER', a1 * ramp(t, tOf - 0.5, 0.3), 260, 62, 52, ramp(t, tCh - 0.8, 0.3));
      const a2 = fade56(t, tCo - 0.3, null, d); quote56(c, 'CE QUE TU CONFIES À ALLAH', 'NE SE PERD JAMAIS', a2, 260, 56, 80, ramp(t, tJa - 0.5, 0.3));
    },
  },
  cta: {
    grade: 'rgba(250,225,200,0.04)',
    draw(c, t, d) {
      hero56(c, 60 + t, { z: lerp(1.1, 1.04, seg(t, 0, d)), cy: 1250 });
      c.fillStyle = 'rgba(6,8,18,0.34)'; c.fillRect(0, 0, W, H);
      ctaText56(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(250,225,200,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero56(c, 60 + cd + t, { z: lerp(1.04, 1.0, seg(t, 0, d - 0.8)), cy: 1250 }); }
      else hero56(c, 0, { z: 1.0, cy: 1250 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.34 * k})`; c.fillRect(0, 0, W, H);
      ctaText56(c, k);
      flashW(c, 0.2 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts56(c, 1, 0); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero56(c, 3.0, { z: 1.2, cx: 520, cy: 1230 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.9)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS56(c, 1);
      arabic(c, 'مريم', 290, 1, 170);
      textGlow(c, 'Offerte à Allah', W / 2, 440, 'italic 500 66px Lora', '#fff6e0', 1, '#000', 22);
      textGlow(c, 'avant sa naissance', W / 2, 520, 'italic 500 66px Lora', '#fff6e0', 1, '#000', 22);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.88)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      textS(c, 'LA NAISSANCE DE MARYAM', 1700, 1, '700 70px Lora', 70, '#f6c453', 22);
      textGlow(c, 'sourate Âl-Imran, versets 35 à 44', W / 2, 1790, 'italic 500 42px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
