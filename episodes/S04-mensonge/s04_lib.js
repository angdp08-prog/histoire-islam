
// =====================================================================================================================
// ---------- série « Mises en situation », épisode 4 : le mensonge, « Seize sur vingt ! » (At-Tawba 119, Bukhari 6094, Muslim 2607)
// A modern family at home, evening. Everybody is faceless (series rule). Adam (indigo hoodie, dark trousers: never white) and his father
// (navy cardigan over a stone-grey qamis, short hair and beard). Mamie and the family are only messages on the phone. No prophet is shown.
// Central set: the main room of S01 (sofa, window, kitchen), now with a low round table (meida) on the rug and a fridge in the kitchen.
// Recurring motif: the maths test (« 6/20 » circled in red): flat, folded in four, hidden in the bag, unfolded, then on the fridge door.
const SEEDS4 = 5400;
const kidHand4 = b => { const [hx, hy] = handOf(b); return [b.x + (hx - b.x) * 0.82, b.y + (hy - b.y) * 0.82]; }; // handOf() for a child (figure scales children by 0.82)
const ADAM4 = { robe: '#4b4f9a', wrap: '#2a2c5c', inner: '#34343e', trim: '#f2c14e', band: '#f2c14e', skin: '#b07a58', child: true, agal: false };
const PAPA4 = { robe: '#2c3a52', wrap: '#1e2838', inner: '#a89e8c', trim: '#6a7a92', band: '#6a7a92', skin: '#9a6a4c', agal: false };
const SOF4 = { x: 380, y: 1650 }; // the low round table on the rug
const FR4 = { x0: 2185, x1: 2465, top: 730, base: 1468 }; // the fridge (front face)
const PAPSIT = { x: 120, y: 1702 }, ADSIT = { x: 650, y: 1706 }; // seats around the meida
const BAG4 = { x: 770, y: 1488 }; // Adam's school bag, by the sofa

function seriesTagS4(c, a) { textGlow(c, 'MISES EN SITUATION  ·  ÉPISODE 4', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }

// ---------- hair (child or adult) and the father's short beard, on a featureless head
function hairS4(c, b, o = {}) { const k = b.child ? 0.82 : 1, s = b.h / 300 * k, d = b.dir || 1, ph = b.walk !== undefined && b.walk !== null ? b.walk * 6.283 : 0;
  const bob = (b.pose || 'stand') === 'stand' && b.walk != null ? -Math.abs(Math.sin(ph)) * 4 - Math.abs(Math.sin(ph)) * 3 : 0;
  const hy = ({ stand: -268, sit: -192, kneel: -205 }[b.pose || 'stand'] || -268) + bob, r = (b.child ? 25 : 21) * s, X = b.x + d * 3 * s, Y = b.y + hy * s;
  c.save(); const col = o.col || '#24170f';
  if (o.beard) { c.fillStyle = mix(col, '#000000', 0.1); c.beginPath(); c.moveTo(X - r * 0.78, Y + r * 0.05); c.quadraticCurveTo(X - r * 0.8, Y + r * 0.95, X + d * r * 0.1, Y + r * 1.12); c.quadraticCurveTo(X + r * 0.82, Y + r * 0.92, X + r * 0.8, Y + r * 0.05);
    c.quadraticCurveTo(X, Y + r * 0.55, X - r * 0.78, Y + r * 0.05); c.fill(); }
  c.fillStyle = col; c.beginPath(); c.ellipse(X - d * r * 0.1, Y - r * 0.2, r * 1.04, r * 0.9, 0, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(X - d * r * 0.55, Y - r * 0.08, r * 0.5, r * 0.7, 0, 0, 6.283); c.fill(); // the back of the head
  c.fillStyle = 'rgba(255,230,200,0.16)'; c.beginPath(); c.ellipse(X + d * r * 0.1, Y - r * 0.76, r * 0.48, r * 0.15, 0, 0, 6.283); c.fill(); c.restore(); }

// ---------- objects
function phoneS4(c, x, y, s, ang = 0, k = 1) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  if (k > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, 0, 120, '#9ad0ff', 0.22 * k); c.restore(); }
  c.fillStyle = '#16181e'; c.beginPath(); c.roundRect(-24, -46, 48, 92, 9); c.fill();
  const g = c.createLinearGradient(0, -40, 0, 40); g.addColorStop(0, '#dff0ff'); g.addColorStop(1, '#9ec8e8'); c.fillStyle = g; c.beginPath(); c.roundRect(-20, -40, 40, 80, 5); c.fill();
  c.fillStyle = '#4aa86a'; [[-6, -22, 22], [4, -6, 18], [-4, 10, 20]].forEach(([bx, by, w]) => { c.beginPath(); c.roundRect(bx - w / 2, by, w, 9, 4); c.fill(); }); c.restore(); }
// the folded test: a small paper square (used in hands, in the bag)
function foldedS4(c, x, y, s, ang = 0, glowK = 0) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  if (glowK > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, 0, 120, '#ff6a5a', 0.3 * glowK); c.restore(); }
  c.fillStyle = 'rgba(20,10,6,0.25)'; c.fillRect(-26, -32, 56, 70); c.fillStyle = '#f2efe6'; c.fillRect(-30, -36, 56, 70); c.fillStyle = '#e2ddd0'; c.beginPath(); c.moveTo(-30, -36); c.lineTo(26, -36); c.lineTo(-30, 0); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(200,40,40,0.35)'; c.lineWidth = 3; c.beginPath(); c.ellipse(4, 18, 14, 9, 0, 0, 6.283); c.stroke(); c.restore(); }

// the maths test, in its own 600 x 820 coordinates (cached per mark: drawn once)
const _cpS4 = {};
function copyFaceS4(mark) { if (_cpS4[mark]) return _cpS4[mark]; const cv = document.createElement('canvas'); cv.width = 600; cv.height = 820; const c = cv.getContext('2d');
  c.fillStyle = '#fbfaf3'; c.fillRect(0, 0, 600, 820);
  c.strokeStyle = 'rgba(90,130,200,0.35)'; c.lineWidth = 2; for (let y = 200; y < 800; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(600, y); c.stroke(); }
  c.strokeStyle = 'rgba(220,80,90,0.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(66, 0); c.lineTo(66, 820); c.stroke();
  c.textBaseline = 'middle'; c.fillStyle = '#26306a'; c.font = 'italic 500 30px Lora'; c.fillText('Nom : Adam', 84, 52); c.font = 'italic 500 24px Lora'; c.fillText('5e B', 84, 92);
  c.fillStyle = '#1e1e26'; c.font = '700 34px Lora'; c.fillText('CONTRÔLE DE MATHS', 84, 156);
  const good = mark === '13', ex = [['1)  3x + 5 = 20', 'x = 5'], ['2)  2x − 4 = 10', 'x = 7'], ['3)  15 % de 80', '= 12'], ['4)  aire du disque', 'r = 3 cm']];
  const ok = good ? [1, 1, 0, 1] : [0, 1, 0, 0];
  ex.forEach(([q, a], i) => { const y = 238 + i * 120; c.fillStyle = '#26306a'; c.font = 'italic 500 30px Lora'; c.fillText(q, 84, y); c.fillText(good || i === 1 ? a : ['x = 8', '', '= 15', '≈ 9'][i], 120, y + 44);
    c.strokeStyle = '#d42a2a'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath();
    if (ok[i]) { c.moveTo(470, y + 30); c.lineTo(490, y + 52); c.lineTo(530, y + 6); } else { c.moveTo(472, y + 6); c.lineTo(520, y + 52); c.moveTo(520, y + 6); c.lineTo(472, y + 52); } c.stroke(); });
  c.fillStyle = '#d42a2a'; c.font = 'italic 600 40px Lora'; c.textAlign = 'center'; c.fillText(good ? 'Beaux progrès, bravo !' : 'À revoir !', 300, 748);
  return (_cpS4[mark] = cv); }
function copyMarkS4(c, mark, k) { if (k <= 0) return; c.save(); c.fillStyle = '#d42a2a'; c.textBaseline = 'middle'; c.textAlign = 'center'; c.globalAlpha *= clamp(k * 3);
  if (mark === '13') { c.font = '700 92px Lora'; c.fillText('13', 452, 96); } else { c.font = '700 104px Lora'; c.fillText('6', 462, 96); }
  c.font = '600 40px Lora'; c.fillText('/20', 540, 122); c.restore();
  c.save(); c.strokeStyle = '#d42a2a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); const a0 = -2.6; // the circle drawn in red ink, a little overshoot
  for (let i = 0; i <= 40; i++) { const u = i / 40 * clamp(k), a = a0 + u * 6.283 * 1.08, rr = 1 + 0.06 * u; const px = 490 + Math.cos(a) * 104 * rr, py = 102 + Math.sin(a) * 66 * rr; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); c.restore(); }
// o: mark ('6' | '13'), circle (0..1 red circle drawn), fold (0 flat .. 1 folded in four), crease (fold lines on a flat sheet), rot
function copyS4(c, x, y, s, o = {}) { const mark = o.mark || '6', f = clamp(o.fold || 0), u = ease(clamp(f * 2)), v = ease(clamp(f * 2 - 1)), face = copyFaceS4(mark);
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.translate(lerp(150, 0, v), lerp(205, 0, u)); // crease point at (-150, -205): the final quarter is centred
  c.translate(-450, -615); // sheet origin
  const paper = '#f1eee4', shadow = (x0, y0, w, h) => { c.fillStyle = 'rgba(20,10,6,0.22)'; c.fillRect(x0 + 10, y0 + 12, w, h); };
  const faceHalf = (sy, h, flip) => { c.drawImage(face, 0, sy, 600, h, 0, sy, 600, h); if (sy === 0) { c.save(); copyMarkS4(c, mark, o.circle === undefined ? 1 : o.circle); c.restore(); } };
  if (u <= 0) { shadow(0, 0, 600, 820); c.drawImage(face, 0, 0); copyMarkS4(c, mark, o.circle === undefined ? 1 : o.circle);
    if (o.crease) { c.strokeStyle = `rgba(120,110,90,${0.35 * o.crease})`; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 410); c.lineTo(600, 410); c.moveTo(300, 0); c.lineTo(300, 820); c.stroke();
      c.fillStyle = `rgba(0,0,0,${0.05 * o.crease})`; c.fillRect(0, 410, 600, 30); c.fillRect(300, 0, 26, 820); } }
  else if (v <= 0) { // phase A: the top half folds down over the bottom half
    shadow(0, 410, 600, 410); c.drawImage(face, 0, 410, 600, 410, 0, 410, 600, 410);
    const cy = Math.cos(Math.PI * u); c.save(); c.translate(0, 410);
    if (cy > 0) { c.scale(1, cy); c.translate(0, -410); c.drawImage(face, 0, 0, 600, 410, 0, 0, 600, 410); copyMarkS4(c, mark, 1); c.fillStyle = `rgba(0,0,0,${0.25 * (1 - cy)})`; c.fillRect(0, 0, 600, 410); }
    else { c.scale(1, -cy); c.fillStyle = paper; c.fillRect(0, 0, 600, 410); c.fillStyle = `rgba(0,0,0,${0.18 * (1 + cy)})`; c.fillRect(0, 0, 600, 410); }
    c.restore(); }
  else { // phase B: the left half folds over the right half (all we see is the back of the paper)
    c.translate(0, 410); shadow(300, 0, 300, 410); c.fillStyle = paper; c.fillRect(300, 0, 300, 410);
    c.strokeStyle = 'rgba(200,40,40,0.18)'; c.lineWidth = 6; c.beginPath(); c.ellipse(490, 410 - 102, 100, 64, 0, 0, 6.283); c.stroke(); // the red ink shows through the paper
    const cx = Math.cos(Math.PI * v); c.save(); c.translate(300, 0);
    if (cx > 0) { c.scale(cx, 1); c.fillStyle = mix(paper, '#000000', 0.04); c.fillRect(-300, 0, 300, 410); }
    else { c.scale(-cx, 1); c.fillStyle = mix(paper, '#000000', 0.06 * (1 + cx)); c.fillRect(0, 0, 300, 410); c.strokeStyle = 'rgba(120,110,90,0.3)'; c.lineWidth = 3; c.strokeRect(0, 0, 300, 410); }
    c.restore(); c.strokeStyle = 'rgba(120,110,90,0.45)'; c.lineWidth = 5; c.beginPath(); c.moveTo(300, 0); c.lineTo(600, 0); c.stroke(); if (v >= 1) { c.fillStyle = 'rgba(90,80,60,0.12)'; c.fillRect(300, 0, 300, 18); c.fillRect(300, 0, 14, 410); } }
  c.restore(); }

// a hand pinching something at (x, y), the sleeve going away along `ang` (radians, direction from the fingers to the elbow)
function handPinchS4(c, x, y, s, ang, sleeve, skin = ADAM4.skin, trim = ADAM4.trim) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  c.fillStyle = 'rgba(20,10,6,0.2)'; c.beginPath(); c.moveTo(30, 40); c.lineTo(900, 120); c.lineTo(900, 300); c.lineTo(60, 90); c.closePath(); c.fill();
  const g = c.createLinearGradient(0, -80, 0, 80); g.addColorStop(0, mix(sleeve, '#ffffff', 0.15)); g.addColorStop(0.6, sleeve); g.addColorStop(1, mix(sleeve, '#000000', 0.35));
  c.fillStyle = mix(skin, '#000000', 0.05); c.beginPath(); c.ellipse(70, 0, 50, 40, 0, 0, 6.283); c.fill(); // wrist
  c.fillStyle = g; c.beginPath(); c.moveTo(110, -58); c.lineTo(900, -96); c.lineTo(900, 96); c.lineTo(110, 58); c.closePath(); c.fill(); // sleeve
  c.fillStyle = mix(sleeve, '#000000', 0.3); c.beginPath(); c.ellipse(112, 0, 18, 58, 0, 0, 6.283); c.fill(); c.strokeStyle = trim; c.lineWidth = 6; c.beginPath(); c.ellipse(124, 0, 16, 56, 0, -1.57, 1.57); c.stroke();
  const sk = skin, skD = mix(sk, '#000000', 0.25); c.fillStyle = sk; c.beginPath(); c.ellipse(36, 4, 58, 44, 0, 0, 6.283); c.fill(); // back of the hand
  c.fillStyle = skD; [[-8, -24], [-14, -2], [-10, 20]].forEach(([fx, fy]) => { c.beginPath(); c.ellipse(fx, fy, 26, 12, 0.1, 0, 6.283); c.fill(); }); // curled fingers
  c.fillStyle = sk; c.beginPath(); c.ellipse(-16, -34, 28, 13, -0.35, 0, 6.283); c.fill(); // thumb on top
  c.fillStyle = 'rgba(255,235,210,0.18)'; c.beginPath(); c.ellipse(40, -16, 32, 12, 0, 0, 6.283); c.fill(); c.restore(); }

// ---------- close-ups
// the test on the desk, seen from above (o: mark, circle, fold, crease, hands = 0..1 (two hands holding the lower corners), z cx cy, dim, post)
function deskTopS4(c) { c.fillStyle = '#8a6242'; c.fillRect(-400, -400, W + 800, H + 800); const R = rng(SEEDS4 + 1);
  for (let x = -400; x < W + 400; x += 210) { c.fillStyle = `rgba(${R() < 0.5 ? '255,230,200' : '40,20,10'},0.06)`; c.fillRect(x, -400, 210, H + 800); c.fillStyle = 'rgba(40,20,10,0.35)'; c.fillRect(x, -400, 3, H + 800); }
  c.strokeStyle = 'rgba(50,28,14,0.18)'; c.lineWidth = 2; for (let i = 0; i < 46; i++) { const x = -400 + R() * (W + 800), y0 = -400 + R() * (H + 800); c.beginPath(); c.moveTo(x, y0); c.bezierCurveTo(x + 8, y0 + 200, x - 8, y0 + 400, x + 4, y0 + 600); c.stroke(); } }
function copyCloseS4(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#2a1a10'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1140, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  deskTopS4(c);
  pencilS2(c, 120, 1700, 300, -0.5, '#d42a2a', 1.1); // the teacher's red pen is not here: a pencil and an eraser
  c.fillStyle = '#e88a9a'; c.save(); c.translate(900, 560); c.rotate(0.4); c.beginPath(); c.roundRect(-50, -26, 100, 52, 10); c.fill(); c.fillStyle = '#3a6ad8'; c.fillRect(-50, -26, 40, 52); c.restore();
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 300, 600, 900, '#ffd890', 0.18); c.restore();
  const cx = o.px === undefined ? 540 : o.px, cy = o.py === undefined ? 1060 : o.py;
  copyS4(c, cx, cy, o.s || 1.0, NXS({ rot: -0.04 }, o));
  if (o.hands) { const k = o.hands, f = clamp(o.fold || 0), hw = lerp(405, 202, ease(clamp(f * 2 - 1))) * (o.s || 1.0) / 1.35, hh = lerp(553, 276, ease(clamp(f * 2))) * (o.s || 1.0) / 1.35;
    handPinchS4(c, cx - hw + 26, cy + hh - 26 + (1 - k) * 600, 0.95, 2.2, ADAM4.robe); handPinchS4(c, cx + hw - 26, cy + hh - 26 + (1 - k) * 600, 0.95, 0.95, ADAM4.robe); }
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(14,10,30,${0.35 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.58, H * 0.25, W / 2, H * 0.58, H * 0.75); v.addColorStop(0, 'rgba(10,4,2,0)'); v.addColorStop(1, 'rgba(10,4,2,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// the open school bag, close (o: drop 0..1 = the folded test goes down into the bag, held by a hand; peek = the corner of the test still visible; red = its red glow)
function bagCloseS4(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#1a1416'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1150, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  // the floor (parquet) and the bottom of the sofa behind
  c.fillStyle = '#3f6f6a'; c.fillRect(-400, -400, W + 800, 900); c.fillStyle = mix('#3f6f6a', '#000000', 0.3); c.fillRect(-400, 460, W + 800, 60);
  const g = c.createLinearGradient(0, 520, 0, H + 400); g.addColorStop(0, '#7a5434'); g.addColorStop(1, '#5a3a22'); c.fillStyle = g; c.fillRect(-400, 520, W + 800, H);
  c.strokeStyle = 'rgba(40,22,10,0.35)'; c.lineWidth = 3; for (let x = -600; x < W + 600; x += 150) { c.beginPath(); c.moveTo(540 + (x - 540) * 0.6, 520); c.lineTo(540 + (x - 540) * 1.6, H + 400); c.stroke(); }
  const bx = 540, by = 1500; c.fillStyle = 'rgba(10,6,4,0.4)'; c.beginPath(); c.ellipse(bx, by + 30, 470, 60, 0, 0, 6.283); c.fill();
  // back panel + the dark inside + notebooks
  c.fillStyle = '#2e4a86'; c.beginPath(); c.roundRect(bx - 380, 620, 760, 900, 90); c.fill();
  c.fillStyle = '#121626'; c.beginPath(); c.ellipse(bx, 900, 330, 92, 0, 0, 6.283); c.fill();
  [['#e0b040', -220, 40], ['#c0503a', -120, 10], ['#3a9a6a', 20, 30], ['#ffffff', 150, 0], ['#8a5ac0', 240, 50]].forEach(([col, dx, dy]) => { c.fillStyle = col; c.beginPath(); c.roundRect(bx + dx - 40, 840 + dy, 80, 160, 6); c.fill(); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(bx + dx - 40, 840 + dy, 12, 160); });
  if (o.red) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, bx + 60, 930, 260, '#ff5a4a', 0.35 * o.red); c.restore(); }
  // the folded test (behind the front panel when it goes down)
  const dr = clamp(o.drop || 0), fy = lerp(560, 905, ease(dr)), fx = bx + 70;
  if (o.copy !== false) { c.save(); c.beginPath(); c.rect(-400, -400, W + 800, 1310 + (o.peek ? 0 : 0)); c.clip(); foldedS4(c, fx, fy, 3.0, -0.12, o.red || 0); c.restore(); }
  if (o.hand) handPinchS4(c, fx - 40, fy - 70, 1.1, -1.25, ADAM4.robe);
  // the front panel, its pocket and the open zip
  const fg = c.createLinearGradient(0, 900, 0, 1520); fg.addColorStop(0, '#3a5aa0'); fg.addColorStop(1, '#2a4078'); c.fillStyle = fg; c.beginPath(); c.moveTo(bx - 380, 900); c.quadraticCurveTo(bx, 980, bx + 380, 900); c.lineTo(bx + 380, 1430); c.quadraticCurveTo(bx + 380, 1520, bx + 290, 1520); c.lineTo(bx - 290, 1520); c.quadraticCurveTo(bx - 380, 1520, bx - 380, 1430); c.closePath(); c.fill();
  c.strokeStyle = '#1e2e5a'; c.lineWidth = 10; c.beginPath(); c.moveTo(bx - 380, 900); c.quadraticCurveTo(bx, 980, bx + 380, 900); c.stroke();
  c.strokeStyle = '#c8c0b0'; c.lineWidth = 4; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(bx - 370, 912); c.quadraticCurveTo(bx, 992, bx + 370, 912); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#d8d0c0'; c.beginPath(); c.roundRect(bx + 300, 900, 26, 60, 8); c.fill(); // zip puller
  c.fillStyle = '#2e4a86'; c.beginPath(); c.roundRect(bx - 260, 1150, 520, 290, 50); c.fill(); c.strokeStyle = '#f2c14e'; c.lineWidth = 8; c.beginPath(); c.moveTo(bx - 220, 1190); c.lineTo(bx + 220, 1190); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.08)'; c.beginPath(); c.ellipse(bx - 200, 1050, 120, 60, -0.3, 0, 6.283); c.fill();
  c.fillStyle = '#1e2e5a'; [bx - 300, bx + 300].forEach(x => { c.beginPath(); c.roundRect(x - 26, 560, 52, 120, 20); c.fill(); }); // straps
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(14,10,30,${0.35 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.58, H * 0.25, W / 2, H * 0.58, H * 0.75); v.addColorStop(0, 'rgba(10,4,2,0)'); v.addColorStop(1, 'rgba(10,4,2,0.62)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// the family group chat on the father's phone, close (o: type 0..1 = his message typed, n = replies shown (float: pop), z)
function chatS4(c, T, o = {}) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const z = o.z || 1; c.translate(540, 1200); c.scale(z, z); c.translate(-540, -1200);
  const bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#3a2a22'); bg.addColorStop(1, '#1a1214'); c.fillStyle = bg; c.fillRect(-200, -200, W + 400, H + 400);
  const R = rng(SEEDS4 + 7); for (let i = 0; i < 14; i++) { const x = R() * W, y = 300 + R() * 1600, r = 40 + R() * 90; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,${190 + R() * 50 | 0},120,0.22)`); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); } // bokeh of the lamps
  const px = 540, py = 1230, pw = 640, ph = 1180; c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.roundRect(px - pw / 2 + 16, py - ph / 2 + 20, pw, ph, 70); c.fill();
  c.fillStyle = '#16181e'; c.beginPath(); c.roundRect(px - pw / 2, py - ph / 2, pw, ph, 70); c.fill();
  const sx = px - pw / 2 + 22, sy = py - ph / 2 + 22, sw = pw - 44, sh = ph - 44; c.save(); c.beginPath(); c.roundRect(sx, sy, sw, sh, 52); c.clip();
  c.fillStyle = '#ece5dc'; c.fillRect(sx, sy, sw, sh);
  c.fillStyle = 'rgba(120,100,80,0.07)'; for (let y = sy; y < sy + sh; y += 60) for (let x = sx + ((y / 60) % 2) * 30; x < sx + sw; x += 60) { c.beginPath(); c.arc(x, y, 8, 0, 6.283); c.fill(); }
  c.fillStyle = '#2a6a58'; c.fillRect(sx, sy, sw, 150); c.fillStyle = '#e8e0d0'; c.beginPath(); c.arc(sx + 80, sy + 92, 40, 0, 6.283); c.fill();
  c.fillStyle = '#2a6a58'; c.font = '700 40px Lora'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('F', sx + 80, sy + 94);
  c.textAlign = 'left'; c.fillStyle = '#ffffff'; c.font = '700 38px Lora'; c.fillText('Famille', sx + 140, sy + 78); c.font = '500 24px Lora'; c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillText('Mamie, Tata Sonia, Tonton Karim…', sx + 140, sy + 116);
  heartS4(c, sx + 318, sy + 76, 13, '#ff7a8a');
  const bub = (x, y, w, h, mine, k) => { c.save(); const p = ease(clamp(k)); c.globalAlpha *= clamp(k * 2); c.translate(mine ? x + w : x, y + h); c.scale(0.6 + 0.4 * p, 0.6 + 0.4 * p); c.translate(mine ? -(x + w) : -x, -(y + h));
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.beginPath(); c.roundRect(x + 3, y + 5, w, h, 26); c.fill(); c.fillStyle = mine ? '#d4f5c0' : '#ffffff'; c.beginPath(); c.roundRect(x, y, w, h, 26); c.fill(); return () => c.restore(); };
  const ty = clamp(o.type === undefined ? 1 : o.type), msg = 'Adam a eu 16 en maths !', nT = Math.round(msg.length * ty);
  if (ty > 0) { const end = bub(sx + 76, sy + 200, 480, 150, true, ty * 4); c.fillStyle = '#1e2a20'; c.font = '700 40px Lora'; c.fillText(msg.slice(0, nT), sx + 100, sy + 252); c.font = 'italic 500 30px Lora'; c.fillStyle = '#2a4a2a'; c.globalAlpha *= clamp(ty * 3 - 2); c.fillText('Fier de toi, mon fils', sx + 100, sy + 308); end();
    c.font = '500 20px Lora'; c.fillStyle = '#6a8a6a'; c.fillText('20:41', sx + 480, sy + 336); }
  const msgs = [['Mamie', '#c04a7a', 'Machallah mon chéri !'], ['Tata Sonia', '#3a7ac0', 'Bravo Adam !!'], ['Tonton Karim', '#d07a2a', 'Le champion de la famille !']], n = o.n || 0;
  msgs.forEach(([who, col, txt], i) => { const k = clamp(n - i); if (k <= 0) return; const y = sy + 380 + i * 140, end = bub(sx + 26, y, 440, 120, false, k);
    c.fillStyle = col; c.font = '700 26px Lora'; c.fillText(who, sx + 52, y + 32); c.fillStyle = '#1e1e26'; c.font = '500 34px Lora'; c.fillText(txt, sx + 52, y + 80); end();
    if (k > 0.6) heartS4(c, sx + 456, y + 114, 14 * ease(clamp((k - 0.6) * 3)), '#ff5a6a'); });
  c.fillStyle = '#f6f2ec'; c.fillRect(sx, sy + sh - 120, sw, 120); c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(sx + 24, sy + sh - 96, sw - 140, 72, 36); c.fill(); c.fillStyle = '#2a6a58'; c.beginPath(); c.arc(sx + sw - 62, sy + sh - 60, 38, 0, 6.283); c.fill();
  c.restore(); c.fillStyle = '#16181e'; c.beginPath(); c.roundRect(px - 70, py - ph / 2 + 30, 140, 30, 15); c.fill(); // camera notch
  // the father's hand holding the phone (fingers on the left edge, thumb on the right)
  const sk = PAPA4.skin; [0, 1, 2].forEach(i => { const fy = py + 250 + i * 86; c.fillStyle = mix(sk, '#000000', 0.15); c.beginPath(); c.roundRect(px - pw / 2 - 40, fy - 30, 78, 58, 28); c.fill(); c.fillStyle = mix(sk, '#ffffff', 0.25); c.beginPath(); c.ellipse(px - pw / 2 + 22, fy, 12, 16, 0, 0, 6.283); c.fill(); c.strokeStyle = mix(sk, '#000000', 0.4); c.lineWidth = 3; c.beginPath(); c.moveTo(px - pw / 2 - 30, fy + 28); c.lineTo(px - pw / 2 + 30, fy + 28); c.stroke(); });
  c.fillStyle = sk; c.beginPath(); c.ellipse(px + pw / 2 + 4, py + 300, 40, 90, -0.3, 0, 6.283); c.fill();
  c.fillStyle = PAPA4.robe; c.beginPath(); c.moveTo(px - pw / 2 - 60, H + 100); c.lineTo(px - pw / 2 - 40, py + 470); c.quadraticCurveTo(px, py + 420, px + pw / 2 + 60, py + 380); c.lineTo(px + pw / 2 + 120, H + 100); c.closePath(); c.fill();
  c.fillStyle = sk; c.beginPath(); c.ellipse(px + 40, py + ph / 2 + 10, 300, 90, -0.08, Math.PI, 0); c.fill(); // the palm under the phone
  c.restore();
  const v = c.createRadialGradient(W / 2, H * 0.6, H * 0.3, W / 2, H * 0.6, H * 0.8); v.addColorStop(0, 'rgba(10,4,2,0)'); v.addColorStop(1, 'rgba(10,4,2,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }
function heartS4(c, x, y, r, col) { if (r <= 0) return; c.save(); c.fillStyle = col; c.beginPath(); c.moveTo(x, y + r * 0.9); c.bezierCurveTo(x - r * 1.6, y - r * 0.2, x - r * 0.7, y - r * 1.4, x, y - r * 0.5);
  c.bezierCurveTo(x + r * 0.7, y - r * 1.4, x + r * 1.6, y - r * 0.2, x, y + r * 0.9); c.fill(); c.restore(); }

// ---------- the fridge (against the back wall, right of the kitchen counter). n: 0 = drawings only, 1 = the « 6 » test, 2 = both tests; put = 0..1 the « 13 » slides into place
function fridgeS4(c, T, o = {}) { const { x0, x1, top, base } = FR4, w = x1 - x0;
  c.fillStyle = 'rgba(10,6,4,0.35)'; c.beginPath(); c.ellipse((x0 + x1) / 2, base + 4, w * 0.6, 16, 0, 0, 6.283); c.fill();
  c.fillStyle = '#b8bcc0'; c.beginPath(); c.moveTo(x0, top + 6); c.lineTo(x0 - 40, top - 4); c.lineTo(x0 - 40, WALLB + 2); c.lineTo(x0, base); c.closePath(); c.fill(); // side
  const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#e8eaec'); g.addColorStop(0.5, '#f4f5f6'); g.addColorStop(1, '#d8dbde'); c.fillStyle = g; c.beginPath(); c.roundRect(x0, top, w, base - top, 14); c.fill();
  c.strokeStyle = 'rgba(80,90,100,0.4)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x0 + 4, top + 250); c.lineTo(x1 - 4, top + 250); c.stroke();
  c.fillStyle = '#9aa0a8'; c.beginPath(); c.roundRect(x0 + 18, top + 150, 14, 80, 6); c.fill(); c.beginPath(); c.roundRect(x0 + 18, top + 290, 14, 170, 6); c.fill(); // handles
  c.fillStyle = '#2a2a2e'; c.fillRect(x0 + 14, base - 10, w - 28, 10);
  c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x1 - 30, top + 10, 8, base - top - 30);
  // a child's old drawing (a house and a sun), a calendar, magnets
  c.save(); c.translate(x0 + 200, top + 110); c.rotate(0.06); c.fillStyle = '#ffffff'; c.fillRect(-56, -70, 112, 140); c.fillStyle = '#7ac0e8'; c.fillRect(-50, -64, 100, 60); c.fillStyle = '#f2c14e'; c.beginPath(); c.arc(28, -44, 14, 0, 6.283); c.fill();
  c.fillStyle = '#d06a4a'; c.fillRect(-36, 0, 50, 40); c.beginPath(); c.moveTo(-44, 2); c.lineTo(-11, -26); c.lineTo(22, 2); c.fill(); c.fillStyle = '#5aa04a'; c.fillRect(-50, 40, 100, 20); c.restore();
  c.save(); c.translate(x0 + 80, top + 120); c.rotate(-0.05); c.fillStyle = '#fff8e8'; c.fillRect(-44, -60, 88, 120); c.fillStyle = '#c84a3a'; c.fillRect(-44, -60, 88, 24); c.fillStyle = 'rgba(60,40,30,0.35)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) c.fillRect(-36 + j * 20, -24 + i * 20, 12, 12); c.restore();
  const mag = (x, y, col) => { c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.arc(x + 2, y + 3, 11, 0, 6.283); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(x, y, 11, 0, 6.283); c.fill(); c.fillStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.arc(x - 3, y - 4, 4, 0, 6.283); c.fill(); };
  mag(x0 + 200, top + 46, '#3a8ad8'); mag(x0 + 80, top + 66, '#e8c040');
  // the two tests, side by side (the « 6 » still shows its folds)
  const n = o.n || 0; if (n >= 1) { copyS4(c, x0 + 76, top + 430, 0.2, { mark: '6', rot: -0.05, crease: 1 }); mag(x0 + 76, top + 352, '#d84a4a'); }
  if (n >= 2) { const p = ease(clamp(o.put === undefined ? 1 : o.put)); copyS4(c, x0 + 204 + (1 - p) * 30, top + 436 + (1 - p) * 60, 0.2, { mark: '13', rot: 0.04 }); if (p >= 1) mag(x0 + 204, top + 358, '#3aa86a'); }
}

// ---------- the main room, revisited (S01's room with a meida on the rug instead of the coffee table, and a fridge)
// o: z cx cy shake; sofra: { food, books, tea } | false; fridge: { n, put }; bag: { glow } | false; items(push); post; dim; tint; lamp
function homeS4(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx === undefined ? 560 : o.cx, o.cy || 1250, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  const top = 560, dim = o.dim || 0;
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#1a1416'; c.fillRect(0, 0, W, H); c.restore();
  c.fillStyle = '#d8ccb8'; c.fillRect(-1400, -800, 4200, top - 24 + 800); c.strokeStyle = 'rgba(60,40,20,0.12)'; c.lineWidth = 3; for (let x = -1400; x <= 2800; x += 220) { c.beginPath(); c.moveTo(x, top - 24); c.lineTo(VPX + (x - VPX) * 3, -900); c.stroke(); }
  wallS1(c, -1400, 1180, top, '#e6d6bc', SEEDS1); wallS1(c, 1180, 2800, top, '#dcd2c2', SEEDS1 + 1);
  doorS1(c, DOORX1, 250, 820, o.door || 0, '#2a2630', o.doorLight || 0);
  const fx = 545, fy = 1000; c.fillStyle = '#b8903a'; c.fillRect(fx - 120, fy - 56, 240, 112); c.fillStyle = '#1e4a3a'; c.fillRect(fx - 108, fy - 44, 216, 88); // the framed calligraphy, low above the sofa (the top of the frame stays clear for the texts)
  c.save(); c.direction = 'rtl'; textGlow(c, 'الحمد لله', fx, fy + 14, '700 50px Amiri', '#f0d080', 1, '#000', 4); c.restore();
  const ckx = -255, cky = 690; c.fillStyle = '#f4efe6'; c.beginPath(); c.arc(ckx, cky, 46, 0, 6.283); c.fill(); c.strokeStyle = '#5a4030'; c.lineWidth = 6; c.stroke(); // the clock, above the door
  c.strokeStyle = '#2a2020'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(ckx, cky); c.lineTo(ckx, cky - 32); c.moveTo(ckx, cky); c.lineTo(ckx + 26, cky + 12); c.stroke();
  const wx0 = 860, wx1 = 1090, wy0 = 800, wy1 = 1170; c.fillStyle = '#5a4430'; c.fillRect(wx0 - 14, wy0 - 14, wx1 - wx0 + 28, wy1 - wy0 + 28);
  c.save(); c.beginPath(); c.rect(wx0, wy0, wx1 - wx0, wy1 - wy0); c.clip(); const sg = c.createLinearGradient(0, wy0, 0, wy1); sg.addColorStop(0, '#0a1230'); sg.addColorStop(1, '#3a3458'); c.fillStyle = sg; c.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  stars(c, T, 30, SEEDS1 + 3, [wx0, wy0, wx1 - wx0, 160], 0.8); moon(c, wx1 - 50, wy0 + 60, 18, 1); skyline(c, wx0 - 40, wx1 + 40, wy1 + 10, 0.8, '#141a2e', SEEDS1 + 4, 0.8, T); c.restore();
  c.fillStyle = '#e8e0d2'; c.fillRect(wx0 + (wx1 - wx0) / 2 - 3, wy0, 6, wy1 - wy0); c.fillRect(wx0, wy0 + (wy1 - wy0) * 0.45, wx1 - wx0, 6);
  [[wx0 - 50, 1], [wx1 + 50, -1]].forEach(([cx, d]) => { c.fillStyle = '#a8443a'; c.beginPath(); c.moveTo(cx - 40, wy0 - 40); c.lineTo(cx + 40, wy0 - 40); c.quadraticCurveTo(cx + 20 * d, wy0 + 200, cx + 50 * d, wy1 + 90); c.lineTo(cx - 30 * d, wy1 + 90); c.quadraticCurveTo(cx - 40 * d, wy0 + 200, cx - 40, wy0 - 40); c.fill();
    c.strokeStyle = 'rgba(60,10,10,0.3)'; c.lineWidth = 4; for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(cx + k * 20, wy0 - 30); c.lineTo(cx + k * 24 + 10 * d, wy1 + 80); c.stroke(); } });
  c.fillStyle = '#4a3020'; c.fillRect(wx0 - 110, wy0 - 52, wx1 - wx0 + 220, 12);
  // kitchen
  c.fillStyle = '#f0ece6'; c.fillRect(CNT.x0, 900, CNT.x1 - CNT.x0, CNT.top - 900); c.strokeStyle = 'rgba(80,100,130,0.25)'; c.lineWidth = 2;
  for (let x = CNT.x0; x <= CNT.x1; x += 46) { c.beginPath(); c.moveTo(x, 900); c.lineTo(x, CNT.top); c.stroke(); } for (let y = 900; y <= CNT.top; y += 46) { c.beginPath(); c.moveTo(CNT.x0, y); c.lineTo(CNT.x1, y); c.stroke(); }
  c.fillStyle = 'rgba(40,90,140,0.25)'; for (let x = CNT.x0 + 23; x < CNT.x1; x += 92) for (let y = 923; y < CNT.top; y += 92) { c.beginPath(); c.moveTo(x, y - 10); c.lineTo(x + 10, y); c.lineTo(x, y + 10); c.lineTo(x - 10, y); c.fill(); }
  for (let x = CNT.x0; x < CNT.x1; x += 196) { c.fillStyle = '#8aa08a'; c.fillRect(x + 4, 640, 188, 250); c.strokeStyle = 'rgba(30,40,30,0.3)'; c.lineWidth = 3; c.strokeRect(x + 20, 660, 156, 210); c.fillStyle = '#d8c070'; c.fillRect(x + 160, 830, 6, 30); }
  c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(CNT.x0, 890, CNT.x1 - CNT.x0, 14);
  const sx = 1840; c.fillStyle = '#2a2a2e'; c.fillRect(sx - 110, CNT.top - 8, 220, 10); c.fillStyle = '#6a6a72'; c.beginPath(); c.roundRect(sx - 70, CNT.top - 100, 140, 92, 8); c.fill(); c.fillStyle = '#8a8a92'; c.fillRect(sx - 76, CNT.top - 106, 152, 14);
  c.fillStyle = '#2a2a2e'; c.fillRect(sx - 92, CNT.top - 80, 22, 8); c.fillRect(sx + 70, CNT.top - 80, 22, 8);
  c.fillStyle = '#b8c0c8'; c.fillRect(1380, CNT.top - 6, 200, 10); c.strokeStyle = '#a0a8b0'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(1480, CNT.top - 6); c.lineTo(1480, CNT.top - 90); c.quadraticCurveTo(1480, CNT.top - 120, 1520, CNT.top - 110); c.stroke();
  stackS1(c, 1660, CNT.top - 4, 0.8, 4);
  c.fillStyle = '#e8dcc4'; c.fillRect(CNT.x0 - 10, CNT.top - 4, CNT.x1 - CNT.x0 + 20, 26); c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(CNT.x0 - 10, CNT.top + 20, CNT.x1 - CNT.x0 + 20, 6);
  for (let x = CNT.x0; x < CNT.x1; x += 196) { c.fillStyle = '#7a9078'; c.fillRect(x + 4, CNT.top + 26, 188, WALLB - CNT.top - 30); c.strokeStyle = 'rgba(30,40,30,0.3)'; c.lineWidth = 3; c.strokeRect(x + 20, CNT.top + 50, 156, WALLB - CNT.top - 80); c.fillStyle = '#d8c070'; c.fillRect(x + 90, CNT.top + 40, 20, 6); }
  // a framed photo and a small shelf on the right wall (next to the fridge)
  c.fillStyle = '#5a3a24'; c.fillRect(2540, 860, 200, 150); c.fillStyle = '#c8b898'; c.fillRect(2556, 876, 168, 118); c.fillStyle = '#7a9ab8'; c.fillRect(2556, 876, 168, 60); c.fillStyle = '#6a8a4a'; c.beginPath(); c.moveTo(2556, 994); c.lineTo(2620, 930); c.lineTo(2680, 970); c.lineTo(2724, 940); c.lineTo(2724, 994); c.fill();
  c.strokeStyle = '#2a2020'; c.lineWidth = 3; c.beginPath(); c.moveTo(TABLEX, top - 24); c.lineTo(TABLEX, 860); c.stroke();
  c.fillStyle = '#c8a050'; c.beginPath(); c.moveTo(TABLEX - 70, 940); c.quadraticCurveTo(TABLEX, 840, TABLEX + 70, 940); c.closePath(); c.fill();
  c.fillStyle = '#4a3a2a'; c.fillRect(712, 1000, 10, WALLB - 990); c.fillStyle = '#efe0c0'; c.beginPath(); c.moveTo(680, 1000); c.lineTo(754, 1000); c.lineTo(738, 930); c.lineTo(696, 930); c.closePath(); c.fill();
  // the sofa
  const s0 = SOFA.x0, s1 = SOFA.x1, st = SOFA.seat; c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse((s0 + s1) / 2, WALLB + 30, (s1 - s0) * 0.55, 24, 0, 0, 6.283); c.fill();
  const sc = '#3f6f6a', sd = mix(sc, '#000000', 0.3), sl = mix(sc, '#ffffff', 0.15);
  c.fillStyle = sd; c.beginPath(); c.roundRect(s0 + 20, st - 200, s1 - s0 - 40, 210, 30); c.fill();
  c.fillStyle = sc; [0, 1, 2].forEach(i => { const w = (s1 - s0 - 80) / 3; c.beginPath(); c.roundRect(s0 + 40 + i * w + 4, st - 186, w - 8, 150, 22); c.fill(); });
  c.fillStyle = sl; c.beginPath(); c.roundRect(s0 + 20, st - 30, s1 - s0 - 40, 46, 14); c.fill();
  c.fillStyle = sc; c.beginPath(); c.roundRect(s0 + 20, st + 14, s1 - s0 - 40, 70, 10); c.fill();
  c.fillStyle = sd; [s0, s1 - 60].forEach(x => { c.beginPath(); c.roundRect(x, st - 110, 60, 200, 24); c.fill(); });
  c.fillStyle = '#2a1a10'; [s0 + 30, s1 - 30].forEach(x => c.fillRect(x - 8, st + 84, 16, WALLB + 18 - st - 84));
  c.fillStyle = '#e0b060'; c.beginPath(); c.roundRect(s0 + 70, st - 150, 110, 90, 24); c.fill(); c.fillStyle = '#c86a4a'; c.beginPath(); c.roundRect(s1 - 190, st - 146, 110, 86, 24); c.fill();
  floorS1(c, '#9a6e48');
  c.fillStyle = '#8a2e2a'; c.beginPath(); c.ellipse(380, 1660, 560, 96, 0, 0, 6.283); c.fill(); c.strokeStyle = '#e0b060'; c.lineWidth = 6; c.beginPath(); c.ellipse(380, 1660, 505, 82, 0, 0, 6.283); c.stroke(); c.strokeStyle = 'rgba(30,10,10,0.4)'; c.lineWidth = 3; c.beginPath(); c.ellipse(380, 1660, 410, 62, 0, 0, 6.283); c.stroke();
  const items = [];
  items.push({ y: FR4.base, fn: () => fridgeS4(c, T, o.fridge || {}) });
  items.push({ y: 1560, fn: () => { const tx = TABLEX, ty = 1380; c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(tx, 1562, 190, 18, 0, 0, 6.283); c.fill(); // dining table (a fruit bowl on it)
    c.fillStyle = '#5a3a24'; [tx - 140, tx + 140].forEach(x => c.fillRect(x - 8, ty, 16, 1560 - ty)); c.fillStyle = '#7a5232'; c.beginPath(); c.ellipse(tx, ty, 200, 34, 0, 0, 6.283); c.fill();
    c.fillStyle = '#f2ece0'; c.beginPath(); c.ellipse(tx, ty - 4, 180, 28, 0, 0, 6.283); c.fill();
    c.fillStyle = '#c89a5a'; c.beginPath(); c.ellipse(tx + 40, ty - 10, 60, 14, 0, 0, Math.PI); c.fill(); [['#e85a3a', 20], ['#f2c14e', 44], ['#7ab04a', 64]].forEach(([col, dx]) => { c.fillStyle = col; c.beginPath(); c.arc(tx + dx, ty - 22, 16, 0, 6.283); c.fill(); }); } });
  if (o.bag !== false) items.push({ y: BAG4.y, fn: () => { backpackS2(c, BAG4.x, BAG4.y, 0.62); if (o.bag && o.bag.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, BAG4.x, BAG4.y - 70, 120, '#ff5a4a', 0.3 * o.bag.glow); c.restore(); } } });
  if (o.sofra !== false) items.push({ y: SOF4.y, fn: () => sofraS4(c, T, o.sofra || { food: 1 }) });
  if (o.items) o.items((y, fn) => items.push({ y, fn }));
  items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 717, 970, 520, '#ffcf8a', 0.22 * (o.lamp === undefined ? 1 : o.lamp)); glow(c, TABLEX, 960, 620, '#ffd890', 0.18); glow(c, 2300, 900, 500, '#ffe0b0', 0.08); c.restore();
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (dim) { c.fillStyle = `rgba(20,24,50,${0.3 * dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,6,4,0)'); v.addColorStop(1, `rgba(10,6,4,${0.45 + 0.2 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
}
// the low round table on the rug: dinner (a tajine, bread, mint tea) or revision (books, a notebook, a pencil case)
function sofraS4(c, T, o = {}) { const { x, y } = SOF4, rx = 230, ry = 48, ty = y - 58;
  c.fillStyle = 'rgba(10,6,4,0.35)'; c.beginPath(); c.ellipse(x, y + 4, rx * 0.95, ry * 0.75, 0, 0, 6.283); c.fill();
  c.fillStyle = '#4a2e1a'; [-150, -50, 50, 150].forEach(dx => c.fillRect(x + dx - 9, ty + 10, 18, y - ty - 8));
  c.fillStyle = '#6a4228'; c.beginPath(); c.ellipse(x, ty + 16, rx, ry, 0, 0, Math.PI); c.fill(); c.fillRect(x - rx, ty, rx * 2, 16);
  const g = c.createLinearGradient(0, ty - ry, 0, ty + ry); g.addColorStop(0, '#9a6a42'); g.addColorStop(1, '#7a5232'); c.fillStyle = g; c.beginPath(); c.ellipse(x, ty, rx, ry, 0, 0, 6.283); c.fill();
  c.strokeStyle = '#c8a060'; c.lineWidth = 4; c.beginPath(); c.ellipse(x, ty, rx - 22, ry - 8, 0, 0, 6.283); c.stroke();
  if (o.food) { // tajine in the middle, bread, two plates, tea glasses
    c.fillStyle = '#e8d8b8'; [[-130, 6], [130, 8]].forEach(([dx, dy]) => { c.beginPath(); c.ellipse(x + dx, ty + dy, 52, 14, 0, 0, 6.283); c.fill(); c.fillStyle = '#f6efe0'; c.beginPath(); c.ellipse(x + dx, ty + dy - 2, 38, 9, 0, 0, 6.283); c.fill(); c.fillStyle = '#e8d8b8'; });
    c.fillStyle = '#a8482a'; c.beginPath(); c.ellipse(x, ty - 2, 74, 18, 0, 0, 6.283); c.fill(); const tg = c.createLinearGradient(x - 60, 0, x + 60, 0); tg.addColorStop(0, '#8a3a22'); tg.addColorStop(0.5, '#c8643a'); tg.addColorStop(1, '#7a3020'); c.fillStyle = tg;
    c.beginPath(); c.moveTo(x - 62, ty - 6); c.quadraticCurveTo(x - 20, ty - 40, x - 8, ty - 92); c.lineTo(x + 8, ty - 92); c.quadraticCurveTo(x + 20, ty - 40, x + 62, ty - 6); c.closePath(); c.fill(); c.fillStyle = '#e8b040'; c.beginPath(); c.arc(x, ty - 98, 9, 0, 6.283); c.fill();
    if (o.food > 0.5) for (let k = 0; k < 2; k++) { const ph = ((T + 100) * 0.4 + k / 2) % 1; c.strokeStyle = `rgba(255,255,255,${0.3 * Math.sin(ph * Math.PI)})`; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 10 + k * 20, ty - 110 - ph * 30); c.quadraticCurveTo(x + 10 + k * 20, ty - 140 - ph * 40, x - 10 + k * 20 + Math.sin(T + k) * 8, ty - 170 - ph * 50); c.stroke(); }
    c.fillStyle = '#d8a858'; c.beginPath(); c.ellipse(x + 64, ty + 26, 40, 14, 0.2, 0, 6.283); c.fill(); c.fillStyle = '#e8c070'; c.beginPath(); c.ellipse(x + 60, ty + 22, 30, 9, 0.2, 0, 6.283); c.fill(); // bread
    [[-70, 22], [96, -14]].forEach(([dx, dy]) => { c.fillStyle = 'rgba(200,140,60,0.75)'; c.fillRect(x + dx - 9, ty + dy - 30, 18, 28); c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 2; c.strokeRect(x + dx - 9, ty + dy - 32, 18, 30); c.fillStyle = '#5a9a4a'; c.fillRect(x + dx - 4, ty + dy - 38, 8, 8); }); }
  if (o.books) { // a maths book open, the exercise book, a pencil case, a ruler
    c.fillStyle = '#3a6aa8'; c.beginPath(); c.moveTo(x - 170, ty + 6); c.lineTo(x - 40, ty - 10); c.lineTo(x - 30, ty + 26); c.lineTo(x - 168, ty + 36); c.closePath(); c.fill();
    c.fillStyle = '#fbfaf3'; c.beginPath(); c.moveTo(x - 160, ty); c.lineTo(x - 104, ty - 8); c.lineTo(x - 98, ty + 22); c.lineTo(x - 158, ty + 28); c.closePath(); c.fill(); c.beginPath(); c.moveTo(x - 102, ty - 8); c.lineTo(x - 46, ty - 14); c.lineTo(x - 38, ty + 18); c.lineTo(x - 96, ty + 22); c.closePath(); c.fill();
    c.fillStyle = '#fbfaf3'; c.beginPath(); c.moveTo(x + 10, ty - 14); c.lineTo(x + 130, ty - 18); c.lineTo(x + 140, ty + 20); c.lineTo(x + 14, ty + 24); c.closePath(); c.fill(); c.strokeStyle = 'rgba(40,60,140,0.6)'; c.lineWidth = 2;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x + 24, ty - 6 + i * 8); c.lineTo(x + 24 + 60 + 30 * ((i * 7) % 3) / 2, ty - 7 + i * 8); c.stroke(); }
    c.fillStyle = '#c84a6a'; c.beginPath(); c.roundRect(x + 150, ty - 14, 60, 22, 8); c.fill(); c.fillStyle = '#e8c050'; c.fillRect(x - 30, ty + 30, 120, 7); }
}

// ---------- the people
function papaS4(c, T, o = {}) { const y = o.y, h = o.h || hS1(y) * 1.03, d = o.dir || 1;
  const b = NXS({ x: o.x, y, h, dir: d, t: T + 5, light: 1, wind: 0, ink: 0.8, hood: false, pose: o.pose || 'stand', walk: o.walk, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua });
  const draw = () => { fig(c, PAPA4, b); hairS4(c, b, { beard: 1, col: '#1e140e' });
    if (o.phone) { const [hx, hy] = handOf(b), s = h / 300; phoneS4(c, hx + d * 6 * s, hy - 26 * s, s * 0.55, d * (o.armUp > 0.6 ? 0.2 : -0.5), o.phoneGlow === undefined ? 1 : o.phoneGlow); }
    if (o.copy) { const [hx, hy] = o.pose === 'sit' ? [o.x + d * 44 * h / 300, y - 72 * h / 300] : handOf(b), s = h / 300; copyS4(c, hx + d * 30 * s, hy - 46 * s, s * 0.13, { mark: '6', crease: 1, rot: d * 0.25 }); } };
  if (o.lean) lean(c, o.x, y, o.lean * d, draw); else draw(); return b; }
function adamS4(c, T, o = {}) { const y = o.y, h = o.h || hS1(y) * 0.98, d = o.dir || 1;
  const b = NXS({ x: o.x, y, h, dir: d, t: T + 1, light: 1, wind: 0, ink: 0.8, hood: false, pose: o.pose || 'stand', walk: o.walk, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua, child: true });
  const draw = () => {
    if (o.bag) { const s = h / 300 * 0.82; c.save(); c.translate(o.x - d * 30 * s, y - 150 * s); c.scale(d, 1); c.fillStyle = '#24386a'; c.beginPath(); c.roundRect(-34 * s, -62 * s, 50 * s, 92 * s, 14 * s); c.fill();
      c.fillStyle = '#3a5aa0'; c.beginPath(); c.roundRect(-40 * s, -58 * s, 46 * s, 86 * s, 14 * s); c.fill(); c.fillStyle = '#f2c14e'; c.fillRect(-36 * s, -10 * s, 36 * s, 4 * s); c.restore(); } // the school bag on his back
    fig(c, ADAM4, b); hairS4(c, b);
    if (o.folded) { const [hx, hy] = kidHand4(b), s = h / 300 * 0.82; foldedS4(c, hx + d * 8 * s, hy - 14 * s, s * 0.45, d * 0.2, 0); } };
  if (o.lean) lean(c, o.x, y, o.lean * d, draw); else draw(); return b; }
// the father holds his son close (both standing)
function hugS4(c, T, x, y, k = 1, o = {}) { const hp = hS1(y) * 1.03, px = x + 40, ax = px - lerp(250, 118, k);
  papaS4(c, T, { x: px, y, h: hp, dir: -1, reach: 0.62 * k, lean: 0.15 * k });
  adamS4(c, T, { x: ax, y: y + 8, dir: 1, reach: 0.55 * k, lean: 0.08 * k });
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, (ax + px) / 2, y - hp * 0.6, hp * 0.9, '#ffd8a0', 0.25 * o.glow); c.restore(); } }
// a deeper shade under the top texts (the wall of the room is light): keeps every line readable over the decor
function topShadeS4(c, a = 1) { if (a <= 0) return; a = Math.min(1, a); const g = c.createLinearGradient(0, 0, 0, 660); g.addColorStop(0, `rgba(10,6,4,${0.78 * a})`); g.addColorStop(0.62, `rgba(10,6,4,${0.5 * a})`); g.addColorStop(1, 'rgba(10,6,4,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 660); }
function quoteS4(c, l1, l2, a, y, s1, s2, k2) { if (a <= 0) return; topShadeS4(c, a); bigWord(c, l1, y, a, s1); if (l2 && k2 > 0) bigWord(c, l2, y + 104, a * k2, s2 * (0.88 + 0.12 * k2), '#f6c453'); }
