
// =====================================================================================================================
// ---------- episode 50: the well of Madyan (Al-Qasas 20-28) · « Histoires du Coran »
// Moussa is a prophet: white silhouette, face hidden by the veil of light (prophet: true). The two young women (the elder in
// plum = WIFE40 of episode 40, since she becomes his wife), the shepherds and the people of Madyan are faceless (dark veils for
// the women: never a light veil, which would read as a prophet's veil of light). The old man of Madyan is NEVER shown (some
// scholars identify him with Shu'ayb, others not): his house, his lamp, his staff against the wall only. Allah is never depicted.
// Central set: the watering place of Madyan (the stone well with its heavy lid, two troughs, the great acacia whose shade
// Moussa withdraws to), revisited in almost every scene; recurring motif: the shade of the acacia and the stone lid;
// markers that move forward: the route ÉGYPTE -> MADYAN, the eight Arabic words of the prayer, the years 8 -> 10.
const SEED50 = 5000, HZ50 = 1236;
const hY50 = y => Math.max(24, (y - HZ50) * 0.98); // height of a standing man by depth on the plain
const NX50 = (...a) => Object.assign({}, ...a);
const MUSA50 = Object.assign({}, MUSA, { veilGlow: 0.3 });
const SIS50 = [WIFE40, Object.assign({}, MOTHER35, { robe: '#2e4a4e', wrap: '#1e2c30', inner: '#4a5e60', trim: '#b8a070', band: '#b8a070' })];
const SHEP50 = [FOLK[0], FOLK[1], FOLK[2], FOLK[4], FOLK[5], FOLK[7], FOLK[8], Object.assign({}, FOLK[3], { covered: false })].map(p => Object.assign({}, p, { covered: false }));
const WELL50 = { x: 540, y: 1560 }, TREE50 = { x: 935, y: 1745 }, TS50 = 1.15;
const quote50 = quote42;
function seriesTag50(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 50', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText50(c, a) { ctaText29(c, a); }

// ---------- the great umbrella acacia (Acacia tortilis): twisted trunk that forks into limbs, a flat wide crown in layers.
// o: nt (night 0..1), light (sun from the left 0..1), wind, gold (warm evening light), dapple (sun spots under it)
function acacia50(c, x, y, s, T, o = {}) { T += 100; const nt = o.nt || 0, w = o.wind === undefined ? 1 : o.wind;
  const bark = mix('#5a4030', '#1a1418', nt * 0.8), barkD = mix(bark, '#000000', 0.45), barkL = mix(bark, '#e8c8a0', 0.3 * (1 - nt));
  const lf = mix(o.gold ? '#6a7a34' : '#5a7034', '#18241c', nt * 0.85), lfD = mix(lf, '#0a1006', 0.5), lfL = mix(lf, o.gold ? '#ffd890' : '#e8f0a8', 0.35 * (1 - nt));
  c.save(); c.translate(x, y); c.scale(s, s);
  // limbs: [x0, y0, cx, cy, x1, y1, width]
  const L = [[0, 0, -10, -150, -40, -300, 34], [0, 0, 20, -140, 60, -260, 30], [-40, -300, -90, -380, -220, -440, 20], [-40, -300, -20, -390, 20, -470, 18],
    [60, -260, 150, -330, 260, -420, 20], [60, -260, 90, -360, 110, -460, 15], [-220, -440, -290, -460, -360, -470, 11], [260, -420, 330, -440, 400, -452, 11],
    [20, -470, -40, -500, -120, -505, 10], [110, -460, 170, -495, 230, -500, 10]];
  L.forEach(([x0, y0, cx, cy, x1, y1, wd]) => { const sw = Math.sin(T * 0.7 + x1 * 0.01) * 2 * w * (y1 < -400 ? 1 : 0);
    const g = c.createLinearGradient(x0 - wd, 0, x0 + wd, 0); g.addColorStop(0, barkL); g.addColorStop(0.5, bark); g.addColorStop(1, barkD);
    c.strokeStyle = g; c.lineCap = 'round'; c.lineWidth = wd; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1 + sw, y1); c.stroke();
    c.strokeStyle = hexA(barkD, 0.5); c.lineWidth = Math.max(1.5, wd * 0.12); c.beginPath(); c.moveTo(x0 + wd * 0.2, y0); c.quadraticCurveTo(cx + wd * 0.2, cy, x1 + sw, y1); c.stroke(); });
  // trunk base flare + roots on the ground
  c.fillStyle = barkD; c.beginPath(); c.moveTo(-42, 4); c.quadraticCurveTo(-14, -30, -16, -90); c.lineTo(24, -90); c.quadraticCurveTo(22, -30, 52, 4); c.closePath(); c.fill();
  c.fillStyle = hexA(barkL, 0.5); c.beginPath(); c.moveTo(-30, 2); c.quadraticCurveTo(-10, -30, -10, -86); c.lineTo(-2, -86); c.quadraticCurveTo(-4, -30, -14, 2); c.closePath(); c.fill();
  // the crown: flat layered clusters (dark underside, lit top), drawn back to front
  const r = rng(SEED50 + 11), cl = [];
  for (let i = 0; i < 26; i++) { const u = (i / 25 - 0.5) * 2, cx = u * 470 + (r() - 0.5) * 60, cy = -470 - (1 - u * u) * 70 + (r() - 0.5) * 40 + (i % 3) * 14, rw = 90 + r() * 70; cl.push([cx, cy, rw, r()]); }
  cl.sort((a, b) => a[1] - b[1]).forEach(([cx, cy, rw, q], i) => { const sw = Math.sin(T * 0.8 + i * 0.7) * 3 * w;
    c.fillStyle = lfD; c.beginPath(); c.ellipse(cx + sw, cy + 16, rw, rw * 0.26, 0, 0, 6.283); c.fill();
    c.fillStyle = q > 0.5 ? lf : mix(lf, lfD, 0.3); c.beginPath(); c.ellipse(cx + sw, cy, rw * 0.94, rw * 0.22, 0, 0, 6.283); c.fill();
    c.fillStyle = hexA(lfL, 0.55); c.beginPath(); c.ellipse(cx + sw - rw * 0.2, cy - rw * 0.08, rw * 0.5, rw * 0.09, 0, 0, 6.283); c.fill(); });
  // fine leaf texture (tiny specks) on the crown edges
  c.fillStyle = hexA(lfL, 0.35); const r2 = rng(SEED50 + 12); for (let i = 0; i < 160; i++) { const u = (r2() - 0.5) * 2, xx = u * 520, yy = -470 - (1 - u * u) * 70 - 20 + r2() * 50; c.fillRect(xx, yy, 3, 2); }
  c.restore();
}
// the pool of shade under the acacia (dappled), drawn on the ground before the actors
function shade50(c, x, y, s, T, a = 1, nt = 0) { if (a <= 0) return; T += 100;
  c.save(); c.translate(x, y); c.scale(s, s);
  const g = c.createRadialGradient(0, 0, 40, 0, 0, 460); g.addColorStop(0, `rgba(20,16,30,${0.4 * a})`); g.addColorStop(0.7, `rgba(20,16,30,${0.28 * a})`); g.addColorStop(1, 'rgba(20,16,30,0)');
  c.scale(1, 0.16); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 460, 0, 6.283); c.fill();
  if (nt < 0.5) { const r = rng(SEED50 + 13); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 22; i++) { const px = (r() - 0.5) * 700, py = (r() - 0.5) * 420, R = 10 + r() * 26;
    c.fillStyle = `rgba(255,236,190,${0.1 * a * (0.7 + 0.3 * Math.sin(T * 0.9 + i))})`; c.beginPath(); c.arc(px, py, R, 0, 6.283); c.fill(); } }
  c.restore();
}

// ---------- the stone well with its heavy round lid, wooden frame, pulley, rope and leather bucket.
// o: lid 0 = on the mouth -> 1 = set down on the ground to the right (the path goes up, then over); bkt 0 (down in the well) .. 1 (hauled up);
//    hand [x, y] = the rope runs from the pulley to this hand (world coords); wet = water around; nt = night; glow = light on the stone
function well50(c, x, y, s, T, o = {}) { T += 100; const nt = o.nt || 0, lid = clamp(o.lid || 0);
  const st = mix('#c8ae88', '#3a3440', nt * 0.75), stD = mix(st, '#2a1a10', 0.5), stL = mix(st, '#fff4dc', 0.3 * (1 - nt));
  c.save(); c.translate(x, y); c.scale(s, s);
  const RX = 150, RY = 34, HT = 118;
  // shadow + wet ground
  c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(16, 6, RX * 1.25, RY * 1.1, 0, 0, 6.283); c.fill();
  if (o.wet) { c.fillStyle = `rgba(40,28,20,${0.25 * o.wet})`; c.beginPath(); c.ellipse(60, 20, RX * 1.6, RY * 1.4, 0, 0, 6.283); c.fill(); }
  // frame: back halves of the posts first (they stand behind the mouth)
  const frame = (front) => { const px = front ? -RX + 18 : RX - 18;
    const g = c.createLinearGradient(px - 10, 0, px + 10, 0); g.addColorStop(0, mix('#7a5434', '#2a2028', nt)); g.addColorStop(1, mix('#3a2414', '#100c10', nt));
    c.strokeStyle = g; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(px, -HT + 8); c.lineTo(px * 0.86, -HT - 250); c.stroke(); };
  frame(false); frame(true);
  // crossbar + pulley wheel
  const by = -HT - 246; c.strokeStyle = mix('#5a3a22', '#1a1418', nt); c.lineWidth = 18; c.beginPath(); c.moveTo(-RX * 0.86 - 14, by); c.lineTo(RX * 0.86 + 14, by); c.stroke();
  c.strokeStyle = hexA('#f4d8a8', 0.25 * (1 - nt)); c.lineWidth = 4; c.beginPath(); c.moveTo(-RX * 0.86 - 10, by - 6); c.lineTo(RX * 0.86 + 10, by - 6); c.stroke();
  c.fillStyle = mix('#6a4428', '#221a1e', nt); c.beginPath(); c.arc(0, by + 22, 26, 0, 6.283); c.fill(); c.strokeStyle = mix('#3a2414', '#0a0808', nt); c.lineWidth = 5; c.stroke();
  c.fillStyle = mix('#a8845a', '#3a3036', nt); c.beginPath(); c.arc(0, by + 22, 7, 0, 6.283); c.fill();
  // mouth (back rim, dark inside)
  c.fillStyle = stL; c.beginPath(); c.ellipse(0, -HT, RX, RY, 0, 0, 6.283); c.fill();
  c.fillStyle = mix('#140c08', '#050406', nt); c.beginPath(); c.ellipse(0, -HT + 3, RX * 0.78, RY * 0.68, 0, 0, 6.283); c.fill();
  if (lid > 0.02) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(120,160,190,${0.08 * lid * (1 - nt)})`; c.beginPath(); c.ellipse(0, -HT + 8, RX * 0.5, RY * 0.3, 0, 0, 6.283); c.fill(); c.restore(); }
  // rope + bucket (the bucket is inside the well when bkt is small: clipped by the mouth)
  const bk = clamp(o.bkt === undefined ? 0 : o.bkt), bky = lerp(-HT + 70, -HT - 150, bk), bkx = 6 + Math.sin(T * 1.3) * 3 * bk;
  c.strokeStyle = mix('#a8885a', '#3a3438', nt); c.lineWidth = 4; c.beginPath(); c.moveTo(-24, by + 22); c.lineTo(bkx, bky - 44);
  if (o.hand) { const hx = (o.hand[0] - x) / s, hy = (o.hand[1] - y) / s; c.moveTo(24, by + 22); c.quadraticCurveTo(lerp(24, hx, 0.5), lerp(by + 22, hy, 0.5) + 30, hx, hy); }
  c.stroke();
  const bucket = () => { c.save(); c.translate(bkx, bky);
    c.strokeStyle = mix('#4a3020', '#141014', nt); c.lineWidth = 3; c.beginPath(); c.moveTo(-26, -40); c.quadraticCurveTo(0, -62, 26, -40); c.stroke();
    const g = c.createLinearGradient(-30, 0, 30, 0); g.addColorStop(0, mix('#a0683a', '#2a2026', nt)); g.addColorStop(1, mix('#4a2a16', '#0e0a0c', nt));
    c.fillStyle = g; c.beginPath(); c.moveTo(-30, -40); c.quadraticCurveTo(-34, -6, -20, 2); c.quadraticCurveTo(0, 8, 20, 2); c.quadraticCurveTo(34, -6, 30, -40); c.closePath(); c.fill();
    c.fillStyle = mix('#2a1a10', '#08060a', nt); c.beginPath(); c.ellipse(0, -40, 30, 7, 0, 0, 6.283); c.fill();
    if (bk > 0.3) { c.fillStyle = `rgba(150,190,210,${0.7 * (1 - nt * 0.6)})`; c.beginPath(); c.ellipse(0, -39, 25, 5, 0, 0, 6.283); c.fill(); // water in the bucket, drips
      c.fillStyle = 'rgba(190,220,235,0.7)'; for (let k = 0; k < 3; k++) { const dy = ((T * 1.6 + k / 3) % 1) * 60; c.beginPath(); c.ellipse(-12 + k * 12, 6 + dy, 2.5, 4, 0, 0, 6.283); c.fill(); } }
    c.restore(); };
  c.save(); c.beginPath(); c.rect(-RX * 3, -HT - 900, RX * 6, 900); c.clip(); bucket(); c.restore();
  // curb body: stacked stones (front half)
  const body = () => { c.beginPath(); c.moveTo(-RX, -HT); c.lineTo(-RX, 0); c.ellipse(0, 0, RX, RY, 0, Math.PI, 0, true); c.lineTo(RX, -HT); c.ellipse(0, -HT, RX, RY, 0, 0, Math.PI, false); c.closePath(); };
  const gb = c.createLinearGradient(-RX, 0, RX, 0); gb.addColorStop(0, stL); gb.addColorStop(0.45, st); gb.addColorStop(1, stD);
  body(); c.fillStyle = gb; c.fill();
  c.save(); body(); c.clip(); const r = rng(SEED50 + 21);
  for (let row = 0; row < 5; row++) { const y0 = -HT + RY + row * 26; let u = -1 + r() * 0.1;
    while (u < 1) { const du = 0.16 + r() * 0.14, u1 = Math.min(1, u + du), xa = Math.sin(u * Math.PI / 2) * RX, xb = Math.sin(u1 * Math.PI / 2) * RX;
      const ya = y0 - RY + Math.sqrt(Math.max(0, 1 - Math.pow(xa / RX, 2))) * RY, yb = y0 - RY + Math.sqrt(Math.max(0, 1 - Math.pow(xb / RX, 2))) * RY;
      c.fillStyle = hexA(r() > 0.5 ? stL : stD, 0.16 + r() * 0.14); c.beginPath(); c.moveTo(xa + 2, ya + 2); c.lineTo(xb - 2, yb + 2); c.lineTo(xb - 2, yb + 23); c.lineTo(xa + 2, ya + 23); c.closePath(); c.fill();
      c.strokeStyle = hexA(stD, 0.45); c.lineWidth = 2; c.beginPath(); c.moveTo(xb, yb); c.lineTo(xb, yb + 25); c.stroke(); u = u1; }
    c.strokeStyle = hexA(stD, 0.5); c.lineWidth = 2.5; c.beginPath(); c.ellipse(0, y0 + 24, RX, RY, 0, 0.05, Math.PI - 0.05); c.stroke(); }
  c.restore();
  // front rim (lighter, worn by the ropes)
  c.strokeStyle = stL; c.lineWidth = 12; c.beginPath(); c.ellipse(0, -HT, RX - 5, RY - 3, 0, 0.1, Math.PI - 0.1); c.stroke();
  c.strokeStyle = hexA('#6a4a30', 0.5); c.lineWidth = 3; for (let k = 0; k < 4; k++) { const xx = -60 + k * 36; c.beginPath(); c.moveTo(xx, -HT + RY - 4); c.lineTo(xx + 3, -HT + RY + 8); c.stroke(); }
  // the lid: a thick round stone (millstone shape), on the mouth or carried off to the right
  if (lid < 0.999 || o.lidDown !== false) {
    const up = ease(seg(lid, 0, 0.35)), over = ease(seg(lid, 0.3, 1)), lx = lerp(0, 30, over), ly = lerp(-HT - 4, 100, over) - Math.sin(Math.PI * clamp(lid * 1.1)) * 40 - up * 15 * (1 - over);
    c.save(); c.translate(lx, ly);
    const lr = 112, lry = 27, th = 30, lc = mix('#9a8a7a', '#2a2830', nt * 0.75);
    c.fillStyle = mix(lc, '#1a1010', 0.45); c.beginPath(); c.ellipse(0, th, lr, lry, 0, 0, Math.PI); c.lineTo(-lr, 0); c.ellipse(0, 0, lr, lry, 0, Math.PI, 0, true); c.closePath(); c.fill();
    const gl = c.createLinearGradient(-lr, 0, lr, 0); gl.addColorStop(0, mix(lc, '#fff0d8', 0.35 * (1 - nt))); gl.addColorStop(0.6, lc); gl.addColorStop(1, mix(lc, '#1a1010', 0.3));
    c.fillStyle = gl; c.beginPath(); c.ellipse(0, 0, lr, lry, 0, 0, 6.283); c.fill();
    const r3 = rng(SEED50 + 23); for (let k = 0; k < 26; k++) { const a2 = r3() * 6.283, rr = Math.sqrt(r3()) * 0.9; c.fillStyle = hexA(r3() > 0.5 ? '#2a1a10' : '#fff0d8', 0.12); c.beginPath(); c.ellipse(Math.cos(a2) * lr * rr, Math.sin(a2) * lry * rr, 6 + r3() * 8, 2 + r3() * 2, 0, 0, 6.283); c.fill(); }
    c.strokeStyle = hexA('#2a1a10', 0.4); c.lineWidth = 2; c.beginPath(); c.ellipse(0, 0, lr * 0.62, lry * 0.62, 0, 0, 6.283); c.stroke();
    if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -10, 220, '#ffd890', 0.25 * o.glow); c.restore(); }
    c.restore(); }
  c.restore();
}
// where the hands go to lift the lid (world coords), for a figure standing at the right of the well
function lidHand50(x, y, s, lid) { const over = ease(seg(lid, 0.3, 1)), up = ease(seg(lid, 0, 0.35)), lx = lerp(0, 30, over), ly = lerp(-118 - 4, 100, over) - Math.sin(Math.PI * clamp(lid * 1.1)) * 40 - up * 15 * (1 - over);
  return [x + (lx + 100) * s, y + (ly + 6) * s]; }

// ---------- a long stone trough with water (perspective box). w = length, s = scale; water 0..1; nt
function trough50(c, x, y, w, s, T, o = {}) { T += 100; const nt = o.nt || 0, wa = o.water === undefined ? 1 : o.water;
  const st = mix('#b89c78', '#34303a', nt * 0.75), stD = mix(st, '#2a1a10', 0.45), stL = mix(st, '#fff4dc', 0.3 * (1 - nt));
  c.save(); c.translate(x, y); c.scale(s, s); const h = 46, d = 30;
  c.fillStyle = 'rgba(10,6,4,0.28)'; c.beginPath(); c.ellipse(10, 6, w * 0.58, 12, 0, 0, 6.283); c.fill();
  c.fillStyle = stL; c.beginPath(); c.moveTo(-w / 2, -h); c.lineTo(-w / 2 + 14, -h - d); c.lineTo(w / 2 + 14, -h - d); c.lineTo(w / 2, -h); c.closePath(); c.fill();
  c.fillStyle = mix('#140c08', '#060508', nt); c.beginPath(); c.moveTo(-w / 2 + 12, -h - 6); c.lineTo(-w / 2 + 22, -h - d + 6); c.lineTo(w / 2 + 4, -h - d + 6); c.lineTo(w / 2 - 6, -h - 6); c.closePath(); c.fill();
  if (wa > 0) { const wc = mix('#6a9ab0', '#1a2a3a', nt * 0.7); c.fillStyle = hexA(wc, 0.9 * wa); c.beginPath(); c.moveTo(-w / 2 + 14, -h - 8); c.lineTo(-w / 2 + 22, -h - d + 8); c.lineTo(w / 2 + 4, -h - d + 8); c.lineTo(w / 2 - 4, -h - 8); c.closePath(); c.fill();
    c.strokeStyle = `rgba(230,245,255,${0.4 * wa * (1 - nt * 0.7)})`; c.lineWidth = 2; for (let k = 0; k < 6; k++) { const xx = -w / 2 + 40 + ((k * 0.17 + T * 0.05) % 1) * (w - 80); c.beginPath(); c.moveTo(xx, -h - 16); c.lineTo(xx + 24, -h - 16); c.stroke(); } }
  const g = c.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, st); g.addColorStop(1, stD); c.fillStyle = g; c.fillRect(-w / 2, -h, w, h);
  c.fillStyle = stD; c.beginPath(); c.moveTo(w / 2, -h); c.lineTo(w / 2 + 14, -h - d); c.lineTo(w / 2 + 14, -d); c.lineTo(w / 2, 0); c.closePath(); c.fill();
  c.strokeStyle = hexA(stD, 0.5); c.lineWidth = 2; for (let k = 1; k < 4; k++) { const xx = -w / 2 + k * w / 4 + ((k * 37) % 20) - 10; c.beginPath(); c.moveTo(xx, -h); c.lineTo(xx + 3, 0); c.stroke(); }
  c.strokeStyle = hexA(stL, 0.5); c.lineWidth = 3; c.beginPath(); c.moveTo(-w / 2, -h); c.lineTo(w / 2, -h); c.stroke();
  c.restore();
}

// ---------- the watering place of Madyan (central set)
// o: z cx cy; sky 'day' | 'gold' | 'dawn' | 'night' (+ to/k blend); sun {x, y, a}; nt; town (bool); crowd 0|1 (shepherds + flocks at the well);
//    sisters ({x, flock, reach, walk, dir, only} | false); lid; bkt; hand; water (troughs); items(push) depth-sorted actors; shadeA; rays; dark; tint; vision; fg
const SKY50 = { day: [[0, '#4f7fb4'], [0.28, '#86aacc'], [0.46, '#d6dce0'], [0.56, '#f2dfbe']], gold: [[0, '#4a5a8a'], [0.28, '#c09a98'], [0.46, '#f2b888'], [0.56, '#ffd49a']],
  dawn: [[0, '#2a3a6a'], [0.28, '#7a7aa0'], [0.46, '#e0a8a0'], [0.56, '#f8cca0']], night: [[0, '#03050e'], [0.28, '#0a1230'], [0.46, '#1a2648'], [0.56, '#2c3456']],
  dusk: [[0, '#1e2246'], [0.28, '#5a4870'], [0.46, '#c27a70'], [0.56, '#e8a070']] };
function sky50(c, a = 'day', b = null, k = 0) { let st = SKY50[a]; if (b) st = st.map((s, i) => [s[0], mix(s[1], SKY50[b][i][1], clamp(k))]); sky0(c, st); }
const SHEPS50 = [[250, 1512, 0, 1], [400, 1495, 1, 1], [700, 1500, 2, -1], [840, 1528, 3, -1], [330, 1640, 4, 1], [770, 1660, 5, -1], [130, 1570, 6, 1]];
const FLOCK50 = (() => { const r = rng(SEED50 + 31), L = []; for (let i = 0; i < 26; i++) { const side = i % 2 ? 1 : -1, y = 1450 + r() * 260, x = 540 + side * (210 + r() * 380); L.push([x, y, r() > 0.75 ? 'g' : 's', r() > 0.5 ? 1 : -1, r()]); } return L; })();
const SISFLOCK50 = [[150, 1628, 1], [250, 1650, 1], [70, 1660, -1], [180, 1690, 1], [330, 1672, -1]];
function madyan50(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy || 1250; cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const skyN = o.sky || 'day', nt = o.nt === undefined ? (skyN === 'night' ? 1 : skyN === 'dusk' ? 0.45 : 0) : o.nt, fy = 1250;
  sky50(c, skyN, o.to || null, o.k || 0);
  depth40(c, 0.02, cx, cy, () => { if (nt > 0.4) stars(c, T, 220, SEED50 + 1, [-800, -400, W + 1600, fy], nt - 0.3);
    const sn = o.sun === undefined ? (skyN === 'night' ? null : { x: 860, y: skyN === 'gold' || skyN === 'dusk' ? 980 : 560, a: 1 }) : o.sun;
    if (sn) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, sn.x, sn.y, 420, skyN === 'day' ? '#fff2c8' : '#ffc890', 0.32 * (sn.a || 1)); c.restore(); sun(c, sn.x, sn.y, 46, skyN === 'day' ? '#fff4d0' : '#ffd8a0', 0.9 * (sn.a || 1)); }
    if (o.moon) moon(c, o.moon.x, o.moon.y, o.moon.r || 30, 0.9, o.moon.ph || 0.6);
    wisps(c, T, 560, 4, nt > 0.5 ? '#3a4466' : '#fff4e0', 0.1, SEED50 + 2, 4); });
  const hz = mix('#f4dcc0', '#1e2846', nt), hzA = 0.5;
  depth40(c, 0.12, cx, cy, () => { crags(c, fy - 300, 240, 41, mix(mix('#b07a6a', '#8a7a8a', 0.5), '#1a1a30', nt), { detail: false, light: 0.7 * (1 - nt) }); hazeWide(c, fy - 270, 240, hz, hzA); });
  depth40(c, 0.3, cx, cy, () => { crags(c, fy - 150, 300, 43, mix(RED, '#20182a', nt * 0.8), { rim: nt > 0.5 ? 'rgba(150,170,230,0.2)' : 'rgba(255,220,180,0.4)', gullies: 40, blocks: 50, litCol: '#ffd8b0', light: 1 - nt * 0.7 }); hazeWide(c, fy - 120, 200, hz, 0.42); });
  depth40(c, 0.55, cx, cy, () => { // the town of Madyan, far to the left, with its palm grove
    if (o.town !== false) { c.save(); c.translate(-120, fy - 4); c.scale(0.5, 0.5); grove(c, T, -1300, 1500, -30, 0.95, { seed: 17 });
      HOUSES.slice(0, 7).forEach(([hx, w, h], i) => house(c, hx - 300, 6, w, h, mix(mix('#c8a47a', '#b08a64', (i % 3) * 0.3), '#3a2a34', nt * 0.7), { lamp: (o.lamp || 0) * (i % 2 ? 1 : 0.5), t: T + 100 + i, doorOpen: i % 3 === 1 }));
      c.restore(); }
    const r = rng(SEED50 + 5); for (let i = 0; i < 9; i++) { const ax = 700 + i * 190 + r() * 80; acacia(c, ax, fy + 4 + r() * 8, 0.32 + r() * 0.12, mix('#6a7a3a', '#1a2420', nt * 0.8), T); }
    hazeWide(c, fy - 10, 80, hz, 0.3); });
  // the ground: sand plain, greener and darker near the water
  sandW(c, fy, mix('#d0a878', '#3a3240', nt * 0.8), SEED50 + 7, { pebbles: 140, tufts: 10 });
  c.save(); c.globalCompositeOperation = 'multiply'; const wg = c.createRadialGradient(WELL50.x, WELL50.y + 40, 40, WELL50.x, WELL50.y + 40, 520); wg.addColorStop(0, 'rgba(150,130,110,0.55)'); wg.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = wg; c.save(); c.translate(WELL50.x, WELL50.y + 40); c.scale(1, 0.28); c.translate(-WELL50.x, -WELL50.y - 40); c.beginPath(); c.arc(WELL50.x, WELL50.y + 40, 520, 0, 6.283); c.fill(); c.restore(); c.restore();
  const r4 = rng(SEED50 + 8); for (let i = 0; i < 40; i++) { const a = r4() * 6.283, rr = 180 + r4() * 380, gx = WELL50.x + Math.cos(a) * rr, gy = WELL50.y + 30 + Math.sin(a) * rr * 0.26; if (gy < fy + 20) continue;
    c.strokeStyle = hexA(mix('#7a8a3a', '#1a2420', nt), 0.7); c.lineWidth = 2; for (let k = 0; k < 5; k++) { const ga = -Math.PI / 2 + (k - 2) * 0.3, gl = (8 + r4() * 10) * (gy - HZ50) / 300; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + Math.cos(ga) * gl, gy + Math.sin(ga) * gl); c.stroke(); } }
  // shade of the acacia, before the actors
  shade50(c, TREE50.x - 40, TREE50.y + 8, TS50, T, o.shadeA === undefined ? 1 : o.shadeA, nt);
  // depth-sorted things
  const items = [], push = (y, fn) => items.push([y, fn]);
  const s = hY50(WELL50.y) / 300;
  push(WELL50.y, () => well50(c, WELL50.x, WELL50.y, s, T, { lid: o.lid === undefined ? 1 : o.lid, bkt: o.bkt, hand: o.hand, nt, wet: 1, glow: o.lidGlow }));
  push(WELL50.y + 52, () => trough50(c, WELL50.x - 250, WELL50.y + 52, 260, hY50(WELL50.y + 52) / 300, T, { nt, water: o.water === undefined ? 1 : o.water }));
  push(WELL50.y + 70, () => trough50(c, WELL50.x + 270, WELL50.y + 70, 240, hY50(WELL50.y + 70) / 300, T, { nt, water: o.water === undefined ? 1 : o.water }));
  push(TREE50.y, () => acacia50(c, TREE50.x, TREE50.y, TS50, T, { nt, gold: skyN === 'gold' || skyN === 'dusk' }));
  if (o.crowd) { SHEPS50.forEach(([x, y, p, d], i) => push(y, () => fig(c, SHEP50[p], { x, y, h: hY50(y), dir: d, t: T + i * 1.3, light: 1 - nt * 0.5, wind: 0.3, ink: 0.6, staff: i % 2 === 0, reach: i % 3 === 1 ? 0.5 + 0.2 * Math.sin(T * 1.2 + i) : 0 })));
    FLOCK50.forEach(([x, y, k, d, q], i) => push(y, () => sheep(c, x, y, hY50(y) / 300 * 0.62, T + i, d, { graze: true, col: k === 'g' ? mix('#3a302a', '#141218', nt) : mix(q > 0.5 ? '#ebe3d2' : '#d8ccb4', '#4a4654', nt * 0.7) }))); }
  if (o.sisters) { const so = o.sisters === true ? {} : o.sisters, sx = so.x === undefined ? 170 : so.x, sy = so.y === undefined ? 1720 : so.y;
    if (so.flock !== false) SISFLOCK50.forEach(([x, y, d], i) => { const dx = (so.flockDx || 0), dy = (so.flockDy || 0); push(y + dy, () => sheep(c, x + dx, y + dy, hY50(y + dy) / 300 * 0.62, T + i * 0.7, d, { graze: !so.flockWalk, col: mix(i % 2 ? '#ebe3d2' : '#dcd0b8', '#4a4654', nt * 0.7) })); });
    if (so.only !== 1 && so.only !== 3) push(sy, () => fig(c, SIS50[1], { x: sx + 80, y: sy + 10, h: hY50(sy + 10) * 0.9, dir: so.dir || 1, t: T + 3, light: 1 - nt * 0.5, wind: 0.35, ink: 0.65, reach: so.reach || 0, walk: so.walk }));
    if (so.only !== 2 && so.only !== 3) push(sy - 10, () => fig(c, SIS50[0], { x: sx, y: sy - 10, h: hY50(sy - 10) * 0.9, dir: so.dir || 1, t: T + 1, light: 1 - nt * 0.5, wind: 0.35, ink: 0.65, reach: so.reach0 === undefined ? (so.reach || 0) : so.reach0, walk: so.walk })); }
  if (o.items) o.items(push);
  items.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn(c));
  if (o.rays) { c.save(); c.globalCompositeOperation = 'lighter'; rays(c, TREE50.x - 140, TREE50.y - 600 * TS50, Math.PI * 0.58, 0.5, 700, 9, '#fff0c8', 0.06 * o.rays, T, SEED50 + 41); c.restore(); }
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.fg) { c.save(); c.filter = 'blur(14px)'; const fx = o.fg === 'left' ? -60 : W + 60; acacia(c, fx, H + 60, 2.4, mix('#3a4a24', '#0e1410', nt), T); c.restore(); }
  if (nt > 0.4) { c.fillStyle = `rgba(10,16,40,${0.2 * nt})`; c.fillRect(0, 0, W, H); }
  if (o.dark) { c.fillStyle = `rgba(6,8,18,${o.dark})`; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  if (o.vision) visionFx34(c, o.vision);
}
// Moussa at the well (depth-sorted item). o: x y dir pose staff reach armUp dua walk light rim h
function musa50(push, T, o = {}) { const x = o.x, y = o.y, h = o.h || hY50(y);
  push(y, cc => { fig(cc, MUSA50, { x, y, h, dir: o.dir || 1, t: T, light: o.light === undefined ? 1 : o.light, wind: o.wind === undefined ? 0.35 : o.wind, ink: 0.7, staff: o.staff, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua, pose: o.pose || 'stand', walk: o.walk });
    if (o.rim) { cc.save(); cc.globalCompositeOperation = 'lighter'; glow(cc, x, y - 170 * h / 300, 150 * h / 300, '#ffe0b0', 0.22 * o.rim); cc.restore(); } }); }

// ---------- the desert on the way (day): a lone umbrella acacia; Moussa reaches up for its leaves (exegetes: he ate the leaves of trees)
function desert50(c, T, o = {}) { const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy || 1300; cam(c, z, cx, cy);
  const gold = o.sky === 'gold', fy = 1330; sky50(c, gold ? 'gold' : 'day');
  depth40(c, 0.02, cx, cy, () => { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 860, gold ? 1000 : 600, 520, '#fff0c8', 0.35); c.restore(); sun(c, 860, gold ? 1000 : 600, 44, '#fff0c0', 0.9); });
  depth40(c, 0.12, cx, cy, () => { ridgeW(c, fy - 150, 130, 0.0022, SEED50 + 51, gold ? '#c09090' : '#b8a0a0'); hazeW(c, fy - 120, 240, '#f4dcc0', 0.5); });
  depth40(c, 0.35, cx, cy, () => { crags(c, fy - 40, 110, SEED50 + 52, '#9a6a52', { rim: 'rgba(255,220,180,0.4)', litCol: '#ffd8b0', gullies: 26, blocks: 36 }); hazeWide(c, fy - 20, 100, '#f4dcc0', 0.35); });
  sandW(c, fy, '#c8a070', SEED50 + 53, { pebbles: 160, tufts: 12 });
  if (o.heat) heatShimmer(c, T, fy + 10, 0.4 * o.heat);
  shade50(c, 690, 1570, 0.75, T, 0.8);
  acacia50(c, 700, 1560, 0.82, T, { gold });
  if (o.items) { const items = []; o.items((y, fn) => items.push([y, fn])); items.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn(c)); }
  c.setTransform(1, 0, 0, 1, 0, 0);
}
// ---------- the route marker (ÉGYPTE -> MADYAN): p 0 = Egypt, 1 = Madyan
function route50(c, p, a, y = 640) { if (a <= 0) return; const x0 = 190, x1 = 890;
  c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(8,10,20,0.45)'; c.beginPath(); c.roundRect(110, y - 50, 860, 130, 26); c.fill();
  c.strokeStyle = 'rgba(10,6,4,0.55)'; c.lineWidth = 7; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke();
  c.strokeStyle = 'rgba(255,240,210,0.65)'; c.lineWidth = 3; c.setLineDash([12, 10]); c.stroke(); c.setLineDash([]);
  [[x0, 'ÉGYPTE'], [x1, 'MADYAN']].forEach(([x, t], i) => { c.fillStyle = i === 1 ? '#f6c453' : '#fbe7c6'; c.beginPath(); c.arc(x, y, 10, 0, 6.283); c.fill(); textGlow(c, t, x, y + 46, '600 28px Lora', i === 1 ? '#f6c453' : '#fbe7c6', 0.95, '#000', 10); });
  const px = lerp(x0, x1, clamp(p)); c.globalCompositeOperation = 'lighter'; glow(c, px, y, 50, '#ffd890', 0.7); c.globalCompositeOperation = 'source-over';
  c.fillStyle = '#fff4d8'; c.beginPath(); c.arc(px, y, 13, 0, 6.283); c.fill(); c.restore(); }
// ---------- the eight words of the prayer (Al-Qasas 24), right to left in two lines; n = how many are lit (fractional = the word brightens); blur = the promise
const WORDS50 = ['رب', 'إني', 'لما', 'أنزلت', 'إلي', 'من', 'خير', 'فقير'];
function words50(c, n, a, y = 300, o = {}) { if (a <= 0) return; const size = o.size || 104, gap = 34, lh = size * 1.32;
  c.save(); c.globalAlpha = a; topShade(c, 1.5); if (o.blur) c.filter = `blur(${o.blur}px)`;
  c.font = `700 ${size}px Amiri`; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  [[0, 4], [4, 8]].forEach(([i0, i1], li) => { const ws = WORDS50.slice(i0, i1), wd = ws.map(w => c.measureText(w).width), tot = wd.reduce((p, q) => p + q, 0) + gap * (ws.length - 1);
    let x = W / 2 + tot / 2; ws.forEach((w, j) => { const i = i0 + j, k = clamp(n - i); x -= wd[j];
      const col = mix('#8a7a66', '#f6c453', k); c.save(); c.shadowColor = k > 0 ? 'rgba(255,180,0,0.8)' : 'rgba(0,0,0,0.8)'; c.shadowBlur = 10 + 24 * k; c.fillStyle = col; c.fillText(w, x, y + li * lh); c.restore(); x -= gap; }); });
  c.filter = 'none';
  if (o.dots !== false) { const dy = y + lh + 70; for (let i = 0; i < 8; i++) { const k = clamp(n - i), dx = W / 2 + (3.5 - i) * 54;
    c.strokeStyle = 'rgba(251,231,198,0.6)'; c.lineWidth = 3; c.beginPath(); c.arc(dx, dy, 14, 0, 6.283); c.stroke(); if (k > 0) { c.fillStyle = hexA('#f6c453', k); c.beginPath(); c.arc(dx, dy, 11 * k, 0, 6.283); c.fill(); } }
    if (o.label !== '') textGlow(c, o.label || '8 MOTS', W / 2, dy + 56, '600 28px Lora', '#fbe7c6', 0.9, '#000', 10); }
  c.restore(); }
// ---------- three medallions (a roof, a work, a wife / family): n = how many are lit
function three50(c, n, a, y = 640, labels = ['UN TOIT', 'UN TRAVAIL', 'UNE ÉPOUSE']) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.5)'; c.beginPath(); c.roundRect(90, y - 70, 900, 150, 28); c.fill();
  labels.forEach((lb, i) => { const x = 240 + i * 300, k = clamp(n - i), sc = 1 + 0.12 * Math.sin(Math.PI * clamp(k * 1.5));
    c.save(); c.translate(x, y - 10); c.scale(sc, sc);
    c.strokeStyle = k > 0 ? '#f6c453' : 'rgba(251,231,198,0.45)'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 30, 0, 6.283); c.stroke();
    if (k > 0) { c.fillStyle = hexA('#f6c453', 0.9 * k); c.beginPath(); c.arc(0, 0, 25 * k, 0, 6.283); c.fill(); }
    c.strokeStyle = k > 0.5 ? '#2a1a08' : '#fbe7c6'; c.fillStyle = c.strokeStyle; c.lineWidth = 3.5; c.lineJoin = 'round'; c.beginPath();
    if (i === 0) { c.moveTo(-14, 12); c.lineTo(-14, -2); c.lineTo(0, -14); c.lineTo(14, -2); c.lineTo(14, 12); c.closePath(); c.stroke(); c.fillRect(-4, 2, 8, 10); }
    else if (i === 1) { c.moveTo(-6, 14); c.lineTo(6, -16); c.stroke(); c.beginPath(); c.arc(9, -14, 6, Math.PI, Math.PI * 1.9); c.stroke(); } // a shepherd's staff
    else { c.beginPath(); c.arc(-7, -7, 6, 0, 6.283); c.arc(8, -5, 5, 0, 6.283); c.fill(); c.beginPath(); c.moveTo(-17, 14); c.quadraticCurveTo(-7, -2, 3, 14); c.moveTo(0, 14); c.quadraticCurveTo(8, 2, 17, 14); c.stroke(); }
    c.restore();
    textGlow(c, lb, x, y + 50, k > 0 ? '700 27px Lora' : '600 26px Lora', k > 0 ? '#f6c453' : '#fbe7c6', k > 0 ? 1 : 0.75, '#000', 8); });
  c.restore(); }
// ---------- « ten men »: ten dark silhouettes in a row… then one alone in white (k 0 = the ten, 1 = the one)
function tenMen50(c, k, a, y = 660) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.5)'; c.beginPath(); c.roundRect(90, y - 150, 900, 220, 28); c.fill();
  const ten = 1 - ease(seg(k, 0, 0.5)), one = ease(seg(k, 0.4, 1));
  for (let i = 0; i < 10; i++) { const x = 170 + i * 82; if (ten > 0) { c.save(); c.globalAlpha = a * ten; fig(c, SHEP50[i % SHEP50.length], { x, y: y + 20, h: 140, dir: 1, t: i, light: 0.6, wind: 0, ink: 0.5, shadow: false }); c.restore(); } }
  if (one > 0) { c.save(); c.globalAlpha = a * one; fig(c, MUSA50, { x: W / 2, y: y + 20, h: 150, dir: 1, t: 0, light: 1, wind: 0, ink: 0.6, shadow: false, veilGlow: 0.2 }); c.restore(); }
  textGlow(c, ten > 0.5 ? 'DIX HOMMES' : 'UN SEUL', W / 2, y + 62, '700 30px Lora', '#f6c453', 1, '#000', 10);
  c.restore(); }
// ---------- the old man's house at night (the old man is NEVER shown: his staff against the wall, his cushion at the right edge, the lamp)
// o: z cx cy; musa {pose, reach, dua, x}; daughter {x, reach, a} ; glow (warmth of the reassurance); sisters2 (the other sister too)
function room50(c, T, o = {}) {
  dkRoom(c, T, { z: o.z || 1, cx: o.cx || 540, cy: o.cy || 1180, night: 0.75, lamp: 1, shaft: 0, winShadow: 0 });
  const gl = o.glow || 0; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 600, 1300, 560, '#ffd8a0', 0.2 + 0.22 * gl); c.restore();
  rug(c, 560, 1660, 640, 120, '#7a2a24');
  // the old man's place (right edge): a cushion and his staff leaning against the wall — he himself is not shown
  cushion(c, 1010, 1650, 1.3, '#5a3a5a');
  c.save(); c.translate(1050, 1640); c.rotate(-0.16); c.strokeStyle = '#3a2414'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-6, -300, 10, -560); c.stroke();
  c.strokeStyle = '#7a5434'; c.lineWidth = 5; c.beginPath(); c.moveTo(-3, -10); c.quadraticCurveTo(-9, -300, 7, -550); c.stroke(); c.restore();
  oilLamp(c, 740, 1600, 1.4, 1, T);
  const d = o.daughter; if (d && (d.a === undefined || d.a > 0)) fig(c, SIS50[0], { x: d.x || 190, y: 1640, h: 430, dir: 1, t: T + 3, light: 0.85, wind: 0, ink: 0.6, reach: d.reach || 0 });
  if (o.sisters2) fig(c, SIS50[1], { x: 90, y: 1655, h: 420, dir: 1, t: T + 6, light: 0.75, wind: 0, ink: 0.6 });
  const m = NX50({ x: 470, pose: 'sit' }, o.musa || {});
  fig(c, MUSA50, { x: m.x, y: 1670, h: m.pose === 'sit' ? 470 : 450, dir: 1, t: T + 5, light: 1.05, reach: m.reach || 0, dua: m.dua, pose: m.pose, veilGlow: 0.26 });
  if (gl > 0) lightRings(c, 760, 1320, T, 0.18 * gl, 3, 380);
  dkRoomFg(c, T);
  c.setTransform(1, 0, 0, 1, 0, 0);
}
// ---------- the hero frame (first and last image): Moussa seated in the shade of the great acacia beside the well, golden hour, the two women far off with their flock
const HERO50 = { sky: 'gold', z: 1.18, cx: 640, cy: 1440, lid: 1, rays: 1 };
function hero50(c, T, o = {}) { madyan50(c, T, NX50(HERO50, { sisters: { x: 330, y: 1700, reach: 0.2, flock: false },
  items: push => musa50(push, T, { x: 800, y: 1720, h: hY50(1720) * 0.8, pose: 'sit', dua: true, rim: 1, light: 1.05 }) }, o)); }
// a dark band behind texts placed lower than topShade covers
function band50(c, a, y0, y1) { if (a <= 0) return; const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(10,6,4,0)'); g.addColorStop(0.25, `rgba(10,6,4,${0.5 * a})`); g.addColorStop(0.75, `rgba(10,6,4,${0.5 * a})`); g.addColorStop(1, 'rgba(10,6,4,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function hookTexts50(c, a) { if (a <= 0) return; quote2(c, 'IL A FUI L\'ÉGYPTE…', 'SEUL, SANS RIEN', a, 260, 72, 80); seriesTag50(c, a); }
