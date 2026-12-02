
// =====================================================================================================================
// ---------- episode 47: the twelve springs (Al-Baqara 57, 60-61; Al-A'raf 160) · « Histoires du Coran »
// Moussa = white silhouette, face hidden by a veil of white light (MUSA47). The Children of Israel are ordinary faceless people.
// Allah is never depicted (light, calligraphy). The cloud is only a cloud. The manna = white sweet beads like dew on the shrubs; the quails = small birds.
// No shade / no food / no water, manna like sweet dew, the quails coming by themselves = according to the exegetes (Ibn Kathir, al-Tabari).
const NX47 = (...a) => Object.assign({}, ...a);
const SEED47 = 4700, GY47 = 1300;                    // horizon of the desert plain
const hY47 = y => Math.max(36, (y - GY47) * 0.95);   // figure height by depth (flat ground)
const MUSA47 = Object.assign({}, MUSA, { veilGlow: 0.3 });
const RX47 = 540, RY47 = 1520;                       // the rock: centre x, base (ground) y
const ISR47 = ISR34.concat([
  { robe: '#2e4a5a', wrap: '#5a3a2e', skin: '#a8714f', trim: '#c8a06a', band: '#c8a06a', inner: '#d8ccb0', covered: true },  // women: dark head cloth
  { robe: '#5a2e3a', wrap: '#3a2a2a', skin: '#b07a58', trim: '#d0a870', band: '#d0a870', inner: '#e0d2b8', covered: true }]);
function seriesTag47(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 47', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText47(c, a) { ctaText29(c, a); }
const quote47 = quote42;

// ---------- the rock (granite block, lit from the upper left). 12 spring mouths: 3 on the left edge, 3 on the right face, 3 on the front, 3 on the top.
// o.n = how many springs gush (fractional: the next one is growing) ; o.wet = rock darkened by water ; o.hit = white flash where the staff struck.
const MOUTH47 = [ // [x, y, vx, vy] in rock units (s = 1: ~420 wide, ~300 tall)
  [-200, -150, -1.0, -0.35], [210, -160, 1.0, -0.3], [-40, -262, -0.3, -1.15], [-208, -70, -0.9, -0.1], [212, -82, 0.95, -0.15], [70, -262, 0.35, -1.15],
  [-60, -140, -0.45, 0.1], [-180, -232, -0.8, -0.7], [184, -244, 0.85, -0.65], [40, -130, 0.45, 0.1], [-120, -60, -0.35, 0.15], [90, -58, 0.4, 0.15]];
const ROCK47 = [[-205, 0], [-212, -70], [-200, -170], [-176, -246], [-130, -286], [-50, -300], [60, -296], [150, -280], [196, -236], [214, -150], [210, -60], [200, 0]];
const RTOP47 = [[-176, -246], [-130, -286], [-50, -300], [60, -296], [150, -280], [196, -236], [120, -222], [10, -232], [-100, -226]];
const RSIDE47 = [[120, -222], [196, -236], [214, -150], [210, -60], [200, 0], [120, 0], [128, -110]];
function poly47(c, P) { c.beginPath(); P.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); }
function rock47(c, x, y, s, T, o = {}) {
  T += 100; const nt = o.night || 0, wet = clamp(o.wet || 0), n = o.n || 0, dk = o.dim || 0;
  const tone = (h, k = 0) => mix(mix(mix(h, '#4a3a40', wet * 0.3), '#1a1a28', nt * 0.75), '#000000', k + dk * 0.4);
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round';
  c.fillStyle = `rgba(20,10,6,${0.4 * (1 - nt * 0.3)})`; c.beginPath(); c.ellipse(14, 4, 260, 30, 0, 0, 6.283); c.fill();
  poly47(c, ROCK47); { const g = c.createLinearGradient(-210, -300, 210, 0); g.addColorStop(0, tone('#d4a88c')); g.addColorStop(0.5, tone('#a8786a')); g.addColorStop(1, tone('#704c46')); c.fillStyle = g; c.fill(); }
  c.strokeStyle = tone('#3a2420'); c.lineWidth = 3; c.stroke();
  c.save(); poly47(c, ROCK47); c.clip();
  poly47(c, RTOP47); { const g = c.createLinearGradient(0, -300, 0, -220); g.addColorStop(0, tone('#f0d0b4')); g.addColorStop(1, tone('#c49a80')); c.fillStyle = g; c.fill(); }
  poly47(c, RSIDE47); { const g = c.createLinearGradient(120, 0, 214, 0); g.addColorStop(0, tone('#6a4a44')); g.addColorStop(1, tone('#4a3230')); c.fillStyle = g; c.fill(); }
  const r = rng(SEED47 + 1); for (let i = 0; i < 300; i++) { const px = -215 + r() * 430, py = -305 + r() * 305, sz = 1 + r() * 3;
    c.fillStyle = hexA(r() > 0.55 ? '#2a1a18' : '#f8e2cc', 0.22 + r() * 0.22); c.beginPath(); c.arc(px, py, sz, 0, 6.283); c.fill(); }
  c.strokeStyle = hexA('#3a2420', 0.22); c.lineWidth = 2; for (let k = 0; k < 4; k++) { const yy = -50 - k * 50; c.beginPath(); c.moveTo(-215, yy + 8); c.quadraticCurveTo(-50, yy - 8, 120, yy + 2); c.stroke(); }
  c.strokeStyle = hexA('#2a1612', 0.5); c.lineWidth = 2.5; c.beginPath(); c.moveTo(-96, -228); c.lineTo(-84, -170); c.lineTo(-98, -118); c.moveTo(36, -232); c.lineTo(48, -170); c.lineTo(34, -110); c.lineTo(44, -50); c.stroke();
  c.strokeStyle = hexA('#fff0dc', 0.3 * (1 - nt * 0.7)); c.lineWidth = 3; c.beginPath(); c.moveTo(-176, -246); c.lineTo(-100, -226); c.lineTo(10, -232); c.lineTo(120, -222); c.stroke(); // top edge highlight
  // wet streaks under the mouths that already flow
  MOUTH47.forEach(([mx, my], i) => { const k = clamp(n - i); if (k <= 0) return; const g = c.createLinearGradient(0, my, 0, 0); g.addColorStop(0, hexA('#241c28', 0.5 * k)); g.addColorStop(1, hexA('#241c28', 0.15 * k));
    c.fillStyle = g; c.beginPath(); c.moveTo(mx - 14, my); c.quadraticCurveTo(mx - 22, my * 0.5, mx - 30, 0); c.lineTo(mx + 30, 0); c.quadraticCurveTo(mx + 22, my * 0.5, mx + 14, my); c.closePath(); c.fill();
    c.strokeStyle = hexA('#e8f6ff', 0.45 * k); c.lineWidth = 2; c.beginPath(); c.moveTo(mx - 4, my + 10); c.quadraticCurveTo(mx - 8, my * 0.5, mx - 10, -6); c.stroke(); });
  c.restore();
  c.strokeStyle = hexA('#fff2dc', 0.4 * (1 - nt * 0.7)); c.lineWidth = 4; c.beginPath(); c.moveTo(-210, -80); c.lineTo(-200, -170); c.lineTo(-176, -246); c.lineTo(-130, -286); c.lineTo(-50, -300); c.stroke(); // rim light
  MOUTH47.forEach(([mx, my], i) => { const k = clamp(n - i + 0.5); c.fillStyle = hexA('#1a0e0a', 0.3 + 0.45 * k); c.beginPath(); c.ellipse(mx, my, 11, 6, 0.2, 0, 6.283); c.fill(); });
  if (o.hit) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, -205, -110, 260, '#fff6e0', 0.8 * o.hit); c.restore(); }
  c.restore();
}
// the jets of water, in world coordinates over the rock (drawn after the rock); k per jet grows 0→1, then keeps gushing
function jets47(c, x, y, s, T, n, o = {}) {
  if (n <= 0) return; T += 100; const nt = o.night || 0, G = 0.9;
  MOUTH47.forEach(([mx, my, vx, vy], i) => {
    const k = ease(clamp(n - i)); if (k <= 0) return;
    const v = 260 * (0.9 + 0.1 * Math.sin(T * 7 + i)), ax = x + mx * s, ay = y + my * s, P = [];
    for (let u = 0; u <= 1.001; u += 0.05) { const tt = u * 2.0 * k, px = ax + vx * v * tt * s, py = ay + (vy * v * tt + 0.5 * G * 260 * tt * tt) * s; if (py > y + 26 * s && u > 0) { P.push([px, y + 26 * s]); break; } P.push([px, py]); }
    if (P.length < 2) return; const [lx, ly] = P[P.length - 1];
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    const col = mix('#8ac8e6', '#2a3a5a', nt * 0.6);
    [[34, hexA(col, 0.22)], [22, hexA(col, 0.6)], [13, hexA(mix(col, '#ffffff', 0.35), 0.9)], [5, hexA('#ffffff', 0.9 * (1 - nt * 0.4))]].forEach(([w, st]) => {
      c.strokeStyle = st; c.lineWidth = w * s * (0.5 + 0.5 * k); c.beginPath(); P.forEach(([px, py], j) => j ? c.lineTo(px, py) : c.moveTo(px, py)); c.stroke(); });
    // droplets riding the arc + spray
    const rr = rng(SEED47 + 50 + i); for (let d = 0; d < 16; d++) { const q = (T * 1.6 + rr()) % 1, j = Math.min(P.length - 1, Math.floor(q * (P.length - 1))), [px, py] = P[j];
      c.fillStyle = hexA('#ffffff', 0.85); c.beginPath(); c.arc(px + (rr() - 0.5) * 18 * s, py + (rr() - 0.5) * 14 * s, (2 + rr() * 3) * s, 0, 6.283); c.fill(); }
    if (P.length > 3 && ly >= y + 25 * s) { // splash where it lands
      c.fillStyle = hexA(mix('#cfeaf6', '#3a4a6a', nt * 0.6), 0.6 * k); c.beginPath(); c.ellipse(lx, ly, 34 * s, 9 * s, 0, 0, 6.283); c.fill();
      for (let d = 0; d < 6; d++) { const q = (T * 2.2 + d / 6) % 1, ang = -Math.PI / 2 + (d - 2.5) * 0.45; c.fillStyle = hexA('#ffffff', 0.8 * (1 - q) * k);
        c.beginPath(); c.arc(lx + Math.cos(ang) * 40 * q * s, ly + Math.sin(ang) * 46 * q * s + 30 * q * q * s, 3.4 * s, 0, 6.283); c.fill(); } }
    if (nt < 0.5) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, ax, ay, 40 * s, '#e8f8ff', 0.25 * k); c.restore(); }
    c.restore(); });
}

// ---------- the twelve streams: from the foot of the rock to the twelve pools where each tribe drinks (perspective on the flat ground)
const END47 = [[-80, 1630], [1180, 1640], [150, 1790], [940, 1790], [-230, 1520], [1320, 1525], [-320, 1720], [1420, 1730], [-120, 1395], [1210, 1400], [180, 1350], [900, 1352]];
const strW47 = y => 4 + (y - GY47) * 0.07;
function streamPts47(i) { const [ex, ey] = END47[i], ang = Math.atan2((ey - RY47) * 3.2, ex - RX47), sx = RX47 + Math.cos(ang) * 205, sy = RY47 + 6 + Math.sin(ang) * 26;
  const P = [], r = rng(SEED47 + 100 + i), f1 = 1 + r() * 1.5, ph = r() * 6, am = 18 + r() * 26;
  for (let u = 0; u <= 1.0001; u += 0.025) { const bx = lerp(sx, ex, u), by = lerp(sy, ey, Math.pow(u, 0.9)), dx = ex - sx, dy = ey - sy, L = Math.hypot(dx, dy) || 1, w = Math.sin(u * Math.PI * f1 + ph) * am * Math.sin(Math.PI * u) * (by - GY47) / 260;
    P.push([bx - dy / L * w, by + dx / L * w * 0.4]); }
  return P; }
const STREAMS47 = END47.map((_, i) => streamPts47(i));
function streams47(c, T, flow, nt = 0, only) {
  if (flow <= 0) return; T += 100; const water = mix('#6aaed0', '#1e2c4a', nt * 0.7), wetS = mix('#8a6a4a', '#1e1a24', nt * 0.75);
  STREAMS47.forEach((P, i) => { if (only && !only(i)) return; const f = clamp(flow * 1.15 - (i % 4) * 0.05); if (f <= 0) return;
    const m = Math.max(2, Math.round(f * (P.length - 1))), Q = P.slice(0, m + 1);
    const line = (wk, st) => { c.strokeStyle = st; c.lineCap = 'round'; c.lineJoin = 'round';
      for (let j = 1; j < Q.length; j++) { c.lineWidth = strW47(Q[j][1]) * wk; c.beginPath(); c.moveTo(Q[j - 1][0], Q[j - 1][1]); c.lineTo(Q[j][0], Q[j][1]); c.stroke(); } };
    line(2.6, hexA(wetS, 0.55)); line(1.0, water); line(0.42, hexA(mix(water, '#ffffff', 0.45), 0.9));
    for (let d = 0; d < 7; d++) { const q = ((T * 0.22 + d / 7) % 1) * f, j = Math.min(Q.length - 1, Math.floor(q / Math.max(f, 0.01) * (Q.length - 1))), [px, py] = Q[j], w = strW47(py);
      c.fillStyle = hexA('#ffffff', 0.7 * (1 - nt * 0.5)); c.beginPath(); c.ellipse(px, py, w * 0.6, w * 0.16, 0, 0, 6.283); c.fill(); }
    const [hx, hy] = Q[Q.length - 1]; // the advancing front: a small bright foam
    if (f < 0.99) { c.fillStyle = hexA('#f0faff', 0.8); c.beginPath(); c.ellipse(hx, hy, strW47(hy) * 0.9, strW47(hy) * 0.35, 0, 0, 6.283); c.fill(); }
    else { const pw = strW47(hy) * 5.5, k = clamp((flow - 0.85) * 6); c.fillStyle = hexA(wetS, 0.5 * k); c.beginPath(); c.ellipse(hx, hy, pw * 1.25, pw * 0.36, 0, 0, 6.283); c.fill(); // the pool
      const g = c.createRadialGradient(hx - pw * 0.2, hy - pw * 0.08, 2, hx, hy, pw); g.addColorStop(0, hexA(mix(water, '#ffffff', 0.5), k)); g.addColorStop(1, hexA(water, k)); c.fillStyle = g; c.beginPath(); c.ellipse(hx, hy, pw, pw * 0.27, 0, 0, 6.283); c.fill();
      c.strokeStyle = hexA('#ffffff', 0.5 * k); c.lineWidth = 1.5; c.beginPath(); c.ellipse(hx, hy, pw * (0.5 + 0.3 * ((T * 0.5 + i * 0.3) % 1)), pw * 0.27 * (0.5 + 0.3 * ((T * 0.5 + i * 0.3) % 1)), 0, 0, 6.283); c.stroke(); } });
}
// the people of each tribe around their pool: kneeling to drink (reach), standing, arms raised (items for the depth sort)
const TRIBE47 = END47.map(([ex, ey], i) => { const r = rng(SEED47 + 200 + i), pw = strW47(ey) * 5.5, L = [];
  const spots = [[-1.25, -0.1, 'kneel'], [1.2, 0.05, 'kneel'], [-0.6, -0.55, 'stand'], [0.7, -0.5, 'stand']];
  spots.forEach(([u, v, pose], j) => { if (ey < 1420 && j > 2) return; const x = ex + u * pw, y = ey + v * pw * 0.35; if (ey > 1600 && x > 240 && x < 840) return; L.push({ x, y, pose, dir: u < 0 ? 1 : -1, f: (i * 3 + j) % ISR47.length, ph: r() * 9, child: j === 3 && r() > 0.5 }); });
  return L; });
function tribes47(push, T, o = {}) { const k = o.k === undefined ? 1 : o.k, joy = o.joy || 0, light = o.light === undefined ? 0.9 : o.light;
  TRIBE47.forEach((L, i) => { if (o.only && !o.only(i)) return; L.forEach((p, j) => push(p.y, c => {
    const h = hY47(p.y), dr = p.pose === 'kneel' ? k : 0, base = { x: p.x, y: p.y, h, dir: p.dir, t: T + p.ph, light, wind: 0.25, ink: h > 90 ? 0.6 : 0.3, child: p.child };
    if (p.pose === 'kneel' && dr > 0.5) fig(c, ISR47[p.f], NX47(base, { pose: 'kneel', dua: false }));
    else fig(c, ISR47[p.f], NX47(base, { armUp: joy * (0.7 + 0.3 * Math.sin(T * 2 + p.ph)) * ((i + j) % 2 ? 1 : 0.6), reach: (1 - joy) * 0.4 * ((i + j) % 2) })); })); }); }

// ---------- the cloud that shades them (Al-Baqara 57): a soft cumulus, sunlit crown, and its shadow on the ground
function cloud47(c, T, x, y, s, a, nt = 0) { if (a <= 0) return; T += 100; c.save(); c.globalAlpha *= a; c.translate(x + Math.sin(T * 0.05) * 8, y); c.scale(s, s); c.filter = `blur(${Math.max(1.5, 3.5 * s * (c.getTransform().a || 1))}px)`;
  const r = rng(SEED47 + 300), B = [];
  for (let i = 0; i < 40; i++) { const u = (i / 39) * 2 - 1, bx = u * 520 + (r() - 0.5) * 60, top = 1 - u * u * 0.8, by = -30 - top * 110 * r() - 20, br = 80 + top * 100 * (0.6 + r() * 0.5); B.push([bx, by, br]); }
  const lit = mix('#ffffff', '#7a7a94', nt), mid = mix('#ece2d8', '#4a4a62', nt), shd = mix('#9a8c96', '#26263a', nt);
  c.beginPath(); B.forEach(([bx, by, br]) => { c.moveTo(bx + br, by); c.arc(bx, by, br, 0, 6.283); }); c.moveTo(600, 10); c.ellipse(0, 10, 600, 70, 0, 0, 6.283);
  const g = c.createLinearGradient(0, -260, 0, 80); g.addColorStop(0, lit); g.addColorStop(0.45, mid); g.addColorStop(1, shd); c.fillStyle = g; c.fill();
  c.save(); c.globalCompositeOperation = 'lighter'; B.forEach(([bx, by, br], i) => { if (by < -60) glow(c, bx - br * 0.25, by - br * 0.45, br * 0.9, '#fff4e4', 0.12 * (1 - nt)); }); c.restore();
  c.globalAlpha *= 0.5; B.slice(8, 32).forEach(([bx, by, br], i) => { const gg = c.createRadialGradient(bx - br * 0.3, by - br * 0.4, br * 0.1, bx, by, br * 0.85); gg.addColorStop(0, hexA(lit, 0.6)); gg.addColorStop(1, hexA(lit, 0)); c.fillStyle = gg; c.beginPath(); c.arc(bx, by, br * 0.85, 0, 6.283); c.fill(); });
  c.restore(); }
function cloudShadow47(c, x, a) { if (a <= 0) return; const g = c.createRadialGradient(x, 1560, 60, x, 1560, 1100); g.addColorStop(0, `rgba(30,24,40,${0.34 * a})`); g.addColorStop(0.7, `rgba(30,24,40,${0.22 * a})`); g.addColorStop(1, 'rgba(30,24,40,0)');
  c.save(); c.translate(x, 1560); c.scale(1, 0.32); c.translate(-x, -1560); c.fillStyle = g; c.fillRect(x - 1200, 1560 - 1200, 2400, 2400); c.restore(); }

// ---------- the dry plain (perspective crack network) and the heat shimmer
function cracks47(c, a, nt = 0, y0 = 1330) { if (a <= 0) return; const col = hexA(mix('#5a3a24', '#0e0a10', nt * 0.7), 0.4 * a), r = rng(SEED47 + 400);
  c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; let y = y0, j = 0;
  while (y < H + 400) { const d = (y - GY47) / 600, rh = 10 + d * 70, cw = 40 + d * 220;
    c.lineWidth = 0.6 + d * 2.2; c.beginPath(); let x = -1500; c.moveTo(x, y); while (x < 2700) { x += cw * (0.3 + r() * 0.5); c.lineTo(x, y + (r() - 0.5) * rh * 0.5); } c.stroke();
    let xs = -1500 + (j % 2) * cw * 0.5; while (xs < 2700) { const xe = xs + (r() - 0.5) * cw * 0.5; c.beginPath(); c.moveTo(xs, y + (r() - 0.5) * 4); c.lineTo((xs + xe) / 2 + (r() - 0.5) * cw * 0.2, y + rh * 0.5); c.lineTo(xe, y + rh); c.stroke(); xs += cw * (0.6 + r() * 0.8); }
    y += rh; j++; } }
function heat47(c, T, a, y = 1300) { if (a <= 0) return; T += 100; c.save(); c.globalAlpha = a * 0.35; c.strokeStyle = '#fff4e0'; c.lineWidth = 2;
  for (let k = 0; k < 10; k++) { const yy = y - 20 + k * 9; c.beginPath(); for (let x = -1400; x <= 2600; x += 30) { const v = yy + Math.sin(x * 0.03 + T * 3 + k) * 2.5; x === -1400 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); } c.restore(); }

// ---------- manna (white sweet beads like dew, according to the exegetes) and the quails (small brown birds)
const MANNA47 = (() => { const r = rng(SEED47 + 500), L = []; for (let i = 0; i < 420; i++) { const q = Math.pow(r(), 1.35), y = 1330 + q * 700, x = -900 + r() * 2900; L.push([x, y, r()]); } return L; })();
function manna47(c, T, a, nt = 0) { if (a <= 0) return; T += 100; MANNA47.forEach(([x, y, q], i) => { const d = (y - GY47) / 600, sz = 1.2 + d * 5.5;
  c.fillStyle = hexA(mix('#fffaf0', '#c8c8e0', nt), 0.85 * a); c.beginPath(); c.ellipse(x, y, sz, sz * 0.6, 0, 0, 6.283); c.fill();
  if (q > 0.86) star4(c, x, y - sz * 0.4, sz * (1.6 + Math.sin(T * 3 + i) * 0.8), '#ffffff', 0.7 * a * (0.5 + 0.5 * Math.sin(T * 2.4 + i))); }); }
function quail47(c, x, y, s, T, o = {}) { T += 100; const pose = o.pose || 'stand', dir = o.dir || 1, nt = o.night || 0;
  c.save(); c.translate(x, y); c.scale(s * dir, s);
  const br = mix('#8a6440', '#2a2430', nt * 0.6), lt = mix('#d8b47c', '#4a4458', nt * 0.6), dk = mix('#3a2614', '#101018', nt * 0.6);
  if (pose !== 'fly') { c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(0, 2, 22, 4, 0, 0, 6.283); c.fill();
    c.strokeStyle = '#c88a5a'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-4, -12); c.lineTo(-6, 0); c.moveTo(5, -12); c.lineTo(6, 0); c.stroke(); }
  const peck = pose === 'peck' ? Math.max(0, Math.sin(T * 5 + x)) : 0, fl = pose === 'fly' ? Math.sin(T * 26 + x) : 0;
  const g = c.createLinearGradient(0, -38, 0, -8); g.addColorStop(0, lt); g.addColorStop(1, br); c.fillStyle = g;
  c.beginPath(); c.ellipse(0, -22, 22, 14, -0.1, 0, 6.283); c.fill(); // round body
  c.fillStyle = br; c.beginPath(); c.moveTo(-18, -26); c.lineTo(-30, -30); c.lineTo(-22, -18); c.fill(); // short tail
  c.fillStyle = hexA(dk, 0.6); for (let k = 0; k < 9; k++) { c.beginPath(); c.ellipse(-12 + (k % 3) * 8, -28 + Math.floor(k / 3) * 6, 2.4, 1.4, 0.4, 0, 6.283); c.fill(); } // speckles
  c.strokeStyle = hexA('#f0e0b8', 0.7); c.lineWidth = 1.6; c.beginPath(); c.moveTo(-14, -30); c.quadraticCurveTo(0, -36, 12, -30); c.stroke();
  if (pose === 'fly') { c.fillStyle = mix(br, '#000000', 0.15); c.beginPath(); c.moveTo(-6, -28); c.quadraticCurveTo(-10, -50 - fl * 22, 8, -58 - fl * 26); c.quadraticCurveTo(10, -40, 6, -26); c.fill(); }
  const hx = 18, hy = -32 + peck * 22; c.fillStyle = br; c.beginPath(); c.ellipse(hx, hy, 9, 8, 0, 0, 6.283); c.fill();
  c.strokeStyle = hexA('#f6ecd0', 0.85); c.lineWidth = 1.5; c.beginPath(); c.moveTo(hx - 7, hy - 3); c.lineTo(hx + 6, hy - 4); c.stroke();
  c.fillStyle = '#2a1a0c'; c.beginPath(); c.moveTo(hx + 8, hy - 1); c.lineTo(hx + 14, hy + 2); c.lineTo(hx + 8, hy + 4); c.fill();
  c.fillStyle = '#100804'; c.beginPath(); c.arc(hx + 3, hy - 1, 1.6, 0, 6.283); c.fill();
  c.restore(); }
const QUAIL47 = (() => { const r = rng(SEED47 + 600), L = []; for (let i = 0; i < 46; i++) { const q = Math.pow(r(), 1.2), y = 1350 + q * 560, x = -500 + r() * 2100; L.push([x, y, r(), r() > 0.5 ? 1 : -1]); } return L; })();
// k = landing progress (0 = in the sky, 1 = all on the ground)
function quails47(push, T, k, nt = 0) { if (k <= 0) return; QUAIL47.forEach(([x, y, q, d], i) => { const lk = clamp(k * 1.6 - q * 0.6), s = 0.25 + (y - GY47) / 600 * 1.05;
  push(y, c => { if (lk < 1) { const e = easeOut(lk), fx = x - d * 520 * (1 - e), fy = lerp(y - 900 - q * 300, y, e); if (lk > 0) quail47(c, fx, fy, s, T + i, { pose: 'fly', dir: d, night: nt }); }
    else quail47(c, x + Math.sin(T * 0.3 + i) * 6, y, s, T + i, { pose: (i % 3) ? 'peck' : 'stand', dir: d, night: nt }); }); }); }

// ---------- the desert plain: sky, Sinai granite ranges, sand, tents of the twelve tribes, the rock, streams, cloud, manna, quails
// o: sky/to/k or ph (day cycle), sunA/sunX/sunY, harsh (white hot sun), cloud {x, a}, shade, camp (tents), rock, n (springs), flow, wet, hit,
// dry (cracks), heat, manna, quail, items(push) for figures (depth-sorted with the rock), night, stars, moon, light, tint, fg
function tih47(c, T, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1150, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const nt = o.night || 0, px = o.px || 0;
  if (o.ph !== undefined) daySky(c, ((o.ph % 1) + 1) % 1); else sky0(c, skyStops(o.sky || 'day', o.to, o.k || 0));
  if (o.stars) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); stars(c, T, 160, SEED47 + 3, [0, 0, W, 1000], o.stars); c.restore(); }
  if (o.moon) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); moon(c, o.moonX || 800, o.moonY || 330, 42, o.moon); c.restore(); }
  if (o.sunA) { bigSun30(c, o.sunX === undefined ? 820 : o.sunX, o.sunY === undefined ? 1000 : o.sunY, o.harsh ? 58 : 48, o.harsh ? '#fff2c8' : (o.sunCol || '#ffd08a'), o.sunA);
    if (o.harsh) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, o.sunX, o.sunY, 900, '#fff0d0', 0.18 * o.harsh); c.restore(); } }
  cloudBank(c, T, 300, 5, '#fff0dc', 0.1 * (1 - nt * 0.8) * (o.cloudless ? 0 : 1), SEED47 + 4, 6);
  sinai34(c, T, nt, o.haze || '#f0d4b8', px);
  const cl = o.cloud || null;
  par(c, 0, px, 0, () => {
    // sand
    const sand = mix(mix('#d8b488', '#c8a074', o.dry || 0), '#2a2634', nt * 0.8), g = c.createLinearGradient(0, 1280, 0, H + 300);
    g.addColorStop(0, mix(sand, '#fff2dc', 0.2 * (1 - nt))); g.addColorStop(0.3, sand); g.addColorStop(1, mix(sand, '#140a04', 0.42)); c.fillStyle = g; c.fillRect(-2600, 1288, 6300, H + 1400);
    // soft dunes ripples
    c.strokeStyle = hexA(mix(sand, '#5a3a20', 0.5), 0.16); c.lineWidth = 2; for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(-1600, 1320 + k * k * 13); c.quadraticCurveTo(540, 1310 + k * k * 13 + 16, 2700, 1324 + k * k * 13); c.stroke(); }
    const r = rng(SEED47 + 30); for (let i = 0; i < 160; i++) { const q = Math.pow(r(), 1.5), yy = 1330 + q * (H + 200 - 1330), x = -1500 + r() * 4100, sz = 2 + q * 12, cv = r();
      c.fillStyle = hexA(mix(sand, cv > 0.6 ? '#2a1a10' : '#fff0d8', 0.4), 0.5); c.beginPath(); c.ellipse(x, yy, sz, sz * 0.42, 0, 0, 6.283); c.fill(); }
    cracks47(c, o.dry || 0, nt);
    if (cl) cloudShadow47(c, cl.x, cl.a * (o.shade === undefined ? 1 : o.shade));
    if (o.camp !== false) camp19(c, T, 1296, { lamp: o.lamp || 0, light: (1 - nt * 0.7) * (cl ? 1 - 0.25 * cl.a : 1), fires: o.fires || 0, skip: [540, o.rock === false ? 0 : 230] });
    for (let i = 0, rr = rng(SEED47 + 31); i < 16; i++) { const q = rr(), yy = 1420 + q * 600, x = -1200 + rr() * 3400; if (Math.abs(x - 540) < 420 && yy < 1700) continue; shrub(c, x, yy, 0.25 + q * 0.5, mix('#8a8050', '#1a2020', nt * 0.75), T, i + 5); }
    streams47(c, T, o.flow || 0, nt, o.only);
    manna47(c, T, o.manna || 0, nt);
    heat47(c, T, o.heat || 0);
    if (o.props) o.props(c);
    // depth-sorted things standing on the ground: the rock, people, quails
    const items = []; const push = (y, fn) => items.push([y, fn]);
    if (o.rock !== false) push(RY47, cc => { rock47(cc, RX47, RY47, 1, T, { n: o.n || 0, wet: o.wet || 0, hit: o.hit || 0, night: nt }); jets47(cc, RX47, RY47, 1, T, o.n || 0, { night: nt }); });
    if (o.quail) quails47(push, T, o.quail, nt);
    if (o.items) o.items(push);
    items.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn(c));
  });
  if (o.light) lightFromAbove(c, T, o.lightX || 540, o.light, o.lightW || 380);
  if (cl) cloud47(c, T, cl.x, cl.y || 640, cl.s || 1, cl.a, nt);
  if (o.night && o.vignette !== false) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const v = c.createRadialGradient(W / 2, H * 0.58, H * 0.2, W / 2, H * 0.55, H * 0.75); v.addColorStop(0, 'rgba(4,4,12,0)'); v.addColorStop(1, `rgba(4,4,12,${0.55 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H); c.restore(); }
  if (o.harsh) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = `rgba(255,236,200,${0.1 * o.harsh})`; c.fillRect(0, 0, W, H); c.restore(); }
  if (o.tint) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = o.tint; c.fillRect(0, 0, W, H); c.restore(); }
  if (o.vision) visionFx34(c, o.vision);
  if (o.fg !== false) blurLayer(c, 10, bc => { rock(bc, -80, 2160, 400, 230, mix('#8a6248', '#16141c', nt * 0.85), SEED47 + 40); shrub(bc, 1130, 2130, 2.8, mix('#6a6a3a', '#101418', nt * 0.8), T, 9); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
}

// ---------- Moussa striking the rock: raise 0→1 = the staff goes up, hit 0→1 = it comes down on the rock (staff drawn in the hand)
function musaStrike47(c, T, x, y, h, raise, hit, o = {}) {
  const r = ease(clamp(raise)), k = easeIn(clamp(hit)), armUp = lerp(0.08, 1, r) * (1 - k) + 0.38 * k;
  const base = NX47({ x, y, h, dir: 1, t: T + 7, light: 1.05, wind: 0.45, veilGlow: 0.3 }, o);
  if (r <= 0 && k <= 0) { fig(c, MUSA47, NX47(base, { staff: true })); return; }
  fig(c, MUSA47, NX47(base, { armUp }));
  const [hx, hy] = handOf({ x, y, h, dir: 1, armUp }), s = h / 300, L = 310 * s;
  const ang = lerp(lerp(1.42, -1.5, r), 0.62, k) + (o.ang || 0);  // radians from +x: down-front (resting) → up → down onto the rock
  const ux = Math.cos(ang), uy = Math.sin(ang);
  c.save(); c.lineCap = 'round'; c.strokeStyle = '#5a3d27'; c.lineWidth = 8 * s; c.beginPath(); c.moveTo(hx - ux * L * 0.3, hy - uy * L * 0.3); c.lineTo(hx + ux * L * 0.7, hy + uy * L * 0.7); c.stroke();
  c.strokeStyle = '#7a5537'; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(hx - ux * L * 0.28, hy - uy * L * 0.28 - 2 * s); c.lineTo(hx + ux * L * 0.66, hy + uy * L * 0.66 - 2 * s); c.stroke();
  c.fillStyle = MUSA47.skin; c.beginPath(); c.ellipse(hx, hy, 8 * s, 10 * s, 0, 0, 6.283); c.fill(); c.restore();
  return [hx + ux * L * 0.7, hy + uy * L * 0.7];
}
function musaAt47(push, T, o = {}) { const x = o.x === undefined ? 220 : o.x, y = o.y === undefined ? 1600 : o.y, h = o.h || hY47(y);
  push(y, c => { if (o.raise !== undefined || o.hit !== undefined) musaStrike47(c, T, x, y, h, o.raise || 0, o.hit || 0, o.fig || {});
    else fig(c, MUSA47, NX47({ x, y, h, dir: o.dir || 1, t: T + 7, light: 1.05, wind: 0.45, staff: !(o.dua || o.armUp || o.reach), veilGlow: 0.3 }, o.fig || {}, { dua: o.dua, armUp: o.armUp, reach: o.reach })); }); }

// ---------- people standing on the plain (perspective). list = [[x, y, f, extras], ...]
function people47(push, T, list, o = {}) { list.forEach(([x, y, f, ex], i) => push(y, c => fig(c, ISR47[f % ISR47.length], NX47({ x, y, h: hY47(y), dir: x < (o.face === undefined ? 540 : o.face) ? 1 : -1, t: T + i * 1.7,
  light: o.light === undefined ? 0.88 : o.light, wind: 0.3, ink: 0.6 }, typeof ex === 'function' ? ex(i) : (ex || {}))))); }
// the assembly in front of the rock: people on both sides facing Moussa / the rock
const ASM47 = (() => { const r = rng(SEED47 + 700), L = []; [[1580, 9, 125], [1650, 8, 150], [1730, 7, 175], [1830, 6, 200]].forEach(([y, n, gap], row) => {
  for (let i = 0; i < n; i++) { const x = 540 + (i - (n - 1) / 2) * gap + (r() - 0.5) * 40; if (row < 2 && Math.abs(x - 540) < 150) continue; L.push([x, y + (r() - 0.5) * 20, (i * 3 + row * 2) % ISR47.length, r() * 9]); } });
  return L; })();
// a walking caravan (desert crossing): people and a few camels walking right, steps driven by the distance
function caravan47(push, T, dist, o = {}) { const y0 = o.y || 1640; const L = o.list || [[0, 0, 'M'], [-150, 20, 0], [-260, -30, 8], [-370, 30, 2], [-480, -10, 'C'], [-640, 24, 9], [-760, -24, 4], [-880, 12, 6], [-1010, -6, 'C'], [-1150, 30, 1], [-1260, -20, 3]];
  L.forEach(([dx, dy, f], i) => { const y = y0 + dy, h = hY47(y), x = (o.x0 || 0) + dx + dist;
    push(y, c => { if (f === 'M') fig(c, MUSA47, { x, y, h, dir: 1, t: T + 7, light: 1.05, wind: 0.45, staff: true, walk: stepOf(dist, h), veilGlow: 0.3 });
      else if (f === 'C') camel(c, x, y, h / 300 * 1.05, '#b08a5e', camelT(dist, h / 300 * 1.05) + i * 0.6, 1, i % 2 ? '#7a3a2a' : '#3a4a6a');
      else fig(c, ISR47[f], { x, y, h, dir: 1, t: T + i, light: o.light === undefined ? 0.9 : o.light, wind: 0.4, ink: 0.6, walk: stepOf(dist, h) + i * 0.13, child: i === 7, armUp: o.shadeEyes && i % 3 === 1 ? 0.55 : 0 }); }); }); }

// ---------- the twelve springs counter (repère de l'histoire)
function drop47(c, x, y, r, k) { c.save(); c.translate(x, y); const g = c.createLinearGradient(0, -r * 1.6, 0, r);
  g.addColorStop(0, k > 0 ? mix('#4a4a5a', '#d8f4ff', k) : '#4a4a5a'); g.addColorStop(1, k > 0 ? mix('#2a2a36', '#3a9ad0', k) : '#2a2a36'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -r * 1.7); c.bezierCurveTo(r * 0.35, -r * 0.9, r, -r * 0.3, r, r * 0.15); c.arc(0, r * 0.15, r, 0, Math.PI); c.bezierCurveTo(-r, -r * 0.3, -r * 0.35, -r * 0.9, 0, -r * 1.7); c.fill();
  c.strokeStyle = k > 0.5 ? 'rgba(255,255,255,0.8)' : 'rgba(255,240,210,0.35)'; c.lineWidth = 2; c.stroke();
  if (k > 0.5) { c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.ellipse(-r * 0.35, -r * 0.1, r * 0.18, r * 0.32, 0.3, 0, 6.283); c.fill(); }
  c.restore(); }
function springs47(c, n, a, y = 690, lbl = 'LES DOUZE SOURCES') { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.5)'; c.beginPath(); c.roundRect(70, y - 72, 940, 168, 28); c.fill();
  textGlow(c, lbl, W / 2, y - 38, '600 28px Lora', '#fbe7c6', 0.95, '#000', 10);
  for (let i = 0; i < 12; i++) { const x = 130 + i * 74, k = clamp(n - i), pop = k > 0 && k < 1 ? 1 + 0.3 * Math.sin(Math.PI * k) : 1; drop47(c, x, y + 30, 17 * pop, k);
    if (k > 0.5) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y + 26, 30, '#c8ecff', 0.25 * k); c.restore(); } }
  const num = Math.floor(clamp(n, 0, 12) + 0.001); textGlow(c, String(num), W - 120, y - 38, '700 34px Lora', '#f6c453', 0.95 * (num > 0 ? 1 : 0), '#000', 10);
  c.restore(); }

// ---------- close-ups
// the thirst: cracked earth at ground level, an empty water skin, a clay cup on its side; water 0→1 = water flows in between the cracks
function dryClose47(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx || 540, o.cy || 960); T += 100; const wat = clamp(o.water || 0);
  sky0(c, skyStops(o.sky || 'day', o.to, o.k || 0));
  if (o.sunA) bigSun30(c, o.sunX || 760, o.sunY || 560, 60, '#fff2c8', o.sunA);
  blurLayer(c, 7, bc => { sinai34(bc, T, 0, '#f4dcc0', 0); bc.fillStyle = '#d8b488'; bc.fillRect(-2600, 1240, 6300, 400); camp19(bc, T, 1250, { light: 1 }); }, 1);
  const g = c.createLinearGradient(0, 1300, 0, H + 200); g.addColorStop(0, '#d2aa7c'); g.addColorStop(1, '#8a6240'); c.fillStyle = g; c.fillRect(-600, 1300, 2300, 1400);
  // irregular plates of dried mud (staggered rows, jittered, with gaps); water fills the gaps from the far side toward us (wat)
  const yw = 1300 + clamp(wat * 1.3) * 820, crack = '#3a2212';
  c.fillStyle = crack; c.fillRect(-600, 1300, 2300, 1400);
  if (wat > 0) { const wg = c.createLinearGradient(0, 1300, 0, yw); wg.addColorStop(0, '#9ad4ee'); wg.addColorStop(0.85, '#4a96c4'); wg.addColorStop(1, '#2a6a96'); c.fillStyle = wg; c.fillRect(-600, 1300, 2300, yw - 1300); }
  const r = rng(SEED47 + 800); let y = 1306, j = 0;
  while (y < H + 260) { const d = (y - 1250) / 700, rh = 30 + d * 170, cw = 60 + d * 230; let x = -500 + (j % 2) * cw * 0.5 - r() * cw * 0.5;
    while (x < 1600) { const w = cw * (0.7 + r() * 0.6), g = 3 + d * 9, P = [];
      const sk = (r() - 0.5) * w * 0.5, corners = [[x + g + sk * 0.6, y + g * 0.5], [x + w - g + sk * 0.3, y + g * 0.5 + (r() - 0.5) * rh * 0.5], [x + w - g - sk * 0.4, y + rh - g * 0.4], [x + g - sk * 0.5, y + rh - g * 0.4 + (r() - 0.5) * rh * 0.5]].map(([px, py]) => [px + (r() - 0.5) * w * 0.3, py + (r() - 0.5) * rh * 0.3]);
      for (let k = 0; k < 4; k++) { const [x1, y1] = corners[k], [x2, y2] = corners[(k + 1) % 4]; for (let m = 0; m < 3; m++) { const u = m / 3; P.push([lerp(x1, x2, u) + (m ? (r() - 0.5) * g * 3 : 0), lerp(y1, y2, u) + (m ? (r() - 0.5) * g * 2.4 : 0)]); } }
      const tone = r(), wetK = wat > 0 ? clamp((yw - y) / 140) : 0;
      c.fillStyle = mix(mix('#c8986a', '#e2bc8c', tone), '#8a6a50', wetK * 0.55); c.beginPath(); P.forEach(([px, py], k) => k ? c.lineTo(px, py) : c.moveTo(px, py)); c.closePath(); c.fill();
      c.strokeStyle = hexA('#fff2dc', 0.35); c.lineWidth = 1 + d * 2; c.beginPath(); P.slice(9).concat([P[0], P[1], P[2], P[3]]).forEach(([px, py], k) => k ? c.lineTo(px, py) : c.moveTo(px, py)); c.stroke(); // lit upper-left rim
      c.strokeStyle = hexA('#2a160a', 0.45); c.lineWidth = 1.5 + d * 3; c.beginPath(); P.slice(3, 10).forEach(([px, py], k) => k ? c.lineTo(px, py) : c.moveTo(px, py)); c.stroke(); // curled shaded edge
      x += w; }
    y += rh; j++; }
  if (wat > 0) { for (let k = 0; k < 22; k++) { const q = (T * 0.25 + k / 22) % 1, xx = ((k * 211) % 1300) - 100, yy = 1310 + q * (yw - 1310); if (yy > yw) continue; c.fillStyle = hexA('#ffffff', 0.55 * Math.sin(Math.PI * q)); c.beginPath(); c.ellipse(xx, yy, 18 + q * 40, 2 + q * 4, 0, 0, 6.283); c.fill(); }
    if (wat > 0.6) { c.save(); c.globalAlpha = clamp((wat - 0.6) * 2.5) * 0.45; const wg = c.createLinearGradient(0, 1300, 0, H); wg.addColorStop(0, '#a8dcf2'); wg.addColorStop(1, '#3a86b8'); c.fillStyle = wg; c.fillRect(-600, 1300, 2300, 1400); c.restore(); } }
  // the empty water skin and the cup
  if (o.skin !== false) { c.save(); c.translate(330, 1790); c.rotate(-0.08); const sk = c.createLinearGradient(0, -90, 0, 20); sk.addColorStop(0, '#9a6a40'); sk.addColorStop(1, '#4a2e18'); c.fillStyle = 'rgba(20,10,4,0.35)'; c.beginPath(); c.ellipse(10, 18, 200, 22, 0, 0, 6.283); c.fill();
    c.fillStyle = sk; c.beginPath(); c.moveTo(-180, 10); c.quadraticCurveTo(-190, -60, -120, -70); c.quadraticCurveTo(-20, -40, 60, -64); c.quadraticCurveTo(150, -84, 170, -40); c.quadraticCurveTo(186, 0, 150, 14); c.quadraticCurveTo(0, 26, -180, 10); c.fill();
    c.strokeStyle = hexA('#2a160a', 0.6); c.lineWidth = 3; c.beginPath(); c.moveTo(-120, -50); c.quadraticCurveTo(-60, -20, -10, -40); c.moveTo(20, -30); c.quadraticCurveTo(80, -10, 140, -36); c.moveTo(-150, 0); c.quadraticCurveTo(0, -12, 150, 4); c.stroke(); // wrinkles: empty
    c.fillStyle = '#3a2210'; c.beginPath(); c.ellipse(-188, -10, 18, 26, 0.3, 0, 6.283); c.fill(); c.strokeStyle = '#c8a070'; c.lineWidth = 4; c.beginPath(); c.moveTo(-178, -32); c.lineTo(-170, 10); c.stroke(); // neck tie
    c.restore();
    c.save(); c.translate(820, 1830); c.rotate(1.35); const cg = c.createLinearGradient(-50, 0, 50, 0); cg.addColorStop(0, '#7a4428'); cg.addColorStop(0.5, '#c07a4a'); cg.addColorStop(1, '#6a3a20'); c.fillStyle = cg;
    c.beginPath(); c.moveTo(-46, -60); c.lineTo(46, -60); c.quadraticCurveTo(40, 40, 28, 54); c.lineTo(-28, 54); c.quadraticCurveTo(-40, 40, -46, -60); c.fill(); c.fillStyle = '#3a1c0c'; c.beginPath(); c.ellipse(0, -60, 46, 12, 0, 0, 6.283); c.fill(); c.restore(); }
  heat47(c, T, o.heat || 0, 1310);
  if (o.harsh) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = `rgba(255,236,200,${0.12 * o.harsh})`; c.fillRect(0, 0, W, H); c.restore(); }
  c.setTransform(1, 0, 0, 1, 0, 0); }

// the manna at dawn: a desert shrub's twigs covered with white beads that glisten; a wooden bowl that fills (fill 0..1)
function mannaClose47(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx || 540, o.cy || 960); T += 100;
  sky0(c, skyStops('dawn', 'gold', 0.3));
  bigSun30(c, 780, 1180, 50, '#ffd6a0', 0.8);
  blurLayer(c, 8, bc => { sinai34(bc, T, 0, '#f8d8c0', 0); bc.fillStyle = '#d8b08a'; bc.fillRect(-2600, 1240, 6300, 400); camp19(bc, T, 1250, { light: 0.9 }); manna47(bc, T, 1, 0); }, 1);
  const g = c.createLinearGradient(0, 1380, 0, H + 100); g.addColorStop(0, '#caa47c'); g.addColorStop(1, '#7a5638'); c.fillStyle = g; c.fillRect(-600, 1400, 2300, 1000);
  c.fillStyle = 'rgba(255,240,220,0.15)'; c.fillRect(-600, 1400, 2300, 20);
  const r = rng(SEED47 + 900); for (let i = 0; i < 240; i++) { const q = Math.pow(r(), 1.2), y = 1420 + q * 520, x = -100 + r() * 1300, sz = 2 + q * 7; c.fillStyle = hexA('#fffaf2', 0.9); c.beginPath(); c.ellipse(x, y, sz, sz * 0.6, 0, 0, 6.283); c.fill();
    if (r() > 0.85) star4(c, x, y - 2, sz * (2 + Math.sin(T * 3 + i)), '#ffffff', 0.6 + 0.4 * Math.sin(T * 2 + i)); }
  // twigs (from the left and right edges) with beads
  const twig = (x0, y0, ang, len, w, seed, dep = 0) => { const rr = rng(seed), x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len;
    c.strokeStyle = '#4a3020'; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 + (rr() - 0.5) * 40, (y0 + y1) / 2 + (rr() - 0.5) * 40, x1, y1); c.stroke();
    for (let k = 0; k < len / 22; k++) { const u = rr(), bx = lerp(x0, x1, u) + (rr() - 0.5) * 8, by = lerp(y0, y1, u) + (rr() - 0.5) * 8, br = 3 + rr() * 5 + w * 0.2;
      const bg = c.createRadialGradient(bx - br * 0.3, by - br * 0.3, 0.5, bx, by, br); bg.addColorStop(0, '#ffffff'); bg.addColorStop(1, '#e8dcc4'); c.fillStyle = bg; c.beginPath(); c.arc(bx, by + br * 0.2, br, 0, 6.283); c.fill();
      if (rr() > 0.7) star4(c, bx - br * 0.3, by - br * 0.3, br * (1.4 + 0.8 * Math.sin(T * 3 + k + seed)), '#ffffff', 0.8); }
    if (dep < 2) for (let k = 0; k < 3; k++) twig(lerp(x0, x1, 0.3 + k * 0.25), lerp(y0, y1, 0.3 + k * 0.25), ang + (rr() - 0.5) * 1.6, len * 0.5, w * 0.6, seed * 3 + k, dep + 1); };
  const sw = Math.sin(T * 0.8) * 0.03;
  twig(-40, 1640, -0.55 + sw, 520, 14, 11); twig(-60, 1240, 0.2 + sw, 420, 11, 12); twig(1120, 1560, -2.6 - sw, 480, 13, 13); twig(1120, 1250, 3.0 - sw, 360, 10, 14);
  // the bowl
  const fill = clamp(o.fill === undefined ? 0.4 : o.fill), bx = 560, by = 1700;
  c.fillStyle = 'rgba(20,10,4,0.4)'; c.beginPath(); c.ellipse(bx + 10, by + 70, 220, 26, 0, 0, 6.283); c.fill();
  const wg = c.createLinearGradient(bx - 200, 0, bx + 200, 0); wg.addColorStop(0, '#5a361c'); wg.addColorStop(0.45, '#a8703e'); wg.addColorStop(1, '#4a2a14'); c.fillStyle = wg;
  c.beginPath(); c.moveTo(bx - 200, by - 20); c.quadraticCurveTo(bx - 190, by + 70, bx, by + 74); c.quadraticCurveTo(bx + 190, by + 70, bx + 200, by - 20); c.closePath(); c.fill();
  c.fillStyle = '#3a200e'; c.beginPath(); c.ellipse(bx, by - 20, 200, 34, 0, 0, 6.283); c.fill();
  if (fill > 0) { c.save(); c.beginPath(); c.ellipse(bx, by - 20, 192, 30, 0, 0, 6.283); c.clip(); const mh = fill * 40; const mg = c.createRadialGradient(bx - 40, by - 30 - mh, 10, bx, by - 10, 220); mg.addColorStop(0, '#ffffff'); mg.addColorStop(1, '#e0d2b4'); c.fillStyle = mg;
    c.beginPath(); c.ellipse(bx, by - 10, 196, 30 + mh, 0, Math.PI, 0); c.fill(); c.restore();
    const rr = rng(SEED47 + 950); for (let k = 0; k < 40 * fill; k++) { const x = bx + (rr() - 0.5) * 340, y = by - 20 - rr() * 30 * fill; c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.arc(x, y, 3 + rr() * 3, 0, 6.283); c.fill(); } }
  c.strokeStyle = hexA('#e0b07a', 0.6); c.lineWidth = 4; c.beginPath(); c.ellipse(bx, by - 20, 200, 34, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
  if (o.falling) { for (let k = 0; k < 10; k++) { const q = (T * 0.9 + k / 10) % 1, x = bx - 140 + k * 30 + Math.sin(k * 7) * 20, y = lerp(1280, by - 30, q); c.fillStyle = hexA('#ffffff', 0.9 * Math.sin(Math.PI * q)); c.beginPath(); c.arc(x, y, 4, 0, 6.283); c.fill(); } }
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 780, 1180, 600, '#ffd8a8', 0.16); c.restore();
  c.setTransform(1, 0, 0, 1, 0, 0); }

// what they asked for (Al-Baqara 61): greens, cucumbers, garlic, lentils, onions on a woven mat — appearing one by one (k = {veg, cuc, gar, len, oni})
function onion47(c, x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.rot || 0);
  c.fillStyle = 'rgba(20,10,4,0.35)'; c.beginPath(); c.ellipse(4, 54, 64, 12, 0, 0, 6.283); c.fill();
  if (o.cut) { const g = c.createRadialGradient(-10, -6, 4, 0, 4, 62); g.addColorStop(0, '#fff4ec'); g.addColorStop(1, '#e8c0c8'); c.fillStyle = '#8a2a3a'; c.beginPath(); c.ellipse(0, 6, 62, 54, 0, 0, 6.283); c.fill();
    c.fillStyle = g; c.beginPath(); c.ellipse(0, 6, 56, 48, 0, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(160,60,90,0.55)'; c.lineWidth = 2.2; for (let k = 1; k < 7; k++) { c.beginPath(); c.ellipse(0, 6 + k * 1.5, 56 - k * 8, 48 - k * 7, 0, 0, 6.283); c.stroke(); }
    c.restore(); return; }
  const g = c.createRadialGradient(-20, -16, 6, 0, 6, 70); g.addColorStop(0, '#e89a6a'); g.addColorStop(0.5, '#a8443a'); g.addColorStop(1, '#5a1a1e'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -64); c.bezierCurveTo(20, -50, 64, -24, 62, 12); c.bezierCurveTo(60, 48, 24, 58, 0, 58); c.bezierCurveTo(-24, 58, -60, 48, -62, 12); c.bezierCurveTo(-64, -24, -20, -50, 0, -64); c.fill();
  c.strokeStyle = 'rgba(70,16,20,0.45)'; c.lineWidth = 2; [-36, -14, 12, 34].forEach(k => { c.beginPath(); c.moveTo(0, -60); c.quadraticCurveTo(k * 1.6, 0, k * 0.5, 56); c.stroke(); });
  c.strokeStyle = 'rgba(255,220,190,0.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-26, -30); c.quadraticCurveTo(-46, 0, -34, 30); c.stroke();
  c.strokeStyle = '#8a6a3a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -62); c.quadraticCurveTo(6, -80, 2, -92); c.stroke(); // dry neck
  c.strokeStyle = '#d8c09a'; c.lineWidth = 1.6; for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(k * 2, 58); c.lineTo(k * 5, 68); c.stroke(); } // roots
  c.restore(); }
function vegMat47(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx || 540, o.cy || 1100); T += 100; const k = o.k || {}, K = n => ease(clamp(k[n] || 0));
  // warm, dreamy background (their memory of Egypt's markets: soft out-of-focus stalls)
  const bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#3a2418'); bg.addColorStop(0.5, '#7a4a2a'); bg.addColorStop(1, '#2a160c'); c.fillStyle = bg; c.fillRect(-600, -400, 2300, 2900);
  blurLayer(c, 16, bc => { for (let i = 0; i < 9; i++) { const x = -60 + i * 150; bc.fillStyle = ['#a85a2a', '#6a7a3a', '#c8a050', '#8a3a2a'][i % 4]; bc.beginPath(); bc.ellipse(x, 1030, 90, 50, 0, 0, 6.283); bc.fill();
    bc.fillStyle = 'rgba(240,200,140,0.5)'; bc.fillRect(x - 70, 860, 140, 16); } bc.save(); bc.globalCompositeOperation = 'lighter'; glow(bc, 540, 760, 700, '#ffc070', 0.35); bc.restore(); }, 1);
  // the mat in perspective
  c.save(); const mg = c.createLinearGradient(0, 1150, 0, 2000); mg.addColorStop(0, '#b88a4e'); mg.addColorStop(1, '#6a4a24'); c.fillStyle = mg;
  c.beginPath(); c.moveTo(80, 1150); c.lineTo(1000, 1150); c.lineTo(1300, 2100); c.lineTo(-220, 2100); c.closePath(); c.fill(); c.clip();
  for (let j = 0; j < 30; j++) { const y0 = 1150 + Math.pow(j / 30, 1.5) * 950, y1 = 1150 + Math.pow((j + 1) / 30, 1.5) * 950; c.fillStyle = j % 2 ? 'rgba(60,36,14,0.16)' : 'rgba(255,230,180,0.08)'; c.fillRect(-300, y0, 1700, y1 - y0); }
  c.strokeStyle = 'rgba(60,36,14,0.18)'; c.lineWidth = 1.5; for (let i = -14; i <= 14; i++) { c.beginPath(); c.moveTo(540 + i * 34, 1150); c.lineTo(540 + i * 58, 2100); c.stroke(); } c.restore();
  c.save(); c.translate(540, 1420); c.scale(1.45, 1.45); c.translate(-540, -1420);
  // greens (a bunch of leeks / herbs)
  if (K('veg') > 0) { c.save(); c.globalAlpha = K('veg'); c.translate(250, 1345 - 30 * (1 - K('veg'))); c.rotate(1.2); c.scale(0.85, 0.85); for (let i = 0; i < 9; i++) { const a = -1.9 + i * 0.12; c.strokeStyle = mix('#3a6a2a', '#8ab050', i / 9); c.lineWidth = 16; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 40); c.quadraticCurveTo(Math.cos(a) * 120, -40 + Math.sin(a) * 40, Math.cos(a) * 200 + 40, Math.sin(a) * 180); c.stroke(); }
    c.fillStyle = '#e8e0c0'; c.fillRect(-14, 20, 40, 60); c.strokeStyle = '#8a6a3a'; c.lineWidth = 6; c.beginPath(); c.moveTo(-16, 46); c.lineTo(28, 46); c.stroke(); c.restore(); }
  // cucumbers (long, ribbed)
  if (K('cuc') > 0) { c.save(); c.globalAlpha = K('cuc'); [[640, 1270, -0.18], [700, 1310, -0.1]].forEach(([x, y, a], i) => { c.save(); c.translate(x, y - 30 * (1 - K('cuc'))); c.rotate(a);
    const g = c.createLinearGradient(0, -26, 0, 26); g.addColorStop(0, '#9ac070'); g.addColorStop(0.5, '#4a7a30'); g.addColorStop(1, '#2a4a1a'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 170, 26, 0, 0, 6.283); c.fill();
    c.strokeStyle = 'rgba(220,240,180,0.45)'; c.lineWidth = 2; for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(-160, k * 10); c.quadraticCurveTo(0, k * 14, 160, k * 10); c.stroke(); } c.restore(); }); c.restore(); }
  // garlic heads
  if (K('gar') > 0) { c.save(); c.globalAlpha = K('gar'); [[290, 1450, 1], [390, 1490, 0.85]].forEach(([x, y, s]) => { c.save(); c.translate(x, y - 30 * (1 - K('gar'))); c.scale(s, s);
    c.fillStyle = 'rgba(20,10,4,0.3)'; c.beginPath(); c.ellipse(0, 46, 60, 10, 0, 0, 6.283); c.fill();
    for (let k = -2; k <= 2; k++) { const g = c.createLinearGradient(k * 20 - 20, 0, k * 20 + 20, 0); g.addColorStop(0, '#d8ccb8'); g.addColorStop(0.5, '#fbf6ee'); g.addColorStop(1, '#c0b098'); c.fillStyle = g; c.beginPath(); c.ellipse(k * 18, 4, 24, 42, k * 0.12, 0, 6.283); c.fill(); }
    c.strokeStyle = 'rgba(150,110,140,0.5)'; c.lineWidth = 2; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(k * 18, -36); c.quadraticCurveTo(k * 22, 4, k * 16, 44); c.stroke(); }
    c.strokeStyle = '#c8b898'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -38); c.lineTo(4, -64); c.stroke(); c.restore(); }); c.restore(); }
  // lentils in a clay bowl
  if (K('len') > 0) { c.save(); c.globalAlpha = K('len'); c.translate(780, 1440 - 30 * (1 - K('len')));
    c.fillStyle = 'rgba(20,10,4,0.35)'; c.beginPath(); c.ellipse(6, 60, 150, 18, 0, 0, 6.283); c.fill();
    const bg2 = c.createLinearGradient(-140, 0, 140, 0); bg2.addColorStop(0, '#6a3218'); bg2.addColorStop(0.5, '#b0643a'); bg2.addColorStop(1, '#5a2a14'); c.fillStyle = bg2; c.beginPath(); c.moveTo(-140, -10); c.quadraticCurveTo(-130, 60, 0, 64); c.quadraticCurveTo(130, 60, 140, -10); c.fill();
    c.fillStyle = '#c87a3a'; c.beginPath(); c.ellipse(0, -10, 140, 30, 0, 0, 6.283); c.fill(); const rr = rng(SEED47 + 990); for (let i = 0; i < 160; i++) { const a = rr() * 6.283, d = Math.sqrt(rr()); c.fillStyle = rr() > 0.5 ? '#d88a4a' : '#a85a2a'; c.beginPath(); c.ellipse(Math.cos(a) * d * 128, -12 + Math.sin(a) * d * 24, 5, 3.4, rr() * 3, 0, 6.283); c.fill(); }
    c.restore(); }
  // onions: the last, the biggest
  if (K('oni') > 0) { const s = 1 + 0.35 * ease(clamp(o.big || 0)), a = K('oni'), y0 = 1400 - 40 * (1 - a); c.save(); c.globalAlpha = a; onion47(c, 480, y0 + 150, 0.95 * s, { rot: -0.1 }); onion47(c, 600, y0 + 170, 1.05 * s, { rot: 0.08 }); onion47(c, 545, y0 + 250, 0.95 * s, { cut: true }); c.restore(); }
  c.restore();
  const v = c.createRadialGradient(540, 1350, 300, 540, 1300, 1100); v.addColorStop(0, 'rgba(10,4,2,0)'); v.addColorStop(1, 'rgba(10,4,2,0.6)'); c.fillStyle = v; c.fillRect(-600, -400, 2300, 2900);
  if (o.dim) { c.fillStyle = `rgba(20,14,10,${0.45 * o.dim})`; c.fillRect(-600, -400, 2300, 2900); }
  c.setTransform(1, 0, 0, 1, 0, 0); }

// ---------- the hero frame (first and last image): golden light, the twelve jets gushing from the rock, Moussa with his staff on the left,
// the tribes rushing to the water, the cloud above
const HERO47 = { sky: 'gold', to: 'day', k: 0.25, sunA: 0.7, sunX: 880, sunY: 1000, z: 1.12, cx: 540, cy: 1250, n: 12, flow: 1, wet: 1, cloud: { x: 420, y: 560, a: 0.9, s: 0.9 }, shade: 0.35 };
function heroItems47(T, o = {}) { return push => { musaAt47(push, T, { x: 200, y: 1590 });
  tribes47(push, T, { joy: o.joy === undefined ? 1 : o.joy, only: o.only || (i => END47[i][1] < 1600 || i === 2 || i === 3) });
  people47(push, T, [[880, 1620, 5, { armUp: 0.9 }], [990, 1690, 9, { armUp: 0.7 }], [60, 1650, 2, { armUp: 0.8 }]], { face: 540 }); }; }
function hero47(c, T, o = {}) { tih47(c, T, NX47(HERO47, { items: heroItems47(T, o) }, o)); }
function hookTexts47(c, a) { if (a <= 0) return; quote2(c, 'D\'UN SEUL ROCHER…', 'DOUZE SOURCES', a, 260, 80, 100); seriesTag47(c, a); }
