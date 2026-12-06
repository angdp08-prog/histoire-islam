
// ---------- episode 55 scenes
const DUSK55 = { sky: 'dusk', to: 'gold', k: 0.45, sun: { x: 250, y: HZ55 - 120, a: 0.75, col: '#ffb070' } };
const GOLD55 = { sky: 'gold', sun: { x: 300, y: HZ55 - 170, a: 0.85 } };
const NIGHT55 = { sky: 'dusk', to: 'night', k: 0.7, night: 0.75, sun: { a: 0 }, moon: { x: 300, y: 620, r: 30 }, lampOn: 1 };
// the column walking across the desert after the sea (side view, plain30), d = distance walked
function column55(cc, T, dist, o = {}) {
  [[0, 0, 'M'], [-150, 30, 'H'], [-290, -20, 9], [-410, 40, 2], [-530, 0, 8], [-650, 30, 5], [-780, -10, 3], [-890, 26, 1], [-1010, 0, 6], [-1130, 30, 4], [-1250, -10, 7], [-1370, 20, 0]].forEach(([dx, dy, f], i) => {
    const x = 560 + dx + dist, y = pgY30(x) + 20 + dy, h = 240 + (y - 1600) * 1.4;
    if (f === 'M') fig(cc, MUSA55, { x, y, h, dir: 1, t: T + 7, light: 1, wind: 0.4, staff: true, walk: stepOf(dist, h) });
    else if (f === 'H') fig(cc, HARUN55, { x, y, h, dir: 1, t: T + 4, light: 1, wind: 0.4, walk: stepOf(dist, h) + 0.3 });
    else fig(cc, ISR55[f], { x, y, h, dir: 1, t: T + i, light: o.light || 0.95, wind: 0.4, ink: 0.6, walk: stepOf(dist, h) + i * 0.17, child: f === 8 }); }); }
const SCENES = {
  // 1. HOOK — they had reached the gates of the Holy Land… and they wandered forty years in the desert (Al-Ma'ida 26)
  hook: {
    grade: 'rgba(250,220,200,0.04)',
    draw(c, t, d) {
      const tPo = at('hook', 'portes', 0, 2.0), tEr = at('hook', 'erre', 0, 4.3), tQu = at('hook', 'quarante', 0, 4.9), tDe = at('hook', 'desert', 0, 6.4);
      const cc0 = cityCam55();
      shots(c, t, [
        [0, (cc, q) => hero55(cc, t, { z: lerp(1.0, 1.07, ease(seg(q, 0, tPo))), cy: 1250 })],
        [tPo - 0.25, (cc, q) => hero55(cc, t, { z: lerp(2.6, 2.8, ease(seg(q, 0, tEr - tPo))), cx: cc0.cx, cy: cc0.cy + 60, gate: 1, valleyBlur: 7 })],
        [tEr - 0.3, (cc, q) => wander55(cc, t, { ph: 0.05 + (t - tEr) * 0.9, d: 0.6 + (t - tEr) * 0.5, ring: 1, z: lerp(1.08, 1.0, ease(seg(q, 0, d - tEr))), cy: 1320 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts55(c, 1 - seg(t, d - 0.35, d), ramp(t, tQu - 0.4, 0.3));
      caption(c, 'sourate Al-Ma\'ida, verset 26', 520, ramp(t, tDe, 0.3) * (1 - seg(t, d - 0.35, d)), 30);
    },
  },
  // 2. sura Al-Ma'ida; the open loop: everything hinged on one single sentence… kept word for word (blurred calligraphy)
  promise: {
    grade: 'rgba(250,225,200,0.04)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.7), tMa = at('promise', "al-ma'ida", 0, 2.8), tTo = at('promise', 'tout', 0, 4.4), tPh = at('promise', 'phrase', 0, 6.2), tGa = at('promise', 'gardee', 0, 8.0), tMo = at('promise', 'mot', 0, 8.6);
      shots(c, t, [
        [0, (cc, q) => holy55(cc, t, NX55(GOLD55, { gate: 0.5, z: lerp(1.25, 1.3, ease(seg(q, 0, tTo))), cx: 360, cy: 1440, items: push => crowd55(push, t, { point: 0.6 }) }))],
        [tTo - 0.3, (cc, q) => { blurLayer(cc, 10, bc => holy55(bc, t, NX55(DUSK55, { gate: 0.6, z: lerp(1.4, 1.48, ease(seg(q, 0, d - tTo))), cx: 380, cy: 1500, dark: 0.15, items: push => crowd55(push, t, { sit: true, away: 1, two: false }) })), 2); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = fade55(t, 0.05, tTo, d); topShade(c, a0 * 1.5); seriesTagS55(c, a0); arabic(c, 'المائدة', 250, a0, 120);
      bigWord27(c, 'SOURATE AL-MA\'IDA', 395, a0 * ramp(t, tMa - 0.5, 0.3), 74, '#f6c453'); caption(c, 'une histoire du Coran', 465, a0 * ramp(t, tCo - 0.3, 0.3), 34);
      const a1 = fade55(t, tTo - 0.3, null, d); topShade(c, a1 * 1.6); seriesTagS55(c, a1);
      phraseAr55(c, 7, a1 * ramp(t, tPh - 0.4, 0.4), 250, 66, 9);
      bigWord27(c, 'UNE SEULE PHRASE…', 380, a1 * ramp(t, tPh - 0.4, 0.3), 84, '#f6c453'); caption(c, 'gardée mot pour mot dans le Coran', 460, a1 * ramp(t, tMo - 0.6, 0.3), 34);
    },
  },
  // 3. after the sea, Moussa led them to this land: « O my people, enter the Holy Land which Allah has prescribed for you, and do not turn back » (21)
  enter: {
    grade: 'rgba(250,228,200,0.05)',
    draw(c, t, d) {
      const tMe = at('enter', 'mer', 0, 0.8), tMn = at('enter', 'mena', 0, 3.0), tTe = at('enter', 'terre', 0, 5.0), tDi = at('enter', 'dit', 0, 5.9), tPe = at('enter', 'peuple', 0, 7.0), tEn = at('enter', 'entrez', 0, 7.6), tSa = at('enter', 'sainte', 0, 9.0), tPr = at('enter', 'prescrite', 0, 10.4), tNe = at('enter', 'ne', 0, 11.3), tRe = at('enter', 'revenez', 0, 11.8);
      const wd = t * 62, up = ramp(t, tEn - 0.4, 0.6), cc0 = cityCam55();
      const camp = (push, k) => { crowd55(push, t, { point: 0.5 * k }); musa55(push, t, { x: 840, y: 1600, dir: 1, reach: 0.4 + 0.5 * k, armUp: 0 }); };
      shots(c, t, [
        [0, (cc, q) => plain30(cc, t, { sky: 'day', to: 'gold', k: 0.3, z: lerp(1.35, 1.4, ease(seg(q, 0, tTe))), cx: 420 + wd * 0.9, cy: 1420, walkers: cc2 => column55(cc2, t, wd) })],
        [tTe - 0.3, (cc, q) => holy55(cc, t, NX55(GOLD55, { gate: 0.4, z: lerp(1.0, 1.05, ease(seg(q, 0, tEn - tTe))), cy: 1260, items: push => camp(push, up) }))],
        [tEn - 0.3, (cc, q) => holy55(cc, t, NX55(GOLD55, { gate: 0.4 + 0.5 * up, z: lerp(1.8, 1.9, ease(seg(q, 0, tPr - tEn))), cx: 820, cy: 1400, items: push => camp(push, up), light: { x: 860, a: 0.15, w: 300 } }))],
        [tPr - 0.3, (cc, q) => holy55(cc, t, NX55(GOLD55, { gate: 0.9, z: lerp(2.3, 2.45, ease(seg(q, 0, tRe - tPr))), cx: cc0.cx, cy: cc0.cy + 40, valleyBlur: 7 }))],
        [tRe - 0.3, (cc, q) => holy55(cc, t, NX55(GOLD55, { gate: 0.9, z: lerp(1.35, 1.4, ease(seg(q, 0, d - tRe))), cx: 420, cy: 1450, items: push => camp(push, 1) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade55(t, 0.05, tEn, d); quote55(c, 'APRÈS LA MER…', 'VERS LA TERRE SAINTE', a1, 260, 84, 70, ramp(t, tMn - 0.3, 0.3));
      const a2 = fade55(t, tEn - 0.3, tRe, d); topShade(c, a2 * 1.6); arabic(c, 'ادخلوا الأرض المقدسة', 250, a2, 84);
      bigWord27(c, '« ENTREZ DANS', 370, a2 * ramp(t, tEn - 0.2, 0.3), 70); bigWord27(c, 'LA TERRE SAINTE »', 460, a2 * ramp(t, tSa - 0.5, 0.3), 76, '#f6c453');
      caption(c, 'qu\'Allah vous a prescrite · Al-Ma\'ida, verset 21', 530, a2 * ramp(t, tPr - 0.3, 0.3), 30);
      const a3 = fade55(t, tRe - 0.3, null, d); quote55(c, '« NE REVENEZ PAS', 'SUR VOS PAS »', a3, 260, 76, 90, 1);
    },
  },
  // 4. twelve scouts (exegetes) saw high walls and huge men; fear spread in the camp: « O Moussa, there is a people of giants… » (22)
  scouts: {
    grade: 'rgba(250,225,200,0.05)',
    draw(c, t, d) {
      const tDo = at('scouts', 'douze', 0, 1.2), tMu = at('scouts', 'murailles', 0, 3.4), tHo = at('scouts', 'hommes', 0, 4.4), tIm = at('scouts', 'immenses', 0, 5.0), tPe = at('scouts', 'peur', 0, 6.0), tGe = at('scouts', 'geants', 0, 9.6), tNo = at('scouts', 'entrerons', 0, 11.0), tSo = at('scouts', 'sortis', 0, 13.2);
      const fear = ramp(t, tPe - 0.2, 0.8), sd = Math.max(0, t) * 34;
      shots(c, t, [
        [0, (cc, q) => plain30(cc, t, { sky: 'gold', z: lerp(1.3, 1.36, ease(seg(q, 0, tMu))), cx: 520, cy: 1330, walkers: cc2 => { fortress(cc2, 840, HZ30 + 40, 0.22, t, { flag: false });
          for (let i = 0; i < 12; i++) { const x = 120 + i * 52 + sd + (i % 2) * 10, y = HZ30 + 150 + (i % 3) * 14, h = 110 + (i % 3) * 8; fig(cc2, ISR55[i % 10], { x, y, h, dir: 1, t: t + i, light: 0.9, ink: 0.5, wind: 0.4, walk: stepOf(sd, h) + i * 0.31 }); } } })],
        [tMu - 0.3, (cc, q) => gate55(cc, t, { giants: 1, scouts: true, z: 1.55, cx: 540, cy: lerp(1000, 1080, ease(seg(q, 0, tHo - tMu))) })],
        [tHo - 0.3, (cc, q) => gate55(cc, t, { giants: 1, scouts: true, point: ramp(t, tIm - 0.3, 0.5), z: lerp(1.15, 1.05, ease(seg(q, 0, tPe - tHo))), cx: 540, cy: 1330 })],
        [tPe - 0.3, (cc, q) => holy55(cc, t, NX55(DUSK55, { gate: 0.3, z: lerp(1.25, 1.3, ease(seg(q, 0, tNo - tPe))), cx: 380, cy: 1430, shake: 0.03 * fear, items: push => crowd55(push, t, { fear }) }))],
        [tNo - 0.3, (cc, q) => holy55(cc, t, NX55(DUSK55, { gate: 0.3, z: lerp(1.75, 1.85, ease(seg(q, 0, d - tNo))), cx: 300, cy: 1500, dark: 0.1, items: push => { crowd55(push, t, { fear }); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade55(t, 0.05, tMu, d); quote55(c, '12 ÉCLAIREURS', null, a1 * ramp(t, tDo - 0.4, 0.3), 270, 96, 0, 0); caption(c, 'selon les exégètes (Ibn Kathir, al-Tabari)', 360, a1, 30);
      const a2 = fade55(t, tMu - 0.3, tPe, d); quote55(c, 'DE HAUTES MURAILLES', 'DES HOMMES IMMENSES', a2, 260, 70, 76, ramp(t, tHo - 0.3, 0.3));
      const a3 = fade55(t, tPe - 0.3, tNo, d); topShade(c, a3 * 1.6); arabic(c, 'إن فيها قوما جبارين', 250, a3 * ramp(t, tGe - 1.4, 0.3), 84);
      bigWord27(c, 'LA PEUR GAGNE LE CAMP', 370, a3, 62); bigWord27(c, '« UN PEUPLE DE GÉANTS »', 460, a3 * ramp(t, tGe - 0.5, 0.3), 66, '#f6c453'); caption(c, 'Al-Ma\'ida, verset 22', 530, a3 * ramp(t, tGe, 0.3), 30);
      const a4 = fade55(t, tNo - 0.3, null, d); quote55(c, '« NOUS N\'Y ENTRERONS PAS', 'TANT QU\'ILS Y SERONT »', a4, 260, 62, 68, ramp(t, tSo - 0.8, 0.3));
    },
  },
  // 5. two men who feared Allah stood up: « Enter upon them through the gate! Once you enter it, you will be victorious » (23)
  two: {
    grade: 'rgba(255,230,200,0.05)',
    draw(c, t, d) {
      const tDe = at('two', 'deux', 0, 0.6), tCr = at('two', 'craignaient', 0, 1.7), tLe = at('two', 'leverent', 0, 3.4), tEn = at('two', 'entrez', 0, 4.3), tPo = at('two', 'porte', 0, 5.3), tDs = at('two', 'des', 0, 6.0), tVa = at('two', 'vainqueurs', 0, 7.8);
      const arm = ramp(t, tEn - 0.3, 0.5);
      shots(c, t, [
        [0, (cc, q) => holy55(cc, t, NX55(DUSK55, { gate: 0.3, z: lerp(1.6, 1.68, ease(seg(q, 0, tLe))), cx: 430, cy: 1500, dark: 0.12, items: push => crowd55(push, t, { sit: true, light: 0.85 }) }))],
        [tLe - 0.15, (cc, q) => holy55(cc, t, NX55(DUSK55, { gate: 0.6, z: lerp(1.45, 1.5, ease(seg(q, 0, tPo - tLe))), cx: 470, cy: 1480, items: push => crowd55(push, t, { sit: true, light: 0.8, twoStand: true, twoLight: 1.15, twoArm: arm }), light: { x: 505, a: 0.25, w: 360 } }))],
        [tPo - 0.3, (cc, q) => gate55(cc, t, { sky: 'dusk', to: 'gold', k: 0.45, gateGlow: 1, z: lerp(1.2, 1.32, ease(seg(q, 0, tVa - tPo))), cx: 540, cy: 1200 })],
        [tVa - 0.3, (cc, q) => holy55(cc, t, NX55(DUSK55, { gate: 0.9, z: lerp(2.2, 2.3, ease(seg(q, 0, d - tVa))), cx: 520, cy: 1480, items: push => crowd55(push, t, { sit: true, light: 0.8, twoStand: true, twoLight: 1.15, twoArm: 1 }), light: { x: 505, a: 0.28, w: 300 } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade55(t, 0.05, tEn, d); quote55(c, 'DEUX HOMMES', 'SE LÈVENT', a1, 260, 96, 84, ramp(t, tLe - 0.3, 0.3)); caption(c, 'qui craignaient Allah', 520, a1 * ramp(t, tCr, 0.3), 32);
      const a2 = fade55(t, tEn - 0.3, tVa, d); topShade(c, a2 * 1.7); arabic(c, 'ادخلوا عليهم الباب', 250, a2, 90);
      bigWord27(c, '« ENTREZ PAR LA PORTE ! »', 380, a2 * ramp(t, tPo - 0.5, 0.3), 66, '#f6c453'); caption(c, 'Al-Ma\'ida, verset 23', 450, a2 * ramp(t, tPo, 0.3), 30);
      const a3 = fade55(t, tVa - 0.3, null, d); quote55(c, '« VOUS SEREZ', 'VAINQUEURS »', a3, 260, 84, 100, 1);
    },
  },
  // 6. PROMISE KEPT — the sentence: « So go, you and your Lord, and fight, both of you. We are sitting right here » (24)
  phrase: {
    grade: 'rgba(220,210,230,0.05)',
    draw(c, t, d) {
      const tRe = at('phrase', 'repondit', 0, 1.4), tPh = at('phrase', 'phrase', 0, 2.6), tGa = at('phrase', 'gardee', 0, 3.9), tVa = at('phrase', 'va', 0, 4.6), tTo = at('phrase', 'toi', 0, 5.4), tSe = at('phrase', 'seigneur', 0, 6.3), tCo = at('phrase', 'combattez', 0, 7.2),
        tDx = at('phrase', 'deux', 0, 8.4), tNo = at('phrase', 'nous', 0, 9.2), tRs = at('phrase', 'restons', 0, 10.0), tAs = at('phrase', 'assis', 0, 10.6), tIc = at('phrase', 'ici', 0, 11.1);
      const away = ramp(t, tRe - 0.2, 1.2);
      const lit = [tVa, tTo, tSe, tCo, tNo, tIc, tAs].reduce((n, tw) => n + ramp(t, tw - 0.15, 0.3), 0);
      shots(c, t, [
        [0, (cc, q) => holy55(cc, t, NX55(DUSK55, { gate: 0.5, z: lerp(1.2, 1.25, ease(seg(q, 0, tVa))), cx: 420, cy: 1430, items: push => { crowd55(push, t, { sit: true, away, light: 0.85, twoStand: true }); musa55(push, t, { x: 840, y: 1600, dir: -1 }); } }))],
        [tVa - 0.3, (cc, q) => holy55(cc, t, NX55(DUSK55, { gate: 0.5, z: lerp(1.9, 2.0, ease(seg(q, 0, tNo - tVa))), cx: 260, cy: 1560, dark: 0.18, items: push => crowd55(push, t, { sit: true, away: 1, light: 0.75, two: false }) }))],
        [tNo - 0.3, (cc, q) => holy55(cc, t, NX55(DUSK55, { gate: 0.6, z: lerp(1.05, 1.0, ease(seg(q, 0, d - tNo))), cy: 1270, dark: 0.12, items: push => { crowd55(push, t, { sit: true, away: 1, light: 0.75, twoStand: true, twoLight: 1.1 }); musa55(push, t, { x: 840, y: 1600, dir: -1 }); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade55(t, 0.05, tVa, d); quote55(c, 'ET LE PEUPLE RÉPONDIT…', null, a1, 270, 66, 0, 0); caption(c, 'la phrase que le Coran a gardée', 360, a1 * ramp(t, tPh - 0.3, 0.3), 34);
      const a2 = fade55(t, tVa - 0.3, null, d); topShade(c, a2 * 1.8); phraseAr55(c, lit, a2, 245, 60);
      bigWord27(c, '« VA DONC, TOI ET TON SEIGNEUR', 360, a2 * (1 - ramp(t, tNo - 0.5, 0.25)), 44); bigWord27(c, 'ET COMBATTEZ ! »', 440, a2 * ramp(t, tCo - 0.4, 0.3) * (1 - ramp(t, tNo - 0.5, 0.25)), 66, '#f6c453');
      bigWord27(c, '« NOUS, NOUS RESTONS', 360, a2 * ramp(t, tNo - 0.3, 0.3), 58); bigWord27(c, 'ASSIS ICI »', 450, a2 * ramp(t, tAs - 0.4, 0.3), 92, '#ffb070');
      caption(c, 'Al-Ma\'ida, verset 24', 525, a2 * ramp(t, tIc, 0.3), 30);
    },
  },
  // 7. Moussa raised his hands: « My Lord, I have no power except over myself and my brother: separate us from this disobedient people » (25)
  dua: {
    grade: 'rgba(200,205,235,0.05)',
    draw(c, t, d) {
      const tMa = at('dua', 'mains', 0, 1.2), tSe = at('dua', 'seigneur', 0, 2.0), tMo = at('dua', 'moi-meme', 0, 4.0), tFr = at('dua', 'frere', 0, 5.0), tSp = at('dua', 'separe-nous', 0, 6.0), tPv = at('dua', 'pervers', 0, 7.6);
      const pray = ramp(t, tMa - 0.3, 0.3) > 0.5, night = lerp(0.35, 0.75, seg(t, 0, d));
      const N = NX55(NIGHT55, { night }), dim = push => crowd55(push, t, { sit: true, away: 1, light: 0.7, twoStand: true });
      shots(c, t, [
        [0, (cc, q) => holy55(cc, t, NX55(N, { gate: 0.5, z: lerp(2.0, 2.1, ease(seg(q, 0, tFr))), cx: 880, cy: 1440, items: push => musa55(push, t, { x: 840, y: 1600, dir: -1, harun: true, dua: pray }), light: { x: 860, a: 0.22 * ramp(t, tSe, 1), w: 320 } }))],
        [tFr - 0.3, (cc, q) => holy55(cc, t, NX55(N, { gate: 0.5, z: lerp(1.15, 1.2, ease(seg(q, 0, tSp - tFr))), cx: 560, cy: 1340, items: push => { dim(push); musa55(push, t, { x: 840, y: 1600, dir: -1, harun: true, dua: true }); }, light: { x: 900, a: 0.25, w: 320 } }))],
        [tSp - 0.3, (cc, q) => holy55(cc, t, NX55(N, { gate: 0.4, z: lerp(1.0, 0.96, ease(seg(q, 0, d - tSp))), cy: 1270, items: push => { dim(push); musa55(push, t, { x: 840, y: 1600, dir: -1, harun: true, dua: true }); }, light: [{ x: 900, a: 0.3, w: 320 }, { x: 680, a: 0.18 * ramp(t, tSp, 1), w: 60 }] }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade55(t, 0.05, tSp, d); topShade(c, a1 * 1.7); arabic(c, 'رب إني لا أملك إلا نفسي وأخي', 250, a1 * ramp(t, tSe - 0.4, 0.3), 64);
      bigWord27(c, '« JE NE POSSÈDE QUE MOI-MÊME', 360, a1 * ramp(t, tMo - 0.8, 0.3), 46); bigWord27(c, 'ET MON FRÈRE »', 440, a1 * ramp(t, tFr - 0.5, 0.3), 76, '#f6c453'); caption(c, 'Al-Ma\'ida, verset 25', 510, a1 * ramp(t, tFr, 0.3), 30);
      const a2 = fade55(t, tSp - 0.3, null, d); topShade(c, a2 * 1.7); arabic(c, 'فافرق بيننا وبين القوم الفاسقين', 250, a2, 62); bigWord27(c, '« SÉPARE-NOUS', 360, a2, 80, '#f6c453'); bigWord27(c, 'DE CE PEUPLE PERVERS »', 450, a2 * ramp(t, tPv - 0.6, 0.3), 58);
    },
  },
  // 8. « It is forbidden to them for forty years; they will wander in the land » (26); they walked all day and found themselves where they started (exegetes)
  forty: {
    grade: 'rgba(240,220,200,0.05)',
    draw(c, t, d) {
      const tIn = at('forty', 'interdite', 0, 2.6), tQu = at('forty', 'quarante', 0, 3.8), tEr = at('forty', 'erreront', 0, 5.2), tSe = at('forty', 'selon', 0, 7.2), tMa = at('forty', 'marchaient', 0, 8.9), tJo = at('forty', 'jour', 0, 9.9), tSo = at('forty', 'soir', 0, 11.0), tMe = at('forty', 'meme', 0, 13.0);
      const close = ramp(t, tIn - 0.4, 1.4), yrs = 40 * ease(seg(t, tQu - 0.2, tSe - 0.6));
      shots(c, t, [
        [0, (cc, q) => gate55(cc, t, { sky: 'dusk', to: 'night', k: 0.5, night: 0.4, close, gateGlow: 1, z: lerp(1.25, 1.35, ease(seg(q, 0, tQu))), cy: 1220, dark: 0.1 * close })],
        [tQu - 0.3, (cc, q) => wander55(cc, t, { ph: 0.2 + yrs * 0.5, d: 1 + (t - tQu) * 1.2, ring: 0.5 + 0.5 * seg(t, tQu, tSe), z: lerp(1.0, 1.05, ease(seg(q, 0, tSe - tQu))), cy: 1320 })],
        [tSe - 0.3, (cc, q) => wander55(cc, t, { ph: lerp(0.28, 0.66, seg(t, tSe - 0.3, tSo)), d: 3 + (t - tSe) * 0.45, ring: 1, z: lerp(1.3, 1.36, ease(seg(q, 0, tSo - tSe))), cx: 460, cy: 1440 })],
        [tSo - 0.3, (cc, q) => wander55(cc, t, { ph: lerp(0.66, 0.72, seg(t, tSo - 0.3, d)), d: 3 + (t - tSe) * 0.45, ring: 1, ringGlow: ramp(t, tMe - 0.4, 0.6), z: lerp(1.0, 0.96, ease(seg(q, 0, d - tSo))), cy: 1320 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade55(t, 0.05, tQu, d); topShade(c, a1 * 1.7); arabic(c, 'فإنها محرمة عليهم', 250, a1, 90); bigWord27(c, '« CETTE TERRE LEUR', 370, a1, 62); bigWord27(c, 'SERA INTERDITE »', 455, a1 * ramp(t, tIn - 0.5, 0.3), 76, '#f6c453');
      const a2 = fade55(t, tQu - 0.3, tSe, d); count55(c, yrs, a2, 270); caption(c, '« ils erreront sur la terre » · Al-Ma\'ida, verset 26', 580, a2 * ramp(t, tEr - 0.3, 0.3), 30);
      const a3 = fade55(t, tSe - 0.3, tSo, d); quote55(c, 'TOUT LE JOUR', 'ILS MARCHAIENT…', a3, 260, 84, 76, ramp(t, tMa - 0.4, 0.3)); caption(c, 'selon les exégètes (Ibn Kathir)', 520, a3, 30);
      const a4 = fade55(t, tSo - 0.3, null, d); quote55(c, 'LE SOIR…', 'AU MÊME ENDROIT', a4, 260, 84, 84, ramp(t, tMe - 0.5, 0.3));
    },
  },
  // 9. PEAK — Moussa died before entering; he asked Allah to bring him near the Holy Land, a stone's throw away (Bukhari 1339, Muslim 2372)
  grave: {
    grade: 'rgba(255,215,190,0.05)',
    draw(c, t, d) {
      const tMo = at('grave', 'mourut', 0, 2.0), tEn = at('grave', 'entrer', 0, 3.0), tPr = at('grave', 'prophete', 0, 3.9), tRa = at('grave', 'raconte', 0, 6.6), tDe = at('grave', 'demanda', 0, 7.3), tRp = at('grave', 'rapprocher', 0, 8.6), tSa = at('grave', 'sainte', 0, 10.0), tJe = at('grave', 'jet', 0, 11.0), tPi = at('grave', 'pierre', 0, 11.6);
      const wk = Math.max(0, t) * 40;
      shots(c, t, [
        [0, (cc, q) => grave55(cc, t, { noGrave: true, walk: wk, z: lerp(1.25, 1.3, ease(seg(q, 0, tMo))), cx: 700, cy: 1380 })],
        [tMo - 0.3, (cc, q) => grave55(cc, t, { glow: 1, z: lerp(1.6, 1.5, ease(seg(q, 0, tPr - tMo))), cx: 360, cy: 1480 })],
        [tPr - 0.3, (cc, q) => grave55(cc, t, { glow: 0.8, z: lerp(1.0, 1.04, ease(seg(q, 0, tRp - tPr))), cy: 1300 })],
        [tRp - 0.3, (cc, q) => grave55(cc, t, { glow: 1, arc: ease(seg(t, tRp, tPi + 0.4)), z: lerp(1.12, 1.18, ease(seg(q, 0, d - tRp))), cx: 580, cy: 1420 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade55(t, 0.05, tPr, d); quote55(c, 'MOUSSA S\'ÉTEINT', 'AVANT D\'Y ENTRER', a1 * ramp(t, tMo - 0.4, 0.3), 260, 80, 76, ramp(t, tEn - 0.5, 0.3)); caption(c, 'paix sur lui', 520, a1 * ramp(t, tMo, 0.3), 32);
      const a2 = fade55(t, tPr - 0.3, tRp, d); topShade(c, a2 * 1.6); caption(c, 'le Prophète, paix et bénédictions sur lui, raconte', 260, a2, 32);
      bigWord27(c, 'IL DEMANDA À ALLAH…', 360, a2 * ramp(t, tDe - 0.4, 0.3), 72, '#f6c453');
      const a3 = fade55(t, tRp - 0.3, null, d); topShade(c, a3 * 1.7); arabic(c, 'رمية بحجر', 250, a3 * ramp(t, tJe - 0.5, 0.3), 100);
      bigWord27(c, 'PRÈS DE LA TERRE SAINTE…', 370, a3, 58); bigWord27(c, 'À UN JET DE PIERRE', 460, a3 * ramp(t, tJe - 0.4, 0.3), 80, '#f6c453'); caption(c, 'Bukhari 1339, Muslim 2372', 530, a3 * ramp(t, tPi, 0.3), 28);
    },
  },
  // 10. a new generation grew up in the desert; according to the exegetes, Yusha', one of the two men, finally led it in… through the gate
  gen: {
    grade: 'rgba(255,232,200,0.05)',
    draw(c, t, d) {
      const tNv = at('gen', 'nouvelle', 0, 1.6), tGr = at('gen', 'grandit', 0, 3.2), tSe = at('gen', 'selon', 0, 4.2), tDx = at('gen', 'deux', 0, 6.4), tYo = at('gen', 'youcha', 0, 7.3), tMe = at('gen', 'mena', 0, 8.3), tEf = at('gen', 'enfin', 0, 8.8), tPo = at('gen', 'porte', 0, 10.2);
      const wd = 0.3 + Math.max(0, t - tSe) * 0.05, open = ramp(t, tEf - 0.2, 1.6);
      shots(c, t, [
        [0, (cc, q) => wander55(cc, t, { sky: 'dawn', to: 'gold', k: 0.4, d: t * 0.4, n: 12, kids: true, ring: 0.8, z: lerp(1.35, 1.4, ease(seg(q, 0, tGr))), cx: 520, cy: 1450 })],
        [tGr - 0.25, (cc, q) => wander55(cc, t, { sky: 'day', to: 'gold', k: 0.3, d: t * 0.4, n: 12, kids: true, grow: 1, ring: 0.6, z: lerp(1.05, 1.0, ease(seg(q, 0, tSe - tGr))), cy: 1330 })],
        [tSe - 0.3, (cc, q) => gate55(cc, t, { close: 1, z: lerp(1.0, 1.04, ease(seg(q, 0, tYo - tSe))), cy: 1300, items: push => road55(t, wd, { lead: true, kalib: true }).forEach(e => push(e.y, e.fn)) })],
        [tYo - 0.3, (cc, q) => gate55(cc, t, { close: 1 - open, gateGlow: open, z: lerp(1.45, 1.52, ease(seg(q, 0, tPo - tYo))), cx: roadPos55(wd).x, cy: roadPos55(wd).y - roadPos55(wd).h * 0.45, items: push => road55(t, wd, { lead: true, kalib: true }).forEach(e => push(e.y, e.fn)) })],
        [tPo - 0.3, (cc, q) => gate55(cc, t, { close: 1 - open, gateGlow: 1, z: lerp(1.0, 1.06, ease(seg(q, 0, d - tPo))), cy: 1280, items: push => road55(t, wd, { lead: true, kalib: true }).forEach(e => push(e.y, e.fn)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade55(t, 0.05, tSe, d); quote55(c, 'UNE NOUVELLE GÉNÉRATION', 'GRANDIT', a1 * ramp(t, tNv - 0.4, 0.3), 260, 58, 92, ramp(t, tGr - 0.4, 0.3));
      const a2 = fade55(t, tSe - 0.3, tPo, d); quote55(c, 'YOUCHA\'', 'L\'UN DES DEUX HOMMES', a2 * ramp(t, tDx - 0.6, 0.3), 260, 100, 62, ramp(t, tYo - 0.3, 0.3)); caption(c, 'selon les exégètes (Ibn Kathir, al-Tabari)', 520, a2, 30);
      const a3 = fade55(t, tPo - 0.3, null, d); quote55(c, '… PAR LA PORTE', null, a3, 270, 96, 0, 0);
    },
  },
  // 11. the question to the viewer: with whom would you have been? The two who stood, or those who stayed sitting? « And upon Allah rely, if you are believers » (23)
  question: {
    grade: 'rgba(250,225,205,0.04)',
    draw(c, t, d) {
      const tTo = at('question', 'toi', 0, 0.5), tQu = at('question', 'qui', 0, 2.6), tDe = at('question', 'deux', 0, 3.5), tLe = at('question', 'leves', 0, 4.6), tAs = at('question', 'assis', 0, 6.2), tCo = at('question', 'coran', 0, 7.5), tAl = at('question', 'allah', 0, 10.8), tCf = at('question', 'confiance', 0, 12.2), tCr = at('question', 'croyants', 0, 13.6);
      const scene = (L2) => push => crowd55(push, t, { sit: true, light: 0.72, twoStand: true, twoLight: L2, twoArm: 0.3 });
      shots(c, t, [
        [0, (cc, q) => holy55(cc, t, NX55(DUSK55, { gate: 0.7, z: lerp(1.1, 1.15, ease(seg(q, 0, tDe))), cx: 460, cy: 1340, items: scene(1.1), light: { x: 505, a: 0.25, w: 340 } }))],
        [tDe - 0.3, (cc, q) => holy55(cc, t, NX55(DUSK55, { gate: 0.7, z: lerp(2.1, 2.2, ease(seg(q, 0, tAs - tDe))), cx: 510, cy: 1480, items: scene(1.15), light: { x: 505, a: 0.3, w: 300 } }))],
        [tAs - 0.3, (cc, q) => holy55(cc, t, NX55(DUSK55, { gate: 0.7, z: lerp(1.85, 1.95, ease(seg(q, 0, tCo - tAs))), cx: 220, cy: 1580, items: scene(1.1), dark: 0.15 }))],
        [tCo - 0.3, (cc, q) => holy55(cc, t, NX55(DUSK55, { gate: 1, z: lerp(1.0, 1.04, ease(seg(q, 0, d - tCo))), cy: 1260, items: scene(1.15), light: [{ x: 505, a: 0.3, w: 340 }, { x: 720, a: 0.12 * ramp(t, tAl, 1), w: 200 }] }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade55(t, 0.1, tDe, d); quote55(c, 'ET TOI ?', 'TU AURAIS ÉTÉ AVEC QUI ?', a1, 260, 96, 62, ramp(t, tQu - 0.6, 0.3));
      const a2 = fade55(t, tDe - 0.3, tAs, d); quote55(c, 'AVEC LES DEUX', 'QUI SE SONT LEVÉS…', a2, 260, 76, 70, ramp(t, tLe - 0.5, 0.3));
      const a3 = fade55(t, tAs - 0.3, tCo, d); quote55(c, '… OU CEUX', 'RESTÉS ASSIS ?', a3, 260, 76, 84, 1); caption(c, 'réponds en commentaire', 520, a3, 34);
      const a4 = fade55(t, tCo - 0.3, null, d); topShade(c, a4 * 1.7); arabic(c, 'وعلى الله فتوكلوا إن كنتم مؤمنين', 250, a4 * ramp(t, tAl - 0.8, 0.3), 62);
      bigWord27(c, '« C\'EST EN ALLAH QU\'IL FAUT', 360, a4 * ramp(t, tAl - 0.5, 0.3), 48); bigWord27(c, 'PLACER VOTRE CONFIANCE »', 440, a4 * ramp(t, tCf - 0.5, 0.3), 60, '#f6c453');
      caption(c, 'si vous êtes croyants · Al-Ma\'ida, verset 23', 510, a4 * ramp(t, tCr - 0.3, 0.3), 30);
    },
  },
  // 12. the lesson: fear makes you go round in circles for years; trust in Allah takes you through the gate
  lesson: {
    grade: 'rgba(255,230,200,0.05)',
    draw(c, t, d) {
      const tPe = at('lesson', 'peur', 0, 0.4), tRo = at('lesson', 'rond', 0, 1.7), tAn = at('lesson', 'annees', 0, 2.8), tCo = at('lesson', 'confiance', 0, 3.9), tPa = at('lesson', 'passer', 0, 5.2), tPo = at('lesson', 'porte', 0, 5.8);
      const open = ramp(t, tPa - 0.6, 1.4);
      shots(c, t, [
        [0, (cc, q) => wander55(cc, t, { ph: 0.6 + t * 0.12, d: 2 + t * 0.6, ring: 1, ringGlow: 0.6, z: lerp(1.05, 1.12, ease(seg(q, 0, tCo))), cy: 1330 })],
        [tCo - 0.3, (cc, q) => gate55(cc, t, { close: 1 - open, gateGlow: 0.3 + 0.7 * open, z: lerp(1.0, 1.12, ease(seg(q, 0, d - tCo))), cy: lerp(1280, 1240, ease(seg(q, 0, d - tCo))), items: push => road55(t, 0.55 + (t - tCo) * 0.04, { lead: true }).forEach(e => push(e.y, e.fn)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade55(t, 0.1, tCo, d); quote55(c, 'LA PEUR', 'FAIT TOURNER EN ROND', a1, 260, 96, 62, ramp(t, tRo - 0.6, 0.3));
      const a2 = fade55(t, tCo - 0.3, null, d); quote55(c, 'LA CONFIANCE EN ALLAH', 'FAIT PASSER LA PORTE', a2, 260, 60, 70, ramp(t, tPa - 0.5, 0.3));
    },
  },
  cta: {
    grade: 'rgba(250,220,200,0.04)',
    draw(c, t, d) {
      hero55(c, 60 + t, { z: lerp(1.1, 1.04, seg(t, 0, d)), cy: 1250 });
      c.fillStyle = 'rgba(6,8,18,0.34)'; c.fillRect(0, 0, W, H);
      ctaText55(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(250,220,200,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero55(c, 60 + cd + t, { z: lerp(1.04, 1.0, seg(t, 0, d - 0.8)), cy: 1250 }); }
      else hero55(c, 0, { z: 1.0, cy: 1250 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.34 * k})`; c.fillRect(0, 0, W, H);
      ctaText55(c, k);
      flashW(c, 0.2 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts55(c, 1, 0); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero55(c, 3.0, { z: 1.12, cx: 560, cy: 1330 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.9)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS55(c, 1);
      textS(c, '40 ANS', 270, 1, '700 150px Lora', 150, '#f6c453', 24);
      textGlow(c, '… pour une seule phrase', W / 2, 395, 'italic 500 60px Lora', '#fff6e0', 1, '#000', 22);
      textGlow(c, 'Les portes de la Terre sainte', W / 2, 480, '700 54px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.88)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'إنا هاهنا قاعدون', 1690, 1, 90);
      textGlow(c, 'sourate Al-Ma\'ida, versets 20 à 26', W / 2, 1790, 'italic 500 42px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
