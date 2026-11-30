
// ---------- « Mises en situation » episode 1 scenes
const MAMA_AT = (c, T, o = {}) => push => push(o.y || MAMAP.y, () => mamaS1(c, T, NXS({ x: MAMAP.x, y: MAMAP.y, dir: -1 }, o)));
const BOTH = (c, T, b = {}, m = {}) => push => { push(BOYSOFA.y + 200, () => boySofaS1(c, T, b)); if (m !== false) MAMA_AT(c, T, m)(push); };
// the hero frame (first and last image): the boy on the sofa with his tablet, his mother by the table with the plates
const HEROS1 = { z: 1.0, cx: 790, cy: 1250 };
function heroS1(c, T, o = {}) { homeS1(c, T, NXS(HEROS1, { items: BOTH(c, T, {}, { stack: true, reach: 0.35 }) }, o)); }
function hookTextsS1(c, a) { if (a <= 0) return; quoteS1(c, 'IL A SOUFFLÉ « OUF ! »', 'À SA MÈRE…', a, 260, 72, 84, 1); seriesTagS1(c, a); }
const PATHB = (x0, y0, x1, y1, d) => { const L = Math.hypot(x1 - x0, y1 - y0), k = clamp(d / L); return { x: lerp(x0, x1, k), y: lerp(y0, y1, k), done: k >= 1 }; };

const SCENES = {
  // 1. HOOK — he breathed « Ouf! » at his mother… and the Qur'an forbids even this tiny word (Al-Isra 23)
  hook: {
    grade: 'rgba(250,220,180,0.04)',
    draw(c, t, d) {
      const tSo = at('hook', 'souffle', 0, 0.8), tOu = at('hook', 'ouf', 0, 1.3), tMe = at('hook', 'mere', 0, 2.4), tCo = at('hook', 'coran', 0, 3.4), tIn = at('hook', 'interdit', 0, 4.0), tMo = at('hook', 'mot', 0, 5.0);
      shots(c, t, [
        [0, (cc, q) => heroS1(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tCo))), shake: 0.25 * Math.exp(-Math.pow((q - tOu - 0.1) / 0.2, 2)),
          post: c2 => bigOufS1(c2, BOYSOFA.x + 60, 1080, seg(q, tOu - 0.1, tOu + 0.3) * (1 - seg(q, tCo - 0.6, tCo - 0.3)), t) })],
        [tCo - 0.3, (cc, q) => homeS1(cc, t, { z: lerp(2.1, 2.2, ease(seg(q, 0, d - tCo))), cx: 1150, cy: 1230, dim: 0.35, items: MAMA_AT(cc, t, { stack: true, reach: 0.35, lean: 0.06 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTextsS1(c, 1 - ramp(t, tCo - 0.5, 0.25));
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.4); arabic(c, 'فلا تقل لهما أف', 250, a2, 110); seriesTagS1(c, a2);
      bigWord27(c, 'LE CORAN INTERDIT', 380, a2 * ramp(t, tIn - 0.4, 0.3), 70); bigWord27(c, 'MÊME CE PETIT MOT', 460, a2 * ramp(t, tMo - 0.6, 0.3), 70, '#f6c453'); caption(c, 'Al-Isra, verset 23', 525, a2, 28);
    },
  },
  // 2. a situation of every day; the open loop: a simple plate on his desk brought him back to her
  promise: {
    grade: 'rgba(250,220,180,0.04)',
    draw(c, t, d) {
      const tSi = at('promise', 'situation', 0, 1.0), tJo = at('promise', 'jours', 0, 2.2), tAs = at('promise', 'assiette', 0, 3.6), tBu = at('promise', 'bureau', 0, 5.0), tRe = at('promise', 'revenir', 0, 6.4);
      shots(c, t, [
        [0, (cc, q) => homeS1(cc, t, { z: lerp(0.8, 0.84, ease(seg(q, 0, tAs))), cx: 640, cy: 1220, table: 2, items: BOTH(cc, t, {}, { stack: true, reach: 0.35 }) })],
        [tAs - 0.3, (cc, q) => roomS1(cc, t, { z: lerp(2.6, 2.75, ease(seg(q, 0, d - tAs))), cx: DESK.x0 + 280, cy: 1150, plate: 1, steam: 1 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tAs - 0.4, 0.25)); quoteS1(c, 'UNE SITUATION', 'DE TOUS LES JOURS', a0, 260, 76, 80, ramp(t, tJo - 0.6, 0.3)); seriesTagS1(c, a0);
      caption(c, 'mise en situation — histoire inventée, leçon du Coran', 480, a0, 30);
      const a1 = ramp(t, tAs - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'UNE SIMPLE ASSIETTE…', 'L\'A FAIT REVENIR VERS ELLE', a1, 260, 76, 62, ramp(t, tRe - 0.6, 0.3));
    },
  },
  // 3. that evening, Yanis played on his tablet; his tired mother asked: « come and help me set the table, please »
  tablet: {
    grade: 'rgba(250,220,180,0.05)',
    draw(c, t, d) {
      const tSo = at('tablet', 'soir', 0, 0.6), tTa = at('tablet', 'tablette', 0, 3.4), tMe = at('tablet', 'mere', 0, 4.4), tFa = at('tablet', 'fatiguee', 0, 5.0), tDe = at('tablet', 'demanda', 0, 6.6), tYa = at('tablet', 'yanis', 1, 7.4),
        tAi = at('tablet', 'aider', 0, 8.4), tTb = at('tablet', 'table', 1, 9.6), tPl = at('tablet', 'plait', 0, 10.4);
      shots(c, t, [
        [0, (cc, q) => homeS1(cc, t, { z: lerp(2.0, 2.1, ease(seg(q, 0, tMe))), cx: 470, cy: 1200, items: BOTH(cc, t, {}, false) })],
        [tMe - 0.3, (cc, q) => homeS1(cc, t, { z: lerp(1.7, 1.75, ease(seg(q, 0, tDe - tMe))), cx: 1500, cy: 1220, counterStack: false, items: push => push(1590, () => mamaS1(cc, t, { x: 1560, y: 1590, dir: 1, armUp: 0.35 * ramp(q, tFa - tMe - 0.3, 0.5), lean: 0.05, stack: false })) })],
        [tDe - 0.3, (cc, q) => homeS1(cc, t, { z: lerp(1.05, 1.0, ease(seg(q, 0, d - tDe))), cx: 790, cy: 1250, counterStack: false, items: BOTH(cc, t, {}, { stack: true, reach: 0.35 + 0.25 * ramp(q, tAi - tDe - 0.4, 0.4) }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tMe - 0.4, 0.25)); quoteS1(c, 'CE SOIR-LÀ,', 'COMME TOUS LES SOIRS…', a1, 260, 80, 76, ramp(t, tSo + 0.4, 0.3));
      const a2 = ramp(t, tMe - 0.3, 0.25) * (1 - ramp(t, tDe - 0.4, 0.25)); quoteS1(c, 'SA MÈRE,', 'FATIGUÉE PAR SA JOURNÉE', a2, 260, 80, 70, ramp(t, tFa - 0.5, 0.3));
      const a3 = ramp(t, tDe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, '« VIENS M\'AIDER À METTRE LA TABLE,', 'S\'IL TE PLAÎT »', a3 * ramp(t, tAi - 0.6, 0.3), 260, 50, 84, ramp(t, tPl - 0.6, 0.3));
    },
  },
  // 4. without even looking up: « Ouf! You're getting on my nerves, leave me alone! » — he went to his room… and slammed the door
  ouf: {
    grade: 'rgba(250,210,180,0.05)',
    draw(c, t, d) {
      const tYe = at('ouf', 'yeux', 0, 1.4), tSf = at('ouf', 'souffla', 0, 2.8), tOu = at('ouf', 'ouf', 0, 3.4), tSa = at('ouf', 'saoules', 0, 4.4), tLa = at('ouf', 'laissemoi', 0, 5.0), tPa = at('ouf', 'partit', 0, 6.2), tCh = at('ouf', 'chambre', 0, 7.2), tCl = at('ouf', 'claqua', 0, 8.0), tPo = at('ouf', 'porte', 0, 8.6);
      shots(c, t, [
        [0, (cc, q) => homeS1(cc, t, { z: lerp(2.2, 2.35, ease(seg(q, 0, tPa))), cx: 520, cy: 1180, shake: 0.3 * Math.exp(-Math.pow((q - tOu - 0.1) / 0.2, 2)), items: BOTH(cc, t, { reach: 0 }, false),
          post: c2 => bigOufS1(c2, BOYSOFA.x + 120, 1110, seg(q, tOu - 0.1, tOu + 0.3) * (1 - seg(q, tSa - 0.7, tSa - 0.45)), t) })],
        [tPa - 0.3, (cc, q) => { const dist = q * 260, p = PATHB(420, 1590, -200, 1560, dist); homeS1(cc, t, { z: 1.0, cx: lerp(420, 260, seg(q, 0, tCl - tPa)), cy: 1230, door: ramp(q, tCh - tPa - 0.3, 0.4),
          items: push => { push(p.y, () => boyS1(cc, t, { x: p.x, y: p.y, dir: -1, walk: stepOf(dist, hS1(p.y)) })); MAMA_AT(cc, t, { stack: true, reach: 0.35 })(push); } }); }],
        [tCl - 0.3, (cc, q) => { const k = q + tCl - 0.3, sl = seg(k, tCl - 0.1, tCl + 0.15); homeS1(cc, t, { z: 1.9, cx: DOORX1 + 125, cy: 1150, door: 1 - sl, shake: 0.5 * Math.exp(-Math.pow((k - tCl - 0.2) / 0.15, 2)),
          post: c2 => bamS1(c2, DOORX1 + 250, 1100, seg(k, tCl + 0.12, tCl + 0.6) * (1 - seg(k, tCl + 0.6, tCl + 1.0))) }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tOu - 0.4, 0.25)); quoteS1(c, 'SANS MÊME LEVER', 'LES YEUX DE L\'ÉCRAN…', a1, 260, 76, 76, ramp(t, tYe - 0.5, 0.3));
      const a2 = ramp(t, tSa - 0.4, 0.25) * (1 - ramp(t, tPa - 0.4, 0.25)); quoteS1(c, '« TU ME SAOULES,', 'LAISSE-MOI ! »', a2, 260, 80, 92, ramp(t, tLa - 0.4, 0.3));
      const a3 = ramp(t, tPa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'IL PARTIT DANS SA CHAMBRE…', 'ET CLAQUA LA PORTE', a3, 260, 62, 80, ramp(t, tCl - 0.4, 0.3));
    },
  },
  // 5. in the kitchen, his mother said nothing; she had cooked all afternoon for him; she gently set down the plates… and her eyes filled with tears
  mother: {
    grade: 'rgba(210,215,240,0.05)',
    draw(c, t, d) {
      const tCu = at('mother', 'cuisine', 0, 1.0), tRi = at('mother', 'rien', 0, 2.4), tCs = at('mother', 'cuisine', 1, 3.6), tAp = at('mother', 'apresmidi', 0, 4.6), tPo = at('mother', 'posa', 0, 6.0), tAs = at('mother', 'assiettes', 0, 7.2), tYe = at('mother', 'yeux', 0, 8.0), tLa = at('mother', 'larmes', 0, 9.0);
      const n = q => Math.min(4, Math.floor(seg(q, 0.3, 2.6) * 4.99));
      shots(c, t, [
        [0, (cc, q) => homeS1(cc, t, { z: lerp(0.82, 0.86, ease(seg(q, 0, tAp))), cx: 640, cy: 1220, dim: 0.35, items: MAMA_AT(cc, t, { stack: true, reach: 0.35 }) })],
        [tAp - 0.3, (cc, q) => homeS1(cc, t, { z: lerp(1.7, 1.75, ease(seg(q, 0, tPo - tAp))), cx: 1760, cy: 1150, dim: 0.3, counterStack: false })],
        [tPo - 0.3, (cc, q) => homeS1(cc, t, { z: lerp(1.9, 2.0, ease(seg(q, 0, tYe - tPo))), cx: 1090, cy: 1260, dim: 0.35, table: n(q), items: MAMA_AT(cc, t, { stack: n(q) < 4, reach: 0.35 + 0.3 * Math.sin(Math.PI * ((seg(q, 0.3, 2.6) * 4.99) % 1)) }) })],
        [tYe - 0.3, (cc, q) => homeS1(cc, t, { z: lerp(2.5, 2.65, ease(seg(q, 0, d - tYe))), cx: 1140, cy: 1170, dim: 0.55, table: 4, items: MAMA_AT(cc, t, { lean: 0.12 * ramp(q, 0.2, 0.8), armUp: 0.42 * ramp(q, 0.6, 0.8) }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAp - 0.4, 0.25)); quoteS1(c, 'SA MÈRE', 'NE DIT RIEN', a1, 260, 80, 92, ramp(t, tRi - 0.5, 0.3));
      const a2 = ramp(t, tAp - 0.3, 0.25) * (1 - ramp(t, tPo - 0.4, 0.25)); quoteS1(c, 'ELLE AVAIT CUISINÉ', 'TOUT L\'APRÈS-MIDI POUR LUI', a2, 260, 76, 64, ramp(t, tAp - 0.2, 0.3));
      const a3 = ramp(t, tYe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'ET SES YEUX', 'SE REMPLIRENT DE LARMES', a3, 260, 80, 70, ramp(t, tLa - 0.6, 0.3));
    },
  },
  // 6. a little later, the door opened without a sound; she set down on his desk a hot plate, his favourite dish; then she left, without a single reproach
  plate: {
    grade: 'rgba(240,215,190,0.05)',
    draw(c, t, d) {
      const tTa = at('plate', 'tard', 0, 1.0), tPo = at('plate', 'porte', 0, 1.8), tBr = at('plate', 'bruit', 0, 2.8), tDe = at('plate', 'deposa', 0, 3.6), tBu = at('plate', 'bureau', 0, 4.4), tAs = at('plate', 'assiette', 0, 5.2), tPf = at('plate', 'prefere', 0, 6.6),
        tRp = at('plate', 'repartit', 0, 7.6), tRe = at('plate', 'reproche', 0, 9.4);
      const BOYBED = { x: 150, y: 1392, h: 560, pose: 'sit', dir: 1 };
      const mWalk = q => { const d0 = Math.max(0, q - (tBr - 0.2)) * 150, p = PATHB(585, 1470, 840, 1545, d0); return { p, d0 }; };
      shots(c, t, [
        [0, (cc, q) => { const { p, d0 } = mWalk(q); roomS1(cc, t, { z: lerp(0.95, 1.0, ease(seg(q, 0, tDe))), cx: 520, cy: 1240, dim: 0.25, door: ramp(q, tPo - 0.4, 0.8), doorLight: ramp(q, tPo - 0.2, 0.8),
          items: push => { push(1520, () => boyS1(cc, t, NXS(BOYBED, { lean: 0.08 }))); if (q > tPo + 0.2) push(p.y, () => mamaS1(cc, t, { x: p.x, y: p.y, dir: 1, plate: true, reach: 0.4, walk: p.done ? undefined : stepOf(d0, hS1(p.y)) })); } }); }],
        [tDe - 0.3, (cc, q) => { const k = ramp(q, 0.4, 0.8); roomS1(cc, t, { z: lerp(1.9, 1.95, ease(seg(q, 0, tPf - tDe))), cx: 920, cy: 1220, dim: 0.2, door: 1, doorLight: 1, plate: k >= 1 ? 1 : 0,
          items: push => push(1545, () => mamaS1(cc, t, { x: 840, y: 1545, dir: 1, plate: k < 1, reach: lerp(0.4, 0.75, k) })) }); }],
        [tPf - 0.5, (cc, q) => roomS1(cc, t, { z: lerp(2.9, 3.0, ease(seg(q, 0, tRp - tPf))), cx: DESK.x0 + 300, cy: 1160, plate: 1, steam: 1, door: 1, doorLight: 1 })],
        [tRp - 0.3, (cc, q) => roomS1(cc, t, { z: lerp(1.0, 0.98, ease(seg(q, 0, d - tRp))), cx: 520, cy: 1240, dim: 0.25, plate: 1, door: 1 - ramp(q, 0.6, 1.6), doorLight: 1 - ramp(q, 0.6, 1.6),
          items: push => push(1520, () => boyS1(cc, t, NXS(BOYBED, { lean: 0.08 }))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tDe - 0.4, 0.25)); quoteS1(c, 'UN PEU PLUS TARD,', 'LA PORTE S\'OUVRIT SANS BRUIT', a1, 260, 76, 60, ramp(t, tPo - 0.4, 0.3));
      const a2 = ramp(t, tDe - 0.3, 0.25) * (1 - ramp(t, tRp - 0.4, 0.25)); quoteS1(c, 'UNE ASSIETTE CHAUDE,', 'SON PLAT PRÉFÉRÉ', a2 * ramp(t, tAs - 0.6, 0.3), 260, 72, 84, ramp(t, tPf - 0.6, 0.3));
      const a3 = ramp(t, tRp - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'PUIS ELLE REPARTIT,', 'SANS UN SEUL REPROCHE', a3, 260, 76, 72, ramp(t, tRe - 0.8, 0.3));
    },
  },
  // 7. he remembered the verse: « Do not say to them: Ouf! Do not repel them, and speak to them a noble word » (Al-Isra 23); if even « Ouf » is forbidden… what he had said was far worse
  verse: {
    grade: 'rgba(250,225,185,0.06)',
    draw(c, t, d) {
      const tRg = at('verse', 'regarda', 0, 0.8), tSo = at('verse', 'souvint', 0, 2.8), tMq = at('verse', 'mosquee', 0, 4.6), tOu = at('verse', 'ouf', 0, 5.8), tBr = at('verse', 'brusque', 0, 7.0), tPa = at('verse', 'paroles', 0, 8.4),
        tSi = at('verse', 'si', 0, 10.6), tIn = at('verse', 'interdit', 0, 12.0), tPi = at('verse', 'pire', 0, 14.2);
      const BOYBED = { x: 150, y: 1392, h: 560, pose: 'sit', dir: 1 };
      shots(c, t, [
        [0, (cc, q) => roomS1(cc, t, { z: lerp(1.5, 1.6, ease(seg(q, 0, tSo))), cx: 360, cy: 1200, dim: 0.2, plate: 1, items: push => push(1520, () => boyS1(cc, t, NXS(BOYBED, { lean: 0.08 + 0.06 * ramp(q, tRg, 0.6) }))) })],
        [tSo - 0.3, (cc, q) => roomS1(cc, t, { z: lerp(2.6, 2.75, ease(seg(q, 0, tSi - tSo))), cx: DESK.x0 + 140, cy: 1140, plate: 1, book: ramp(q, 0.3, 0.8) })],
        [tSi - 0.3, (cc, q) => roomS1(cc, t, { z: lerp(1.9, 2.0, ease(seg(q, 0, d - tSi))), cx: 330, cy: 1170, dim: 0.35, plate: 1, items: push => push(1520, () => boyS1(cc, t, NXS(BOYBED, { lean: 0.18 }))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSo - 0.4, 0.25)); quoteS1(c, 'YANIS', 'REGARDA L\'ASSIETTE', a1, 260, 84, 76, ramp(t, tRg - 0.4, 0.3));
      const a2 = ramp(t, tSo - 0.3, 0.25) * (1 - ramp(t, tSi - 0.4, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'فلا تقل لهما أف ولا تنهرهما', 230, a2, 84); arabic(c, 'وقل لهما قولا كريما', 330, a2 * ramp(t, tPa - 0.6, 0.3), 76);
      bigWord27(c, '« NE LEUR DIS PAS : OUF !', 440, a2 * ramp(t, tOu - 0.6, 0.3), 58, '#f6c453'); bigWord27(c, 'NE LES BRUSQUE PAS »', 515, a2 * ramp(t, tBr - 0.5, 0.3), 58); caption(c, 'Al-Isra, verset 23', 580, a2, 28);
      const a3 = ramp(t, tSi - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, 'SI MÊME « OUF » EST INTERDIT…', 'CE QU\'IL AVAIT DIT ÉTAIT PIRE', a3, 260, 58, 62, ramp(t, tPi - 1.0, 0.3));
    },
  },
  // 8. he got up, went to the kitchen and kissed his mother's hand: « Sorry, mum. I should never have spoken to you like that. You do everything for me. »
  sorry: {
    grade: 'rgba(250,220,185,0.06)',
    draw(c, t, d) {
      const tLe = at('sorry', 'leva', 0, 0.6), tCu = at('sorry', 'cuisine', 0, 1.8), tEm = at('sorry', 'embrassa', 0, 2.8), tMa = at('sorry', 'main', 0, 3.6), tPa = at('sorry', 'pardon', 0, 4.8), tMm = at('sorry', 'maman', 0, 5.4), tJa = at('sorry', 'jamais', 0, 6.4), tTo = at('sorry', 'tout', 0, 8.6);
      const BOYX = 870, BOYY = 1622;
      shots(c, t, [
        [0, (cc, q) => { const st = q > tLe - 0.1, dist = Math.max(0, q - tLe) * 220, p = PATHB(170, 1530, 520, 1480, dist);
          roomS1(cc, t, { z: 1.0, cx: 440, cy: 1240, plate: 1, items: push => push(st ? p.y : 1520, () => st ? boyS1(cc, t, { x: p.x, y: p.y, dir: 1, walk: stepOf(dist, hS1(p.y)) }) : boyS1(cc, t, { x: 150, y: 1392, h: 560, pose: 'sit', dir: 1 })) }); }],
        [tCu - 0.3, (cc, q) => { const dist = q * 260, p = PATHB(-200, 1570, BOYX, BOYY, dist); homeS1(cc, t, { z: lerp(0.9, 1.0, ease(seg(q, 0, tEm - tCu))), cx: lerp(420, 760, seg(q, 0, tEm - tCu + 0.3)), cy: 1240, table: 4, counterStack: false,
          items: push => { push(p.y, () => boyS1(cc, t, { x: p.x, y: p.y, dir: 1, walk: p.done ? undefined : stepOf(dist, hS1(p.y)) })); MAMA_AT(cc, t, { lean: 0.08 })(push); } }); }],
        [tEm - 0.3, (cc, q) => { const k = ramp(q, 0.2, 0.8); homeS1(cc, t, { z: lerp(2.2, 2.3, ease(seg(q, 0, d - tEm))), cx: 1060, cy: 1250, table: 4, counterStack: false,
          items: push => { push(BOYY, () => boyS1(cc, t, { x: BOYX + 40 * k, y: BOYY, dir: 1, reach: 0.55 * k, lean: 0.3 * k * (1 - 0.6 * ramp(q, tPa - tEm, 0.6)) })); MAMA_AT(cc, t, { lean: 0.08 * (1 - k), reach: 0.4 * k })(push); } }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tEm - 0.4, 0.25)); quoteS1(c, 'IL SE LEVA', 'ET ALLA DANS LA CUISINE', a1, 260, 84, 72, ramp(t, tCu - 0.5, 0.3));
      const a2 = ramp(t, tEm - 0.3, 0.25) * (1 - ramp(t, tPa - 0.4, 0.25)); quoteS1(c, 'IL EMBRASSA', 'LA MAIN DE SA MÈRE', a2, 260, 84, 76, ramp(t, tMa - 0.5, 0.3));
      const a3 = ramp(t, tPa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, '« PARDON, MAMAN.', 'TU FAIS TOUT POUR MOI »', a3, 260, 84, 72, ramp(t, tTo - 0.6, 0.3));
      caption(c, 'je n\'aurais jamais dû te parler comme ça', 480, a3 * ramp(t, tJa - 0.3, 0.3), 34);
    },
  },
  // 9. PEAK — she smiled through her tears and held him very tight: « I've already forgiven you, my heart. Come on, come and eat. »
  hug: {
    grade: 'rgba(255,225,185,0.07)',
    draw(c, t, d) {
      const tSo = at('hug', 'sourit', 0, 0.6), tSe = at('hug', 'serra', 0, 2.4), tPa = at('hug', 'pardonne', 0, 4.6), tCo = at('hug', 'coeur', 0, 5.6), tMg = at('hug', 'manger', 0, 7.0);
      shots(c, t, [
        [0, (cc, q) => homeS1(cc, t, { z: lerp(2.0, 2.15, ease(seg(q, 0, tPa))), cx: 990, cy: 1240, table: 4, counterStack: false, items: push => push(1620, () => hugS1(cc, t, 1010, 1615, ramp(q, tSe - 0.5, 0.8), { glow: ramp(q, tSe, 1) })) })],
        [tPa - 0.3, (cc, q) => homeS1(cc, t, { z: lerp(0.95, 0.9, ease(seg(q, 0, d - tPa))), cx: 760, cy: 1240, table: 4, feast: q > tMg - tPa, counterStack: false, items: push => push(1620, () => hugS1(cc, t, 1010, 1615, 1, { glow: 1 })) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPa - 0.4, 0.25)); quoteS1(c, 'ELLE SOURIT', 'ET LE SERRA TRÈS FORT', a1, 260, 84, 76, ramp(t, tSe - 0.4, 0.3));
      const a2 = ramp(t, tPa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS1(c, '« JE T\'AI DÉJÀ PARDONNÉ,', 'MON CŒUR »', a2, 260, 64, 100, ramp(t, tCo - 0.5, 0.3));
    },
  },
  // 10. the question to the viewer; the Qur'an teaches what to say for one's parents: « My Lord, have mercy on them as they raised me when I was small » (Al-Isra 24)
  question: {
    grade: 'rgba(255,225,185,0.07)',
    draw(c, t, d) {
      const tTo = at('question', 'toi', 0, 0.4), tRe = at('question', 'remercie', 0, 1.6), tDe = at('question', 'derniere', 0, 3.0), tCo = at('question', 'coran', 0, 4.4), tSe = at('question', 'seigneur', 0, 8.0), tMi = at('question', 'misericorde', 0, 9.0), tPe = at('question', 'petit', 0, 11.0);
      shots(c, t, [
        [0, (cc, q) => homeS1(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, tCo))), cx: 980, cy: 1240, table: 4, feast: true, counterStack: false, dim: 0.15, items: push => push(1620, () => hugS1(cc, t, 1010, 1615, 1, { glow: 0.6 })) })],
        [tCo - 0.3, (cc, q) => homeS1(cc, t, { z: lerp(1.9, 2.0, ease(seg(q, 0, d - tCo))), cx: 1050, cy: 1230, table: 4, feast: true, counterStack: false,
          items: push => { push(1622, () => boyS1(cc, t, { x: 930, y: 1622, dir: 1, dua: q > tSe - tCo - 0.6 })); MAMA_AT(cc, t, { reach: 0.2 })(push); },
          post: c2 => { const k = ramp(q, tMi - tCo - 0.4, 0.8); c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 1040, 1150, 520, '#ffe0a0', 0.25 * k); c2.restore(); sparkle(c2, t, 1040, 620, 8, 200, SEEDS1 + 40, 0.5 * k); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShade(c, a1 * 1.4); bigWord27(c, 'ET TOI, QUAND AS-TU', 280, a1, 72); bigWord27(c, 'REMERCIÉ TA MÈRE', 380, a1 * ramp(t, tRe - 0.5, 0.3), 76, '#f6c453');
      bigWord27(c, 'POUR LA DERNIÈRE FOIS ?', 470, a1 * ramp(t, tDe - 0.4, 0.3), 62, '#f6c453'); caption(c, 'ta réponse en commentaire', 550, a1 * ramp(t, tDe, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); arabic(c, 'رب ارحمهما كما ربياني صغيرا', 240, a2 * ramp(t, tSe - 0.6, 0.3), 84);
      bigWord27(c, 'CE QUE LE CORAN NOUS APPREND À DIRE :', 380, a2 * (1 - ramp(t, tSe - 0.5, 0.25)), 44, '#f6c453');
      bigWord27(c, '« SEIGNEUR, FAIS-LEUR MISÉRICORDE,', 365, a2 * ramp(t, tMi - 0.6, 0.3), 46); bigWord27(c, 'COMME ILS M\'ONT ÉLEVÉ TOUT PETIT »', 445, a2 * ramp(t, tPe - 0.9, 0.3), 50, '#f6c453'); caption(c, 'Al-Isra, verset 24', 510, a2 * ramp(t, tMi - 0.6, 0.3), 28);
    },
  },
  // 11. the lesson: asked who most deserves our kindness, the Prophet ﷺ answered « your mother » three times (Bukhari 5971); an « Ouf » costs nothing… a « sorry » can mend everything
  lesson: {
    grade: 'rgba(255,220,180,0.07)',
    draw(c, t, d) {
      const tDm = at('lesson', 'demanda', 0, 1.0), tMe = at('lesson', 'merite', 0, 2.0), tPr = at('lesson', 'prophete', 0, 4.0), tRp = at('lesson', 'repondit', 0, 6.6), tMr = at('lesson', 'mere', 0, 7.6), tTr = at('lesson', 'trois', 0, 8.4),
        tOu = at('lesson', 'ouf', 0, 9.6), tCt = at('lesson', 'coute', 0, 10.4), tPd = at('lesson', 'pardon', 0, 12.0), tRr = at('lesson', 'reparer', 0, 13.4);
      shots(c, t, [
        [0, (cc, q) => homeS1(cc, t, { z: lerp(1.6, 1.7, ease(seg(q, 0, tOu))), cx: 1080, cy: 1260, table: 4, feast: true, counterStack: false, dim: 0.2, items: MAMA_AT(cc, t, { reach: 0.2 }) })],
        [tOu - 0.3, (cc, q) => homeS1(cc, t, { z: lerp(1.0, 0.92, ease(seg(q, 0, d - tOu))), cx: 800, cy: 1250, table: 4, feast: true, counterStack: false, items: push => push(1620, () => hugS1(cc, t, 1010, 1615, 1, { glow: 0.8 })) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tOu - 0.4, 0.25)); topShade(c, a1 * 1.5);
      bigWord27(c, 'QUI MÉRITE LE PLUS NOTRE BONTÉ ?', 270, a1, 50); caption(c, 'le Prophète, paix et bénédictions sur lui, répondit — Bukhari 5971', 330, a1 * ramp(t, tPr - 0.3, 0.3), 28);
      ['« TA MÈRE »', '« TA MÈRE »', '« TA MÈRE »'].forEach((w, i) => bigWord27(c, w, 420 + i * 78, a1 * ramp(t, tMr - 0.4 + i * 0.45, 0.25), 64, '#f6c453'));
      textGlow(c, 'puis « ton père »', W / 2, 650, 'italic 500 34px Lora', '#fbe7c6', a1 * ramp(t, tTr + 0.4, 0.3) * 0.9, '#000', 10);
      const a2 = ramp(t, tOu - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5);
      bigWord27(c, 'UN « OUF » NE COÛTE RIEN…', 280, a2, 66); bigWord27(c, 'UN « PARDON »', 390, a2 * ramp(t, tPd - 0.4, 0.3), 92, '#f6c453'); bigWord27(c, 'PEUT TOUT RÉPARER', 490, a2 * ramp(t, tRr - 0.6, 0.3), 76, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(250,220,180,0.04)',
    draw(c, t, d) {
      heroS1(c, 60 + t, { z: lerp(1.08, 1.03, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaTextS1(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(250,220,180,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) heroS1(c, 60 + t + 7, { z: lerp(1.03, 1.0, seg(t, 0, d - 0.8)) }); else heroS1(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaTextS1(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTextsS1(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      homeS1(c, 3, { z: 1.4, cx: 1040, cy: 1260, table: 4, counterStack: false, items: push => push(1620, () => hugS1(c, 3, 1010, 1615, 1, { glow: 1 })) });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS1(c, 1);
      textS(c, 'IL A DIT « OUF » À SA MÈRE…', 250, 1, '700 64px Lora', 64, '#fff6e0', 24);
      textGlow(c, 'LE CORAN L\'INTERDIT', W / 2, 372, '700 88px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et ce qui l\'a fait revenir', W / 2, 470, 'italic 500 48px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'فلا تقل لهما أف', 1660, 1, 110);
      textGlow(c, 'Al-Isra, verset 23', W / 2, 1790, 'italic 500 50px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
