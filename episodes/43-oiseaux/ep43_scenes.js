
// ---------- episode 43 scenes
const all43 = (...fs) => push => fs.forEach(f => f && f(push));
const ord43 = (k) => { const a = [0, 0, 0, 0]; PORDER43.forEach((pi, j) => { a[pi] = clamp(k - j); }); return a; }; // parts laid in climbing order

const SCENES = {
  // 1. HOOK — he asked Allah to show him how He gives life to the dead… and four birds came back to him, flying (Al-Baqara 260)
  hook: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const tMo = at('hook', 'montrer', 0, 1.6), tMr = at('hook', 'morts', 0, 3.6), tQu = at('hook', 'quatre', 0, 4.6), tOi = at('hook', 'oiseaux', 0, 5.2), tVo = at('hook', 'volant', 0, 6.6);
      shots(c, t, [
        [0, (cc, q) => hero43(cc, t, { p: 0.45 + q * 0.03, z: lerp(1.0, 1.05, ease(seg(q, 0, tQu))), cy: lerp(1330, 1350, ease(seg(q, 0, tQu))) })],
        [tQu - 0.3, (cc, q) => hero43(cc, t, { p: lerp(0.55, 0.98, seg(q, 0, d - tQu + 0.4)), z: lerp(1.5, 1.6, ease(seg(q, 0, d - tQu))), cx: 540, cy: 1520 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts43(c, 1 - ramp(t, tQu - 0.5, 0.25));
      const a2 = ramp(t, tQu - 0.4, 0.25) * (1 - seg(t, d - 0.4, d)); seriesTag43(c, a2);
      quote43(c, '…ET QUATRE OISEAUX', 'SONT REVENUS VERS LUI', a2, 260, 76, 76, ramp(t, tVo - 0.6, 0.3));
      caption(c, 'Coran, sourate Al-Baqara, verset 260', 480, a2 * ramp(t, tVo, 0.3), 30);
    },
  },
  // 2. sura Al-Baqara; the open loop: one single sentence of Ibrahim that many people misunderstand
  promise: {
    grade: 'rgba(240,215,175,0.05)',
    draw(c, t, d) {
      const tSo = at('promise', 'sourate', 0, 2.4), tPh = at('promise', 'phrase', 0, 5.4), tIb = at('promise', 'ibrahim', 0, 6.2), tMa = at('promise', 'mal', 0, 8.6);
      shots(c, t, [
        [0, (cc, q) => valley43(cc, t, { sky: 'day', z: lerp(0.95, 1.0, ease(seg(q, 0, tPh))), cy: 1250, items: ibr43(cc, t, { light: 1 }) })],
        [tPh - 0.3, (cc, q) => valley43(cc, t, { sky: 'gold', sunA: 0.7, sunX: 560, sunY: 1000, z: lerp(1.9, 2.0, ease(seg(q, 0, d - tPh))), cx: 560, cy: 1480, items: ibr43(cc, t, { dua: true, light: 1.05 }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tPh - 0.4, 0.25)); topShade(c, a0 * 1.4); arabic(c, 'البقرة', 250, a0, 150); seriesTag43(c, a0);
      bigWord27(c, 'SOURATE AL-BAQARA', 400, a0 * ramp(t, tSo - 0.4, 0.3), 78, '#f6c453'); caption(c, 'verset 260', 470, a0 * ramp(t, tSo, 0.3), 34);
      const a1 = ramp(t, tPh - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a1 * 1.5);
      bigWord27(c, 'UNE SEULE PHRASE D\'IBRAHIM…', 250, a1, 60);
      c.save(); c.filter = 'blur(14px)'; arabic(c, 'ولكن ليطمئن قلبي', 380, a1 * ramp(t, tIb, 0.5), 100); c.restore();
      bigWord27(c, 'QUE BEAUCOUP COMPRENNENT MAL', 510, a1 * ramp(t, tMa - 0.6, 0.3), 54, '#f6c453');
    },
  },
  // 3. a dead beast by the water, scattered by animals and birds (exegetes); « My Lord, show me how You give life to the dead »
  ask: {
    grade: 'rgba(220,205,215,0.05)',
    draw(c, t, d) {
      const tEx = at('ask', 'exegetes', 0, 1.0), tBe = at('ask', 'bete', 0, 3.6), tDi = at('ask', 'dispersee', 0, 5.0), tLe = at('ask', 'leva', 0, 8.6), tSe = at('ask', 'seigneur', 0, 10.6), tMo = at('ask', 'montremoi', 0, 11.4), tMr = at('ask', 'morts', 0, 13.6);
      shots(c, t, [
        [0, (cc, q) => valley43(cc, t, { sky: 'dusk', sunA: 0.5, sunX: 300, sunY: 1060, lake: true, circle: ramp(q, 0.3, 1.5), z: lerp(1.25, 1.3, ease(seg(q, 0, tLe))), cx: 560, cy: 1330,
          items: ibr43(cc, t, { x: 240, y: 1560, light: 0.9 }) })],
        [tLe - 0.3, (cc, q) => valley43(cc, t, { sky: 'night', night: 1, z: lerp(1.5, 1.42, ease(seg(q, 0, d - tLe))), cx: 560, cy: 1420, light: { x: 540, a: 0.35 * ramp(q, tSe - tLe, 1.2), w: 300 },
          items: ibr43(cc, t, { dua: q > 0.4, armUp: q > 0.4 ? 0 : 0, light: 0.85 }), post: c2 => sparkle(c2, t, 540, 1150, 8, 260, 4361, 0.35 * ramp(q, tMo - tLe, 0.8)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tLe - 0.4, 0.25)); quote43(c, 'SELON LES EXÉGÈTES, UNE BÊTE MORTE', 'DISPERSÉE PAR LES ANIMAUX', a1, 260, 50, 64, ramp(t, tDi - 0.5, 0.3));
      caption(c, 'Ibn Kathir, al-Qurtubi', 470, a1, 28);
      const a2 = ramp(t, tLe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); arabic(c, 'رب أرني كيف تحيي الموتى', 240, a2 * ramp(t, tSe - 0.5, 0.3), 92);
      bigWord27(c, '« SEIGNEUR, MONTRE-MOI', 365, a2 * ramp(t, tSe - 0.4, 0.3), 70); bigWord27(c, 'COMMENT TU REDONNES VIE AUX MORTS »', 445, a2 * ramp(t, tMr - 0.7, 0.3), 46, '#f6c453'); caption(c, 'Al-Baqara, verset 260', 510, a2 * ramp(t, tSe, 0.3), 28);
    },
  },
  // 4. « Do you not believe? » « Yes, but so that my heart may be at rest » (Al-Baqara 260) — the sentence of the open loop
  reply: {
    grade: 'rgba(220,210,230,0.06)',
    draw(c, t, d) {
      const tDe = at('reply', 'demanda', 0, 1.0), tCr = at('reply', 'croistu', 0, 2.0), tRe = at('reply', 'repondit', 0, 3.8), tSi = at('reply', 'si', 0, 4.6), tCo = at('reply', 'cur', 0, 6.4), tRa = at('reply', 'rassure', 0, 7.0);
      shots(c, t, [
        [0, (cc, q) => valley43(cc, t, { sky: 'night', night: 1, z: lerp(1.2, 1.25, ease(seg(q, 0, tSi))), cx: 540, cy: 1400, light: { x: 540, a: 0.55, w: 320 }, items: ibr43(cc, t, { dua: true, light: 0.95 }) })],
        [tSi - 0.3, (cc, q) => valley43(cc, t, { sky: 'night', to: 'dawn', k: 0.4 * seg(q, 0, d - tSi), night: 1 - 0.4 * seg(q, 0, d - tSi), z: lerp(2.1, 2.2, ease(seg(q, 0, d - tSi))), cx: 560, cy: 1500, light: { x: 540, a: 0.6, w: 300 },
          items: ibr43(cc, t, { pose: 'kneel', dua: true, light: 1 }), post: c2 => { const pulse = beat(t, tCo - 0.2, 0.9) * (1 - ramp(q, tRa - tSi + 0.4, 0.8)); c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 560, 1520, 120, '#ffe0b0', 0.35 * pulse + 0.25 * ramp(q, tRa - tSi, 0.6)); c2.restore(); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tSi - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'أولم تؤمن', 240, a1 * ramp(t, tCr - 0.5, 0.3), 120);
      bigWord27(c, 'ALLAH LUI DEMANDA :', 365, a1, 64); bigWord27(c, '« NE CROIS-TU DONC PAS ? »', 445, a1 * ramp(t, tCr - 0.4, 0.3), 70, '#f6c453');
      const a2 = ramp(t, tSi - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.6); arabic(c, 'بلى ولكن ليطمئن قلبي', 240, a2, 100);
      bigWord27(c, '« SI ! MAIS C\'EST POUR QUE', 365, a2, 64); bigWord27(c, 'MON CŒUR SOIT RASSURÉ »', 445, a2 * ramp(t, tCo - 0.5, 0.3), 76, '#f6c453'); caption(c, 'la phrase d\'Ibrahim — Al-Baqara, verset 260', 510, a2 * ramp(t, tRa, 0.3), 28);
    },
  },
  // 5. the promise kept: it was not a doubt; the Prophet ﷺ: « We have more right to doubt than Ibrahim » (Bukhari 3372, Muslim 151)
  hadith: {
    grade: 'rgba(250,220,190,0.05)',
    draw(c, t, d) {
      const tDo = at('hadith', 'doute', 0, 1.4), tPr = at('hadith', 'prophete', 0, 2.2), tAu = at('hadith', 'aurions', 0, 5.2), tDu = at('hadith', 'douter', 0, 7.2), tCr = at('hadith', 'croyait', 0, 9.2), tVo = at('hadith', 'voir', 0, 12.4);
      shots(c, t, [
        [0, (cc, q) => valley43(cc, t, { sky: 'dawn', sunA: 0.5, sunX: 560, sunY: 1060, z: lerp(1.05, 1.1, ease(seg(q, 0, tPr))), cy: 1350, items: ibr43(cc, t, { light: 1 }) })],
        [tPr - 0.3, (cc, q) => { blurLayer(cc, 12, bc => valley43(bc, t, { sky: 'dawn', sunA: 0.6, sunX: 560, sunY: 1040, z: 1.1, cy: 1350 }), 2); cc.fillStyle = 'rgba(10,8,6,0.35)'; cc.fillRect(0, 0, W, H); }],
        [tCr - 0.3, (cc, q) => valley43(cc, t, { sky: 'dawn', to: 'gold', k: 0.4, sunA: 0.7, sunX: 560, sunY: 1030, z: lerp(1.3, 1.36, ease(seg(q, 0, d - tCr))), cx: 560, cy: 1420, peaksLit: [1, 2, 3, 4].map(i => ramp(q, tVo - tCr - 1 + i * 0.25, 0.4)),
          items: ibr43(cc, t, { light: 1.05, reach: 0.4 * ramp(q, tVo - tCr - 0.4, 0.4) }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tPr - 0.4, 0.25)); quote43(c, 'CE N\'ÉTAIT PAS', 'UN DOUTE', a1, 260, 84, 100, ramp(t, tDo - 0.5, 0.3));
      const a2 = ramp(t, tPr - 0.3, 0.25) * (1 - ramp(t, tCr - 0.4, 0.25)); topShade(c, a2 * 1.6); bigWord27(c, 'LE PROPHÈTE ﷺ A DIT :', 260, 0, 54);
      textGlow(c, 'LE PROPHÈTE (paix et bénédictions sur lui) A DIT :', W / 2, 270, '600 38px Lora', '#fbe7c6', a2, '#000', 12);
      arabic(c, 'نحن أحق بالشك من إبراهيم', 400, a2 * ramp(t, tAu - 0.6, 0.3), 92);
      bigWord27(c, '« NOUS AURIONS PLUS DE RAISONS', 530, a2 * ramp(t, tAu - 0.4, 0.3), 54); bigWord27(c, 'DE DOUTER QU\'IBRAHIM »', 610, a2 * ramp(t, tDu - 0.5, 0.3), 70, '#f6c453');
      caption(c, 'Sahih al-Bukhari 3372, Sahih Muslim 151', 680, a2 * ramp(t, tDu, 0.3), 30);
      const a3 = ramp(t, tCr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote43(c, 'IL CROYAIT DÉJÀ…', 'IL VOULAIT VOIR', a3, 260, 80, 92, ramp(t, tVo - 0.6, 0.3));
    },
  },
  // 6. « Take four birds and draw them to you »; Ibn Abbas: a rooster, a peacock, a crow and a dove
  birds: {
    grade: 'rgba(250,225,190,0.05)',
    draw(c, t, d) {
      const tPr = at('birds', 'prends', 0, 1.0), tQu = at('birds', 'quatre', 0, 1.6), tRa = at('birds', 'rapprocheles', 0, 2.6), tAb = at('birds', 'abbas', 0, 4.6),
        tCq = at('birds', 'coq', 0, 6.2), tPa = at('birds', 'paon', 0, 6.8), tCo = at('birds', 'corbeau', 0, 7.6), tCl = at('birds', 'colombe', 0, 8.4), tRe = at('birds', 'reconnaitre', 0, 10.4);
      const tk = [tCq, tPa, tCo, tCl];
      shots(c, t, [
        [0, (cc, q) => valley43(cc, t, { sky: 'day', z: lerp(1.6, 1.66, ease(seg(q, 0, tAb))), cx: 560, cy: 1540, items: all43(ibr43(cc, t, { reach: 0.5 * ramp(q, tRa - 0.4, 0.5), light: 1 }), birdsAround43(cc, t, ramp(q, tQu - 0.2, 0.5))) })],
        [tAb - 0.3, (cc, q) => valley43(cc, t, { sky: 'day', z: lerp(2.6, 2.7, ease(seg(q, 0, d - tAb))), cx: 555, cy: 1640, fg: false,
          items: push => AROUND43.forEach(([x, y, dd], i) => push(y + 1, () => { const lit = ramp(q, tk[i] - tAb - 0.3, 0.4); bird43(cc, x, y, 0.62, t + i, KINDS43[i], { pose: 'perch', dir: dd, ground: true });
            if (lit > 0) { cc.save(); cc.globalCompositeOperation = 'lighter'; glow(cc, x, y - 40, 70, '#ffe6b0', 0.3 * lit); cc.restore(); } })) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tAb - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'فخذ أربعة من الطير فصرهن إليك', 240, a1, 80);
      bigWord27(c, '« PRENDS QUATRE OISEAUX,', 365, a1 * ramp(t, tPr - 0.4, 0.3), 70); bigWord27(c, 'ET RAPPROCHE-LES DE TOI »', 445, a1 * ramp(t, tRa - 0.5, 0.3), 66, '#f6c453'); caption(c, 'Al-Baqara, verset 260', 510, a1, 28);
      const a2 = ramp(t, tAb - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); bigWord27(c, 'SELON IBN ABBAS :', 250, a2, 58);
      ['UN COQ', 'UN PAON', 'UN CORBEAU', 'UNE COLOMBE'].forEach((w, i) => bigWord27(c, w, 350 + i * 80, a2 * ramp(t, tk[i] - 0.3, 0.3), 64, i % 2 ? '#f6c453' : '#fff6e0'));
      caption(c, 'rapporté par Ibn Kathir', 690, a2 * ramp(t, tCl, 0.3), 30);
    },
  },
  // 7. « then put a part of them on every mountain »; the exegetes: he sacrificed them, mixed their feathers, laid a part on four summits (never shown)
  mountains: {
    grade: 'rgba(245,220,185,0.05)',
    draw(c, t, d) {
      const tPl = at('mountains', 'place', 0, 0.6), tCh = at('mountains', 'chaque', 0, 2.0), tMo = at('mountains', 'montagne', 0, 2.6), tEx = at('mountains', 'exegetes', 0, 4.2), tSa = at('mountains', 'sacrifia', 0, 5.0),
        tDe = at('mountains', 'deposa', 0, 7.2), tSo = at('mountains', 'sommets', 0, 8.6), tUn = at('mountains', 'un', 2, 9.4);
      const lay = q => 4 * seg(q, 0.6, d - 0.6); // how many parts have been laid along the scene
      shots(c, t, [
        [0, (cc, q) => { const dist = Math.min(q * 70, 240); valley43(cc, t, { sky: 'day', z: lerp(1.0, 1.04, ease(seg(q, 0, tEx))), cy: 1320, parts: ord43(lay(q)),
          items: ibr43(cc, t, { x: 540 - dist, dir: -1, walk: dist < 240 ? stepOf(dist, hY43(IB43.y)) : null, light: 1 }) }); }],
        [tEx - 0.3, (cc, q) => { const qq = q + tEx, [tx, ty] = PTOP43[2]; valley43(cc, t, { sky: 'day', z: lerp(3.0, 3.1, ease(seg(q, 0, tDe - tEx))), cx: tx + 30, cy: ty + 40, fg: false, parts: ord43(lay(qq)).map((v, i) => i === 2 ? 0 : v),
          post: c2 => { const [px, py] = PTOP43[2]; fig(c2, IBR43, { x: px + 26, y: py + 3, h: 110, pose: 'kneel', dir: -1, t, light: 1, wind: 0.6, ink: 0.6, reach: 0.4 });
            c2.save(); c2.globalAlpha *= ramp(q, 0.8, 0.6); bundle34(c2, px - 10, py + 4, 0.9); c2.restore(); } }); }],
        [tDe - 0.3, (cc, q) => valley43(cc, t, { sky: 'day', to: 'gold', k: 0.3 * seg(q, 0, d - tDe), z: lerp(0.98, 0.95, ease(seg(q, 0, d - tDe))), cy: 1290, parts: ord43(lay(q + tDe)), peaksLit: ord43(lay(q + tDe)).map(v => v * 0.5) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tEx - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'ثم اجعل على كل جبل منهن جزءا', 240, a1, 80);
      bigWord27(c, '« PUIS PLACE-EN UNE PARTIE', 365, a1, 62); bigWord27(c, 'SUR CHAQUE MONTAGNE »', 445, a1 * ramp(t, tMo - 0.5, 0.3), 72, '#f6c453'); caption(c, 'Al-Baqara, verset 260', 510, a1, 28);
      const a2 = ramp(t, tEx - 0.1, 0.25) * (1 - seg(t, d - 0.4, d)); quote43(c, 'SELON LES EXÉGÈTES,', 'UN SOMMET APRÈS L\'AUTRE', a2, 230, 58, 64, ramp(t, tSo - 0.6, 0.3));
      four43(c, lay(t), 0, a2, 520);
    },
  },
  // 8. « then call them: they will come to you in haste »; Ibrahim back in the middle of the mountains calls them one after another
  call: {
    grade: 'rgba(250,215,170,0.06)',
    draw(c, t, d) {
      const tAp = at('call', 'appelleles', 0, 0.6), tVi = at('call', 'viendront', 0, 1.6), tHa = at('call', 'hate', 0, 2.8), tRd = at('call', 'redescendit', 0, 4.0), tMi = at('call', 'milieu', 0, 5.4), tAa = at('call', 'appela', 0, 7.0), tAu = at('call', 'autre', 0, 8.6);
      const calls = q => [0, 1, 2, 3].map(i => ramp(q, tAa - tRd + 0.3 + i * 0.5, 0.3));
      shots(c, t, [
        [0, (cc, q) => valley43(cc, t, { sky: 'gold', sunA: 0.7, sunX: 560, sunY: 1010, z: lerp(1.05, 1.1, ease(seg(q, 0, tRd))), cy: 1330, parts: [1, 1, 1, 1], items: ibr43(cc, t, { light: 1 }) })],
        [tRd - 0.3, (cc, q) => valley43(cc, t, { sky: 'gold', sunA: 0.75, sunX: 560, sunY: 1010, z: lerp(1.75, 1.85, ease(seg(q, 0, d - tRd))), cx: 560, cy: 1500, parts: [1, 1, 1, 1],
          peaksLit: (() => { const cl = calls(q), a = [0, 0, 0, 0]; PORDER43.forEach((pi, j) => a[pi] = cl[j]); return a; })(),
          items: ibr43(cc, t, { armUp: 0.9 * ramp(q, tAa - tRd - 0.4, 0.4), light: 1.05 }),
          post: c2 => { const [hx, hy] = handOf({ x: IB43.x, y: IB43.y, h: hY43(IB43.y), dir: 1, armUp: 0.9 }); lightRings(c2, hx, hy, t, 0.8 * ramp(q, tAa - tRd, 0.4), 4, 700); } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tRd - 0.4, 0.25)); topShade(c, a1 * 1.5); arabic(c, 'ثم ادعهن يأتينك سعيا', 240, a1, 104);
      bigWord27(c, '« PUIS APPELLE-LES :', 365, a1, 72); bigWord27(c, 'ILS VIENDRONT EN TOUTE HÂTE »', 445, a1 * ramp(t, tVi - 0.5, 0.3), 60, '#f6c453'); caption(c, 'Al-Baqara, verset 260', 510, a1, 28);
      const a2 = ramp(t, tRd - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote43(c, 'AU MILIEU DES MONTAGNES,', 'IL LES APPELA', a2, 260, 66, 92, ramp(t, tAa - 0.5, 0.3));
      four43(c, 4, 0, a2 * (1 - ramp(t, tAa - 0.6, 0.3)), 560);
    },
  },
  // 9. PEAK — on each summit the feathers joined the feathers, the bones the bones… and the four birds came back to him, flying, alive
  miracle: {
    grade: 'rgba(255,222,180,0.07)',
    draw(c, t, d) {
      const tSo = at('miracle', 'sommet', 0, 1.0), tPl = at('miracle', 'plumes', 0, 2.0), tOs = at('miracle', 'os', 0, 4.2), tQu = at('miracle', 'quatre', 0, 6.6), tVo = at('miracle', 'volant', 0, 9.0), tVi = at('miracle', 'vivants', 0, 9.8), tVu = at('miracle', 'vu', 0, 11.6), tYe = at('miracle', 'yeux', 0, 12.8);
      const gat = q => { const a = [0, 0, 0, 0]; PORDER43.forEach((pi, j) => a[pi] = seg(q, tPl - 0.4 + j * (tQu - tPl) / 4.5, tPl + 0.8 + j * (tQu - tPl) / 4.5)); return a; };
      shots(c, t, [
        [0, (cc, q) => { const g = gat(q); valley43(cc, t, { sky: 'gold', sunA: 0.8, sunX: 560, sunY: 1010, z: lerp(1.0, 1.04, ease(seg(q, 0, tQu))), cy: 1310, peaksLit: g.map(v => 0.4 + 0.6 * v),
          parts: g.map(v => 1 - ramp(v, 0.1, 0.4)), gathering: g.map(v => v > 0 && v < 1 ? v : 0), perched: g.map((v, i) => v >= 1 ? KINDS43[i] : null), items: ibr43(cc, t, { armUp: 0.85, light: 1.05 }) }); }],
        [tQu - 0.3, (cc, q) => hero43(cc, t, { p: lerp(0.0, 1.05, seg(q, 0.1, tVu - tQu)), z: lerp(1.0, 1.08, ease(seg(q, 0, tVu - tQu))), cy: 1360 })],
        [tVu - 0.3, (cc, q) => valley43(cc, t, { sky: 'gold', sunA: 0.85, sunX: 560, sunY: 1000, z: lerp(1.9, 2.0, ease(seg(q, 0, d - tVu))), cx: 560, cy: 1560, peaksLit: [1, 1, 1, 1],
          items: all43(ibr43(cc, t, { dua: true, light: 1.1 }), birdsAround43(cc, t, 1)), post: c2 => sparkle(c2, t, 560, 1240, 10, 260, 4371, 0.5 * ramp(q, 0.3, 0.6)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tQu - 0.4, 0.25)); quote43(c, 'LES PLUMES REJOIGNIRENT', 'LES PLUMES…', a1, 260, 66, 86, ramp(t, tPl - 0.3, 0.3));
      const a2 = ramp(t, tQu - 0.3, 0.25) * (1 - ramp(t, tVu - 0.4, 0.25)); topShade(c, a2 * 1.5); arabic(c, 'يأتينك سعيا', 240, a2, 110);
      bigWord27(c, 'ET LES QUATRE OISEAUX', 365, a2, 70); bigWord27(c, 'REVINRENT, VIVANTS', 445, a2 * ramp(t, tVi - 0.5, 0.3), 84, '#f6c453');
      four43(c, 4, 4 * seg(t, tQu + 0.4, tVu - 0.2), a2 * (1 - ramp(t, tVu - 0.6, 0.3)), 600);
      const a3 = ramp(t, tVu - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote43(c, 'IBRAHIM L\'AVAIT VU', 'DE SES PROPRES YEUX', a3, 260, 76, 80, ramp(t, tYe - 0.6, 0.3));
    },
  },
  // 10. the question to the viewer; the verse ends: « Know that Allah is Almighty, All-Wise »
  question: {
    grade: 'rgba(230,215,230,0.06)',
    draw(c, t, d) {
      const tTo = at('question', 'toi', 0, 0.4), tSi = at('question', 'signe', 0, 2.4), tLe = at('question', 'lequel', 0, 4.4), tCo = at('question', 'commentaire', 0, 6.6), tVe = at('question', 'verset', 0, 7.6), tPu = at('question', 'puissant', 0, 10.6), tSa = at('question', 'sage', 0, 11.4);
      shots(c, t, [
        [0, (cc, q) => valley43(cc, t, { sky: 'night', night: 1, z: lerp(1.0, 0.96, ease(seg(q, 0, tVe))), cy: 1260, items: ibr43(cc, t, { light: 0.8 }), post: c2 => sparkle(c2, t, 540, 600, 14, 420, 4381, 0.5 * ramp(q, tSi - 0.3, 0.8)) })],
        [tVe - 0.3, (cc, q) => hero43(cc, t, { p: 1.1, armUp: 0, z: lerp(1.1, 1.05, ease(seg(q, 0, d - tVe))), cy: 1360, light: { x: 540, a: 0.5 * ramp(q, tPu - tVe - 0.5, 0.8), w: 320 },
          items: all43(ibr43(cc, t, { dua: true, light: 1.05 }), birdsAround43(cc, t, 1)) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tVe - 0.4, 0.25)); topShade(c, a1 * 1.6);
      bigWord27(c, 'ET TOI, SI TU POUVAIS VOIR', 250, a1, 62); bigWord27(c, 'UN SEUL SIGNE D\'ALLAH…', 335, a1 * ramp(t, tSi - 0.5, 0.3), 70, '#f6c453');
      bigWord27(c, 'LEQUEL CHOISIRAIS-TU ?', 450, a1 * ramp(t, tLe - 0.4, 0.3), 76, '#f6c453'); caption(c, 'ta réponse en commentaire', 525, a1 * ramp(t, tCo - 0.5, 0.3), 36);
      const a2 = ramp(t, tVe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.5); arabic(c, 'واعلم أن الله عزيز حكيم', 240, a2, 100);
      bigWord27(c, '« SACHE QU\'ALLAH EST', 365, a2 * ramp(t, tPu - 1.0, 0.3), 72); bigWord27(c, 'PUISSANT ET SAGE »', 445, a2 * ramp(t, tPu - 0.4, 0.3), 86, '#f6c453'); caption(c, 'Al-Baqara, verset 260', 510, a2, 28);
    },
  },
  // 11. the lesson: he already believed; he asked for more to set his heart at rest. Asking Allah to strengthen your faith is not doubting: it is loving Him.
  lesson: {
    grade: 'rgba(255,220,180,0.07)',
    draw(c, t, d) {
      const tCr = at('lesson', 'croyait', 0, 0.6), tDe = at('lesson', 'demande', 0, 2.2), tAp = at('lesson', 'apaiser', 0, 3.4), tDm = at('lesson', 'demander', 0, 5.0), tAf = at('lesson', 'affermir', 0, 6.4), tDo = at('lesson', 'douter', 0, 8.0), tAi = at('lesson', 'aimer', 0, 9.2);
      shots(c, t, [
        [0, (cc, q) => valley43(cc, t, { sky: 'dawn', to: 'gold', k: 0.3, sunA: 0.7, sunX: 560, sunY: 1030, z: lerp(1.6, 1.66, ease(seg(q, 0, tDm))), cx: 560, cy: 1540, items: all43(ibr43(cc, t, { pose: 'kneel', dua: true, light: 1.05 }), birdsAround43(cc, t, 1)),
          post: c2 => { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 560, 1500, 160, '#ffe0b0', 0.3 * ramp(q, tAp - 0.4, 0.8)); c2.restore(); } })],
        [tDm - 0.3, (cc, q) => hero43(cc, t, { p: lerp(0.3, 0.7, seg(q, 0, d - tDm)), z: lerp(1.08, 1.02, ease(seg(q, 0, d - tDm))), cy: 1345 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.1, 0.25) * (1 - ramp(t, tDm - 0.4, 0.25)); quote43(c, 'IBRAHIM CROYAIT DÉJÀ…', 'IL A DEMANDÉ PLUS', a1, 260, 70, 84, ramp(t, tDe - 0.5, 0.3));
      caption(c, 'pour apaiser son cœur', 470, a1 * ramp(t, tAp - 0.3, 0.3), 36);
      const a2 = ramp(t, tDm - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quote43(c, 'DEMANDER À ALLAH D\'AFFERMIR TA FOI,', 'CE N\'EST PAS DOUTER…', a2, 250, 44, 76, ramp(t, tDo - 0.6, 0.3));
      bigWord27(c, 'C\'EST L\'AIMER', 470, a2 * ramp(t, tAi - 0.5, 0.3), 96, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      hero43(c, 60 + t, { p: 0.45, z: lerp(1.06, 1.03, seg(t, 0, d)), cy: lerp(1345, 1338, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaText43(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(240,210,170,0.05)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero43(c, 60 + cd + t, { p: 0.45, z: lerp(1.03, 1.0, seg(t, 0, d - 0.8)), cy: lerp(1338, 1330, seg(t, 0, d - 0.8)) }); }
      else hero43(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaText43(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts43(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero43(c, 3, { p: 0.55, z: 1.1, cx: 540, cy: 1400 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag43(c, 1);
      textS(c, 'QUATRE OISEAUX', 250, 1, '700 74px Lora', 74, '#fff6e0', 24);
      textGlow(c, 'REVENUS À LA VIE…', W / 2, 360, '700 86px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et la phrase d\'Ibrahim que beaucoup comprennent mal', W / 2, 455, 'italic 500 38px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'ولكن ليطمئن قلبي', 1660, 1, 104);
      textGlow(c, 'Les oiseaux d\'Ibrahim · sourate Al-Baqara', W / 2, 1790, 'italic 500 46px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
