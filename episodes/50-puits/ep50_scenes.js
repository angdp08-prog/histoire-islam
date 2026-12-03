
// ---------- episode 50 scenes
const fade50 = (t, t0, t1, d) => ramp(t, t0, 0.25) * (t1 === null ? 1 - seg(t, d - 0.4, d) : 1 - ramp(t, t1 - 0.55, 0.25)); // the outgoing text is gone before the next one comes in
const SEAT50 = { x: 800, y: 1720 };                                                   // where Moussa sits in the shade of the acacia
const LIFT50 = { x: WELL50.x - 215, y: WELL50.y + 12 };                               // where he stands to lift the lid
const seat50 = (push, T, o = {}) => musa50(push, T, NX50({ x: SEAT50.x, y: SEAT50.y, h: hY50(SEAT50.y) * 0.8, pose: 'sit', dir: 1 }, o));
const elder50 = (push, T, o) => push(o.y, cc => fig(cc, SIS50[0], { x: o.x, y: o.y, h: hY50(o.y) * 0.9, dir: o.dir || 1, t: T + 1, light: o.light || 1, wind: 0.35, ink: 0.65, walk: o.walk, reach: o.reach || 0 }));
const drink50 = push => [[215, 1598, 1], [300, 1594, 1], [385, 1600, -1]].forEach(([x, y, d], i) => push(y, cc => sheep(cc, x, y, hY50(y) / 300 * 0.62, i * 3, d, { graze: true })));
// the lapse of the years at the well: the sky cycles dawn -> day -> gold -> dusk while Moussa keeps the flock
// Moussa hauling the bucket at the well for the women's flock (rope tied to his raised hand), the sheep drinking at the trough
function pull50(T) { const y = LIFT50.y + 8, h = hY50(y), arm = 0.55 + 0.4 * Math.sin(T * 3.2), o = { x: LIFT50.x, y, h, dir: 1, armUp: arm };
  return { lid: 1, bkt: 0.5 + 0.5 * Math.sin(T * 3.2), hand: handOf(o), items: push => { musa50(push, T, o); drink50(push); } }; }
const SKC50 = ['dawn', 'day', 'gold', 'dusk'];
function lapse50(c, T, p, o = {}) { const i = Math.floor(p), k = p - i, a = SKC50[((i % 4) + 4) % 4], b = SKC50[(((i + 1) % 4) + 4) % 4];
  const sx = 860 - 380 * ((p % 1 + 1) % 1);
  madyan50(c, T, NX50({ sky: a, to: b, k: ease(k), nt: (a === 'dusk' ? 0.45 * (1 - k) : 0) + (b === 'dusk' ? 0.45 * k : 0), sun: { x: sx, y: 760 + Math.abs(sx - 660) * 0.5, a: 0.8 }, lid: 1,
    sisters: { only: 3, flockDx: 140, flockDy: -40 }, items: push => musa50(push, T, { x: 300, y: 1700, staff: true, dir: 1, light: 1 }) }, o)); }
const SCENES = {
  // 1. HOOK — he fled Egypt, alone, hungry, with nothing… and a few words in the shade of a tree gave him a roof, a work and a wife (Al-Qasas 24-27)
  hook: {
    grade: 'rgba(240,220,190,0.04)',
    draw(c, t, d) {
      const tQu = at('hook', 'quelques', 0, 4.1), tOm = at('hook', 'ombre', 0, 5.4), tTo = at('hook', 'toit', 0, 7.9), tTr = at('hook', 'travail', 0, 8.6), tEp = at('hook', 'epouse', 0, 9.6);
      shots(c, t, [
        [0, (cc, q) => hero50(cc, t, { z: lerp(1.3, 1.38, ease(seg(q, 0, tQu))) })],
        [tQu - 0.3, (cc, q) => madyan50(cc, t, { sky: 'gold', lid: 1, rays: 1, z: lerp(1.9, 2.0, ease(seg(q, 0, tTo - tQu))), cx: 780, cy: 1550, items: push => seat50(push, t, { dua: true, rim: 1 }) })],
        [tTo - 0.3, (cc, q) => room50(cc, t, { z: lerp(1.15, 1.2, seg(q, 0, 1.2)), cx: 560, cy: 1300, musa: { reach: 0.3 }, daughter: { x: 190 } })],
        [tTr - 0.25, (cc, q) => madyan50(cc, t, { sky: 'day', lid: 1, z: lerp(1.25, 1.3, seg(q, 0, 1.2)), cx: 360, cy: 1560, sisters: { only: 3, flockDx: 140, flockDy: -40 }, items: push => musa50(push, t, { x: 300, y: 1700, staff: true }) })],
        [tEp - 0.25, (cc, q) => madyan50(cc, t, { sky: 'gold', lid: 1, rays: 0.7, z: lerp(1.35, 1.42, ease(seg(q, 0, d - tEp))), cx: 720, cy: 1520,
          items: push => { musa50(push, t, { x: 820, y: 1700, dir: -1, staff: true, rim: 0.6 }); elder50(push, t, { x: 650, y: 1710, dir: 1 }); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts50(c, 1 - ramp(t, tQu - 0.55, 0.25));
      const a2 = fade50(t, tQu - 0.3, tTo, d); seriesTag50(c, a2); words50(c, 0, a2, 260, { blur: 7, label: 'QUELQUES MOTS…' });
      caption(c, 'à l\'ombre d\'un arbre', 700, a2 * ramp(t, tOm - 0.4, 0.3), 36);
      const a3 = ramp(t, tTo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); seriesTag50(c, a3);
      if (a3 > 0) { topShade(c, a3 * 1.2); three50(c, ramp(t, tTo - 0.1, 0.3) + ramp(t, tTr - 0.1, 0.3) + ramp(t, tEp - 0.1, 0.3), a3, 330); }
    },
  },
  // 2. sura Al-Qasas; the open loop: these words, you can say them too — eight Arabic words, which I am going to give you
  promise: {
    grade: 'rgba(235,220,200,0.04)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.7), tQa = at('promise', 'al-qasas', 0, 2.8), tMo = at('promise', 'mots', 0, 4.2), tHu = at('promise', 'huit', 0, 7.0), tDo = at('promise', 'donner', 0, 9.3);
      shots(c, t, [
        [0, (cc, q) => madyan50(cc, t, { crowd: 1, lid: 0.0, bkt: 0.55 + 0.45 * Math.sin(t * 0.9), sisters: true, z: lerp(1.1, 1.16, ease(seg(q, 0, tMo))), cx: lerp(500, 580, seg(q, 0, tMo)), cy: 1420 })],
        [tMo - 0.3, (cc, q) => madyan50(cc, t, { sky: 'gold', lid: 1, rays: 1, z: lerp(1.6, 1.7, ease(seg(q, 0, d - tMo))), cx: 760, cy: 1560, vision: 0.25, items: push => seat50(push, t, { dua: true, rim: 0.8 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = fade50(t, 0.05, tMo, d); topShade(c, a0 * 1.4); arabic(c, 'القصص', 250, a0, 130); seriesTag50(c, a0);
      bigWord27(c, 'SOURATE AL-QASAS', 400, a0 * ramp(t, tQa - 0.5, 0.3), 80, '#f6c453'); caption(c, 'une histoire du Coran', 470, a0 * ramp(t, tCo - 0.3, 0.3), 34);
      const a1 = fade50(t, tMo - 0.3, null, d); seriesTag50(c, a1);
      band50(c, a1, 420, 760); words50(c, 0, a1, 250, { blur: lerp(9, 6, ramp(t, tHu - 0.3, 0.6)), label: '' });
      bigWord27(c, 'HUIT MOTS ARABES', 580, a1 * ramp(t, tHu - 0.4, 0.3), 66, '#f6c453'); caption(c, 'que tu peux dire toi aussi', 645, a1 * ramp(t, tMo + 0.6, 0.3), 36);
      caption(c, '… je vais te les donner', 700, a1 * ramp(t, tDo - 0.8, 0.3), 32);
    },
  },
  // 3. he had fled Egypt, where they wanted to kill him (Al-Qasas 20-21); « Perhaps my Lord will guide me to the right way » (22); days on foot, barefoot, eating leaves (exegetes)
  flight: {
    grade: 'rgba(240,222,196,0.04)',
    draw(c, t, d) {
      const tFu = at('flight', 'fui', 0, 2.4), tVo = at('flight', 'voulait', 0, 3.9), tMa = at('flight', 'marcha', 0, 5.6), tPe = at('flight', 'peut', 0, 7.3), tGu = at('flight', 'guidera', 0, 9.1),
        tSe = at('flight', 'selon', 0, 12.0), tJo = at('flight', 'jours', 0, 14.3), tPi = at('flight', 'pieds', 0, 14.9), tMg = at('flight', 'mangeant', 0, 15.8), tFe = at('flight', 'feuilles', 0, 16.6);
      shots(c, t, [
        [0, (cc, q) => trek40(cc, t, 60 * q, { sky: 'day', dir: 1, people: [['M', 0]], x0: 420, z: lerp(1.15, 1.2, seg(q, 0, tMa)), cx: 560, cy: 1350 })],
        [tMa - 0.3, (cc, q) => trek40(cc, t, 200 + 60 * q, { sky: 'gold', dir: 1, people: [['M', 0]], x0: 430, z: lerp(1.6, 1.68, ease(seg(q, 0, tSe - tMa))), cx: 470, cy: 1450 })],
        [tSe - 0.3, (cc, q) => trek40(cc, t, 600 + 60 * q, { sky: 'night', dir: 1, people: [['M', 0]], x0: 420, wind: 0.6, z: 1.2, cx: 560, cy: 1350 })],
        [tPi - 0.3, (cc, q) => desert50(cc, t, { heat: 1, z: lerp(1.35, 1.42, ease(seg(q, 0, d - tPi))), cx: 560, cy: 1420,
          items: push => musa50(push, t, { x: 560, y: 1665, h: hY50(1665), armUp: 0.95 * ramp(t, tFe - 0.6, 0.6), dir: 1, wind: 0.5 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade50(t, 0.1, tMa, d); quote50(c, 'IL AVAIT FUI L\'ÉGYPTE…', 'OÙ L\'ON VOULAIT LE TUER', a1, 260, 70, 60, ramp(t, tVo - 0.6, 0.3)); route50(c, lerp(0, 0.35, seg(t, 0, tMa)), a1, 650);
      caption(c, 'Al-Qasas, versets 20-21', 520, a1, 28);
      const a2 = fade50(t, tMa - 0.3, tSe, d); topShade(c, a2 * 1.5); arabic(c, 'عسى ربي أن يهديني سواء السبيل', 240, a2, 74);
      bigWord27(c, '« PEUT-ÊTRE MON SEIGNEUR', 365, a2 * ramp(t, tPe - 0.5, 0.3), 56); bigWord27(c, 'ME GUIDERA-T-IL »', 445, a2 * ramp(t, tGu - 0.5, 0.3), 70, '#f6c453'); caption(c, 'sur le bon chemin · Al-Qasas, verset 22', 510, a2, 28);
      const a3 = fade50(t, tSe - 0.3, tPi, d); quote50(c, 'DES JOURS DE MARCHE…', '', a3, 260, 70, 60, 0); route50(c, lerp(0.35, 0.85, seg(t, tSe - 0.3, tPi)), a3, 470); caption(c, 'selon les exégètes', 600, a3 * ramp(t, tJo - 0.8, 0.3), 32);
      const a4 = fade50(t, tPi - 0.3, null, d); quote50(c, 'PIEDS NUS…', 'MANGEANT DES FEUILLES', a4, 260, 84, 64, ramp(t, tMg - 0.5, 0.3)); caption(c, 'selon les exégètes (Ibn Kathir)', 500, a4, 30);
    },
  },
  // 4. the water of Madyan: a crowd of shepherds watering; apart from them two women holding back their flock; « What is the matter with you? »
  //    « We do not water until the shepherds have left, and our father is a very old man » (Al-Qasas 23)
  well: {
    grade: 'rgba(240,225,200,0.04)',
    draw(c, t, d) {
      const tMd = at('well', 'madyan', 0, 1.4), tBe = at('well', 'bergers', 0, 2.9), tEc = at('well', 'l\'ecart', 0, 5.5), tRe = at('well', 'retenaient', 0, 7.4), tQa = at('well', 'qu\'avez', 0, 9.4),
        tNo = at('well', 'nous', 0, 11.4), tRp = at('well', 'repartent', 0, 14.5), tPe = at('well', 'pere', 0, 15.9), tVi = at('well', 'vieillard', 0, 16.7);
      const bk = 0.55 + 0.45 * Math.sin(t * 0.9);
      shots(c, t, [
        [0, (cc, q) => madyan50(cc, t, { crowd: 1, lid: 0, bkt: bk, sisters: true, z: lerp(1.12, 1.2, ease(seg(q, 0, tBe))), cx: 520, cy: 1440,
          items: push => musa50(push, t, { x: -40 + 70 * Math.min(q, 2.2), y: 1690, h: hY50(1690), dir: 1, staff: true, walk: stepOf(70 * Math.min(q, 2.2), hY50(1690)) }) })],
        [tBe - 0.3, (cc, q) => madyan50(cc, t, { crowd: 1, lid: 0, bkt: bk, z: lerp(1.9, 2.0, ease(seg(q, 0, tEc - tBe))), cx: lerp(500, 600, seg(q, 0, tEc - tBe)), cy: 1440 })],
        [tEc - 0.3, (cc, q) => madyan50(cc, t, { crowd: 1, lid: 0, bkt: bk, sisters: { reach: 0.55 }, z: lerp(1.35, 1.42, ease(seg(q, 0, tQa - tEc))), cx: 330, cy: 1520 })],
        [tQa - 0.3, (cc, q) => madyan50(cc, t, { crowd: 1, lid: 0, bkt: bk, sisters: { reach: 0.2 }, z: lerp(1.4, 1.45, ease(seg(q, 0, tNo - tQa))), cx: 340, cy: 1530,
          items: push => musa50(push, t, { x: 470, y: 1730, h: hY50(1730), dir: -1, staff: true, reach: 0.45 * ramp(t, tQa - 0.2, 0.4) }) })],
        [tNo - 0.3, (cc, q) => madyan50(cc, t, { crowd: 1, lid: 0, bkt: bk, sisters: { reach0: 0.5 * ramp(t, tNo, 0.5), reach: 0.1 }, z: lerp(1.75, 1.82, ease(seg(q, 0, tPe - tNo))), cx: 240, cy: 1560 })],
        [tPe - 0.3, (cc, q) => madyan50(cc, t, { crowd: 1, lid: 0, bkt: bk, sisters: { reach: 0.1 }, lamp: 0.4, z: lerp(1.5, 1.56, ease(seg(q, 0, d - tPe))), cx: 160, cy: 1460 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade50(t, 0.1, tBe, d); topShade(c, a1 * 1.5); arabic(c, 'ولما ورد ماء مدين', 240, a1, 96); bigWord27(c, 'LE POINT D\'EAU DE MADYAN', 365, a1 * ramp(t, tMd - 0.6, 0.3), 58, '#f6c453');
      const a2 = fade50(t, tBe - 0.3, tEc, d); topShade(c, a2 * 1.5); arabic(c, 'وجد عليه أمة من الناس يسقون', 240, a2, 72); bigWord27(c, 'UNE FOULE DE BERGERS', 365, a2, 66, '#f6c453');
      const a3 = fade50(t, tEc - 0.3, tQa, d); topShade(c, a3 * 1.5); arabic(c, 'ووجد من دونهم امرأتين تذودان', 240, a3, 72);
      bigWord27(c, 'DEUX JEUNES FEMMES', 365, a3, 70); bigWord27(c, 'RETENAIENT LEUR TROUPEAU', 445, a3 * ramp(t, tRe - 0.5, 0.3), 54, '#f6c453');
      const a4 = fade50(t, tQa - 0.3, tNo, d); topShade(c, a4 * 1.5); arabic(c, 'ما خطبكما', 250, a4, 120); bigWord27(c, '« QU\'AVEZ-VOUS ? »', 390, a4, 84, '#f6c453'); caption(c, 'demanda Moussa', 465, a4, 34);
      const a5 = fade50(t, tNo - 0.3, tPe, d); topShade(c, a5 * 1.5); arabic(c, 'لا نسقي حتى يصدر الرعاء', 240, a5, 84);
      bigWord27(c, '« NOUS N\'ABREUVONS PAS', 365, a5, 58); bigWord27(c, 'AVANT QUE LES BERGERS REPARTENT »', 445, a5 * ramp(t, tRp - 1.2, 0.3), 44, '#f6c453');
      const a6 = fade50(t, tPe - 0.3, null, d); topShade(c, a6 * 1.5); arabic(c, 'وأبونا شيخ كبير', 240, a6, 104);
      bigWord27(c, '« ET NOTRE PÈRE', 365, a6, 66); bigWord27(c, 'EST UN VIEILLARD TRÈS ÂGÉ »', 445, a6 * ramp(t, tVi - 0.6, 0.3), 54, '#f6c453'); caption(c, 'Al-Qasas, verset 23', 510, a6, 28);
    },
  },
  // 5. he watered for them; the stone that ten men used to lift (report of 'Umar, cited by Ibn Kathir); then he turned away to the shade (Al-Qasas 24)
  water: {
    grade: 'rgba(240,225,200,0.04)',
    draw(c, t, d) {
      const tAb = at('water', 'abreuva', 0, 1.1), tSo = at('water', 'souleva', 0, 5.4), tSe = at('water', 'seul', 0, 5.9), tDi = at('water', 'dix', 0, 7.9), tHa = at('water', 'd\'habitude', 0, 9.4),
        tPu = at('water', 'puis', 0, 10.5), tDe = at('water', 'demander', 0, 11.7), tRe = at('water', 'retira', 0, 12.9), tOm = at('water', 'l\'ombre', 0, 13.5);
      const lid = ease(seg(t, tSo - 0.1, tSo + 3.2)), sis = { reach: 0.2, x: 140 };
      shots(c, t, [
        [0, (cc, q) => { const dd = Math.min(110 * q, 240), p = pathAt40(90, 1600, LIFT50.x, LIFT50.y, dd);
          madyan50(cc, t, { lid: 0, sisters: sis, z: lerp(1.3, 1.36, ease(seg(q, 0, tSo))), cx: 400, cy: 1520,
            items: push => musa50(push, t, { x: p.x, y: p.y, dir: 1, staff: false, walk: dd < 240 ? stepOf(dd, hY50(p.y)) : null, reach: 0.6 * ramp(q, 2.4, 0.5) }) }); }],
        [tSo - 0.3, (cc, q) => madyan50(cc, t, { lid, lidGlow: 0.5 * Math.sin(Math.PI * lid), shake: 0.04 * Math.sin(Math.PI * seg(t, tSo, tSo + 0.8)), z: lerp(1.5, 1.58, ease(seg(q, 0, tPu - tSo))), cx: 470, cy: 1400,
          items: push => musa50(push, t, { x: LIFT50.x + 30 * ease(seg(lid, 0.3, 1)), y: LIFT50.y, dir: 1, reach: 1 - 0.3 * seg(lid, 0.8, 1), light: 1.05 }) })],
        [tPu - 0.3, (cc, q) => madyan50(cc, t, NX50(pull50(t), { sisters: { only: 2, x: 40, reach: 0 }, z: lerp(1.7, 1.75, seg(q, 0, 2)), cx: 380, cy: 1470 }))],
        [tRe - 0.3, (cc, q) => { const dd = 120 * q, p = pathAt40(LIFT50.x + 60, LIFT50.y + 40, SEAT50.x - 20, SEAT50.y, dd);
          madyan50(cc, t, { lid: 1, sky: 'day', to: 'gold', k: 0.3, z: lerp(1.3, 1.36, ease(seg(q, 0, d - tRe))), cx: 640, cy: 1540,
            items: push => { drink50(push); musa50(push, t, { x: p.x, y: p.y, dir: 1, walk: stepOf(dd, hY50(p.y)) }); } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade50(t, 0.1, tSo, d); topShade(c, a1 * 1.5); arabic(c, 'فسقى لهما', 250, a1, 120); bigWord27(c, 'ALORS MOUSSA', 380, a1, 70); bigWord27(c, 'ABREUVA POUR ELLES', 460, a1 * ramp(t, tAb - 0.5, 0.3), 66, '#f6c453');
      const a2 = fade50(t, tSo - 0.3, tPu, d); topShade(c, a2 * 1.4); bigWord27(c, 'IL SOULEVA SEUL', 250, a2, 76); bigWord27(c, 'LA PIERRE DU PUITS', 340, a2 * ramp(t, tSe - 0.2, 0.3), 62, '#f6c453');
      caption(c, 'selon un récit cité par Ibn Kathir', 405, a2, 30); tenMen50(c, ramp(t, tHa - 0.4, 1.2), a2 * ramp(t, tDi - 0.4, 0.3), 640);
      const a3 = fade50(t, tPu - 0.3, tRe, d); quote50(c, 'PUIS, SANS RIEN', 'DEMANDER…', a3, 260, 72, 84, ramp(t, tDe - 0.6, 0.3));
      const a4 = fade50(t, tRe - 0.3, null, d); topShade(c, a4 * 1.5); arabic(c, 'ثم تولى إلى الظل', 240, a4, 104);
      bigWord27(c, 'IL SE RETIRA', 365, a4, 72); bigWord27(c, 'À L\'OMBRE', 450, a4 * ramp(t, tOm - 0.5, 0.3), 84, '#f6c453'); caption(c, 'Al-Qasas, verset 24', 515, a4, 28);
    },
  },
  // 6. EMOTIONAL PEAK + PROMISE KEPT — exhausted, he said the eight words: « Rabbi, innî limâ anzalta ilayya min khayrin faqîr » (Al-Qasas 24)
  dua: {
    grade: 'rgba(245,225,195,0.05)',
    draw(c, t, d) {
      const tEp = at('dua', 'epuise', 0, 0.9), tHu = at('dua', 'huit', 0, 2.2), tRa = at('dua', 'rabbi', 0, 3.4), tSe = at('dua', 'seigneur', 0, 7.8), tBe = at('dua', 'besoin', 0, 9.3),
        tDe = at('dua', 'descendre', 0, 11.1);
      const W8 = ['rabbi', 'inni', 'lima', 'anzalta', 'ilayya', 'min', 'khayrin', 'faqir'].map((w, i) => at('dua', w, 0, 3.4 + i * 0.45));
      const n = W8.reduce((s, tw) => s + ramp(t, tw - 0.1, 0.35), 0);
      const sitK = ease(seg(t, 0.2, 1.4));
      shots(c, t, [
        [0, (cc, q) => madyan50(cc, t, { sky: 'gold', lid: 1, rays: 0.6, z: lerp(1.75, 1.85, ease(seg(q, 0, tRa))), cx: 780, cy: 1580,
          items: push => sitK < 0.5 ? musa50(push, t, { x: SEAT50.x, y: SEAT50.y, h: hY50(SEAT50.y), dir: 1, wind: 0.2 }) : seat50(push, t, { wind: 0.2 }) })],
        [tRa - 0.4, (cc, q) => madyan50(cc, t, { sky: 'gold', lid: 1, rays: 1.2, z: lerp(1.95, 2.05, ease(seg(q, 0, tSe - tRa))), cx: 780, cy: 1560,
          items: push => seat50(push, t, { dua: true, rim: 0.6 + 0.4 * clamp(n / 8) }), post: cc2 => lightRings(cc2, SEAT50.x, SEAT50.y - 250, t, 0.12 * clamp(n / 8), 3, 360) })],
        [tSe - 0.3, (cc, q) => hero50(cc, t, { z: lerp(1.12, 1.2, ease(seg(q, 0, d - tSe))), cx: 700, cy: 1460, rays: 1.3 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      flashW(c, 0.18 * Math.max(0, Math.sin(Math.PI * clamp((t - W8[7] + 0.05) / 0.7))));
      const a1 = fade50(t, 0.1, tRa, d); quote50(c, 'ÉPUISÉ…', 'IL DIT CES HUIT MOTS', a1, 260, 96, 62, ramp(t, tHu - 0.6, 0.3));
      const a2 = fade50(t, tRa - 0.4, tSe, d); words50(c, n, a2, 270, { label: 'RABBI, INNÎ LIMÂ ANZALTA ILAYYA MIN KHAYRIN FAQÎR' });
      const a3 = fade50(t, tSe - 0.3, null, d); topShade(c, a3 * 1.6); arabic(c, 'رب إني لما أنزلت إلي من خير فقير', 230, a3, 66);
      bigWord27(c, '« SEIGNEUR, J\'AI GRAND BESOIN', 345, a3, 52); bigWord27(c, 'DU BIEN QUE TU FERAS', 420, a3 * ramp(t, tBe + 0.3, 0.3), 58, '#f6c453');
      bigWord27(c, 'DESCENDRE VERS MOI »', 495, a3 * ramp(t, tDe - 0.4, 0.3), 58, '#f6c453'); caption(c, 'Al-Qasas, verset 24', 560, a3, 28);
    },
  },
  // 7. at once, one of the two came back to him, walking with modesty: « My father invites you, to reward you for having watered for us » (Al-Qasas 25)
  reply: {
    grade: 'rgba(245,225,195,0.05)',
    draw(c, t, d) {
      const tAu = at('reply', 'aussitot', 0, 0.2), tMa = at('reply', 'marchant', 0, 3.3), tPu = at('reply', 'pudeur', 0, 4.2), tMo = at('reply', 'mon', 0, 5.1), tRe = at('reply', 'recompenser', 0, 7.1), tAb = at('reply', 'abreuve', 0, 8.4);
      const dd = Math.min(62 * t, 440), ex = 130 + dd, stood = ease(seg(t, tMo - 0.4, tMo + 0.3));
      shots(c, t, [
        [0, (cc, q) => madyan50(cc, t, { sky: 'gold', lid: 1, sisters: { only: 2, x: 20, y: 1720 }, z: lerp(1.3, 1.36, ease(seg(q, 0, tMa))), cx: 520, cy: 1560,
          items: push => { seat50(push, t, { dua: false }); elder50(push, t, { x: ex, y: 1735, dir: 1, walk: dd < 440 ? stepOf(dd, hY50(1735) * 0.9) : null }); } })],
        [tMa - 0.3, (cc, q) => madyan50(cc, t, { sky: 'gold', lid: 1, z: lerp(2.2, 2.3, ease(seg(q, 0, tMo - tMa))), cx: ex + 40, cy: 1560,
          items: push => elder50(push, t, { x: ex, y: 1735, dir: 1, walk: dd < 440 ? stepOf(dd, hY50(1735) * 0.9) : null }) })],
        [tMo - 0.3, (cc, q) => madyan50(cc, t, { sky: 'gold', lid: 1, rays: 0.7, z: lerp(1.6, 1.66, ease(seg(q, 0, d - tMo))), cx: 700, cy: 1550,
          items: push => { elder50(push, t, { x: 130 + 440, y: 1735, dir: 1, reach: 0.35 * ramp(t, tRe - 0.4, 0.5) });
            if (stood < 0.5) seat50(push, t, {}); else musa50(push, t, { x: SEAT50.x + 10, y: SEAT50.y, dir: -1, light: 1 }); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade50(t, 0.05, tMa, d); topShade(c, a1 * 1.5); arabic(c, 'فجاءته إحداهما', 250, a1, 110); bigWord27(c, 'AUSSITÔT…', 385, a1 * ramp(t, tAu, 0.3), 84, '#f6c453'); caption(c, 'l\'une des deux revint vers lui', 460, a1, 34);
      const a2 = fade50(t, tMa - 0.3, tMo, d); topShade(c, a2 * 1.5); arabic(c, 'تمشي على استحياء', 250, a2, 110); bigWord27(c, 'MARCHANT AVEC PUDEUR', 385, a2 * ramp(t, tPu - 0.6, 0.3), 66, '#f6c453');
      const a3 = fade50(t, tMo - 0.3, null, d); topShade(c, a3 * 1.5); arabic(c, 'إن أبي يدعوك ليجزيك أجر ما سقيت لنا', 240, a3, 64);
      bigWord27(c, '« MON PÈRE T\'INVITE', 360, a3, 66); bigWord27(c, 'POUR TE RÉCOMPENSER »', 440, a3 * ramp(t, tRe - 0.5, 0.3), 62, '#f6c453'); caption(c, 'd\'avoir abreuvé pour nous · Al-Qasas, verset 25', 505, a3 * ramp(t, tAb - 0.8, 0.3), 28);
    },
  },
  // 8. in the old man's house (he is never shown): « Fear not, you have escaped from the wrongdoing people »; « O my father, hire him: the best one
  //    you can hire is the strong, the trustworthy » (Al-Qasas 25-26)
  house: {
    grade: 'rgba(240,215,185,0.05)',
    draw(c, t, d) {
      const tHi = at('house', 'histoire', 0, 1.5), tVi = at('house', 'vieil', 0, 2.7), tNa = at('house', 'n\'aie', 0, 4.6), tEc = at('house', 'echappe', 0, 6.3), tFi = at('house', 'fille', 0, 8.9),
        tEn = at('house', 'engage', 0, 11.3), tFo = at('house', 'fort', 0, 14.6), tDg = at('house', 'digne', 0, 15.3);
      const gl = ramp(t, tNa - 0.2, 1.2);
      shots(c, t, [
        [0, (cc, q) => { const dd = 55 * q; madyan50(cc, t, { sky: 'dusk', lamp: 1, lid: 1, z: 1.45, cx: 480 - dd * 0.6, cy: 1520,
          items: push => { musa50(push, t, { x: 640 - dd, y: 1720, dir: -1, walk: stepOf(dd, hY50(1720)) }); elder50(push, t, { x: 470 - dd, y: 1735, dir: -1, walk: stepOf(dd, hY50(1735) * 0.9) + 0.4 }); } }); }],
        [tHi - 0.3, (cc, q) => room50(cc, t, { z: lerp(1.0, 1.05, ease(seg(q, 0, tNa - tHi))), cx: 560, cy: 1220, musa: { reach: 0.45 + 0.15 * Math.sin(t * 2.2) }, daughter: { x: 180 }, sisters2: true })],
        [tNa - 0.3, (cc, q) => room50(cc, t, { z: lerp(1.35, 1.42, ease(seg(q, 0, tFi - tNa))), cx: 620, cy: 1370, glow: gl, musa: { reach: 0.15 } })],
        [tFi - 0.3, (cc, q) => room50(cc, t, { z: lerp(1.45, 1.52, ease(seg(q, 0, tFo - tFi))), cx: 330, cy: 1340, glow: gl, daughter: { x: 190, reach: 0.5 * ramp(t, tEn - 0.4, 0.5) }, sisters2: true, musa: { reach: 0 } })],
        [tFo - 0.3, (cc, q) => madyan50(cc, t, { lid: 0.55, lidGlow: 0.6, z: 2.0, cx: 480, cy: 1440, vision: 0.35, items: push => musa50(push, t, { x: LIFT50.x + 15, y: LIFT50.y, dir: 1, reach: 1, armUp: 0.2 }) })],
        [tDg - 0.25, (cc, q) => madyan50(cc, t, { sky: 'gold', lid: 1, rays: 1, z: lerp(1.6, 1.66, seg(q, 0, 2)), cx: 760, cy: 1560, vision: 0.35, items: push => seat50(push, t, { dua: true }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade50(t, 0.1, tNa, d); quote50(c, 'MOUSSA RACONTA', 'SON HISTOIRE', a1, 260, 70, 80, ramp(t, tHi - 0.6, 0.3));
      caption(c, 'le vieil homme n\'est pas représenté', 500, a1 * ramp(t, tVi - 0.4, 0.3), 30); caption(c, '(Shu\'ayb pour certains savants, c\'est discuté)', 545, a1 * ramp(t, tVi - 0.4, 0.3), 26);
      const a2 = fade50(t, tNa - 0.3, tFi, d); topShade(c, a2 * 1.5); arabic(c, 'لا تخف نجوت من القوم الظالمين', 240, a2, 72);
      bigWord27(c, '« N\'AIE PAS PEUR', 365, a2, 76); bigWord27(c, 'TU AS ÉCHAPPÉ AUX GENS INJUSTES »', 445, a2 * ramp(t, tEc - 0.5, 0.3), 42, '#f6c453'); caption(c, 'Al-Qasas, verset 25', 505, a2, 28);
      const a3 = fade50(t, tFi - 0.3, tFo, d); topShade(c, a3 * 1.5); arabic(c, 'يا أبت استأجره', 250, a3, 110); bigWord27(c, '« Ô MON PÈRE,', 380, a3, 72); bigWord27(c, 'ENGAGE-LE »', 465, a3 * ramp(t, tEn - 0.5, 0.3), 84, '#f6c453');
      const a4 = fade50(t, tFo - 0.3, null, d); topShade(c, a4 * 1.5); arabic(c, 'إن خير من استأجرت القوي الأمين', 240, a4, 70);
      bigWord27(c, 'LE FORT,', 365, a4, 84, '#f6c453'); bigWord27(c, 'LE DIGNE DE CONFIANCE', 455, a4 * ramp(t, tDg - 0.4, 0.3), 62, '#f6c453'); caption(c, 'Al-Qasas, verset 26', 520, a4, 28);
    },
  },
  // 9. the contract: marry one of my two daughters for eight years of work; « and if you complete ten, it is from you » (Al-Qasas 27) — the years pass at the well
  contract: {
    grade: 'rgba(240,220,195,0.04)',
    draw(c, t, d) {
      const tEp = at('contract', 'd\'epouser', 0, 1.5), tHu = at('contract', 'huit', 0, 4.1), tFa = at('contract', 'fais', 0, 6.9), tDi = at('contract', 'dix', 0, 7.3), tPa = at('contract', 'part', 0, 8.6),
        tAr = at('contract', 'arrive', 0, 9.9), tTo = at('contract', 'toit', 0, 12.2), tTr = at('contract', 'travail', 1, 12.9), tFm = at('contract', 'famille', 0, 13.9);
      const n = 8 * ease(seg(t, tHu - 0.2, tFa - 0.4)) + 2 * ease(seg(t, tDi - 0.1, tDi + 1.2));
      shots(c, t, [
        [0, (cc, q) => room50(cc, t, { z: lerp(1.2, 1.26, ease(seg(q, 0, tHu))), cx: 520, cy: 1300, glow: 0.6, musa: { reach: 0 }, daughter: { x: 190 }, sisters2: true })],
        [tHu - 0.3, (cc, q) => lapse50(cc, t, (t - tHu) * 1.1, { z: 1.3, cx: 480, cy: 1580 })],
        [tAr - 0.3, (cc, q) => madyan50(cc, t, { sky: 'gold', lid: 1, rays: 0.8, z: lerp(1.55, 1.62, ease(seg(q, 0, d - tAr))), cx: 700, cy: 1570, sisters: { only: 3, flockDx: 60, flockDy: -60 },
          items: push => { musa50(push, t, { x: 820, y: 1700, dir: -1, staff: true, rim: 0.5 }); elder50(push, t, { x: 650, y: 1710, dir: 1 }); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade50(t, 0.1, tHu, d); topShade(c, a1 * 1.5); arabic(c, 'إني أريد أن أنكحك إحدى ابنتي', 240, a1, 76);
      bigWord27(c, 'ÉPOUSER L\'UNE', 365, a1 * ramp(t, tEp - 0.5, 0.3), 72); bigWord27(c, 'DE SES FILLES', 445, a1 * ramp(t, tEp - 0.2, 0.3), 72, '#f6c453'); caption(c, 'Al-Qasas, verset 27', 505, a1, 28);
      const a2 = fade50(t, tHu - 0.3, tAr, d); yearCount40(c, n, a2, 300);
      caption(c, t > tDi - 0.3 ? '« et si tu en fais dix, ce sera de ta part »' : 'huit années de travail', 640, a2, 34); caption(c, 'Al-Qasas, verset 27', 690, a2 * ramp(t, tFa - 0.5, 0.3), 28);
      const a3 = fade50(t, tAr - 0.3, null, d); topShade(c, a3 * 1.4); bigWord27(c, 'ARRIVÉ SANS RIEN…', 250, a3, 70);
      three50(c, ramp(t, tTo - 0.1, 0.3) + ramp(t, tTr - 0.1, 0.3) + ramp(t, tFm - 0.1, 0.3), a3, 400, ['UN TOIT', 'UN TRAVAIL', 'UNE FAMILLE']);
    },
  },
  // 10. the question to the viewer: eight years or ten? Ibn Abbas (Bukhari 2684): he fulfilled the longer and the better of the two — ten years
  question: {
    grade: 'rgba(240,222,198,0.05)',
    draw(c, t, d) {
      const tHu = at('question', 'huit', 0, 2.0), tDi = at('question', 'dix', 0, 2.8), tSe = at('question', 'selon', 0, 3.8), tAc = at('question', 'accomplit', 0, 6.5), tLo = at('question', 'long', 0, 8.2),
        tBe = at('question', 'beau', 0, 9.3), tD2 = at('question', 'dix', 1, 10.1);
      shots(c, t, [
        [0, (cc, q) => madyan50(cc, t, { sky: 'gold', lid: 1, z: lerp(1.15, 1.22, ease(seg(q, 0, tSe))), cx: 540, cy: 1560, sisters: { only: 3, flockDx: 140, flockDy: -40 }, items: push => musa50(push, t, { x: 300, y: 1700, staff: true }) })],
        [tSe - 0.3, (cc, q) => lapse50(cc, t, 2 + (t - tSe) * 0.9, { z: 1.4, cx: 420, cy: 1600 })],
        [tD2 - 0.3, (cc, q) => hero50(cc, t, { sky: 'gold', z: lerp(1.25, 1.32, ease(seg(q, 0, d - tD2))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade50(t, 0.1, tSe, d); topShade(c, a1 * 1.6); bigWord27(c, 'À TON AVIS :', 250, a1, 60);
      bigWord27(c, 'HUIT ANS', 360, a1 * ramp(t, tHu - 0.4, 0.3), 104); bigWord27(c, 'OU DIX ANS ?', 475, a1 * ramp(t, tDi - 0.4, 0.3), 104, '#f6c453'); caption(c, 'réponds en commentaire', 555, a1 * ramp(t, tDi + 0.4, 0.3), 36);
      const a2 = fade50(t, tSe - 0.3, tD2, d); topShade(c, a2 * 1.6); arabic(c, 'قضى أكثرهما وأطيبهما', 240, a2, 96);
      bigWord27(c, '« LE TERME LE PLUS LONG', 365, a2 * ramp(t, tLo - 0.8, 0.3), 54); bigWord27(c, 'ET LE PLUS BEAU »', 445, a2 * ramp(t, tBe - 0.5, 0.3), 68, '#f6c453'); caption(c, 'Ibn Abbas · Sahih al-Bukhari 2684', 510, a2, 28);
      const a3 = fade50(t, tD2 - 0.3, null, d); yearCount40(c, 10, a3, 300); caption(c, 'il accomplit les dix ans', 640, a3, 34);
      flashW(c, 0.22 * Math.max(0, Math.sin(Math.PI * clamp((t - tD2 + 0.1) / 0.5))));
    },
  },
  // 11. the lesson: he did good expecting nothing from people… then he asked Allah for everything. When you have nothing left, tell Him: I need You
  lesson: {
    grade: 'rgba(245,225,195,0.06)',
    draw(c, t, d) {
      const tAt = at('lesson', 'attendre', 0, 2.1), tPu = at('lesson', 'puis', 0, 3.6), tAl = at('lesson', 'allah', 0, 5.2), tQu = at('lesson', 'quand', 0, 6.0), tDi = at('lesson', 'dis-lui', 0, 7.8), tBe = at('lesson', 'besoin', 0, 9.1);
      shots(c, t, [
        [0, (cc, q) => madyan50(cc, t, NX50(pull50(t), { sisters: { only: 2, x: 40 }, z: lerp(1.6, 1.68, ease(seg(q, 0, tPu))), cx: 380, cy: 1470 }))],
        [tPu - 0.3, (cc, q) => madyan50(cc, t, { sky: 'gold', lid: 1, rays: 1.2, z: lerp(1.9, 2.0, ease(seg(q, 0, tQu - tPu))), cx: 780, cy: 1560, items: push => seat50(push, t, { dua: true, rim: 1 }) })],
        [tQu - 0.3, (cc, q) => hero50(cc, t, { z: lerp(1.2, 1.12, ease(seg(q, 0, d - tQu))), rays: 1.3 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade50(t, 0.1, tPu, d); quote50(c, 'IL A FAIT LE BIEN', 'SANS RIEN ATTENDRE', a1, 260, 76, 72, ramp(t, tAt - 0.6, 0.3));
      const a2 = fade50(t, tPu - 0.3, tQu, d); quote50(c, 'PUIS IL A TOUT DEMANDÉ', 'À ALLAH', a2, 260, 64, 100, ramp(t, tAl - 0.5, 0.3));
      const a3 = fade50(t, tQu - 0.3, null, d); topShade(c, a3 * 1.6); bigWord27(c, 'QUAND TU N\'AS PLUS RIEN,', 260, a3, 60);
      bigWord27(c, 'DIS-LUI :', 355, a3 * ramp(t, tDi - 0.5, 0.3), 70); bigWord27(c, '« J\'AI BESOIN DE TOI »', 455, a3 * ramp(t, tBe - 0.6, 0.3), 80, '#f6c453');
      arabic(c, 'رب إني لما أنزلت إلي من خير فقير', 560, a3 * ramp(t, tBe, 0.5), 56);
    },
  },
  cta: {
    grade: 'rgba(240,225,205,0.04)',
    draw(c, t, d) {
      hero50(c, 60 + t, { z: lerp(1.42, 1.38, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.32)'; c.fillRect(0, 0, W, H);
      ctaText50(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(240,225,205,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero50(c, 60 + cd + t, { z: lerp(1.38, 1.3, seg(t, 0, d - 0.8)) }); }
      else hero50(c, 0, { z: 1.3 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.32 * k})`; c.fillRect(0, 0, W, H);
      ctaText50(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts50(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero50(c, 3, { z: 1.24, cx: 680, cy: 1480 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag50(c, 1);
      textS(c, 'LE PUITS', 250, 1, '700 112px Lora', 112, '#f6c453', 24);
      textGlow(c, 'DE MADYAN', W / 2, 365, '700 88px Lora', '#fff6e0', 1, '#000', 24);
      textGlow(c, 'Seul, sans rien… et 8 mots ont tout changé', W / 2, 455, 'italic 500 42px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'رب إني لما أنزلت إلي من خير فقير', 1680, 1, 70);
      textGlow(c, 'sourate Al-Qasas · verset 24', W / 2, 1790, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
