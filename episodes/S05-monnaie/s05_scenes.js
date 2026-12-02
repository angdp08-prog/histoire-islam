
// ---------- « Mises en situation » episode 5 scenes
const PATH5 = (x0, y0, x1, y1, d) => { const L = Math.hypot(x1 - x0, y1 - y0), k = clamp(d / L); return { x: lerp(x0, x1, k), y: lerp(y0, y1, k), done: k >= 1 }; };
const kidStep5 = (dist, y) => stepOf(dist, hS1(y) * 0.95 * 0.82); // children are scaled 0.82 by figure()
const MAMH = { x: 360, y: 1600 }, LIH = { x: 700, y: 1615 }; // at home: Mamie and Lina
const VENDP = { x: 560, y: 1395 }, LIC = { x: 830, y: 1640 }; // in the bakery: the assistant behind the counter, Lina at its end
const vendAt = (c, T, o = {}) => push => push(VENDP.y, () => vendS5(c, T, NXS(VENDP, { dir: 1 }, o)));
// Lina at the counter (+ the assistant), for the medium shots in the shop
const atCounter5 = (c, T, v = {}, l = {}, extra) => push => { vendAt(c, T, v)(push); push(LIC.y, () => linaS5(c, T, NXS(LIC, { dir: -1 }, l))); if (extra) extra(push); };

const SCENES = {
  // 1. HOOK — the baker's assistant gave her ten euros too much… and nobody would ever have known
  hook: {
    grade: 'rgba(250,215,180,0.04)',
    draw(c, t, d) {
      const tDi = at('hook', 'dix', 0, 2.0), tTr = at('hook', 'trop', 0, 2.8), tPe = at('hook', 'personne', 0, 3.6), tJa = at('hook', 'jamais', 0, 4.4);
      shots(c, t, [
        [0, (cc, q) => heroS5(cc, t, { z: lerp(1.3, 1.38, ease(seg(q, 0, tPe))), l: { billGlow: 0.6 + 0.4 * Math.sin(q * 3) } })],
        [tPe - 0.3, (cc, q) => handCloseS5(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, d - tPe))), glowK: 0.6 + 0.4 * ramp(q, 0.3, 0.8) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTextsS5(c, 1 - ramp(t, tPe - 0.5, 0.25));
      const a2 = ramp(t, tPe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET PERSONNE', 'NE L\'AURAIT JAMAIS SU', a2, 260, 92, 84, ramp(t, tJa - 0.5, 0.3)); seriesTagS5(c, a2);
    },
  },
  // 2. a situation of every day; the open loop: this red note squeezed in her hand… wait to find out who was really waiting for it
  promise: {
    grade: 'rgba(250,215,180,0.04)',
    draw(c, t, d) {
      const tJo = at('promise', 'jours', 0, 2.3), tBi = at('promise', 'billet', 0, 3.4), tAt = at('promise', 'attends', 0, 6.2), tAe = at('promise', 'attendait', 0, 7.8);
      shots(c, t, [
        [0, (cc, q) => bakeryS5(cc, t, { z: lerp(0.86, 0.9, ease(seg(q, 0, tBi))), cx: 600, cy: 1230, queue: 1, items: vendAt(cc, t, { reach: 0.3 + 0.3 * Math.abs(Math.sin(q * 2)) }) })],
        [tBi - 0.3, (cc, q) => handCloseS5(cc, t, { z: lerp(1.05, 1.16, ease(seg(q, 0, d - tBi))), close: 1, glowK: 0.4 + 0.6 * ramp(q, tAt - tBi, 0.8) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tBi - 0.4, 0.25)); quoteS4(c, 'UNE SITUATION', 'DE TOUS LES JOURS', a0, 260, 76, 80, ramp(t, tJo - 0.6, 0.3)); seriesTagS5(c, a0);
      caption(c, 'mise en situation — histoire inventée, leçon du Coran', 480, a0, 30);
      const a1 = ramp(t, tBi - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'CE BILLET ROUGE…', 'ATTENDS DE SAVOIR QUI L\'ATTENDAIT', a1, 260, 76, 56, ramp(t, tAt - 0.4, 0.3));
    },
  },
  // 3. one evening, Mamie handed Lina a five-euro note: « A baguette, sweetheart. And bring me back the change. » Lina took the note and dashed to the bakery
  errand: {
    grade: 'rgba(250,215,180,0.05)',
    draw(c, t, d) {
      const tMa = at('errand', 'mamie', 0, 0.9), tCi = at('errand', 'cinq', 0, 2.6), tBa = at('errand', 'baguette', 0, 4.4), tMo = at('errand', 'monnaie', 0, 7.0), tPr = at('errand', 'prit', 0, 8.0), tFi = at('errand', 'fila', 0, 9.0), tBo = at('errand', 'boulangerie', 0, 9.8), tCo = at('errand', 'coin', 0, 10.8);
      shots(c, t, [
        [0, (cc, q) => { const g = ramp(q, tCi - 0.6, 0.7), tk = ramp(q, tPr - 0.3, 0.5); homeS4(cc, t, { z: lerp(1.3, 1.38, ease(seg(q, 0, tFi))), cx: 540, cy: 1300, sofra: false, bag: false,
          items: push => { push(MAMH.y, () => mamieS5(cc, t, NXS(MAMH, { dir: 1, reach: 0.6 * g * (1 - 0.5 * tk), bill: g > 0.2 && tk < 0.5 }))); push(LIH.y, () => linaS5(cc, t, NXS(LIH, { dir: -1, reach: 0.55 * tk, bill: tk >= 0.5 ? 5 : 0, billRot: 0.3 }))); } }); }],
        [tFi - 0.3, (cc, q) => { const dist = Math.max(0, q - 0.2) * 260, p = PATH5(LIH.x, LIH.y, -260, 1575, dist); homeS4(cc, t, { z: lerp(0.92, 0.96, seg(q, 0, 2)), cx: 280, cy: 1280, sofra: false, bag: false, door: ramp(q, 0.4, 0.6),
          items: push => { push(MAMH.y, () => mamieS5(cc, t, NXS(MAMH, { dir: -1, armUp: 0.35 * ramp(q, 0.6, 0.5) }))); push(p.y, () => linaS5(cc, t, { x: p.x, y: p.y, dir: -1, walk: kidStep5(dist, p.y), bill: 5, billRot: 0.3 })); } }); }],
        [tBo - 0.2, (cc, q) => { const dist = q * 300, p = PATH5(-220, 1640, 800, 1640, dist); streetS5(cc, t, { z: 0.95, cx: 460, cy: 1250, night: 0.3,
          items: push => push(p.y, () => linaS5(cc, t, { x: p.x, y: p.y, dir: 1, walk: p.done ? undefined : kidStep5(dist, p.y), bill: 5, billRot: -0.3 })) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tBa - 0.5, 0.25)); quoteS4(c, 'UN SOIR, MAMIE TENDIT', 'UN BILLET DE 5 € À LINA', a1, 260, 74, 70, ramp(t, tCi - 0.6, 0.3));
      const a2 = ramp(t, tBa - 0.4, 0.25) * (1 - ramp(t, tFi - 0.5, 0.25)); quoteS4(c, '« UNE BAGUETTE, MA CHÉRIE.', 'ET TU ME RAPPORTES LA MONNAIE »', a2, 260, 66, 54, ramp(t, tMo - 1.2, 0.3));
      const a3 = ramp(t, tFi - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'LINA FILA', 'À LA BOULANGERIE DU COIN', a3, 260, 88, 70, ramp(t, tBo - 0.4, 0.3));
    },
  },
  // 4. a queue, a young assistant serving alone, overwhelmed; Lina paid with her five; the assistant handed her the baguette, then the change, without counting: 3.80… and a ten-euro note
  shop: {
    grade: 'rgba(250,215,180,0.05)',
    draw(c, t, d) {
      const tQu = at('shop', 'queue', 0, 1.2), tVe = at('shop', 'vendeuse', 0, 2.8), tDe = at('shop', 'debordee', 0, 4.4), tPa = at('shop', 'paya', 0, 5.6), tCi = at('shop', 'cinq', 0, 7.0), tTe = at('shop', 'tendit', 0, 9.0), tBa = at('shop', 'baguette', 0, 10.0),
        tMo = at('shop', 'monnaie', 0, 11.0), tCp = at('shop', 'compter', 0, 12.0), tTr = at('shop', 'trois', 0, 12.8), tBi = at('shop', 'billet', 0, 15.0), tDi = at('shop', 'dix', 0, 15.8);
      shots(c, t, [
        [0, (cc, q) => bakeryS5(cc, t, { z: lerp(0.9, 0.96, ease(seg(q, 0, tPa))), cx: 680, cy: 1230, items: push => {
          vendAt(cc, t, { reach: 0.65 * Math.abs(Math.sin(q * 2.4)), lean: 0.05 * Math.sin(q * 2.4), bread: Math.sin(q * 2.4) > 0.4 })(push);
          push(1645, () => custAS5(cc, t, { x: 830, y: 1645, dir: -1, armUp: 0.4 })); push(1690, () => custBS5(cc, t, { x: 990, y: 1690, dir: -1 }));
          push(1640, () => linaS5(cc, t, { x: 1150, y: 1640, dir: -1, bill: 5, billRot: 0.3 })); } })],
        [tPa - 0.3, (cc, q) => { const k = ramp(q, 0.2, 0.6); bakeryS5(cc, t, { z: lerp(1.5, 1.56, ease(seg(q, 0, tTe - tPa))), cx: 700, cy: 1200, till: '1,20',
          items: atCounter5(cc, t, { reach: 0.7 * ramp(q, tCi - tPa, 0.5) }, { armUp: 0.7 * k, bill: k > 0.2 && q < tCi - tPa + 0.5 ? 5 : 0, billRot: 0.2 }) }); }],
        [tTe - 0.3, (cc, q) => { const tb = tMo - tTe, bread = q < tb + 0.2, gotB = q > tb - 0.4; bakeryS5(cc, t, { z: lerp(1.56, 1.62, ease(seg(q, 0, tTr - tTe))), cx: 700, cy: 1200, till: '3,80',
          items: atCounter5(cc, t, { reach: 0.72, bread: q < tb - 0.4, bill: q > tb + 0.1 }, { armUp: 0.7 * ramp(q, tb - 0.2, 0.4), bread: gotB }) }); }],
        [tTr - 0.3, (cc, q) => handCloseS5(cc, t, { bg: 'shop', z: lerp(1.0, 1.08, ease(seg(q, 0, d - tTr))), glowK: ramp(q, tDi - tTr - 0.3, 0.4) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, tQu - 0.6, 0.25) * (1 - ramp(t, tPa - 0.5, 0.25)); quoteS4(c, 'IL Y AVAIT LA QUEUE…', 'UNE VENDEUSE SEULE, DÉBORDÉE', a1, 260, 80, 62, ramp(t, tVe - 0.5, 0.3));
      const a2 = ramp(t, tPa - 0.3, 0.25) * (1 - ramp(t, tTe - 0.5, 0.25)); quoteS4(c, 'LINA PAYA', 'AVEC SON BILLET DE 5 €', a2, 260, 88, 72, ramp(t, tCi - 0.6, 0.3));
      const a3 = ramp(t, tTe - 0.3, 0.25) * (1 - ramp(t, tTr - 0.5, 0.25)); quoteS4(c, 'LA BAGUETTE, PUIS LA MONNAIE…', 'SANS COMPTER', a3, 260, 62, 92, ramp(t, tCp - 0.5, 0.3));
      const a4 = ramp(t, tTr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '3,80 €…', 'ET UN BILLET DE 10 !', a4, 260, 96, 92, ramp(t, tBi - 0.5, 0.3));
    },
  },
  // 5. on the pavement, Lina opened her hand: ten euros too much! Right next door, in the window, the glitter notebook she dreamt of. « Nobody will know », she told herself
  street: {
    grade: 'rgba(250,210,190,0.05)',
    draw(c, t, d) {
      const tOu = at('street', 'ouvrit', 0, 1.4), tDi = at('street', 'dix', 0, 2.8), tJu = at('street', 'juste', 0, 4.4), tVi = at('street', 'vitrine', 0, 5.6), tCa = at('street', 'carnet', 0, 6.4), tRe = at('street', 'revait', 0, 8.4), tPe = at('street', 'personne', 0, 9.4), tSa = at('street', 'saura', 0, 10.3);
      shots(c, t, [
        [0, (cc, q) => heroS5(cc, t, { z: lerp(1.25, 1.32, ease(seg(q, 0, tDi))), l: { reach: 0.25 + 0.25 * ramp(q, tOu - 0.3, 0.5), billGlow: ramp(q, tOu, 0.6) } })],
        [tDi - 0.3, (cc, q) => handCloseS5(cc, t, { z: lerp(1.05, 1.12, ease(seg(q, 0, tJu - tDi))), glowK: 1, shake: 0.03 })],
        [tJu - 0.3, (cc, q) => streetS5(cc, t, NXS(HERO5, { z: 1.1, cx: lerp(1150, 1560, ease(seg(q, 0.2, tCa - tJu))), cy: 1290,
          items: push => push(LIHERO.y, () => linaS5(cc, t, NXS(LIHERO, { dir: 1, bread: 1, reach: 0.2, bill: 10, billRot: -0.15 }))) }))],
        [tCa - 0.3, (cc, q) => vitrineS5(cc, t, { z: lerp(1.0, 1.12, ease(seg(q, 0, tPe - tCa))), cy: 1150, tag: ramp(q, tRe - tCa, 0.6) })],
        [tPe - 0.3, (cc, q) => streetS5(cc, t, NXS(HERO5, { z: lerp(1.75, 1.85, ease(seg(q, 0, d - tPe))), cx: 1200, cy: 1430,
          items: push => push(LIHERO.y, () => linaS5(cc, t, NXS(LIHERO, { dir: 1, bread: 1, reach: 0.15, bill: 10, billRot: -0.15, billGlow: 0.5 }))) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tDi - 0.4, 0.25)); quoteS4(c, 'SUR LE TROTTOIR,', 'LINA OUVRIT LA MAIN', a1, 260, 84, 76, ramp(t, tOu - 0.5, 0.3));
      const a2 = ramp(t, tDi - 0.3, 0.2) * (1 - ramp(t, tJu - 0.4, 0.25)); topShadeS4(c, a2); bigWord27(c, '10 € DE TROP !', 320, a2, 110, '#f6c453');
      const a3 = ramp(t, tJu - 0.3, 0.25) * (1 - ramp(t, tPe - 0.4, 0.25)); quoteS4(c, 'LE CARNET À PAILLETTES', 'DONT ELLE RÊVAIT…', a3, 260, 70, 84, ramp(t, tCa - 0.3, 0.3));
      const a4 = ramp(t, tPe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« PERSONNE', 'NE LE SAURA… »', a4, 260, 96, 92, ramp(t, tSa - 0.5, 0.3));
    },
  },
  // 6. but something held her back; Mamie often repeated a saying of the Prophet ﷺ: « Leave what makes you doubt, for what does not make you doubt » (At-Tirmidhi 2518)
  doubt: {
    grade: 'rgba(210,210,245,0.05)',
    draw(c, t, d) {
      const tRe = at('doubt', 'retenait', 0, 1.6), tMa = at('doubt', 'mamie', 0, 2.6), tPr = at('doubt', 'prophete', 0, 5.6), tLa = at('doubt', 'laisse', 0, 9.0), tDo = at('doubt', 'douter', 0, 10.4), tPo = at('doubt', 'pour', 0, 11.0), tD2 = at('doubt', 'douter', 1, 12.6);
      shots(c, t, [
        [0, (cc, q) => handCloseS5(cc, t, { z: lerp(1.1, 1.16, ease(seg(q, 0, tMa))), close: ramp(q, 0.4, 0.9), glowK: 0.5, dim: 0.3 })],
        [tMa - 0.3, (cc, q) => homeS4(cc, t, { z: lerp(1.45, 1.52, ease(seg(q, 0, tLa - tMa))), cx: 420, cy: 1240, sofra: false, bag: false, tint: 'rgba(60,80,140,0.18)', dim: 0.3,
          items: push => { push(1345, () => mamieS5(cc, t, { x: 300, y: 1340, h: 600, pose: 'sit', dir: 1, lean: 0 })); push(1620, () => linaS5(cc, t, { x: 600, y: 1620, pose: 'sit', dir: -1 })); },
          post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 450, 1250, 420, '#ffd8a0', 0.2); c2.restore(); } })],
        [tLa - 0.4, (cc, q) => { const tn = ramp(q, 1.0, 0.5); streetS5(cc, t, NXS(HERO5, { z: lerp(1.35, 1.42, ease(seg(q, 0, d - tLa))), cx: 900, cy: 1400, dim: 0.35,
          items: push => push(LIHERO.y, () => linaS5(cc, t, NXS(LIHERO, { dir: tn < 0.5 ? 1 : -1, bread: 1, lean: 0.06 }))) })); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMa - 0.4, 0.25)); quoteS4(c, 'MAIS QUELQUE CHOSE', 'LA RETENAIT…', a1, 260, 84, 92, ramp(t, tRe - 0.6, 0.3));
      const a2 = ramp(t, tMa - 0.3, 0.25) * (1 - ramp(t, tLa - 0.5, 0.25)); quoteS4(c, 'MAMIE LUI RÉPÉTAIT', 'UNE PAROLE DU PROPHÈTE', a2, 260, 80, 66, ramp(t, tPr - 0.8, 0.3));
      const a3 = ramp(t, tLa - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a3); arabic(c, 'دع ما يريبك إلى ما لا يريبك', 240, a3, 78);
      caption(c, 'le Prophète, paix et bénédictions sur lui — At-Tirmidhi 2518', 330, a3, 27);
      bigWord27(c, '« LAISSE CE QUI TE FAIT DOUTER…', 430, a3, 56, '#fff6e0'); bigWord27(c, 'POUR CE QUI NE TE FAIT PAS DOUTER »', 512, a3 * ramp(t, tPo - 0.4, 0.3), 52, '#f6c453');
    },
  },
  // 7. Lina turned back, heart pounding, and pushed the door; behind the counter the assistant was counting her till again, pale: « I'm ten euros short… It's my first day. »
  back: {
    grade: 'rgba(240,215,200,0.05)',
    draw(c, t, d) {
      const tDe = at('back', 'demi', 0, 1.0), tBa = at('back', 'battant', 0, 2.4), tPo = at('back', 'poussa', 0, 3.2), tDr = at('back', 'derriere', 0, 4.4), tRe = at('back', 'recomptait', 0, 6.2), tPa = at('back', 'pale', 0, 7.8), tMq = at('back', 'manque', 0, 8.8), tDi = at('back', 'dix', 0, 9.6), tPr = at('back', 'premier', 0, 11.6);
      shots(c, t, [
        [0, (cc, q) => { const dist = Math.max(0, q - 0.5) * 240, p = PATH5(LIHERO.x, LIHERO.y, 880, 1470, dist); streetS5(cc, t, NXS(HERO5, { z: lerp(1.15, 1.2, seg(q, 0, tPo)), cx: 900, cy: 1300,
          items: push => push(p.y, () => linaS5(cc, t, { x: p.x, y: p.y, dir: -1, walk: p.done ? undefined : kidStep5(dist, p.y), bread: 1 })) })); }],
        [tPo - 0.3, (cc, q) => { const dist = Math.max(0, q - 0.5) * 250, p = PATH5(1080, 1250, 900, 1640, dist); bakeryS5(cc, t, { z: lerp(0.92, 0.98, ease(seg(q, 0, tDr - tPo))), cx: 640, cy: 1230, door: ramp(q, 0, 0.4) * (1 - ramp(q, 1.6, 0.5)), coins: 1, till: '----',
          items: push => { push(VENDP.y, () => vendS5(cc, t, { x: 430, y: VENDP.y, dir: 1, reach: 0.4, lean: 0.12 })); if (q > 0.45) push(p.y, () => linaS5(cc, t, { x: p.x, y: p.y, dir: -1, walk: p.done ? undefined : kidStep5(dist, p.y), bread: 1 })); } }); }],
        [tDr - 0.3, (cc, q) => bakeryS5(cc, t, { z: lerp(1.7, 1.78, ease(seg(q, 0, tMq - tDr))), cx: 380, cy: 1180, coins: 1, till: '----',
          items: push => push(VENDP.y, () => vendS5(cc, t, { x: 430, y: VENDP.y, dir: 1, reach: 0.25 + 0.2 * Math.abs(Math.sin(q * 5)), lean: 0.14 })) })],
        [tMq - 0.3, (cc, q) => bakeryS5(cc, t, { z: lerp(1.55, 1.62, ease(seg(q, 0, d - tMq))), cx: 560, cy: 1200, coins: 1, till: '----', tint: 'rgba(60,70,120,0.12)',
          items: push => { push(VENDP.y, () => vendS5(cc, t, { x: 430, y: VENDP.y, dir: 1, lean: -0.04, armUp: 0.3 })); push(LIC.y, () => linaS5(cc, t, NXS(LIC, { dir: -1, bread: 1, lean: 0.03 }))); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tDr - 0.4, 0.25)); quoteS4(c, 'LINA FIT DEMI-TOUR', 'ET POUSSA LA PORTE', a1, 260, 84, 84, ramp(t, tPo - 0.5, 0.3));
      const a2 = ramp(t, tDr - 0.3, 0.25) * (1 - ramp(t, tMq - 0.5, 0.25)); quoteS4(c, 'LA VENDEUSE RECOMPTAIT', 'SA CAISSE, TOUTE PÂLE', a2, 260, 76, 80, ramp(t, tPa - 0.6, 0.3));
      const a3 = ramp(t, tMq - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« IL ME MANQUE 10 €…', 'C\'EST MON PREMIER JOUR »', a3, 260, 84, 76, ramp(t, tPr - 0.6, 0.3));
      caption(c, 'voilà qui l\'attendait', 480, a3 * ramp(t, tPr + 0.6, 0.4), 34);
    },
  },
  // 8. PEAK — Lina put the note on the counter: « You gave me too much. It's yours. » The assistant joined her hands: « You just saved my day. Thank you! »
  peak: {
    grade: 'rgba(255,222,185,0.06)',
    draw(c, t, d) {
      const tPs = at('peak', 'posa', 0, 0.6), tCo = at('peak', 'comptoir', 0, 2.2), tVo = at('peak', 'vous', 0, 3.0), tTr = at('peak', 'trop', 0, 4.6), tAv = at('peak', 'vous', 1, 5.4), tJo = at('peak', 'joignit', 0, 7.2), tSa = at('peak', 'sauver', 0, 9.4), tMe = at('peak', 'merci', 0, 11.0);
      shots(c, t, [
        [0, (cc, q) => counterCloseS5(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, tVo))), slide: seg(q, 0.2, tCo + 0.2), glowK: 0.5 })],
        [tVo - 0.3, (cc, q) => bakeryS5(cc, t, { z: lerp(1.6, 1.68, ease(seg(q, 0, tJo - tVo))), cx: 700, cy: 1190, billTop: 1, billGlow: 0.6, till: '----', dim: 0.1,
          items: atCounter5(cc, t, { lean: 0.04, reach: 0.3 * ramp(q, tAv - tVo, 0.6) }, { armUp: 0.5, lean: 0.02 }) })],
        [tJo - 0.3, (cc, q) => { const k = ramp(q, 0.1, 0.6); bakeryS5(cc, t, { z: lerp(1.5, 1.56, ease(seg(q, 0, tMe - tJo))), cx: 690, cy: 1200, billTop: 1, billGlow: 0.3, till: '----',
          items: atCounter5(cc, t, { dua: k > 0.3, lean: -0.05 * k }, { lean: 0.02 }), post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 690, 1100, 420, '#ffd8a0', 0.22 * k); c2.restore(); } }); }],
        [tMe - 0.3, (cc, q) => bakeryS5(cc, t, { z: lerp(1.15, 1.08, ease(seg(q, 0, d - tMe))), cx: 640, cy: 1260, billTop: 1, billGlow: 0.6, till: '----',
          items: atCounter5(cc, t, { dua: true, lean: -0.04 }, { armUp: 0.2 }), post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 690, 1150, 600, '#ffd8a0', 0.25); c2.restore(); sparkle(c2, t, 690, 1000, 10, 260, SEEDS5 + 40, 0.6); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tVo - 0.4, 0.25)); quoteS4(c, 'LINA POSA LE BILLET', 'SUR LE COMPTOIR', a1, 260, 84, 84, ramp(t, tCo - 0.6, 0.3));
      const a2 = ramp(t, tVo - 0.3, 0.25) * (1 - ramp(t, tJo - 0.4, 0.25)); quoteS4(c, '« VOUS M\'EN AVEZ RENDU TROP.', 'IL EST À VOUS. »', a2, 260, 62, 96, ramp(t, tAv - 0.5, 0.3));
      const a3 = ramp(t, tJo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« TU VIENS DE SAUVER', 'MA JOURNÉE. MERCI ! »', a3, 260, 84, 84, ramp(t, tMe - 0.6, 0.3));
    },
  },
  // 9. at home, Lina put the baguette down and told everything; Mamie held her close: « The notebook, you'd have forgotten it in a month. But what you did tonight, Allah does not forget. »
  home: {
    grade: 'rgba(255,222,185,0.06)',
    draw(c, t, d) {
      const tMs = at('home', 'maison', 0, 0.6), tPo = at('home', 'posa', 0, 1.8), tRa = at('home', 'raconta', 0, 3.4), tSe = at('home', 'serra', 0, 4.8), tCa = at('home', 'carnet', 0, 6.4), tOu = at('home', 'oublie', 0, 8.4), tMa = at('home', 'mais', 1, 9.8), tAl = at('home', 'allah', 0, 12.6), tOb = at('home', 'oublie', 1, 13.4);
      const BREAD = (cc, k) => push => push(1562, () => { if (k > 0) baguetteS5(cc, TABLEX - 40, 1372, 0.9, 1.45); });
      shots(c, t, [
        [0, (cc, q) => { const dist = q * 320, p = PATH5(-150, 1600, 800, 1680, dist), put = q > Math.max(tPo, 950 / 320) + 0.3; homeS4(cc, t, { z: lerp(0.95, 1.0, ease(seg(q, 0, tSe))), cx: 380, cy: 1280, sofra: false, bag: false, door: 1 - ramp(q, 2.4, 0.6),
          items: push => { BREAD(cc, put)(push); push(MAMH.y, () => mamieS5(cc, t, NXS(MAMH, { dir: 1, armUp: 0.3 * ramp(q, tRa - 0.5, 0.5) }))); push(p.y, () => linaS5(cc, t, { x: p.x, y: p.y, dir: p.done ? (q > tRa ? -1 : 1) : 1, walk: p.done ? undefined : kidStep5(dist, p.y), bread: !put, reach: p.done && !put ? 0.6 : 0 })); } }); }],
        [tSe - 0.3, (cc, q) => homeS4(cc, t, { z: lerp(1.45, 1.52, ease(seg(q, 0, tMa - tSe))), cx: 480, cy: 1240, sofra: false, bag: false, items: push => { BREAD(cc, 1)(push); push(1610, () => hugS5(cc, t, 500, 1610, ramp(q, 0, 0.8), { glow: ramp(q, 0.3, 1) })); } })],
        [tMa - 0.3, (cc, q) => homeS4(cc, t, { z: lerp(1.2, 1.12, ease(seg(q, 0, d - tMa))), cx: 520, cy: 1290, sofra: false, bag: false, items: push => { BREAD(cc, 1)(push); push(1610, () => hugS5(cc, t, 500, 1610, 1, { glow: 0.6 + 0.4 * ramp(q, tAl - tMa, 0.8) })); },
          post: c2 => sparkle(c2, t, 520, 1000, 8, 240, SEEDS5 + 50, 0.5 * ramp(q, tAl - tMa, 0.8)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSe - 0.4, 0.25)); quoteS4(c, 'À LA MAISON,', 'LINA RACONTA TOUT', a1, 260, 84, 84, ramp(t, tRa - 0.6, 0.3));
      const a2 = ramp(t, tSe - 0.3, 0.25) * (1 - ramp(t, tMa - 0.4, 0.25)); quoteS4(c, '« LE CARNET, TU L\'AURAIS', 'OUBLIÉ DANS UN MOIS »', a2, 260, 76, 80, ramp(t, tOu - 0.6, 0.3));
      const a3 = ramp(t, tMa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« MAIS CE QUE TU AS FAIT CE SOIR,', 'ALLAH NE L\'OUBLIE PAS »', a3, 260, 58, 80, ramp(t, tAl - 0.6, 0.3));
    },
  },
  // 10. the question to the viewer, then the Qur'an: « Do not consume one another's wealth unjustly » (Al-Baqara 188)
  question: {
    grade: 'rgba(255,222,190,0.06)',
    draw(c, t, d) {
      const tRe = at('question', 'rendait', 0, 1.4), tMo = at('question', 'monnaie', 0, 2.6), tDi = at('question', 'dirais', 0, 3.6), tCh = at('question', 'chose', 0, 4.4), tCo = at('question', 'coran', 0, 5.6), tDe = at('question', 'devorez', 0, 6.8), tIl = at('question', 'illicitement', 0, 8.4), tBi = at('question', 'biens', 0, 9.4);
      shots(c, t, [
        [0, (cc, q) => handCloseS5(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tCo))), glowK: 0.7, dim: 0.55 })],
        [tCo - 0.3, (cc, q) => { const dist = q * 120, p = PATH5(380, 1680, 1400, 1680, dist); streetS5(cc, t, { z: lerp(1.12, 1.16, ease(seg(q, 0, d - tCo))), cx: 760, cy: 1300, night: 0.85, dim: 0.15,
          items: push => push(p.y, () => linaS5(cc, t, { x: p.x, y: p.y, dir: 1, walk: kidStep5(dist, p.y), bread: 1 })),
          post: c2 => { const k = ramp(q, tDe - tCo - 0.3, 0.8); c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, p.x, 1400, 520, '#ffe0a0', 0.2 * k); c2.restore(); sparkle(c2, t, p.x, 1200, 8, 220, SEEDS5 + 60, 0.5 * k); } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShadeS4(c, a1); bigWord27(c, 'ET TOI, SI ON TE RENDAIT', 280, a1, 66); bigWord27(c, 'TROP DE MONNAIE…', 370, a1 * ramp(t, tMo - 0.6, 0.3), 76, '#f6c453');
      bigWord27(c, 'TU DIRAIS QUELQUE CHOSE ?', 460, a1 * ramp(t, tDi - 0.4, 0.3), 64, '#f6c453'); caption(c, 'ta réponse en commentaire', 540, a1 * ramp(t, tCh, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2); arabic(c, 'ولا تأكلوا أموالكم بينكم بالباطل', 240, a2, 76);
      bigWord27(c, '« NE DÉVOREZ PAS MUTUELLEMENT', 360, a2 * ramp(t, tDe - 0.5, 0.3), 52); bigWord27(c, 'ET ILLICITEMENT VOS BIENS »', 440, a2 * ramp(t, tIl - 0.5, 0.3), 58, '#f6c453'); caption(c, 'Al-Baqara, verset 188', 510, a2, 28);
    },
  },
  // 11. the lesson: what isn't yours will never make you happy; ten euros isn't much… but your honesty is priceless
  lesson: {
    grade: 'rgba(255,220,180,0.07)',
    draw(c, t, d) {
      const tHe = at('lesson', 'heureux', 0, 2.6), tDi = at('lesson', 'dix', 0, 3.4), tGr = at('lesson', 'grand', 0, 4.8), tHo = at('lesson', 'honnetete', 0, 6.2), tPr = at('lesson', 'prix', 0, 7.6);
      shots(c, t, [
        [0, (cc, q) => vitrineS5(cc, t, { z: lerp(1.1, 1.18, ease(seg(q, 0, tDi))), cy: 1150, dim: 0.6, glowK: 0.4 })],
        [tDi - 0.3, (cc, q) => homeS4(cc, t, { z: lerp(1.25, 1.12, ease(seg(q, 0, d - tDi))), cx: 520, cy: 1290, sofra: false, bag: false, items: push => { push(1562, () => baguetteS5(cc, TABLEX - 40, 1372, 0.9, 1.45)); push(1610, () => hugS5(cc, t, 500, 1610, 1, { glow: 0.5 + 0.5 * ramp(q, tHo - tDi - 0.4, 0.8) })); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tDi - 0.4, 0.25)); topShadeS4(c, a1);
      bigWord27(c, 'CE QUI N\'EST PAS À TOI', 290, a1, 72); bigWord27(c, 'NE TE RENDRA JAMAIS', 390, a1 * ramp(t, tHe - 1.2, 0.3), 70, '#f6c453'); bigWord27(c, 'HEUREUX', 480, a1 * ramp(t, tHe - 0.4, 0.3), 80, '#f6c453');
      const a2 = ramp(t, tDi - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2);
      bigWord27(c, '10 €, CE N\'EST PAS GRAND-CHOSE…', 280, a2, 58); bigWord27(c, 'MAIS TON HONNÊTETÉ', 380, a2 * ramp(t, tHo - 0.6, 0.3), 76, '#f6c453'); bigWord27(c, 'N\'A PAS DE PRIX', 470, a2 * ramp(t, tPr - 0.6, 0.3), 80, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(250,215,180,0.04)',
    draw(c, t, d) {
      heroS5(c, 60 + t, { z: lerp(1.42, 1.36, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaTextS1(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(250,215,180,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) heroS5(c, 60 + t + 7, { z: lerp(1.36, 1.3, seg(t, 0, d - 0.8)) }); else heroS5(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaTextS1(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTextsS5(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      bakeryS5(c, 3, { z: 1.45, cx: 690, cy: 1215, billTop: 1, billGlow: 1, till: '----', items: atCounter5(c, 3, { dua: true, lean: -0.04 }, { armUp: 0.2 }),
        post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 690, 1150, 600, '#ffd8a0', 0.25); c2.restore(); } });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS5(c, 1);
      textS(c, 'ON LUI A RENDU 10 € DE TROP…', 250, 1, '700 60px Lora', 60, '#fff6e0', 24);
      textGlow(c, 'PERSONNE NE L\'AURAIT SU', W / 2, 372, '700 78px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et pourtant, elle a fait demi-tour', W / 2, 470, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'ولا تأكلوا أموالكم بينكم بالباطل', 1660, 1, 84);
      textGlow(c, 'Al-Baqara, verset 188', W / 2, 1790, 'italic 500 50px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
