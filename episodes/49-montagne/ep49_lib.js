
// =====================================================================================================================
// ---------- episode 49: the mountain that crumbled — Moussa's appointment (Al-A'raf 142-145, Ta-Ha 83-84; Al-Qiyama 22-23, Bukhari 554) · « Histoires du Coran »
// Moussa and Harun = white silhouettes, faces hidden by a veil of white light (MUSA49, HARUN49). The Children of Israel are faceless.
// Allah is NEVER depicted: His speech and His manifestation to the mountain = light only (no form, no figure) + calligraphy.
// The Prophet Muhammad ﷺ is never depicted (the hadith = the full moon + calligraphy). The fast during the 30 nights = according to the exegetes.
// Central set (revisited in almost every scene): the summit ledge where Moussa stands, facing the great peak across a gorge (tur49);
// recurring motif: the peak (intact -> crumbling -> levelled) and the night sky; marker that moves forward: the 40 nights (nights49).
const NX49 = (...a) => Object.assign({}, ...a);
const SEED49 = 4900;
const MUSA49 = Object.assign({}, MUSA, { veilGlow: 0.3 });
const HARUN49 = Object.assign({}, HARUN39, { veilGlow: 0.28 });
const PEAK49 = { x: 760, y: 1470, s: 1.0 };                 // the mountain he is told to look at (base hidden behind the crags)
const MX49 = 300;                                           // where Moussa stands on the ledge
function seriesTag49(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 49', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText49(c, a) { ctaText29(c, a); }
const quote49 = quote42;

// the full moon (« as you see this moon », Bukhari 554): disc with soft grey seas, halo
function fullMoon49(c, x, y, r, a = 1) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, r * 4.5, '#d8e4ff', 0.25 * a); glow(c, x, y, r * 1.8, '#fff6e0', 0.25 * a); c.restore();
  c.save(); c.globalAlpha = a; const g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#fffbee'); g.addColorStop(1, '#e8dcc4'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill();
  c.clip(); [[-0.3, -0.25, 0.32], [0.2, -0.35, 0.22], [0.25, 0.1, 0.3], [-0.15, 0.35, 0.2], [-0.45, 0.15, 0.14]].forEach(([dx, dy, rr]) => { const gg = c.createRadialGradient(x + dx * r, y + dy * r, 0, x + dx * r, y + dy * r, rr * r); gg.addColorStop(0, 'rgba(150,140,130,0.4)'); gg.addColorStop(1, 'rgba(150,140,130,0)'); c.fillStyle = gg; c.fillRect(x - r, y - r, 2 * r, 2 * r); });
  c.restore(); }
// ---------- the summit ledge (near ground where Moussa stands): a granite shoulder, rising a little to the left
const ledgeY49 = x => 1640 + (noise1(x * 0.0035, SEED49 + 1) - 0.5) * 46 - Math.max(0, 40 - x) * 0.28;
function ledge49(c, T, nt, lit, o = {}) {
  const col = mix('#7a5a4c', '#221c28', nt * 0.85), lt = mix(col, o.litCol || '#ffd8b0', 0.3 * lit), dk = mix(col, '#08060a', 0.55);
  const path = () => { c.beginPath(); c.moveTo(-1600, H + 1600); for (let x = -1600; x <= 2700; x += 14) c.lineTo(x, ledgeY49(x)); c.lineTo(2700, H + 1600); c.closePath(); };
  const g = c.createLinearGradient(0, 1560, 0, H + 300); g.addColorStop(0, lt); g.addColorStop(0.18, col); g.addColorStop(1, dk);
  path(); c.fillStyle = g; c.fill();
  c.save(); path(); c.clip();
  const r = rng(SEED49 + 2); c.lineCap = 'round';
  for (let k = 0; k < 9; k++) { const yy = 1690 + k * k * 9; c.strokeStyle = hexA(k % 2 ? dk : lt, 0.18); c.lineWidth = 2 + k * 0.4; c.beginPath(); // strata
    for (let x = -1600; x <= 2700; x += 40) { const v = yy + Math.sin(x * 0.004 + k * 1.7) * (6 + k * 2) + (noise1(x * 0.01, SEED49 + 10 + k) - 0.5) * 14; x === -1600 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); }
  for (let i = 0; i < 40; i++) { const x = -900 + r() * 2900, y0 = ledgeY49(x) + 20 + r() * 80, len = 60 + r() * 220; c.strokeStyle = hexA(dk, 0.35); c.lineWidth = 1.5 + r() * 2.5; // cracks
    c.beginPath(); c.moveTo(x, y0); c.lineTo(x + (r() - 0.5) * 40, y0 + len * 0.5); c.lineTo(x + (r() - 0.5) * 70, y0 + len); c.stroke(); }
  for (let i = 0; i < 70; i++) { const x = -900 + r() * 2900, q = r(), y = ledgeY49(x) + 6 + q * 360, w = 6 + q * 26; // loose stones, lying ON the rock
    c.fillStyle = hexA(r() > 0.5 ? lt : dk, 0.5); c.beginPath(); c.moveTo(x - w, y); c.lineTo(x - w * 0.3, y - w * 0.6); c.lineTo(x + w * 0.8, y - w * 0.4); c.lineTo(x + w, y); c.closePath(); c.fill(); }
  c.restore();
  c.strokeStyle = hexA(mix(lt, '#ffffff', 0.2), 0.55); c.lineWidth = 3; c.beginPath(); for (let x = -1600; x <= 2700; x += 14) { const v = ledgeY49(x) + 1; x === -1600 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); // lit rim
  [[-180, 0.9], [980, 1.1], [1260, 0.8]].forEach(([x, k], i) => shrub(c, x, ledgeY49(x) + 2, k, mix('#6a6a3a', '#1a1e1c', nt * 0.85), T, 7 + i));
}

// ---------- the great peak: profile that can crumble (o.crumble 0 -> 1 = the summit sinks and breaks up), lit from the left,
// o.manif = the light that comes down on it (light only, never a form), o.dust (cloud), o.fall (rocks rolling down while it crumbles)
function peakPts49(x, y, s, cr) {
  const n = 140, w = 1250 * s, H0 = 920 * s, pts = [];
  const pk = (q, c0, wd, hh) => hh * Math.pow(Math.max(0, 1 - Math.abs(q - c0) / wd), 1.15);
  for (let i = 0; i <= n; i++) { const q = i / n, env = Math.max(pk(q, 0.5, 0.5, 1), pk(q, 0.38, 0.2, 0.74), pk(q, 0.63, 0.22, 0.66), pk(q, 0.15, 0.17, 0.34), pk(q, 0.86, 0.16, 0.32));
    const bell = Math.pow(Math.max(0, 1 - Math.abs(q - 0.5) / 0.5), 0.6), fall = 1 - cr * 0.64 * bell;
    const v = env * H0 * (0.86 + 0.14 * noise1(q * 9, SEED49 + 20)) * fall + (noise1(q * 60, SEED49 + 21) - 0.5) * 60 * s * Math.sqrt(env) * (1 - 0.6 * cr * bell)
      + (noise1(q * 11, SEED49 + 22) - 0.5) * 90 * s * cr * bell + (noise1(q * 34, SEED49 + 23) - 0.5) * 26 * s * cr * bell;
    pts.push([x - w / 2 + q * w, y - Math.max(0, v)]); }
  return pts;
}
function peakTop49(o = {}) { const p = peakPts49(PEAK49.x, PEAK49.y, PEAK49.s, clamp(o.crumble || 0)); let t = p[0]; p.forEach(q => { if (q[1] < t[1]) t = q; }); return t; }
function peak49(c, T, o = {}) {
  const { x, y, s } = PEAK49, cr = ease(clamp(o.crumble || 0)), nt = o.nt || 0, lit = o.lit === undefined ? 1 : o.lit;
  const pts = peakPts49(x, y, s, cr), n = pts.length - 1, w = 1250 * s;
  const col = mix('#7a4c40', '#2a2232', nt * 0.85), lt = mix(col, o.litCol || '#ffc8a0', 0.34 * lit), dk = mix(col, '#0a0408', 0.55);
  const path = () => { c.beginPath(); c.moveTo(x - w / 2, y + 400); pts.forEach(p => c.lineTo(p[0], p[1])); c.lineTo(x + w / 2, y + 400); c.closePath(); };
  const g = c.createLinearGradient(x - w * 0.3, 0, x + w * 0.35, 0); g.addColorStop(0, lt); g.addColorStop(0.5, col); g.addColorStop(1, dk);
  path(); c.fillStyle = g; c.fill();
  c.save(); path(); c.clip();
  const r = rng(SEED49 + 23); c.lineCap = 'round';
  for (let i = 0; i < 70; i++) { const q = 0.08 + r() * 0.84, p = pts[Math.round(q * n)], len = (180 + r() * 620) * s, dx = (q - 0.5) * 320 * s * r(); // gullies
    c.strokeStyle = hexA(r() > 0.3 ? dk : lt, 0.15 + r() * 0.16); c.lineWidth = (2 + r() * 7) * s;
    c.beginPath(); c.moveTo(p[0], p[1] + 8); c.bezierCurveTo(p[0] + dx * 0.3, p[1] + len * 0.35, p[0] + dx * 0.8, p[1] + len * 0.7, p[0] + dx, p[1] + len); c.stroke(); }
  for (let i = 0; i < 130; i++) { const q = r(), p = pts[Math.round(q * n)], by = p[1] + 30 + r() * 700 * s, bx = p[0] + (r() - 0.5) * 40, bw = (6 + r() * 20) * s; // blocks
    c.fillStyle = hexA(r() > 0.5 ? lt : dk, 0.18); c.beginPath(); c.moveTo(bx - bw, by); c.lineTo(bx - bw * 0.2, by - bw * 0.8); c.lineTo(bx + bw, by - bw * 0.2); c.lineTo(bx + bw * 0.5, by + bw * 0.3); c.closePath(); c.fill(); }
  if (cr > 0) { // the broken summit: a mantle of rubble and fresh pale scars where the rock gave way
    for (let i = 0; i < 160; i++) { const q = 0.22 + r() * 0.56, p = pts[Math.round(q * n)], bw = (5 + r() * 18) * s, by = p[1] + 6 + Math.pow(r(), 1.6) * 260 * s, bx = p[0] + (r() - 0.5) * 30;
      c.fillStyle = hexA(r() > 0.45 ? mix(lt, '#f0dcc8', 0.3) : dk, 0.5 * cr); c.beginPath(); c.moveTo(bx - bw, by); c.lineTo(bx - bw * 0.1, by - bw * 0.9); c.lineTo(bx + bw, by - bw * 0.1); c.lineTo(bx + bw * 0.3, by + bw * 0.4); c.closePath(); c.fill(); }
    const sg = c.createLinearGradient(0, pts[Math.round(n / 2)][1], 0, pts[Math.round(n / 2)][1] + 420 * s); sg.addColorStop(0, hexA(mix('#e8d0b8', '#5a5070', nt), 0.35 * cr)); sg.addColorStop(1, hexA('#e8d0b8', 0));
    c.fillStyle = sg; c.fillRect(x - w / 2, 0, w, H + 600); }
  const vg = c.createLinearGradient(0, y - 920 * s, 0, y + 60); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, hexA(o.haze || '#f0a878', 0.5)); c.fillStyle = vg; c.fillRect(x - w / 2, y - 1000 * s, w, 1500 * s);
  c.restore();
  c.strokeStyle = hexA(lt, 0.6); c.lineWidth = 3 * s; c.beginPath(); for (let i = 0; i <= n * 0.52; i++) { const p = pts[i]; i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); // lit crest
  let top = pts[0]; pts.forEach(p => { if (p[1] < top[1]) top = p; });
  // rocks rolling down the flanks while it crumbles (deterministic in the crumble value: nothing jumps between frames)
  if (o.fall) { const fr = rng(SEED49 + 30); for (let i = 0; i < 46; i++) { const q = 0.3 + fr() * 0.4, d0 = fr() * 0.55, side = q < 0.5 ? -1 : 1, sz = (8 + fr() * 20) * s, sp = 0.6 + fr() * 0.8;
      const k = clamp((o.fall - d0) / 0.45); if (k <= 0 || k >= 1) continue; const p = pts[Math.round(q * n)];
      const px = p[0] + side * k * (160 + fr() * 320) * s * sp, py = p[1] + k * k * (520 + fr() * 300) * s;
      c.save(); c.translate(px, py); c.rotate(k * 9 * side + i); c.fillStyle = mix(dk, '#2a1a14', 0.3); c.beginPath(); c.moveTo(-sz, 0); c.lineTo(-sz * 0.2, -sz * 0.8); c.lineTo(sz, -sz * 0.3); c.lineTo(sz * 0.6, sz * 0.5); c.closePath(); c.fill();
      c.fillStyle = hexA(lt, 0.5); c.beginPath(); c.moveTo(-sz, 0); c.lineTo(-sz * 0.2, -sz * 0.8); c.lineTo(0, -sz * 0.2); c.closePath(); c.fill(); c.restore();
      const tr = sz * 2.2, tg = c.createRadialGradient(px - side * 18 * s, py - 22 * s, 0, px - side * 18 * s, py - 22 * s, tr); tg.addColorStop(0, `rgba(200,180,160,${0.22 * (1 - k)})`); tg.addColorStop(1, 'rgba(200,180,160,0)');
      c.fillStyle = tg; c.fillRect(px - side * 18 * s - tr, py - 22 * s - tr, tr * 2, tr * 2); } }
  // the light that comes down on the mountain (no form): column + glow on the summit
  const m = o.manif || 0;
  if (m > 0) { c.save(); c.globalCompositeOperation = 'lighter';
    glow(c, top[0], top[1], 420 * s, '#fff2d6', 0.3 * m); glow(c, top[0], top[1] + 30, 150 * s, '#ffffff', 0.45 * m);
    [[120, 0.16], [220, 0.12], [340, 0.08]].forEach(([r0, al]) => { c.save(); c.translate(top[0], top[1] + 40 * s); c.scale(1, 7); glow(c, 0, -r0 * s * 0.9, r0 * s, '#fff8e8', al * m * 2); c.restore(); }); // a soft beam (no edges)
    c.restore(); rays(c, top[0], top[1], -Math.PI / 2, 6.28, 900 * s, 16, '#fff8e8', 0.05 * m, T, SEED49 + 31); }
  // the dust cloud (o.dust = density, o.spread = how far it has rolled)
  const du = o.dust || 0;
  if (du > 0) { const dr = rng(SEED49 + 40), sp = o.spread === undefined ? 0.5 : o.spread, dc = mix('#a89282', '#3e3a4c', nt * 0.8);
    for (let i = 0; i < 44; i++) { const q = 0.18 + dr() * 0.64, p = pts[Math.round(q * n)], drift = Math.sin(T * 0.3 + i) * 14;
      const px = p[0] + (q - 0.5) * sp * 900 * s + drift, py = p[1] + (dr() * 0.9 - 0.25) * 380 * s * (0.5 + sp), rr = (110 + dr() * 170) * s * (0.6 + sp);
      const gg = c.createRadialGradient(px, py, 0, px, py, rr); gg.addColorStop(0, hexA(dc, 0.24 * du)); gg.addColorStop(0.6, hexA(dc, 0.1 * du)); gg.addColorStop(1, hexA(dc, 0)); c.fillStyle = gg; c.fillRect(px - rr, py - rr, rr * 2, rr * 2); }
    for (let i = 0; i < 22; i++) { const u = dr() * 2 - 1, px = x + u * (300 + sp * 900) * s, py = y - 80 * s - dr() * 160 * s, rr = (160 + dr() * 200) * s * (0.6 + sp); // the billow rolling out at the foot
      const gg = c.createRadialGradient(px, py, 0, px, py, rr); gg.addColorStop(0, hexA(dc, 0.22 * du)); gg.addColorStop(1, hexA(dc, 0)); c.fillStyle = gg; c.fillRect(px - rr, py - rr, rr * 2, rr * 2); } }
  return top;
}

// ---------- the central set: the summit ledge facing the peak across the gorge.
// o: z cx cy shake; sky ('night' | 'dawn' | 'day' | 'gold') + to + k; ph = days and nights in time-lapse (0..n); moon {x, y, a, ph}; crumble, fall, dust, spread, manif;
//    light = soft column on the ledge (lightX); items(push) on the ledge, depth sorted; dark; tint; vision; fg (blurred rocks in front)
function tur49(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy || 1250; cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  let a = o.sky || 'night', b = o.to || null, k = o.k || 0, cyc = 0;
  if (o.ph !== undefined) { cyc = 0.5 - 0.5 * Math.cos(o.ph * 6.283); a = 'night'; b = 'day'; k = cyc; }
  const stop = SKY40[a][3][1], nt = o.ph !== undefined ? 1 - cyc : (a === 'night' ? 1 - (b ? k : 0) * 0.85 : (b === 'night' ? k : 0) + (a === 'dawn' ? 0.35 * (1 - k) : 0));
  sky40(c, a, b, k);
  depth40(c, 0.02, cx, cy, () => { if (nt > 0.3) { stars(c, T, 300, SEED49 + 3, [-800, -500, W + 1600, 1400], nt - 0.25); milkyWay(c, T, 0.6 * (nt - 0.3)); }
    if (o.ph !== undefined) { const sa = o.ph * 6.283; // the sun and the moon crossing in time-lapse
      const sx = 540 - Math.sin(sa) * 700, sy = 1180 - Math.max(0, -Math.cos(sa)) * 900; if (cyc > 0.15) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, sx, sy, 360, '#ffe0a0', 0.3 * cyc); c.restore(); sun(c, sx, sy, 40, '#fff0c0', cyc); }
      const mx = 540 + Math.sin(sa) * 700, my = 1180 - Math.max(0, Math.cos(sa)) * 900; if (nt > 0.3) moon(c, mx, my, 34, nt, 0.6); }
    if (o.moon) { if ((o.moon.ph || 0) >= 2) fullMoon49(c, o.moon.x, o.moon.y, o.moon.r || 40, o.moon.a === undefined ? 1 : o.moon.a); else moon(c, o.moon.x, o.moon.y, o.moon.r || 40, o.moon.a === undefined ? 1 : o.moon.a, o.moon.ph === undefined ? 0.5 : o.moon.ph); }
    if (o.sun) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, o.sun.x, o.sun.y, 600, '#ffc080', 0.4 * (o.sun.a || 1)); c.restore(); sun(c, o.sun.x, o.sun.y, 46, '#ffe2a8', o.sun.a || 1); } });
  const hz = mix('#e0a888', '#1c2648', nt), lit = 1 - nt * 0.7;
  depth40(c, 0.08, cx, cy, () => { ridgeW(c, 1290, 120, 0.0024, SEED49 + 4, mix('#8a7a9a', '#141a30', nt)); hazeW(c, 1310, 260, hz, 0.55);
    c.fillStyle = mix('#c8a890', '#1c2034', nt); c.fillRect(-2600, 1300, 6300, 500); hazeW(c, 1400, 120, hz, 0.4); });
  depth40(c, 0.18, cx, cy, () => { peak49(c, T, { crumble: o.crumble, fall: o.fall, dust: o.dust, spread: o.spread, manif: o.manif, nt, lit: lerp(0.3, 1, lit), haze: hz,
    litCol: nt > 0.5 ? '#8a98d0' : '#ffc8a0' }); hazeW(c, PEAK49.y - 20, 240, hz, 0.4); });
  depth40(c, 0.4, cx, cy, () => { crags(c, 1530, 110, SEED49 + 5, mix('#6a463c', '#1e1a2a', nt), { rim: `rgba(${nt > 0.5 ? '150,170,230' : '255,214,170'},0.3)`, light: lit, litCol: nt > 0.5 ? '#8a9ad0' : '#ffd8a8', gullies: 30, blocks: 40, x0: -2400, x1: W + 2400 });
    hazeWide(c, 1560, 110, hz, 0.4); });
  ledge49(c, T, nt, lit);
  const items = []; if (o.items) o.items((y, fn) => items.push([y, fn])); items.sort((p, q) => p[0] - q[0]).forEach(([, fn]) => fn(c));
  if (o.light) lightFromAbove(c, T, o.lightX === undefined ? MX49 : o.lightX, o.light, o.lightW || 260);
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 9, bc => { boulder(bc, -90, 2080, 420, 200, mix('#5a4038', '#120e16', nt * 0.85), SEED49 + 6); boulder(bc, 1180, 2100, 380, 170, mix('#5a4038', '#120e16', nt * 0.85), SEED49 + 7); }, 2);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (nt > 0.2) { c.fillStyle = `rgba(10,16,40,${0.18 * nt})`; c.fillRect(0, 0, W, H); const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.25, W / 2, H * 0.55, H * 0.78); v.addColorStop(0, 'rgba(2,4,12,0)'); v.addColorStop(1, `rgba(2,4,12,${0.5 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H); }
  if (o.dark) { c.fillStyle = `rgba(4,6,14,${o.dark})`; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  if (o.vision) visionFx34(c, o.vision);
}
// Moussa fallen unconscious on the rock (« he fell, struck down »): lying on his side, his arm stretched on the ground, the staff beside him,
// the head wrapped in its cloth (seen from behind) with the soft veil of light; h = height he would have standing
function fallen49(c, x, y, h, T, o = {}) { const s = h / 300, nt = o.nt || 0; c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s);
  c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(-10, 2, 190, 13, 0, 0, 6.283); c.fill();
  c.strokeStyle = '#4a2e18'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(-230, -4); c.lineTo(170, 4); c.stroke(); c.strokeStyle = '#8a5a34'; c.lineWidth = 4; c.stroke(); // the staff
  const g = c.createLinearGradient(0, -70, 0, 0); g.addColorStop(0, '#fbf8f0'); g.addColorStop(1, '#c8c0b0');
  c.fillStyle = g; c.beginPath(); c.moveTo(-80, -3); c.quadraticCurveTo(-96, -62, -40, -60); c.quadraticCurveTo(40, -72, 104, -40); c.quadraticCurveTo(132, -22, 122, -3); c.closePath(); c.fill(); // the robe
  c.strokeStyle = 'rgba(60,50,40,0.25)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-60, -40); c.quadraticCurveTo(10, -56, 92, -30); c.moveTo(-30, -14); c.quadraticCurveTo(30, -28, 110, -12); c.stroke();
  c.strokeStyle = '#d8b45a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-40, -60); c.quadraticCurveTo(40, -72, 104, -40); c.stroke(); // gold trim along the cloak
  c.fillStyle = '#c9a35a'; c.fillRect(6, -62, 12, 58); // belt
  c.fillStyle = '#7a5434'; c.beginPath(); c.ellipse(124, -6, 9, 6, 0, 0, 6.283); c.fill(); // sandal
  // arm stretched on the ground beyond the head: sleeve + hand
  c.fillStyle = '#ece6da'; c.beginPath(); c.moveTo(-56, -50); c.quadraticCurveTo(-120, -30, -168, -16); c.lineTo(-166, -2); c.quadraticCurveTo(-110, -6, -60, -18); c.closePath(); c.fill();
  c.fillStyle = '#c49470'; c.beginPath(); c.ellipse(-180, -8, 14, 8, -0.1, 0, 6.283); c.fill();
  // head wrapped in the cloth, lying on the rock
  c.fillStyle = '#efe9dc'; c.beginPath(); c.ellipse(-104, -28, 30, 25, -0.25, 0, 6.283); c.fill();
  c.strokeStyle = 'rgba(80,70,60,0.3)'; c.lineWidth = 2.5; c.beginPath(); c.arc(-104, -28, 18, -2.2, 0.4); c.moveTo(-80, -16); c.quadraticCurveTo(-60, -8, -50, -4); c.stroke();
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, -108, -30, 60, '#fff6dc', 0.42); c.restore();
  c.restore(); }
// Moussa on the ledge (feet on the rock). o: x, h, pose, dir, reach, armUp, dua, walk, light, rim, tablets (held against the chest)
function musa49(push, T, o = {}) { const x = o.x === undefined ? MX49 : o.x, y = ledgeY49(x) + 4, h = o.h || 380;
  if (o.pose === 'fallen') { push(y, c => fallen49(c, x, y, h, T, o)); return; }
  push(y, c => { const f = { x, y, h, dir: o.dir || 1, t: T, light: o.light === undefined ? 0.85 : o.light, wind: o.wind === undefined ? 0.5 : o.wind, ink: 0.7, pose: o.pose || 'stand',
      reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua, walk: o.walk, staff: o.staff };
    if (o.lean) lean(c, x, y, o.lean, () => fig(c, MUSA49, f)); else fig(c, MUSA49, f);
    if (o.tablets) { const s = h / 300; tablets49(c, x + (o.dir || 1) * 34 * s, y - 120 * s, 0.36 * s, T, { write: 1, glow: o.tabGlow || 0.4, tilt: (o.dir || 1) * 0.05 }); }
    if (o.rim) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y - 170 * h / 300, 150 * h / 300, '#ffe0b0', 0.14 * o.rim); c.restore(); } }); }

// ---------- the Tablets (al-alwâh): two stone slabs with arched tops, engraved lines of writing (abstract, unreadable) revealed with o.write,
// glowing gold with o.glow; bottom centre at (x, y), ~260*s tall. o.blur (promise), o.tilt
function tablets49(c, x, y, s, T, o = {}) {
  T += 100; const wr = clamp(o.write === undefined ? 1 : o.write), gl = o.glow || 0;
  c.save(); if (o.blur) c.filter = `blur(${o.blur}px)`; c.translate(x, y); c.rotate(o.tilt || 0); c.scale(s, s);
  if (gl > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -130, 340, '#ffe2a0', 0.35 * gl); c.restore(); }
  [[-80, -0.035, 0], [80, 0.035, 1]].forEach(([dx, rot, j]) => {
    c.save(); c.translate(dx, 0); c.rotate(rot);
    const slab = (ox = 0, oy = 0) => { c.beginPath(); c.moveTo(-74 + ox, oy); c.lineTo(-74 + ox, -196 + oy); c.bezierCurveTo(-74 + ox, -252 + oy, 74 + ox, -252 + oy, 74 + ox, -196 + oy); c.lineTo(74 + ox, oy); c.closePath(); };
    c.fillStyle = '#2a302c'; slab(7, 5); c.fill(); // thickness
    const g = c.createLinearGradient(-74, -250, 74, 0); g.addColorStop(0, '#a8b0a2'); g.addColorStop(0.5, '#7e8a80'); g.addColorStop(1, '#4e5a52'); c.fillStyle = g; slab(); c.fill();
    c.save(); slab(); c.clip();
    const r = rng(SEED49 + 50 + j); for (let i = 0; i < 26; i++) { c.fillStyle = hexA(r() > 0.5 ? '#ffffff' : '#1a201c', 0.06); c.beginPath(); c.ellipse(-70 + r() * 140, -r() * 240, 10 + r() * 24, 5 + r() * 9, r() * 3, 0, 6.283); c.fill(); } // stone grain
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 4; slab(); c.stroke();
    // engraved rows: little strokes and dots, right to left, revealed row by row
    const rows = 9; for (let k = 0; k < rows; k++) { const ry = -188 + k * 19, f = clamp(wr * rows - k); if (f <= 0) continue;
      let xx = 56; const rr = rng(SEED49 + 60 + j * 20 + k); c.lineCap = 'round';
      while (xx > -50) { const L = Math.min(8 + rr() * 26, xx + 56); if ((56 - (xx - L)) / 112 > f + 0.02) break;
        const wv = (rr() - 0.5) * 3; c.strokeStyle = 'rgba(20,24,22,0.75)'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(xx, ry + wv); c.quadraticCurveTo(xx - L / 2, ry + wv + (rr() - 0.5) * 6, xx - L, ry + wv); c.stroke();
        if (rr() > 0.55) { c.fillStyle = 'rgba(20,24,22,0.75)'; c.beginPath(); c.arc(xx - L * rr(), ry - 7, 1.6, 0, 6.283); c.fill(); }
        if (rr() > 0.7) { c.beginPath(); c.moveTo(xx - L * 0.3, ry); c.lineTo(xx - L * 0.3, ry - 8); c.stroke(); }
        xx -= L + 5 + rr() * 6; }
      if (gl > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,210,120,${0.22 * gl})`; c.fillRect(-60, ry - 9, 120 * f, 14); c.restore(); } }
    c.restore(); c.restore(); });
  if (o.sparkle) sparkle(c, T, 0, -140, 8, 200, SEED49 + 70, 0.6 * o.sparkle);
  c.restore();
}
// close-up: the two Tablets standing on a flat rock in the light of dawn; the levelled mountain blurred behind.
// o: write, glow, take (two white sleeves take them from below: « take them with firmness »), blur, z
function tabletsClose49(c, T, o = {}) {
  const z = o.z || 1; c.save();
  blurLayer(c, 12, bc => { bc.save(); bc.setTransform(1, 0, 0, 1, 0, 0); tur49(bc, T, { sky: 'dawn', to: 'gold', k: 0.4, crumble: 1, z: 1.2, cx: 640, cy: 1100, fg: false, sun: { x: 180, y: 1180, a: 0.8 } }); bc.restore(); }, 1);
  cam(c, z, o.cx || 540, o.cy || 1150);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 540, 900, 760, '#ffe6b8', 0.28 + 0.2 * (o.glow || 0)); c.restore();
  // the flat rock
  const ry = 1480, rc = '#6a5048'; c.fillStyle = mix(rc, '#1a1014', 0.4); c.beginPath(); c.moveTo(-200, ry + 30); c.quadraticCurveTo(540, ry - 20, 1280, ry + 30); c.lineTo(1280, H + 300); c.lineTo(-200, H + 300); c.closePath(); c.fill();
  const g = c.createLinearGradient(0, ry - 40, 0, ry + 90); g.addColorStop(0, mix(rc, '#ffd8b0', 0.35)); g.addColorStop(1, rc); c.fillStyle = g;
  c.beginPath(); c.moveTo(-200, ry + 30); c.quadraticCurveTo(540, ry - 40, 1280, ry + 30); c.quadraticCurveTo(540, ry + 120, -200, ry + 30); c.fill();
  const take = ease(clamp(o.take || 0)), lift = take * 140, ts = 2.5;
  c.fillStyle = `rgba(10,6,4,${0.4 * (1 - take * 0.6)})`; c.beginPath(); c.ellipse(560, ry + 26, 420, 36, 0, 0, 6.283); c.fill();
  tablets49(c, 540, ry + 22 - lift, ts, T, { write: o.write === undefined ? 1 : o.write, glow: o.glow || 0, blur: o.blur, sparkle: o.glow });
  if (take > 0) { const hy = ry - 100 - lift, sk = '#c49470';
    sleeve48(c, -260, 2200, 540 - 158 * ts + 6, hy, '#f2ede2', sk, 58, { cuff: '#e0b85a' });
    sleeve48(c, 1340, 2200, 540 + 158 * ts - 6, hy, '#f2ede2', sk, 58, { cuff: '#e0b85a' }); }
  rays(c, 540, -100, Math.PI / 2, 0.8, 1700, 12, '#fff6e0', 0.05 + 0.04 * (o.glow || 0), T, SEED49 + 80);
  c.restore(); c.setTransform(1, 0, 0, 1, 0, 0);
  const v = c.createRadialGradient(W / 2, H * 0.5, H * 0.3, W / 2, H * 0.5, H * 0.8); v.addColorStop(0, 'rgba(10,4,2,0)'); v.addColorStop(1, 'rgba(10,4,2,0.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the 40 nights counter (« thirty nights, completed by ten », Al-A'raf 142): 30 gold segments + 10 pale ones round the number
function nights49(c, n, a, y = 300, lbl = 'NUITS') { if (a <= 0) return; topShade(c, a * 1.4);
  const v = Math.max(0, Math.min(40, Math.floor(n + 0.001))); textS(c, String(v), y, a, '700 170px Lora', 170, '#f6c453', 28); bigWord(c, lbl, y + 118, a, 56);
  c.save(); c.globalAlpha = a; c.lineCap = 'round';
  for (let k = 0; k < 40; k++) { const a0 = -Math.PI / 2 + k * 6.283 / 40 + 0.025, a1 = a0 + 6.283 / 40 - 0.05, f = clamp(n - k);
    c.strokeStyle = k < 30 ? 'rgba(246,196,83,0.28)' : 'rgba(255,240,200,0.28)'; c.lineWidth = 10; c.beginPath(); c.arc(W / 2, y + 22, 205, a0, a1); c.stroke();
    if (f > 0) { c.strokeStyle = k < 30 ? '#f6c453' : '#fff1c8'; c.beginPath(); c.arc(W / 2, y + 22, 205, a0, a0 + (a1 - a0) * f); c.stroke(); } }
  const a30 = -Math.PI / 2 + 30 * 6.283 / 40; textGlow(c, '30', W / 2 + Math.cos(a30) * 258, y + 22 + Math.sin(a30) * 258 + 12, '600 30px Lora', '#fbe7c6', 0.9, '#000', 10);
  c.restore(); }

// ---------- the camp of the Children of Israel at the foot of the mountains (camp34), with people placed by depth (o.people(push))
function camp49(c, T, o = {}) {
  camp34(c, T, NX49(o, { walkers: cc => { const items = []; if (o.people) o.people((y, fn) => items.push([y, fn])); items.sort((p, q) => p[0] - q[0]).forEach(([, fn]) => fn(cc)); } }));
}
const CAMPP49 = [[170, 1560, 0], [310, 1600, 3], [790, 1570, 5], [920, 1620, 2], [150, 1740, 7], [950, 1770, 9], [290, 1880, 4], [820, 1900, 6]];
function campPeople49(push, T, o = {}) { CAMPP49.forEach(([x, y, f], i) => { if (o.skip && o.skip(i)) return; push(y, c => fig(c, ISR47[f % ISR47.length], NX49({ x, y, h: hY34(y), dir: x < 540 ? 1 : -1, t: T + i * 1.7, light: o.light === undefined ? 0.9 : o.light, wind: 0.3, ink: 0.6 }, o.fn ? o.fn(i) : {}))); }); }

// ---------- the hero frame (first and last image): the light on the peak, the summit breaking up in dust, Moussa on the ledge shielding himself
const HERO49 = { sky: 'night', to: 'dawn', k: 0.35, z: 1.12, cx: 600, cy: 1230 };
function hero49(c, T, o = {}) { const cr = o.crumble === undefined ? 0.55 : o.crumble;
  tur49(c, T, NX49(HERO49, { crumble: cr, fall: cr, dust: 0.6 * Math.min(1, cr * 1.6), spread: 0.25 + cr * 0.5, manif: o.manif === undefined ? 0.8 : o.manif,
    items: push => musa49(push, T, { x: 300, h: 440, reach: 0.75, rim: 1, light: 0.95 }) }, o)); }
function hookTexts49(c, a) { if (a <= 0) return; quote2(c, 'IL A DEMANDÉ À VOIR ALLAH…', 'LA MONTAGNE S\'EST EFFONDRÉE', a, 260, 64, 60); seriesTag49(c, a); }
