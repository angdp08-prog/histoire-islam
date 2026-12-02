
// ---------- episode 48 scenes
const G48 = SKY48.gold, D48 = SKY48.day, DK48 = SKY48.dusk, N48 = SKY48.night;
// the brothers near the loaded camels (loading / arrival), Benjamin with them
function loading48(T, o = {}) { return push => {
  loadedCamel48Push(push, T, 760, 1470, 1); loadedCamel48Push(push, T, 300, 1440, 2);
  [[150, 1640, 0], [420, 1600, 1], [600, 1700, 2], [900, 1640, 3], [1010, 1760, 4], [280, 1800, 5]].forEach(([x, y, i]) => bro48(push, T, i, x, y, { dir: x < 540 ? 1 : -1 }));
  if (o.benj !== false) benj48(push, T, o.bx || 740, o.by || 1820, { dir: -1 });
  if (o.porter !== undefined) porter48(push, T, 6, 520, 1560, o.porter);
}; }
// the brothers in the hall, facing Yusuf on the dais (right)
const HALLB48 = [[120, 1560], [260, 1600], [400, 1560], [180, 1700], [330, 1740], [480, 1690], [80, 1840], [250, 1880], [430, 1860], [560, 1800]];
function hallBros48(push, T, o = {}) { const dx = o.dx || 0; HALLB48.forEach(([x, y], i) => { if (o.only && !o.only(i)) return; push(y, c => fig(c, BROS48[i], NX48({ x: x + dx, y, h: hH48(y), dir: 1, t: T + i * 1.3, light: 0.9, wind: 0.15, ink: 0.6,
  walk: o.walk !== undefined ? stepOf(o.walk, hH48(y)) + i * 0.17 : null }, o.fn ? o.fn(i) : {}))); }); }
const OATH48 = i => ({ armUp: [0.62, 0, 0.6, 0, 0.58][i] || 0 });

const SCENES = {
  // 1. HOOK — the king's cup found in the youngest brother's sack… and Yusuf himself had slipped it there (Yusuf 70, 76)
  hook: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const tCo = at('hook', 'coupe', 0, 1.2), tSa = at('hook', 'sac', 0, 2.4), tJe = at('hook', 'jeune', 0, 3.2), tYu = at('hook', 'yusuf', 0, 4.8), tGl = at('hook', 'glissee', 0, 6.4);
      shots(c, t, [
        [0, (cc, q) => hero48(cc, t, { z: lerp(1.32, 1.4, ease(seg(q, 0, tSa + 0.4))) })],
        [tSa - 0.1, (cc, q) => sackClose48(cc, t, { lift: lerp(0.55, 1, ease(seg(q, 0, 1.6))), glow: 1, z: lerp(1.0, 1.06, seg(q, 0, 3)) })],
        [tYu - 0.35, (cc, q) => granary48(cc, t, NX48(G48, { z: lerp(2.3, 2.5, ease(seg(q, 0, tGl - tYu))), cx: 960, cy: 1180, light: 0.6, lightX: 960, lightW: 260, items: push => yusufTerrace48(push, t, 960) }))],
        [tGl - 0.3, (cc, q) => sackClose48(cc, t, { put: lerp(0.35, 1, ease(seg(q, 0, 1.3))), bury: seg(q, 1.1, 2.2), away: seg(q, 1.4, 2.6), glow: 0.5, z: lerp(1.04, 1.0, seg(q, 0, 3)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts48(c, 1 - ramp(t, tYu - 0.6, 0.25));
      const a2 = ramp(t, tYu - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); seriesTag48(c, a2); quote48(c, 'C\'EST YUSUF LUI-MÊME…', 'QUI L\'Y AVAIT GLISSÉE', a2, 260, 70, 76, ramp(t, tGl - 0.6, 0.3));
      caption(c, 'sourate Yusuf, verset 70', 480, a2 * ramp(t, tGl - 0.2, 0.3), 30);
    },
  },
  // 2. sura Yusuf; the open loop: that day his brothers said a terrible sentence about him… not knowing he stood right in front of them (Yusuf 77)
  promise: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.4), tYu = at('promise', 'yusuf', 0, 2.6), tJo = at('promise', 'jour', 0, 4.0), tPh = at('promise', 'phrase', 0, 6.0), tTe = at('promise', 'terrible', 0, 6.6),
        tSa = at('promise', 'savoir', 0, 8.0), tDe = at('promise', 'devant', 0, 9.6);
      shots(c, t, [
        [0, (cc, q) => granary48(cc, t, NX48(G48, { z: lerp(1.0, 1.06, ease(seg(q, 0, tJo))), cx: 540, cy: 1180, items: loading48(t) }))],
        [tJo - 0.3, (cc, q) => granary48(cc, t, NX48(G48, { z: lerp(1.75, 1.65, ease(seg(q, 0, tSa - tJo))), cx: 300, cy: 1500, tint: 'rgba(60,10,10,0.08)',
          items: push => { bros48(push, t, { dx: 0, fn: i => ({ dir: i % 2 ? -1 : 1, reach: i === 1 || i === 4 ? 0.55 : 0 }) }); },
          props: cc => { whisper33(cc, 300, 1640 - hY48(1640) * 0.95, 1.4, t, 1, ramp(t, tPh - 0.4, 0.4)); whisper33(cc, 380, 1760 - hY48(1760) * 0.95, 1.5, t + 0.4, -1, ramp(t, tTe - 0.3, 0.4)); } }))],
        [tSa - 0.3, (cc, q) => granary48(cc, t, NX48(G48, { z: lerp(1.25, 1.35, ease(seg(q, 0, d - tSa))), cx: lerp(560, 760, ease(seg(q, 0, d - tSa))), cy: 1430, light: ramp(t, tDe - 0.3, 0.6) * 0.6, lightX: 960, lightW: 240,
          items: push => { yusufTerrace48(push, t, 960); bros48(push, t, { dx: 80, dy: 20, fn: i => ({ dir: 1 }) }); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tJo - 0.4, 0.25)); topShade(c, a0 * 1.4); arabic(c, 'يوسف', 250, a0, 140); seriesTag48(c, a0);
      bigWord27(c, 'SOURATE YUSUF', 400, a0 * ramp(t, tYu - 0.5, 0.3), 84, '#f6c453'); caption(c, 'une histoire du Coran', 470, a0 * ramp(t, tCo - 0.3, 0.3), 34);
      const a1 = ramp(t, tJo - 0.3, 0.25) * (1 - ramp(t, tSa - 0.4, 0.25)); quote48(c, 'SES FRÈRES ONT DIT', 'UNE PHRASE TERRIBLE…', a1, 260, 70, 80, ramp(t, tPh - 0.4, 0.3));
      const a2 = ramp(t, tSa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote48(c, 'SANS SAVOIR QU\'IL ÉTAIT', 'JUSTE DEVANT EUX', a2, 260, 64, 88, ramp(t, tDe - 0.5, 0.3));
    },
  },
  // 3. years after the well, famine; the brothers came to Egypt to buy grain; they entered upon him: he knew them, they did not know him (Yusuf 58)
  famine: {
    grade: 'rgba(245,215,175,0.05)',
    draw(c, t, d) {
      const tPu = at('famine', 'puits', 0, 1.6), tFa = at('famine', 'famine', 0, 2.6), tFr = at('famine', 'freres', 0, 4.8), tEg = at('famine', 'egypte', 0, 7.4), tGr = at('famine', 'grain', 0, 8.6),
        tEn = at('famine', 'entrerent', 0, 9.6), tRe = at('famine', 'reconnut', 0, 11.0), tEu = at('famine', 'eux', 0, 12.0), tRn = at('famine', 'reconnurent', 0, 13.2);
      shots(c, t, [
        [0, (cc, q) => { cam(cc, lerp(1.0, 1.08, ease(seg(q, 0, tFr))), 540, 1250); canaanLand(cc, t, { fy: 1330, sky: 'harsh', sunX: 700, sunY: 760, sunA: 1, seed: 9, dry: 1 }); camp(cc, t, 760, 1338, 0.8, { sheep: false });
          field(cc, -120, 1240, 1560, 9, 1.5, 1, t); cc.setTransform(1, 0, 0, 1, 0, 0); cc.fillStyle = 'rgba(255,236,200,0.08)'; cc.fillRect(0, 0, W, H); }],
        [tFr - 0.3, (cc, q) => caravan48(cc, t, 80 * q, { x0: 520, z: 1.25, cx: 540, cy: 1360, sky: 'gold', to: 'day', k: 0.3 })],
        [tEg - 0.3, (cc, q) => granary48(cc, t, NX48(D48, { z: lerp(1.0, 1.05, seg(q, 0, 3)), cx: 560, cy: 1170, items: push => { [[0, 470], [1, 640], [2, 560], [3, 720]].forEach(([i, x], k) => {
          const y = lerp(1360, 1520 + k * 40, ease(seg(q, 0, 3))); bro48(push, t, i, x + (k % 2 ? 40 : -40) * ease(seg(q, 0, 3)), y, { dir: k % 2 ? 1 : -1, walk: stepOf((y - 1360) * 1.5, hY48(y)) + k * 0.2 }); }); } }))],
        [tEn - 0.3, (cc, q) => hall48(cc, t, { z: lerp(1.0, 1.05, ease(seg(q, 0, tRe - tEn))), cx: 560, cy: 1180, items: push => hallBros48(push, t, { dx: lerp(-260, 0, ease(seg(q, 0, 1.6))), walk: 120 * ease(seg(q, 0, 1.6)) }) })],
        [tRe - 0.3, (cc, q) => hall48(cc, t, { z: lerp(2.3, 2.4, ease(seg(q, 0, tEu - tRe))), cx: 940, cy: 1230, light: 0.4, lightX: 950, lightW: 200, yusuf: { x: 950 } })],
        [tEu - 0.3, (cc, q) => hall48(cc, t, { z: lerp(1.38, 1.32, ease(seg(q, 0, d - tEu))), cx: 340, cy: 1430, items: push => hallBros48(push, t) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tFr - 0.4, 0.25)); quote48(c, 'DES ANNÉES APRÈS LE PUITS…', 'LA FAMINE', a1, 260, 60, 100, ramp(t, tFa - 0.5, 0.3));
      const a2 = ramp(t, tFr - 0.3, 0.25) * (1 - ramp(t, tEn - 0.4, 0.25)); quote48(c, 'EN ÉGYPTE,', 'ACHETER DU GRAIN', a2, 260, 70, 84, ramp(t, tGr - 0.6, 0.3)); caption(c, 'les frères de Yusuf', 480, a2, 32);
      const a3 = ramp(t, tRe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'فعرفهم وهم له منكرون', 240, a3, 92);
      bigWord27(c, 'IL LES RECONNUT…', 365, a3, 76); bigWord27(c, 'EUX NE LE RECONNURENT PAS', 450, a3 * ramp(t, tRn - 0.6, 0.3), 58, '#f6c453'); caption(c, 'Yusuf, verset 58', 515, a3, 28);
    },
  },
  // 4. he gave them their grain: « Bring me your brother from your father… otherwise, no more grain for you » (Yusuf 59-60); the youngest, Benjamin for the exegetes
  condition: {
    grade: 'rgba(240,215,180,0.05)',
    draw(c, t, d) {
      const tDo = at('condition', 'donna', 0, 0.6), tDi = at('condition', 'dit', 0, 2.4), tAm = at('condition', 'amenez', 0, 3.2), tFr = at('condition', 'frere', 0, 4.4), tPe = at('condition', 'pere', 0, 5.8),
        tSi = at('condition', 'sinon', 0, 6.8), tGr = at('condition', 'grain', 1, 8.0), tJe = at('condition', 'jeune', 0, 10.0), tBe = at('condition', 'benjamin', 0, 12.4);
      shots(c, t, [
        [0, (cc, q) => granary48(cc, t, NX48(D48, { z: lerp(1.15, 1.22, ease(seg(q, 0, tAm))), cx: 560, cy: 1330, items: loading48(t, { benj: false, porter: seg(q, 0.2, 1.4) }) }))],
        [tAm - 0.3, (cc, q) => hall48(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, tSi - tAm))), cx: 700, cy: 1260, yusuf: { x: 950, reach: ease(seg(q, 0.1, 0.8)) * 0.7 }, items: push => hallBros48(push, t, { dx: 140, only: i => i < 6 }) })],
        [tSi - 0.3, (cc, q) => hall48(cc, t, { z: lerp(2.2, 2.3, ease(seg(q, 0, tJe - tSi))), cx: 930, cy: 1230, light: 0.3, lightX: 950, lightW: 200, yusuf: { x: 950, reach: 0.5 } })],
        [tJe - 0.3, (cc, q) => canaan48(cc, t, { z: lerp(2.1, 2.0, ease(seg(q, 0, d - tJe))), cx: 500, cy: 1430, dry: 0.8, only: () => false, light: ramp(t, tBe - 0.4, 0.5) * 0.35, lightX: 560 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, tAm - 0.3, 0.25) * (1 - ramp(t, tJe - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'ائتوني بأخ لكم من أبيكم', 240, a1, 88);
      bigWord27(c, '« AMENEZ-MOI VOTRE FRÈRE »', 365, a1 * (1 - ramp(t, tSi - 0.5, 0.25)), 60, '#f6c453'); caption(c, 'du côté de votre père', 440, a1 * ramp(t, tPe - 0.4, 0.3) * (1 - ramp(t, tSi - 0.5, 0.25)), 34);
      bigWord27(c, 'SINON,', 365, a1 * ramp(t, tSi - 0.4, 0.3), 76); bigWord27(c, 'PLUS DE GRAIN POUR VOUS', 450, a1 * ramp(t, tGr - 0.6, 0.3), 62, '#f6c453'); caption(c, 'Yusuf, versets 59-60', 515, a1 * ramp(t, tSi - 0.4, 0.3), 28);
      const a2 = ramp(t, tJe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote48(c, 'LE PLUS JEUNE', 'BENJAMIN', a2, 260, 76, 100, ramp(t, tBe - 0.6, 0.3)); caption(c, 'selon les exégètes', 480, a2 * ramp(t, tBe - 0.4, 0.3), 32);
    },
  },
  // 5. in Canaan, Ya'qub hesitated: « Allah is the best guardian » (Yusuf 64); he made them swear to bring him back, and entrusted him to them (Yusuf 66)
  father: {
    grade: 'rgba(240,215,180,0.05)',
    draw(c, t, d) {
      const tCa = at('father', 'canaan', 0, 1.0), tYa = at('father', 'ya\'qub', 0, 2.4), tHe = at('father', 'hesita', 0, 3.6), tAl = at('father', 'allah', 0, 5.0), tGa = at('father', 'gardien', 0, 6.6),
        tJu = at('father', 'jurer', 0, 8.0), tRa = at('father', 'ramener', 0, 9.0), tCo = at('father', 'confia', 0, 10.2);
      shots(c, t, [
        [0, (cc, q) => canaan48(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tHe))), cx: 560, cy: 1250, plead: 0.5 })],
        [tHe - 0.3, (cc, q) => canaan48(cc, t, { z: lerp(2.0, 2.1, ease(seg(q, 0, tAl - tHe))), cx: 380, cy: 1420, bow: 0.6 })],
        [tAl - 0.3, (cc, q) => canaan48(cc, t, { z: lerp(1.6, 1.5, ease(seg(q, 0, tJu - tAl))), cx: 420, cy: 1380, dua: true, light: 0.55 })],
        [tJu - 0.3, (cc, q) => { canaan48(cc, t, { z: lerp(1.45, 1.4, ease(seg(q, 0, tCo - tJu))), cx: 800, cy: 1400, give: 0, oath: ease(seg(q, 0.2, 0.9)) }); }],
        [tCo - 0.3, (cc, q) => canaan48(cc, t, { z: lerp(1.1, 1.14, ease(seg(q, 0, d - tCo))), cx: 600, cy: 1300, give: seg(q, 0.2, 2.4), reach: 0.4 * seg(q, 0, 0.6) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAl - 0.4, 0.25)); quote48(c, 'AU PAYS DE CANAAN,', 'YA\'QUB HÉSITA', a1, 260, 66, 88, ramp(t, tHe - 0.6, 0.3)); caption(c, 'paix sur lui', 480, a1 * ramp(t, tYa, 0.3), 32);
      const a2 = ramp(t, tAl - 0.3, 0.25) * (1 - ramp(t, tJu - 0.4, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'فالله خير حافظا', 240, a2, 110);
      bigWord27(c, '« ALLAH EST', 365, a2, 80); bigWord27(c, 'LE MEILLEUR GARDIEN »', 450, a2 * ramp(t, tGa - 0.6, 0.3), 72, '#f6c453'); caption(c, 'Yusuf, verset 64', 515, a2, 28);
      const a3 = ramp(t, tJu - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote48(c, 'IL LEUR FIT JURER', 'DE LE RAMENER', a3, 260, 72, 88, ramp(t, tRa - 0.6, 0.3)); caption(c, 'Yusuf, verset 66', 480, a3, 28);
    },
  },
  // 6. EMOTIONAL PEAK — Yusuf took his brother aside: « I am your brother. Do not grieve over what they used to do » (Yusuf 69)
  secret: {
    grade: 'rgba(250,220,185,0.06)',
    draw(c, t, d) {
      const tEg = at('secret', 'egypte', 0, 0.6), tPa = at('secret', 'part', 0, 2.4), tBa = at('secret', 'bas', 0, 4.0), tSu = at('secret', 'suis', 0, 4.8), tFr = at('secret', 'frere', 1, 5.6),
        tTr = at('secret', 'triste', 0, 7.0), tFa = at('secret', 'faisaient', 0, 8.4);
      const gl = ease(seg(t, tFr - 0.2, tFr + 1.2)), hand = ease(seg(t, tSu - 0.4, tSu + 0.6));
      shots(c, t, [
        [0, (cc, q) => hall48(cc, t, { z: lerp(1.2, 1.26, ease(seg(q, 0, tPa))), cx: 720, cy: 1260, items: push => { hallBros48(push, t, { dx: 60, only: i => i < 6 }); push(1600, c2 => fig(c2, BENJ48, { x: 700, y: 1600, h: hH48(1600) * 0.95, dir: 1, t: t + 3, light: 1, ink: 0.6, walk: stepOf(80 * ease(seg(q, 0.3, 1.8)), 400) })); } })],
        [tPa - 0.3, (cc, q) => secret48(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, tSu - tPa))), cx: 540, cy: 1220 })],
        [tSu - 0.3, (cc, q) => secret48(cc, t, { z: lerp(1.45, 1.6, ease(seg(q, 0, d - tSu))), cx: 540, cy: 1340, hand, glow: gl })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSu - 0.4, 0.25)); quote48(c, 'IL PRIT SON FRÈRE À PART…', 'ET LUI CONFIA TOUT BAS', a1, 260, 60, 70, ramp(t, tBa - 0.7, 0.3));
      const a2 = ramp(t, tSu - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.6); arabicBig(c, 'إني أنا أخوك', 250, a2, 120, ramp(t, tSu - 0.2, 0.4));
      bigWord27(c, '« JE SUIS TON FRÈRE »', 380, a2 * ramp(t, tFr - 0.6, 0.3), 80, '#f6c453'); bigWord27(c, 'NE SOIS PLUS TRISTE…', 470, a2 * ramp(t, tTr - 0.6, 0.3), 60); caption(c, 'Yusuf, verset 69', 535, a2, 28);
    },
  },
  // 7. while the camels were loaded, he put the king's cup in his brother's sack; a crier called: « O caravan, you are thieves! » (Yusuf 70)
  cup: {
    grade: 'rgba(240,210,175,0.05)',
    draw(c, t, d) {
      const tCh = at('cup', 'chargeait', 0, 1.2), tCm = at('cup', 'chameaux', 0, 2.0), tPl = at('cup', 'placa', 0, 3.0), tCo = at('cup', 'coupe', 0, 3.8), tFr = at('cup', 'frere', 0, 6.0),
        tCr = at('cup', 'crieur', 0, 7.4), tCa = at('cup', 'caravane', 0, 9.0), tVo = at('cup', 'voleurs', 0, 10.4);
      const sh = Math.max(0, Math.sin(Math.PI * clamp((t - tVo + 0.1) / 0.6)));
      shots(c, t, [
        [0, (cc, q) => granary48(cc, t, NX48(G48, { z: lerp(1.15, 1.2, ease(seg(q, 0, tPl))), cx: 520, cy: 1320, items: loading48(t, { porter: seg(q, 0.3, 1.8), bx: 700, by: 1800 }) }))],
        [tPl - 0.3, (cc, q) => sackClose48(cc, t, { put: ease(seg(q, 0, 1.6)), bury: seg(q, 1.5, 2.6), away: seg(q, 1.8, 3.0), glow: 0.4, z: lerp(1.0, 1.05, seg(q, 0, 4)) })],
        [tCr - 0.3, (cc, q) => granary48(cc, t, NX48(G48, { z: lerp(1.2, 1.26, ease(seg(q, 0, tVo - tCr))), cx: 660, cy: 1360, shake: sh,
          items: push => { crier48(push, t, 920, 1560, seg(q, 0.2, 0.8)); loadedCamel48Push(push, t, 520, 1500, 3); bros48(push, t, { dx: 60, dy: 0, fn: i => ({ dir: 1, armUp: ramp(t, tVo - 0.1, 0.3) * [0.4, 0, 0.5, 0, 0, 0.45, 0, 0, 0.3, 0][i] }) }); benj48(push, t, 700, 1760, { dir: 1 }); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPl - 0.4, 0.25)); quote48(c, 'ON CHARGEAIT', 'LES CHAMEAUX…', a1, 260, 70, 84, ramp(t, tCm - 0.5, 0.3));
      const a2 = ramp(t, tPl - 0.3, 0.25) * (1 - ramp(t, tCr - 0.4, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'جعل السقاية في رحل أخيه', 240, a2, 88);
      bigWord27(c, 'LA COUPE DU ROI', 365, a2 * ramp(t, tCo - 0.5, 0.3), 80, '#f6c453'); bigWord27(c, 'DANS LE SAC DE SON FRÈRE', 450, a2 * ramp(t, tFr - 0.6, 0.3), 58); caption(c, 'Yusuf, verset 70', 515, a2, 28);
      const a3 = ramp(t, tCr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'أيتها العير إنكم لسارقون', 240, a3, 88);
      bigWord27(c, '« Ô CARAVANE,', 365, a3 * ramp(t, tCa - 0.5, 0.3), 76); bigWord27(c, 'VOUS ÊTES DES VOLEURS ! »', 452, a3 * ramp(t, tVo - 0.5, 0.3), 64 * (1 + 0.12 * sh), '#f6c453');
    },
  },
  // 8. the search, sack by sack: « he began with their bags before his brother's bag » (Yusuf 76); nothing… nothing… and in the last sack, the cup (counter 0 → 11)
  search: {
    grade: 'rgba(240,210,175,0.05)',
    draw(c, t, d) {
      const tFo = at('search', 'fouilla', 0, 0.6), tUn = at('search', 'un', 0, 1.6), tCo = at('search', 'coran', 0, 3.0), tCm = at('search', 'commenca', 0, 4.8), tAv = at('search', 'avant', 0, 6.4), tFr = at('search', 'frere', 0, 7.6),
        tR1 = at('search', 'rien', 0, 8.6), tR2 = at('search', 'rien', 1, 9.6), tDe = at('search', 'dernier', 0, 11.0), tCp = at('search', 'coupe', 0, 12.0);
      const k = lerp(0, 10, ease(seg(t, tFo, tDe - 0.2))) + ease(seg(t, tDe, tCp)), found = ease(seg(t, tCp - 0.1, tCp + 0.5));
      const cur = Math.min(10, Math.floor(k)), [kx, ky] = ROW48[cur];
      const row = (T, o = {}) => push => { searchRow48(push, T, k, { glow: found });
        bros48(push, T, { dx: -40, dy: -235, fn: i => ({ dir: 1, light: 0.85 }) });
        guard48(push, T, 0, kx + 70, ky + 6, { dir: -1, pose: 'kneel', reach: 0.6, noSpear: true });
        guard48(push, T, 2, 1040, 1400, { dir: -1 }); };
      shots(c, t, [
        [0, (cc, q) => granary48(cc, t, NX48(G48, { z: lerp(1.1, 1.18, ease(seg(q, 0, tCo))), cx: 520, cy: 1420, items: row(t) }))],
        [tCo - 0.3, (cc, q) => granary48(cc, t, NX48(G48, { z: lerp(1.6, 1.7, ease(seg(q, 0, tR1 - tCo))), cx: lerp(300, kx + 60, ease(seg(q, 0, tR1 - tCo))), cy: lerp(1600, ky - 100, ease(seg(q, 0, tR1 - tCo))), items: row(t) }))],
        [tR1 - 0.3, (cc, q) => granary48(cc, t, NX48(G48, { z: 2.4, cx: kx + 30, cy: ky - 70, items: row(t) }))],
        [tDe - 0.3, (cc, q) => granary48(cc, t, NX48(G48, { z: lerp(2.3, 2.5, ease(seg(q, 0, 1.2))), cx: ROW48[10][0] - 20, cy: ROW48[10][1] - 110, items: row(t) }))],
        [tCp - 0.15, (cc, q) => sackClose48(cc, t, { lift: ease(seg(q, 0, 1.4)), glow: 1, z: lerp(1.0, 1.08, seg(q, 0, 3)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      flashW(c, 0.5 * Math.max(0, Math.sin(Math.PI * clamp((t - tCp + 0.15) / 0.6))));
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); quote48(c, 'ON FOUILLA LES SACS,', 'UN PAR UN', a1, 260, 70, 92, ramp(t, tUn - 0.5, 0.3));
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - ramp(t, tR1 - 0.4, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'فبدأ بأوعيتهم قبل وعاء أخيه', 240, a2, 80);
      bigWord27(c, 'IL COMMENÇA PAR LEURS SACS,', 365, a2 * ramp(t, tCm - 0.5, 0.3), 56); bigWord27(c, 'AVANT CELUI DE SON FRÈRE', 445, a2 * ramp(t, tAv - 0.5, 0.3), 60, '#f6c453'); caption(c, 'Yusuf, verset 76', 510, a2, 28);
      const a3 = ramp(t, tR1 - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.4);
      bigWord27(c, 'RIEN…', 280, a3 * (1 - ramp(t, tDe - 0.4, 0.2)), 90); bigWord27(c, 'RIEN…', 380, a3 * ramp(t, tR2 - 0.4, 0.3) * (1 - ramp(t, tDe - 0.4, 0.2)), 90);
      bigWord27(c, 'LE DERNIER SAC…', 300, a3 * ramp(t, tDe - 0.3, 0.3), 80); bigWord27(c, 'LA COUPE', 410, a3 * ramp(t, tCp - 0.3, 0.3), 110 * (1 + 0.12 * Math.sin(Math.PI * clamp((t - tCp) / 0.5))), '#f6c453');
      sacks48(c, k, ramp(t, tFo - 0.2, 0.3) * (1 - seg(t, d - 0.4, d)), 1700, found);
    },
  },
  // 9. PROMISE KEPT — « If he steals, a brother of his stole before » — they spoke of Yusuf… in front of Yusuf; he kept it within himself: « Allah knows best what you describe » (Yusuf 77)
  words: {
    grade: 'rgba(240,205,170,0.06)',
    draw(c, t, d) {
      const tDi = at('words', 'dirent', 0, 1.2), tVo = at('words', 'vole', 0, 2.2), tFr = at('words', 'frere', 1, 3.2), tAv = at('words', 'avant', 0, 5.0), tPa = at('words', 'parlaient', 0, 6.0),
        tYu = at('words', 'yusuf', 0, 7.2), tDe = at('words', 'devant', 0, 8.0), tYu2 = at('words', 'yusuf', 1, 8.6), tGa = at('words', 'garda', 0, 10.0), tMo = at('words', 'montrer', 0, 11.8),
        tPe = at('words', 'pensa', 0, 12.6), tAl = at('words', 'allah', 0, 13.6), tRa = at('words', 'racontez', 0, 15.6);
      const pt = i => ({ dir: 1, reach: [0.7, 0, 0.6, 0, 0.65, 0, 0, 0.5, 0, 0][i] * ramp(t, tVo - 0.4, 0.5) });
      shots(c, t, [
        [0, (cc, q) => granary48(cc, t, NX48(DK48, { z: lerp(1.4, 1.46, ease(seg(q, 0, tPa))), cx: 500, cy: 1480, tint: 'rgba(90,20,10,0.12)',
          items: push => { bros48(push, t, { dx: -60, fn: pt }); benj48(push, t, 760, 1700, { dir: -1, dua: true }); searchRow48(push, t, 11, { glow: 0.4 }); },
          props: cc => { whisper33(cc, 220, 1600 - hY48(1600) * 0.95, 1.5, t, 1, ramp(t, tDi - 0.2, 0.4)); } }))],
        [tPa - 0.3, (cc, q) => granary48(cc, t, NX48(DK48, { z: lerp(2.4, 2.55, ease(seg(q, 0, tDe - tPa))), cx: 960, cy: 1190, light: 0.45, lightX: 960, lightW: 240, items: push => yusufTerrace48(push, t, 960) }))],
        [tDe - 0.3, (cc, q) => granary48(cc, t, NX48(DK48, { z: lerp(1.2, 1.15, ease(seg(q, 0, tGa - tDe))), cx: 700, cy: 1400, light: 0.35, lightX: 960, lightW: 240,
          items: push => { yusufTerrace48(push, t, 960); bros48(push, t, { dx: 0, fn: pt }); benj48(push, t, 700, 1760, { dir: -1, dua: true }); } }))],
        [tGa - 0.3, (cc, q) => granary48(cc, t, NX48(DK48, { z: lerp(2.6, 2.75, ease(seg(q, 0, d - tGa))), cx: 960, cy: 1170, light: 0.3 + 0.4 * ramp(t, tAl - 0.4, 0.6), lightX: 960, lightW: 240, items: push => yusufTerrace48(push, t, 960) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPa - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'إن يسرق فقد سرق أخ له من قبل', 240, a1, 80);
      bigWord27(c, '« S\'IL A VOLÉ,', 365, a1 * ramp(t, tVo - 0.5, 0.3), 76); bigWord27(c, 'UN FRÈRE À LUI A DÉJÀ VOLÉ »', 450, a1 * ramp(t, tFr - 0.5, 0.3), 54, '#f6c453'); caption(c, 'Yusuf, verset 77', 515, a1, 28);
      const a2 = ramp(t, tPa - 0.3, 0.25) * (1 - ramp(t, tGa - 0.4, 0.25)); quote48(c, 'ILS PARLAIENT DE YUSUF…', 'DEVANT YUSUF', a2, 260, 66, 100, ramp(t, tDe - 0.4, 0.3));
      const a3 = ramp(t, tGa - 0.3, 0.25) * (1 - ramp(t, tPe - 0.4, 0.25)); topShade(c, a3 * 1.5); arabic(c, 'فأسرها يوسف في نفسه', 240, a3, 96);
      bigWord27(c, 'IL GARDA CELA EN LUI', 370, a3, 74, '#f6c453'); caption(c, 'sans rien leur montrer', 445, a3 * ramp(t, tMo - 0.6, 0.3), 36);
      const a4 = ramp(t, tPe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a4 * 1.5); arabic(c, 'والله أعلم بما تصفون', 240, a4, 100);
      bigWord27(c, '« ALLAH SAIT MIEUX', 370, a4 * ramp(t, tAl - 0.4, 0.3), 70); bigWord27(c, 'CE QUE VOUS RACONTEZ »', 455, a4 * ramp(t, tRa - 0.8, 0.3), 64, '#f6c453'); caption(c, 'Yusuf, verset 77', 520, a4, 28);
    },
  },
  // 10. the question to the viewer: why did Yusuf hide the cup? revenge? « Thus did We plan for Yusuf » (Yusuf 76): the way to keep his brother near him
  question: {
    grade: 'rgba(240,210,180,0.06)',
    draw(c, t, d) {
      const tPo = at('question', 'pourquoi', 0, 0.4), tCa = at('question', 'cache', 0, 1.6), tCp = at('question', 'coupe', 0, 2.4), tVe = at('question', 'venger', 0, 3.6), tCo = at('question', 'coran', 0, 5.2),
        tAi = at('question', 'ainsi', 0, 6.6), tPl = at('question', 'plan', 0, 8.4), tMo = at('question', 'moyen', 0, 10.4), tGa = at('question', 'garder', 0, 11.4), tPr = at('question', 'pres', 0, 12.6);
      shots(c, t, [
        [0, (cc, q) => sackClose48(cc, t, { cupShow: true, bury: 0.6, put: 1, glow: 0.6, dim: 0.3, z: lerp(1.0, 1.06, ease(seg(q, 0, tVe))) })],
        [tVe - 0.3, (cc, q) => granary48(cc, t, NX48(DK48, { z: lerp(1.6, 1.55, ease(seg(q, 0, tCo - tVe))), cx: 380, cy: 1520, items: push => bros48(push, t, { fn: i => ({ dir: 1 }) }) }))],
        [tCo - 0.3, (cc, q) => granary48(cc, t, NX48(DK48, { z: lerp(1.9, 2.0, ease(seg(q, 0, tMo - tCo))), cx: 940, cy: 1240, light: ramp(q, 0.2, 1.0) * 0.6, lightX: 960, lightW: 260, items: push => yusufTerrace48(push, t, 960) }))],
        [tMo - 0.3, (cc, q) => hall48(cc, t, { z: lerp(1.6, 1.68, ease(seg(q, 0, d - tMo))), cx: 860, cy: 1300, light: 0.4, lightX: 900, lightW: 300, yusuf: { x: 960, reach: 0.4 },
          items: push => push(1520, c2 => fig(c2, BENJ48, { x: 760, y: 1520, h: hH48(1520) * 0.95, dir: 1, t: t + 3, light: 1, ink: 0.6 })) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShade(c, a1 * 1.6);
      bigWord27(c, 'POURQUOI YUSUF', 260, a1, 80); bigWord27(c, 'A-T-IL CACHÉ LA COUPE ?', 360, a1 * ramp(t, tCa - 0.5, 0.3), 70, '#f6c453');
      bigWord27(c, 'POUR SE VENGER ?', 460, a1 * ramp(t, tVe - 0.5, 0.3), 62); caption(c, 'réponds en commentaire', 540, a1 * ramp(t, tVe + 0.6, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - ramp(t, tMo - 0.4, 0.25)); topShade(c, a2 * 1.6); arabic(c, 'كذلك كدنا ليوسف', 240, a2, 110);
      bigWord27(c, '« AINSI, NOUS AVONS INSPIRÉ', 365, a2 * ramp(t, tAi - 0.5, 0.3), 54); bigWord27(c, 'CE PLAN À YUSUF »', 445, a2 * ramp(t, tPl - 0.5, 0.3), 70, '#f6c453'); caption(c, 'Yusuf, verset 76', 510, a2, 28);
      const a3 = ramp(t, tMo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote48(c, 'POUR GARDER SON FRÈRE', 'PRÈS DE LUI', a3, 260, 62, 96, ramp(t, tPr - 0.6, 0.3));
    },
  },
  // 11. the lesson: falsely accused in front of him, he could have answered; he chose silence. Real strength = keep what hurts to yourself… and let Allah set things right
  lesson: {
    grade: 'rgba(250,220,185,0.07)',
    draw(c, t, d) {
      const tAc = at('lesson', 'accusait', 0, 0.8), tTo = at('lesson', 'tort', 0, 1.6), tRe = at('lesson', 'repondre', 0, 4.0), tCh = at('lesson', 'choisi', 0, 5.0), tTa = at('lesson', 'taire', 0, 6.0),
        tVr = at('lesson', 'vraie', 0, 6.8), tFo = at('lesson', 'force', 0, 7.4), tBl = at('lesson', 'blesse', 0, 9.8), tAl = at('lesson', 'allah', 0, 11.4), tAr = at('lesson', 'arranger', 0, 12.0);
      shots(c, t, [
        [0, (cc, q) => granary48(cc, t, NX48(DK48, { z: lerp(1.15, 1.2, ease(seg(q, 0, tCh))), cx: 700, cy: 1380, light: 0.3, lightX: 960, lightW: 240,
          items: push => { yusufTerrace48(push, t, 960); bros48(push, t, { dx: 20, fn: i => ({ dir: 1, reach: [0.6, 0, 0.5, 0, 0, 0, 0, 0.5, 0, 0][i] }) }); } }))],
        [tCh - 0.3, (cc, q) => granary48(cc, t, NX48(DK48, { z: lerp(2.7, 2.85, ease(seg(q, 0, tVr - tCh))), cx: 960, cy: 1160, light: 0.5, lightX: 960, lightW: 240, items: push => yusufTerrace48(push, t, 960) }))],
        [tVr - 0.3, (cc, q) => secret48(cc, t, { z: lerp(1.2, 1.3, ease(seg(q, 0, tAl - tVr))), cx: 540, cy: 1300, hand: 1, glow: 0.6 })],
        [tAl - 0.3, (cc, q) => hero48(cc, t, { z: lerp(1.1, 1.18, ease(seg(q, 0, d - tAl))), cy: 1350, glow: 0.8, light: 0.4 * ramp(q, 0, 1), lightX: 960, lightW: 260 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCh - 0.4, 0.25)); quote48(c, 'ON L\'ACCUSAIT À TORT,', 'IL AURAIT PU RÉPONDRE', a1, 260, 64, 66, ramp(t, tRe - 0.8, 0.3));
      const a2 = ramp(t, tCh - 0.3, 0.25) * (1 - ramp(t, tVr - 0.4, 0.25)); quote48(c, 'IL A CHOISI', 'DE SE TAIRE', a2, 260, 76, 100, ramp(t, tTa - 0.6, 0.3));
      const a3 = ramp(t, tVr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.6); arabic(c, 'فصبر جميل', 230, a3, 120);
      bigWord27(c, 'LA VRAIE FORCE :', 360, a3 * ramp(t, tFo - 0.6, 0.3), 70); bigWord27(c, 'GARDER CE QUI TE BLESSE…', 445, a3 * ramp(t, tBl - 0.8, 0.3), 62, '#f6c453');
      bigWord27(c, 'ET LAISSER ALLAH ARRANGER', 525, a3 * ramp(t, tAr - 0.6, 0.3), 56, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      hero48(c, 60 + t, { z: lerp(1.4, 1.37, seg(t, 0, d)), cy: 1300 });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaText48(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero48(c, 60 + cd + t, { z: lerp(1.37, 1.33, seg(t, 0, d - 0.8)), cy: 1300 }); }
      else hero48(c, 0, { z: 1.32 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaText48(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts48(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero48(c, 3, { z: 1.45, cy: 1470 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag48(c, 1);
      textS(c, 'LA COUPE DU ROI', 250, 1, '700 96px Lora', 96, '#f6c453', 24);
      textGlow(c, 'DANS LE SAC DE SON FRÈRE', W / 2, 360, '700 64px Lora', '#fff6e0', 1, '#000', 24);
      textGlow(c, '…et c\'est Yusuf qui l\'y avait mise', W / 2, 450, 'italic 500 44px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'صواع الملك', 1660, 1, 120);
      textGlow(c, 'La coupe du roi · sourate Yusuf', W / 2, 1790, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
