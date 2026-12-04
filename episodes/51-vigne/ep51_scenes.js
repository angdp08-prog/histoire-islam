
// ---------- episode 51 scenes
const DAYV51 = { sky: 'day', to: 'gold', k: 0.25, sunA: 0.5, sunX: 250, sunY: 900, ripe: 1 };
const GOLDV51 = { sky: 'gold', sunA: 0.85, sunX: 260, sunY: 1000, ripe: 1 };
const DAWNV51 = { sky: 'dawn', sunA: 0.6, sunX: 820, sunY: 1100, haze: '#f0c8b0' };
// the owner and the shepherd standing in the devastated vineyard at dawn, a few sheep still among the stripped vines
function dawnSet51(T, o = {}) { return NX51(DAWNV51, { eat: 1, sheep: [[150, 1420, 1, { graze: true }], [760, 1450, -1, { browse: 0.5 }], [900, 1560, -1, { graze: true }], [380, 1400, 1, { lamb: true, graze: true }]],
  items: push => { person51(push, OWN51, T, { x: 330, y: 1700, dir: 1, armUp: o.armUp || 0, reach: o.reach || 0 }); person51(push, SHEP51, T + 3, { x: 700, y: 1690, dir: -1, staff: true }); } }, o); }
// the shepherd tending the stripped vines (tying, pruning), the owner's flock grazing on the path
function tend51(T, o = {}) { const rr = 0.55 + 0.35 * Math.sin(T * 2.1); return NX51(DAYV51, { eat: 0.85, ripe: 0,
  items: push => { person51(push, SHEP51, T, { x: 380, y: 1650, dir: 1, reach: rr, armUp: 0.2 + 0.2 * Math.sin(T * 2.1 + 1) }); push(1655, cc => jar(cc, 250, 1655, 0.9)); } }, o); }
// the owner with the flock (milk, wool, lambs)
function flockOwner51(T, o = {}) { return NX51(DAYV51, { eat: 0.85, ripe: 0, sheep: [[260, 1660, 1, { graze: true }], [460, 1700, -1, { graze: true }], [380, 1740, 1, { lamb: true }], [620, 1690, 1, { graze: true }], [180, 1720, 1, { lamb: true, graze: true }], [760, 1650, -1, { graze: true }]],
  items: push => person51(push, OWN51, T, { x: 820, y: 1740, dir: -1, staff: true, reach: o.reach || 0 }) }, o); }
// the regrowth: p 0..4 (the seasons); the vines leaf out (eat 1 -> 0), then the bunches come and ripen; the sky turns day -> gold
function lapse51(c, T, p, o = {}) { const q = (p % 1 + 1) % 1, sk = Math.floor(p) % 2 ? 'gold' : 'day', sk2 = sk === 'day' ? 'gold' : 'day';
  vineyard51(c, T, NX51({ sky: sk, to: sk2, k: ease(q), sunA: 0.6, sunX: lerp(860, 220, q), sunY: 900 + 120 * Math.abs(q - 0.5), eat: clamp(1 - p / 3), ripe: clamp((p - 2.2) / 1.6),
    items: push => person51(push, SHEP51, T, { x: 380, y: 1650, dir: 1, reach: 0.5 + 0.3 * Math.sin(T * 2.1) }) }, o)); }
const SCENES = {
  // 1. HOOK — sheep devoured everything in a field in one single night… and two prophets, a father and his son, gave two different judgments (Al-Anbiya 78-79)
  hook: {
    grade: 'rgba(200,210,240,0.04)',
    draw(c, t, d) {
      const tDe = at('hook', 'deux', 0, 6.0), tPe = at('hook', 'pere', 0, 7.6), tFi = at('hook', 'fils', 0, 8.6), tJu = at('hook', 'jugements', 0, 9.6), tDi = at('hook', 'differents', 0, 10.3);
      shots(c, t, [
        [0, (cc, q) => hero51(cc, t, { z: lerp(1.5, 1.6, ease(seg(q, 0, tDe))), cy: lerp(1560, 1580, seg(q, 0, tDe)) })],
        [tDe - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.05, 1.1, seg(q, 0, 2)), cx: 590, cy: 1250, light: 0.6, thGlow: 0.3 })],
        [tPe - 0.25, (cc, q) => court51(cc, t, { z: lerp(1.75, 1.82, seg(q, 0, 1.2)), cx: 480, cy: 1120 })],
        [tFi - 0.25, (cc, q) => court51(cc, t, { z: lerp(1.8, 1.88, seg(q, 0, 1.2)), cx: 700, cy: 1180, light: 0.8, sk: { reach: 0.3 } })],
        [tJu - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, d - tJu))), cx: 580, cy: 1280, light: 0.6 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts51(c, 1 - ramp(t, tDe - 0.55, 0.25));
      const a2 = fade51(t, tDe - 0.3, tJu, d); seriesTag51(c, a2); topShade(c, a2 * 1.4);
      bigWord27(c, 'DEUX PROPHÈTES', 250, a2, 84, '#f6c453');
      bigWord27(c, 'UN PÈRE…', 350, a2 * ramp(t, tPe - 0.4, 0.3), 70); bigWord27(c, '… ET SON FILS', 435, a2 * ramp(t, tFi - 0.4, 0.3), 70);
      arabic(c, 'داود', 560, a2 * ramp(t, tPe - 0.2, 0.3) * (1 - ramp(t, tFi - 0.4, 0.2)), 96); arabic(c, 'سليمان', 560, a2 * ramp(t, tFi - 0.2, 0.3), 96);
      const a3 = ramp(t, tJu - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); seriesTag51(c, a3); topShade(c, a3 * 1.3);
      bigWord27(c, 'DEUX JUGEMENTS', 250, a3, 80, '#f6c453'); bigWord27(c, 'DIFFÉRENTS', 340, a3 * ramp(t, tDi - 0.4, 0.3), 70);
      two51(c, ramp(t, tJu - 0.1, 0.4), ramp(t, tDi - 0.1, 0.4), a3, 560);
    },
  },
  // 2. sura Al-Anbiya; the open loop: the son's judgment held in a simple bowl of milk
  promise: {
    grade: 'rgba(240,220,190,0.04)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.6), tAn = at('promise', 'al-anbiya', 0, 2.8), tJu = at('promise', 'jugement', 0, 4.3), tBo = at('promise', 'bol', 0, 6.6), tLa = at('promise', 'lait', 0, 7.4);
      shots(c, t, [
        [0, (cc, q) => vineyard51(cc, t, NX51(GOLDV51, { z: lerp(1.0, 1.08, ease(seg(q, 0, tJu))), cx: 540, cy: 1360, sheep: [[-60 + 70 * q, 1700, 1, { walk: sheepStep51(70 * q, hY51(1700) / 300 * 0.62) }], [-200 + 70 * q, 1660, 1, { walk: sheepStep51(70 * q, hY51(1660) / 300 * 0.62) + 0.5 }]],
          items: push => person51(push, OWN51, t, { x: 760, y: 1680, dir: -1, reach: 0.4 }) }))],
        [tJu - 0.3, (cc, q) => blurLayer(cc, lerp(14, 6, ramp(t, tBo - 0.4, 0.8)), bc => milk51(bc, t, { z: lerp(1.05, 1.12, ease(seg(q, 0, d - tJu))), fill: 0.7, glow: 0.6 }), 4)],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = fade51(t, 0.05, tJu, d); topShade(c, a0 * 1.4); arabic(c, 'الأنبياء', 250, a0, 130); seriesTag51(c, a0);
      bigWord27(c, 'SOURATE AL-ANBIYA', 400, a0 * ramp(t, tAn - 0.5, 0.3), 76, '#f6c453'); caption(c, 'une histoire du Coran', 470, a0 * ramp(t, tCo - 0.3, 0.3), 34);
      const a1 = fade51(t, tJu - 0.3, null, d); seriesTag51(c, a1); topShade(c, a1 * 1.5);
      bigWord27(c, 'LE JUGEMENT DU FILS…', 260, a1, 64); bigWord27(c, 'UN SIMPLE BOL', 360, a1 * ramp(t, tBo - 0.5, 0.3), 84, '#f6c453'); bigWord27(c, 'DE LAIT', 450, a1 * ramp(t, tLa - 0.4, 0.3), 84, '#f6c453');
    },
  },
  // 3. according to the exegetes the field was a vineyard; its bunches had come out, heavy and ripe; its owner was waiting for the harvest
  vine: {
    grade: 'rgba(245,225,190,0.04)',
    draw(c, t, d) {
      const tVi = at('vine', 'vigne', 0, 3.1), tGr = at('vine', 'grappes', 0, 4.0), tLo = at('vine', 'lourdes', 0, 5.4), tMu = at('vine', 'mures', 0, 6.2), tPr = at('vine', 'proprietaire', 0, 7.2), tRe = at('vine', 'recolte', 0, 8.9);
      shots(c, t, [
        [0, (cc, q) => vineyard51(cc, t, NX51(GOLDV51, { z: lerp(1.0, 1.08, ease(seg(q, 0, tGr))), cx: lerp(520, 560, seg(q, 0, tGr)), cy: 1330 }))],
        [tGr - 0.3, (cc, q) => vineyard51(cc, t, NX51(GOLDV51, { z: lerp(2.5, 2.62, ease(seg(q, 0, tPr - tGr))), cx: lerp(1000, 1060, seg(q, 0, tPr - tGr)), cy: 1520, fg: false }))],
        [tPr - 0.3, (cc, q) => { const dd = Math.min(60 * q, 160);
          vineyard51(cc, t, NX51(GOLDV51, { z: lerp(1.35, 1.42, ease(seg(q, 0, d - tPr))), cx: 520, cy: 1420,
            items: push => person51(push, OWN51, t, { x: 380 + dd, y: 1700, dir: 1, walk: dd < 160 ? stepOf(dd, hY51(1700)) : null, reach: 0.6 * ramp(q, 2.6, 0.6) }) })); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade51(t, 0.1, tGr, d); topShade(c, a1 * 1.5); arabic(c, 'الحرث', 250, a1, 120);
      bigWord27(c, 'CE CHAMP', 380, a1, 70); bigWord27(c, 'ÉTAIT UNE VIGNE', 465, a1 * ramp(t, tVi - 0.5, 0.3), 76, '#f6c453'); caption(c, 'selon les exégètes (Ibn Mas\'ud, Ibn Abbas)', 530, a1, 28);
      const a2 = fade51(t, tGr - 0.3, tPr, d); quote51(c, 'LOURDES', 'ET MÛRES', a2, 260, 90, 90, ramp(t, tMu - 0.5, 0.3));
      const a3 = fade51(t, tPr - 0.3, null, d); quote51(c, 'SON PROPRIÉTAIRE', 'ATTENDAIT LA RÉCOLTE', a3, 260, 64, 66, ramp(t, tRe - 0.8, 0.3));
    },
  },
  // 4. one night, says the Qur'an, the sheep of another people went in to graze (« nafashat », Al-Anbiya 78); in the morning: devastated
  night: {
    grade: 'rgba(190,200,240,0.05)',
    draw(c, t, d) {
      const tNu = at('night', 'nuit', 0, 1.0), tMo = at('night', 'moutons', 0, 3.4), tPa = at('night', 'paitre', 0, 6.3), tMa = at('night', 'matin', 0, 7.6), tDe = at('night', 'devastee', 0, 9.3),
        tFe = at('night', 'feuilles', 0, 10.8), tGr = at('night', 'grappe', 0, 12.3);
      const nq = Math.max(0, t - tMo + 0.6), eatN = x => clamp((nq * 0.12) - Math.abs(x - 540) / 2400);
      shots(c, t, [
        [0, (cc, q) => vineyard51(cc, t, NX51(HERO51, { z: lerp(1.0, 1.06, ease(seg(q, 0, tMo))), cx: 540, cy: 1300, eat: 0 }))],
        [tMo - 0.3, (cc, q) => vineyard51(cc, t, NX51(HERO51, { z: lerp(1.15, 1.25, ease(seg(q, 0, tMa - tMo))), cx: 560, cy: 1400, eat: eatN, sheep: nightFlock51(t, nq) }))],
        [tMa - 0.3, (cc, q) => vineyard51(cc, t, NX51(DAWNV51, { z: lerp(1.05, 1.12, ease(seg(q, 0, tFe - tMa))), cx: 540, cy: 1340, eat: 1, sheep: [[150, 1420, 1, { graze: true }], [760, 1450, -1, { graze: true }], [900, 1560, -1, { graze: true }]] }))],
        [tFe - 0.3, (cc, q) => vineyard51(cc, t, NX51(DAWNV51, { z: lerp(2.5, 2.6, ease(seg(q, 0, tGr - tFe))), cx: 1040, cy: 1500, eat: 1, fg: false }))],
        [tGr - 0.3, (cc, q) => vineyard51(cc, t, NX51(DAWNV51, { z: lerp(2.2, 2.3, ease(seg(q, 0, d - tGr))), cx: 100, cy: 1510, eat: 1, fg: false }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade51(t, 0.1, tMa, d); topShade(c, a1 * 1.5); arabic(c, 'إذ نفشت فيه غنم القوم', 240, a1, 80);
      bigWord27(c, 'UNE NUIT…', 365, a1, 76); bigWord27(c, 'LES MOUTONS Y ENTRÈRENT', 450, a1 * ramp(t, tMo - 0.4, 0.3), 56, '#f6c453'); caption(c, 'pour paître · Al-Anbiya, verset 78', 515, a1 * ramp(t, tPa - 0.6, 0.3), 28);
      const a2 = fade51(t, tMa - 0.3, tFe, d); quote51(c, 'AU MATIN…', 'LA VIGNE ÉTAIT DÉVASTÉE', a2, 260, 80, 62, ramp(t, tDe - 0.6, 0.3));
      const a3 = fade51(t, tFe - 0.3, null, d); quote51(c, 'PLUS DE FEUILLES,', 'PLUS UNE SEULE GRAPPE', a3, 260, 70, 64, ramp(t, tGr - 0.8, 0.3));
    },
  },
  // 5. the owner and the shepherd before Dawud, king and prophet; his judgment (exegetes): the sheep go to the owner of the vineyard
  court: {
    grade: 'rgba(240,220,190,0.04)',
    draw(c, t, d) {
      const tBe = at('court', 'berger', 0, 1.6), tVi = at('court', 'vinrent', 0, 2.2), tDa = at('court', 'dawud', 0, 3.2), tRo = at('court', 'roi', 0, 4.8), tSe = at('court', 'selon', 0, 6.3),
        tJu = at('court', 'jugea', 0, 7.6), tMo = at('court', 'moutons', 0, 8.6), tRe = at('court', 'reparer', 0, 12.4);
      const pt = 0.45 * ramp(t, tMo - 0.4, 0.5);
      shots(c, t, [
        [0, (cc, q) => vineyard51(cc, t, NX51(dawnSet51(t, { armUp: 0.5 + 0.3 * Math.sin(t * 1.6) }), { z: lerp(1.3, 1.36, ease(seg(q, 0, tVi))), cx: 520, cy: 1440 }))],
        [tVi - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.0, 1.05, ease(seg(q, 0, tDa - tVi))), cx: 540, cy: 1290 })],
        [tDa - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.6, 1.7, ease(seg(q, 0, tSe - tDa))), cx: 470, cy: 1130, thGlow: 0.4 })],
        [tSe - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.2, 1.26, ease(seg(q, 0, d - tSe))), cx: 430, cy: 1260, dk: { reach: pt }, own: { reach: 0.2 * ramp(t, tRe - 0.6, 0.5) } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade51(t, 0.1, tDa, d); quote51(c, 'LE PROPRIÉTAIRE', 'ET LE BERGER', a1, 260, 72, 76, ramp(t, tBe - 0.5, 0.3));
      const a2 = fade51(t, tDa - 0.3, tSe, d); topShade(c, a2 * 1.5); arabic(c, 'داود', 250, a2, 130); bigWord27(c, 'DAWUD', 390, a2, 92, '#f6c453');
      caption(c, 'paix sur lui · roi et prophète', 460, a2 * ramp(t, tRo - 0.5, 0.3), 34);
      const a3 = fade51(t, tSe - 0.3, null, d); topShade(c, a3 * 1.5); bigWord27(c, '« LES MOUTONS IRONT', 260, a3 * ramp(t, tMo - 0.6, 0.3), 62); bigWord27(c, 'AU PROPRIÉTAIRE »', 345, a3 * ramp(t, tMo - 0.2, 0.3), 66, '#f6c453');
      caption(c, 'selon les exégètes', 410, a3, 30); caption(c, 'pour réparer sa perte', 455, a3 * ramp(t, tRe - 0.6, 0.3), 30);
      two51(c, ramp(t, tMo, 0.4), 0, a3 * ramp(t, tJu - 0.3, 0.3), 640);
    },
  },
  // 6. « And We were witness to their judgment » (Al-Anbiya 78); his son Sulayman, still young (eleven, according to some reports), said with respect:
  //    « There is better, O prophet of Allah » (exegetes)
  son: {
    grade: 'rgba(245,225,195,0.05)',
    draw(c, t, d) {
      const tTe = at('son', 'temoin', 0, 2.2), tJu = at('son', 'jugement', 0, 3.2), tFi = at('son', 'fils', 0, 4.6), tSo = at('son', 'soulayman', 0, 5.0), tJe = at('son', 'jeune', 0, 6.3), tOn = at('son', 'onze', 0, 7.0),
        tRes = at('son', 'respect', 0, 9.9), tMi = at('son', 'mieux', 0, 11.2), tPr = at('son', 'prophete', 0, 12.0);
      const dd = Math.min(Math.max(0, t - tOn + 0.3) * 50, 90), walking = dd > 0 && dd < 90;
      shots(c, t, [
        [0, (cc, q) => court51(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tFi))), cx: 540, cy: 1270, thGlow: 0.2, post: c2 => lightFromAbove(c2, t, 540, 0.35 * ramp(t, 0.3, 1.2), 420) })],
        [tFi - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.85, 1.95, ease(seg(q, 0, tOn - tFi))), cx: 710, cy: 1170, light: 1 })],
        [tOn - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.25, 1.3, ease(seg(q, 0, tMi - tOn))), cx: 600, cy: 1250, light: 0.6, sk: { x: 720 - dd, walk: walking ? stepOf(dd, 270) : null } })],
        [tMi - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.55, 1.62, ease(seg(q, 0, d - tMi))), cx: 560, cy: 1170, light: 1, sk: { x: 630, reach: 0.45 * ramp(t, tMi - 0.2, 0.4) }, own: false, shep: false })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade51(t, 0.1, tFi, d); topShade(c, a1 * 1.5); arabic(c, 'وكنا لحكمهم شاهدين', 250, a1, 96);
      bigWord27(c, '« NOUS ÉTIONS TÉMOIN', 375, a1 * ramp(t, tTe - 0.6, 0.3), 62); bigWord27(c, 'DE LEUR JUGEMENT »', 455, a1 * ramp(t, tJu - 0.4, 0.3), 62, '#f6c453'); caption(c, 'Al-Anbiya, verset 78', 515, a1, 28);
      const a2 = fade51(t, tFi - 0.3, tMi, d); topShade(c, a2 * 1.5); arabic(c, 'سليمان', 250, a2, 130); bigWord27(c, 'SOULAYMAN', 390, a2 * ramp(t, tSo - 0.4, 0.3), 92, '#f6c453');
      bigWord27(c, 'ENCORE JEUNE', 470, a2 * ramp(t, tJe - 0.4, 0.3), 56); caption(c, 'onze ans selon certains récits', 530, a2 * ramp(t, tOn - 0.4, 0.3), 32);
      const a3 = fade51(t, tMi - 0.3, null, d); topShade(c, a3 * 1.5); arabic(c, 'غير هذا يا نبي الله', 250, a3, 96);
      bigWord27(c, '« IL Y A MIEUX,', 375, a3, 74, '#f6c453'); bigWord27(c, 'Ô PROPHÈTE D\'ALLAH »', 460, a3 * ramp(t, tPr - 0.5, 0.3), 64); caption(c, 'selon les exégètes (Ibn Kathir)', 520, a3, 28);
    },
  },
  // 7. Sulayman's judgment (exegetes) — PROMISE KEPT: the owner keeps the sheep (milk, wool, lambs); the shepherd tends the vineyard until it is
  //    as it was; then each one takes back his own
  milk: {
    grade: 'rgba(245,228,198,0.05)',
    draw(c, t, d) {
      const tGa = at('milk', 'garde', 0, 1.6), tLa = at('milk', 'lait', 0, 4.1), tLn = at('milk', 'laine', 0, 5.0), tAg = at('milk', 'agneaux', 0, 6.3), tBe = at('milk', 'berger', 0, 7.6), tSo = at('milk', 'soigne', 0, 8.1),
        tRe = at('milk', 'redevienne', 0, 10.5), tAv = at('milk', 'avant', 0, 11.6), tPu = at('milk', 'puis', 0, 12.4), tBi = at('milk', 'bien', 0, 14.2);
      shots(c, t, [
        [0, (cc, q) => vineyard51(cc, t, NX51(flockOwner51(t, { reach: 0.3 }), { z: lerp(1.35, 1.42, ease(seg(q, 0, tLa))), cx: 560, cy: 1470 }))],
        [tLa - 0.3, (cc, q) => milk51(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tBe - tLa))), pour: ramp(q, 0.1, 0.6) * (1 - ramp(t, tAg + 0.3, 0.6)), fill: clamp(0.15 + q * 0.3), wool: ramp(t, tLn - 0.3, 0.5), lamb: ramp(t, tAg - 0.3, 0.5), glow: 0.5 + 0.5 * ramp(q, 0.3, 0.8) })],
        [tBe - 0.3, (cc, q) => vineyard51(cc, t, NX51(tend51(t), { z: lerp(1.55, 1.62, ease(seg(q, 0, tRe - tBe))), cx: 440, cy: 1480 }))],
        [tRe - 0.3, (cc, q) => vineyard51(cc, t, NX51(GOLDV51, { z: lerp(1.1, 1.16, ease(seg(q, 0, tPu - tRe))), cx: 540, cy: 1360, vision: 0.4, eat: 0 }))],
        [tPu - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.1, 1.15, ease(seg(q, 0, d - tPu))), cx: 560, cy: 1270, light: 0.7, sk: { reach: 0.3 }, own: { reach: 0.25 }, shep: { reach: 0.25 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade51(t, 0.1, tLa, d); quote51(c, 'LE PROPRIÉTAIRE', 'GARDE LES MOUTONS', a1, 260, 70, 70, ramp(t, tGa - 0.5, 0.3)); caption(c, 'le jugement de Soulayman, selon les exégètes', 520, a1, 28);
      const a2 = fade51(t, tLa - 0.3, tBe, d); topShade(c, a2 * 1.6);
      bigWord27(c, 'LEUR LAIT', 250, a2, 92, '#f6c453'); bigWord27(c, 'LEUR LAINE', 345, a2 * ramp(t, tLn - 0.4, 0.3), 70); bigWord27(c, 'LEURS AGNEAUX', 430, a2 * ramp(t, tAg - 0.4, 0.3), 70);
      caption(c, 'le voilà, le bol de lait', 500, a2 * ramp(t, tLa + 0.4, 0.4), 32);
      const a3 = fade51(t, tBe - 0.3, tRe, d); quote51(c, 'LE BERGER', 'SOIGNE LA VIGNE', a3, 260, 74, 80, ramp(t, tSo - 0.5, 0.3));
      const a4 = fade51(t, tRe - 0.3, tPu, d); quote51(c, 'JUSQU\'À CE QU\'ELLE', 'REDEVIENNE COMME AVANT', a4, 260, 62, 60, ramp(t, tAv - 0.8, 0.3));
      const a5 = fade51(t, tPu - 0.3, null, d); topShade(c, a5 * 1.4); bigWord27(c, 'PUIS CHACUN', 260, a5, 70); bigWord27(c, 'REPREND SON BIEN', 345, a5 * ramp(t, tBi - 0.8, 0.3), 70, '#f6c453');
      two51(c, 1, ramp(t, tPu, 0.4), a5, 600);
    },
  },
  // 8. no one lost anything; Dawud adopted his son's judgment (reports) — EMOTIONAL PEAK; season after season, the vineyard found its bunches again
  regrow: {
    grade: 'rgba(245,225,195,0.05)',
    draw(c, t, d) {
      const tPe = at('regrow', 'personne', 0, 0.3), tTr = at('regrow', 'troupeau', 0, 3.6), tBe = at('regrow', 'berger', 0, 4.6), tSe = at('regrow', 'selon', 0, 6.9), tDa = at('regrow', 'dawud', 0, 8.0),
        tAd = at('regrow', 'adopta', 0, 8.5), tFi = at('regrow', 'fils', 0, 10.3), tSa = at('regrow', 'saison', 0, 11.6), tVi = at('regrow', 'vigne', 0, 13.8), tGr = at('regrow', 'grappes', 0, 14.9);
      const p = 4 * ease(seg(t, tSa - 0.2, tGr + 0.4));
      shots(c, t, [
        [0, (cc, q) => vineyard51(cc, t, NX51(flockOwner51(t), { z: lerp(1.2, 1.27, ease(seg(q, 0, tBe))), cx: 520, cy: 1440 }))],
        [tBe - 0.3, (cc, q) => vineyard51(cc, t, NX51(tend51(t), { z: lerp(1.45, 1.5, ease(seg(q, 0, tSe - tBe))), cx: 470, cy: 1470 }))],
        [tSe - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.25, 1.36, ease(seg(q, 0, tSa - tSe))), cx: 590, cy: 1180, light: ramp(t, tAd - 0.3, 0.8), thGlow: 0.4, own: false, shep: false,
          dk: { reach: 0.55 * ramp(t, tAd - 0.4, 0.6) }, sk: { x: 650, reach: 0 }, post: c2 => lightRings(c2, 560, 1050, t, 0.14 * ramp(t, tAd, 0.8), 3, 420) })],
        [tSa - 0.3, (cc, q) => lapse51(cc, t, p, { z: lerp(1.2, 1.28, seg(q, 0, d - tSa)), cx: 520, cy: 1440 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade51(t, 0.1, tSe, d); quote51(c, 'PERSONNE', 'NE PERDAIT RIEN', a1, 260, 84, 76, ramp(t, tPe + 0.4, 0.3));
      caption(c, 'le propriétaire vivait du troupeau', 520, a1 * ramp(t, tTr - 1.2, 0.3) * (1 - ramp(t, tBe - 0.4, 0.2)), 30); caption(c, 'le berger retrouverait ses bêtes', 520, a1 * ramp(t, tBe - 0.2, 0.3), 30);
      const a2 = fade51(t, tSe - 0.3, tSa, d); topShade(c, a2 * 1.5); bigWord27(c, 'DAWUD ADOPTA', 260, a2 * ramp(t, tAd - 0.5, 0.3), 76, '#f6c453'); bigWord27(c, 'LE JUGEMENT DE SON FILS', 345, a2 * ramp(t, tFi - 0.8, 0.3), 58);
      caption(c, 'selon les récits', 410, a2, 30);
      const a3 = fade51(t, tSa - 0.3, null, d); topShade(c, a3 * 1.3); bigWord27(c, 'LA VIGNE RETROUVA', 260, a3 * ramp(t, tVi - 0.5, 0.3), 64); bigWord27(c, 'SES GRAPPES', 345, a3 * ramp(t, tGr - 0.4, 0.3), 80, '#f6c453');
      grow51(c, p, a3, 520);
    },
  },
  // 9. the question to the viewer: who was right, the father or the son? « We made Sulayman understand it, and to each We gave wisdom and knowledge » (Al-Anbiya 79)
  question: {
    grade: 'rgba(245,225,200,0.05)',
    draw(c, t, d) {
      const tRa = at('question', 'raison', 0, 2.7), tPe = at('question', 'pere', 0, 3.4), tFi = at('question', 'fils', 0, 4.1), tAl = at('question', 'allah', 0, 5.0), tCo = at('question', 'comprendre', 0, 6.6),
        tCh = at('question', 'chacun', 0, 9.0), tSa = at('question', 'sagesse', 0, 11.0), tSc = at('question', 'science', 0, 12.2);
      shots(c, t, [
        [0, (cc, q) => court51(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, tAl))), cx: 590, cy: 1200, own: false, shep: false, sk: { x: 680 } })],
        [tAl - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.05, 1.12, ease(seg(q, 0, tCh - tAl))), cx: 600, cy: 1260, light: 1, own: false, shep: false, sk: { x: 680 }, post: c2 => lightFromAbove(c2, t, 680, 0.35, 300) })],
        [tCh - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, d - tCh))), cx: 580, cy: 1240, light: 0.8, thGlow: 0.6, own: false, shep: false, sk: { x: 680 }, post: c2 => lightFromAbove(c2, t, 560, 0.3, 520) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade51(t, 0.1, tAl, d); topShade(c, a1 * 1.6); bigWord27(c, 'À TON AVIS :', 250, a1, 60); bigWord27(c, 'QUI AVAIT RAISON ?', 350, a1 * ramp(t, tRa - 0.5, 0.3), 80, '#f6c453');
      bigWord27(c, 'LE PÈRE… OU LE FILS ?', 450, a1 * ramp(t, tPe - 0.4, 0.3), 62); caption(c, 'réponds en commentaire', 520, a1 * ramp(t, tFi + 0.3, 0.3), 36);
      const a2 = fade51(t, tAl - 0.3, tCh, d); topShade(c, a2 * 1.6); arabic(c, 'ففهمناها سليمان', 250, a2, 110);
      bigWord27(c, '« NOUS L\'AVONS FAIT COMPRENDRE', 380, a2 * ramp(t, tCo - 0.8, 0.3), 50); bigWord27(c, 'À SOULAYMAN »', 455, a2 * ramp(t, tCo - 0.2, 0.3), 70, '#f6c453');
      const a3 = fade51(t, tCh - 0.3, null, d); topShade(c, a3 * 1.6); arabic(c, 'وكلا آتينا حكما وعلما', 250, a3, 100);
      bigWord27(c, '« ET À CHACUN… »', 375, a3, 66); bigWord27(c, 'LA SAGESSE', 460, a3 * ramp(t, tSa - 0.4, 0.3), 70, '#f6c453'); bigWord27(c, 'ET LA SCIENCE', 540, a3 * ramp(t, tSc - 0.4, 0.3), 70, '#f6c453');
      caption(c, 'Al-Anbiya, verset 79', 600, a3, 28);
    },
  },
  // 10. the hadith (Bukhari 7352, Muslim 1716): the judge who strives and is right has two rewards; if he errs, one. The Prophet ﷺ is never shown.
  hadith: {
    grade: 'rgba(240,225,205,0.05)',
    draw(c, t, d) {
      const tPr = at('hadith', 'prophete', 0, 1.0), tBu = at('hadith', 'al-bukhari', 0, 5.0), tJu = at('hadith', 'juge', 0, 6.8), tVe = at('hadith', 'verite', 0, 8.3), tTo = at('hadith', 'tombe', 0, 8.9),
        tRe = at('hadith', 'recompenses', 0, 10.5), tTr = at('hadith', 'trompe', 0, 11.9), tUn = at('hadith', 'une', 0, 13.0);
      shots(c, t, [
        [0, (cc, q) => court51(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tJu))), cx: 540, cy: 1250, dim: 0.35, own: false, shep: false, courtiers: false, sk: { a: 0 }, post: c2 => lightFromAbove(c2, t, 540, 0.3 * ramp(t, 0.3, 1.2), 420) })],
        [tJu - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.25, 1.3, ease(seg(q, 0, d - tJu))), cx: 580, cy: 1220, light: 0.6, own: false, shep: false, sk: { x: 680 }, thGlow: 0.3 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade51(t, 0.1, tJu, d); topShade(c, a1 * 1.6); arabic(c, 'صلى الله عليه وسلم', 250, a1, 84);
      bigWord27(c, 'LE PROPHÈTE A DIT', 380, a1 * ramp(t, tPr - 0.4, 0.3), 70, '#f6c453'); caption(c, 'paix et bénédictions sur lui', 445, a1, 30); caption(c, 'Sahih al-Bukhari 7352 · Sahih Muslim 1716', 495, a1 * ramp(t, tBu - 0.5, 0.3), 28);
      const a2 = fade51(t, tJu - 0.3, null, d); topShade(c, a2 * 1.6); arabic(c, 'إذا حكم الحاكم فاجتهد', 240, a2, 84);
      bigWord27(c, 'LE JUGE QUI CHERCHE', 355, a2, 62); bigWord27(c, 'LA VÉRITÉ', 435, a2 * ramp(t, tVe - 0.4, 0.3), 70, '#f6c453');
      rewards51(c, ramp(t, tRe - 0.6, 1.0), ramp(t, tUn - 0.4, 0.5), a2 * ramp(t, tTo - 0.4, 0.3), 660);
    },
  },
  // 11. the lesson: wisdom has no age; listen to those younger than you… and when someone finds better than you, be big enough to recognise it, like Dawud
  lesson: {
    grade: 'rgba(245,228,200,0.06)',
    draw(c, t, d) {
      const tSa = at('lesson', 'sagesse', 0, 0.6), tAg = at('lesson', 'age', 0, 1.6), tEc = at('lesson', 'ecoute', 0, 2.4), tJe = at('lesson', 'jeunes', 0, 3.8), tQu = at('lesson', 'quand', 0, 5.4),
        tGr = at('lesson', 'grand', 0, 8.3), tRe = at('lesson', 'reconnaitre', 0, 9.3), tDa = at('lesson', 'dawud', 0, 10.5);
      shots(c, t, [
        [0, (cc, q) => vineyard51(cc, t, NX51(GOLDV51, { z: lerp(1.05, 1.12, ease(seg(q, 0, tEc))), cx: 540, cy: 1340, sheep: [[240, 1700, 1, { graze: true }], [820, 1690, -1, { lamb: true, graze: true }]] }))],
        [tEc - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.6, 1.68, ease(seg(q, 0, tQu - tEc))), cx: 620, cy: 1160, light: 1, own: false, shep: false, sk: { x: 650, reach: 0.4 } })],
        [tQu - 0.3, (cc, q) => court51(cc, t, { z: lerp(1.3, 1.22, ease(seg(q, 0, d - tQu))), cx: 580, cy: 1200, light: 0.8, thGlow: 0.5, own: false, shep: false, sk: { x: 650 },
          dk: { reach: 0.55 * ramp(t, tGr - 0.4, 0.6) }, post: c2 => lightRings(c2, 560, 1050, t, 0.12 * ramp(t, tRe - 0.4, 0.8), 3, 420) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade51(t, 0.1, tEc, d); quote51(c, 'LA SAGESSE', 'N\'A PAS D\'ÂGE', a1, 260, 84, 92, ramp(t, tAg - 0.5, 0.3));
      const a2 = fade51(t, tEc - 0.3, tQu, d); quote51(c, 'ÉCOUTE CEUX', 'QUI SONT PLUS JEUNES', a2, 260, 76, 66, ramp(t, tJe - 0.8, 0.3));
      const a3 = fade51(t, tQu - 0.3, null, d); topShade(c, a3 * 1.6); bigWord27(c, 'QUAND QUELQU\'UN TROUVE MIEUX,', 250, a3, 48);
      bigWord27(c, 'SOIS ASSEZ GRAND', 345, a3 * ramp(t, tGr - 0.5, 0.3), 74, '#f6c453'); bigWord27(c, 'POUR LE RECONNAÎTRE', 430, a3 * ramp(t, tRe - 0.5, 0.3), 62);
      caption(c, 'comme Dawud', 495, a3 * ramp(t, tDa - 0.4, 0.3), 36);
    },
  },
  cta: {
    grade: 'rgba(200,210,240,0.04)',
    draw(c, t, d) {
      hero51(c, 60 + t, { z: lerp(1.7, 1.62, seg(t, 0, d)), cy: 1590 });
      c.fillStyle = 'rgba(6,8,18,0.32)'; c.fillRect(0, 0, W, H);
      ctaText51(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(200,210,240,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero51(c, 60 + cd + t, { z: lerp(1.62, 1.5, seg(t, 0, d - 0.8)), cy: lerp(1590, 1560, seg(t, 0, d - 0.8)) }); }
      else hero51(c, 0, { z: 1.5 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.32 * k})`; c.fillRect(0, 0, W, H);
      ctaText51(c, k);
      flashW(c, 0.25 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts51(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero51(c, 3, { z: 1.55, cx: 560, cy: 1570 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag51(c, 1);
      textS(c, 'LE JUGEMENT', 250, 1, '700 108px Lora', 108, '#f6c453', 24);
      textGlow(c, 'DE LA VIGNE', W / 2, 365, '700 92px Lora', '#fff6e0', 1, '#000', 24);
      textGlow(c, 'Un père, un fils… et deux jugements', W / 2, 455, 'italic 500 44px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'ففهمناها سليمان', 1680, 1, 90);
      textGlow(c, 'sourate Al-Anbiya · versets 78-79', W / 2, 1790, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
