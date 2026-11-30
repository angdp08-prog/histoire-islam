
// ---------- episode 40 scenes
// Moussa in the valley, depth-sorted; staff/serpent helpers
const M40 = (c, T, o = {}) => push => { push(o.y === undefined ? MOUSA40.y : o.y, () => moussa40(c, T, o)); if (o.extra) o.extra(push); };
const SERP40 = { x: 580, y: 1668 }; const sS40 = () => hY40(SERP40.y) / 300 * 0.6;

// two-line quote; the 2nd line appears on its word (fade + slight grow, never a tiny text before it)
function quote40(c, l1, l2, a, y, s1, s2, k2) { if (a <= 0) return; topShade(c, a * 1.3); bigWord(c, l1, y, a, s1); if (l2 && k2 > 0) bigWord(c, l2, y + 104, a * k2, s2 * (0.88 + 0.12 * k2), '#f6c453'); }

const SCENES = {
  // 1. HOOK — he went to fetch a little fire to warm his family… and it was Allah who spoke to him (Ta-Ha 10-12, An-Nisa 164)
  hook: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const tFe = at('hook', 'feu', 0, 2.0), tFa = at('hook', 'famille', 0, 3.4), tAl = at('hook', 'allah', 0, 4.6), tPa = at('hook', 'parle', 0, 5.6);
      shots(c, t, [
        [0, (cc, q) => hero40(cc, t, { z: lerp(1.12, 1.18, ease(seg(q, 0, tFa))), cy: lerp(1400, 1410, ease(seg(q, 0, tFa))) })],
        [tFa - 0.3, (cc, q) => tuwa40(cc, t, { z: lerp(1.4, 1.45, ease(seg(q, 0, tAl - tFa))), cx: 470, cy: 1380, tree: false, camp: { wifeDir: 1, wifeX: 330 }, spark: [800, 1110, 1, 0.9] })],
        [tAl - 0.3, (cc, q) => tuwa40(cc, t, { z: lerp(2.0, 2.12, ease(seg(q, 0, d - tAl))), cx: 640, cy: 1420, fire: 1, items: M40(cc, t, { staff: true, rim: 1, light: 0.85 }),
          post: c2 => lightRings(c2, TREE40.x, TREE40.y - 200, t, 0.8 * ramp(q, tPa - tAl - 0.4, 0.5), 4, 600) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts40(c, 1 - ramp(t, tAl - 0.5, 0.25));
      caption(c, 'pour réchauffer sa famille', 480, ramp(t, tFa - 0.4, 0.3) * (1 - ramp(t, tAl - 0.5, 0.25)), 34);
      const a2 = ramp(t, tAl - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote40(c, '…ET C\'EST ALLAH', 'QUI LUI A PARLÉ', a2, 260, 80, 100, ramp(t, tPa - 0.5, 0.3)); seriesTag40(c, a2);
      caption(c, '« Et Allah a parlé à Moussa » — An-Nisa, verset 164', 480, a2 * ramp(t, tPa - 0.2, 0.3), 30);
    },
  },
  // 2. a story of the Qur'an, sura Ta-Ha; the open loop: one single gesture was asked of him: to take off his sandals
  promise: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.6), tSo = at('promise', 'sourate', 0, 2.8), tAp = at('promise', 'approcher', 0, 4.4), tGe = at('promise', 'geste', 0, 5.4), tRe = at('promise', 'retirer', 0, 7.0), tSa = at('promise', 'sandales', 0, 7.6);
      shots(c, t, [
        [0, (cc, q) => tuwa40(cc, t, { z: lerp(0.95, 1.0, ease(seg(q, 0, tGe))), cx: 560, cy: 1300, fire: 0.85, items: M40(cc, t, { x: 300, y: 1560, staff: true, rim: 0.6, light: 0.7 }) })],
        [tGe - 0.3, (cc, q) => feet40(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, d - tGe))), off: 0, lit: 0.8 + 0.2 * Math.sin(t * 2) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tGe - 0.4, 0.25)); topShade(c, a0 * 1.3); arabic(c, 'طه', 250, a0, 150);
      bigWord27(c, 'SOURATE TA-HA', 400, a0 * ramp(t, tSo - 0.4, 0.3), 84, '#f6c453'); caption(c, 'une histoire du Coran — versets 9 à 36', 480, a0 * ramp(t, tCo - 0.2, 0.3), 32); seriesTag40(c, a0);
      const a1 = ramp(t, tGe - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quote40(c, 'UN SEUL GESTE…', 'RETIRER SES SANDALES', a1, 260, 84, 84, ramp(t, tRe - 0.4, 0.3));
    },
  },
  // 3. Moussa had fled Egypt; in Madyan he married the daughter of an old man and kept his sheep for years (Al-Qasas 22-28); Ibn Abbas: he fulfilled the longer term, ten years (Bukhari 2684)
  madyan: {
    grade: 'rgba(250,220,180,0.06)',
    draw(c, t, d) {
      const tFu = at('madyan', 'fui', 0, 1.6), tEg = at('madyan', 'egypte', 0, 2.2), tMa = at('madyan', 'madyan', 0, 3.0), tEp = at('madyan', 'epousa', 0, 3.6), tVi = at('madyan', 'vieil', 0, 5.0), tGa = at('madyan', 'garda', 0, 6.0),
        tAn = at('madyan', 'annees', 0, 8.0), tAb = at('madyan', 'abbas', 0, 9.0), tTe = at('madyan', 'terme', 0, 10.4), tDi = at('madyan', 'dix', 0, 11.6);
      const yrs = lerp(0, 10, ease(seg(t, tAb - 0.2, tDi + 0.3)));
      shots(c, t, [
        [0, (cc, q) => trek40(cc, t, q * 120, { sky: 'day', dir: 1, x0: 620, people: [['M', 0]], z: 1.0 })],
        [tMa - 0.3, (cc, q) => madyan40(cc, t, { z: lerp(1.0, 1.05, ease(seg(q, 0, tEp - tMa))), cx: 560, cy: 1300, moussa: { x: 330, y: 1640 } })],
        [tEp - 0.3, (cc, q) => madyan40(cc, t, { z: lerp(1.7, 1.78, ease(seg(q, 0, tGa - tEp))), cx: 680, cy: 1430, wife: true, moussa: { x: 520, y: 1580, reach: 0.3 * ramp(q, 0.6, 0.6) } })],
        [tGa - 0.3, (cc, q) => madyan40(cc, t, { z: lerp(1.25, 1.3, ease(seg(q, 0, tAb - tGa))), cx: lerp(480, 520, seg(q, 0, tAb - tGa)), cy: 1420, moussa: { x: 330, y: 1640 }, dusk: 0.3 * ramp(q, tAn - tGa - 0.5, 1) })],
        [tAb - 0.3, (cc, q) => madyan40(cc, t, { z: 1.0, cx: 540, cy: 1300, dusk: 0.5 + 0.4 * Math.sin(q * 3), lamp: 0.5 + 0.5 * Math.sin(q * 3), moussa: { x: 330, y: 1640 } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMa - 0.4, 0.25)); quote40(c, 'MOUSSA, PAIX SUR LUI,', 'AVAIT FUI L\'ÉGYPTE', a1, 260, 66, 80, ramp(t, tFu - 0.5, 0.3));
      route40(c, lerp(1, 0, ease(seg(t, 0.4, tMa))), a1 * ramp(t, tEg - 0.6, 0.4), 560);
      const a2 = ramp(t, tMa - 0.3, 0.25) * (1 - ramp(t, tAb - 0.4, 0.25)); quote2(c, 'À MADYAN', '', a2, 260, 96); caption(c, 'Al-Qasas, versets 22 à 28', 350, a2, 30);
      bigWord27(c, 'IL ÉPOUSA LA FILLE D\'UN VIEIL HOMME', 430, a2 * ramp(t, tEp - 0.3, 0.3) * (1 - ramp(t, tGa - 0.4, 0.25)), 46, '#f6c453');
      bigWord27(c, 'ET GARDA SES MOUTONS', 430, a2 * ramp(t, tGa - 0.3, 0.3), 56, '#f6c453');
      const a3 = ramp(t, tAb - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); yearCount40(c, yrs, a3, 300); caption(c, 'selon Ibn Abbas (Bukhari) : le terme le plus long', 690, a3 * ramp(t, tTe - 0.4, 0.3), 30);
    },
  },
  // 4. then he took the road back with his family; according to the exegetes, the night was cold and dark and they had lost their way (Ibn Kathir)
  night: {
    grade: 'rgba(200,210,240,0.05)',
    draw(c, t, d) {
      const tRo = at('night', 'route', 0, 1.0), tFa = at('night', 'famille', 0, 2.2), tEx = at('night', 'exegetes', 0, 3.2), tNu = at('night', 'nuit', 0, 4.2), tFr = at('night', 'froide', 0, 5.0), tNo = at('night', 'noire', 0, 5.6), tPe = at('night', 'perdu', 0, 6.6), tCh = at('night', 'chemin', 0, 7.4);
      shots(c, t, [
        [0, (cc, q) => trek40(cc, t, q * 110, { sky: 'night', z: lerp(1.0, 1.04, seg(q, 0, tNu)), wind: 0.4 })],
        [tNu - 0.3, (cc, q) => trek40(cc, t, (q + tNu) * 110, { sky: 'night', z: 1.6, cx: 640, cy: 1450, wind: 1 })],
        [tPe - 0.3, (cc, q) => { const dd = (tPe + Math.min(q, 0.6)) * 110 + Math.max(0, q - 0.6) * 0; trek40(cc, t, dd, { sky: 'night', z: lerp(0.95, 0.9, seg(q, 0, d - tPe)), cy: 1300, wind: 0.8, stop: q > 0.6, dark: 0.1 }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tNu - 0.4, 0.25)); quote40(c, 'IL REPRIT LA ROUTE', 'AVEC SA FAMILLE', a1, 260, 76, 76, ramp(t, tFa - 0.5, 0.3));
      route40(c, lerp(0.02, 0.32, seg(t, 0.2, tNu)), a1 * ramp(t, tRo - 0.3, 0.4), 560);
      const a2 = ramp(t, tNu - 0.3, 0.25) * (1 - ramp(t, tPe - 0.4, 0.25)); quote40(c, 'UNE NUIT FROIDE', 'ET NOIRE', a2 * ramp(t, tFr - 0.6, 0.3), 260, 84, 92, ramp(t, tNo - 0.4, 0.3)); caption(c, 'selon les exégètes (Ibn Kathir)', 470, a2, 30);
      const a3 = ramp(t, tPe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote40(c, 'ILS AVAIENT PERDU', 'LEUR CHEMIN', a3, 260, 76, 92, ramp(t, tCh - 0.5, 0.3));
    },
  },
  // 5. suddenly, on the side of Mount Tur, he saw a fire (Al-Qasas 29); « stay here, I see a fire; perhaps I will bring you a brand from it, or find guidance at the fire » (Ta-Ha 10)
  fire: {
    grade: 'rgba(240,215,180,0.05)',
    draw(c, t, d) {
      const tSo = at('fire', 'soudain', 0, 0.4), tTo = at('fire', 'tour', 0, 2.0), tAp = at('fire', 'apercut', 0, 2.6), tFe = at('fire', 'feu', 0, 3.4), tDi = at('fire', 'dit', 0, 4.2), tRe = at('fire', 'restez', 0, 5.4),
        tVo = at('fire', 'vois', 0, 6.4), tRa = at('fire', 'rapporterai', 0, 8.0), tTi = at('fire', 'tison', 0, 9.2), tGu = at('fire', 'guide', 0, 10.8);
      const sk = q => ramp(q, tFe - 0.6, 0.8);
      shots(c, t, [
        [0, (cc, q) => trek40(cc, t, tFe * 0, { sky: 'night', stop: true, mount: true, spark: [400, 1160, sk(q), 0.9], z: lerp(1.0, 1.06, ease(seg(q, 0, tDi))), cx: 480, cy: 1250, people: [['M', 0], ['D', 190], ['W', 330]], x0: 560 })],
        [tDi - 0.3, (cc, q) => tuwa40(cc, t, { z: lerp(1.55, 1.6, ease(seg(q, 0, tTi - tDi))), cx: 560, cy: 1420, tree: false, camp: { wifeDir: 1, wifeX: 30 }, spark: [800, 1110, 1, 0.9],
          items: M40(cc, t, { x: 560, y: 1560, dir: 1, staff: q < tRe - tDi - 0.4, reach: 0.75 * ramp(q, tRe - tDi - 0.4, 0.5) * (1 - ramp(q, tTi - tDi - 0.8, 0.5)), light: 0.7 }) })],
        [tTi - 0.3, (cc, q) => { const dist = q * 120, p = pathAt40(560, 1560, 900, 1440, dist); tuwa40(cc, t, { z: lerp(1.2, 1.16, ease(seg(q, 0, d - tTi))), cx: lerp(600, 660, seg(q, 0, d - tTi)), cy: 1380, tree: false, camp: { wifeDir: 1, wifeX: 30, wifeReach: 0.3 }, spark: [800, 1110, 1, 1.1],
          items: M40(cc, t, { x: p.x, y: p.y, dir: 1, staff: true, walk: stepOf(dist, hY40(p.y)), light: 0.7 }) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tDi - 0.4, 0.25)); quote40(c, 'SOUDAIN, DU CÔTÉ', 'DU MONT TOUR…', a1, 260, 72, 84, ramp(t, tTo - 0.5, 0.3)); caption(c, 'il aperçut un feu — Al-Qasas, verset 29', 470, a1 * ramp(t, tFe - 0.3, 0.3), 30);
      const a2 = ramp(t, tDi - 0.3, 0.25) * (1 - ramp(t, tRa - 0.4, 0.25)); topShade(c, a2 * 1.4); arabic(c, 'امكثوا إني آنست نارا', 240, a2, 96);
      bigWord27(c, '« RESTEZ ICI.', 365, a2 * ramp(t, tRe - 0.4, 0.3), 70); bigWord27(c, 'JE VOIS UN FEU »', 445, a2 * ramp(t, tVo - 0.4, 0.3), 76, '#f6c453'); caption(c, 'Ta-Ha, verset 10', 510, a2, 28);
      const a3 = ramp(t, tRa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.4); arabic(c, 'لعلي آتيكم منها بقبس أو أجد على النار هدى', 240, a3, 58);
      bigWord27(c, '« UN TISON…', 365, a3 * ramp(t, tTi - 0.4, 0.3), 76); bigWord27(c, 'OU UN GUIDE »', 445, a3 * ramp(t, tGu - 0.4, 0.3), 76, '#f6c453'); caption(c, 'Ta-Ha, verset 10', 510, a3, 28);
    },
  },
  // 6. he came near; according to the exegetes, the light shone in a green tree… and the tree did not burn (Ibn Kathir, after Ibn Abbas)
  tree: {
    grade: 'rgba(250,225,180,0.06)',
    draw(c, t, d) {
      const tAp = at('tree', 'approcha', 0, 0.6), tEx = at('tree', 'exegetes', 0, 1.6), tLu = at('tree', 'lumiere', 0, 2.4), tVe = at('tree', 'vert', 0, 4.0), tAr = at('tree', 'arbre', 1, 4.8), tBr = at('tree', 'brulait', 0, 5.8);
      shots(c, t, [
        [0, (cc, q) => { const dist = q * 115, p = pathAt40(150, 1730, MOUSA40.x, MOUSA40.y, dist); tuwa40(cc, t, { z: 1.05, cx: lerp(470, 560, seg(q, 0, tLu)), cy: 1400, fire: lerp(0.6, 0.85, seg(q, 0, tLu)),
          items: M40(cc, t, { x: p.x, y: p.y, staff: true, walk: stepOf(dist, hY40(p.y)), light: 0.75, rim: 0.5 }) }); }],
        [tLu - 0.3, (cc, q) => tuwa40(cc, t, { z: lerp(2.2, 2.3, ease(seg(q, 0, tAr - tLu))), cx: 760, cy: 1230, fire: 1, items: M40(cc, t, { staff: true, light: 0.8 }) })],
        [tAr - 0.3, (cc, q) => tuwa40(cc, t, { z: lerp(3.4, 3.6, ease(seg(q, 0, d - tAr))), cx: 760, cy: 1150, fire: 1, vignette: true })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tLu - 0.4, 0.25)); quote2(c, 'IL S\'APPROCHA…', '', a1, 260, 92);
      const a2 = ramp(t, tLu - 0.3, 0.25) * (1 - ramp(t, tAr - 0.4, 0.25)); quote40(c, 'LA LUMIÈRE BRILLAIT', 'DANS UN ARBRE VERT', a2, 260, 72, 76, ramp(t, tVe - 0.6, 0.3)); caption(c, 'selon les exégètes (Ibn Kathir, d\'après Ibn Abbas)', 470, a2, 30);
      const a3 = ramp(t, tAr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote40(c, '…ET L\'ARBRE', 'NE BRÛLAIT PAS', a3, 260, 80, 100, ramp(t, tBr - 0.5, 0.3));
    },
  },
  // 7. then he was called: « O Moussa! I am your Lord. Take off your sandals: you are in the sacred valley, Tuwa » (Ta-Ha 11-12)
  call: {
    grade: 'rgba(250,228,185,0.06)',
    draw(c, t, d) {
      const tAp = at('call', 'appele', 0, 1.0), tMo = at('call', 'moussa', 0, 2.0), tSe = at('call', 'seigneur', 0, 3.4), tRe = at('call', 'retire', 0, 4.2), tSa = at('call', 'sandales', 0, 5.0), tVa = at('call', 'vallee', 0, 6.4), tTo = at('call', 'touwa', 0, 7.4);
      const rings = (q, t0) => c2 => lightRings(c2, TREE40.x, TREE40.y - 220, t, 0.9 * ramp(q, t0, 0.5), 4, 700);
      shots(c, t, [
        [0, (cc, q) => tuwa40(cc, t, { z: lerp(1.45, 1.5, ease(seg(q, 0, tMo))), cx: 600, cy: 1420, fire: 1, items: M40(cc, t, { staff: true, light: 0.8, rim: 0.8 }), post: rings(q, tAp - 0.3) })],
        [tMo - 0.3, (cc, q) => tuwa40(cc, t, { z: lerp(2.05, 2.15, ease(seg(q, 0, tRe - tMo))), cx: 500, cy: 1400, fire: 1, items: M40(cc, t, { staff: true, light: 0.85, rim: 1 }), post: rings(q, 0) })],
        [tRe - 0.3, (cc, q) => tuwa40(cc, t, { z: lerp(3.3, 3.4, ease(seg(q, 0, tVa - tRe))), cx: 450, cy: 1650, fire: 1, items: M40(cc, t, { staff: true, light: 0.85, rim: 1 }) })],
        [tVa - 0.3, (cc, q) => tuwa40(cc, t, { z: lerp(0.92, 0.9, ease(seg(q, 0, d - tVa))), cx: 580, cy: 1300, fire: 1, items: M40(cc, t, { staff: true, light: 0.8, rim: 0.8 }), post: rings(q, 0) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMo - 0.4, 0.25)); quote40(c, 'ALORS', 'IL FUT APPELÉ…', a1, 260, 76, 92, ramp(t, tAp - 0.5, 0.3));
      const a2 = ramp(t, tMo - 0.3, 0.25) * (1 - ramp(t, tRe - 0.4, 0.25)); topShade(c, a2 * 1.4); arabic(c, 'يا موسى إني أنا ربك', 240, a2, 100);
      bigWord27(c, '« Ô MOUSSA !', 365, a2, 76); bigWord27(c, 'JE SUIS TON SEIGNEUR »', 445, a2 * ramp(t, tSe - 0.6, 0.3), 70, '#f6c453'); caption(c, 'Ta-Ha, versets 11-12', 510, a2, 28);
      const a3 = ramp(t, tRe - 0.3, 0.25) * (1 - ramp(t, tVa - 0.4, 0.25)); topShade(c, a3 * 1.4); arabic(c, 'فاخلع نعليك', 240, a3, 120);
      bigWord27(c, '« RETIRE TES SANDALES »', 400, a3 * ramp(t, tSa - 0.6, 0.3), 70, '#f6c453');
      const a4 = ramp(t, tVa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a4 * 1.4); arabic(c, 'إنك بالواد المقدس طوى', 240, a4, 92);
      bigWord27(c, 'LA VALLÉE SACRÉE,', 365, a4, 72); bigWord27(c, 'TOUWA', 455, a4 * ramp(t, tTo - 0.5, 0.3), 96, '#f6c453'); caption(c, 'Ta-Ha, verset 12', 525, a4, 28);
    },
  },
  // 8. the promise kept: Moussa takes off his sandals, barefoot on the blessed ground; « It is I, Allah: no god but Me; worship Me and establish the prayer for My remembrance » (Ta-Ha 14)
  sandals: {
    grade: 'rgba(250,228,185,0.06)',
    draw(c, t, d) {
      const tOt = at('sandals', 'ota', 0, 1.0), tSa = at('sandals', 'sandales', 0, 1.6), tPi = at('sandals', 'pieds', 0, 2.4), tBe = at('sandals', 'benie', 0, 3.6), tMo = at('sandals', 'moi', 0, 4.6), tDi = at('sandals', 'divinite', 0, 6.0),
        tAd = at('sandals', 'adoremoi', 0, 7.6), tPr = at('sandals', 'priere', 0, 9.2), tSo = at('sandals', 'souvenir', 0, 10.2);
      shots(c, t, [
        [0, (cc, q) => feet40(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tMo))), off: seg(q, tOt - 0.3, tPi + 0.4), lit: 1 })],
        [tMo - 0.3, (cc, q) => tuwa40(cc, t, { z: lerp(2.0, 2.1, ease(seg(q, 0, tAd - tMo))), cx: 540, cy: 1480, fire: 1, items: M40(cc, t, { pose: 'kneel', light: 0.85, rim: 1 }) })],
        [tAd - 0.3, (cc, q) => tuwa40(cc, t, { z: lerp(1.4, 1.45, ease(seg(q, 0, d - tAd))), cx: 600, cy: 1430, fire: 1,
          items: M40(cc, t, { pose: q > tPr - tAd - 0.3 ? 'prostrate' : 'kneel', dua: q <= tPr - tAd - 0.3, light: 0.85, rim: 1 }), post: c2 => lightRings(c2, MOUSA40.x, MOUSA40.y - 40, t, 0.5 * ramp(q, tPr - tAd, 0.6), 3, 420) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMo - 0.4, 0.25)); quote40(c, 'MOUSSA ÔTA SES SANDALES', 'PIEDS NUS, SUR LA TERRE BÉNIE', a1, 260, 62, 56, ramp(t, tPi - 0.4, 0.3));
      const a2 = ramp(t, tMo - 0.3, 0.25) * (1 - ramp(t, tAd - 0.4, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'إنني أنا الله لا إله إلا أنا', 240, a2, 84);
      bigWord27(c, '« C\'EST MOI, ALLAH.', 365, a2, 72); bigWord27(c, 'POINT DE DIVINITÉ À PART MOI »', 445, a2 * ramp(t, tDi - 0.7, 0.3), 54, '#f6c453'); caption(c, 'Ta-Ha, verset 14', 510, a2, 28);
      const a3 = ramp(t, tAd - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'فاعبدني وأقم الصلاة لذكري', 240, a3, 84);
      bigWord27(c, '« ADORE-MOI, ET ACCOMPLIS LA PRIÈRE', 365, a3, 46); bigWord27(c, 'POUR TE SOUVENIR DE MOI »', 445, a3 * ramp(t, tSo - 0.8, 0.3), 62, '#f6c453'); caption(c, 'Ta-Ha, verset 14', 510, a3, 28);
    },
  },
  // 9. « What is in your right hand, O Moussa? » « It is my staff: I lean on it, and I beat down leaves with it for my sheep » « Throw it! » — a serpent crawling; « Seize it and fear not » (Ta-Ha 17-21)
  staff: {
    grade: 'rgba(245,222,185,0.06)',
    draw(c, t, d) {
      const tDr = at('staff', 'droite', 0, 2.4), tCe = at('staff', 'est', 0, 4.0), tBa = at('staff', 'baton', 0, 4.6), tAp = at('staff', 'appuie', 0, 5.6), tFe = at('staff', 'feuilles', 0, 7.0), tMt = at('staff', 'moutons', 0, 8.4),
        tJe = at('staff', 'jettele', 0, 9.4), tSe = at('staff', 'serpent', 0, 11.0), tRa = at('staff', 'rampait', 0, 11.8), tSa = at('staff', 'saisisle', 0, 12.8), tPe = at('staff', 'peur', 0, 14.2);
      const s = sS40(), L = 420 * s, x1 = SERP40.x, y1 = SERP40.y;
      const throwT = tJe + 0.4, grow = q => seg(q, tSe - 0.9, tSe + 0.1), shrink = q => seg(q, tSa + 0.2, tSa + 1.1);
      const valley = (cc, q, k) => { const g = grow(k), sh = shrink(k), back = ramp(k, tSe - 0.4, 0.6) * (1 - ramp(k, tSa - 0.1, 0.8)), fp = seg(k, throwT - 0.1, throwT + 0.5), hasStaff = k < throwT - 0.1 || sh >= 1;
        return M40(cc, t, { staff: hasStaff, light: 0.85, rim: 1, back, reach: hasStaff ? 0 : (sh > 0 ? 0.8 * sh : 0.35 * (1 - g)), armUp: 0,
          extra: push => push(y1, () => { if (sh >= 1) return; if (fp > 0 && fp < 1) staffFly39(cc, fp, MOUSA40.x + 70, MOUSA40.y - 260, x1 + L / 2, y1, s); else if (fp >= 1) serpent39(cc, x1, y1, s, t, { grow: g * (1 - sh), len: 420, rise: 0.5 * g * (1 - sh), open: 0.15 + 0.15 * Math.sin(t * 4), glow: 0.4 * sh }); }) }); };
      shots(c, t, [
        [0, (cc, q) => tuwa40(cc, t, { z: lerp(2.15, 2.25, ease(seg(q, 0, tCe))), cx: 490, cy: 1400, fire: 1, items: M40(cc, t, { staff: true, light: 0.85, rim: 1 }) })],
        [tCe - 0.3, (cc, q) => leaves40(cc, t, { z: lerp(1.0, 1.05, seg(q, 0, tJe - tCe)), cx: 560, cy: 1300, arm: 0.55 + 0.35 * Math.max(0, Math.sin((q - (tFe - tCe)) * 7)) * ramp(q, tFe - tCe - 0.4, 0.3), hit: ramp(q, tFe - tCe - 0.3, 0.3), leaves: ramp(q, tFe - tCe - 0.2, 0.5) })],
        [tJe - 0.3, (cc, q) => { const k = q + tJe - 0.3; tuwa40(cc, t, { z: lerp(1.45, 1.4, ease(seg(q, 0, d - tJe))), cx: 620, cy: 1500, fire: 1, items: valley(cc, q, k) }); flashW(cc, 0.4 * Math.exp(-Math.pow((k - tSe + 0.4) / 0.2, 2))); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCe - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'وما تلك بيمينك يا موسى', 240, a1, 92);
      bigWord27(c, '« QU\'Y A-T-IL DANS', 365, a1, 70); bigWord27(c, 'TA MAIN DROITE ? »', 445, a1 * ramp(t, tDr - 0.6, 0.3), 76, '#f6c453'); caption(c, 'Ta-Ha, verset 17', 510, a1, 28);
      const a2 = ramp(t, tCe - 0.3, 0.25) * (1 - ramp(t, tJe - 0.4, 0.25)); quote40(c, '« C\'EST MON BÂTON… »', 'POUR MES MOUTONS', a2, 260, 76, 70, ramp(t, tMt - 0.6, 0.3)); caption(c, 'Ta-Ha, verset 18', 470, a2, 30);
      const a3 = ramp(t, tJe - 0.3, 0.25) * (1 - ramp(t, tSe - 0.5, 0.25)); topShade(c, a3 * 1.4); arabic(c, 'ألقها يا موسى', 240, a3, 120); bigWord27(c, '« JETTE-LE ! »', 400, a3, 96, '#f6c453');
      const a4 = ramp(t, tSe - 0.5, 0.25) * (1 - ramp(t, tSa - 0.4, 0.25)); topShade(c, a4 * 1.4); arabic(c, 'فإذا هي حية تسعى', 240, a4, 100);
      bigWord27(c, 'UN SERPENT', 365, a4, 84); bigWord27(c, 'QUI RAMPAIT', 455, a4 * ramp(t, tRa - 0.5, 0.3), 84, '#f6c453'); caption(c, 'Ta-Ha, verset 20', 520, a4, 28);
      const a5 = ramp(t, tSa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a5 * 1.4); arabic(c, 'خذها ولا تخف', 240, a5, 120);
      bigWord27(c, '« SAISIS-LE,', 380, a5, 76); bigWord27(c, 'ET N\'AIE PAS PEUR »', 460, a5 * ramp(t, tPe - 0.6, 0.3), 76, '#f6c453'); caption(c, 'Ta-Ha, verset 21', 525, a5, 28);
    },
  },
  // 10. PEAK — the mission: « Go to Pharaoh, he has transgressed » (Ta-Ha 24); Moussa's prayer: « My Lord, open my breast, ease my task, untie the knot of my tongue, so they understand my speech » (Ta-Ha 25-28)
  mission: {
    grade: 'rgba(250,225,185,0.07)',
    draw(c, t, d) {
      const tMi = at('mission', 'mission', 0, 1.0), tVa = at('mission', 'va', 0, 1.8), tPh = at('mission', 'pharaon', 0, 2.6), tLi = at('mission', 'limites', 0, 3.8), tPr = at('mission', 'pria', 0, 4.8), tSe = at('mission', 'seigneur', 0, 5.4),
        tPo = at('mission', 'poitrine', 0, 6.8), tFa = at('mission', 'facilitemoi', 0, 7.6), tTa = at('mission', 'tache', 0, 8.6), tDe = at('mission', 'denoue', 0, 9.4), tLa = at('mission', 'langue', 0, 10.2), tCo = at('mission', 'comprennent', 0, 11.2), tPa = at('mission', 'parole', 0, 12.0);
      shots(c, t, [
        [0, (cc, q) => tuwa40(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, tVa))), cx: 600, cy: 1420, fire: 1, items: M40(cc, t, { staff: true, light: 0.85, rim: 1 }) })],
        [tVa - 0.3, (cc, q) => { hall39(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, tPr - tVa))), cx: 640, cy: 1100 }); visionFx34(cc, 0.75); cc.fillStyle = 'rgba(120,40,20,0.08)'; cc.fillRect(0, 0, W, H); }],
        [tPr - 0.3, (cc, q) => tuwa40(cc, t, { z: lerp(2.0, 2.1, ease(seg(q, 0, tDe - tPr))), cx: 480, cy: 1400, fire: 1, items: M40(cc, t, { dua: true, light: 0.9, rim: 1 }),
          post: c2 => lightRings(c2, MOUSA40.x, MOUSA40.y - 200, t, 0.4 * ramp(q, 0.4, 0.8), 3, 380) })],
        [tDe - 0.3, (cc, q) => tuwa40(cc, t, { z: lerp(1.5, 1.42, ease(seg(q, 0, d - tDe))), cx: 600, cy: 1440, fire: 1, items: M40(cc, t, { dua: true, light: 0.9, rim: 1 }),
          post: c2 => { lightRings(c2, MOUSA40.x, MOUSA40.y - 200, t, 0.5, 3, 420); sparkle(c2, t, MOUSA40.x + 40, MOUSA40.y - 620, 8, 150, 4091, 0.5 * ramp(q, tPa - tDe - 0.4, 0.6)); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPr - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'اذهب إلى فرعون إنه طغى', 240, a1 * ramp(t, tVa - 0.5, 0.3), 92);
      bigWord27(c, 'PUIS VINT LA MISSION', 365, a1 * (1 - ramp(t, tVa - 0.4, 0.25)), 64);
      bigWord27(c, '« VA VERS PHARAON,', 365, a1 * ramp(t, tVa - 0.3, 0.25), 72); bigWord27(c, 'IL A DÉPASSÉ LES LIMITES »', 445, a1 * ramp(t, tLi - 0.7, 0.3), 58, '#f6c453'); caption(c, 'Ta-Ha, verset 24', 510, a1 * ramp(t, tVa - 0.3, 0.25), 28);
      const a2 = ramp(t, tPr - 0.3, 0.25) * (1 - ramp(t, tDe - 0.4, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'رب اشرح لي صدري ويسر لي أمري', 240, a2, 78);
      bigWord27(c, '« SEIGNEUR, OUVRE-MOI MA POITRINE,', 365, a2 * ramp(t, tSe - 0.3, 0.3), 46); bigWord27(c, 'FACILITE-MOI MA TÂCHE', 445, a2 * ramp(t, tFa - 0.4, 0.3), 62, '#f6c453'); caption(c, 'Ta-Ha, versets 25-26', 510, a2, 28);
      const a3 = ramp(t, tDe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'واحلل عقدة من لساني يفقهوا قولي', 240, a3, 74);
      bigWord27(c, 'ET DÉNOUE MA LANGUE,', 365, a3, 66); bigWord27(c, 'POUR QU\'ILS COMPRENNENT MA PAROLE »', 445, a3 * ramp(t, tCo - 0.6, 0.3), 46, '#f6c453'); caption(c, 'Ta-Ha, versets 27-28', 510, a3, 28);
    },
  },
  // 11. the question to the viewer; the answer of the Qur'an: « Your request is granted, O Moussa » (Ta-Ha 36)
  question: {
    grade: 'rgba(250,228,190,0.07)',
    draw(c, t, d) {
      const tTo = at('question', 'toi', 0, 0.4), tPl = at('question', 'place', 0, 1.2), tDm = at('question', 'demanderais', 0, 2.0), tAl = at('question', 'allah', 0, 3.0), tRe = at('question', 'recut', 0, 3.8), tAu = at('question', 'aussitot', 0, 5.2),
        tDe = at('question', 'demande', 1, 6.0), tEx = at('question', 'exaucee', 0, 7.0), tMo = at('question', 'moussa', 0, 7.6);
      shots(c, t, [
        [0, (cc, q) => tuwa40(cc, t, { z: lerp(0.95, 1.0, ease(seg(q, 0, tRe))), cx: 560, cy: 1300, fire: 0.9, items: M40(cc, t, { dua: true, light: 0.85, rim: 0.8 }), dark: 0.12 })],
        [tRe - 0.3, (cc, q) => tuwa40(cc, t, { z: lerp(1.85, 1.95, ease(seg(q, 0, d - tRe))), cx: 520, cy: 1390, fire: 1, items: M40(cc, t, { dua: true, light: 0.95, rim: 1 }),
          post: c2 => { const k = ramp(q, tDe - tRe - 0.4, 0.6); lightRings(c2, MOUSA40.x, MOUSA40.y - 200, t, 0.9 * k, 4, 600); c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, MOUSA40.x, MOUSA40.y - 260, 520, '#ffe0a0', 0.25 * k); c2.restore();
            sparkle(c2, t, MOUSA40.x + 20, MOUSA40.y - 640, 10, 180, 4111, 0.6 * k); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tRe - 0.4, 0.25)); topShade(c, a1 * 1.4); bigWord27(c, 'ET TOI, À SA PLACE,', 280, a1, 74); bigWord27(c, 'QUE DEMANDERAIS-TU', 380, a1 * ramp(t, tDm - 0.6, 0.3), 70, '#f6c453');
      bigWord27(c, 'À ALLAH ?', 470, a1 * ramp(t, tAl - 0.4, 0.3), 76, '#f6c453'); caption(c, 'ta réponse en commentaire', 550, a1 * ramp(t, tAl, 0.3), 36);
      const a2 = ramp(t, tRe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); arabic(c, 'قد أوتيت سؤلك يا موسى', 240, a2 * ramp(t, tDe - 0.6, 0.3), 96);
      bigWord27(c, '« TA DEMANDE EST EXAUCÉE,', 365, a2 * ramp(t, tDe - 0.4, 0.3), 58); bigWord27(c, 'Ô MOUSSA »', 455, a2 * ramp(t, tMo - 0.5, 0.3), 96, '#f6c453'); caption(c, 'Ta-Ha, verset 36', 525, a2 * ramp(t, tDe - 0.4, 0.3), 28);
      bigWord27(c, 'LA RÉPONSE, AUSSITÔT :', 380, a2 * (1 - ramp(t, tDe - 0.5, 0.25)), 66, '#f6c453');
    },
  },
  // 12. the lesson: he went to fetch a little fire… and came back with a light for his whole life
  lesson: {
    grade: 'rgba(255,220,180,0.07)',
    draw(c, t, d) {
      const tPa = at('lesson', 'parti', 0, 0.8), tFe = at('lesson', 'feu', 0, 2.4), tRe = at('lesson', 'revenu', 0, 3.6), tLu = at('lesson', 'lumiere', 0, 4.6), tVi = at('lesson', 'vie', 0, 5.8), tVa = at('lesson', 'va', 0, 6.6),
        tBe = at('lesson', 'besoin', 0, 8.6), tDo = at('lesson', 'donner', 0, 9.8), tCh = at('lesson', 'cherchais', 0, 11.4);
      shots(c, t, [
        [0, (cc, q) => { const dist = q * 100, p = pathAt40(720, 1640, 460, 1560, dist); tuwa40(cc, t, { z: 1.25, cx: lerp(600, 540, seg(q, 0, tRe)), cy: 1420, dawn: lerp(0.2, 0.45, seg(q, 0, tRe)), fire: 0.35, camp: { wifeDir: 1, wifeX: 40, wifeReach: 0.3 * ramp(q, 1.0, 0.6), night: 0.6 },
          items: M40(cc, t, { x: p.x, y: p.y, dir: -1, staff: true, walk: stepOf(dist, hY40(p.y)), light: 0.9, rim: 0.8 }) }); }],
        [tRe - 0.3, (cc, q) => tuwa40(cc, t, { z: lerp(1.05, 1.0, ease(seg(q, 0, tVa - tRe))), cx: 540, cy: 1330, dawn: lerp(0.5, 0.75, seg(q, 0, tVa - tRe)), fire: 0.3, camp: { wifeDir: 1, wifeX: 40, night: 0.4 },
          items: M40(cc, t, { x: 470, y: 1556, dir: -1, staff: true, light: 1, rim: 1 }), post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 470, 1400, 300, '#ffe0a0', 0.25); c2.restore(); } })],
        [tVa - 0.3, (cc, q) => hero40(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, d - tVa))), cy: lerp(1330, 1390, ease(seg(q, 0, d - tVa))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tRe - 0.4, 0.25)); quote40(c, 'IL ÉTAIT PARTI CHERCHER', 'UN PEU DE FEU…', a1, 260, 64, 84, ramp(t, tFe - 0.6, 0.3));
      const a2 = ramp(t, tRe - 0.3, 0.25) * (1 - ramp(t, tVa - 0.4, 0.25)); quote40(c, '…IL EST REVENU AVEC UNE LUMIÈRE', 'POUR TOUTE SA VIE', a2, 260, 48, 84, ramp(t, tVi - 0.6, 0.3));
      const a3 = ramp(t, tVa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5);
      const b1 = a3 * (1 - ramp(t, tDo - 0.8, 0.25)); bigWord27(c, 'VA VERS ALLAH,', 280, b1, 80); bigWord27(c, 'MÊME POUR UN PETIT BESOIN', 380, b1 * ramp(t, tBe - 0.8, 0.3), 62, '#f6c453');
      const b2 = a3 * ramp(t, tDo - 0.7, 0.25); bigWord27(c, 'IL PEUT TE DONNER BIEN PLUS', 280, b2, 60); bigWord27(c, 'QUE CE QUE TU CHERCHAIS', 380, b2 * ramp(t, tCh - 0.8, 0.3), 64, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      hero40(c, 60 + t, { z: lerp(1.18, 1.14, seg(t, 0, d)), cy: lerp(1410, 1402, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaText40(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero40(c, 60 + cd + t, { z: lerp(1.14, 1.12, seg(t, 0, d - 0.8)), cy: lerp(1402, 1400, seg(t, 0, d - 0.8)) }); }
      else hero40(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaText40(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts40(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero40(c, 3, { z: 1.35, cx: 620, cy: 1300 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag40(c, 1);
      textS(c, 'IL CHERCHAIT DU FEU…', 250, 1, '700 80px Lora', 80, '#fff6e0', 24);
      textGlow(c, 'ALLAH LUI A PARLÉ', W / 2, 372, '700 100px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'la nuit de la vallée sacrée', W / 2, 475, 'italic 500 48px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'موسى', 1650, 1, 130);
      textGlow(c, 'Moussa et le feu de la vallée sacrée', W / 2, 1790, 'italic 500 50px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
