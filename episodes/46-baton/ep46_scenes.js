// full-screen view of the worksite (outside46 with its own camera)
function outFull46(c, T, o = {}) { cam(c, o.z || 1.25, o.cx === undefined ? 540 : o.cx, o.cy || 1120, ...(o.shake ? shake(T, o.shake, 8) : [0, 0])); outside46(c, T, o); c.setTransform(1, 0, 0, 1, 0, 0); }

// ---------- episode 46 scenes
const SCENES = {
  // 1. HOOK — he died standing, leaning on his staff… and even the jinn did not notice (Saba 14)
  hook: {
    grade: 'rgba(240,200,160,0.05)',
    draw(c, t, d) {
      const tBa = at('hook', 'baton', 0, 2.6), tDj = at('hook', 'djinns', 0, 4.4), tCo = at('hook', 'compte', 0, 6.4);
      shots(c, t, [
        [0, (cc, q) => hero46(cc, t, { still: true, z: lerp(1.32, 1.4, ease(seg(q, 0, tDj))), cy: lerp(1150, 1170, ease(seg(q, 0, tDj))) })],
        [tDj - 0.3, (cc, q) => outFull46(cc, t, { sky: 'gold', to: 'dusk', k: 0.4, sunA: 0.7, sunX: 240, sunY: 960, lamp: 0.6, z: lerp(1.7, 1.55, ease(seg(q, 0, tCo - tDj))), cx: 520, cy: 1130 })],
        [tCo - 0.2, (cc, q) => hero46(cc, t, { still: true, z: lerp(1.9, 1.95, ease(seg(q, 0, d - tCo))), cx: 700, cy: 1260 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts46(c, 1 - ramp(t, tDj - 0.5, 0.25));
      const a2 = ramp(t, tDj - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); seriesTag46(c, a2);
      quote46(c, '…ET MÊME LES DJINNS', 'NE L\'ONT PAS SU', a2, 260, 80, 92, ramp(t, tCo - 0.8, 0.3));
      caption(c, 'sourate Saba, verset 14', 480, a2 * ramp(t, tCo - 0.4, 0.3), 30);
    },
  },
  // 2. Sulayman, sura Saba; the open loop: neither a man nor a jinn found out the truth — a tiny creature of the earth
  promise: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const tSo = at('promise', 'soulayman', 0, 1.6), tSa = at('promise', 'saba', 0, 4.0), tHo = at('promise', 'homme', 0, 5.6), tVe = at('promise', 'verite', 0, 8.0), tMi = at('promise', 'minuscule', 0, 9.6), tTe = at('promise', 'terre', 0, 11.0);
      shots(c, t, [
        [0, (cc, q) => sanct46(cc, t, { sky: 'gold', sunA: 0.8, sunX: 260, sunY: 980, lamp: 0.9, z: lerp(1.0, 1.06, ease(seg(q, 0, tSa))), cx: 560, cy: 1000 })],
        [tSa - 0.3, (cc, q) => outFull46(cc, t, { sky: 'gold', sunA: 0.8, sunX: 200, sunY: 900, z: lerp(1.15, 1.25, ease(seg(q, 0, tMi - tSa))), cx: 560, cy: 1100 })],
        [tMi - 0.3, (cc, q) => staffFoot46(cc, t, { eaten: 0.12, termites: 1, tS: 0.5, z: lerp(1.0, 1.12, ease(seg(q, 0, d - tMi))), cx: 470, cy: 1080 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tSa - 0.4, 0.25)); topShade(c, a0 * 1.4); arabic(c, 'سليمان', 250, a0, 150); seriesTag46(c, a0);
      bigWord27(c, 'SOULAYMAN', 400, a0 * ramp(t, tSo - 0.4, 0.3), 92, '#f6c453'); caption(c, 'paix sur lui', 470, a0 * ramp(t, tSo, 0.3), 34);
      const a1 = ramp(t, tSa - 0.3, 0.25) * (1 - ramp(t, tMi - 0.4, 0.25)); topShade(c, a1 * 1.4); arabic(c, 'سبأ', 240, a1, 130);
      bigWord27(c, 'SOURATE SABA', 380, a1, 84, '#f6c453'); caption(c, 'ni un homme, ni un djinn…', 460, a1 * ramp(t, tHo - 0.3, 0.3), 36);
      const a2 = ramp(t, tMi - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quote46(c, 'UNE MINUSCULE BÊTE', 'DE LA TERRE', a2, 260, 76, 88, ramp(t, tTe - 0.6, 0.3));
      caption(c, 'a tout révélé', 480, a2 * ramp(t, tTe, 0.3), 36);
    },
  },
  // 3. his kingdom: the wind — a month's journey in the morning, a month in the evening — and the spring of molten copper (Saba 12)
  kingdom: {
    grade: 'rgba(235,215,185,0.05)',
    draw(c, t, d) {
      const tRo = at('kingdom', 'royaume', 0, 2.6), tVe = at('kingdom', 'vent', 0, 3.8), tMa = at('kingdom', 'matin', 0, 6.6), tSo = at('kingdom', 'soir', 0, 8.0), tCu = at('kingdom', 'cuivre', 0, 11.0), tSr = at('kingdom', 'source', 0, 10.2);
      shots(c, t, [
        [0, (cc, q) => outFull46(cc, t, { sky: 'day', sunA: 0.5, sunX: 820, sunY: 520, build: 0.7, city: true, z: lerp(1.0, 1.08, ease(seg(q, 0, tVe))), cx: 540, cy: 1050 })],
        [tVe - 0.3, (cc, q) => outFull46(cc, t, { sky: 'day', to: 'gold', k: seg(q, 0, tSr - tVe), sunA: 0.5, sunX: 820, sunY: 520, build: 0.7, city: true, wind: 0.6 + 0.4 * ramp(q, 0.2, 1.0), z: lerp(1.35, 1.25, ease(seg(q, 0, tSr - tVe))), cx: 600, cy: 1000 })],
        [tSr - 0.3, (cc, q) => outFull46(cc, t, { sky: 'gold', sunA: 0.6, sunX: 500, sunY: 820, copper: 1, build: 0, work: 0, z: lerp(1.75, 1.62, ease(seg(q, 0, d - tSr))), cx: 20, cy: 1220 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tVe - 0.4, 0.25)); quote46(c, 'ALLAH LUI AVAIT DONNÉ', 'UN ROYAUME IMMENSE', a1, 260, 66, 80, ramp(t, tRo - 0.6, 0.3));
      const a2 = ramp(t, tVe - 0.3, 0.25) * (1 - ramp(t, tSr - 0.4, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'ولسليمان الريح', 240, a2, 110);
      bigWord27(c, 'LE VENT LUI OBÉISSAIT', 365, a2, 72, '#f6c453');
      caption(c, 'un mois de voyage le matin…', 440, a2 * ramp(t, tMa - 0.5, 0.3), 36); caption(c, '…et un mois le soir', 490, a2 * ramp(t, tSo - 0.5, 0.3), 36);
      const a3 = ramp(t, tSr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'وأسلنا له عين القطر', 240, a3, 100);
      bigWord27(c, 'UNE SOURCE', 365, a3, 80); bigWord27(c, 'DE CUIVRE FONDU', 445, a3 * ramp(t, tCu - 0.5, 0.3), 80, '#f6c453'); caption(c, 'Saba, verset 12', 510, a3, 28);
    },
  },
  // 4. the jinn worked for him by Allah's leave: sanctuaries, basins like reservoirs, anchored cauldrons; « Work, O family of Dawud, in gratitude — few of My servants are grateful » (Saba 12-13)
  jinn: {
    grade: 'rgba(235,210,180,0.05)',
    draw(c, t, d) {
      const tPe = at('jinn', 'permission', 0, 1.2), tDj = at('jinn', 'djinns', 0, 3.0), tSa = at('jinn', 'sanctuaires', 0, 5.6), tBa = at('jinn', 'bassins', 0, 7.0), tMa = at('jinn', 'marmites', 0, 9.6),
        tRe = at('jinn', 'reconnaissance', 0, 12.0), tDa = at('jinn', 'dawud', 0, 13.6), tPeu = at('jinn', 'peu', 0, 14.4), tRs = at('jinn', 'reconnaissants', 0, 16.4);
      const o0 = { sky: 'gold', sunA: 0.7, sunX: 240, sunY: 940 };
      shots(c, t, [
        [0, (cc, q) => outFull46(cc, t, NX46(o0, { build: 0.45, z: lerp(1.2, 1.3, ease(seg(q, 0, tSa))), cx: 520, cy: 1140 }))],
        [tSa - 0.3, (cc, q) => outFull46(cc, t, NX46(o0, { build: lerp(0.45, 0.6, seg(q, 0, tBa - tSa + 1)), z: lerp(2.0, 2.1, ease(seg(q, 0, tBa - tSa))), cx: 420, cy: 1080 }))],
        [tBa - 0.3, (cc, q) => outFull46(cc, t, NX46(o0, { build: 0.6, z: lerp(2.5, 2.4, ease(seg(q, 0, tMa - tBa))), cx: lerp(300, 520, ease(seg(q, 0, tMa - tBa))), cy: 1330 }))],
        [tMa - 0.3, (cc, q) => outFull46(cc, t, NX46(o0, { build: 0.6, z: lerp(2.6, 2.5, ease(seg(q, 0, tRe - tMa))), cx: 900, cy: 1300 }))],
        [tRe - 0.3, (cc, q) => hero46(cc, t, { sky: 'gold', k: 0, lamp: 0.8, z: lerp(1.25, 1.18, ease(seg(q, 0, d - tRe))), cy: 1120, colLight: 0 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSa - 0.4, 0.25)); quote46(c, 'PAR LA PERMISSION D\'ALLAH,', 'DES DJINNS TRAVAILLAIENT POUR LUI', a1, 260, 62, 54, ramp(t, tDj - 0.6, 0.3));
      caption(c, 'on ne les voit pas : ils ne sont jamais représentés', 480, a1 * ramp(t, tDj, 0.3), 28);
      const w = tt => ramp(t, tt - 0.4, 0.25), a2 = ramp(t, tSa - 0.3, 0.25) * (1 - ramp(t, tRe - 0.4, 0.25)); topShade(c, a2 * 1.4); arabic(c, 'يعملون له ما يشاء', 230, a2, 96);
      bigWord27(c, 'DES SANCTUAIRES', 370, a2 * (1 - w(tBa)), 84, '#f6c453'); bigWord27(c, 'DES BASSINS', 350, a2 * w(tBa) * (1 - w(tMa)), 84, '#f6c453'); caption(c, 'grands comme des réservoirs', 430, a2 * w(tBa) * (1 - w(tMa)), 36);
      bigWord27(c, 'DES MARMITES', 350, a2 * w(tMa), 84, '#f6c453'); caption(c, 'bien ancrées — Saba, verset 13', 430, a2 * w(tMa), 34);
      const a3 = ramp(t, tRe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a3 * 1.5); arabic(c, 'اعملوا آل داوود شكرا', 240, a3 * (1 - w(tPeu)), 100);
      bigWord27(c, '« ŒUVREZ AVEC RECONNAISSANCE,', 365, a3 * (1 - w(tPeu)), 54); bigWord27(c, 'Ô FAMILLE DE DAWUD ! »', 445, a3 * ramp(t, tDa - 0.6, 0.3) * (1 - w(tPeu)), 66, '#f6c453');
      arabic(c, 'وقليل من عبادي الشكور', 240, a3 * w(tPeu), 100); bigWord27(c, '« ET PEU DE MES SERVITEURS', 365, a3 * w(tPeu), 56); bigWord27(c, 'SONT RECONNAISSANTS »', 445, a3 * w(tPeu) * ramp(t, tRs - 0.6, 0.3), 70, '#f6c453');
      caption(c, 'Saba, verset 13', 510, a3, 28);
    },
  },
  // 5. PEAK — the death decreed; according to the exegetes he stood in his sanctuary leaning on his staff when his soul was taken; his body stayed standing
  death: {
    grade: 'rgba(225,215,235,0.06)',
    draw(c, t, d) {
      const tHe = at('death', 'heure', 0, 1.4), tDe = at('death', 'decretee', 0, 2.0), tEx = at('death', 'exegetes', 0, 3.6), tSa = at('death', 'sanctuaire', 0, 6.0), tBa = at('death', 'baton', 0, 7.6),
        tAm = at('death', 'ame', 0, 9.2), tCo = at('death', 'corps', 0, 11.0), tDb = at('death', 'debout', 1, 12.0);
      const o0 = { sky: 'dusk', sunA: 0.4, sunX: 220, sunY: 1000, lamp: 0.8 };
      shots(c, t, [
        [0, (cc, q) => hero46(cc, t, NX46(o0, { z: lerp(1.15, 1.22, ease(seg(q, 0, tSa))), cy: 1100 }))],
        [tSa - 0.3, (cc, q) => sanct46(cc, t, NX46(o0, { z: lerp(1.9, 2.0, ease(seg(q, 0, tBa - tSa))), cx: 760, cy: 1240 }))],
        [tBa - 0.3, (cc, q) => staffFoot46(cc, t, { night: 0.3, lamp: 0.8, z: lerp(1.0, 1.06, seg(q, 0, tAm - tBa)), cx: 500 })],
        [tAm - 0.3, (cc, q) => sanct46(cc, t, NX46(o0, { still: q > 0.6, z: lerp(1.6, 1.52, ease(seg(q, 0, tCo - tAm))), cx: 720, cy: 1160, colLight: Math.sin(Math.PI * clamp(q / (tCo - tAm + 0.6))) }))],
        [tCo - 0.3, (cc, q) => sanct46(cc, t, NX46(o0, { still: true, lamp: 0.7, z: lerp(1.12, 1.06, ease(seg(q, 0, d - tCo))), cx: 600, cy: 1100, colLight: 0.25 * (1 - seg(q, 0, 2)) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSa - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'فلما قضينا عليه الموت', 240, a1, 96);
      bigWord27(c, 'PUIS VINT L\'HEURE', 365, a1 * ramp(t, tHe - 0.5, 0.3), 76); bigWord27(c, 'DÉCRÉTÉE PAR ALLAH', 445, a1 * ramp(t, tDe - 0.5, 0.3), 72, '#f6c453'); caption(c, 'Saba, verset 14', 510, a1, 28);
      const a2 = ramp(t, tSa - 0.3, 0.25) * (1 - ramp(t, tAm - 0.4, 0.25)); quote46(c, 'DEBOUT DANS SON SANCTUAIRE,', 'APPUYÉ SUR SON BÂTON', a2, 260, 60, 72, ramp(t, tBa - 0.6, 0.3));
      caption(c, 'selon les exégètes', 480, a2, 32);
      const a3 = ramp(t, tAm - 0.3, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); caption(c, 'l\'ange de la mort n\'est jamais représenté', 300, a3 * 0.9, 30);
      const a4 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote46(c, 'ET SON CORPS', 'RESTA DEBOUT', a4, 260, 76, 100, ramp(t, tDb - 0.6, 0.3));
    },
  },
  // 6. outside the jinn kept on working, hard, without rest; they saw him standing and thought he was still watching over them
  work: {
    grade: 'rgba(235,210,180,0.05)',
    draw(c, t, d) {
      const tTr = at('work', 'travailler', 0, 2.4), tRe = at('work', 'relache', 0, 4.4), tVo = at('work', 'voyaient', 0, 5.6), tDb = at('work', 'debout', 0, 6.4), tSu = at('work', 'surveillait', 0, 8.6);
      shots(c, t, [
        [0, (cc, q) => outFull46(cc, t, { sky: 'day', to: 'gold', k: 0.5, sunA: 0.6, sunX: 820, sunY: 600, build: 0.62, dust: 0.6, z: lerp(1.35, 1.45, ease(seg(q, 0, tVo))), cx: 500, cy: 1140 })],
        [tVo - 0.3, (cc, q) => sanct46(cc, t, { sky: 'day', to: 'gold', k: 0.5, sunA: 0.6, sunX: 820, sunY: 600, build: 0.64, still: true, lamp: 0.6, z: lerp(1.55, 1.5, ease(seg(q, 0, tSu - tVo))), cx: 620, cy: 1120 })],
        [tSu - 0.3, (cc, q) => outFull46(cc, t, { sky: 'gold', sunA: 0.6, sunX: 820, sunY: 600, build: 0.66, z: lerp(2.2, 2.1, ease(seg(q, 0, d - tSu))), cx: 520, cy: 1100 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tVo - 0.4, 0.25)); quote46(c, 'DEHORS, ILS CONTINUAIENT', 'SANS RELÂCHE', a1, 260, 64, 92, ramp(t, tRe - 0.6, 0.3));
      const a2 = ramp(t, tVo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote46(c, 'ILS LE VOYAIENT DEBOUT…', 'ET CROYAIENT QU\'IL LES SURVEILLAIT', a2, 260, 66, 50, ramp(t, tSu - 0.8, 0.3));
    },
  },
  // 7. the days passed, then the months; still standing; about a year according to some reports (marker: the moons)
  time: {
    grade: 'rgba(220,215,235,0.05)',
    draw(c, t, d) {
      const tMo = at('time', 'mois', 0, 2.0), tTo = at('time', 'toujours', 0, 3.4), tIm = at('time', 'immobile', 0, 4.6), tRe = at('time', 'recits', 0, 7.6), tAn = at('time', 'annee', 0, 9.4);
      const ph = 0.35 + t * 0.75, n = 12 * ease(seg(t, 0.3, tAn + 0.4)), dust = seg(t, 0, tAn + 1);
      shots(c, t, [
        [0, (cc, q) => sanct46(cc, t, { ph, still: true, lamp: clamp(0.4 - Math.sin(((ph % 1) - 0.25) * 6.283)), dust, z: lerp(1.05, 1.12, ease(seg(q, 0, tIm))), cx: 560, cy: 1060 })],
        [tIm - 0.3, (cc, q) => staffFoot46(cc, t, { night: 0.5 + 0.5 * Math.sin(ph * 6.283), lamp: 0.4, dust: 0.3 + dust, z: lerp(1.0, 1.05, seg(q, 0, tRe - tIm)), cx: 500 })],
        [tRe - 0.3, (cc, q) => sanct46(cc, t, { ph: ph * 1.6, still: true, lamp: 0.3, dust, z: lerp(1.25, 1.15, ease(seg(q, 0, d - tRe))), cx: 600, cy: 1100 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tIm - 0.4, 0.25)); quote46(c, 'LES JOURS PASSÈRENT…', 'PUIS LES MOIS', a1, 260, 70, 92, ramp(t, tMo - 0.6, 0.3));
      const a2 = ramp(t, tIm - 0.3, 0.25) * (1 - ramp(t, tRe - 0.4, 0.25)); quote46(c, 'TOUJOURS DEBOUT,', 'IMMOBILE', a2, 260, 76, 100, ramp(t, tIm - 0.2, 0.3));
      const a3 = ramp(t, tRe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote46(c, 'PRÈS D\'UNE', 'ANNÉE ENTIÈRE', a3, 260, 80, 96, ramp(t, tAn - 0.6, 0.3)); caption(c, 'selon certains récits', 480, a3, 32);
      moons46(c, n, ramp(t, 0.2, 0.3) * (1 - seg(t, d - 0.4, d)), 680);
    },
  },
  // 8. PROMISE KEPT — « nothing showed them his death except the creature of the earth that was eating his staff » (Saba 14); a termite according to the exegetes
  termite: {
    grade: 'rgba(240,215,185,0.06)',
    draw(c, t, d) {
      const tRi = at('termite', 'rien', 0, 1.4), tBe = at('termite', 'bete', 0, 4.4), tRo = at('termite', 'rongeait', 0, 6.4), tEx = at('termite', 'exegetes', 0, 8.6), tTe = at('termite', 'termite', 0, 9.4),
        tIn = at('termite', 'insecte', 0, 10.4), tGr = at('termite', 'grain', 0, 12.4), tCr = at('termite', 'creusait', 0, 14.4);
      shots(c, t, [
        [0, (cc, q) => sanct46(cc, t, { sky: 'night', stars: 1, moonA: 0.9, moonX: 700, moonY: 380, still: true, lamp: 0.35, dust: 0.9, z: lerp(1.3, 1.4, ease(seg(q, 0, tBe))), cx: 640, cy: 1150 })],
        [tBe - 0.3, (cc, q) => staffFoot46(cc, t, { night: 0.4, lamp: 0.5, dust: 0.9, eaten: lerp(0.3, 0.45, seg(q, 0, tTe - tBe)), termites: 4, z: lerp(1.0, 1.15, ease(seg(q, 0, tTe - tBe))), cx: 470, cy: 1060 })],
        [tTe - 0.3, (cc, q) => staffFoot46(cc, t, { night: 0.4, lamp: 0.5, dust: 0.9, eaten: 0.5, termites: 3, bigTermite: true, z: lerp(2.0, 2.1, ease(seg(q, 0, tGr - tTe))), cx: 470, cy: 1240 })],
        [tGr - 0.3, (cc, q) => staffFoot46(cc, t, { night: 0.4, lamp: 0.5, dust: 0.9, eaten: lerp(0.55, 0.95, ease(seg(q, 0, d - tGr))), termites: 5, z: lerp(1.0, 1.08, seg(q, 0, d - tGr)), cx: 470, cy: 1020 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tEx - 0.4, 0.25)), w = tt => ramp(t, tt - 0.4, 0.25); topShade(c, a1 * 1.7); arabic(c, 'إلا دابة الأرض تأكل منسأته', 230, a1, 84);
      bigWord27(c, '« RIEN NE LEUR RÉVÉLA SA MORT,', 340, a1 * ramp(t, tRi - 0.5, 0.3), 52);
      bigWord27(c, 'SAUF LA BÊTE DE LA TERRE', 420, a1 * w(tBe), 62, '#f6c453'); bigWord27(c, 'QUI RONGEAIT SON BÂTON »', 500, a1 * w(tRo), 62, '#f6c453');
      caption(c, 'Saba, verset 14 — la bête promise', 570, a1, 30);
      const a2 = ramp(t, tEx - 0.3, 0.25) * (1 - ramp(t, tGr - 0.4, 0.25)); quote46(c, 'UNE TERMITE', 'UN INSECTE QUI RONGE LE BOIS', a2, 260, 96, 54, ramp(t, tIn - 0.6, 0.3)); caption(c, 'selon les exégètes', 480, a2, 32);
      const a3 = ramp(t, tGr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote46(c, 'GRAIN APRÈS GRAIN…', 'LE BÂTON SE CREUSAIT', a3, 260, 80, 74, ramp(t, tCr - 0.6, 0.3));
    },
  },
  // 9. PEAK — the staff gave way, he fell (never shown: light); « then it became clear to the jinn that had they known the unseen, they would not have stayed in the humiliating torment » (Saba 14)
  fall: {
    grade: 'rgba(235,215,190,0.06)',
    draw(c, t, d) {
      const tCe = at('fall', 'ceda', 0, 1.6), tTo = at('fall', 'tomba', 0, 3.0), tAp = at('fall', 'apparut', 0, 5.0), tDj = at('fall', 'djinns', 0, 6.0), tIn = at('fall', 'l\'invisible', 0, 8.0), tHu = at('fall', 'humiliant', 0, 11.6);
      const tL = tTo + 0.7;
      shots(c, t, [
        [0, (cc, q) => staffFoot46(cc, t, { night: 0.4, lamp: 0.4, dust: 0.9, eaten: 1, termites: 2, crack: ramp(q, 0.1, tCe - 0.2), snap: seg(q, tCe, tCe + 0.7), z: lerp(1.0, 1.06, seg(q, 0, tTo)), cx: 470, cy: 1020, shake: 0 })],
        [tTo - 0.2, (cc, q) => sanct46(cc, t, { sky: 'night', stars: 1, moonA: 0.9, moonX: 700, moonY: 380, still: true, lamp: 0.35, dust: 0.9, tilt: seg(q, 0, 0.6), colLight: ramp(q, 0.2, 0.5), z: 1.25, cx: 640, cy: 1150 })],
        [tL, (cc, q) => sanct46(cc, t, { sky: 'night', stars: 1, moonA: 0.9, moonX: 700, moonY: 380, lamp: 0.35, dust: 0.9, broken: 1, colLight: lerp(0.9, 0.5, seg(q, 0, 1.5)), z: lerp(1.6, 1.5, ease(seg(q, 0, tDj - tL))), cx: 760, cy: 1300 })],
        [tDj - 0.3, (cc, q) => outFull46(cc, t, { sky: 'dawn', sunA: 0.5, sunX: 300, sunY: 980, build: 0.7, stop: seg(q, 0.1, 1.8), z: lerp(1.5, 1.4, ease(seg(q, 0, tHu - tDj))), cx: 560, cy: 1130 })],
        [tHu - 0.3, (cc, q) => outFull46(cc, t, { sky: 'dawn', to: 'gold', k: seg(q, 0, 3), sunA: 0.6, sunX: 300, sunY: 960, build: 0.7, stop: 1, z: lerp(1.15, 1.08, ease(seg(q, 0, d - tHu))), cx: 540, cy: 1100 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      flashW(c, 0.75 * Math.sin(Math.PI * clamp((t - (tTo + 0.15)) / 0.9)));
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAp - 0.4, 0.25)); quote46(c, 'ET LE BÂTON CÉDA.', 'SOULAYMAN TOMBA', a1, 260, 80, 80, ramp(t, tTo - 0.5, 0.3));
      const a2 = ramp(t, tAp - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); arabic(c, 'فلما خر تبينت الجن', 230, a2, 100);
      bigWord27(c, '« S\'ILS AVAIENT CONNU L\'INVISIBLE,', 360, a2 * ramp(t, tIn - 0.8, 0.3), 50); bigWord27(c, 'ILS NE SERAIENT PAS RESTÉS', 430, a2 * ramp(t, tIn + 0.4, 0.3), 56);
      bigWord27(c, 'DANS CE CHÂTIMENT HUMILIANT »', 500, a2 * ramp(t, tHu - 0.7, 0.3), 56, '#f6c453'); caption(c, 'Saba, verset 14', 570, a2, 28);
    },
  },
  // 10. the question to the viewer: do the jinn know the future? Yes or no? « No one knows the unseen except Allah » (An-Naml 65)
  question: {
    grade: 'rgba(240,215,185,0.06)',
    draw(c, t, d) {
      const tAv = at('question', 'l\'avenir', 0, 3.6), tOu = at('question', 'oui', 0, 4.6), tNo = at('question', 'non', 0, 5.4), tCo = at('question', 'coran', 0, 6.8), tNu = at('question', 'nul', 0, 7.8), tAl = at('question', 'allah', 0, 10.4);
      shots(c, t, [
        [0, (cc, q) => outFull46(cc, t, { sky: 'gold', to: 'dusk', k: seg(q, 0, tCo), sunA: 0.7, sunX: 260, sunY: 960, build: 0.7, stop: 1, z: lerp(1.3, 1.22, ease(seg(q, 0, tCo))), cx: 540, cy: 1120 })],
        [tCo - 0.3, (cc, q) => outFull46(cc, t, { sky: 'night', stars: 1, moonA: 0.9, moonX: 860, moonY: 700, build: 0.7, stop: 1, z: lerp(1.0, 1.05, ease(seg(q, 0, d - tCo))), cx: 540, cy: 960 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShade(c, a1 * 1.6);
      bigWord27(c, 'À TON AVIS…', 240, a1, 64); bigWord27(c, 'LES DJINNS CONNAISSENT-ILS', 340, a1, 56); bigWord27(c, 'L\'AVENIR ?', 430, a1 * ramp(t, tAv - 0.5, 0.3), 100, '#f6c453');
      [[340, 'OUI', tOu], [740, 'NON', tNo]].forEach(([x, s, tt]) => { const k = a1 * ramp(t, tt - 0.4, 0.3); if (k <= 0) return; c.save(); c.globalAlpha = k;
        c.fillStyle = 'rgba(8,10,20,0.55)'; c.beginPath(); c.roundRect(x - 140, 560, 280, 130, 26); c.fill(); c.strokeStyle = '#f6c453'; c.lineWidth = 4; c.stroke(); c.restore();
        textGlow(c, s, x, 626, '700 76px Lora', '#fff6e0', k, '#000', 12); });
      caption(c, 'réponds en commentaire', 760, a1 * ramp(t, tNo + 0.2, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); arabic(c, 'لا يعلم من في السماوات والأرض الغيب إلا الله', 240, a2, 62);
      bigWord27(c, '« NUL NE CONNAÎT L\'INVISIBLE,', 360, a2 * ramp(t, tNu - 0.5, 0.3), 58); bigWord27(c, 'SAUF ALLAH »', 450, a2 * ramp(t, tAl - 0.6, 0.3), 100, '#f6c453'); caption(c, 'An-Naml, verset 65', 530, a2, 30);
    },
  },
  // 11. the lesson: a mighty king, jinn at his service… and a simple termite showed the truth. Never believe those who claim to know your future: Allah alone knows it
  lesson: {
    grade: 'rgba(250,220,185,0.07)',
    draw(c, t, d) {
      const tRo = at('lesson', 'roi', 0, 0.8), tSe = at('lesson', 'service', 0, 2.6), tTe = at('lesson', 'termite', 0, 4.4), tVe = at('lesson', 'verite', 0, 5.8), tCr = at('lesson', 'crois', 0, 7.0), tPr = at('lesson', 'pretendent', 0, 8.6),
        tSu = at('lesson', 'seul', 0, 11.0), tCn = at('lesson', 'connait', 1, 12.0);
      shots(c, t, [
        [0, (cc, q) => hero46(cc, t, { still: true, sky: 'gold', k: 0, z: lerp(1.15, 1.22, ease(seg(q, 0, tTe))), cy: 1110 })],
        [tTe - 0.3, (cc, q) => staffFoot46(cc, t, { lamp: 0.8, eaten: 0.4, termites: 2, bigTermite: true, z: lerp(1.9, 2.0, ease(seg(q, 0, tCr - tTe))), cx: 470, cy: 1240 })],
        [tCr - 0.3, (cc, q) => outFull46(cc, t, { sky: 'night', stars: 1.2, moonA: 0.9, moonX: 860, moonY: 700, build: 0.7, stop: 1, z: lerp(1.0, 1.04, ease(seg(q, 0, tSu - tCr))), cx: 540, cy: 900 })],
        [tSu - 0.3, (cc, q) => outFull46(cc, t, { sky: 'dawn', to: 'gold', k: seg(q, 0, d - tSu), sunA: 0.9, sunX: 540, sunY: 960, build: 0.7, stop: 1, z: lerp(1.05, 1.0, ease(seg(q, 0, d - tSu))), cx: 540, cy: 980 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tTe - 0.4, 0.25)); quote46(c, 'UN ROI IMMENSE,', 'DES DJINNS À SON SERVICE…', a1, 260, 80, 62, ramp(t, tSe - 0.6, 0.3));
      const a2 = ramp(t, tTe - 0.3, 0.25) * (1 - ramp(t, tCr - 0.4, 0.25)); quote46(c, 'ET UNE SIMPLE TERMITE', 'A MONTRÉ LA VÉRITÉ', a2, 260, 70, 80, ramp(t, tVe - 0.6, 0.3));
      const a3 = ramp(t, tCr - 0.3, 0.25) * (1 - ramp(t, tSu - 0.4, 0.25)); quote46(c, 'NE CROIS JAMAIS CEUX QUI', 'PRÉTENDENT CONNAÎTRE TON AVENIR', a3, 260, 64, 54, ramp(t, tPr - 0.6, 0.3));
      const a4 = ramp(t, tSu - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a4 * 1.5); arabic(c, 'عالم الغيب', 240, a4, 120); bigWord27(c, 'SEUL ALLAH', 380, a4, 100, '#f6c453'); bigWord27(c, 'LE CONNAÎT', 470, a4 * ramp(t, tCn - 0.5, 0.3), 80);
    },
  },
  cta: {
    grade: 'rgba(240,200,160,0.05)',
    draw(c, t, d) {
      hero46(c, 60 + t, { still: true, z: lerp(1.36, 1.33, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaText46(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(240,200,160,0.05)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero46(c, 60 + cd + t, { still: true, z: lerp(1.33, 1.32, seg(t, 0, d - 0.8)) }); }
      else hero46(c, 0, { still: true });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaText46(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts46(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero46(c, 3, { still: true, z: 1.38, cy: 1170 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag46(c, 1);
      textS(c, 'IL EST MORT DEBOUT', 250, 1, '700 84px Lora', 84, '#fff6e0', 24);
      textGlow(c, 'ET PERSONNE NE LE SAVAIT', W / 2, 360, '700 70px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'pas même les djinns', W / 2, 455, 'italic 500 44px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'سليمان', 1660, 1, 130);
      textGlow(c, 'Le bâton de Soulayman · sourate Saba', W / 2, 1790, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
