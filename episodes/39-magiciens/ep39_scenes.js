
// ---------- episode 39 scenes
const RS39 = () => ROPES39.map((p, i) => i); // rope indices
const duelItems39 = (c, T, o = {}) => push => { brothers39(c, T, o.bro || { staff: true }).forEach(it => push(it.y, it.fn));
  MAGP39.forEach((p, i) => push(p.y, () => magician39(c, i, p, T, typeof o.mag === 'function' ? o.mag(i) : (o.mag || {}))));
  if (o.ropes) ROPES39.forEach((p, i) => push(p.y, () => o.ropes(p, i)));
  if (o.extra) o.extra(push); };
const KX39 = i => KNEEL39[i]; // magicians kneeling before the dais

const SCENES = {
  // 1. HOOK — they came to defeat Moussa before a whole people… and they fell prostrate before his Lord (Ta-Ha 70)
  hook: {
    grade: 'rgba(240,210,160,0.06)',
    draw(c, t, d) {
      const tVa = at('hook', 'vaincre', 0, 1.4), tPe = at('hook', 'peuple', 0, 3.6), tTo = at('hook', 'tombes', 0, 4.8), tPr = at('hook', 'prosternes', 0, 5.4), tSe = at('hook', 'seigneur', 0, 6.4);
      shots(c, t, [
        [0, (cc, q) => hero39(cc, t, { z: lerp(1.15, 1.22, ease(seg(q, 0, tPe))), cy: lerp(1320, 1335, ease(seg(q, 0, tPe))) })],
        [tPe - 0.3, (cc, q) => hero39(cc, t, { z: lerp(0.98, 1.0, ease(seg(q, 0, tTo - tPe))), cx: 560, cy: 1220, raise: ramp(q, 0.1, 0.6) })],
        [tTo - 0.3, (cc, q) => hero39(cc, t, { z: lerp(2.0, 2.1, ease(seg(q, 0, d - tTo))), cx: 880, cy: 1430, light: 0.3 * ramp(q, tSe - tTo - 0.5, 0.8), lightX: 880, lightW: 320 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts39(c, 1 - ramp(t, tTo - 0.5, 0.25));
      const a2 = ramp(t, tTo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, '…ET ILS SONT TOMBÉS', 'PROSTERNÉS', a2, 260, 70, 104 * ramp(t, tPr - 0.5, 0.3) + 0.01); seriesTag39(c, a2);
      caption(c, 'devant le Seigneur de Moussa — Ta-Ha, verset 70', 480, a2 * ramp(t, tSe - 0.3, 0.3), 30);
    },
  },
  // 2. a story of the Qur'an, sura Ta-Ha; the open loop: what made them switch, in an instant… their own ropes
  promise: {
    grade: 'rgba(250,215,170,0.06)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.6), tSo = at('promise', 'sourate', 0, 2.8), tBa = at('promise', 'basculer', 0, 5.0), tIn = at('promise', 'instant', 0, 6.0), tCd = at('promise', 'cordes', 0, 8.6);
      const cx = 570, cy = 1590;
      shots(c, t, [
        [0, (cc, q) => arena39(cc, t, NX39(DAWN39, { z: lerp(1.0, 1.05, ease(seg(q, 0, tBa))), cy: 1230, items: duelItems39(cc, t, { mag: { armUp: 0 } }) }))],
        [tBa - 0.3, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(2.5, 2.7, ease(seg(q, 0, d - tBa))), cx: lerp(cx - 30, cx, ease(seg(q, 0, d - tBa))), cy: cy - 120, crowd: false,
          items: duelItems39(cc, t, { mag: { armUp: 0 }, ropes: p => rope39(cc, p, t, { wig: 0.8 * ramp(q, tCd - tBa - 0.3, 0.6) }) }), post: c2 => ropeAura39(c2, t, 0.6 * ramp(q, tCd - tBa - 0.2, 0.8)) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tBa - 0.4, 0.25)); topShade(c, a0 * 1.3); arabic(c, 'طه', 250, a0, 150);
      bigWord27(c, 'SOURATE TA-HA', 400, a0 * ramp(t, tSo - 0.4, 0.3), 84, '#f6c453'); caption(c, 'une histoire du Coran — versets 56 à 76', 480, a0 * ramp(t, tCo - 0.2, 0.3), 32); seriesTag39(c, a0);
      const a1 = ramp(t, tBa - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, 'CE QUI LES A FAIT BASCULER…', 'LEURS PROPRES CORDES', a1, 260, 64, 92 * ramp(t, tCd - 0.6, 0.3) + 0.01);
      caption(c, 'en un instant', 480, a1 * ramp(t, tIn - 0.2, 0.3) * (1 - ramp(t, tCd - 0.8, 0.3)), 36);
    },
  },
  // 3. Moussa had shown his signs to Pharaoh; Pharaoh: « a learned magician! » (Ash-Shu'ara 34); magicians summoned from the whole land; the meeting: the day of the festival, in the forenoon (Ta-Ha 59)
  challenge: {
    grade: 'rgba(250,215,170,0.07)',
    draw(c, t, d) {
      const tMo = at('challenge', 'moussa', 0, 0.3), tSi = at('challenge', 'signes', 0, 2.6), tP2 = at('challenge', 'pharaon', 1, 4.6), tMa = at('challenge', 'magicien', 0, 6.0), tVe = at('challenge', 'venir', 0, 7.6),
        tPa = at('challenge', 'pays', 0, 8.8), tMg = at('challenge', 'magiciens', 0, 9.8), tRe = at('challenge', 'rendezvous', 0, 11.0), tFe = at('challenge', 'fete', 0, 12.4), tMt = at('challenge', 'matinee', 0, 13.4), tPe = at('challenge', 'peuple', 0, 14.6);
      shots(c, t, [
        [0, (cc, q) => hall39(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tP2))), cx: 540, cy: 1060, people: c2 => { const mo = { x: 300, y: 1700, h: 520, dir: 1, t, light: 1, wind: 0.2, ink: 0.7, reach: 0.65 * ramp(q, tSi - 0.6, 0.5) };
          fig(c2, MUSA39, mo); const [hx, hy] = handOf(mo); whiteHand39(c2, hx, hy - 8, ramp(q, tSi - 0.3, 0.4) * (1 - ramp(q, tP2 - 0.4, 0.4)), t); } })],
        [tP2 - 0.3, (cc, q) => hall39(cc, t, { z: lerp(1.7, 1.8, ease(seg(q, 0, tVe - tP2))), cx: 700, cy: 1250, phStand: true, point: ramp(q, tMa - tP2 - 0.5, 0.4) })],
        [tVe - 0.3, (cc, q) => roadMages39(cc, t, 720 + q * 95, { k: 0.3 })],
        [tRe - 0.3, (cc, q) => arena39(cc, t, NX39(DAWN39, { sunP: lerp(0.12, 0.28, seg(q, 0, d - tRe)), sky: 'dawn', to: 'day', k: lerp(0.3, 0.8, seg(q, 0, d - tRe)), z: lerp(1.05, 0.95, ease(seg(q, 0, d - tRe))), cx: 540, cy: lerp(1200, 1230, ease(seg(q, 0, d - tRe))), crowd: { raise: 0.3 * ramp(q, tPe - tRe - 0.4, 0.6) }, items: duelItems39(cc, t, {}) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tP2 - 0.4, 0.25)); quote2(c, 'MOUSSA, PAIX SUR LUI,', 'MONTRA SES SIGNES', a1, 260, 62, 84 * ramp(t, tSi - 0.5, 0.3) + 0.01); caption(c, 'le bâton et la main blanche — Ta-Ha 56', 470, a1 * ramp(t, tSi, 0.3), 30);
      const a2 = ramp(t, tP2 - 0.3, 0.25) * (1 - ramp(t, tVe - 0.4, 0.25)); topShade(c, a2 * 1.4); arabic(c, 'إن هذا لساحر عليم', 240, a2, 92); bigWord27(c, '« C\'EST UN MAGICIEN SAVANT ! »', 370, a2 * ramp(t, tMa - 0.5, 0.3), 58, '#f6c453'); caption(c, 'Ash-Shu\'ara, verset 34', 440, a2, 28);
      const a3 = ramp(t, tVe - 0.3, 0.25) * (1 - ramp(t, tRe - 0.4, 0.25)); quote2(c, 'DE TOUT LE PAYS,', 'SES MEILLEURS MAGICIENS', a3 * ramp(t, tPa - 0.6, 0.3), 260, 76, 76 * ramp(t, tMg - 0.5, 0.3) + 0.01);
      const a4 = ramp(t, tRe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a4 * 1.4); arabic(c, 'موعدكم يوم الزينة', 240, a4, 96);
      bigWord27(c, 'LE JOUR DE LA FÊTE', 370, a4 * ramp(t, tFe - 0.5, 0.3), 78, '#f6c453'); caption(c, 'en pleine matinée, devant tout le peuple — Ta-Ha 59', 450, a4 * ramp(t, tMt - 0.3, 0.3), 30);
      dayArc39(c, lerp(0.12, 0.28, seg(t, tRe, d)), a4 * ramp(t, tMt - 0.2, 0.4));
    },
  },
  // 4. the magicians: « shall we have a reward if we are the winners? » Pharaoh: « yes, and you will then be of those brought near » (Ash-Shu'ara 41-42)
  reward: {
    grade: 'rgba(250,215,165,0.07)',
    draw(c, t, d) {
      const tDe = at('reward', 'demanderent', 0, 1.0), tRe = at('reward', 'recompense', 0, 3.0), tVa = at('reward', 'vainqueurs', 0, 5.0), tPh = at('reward', 'pharaon', 0, 6.0), tOu = at('reward', 'oui', 0, 7.2), tPr = at('reward', 'proches', 0, 9.4);
      const kneel = (c2, T, dua) => KNEEL39.forEach((p, i) => magician39(c2, i, p, T, { kneel: true, dua: dua && i % 2 === 0 }));
      shots(c, t, [
        [0, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(1.9, 2.0, ease(seg(q, 0, tPh))), cx: 480, cy: 1230, crowd: { only: p => p.y < 1300 }, phar: { dir: -1 },
          items: push => KNEEL39.forEach((p, i) => push(p.y, () => magician39(cc, i, p, t, { kneel: true, dua: q > tRe - 0.4 && i % 2 === 0 }))) }))],
        [tPh - 0.3, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(2.6, 2.7, ease(seg(q, 0, d - tPh))), cx: 450, cy: 1200, crowd: { only: p => p.y < 1300 }, phar: { dir: -1 },
          items: push => KNEEL39.forEach((p, i) => push(p.y, () => magician39(cc, i, p, t, { kneel: true }))) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPh - 0.4, 0.25)); topShade(c, a1 * 1.4); arabic(c, 'أئن لنا لأجرا', 240, a1, 100);
      bigWord27(c, '« AURONS-NOUS UNE RÉCOMPENSE,', 370, a1 * ramp(t, tRe - 0.8, 0.3), 50); bigWord27(c, 'SI NOUS SOMMES LES VAINQUEURS ? »', 445, a1 * ramp(t, tVa - 0.8, 0.3), 50, '#f6c453'); caption(c, 'Ash-Shu\'ara, verset 41', 510, a1, 28);
      const a2 = ramp(t, tPh - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.4); arabic(c, 'وإنكم إذا لمن المقربين', 240, a2, 90);
      bigWord27(c, '« OUI, ET VOUS SEREZ ALORS', 370, a2 * ramp(t, tOu - 0.4, 0.3), 54); bigWord27(c, 'DE MES PROCHES »', 450, a2 * ramp(t, tPr - 0.6, 0.3), 76, '#f6c453'); caption(c, 'Ash-Shu\'ara, verset 42', 515, a2, 28);
    },
  },
  // 5. « O Moussa, will you throw first, or shall we? » « Throw! »; they threw their ropes and sticks and bewitched the eyes of the people (Al-A'raf 115-116); everything seemed to crawl (Ta-Ha 66)
  throw: {
    grade: 'rgba(235,205,190,0.07)',
    draw(c, t, d) {
      const tMo = at('throw', 'moussa', 0, 0.4), tPr = at('throw', 'premier', 0, 1.6), tNo = at('throw', 'nous', 0, 2.8), tJz = at('throw', 'jetez', 0, 3.6), tJr = at('throw', 'jeterent', 0, 5.2), tCo = at('throw', 'cordes', 0, 6.2),
        tEn = at('throw', 'ensorcelerent', 0, 8.0), tYe = at('throw', 'yeux', 0, 9.2), tSe = at('throw', 'semblait', 0, 10.6), tRa = at('throw', 'ramper', 0, 11.2), tSa = at('throw', 'sable', 0, 12.0);
      const thr = q => i => ({ throwK: seg(q, i * 0.12, i * 0.12 + 0.9) }), lands = (q, i) => seg(q, 0.45 + (i % 6) * 0.12 + Math.floor(i / 6) * 0.08, 0.95 + (i % 6) * 0.12 + Math.floor(i / 6) * 0.08);
      shots(c, t, [
        [0, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(1.12, 1.16, ease(seg(q, 0, tJz))), cx: 570, cy: 1320, items: duelItems39(cc, t, { mag: i => ({ reach: i === 2 ? 0.5 * ramp(q, tMo - 0.4, 0.5) : 0 }) }) }))],
        [tJz - 0.3, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(2.2, 2.3, ease(seg(q, 0, tJr - tJz))), cx: 330, cy: 1330, crowd: false, items: duelItems39(cc, t, { bro: { staff: true, reach: 0 } }) }))],
        [tJr - 0.3, (cc, q) => { const k = q - 0.3; arena39(cc, t, NX39(MORN39, { z: lerp(1.16, 1.12, ease(seg(q, 0, tEn - tJr))), cx: 570, cy: 1330,
          items: duelItems39(cc, t, { mag: thr(k), ropes: (p, i) => ropeThrown39(cc, p, i, t, lands(k, i), 0.4 * ramp(k, 1.6, 0.6)) }), post: c2 => ropeAura39(c2, t, 0.4 * ramp(k, 1.8, 0.6)) })); }],
        [tEn - 0.3, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(2.6, 2.8, ease(seg(q, 0, tSe - tEn))), cx: 580, cy: 1470, crowd: false, tint: 'rgba(70,30,110,0.10)',
          items: duelItems39(cc, t, { ropes: p => rope39(cc, p, t, { wig: 1, crawl: 0.2 * q }) }), post: c2 => ropeAura39(c2, t, 1) }))],
        [tSe - 0.3, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(1.15, 1.1, ease(seg(q, 0, d - tSe))), cx: 560, cy: 1320, tint: 'rgba(70,30,110,0.08)', crowd: { recoil: ramp(q, 0.2, 0.6) },
          items: duelItems39(cc, t, { bro: { staff: true, back: ramp(q, 0.4, 0.8) }, ropes: p => rope39(cc, p, t, { wig: 1, crawl: 0.3 + 0.3 * q }) }), post: c2 => ropeAura39(c2, t, 0.9) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tJz - 0.4, 0.25)); quote2(c, '« Ô MOUSSA, JETTES-TU', 'LE PREMIER, OU EST-CE NOUS ? »', a1, 260, 66, 56 * ramp(t, tNo - 0.8, 0.3) + 0.01); caption(c, 'Al-A\'raf, verset 115', 470, a1, 28);
      const a2 = ramp(t, tJz - 0.3, 0.25) * (1 - ramp(t, tJr - 0.4, 0.25)); topShade(c, a2 * 1.4); arabic(c, 'ألقوا', 250, a2, 150); bigWord27(c, '« JETEZ »', 410, a2, 100, '#f6c453');
      const a3 = ramp(t, tJr - 0.3, 0.25) * (1 - ramp(t, tEn - 0.4, 0.25)); quote2(c, 'LEURS CORDES', 'ET LEURS BÂTONS', a3 * ramp(t, tCo - 0.6, 0.3), 260, 84, 84 * ramp(t, tCo + 0.2, 0.3) + 0.01);
      const a4 = ramp(t, tEn - 0.3, 0.25) * (1 - ramp(t, tSe - 0.4, 0.25)); topShade(c, a4 * 1.4); arabic(c, 'سحروا أعين الناس', 240, a4, 96);
      bigWord27(c, 'ILS ENSORCELÈRENT', 370, a4, 70); bigWord27(c, 'LES YEUX DES GENS', 450, a4 * ramp(t, tYe - 0.5, 0.3), 70, '#f6c453'); caption(c, 'Al-A\'raf, verset 116', 515, a4, 28);
      const a5 = ramp(t, tSe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a5 * 1.4); arabic(c, 'يخيل إليه من سحرهم أنها تسعى', 240, a5, 70);
      bigWord27(c, 'TOUT SEMBLAIT RAMPER', 360, a5 * ramp(t, tRa - 0.6, 0.3), 70, '#f6c453'); caption(c, 'Ta-Ha, verset 66', 430, a5, 28);
    },
  },
  // 6. Moussa felt fear within himself (Ta-Ha 67); « Fear not, it is you who will be uppermost. Throw what is in your right hand » (Ta-Ha 68-69)
  fear: {
    grade: 'rgba(230,210,200,0.07)',
    draw(c, t, d) {
      const tRe = at('fear', 'ressentit', 0, 0.6), tCr = at('fear', 'crainte', 0, 2.2), tAl = at('fear', 'allah', 0, 3.2), tPe = at('fear', 'peur', 0, 4.6), tDe = at('fear', 'dessus', 0, 6.6), tJe = at('fear', 'jette', 0, 7.4), tMa = at('fear', 'main', 0, 8.6), tDr = at('fear', 'droite', 0, 9.0);
      const ropes = (cc, T, k = 1) => p => rope39(cc, p, T, { wig: k, crawl: 0.6 });
      shots(c, t, [
        [0, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(2.1, 2.25, ease(seg(q, 0, tAl))), cx: 330, cy: 1390, crowd: false, tint: 'rgba(70,30,110,0.10)',
          items: duelItems39(cc, t, { bro: { staff: true, back: 0.8 + 0.2 * ramp(q, tCr - 0.6, 0.6) }, ropes: ropes(cc, t) }), post: c2 => ropeAura39(c2, t, 0.8) }))],
        [tAl - 0.3, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(1.6, 1.68, ease(seg(q, 0, tJe - tAl))), cx: 330, cy: 1300, crowd: false, light: 0.55 * ramp(q, 0.1, 0.8), lightX: 200, lightW: 300, tint: 'rgba(70,30,110,0.05)',
          items: duelItems39(cc, t, { bro: { staff: true, back: 1 }, ropes: ropes(cc, t, 0.8) }), post: c2 => ropeAura39(c2, t, 0.5 * (1 - ramp(q, 0.4, 1))) }))],
        [tJe - 0.3, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(3.0, 3.25, ease(seg(q, 0, d - tJe))), cx: 285, cy: 1440, crowd: false, light: 0.45, lightX: 230, lightW: 220,
          items: duelItems39(cc, t, { bro: { staff: true, back: 1 } }), post: c2 => { const s = hY39(MOUSA39.y) / 300; c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, MOUSA39.x - 30 + 70 * s, MOUSA39.y - 160 * s, 110 * s, '#fff4d8', 0.5 * ramp(q, tDr - tJe - 0.4, 0.5)); c2.restore(); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAl - 0.4, 0.25)); topShade(c, a1 * 1.4); arabic(c, 'فأوجس في نفسه خيفة موسى', 240, a1, 76);
      bigWord27(c, 'MOUSSA RESSENTIT', 365, a1, 70); bigWord27(c, 'EN LUI UNE CRAINTE', 445, a1 * ramp(t, tCr - 0.5, 0.3), 70, '#f6c453'); caption(c, 'Ta-Ha, verset 67', 510, a1, 28);
      const a2 = ramp(t, tAl - 0.3, 0.25) * (1 - ramp(t, tJe - 0.4, 0.25)); topShade(c, a2 * 1.4); arabic(c, 'لا تخف إنك أنت الأعلى', 240, a2, 92);
      bigWord27(c, '« N\'AIE PAS PEUR,', 365, a2 * ramp(t, tPe - 0.5, 0.3), 70); bigWord27(c, 'C\'EST TOI QUI AURAS LE DESSUS »', 445, a2 * ramp(t, tDe - 1.0, 0.3), 54, '#f6c453'); caption(c, 'Ta-Ha, verset 68', 510, a2, 28);
      const a3 = ramp(t, tJe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.4); arabic(c, 'وألق ما في يمينك', 240, a3, 100);
      bigWord27(c, '« JETTE CE QUI EST', 370, a3, 70); bigWord27(c, 'DANS TA MAIN DROITE »', 450, a3 * ramp(t, tMa - 0.5, 0.3), 70, '#f6c453'); caption(c, 'Ta-Ha, verset 69', 515, a3, 28);
    },
  },
  // 7. Moussa threw his staff… it became a real serpent that swallowed all their ropes, all they had fabricated (Ta-Ha 69, Al-A'raf 117)
  staff: {
    grade: 'rgba(240,215,180,0.07)',
    draw(c, t, d) {
      const tJe = at('staff', 'jeta', 0, 0.6), tBa = at('staff', 'baton', 0, 1.6), tDe = at('staff', 'devint', 0, 2.8), tSe = at('staff', 'serpent', 0, 4.0), tEn = at('staff', 'engloutit', 0, 5.0), tCo = at('staff', 'cordes', 0, 6.4), tFa = at('staff', 'fabrique', 0, 8.6);
      const tail = [260, 1665], s = hY39(1665) / 300 * 0.85, sw0 = tEn - 0.3, swD = Math.max(2.4, d - tEn + 0.4);
      const staffAt = (cc, T, q, grow) => { if (grow <= 0) return; if (grow < 1) { const sk = ease(grow); serpent39(cc, 260, 1665, s, T, { grow: sk, len: 420, rise: 0.6 * sk, glow: 1 - sk }); } };
      const flyP = q => seg(q, tJe - 0.1, tJe + 0.5), grow = q => seg(q, tDe - 0.4, tSe + 0.2);
      shots(c, t, [
        [0, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(1.55, 1.6, ease(seg(q, 0, tDe))), cx: 420, cy: 1360, crowd: { only: p => p.y < 1400 }, tint: 'rgba(70,30,110,0.06)',
          items: duelItems39(cc, t, { bro: { staff: q < tJe, reach: q < tJe ? 0.2 : 0.8 * (1 - ramp(q, tJe + 0.4, 0.8)) }, ropes: p => rope39(cc, p, t, { wig: 1, crawl: 0.6 }),
            extra: push => push(1665, () => { const fp = flyP(q); if (fp > 0 && fp < 1) staffFly39(cc, fp, MOUSA39.x + 70, MOUSA39.y - 260, 260 + 190 * s, 1665, s); else if (fp >= 1) serpent39(cc, 260, 1665, s, t, { grow: 0, len: 420 }); }) }), post: c2 => ropeAura39(c2, t, 0.6) }))],
        [tDe - 0.3, (cc, q) => { const k = q + tDe - 0.3, g = grow(k); arena39(cc, t, NX39(MORN39, { z: lerp(1.7, 1.6, ease(seg(q, 0, tEn - tDe))), cx: 440, cy: 1500, crowd: false, tint: 'rgba(70,30,110,0.05)',
          items: duelItems39(cc, t, { bro: { staff: false }, ropes: p => rope39(cc, p, t, { wig: 1, crawl: 0.6 }),
            extra: push => push(1665, () => { if (g < 1) staffAt(cc, t, q, Math.max(0.001, g)); else serpentTo39(cc, tail[0], tail[1], 600, 1640, s, t, { lift: 240, open: 0.3 + 0.2 * Math.sin(t * 3) }); }) }), post: c2 => ropeAura39(c2, t, 0.5) }));
          flashW(cc, 0.6 * Math.exp(-Math.pow((k - tDe - 0.1) / 0.15, 2))); }],
        [sw0, (cc, q) => { const sw = swallow39(seg(q, 0.5, swD)); arena39(cc, t, NX39(MORN39, { z: lerp(1.2, 1.15, ease(seg(q, 0, d - sw0))), cx: 560, cy: 1400, shake: 0.12, crowd: { raise: 0.2, recoil: ramp(q, 0.2, 0.6) },
          items: duelItems39(cc, t, { bro: { staff: false, reach: 0.3 }, mag: { reach: 0.2 }, ropes: (p, i) => rope39(cc, p, t, { wig: 1, crawl: 0.6, gone: sw.gone(i), gx: sw.hx, gy: sw.hy }),
            extra: push => push(1665, () => serpentTo39(cc, tail[0], tail[1], sw.hx, sw.hy + 40, s, t, { lift: 60, open: 0.5 + 0.4 * Math.sin(t * 9), bend: 0.2 })) }) })); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tDe - 0.4, 0.25)); quote2(c, 'MOUSSA JETA', 'SON BÂTON…', a1, 260, 84, 100 * ramp(t, tBa - 0.5, 0.3) + 0.01);
      const a2 = ramp(t, tDe - 0.3, 0.25) * (1 - ramp(t, tEn - 0.4, 0.25)); quote2(c, '…ET IL DEVINT', 'UN VRAI SERPENT', a2, 260, 76, 96 * ramp(t, tSe - 0.5, 0.3) + 0.01);
      const a3 = ramp(t, tEn - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.4); arabic(c, 'فإذا هي تلقف ما يأفكون', 240, a3, 84);
      bigWord27(c, 'IL ENGLOUTIT TOUT', 365, a3, 76); bigWord27(c, 'CE QU\'ILS AVAIENT FABRIQUÉ', 445, a3 * ramp(t, tFa - 1.0, 0.3), 58, '#f6c453'); caption(c, 'Al-A\'raf, verset 117', 510, a3, 28);
    },
  },
  // 8. the promise kept: the silence; not one rope left on the sand; according to the exegetes, they, the masters of magic, understood at once: no magic makes real ropes disappear (al-Qurtubi, al-Baghawi)
  ropes: {
    grade: 'rgba(235,215,190,0.07)',
    draw(c, t, d) {
      const tSi = at('ropes', 'silence', 0, 1.0), tCo = at('ropes', 'corde', 0, 2.6), tSa = at('ropes', 'sable', 0, 3.4), tEx = at('ropes', 'exegetes', 0, 4.6), tMa = at('ropes', 'maitres', 0, 6.0), tCm = at('ropes', 'compris', 0, 7.8),
        tAu = at('ropes', 'aucune', 0, 9.0), tDi = at('ropes', 'disparaitre', 0, 10.4), tVr = at('ropes', 'vraies', 0, 11.0);
      const ground = c2 => marks39(c2, 1);
      shots(c, t, [
        [0, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(1.2, 1.24, ease(seg(q, 0, tEx))), cx: 560, cy: 1340, ground, items: duelItems39(cc, t, { bro: { staff: true }, mag: { look: 0.5 } }) }))],
        [tEx - 0.3, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(2.0, 2.1, ease(seg(q, 0, tAu - tEx))), cx: 860, cy: 1330, crowd: false, ground, items: duelItems39(cc, t, { mag: i => ({ look: ramp(q, 0.2 + i * 0.15, 0.6) }) }) }))],
        [tAu - 0.3, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(2.0, 2.1, ease(seg(q, 0, d - tAu))), cx: 640, cy: 1430, crowd: false, ground, light: 0.25, lightX: 580, lightW: 260, items: duelItems39(cc, t, { mag: { look: 1 } }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tEx - 0.4, 0.25)); quote2(c, 'PUIS LE SILENCE.', 'PLUS UNE SEULE CORDE', a1 * ramp(t, tSi - 0.6, 0.3), 260, 84, 76 * ramp(t, tCo - 0.6, 0.3) + 0.01);
      const a2 = ramp(t, tEx - 0.3, 0.25) * (1 - ramp(t, tAu - 0.4, 0.25)); quote2(c, 'EUX, LES MAÎTRES', 'DE LA MAGIE, ONT COMPRIS', a2, 260, 76, 66 * ramp(t, tCm - 0.6, 0.3) + 0.01); caption(c, 'selon les exégètes (al-Qurtubi, al-Baghawi)', 470, a2, 30);
      const a3 = ramp(t, tAu - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote2(c, 'AUCUNE MAGIE NE FAIT DISPARAÎTRE', 'DE VRAIES CORDES', a3, 260, 50, 92 * ramp(t, tVr - 0.5, 0.3) + 0.01);
    },
  },
  // 9. PEAK — before Pharaoh and the whole people, the magicians fell prostrate: « we believe in the Lord of Harun and Moussa » (Ta-Ha 70)
  bow: {
    grade: 'rgba(250,220,170,0.08)',
    draw(c, t, d) {
      const tPh = at('bow', 'pharaon', 0, 1.2), tPe = at('bow', 'peuple', 0, 2.4), tTo = at('bow', 'tomberent', 0, 3.8), tPr = at('bow', 'prosternes', 0, 4.6), tCr = at('bow', 'croyons', 0, 5.8), tSe = at('bow', 'seigneur', 0, 6.6), tHa = at('bow', 'harun', 0, 7.4), tMo = at('bow', 'moussa', 0, 8.2);
      const bowK = (q, t0) => i => ({ bow: seg(q, t0 + i * 0.22, t0 + i * 0.22 + 1.3) });
      shots(c, t, [
        [0, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(1.0, 1.04, ease(seg(q, 0, tTo))), cx: 560, cy: 1250, ground: c2 => marks39(c2, 0.8), items: duelItems39(cc, t, { bro: { staff: true }, mag: { look: 1 } }) }))],
        [tTo - 0.4, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(1.55, 1.6, ease(seg(q, 0, tCr - tTo))), cx: 840, cy: 1340, crowd: { raise: ramp(q, 1.4, 0.8) * 0.6 }, ground: c2 => marks39(c2, 0.8),
          items: duelItems39(cc, t, { bro: { staff: true }, mag: bowK(q, 0.2) }) }))],
        [tCr - 0.3, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(2.2, 2.35, ease(seg(q, 0, d - tCr))), cx: 900, cy: 1440, crowd: false, light: 0.45 * ramp(q, 0.2, 1.2), lightX: 900, lightW: 420, ground: c2 => marks39(c2, 0.8),
          items: duelItems39(cc, t, { mag: { bow: 1 } }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tTo - 0.5, 0.25)); quote2(c, 'DEVANT PHARAON', 'ET TOUT LE PEUPLE…', a1, 260, 84, 76 * ramp(t, tPe - 0.5, 0.3) + 0.01);
      const a2 = ramp(t, tTo - 0.4, 0.25) * (1 - ramp(t, tCr - 0.4, 0.25)); quote2(c, 'LES MAGICIENS', 'TOMBÈRENT PROSTERNÉS', a2, 260, 80, 84 * ramp(t, tPr - 0.6, 0.3) + 0.01);
      const a3 = ramp(t, tCr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'آمنا برب هارون وموسى', 240, a3, 96);
      bigWord27(c, '« NOUS CROYONS AU SEIGNEUR', 370, a3 * ramp(t, tSe - 0.8, 0.3), 56); bigWord27(c, 'DE HARUN ET DE MOUSSA ! »', 450, a3 * ramp(t, tHa - 0.5, 0.3), 66, '#f6c453'); caption(c, 'Ta-Ha, verset 70', 515, a3, 28);
    },
  },
  // 10. Pharaoh, furious, threatened them with the worst punishments (Ta-Ha 71); the question to the viewer; their answer: « decide what you will… » (Ta-Ha 72-73)
  question: {
    grade: 'rgba(235,200,180,0.07)',
    draw(c, t, d) {
      const tFu = at('question', 'furieux', 0, 1.2), tMe = at('question', 'menaca', 0, 2.0), tCh = at('question', 'chatiments', 0, 3.4), tTo = at('question', 'toi', 0, 4.4), tPl = at('question', 'place', 0, 5.4), tRe = at('question', 'repondu', 0, 6.6),
        tEu = at('question', 'eux', 0, 7.8), tDe = at('question', 'decide', 0, 8.8), tDs = at('question', 'decides', 0, 10.4), tVi = at('question', 'vie', 0, 12.0), tCr = at('question', 'croyons', 0, 13.6), tPa = at('question', 'pardonne', 0, 15.4), tFa = at('question', 'fautes', 0, 16.4);
      const kn = (q, lit) => push => MAGP39.forEach((p, i) => push(p.y, () => magician39(c, i, p, t, { kneel: true, dua: lit && i % 2 === 0, light: 1 })));
      shots(c, t, [
        [0, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(3.4, 3.6, ease(seg(q, 0, tTo))), cx: 560, cy: 1120, crowd: { only: p => p.y < 1300 }, phar: { stand: true, dir: 1, point: ramp(q, tMe - 0.5, 0.4) }, tint: `rgba(110,20,10,${0.16 * ramp(q, tFu - 0.4, 0.8)})` }))],
        [tTo - 0.3, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(1.6, 1.65, ease(seg(q, 0, tEu - tTo))), cx: 840, cy: 1360, crowd: false, dark: 0.12, ground: c2 => marks39(c2, 0.8), items: push => MAGP39.forEach((p, i) => push(p.y, () => magician39(cc, i, p, t, { kneel: true }))) }))],
        [tEu - 0.3, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(2.0, 2.1, ease(seg(q, 0, d - tEu))), cx: 870, cy: 1400, crowd: false, light: 0.4, lightX: 880, lightW: 420, ground: c2 => marks39(c2, 0.8),
          items: push => MAGP39.forEach((p, i) => push(p.y, () => magician39(cc, i, p, t, { kneel: true, dua: q > tCr - tEu - 0.4 }))) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tTo - 0.4, 0.25)); quote2(c, 'PHARAON, FURIEUX,', 'LES MENAÇA', a1, 260, 80, 100 * ramp(t, tMe - 0.4, 0.3) + 0.01); caption(c, 'des pires châtiments — Ta-Ha, verset 71', 470, a1 * ramp(t, tCh - 0.4, 0.3), 30);
      const a2 = ramp(t, tTo - 0.3, 0.25) * (1 - ramp(t, tEu - 0.4, 0.25)); topShade(c, a2 * 1.4); bigWord27(c, 'ET TOI, À LEUR PLACE,', 280, a2, 72); bigWord27(c, 'QU\'AURAIS-TU RÉPONDU ?', 380, a2 * ramp(t, tRe - 0.8, 0.3), 76, '#f6c453');
      caption(c, 'ta réponse en commentaire', 470, a2 * ramp(t, tRe, 0.3), 36);
      const a3 = ramp(t, tEu - 0.3, 0.25) * (1 - ramp(t, tCr - 0.4, 0.25)); topShade(c, a3 * 1.4); arabic(c, 'فاقض ما أنت قاض', 240, a3, 100);
      bigWord27(c, '« DÉCIDE CE QUE TU VEUX.', 365, a3 * ramp(t, tDe - 0.4, 0.3), 62); bigWord27(c, 'TU NE DÉCIDES QUE POUR CETTE VIE »', 445, a3 * ramp(t, tDs - 0.4, 0.3), 50, '#f6c453'); caption(c, 'Ta-Ha, verset 72', 510, a3, 28);
      const a4 = ramp(t, tCr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a4 * 1.4); arabic(c, 'إنا آمنا بربنا ليغفر لنا خطايانا', 240, a4, 70);
      bigWord27(c, '« NOUS CROYONS EN NOTRE SEIGNEUR,', 365, a4, 48); bigWord27(c, 'POUR QU\'IL NOUS PARDONNE »', 445, a4 * ramp(t, tPa - 0.5, 0.3), 62, '#f6c453'); caption(c, 'Ta-Ha, verset 73', 510, a4, 28);
    },
  },
  // 11. the lesson: Ibn Abbas: in the morning they were magicians… in the evening, martyrs (Ibn Kathir); your past does not decide who you are
  lesson: {
    grade: 'rgba(255,215,170,0.08)',
    draw(c, t, d) {
      const tIb = at('lesson', 'abbas', 0, 1.0), tMt = at('lesson', 'matin', 0, 1.8), tMg = at('lesson', 'magiciens', 0, 3.2), tSo = at('lesson', 'soir', 0, 4.6), tMa = at('lesson', 'martyrs', 0, 6.0), tPa = at('lesson', 'passe', 0, 7.2),
        tDe = at('lesson', 'decide', 0, 8.0), tIn = at('lesson', 'instant', 0, 10.4), tSi = at('lesson', 'sincerite', 0, 11.4), tVi = at('lesson', 'vie', 0, 13.6);
      const dayP = lerp(0.3, 0.92, ease(seg(t, tSo - 0.6, tSo + 1.2)));
      shots(c, t, [
        [0, (cc, q) => arena39(cc, t, NX39(MORN39, { z: lerp(1.35, 1.4, ease(seg(q, 0, tSo))), cx: 760, cy: 1330, items: duelItems39(cc, t, { bro: { staff: true }, mag: { armUp: 0.35 } }) }))],
        [tSo - 0.3, (cc, q) => arena39(cc, t, NX39(DUSK39, { sunP: lerp(0.86, 0.93, seg(q, 0, tPa - tSo)), z: lerp(1.0, 1.05, ease(seg(q, 0, tPa - tSo))), cx: 560, cy: 1230, crowd: false, braziers: true, light: 0.5 * ramp(q, 0.3, 1.2), lightX: 860, lightW: 380,
          ground: c2 => marks39(c2, 0.4) }))],
        [tPa - 0.3, (cc, q) => hero39(cc, t, NX39(GOLD39, { z: lerp(1.2, 1.15, ease(seg(q, 0, d - tPa))), cx: 600, cy: 1320, light: 0.35, lightX: 880, lightW: 420 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSo - 0.5, 0.25)); quote2(c, 'AU MATIN,', 'ILS ÉTAIENT MAGICIENS…', a1 * ramp(t, tMt - 0.6, 0.3), 260, 84, 76 * ramp(t, tMg - 0.6, 0.3) + 0.01); caption(c, 'Ibn Abbas, rapporté par Ibn Kathir', 470, a1 * ramp(t, tIb - 0.3, 0.3), 30);
      const a2 = ramp(t, tSo - 0.3, 0.25) * (1 - ramp(t, tPa - 0.4, 0.25)); quote2(c, '…ET LE SOIR,', 'DES MARTYRS', a2, 260, 84, 110 * ramp(t, tMa - 0.5, 0.3) + 0.01);
      dayArc39(c, dayP, Math.max(a1 * ramp(t, tMt - 0.3, 0.4), a2));
      const a3 = ramp(t, tPa - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5);
      const b1 = a3 * (1 - ramp(t, tIn - 0.4, 0.25)); bigWord27(c, 'TON PASSÉ NE DÉCIDE PAS', 280, b1, 66); bigWord27(c, 'DE QUI TU ES', 380, b1 * ramp(t, tDe - 0.2, 0.3), 92, '#f6c453');
      const b2 = a3 * ramp(t, tIn - 0.3, 0.25); bigWord27(c, 'UN SEUL INSTANT DE SINCÉRITÉ', 280, b2, 58); bigWord27(c, 'PEUT CHANGER TOUTE UNE VIE', 380, b2 * ramp(t, tVi - 1.2, 0.3), 62, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(240,210,160,0.06)',
    draw(c, t, d) {
      hero39(c, 60 + t, { z: lerp(1.2, 1.16, seg(t, 0, d)), cy: lerp(1330, 1322, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaText39(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(240,210,160,0.06)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero39(c, 60 + cd + t, { z: lerp(1.16, 1.15, seg(t, 0, d - 0.8)), cy: lerp(1322, 1320, seg(t, 0, d - 0.8)) }); }
      else hero39(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaText39(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts39(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero39(c, 3, { z: 1.3, cx: 620, cy: 1380, light: 0.3, lightX: 880, lightW: 380 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag39(c, 1);
      textS(c, 'VENUS POUR VAINCRE…', 250, 1, '700 84px Lora', 84, '#fff6e0', 24);
      textGlow(c, 'PROSTERNÉS', W / 2, 372, '700 124px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'en un instant, devant tout un peuple', W / 2, 475, 'italic 500 48px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'سحرة فرعون', 1650, 1, 120);
      textGlow(c, 'Les magiciens de Pharaon', W / 2, 1790, 'italic 500 54px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
