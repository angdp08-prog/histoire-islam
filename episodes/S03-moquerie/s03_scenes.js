
// ---------- « Mises en situation » episode 3 scenes
const kidHand3 = b => { const [hx, hy] = handOf(b); return [b.x + (hx - b.x) * 0.82, b.y + (hy - b.y) * 0.82]; }; // handOf() for a child (figure scales children by 0.82)
function baguetteS3(c, x, y, s, a = -1.0) { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.translate(0, -38); c.fillStyle = '#d89a48'; c.beginPath(); c.roundRect(-12, -90, 24, 150, 12); c.fill();
  c.fillStyle = '#f2ead8'; c.fillRect(-14, 10, 28, 56); c.strokeStyle = '#f4d090'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(-7, -76 + k * 26); c.lineTo(7, -82 + k * 26); c.stroke(); } c.restore(); } // the baguette in its paper sleeve
const SO2 = { x: 260, y: 1700 }, IL2 = { x: 530, y: 1712 }, KA2 = { x: 860, y: 1640 }, KB2 = { x: 1010, y: 1600 }; // the next morning
const STS = { x: 820, y: 1620 }, STN = { x: 990, y: 1650 }, STI = { x: 430, y: 1700 }; // in the street: Sofiane, Nour, Ilyès
const ilWalk = (x, x0, y) => stepOf(Math.abs(x - x0), hS1(y) * 0.98 * 0.82); // walk cycle from the distance (children are scaled 0.82 by figure)
const soWalk = (x, x0, y) => stepOf(Math.abs(x - x0), hS1(y) * 0.98 * 0.82);
function streetKids3(c, T, o = {}) { return push => {
  if (o.so !== false) push(STS.y, () => { const b = sofianeS3(c, T, NXS(STS, { dir: -1, reach: 0.35 }, o.so)); const [hx, hy] = kidHand3(b); baguetteS3(c, hx - 4, hy - 2, b.h / 600, -0.3); });
  if (o.no !== false) push(STN.y, () => nourS3(c, T, NXS(STN, { dir: -1 }, o.no)));
  if (o.il !== false) push((o.il && o.il.y) || STI.y, () => ilyesS3(c, T, NXS(STI, { dir: 1 }, o.il))); }; }
function yard2(c, T, o = {}) { return push => { // the next morning in the yard: Sofiane by the bench, the friends, Ilyès
  if (o.so !== false) push(SO2.y, () => sofianeS3(c, T, NXS(SO2, { dir: 1, lean: 0.1 }, o.so)));
  if (o.il !== false) push((o.il && o.il.y) || IL2.y, () => ilyesS3(c, T, NXS(IL2, { dir: -1 }, o.il)));
  if (o.ka !== false) push(KA2.y, () => { const b = kidAS3(c, T, NXS(KA2, { dir: -1 }, o.ka)); if (o.ha) haS3(c, ...headS3(b), o.ha, T, 1, 32); });
  if (o.kb !== false) push(KB2.y, () => kidBS3(c, T, NXS(KB2, { dir: -1 }, o.kb))); }; }
const warm3 = (c2, k, x, y, r, col = '#ffd8a0') => { if (k <= 0) return; c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, x, y, r, col, 0.22 * k); c2.restore(); };
const TAPE3 = (() => { const p = PSO(), x = p.x - p.dir * 6 * p.s; return [x + p.dir * 38 * p.s, p.y - 22 * p.s]; })(); // the tape on Sofiane's front shoe (close-up world)

const SCENES = {
  // 1. HOOK — the whole class laughed at his taped sneakers… and nobody knew why he wore them (Al-Hujurat 11)
  hook: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      const tPe = at('hook', 'personne', 0, 4.1), tPo = at('hook', 'pourquoi', 0, 5.4), tPt = at('hook', 'portait', 0, 6.4);
      shots(c, t, [
        [0, (cc, q) => heroS3(cc, t, { z: lerp(1.25, 1.32, ease(seg(q, 0, tPe))), shake: 0.12 * Math.exp(-Math.pow((q - 1.5) / 0.25, 2)) })],
        [tPe - 0.5, (cc, q) => shoeCloseS3(cc, t, { z: lerp(1.3, 1.45, ease(seg(q, 0, d - tPe))), cx: 520, cy: 1110, pairs: [PSO()], dim: 0.15 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTextsS3(c, 1 - ramp(t, tPe - 0.7, 0.25));
      const a2 = ramp(t, tPe - 0.5, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.4); seriesTagS3(c, a2);
      bigWord27(c, 'ET PERSONNE NE SAVAIT', 250, a2, 74); bigWord27(c, 'POURQUOI IL LES PORTAIT', 345, a2 * ramp(t, tPo - 0.4, 0.3), 70, '#f6c453');
      arabic(c, 'لا يسخر قوم من قوم', 470, a2 * ramp(t, tPt - 0.2, 0.4), 84); caption(c, 'Al-Hujurat, verset 11', 545, a2 * ramp(t, tPt - 0.2, 0.4), 28);
    },
  },
  // 2. a situation of every day; the open loop: this grey tape on his sneaker… wait to find out why it is there
  promise: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      const tJo = at('promise', 'jours', 0, 2.3), tSc = at('promise', 'scotch', 0, 3.5), tAt = at('promise', 'attends', 0, 5.6), tPo = at('promise', 'pourquoi', 0, 6.8);
      shots(c, t, [
        [0, (cc, q) => yardS3(cc, t, { z: lerp(0.9, 0.94, ease(seg(q, 0, tSc))), cx: 600, cy: 1260, items: groupS3(cc, t, { laugh: 0.7, ha: 0.7 }) })],
        [tSc - 0.3, (cc, q) => shoeCloseS3(cc, t, { z: lerp(1.6, 1.8, ease(seg(q, 0, d - tSc))), cx: TAPE3[0] + 40, cy: TAPE3[1] - 60, pairs: [PSO()],
          post: c2 => { const k = ramp(q, tAt - tSc - 0.3, 0.5); c2.strokeStyle = `rgba(255,240,200,${0.85 * k})`; c2.lineWidth = 5; c2.setLineDash([16, 12]); c2.beginPath(); c2.arc(TAPE3[0], TAPE3[1], 110 + 5 * Math.sin(t * 4), 0, 6.283); c2.stroke(); c2.setLineDash([]); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tSc - 0.4, 0.25)); quoteS1(c, 'UNE SITUATION', 'DE TOUS LES JOURS', a0, 260, 76, 80, ramp(t, tJo - 0.6, 0.3)); seriesTagS3(c, a0);
      caption(c, 'mise en situation — histoire inventée, leçon du Coran', 480, a0, 30);
      const a1 = ramp(t, tSc - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'CE SCOTCH GRIS…', 'ATTENDS DE SAVOIR POURQUOI IL EST LÀ', a1, 260, 84, 46, ramp(t, tAt - 0.4, 0.3));
    },
  },
  // 3. Monday morning in the school yard; Ilyès proudly shows his new sneakers to his friends; Sofiane, the new boy, walks past, his school bag on his back
  yard: {
    grade: 'rgba(250,228,195,0.05)',
    draw(c, t, d) {
      const tMo = at('yard', 'montrait', 0, 3.6), tNe = at('yard', 'neuves', 0, 5.6), tSo = at('yard', 'sofiane', 0, 7.5), tNo = at('yard', 'nouveau', 0, 8.5), tPa = at('yard', 'passa', 0, 10.0), tCa = at('yard', 'cartable', 0, 11.6);
      const show = (cc, q, k) => push => { // Ilyès shows his shoes; the friends lean in; when Sofiane passes they turn to him
        const tn = turnDir(k, tPa - 0.2, 1, -1, 0.5);
        push(POS3.kb.y, () => kidBS3(cc, t, NXS(POS3.kb, { dir: tn, lean: 0.08 * (1 - ramp(k, tPa - 0.2, 0.5)) })));
        push(POS3.ka.y, () => kidAS3(cc, t, NXS(POS3.ka, { dir: -1, lean: 0.1 * (1 - ramp(k, tPa - 0.2, 0.5)) })));
        push(POS3.il.y, () => ilyesS3(cc, t, NXS(POS3.il, { dir: -1, lean: -0.04, reach: 0.25 * (1 - ramp(k, tPa, 0.5)) }))); };
      const sx = k => lerp(-260, POS3.so.x, seg(k, tSo - 0.3, tCa + 0.6)), sW = k => { const u = seg(k, tSo - 0.3, tCa + 0.6); return u > 0 && u < 1 ? soWalk(sx(k), -260, POS3.so.y) : undefined; };
      shots(c, t, [
        [0, (cc, q) => yardS3(cc, t, { z: lerp(0.8, 0.88, ease(seg(q, 0, tMo))), cx: 560, cy: 1150, items: show(cc, q, q) })],
        [tMo - 0.3, (cc, q) => shoeCloseS3(cc, t, { z: lerp(1.25, 1.35, ease(seg(q, 0, tSo - tMo))), cx: 560, cy: 1120, pairs: [PIL({ x: 420, y: 1300 }), PSO({ x: 820, y: 1220, s: 2.6, sh: SH_KA, leg: KIDA3.inner })], glow: 0.3 })],
        [tSo - 0.3, (cc, q) => { const k = q + tSo - 0.3; yardS3(cc, t, { z: lerp(1.12, 1.18, ease(seg(k, tSo, d))), cx: 580, cy: 1450,
          items: push => { show(cc, k, k)(push); push(POS3.so.y, () => sofianeS3(cc, t, NXS(POS3.so, { x: sx(k), dir: 1, walk: sW(k), lean: 0.04 }))); } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMo - 0.4, 0.25)); quoteS1(c, 'LUNDI MATIN,', 'DANS LA COUR DE L\'ÉCOLE', a1, 260, 84, 70, ramp(t, 1.4, 0.3));
      const a2 = ramp(t, tMo - 0.3, 0.25) * (1 - ramp(t, tSo - 0.4, 0.25)); quoteS1(c, 'ILYÈS MONTRAIT FIÈREMENT', 'SES BASKETS NEUVES', a2, 260, 64, 84, ramp(t, tNe - 0.6, 0.3));
      const a3 = ramp(t, tSo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'SOFIANE,', 'LE NOUVEAU DE LA CLASSE', a3, 260, 92, 70, ramp(t, tNo - 0.5, 0.3));
    },
  },
  // 4. Ilyès burst out laughing: « Hey, look at his sneakers! They're held together with tape! » Everyone laughed. Sofiane said nothing; he lowered his head and walked away
  mock: {
    grade: 'rgba(250,220,190,0.05)',
    draw(c, t, d) {
      const tEh = at('mock', 'eh', 0, 2.1), tRg = at('mock', 'regardez', 0, 2.6), tTi = at('mock', 'tiennent', 0, 4.8), tTo = at('mock', 'tout', 0, 7.3), tRi = at('mock', 'rigola', 0, 8.3), tSo = at('mock', 'sofiane', 0, 10.0),
        tRe = at('mock', 'repondit', 0, 10.7), tBa = at('mock', 'baissa', 0, 12.2), tEl = at('mock', 'eloigna', 0, 13.4);
      const pt = k => ramp(k, tEh - 0.2, 0.4), lI = k => ramp(k, 0.3, 0.6), lAll = k => ramp(k, tTo - 0.2, 0.5) * (1 - 0.6 * ramp(k, tRe, 1.0));
      const sx = k => lerp(POS3.so.x, -360, seg(k, tEl - 0.1, d)), sDir = k => turnDir(k, tEl - 0.5, 1, -1, 0.4), sW = k => { const u = seg(k, tEl - 0.1, d); return u > 0 ? soWalk(sx(k), POS3.so.x, POS3.so.y) : undefined; };
      const grp = (cc, k, o = {}) => groupS3(cc, t, NXS({ laugh: 1, point: pt(k), il: { laugh: lI(k) }, ka: { laugh: lAll(k) }, kb: { laugh: lAll(k), armUp: 0.15 * lAll(k) }, ha: lAll(k), so: { x: sx(k), dir: sDir(k), walk: sW(k), lean: 0.04 + 0.08 * ramp(k, tBa - 0.3, 0.6) * (1 - ramp(k, tEl, 0.4)) } }, o));
      shots(c, t, [
        [0, (cc, q) => yardS3(cc, t, { z: lerp(1.5, 1.58, ease(seg(q, 0, tTo))), cx: 560, cy: 1440, items: grp(cc, q) })],
        [tTo - 0.3, (cc, q) => { const k = q + tTo - 0.3; yardS3(cc, t, { z: lerp(1.18, 1.24, ease(seg(k, tTo, tSo))), cx: 620, cy: 1470, items: grp(cc, k) }); }],
        [tSo - 0.3, (cc, q) => { const k = q + tSo - 0.3; yardS3(cc, t, { z: lerp(2.0, 2.1, ease(seg(k, tSo, tEl))), cx: 360, cy: 1400, dim: 0.3 * ramp(k, tRe, 0.8), items: grp(cc, k) }); }],
        [tEl - 0.4, (cc, q) => { const k = q + tEl - 0.4; yardS3(cc, t, { z: 1.1, cx: lerp(560, 420, ease(seg(k, tEl, d))), cy: 1430, dim: 0.3, items: grp(cc, k, { ha: false }) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tTo - 0.4, 0.25)); quoteS1(c, '« EH, REGARDEZ SES BASKETS !', 'ELLES TIENNENT AVEC DU SCOTCH ! »', a1 * ramp(t, tEh - 0.4, 0.3), 260, 62, 54, ramp(t, tTi - 0.6, 0.3));
      const a2 = ramp(t, tTo - 0.3, 0.25) * (1 - ramp(t, tSo - 0.4, 0.25)); quoteS1(c, 'TOUT LE MONDE RIGOLA', 'AUTOUR DE LUI', a2, 260, 76, 80, ramp(t, tRi, 0.3));
      const a3 = ramp(t, tSo - 0.3, 0.25) * (1 - ramp(t, tEl - 0.5, 0.25)); quoteS1(c, 'SOFIANE NE RÉPONDIT RIEN.', 'IL BAISSA LA TÊTE…', a3, 260, 64, 80, ramp(t, tBa - 0.5, 0.3));
      const a4 = ramp(t, tEl - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); bigWord27(c, 'ET S\'ÉLOIGNA.', 300, a4, 92);
    },
  },
  // 5. in the evening, on his way home, Ilyès walked past the bakery; Sofiane was there with his little sister Nour… who was wearing brand-new sneakers
  bakery: {
    grade: 'rgba(255,215,170,0.06)',
    draw(c, t, d) {
      const tSoir = at('bakery', 'soir', 0, 0.4), tBo = at('bakery', 'boulangerie', 0, 4.0), tSo = at('bakery', 'sofiane', 0, 5.9), tNo = at('bakery', 'nour', 0, 8.5), tPo = at('bakery', 'portait', 0, 9.5), tNe = at('bakery', 'neuves', 0, 11.3);
      const ix = k => lerp(-560, STI.x, ease(seg(k, 0.2, tSo + 1.0))), iW = k => { const u = seg(k, 0.2, tSo + 1.0); return u > 0 && u < 1 ? ilWalk(ix(k), -560, STI.y) : undefined; };
      shots(c, t, [
        [0, (cc, q) => streetS3(cc, t, { z: lerp(0.8, 0.86, ease(seg(q, 0, tSo))), cx: 520, cy: 1150, items: streetKids3(cc, t, { il: { x: ix(q), walk: iW(q) } }) })],
        [tSo - 0.3, (cc, q) => { const k = q + tSo - 0.3; streetS3(cc, t, { z: lerp(1.22, 1.3, ease(seg(k, tSo, tPo))), cx: 720, cy: 1430, items: streetKids3(cc, t, { il: { x: ix(k), walk: iW(k) }, no: { reach: 0.3 * ramp(k, tNo, 0.4) } }) }); }],
        [tPo - 0.3, (cc, q) => shoeCloseS3(cc, t, { bg: 'street', z: lerp(1.15, 1.25, ease(seg(q, 0, d - tPo))), cx: 640, cy: 1120, pairs: [PSO({ x: 470 }), PNO({ x: 830 })], glow: ramp(q, tNe - tPo, 0.8) * 0.6 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      if (t > 0) { const sh = 1 - seg(t, d - 0.4, d); topShade(c, 1.6 * sh); topShade(c, 0.8 * sh); }
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSo - 0.4, 0.25)); quoteS1(c, 'LE SOIR, EN RENTRANT,', 'DEVANT LA BOULANGERIE…', a1, 260, 74, 70, ramp(t, tBo - 0.6, 0.3));
      const a2 = ramp(t, tSo - 0.3, 0.25) * (1 - ramp(t, tPo - 0.4, 0.25)); quoteS1(c, 'SOFIANE ÉTAIT LÀ,', 'AVEC SA PETITE SŒUR NOUR…', a2, 260, 84, 62, ramp(t, tNo - 0.8, 0.3));
      const a3 = ramp(t, tPo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'QUI PORTAIT DES BASKETS', 'TOUTES NEUVES', a3, 260, 70, 96, ramp(t, tNe - 0.7, 0.3));
    },
  },
  // 6. PAYOFF of the promise — Nour was hopping: « Look, Ilyès! My brother gave them to me! » Sofiane shrugged: « Mum could only buy one pair. I said: for Nour. »
  reveal: {
    grade: 'rgba(255,215,170,0.06)',
    draw(c, t, d) {
      const tSa = at('reveal', 'sautillait', 0, 0.6), tRg = at('reveal', 'regarde', 0, 1.8), tFr = at('reveal', 'frere', 0, 4.1), tOf = at('reveal', 'offertes', 0, 5.4), tSo = at('reveal', 'sofiane', 0, 6.9), tHa = at('reveal', 'haussa', 0, 7.4),
        tMa = at('reveal', 'maman', 0, 9.1), tPa = at('reveal', 'paire', 0, 11.3), tDi = at('reveal', 'dit', 0, 12.4), tN2 = at('reveal', 'nour', 1, 13.5);
      const hop = k => ramp(k, 0.2, 0.4) * (1 - ramp(k, tSo - 0.6, 0.5));
      const shrug = k => 0.35 * Math.sin(Math.PI * clamp((k - tHa + 0.1) / 0.9));
      shots(c, t, [
        [0, (cc, q) => shoeCloseS3(cc, t, { bg: 'street', z: lerp(1.2, 1.3, ease(seg(q, 0, tFr))), cx: 650, cy: 1110, pairs: [PSO({ x: 470 }), PNO({ x: 830, hop: hop(q) })], glow: 0.4 })],
        [tFr - 0.3, (cc, q) => { const k = q + tFr - 0.3; streetS3(cc, t, { z: lerp(1.35, 1.42, ease(seg(k, tFr, tHa))), cx: 760, cy: 1440,
          items: streetKids3(cc, t, { no: { reach: 0.4 + 0.25 * Math.abs(Math.sin(k * 5)) * (1 - ramp(k, tSo - 0.4, 0.4)), dir: turnDir(k, tFr, -1, -1) }, so: { reach: 0.35 } }) }); }],
        [tHa - 0.3, (cc, q) => { const k = q + tHa - 0.3; streetS3(cc, t, { z: lerp(1.5, 1.58, ease(seg(k, tHa, tDi))), cx: 700, cy: 1430,
          items: streetKids3(cc, t, { so: { armUp: shrug(k), reach: shrug(k) > 0.05 ? 0 : 0.35, lean: -0.02 } }) }); }],
        [tDi - 0.3, (cc, q) => shoeCloseS3(cc, t, { bg: 'street', z: lerp(1.25, 1.38, ease(seg(q, 0, d - tDi))), cx: 650, cy: 1110, pairs: [PSO({ x: 470 }), PNO({ x: 830 })], glow: 0.5 + 0.5 * ramp(q, 0.6, 1.2),
          post: c2 => sparkle(c2, t, 650, 760, 7, 260, SEEDS3 + 60, 0.5 * ramp(q, 0.8, 1)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      if (t > 0) { const sh = 1 - seg(t, d - 0.4, d); topShade(c, 1.6 * sh); topShade(c, 0.8 * sh); }
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSo - 0.4, 0.25)); const r1 = a1 * ramp(t, tRg - 0.4, 0.3); topShade(c, r1 * 1.3); bigWord27(c, '« REGARDE, ILYÈS !', 250, r1, 84); bigWord27(c, 'C\'EST MON FRÈRE', 345, r1 * ramp(t, tFr - 0.6, 0.3), 68, '#f6c453'); bigWord27(c, 'QUI ME LES A OFFERTES ! »', 420, r1 * ramp(t, tOf - 0.6, 0.3), 58, '#f6c453');
      caption(c, 'Nour sautillait', 500, a1 * (1 - ramp(t, tRg - 0.2, 0.3)), 40);
      const a2 = ramp(t, tSo - 0.3, 0.25) * (1 - ramp(t, tDi - 0.5, 0.25)); quoteS1(c, '« MAMAN POUVAIT EN ACHETER', 'QU\'UNE PAIRE. »', a2 * ramp(t, tMa - 0.5, 0.3), 260, 62, 92, ramp(t, tPa - 0.7, 0.3));
      caption(c, 'Sofiane haussa les épaules', 470, a2 * (1 - ramp(t, tMa - 0.4, 0.3)), 40);
      const a3 = ramp(t, tDi - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.3); bigWord27(c, '« J\'AI DIT :', 270, a3, 84); bigWord27(c, 'POUR NOUR. »', 380, a3 * ramp(t, tN2 - 0.6, 0.3), 110, '#f6c453');
    },
  },
  // 7. Ilyès was speechless; he thought back to his laughter that morning, and to Sofiane's lowered head. The Prophet ﷺ said: « It is evil enough for someone to despise his Muslim brother » (Muslim 2564)
  hadith: {
    grade: 'rgba(250,215,180,0.06)',
    draw(c, t, d) {
      const tVo = at('hadith', 'voix', 0, 1.3), tRp = at('hadith', 'repensa', 0, 2.3), tTe = at('hadith', 'tete', 0, 4.9), tPr = at('hadith', 'prophete', 0, 7.0), tSu = at('hadith', 'suffit', 0, 11.1), tMa = at('hadith', 'mal', 0, 11.9),
        tMe = at('hadith', 'mepriser', 0, 13.2), tFr = at('hadith', 'frere', 0, 14.0);
      const ix = k => lerp(STI.x, 1700, seg(k, tPr + 0.2, d + 3)), iW = k => k > tPr + 0.2 ? ilWalk(ix(k), STI.x, STI.y) : undefined;
      shots(c, t, [
        [0, (cc, q) => streetS3(cc, t, { z: lerp(1.9, 2.0, ease(seg(q, 0, tRp))), cx: 470, cy: 1400, night: 0.2, dim: 0.25, items: streetKids3(cc, t, { so: false, no: false, il: { lean: 0.03 } }) })],
        [tRp - 0.3, (cc, q) => heroS3(cc, t, { z: lerp(1.25, 1.3, q / 3), memory: 1, tint: 'rgba(120,130,160,0.12)' })],
        [tTe - 0.4, (cc, q) => yardS3(cc, t, { z: lerp(2.1, 2.2, q / 3), cx: 360, cy: 1400, memory: 1, dim: 0.4, items: groupS3(cc, t, { laugh: 0.6, ha: false, so: { lean: 0.12 } }) })],
        [tPr - 0.3, (cc, q) => { const k = q + tPr - 0.3; streetS3(cc, t, { z: lerp(0.98, 0.94, ease(seg(k, tPr, d))), cx: 700, cy: 1180, night: lerp(0.25, 0.7, seg(k, tPr, d)), dim: 0.2,
          items: streetKids3(cc, t, { so: false, no: false, il: { x: ix(k), walk: iW(k), lean: 0.04 } }) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      if (t > 0) { const sh = 1 - seg(t, d - 0.4, d); topShade(c, 1.6 * sh); topShade(c, 0.8 * sh); }
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tRp - 0.4, 0.25)); bigWord27(c, 'ILYÈS RESTA', 260, a1, 92); bigWord27(c, 'SANS VOIX.', 360, a1 * ramp(t, tVo - 0.5, 0.3), 92, '#f6c453');
      const a2 = ramp(t, tRp - 0.3, 0.25) * (1 - ramp(t, tPr - 0.4, 0.25)); quoteS1(c, 'IL REPENSA À SES RIRES…', 'ET À LA TÊTE BAISSÉE DE SOFIANE', a2, 260, 70, 52, ramp(t, tTe - 0.6, 0.3));
      const a3 = ramp(t, tPr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.6);
      caption(c, 'le Prophète, paix et bénédictions sur lui, a dit :', 190, a3, 32);
      bigWord27(c, '« IL SUFFIT COMME MAL', 285, a3 * ramp(t, tSu - 0.5, 0.3), 76); bigWord27(c, 'À QUELQU\'UN DE MÉPRISER', 370, a3 * ramp(t, tMe - 0.8, 0.3), 70, '#f6c453'); bigWord27(c, 'SON FRÈRE MUSULMAN »', 450, a3 * ramp(t, tFr - 0.5, 0.3), 70, '#f6c453');
      caption(c, 'hadith authentique — Sahih Muslim 2564', 515, a3 * ramp(t, tSu - 0.5, 0.3), 28);
    },
  },
  // 8. the next day in the yard, in front of everyone, heart pounding: « Yesterday I laughed at your sneakers. That was lame. Sorry. »
  sorry: {
    grade: 'rgba(250,228,195,0.06)',
    draw(c, t, d) {
      const tCo = at('sorry', 'cour', 0, 1.8), tAl = at('sorry', 'alla', 0, 2.7), tTo = at('sorry', 'tout', 0, 4.4), tBt = at('sorry', 'battant', 0, 6.0), tHi = at('sorry', 'hier', 0, 7.0), tBa = at('sorry', 'baskets', 0, 8.9),
        tNu = at('sorry', 'nul', 0, 10.3), tPa = at('sorry', 'pardon', 0, 11.0);
      const ix = k => lerp(1250, IL2.x, ease(seg(k, tAl - 0.3, tBt + 0.2))), iW = k => { const u = seg(k, tAl - 0.3, tBt + 0.2); return u > 0 && u < 1 ? ilWalk(ix(k), 1250, IL2.y) : undefined; };
      const look = k => ramp(k, tAl, 0.8) * 0.5; // the friends watch
      const it = (cc, k) => yard2(cc, t, { il: { x: ix(k), walk: iW(k), reach: 0.55 * ramp(k, tPa - 0.3, 0.5), lean: 0.04 * ramp(k, tHi, 0.5) }, ka: { lean: -0.03 * look(k) }, kb: { lean: -0.03 * look(k) }, so: { lean: lerp(0.1, 0.05, ramp(k, tHi, 1)) } });
      shots(c, t, [
        [0, (cc, q) => yardS3(cc, t, { next: true, z: lerp(0.86, 0.92, ease(seg(q, 0, tHi))), cx: 600, cy: 1250, items: it(cc, q) })],
        [tHi - 0.3, (cc, q) => { const k = q + tHi - 0.3; yardS3(cc, t, { next: true, z: lerp(1.55, 1.62, ease(seg(k, tHi, tPa))), cx: 420, cy: 1460, items: it(cc, k) }); }],
        [tPa - 0.3, (cc, q) => { const k = q + tPa - 0.3; yardS3(cc, t, { next: true, z: lerp(1.9, 2.0, ease(seg(k, tPa, d))), cx: 400, cy: 1430, items: it(cc, k), post: c2 => warm3(c2, ramp(k, tPa, 1), 400, 1250, 420) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tHi - 0.4, 0.25)); quoteS1(c, 'LE LENDEMAIN,', 'DEVANT TOUT LE MONDE…', a1, 260, 84, 70, ramp(t, tTo - 0.6, 0.3));
      caption(c, 'le cœur battant', 470, a1 * ramp(t, tBt - 0.3, 0.3), 40);
      const a2 = ramp(t, tHi - 0.3, 0.25) * (1 - ramp(t, tPa - 0.4, 0.25)); quoteS1(c, '« HIER, J\'AI RIGOLÉ DE TES BASKETS.', 'C\'ÉTAIT NUL. »', a2, 260, 52, 96, ramp(t, tNu - 0.6, 0.3));
      const a3 = ramp(t, tPa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.3); bigWord27(c, '« PARDON. »', 320, a3, 130, '#f6c453');
    },
  },
  // 9. PEAK — a friend still sniggered; Ilyès cut him short: « Stop. He's the most generous guy I know. » Sofiane raised his head… and smiled
  peak: {
    grade: 'rgba(255,228,190,0.07)',
    draw(c, t, d) {
      const tRc = at('peak', 'ricana', 0, 0.9), tCo = at('peak', 'coupa', 0, 2.8), tAr = at('peak', 'arrete', 0, 3.7), tGa = at('peak', 'gars', 0, 5.2), tGe = at('peak', 'genereux', 0, 6.1), tSo = at('peak', 'sofiane', 0, 8.5),
        tRl = at('peak', 'releva', 0, 9.0), tSr = at('peak', 'sourit', 0, 10.6);
      const kaL = k => ramp(k, tRc - 0.3, 0.3) * (1 - ramp(k, tAr, 0.4));
      const iDir = k => k < tGa - 0.3 ? turnDir(k, tCo - 0.2, -1, 1, 0.4) : turnDir(k, tGa - 0.3, 1, -1, 0.4); // turns to the friend, then back to Sofiane
      const it = (cc, k) => yard2(cc, t, { il: { dir: iDir(k), armUp: 0.55 * ramp(k, tAr - 0.3, 0.3) * (1 - ramp(k, tGa - 0.2, 0.4)), reach: 0.65 * ramp(k, tGe - 0.2, 0.6) },
        ka: { laugh: kaL(k), lean: -0.05 * ramp(k, tAr, 0.4) }, kb: {}, ha: kaL(k), so: { lean: lerp(0.06, -0.03, ramp(k, tRl - 0.2, 0.8)) } });
      shots(c, t, [
        [0, (cc, q) => yardS3(cc, t, { next: true, z: lerp(1.12, 1.16, ease(seg(q, 0, tGa))), cx: 640, cy: 1470, items: it(cc, q) })],
        [tGe - 0.4, (cc, q) => { const k = q + tGe - 0.4; yardS3(cc, t, { next: true, z: lerp(1.6, 1.68, ease(seg(k, tGe, tSo))), cx: 420, cy: 1470, items: it(cc, k), post: c2 => warm3(c2, ramp(k, tGe, 1), 410, 1260, 420) }); }],
        [tSo - 0.3, (cc, q) => { const k = q + tSo - 0.3; yardS3(cc, t, { next: true, z: lerp(2.1, 2.2, ease(seg(k, tSo, tSr + 1))), cx: 380, cy: 1400, items: it(cc, k),
          post: c2 => { warm3(c2, 1 + ramp(k, tRl, 1), 330, 1180, 460); sparkle(c2, t, 380, 760, 8, 160, SEEDS3 + 70, 0.5 * ramp(k, tSr, 0.8)); } }); }],
        [tSr + 1.1, (cc, q) => shoeCloseS3(cc, t, { z: lerp(1.15, 1.22, q / 3), cx: 540, cy: 1110, pairs: [PIL({ x: 330, y: 1300 }), PSO({ x: 790, y: 1300 })], glow: 0.6 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAr - 0.4, 0.25)); quoteS1(c, 'UN COPAIN', 'RICANA ENCORE…', a1, 260, 84, 84, ramp(t, tRc - 0.4, 0.3));
      const a2 = ramp(t, tAr - 0.3, 0.25) * (1 - ramp(t, tSo - 0.4, 0.25)); quoteS1(c, '« ARRÊTE. C\'EST LE GARS', 'LE PLUS GÉNÉREUX QUE JE CONNAIS. »', a2, 260, 70, 50, ramp(t, tGe - 0.6, 0.3));
      const a3 = ramp(t, tSo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'SOFIANE RELEVA LA TÊTE…', 'ET SOURIT', a3, 260, 66, 110, ramp(t, tSr - 0.5, 0.3));
    },
  },
  // 10. the question to the viewer; the Qur'an's answer: « Let not a people mock another people: perhaps they are better than them » (Al-Hujurat 11)
  question: {
    grade: 'rgba(255,228,190,0.07)',
    draw(c, t, d) {
      const tMq = at('question', 'moque', 0, 1.8), tSa = at('question', 'savoir', 0, 3.7), tVi = at('question', 'vivait', 0, 4.8), tCo = at('question', 'coran', 0, 5.9), tGr = at('question', 'groupe', 0, 7.7), tAu = at('question', 'autre', 0, 9.5),
        tCe = at('question', 'ceuxci', 0, 10.8), tMe = at('question', 'meilleurs', 0, 12.3);
      shots(c, t, [
        [0, (cc, q) => heroS3(cc, t, { z: lerp(1.2, 1.26, ease(seg(q, 0, tCo))), dim: 0.35, g: { laugh: 0.6, ha: 0.5 } })],
        [tCo - 0.3, (cc, q) => shoeCloseS3(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, d - tCo))), cx: 540, cy: 1150, pairs: [PIL({ x: 330, y: 1300 }), PSO({ x: 790, y: 1300 })], glow: 0.6,
          post: c2 => sparkle(c2, t, 540, 820, 8, 240, SEEDS3 + 40, 0.4 * ramp(q, tCe - tCo - 0.4, 0.8)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShade(c, a1 * 1.4); bigWord27(c, 'ET TOI, TU T\'ES DÉJÀ', 260, a1, 70); bigWord27(c, 'MOQUÉ DE QUELQU\'UN…', 350, a1 * ramp(t, tMq - 0.5, 0.3), 70);
      bigWord27(c, 'SANS SAVOIR CE QU\'IL VIVAIT ?', 445, a1 * ramp(t, tSa - 0.4, 0.3), 56, '#f6c453'); caption(c, 'ta réponse en commentaire', 520, a1 * ramp(t, tVi + 0.3, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.6);
      arabic(c, 'لا يسخر قوم من قوم', 200, a2 * ramp(t, tGr - 0.6, 0.3), 70); arabic(c, 'عسى أن يكونوا خيرا منهم', 285, a2 * ramp(t, tCe - 0.6, 0.3), 64);
      bigWord27(c, 'LE CORAN RÉPOND :', 385, a2 * (1 - ramp(t, tGr - 0.5, 0.25)), 60, '#f6c453');
      bigWord27(c, '« QU\'UN GROUPE NE SE MOQUE PAS', 380, a2 * ramp(t, tGr - 0.6, 0.3), 46); bigWord27(c, 'D\'UN AUTRE GROUPE :', 445, a2 * ramp(t, tAu - 0.6, 0.3), 50);
      bigWord27(c, 'CEUX-CI SONT PEUT-ÊTRE MEILLEURS »', 515, a2 * ramp(t, tCe - 0.5, 0.3), 46, '#f6c453'); caption(c, 'Al-Hujurat, verset 11', 570, a2 * ramp(t, tGr - 0.6, 0.3), 28);
    },
  },
  // 11. the lesson: behind worn sneakers there is sometimes the biggest heart; before laughing at someone, ask yourself what you don't see; maybe he is better than you
  lesson: {
    grade: 'rgba(255,225,185,0.07)',
    draw(c, t, d) {
      const tAb = at('lesson', 'abimees', 0, 1.6), tGr = at('lesson', 'grand', 0, 3.8), tAv = at('lesson', 'avant', 0, 5.3), tDm = at('lesson', 'demandetoi', 0, 7.3), tVo = at('lesson', 'vois', 0, 8.9), tPe = at('lesson', 'peutetre', 0, 9.9), tMe = at('lesson', 'meilleur', 0, 11.2);
      shots(c, t, [
        [0, (cc, q) => shoeCloseS3(cc, t, { bg: 'street', z: lerp(1.2, 1.28, ease(seg(q, 0, tAv))), cx: 650, cy: 1110, pairs: [PSO({ x: 470 }), PNO({ x: 830 })], glow: 0.7 })],
        [tAv - 0.3, (cc, q) => { const k = q + tAv - 0.3; yardS3(cc, t, { next: true, z: lerp(1.0, 1.06, ease(seg(k, tAv, tPe))), cx: 600, cy: 1380,
          items: yard2(cc, t, { il: { x: 520, reach: 0.5 }, so: { lean: -0.02 }, ka: { x: 760, y: 1660 }, kb: { x: 900, y: 1630 } }), post: c2 => warm3(c2, 1, 450, 1250, 500) }); }],
        [tPe - 0.3, (cc, q) => { const k = q + tPe - 0.3; yardS3(cc, t, { next: true, z: lerp(1.7, 1.78, ease(seg(k, tPe, d))), cx: 400, cy: 1440,
          items: yard2(cc, t, { il: { x: 520, reach: 0.5 }, so: { lean: -0.02 }, ka: { x: 760, y: 1660 }, kb: { x: 900, y: 1630 } }), post: c2 => { warm3(c2, 1.5, 400, 1250, 460); sparkle(c2, t, 400, 820, 7, 160, SEEDS3 + 80, 0.45); } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAv - 0.4, 0.25)); quoteS1(c, 'DERRIÈRE DES BASKETS ABÎMÉES,', 'PARFOIS, LE PLUS GRAND CŒUR', a1, 260, 56, 62, ramp(t, tGr - 0.9, 0.3));
      const a2 = ramp(t, tAv - 0.3, 0.25) * (1 - ramp(t, tPe - 0.4, 0.25)); quoteS1(c, 'AVANT DE RIRE DE QUELQU\'UN,', 'DEMANDE-TOI CE QUE TU NE VOIS PAS', a2, 260, 62, 50, ramp(t, tDm - 0.5, 0.3));
      const a3 = ramp(t, tPe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.4); bigWord27(c, 'PEUT-ÊTRE QU\'IL EST', 270, a3, 76); bigWord27(c, 'MEILLEUR QUE TOI.', 370, a3 * ramp(t, tMe - 0.5, 0.3), 92, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      heroS3(c, 60 + t, { z: lerp(1.32, 1.28, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaTextS1(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) heroS3(c, 60 + t + 7, { z: lerp(1.28, 1.25, seg(t, 0, d - 0.8)) }); else heroS3(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaTextS1(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTextsS3(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      heroS3(c, 3, { z: 1.3, cy: 1470 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS3(c, 1);
      textS(c, 'ILS ONT RI DE SES BASKETS…', 250, 1, '700 64px Lora', 64, '#fff6e0', 24);
      textGlow(c, 'SANS SAVOIR POURQUOI', W / 2, 368, '700 78px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'le scotch gris cachait un secret', W / 2, 466, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'لا يسخر قوم من قوم', 1660, 1, 104);
      textGlow(c, 'Al-Hujurat, verset 11', W / 2, 1790, 'italic 500 50px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
