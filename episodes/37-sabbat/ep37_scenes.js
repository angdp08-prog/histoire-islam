
// ---------- episode 37 scenes
// people on the close beach: y on the sand (in front of the waterline), h by depth
const bY37 = (x, dy) => sandY27(x) + dy, bH37 = y => Math.max(120, (y - 1300) * 1.05);
function onSand37(c, who, x, dy, o = {}) { const y = bY37(x, dy); fig(c, who, Object.assign({ x, y, h: bH37(y) * (o.hk || 1), t: o.T || 0, light: 1, wind: 0.3, ink: 0.7 }, o)); }
// the three groups on the beach (k = [kTrans, kWarn, kSilent] highlight; 0.35 = dimmed when another group is highlighted)
function groups37(T, o = {}) { return c => { const k = o.k || [1, 1, 1], L = kk => 0.5 + 0.5 * kk;
  const hl = (x, y, kk, col) => { if (kk > 0.6) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y - 160, 260, col, 0.22 * (kk - 0.6) / 0.4); c.restore(); } };
  hl(200, 1690, k[0], '#ffb070'); hl(560, 1680, k[1], '#fff0c8'); hl(920, 1690, k[2], '#d0d8ff');
  c.save(); c.translate(-360, -10); haul37(c, T, 0.35, 0); c.restore();
  onSand37(c, TRANS37[0], 120, 150, { T, dir: 1, reach: o.boast || 0, light: L(k[0]) }); onSand37(c, TRANS37[2], 270, 175, { T: T + 1, dir: 1, light: L(k[0]) });
  onSand37(c, WARN37[0], 500, 140, { T: T + 2, dir: -1, armUp: o.warn === undefined ? 0.55 : o.warn, light: L(k[1]) }); onSand37(c, WARN37[1], 630, 165, { T: T + 3, dir: -1, reach: o.warn2 || 0, light: L(k[1]) });
  onSand37(c, SILENT37[0], 840, 175, { T: T + 4, dir: o.talk ? -1 : 1, pose: 'sit', hk: 1.05, light: L(k[2]) }); onSand37(c, SILENT37[1], 960, 145, { T: T + 5, dir: -1, reach: o.talk || 0, light: L(k[2]) }); onSand37(c, SILENT37[2], 1040, 190, { T: T + 6, dir: 1, pose: 'sit', hk: 1.05, light: L(k[2]) });}; }
// the two men who climb (ladder against the wall) — q 0..1 = how far up the climber is
const LAD37 = [700, 1640, 650, 1250];
function climbers37(T, q, o = {}) { return c => { const [x0, y0, x1, y1] = LAD37, [fx, fy] = rungAt37(x0, y0, x1, y1, lerp(0.05, 0.62, q)), hh = 470;
  fig(c, WARN37[1], { x: 860, y: 1700, h: 500, dir: -1, t: T + 1, light: 1, wind: 0.2, ink: 0.7, reach: 0.5 }); // holds the ladder
  fig(c, WARN37[0], { x: fx, y: fy + 4, h: hh, dir: -1, t: T, light: 1, wind: 0.2, ink: 0.7, armUp: o.arm || 0.35 }); // the climber, his back to us (faceless)
  c.save(); c.globalAlpha *= 0.92; ladder37(c, x0, y0, x1, y1, 1.1); c.restore(); // the ladder in front of his legs: he stands on it
  if (o.third) fig(c, WARN37[2], { x: 330, y: 1730, h: 520, dir: 1, t: T + 2, light: 1, wind: 0.2, ink: 0.7 }); }; }
// the heads above the wall seen from the silent street (figures behind the wall, feet hidden)
function watchers37(T, k = 1, o = {}) { return c => { [[420, 0], [600, 1], [770, 2]].forEach(([x, i], j) => { if (j >= Math.round(3 * k)) return; const y = 1520 + (o.rise !== undefined ? (1 - o.rise) * 160 : 0);
  fig(c, WARN37[i], { x, y, h: 430, dir: x < 560 ? 1 : -1, t: T + j, light: 0.95, wind: 0.2, ink: 0.7, reach: j === 1 ? (o.reach || 0) : 0 }); }); }; }
const SKYW37 = { sky: 'dawn', to: 'grey', k: 0.3, sunX: 760, sunY: 1050, sunA: 0.7 };

const SCENES = {
  // 1. HOOK — they fished on the only day it was forbidden… and they were changed into apes (Al-A'raf 163-166)
  hook: {
    grade: 'rgba(210,190,170,0.06)',
    draw(c, t, d) {
      const tPe = at('hook', 'peche', 0, 0.8), tIn = at('hook', 'interdit', 0, 2.6), tCh = at('hook', 'changes', 0, 4.6), tSi = at('hook', 'singes', 0, 5.4);
      shots(c, t, [
        [0, (cc, q) => hero37(cc, t, { z: lerp(1.18, 1.26, ease(seg(q, 0, tIn))), cy: lerp(1230, 1250, ease(seg(q, 0, tIn))), people: 1 })],
        [tIn - 0.4, (cc, q) => beach37(cc, t, NX37(MORN37, { z: lerp(1.25, 1.33, ease(seg(q, 0, tCh - tIn + 0.4))), cy: 1330, net: 1, catch: 1, fish: 0.5 }))],
        [tCh - 0.3, (cc, q) => wallSet37(cc, t, NX37(SKYW37, { z: lerp(1.75, 1.65, ease(seg(q, 0, d - tCh))), cx: lerp(460, 520, ease(seg(q, 0, d - tCh))), cy: 1060, apes: ramp(q, 0.1, 1.0) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts37(c, 1 - ramp(t, tCh - 0.5, 0.25));
      const a2 = ramp(t, tCh - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, '…ET ILS ONT ÉTÉ', 'CHANGÉS EN SINGES', a2, 260, 76, 96 * ramp(t, tSi - 0.5, 0.3) + 0.01); seriesTag37(c, a2);
      caption(c, 'sourate Al-A\'raf, versets 163 à 166', 520, a2 * ramp(t, tSi, 0.3), 30);
    },
  },
  // 2. a story of the Qur'an, in sura Al-A'raf; the open loop: the morning everything came out, a simple wall revealed it all
  promise: {
    grade: 'rgba(255,205,165,0.07)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.0), tSo = at('promise', 'sourate', 0, 2.2), tMa = at('promise', 'matin', 0, 4.4), tSu = at('promise', 'su', 0, 5.6), tMu = at('promise', 'mur', 0, 7.0), tRe = at('promise', 'revele', 0, 8.2);
      shots(c, t, [
        [0, (cc, q) => bay37(cc, t, NX37(GOLD37, { boats: true, z: lerp(1.05, 1.1, ease(seg(q, 0, tMa))), cy: lerp(1160, 1180, ease(seg(q, 0, tMa))), cx: lerp(520, 560, ease(seg(q, 0, tMa))) }))],
        [tMa - 0.2, (cc, q) => bay37(cc, t, NX37(GREY37, { wall: 1, z: lerp(1.9, 2.1, ease(seg(q, 0, tMu - tMa))), cx: lerp(160, 220, ease(seg(q, 0, tMu - tMa))), cy: 1180 }))],
        [tMu - 0.3, (cc, q) => wallSet37(cc, t, NX37(SKYW37, { z: lerp(1.2, 1.28, ease(seg(q, 0, d - tMu))), cy: 1360, light: 0.28 * ramp(q, tRe - tMu - 0.4, 0.6), lightX: 540, lightW: 520 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tMa - 0.4, 0.25)); topShade(c, a0 * 1.3); arabic(c, 'الأعراف', 250, a0, 140);
      bigWord27(c, 'SOURATE AL-A\'RAF', 390, a0 * ramp(t, tSo - 0.4, 0.3), 80, '#f6c453'); caption(c, 'une histoire du Coran — versets 163 à 166', 470, a0 * ramp(t, tCo - 0.2, 0.3), 32); seriesTag37(c, a0);
      const a1 = ramp(t, tMa - 0.2, 0.25) * (1 - ramp(t, tMu - 0.5, 0.25)); quote2(c, 'LE MATIN OÙ', 'TOUT S\'EST SU…', a1, 260, 80, 92 * ramp(t, tSu - 0.6, 0.3) + 0.01);
      const a2 = ramp(t, tMu - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, 'UN SIMPLE MUR', 'A TOUT RÉVÉLÉ', a2, 260, 92, 92 * ramp(t, tRe - 0.6, 0.3) + 0.01);
    },
  },
  // 3. a village of the Children of Israel by the sea (Ayla according to the exegetes); they lived from fishing; one thing forbidden: fishing on Saturday, the Sabbath
  village: {
    grade: 'rgba(255,215,175,0.07)',
    draw(c, t, d) {
      const tIs = at('village', "d'israel", 0, 1.4), tMe = at('village', 'mer', 0, 2.6), tAy = at('village', 'ayla', 0, 3.2), tVi = at('village', 'vivaient', 0, 5.0), tPe = at('village', 'peche', 0, 6.2), tAl = at('village', 'allah', 0, 7.0), tCh = at('village', 'chose', 0, 9.0), tSa = at('village', 'samedi', 0, 10.4), tSb = at('village', 'sabbat', 0, 11.8);
      shots(c, t, [
        [0, (cc, q) => bay37(cc, t, NX37(DAY37, { boats: true, z: lerp(1.0, 1.06, ease(seg(q, 0, tVi))), cy: lerp(1150, 1170, ease(seg(q, 0, tVi))) }))],
        [tVi - 0.2, (cc, q) => beach37(cc, t, NX37(DAY37, { boatsFar: true, z: lerp(1.12, 1.18, ease(seg(q, 0, tAl - tVi))), cy: 1330, haul: lerp(0.3, 0.55, ease(seg(q, 0, tAl - tVi))),
          walkers: c2 => { [[160, 200, 0, 1, 0.6], [330, 260, 1, 1, 0.7], [860, 230, 2, -1, 0]].forEach(([x, dy, i, dr, rc], j) => onSand37(c2, FISHER37[i], x, dy, { T: t + j, dir: dr, reach: rc })); } }))],
        [tAl - 0.2, (cc, q) => bay37(cc, t, NX37(GOLD37, { z: lerp(1.12, 1.16, ease(seg(q, 0, tSa - tAl))), cy: 1150, light: 0.25 * ramp(q, 0.2, 0.8), lightX: 760, lightW: 420 }))],
        [tSa - 0.3, (cc, q) => bay37(cc, t, NX37(MORN37, { z: lerp(1.3, 1.36, ease(seg(q, 0, d - tSa))), cx: 420, cy: 1240,
          walkers: c2 => { [[1250, -40, 0], [1280, -150, 3], [1320, -90, 2], [1360, -200, 1]].forEach(([y, dx, i], j) => { const dist = 30 + q * 50 + j * 9, x = shoreX37(y) + dx - dist * 0.8, h = hY37(y); fig(c2, i === 3 ? WOMAN37 : FISHER37[i], { x, y, h, dir: -1, t: t + j, light: 1, wind: 0.3, ink: 0.6, walk: stepOf(dist, h) }); }); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tVi - 0.4, 0.25)); quote2(c, 'AU BORD DE LA MER,', 'AYLA', a1 * ramp(t, tMe - 0.6, 0.3), 260, 72, 120 * ramp(t, tAy - 0.5, 0.3) + 0.01); caption(c, 'selon les exégètes — l\'actuelle Aqaba', 470, a1 * ramp(t, tAy, 0.3), 32);
      const a2 = ramp(t, tVi - 0.2, 0.25) * (1 - ramp(t, tAl - 0.4, 0.25)); quote2(c, 'ILS VIVAIENT', 'DE LA PÊCHE', a2, 260, 84, 100 * ramp(t, tPe - 0.5, 0.3) + 0.01);
      const a3 = ramp(t, tAl - 0.2, 0.25) * (1 - ramp(t, tSa - 0.5, 0.25)); quote2(c, 'UNE SEULE CHOSE', 'INTERDITE', a3, 260, 84, 104 * ramp(t, tCh - 0.5, 0.3) + 0.01);
      const a4 = ramp(t, tSa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a4 * 1.3); arabic(c, 'السبت', 240, a4, 120); bigWord27(c, 'PÊCHER LE SAMEDI', 370, a4, 80, '#f6c453'); caption(c, 'le jour du sabbat', 440, a4 * ramp(t, tSb - 0.3, 0.3), 36);
      week37(c, 5, a4 * ramp(t, tSa - 0.1, 0.3), 620);
    },
  },
  // 4. the test: « on the day of their Sabbath their fish came to them, visible on the surface; and on the other days they did not come. Thus did We test them » (Al-A'raf 163)
  test: {
    grade: 'rgba(230,215,190,0.06)',
    draw(c, t, d) {
      const tEp = at('test', "l'epreuve", 0, 1.0), tCo = at('test', 'coran', 0, 2.0), tSa = at('test', 'sabbat', 0, 3.4), tPo = at('test', 'poissons', 0, 4.4), tFl = at('test', 'fleur', 0, 5.6), tAu = at('test', 'autres', 0, 7.2), tVe = at('test', 'venaient', 1, 8.6), tAi = at('test', 'ainsi', 0, 9.8), tEv = at('test', 'eprouvions', 0, 10.6);
      shots(c, t, [
        [0, (cc, q) => beach37(cc, t, NX37(MORN37, { z: lerp(1.08, 1.12, ease(seg(q, 0, tSa))), cy: 1250, fish: 0.1 * ramp(q, 0.4, 1.0),
          walkers: c2 => { onSand37(c2, FISHER37[0], 300, 230, { T: t, dir: 1 }); onSand37(c2, FISHER37[3], 760, 260, { T: t + 1, dir: -1 }); } }))],
        [tSa - 0.2, (cc, q) => beach37(cc, t, NX37(MORN37, { z: lerp(1.12, 1.4, ease(seg(q, 0, tAu - tSa))), cy: lerp(1260, 1300, ease(seg(q, 0, tAu - tSa))), fish: lerp(0.2, 1, ease(seg(q, tPo - tSa - 0.4, tFl - tSa + 0.6))),
          walkers: c2 => { onSand37(c2, FISHER37[0], 300, 230, { T: t, dir: 1, reach: 0.25 * ramp(q, tFl - tSa, 0.6) }); onSand37(c2, FISHER37[3], 760, 260, { T: t + 1, dir: -1 }); } }))],
        [tAu - 0.2, (cc, q) => beach37(cc, t, NX37(GREY37, { z: lerp(1.12, 1.16, ease(seg(q, 0, tAi - tAu))), cy: 1260,
          walkers: c2 => { onSand37(c2, FISHER37[1], 520, 250, { T: t, dir: 1, reach: 0.7 }); } }))],
        [tAi - 0.3, (cc, q) => bay37(cc, t, NX37(DUSK37, { z: lerp(1.04, 1.08, ease(seg(q, 0, d - tAi))), cy: 1170, fish: 0.08, lamp: 0.5 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSa - 0.4, 0.25)); quote2(c, 'ALORS VINT', 'L\'ÉPREUVE', a1, 260, 76, 120 * ramp(t, tEp - 0.5, 0.3) + 0.01);
      const a2 = ramp(t, tSa - 0.2, 0.25) * (1 - ramp(t, tAu - 0.4, 0.25)); topShade(c, a2 * 1.3); arabic(c, 'تأتيهم حيتانهم يوم سبتهم شرعا', 230, a2, 70);
      bigWord27(c, '« LEURS POISSONS VENAIENT À EUX', 340, a2 * ramp(t, tPo - 0.5, 0.3), 46); bigWord27(c, 'À FLEUR D\'EAU »', 420, a2 * ramp(t, tFl - 0.4, 0.3), 76, '#f6c453'); caption(c, 'Al-A\'raf, verset 163', 485, a2, 28);
      week37(c, 5, a2, 620);
      const a3 = ramp(t, tAu - 0.2, 0.25) * (1 - ramp(t, tAi - 0.5, 0.25)); quote2(c, '« ET LES AUTRES JOURS,', 'ILS NE VENAIENT PAS »', a3, 260, 66, 72 * ramp(t, tVe - 0.6, 0.3) + 0.01);
      week37(c, lerp(6, 10, ease(seg(t, tAu, tAi - 0.2))) % 7, a3, 620);
      const a4 = ramp(t, tAi - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a4 * 1.3); arabic(c, 'كذلك نبلوهم', 250, a4, 120); bigWord27(c, '« AINSI LES ÉPROUVIONS-NOUS »', 380, a4 * ramp(t, tEv - 0.6, 0.3), 58, '#f6c453');
    },
  },
  // 5. the trick (according to the exegetes): nets set on Friday, lifted on Sunday full of fish; « we did not fish on Saturday »
  ruse: {
    grade: 'rgba(230,200,180,0.06)',
    draw(c, t, d) {
      const tRu = at('ruse', 'ruse', 0, 1.2), tEx = at('ruse', 'exegetes', 0, 2.4), tTe = at('ruse', 'tendaient', 0, 3.2), tVe = at('ruse', 'vendredi', 0, 4.6), tRl = at('ruse', 'relevaient', 0, 5.8), tDi = at('ruse', 'dimanche', 0, 6.8), tPl = at('ruse', 'pleins', 0, 7.6), tNo = at('ruse', 'nous', 0, 9.4), tSa = at('ruse', 'samedi', 0, 11.0), tDs = at('ruse', 'disaient', 0, 11.8);
      const tS = tVe + 0.7; // a short Saturday shot between Friday and Sunday
      shots(c, t, [
        [0, (cc, q) => beach37(cc, t, NX37(DUSK37, { z: lerp(1.5, 1.56, ease(seg(q, 0, tTe))), cx: 420, cy: 1450,
          walkers: c2 => { onSand37(c2, TRANS37[0], 300, 240, { T: t, dir: 1 }); onSand37(c2, TRANS37[1], 520, 250, { T: t + 1, dir: -1, reach: 0.3 }); whisper33(c2, 360, bY37(300, 240) - bH37(bY37(300, 240)) * 0.88, 1.2, t, 1, ramp(q, tRu - 0.6, 0.4)); } }))],
        [tTe - 0.2, (cc, q) => beach37(cc, t, NX37(DUSK37, { z: lerp(1.1, 1.14, ease(seg(q, 0, tS - tTe))), cy: 1300, net: lerp(0.3, 1, ease(seg(q, 0.1, tVe - tTe + 0.4))),
          walkers: c2 => { onSand37(c2, TRANS37[2], 760, 150, { T: t, dir: -1, reach: 0.8 }); onSand37(c2, TRANS37[0], 420, 210, { T: t + 1, dir: 1, armUp: 0.4 + 0.2 * Math.abs(Math.sin(t * 3)) }); } }))],
        [tS, (cc, q) => beach37(cc, t, NX37(MORN37, { z: lerp(1.2, 1.26, ease(seg(q, 0, tRl - tS + 0.4))), cy: 1330, net: 1, catch: 1, fish: 0.4 }))],
        [tRl + 0.2, (cc, q) => beach37(cc, t, NX37(DAY37, { z: lerp(1.1, 1.15, ease(seg(q, 0, tNo - tRl))), cy: 1300, haul: lerp(0.45, 1, ease(seg(q, 0.2, tPl - tRl + 0.4))),
          walkers: c2 => { [[150, 180, 0], [270, 230, 1], [880, 230, 3]].forEach(([x, dy, i], j) => onSand37(c2, TRANS37[i], x, dy, { T: t + j, dir: j < 2 ? -1 : -1, reach: j < 2 ? 0.75 : 0.3 })); } }))],
        [tNo - 0.3, (cc, q) => beach37(cc, t, NX37(DAY37, { z: lerp(1.45, 1.5, ease(seg(q, 0, d - tNo))), cx: 520, cy: 1450, haul: 1,
          walkers: c2 => { onSand37(c2, TRANS37[1], 300, 240, { T: t, dir: 1, reach: 0.4 + 0.25 * ramp(q, 0.2, 0.4) }); onSand37(c2, TRANS37[3], 820, 250, { T: t + 1, dir: -1 }); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tTe - 0.4, 0.25)); quote2(c, 'CERTAINS TROUVÈRENT', 'UNE RUSE', a1, 260, 72, 120 * ramp(t, tRu - 0.5, 0.3) + 0.01); caption(c, 'selon les exégètes', 470, a1 * ramp(t, tEx - 0.3, 0.3), 34);
      const a2 = ramp(t, tTe - 0.2, 0.25) * (1 - seg(t, tNo - 0.6, tNo - 0.3)); quote2(c, t < tRl ? 'ILS TENDAIENT LEURS FILETS' : 'ET LES RELEVAIENT', t < tRl ? 'LE VENDREDI' : 'LE DIMANCHE, PLEINS', a2, 260, t < tRl ? 58 : 66, 80);
      week37(c, lerp(lerp(4, 5, ease(seg(t, tS - 0.2, tS + 0.3))), 6, ease(seg(t, tRl, tRl + 0.5))), a2 * ramp(t, tVe - 0.5, 0.3), 620);
      const a3 = ramp(t, tNo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, '« NOUS N\'AVONS PAS PÊCHÉ', 'LE SAMEDI »', a3, 260, 62, 104 * ramp(t, tSa - 0.5, 0.3) + 0.01);
    },
  },
  // 6. the village split in three: those who disobeyed, those who warned, those who kept silent and said « why do you exhort a people whom Allah will destroy? » (Al-A'raf 164)
  groups: {
    grade: 'rgba(240,215,185,0.06)',
    draw(c, t, d) {
      const tTr = at('groups', 'trois', 0, 1.6), tDe = at('groups', 'desobeissaient', 0, 3.0), tGa = at('groups', 'garde', 0, 5.6), tTa = at('groups', 'taisaient', 0, 7.4), tPo = at('groups', 'pourquoi', 0, 9.2), tDt = at('groups', 'detruire', 0, 12.0);
      const K = q => { const T0 = tDe - 0.2; return [lerp(0.35, 1, ramp(q + T0, tDe - 0.3, 0.3) * (1 - ramp(q + T0, tGa - 0.6, 0.3))), lerp(0.35, 1, ramp(q + T0, tGa - 0.6, 0.3) * (1 - ramp(q + T0, tTa - 0.5, 0.3))), lerp(0.35, 1, ramp(q + T0, tTa - 0.5, 0.3))]; };
      shots(c, t, [
        [0, (cc, q) => bay37(cc, t, NX37(GOLD37, { z: lerp(1.15, 1.2, ease(seg(q, 0, tDe))), cx: 420, cy: 1200 }))],
        [tDe - 0.2, (cc, q) => beach37(cc, t, NX37(GOLD37, { z: lerp(1.04, 1.08, ease(seg(q, 0, tPo - tDe))), cy: 1360, walkers: groups37(t, { k: K(q), warn: lerp(0.3, 0.75, ramp(q, tGa - tDe - 0.4, 0.5)), boast: 0.3 }) }))],
        [tPo - 0.3, (cc, q) => beach37(cc, t, NX37(GOLD37, { z: lerp(1.5, 1.55, ease(seg(q, 0, d - tPo))), cx: 840, cy: 1440, walkers: groups37(t, { k: [0.35, 0.8, 1], talk: lerp(0.3, 0.75, ramp(q, 0.3, 0.5)), warn: 0.6 }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tDe - 0.4, 0.25)); quote2(c, 'LE VILLAGE', 'SE DIVISA EN TROIS', a1, 260, 84, 84 * ramp(t, tTr - 0.6, 0.3) + 0.01);
      const a2 = ramp(t, tDe - 0.2, 0.25) * (1 - ramp(t, tPo - 0.5, 0.25));
      [['CEUX QUI DÉSOBÉISSAIENT', tDe, tGa], ['CEUX QUI METTAIENT EN GARDE', tGa, tTa], ['CEUX QUI SE TAISAIENT', tTa, 99]].forEach(([w, t0, t1], i) => { const a = a2 * ramp(t, t0 - 0.4, 0.25) * (1 - ramp(t, t1 - 0.5, 0.25)); if (a > 0) { topShade(c, a * 1.2); bigWord27(c, `${i + 1}`, 250, a, 120, '#f6c453'); bigWord27(c, w, 380, a, 58); } });
      const a3 = ramp(t, tPo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.3); arabic(c, 'لم تعظون قوما الله مهلكهم', 230, a3, 74);
      bigWord27(c, '« POURQUOI EXHORTEZ-VOUS DES GENS', 340, a3, 42); bigWord27(c, 'QU\'ALLAH VA DÉTRUIRE ? »', 415, a3 * ramp(t, tDt - 0.8, 0.3), 64, '#f6c453'); caption(c, 'Al-A\'raf, verset 164', 480, a3, 28);
    },
  },
  // 7. « an excuse before your Lord, and perhaps they will fear Him » (Al-A'raf 164); according to the reports they built a wall to separate themselves
  reply: {
    grade: 'rgba(255,215,175,0.07)',
    draw(c, t, d) {
      const tEx = at('reply', 'excuse', 0, 2.4), tSe = at('reply', 'seigneur', 0, 3.6), tCr = at('reply', 'craindront', 0, 6.0), tRe = at('reply', 'recits', 0, 7.6), tMu = at('reply', 'mur', 0, 9.2), tSp = at('reply', 'separer', 0, 10.2);
      shots(c, t, [
        [0, (cc, q) => beach37(cc, t, NX37(GOLD37, { z: lerp(1.55, 1.62, ease(seg(q, 0, tRe))), cx: 570, cy: 1430, light: 0.25 * ramp(q, tSe - 0.4, 0.8), lightX: 580, lightW: 300,
          walkers: groups37(t, { k: [0.35, 1, 0.6], warn: 0.3, warn2: lerp(0.3, 0.7, ramp(q, 0.3, 0.6)) }) }))],
        [tRe - 0.2, (cc, q) => wallSet37(cc, t, NX37(GOLD37, { sky: 'gold', sunX: 260, sunY: 1000, z: lerp(1.1, 1.15, ease(seg(q, 0, tSp - tRe))), cy: 1380, build: lerp(0.25, 0.8, ease(seg(q, 0, tSp - tRe + 0.6))), netRoof: false,
          walkers: c2 => { fig(c2, WARN37[0], { x: 360, y: 1720, h: 520, dir: 1, t, light: 1, wind: 0.2, ink: 0.7, reach: lerp(0.4, 0.9, Math.abs(Math.sin(t * 1.4))) });
            const dist = 40 + q * 90, x = 1160 - dist; fig(c2, WARN37[2], { x, y: 1780, h: 560, dir: -1, t: t + 1, light: 1, wind: 0.2, ink: 0.7, walk: stepOf(dist, 560), lantern: false });
            c2.fillStyle = '#a87a4e'; c2.fillRect(x - 70, 1780 - 560 * 0.62, 50, 28); c2.strokeStyle = '#6a4a2a'; c2.lineWidth = 2; c2.strokeRect(x - 70, 1780 - 560 * 0.62, 50, 28); } }))],
        [tSp - 0.3, (cc, q) => bay37(cc, t, NX37(GOLD37, { wall: lerp(0.5, 1, ease(seg(q, 0, d - tSp))), z: lerp(1.55, 1.45, ease(seg(q, 0, d - tSp))), cx: 260, cy: 1200 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tRe - 0.4, 0.25)); topShade(c, a1 * 1.3); arabic(c, 'معذرة إلى ربكم ولعلهم يتقون', 230, a1, 70);
      bigWord27(c, '« POUR AVOIR UNE EXCUSE', 340, a1 * ramp(t, tEx - 0.6, 0.3), 56); bigWord27(c, 'DEVANT VOTRE SEIGNEUR »', 415, a1 * ramp(t, tSe - 0.5, 0.3), 60, '#f6c453'); caption(c, 'Al-A\'raf, verset 164', 480, a1, 28);
      const a2 = ramp(t, tRe - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, 'ILS BÂTIRENT UN MUR', 'POUR SE SÉPARER D\'EUX', a2, 260, 70, 64 * ramp(t, tSp - 0.6, 0.3) + 0.01); caption(c, 'selon les récits', 470, a2, 32);
    },
  },
  // 8. the promise kept: one morning, on the other side of the wall, no door opened; not a sound; they climbed the wall and looked
  wall: {
    grade: 'rgba(200,200,215,0.06)',
    draw(c, t, d) {
      const tMa = at('wall', 'matin', 0, 0.6), tCo = at('wall', 'cote', 0, 1.6), tPo = at('wall', 'porte', 0, 3.2), tOu = at('wall', "s'ouvrit", 0, 3.8), tBr = at('wall', 'bruit', 0, 5.0), tVo = at('wall', 'voix', 0, 6.0), tGr = at('wall', 'grimperent', 0, 7.4), tRg = at('wall', 'regarderent', 0, 9.2);
      shots(c, t, [
        [0, (cc, q) => bay37(cc, t, NX37(GREY37, { wall: 1, z: lerp(1.5, 1.7, ease(seg(q, 0, tPo))), cx: lerp(260, 200, ease(seg(q, 0, tPo))), cy: 1190, fg: false }))],
        [tPo - 0.3, (cc, q) => streetSet37(cc, t, { z: lerp(1.05, 1.15, ease(seg(q, 0, tGr - tPo))), cy: lerp(1300, 1330, ease(seg(q, 0, tGr - tPo))) })],
        [tGr - 0.3, (cc, q) => wallSet37(cc, t, NX37(SKYW37, { z: lerp(1.08, 1.18, ease(seg(q, 0, d - tGr))), cx: 600, cy: lerp(1400, 1300, ease(seg(q, 0, d - tGr))), walkers: climbers37(t, ease(seg(q, 0.1, tRg - tGr + 0.3)), { arm: 0.3, third: true }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPo - 0.5, 0.25)); quote2(c, 'UN MATIN,', 'DE L\'AUTRE CÔTÉ DU MUR…', a1, 260, 84, 66 * ramp(t, tCo - 0.5, 0.3) + 0.01);
      const a2 = ramp(t, tPo - 0.3, 0.25) * (1 - ramp(t, tBr - 0.5, 0.25)); quote2(c, 'AUCUNE PORTE', 'NE S\'OUVRIT', a2, 260, 84, 96 * ramp(t, tOu - 0.5, 0.3) + 0.01);
      const a3 = ramp(t, tBr - 0.3, 0.25) * (1 - ramp(t, tGr - 0.5, 0.25)); quote2(c, 'PAS UN BRUIT,', 'PAS UNE VOIX', a3, 260, 84, 92 * ramp(t, tVo - 0.5, 0.3) + 0.01);
      const a4 = ramp(t, tGr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, 'ILS GRIMPÈRENT SUR LE MUR', '…ET REGARDÈRENT', a4, 260, 60, 84 * ramp(t, tRg - 0.6, 0.3) + 0.01);
    },
  },
  // 9. PEAK — « when they exceeded the limits of what was forbidden, We said to them: be apes, despised » (Al-A'raf 166); according to the reports they still knew their relatives… and wept
  apes: {
    grade: 'rgba(190,195,215,0.07)',
    draw(c, t, d) {
      const tAl = at('apes', 'allah', 0, 0.4), tBo = at('apes', 'bornes', 0, 3.0), tSo = at('apes', 'soyez', 0, 4.8), tSi = at('apes', 'singes', 0, 5.8), tMe = at('apes', 'meprises', 0, 6.6), tRe = at('apes', 'recits', 0, 8.6), tRc = at('apes', 'reconnaissaient', 0, 9.4), tPr = at('apes', 'proches', 0, 10.8), tPl = at('apes', 'pleuraient', 0, 12.6);
      shots(c, t, [
        [0, (cc, q) => wallSet37(cc, t, NX37(SKYW37, { z: lerp(1.25, 1.75, ease(seg(q, 0, tSo))), cx: lerp(600, 520, ease(seg(q, 0, tSo))), cy: lerp(1300, 1120, ease(seg(q, 0, tSo))), walkers: climbers37(t, 1, { arm: 0.3, third: true }) }))],
        [tSo - 0.3, (cc, q) => wallSet37(cc, t, NX37(SKYW37, { z: lerp(1.85, 1.95, ease(seg(q, 0, tRe - tSo))), cx: 560, cy: 1040, apes: ramp(q, tSi - tSo - 0.4, 1.2), tint: `rgba(20,24,40,${0.12 * ramp(q, 0.5, 1)})` }))],
        [tRe - 0.3, (cc, q) => streetSet37(cc, t, { z: lerp(1.1, 1.2, ease(seg(q, 0, tPl - tRe))), cy: lerp(1360, 1400, ease(seg(q, 0, tPl - tRe))), netHeap: true,
          watchers: watchers37(t, 1, { rise: ease(seg(q, 0, 0.8)), reach: 0.4 * ramp(q, tPr - tRe - 0.4, 0.6) }),
          walkers: c2 => { ape37(c2, 560, 1700, 1.35, t, { dir: -1, look: 1, rim: 0.7 }); const dist = 30 + q * 50; ape37(c2, 1000 - dist, 1840, 1.5, t + 1, { pose: 'walk', dir: -1, walk: dist / 90, rim: 0.6 }); } })],
        [tPl - 0.4, (cc, q) => streetSet37(cc, t, { z: lerp(1.45, 1.52, ease(seg(q, 0, d - tPl))), cx: 580, cy: 1320, tint: `rgba(18,22,40,${0.18 * ramp(q, 0.3, 1.2)})`,
          watchers: watchers37(t, 1, { reach: 0.4 }), walkers: c2 => { ape37(c2, 560, 1700, 1.35, t, { dir: -1, look: 0.4 * (1 - ramp(q, 0.4, 1)), bow: ramp(q, 0.4, 1), rim: 0.7 }); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSo - 0.5, 0.25)); quote2(c, '« QUAND ILS DÉPASSÈRENT', 'LES BORNES… »', a1, 260, 62, 92 * ramp(t, tBo - 0.5, 0.3) + 0.01);
      const a2 = ramp(t, tSo - 0.3, 0.25) * (1 - ramp(t, tRe - 0.5, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'كونوا قردة خاسئين', 250, a2, 116);
      bigWord27(c, '« SOYEZ DES SINGES', 380, a2 * ramp(t, tSi - 0.6, 0.3), 76); bigWord27(c, 'MÉPRISÉS »', 470, a2 * ramp(t, tMe - 0.5, 0.3), 92, '#f6c453'); caption(c, 'Al-A\'raf, verset 166', 535, a2, 28);
      const a3 = ramp(t, tRe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, 'ILS RECONNAISSAIENT', 'ENCORE LEURS PROCHES…', a3 * (1 - ramp(t, tPl - 0.5, 0.25)), 260, 68, 68 * ramp(t, tPr - 0.6, 0.3) + 0.01); caption(c, 'selon les récits (Ibn Abbas, cité par Ibn Kathir)', 470, a3 * (1 - ramp(t, tPl - 0.5, 0.25)), 28);
      const a4 = ramp(t, tPl - 0.4, 0.3) * (1 - seg(t, d - 0.4, d)); quote2(c, '…ET ILS', 'PLEURAIENT', a4, 260, 72, 120);
    },
  },
  // 10. the question: those who warned were saved, the wrongdoers were seized (Al-A'raf 165); and those who kept silent? the Qur'an does not say; Ibn Abbas hesitated, then leaned toward their salvation
  question: {
    grade: 'rgba(240,215,185,0.07)',
    draw(c, t, d) {
      const tGa = at('question', 'garde', 0, 3.0), tSv = at('question', 'sauves', 0, 3.8), tIn = at('question', 'injustes', 0, 5.2), tSs = at('question', 'saisis', 0, 6.0), tTa = at('question', 'taisaient', 0, 8.0), tS2 = at('question', 'sauves', 1, 9.0), tPu = at('question', 'punis', 0, 9.8), tRi = at('question', 'rien', 0, 11.6), tIb = at('question', 'ibn', 0, 12.4), tHe = at('question', 'hesita', 0, 13.4), tSa = at('question', 'salut', 0, 16.4);
      shots(c, t, [
        [0, (cc, q) => beach37(cc, t, NX37(MORN37, { z: lerp(1.5, 1.56, ease(seg(q, 0, tIn))), cx: 570, cy: 1430, light: 0.35 * ramp(q, tSv - 0.4, 0.6), lightX: 580, lightW: 320, walkers: groups37(t, { k: [0.35, 1, 0.35], warn: 0.5 }) }))],
        [tIn - 0.3, (cc, q) => wallSet37(cc, t, NX37(SKYW37, { z: lerp(1.9, 1.98, ease(seg(q, 0, tTa - tIn))), cx: 560, cy: 1040, apes: 1, tint: 'rgba(20,24,40,0.12)' }))],
        [tTa - 0.3, (cc, q) => beach37(cc, t, NX37(MORN37, { z: lerp(1.5, 1.6, ease(seg(q, 0, tIb - tTa))), cx: 900, cy: 1440, walkers: groups37(t, { k: [0.35, 0.35, 1] }) }))],
        [tIb - 0.3, (cc, q) => bay37(cc, t, NX37(DUSK37, { wall: 1, z: lerp(1.08, 1.13, ease(seg(q, 0, d - tIb))), cy: 1170, light: 0.25 * ramp(q, tSa - tIb - 0.6, 0.8), lightX: 360, lightW: 420 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tIn - 0.5, 0.25)); topShade(c, a1 * 1.3); arabic(c, 'أنجينا الذين ينهون عن السوء', 230, a1, 70); bigWord27(c, 'CEUX QUI METTAIENT EN GARDE', 345, a1 * ramp(t, tGa - 0.6, 0.3), 50); bigWord27(c, 'FURENT SAUVÉS', 430, a1 * ramp(t, tSv - 0.4, 0.3), 84, '#f6c453'); caption(c, 'Al-A\'raf, verset 165', 495, a1, 28);
      const a2 = ramp(t, tIn - 0.3, 0.25) * (1 - ramp(t, tTa - 0.5, 0.25)); quote2(c, 'LES INJUSTES', 'FURENT SAISIS', a2, 260, 84, 92 * ramp(t, tSs - 0.5, 0.3) + 0.01);
      const a3 = ramp(t, tTa - 0.3, 0.25) * (1 - ramp(t, tIb - 0.5, 0.25)); topShade(c, a3 * 1.4); bigWord27(c, 'ET CEUX QUI SE TAISAIENT ?', 270, a3, 60);
      bigWord27(c, 'SAUVÉS', 400, a3 * ramp(t, tS2 - 0.4, 0.3), 100, '#f6c453'); bigWord27(c, 'OU PUNIS ?', 510, a3 * ramp(t, tPu - 0.4, 0.3), 100, '#f6c453');
      caption(c, 'ta réponse en commentaire', 590, a3 * ramp(t, tPu + 0.3, 0.3) * (1 - ramp(t, tRi - 0.4, 0.25)), 36); caption(c, 'le Coran n\'en dit rien', 590, a3 * ramp(t, tRi - 0.3, 0.3), 36);
      const a4 = ramp(t, tIb - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, 'IBN ABBAS HÉSITA…', 'PUIS PENCHA POUR LEUR SALUT', a4, 260, 72, 56 * ramp(t, tSa - 1.4, 0.3) + 0.01); caption(c, 'selon les récits rapportés par Ibn Kathir', 470, a4, 30);
    },
  },
  // 11. the lesson: it was not the sea that ruined them, it was the trick; you can deceive people, never Allah; and before evil, do not keep silent
  lesson: {
    grade: 'rgba(255,215,175,0.08)',
    draw(c, t, d) {
      const tMe = at('lesson', 'mer', 0, 1.0), tRu = at('lesson', 'ruse', 0, 3.0), tTr = at('lesson', 'tromper', 0, 4.4), tJa = at('lesson', 'jamais', 0, 5.8), tVo = at('lesson', 'voit', 0, 7.2), tEx = at('lesson', 'excuses', 0, 9.2), tDe = at('lesson', 'devant', 0, 10.4), tTa = at('lesson', 'tais', 0, 12.0);
      shots(c, t, [
        [0, (cc, q) => beach37(cc, t, NX37(MORN37, { z: lerp(1.08, 1.13, ease(seg(q, 0, tTr))), cy: 1250, fish: 0.2, net: 0.15 }))],
        [tTr - 0.2, (cc, q) => bay37(cc, t, NX37(GOLD37, { z: lerp(1.12, 1.17, ease(seg(q, 0, tDe - tTr))), cy: 1170, light: 0.3 * ramp(q, tJa - tTr - 0.4, 0.8), lightX: 540, lightW: 600 }))],
        [tDe - 0.3, (cc, q) => beach37(cc, t, NX37(MORN37, { z: lerp(1.35, 1.3, ease(seg(q, 0, d - tDe))), cy: 1420, light: 0.3, lightX: 540, lightW: 300,
          walkers: c2 => onSand37(c2, WARN37[0], 540, 230, { T: t, dir: -1, armUp: lerp(0.2, 0.8, ramp(q, tTa - tDe - 0.6, 0.6)) }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tTr - 0.4, 0.25)); quote2(c, 'CE N\'EST PAS LA MER…', 'C\'EST LA RUSE', a1 * ramp(t, tMe - 0.6, 0.3), 260, 72, 110 * ramp(t, tRu - 0.5, 0.3) + 0.01);
      const a2 = ramp(t, tTr - 0.2, 0.25) * (1 - ramp(t, tDe - 0.5, 0.25)); quote2(c, 'ON PEUT TROMPER LES GENS,', 'JAMAIS ALLAH', a2, 260, 60, 100 * ramp(t, tJa - 0.5, 0.3) + 0.01);
      caption(c, 'Il voit ce qu\'il y a derrière nos excuses', 470, a2 * ramp(t, tVo - 0.3, 0.3), 36);
      const a3 = ramp(t, tDe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.4); bigWord27(c, 'DEVANT LE MAL,', 300, a3, 80); bigWord27(c, 'NE TE TAIS PAS', 420, a3 * ramp(t, tTa - 0.6, 0.3), 110, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(210,190,170,0.06)',
    draw(c, t, d) {
      hero37(c, 60 + t, { z: lerp(1.26, 1.22, seg(t, 0, d)), cy: lerp(1250, 1240, seg(t, 0, d)), people: 1 });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaText37(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(210,190,170,0.06)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero37(c, 60 + cd + t, { z: lerp(1.22, 1.19, seg(t, 0, d - 0.8)), cy: lerp(1240, 1232, seg(t, 0, d - 0.8)), people: 1 }); }
      else hero37(c, 0, { people: 1 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaText37(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts37(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      wallSet37(c, 3, NX37(SKYW37, { z: 1.7, cx: 540, cy: 1010, apes: 1 }));
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag37(c, 1);
      textS(c, 'ILS ONT PÊCHÉ', 250, 1, '700 104px Lora', 104, '#fff6e0', 24);
      textGlow(c, 'LE SAMEDI', W / 2, 372, '700 112px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et ils sont devenus des singes', W / 2, 475, 'italic 500 54px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'أصحاب السبت', 1650, 1, 120);
      textGlow(c, 'Les gens du Sabbat', W / 2, 1790, 'italic 500 54px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
