
// ---------- episode 57 scenes
const GOLD57 = { sky: 'gold', to: 'dusk', k: 0.2, sun: { x: 140, y: 1090, a: 0.55 } };
const DAY57 = { sky: 'day', sun: { x: 900, y: 330, a: 0.35 } };
const DUSK57 = { sky: 'dusk', cloudSky: 'dusk', sun: { x: 120, y: 1150, a: 0.4 } };
const SCENES = {
  // 1. HOOK — they asked 'Issa for a table spread, sent down from the sky… and Allah answered: « I am sending it down »
  hook: {
    grade: 'rgba(250,225,200,0.04)',
    draw(c, t, d) {
      const tTa = at('hook', 'table', 0, 2.0), tDe = at('hook', 'descendue', 0, 3.0), tCi = at('hook', 'ciel', 0, 3.8), tAl = at('hook', 'allah', 0, 4.4), tFa = at('hook', 'faire', 0, 5.8), tDr = at('hook', 'descendre', 0, 6.3);
      const tk = 0.4 + 0.1 * ease(seg(t, 0, d));
      shots(c, t, [
        [0, (cc, q) => hero57(cc, t, { tk, z: lerp(1.0, 1.07, ease(seg(q, 0, tCi))), cy: 1250 })],
        [tCi - 0.3, (cc, q) => hero57(cc, t, { tk, z: lerp(2.0, 2.15, ease(seg(q, 0, tAl - tCi + 0.3))), cx: 540, cy: 1020, fg: false })],
        [tAl - 0.2, (cc, q) => hero57(cc, t, { tk, z: lerp(1.35, 1.28, ease(seg(q, 0, d - tAl))), cx: 540, cy: 1330 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = 1 - ramp(t, tAl - 0.45, 0.25);
      hookTexts57(c, a1 * (1 - seg(t, d - 0.35, d)), ramp(t, tDe - 0.5, 0.3));
      const a2 = fade57(t, tAl - 0.2, null, d); topShade(c, a2 * 1.9); seriesTag57(c, a2); arabic(c, 'إني منزلها عليكم', 250, a2, 92);
      bigWord27(c, 'ALLAH A RÉPONDU :', 370, a2, 62); bigWord27(c, '« JE VAIS LA FAIRE DESCENDRE »', 460, a2 * ramp(t, tFa - 0.5, 0.3), 54, '#f6c453');
    },
  },
  // 2. sura Al-Ma'ida, « the Table spread »; the open loop: that answer hid a condition… one single sentence that makes one tremble (blurred)
  promise: {
    grade: 'rgba(250,225,200,0.04)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.4), tMa = at('promise', "al-ma'ida", 0, 2.6), tTa = at('promise', 'table', 0, 3.6), tMs = at('promise', 'mais', 0, 4.8), tCd = at('promise', 'condition', 0, 6.4), tPh = at('promise', 'phrase', 0, 7.6), tTr = at('promise', 'trembler', 0, 8.8);
      const dk = ramp(t, tMs - 0.3, 1.2), sh = 0.25 * ramp(t, tTr - 0.1, 0.2) * (1 - ramp(t, tTr + 0.5, 0.5));
      shots(c, t, [
        [0, (cc, q) => galilee57(cc, t, NX57(GOLD57, { z: lerp(1.05, 1.1, ease(seg(q, 0, tMs))), cy: 1270, open: 0.5, gap: 0.5, items: push => { apostles57(push, t, { look: 0.3 }); issa57(push, t, { dua: true }); } }))],
        [tMs - 0.3, (cc, q) => galilee57(cc, t, NX57(GOLD57, { k: 0.2 + 0.5 * dk, z: lerp(1.9, 2.05, ease(seg(q, 0, d - tMs))), cx: 540, cy: 1360, open: 0.5, gap: 0.4, storm: 0.5 * dk, shake: sh, fg: false,
          items: push => { apostles57(push, t, { look: 0.2 }); issa57(push, t, { dua: true, rim: 0.6 }); }, dark: 0.25 * dk }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = fade57(t, 0.05, tMs, d); topShade(c, a0 * 1.8); seriesTag57(c, a0); arabic(c, 'المائدة', 250, a0, 120);
      bigWord27(c, "SOURATE AL-MA'IDA", 395, a0 * ramp(t, tMa - 0.5, 0.3), 76, '#f6c453'); caption(c, '« la Table servie » · une histoire du Coran', 470, a0 * ramp(t, tTa - 0.3, 0.3), 34);
      const a1 = fade57(t, tMs - 0.3, null, d); topShade(c, a1 * 1.9); seriesTag57(c, a1);
      cond57(c, a1 * ramp(t, tCd - 0.4, 0.4), 9, 250);
      bigWord27(c, 'UNE CONDITION…', 375, a1 * ramp(t, tCd - 0.5, 0.3), 84); bigWord27(c, 'UNE SEULE PHRASE', 470, a1 * ramp(t, tPh - 0.5, 0.3), 70, '#f6c453');
    },
  },
  // 3. 'Issa son of Maryam had faithful companions, the apostles: « We believe; bear witness that we are Muslims » (111)
  apostles: {
    grade: 'rgba(240,235,220,0.04)',
    draw(c, t, d) {
      const tIs = at('apostles', 'issa', 0, 0.3), tPa = at('apostles', 'paix', 0, 1.6), tCp = at('apostles', 'compagnons', 0, 3.0), tAp = at('apostles', 'apotres', 0, 4.4), tCr = at('apostles', 'croyons', 0, 6.4), tTe = at('apostles', 'temoin', 0, 7.6), tSo = at('apostles', 'soumis', 0, 9.0);
      const dist = Math.max(0, t + 0.3) * 64, lead = 100 + dist;
      shots(c, t, [
        [0, (cc, q) => galilee57(cc, t, NX57(DAY57, { z: 1.25, cx: lead - 20, cy: 1340, open: 0.12, items: push => walkers57(push, t, dist) }))],
        [tAp - 0.3, (cc, q) => galilee57(cc, t, NX57(DAY57, { z: 1.7, cx: lead - 420, cy: 1330, open: 0.12, fg: false, items: push => walkers57(push, t, dist) }))],
        [tCr - 0.3, (cc, q) => galilee57(cc, t, NX57(DAY57, { z: lerp(1.15, 1.05, ease(seg(q, 0, d - tCr))), cy: 1290, open: 0.15, items: push => { apostles57(push, t, { dua: t > tCr - 0.1 }); issa57(push, t, {}); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade57(t, 0.05, tAp, d); topShade(c, a1 * 1.8); arabic(c, 'عيسى ابن مريم', 250, a1, 96); bigWord27(c, 'ISSA, FILS DE MARYAM', 375, a1, 68, '#f6c453'); caption(c, 'paix sur lui', 450, a1 * ramp(t, tPa - 0.3, 0.3), 34);
      const a2 = fade57(t, tAp - 0.3, tCr, d); topShade(c, a2 * 1.8); arabic(c, 'الحواريون', 250, a2, 110); quote57(c, 'SES COMPAGNONS :', 'LES APÔTRES', a2, 380, 62, 96, 1);
      const a3 = fade57(t, tCr - 0.3, null, d); topShade(c, a3 * 1.8); arabic(c, 'آمنا واشهد بأننا مسلمون', 250, a3, 76);
      bigWord27(c, '« NOUS CROYONS', 370, a3, 80); bigWord27(c, 'SOIS TÉMOIN… »', 460, a3 * ramp(t, tTe - 0.4, 0.3), 70, '#f6c453'); caption(c, 'Al-Ma\'ida, verset 111', 530, a3 * ramp(t, tSo, 0.3), 30);
    },
  },
  // 4. « O 'Issa, can your Lord send down to us a table spread from the sky? » He said: « Fear Allah, if you are believers » (112)
  ask: {
    grade: 'rgba(240,235,220,0.04)',
    draw(c, t, d) {
      const tJo = at('ask', 'jour', 0, 0.4), tDm = at('ask', 'demanderent', 0, 1.4), tSe = at('ask', 'seigneur', 0, 3.4), tDe = at('ask', 'descendre', 0, 4.8), tTa = at('ask', 'table', 0, 6.6), tRe = at('ask', 'repondit', 0, 8.0), tCr = at('ask', 'craignez', 0, 8.8), tCy = at('ask', 'croyants', 0, 10.4);
      const askK = ramp(t, tDm - 0.3, 0.5) * (1 - ramp(t, tRe, 0.6)), iss = ramp(t, tCr - 0.4, 0.5);
      const P = push => { apostles57(push, t, { ask: 0, askK, look: 0.15 * ramp(t, tTa - 0.5, 0.6) }); issa57(push, t, { reach: 0.45 * iss, rim: iss }); };
      shots(c, t, [
        [0, (cc, q) => galilee57(cc, t, NX57(DAY57, { to: 'gold', k: 0.2, z: lerp(1.05, 1.1, ease(seg(q, 0, tSe))), cy: 1280, open: 0.18, items: P }))],
        [tSe - 0.3, (cc, q) => galilee57(cc, t, NX57(DAY57, { to: 'gold', k: 0.25, z: lerp(2.0, 2.1, ease(seg(q, 0, tRe - tSe))), cx: 420, cy: 1290, open: 0.18, fg: false, items: P }))],
        [tRe - 0.3, (cc, q) => galilee57(cc, t, NX57(DAY57, { to: 'gold', k: 0.3, z: lerp(2.3, 2.4, ease(seg(q, 0, d - tRe))), cx: 560, cy: 1275, open: 0.2, fg: false, items: P }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade57(t, 0.05, tSe, d); quote57(c, 'UN JOUR,', 'ILS LUI DEMANDÈRENT…', a1, 260, 96, 66, ramp(t, tDm - 0.4, 0.3));
      const a2 = fade57(t, tSe - 0.3, tRe, d); topShade(c, a2 * 1.8); arabic(c, 'هل يستطيع ربك أن ينزل علينا مائدة من السماء', 250, a2, 50);
      bigWord27(c, '« TON SEIGNEUR PEUT-IL', 365, a2, 62); bigWord27(c, 'FAIRE DESCENDRE DU CIEL', 450, a2 * ramp(t, tDe - 0.4, 0.3), 56, '#f6c453'); bigWord27(c, 'UNE TABLE SERVIE ? »', 530, a2 * ramp(t, tTa - 0.4, 0.3), 56, '#f6c453');
      const a3 = fade57(t, tRe - 0.3, null, d); topShade(c, a3 * 1.8); arabic(c, 'اتقوا الله إن كنتم مؤمنين', 250, a3, 80);
      bigWord27(c, '« CRAIGNEZ ALLAH', 370, a3 * ramp(t, tCr - 0.4, 0.3), 80); bigWord27(c, 'SI VOUS ÊTES CROYANTS »', 460, a3 * ramp(t, tCy - 0.5, 0.3), 62, '#f6c453'); caption(c, 'Al-Ma\'ida, verset 112', 530, a3 * ramp(t, tCy, 0.3), 30);
    },
  },
  // 5. they insisted: « We wish to eat from it, that our hearts be reassured, that we know you have told us the truth, and be its witnesses » (113) — the four reasons
  reasons: {
    grade: 'rgba(245,232,215,0.04)',
    draw(c, t, d) {
      const tIn = at('reasons', 'insisterent', 0, 0.4), tMa = at('reasons', 'manger', 0, 1.8), tRa = at('reasons', 'rassurer', 0, 2.8), tVr = at('reasons', 'vrai', 0, 5.0), tTe = at('reasons', 'temoins', 0, 6.6);
      const ks = [ramp(t, tMa - 0.2, 0.4), ramp(t, tRa - 0.2, 0.4), ramp(t, tVr - 0.2, 0.4), ramp(t, tTe - 0.2, 0.4)];
      const P = push => { apostles57(push, t, { look: 0.35, ask: 1, askK: 0.6 }); issa57(push, t, {}); };
      shots(c, t, [
        [0, (cc, q) => galilee57(cc, t, NX57(DAY57, { to: 'gold', k: 0.35, z: lerp(1.6, 1.55, ease(seg(q, 0, tRa))), cx: lerp(700, 640, ease(seg(q, 0, tRa))), cy: 1380, open: 0.25, fg: false, items: P }))],
        [tRa - 0.3, (cc, q) => galilee57(cc, t, NX57(DAY57, { to: 'gold', k: 0.4, z: lerp(1.2, 1.12, ease(seg(q, 0, tTe - tRa))), cx: lerp(500, 560, ease(seg(q, 0, tTe - tRa))), cy: 1320, open: 0.28, items: P }))],
        [tTe - 0.3, (cc, q) => galilee57(cc, t, NX57(DAY57, { to: 'gold', k: 0.45, z: lerp(1.02, 0.98, ease(seg(q, 0, d - tTe))), cy: 1260, open: 0.3, gap: 0.15, items: P }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a = fade57(t, 0.05, null, d); topShade(c, a * 1.9); arabic(c, 'نريد أن نأكل منها وتطمئن قلوبنا', 250, a, 62);
      bigWord27(c, 'ILS INSISTÈRENT', 370, a * ramp(t, tIn - 0.4, 0.3), 72, '#f6c453'); caption(c, 'Al-Ma\'ida, verset 113', 440, a * ramp(t, tIn, 0.3), 30);
      four57(c, ks, a * ramp(t, tMa - 0.6, 0.3), 620);
    },
  },
  // 6. 'Issa raised his hands; he prayed long, weeping (exegetes): « O Allah, our Lord, send down to us a table from the sky, a festival for the first of us and the last of us, and a sign from You » (114)
  dua: {
    grade: 'rgba(255,228,200,0.05)',
    draw(c, t, d) {
      const tLe = at('dua', 'leva', 0, 0.8), tMn = at('dua', 'mains', 0, 1.4), tSe = at('dua', 'selon', 0, 2.2), tPl = at('dua', 'pleurant', 0, 4.4), tAl = at('dua', 'allah', 0, 5.6), tTa = at('dua', 'table', 0, 8.6), tFe = at('dua', 'fete', 0, 9.8), tDr = at('dua', 'dernier', 0, 12.6), tSi = at('dua', 'signe', 0, 13.6), tTo = at('dua', 'toi', 0, 15.0);
      const up = ramp(t, tLe - 0.3, 0.7), op = lerp(0.3, 0.7, seg(t, 0, d)), gp = 0.6 * seg(t, tAl, d);
      const sky = { sky: 'gold', to: 'dusk', k: lerp(0.2, 0.55, seg(t, 0, d)), sun: { x: 140, y: lerp(1080, 1130, seg(t, 0, d)), a: 0.5 } };
      const I = (o2) => push => { apostles57(push, t, { look: 0.4 + 0.3 * seg(t, tAl, d), dua: t > tAl }); issa57(push, t, NX57({ armUp: up < 1 ? up : 0, dua: up >= 1, rim: 0.5 + 0.5 * gp }, o2)); };
      shots(c, t, [
        [0, (cc, q) => galilee57(cc, t, NX57(sky, { z: lerp(1.4, 1.5, ease(seg(q, 0, tSe))), cx: 540, cy: 1320, open: op, gap: gp, items: I({}) }))],
        [tSe - 0.3, (cc, q) => galilee57(cc, t, NX57(sky, { z: lerp(2.3, 2.4, ease(seg(q, 0, tAl - tSe))), cx: 540, cy: 1290, open: op, gap: gp, fg: false, items: I({ dua: true, armUp: 0 }) }))],
        [tAl - 0.3, (cc, q) => galilee57(cc, t, NX57(sky, { z: lerp(1.05, 1.0, ease(seg(q, 0, tFe - tAl))), cy: 1250, open: op, gap: gp, items: I({ dua: true, armUp: 0 }) }))],
        [tFe - 0.3, (cc, q) => galilee57(cc, t, NX57(sky, { z: lerp(1.5, 1.6, ease(seg(q, 0, tSi - tFe))), cx: 620, cy: 1400, open: op, gap: gp, fg: false, items: I({ dua: true, armUp: 0 }) }))],
        [tSi - 0.3, (cc, q) => galilee57(cc, t, NX57(sky, { z: lerp(1.15, 1.0, ease(seg(q, 0, d - tSi))), cx: 540, cy: 1150, open: op, gap: gp, items: I({ dua: true, armUp: 0 }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade57(t, 0.05, tSe, d); quote57(c, 'ALORS ISSA', 'LEVA LES MAINS', a1, 260, 84, 90, ramp(t, tMn - 0.5, 0.3));
      const a2 = fade57(t, tSe - 0.3, tAl, d); quote57(c, 'IL PRIA LONGTEMPS…', 'EN PLEURANT', a2, 260, 76, 84, ramp(t, tPl - 0.5, 0.3)); caption(c, 'selon les exégètes (Ibn Kathir)', 520, a2, 30);
      const a3 = fade57(t, tAl - 0.3, tFe, d); topShade(c, a3 * 1.9); arabic(c, 'اللهم ربنا أنزل علينا مائدة من السماء', 250, a3, 56);
      bigWord27(c, '« Ô ALLAH, NOTRE SEIGNEUR', 365, a3, 58); bigWord27(c, 'FAIS DESCENDRE UNE TABLE', 450, a3 * ramp(t, tTa - 0.6, 0.3), 58, '#f6c453');
      const a4 = fade57(t, tFe - 0.3, tSi, d); topShade(c, a4 * 1.9); arabic(c, 'تكون لنا عيدا لأولنا وآخرنا', 250, a4, 70);
      bigWord27(c, 'UNE FÊTE', 370, a4, 100, '#f6c453'); caption(c, 'pour le premier d\'entre nous comme pour le dernier', 460, a4 * ramp(t, tFe + 0.6, 0.3), 32);
      const a5 = fade57(t, tSi - 0.3, null, d); topShade(c, a5 * 1.9); arabic(c, 'وآية منك', 250, a5, 110);
      bigWord27(c, 'ET UN SIGNE', 380, a5, 86); bigWord27(c, 'VENANT DE TOI »', 470, a5 * ramp(t, tTo - 0.4, 0.3), 72, '#f6c453'); caption(c, 'Al-Ma\'ida, verset 114', 540, a5 * ramp(t, tTo, 0.3), 30);
    },
  },
  // 7. PROMISE KEPT — Allah answered: « I am sending it down to you; but whoever disbelieves afterwards, I will punish him with a punishment with which I punish no one among the worlds » (115)
  answer: {
    grade: 'rgba(240,225,215,0.05)',
    draw(c, t, d) {
      const tRe = at('answer', 'repondit', 0, 0.8), tOu = at('answer', 'oui', 0, 1.6), tDe = at('answer', 'descendre', 0, 3.0), tMs = at('answer', 'mais', 0, 4.6), tMe = at('answer', 'mecroira', 0, 6.4), tCh = at('answer', 'chatierai', 0, 7.8), tCm = at('answer', 'chatiment', 0, 8.6), tPe = at('answer', 'personne', 0, 10.2), tMo = at('answer', 'monde', 0, 11.0);
      const st = ramp(t, tMs - 0.3, 1.2), sh = 0.18 * ramp(t, tCh - 0.1, 0.2) * (1 - ramp(t, tCh + 0.4, 0.6));
      const sky = { sky: 'dusk', cloudSky: 'dusk', k: 0, sun: { x: 120, y: 1150, a: 0.35 * (1 - st) } };
      const P = push => { apostles57(push, t, { look: 0.7 * (1 - st), dua: st > 0.5, light: 1 - 0.3 * st }); issa57(push, t, { dua: true, rim: 1 - 0.5 * st }); };
      shots(c, t, [
        [0, (cc, q) => galilee57(cc, t, NX57(sky, { z: lerp(1.0, 1.04, ease(seg(q, 0, tOu))), cy: 1180, open: 0.75, gap: 0.8, light: { x: 540, a: 0.25, w: 360 }, items: P }))],
        [tOu - 0.3, (cc, q) => galilee57(cc, t, NX57(sky, { z: lerp(1.5, 1.6, ease(seg(q, 0, tMs - tOu))), cx: 540, cy: 1060, open: 0.8, gap: 1, fg: false, items: P }))],
        [tMs - 0.3, (cc, q) => galilee57(cc, t, NX57(sky, { z: lerp(1.3, 1.38, ease(seg(q, 0, tCh - tMs))), cx: 540, cy: 1330, open: 0.8, gap: 1 - 0.5 * st, storm: 0.7 * st, shake: sh, items: P, dark: 0.22 * st }))],
        [tCh - 0.3, (cc, q) => galilee57(cc, t, NX57(sky, { z: lerp(1.05, 0.98, ease(seg(q, 0, d - tCh))), cy: 1220, open: 0.8, gap: 0.5, storm: 0.8, shake: sh, items: P, dark: 0.28 }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade57(t, 0.05, tOu, d); quote57(c, 'ALLAH', 'RÉPONDIT…', a1, 260, 110, 84, ramp(t, tRe - 0.4, 0.3));
      const a2 = fade57(t, tOu - 0.3, tMs, d); topShade(c, a2 * 1.9); arabic(c, 'إني منزلها عليكم', 250, a2, 96);
      bigWord27(c, '« OUI, JE VAIS', 370, a2, 80); bigWord27(c, 'LA FAIRE DESCENDRE »', 460, a2 * ramp(t, tDe - 0.4, 0.3), 70, '#f6c453');
      const a3 = fade57(t, tMs - 0.3, tCh, d); topShade(c, a3 * 1.9); cond57(c, a3, 0, 250); caption(c, 'la condition', 330, a3, 30, '#f6c453');
      bigWord27(c, '« MAIS CELUI QUI', 410, a3, 72); bigWord27(c, 'MÉCROIRA ENSUITE… »', 500, a3 * ramp(t, tMe - 0.4, 0.3), 66, '#ffb070');
      const a4 = fade57(t, tCh - 0.3, null, d); topShade(c, a4 * 2); arabic(c, 'عذابا لا أعذبه أحدا من العالمين', 250, a4, 66);
      bigWord27(c, 'UN CHÂTIMENT', 370, a4 * ramp(t, tCm - 0.4, 0.3), 86); bigWord27(c, 'COMME PERSONNE AU MONDE', 460, a4 * ramp(t, tPe - 0.5, 0.3), 56, '#ffb070'); caption(c, 'Al-Ma\'ida, verset 115', 530, a4 * ramp(t, tMo, 0.3), 30);
    },
  },
  // 8. PEAK — most exegetes (Ibn Kathir): it came down, between two clouds, before their eyes; 'Issa asked that it be a mercy, not a trial
  descent: {
    grade: 'rgba(255,232,205,0.05)',
    draw(c, t, d) {
      const tPl = at('descent', 'plupart', 0, 0.6), tKa = at('descent', 'kathir', 0, 2.2), tDe = at('descent', 'descendit', 0, 3.0), tVr = at('descent', 'vraiment', 0, 3.8), tNu = at('descent', 'nuages', 0, 5.2), tYe = at('descent', 'yeux', 0, 6.4), tIs = at('descent', 'issa', 0, 7.0), tMi = at('descent', 'misericorde', 0, 8.6), tEp = at('descent', 'epreuve', 0, 10.0);
      const tk = ease(seg(t, tPl - 0.2, tIs - 0.2)), land = seg(tk, 0.97, 1);
      const sky = { sky: 'dusk', cloudSky: 'dusk', to: 'gold', k: 0.35, sun: { x: 120, y: 1150, a: 0.4 } };
      const TB = { k: tk, cover: 1, glow: 1, sky: 'dusk' };
      const P = push => { apostles57(push, t, { look: 0.9 - 0.3 * land, dua: land > 0.5 }); issa57(push, t, { dua: true, rim: 1 }); };
      shots(c, t, [
        [0, (cc, q) => galilee57(cc, t, NX57(sky, { z: lerp(1.0, 1.05, ease(seg(q, 0, tNu))), cy: 1220, open: 1, gap: 1, table: TB, items: P }))],
        [tNu - 0.3, (cc, q) => { const p = tablePt57(tk); galilee57(cc, t, NX57(sky, { z: 1.8, cx: 540, cy: Math.min(1420, p.y + 120), open: 1, gap: 1, table: TB, fg: false, items: P })); }],
        [tYe - 0.1, (cc, q) => galilee57(cc, t, NX57(sky, { z: lerp(1.15, 1.1, ease(seg(q, 0, tIs - tYe))), cy: 1300, open: 1, gap: 0.8, table: TB, items: P }))],
        [tIs - 0.3, (cc, q) => galilee57(cc, t, NX57(sky, { z: lerp(1.85, 1.95, ease(seg(q, 0, d - tIs))), cx: 540, cy: 1420, open: 1, gap: 0.7, table: TB, fg: false, items: P, light: { x: 540, a: 0.2, w: 300 } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      flashW(c, 0.18 * Math.sin(Math.PI * seg(t, tYe - 0.1, tYe + 0.5)));
      const a1 = fade57(t, 0.05, tNu, d); quote57(c, 'ELLE DESCENDIT', 'VRAIMENT', a1 * ramp(t, tDe - 0.6, 0.3), 260, 84, 96, ramp(t, tVr - 0.4, 0.3)); caption(c, 'selon la plupart des exégètes (Ibn Kathir)', 470, a1 * ramp(t, tPl - 0.2, 0.3), 30);
      const a2 = fade57(t, tNu - 0.3, tIs, d); quote57(c, 'ENTRE DEUX NUAGES', 'SOUS LEURS YEUX', a2, 260, 76, 80, ramp(t, tYe - 0.5, 0.3)); caption(c, 'selon les récits', 520, a2, 30);
      const a3 = fade57(t, tIs - 0.3, null, d); quote57(c, 'UNE MISÉRICORDE…', 'ET NON UNE ÉPREUVE', a3 * ramp(t, tMi - 0.5, 0.3), 260, 76, 76, ramp(t, tEp - 0.4, 0.3)); caption(c, 'la prière d\'Issa, selon les récits', 520, a3, 30);
    },
  },
  // 9. a report attributed to 'Ammar (at-Tirmidhi 3061): an instruction came with it: do not betray, keep nothing for the next day. But some hid some… and Allah punished them
  rule: {
    grade: 'rgba(240,225,210,0.05)',
    draw(c, t, d) {
      const tAm = at('rule', 'ammar', 0, 1.6), tCo = at('rule', 'consigne', 0, 2.6), tTr = at('rule', 'trahir', 0, 4.4), tGa = at('rule', 'garder', 0, 5.4), tLe = at('rule', 'lendemain', 0, 6.6), tCe = at('rule', 'certains', 0, 7.6), tCa = at('rule', 'cacherent', 0, 8.4), tCh = at('rule', 'chatia', 0, 10.0);
      const sk = { k: ease(seg(t, tCe - 0.2, tCa - 0.1)), back: ease(seg(t, tCa + 0.2, tCa + 1.0)) }, out = ramp(t, tCh - 0.2, 0.6);
      shots(c, t, [
        [0, (cc, q) => tableClose57(cc, t, { sky: 'dusk', cover: 1, glow: 0.8, s: lerp(2.3, 2.45, ease(seg(q, 0, tTr))) })],
        [tTr - 0.3, (cc, q) => galilee57(cc, t, NX57(DUSK57, { night: 0.3, z: lerp(1.2, 1.15, ease(seg(q, 0, tCe - tTr))), cy: 1330, open: 1, gap: 0.5, table: { k: 1, cover: 1, glow: 0.6 },
          items: push => { apostles57(push, t, { sitAll: true, look: 0.2 }); issa57(push, t, { reach: 0.4 }); } }))],
        [tCe - 0.3, (cc, q) => tableClose57(cc, t, { sky: 'dusk', night: 0.6, cover: 1, glow: 0.4, s: 2.45, sleeve: sk, dim: 0.5 })],
        [tCa + 1.1, (cc, q) => store57(cc, t, { z: lerp(1.6, 1.75, ease(seg(q, 0, d))), out })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade57(t, 0.05, tTr, d); quote57(c, 'UNE CONSIGNE', 'L\'ACCOMPAGNAIT', a1 * ramp(t, tCo - 0.6, 0.3), 260, 96, 70, ramp(t, tCo + 0.3, 0.3)); caption(c, 'selon un récit attribué au compagnon Ammar (at-Tirmidhi)', 520, a1 * ramp(t, tAm - 0.4, 0.3), 28);
      const a2 = fade57(t, tTr - 0.3, tCe, d); quote57(c, 'NE PAS TRAHIR', 'RIEN POUR LE LENDEMAIN', a2, 260, 86, 66, ramp(t, tGa - 0.4, 0.3));
      const a3 = fade57(t, tCe - 0.3, tCh, d); quote57(c, 'MAIS CERTAINS', 'EN CACHÈRENT…', a3, 260, 86, 90, ramp(t, tCa - 0.4, 0.3));
      const a4 = fade57(t, tCh - 0.3, null, d); quote57(c, '… ET ALLAH', 'LES CHÂTIA', a4, 260, 80, 100, 1);
    },
  },
  // 10. the question to the viewer: what was on the table? bread? fruit? fish? The Qur'an does not say; the reports: bread and fish, or bread and meat. Allah knows best
  question: {
    grade: 'rgba(250,228,205,0.04)',
    draw(c, t, d) {
      const tTa = at('question', 'table', 0, 2.2), tPa = at('question', 'pain', 0, 3.0), tFr = at('question', 'fruits', 0, 3.8), tPo = at('question', 'poisson', 0, 4.6), tCo = at('question', 'coran', 0, 5.6), tRe = at('question', 'recits', 0, 7.0), tP2 = at('question', 'poisson', 1, 8.6), tVi = at('question', 'viande', 0, 10.0), tAl = at('question', 'allah', 0, 10.8), tMi = at('question', 'mieux', 0, 11.6);
      const lift = ramp(t, tRe - 0.2, 1.0);
      shots(c, t, [
        [0, (cc, q) => tableClose57(cc, t, { sky: 'gold', cover: 1, lift, glow: 0.7, s: lerp(2.3, 2.45, ease(seg(q, 0, tRe))) })],
        [tRe - 0.3, (cc, q) => tableClose57(cc, t, { sky: 'gold', cover: 1, lift, glow: 0.9, s: lerp(2.7, 2.8, ease(seg(q, 0, tAl - tRe))), y: 1260 })],
        [tAl - 0.3, (cc, q) => galilee57(cc, t, NX57(GOLD57, { z: lerp(1.1, 1.05, ease(seg(q, 0, d - tAl))), cy: 1300, open: 1, gap: 0.6, table: { k: 1, cover: 0, glow: 0.6 },
          items: push => { apostles57(push, t, { sitAll: true, look: 0.1 }); issa57(push, t, {}); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade57(t, 0.1, tCo, d); quote57(c, 'SELON TOI…', 'QU\'Y AVAIT-IL DESSUS ?', a1, 260, 96, 62, ramp(t, tTa - 0.5, 0.3)); caption(c, 'réponds en commentaire', 470, a1 * ramp(t, tTa, 0.3), 32);
      guess57(c, [ramp(t, tPa - 0.2, 0.25), ramp(t, tFr - 0.2, 0.25), ramp(t, tPo - 0.2, 0.25)], a1, 600);
      const a2 = fade57(t, tCo - 0.3, tRe, d); quote57(c, 'LE CORAN', 'NE LE DIT PAS', a2, 260, 96, 84, ramp(t, tCo + 0.3, 0.3));
      const a3 = fade57(t, tRe - 0.3, tAl, d); quote57(c, 'PAIN ET POISSON', 'OU PAIN ET VIANDE', a3, 260, 80, 70, ramp(t, tVi - 0.5, 0.3)); caption(c, 'selon les récits (Ibn Kathir ; Ammar, at-Tirmidhi)', 520, a3, 30);
      const a4 = fade57(t, tAl - 0.3, null, d); topShade(c, a4 * 1.8); arabic(c, 'والله أعلم', 250, a4, 110); bigWord27(c, 'ALLAH SAIT MIEUX', 390, a4 * ramp(t, tMi - 0.5, 0.3), 82, '#f6c453');
    },
  },
  // 11. the lesson: they received a meal from the sky. You, every day, Allah sends you your share. Eat, give thanks… and trust Him for tomorrow
  lesson: {
    grade: 'rgba(255,230,200,0.05)',
    draw(c, t, d) {
      const tRe = at('lesson', 'repas', 0, 1.0), tCi = at('lesson', 'ciel', 0, 2.0), tTo = at('lesson', 'toi', 0, 2.6), tPa = at('lesson', 'part', 0, 4.8), tMa = at('lesson', 'mange', 0, 5.4), tRm = at('lesson', 'remercie', 0, 6.0), tCo = at('lesson', 'confiance', 0, 7.4), tDe = at('lesson', 'demain', 0, 8.2);
      shots(c, t, [
        [0, (cc, q) => hero57(cc, t, { tk: 1, z: lerp(1.15, 1.22, ease(seg(q, 0, tTo))), cx: 540, cy: 1360, table: { k: 1, cover: 0, glow: 0.8 } })],
        [tTo - 0.3, (cc, q) => daily57(cc, t, { z: lerp(2.0, 2.15, ease(seg(q, 0, tMa - tTo))), cx: 700, cy: 1420 })],
        [tMa - 0.3, (cc, q) => galilee57(cc, t, { sky: 'dawn', to: 'gold', k: 0.3, sun: { x: 860, y: lerp(1150, 1080, seg(q, 0, d - tMa)), a: 0.8 }, z: lerp(1.1, 1.0, ease(seg(q, 0, d - tMa))), cy: 1250, open: 0.6, gap: 0.3,
          items: push => apostles57(push, t, { only: () => false })})],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade57(t, 0.1, tTo, d); quote57(c, 'EUX ONT REÇU', 'UN REPAS VENU DU CIEL', a1, 260, 84, 62, ramp(t, tRe - 0.4, 0.3));
      const a2 = fade57(t, tTo - 0.3, tMa, d); quote57(c, 'ET TOI, CHAQUE JOUR…', 'ALLAH T\'ENVOIE TA PART', a2, 260, 68, 62, ramp(t, tPa - 0.6, 0.3));
      const a3 = fade57(t, tMa - 0.3, null, d); topShade(c, a3 * 1.9); arabic(c, 'وأنت خير الرازقين', 250, a3, 96);
      bigWord27(c, 'MANGE, REMERCIE…', 370, a3, 74); bigWord27(c, 'ET FAIS-LUI CONFIANCE', 455, a3 * ramp(t, tCo - 0.5, 0.3), 62, '#f6c453'); bigWord27(c, 'POUR DEMAIN', 535, a3 * ramp(t, tDe - 0.4, 0.3), 62, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(250,225,200,0.04)',
    draw(c, t, d) {
      hero57(c, 60 + t, { z: lerp(1.1, 1.04, seg(t, 0, d)), cy: 1250 });
      c.fillStyle = 'rgba(6,8,18,0.34)'; c.fillRect(0, 0, W, H);
      ctaText57(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(250,225,200,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero57(c, 60 + cd + t, { z: lerp(1.04, 1.0, seg(t, 0, d - 0.8)), cy: 1250 }); }
      else hero57(c, 0, { tk: 0.4, z: 1.0, cy: 1250 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.34 * k})`; c.fillRect(0, 0, W, H);
      ctaText57(c, k);
      flashW(c, 0.2 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts57(c, 1, 0); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero57(c, 3.0, { tk: 0.55, z: 1.15, cx: 540, cy: 1250 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.9)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag57(c, 1);
      arabic(c, 'المائدة', 290, 1, 170);
      textGlow(c, 'Une table servie', W / 2, 440, 'italic 500 66px Lora', '#fff6e0', 1, '#000', 22);
      textGlow(c, 'descendue du ciel', W / 2, 520, 'italic 500 66px Lora', '#fff6e0', 1, '#000', 22);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.88)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      textS(c, 'LA TABLE SERVIE', 1700, 1, '700 80px Lora', 80, '#f6c453', 22);
      textGlow(c, 'sourate Al-Ma\'ida, versets 111 à 115', W / 2, 1790, 'italic 500 42px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
