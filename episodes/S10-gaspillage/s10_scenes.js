
// ---------- « Mises en situation » episode 10 scenes
// Nassim walking (stand pose) from p0 to p1 at speed v (px/s) from time q0: position, walking phase, arrived?
const walkS10 = (q, q0, p0, p1, v = 240) => { const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), dist = Math.min(L, Math.max(0, q - q0) * v), k = L ? dist / L : 1;
  return { x: lerp(p0[0], p1[0], k), y: lerp(p0[1], p1[1], k), dist, moving: q > q0 && dist < L, done: dist >= L }; };
// where the seated boy's spoon goes: his plate (k = 0) .. his mouth (k = 1)
const PLATE10 = [TAB10.x - 96, TAB10.top - 20];
function spoonAt10(k, dx = 0) { const b = { x: SEAT10.x, y: SEAT10.y, h: nH10(SEAT10.floor), pose: 'sit', child: true }, [hx, hy] = headOf10(b); return [lerp(PLATE10[0] + dx - 30, hx + 34, k), lerp(PLATE10[1] - 10, hy + 30, k)]; }
// Nassim on the sofa with his tablet (evening)
const nSofaS10 = (c, T, o = {}) => push => push(1600, () => { const b = nassimS10(c, T, NXS({ x: BOYSOFA.x, y: BOYSOFA.y, h: 560, pose: 'sit', dir: 1 }, o)); if (o.tablet !== false) { const s = b.h / 300; tabletS1(c, b.x + 50 * s, b.y - 74 * s, s * 0.55, T, 1); } });
const mStoveS10 = (c, T, o = {}) => push => push(MS10.y, () => mamieS10(c, T, NXS({ x: MS10.x, y: MS10.y, dir: 1 }, o)));
const both10 = (...f) => push => f.forEach(g => g && g(push));

const SCENES = {
  // 1. HOOK — he emptied his full plate into the bin… and the next day, his grandmother served him what he wanted to throw away
  hook: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      const tLe = at('hook', 'lendemain', 0, 3.6), tSe = at('hook', 'servi', 0, 5.4), tJe = at('hook', 'jeter', 0, 6.6);
      shots(c, t, [
        [0, (cc, q) => heroS10(cc, t, { z: lerp(1.32, 1.38, ease(seg(q, 0, tLe))) })],
        [tLe - 0.3, (cc, q) => panCloseS10(cc, t, { cook: 1, glow: 0.5 + 0.5 * ramp(q, tSe - tLe, 0.6), z: lerp(1.0, 1.08, ease(seg(q, 0, d - tLe))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTextsS10(c, 1 - ramp(t, tLe - 0.5, 0.25));
      const a2 = ramp(t, tLe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET LE LENDEMAIN, SA GRAND-MÈRE', 'LUI A SERVI CE QU\'IL VOULAIT JETER', a2, 260, 53, 52, ramp(t, tSe - 0.4, 0.3)); seriesTagS10(c, a2);
    },
  },
  // 2. a situation of every day; the open loop: this dry end of baguette, forgotten on the counter… wait to see what it becomes
  promise: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      const tJo = at('promise', 'jours', 0, 2.2), tBa = at('promise', 'baguette', 0, 3.6), tCo = at('promise', 'comptoir', 0, 5.6), tDe = at('promise', 'devenir', 0, 7.6);
      shots(c, t, [
        [0, (cc, q) => homeS10(cc, t, { sun: 1.6, z: lerp(0.8, 0.84, ease(seg(q, 0, tBa))), cx: 1040, cy: 1230, crustGlow: 0.6 * ramp(q, tBa - 0.8, 0.5), items: both10(nSofaS10(cc, t), mStoveS10(cc, t, { armUp: 0.3 + 0.05 * Math.sin(q * 5) })) })],
        [tBa - 0.3, (cc, q) => crustCloseS10(cc, t, { glow: ramp(q, 0.2, 0.6) * (0.7 + 0.3 * Math.sin(q * 3)), z: lerp(1.0, 1.22, ease(seg(q, 0, d - tBa))), cy: lerp(1200, 1300, ease(seg(q, 0, d - tBa))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tBa - 0.4, 0.25)); quoteS4(c, 'UNE SITUATION', 'DE TOUS LES JOURS', a0, 260, 76, 80, ramp(t, tJo - 0.6, 0.3)); seriesTagS10(c, a0);
      caption(c, 'mise en situation — histoire inventée, leçon du Coran', 480, a0, 30);
      const a1 = ramp(t, tBa - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'CE BOUT DE BAGUETTE SEC…', 'QUE VA-T-IL DEVENIR ?', a1, 260, 66, 84, ramp(t, tDe - 0.8, 0.3));
    },
  },
  // 3. that evening Mamie keeps Nassim; she cooked all afternoon: a seven-vegetable couscous. Nassim tastes one mouthful and pushes the plate away: « Yuck, I don't like vegetables. »
  dinner: {
    grade: 'rgba(255,225,190,0.05)',
    draw(c, t, d) {
      const tSo = at('dinner', 'soir', 0, 0.4), tCu = at('dinner', 'cuisine', 0, 3.0), tCs = at('dinner', 'couscous', 0, 5.4), tGo = at('dinner', 'goute', 0, 8.0), tBo = at('dinner', 'bouchee', 0, 9.0),
        tRe = at('dinner', 'repousse', 0, 10.0), tBe = at('dinner', 'beurk', 0, 11.6), tLg = at('dinner', 'legumes', 1, 13.0);
      shots(c, t, [
        [0, (cc, q) => homeS10(cc, t, { sun: 1.75, z: lerp(0.84, 0.88, ease(seg(q, 0, tCu))), cx: 1040, cy: 1235, items: both10(nSofaS10(cc, t), mStoveS10(cc, t, { armUp: 0.3 + 0.05 * Math.sin(q * 5) })) })],
        [tCu - 0.3, (cc, q) => homeS10(cc, t, { sun: 1.75, z: lerp(1.85, 1.95, ease(seg(q, 0, tGo - tCu))), cx: 1740, cy: 1200, items: mStoveS10(cc, t, { armUp: 0.32 + 0.06 * Math.sin(q * 4), lean: 0.06 }) })],
        [tGo - 0.3, (cc, q) => { const qq = q + tGo - 0.3, up = Math.sin(Math.PI * seg(qq, tGo - 0.1, tBo + 0.6)), push = ease(seg(qq, tRe - 0.1, tRe + 0.6)), dx = 70 * push;
          const arm = push > 0 ? [PLATE10[0] + dx - 74, PLATE10[1] + 8] : spoonAt10(up);
          homeS10(cc, t, { sun: 1.75, z: lerp(1.75, 1.85, ease(seg(q, 0, d - tGo))), cx: 990, cy: 1235, table: { n: { food: 0.97, steam: 1, dx } }, items: nassimTableS10(cc, t, { arm, spoon: push > 0 ? 0 : (up > 0.3 && qq < tBo + 0.3 ? 2 : 1), lean: push > 0 ? -0.05 * push : 0.02 * up, open: push > 0 }) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tCu - 0.4, 0.25)); quoteS4(c, 'CE SOIR-LÀ,', 'MAMIE GARDE NASSIM', a1, 260, 80, 80, ramp(t, tSo + 0.4, 0.3));
      const a2 = ramp(t, tCu - 0.3, 0.25) * (1 - ramp(t, tGo - 0.4, 0.25)); quoteS4(c, 'TOUT L\'APRÈS-MIDI À CUISINER :', 'UN COUSCOUS AUX SEPT LÉGUMES', a2, 260, 60, 54, ramp(t, tCs - 0.4, 0.3));
      const a3 = ramp(t, tGo - 0.3, 0.25) * (1 - ramp(t, tBe - 0.4, 0.25)); quoteS4(c, 'UNE BOUCHÉE…', 'ET IL REPOUSSE L\'ASSIETTE', a3, 260, 80, 70, ramp(t, tRe - 0.4, 0.3));
      const a4 = ramp(t, tBe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« BEURK,', 'J\'AIME PAS LES LÉGUMES ! »', a4, 260, 96, 70, ramp(t, tBe + 0.3, 0.3));
    },
  },
  // 4. as soon as Mamie turns her back, he presses the pedal of the bin and tips his plate. Everything slides in. Then he grabs the dry bread: « And this too, it's hard as a rock! »
  bin: {
    grade: 'rgba(250,220,195,0.05)',
    draw(c, t, d) {
      const tTo = at('bin', 'tourne', 0, 1.0), tAp = at('bin', 'appuie', 0, 2.6), tPe = at('bin', 'pedale', 0, 3.4), tPc = at('bin', 'penche', 0, 4.8), tGl = at('bin', 'glisse', 0, 6.4),
        tAt = at('bin', 'attrape', 0, 8.0), tSe = at('bin', 'sec', 0, 9.6), tAu = at('bin', 'aussi', 0, 10.8), tCa = at('bin', 'caillou', 0, 12.6);
      shots(c, t, [
        [0, (cc, q) => { const m = walkS10(q, 0.2, [1290, 1600], [MS10.x, MS10.y], 230);
          homeS10(cc, t, { sun: 1.8, z: lerp(1.12, 1.16, ease(seg(q, 0, tAp))), cx: 1220, cy: 1240, table: { n: { food: 0.97, dx: 70 } }, items: both10(nassimTableS10(cc, t, { lean: -0.03 }),
            push => push(m.y, () => mamieS10(cc, t, { x: m.x, y: m.y, dir: 1, walk: m.moving ? stepOf(m.dist, mH10(m.y)) : undefined, armUp: m.done ? 0.3 : 0 }))) }); }],
        [tAp - 0.6, (cc, q) => { const qq = q + tAp - 0.6, n = walkS10(qq, tAp - 0.6, [940, 1548], [NB10.x, NB10.y], 260), op = ramp(qq, tPe - 0.2, 0.35), tl = 0.15 + 0.6 * ease(seg(qq, tPc - 0.2, tPc + 0.5));
          homeS10(cc, t, { sun: 1.8, z: lerp(1.65, 1.72, ease(seg(q, 0, tGl - tAp))), cx: 1230, cy: 1260, table: { n: false }, bin: { open: op }, items: both10(
            push => push(n.y, () => { const b = nassimS10(cc, t, { x: n.x, y: n.y, dir: 1, walk: n.moving ? stepOf(n.dist, nH10(n.y) * 0.82) : undefined, reach: n.done ? 0.62 : 0.35, plate: { tilt: n.done ? tl : 0.05, food: 1 - 0.5 * ease(seg(qq, tPc + 0.2, tGl + 0.4)) } }); if (n.done) binPlateS10(cc, t, b, tl, 0.6, seg(qq, tPc + 0.1, tPc + 0.4)); }),
            mStoveS10(cc, t, { armUp: 0.3 })) }); }],
        [tGl - 0.3, (cc, q) => binCloseS10(cc, t, { open: 1, slide: seg(q, 0, 2.0), z: lerp(1.0, 1.06, ease(seg(q, 0, tAt - tGl))) })],
        [tAt - 0.3, (cc, q) => crustCloseS10(cc, t, { lift: seg(q, 0.1, 1.6), z: lerp(1.05, 1.0, ease(seg(q, 0, tAu - tAt))) })],
        [tAu - 0.3, (cc, q) => homeS10(cc, t, { sun: 1.8, z: lerp(1.5, 1.56, ease(seg(q, 0, d - tAu))), cx: 1460, cy: 1230, table: { n: false }, crust: false, bin: { open: 1, full: 1 },
          items: both10(push => push(NB10.y, () => nassimS10(cc, t, { x: NB10.x, y: NB10.y, dir: 1, reach: 0.65, crust: true, crustRot: 0.1, crustGlow: 0.4, lean: -0.02 })), mStoveS10(cc, t, { armUp: 0.3 })) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tGl - 0.4, 0.25)); quoteS4(c, 'DÈS QUE MAMIE TOURNE LE DOS…', 'IL PENCHE SON ASSIETTE', a1, 260, 55, 76, ramp(t, tPc - 0.4, 0.3));
      const a2 = ramp(t, tGl - 0.3, 0.25) * (1 - ramp(t, tAt - 0.4, 0.25)); quoteS4(c, 'TOUT GLISSE', 'DEDANS', a2, 260, 84, 96, ramp(t, tGl + 0.3, 0.3));
      const a3 = ramp(t, tAt - 0.3, 0.25) * (1 - ramp(t, tAu - 0.4, 0.25)); quoteS4(c, 'PUIS IL ATTRAPE', 'LE BOUT DE PAIN SEC', a3, 260, 80, 80, ramp(t, tSe - 0.6, 0.3));
      const a4 = ramp(t, tAu - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« ET ÇA AUSSI,', 'C\'EST DUR COMME UN CAILLOU ! »', a4, 260, 84, 55, ramp(t, tCa - 0.7, 0.3));
    },
  },
  // 5. « Wait, my son. » Mamie saw everything. She does not shout. She gently takes the bread from his hand and holds it against her heart
  mamie: {
    grade: 'rgba(255,225,195,0.06)',
    draw(c, t, d) {
      const tAt = at('mamie', 'attends', 0, 0.3), tFi = at('mamie', 'fils', 0, 1.0), tVu = at('mamie', 'vu', 0, 2.6), tCr = at('mamie', 'crie', 0, 3.8), tPr = at('mamie', 'prend', 0, 5.0), tDo = at('mamie', 'doucement', 0, 5.6),
        tMa = at('mamie', 'main', 0, 7.0), tSr = at('mamie', 'serre', 0, 7.8);
      const MX = 1395, MY = 1532;
      shots(c, t, [
        [0, (cc, q) => { const m = walkS10(q, tVu - 0.2, [MS10.x, MS10.y], [MX, MY], 200);
          homeS10(cc, t, { sun: 1.8, z: lerp(1.28, 1.32, ease(seg(q, 0, tPr))), cx: 1440, cy: 1240, table: { n: false }, crust: false, bin: { open: 1, full: 1 },
            items: both10(push => push(NB10.y, () => nassimS10(cc, t, { x: NB10.x, y: NB10.y, dir: 1, reach: 0.65 * (1 - 0.3 * ramp(q, tAt, 0.5)), crust: true, crustRot: 0.1, lean: -0.04 * ramp(q, tAt, 0.5) })),
              push => push(m.y, () => mamieS10(cc, t, { x: m.x, y: m.y, dir: turnDir(q, tAt - 0.2, 1, -1, 0.5), walk: m.moving ? stepOf(m.dist, mH10(m.y)) : undefined, reach: m.moving ? 0 : 0.35 * ramp(q, tAt, 0.4) }))) }); }],
        [tPr - 0.3, (cc, q) => { const qq = q + tPr - 0.3, tk = ramp(qq, tDo, 0.6), hold = ramp(qq, tSr - 0.3, 0.6);
          homeS10(cc, t, { sun: 1.8, z: lerp(2.05, 2.15, ease(seg(q, 0, d - tPr))), cx: 1270, cy: 1170, table: { n: false }, crust: false, bin: { open: 1 - ramp(qq, tSr, 0.4), full: 1 },
            items: both10(push => push(NB10.y, () => nassimS10(cc, t, { x: NB10.x, y: NB10.y, dir: 1, reach: tk < 1 ? 0.45 : 0.45 * (1 - ramp(qq, tDo + 0.6, 0.5)), crust: tk < 0.5, crustRot: 0.1, lean: -0.05 - 0.03 * hold })),
              push => push(MY, () => mamieS10(cc, t, { x: MX, y: MY, dir: -1, reach: hold > 0 ? 0 : 0.5 * tk, armUp: 0.4 * hold, crust: tk >= 0.5, crustRot: hold > 0.5 ? 0.6 : -0.3, crustGlow: 0.7 * hold, lean: 0.06 + 0.04 * tk }))),
            post: c2 => { const k = ramp(qq, tSr, 0.8); if (k > 0) { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, MX - 60, 1250, 260, '#ffd8a0', 0.25 * k); c2.restore(); } } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tVu - 0.4, 0.25)); quoteS4(c, '« ATTENDS,', 'MON FILS. »', a1, 260, 92, 96, ramp(t, tFi - 0.4, 0.3));
      const a2 = ramp(t, tVu - 0.3, 0.25) * (1 - ramp(t, tPr - 0.4, 0.25)); quoteS4(c, 'MAMIE A TOUT VU.', 'ELLE NE CRIE PAS.', a2, 260, 80, 80, ramp(t, tCr - 0.5, 0.3));
      const a3 = ramp(t, tPr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ELLE PREND DOUCEMENT LE PAIN…', 'ET LE SERRE CONTRE SON CŒUR', a3, 260, 53, 58, ramp(t, tSr - 0.5, 0.3));
    },
  },
  // 6. PEAK — on the sofa she tells him: « When I was your age, in the village, we had one single bread for the whole day. My mother cut it in seven pieces, one each. And some evenings… there was nothing at all. »
  memory: {
    grade: 'rgba(255,225,190,0.06)',
    draw(c, t, d) {
      const tCa = at('memory', 'canape', 0, 0.6), tVi = at('memory', 'village', 0, 3.2), tSe = at('memory', 'seul', 0, 4.4), tJo = at('memory', 'journee', 0, 5.8), tMe = at('memory', 'mere', 0, 6.6),
        tCo = at('memory', 'coupait', 0, 7.0), tSp = at('memory', 'sept', 0, 7.8), tCh = at('memory', 'chacun', 0, 9.4), tCe = at('memory', 'certains', 0, 10.6), tRi = at('memory', 'rien', 0, 12.4);
      shots(c, t, [
        [0, (cc, q) => homeS10(cc, t, { sun: 1.95, z: lerp(1.55, 1.65, ease(seg(q, 0, tVi))), cx: 370, cy: 1110, table: { n: false }, crust: false, items: sofaPairS10(cc, t, { crust: 1, crustGlow: 0.5, n: { lean: 0.03 } }) })],
        [tVi - 0.4, (cc, q) => { const qq = q + tVi - 0.4; memoryS10(cc, t, { z: lerp(1.0, 1.1, ease(seg(q, 0, d - tVi))), cut: seg(qq, tCo - 0.2, tSp + 0.9), share: seg(qq, tCh - 0.6, tCh + 1.4), empty: ramp(qq, tCe + 0.2, 1.4) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tVi - 0.5, 0.25)); quoteS4(c, 'SUR LE CANAPÉ,', 'ELLE RACONTE…', a0, 260, 80, 84, ramp(t, tCa + 0.3, 0.3));
      const mm = ramp(t, tVi - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); caption(c, 'le souvenir de Mamie', 1720, mm * 0.9, 34);
      const a1 = mm * (1 - ramp(t, tMe - 0.4, 0.25)); quoteS4(c, '« AU VILLAGE, UN SEUL PAIN', 'POUR TOUTE LA JOURNÉE »', a1, 260, 66, 70, ramp(t, tJo - 0.6, 0.3));
      const a2 = ramp(t, tMe - 0.3, 0.25) * (1 - ramp(t, tCe - 0.4, 0.25)); quoteS4(c, 'COUPÉ EN SEPT MORCEAUX', 'UN POUR CHACUN', a2, 260, 66, 84, ramp(t, tCh - 0.6, 0.3));
      const a3 = ramp(t, tCe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET CERTAINS SOIRS…', 'IL N\'Y AVAIT RIEN DU TOUT', a3, 260, 76, 70, ramp(t, tRi - 0.8, 0.3));
    },
  },
  // 7. Nassim looks at the bin, and his throat tightens: « Sorry, Mamie… I didn't know. » She smiles: « Tomorrow, I'll show you a secret. »
  sorry: {
    grade: 'rgba(255,225,195,0.06)',
    draw(c, t, d) {
      const tRg = at('sorry', 'regarde', 0, 0.8), tGo = at('sorry', 'gorge', 0, 2.4), tPa = at('sorry', 'pardon', 0, 3.8), tSa = at('sorry', 'savais', 0, 5.2), tSo = at('sorry', 'sourit', 0, 6.6), tDe = at('sorry', 'demain', 0, 7.4), tSc = at('sorry', 'secret', 0, 9.0);
      shots(c, t, [
        [0, (cc, q) => homeS10(cc, t, { sun: 1.95, z: lerp(0.86, 0.9, ease(seg(q, 0, tPa))), cx: 780, cy: 1240, table: { n: false }, crust: false, bin: { open: 0, glow: ramp(q, tRg, 0.8) },
          items: sofaPairS10(cc, t, { crust: 1, crustGlow: 0.4, n: { dir: turnDir(q, tRg - 0.3, -1, 1, 0.6), lean: -0.04 * ramp(q, tGo - 0.3, 0.6) } }) })],
        [tPa - 0.3, (cc, q) => { const qq = q + tPa - 0.3; homeS10(cc, t, { sun: 1.95, z: lerp(1.9, 1.98, ease(seg(q, 0, d - tPa))), cx: 370, cy: 1040, table: { n: false }, crust: false,
          items: sofaPairS10(cc, t, { crust: 1, crustGlow: 0.4 + 0.5 * ramp(qq, tSc - 0.4, 0.6), mArm: ramp(qq, tSo - 0.2, 0.7), n: { lean: 0.08 * ramp(qq, tPa - 0.2, 0.5) } }),
          post: c2 => { const k = ramp(qq, tSo, 1); if (k > 0) { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 360, 1060, 360, '#ffd8a0', 0.22 * k); c2.restore(); } } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tPa - 0.4, 0.25)); quoteS4(c, 'NASSIM REGARDE LA POUBELLE…', 'SA GORGE SE SERRE', a1, 260, 57, 80, ramp(t, tGo - 0.4, 0.3));
      const a2 = ramp(t, tPa - 0.3, 0.25) * (1 - ramp(t, tSo - 0.4, 0.25)); quoteS4(c, '« PARDON, MAMIE…', 'JE SAVAIS PAS. »', a2, 260, 88, 88, ramp(t, tSa - 0.5, 0.3));
      const a3 = ramp(t, tSo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ELLE SOURIT : « DEMAIN,', 'JE VAIS TE MONTRER UN SECRET »', a3, 260, 66, 56, ramp(t, tDe + 0.2, 0.3));
    },
  },
  // 8. PROMISE PAID — the next morning a smell of cinnamon wakes him. In the pan, the dry end of bread has become… pain perdu, golden and sweet. « You see? Yesterday's bread is today's breakfast. »
  morning: {
    grade: 'rgba(255,238,205,0.05)',
    draw(c, t, d) {
      const tLe = at('morning', 'lendemain', 0, 0.3), tCn = at('morning', 'cannelle', 0, 2.4), tRe = at('morning', 'reveille', 0, 3.2), tPo = at('morning', 'poele', 0, 4.2), tDv = at('morning', 'devenu', 0, 6.6), tPe = at('morning', 'perdu', 0, 7.8),
        tDo = at('morning', 'dore', 0, 8.4), tVo = at('morning', 'vois', 0, 10.0), tHi = at('morning', 'hier', 0, 11.4), tPd = at('morning', 'petitdejeuner', 0, 12.6);
      shots(c, t, [
        [0, (cc, q) => { const n = walkS10(q, tRe - 0.2, [-160, 1560], [520, 1600], 240);
          homeS10(cc, t, { sun: 0.05, clock: 480, z: lerp(0.82, 0.86, ease(seg(q, 0, tPo))), cx: 760, cy: 1235, stove: 'pan', crust: false, door: ramp(q, tRe - 0.8, 0.6), doorLight: 0, table: { n: false },
            items: both10(q > tRe - 0.4 ? push => push(n.y, () => nassimS10(cc, t, { x: n.x, y: n.y, dir: 1, walk: n.moving ? stepOf(n.dist, nH10(n.y) * 0.82) : undefined, lean: n.done ? 0.03 : 0 })) : null,
              mStoveS10(cc, t, { armUp: 0.3 + 0.04 * Math.sin(q * 4) })) }); }],
        [tPo - 0.3, (cc, q) => { const qq = q + tPo - 0.3; panCloseS10(cc, t, { cook: lerp(0.08, 1, ease(seg(qq, tDv - 0.6, tDo + 0.2))), glow: ramp(qq, tPe - 0.2, 0.6), z: lerp(1.0, 1.12, ease(seg(q, 0, tVo - tPo))) }); }],
        [tVo - 0.3, (cc, q) => { const qq = q + tVo - 0.3, put = ramp(qq, tVo - 0.1, 0.8);
          homeS10(cc, t, { sun: 0.1, clock: 485, z: lerp(1.5, 1.58, ease(seg(q, 0, d - tVo))), cx: 1090, cy: 1240, stove: 'pan', crust: false, table: { n: put >= 1 ? { pp: 3, steam: 1 } : false },
            items: both10(nassimTableS10(cc, t, { lean: 0.03 }), push => push(1600, () => mamieS10(cc, t, { x: 1310, y: 1585, dir: -1, reach: put < 1 ? 0.62 : 0.25, plate: put < 1 ? { pp: 3 } : false, lean: 0.05 + 0.05 * put }))) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tPo - 0.4, 0.25)); quoteS4(c, 'LE LENDEMAIN MATIN…', 'UNE ODEUR DE CANNELLE', a1, 260, 76, 73, ramp(t, tCn - 0.5, 0.3));
      const a2 = ramp(t, tPo - 0.3, 0.25) * (1 - ramp(t, tVo - 0.4, 0.25)); quoteS4(c, 'LE BOUT DE PAIN SEC EST DEVENU…', 'DU PAIN PERDU, DORÉ ET SUCRÉ', a2, 260, 53, 59, ramp(t, tPe - 0.4, 0.3));
      const a3 = ramp(t, tVo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« LE PAIN D\'HIER, C\'EST LE', 'PETIT-DÉJEUNER D\'AUJOURD\'HUI »', a3 * ramp(t, tHi - 0.6, 0.3), 260, 64, 58, ramp(t, tPd - 0.6, 0.3));
    },
  },
  // 9. Nassim eats everything, to the last crumb. And that evening, he serves himself a small portion… and finishes his plate
  finish: {
    grade: 'rgba(255,232,200,0.06)',
    draw(c, t, d) {
      const tMa = at('finish', 'mange', 0, 0.6), tMi = at('finish', 'miette', 0, 2.8), tSo = at('finish', 'soir', 0, 4.0), tSe = at('finish', 'sert', 0, 4.8), tPe = at('finish', 'petite', 0, 5.4), tFi = at('finish', 'finit', 0, 6.8);
      shots(c, t, [
        [0, (cc, q) => plateCloseS10(cc, t, { pp: 3 * (1 - ease(seg(q, 0.1, tMi - 0.6))), sugar: 1, lastCrumb: 1, pick: seg(q, tMi - 0.5, tMi + 0.9), z: lerp(1.0, 1.06, ease(seg(q, 0, tSo))) })],
        [tSo - 0.3, (cc, q) => { const qq = q + tSo - 0.3, eat = seg(qq, tPe, tFi + 0.3), up = Math.abs(Math.sin(Math.PI * 3 * eat)), food = lerp(0.42, 0, eat);
          homeS10(cc, t, { sun: 1.9, clock: 450, z: lerp(1.75, 1.82, ease(seg(q, 0, d - tSo))), cx: 990, cy: 1235, stove: 'pot', crust: false, table: { n: { food, steam: food > 0.1 ? 0.6 : 0 }, m: { food: 0.5 }, glass: true },
            items: nassimTableS10(cc, t, { arm: spoonAt10(eat > 0 && eat < 1 ? up : 0), spoon: eat > 0 && eat < 1 ? (up > 0.5 ? 2 : 1) : 1, lean: 0.02 }) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tSo - 0.4, 0.25)); quoteS4(c, 'NASSIM MANGE TOUT…', 'JUSQU\'À LA DERNIÈRE MIETTE', a1, 260, 76, 63, ramp(t, tMi - 0.6, 0.3));
      const a2 = ramp(t, tSo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'LE SOIR, UNE PETITE PART…', 'ET IL FINIT SON ASSIETTE', a2, 260, 70, 76, ramp(t, tFi - 0.5, 0.3));
    },
  },
  // 10. the question to the viewer; the Qur'an: « Eat and drink, and do not commit excess. He does not love those who commit excess » (Al-A'raf 31)
  question: {
    grade: 'rgba(255,228,195,0.07)',
    draw(c, t, d) {
      const tCb = at('question', 'combien', 0, 0.8), tJe = at('question', 'jete', 0, 2.0), tPn = at('question', 'penser', 0, 3.6), tCo = at('question', 'coran', 0, 4.8), tMg = at('question', 'mangez', 0, 5.6), tEx = at('question', 'exces', 0, 7.6), tAi = at('question', 'aime', 0, 8.8);
      shots(c, t, [
        [0, (cc, q) => homeS10(cc, t, { sun: 1.95, z: lerp(1.0, 1.04, ease(seg(q, 0, tCo))), cx: 1260, cy: 1240, dim: 0.3, crust: false, table: { n: false }, bin: { open: 0, glow: 0.6 } })],
        [tCo - 0.3, (cc, q) => homeS10(cc, t, { sun: 1.95, clock: 452, z: lerp(1.42, 1.48, ease(seg(q, 0, d - tCo))), cx: 1060, cy: 1170, dim: 0.35, crust: false, table: { n: { food: 0, crumbs: false }, m: { food: 0 } },
          items: both10(nassimTableS10(cc, t, {}), push => push(1600, () => mamieS10(cc, t, { x: 1250, y: 1600, dir: -1, reach: 0.15 })) ) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShadeS4(c, a1); bigWord27(c, 'ET TOI…', 280, a1, 76); bigWord27(c, 'COMBIEN DE FOIS AS-TU JETÉ', 380, a1 * ramp(t, tCb - 0.4, 0.3), 56, '#f6c453');
      bigWord27(c, 'SANS MÊME Y PENSER ?', 465, a1 * ramp(t, tPn - 0.7, 0.3), 62, '#f6c453'); caption(c, 'ta réponse en commentaire', 545, a1 * ramp(t, tPn + 0.2, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2); arabic(c, 'وكلوا واشربوا ولا تسرفوا', 225, a2, 72);
      arabic(c, 'إنه لا يحب المسرفين', 320, a2 * ramp(t, tAi - 0.8, 0.3), 64);
      bigWord27(c, '« MANGEZ ET BUVEZ, ET NE', 410, a2 * ramp(t, tMg - 0.4, 0.3), 50); bigWord27(c, 'COMMETTEZ PAS D\'EXCÈS »', 475, a2 * ramp(t, tEx - 0.6, 0.3), 56, '#f6c453');
      bigWord27(c, 'IL N\'AIME PAS CEUX QUI EN COMMETTENT', 545, a2 * ramp(t, tAi - 0.4, 0.3), 38); caption(c, 'Al-A\'raf, verset 31', 605, a2, 30);
    },
  },
  // 11. the lesson: « If one of you drops a mouthful, let him pick it up, clean it and eat it… for he does not know where the blessing is in his food » (Sahih Muslim 2033); every plate is a gift
  lesson: {
    grade: 'rgba(255,228,195,0.07)',
    draw(c, t, d) {
      const tPr = at('lesson', 'prophete', 0, 0.4), tTo = at('lesson', 'tomber', 0, 4.2), tRa = at('lesson', 'ramasse', 0, 5.8), tNe = at('lesson', 'nettoie', 0, 6.4), tSa = at('lesson', 'sait', 0, 8.6),
        tBe = at('lesson', 'benediction', 0, 10.2), tCh = at('lesson', 'chaque', 0, 12.6), tCa = at('lesson', 'cadeau', 0, 13.8), tSr = at('lesson', 'sers', 0, 15.2), tFi = at('lesson', 'finis', 0, 17.4);
      shots(c, t, [
        [0, (cc, q) => plateCloseS10(cc, t, { food: 0, crumbs: 0, lastCrumb: 1, pick: seg(q, tRa - 0.6, tNe + 1.4), liftH: 260, z: lerp(1.06, 1.0, ease(seg(q, 0, tCh))), cy: 1180, dim: 0.45 })],
        [tCh - 0.3, (cc, q) => homeS10(cc, t, { sun: 1.95, clock: 455, z: lerp(1.55, 1.48, ease(seg(q, 0, d - tCh))), cx: 1060, cy: 1170, crust: false, table: { n: { food: 0 }, m: { food: 0 }, basket: true },
          items: both10(nassimTableS10(cc, t, { lean: 0.02 }), push => push(1600, () => mamieS10(cc, t, { x: 1250, y: 1600, dir: -1, reach: 0.2 }))),
          post: c2 => { const k = ramp(q, tCa - tCh - 0.3, 0.8); c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 1040, 1300, 480, '#ffe0a0', 0.22 * k); c2.restore(); sparkle(c2, t, 1040, 1180, 8, 220, SEEDS10 + 40, 0.5 * k); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tCh - 0.4, 0.25)); topShadeS4(c, a1);
      bigWord27(c, 'LE PROPHÈTE A DIT :', 270, a1, 64); caption(c, 'paix et bénédictions sur lui — Sahih Muslim 2033 (abrégé)', 330, a1, 30);
      arabic(c, 'إذا سقطت لقمة أحدكم فليأخذها', 420, a1 * ramp(t, tTo - 0.6, 0.3), 58); bigWord27(c, '« QU\'IL LA RAMASSE, LA NETTOIE', 505, a1 * ramp(t, tRa - 0.4, 0.3), 46, '#f6c453');
      bigWord27(c, 'ET LA MANGE… »', 570, a1 * ramp(t, tNe - 0.2, 0.3), 50, '#f6c453');
      bigWord27(c, 'IL NE SAIT PAS OÙ SE TROUVE LA BÉNÉDICTION', 640, a1 * ramp(t, tSa - 0.3, 0.3), 34);
      const a2 = ramp(t, tCh - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2);
      bigWord27(c, 'CHAQUE ASSIETTE', 280, a2, 80); bigWord27(c, 'EST UN CADEAU D\'ALLAH', 380, a2 * ramp(t, tCa - 0.6, 0.3), 66, '#f6c453'); bigWord27(c, 'SERS-TOI CE QUE TU PEUX MANGER…', 480, a2 * ramp(t, tSr - 0.4, 0.3), 46); bigWord27(c, '… ET FINIS-LA', 565, a2 * ramp(t, tFi - 0.4, 0.3), 70, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      heroS10(c, 60 + t, { z: lerp(1.38, 1.33, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaTextS1(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) heroS10(c, 60 + t + 7, { z: lerp(1.33, 1.32, seg(t, 0, d - 0.8)) }); else heroS10(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaTextS1(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTextsS10(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      heroS10(c, 3, { z: 1.4, cx: 1400, cy: 1290 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS10(c, 1);
      textS(c, 'IL A JETÉ SON ASSIETTE PLEINE…', 250, 1, '700 56px Lora', 56, '#fff6e0', 24);
      textGlow(c, 'CE QUE SA GRAND-MÈRE A FAIT', W / 2, 362, '700 60px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et ce bout de pain sec…', W / 2, 458, 'italic 500 48px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'وكلوا واشربوا ولا تسرفوا', 1660, 1, 84);
      textGlow(c, 'Al-A\'raf, verset 31', W / 2, 1790, 'italic 500 50px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
window.NO_INTRO_FADE = true;
