
// =====================================================================================================================
// ---------- série « Mises en situation », épisode 2 : la colère — « Tu as tout gâché ! » (Al-Imran 134 ; Bukhari 6114, Muslim 2609)
// A big sister (Inès, 13: teal dress, dark navy hijab — never a light veil) and her little brother (Rayan, 6: mustard hoodie, short hair —
// never white). Everybody is faceless. No prophet is shown; the Prophet ﷺ is only named. Invented story (said on screen), lesson from the Qur'an.
// Central set: the living room of S01 (homeS2 = homeS1 without the coffee table, the rug cleared for the drawing), revisited all along.
// Promise / recurring motif: the drawing on the rug (a mosque under a blue sky) — the orange juice stain — which becomes a setting sun.
const SEEDS2 = 5200;
const INES = { robe: '#2f7a72', wrap: '#23304c', inner: '#e4d8c2', trim: '#e8b04a', band: '#e8b04a', skin: '#b07a58', child: true, covered: true, agal: false };
const RAYAN = { robe: '#d8962a', wrap: '#7a5218', inner: '#b8c8d8', trim: '#b8482e', band: '#b8482e', skin: '#b07a58', child: true, agal: false };
const SHEETS2 = { x: 500, y: 1690, w: 330 }; // the drawing lying on the rug (world centre, width)
const INESK = { x: 310, y: 1640 }, RAYT = { x: 800, y: 1705 }; // Inès kneeling at the drawing; where Rayan trips (rug edge)
const GLX2 = 400, GLY2 = 1752; // where the glass ends up on the rug
const AW2 = 900, AH2 = 640, SUN2 = { x: 640, y: 200, r: 84 }; // the artwork in its own coordinates; the stain / sun

function seriesTagS2(c, a) { textGlow(c, 'MISES EN SITUATION  ·  ÉPISODE 2', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }

// ---------- the people
function inesS2(c, T, o = {}) { const y = o.y, h = o.h || hS1(y) * 1.04; const b = NXS({ x: o.x, y, h, dir: o.dir || 1, t: T + 1, light: 1, wind: 0, ink: 0.8, pose: o.pose || 'stand', walk: o.walk, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua });
  if (o.lean) lean(c, o.x, y, o.lean * (o.dir || 1), () => fig(c, INES, b)); else fig(c, INES, b); return b; }
function rayanS2(c, T, o = {}) { const y = o.y, h = o.h || hS1(y) * 0.8; const b = NXS({ x: o.x, y, h, dir: o.dir || 1, t: T + 2, light: 1, wind: 0, ink: 0.8, hood: false, pose: o.pose || 'stand', walk: o.walk, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua });
  const draw = () => { fig(c, RAYAN, b); hairS1(c, b); if (o.glass) { const [hx, hy] = handOf(b); glassS2(c, hx + (o.dir || 1) * 4 * h / 300, hy - 14 * h / 300, h / 300 * 0.62, { tilt: o.glassTilt || 0 }); } };
  if (o.lean) lean(c, o.x, y, o.lean * (o.dir || 1), draw); else draw(); return b; }
const rotP = (px, py, ox, oy, a) => [ox + (px - ox) * Math.cos(a) - (py - oy) * Math.sin(a), oy + (px - ox) * Math.sin(a) + (py - oy) * Math.cos(a)];
function rayanHand(o) { const h = o.h || hS1(o.y) * 0.8, b = { x: o.x, y: o.y, h, dir: o.dir || 1, reach: o.reach || 0 }; const [hx, hy] = handOf(b);
  return rotP(hx + (o.dir || 1) * 4 * h / 300, hy - 14 * h / 300, o.x, o.y, (o.lean || 0) * (o.dir || 1)); }
// the big sister kneels and her little brother hugs her (k 0..1 = comes into her arms)
function hugS2(c, T, x, y, k = 1, o = {}) { const ix = x + 40, rx = ix - lerp(250, 140, k);
  inesS2(c, T, { x: ix, y, dir: -1, pose: 'kneel', lean: 0.1 * k });
  rayanS2(c, T, { x: rx, y: y + 10, dir: 1, reach: 0.65 * k, lean: 0.12 * k });
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, (ix + rx) / 2, y - 260, 420, '#ffd8a0', 0.25 * o.glow); c.restore(); } }

// ---------- objects
function glassS2(c, x, y, s, o = {}) { const fill = o.fill === undefined ? 1 : o.fill; c.save(); c.translate(x, y); c.rotate(o.tilt || 0); c.scale(s, s); // a tumbler of orange juice, y = bottom
  if (fill > 0) { const top = -10 - 66 * fill; c.fillStyle = 'rgba(240,140,30,0.9)'; c.beginPath(); c.moveTo(-22, -6); c.lineTo(22, -6); c.lineTo(24 + 2 * fill, top); c.lineTo(-24 - 2 * fill, top); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,200,110,0.8)'; c.beginPath(); c.ellipse(0, top, 25, 5, 0, 0, 6.283); c.fill(); }
  c.fillStyle = 'rgba(220,240,255,0.22)'; c.beginPath(); c.moveTo(-24, 0); c.lineTo(24, 0); c.lineTo(30, -84); c.lineTo(-30, -84); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(240,250,255,0.75)'; c.lineWidth = 3; c.stroke(); c.beginPath(); c.ellipse(0, -84, 30, 6, 0, 0, 6.283); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(-20, -76, 5, 60); c.restore(); }
function pencilS2(c, x, y, len, ang, col, s = 1) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); // tip at (0,0), body along +x
  c.fillStyle = 'rgba(20,8,4,0.25)'; c.fillRect(30, 4, len - 26, 8);
  c.fillStyle = '#e8c89a'; c.beginPath(); c.moveTo(0, 0); c.lineTo(32, -9); c.lineTo(32, 9); c.closePath(); c.fill(); // sharpened wood
  c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.lineTo(11, -3); c.lineTo(11, 3); c.closePath(); c.fill(); // lead
  c.fillStyle = col; c.fillRect(32, -9, len - 32, 18); c.fillStyle = mix(col, '#ffffff', 0.3); c.fillRect(32, -9, len - 32, 5); c.fillStyle = mix(col, '#000000', 0.25); c.fillRect(32, 4, len - 32, 5);
  c.fillStyle = '#c8c0b0'; c.fillRect(len - 4, -9, 14, 18); c.fillStyle = '#e89aa0'; c.beginPath(); c.roundRect(len + 8, -9, 16, 18, 5); c.fill(); c.restore(); }
function backpackS2(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(0, 2, 80, 12, 0, 0, 6.283); c.fill(); // school bag leaning on the sofa
  c.fillStyle = '#3a5aa0'; c.beginPath(); c.roundRect(-62, -170, 124, 172, 30); c.fill(); c.fillStyle = '#2e4a86'; c.beginPath(); c.roundRect(-48, -86, 96, 80, 16); c.fill();
  c.strokeStyle = '#f2c14e'; c.lineWidth = 4; c.beginPath(); c.moveTo(-40, -70); c.lineTo(40, -70); c.stroke(); c.strokeStyle = '#24386a'; c.lineWidth = 10; c.beginPath(); c.arc(0, -170, 30, Math.PI, 0); c.stroke(); c.restore(); }

// ---------- the drawing (in its own coordinates 0..AW2 x 0..AH2). o: sky (0..1 coloured), stain (0..1), sun (0..1 rays drawn), glowS (sun lights up), dusk (sunset sky), T
function blobS2(c, x, y, r, k, seed) { const R = rng(seed); c.beginPath(); for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.283, w = 0.82 + 0.3 * Math.sin(a * 3 + seed) * 0.5 + 0.18 * Math.sin(a * 5 + 1.3); const rr = r * k * w; i ? c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.92) : c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.92); } c.closePath(); }
function drawingS2(c, o = {}) { const T = (o.T || 0) + 100, sky = o.sky === undefined ? 1 : o.sky, dusk = clamp(o.dusk || 0);
  c.save(); c.fillStyle = 'rgba(20,8,4,0.35)'; c.fillRect(10, 14, AW2, AH2); c.fillStyle = '#faf6ec'; c.fillRect(0, 0, AW2, AH2); // paper + shadow
  const hz = AH2 * 0.7;
  // the sky: blue pencil hatching (coloured left to right up to `sky`), warming into a sunset with `dusk`
  c.save(); c.beginPath(); c.rect(18, 18, (AW2 - 36) * sky, hz - 18); c.clip();
  const g = c.createLinearGradient(0, 18, 0, hz); g.addColorStop(0, mix('#4a86d8', '#5a5ab8', dusk)); g.addColorStop(0.6, mix('#7ab0e8', '#e89a6a', dusk)); g.addColorStop(1, mix('#a8d0f0', '#f6c46a', dusk)); c.fillStyle = g; c.globalAlpha = 0.85; c.fillRect(18, 18, AW2 - 36, hz - 18);
  c.globalAlpha = 1; c.strokeStyle = 'rgba(255,255,255,0.22)'; c.lineWidth = 3; for (let x = -AH2; x < AW2; x += 11) { c.beginPath(); c.moveTo(x, hz); c.lineTo(x + hz, 0); c.stroke(); } c.restore();
  // clouds (white pencil)
  c.fillStyle = 'rgba(255,255,255,0.75)'; [[180, 120, 1], [380, 210, 0.8]].forEach(([x, y, s]) => { if (x < (AW2 - 36) * sky + 40) { c.beginPath(); c.ellipse(x, y, 70 * s, 22 * s, 0, 0, 6.283); c.ellipse(x - 34 * s, y - 14 * s, 36 * s, 22 * s, 0, 0, 6.283); c.ellipse(x + 26 * s, y - 18 * s, 40 * s, 26 * s, 0, 0, 6.283); c.fill(); } });
  // the ground: green hatching
  c.fillStyle = '#7ab85a'; c.fillRect(18, hz, AW2 - 36, AH2 - hz - 18); c.strokeStyle = 'rgba(40,90,30,0.4)'; c.lineWidth = 3; for (let x = 18; x < AW2 - 18; x += 12) { c.beginPath(); c.moveTo(x, hz + 6); c.lineTo(x + 8, AH2 - 22); c.stroke(); }
  // the mosque: walls, dome with a crescent, arched door and windows, a minaret
  const mx = 330, wl = hz + 20; c.fillStyle = '#f0d9a0'; c.fillRect(mx - 150, wl - 150, 300, 150); c.strokeStyle = '#6a4a2a'; c.lineWidth = 4; c.strokeRect(mx - 150, wl - 150, 300, 150);
  c.fillStyle = '#3aa8a0'; c.beginPath(); c.moveTo(mx - 110, wl - 150); c.bezierCurveTo(mx - 120, wl - 270, mx + 120, wl - 270, mx + 110, wl - 150); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 6; c.beginPath(); c.arc(mx - 30, wl - 200, 46, 3.6, 4.6); c.stroke();
  c.strokeStyle = '#d8a030'; c.lineWidth = 5; c.beginPath(); c.moveTo(mx, wl - 238); c.lineTo(mx, wl - 270); c.stroke(); c.fillStyle = '#e8b030'; c.beginPath(); c.arc(mx + 2, wl - 286, 15, 0, 6.283); c.fill(); c.fillStyle = '#faf6ec'; c.beginPath(); c.arc(mx + 9, wl - 289, 13, 0, 6.283); c.fill();
  c.fillStyle = '#7a4a2a'; c.beginPath(); c.moveTo(mx - 34, wl); c.lineTo(mx - 34, wl - 70); c.quadraticCurveTo(mx, wl - 118, mx + 34, wl - 70); c.lineTo(mx + 34, wl); c.closePath(); c.fill();
  [-100, 100].forEach(dx => { c.fillStyle = '#4a6aa0'; c.beginPath(); c.moveTo(mx + dx - 18, wl - 40); c.lineTo(mx + dx - 18, wl - 90); c.quadraticCurveTo(mx + dx, wl - 118, mx + dx + 18, wl - 90); c.lineTo(mx + dx + 18, wl - 40); c.closePath(); c.fill(); });
  const nx = mx - 205; c.fillStyle = '#f0d9a0'; c.fillRect(nx - 22, wl - 330, 44, 330); c.strokeStyle = '#6a4a2a'; c.lineWidth = 4; c.strokeRect(nx - 22, wl - 330, 44, 330);
  c.fillStyle = '#d8b870'; c.fillRect(nx - 32, wl - 240, 64, 14); c.fillRect(nx - 32, wl - 120, 64, 14); c.fillStyle = '#3aa8a0'; c.beginPath(); c.moveTo(nx - 26, wl - 330); c.quadraticCurveTo(nx, wl - 400, nx + 26, wl - 330); c.closePath(); c.fill(); c.stroke();
  // a palm tree, flowers, the signature
  c.strokeStyle = '#8a5a2a'; c.lineWidth = 12; c.beginPath(); c.moveTo(818, wl + 10); c.quadraticCurveTo(802, wl - 60, 815, wl - 120); c.stroke();
  c.strokeStyle = '#3a8a3a'; c.lineWidth = 10; c.lineCap = 'round'; [-2.6, -2.1, -1.5, -0.9, -0.4].forEach(a => { c.beginPath(); c.moveTo(815, wl - 120); c.quadraticCurveTo(815 + Math.cos(a) * 45, wl - 120 + Math.sin(a) * 55 - 20, 815 + Math.cos(a) * 72, wl - 120 + Math.sin(a) * 36 + 28); c.stroke(); });
  ['#e05a6a', '#f2c14e', '#b06ae0', '#e05a6a'].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.arc(540 + i * 60, hz + 70 + (i % 2) * 40, 12, 0, 6.283); c.fill(); });
  c.fillStyle = '#3a3a6a'; c.font = 'italic 600 38px Lora'; c.textAlign = 'right'; c.fillText('Inès', AW2 - 40, AH2 - 40);
  // the stain: orange juice soaking the paper (darker rim where it dries, wet shine, a few splashes)
  const st = clamp(o.stain || 0);
  if (st > 0) { c.save(); c.fillStyle = 'rgba(160,140,110,0.25)'; blobS2(c, SUN2.x + 6, SUN2.y + 8, SUN2.r * 1.25, st, 3); c.fill(); // wet paper
    c.fillStyle = 'rgba(238,132,24,0.82)'; blobS2(c, SUN2.x, SUN2.y, SUN2.r, st, 7); c.fill(); c.strokeStyle = 'rgba(200,90,10,0.85)'; c.lineWidth = 6; c.stroke();
    c.fillStyle = 'rgba(255,220,150,0.35)'; c.beginPath(); c.ellipse(SUN2.x - SUN2.r * 0.35 * st, SUN2.y - SUN2.r * 0.35 * st, SUN2.r * 0.32 * st, SUN2.r * 0.14 * st, -0.5, 0, 6.283); c.fill();
    const R = rng(SEEDS2 + 9); c.fillStyle = 'rgba(238,132,24,0.8)'; for (let i = 0; i < 9; i++) { const a = R() * 6.283, d = SUN2.r * (1.25 + R() * 0.9) * st, r = 5 + R() * 11; c.beginPath(); c.arc(SUN2.x + Math.cos(a) * d, SUN2.y + Math.sin(a) * d * 0.8, r * st, 0, 6.283); c.fill(); }
    c.restore(); }
  // the sun: a yellow outline then rays traced one by one around the stain, then it lights up; two birds
  const sn = clamp(o.sun || 0), gl = clamp(o.glowS || 0);
  if (sn > 0) { c.save(); c.lineCap = 'round'; c.strokeStyle = '#f6c432'; c.lineWidth = 12; c.beginPath(); c.arc(SUN2.x, SUN2.y, SUN2.r * 1.08, -1.57, -1.57 + 6.283 * seg(sn, 0, 0.25)); c.stroke();
    for (let i = 0; i < 14; i++) { const k = seg(sn, 0.25 + i * 0.05, 0.31 + i * 0.05); if (k <= 0) continue; const a = -1.57 + i / 14 * 6.283, r0 = SUN2.r * 1.3, r1 = r0 + (i % 2 ? 50 : 75) * k;
      c.strokeStyle = i % 2 ? '#f6b82a' : '#f6d042'; c.lineWidth = i % 2 ? 9 : 12; c.beginPath(); c.moveTo(SUN2.x + Math.cos(a) * r0, SUN2.y + Math.sin(a) * r0); c.lineTo(SUN2.x + Math.cos(a) * r1, SUN2.y + Math.sin(a) * r1); c.stroke(); } c.restore(); }
  if (gl > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, SUN2.x, SUN2.y, SUN2.r * 3.2, '#ffb84a', 0.32 * gl * (0.9 + 0.1 * Math.sin(T * 2))); c.restore();
    c.strokeStyle = `rgba(60,40,60,${0.8 * gl})`; c.lineWidth = 5; c.lineCap = 'round'; [[440, 110, 1], [500, 150, 0.8]].forEach(([x, y, s]) => { const f = Math.sin(T * 3 + x) * 6; c.beginPath(); c.moveTo(x - 22 * s, y - f); c.quadraticCurveTo(x - 10 * s, y - 12 * s, x, y); c.quadraticCurveTo(x + 10 * s, y - 12 * s, x + 22 * s, y - f); c.stroke(); }); }
  c.restore(); }
// the drawing lying flat on the floor (world centre x, y; width w), seen in perspective (squashed)
function sheetFloorS2(c, x, y, w, o = {}) { const k = w / AW2; c.save(); c.translate(x, y); c.transform(1, 0, -0.18, 0.3, 0, 0); c.scale(k, k); c.translate(-AW2 / 2, -AH2 / 2); drawingS2(c, o); c.restore();
  // pencils by the drawing
  c.save(); c.translate(x + w * 0.62, y + 10); c.transform(1, 0, 0, 0.45, 0, 0); ['#3a6ad8', '#f2c14e', '#e05a3a', '#3a9a4a'].forEach((col, i) => pencilS2(c, i * 8, i * 22, 150, -0.25 + i * 0.12, col, 0.42)); c.restore(); }

// ---------- the close-up: the drawing on the rug, seen from above. o: z cx cy; art options; glass (fallen glass + puddle); hand {x, y (pencil tip in screen space of the art), col, pencil, k}; dim; post
function rugTopS2(c) { c.fillStyle = '#7a2420'; c.fillRect(-600, -600, W + 1200, H + 1200);
  c.strokeStyle = '#d8a850'; c.lineWidth = 10; c.strokeRect(-140, -80, W + 280, H + 160); c.lineWidth = 3; c.strokeRect(-110, -50, W + 220, H + 100);
  c.fillStyle = 'rgba(232,184,96,0.35)'; for (let y = -40; y < H + 60; y += 90) for (let x = -60 + ((y / 90) % 2) * 45; x < W + 80; x += 90) { c.beginPath(); c.moveTo(x, y - 14); c.lineTo(x + 10, y); c.lineTo(x, y + 14); c.lineTo(x - 10, y); c.closePath(); c.fill(); }
  c.strokeStyle = 'rgba(30,8,6,0.3)'; c.lineWidth = 2; for (let y = -600; y < H + 600; y += 7) { c.beginPath(); c.moveTo(-600, y); c.lineTo(W + 600, y); c.stroke(); } }
function closeHandS2(c, x, y, col, pcol, s = 1, ang = 1.0) { // the drawing hand: pencil tip at (x, y), arm coming from the lower right
  const dx = Math.cos(ang), dy = Math.sin(ang), hx = x + dx * 120 * s, hy = y + dy * 120 * s, a2 = ang + 0.25, ex = hx + Math.cos(a2) * 900 * s, ey = hy + Math.sin(a2) * 900 * s;
  pencilS2(c, x, y, 230, ang, pcol, s);
  c.fillStyle = 'rgba(20,8,4,0.25)'; c.beginPath(); c.moveTo(hx + 50 * s, hy + 40 * s); c.lineTo(ex + 120 * s, ey + 90 * s); c.lineTo(ex + 260 * s, ey - 30 * s); c.lineTo(hx + 90 * s, hy - 10 * s); c.closePath(); c.fill(); // shadow
  const nx = -Math.sin(a2), ny = Math.cos(a2), w0 = 62 * s, w1 = 105 * s, sx = hx + Math.cos(a2) * 95 * s, sy = hy + Math.sin(a2) * 95 * s;
  const g = c.createLinearGradient(sx - nx * w0, sy - ny * w0, sx + nx * w0, sy + ny * w0); g.addColorStop(0, mix(col, '#ffffff', 0.15)); g.addColorStop(0.6, col); g.addColorStop(1, mix(col, '#000000', 0.35));
  c.fillStyle = mix(INES.skin, '#000000', 0.05); c.beginPath(); c.ellipse(hx + Math.cos(a2) * 40 * s, hy + Math.sin(a2) * 40 * s, 62 * s, 46 * s, a2, 0, 6.283); c.fill(); // wrist
  c.fillStyle = g; c.beginPath(); c.moveTo(sx - nx * w0, sy - ny * w0); c.lineTo(ex - nx * w1, ey - ny * w1); c.lineTo(ex + nx * w1, ey + ny * w1); c.lineTo(sx + nx * w0, sy + ny * w0); c.closePath(); c.fill(); // sleeve
  c.fillStyle = mix(col, '#000000', 0.25); c.beginPath(); c.ellipse(sx, sy, 22 * s, w0 * 1.02, a2, 0, 6.283); c.fill(); c.strokeStyle = INES.trim; c.lineWidth = 7 * s; c.beginPath(); c.ellipse(sx + Math.cos(a2) * 14 * s, sy + Math.sin(a2) * 14 * s, 20 * s, w0, a2, -1.57, 1.57); c.stroke();
  const sk = INES.skin, skD = mix(sk, '#000000', 0.25); c.fillStyle = sk; c.beginPath(); c.ellipse(hx, hy, 66 * s, 50 * s, ang + 0.2, 0, 6.283); c.fill(); // back of the hand
  c.fillStyle = skD; c.beginPath(); c.ellipse(hx - dx * 38 * s + ny * 8 * s, hy - dy * 38 * s - nx * 8 * s, 30 * s, 18 * s, ang, 0, 6.283); c.fill(); // fingers curled round the pencil
  c.fillStyle = sk; c.beginPath(); c.ellipse(hx - dx * 44 * s - ny * 22 * s, hy - dy * 44 * s + nx * 22 * s, 26 * s, 15 * s, ang - 0.3, 0, 6.283); c.fill(); // thumb
  c.strokeStyle = mix(sk, '#000000', 0.35); c.lineWidth = 2.5 * s; c.beginPath(); for (let i = -1; i <= 1; i++) { const bx = hx - dx * 20 * s + ny * i * 16 * s, by = hy - dy * 20 * s - nx * i * 16 * s; c.moveTo(bx, by); c.lineTo(bx - dx * 22 * s, by - dy * 22 * s); } c.stroke();
  c.fillStyle = 'rgba(255,235,210,0.18)'; c.beginPath(); c.ellipse(hx + ny * 18 * s, hy - nx * 18 * s, 34 * s, 14 * s, ang, 0, 6.283); c.fill(); }
// art → screen: the paper is centred at (540, 960) in the close-up world, rotated a little
const ART2 = { x: 540, y: 960, k: 1.0, rot: -0.035 };
const artPt = (ax, ay) => rotP(ART2.x + (ax - AW2 / 2) * ART2.k, ART2.y + (ay - AH2 / 2) * ART2.k, ART2.x, ART2.y, ART2.rot);
function sheetCloseS2(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#3a1210'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 960, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  rugTopS2(c);
  // pencils scattered on the rug, the pencil box
  [['#3a6ad8', 120, 1420, -0.4], ['#e05a3a', 260, 1500, 0.2], ['#3a9a4a', 820, 1450, -2.7], ['#b06ae0', 900, 520, 2.6], ['#2a2a2a', 160, 480, 0.5]].forEach(([col, x, y, a]) => pencilS2(c, x, y, 260, a, col, 1));
  c.save(); c.translate(780, 1560); c.rotate(0.12); c.fillStyle = 'rgba(10,4,2,0.35)'; c.fillRect(-150, -50, 320, 120); c.fillStyle = '#2a6a9a'; c.fillRect(-160, -60, 320, 120); c.fillStyle = '#f2c14e'; c.fillRect(-160, -60, 320, 22);
  ['#e05a3a', '#f2c14e', '#3a9a4a', '#3a6ad8', '#b06ae0', '#e89a3a', '#6a4a2a'].forEach((col, i) => { c.fillStyle = col; c.fillRect(-140 + i * 40, -96, 26, 44); c.fillStyle = '#e8c89a'; c.beginPath(); c.moveTo(-140 + i * 40, -96); c.lineTo(-127 + i * 40, -118); c.lineTo(-114 + i * 40, -96); c.fill(); }); c.restore();
  // the paper
  c.save(); c.translate(ART2.x, ART2.y); c.rotate(ART2.rot); c.scale(ART2.k, ART2.k); c.translate(-AW2 / 2, -AH2 / 2); drawingS2(c, NXS(o, { T })); c.restore();
  if (o.glass) { const p = o.glass; c.save(); c.fillStyle = 'rgba(238,132,24,0.75)'; c.beginPath(); c.ellipse(p.x - 40, p.y + 30, 90 * (p.k || 1), 40 * (p.k || 1), 0.3, 0, 6.283); c.fill(); c.restore(); // puddle on the rug
    c.save(); c.translate(p.x, p.y); c.rotate(p.a || -2.2); c.fillStyle = 'rgba(10,4,2,0.3)'; c.fillRect(-36, 6, 150, 60); glassS2(c, 0, 0, 1.6, { fill: 0.08 }); c.restore(); }
  if (o.hand) { const h = o.hand, [px, py] = artPt(h.x, h.y); closeHandS2(c, px, py, h.col || INES.robe, h.pencil || '#3a6ad8', h.s || 1, h.ang === undefined ? 1.0 : h.ang); }
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(14,10,30,${0.35 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.5, H * 0.25, W / 2, H * 0.5, H * 0.75); v.addColorStop(0, 'rgba(10,4,2,0)'); v.addColorStop(1, 'rgba(10,4,2,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); } }

// ---------- the juice: a stream of drops from the glass to the drawing (k 0..1 progress), splashes on landing
const arcPt = (x0, y0, x1, y1, u, hgt) => [lerp(x0, x1, u), lerp(y0, y1, u) - hgt * 4 * u * (1 - u)];
function juiceS2(c, x0, y0, x1, y1, hgt, u, yg, s = 1) { if (u <= 0.01) return; c.save(); const R = rng(SEEDS2 + 3); c.lineCap = 'round'; // the juice flying out of the glass (glass progress u on its arc), drops falling onto the drawing (ground yg)
  const fade = 1 - seg(u, 0.45, 0.75), tail = Math.max(0, u - 0.16), n = 14;
  if (fade > 0) for (let i = 0; i < n; i++) { const ua = lerp(tail, u, i / n), ub = lerp(tail, u, (i + 1) / n), [xa, ya] = arcPt(x0, y0, x1, y1, ua, hgt), [xb, yb] = arcPt(x0, y0, x1, y1, ub, hgt), w = (3 + 13 * (i / n)) * s * fade;
    c.strokeStyle = 'rgba(240,138,26,0.92)'; c.lineWidth = w; c.beginPath(); c.moveTo(xa, ya + 8 * s); c.lineTo(xb, yb + 8 * s); c.stroke(); }
  for (let i = 0; i < 16; i++) { const ui = 0.05 + i * 0.026; if (u < ui) continue; const f = (u - ui) * 2.4, [ax, ay] = arcPt(x0, y0, x1, y1, ui, hgt), lx = ax - 26 * s + (R() - 0.5) * 30 * s, r = (5 + R() * 6) * s;
    if (f < 1) { const x = lerp(ax, lx, f), y = ay + (yg - ay) * f * f; c.fillStyle = 'rgba(240,145,28,0.92)'; c.beginPath(); c.ellipse(x, y, r * 0.8, r * 1.3, 0, 0, 6.283); c.fill(); }
    else if (f < 1.35) { const k = (f - 1) / 0.35; c.strokeStyle = `rgba(240,150,30,${0.8 * (1 - k)})`; c.lineWidth = 3 * s; c.beginPath(); c.ellipse(lx, yg, 10 * s + 26 * s * k, 3 * s + 7 * s * k, 0, 0, 6.283); c.stroke(); } }
  c.restore(); }

// ---------- the living room of S01 with the rug cleared (no coffee table) for the drawing. Same options as homeS1 + sheet (art options or false), bag, pencils
function homeS2(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx === undefined ? 560 : o.cx, o.cy || 1250, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  const top = 560, dim = o.dim || 0;
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#1a1416'; c.fillRect(0, 0, W, H); c.restore();
  c.fillStyle = '#d8ccb8'; c.fillRect(-1400, -800, 4200, top - 24 + 800); c.strokeStyle = 'rgba(60,40,20,0.12)'; c.lineWidth = 3; for (let x = -1400; x <= 2800; x += 220) { c.beginPath(); c.moveTo(x, top - 24); c.lineTo(VPX + (x - VPX) * 3, -900); c.stroke(); }
  wallS1(c, -1400, 1180, top, '#e2d8c0', SEEDS2); wallS1(c, 1180, 2800, top, '#dcd2c2', SEEDS2 + 1);
  doorS1(c, DOORX1, 250, 820, o.door || 0, '#2a2630', o.doorLight || 0);
  // framed calligraphy (« Allah aime les bienfaisants »), a clock, a children's drawing pinned on the wall
  const fx = 340, fy = 820; c.fillStyle = '#b8903a'; c.fillRect(fx - 170, fy - 70, 340, 140); c.fillStyle = '#1e3a5a'; c.fillRect(fx - 156, fy - 56, 312, 112);
  c.save(); c.direction = 'rtl'; textGlow(c, 'الحمد لله', fx, fy + 18, '700 64px Amiri', '#f0d080', 1, '#000', 4); c.restore();
  c.fillStyle = '#f4efe6'; c.beginPath(); c.arc(770, 700, 46, 0, 6.283); c.fill(); c.strokeStyle = '#5a4030'; c.lineWidth = 6; c.stroke();
  c.strokeStyle = '#2a2020'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(770, 700); c.lineTo(770, 668); c.moveTo(770, 700); c.lineTo(796, 712); c.stroke();
  c.save(); c.translate(-90, 760); c.rotate(-0.04); c.fillStyle = '#faf6ec'; c.fillRect(-70, -50, 140, 100); c.fillStyle = '#8ac0e8'; c.fillRect(-60, -40, 120, 50); c.fillStyle = '#7ab85a'; c.fillRect(-60, 10, 120, 30);
  c.fillStyle = '#e8b030'; c.beginPath(); c.arc(30, -18, 12, 0, 6.283); c.fill(); c.fillStyle = '#c05a3a'; c.fillRect(-36, -10, 34, 30); c.fillStyle = '#d04040'; c.beginPath(); c.arc(0, -46, 5, 0, 6.283); c.fill(); c.restore();
  // window (night city) with curtains
  const wx0 = 860, wx1 = 1090, wy0 = 800, wy1 = 1170; c.fillStyle = '#5a4430'; c.fillRect(wx0 - 14, wy0 - 14, wx1 - wx0 + 28, wy1 - wy0 + 28);
  c.save(); c.beginPath(); c.rect(wx0, wy0, wx1 - wx0, wy1 - wy0); c.clip(); const sg = c.createLinearGradient(0, wy0, 0, wy1); sg.addColorStop(0, '#0a1230'); sg.addColorStop(1, '#3a3458'); c.fillStyle = sg; c.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  stars(c, T, 30, SEEDS2 + 3, [wx0, wy0, wx1 - wx0, 160], 0.8); moon(c, wx1 - 50, wy0 + 60, 18, 1); skyline(c, wx0 - 40, wx1 + 40, wy1 + 10, 0.8, '#141a2e', SEEDS2 + 4, 0.8, T); c.restore();
  c.fillStyle = '#e8e0d2'; c.fillRect(wx0 + (wx1 - wx0) / 2 - 3, wy0, 6, wy1 - wy0); c.fillRect(wx0, wy0 + (wy1 - wy0) * 0.45, wx1 - wx0, 6);
  [[wx0 - 50, 1], [wx1 + 50, -1]].forEach(([cx, d]) => { c.fillStyle = '#3a6a8a'; c.beginPath(); c.moveTo(cx - 40, wy0 - 40); c.lineTo(cx + 40, wy0 - 40); c.quadraticCurveTo(cx + 20 * d, wy0 + 200, cx + 50 * d, wy1 + 90); c.lineTo(cx - 30 * d, wy1 + 90); c.quadraticCurveTo(cx - 40 * d, wy0 + 200, cx - 40, wy0 - 40); c.fill();
    c.strokeStyle = 'rgba(10,30,50,0.3)'; c.lineWidth = 4; for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(cx + k * 20, wy0 - 30); c.lineTo(cx + k * 24 + 10 * d, wy1 + 80); c.stroke(); } });
  c.fillStyle = '#4a3020'; c.fillRect(wx0 - 110, wy0 - 52, wx1 - wx0 + 220, 12);
  // kitchen (as in S01)
  c.fillStyle = '#f0ece6'; c.fillRect(CNT.x0, 900, CNT.x1 - CNT.x0, CNT.top - 900); c.strokeStyle = 'rgba(80,100,130,0.25)'; c.lineWidth = 2;
  for (let x = CNT.x0; x <= CNT.x1; x += 46) { c.beginPath(); c.moveTo(x, 900); c.lineTo(x, CNT.top); c.stroke(); } for (let y = 900; y <= CNT.top; y += 46) { c.beginPath(); c.moveTo(CNT.x0, y); c.lineTo(CNT.x1, y); c.stroke(); }
  c.fillStyle = 'rgba(40,90,140,0.25)'; for (let x = CNT.x0 + 23; x < CNT.x1; x += 92) for (let y = 923; y < CNT.top; y += 92) { c.beginPath(); c.moveTo(x, y - 10); c.lineTo(x + 10, y); c.lineTo(x, y + 10); c.lineTo(x - 10, y); c.fill(); }
  for (let x = CNT.x0; x < CNT.x1; x += 196) { c.fillStyle = '#8aa08a'; c.fillRect(x + 4, 640, 188, 250); c.strokeStyle = 'rgba(30,40,30,0.3)'; c.lineWidth = 3; c.strokeRect(x + 20, 660, 156, 210); c.fillStyle = '#d8c070'; c.fillRect(x + 160, 830, 6, 30); }
  c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(CNT.x0, 890, CNT.x1 - CNT.x0, 14);
  const sx = 1840; c.fillStyle = '#2a2a2e'; c.fillRect(sx - 110, CNT.top - 8, 220, 10); c.fillStyle = '#6a6a72'; c.beginPath(); c.roundRect(sx - 70, CNT.top - 100, 140, 92, 8); c.fill(); c.fillStyle = '#8a8a92'; c.fillRect(sx - 76, CNT.top - 106, 152, 14);
  c.fillStyle = '#b8c0c8'; c.fillRect(1380, CNT.top - 6, 200, 10); c.strokeStyle = '#a0a8b0'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(1480, CNT.top - 6); c.lineTo(1480, CNT.top - 90); c.quadraticCurveTo(1480, CNT.top - 120, 1520, CNT.top - 110); c.stroke();
  // the juice bottle on the counter, a fruit bowl
  c.fillStyle = 'rgba(240,140,30,0.85)'; c.beginPath(); c.roundRect(1640, CNT.top - 120, 54, 116, 10); c.fill(); c.fillStyle = '#f6f0e0'; c.fillRect(1650, CNT.top - 150, 34, 32); c.fillStyle = '#3a8a3a'; c.fillRect(1648, CNT.top - 160, 38, 12);
  c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(1648, CNT.top - 110, 8, 90);
  c.fillStyle = '#c8a070'; c.beginPath(); c.ellipse(1300, CNT.top - 10, 70, 16, 0, 0, Math.PI); c.fill(); [['#f0a030', 1270], ['#e05a3a', 1305], ['#f0c040', 1335]].forEach(([col, x]) => { c.fillStyle = col; c.beginPath(); c.arc(x, CNT.top - 28, 22, 0, 6.283); c.fill(); });
  c.fillStyle = '#e8dcc4'; c.fillRect(CNT.x0 - 10, CNT.top - 4, CNT.x1 - CNT.x0 + 20, 26); c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(CNT.x0 - 10, CNT.top + 20, CNT.x1 - CNT.x0 + 20, 6);
  for (let x = CNT.x0; x < CNT.x1; x += 196) { c.fillStyle = '#7a9078'; c.fillRect(x + 4, CNT.top + 26, 188, WALLB - CNT.top - 30); c.strokeStyle = 'rgba(30,40,30,0.3)'; c.lineWidth = 3; c.strokeRect(x + 20, CNT.top + 50, 156, WALLB - CNT.top - 80); c.fillStyle = '#d8c070'; c.fillRect(x + 90, CNT.top + 40, 20, 6); }
  // pendant lamp over the table, floor lamp by the sofa
  c.strokeStyle = '#2a2020'; c.lineWidth = 3; c.beginPath(); c.moveTo(TABLEX, top - 24); c.lineTo(TABLEX, 860); c.stroke();
  c.fillStyle = '#c8a050'; c.beginPath(); c.moveTo(TABLEX - 70, 940); c.quadraticCurveTo(TABLEX, 840, TABLEX + 70, 940); c.closePath(); c.fill();
  c.fillStyle = '#4a3a2a'; c.fillRect(712, 1000, 10, WALLB - 990); c.fillStyle = '#efe0c0'; c.beginPath(); c.moveTo(680, 1000); c.lineTo(754, 1000); c.lineTo(738, 930); c.lineTo(696, 930); c.closePath(); c.fill();
  // the sofa (mustard this time, with cushions)
  const s0 = SOFA.x0, s1 = SOFA.x1, st = SOFA.seat; c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse((s0 + s1) / 2, WALLB + 30, (s1 - s0) * 0.55, 24, 0, 0, 6.283); c.fill();
  const sc = '#4a5a7a', sd = mix(sc, '#000000', 0.3), sl = mix(sc, '#ffffff', 0.15);
  c.fillStyle = sd; c.beginPath(); c.roundRect(s0 + 20, st - 200, s1 - s0 - 40, 210, 30); c.fill();
  c.fillStyle = sc; [0, 1, 2].forEach(i => { const w = (s1 - s0 - 80) / 3; c.beginPath(); c.roundRect(s0 + 40 + i * w + 4, st - 186, w - 8, 150, 22); c.fill(); });
  c.fillStyle = sl; c.beginPath(); c.roundRect(s0 + 20, st - 30, s1 - s0 - 40, 46, 14); c.fill(); c.fillStyle = sc; c.beginPath(); c.roundRect(s0 + 20, st + 14, s1 - s0 - 40, 70, 10); c.fill();
  c.fillStyle = sd; [s0, s1 - 60].forEach(x => { c.beginPath(); c.roundRect(x, st - 110, 60, 200, 24); c.fill(); });
  c.fillStyle = '#2a1a10'; [s0 + 30, s1 - 30].forEach(x => c.fillRect(x - 8, st + 84, 16, WALLB + 18 - st - 84));
  c.fillStyle = '#e0b060'; c.beginPath(); c.roundRect(s0 + 70, st - 150, 110, 90, 24); c.fill(); c.fillStyle = '#c86a4a'; c.beginPath(); c.roundRect(s1 - 190, st - 146, 110, 86, 24); c.fill();
  floorS1(c, '#9a6e48');
  // the rug (a little bigger), the school bag
  c.fillStyle = '#7a2420'; c.beginPath(); c.ellipse(380, 1660, 560, 100, 0, 0, 6.283); c.fill(); c.strokeStyle = '#d8a850'; c.lineWidth = 6; c.beginPath(); c.ellipse(380, 1660, 510, 86, 0, 0, 6.283); c.stroke(); c.strokeStyle = 'rgba(30,10,10,0.4)'; c.lineWidth = 3; c.beginPath(); c.ellipse(380, 1660, 410, 66, 0, 0, 6.283); c.stroke();
  const items = [];
  items.push({ y: 1452, fn: () => backpackS2(c, 600, 1452, 0.9) });
  items.push({ y: 1560, fn: () => { const tx = TABLEX, ty = 1380; c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(tx, 1562, 190, 18, 0, 0, 6.283); c.fill();
    c.fillStyle = '#5a3a24'; [tx - 140, tx + 140].forEach(x => c.fillRect(x - 8, ty, 16, 1560 - ty)); c.fillStyle = '#7a5232'; c.beginPath(); c.ellipse(tx, ty, 200, 34, 0, 0, 6.283); c.fill();
    c.fillStyle = '#f2ece0'; c.beginPath(); c.ellipse(tx, ty - 4, 180, 28, 0, 0, 6.283); c.fill(); plateS1(c, tx + 80, ty - 4, 0.32, T, { food: false }); } });
  if (o.sheet !== false) items.push({ y: SHEETS2.y, fn: () => sheetFloorS2(c, SHEETS2.x, SHEETS2.y, SHEETS2.w, NXS(o.sheet || {}, { T })) });
  if (o.glassFloor) items.push({ y: GLY2, fn: () => { c.save(); c.fillStyle = 'rgba(238,132,24,0.7)'; c.beginPath(); c.ellipse(GLX2 + 30, GLY2 + 2, 46, 9, 0, 0, 6.283); c.fill(); c.restore(); glassS2(c, GLX2, GLY2, 0.6, { tilt: -1.57, fill: 0.05 }); } });
  if (o.items) o.items((y, fn) => items.push({ y, fn }));
  items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 717, 970, 520, '#ffcf8a', 0.22 * (o.lamp === undefined ? 1 : o.lamp)); glow(c, TABLEX, 960, 620, '#ffd890', 0.18); c.restore();
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (dim) { c.fillStyle = `rgba(20,24,50,${0.3 * dim})`; c.fillRect(0, 0, W, H); }
  if (o.red) { const g = c.createRadialGradient(W / 2, H * 0.5, H * 0.2, W / 2, H * 0.5, H * 0.75); g.addColorStop(0, 'rgba(200,30,20,0)'); g.addColorStop(1, `rgba(170,20,10,${0.5 * o.red})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,6,4,0)'); v.addColorStop(1, `rgba(10,6,4,${0.45 + 0.2 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); } }

// ---------- the spill, in the room: sp 0..1 (0 = Rayan arrives at the rug edge, 0.3 = he trips and the glass flies, 0.7 = the juice lands, 1 = stain spread)
const SUNW2 = (() => { const k = SHEETS2.w / AW2; return [SHEETS2.x + (SUN2.x - AW2 / 2) * k - 0.18 * (SUN2.y - AH2 / 2) * k, SHEETS2.y + (SUN2.y - AH2 / 2) * k * 0.3]; })(); // the stain on the floor sheet
function spillItems(c, T, sp, o = {}) { return push => {
  const tr = seg(sp, 0.05, 0.35), ln = 0.32 * ease(tr) - 0.24 * ease(seg(sp, 0.62, 0.95));
  const R = { x: RAYT.x, y: RAYT.y, dir: -1, reach: lerp(0.45, 0.8, tr), lean: ln, armUp: sp > 0.32 ? 0.3 * seg(sp, 0.32, 0.5) : 0 };
  const hd = rayanHand(NXS(R, { armUp: 0 })), u = seg(sp, 0.3, 0.72), held = sp < 0.3;
  push(RAYT.y, () => rayanS2(c, T, NXS(R, { glass: held, glassTilt: -0.6 * seg(sp, 0.12, 0.3), walk: sp < 0.05 ? stepOf(sp * 2000, hS1(RAYT.y) * 0.8) : undefined })));
  push(INESK.y, () => inesS2(c, T, { x: INESK.x, y: INESK.y, dir: 1, pose: 'kneel', lean: -0.1 * seg(sp, 0.3, 0.5) }));
  push(1800, () => { if (!held && u < 1) { const [gx, gy] = arcPt(hd[0], hd[1], GLX2, GLY2, u, 170); glassS2(c, gx, gy, 0.75, { tilt: -0.6 - 1.0 * u, fill: 1 - u * 0.9 }); }
    if (!held) juiceS2(c, hd[0], hd[1], GLX2, GLY2, 170, u, SUNW2[1], 1);
    if (u >= 1) { c.save(); c.fillStyle = 'rgba(238,132,24,0.7)'; c.beginPath(); c.ellipse(GLX2 + 30, GLY2 + 2, 46 * seg(sp, 0.72, 0.9), 9, 0, 0, 6.283); c.fill(); c.restore(); glassS2(c, GLX2, GLY2, 0.6, { tilt: -1.57, fill: 0.05 }); } });
  if (o.extra) o.extra(push); }; }
// the hero frame (first and last image): the glass in the air above the drawing, Rayan tripping, Inès kneeling
const HEROS2 = { z: 1.4, cx: 525, cy: 1490 };
const SP0 = 0.5; // the frozen instant of the first image
function heroS2(c, T, o = {}) { const sp = o.sp === undefined ? SP0 : o.sp; homeS2(c, T, NXS(HEROS2, { sheet: { stain: seg(sp, 0.66, 1) }, items: spillItems(c, T, sp) }, o)); }
function hookTextsS2(c, a) { if (a <= 0) return; quoteS1(c, 'IL A RUINÉ UNE SEMAINE', 'DE TRAVAIL…', a, 260, 70, 84, 1); seriesTagS2(c, a); }
