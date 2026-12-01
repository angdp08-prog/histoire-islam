
// =====================================================================================================================
// ---------- episode 43: the four birds of Ibrahim (Al-Baqara 260; Bukhari 3372) · « Histoires du Coran »
// Ibrahim is a prophet: white silhouette, face hidden by the veil of light (IBR). Allah is never depicted (light, calligraphy).
// The sacrifice of the birds is never shown: small cloth bundles laid on the summits; the return = feathers gathering in a light,
// then the living bird. « rooster, peacock, crow, dove » = Ibn Abbas (reported by Ibn Kathir); « a dead animal by the water » = exegetes.
// Central set: the valley ringed by four summits, Ibrahim standing on the rock in the middle, revisited in almost every scene;
// recurring motif: the four summits catching the light one after the other; marker: the four medallions (parts laid -> birds back).
const SEED43 = 4300, HZ43 = 1190;
const NX43 = (...a) => Object.assign({}, ...a);
const hY43 = y => Math.max(30, (y - 1190) * 0.64); // standing height by depth on the valley floor
const IBR43 = Object.assign({}, IBR, { veilGlow: 0.22 });
// the four summits (far ones first in the list are drawn first); kind of bird returning to each
const PEAK43 = [{ x: 380, y: 1240, w: 420, h: 360, seed: 4311 }, { x: 730, y: 1244, w: 440, h: 400, seed: 4312 }, { x: 40, y: 1330, w: 600, h: 540, seed: 4313 }, { x: 1060, y: 1336, w: 620, h: 580, seed: 4314 }];
// a mountain: jagged profile up to one summit, lit left face, shaded right face, faint strata; returns the summit point
function mountain43(c, x, y, w, h, col, seed, light = 1) {
  const r = rng(seed), ax = x + (r() - 0.5) * w * 0.12, n = 26, L = [], R = [];
  for (let i = 0; i <= n; i++) { const q = i / n, j = i === 0 || i === n ? 0 : (noise1(q * 6, seed) - 0.5) * h * 0.08 + Math.sin(q * 17 + seed) * h * 0.015;
    L.push([lerp(x - w / 2, ax, q) + j * 0.4, y - h * Math.pow(q, 1.25) + j]); R.push([lerp(x + w / 2, ax, q) - j * 0.4, y - h * Math.pow(q, 1.15) + j * 1.2]); }
  const top = [ax, y - h];
  const lt = mix(col, '#ffe8c8', 0.3 * light), dk = mix(col, '#1a0e10', 0.5);
  c.beginPath(); c.moveTo(x - w / 2, y + 4); L.forEach(p => c.lineTo(p[0], p[1])); for (let i = n; i >= 0; i--) c.lineTo(R[i][0], R[i][1]); c.lineTo(x + w / 2, y + 4); c.closePath();
  const g = c.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, lt); g.addColorStop(1, mix(col, '#2a1a14', 0.25)); c.fillStyle = g; c.fill();
  c.save(); c.clip();
  c.fillStyle = hexA(dk, 0.42); c.beginPath(); c.moveTo(top[0], top[1]); for (let k = 0; k <= 10; k++) { const q = k / 10; c.lineTo(lerp(ax, x + w * 0.06, q) + Math.sin(q * 9 + seed) * w * 0.02, lerp(y - h, y + 4, q)); } c.lineTo(x + w, y + 4); c.lineTo(x + w, y - h); c.closePath(); c.fill(); // shaded face
  c.strokeStyle = hexA(dk, 0.22); c.lineWidth = 2; for (let k = 1; k < 7; k++) { const yy = y - h * k / 7; c.beginPath(); c.moveTo(x - w, yy + Math.sin(k + seed) * 8); c.quadraticCurveTo(x, yy - 10, x + w, yy + Math.cos(k + seed) * 8); c.stroke(); }
  c.strokeStyle = hexA(dk, 0.3); c.lineWidth = 3; for (let k = 0; k < 5; k++) { const sx = lerp(x - w * 0.35, x + w * 0.35, r()); c.beginPath(); c.moveTo(lerp(sx, ax, 0.6), lerp(y, y - h, 0.6)); c.quadraticCurveTo(sx + (r() - 0.5) * 30, y - h * 0.3, sx, y); c.stroke(); } // gullies
  c.restore();
  c.strokeStyle = hexA('#fff2d8', 0.4 * light); c.lineWidth = 2.5; c.beginPath(); L.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); // rim light
  return top; }
const PORDER43 = [2, 0, 1, 3]; // order in which Ibrahim climbs them (left near, left far, right far, right near)
const PTOP43 = PEAK43.map(p => [p.x, p.y - p.h * 0.95]); // refreshed by the drawing (real crest)
const IB43 = { x: 540, y: 1660 };

// ---------- the birds (side view, origin = feet; s = 1 -> ~110 px long). kind: 'rooster' | 'peacock' | 'crow' | 'dove'
const BK43 = {
  rooster: { body: '#8a3418', top: '#c8642a', belly: '#3a1a10', wing: '#6a2a14', beak: '#e0b040', leg: '#e0a830' },
  peacock: { body: '#1c4c9a', top: '#2a7ac8', belly: '#14305a', wing: '#6a7a4a', beak: '#8a8a7a', leg: '#7a7064' },
  dove: { body: '#e6e4de', top: '#f6f4f0', belly: '#bcb8b2', wing: '#c8c4bc', beak: '#c88a7a', leg: '#d07a6a' } };
function bird43(c, x, y, s, T, kind, o = {}) {
  if (kind === 'crow') { crow38(c, x, y, s, T, o); return; }
  T += 100; const K = BK43[kind], pose = o.pose || 'perch', dir = o.dir || 1, a = o.alpha === undefined ? 1 : o.alpha; if (a <= 0) return;
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s * dir, s);
  const tail = () => {
    if (kind === 'rooster') { c.lineCap = 'round'; for (let k = 0; k < 6; k++) { c.strokeStyle = k % 2 ? '#14302a' : '#0e1e1a'; c.lineWidth = 7 - k * 0.6;
      c.beginPath(); c.moveTo(-26, -44); c.bezierCurveTo(-46 - k * 4, -96 - k * 6, -80 - k * 6, -86 + k * 4, -78 - k * 3, -40 + k * 6); c.stroke(); }
      c.strokeStyle = hexA('#3a8a6a', 0.6); c.lineWidth = 2; c.beginPath(); c.moveTo(-30, -50); c.bezierCurveTo(-48, -98, -80, -88, -78, -42); c.stroke(); }
    else if (kind === 'peacock') { const L = o.pose === 'fly' ? 150 : 175, g = c.createLinearGradient(-20, 0, -20 - L, 0); g.addColorStop(0, '#2a5a3a'); g.addColorStop(1, '#5a7a2a');
      c.fillStyle = g; c.beginPath(); c.moveTo(-18, -40); c.quadraticCurveTo(-20 - L * 0.6, -30, -20 - L, o.pose === 'fly' ? -30 : -4); c.lineTo(-20 - L, o.pose === 'fly' ? -14 : 6); c.quadraticCurveTo(-20 - L * 0.5, -10, -12, -26); c.closePath(); c.fill();
      for (let k = 0; k < 9; k++) { const q = 0.25 + k * 0.085, ex = -20 - L * q, ey = lerp(-34, o.pose === 'fly' ? -24 : -2, q) + (k % 2 ? -5 : 5);
        c.fillStyle = '#c8a040'; c.beginPath(); c.ellipse(ex, ey, 6, 4.5, 0, 0, 6.283); c.fill(); c.fillStyle = '#1a4aa0'; c.beginPath(); c.ellipse(ex, ey, 3.4, 2.6, 0, 0, 6.283); c.fill(); } }
    else { c.fillStyle = mix(K.wing, '#000000', 0.15); c.beginPath(); c.moveTo(-16, -34); c.lineTo(-50, -26); c.lineTo(-52, -18); c.lineTo(-14, -24); c.closePath(); c.fill(); } };
  const body = () => {
    const g = c.createLinearGradient(0, -66, 0, -16); g.addColorStop(0, K.top); g.addColorStop(0.5, K.body); g.addColorStop(1, K.belly); c.fillStyle = g;
    c.beginPath(); c.moveTo(24, -58); c.bezierCurveTo(36, -50, 36, -34, 26, -26); c.bezierCurveTo(14, -16, -8, -16, -20, -24); c.bezierCurveTo(-30, -32, -24, -46, -6, -54); c.bezierCurveTo(4, -60, 14, -62, 24, -58); c.closePath(); c.fill();
    if (kind === 'rooster') { c.fillStyle = '#e8902a'; c.beginPath(); c.moveTo(18, -74); c.quadraticCurveTo(40, -58, 30, -40); c.quadraticCurveTo(12, -44, 10, -60); c.closePath(); c.fill(); } // hackles
    if (kind === 'peacock') { c.fillStyle = '#2a88d8'; c.beginPath(); c.moveTo(20, -76); c.quadraticCurveTo(34, -58, 28, -42); c.quadraticCurveTo(14, -46, 14, -62); c.closePath(); c.fill(); } // long blue neck
    const hy = kind === 'dove' ? -60 : -76, hx = kind === 'dove' ? 28 : 28;
    c.fillStyle = kind === 'peacock' ? '#2a88d8' : (kind === 'rooster' ? '#c8642a' : K.top); c.beginPath(); c.arc(hx, hy, kind === 'dove' ? 11 : 10, 0, 6.283); c.fill();
    if (kind === 'rooster') { c.fillStyle = '#d82a1e'; c.beginPath(); c.moveTo(20, hy - 8); [[22, -20], [27, -14], [31, -21], [35, -13], [38, -18], [37, -8]].forEach(([px, py]) => c.lineTo(px, hy + py + 8)); c.closePath(); c.fill(); // comb
      c.beginPath(); c.ellipse(33, hy + 14, 4, 7, 0.2, 0, 6.283); c.fill(); } // wattle
    if (kind === 'peacock') { c.strokeStyle = '#1a3a6a'; c.lineWidth = 1.5; for (let k = 0; k < 5; k++) { const ax = 22 + k * 3, ay = hy - 10; c.beginPath(); c.moveTo(26, hy - 6); c.lineTo(ax, ay - 12); c.stroke(); c.fillStyle = '#2a7ac8'; c.beginPath(); c.arc(ax, ay - 13, 2.2, 0, 6.283); c.fill(); }
      c.fillStyle = '#f0f0f0'; c.beginPath(); c.ellipse(31, hy - 1, 4, 2, 0, 0, 6.283); c.fill(); }
    c.fillStyle = K.beak; c.beginPath(); c.moveTo(hx + 8, hy - 3); c.quadraticCurveTo(hx + (kind === 'dove' ? 17 : 20), hy, hx + (kind === 'dove' ? 17 : 21), hy + 3); c.lineTo(hx + 8, hy + 4); c.closePath(); c.fill();
    c.fillStyle = '#0a0806'; c.beginPath(); c.arc(hx + 3, hy - 2, 2.2, 0, 6.283); c.fill(); };
  if (pose === 'fly') {
    const fl = Math.sin((o.flap === undefined ? T * 2.8 : o.flap) * 6.283);
    const wing = (k, far) => { c.save(); c.translate(far ? 0 : 4, -44); c.rotate(-0.25); c.scale(far ? 0.9 : 1, k * (far ? 0.85 : 1));
      c.fillStyle = far ? mix(K.wing, '#000000', 0.3) : K.wing; c.beginPath(); c.moveTo(12, 0); c.quadraticCurveTo(18, -40, 6, -78);
      [[-4, -88], [-14, -84], [-22, -76], [-28, -64], [-30, -48]].forEach(([fx, fy], i) => { c.lineTo(fx, fy); c.lineTo(fx - 2, fy + 8 + i); }); c.quadraticCurveTo(-28, -18, -16, 0); c.closePath(); c.fill();
      if (kind === 'peacock') { c.fillStyle = hexA('#c86a2a', 0.8); c.beginPath(); c.moveTo(4, -40); c.lineTo(-24, -70); c.lineTo(-28, -50); c.closePath(); c.fill(); } c.restore(); };
    c.translate(0, 30); wing(fl, true); c.save(); c.rotate(-0.08); tail(); body(); c.restore(); wing(fl, false); c.restore(); return; }
  if (o.ground) { c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(-4, 1, kind === 'peacock' ? 60 : 32, 5, 0, 0, 6.283); c.fill(); }
  const bob = Math.sin(T * 3 + x) * 1.5; c.strokeStyle = K.leg; c.lineWidth = kind === 'dove' ? 2.6 : 3.4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(4, -22); c.lineTo(6, 0); c.lineTo(14, 1); c.moveTo(-4, -22); c.lineTo(-6, 0); c.lineTo(2, 1); c.stroke();
  c.translate(0, bob); tail(); body();
  c.fillStyle = K.wing; c.beginPath(); c.moveTo(16, -50); c.quadraticCurveTo(-6, -52, -34, -30); c.lineTo(-18, -26); c.quadraticCurveTo(0, -30, 12, -36); c.closePath(); c.fill(); // folded wing
  c.strokeStyle = hexA('#000000', 0.3); c.lineWidth = 1.2; [0, 1, 2].forEach(k => { c.beginPath(); c.moveTo(2 - k * 9, -46 + k * 4); c.quadraticCurveTo(-12 - k * 7, -38 + k * 3, -28 - k * 2, -30 + k); c.stroke(); });
  c.restore();
}
const KINDS43 = ['rooster', 'peacock', 'crow', 'dove'];
// a bird flying along an arc from (x0, y0) to (x1, y1), p 0..1
function birdPath43(c, T, kind, p, x0, y0, x1, y1, s0, s1, arc = 120) { if (p <= 0 || p >= 1) return; const x = lerp(x0, x1, p), y = lerp(y0, y1, p) - Math.sin(p * Math.PI) * arc;
  bird43(c, x, y, lerp(s0, s1, p), T, kind, { pose: 'fly', dir: x1 > x0 ? 1 : -1, flap: T * 2.8 }); }
// feathers gathering into a point in a light (k 0 scattered -> 1 gathered); never a body
function gather43(c, x, y, T, k, s = 1) { if (k <= 0) return; T += 100; const r = rng(4351);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, 180 * s, '#fff0c8', 0.45 * Math.sin(Math.PI * clamp(k))); c.restore();
  for (let i = 0; i < 26; i++) { const a0 = r() * 6.283 + T * (0.8 + r()) * (1 - k), rad = (40 + r() * 140) * (1 - ease(k)) * s, fx = x + Math.cos(a0) * rad, fy = y + Math.sin(a0) * rad * 0.7, col = ['#8a3418', '#2a7ac8', '#18181e', '#e6e4de'][i % 4];
    c.save(); c.translate(fx, fy); c.rotate(a0 + 1.2); c.fillStyle = hexA(col, 0.9 * (1 - ease(k) * 0.6)); c.beginPath(); c.ellipse(0, 0, 9 * s, 3 * s, 0, 0, 6.283); c.fill();
    c.strokeStyle = hexA('#ffffff', 0.35); c.lineWidth = 0.8; c.beginPath(); c.moveTo(-9 * s, 0); c.lineTo(9 * s, 0); c.stroke(); c.restore(); } }

// ---------- the valley among the four summits (central set)
// o: z cx cy shake; sky/to/k; night; stars; sunA sunX sunY; lake; circle (birds circling over the water); peaksLit [k0..k3] (light on each summit);
//    parts [0..1 per summit] (cloth bundles laid on the tops); gathering [k per summit]; perched [kinds on tops]; items(push); light {x, a, w}; post; vision; dark
const SKY43 = { day: [[0, '#4f7fb4'], [0.3, '#a8c4da'], [0.5, '#f0e2c4']], gold: [[0, '#3e5288'], [0.3, '#d6a684'], [0.5, '#ffd49a']], dusk: [[0, '#1e2244'], [0.3, '#7a4a62'], [0.5, '#f0905a']],
  night: [[0, '#03050e'], [0.3, '#0e1834'], [0.5, '#283052']], dawn: [[0, '#2e3a6a'], [0.3, '#b898a8'], [0.5, '#ffd6a4']] };
function sky43(a, b, k) { let st = SKY43[a]; if (b) st = st.map((s, i) => [s[0], mix(s[1], SKY43[b][i][1], clamp(k))]); return st; }
function valley43(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy || 1300; cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const nt = o.night || 0;
  sky0(c, sky43(o.sky || 'gold', o.to, o.k || 0));
  if (o.stars || nt > 0.4) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); stars(c, T, 180, SEED43 + 1, [0, 0, W, 1000], o.stars || nt); if (nt > 0.6) milkyWay(c, T, 0.6 * nt); c.restore(); }
  if (o.sunA) depthX42(c, 0.03, cx, () => bigSun30(c, o.sunX === undefined ? 540 : o.sunX, o.sunY === undefined ? 1000 : o.sunY, 52, '#ffd890', o.sunA));
  depthX42(c, 0.08, cx, () => cloudBank(c, T, 360, 6, nt > 0.5 ? '#3a4466' : '#fff0dc', nt > 0.5 ? 0.1 : 0.08, SEED43 + 2, 6));
  const dim = nt * 0.85, fog = mix(o.haze || '#f4d8b8', '#2a3048', dim);
  depthX42(c, 0.15, cx, () => { ridgeW(c, HZ43 - 40, 110, 0.0024, SEED43 + 5, mix('#a8a0b8', '#1c2034', dim)); hazeW(c, HZ43, 220, fog, 0.55); });
  depthX42(c, 0.3, cx, () => { ridgeW(c, HZ43 + 10, 50, 0.004, SEED43 + 6, mix('#b8a08a', '#1e1e2c', dim)); hazeW(c, HZ43 + 40, 120, fog, 0.35); });
  // the valley floor
  { const g = c.createLinearGradient(0, HZ43, 0, 2300); g.addColorStop(0, mix('#c8a878', '#2a2834', dim)); g.addColorStop(0.4, mix('#a8905e', '#1e1c26', dim)); g.addColorStop(1, mix('#6a5634', '#0c0a10', dim));
    c.fillStyle = g; c.fillRect(-2600, HZ43 + 20, 6300, 2400); }
  if (o.lake) { const lg = c.createLinearGradient(0, 1300, 0, 1400); lg.addColorStop(0, mix('#f2d8b0', '#2a3456', dim)); lg.addColorStop(1, mix('#6a8a9a', '#101828', dim));
    c.fillStyle = lg; c.beginPath(); c.ellipse(560, 1352, 360, 44, 0, 0, 6.283); c.fill(); c.strokeStyle = hexA('#fff4dc', 0.35 * (1 - dim)); c.lineWidth = 2; for (let k = 0; k < 6; k++) { const yy = 1330 + k * 8; c.beginPath(); c.moveTo(420 + k * 12 + Math.sin(T + k) * 10, yy); c.lineTo(560 + k * 20, yy); c.stroke(); } }
  // the four summits (far first): rock outcrops with strata; their real crest is stored in PTOP43
  PEAK43.forEach((p, i) => { const col = mix(['#b8865a', '#c09066', '#a87a50', '#b08058'][i], '#262432', dim);
    const top = mountain43(c, p.x, p.y, p.w, p.h, col, p.seed, 1 - dim * 0.7); PTOP43[i] = [top[0], top[1]];
    const lit = o.peaksLit ? (o.peaksLit[i] || 0) : 0; if (lit > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, top[0], top[1] + 10, 200, '#ffe6b0', 0.4 * lit); c.restore(); }
    if (o.parts && o.parts[i] > 0) { c.save(); c.globalAlpha *= clamp(o.parts[i]); bundle34(c, top[0], top[1] + 4, 0.9); c.restore(); }
    if (o.gathering && o.gathering[i] > 0) gather43(c, top[0], top[1] - 20, T + i, o.gathering[i], 0.8);
    if (o.perched && o.perched[i]) bird43(c, top[0], top[1] + 2, 0.55, T + i, o.perched[i], { pose: 'perch', dir: top[0] < 540 ? 1 : -1, alpha: o.perchA ? o.perchA[i] : 1 }); });
  hazeW(c, 1330, 80, fog, 0.18);
  // the rock in the middle where Ibrahim stands, the floor details
  { const r = rng(SEED43 + 20); c.lineCap = 'round';
    for (let i = 0; i < 520; i++) { const x = -1200 + r() * 3400, q = Math.pow(r(), 1.4), y = 1330 + q * 900, hh = 5 + q * 30, b = (r() - 0.5) * 10 + Math.sin(T * 1.2 + x * 0.02) * 2;
      c.strokeStyle = hexA(mix(r() > 0.5 ? '#9a8a4a' : '#7a6a34', '#161a1c', dim), 0.7); c.lineWidth = 1 + q * 2; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + b * 0.3, y - hh * 0.6, x + b, y - hh); c.stroke(); }
    for (let i = 0; i < 60; i++) { const x = -1200 + r() * 3400, q = Math.pow(r(), 1.3), y = 1340 + q * 880, sz = 3 + q * 14; c.fillStyle = hexA(mix(r() > 0.5 ? '#3a2a18' : '#e0c8a0', '#101018', dim), 0.45); c.beginPath(); c.ellipse(x, y, sz, sz * 0.42, 0, 0, 6.283); c.fill(); } }
  const it = [];
  it.push({ y: 1672, fn: () => { const g = c.createLinearGradient(0, 1610, 0, 1700); g.addColorStop(0, mix('#c8a87a', '#3a3644', dim)); g.addColorStop(1, mix('#8a6a44', '#1a1820', dim));
    c.fillStyle = g; c.beginPath(); c.ellipse(540, 1668, 190, 34, 0, 0, 6.283); c.fill(); c.fillStyle = hexA(mix('#fff0d0', '#5a6080', dim), 0.35); c.beginPath(); c.ellipse(530, 1660, 160, 20, 0, Math.PI, 6.283); c.fill(); } });
  for (let i = 0; i < 7; i++) { const r = rng(SEED43 + 30 + i), x = -300 + i * 260 + r() * 80, y = 1560 + r() * 360; if (Math.abs(x - 540) < 260 && y < 1760) continue; it.push({ y, fn: () => boulder(c, x, y, 60 + (y - 1400) * 0.3, 30 + (y - 1400) * 0.12, mix('#9a7a54', '#2a2830', dim), SEED43 + 40 + i) }); }
  if (o.items) o.items((y, fn) => it.push({ y, fn }));
  it.sort((a, b) => a.y - b.y).forEach(i => i.fn());
  if (o.circle) circleBirds(c, T, 560, 1150, 7, 90, o.circle, SEED43 + 50, mix('#2a1e1a', '#0a0a10', dim));
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 12, bc => { boulder(bc, cx - 520 / z, cy + 980 / z, 420 / z, 150 / z, mix('#6a5034', '#14121a', dim), SEED43 + 60); shrub(bc, cx + 470 / z, cy + 960 / z, 2.6 / z, mix('#6a7a34', '#141a1c', dim), T, 3); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.light) lightFromAbove(c, T, o.light.x, o.light.a, o.light.w || 360);
  if (o.vision) visionFx34(c, o.vision);
  if (o.dark) { c.fillStyle = `rgba(4,6,12,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.52, H * 0.3, W / 2, H * 0.52, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.35 + 0.3 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// Ibrahim in the valley (depth-sorted item)
const ibr43 = (c, T, o = {}) => push => { const y = o.y === undefined ? IB43.y : o.y; push(y, () => fig(c, IBR43, NX43({ x: IB43.x, y, h: hY43(y), dir: 1, t: T, light: 1, wind: 0.35, ink: 0.7 }, o))); };
// the four birds around Ibrahim on the ground (after their return)
const AROUND43 = [[390, 1690, 1], [460, 1716, 1], [640, 1712, -1], [720, 1690, -1]];
const birdsAround43 = (c, T, k = 1) => push => AROUND43.forEach(([x, y, d], i) => push(y + 1, () => bird43(c, x, y, 0.62, T + i, KINDS43[i], { pose: 'perch', dir: d, ground: true, alpha: k })));

// ---------- markers
// the four medallions: a = alpha, laid = parts laid (0..4, fractional), back = birds come back (0..4)
function four43(c, laid, back, a, y = 600) { if (a <= 0) return; const xs = [270, 450, 630, 810];
  c.save(); c.globalAlpha = a; xs.forEach((x, i) => { const l = clamp(laid - i), b = clamp(back - i);
    c.fillStyle = b > 0 ? 'rgba(40,26,8,0.75)' : 'rgba(10,8,14,0.6)'; c.beginPath(); c.arc(x, y, 62, 0, 6.283); c.fill();
    c.strokeStyle = b > 0 ? '#f6c453' : (l > 0 ? 'rgba(246,196,83,0.7)' : 'rgba(251,231,198,0.4)'); c.lineWidth = b > 0 ? 4 : 2; c.stroke();
    c.fillStyle = hexA('#c8a070', 0.55 + 0.45 * l); c.beginPath(); c.moveTo(x - 38, y + 26); c.lineTo(x - 6, y - 30); c.lineTo(x + 8, y - 12); c.lineTo(x + 16, y - 22); c.lineTo(x + 40, y + 26); c.closePath(); c.fill(); // a summit
    if (l > 0 && b <= 0) { c.save(); c.globalAlpha *= l; bundle34(c, x - 6, y - 26, 0.7); c.restore(); }
    if (b > 0) { c.save(); c.globalAlpha *= b; bird43(c, x + 2, y - 18, 0.36, 5 + i, KINDS43[i], { pose: 'perch', dir: 1 }); c.restore(); } });
  c.restore(); }
function seriesTag43(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 43', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText43(c, a) { ctaText29(c, a); }
const quote43 = quote42;

// ---------- the hero frame (first and last image): the valley at the golden hour, Ibrahim on the rock with his arm raised,
// the four birds flying down to him from the four summits
const HERO43 = { sky: 'gold', sunA: 0.8, sunX: 560, sunY: 1010, z: 1.0, cx: 540, cy: 1330, peaksLit: [0.8, 0.8, 0.8, 0.8] };
function heroBirds43(c, T, p) { PEAK43.forEach((pk, i) => { const [tx, ty] = PTOP43[i], [ex, ey] = [AROUND43[i][0], AROUND43[i][1] - 120]; const q = clamp(p - i * 0.04);
  if (q <= 0) bird43(c, tx, ty + 2, 0.55, T + i, KINDS43[i], { pose: 'perch', dir: tx < 540 ? 1 : -1 });
  else if (q < 1) birdPath43(c, T + i, KINDS43[i], q, tx, ty - 10, ex, ey, 0.5, 0.75, 90); }); }
function hero43(c, T, o = {}) { const p = o.p === undefined ? 0.45 : o.p;
  valley43(c, T, NX43(HERO43, { items: ibr43(c, T, { armUp: o.armUp === undefined ? 0.85 : o.armUp }), post: c2 => heroBirds43(c2, T, p) }, o)); }
function hookTexts43(c, a) { if (a <= 0) return; quote2(c, 'MONTRE-MOI COMMENT', 'TU REDONNES LA VIE…', a, 260, 74, 78); seriesTag43(c, a); }
