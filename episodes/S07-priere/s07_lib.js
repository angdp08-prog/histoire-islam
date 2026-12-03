
// =====================================================================================================================
// ---------- « Mises en situation », épisode 7 : « Encore une partie ! » — la prière à son heure (An-Nisa 103, Bukhari 527, Muslim 85)
// A Saturday afternoon in the living room of S01, turned toward the window (the sun goes down over the town: the clock that moves on).
// Everybody is faceless. Ayoub (11, purple hoodie, never white) plays on his tablet on the sofa; his grandfather, Papi (grey qamis,
// brown waistcoat, cream prayer cap, grey beard), unrolls two prayer mats: his own (burgundy) and a small green one.
// Recurring motif: the small green mat (empty, then the folded corner hides a name: « SAMIR », his father's, when he was his age).
const SEEDS7 = 5700;
const AYOUB7 = { robe: '#5a3a7a', wrap: '#22160f', inner: '#2e3440', trim: '#f2c14e', band: '#f2c14e', skin: '#b07a58', child: true, agal: false };
const PAPI7 = { robe: '#6a4a32', wrap: '#e2d8c2', inner: '#8a8e86', trim: '#c8a868', band: '#c8a868', skin: '#9a6a4c', agal: false };
const MATA7 = { x: 1080, y: 1640, len: 600, dep: 130, col: '#8a2a2e', acc: '#e0b060' }; // Papi's mat (burgundy)
const MATB7 = { x: 800, y: 1795, len: 560, dep: 120, col: '#2e7a4a', acc: '#f2d27a' }; // the small green mat (in front)
const PAPX7 = 960, AYX7 = 720; // where they stand on their mats (facing right, toward the qibla)
const WIN7 = { x0: 860, x1: 1090, y0: 800, y1: 1170 };

function seriesTagS7(c, a) { textGlow(c, 'MISES EN SITUATION  ·  ÉPISODE 7', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }

// ---------- the sky in the window. sun: 0 afternoon, 1 the sun touches the roofs (orange), 1.35 it has set, 2 night
function skyColsS7(sun) { const A = ['#7aa8d0', '#c8dce6'], B = ['#6a4a7a', '#f09048'], C = ['#2a2448', '#a8504a'], D = ['#0a1230', '#3a3458'];
  const k = clamp(sun); if (sun <= 1) return [mix(A[0], B[0], ease(k)), mix(A[1], B[1], ease(k))];
  if (sun <= 1.4) { const u = ease(seg(sun, 1, 1.4)); return [mix(B[0], C[0], u), mix(B[1], C[1], u)]; } const u = ease(seg(sun, 1.4, 2)); return [mix(C[0], D[0], u), mix(C[1], D[1], u)]; }
function windowSkyS7(c, T, sun, x0, y0, x1, y1) { const [ct, cb] = skyColsS7(sun), g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, ct); g.addColorStop(1, cb); c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, y1 - y0);
  if (sun > 1.5) stars(c, T, 30, SEEDS7 + 3, [x0, y0, x1 - x0, 160], 0.8 * seg(sun, 1.5, 2));
  const sx = x0 + (x1 - x0) * 0.62, sy = lerp(y0 + 70, y1 - 40, clamp(sun / 1.3)), col = mix('#fff6d8', '#ff8a38', clamp(sun));
  if (sun < 1.4) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, sx, sy, 150, mix('#fff0c0', '#ff9040', clamp(sun)), 0.55 * (1 - seg(sun, 1.1, 1.4))); c.restore();
    c.fillStyle = col; c.beginPath(); c.arc(sx, sy, 24, 0, 6.283); c.fill(); }
  skyline(c, x0 - 40, x1 + 40, y1 + 10, 0.8, mix('#2a2a3e', '#141a2e', seg(sun, 0.6, 1.6)), SEEDS7 + 4, seg(sun, 0.9, 1.6), T); }
// the clock on the wall: m = minutes after noon
function clockS7(c, x, y, r, m) { c.fillStyle = '#f4efe6'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); c.strokeStyle = '#5a4030'; c.lineWidth = r * 0.13; c.stroke();
  c.fillStyle = '#5a4030'; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.beginPath(); c.arc(x + Math.sin(a) * r * 0.78, y - Math.cos(a) * r * 0.78, r * 0.05, 0, 6.283); c.fill(); }
  const ah = (m / 720) * 6.283, am = (m / 60) * 6.283; c.strokeStyle = '#2a2020'; c.lineCap = 'round';
  c.lineWidth = r * 0.1; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(ah) * r * 0.48, y - Math.cos(ah) * r * 0.48); c.stroke();
  c.lineWidth = r * 0.065; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(am) * r * 0.72, y - Math.cos(am) * r * 0.72); c.stroke();
  c.fillStyle = '#b8402a'; c.beginPath(); c.arc(x, y, r * 0.07, 0, 6.283); c.fill(); }

// ---------- a prayer mat lying on the floor, in perspective. m = { x, y (centre), len, dep, col, acc }; u = how much is unrolled (0..1, from the left end)
const P7 = (m, lx, ly) => { const yy = m.y + ly * m.dep / 2, k = (yy - VPY) / (m.y - VPY); return [VPX + (m.x - m.len / 2 + lx - VPX) * k, yy]; }; // lx 0..len along, ly -1 (far) .. 1 (near)
function matS7(c, m, u = 1, o = {}) { const L = m.len * clamp(u); if (L < 4) return;
  const poly = (pts, fill) => { c.beginPath(); pts.forEach(([a, b], i) => { const [px, py] = P7(m, a, b); i ? c.lineTo(px, py) : c.moveTo(px, py); }); c.closePath(); c.fillStyle = fill; c.fill(); };
  const [sx0, sy0] = P7(m, 0, 1), [sx1] = P7(m, L, 1); c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse((sx0 + sx1) / 2, sy0 + 4, (sx1 - sx0) / 2 + 10, 8, 0, 0, 6.283); c.fill();
  poly([[0, -1], [L, -1], [L, 1], [0, 1]], m.col);
  c.save(); c.beginPath(); [[0, -1], [L, -1], [L, 1], [0, 1]].forEach(([a, b], i) => { const [px, py] = P7(m, a, b); i ? c.lineTo(px, py) : c.moveTo(px, py); }); c.closePath(); c.clip();
  const lineP = (pts, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); pts.forEach(([a, b], i) => { const [px, py] = P7(m, a, b); i ? c.lineTo(px, py) : c.moveTo(px, py); }); c.stroke(); };
  const e = 18, dk = mix(m.col, '#000000', 0.3), lt = mix(m.col, '#ffffff', 0.12);
  poly([[e, -0.7], [m.len - e, -0.7], [m.len - e, 0.7], [e, 0.7]], dk); poly([[e + 10, -0.55], [m.len - e - 10, -0.55], [m.len - e - 10, 0.55], [e + 10, 0.55]], lt);
  lineP([[e, -0.7], [m.len - e, -0.7], [m.len - e, 0.7], [e, 0.7], [e, -0.7]], m.acc, 2.5);
  // the mihrab arch pointing to the right end (the direction of prayer)
  const ax = m.len * 0.62, arch = []; for (let i = 0; i <= 16; i++) { const a = -Math.PI / 2 + i / 16 * Math.PI; arch.push([ax + Math.cos(a) * m.len * 0.22 * (1 - 0.3 * Math.abs(Math.sin(a)) ** 4), Math.sin(a) * 0.42]); }
  poly([[e + 26, -0.42], ...arch, [e + 26, 0.42]], mix(m.col, '#000000', 0.12)); lineP([[e + 26, -0.42], ...arch, [e + 26, 0.42]], m.acc, 2);
  const [lx, ly] = P7(m, ax + m.len * 0.12, 0); c.fillStyle = m.acc; c.beginPath(); c.arc(lx, ly, 4, 0, 6.283); c.fill(); // the lamp motif
  for (let i = 0; i < 6; i++) { const [px, py] = P7(m, e + 40 + i * 24, 0); c.fillStyle = hexA(m.acc, 0.6); c.fillRect(px - 2, py - 2, 4, 4); }
  if (o.wear) { c.fillStyle = 'rgba(255,240,210,0.07)'; const [px, py] = P7(m, m.len * 0.3, 0.2); c.beginPath(); c.ellipse(px, py, 50, 12, 0, 0, 6.283); c.fill(); }
  c.restore();
  // fringes on the short ends
  c.strokeStyle = mix(m.acc, '#ffffff', 0.3); c.lineWidth = 2; [0, L].forEach((lx0, j) => { if (j === 1 && u < 1) return; for (let i = 0; i <= 8; i++) { const ly0 = -0.9 + i * 0.225, [px, py] = P7(m, lx0, ly0); c.beginPath(); c.moveTo(px, py); c.lineTo(px + (j ? 9 : -9), py + 1); c.stroke(); } });
  if (o.glow) { const [cx, cy] = P7(m, m.len / 2, 0); c.save(); c.globalCompositeOperation = 'lighter'; c.translate(cx, cy); c.scale(1, 0.18); glow(c, 0, 0, m.len * 0.6, '#ffe6a0', 0.35 * o.glow); c.restore(); }
  if (u < 1) { // the roll (lying across, at the moving end)
    const r = m.dep * 0.32 * (1 + 0.6 * (1 - u)), [fx, fy] = P7(m, L + r * 0.6, -1), [nx, ny] = P7(m, L + r * 0.6, 1);
    c.lineCap = 'round'; c.strokeStyle = mix(m.col, '#000000', 0.25); c.lineWidth = r * 2; c.beginPath(); c.moveTo(fx, fy - r); c.lineTo(nx, ny - r); c.stroke();
    c.strokeStyle = lt; c.lineWidth = r * 0.5; c.beginPath(); c.moveTo(fx - r * 0.2, fy - r * 1.5); c.lineTo(nx - r * 0.2, ny - r * 1.5); c.stroke();
    c.fillStyle = dk; c.beginPath(); c.ellipse(nx, ny - r, r * 0.95, r, 0, 0, 6.283); c.fill(); c.strokeStyle = m.acc; c.lineWidth = 1.5; for (let k = 1; k < 4; k++) { c.beginPath(); c.arc(nx, ny - r, r * k / 4, 0, 6.283); c.stroke(); } }
}

// ---------- the main room of S01, turned into a Saturday afternoon: o: z cx cy shake; sun (window sky), clock (minutes after noon), mats { a, b (0..1 unrolled), bGlow }, items, post, dim, tint, lamp
function homeS7(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx === undefined ? 560 : o.cx, o.cy || 1250, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  const top = 560, dim = o.dim || 0, sun = o.sun === undefined ? 0.4 : o.sun, mats = o.mats || {};
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#1a1416'; c.fillRect(0, 0, W, H); c.restore();
  c.fillStyle = '#d8ccb8'; c.fillRect(-1400, -800, 4200, top - 24 + 800); c.strokeStyle = 'rgba(60,40,20,0.12)'; c.lineWidth = 3; for (let x = -1400; x <= 2800; x += 220) { c.beginPath(); c.moveTo(x, top - 24); c.lineTo(VPX + (x - VPX) * 3, -900); c.stroke(); }
  wallS1(c, -1400, 1180, top, '#e6d6bc', SEEDS1); wallS1(c, 1180, 2800, top, '#dcd2c2', SEEDS1 + 1);
  doorS1(c, DOORX1, 250, 820, o.door || 0, '#3a3438', o.doorLight || 0);
  // framed calligraphy, low above the sofa (the top of the image stays clear for the texts); the clock between the sofa and the window
  const fx = 340, fy = 1010; c.fillStyle = '#b8903a'; c.fillRect(fx - 130, fy - 56, 260, 112); c.fillStyle = '#1e4a3a'; c.fillRect(fx - 118, fy - 44, 236, 88);
  c.save(); c.direction = 'rtl'; textGlow(c, 'الله أكبر', fx, fy + 14, '700 52px Amiri', '#f0d080', 1, '#000', 4); c.restore();
  clockS7(c, 770, 760, 46, o.clock === undefined ? 190 : o.clock);
  // the window: the sky of the hour, curtains tied open
  const { x0: wx0, x1: wx1, y0: wy0, y1: wy1 } = WIN7; c.fillStyle = '#5a4430'; c.fillRect(wx0 - 14, wy0 - 14, wx1 - wx0 + 28, wy1 - wy0 + 28);
  c.save(); c.beginPath(); c.rect(wx0, wy0, wx1 - wx0, wy1 - wy0); c.clip(); windowSkyS7(c, T, sun, wx0, wy0, wx1, wy1); c.restore();
  c.fillStyle = '#e8e0d2'; c.fillRect(wx0 + (wx1 - wx0) / 2 - 3, wy0, 6, wy1 - wy0); c.fillRect(wx0, wy0 + (wy1 - wy0) * 0.45, wx1 - wx0, 6);
  c.fillStyle = '#d8d0c0'; c.fillRect(wx0 - 20, wy1 + 10, wx1 - wx0 + 40, 14); // sill
  [[wx0 - 50, 1], [wx1 + 50, -1]].forEach(([cx, d]) => { c.fillStyle = '#a8443a'; c.beginPath(); c.moveTo(cx - 40, wy0 - 40); c.lineTo(cx + 40, wy0 - 40); c.quadraticCurveTo(cx + 20 * d, wy0 + 200, cx + 50 * d, wy1 + 90); c.lineTo(cx - 30 * d, wy1 + 90); c.quadraticCurveTo(cx - 40 * d, wy0 + 200, cx - 40, wy0 - 40); c.fill();
    c.strokeStyle = 'rgba(60,10,10,0.3)'; c.lineWidth = 4; for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(cx + k * 20, wy0 - 30); c.lineTo(cx + k * 24 + 10 * d, wy1 + 80); c.stroke(); } });
  c.fillStyle = '#4a3020'; c.fillRect(wx0 - 110, wy0 - 52, wx1 - wx0 + 220, 12);
  // kitchen (as in S01, no stack of plates)
  c.fillStyle = '#f0ece6'; c.fillRect(CNT.x0, 900, CNT.x1 - CNT.x0, CNT.top - 900); c.strokeStyle = 'rgba(80,100,130,0.25)'; c.lineWidth = 2;
  for (let x = CNT.x0; x <= CNT.x1; x += 46) { c.beginPath(); c.moveTo(x, 900); c.lineTo(x, CNT.top); c.stroke(); } for (let y = 900; y <= CNT.top; y += 46) { c.beginPath(); c.moveTo(CNT.x0, y); c.lineTo(CNT.x1, y); c.stroke(); }
  c.fillStyle = 'rgba(40,90,140,0.25)'; for (let x = CNT.x0 + 23; x < CNT.x1; x += 92) for (let y = 923; y < CNT.top; y += 92) { c.beginPath(); c.moveTo(x, y - 10); c.lineTo(x + 10, y); c.lineTo(x, y + 10); c.lineTo(x - 10, y); c.fill(); }
  for (let x = CNT.x0; x < CNT.x1; x += 196) { c.fillStyle = '#8aa08a'; c.fillRect(x + 4, 640, 188, 250); c.strokeStyle = 'rgba(30,40,30,0.3)'; c.lineWidth = 3; c.strokeRect(x + 20, 660, 156, 210); c.fillStyle = '#d8c070'; c.fillRect(x + 160, 830, 6, 30); }
  c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(CNT.x0, 890, CNT.x1 - CNT.x0, 14);
  const sx = 1840; c.fillStyle = '#2a2a2e'; c.fillRect(sx - 110, CNT.top - 8, 220, 10); c.fillStyle = '#6a6a72'; c.beginPath(); c.roundRect(sx - 70, CNT.top - 100, 140, 92, 8); c.fill(); c.fillStyle = '#8a8a92'; c.fillRect(sx - 76, CNT.top - 106, 152, 14);
  c.fillStyle = '#b8c0c8'; c.fillRect(1380, CNT.top - 6, 200, 10); c.strokeStyle = '#a0a8b0'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(1480, CNT.top - 6); c.lineTo(1480, CNT.top - 90); c.quadraticCurveTo(1480, CNT.top - 120, 1520, CNT.top - 110); c.stroke();
  c.fillStyle = '#f4f0e8'; c.beginPath(); c.roundRect(1620, CNT.top - 70, 60, 66, 8); c.fill(); c.fillStyle = '#c8a050'; c.fillRect(1632, CNT.top - 52, 36, 10); // a jar
  c.fillStyle = '#e8dcc4'; c.fillRect(CNT.x0 - 10, CNT.top - 4, CNT.x1 - CNT.x0 + 20, 26); c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(CNT.x0 - 10, CNT.top + 20, CNT.x1 - CNT.x0 + 20, 6);
  for (let x = CNT.x0; x < CNT.x1; x += 196) { c.fillStyle = '#7a9078'; c.fillRect(x + 4, CNT.top + 26, 188, WALLB - CNT.top - 30); c.strokeStyle = 'rgba(30,40,30,0.3)'; c.lineWidth = 3; c.strokeRect(x + 20, CNT.top + 50, 156, WALLB - CNT.top - 80); c.fillStyle = '#d8c070'; c.fillRect(x + 90, CNT.top + 40, 20, 6); }
  // floor lamp by the sofa; a ceiling light
  c.fillStyle = '#4a3a2a'; c.fillRect(712, 1000, 10, WALLB - 990); c.fillStyle = '#efe0c0'; c.beginPath(); c.moveTo(680, 1000); c.lineTo(754, 1000); c.lineTo(738, 930); c.lineTo(696, 930); c.closePath(); c.fill();
  // the sofa (as in S01)
  const s0 = SOFA.x0, s1 = SOFA.x1, st = SOFA.seat; c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse((s0 + s1) / 2, WALLB + 30, (s1 - s0) * 0.55, 24, 0, 0, 6.283); c.fill();
  const sc = '#3f6f6a', sd = mix(sc, '#000000', 0.3), sl = mix(sc, '#ffffff', 0.15);
  c.fillStyle = sd; c.beginPath(); c.roundRect(s0 + 20, st - 200, s1 - s0 - 40, 210, 30); c.fill();
  c.fillStyle = sc; [0, 1, 2].forEach(i => { const w = (s1 - s0 - 80) / 3; c.beginPath(); c.roundRect(s0 + 40 + i * w + 4, st - 186, w - 8, 150, 22); c.fill(); });
  c.fillStyle = sl; c.beginPath(); c.roundRect(s0 + 20, st - 30, s1 - s0 - 40, 46, 14); c.fill();
  c.fillStyle = sc; c.beginPath(); c.roundRect(s0 + 20, st + 14, s1 - s0 - 40, 70, 10); c.fill();
  c.fillStyle = sd; [s0, s1 - 60].forEach(x => { c.beginPath(); c.roundRect(x, st - 110, 60, 200, 24); c.fill(); });
  c.fillStyle = '#2a1a10'; [s0 + 30, s1 - 30].forEach(x => c.fillRect(x - 8, st + 84, 16, WALLB + 18 - st - 84));
  c.fillStyle = '#e0b060'; c.beginPath(); c.roundRect(s0 + 70, st - 150, 110, 90, 24); c.fill(); c.fillStyle = '#c86a4a'; c.beginPath(); c.roundRect(s1 - 190, st - 146, 110, 86, 24); c.fill();
  if (o.sofaTablet) { const tb = o.sofaTablet; c.save(); c.translate(560, st - 22); c.rotate(-0.04); c.fillStyle = '#1a1c22'; c.beginPath(); c.roundRect(-46, -10, 92, 16, 5); c.fill(); c.fillStyle = tb.on ? '#5a8aff' : '#0a0c10'; c.fillRect(-40, -8, 80, 6); c.restore(); } // the tablet left on the sofa
  floorS1(c, '#9a6e48');
  // the rug in front of the sofa; a plant pot by the window
  c.fillStyle = '#8a2e2a'; c.beginPath(); c.ellipse(330, 1640, 430, 84, 0, 0, 6.283); c.fill(); c.strokeStyle = '#e0b060'; c.lineWidth = 6; c.beginPath(); c.ellipse(330, 1640, 385, 70, 0, 0, 6.283); c.stroke(); c.strokeStyle = 'rgba(30,10,10,0.4)'; c.lineWidth = 3; c.beginPath(); c.ellipse(330, 1640, 300, 52, 0, 0, 6.283); c.stroke();
  // the light of the low sun on the floor, through the window
  const lk = sun < 1.3 ? Math.sin(Math.PI * clamp((sun - 0.2) / 1.1)) : 0;
  if (lk > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(0, WALLB, 0, 1950); g.addColorStop(0, `rgba(255,170,90,${0.16 * lk})`); g.addColorStop(1, 'rgba(255,170,90,0)'); c.fillStyle = g;
    const off = lerp(60, 260, clamp(sun)); c.beginPath(); c.moveTo(wx0 + 10, WALLB); c.lineTo(wx1 - 10, WALLB); c.lineTo(wx1 + off + 200, 1950); c.lineTo(wx0 + off - 60, 1950); c.closePath(); c.fill(); c.restore(); }
  const items = [];
  items.push({ y: 1452, fn: () => { const px = 1135, py = 1452; c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(px, py + 2, 44, 8, 0, 0, 6.283); c.fill(); c.fillStyle = '#b8603a'; c.beginPath(); c.moveTo(px - 36, py - 70); c.lineTo(px + 36, py - 70); c.lineTo(px + 26, py); c.lineTo(px - 26, py); c.closePath(); c.fill();
    c.fillStyle = '#3a6a3a'; for (let i = 0; i < 9; i++) { const a = -2.6 + i * 0.27; c.save(); c.translate(px, py - 70); c.rotate(a + Math.PI / 2 + 0.02 * Math.sin(T + i)); c.beginPath(); c.ellipse(0, -70, 14, 70, 0, 0, 6.283); c.fill(); c.restore(); } } });
  if (mats.a !== undefined && mats.a > 0) items.push({ y: MATA7.y - MATA7.dep / 2, fn: () => matS7(c, MATA7, mats.a, { wear: 1 }) });
  if (mats.b !== undefined && mats.b > 0) items.push({ y: MATB7.y - MATB7.dep / 2, fn: () => matS7(c, MATB7, mats.b, { glow: mats.bGlow || 0 }) });
  if (o.items) o.items((y, fn) => items.push({ y, fn }));
  items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
  const night = seg(sun, 1.2, 2);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 717, 970, 520, '#ffcf8a', (0.14 + 0.12 * night) * (o.lamp === undefined ? 1 : o.lamp)); glow(c, 975, 980, 420, mix('#fff0d0', '#ff9a50', clamp(sun)), 0.22 * (1 - night)); c.restore();
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (night > 0) { c.fillStyle = `rgba(20,24,60,${0.18 * night})`; c.fillRect(0, 0, W, H); }
  if (sun > 0.5 && sun < 1.5) { c.fillStyle = `rgba(255,140,60,${0.06 * Math.sin(Math.PI * seg(sun, 0.5, 1.5))})`; c.fillRect(0, 0, W, H); }
  if (dim) { c.fillStyle = `rgba(20,24,50,${0.3 * dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,6,4,0)'); v.addColorStop(1, `rgba(10,6,4,${0.45 + 0.2 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
}

// ---------- objects
// the tablet in the boy's hands (small, in the wide shots). on: screen lit; warn: the red battery banner
function tabletS7(c, x, y, s, T, o = {}) { const on = o.on === undefined ? 1 : o.on; c.save(); c.translate(x, y); c.rotate(-0.25); c.scale(s, s);
  if (on > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -30, 160, '#5aa0ff', 0.28 * on); c.restore(); }
  c.fillStyle = '#1a1c22'; c.beginPath(); c.roundRect(-46, -34, 92, 62, 8); c.fill();
  c.fillStyle = '#06080c'; c.fillRect(-40, -28, 80, 50);
  if (on > 0) { c.globalAlpha *= on; const g = c.createLinearGradient(-40, -28, 40, 22); g.addColorStop(0, '#5ac8ff'); g.addColorStop(0.5, '#7a5aff'); g.addColorStop(1, '#ff7aa8'); c.fillStyle = g; c.fillRect(-40, -28, 80, 50);
    c.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 4; i++) { const px = -30 + ((T * 40 + i * 23) % 60), py = -18 + (i % 3) * 12; c.beginPath(); c.arc(px, py, 4, 0, 6.283); c.fill(); }
    if (o.warn) { c.fillStyle = `rgba(220,40,40,${0.9 * o.warn})`; c.fillRect(-40, -8, 80, 14); } }
  c.restore(); }
// the prayer beads hanging from a hand (x, y = the hand); T moves one bead along
function beadsS7(c, x, y, s, T, d = 1) { c.save(); c.translate(x, y); c.scale(s, s); const n = 17, sl = (T * 0.9) % 1;
  c.strokeStyle = 'rgba(60,40,20,0.7)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(d * 2, 30, 12, 30, d * 0.15, 0, 6.283); c.stroke();
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + ((i + sl) / n) * 6.283, bx = d * 2 + Math.cos(a) * 12 * Math.cos(d * 0.15) - Math.sin(a) * 30 * Math.sin(d * 0.15), by = 30 + Math.sin(a) * 30;
    c.fillStyle = i % 6 === 0 ? '#c8a050' : '#6a2a1e'; c.beginPath(); c.arc(bx, by, 3.6, 0, 6.283); c.fill(); }
  c.fillStyle = '#c8a050'; c.beginPath(); c.moveTo(d * 2, 58); c.lineTo(d * 2 - 4, 74); c.lineTo(d * 2 + 4, 74); c.closePath(); c.fill(); c.restore(); }
// the cream prayer cap on Papi's head (same head maths as hairS4)
function kufiS7(c, b) { const s = b.h / 300, d = b.dir || 1, ph = b.walk !== undefined && b.walk !== null ? b.walk * 6.283 : 0;
  const bob = (b.pose || 'stand') === 'stand' && b.walk != null ? -Math.abs(Math.sin(ph)) * 4 - Math.abs(Math.sin(ph)) * 3 : 0;
  const hy = ({ stand: -268, sit: -192, kneel: -205 }[b.pose || 'stand'] || -268) + bob, r = 21 * s, X = b.x + d * 3 * s - d * r * 0.08, Y = b.y + hy * s - r * 0.32;
  c.save(); c.fillStyle = '#e8dfca'; c.beginPath(); c.ellipse(X, Y, r * 0.98, r * 0.78, 0, Math.PI, 0); c.lineTo(X + r * 0.98, Y + r * 0.12); c.lineTo(X - r * 0.98, Y + r * 0.12); c.closePath(); c.fill();
  c.fillStyle = '#c8b890'; c.fillRect(X - r * 0.98, Y - r * 0.08, r * 1.96, r * 0.2); c.fillStyle = 'rgba(120,90,40,0.5)'; for (let i = -3; i <= 3; i++) { c.beginPath(); c.arc(X + i * r * 0.26, Y + r * 0.02, r * 0.05, 0, 6.283); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,0.3)'; c.beginPath(); c.ellipse(X - d * r * 0.2, Y - r * 0.5, r * 0.4, r * 0.12, 0, 0, 6.283); c.fill(); c.restore(); }

// ---------- the people
function ayoubS7(c, T, o = {}) { const y = o.y, h = o.h || hS1(y) * 0.98, d = o.dir || 1, pose = o.pose || 'stand';
  const b = NXS({ x: o.x, y, h, dir: d, t: T + 1, light: 1, wind: 0, ink: 0.8, hood: false, pose, walk: o.walk, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua, alpha: o.alpha === undefined ? 1 : o.alpha, child: true });
  const draw = () => { fig(c, AYOUB7, b); if (pose !== 'prostrate') { c.save(); c.globalAlpha *= b.alpha; hairS1(c, b); c.restore(); } };
  if (o.lean) lean(c, o.x, y, o.lean * d, draw); else draw(); return b; }
// on the sofa with the tablet (tablet: { on, warn })
const AYSOFA7 = { x: 470, y: 1338, h: 560 };
function ayoubSofaS7(c, T, o = {}) { const b = ayoubS7(c, T, NXS(AYSOFA7, { pose: 'sit', dir: 1 }, o)); if (o.tablet !== false) { const s = b.h / 300, [tx, ty] = rotP6(b.x + 50 * s, b.y - 74 * s, b.x, b.y, o.lean || 0); tabletS7(c, tx, ty, s * 0.55, T, o.tablet || {}); } return b; }
function papiS7(c, T, o = {}) { const y = o.y, h = o.h || hS1(y) * 1.0, d = o.dir || 1, pose = o.pose || 'stand';
  const b = NXS({ x: o.x, y, h, dir: d, t: T + 5, light: 1, wind: 0, ink: 0.8, hood: false, pose, walk: o.walk, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua, alpha: o.alpha === undefined ? 1 : o.alpha });
  const draw = () => { fig(c, PAPI7, b);
    if (pose !== 'prostrate') { c.save(); c.globalAlpha *= b.alpha; hairS4(c, b, { beard: 1, col: '#b0aaa0' }); kufiS7(c, b);
      if (o.beads && pose === 'kneel') { const s = h / 300; beadsS7(c, o.x + d * 62 * s, y - 80 * s, s, T, d); }
      c.restore(); } };
  if (o.lean) lean(c, o.x, y, o.lean * d, draw); else draw(); return b; }
// a prayer: the poses follow each other (standing, prostration, sitting, prostration…) with a short dissolve. q = time since the prayer began
const PRAY7 = [['stand', 3.2], ['prostrate', 1.8], ['kneel', 1.2], ['prostrate', 1.8], ['stand', 0]];
function prayAt7(q, seq = PRAY7, xf = 0.35) { const cyc = seq.slice(0, -1).reduce((a, p) => a + p[1], 0); q = Math.max(0, q) % cyc; let t0 = 0;
  for (let i = 0; i < seq.length - 1; i++) { const t1 = t0 + seq[i][1]; if (q < t1) { const k = seg(q, t1 - xf, t1); return k > 0 ? [[seq[i][0], 1 - k], [seq[i + 1][0], k]] : [[seq[i][0], 1]]; } t0 = t1; }
  return [['stand', 1]]; }
function prayingS7(c, T, who, o, q, seq) { prayAt7(q, seq).forEach(([pose, a]) => (who === 'papi' ? papiS7 : ayoubS7)(c, T, NXS(o, { pose, alpha: a }))); }
// standing hug: Papi holds his grandson close
function hugS7(c, T, x, y, k = 1, o = {}) { const hp = hS1(y), px = x + 40, ax = px - lerp(250, 120, k);
  papiS7(c, T, { x: px, y, h: hp, dir: -1, reach: 0.6 * k, lean: 0.14 * k });
  ayoubS7(c, T, { x: ax, y: y + 8, dir: 1, reach: 0.55 * k, lean: 0.08 * k });
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, (ax + px) / 2, y - hp * 0.6, hp * 0.9, '#ffd8a0', 0.25 * o.glow); c.restore(); } }

// ---------- blurred backgrounds, drawn once into a cache (no blur filter per frame)
const _bgS7 = {};
function blurBgS7(key, fn, px = 16) { if (_bgS7[key]) return _bgS7[key]; const a = document.createElement('canvas'); a.width = W; a.height = H; const ac = a.getContext('2d'); fn(ac);
  const b = document.createElement('canvas'); b.width = W; b.height = H; const bc = b.getContext('2d'); bc.filter = `blur(${px}px)`; bc.drawImage(a, 0, 0); bc.filter = 'none'; return (_bgS7[key] = b); }
const BG7 = { lap: () => blurBgS7('lap', cc => homeS7(cc, 2, { z: 2.4, cx: 520, cy: 1520, sun: 0.5 }), 20) };

// ---------- close-up: the tablet in Ayoub's hands (o: z, part (1, 2, 3…), run (game time), warn (0..1 battery banner), off (0..1 the screen goes dark), sun (the orange reflection when it is off), shake)
function gameS7(c, T, run, part) { // a little runner game, invented: a round orange hero jumps over blocks, coins, clouds
  const g = c.createLinearGradient(0, -260, 0, 260); g.addColorStop(0, '#4ab0ff'); g.addColorStop(1, '#b8e8ff'); c.fillStyle = g; c.fillRect(-400, -260, 800, 520);
  c.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < 4; i++) { const cx = ((i * 260 - run * 40) % 1040 + 1040) % 1040 - 520, cy = -170 + (i % 2) * 50; c.beginPath(); c.ellipse(cx, cy, 60, 20, 0, 0, 6.283); c.ellipse(cx + 30, cy - 12, 36, 18, 0, 0, 6.283); c.fill(); }
  c.fillStyle = '#5ac85a'; for (let i = 0; i < 3; i++) { const hx = ((i * 380 - run * 90) % 1140 + 1140) % 1140 - 570; c.beginPath(); c.ellipse(hx, 120, 200, 90, 0, Math.PI, 0); c.fill(); }
  c.fillStyle = '#8a5a3a'; c.fillRect(-400, 150, 800, 110); c.fillStyle = '#6ad06a'; c.fillRect(-400, 140, 800, 18);
  for (let i = 0; i < 5; i++) { const bx = ((i * 230 - run * 260) % 1150 + 1150) % 1150 - 575; c.fillStyle = '#e07a3a'; c.fillRect(bx - 26, 88, 52, 52); c.strokeStyle = '#a04a1a'; c.lineWidth = 4; c.strokeRect(bx - 26, 88, 52, 52);
    c.fillStyle = '#ffd84a'; c.beginPath(); c.arc(bx + 110, 20 + 20 * Math.sin(i), 14, 0, 6.283); c.fill(); }
  const jy = -Math.max(0, Math.sin(run * 4.2)) * 110; c.fillStyle = '#ff8a2a'; c.beginPath(); c.arc(-180, 112 + jy, 28, 0, 6.283); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-168, 104 + jy, 7, 0, 6.283); c.fill();
  c.fillStyle = 'rgba(0,0,0,0.35)'; c.beginPath(); c.roundRect(-380, -245, 230, 56, 14); c.fill(); c.fillStyle = '#fff'; c.font = '800 34px Lora'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('PARTIE ' + part, -362, -216);
  c.fillText(String(1200 + Math.floor(run * 37) * 10), 170, -216); }
function tabletCloseS7(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(BG7.lap(), 0, 0); c.fillStyle = 'rgba(20,14,20,0.25)'; c.fillRect(0, 0, W, H);
  if (o.sun) { c.fillStyle = `rgba(255,130,50,${0.12 * clamp(o.sun)})`; c.fillRect(0, 0, W, H); } c.restore();
  cam(c, z, 540, 1200, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  c.save(); c.translate(540, 1200); c.rotate(-0.06);
  const on = 1 - clamp(o.off || 0);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, 0, 700, '#6ab0ff', 0.25 * on); c.restore();
  c.fillStyle = 'rgba(10,6,4,0.35)'; c.beginPath(); c.roundRect(-436, -276, 890, 580, 48); c.fill();
  c.fillStyle = '#16181e'; c.beginPath(); c.roundRect(-440, -290, 880, 580, 44); c.fill(); c.strokeStyle = '#3a3e48'; c.lineWidth = 4; c.stroke();
  c.save(); c.beginPath(); c.rect(-400, -260, 800, 520); c.clip(); c.fillStyle = '#05060a'; c.fillRect(-400, -260, 800, 520);
  if (on > 0) { c.globalAlpha = on; gameS7(c, T, o.run === undefined ? T : o.run, o.part || 1); c.globalAlpha = 1; }
  if (o.warn) { const k = clamp(o.warn), p = 1 + 0.15 * Math.max(0, 1 - k * 4); c.save(); c.globalAlpha = on * Math.min(1, k * 4); c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(-400, -260, 800, 520); c.scale(p, p);
    c.fillStyle = '#c82a2a'; c.beginPath(); c.roundRect(-300, -80, 600, 160, 26); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 5; c.strokeRect(-250, -34, 64, 34); c.fillStyle = '#fff'; c.fillRect(-186, -24, 8, 14); c.fillStyle = '#ff6a5a'; c.fillRect(-246, -30, 9, 26);
    c.fillStyle = '#fff'; c.font = '800 46px Lora'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('Batterie faible', -160, -18); c.font = '500 32px Lora'; c.fillText('2 % restants', -160, 34); c.restore(); }
  if (o.off) { const k = clamp(o.off); const rg = c.createLinearGradient(-400, -260, 400, 260); rg.addColorStop(0, `rgba(255,150,70,${0.22 * k * clamp(o.sun || 0)})`); rg.addColorStop(0.5, 'rgba(255,150,70,0)'); rg.addColorStop(1, `rgba(255,190,120,${0.1 * k})`); c.fillStyle = rg; c.fillRect(-400, -260, 800, 520); // reflection of the window
    c.fillStyle = `rgba(255,255,255,${0.06 * k})`; c.beginPath(); c.moveTo(-400, -100); c.lineTo(-250, -260); c.lineTo(-170, -260); c.lineTo(-400, 30); c.closePath(); c.fill(); }
  c.restore();
  c.fillStyle = '#2a2c34'; c.beginPath(); c.arc(0, -276, 5, 0, 6.283); c.fill(); // camera
  // the two hands holding the tablet (purple sleeves)
  [-1, 1].forEach(sd => { c.save(); c.translate(sd * 450, 150); c.scale(sd, 1); const sk = AYOUB7.skin, skD = mix(sk, '#000000', 0.2);
    c.fillStyle = AYOUB7.robe; c.beginPath(); c.moveTo(40, 40); c.lineTo(160, 480); c.lineTo(330, 420); c.lineTo(150, -10); c.closePath(); c.fill(); c.fillStyle = mix(AYOUB7.robe, '#000000', 0.25); c.beginPath(); c.moveTo(40, 40); c.lineTo(150, -10); c.lineTo(170, 30); c.lineTo(60, 80); c.closePath(); c.fill();
    c.fillStyle = sk; c.beginPath(); c.roundRect(-30, -60, 110, 120, 40); c.fill(); c.fillStyle = skD; c.beginPath(); c.roundRect(-58, -40, 70, 34, 16); c.fill(); // palm behind, thumb on the screen edge
    c.fillStyle = sk; c.beginPath(); c.roundRect(-70, -52, 76, 34, 16); c.fill(); c.fillStyle = 'rgba(255,240,220,0.35)'; c.beginPath(); c.ellipse(-60, -40, 8, 5, 0, 0, 6.283); c.fill();
    c.restore(); });
  c.restore(); }

// ---------- close-up: the small green mat seen from above on the parquet. o: z cx cy; unroll (0..1: two old hands push the roll away, from the near end), fold (0..1: the corner folded over the name), name (0..1 glow of « SAMIR »), caress (0..1 an old hand strokes the mat), dim
const _pqS7 = {};
function parquetS7() { if (_pqS7.c) return _pqS7.c; const cv = document.createElement('canvas'); cv.width = 1600; cv.height = 2600; const c = cv.getContext('2d'); const R = rng(SEEDS7 + 9);
  c.fillStyle = '#8a6040'; c.fillRect(0, 0, 1600, 2600); for (let x = 0; x < 1600; x += 120) for (let y = -R() * 400; y < 2600; y += 420 + R() * 200) { c.fillStyle = mix('#9a6e48', '#7a5434', R()); c.fillRect(x + 2, y + 2, 116, 418); c.strokeStyle = 'rgba(50,30,16,0.5)'; c.lineWidth = 3; c.strokeRect(x + 2, y + 2, 116, 418);
    c.strokeStyle = 'rgba(60,36,20,0.18)'; c.lineWidth = 2; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x + 20 + k * 25, y + 10); c.bezierCurveTo(x + 30 + k * 25, y + 140, x + 10 + k * 25, y + 280, x + 24 + k * 25, y + 410); c.stroke(); } }
  return (_pqS7.c = cv); }
const MCW7 = 640, MCH7 = 1100; // the mat in the close-up (width across, length along y; the arch at the top = the qibla)
function matTopS7(c, T, o) { const col = MATB7.col, acc = MATB7.acc, dk = mix(col, '#000000', 0.3), lt = mix(col, '#ffffff', 0.12), w = MCW7, h = MCH7;
  c.fillStyle = 'rgba(10,6,4,0.35)'; c.fillRect(-w / 2 + 12, -h / 2 + 16, w, h);
  c.fillStyle = col; c.fillRect(-w / 2, -h / 2, w, h); c.fillStyle = dk; c.fillRect(-w / 2 + 30, -h / 2 + 30, w - 60, h - 60); c.fillStyle = lt; c.fillRect(-w / 2 + 50, -h / 2 + 50, w - 100, h - 100);
  c.strokeStyle = acc; c.lineWidth = 5; c.strokeRect(-w / 2 + 30, -h / 2 + 30, w - 60, h - 60); c.lineWidth = 2; c.strokeRect(-w / 2 + 50, -h / 2 + 50, w - 100, h - 100);
  // border pattern: little diamonds
  c.fillStyle = hexA(acc, 0.7); for (let y = -h / 2 + 60; y < h / 2 - 50; y += 40) [-w / 2 + 15, w / 2 - 15].forEach(x => { c.beginPath(); c.moveTo(x, y - 9); c.lineTo(x + 7, y); c.lineTo(x, y + 9); c.lineTo(x - 7, y); c.fill(); });
  // the mihrab: an arch with columns, a hanging lamp, a little dome
  c.fillStyle = mix(col, '#000000', 0.12); c.beginPath(); c.moveTo(-180, 380); c.lineTo(-180, -170); c.quadraticCurveTo(-180, -330, 0, -400); c.quadraticCurveTo(180, -330, 180, -170); c.lineTo(180, 380); c.closePath(); c.fill();
  c.strokeStyle = acc; c.lineWidth = 6; c.stroke(); c.lineWidth = 2.5; c.beginPath(); c.moveTo(-156, 370); c.lineTo(-156, -165); c.quadraticCurveTo(-156, -310, 0, -372); c.quadraticCurveTo(156, -310, 156, -165); c.lineTo(156, 370); c.stroke();
  c.fillStyle = acc; [-168, 168].forEach(x => { c.fillRect(x - 8, -160, 16, 540); c.fillRect(x - 16, -176, 32, 16); c.fillRect(x - 16, 370, 32, 14); });
  c.strokeStyle = acc; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -360); c.lineTo(0, -200); c.stroke(); c.fillStyle = acc; c.beginPath(); c.moveTo(-26, -200); c.lineTo(26, -200); c.lineTo(16, -150); c.lineTo(-16, -150); c.closePath(); c.fill();
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -170, 90, '#ffe6a0', 0.25); c.restore();
  c.fillStyle = hexA(acc, 0.55); for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) { const x = -100 + i * 50, y = -60 + j * 60; c.beginPath(); c.moveTo(x, y - 12); c.lineTo(x + 12, y); c.lineTo(x, y + 12); c.lineTo(x - 12, y); c.closePath(); c.fill(); }
  // worn patch where the knees go (an old mat)
  c.fillStyle = 'rgba(255,240,210,0.08)'; c.beginPath(); c.ellipse(0, 300, 160, 60, 0, 0, 6.283); c.fill();
  // fringes on the short ends
  c.strokeStyle = mix(acc, '#ffffff', 0.35); c.lineWidth = 3; for (let x = -w / 2 + 8; x <= w / 2 - 8; x += 16) { c.beginPath(); c.moveTo(x, -h / 2); c.lineTo(x + 2, -h / 2 - 26); c.moveTo(x, h / 2); c.lineTo(x - 2, h / 2 + 26); c.stroke(); }
  // the name, embroidered in gold thread in the bottom-right corner
  const nk = o.name || 0; c.save(); c.translate(w / 2 - 150, h / 2 - 90); c.rotate(-0.04); c.font = 'italic 700 56px Lora'; c.textAlign = 'center'; c.textBaseline = 'middle';
  if (nk > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, 0, 160, '#ffe0a0', 0.4 * nk); c.restore(); }
  c.fillStyle = '#f2d27a'; c.fillText('Samir', 0, 0); c.strokeStyle = 'rgba(120,80,20,0.6)'; c.lineWidth = 1.2; c.setLineDash([4, 4]); c.strokeText('Samir', 0, 0); c.setLineDash([]); c.restore(); }
function armS7(c, x, y, s, ang) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); c.fillStyle = mix(PAPI7.robe, '#000000', 0.1); c.beginPath(); c.moveTo(-60, 250); c.lineTo(60, 250); c.lineTo(80, 1500); c.lineTo(-80, 1500); c.closePath(); c.fill(); c.restore(); } // the sleeve carried on out of the frame
function matCloseS7(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#2a1a10'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1100, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  c.drawImage(parquetS7(), -260, -200);
  c.save(); c.translate(560, 1150); c.rotate(0.05);
  const u = o.unroll === undefined ? 1 : clamp(o.unroll), L = MCH7 * u; // unrolled from the near end (the fringe) toward the arch
  c.save(); c.beginPath(); c.rect(-MCW7 / 2 - 30, MCH7 / 2 - L, MCW7 + 60, L + 40); c.clip(); matTopS7(c, T, o); c.restore();
  // the folded corner (bottom right): a triangle of the back of the mat over the name
  const f = clamp(o.fold || 0); if (f > 0) { c.save(); c.beginPath(); c.rect(-MCW7 / 2 - 60, MCH7 / 2 - L, MCW7 + 120, L + 80); c.clip(); const sz = 300 * ease(f), cx0 = MCW7 / 2, cy0 = MCH7 / 2;
    c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.moveTo(cx0 - sz, cy0 + 8); c.lineTo(cx0 + 8, cy0 - sz); c.lineTo(cx0 - sz * 0.5 + 10, cy0 - sz * 0.5 + 14); c.closePath(); c.fill();
    c.fillStyle = '#2a2a2a'; c.fillRect(cx0 - sz, cy0 - sz, 0, 0);
    c.fillStyle = '#c8bca0'; c.beginPath(); c.moveTo(cx0 - sz, cy0); c.lineTo(cx0, cy0 - sz); c.lineTo(cx0 - sz, cy0 - sz); c.closePath(); c.fill(); // the woven back (beige)
    c.strokeStyle = 'rgba(90,70,40,0.35)'; c.lineWidth = 2; for (let k = 1; k < 8; k++) { c.beginPath(); c.moveTo(cx0 - sz, cy0 - sz + sz * k / 8); c.lineTo(cx0 - sz + sz * (1 - k / 8), cy0 - sz + sz * k / 8); c.stroke(); }
    c.strokeStyle = mix(MATB7.col, '#000000', 0.2); c.lineWidth = 4; c.beginPath(); c.moveTo(cx0 - sz, cy0); c.lineTo(cx0, cy0 - sz); c.stroke();
    c.fillStyle = '#2a1a10'; c.save(); c.beginPath(); c.moveTo(cx0 - sz, cy0 + 40); c.lineTo(cx0 + 40, cy0 - sz); c.lineTo(cx0 + 40, cy0 + 40); c.closePath(); c.clip(); c.drawImage(parquetS7(), -820, -1350); c.restore(); c.restore(); } // the parquet shows where the corner was
  if (u < 1) { // the roll and two old hands pushing it
    const r = 46 + 40 * (1 - u), yy = MCH7 / 2 - L - r * 0.4;
    c.fillStyle = 'rgba(10,6,4,0.35)'; c.fillRect(-MCW7 / 2 + 10, yy - r * 0.2, MCW7, r * 1.4);
    const g = c.createLinearGradient(0, yy - r, 0, yy + r); g.addColorStop(0, mix(MATB7.col, '#ffffff', 0.15)); g.addColorStop(0.5, MATB7.col); g.addColorStop(1, mix(MATB7.col, '#000000', 0.45)); c.fillStyle = g; c.beginPath(); c.roundRect(-MCW7 / 2, yy - r, MCW7, r * 2, r); c.fill();
    c.strokeStyle = hexA(MATB7.acc, 0.6); c.lineWidth = 3; c.beginPath(); c.moveTo(-MCW7 / 2 + 10, yy - r * 0.2); c.lineTo(MCW7 / 2 - 10, yy - r * 0.2); c.stroke();
    [-150, 150].forEach((hx, i) => { armS7(c, hx, yy + r * 0.9, 1.25, 0); oldHandS6(c, hx, yy + r * 0.9, 1.25, 0, PAPI7.robe, PAPI7.skin); }); }
  if (o.caress) { const k = clamp(o.caress), hx = lerp(-40, 200, Math.sin(k * Math.PI * 1.5) * 0.5 + 0.5), hy = 260 + 120 * k; armS7(c, hx, hy, 1.3, -0.25); oldHandS6(c, hx, hy, 1.3, -0.25, PAPI7.robe, PAPI7.skin); }
  c.restore();
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.sun) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 900, 500, 900, '#ff9a50', 0.18 * clamp(o.sun)); c.restore(); }
  if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.3 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,6,4,0)'); v.addColorStop(1, 'rgba(10,6,4,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- texts
function bubbleS7(c, x, y, txt, a, size = 52) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.font = `700 ${size}px Lora`; const w = c.measureText(txt).width + 60, h = size + 44;
  c.fillStyle = 'rgba(255,248,232,0.95)'; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 26); c.fill(); c.beginPath(); c.moveTo(x - 30, y + h / 2 - 2); c.lineTo(x - 64, y + h / 2 + 34); c.lineTo(x + 4, y + h / 2 - 2); c.fill();
  c.fillStyle = '#2a1a12'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y + 2); c.restore(); }

// ---------- the hero frame (first and last image): Ayoub on the sofa with his tablet; Papi sitting on his mat with his beads; the small green mat empty; the sun on the roofs
const HERO7 = { z: 0.95, cx: 760, cy: 1330, sun: 1.0, clock: 285 };
const heroItemsS7 = (c, T, o = {}) => push => { push(AYSOFA7.y + 200, () => ayoubSofaS7(c, T, o.a || {})); push(MATA7.y, () => papiS7(c, T, NXS({ x: PAPX7, y: MATA7.y, pose: 'kneel', dir: 1, beads: 1 }, o.p || {}))); };
function heroS7(c, T, o = {}) { homeS7(c, T, NXS(HERO7, { mats: { a: 1, b: 1, bGlow: 0.35 }, items: heroItemsS7(c, T, o) }, o)); }
function hookTextsS7(c, a) { if (a <= 0) return; quoteS4(c, 'IL A DIT', '« ENCORE UNE PARTIE ! »…', a, 260, 80, 80, 1); seriesTagS7(c, a); }
