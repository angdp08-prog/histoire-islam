
// ---------- episode 54 scenes
const DAWN54 = { sky: 'dawn', to: 'gold', k: 0.25, sun: { x: 870, y: 1004, a: 0.8 }, haze: '#f0c8b0' };
const NIGHT54 = { sky: 'night', night: 1, moon: { x: 820, y: 560, r: 34 }, haze: '#2a3050' };
const MORN54 = { sky: 'day', to: 'gold', k: 0.25, sun: { x: 900, y: 700, a: 0.55 }, haze: '#f0dcc4' };
const GREY54 = { sky: 'dawn', to: 'night', k: 0.35, haze: '#9a98a8' };
const BVD54 = { sky: 'dawn', to: 'gold', kk: 0.3, far: 'sinai' };                                  // looking east along the path, sunrise at its end
const BVB54 = { sky: 'day', to: 'gold', kk: 0.35, far: 'egypt', sun: { x: 540, y: 900, a: 0 }, seaTop: '#8aa8b8', lightCol: '#fff4dc' }; // looking back west from the far shore
// the column walking into the parted sea (away from us, toward the sun); d = distance walked (u grows)
function walkers54(T, d, o = {}) { const L = [];
  for (let i = 0; i < 20; i++) { const u = 0.13 + i * 0.042 + d, f = ((i * 37) % 11) / 11 * 1.3 - 0.65; if (u > 0.95) continue;
    L.push({ u, f, who: NX54(ISR54[i % ISR54.length], { lantern: i % 6 === 2 }), walk: u * 140 + i * 0.4, o: { child: i % 7 === 3 }, light: 0.85 }); }
  if (o.musa !== false) { const u = 0.1 + d + (o.musaAhead || 0.86); if (u < 0.95) L.push({ u, f: -0.15, who: MUSA54, walk: u * 140, staff: true, o: { armUp: 0.6 }, staffAng: 0.1, light: 1 }); }
  return L; }
// the last of the column coming out of the corridor toward us (seen from the far shore); d grows -> u shrinks
function comers54(T, d) { const L = []; for (let i = 0; i < 8; i++) { const u = 0.2 + i * 0.07 - d; if (u < 0.115 || u > 0.95) continue;
  L.push({ u, f: ((i * 29) % 9) / 9 * 1.2 - 0.6, who: ISR54[(i + 3) % ISR54.length], dir: i % 2 ? 1 : -1, walk: (1 - u) * 140 + i * 0.3, o: { child: i === 4 }, light: 0.9 }); } return L; }
// chariots inside the corridor rushing toward us (seen from the far shore)
function chariotsIn54(T, d, o = {}) { const L = []; [[0.36, 0.0, 'P'], [0.48, -0.55, 0], [0.5, 0.6, 1], [0.62, -0.15, 2], [0.72, 0.45, 0], [0.8, -0.5, 1], [0.88, 0.1, 2]].forEach(([u0, f, w], i) => {
  const u = u0 - d; if (u < 0.13 || u > 0.95) return; const dr = f < 0 ? 1 : -1;
  L.push({ u, f, chariot: w === 'P' ? { rider: PHAR54, nemes: true, riderO: { reach: 0.55 }, dist: 300 * d + T * 10, dir: dr, col: '#8a5a34', rear: o.rear || 0 } : { rider: CHSOLD54[w], dist: 300 * d + T * 10 + i * 40, dir: dr, col: ['#3a2418', '#5a3a24', '#2a1c14'][w], rear: o.rear || 0 } }); });
  return L; }
// Moussa on the near beach of the path view (striking: raise / hit), and people standing behind him
function beachPeople54(push, T, o = {}) { const fear = o.fear || 0, joy = o.joy || 0;
  [[120, 1700, 0, 1], [880, 1690, 3, -1], [980, 1780, 5, -1], [40, 1820, 9, 1], [760, 1820, 2, -1], [190, 1600, 8, 1], [900, 1590, 6, -1]].forEach(([x, y, f, d], i) => {
    if (o.only && !o.only(i)) return;
    push(y, cc => fig(cc, ISR54[f], { x, y, h: 230 + (y - 1530) * 1.15, dir: d, t: T + i * 1.4, light: 0.95, wind: 0.5, ink: 0.7, child: f === 8, armUp: (i % 2 ? 0.5 : 0.3) * fear + joy * (0.7 + 0.2 * Math.sin(T * 4 + i)), dua: o.dua && i % 2 === 0 })); }); }

function quote54(c, l1, l2, a, y, s1, s2, k2) { if (a <= 0) return; topShade(c, a * 2.0); quote42(c, l1, l2, a, y, s1, s2, k2); }
// the army charging (rows of chariots in depth, only those on screen are drawn)
function charge54(cc, T, dist, o = {}) { [[1450, 0.24], [1500, 0.32], [1560, 0.42], [1630, 0.54]].forEach(([y, s], r) => { const sp = 640 * s;
  for (let i = -14; i < 4; i++) { const x = i * sp + dist * (1 + r * 0.05) + r * 157; if (x < -400 || x > 1500) continue;
    chariot54(cc, x, y, s, T, { rider: CHSOLD54[(i + r + 30) % 3], dist: dist * (1 + r * 0.05) + i * 37, dir: 1, col: ['#3a2418', '#5a3a24', '#2a1c14'][(i + 30) % 3], light: 0.92, dust: 0.5, ink: 0.5 }); } });
  if (o.big) chariot54(cc, -300 + dist * 1.1, 1700, 0.8, T, { rider: PHAR54, nemes: true, dist: dist * 1.1, dir: 1, col: '#8a5a34', dust: 0.9, light: 1 }); }
const SCENES = {
  // 1. HOOK — the sea closed over Pharaoh… and at his last breath he said: « I believe! » (Yunus 90)
  hook: {
    grade: 'rgba(200,220,240,0.04)',
    draw(c, t, d) {
      const tPh = at('hook', 'pharaon', 0, 2.0), tDe = at('hook', 'dernier', 0, 3.7), tCr = at('hook', 'crois', 0, 6.3), tJe = at('hook', 'je', 0, 6.0);
      const crash = 0.25 * ramp(t, tDe - 0.3, 1.5), arm = ramp(t, tJe - 0.4, 0.5);
      shots(c, t, [
        [0, (cc, q) => hero54(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, tPh))), cy: 980 })],
        [tPh - 0.25, (cc, q) => hero54(cc, t, { crash, z: lerp(1.75, 1.85, ease(seg(q, 0, tJe - tPh))), cx: 590, cy: 1170 })],
        [tJe - 0.3, (cc, q) => hero54(cc, t, { crash: crash + 0.15 * ramp(t, tCr, 1.2), arm, z: lerp(2.35, 2.5, ease(seg(q, 0, d - tJe))), cx: 560, cy: 1150 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts54(c, 1 - seg(t, d - 0.35, d));
      arabic(c, 'آمنت', 470, ramp(t, tJe - 0.2, 0.3) * (1 - seg(t, d - 0.35, d)), 110);
      caption(c, 'sourate Yunus, verset 90', 555, ramp(t, tCr, 0.3) * (1 - seg(t, d - 0.35, d)), 32);
    },
  },
  // 2. sura Yunus; the open loop: what Allah decided next for his body… nobody expected it (promise: the cuirass on the sand, blurred)
  promise: {
    grade: 'rgba(220,215,240,0.04)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.7), tYu = at('promise', 'yunus', 0, 2.8), tDe = at('promise', 'decide', 0, 4.7), tCp = at('promise', 'corps', 0, 6.2), tPe = at('promise', 'personne', 0, 7.0);
      shots(c, t, [
        [0, (cc, q) => beachView54(cc, t, NX54(BVB54, { k: 0, u0: 0.11, sky: 'dawn', to: 'gold', kk: 0.5, z: lerp(1.0, 1.06, ease(seg(q, 0, tDe))), cy: 1000, items: push => beachPeople54(push, t, { only: i => i < 4 }) }))],
        [tDe - 0.3, (cc, q) => bodyClose54(cc, t, { blur: 16, z: lerp(1.0, 1.08, ease(seg(q, 0, d - tDe))), glint: 0.6 * ramp(t, tCp - 0.3, 0.6), dark: 0.15 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = fade54(t, 0.05, tDe, d); topShade(c, a0 * 1.4); seriesTagS54(c, a0); arabic(c, 'يونس', 250, a0, 130);
      bigWord27(c, 'SOURATE YUNUS', 400, a0 * ramp(t, tYu - 0.5, 0.3), 80, '#f6c453'); caption(c, 'une histoire du Coran', 470, a0 * ramp(t, tCo - 0.3, 0.3), 34);
      const a1 = fade54(t, tDe - 0.3, null, d); topShade(c, a1 * 1.5); seriesTagS54(c, a1); bigWord27(c, 'ET SON CORPS ?', 270, a1 * ramp(t, tCp - 0.5, 0.3), 92, '#f6c453');
      caption(c, 'personne ne s\'y attendait…', 360, a1 * ramp(t, tPe - 0.3, 0.3), 36);
    },
  },
  // 3. Allah revealed to Moussa: « Set out by night with My servants: you will be pursued » (Ash-Shu'ara 52); in the dark, a whole people left Egypt
  night: {
    grade: 'rgba(190,200,255,0.04)',
    draw(c, t, d) {
      const tRe = at('night', 'revela', 0, 0.6), tPa = at('night', 'pars', 0, 2.1), tNu = at('night', 'nuit', 0, 2.8), tPo = at('night', 'poursuivis', 0, 5.6), tAl = at('night', 'alors', 0, 7.2), tNo = at('night', 'noir', 0, 8.3), tPe = at('night', 'peuple', 0, 9.4), tEg = at('night', 'egypte', 0, 10.3);
      const wd = Math.max(0, t - tAl + 0.4) * 60;
      const palace = cc => palace42(cc, -160, HZ30 + 6, 0.22, t, { lamp: 1, dim: 0.75 });
      const col = (cc, dist, L) => { palace(cc); [[0, 0, 'M'], [-170, 30, 0], [-300, -20, 9], [-420, 40, 2], [-540, 0, 8], [-660, 30, 5], [-790, -10, 3], [-900, 26, 1], [-1020, 0, 6], [-1140, 30, 4], [-1260, -10, 7]].forEach(([dx, dy, f], i) => {
        const x = 520 + dx + dist, y = pgY30(x) + 20 + dy, h = 240 + (y - 1600) * 1.4;
        if (f === 'M') fig(cc, MUSA54, { x, y, h, dir: 1, t: t + 7, light: 1, wind: 0.4, staff: true, walk: dist > 0 ? stepOf(dist, h) : null });
        else fig(cc, ISR54[f], { x, y, h, dir: 1, t: t + i, light: L, wind: 0.4, ink: 0.6, walk: dist > 0 ? stepOf(dist, h) + i * 0.17 : null, child: f === 8, lantern: i % 3 === 1 }); }); };
      shots(c, t, [
        [0, (cc, q) => plain30(cc, t, { sky: 'night', night: 1, stars: 1, z: lerp(1.45, 1.5, ease(seg(q, 0, tPo))), cx: 560, cy: 1380, walkers: cc2 => { palace(cc2); fig(cc2, MUSA54, { x: 560, y: pgY30(560) + 20, h: 260, dir: 1, t: t + 7, light: 1, wind: 0.4, staff: true }); },
          after: c2 => lightFromAbove(c2, t, 560, 0.35 * ramp(t, tRe - 0.2, 0.8), 260) })],
        [tPo - 0.3, (cc, q) => plain30(cc, t, { sky: 'night', night: 1, stars: 1, z: lerp(1.1, 1.14, ease(seg(q, 0, tAl - tPo))), cx: 420, cy: 1260, walkers: cc2 => { palace42(cc2, 330, HZ30 + 40, 0.5, t, { lamp: 1, dim: 0.75 }); for (let i = 0; i < 12; i++) { const x = 470 + i * 46 + (t - tPo) * 30, y = HZ30 + 70 + (i % 3) * 10; fig(cc2, i === 11 ? MUSA54 : ISR54[i % 10], { x, y, h: 80, dir: 1, t: t + i, light: 0.7, ink: 0.4, walk: stepOf((t - tPo + 1) * 30, 80) + i * 0.3, lantern: i % 3 === 1 }); } } })],
        [tAl - 0.3, (cc, q) => plain30(cc, t, { sky: 'night', night: 1, stars: 1, z: lerp(1.5, 1.55, ease(seg(q, 0, tPe - tAl))), cx: 380 + wd * 0.9, cy: 1420, walkers: cc2 => col(cc2, wd, 0.75) })],
        [tPe - 0.3, (cc, q) => plain30(cc, t, { sky: 'night', night: 1, stars: 1, z: lerp(1.05, 1.0, ease(seg(q, 0, d - tPe))), cx: 300 + wd * 0.5, cy: 1300, walkers: cc2 => col(cc2, wd, 0.75) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade54(t, 0.1, tPo, d); topShade(c, a1 * 1.6); arabic(c, 'أن أسر بعبادي إنكم متبعون', 250, a1 * ramp(t, tPa - 0.4, 0.3), 70);
      bigWord27(c, '« PARS DE NUIT »', 370, a1 * ramp(t, tNu - 0.5, 0.3), 80, '#f6c453'); caption(c, 'Ash-Shu\'ara, verset 52', 440, a1 * ramp(t, tNu, 0.3), 30);
      const a2 = fade54(t, tPo - 0.3, tAl, d); quote42(c, 'VOUS SEREZ', 'POURSUIVIS', a2, 260, 76, 96, 1);
      const a3 = fade54(t, tAl - 0.3, tPe, d); quote42(c, 'DANS LE NOIR…', null, a3, 270, 86, 0, 0);
      const a4 = fade54(t, tPe - 0.3, null, d); quote42(c, 'TOUT UN PEUPLE', 'QUITTE L\'ÉGYPTE', a4, 260, 76, 80, ramp(t, tEg - 0.5, 0.3));
    },
  },
  // 4. Pharaoh gathered his soldiers from all the cities: « these are but a small band! » (Ash-Shu'ara 53-54); at sunrise his army overtook them (60)
  army: {
    grade: 'rgba(250,220,190,0.05)',
    draw(c, t, d) {
      const tRa = at('army', 'rassembla', 0, 0.8), tVi = at('army', 'villes', 0, 3.1), tCe = at('army', 'ce', 0, 4.0), tPe = at('army', 'petite', 0, 5.2), tLe = at('army', 'lever', 0, 7.4), tSo = at('army', 'soleil', 0, 7.9), tAr = at('army', 'armee', 0, 8.9), tRt = at('army', 'rattrapa', 0, 9.5);
      const chx = Math.max(0, t - tVi + 0.4) * 300, cdx = Math.max(0, t - tLe + 0.4) * 420;
      const charge = (cc, dist, big, sun) => { const rows = [[-900, 1500, 0.3], [-500, 1520, 0.34], [-1300, 1530, 0.36], [-200, 1560, 0.42], [-700, 1580, 0.46], [-1100, 1610, 0.52]];
        rows.forEach(([x0, y, s], i) => chariot54(cc, x0 + dist * (1 + i * 0.04), y, s, t, { rider: CHSOLD54[i % 3], dist: dist * (1 + i * 0.04) + i * 50, dir: 1, col: ['#3a2418', '#5a3a24', '#2a1c14'][i % 3], light: sun ? 0.85 : 0.95, dust: 0.6, ink: 0.5 }));
        if (big) chariot54(cc, -300 + dist * 1.1, 1690, 0.8, t, { rider: PHAR54, nemes: true, dist: dist * 1.1, dir: 1, col: '#8a5a34', dust: 0.9, light: 1 }); };
      shots(c, t, [
        [0, (cc, q) => hall39(cc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, tVi))), cx: 640, cy: 1240, phStand: true, point: ramp(t, tRa - 0.3, 0.5) })],
        [tVi - 0.3, (cc, q) => plain30(cc, t, { sky: 'dawn', to: 'night', k: 0.3, z: lerp(1.2, 1.25, ease(seg(q, 0, tCe - tVi))), cx: 500, cy: 1350, walkers: cc2 => charge54(cc2, t, chx + 300) })],
        [tCe - 0.3, (cc, q) => hall39(cc, t, { z: lerp(1.8, 1.9, ease(seg(q, 0, tLe - tCe))), cx: 700, cy: 1250, phStand: true, point: 0.4 + 0.5 * ramp(t, tPe - 0.3, 0.4) })],
        [tLe - 0.3, (cc, q) => plain30(cc, t, { sky: 'dawn', to: 'gold', k: 0.4, sunA: 0.9 * ramp(t, tLe - 0.3, 1.2), sunX: 900, sunY: lerp(1260, 1150, seg(t, tLe - 0.3, d)), sunR: 70, z: lerp(1.25, 1.3, ease(seg(q, 0, d - tLe))), cx: 520 + cdx * 0.6, cy: 1420, walkers: cc2 => charge54(cc2, t, cdx + 500, { big: true }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade54(t, 0.05, tVi, d); quote54(c, 'PHARAON', 'RASSEMBLE SES SOLDATS', a1, 260, 92, 64, ramp(t, tRa - 0.3, 0.3));
      const a2 = fade54(t, tVi - 0.3, tCe, d); quote54(c, 'DE TOUTES', 'LES VILLES', a2, 260, 76, 86, 1); caption(c, 'Ash-Shu\'ara, verset 53', 520, a2, 30);
      const a3 = fade54(t, tCe - 0.3, tLe, d); topShade(c, a3 * 1.6); arabic(c, 'إن هؤلاء لشرذمة قليلون', 250, a3, 76);
      bigWord27(c, '« UNE PETITE BANDE ! »', 370, a3 * ramp(t, tPe - 0.4, 0.3), 74, '#f6c453'); caption(c, 'Ash-Shu\'ara, verset 54', 440, a3 * ramp(t, tPe, 0.3), 30);
      const a4 = fade54(t, tLe - 0.3, null, d); quote54(c, 'AU LEVER DU SOLEIL…', 'ILS LES RATTRAPENT', a4, 260, 66, 72, ramp(t, tRt - 0.5, 0.3)); chase54(c, lerp(0.35, 0.85, ramp(t, tLe, d - tLe)), a4, 1720);
    },
  },
  // 5. before them the sea, behind them the army; « we are overtaken! — Never! My Lord is with me, He will guide me » (Ash-Shu'ara 61-62)
  trapped: {
    grade: 'rgba(250,215,190,0.05)',
    draw(c, t, d) {
      const tDv = at('trapped', 'devant', 0, 0.2), tMe = at('trapped', 'mer', 0, 1.4), tDr = at('trapped', 'derriere', 0, 2.0), tAr = at('trapped', "l'armee", 0, 3.1), tGe = at('trapped', 'gens', 0, 4.3), tCr = at('trapped', 'crierent', 0, 5.2), tNo = at('trapped', 'nous', 0, 6.3), tRa = at('trapped', 'rattrapes', 0, 7.2),
        tRe = at('trapped', 'repondit', 0, 9.0), tJa = at('trapped', 'jamais', 0, 10.1), tSe = at('trapped', 'seigneur', 0, 11.4), tGu = at('trapped', 'guider', 0, 13.6);
      const fear = ramp(t, tCr - 0.3, 0.6) * (1 - 0.6 * ramp(t, tSe, 1.5)), army = lerp(0.55, 1, seg(t, 0, d)), up = ramp(t, tJa - 0.3, 0.5);
      const scene = push => { crowd54(push, t, { fear }); const y = 1580, x = 820; push(y, cc => { fig(cc, MUSA54, { x, y, h: hS54(y), dir: -1, t: t + 7, light: 1.05, wind: 0.5, armUp: 0.85 * up, staff: up < 0.05 });
        if (up >= 0.05) staffAt54(cc, { x, y, h: hS54(y), dir: -1, armUp: 0.85 * up }, 0.12); }); };
      shots(c, t, [
        [0, (cc, q) => shore54(cc, t, NX54(DAWN54, { army, z: lerp(1.1, 1.16, ease(seg(q, 0, tDr))), cx: 820, cy: 1200, items: scene }))],
        [tDr - 0.3, (cc, q) => shore54(cc, t, NX54(DAWN54, { army, z: lerp(1.9, 2.0, ease(seg(q, 0, tGe - tDr))), cx: 200, cy: 1060, items: scene }))],
        [tGe - 0.3, (cc, q) => shore54(cc, t, NX54(DAWN54, { army, z: lerp(1.45, 1.52, ease(seg(q, 0, tRe - tGe))), cx: 380, cy: 1440, items: scene, shake: 0.05 * fear }))],
        [tRe - 0.3, (cc, q) => shore54(cc, t, NX54(DAWN54, { army, z: lerp(1.75, 1.85, ease(seg(q, 0, tSe - tRe))), cx: 760, cy: 1360, items: scene, light: { x: 820, a: 0.25 * up, w: 300 } }))],
        [tSe - 0.3, (cc, q) => shore54(cc, t, NX54(DAWN54, { army, z: lerp(1.12, 1.06, ease(seg(q, 0, d - tSe))), cx: 620, cy: 1300, items: scene, light: { x: 820, a: 0.3, w: 360 } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade54(t, 0.05, tGe, d); quote54(c, 'DEVANT EUX, LA MER', 'DERRIÈRE EUX, L\'ARMÉE', a1, 260, 66, 66, ramp(t, tDr - 0.3, 0.3)); 
      const a2 = fade54(t, tGe - 0.3, tRe, d); topShade(c, a2 * 1.6); arabic(c, 'إنا لمدركون', 250, a2 * ramp(t, tNo - 0.4, 0.3), 100); bigWord27(c, '« NOUS SOMMES RATTRAPÉS ! »', 380, a2 * ramp(t, tRa - 0.5, 0.3), 60, '#f6c453');
      caption(c, 'Ash-Shu\'ara, verset 61', 450, a2 * ramp(t, tRa, 0.3), 30);
      const a3 = fade54(t, tRe - 0.3, tSe, d); topShade(c, a3 * 1.6); arabic(c, 'كلا', 250, a3 * ramp(t, tJa - 0.3, 0.3), 130); bigWord27(c, '« JAMAIS ! »', 390, a3 * ramp(t, tJa - 0.3, 0.3), 100, '#f6c453');
      const a4 = fade54(t, tSe - 0.3, null, d); topShade(c, a4 * 1.6); arabic(c, 'إن معي ربي سيهدين', 250, a4, 84);
      bigWord27(c, '« MON SEIGNEUR EST AVEC MOI', 370, a4, 54); bigWord27(c, 'IL VA ME GUIDER »', 455, a4 * ramp(t, tGu - 0.6, 0.3), 76, '#f6c453'); caption(c, 'Ash-Shu\'ara, verset 62', 525, a4 * ramp(t, tGu, 0.3), 30);
    },
  },
  // 6. « Strike the sea with your staff »: it parted, each part like a great mountain (Ash-Shu'ara 63); twelve paths, one per tribe (exegetes)
  split: {
    grade: 'rgba(210,235,245,0.05)',
    draw(c, t, d) {
      const tRv = at('split', 'revela', 0, 0.9), tFr = at('split', 'frappe', 0, 1.8), tBa = at('split', 'baton', 0, 3.4), tFe = at('split', 'fendit', 0, 5.2), tPa = at('split', 'partie', 0, 6.5), tMo = at('split', 'montagne', 0, 8.5), tSe = at('split', 'selon', 0, 9.5), tDo = at('split', 'douze', 0, 11.0), tTr = at('split', 'tribu', 0, 13.8);
      const raise = ramp(t, tFr - 0.2, 0.9), hit = ramp(t, tBa + 0.15, 0.25), k = ramp(t, tFe - 0.3, 2.6), sh = 0.35 * Math.max(0, 1 - Math.abs(t - tBa - 0.4) / 0.6) + 0.12 * k * (1 - ramp(t, tFe + 2.4, 1));
      const musa = (push, ex) => push(1660, cc => { const tip = musaStrike47(cc, t, 270, 1660, 470, raise, hit);
        if (hit > 0.5 && tip) { cc.save(); cc.globalCompositeOperation = 'lighter'; glow(cc, tip[0], tip[1], 220, '#e8fcff', 0.6 * (1 - ramp(t, tBa + 0.4, 1.4))); cc.restore(); } });
      const items = push => { musa(push); beachPeople54(push, t, { fear: 0.3 * (1 - k), joy: 0.6 * ramp(t, tMo - 0.5, 1), only: i => i !== 0 && i !== 5 }); };
      shots(c, t, [
        [0, (cc, q) => beachView54(cc, t, NX54(BVD54, { k: 0, z: lerp(1.0, 1.05, ease(seg(q, 0, tFr))), cy: 1010, items }))],
        [tFr - 0.3, (cc, q) => beachView54(cc, t, NX54(BVD54, { k, z: lerp(1.55, 1.62, ease(seg(q, 0, tFe - tFr))), cx: 420, cy: 1400, items, shake: sh }))],
        [tFe - 0.3, (cc, q) => beachView54(cc, t, NX54(BVD54, { k, z: lerp(1.08, 0.98, ease(seg(q, 0, tSe - tFe))), cy: lerp(1150, 980, ease(seg(q, 0, tSe - tFe))), items, shake: sh }))],
        [tSe - 0.3, (cc, q) => beachView54(cc, t, NX54(BVD54, { k: 1, z: lerp(1.0, 1.04, ease(seg(q, 0, d - tSe))), cy: 960, items, dark: 0.12 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      flashW(c, 0.75 * Math.max(0, 1 - Math.abs(t - tBa - 0.4) / 0.35));
      const a1 = fade54(t, 0.1, tFe, d); topShade(c, a1 * 1.6); arabic(c, 'أن اضرب بعصاك البحر', 250, a1 * ramp(t, tFr - 0.4, 0.3), 84);
      bigWord27(c, '« FRAPPE LA MER', 370, a1 * ramp(t, tFr - 0.2, 0.3), 70); bigWord27(c, 'AVEC TON BÂTON »', 460, a1 * ramp(t, tBa - 0.5, 0.3), 76, '#f6c453');
      const a2 = fade54(t, tFe - 0.3, tSe, d); topShade(c, a2 * 1.6); arabic(c, 'فانفلق', 250, a2, 130); bigWord27(c, 'ELLE SE FENDIT', 390, a2, 76);
      bigWord27(c, 'COMME UNE IMMENSE MONTAGNE', 480, a2 * ramp(t, tMo - 0.6, 0.3), 54, '#f6c453'); caption(c, 'كالطود العظيم · Ash-Shu\'ara, verset 63', 545, a2 * ramp(t, tMo, 0.3), 30);
      const a3 = fade54(t, tSe - 0.3, null, d); quote42(c, '12 CHEMINS', 'UN POUR CHAQUE TRIBU', a3, 260, 96, 62, ramp(t, tTr - 0.8, 0.3)); caption(c, 'selon les exégètes (Ibn Kathir)', 520, a3, 30);
      paths54(c, 12 * ramp(t, tDo - 0.3, 2.4), a3, 1730);
    },
  },
  // 7. they crossed on dry ground, fearing neither to be overtaken nor to drown (Ta-Ha 77); « leave the sea as it is, open: they are an army to be drowned » (Ad-Dukhan 24)
  cross: {
    grade: 'rgba(220,235,240,0.05)',
    draw(c, t, d) {
      const tTv = at('cross', 'traverserent', 0, 0.5), tSc = at('cross', 'sec', 0, 1.8), tSa = at('cross', 'sans', 0, 2.3), tNy = at('cross', 'noyer', 0, 4.8), tPu = at('cross', 'puis', 0, 5.6), tLa = at('cross', 'laisse', 0, 7.6), tOu = at('cross', 'ouverte', 0, 8.6), tIl = at('cross', 'ils', 1, 9.6), tNe = at('cross', 'noyee', 0, 11.4);
      const wd = t * 0.012, cd = Math.max(0, t - tPu + 0.3) * 0.03, lower = ramp(t, tLa - 0.2, 0.8);
      const musaFar = push => { const y = 1700, x = 740, h = 230 + (y - 1530) * 1.15 + 40; push(y, cc => { fig(cc, MUSA54, { x, y, h, dir: -1, t: t + 7, light: 1.05, wind: 0.5, armUp: lerp(0.8, 0.2, lower) });
        staffAt54(cc, { x, y, h, dir: -1, armUp: lerp(0.8, 0.2, lower) }, lerp(0.5, 0.1, lower)); }); beachPeople54(push, t, { only: i => i === 0 || i === 3 || i === 5, joy: 0.3 }); };
      shots(c, t, [
        [0, (cc, q) => beachView54(cc, t, NX54(BVD54, { k: 1, z: lerp(1.0, 1.05, ease(seg(q, 0, tSa))), cy: 980, people: walkers54(t, wd), prints: true }))],
        [tSa - 0.3, (cc, q) => beachView54(cc, t, NX54(BVD54, { k: 1, z: lerp(1.7, 1.78, ease(seg(q, 0, tPu - tSa))), cx: 540, cy: 1260, people: walkers54(t, wd, { musa: false }), prints: true }))],
        [tPu - 0.3, (cc, q) => beachView54(cc, t, NX54(BVB54, { k: 1, z: lerp(1.05, 1.1, ease(seg(q, 0, tIl - tPu))), cy: 1040, armyFar: 0.7, people: comers54(t, cd), items: musaFar }))],
        [tIl - 0.3, (cc, q) => beachView54(cc, t, NX54(BVB54, { k: 1, z: lerp(1.6, 2.1, ease(seg(q, 0, d - tIl))), cy: lerp(1000, 930, ease(seg(q, 0, d - tIl))), armyFar: 1, people: comers54(t, cd) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade54(t, 0.1, tPu, d); quote54(c, 'À PIED SEC', 'SANS CRAINTE', a1, 260, 96, 80, ramp(t, tSa - 0.4, 0.3)); caption(c, 'ni d\'être rattrapés, ni de se noyer · Ta-Ha, verset 77', 520, a1 * ramp(t, tNy - 0.6, 0.3), 28);
      const a2 = fade54(t, tPu - 0.3, tIl, d); topShade(c, a2 * 1.6); arabic(c, 'واترك البحر رهوا', 250, a2 * ramp(t, tLa - 0.4, 0.3), 96); bigWord27(c, '« LAISSE LA MER OUVERTE »', 385, a2 * ramp(t, tLa - 0.3, 0.3), 62, '#f6c453');
      caption(c, 'Ad-Dukhan, verset 24', 455, a2 * ramp(t, tOu, 0.3), 30);
      const a3 = fade54(t, tIl - 0.3, null, d); quote54(c, '« ILS SONT UNE ARMÉE', 'QUI SERA NOYÉE »', a3, 260, 62, 80, ramp(t, tNe - 0.6, 0.3));
    },
  },
  // 8. PEAK — Pharaoh rushed after them with all his army; the sea closed; drowning, he said « I believe that there is no god but the One in whom the Children of Israel believe » (Yunus 90)
  drown: {
    grade: 'rgba(200,220,240,0.05)',
    draw(c, t, d) {
      const tSl = at('drown', "s'elanca", 0, 0.8), tTo = at('drown', 'toute', 0, 2.5), tAl = at('drown', 'alors', 0, 4.0), tRf = at('drown', 'referma', 0, 5.2), tEn = at('drown', 'noyant', 0, 6.7), tJe = at('drown', 'je', 0, 8.3), tDi = at('drown', 'dieu', 0, 10.0), tIs = at('drown', "d'israel", 0, 12.5);
      const cd = seg(t, 0, tAl + 1.2) * 0.2, col = ramp(t, tAl - 0.1, 1.8), arm = ramp(t, tJe - 0.4, 0.6);
      const watch = push => beachPeople54(push, t, { only: i => i === 1 || i === 2 || i === 4 || i === 6 });
      shots(c, t, [
        [0, (cc, q) => beachView54(cc, t, NX54(BVB54, { k: 1, z: lerp(1.0, 1.06, ease(seg(q, 0, tTo))), cy: 1000, people: chariotsIn54(t, cd), items: watch }))],
        [tTo - 0.3, (cc, q) => beachView54(cc, t, NX54(BVB54, { k: 1, z: lerp(1.75, 1.85, ease(seg(q, 0, tAl - tTo))), cx: 540, cy: 1130, people: chariotsIn54(t, cd), shake: 0.05 }))],
        [tAl - 0.3, (cc, q) => beachView54(cc, t, NX54(BVB54, { k: 1, collapse: col, z: lerp(1.05, 1.0, ease(seg(q, 0, tEn - tAl))), cy: 980, people: chariotsIn54(t, cd, { rear: col }), spray: col, shake: 0.4 * col * (1 - ramp(t, tRf + 1, 0.6)), items: watch }))],
        [tEn - 0.3, (cc, q) => hero54(cc, 10 + t, { crash: 0.35, arm, z: lerp(2.1, 2.3, ease(seg(q, 0, d - tEn))), cx: 560, cy: 1160, dark: 0.1 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      flashW(c, 0.55 * Math.max(0, 1 - Math.abs(t - tEn + 0.25) / 0.45));
      const a1 = fade54(t, 0.05, tAl, d); quote54(c, 'PHARAON S\'ÉLANCE', 'AVEC TOUTE SON ARMÉE', a1, 260, 70, 62, ramp(t, tTo - 0.4, 0.3));
      const a2 = fade54(t, tAl - 0.3, tEn, d); quote54(c, 'LA MER', 'SE REFERME', a2, 260, 92, 96, ramp(t, tRf - 0.5, 0.3));
      const a3 = fade54(t, tEn - 0.3, null, d); topShade(c, a3 * 1.7); arabic(c, 'آمنت أنه لا إله إلا الذي آمنت به بنو إسرائيل', 250, a3 * ramp(t, tJe - 0.4, 0.3), 46);
      bigWord27(c, '« JE CROIS… »', 365, a3 * ramp(t, tJe - 0.3, 0.3), 92, '#f6c453'); caption(c, 'qu\'il n\'y a de dieu que Celui en qui croient les fils d\'Israël', 445, a3 * ramp(t, tDi - 0.6, 0.3), 30);
      caption(c, 'Yunus, verset 90', 500, a3 * ramp(t, tIs - 0.3, 0.3), 28);
    },
  },
  // 9. the answer: « Now? When before you disobeyed and were of the corrupters? » (Yunus 91) — the sea is calm again
  reply: {
    grade: 'rgba(200,205,225,0.05)',
    draw(c, t, d) {
      const tRp = at('reply', 'repondu', 0, 1.0), tMa = at('reply', 'maintenant', 0, 2.0), tAv = at('reply', "qu'avant", 0, 3.7), tDe = at('reply', 'desobeissais', 0, 4.6), tSe = at('reply', 'semais', 0, 6.3), tCo = at('reply', 'corruption', 0, 7.0);
      const calm = { k: 0, u0: 0.11, sky: 'dawn', to: 'night', kk: 0.4, far: 'egypt', sun: { x: 540, y: 900, a: 0 }, seaTop: '#6a7a8a', seaBot: '#0a1e2a' };
      shots(c, t, [
        [0, (cc, q) => beachView54(cc, t, NX54(calm, { z: lerp(1.0, 1.05, ease(seg(q, 0, tMa))), cy: 1000, items: push => beachPeople54(push, t, { only: i => i === 1 || i === 6 }), dark: 0.15 }))],
        [tMa - 0.3, (cc, q) => beachView54(cc, t, NX54(calm, { z: lerp(1.6, 1.7, ease(seg(q, 0, tSe - tMa))), cy: 1150, dark: 0.3 }))],
        [tSe - 0.3, (cc, q) => shore54(cc, t, NX54(GREY54, { z: lerp(1.15, 1.1, ease(seg(q, 0, d - tSe))), cx: 560, cy: 1300, dark: 0.25, items: push => crowd54(push, t, { light: 0.8 }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade54(t, 0.05, tMa, d); quote42(c, 'IL LUI FUT RÉPONDU…', null, a1, 270, 70, 0, 0);
      const a2 = fade54(t, tMa - 0.3, tSe, d); topShade(c, a2 * 1.7); arabic(c, 'آلآن وقد عصيت قبل', 250, a2, 100); bigWord27(c, '« MAINTENANT ? »', 390, a2, 100, '#f6c453');
      bigWord27(c, 'ALORS QU\'AVANT, TU DÉSOBÉISSAIS ?', 485, a2 * ramp(t, tDe - 0.5, 0.3), 50);
      const a3 = fade54(t, tSe - 0.3, null, d); topShade(c, a3 * 1.7); arabic(c, 'وكنت من المفسدين', 250, a3, 96); bigWord27(c, 'ET TU SEMAIS', 380, a3, 76); bigWord27(c, 'LA CORRUPTION', 470, a3 * ramp(t, tCo - 0.5, 0.3), 84, '#f6c453');
      caption(c, 'Yunus, verset 91', 540, a3 * ramp(t, tCo, 0.3), 30);
    },
  },
  // 10. PROMISE KEPT — « Today We will save your body, so that you may be a sign for those after you » (Yunus 92); the sea cast him ashore (exegetes, Ibn Abbas)
  body: {
    grade: 'rgba(250,232,205,0.05)',
    draw(c, t, d) {
      const tAu = at('body', "aujourd'hui", 0, 0.2), tSa = at('body', 'sauver', 0, 2.1), tCo = at('body', 'corps', 0, 2.9), tSi = at('body', 'signe', 0, 4.7), tAp = at('body', 'apres', 0, 6.7), tSe = at('body', 'selon', 0, 8.2), tRj = at('body', 'rejeta', 0, 10.3), tRv = at('body', 'rivage', 0, 11.2), tVi = at('body', 'virent', 0, 13.2), tMo = at('body', 'mort', 0, 14.8);
      const watchers = push => CROWD54.forEach(([x, y, f, dr, m], i) => { if (i > 11) return; const xx = x - 60, h = hS54(y);
        push(y, cc => fig(cc, ISR54[f % ISR54.length], { x: xx, y, h, dir: 1, t: t + i * 1.3, light: 1, wind: 0.4, ink: 0.65, child: m === 3, reach: i % 4 === 2 ? 0.85 * ramp(t, tVi - 0.4, 0.5) : 0 })); });
      shots(c, t, [
        [0, (cc, q) => shore54(cc, t, NX54(MORN54, { z: lerp(1.0, 1.05, ease(seg(q, 0, tCo))), cx: 700, cy: 1200 }))],
        [tCo - 0.3, (cc, q) => bodyClose54(cc, t, { z: lerp(1.05, 1.12, ease(seg(q, 0, tSi - tCo))), glint: 0.9, light: 0.6 })],
        [tSi - 0.3, (cc, q) => bodyClose54(cc, t, { z: lerp(1.5, 1.6, ease(seg(q, 0, tSe - tSi))), cy: 1120, glint: 0.9, light: 0.6 })],
        [tSe - 0.3, (cc, q) => shore54(cc, t, NX54(MORN54, { z: lerp(1.15, 1.2, ease(seg(q, 0, tVi - tSe))), cx: 620, cy: 1330, glint: { x: 900, y: 1560, a: 1 }, items: watchers }))],
        [tVi - 0.3, (cc, q) => shore54(cc, t, NX54(MORN54, { z: lerp(1.7, 1.78, ease(seg(q, 0, d - tVi))), cx: 640, cy: 1430, glint: { x: 900, y: 1560, a: 1 }, items: watchers }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade54(t, 0.05, tCo, d); topShade(c, a1 * 1.7); arabic(c, 'فاليوم ننجيك ببدنك', 250, a1, 100); bigWord27(c, '« AUJOURD\'HUI, NOUS ALLONS', 370, a1 * ramp(t, tAu, 0.3), 54);
      bigWord27(c, 'SAUVER TON CORPS »', 455, a1 * ramp(t, tSa - 0.4, 0.3), 76, '#f6c453');
      const a2 = fade54(t, tCo - 0.3, tSe, d); topShade(c, a2 * 1.7); bigWord27(c, 'TON CORPS', 270, a2, 96, '#f6c453'); bigWord27(c, 'SERA UN SIGNE', 370, a2 * ramp(t, tSi - 0.4, 0.3), 76);
      caption(c, 'pour ceux qui viendront après toi · Yunus, verset 92', 440, a2 * ramp(t, tAp - 0.5, 0.3), 30);
      const a3 = fade54(t, tSe - 0.3, tVi, d); quote54(c, 'LA MER LE REJETA', 'SUR LE RIVAGE', a3, 260, 76, 84, ramp(t, tRv - 0.5, 0.3)); caption(c, 'selon les exégètes (Ibn Abbas, cité par Ibn Kathir)', 520, a3, 28);
      const a4 = fade54(t, tVi - 0.3, null, d); quote54(c, 'ILS VIRENT', 'QU\'IL ÉTAIT BIEN MORT', a4, 260, 80, 70, ramp(t, tMo - 0.6, 0.3));
    },
  },
  // 11. the question to the viewer: why was his faith not accepted? « Allah accepts the repentance of His servant as long as he is not in his death rattle » (At-Tirmidhi 3537)
  question: {
    grade: 'rgba(210,220,245,0.04)',
    draw(c, t, d) {
      const tPo = at('question', 'pourquoi', 0, 1.2), tAc = at('question', 'acceptee', 0, 3.4), tPr = at('question', 'prophete', 0, 4.7), tAl = at('question', 'allah', 0, 8.4), tRe = at('question', 'repentir', 0, 9.7), tTa = at('question', 'tant', 0, 11.6), tAg = at('question', "n'agonise", 0, 12.3);
      shots(c, t, [
        [0, (cc, q) => hero54(cc, 30 + t, { z: lerp(1.05, 1.1, ease(seg(q, 0, tPr))), cy: 1000, dark: 0.35 })],
        [tPr - 0.3, (cc, q) => shore54(cc, t, NX54(DAWN54, { z: lerp(1.0, 1.05, ease(seg(q, 0, tTa - tPr))), cx: 640, cy: 1220, dark: 0.2 }))],
        [tTa - 0.3, (cc, q) => shore54(cc, t, NX54(DAWN54, { k: 0.5, z: lerp(1.3, 1.36, ease(seg(q, 0, d - tTa))), cx: 860, cy: 1060, light: { x: 870, a: 0.25, w: 320 } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade54(t, 0.1, tPr, d); topShade(c, a1 * 1.7); bigWord27(c, 'À TON AVIS…', 250, a1, 70); bigWord27(c, 'POURQUOI SA FOI', 345, a1 * ramp(t, tPo - 0.4, 0.3), 76, '#f6c453');
      bigWord27(c, 'N\'A PAS ÉTÉ ACCEPTÉE ?', 440, a1 * ramp(t, tAc - 0.6, 0.3), 70, '#f6c453'); caption(c, 'réponds en commentaire', 510, a1 * ramp(t, tAc, 0.3), 34);
      const a2 = fade54(t, tPr - 0.3, null, d); topShade(c, a2 * 1.7); arabic(c, 'إن الله يقبل توبة العبد ما لم يغرغر', 250, a2 * ramp(t, tAl - 0.5, 0.3), 62);
      caption(c, 'le Prophète, paix et bénédictions sur lui', 330, a2, 30); bigWord27(c, 'ALLAH ACCEPTE LE REPENTIR', 400, a2 * ramp(t, tRe - 0.5, 0.3), 54);
      bigWord27(c, 'TANT QU\'ON N\'AGONISE PAS', 480, a2 * ramp(t, tAg - 0.6, 0.3), 58, '#f6c453'); caption(c, 'At-Tirmidhi 3537 (hasan)', 545, a2 * ramp(t, tAg, 0.3), 28);
    },
  },
  // 12. the lesson: Pharaoh waited for the waves to believe; you, do not wait: as long as you breathe, the door of return to Allah is open… but not forever
  lesson: {
    grade: 'rgba(250,228,200,0.05)',
    draw(c, t, d) {
      const tAt = at('lesson', 'attendu', 0, 0.9), tVa = at('lesson', 'vagues', 0, 1.7), tTo = at('lesson', 'toi', 0, 3.3), tNa = at('lesson', "n'attends", 0, 3.8), tTa = at('lesson', 'tant', 0, 5.2), tRe = at('lesson', 'respires', 0, 5.9), tPo = at('lesson', 'porte', 0, 6.9), tOu = at('lesson', 'ouverte', 0, 8.9), tMa = at('lesson', 'mais', 0, 9.9), tTj = at('lesson', 'toujours', 0, 10.8);
      const pray = push => { crowd54(push, t, { dua: true, light: 1.05 }); const y = 1580, x = 820; push(y, cc => fig(cc, MUSA54, { x, y, h: hS54(y), dir: -1, t: t + 7, light: 1.1, wind: 0.4, dua: true })); };
      shots(c, t, [
        [0, (cc, q) => bodyClose54(cc, 20 + t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tTo))), glint: 0.4, dark: 0.25 })],
        [tTo - 0.3, (cc, q) => shore54(cc, t, NX54(DAWN54, { z: lerp(1.2, 1.26, ease(seg(q, 0, tPo - tTo))), cx: 520, cy: 1380, items: pray, light: { x: 600, a: 0.18, w: 700 } }))],
        [tPo - 0.3, (cc, q) => beachView54(cc, t, NX54(BVD54, { k: 0, z: lerp(1.0, 1.06, ease(seg(q, 0, tMa - tPo))), cy: 960, light: { x: 540, a: 0.3 * ramp(t, tOu - 0.4, 1), w: 380 } }))],
        [tMa - 0.3, (cc, q) => beachView54(cc, t, NX54(BVD54, { k: 0, z: lerp(1.06, 1.12, ease(seg(q, 0, d - tMa))), cy: 960, light: { x: 540, a: 0.3, w: 380 }, dark: 0.1 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade54(t, 0.1, tTo, d); quote54(c, 'IL A ATTENDU LES VAGUES', 'POUR CROIRE', a1, 260, 58, 84, ramp(t, tVa - 0.4, 0.3));
      const a2 = fade54(t, tTo - 0.3, tPo, d); quote54(c, 'TOI, N\'ATTENDS PAS', 'TANT QUE TU RESPIRES', a2, 260, 68, 66, ramp(t, tRe - 0.6, 0.3));
      const a3 = fade54(t, tPo - 0.3, tMa, d); quote54(c, 'LA PORTE DU RETOUR', 'EST OUVERTE…', a3, 260, 70, 90, ramp(t, tOu - 0.6, 0.3));
      const a4 = fade54(t, tMa - 0.3, null, d); quote54(c, '… MAIS PAS', 'POUR TOUJOURS', a4, 260, 80, 96, ramp(t, tTj - 0.6, 0.3));
    },
  },
  cta: {
    grade: 'rgba(200,220,240,0.04)',
    draw(c, t, d) {
      hero54(c, 60 + t, { z: lerp(1.1, 1.04, seg(t, 0, d)), cy: 970 });
      c.fillStyle = 'rgba(6,8,18,0.34)'; c.fillRect(0, 0, W, H);
      ctaText54(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(200,220,240,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero54(c, 60 + cd + t, { z: lerp(1.04, 1.0, seg(t, 0, d - 0.8)), cy: lerp(970, 980, seg(t, 0, d - 0.8)) }); }
      else hero54(c, 0, { z: 1.0, cy: 980 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.34 * k})`; c.fillRect(0, 0, W, H);
      ctaText54(c, k);
      flashW(c, 0.2 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts54(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero54(c, 3.0, { z: 1.25, cx: 570, cy: 1100, crash: 0.2, arm: 1 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.9)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS54(c, 1);
      textS(c, '« JE CROIS ! »', 260, 1, '700 120px Lora', 120, '#f6c453', 24);
      textGlow(c, '… mais c\'était trop tard', W / 2, 385, 'italic 500 60px Lora', '#fff6e0', 1, '#000', 22);
      textGlow(c, 'Pharaon et la mer', W / 2, 470, '700 56px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.88)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'آلآن وقد عصيت قبل', 1690, 1, 84);
      textGlow(c, 'sourate Yunus, versets 90 à 92', W / 2, 1790, 'italic 500 42px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
