
// ---------- « Mises en situation » episode 9 scenes
// the living room: where everybody stands
const SAL9 = { papa: { y: 1580 }, ilyan: { x: 330, y: 1680 }, hiba: { x: 110, y: 1560 } };
const ilyanH9 = y => hS1(y) * 0.78, hibaH9 = y => hS1(y) * 0.97;
// Papa walking the red bike: the bike in front of him, his near hand on the left grip (the bike is placed from his hand). xp, yp; walk; dist (rolled); o: bike options
function papaBikeGeomS9(xp, yp) { const h = hS1(yp) * 1.03, [hx, hy] = handOf({ x: xp, y: yp, h, dir: -1, reach: 0.1 }), R = bikeR9(ilyanH9(yp)), gy = yp + 26;
  return { R, gy, bo: { x: hx + 0.84 * R, gy, R, dir: -1, grip: [hx, hy] } }; }
function papaBikeS9(c, T, xp, yp, o = {}) { const g = papaBikeGeomS9(xp, yp), bo = NXS(g.bo, { col: RED9, worn: 0, roll: (o.dist || 0) / g.R, kick: o.walk === undefined }, o.bike || {});
  papaS9(c, T, { x: xp, y: yp, dir: -1, walk: o.walk, reach: 0.1, lean: o.lean || 0 });
  const P = bikeS9(c, T, bo); P.bell = barS9(c, T, bo, P);
  c.fillStyle = mix(PAPA9.skin, '#000000', 0.05); c.beginPath(); c.ellipse(bo.grip[0], bo.grip[1], 0.12 * g.R, 0.09 * g.R, 0, 0, 6.283); c.fill(); // his fingers round the grip
  return { P, gy: g.gy, R: g.R }; }
const PB9 = { x: 900 }; // where Papa stops in the living room
function salonItemsS9(c, T, o = {}) { return push => {
  if (o.papa !== false) { const p = NXS({ x: PB9.x, y: SAL9.papa.y }, o.papa || {}); push(p.y, () => { const r = papaBikeS9(c, T, p.x, p.y, p); if (o.onBike) o.onBike(r); }); }
  if (o.ilyan !== false) { const p = NXS({ x: SAL9.ilyan.x, y: SAL9.ilyan.y, dir: 1 }, o.ilyan || {}); push(p.y, () => ilyanS9(c, T, p)); }
  if (o.hiba !== false) { const p = NXS({ x: SAL9.hiba.x, y: SAL9.hiba.y, dir: 1 }, o.hiba || {}); push(p.y, () => hibaS9(c, T, p)); } }; }
// the bell of the red bike in the living room (Papa standing still at PB9): computed from the same maths
function salonBellS9() { const g = papaBikeGeomS9(PB9.x, SAL9.papa.y), P = bikeGeomS9(g.bo); return { bell: [lerp(P.stem[0], P.grip[0], 0.42), lerp(P.stem[1], P.grip[1], 0.42)], grip: P.grip, gy: g.gy, R: g.R }; }
// a rider crossing the street: x0 -> at speed v (px/s, sign = direction)
const rideX9 = (x0, v, q) => x0 + v * q;
function streetRidersS9(c, T, list) { return push => list.forEach(r => push(r.gy, () => riderS9(c, T, r.who, { x: r.x, gy: r.gy, h: r.h || (r.who === 'hiba' ? hibaH9(r.gy) : ilyanH9(r.gy)), dir: r.dir, dist: r.dist, bike: r.bike, armUp: r.armUp }))); }
const stepItemS9 = (c, T, o = {}) => push => { push(1399, () => stepsS9(c)); if (o.hiba !== false) push(STEP9.y, () => hibaS9(c, T, NXS({ x: STEP9.x, y: STEP9.y, h: hibaH9(STEP9.y), dir: 1, pose: 'sit' }, o.hiba || {}))); };

const SCENES = {
  // 1. HOOK — she was jealous of her little brother's new bike… and he is the one who gave her a present
  hook: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      const tFr = at('hook', 'frere', 0, 2.6), tCa = at('hook', 'cadeau', 0, 5.2);
      shots(c, t, [
        [0, (cc, q) => heroS9(cc, t, { z: lerp(1.75, 1.82, ease(seg(q, 0, tCa))) })],
        [tCa - 0.3, (cc, q) => barCloseS9(cc, t, { bg: 'hall', col: BLUE9, worn: 1, bell: 1, note: 1, glow: 0.5 + 0.5 * ramp(q, 0.2, 0.6), z: lerp(1.0, 1.08, ease(seg(q, 0, d - tCa))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTextsS9(c, 1 - ramp(t, tCa - 0.5, 0.25));
      const a2 = ramp(t, tCa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET C\'EST LUI', 'QUI LUI A FAIT UN CADEAU', a2, 260, 84, 78, ramp(t, tCa - 0.4, 0.3)); seriesTagS9(c, a2);
    },
  },
  // 2. a situation of every day; the open loop: this small golden bell, on the red handlebar… wait to see where it ends up
  promise: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      const tJo = at('promise', 'jours', 0, 2.2), tSo = at('promise', 'sonnette', 0, 3.6), tDo = at('promise', 'doree', 0, 4.2), tFi = at('promise', 'finit', 0, 7.4);
      shots(c, t, [
        [0, (cc, q) => homeS7(cc, t, { sun: 0.15, z: lerp(1.0, 1.06, ease(seg(q, 0, tSo))), cx: 520, cy: 1260, items: salonItemsS9(cc, t, { papa: { bike: { bow: 1, bell: 1, bellGlow: 0.3 } }, ilyan: { x: 470, y: 1660, hop: 0.6, armUp: 0.6 }, hiba: { lean: -0.02 } }) })],
        [tSo - 0.3, (cc, q) => barCloseS9(cc, t, { bg: 'salon', col: RED9, worn: 0, bell: 1, bow: 1, glow: ramp(q, tDo - tSo - 0.2, 0.6), z: lerp(1.0, 1.45, ease(seg(q, 0.2, tDo - tSo + 1.2))), cx: lerp(540, 680, ease(seg(q, 0.2, tDo - tSo + 1.2))), cy: lerp(1080, 1110, ease(seg(q, 0.2, tDo - tSo + 1.2))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tSo - 0.4, 0.25)); quoteS4(c, 'UNE SITUATION', 'DE TOUS LES JOURS', a0, 260, 76, 80, ramp(t, tJo - 0.6, 0.3)); seriesTagS9(c, a0);
      caption(c, 'mise en situation — histoire inventée, leçon du Coran', 480, a0, 30);
      const a1 = ramp(t, tSo - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'CETTE PETITE SONNETTE DORÉE…', 'OÙ VA-T-ELLE FINIR ?', a1, 260, 62, 84, ramp(t, tFi - 1.0, 0.3));
    },
  },
  // 3. one Saturday, Papa came home with a brand-new red bike, a big ribbon on the handlebar: « For your school report, Ilyan. Well done! » Ilyan jumped for joy and rang the bell: dring, dring!
  gift: {
    grade: 'rgba(255,235,200,0.04)',
    draw(c, t, d) {
      const tRe = at('gift', 'rentra', 0, 1.2), tRu = at('gift', 'ruban', 0, 4.4), tBu = at('gift', 'bulletin', 0, 6.4), tBr = at('gift', 'bravo', 0, 7.8), tSa = at('gift', 'sauta', 0, 10.0), tSo = at('gift', 'sonner', 0, 11.6),
        tD1 = at('gift', 'dring', 0, 12.6), tD2 = at('gift', 'dring', 1, 13.2);
      const w0 = tRe - 0.4, w1 = tRu + 0.2, L = 520, SB = salonBellS9();
      // Ilyan stands by the bike to ring it (his hand on the bell)
      const yI = SB.gy + 40, hI = ilyanH9(yI), rI = reachToS9(SB.bell[0], SB.bell[1] + 6, yI, hI, 1);
      shots(c, t, [
        [0, (cc, q) => { const dist = Math.min(1, Math.max(0, q - w0) / (w1 - w0)) * L, moving = q > w0 && q < w1, xp = PB9.x + L - dist;
          homeS7(cc, t, { sun: 0.15, z: lerp(0.95, 1.0, ease(seg(q, 0, tBu))), cx: 520, cy: 1270, items: salonItemsS9(cc, t, { papa: { x: xp, walk: moving ? stepOf(dist, hS1(SAL9.papa.y) * 1.03) : undefined, dist, bike: { bow: 1, bell: 1 } },
            ilyan: { dir: 1, lean: 0.04 * ramp(q, tRu, 0.6) }, hiba: { lean: 0.02 } }) }); }],
        [tBu - 0.3, (cc, q) => { const up = ramp(q, tSa - tBu - 0.2, 0.3) * (1 - ramp(q, tSo - tBu - 0.2, 0.3)), rk = ramp(q, tSo - tBu - 0.1, 0.4);
          homeS7(cc, t, { sun: 0.15, z: lerp(1.5, 1.58, ease(seg(q, 0, d - tBu))), cx: 700, cy: 1240, items: salonItemsS9(cc, t, { papa: { bike: { bow: 1, bell: 1, ring: Math.max(0, Math.sin((q - (tD1 - tBu)) * 9)) * ramp(q, tD1 - tBu - 0.1, 0.1) } },
            ilyan: { x: rI.x, y: yI, h: hI, dir: 1, hop: up, armUp: up * 0.85 + rI.armUp * rk, reach: rI.reach * rk }, hiba: false }),
            post: c2 => { dringS9(c2, SB.bell[0] - 120, SB.bell[1] - 140, seg(q, tD1 - tBu, tD1 - tBu + 0.8), 58); dringS9(c2, SB.bell[0] - 40, SB.bell[1] - 200, seg(q, tD2 - tBu, tD2 - tBu + 0.8), 58, 0.1); } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tBu - 0.4, 0.25)); quoteS4(c, 'UN SAMEDI, PAPA RENTRA', 'AVEC UN VÉLO ROUGE TOUT NEUF', a1, 260, 70, 62, ramp(t, tRe + 0.3, 0.3));
      const a2 = ramp(t, tBu - 0.3, 0.25) * (1 - ramp(t, tSa - 0.4, 0.25)); quoteS4(c, '« POUR TON BULLETIN, ILYAN.', 'BRAVO, MON GRAND ! »', a2, 260, 62, 84, ramp(t, tBr - 0.4, 0.3));
      const a3 = ramp(t, tSa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ILYAN SAUTA DE JOIE…', '« DRING, DRING ! »', a3, 260, 76, 92, ramp(t, tD1 - 0.4, 0.3));
    },
  },
  // 4. Hiba thought of her old blue bike, all scratched, creaking at every turn of the wheel. « What about me? I worked hard too! Why is it always him? » And she slammed her bedroom door
  jealous: {
    grade: 'rgba(230,215,235,0.05)',
    draw(c, t, d) {
      const tPe = at('jealous', 'pensa', 0, 0.8), tVi = at('jealous', 'vieux', 0, 1.6), tRa = at('jealous', 'raye', 0, 3.4), tGr = at('jealous', 'grince', 0, 4.2), tRo = at('jealous', 'roue', 0, 5.4),
        tM1 = at('jealous', 'moi', 0, 6.6), tTr = at('jealous', 'travaille', 0, 8.6), tPq = at('jealous', 'pourquoi', 0, 9.4), tTo = at('jealous', 'toujours', 0, 10.4), tCl = at('jealous', 'claqua', 0, 11.6);
      shots(c, t, [
        [0, (cc, q) => homeS7(cc, t, { sun: 0.2, z: lerp(1.9, 1.98, ease(seg(q, 0, tVi))), cx: 40, cy: 1190, dim: 0.15, items: salonItemsS9(cc, t, { hiba: { lean: -0.03 * ramp(q, tPe - 0.2, 0.6) } }) })],
        [tVi - 0.3, (cc, q) => { const sp = ramp(q, tGr - tVi - 0.3, 0.6), dist = Math.max(0, q - (tGr - tVi - 0.3)) * 22 * sp;
          stairsS6(cc, t, { z: lerp(1.9, 2.05, ease(seg(q, 0, tM1 - tVi))), cx: 740, cy: 1450, sun: 0.4, dim: 0.25, items: hallBikesS9(cc, t, { blue: { roll: dist / bikeR9(HH9), crank: 0.6 + dist / bikeR9(HH9) * 0.55 } }),
            post: c2 => { squeakS9(c2, 640, 1480, seg(q, tGr - tVi, tGr - tVi + 1.1), 34); squeakS9(c2, 800, 1450, seg(q, tRo - tVi, tRo - tVi + 1.1), 30); } }); }],
        [tM1 - 0.3, (cc, q) => homeS7(cc, t, { sun: 0.2, z: lerp(1.2, 1.26, ease(seg(q, 0, tCl - tM1))), cx: 380, cy: 1260,
          items: salonItemsS9(cc, t, { hiba: { reach: 0.35 + 0.15 * ramp(q, tPq - tM1 - 0.3, 0.4), talk: 1, lean: 0.03 }, ilyan: { lean: -0.04 * ramp(q, tTo - tM1, 0.5) }, papa: { bike: { bow: 1, bell: 1 } } }) })],
        [tCl - 0.3, (cc, q) => { const ql = q - (tCl - (tCl - 0.3)), op = q < 0.3 ? 0.7 : 0.7 * (1 - ease(seg(q, 0.3, 0.42)));
          homeS7(cc, t, { sun: 0.2, z: 2.1, cx: -250, cy: 1160, door: op, doorLight: 0, shake: q > 0.42 && q < 0.8 ? 1 - seg(q, 0.42, 0.8) : 0,
            post: c2 => bamS1(c2, -10, 1110, seg(q, 0.42, 0.75) > 0 && seg(q, 0.42, 0.75) < 1 ? 1 - seg(q, 0.42, 0.75) : 0) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tM1 - 0.4, 0.25)); quoteS4(c, 'HIBA, ELLE, PENSA', 'À SON VIEUX VÉLO BLEU', a1, 260, 80, 80, ramp(t, tVi - 0.4, 0.3));
      const a2 = ramp(t, tM1 - 0.3, 0.25) * (1 - ramp(t, tCl - 0.4, 0.25)); quoteS4(c, '« ET MOI ? MOI AUSSI,', 'J\'AI BIEN TRAVAILLÉ ! »', a2, 260, 76, 80, ramp(t, tTr - 0.6, 0.3));
      bigWord27(c, '« POURQUOI C\'EST TOUJOURS LUI ? »', 480, a2 * ramp(t, tPq - 0.3, 0.3), 54, '#ffb08a');
      const a3 = ramp(t, tCl - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET ELLE CLAQUA LA PORTE', 'DE SA CHAMBRE', a3, 260, 70, 80, ramp(t, tCl, 0.3));
    },
  },
  // 5. in the evening, sitting on the steps of the building, she watched him ride round the street. Dring, dring… At every ring, her heart tightened. Deep down, she wished this bike was not his
  evening: {
    grade: 'rgba(220,200,235,0.06)',
    draw(c, t, d) {
      const tSo = at('evening', 'soir', 0, 0.4), tMa = at('evening', 'marches', 0, 1.8), tRe = at('evening', 'regardait', 0, 3.4), tD1 = at('evening', 'dring', 0, 5.8), tD2 = at('evening', 'dring', 1, 6.4),
        tCo = at('evening', 'coup', 0, 7.4), tSe = at('evening', 'serrait', 0, 9.6), tFo = at('evening', 'fond', 0, 10.6), tVo = at('evening', 'voulu', 0, 11.8), tLu = at('evening', 'lui', 0, 13.6);
      const NT = 0.55;
      shots(c, t, [
        [0, (cc, q) => { const x1 = rideX9(-500, 430, q), x2 = rideX9(2300, -430, q - 4.4);
          streetS3(cc, t, { night: NT, z: lerp(0.86, 0.9, ease(seg(q, 0, tD1))), cx: 920, cy: 1320, items: push => { stepItemS9(cc, t)(push);
            const L = []; if (x1 < 2400) L.push({ who: 'ilyan', x: x1, gy: 1760, dir: 1, dist: x1 + 500, bike: { bell: 1 } }); if (q > 4.4) L.push({ who: 'ilyan', x: x2, gy: 1880, dir: -1, dist: 2300 - x2, bike: { bell: 1 } }); streetRidersS9(cc, t, L)(push); } }); }],
        [tD1 - 0.3, (cc, q) => { const x = rideX9(2100, -520, q);
          streetS3(cc, t, { night: NT, z: lerp(1.4, 1.46, ease(seg(q, 0, tFo - tD1))), cx: 1330, cy: 1250, dim: 0.2, items: push => { stepItemS9(cc, t, { hiba: { lean: -0.04 * ramp(q, tSe - tD1 - 0.5, 0.8) } })(push);
            streetRidersS9(cc, t, [{ who: 'ilyan', x, gy: 1900, dir: -1, dist: 2100 - x, bike: { bell: 1, ring: Math.max(0, Math.sin(q * 9)) * (q < 1.8 ? 1 : 0) } }])(push); },
            post: c2 => { dringS9(c2, 1560, 1050, seg(q, 0.3, 1.1), 56); dringS9(c2, 1180, 980, seg(q, tD2 - tD1 + 0.3, tD2 - tD1 + 1.1), 56, 0.1); } }); }],
        [tFo - 0.3, (cc, q) => { const x = rideX9(700, 420, q);
          streetS3(cc, t, { night: NT + 0.1, z: lerp(1.15, 1.2, ease(seg(q, 0, d - tFo))), cx: 1180, cy: 1300, dim: 0.35, items: push => { stepItemS9(cc, t, { hiba: { dir: turnDir(q, tVo - tFo - 0.2, 1, -1, 0.6), lean: -0.04 } })(push);
            streetRidersS9(cc, t, [{ who: 'ilyan', x, gy: 1800, dir: 1, dist: x - 700, bike: { bell: 1, bellGlow: 0.4 } }])(push); } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tD1 - 0.4, 0.25)); quoteS4(c, 'LE SOIR, SUR LES MARCHES,', 'ELLE LE REGARDAIT TOURNER', a1, 260, 66, 66, ramp(t, tRe - 0.4, 0.3));
      const a2 = ramp(t, tD1 - 0.3, 0.25) * (1 - ramp(t, tFo - 0.4, 0.25)); quoteS4(c, 'À CHAQUE COUP DE SONNETTE…', 'SON CŒUR SE SERRAIT', a2, 260, 62, 84, ramp(t, tSe - 0.8, 0.3));
      const a3 = ramp(t, tFo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'AU FOND D\'ELLE, ELLE AURAIT VOULU', 'QUE CE VÉLO NE SOIT PAS À LUI', a3, 260, 52, 60, ramp(t, tVo - 0.2, 0.3));
    },
  },
  // 6. the next morning, going down into the hall, Hiba stopped dead. On the handlebar of her old blue bike shone… the small golden bell. With a folded paper: « For Hiba. »
  morning: {
    grade: 'rgba(255,238,205,0.05)',
    draw(c, t, d) {
      const tLe = at('morning', 'lendemain', 0, 0.4), tHa = at('morning', 'hall', 0, 2.6), tNe = at('morning', 'net', 0, 3.8), tGu = at('morning', 'guidon', 0, 4.8), tBr = at('morning', 'brillait', 0, 6.6),
        tSo = at('morning', 'sonnette', 0, 7.8), tPa = at('morning', 'papier', 0, 9.2), tPo = at('morning', 'pour', 0, 10.4);
      const w1 = tNe + 0.1, L = 600;
      shots(c, t, [
        [0, (cc, q) => { const dist = Math.min(1, q / w1) * L, moving = q < w1, x = POS9.hiba.x - L + dist;
          stairsS6(cc, t, { z: lerp(1.35, 1.4, ease(seg(q, 0, tGu))), cx: lerp(700, 860, ease(seg(q, 0, w1))), cy: 1480, sun: 1, items: heroItemsS9(cc, t, { ilyan: false, blue: { bellGlow: 0.3 },
            hiba: { x, dir: turnDir(q, w1 - 0.1, 1, -1, 0.5), walk: moving ? stepOf(dist, HH9 * 0.82) : undefined, lean: q > w1 ? 0.05 * ramp(q, w1 - 0.1, 0.3) : 0 } }) }); }],
        [tGu - 0.3, (cc, q) => stairsS6(cc, t, { z: lerp(2.25, 2.4, ease(seg(q, 0, tSo - tGu))), cx: 860, cy: 1530, sun: 1, items: heroItemsS9(cc, t, { ilyan: false, blue: { bellGlow: 0.3 + 0.7 * ramp(q, tBr - tGu - 0.2, 0.6) }, hiba: { lean: -0.05 } }) })],
        [tSo - 0.3, (cc, q) => barCloseS9(cc, t, { bg: 'hall', col: BLUE9, worn: 1, bell: 1, glow: 1, note: ramp(q, tPa - tSo - 0.4, 0.5), z: lerp(1.0, 1.14, ease(seg(q, 0, d - tSo))), cy: lerp(1080, 1180, ease(seg(q, tPa - tSo - 0.4, 1.2))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tGu - 0.4, 0.25)); quoteS4(c, 'LE LENDEMAIN MATIN,', 'HIBA S\'ARRÊTA NET', a1, 260, 76, 84, ramp(t, tNe - 0.6, 0.3));
      const a2 = ramp(t, tGu - 0.3, 0.25) * (1 - ramp(t, tPa - 0.4, 0.25)); quoteS4(c, 'SUR SON VIEUX VÉLO BLEU…', 'LA SONNETTE DORÉE', a2, 260, 70, 86, ramp(t, tSo - 0.5, 0.3));
      const a3 = ramp(t, tPa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'AVEC UN PAPIER PLIÉ :', '« POUR HIBA »', a3, 260, 72, 96, ramp(t, tPo - 0.4, 0.3));
    },
  },
  // 7. PEAK — Ilyan was behind her, a screwdriver in his hand: « I took it off mine. You were sad… and I prefer it when you're happy. » Hiba knelt and held him tight: « Sorry, Ilyan. Today, the biggest one is you. »
  peak: {
    grade: 'rgba(255,228,195,0.07)',
    draw(c, t, d) {
      const tDe = at('peak', 'derriere', 0, 1.0), tTo = at('peak', 'tournevis', 0, 1.8), tEn = at('peak', 'enlevee', 0, 4.0), tTr = at('peak', 'triste', 0, 6.0), tCo = at('peak', 'contente', 0, 8.6),
        tAg = at('peak', 'agenouilla', 0, 9.8), tSe = at('peak', 'serra', 0, 10.8), tPd = at('peak', 'pardon', 0, 12.0), tGr = at('peak', 'grand', 0, 14.4), tTi = at('peak', 'toi', 0, 15.2);
      const HX = 1040; // where they hug
      shots(c, t, [
        [0, (cc, q) => stairsS6(cc, t, { z: lerp(1.55, 1.62, ease(seg(q, 0, tEn))), cx: 920, cy: 1480, sun: 1, items: heroItemsS9(cc, t, { blue: { bellGlow: 0.6 },
          hiba: { dir: turnDir(q, tDe - 0.3, -1, 1, 0.5), lean: 0.02 }, ilyan: { screw: 1, armUp: 0.25 * ramp(q, tTo - 0.3, 0.4), lean: -0.03 } }) })],
        [tEn - 0.3, (cc, q) => stairsS6(cc, t, { z: lerp(2.3, 2.4, ease(seg(q, 0, tAg - tEn))), cx: 1060, cy: 1500, sun: 1, items: heroItemsS9(cc, t, { blue: { bellGlow: 0.6 },
          hiba: { dir: 1, lean: -0.03 * ramp(q, tTr - tEn, 0.6) }, ilyan: { screw: 1, reach: 0.25 + 0.1 * Math.max(0, Math.sin(q * 6)), lean: -0.02 } }) })],
        [tAg - 0.3, (cc, q) => { const k = ramp(q, 0.1, 1.0);
          stairsS6(cc, t, { z: lerp(2.3, 2.45, ease(seg(q, 0, d - tAg))), cx: 1050, cy: 1520, sun: 1, items: push => { hallBikesS9(cc, t, { blue: { bell: 1, bellGlow: 0.6, note: 1 } })(push);
            push(HY9 + 5, () => hugS9(cc, t, HX, HY9 + 5, k, { h: HH9, hi: HI9, screw: 1, glow: ramp(q, tPd - tAg - 0.3, 0.8) })); } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tEn - 0.4, 0.25)); quoteS4(c, 'ILYAN ÉTAIT DERRIÈRE ELLE,', 'UN TOURNEVIS À LA MAIN', a1, 260, 66, 74, ramp(t, tTo - 0.6, 0.3));
      const a2 = ramp(t, tEn - 0.3, 0.25) * (1 - ramp(t, tAg - 0.4, 0.25)); quoteS4(c, '« JE L\'AI ENLEVÉE DU MIEN… »', 'JE PRÉFÈRE QUAND T\'ES CONTENTE', a2, 260, 62, 58, ramp(t, tTr + 0.2, 0.3));
      const a3 = ramp(t, tAg - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« PARDON, ILYAN.', 'LE PLUS GRAND, C\'EST TOI »', a3 * ramp(t, tPd - 0.5, 0.3), 260, 80, 74, ramp(t, tGr - 0.8, 0.3));
    },
  },
  // 8. that evening, they rode side by side to the end of the street. And it was Hiba who rang… for both of them
  ride: {
    grade: 'rgba(255,215,185,0.06)',
    draw(c, t, d) {
      const tCo = at('ride', 'cote', 0, 1.6), tBo = at('ride', 'bout', 0, 2.6), tHi = at('ride', 'hiba', 0, 4.2), tSo = at('ride', 'sonnait', 0, 4.8), tDe = at('ride', 'deux', 0, 6.0);
      const V = 300;
      shots(c, t, [
        [0, (cc, q) => { const xh = rideX9(-200, V, q), xi = xh + 420;
          streetS3(cc, t, { night: 0.45, z: 0.74, cx: xh + 200, cy: 1330, items: streetRidersS9(cc, t, [{ who: 'ilyan', x: xi, gy: 1680, dir: 1, dist: xi }, { who: 'hiba', x: xh, gy: 1800, dir: 1, dist: xh + 999, bike: { bell: 1, bellGlow: 0.4 } }]) }); }],
        [tSo - 0.3, (cc, q) => { const r = Math.max(0, Math.sin((q - 0.3) * 10)) * (q > 0.3 ? 1 : 0);
          barCloseS9(cc, t, { bg: 'street', col: BLUE9, worn: 1, bell: 1, glow: 0.7, hand: ramp(q, 0, 0.4), ring: r, dring: seg(q, 0.35, 1.15) > 0 ? seg(q, 0.35, 1.15) : 0, z: lerp(1.2, 1.26, seg(q, 0, d - tSo)), cx: 760,
            post: c2 => dringS9(c2, 560, 760, seg(q, tDe - tSo + 0.1, tDe - tSo + 0.9), 80, 0.1) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tSo - 0.4, 0.25)); quoteS4(c, 'CE SOIR-LÀ, CÔTE À CÔTE,', 'JUSQU\'AU BOUT DE LA RUE', a1, 260, 70, 70, ramp(t, tBo - 0.5, 0.3));
      const a2 = ramp(t, tSo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET C\'EST HIBA QUI SONNAIT…', 'POUR DEUX', a2, 260, 66, 100, ramp(t, tDe - 0.5, 0.3));
    },
  },
  // 9. the question to the viewer; the Qur'an: « Do not covet what Allah has given some of you over others… and ask Allah of His bounty » (An-Nisa 32)
  question: {
    grade: 'rgba(255,225,190,0.07)',
    draw(c, t, d) {
      const tJa = at('question', 'jaloux', 0, 1.8), tAv = at('question', 'avait', 0, 3.6), tCo = at('question', 'coran', 0, 4.8), tCv = at('question', 'convoitez', 0, 5.6), tAu = at('question', 'autres', 0, 9.0), tDe = at('question', 'demandez', 0, 10.0), tGr = at('question', 'grace', 0, 11.4);
      shots(c, t, [
        [0, (cc, q) => { const xh = rideX9(1300, 140, q), xi = xh + 420;
          streetS3(cc, t, { night: 0.5, z: 0.8, cx: xh + 200, cy: 1330, dim: 0.25, items: streetRidersS9(cc, t, [{ who: 'ilyan', x: xi, gy: 1680, dir: 1, dist: xi }, { who: 'hiba', x: xh, gy: 1800, dir: 1, dist: xh + 999, bike: { bell: 1, bellGlow: 0.3 } }]) }); }],
        [tCo - 0.3, (cc, q) => heroS9(cc, t, { z: lerp(1.5, 1.56, ease(seg(q, 0, d - tCo))), cy: 1455, dim: 0.35, g: { ilyan: { screw: 0 } } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShadeS4(c, a1); bigWord27(c, 'ET TOI…', 280, a1, 76); bigWord27(c, 'TU AS DÉJÀ ÉTÉ JALOUX', 380, a1 * ramp(t, tJa - 0.5, 0.3), 64, '#f6c453');
      bigWord27(c, 'DE CE QU\'UN AUTRE AVAIT ?', 465, a1 * ramp(t, tAv - 0.7, 0.3), 58, '#f6c453'); caption(c, 'ta réponse en commentaire', 545, a1 * ramp(t, tAv + 0.2, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2); arabic(c, 'ولا تتمنوا ما فضل الله به بعضكم على بعض', 215, a2, 50);
      arabic(c, 'واسألوا الله من فضله', 300, a2 * ramp(t, tDe - 0.8, 0.3), 56);
      bigWord27(c, '« NE CONVOITEZ PAS CE QU\'ALLAH A ATTRIBUÉ', 390, a2 * ramp(t, tCv - 0.6, 0.3), 38); bigWord27(c, 'AUX UNS PLUS QU\'AUX AUTRES… »', 450, a2 * ramp(t, tCv + 0.6, 0.3), 46, '#f6c453');
      bigWord27(c, '« DEMANDEZ À ALLAH DE SA GRÂCE »', 530, a2 * ramp(t, tDe - 0.5, 0.3), 52, '#f6c453'); caption(c, 'An-Nisa, verset 32', 600, a2, 30);
    },
  },
  // 10. the lesson: look at the one below you, not the one above you, so as not to belittle Allah's blessings on you (Sahih Muslim 2963); before envying someone, count what Allah has already given you
  lesson: {
    grade: 'rgba(255,225,190,0.07)',
    draw(c, t, d) {
      const tPr = at('lesson', 'prophete', 0, 0.4), tRe = at('lesson', 'regardez', 0, 3.4), tDs = at('lesson', 'dessous', 0, 5.0), tAu = at('lesson', 'dessus', 0, 7.6), tMe = at('lesson', 'mepriser', 0, 10.0),
        tAl = at('lesson', 'alors', 0, 13.4), tEn = at('lesson', 'envier', 0, 14.4), tCp = at('lesson', 'compte', 0, 15.6), tDo = at('lesson', 'donne', 0, 18.0);
      shots(c, t, [
        [0, (cc, q) => stairsS6(cc, t, { z: lerp(1.6, 1.52, ease(seg(q, 0, tAl))), cx: 880, cy: 1470, sun: 1, dim: 0.15, items: push => { hallBikesS9(cc, t, { blue: { bell: 1, bellGlow: 0.5, note: 1 } })(push);
          push(HY9 + 5, () => hugS9(cc, t, 1040, HY9 + 5, 1, { h: HH9, hi: HI9, glow: 0.4 })); } })],
        [tAl - 0.3, (cc, q) => barCloseS9(cc, t, { bg: 'hall', col: BLUE9, worn: 1, bell: 1, glow: 0.5 + 0.5 * ramp(q, tCp - tAl - 0.3, 0.6), note: 1, z: lerp(1.04, 1.12, ease(seg(q, 0, d - tAl))), dim: 0.25 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tAl - 0.4, 0.25)); topShadeS4(c, a1);
      bigWord27(c, 'LE PROPHÈTE A DIT :', 270, a1, 64); caption(c, 'paix et bénédictions sur lui — Sahih Muslim 2963', 330, a1, 26);
      arabic(c, 'انظروا إلى من أسفل منكم', 420, a1 * ramp(t, tRe - 0.4, 0.3), 64); bigWord27(c, '« REGARDEZ CELUI QUI EST EN DESSOUS', 505, a1 * ramp(t, tRe - 0.2, 0.3), 42, '#f6c453');
      bigWord27(c, 'DE VOUS, ET NON CELUI AU-DESSUS »', 570, a1 * ramp(t, tAu - 0.6, 0.3), 46, '#f6c453');
      const a2 = ramp(t, tAl - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2);
      bigWord27(c, 'AVANT D\'ENVIER', 280, a2 * ramp(t, tEn - 0.6, 0.3), 76); bigWord27(c, 'QUELQU\'UN…', 380, a2 * ramp(t, tEn - 0.3, 0.3), 70); bigWord27(c, 'COMPTE CE QU\'ALLAH', 490, a2 * ramp(t, tCp - 0.5, 0.3), 66, '#f6c453'); bigWord27(c, 'T\'A DÉJÀ DONNÉ', 575, a2 * ramp(t, tCp + 0.4, 0.3), 66, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      heroS9(c, 60 + t, { z: lerp(1.8, 1.75, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaTextS1(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) heroS9(c, 60 + t + 7, { z: 1.75 }); else heroS9(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaTextS1(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTextsS9(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      heroS9(c, 3, { z: 1.75, cx: 900, cy: 1510 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS9(c, 1);
      textS(c, 'ELLE ÉTAIT JALOUSE DU VÉLO DE SON FRÈRE…', 250, 1, '700 44px Lora', 44, '#fff6e0', 24);
      textGlow(c, 'ET C\'EST LUI QUI LUI A FAIT UN CADEAU', W / 2, 360, '700 52px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et cette petite sonnette dorée…', W / 2, 455, 'italic 500 48px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'ولا تتمنوا ما فضل الله به بعضكم على بعض', 1660, 1, 54);
      textGlow(c, 'An-Nisa, verset 32', W / 2, 1790, 'italic 500 50px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
window.NO_INTRO_FADE = true;
