
// ---------- episode 42 scenes
const all42 = (...fs) => push => fs.forEach(f => f && f(push));
// a person standing / kneeling on the near bank of the Nile (height by depth); o.baby = the baby in her arms (its light)
const bank42p = (c, T, base, o) => push => push(o.y, () => { const h = (o.h || hY42(o.y)) * (base.child ? 0.86 : 1), p = NX42({ T, h }, o); who42(c, base, p); if (o.baby) babyIn42(c, p, o.baby, o.cry || 0, T); });
const hx42 = (x) => nbY42(x) + 46; // where a person kneels at the water's edge
// the mother's room (dkRoom of episode 23): the mother sitting on the mat with the baby on her lap, the sister standing by her
const RM42 = { x: 640, y: 1612, h: 430 }, RS42 = { x: 905, y: 1600, h: 340 };
function room42(c, T, o = {}) {
  const nt = o.night === undefined ? 1 : o.night;
  dkRoom(c, T, { night: nt, z: o.z || 1, cx: o.cx || 560, cy: o.cy || 1300, lamp: o.lamp === undefined ? 0.7 : o.lamp, shaft: o.shaft === undefined ? 0 : o.shaft });
  if (o.torch) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, RWX, RWY - 60, 260, '#ff9a4a', 0.35 * o.torch * (0.8 + 0.2 * Math.sin(T * 9))); // torchlight passing outside the window
    const lg = c.createLinearGradient(RWX, RWY, 700, 1650); lg.addColorStop(0, `rgba(255,150,70,${0.22 * o.torch})`); lg.addColorStop(1, 'rgba(255,150,70,0)'); c.fillStyle = lg;
    c.beginPath(); c.moveTo(RWX - 70 + o.torchX * 120, RWY - 150); c.lineTo(RWX + 70 + o.torchX * 120, RWY - 150); c.lineTo(820 + o.torchX * 300, 1660); c.lineTo(480 + o.torchX * 300, 1660); c.closePath(); c.fill(); c.restore(); }
  const m = NX42(RM42, { pose: 'sit', dir: 1, t: T, light: o.mLight === undefined ? 0.9 : o.mLight, wind: 0, ink: 0.75, dua: o.dua }, o.m || {});
  if (o.sister !== false) who42(c, SISTER42, NX42(RS42, { dir: -1, T: T + 2, light: 0.85, wind: 0, reach: o.sReach || 0 }, o.s || {}));
  who42(c, MOTHER42, NX42(m, { T }));
  if (o.baby !== false) { const [bx, by] = babyIn42(c, m, o.baby === undefined ? 0.7 : o.baby, o.cry || 0, T);
    if (o.halo) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, bx - 20, by, 240, '#ffe8c0', 0.3 * o.halo); c.restore(); sparkle(c, T, bx, by - 260, 8, 160, 4261, 0.5 * o.halo); } }
  if (o.post) o.post(c);
  dkRoomFg(c, T, { night: nt });
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.light) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, W / 2 + 60, 900, 900, '#cfdcff', 0.16 * o.light); c.restore(); rays(c, RWX - 20, 380, 2.1, 0.6, 1400, 10, '#e0e8ff', 0.05 * o.light, T + 100, 4262); }
  if (o.vision) visionFx34(c, o.vision);
  if (o.dark) { c.fillStyle = `rgba(4,6,12,${o.dark})`; c.fillRect(0, 0, W, H); }
}
// Pharaoh's hall (hall39 of episode 39) with the people of the scene
function hall42(c, T, o = {}) { hall39(c, T, { z: o.z || 1, cx: o.cx, cy: o.cy || 1100, phStand: o.phStand, point: o.point || 0, guards: o.guards, people: o.people, post: o.post });
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  if (o.vision) visionFx34(c, o.vision);
  const v = c.createRadialGradient(W / 2, H * 0.5, H * 0.3, W / 2, H * 0.5, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.45)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }
const asiyaH42 = (c, T, o) => { const p = NX42({ x: 360, y: 1610, h: 400, dir: 1, T: T + 1, light: 1, wind: 0.1 }, o); who42(c, ASIYA42, p); if (o.baby !== false) babyIn42(c, p, o.baby === undefined ? 0.7 : o.baby, o.cry || 0, T); return p; };
// soldiers with torches walking along the bank at night (right -> left), feet driven by the distance
function soldiers42(c, T, dist, y = 1800) { [0, 1, 2].forEach(i => { const x = 1150 + i * 210 - dist, h = hY42(y) * (0.96 + i * 0.03), o = { x, y: y + i * 6, h, dir: -1, t: T + i, light: 0.45, wind: 0.2, ink: 0.7, walk: stepOf(dist, h) + i * 0.33, reach: 0.35 };
  fig(c, SOLDIER, o); heldTorch(c, o, T, i); }); }

const SCENES = {
  // 1. HOOK — a mother laid her baby in a chest, on the river… and the river carried him to Pharaoh's palace (Ta-Ha 39, Al-Qasas 7-8)
  hook: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const tCo = at('hook', 'coffre', 0, 2.4), tFl = at('hook', 'fleuve', 0, 3.4), tF2 = at('hook', 'fleuve', 1, 4.6), tPo = at('hook', 'porte', 0, 5.2), tPa = at('hook', 'palais', 0, 6.0), tPh = at('hook', 'pharaon', 0, 6.6);
      shots(c, t, [
        [0, (cc, q) => hero42(cc, t, { z: lerp(1.0, 1.07, ease(seg(q, 0, tFl))), cy: lerp(1330, 1360, ease(seg(q, 0, tFl))), ch: { x: 560 + q * 6, lid: 0.22 } })],
        [tFl - 0.3, (cc, q) => nile42(cc, t, { sky: 'gold', sunA: 0.85, sunX: 800, sunY: 940, palace: { x: 1220, s: 0.34 }, z: lerp(2.5, 2.6, ease(seg(q, 0, tPa - tFl))), cx: 600 + q * 8, cy: 1400, chests: [{ x: 600 + q * 8, y: 1460, lid: 0.22, glow: 1 }] })],
        [tPa - 0.35, (cc, q) => landing42(cc, t, { sky: 'gold', sunA: 0.8, z: lerp(1.0, 1.05, ease(seg(q, 0, d - tPa))), cy: 1300, chests: [{ x: lerp(250, 520, easeOut(seg(q, 0, d - tPa + 0.5))), y: 1690, lid: 0.22, glow: 1 }] })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts42(c, 1 - ramp(t, tPo - 0.5, 0.25));
      const a2 = ramp(t, tPo - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); seriesTag42(c, a2);
      quote42(c, '…JUSQU\'AU PALAIS', 'DE PHARAON', a2, 260, 80, 100, ramp(t, tPh - 0.5, 0.3));
      caption(c, 'Coran, sourate Al-Qasas, versets 7 et 8', 480, a2 * ramp(t, tPh, 0.3), 30);
    },
  },
  // 2. the story of Moussa as a baby, sura Al-Qasas; the open loop: a little sister, walking far off along the river, changed everything
  promise: {
    grade: 'rgba(240,215,175,0.05)',
    draw(c, t, d) {
      const tMo = at('promise', 'moussa', 0, 1.2), tSo = at('promise', 'sourate', 0, 2.4), tQa = at('promise', 'alqasas', 0, 3.0), tPe = at('promise', 'petite', 0, 4.6), tSu = at('promise', 'sur', 0, 5.0),
        tMa = at('promise', 'marchait', 0, 5.8), tLo = at('promise', 'loin', 0, 6.4), tCh = at('promise', 'change', 0, 8.6);
      const walk = (cc, q, z, cyy, dx) => { const dist = (q + 1.5) * 62, sx = 120 + dist, y = 1830, chx = sx + 480;
        nile42(cc, t, { sky: 'day', z, cx: sx + dx, cy: cyy, palace: { x: 1700, s: 0.34 }, chests: [{ x: chx, y: 1440, lid: 0.22, glow: 0.8 }],
          hide: [[260, 1910, 1.05, 4611], [700, 1900, 1.0, 4612], [1100, 1915, 1.1, 4613], [1500, 1905, 1.05, 4614]],
          items: bank42p(cc, t, SISTER42, { x: sx, y, dir: 1, walk: stepOf(dist, hY42(y) * 0.86) }) }); };
      shots(c, t, [
        [0, (cc, q) => nile42(cc, t, { sky: 'day', z: lerp(1.15, 1.1, ease(seg(q, 0, tPe))), cx: 600, cy: 1380, palace: { x: 1220, s: 0.34 }, chests: [{ x: 520 + q * 10, y: 1470, lid: 0.22, glow: 0.8 }] })],
        [tPe - 0.3, (cc, q) => walk(cc, q, 1.25, 1530, 260)],
        [tCh - 0.4, (cc, q) => walk(cc, q + tCh - tPe, lerp(1.9, 2.0, seg(q, 0, d - tCh)), 1650, 60)],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tPe - 0.4, 0.25)); topShade(c, a0 * 1.4); arabic(c, 'القصص', 250, a0, 150); seriesTag42(c, a0);
      bigWord27(c, 'SOURATE AL-QASAS', 400, a0 * ramp(t, tSo - 0.4, 0.3), 80, '#f6c453'); caption(c, 'l\'histoire de Moussa bébé', 470, a0 * ramp(t, tMo - 0.3, 0.3), 34);
      const a1 = ramp(t, tPe - 0.2, 0.25) * (1 - seg(t, d - 0.4, d));
      quote42(c, 'UNE PETITE SŒUR…', 'QUI A TOUT CHANGÉ', a1, 260, 78, 88, ramp(t, tCh - 0.5, 0.3));
      caption(c, 'elle marchait de loin, le long du fleuve', 470, a1 * ramp(t, tMa - 0.3, 0.3) * (1 - ramp(t, tCh - 0.5, 0.3)), 32);
    },
  },
  // 3. Egypt: Pharaoh exalted himself in the land (Al-Qasas 4); he feared a boy of the Children of Israel (exegetes); he had their newborn sons killed
  decree: {
    grade: 'rgba(220,200,190,0.05)',
    draw(c, t, d) {
      const tEg = at('decree', 'egypte', 0, 0.4), tPh = at('decree', 'pharaon', 0, 1.0), tDo = at('decree', 'dominait', 0, 1.6), tEx = at('decree', 'exegetes', 0, 3.0), tCr = at('decree', 'craignait', 0, 3.8),
        tGa = at('decree', 'garcon', 0, 4.6), tIs = at('decree', 'israel', 0, 5.6), tTr = at('decree', 'trone', 0, 6.8), tAl = at('decree', 'alors', 0, 7.4), tTu = at('decree', 'tuer', 0, 8.2),
        tNo = at('decree', 'nouveaunes', 0, 8.8), tPe = at('decree', 'peur', 0, 11.6), tMo = at('decree', 'moussa', 0, 12.4);
      shots(c, t, [
        [0, (cc, q) => hall42(cc, t, { z: lerp(1.0, 1.05, ease(seg(q, 0, tEx))), cx: 600, cy: 1100 })],
        [tEx - 0.3, (cc, q) => hall42(cc, t, { z: lerp(1.6, 1.68, ease(seg(q, 0, tAl - tEx))), cx: 720, cy: 1260, phStand: true, point: 0.9 * ramp(q, tTr - tEx - 0.5, 0.5), tint: `rgba(120,20,10,${0.12 * ramp(q, tTr - tEx - 0.5, 0.6)})` })],
        [tAl - 0.3, (cc, q) => { const dist = (q + 0.3) * 95, lampK = 1 - ramp(dist, 520, 120);
          nile42(cc, t, { sky: 'night', night: 1, moon: { x: 820, y: 420 }, z: lerp(1.0, 1.04, seg(q, 0, tPe - tAl)), cx: 560, cy: 1400, lamp: 0.6, house: { x: 230, y: 1760, w: 540, h: 480, lamp: lampK },
            items: push => push(1800, () => soldiers42(cc, t, dist)),
            post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; [0, 1, 2].forEach(i => glow(c2, 1150 + i * 210 - dist + 70, 1450, 260, '#ff9a4a', 0.08)); c2.restore(); } }); }],
        [tPe - 0.45, (cc, q) => room42(cc, t, { night: 1, lamp: 0.55, z: lerp(1.25, 1.32, ease(seg(q, 0, d - tPe))), cx: 720, cy: 1390, torch: 1 - ramp(q, 0.8, 1.6), torchX: q * 0.5, baby: 0.4 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tEx - 0.4, 0.25)); topShade(c, a1 * 1.4); arabic(c, 'إن فرعون علا في الأرض', 240, a1 * ramp(t, tPh - 0.4, 0.3), 92);
      bigWord27(c, 'EN ÉGYPTE, PHARAON', 365, a1, 72); bigWord27(c, 'DOMINAIT LE PAYS', 445, a1 * ramp(t, tDo - 0.5, 0.3), 80, '#f6c453'); caption(c, 'Al-Qasas, verset 4', 510, a1, 28);
      const a2 = ramp(t, tEx - 0.3, 0.25) * (1 - ramp(t, tAl - 0.4, 0.25)); quote42(c, 'IL CRAIGNAIT UN GARÇON', 'DES FILS D\'ISRAËL', a2, 260, 66, 84, ramp(t, tGa, 0.3));
      caption(c, 'selon les exégètes (Ibn Kathir, al-Tabari)', 470, a2, 30);
      const a3 = ramp(t, tAl - 0.3, 0.25) * (1 - ramp(t, tPe - 0.5, 0.25)); topShade(c, a3 * 1.4); arabic(c, 'يذبح أبناءهم', 240, a3, 110);
      bigWord27(c, 'IL FAISAIT TUER', 365, a3 * ramp(t, tTu - 0.5, 0.3), 76); bigWord27(c, 'LEURS NOUVEAU-NÉS GARÇONS', 445, a3 * ramp(t, tNo - 0.5, 0.3), 64, '#f6c453'); caption(c, 'Al-Qasas, verset 4', 510, a3, 28);
      const a4 = ramp(t, tPe - 0.45, 0.25) * (1 - seg(t, d - 0.4, d)); quote42(c, 'C\'EST DANS CETTE PEUR', 'QUE MOUSSA EST NÉ', a4, 260, 72, 88, ramp(t, tMo - 0.5, 0.3));
    },
  },
  // 4. Allah inspired his mother: « Nurse him; and if you fear for him, cast him into the river; do not fear, do not grieve: We will return him to you
  //    and make him one of the messengers » (Al-Qasas 7) — the two promises appear
  inspire: {
    grade: 'rgba(210,215,240,0.05)',
    draw(c, t, d) {
      const tIn = at('inspire', 'inspira', 0, 0.6), tAl = at('inspire', 'allaitele', 0, 1.8), tCr = at('inspire', 'crains', 0, 3.0), tJe = at('inspire', 'jettele', 0, 4.2), tFl = at('inspire', 'fleuve', 0, 5.0),
        tC2 = at('inspire', 'crains', 1, 5.8), tAt = at('inspire', 'attriste', 0, 6.8), tRe = at('inspire', 'rendrons', 0, 8.4), tFe = at('inspire', 'ferons', 0, 9.6), tMe = at('inspire', 'messager', 0, 10.6);
      shots(c, t, [
        [0, (cc, q) => room42(cc, t, { night: 1, lamp: 0.65, z: lerp(1.22, 1.28, ease(seg(q, 0, tJe))), cx: 720, cy: 1390, baby: 0.45, light: ramp(q, tIn - 0.2, 1.2), halo: 0.5 * ramp(q, tIn, 1) })],
        [tJe - 0.3, (cc, q) => nile42(cc, t, { sky: 'night', to: 'dawn', k: 0.25 + 0.3 * seg(q, 0, tC2 - tJe), night: 0.8, moon: { x: 300, y: 430, a: 0.6 }, z: lerp(1.0, 1.05, ease(seg(q, 0, tC2 - tJe))), cy: 1380, house: { x: 130, y: 1800, w: 520, h: 470, lamp: 0.8 }, vision: 0.3 })],
        [tC2 - 0.3, (cc, q) => room42(cc, t, { night: 1, lamp: 0.75, z: lerp(1.75, 1.82, ease(seg(q, 0, d - tC2))), cx: 700, cy: 1420, baby: 0.6, halo: 0.6, sister: false, light: 0.6 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tJe - 0.4, 0.25)); topShade(c, a1 * 1.4); arabic(c, 'وأوحينا إلى أم موسى أن أرضعيه', 240, a1, 80);
      bigWord27(c, 'ALLAH INSPIRA À SA MÈRE :', 365, a1, 58); bigWord27(c, '« ALLAITE-LE »', 445, a1 * ramp(t, tAl - 0.5, 0.3), 88, '#f6c453'); caption(c, 'Al-Qasas, verset 7', 510, a1, 28);
      const a2 = ramp(t, tJe - 0.3, 0.25) * (1 - ramp(t, tC2 - 0.4, 0.25)); topShade(c, a2 * 1.4); arabic(c, 'فإذا خفت عليه فألقيه في اليم', 240, a2, 84);
      bigWord27(c, '« SI TU CRAINS POUR LUI,', 365, a2, 62); bigWord27(c, 'JETTE-LE DANS LE FLEUVE »', 445, a2 * ramp(t, tFl - 0.5, 0.3), 66, '#f6c453'); caption(c, 'Al-Qasas, verset 7', 510, a2, 28);
      const a3 = ramp(t, tC2 - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.6);
      const b1 = a3 * (1 - ramp(t, tRe - 0.5, 0.25)); bigWord27(c, '« NE CRAINS PAS,', 300, b1, 76); bigWord27(c, 'NE T\'ATTRISTE PAS »', 390, b1 * ramp(t, tAt - 0.5, 0.3), 76, '#f6c453');
      const b2 = a3 * ramp(t, tRe - 0.5, 0.25); arabic(c, 'إنا رادوه إليك وجاعلوه من المرسلين', 250, b2, 74);
      promises42(c, 0, b2, 380, ramp(t, tFe - 0.4, 0.3)); caption(c, 'les deux promesses — Al-Qasas, verset 7', 540, b2 * ramp(t, tMe - 0.3, 0.3), 28);
    },
  },
  // 5. she laid him in a chest and gave it to the river (Ta-Ha 39); « Follow him » (Al-Qasas 11); the sister walks along the bank, watching from afar
  river: {
    grade: 'rgba(250,215,190,0.05)',
    draw(c, t, d) {
      const tDe = at('river', 'deposa', 0, 0.8), tCo = at('river', 'coffre', 0, 1.6), tCf = at('river', 'confia', 0, 2.4), tFl = at('river', 'fleuve', 0, 3.0), tPu = at('river', 'puis', 0, 3.8), tSu = at('river', 'sur', 0, 4.6),
        tSl = at('river', 'suisle', 0, 5.2), tPe = at('river', 'petite', 0, 6.4), tMa = at('river', 'marcha', 0, 6.8), tRi = at('river', 'rive', 0, 7.8), tOb = at('river', 'observant', 0, 8.6), tLo = at('river', 'loin', 0, 9.4),
        tPr = at('river', 'personne', 0, 10.4), tRm = at('river', 'remarque', 0, 11.0);
      const MX = 470, MY = hx42(470);
      const chestAt = q => { const k = Math.max(0, q - tCf + 0.2); return { x: 650 + k * 34 + k * k * 6, y: Math.max(1480, nbY42(650) - 30 - k * 26) }; };
      shots(c, t, [
        [0, (cc, q) => { const ch = chestAt(q); nile42(cc, t, { sky: 'dawn', to: 'gold', k: 0.2, sunA: 0.6, sunX: 900, sunY: 1000, z: lerp(1.35, 1.4, ease(seg(q, 0, tPu))), cx: 560, cy: 1570, house: { x: -170, y: 1800, w: 540, h: 480, lamp: 0.4 },
          chests: [{ x: ch.x, y: ch.y, lid: 0.22, glow: 1 }],
          items: all42(bank42p(cc, t, MOTHER42, { x: MX, y: MY, pose: 'kneel', dir: 1, reach: lerp(0.85, 0.35, ramp(q, tCf + 0.3, 0.8)), light: 1 }),
            bank42p(cc, t, SISTER42, { x: 250, y: 1830, dir: 1, light: 0.95 })) }); }],
        [tPu - 0.3, (cc, q) => { const ch = chestAt(q + tPu); nile42(cc, t, { sky: 'dawn', to: 'gold', k: 0.25, sunA: 0.65, sunX: 900, sunY: 1000, z: lerp(1.6, 1.66, ease(seg(q, 0, tMa - tPu))), cx: 400, cy: 1640, house: { x: -170, y: 1800, w: 540, h: 480, lamp: 0.4 },
          chests: [{ x: ch.x, y: ch.y, lid: 0.22, glow: 1 }],
          items: all42(bank42p(cc, t, MOTHER42, { x: MX, y: MY, pose: 'kneel', dir: q < 0.25 ? 1 : -1, reach: 0.7 * ramp(q, tSl - tPu - 0.4, 0.4), light: 1 }),
            bank42p(cc, t, SISTER42, { x: 250, y: 1830, dir: 1, light: 1 })) }); }],
        [tMa - 0.3, (cc, q) => { const dist = q * 70, sx = 300 + dist, y = 1830; nile42(cc, t, { sky: 'dawn', to: 'gold', k: 0.4, sunA: 0.7, sunX: 1100, sunY: 1000, z: 1.3, cx: sx + 260, cy: 1550, palace: { x: 2200, s: 0.34 },
          chests: [{ x: sx + 560 + dist * 0.2, y: 1450, lid: 0.22, glow: 0.9 }], hide: [[560, 1905, 1.05, 4621], [1000, 1912, 1.1, 4622], [1350, 1902, 1.0, 4623]],
          items: bank42p(cc, t, SISTER42, { x: sx, y, dir: 1, walk: stepOf(dist, hY42(y) * 0.86), light: 1 }) }); }],
        [tOb - 0.3, (cc, q) => nile42(cc, t, { sky: 'dawn', to: 'gold', k: 0.5, sunA: 0.7, sunX: 1100, sunY: 1000, z: lerp(1.9, 2.0, ease(seg(q, 0, d - tOb))), cx: 700, cy: 1660, palace: { x: 2200, s: 0.34 },
          chests: [{ x: 1080 + q * 14, y: 1380, lid: 0.22, glow: 0.9 }], hide: [[700, 1870, 1.0, 4624], [880, 1900, 1.1, 4625]], fg: true,
          items: bank42p(cc, t, SISTER42, { x: 610, y: 1840, dir: 1, light: 0.95, reach: 0.15 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPu - 0.4, 0.25)); topShade(c, a1 * 1.4); arabic(c, 'أن اقذفيه في التابوت فاقذفيه في اليم', 240, a1, 76);
      bigWord27(c, 'ELLE LE DÉPOSA DANS UN COFFRE', 365, a1, 54); bigWord27(c, 'ET LE CONFIA AU FLEUVE', 445, a1 * ramp(t, tCf - 0.5, 0.3), 68, '#f6c453'); caption(c, 'Ta-Ha, verset 39', 510, a1, 28);
      const a2 = ramp(t, tPu - 0.3, 0.25) * (1 - ramp(t, tMa - 0.4, 0.25)); topShade(c, a2 * 1.4); arabic(c, 'وقالت لأخته قصيه', 240, a2, 110);
      bigWord27(c, 'ELLE DIT À SA SŒUR :', 365, a2, 64); bigWord27(c, '« SUIS-LE »', 455, a2 * ramp(t, tSl - 0.5, 0.3), 100, '#f6c453'); caption(c, 'Al-Qasas, verset 11', 525, a2, 28);
      const a3 = ramp(t, tMa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); route42(c, 0.08 + 0.32 * seg(t, tMa, d), a3 * (1 - ramp(t, tOb - 0.5, 0.3)), 330);
      const a4 = ramp(t, tOb - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a4 * 1.4); arabic(c, 'فبصرت به عن جنب وهم لا يشعرون', 240, a4, 80);
      bigWord27(c, 'ELLE L\'OBSERVAIT DE LOIN', 365, a4, 66); bigWord27(c, 'SANS QU\'ON LA REMARQUE', 445, a4 * ramp(t, tPr - 0.5, 0.3), 66, '#f6c453'); caption(c, 'Al-Qasas, verset 11', 510, a4, 28);
    },
  },
  // 6. the chest reached the palace; Pharaoh's people picked it up (Al-Qasas 8); his wife: « a joy of the eye for me and for you; do not kill him;
  //    perhaps he will benefit us, or we will adopt him as a son » (Al-Qasas 9). Asiya opened the chest = according to the exegetes
  palace: {
    grade: 'rgba(250,220,180,0.05)',
    draw(c, t, d) {
      const tAr = at('palace', 'arriva', 0, 0.6), tPa = at('palace', 'palais', 0, 1.2), tGe = at('palace', 'gens', 0, 2.2), tRe = at('palace', 'recueillirent', 0, 3.2), tEp = at('palace', 'epouse', 0, 4.4),
        tJo = at('palace', 'joie', 0, 5.6), tYe = at('palace', 'yeux', 0, 6.4), tTi = at('palace', 'tiens', 0, 7.0), tTu = at('palace', 'tuez', 0, 8.2), tUt = at('palace', 'utile', 0, 9.8), tAd = at('palace', 'adopterons', 0, 11.0), tFi = at('palace', 'fils', 0, 12.0);
      const maids = (cc, k) => push => { push(1500, () => who42(cc, MAIDS42[0], { x: 420, y: 1500, h: hL42(1500), pose: 'kneel', dir: 1, T: t, reach: 0.6 * k, light: 1 }));
        push(1501, () => who42(cc, MAIDS42[1], { x: 680, y: 1500, h: hL42(1500), pose: 'kneel', dir: -1, T: t + 1, reach: 0.6 * k, light: 1 })); };
      shots(c, t, [
        [0, (cc, q) => landing42(cc, t, { sky: 'gold', sunA: 0.8, z: lerp(1.0, 1.04, ease(seg(q, 0, tRe))), cy: 1300, chests: [{ x: lerp(-120, 540, easeOut(seg(q, 0, tRe + 0.6))), y: 1680, lid: 0.22, glow: 1 }],
          items: push => push(1414, () => who42(cc, ASIYA42, { x: 800, y: 1372, h: hL42(1372), dir: -1, T: t + 1, light: 1, reach: 0.4 * ramp(q, tGe - 0.3, 0.5) })) })],
        [tRe - 0.3, (cc, q) => landing42(cc, t, { sky: 'gold', sunA: 0.8, z: lerp(1.5, 1.55, ease(seg(q, 0, tEp - tRe))), cx: 560, cy: 1420, chests: [{ x: 550, y: 1498, onStep: true, lid: 0.22, glow: 1 }],
          items: all42(maids(cc, 1 - ramp(q, 0.8, 0.6)), push => push(1414, () => who42(cc, ASIYA42, { x: 800, y: 1414, h: hL42(1414), dir: -1, T: t + 1, light: 1 }))) })],
        [tEp - 0.3, (cc, q) => landing42(cc, t, { sky: 'gold', sunA: 0.8, z: lerp(2.5, 2.6, ease(seg(q, 0, tTu - tEp))), cx: 600, cy: 1415, chests: [{ x: 550, y: 1498, onStep: true, lid: ease(seg(q, 0.2, tJo - tEp + 0.3)), glow: 1 }],
          items: push => push(1499, () => who42(cc, ASIYA42, { x: 690, y: 1498, h: hL42(1498), pose: 'kneel', dir: -1, T: t + 1, light: 1.05, reach: 0.55 * ramp(q, 0, 0.5) })),
          post: c2 => sparkle(c2, t, 540, 1330, 8, 90, 4271, 0.5 * ramp(q, tJo - tEp, 0.6)) })],
        [tTu - 0.4, (cc, q) => hall42(cc, t, { z: lerp(1.12, 1.18, ease(seg(q, 0, d - tTu))), cx: 560, cy: 1180, guards: true,
          people: c2 => asiyaH42(c2, t, { x: 470, y: 1612, h: 410, dir: 1, baby: 0.9 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tEp - 0.4, 0.25)); route42(c, lerp(0.45, 1, ease(seg(t, 0, tRe))), a1 * (1 - ramp(t, tRe - 0.6, 0.3)), 330);
      quote42(c, 'LE COFFRE ARRIVA', 'AU PALAIS', a1 * (1 - ramp(t, tRe - 0.5, 0.25)), 530, 72, 92, ramp(t, tPa - 0.5, 0.3));
      const a1b = ramp(t, tRe - 0.3, 0.25) * (1 - ramp(t, tEp - 0.4, 0.25)); topShade(c, a1b * 1.4); arabic(c, 'فالتقطه آل فرعون', 240, a1b, 104);
      bigWord27(c, 'LES GENS DE PHARAON', 365, a1b, 70); bigWord27(c, 'LE RECUEILLIRENT', 445, a1b, 80, '#f6c453'); caption(c, 'Al-Qasas, verset 8', 510, a1b, 28);
      const a2 = ramp(t, tEp - 0.3, 0.25) * (1 - ramp(t, tTu - 0.5, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'قرت عين لي ولك', 240, a2 * ramp(t, tJo - 0.5, 0.3), 110);
      bigWord27(c, 'SON ÉPOUSE DIT :', 365, a2 * (1 - ramp(t, tJo - 0.5, 0.25)), 70); bigWord27(c, '« LA JOIE DE MES YEUX', 365, a2 * ramp(t, tJo - 0.4, 0.25), 70);
      bigWord27(c, 'ET DES TIENS »', 445, a2 * ramp(t, tTi - 0.5, 0.3), 80, '#f6c453'); caption(c, 'Assiya ouvre le coffre, selon les exégètes — Al-Qasas, verset 9', 510, a2 * ramp(t, tJo - 0.4, 0.3), 26);
      const a3 = ramp(t, tTu - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'لا تقتلوه', 240, a3, 120);
      bigWord27(c, '« NE LE TUEZ PAS !', 365, a3, 80, '#f6c453'); bigWord27(c, 'IL NOUS SERA PEUT-ÊTRE UTILE,', 445, a3 * ramp(t, tUt - 0.5, 0.3), 52);
      bigWord27(c, 'OU NOUS L\'ADOPTERONS COMME FILS »', 515, a3 * ramp(t, tAd - 0.5, 0.3), 50); caption(c, 'Al-Qasas, verset 9', 580, a3, 28);
    },
  },
  // 7. PEAK — the heart of Moussa's mother became empty; she nearly disclosed everything, had Allah not strengthened her heart (Al-Qasas 10)
  heart: {
    grade: 'rgba(210,190,200,0.06)',
    draw(c, t, d) {
      const tTe = at('heart', 'temps', 0, 0.6), tCu = at('heart', 'cur', 0, 1.4), tMe = at('heart', 'mere', 0, 2.0), tVi = at('heart', 'vide', 0, 3.4), tFa = at('heart', 'faillit', 0, 4.4), tRv = at('heart', 'reveler', 0, 5.2),
        tAl = at('heart', 'allah', 0, 6.4), tRa = at('heart', 'raffermi', 0, 7.6), tC2 = at('heart', 'cur', 1, 8.4);
      const pulse = beat(t, tCu - 0.2, 0.9) * (1 - ramp(t, tRa - 0.3, 0.8));
      shots(c, t, [
        [0, (cc, q) => nile42(cc, t, { sky: 'dusk', sunA: 0.45, sunX: 980, sunY: 1010, z: lerp(1.05, 1.12, ease(seg(q, 0, tFa))), cx: 560, cy: 1420, house: { x: -120, y: 1800, w: 540, h: 480, lamp: 0.7 }, flow: 24,
          items: bank42p(cc, t, MOTHER42, { x: 520, y: hx42(520), pose: 'kneel', dir: 1, light: 0.85 }), dark: 0.12 })],
        [tFa - 0.3, (cc, q) => { const dist = Math.min(q * 60, 55); nile42(cc, t, { sky: 'dusk', sunA: 0.4, sunX: 980, sunY: 1010, z: lerp(1.75, 1.85, ease(seg(q, 0, tAl - tFa))), cx: 660, cy: 1610, flow: 24,
          items: bank42p(cc, t, MOTHER42, { x: 560 + dist, y: 1830, dir: 1, walk: dist < 55 ? stepOf(dist, hY42(1830)) : null, reach: 0.9 * ramp(q, tRv - tFa - 0.5, 0.4) * (1 - ramp(q, tAl - tFa - 0.4, 0.5)), light: 0.9 }), dark: 0.15 }); }],
        [tAl - 0.3, (cc, q) => nile42(cc, t, { sky: 'dusk', to: 'night', k: 0.3, sunA: 0.25, sunX: 980, sunY: 1030, z: lerp(1.5, 1.42, ease(seg(q, 0, d - tAl))), cx: 600, cy: 1570, flow: 20, light: { x: 560, a: 0.75 * ramp(q, tRa - tAl - 0.6, 1.0), w: 300 },
          items: bank42p(cc, t, MOTHER42, { x: 580, y: 1830, pose: 'kneel', dua: ramp(q, tRa - tAl - 0.2, 0.3) > 0.5, dir: 1, light: lerp(0.85, 1.1, ramp(q, tRa - tAl, 0.8)) }),
          post: c2 => sparkle(c2, t, 580, 1290, 10, 240, 4281, 0.45 * ramp(q, tC2 - tAl - 0.2, 0.6)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      if (pulse > 0) { const v = c.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.75); v.addColorStop(0, 'rgba(40,0,10,0)'); v.addColorStop(1, `rgba(40,0,10,${0.35 * pulse})`); c.fillStyle = v; c.fillRect(0, 0, W, H); }
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tFa - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'وأصبح فؤاد أم موسى فارغا', 240, a1 * ramp(t, tCu - 0.4, 0.3), 88);
      bigWord27(c, 'LE CŒUR DE SA MÈRE', 365, a1 * ramp(t, tCu - 0.4, 0.3), 74); bigWord27(c, 'DEVINT VIDE', 445, a1 * ramp(t, tVi - 0.5, 0.3), 96, '#f6c453'); caption(c, 'Al-Qasas, verset 10', 510, a1 * ramp(t, tCu, 0.3), 28);
      const a2 = ramp(t, tFa - 0.3, 0.25) * (1 - ramp(t, tAl - 0.4, 0.25)); quote42(c, 'ELLE FAILLIT', 'TOUT RÉVÉLER…', a2, 260, 80, 96, ramp(t, tRv - 0.5, 0.3));
      const a3 = ramp(t, tAl - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'لولا أن ربطنا على قلبها', 240, a3, 96);
      bigWord27(c, 'SI ALLAH N\'AVAIT PAS', 365, a3, 72); bigWord27(c, 'RAFFERMI SON CŒUR', 445, a3 * ramp(t, tRa - 0.5, 0.3), 80, '#f6c453'); caption(c, 'Al-Qasas, verset 10', 510, a3, 28);
    },
  },
  // 8. the promise kept (the sister): the baby refused every nurse, « We had forbidden him the nurses » (Al-Qasas 12); the sister steps forward:
  //    « Shall I show you a household who will take care of him? »
  nurses: {
    grade: 'rgba(250,220,180,0.05)',
    draw(c, t, d) {
      const tPa = at('nurses', 'palais', 0, 0.4), tBe = at('nurses', 'bebe', 0, 1.0), tRf = at('nurses', 'refusait', 0, 1.6), tNo = at('nurses', 'nourrices', 0, 2.6), tAl = at('nurses', 'allah', 0, 3.6),
        tIn = at('nurses', 'interdit', 0, 5.0), tSu = at('nurses', 'sur', 0, 7.2), tAv = at('nurses', 'avanca', 0, 7.6), tVo = at('nurses', 'voulezvous', 0, 8.6), tIq = at('nurses', 'indique', 0, 9.6),
        tFa = at('nurses', 'famille', 0, 10.4), tSo = at('nurses', 'soin', 0, 11.4);
      // nurses come one after the other; each time the baby cries and turns away, and she steps back
      const nurse = (cc, q, i, q0) => { const k = q - q0; if (k < -0.2 || k > 2.6) return; const inn = ramp(k, -0.2, 0.6), out = ramp(k, 1.7, 0.7), x = lerp(1000, 640, inn) + out * 380, dist = Math.abs(x - 1000);
        who42(cc, NURSES42[i % 3], { x, y: 1622, h: 400, dir: -1, T: t + i, light: 0.95, wind: 0.1, reach: 0.65 * inn * (1 - ramp(k, 1.2, 0.4)), walk: inn < 1 || out > 0 ? stepOf(dist, 400) : null }); };
      const cryK = q => Math.max(0, ...[0, 1, 2].map(i => { const k = q - (0.2 + i * 1.5); return k > 0.7 && k < 1.9 ? Math.sin(Math.PI * (k - 0.7) / 1.2) : 0; }));
      shots(c, t, [
        [0, (cc, q) => hall42(cc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, tAl))), cx: 560, cy: 1180, guards: false,
          people: c2 => { [0, 1, 2].forEach(i => nurse(c2, q, i, 0.2 + i * 1.5)); asiyaH42(c2, t, { x: 400, y: 1612, h: 410, dir: 1, baby: 0.8, cry: cryK(q) }); } })],
        [tAl - 0.3, (cc, q) => { blurLayer(cc, 10, bc => hall42(bc, t, { z: 1.2, cx: 560, cy: 1180, guards: false, people: c2 => asiyaH42(c2, t, { x: 400, y: 1612, h: 410, dir: 1, baby: 0.8 }) }), 2);
          cc.fillStyle = 'rgba(10,8,6,0.3)'; cc.fillRect(0, 0, W, H); }],
        [tSu - 0.35, (cc, q) => { const dist = Math.min((q + 0.3) * 120, 330); hall42(cc, t, { z: lerp(1.25, 1.32, ease(seg(q, 0, d - tSu))), cx: 520, cy: 1220, guards: false,
          people: c2 => { asiyaH42(c2, t, { x: 690, y: 1612, h: 410, dir: -1, baby: 0.8 });
            who42(c2, SISTER42, { x: 80 + dist, y: 1640, h: 330, dir: 1, T: t + 2, light: 1, wind: 0.1, walk: dist < 330 ? stepOf(dist, 330 * 0.82) : null, reach: 0.6 * ramp(q, tVo - tSu - 0.3, 0.4) }); } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAl - 0.4, 0.25)); quote42(c, 'LE BÉBÉ REFUSAIT', 'TOUTES LES NOURRICES', a1, 260, 76, 80, ramp(t, tNo - 0.5, 0.3));
      const a2 = ramp(t, tAl - 0.3, 0.25) * (1 - ramp(t, tSu - 0.45, 0.25)); topShade(c, a2 * 1.6); arabic(c, 'وحرمنا عليه المراضع من قبل', 300, a2, 96);
      bigWord27(c, '« NOUS LUI AVIONS INTERDIT', 440, a2 * ramp(t, tAl + 0.3, 0.3), 62); bigWord27(c, 'LES NOURRICES »', 525, a2 * ramp(t, tIn - 0.3, 0.3), 88, '#f6c453'); caption(c, 'Al-Qasas, verset 12', 600, a2, 28);
      const a3 = ramp(t, tSu - 0.35, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); bigWord27(c, 'ALORS LA SŒUR S\'AVANÇA…', 260, a3 * (1 - ramp(t, tVo - 0.5, 0.25)), 66, '#f6c453');
      arabic(c, 'هل أدلكم على أهل بيت يكفلونه لكم', 240, a3 * ramp(t, tVo - 0.4, 0.3), 76);
      bigWord27(c, '« VOULEZ-VOUS QUE JE VOUS INDIQUE', 365, a3 * ramp(t, tVo - 0.4, 0.3), 50); bigWord27(c, 'UNE FAMILLE POUR LUI ? »', 445, a3 * ramp(t, tFa - 0.5, 0.3), 72, '#f6c453'); caption(c, 'Al-Qasas, verset 12', 510, a3 * ramp(t, tVo - 0.4, 0.3), 28);
    },
  },
  // 9. PEAK — Moussa returned to his mother's arms, « so that her eye might be comforted, that she grieve not, and that she know the promise of Allah is true » (Al-Qasas 13)
  return: {
    grade: 'rgba(255,222,180,0.07)',
    draw(c, t, d) {
      const tRv = at('return', 'revint', 0, 0.8), tBr = at('return', 'bras', 0, 1.6), tMe = at('return', 'mere', 0, 2.2), tRe = at('return', 'rejouisse', 0, 4.0), tAt = at('return', 'attriste', 0, 5.4),
        tSa = at('return', 'sache', 0, 6.8), tPr = at('return', 'promesse', 0, 7.8), tVe = at('return', 'verite', 0, 9.0);
      shots(c, t, [
        [0, (cc, q) => room42(cc, t, { night: 0, shaft: 1, lamp: 0.3, z: lerp(1.22, 1.28, ease(seg(q, 0, tRe))), cx: 720, cy: 1390, baby: 0.7, halo: ramp(q, tBr - 0.3, 0.8), sReach: 0 })],
        [tRe - 0.3, (cc, q) => room42(cc, t, { night: 0, shaft: 1, lamp: 0.3, z: lerp(1.8, 1.88, ease(seg(q, 0, tSa - tRe))), cx: 700, cy: 1430, baby: 1, halo: 1, sister: false })],
        [tSa - 0.3, (cc, q) => nile42(cc, t, { sky: 'dawn', to: 'gold', k: 0.3 + 0.4 * seg(q, 0, d - tSa), sunA: 0.75, sunX: 820, sunY: lerp(1010, 960, seg(q, 0, d - tSa)), z: lerp(1.25, 1.2, ease(seg(q, 0, d - tSa))), cx: 520, cy: 1540,
          house: { x: -100, y: 1800, w: 540, h: 480, lamp: 0.2 }, items: all42(bank42p(cc, t, MOTHER42, { x: 470, y: 1840, dir: 1, baby: 1, light: 1.05 }), bank42p(cc, t, SISTER42, { x: 300, y: 1860, dir: 1, light: 1 })),
          post: c2 => sparkle(c2, t, 600, 1200, 10, 300, 4291, 0.5 * ramp(q, tVe - tSa - 0.3, 0.6)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tRe - 0.4, 0.25)); route42(c, 1 - ease(seg(t, 0.1, tBr + 0.3)), a1, 330); promises42(c, ramp(t, tBr, 0.6), a1, 520, 1);
      quote42(c, 'MOUSSA REVINT', '', a1 * (1 - ramp(t, tBr - 0.5, 0.25)), 700, 70, 70, 0); bigWord27(c, 'DANS LES BRAS DE SA MÈRE', 700, a1 * ramp(t, tBr - 0.4, 0.3), 60, '#f6c453');
      const a2 = ramp(t, tRe - 0.3, 0.25) * (1 - ramp(t, tSa - 0.4, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'كي تقر عينها ولا تحزن', 240, a2, 100);
      bigWord27(c, '« POUR QUE SON ŒIL SE RÉJOUISSE', 365, a2, 54); bigWord27(c, 'QU\'ELLE NE S\'ATTRISTE PLUS »', 445, a2 * ramp(t, tAt - 0.5, 0.3), 60, '#f6c453'); caption(c, 'Al-Qasas, verset 13', 510, a2, 28);
      const a3 = ramp(t, tSa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'ولتعلم أن وعد الله حق', 240, a3, 104);
      bigWord27(c, '« LA PROMESSE D\'ALLAH', 365, a3 * ramp(t, tPr - 0.5, 0.3), 76); bigWord27(c, 'EST VÉRITÉ »', 445, a3 * ramp(t, tVe - 0.5, 0.3), 96, '#f6c453'); caption(c, 'Al-Qasas, verset 13', 510, a3, 28);
    },
  },
  // 10. the question to the viewer (mother, sister, wife of Pharaoh?); the answer of the Qur'an: « I cast upon you a love from Me » (Ta-Ha 39)
  question: {
    grade: 'rgba(250,220,185,0.06)',
    draw(c, t, d) {
      const tSa = at('question', 'sauve', 0, 0.8), tBe = at('question', 'bebe', 0, 1.4), tMe = at('question', 'mere', 0, 2.4), tSu = at('question', 'sur', 0, 3.2), tEp = at('question', 'epouse', 0, 4.0),
        tAl = at('question', 'allah', 0, 5.4), tRe = at('question', 'repandu', 0, 7.0), tAm = at('question', 'amour', 0, 8.0), tMoi = at('question', 'moi', 0, 9.0);
      const lit = (q, t0) => ramp(q, t0 - 0.3, 0.4);
      shots(c, t, [
        [0, (cc, q) => nile42(cc, t, { sky: 'gold', to: 'dusk', k: 0.3, sunA: 0.7, sunX: 900, sunY: 980, z: lerp(1.2, 1.25, ease(seg(q, 0, tAl))), cx: 540, cy: 1590, palace: { x: 1300, s: 0.34 },
          items: all42(bank42p(cc, t, MOTHER42, { x: 250, y: 1840, dir: 1, light: lerp(0.65, 1.1, lit(q, tMe)) }), bank42p(cc, t, SISTER42, { x: 540, y: 1852, dir: 1, light: lerp(0.65, 1.1, lit(q, tSu)) }),
            bank42p(cc, t, ASIYA42, { x: 830, y: 1840, dir: -1, light: lerp(0.65, 1.1, lit(q, tEp)) })),
          post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; [[250, tMe], [540, tSu], [830, tEp]].forEach(([x, t0]) => glow(c2, x, 1700, 260, '#ffe0a0', 0.22 * lit(q, t0))); c2.restore(); } })],
        [tAl - 0.3, (cc, q) => hero42(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, d - tAl))), cx: 690, cy: 1410, light: { x: 400, a: 0.7 * ramp(q, tRe - tAl - 0.4, 1.0), w: 320 },
          post: c2 => sparkle(c2, t, 560, 1300, 12, 220, 4301, 0.5 * ramp(q, tAm - tAl - 0.3, 0.6)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAl - 0.4, 0.25)); topShade(c, a1 * 1.6);
      bigWord27(c, 'QUI A VRAIMENT SAUVÉ', 250, a1, 74); bigWord27(c, 'CE BÉBÉ ?', 340, a1 * ramp(t, tBe - 0.4, 0.3), 92, '#f6c453');
      bigWord27(c, 'SA MÈRE ?', 450, a1 * ramp(t, tMe - 0.3, 0.3), 56); bigWord27(c, 'SA SŒUR ?', 520, a1 * ramp(t, tSu - 0.3, 0.3), 56); bigWord27(c, 'L\'ÉPOUSE DE PHARAON ?', 590, a1 * ramp(t, tEp - 0.3, 0.3), 56);
      caption(c, 'ta réponse en commentaire', 660, a1 * ramp(t, tEp + 0.4, 0.3), 36);
      const a2 = ramp(t, tAl - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); bigWord27(c, 'ALLAH DIT À MOUSSA :', 240, a2, 56);
      arabic(c, 'وألقيت عليك محبة مني', 360, a2 * ramp(t, tRe - 0.6, 0.3), 104);
      bigWord27(c, '« J\'AI RÉPANDU SUR TOI', 470, a2 * ramp(t, tRe - 0.5, 0.3), 66); bigWord27(c, 'UN AMOUR VENANT DE MOI »', 550, a2 * ramp(t, tAm - 0.5, 0.3), 70, '#f6c453'); caption(c, 'Ta-Ha, verset 39', 615, a2 * ramp(t, tRe - 0.5, 0.3), 28);
    },
  },
  // 11. the lesson: she let go of what she loved most, trusting Allah; Allah gave him back. What you entrust to Allah is never lost.
  lesson: {
    grade: 'rgba(255,220,180,0.07)',
    draw(c, t, d) {
      const tLa = at('lesson', 'lache', 0, 0.6), tAi = at('lesson', 'aimait', 0, 1.6), tCo = at('lesson', 'confiance', 0, 3.0), tA2 = at('lesson', 'allah', 1, 4.6), tRe = at('lesson', 'rendu', 0, 5.8),
        tCf = at('lesson', 'confies', 0, 6.8), tJa = at('lesson', 'jamais', 0, 8.2), tPe = at('lesson', 'perdu', 0, 8.8);
      shots(c, t, [
        [0, (cc, q) => { const k = q * 0.9; nile42(cc, t, { sky: 'dawn', to: 'gold', k: 0.25, sunA: 0.6, sunX: 900, sunY: 1000, z: lerp(1.45, 1.5, ease(seg(q, 0, tA2))), cx: 600, cy: 1590, vision: 0.18,
          chests: [{ x: 650 + k * 40, y: Math.max(1480, nbY42(650) - 30 - k * 30), lid: 0.22, glow: 1 }],
          items: bank42p(cc, t, MOTHER42, { x: 470, y: hx42(470), pose: 'kneel', dir: 1, reach: lerp(0.8, 0.3, ramp(q, 0.4, 1.0)), light: 1 }) }); }],
        [tA2 - 0.3, (cc, q) => room42(cc, t, { night: 0, shaft: 1, lamp: 0.3, z: lerp(1.6, 1.66, ease(seg(q, 0, tCf - tA2))), cx: 680, cy: 1420, baby: 1, halo: 1, sister: false })],
        [tCf - 0.3, (cc, q) => hero42(cc, t, { z: lerp(1.08, 1.02, ease(seg(q, 0, d - tCf))), cy: 1345, post: c2 => sparkle(c2, t, 560, 1260, 10, 300, 4311, 0.45 * ramp(q, tJa - tCf - 0.3, 0.6)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tA2 - 0.4, 0.25)); quote42(c, 'ELLE A LÂCHÉ CE QU\'ELLE AIMAIT LE PLUS,', 'PAR CONFIANCE EN ALLAH', a1, 260, 44, 70, ramp(t, tCo - 0.5, 0.3));
      const a2 = ramp(t, tA2 - 0.3, 0.25) * (1 - ramp(t, tCf - 0.4, 0.25)); quote42(c, 'ET ALLAH', 'LE LUI A RENDU', a2, 260, 80, 96, ramp(t, tRe - 0.5, 0.3));
      const a3 = ramp(t, tCf - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote42(c, 'CE QUE TU CONFIES À ALLAH', 'N\'EST JAMAIS PERDU', a3, 260, 62, 88, ramp(t, tJa - 0.5, 0.3));
    },
  },
  cta: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      hero42(c, 60 + t, { z: lerp(1.06, 1.03, seg(t, 0, d)), cy: lerp(1345, 1338, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaText42(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero42(c, 60 + cd + t, { z: lerp(1.03, 1.0, seg(t, 0, d - 0.8)), cy: lerp(1338, 1330, seg(t, 0, d - 0.8)) }); }
      else hero42(c, 0, { ch: { x: 560, lid: 0.22 } });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaText42(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts42(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero42(c, 3, { z: 1.12, cx: 560, cy: 1410, ch: { x: 560, lid: 0.3, glow: 1.2 } });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag42(c, 1);
      textS(c, 'UN BÉBÉ DANS UN COFFRE,', 250, 1, '700 66px Lora', 66, '#fff6e0', 24);
      textGlow(c, 'SUR LE FLEUVE…', W / 2, 360, '700 96px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'jusqu\'au palais de Pharaon', W / 2, 460, 'italic 500 50px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'إنا رادوه إليك', 1660, 1, 110);
      textGlow(c, 'Moussa et le coffre · sourate Al-Qasas', W / 2, 1790, 'italic 500 48px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
