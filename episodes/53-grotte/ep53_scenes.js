
// ---------- episode 53 scenes
const NIGHTO53 = { night: 1, sky: 'night', moon: { x: 300, y: 520, r: 34, ph: 0.72 }, lamps: 0.8 };
const DAWNO53 = { night: 0, sky: 'dawn', to: 'gold', k: 0.2, sunA: 0.4, sunX: 980, sunY: 1240, haze: '#f0c8b0' };
const DAYO53 = { night: 0, sky: 'day', sunA: 0.75, sunX: 220, sunY: 700 };
const DUSKO53 = { night: 0.25, sky: 'gold', to: 'dusk', k: 0.55, sunA: 0.5, sunX: 980, sunY: 1250, haze: '#e8a888' };
// the flock of 'Amir ibn Fuhayra walking over the tracks toward the mountain (left -> right), the shepherd behind; returns the x of the last sheep
const FLOCK53 = [[0, 0, 0], [70, 26, 1], [130, -18, 0], [190, 34, 1], [250, 4, 0], [320, 30, 1], [380, -12, 0], [450, 22, 1]];
const trackY53 = x => 1786 - 0.139 * (x + 260);
function flock53(push, T, d, o = {}) { const nt = o.nt || 0; let rear = 1e9;
  FLOCK53.forEach(([dx, dy, lamb], i) => { const x = -420 + d + dx, y = trackY53(x) + dy, s = (0.9 + (y - 1600) / 600) * (lamb ? 0.8 : 1); rear = Math.min(rear, x);
    push(y, cc => sheep51(cc, x, y, s, T + i, 1, { walk: sheepStep51(d, s) + i * 0.27, night: nt, col: i % 3 === 2 ? '#d8cbb4' : undefined })); });
  const sx = -560 + d, sy = trackY53(sx) + 30; push(sy, cc => fig(cc, SHEP53, { x: sx, y: sy, h: hY53(sy), dir: 1, walk: stepOf(d, hY53(sy)), staff: true, t: T, light: 1 - nt * 0.5, wind: 0.3, ink: 0.65 }));
  return rear; }
// the trackers searching on the valley floor (one kneels at the prints, one points up at the mountain)
function trackers53(push, T, o = {}) { const L = o.light === undefined ? 1 : o.light;
  [[TRK53[0], { x: 330, y: 1700, pose: 'kneel', dir: 1, reach: 0.55 }], [TRK53[1], { x: 520, y: 1650, dir: 1, armUp: o.point === undefined ? 0.75 : o.point }], [TRK53[2], { x: 760, y: 1720, dir: -1 }], [TRK53[3], { x: 160, y: 1620, dir: 1, staff: true }]]
    .forEach(([w, f], i) => push(f.y, cc => fig(cc, w, NX53({ h: hY53(f.y), t: T + i * 1.7, light: L, wind: 0.35, ink: 0.65 }, f)))); }
// tiny trackers climbing the trail on the mountain (drawn on the massif layer); q0 = progress of the leader along the trail
function climbers53(c, T, q0, dir = 1) { [0, 0.035, 0.07].forEach((dq, i) => { const q = clamp(q0 - dq), [x, y] = trailPt53(q), [x2] = trailPt53(clamp(q + 0.01));
  fig(c, TRK53[i], { x, y, h: 60, dir: x2 >= x ? dir : -dir, walk: q * 40 + i * 0.3, t: T + i, light: 0.9, wind: 0.2, ink: 0.4 }); }); }
// the trackers' legs at the mouth for the feet / words / sakina scenes; away 0..: they walk off (each to its side)
function feetLegs53(T, o = {}) { const aw = o.away || 0, d1 = aw * 600, d2 = aw * 560, d3 = aw * 520, inn = o.inn === undefined ? 1 : o.inn, d0 = (1 - inn) * 220;
  return [{ who: TRK53[0], x: 300 - d1, dir: aw > 0 ? -1 : 1, walk: aw > 0 ? stepOf(d1, 660) : null, ph: 0 },
    { who: TRK53[2], x: 570 + d0 + d2, dir: aw > 0 ? 1 : -1, walk: d0 > 0 || aw > 0 ? stepOf(d0 + d2, 650) : null, ph: 4, h: 650, dy: -4 },
    { who: TRK53[1], x: 830 + d3, dir: 1, walk: aw > 0 ? stepOf(d3, 660) : null, ph: 2 }]; }
const SCENES = {
  // 1. HOOK — their enemies stood right at the entrance of the cave… and did not see them (At-Tawba 40; Bukhari 3653)
  hook: {
    grade: 'rgba(200,210,255,0.03)',
    draw(c, t, d) {
      const tEn = at('hook', 'ennemis', 0, 0.7), tDe = at('hook', 'devant', 0, 2.4), tGr = at('hook', 'grotte', 0, 3.8), tEt = at('hook', 'et', 0, 4.7), tPa = at('hook', 'pas', 0, 5.8);
      shots(c, t, [
        [0, (cc, q) => hero53(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tDe))), cy: lerp(1000, 990, seg(q, 0, tDe)) })],
        [tDe - 0.25, (cc, q) => hero53(cc, t, { z: lerp(1.75, 1.85, ease(seg(q, 0, tEt - tDe))), cx: 470, cy: 1010 })],
        [tEt - 0.3, (cc, q) => hero53(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, d - tEt))), cx: 560, cy: lerp(1330, 1300, seg(q, 0, d - tEt)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts53(c, 1 - seg(t, d - 0.35, d));
      caption(c, 'leurs pieds, à quelques pas', 480, ramp(t, tDe, 0.3) * (1 - ramp(t, tEt - 0.4, 0.3)), 34);
      caption(c, 'sourate At-Tawba, verset 40', 480, ramp(t, tPa - 0.2, 0.3) * (1 - seg(t, d - 0.35, d)), 32);
    },
  },
  // 2. sura At-Tawba; the open loop: in the dark, the Prophet ﷺ whispered five words that Allah kept forever
  promise: {
    grade: 'rgba(200,210,250,0.03)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.7), tTa = at('promise', 'at-tawba', 0, 2.8), tNo = at('promise', 'noir', 0, 4.9), tPr = at('promise', 'prophete', 0, 5.6), tCi = at('promise', 'cinq', 0, 9.2), tTo = at('promise', 'toujours', 0, 11.3);
      shots(c, t, [
        [0, (cc, q) => thawrOut53(cc, t, NX53(NIGHTO53, { z: lerp(1.0, 1.08, ease(seg(q, 0, tNo))), cx: 560, cy: 1180 }))],
        [tNo - 0.3, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, z: lerp(1.35, 1.25, ease(seg(q, 0, tCi - tNo))), cy: 1240, dark: 0.15 })],
        [tCi - 0.3, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, z: lerp(1.0, 1.08, ease(seg(q, 0, d - tCi))), cy: 1020, sak: 0.25 * ramp(t, tTo - 0.6, 1) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = fade53(t, 0.05, tNo, d); topShade(c, a0 * 1.4); seriesTagS53(c, a0); arabic(c, 'التوبة', 250, a0, 130);
      bigWord27(c, 'SOURATE AT-TAWBA', 400, a0 * ramp(t, tTa - 0.5, 0.3), 76, '#f6c453'); caption(c, 'une histoire du Coran', 470, a0 * ramp(t, tCo - 0.3, 0.3), 34);
      const a1 = fade53(t, tNo - 0.3, tCi, d); topShade(c, a1 * 1.5); seriesTagS53(c, a1); bigWord27(c, 'DANS LE NOIR…', 260, a1, 80);
      arabic(c, 'صلى الله عليه وسلم', 400, a1 * ramp(t, tPr - 0.3, 0.3), 64); caption(c, 'le Prophète, paix et bénédictions sur lui', 480, a1 * ramp(t, tPr - 0.3, 0.3), 32);
      const a2 = fade53(t, tCi - 0.3, null, d); seriesTagS53(c, a2); five53(c, 0, a2, 340, { blur: 14, label: '' });
      bigWord27(c, '5 MOTS', 520, a2, 92, '#f6c453'); caption(c, 'gardés pour toujours dans le Coran', 590, a2 * ramp(t, tTo - 0.6, 0.3), 34);
    },
  },
  // 3. in Mecca, his enemies meet in secret; « they plotted to imprison you, kill you or drive you out; they plotted, and Allah foiled their plot; Allah is the best of planners » (Al-Anfal 30)
  plot: {
    grade: 'rgba(240,200,170,0.04)',
    draw(c, t, d) {
      const tMe = at('plot', 'mecque', 0, 0.6), tRe = at('plot', 'reunissent', 0, 2.2), tSe = at('plot', 'secret', 0, 3.1), tCo = at('plot', 'coran', 0, 4.2), tEm = at('plot', "t'emprisonner", 0, 7.0), tTu = at('plot', 'tuer', 0, 8.3), tBa = at('plot', 'bannir', 0, 9.1),
        tC2 = at('plot', 'complotaient', 1, 10.2), tDj = at('plot', 'dejouait', 0, 11.8), tA2 = at('plot', 'allah', 1, 13.6), tSt = at('plot', 'strateges', 0, 15.3);
      shots(c, t, [
        [0, (cc, q) => mecca31(cc, t, { night: 1, crowd: false, z: lerp(1.0, 1.06, ease(seg(q, 0, tRe))), cx: 540, cy: 1180 })],
        [tRe - 0.3, (cc, q) => council53(cc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, tCo - tRe))), talk: 1 })],
        [tCo - 0.3, (cc, q) => council53(cc, t, { z: lerp(1.75, 1.85, ease(seg(q, 0, tC2 - tCo))), cx: 660, cy: 1500, talk: 1 })],
        [tC2 - 0.3, (cc, q) => mecca31(cc, t, { night: 1, crowd: false, z: lerp(1.3, 1.22, ease(seg(q, 0, tA2 - tC2))), cx: 540, cy: 1250, dark: 0.3 })],
        [tA2 - 0.3, (cc, q) => thawrOut53(cc, t, NX53(NIGHTO53, { z: lerp(1.0, 1.06, ease(seg(q, 0, d - tA2))), cx: 560, cy: 1150, light: { x: 760, a: 0.25 * ramp(t, tSt - 0.4, 1.0), w: 520 } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade53(t, 0.1, tCo, d); quote42(c, 'À LA MECQUE…', 'ILS SE RÉUNISSENT', a1, 260, 76, 76, ramp(t, tRe - 0.4, 0.3)); caption(c, 'en secret, la nuit', 520, a1 * ramp(t, tSe - 0.3, 0.3), 34);
      const a2 = fade53(t, tCo - 0.3, tC2, d); topShade(c, a2 * 1.6); caption(c, 'le Coran le dit', 230, a2, 32);
      bigWord27(c, '« T\'EMPRISONNER,', 320, a2 * ramp(t, tEm - 0.4, 0.3), 70); bigWord27(c, 'TE TUER', 410, a2 * ramp(t, tTu - 0.3, 0.3), 76, '#f6c453'); bigWord27(c, 'OU TE BANNIR »', 500, a2 * ramp(t, tBa - 0.3, 0.3), 70);
      caption(c, 'Al-Anfal, verset 30', 570, a2 * ramp(t, tBa, 0.3), 28);
      const a3 = fade53(t, tC2 - 0.3, tA2, d); topShade(c, a3 * 1.6); arabic(c, 'ويمكرون ويمكر الله', 250, a3, 92);
      bigWord27(c, 'ILS COMPLOTAIENT…', 380, a3, 64); bigWord27(c, 'ALLAH DÉJOUAIT LEUR PLAN', 470, a3 * ramp(t, tDj - 0.4, 0.3), 58, '#f6c453');
      const a4 = fade53(t, tA2 - 0.3, null, d); topShade(c, a4 * 1.6); arabic(c, 'والله خير الماكرين', 250, a4, 92);
      bigWord27(c, 'LE MEILLEUR', 380, a4 * ramp(t, tA2 + 0.3, 0.3), 76); bigWord27(c, 'DES STRATÈGES', 475, a4 * ramp(t, tSt - 0.5, 0.3), 82, '#f6c453');
    },
  },
  // 4. that night men surround his house; according to the accounts, 'Ali sleeps in his bed under his green cloak… and the Prophet ﷺ goes out without
  //    their seeing him (Ibn Ishaq; Ya-Sin 9) — the Prophet ﷺ is never shown: the guards, the bed, the dust in the moonlight
  night: {
    grade: 'rgba(190,200,255,0.04)',
    draw(c, t, d) {
      const tNu = at('night', 'nuit-la', 0, 0.6), tEn = at('night', 'encerclent', 0, 2.1), tSe = at('night', 'selon', 0, 3.8), tAl = at('night', "'ali", 0, 5.2), tMa = at('night', 'manteau', 0, 7.4), tVe = at('night', 'vert', 0, 8.0),
        tPr = at('night', 'prophete', 0, 9.1), tSa = at('night', 'sans', 0, 10.2), tVo = at('night', 'voient', 0, 11.2);
      shots(c, t, [
        [0, (cc, q) => siege53(cc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, tEn))), cy: 1400 })],
        [tEn - 0.3, (cc, q) => siege53(cc, t, { z: lerp(1.7, 1.78, ease(seg(q, 0, tSe - tEn))), cx: 560, cy: 1500 })],
        [tSe - 0.3, (cc, q) => aliBed53(cc, t, { z: lerp(1.2, 1.28, ease(seg(q, 0, tMa - tSe))) })],
        [tMa - 0.3, (cc, q) => aliBed53(cc, t, { z: lerp(2.1, 2.2, ease(seg(q, 0, tPr - tMa))), cx: 660, cy: 1560 })],
        [tPr - 0.3, (cc, q) => siege53(cc, t, { z: lerp(1.45, 1.5, ease(seg(q, 0, d - tPr))), cx: 580, cy: 1460, dust: ramp(t, tSa - 0.6, 1.0) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade53(t, 0.1, tSe, d); quote42(c, 'CETTE NUIT-LÀ…', 'LA MAISON ENCERCLÉE', a1, 260, 76, 72, ramp(t, tEn - 0.4, 0.3));
      const a2 = fade53(t, tSe - 0.3, tMa, d); topShade(c, a2 * 1.5); bigWord27(c, '\'ALI', 260, a2 * ramp(t, tAl - 0.4, 0.3), 96, '#f6c453'); bigWord27(c, 'DORT DANS SON LIT', 360, a2 * ramp(t, tAl, 0.3), 66);
      caption(c, 'selon les récits (Ibn Ishaq)', 430, a2 * ramp(t, tSe, 0.3), 30);
      const a3 = fade53(t, tMa - 0.3, tPr, d); quote42(c, 'SOUS SON', 'MANTEAU VERT', a3, 260, 70, 90, ramp(t, tVe - 0.5, 0.3));
      const a4 = fade53(t, tPr - 0.3, null, d); topShade(c, a4 * 1.6); arabic(c, 'فأغشيناهم فهم لا يبصرون', 250, a4 * ramp(t, tSa - 0.4, 0.3), 74);
      bigWord27(c, 'IL SORT…', 370, a4, 70); bigWord27(c, 'SANS QU\'ILS LE VOIENT', 460, a4 * ramp(t, tVo - 0.6, 0.3), 66, '#f6c453'); caption(c, 'selon Ibn Ishaq · Yâ-Sîn, verset 9', 525, a4 * ramp(t, tSa, 0.3), 28);
    },
  },
  // 5. with his companion Abu Bakr he goes south, away from Medina, and hides in a cave at the top of Mount Thawr (Bukhari 3905) — two lines of footprints
  south: {
    grade: 'rgba(200,210,255,0.04)',
    draw(c, t, d) {
      const tCm = at('south', 'compagnon', 0, 0.8), tAb = at('south', 'abou', 0, 1.5), tSu = at('south', 'sud', 0, 3.4), tOp = at('south', "l'oppose", 0, 4.0), tMd = at('south', 'medine', 0, 4.7), tCa = at('south', 'cache', 0, 5.8), tGr = at('south', 'grotte', 0, 6.8), tTh = at('south', 'thawr', 0, 8.8);
      shots(c, t, [
        [0, (cc, q) => thawrOut53(cc, t, NX53(NIGHTO53, { night: 0.72, z: lerp(1.42, 1.34, ease(seg(q, 0, tSu))), cx: lerp(360, 460, seg(q, 0, tSu)), cy: 1600, tracks: { a: 1 }, light: { x: 300, a: 0.12, w: 900 } }))],
        [tSu - 0.3, (cc, q) => blurLayer(cc, 10, bc => thawrOut53(bc, t, NX53(NIGHTO53, { z: 1.1, cy: 1200, dark: 0.35 })), 0)],
        [tCa - 0.3, (cc, q) => thawrOut53(cc, t, NX53(NIGHTO53, { z: lerp(1.0, 1.9, ease(seg(q, 0.3, d - tCa))), cx: lerp(560, 930, ease(seg(q, 0.3, d - tCa))), cy: lerp(1150, 560, ease(seg(q, 0.3, d - tCa))),
          trail: seg(t, tCa, tTh + 0.3), tracks: { a: 1 } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade53(t, 0.1, tSu, d); topShade(c, a1 * 1.5); caption(c, 'avec son compagnon', 240, a1 * ramp(t, tCm - 0.3, 0.3), 36); bigWord27(c, 'ABOU BAKR', 340, a1 * ramp(t, tAb - 0.3, 0.3), 96, '#f6c453');
      caption(c, 'deux lignes de pas dans le sable', 420, a1 * ramp(t, tAb + 0.5, 0.3), 30);
      const a2 = fade53(t, tSu - 0.3, tCa, d); topShade(c, a2 * 1.5); bigWord27(c, 'VERS LE SUD', 250, a2, 80, '#f6c453'); caption(c, 'à l\'opposé de Médine', 330, a2 * ramp(t, tOp - 0.3, 0.3), 36);
      map53(c, ramp(t, tSu - 0.1, 1.0), 0, a2, 800);
      const a3 = fade53(t, tCa - 0.3, null, d); topShade(c, a3 * 1.5); arabic(c, 'غار ثور', 250, a3 * ramp(t, tGr - 0.4, 0.3), 110);
      bigWord27(c, 'LA GROTTE', 380, a3 * ramp(t, tGr - 0.4, 0.3), 76); bigWord27(c, 'DU MONT THAWR', 470, a3 * ramp(t, tTh - 0.6, 0.3), 76, '#f6c453');
    },
  },
  // 6. three nights; every evening a shepherd brings them milk (Bukhari 3905) and, according to the accounts, his sheep erase their tracks
  sheep: {
    grade: 'rgba(240,210,190,0.04)',
    draw(c, t, d) {
      const tTr = at('sheep', 'trois', 0, 1.2), tNu = at('sheep', 'nuits', 0, 1.5), tCh = at('sheep', 'chaque', 0, 2.3), tSo = at('sheep', 'soir', 0, 2.8), tBe = at('sheep', 'berger', 0, 3.5), tLa = at('sheep', 'lait', 0, 5.0),
        tSl = at('sheep', 'selon', 0, 6.0), tBr = at('sheep', 'brebis', 0, 7.5), tEf = at('sheep', 'effacent', 0, 8.0), tTc = at('sheep', 'traces', 0, 8.9);
      const nk = seg(t, 0.2, tCh), fd = 40 * Math.max(0, t - tSo + 0.3) + 160;
      shots(c, t, [
        [0, (cc, q) => thawr53(cc, t, { night: 1, moon: { x: lerp(980, 160, frac53(nk * 3)), y: 760 + 120 * Math.abs(frac53(nk * 3) - 0.5), r: 30, ph: 0.72 }, lamps: 1, z: 1.12, cy: 1080 })],
        [tSo - 0.3, (cc, q) => thawrOut53(cc, t, NX53(DUSKO53, { z: lerp(1.25, 1.3, ease(seg(q, 0, tLa - tSo))), cx: 380, cy: 1520, tracks: { a: 1, erase: -420 + fd - 40 }, items: push => flock53(push, t, fd, { nt: 0.25 }) }))],
        [tLa - 0.3, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, z: lerp(1.6, 1.68, ease(seg(q, 0, tBr - tLa))), cx: 660, cy: 1150, bowl: 1 })],
        [tBr - 0.3, (cc, q) => thawrOut53(cc, t, NX53(DUSKO53, { k: 0.75, z: lerp(1.75, 1.8, ease(seg(q, 0, d - tBr))), cx: lerp(300, 380, seg(q, 0, d - tBr)), cy: 1690, tracks: { a: 1, erase: -420 + fd - 40 }, items: push => flock53(push, t, fd, { nt: 0.25 }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade53(t, 0.1, tSo, d); topShade(c, a1 * 1.5); bigWord27(c, 'TROIS NUITS', 270, a1 * ramp(t, tTr - 0.3, 0.3), 92, '#f6c453'); nights53(c, 3 * nk, a1, 1720);
      const a2 = fade53(t, tSo - 0.3, tLa, d); quote42(c, 'CHAQUE SOIR…', 'UN BERGER', a2, 260, 76, 86, ramp(t, tBe - 0.4, 0.3)); caption(c, '\'Amir ibn Fuhayra', 520, a2 * ramp(t, tBe, 0.3), 30);
      const a3 = fade53(t, tLa - 0.3, tBr, d); quote42(c, 'DU LAIT', null, a3, 270, 96, 0, 0); caption(c, 'Sahih al-Bukhari 3905', 350, a3, 30);
      const a4 = fade53(t, tBr - 0.3, null, d); quote42(c, 'SES BREBIS EFFACENT', 'LEURS TRACES', a4, 260, 64, 84, ramp(t, tTc - 0.6, 0.3)); caption(c, 'selon les récits', 520, a4, 30);
    },
  },
  // 7. Quraysh promises a hundred she-camels for each of them (Bukhari 3906); the trackers search the mountains… and climb up to the cave
  trackers: {
    grade: 'rgba(250,225,190,0.05)',
    draw(c, t, d) {
      const tQu = at('trackers', 'quraysh', 0, 0.2), tCe = at('trackers', 'cent', 0, 1.2), tCh = at('trackers', 'chamelles', 0, 1.5), tCa = at('trackers', 'chacun', 0, 2.5), tPi = at('trackers', 'pisteurs', 0, 4.0), tMo = at('trackers', 'montagnes', 0, 5.5),
        tRe = at('trackers', 'remontent', 0, 6.8), tGr = at('trackers', 'grotte', 0, 8.1);
      shots(c, t, [
        [0, (cc, q) => mecca31(cc, t, { night: 0, z: lerp(1.0, 1.06, ease(seg(q, 0, tPi))), cx: 540, cy: 1180, dusk: 0.1, sunX: 300, sunY: 900 })],
        [tPi - 0.3, (cc, q) => thawrOut53(cc, t, NX53(DAYO53, { z: lerp(1.35, 1.42, ease(seg(q, 0, tRe - tPi))), cx: 470, cy: 1470, tracks: { a: 0.8 }, items: push => trackers53(push, t, { point: 0.8 * ramp(t, tMo - 0.6, 0.5) }) }))],
        [tRe - 0.3, (cc, q) => thawrOut53(cc, t, NX53(DAYO53, { z: lerp(1.5, 1.95, ease(seg(q, 0, d - tRe))), cx: lerp(820, 920, ease(seg(q, 0, d - tRe))), cy: lerp(760, 560, ease(seg(q, 0, d - tRe))),
          onMass: cc => climbers53(cc, t, lerp(0.55, 0.93, seg(t, tRe - 0.3, d + 0.3))) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade53(t, 0.05, tPi, d); topShade(c, a1 * 1.5); bigWord27(c, 'QURAYSH PROMET', 250, a1, 70); bigWord27(c, '100 CHAMELLES', 350, a1 * ramp(t, tCe - 0.3, 0.3), 88, '#f6c453');
      caption(c, 'pour chacun d\'eux · Sahih al-Bukhari 3906', 420, a1 * ramp(t, tCa - 0.3, 0.3), 30); camels53(c, ramp(t, tCe, 1.6), a1 * ramp(t, tCe - 0.3, 0.3), 1765);
      const a2 = fade53(t, tPi - 0.3, tRe, d); quote42(c, 'LES PISTEURS', 'FOUILLENT LES MONTAGNES', a2, 260, 80, 62, ramp(t, tMo - 0.6, 0.3));
      const a3 = fade53(t, tRe - 0.3, null, d); quote42(c, '… ET REMONTENT', 'JUSQU\'À LA GROTTE', a3, 260, 70, 76, ramp(t, tGr - 0.6, 0.3));
    },
  },
  // 8. Abu Bakr raises his head… and sees their feet; « O Messenger of Allah, if one of them looked down at his feet, he would see us » (Bukhari 3653)
  feet: {
    grade: 'rgba(190,200,255,0.04)',
    draw(c, t, d) {
      const tLe = at('feet', 'leve', 0, 0.9), tTe = at('feet', 'tete', 0, 1.4), tVo = at('feet', 'voit', 0, 2.3), tPi = at('feet', 'pieds', 0, 3.1), tMu = at('feet', 'murmure', 0, 4.0), tMe = at('feet', 'messager', 0, 5.3),
        tRg = at('feet', 'regardait', 0, 7.5), tP2 = at('feet', 'pieds', 1, 8.5), tVe = at('feet', 'verrait', 0, 9.7);
      const inn = ramp(t, 0, 2.4);
      shots(c, t, [
        [0, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, legs: feetLegs53(t, { inn }), z: lerp(1.35, 1.2, ease(seg(q, 0.3, tVo))), cy: lerp(1560, 1060, ease(seg(q, tLe - 0.2, tTe + 1.0))) })],
        [tVo - 0.3, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, legs: feetLegs53(t, { inn }), z: lerp(1.9, 2.0, ease(seg(q, 0, tMu - tVo))), cx: 560, cy: 990 })],
        [tMu - 0.3, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, legs: feetLegs53(t, { inn }), z: lerp(1.12, 1.18, ease(seg(q, 0, tRg - tMu))), cy: 1040 })],
        [tRg - 0.3, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, legs: feetLegs53(t, { inn }), z: lerp(2.5, 2.7, ease(seg(q, 0, d - tRg))), cx: 330, cy: 1020 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade53(t, 0.1, tMu, d); topShade(c, a1 * 1.5); bigWord27(c, 'IL LÈVE LA TÊTE…', 260, a1 * ramp(t, tLe - 0.4, 0.3), 70); bigWord27(c, 'ET VOIT LEURS PIEDS', 360, a1 * ramp(t, tPi - 0.6, 0.3), 70, '#f6c453');
      caption(c, 'Abou Bakr · Sahih al-Bukhari 3653', 430, a1 * ramp(t, tTe, 0.3), 30);
      const a2 = fade53(t, tMu - 0.3, tRg, d); topShade(c, a2 * 1.6); arabic(c, 'لو أن أحدهم نظر تحت قدميه لأبصرنا', 250, a2, 60);
      bigWord27(c, '« Ô MESSAGER D\'ALLAH… »', 360, a2 * ramp(t, tMe - 0.4, 0.3), 58); caption(c, 'murmure Abou Bakr', 430, a2, 30);
      const a3 = fade53(t, tRg - 0.3, null, d); topShade(c, a3 * 1.6); bigWord27(c, '« S\'IL REGARDAIT À SES PIEDS…', 260, a3, 52); bigWord27(c, 'IL NOUS VERRAIT »', 360, a3 * ramp(t, tVe - 0.6, 0.3), 80, '#f6c453');
    },
  },
  // 9. PROMISE KEPT — the five words: « Lâ tahzan, inna Llâha ma'anâ » — do not be sad, Allah is with us (At-Tawba 40)
  words: {
    grade: 'rgba(240,225,200,0.04)',
    draw(c, t, d) {
      const tPr = at('words', 'prophete', 0, 0.6), tCi = at('words', 'cinq', 0, 2.4), tCo = at('words', 'coran', 0, 4.3), tLa = at('words', 'la', 0, 5.1), tTa = at('words', 'tahzan', 0, 5.5), tIn = at('words', 'inna', 0, 6.1), tLl = at('words', 'llaha', 0, 6.4), tMa = at('words', "ma'ana", 0, 6.8),
        tNe = at('words', 'ne', 0, 8.2), tTr = at('words', 'triste', 0, 9.0), tAl = at('words', 'allah', 0, 9.6), tAv = at('words', 'avec', 0, 10.3);
      const n = ramp(t, tLa - 0.1, 0.3) + ramp(t, tTa - 0.1, 0.3) + ramp(t, tIn - 0.1, 0.3) + ramp(t, tLl - 0.1, 0.3) + ramp(t, tMa - 0.1, 0.3);
      const sak = 0.12 + 0.5 * ramp(t, tLa, 2.5) + 0.3 * ramp(t, tNe, 1.5);
      shots(c, t, [
        [0, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, legs: feetLegs53(t), z: lerp(1.25, 1.2, ease(seg(q, 0, tLa))), cy: 1180, sak })],
        [tLa - 0.4, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, legs: feetLegs53(t), z: lerp(1.0, 1.05, ease(seg(q, 0, tNe - tLa))), cy: 1000, sak })],
        [tNe - 0.3, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, legs: feetLegs53(t), z: lerp(1.45, 1.38, ease(seg(q, 0, d - tNe))), cy: 1330, sak })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade53(t, 0.1, tLa, d); topShade(c, a1 * 1.5); arabic(c, 'صلى الله عليه وسلم', 250, a1, 64); bigWord27(c, 'IL LUI RÉPOND', 360, a1 * ramp(t, tPr + 0.3, 0.3), 76);
      bigWord27(c, 'PAR CES 5 MOTS', 450, a1 * ramp(t, tCi - 0.3, 0.3), 70, '#f6c453'); caption(c, 'gardés dans le Coran', 520, a1 * ramp(t, tCo - 0.4, 0.3), 32);
      const a2 = fade53(t, tLa - 0.4, tNe, d); five53(c, n, a2, 360, { size: 132, label: 'LÂ TAHZAN, INNA LLÂHA MA\'ANÂ' });
      const a3 = fade53(t, tNe - 0.3, null, d); five53(c, 5, a3, 250, { size: 92, dots: false });
      bigWord27(c, '« NE SOIS PAS TRISTE,', 380, a3 * ramp(t, tNe - 0.2, 0.3), 62); bigWord27(c, 'ALLAH EST AVEC NOUS »', 470, a3 * ramp(t, tAl - 0.4, 0.3), 70, '#f6c453'); caption(c, 'At-Tawba, verset 40', 535, a3 * ramp(t, tAv, 0.3), 30);
    },
  },
  // 10. Allah sent down His tranquillity upon him and supported him with soldiers you did not see (At-Tawba 40); the trackers leave… without having looked down
  sakina: {
    grade: 'rgba(250,232,205,0.05)',
    draw(c, t, d) {
      const tDe = at('sakina', 'descendre', 0, 0.9), tSe = at('sakina', 'serenite', 0, 2.2), tSo = at('sakina', 'soldats', 0, 4.5), tIn = at('sakina', 'invisibles', 0, 5.0), tPi = at('sakina', 'pisteurs', 0, 6.6), tRe = at('sakina', 'repartent', 0, 7.1),
        tSa = at('sakina', 'sans', 0, 8.2), tBa = at('sakina', 'baisse', 0, 8.9);
      const sak = 0.6 + 0.4 * ramp(t, tDe, 1.6), aw = Math.max(0, t - tPi + 0.2) / 3.2;
      shots(c, t, [
        [0, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, legs: feetLegs53(t), z: lerp(1.3, 1.22, ease(seg(q, 0, tSo))), cy: 1250, sak })],
        [tSo - 0.3, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, legs: feetLegs53(t), z: lerp(1.0, 1.04, ease(seg(q, 0, tPi - tSo))), cy: 990, sak })],
        [tPi - 0.3, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, legs: feetLegs53(t, { away: aw }), z: lerp(1.15, 1.1, ease(seg(q, 0, tSa - tPi))), cy: 1040, sak })],
        [tSa - 0.3, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, legs: feetLegs53(t, { away: aw }), z: lerp(1.4, 1.48, ease(seg(q, 0, d - tSa))), cy: 1250, sak })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade53(t, 0.1, tSo, d); topShade(c, a1 * 1.6); arabic(c, 'فأنزل الله سكينته عليه', 250, a1, 84); bigWord27(c, 'SA SÉRÉNITÉ', 380, a1 * ramp(t, tSe - 0.5, 0.3), 92, '#f6c453');
      const a2 = fade53(t, tSo - 0.3, tPi, d); quote42(c, 'DES SOLDATS', 'INVISIBLES', a2, 260, 80, 92, ramp(t, tIn - 0.5, 0.3)); caption(c, 'At-Tawba, verset 40', 520, a2, 30);
      const a3 = fade53(t, tPi - 0.3, tSa, d); quote42(c, 'LES PISTEURS', 'REPARTENT…', a3, 260, 80, 86, ramp(t, tRe - 0.4, 0.3));
      const a4 = fade53(t, tSa - 0.3, null, d); quote42(c, 'SANS AVOIR', 'BAISSÉ LES YEUX', a4, 260, 80, 80, ramp(t, tBa - 0.5, 0.3));
    },
  },
  // 11. the third morning, the guide arrives with two she-camels (Bukhari 3905); in Medina, a whole people who waited every morning cries out with joy (Bukhari 3906)
  medina: {
    grade: 'rgba(250,228,200,0.05)',
    draw(c, t, d) {
      const tTr = at('medina', 'troisieme', 0, 0.4), tGu = at('medina', 'guide', 0, 1.9), tDe = at('medina', 'deux', 0, 3.0), tCh = at('medina', 'chamelles', 0, 3.4), tMd = at('medina', 'medine', 0, 4.8), tPe = at('medina', 'peuple', 0, 5.9),
        tAt = at('medina', "l'attendait", 0, 6.9), tCq = at('medina', 'chaque', 0, 7.6), tCr = at('medina', 'crie', 0, 8.7), tJo = at('medina', 'joie', 0, 9.2);
      const GM = 330, gd = Math.min(Math.max(0, t - tGu + 0.3) * 90, GM);
      const guide = push => { const gx = 260 + gd, gy = gY53(gx) + 40; push(gy, cc => fig(cc, GUIDE53, { x: gx, y: gy, h: hY53(gy), dir: 1, walk: gd < GM ? stepOf(gd, hY53(gy)) : null, staff: true, t, light: 1, wind: 0.35, ink: 0.65 }));
        [[-230, 6, 0.6], [-460, 22, 0.58]].forEach(([dx, dy, s], i) => { const x = gx + dx, y = gY53(x) + dy; push(y, cc => camel(cc, x, y, s, i ? '#a87c52' : '#b88a5a', gd < GM ? camelT(gd, s) + i * 0.7 : t * 0.2 + i, 1, i ? '#3a4a6a' : '#7a3a2a', { walk: gd < GM, head: gd < GM ? 0 : 0.5 + 0.3 * Math.sin(t * 0.6 + i) })); }); };
      const people = push => [[380, 1680, 0, 1], [520, 1720, 2, 1], [660, 1660, 4, 1], [800, 1740, 7, -1], [250, 1760, 5, 1]].forEach(([x, y, f, dr], i) => push(y, cc => fig(cc, FOLK[f], { x, y, h: hR52(y), dir: dr, t: t + i, light: 1, wind: 0.3, ink: 0.65,
        armUp: ramp(t, tCr - 0.4 + i * 0.1, 0.4) * (0.75 + 0.2 * Math.sin(t * 5 + i)) + (1 - ramp(t, tCr - 0.4, 0.4)) * (i % 2 ? 0.45 : 0) })));
      shots(c, t, [
        [0, (cc, q) => thawrOut53(cc, t, NX53(DAWNO53, { z: lerp(1.0, 1.06, ease(seg(q, 0, tGu))), cx: 560, cy: 1180, caveGlow: 0.3 }))],
        [tGu - 0.3, (cc, q) => thawrOut53(cc, t, NX53(DAWNO53, { z: lerp(1.05, 1.1, ease(seg(q, 0, tMd - tGu))), cx: lerp(250, 330, seg(q, 0, tMd - tGu)), cy: 1420, items: guide }))],
        [tMd - 0.3, (cc, q) => blurLayer(cc, 10, bc => medina52(bc, t, { sky: 'day', sunA: 0.7, sunX: 760, sunY: 640, lush: 1, z: 1.05, cx: 540, cy: 1320, dark: 0.3 }), 0)],
        [tPe - 0.3, (cc, q) => medina52(cc, t, { sky: 'day', sunA: 0.7, sunX: 760, sunY: 640, lush: 1, z: lerp(1.05, 1.12, ease(seg(q, 0, tCr - tPe))), cx: 560, cy: 1330, items: people,
          post: c2 => dustCloud(c2, t, 1120, 1500, 1240, 90, '#e8c8a0', 0.45, SEED53 + 150) })],
        [tCr - 0.3, (cc, q) => medina52(cc, t, { sky: 'day', sunA: 0.7, sunX: 760, sunY: 640, lush: 1, z: lerp(1.6, 1.68, ease(seg(q, 0, d - tCr))), cx: 540, cy: 1480, items: people })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade53(t, 0.05, tGu, d); topShade(c, a1 * 1.4); bigWord27(c, 'LE 3e MATIN', 270, a1, 86, '#f6c453'); nights53(c, 3, a1, 1720);
      const a2 = fade53(t, tGu - 0.3, tMd, d); quote42(c, 'LE GUIDE', 'ET DEUX CHAMELLES', a2, 260, 80, 70, ramp(t, tDe - 0.4, 0.3)); caption(c, 'Sahih al-Bukhari 3905', 520, a2, 30);
      const a3 = fade53(t, tMd - 0.3, tPe, d); topShade(c, a3 * 1.4); bigWord27(c, 'MÉDINE', 270, a3, 96, '#f6c453'); map53(c, 1, ramp(t, tMd - 0.3, 1.0), a3, 800);
      const a4 = fade53(t, tPe - 0.3, tCr, d); quote42(c, 'ILS L\'ATTENDAIENT', 'CHAQUE MATIN', a4, 260, 70, 80, ramp(t, tCq - 0.4, 0.3)); caption(c, 'Sahih al-Bukhari 3906', 520, a4, 30);
      const a5 = fade53(t, tCr - 0.3, null, d); quote42(c, 'CRIS DE JOIE', null, a5, 270, 96, 0, 0);
    },
  },
  // 12. the question to the viewer: how many were they in the cave? two… or three? « What do you think of two, of whom Allah is the third? » (Bukhari 3653, Muslim 2381)
  question: {
    grade: 'rgba(210,215,255,0.04)',
    draw(c, t, d) {
      const tGr = at('question', 'grotte', 0, 2.6), tCo = at('question', 'combien', 0, 4.0), tDe = at('question', 'deux', 0, 5.0), tTr = at('question', 'trois', 0, 5.9), tPr = at('question', 'prophete', 0, 7.0), tPe = at('question', 'penses-tu', 0, 9.1),
        tD2 = at('question', 'deux', 1, 9.9), tAl = at('question', 'allah', 0, 10.8), tTi = at('question', 'troisieme', 0, 11.6);
      shots(c, t, [
        [0, (cc, q) => hero53(cc, 40 + t, { z: lerp(1.05, 1.1, ease(seg(q, 0, tCo))), cy: 1010 })],
        [tCo - 0.3, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, z: lerp(1.3, 1.24, ease(seg(q, 0, tPr - tCo))), cy: 1240 })],
        [tPr - 0.3, (cc, q) => thawr53(cc, t, { night: 1, moon: MOON53, lamps: 1, z: lerp(1.0, 1.06, ease(seg(q, 0, d - tPr))), cy: 1000, sak: 0.4 + 0.5 * ramp(t, tAl - 0.4, 1.2) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade53(t, 0.1, tPr, d); topShade(c, a1 * 1.6); bigWord27(c, 'DANS CETTE GROTTE…', 250, a1 * ramp(t, tGr - 0.5, 0.3), 66); bigWord27(c, 'ILS ÉTAIENT COMBIEN ?', 345, a1 * ramp(t, tCo - 0.5, 0.3), 70, '#f6c453');
      bigWord27(c, 'DEUX… OU TROIS ?', 445, a1 * ramp(t, tDe - 0.3, 0.3), 80); caption(c, 'réponds en commentaire', 515, a1 * ramp(t, tTr, 0.3), 34);
      const a2 = fade53(t, tPr - 0.3, null, d); topShade(c, a2 * 1.6); arabic(c, 'ما ظنك باثنين الله ثالثهما', 250, a2 * ramp(t, tPe - 0.5, 0.3), 76);
      bigWord27(c, '« DEUX, DONT ALLAH', 370, a2 * ramp(t, tD2 - 0.3, 0.3), 70); bigWord27(c, 'EST LE TROISIÈME »', 460, a2 * ramp(t, tTi - 0.6, 0.3), 76, '#f6c453');
      caption(c, 'par Son secours · Sahih al-Bukhari 3653, Muslim 2381', 525, a2 * ramp(t, tTi, 0.3), 28);
    },
  },
  // 13. the lesson: they prepared everything — the guide, the cave, the tracks — then they relied on Allah. Do your part… and when you are afraid: Allah is with us
  lesson: {
    grade: 'rgba(250,228,200,0.05)',
    draw(c, t, d) {
      const tPp = at('lesson', 'prepare', 0, 1.3), tGu = at('lesson', 'guide', 0, 2.5), tGr = at('lesson', 'grotte', 0, 3.3), tTr = at('lesson', 'traces', 0, 4.3), tPu = at('lesson', 'puis', 0, 5.1), tRm = at('lesson', 'remis', 0, 6.3),
        tFa = at('lesson', 'fais', 0, 7.7), tPa = at('lesson', 'part', 0, 8.2), tPe = at('lesson', 'peur', 0, 9.9), tDi = at('lesson', 'dis-toi', 0, 10.4), tAl = at('lesson', 'allah', 1, 11.4), tNo = at('lesson', 'nous', 0, 12.4);
      shots(c, t, [
        [0, (cc, q) => thawrOut53(cc, t, NX53(DAWNO53, { z: lerp(1.0, 1.05, ease(seg(q, 0, tPu))), cx: 560, cy: 1170 }))],
        [tPu - 0.3, (cc, q) => thawrOut53(cc, t, NX53(DAWNO53, { k: 0.5, z: lerp(1.45, 1.6, ease(seg(q, 0, tFa - tPu))), cx: 880, cy: 640, caveGlow: 0.5 * ramp(t, tRm - 0.3, 0.8), light: { x: 780, a: 0.2 * ramp(t, tRm - 0.3, 0.8), w: 400 } }))],
        [tFa - 0.3, (cc, q) => thawr53(cc, t, { night: 0, sky: 'dawn', to: 'gold', k: 0.4, sunA: 0.55, sunX: 760, sunY: 940, haze: '#f0c8b0', z: lerp(1.15, 1.1, ease(seg(q, 0, tDi - tFa))), cy: 1060, sak: 0.35 })],
        [tDi - 0.3, (cc, q) => thawr53(cc, t, { night: 0, sky: 'dawn', to: 'gold', k: 0.5, sunA: 0.6, sunX: 760, sunY: 930, haze: '#f0c8b0', z: lerp(1.0, 1.06, ease(seg(q, 0, d - tDi))), cy: 1000, sak: 0.55 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade53(t, 0.1, tPu, d); topShade(c, a1 * 1.6); bigWord27(c, 'ILS AVAIENT TOUT PRÉPARÉ', 250, a1 * ramp(t, tPp - 0.5, 0.3), 58);
      [['LE GUIDE ✓', tGu], ['LA GROTTE ✓', tGr], ['LES TRACES ✓', tTr]].forEach(([s, tt], i) => bigWord27(c, s, 345 + i * 80, a1 * ramp(t, tt - 0.3, 0.3), 58, '#f6c453'));
      const a2 = fade53(t, tPu - 0.3, tFa, d); quote42(c, 'PUIS ILS S\'EN SONT', 'REMIS À ALLAH', a2, 260, 70, 84, ramp(t, tRm - 0.4, 0.3));
      const a3 = fade53(t, tFa - 0.3, tDi, d); quote42(c, 'FAIS TA PART…', 'ET QUAND TU AS PEUR', a3, 260, 84, 62, ramp(t, tPe - 0.6, 0.3));
      const a4 = fade53(t, tDi - 0.3, null, d); five53(c, 5, a4, 250, { size: 96, dots: false }); bigWord27(c, 'ALLAH', 390, a4 * ramp(t, tAl - 0.4, 0.3), 96, '#f6c453'); bigWord27(c, 'EST AVEC NOUS', 490, a4 * ramp(t, tNo - 0.7, 0.3), 80);
    },
  },
  cta: {
    grade: 'rgba(200,210,255,0.03)',
    draw(c, t, d) {
      hero53(c, 60 + t, { z: lerp(1.12, 1.06, seg(t, 0, d)), cy: 1000 });
      c.fillStyle = 'rgba(6,8,18,0.32)'; c.fillRect(0, 0, W, H);
      ctaText53(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(200,210,255,0.03)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero53(c, 60 + cd + t, { z: lerp(1.06, 1.0, seg(t, 0, d - 0.8)), cy: 1000 }); }
      else hero53(c, 0, { z: 1.0, cy: 1000 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.32 * k})`; c.fillRect(0, 0, W, H);
      ctaText53(c, k);
      flashW(c, 0.2 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts53(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero53(c, 3.0, { z: 1.12, cx: 540, cy: 1060 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.9)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS53(c, 1);
      textS(c, 'À UN PAS', 260, 1, '700 132px Lora', 132, '#f6c453', 24);
      textGlow(c, 'DE LA GROTTE', W / 2, 385, '700 92px Lora', '#fff6e0', 1, '#000', 24);
      textGlow(c, 'Ils ne les ont pas vus…', W / 2, 475, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.88)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'لا تحزن إن الله معنا', 1690, 1, 84);
      textGlow(c, 'La grotte de Thawr · sourate At-Tawba 40', W / 2, 1790, 'italic 500 42px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
