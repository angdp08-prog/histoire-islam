
// ---------- episode 41 scenes
const R41 = (c, T, o = {}) => push => push(o.y === undefined ? RY41 : o.y, () => rich41(c, T, o));
const F41 = (c, T, o = {}) => push => push(o.y === undefined ? FY41 : o.y, () => friend41(c, T, o));
const both41 = (...fs) => push => fs.forEach(f => f && f(push));
const SX41 = Xd41(uc41(1.7), 1.7), SY41 = Yd41(1.7); // a point of the stream, for close-ups
function pouch41(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#8a5a2a'; c.beginPath(); c.moveTo(-10, -8); c.quadraticCurveTo(-18, 14, 0, 16); c.quadraticCurveTo(18, 14, 10, -8); c.closePath(); c.fill();
  c.strokeStyle = '#4a2a12'; c.lineWidth = 3; c.beginPath(); c.moveTo(-10, -8); c.lineTo(10, -8); c.stroke(); c.fillStyle = '#c8a050'; c.beginPath(); c.arc(0, -10, 3, 0, 6.283); c.fill(); c.restore(); }
const walkIn41 = (c, T, x0, dist, y, h, who = RICH41, extra = {}) => { const x = x0 + dist; fig(c, who, NX41({ x, y, h, dir: 1, t: T, light: 1, wind: 0.4, ink: 0.75, walk: stepOf(dist, h) }, extra)); return x; };

const SCENES = {
  // 1. HOOK — he had two gardens so beautiful he thought they would never perish… and he ended up wringing his hands before his fallen vines (Al-Kahf 35, 42)
  hook: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const tJa = at('hook', 'jardins', 0, 1.2), tJm = at('hook', 'jamais', 0, 4.0), tFi = at('hook', 'fini', 0, 5.2), tTo = at('hook', 'tordre', 0, 6.0), tMa = at('hook', 'mains', 0, 6.6), tVi = at('hook', 'vignes', 0, 7.4), tEf = at('hook', 'effondrees', 0, 8.0);
      shots(c, t, [
        [0, (cc, q) => hero41(cc, t, { z: lerp(1.0, 1.07, ease(seg(q, 0, tFi))), cy: lerp(1250, 1280, ease(seg(q, 0, tFi))), reach: lerp(0.55, 0.75, ramp(q, tJm - 0.6, 0.5)) })],
        [tFi - 0.3, (cc, q) => hands41(cc, t, {})],
        [tVi - 0.3, (cc, q) => gardens41(cc, t, { sky: 'grey', fall: 1, dry: 1, water: 0, z: lerp(1.08, 1.02, ease(seg(q, 0, d - tVi))), cy: 1270, house: true,
          items: R41(cc, t, { pose: 'kneel', dua: true, light: 0.8, wind: 0.6 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts41(c, 1 - ramp(t, tFi - 0.5, 0.25));
      const a2 = ramp(t, tFi - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); seriesTag41(c, a2);
      quote41(c, '…IL A FINI PAR SE TORDRE', 'LES MAINS', a2 * (1 - ramp(t, tVi - 0.4, 0.25)), 260, 64, 96, ramp(t, tMa - 0.5, 0.3));
      const a3 = ramp(t, tVi - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote41(c, 'DEVANT SES VIGNES', 'EFFONDRÉES', a3, 260, 76, 100, ramp(t, tEf - 0.5, 0.3));
      caption(c, 'Coran, sourate Al-Kahf, versets 35 et 42', 480, a3 * ramp(t, tEf, 0.3), 30);
    },
  },
  // 2. one of the four great stories of sura Al-Kahf; the open loop: a few words he did not say… words you surely know
  promise: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const tQu = at('promise', 'quatre', 0, 1.2), tSo = at('promise', 'sourate', 0, 2.6), tKa = at('promise', 'alkahf', 0, 3.4), tTi = at('promise', 'tient', 0, 5.0), tMo = at('promise', 'mots', 0, 6.0), tDi = at('promise', 'dits', 0, 6.8), tCo = at('promise', 'connais', 0, 8.4);
      shots(c, t, [
        [0, (cc, q) => gardens41(cc, t, { sky: 'day', lush: 1, z: lerp(1.25, 1.18, ease(seg(q, 0, tTi))), cx: 540, cy: 1360, hill: false })],
        [tTi - 0.3, (cc, q) => inside41(cc, t, { sky: 'gold', lush: 1, sunA: 0.7, z: lerp(1.05, 1.1, ease(seg(q, 0, d - tTi))), cy: 1300,
          items: push => push(1800, () => walkIn41(cc, t, -20, q * 110, 1800, 430, RICH41, { armUp: 0 })) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tTi - 0.4, 0.25)); topShade(c, a0 * 1.4); arabic(c, 'الكهف', 250, a0, 150); seriesTag41(c, a0);
      bigWord27(c, 'SOURATE AL-KAHF', 400, a0 * ramp(t, tSo - 0.4, 0.3), 80, '#f6c453'); caption(c, 'l\'une de ses quatre grandes histoires', 470, a0 * ramp(t, tQu - 0.3, 0.3), 32);
      kahfFour41(c, a0 * ramp(t, tKa - 0.2, 0.4), 590, 1);
      const a1 = ramp(t, tTi - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a1 * 1.5);
      bigWord27(c, 'QUELQUES MOTS QU\'IL N\'A PAS DITS…', 250, a1, 54);
      mashaa41(c, a1 * ramp(t, tTi, 0.5), 370, 84, 16);
      bigWord27(c, 'QUE TU CONNAIS SÛREMENT', 500, a1 * ramp(t, tCo - 0.5, 0.3), 62, '#f6c453');
    },
  },
  // 3. Allah gives the example of two men: two gardens of vines, surrounded with palms, crops between them; all their fruit; a stream in the middle (Al-Kahf 32-33)
  gardens: {
    grade: 'rgba(250,222,180,0.05)',
    draw(c, t, d) {
      const tEx = at('gardens', 'exemple', 0, 1.4), tHo = at('gardens', 'hommes', 0, 2.4), tNo = at('gardens', 'nous', 0, 4.0), tJa = at('gardens', 'jardins', 0, 5.4), tVi = at('gardens', 'vignes', 0, 6.0),
        tEn = at('gardens', 'entoures', 0, 6.6), tPa = at('gardens', 'palmiers', 0, 7.2), tCu = at('gardens', 'cultures', 0, 8.2), tFr = at('gardens', 'fruits', 0, 11.0), tRu = at('gardens', 'ruisseau', 0, 12.4), tMi = at('gardens', 'milieu', 0, 13.4);
      shots(c, t, [
        [0, (cc, q) => gardens41(cc, t, { sky: 'day', lush: 1, z: lerp(1.0, 1.04, ease(seg(q, 0, tNo))), cy: 1260, items: both41(R41(cc, t, { reach: 0.3 * ramp(q, tHo - 0.4, 0.5) }), F41(cc, t, {})) })],
        [tNo - 0.3, (cc, q) => gardens41(cc, t, { sky: 'day', lush: 1, z: lerp(1.45, 1.5, ease(seg(q, 0, tPa - tNo))), cx: lerp(330, 380, seg(q, 0, tPa - tNo)), cy: 1380, hill: false })],
        [tPa - 0.3, (cc, q) => gardens41(cc, t, { sky: 'day', lush: 1, z: lerp(2.1, 2.2, ease(seg(q, 0, tCu - tPa))), cx: lerp(200, 230, seg(q, 0, tCu - tPa)), cy: 1250, hill: false })],
        [tCu - 0.3, (cc, q) => gardens41(cc, t, { sky: 'day', lush: 1, z: lerp(2.0, 2.1, ease(seg(q, 0, tFr - tCu))), cx: lerp(520, 560, seg(q, 0, tFr - tCu)), cy: 1430, hill: false })],
        [tFr - 0.3, (cc, q) => inside41(cc, t, { sky: 'day', lush: 1, z: lerp(2.3, 2.4, ease(seg(q, 0, tRu - tFr))), cx: 260, cy: 1560 })],
        [tRu - 0.3, (cc, q) => gardens41(cc, t, { sky: 'day', lush: 1, z: lerp(2.6, 2.5, ease(seg(q, 0, d - tRu))), cx: SX41, cy: SY41 - 30, hill: false })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tNo - 0.4, 0.25)); quote41(c, 'ALLAH DONNE L\'EXEMPLE', 'DE DEUX HOMMES', a1, 260, 72, 88, ramp(t, tHo - 0.5, 0.3)); seriesTag41(c, a1 * (1 - ramp(t, 3, 0.4)));
      const a2 = ramp(t, tNo - 0.3, 0.25) * (1 - ramp(t, tCu - 0.4, 0.25)); topShade(c, a2 * 1.4); arabic(c, 'جعلنا لأحدهما جنتين من أعناب', 240, a2, 84);
      bigWord27(c, 'DEUX JARDINS DE VIGNES', 365, a2 * ramp(t, tJa - 0.5, 0.3), 70); bigWord27(c, 'ENTOURÉS DE PALMIERS', 445, a2 * ramp(t, tEn - 0.4, 0.3), 70, '#f6c453'); caption(c, 'Al-Kahf, verset 32', 510, a2, 28);
      const a3 = ramp(t, tCu - 0.3, 0.25) * (1 - ramp(t, tFr - 0.4, 0.25)); quote41(c, 'AVEC DES CULTURES', 'ENTRE LES DEUX', a3, 260, 76, 84, ramp(t, tCu + 0.3, 0.3));
      const a4 = ramp(t, tFr - 0.3, 0.25) * (1 - ramp(t, tRu - 0.4, 0.25)); quote41(c, 'ILS DONNAIENT', 'TOUS LEURS FRUITS', a4, 260, 80, 92, ramp(t, tFr - 0.2, 0.3)); caption(c, 'Al-Kahf, verset 33', 470, a4, 28);
      const a5 = ramp(t, tRu - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a5 * 1.4); arabic(c, 'وفجرنا خلالهما نهرا', 240, a5, 100);
      bigWord27(c, 'ET UN RUISSEAU', 365, a5, 76); bigWord27(c, 'AU MILIEU', 445, a5 * ramp(t, tMi - 0.5, 0.3), 84, '#f6c453'); caption(c, 'Al-Kahf, verset 33', 510, a5, 28);
    },
  },
  // 4. according to some exegetes they were brothers: one bought land, the other gave his share in charity; « I have more wealth than you, and more men » (Al-Kahf 34)
  pride: {
    grade: 'rgba(250,222,180,0.05)',
    draw(c, t, d) {
      const tEx = at('pride', 'exegetes', 0, 1.2), tFr = at('pride', 'freres', 0, 2.6), tAc = at('pride', 'acheta', 0, 3.6), tTe = at('pride', 'terres', 0, 4.4), tDo = at('pride', 'donna', 0, 5.4), tAu = at('pride', 'aumone', 0, 6.8),
        tJo = at('pride', 'jour', 0, 7.8), tRi = at('pride', 'riche', 0, 8.6), tBi = at('pride', 'biens', 0, 11.0), tHo = at('pride', 'hommes', 1, 12.6), tSo = at('pride', 'soutenir', 0, 13.6);
      const carriers = (cc, q) => push => { [[0, 1700, 300, 0], [210, 1720, 316, 1]].forEach(([dx, y, h, i]) => push(y, () => { const dist = (q + 2) * 80; carrier41(cc, WORK41[i], { x: -260 + dx + dist, y, h, dir: 1, t: t + i, light: 1, wind: 0.3, ink: 0.7, walk: stepOf(dist, h) + i * 0.3 }); })); };
      shots(c, t, [
        [0, (cc, q) => gardens41(cc, t, { sky: 'day', lush: 1, z: lerp(1.12, 1.16, ease(seg(q, 0, tAc))), cy: 1360, items: both41(R41(cc, t, { x: 420 }), F41(cc, t, { x: 700 })) })],
        [tAc - 0.3, (cc, q) => inside41(cc, t, { sky: 'day', lush: 1, z: lerp(1.0, 1.04, ease(seg(q, 0, tDo - tAc))), cy: 1290,
          items: both41(carriers(cc, q), R41(cc, t, { x: 760, y: 1830, dir: -1, reach: 0.5 * ramp(q, tTe - tAc - 0.4, 0.5) })) })],
        [tDo - 0.3, (cc, q) => gardens41(cc, t, { sky: 'day', lush: 1, z: lerp(1.6, 1.66, ease(seg(q, 0, tJo - tDo))), cx: 600, cy: 1560,
          items: both41(F41(cc, t, { x: 520, y: 1820, dir: 1, reach: 0.7 * ramp(q, 0.3, 0.5) }), push => push(1830, () => { fig(cc, POOR41, { x: 760, y: 1830, h: 380, dir: -1, t: t + 4, light: 1, wind: 0.4, ink: 0.75, reach: 0.6 * ramp(q, 0.5, 0.5) });
            const [hx, hy] = reachHand41({ x: 520, y: 1820, h: 410, dir: 1, reach: 0.7 * ramp(q, 0.3, 0.5) }); pouch41(cc, hx + 12, hy + 6, 1.1); })) })],
        [tJo - 0.3, (cc, q) => inside41(cc, t, { sky: 'gold', lush: 1, sunA: 0.6, z: lerp(1.08, 1.14, ease(seg(q, 0, d - tJo))), cx: 560, cy: 1340,
          items: both41(carriers(cc, q + 4), R41(cc, t, { x: 330, y: 1820, h: 440, dir: 1, reach: 0.75 * ramp(q, tBi - tJo - 0.4, 0.5) * (1 - ramp(q, tHo - tJo - 0.3, 0.4)), armUp: 0.7 * ramp(q, tHo - tJo - 0.3, 0.4) }),
            F41(cc, t, { x: 780, y: 1810, h: 420, dir: -1 })) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAc - 0.4, 0.25)); quote41(c, 'SELON CERTAINS EXÉGÈTES,', 'ILS ÉTAIENT FRÈRES', a1, 260, 60, 84, ramp(t, tFr - 0.5, 0.3)); caption(c, 'al-Qurtubi, Ibn Kathir', 470, a1, 28);
      const a2 = ramp(t, tAc - 0.3, 0.25) * (1 - ramp(t, tDo - 0.4, 0.25)); quote41(c, 'L\'UN ACHETA', 'DES TERRES', a2, 260, 84, 92, ramp(t, tTe - 0.5, 0.3));
      const a3 = ramp(t, tDo - 0.3, 0.25) * (1 - ramp(t, tJo - 0.4, 0.25)); quote41(c, 'L\'AUTRE DONNA SA PART', 'EN AUMÔNE', a3, 260, 66, 92, ramp(t, tAu - 0.5, 0.3));
      const a4 = ramp(t, tJo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a4 * 1.4); arabic(c, 'أنا أكثر منك مالا وأعز نفرا', 240, a4 * ramp(t, tRi - 0.4, 0.3), 84);
      bigWord27(c, '« J\'AI PLUS DE BIENS QUE TOI', 365, a4 * ramp(t, tBi - 0.6, 0.3), 58); bigWord27(c, 'ET PLUS D\'HOMMES »', 445, a4 * ramp(t, tHo - 0.5, 0.3), 76, '#f6c453'); caption(c, 'Al-Kahf, verset 34', 510, a4 * ramp(t, tRi - 0.4, 0.3), 28);
      bigWord27(c, 'UN JOUR, LE RICHE DIT…', 380, a4 * (1 - ramp(t, tBi - 0.7, 0.25)), 64);
    },
  },
  // 5. he entered his garden, wronging himself: « I do not think this will ever perish, nor do I think the Hour will come » (Al-Kahf 35-36)
  enter: {
    grade: 'rgba(250,215,170,0.06)',
    draw(c, t, d) {
      const tEn = at('enter', 'entra', 0, 0.4), tIn = at('enter', 'injuste', 0, 2.0), tDi = at('enter', 'dit', 0, 3.6), tPe = at('enter', 'pense', 0, 4.6), tPr = at('enter', 'perisse', 0, 5.8), tJa = at('enter', 'jamais', 0, 6.4),
        tP2 = at('enter', 'pense', 1, 7.4), tHe = at('enter', 'heure', 0, 8.4), tAr = at('enter', 'arrivera', 0, 8.8);
      const stopX = 470, walkD = q => Math.min(q * 100, stopX + 80);
      shots(c, t, [
        [0, (cc, q) => inside41(cc, t, { sky: 'gold', lush: 1, sunA: 0.8, z: lerp(1.0, 1.04, ease(seg(q, 0, tDi))), cy: 1290,
          items: push => push(1800, () => { const dist = walkD(q); fig(cc, RICH41, { x: -80 + dist, y: 1800, h: 430, dir: 1, t, light: 1.05, wind: 0.4, ink: 0.75, walk: dist < stopX + 80 ? stepOf(dist, 430) : null }); }) })],
        [tDi - 0.3, (cc, q) => inside41(cc, t, { sky: 'gold', lush: 1, sunA: 0.8, z: lerp(1.55, 1.62, ease(seg(q, 0, tP2 - tDi))), cx: 520, cy: 1520,
          items: R41(cc, t, { x: 470, y: 1800, h: 430, armUp: 0.8 * ramp(q, tJa - tDi - 0.5, 0.5), light: 1.05 }) })],
        [tP2 - 0.3, (cc, q) => gardens41(cc, t, { sky: 'gold', to: 'dusk', k: 0.35 * ramp(q, tHe - tP2 - 0.3, 0.8), lush: 1, sunA: 0.8, sunX: 830, sunY: 900, z: lerp(1.05, 1.0, ease(seg(q, 0, d - tP2))), cy: 1270,
          items: R41(cc, t, { armUp: 0.8, light: 1.05 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tDi - 0.4, 0.25)); quote41(c, 'IL ENTRA DANS SON JARDIN,', 'INJUSTE ENVERS LUI-MÊME', a1, 260, 62, 66, ramp(t, tIn - 0.5, 0.3)); caption(c, 'Al-Kahf, verset 35', 470, a1, 28);
      const a2 = ramp(t, tDi - 0.3, 0.25) * (1 - ramp(t, tP2 - 0.4, 0.25)); topShade(c, a2 * 1.4); arabic(c, 'ما أظن أن تبيد هذه أبدا', 240, a2, 96);
      bigWord27(c, '« JE NE PENSE PAS QUE CECI', 365, a2 * ramp(t, tPe - 0.5, 0.3), 60); bigWord27(c, 'PÉRISSE JAMAIS »', 445, a2 * ramp(t, tPr - 0.5, 0.3), 84, '#f6c453'); caption(c, 'Al-Kahf, verset 35', 510, a2, 28);
      const a3 = ramp(t, tP2 - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.4); arabic(c, 'وما أظن الساعة قائمة', 240, a3, 96);
      bigWord27(c, '« NI QUE L\'HEURE', 365, a3, 76); bigWord27(c, 'ARRIVERA »', 445, a3 * ramp(t, tAr - 0.5, 0.3), 88, '#f6c453'); caption(c, 'Al-Kahf, verset 36', 510, a3, 28);
    },
  },
  // 6. his companion: « Do you disbelieve in Him who created you from dust, then from a drop? As for me: He is Allah, my Lord, and I associate no one with my Lord » (Al-Kahf 37-38)
  reply: {
    grade: 'rgba(250,222,185,0.05)',
    draw(c, t, d) {
      const tRe = at('reply', 'repondit', 0, 1.2), tRn = at('reply', 'reniestu', 0, 2.0), tCr = at('reply', 'cree', 0, 3.4), tTe = at('reply', 'terre', 0, 4.0), tGo = at('reply', 'goutte', 0, 5.0), tMo = at('reply', 'moi', 0, 5.8),
        tAl = at('reply', 'allah', 0, 7.2), tSe = at('reply', 'seigneur', 0, 8.0), tAs = at('reply', 'associe', 0, 9.2), tPe = at('reply', 'personne', 0, 9.8);
      const fr = (q, o = {}) => NX41({ x: 760, y: 1810, h: 420, dir: -1 }, o);
      shots(c, t, [
        [0, (cc, q) => inside41(cc, t, { sky: 'gold', lush: 1, sunA: 0.6, z: lerp(1.08, 1.12, ease(seg(q, 0, tRn))), cx: 560, cy: 1340,
          items: both41(R41(cc, t, { x: 330, y: 1820, h: 440, armUp: 0.4 * (1 - ramp(q, tRe - 0.3, 0.5)) }), F41(cc, t, fr(q, { reach: 0.4 * ramp(q, tRe - 0.4, 0.5) }))) })],
        [tRn - 0.3, (cc, q) => { const rc = 0.55 + 0.1 * ramp(q, tTe - tRn - 0.4, 0.3); inside41(cc, t, { sky: 'gold', lush: 1, sunA: 0.6, z: lerp(1.75, 1.82, ease(seg(q, 0, tMo - tRn))), cx: 700, cy: 1500,
          items: F41(cc, t, fr(q, { reach: rc })),
          post: c2 => { const [hx, hy] = reachHand41(fr(q, { reach: rc })); earth41(c2, t, hx - 4, hy + 4, 1.4, ramp(q, tTe - tRn - 0.3, 0.4) * (1 - ramp(q, tGo - tRn + 0.4, 0.5))); } }); }],
        [tMo - 0.3, (cc, q) => inside41(cc, t, { sky: 'gold', lush: 1, sunA: 0.5, z: lerp(1.3, 1.36, ease(seg(q, 0, d - tMo))), cx: 640, cy: 1440, light: { x: 760, a: 0.55 * ramp(q, tAl - tMo - 0.4, 0.8), w: 300 },
          items: both41(R41(cc, t, { x: 330, y: 1820, h: 440, light: 0.85 }), F41(cc, t, fr(q, { armUp: 0.85 * ramp(q, tAl - tMo - 0.5, 0.5) }))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tRn - 0.4, 0.25)); quote41(c, 'SON COMPAGNON', 'LUI RÉPONDIT', a0, 260, 80, 88, ramp(t, tRe - 0.5, 0.3));
      const a1 = ramp(t, tRn - 0.3, 0.25) * (1 - ramp(t, tMo - 0.4, 0.25)); topShade(c, a1 * 1.4); arabic(c, 'أكفرت بالذي خلقك من تراب', 240, a1, 88);
      bigWord27(c, '« RENIES-TU CELUI QUI T\'A CRÉÉ', 365, a1, 54); bigWord27(c, 'DE TERRE, PUIS D\'UNE GOUTTE ? »', 445, a1 * ramp(t, tTe - 0.5, 0.3), 56, '#f6c453'); caption(c, 'Al-Kahf, verset 37', 510, a1, 28);
      const a2 = ramp(t, tMo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.4); arabic(c, 'لكنا هو الله ربي', 240, a2, 110);
      bigWord27(c, '« C\'EST ALLAH, MON SEIGNEUR,', 365, a2 * ramp(t, tAl - 0.5, 0.3), 60); bigWord27(c, 'JE NE LUI ASSOCIE PERSONNE »', 445, a2 * ramp(t, tAs - 0.5, 0.3), 58, '#f6c453'); caption(c, 'Al-Kahf, verset 38', 510, a2, 28);
    },
  },
  // 7. the promise kept: « Why, when you entered your garden, did you not say: Ma sha'a Llah, la quwwata illa billah? » (Al-Kahf 39)
  words: {
    grade: 'rgba(255,225,180,0.06)',
    draw(c, t, d) {
      const tPo = at('words', 'pourquoi', 0, 0.3), tEn = at('words', 'entrant', 0, 1.0), tJa = at('words', 'jardin', 0, 1.8), tDi = at('words', 'dit', 0, 3.0), tMa = at('words', 'ma', 0, 3.4), tLl = at('words', 'llah', 0, 4.2),
        tQw = at('words', 'quwwata', 0, 5.0), tBi = at('words', 'billah', 0, 6.0), tVo = at('words', 'voulu', 0, 7.6), tFo = at('words', 'force', 0, 8.8);
      const pop = Math.exp(-Math.pow((t - tMa) / 0.35, 2));
      shots(c, t, [
        [0, (cc, q) => inside41(cc, t, { sky: 'gold', lush: 1, sunA: 0.8, z: lerp(1.0, 1.05, ease(seg(q, 0, tMa))), cy: 1290, vision: 0.7,
          items: push => push(1800, () => { const dist = Math.min((q + 1.2) * 100, 540); fig(cc, RICH41, { x: -80 + dist, y: 1800, h: 430, dir: 1, t, light: 1, wind: 0.4, ink: 0.75, walk: dist < 540 ? stepOf(dist, 430) : null }); }) })],
        [tMa - 0.3, (cc, q) => { blurLayer(cc, 10, bc => gardens41(bc, t, { sky: 'gold', lush: 1, sunA: 0.9, sunX: 540, sunY: 860, z: 1.05, cy: 1260 }), 2);
          cc.save(); cc.globalCompositeOperation = 'lighter'; glow(cc, W / 2, 330, 640, '#ffe0a0', 0.22 * ramp(q, 0, 0.6)); cc.restore(); rays(cc, W / 2, 330, -Math.PI / 2, 6.283, 900, 18, '#fff2d0', 0.05 * ramp(q, 0, 0.6), t, 4171);
          sparkle(cc, t, W / 2, 330, 10, 360, 4172, 0.5 * ramp(q, 0.2, 0.6)); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMa - 0.4, 0.25)); quote41(c, '« POURQUOI, EN ENTRANT', 'DANS TON JARDIN, N\'AS-TU PAS DIT :', a1, 260, 62, 50, ramp(t, tJa - 0.5, 0.3)); caption(c, 'Al-Kahf, verset 39', 470, a1, 28);
      const a2 = ramp(t, tMa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.6);
      c.save(); c.translate(W / 2, 300); c.scale(1 + 0.06 * pop, 1 + 0.06 * pop); c.translate(-W / 2, -300); mashaa41(c, a2, 300, 92, 0); c.restore();
      const b1 = a2 * (1 - ramp(t, tVo - 0.6, 0.25)); bigWord27(c, 'MÂ CHÂ\'A LLÂH,', 450, b1 * ramp(t, tMa - 0.2, 0.3), 80, '#fff6e0'); bigWord27(c, 'LÂ QUWWATA ILLÂ BILLÂH »', 545, b1 * ramp(t, tQw - 0.4, 0.3), 64, '#f6c453');
      const b2 = a2 * ramp(t, tVo - 0.5, 0.25); bigWord27(c, 'CE QU\'ALLAH A VOULU.', 450, b2, 72); bigWord27(c, 'IL N\'Y A DE FORCE QUE PAR ALLAH', 545, b2 * ramp(t, tFo - 0.6, 0.3), 54, '#f6c453');
      caption(c, 'les mots qu\'il n\'a pas dits — Al-Kahf, verset 39', 625, a2 * ramp(t, tBi, 0.4), 30);
    },
  },
  // 8. the warning: « perhaps my Lord will send upon your garden a calamity from the sky… or its water will sink into the ground, and you will never be able to find it » (Al-Kahf 40-41)
  warning: {
    grade: 'rgba(230,225,215,0.05)',
    draw(c, t, d) {
      const tSe = at('warning', 'seigneur', 0, 1.4), tEv = at('warning', 'envoie', 0, 2.0), tCa = at('warning', 'calamite', 0, 3.6), tCi = at('warning', 'ciel', 0, 4.4), tEa = at('warning', 'eau', 0, 5.4), tEf = at('warning', 'enfonce', 0, 5.8),
        tTe = at('warning', 'terre', 0, 6.6), tPo = at('warning', 'pourras', 0, 7.6), tRe = at('warning', 'retrouver', 0, 8.6);
      shots(c, t, [
        [0, (cc, q) => gardens41(cc, t, { sky: 'day', to: 'grey', k: 0.6 * ramp(q, 0.4, 2.5), lush: 1, z: lerp(1.08, 1.12, ease(seg(q, 0, tCa))), cy: 1330,
          items: both41(R41(cc, t, { x: 420, light: 0.95 }), F41(cc, t, { x: 700, armUp: 0.85 * ramp(q, tSe - 0.5, 0.5) })) })],
        [tCa - 0.3, (cc, q) => gardens41(cc, t, { sky: 'day', lush: 1, storm: lerp(0.3, 0.75, seg(q, 0, tEa - tCa)), z: lerp(1.0, 0.96, ease(seg(q, 0, tEa - tCa))), cy: 1250, vision: 0.45, gust: 0.4 * Math.sin(t * 1.3), bolt: Math.exp(-Math.pow((q - (tCi - tCa) - 0.2) / 0.12, 2)) })],
        [tEa - 0.3, (cc, q) => gardens41(cc, t, { sky: 'day', to: 'grey', k: 0.3, lush: 1, water: 1 - ease(seg(q, tEf - tEa, tPo - tEa + 0.4)), z: lerp(2.5, 2.62, ease(seg(q, 0, d - tEa))), cx: SX41, cy: SY41 - 40, hill: false, vision: 0.4 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tEa - 0.4, 0.25)); topShade(c, a1 * 1.4); arabic(c, 'ويرسل عليها حسبانا من السماء', 240, a1 * ramp(t, tEv - 0.5, 0.3), 84);
      bigWord27(c, '« PEUT-ÊTRE QUE MON SEIGNEUR', 365, a1 * (1 - ramp(t, tCa - 0.5, 0.25)), 56); bigWord27(c, '« UNE CALAMITÉ', 365, a1 * ramp(t, tCa - 0.4, 0.25), 80);
      bigWord27(c, 'DU CIEL »', 445, a1 * ramp(t, tCi - 0.5, 0.3), 88, '#f6c453'); caption(c, 'Al-Kahf, verset 40', 510, a1 * ramp(t, tEv - 0.5, 0.3), 28);
      const a2 = ramp(t, tEa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.4); arabic(c, 'أو يصبح ماؤها غورا', 240, a2, 100);
      bigWord27(c, '« OU QUE SON EAU S\'ENFONCE »', 365, a2, 62); bigWord27(c, 'TU NE POURRAS PLUS LA RETROUVER', 445, a2 * ramp(t, tPo - 0.5, 0.3), 52, '#f6c453'); caption(c, 'Al-Kahf, verset 41', 510, a2, 28);
    },
  },
  // 9. PEAK — his fruits were destroyed; he turned his palms over for what he had spent, while the trellises had fallen: « Alas! If only I had associated no one with my Lord! » (Al-Kahf 42)
  ruin: {
    grade: 'rgba(225,222,215,0.05)',
    draw(c, t, d) {
      const tFr = at('ruin', 'fruits', 0, 0.8), tAn = at('ruin', 'aneantis', 0, 1.6), tTo = at('ruin', 'tordre', 0, 3.0), tMa = at('ruin', 'mains', 0, 3.6), tDe = at('ruin', 'depense', 0, 5.4), tVi = at('ruin', 'vignes', 0, 6.4),
        tEf = at('ruin', 'effondrees', 0, 7.0), tDs = at('ruin', 'disait', 0, 8.0), tHe = at('ruin', 'helas', 0, 8.8), tSe = at('ruin', 'seulement', 0, 9.6), tAs = at('ruin', 'associe', 0, 11.0), tSg = at('ruin', 'seigneur', 0, 12.0);
      const fx = q => lerp(-500, 1700, ease(seg(q, 0.1, tTo - 0.1)));
      shots(c, t, [
        [0, (cc, q) => { const sx = fx(q); gardens41(cc, t, { sky: 'day', storm: 0.85, z: lerp(1.0, 1.03, seg(q, 0, tTo)), cy: 1250, fall: behind41(sx), dry: behind41(sx), water: 1 - seg(q, 0.3, tTo), front: { x: sx, k: 1 }, rain: 0.6, gust: 0.6 * Math.sin(t * 1.7),
          bolt: Math.max(Math.exp(-Math.pow((q - tAn) / 0.1, 2)), 0.7 * Math.exp(-Math.pow((q - 0.5) / 0.1, 2))), boltX: 300 + q * 120, hill: true }); }],
        [tTo - 0.3, (cc, q) => hands41(cc, t, {})],
        [tVi - 0.3, (cc, q) => inside41(cc, t, { sky: 'grey', fall: 1, dry: 1, z: lerp(1.25, 1.3, ease(seg(q, 0, tHe - tVi))), cx: 540, cy: 1420,
          items: R41(cc, t, { x: 540, y: 1800, h: 430, pose: 'kneel', dua: true, light: 0.85, wind: 0.6 }) })],
        [tHe - 0.3, (cc, q) => gardens41(cc, t, { sky: 'grey', to: 'dawn', k: 0.3, fall: 1, dry: 1, water: 0, z: lerp(1.05, 0.98, ease(seg(q, 0, d - tHe))), cy: 1270, gust: 0.3 * Math.sin(t),
          items: R41(cc, t, { pose: 'kneel', dua: true, light: 0.8, wind: 0.6 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tTo - 0.4, 0.25)); topShade(c, a1 * 1.4); arabic(c, 'وأحيط بثمره', 240, a1, 110);
      bigWord27(c, 'ET SES FRUITS', 365, a1, 80); bigWord27(c, 'FURENT ANÉANTIS', 445, a1 * ramp(t, tAn - 0.5, 0.3), 88, '#f6c453'); caption(c, 'Al-Kahf, verset 42', 510, a1, 28);
      const a2 = ramp(t, tTo - 0.3, 0.25) * (1 - ramp(t, tVi - 0.4, 0.25)); topShade(c, a2 * 1.4); arabic(c, 'فأصبح يقلب كفيه', 240, a2, 110);
      bigWord27(c, 'IL SE TORDAIT LES MAINS', 365, a2, 70, '#f6c453'); caption(c, 'pour tout ce qu\'il y avait dépensé', 440, a2 * ramp(t, tDe - 0.5, 0.3), 34);
      const a3 = ramp(t, tVi - 0.3, 0.25) * (1 - ramp(t, tHe - 0.4, 0.25)); topShade(c, a3 * 1.4); arabic(c, 'وهي خاوية على عروشها', 240, a3, 96);
      bigWord27(c, 'DEVANT SES VIGNES', 365, a3, 76); bigWord27(c, 'EFFONDRÉES', 445, a3 * ramp(t, tEf - 0.5, 0.3), 92, '#f6c453'); caption(c, 'Al-Kahf, verset 42', 525, a3, 28);
      const a4 = ramp(t, tHe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a4 * 1.5); arabic(c, 'يا ليتني لم أشرك بربي أحدا', 240, a4, 88);
      bigWord27(c, '« HÉLAS ! SI SEULEMENT', 365, a4 * ramp(t, tSe - 0.6, 0.3), 66); bigWord27(c, 'JE N\'AVAIS ASSOCIÉ PERSONNE »', 445, a4 * ramp(t, tAs - 0.6, 0.3), 54, '#f6c453'); caption(c, 'Al-Kahf, verset 42', 510, a4, 28);
    },
  },
  // 10. the question to the viewer; the answer of the Qur'an: « Ma sha'a Llah »
  question: {
    grade: 'rgba(250,225,185,0.06)',
    draw(c, t, d) {
      const tTo = at('question', 'toi', 0, 0.4), tEm = at('question', 'emerveille', 0, 2.0), tMa = at('question', 'maison', 0, 2.8), tRe = at('question', 'reussite', 0, 3.6), tEn = at('question', 'enfants', 0, 4.4), tDi = at('question', 'distu', 0, 5.6),
        tCo = at('question', 'coran', 0, 6.4), tAp = at('question', 'apprend', 0, 7.2), tCh = at('question', 'cha', 0, 8.0);
      shots(c, t, [
        [0, (cc, q) => gardens41(cc, t, { sky: 'gold', lush: 1, sunA: 0.85, sunX: 760, sunY: 880, z: lerp(1.2, 1.12, ease(seg(q, 0, tCo))), cy: 1330, hill: false,
          post: c2 => sparkle(c2, t, 540, 1150, 12, 380, 4181, 0.55 * ramp(q, tEm - 0.3, 0.6)) })],
        [tCo - 0.3, (cc, q) => gardens41(cc, t, { sky: 'gold', lush: 1, sunA: 0.8, z: lerp(1.0, 1.05, ease(seg(q, 0, d - tCo))), cy: 1270, light: { x: FX41, a: 0.5 * ramp(q, 0.2, 0.8), w: 300 },
          items: F41(cc, t, { x: FX41, dua: true, light: 1 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShade(c, a1 * 1.5);
      bigWord27(c, 'ET TOI, QUAND UNE CHOSE', 250, a1, 64); bigWord27(c, 'T\'ÉMERVEILLE…', 335, a1 * ramp(t, tEm - 0.5, 0.3), 76, '#f6c453');
      caption(c, 'ta maison, ta réussite, tes enfants…', 410, a1 * ramp(t, tMa - 0.3, 0.3), 38);
      bigWord27(c, 'QUE DIS-TU ?', 500, a1 * ramp(t, tDi - 0.4, 0.3), 92, '#f6c453'); caption(c, 'ta réponse en commentaire', 575, a1 * ramp(t, tDi + 0.2, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); bigWord27(c, 'LE CORAN NOUS L\'APPREND :', 240, a2, 58);
      arabic(c, 'ما شاء الله', 370, a2 * ramp(t, tCh - 0.6, 0.3), 120); bigWord27(c, '« MÂ CHÂ\'A LLÂH »', 490, a2 * ramp(t, tCh - 0.5, 0.3), 84, '#f6c453'); caption(c, 'Al-Kahf, verset 39', 555, a2 * ramp(t, tCh - 0.5, 0.3), 28);
    },
  },
  // 11. the lesson: « Wealth and children are the adornment of this life, but the lasting good deeds are better with your Lord » (Al-Kahf 46)
  lesson: {
    grade: 'rgba(255,220,180,0.07)',
    draw(c, t, d) {
      const tBi = at('lesson', 'biens', 0, 0.6), tEn = at('lesson', 'enfants', 0, 1.6), tPa = at('lesson', 'parure', 0, 2.6), tVi = at('lesson', 'vie', 0, 3.4), tBo = at('lesson', 'bonnes', 0, 4.6), tDu = at('lesson', 'durent', 0, 5.8),
        tMe = at('lesson', 'meilleures', 0, 6.6), tSe = at('lesson', 'seigneur', 0, 7.8), tTo = at('lesson', 'tout', 0, 8.8), tLu = at('lesson', 'lui', 0, 9.8), tDo = at('lesson', 'donne', 0, 10.8);
      shots(c, t, [
        [0, (cc, q) => gardens41(cc, t, { sky: 'grey', to: 'dawn', k: 0.4, fall: 1, dry: 1, water: 0, z: lerp(1.1, 1.05, ease(seg(q, 0, tBo))), cy: 1300, gust: 0.7 * Math.sin(t * 1.2), hill: false,
          post: c2 => { const r = rng(4190); for (let i = 0; i < 40; i++) { const ph = (t * (0.25 + r() * 0.2) + r() + 100) % 1, x = -200 + ph * 1500, y = 1100 + r() * 700 + Math.sin(ph * 12 + i) * 30;
            c2.fillStyle = hexA(r() > 0.5 ? '#8a6a3a' : '#5a4430', 0.8 * Math.sin(ph * Math.PI)); c2.beginPath(); c2.ellipse(x, y, 8, 3.5, ph * 20 + i, 0, 6.283); c2.fill(); } } })],
        [tBo - 0.3, (cc, q) => gardens41(cc, t, { sky: 'dawn', to: 'gold', k: 0.4 * seg(q, 0, tTo - tBo), fall: 1, dry: 1, water: 0, z: lerp(1.25, 1.3, ease(seg(q, 0, tTo - tBo))), cx: 640, cy: 1470,
          light: { x: FX41, a: 0.65 * ramp(q, 0.2, 0.8), w: 280 }, items: both41(R41(cc, t, { pose: 'kneel', light: 0.75 }), F41(cc, t, { x: FX41, dua: true, light: 1.05 })) })],
        [tTo - 0.3, (cc, q) => hero41(cc, t, { z: lerp(1.08, 1.02, ease(seg(q, 0, d - tTo))), cy: 1265, post: c2 => sparkle(c2, t, 560, 1160, 10, 360, 4191, 0.45 * ramp(q, tLu - tTo - 0.3, 0.6)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tBo - 0.4, 0.25)); topShade(c, a1 * 1.4); arabic(c, 'المال والبنون زينة الحياة الدنيا', 240, a1, 82);
      bigWord27(c, '« LES BIENS ET LES ENFANTS', 365, a1, 60); bigWord27(c, 'SONT LA PARURE DE CETTE VIE »', 445, a1 * ramp(t, tPa - 0.5, 0.3), 58, '#f6c453'); caption(c, 'Al-Kahf, verset 46', 510, a1, 28);
      const a2 = ramp(t, tBo - 0.3, 0.25) * (1 - ramp(t, tTo - 0.4, 0.25)); topShade(c, a2 * 1.4); arabic(c, 'والباقيات الصالحات خير عند ربك', 240, a2, 80);
      bigWord27(c, '« MAIS LES BONNES ŒUVRES QUI DURENT', 365, a2, 48); bigWord27(c, 'SONT MEILLEURES AUPRÈS DE TON SEIGNEUR »', 445, a2 * ramp(t, tMe - 0.5, 0.3), 44, '#f6c453'); caption(c, 'Al-Kahf, verset 46', 510, a2, 28);
      const a3 = ramp(t, tTo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote41(c, 'TOUT CE QUE TU AS,', 'C\'EST LUI QUI TE L\'A DONNÉ', a3, 260, 80, 66, ramp(t, tLu - 0.5, 0.3));
    },
  },
  cta: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      hero41(c, 60 + t, { z: lerp(1.06, 1.03, seg(t, 0, d)), cy: lerp(1265, 1258, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaText41(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero41(c, 60 + cd + t, { z: lerp(1.03, 1.0, seg(t, 0, d - 0.8)), cy: lerp(1258, 1250, seg(t, 0, d - 0.8)) }); }
      else hero41(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaText41(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts41(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      // before / after: the lush garden on the left, the ruined garden on the right, the owner kneeling between them
      const split = x => clamp((x - 470) / 140);
      gardens41(c, 3, { sky: 'gold', sunA: 0.7, sunX: 260, sunY: 900, lush: 1, fall: split, dry: split, z: 1.0, cy: 1250, items: R41(c, 3, { x: 540, y: 1820, h: 440, pose: 'kneel', dua: true, light: 1 }) });
      const gr = c.createLinearGradient(380, 0, 1080, 0); gr.addColorStop(0, 'rgba(30,32,44,0)'); gr.addColorStop(0.35, 'rgba(30,32,44,0.35)'); gr.addColorStop(1, 'rgba(30,32,44,0.5)'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag41(c, 1);
      textS(c, 'IL CROYAIT QUE SES JARDINS', 250, 1, '700 64px Lora', 64, '#fff6e0', 24);
      textGlow(c, 'NE PÉRIRAIENT JAMAIS…', W / 2, 360, '700 84px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et les mots qu\'il n\'a pas dits', W / 2, 460, 'italic 500 48px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'ما شاء الله', 1660, 1, 120);
      textGlow(c, 'Les deux jardins · sourate Al-Kahf', W / 2, 1790, 'italic 500 50px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
