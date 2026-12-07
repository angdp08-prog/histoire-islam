
// ---------- episode 58 scenes
const NIGHT58 = { sky: 'night', night: 1, moon: { x: 820, y: 520 } };
const DAY58 = { sky: 'day', sun: { x: 880, y: 640, a: 0.35 } };
const DAWN58 = { sky: 'dawn', to: 'gold', k: 0.3, sun: { x: 900, y: 1150, a: 0.7 } };
const DUSK58 = { sky: 'gold', to: 'dusk', k: 0.4, sun: { x: 140, y: 1110, a: 0.5 } };
// a calligraphy card over a blurred background (used when the words are the Prophet's ﷺ: he is never shown)
function card58(c, bg, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; blurLayer(c, 14, bc => bg(bc), 2); c.restore(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = `rgba(8,8,16,${0.35 * a})`; c.fillRect(0, 0, W, H); }
const SCENES = {
  // 1. HOOK — ten thousand men surrounded Medina… and, in a single night, a wind made them flee (Al-Ahzab 9)
  hook: {
    grade: 'rgba(200,210,255,0.03)',
    draw(c, t, d) {
      const tMi = at('hook', 'mille', 0, 0.5), tMe = at('hook', 'medine', 0, 2.0), tSe = at('hook', 'seule', 0, 3.4), tVe = at('hook', 'vent', 0, 4.4), tFu = at('hook', 'fuir', 0, 5.4);
      const w = ease(seg(t, tVe - 0.2, tFu + 1.2));
      shots(c, t, [
        [0, (cc, q) => hero58(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tSe))), cy: 1250 })],
        [tSe - 0.3, (cc, q) => hero58(cc, t, { wind: w, z: lerp(2.3, 2.4, ease(seg(q, 0, d - tSe))), cx: 560, cy: 1290, fg: false, shake: 0.12 * w })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts58(c, 1 - ramp(t, tSe - 0.55, 0.25), ramp(t, tMe - 0.5, 0.3));
      const a2 = fade58(t, tSe - 0.3, null, d); topShade(c, a2 * 1.9); seriesTag58(c, a2); arabic(c, 'فأرسلنا عليهم ريحا', 250, a2, 92);
      bigWord27(c, 'EN UNE SEULE NUIT…', 370, a2, 68); bigWord27(c, 'UN VENT LES A FAIT FUIR', 460, a2 * ramp(t, tVe - 0.4, 0.3), 62, '#f6c453');
    },
  },
  // 2. sura Al-Ahzab, « the Confederates »; the open loop: before that wind, there was a rock… that no one could break (blurred)
  promise: {
    grade: 'rgba(245,232,215,0.04)',
    draw(c, t, d) {
      const tCo = at('promise', 'coran', 0, 1.4), tSo = at('promise', 'sourate', 0, 2.4), tCl = at('promise', 'coalises', 0, 4.2), tMs = at('promise', 'mais', 0, 5.0), tRo = at('promise', 'rocher', 0, 7.0), tPe = at('promise', 'personne', 0, 8.0), tBr = at('promise', 'briser', 0, 9.4);
      shots(c, t, [
        [0, (cc, q) => map58(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tMs))), trench: 0, coming: ease(seg(t, tSo, tMs + 0.3)) })],
        [tMs - 0.3, (cc, q) => rock58(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, d - tMs))), cy: 1350, blur: lerp(14, 6, seg(q, 0, d - tMs)), hits: 0 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = fade58(t, 0.05, tMs, d); topShade(c, a0 * 1.8); seriesTag58(c, a0); arabic(c, 'الأحزاب', 250, a0, 120);
      bigWord27(c, 'SOURATE AL-AHZAB', 395, a0 * ramp(t, tSo - 0.4, 0.3), 76, '#f6c453'); caption(c, '« les Coalisés » · une histoire du Coran', 470, a0 * ramp(t, tCl - 0.4, 0.3), 34);
      const a1 = fade58(t, tMs - 0.3, null, d); quote58(c, 'MAIS AVANT CE VENT…', 'UN ROCHER', a1, 260, 66, 100, ramp(t, tRo - 0.4, 0.3)); seriesTag58(c, a1);
      caption(c, 'que personne n\'arrivait à briser', 500, a1 * ramp(t, tPe - 0.3, 0.3), 40, '#f6c453');
    },
  },
  // 3. year 5 AH: Quraysh and several tribes ally to crush Medina; (récits) Salman the Persian proposes an idea unknown to the Arabs: digging a trench
  idea: {
    grade: 'rgba(245,232,215,0.04)',
    draw(c, t, d) {
      const tHe = at('idea', 'hegire', 0, 1.4), tQu = at('idea', 'quraysh', 0, 2.2), tEc = at('idea', 'ecraser', 0, 4.4), tSe = at('idea', 'selon', 0, 5.6), tSa = at('idea', 'salman', 0, 6.6), tId = at('idea', 'idee', 0, 8.4), tAr = at('idea', 'arabes', 0, 9.6), tCr = at('idea', 'creuser', 0, 10.4), tFo = at('idea', 'fosse', 0, 11.0);
      shots(c, t, [
        [0, (cc, q) => map58(cc, t, { z: lerp(1.05, 1.1, ease(seg(q, 0, tSe))), coming: ease(seg(t, tQu - 0.2, tEc + 0.4)) })],
        [tSe - 0.3, (cc, q) => council58(cc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, tCr - tSe))), cy: 1400, line: ease(seg(t, tId, tCr + 0.2)), point: ramp(t, tSa, 0.5) })],
        [tCr - 0.3, (cc, q) => map58(cc, t, { z: lerp(1.25, 1.35, ease(seg(q, 0, d - tCr))), coming: 1, trench: ease(seg(t, tCr - 0.1, tFo + 0.8)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade58(t, 0.05, tSe, d); quote58(c, 'AN 5 DE L\'HÉGIRE', 'QURAYSH ET LES TRIBUS', a1, 260, 76, 62, ramp(t, tQu - 0.4, 0.3)); caption(c, 's\'allient pour écraser Médine', 500, a1 * ramp(t, tEc - 0.4, 0.3), 36);
      const a2 = fade58(t, tSe - 0.3, tCr, d); quote58(c, 'SALMAN LE PERSE', 'UNE IDÉE INCONNUE', a2, 260, 76, 66, ramp(t, tId - 0.4, 0.3)); caption(c, 'selon les récits (Ibn Ishaq)', 500, a2, 30);
      const a3 = fade58(t, tCr - 0.3, null, d); topShade(c, a3 * 1.8); arabic(c, 'الخندق', 250, a3, 120); bigWord27(c, 'CREUSER UN FOSSÉ', 390, a3 * ramp(t, tFo - 0.4, 0.3), 80, '#f6c453');
    },
  },
  // 4. north of the city, in the cold and hunger, the companions dig day and night; the Prophet ﷺ carries the earth with them (Bukhari 2837, never shown); « O Allah, true life is the life of the Hereafter » (Bukhari 2834)
  dig: {
    grade: 'rgba(235,235,245,0.04)',
    draw(c, t, d) {
      const tNo = at('dig', 'nord', 0, 0.6), tFr = at('dig', 'froid', 0, 2.0), tFa = at('dig', 'faim', 0, 2.8), tCm = at('dig', 'compagnons', 0, 3.6), tJo = at('dig', 'jour', 0, 5.0), tPr = at('dig', 'prophete', 0, 6.0), tPo = at('dig', 'porte', 0, 8.4), tCh = at('dig', 'chantent', 0, 10.4), tAl = at('dig', 'allah', 0, 11.4), tVi = at('dig', 'vie', 0, 12.4), tDe = at('dig', 'au-dela', 0, 13.6);
      const dig = lerp(0.35, 1, ease(seg(t, 0, d))), sky = { sky: 'dawn', to: 'day', k: seg(t, 0, d), sun: { x: 900, y: lerp(1180, 1000, seg(t, 0, d)), a: 0.6 } };
      const P = push => { diggers58(push, t, { dig }); carriers58(push, t, {}); };
      shots(c, t, [
        [0, (cc, q) => fosse58(cc, t, NX58(sky, { dig, z: lerp(1.0, 1.05, ease(seg(q, 0, tCm))), cy: 1300, items: P }))],
        [tCm - 0.3, (cc, q) => fosse58(cc, t, NX58(sky, { dig, z: lerp(2.2, 2.3, ease(seg(q, 0, tPr - tCm))), cx: lerp(380, 460, seg(q, 0, tPr - tCm)), cy: 1440, fg: false, items: P }))],
        [tPr - 0.3, (cc, q) => card58(cc, bc => fosse58(bc, t, NX58(sky, { dig, z: 1.4, cx: 540, cy: 1400, fg: false })), 1)],
        [tCh - 0.3, (cc, q) => fosse58(cc, t, NX58(sky, { dig, z: lerp(1.5, 1.4, ease(seg(q, 0, d - tCh))), cx: 760, cy: 1430, items: P }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade58(t, 0.05, tCm, d); quote58(c, 'AU NORD DE LA VILLE', 'DANS LE FROID ET LA FAIM', a1, 260, 70, 62, ramp(t, tFr - 0.4, 0.3));
      const a2 = fade58(t, tCm - 0.3, tPr, d); quote58(c, 'ILS CREUSENT', 'JOUR ET NUIT', a2, 260, 84, 84, ramp(t, tJo - 0.4, 0.3));
      const a3 = fade58(t, tPr - 0.3, tCh, d); if (a3 > 0) { arabic(c, 'صلى الله عليه وسلم', 600, a3, 80); bigWord27(c, 'LE PROPHÈTE', 760, a3, 84); caption(c, 'paix et bénédictions sur lui', 840, a3, 36);
        bigWord27(c, 'PORTE LA TERRE', 980, a3 * ramp(t, tPo - 0.4, 0.3), 78, '#f6c453'); bigWord27(c, 'AVEC EUX', 1070, a3 * ramp(t, tPo, 0.3), 78, '#f6c453'); caption(c, 'Sahih al-Bukhari 2837', 1150, a3 * ramp(t, tPo + 0.4, 0.3), 28); }
      const a4 = fade58(t, tCh - 0.3, null, d); topShade(c, a4 * 1.9); arabic(c, 'اللهم لا عيش إلا عيش الآخرة', 250, a4, 66);
      bigWord27(c, '« Ô ALLAH, LA VRAIE VIE', 370, a4 * ramp(t, tAl - 0.4, 0.3), 62); bigWord27(c, 'C\'EST CELLE DE L\'AU-DELÀ »', 455, a4 * ramp(t, tVi - 0.2, 0.3), 58, '#f6c453'); caption(c, 'leur chant en creusant · Bukhari 2834', 525, a4 * ramp(t, tDe, 0.3), 28);
    },
  },
  // 5. PROMISE KEPT — a huge rock blocks the trench; no pickaxe can break it; they fetch the Prophet ﷺ (hungry, a stone tied on his belly); he takes the pickaxe, strikes… and the rock crumbles like sand (Bukhari 4101)
  rock: {
    grade: 'rgba(245,235,220,0.04)',
    draw(c, t, d) {
      const tSo = at('rock', 'soudain', 0, 0.3), tRo = at('rock', 'rocher', 0, 1.4), tBl = at('rock', 'bloque', 0, 2.0), tAu = at('rock', 'aucune', 0, 3.4), tBo = at('rock', 'bout', 0, 5.0), tVa = at('rock', 'chercher', 0, 5.8), tPr = at('rock', 'prophete', 0, 6.6), tFa = at('rock', 'faim', 0, 7.6), tPi = at('rock', 'pierre', 0, 8.2), tVe = at('rock', 'ventre', 0, 9.6), tPd = at('rock', 'prend', 0, 10.4), tFr = at('rock', 'frappe', 0, 11.6), tR2 = at('rock', 'rocher', 1, 12.6), tEf = at('rock', 'effondre', 0, 13.2), tSa = at('rock', 'sable', 0, 14.2);
      const hits = ramp(t, tAu - 0.6, 0.3) * (1 - ramp(t, tVa - 0.3, 0.3)), call = ramp(t, tVa - 0.2, 0.5);
      const strike = seg(t, tFr - 0.55, tFr), impact = Math.max(0, 1 - Math.abs(t - tFr) / 0.35) * (t > tFr - 0.1 ? 1 : 0), crack = ramp(t, tFr, 0.4), crumble = ease(seg(t, tEf - 0.3, tSa + 0.4));
      shots(c, t, [
        [0, (cc, q) => rock58(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tAu))), cy: 1350, hits: 0 })],
        [tAu - 0.3, (cc, q) => rock58(cc, t, { z: lerp(1.25, 1.3, ease(seg(q, 0, tVa - tAu))), cx: 560, cy: 1420, hits, hitShake: hits * 0.3 })],
        [tVa - 0.3, (cc, q) => rock58(cc, t, { z: lerp(1.0, 0.98, ease(seg(q, 0, tFa - tVa))), cy: 1350, call })],
        [tFa - 0.3, (cc, q) => card58(cc, bc => rock58(bc, t, { z: 1.1, cy: 1350, call: 1 }), 1)],
        [tPd - 0.3, (cc, q) => rock58(cc, t, { z: lerp(1.05, 1.15, ease(seg(q, 0, d - tPd))), cy: 1400, call: 1, strike, impact, crack, crumble, shake: 0.4 * impact })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      flashW(c, 0.3 * impact);
      const a1 = fade58(t, 0.05, tAu, d); quote58(c, 'SOUDAIN…', 'UN ROCHER IMMENSE', a1, 260, 84, 76, ramp(t, tRo - 0.4, 0.3));
      const a2 = fade58(t, tAu - 0.3, tVa, d); quote58(c, 'AUCUNE PIOCHE', 'N\'EN VIENT À BOUT', a2, 260, 80, 70, ramp(t, tBo - 0.5, 0.3));
      const a3 = fade58(t, tVa - 0.3, tFa, d); quote58(c, 'ON VA CHERCHER', 'LE PROPHÈTE', a3, 260, 76, 84, ramp(t, tPr - 0.4, 0.3)); caption(c, 'paix et bénédictions sur lui', 500, a3 * ramp(t, tPr, 0.3), 32);
      const a4 = fade58(t, tFa - 0.3, tPd, d); if (a4 > 0) { bigWord27(c, 'IL A FAIM', 760, a4, 96); bigWord27(c, 'UNE PIERRE ATTACHÉE', 900, a4 * ramp(t, tPi - 0.4, 0.3), 70, '#f6c453'); bigWord27(c, 'SUR LE VENTRE', 990, a4 * ramp(t, tPi - 0.1, 0.3), 70, '#f6c453');
        caption(c, 'trois jours sans manger · Sahih al-Bukhari 4101', 1080, a4 * ramp(t, tVe, 0.3), 30); }
      const a5 = fade58(t, tPd - 0.3, null, d); quote58(c, 'IL FRAPPE…', 'COMME DU SABLE', a5 * ramp(t, tFr - 0.6, 0.3), 260, 96, 90, ramp(t, tSa - 0.5, 0.3)); caption(c, 'Sahih al-Bukhari 4101', 500, a5 * ramp(t, tSa, 0.3), 30);
    },
  },
  // 6. then the army arrives: ten thousand men (récits); before the trench, they stop, stunned: they had never seen that
  arrive: {
    grade: 'rgba(250,228,205,0.04)',
    draw(c, t, d) {
      const tAr = at('arrive', 'armee', 0, 0.8), tMi = at('arrive', 'mille', 0, 2.2), tRe = at('arrive', 'recits', 0, 3.6), tDe = at('arrive', 'devant', 0, 4.4), tFo = at('arrive', 'fosse', 0, 5.0), tAt = at('arrive', 'arretent', 0, 5.8), tSt = at('arrive', 'stupefaits', 0, 6.6), tJa = at('arrive', 'jamais', 0, 7.8);
      const army = ease(seg(t, 0, tDe)), camp = ease(seg(t, tMi - 0.5, tDe + 1)), rk = seg(t, tDe - 1.2, tAt + 0.3);
      shots(c, t, [
        [0, (cc, q) => fosse58(cc, t, NX58(DUSK58, { army, camp: camp * 0.6, fires: 0, z: lerp(1.6, 1.7, ease(seg(q, 0, tDe))), cx: 700, cy: 1290, fg: false }))],
        [tDe - 0.3, (cc, q) => fosse58(cc, t, NX58(DUSK58, { camp: 0.6, fires: 0.1, z: lerp(1.9, 2.0, ease(seg(q, 0, tSt - tDe))), cx: 560, cy: 1420, fg: false, items: push => riders58(push, t, rk) }))],
        [tSt - 0.3, (cc, q) => fosse58(cc, t, NX58(DUSK58, { camp: 0.7, fires: 0.2, z: lerp(1.1, 1.05, ease(seg(q, 0, d - tSt))), cy: 1330, items: push => { riders58(push, t, 1); watchers58(push, t, {}); } }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade58(t, 0.05, tDe, d); quote58(c, 'L\'ARMÉE ARRIVE', '10 000 HOMMES', a1, 260, 80, 100, ramp(t, tMi - 0.4, 0.3)); caption(c, 'selon les récits (Ibn Ishaq)', 500, a1 * ramp(t, tRe - 0.3, 0.3), 30);
      const a2 = fade58(t, tDe - 0.3, tSt, d); quote58(c, 'DEVANT LE FOSSÉ…', 'ILS S\'ARRÊTENT', a2, 260, 76, 84, ramp(t, tAt - 0.4, 0.3));
      const a3 = fade58(t, tSt - 0.3, null, d); quote58(c, 'STUPÉFAITS :', 'JAMAIS VU ÇA', a3, 260, 80, 92, ramp(t, tJa - 0.4, 0.3)); caption(c, '« une ruse que les Arabes ne connaissaient pas », selon les récits', 500, a3 * ramp(t, tJa + 0.3, 0.3), 26);
    },
  },
  // 7. the siege begins; the Qur'an describes those days: « eyes shifted, and hearts reached the throats » (Al-Ahzab 10)
  fear: {
    grade: 'rgba(200,210,250,0.04)',
    draw(c, t, d) {
      const tSi = at('fear', 'siege', 0, 0.4), tCo = at('fear', 'coran', 0, 1.6), tRe = at('fear', 'regards', 0, 3.6), tTr = at('fear', 'troublerent', 0, 4.4), tCe = at('fear', 'coeurs', 0, 5.6), tGo = at('fear', 'gorges', 0, 7.0);
      const fires = lerp(0.4, 1, ease(seg(t, 0, tCo + 1))), beat = 0.1 * ramp(t, tCe - 0.2, 0.3) * Math.pow(Math.max(0, Math.sin(t * 7.5)), 8);
      shots(c, t, [
        [0, (cc, q) => fosse58(cc, t, NX58(NIGHT58, { camp: 1, fires, z: lerp(1.0, 1.08, ease(seg(q, 0, tRe))), cy: 1270, items: push => watchers58(push, t, { night: 1, only: i => i < 4 }) }))],
        [tRe - 0.3, (cc, q) => fosse58(cc, t, NX58(NIGHT58, { camp: 1, fires: 1, z: lerp(2.0, 2.15, ease(seg(q, 0, tCe - tRe))), cx: 700, cy: 1290, fg: false }))],
        [tCe - 0.3, (cc, q) => fosse58(cc, t, NX58(NIGHT58, { camp: 1, fires: 1, z: lerp(1.5, 1.6 + beat, ease(seg(q, 0, d - tCe))), cx: 300, cy: 1560, fg: false, dark: 0.15, items: push => watchers58(push, t, { night: 1, sit: true }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade58(t, 0.05, tRe, d); quote58(c, 'LE SIÈGE', 'COMMENCE', a1, 260, 96, 96, ramp(t, tSi + 0.2, 0.3)); caption(c, 'chaque nuit, les feux de leur camp', 500, a1 * ramp(t, tCo, 0.3), 32);
      const a2 = fade58(t, tRe - 0.3, null, d); topShade(c, a2 * 1.9); arabic(c, 'وإذ زاغت الأبصار وبلغت القلوب الحناجر', 250, a2, 54);
      bigWord27(c, '« LES REGARDS SE TROUBLÈRENT', 365, a2, 56); bigWord27(c, 'LES CŒURS REMONTÈRENT', 450, a2 * ramp(t, tCe - 0.4, 0.3), 64, '#f6c453'); bigWord27(c, 'AUX GORGES »', 535, a2 * ramp(t, tGo - 0.4, 0.3), 64, '#f6c453'); caption(c, 'Al-Ahzab, verset 10', 605, a2 * ramp(t, tGo, 0.3), 30);
    },
  },
  // 8. but the believers say: « This is what Allah and His Messenger promised us »; it only increased their faith (22); the Prophet ﷺ prays: « O Allah, defeat the confederates » (Bukhari 2933)
  faith: {
    grade: 'rgba(220,220,250,0.04)',
    draw(c, t, d) {
      const tCr = at('faith', 'croyants', 0, 0.8), tVo = at('faith', 'voila', 0, 1.8), tPm = at('faith', 'promis', 0, 5.0), tFo = at('faith', 'foi', 0, 6.4), tAu = at('faith', 'augmenter', 0, 7.6), tPr = at('faith', 'prophete', 0, 8.6), tIn = at('faith', 'invoque', 0, 9.2), tAl = at('faith', 'allah', 0, 10.0), tDe = at('faith', 'deroute', 0, 11.2), tCo = at('faith', 'coalises', 0, 12.0);
      const lit = ramp(t, tFo - 0.3, 1.0);
      shots(c, t, [
        [0, (cc, q) => fosse58(cc, t, NX58(NIGHT58, { camp: 1, fires: 1, z: lerp(1.35, 1.42, ease(seg(q, 0, tFo))), cx: 540, cy: 1560, items: push => watchers58(push, t, { night: 1, dua: t > tVo, light: 0.55 + 0.35 * lit }), post: cc => lightFromAbove(cc, t, 540, 0.12 * lit, 700) }))],
        [tFo - 0.3, (cc, q) => fosse58(cc, t, NX58(NIGHT58, { camp: 1, fires: 1, z: lerp(1.05, 1.0, ease(seg(q, 0, tPr - tFo))), cy: 1330, items: push => watchers58(push, t, { night: 1, dua: true, armUp: 0.6, light: 0.9 }), post: cc => lightFromAbove(cc, t, 540, 0.14, 900) }))],
        [tPr - 0.3, (cc, q) => medina52(cc, t, { sky: 'night', night: 1, moon: { x: 300, y: 520, r: 34, ph: 0.72 }, lamps: 0.6, mat: false, z: lerp(1.0, 1.05, ease(seg(q, 0, d - tPr))), cy: 1250, dark: 0.15 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade58(t, 0.05, tFo, d); topShade(c, a1 * 1.9); arabic(c, 'هذا ما وعدنا الله ورسوله', 250, a1 * ramp(t, tVo - 0.4, 0.3), 70);
      bigWord27(c, 'MAIS LES CROYANTS DISENT :', 365, a1, 50); bigWord27(c, '« VOILÀ CE QU\'ALLAH', 445, a1 * ramp(t, tVo - 0.3, 0.3), 62, '#f6c453'); bigWord27(c, 'NOUS AVAIT PROMIS »', 525, a1 * ramp(t, tPm - 0.6, 0.3), 62, '#f6c453');
      const a2 = fade58(t, tFo - 0.3, tPr, d); quote58(c, 'ET LEUR FOI', 'NE FAIT QU\'AUGMENTER', a2, 260, 90, 70, ramp(t, tAu - 0.5, 0.3)); caption(c, 'Al-Ahzab, verset 22', 500, a2 * ramp(t, tAu, 0.3), 30);
      const a3 = fade58(t, tPr - 0.3, null, d); topShade(c, a3 * 1.9); arabic(c, 'اللهم اهزم الأحزاب', 250, a3, 100);
      bigWord27(c, 'LE PROPHÈTE INVOQUE :', 370, a3, 54); bigWord27(c, '« Ô ALLAH, METS EN DÉROUTE', 450, a3 * ramp(t, tAl - 0.3, 0.3), 56, '#f6c453'); bigWord27(c, 'LES COALISÉS »', 530, a3 * ramp(t, tDe - 0.2, 0.3), 70, '#f6c453'); caption(c, 'Sahih al-Bukhari 2933', 600, a3 * ramp(t, tCo, 0.3), 28);
    },
  },
  // 9. PEAK — one winter night, Allah sends the wind; (récits) it overturns the pots, puts out the fires, tears the tents; « We sent against them a wind and armies you did not see » (9)
  wind: {
    grade: 'rgba(210,205,220,0.04)',
    draw(c, t, d) {
      const tNu = at('wind', 'nuit', 0, 1.0), tHi = at('wind', 'hiver', 0, 1.6), tVe = at('wind', 'vent', 0, 3.6), tSe = at('wind', 'selon', 0, 4.4), tMa = at('wind', 'marmites', 0, 6.6), tFe = at('wind', 'feux', 0, 7.6), tTe = at('wind', 'tentes', 0, 8.8), tNo = at('wind', 'avons', 0, 9.6), tV2 = at('wind', 'vent', 1, 11.4), tAm = at('wind', 'armees', 0, 12.4), tVo = at('wind', 'voyiez', 0, 14.0);
      const w1 = ease(seg(t, tVe - 0.6, tVe + 1.2)) * 0.35, wc = clamp(0.35 + 0.65 * seg(t, tMa - 1.2, tTe + 0.8)), sh = 0.15 * ramp(t, tVe - 0.3, 0.5);
      shots(c, t, [
        [0, (cc, q) => fosse58(cc, t, NX58(NIGHT58, { camp: 1, fires: 1, wind: w1, z: lerp(1.0, 1.05, ease(seg(q, 0, tSe))), cy: 1270, shake: sh * 0.5, items: push => watchers58(push, t, { night: 1, wind: w1, only: i => i < 4 }) }))],
        [tSe - 0.3, (cc, q) => campClose58(cc, t, { wind: wc, z: lerp(1.2, 1.25, ease(seg(q, 0, tNo - tSe))), cy: 1560, shake: 0.12 * wc, leave: seg(t, tTe - 0.4, d) })],
        [tNo - 0.3, (cc, q) => fosse58(cc, t, NX58(NIGHT58, { sky: 'night', to: 'storm', k: 0.6, camp: 1, fires: 1, wind: clamp(0.6 + 0.4 * seg(q, 0, 3)), z: lerp(1.15, 1.0, ease(seg(q, 0, d - tNo))), cy: 1290, shake: 0.08, items: push => watchers58(push, t, { night: 1, wind: 0.6, only: i => i < 4 }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade58(t, 0.05, tSe, d); quote58(c, 'UNE NUIT D\'HIVER…', 'ALLAH ENVOIE LE VENT', a1, 260, 76, 66, ramp(t, tVe - 0.5, 0.3));
      const a2 = fade58(t, tSe - 0.3, tNo, d); if (a2 > 0) { topShade(c, a2 * 1.6); caption(c, 'selon les récits (Ibn Ishaq)', 250, a2, 30);
        bigWord27(c, 'LES MARMITES', 350, a2 * ramp(t, tMa - 0.4, 0.3), 70); bigWord27(c, 'LES FEUX', 440, a2 * ramp(t, tFe - 0.4, 0.3), 70, '#f6c453'); bigWord27(c, 'LES TENTES', 530, a2 * ramp(t, tTe - 0.4, 0.3), 70, '#ffb070'); }
      const a3 = fade58(t, tNo - 0.3, null, d); topShade(c, a3 * 1.9); arabic(c, 'فأرسلنا عليهم ريحا وجنودا لم تروها', 250, a3, 58);
      bigWord27(c, '« UN VENT', 365, a3 * ramp(t, tV2 - 0.4, 0.3), 84); bigWord27(c, 'ET DES ARMÉES QUE', 450, a3 * ramp(t, tAm - 0.4, 0.3), 62, '#f6c453'); bigWord27(c, 'VOUS NE VOYIEZ PAS »', 530, a3 * ramp(t, tVo - 0.6, 0.3), 62, '#f6c453'); caption(c, 'Al-Ahzab, verset 9', 600, a3 * ramp(t, tVo + 0.2, 0.3), 30);
    },
  },
  // 10. in the morning the plain is empty; « Allah spared the believers the fighting » (25); the Prophet ﷺ repeats: « He alone defeated the confederates » (Bukhari 4114)
  dawn: {
    grade: 'rgba(255,232,205,0.05)',
    draw(c, t, d) {
      const tMa = at('dawn', 'matin', 0, 0.4), tVi = at('dawn', 'vide', 0, 1.6), tEp = at('dawn', 'epargne', 0, 3.2), tCo = at('dawn', 'combat', 0, 5.2), tPr = at('dawn', 'prophete', 0, 6.2), tRe = at('dawn', 'repete', 0, 6.8), tVa = at('dawn', 'vaincu', 0, 7.6), tSe = at('dawn', 'seul', 0, 9.4);
      const P = push => watchers58(push, t, { dua: t > tEp, light: 1 });
      shots(c, t, [
        [0, (cc, q) => fosse58(cc, t, NX58(DAWN58, { after: 1, z: lerp(1.9, 1.75, ease(seg(q, 0, tEp))), cx: 600, cy: 1300, fg: false }))],
        [tEp - 0.3, (cc, q) => fosse58(cc, t, NX58(DAWN58, { after: 1, z: lerp(1.05, 1.0, ease(seg(q, 0, tPr - tEp))), cy: 1320, items: P, post: cc => lightFromAbove(cc, t, 540, 0.12, 900) }))],
        [tPr - 0.3, (cc, q) => fosse58(cc, t, NX58(DAWN58, { after: 1, z: lerp(1.0, 1.04, ease(seg(q, 0, d - tPr))), cy: 1230, dark: 0.1, items: push => watchers58(push, t, { dua: true, light: 1, only: i => i < 4 }) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade58(t, 0.05, tEp, d); quote58(c, 'AU MATIN…', 'LA PLAINE EST VIDE', a1, 260, 84, 80, ramp(t, tVi - 0.5, 0.3));
      const a2 = fade58(t, tEp - 0.3, tPr, d); topShade(c, a2 * 1.9); arabic(c, 'وكفى الله المؤمنين القتال', 250, a2, 76);
      bigWord27(c, '« ALLAH A ÉPARGNÉ', 370, a2, 70); bigWord27(c, 'AUX CROYANTS LE COMBAT »', 455, a2 * ramp(t, tCo - 0.6, 0.3), 58, '#f6c453'); caption(c, 'Al-Ahzab, verset 25', 525, a2 * ramp(t, tCo, 0.3), 30);
      const a3 = fade58(t, tPr - 0.3, null, d); topShade(c, a3 * 1.9); arabic(c, 'وغلب الأحزاب وحده', 250, a3, 96);
      bigWord27(c, '« IL A VAINCU LES COALISÉS', 370, a3 * ramp(t, tVa - 0.4, 0.3), 56); bigWord27(c, 'LUI SEUL »', 460, a3 * ramp(t, tSe - 0.4, 0.3), 96, '#f6c453'); caption(c, 'parole du Prophète, paix et bénédictions sur lui · Bukhari 4114', 540, a3 * ramp(t, tSe, 0.3), 26);
    },
  },
  // 11. the question to the viewer: facing those ten thousand, how many were the believers? 1,000? 3,000? 5,000? (récits) about three thousand
  question: {
    grade: 'rgba(250,228,205,0.04)',
    draw(c, t, d) {
      const tFa = at('question', 'face', 0, 1.4), tCo = at('question', 'combien', 0, 3.0), tMi = at('question', 'mille', 1, 4.6), tTr = at('question', 'trois', 0, 5.4), tCi = at('question', 'cinq', 0, 6.4), tSe = at('question', 'selon', 1, 8.5), tEn = at('question', 'environ', 0, 8.4), tT2 = at('question', 'trois', 1, 9.0);
      shots(c, t, [
        [0, (cc, q) => fosse58(cc, t, NX58(DUSK58, { camp: 1, fires: 0.5, z: lerp(1.0, 1.05, ease(seg(q, 0, tSe))), cy: 1300, items: push => watchers58(push, t, {}) }))],
        [tSe - 0.3, (cc, q) => fosse58(cc, t, NX58(DUSK58, { camp: 1, fires: 0.5, z: lerp(1.6, 1.7, ease(seg(q, 0, d - tSe))), cx: 560, cy: 1620, fg: false, items: push => watchers58(push, t, {}) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade58(t, 0.1, tSe, d); quote58(c, 'FACE À CES 10 000…', 'COMBIEN DE CROYANTS ?', a1, 260, 76, 66, ramp(t, tCo - 0.5, 0.3)); caption(c, 'réponds en commentaire', 500, a1 * ramp(t, tCo + 0.3, 0.3), 32);
      guess58(c, [ramp(t, tMi - 0.2, 0.25), ramp(t, tTr - 0.2, 0.25), ramp(t, tCi - 0.2, 0.25)], a1, 640);
      const a2 = fade58(t, tSe - 0.3, null, d); topShade(c, a2 * 1.6); vs58(c, seg(t, tEn - 0.2, tT2 + 0.6), a2, 300); caption(c, 'selon les récits (Ibn Ishaq)', 540, a2, 30);
    },
  },
  // 12. the lesson: when everything seems to close in on you, remember: Allah has armies you do not see
  lesson: {
    grade: 'rgba(255,232,205,0.05)',
    draw(c, t, d) {
      const tEn = at('lesson', 'encercler', 0, 1.4), tSo = at('lesson', 'souviens', 0, 2.2), tAl = at('lesson', 'allah', 0, 3.0), tAr = at('lesson', 'armees', 0, 3.8), tVo = at('lesson', 'vois', 0, 5.0);
      shots(c, t, [
        [0, (cc, q) => hero58(cc, t, { z: lerp(1.15, 1.2, ease(seg(q, 0, tSo))), cy: 1300, dark: 0.1 })],
        [tSo - 0.3, (cc, q) => fosse58(cc, t, NX58(DAWN58, { after: 1, z: lerp(1.08, 1.0, ease(seg(q, 0, d - tSo))), cy: 1270, wind: 0.12, items: push => watchers58(push, t, { light: 1, only: i => i < 4 }), post: cc => lightFromAbove(cc, t, 540, 0.14, 1000) }))],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade58(t, 0.1, tSo, d); quote58(c, 'QUAND TOUT SEMBLE', 'T\'ENCERCLER…', a1, 260, 80, 90, ramp(t, tEn - 0.5, 0.3));
      const a2 = fade58(t, tSo - 0.3, null, d); topShade(c, a2 * 1.9); arabic(c, 'وجنودا لم تروها', 250, a2, 100);
      bigWord27(c, 'ALLAH A DES ARMÉES', 375, a2 * ramp(t, tAl - 0.4, 0.3), 74); bigWord27(c, 'QUE TU NE VOIS PAS', 465, a2 * ramp(t, tVo - 0.7, 0.3), 74, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(200,210,255,0.03)',
    draw(c, t, d) {
      hero58(c, 60 + t, { z: lerp(1.1, 1.04, seg(t, 0, d)), cy: 1250 });
      c.fillStyle = 'rgba(6,8,18,0.34)'; c.fillRect(0, 0, W, H);
      ctaText58(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(200,210,255,0.03)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero58(c, 60 + cd + t, { z: lerp(1.04, 1.0, seg(t, 0, d - 0.8)), cy: 1250 }); }
      else hero58(c, 0, { z: 1.0, cy: 1250 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.34 * k})`; c.fillRect(0, 0, W, H);
      ctaText58(c, k);
      flashW(c, 0.2 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts58(c, 1, 0); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero58(c, 3.0, { z: 1.12, cx: 560, cy: 1270, wind: 0.25 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.9)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag58(c, 1);
      arabic(c, 'الأحزاب', 290, 1, 170);
      textGlow(c, '10 000 hommes…', W / 2, 440, 'italic 500 66px Lora', '#fff6e0', 1, '#000', 22);
      textGlow(c, 'et un vent dans la nuit', W / 2, 520, 'italic 500 62px Lora', '#fff6e0', 1, '#000', 22);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.88)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      textS(c, 'LE FOSSÉ', 1700, 1, '700 96px Lora', 96, '#f6c453', 22);
      textGlow(c, 'sourate Al-Ahzab, versets 9 à 25', W / 2, 1790, 'italic 500 42px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
