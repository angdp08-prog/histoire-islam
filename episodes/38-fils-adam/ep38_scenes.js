
// ---------- episode 38 scenes
const ALTS38 = () => hY38(ALT38.y) / 300; // altar scale
const ramPt38 = () => { const s = ALTS38(); return [ALT38.x + 64 * s, ALT38.y - 92 * s]; };
const sheafPt38 = () => { const s = ALTS38(); return [ALT38.x - 66 * s, ALT38.y - 92 * s]; };
const BODY38 = { x: 770, y: 1630 }, DIG38 = { x: 1010, y: 1650 }, QK38 = { x: 540, y: 1610 }; // night: the body, the crow's hollow, Qabil kneeling
const DUSKR38 = Object.assign({}, DUSK38, { tint: 'rgba(90,20,10,0.10)' });
// Qabil kneeling (bowed forward by `bow` radians around his knees)
function kneelQ38(c, x, y, T, o = {}) { const h = hY38(y) * (o.hk || 1); lean(c, x, y, (o.bow || 0) * (o.dir || 1), () => fig(c, QABIL38, Object.assign({ x, y, h, dir: 1, t: T, pose: 'kneel', light: o.light === undefined ? 0.8 : o.light, wind: 0.2, ink: 0.7 }, o))); }
const nightProps38 = (T, o = {}) => c => { covered38(c, BODY38.x, BODY38.y, hY38(BODY38.y) / 300 * 0.95, T, { night: o.nt === undefined ? 0.85 : o.nt, dir: -1 }); if (o.dig) hollow38(c, DIG38.x, DIG38.y, hY38(DIG38.y) / 300 * 0.9, o.dig, o.nt === undefined ? 0.85 : o.nt); };

const SCENES = {
  // 1. HOOK — the two sons of Adam presented an offering to Allah… and it ended in the very first murder of mankind (Al-Ma'ida 27-31)
  hook: {
    grade: 'rgba(230,190,150,0.06)',
    draw(c, t, d) {
      const tOf = at('hook', 'offrande', 0, 2.6), tTe = at('hook', 'termine', 0, 4.6), tPr = at('hook', 'premier', 0, 5.8), tMe = at('hook', 'meurtre', 0, 6.2);
      shots(c, t, [
        [0, (cc, q) => hero38(cc, t, { z: lerp(1.28, 1.36, ease(seg(q, 0, tTe))), cy: lerp(1330, 1345, ease(seg(q, 0, tTe))), fire: seg(q, tOf - 1.2, tOf + 2.6) })],
        [tTe - 0.3, (cc, q) => land38(cc, t, NX38(DUSKR38, { z: lerp(1.3, 1.42, ease(seg(q, 0, d - tTe))), cx: 560, cy: lerp(1330, 1310, ease(seg(q, 0, d - tTe))), ram: 0, scorch: 0.6, crow: q < 0.63 ? 'look' : null, alert: true,
          props: c2 => staff38(c2, 640, 1640, hY38(1640) / 300 * 0.9),
          walkers: c2 => { onLand38(c2, QABIL38, 300, 1600, { T: t, dir: 1, light: 0.75 }); const [x0, y0] = perch38(); crowPath38(c2, t, seg(q, 0.6, 3.2), x0, y0 - 30, -200, 760, 0.85, 1.4, { arc: 160 }); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts38(c, 1 - ramp(t, tTe - 0.5, 0.25));
      const a2 = ramp(t, tTe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, '…ET LE TOUT PREMIER', 'MEURTRE DE L\'HUMANITÉ', a2, 260, 70, 76 * ramp(t, tMe - 0.5, 0.3) + 0.01); seriesTag38(c, a2);
      caption(c, 'sourate Al-Ma\'ida, versets 27 à 31', 470, a2 * ramp(t, tPr, 0.3), 30);
    },
  },
  // 2. a story of the Qur'an, sura Al-Ma'ida; the open loop: after the crime, a simple crow gave the killer the hardest of lessons
  promise: {
    grade: 'rgba(255,205,165,0.07)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.0), tSo = at('promise', 'sourate', 0, 2.0), tCr = at('promise', 'crime', 0, 4.4), tCb = at('promise', 'corbeau', 0, 6.0), tDo = at('promise', 'donne', 0, 6.8), tLe = at('promise', 'lecons', 0, 8.6);
      const [px, py] = perch38();
      shots(c, t, [
        [0, (cc, q) => land38(cc, t, NX38(GOLD38, { z: lerp(1.0, 1.06, ease(seg(q, 0, tCr))), cx: lerp(520, 560, ease(seg(q, 0, tCr))), cy: 1180, crow: 'perch', camp: true }))],
        [tCr - 0.3, (cc, q) => land38(cc, t, NX38(DUSK38, { z: lerp(2.6, 2.9, ease(seg(q, 0, tDo - tCr))), cx: px - 40, cy: py + 120, crow: q > tCb - tCr - 0.2 ? 'look' : 'perch', fg: false }))],
        [tDo - 0.2, (cc, q) => land38(cc, t, NX38(NIGHT38, { z: lerp(2.2, 2.35, ease(seg(q, 0, d - tDo))), cx: DIG38.x - 40, cy: DIG38.y - 130, ram: 0, scorch: 0.4, flock: false, fg: false,
          props: c2 => hollow38(c2, DIG38.x, DIG38.y, hY38(DIG38.y) / 300 * 0.9, lerp(0.3, 0.6, q / 4), 0.85),
          walkers: c2 => crow38(c2, DIG38.x + 70, DIG38.y + 4, 1.7, t, { pose: 'scratch', ground: true, dir: -1, night: 0.6 }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tCr - 0.4, 0.25)); topShade(c, a0 * 1.3); arabic(c, 'المائدة', 250, a0, 140);
      bigWord27(c, 'SOURATE AL-MA\'IDA', 390, a0 * ramp(t, tSo - 0.4, 0.3), 80, '#f6c453'); caption(c, 'une histoire du Coran — versets 27 à 32', 470, a0 * ramp(t, tCo - 0.2, 0.3), 32); seriesTag38(c, a0);
      const a1 = ramp(t, tCr - 0.2, 0.25) * (1 - ramp(t, tDo - 0.5, 0.25)); quote2(c, 'APRÈS LE CRIME,', 'UN SIMPLE CORBEAU', a1, 260, 76, 92 * ramp(t, tCb - 0.6, 0.3) + 0.01);
      const a2 = ramp(t, tDo - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, 'LUI A DONNÉ', 'LA PLUS DURE DES LEÇONS', a2, 260, 80, 72 * ramp(t, tLe - 0.8, 0.3) + 0.01);
    },
  },
  // 3. at the dawn of mankind, Adam (peace be upon him) had sons; according to the exegetes two of them were Habil and Qabil; Habil kept the flocks, Qabil tilled the land
  brothers: {
    grade: 'rgba(255,215,175,0.07)',
    draw(c, t, d) {
      const tAd = at('brothers', 'adam', 0, 1.6), tFi = at('brothers', 'fils', 0, 4.0), tEx = at('brothers', 'exegetes', 0, 5.2), tHa = at('brothers', 'habil', 0, 8.0), tQa = at('brothers', 'qabil', 0, 8.8),
        tH2 = at('brothers', 'habil', 1, 9.6), tTr = at('brothers', 'troupeaux', 0, 10.6), tQ2 = at('brothers', 'qabil', 1, 11.4), tCu = at('brothers', 'cultivait', 0, 12.0);
      shots(c, t, [
        [0, (cc, q) => land38(cc, t, NX38(DAWN38, { z: lerp(2.3, 2.45, ease(seg(q, 0, tEx))), cx: 40, cy: 1215, camp: true, campLamp: 0.4, crow: 'perch', fg: false,
          campPeople: (c2, y, s) => { fig(c2, ADAM38, { x: 60, y: y + 30, h: hY38(y + 30), dir: 1, t, light: 1, wind: 0.2, ink: 0.5, reach: lerp(0, 0.35, ramp(q, tFi - 0.5, 0.6)) });
            fig(c2, QABIL38, { x: 175, y: y + 38, h: hY38(y + 38), dir: -1, t: t + 1, light: 1, wind: 0.2, ink: 0.5 }); fig(c2, HABIL38, { x: 255, y: y + 34, h: hY38(y + 34), dir: -1, t: t + 2, light: 1, wind: 0.2, ink: 0.5 });
            fig(c2, FAM38[0], { x: -20, y: y + 26, h: hY38(y + 26) * 0.9, dir: 1, t: t + 3, light: 1, ink: 0.5 }); fig(c2, FAM38[1], { x: 120, y: y + 22, h: hY38(y + 22) * 0.85, dir: -1, t: t + 4, light: 1, ink: 0.5, pose: 'sit' }); } }))],
        [tEx - 0.3, (cc, q) => land38(cc, t, NX38(GOLD38, { z: lerp(1.5, 1.56, ease(seg(q, 0, tH2 - tEx))), cx: 470, cy: 1470, flock: true,
          walkers: c2 => { const kq = ramp(q, tHa - tEx - 0.3, 0.4), kh = ramp(q, tQa - tEx - 0.3, 0.4);
            c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 610, 1520, 220, '#fff0c8', 0.22 * kq); glow(c2, 330, 1530, 220, '#ffd0a0', 0.22 * kh); c2.restore();
            onLand38(c2, QABIL38, 330, 1660, { T: t, dir: 1 }); onLand38(c2, HABIL38, 610, 1650, { T: t + 1, dir: -1 }); } }))],
        [tH2 - 0.2, (cc, q) => { const dist = 40 + q * 70; land38(cc, t, NX38(GOLD38, { z: 1.7, cx: 1040 + dist * 0.6, cy: 1480, flockDx: 0,
          walkers: c2 => { const y = 1640, h = hY38(y); onLand38(c2, HABIL38, 880 + dist, y, { T: t, dir: 1, walk: stepOf(dist, h), staff: true });
            [[1080, 1600, 1], [1180, 1660, 1], [1010, 1700, -1], [1270, 1620, 1]].forEach(([x, yy, dr], i) => sheep(c2, x + dist * 0.9, yy, hY38(yy) / 300 * 0.9, t + i, dr, { graze: i % 2 === 1 })); } })); }],
        [tQ2 - 0.2, (cc, q) => land38(cc, t, NX38(GOLD38, { z: lerp(1.75, 1.82, ease(seg(q, 0, d - tQ2))), cx: 330, cy: 1500,
          walkers: c2 => { const y = 1660; onLand38(c2, QABIL38, fieldX38(y) + 80, y, { T: t, dir: -1, reach: lerp(0.2, 0.8, ramp(q, tCu - tQ2 - 0.4, 0.6)) }); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tEx - 0.4, 0.25)); quote2(c, 'AU DÉBUT DE L\'HUMANITÉ', 'ADAM ET SES FILS', a1, 260, 62, 84 * ramp(t, tAd - 0.5, 0.3) + 0.01); caption(c, 'Adam, paix sur lui — le père des hommes', 470, a1 * ramp(t, tAd, 0.3), 32);
      const a2 = ramp(t, tEx - 0.2, 0.25) * (1 - ramp(t, tH2 - 0.5, 0.25)); quote2(c, 'HABIL', 'ET QABIL', a2 * ramp(t, tHa - 0.6, 0.3), 260, 110, 110 * ramp(t, tQa - 0.5, 0.3) + 0.01); caption(c, 'leurs noms : selon les exégètes', 500, a2 * ramp(t, tEx, 0.3), 32);
      const a3 = ramp(t, tH2 - 0.2, 0.25) * (1 - ramp(t, tQ2 - 0.5, 0.25)); quote2(c, 'HABIL', 'GARDAIT LES TROUPEAUX', a3, 260, 100, 76 * ramp(t, tTr - 0.6, 0.3) + 0.01);
      const a4 = ramp(t, tQ2 - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, 'QABIL', 'CULTIVAIT LA TERRE', a4, 260, 100, 84 * ramp(t, tCu - 0.5, 0.3) + 0.01);
    },
  },
  // 4. each presented an offering; according to the reports Habil his finest ram, Qabil his poorest ears of wheat; a fire came down from the sky and took Habil's offering
  offering: {
    grade: 'rgba(255,210,170,0.07)',
    draw(c, t, d) {
      const tOf = at('offering', 'offrande', 0, 1.6), tRe = at('offering', 'recits', 0, 3.4), tBe = at('offering', 'belier', 0, 5.8), tQa = at('offering', 'qabil', 0, 6.6), tEp = at('offering', 'epis', 0, 8.2),
        tFe = at('offering', 'feu', 0, 9.4), tCi = at('offering', 'ciel', 0, 10.6), tEm = at('offering', 'emporta', 0, 11.6);
      const [rx, ry] = ramPt38(), [sx, sy] = sheafPt38();
      shots(c, t, [
        [0, (cc, q) => land38(cc, t, NX38(DAWN38, { z: lerp(1.3, 1.36, ease(seg(q, 0, tRe))), cx: 480, cy: 1360, crow: 'perch',
          walkers: c2 => { onLand38(c2, QABIL38, 250, 1590, { T: t, dir: 1, pose: 'kneel', dua: q > tOf - 0.4 }); onLand38(c2, HABIL38, 690, 1584, { T: t + 1, dir: -1, pose: 'kneel', dua: q > tOf - 0.2 }); } }))],
        [tRe - 0.2, (cc, q) => land38(cc, t, NX38(DAWN38, { z: lerp(3.2, 3.4, ease(seg(q, 0, tQa - tRe))), cx: rx + 10, cy: ry - 10, fg: false, light: 0.3, lightX2: rx, lightW: 160 }))],
        [tQa - 0.2, (cc, q) => land38(cc, t, NX38(DAWN38, { z: lerp(3.4, 3.2, ease(seg(q, 0, tFe - tQa))), cx: sx - 10, cy: sy - 10, fg: false, tint: 'rgba(40,30,30,0.08)' }))],
        [tFe - 0.3, (cc, q) => hero38(cc, t, NX38(DAWN38, { z: lerp(1.3, 1.24, ease(seg(q, 0, d - tFe))), cy: 1330, fire: seg(q, 0.1, 0.1 + Math.max(2.6, tEm - tFe + 1.6)), qReach: 0 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tRe - 0.4, 0.25)); quote2(c, 'CHACUN PRÉSENTA', 'UNE OFFRANDE', a1, 260, 80, 100 * ramp(t, tOf - 0.5, 0.3) + 0.01);
      const a2 = ramp(t, tRe - 0.2, 0.25) * (1 - ramp(t, tQa - 0.5, 0.25)); quote2(c, 'HABIL :', 'SON PLUS BEAU BÉLIER', a2, 260, 80, 80 * ramp(t, tBe - 0.6, 0.3) + 0.01); caption(c, 'selon les récits', 470, a2, 32);
      const a3 = ramp(t, tQa - 0.2, 0.25) * (1 - ramp(t, tFe - 0.5, 0.25)); quote2(c, 'QABIL :', 'SES MOINS BONS ÉPIS', a3, 260, 80, 84 * ramp(t, tEp - 0.6, 0.3) + 0.01); caption(c, 'selon les récits', 470, a3, 32);
      const a4 = ramp(t, tFe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, 'UN FEU DESCENDIT DU CIEL…', 'ET EMPORTA L\'OFFRANDE DE HABIL', a4, 260, 60, 50 * ramp(t, tEm - 0.6, 0.3) + 0.01);
      caption(c, 'selon les récits (Ibn Kathir)', 470, a4 * ramp(t, tCi, 0.3), 30);
    },
  },
  // 5. « it was accepted from one of them and not from the other »; Qabil threatened « I will kill you! »; Habil: « Allah accepts only from those who fear Him » (Al-Ma'ida 27)
  jealous: {
    grade: 'rgba(240,200,170,0.07)',
    draw(c, t, d) {
      const tAc = at('jealous', 'acceptee', 0, 3.0), tAu = at('jealous', "l'autre", 0, 4.2), tQa = at('jealous', 'qabil', 0, 6.4), tJa = at('jealous', 'jalousie', 0, 7.6), tMe = at('jealous', 'menaca', 0, 8.4), tTu = at('jealous', 'tuer', 0, 9.6),
        tHa = at('jealous', 'habil', 0, 10.6), tAl = at('jealous', 'allah', 0, 12.0), tCr = at('jealous', 'craignent', 0, 14.2);
      const [rx, ry] = ramPt38();
      shots(c, t, [
        [0, (cc, q) => land38(cc, t, NX38(GOLD38, { z: lerp(2.1, 2.25, ease(seg(q, 0, tQa))), cx: ALT38.x, cy: ry + 10, ram: 0, scorch: 1, fg: false, light: 0.3 * (1 - ramp(q, tAu - 0.5, 0.6)), lightX2: rx, lightW: 180 }))],
        [tQa - 0.3, (cc, q) => land38(cc, t, NX38(GOLD38, { sky: 'gold', to: 'dusk', k: 0.4, z: lerp(1.65, 1.8, ease(seg(q, 0, tHa - tQa))), cx: lerp(380, 340, ease(seg(q, 0, tHa - tQa))), cy: 1430, ram: 0, scorch: 0.8, tint: `rgba(80,16,8,${0.12 * ramp(q, tJa - tQa - 0.4, 0.8)})`,
          walkers: c2 => { onLand38(c2, QABIL38, 250, 1590, { T: t, dir: 1, light: 0.8, reach: lerp(0, 0.9, ramp(q, tMe - tQa - 0.3, 0.4)) }); onLand38(c2, HABIL38, 690, 1584, { T: t + 1, dir: -1, pose: q < tMe - tQa ? 'kneel' : 'stand' }); } }))],
        [tHa - 0.3, (cc, q) => land38(cc, t, NX38(GOLD38, { z: lerp(2.0, 2.1, ease(seg(q, 0, d - tHa))), cx: 660, cy: 1420, ram: 0, scorch: 0.6, light: 0.3 * ramp(q, tAl - tHa - 0.4, 0.8), lightX2: 690, lightW: 220,
          walkers: c2 => { onLand38(c2, QABIL38, 250, 1590, { T: t, dir: 1, light: 0.7, reach: 0.5 }); onLand38(c2, HABIL38, 690, 1584, { T: t + 1, dir: -1, reach: 0.25 * ramp(q, tAl - tHa, 0.6) }); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tQa - 0.5, 0.25)); topShade(c, a1 * 1.3); arabic(c, 'فتقبل من أحدهما ولم يتقبل من الآخر', 230, a1, 62);
      bigWord27(c, '« L\'OFFRANDE DE L\'UN FUT ACCEPTÉE,', 340, a1 * ramp(t, tAc - 0.8, 0.3), 46); bigWord27(c, 'CELLE DE L\'AUTRE NE LE FUT PAS »', 415, a1 * ramp(t, tAu - 0.4, 0.3), 50, '#f6c453'); caption(c, 'Al-Ma\'ida, verset 27', 480, a1, 28);
      const a2 = ramp(t, tQa - 0.3, 0.25) * (1 - ramp(t, tHa - 0.5, 0.25)); quote2(c, 'RONGÉ PAR LA JALOUSIE', '« JE VAIS TE TUER ! »', a2, 260, 62, 92 * ramp(t, tMe - 0.3, 0.3) + 0.01);
      const a3 = ramp(t, tHa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.3); arabic(c, 'إنما يتقبل الله من المتقين', 230, a3, 76);
      bigWord27(c, '« ALLAH N\'ACCEPTE QUE DE CEUX', 340, a3 * ramp(t, tAl - 0.5, 0.3), 50); bigWord27(c, 'QUI LE CRAIGNENT »', 420, a3 * ramp(t, tCr - 0.8, 0.3), 76, '#f6c453'); caption(c, 'Al-Ma\'ida, verset 27', 485, a3, 28);
    },
  },
  // 6. « if you stretch out your hand to kill me, I will not stretch out my hand to kill you: I fear Allah, the Lord of the worlds » (Al-Ma'ida 28)
  hand: {
    grade: 'rgba(250,205,165,0.07)',
    draw(c, t, d) {
      const tEt = at('hand', 'etends', 0, 1.6), tMa = at('hand', 'main', 0, 2.2), tNe = at('hand', "n'etendrai", 0, 4.6), tM2 = at('hand', 'main', 1, 5.4), tCr = at('hand', 'crains', 0, 8.2), tSe = at('hand', 'seigneur', 0, 9.4);
      shots(c, t, [
        [0, (cc, q) => land38(cc, t, NX38(GOLD38, { sky: 'gold', to: 'dusk', k: 0.3, z: lerp(1.6, 1.68, ease(seg(q, 0, tNe))), cx: 470, cy: 1440, ram: 0, scorch: 0.5, crow: 'look',
          walkers: c2 => { onLand38(c2, QABIL38, 330, 1600, { T: t, dir: 1, light: 0.75, armUp: lerp(0.1, 0.75, ramp(q, tEt - 0.5, 0.6)) }); onLand38(c2, HABIL38, 620, 1596, { T: t + 1, dir: -1 }); } }))],
        [tNe - 0.3, (cc, q) => land38(cc, t, NX38(GOLD38, { sky: 'gold', to: 'dusk', k: 0.3, z: lerp(2.5, 2.6, ease(seg(q, 0, tCr - tNe))), cx: 640, cy: 1390, ram: 0, scorch: 0.5, light: 0.35, lightX2: 630, lightW: 200, fg: false,
          walkers: c2 => { onLand38(c2, QABIL38, 330, 1600, { T: t, dir: 1, light: 0.6, armUp: 0.75 }); onLand38(c2, HABIL38, 620, 1596, { T: t + 1, dir: -1 }); } }))],
        [tCr - 0.3, (cc, q) => land38(cc, t, NX38(GOLD38, { sky: 'gold', to: 'dusk', k: 0.45, z: lerp(1.2, 1.15, ease(seg(q, 0, d - tCr))), cx: 500, cy: 1360, ram: 0, scorch: 0.4, crow: 'look', light: 0.25 * ramp(q, 0.2, 0.8), lightX2: 620, lightW: 260,
          walkers: c2 => { onLand38(c2, QABIL38, 330, 1600, { T: t, dir: 1, light: 0.7, armUp: lerp(0.75, 0.4, ramp(q, 0.4, 1)) }); onLand38(c2, HABIL38, 620, 1596, { T: t + 1, dir: -1 }); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tNe - 0.5, 0.25)); quote2(c, '« SI TU ÉTENDS TA MAIN', 'VERS MOI POUR ME TUER… »', a1, 260, 66, 60 * ramp(t, tMa - 0.4, 0.3) + 0.01);
      const a2 = ramp(t, tNe - 0.3, 0.25) * (1 - ramp(t, tCr - 0.5, 0.25)); topShade(c, a2 * 1.4); arabic(c, 'ما أنا بباسط يدي إليك', 240, a2, 92);
      bigWord27(c, 'JE N\'ÉTENDRAI PAS', 365, a2, 80); bigWord27(c, 'MA MAIN VERS TOI', 465, a2 * ramp(t, tM2 - 0.5, 0.3), 84, '#f6c453'); caption(c, 'Al-Ma\'ida, verset 28', 530, a2, 28);
      const a3 = ramp(t, tCr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.3); arabic(c, 'إني أخاف الله رب العالمين', 230, a3, 80);
      bigWord27(c, '« JE CRAINS ALLAH,', 345, a3, 66); bigWord27(c, 'LE SEIGNEUR DES MONDES »', 430, a3 * ramp(t, tSe - 0.5, 0.3), 66, '#f6c453');
    },
  },
  // 7. his soul made the crime easy for him; « and he killed him » (Al-Ma'ida 30) — never shown: the crow takes off, a white flash, the staff on the grass
  deed: {
    grade: 'rgba(220,150,130,0.08)',
    draw(c, t, d) {
      const tAm = at('deed', "l'ame", 0, 0.6), tCr = at('deed', 'crime', 0, 2.6), tFa = at('deed', 'facile', 0, 3.0), tSi = at('deed', 'simplement', 0, 4.6), tTu = at('deed', 'tua', 0, 6.0), tPr = at('deed', 'premier', 0, 6.8), tSa = at('deed', 'sang', 0, 7.4);
      const [px, py] = perch38();
      shots(c, t, [
        [0, (cc, q) => land38(cc, t, NX38(DUSKR38, { z: lerp(2.0, 2.15, ease(seg(q, 0, tSi))), cx: 360, cy: 1440, ram: 0, scorch: 0.3, lightX: 1, dark: 0.12 * ramp(q, tCr - 0.5, 1),
          walkers: c2 => { onLand38(c2, QABIL38, 330, 1600, { T: t, dir: 1, light: 0.45 }); } }))],
        [tSi - 0.2, (cc, q) => land38(cc, t, NX38(DUSKR38, { z: lerp(1.9, 1.75, ease(seg(q, 0, tPr - tSi))), cx: px - 60, cy: py + 160, crow: q < tTu - tSi - 0.15 ? 'look' : null, alert: q > tTu - tSi - 0.2, fg: false, tint: `rgba(110,20,10,${0.25 * ramp(q, tTu - tSi - 0.2, 0.4)})`,
          walkers: c2 => crowPath38(c2, t, seg(q, tTu - tSi - 0.18, tTu - tSi + 2.0), px, py - 20, px - 900, py - 700, 0.85, 1.3, { arc: 60, rate: 3.4 }) }))],
        [tPr - 0.3, (cc, q) => land38(cc, t, NX38(DUSK38, { z: lerp(1.5, 1.62, ease(seg(q, 0, d - tPr))), cx: 600, cy: 1430, ram: 0, scorch: 0.2, alert: true, dark: 0.15, tint: 'rgba(90,20,10,0.12)',
          props: c2 => staff38(c2, 640, 1650, hY38(1650) / 300 * 0.9) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      flashW(c, 0.75 * Math.exp(-Math.pow((t - tTu - 0.05) / 0.12, 2)));
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSi - 0.4, 0.25)); quote2(c, 'SON ÂME LUI RENDIT', 'LE CRIME FACILE', a1, 260, 72, 96 * ramp(t, tFa - 0.6, 0.3) + 0.01); caption(c, 'Al-Ma\'ida, verset 30', 470, a1, 28);
      const a2 = ramp(t, tSi - 0.2, 0.25) * (1 - ramp(t, tPr - 0.5, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'فقتله', 260, a2 * ramp(t, tTu - 0.4, 0.2), 160); bigWord27(c, '« IL LE TUA. »', 420, a2 * ramp(t, tTu - 0.2, 0.2), 100, '#f6c453');
      const a3 = ramp(t, tPr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, 'LE PREMIER SANG', 'VERSÉ SUR LA TERRE', a3, 260, 84, 84 * ramp(t, tSa - 0.4, 0.3) + 0.01);
    },
  },
  // 8. the promise kept: alone with his brother's body, not knowing what to do; Allah sent a crow scratching the earth, to show him how to bury his brother (Al-Ma'ida 31)
  crow: {
    grade: 'rgba(180,190,220,0.07)',
    draw(c, t, d) {
      const tSe = at('crow', 'seul', 0, 1.0), tCp = at('crow', 'corps', 0, 2.0), tSa = at('crow', 'savoir', 0, 3.6), tAl = at('crow', 'alors', 0, 4.8), tCo = at('crow', 'corbeau', 0, 6.2), tGr = at('crow', 'gratter', 0, 7.6), tTe = at('crow', 'terre', 0, 8.4), tMo = at('crow', 'montrer', 0, 9.4), tEn = at('crow', 'ensevelir', 0, 10.6);
      const land = (q, o) => NX38(NIGHT38, { night: 0.72, ram: 0, scorch: 0.2, flock: false, crow: null }, o);
      const dg = q => lerp(0.15, 1, clamp((q) / Math.max(1, d - tGr + 0.5)));
      shots(c, t, [
        [0, (cc, q) => land38(cc, t, land(q, { z: lerp(1.55, 1.65, ease(seg(q, 0, tAl))), cx: 690, cy: 1440, props: nightProps38(t),
          walkers: c2 => kneelQ38(c2, QK38.x, QK38.y, t, { bow: 0.12 + 0.05 * ramp(q, tSa - 0.4, 0.8), light: 0.7 }) }))],
        [tAl - 0.2, (cc, q) => land38(cc, t, land(q, { z: 1.42, cx: 780, cy: 1420, props: nightProps38(t),
          walkers: c2 => { kneelQ38(c2, QK38.x, QK38.y, t, { bow: 0.17, light: 0.7 }); const p = seg(q, 0.1, tGr - tAl - 0.4);
            if (p < 1) crowPath38(c2, t, Math.max(0.001, p), 1500, 900, DIG38.x + 70, DIG38.y - 6, 1.1, 1.6, { arc: -80, rate: lerp(2.6, 1.4, p), dir: -1 });
            else crow38(c2, DIG38.x + 70, DIG38.y + 4, 1.6, t, { pose: 'perch', ground: true, dir: -1, night: 0.6 }); } }))],
        [tGr - 0.3, (cc, q) => land38(cc, t, land(q, { z: lerp(2.6, 2.8, ease(seg(q, 0, tMo - tGr))), cx: DIG38.x - 10, cy: DIG38.y - 120, fg: false, props: nightProps38(t, { dig: dg(q) }),
          walkers: c2 => crow38(c2, DIG38.x + 70, DIG38.y + 4, 1.6, t, { pose: 'scratch', ground: true, dir: -1, night: 0.6 }) }))],
        [tMo - 0.3, (cc, q) => land38(cc, t, land(q, { z: lerp(1.42, 1.48, ease(seg(q, 0, d - tMo))), cx: 760, cy: 1450, props: nightProps38(t, { dig: dg(q + tMo - tGr) }),
          walkers: c2 => { crow38(c2, DIG38.x + 70, DIG38.y + 4, 1.6, t, { pose: 'scratch', ground: true, dir: -1, night: 0.6 }); kneelQ38(c2, QK38.x, QK38.y, t, { bow: 0.05, light: 0.75 }); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAl - 0.4, 0.25)); quote2(c, 'SEUL AVEC LE CORPS', 'DE SON FRÈRE', a1 * ramp(t, tSe - 0.6, 0.3), 260, 76, 96 * ramp(t, tCp - 0.4, 0.3) + 0.01); caption(c, 'sans savoir quoi faire', 470, a1 * ramp(t, tSa - 0.3, 0.3), 36);
      const a2 = ramp(t, tAl - 0.2, 0.25) * (1 - ramp(t, tGr - 0.5, 0.25)); quote2(c, 'ALLAH ENVOYA', 'UN CORBEAU', a2, 260, 80, 120 * ramp(t, tCo - 0.5, 0.3) + 0.01);
      const a3 = ramp(t, tGr - 0.3, 0.25) * (1 - ramp(t, tMo - 0.5, 0.25)); topShade(c, a3 * 1.4); arabic(c, 'فبعث الله غرابا يبحث في الأرض', 230, a3, 70);
      bigWord27(c, '« QUI SE MIT À GRATTER', 345, a3, 64); bigWord27(c, 'LA TERRE »', 430, a3 * ramp(t, tTe - 0.5, 0.3), 84, '#f6c453'); caption(c, 'Al-Ma\'ida, verset 31', 495, a3, 28);
      const a4 = ramp(t, tMo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, 'POUR LUI MONTRER COMMENT', 'ENSEVELIR SON FRÈRE', a4, 260, 56, 84 * ramp(t, tEn - 0.5, 0.3) + 0.01);
    },
  },
  // 9. PEAK — « woe to me! am I unable to be like this crow? » and he became of the remorseful (Al-Ma'ida 31)
  regret: {
    grade: 'rgba(200,190,210,0.08)',
    draw(c, t, d) {
      const tMa = at('regret', 'malheur', 0, 1.4), tIn = at('regret', 'incapable', 0, 3.4), tCb = at('regret', 'corbeau', 0, 4.8), tDe = at('regret', 'devint', 0, 6.0), tRo = at('regret', 'ronge', 0, 7.2), tRm = at('regret', 'remords', 0, 7.6);
      shots(c, t, [
        [0, (cc, q) => land38(cc, t, NX38(NIGHT38, { z: lerp(2.1, 2.2, ease(seg(q, 0, tIn))), cx: QK38.x + 90, cy: QK38.y - 200, ram: 0, flock: false, crow: null, fg: false, props: nightProps38(t, { dig: 1 }),
          walkers: c2 => kneelQ38(c2, QK38.x, QK38.y, t, { bow: lerp(0.05, -0.1, ramp(q, tMa - 0.6, 0.5)), dua: q > tMa - 0.5, light: 0.8 }) }))],
        [tIn - 0.3, (cc, q) => land38(cc, t, NX38(NIGHT38, { z: lerp(2.3, 2.45, ease(seg(q, 0, tDe - tIn))), cx: DIG38.x - 60, cy: DIG38.y - 150, ram: 0, flock: false, crow: null, fg: false, props: nightProps38(t, { dig: 1 }),
          walkers: c2 => crow38(c2, DIG38.x + 70, DIG38.y + 4, 1.6, t, { pose: 'perch', ground: true, dir: -1, night: 0.6, look: ramp(q, tCb - tIn - 0.4, 0.5) }) }))],
        [tDe - 0.3, (cc, q) => land38(cc, t, NX38(GREY38, { z: lerp(1.5, 1.42, ease(seg(q, 0, d - tDe))), cx: 720, cy: 1430, ram: 0, scorch: 0.1, crow: null, flock: false, sky: 'dawn', to: 'grey', k: 0.6,
          props: c2 => { mound38(c2, BODY38.x + 40, BODY38.y + 10, hY38(BODY38.y) / 300 * 0.9, 1); staff38(c2, BODY38.x + 40, BODY38.y + 40, hY38(BODY38.y + 40) / 300 * 0.7); },
          walkers: c2 => { kneelQ38(c2, QK38.x, QK38.y, t, { bow: lerp(0.15, 0.32, ramp(q, tRo - tDe - 0.4, 1.2)), light: 0.7 }); crowPath38(c2, t, seg(q, 0.3, 4.5), DIG38.x + 60, DIG38.y - 40, 1700, 700, 1.6, 0.9, { arc: 120 }); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tIn - 0.5, 0.25)); topShade(c, a1 * 1.4); arabic(c, 'يا ويلتى', 250, a1, 150); bigWord27(c, '« MALHEUR À MOI ! »', 410, a1 * ramp(t, tMa - 0.3, 0.3), 90, '#f6c453');
      const a2 = ramp(t, tIn - 0.3, 0.25) * (1 - ramp(t, tDe - 0.5, 0.25)); quote2(c, '« SUIS-JE INCAPABLE D\'ÊTRE', 'COMME CE CORBEAU ? »', a2, 260, 58, 80 * ramp(t, tCb - 0.6, 0.3) + 0.01);
      const a3 = ramp(t, tDe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.4); arabic(c, 'فأصبح من النادمين', 240, a3, 110);
      bigWord27(c, 'IL DEVINT DE CEUX', 375, a3, 70); bigWord27(c, 'QUE RONGE LE REMORDS', 465, a3 * ramp(t, tRo - 0.5, 0.3), 78, '#f6c453'); caption(c, 'Al-Ma\'ida, verset 31', 530, a3, 28);
    },
  },
  // 10. the question to the viewer: who really lost that day? the dead one, or the killer? the Qur'an: « he became of the losers » (Al-Ma'ida 30); the hadith: every unjust killing adds a share to him (Bukhari 3335, Muslim 1677)
  question: {
    grade: 'rgba(225,205,190,0.07)',
    draw(c, t, d) {
      const tPe = at('question', 'perdu', 0, 1.4), tMo = at('question', 'mort', 0, 4.0), tC2 = at('question', 'celui', 1, 4.8), tTu = at('question', 'tue', 0, 5.8), tCo = at('question', 'coran', 0, 6.6), tPd = at('question', 'perdants', 0, 9.4),
        tPr = at('question', 'prophete', 0, 11.0), tCh = at('question', 'chaque', 0, 13.4), tPa = at('question', 'part', 0, 15.6), tPm = at('question', 'premier', 0, 16.6);
      const walk = (q, x0, y) => { const dist = 20 + q * 55, h = hY38(y); return { x: x0 - dist, y, h, dir: -1, walk: stepOf(dist, h) }; };
      shots(c, t, [
        [0, (cc, q) => land38(cc, t, NX38(GREY38, { z: lerp(1.9, 2.0, ease(seg(q, 0, tC2))), cx: BODY38.x + 40, cy: BODY38.y - 140, ram: 0, crow: null, flock: false, light: 0.35 * ramp(q, tMo - 0.6, 0.8), lightX2: BODY38.x + 40, lightW: 260,
          props: c2 => mound38(c2, BODY38.x + 40, BODY38.y + 10, hY38(BODY38.y) / 300 * 0.9, 1) }))],
        [tC2 - 0.3, (cc, q) => land38(cc, t, NX38(GREY38, { z: lerp(1.7, 1.78, ease(seg(q, 0, tPr - tC2))), cx: 340, cy: 1470, ram: 0, crow: null, flock: false, sky: 'dawn', to: 'grey', k: 0.8, dark: 0.06,
          walkers: c2 => fig(c2, QABIL38, Object.assign({ t, light: 0.6, wind: 0.4, ink: 0.7 }, walk(q, 520, 1640))) }))],
        [tPr - 0.3, (cc, q) => land38(cc, t, NX38(DUSK38, { z: lerp(1.0, 1.05, ease(seg(q, 0, d - tPr))), cx: 520, cy: 1200, ram: 0, scorch: 0.1, crow: 'perch', camp: true, campLamp: 0.8,
          props: c2 => mound38(c2, BODY38.x + 40, BODY38.y + 10, hY38(BODY38.y) / 300 * 0.9, 1) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tC2 - 0.5, 0.25)); topShade(c, a1 * 1.4); bigWord27(c, 'QUI A VRAIMENT PERDU', 270, a1, 70); bigWord27(c, 'CE JOUR-LÀ ?', 370, a1 * ramp(t, tPe - 0.4, 0.3), 90, '#f6c453');
      caption(c, 'celui qui est mort…', 460, a1 * ramp(t, tMo - 0.5, 0.3), 44);
      const a2 = ramp(t, tC2 - 0.3, 0.25) * (1 - ramp(t, tPr - 0.5, 0.25)); topShade(c, a2 * 1.4);
      const b1 = a2 * (1 - ramp(t, tCo - 0.5, 0.25)); bigWord27(c, '…OU CELUI', 270, b1, 90); bigWord27(c, 'QUI A TUÉ ?', 380, b1 * ramp(t, tTu - 0.4, 0.3), 100, '#f6c453'); caption(c, 'ta réponse en commentaire', 470, b1 * ramp(t, tTu + 0.2, 0.3), 36);
      const b2 = a2 * ramp(t, tCo - 0.3, 0.25); arabic(c, 'فأصبح من الخاسرين', 240, b2, 104); bigWord27(c, '« IL DEVINT DU NOMBRE', 370, b2, 64); bigWord27(c, 'DES PERDANTS »', 455, b2 * ramp(t, tPd - 0.5, 0.3), 84, '#f6c453'); caption(c, 'Al-Ma\'ida, verset 30', 520, b2, 28);
      const a3 = ramp(t, tPr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, 'CHAQUE MEURTRE INJUSTE', t < tPm - 0.4 ? 'LUI AJOUTE UNE PART' : 'IL FUT LE PREMIER À TUER', a3 * ramp(t, tCh - 0.5, 0.3), 260, 66, 66 * ramp(t, tPa - 0.5, 0.3) + 0.01);
      caption(c, 'le Prophète ﷺ — Bukhari 3335, Muslim 1677', 470, a3, 30);
    },
  },
  // 11. the lesson: « whoever saves one life, it is as if he had saved all mankind » (Al-Ma'ida 32); your hand can hurt or protect; like Habil, choose to hold it back
  lesson: {
    grade: 'rgba(255,215,175,0.08)',
    draw(c, t, d) {
      const tQu = at('lesson', 'quiconque', 0, 1.0), tVi = at('lesson', 'vie', 0, 2.4), tTo = at('lesson', 'tous', 0, 4.6), tMa = at('lesson', 'main', 0, 6.4), tBl = at('lesson', 'blesser', 0, 7.2), tPt = at('lesson', 'proteger', 0, 8.2), tHa = at('lesson', 'habil', 0, 9.4), tRt = at('lesson', 'retenir', 0, 11.0);
      shots(c, t, [
        [0, (cc, q) => land38(cc, t, NX38(DAWN38, { z: lerp(1.0, 1.06, ease(seg(q, 0, tMa))), cx: 520, cy: 1170, ram: 0, sheaf: 0, crow: null, camp: true, campLamp: 0.3, light: 0.25 * ramp(q, tTo - 0.6, 1), lightX2: 540, lightW: 700 }))],
        [tMa - 0.3, (cc, q) => land38(cc, t, NX38(GOLD38, { z: lerp(1.85, 1.95, ease(seg(q, 0, tHa - tMa))), cx: 1040, cy: 1460, crow: null, light: 0.25, lightX2: 1000, lightW: 260,
          walkers: c2 => { onLand38(c2, HABIL38, 980, 1640, { T: t, dir: 1, staff: true, reach: lerp(0.1, 0.6, ramp(q, tPt - tMa - 0.4, 0.6)) }); [[1130, 1650, -1], [1220, 1610, 1], [1080, 1700, 1]].forEach(([x, y, dr], i) => sheep(c2, x, y, hY38(y) / 300 * 0.9, t + i, dr, { graze: i !== 0 })); } }))],
        [tHa - 0.3, (cc, q) => hero38(cc, t, { z: lerp(1.5, 1.42, ease(seg(q, 0, d - tHa))), cx: 560, cy: 1400, hStand: true, ram: 0, scorch: 0, sheaf: 0, crow: null, light: 0.3, lightX2: 690, lightW: 260 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMa - 0.4, 0.25)); topShade(c, a1 * 1.4); arabic(c, 'ومن أحياها فكأنما أحيا الناس جميعا', 230, a1, 62);
      bigWord27(c, '« QUICONQUE SAUVE UNE VIE,', 340, a1 * ramp(t, tQu - 0.4, 0.3), 54); bigWord27(c, 'C\'EST COMME S\'IL AVAIT SAUVÉ', 420, a1 * ramp(t, tTo - 1.4, 0.3), 50); bigWord27(c, 'TOUS LES HOMMES »', 500, a1 * ramp(t, tTo - 0.4, 0.3), 70, '#f6c453'); caption(c, 'Al-Ma\'ida, verset 32', 565, a1, 28);
      const a2 = ramp(t, tMa - 0.3, 0.25) * (1 - ramp(t, tHa - 0.5, 0.25)); quote2(c, 'TA MAIN PEUT BLESSER…', 'OU PROTÉGER', a2, 260, 72, 110 * ramp(t, tPt - 0.5, 0.3) + 0.01);
      const a3 = ramp(t, tHa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.4); bigWord27(c, 'COMME HABIL,', 290, a3, 80); bigWord27(c, 'CHOISIS DE LA RETENIR', 400, a3 * ramp(t, tRt - 0.8, 0.3), 76, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(230,190,150,0.06)',
    draw(c, t, d) {
      hero38(c, 60 + t, { z: lerp(1.33, 1.29, seg(t, 0, d)), cy: lerp(1340, 1332, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaText38(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(230,190,150,0.06)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero38(c, 60 + cd + t, { z: lerp(1.29, 1.28, seg(t, 0, d - 0.8)), cy: lerp(1332, 1330, seg(t, 0, d - 0.8)) }); }
      else hero38(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaText38(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts38(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero38(c, 3, { z: 1.4, cx: 480, cy: 1360, fire: 0.42 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag38(c, 1);
      textS(c, 'LE PREMIER', 250, 1, '700 108px Lora', 108, '#fff6e0', 24);
      textGlow(c, 'MEURTRE', W / 2, 372, '700 120px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'de l\'humanité… et un corbeau', W / 2, 475, 'italic 500 54px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'ابني آدم', 1650, 1, 120);
      textGlow(c, 'Les deux fils d\'Adam', W / 2, 1790, 'italic 500 54px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
