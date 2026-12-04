
// ---------- episode 52 scenes
const DAYR52 = { sky: 'day', sunA: 0.8, sunX: 760, sunY: 620, lush: 1 };
const GOLDR52 = { sky: 'gold', sunA: 0.85, sunX: 860, sunY: 1000, lush: 1 };
const NIGHTR52 = { sky: 'night', night: 1, moon: { x: 820, y: 520, r: 38, ph: 0.75 }, lamps: 1, lush: 0.5 };
const DAWNR52 = { sky: 'dawn', sunA: 0.45, sunX: 900, sunY: 1200, haze: '#f0c8b0', lush: 0.6 };
const LANEG52 = { sky: 'gold', sunA: 0.6, sunX: 250, sunY: 1050 };
// the lane: Ka'b and the people who no longer answer him
function laneKab52(T, o = {}) { return NX52(LANEG52, { walkers: WALK52, fgWalkers: FGW52, kab: { x: 540, y: 1700, dir: 1 } }, o); }
const SCENES = {
  // 1. HOOK — for fifty days a whole city refused to speak to him… until Allah spoke of him in the Qur'an (At-Tawba 118)
  hook: {
    grade: 'rgba(240,210,180,0.04)',
    draw(c, t, d) {
      const tVi = at('hook', 'ville', 0, 2.7), tRe = at('hook', 'refuse', 0, 3.2), tPa = at('hook', 'parole', 0, 4.9), tJu = at('hook', "jusqu'a", 0, 5.8), tAl = at('hook', "qu'allah", 0, 6.5), tCo = at('hook', 'coran', 0, 8.4);
      shots(c, t, [
        [0, (cc, q) => hero52(cc, t, { z: lerp(1.45, 1.55, ease(seg(q, 0, tRe))), cy: lerp(1420, 1400, seg(q, 0, tRe)) })],
        [tRe - 0.25, (cc, q) => hero52(cc, t, { z: lerp(2.3, 2.4, ease(seg(q, 0, tJu - tRe))), cx: 560, cy: 1440 })],
        [tJu - 0.3, (cc, q) => medina52(cc, t, NX52(DAWNR52, { z: lerp(1.15, 1.22, ease(seg(q, 0, d - tJu))), cx: 520, cy: 1380, kab: { x: 470, y: 1730, pose: 'kneel', dua: true },
          light: { x: 470, a: 0.4 * ramp(t, tAl, 1.0), w: 360 }, post: c2 => lightRings(c2, 470, 1440, t, 0.12 * ramp(t, tCo - 0.4, 0.8), 3, 420) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts52(c, 1 - ramp(t, tJu - 0.55, 0.25));
      caption(c, 'toute une ville ne lui parlait plus', 520, (1 - ramp(t, tJu - 0.55, 0.25)) * ramp(t, tVi - 0.3, 0.3), 34);
      const a2 = ramp(t, tJu - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); seriesTag52(c, a2); topShade(c, a2 * 1.5);
      arabic(c, 'وعلى الثلاثة الذين خلفوا', 250, a2, 84);
      bigWord27(c, 'ALLAH A PARLÉ DE LUI', 375, a2 * ramp(t, tAl - 0.3, 0.3), 62, '#f6c453'); bigWord27(c, 'DANS LE CORAN', 460, a2 * ramp(t, tCo - 0.4, 0.3), 70);
    },
  },
  // 2. sura At-Tawba; the open loop: a simple letter, thrown into the fire, showed who he really was
  promise: {
    grade: 'rgba(240,220,190,0.04)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.7), tTa = at('promise', 'at-tawba', 0, 2.8), tLe = at('promise', 'lettre', 0, 5.1), tFe = at('promise', 'feu', 0, 6.3), tVr = at('promise', 'vraiment', 0, 8.5);
      shots(c, t, [
        [0, (cc, q) => medina52(cc, t, NX52(GOLDR52, { z: lerp(1.0, 1.08, ease(seg(q, 0, tLe))), cx: 540, cy: 1330, kab: { x: 470, y: 1730, dir: 1 } }))],
        [tLe - 0.3, (cc, q) => letterClose52(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tFe - tLe))), give: 0.25, open: 0, blur: 16 })],
        [tFe - 0.3, (cc, q) => blurLayer(cc, lerp(12, 5, ramp(q, 0.2, 1.2)), bc => tannur52(bc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, d - tFe))), drop: 0 }), 4)],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = fade52(t, 0.05, tLe, d); topShade(c, a0 * 1.4); arabic(c, 'التوبة', 250, a0, 130); seriesTag52(c, a0);
      bigWord27(c, 'SOURATE AT-TAWBA', 400, a0 * ramp(t, tTa - 0.5, 0.3), 76, '#f6c453'); caption(c, 'une histoire du Coran', 470, a0 * ramp(t, tCo - 0.3, 0.3), 34);
      const a1 = fade52(t, tLe - 0.3, null, d); seriesTag52(c, a1); topShade(c, a1 * 1.5);
      bigWord27(c, 'UNE SIMPLE LETTRE…', 260, a1, 74, '#f6c453'); bigWord27(c, '… JETÉE AU FEU', 355, a1 * ramp(t, tFe - 0.4, 0.3), 74);
      caption(c, 'a montré qui il était vraiment', 425, a1 * ramp(t, tVr - 0.8, 0.3), 34);
    },
  },
  // 3. his name was Ka'b ibn Malik (Bukhari 4418); a burning summer, the call to Tabuk; the dates were ripening; « I'll get ready tomorrow »
  heat: {
    grade: 'rgba(250,225,180,0.05)',
    draw(c, t, d) {
      const tKa = at('heat', "ka'b", 0, 1.2), tRe = at('heat', 'recit', 0, 2.8), tBu = at('heat', 'al-bukhari', 0, 4.3), tEt = at('heat', 'ete', 0, 5.6), tBr = at('heat', 'brulant', 0, 5.8), tPr = at('heat', 'prophete', 0, 6.8),
        tAp = at('heat', 'appela', 1, 9.7), tTa = at('heat', 'tabouk', 0, 11.0), tDa = at('heat', 'dattes', 0, 12.1), tMu = at('heat', 'murissaient', 0, 12.6), tKa2 = at('heat', "ka'b", 1, 13.8), tDe = at('heat', 'demain', 0, 16.4);
      shots(c, t, [
        [0, (cc, q) => lane52(cc, t, laneKab52(t, { z: lerp(1.7, 1.78, ease(seg(q, 0, tEt))), cx: 540, cy: 1400, sky: 'day', sunA: 0.6, sunX: 760, sunY: 700, greet: undefined }))],
        [tEt - 0.3, (cc, q) => medina52(cc, t, NX52(DAYR52, { z: lerp(1.0, 1.07, ease(seg(q, 0, tAp - tEt))), cx: 540, cy: 1300, heat: 1, kab: { x: 470, y: 1730, dir: 1 } }))],
        [tAp - 0.3, (cc, q) => medina52(cc, t, NX52(DAYR52, { z: lerp(1.25, 1.32, ease(seg(q, 0, tDa - tAp))), cx: 980, cy: 1260, heat: 1, kab: { x: 470, y: 1730, dir: 1 }, dim: 0.25 }))],
        [tDa - 0.3, (cc, q) => medina52(cc, t, NX52(DAYR52, { z: lerp(2.9, 3.0, ease(seg(q, 0, tKa2 - tDa))), cx: lerp(240, 280, seg(q, 0, tKa2 - tDa)), cy: 1330, heat: 0.6 }))],
        [tKa2 - 0.3, (cc, q) => medina52(cc, t, NX52(DAYR52, { z: lerp(1.6, 1.68, ease(seg(q, 0, d - tKa2))), cx: 760, cy: 1500, heat: 0.7, shade: true, mat: false, kab: { x: 800, y: 1690, pose: 'sit', dir: -1 } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade52(t, 0.1, tEt, d); topShade(c, a1 * 1.5); arabic(c, 'كعب بن مالك', 250, a1, 110); bigWord27(c, 'KA\'B IBN MALIK', 385, a1 * ramp(t, tKa - 0.4, 0.3), 80, '#f6c453');
      caption(c, 'son récit : Sahih al-Bukhari 4418', 455, a1 * ramp(t, tRe - 0.3, 0.3), 32);
      const a2 = fade52(t, tEt - 0.3, tAp, d); quote52(c, 'UN ÉTÉ', 'BRÛLANT', a2, 260, 80, 90, ramp(t, tBr - 0.4, 0.3)); arabic(c, 'صلى الله عليه وسلم', 500, a2 * ramp(t, tPr - 0.3, 0.3), 64);
      const a3 = fade52(t, tAp - 0.3, tDa, d); topShade(c, a3 * 1.5); bigWord27(c, 'L\'APPEL : TABOUK', 250, a3, 74, '#f6c453'); route52(c, ramp(t, tAp, tTa - tAp + 0.6), a3, 640);
      const a4 = fade52(t, tDa - 0.3, tKa2, d); quote52(c, 'LES DATTES', 'MÛRISSAIENT', a4, 260, 80, 84, ramp(t, tMu - 0.5, 0.3));
      const a5 = fade52(t, tKa2 - 0.3, null, d); topShade(c, a5 * 1.5); bigWord27(c, '« JE ME PRÉPARERAI', 260, a5 * ramp(t, tKa2 + 0.4, 0.3), 66); bigWord27(c, 'DEMAIN »', 350, a5 * ramp(t, tDe - 0.6, 0.3), 92, '#f6c453');
    },
  },
  // 4. every day he put it off; one morning the army had left without him; on its return, more than eighty men who had stayed behind came to excuse
  //    themselves… with lies (Bukhari 4418)
  left: {
    grade: 'rgba(240,220,190,0.05)',
    draw(c, t, d) {
      const tCh = at('left', 'chaque', 0, 0.6), tRe = at('left', 'repoussait', 0, 1.8), tMa = at('left', 'matin', 0, 3.3), tAr = at('left', "l'armee", 0, 3.9), tSa = at('left', 'sans', 0, 5.2), tRt = at('left', 'retour', 0, 6.4),
        tQu = at('left', 'quatre-vingts', 0, 7.6), tEx = at('left', "s'excuser", 0, 10.6), tMe = at('left', 'mensonges', 0, 12.3);
      const days = seg(t, 0, tMa);
      shots(c, t, [
        [0, (cc, q) => medina52(cc, t, NX52({ sky: days < 0.5 ? 'day' : 'gold', to: days < 0.5 ? 'gold' : 'dusk', k: frac52(days * 2), sunA: 0.8, sunX: lerp(800, 160, frac52(days * 2)), sunY: 700 + 300 * frac52(days * 2), lush: 1 },
          { z: lerp(1.6, 1.66, ease(seg(q, 0, tMa))), cx: 760, cy: 1500, shade: true, mat: false, kab: { x: 800, y: 1690, pose: 'sit', dir: -1 } }))],
        [tMa - 0.3, (cc, q) => medina52(cc, t, NX52(DAWNR52, { z: lerp(1.0, 1.1, ease(seg(q, 0, tRt - tMa))), cx: lerp(640, 760, seg(q, 0, tRt - tMa)), cy: 1300, army: 0.35 + 0.55 * seg(t, tMa - 0.3, tRt + 0.3), kab: { x: 470, y: 1730, dir: 1, reach: 0.5 * ramp(t, tSa - 0.4, 0.6) } }))],
        [tRt - 0.3, (cc, q) => lane52(cc, t, NX52(LANEG52, { z: lerp(1.25, 1.32, ease(seg(q, 0, tEx - tRt))), cx: 540, cy: 1380, sky: 'day', sunX: 800, sunY: 700,
          walkers: [0, 1, 2, 3, 4, 5, 6].map(i => ({ who: MED52[i % MED52.length], x0: -350 - i * 130, x1: 1500 - i * 130, y: [1560, 1600, 1640, 1580, 1680, 1620, 1700][i], v: 40, ph: 0.3 })) }))],
        [tEx - 0.3, (cc, q) => mosque52(cc, t, { z: lerp(1.15, 1.22, ease(seg(q, 0, d - tEx))), cx: 640, cy: 1280, group: { reach: 0.7, armUp: 0.5 }, seated: true })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade52(t, 0.1, tMa, d); quote52(c, 'CHAQUE JOUR…', 'IL REPOUSSAIT', a1, 260, 70, 80, ramp(t, tRe - 0.5, 0.3));
      const a2 = fade52(t, tMa - 0.3, tRt, d); quote52(c, 'L\'ARMÉE ÉTAIT PARTIE', 'SANS LUI', a2, 260, 62, 96, ramp(t, tSa - 0.4, 0.3));
      const a3 = fade52(t, tRt - 0.3, tEx, d); topShade(c, a3 * 1.5); bigWord27(c, 'AU RETOUR…', 250, a3, 64); bigWord27(c, 'PLUS DE 80 HOMMES', 345, a3 * ramp(t, tQu - 0.4, 0.3), 74, '#f6c453');
      eighty52(c, ramp(t, tQu - 0.2, 2.2), a3 * ramp(t, tQu - 0.4, 0.3), 620);
      const a4 = fade52(t, tEx - 0.3, null, d); quote52(c, 'DES EXCUSES…', 'DES MENSONGES', a4, 260, 72, 86, ramp(t, tMe - 0.5, 0.3)); caption(c, 'Sahih al-Bukhari 4418', 520, a4, 28);
    },
  },
  // 5. Ka'b told the truth: « I had no excuse. Never was I as strong as that day. » The Prophet ﷺ: « This one has told the truth. Rise, until Allah judges
  //    your case. » (Bukhari 4418) — the Prophet ﷺ is never shown: the frame stops before him, his words = calligraphy
  truth: {
    grade: 'rgba(240,222,195,0.05)',
    draw(c, t, d) {
      const tVe = at('truth', 'verite', 0, 1.7), tAu = at('truth', 'aucune', 0, 3.5), tJa = at('truth', 'jamais', 0, 4.8), tFo = at('truth', 'fort', 0, 6.4), tPr = at('truth', 'prophete', 0, 8.8), tCe = at('truth', 'celui-la', 0, 10.1),
        tVr = at('truth', 'vrai', 0, 11.2), tLe = at('truth', 'leve-toi', 0, 11.9), tJu = at('truth', 'juge', 0, 14.0);
      const dd = Math.min(Math.max(0, t - tLe - 0.4) * 55, 260);
      shots(c, t, [
        [0, (cc, q) => mosque52(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tJa))), cx: 560, cy: 1240, kab: { x: 760, y: 1720, dir: -1 } })],
        [tJa - 0.3, (cc, q) => mosque52(cc, t, { z: lerp(1.7, 1.78, ease(seg(q, 0, tPr - tJa))), cx: 760, cy: 1380, kab: { x: 760, y: 1720, dir: -1, reach: 0.35 * ramp(t, tFo - 0.3, 0.5) } })],
        [tPr - 0.3, (cc, q) => mosque52(cc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, tLe - tPr))), cx: 420, cy: 1260, kab: { x: 760, y: 1720, dir: -1 } })],
        [tLe - 0.3, (cc, q) => mosque52(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, d - tLe))), cx: 760, cy: 1320, kab: { x: 760 + dd, y: 1720, dir: 1, walk: dd > 0 && dd < 260 ? stepOf(dd, 300 + 470 * 0.95) : null } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade52(t, 0.1, tJa, d); topShade(c, a1 * 1.5); bigWord27(c, 'KA\'B DIT LA VÉRITÉ', 250, a1 * ramp(t, tVe - 0.5, 0.3), 70, '#f6c453'); bigWord27(c, '« JE N\'AVAIS', 345, a1 * ramp(t, tAu - 0.6, 0.3), 66); bigWord27(c, 'AUCUNE EXCUSE »', 430, a1 * ramp(t, tAu - 0.1, 0.3), 70);
      const a2 = fade52(t, tJa - 0.3, tPr, d); quote52(c, '« JAMAIS JE N\'AI ÉTÉ', 'AUSSI FORT »', a2, 260, 58, 84, ramp(t, tFo - 0.4, 0.3));
      const a3 = fade52(t, tPr - 0.3, tLe, d); topShade(c, a3 * 1.6); arabic(c, 'صلى الله عليه وسلم', 250, a3, 76); caption(c, 'le Prophète, paix et bénédictions sur lui', 330, a3, 32);
      bigWord27(c, '« CELUI-LÀ', 430, a3 * ramp(t, tCe - 0.4, 0.3), 70); bigWord27(c, 'A DIT VRAI »', 520, a3 * ramp(t, tVr - 0.4, 0.3), 84, '#f6c453');
      const a4 = fade52(t, tLe - 0.3, null, d); quote52(c, '« LÈVE-TOI, JUSQU\'À CE', 'QU\'ALLAH JUGE TON CAS »', a4, 260, 56, 60, ramp(t, tJu - 0.6, 0.3));
    },
  },
  // 6. speaking to them was forbidden (him and two others: Murara, Hilal); he greeted, no one answered; he climbed the wall of the garden of his
  //    cousin Abu Qatada whom he loved so much: not a word; Ka'b went back in tears (Bukhari 4418)
  silence: {
    grade: 'rgba(225,215,205,0.05)',
    draw(c, t, d) {
      const tIn = at('silence', 'interdit', 0, 0.8), tDe = at('silence', 'deux', 0, 3.3), tKa = at('silence', "ka'b", 0, 4.5), tSa = at('silence', 'saluait', 0, 4.8), tPe = at('silence', 'personne', 0, 5.5),
        tEs = at('silence', 'escalada', 0, 7.6), tCo = at('silence', 'cousin', 0, 9.7), tAi = at('silence', 'aimait', 0, 10.8), tMo = at('silence', 'mot', 0, 12.5), tKa2 = at('silence', "ka'b", 1, 13.1), tPl = at('silence', 'pleurant', 0, 14.2);
      const dd = Math.max(0, t - tKa2 + 0.2) * 50;
      shots(c, t, [
        [0, (cc, q) => lane52(cc, t, laneKab52(t, { z: lerp(1.25, 1.3, ease(seg(q, 0, tKa))), cx: 540, cy: 1400 }))],
        [tKa - 0.3, (cc, q) => lane52(cc, t, laneKab52(t, { z: lerp(2.0, 2.08, ease(seg(q, 0, tEs - tKa))), cx: 560, cy: 1440, greet: tSa + 0.1, kab: { x: 540, y: 1700, dir: 1, reach: 0.5 * ramp(t, tSa - 0.2, 0.4) * (1 - ramp(t, tPe + 0.6, 0.6)) } }))],
        [tEs - 0.3, (cc, q) => garden52(cc, t, { z: lerp(1.15, 1.22, ease(seg(q, 0, tMo - tEs))), cx: 520, cy: 1340, sunA: 0.7, greet: tAi - 0.2, kab: { x: 360, reach: 0.5 * ramp(t, tAi - 0.4, 0.4) }, qat: { x: 760, y: 1720, dir: 1 } })],
        [tMo - 0.3, (cc, q) => garden52(cc, t, { z: lerp(1.8, 1.86, ease(seg(q, 0, tKa2 - tMo))), cx: 700, cy: 1480, sunA: 0.7, kab: { x: 360 }, qat: { x: 760, y: 1720, dir: 1 } })],
        [tKa2 - 0.3, (cc, q) => lane52(cc, t, NX52(LANEG52, { z: lerp(1.35, 1.4, ease(seg(q, 0, d - tKa2))), cx: 560, cy: 1420, sky: 'dusk', sunA: 0, lamps: 0.6, dim: 0.25,
          kab: { x: 520 + dd, y: 1700, dir: 1, walk: stepOf(dd, hL52(1700)) }, walkers: WALK52.slice(3, 5) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade52(t, 0.1, tKa, d); topShade(c, a1 * 1.5); bigWord27(c, 'INTERDIT', 250, a1 * ramp(t, tIn - 0.4, 0.3), 92, '#f6c453'); caption(c, 'de leur parler', 330, a1 * ramp(t, tIn, 0.3), 36);
      three52(c, ramp(t, 0.6, 0.4) + ramp(t, tDe - 0.2, 0.4) + ramp(t, tDe + 0.3, 0.4), a1 * ramp(t, tDe - 0.6, 0.3), 620);
      const a2 = fade52(t, tKa - 0.3, tEs, d); quote52(c, 'IL SALUAIT…', 'PERSONNE NE RÉPONDAIT', a2, 260, 76, 62, ramp(t, tPe - 0.4, 0.3)); arabic(c, 'السلام عليكم', 500, a2 * ramp(t, tSa - 0.2, 0.3) * (1 - ramp(t, tPe + 0.4, 0.5)), 80);
      const a3 = fade52(t, tEs - 0.3, tMo, d); topShade(c, a3 * 1.5); bigWord27(c, 'LE JARDIN', 250, a3, 70); bigWord27(c, 'DE SON COUSIN', 335, a3 * ramp(t, tCo - 0.4, 0.3), 70, '#f6c453'); caption(c, 'Abu Qatada, qu\'il aimait tant', 405, a3 * ramp(t, tAi - 0.6, 0.3), 32);
      const a4 = fade52(t, tMo - 0.3, tKa2, d); quote52(c, 'PAS UN MOT', null, a4, 280, 96, 0, 0);
      const a5 = fade52(t, tKa2 - 0.3, null, d); quote52(c, 'KA\'B REPARTIT', 'EN PLEURANT', a5, 260, 70, 84, ramp(t, tPl - 0.5, 0.3));
    },
  },
  // 7. at the market, a man handed him a letter from the king of Ghassan: « your companion has spurned you; come to us, we will comfort you »;
  //    « this too is a trial » — and he threw it into the oven (Bukhari 4418) — PROMISE KEPT: the letter thrown into the fire
  letter: {
    grade: 'rgba(245,225,195,0.05)',
    draw(c, t, d) {
      const tMa = at('letter', 'marche', 0, 1.2), tHo = at('letter', 'homme', 0, 2.0), tTe = at('letter', 'tendit', 0, 2.7), tLe = at('letter', 'lettre', 0, 3.4), tGh = at('letter', 'ghassan', 0, 4.5), tCo = at('letter', 'compagnon', 0, 5.9),
        tDe = at('letter', 'delaisse', 0, 6.8), tVi = at('letter', 'viens', 0, 7.8), tCn = at('letter', 'consolerons', 0, 9.5), tKa = at('letter', "ka'b", 0, 11.2), tEp = at('letter', 'epreuve', 0, 13.8), tJe = at('letter', 'jeta', 0, 15.8), tFo = at('letter', 'four', 0, 16.7);
      const dd = Math.min(Math.max(0, t) * 45, 140);
      shots(c, t, [
        [0, (cc, q) => lane52(cc, t, NX52(LANEG52, { z: lerp(1.3, 1.36, ease(seg(q, 0, tTe))), cx: 600, cy: 1400, sky: 'day', sunX: 760, sunY: 700, market: true, camelX: 1100,
          people: [[NAB52, { x: 840, y: 1660, dir: -1, reach: 0.6 * ramp(t, tTe - 0.4, 0.5) }]], kab: { x: 400 + dd, y: 1690, dir: 1, walk: dd < 140 ? stepOf(dd, hL52(1690)) : null }, walkers: WALK52.slice(0, 2) }))],
        [tTe - 0.3, (cc, q) => letterClose52(cc, t, { z: lerp(1.0, 1.05, ease(seg(q, 0, tKa - tTe))), give: ramp(t, tTe, 0.9), open: ramp(t, tLe + 0.4, 0.8), glow: 0.4 })],
        [tKa - 0.3, (cc, q) => lane52(cc, t, NX52(LANEG52, { z: lerp(2.0, 2.06, ease(seg(q, 0, tJe - tKa))), cx: 560, cy: 1440, sky: 'day', sunX: 760, sunY: 700, market: true, camelX: 1100,
          people: [[NAB52, { x: 840, y: 1660, dir: -1 }]], kab: { x: 540, y: 1690, dir: 1, reach: 0.3 }, fg: false }))],
        [tJe - 0.3, (cc, q) => tannur52(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, d - tJe))), hand: 1, drop: seg(t, tJe - 0.1, tFo + 0.3), burn: seg(t, tFo + 0.2, d + 0.6), ash: ramp(t, tFo + 0.8, 0.8) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade52(t, 0.1, tTe, d); quote52(c, 'AU MARCHÉ…', 'UNE LETTRE', a1, 260, 70, 90, ramp(t, tLe - 0.6, 0.3));
      const a2 = fade52(t, tTe - 0.3, tKa, d); topShade(c, a2 * 1.6); bigWord27(c, 'DU ROI DE GHASSAN', 250, a2 * ramp(t, tGh - 0.5, 0.3), 66, '#f6c453');
      bigWord27(c, '« TON COMPAGNON', 345, a2 * ramp(t, tCo - 0.4, 0.3), 56); bigWord27(c, 'T\'A DÉLAISSÉ…', 420, a2 * ramp(t, tDe - 0.4, 0.3), 56);
      bigWord27(c, 'VIENS CHEZ NOUS »', 495, a2 * ramp(t, tVi - 0.3, 0.3), 56, '#f6c453');
      const a3 = fade52(t, tKa - 0.3, tJe, d); quote52(c, '« ÇA AUSSI,', 'C\'EST UNE ÉPREUVE »', a3, 260, 74, 72, ramp(t, tEp - 0.8, 0.3));
      const a4 = fade52(t, tJe - 0.3, null, d); quote52(c, 'IL LA JETA', 'DANS LE FOUR', a4, 260, 80, 86, ramp(t, tFo - 0.5, 0.3)); caption(c, 'la voilà, la lettre jetée au feu', 520, a4 * ramp(t, tFo + 0.5, 0.4), 32);
    },
  },
  // 8. forty days… then fifty; « the earth, vast as it is, became narrow for them… and they knew there is no refuge from Allah except in Him » (At-Tawba 118)
  narrow: {
    grade: 'rgba(200,210,240,0.05)',
    draw(c, t, d) {
      const tQu = at('narrow', 'quarante', 0, 0.2), tCi = at('narrow', 'cinquante', 0, 2.0), tCo = at('narrow', 'coran', 0, 3.2), tTe = at('narrow', 'terre', 0, 5.0), tVa = at('narrow', 'vaste', 0, 6.0), tEt = at('narrow', 'etroite', 0, 8.2),
        tCm = at('narrow', 'comprirent', 0, 9.6), tRe = at('narrow', 'refuge', 0, 11.2), tLu = at('narrow', 'lui', 0, 13.4);
      const n = t < tCi ? lerp(38, 40, ramp(t, 0, 0.6)) : lerp(40, 50, ease(seg(t, tCi - 0.6, tCi + 0.4)));
      const nk = ease(seg(t, tTe - 0.2, tEt + 0.5)) * (1 - 0.5 * ramp(t, tRe - 0.2, 1.4));
      shots(c, t, [
        [0, (cc, q) => medina52(cc, t, NX52(NIGHTR52, { z: lerp(1.0, 1.06, ease(seg(q, 0, tCo))), cx: 560, cy: 1320, kab: { x: 470, y: 1730, pose: 'sit', dir: 1 }, lampOn: 1 }))],
        [tCo - 0.3, (cc, q) => medina52(cc, t, NX52(NIGHTR52, { z: lerp(1.2, 1.7, ease(seg(q, 0, tCm - tCo))), cx: 480, cy: lerp(1380, 1520, ease(seg(q, 0, tCm - tCo))), kab: { x: 470, y: 1730, pose: 'sit', dir: 1 }, lampOn: 1, narrow: nk }))],
        [tCm - 0.3, (cc, q) => medina52(cc, t, NX52(NIGHTR52, { z: lerp(1.5, 1.45, ease(seg(q, 0, d - tCm))), cx: 480, cy: 1480, kab: { x: 470, y: 1730, pose: 'kneel', dir: 1, dua: true }, lampOn: 1, narrow: nk,
          light: { x: 470, a: 0.32 * ramp(t, tRe - 0.2, 1.2), w: 300 } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade52(t, 0.05, tCo, d); days52(c, n, a1, 300, n >= 49.5 ? 'JOURS' : 'JOURS DE SILENCE');
      const a2 = fade52(t, tCo - 0.3, tCm, d); topShade(c, a2 * 1.6); arabic(c, 'ضاقت عليهم الأرض بما رحبت', 250, a2, 80);
      bigWord27(c, '« LA TERRE, TOUTE VASTE', 370, a2 * ramp(t, tVa - 0.6, 0.3), 54); bigWord27(c, 'LEUR PARUT ÉTROITE »', 450, a2 * ramp(t, tEt - 0.5, 0.3), 62, '#f6c453'); caption(c, 'At-Tawba, verset 118', 510, a2, 28);
      const a3 = fade52(t, tCm - 0.3, null, d); topShade(c, a3 * 1.6); arabic(c, 'لا ملجأ من الله إلا إليه', 250, a3, 84);
      bigWord27(c, 'AUCUN REFUGE CONTRE ALLAH', 370, a3 * ramp(t, tRe - 0.4, 0.3), 50); bigWord27(c, 'QU\'AUPRÈS DE LUI', 450, a3 * ramp(t, tLu - 0.8, 0.3), 70, '#f6c453');
    },
  },
  // 9. EMOTIONAL PEAK — the fiftieth morning, on his roof: a voice cried from the top of Mount Sal': « O Ka'b ibn Malik, rejoice! »; Allah had accepted
  //    their repentance; Ka'b fell prostrate (Bukhari 4418)
  joy: {
    grade: 'rgba(250,228,200,0.05)',
    draw(c, t, d) {
      const tCi = at('joy', 'cinquantieme', 0, 0.4), tTo = at('joy', 'toit', 0, 2.4), tVo = at('joy', 'voix', 0, 3.2), tSa = at('joy', "sal'", 0, 4.9), tO = at('joy', 'o', 0, 5.7), tRj = at('joy', 'rejouis-toi', 0, 7.1),
        tAl = at('joy', 'allah', 0, 8.8), tRp = at('joy', 'repentir', 0, 10.5), tKa = at('joy', "ka'b", 1, 11.5), tPr = at('joy', 'prosterne', 0, 12.2);
      const rx = lerp(-120, 900, seg(t, tO - 0.3, tAl + 0.6)), dawnK = seg(t, 0, d);
      shots(c, t, [
        [0, (cc, q) => medina52(cc, t, NX52(DAWNR52, { sunA: 0.3, sunY: 1240, z: lerp(1.15, 1.2, ease(seg(q, 0, tVo))), cx: 520, cy: 1400, kab: { x: 470, y: 1730, pose: 'sit', dir: -1 } }))],
        [tVo - 0.3, (cc, q) => medina52(cc, t, NX52(DAWNR52, { sunA: 0.35, sunY: 1230, z: lerp(2.1, 2.3, ease(seg(q, 0, tRj - tVo))), cx: lerp(-200, -240, seg(q, 0, 3)), cy: 790, crier: ramp(t, tVo - 0.2, 0.5) }))],
        [tRj - 0.2, (cc, q) => medina52(cc, t, NX52(DAWNR52, { sunA: 0.5, sunY: 1210, z: lerp(1.05, 1.1, ease(seg(q, 0, tKa - tRj))), cx: 520, cy: 1330, crier: 1, rider: { x: rx },
          kab: { x: 470, y: 1730, pose: 'stand', dir: -1, armUp: 0.4 * ramp(t, tRj, 0.6) }, light: { x: 470, a: 0.3 * ramp(t, tAl - 0.2, 1.0), w: 380 } }))],
        [tKa - 0.3, (cc, q) => medina52(cc, t, NX52({ sky: 'dawn', to: 'gold', k: ease(seg(q, 0, d - tKa)), sunA: 0.7, sunX: 900, sunY: lerp(1180, 1120, seg(q, 0, d - tKa)), lush: 0.8 },
          { z: lerp(1.55, 1.62, ease(seg(q, 0, d - tKa))), cx: 520, cy: 1520, kab: { x: 480, y: 1730, pose: ramp(t, tPr - 0.3, 0.2) > 0.5 ? 'prostrate' : 'kneel', dir: -1 },
          light: { x: 480, a: 0.35, w: 360 }, post: c2 => lightRings(c2, 480, 1600, t, 0.14 * ramp(t, tPr, 0.8), 3, 420) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade52(t, 0.1, tVo, d); days52(c, 50, a1, 300, 'LE 50e MATIN');
      const a2 = fade52(t, tVo - 0.3, tAl, d); topShade(c, a2 * 1.6); caption(c, 'du haut du mont Sal\'', 250, a2 * ramp(t, tSa - 0.5, 0.3), 36);
      arabic(c, 'يا كعب بن مالك أبشر', 360, a2 * ramp(t, tO - 0.2, 0.3), 90); bigWord27(c, '« Ô KA\'B IBN MALIK,', 480, a2 * ramp(t, tO - 0.2, 0.3), 62); bigWord27(c, 'RÉJOUIS-TOI ! »', 575, a2 * ramp(t, tRj - 0.3, 0.3), 92, '#f6c453');
      const a3 = fade52(t, tAl - 0.3, tKa, d); quote52(c, 'ALLAH AVAIT ACCEPTÉ', 'LEUR REPENTIR', a3, 260, 62, 92, ramp(t, tRp - 0.5, 0.3));
      const a4 = fade52(t, tKa - 0.3, null, d); topShade(c, a4 * 1.4); bigWord27(c, 'KA\'B TOMBA', 250, a4, 76); bigWord27(c, 'PROSTERNÉ', 345, a4 * ramp(t, tPr - 0.4, 0.3), 92, '#f6c453');
    },
  },
  // 10. the question to the viewer: in his place — an invented excuse… or the truth? « O you who believe, fear Allah and be with the truthful » (At-Tawba 119)
  question: {
    grade: 'rgba(245,225,200,0.05)',
    draw(c, t, d) {
      const tTo = at('question', 'toi', 0, 0.4), tEx = at('question', 'excuse', 0, 2.4), tVe = at('question', 'verite', 0, 4.2), tAl = at('question', 'allah', 0, 5.1), tAp = at('question', 'apres', 0, 6.4), tVo = at('question', 'vous', 0, 7.5), tCr = at('question', 'craignez', 0, 8.7), tVd = at('question', 'veridiques', 0, 11.1);
      shots(c, t, [
        [0, (cc, q) => lane52(cc, t, laneKab52(t, { z: lerp(1.6, 1.68, ease(seg(q, 0, tAl))), cx: 540, cy: 1440, fg: false }))],
        [tAl - 0.3, (cc, q) => medina52(cc, t, NX52(GOLDR52, { z: lerp(1.0, 1.08, ease(seg(q, 0, d - tAl))), cx: 540, cy: 1330, kab: { x: 470, y: 1730, dir: 1 }, light: { x: 540, a: 0.25, w: 520 } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade52(t, 0.1, tAl, d); topShade(c, a1 * 1.6); bigWord27(c, 'ET TOI, À SA PLACE ?', 250, a1, 64);
      bigWord27(c, 'UNE EXCUSE INVENTÉE…', 350, a1 * ramp(t, tEx - 0.4, 0.3), 62); bigWord27(c, '… OU LA VÉRITÉ ?', 440, a1 * ramp(t, tVe - 0.5, 0.3), 76, '#f6c453');
      caption(c, 'réponds en commentaire', 510, a1 * ramp(t, tVe + 0.3, 0.3), 36);
      const a2 = fade52(t, tAl - 0.3, null, d); topShade(c, a2 * 1.6); arabic(c, 'يا أيها الذين آمنوا اتقوا الله وكونوا مع الصادقين', 250, a2, 54);
      bigWord27(c, '« CRAIGNEZ ALLAH,', 370, a2 * ramp(t, tCr - 0.5, 0.3), 62); bigWord27(c, 'ET SOYEZ AVEC', 455, a2 * ramp(t, tVd - 1.2, 0.3), 62); bigWord27(c, 'LES VÉRIDIQUES »', 540, a2 * ramp(t, tVd - 0.5, 0.3), 76, '#f6c453');
      caption(c, 'At-Tawba, verset 119 · juste après l\'histoire', 610, a2 * ramp(t, tAp - 0.3, 0.3), 28);
    },
  },
  // 11. the lesson: a lie may suit you for a day; it is the truth that saves. Ka'b said it himself: « Allah saved me through the truth » (Bukhari 4418)
  lesson: {
    grade: 'rgba(245,228,200,0.06)',
    draw(c, t, d) {
      const tMe = at('lesson', 'mensonge', 0, 0.4), tJo = at('lesson', 'jour', 0, 2.2), tMa = at('lesson', 'mais', 0, 3.0), tVe = at('lesson', 'verite', 0, 3.9), tSa = at('lesson', 'sauve', 0, 4.6), tKa = at('lesson', "ka'b", 0, 5.4), tSv = at('lesson', 'sauve', 1, 8.1), tVe2 = at('lesson', 'verite', 1, 8.9);
      shots(c, t, [
        [0, (cc, q) => lane52(cc, t, laneKab52(t, { z: lerp(1.25, 1.3, ease(seg(q, 0, tMa))), cx: 540, cy: 1400, sky: 'dusk', sunA: 0, lamps: 0.5, dim: 0.2 }))],
        [tMa - 0.3, (cc, q) => medina52(cc, t, NX52(DAYR52, { z: lerp(1.05, 1.12, ease(seg(q, 0, tKa - tMa))), cx: 540, cy: 1320, kab: { x: 470, y: 1730, dir: 1 }, light: { x: 470, a: 0.25 * ramp(t, tSa - 0.3, 0.8), w: 380 } }))],
        [tKa - 0.3, (cc, q) => medina52(cc, t, NX52(GOLDR52, { z: lerp(1.5, 1.42, ease(seg(q, 0, d - tKa))), cx: 520, cy: 1480, kab: { x: 470, y: 1730, dir: 1, dua: true }, light: { x: 470, a: 0.3, w: 360 },
          post: c2 => lightRings(c2, 470, 1440, t, 0.12 * ramp(t, tSv - 0.3, 0.8), 3, 420) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade52(t, 0.1, tMa, d); quote52(c, 'UN MENSONGE', 'T\'ARRANGE UN JOUR', a1, 260, 84, 66, ramp(t, tJo - 0.8, 0.3));
      const a2 = fade52(t, tMa - 0.3, tKa, d); quote52(c, 'C\'EST LA VÉRITÉ', 'QUI SAUVE', a2, 260, 76, 100, ramp(t, tSa - 0.5, 0.3));
      const a3 = fade52(t, tKa - 0.3, null, d); topShade(c, a3 * 1.6); arabic(c, 'إن الله إنما نجاني بالصدق', 250, a3, 84);
      bigWord27(c, '« ALLAH M\'A SAUVÉ', 370, a3 * ramp(t, tSv - 0.5, 0.3), 66); bigWord27(c, 'PAR LA VÉRITÉ »', 455, a3 * ramp(t, tVe2 - 0.4, 0.3), 80, '#f6c453'); caption(c, 'Ka\'b ibn Malik · Sahih al-Bukhari 4418', 520, a3, 28);
    },
  },
  cta: {
    grade: 'rgba(240,210,180,0.04)',
    draw(c, t, d) {
      hero52(c, 60 + t, { z: lerp(1.7, 1.62, seg(t, 0, d)), cy: 1440 });
      c.fillStyle = 'rgba(6,8,18,0.32)'; c.fillRect(0, 0, W, H);
      ctaText52(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(240,210,180,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero52(c, 60 + cd + t, { z: lerp(1.62, 1.45, seg(t, 0, d - 0.8)), cy: lerp(1440, 1420, seg(t, 0, d - 0.8)) }); }
      else hero52(c, 0, { z: 1.45 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.32 * k})`; c.fillRect(0, 0, W, H);
      ctaText52(c, k);
      flashW(c, 0.25 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts52(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero52(c, 2.2, { z: 1.75, cx: 540, cy: 1430 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag52(c, 1);
      textS(c, '50 JOURS', 260, 1, '700 132px Lora', 132, '#f6c453', 24);
      textGlow(c, 'DE SILENCE', W / 2, 385, '700 96px Lora', '#fff6e0', 1, '#000', 24);
      textGlow(c, 'Toute une ville ne lui parlait plus…', W / 2, 475, 'italic 500 44px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'وعلى الثلاثة الذين خلفوا', 1690, 1, 76);
      textGlow(c, 'Ka\'b ibn Malik · sourate At-Tawba 118', W / 2, 1790, 'italic 500 44px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
