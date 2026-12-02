
// ---------- « Mises en situation » episode 4 scenes
// dinner on the meida: the father (left) and Adam (right) sitting on the rug
const DINNER4 = (c, T, p = {}, a = {}) => push => { if (p !== false) push(PAPSIT.y, () => papaS4(c, T, NXS(PAPSIT, { pose: 'sit', dir: 1 }, p))); if (a !== false) push(ADSIT.y, () => adamS4(c, T, NXS(ADSIT, { pose: 'sit', dir: -1 }, a))); };
// the hero frame (first and last image): the father on his feet, the phone to his ear, so proud; Adam frozen at the meida, the bag by the sofa
const HEROS4 = { z: 1.12, cx: 390, cy: 1260 }, PAPHERO = { x: 150, y: 1712 };
const heroItemsS4 = (c, T, o = {}) => push => { push(PAPHERO.y, () => papaS4(c, T, NXS(PAPHERO, { dir: 1, armUp: 0.7, phone: true }, o.p))); push(ADSIT.y, () => adamS4(c, T, NXS(ADSIT, { pose: 'sit', dir: -1, lean: 0.12 }, o.a))); };
function heroS4(c, T, o = {}) { homeS4(c, T, NXS(HEROS4, { sofra: { food: 1 }, bag: { glow: 0.6 }, items: heroItemsS4(c, T, o) }, o)); }
function hookTextsS4(c, a) { if (a <= 0) return; quoteS4(c, 'IL A DIT « 16 »', 'AU LIEU DE « 6 »…', a, 260, 84, 84, 1); seriesTagS4(c, a); }
const PATH4 = (x0, y0, x1, y1, d) => { const L = Math.hypot(x1 - x0, y1 - y0), k = clamp(d / L); return { x: lerp(x0, x1, k), y: lerp(y0, y1, k), done: k >= 1 }; };
// Adam lying awake in his bed, under the blanket (night)
function adamBedS4(c, T, o = {}) { const x = 118, y = 1384; adamS4(c, T, { x, y, h: 560, pose: 'lie', dir: 1 });
  c.save(); const g = c.createLinearGradient(0, 1330, 0, 1430); g.addColorStop(0, '#e07a3a'); g.addColorStop(1, '#a84a2a'); c.fillStyle = g; const br = Math.sin((T + 100) * 1.4) * 3;
  c.beginPath(); c.moveTo(BEDX0 + 150, 1352 + br); c.quadraticCurveTo(BEDX0 + 300, 1318 + br, BEDX1 + 10, 1336); c.lineTo(BEDX1 + 20, 1432); c.lineTo(BEDX0 + 130, 1432); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,230,180,0.3)'; c.lineWidth = 4; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(BEDX0 + 190 + k * 60, 1336 + br * 0.6); c.lineTo(BEDX0 + 196 + k * 60, 1428); c.stroke(); } c.restore(); }
const BAGROOM4 = { x: 640, y: 1600 };
const bagRoomS4 = (c, T, k = 0) => push => push(BAGROOM4.y, () => { backpackS2(c, BAGROOM4.x, BAGROOM4.y, 0.75); if (k > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, BAGROOM4.x, BAGROOM4.y - 80, 170, '#ff4a3a', 0.35 * k); c.restore(); } });
const adamSofaHand = b => kidHand4(b);
// the fridge close-up: camera and the labels under the two tests
const FRZ4 = (z, cx = 2325, cy = 1180) => ({ z, cx, cy, sofra: false, bag: false, fridge: { n: 2 } });

const SCENES = {
  // 1. HOOK — he said sixteen instead of six… and his father announced it to the whole family
  hook: {
    grade: 'rgba(250,220,180,0.04)',
    draw(c, t, d) {
      const tSz = at('hook', 'seize', 0, 0.9), tSi = at('hook', 'six', 0, 2.0), tAn = at('hook', 'annonce', 0, 3.7), tFa = at('hook', 'famille', 0, 4.9);
      shots(c, t, [
        [0, (cc, q) => heroS4(cc, t, { z: lerp(1.12, 1.18, ease(seg(q, 0, tAn))) })],
        [tAn - 0.3, (cc, q) => chatS4(cc, t, { z: lerp(1.0, 1.04, seg(q, 0, d - tAn)), type: 1, n: seg(q, 0.3, d - tAn - 0.2) * 3.2 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTextsS4(c, 1 - ramp(t, tAn - 0.5, 0.25));
      const a2 = ramp(t, tAn - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET SON PÈRE L\'A ANNONCÉ', 'À TOUTE LA FAMILLE', a2, 260, 64, 80, ramp(t, tFa - 0.6, 0.3)); seriesTagS4(c, a2);
    },
  },
  // 2. a situation of every day; the open loop: the test folded in four at the bottom of his bag… wait and see where it ends up
  promise: {
    grade: 'rgba(250,220,180,0.04)',
    draw(c, t, d) {
      const tJo = at('promise', 'jours', 0, 2.3), tCo = at('promise', 'copie', 0, 3.7), tCa = at('promise', 'cartable', 0, 6.1), tAt = at('promise', 'attends', 0, 7.1), tFi = at('promise', 'finit', 0, 8.6);
      shots(c, t, [
        [0, (cc, q) => homeS4(cc, t, { z: lerp(0.82, 0.86, ease(seg(q, 0, tCo))), cx: 620, cy: 1270, sofra: { food: 1 }, bag: { glow: 0.4 }, items: DINNER4(cc, t) })],
        [tCo - 0.3, (cc, q) => bagCloseS4(cc, t, { z: lerp(1.0, 1.14, ease(seg(q, 0, d - tCo))), cy: 1180, drop: 1, red: 0.5 + 0.5 * ramp(q, tAt - tCo, 0.8) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); quoteS4(c, 'UNE SITUATION', 'DE TOUS LES JOURS', a0, 260, 76, 80, ramp(t, tJo - 0.6, 0.3)); seriesTagS4(c, a0);
      caption(c, 'mise en situation — histoire inventée, leçon du Coran', 480, a0, 30);
      const a1 = ramp(t, tCo - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'CETTE COPIE PLIÉE EN QUATRE…', 'ATTENDS DE VOIR OÙ ELLE FINIT', a1, 260, 62, 62, ramp(t, tAt - 0.4, 0.3));
    },
  },
  // 3. Tuesday evening, Adam came home with his maths test: 6/20, circled in red; he folded it in four and hid it at the bottom of his bag
  copy: {
    grade: 'rgba(250,220,180,0.05)',
    draw(c, t, d) {
      const tAd = at('copy', 'adam', 0, 1.2), tCt = at('copy', 'controle', 0, 3.2), tSi = at('copy', 'six', 0, 4.9), tRo = at('copy', 'rouge', 0, 6.7), tPl = at('copy', 'plia', 0, 7.7), tQu = at('copy', 'quatre', 0, 8.8), tCa = at('copy', 'cacha', 0, 9.6), tFo = at('copy', 'fond', 0, 10.5);
      shots(c, t, [
        [0, (cc, q) => { const t0 = 0.6, dist = Math.max(0, q - t0) * 230, p = PATH4(-250, 1572, 520, 1590, dist);
          homeS4(cc, t, { z: lerp(0.95, 1.0, ease(seg(q, 0, tSi))), cx: lerp(240, 380, seg(q, 0, tSi)), cy: 1280, door: ramp(q, 0, 0.6), doorLight: 0, sofra: false, bag: false,
            items: push => { push(p.y, () => adamS4(cc, t, { x: p.x, y: p.y, dir: 1, bag: true, walk: p.done ? undefined : stepOf(dist, hS1(p.y) * 0.98 * 0.82) })); push(PAPSIT.y, () => {}); } }); }],
        [tSi - 0.4, (cc, q) => copyCloseS4(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, tPl - tSi))), mark: '6', circle: ramp(q, tRo - tSi - 1.0, 1.0) })],
        [tPl - 0.3, (cc, q) => copyCloseS4(cc, t, { z: 1.08, mark: '6', fold: seg(q, 0.5, tCa - tPl + 0.2), hands: ramp(q, 0, 0.4) })],
        [tCa - 0.1, (cc, q) => bagCloseS4(cc, t, { z: lerp(1.0, 1.06, seg(q, 0, d - tCa)), cy: 1180, drop: seg(q, 0.2, 1.6), hand: q < 1.9, red: 0.3 * ramp(q, 1.6, 0.8) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSi - 0.5, 0.25)); quoteS4(c, 'MARDI SOIR,', 'SON CONTRÔLE DE MATHS', a1, 260, 84, 70, ramp(t, tCt - 0.5, 0.3));
      const a2 = ramp(t, tSi - 0.4, 0.25) * (1 - ramp(t, tPl - 0.4, 0.25)); quoteS4(c, '6 SUR 20', 'ENTOURÉ EN ROUGE', a2, 260, 96, 76, ramp(t, tRo - 0.6, 0.3));
      const a3 = ramp(t, tPl - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'PLIÉE EN QUATRE…', 'ET CACHÉE TOUT AU FOND', a3, 260, 80, 72, ramp(t, tCa - 0.4, 0.3));
    },
  },
  // 4. at dinner, his father asked: « So, this maths test? » — Adam answered without thinking: « Sixteen out of twenty! » — his father jumped up: « Sixteen? Bravo, my son! »
  lie: {
    grade: 'rgba(250,220,180,0.05)',
    draw(c, t, d) {
      const tDe = at('lie', 'demanda', 0, 1.9), tAl = at('lie', 'alors', 0, 2.9), tMa = at('lie', 'maths', 0, 4.6), tRe = at('lie', 'repondit', 0, 6.2), tSz = at('lie', 'seize', 0, 8.3), tLe = at('lie', 'leva', 0, 11.2), tS2 = at('lie', 'seize', 1, 12.6), tBr = at('lie', 'bravo', 0, 13.6), tFi = at('lie', 'fils', 0, 14.5);
      shots(c, t, [
        [0, (cc, q) => homeS4(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, tRe))), cx: 390, cy: 1280, sofra: { food: 1 }, bag: { glow: 0.3 }, items: DINNER4(cc, t, { lean: 0.08 * ramp(q, tDe - 0.3, 0.6) }, { lean: 0.04 }) })],
        [tRe - 0.3, (cc, q) => homeS4(cc, t, { z: lerp(1.9, 2.0, ease(seg(q, 0, tLe - tRe))), cx: 600, cy: 1440, sofra: { food: 1 }, bag: { glow: 0.3 }, items: DINNER4(cc, t, {}, { lean: -0.04 + 0.1 * ramp(q, tSz - tRe + 0.8, 0.6) }) })],
        [tLe - 0.3, (cc, q) => homeS4(cc, t, { z: lerp(1.15, 1.1, ease(seg(q, 0, d - tLe))), cx: 390, cy: 1260, shake: 0.25 * Math.exp(-Math.pow((q - 0.4) / 0.2, 2)), sofra: { food: 1 }, bag: { glow: 0.3 },
          items: push => { push(PAPHERO.y, () => papaS4(cc, t, NXS(PAPHERO, { dir: 1, armUp: 0.55 + 0.45 * ramp(q, tBr - tLe - 0.3, 0.4), lean: -0.04 }))); push(ADSIT.y, () => adamS4(cc, t, NXS(ADSIT, { pose: 'sit', dir: -1, lean: 0.06 }))); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, tAl - 0.4, 0.25) * (1 - ramp(t, tRe - 0.4, 0.25)); quoteS4(c, '« ALORS, CE CONTRÔLE', 'DE MATHS ? »', a1, 260, 76, 84, ramp(t, tMa - 0.6, 0.3));
      const a0 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAl - 0.5, 0.25)); quoteS4(c, 'AU DÎNER…', '', a0, 260, 84, 84, 0);
      const a2 = ramp(t, tSz - 0.3, 0.2) * (1 - ramp(t, tLe - 0.4, 0.25)); topShadeS4(c, a2); bigWord27(c, '« SEIZE SUR VINGT ! »', 300, a2, 96, '#f6c453'); caption(c, 'sans réfléchir', 400, a2, 36);
      const a3 = ramp(t, tLe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« SEIZE ?', 'BRAVO, MON FILS ! »', a3, 260, 92, 84, ramp(t, tBr - 0.5, 0.3));
    },
  },
  // 5. delighted, he called Mamie, then wrote to the whole family; the messages came in: « Bravo! », « Machallah! » — Adam smiled… but his stomach was in knots
  phone: {
    grade: 'rgba(250,220,180,0.05)',
    draw(c, t, d) {
      const tAp = at('phone', 'appela', 0, 1.0), tMm = at('phone', 'mamie', 0, 1.4), tEc = at('phone', 'ecrivit', 0, 2.4), tMt = at('phone', 'maths', 0, 5.9), tMe = at('phone', 'messages', 0, 7.5), tBr = at('phone', 'bravo', 0, 9.3), tMc = at('phone', 'machallah', 0, 10.6),
        tSo = at('phone', 'sourit', 0, 12.7), tVe = at('phone', 'ventre', 0, 14.1), tNo = at('phone', 'nouait', 0, 14.8);
      shots(c, t, [
        [0, (cc, q) => homeS4(cc, t, { z: lerp(1.5, 1.58, ease(seg(q, 0, tEc))), cx: 230, cy: 1190, sofra: { food: 1 }, bag: { glow: 0.3 }, items: heroItemsS4(cc, t) })],
        [tEc - 0.3, (cc, q) => { const k = q + tEc - 0.3; chatS4(cc, t, { z: lerp(1.0, 1.05, seg(q, 0, tSo - tEc)), type: seg(k, tEc + 1.2, tMt + 0.3), n: k < tBr - 0.2 ? 0 : k < tMc - 0.2 ? seg(k, tBr - 0.2, tBr + 0.2) : 1 + seg(k, tMc - 0.2, tMc + 0.2) + seg(k, tMc + 0.9, tMc + 1.3) }); }],
        [tSo - 0.3, (cc, q) => homeS4(cc, t, { z: lerp(2.0, 2.15, ease(seg(q, 0, d - tSo))), cx: 620, cy: 1440, sofra: { food: 1 }, bag: { glow: 0.3 }, dim: 0.5 * ramp(q, tVe - tSo - 0.4, 0.8), items: DINNER4(cc, t, false, { lean: 0.04 + 0.16 * ramp(q, tVe - tSo - 0.4, 0.8) }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tEc - 0.4, 0.25)); quoteS4(c, 'RAVI, IL APPELA', 'MAMIE…', a1, 260, 80, 92, ramp(t, tMm - 0.4, 0.3));
      const a2 = ramp(t, tEc - 0.3, 0.25) * (1 - ramp(t, tBr - 0.4, 0.25)); quoteS4(c, 'PUIS IL ÉCRIVIT', 'À TOUTE LA FAMILLE', a2, 260, 80, 76, 1);
      const a3 = ramp(t, tBr - 0.3, 0.2) * (1 - ramp(t, tSo - 0.4, 0.25)); quoteS4(c, '« BRAVO ! »', '« MACHALLAH ! »', a3, 260, 92, 92, ramp(t, tMc - 0.3, 0.25));
      const a4 = ramp(t, tSo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ADAM SOURIT…', 'MAIS SON VENTRE SE NOUAIT', a4, 260, 84, 70, ramp(t, tVe - 0.6, 0.3));
    },
  },
  // 6. that night he couldn't sleep: what if his father asked to see the test? He would have to lie again. He remembered the words of the Prophet ﷺ:
  //    « Truthfulness leads to goodness… and lying leads to wickedness » (Bukhari 6094, Muslim 2607)
  night: {
    grade: 'rgba(200,210,245,0.05)',
    draw(c, t, d) {
      const tDo = at('night', 'dormir', 0, 2.7), tPe = at('night', 'pere', 0, 4.2), tCo = at('night', 'copie', 0, 5.8), tFa = at('night', 'faudrait', 0, 6.8), tMe = at('night', 'mentir', 0, 7.9), tSo = at('night', 'souvint', 0, 9.1), tPr = at('night', 'prophete', 0, 10.7),
        tVe = at('night', 'verite', 0, 14.1), tBo = at('night', 'bonte', 0, 15.2), tMs = at('night', 'mensonge', 0, 16.4), tMa = at('night', 'mal', 0, 17.5);
      const BOYBED = { x: 150, y: 1392, h: 560, pose: 'sit', dir: 1 };
      shots(c, t, [
        [0, (cc, q) => roomS1(cc, t, { z: lerp(1.3, 1.38, ease(seg(q, 0, tPe))), cx: 200, cy: 1150, dim: 0.75, items: push => { push(1501, () => adamBedS4(cc, t)); bagRoomS4(cc, t, 0.3)(push); } })],
        [tPe - 0.4, (cc, q) => roomS1(cc, t, { z: lerp(2.0, 2.25, ease(seg(q, 0, tFa - tPe))), cx: BAGROOM4.x - 30, cy: 1420, dim: 0.75, items: bagRoomS4(cc, t, 0.4 + 0.6 * ramp(q, tCo - tPe, 0.6)) })],
        [tFa - 0.3, (cc, q) => roomS1(cc, t, { z: lerp(1.6, 1.68, ease(seg(q, 0, tSo - tFa))), cx: 300, cy: 1250, dim: 0.7, items: push => { push(1520, () => adamS4(cc, t, NXS(BOYBED, { lean: 0.14 }))); bagRoomS4(cc, t, 0.6)(push); } })],
        [tSo - 0.3, (cc, q) => roomS1(cc, t, { z: lerp(2.6, 2.75, ease(seg(q, 0, d - tSo))), cx: DESK.x0 + 140, cy: 1140, dim: 0.35, book: ramp(q, 0.3, 0.8) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPe - 0.5, 0.25)); quoteS4(c, 'CETTE NUIT-LÀ,', 'IMPOSSIBLE DE DORMIR', a1, 260, 84, 70, ramp(t, tDo - 0.5, 0.3));
      const a2 = ramp(t, tPe - 0.4, 0.25) * (1 - ramp(t, tFa - 0.4, 0.25)); quoteS4(c, 'ET SI SON PÈRE', 'DEMANDAIT À VOIR LA COPIE ?', a2, 260, 80, 62, ramp(t, tCo - 0.8, 0.3));
      const a3 = ramp(t, tFa - 0.3, 0.25) * (1 - ramp(t, tSo - 0.4, 0.25)); quoteS4(c, 'IL FAUDRAIT', 'ENCORE MENTIR…', a3, 260, 84, 92, ramp(t, tMe - 0.5, 0.3));
      const a4 = ramp(t, tSo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a4); arabic(c, 'إن الصدق يهدي إلى البر', 240, a4 * ramp(t, tPr - 0.3, 0.4), 84);
      caption(c, 'le Prophète, paix et bénédictions sur lui — Bukhari 6094, Muslim 2607', 340, a4 * ramp(t, tPr - 0.3, 0.4), 27);
      bigWord27(c, '« LA VÉRITÉ MÈNE À LA BONTÉ…', 430, a4 * ramp(t, tVe - 0.5, 0.3), 58, '#fff6e0'); bigWord27(c, 'ET LE MENSONGE MÈNE AU MAL »', 515, a4 * ramp(t, tMs - 0.5, 0.3), 58, '#f6c453');
    },
  },
  // 7. he got up, took the test and went to the living room; he unfolded it in front of his father, his voice shaking: « Dad, I lied. It's not sixteen. It's six. »
  confess: {
    grade: 'rgba(250,215,185,0.05)',
    draw(c, t, d) {
      const tLe = at('confess', 'leva', 0, 0.6), tPr = at('confess', 'prit', 0, 1.2), tAl = at('confess', 'alla', 0, 2.3), tDe = at('confess', 'deplia', 0, 4.0), tVo = at('confess', 'voix', 0, 5.9), tPa = at('confess', 'papa', 0, 7.4), tMe = at('confess', 'menti', 0, 8.4),
        tSz = at('confess', 'seize', 0, 9.8), tSi = at('confess', 'six', 0, 11.0);
      const PAPSOFA = { x: 300, y: 1340, h: 600, pose: 'sit', dir: 1 }, ADST = { x: 640, y: 1610 };
      shots(c, t, [
        [0, (cc, q) => { const pk = ramp(q, tPr - 0.5, 0.5) * (1 - ramp(q, tPr + 0.5, 0.4)); roomS1(cc, t, { z: 1.5, cx: 520, cy: 1300, dim: 0.55,
          items: push => { push(1600, () => backpackS2(cc, BAGROOM4.x, BAGROOM4.y, 0.75)); push(1612, () => { const b = adamS4(cc, t, { x: 500, y: 1612, dir: 1, lean: 0.3 * pk, reach: 0.25 + 0.4 * pk }); if (q > tPr) { const [hx, hy] = kidHand4(b); foldedS4(cc, hx + 6, hy - 10, 0.5, 0.2); } }); } }); }],
        [tAl - 0.3, (cc, q) => { const dist = q * 250, p = PATH4(-260, 1590, ADST.x, ADST.y, dist); homeS4(cc, t, { z: lerp(0.9, 0.98, ease(seg(q, 0, tDe - tAl))), cx: lerp(240, 330, seg(q, 0, tDe - tAl)), cy: 1290, sofra: false, bag: false, door: 1 - ramp(q, 2.0, 0.6),
          items: push => { push(1400, () => papaS4(cc, t, PAPSOFA)); push(p.y, () => { const b = adamS4(cc, t, { x: p.x, y: p.y, dir: p.done ? -1 : 1, walk: p.done ? undefined : stepOf(dist, hS1(p.y) * 0.98 * 0.82), reach: 0.15 }); const [hx, hy] = kidHand4(b); foldedS4(cc, hx + (p.done ? -6 : 6), hy - 10, 0.5, 0.2); }); } }); }],
        [tDe - 0.3, (cc, q) => copyCloseS4(cc, t, { z: lerp(1.08, 1.14, ease(seg(q, 0, tPa - tDe))), mark: '6', fold: 1 - seg(q, 0.2, 1.8), crease: 1, hands: 1, dim: 0.15, shake: 0.06 })],
        [tPa - 0.3, (cc, q) => homeS4(cc, t, { z: lerp(1.55, 1.65, ease(seg(q, 0, d - tPa))), cx: 470, cy: 1330, sofra: false, bag: false,
          items: push => { push(1400, () => papaS4(cc, t, NXS(PAPSOFA, { lean: 0.05 }))); push(ADST.y, () => { const b = adamS4(cc, t, { x: ADST.x, y: ADST.y, dir: -1, reach: 0.5, lean: 0.1 }); const [hx, hy] = kidHand4(b); copyS4(cc, hx - 30, hy - 40, 0.13, { mark: '6', crease: 1, rot: -0.15 }); }); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tDe - 0.4, 0.25)); quoteS4(c, 'IL PRIT LA COPIE', 'ET ALLA AU SALON', a1, 260, 84, 76, ramp(t, tAl - 0.5, 0.3));
      const a2 = ramp(t, tDe - 0.3, 0.25) * (1 - ramp(t, tPa - 0.4, 0.25)); quoteS4(c, 'IL LA DÉPLIA,', 'LA VOIX TREMBLANTE', a2, 260, 84, 76, ramp(t, tVo - 0.5, 0.3));
      const a3 = ramp(t, tPa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« PAPA, J\'AI MENTI.', 'C\'EST PAS 16. C\'EST 6. »', a3, 260, 84, 76, ramp(t, tSz - 0.6, 0.3));
    },
  },
  // 8. PEAK — his father stayed silent a long moment; then he put his hand on his shoulder: « Your six hurts me less than your lie. But tonight you made me proud. Thank you for telling me the truth. »
  peak: {
    grade: 'rgba(255,222,185,0.06)',
    draw(c, t, d) {
      const tSi = at('peak', 'silencieux', 0, 1.2), tPo = at('peak', 'posa', 0, 3.8), tEp = at('peak', 'epaule', 0, 5.2), tSx = at('peak', 'six', 0, 6.5), tMs = at('peak', 'mensonge', 0, 8.8), tMa = at('peak', 'mais', 0, 9.8), tFi = at('peak', 'fier', 0, 11.7), tMe = at('peak', 'merci', 0, 12.4), tVe = at('peak', 'verite', 0, 14.0);
      const PAPSOFA = { x: 300, y: 1340, h: 600, pose: 'sit', dir: 1 }, PX = 370, AX = 632, Y = 1610;
      shots(c, t, [
        [0, (cc, q) => homeS4(cc, t, { z: lerp(1.5, 1.62, ease(seg(q, 0, tPo))), cx: 450, cy: 1320, sofra: false, bag: false, dim: 0.25,
          items: push => { push(1400, () => papaS4(cc, t, NXS(PAPSOFA, { copy: true, lean: 0.06 }))); push(Y, () => adamS4(cc, t, { x: AX + 30, y: Y, dir: -1, lean: 0.12 })); } })],
        [tPo - 0.3, (cc, q) => { const k = ramp(q, 0.1, 0.9); homeS4(cc, t, { z: lerp(1.45, 1.52, ease(seg(q, 0, tFi - tPo))), cx: 500, cy: 1220, sofra: false, bag: false, dim: 0.15 * (1 - k),
          items: push => { push(Y - 2, () => papaS4(cc, t, { x: PX, y: Y - 2, dir: 1, reach: 0.62 * k, lean: 0.06 * k })); push(Y, () => adamS4(cc, t, { x: AX, y: Y, dir: -1, lean: 0.12 * (1 - 0.6 * ramp(q, tMa - tPo, 1.0)) })); } }); }],
        [tFi - 0.6, (cc, q) => homeS4(cc, t, { z: lerp(1.5, 1.58, ease(seg(q, 0, tMe - tFi + 0.6))), cx: 500, cy: 1230, sofra: false, bag: false, items: push => push(Y, () => hugS4(cc, t, 500, Y, ramp(q, 0, 0.8), { glow: ramp(q, 0.3, 1) })) })],
        [tMe - 0.3, (cc, q) => homeS4(cc, t, { z: lerp(1.15, 1.08, ease(seg(q, 0, d - tMe))), cx: 520, cy: 1300, sofra: false, bag: false, items: push => push(Y, () => hugS4(cc, t, 500, Y, 1, { glow: 1 })) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSx - 0.5, 0.25)); quoteS4(c, 'SON PÈRE RESTA SILENCIEUX', 'UN LONG MOMENT…', a1, 260, 62, 80, ramp(t, tSi + 0.6, 0.3));
      const a2 = ramp(t, tSx - 0.4, 0.25) * (1 - ramp(t, tMa - 0.4, 0.25)); quoteS4(c, '« TON 6 ME FAIT', 'MOINS DE PEINE QUE TON MENSONGE »', a2, 260, 84, 56, ramp(t, tMs - 1.0, 0.3));
      const a3 = ramp(t, tMa - 0.3, 0.25) * (1 - ramp(t, tMe - 0.4, 0.25)); quoteS4(c, '« MAIS CE SOIR,', 'TU M\'AS RENDU FIER »', a3, 260, 84, 84, ramp(t, tFi - 0.6, 0.3));
      const a4 = ramp(t, tMe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« MERCI DE M\'AVOIR', 'DIT LA VÉRITÉ »', a4, 260, 80, 96, ramp(t, tVe - 0.6, 0.3));
    },
  },
  // 9. all week they revised together; the next test: 13/20; his father stuck both tests on the fridge, side by side: the six of truth, and the thirteen of hard work (the promise is kept)
  fridge: {
    grade: 'rgba(255,225,185,0.06)',
    draw(c, t, d) {
      const tSe = at('fridge', 'semaine', 0, 0.8), tRe = at('fridge', 'reviserent', 0, 1.8), tSu = at('fridge', 'suivant', 0, 4.3), tTr = at('fridge', 'treize', 0, 5.3), tCl = at('fridge', 'colla', 0, 7.4), tFr = at('fridge', 'frigo', 0, 9.3), tCo = at('fridge', 'cote', 0, 9.9),
        tSi = at('fridge', 'six', 0, 11.3), tVe = at('fridge', 'verite', 0, 11.9), tT2 = at('fridge', 'treize', 1, 13.0), tTv = at('fridge', 'travail', 0, 13.6);
      const zc = q => lerp(3.1, 3.3, ease(seg(q, 0, d - tSi)));
      shots(c, t, [
        [0, (cc, q) => homeS4(cc, t, { z: lerp(1.25, 1.32, ease(seg(q, 0, tSu))), cx: 390, cy: 1390, sofra: { books: 1 }, bag: false, items: DINNER4(cc, t, { lean: 0.1 + 0.04 * Math.sin(q * 1.3) }, { lean: 0.16 }) })],
        [tSu - 0.3, (cc, q) => copyCloseS4(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tCl - tSu))), mark: '13', circle: ramp(q, tTr - tSu - 0.5, 1.0) })],
        [tCl - 0.3, (cc, q) => { const k = ramp(q, 0.2, 1.2); homeS4(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, tSi - tCl))), cx: 2180, cy: 1270, sofra: false, bag: false, fridge: { n: 2, put: k },
          items: push => { push(1612, () => papaS4(cc, t, { x: 2232, y: 1612, dir: 1, armUp: 0.56 * (1 - ramp(q, 1.5, 0.6)), reach: 0.3 * ramp(q, 1.5, 0.6) })); push(1650, () => adamS4(cc, t, { x: 1990, y: 1650, dir: 1, lean: -0.03 })); } }); }],
        [tSi - 0.4, (cc, q) => homeS4(cc, t, NXS(FRZ4(zc(q), 2325, 1120), { dim: 0.35 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSu - 0.4, 0.25)); quoteS4(c, 'TOUTE LA SEMAINE,', 'ILS RÉVISÈRENT ENSEMBLE', a1, 260, 80, 72, ramp(t, tRe - 0.5, 0.3));
      const a2 = ramp(t, tSu - 0.3, 0.25) * (1 - ramp(t, tCl - 0.4, 0.25)); quoteS4(c, 'LE CONTRÔLE SUIVANT…', '13 SUR 20 !', a2, 260, 70, 104, ramp(t, tTr - 0.4, 0.3));
      const a3 = ramp(t, tCl - 0.3, 0.25) * (1 - ramp(t, tSi - 0.5, 0.25)); quoteS4(c, 'LES DEUX COPIES SUR LE FRIGO,', 'CÔTE À CÔTE', a3, 260, 58, 88, ramp(t, tCo - 0.5, 0.3));
      const a4 = ramp(t, tSi - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'LE 6 DE LA VÉRITÉ…', 'ET LE 13 DU TRAVAIL', a4, 260, 80, 80, ramp(t, tT2 - 0.5, 0.3));
      if (t > tSi - 0.4) { const q = t - (tSi - 0.4), z = zc(q), X = wx => 540 + (wx - 2325) * z, Y = wy => 960 + (wy - 1120) * z;
        textGlow(c, 'la vérité', X(FR4.x0 + 76), Y(FR4.top + 300), 'italic 700 56px Lora', '#fff3dc', a4 * ramp(t, tVe - 0.3, 0.3), '#1a1008', 18);
        textGlow(c, 'le travail', X(FR4.x0 + 204), Y(FR4.top + 300), 'italic 700 56px Lora', '#f6c453', a4 * ramp(t, tTv - 0.3, 0.3), '#1a1008', 18); }
    },
  },
  // 10. the question to the viewer, then the Qur'an: « O you who believe! Fear Allah, and be with the truthful » (At-Tawba 119)
  question: {
    grade: 'rgba(255,225,185,0.06)',
    draw(c, t, d) {
      const tMe = at('question', 'menti', 0, 1.6), tPb = at('question', 'problemes', 0, 3.0), tCo = at('question', 'coran', 0, 4.4), tCr = at('question', 'craignez', 0, 7.4), tSo = at('question', 'soyez', 0, 8.8), tVe = at('question', 'veridiques', 0, 9.7);
      shots(c, t, [
        [0, (cc, q) => homeS4(cc, t, NXS(FRZ4(lerp(2.6, 2.72, ease(seg(q, 0, tCo))), 2325, 1110), { dim: 0.6 }))],
        [tCo - 0.3, (cc, q) => homeS4(cc, t, { z: lerp(1.2, 1.26, ease(seg(q, 0, d - tCo))), cx: 390, cy: 1250, sofra: { food: 1 }, bag: false, dim: 0.1,
          items: DINNER4(cc, t, { dua: q > tCr - tCo - 0.4 }, { dua: q > tCr - tCo - 0.2 }),
          post: c2 => { const k = ramp(q, tSo - tCo - 0.4, 0.8); c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 390, 1400, 560, '#ffe0a0', 0.22 * k); c2.restore(); sparkle(c2, t, 390, 900, 8, 220, SEEDS4 + 40, 0.5 * k); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShadeS4(c, a1); bigWord27(c, 'ET TOI, TU AS DÉJÀ MENTI', 280, a1, 68); bigWord27(c, 'POUR ÉVITER', 380, a1 * ramp(t, tPb - 0.8, 0.3), 76, '#f6c453');
      bigWord27(c, 'LES PROBLÈMES ?', 470, a1 * ramp(t, tPb - 0.4, 0.3), 76, '#f6c453'); caption(c, 'ta réponse en commentaire', 550, a1 * ramp(t, tPb, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2); arabic(c, 'يا أيها الذين آمنوا اتقوا الله', 230, a2, 80); arabic(c, 'وكونوا مع الصادقين', 330, a2 * ramp(t, tSo - 0.6, 0.3), 84);
      bigWord27(c, '« CRAIGNEZ ALLAH,', 440, a2 * ramp(t, tCr - 0.5, 0.3), 62); bigWord27(c, 'ET SOYEZ AVEC LES VÉRIDIQUES »', 515, a2 * ramp(t, tSo - 0.5, 0.3), 56, '#f6c453'); caption(c, 'At-Tawba, verset 119', 580, a2, 28);
    },
  },
  // 11. the lesson: a lie saves you five minutes… then it follows you everywhere; the truth is scary for five minutes… then it sets you free
  lesson: {
    grade: 'rgba(255,220,180,0.07)',
    draw(c, t, d) {
      const tSa = at('lesson', 'sauve', 0, 1.2), tMi = at('lesson', 'minutes', 0, 1.9), tSu = at('lesson', 'suit', 0, 3.6), tVe = at('lesson', 'verite', 0, 5.0), tPe = at('lesson', 'peur', 0, 5.8), tM2 = at('lesson', 'minutes', 1, 6.4), tLi = at('lesson', 'libere', 0, 8.2);
      shots(c, t, [
        [0, (cc, q) => roomS1(cc, t, { z: lerp(1.3, 1.38, ease(seg(q, 0, tVe))), cx: 330, cy: 1150, dim: 0.75, items: push => { push(1501, () => adamBedS4(cc, t)); bagRoomS4(cc, t, 0.5 + 0.5 * ramp(q, tSu - 0.4, 0.6))(push); } })],
        [tVe - 0.3, (cc, q) => homeS4(cc, t, { z: lerp(1.25, 1.12, ease(seg(q, 0, d - tVe))), cx: 520, cy: 1300, sofra: false, bag: false, fridge: { n: 2 }, items: push => push(1610, () => hugS4(cc, t, 500, 1610, 1, { glow: 0.5 + 0.5 * ramp(q, tLi - tVe - 0.4, 0.8) })) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tVe - 0.4, 0.25)); topShadeS4(c, a1);
      bigWord27(c, 'UN MENSONGE TE SAUVE', 270, a1, 74); bigWord27(c, '5 MINUTES…', 370, a1 * ramp(t, tMi - 0.4, 0.3), 80, '#f6c453'); bigWord27(c, 'PUIS IL TE SUIT PARTOUT', 470, a1 * ramp(t, tSu - 0.5, 0.3), 66, '#f6c453');
      const a2 = ramp(t, tVe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2);
      bigWord27(c, 'LA VÉRITÉ FAIT PEUR', 270, a2, 76); bigWord27(c, '5 MINUTES…', 370, a2 * ramp(t, tM2 - 0.4, 0.3), 80, '#f6c453'); bigWord27(c, 'PUIS ELLE TE LIBÈRE', 470, a2 * ramp(t, tLi - 0.6, 0.3), 76, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(250,220,180,0.04)',
    draw(c, t, d) {
      heroS4(c, 60 + t, { z: lerp(1.2, 1.15, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaTextS1(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(250,220,180,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) heroS4(c, 60 + t + 7, { z: lerp(1.15, 1.12, seg(t, 0, d - 0.8)) }); else heroS4(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaTextS1(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTextsS4(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      homeS4(c, 3, { z: 1.25, cx: 2150, cy: 1180, sofra: false, bag: false, fridge: { n: 2 }, items: push => push(1640, () => hugS4(c, 3, 1960, 1640, 1, { glow: 1 })) });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS4(c, 1);
      textS(c, 'IL A DIT « 16 » AU LIEU DE « 6 »…', 250, 1, '700 60px Lora', 60, '#fff6e0', 24);
      textGlow(c, 'LE MENSONGE', W / 2, 372, '700 96px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et ce que son père lui a répondu', W / 2, 470, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'وكونوا مع الصادقين', 1660, 1, 110);
      textGlow(c, 'At-Tawba, verset 119', W / 2, 1790, 'italic 500 50px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
