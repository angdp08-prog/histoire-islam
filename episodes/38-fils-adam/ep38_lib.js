
// =====================================================================================================================
// ---------- episode 38: the two sons of Adam, Habil and Qabil (Al-Ma'ida 27-32) · « Histoires du Coran »
// Adam is a prophet: white silhouette, face hidden by the veil of light (prophet: true). Habil, Qabil and the family are ordinary
// people, faceless. Allah is never depicted (light, calligraphy only). The names Habil / Qabil, the ram and the poor ears of wheat,
// the fire coming down from the sky = according to the exegetes / the reports (Ibn Kathir, al-Tabari). NO VIOLENCE SHOWN: the
// killing is never on screen (the crow takes off, the sky reddens, a white flash, then the staff lying on the grass); the body is
// a cloak lying on the ground (sandals only). The crow is the recurring motif (perched on the dead tree from the first image).
const SEED38 = 3800, HZ38 = 1185;
const hY38 = y => Math.max(40, (y - HZ38) * 1.05); // height of a standing man by depth on the flat valley floor
const pX38 = y => 620 - (y - HZ38) * 0.45, pW38 = y => 4 + (y - HZ38) * 0.07; // the footpath from the horizon to the altar
const fieldX38 = y => pX38(y) - pW38(y) - 24 - (y - HZ38) * 0.08; // right edge of Qabil's wheat field (left of the path)
const ALT38 = { x: 470, y: 1520 }; // the altar of the offerings
const ROCK38 = { x: 900, y: 1452, w: 640, h: 190, seed: SEED38 + 7 }; // the rocky knoll on the right, the dead tree on it
const NX38 = (...a) => Object.assign({}, ...a);
const HABIL38 = { robe: '#4f7e70', wrap: '#e6dfca', skin: '#a8714f', trim: '#d6bc78', band: '#d6bc78', inner: '#d4caae' };
const QABIL38 = { robe: '#7a3224', wrap: '#cdb68e', skin: '#9a6a4c', trim: '#3a1a10', band: '#3a1a10', inner: '#bda67e' };
const ADAM38 = Object.assign({}, MUSA, { veilGlow: 0.34 });
const FAM38 = [{ robe: '#6a5a3a', wrap: '#e2d6bc', skin: '#a8714f', inner: '#d6caae', child: true }, { robe: '#4a4a6a', wrap: '#e6dcc6', skin: '#b07a58', inner: '#d8ceb4', child: true },
  { robe: '#5a3a4a', wrap: '#ddd0b6', skin: '#a8714f', inner: '#cfc2a6', trim: '#b89a62' }];
// visible world rectangle for the current transform (culling of grass / wheat)
function vis38(c) { const m = c.getTransform(); return [-m.e / m.a, (W - m.e) / m.a, -m.f / m.d, (H - m.f) / m.d]; }
function rockTop38(X) { const { x, w, h, seed } = ROCK38, q = clamp((X - (x - w / 2)) / w), env = Math.pow(Math.sin(q * Math.PI), 0.55);
  return ROCK38.y - (env * h * (0.8 + 0.2 * noise1(q * 5, seed)) + Math.sin(q * Math.PI * 7) * h * 0.035 * env); }

// ---------- the dead tree on the knoll (where the crow perches): gnarled grey trunk, bare branches. returns the perch point
const TREE38 = { x: 800, s: 0.95 };
function treeBase38() { return [TREE38.x, rockTop38(TREE38.x) + 6]; }
function perch38() { const [x, y] = treeBase38(), s = TREE38.s; return [x + 76 * s, y - 239 * s]; }
function deadTree38(c, T, nt) { const [x, y] = treeBase38(), s = TREE38.s; T += 100;
  c.save(); c.translate(x, y); c.scale(s, s);
  const col = mix('#6a5a4c', '#16161e', nt * 0.75), dk = mix(col, '#000000', 0.4), lt = mix(col, '#f0dcc0', 0.3 * (1 - nt));
  c.fillStyle = 'rgba(10,6,4,0.25)'; c.beginPath(); c.ellipse(8, 2, 70, 9, 0, 0, 6.283); c.fill();
  limb(c, [-30, 4], [-12, -6], [-4, -24], 22, 18, dk); limb(c, [30, 4], [12, -6], [6, -24], 20, 16, dk); // roots
  limb(c, [0, 0], [-14, -120], [4, -210], 40, 22, col); // trunk
  c.strokeStyle = hexA(lt, 0.45); c.lineWidth = 4; c.beginPath(); c.moveTo(-12, -10); c.quadraticCurveTo(-24, -120, -6, -205); c.stroke();
  c.strokeStyle = hexA(dk, 0.6); c.lineWidth = 2.5; [[-6, -60], [2, -110], [-8, -150]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a, b, 4, 9, 0.2, 0, 6.283); c.stroke(); }); // knots
  const sw = k => Math.sin(T * 0.6 + k) * 1.5;
  limb(c, [4, -200], [60, -236], [130, -246 + sw(1)], 16, 8, col); // the perch branch
  limb(c, [128, -246 + sw(1)], [150, -252], [172, -270 + sw(2)], 7, 3, dk);
  limb(c, [100, -244], [112, -270], [104, -300 + sw(3)], 6, 3, dk);
  limb(c, [-6, -170], [-60, -200], [-104, -262 + sw(4)], 16, 7, col);
  limb(c, [-100, -258 + sw(4)], [-118, -290], [-110, -318 + sw(5)], 6, 3, dk); limb(c, [-70, -214], [-100, -220], [-136, -214 + sw(6)], 6, 3, dk);
  limb(c, [4, -208], [12, -280], [26, -336 + sw(7)], 14, 5, col);
  limb(c, [24, -330 + sw(7)], [40, -356], [58, -366 + sw(8)], 5, 2, dk); limb(c, [20, -300], [0, -330], [-6, -360 + sw(9)], 5, 2, dk);
  c.restore(); }

// ---------- the crow: glossy black, heavy beak, wedge tail. pose 'perch' | 'scratch' (head down, a foot kicks the earth back) | 'fly' (flap phase) | 'glide'
function crow38(c, x, y, s, T, o = {}) { T += 100;
  const pose = o.pose || 'perch', dir = o.dir || 1, nt = o.night || 0, a = o.alpha === undefined ? 1 : o.alpha; if (a <= 0) return;
  const col = mix('#18181e', '#0a0a10', nt), sheen = mix('#46557c', '#1a2030', nt * 0.6), beakC = '#24242a', legC = '#2e2e34';
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s * dir, s);
  const body = () => { const g = c.createLinearGradient(0, -66, 0, -16); g.addColorStop(0, sheen); g.addColorStop(0.45, col); g.addColorStop(1, mix(col, '#000000', 0.3)); c.fillStyle = g;
    c.beginPath(); c.moveTo(26, -56); c.bezierCurveTo(36, -50, 38, -36, 28, -28); c.bezierCurveTo(18, -18, -4, -16, -18, -24); c.lineTo(-58, -15); c.lineTo(-63, -21); c.lineTo(-56, -29); c.bezierCurveTo(-32, -44, -6, -58, 14, -62); c.closePath(); c.fill();
    c.strokeStyle = hexA('#000000', 0.5); c.lineWidth = 1.2; [-48, -54].forEach(tx => { c.beginPath(); c.moveTo(-34, -27); c.lineTo(tx - 6, -20 + (tx + 50) * 0.3); c.stroke(); }); // tail feathers
    c.strokeStyle = hexA(col, 1); c.lineWidth = 2; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(30 + k * 1.5, -52 + k * 3); c.lineTo(36 + k, -46 + k * 3); c.stroke(); } // shaggy throat
    c.fillStyle = col; c.beginPath(); c.arc(30, -64, 12.5, 0, 6.283); c.fill(); // head
    c.fillStyle = hexA(sheen, 0.6); c.beginPath(); c.ellipse(27, -71, 8, 4, -0.3, 0, 6.283); c.fill();
    c.fillStyle = beakC; c.beginPath(); c.moveTo(38, -71); c.quadraticCurveTo(52, -71, 61, -63); c.quadraticCurveTo(52, -60, 40, -57); c.closePath(); c.fill(); // beak
    c.strokeStyle = hexA('#8a90a0', 0.35); c.lineWidth = 1.2; c.beginPath(); c.moveTo(40, -70); c.quadraticCurveTo(52, -69, 59, -63); c.stroke();
    c.fillStyle = '#060608'; c.beginPath(); c.arc(33, -66, 2.4, 0, 6.283); c.fill(); c.fillStyle = hexA('#c8d0e0', 0.8 * (1 - nt * 0.5)); c.beginPath(); c.arc(33.7, -66.8, 0.8, 0, 6.283); c.fill(); };
  const wingFolded = () => { c.fillStyle = mix(col, sheen, 0.35); c.beginPath(); c.moveTo(18, -52); c.quadraticCurveTo(-6, -54, -50, -30); c.lineTo(-30, -25); c.quadraticCurveTo(-4, -28, 12, -34); c.closePath(); c.fill();
    c.strokeStyle = hexA('#000000', 0.45); c.lineWidth = 1.2; [0, 1, 2, 3].forEach(k => { c.beginPath(); c.moveTo(4 - k * 10, -48 + k * 4); c.quadraticCurveTo(-14 - k * 8, -40 + k * 3, -36 - k * 3, -30 + k); c.stroke(); }); };
  if (pose === 'fly' || pose === 'glide') {
    const fl = pose === 'glide' ? 0.18 + 0.05 * Math.sin(T * 2) : Math.sin((o.flap || T * 2.6) * 6.283);
    const wing = (k, far) => { c.save(); c.translate(far ? 0 : 4, -44); c.rotate(-0.25); c.scale(far ? 0.9 : 1, k * (far ? 0.85 : 1));
      c.fillStyle = far ? mix(col, '#000000', 0.3) : mix(col, sheen, 0.3); c.beginPath(); c.moveTo(12, 0); c.quadraticCurveTo(18, -40, 6, -82);
      [[-4, -94], [-14, -90], [-22, -82], [-29, -70], [-32, -52]].forEach(([fx, fy], i) => { c.lineTo(fx, fy); c.lineTo(fx - 2, fy + 8 + i); }); c.quadraticCurveTo(-30, -20, -18, 0); c.closePath(); c.fill(); c.restore(); };
    c.translate(0, 34); wing(fl, true); c.save(); c.rotate(-0.08); body(); c.restore(); wing(fl, false);
    c.restore(); return; }
  // perched / scratching: legs, then the body tilted around the hip
  const dig = pose === 'scratch' ? (o.dig === undefined ? 1 : o.dig) : 0, ph = (T * 2.4) % 1, kick = dig * Math.max(0, Math.sin(ph * 6.283));
  if (o.ground) { c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(-4, 1, 34, 5, 0, 0, 6.283); c.fill(); }
  c.strokeStyle = legC; c.lineWidth = 3.2; c.lineCap = 'round';
  const foot = (fx, fy) => { c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx + 9, fy + 1); c.moveTo(fx, fy); c.lineTo(fx + 6, fy + 3); c.moveTo(fx, fy); c.lineTo(fx - 6, fy + 1); c.stroke(); };
  c.beginPath(); c.moveTo(4, -24); c.lineTo(6, 0); c.stroke(); foot(6, 0);
  const bx = -6 - 18 * kick, by = -6 * kick; c.beginPath(); c.moveTo(-4, -24); c.lineTo(bx, by); c.stroke(); foot(bx, by);
  c.save(); const tilt = dig * (0.62 + 0.1 * Math.sin(ph * 6.283 * 2)) + (o.look || 0) * -0.12 + (o.bow || 0) * 0.3; c.translate(0, -24); c.rotate(tilt); c.translate(0, 24);
  body(); wingFolded(); c.restore();
  c.restore();
  if (dig > 0) { // earth thrown back in small arcs (world space)
    c.save(); c.translate(x, y); c.scale(s * dir, s); for (let i = 0; i < 12; i++) { const q = (T * 1.9 + i * 0.083) % 1, px = -10 - q * 74, py = -q * 46 + q * q * 56;
      c.fillStyle = hexA(i % 3 ? '#6a4a2e' : '#8a6a44', dig * (1 - q) * 0.9); c.beginPath(); c.ellipse(px, py, 3 + (i % 3), 2.2 + (i % 2), i, 0, 6.283); c.fill(); } c.restore(); }
}
// a crow that flies along a path: p 0..1 between [x0,y0] and [x1,y1] (arc up by `arc`), size s0 -> s1
function crowPath38(c, T, p, x0, y0, x1, y1, s0, s1, o = {}) { if (p <= 0 || p >= 1) return; const e = p, x = lerp(x0, x1, e), y = lerp(y0, y1, e) - Math.sin(e * Math.PI) * (o.arc || 0);
  crow38(c, x, y, lerp(s0, s1, e), T, NX38({ pose: 'fly', dir: x1 > x0 ? 1 : -1, flap: T * (o.rate || 2.6) }, o)); }

// ---------- the offerings and the altar
function altar38(c, x, y, s, nt = 0) { // a low platform of rough field stones with a flat slab on top; returns the top y
  c.save(); c.translate(x, y); c.scale(s, s);
  const col = mix('#a89478', '#22222c', nt * 0.75);
  c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(0, 4, 160, 16, 0, 0, 6.283); c.fill();
  const st = (cx, cy, w, h, k, sd) => { const r = rng(sd), lt = mix(col, '#fff0d8', 0.22 * (1 - nt)), dk = mix(col, '#1a120c', 0.45 + k * 0.1);
    const g = c.createLinearGradient(cx - w, cy - h, cx + w, cy); g.addColorStop(0, lt); g.addColorStop(0.5, mix(col, '#000000', k * 0.08)); g.addColorStop(1, dk); c.fillStyle = g;
    c.beginPath(); for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI, rr = 1 + (r() - 0.5) * 0.18; c.lineTo(cx + Math.cos(a) * w * rr, cy - h * 0.5 + Math.sin(a) * h * 0.55 * rr); } c.lineTo(cx + w * 0.96, cy); c.lineTo(cx - w * 0.96, cy); c.closePath(); c.fill();
    c.strokeStyle = hexA(dk, 0.5); c.lineWidth = 2; c.stroke(); };
  st(-92, 0, 62, 48, 1, SEED38 + 11); st(92, 0, 64, 50, 1, SEED38 + 12); st(0, 2, 70, 54, 0, SEED38 + 13);
  st(-52, -42, 56, 40, 0, SEED38 + 14); st(54, -42, 58, 42, 1, SEED38 + 15);
  const top = -80; const g = c.createLinearGradient(0, top - 14, 0, top + 12); g.addColorStop(0, mix(col, '#fff4e0', 0.35 * (1 - nt))); g.addColorStop(1, mix(col, '#2a1a10', 0.35));
  c.fillStyle = g; c.beginPath(); c.moveTo(-140, top + 6); c.quadraticCurveTo(-142, top - 10, -120, top - 12); c.lineTo(126, top - 13); c.quadraticCurveTo(146, top - 8, 140, top + 8); c.lineTo(130, top + 14); c.lineTo(-128, top + 14); c.closePath(); c.fill();
  c.strokeStyle = hexA(mix(col, '#000000', 0.5), 0.6); c.lineWidth = 2; c.stroke();
  c.restore(); return y - 92 * s; }
function ram38(c, x, y, s, T, o = {}) { const a = o.alpha === undefined ? 1 : o.alpha; if (a <= 0) return; const dir = o.dir || 1;
  c.save(); c.globalAlpha *= a; sheep(c, x, y, s, T, dir, { col: o.col || '#f6f0e0' });
  c.translate(x, y); c.scale(s * dir, s); c.translate(52, -66); c.rotate(0.15); // the horns curl around the ear
  c.strokeStyle = '#7a6448'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(2, -4, 10, -2.6, 2.2); c.stroke();
  c.strokeStyle = '#c8b088'; c.lineWidth = 4; c.beginPath(); c.arc(2, -4, 10, -2.6, 2.2); c.stroke();
  c.strokeStyle = hexA('#5a4632', 0.7); c.lineWidth = 1.2; for (let k = 0; k < 6; k++) { const an = -2.4 + k * 0.75; c.beginPath(); c.moveTo(2 + Math.cos(an) * 7, -4 + Math.sin(an) * 7); c.lineTo(2 + Math.cos(an) * 13, -4 + Math.sin(an) * 13); c.stroke(); }
  c.restore(); }
function sheaf38(c, x, y, s, T, o = {}) { // a thin bundle of poor ears of wheat lying on the slab: dull straw, few grains, a twisted straw tie
  const a = o.alpha === undefined ? 1 : o.alpha; if (a <= 0) return; T += 100;
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); const r = rng(SEED38 + 21), col = o.good ? '#e0c060' : '#a8945e', dk = mix(col, '#3a2a14', 0.45);
  c.fillStyle = 'rgba(10,6,4,0.25)'; c.beginPath(); c.ellipse(0, 1, 78, 6, 0, 0, 6.283); c.fill();
  c.lineCap = 'round';
  for (let i = 0; i < 16; i++) { const yy = -4 - (i % 5) * 2.2 - r() * 3, x0 = -70 + r() * 10, x1 = 36 + r() * 18, bend = (r() - 0.5) * 8;
    c.strokeStyle = i % 3 ? col : dk; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, yy + 2); c.quadraticCurveTo(-10, yy - 2 + bend * 0.3, x1, yy + bend); c.stroke();
    if (r() < (o.good ? 0.95 : 0.55)) { c.fillStyle = r() < 0.3 ? dk : col; const n = o.good ? 6 : 2 + Math.floor(r() * 3); for (let k = 0; k < n; k++) { c.beginPath(); c.ellipse(x1 + 4 + k * 5, yy + bend + (k % 2 ? 2 : -2), 3.2, 1.8, k % 2 ? 0.4 : -0.4, 0, 6.283); c.fill(); } } }
  c.strokeStyle = '#6a5430'; c.lineWidth = 4; c.beginPath(); c.moveTo(-18, -16); c.quadraticCurveTo(-12, -6, -16, 2); c.stroke(); c.beginPath(); c.moveTo(-10, -17); c.quadraticCurveTo(-4, -7, -8, 1); c.stroke();
  c.restore(); }
// the fire coming down from the sky onto the ram (according to the reports): a column of light, flames, sparks. f 0..1
function fire38(c, x, yb, s, f, T) { if (f <= 0 || f >= 1) return; T += 100;
  const fr = lerp(-200, yb, ease(seg(f, 0, 0.3))), bw = (70 + 30 * seg(f, 0.25, 0.45)) * s, ba = 1 - seg(f, 0.6, 0.95);
  c.save(); c.globalCompositeOperation = 'lighter';
  const g = c.createLinearGradient(0, -200, 0, fr); g.addColorStop(0, 'rgba(255,240,200,0)'); g.addColorStop(0.7, `rgba(255,214,150,${0.35 * ba})`); g.addColorStop(1, `rgba(255,250,230,${0.9 * ba})`);
  c.fillStyle = g; c.beginPath(); c.moveTo(x - bw * 0.35, -200); c.lineTo(x + bw * 0.35, -200); c.lineTo(x + bw * 0.6, fr); c.lineTo(x - bw * 0.6, fr); c.closePath(); c.fill();
  glow(c, x, fr, 220 * s, '#ffd890', 0.55 * ba); glow(c, x, fr, 90 * s, '#ffffff', 0.5 * ba * seg(f, 0.2, 0.32));
  c.restore();
  const fk = Math.sin(Math.PI * seg(f, 0.28, 1)); if (fk > 0) { flame30(c, x, yb, 1.1 * s, T, fk); flame30(c, x - 34 * s, yb + 2, 0.7 * s, T + 1.3, fk * 0.8); flame30(c, x + 36 * s, yb + 2, 0.75 * s, T + 2.1, fk * 0.85);
    c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 18; i++) { const q = (T * 0.9 + i * 0.055) % 1, sx = x + Math.sin(i * 7.3 + T) * 50 * s * q, sy = yb - 20 * s - q * 260 * s;
      c.fillStyle = `rgba(255,${200 + (i % 3) * 20},120,${fk * (1 - q) * 0.9})`; c.beginPath(); c.arc(sx, sy, (2 + (i % 3)) * s, 0, 6.283); c.fill(); } c.restore(); }
}
function scorch38(c, x, y, s, k, T) { if (k <= 0) return; T += 100; // ash left on the slab where the ram was, embers, a thin smoke
  c.save(); c.fillStyle = `rgba(30,22,18,${0.75 * k})`; c.beginPath(); c.ellipse(x, y, 64 * s, 9 * s, 0, 0, 6.283); c.fill();
  c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const ex = x + (i - 4) * 12 * s, a = 0.4 + 0.4 * Math.sin(T * 3 + i * 1.7); glow(c, ex, y - 2, 14 * s, '#ff8030', k * a * 0.5); }
  c.restore(); smoke(c, T, x, y - 6 * s, 5, SEED38 + 31, '#8a8078', 0.18 * k, 0.35 * s, 18 * s); }
// the shepherd's staff lying on the grass (after the killing — the only trace shown)
function staff38(c, x, y, s, nt = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-0.06);
  c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(0, 3, 150, 7, 0, 0, 6.283); c.fill();
  c.strokeStyle = mix('#6a4a2a', '#1a1418', nt * 0.7); c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(-150, 0); c.lineTo(120, -4); c.quadraticCurveTo(160, -8, 156, -34); c.quadraticCurveTo(150, -52, 132, -40); c.stroke();
  c.strokeStyle = hexA('#f0d8b0', 0.35 * (1 - nt)); c.lineWidth = 2.5; c.beginPath(); c.moveTo(-140, -3); c.lineTo(110, -7); c.stroke(); c.restore(); }
// the cloak over Habil's body (no wound, no face: a covered form, sandals at the feet)
function covered38(c, x, y, s, T, o = {}) { c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s); const nt = o.night || 0;
  c.fillStyle = 'rgba(6,4,4,0.35)'; c.beginPath(); c.ellipse(0, 2, 170, 12, 0, 0, 6.283); c.fill();
  const col = mix(HABIL38.robe, '#0a0a14', nt * 0.5), lt = mix(col, '#ffe0c0', 0.25), dk = mix(col, '#000000', 0.45);
  const g = c.createLinearGradient(0, -70, 0, 0); g.addColorStop(0, lt); g.addColorStop(1, dk); c.fillStyle = g;
  c.beginPath(); c.moveTo(-160, 0); c.quadraticCurveTo(-168, -50, -128, -56); c.quadraticCurveTo(-96, -60, -80, -46); c.quadraticCurveTo(-20, -72, 60, -54); c.quadraticCurveTo(120, -46, 150, -30); c.quadraticCurveTo(170, -12, 160, 0); c.closePath(); c.fill();
  c.strokeStyle = hexA(mix(HABIL38.trim, '#000000', nt * 0.4), 0.8); c.lineWidth = 5; c.beginPath(); c.moveTo(-140, -6); c.quadraticCurveTo(0, -10, 150, -6); c.stroke();
  c.fillStyle = mix('#5a3a22', '#141018', nt * 0.5); c.beginPath(); c.ellipse(166, -10, 9, 14, 0.3, 0, 6.283); c.ellipse(158, -4, 9, 12, 0.3, 0, 6.283); c.fill();
  c.strokeStyle = hexA(dk, 0.6); c.lineWidth = 2.5; [-40, 20, 80].forEach(fx => { c.beginPath(); c.moveTo(fx, -58); c.quadraticCurveTo(fx + 10, -30, fx - 4, -4); c.stroke(); });
  c.restore(); }
// the hollow scratched by the crow (k 0..1) with the earth heaped beside it; mound = the filled grave (k 0..1)
function hollow38(c, x, y, s, k, nt = 0) { if (k <= 0) return; const e = ease(clamp(k)), earth = mix('#5a4028', '#1a1418', nt * 0.7);
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = mix('#7a5a3a', '#221a1a', nt * 0.7); c.beginPath(); c.ellipse(-60, -2, 34 * e + 4, 12 * e + 2, 0, Math.PI, 0); c.fill(); // heap
  const r = rng(SEED38 + 41); for (let i = 0; i < 14; i++) { c.fillStyle = hexA(r() > 0.5 ? '#8a6a46' : '#4a3420', 0.8); c.beginPath(); c.ellipse(-60 + (r() - 0.5) * 70 * e, -4 - r() * 10 * e, 3, 2, 0, 0, 6.283); c.fill(); }
  c.fillStyle = earth; c.beginPath(); c.ellipse(0, 0, 40 * e, 10 * e, 0, 0, 6.283); c.fill();
  c.fillStyle = 'rgba(0,0,0,0.45)'; c.beginPath(); c.ellipse(0, -2 * e, 30 * e, 6 * e, 0, 0, 6.283); c.fill();
  c.restore(); }
function mound38(c, x, y, s, k, nt = 0) { if (k <= 0) return; const e = ease(clamp(k)), col = mix('#7a5a3a', '#221c20', nt * 0.7);
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(8,6,4,0.3)'; c.beginPath(); c.ellipse(0, 4, 190, 14, 0, 0, 6.283); c.fill();
  const g = c.createLinearGradient(0, -46 * e, 0, 4); g.addColorStop(0, mix(col, '#f0d8b0', 0.2 * (1 - nt))); g.addColorStop(1, mix(col, '#000000', 0.3)); c.fillStyle = g;
  c.beginPath(); c.moveTo(-180, 4); c.quadraticCurveTo(-120, -40 * e, 0, -46 * e); c.quadraticCurveTo(120, -40 * e, 180, 4); c.closePath(); c.fill();
  const r = rng(SEED38 + 43); for (let i = 0; i < 16; i++) { const px = (r() - 0.5) * 300, py = -Math.max(0, 40 * e * (1 - Math.pow(px / 180, 2))) * r(); c.fillStyle = hexA(r() > 0.5 ? '#9a7a56' : '#4a3424', 0.8); c.beginPath(); c.ellipse(px, py, 4 + r() * 4, 3, 0, 0, 6.283); c.fill(); }
  [-120, 120].forEach((sx, i) => { c.fillStyle = mix('#a09484', '#2a2a32', nt * 0.7); c.beginPath(); c.ellipse(sx, -10 * e, 16, 11, i, 0, 6.283); c.fill(); }); // two stones
  c.restore(); }

// ---------- the valley at the dawn of mankind: snowy range, green hills, a river, Qabil's wheat on the left of the path,
// Habil's pasture and flock on the right, the rocky knoll and its dead tree, the altar of the offerings
const SHEEP38 = (() => { const r = rng(SEED38 + 50), L = []; for (let i = 0; i < 40 && L.length < 20; i++) { const y = 1235 + Math.pow(r(), 1.1) * 330, x = pX38(y) + pW38(y) + 160 + r() * 1500; if (y > 1420 && x < 1180) continue; L.push({ x, y, d: r() < 0.5 ? -1 : 1, g: r() < 0.7, col: r() < 0.18 ? '#4a3a30' : (r() < 0.3 ? '#d8ccb4' : '#efe7d6') }); } return L.sort((a, b) => a.y - b.y); })();
function land38(c, T, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1150, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const nt = o.night || 0, px = o.px || 0;
  sky0(c, skyStops(o.sky || 'gold', o.to, o.k || 0));
  if (o.stars) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); stars(c, T, 180, SEED38 + 5, [0, 0, W, 1000], o.stars); c.restore(); }
  if (o.moon) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); moon(c, o.moonX || 780, o.moonY || 420, 42, o.moon); c.restore(); }
  if (o.sunA) bigSun30(c, o.sunX === undefined ? 300 : o.sunX, o.sunY === undefined ? 900 : o.sunY, 50, o.sunCol || '#ffd08a', o.sunA);
  cloudBank(c, T, 380, 5, mix('#fff2e0', '#3a3a5a', nt), 0.09, SEED38 + 6, 6);
  par(c, -0.85, px, 0, () => { snowRange(c, 1075, 300, SEED38 + 1, mix('#7a88a8', '#161a2c', nt * 0.85), mix('#f2f2f8', '#4a5070', nt * 0.8), 860);
    hazeW(c, 1100, 260, mix(o.haze || '#f0dcc4', '#1a1c30', nt), 0.55); });
  par(c, -0.6, px, 0, () => { ridgeW(c, 1150, 120, 0.003, SEED38 + 2, mix('#5e7a58', '#141a20', nt * 0.85)); hazeW(c, 1165, 150, mix(o.haze || '#f0dcc4', '#1a1c30', nt), 0.38);
    const r = rng(SEED38 + 3); for (let i = 0; i < 40; i++) { const x = -1400 + i * 100 + r() * 60, y = ridgeY(x, 1150, 120, 0.003, SEED38 + 2) + 30 + r() * 30; c.fillStyle = mix('#3e5a3a', '#0e1418', nt * 0.85); c.beginPath(); c.ellipse(x, y, 16 + r() * 10, 12 + r() * 6, 0, 0, 6.283); c.fill(); } });
  par(c, -0.3, px, 0, () => { // far plain + river
    const g = c.createLinearGradient(0, 1150, 0, 1240); g.addColorStop(0, mix('#a8b07a', '#1a2020', nt * 0.85)); g.addColorStop(1, mix('#8a9e52', '#161e1a', nt * 0.85)); c.fillStyle = g; c.fillRect(-2600, 1158, 6300, 160);
    c.fillStyle = mix('#9ab8c8', '#28304a', nt * 0.8); c.beginPath(); c.moveTo(-2600, 1178); for (let x = -2600; x <= 3700; x += 30) c.lineTo(x, 1176 + Math.sin(x * 0.005) * 5); for (let x = 3700; x >= -2600; x -= 30) c.lineTo(x, 1184 + Math.sin(x * 0.005 + 0.3) * 5); c.closePath(); c.fill();
    c.strokeStyle = hexA('#fff8e8', 0.4 * (1 - nt * 0.7)); c.lineWidth = 1.5; for (let k = 0; k < 50; k++) { const x = -1600 + k * 90 + ((T * 12 + k * 31) % 90); c.beginPath(); c.moveTo(x, 1180 + Math.sin(x * 0.005) * 5); c.lineTo(x + 20, 1180 + Math.sin(x * 0.005) * 5); c.stroke(); }
    const r = rng(SEED38 + 4); for (let i = 0; i < 34; i++) { const x = -1500 + i * 130 + r() * 80, y = 1166 + r() * 6; c.fillStyle = mix('#3a5a32', '#0c1214', nt * 0.85); c.beginPath(); c.ellipse(x, y - 9, 11 + r() * 6, 10, 0, 0, 6.283); c.fill(); c.fillRect(x - 1.5, y - 2, 3, 6); } });
  par(c, 0, px, 0, () => {
    const [vx0, vx1, , vy1] = vis38(c);
    const gr = mix('#86a04c', '#161c28', nt * 0.85), g = c.createLinearGradient(0, HZ38, 0, H + 400); g.addColorStop(0, mix(gr, '#f8f0c0', 0.15)); g.addColorStop(0.45, gr); g.addColorStop(1, mix(gr, '#0a1006', 0.45));
    c.fillStyle = g; c.fillRect(-2600, HZ38 - 4, 6300, H + 1400);
    // Qabil's field (left of the path): gold rows converging to the horizon
    const wc = mix(o.dryField ? '#b8a068' : '#d2b25e', '#262630', nt * 0.85);
    c.fillStyle = wc; c.beginPath(); c.moveTo(-2600, HZ38 + 6); for (let y = HZ38 + 6; y <= vy1 + 60; y += 10) c.lineTo(fieldX38(y), y); c.lineTo(-2600, vy1 + 60); c.closePath(); c.fill();
    c.save(); c.beginPath(); c.moveTo(-2600, HZ38 + 6); for (let y = HZ38 + 6; y <= vy1 + 60; y += 10) c.lineTo(fieldX38(y), y); c.lineTo(-2600, vy1 + 60); c.closePath(); c.clip();
    for (let k = -30; k <= 8; k++) { const xf = 640 + k * 12, xn = 640 + k * 240; c.strokeStyle = hexA(mix(wc, '#5a4018', 0.5), 0.35); c.lineWidth = 3; c.beginPath(); c.moveTo(xf, HZ38); c.lineTo(xn, HZ38 + 1400); c.stroke(); }
    for (let y = HZ38 + 10, i = 0; y < 1480; y += 6 + (y - HZ38) * 0.05, i++) { c.fillStyle = hexA(i % 2 ? mix(wc, '#fff0b0', 0.35) : mix(wc, '#6a4a18', 0.3), 0.35); c.fillRect(-2600, y, 6300, 2 + (y - HZ38) * 0.02); }
    c.restore();
    // near wheat (real stalks), culled to the visible window
    for (let y = 1440; y < vy1 + 220; y += 16 + (y - HZ38) * 0.07) { const s = hY38(y) / 300 * 0.5, xe = fieldX38(y) - 20 * s; if (xe < vx0 - 100) continue;
      for (let x = Math.max(-2600, vx0 - 120 - ((vx0 - 120) % (64 * s))) + ((y * 7) % (40 * s)); x < Math.min(xe, vx1 + 120); x += 64 * s) wheatD(c, x, y, s, o.dryField ? 0.45 : 0, T); }
    // the footpath
    c.fillStyle = mix('#c2a476', '#24201e', nt * 0.85); c.beginPath(); for (let y = HZ38 + 4; y <= vy1 + 60; y += 10) c.lineTo(pX38(y) - pW38(y), y); for (let y = vy1 + 60; y >= HZ38 + 4; y -= 10) c.lineTo(pX38(y) + pW38(y), y); c.closePath(); c.fill();
    if (o.camp) camp38(c, T, nt, o.campLamp || 0, o.campPeople);
    // pasture tufts and flowers (right of the path)
    const r = rng(SEED38 + 60); c.lineCap = 'round';
    for (let i = 0; i < 520; i++) { const q = Math.pow(r(), 1.3), yy = HZ38 + 30 + q * (H + 300 - HZ38), xx = -1400 + r() * 4200, l = 5 + q * 30, sw = Math.sin(T * 1.6 + xx * 0.02) * 3 * q;
      if (xx < pX38(yy) + pW38(yy) + 4 || xx < vx0 - 40 || xx > vx1 + 40 || yy > vy1 + 40) continue;
      c.strokeStyle = hexA(mix(gr, r() > 0.5 ? '#2a3a10' : '#e8f0a0', 0.4), 0.7); c.lineWidth = 1 + q * 2.6; c.beginPath(); c.moveTo(xx, yy); c.quadraticCurveTo(xx + 2, yy - l * 0.6, xx + sw + 3, yy - l); c.stroke(); }
    for (let i = 0, rr = rng(SEED38 + 61); i < 40; i++) { const q = rr(), yy = HZ38 + 80 + q * 700, xx = -800 + rr() * 3000; if (xx < pX38(yy) + pW38(yy) + 6) continue; c.fillStyle = hexA(rr() > 0.5 ? '#f8e070' : '#ffffff', 0.7 * (1 - nt)); c.beginPath(); c.arc(xx, yy, 2 + q * 4, 0, 6.283); c.fill(); }
    const sheepAt = p => { const s = hY38(p.y) / 300 * 0.9; if (o.flock === false) return; sheep(c, p.x + (o.flockDx || 0), p.y, s, T + p.x * 0.01, p.d, { col: mix(p.col, '#1a1c26', nt * 0.75), graze: p.g && !o.alert }); };
    SHEEP38.filter(p => p.y < ROCK38.y).forEach(sheepAt);
    // the rocky knoll and the dead tree
    rock(c, ROCK38.x, ROCK38.y, ROCK38.w, ROCK38.h, mix('#9a8466', '#1e1e28', nt * 0.8), ROCK38.seed, { lightX: o.lightX === undefined ? -1 : o.lightX, light: 1 - nt });
    if (o.tree !== false) deadTree38(c, T, nt);
    if (o.crow === 'perch' || o.crow === 'look') { const [cx2, cy2] = perch38(); crow38(c, cx2, cy2, 0.85, T, { dir: -1, night: nt, look: o.crow === 'look' ? 1 : 0 }); }
    SHEEP38.filter(p => p.y >= ROCK38.y).forEach(sheepAt);
    if (o.farProps) o.farProps(c);
    // the altar and the offerings
    if (o.altar !== false) { const s = hY38(ALT38.y) / 300, top = altar38(c, ALT38.x, ALT38.y, s, nt);
      if (o.sheaf !== undefined ? o.sheaf : 1) sheaf38(c, ALT38.x - 66 * s, top + 4, 1.15 * s, T, { alpha: o.sheaf === undefined ? 1 : o.sheaf });
      const fz = o.fire || 0, ra = o.ram === undefined ? 1 - seg(fz, 0.45, 0.8) : o.ram; if (ra > 0) ram38(c, ALT38.x + 64 * s, top + 4, 0.86 * s, T, { dir: -1, alpha: ra });
      const sc = Math.max(o.scorch || 0, seg(fz, 0.55, 0.95)); if (sc) scorch38(c, ALT38.x + 60 * s, top + 4, s, sc, T);
      if (o.fire) fire38(c, ALT38.x + 62 * s, top + 2, s, o.fire, T); }
    if (o.props) o.props(c);
    if (o.light) lightFromAbove(c, T, o.lightX2 || 540, o.light, o.lightW || 380);
    if (o.walkers) o.walkers(c);
  });
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 10, bc => { par(bc, 0, px, 0, () => { const [vx0, vx1, , vy1] = vis38(bc); const y = vy1 - 10, s = (vy1 - HZ38) / 300 * 0.55;
    for (let x = vx0 - 60; x < Math.min(vx1, fieldX38(y) + 200); x += 90 * s / 1.6) wheatD(bc, x, y + 40, s * 1.3, o.dryField ? 0.45 : 0, T);
    shrub(bc, vx1 - 40, vy1 + 30, 3.2 * (vy1 - HZ38) / 735, mix('#4a6a2a', '#101418', nt * 0.8), T, 8); }); }, 3);
  if (o.dark) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = `rgba(6,6,14,${o.dark})`; c.fillRect(0, 0, W, H); c.restore(); }
  if (nt && o.vignette !== false) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.2, W / 2, H * 0.55, H * 0.75); v.addColorStop(0, 'rgba(4,4,12,0)'); v.addColorStop(1, `rgba(4,4,12,${0.5 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H); c.restore(); }
  if (o.tint) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = o.tint; c.fillRect(0, 0, W, H); c.restore(); }
  c.setTransform(1, 0, 0, 1, 0, 0);
}
// Adam's dwelling far on the plain (left): a goat-hair tent, a fire, the family
function camp38(c, T, nt, lamp = 0, people) { const y = 1262, s = hY38(y) / 300;
  bedTent(c, -110, y, 1.5 * s, mix('#4a3a2e', '#1a1410', nt), 33, { lamp, light: 1 - nt * 0.7 });
  jar(c, -10, y + 4, 0.6 * s, mix('#a8643a', '#2a1a14', nt));
  if (people) people(c, y, s); }

// ---------- sky presets
const DAWN38 = { sky: 'dawn', sunX: 260, sunY: 1010, sunA: 0.8, haze: '#f4d8c0' };
const DAY38 = { sky: 'day', sunX: 860, sunY: 520, sunA: 0.5, haze: '#e8e0d0' };
const GOLD38 = { sky: 'gold', sunX: 280, sunY: 930, sunA: 0.85, haze: '#f6dcb8' };
const DUSK38 = { sky: 'dusk', sunX: 820, sunY: 1040, sunA: 0.9, haze: '#e8a080', lightX: 1 };
const NIGHT38 = { sky: 'night', night: 0.85, stars: 0.9, moon: 0.9, moonX: 820, moonY: 380, haze: '#2a3050' };
const GREY38 = { sky: 'dawn', to: 'grey', k: 0.55, sunX: 260, sunY: 1040, sunA: 0.4, haze: '#d8d0c8' };
// people standing on the valley floor (y by depth, h from hY38)
function onLand38(c, who, x, y, o = {}) { fig(c, who, Object.assign({ x, y, h: hY38(y) * (o.hk || 1), t: o.T || 0, light: 1, wind: 0.3, ink: 0.7 }, o)); }
// the hero frame (first and last image): the altar at the golden hour, the fire coming down on Habil's ram, the two brothers, the crow
const HERO38 = Object.assign({}, GOLD38, { z: 1.28, cx: 500, cy: 1330, crow: 'perch' });
function heroPeople38(T, o = {}) { return c => {
  onLand38(c, QABIL38, 250, 1590, { T, dir: 1, reach: o.qReach || 0, armUp: o.qArm || 0 });
  onLand38(c, HABIL38, 690, 1584, { T: T + 1, dir: -1, pose: o.hStand ? 'stand' : 'kneel', dua: !o.hStand, hk: o.hStand ? 1 : 1.0 }); }; }
const hero38 = (c, T, o = {}) => land38(c, T, Object.assign({}, HERO38, { walkers: heroPeople38(T, o) }, o));
function seriesTag38(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 38', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText38(c, a) { ctaText29(c, a); }
function hookTexts38(c, a) { if (a <= 0) return; quote2(c, 'LES DEUX FILS D\'ADAM', 'ONT PRÉSENTÉ UNE OFFRANDE…', a, 260, 76, 60); seriesTag38(c, a); }
