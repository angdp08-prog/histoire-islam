
// ---------- episode 59 scenes
// the blind man walking on the valley floor (distance-driven steps, the cane taps once per step); returns the fig options
function walkIum59(t, x0, v, y = 1800, dir = -1, t0 = 0) { const h = hM59(y), dist = Math.max(0, t - t0) * v, st = stepOf(dist, h);
  return { x: x0 + dir * dist, y, h, dir, walk: st, tap: st * Math.PI + 0.6 }; }
const SCENES = {
  // 1. HOOK — a blind man came to ask: « Guide me »… and it is Allah Himself who took his side, in the Qur'an ('Abasa 1-2)
  hook: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const tGu = at('hook', 'guide', 0, 2.2), tAl = at('hook', 'allah', 0, 4.0), tDf = at('hook', 'defense', 0, 5.6), tCo = at('hook', 'coran', 0, 6.6);
      const call = ramp(t, tGu - 0.2, 0.3) * (1 - ramp(t, tAl - 0.8, 0.4)), lit = ease(seg(t, tAl - 0.2, tDf + 0.8));
      shots(c, t, [
        [0, (cc, q) => hero59(cc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, tAl))), call })],
        [tAl - 0.3, (cc, q) => hero59(cc, t, { z: lerp(1.6, 1.7, ease(seg(q, 0, d - tAl))), cx: 760, cy: 1500, fg: false, lit })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts59(c, 1 - ramp(t, tAl - 0.55, 0.25), ramp(t, tGu - 0.4, 0.3));
      const a2 = fade59(t, tAl - 0.3, null, d); topShade(c, a2 * 1.9); seriesTag59(c, a2); arabic(c, 'عبس وتولى', 250, a2, 110);
      bigWord27(c, 'ALLAH A PRIS', 385, a2, 80); bigWord27(c, 'SA DÉFENSE', 475, a2 * ramp(t, tDf - 0.4, 0.3), 84, '#f6c453'); caption(c, 'dans le Coran', 570, a2 * ramp(t, tCo - 0.3, 0.3), 36);
    },
  },
  // 2. the sura 'Abasa; the open loop: years later, it is the voice of this blind man that all Medina waited for, every night, before dawn (blurred)
  promise: {
    grade: 'rgba(245,232,215,0.04)',
    draw(c, t, d) {
      const tSo = at('promise', 'sourate', 0, 1.4), tAb = at('promise', '\'abasa', 0, 2.2), tAn = at('promise', 'annees', 0, 3.4), tVo = at('promise', 'voix', 0, 5.0), tMe = at('promise', 'medine', 0, 7.0), tAu = at('promise', 'aube', 0, 10.0);
      const call = ramp(t, tVo - 0.2, 0.6);
      shots(c, t, [
        [0, (cc, q) => card59(cc, bc => majlis59(bc, t, { z: lerp(1.08, 1.12, ease(seg(q, 0, tAn))), cy: 1270, fg: false, ium: { x: 820, y: 1726, reach: 0.55 } }), 1)],
        [tAn - 0.3, (cc, q) => blurLayer(cc, lerp(16, 7, ease(seg(q, 0, d - tAn))), bc => adhan59(bc, t, { z: lerp(1.05, 1.12, ease(seg(q, 0, d - tAn))), call, stop: call, k: 0.35 + 0.25 * seg(t, tMe, tAu) }), 2)],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = fade59(t, 0.05, tAn, d); seriesTag59(c, a0); arabic(c, 'عبس', 300, a0, 170);
      bigWord27(c, 'SOURATE \'ABASA', 470, a0 * ramp(t, tSo - 0.4, 0.3), 80, '#f6c453'); caption(c, '« Il s\'est renfrogné » · sourate 80 · une histoire du Coran', 545, a0 * ramp(t, tAb - 0.2, 0.3), 32);
      const a1 = fade59(t, tAn - 0.3, null, d); quote59(c, 'DES ANNÉES PLUS TARD…', 'SA VOIX', a1, 260, 70, 100, ramp(t, tVo - 0.4, 0.3)); seriesTag59(c, a1);
      caption(c, 'toute Médine l\'attendait, avant l\'aube', 500, a1 * ramp(t, tMe - 0.3, 0.3), 40, '#f6c453');
    },
  },
  // 3. his name: Abdallah ibn Umm Maktum; he could not see, but he was among the first to believe, in Mecca, when the believers were only a handful
  who: {
    grade: 'rgba(245,232,215,0.04)',
    draw(c, t, d) {
      const tAb = at('who', 'abdallah', 0, 0.8), tMa = at('who', 'maktoum', 0, 2.0), tVo = at('who', 'voyait', 0, 3.0), tPr = at('who', 'premiers', 0, 4.6), tCr = at('who', 'croire', 0, 5.4), tPo = at('who', 'poignee', 0, 8.6);
      const w = walkIum59(t, 1180, 78, 1800, -1);
      shots(c, t, [
        [0, (cc, q) => majlis59(cc, t, { majlis: false, z: 2.4, cx: w.x - 80, cy: 1770, fg: false, ium: w })],
        [tVo - 0.3, (cc, q) => majlis59(cc, t, { majlis: false, z: 1.35, cx: w.x + 60, cy: 1520, ium: w })],
        [tPr - 0.3, (cc, q) => few59(cc, t, { z: lerp(1.2, 1.26, ease(seg(q, 0, d - tPr))), dua: true })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade59(t, 0.05, tPr, d); if (a1 > 0) { topShade(c, a1 * 1.9); seriesTag59(c, a1); arabic(c, 'عبد الله ابن أم مكتوم', 250, a1 * ramp(t, tAb - 0.4, 0.3), 74);
        bigWord27(c, 'ABDALLAH', 370, a1 * ramp(t, tAb - 0.4, 0.3), 80); bigWord27(c, 'IBN UMM MAKTOUM', 460, a1 * ramp(t, tMa - 0.6, 0.3), 70, '#f6c453'); caption(c, 'il ne voyait pas', 560, a1 * ramp(t, tVo - 0.3, 0.3), 38); }
      const a2 = fade59(t, tPr - 0.3, null, d); quote59(c, 'PARMI LES PREMIERS', 'À CROIRE', a2, 260, 76, 96, ramp(t, tCr - 0.4, 0.3)); caption(c, 'à La Mecque, quand ils n\'étaient qu\'une poignée', 500, a2 * ramp(t, tPo - 0.6, 0.3), 34);
    },
  },
  // 4. one day the Prophet ﷺ (never shown) was speaking with chiefs of Quraysh (At-Tirmidhi 3331, the exegetes); he so hoped they would believe, and all their people with them
  council: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const tPr = at('council', 'prophete', 0, 1.0), tPa = at('council', 'parlait', 0, 3.4), tCh = at('council', 'chefs', 0, 4.4), tEs = at('council', 'esperait', 0, 6.0), tCr = at('council', 'croient', 0, 7.2), tPe = at('council', 'peuple', 0, 8.4);
      shots(c, t, [
        [0, (cc, q) => majlis59(cc, t, { z: lerp(1.0, 1.04, ease(seg(q, 0, tPr))), cy: 1290 })],
        [tPr - 0.3, (cc, q) => card59(cc, bc => majlis59(bc, t, { z: 1.2, cx: 420, cy: 1420, fg: false }), 1)],
        [tPa - 0.3, (cc, q) => majlis59(cc, t, { z: lerp(1.85, 1.9, ease(seg(q, 0, tEs - tPa))), cx: 320, cy: 1560, fg: false })],
        [tEs - 0.3, (cc, q) => majlis59(cc, t, { z: lerp(1.3, 1.25, ease(seg(q, 0, d - tEs))), cx: 455, cy: 1420, glowNob: 0.8 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade59(t, 0.05, tPr, d); quote59(c, 'UN JOUR…', '', a1, 260, 96, 80, 0); seriesTag59(c, a1);
      const a2 = fade59(t, tPr - 0.3, tPa, d); if (a2 > 0) { arabic(c, 'صلى الله عليه وسلم', 640, a2, 80); bigWord27(c, 'LE PROPHÈTE', 790, a2, 88); caption(c, 'paix et bénédictions sur lui', 870, a2, 38); }
      const a3 = fade59(t, tPa - 0.3, tEs, d); quote59(c, 'PARLAIT AVEC', 'DES CHEFS DE QURAYSH', a3, 260, 80, 70, ramp(t, tCh - 0.4, 0.3)); caption(c, 'selon at-Tirmidhi 3331 et les exégètes', 500, a3 * ramp(t, tCh, 0.3), 30);
      const a4 = fade59(t, tEs - 0.3, null, d); quote59(c, 'IL ESPÉRAIT TANT', 'QU\'ILS CROIENT', a4, 260, 80, 92, ramp(t, tCr - 0.4, 0.3)); caption(c, 'et tout leur peuple avec eux', 500, a4 * ramp(t, tPe - 0.3, 0.3), 38, '#f6c453');
    },
  },
  // 5. then the blind man arrives; he does not know they are busy, and insists: « O Messenger of Allah, guide me! » (At-Tirmidhi 3331)
  arrive: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const tAv = at('arrive', 'aveugle', 0, 1.2), tSa = at('arrive', 'sait', 0, 2.8), tOc = at('arrive', 'occupes', 0, 4.2), tIn = at('arrive', 'insiste', 0, 5.2), tEn = at('arrive', 'encore', 0, 6.0), tMe = at('arrive', 'messager', 0, 7.8), tGu = at('arrive', 'guide', 0, 9.2);
      const y = 1726, h = hM59(y), dist = 430 * ease(seg(t, 0.1, tSa - 0.1)), st = stepOf(dist, h), wk = { x: 1250 - dist, y, h, dir: -1, walk: st, tap: st * Math.PI + 0.6 };
      const still = { x: 820, y, h, dir: -1, tap: 0.6 + Math.max(0, t - tSa) * 2.2 };
      const call = ramp(t, tIn - 0.2, 0.3), reach = 0.55 * ramp(t, tIn - 0.4, 0.4);
      shots(c, t, [
        [0, (cc, q) => majlis59(cc, t, { z: lerp(1.0, 1.03, ease(seg(q, 0, tSa))), cy: 1290, ium: wk })],
        [tSa - 0.3, (cc, q) => majlis59(cc, t, { z: lerp(2.2, 2.3, ease(seg(q, 0, tIn - tSa))), cx: 800, cy: 1640, fg: false, ium: still })],
        [tIn - 0.3, (cc, q) => majlis59(cc, t, { z: lerp(1.55, 1.6, ease(seg(q, 0, tMe - tIn))), cx: 640, cy: 1500, ium: { x: 820, y, reach, call }, fg: false })],
        [tMe - 0.3, (cc, q) => hero59(cc, t, { z: lerp(1.22, 1.16, ease(seg(q, 0, d - tMe))), call: ramp(t, tGu - 0.3, 0.3) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade59(t, 0.05, tSa, d); quote59(c, 'C\'EST ALORS', 'QUE L\'AVEUGLE ARRIVE', a1, 260, 80, 72, ramp(t, tAv - 0.4, 0.3));
      const a2 = fade59(t, tSa - 0.3, tIn, d); quote59(c, 'IL NE SAIT PAS', 'QU\'ILS SONT OCCUPÉS', a2, 260, 80, 72, ramp(t, tOc - 0.5, 0.3));
      const a3 = fade59(t, tIn - 0.3, tMe, d); quote59(c, 'IL INSISTE…', 'ENCORE ET ENCORE', a3, 260, 90, 80, ramp(t, tEn - 0.4, 0.3));
      const a4 = fade59(t, tMe - 0.3, null, d); topShade(c, a4 * 1.9); arabic(c, 'يا رسول الله أرشدني', 250, a4, 84);
      bigWord27(c, '« Ô MESSAGER D\'ALLAH,', 370, a4, 62); bigWord27(c, 'GUIDE-MOI ! »', 465, a4 * ramp(t, tGu - 0.4, 0.3), 96, '#f6c453'); caption(c, 'at-Tirmidhi 3331', 540, a4 * ramp(t, tGu + 0.3, 0.3), 30);
    },
  },
  // 6. the Prophet ﷺ frowns and turns to the chiefs (card over a blurred background, he is never shown); the blind man sees nothing of that face; but Allah saw everything
  frown: {
    grade: 'rgba(225,220,235,0.04)',
    draw(c, t, d) {
      const tFr = at('frown', 'fronce', 0, 1.0), tTo = at('frown', 'tourne', 0, 2.6), tCh = at('frown', 'chefs', 0, 3.4), tAv = at('frown', 'aveugle', 0, 4.2), tVo = at('frown', 'voit', 0, 5.0), tVi = at('frown', 'visage', 0, 6.0), tMa = at('frown', 'mais', 0, 6.8), tTu = at('frown', 'tout', 0, 7.8);
      shots(c, t, [
        [0, (cc, q) => card59(cc, bc => majlis59(bc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, tAv))), cx: 480, cy: 1400, fg: false, ium: { x: 820, y: 1726, reach: 0.4 } }), 1)],
        [tAv - 0.3, (cc, q) => majlis59(cc, t, { z: lerp(1.9, 2.0, ease(seg(q, 0, tMa - tAv))), cx: 800, cy: 1520, fg: false, dark: 0.12, ium: { x: 820, y: 1726, reach: 0.3 * (1 - ramp(t, tVo, 1.2)) } })],
        [tMa - 0.3, (cc, q) => majlis59(cc, t, { z: lerp(0.98, 1.02, ease(seg(q, 0, d - tMa))), cy: 1230, ium: { x: 820, y: 1726, reach: 0.15 }, light: { x: 540, a: 0.12 * ramp(t, tTu - 0.6, 0.8), w: 700 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade59(t, 0.05, tAv, d); if (a1 > 0) { seriesTag59(c, a1); caption(c, 'le Prophète, paix et bénédictions sur lui,', 600, a1, 36); bigWord27(c, 'FRONCE LES SOURCILS…', 720, a1 * ramp(t, tFr - 0.3, 0.3), 70);
        bigWord27(c, 'ET SE TOURNE', 830, a1 * ramp(t, tTo - 0.4, 0.3), 70, '#f6c453'); bigWord27(c, 'VERS LES CHEFS', 920, a1 * ramp(t, tCh - 0.4, 0.3), 70, '#f6c453'); }
      const a2 = fade59(t, tAv - 0.3, tMa, d); quote59(c, 'L\'AVEUGLE, LUI,', 'NE VOIT RIEN', a2, 260, 76, 96, ramp(t, tVo - 0.4, 0.3)); caption(c, 'de ce visage', 500, a2 * ramp(t, tVi - 0.3, 0.3), 40);
      const a3 = fade59(t, tMa - 0.3, null, d); quote59(c, 'MAIS ALLAH', 'A TOUT VU', a3, 260, 90, 100, ramp(t, tTu - 0.4, 0.3));
    },
  },
  // 7. then Allah reveals: « He frowned and turned away, because the blind man came to him. And what would make you know? Perhaps he would purify himself » ('Abasa 1-3)
  reveal: {
    grade: 'rgba(255,240,215,0.05)',
    draw(c, t, d) {
      const tRe = at('reveal', 'revele', 0, 1.0), tRf = at('reveal', 'renfrogne', 0, 2.2), tDe = at('reveal', 'detourne', 0, 3.6), tAv = at('reveal', 'aveugle', 0, 5.2), tQu = at('reveal', 'qui', 0, 6.8), tPu = at('reveal', 'purifier', 0, 9.6);
      const lit = ease(seg(t, 0, tRf + 1)), n = ramp(t, tRf - 0.2, 0.4) + ramp(t, tAv - 0.2, 0.4) + ramp(t, tQu - 0.2, 0.4) + ramp(t, tPu - 0.2, 0.4);
      shots(c, t, [
        [0, (cc, q) => majlis59(cc, t, { z: lerp(0.98, 1.03, ease(seg(q, 0, tRf))), cy: 1220, ium: { x: 820, y: 1726, reach: 0.2 }, light: { x: 560, a: 0.16 * lit, w: 800 } })],
        [tRf - 0.3, (cc, q) => majlis59(cc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, tQu - tRf))), cx: 560, cy: 1380, dark: 0.18, ium: { x: 820, y: 1726, reach: 0.2 }, light: { x: 560, a: 0.14, w: 800 } })],
        [tQu - 0.3, (cc, q) => hero59(cc, t, { z: lerp(1.5, 1.6, ease(seg(q, 0, d - tQu))), cx: 760, cy: 1480, fg: false, lit: 1, dark: 0.12 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade59(t, 0.05, tRf, d); quote59(c, 'ALORS ALLAH', 'RÉVÈLE :', a1, 260, 90, 100, ramp(t, tRe - 0.4, 0.3)); seriesTag59(c, a1);
      const a2 = fade59(t, tRf - 0.3, tQu, d); shade59(c, a2, 700); arabic(c, 'عبس وتولى أن جاءه الأعمى', 250, a2, 70);
      bigWord27(c, '« IL S\'EST RENFROGNÉ', 370, a2, 64); bigWord27(c, 'ET IL S\'EST DÉTOURNÉ,', 455, a2 * ramp(t, tDe - 0.4, 0.3), 64, '#f6c453'); bigWord27(c, 'PARCE QUE L\'AVEUGLE EST VENU À LUI »', 530, a2 * ramp(t, tAv - 0.4, 0.3), 40, '#f6c453');
      const a3 = fade59(t, tQu - 0.3, null, d); shade59(c, a3, 760); arabic(c, 'وما يدريك لعله يزكى', 250, a3, 86);
      bigWord27(c, '« QUI TE DIT', 370, a3, 70); bigWord27(c, 'QU\'IL NE CHERCHAIT PAS', 455, a3 * ramp(t, tQu + 0.3, 0.3), 62, '#f6c453'); bigWord27(c, 'À SE PURIFIER ? »', 540, a3 * ramp(t, tPu - 0.6, 0.3), 70, '#f6c453'); caption(c, '\'Abasa, versets 1 à 3', 610, a3 * ramp(t, tPu, 0.3), 30);
      verses59(c, n, fade59(t, tRf - 0.3, null, d), 1670);
    },
  },
  // 8. « As for him who thinks himself without need, to him you give attention… But he who came to you striving, while he fears, from him you are distracted. No! It is a reminder » (5-11)
  verses: {
    grade: 'rgba(255,236,210,0.04)',
    draw(c, t, d) {
      const tSu = at('verses', 'suffit', 0, 1.0), tDv = at('verses', 'au-devant', 0, 2.6), tVi = at('verses', 'vient', 0, 4.4), tEm = at('verses', 'empressement', 0, 5.6), tCr = at('verses', 'crainte', 0, 7.0), tDe = at('verses', 'detournes', 0, 8.4), tNo = at('verses', 'non', 0, 9.4), tRa = at('verses', 'rappel', 0, 10.8);
      const n = 4 + 2 * ramp(t, tSu - 0.2, 0.4) + 2 * ramp(t, tVi - 0.2, 0.4) + ramp(t, tCr - 0.2, 0.4) + ramp(t, tDe - 0.2, 0.4) + ramp(t, tNo - 0.2, 0.4);
      const w = walkIum59(t, 1240, 118, 1726, -1, tVi - 0.6);
      shots(c, t, [
        [0, (cc, q) => majlis59(cc, t, { nobles: 'stand', z: lerp(1.5, 1.55, ease(seg(q, 0, tVi))), cx: 400, cy: 1440, glowNob: 0.7, nob: i => ({ reach: i === 1 ? 0.3 : 0 }) })],
        [tVi - 0.3, (cc, q) => majlis59(cc, t, { z: 1.45, cx: clamp(w.x + 40, 640, 1100), cy: 1450, ium: w, glowIum: 0.6, fg: false })],
        [tNo - 0.3, (cc, q) => hero59(cc, t, { z: lerp(1.2, 1.15, ease(seg(q, 0, d - tNo))), lit: 0.8 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade59(t, 0.05, tVi, d); shade59(c, a1, 700); arabic(c, 'أما من استغنى فأنت له تصدى', 250, a1, 64);
      bigWord27(c, '« CELUI QUI SE SUFFIT', 370, a1 * ramp(t, tSu - 0.6, 0.3), 62); bigWord27(c, 'À LUI-MÊME,', 450, a1 * ramp(t, tSu - 0.2, 0.3), 62); bigWord27(c, 'TU VAS AU-DEVANT DE LUI', 530, a1 * ramp(t, tDv - 0.6, 0.3), 56, '#f6c453');
      const a2 = fade59(t, tVi - 0.3, tNo, d); shade59(c, a2, 800); arabic(c, 'وأما من جاءك يسعى وهو يخشى', 250, a2, 64);
      bigWord27(c, 'ET CELUI QUI VIENT À TOI', 365, a2, 56); bigWord27(c, 'AVEC EMPRESSEMENT,', 445, a2 * ramp(t, tEm - 0.4, 0.3), 60, '#f6c453'); bigWord27(c, 'PLEIN DE CRAINTE,', 525, a2 * ramp(t, tCr - 0.4, 0.3), 60, '#f6c453');
      bigWord27(c, 'TU T\'EN DÉTOURNES ? »', 605, a2 * ramp(t, tDe - 0.4, 0.3), 56);
      const a3 = fade59(t, tNo - 0.3, null, d); topShade(c, a3 * 1.9); arabic(c, 'كلا إنها تذكرة', 250, a3, 110);
      bigWord27(c, '« NON !', 390, a3, 96); bigWord27(c, 'CECI EST UN RAPPEL »', 485, a3 * ramp(t, tRa - 0.5, 0.3), 74, '#f6c453'); caption(c, '\'Abasa, versets 5 à 11', 555, a3 * ramp(t, tRa, 0.3), 30);
      verses59(c, n, fade59(t, 0.05, null, d), 1670);
    },
  },
  // 9. (exegetes) the Prophet ﷺ then welcomed him: « Welcome to the one for whom my Lord reproached me »; several times he left him in charge of Medina and the prayer (Abu Dawud 595, 2931)
  honor: {
    grade: 'rgba(255,236,210,0.04)',
    draw(c, t, d) {
      const tEx = at('honor', 'exegetes', 0, 0.8), tAc = at('honor', 'accueillait', 0, 2.2), tBi = at('honor', 'bienvenue', 0, 4.2), tSg = at('honor', 'seigneur', 0, 6.2), tRp = at('honor', 'reproche', 0, 7.4), tPl = at('honor', 'plusieurs', 0, 8.8), tCo = at('honor', 'confia', 0, 10.8), tMe = at('honor', 'medine', 0, 11.6), tPi = at('honor', 'priere', 0, 12.4);
      const y = 1730, h = hM59(y), dist = 380 * ease(seg(t, 0.1, tBi - 0.2)), st = stepOf(dist, h), wk = { x: 1200 - dist, y, h, dir: -1, walk: st, tap: st * Math.PI + 0.6 };
      shots(c, t, [
        [0, (cc, q) => majlis59(cc, t, { nobles: 'none', z: lerp(1.2, 1.25, ease(seg(q, 0, tBi))), cx: 640, cy: 1420, ium: wk, glowIum: 0.5, dusk: 0.6 })],
        [tBi - 0.3, (cc, q) => card59(cc, bc => majlis59(bc, t, { nobles: 'none', z: 1.3, cx: 640, cy: 1440, fg: false, ium: { x: 820, y, dir: -1 }, dusk: 0.6 }), 1)],
        [tPl - 0.3, (cc, q) => mosque59(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tPi - tPl))), cx: 580, cy: 1180 })],
        [tPi - 0.3, (cc, q) => mosque59(cc, t, { z: lerp(1.5, 1.56, ease(seg(q, 0, d - tPi))), cx: 420, cy: 1280, raise: ramp(t, tPi + 0.2, 0.5) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade59(t, 0.05, tBi, d); quote59(c, 'ENSUITE…', 'IL L\'ACCUEILLAIT', a1, 260, 90, 80, ramp(t, tAc - 0.4, 0.3)); caption(c, 'selon les exégètes (al-Qurtubi, al-Baghawi)', 500, a1 * ramp(t, tEx - 0.2, 0.3), 30);
      const a2 = fade59(t, tBi - 0.3, tPl, d); if (a2 > 0) { arabic(c, 'مرحبا بمن عاتبني فيه ربي', 620, a2, 78); bigWord27(c, '« BIENVENUE À CELUI', 760, a2, 66);
        bigWord27(c, 'POUR QUI MON SEIGNEUR', 850, a2 * ramp(t, tSg - 0.5, 0.3), 62, '#f6c453'); bigWord27(c, 'M\'A FAIT UN REPROCHE »', 940, a2 * ramp(t, tRp - 0.5, 0.3), 62, '#f6c453'); caption(c, 'parole du Prophète, paix et bénédictions sur lui, selon les exégètes', 1020, a2 * ramp(t, tRp, 0.3), 26); }
      const a3 = fade59(t, tPl - 0.3, null, d); quote59(c, 'IL LUI CONFIA MÉDINE', 'ET LA PRIÈRE', a3 * ramp(t, tCo - 0.5, 0.3), 260, 70, 90, ramp(t, tPi - 0.4, 0.3)); seriesTag59(c, a3);
      caption(c, 'plusieurs fois, en son absence · Abu Dawud 595, 2931', 500, a3 * ramp(t, tMe, 0.3), 30);
    },
  },
  // 10. PROMISE KEPT — in Medina he became a muezzin: « Eat and drink until Ibn Umm Maktum calls » (Bukhari 617); on fasting days the whole town waited for the voice of a blind man
  adhan: {
    grade: 'rgba(225,215,240,0.04)',
    draw(c, t, d) {
      const tMu = at('adhan', 'muezzin', 0, 1.6), tPr = at('adhan', 'prophete', 0, 2.4), tMa = at('adhan', 'mangez', 0, 3.6), tAp = at('adhan', 'appel', 0, 5.4), tMk = at('adhan', 'maktoum', 0, 6.6), tJo = at('adhan', 'jours', 0, 7.8), tVi = at('adhan', 'ville', 0, 9.4), tVo = at('adhan', 'voix', 0, 11.0), tAv = at('adhan', 'aveugle', 0, 11.6);
      const point = ramp(t, tJo + 0.4, 0.6), call = ramp(t, tVo - 0.3, 0.8), kk = 0.3 + 0.35 * seg(t, tJo, d);
      shots(c, t, [
        [0, (cc, q) => adhan59(cc, t, { z: lerp(1.0, 1.05, ease(seg(q, 0, tPr))), k: 0.25 })],
        [tPr - 0.3, (cc, q) => card59(cc, bc => adhan59(bc, t, { z: 1.15, cx: 600, cy: 1480, k: 0.25 }), 1)],
        [tJo - 0.3, (cc, q) => adhan59(cc, t, { z: lerp(1.4, 1.45, ease(seg(q, 0, tVo - tJo))), cx: 720, cy: 1500, point, k: kk })],
        [tVo - 0.5, (cc, q) => adhan59(cc, t, { z: lerp(1.08, 1.0, ease(seg(q, 0, d - tVo))), point: 1, call, stop: ramp(t, tVo + 0.4, 0.8), k: kk })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade59(t, 0.05, tPr, d); quote59(c, 'À MÉDINE,', 'IL DEVINT MUEZZIN', a1, 260, 90, 80, ramp(t, tMu - 0.4, 0.3)); seriesTag59(c, a1);
      const a2 = fade59(t, tPr - 0.3, tJo, d); if (a2 > 0) { arabic(c, 'كلوا واشربوا حتى ينادي ابن أم مكتوم', 620, a2, 64); bigWord27(c, 'LE PROPHÈTE DISAIT :', 740, a2, 52); caption(c, 'paix et bénédictions sur lui', 800, a2, 30);
        bigWord27(c, '« MANGEZ ET BUVEZ', 900, a2 * ramp(t, tMa - 0.4, 0.3), 70, '#f6c453'); bigWord27(c, 'JUSQU\'À L\'APPEL', 990, a2 * ramp(t, tAp - 0.4, 0.3), 70, '#f6c453'); bigWord27(c, 'D\'IBN UMM MAKTOUM »', 1080, a2 * ramp(t, tMk - 0.5, 0.3), 70, '#f6c453');
        caption(c, 'Sahih al-Bukhari 617', 1160, a2 * ramp(t, tMk, 0.3), 30); }
      const a3 = fade59(t, tJo - 0.3, tVo - 0.2, d); quote59(c, 'LES JOURS DE JEÛNE…', 'TOUTE LA VILLE ATTENDAIT', a3, 260, 76, 62, ramp(t, tVi - 0.4, 0.3));
      caption(c, 'il n\'appelait que lorsqu\'on lui disait : « C\'est l\'aube ! » · Bukhari 617', 500, a3 * ramp(t, tJo + 0.6, 0.3), 26);
      const a4 = fade59(t, tVo - 0.5, null, d); quote59(c, 'LA VOIX', 'D\'UN AVEUGLE', a4, 260, 100, 96, ramp(t, tAv - 0.4, 0.3)); seriesTag59(c, a4);
    },
  },
  // 11. the question to the viewer: who would you have listened to first? the chiefs… or the blind man? → « the noblest of you with Allah is the most pious » (Al-Hujurat 13)
  question: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const tEc = at('question', 'ecoute', 0, 2.4), tCh = at('question', 'chefs', 0, 4.2), tAv = at('question', 'aveugle', 0, 5.4), tCo = at('question', 'coran', 0, 6.4), tNo = at('question', 'noble', 0, 8.2), tAl = at('question', 'allah', 0, 9.8), tPi = at('question', 'pieux', 0, 11.2);
      shots(c, t, [
        [0, (cc, q) => majlis59(cc, t, { z: lerp(1.0, 1.04, ease(seg(q, 0, tCh))), cy: 1290, ium: { x: 820, y: 1726, reach: 0.45 } })],
        [tCh - 0.3, (cc, q) => majlis59(cc, t, { z: lerp(1.6, 1.65, ease(seg(q, 0, tAv - tCh))), cx: 370, cy: 1520, glowNob: 1, fg: false })],
        [tAv - 0.3, (cc, q) => majlis59(cc, t, { z: lerp(1.6, 1.65, ease(seg(q, 0, tCo - tAv))), cx: 790, cy: 1520, ium: { x: 820, y: 1726, reach: 0.45 }, glowIum: 1, fg: false })],
        [tCo - 0.3, (cc, q) => hero59(cc, t, { z: lerp(1.2, 1.15, ease(seg(q, 0, d - tCo))), lit: ramp(t, tPi - 0.6, 0.8) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade59(t, 0.1, tCo, d); quote59(c, 'ET TOI…', 'QUI AURAIS-TU ÉCOUTÉ ?', a1, 260, 96, 66, ramp(t, tEc - 0.6, 0.3)); seriesTag59(c, a1); caption(c, 'réponds en commentaire', 500, a1 * ramp(t, tEc + 0.3, 0.3), 34);
      guess59(c, [ramp(t, tCh - 0.2, 0.25), ramp(t, tAv - 0.2, 0.25)], a1, 650);
      const a2 = fade59(t, tCo - 0.3, null, d); topShade(c, a2 * 1.9); arabic(c, 'إن أكرمكم عند الله أتقاكم', 250, a2, 84);
      bigWord27(c, '« LE PLUS NOBLE D\'ENTRE VOUS', 370, a2 * ramp(t, tNo - 0.5, 0.3), 54); bigWord27(c, 'AUPRÈS D\'ALLAH,', 450, a2 * ramp(t, tAl - 0.4, 0.3), 66, '#f6c453'); bigWord27(c, 'C\'EST LE PLUS PIEUX »', 535, a2 * ramp(t, tPi - 0.5, 0.3), 70, '#f6c453');
      caption(c, 'Al-Hujurat, verset 13', 625, a2 * ramp(t, tPi, 0.3), 30);
    },
  },
  // 12. the lesson: judge no one by rank or appearance: the one everyone ignores may be the closest to Allah
  lesson: {
    grade: 'rgba(255,236,205,0.05)',
    draw(c, t, d) {
      const tRa = at('lesson', 'rang', 0, 1.6), tAp = at('lesson', 'apparence', 0, 2.6), tCe = at('lesson', 'celui', 0, 3.6), tIg = at('lesson', 'ignore', 0, 4.6), tPr = at('lesson', 'proche', 0, 6.6);
      shots(c, t, [
        [0, (cc, q) => majlis59(cc, t, { z: lerp(1.7, 1.75, ease(seg(q, 0, tCe))), cx: 330, cy: 1540, fg: false, dark: 0.08, glowNob: 0.6 })],
        [tCe - 0.3, (cc, q) => hero59(cc, t, { z: lerp(1.25, 1.35, ease(seg(q, 0, d - tCe))), cx: 740, cy: 1440, fg: false, lit: ramp(t, tIg - 0.3, 1.2), nobLight: 0.7 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade59(t, 0.05, tCe, d); quote59(c, 'NE JUGE PERSONNE', 'SUR SON RANG', a1, 260, 84, 90, ramp(t, tRa - 0.4, 0.3)); caption(c, 'ni sur son apparence', 500, a1 * ramp(t, tAp - 0.3, 0.3), 42, '#f6c453');
      const a2 = fade59(t, tCe - 0.3, null, d); topShade(c, a2 * 1.9); arabic(c, 'عبس وتولى', 250, a2, 90);
      bigWord27(c, 'CELUI QUE TOUT LE MONDE IGNORE', 370, a2, 48); bigWord27(c, 'EST PEUT-ÊTRE', 450, a2 * ramp(t, tIg + 0.3, 0.3), 62); bigWord27(c, 'LE PLUS PROCHE D\'ALLAH', 540, a2 * ramp(t, tPr - 0.5, 0.3), 70, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      hero59(c, 60 + t, { z: lerp(1.25, 1.19, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.34)'; c.fillRect(0, 0, W, H);
      ctaText59(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(255,232,205,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero59(c, 60 + cd + t, { z: lerp(1.19, 1.15, seg(t, 0, d - 0.8)) }); }
      else hero59(c, 0, { z: 1.15 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.34 * k})`; c.fillRect(0, 0, W, H);
      ctaText59(c, k);
      flashW(c, 0.2 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts59(c, 1, 0); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero59(c, 3.0, { z: 1.3, cx: 600, cy: 1470, lit: 0.8 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.9)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag59(c, 1);
      arabic(c, 'عبس وتولى', 290, 1, 150);
      textGlow(c, '« Guide-moi »…', W / 2, 440, 'italic 500 66px Lora', '#fff6e0', 1, '#000', 22);
      textGlow(c, 'et Allah a pris sa défense', W / 2, 520, 'italic 500 58px Lora', '#fff6e0', 1, '#000', 22);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.88)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      textS(c, 'L\'AVEUGLE', 1700, 1, '700 104px Lora', 104, '#f6c453', 22);
      textGlow(c, 'sourate \'Abasa, versets 1 à 11', W / 2, 1790, 'italic 500 42px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
