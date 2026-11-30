
// =====================================================================================================================
// ---------- episode 41: the owner of the two gardens (Al-Kahf 32-46) · « Histoires du Coran »
// The rich man (crimson, gold trim) and his companion (olive grey) are ordinary people, faceless; no prophet appears.
// Allah is never depicted (light, calligraphy). The ruin (Al-Kahf 42: « his fruits were encompassed… its trellises fallen ») is
// never shown as a form: a dark front passes, then the vines lie collapsed and withered, the stream is dry.
// « two brothers, one bought land, the other gave his share in charity » = according to some exegetes (al-Qurtubi, Ibn Kathir).
// Central set: the two gardens seen from the hill (vines in rows, ringed with palms, crops along the stream in the middle),
// revisited lush -> threatened -> ruined; recurring motif: the stream (flowing -> sinking -> dry) and the bunches of grapes.
const SEED41 = 4100, HZ41 = 1080;
const NX41 = (...a) => Object.assign({}, ...a);
const RICH41 = { robe: '#7a1e2a', wrap: '#f2ead8', skin: '#a8714f', trim: '#d8b050', band: '#d8b050', inner: '#efe2c8' };
const FRIEND41 = { robe: '#4e5a4a', wrap: '#e6e0d2', skin: '#9a6a4c', trim: '#a89878', band: '#a89878', inner: '#dcd6c6' };
const WORK41 = [{ robe: '#7a6a54', wrap: '#cfc2a6', skin: '#8f5f42', inner: '#c4b494' }, { robe: '#5e5446', wrap: '#d6cab0', skin: '#a8714f', inner: '#bfb08e' },
  { robe: '#8a7258', wrap: '#c8b896', skin: '#94664a', inner: '#cdbd9a' }, { robe: '#4e4a40', wrap: '#dcd0b6', skin: '#b07a58', inner: '#c8b892' }];
const POOR41 = { robe: '#8a7458', wrap: '#bfb49c', skin: '#8f5f42', trim: '#9a8a6a', band: '#9a8a6a', inner: '#c8bca0' };
const valAt41 = (v, x) => clamp(typeof v === 'function' ? v(x) : (v || 0));

// ---------- the land seen from the hill: depth d (1 = foot of the hill, 8 = far edge) -> screen
const Yd41 = d => HZ41 + 640 / d;
const Xd41 = (u, d) => 540 + u * 700 / d;
const uc41 = d => 0.16 * Math.sin(d * 0.85 + 0.4); // the stream meanders a little
const SW41 = 0.13, FW41 = 0.42, GU41 = 2.05, DF41 = 7.6;
const ROWS41 = [7.1, 6.3, 5.6, 5.0, 4.45, 3.98, 3.56, 3.19, 2.86, 2.57, 2.31, 2.08, 1.88, 1.7, 1.54, 1.4, 1.27, 1.16, 1.06, 0.97, 0.89, 0.82];
const PALMD41 = [6.6, 5.7, 4.9, 4.2, 3.6, 3.1, 2.65, 2.25, 1.9, 1.6];
const crestY41 = x => 1708 + 18 * Math.sin(x * 0.005 + 0.7) + 9 * Math.sin(x * 0.013 + 2);

// ---------- a vine row on its trellis that can collapse (fall 0..1: posts lean and fall, the wire sags to the ground) and wither (dry)
function vine41(c, x0, x1, y, s, T, seed, o = {}) {
  T += 100; const lush = o.lush || 0, nt = o.dim || 0, step = 150 * s, ph = 140 * s;
  const n = Math.max(1, Math.round((x1 - x0) / step)), st = (x1 - x0) / n, tops = [];
  for (let i = 0; i <= n; i++) { const x = x0 + i * st, rr = rng(seed * 31 + i * 7), fl = valAt41(o.fall, x), dr = valAt41(o.dry === undefined ? o.fall : o.dry, x);
    const lean = fl * (0.5 + rr() * 0.95) * (rr() > 0.5 ? 1 : -1), len = ph * (1 - 0.12 * fl);
    tops.push({ x, bx: x, tx: x + Math.sin(lean) * len, ty: y - Math.cos(lean) * len, fl, dr, lean }); }
  const postC = mix('#5a4028', '#16141c', nt * 0.7);
  c.lineCap = 'round';
  tops.forEach(p => { c.fillStyle = 'rgba(10,6,4,0.22)'; c.beginPath(); c.ellipse(p.bx, y + 1, 12 * s, 3 * s, 0, 0, 6.283); c.fill();
    c.strokeStyle = mix(postC, '#3a2c20', p.dr * 0.3); c.lineWidth = 8 * s; c.beginPath(); c.moveTo(p.bx, y); c.lineTo(p.tx, p.ty); c.stroke(); });
  // the wire between the post tops (sags more as the trellis falls)
  c.strokeStyle = hexA(mix('#3a2a1a', '#0c0a10', nt), 0.7); c.lineWidth = 1.6 * s; c.beginPath();
  for (let i = 0; i < n; i++) { const a = tops[i], b = tops[i + 1], sag = (6 + 40 * Math.max(a.fl, b.fl)) * s; const my = Math.min(y - 3 * s, (a.ty + b.ty) / 2 + sag);
    c.moveTo(a.tx, a.ty + 4 * s); c.quadraticCurveTo((a.tx + b.tx) / 2, my, b.tx, b.ty + 4 * s); } c.stroke();
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const a = tops[i], b = tops[i + 1], fl = (a.fl + b.fl) / 2, dr = (a.dr + b.dr) / 2, sw = Math.sin(T * 0.8 + a.x * 0.01) * 2 * s * (1 - dr);
    const wy = q => { const sag = (6 + 40 * fl) * s, lin = lerp(a.ty, b.ty, q) + 4 * s, my = (a.ty + b.ty) / 2 + sag; return Math.min(y - 4 * s, (1 - q) * (1 - q) * (a.ty + 4 * s) + 2 * (1 - q) * q * my + q * q * (b.ty + 4 * s)) + 0 * lin; };
    const wx = q => lerp(a.tx, b.tx, q);
    const live = mix(mix('#5a8a34', '#6a9a3a', lush * 0.6), '#182620', nt * 0.75), deadC = mix('#8a6a3a', '#2a2018', nt * 0.7);
    const leafC = mix(live, deadC, dr), leafD = mix(leafC, '#000000', 0.3), leafL = mix(leafC, '#e8f0a0', 0.25 * (1 - dr) * (1 - nt));
    // the twisted trunk, from the ground to the wire
    const tq = 0.42 + r() * 0.16, tx = lerp(a.bx, b.bx, tq);
    limb(c, [tx, y], [tx + 14 * s, lerp(y, wy(tq), 0.5)], [wx(tq) - 4 * s, wy(tq) + 6 * s], 12 * s, 7 * s, mix(mix('#5a3a22', '#18141a', nt * 0.7), '#4a3a2a', dr * 0.4));
    const L = []; for (let k = 0; k < 16; k++) L.push([r(), (r() - 0.62) * ph * 0.5 * (1 - 0.6 * fl), (16 + r() * 11) * s, r() * 6, r(), r()]);
    const G = []; for (let j = 0; j < 3; j++) G.push([0.18 + 0.3 * j + (r() - 0.5) * 0.12, r(), r()]);
    const leafAt = ([q, dy, R, rot, cv, gone], up, col2) => { if (gone < dr * 0.72) return; leaf33(c, wx(q) + sw, Math.min(y - R * 0.3, wy(q) + dy - up), R * (1 - 0.35 * dr), rot + dr * 1.2, col2(cv)); };
    L.slice(0, 8).forEach(l => leafAt(l, 0, cv => cv > 0.5 ? leafD : leafC));
    if (dr < 0.55) G.forEach(([q, cv, has]) => { if (has < 0.35 - lush * 0.4) return; grapes33(c, wx(q) + sw * 0.5, wy(q) + 4 * s, s * (0.85 + lush * 0.45), cv > 0.45 ? '#4a1e48' : '#8aa040', dr * 1.6); });
    L.slice(8).forEach(l => leafAt(l, 6 * s, cv => cv > 0.6 ? leafL : leafC));
    if (dr > 0.4) { const rg = rng(seed * 13 + i); for (let k = 0; k < 7; k++) { const gx = lerp(a.bx, b.bx, rg()), gy = y + (rg() - 0.3) * 6 * s; // withered leaves and fruit on the ground
      c.fillStyle = hexA(rg() > 0.5 ? '#6a4a2a' : '#2a1820', 0.7 * (dr - 0.4) / 0.6); c.beginPath(); c.ellipse(gx, gy, (6 + rg() * 6) * s, 2.4 * s, rg() - 0.5, 0, 6.283); c.fill(); } }
  }
}

// ---------- a date palm that can wither (dry 0..1: fronds brown, droop and fall, dates shrivel), or be laden (lush)
function palm41(c, x, y, s, T, seed, dry = 0, o = {}) {
  T += 100; const nt = o.dim || 0, lush = o.lush || 0;
  const live = mix(mix('#4f6e2c', '#5e8a34', lush * 0.5), '#16201c', nt * 0.75), col = mix(live, mix('#7a5a32', '#2a2018', nt * 0.7), dry), dk = mix(col, '#000000', 0.3);
  const trunkC = mix(mix('#6a5034', '#1c1a22', nt * 0.7), '#3a2c20', dry * 0.6);
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(10,6,4,0.25)'; c.beginPath(); c.ellipse(6, 2, 46, 7, 0, 0, 6.283); c.fill();
  const sway = Math.sin(T * 0.7 + seed) * 6 * (1 - dry * 0.6) + (o.gust || 0) * 26, top = [18 + sway, -300];
  limb(c, [0, 0], [26 + (o.gust || 0) * 8, -150], top, 24, 13, trunkC);
  c.strokeStyle = hexA(mix(trunkC, '#ffffff', 0.18), 0.55); c.lineWidth = 2.2;
  for (let k = 1; k < 17; k++) { const q = k / 17, px = 2 * (1 - q) * q * 26 + q * q * top[0], py = 2 * (1 - q) * q * -150 + q * q * top[1];
    c.beginPath(); c.moveTo(px - 11 + q * 4, py + 3); c.lineTo(px + 11 - q * 4, py - 3); c.stroke(); }
  const r = rng(seed);
  const nb = dry > 0.6 ? 0 : 3 + Math.round(lush * 2);
  for (let k = 0; k < nb; k++) { const bx = top[0] - 34 + k * (68 / Math.max(1, nb - 1)), by = top[1] + 16; c.strokeStyle = mix('#a07a2a', '#4a3420', dry); c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(top[0] - 4 + k * 3, top[1] + 4); c.quadraticCurveTo(bx, by - 4, bx + (k - 1) * 4, by + 30 + lush * 12); c.stroke();
    const rr = rng(seed * 7 + k), nn = 16 + Math.round(lush * 10);
    for (let j = 0; j < nn; j++) { const q = j / nn, dx = (rr() - 0.5) * (24 + lush * 10) * (1 - q * 0.5), dy = 8 + q * (40 + lush * 16), cv = rr();
      c.fillStyle = mix(mix('#6a2a0e', '#c0702a', cv), '#3a2214', dry); c.beginPath(); c.ellipse(bx + dx + (k - 1) * 4 * q, by + dy, 3.8 * (1 - 0.35 * dry), 5.8 * (1 - 0.35 * dry), 0.3, 0, 6.283); c.fill(); } }
  if (dry > 0.25) { const rs = rng(seed + 5); c.lineCap = 'round'; // dead fronds hang in a brown skirt along the trunk
    for (let j = 0; j < 7; j++) { const hx = top[0] + (j - 3) * 9, hl = (70 + rs() * 60) * dry, bend = (j - 3) * 6 + (rs() - 0.5) * 10;
      c.strokeStyle = mix('#6a5030', '#3a2a1a', rs()); c.lineWidth = 5; c.beginPath(); c.moveTo(hx, top[1] + 6); c.quadraticCurveTo(hx + bend * 1.6, top[1] + hl * 0.5, hx + bend * 1.2, top[1] + hl); c.stroke(); } }
  for (let i = 0; i < 12; i++) {
    const rv = r(), lenR = r(), gone = r();
    if (dry > 0.35 && gone < (dry - 0.35) * 0.6) continue;
    const droop = dry * (0.25 + rv * 0.35), gw = (o.gust || 0) * 0.35, ang = -Math.PI / 2 + (i - 5.5) * 0.33 + (rv - 0.5) * 0.15 + Math.sin(T * 0.9 + i) * 0.03 * (1 - dry) + gw, len = (122 + lenR * 50) * (1 - 0.25 * dry);
    const ex = top[0] + Math.cos(ang) * len, ey = top[1] + Math.sin(ang) * len * 0.55 + len * 0.42 + droop * len * 0.7;
    const mx = top[0] + Math.cos(ang) * len * 0.55, my = top[1] + Math.sin(ang) * len * 0.55 - 26 + droop * len * 0.3;
    c.strokeStyle = i % 2 ? col : dk; c.lineWidth = 4; c.beginPath(); c.moveTo(top[0], top[1]); c.quadraticCurveTo(mx, my, ex, ey); c.stroke();
    c.lineWidth = 3;
    for (let k = 2; k < 12; k++) { if (dry > 0.5 && k % 2) continue;
      const q = k / 12, qx = (1 - q) * (1 - q) * top[0] + 2 * (1 - q) * q * mx + q * q * ex, qy = (1 - q) * (1 - q) * top[1] + 2 * (1 - q) * q * my + q * q * ey;
      const l = 30 * (1 - q * 0.6) * (1 + 0.3 * dry); c.beginPath(); c.moveTo(qx, qy); c.lineTo(qx - 6 + Math.cos(ang + 1.4) * l * 0.4, qy + l); c.moveTo(qx, qy); c.lineTo(qx + 6 + Math.cos(ang - 1.4) * l * 0.4, qy + l * 0.9); c.stroke(); }
  }
  c.restore();
}

// ---------- a basket heaped with grapes; a worker carrying one in his near hand
function grapeHeap41(c, x, y, w, s) { const r = rng(Math.round(x * 3 + y)); for (let j = 0; j < 34; j++) { const a = r() * 3.14, d = Math.sqrt(r()), gx = x + Math.cos(a) * w * d, gy = y - Math.sin(a) * w * 0.45 * d;
  c.fillStyle = mix(r() > 0.3 ? '#4a1e48' : '#7a9a3a', '#000000', r() * 0.25); c.beginPath(); c.arc(gx, gy, 4.4 * s, 0, 6.283); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.2)'; c.beginPath(); c.arc(gx - 1.4 * s, gy - 1.4 * s, 1.3 * s, 0, 6.283); c.fill(); } }
function grapeBasket41(c, x, y, s) { basket33(c, x, y, s, { col: '#b8925a' }); grapeHeap41(c, x, y - 68 * s, 44 * s, s); }
function carrier41(c, who, o) { fig(c, who, o); const k = (o.h || 300) / 300, [hx, hy] = hand33(o), sc = 0.55 * k; basket33(c, hx, hy - 4 * k, sc, { hang: true });
  grapeHeap41(c, hx, hy - 4 * k + 56 * sc, 44 * sc, sc); }
// the near hand of a figure reaching (same maths as figureRaw)
function reachHand41(o) { const s = (o.h || 300) / 300, d = o.dir || 1, r = o.reach || 0; return [o.x + d * lerp(48, 100, r) * s, o.y + lerp(-112, -180, r) * s]; }
// a small falling trickle of earth from a hand (« He created you from dust », Al-Kahf 37)
function earth41(c, T, x, y, s, a) { if (a <= 0) return; T += 100; const r = rng(4177);
  for (let i = 0; i < 26; i++) { const ph = (T * (0.9 + r() * 0.5) + r()) % 1, gx = x + (r() - 0.5) * 14 * s + ph * 6 * s, gy = y + ph * ph * 260 * s;
    c.fillStyle = `rgba(${110 + (i % 3) * 20},${80 + (i % 3) * 14},50,${0.85 * a * (1 - ph)})`; c.beginPath(); c.arc(gx, gy, (1.6 + (i % 3)) * s, 0, 6.283); c.fill(); } }

// ---------- the stream between the two gardens (water 1 = full, 0 = sunk into the ground; cracks = dry bed)
function stream41(c, T, o = {}) { T += 100; const wat = o.water === undefined ? 1 : clamp(o.water), dim = o.dim || 0;
  const ds = []; for (let d = DF41 + 0.3; d > 0.6; d /= 1.035) ds.push(d);
  const poly = (w, f) => { c.beginPath(); ds.forEach((d, i) => { const x = Xd41(uc41(d) - w(d), d), y = Yd41(d); i ? c.lineTo(x, y) : c.moveTo(x, y); });
    for (let i = ds.length - 1; i >= 0; i--) { const d = ds[i]; c.lineTo(Xd41(uc41(d) + w(d), d), Yd41(d)); } c.closePath(); f(); };
  // the bed: wet earth while there is water, pale cracked mud when dry
  const bedC = mix(mix('#5a4a32', '#9a8462', 1 - wat), '#1c1a22', dim * 0.7);
  poly(() => SW41 * 1.1, () => { c.fillStyle = bedC; c.fill(); });
  if (wat < 0.7) { c.save(); poly(() => SW41 * 1.05, () => c.clip()); const r = rng(4120); c.strokeStyle = hexA('#3a2a1a', 0.55 * (0.7 - wat) / 0.7); c.lineWidth = 1.4;
    for (let i = 0; i < 90; i++) { const d = lerp(1.0, DF41, Math.pow(r(), 1.8)), u = uc41(d) + (r() - 0.5) * SW41 * 2, x = Xd41(u, d), y = Yd41(d), L = 40 / d;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - 0.5) * L * 2, y + (r() - 0.5) * L * 0.4); c.lineTo(x + (r() - 0.5) * L * 2, y + (r() - 0.5) * L * 0.4); c.stroke(); } c.restore(); }
  if (wat <= 0.01) return;
  const g = c.createLinearGradient(0, Yd41(DF41), 0, Yd41(1)); g.addColorStop(0, mix('#d8e6ea', '#3a4660', dim)); g.addColorStop(0.5, mix('#8ab4c4', '#2a3450', dim)); g.addColorStop(1, mix('#4a7a90', '#1a2238', dim));
  poly(d => SW41 * (0.25 + 0.75 * wat) * (0.85 + 0.15 * Math.sin(d * 3 + T * 0.4)), () => { c.fillStyle = g; c.fill(); });
  // glints flowing toward the viewer
  c.save(); poly(d => SW41 * (0.25 + 0.75 * wat), () => c.clip()); c.globalCompositeOperation = 'lighter'; const r = rng(4121);
  for (let i = 0; i < 60; i++) { const p = (T * (0.05 + r() * 0.04) + r()) % 1, d = lerp(DF41, 1.0, Math.pow(p, 1.4)), u = uc41(d) + (r() - 0.5) * SW41 * 1.2 * wat, x = Xd41(u, d), y = Yd41(d), L = 70 / d;
    c.strokeStyle = `rgba(255,255,240,${0.55 * Math.sin(p * Math.PI) * wat * (1 - dim * 0.6)})`; c.lineWidth = Math.max(1, 5 / d); c.beginPath(); c.moveTo(x - L / 2, y); c.lineTo(x + L / 2, y + L * 0.04); c.stroke(); }
  c.restore(); }

// ---------- the two gardens and their stream seen from the hill (central set)
// o: z cx cy shake; sky/to/k; lush; fall, dry (number or fn of screen x); water; storm 0..1; front {x, k}; bolt; dim; items(push) on the hill (sorted by y);
//    light {x, a}; vision; tint; post(c); hill (false = no hill, the gardens fill the frame); gust
function gardens41(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy || 1250; cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const storm = o.storm || 0, dim = clamp(storm * 0.85 + (o.dim || 0)), lush = o.lush || 0;
  sky0(c, skyStops(o.sky || 'gold', o.to || (storm > 0 ? 'grey' : null), o.to ? (o.k || 0) : storm));
  if (storm > 0) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = `rgba(30,32,44,${0.55 * storm})`; c.fillRect(0, 0, W, H); c.restore(); }
  if (o.sunA) bigSun30(c, o.sunX === undefined ? 820 : o.sunX, o.sunY === undefined ? 860 : o.sunY, 54, o.sunCol || '#ffd890', o.sunA * (1 - storm));
  cloudBank(c, T, 300, 7, storm > 0 ? mix('#fff0dc', '#3a3c48', storm) : (o.cloud || '#fff0dc'), 0.07 + 0.45 * storm, SEED41 + 2, 8 + storm * 30);
  if (storm > 0) cloudBank(c, T * 1.4, 160, 9, '#2a2c38', 0.5 * storm, SEED41 + 3, 40);
  if (o.bolt) lightning(c, o.boltX || 240, 380, HZ41 - 30, o.bolt, SEED41 + 4);
  const fogC = mix(o.haze || '#f4d8b8', '#3a3c4a', dim);
  ridgeW(c, HZ41 - 50, 170, 0.0026, SEED41 + 5, mix('#8a8aa6', '#22243a', dim)); hazeW(c, HZ41 - 20, 240, fogC, 0.5);
  ridgeW(c, HZ41 + 6, 60, 0.004, SEED41 + 6, mix('#8a8a5a', '#2a2c30', dim)); hazeW(c, HZ41 + 30, 120, fogC, 0.35);
  // the land around the gardens: ochre fields in a faint patchwork
  { const g = c.createLinearGradient(0, HZ41, 0, H + 300); g.addColorStop(0, mix('#b8a676', '#3a3a40', dim)); g.addColorStop(1, mix('#8a7246', '#2a2628', dim)); c.fillStyle = g; c.fillRect(-2600, HZ41 + 30, 6300, H + 1000);
    const r = rng(SEED41 + 7); c.strokeStyle = hexA(mix('#6a5a36', '#16141a', dim), 0.3); c.lineWidth = 1.5;
    for (let i = 0; i < 14; i++) { const d = 8 + r() * 10, y = Yd41(d); c.beginPath(); c.moveTo(-2600, y); c.lineTo(3600, y); c.stroke(); }
    if (o.house !== false) house(c, Xd41(1.5, 8.6), Yd41(8.6) + 2, 96, 74, mix('#c8a478', '#34323c', dim), { lamp: o.lamp || 0, t: T }); }
  // garden soil (left and right) and the crops along the stream
  const ds = []; for (let d = DF41 + 0.15; d > 0.6; d /= 1.035) ds.push(d);
  const band = (u0, u1, col) => { c.fillStyle = col; c.beginPath(); ds.forEach((d, i) => { const x = Xd41(uc41(d) + u0, d), y = Yd41(d); i ? c.lineTo(x, y) : c.moveTo(x, y); });
    for (let i = ds.length - 1; i >= 0; i--) { const d = ds[i]; c.lineTo(Xd41(uc41(d) + u1, d), Yd41(d)); } c.closePath(); c.fill(); };
  const dryM = valAt41(o.dry === undefined ? o.fall : o.dry, 540);
  const soil = mix(mix(mix('#6e7a3a', '#5e7a32', lush * 0.5), '#8a7a5a', dryM), '#24262a', dim * 0.7), crop = mix(mix(mix('#86a040', '#7aa83a', lush * 0.5), '#a08c5a', dryM), '#26282a', dim * 0.7);
  band(-GU41 - 0.05, -FW41, soil); band(FW41, GU41 + 0.05, soil); band(-FW41, -SW41 * 1.05, crop); band(SW41 * 1.05, FW41, crop);
  stream41(c, T, { water: o.water, dim });
  // depth-sorted: far palm rows, vine rows with their crops, side palms
  const items = [];
  for (let k = 0; k < 2; k++) { const d = DF41 + 0.25 + k * 0.45; for (let u = -GU41 - 0.1 + k * 0.11; u <= GU41 + 0.1; u += 0.22) items.push({ d, fn: () => { const x = Xd41(u, d); palm41(c, x, Yd41(d), 1.15 / d, T, SEED41 + 20 + Math.round(u * 50) + k * 7, valAt41(o.dry === undefined ? o.fall : o.dry, x) * 0.85, { dim, lush, gust: o.gust }); } }); }
  ROWS41.forEach((d, j) => items.push({ d, fn: () => { const y = Yd41(d), s = 0.98 / d, u = uc41(d), vo = { fall: o.fall, dry: o.dry, lush, dim };
    vine41(c, Xd41(u - GU41 + 0.08, d), Xd41(u - FW41 - 0.03, d), y, s, T, SEED41 + 40 + j, vo);
    vine41(c, Xd41(u + FW41 + 0.03, d), Xd41(u + GU41 - 0.08, d), y, s, T, SEED41 + 70 + j, vo);
    // the crops: a row of short green blades along both strips
    const r = rng(SEED41 + 100 + j); [[-FW41 + 0.03, -SW41 * 1.15], [SW41 * 1.15, FW41 - 0.03]].forEach(([a0, a1]) => { const xa = Xd41(u + a0, d), xb = Xd41(u + a1, d);
      for (let x = xa; x < xb; x += Math.max(3, 16 * s)) { const dr = valAt41(o.dry === undefined ? o.fall : o.dry, x), hh = (22 + r() * 14) * s * (1 - 0.45 * dr), bend = (r() - 0.5) * 8 * s + dr * 8 * s;
        c.strokeStyle = mix(mix(mix('#5e8a2a', '#c8b860', r() * 0.4), '#8a744a', dr), '#1e2224', dim * 0.7); c.lineWidth = Math.max(1, 3 * s); c.beginPath(); c.moveTo(x, y + 2 * s); c.quadraticCurveTo(x, y - hh * 0.5, x + bend, y - hh); c.stroke(); } }); } }));
  PALMD41.forEach((d, j) => [-1, 1].forEach(sd => items.push({ d: d - 0.01, fn: () => { const x = Xd41(uc41(d) + sd * (GU41 + 0.1), d);
    palm41(c, x, Yd41(d), 1.15 / d, T, SEED41 + 130 + j * 2 + (sd > 0), valAt41(o.dry === undefined ? o.fall : o.dry, x) * 0.85, { dim, lush, gust: o.gust }); } })));
  items.sort((a, b) => b.d - a.d).forEach(it => it.fn());
  hazeW(c, Yd41(4), 200, fogC, 0.12);
  if (o.front) front41(c, T, o.front.x, o.front.k === undefined ? 1 : o.front.k);
  if (o.light) lightFromAbove(c, T, o.light.x, o.light.a, o.light.w || 360);
  // the hill in front (where people stand)
  if (o.hill !== false) { const g = c.createLinearGradient(0, 1680, 0, H + 200); g.addColorStop(0, mix(mix('#8a8a44', '#9a8a5a', dryM * 0.6), '#2a2c26', dim * 0.75)); g.addColorStop(1, mix('#4a4a24', '#141614', dim * 0.75));
    c.fillStyle = g; c.beginPath(); c.moveTo(-2600, H + 1200); for (let x = -2600; x <= 3700; x += 20) c.lineTo(x, crestY41(x)); c.lineTo(3700, H + 1200); c.closePath(); c.fill();
    c.strokeStyle = hexA(mix('#fff0c0', '#8a90a0', dim), 0.35); c.lineWidth = 3; c.beginPath(); for (let x = -2600; x <= 3700; x += 20) x === -2600 ? c.moveTo(x, crestY41(x)) : c.lineTo(x, crestY41(x)); c.stroke();
    { const rg = rng(SEED41 + 151); c.lineCap = 'round'; for (let i = 0; i < 420; i++) { const x = -700 + rg() * 2500, q = Math.pow(rg(), 1.3), y = crestY41(x) + 6 + q * 420, hh = 8 + q * 34, b = (rg() - 0.5) * 10 + Math.sin(T * 1.3 + x * 0.02) * 2;
      c.strokeStyle = hexA(mix(mix(rg() > 0.5 ? '#9aa04a' : '#5e6a2a', '#a8946a', dryM * 0.5), '#1e2220', dim * 0.75), 0.8); c.lineWidth = 1.5 + q * 2; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + b * 0.3, y - hh * 0.6, x + b, y - hh); c.stroke(); } }
    const hi = []; const r = rng(SEED41 + 150);
    for (let i = 0; i < 46; i++) { const x = -900 + r() * 2900, y = crestY41(x) + 4 + Math.pow(r(), 1.4) * 380, k = r(); hi.push({ y, fn: () => shrub(c, x, y, 0.4 + (y - 1700) / 380 * 0.9, mix(mix('#6a7a34', '#8a7a4a', dryM * 0.5), '#1e2420', dim * 0.75), T, Math.round(k * 60)) }); }
    for (let i = 0; i < 9; i++) { const x = -500 + r() * 2100, y = crestY41(x) + 30 + r() * 300; hi.push({ y, fn: () => boulder(c, x, y, 40 + (y - 1700) * 0.25, 20 + (y - 1700) * 0.1, mix('#8a7a5a', '#2a2a30', dim * 0.75), SEED41 + 160 + i) }); }
    if (o.items) o.items((y, fn) => hi.push({ y, fn }));
    hi.sort((a, b) => a.y - b.y).forEach(it => it.fn()); }
  if (o.post) o.post(c);
  if (o.rain) rain41(c, T, o.rain);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.vision) visionFx34(c, o.vision);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.52, H * 0.3, W / 2, H * 0.52, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.35 + 0.25 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// the calamity from the sky (Al-Kahf 40) passing over the gardens: a dark rolling curtain of cloud and rain, never a form
function front41(c, T, sx, k = 1) { if (k <= 0) return; T += 100; const w = 560;
  c.save(); const g = c.createLinearGradient(sx - w, 0, sx + w, 0); g.addColorStop(0, 'rgba(26,26,34,0)'); g.addColorStop(0.3, 'rgba(26,26,34,0.5)'); g.addColorStop(0.7, 'rgba(26,26,34,0.5)'); g.addColorStop(1, 'rgba(26,26,34,0)');
  c.fillStyle = g; for (let y = 200; y < 1760; y += 40) { c.globalAlpha = k * (1 - 0.55 * (y - 200) / 1560); c.fillRect(sx - w, y, w * 2, 40); }
  c.globalAlpha = 1; c.strokeStyle = `rgba(190,196,210,${0.3 * k})`; c.lineWidth = 2; const rr = rng(SEED41 + 171);
  for (let i = 0; i < 140; i++) { const x = sx - w * 0.8 + rr() * w * 1.6, ph = (T * (1.6 + rr()) + rr()) % 1, y = 300 + ph * 1400; c.beginPath(); c.moveTo(x + ph * 20, y); c.lineTo(x + ph * 20 - 14, y + 60); c.stroke(); }
  const dg = c.createRadialGradient(sx, 1560, 0, sx, 1560, 520); dg.addColorStop(0, `rgba(110,96,80,${0.35 * k})`); dg.addColorStop(1, 'rgba(110,96,80,0)'); c.fillStyle = dg; c.save(); c.translate(0, 1560); c.scale(1, 0.35); c.translate(0, -1560); c.fillRect(sx - 520, 1040, 1040, 1040); c.restore();
  c.restore(); }
function rain41(c, T, a) { if (a <= 0) return; T += 100; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.strokeStyle = `rgba(200,206,220,${0.22 * a})`; c.lineWidth = 2; const r = rng(SEED41 + 172);
  for (let i = 0; i < 160; i++) { const x = r() * (W + 200) - 100, ph = (T * (1.4 + r() * 0.6) + r()) % 1, y = -100 + ph * (H + 200); c.beginPath(); c.moveTo(x, y); c.lineTo(x - 16, y + 70); c.stroke(); } c.restore(); }
// the ruin sweeps behind the front: fall/dry as a function of screen x
const behind41 = sx => x => clamp((sx - x) / 260);

// ---------- inside a garden, at eye level: rows of vines one behind the other, palms behind, the middle path; people on the path
// o: z cx cy; sky/to/k; lush; fall/dry; storm; light {x, a}; items(push) (sorted by y); vision; dark; post; sunA
function inside41(c, T, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1250, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const storm = o.storm || 0, dim = clamp(storm * 0.85 + (o.dim || 0)), lush = o.lush || 0;
  sky0(c, skyStops(o.sky || 'gold', o.to || (storm > 0 ? 'grey' : null), o.to ? (o.k || 0) : storm));
  if (o.sunA) bigSun30(c, o.sunX === undefined ? 860 : o.sunX, o.sunY === undefined ? 980 : o.sunY, 50, o.sunCol || '#ffd890', o.sunA * (1 - storm));
  cloudBank(c, T, 300, 6, mix('#fff0dc', '#3a3c48', storm), 0.07 + 0.4 * storm, SEED41 + 8, 8);
  const fogC = mix(o.haze || '#f4d8b8', '#3a3c4a', dim), dryM = valAt41(o.dry === undefined ? o.fall : o.dry, 540);
  ridgeW(c, 1110, 220, 0.0026, SEED41 + 5, mix('#8a8aa6', '#22243a', dim)); hazeW(c, 1160, 260, fogC, 0.5);
  ridgeW(c, 1250, 70, 0.004, SEED41 + 9, mix('#8a8a5a', '#2a2c30', dim)); hazeW(c, 1290, 120, fogC, 0.3);
  { const top = mix(mix('#7a8a48', '#8a7a5a', dryM), '#2a2a2c', dim * 0.75), bot = mix(mix('#5a4630', '#6a5a44', dryM), '#16141c', dim * 0.75);
    const g = c.createLinearGradient(0, 1290, 0, H + 300); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(-2600, 1290, 6300, H + 1000); }
  for (let i = 0, r = rng(SEED41 + 180); i < 22; i++) { const x = -800 + i * 130 + r() * 50; palm41(c, x, 1296, 0.78 + r() * 0.1, T, SEED41 + 181 + i, valAt41(o.dry === undefined ? o.fall : o.dry, x) * 0.85, { dim, lush, gust: o.gust }); }
  const Y = [1334, 1378, 1436, 1516, 1626], S = [0.38, 0.48, 0.62, 0.82, 1.08];
  { const pc = mix(mix('#c8b080', '#c0aa86', dryM), '#3a3a44', dim * 0.75), pg = c.createLinearGradient(0, 1300, 0, 2000); pg.addColorStop(0, hexA(pc, 0)); pg.addColorStop(0.5, hexA(pc, 0.22)); pg.addColorStop(1, hexA(pc, 0.3));
    c.fillStyle = pg; c.save(); c.filter = 'blur(6px)'; c.beginPath(); c.moveTo(510, 1300); c.lineTo(570, 1300); c.lineTo(900, H + 300); c.lineTo(180, H + 300); c.closePath(); c.fill(); c.restore(); }
  Y.forEach((y, j) => { c.strokeStyle = hexA('#2a1a0c', 0.22); c.lineWidth = 2 + j; c.beginPath(); c.moveTo(-2600, y + 4 + j * 2); c.lineTo(3600, y + 4 + j * 2); c.stroke();
    const vo = { fall: o.fall, dry: o.dry, lush, dim };
    if (j < 4) vine41(c, -1000 + (j % 2) * 60 * S[j], 2100, y, S[j], T, SEED41 + 200 + j, vo);
    else { vine41(c, -1400, 250, y, S[j], T, SEED41 + 204, vo); vine41(c, 830, 2400, y, S[j], T, SEED41 + 205, vo); } });
  { const r = rng(SEED41 + 210); for (let i = 0; i < 60; i++) { const q = r(), yy = 1640 + q * 520, x = -500 + r() * 2100, sz = 2 + q * 10, cv = r();
    c.fillStyle = hexA(mix(mix('#7a6a44', '#8a7a5a', dryM), cv > 0.5 ? '#1a1410' : '#fff4e0', 0.4), 0.5); c.beginPath(); c.ellipse(x, yy, sz, sz * 0.45, 0, 0, 6.283); c.fill(); } }
  if (o.light) lightFromAbove(c, T, o.light.x, o.light.a, o.light.w || 360);
  const it = []; if (o.items) o.items((y, fn) => it.push({ y, fn })); it.sort((a, b) => a.y - b.y).forEach(i => i.fn());
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 10, bc => { vine41(bc, -700, 160, 2140, 2.3, T, SEED41 + 220, { fall: o.fall, dry: o.dry, lush, dim }); vine41(bc, 1000, 1900, 2160, 2.3, T, SEED41 + 221, { fall: o.fall, dry: o.dry, lush, dim }); }, 3);
  if (o.rain) rain41(c, T, o.rain);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (storm > 0) { c.fillStyle = `rgba(20,22,34,${0.35 * storm})`; c.fillRect(0, 0, W, H); }
  if (o.vision) visionFx34(c, o.vision);
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.35 + 0.25 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- close-up: his two hands turning over and over (« he began to turn his palms », Al-Kahf 42) before the collapsed vines
function hand41(c, x, y, ang, f, side, lit) { const k = Math.max(0.32, Math.abs(f)), palmUp = f > 0, sg = (f >= 0 ? 1 : -1) * side;
  const sk = palmUp ? '#d8a888' : '#b27a56', dk = mix(sk, '#3a1a0c', 0.45), lt = mix(sk, '#fff0e0', 0.25 * lit);
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(1.9, 1.9 * k * sg);
  // thumb (on one side; it changes side when the hand turns over)
  limb(c, [24, 30], [62, 62], [96, 66], 26, 18, mix(sk, '#000000', 0.08));
  // fingers
  [[-33, 66], [-11, 80], [11, 76], [32, 60]].forEach(([fy, len], i) => { const L = len * (palmUp ? 0.86 : 1); const g = c.createLinearGradient(0, fy - 11, 0, fy + 11); g.addColorStop(0, lt); g.addColorStop(1, dk);
    c.fillStyle = g; c.beginPath(); c.roundRect(92, fy - 10.5, L, 21, 10.5); c.fill();
    c.strokeStyle = hexA(dk, 0.5); c.lineWidth = 1.5; c.beginPath(); c.moveTo(92 + L * 0.45, fy - 8); c.lineTo(92 + L * 0.45, fy + 8); c.stroke();
    if (!palmUp) { c.fillStyle = hexA('#f4d8c8', 0.6); c.beginPath(); c.ellipse(92 + L - 9, fy, 7, 6, 0, 0, 6.283); c.fill(); } });
  // palm / back of the hand
  const g = c.createLinearGradient(0, -48, 0, 48); g.addColorStop(0, lt); g.addColorStop(0.5, sk); g.addColorStop(1, dk);
  c.fillStyle = g; c.beginPath(); c.moveTo(0, -36); c.bezierCurveTo(40, -50, 90, -50, 104, -40); c.lineTo(108, 40); c.bezierCurveTo(80, 52, 30, 50, 0, 38); c.closePath(); c.fill();
  c.strokeStyle = hexA(dk, 0.55); c.lineWidth = 2;
  if (palmUp) { c.beginPath(); c.moveTo(20, 24); c.quadraticCurveTo(60, 4, 100, 10); c.moveTo(30, -18); c.quadraticCurveTo(64, -4, 100, -22); c.moveTo(70, 34); c.quadraticCurveTo(60, 0, 76, -36); c.stroke(); }
  else { c.beginPath(); [-33, -11, 11, 32].forEach(fy => { c.moveTo(30, fy * 0.6); c.lineTo(88, fy); }); c.stroke(); c.fillStyle = hexA(lt, 0.6); [-33, -11, 11, 32].forEach(fy => { c.beginPath(); c.ellipse(96, fy, 6, 8, 0, 0, 6.283); c.fill(); }); }
  c.restore(); }
function forearm41(c, sx, sy, hx, hy, f, side, T, lit) { const ang = Math.atan2(hy - sy, hx - sx), L = Math.hypot(hx - sx, hy - sy);
  c.save(); c.translate(sx, sy); c.rotate(ang);
  const g = c.createLinearGradient(0, -100, 0, 100); g.addColorStop(0, mix(RICH41.robe, '#ffffff', 0.18 * lit)); g.addColorStop(0.5, RICH41.robe); g.addColorStop(1, mix(RICH41.robe, '#000000', 0.45));
  c.fillStyle = g; c.beginPath(); c.moveTo(-40, -100); c.quadraticCurveTo(L * 0.5, -92, L - 26, -76); c.lineTo(L - 26, 76); c.quadraticCurveTo(L * 0.5, 94, -40, 104); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(0,0,0,0.2)'; c.lineWidth = 4; c.beginPath(); c.moveTo(40, -60); c.quadraticCurveTo(L * 0.5, -40, L - 60, -30); c.moveTo(20, 50); c.quadraticCurveTo(L * 0.45, 40, L - 70, 34); c.stroke();
  c.fillStyle = RICH41.trim; c.fillRect(L - 46, -78, 20, 156); c.fillStyle = hexA('#fff0c0', 0.5); c.fillRect(L - 44, -76, 4, 152);
  c.fillStyle = RICH41.inner; c.beginPath(); c.ellipse(L - 22, 0, 18, 70, 0, 0, 6.283); c.fill();
  c.restore();
  hand41(c, hx, hy, ang + (side > 0 ? -0.15 : 0.15), f, side, lit); }
function hands41(c, T, o = {}) { T += 100;
  blurLayer(c, 16, bc => inside41(bc, T, NX41({ fall: 1, dry: 1, sky: 'grey', z: 1.5, cx: 540, cy: 1300, fg: false }, o.bg || {})), 4);
  c.fillStyle = 'rgba(14,12,14,0.35)'; c.fillRect(0, 0, W, H);
  const f = Math.sin(T * 2.4) * (o.still ? 0.2 : 1) + (o.still ? 0.8 : 0), tr = Math.sin(T * 13) * 2;
  forearm41(c, -160, 2050, 300 + tr, 1330, f, 1, T, 1); forearm41(c, 1240, 2050, 780 - tr, 1330, f, -1, T, 1);
  const v = c.createRadialGradient(W / 2, H * 0.6, H * 0.2, W / 2, H * 0.6, H * 0.75); v.addColorStop(0, 'rgba(6,4,4,0)'); v.addColorStop(1, 'rgba(6,4,4,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- people on the hill
const RX41 = 330, RY41 = 1850, FX41 = 760, FY41 = 1808;
function rich41(c, T, o = {}) { const x = o.x === undefined ? RX41 : o.x, y = o.y === undefined ? RY41 : o.y, h = o.h || 430;
  fig(c, RICH41, { x, y, h, dir: o.dir || 1, t: T, light: o.light === undefined ? 1 : o.light, wind: o.wind === undefined ? 0.45 : o.wind, ink: 0.75, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua, pose: o.pose || 'stand', walk: o.walk }); return { x, y, h }; }
function friend41(c, T, o = {}) { const x = o.x === undefined ? FX41 : o.x, y = o.y === undefined ? FY41 : o.y, h = o.h || 410;
  fig(c, FRIEND41, { x, y, h, dir: o.dir || -1, t: T + 2, light: o.light === undefined ? 1 : o.light, wind: o.wind === undefined ? 0.4 : o.wind, ink: 0.75, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua, pose: o.pose || 'stand', walk: o.walk }); return { x, y, h }; }

// ---------- texts and markers
function seriesTag41(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 41', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText41(c, a) { ctaText29(c, a); }
function quote41(c, l1, l2, a, y, s1, s2, k2) { if (a <= 0) return; topShade(c, a * 1.3); bigWord(c, l1, y, a, s1); if (l2 && k2 > 0) bigWord(c, l2, y + 104, a * k2, s2 * (0.88 + 0.12 * k2), '#f6c453'); }
// the four great stories of sura Al-Kahf, in the order of the sura; the current one in gold
function kahfFour41(c, a, y = 560, cur = 1) { if (a <= 0) return; const L = ['LA CAVERNE', 'LES DEUX JARDINS', 'MOUSSA ET AL-KHIDR', 'DHUL-QARNAYN'];
  c.save(); c.globalAlpha = a; L.forEach((t, i) => { const yy = y + i * 64, on = i === cur;
    c.fillStyle = on ? 'rgba(40,26,8,0.7)' : 'rgba(10,8,14,0.62)'; c.beginPath(); c.roundRect(250, yy - 28, 580, 54, 27); c.fill();
    c.strokeStyle = on ? '#f6c453' : 'rgba(251,231,198,0.35)'; c.lineWidth = on ? 3 : 1.5; c.stroke();
    textGlow(c, `${i + 1}.  ${t}`, W / 2, yy + 10, on ? '700 34px Lora' : '600 30px Lora', on ? '#f6c453' : '#fbe7c6', on ? 1 : 0.8, '#000', 10); }); c.restore(); }
// the words he did not say: blurred (a promise), then sharp in gold
function mashaa41(c, a, y, size, blur = 0) { if (a <= 0) return; c.save(); if (blur > 0) c.filter = `blur(${blur}px)`; arabic(c, 'ما شاء الله لا قوة إلا بالله', y, a, size); c.restore(); }

// ---------- the hero frame (first and last image): the two lush gardens at the golden hour, the owner on the hill, proud
const HERO41 = { sky: 'gold', sunA: 0.8, sunX: 830, sunY: 900, lush: 1, z: 1.0, cx: 540, cy: 1250 };
function heroItems41(c, T, o = {}) { return push => push(RY41, () => rich41(c, T, { h: 500, reach: o.reach === undefined ? 0.55 : o.reach, light: 1.05 })); }
function hero41(c, T, o = {}) { gardens41(c, T, NX41(HERO41, { items: heroItems41(c, T, o) }, o)); }
function hookTexts41(c, a) { if (a <= 0) return; quote2(c, 'DEUX JARDINS', 'QUI NE PÉRIRAIENT JAMAIS…', a, 260, 96, 70); seriesTag41(c, a); }
