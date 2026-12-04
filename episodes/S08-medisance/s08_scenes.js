
// ---------- « Mises en situation » episode 8 scenes
const bedAt8 = (c, T, o = {}) => push => push(1501, () => saraBedS8(c, T, o));
const SCENES = {
  // 1. HOOK — she said bad things about her best friend behind her back… and the next day, that same friend defended her
  hook: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      const tAm = at('hook', 'amie', 0, 2.2), tDo = at('hook', 'dos', 0, 3.0), tLe = at('hook', 'lendemain', 0, 4.0), tDe = at('hook', 'defendue', 0, 6.0);
      shots(c, t, [
        [0, (cc, q) => heroS8(cc, t, { z: lerp(0.98, 1.03, ease(seg(q, 0, tLe))) })],
        [tLe - 0.3, (cc, q) => yardS3(cc, t, { z: lerp(1.45, 1.52, ease(seg(q, 0, d - tLe))), cx: 170, cy: 1380,
          items: defendItemsS8(cc, t, { maya: { armUp: 0.5, bracelet: 0.9 }, kenza: false, yas: false, sara: { lean: 0.03 } }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      hookTextsS8(c, 1 - ramp(t, tLe - 0.5, 0.25));
      const a2 = ramp(t, tLe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET LE LENDEMAIN, C\'EST CETTE AMIE', 'QUI L\'A DÉFENDUE', a2, 260, 54, 86, ramp(t, tDe - 0.6, 0.3)); seriesTagS8(c, a2);
    },
  },
  // 2. a situation of every day; the open loop: this small red bracelet tied on her wrist… wait to see who wears the same one
  promise: {
    grade: 'rgba(230,215,250,0.04)',
    draw(c, t, d) {
      const tJo = at('promise', 'jours', 0, 2.2), tBr = at('promise', 'bracelet', 0, 3.4), tPo = at('promise', 'poignet', 0, 4.8), tMe = at('promise', 'meme', 0, 7.0);
      shots(c, t, [
        [0, (cc, q) => roomS8(cc, t, { z: lerp(1.05, 1.1, ease(seg(q, 0, tBr))), cx: 420, cy: 1220, items: bedAt8(cc, t) })],
        [tBr - 0.3, (cc, q) => chatS8(cc, t, { z: lerp(1.0, 1.9, ease(seg(q, 0.2, tPo - tBr + 1.2))), cx: lerp(540, 556, ease(seg(q, 0.2, tPo - tBr + 1.2))), cy: lerp(1040, 1650, ease(seg(q, 0.2, tPo - tBr + 1.2))), k1: 0, bk: ramp(q, tPo - tBr - 0.2, 0.6) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a0 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tBr - 0.4, 0.25)); quoteS4(c, 'UNE SITUATION', 'DE TOUS LES JOURS', a0, 260, 76, 80, ramp(t, tJo - 0.6, 0.3)); seriesTagS8(c, a0);
      caption(c, 'mise en situation — histoire inventée, leçon du Coran', 480, a0, 30);
      const a1 = ramp(t, tBr - 0.2, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'CE PETIT BRACELET ROUGE…', 'QUI PORTE LE MÊME ?', a1, 260, 70, 84, ramp(t, tMe - 0.8, 0.3));
    },
  },
  // 3. one evening, sitting on her bed, Sara was chatting on the group « Les filles »; Kenza wrote: « Maya is so full of herself since she became class rep, no? »
  group: {
    grade: 'rgba(225,215,250,0.05)',
    draw(c, t, d) {
      const tSo = at('group', 'soir', 0, 0.5), tLi = at('group', 'lit', 0, 1.6), tFi = at('group', 'filles', 0, 4.0), tKe = at('group', 'kenza', 0, 4.8), tRa = at('group', 'raconte', 0, 6.4), tDe = at('group', 'deleguee', 0, 8.4);
      shots(c, t, [
        [0, (cc, q) => roomS8(cc, t, { z: lerp(1.55, 1.65, ease(seg(q, 0, tKe))), cx: lerp(300, 260, ease(seg(q, 0, tKe))), cy: 1240, items: bedAt8(cc, t) })],
        [tKe - 0.3, (cc, q) => chatS8(cc, t, { z: lerp(1.0, 1.06, ease(seg(q, 0, d - tKe))), k1: ramp(q, 0.5, 0.35), hesitate: 0 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tKe - 0.4, 0.25)); quoteS4(c, 'UN SOIR, SARA DISCUTAIT', 'SUR LE GROUPE « LES FILLES »', a1, 260, 66, 64, ramp(t, tFi - 0.9, 0.3));
      const a2 = ramp(t, tKe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'KENZA ÉCRIVIT :', '« MAYA SE LA RACONTE… »', a2, 260, 72, 76, ramp(t, tRa - 0.5, 0.3));
    },
  },
  // 4. Sara hesitated… then she typed: « Totally! And she copies everything from me. » The laughs came one by one. Sara laughed too… but she would never have said it in front of Maya
  reply: {
    grade: 'rgba(225,215,250,0.05)',
    draw(c, t, d) {
      const tHe = at('reply', 'hesita', 0, 0.6), tTa = at('reply', 'tapa', 0, 2.2), tGr = at('reply', 'grave', 0, 2.8), tMo = at('reply', 'moi', 0, 5.4), tRi = at('reply', 'rires', 0, 6.4), tUn = at('reply', 'par', 0, 7.4),
        tRt = at('reply', 'rit', 0, 8.6), tJa = at('reply', 'jamais', 0, 9.8), tDv = at('reply', 'devant', 0, 11.0), tMa = at('reply', 'maya', 0, 11.6);
      shots(c, t, [
        [0, (cc, q) => chatS8(cc, t, { z: lerp(1.06, 1.12, ease(seg(q, 0, tRt))), k1: 1, hesitate: 1, type: seg(q, tTa - 0.2, tMo + 0.2), sent: ramp(q, tMo + 0.25, 0.35), n: q < tRi ? 0 : (q - tRi + 0.1) / 0.55 })],
        [tRt - 0.3, (cc, q) => roomS8(cc, t, { z: lerp(1.7, 1.78, ease(seg(q, 0, tDv - tRt))), cx: 250, cy: 1250, items: bedAt8(cc, t, { laugh: 1 - ramp(q, tJa - tRt - 0.3, 0.6) }),
          post: c2 => { const b = { x: SARABED8.x, y: SARABED8.y, h: SARABED8.h, pose: 'sit' }; haS3(c2, ...headS8(b), 1 - ramp(q, tJa - tRt - 0.5, 0.5), t, 1, 30); } })],
        [tDv - 0.3, (cc, q) => roomS8(cc, t, { z: lerp(3.0, 3.25, ease(seg(q, 0, d - tDv))), cx: 196, cy: 920, photo: ramp(q, tMa - tDv - 0.2, 0.6), dim: 0.3 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tRi - 0.4, 0.25)); quoteS4(c, 'SARA HÉSITA… PUIS ELLE TAPA :', '« GRAVE ! ELLE COPIE TOUT SUR MOI »', a1, 260, 58, 54, ramp(t, tGr - 0.5, 0.3));
      const a2 = ramp(t, tRi - 0.3, 0.25) * (1 - ramp(t, tRt - 0.4, 0.25)); quoteS4(c, 'LES RIRES ARRIVÈRENT', 'UN PAR UN', a2, 260, 74, 92, ramp(t, tUn - 0.5, 0.3));
      const a3 = ramp(t, tRt - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'SARA RIT AUSSI… MAIS JAMAIS', 'ELLE NE L\'AURAIT DIT DEVANT MAYA', a3, 260, 60, 56, ramp(t, tDv - 0.6, 0.3));
    },
  },
  // 5. the next morning, in the yard, Sara arrived a little late; behind the plane tree, she heard Kenza: « And Sara, honestly, she thinks she's smarter than everybody… »
  yard: {
    grade: 'rgba(255,235,200,0.04)',
    draw(c, t, d) {
      const tLe = at('yard', 'lendemain', 0, 0.4), tCo = at('yard', 'cour', 0, 2.0), tRe = at('yard', 'retard', 0, 3.8), tPl = at('yard', 'platane', 0, 4.8), tEn = at('yard', 'entendit', 0, 5.4), tKe = at('yard', 'kenza', 0, 6.0), tFr = at('yard', 'franchement', 0, 7.4), tMl = at('yard', 'maligne', 0, 8.6);
      const walkEnd = tPl - 0.2;
      shots(c, t, [
        [0, (cc, q) => { const dist = Math.min(1, q / walkEnd) * 430, x = -530 + dist, moving = q < walkEnd;
          yardS3(cc, t, { z: lerp(0.86, 0.9, ease(seg(q, 0, tPl))), cx: lerp(200, 150, ease(seg(q, 0, tPl))), cy: 1330,
            items: defendItemsS8(cc, t, { sara: { x, walk: moving ? stepOf(dist, hS1(POS8.sara.y) * 0.97 * 0.82) : undefined }, maya: { bracelet: undefined, dir: 1 }, kenza: { talk: 0.6 }, yas: {} }) }); }],
        [tPl - 0.3, (cc, q) => yardS3(cc, t, { z: lerp(2.0, 2.1, ease(seg(q, 0, tKe - tPl))), cx: -80, cy: 1210, items: defendItemsS8(cc, t, { sara: { lean: 0.04 }, maya: false, kenza: false, yas: false }) })],
        [tKe - 0.3, (cc, q) => yardS3(cc, t, { z: lerp(1.5, 1.56, ease(seg(q, 0, d - tKe))), cx: 500, cy: 1340,
          items: defendItemsS8(cc, t, { sara: false, maya: { bracelet: undefined }, kenza: { talk: 1, reach: 0.25 }, yas: { laugh: ramp(q, tMl - tKe - 0.3, 0.4) }, ha: ramp(q, tMl - tKe - 0.2, 0.4) }) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tPl - 0.4, 0.25)); quoteS4(c, 'LE LENDEMAIN MATIN,', 'DANS LA COUR', a1, 260, 76, 90, ramp(t, tCo - 0.6, 0.3));
      const a2 = ramp(t, tPl - 0.3, 0.25) * (1 - ramp(t, tKe - 0.4, 0.25)); quoteS4(c, 'DERRIÈRE LE PLATANE,', 'ELLE ENTENDIT…', a2, 260, 76, 84, ramp(t, tEn - 0.4, 0.3));
      const a3 = ramp(t, tKe - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, '« ET SARA, FRANCHEMENT…', 'ELLE SE CROIT PLUS MALIGNE »', a3, 260, 66, 64, ramp(t, tMl - 0.8, 0.3));
    },
  },
  // 6. Maya raised her hand: « Stop. Sara is my best friend. We don't talk about her when she's not here. » And on her wrist, Sara recognised… the same red bracelet
  defend: {
    grade: 'rgba(255,230,195,0.05)',
    draw(c, t, d) {
      const tLv = at('defend', 'leva', 0, 0.6), tSt = at('defend', 'stop', 0, 1.4), tMe = at('defend', 'meilleure', 0, 3.0), tOn = at('defend', 'parle', 0, 4.4), tQu = at('defend', 'quand', 0, 5.4), tLa = at('defend', 'la', 2, 6.6),
        tPo = at('defend', 'poignet', 0, 7.6), tRc = at('defend', 'reconnut', 0, 8.4), tBr = at('defend', 'bracelet', 0, 9.6);
      const up = ramp(t, tLv - 0.1, 0.5);
      shots(c, t, [
        [0, (cc, q) => yardS3(cc, t, { z: lerp(1.6, 1.68, ease(seg(q, 0, tOn))), cx: 410, cy: 1360,
          items: defendItemsS8(cc, t, { sara: false, maya: { armUp: 0.5 * up, bracelet: 0.4 }, kenza: { lean: -0.07 * ramp(q, tSt - 0.1, 0.4) }, yas: { lean: -0.04 * ramp(q, tSt, 0.4) } }) })],
        [tOn - 0.3, (cc, q) => heroS8(cc, t, { z: lerp(1.0, 1.04, ease(seg(q, 0, tPo - tOn))) })],
        [tPo - 0.3, (cc, q) => stopCloseS8(cc, t, { z: lerp(1.0, 1.12, ease(seg(q, 0, d - tPo))), cy: lerp(960, 1080, ease(seg(q, 0, d - tPo))), k: 1, glow: ramp(q, tBr - tPo - 0.4, 0.6) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tOn - 0.4, 0.25)); quoteS4(c, '« STOP. SARA,', 'C\'EST MA MEILLEURE AMIE »', a1 * ramp(t, tSt - 0.3, 0.3), 260, 84, 70, ramp(t, tMe - 0.6, 0.3));
      const a2 = ramp(t, tOn - 0.3, 0.25) * (1 - ramp(t, tPo - 0.4, 0.25)); quoteS4(c, '« ON NE PARLE PAS D\'ELLE', 'QUAND ELLE N\'EST PAS LÀ »', a2, 260, 66, 70, ramp(t, tQu - 0.5, 0.3));
      const a3 = ramp(t, tPo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'À SON POIGNET…', 'LE MÊME BRACELET ROUGE', a3, 260, 80, 74, ramp(t, tBr - 0.7, 0.3));
    },
  },
  // 7. behind the tree, Sara felt her throat tighten: last night, she was the one talking about Maya… and Maya was defending her. She opened the group and deleted her message
  shame: {
    grade: 'rgba(200,215,250,0.06)',
    draw(c, t, d) {
      const tGo = at('shame', 'gorge', 0, 1.6), tHi = at('shame', 'hier', 0, 2.8), tPa = at('shame', 'parlait', 0, 4.2), tDf = at('shame', 'defendait', 0, 6.6), tOu = at('shame', 'ouvrit', 0, 7.6), tEf = at('shame', 'effaca', 0, 9.0), tMs = at('shame', 'message', 0, 9.8);
      shots(c, t, [
        [0, (cc, q) => yardS3(cc, t, { z: lerp(2.3, 2.45, ease(seg(q, 0, tHi))), cx: -80, cy: 1190, dim: 0.35, items: defendItemsS8(cc, t, { sara: { lean: 0.05 + 0.03 * ramp(q, tGo, 0.6) }, maya: false, kenza: false, yas: false }) })],
        [tHi - 0.3, (cc, q) => yardS3(cc, t, { z: lerp(1.0, 1.05, ease(seg(q, 0, tOu - tHi))), cx: 330, cy: 1430, memory: 0.35,
          items: defendItemsS8(cc, t, { sara: { lean: 0.06 }, maya: { armUp: 0.5, bracelet: 0.5 }, kenza: { lean: -0.05 }, yas: { lean: -0.03 } }) })],
        [tOu - 0.3, (cc, q) => chatS8(cc, t, { bg: 'yard', z: lerp(1.04, 1.1, ease(seg(q, 0, d - tOu))), k1: 1, type: 1, sent: 1, n: 3, del: ramp(q, tEf - tOu, 0.5) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tHi - 0.4, 0.25)); quoteS4(c, 'DERRIÈRE L\'ARBRE,', 'SA GORGE SE SERRA', a1, 260, 76, 84, ramp(t, tGo - 0.4, 0.3));
      const a2 = ramp(t, tHi - 0.3, 0.25) * (1 - ramp(t, tOu - 0.4, 0.25)); quoteS4(c, 'HIER SOIR, C\'EST ELLE QUI PARLAIT…', 'ET MAYA, ELLE, LA DÉFENDAIT', a2, 260, 52, 64, ramp(t, tDf - 1.0, 0.3));
      const a3 = ramp(t, tOu - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ELLE OUVRIT LE GROUPE…', 'ET EFFAÇA SON MESSAGE', a3, 260, 72, 74, ramp(t, tEf - 0.4, 0.3));
    },
  },
  // 8. PEAK — she walked up: « Maya… yesterday, I said bad things about you on the group. Sorry. » Maya stayed silent… then took her hand: « Thank you for telling me to my face. » And the two red bracelets touched
  peak: {
    grade: 'rgba(255,225,190,0.07)',
    draw(c, t, d) {
      const tAv = at('peak', 'avanca', 0, 0.6), tHi = at('peak', 'hier', 0, 2.2), tPd = at('peak', 'pardon', 0, 5.0), tSi = at('peak', 'silencieuse', 0, 6.2), tPr = at('peak', 'prit', 0, 7.6), tMe = at('peak', 'merci', 0, 8.8), tFa = at('peak', 'face', 0, 10.6), tBr = at('peak', 'bracelets', 0, 12.2), tTo = at('peak', 'toucherent', 0, 13.2);
      const walkEnd = Math.max(1.6, tHi - 0.2), L = Math.hypot(POS8.saraH.x - POS8.sara.x, POS8.saraH.y - POS8.sara.y);
      shots(c, t, [
        [0, (cc, q) => { const dist = Math.min(1, q / walkEnd) * L, p = PATH8(POS8.sara.x, POS8.sara.y, POS8.saraH.x, POS8.saraH.y, dist), moving = q < walkEnd;
          const md = turnDir(q, 0.4, 1, -1, 0.6);
          yardS3(cc, t, { z: lerp(1.28, 1.36, ease(seg(q, 0, tSi))), cx: lerp(160, 230, ease(seg(q, 0, walkEnd))), cy: lerp(1380, 1360, ease(seg(q, 0, walkEnd))),
            items: push => { push(p.y, () => saraS8(cc, t, { x: p.x, y: p.y, dir: 1, bag: '#3a4a7a', walk: moving ? stepOf(dist, hS1(p.y) * 0.97 * 0.82) : undefined, lean: q > tPd - 0.3 ? 0.07 * ramp(q, tPd - 0.3, 0.4) : 0 }));
              push(POS8.mayaH.y, () => mayaS8(cc, t, { x: POS8.mayaH.x, y: POS8.mayaH.y, dir: md, bag: '#5a2a3a' })); } }); }],
        [tSi - 0.3, (cc, q) => { const k = ramp(q, tPr - tSi - 0.3, 0.8);
          yardS3(cc, t, { z: lerp(1.75, 1.85, ease(seg(q, 0, tBr - tSi))), cx: 240, cy: 1350,
            items: push => { push(POS8.saraH.y, () => saraS8(cc, t, { x: POS8.saraH.x, y: POS8.saraH.y, dir: 1, bag: '#3a4a7a', reach: 0.5 * k, bracelet: 0.3 * k, lean: 0.05 * (1 - k) }));
              push(POS8.mayaH.y, () => mayaS8(cc, t, { x: POS8.mayaH.x, y: POS8.mayaH.y, dir: -1, bag: '#5a2a3a', reach: 0.5 * k, bracelet: 0.3 * k })); },
            post: c2 => { if (k > 0.9) { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, 238, POS8.mayaH.y - 146 * hS1(POS8.mayaH.y) * 0.97 / 300 * 0.82, 180, '#ffc890', 0.3 * ramp(q, tMe - tSi, 0.8)); c2.restore(); } } }); }],
        [tBr - 0.3, (cc, q) => fistsCloseS8(cc, t, { z: lerp(1.0, 1.08, ease(seg(q, 0, d - tBr))), k: ramp(q, 0, 1.2), glow: ramp(q, tTo - tBr - 0.2, 0.8) })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tSi - 0.4, 0.25)); quoteS4(c, '« MAYA… HIER, J\'AI DIT DU MAL', 'DE TOI SUR LE GROUPE. PARDON. »', a1 * ramp(t, tHi - 0.6, 0.3), 260, 58, 58, ramp(t, tPd - 1.4, 0.3));
      const a2 = ramp(t, tSi - 0.3, 0.25) * (1 - ramp(t, tBr - 0.4, 0.25)); quoteS4(c, 'MAYA RESTA SILENCIEUSE…', '« MERCI DE ME L\'AVOIR DIT EN FACE »', a2, 260, 68, 54, ramp(t, tMe - 0.5, 0.3));
      const a3 = ramp(t, tBr - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); quoteS4(c, 'ET LES DEUX BRACELETS ROUGES', 'SE TOUCHÈRENT', a3, 260, 64, 96, ramp(t, tTo - 0.6, 0.3));
    },
  },
  // 9. the question to the viewer; the Qur'an: « Do not backbite one another. Would one of you like to eat the flesh of his dead brother? You would hate it. » (Al-Hujurat 12)
  question: {
    grade: 'rgba(255,225,190,0.07)',
    draw(c, t, d) {
      const tEc = at('question', 'ecrit', 0, 1.6), tJa = at('question', 'jamais', 0, 3.6), tFa = at('question', 'face', 0, 4.8), tCo = at('question', 'coran', 0, 5.8), tMd = at('question', 'medisez', 0, 6.6), tCh = at('question', 'chair', 0, 9.4), tHo = at('question', 'horreur', 0, 11.8);
      shots(c, t, [
        [0, (cc, q) => yardS3(cc, t, { z: lerp(1.3, 1.36, ease(seg(q, 0, tCo))), cx: 240, cy: 1390, dim: 0.2,
          items: push => { push(POS8.saraH.y, () => saraS8(cc, t, { x: POS8.saraH.x, y: POS8.saraH.y, dir: 1, bag: '#3a4a7a', reach: 0.5, bracelet: 0.6 }));
            push(POS8.mayaH.y, () => mayaS8(cc, t, { x: POS8.mayaH.x, y: POS8.mayaH.y, dir: -1, bag: '#5a2a3a', reach: 0.5, bracelet: 0.6 })); } })],
        [tCo - 0.3, (cc, q) => fistsCloseS8(cc, t, { z: lerp(1.1, 1.16, ease(seg(q, 0, d - tCo))), cy: 1040, k: 1, glow: 0.6, dim: 0.3 })],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tCo - 0.4, 0.25)); topShadeS4(c, a1); bigWord27(c, 'ET TOI… TU AS DÉJÀ ÉCRIT', 280, a1, 64); bigWord27(c, 'SUR QUELQU\'UN CE QUE TU', 372, a1 * ramp(t, tEc - 0.3, 0.3), 56, '#f6c453');
      bigWord27(c, 'N\'OSERAIS JAMAIS LUI DIRE EN FACE ?', 455, a1 * ramp(t, tJa - 0.6, 0.3), 48, '#f6c453'); caption(c, 'ta réponse en commentaire', 535, a1 * ramp(t, tFa + 0.2, 0.3), 36);
      const a2 = ramp(t, tCo - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2); arabic(c, 'ولا يغتب بعضكم بعضا', 220, a2, 64);
      arabic(c, 'أيحب أحدكم أن يأكل لحم أخيه ميتا فكرهتموه', 305, a2 * ramp(t, tCh - 1.2, 0.3), 44);
      bigWord27(c, '« NE MÉDISEZ PAS LES UNS DES AUTRES »', 395, a2 * ramp(t, tMd - 0.6, 0.3), 44); bigWord27(c, 'MANGER LA CHAIR DE SON FRÈRE MORT ?', 470, a2 * ramp(t, tCh - 0.6, 0.3), 48, '#f6c453');
      bigWord27(c, '« VOUS EN AURIEZ HORREUR »', 545, a2 * ramp(t, tHo - 0.7, 0.3), 56, '#f6c453'); caption(c, 'Al-Hujurat, verset 12', 610, a2, 30);
    },
  },
  // 10. the lesson: backbiting is mentioning your brother in a way he hates… even if it is true (Sahih Muslim 2589); before writing about someone, ask yourself: would I say it in front of them?
  lesson: {
    grade: 'rgba(255,225,190,0.07)',
    draw(c, t, d) {
      const tPr = at('lesson', 'prophete', 0, 0.4), tMd = at('lesson', 'medisance', 0, 3.4), tPa = at('lesson', 'parler', 0, 4.6), tDt = at('lesson', 'deteste', 0, 6.8), tVr = at('lesson', 'vrai', 0, 8.2), tAv = at('lesson', 'avant', 0, 9.2), tEc = at('lesson', 'ecrire', 0, 9.8), tDr = at('lesson', 'dirais', 0, 12.2), tLu = at('lesson', 'lui', 1, 13.0);
      shots(c, t, [
        [0, (cc, q) => yardS3(cc, t, { z: lerp(1.08, 1.0, ease(seg(q, 0, tAv))), cx: 300, cy: 1400,
          items: push => { push(POS8.saraH.y, () => saraS8(cc, t, { x: POS8.saraH.x, y: POS8.saraH.y, dir: 1, bag: '#3a4a7a', reach: 0.5, bracelet: 0.5 }));
            push(POS8.mayaH.y, () => mayaS8(cc, t, { x: POS8.mayaH.x, y: POS8.mayaH.y, dir: -1, bag: '#5a2a3a', reach: 0.5, bracelet: 0.5 })); } })],
        [tAv - 0.3, (cc, q) => { const msg = 'Franchement, elle se croit…', n = Math.round(msg.length * (seg(q, 0.4, tDr - tAv - 0.5) - seg(q, tDr - tAv - 0.1, tLu - tAv + 0.5)));
          chatS8(cc, t, { z: lerp(1.5, 1.58, ease(seg(q, 0, d - tAv))), cy: 1590, k1: 0, input: msg.slice(0, Math.max(0, n)), hesitate: 1, bk: 0.5 }); }],
      ]);
      c.setTransform(1, 0, 0, 1, 0, 0);
      const a1 = ramp(t, 0.05, 0.25) * (1 - ramp(t, tAv - 0.4, 0.25)); topShadeS4(c, a1);
      bigWord27(c, 'LA MÉDISANCE ?', 270, a1 * ramp(t, tMd - 0.5, 0.3), 72); caption(c, 'le Prophète, paix et bénédictions sur lui — Sahih Muslim 2589', 330, a1, 26);
      arabic(c, 'ذكرك أخاك بما يكره', 420, a1 * ramp(t, tPa - 0.6, 0.3), 70); bigWord27(c, '« PARLER DE TON FRÈRE D\'UNE MANIÈRE', 505, a1 * ramp(t, tPa - 0.4, 0.3), 42, '#f6c453');
      bigWord27(c, 'QU\'IL DÉTESTE »… MÊME SI C\'EST VRAI', 570, a1 * ramp(t, tDt - 0.4, 0.3), 46, '#f6c453');
      const a2 = ramp(t, tAv - 0.3, 0.25) * (1 - seg(t, d - 0.4, d)); topShadeS4(c, a2);
      bigWord27(c, 'AVANT D\'ÉCRIRE', 280, a2 * ramp(t, tEc - 0.6, 0.3), 76); bigWord27(c, 'SUR QUELQU\'UN…', 380, a2 * ramp(t, tEc - 0.3, 0.3), 70); bigWord27(c, 'LE DIRAIS-TU DEVANT LUI ?', 490, a2 * ramp(t, tDr - 0.6, 0.3), 70, '#f6c453');
    },
  },
  cta: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      heroS8(c, 60 + t, { z: lerp(1.04, 1.0, seg(t, 0, d)) });
      c.fillStyle = 'rgba(6,8,18,0.3)'; c.fillRect(0, 0, W, H);
      ctaTextS1(c, seg(t, 0.1, 0.6));
    },
  },
  // the last frame dissolves into the first (hook)
  outro: {
    grade: 'rgba(250,225,190,0.04)',
    draw(c, t, d) {
      const back = seg(t, d - 0.8, d);
      if (back <= 0) heroS8(c, 60 + t + 7, { z: lerp(1.0, 0.98, seg(t, 0, d - 0.8)) }); else heroS8(c, 0, {});
      const k = 1 - seg(t, d - 2.0, d - 1.2);
      c.fillStyle = `rgba(6,8,18,${0.3 * k})`; c.fillRect(0, 0, W, H);
      ctaTextS1(c, k);
      flashW(c, 0.3 * Math.sin(Math.PI * clamp((t - (d - 1.6)) / 1.6)));
      const a = seg(t, d - 0.8, d - 0.1); if (a > 0) { c.save(); c.globalAlpha = a; hookTextsS8(c, 1); c.restore(); }
    },
  },
  cover: {
    draw(c) {
      heroS8(c, 3, { z: 1.12, cx: 380, cy: 1470 });
      const g = c.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, 'rgba(6,8,18,0.88)'); g.addColorStop(1, 'rgba(6,8,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 820);
      seriesTagS8(c, 1);
      textS(c, 'ELLE A DIT DU MAL DE SA MEILLEURE AMIE…', 250, 1, '700 46px Lora', 46, '#fff6e0', 24);
      textGlow(c, 'ET C\'EST ELLE QUI L\'A DÉFENDUE', W / 2, 360, '700 62px Lora', '#f6c453', 1, '#000', 24);
      textGlow(c, 'et ce petit bracelet rouge…', W / 2, 455, 'italic 500 48px Lora', '#fff3dc', 1, '#000', 20);
      const g2 = c.createLinearGradient(0, 1420, 0, H); g2.addColorStop(0, 'rgba(6,8,18,0)'); g2.addColorStop(1, 'rgba(6,8,18,0.85)'); c.fillStyle = g2; c.fillRect(0, 1420, W, 500);
      arabic(c, 'ولا يغتب بعضكم بعضا', 1660, 1, 72);
      textGlow(c, 'Al-Hujurat, verset 12', W / 2, 1790, 'italic 500 50px Lora', '#fff3dc', 1, '#000', 14);
    },
  },
};
