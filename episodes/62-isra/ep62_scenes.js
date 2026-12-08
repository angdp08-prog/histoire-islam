
// ---------- episode 62 scenes
const SCENES = {
  // 1. HOOK — in a single night… from Mecca to Jerusalem, then up to the seventh heaven (Al-Isra 1, Bukhari 3887)
  hook: {
    grade: 'rgba(225,230,255,0.04)',
    draw(c, t, d) {
      const tMe = at('hook', 'mecque', 0, 2.6), tJe = at('hook', 'jerusalem', 0, 3.4), tMo = at('hook', 'monte', 0, 4.9), tSe = at('hook', 'septieme', 0, 6.0);
      shots(c, t, [
        [0, (cc, q) => hero62(cc, t, { z: lerp(1.12, 1.18, ease(seg(q, 0, tJe))) })],
        [tJe - 0.3, (cc, q) => aqsa62(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, tMo - tJe))), cy: 1300, arrive: 0.6 })],
        [tMo - 0.3, (cc, q) => heavens62(cc, t, { lvl: lerp(4.2, 7, ease(seg(q, 0.1, d - tMo - 0.4))), z: 0.92 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTexts62(c, 1 - ramp(t, tJe - 0.55, 0.25), ramp(t, tMe - 0.5, 0.3));
      const a2 = fade62(t, tJe - 0.3, tMo, d); topShade(c, a2 * 1.9); seriesTag62(c, a2); arabic(c, 'بيت المقدس', 250, a2, 100); bigWord27(c, 'JÉRUSALEM', 390, a2, 100, '#f6c453');
      const a3 = fade62(t, tMo - 0.3, null, d); topShade(c, a3 * 1.9); seriesTag62(c, a3); bigWord27(c, 'JUSQU\'AU', 270, a3, 70); bigWord27(c, 'SEPTIÈME CIEL', 370, a3 * ramp(t, tSe - 0.4, 0.3), 92, '#f6c453');
      levels62(c, lerp(4, 7, ease(seg(t, tMo + 0.1, d - 0.4))), a3, 500);
    },
  },
  // 2. the Night Journey of the Prophet Muhammad ﷺ; the open loop: he brought back a gift… that you receive five times a day
  promise: {
    grade: 'rgba(230,232,255,0.04)',
    draw(c, t, d) {
      const tVo = at('promise', 'voyage', 0, 0.6), tMu = at('promise', 'muhammad', 0, 2.6), tPa = at('promise', 'paix', 0, 3.4), tCa = at('promise', 'cadeau', 0, 6.4), tAu = at('promise', 'aujourd', 0, 8.8), tCi = at('promise', 'cinq', 0, 9.6);
      shots(c, t, [
        [0, (cc, q) => mecca62(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, tCa))), cx: 560, cy: 1150, ringS: 0.8, trail: ease(seg(t, 0.2, tCa)), heavens: 1, lit: 7 * ease(seg(t, 0.2, tCa)), hijr: true, crowd: false, fg: false })],
        [tCa - 0.3, (cc, q) => blurLayer(cc, lerp(14, 6, ease(seg(q, 0, d - tCa))), bc => rows61(bc, t, { z: lerp(1.1, 1.14, ease(seg(q, 0, d - tCa))), bow: 1, lit: 1.2 }), 2)],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade62(t, 0.05, tCa, d); shade62(c, a1, 760); seriesTag62(c, a1); arabic(c, 'الإسراء والمعراج', 260, a1, 96);
      bigWord27(c, 'LE VOYAGE NOCTURNE', 390, a1 * ramp(t, tVo - 0.4, 0.3), 76, '#f6c453'); caption(c, 'du Prophète Muhammad', 470, a1 * ramp(t, tMu - 0.4, 0.3), 38);
      arabic(c, 'ﷺ', 540, a1 * ramp(t, tPa - 0.3, 0.3), 64); caption(c, 'paix et bénédictions sur lui', 600, a1 * ramp(t, tPa, 0.3), 30);
      const a2 = fade62(t, tCa - 0.3, null, d); quote62(c, 'IL EN A RAPPORTÉ UN CADEAU…', 'CINQ FOIS PAR JOUR', a2, 260, 56, 80, ramp(t, tCi - 0.4, 0.3)); seriesTag62(c, a2);
      caption(c, 'que tu reçois encore aujourd\'hui', 470, a2 * ramp(t, tAu - 0.4, 0.3), 36);
      if (a2 > 0) for (let i = 0; i < 5; i++) { c.save(); c.globalAlpha = a2 * ramp(t, tCi - 0.2 + i * 0.12, 0.25); lamp62(c, 260 + i * 140, 610, 1.7, 1); c.restore(); }
    },
  },
  // 3. (historians) after the year of sorrow: Khadija and Abu Talib; one night he slept near the Kaaba (al-Hijr, Bukhari 3887); Jibril came (light only)
  sorrow: {
    grade: 'rgba(225,230,250,0.04)',
    draw(c, t, d) {
      const tTr = at('sorrow', 'tristesse', 0, 3.0), tKh = at('sorrow', 'khadija', 0, 4.8), tAb = at('sorrow', 'abu', 0, 6.4), tUn = at('sorrow', 'une', 0, 8.4), tKa = at('sorrow', 'kaaba', 0, 10.2),
        tAn = at('sorrow', 'l\'ange', 0, 11.0), tJi = at('sorrow', 'jibril', 0, 11.6), tCh = at('sorrow', 'chercher', 0, 12.6);
      shots(c, t, [
        [0, (cc, q) => mecca62(cc, t, { z: lerp(1.5, 1.58, ease(seg(q, 0, tUn))), cx: 1130, cy: 1200, crowd: false, fg: false, dark: 0.35 })],
        [tUn - 0.3, (cc, q) => mecca62(cc, t, { z: lerp(1.45, 1.55, ease(seg(q, 0, tAn - tUn))), cx: 420, cy: 1240, hijr: true, crowd: false, fg: false })],
        [tAn - 0.3, (cc, q) => mecca62(cc, t, { z: lerp(1.3, 1.2, ease(seg(q, 0, d - tAn))), cx: 460, cy: 1200, hijr: true, crowd: false, fg: false, descend: ramp(t, tJi - 0.3, 1.2) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade62(t, 0.05, tUn, d); topShade(c, a1 * 1.9); seriesTag62(c, a1); caption(c, 'selon les historiens', 250, a1, 34); bigWord27(c, 'L\'ANNÉE DE LA TRISTESSE', 330, a1 * ramp(t, tTr - 0.5, 0.3), 62, '#f6c453');
      if (a1 > 0) [[tKh, 'KHADIJA', 'son épouse', 300], [tAb, 'ABU TALIB', 'son oncle', 780]].forEach(([tt, n, r, x]) => { const k = a1 * ramp(t, tt - 0.4, 0.3); if (k <= 0) return;
        c.save(); c.globalAlpha = k; lamp62(c, x, 500, 2.0, 1 - ramp(t, tt + 0.9, 1.2)); c.restore(); textGlow(c, n, x, 590, '700 50px Lora', '#fff6e0', k, '#000', 14); textGlow(c, r, x, 640, 'italic 500 32px Lora', '#f3e7d0', k * 0.9, '#000', 10); });
      const a2 = fade62(t, tUn - 0.3, tAn, d); quote62(c, 'UNE NUIT,', 'PRÈS DE LA KAABA', a2, 260, 76, 80, ramp(t, tKa - 0.5, 0.3)); seriesTag62(c, a2); caption(c, 'il dormait dans al-Hijr · Sahih al-Bukhari 3887', 480, a2 * ramp(t, tKa, 0.3), 30);
      const a3 = fade62(t, tAn - 0.3, null, d); topShade(c, a3 * 1.9); seriesTag62(c, a3); arabic(c, 'جبريل', 260, a3 * ramp(t, tJi - 0.4, 0.3), 120);
      bigWord27(c, 'L\'ANGE JIBRIL', 400, a3 * ramp(t, tJi - 0.3, 0.3), 80, '#f6c453'); caption(c, 'vint le chercher · les anges ne sont jamais représentés', 480, a3 * ramp(t, tCh - 0.3, 0.3), 30);
    },
  },
  // 4. al-Buraq (Bukhari 3887: white, its stride as far as its sight) — never drawn: we ride (point of view); « Glory be to Him who took His servant by night… » (Al-Isra 1)
  buraq: {
    grade: 'rgba(225,230,255,0.04)',
    draw(c, t, d) {
      const tBo = at('buraq', 'bouraq', 0, 3.2), tBl = at('buraq', 'blanche', 0, 4.6), tCh = at('buraq', 'chaque', 0, 5.6), tRe = at('buraq', 'regard', 0, 7.6), tGl = at('buraq', 'gloire', 0, 8.6),
        tSe = at('buraq', 'serviteur', 0, 11.4), tSa = at('buraq', 'sacree', 0, 13.0), tLo = at('buraq', 'lointaine', 0, 14.8);
      const arr = ramp(t, tSa, tLo - tSa + 1.2);
      shots(c, t, [
        [0, (cc, q) => journey62(cc, t, { speed: 3400, z: 1 })],
        [tCh - 0.3, (cc, q) => desert62(cc, t, { z: lerp(1.0, 1.05, ease(seg(q, 0, tGl - tCh))), trail: ease(seg(q, 0.1, tGl - tCh - 0.2)) })],
        [tGl - 0.3, (cc, q) => journey62(cc, t, { speed: 4400, arrive: arr, z: 1 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade62(t, 0.05, tCh, d); topShade(c, a1 * 1.9); seriesTag62(c, a1); caption(c, 'selon les hadiths authentiques', 250, a1, 34);
      bigWord27(c, 'AL-BOURAQ', 360, a1 * ramp(t, tBo - 0.4, 0.3), 100, '#f6c453'); bigWord27(c, 'UNE MONTURE BLANCHE', 460, a1 * ramp(t, tBl - 0.5, 0.3), 58); caption(c, 'Sahih al-Bukhari 3887 · elle n\'est pas représentée', 535, a1 * ramp(t, tBl + 0.3, 0.3), 28);
      const a2 = fade62(t, tCh - 0.3, tGl, d); quote62(c, 'CHAQUE PAS…', 'AUSSI LOIN QUE PORTE LE REGARD', a2, 260, 90, 54, ramp(t, tRe - 0.8, 0.3)); seriesTag62(c, a2);
      const a3 = fade62(t, tGl - 0.3, null, d); topShade(c, a3 * 1.9); seriesTag62(c, a3); arabic(c, 'سبحان الذي أسرى بعبده ليلا', 230, a3, 64);
      bigWord27(c, '« GLOIRE À CELUI QUI A FAIT', 320, a3 * ramp(t, tGl - 0.3, 0.3), 46); bigWord27(c, 'VOYAGER DE NUIT SON SERVITEUR »', 382, a3 * ramp(t, tSe - 0.6, 0.3), 46, '#f6c453');
      map62(c, ease(seg(t, tSa - 0.6, tLo + 0.4)), a3 * ramp(t, tSe - 0.2, 0.4), 760); caption(c, 'de la Mosquée sacrée à la Mosquée la plus lointaine · Al-Isra, verset 1', 1080, a3 * ramp(t, tSa - 0.2, 0.3), 28);
    },
  },
  // 5. in Jerusalem the prophets were gathered, and he led them in prayer (Muslim 172): the place in front of the rows = empty light
  aqsa: {
    grade: 'rgba(230,232,255,0.04)',
    draw(c, t, d) {
      const tJe = at('aqsa', 'jerusalem', 0, 0.4), tPr = at('aqsa', 'prophetes', 0, 1.6), tRe = at('aqsa', 'reunis', 0, 2.6), tLu = at('aqsa', 'lui', 0, 3.8), tGu = at('aqsa', 'guida', 0, 4.4), tPi = at('aqsa', 'priere', 0, 5.6);
      const bow = ease(seg(t, tPi + 0.3, tPi + 1.6));
      shots(c, t, [
        [0, (cc, q) => aqsa62(cc, t, { z: lerp(0.94, 1.0, ease(seg(q, 0, tLu))), cy: 1280, arrive: 0.4 * (1 - ramp(t, 0.2, 1.5)) })],
        [tLu - 0.3, (cc, q) => aqsa62(cc, t, { z: lerp(1.12, 1.18, ease(seg(q, 0, d - tLu))), cx: 520, cy: 1330, bow, takbir: ramp(t, tGu - 0.2, 0.4) * (1 - bow), lit: 1 + 0.5 * ramp(t, tGu, 0.6) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade62(t, 0.05, tLu, d); topShade(c, a1 * 1.9); seriesTag62(c, a1); arabic(c, 'المسجد الأقصى', 260, a1, 100); bigWord27(c, 'À JÉRUSALEM', 390, a1 * ramp(t, tJe - 0.4, 0.3), 76);
      bigWord27(c, 'LES PROPHÈTES RÉUNIS', 480, a1 * ramp(t, tPr - 0.4, 0.3), 62, '#f6c453');
      const a2 = fade62(t, tLu - 0.3, null, d); quote62(c, 'C\'EST LUI QUI LES GUIDA', 'DANS LA PRIÈRE', a2, 260, 62, 84, ramp(t, tPi - 0.5, 0.3)); seriesTag62(c, a2);
      caption(c, 'Sahih Muslim 172 · paix et bénédictions sur lui', 480, a2 * ramp(t, tPi + 0.2, 0.3), 30);
    },
  },
  // 6. then he rose, heaven after heaven: Adam (1), 'Issa and Yahya (2), Yusuf (3), Idris (4), Harun (5), Musa (6), Ibrahim (7) (Bukhari 3887)
  heavens: {
    grade: 'rgba(240,230,255,0.04)',
    draw(c, t, d) {
      const tMo = at('heavens', 'monta', 0, 0.6), tAd = at('heavens', 'adam', 0, 3.6), tIs = at('heavens', 'issa', 0, 4.4), tYu = at('heavens', 'youssouf', 0, 5.8), tId = at('heavens', 'idris', 0, 6.6),
        tHa = at('heavens', 'harun', 0, 7.3), tMu = at('heavens', 'moussa', 0, 8.0), tSe = at('heavens', 'septieme', 0, 9.6), tIb = at('heavens', 'ibrahim', 0, 10.4), tPa = at('heavens', 'paix', 0, 11.2);
      const marks = [[0, 0.75], [tAd, 1], [tIs, 2], [tYu, 3], [tId, 4], [tHa, 5], [tMu, 6], [tIb, 7]];
      let lvl = 0.75; for (let i = 1; i < marks.length; i++) lvl = lerp(lvl, marks[i][1], ease(seg(t, marks[i][0] - 0.75, marks[i][0] - 0.05)));
      heavens62(c, t, { lvl, z: lerp(0.96, 1.0, seg(t, 0, d)) });
      const cur = Math.round(lvl), name = NAMES62[cur] || '', nk = clamp(1 - Math.abs(lvl - cur) * 3);
      const a1 = fade62(t, 0.05, tAd - 0.6, d); quote62(c, 'PUIS IL MONTA,', 'DE CIEL EN CIEL', a1, 260, 84, 84, ramp(t, tMo + 0.2, 0.3)); seriesTag62(c, a1);
      const a2 = ramp(t, tAd - 0.85, 0.3) * (1 - seg(t, d - 0.4, d)); topShade(c, a2 * 1.9); seriesTag62(c, a2);
      if (cur >= 1) bigWord27(c, name, 380, a2 * nk, cur === 2 ? 70 : 86, '#f6c453');
      caption(c, cur === 7 ? 'au septième ciel · paix sur eux' : 'paix sur lui', 460, a2 * nk * (cur === 2 ? 0 : 1), 32); if (cur === 2) caption(c, 'paix sur eux', 460, a2 * nk, 32);
      levels62(c, lvl, a2, 250); caption(c, 'Sahih al-Bukhari 3887', 1190, a2 * ramp(t, tPa, 0.4), 26);
    },
  },
  // 7. the Lote Tree of the Utmost Boundary; « when there covered the Lote Tree that which covered it; the sight did not swerve… he saw some of the greatest signs of his Lord » (An-Najm 14-18)
  sidra: {
    grade: 'rgba(255,236,225,0.05)',
    draw(c, t, d) {
      const tAr = at('sidra', 'arriva', 0, 0.4), tLo = at('sidra', 'lotus', 0, 1.2), tLi = at('sidra', 'limite', 0, 1.9), tQu = at('sidra', 'quand', 0, 2.6), tCo = at('sidra', 'couvert', 0, 3.6), tVu = at('sidra', 'vue', 0, 5.8),
        tVi = at('sidra', 'vu', 1, 8.2), tMe = at('sidra', 'merveilles', 0, 10.4), tSe = at('sidra', 'seigneur', 0, 11.6);
      shots(c, t, [
        [0, (cc, q) => heavens62(cc, t, { lvl: lerp(7, 7.7, ease(seg(q, 0, tLo + 0.3))), z: 1.0 })],
        [tLo - 0.1, (cc, q) => sidra62(cc, t, { z: lerp(1.2, 1.0, ease(seg(q, 0, tVi - tLo))), cy: lerp(1150, 1000, ease(seg(q, 0, tVi - tLo))), cover: ramp(t, tCo - 0.3, 1.6), glowK: ramp(t, tMe - 0.5, 1.5) })],
        [tVi - 0.3, (cc, q) => sidra62(cc, t, { z: lerp(0.98, 0.94, ease(seg(q, 0, d - tVi))), cy: 1040, cover: 1, glowK: ramp(t, tMe - 0.5, 1.5) })],
      ]);
      flashW(c, 0.14 * Math.sin(Math.PI * seg(t, tLo - 0.4, tLo + 0.4)));
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade62(t, 0.05, tQu, d); shade62(c, a1, 760); seriesTag62(c, a1); arabic(c, 'سدرة المنتهى', 270, a1 * ramp(t, tLo - 0.4, 0.3), 110);
      bigWord27(c, 'LE LOTUS', 400, a1 * ramp(t, tLo - 0.3, 0.3), 84, '#f6c453'); bigWord27(c, 'DE LA LIMITE', 490, a1 * ramp(t, tLi - 0.4, 0.3), 70);
      const a2 = fade62(t, tQu - 0.3, tVi, d); shade62(c, a2, 760); seriesTag62(c, a2); arabic(c, 'إذ يغشى السدرة ما يغشى', 250, a2, 76);
      bigWord27(c, '« QUAND LE LOTUS FUT COUVERT', 360, a2 * ramp(t, tCo - 0.6, 0.3), 44); bigWord27(c, 'DE CE QUI LE COUVRAIT »', 420, a2 * ramp(t, tCo + 0.2, 0.3), 50, '#f6c453');
      caption(c, 'An-Najm 16 · des papillons d\'or, selon Ibn Mas\'oud (Muslim 173)', 490, a2 * ramp(t, tCo + 0.8, 0.3), 26);
      bigWord27(c, 'LA VUE NE S\'EST PAS DÉTOURNÉE', 570, a2 * ramp(t, tVu - 0.4, 0.3), 44);
      const a3 = fade62(t, tVi - 0.3, null, d); shade62(c, a3, 760); seriesTag62(c, a3); arabic(c, 'لقد رأى من آيات ربه الكبرى', 250, a3, 72);
      bigWord27(c, 'LES PLUS GRANDES MERVEILLES', 370, a3 * ramp(t, tMe - 0.6, 0.3), 54, '#f6c453'); bigWord27(c, 'DE SON SEIGNEUR »', 450, a3 * ramp(t, tSe - 0.5, 0.3), 60); caption(c, 'An-Najm, verset 18', 520, a3 * ramp(t, tSe + 0.3, 0.3), 30);
    },
  },
  // 8. the prayer is prescribed; going down, Musa: « go back to your Lord and ask Him to lighten it »; back and forth… « I feel shy before my Lord » (Bukhari 349, 3207)
  gift: {
    grade: 'rgba(240,232,255,0.04)',
    draw(c, t, d) {
      const tPs = at('gift', 'prescrivit', 0, 1.4), tPr = at('gift', 'priere', 0, 2.4), tRd = at('gift', 'redescendant', 0, 3.4), tMo = at('gift', 'moussa', 0, 4.4), tRt = at('gift', 'retourne', 0, 5.6), tAl = at('gift', 'd\'alleger', 0, 8.0),
        tRm = at('gift', 'remonta', 0, 9.2), tEn = at('gift', 'encore', 0, 9.8), tJu = at('gift', 'jusqu', 0, 11.6), tHo = at('gift', 'honte', 0, 12.8), tSe = at('gift', 'seigneur', 1, 13.8);
      const trips = t < tRm ? 0 : (t - tRm) * 2.2, stop = t > tHo - 0.2;
      shots(c, t, [
        [0, (cc, q) => sidra62(cc, t, { z: lerp(0.94, 0.9, ease(seg(q, 0, tRd))), cy: 1040, cover: 1, glowK: 1 })],
        [tRd - 0.3, (cc, q) => heavens62(cc, t, { lvl: lerp(7, 6, ease(seg(q, 0, tMo - tRd + 0.4))), z: 1.0, greet: ramp(t, tMo - 0.2, 0.5) })],
        [tRm - 0.3, (cc, q) => heavens62(cc, t, { lvl: 6, z: lerp(0.84, 0.8, ease(seg(q, 0, d - tRm))), greet: 0.4, beam: { k: ramp(t, tRm - 0.2, 0.6), trips: stop ? 0 : trips } })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade62(t, 0.05, tRd, d); shade62(c, a1, 760); seriesTag62(c, a1); arabic(c, 'الصلاة', 270, a1 * ramp(t, tPr - 0.5, 0.3), 130); bigWord27(c, 'LA PRIÈRE', 410, a1 * ramp(t, tPr - 0.4, 0.3), 92, '#f6c453');
      caption(c, 'c\'est là qu\'Allah la prescrivit · Sahih al-Bukhari 349', 490, a1 * ramp(t, tPs - 0.2, 0.3), 30);
      const a2 = fade62(t, tRd - 0.3, tRm, d); topShade(c, a2 * 1.9); seriesTag62(c, a2); arabic(c, 'ارجع إلى ربك فاسأله التخفيف', 250, a2 * ramp(t, tRt - 0.5, 0.3), 64);
      bigWord27(c, '« RETOURNE VERS TON SEIGNEUR', 350, a2 * ramp(t, tRt - 0.4, 0.3), 46); bigWord27(c, 'DEMANDE-LUI D\'ALLÉGER »', 420, a2 * ramp(t, tAl - 0.8, 0.3), 56, '#f6c453');
      caption(c, 'Moussa, paix sur lui', 490, a2 * ramp(t, tMo - 0.2, 0.3), 32);
      const a3 = fade62(t, tRm - 0.3, tJu, d); quote62(c, 'IL REMONTA,', 'ENCORE ET ENCORE…', a3, 260, 84, 76, ramp(t, tEn - 0.4, 0.3)); seriesTag62(c, a3);
      const a4 = fade62(t, tJu - 0.3, null, d); topShade(c, a4 * 1.9); seriesTag62(c, a4); arabic(c, 'استحييت من ربي', 260, a4 * ramp(t, tHo - 0.6, 0.3), 104);
      bigWord27(c, '« J\'AI HONTE', 390, a4 * ramp(t, tHo - 0.4, 0.3), 76); bigWord27(c, 'DEVANT MON SEIGNEUR »', 475, a4 * ramp(t, tSe - 0.5, 0.3), 70, '#f6c453'); caption(c, 'Sahih al-Bukhari 349', 545, a4 * ramp(t, tSe + 0.3, 0.3), 30);
    },
  },
  // 9. back before dawn; in the morning Quraysh mocked (Bukhari 3886); Allah showed him Jerusalem and he described it; Abu Bakr: « if he said it, it is true » (al-Hakim)
  morning: {
    grade: 'rgba(255,236,215,0.04)',
    draw(c, t, d) {
      const tAu = at('morning', 'l\'aube', 0, 1.0), tRe = at('morning', 'retour', 0, 2.2), tMa = at('morning', 'matin', 0, 3.0), tMq = at('morning', 'moqua', 0, 4.2), tJe = at('morning', 'jerusalem', 0, 5.0), tNu = at('morning', 'nuit', 0, 6.4),
        tMs = at('morning', 'mais', 0, 7.0), tVo = at('morning', 'voir', 0, 8.4), tDe = at('morning', 'decrivit', 0, 10.0), tDt = at('morning', 'detail', 0, 10.8), tSl = at('morning', 'selon', 0, 12.4),
        tAb = at('morning', 'abu', 0, 13.6), tDi = at('morning', 'dit', 1, 15.4), tVr = at('morning', 'vrai', 0, 16.6);
      const dawn = ease(seg(t, 0, tMa));
      shots(c, t, [
        [0, (cc, q) => mecca62(cc, t, { z: lerp(1.05, 1.1, ease(seg(q, 0, tMa))), cx: 540, cy: 1180, dawn: 0.2 + 0.8 * dawn, crowd: false, fg: false, hijr: true, trail: 1 - ramp(t, 0.2, 1.6), heavens: 1 - ramp(t, 0.2, 1.6), lit: 7 })],
        [tMa - 0.3, (cc, q) => mecca62(cc, t, { z: lerp(1.05, 1.1, ease(seg(q, 0, d - tMa))), cx: 540, cy: 1200, night: 0, dusk: 0.05, crowd: true, fg: false, people: pc => quraysh62(pc, t, { laugh: 1 - ramp(t, tMs, 0.6), look: ramp(t, tVo - 0.3, 0.8) }) })],
        [tSl - 0.3, (cc, q) => card59(cc, bc => mecca62(bc, t, { z: 1.4, cx: 760, cy: 1300, night: 0, dusk: 0.05, crowd: true, fg: false }), 1)],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade62(t, 0.05, tMa, d); quote62(c, 'AVANT L\'AUBE,', 'IL ÉTAIT DE RETOUR', a1, 260, 84, 80, ramp(t, tRe - 0.6, 0.3)); seriesTag62(c, a1);
      const a2 = fade62(t, tMa - 0.3, tMs, d); topShade(c, a2 * 1.9); seriesTag62(c, a2); caption(c, 'au matin, Qouraych se moqua', 260, a2 * ramp(t, tMq - 0.5, 0.3), 38);
      bigWord27(c, '« JÉRUSALEM,', 370, a2 * ramp(t, tJe - 0.3, 0.3), 86); bigWord27(c, 'EN UNE NUIT ? »', 470, a2 * ramp(t, tNu - 0.6, 0.3), 86, '#f6c453');
      const a3 = fade62(t, tMs - 0.3, tSl, d); topShade(c, a3 * 1.9); seriesTag62(c, a3); bigWord27(c, 'ALLAH LUI FIT VOIR LA VILLE', 240, a3, 52, '#f6c453');
      caption(c, 'il la décrivit, détail après détail · Sahih al-Bukhari 3886', 310, a3 * ramp(t, tDe - 0.3, 0.3), 28);
      if (a3 > 0) { c.save(); c.globalAlpha = a3; vision62(c, t, ramp(t, tVo - 0.5, 1.0), 540, 700, 290); c.restore(); }
      const a4 = fade62(t, tSl - 0.3, null, d); topShade(c, a4 * 1.4); seriesTag62(c, a4); caption(c, 'selon les récits, Abu Bakr dit :', 330, a4 * ramp(t, tAb - 0.4, 0.3), 38);
      arabic(c, 'إن كان قال فقد صدق', 470, a4 * ramp(t, tDi - 0.4, 0.3), 92);
      bigWord27(c, '« S\'IL L\'A DIT,', 610, a4 * ramp(t, tDi - 0.2, 0.3), 84); bigWord27(c, 'ALORS C\'EST VRAI »', 710, a4 * ramp(t, tVr - 0.7, 0.3), 84, '#f6c453');
      caption(c, 'rapporté par al-Hakim · depuis, on l\'appelle As-Siddiq', 800, a4 * ramp(t, tVr + 0.3, 0.3), 30);
    },
  },
  // 10. the question to the viewer: how many prayers at the very beginning? 10? 30? 50? → fifty; five remain… worth fifty (Bukhari 349)
  question: {
    grade: 'rgba(240,232,255,0.04)',
    draw(c, t, d) {
      const tAv = at('question', 'avis', 0, 0.4), tCo = at('question', 'combien', 0, 2.0), tPr = at('question', 'prescrites', 0, 4.2), tDi = at('question', 'dix', 0, 5.2), tTr = at('question', 'trente', 0, 6.0),
        tCq = at('question', 'cinquante', 0, 6.8), tCe = at('question', 'c\'etait', 0, 7.8), tC2 = at('question', 'cinquante', 1, 8.6), tRs = at('question', 'reste', 0, 9.6), tCi = at('question', 'cinq', 2, 10.4), tVa = at('question', 'valent', 0, 11.2), tC3 = at('question', 'cinquante', 2, 11.8);
      blurLayer(c, 8, bc => heavens62(bc, t, { lvl: 6.15, z: 0.86, greet: 0.2 }), 2);
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = 'rgba(8,8,20,0.25)'; c.fillRect(0, 0, W, H);
      const a1 = fade62(t, 0.1, tCe, d); quote62(c, 'À TON AVIS…', 'COMBIEN DE PRIÈRES AU DÉBUT ?', a1, 260, 90, 52, ramp(t, tCo - 0.3, 0.3)); seriesTag62(c, a1);
      caption(c, 'réponds en commentaire', 470, a1 * ramp(t, tPr, 0.3), 34);
      guess62(c, [ramp(t, tDi - 0.3, 0.25), ramp(t, tTr - 0.3, 0.25), ramp(t, tCq - 0.3, 0.25)], a1, 660);
      const a2 = fade62(t, tCe - 0.3, null, d); topShade(c, a2 * 1.9); seriesTag62(c, a2);
      const steps = Math.floor(9 * ease(seg(t, tRs - 0.2, tCi - 0.1))), n = 50 - 5 * steps;
      prayers62(c, n, a2, 760, ramp(t, tCi, 0.7));
      bigWord27(c, t < tRs ? 'CINQUANTE' : 'CINQ…', 300, a2 * (t < tRs ? ramp(t, tC2 - 0.4, 0.3) : ramp(t, tCi - 0.4, 0.3)), 84, '#f6c453');
      bigWord27(c, 'QUI VALENT CINQUANTE', 1110, a2 * ramp(t, tVa - 0.4, 0.3), 56); arabic(c, 'هي خمس وهي خمسون', 1200, a2 * ramp(t, tC3 - 0.2, 0.3), 60);
      caption(c, 'Sahih al-Bukhari 349', 1262, a2 * ramp(t, tC3 + 0.3, 0.3), 26);
    },
  },
  // 11. the lesson: he rose up to the heaven and brought you back the prayer; each prayer is your meeting with Allah: do not miss it
  lesson: {
    grade: 'rgba(240,232,255,0.05)',
    draw(c, t, d) {
      const tMo = at('lesson', 'monte', 0, 0.5), tCi = at('lesson', 'ciel', 0, 1.4), tRa = at('lesson', 'rapporte', 0, 2.6), tPr = at('lesson', 'priere', 0, 3.4), tCh = at('lesson', 'chaque', 0, 4.2),
        tRv = at('lesson', 'rendez', 0, 5.6), tAl = at('lesson', 'allah', 0, 6.6), tNe = at('lesson', 'ne', 0, 7.4), tMa = at('lesson', 'manque', 0, 8.0);
      shots(c, t, [
        [0, (cc, q) => hero62(cc, t, { z: lerp(1.05, 1.12, ease(seg(q, 0, tCh))) })],
        [tCh - 0.3, (cc, q) => rows61(cc, t, { z: lerp(1.1, 1.14, ease(seg(q, 0, tNe - tCh))), bow: ease(seg(t, tRv - 0.2, tRv + 1.0)), lit: 1.2 })],
        [tNe - 0.4, (cc, q) => hero62(cc, t, { z: lerp(1.2, 1.26, ease(seg(q, 0, d - tNe))) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = fade62(t, 0.05, tCh, d); quote62(c, 'IL EST MONTÉ JUSQU\'AU CIEL…', 'ET IL T\'A RAPPORTÉ LA PRIÈRE', a1, 260, 56, 54, ramp(t, tRa - 0.4, 0.3)); seriesTag62(c, a1);
      const a2 = fade62(t, tCh - 0.3, tNe, d); quote62(c, 'CHAQUE PRIÈRE,', 'TON RENDEZ-VOUS AVEC ALLAH', a2, 260, 84, 56, ramp(t, tRv - 0.4, 0.3)); seriesTag62(c, a2);
      const a3 = fade62(t, tNe - 0.4, null, d); topShade(c, a3 * 1.9); seriesTag62(c, a3); bigWord27(c, 'NE LE MANQUE PAS.', 380, a3 * ramp(t, tMa - 0.4, 0.3), 92, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(225,230,255,0.04)',
    draw(c, t, d) {
      hero62(c, 60 + t, { z: lerp(1.18, 1.14, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.34)'; c.fillRect(0, 0, W, H);
      ctaText62(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(225,230,255,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) { const cd = ((window.TL.scenes || []).find(s => s.id === 'cta') || { dur: 6 }).dur; hero62(c, 60 + cd + t, { z: lerp(1.14, 1.12, seg(t, 0, d - 0.8)) }); }
      else hero62(c, 0, { z: 1.12 });
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.34 * k})`; c.fillRect(0, 0, W, H);
      ctaText62(c, k);
      flashW(c, 0.2 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTexts62(c, 1, 0); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      hero62(c, 3.0, { z: 1.25, cx: 560, cy: 1200 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.9)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTag62(c, 1);
      arabic(c, 'الإسراء والمعراج', 280, 1, 110);
      textGlow(c, 'En une seule nuit…', W / 2, 430, 'italic 500 64px Lora', '#fff6e0', 1, '#000', 22);
      textGlow(c, 'de La Mecque au septième ciel', W / 2, 510, 'italic 500 52px Lora', '#fff6e0', 1, '#000', 22);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.88)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      textS(c, 'LE VOYAGE NOCTURNE', 1700, 1, '700 86px Lora', 86, '#f6c453', 22);
      textGlow(c, 'Al-Isra wal-Mi\'raj · sourate Al-Isra, verset 1', W / 2, 1790, 'italic 500 38px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
