
// =====================================================================================================================
// ---------- episode 39: Pharaoh's magicians (Ta-Ha 56-76, Al-A'raf 103-126, Ash-Shu'ara 34-51) · « Histoires du Coran »
// Moussa and Harun are prophets: white silhouettes, faces hidden by the veil of light (prophet: true). Pharaoh, the magicians,
// the guards and the people are faceless. Allah is never depicted (light, calligraphy only). Pharaoh's threat is never shown
// (a pointing arm, a red tint); the end of the magicians (Ibn Abbas: « martyrs ») is only golden light on an empty arena.
// Central set: the festival arena in front of Pharaoh's pylons (the « day of adornment », Ta-Ha 59), revisited in almost every
// scene; the sun climbs across the episode (dawn -> forenoon -> evening): the visual marker that moves forward.
const SEED39 = 3900, HZ39 = 1160;
const hY39 = y => Math.max(30, (y - HZ39) * 0.95); // height of a standing man by depth on the flat arena
const NX39 = (...a) => Object.assign({}, ...a);
const MUSA39 = Object.assign({}, MUSA, { veilGlow: 0.34 });
const HARUN39 = Object.assign({}, MUSA, { veilGlow: 0.3, robe: '#e4dece', trim: '#8aa2bc', band: '#8aa2bc' });
const PHAR39 = { robe: '#f2e8cf', wrap: '#e0b85a', skin: '#a8714f', trim: '#e0b85a', band: '#2a4a8a', inner: '#f6efdc', hood: false };
const MAG39 = [ // the magicians: dark robes, coloured trims (each one different)
  { robe: '#4e3070', wrap: '#6a5288', skin: '#94664a', trim: '#c0a0e8', band: '#c0a0e8', inner: '#d6cce0' },
  { robe: '#6a2e26', wrap: '#86463a', skin: '#a8714f', trim: '#e0906a', band: '#e0906a', inner: '#e0d0c0' },
  { robe: '#245056', wrap: '#3e6a6e', skin: '#8f5f42', trim: '#7ac8d0', band: '#7ac8d0', inner: '#ccdad6' },
  { robe: '#64481e', wrap: '#7e643a', skin: '#9a6a4c', trim: '#e8c060', band: '#e8c060', inner: '#e4d6b8' },
  { robe: '#5a2c52', wrap: '#74466c', skin: '#a8714f', trim: '#e080b8', band: '#e080b8', inner: '#dccad6' },
  { robe: '#2c3c6a', wrap: '#48588a', skin: '#94664a', trim: '#90b0f0', band: '#90b0f0', inner: '#ccd2e0' },
];
// the magicians' row in the arena (facing left, toward Moussa), far -> near
const MAGP39 = [{ x: 700, y: 1420 }, { x: 778, y: 1446 }, { x: 856, y: 1474 }, { x: 930, y: 1504 }, { x: 990, y: 1536 }, { x: 1050, y: 1570 }];
const MOUSA39 = { x: 215, y: 1580 }, HARUNP39 = { x: 135, y: 1518 }, DAIS39 = { x: 540, y: 1262 };
const pS39 = () => hY39(DAIS39.y) / 300; // scale of the dais group

// ---------- Egypt (from episode 7, refined)
function pyramid39(c, x, y, w, h, lit, dk, a = 1) {
  c.save(); c.globalAlpha *= a;
  c.fillStyle = lit; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w * 0.06, y - h); c.lineTo(x + w * 0.1, y); c.closePath(); c.fill();
  c.fillStyle = dk; c.beginPath(); c.moveTo(x + w * 0.1, y); c.lineTo(x - w * 0.06, y - h); c.lineTo(x + w / 2, y); c.closePath(); c.fill();
  c.strokeStyle = hexA(mix(dk, '#000000', 0.3), 0.18); c.lineWidth = 1.2;
  for (let k = 1; k < 14; k++) { const q = k / 14, yy = y - h * q; c.beginPath(); c.moveTo(lerp(x - w / 2, x - w * 0.06, q), yy); c.lineTo(lerp(x + w / 2, x - w * 0.06, q), yy); c.stroke(); }
  c.restore();
}
function glyphs39(c, x, y, w, h, col, seed, a = 0.5) { // abstract incised signs in registers (no figures)
  const r = rng(seed), rows = Math.max(1, Math.round(h / 34)), cell = h / rows;
  c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = Math.max(1.2, cell * 0.08);
  for (let j = 0; j < rows; j++) for (let xx = x + cell * 0.4; xx < x + w - cell * 0.4; xx += cell * (0.7 + r() * 0.4)) {
    const cy = y + j * cell + cell / 2, s = cell * 0.32, k = Math.floor(r() * 6); c.beginPath();
    if (k === 0) c.arc(xx, cy, s * 0.6, 0, 6.283);
    else if (k === 1) { c.moveTo(xx, cy - s); c.lineTo(xx, cy + s); }
    else if (k === 2) { c.moveTo(xx - s, cy); for (let q = 0; q <= 4; q++) c.lineTo(xx - s + q * s / 2, cy + (q % 2 ? -s * 0.4 : s * 0.4)); }
    else if (k === 3) c.arc(xx, cy + s * 0.5, s * 0.8, Math.PI, 0);
    else if (k === 4) { c.moveTo(xx - s * 0.8, cy + s * 0.6); c.lineTo(xx, cy - s); c.lineTo(xx + s * 0.8, cy + s * 0.6); c.closePath(); }
    else c.rect(xx - s * 0.6, cy - s * 0.25, s * 1.2, s * 0.5);
    c.stroke(); }
  c.lineWidth = 1.5; for (let j = 0; j <= rows; j++) { c.beginPath(); c.moveTo(x, y + j * cell); c.lineTo(x + w, y + j * cell); c.stroke(); }
  c.restore();
}
function pylon39(c, x, y, w, h, col, seed) { // temple gateway tower: battered walls, torus edge, cavetto cornice, reliefs, two masts with pennants
  const lt = mix(col, '#fff6e4', 0.3), dk = mix(col, '#1a0c06', 0.45), bat = w * 0.09;
  const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, lt); g.addColorStop(0.6, col); g.addColorStop(1, dk);
  c.fillStyle = g; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2 + bat, y - h); c.lineTo(x + w / 2 - bat, y - h); c.lineTo(x + w / 2, y); c.closePath(); c.fill();
  c.fillStyle = mix(col, '#1a0c06', 0.2); c.beginPath(); c.moveTo(x - w / 2 + bat - w * 0.03, y - h); c.quadraticCurveTo(x - w / 2 + bat - w * 0.05, y - h - h * 0.06, x - w / 2 + bat - w * 0.08, y - h - h * 0.09);
  c.lineTo(x + w / 2 - bat + w * 0.08, y - h - h * 0.09); c.quadraticCurveTo(x + w / 2 - bat + w * 0.05, y - h - h * 0.06, x + w / 2 - bat + w * 0.03, y - h); c.closePath(); c.fill(); // cavetto
  c.fillStyle = hexA(lt, 0.7); c.fillRect(x - w / 2 + bat - w * 0.08, y - h - h * 0.09, w - 2 * bat + w * 0.16, Math.max(2, h * 0.008));
  c.fillStyle = LAPIS; c.fillRect(x - w / 2 + bat, y - h + 2, w - 2 * bat, Math.max(3, h * 0.018)); // painted band under the cornice
  c.save(); c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2 + bat, y - h); c.lineTo(x + w / 2 - bat, y - h); c.lineTo(x + w / 2, y); c.closePath(); c.clip();
  glyphs39(c, x - w / 2 + bat + w * 0.1, y - h * 0.84, w - 2 * bat - w * 0.2, h * 0.5, dk, seed, 0.3);
  c.strokeStyle = hexA(dk, 0.14); c.lineWidth = 1.5; for (let k = 1; k < 16; k++) { c.beginPath(); c.moveTo(x - w, y - h * k / 16); c.lineTo(x + w, y - h * k / 16); c.stroke(); } // courses
  c.fillStyle = hexA(dk, 0.18); c.fillRect(x + w * 0.18, y - h, w, h); // the shaded side
  c.restore();
}
function mast39(c, x, y, h, T, col, s = 1) { // a tall cedar mast with a long pennant flapping in the wind (festival)
  T += 100; c.strokeStyle = '#5a3a1e'; c.lineWidth = 5 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.stroke();
  c.strokeStyle = hexA('#e8c890', 0.5); c.lineWidth = 1.5 * s; c.beginPath(); c.moveTo(x - 1.5 * s, y); c.lineTo(x - 1.5 * s, y - h); c.stroke();
  const L = 150 * s, n = 14; c.fillStyle = col; c.beginPath();
  for (let i = 0; i <= n; i++) { const q = i / n, xx = x + q * L, yy = y - h + 6 * s + Math.sin(q * 5 - T * 4 + x) * 9 * s * q + q * 14 * s; c.lineTo(xx, yy); }
  for (let i = n; i >= 0; i--) { const q = i / n, xx = x + q * L, yy = y - h + 6 * s + Math.sin(q * 5 - T * 4 + x) * 9 * s * q + q * 14 * s + lerp(26, 6, q) * s; c.lineTo(xx, yy); }
  c.closePath(); c.fill(); c.fillStyle = hexA('#ffffff', 0.22); c.fillRect(x, y - h + 4 * s, 4 * s, 24 * s);
}
function egColumn39(c, x, y, w, h, col) { // papyrus-bundle column: base, banded shaft, open bell capital, abacus
  const lt = mix(col, '#fff6e4', 0.35), dk = mix(col, '#1a0c06', 0.5);
  const g = c.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, lt); g.addColorStop(0.5, col); g.addColorStop(1, dk);
  c.fillStyle = g; c.fillRect(x - w * 0.95, y - w * 0.3, w * 1.9, w * 0.3);
  const top = y - h + w * 1.25;
  c.beginPath(); c.moveTo(x - w * 0.62, y - w * 0.3); c.quadraticCurveTo(x - w * 0.8, (y + top) / 2, x - w * 0.55, top); c.lineTo(x + w * 0.55, top); c.quadraticCurveTo(x + w * 0.8, (y + top) / 2, x + w * 0.62, y - w * 0.3); c.closePath(); c.fill();
  [0.12, 0.18].forEach(q => { c.fillStyle = LAPIS; c.fillRect(x - w * 0.6, top + (y - top) * q, w * 1.2, Math.max(1.5, w * 0.08)); });
  c.fillStyle = g; c.beginPath(); c.moveTo(x - w * 0.5, top); c.quadraticCurveTo(x - w * 1.2, top - w * 0.6, x - w * 1.25, top - w * 1.0); c.lineTo(x + w * 1.25, top - w * 1.0); c.quadraticCurveTo(x + w * 1.2, top - w * 0.6, x + w * 0.5, top); c.closePath(); c.fill();
  c.fillStyle = mix(col, '#1a0c06', 0.15); c.fillRect(x - w * 0.95, top - w * 1.25, w * 1.9, w * 0.26);
}
function obelisk39(c, x, y, w, h, col) {
  const lt = mix(col, '#fff6e4', 0.35), dk = mix(col, '#1a0c06', 0.4);
  c.fillStyle = mix(col, '#000000', 0.25); c.fillRect(x - w * 0.8, y - w * 0.5, w * 1.6, w * 0.5); // plinth
  c.fillStyle = lt; c.beginPath(); c.moveTo(x - w / 2, y - w * 0.5); c.lineTo(x - w * 0.32, y - h); c.lineTo(x, y - h - w * 0.5); c.lineTo(x, y - w * 0.5); c.closePath(); c.fill();
  c.fillStyle = dk; c.beginPath(); c.moveTo(x + w / 2, y - w * 0.5); c.lineTo(x + w * 0.32, y - h); c.lineTo(x, y - h - w * 0.5); c.lineTo(x, y - w * 0.5); c.closePath(); c.fill();
  c.fillStyle = '#f6d880'; c.beginPath(); c.moveTo(x - w * 0.32, y - h); c.lineTo(x, y - h - w * 0.5); c.lineTo(x + w * 0.32, y - h); c.closePath(); c.fill(); // gilded tip
  glyphs39(c, x - w * 0.3, y - h * 0.9, w * 0.28, h * 0.78, mix(col, '#1a0c06', 0.3), 17, 0.3);
}

// ---------- the dais: stepped platform, a light kiosk (four slender columns, cavetto roof), Pharaoh's gold seat
function seat39(c, x, y, s) { // a gold chair with lion legs and a cushion; y = base; seat top at y - 70*s
  c.save(); c.translate(x, y); c.scale(s, s);
  const g = c.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, '#8a5a1a'); g.addColorStop(0.35, '#f0c860'); g.addColorStop(0.55, '#fff0b0'); g.addColorStop(1, '#7a4a14');
  c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(0, 2, 70, 8, 0, 0, 6.283); c.fill();
  c.fillStyle = g; c.fillRect(-56, -170, 14, 170); c.fillRect(42, -170, 14, 170); // back posts
  c.fillRect(-60, -184, 120, 16); c.fillStyle = '#2a4a8a'; c.fillRect(-46, -168, 92, 80); // back panel (lapis)
  c.fillStyle = hexA('#f0c860', 0.7); for (let k = 0; k < 4; k++) c.fillRect(-40 + k * 24, -160, 8, 64);
  c.fillStyle = g; c.fillRect(-62, -74, 124, 12); // seat
  [-48, 48].forEach(lx => { c.fillRect(lx - 6, -64, 12, 58); c.beginPath(); c.ellipse(lx + 4, -4, 10, 6, 0, 0, 6.283); c.fill(); }); // lion legs
  c.fillStyle = '#9a1e2e'; c.beginPath(); c.roundRect(-58, -86, 116, 16, 6); c.fill();
  c.restore(); }
function dais39(c, T, o = {}) { const { x, y } = DAIS39, s = pS39(), nt = o.night || 0;
  const stone = mix('#d8bc8c', '#3a3030', nt * 0.7), lt = mix(stone, '#fff6e0', 0.35), dk = mix(stone, '#2a1a0c', 0.4);
  c.fillStyle = 'rgba(10,6,4,0.28)'; c.beginPath(); c.ellipse(x, y + 4 * s, 420 * s, 26 * s, 0, 0, 6.283); c.fill();
  for (let k = 0; k < 3; k++) { const w = (760 - k * 110) * s, hh = 34 * s, yy = y - k * hh;
    c.fillStyle = lt; c.fillRect(x - w / 2, yy - hh, w, hh * 0.32); c.fillStyle = stone; c.fillRect(x - w / 2, yy - hh * 0.68, w, hh * 0.68);
    c.fillStyle = hexA(dk, 0.5); c.fillRect(x - w / 2, yy - 3 * s, w, 3 * s); }
  const top = y - 102 * s;
  c.fillStyle = '#9a2a24'; c.fillRect(x - 70 * s, top - 2 * s, 140 * s, 104 * s); c.fillStyle = hexA('#e0b85a', 0.8); c.fillRect(x - 70 * s, top - 2 * s, 6 * s, 104 * s); c.fillRect(x + 64 * s, top - 2 * s, 6 * s, 104 * s); // the red carpet down the steps
  // kiosk: four slender columns and a cavetto roof
  const cw = 15 * s, ch = 470 * s, xs = [-210, -120, 120, 210];
  xs.forEach((dx, i) => { if (i === 1 || i === 2) return; egColumn39(c, x + dx * s, top, cw, ch, mix('#e8d4a8', '#3a3434', nt * 0.7)); });
  if (o.people) o.people(c, top, s);
  [-120, 120].forEach(dx => egColumn39(c, x + dx * s, top, cw, ch, mix('#e8d4a8', '#3a3434', nt * 0.7)));
  const ry = top - ch; c.fillStyle = mix('#c8a870', '#2a2828', nt * 0.7); c.fillRect(x - 250 * s, ry - 26 * s, 500 * s, 30 * s);
  c.fillStyle = mix(LAPIS, '#1a1a2a', nt * 0.5); c.fillRect(x - 250 * s, ry - 8 * s, 500 * s, 8 * s);
  c.fillStyle = mix('#b89460', '#262424', nt * 0.7); c.beginPath(); c.moveTo(x - 262 * s, ry - 26 * s); c.quadraticCurveTo(x - 270 * s, ry - 50 * s, x - 284 * s, ry - 58 * s); c.lineTo(x + 284 * s, ry - 58 * s); c.quadraticCurveTo(x + 270 * s, ry - 50 * s, x + 262 * s, ry - 26 * s); c.closePath(); c.fill();
  for (let i = 0; i < 16; i++) { const fx = x - 240 * s + i * 32 * s; c.fillStyle = i % 2 ? '#c8503a' : '#3a6a72'; c.beginPath(); c.moveTo(fx, ry + 4 * s); c.lineTo(fx + 16 * s, ry + 26 * s); c.lineTo(fx + 32 * s, ry + 4 * s); c.closePath(); c.fill(); } // fringe
  return top; }
// Pharaoh on his seat (sit) or standing (stand) on the dais; o.point = arm pointing at the magicians, o.armUp
function pharaoh39(c, T, top, s, o = {}) { const x = DAIS39.x, h = 300 * s * 1.05;
  if (o.stand) { const ph = { x, y: top, h, dir: o.dir || 1, t: T, light: 1, wind: 0.15, ink: 0.7, reach: o.point || 0, armUp: o.armUp || 0 }; fig(c, PHAR39, ph); nemes(c, ph); return; }
  seat39(c, x, top, s * 1.05);
  const ph = { x, y: top - 72 * s * 1.05, h, dir: o.dir || 1, t: T, light: 1, wind: 0.1, ink: 0.7, pose: 'sit' }; fig(c, PHAR39, ph); nemes(c, ph); }
function guards39(c, T, top, s, o = {}) { [-1, 1].forEach((d, i) => { const gx = DAIS39.x + d * 175 * s; soldier(c, { x: gx, y: top, h: 300 * s, dir: -d, t: T + i, light: 1, wind: 0.1, ink: 0.3 }); }); }

// ---------- the crowd around the arena (rows in perspective on both sides, leaving the middle free)
const edge39 = y => 250 + (y - HZ39) * 0.95; // half-width of the free arena at depth y
const CROWD39 = (() => { const r = rng(SEED39 + 5), L = [], rows = [1196, 1214, 1236, 1262, 1294, 1334, 1384, 1446, 1522, 1612, 1720, 1850];
  rows.forEach((y, ri) => { const h = hY39(y); [-1, 1].forEach(side => { const e0 = edge39(y) + 10 + r() * 30, span = ri < 4 ? 1300 : 900;
    for (let d = e0; d < e0 + span; d += h * (0.3 + r() * 0.16)) { const x = 540 + side * d + (r() - 0.5) * h * 0.1;
      L.push({ x, y: y + (r() - 0.5) * h * 0.12, side, f: Math.floor(r() * FOLK.length), ph: r() * 9, child: r() < 0.12, k: r(), arm: r() }); } }); });
  return L; })();
function tinyPerson39(c, x, y, h, p, T, nt) { // a distant spectator (cheap: robe + head cloth), facing the arena
  const col = mix(FOLK[p.f].robe, '#1a1a26', nt * 0.7), wr = mix(FOLK[p.f].wrap, '#2a2a36', nt * 0.7), w = h * 0.2;
  c.fillStyle = col; c.beginPath(); c.moveTo(x - w, y); c.lineTo(x - w * 0.6, y - h * 0.78); c.lineTo(x + w * 0.6, y - h * 0.78); c.lineTo(x + w, y); c.closePath(); c.fill();
  c.fillStyle = mix(col, '#ffffff', 0.18); c.fillRect(x - p.side * w * 0.5, y - h * 0.76, w * 0.35, h * 0.72);
  c.fillStyle = wr; c.beginPath(); c.ellipse(x, y - h * 0.86, h * 0.085, h * 0.1, 0, 0, 6.283); c.fill(); }
function crowd39(c, T, o = {}) { const items = []; const nt = o.night || 0, sc = Math.abs(c.getTransform().a), [vx0, vx1, vy0, vy1] = vis38(c);
  CROWD39.forEach((p, i) => { if (o.only && !o.only(p)) return; const h = hY39(p.y) * (p.child ? 0.8 : 1);
    if (p.x + 0.5 * h < vx0 || p.x - 0.5 * h > vx1 || p.y - 1.1 * h > vy1 || p.y + 10 < vy0) return;
    items.push({ y: p.y, fn: () => {
      if (h * sc < 70) { tinyPerson39(c, p.x, p.y, h, p, T, nt); return; }
      const lb = (o.recoil || 0) * (0.1 + 0.08 * p.k) * p.side, dir = -p.side, base = { x: p.x, y: p.y, h: hY39(p.y), child: p.child, dir, t: T + p.ph, light: 1 - nt * 0.6, wind: 0.2, ink: 0 };
      const arm = (o.raise || 0) * (p.arm > 0.45 ? 1 : 0), shield = (o.recoil || 0) * (p.arm > 0.6 ? 1 : 0);
      Object.assign(base, { armUp: arm * 0.8, reach: shield * 0.7 });
      if (lb) lean(c, p.x, p.y, lb, () => fig(c, FOLK[p.f], base)); else fig(c, FOLK[p.f], base); } }); });
  return items; }

// ---------- the magicians' ropes and sticks (the illusion: « their ropes and sticks seemed to him to crawl », Ta-Ha 66)
const ROPES39 = (() => { const r = rng(SEED39 + 9), L = []; for (let i = 0; i < 14; i++) { const u = (i + 0.5) / 14;
  L.push({ x: lerp(360, 800, u) + (r() - 0.5) * 60, y: 1515 + r() * 135 + (u - 0.5) * 20, L: 80 + r() * 70, ph: r() * 6, ang: (r() - 0.5) * 0.7, stick: r() < 0.3, d: r() }); } return L.sort((a, b) => a.y - b.y); })();
// one rope / stick lying on the sand. wig 0 = still, 1 = writhing (the illusion); crawl = slides toward Moussa; gone 0..1 = swallowed (shrinks to the head point gx, gy)
function rope39(c, p, T, o = {}) { const gone = o.gone || 0; if (gone >= 1) return; T += 100;
  const wig = o.wig || 0, s = hY39(p.y) / 300, L = p.L * s * 1.5, crawl = (o.crawl || 0) * 60 * s;
  c.save(); let cx = p.x - crawl, cy = p.y; if (gone > 0) { cx = lerp(cx, o.gx, ease(gone)); cy = lerp(cy, o.gy, ease(gone)); }
  c.translate(cx, cy); c.rotate(p.ang); const k = 1 - ease(gone) * 0.9; c.scale(k, k);
  c.fillStyle = 'rgba(30,18,8,0.28)'; c.beginPath(); c.ellipse(0, 4 * s, L * 0.52, 7 * s, 0, 0, 6.283); c.fill();
  const pts = []; for (let i = 0; i <= 24; i++) { const q = i / 24, xx = (q - 0.5) * L,
    yy = (p.stick ? 0 : Math.sin(q * 7 + p.ph) * 6 * s + Math.sin(q * 2.2 + p.ph) * 9 * s) + Math.sin(q * 9 - T * 8 + p.ph) * (p.stick ? 6 : 12) * s * wig * (0.4 + q * 0.6) - (p.stick ? 0 : wig * Math.sin(q * Math.PI) * 4 * s);
    pts.push([xx, yy]); }
  const line = () => { c.beginPath(); pts.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); };
  c.lineCap = 'round'; c.lineJoin = 'round';
  if (p.stick) { c.strokeStyle = '#4a2e18'; c.lineWidth = 10 * s; line(); c.stroke(); c.strokeStyle = '#8a5a34'; c.lineWidth = 6 * s; line(); c.stroke(); c.strokeStyle = hexA('#e8c090', 0.5); c.lineWidth = 2 * s; c.translate(0, -2 * s); line(); c.stroke(); }
  else { c.strokeStyle = '#5a3e1e'; c.lineWidth = 10 * s; line(); c.stroke(); c.strokeStyle = '#a07a44'; c.lineWidth = 6.5 * s; line(); c.stroke();
    c.strokeStyle = hexA('#3a2410', 0.4); c.lineWidth = 1.6 * s; c.setLineDash([3 * s, 7 * s]); line(); c.stroke(); c.setLineDash([]); // the twist of the cord
    c.strokeStyle = hexA('#f0d8a8', 0.45); c.lineWidth = 2 * s; c.translate(0, -2.5 * s); line(); c.stroke(); }
  c.restore(); }
function ropeAura39(c, T, k) { if (k <= 0) return; T += 100; c.save(); c.globalCompositeOperation = 'lighter'; // the bewitched air above the field (violet shimmer, pulsing)
  glow(c, 580, 1590, 420, '#8a60ff', 0.16 * k * (0.75 + 0.25 * Math.sin(T * 7))); glow(c, 470, 1620, 260, '#b080ff', 0.1 * k * (0.7 + 0.3 * Math.sin(T * 5 + 1))); c.restore(); }
// drag marks left on the sand where the ropes were (the empty field, after)
function marks39(c, a = 1) { if (a <= 0) return; ROPES39.forEach(p => { const s = hY39(p.y) / 300, L = p.L * s * 1.5; c.save(); c.translate(p.x, p.y); c.rotate(p.ang);
  c.strokeStyle = `rgba(110,74,40,${0.28 * a})`; c.lineWidth = 7 * s; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 12; i++) { const q = i / 12, xx = (q - 0.5) * L, yy = Math.sin(q * 7 + p.ph) * 6 * s; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke();
  c.strokeStyle = `rgba(255,236,200,${0.22 * a})`; c.lineWidth = 2 * s; c.translate(0, 4 * s); c.stroke(); c.restore(); }); }

// the serpent's head (local frame: x forward, hinge at 0,0): rounded viper head, eye with slit pupil, jaws that open
function serpentHead39(c, hs, open, body, T) {
  const dk = mix(body, '#000000', 0.25), lt = mix(body, '#d8c890', 0.3);
  c.save(); c.rotate(open * 0.5); c.fillStyle = dk; c.beginPath(); c.moveTo(-18 * hs, 6 * hs); c.bezierCurveTo(8 * hs, 24 * hs, 42 * hs, 20 * hs, 58 * hs, 8 * hs); c.lineTo(-4 * hs, 2 * hs); c.closePath(); c.fill();
  if (open > 0.12) { c.fillStyle = '#7a2a24'; c.beginPath(); c.moveTo(-2 * hs, 4 * hs); c.bezierCurveTo(14 * hs, 12 * hs, 40 * hs, 12 * hs, 54 * hs, 7 * hs); c.lineTo(-2 * hs, 2 * hs); c.fill(); }
  c.restore();
  c.save(); c.rotate(-open * 0.3);
  if (open > 0.12) { c.fillStyle = '#5a1a16'; c.beginPath(); c.moveTo(-2 * hs, 0); c.lineTo(56 * hs, 2 * hs); c.lineTo(54 * hs, 8 * hs); c.lineTo(-2 * hs, 8 * hs); c.fill();
    c.fillStyle = '#f0e8d0'; [[44, 6], [50, 6]].forEach(([fx, fy]) => { c.beginPath(); c.moveTo(fx * hs, fy * hs); c.lineTo((fx + 2) * hs, (fy + 9) * hs); c.lineTo((fx + 4) * hs, fy * hs); c.fill(); }); }
  const g = c.createLinearGradient(0, -34 * hs, 0, 8 * hs); g.addColorStop(0, lt); g.addColorStop(1, dk); c.fillStyle = g;
  c.beginPath(); c.moveTo(-26 * hs, -24 * hs); c.bezierCurveTo(6 * hs, -38 * hs, 46 * hs, -30 * hs, 64 * hs, -8 * hs); c.quadraticCurveTo(70 * hs, 2 * hs, 58 * hs, 6 * hs); c.lineTo(-26 * hs, 12 * hs); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(20,12,4,0.6)'; c.lineWidth = 1.6 * hs; c.stroke();
  c.fillStyle = hexA(dk, 0.6); c.beginPath(); c.ellipse(26 * hs, -22 * hs, 14 * hs, 4 * hs, -0.15, 0, 6.283); c.fill(); // brow ridge
  c.fillStyle = '#e8c040'; c.beginPath(); c.ellipse(28 * hs, -15 * hs, 6 * hs, 4.6 * hs, 0, 0, 6.283); c.fill(); c.fillStyle = '#100800'; c.fillRect(27 * hs, -19 * hs, 2.2 * hs, 8 * hs);
  c.fillStyle = '#140c04'; c.beginPath(); c.arc(58 * hs, -5 * hs, 1.8 * hs, 0, 6.283); c.fill();
  c.restore();
  if (open < 0.3 && Math.sin((T + 100) * 6) > 0.45) { c.strokeStyle = '#a02424'; c.lineWidth = 2.5 * hs; c.beginPath(); c.moveTo(64 * hs, 2 * hs); c.lineTo(86 * hs, 2 * hs); c.lineTo(96 * hs, -4 * hs); c.moveTo(86 * hs, 2 * hs); c.lineTo(96 * hs, 8 * hs); c.stroke(); } }
// ---------- Moussa's staff and the serpent. grow 0 = the staff lying on the sand, 1 = a great serpent; rise lifts the head; open = jaws
function serpent39(c, x, y, s, T, o = {}) { T += 100;
  const L = (o.len || 560) * s, dir = o.dir || 1, grow = clamp(o.grow === undefined ? 1 : o.grow), rise = o.rise || 0, N = 56, sp = o.speed || 3.2;
  const pts = [];
  for (let i = 0; i <= N; i++) { const u = i / N, wave = Math.sin(u * 2.4 * Math.PI - T * sp) * 40 * s * (0.35 + 0.65 * u) * (u < 0.8 ? 1 : 1 - (u - 0.8) / 0.2) + (o.sway || 0) * Math.sin(T * 1.3) * 40 * s * u * u;
    const hu = clamp((u - 0.68) / 0.32), lift = rise * hu * hu * 260 * s;
    pts.push([x + dir * u * L * lerp(0.62, 1, grow), y + lerp(0, wave, grow) - lerp(0, lift, grow)]); }
  const width = u => lerp(10 * s, s * (8 + 46 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.06 + 0.02)), 0.5)), grow) * (u > 0.95 ? 1.18 : 1);
  const L1 = [], R1 = [];
  pts.forEach((p, i) => { const q = pts[Math.min(N, i + 1)], pr = pts[Math.max(0, i - 1)], dx = q[0] - pr[0], dy = q[1] - pr[1], l = Math.hypot(dx, dy) || 1, w = width(i / N) / 2;
    L1.push([p[0] - dy / l * w, p[1] + dx / l * w]); R1.push([p[0] + dy / l * w, p[1] - dx / l * w]); });
  c.fillStyle = 'rgba(30,18,8,0.3)'; c.beginPath(); c.ellipse(x + dir * L * 0.45, y + 16 * s, L * 0.55, 14 * s, 0, 0, 6.283); c.fill();
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x + dir * L * 0.5, y - 40 * s, L * 0.8, '#fff2d0', 0.4 * o.glow); c.restore(); }
  const body = mix('#6a4a26', '#4a4a24', grow), g = c.createLinearGradient(0, y - 300 * s, 0, y + 40 * s); g.addColorStop(0, mix(body, '#d8c080', 0.35)); g.addColorStop(0.6, body); g.addColorStop(1, mix(body, '#000000', 0.45));
  c.fillStyle = grow < 0.3 ? mix('#6a4424', body, grow / 0.3) : g; c.beginPath(); c.moveTo(L1[0][0], L1[0][1]); L1.forEach(p => c.lineTo(p[0], p[1])); [...R1].reverse().forEach(p => c.lineTo(p[0], p[1])); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(20,12,4,0.55)'; c.lineWidth = 2 * s; c.stroke();
  if (grow < 0.3) { c.strokeStyle = hexA('#f0d8b0', 0.4 * (1 - grow / 0.3)); c.lineWidth = 2.5 * s; c.beginPath(); pts.forEach(([a, b], i) => i ? c.lineTo(a, b - 3 * s) : c.moveTo(a, b - 3 * s)); c.stroke(); } // the wood grain of the staff
  if (grow > 0.3) { c.save(); c.globalAlpha *= seg(grow, 0.3, 0.8); // belly, scales, head
    c.strokeStyle = 'rgba(230,210,150,0.4)'; c.lineWidth = 4 * s; c.beginPath(); L1.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
    for (let i = 2; i < N - 2; i++) { const [px, py] = pts[i], w = width(i / N) * 0.24; c.fillStyle = i % 3 ? 'rgba(24,18,6,0.42)' : 'rgba(210,190,120,0.3)'; c.beginPath(); c.moveTo(px - w, py); c.lineTo(px, py - w * 0.8); c.lineTo(px + w, py); c.lineTo(px, py + w * 0.8); c.closePath(); c.fill(); }
    const [hx, hy] = pts[N], [qx, qy] = pts[N - 3], ang = Math.atan2(hy - qy, hx - qx), hs = s * lerp(0.4, 1.1, grow), open = o.open || 0;
    c.save(); c.translate(hx, hy); c.rotate(ang); serpentHead39(c, hs, open, body, T);
    c.restore(); c.restore(); }
  return pts[N]; }
// the serpent whose head goes where it is sent: tail fixed at (x0, y0), head at (x1, y1) lifted by `lift`; the spine is a bezier with a travelling S-wave
function serpentTo39(c, x0, y0, x1, y1, s, T, o = {}) { T += 100;
  const N = 60, lift = o.lift || 0, dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len, bend = (o.bend === undefined ? 0.25 : o.bend) * len;
  const cx1 = x0 + dx * 0.33 + nx * bend, cy1 = y0 + dy * 0.33 + ny * bend, cx2 = x0 + dx * 0.7 - nx * bend * 0.6, cy2 = y0 + dy * 0.7 - ny * bend * 0.6 - lift * 0.4;
  const pts = []; for (let i = 0; i <= N; i++) { const u = i / N, a = (1 - u) ** 3, b = 3 * (1 - u) ** 2 * u, d = 3 * (1 - u) * u * u, e = u ** 3;
    const hu = clamp((u - 0.75) / 0.25), w = Math.sin(u * 3 * Math.PI - T * 3.2) * 22 * s * Math.sin(Math.PI * u) * (1 - hu);
    pts.push([a * x0 + b * cx1 + d * cx2 + e * x1 + nx * w, a * y0 + b * cy1 + d * cy2 + e * (y1 - lift) + ny * w - hu * hu * lift * 0.0]); }
  const width = u => s * (8 + 46 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.06 + 0.02)), 0.5)) * (u > 0.95 ? 1.18 : 1);
  const L1 = [], R1 = []; pts.forEach((p, i) => { const q = pts[Math.min(N, i + 1)], pr = pts[Math.max(0, i - 1)], ddx = q[0] - pr[0], ddy = q[1] - pr[1], l = Math.hypot(ddx, ddy) || 1, w = width(i / N) / 2;
    L1.push([p[0] - ddy / l * w, p[1] + ddx / l * w]); R1.push([p[0] + ddy / l * w, p[1] - ddx / l * w]); });
  c.fillStyle = 'rgba(30,18,8,0.3)'; c.beginPath(); pts.forEach(([a, b], i) => { const gy = lerp(y0, y1, i / N) + 14 * s; i ? c.lineTo(a, gy) : c.moveTo(a, gy); }); c.lineWidth = 40 * s; c.strokeStyle = 'rgba(30,18,8,0.22)'; c.stroke();
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, (x0 + x1) / 2, (y0 + y1) / 2 - 40 * s, len * 0.7, '#fff2d0', 0.35 * o.glow); c.restore(); }
  const body = '#4a4a24', g = c.createLinearGradient(0, Math.min(y0, y1 - lift) - 60 * s, 0, Math.max(y0, y1) + 40 * s); g.addColorStop(0, mix(body, '#d8c080', 0.35)); g.addColorStop(0.6, body); g.addColorStop(1, mix(body, '#000000', 0.45));
  c.fillStyle = g; c.beginPath(); c.moveTo(L1[0][0], L1[0][1]); L1.forEach(p => c.lineTo(p[0], p[1])); [...R1].reverse().forEach(p => c.lineTo(p[0], p[1])); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(20,12,4,0.55)'; c.lineWidth = 2 * s; c.stroke();
  c.strokeStyle = 'rgba(230,210,150,0.4)'; c.lineWidth = 4 * s; c.beginPath(); L1.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
  for (let i = 2; i < N - 2; i++) { const [px, py] = pts[i], w = width(i / N) * 0.24; c.fillStyle = i % 3 ? 'rgba(24,18,6,0.42)' : 'rgba(210,190,120,0.3)'; c.beginPath(); c.moveTo(px - w, py); c.lineTo(px, py - w * 0.8); c.lineTo(px + w, py); c.lineTo(px, py + w * 0.8); c.closePath(); c.fill(); }
  const [hx, hy] = pts[N], [qx, qy] = pts[N - 4], ang = Math.atan2(hy - qy, hx - qx), hs = s * 1.1, open = o.open || 0;
  c.save(); c.translate(hx, hy); if (Math.cos(ang) < 0) { c.scale(-1, 1); c.rotate(Math.PI - ang); } else c.rotate(ang); serpentHead39(c, hs, open, body, T);
  c.restore(); return [hx, hy]; }
// the swallowing: the head visits the ropes from left to right (p 0..1); returns {head, gone(i)}
const ROPEORDER39 = ROPES39.map((p, i) => i).sort((a, b) => ROPES39[a].x - ROPES39[b].x);
function swallow39(p) { const n = ROPEORDER39.length, f = clamp(p) * n, k = Math.min(n - 1, Math.floor(f)), fr = f - k, A = ROPES39[ROPEORDER39[Math.max(0, k - 1)]], B = ROPES39[ROPEORDER39[k]];
  const e = ease(clamp(fr * 1.4)), hx = k === 0 && p < 1 / n ? lerp(MOUSA39.x + 160, B.x, e) : lerp(A.x, B.x, e), hy = (k === 0 && p < 1 / n ? lerp(1700, B.y, e) : lerp(A.y, B.y, e)) - Math.sin(Math.PI * clamp(fr * 1.4)) * 70;
  const gone = i => { const r = ROPEORDER39.indexOf(i); return clamp((f - r - 0.55) / 0.4); }; return { hx, hy, gone }; }
// a rope thrown from a magician's hand to its place on the sand (p 0..1)
function ropeThrown39(c, rp, i, T, p, wig = 0) { if (p >= 1) { rope39(c, rp, T, { wig }); return; } if (p <= 0) return;
  const m = MAGP39[i % MAGP39.length], s = hY39(m.y) / 300, sx = m.x - 70 * s, sy = m.y - 240 * s, x = lerp(sx, rp.x, p), y = lerp(sy, rp.y, p) - Math.sin(Math.PI * p) * 120 * s;
  c.save(); c.translate(x - rp.x, y - rp.y); lean(c, rp.x, rp.y, (1 - p) * 2.4, () => rope39(c, rp, T, { wig: 0.6 })); c.restore(); }
// the magicians kneeling before the dais (reward scene): two groups facing the centre
const KNEEL39 = [{ x: 430, y: 1318, dir: 1 }, { x: 372, y: 1334, dir: 1 }, { x: 314, y: 1350, dir: 1 }, { x: 452, y: 1368, dir: 1 }, { x: 390, y: 1386, dir: 1 }, { x: 328, y: 1404, dir: 1 }];
function staffFly39(c, p, x0, y0, x1, y1, s) { if (p <= 0 || p >= 1) return; const x = lerp(x0, x1, p), y = lerp(y0, y1, p) - Math.sin(p * Math.PI) * 140 * s, a = lerp(-1.2, 0, p) + p * 6.6; // the staff thrown, spinning once
  c.save(); c.translate(x, y); c.rotate(a); c.strokeStyle = '#4a2e18'; c.lineWidth = 11 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(-140 * s, 0); c.lineTo(140 * s, 0); c.stroke(); c.strokeStyle = '#8a5a34'; c.lineWidth = 6 * s; c.stroke(); c.restore(); }

// ---------- people in the arena
function onArena39(c, who, x, y, o = {}) { fig(c, who, Object.assign({ x, y, h: hY39(y) * (o.hk || 1), t: o.T || 0, light: 1, wind: 0.3, ink: 0.7 }, o)); }
// one magician. m: mode values — bow 0..1 (stand -> lean -> kneel -> prostrate, crossfaded), kneel (upright, dua), throwK 0..1 (arm up then down), look (lean toward the sand), armUp, walk
function magician39(c, i, p, T, m = {}) { const who = MAG39[i % MAG39.length], h = hY39(p.y), dir = p.dir || -1, base = { x: p.x, y: p.y, h, dir, t: T + i * 1.7, light: m.light === undefined ? 1 : m.light, wind: 0.3, ink: 0.7 };
  const b = clamp(m.bow || 0);
  if (b > 0) { const kneelA = seg(b, 0.32, 0.42) * (1 - seg(b, 0.82, 0.92)), prosA = seg(b, 0.82, 0.92), standA = 1 - seg(b, 0.32, 0.42);
    if (standA > 0) lean(c, p.x, p.y, dir * 0.42 * ease(seg(b, 0, 0.36)), () => fig(c, who, NX39(base, { alpha: standA, reach: 0.3 * seg(b, 0, 0.3) })));
    if (kneelA > 0) lean(c, p.x - dir * 20 * h / 300, p.y, dir * 0.55 * ease(seg(b, 0.42, 0.86)), () => fig(c, who, NX39(base, { pose: 'kneel', alpha: kneelA })));
    if (prosA > 0) fig(c, who, NX39(base, { pose: 'prostrate', alpha: prosA }));
    const dk = Math.sin(Math.PI * seg(b, 0.8, 1)); if (dk > 0) dust31(c, T + i, p.x + dir * 60 * h / 300, p.y, 0.5 * h / 300, dk * 0.8, SEED39 + 40 + i);
    return; }
  if (m.kneel) { fig(c, who, NX39(base, { pose: 'kneel', dua: m.dua })); return; }
  if (m.walk !== undefined) { fig(c, who, NX39(base, { walk: m.walk, staff: m.staff })); return; }
  const tk = m.throwK || 0, arm = tk > 0 ? (tk < 0.55 ? 0.85 * ease(tk / 0.55) : 0) : (m.armUp || 0), reach = tk >= 0.55 ? lerp(0.9, 0.5, seg(tk, 0.55, 1)) : (m.reach || 0);
  if (m.look) lean(c, p.x, p.y, dir * 0.14 * m.look, () => fig(c, who, NX39(base, { reach: 0.4 * m.look }))); else fig(c, who, NX39(base, { armUp: arm, reach }));
}
function magicians39(c, T, m = {}) { return MAGP39.map((p, i) => ({ y: p.y, fn: () => magician39(c, i, p, T, typeof m === 'function' ? m(i) : m) })); }

// ---------- the arena: sky, desert and pyramids, the city's palms, Pharaoh's pylons and colonnades, masts, the dais, the crowd, the sand
// o: z cx cy shake sky to k sunP (0..1 across the day) night dark tint light lightX lightW; dais (bool) phar {stand, point, armUp} guards;
//    crowd (bool | {recoil, raise, only}); items(push) = actors sorted by depth; ground(c) = drawn on the sand under everything; post(c)
function arena39(c, T, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1250, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const nt = o.night || 0;
  sky0(c, skyStops(o.sky || 'day', o.to, o.k || 0));
  if (o.sunP !== undefined) { const p = o.sunP, sx = lerp(-60, 1140, p), sy = 1060 - Math.sin(Math.PI * clamp(p)) * 780; c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
    bigSun30(c, sx, sy, 46, p > 0.78 || p < 0.18 ? '#ffb070' : '#fff0c8', o.sunA === undefined ? 0.9 : o.sunA); c.restore(); }
  cloudBank(c, T, 420, 5, mix('#fff4e4', '#3a3a5a', nt), 0.08, SEED39 + 6, 6);
  par(c, -0.85, 0, 0, () => { ridgeW(c, HZ39 - 6, 40, 0.004, SEED39 + 1, mix('#d8b088', '#1a1a2c', nt * 0.85));
    pyramid39(c, -380, HZ39 - 4, 420, 250, mix('#e8c896', '#2a2a3a', nt * 0.8), mix('#b08860', '#1a1a28', nt * 0.8), 0.9);
    pyramid39(c, -90, HZ39 - 2, 260, 150, mix('#e2c08e', '#2a2a3a', nt * 0.8), mix('#a88058', '#1a1a28', nt * 0.8), 0.85);
    pyramid39(c, 1330, HZ39 - 4, 380, 225, mix('#e8c896', '#2a2a3a', nt * 0.8), mix('#b08860', '#1a1a28', nt * 0.8), 0.9);
    hazeW(c, HZ39, 220, mix(o.haze || '#f6e2c0', '#1a1c30', nt), 0.6); });
  par(c, -0.45, 0, 0, () => { const r = rng(SEED39 + 3); for (let i = -12; i < 26; i++) { const x = i * 110 + r() * 50; datePalm(c, x, HZ39 + 8, 0.48 + r() * 0.2, mix('#5a6a3a', '#141a1e', nt * 0.85), T, i + 60); }
    hazeW(c, HZ39 + 10, 90, mix(o.haze || '#f6e2c0', '#1a1c30', nt), 0.35); });
  par(c, 0, 0, 0, () => {
    sandW(c, HZ39, mix('#d8b07a', '#262430', nt * 0.85), SEED39 + 7, { pebbles: 140 });
    // the palace front: colonnade wings, two pylons and the gate, obelisks, masts
    const by = 1212, stone = mix('#d6b688', '#2a2832', nt * 0.75);
    ashlar(c, -1400, by - 230, 2500, by, mix(stone, '#000000', 0.12), SEED39 + 11);
    for (let x = -1380; x < 2500; x += 64) { if (x > 160 && x < 920) continue; egColumn39(c, x, by + 2, 15, 210, stone); }
    c.fillStyle = mix(stone, '#000000', 0.2); c.fillRect(-1400, by - 236, 3900, 18); c.fillStyle = mix(stone, '#fff4e0', 0.3); c.fillRect(-1400, by - 236, 3900, 3);
    c.fillStyle = '#1a120c'; c.fillRect(492, by - 220, 96, 220); // the gateway: dark passage, a glimpse of the court
    c.fillStyle = mix('#f0d8a8', '#2a2a36', nt * 0.7); c.fillRect(510, by - 196, 60, 196); c.fillStyle = hexA('#1a120c', 0.5); c.fillRect(510, by - 196, 60, 30);
    c.fillStyle = stone; c.fillRect(470, by - 276, 140, 56); c.fillStyle = LAPIS; c.fillRect(470, by - 232, 140, 6); c.fillStyle = mix(stone, '#000000', 0.2); c.fillRect(462, by - 290, 156, 16);
    [[200, 1, '#c03a2e'], [278, 0, '#f0e6d0'], [802, 1, '#c03a2e'], [880, 0, '#2a4a8a']].forEach(([mx, k, col]) => mast39(c, mx, by, 470, T + mx * 0.01, mix(col, '#2a2a36', nt * 0.7), 1));
    pylon39(c, 345, by, 300, 360, stone, SEED39 + 12); pylon39(c, 735, by, 300, 360, stone, SEED39 + 13);
    obelisk39(c, 140, by + 10, 36, 320, mix('#c88a5a', '#2a2832', nt * 0.75)); obelisk39(c, 940, by + 10, 36, 320, mix('#c88a5a', '#2a2832', nt * 0.75));
    if (o.braziers !== false) [[400, 1250], [680, 1250]].forEach(([bx, byy], i) => brazier(c, bx, byy, hY39(byy) / 300 * 0.55, T, nt > 0.3 ? 1 : 0.6, SEED39 + 20 + i));
    // the dais and Pharaoh
    const items = [];
    if (o.dais !== false) items.push({ y: DAIS39.y, fn: () => { dais39(c, T, { night: nt, people: (cc, top, s) => { if (o.guards !== false) guards39(cc, T, top, s); if (o.phar !== false) pharaoh39(cc, T, top, s, o.phar || {}); } }); } });
    if (o.ground) o.ground(c);
    if (o.crowd !== false) items.push(...crowd39(c, T, NX39({ night: nt }, typeof o.crowd === 'object' ? o.crowd : {})));
    if (o.items) o.items((y, fn) => items.push({ y, fn }));
    items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
    if (o.light) lightFromAbove(c, T, o.lightX || 540, o.light, o.lightW || 380);
    if (o.post) o.post(c);
  });
  if (o.dark) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = `rgba(6,6,14,${o.dark})`; c.fillRect(0, 0, W, H); c.restore(); }
  if (nt && o.vignette !== false) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.2, W / 2, H * 0.55, H * 0.75); v.addColorStop(0, 'rgba(4,4,12,0)'); v.addColorStop(1, `rgba(4,4,12,${0.5 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H); c.restore(); }
  if (o.tint) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = o.tint; c.fillRect(0, 0, W, H); c.restore(); }
  c.setTransform(1, 0, 0, 1, 0, 0);
}
// Moussa and Harun on the arena (left, facing right). o: staff, reach, armUp, back (steps back a little), light
function brothers39(c, T, o = {}) { const mx = MOUSA39.x - (o.back || 0) * 30, my = MOUSA39.y;
  return [{ y: HARUNP39.y, fn: () => onArena39(c, HARUN39, HARUNP39.x, HARUNP39.y, { T: T + 2, dir: 1, dua: o.hDua }) },
    { y: my, fn: () => onArena39(c, MUSA39, mx, my, { T, dir: 1, staff: o.staff, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua }) }]; }
// the throne room (Pharaoh seated, Moussa standing before him): reuses egyptHall() + throne() from the earlier episodes
function hall39(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 960, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  egyptHall(c, T, { fy: 1420, lamps: o.lamps });
  const ts = 0.62, tx = 720, ty = 1520; throne(c, tx, ty, ts, T, { shine: 0.4 });
  const ph = o.phStand ? { x: tx - 20, y: ty - 102 * ts, h: 300 * ts * 1.15, dir: -1, t: T, light: 1, wind: 0.1, ink: 0.7, reach: o.point || 0, armUp: o.armUp || 0 }
    : { x: tx, y: ty - 240 * ts, h: 300 * ts * 1.15, dir: -1, t: T, light: 1, wind: 0.1, ink: 0.7, pose: 'sit', reach: o.point || 0 };
  [[960, 1580, -1, 0], [470, 1560, 1, 1]].forEach(([gx, gy, d], i) => { if (o.guards === false) return; soldier(c, { x: gx, y: gy, h: 360, dir: d, t: T + i, light: 0.9, wind: 0.1, ink: 0.6 }); });
  fig(c, PHAR39, ph); nemes(c, ph);
  if (o.people) o.people(c);
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0); }
// the white hand (sign of Moussa, Ta-Ha 22): a soft white glow at a hand position
function whiteHand39(c, x, y, k, T) { if (k <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, 160, '#ffffff', 0.55 * k); glow(c, x, y, 60, '#ffffff', 0.7 * k); c.restore(); rays(c, x, y, 0, 6.283, 220, 12, '#ffffff', 0.08 * k, T + 100, 39); }
// the road into the city: the magicians summoned from the whole land arrive (walk driven by distance)
function roadMages39(c, T, dist, o = {}) { egyptRoad(c, T, { sky: o.sky || 'dawn', to: 'day', k: o.k || 0.4, sunX: 120, sunY: 1060, px: o.px || 0 });
  const fy = 1300; [[0, 1500, 0], [1, 1560, 120], [2, 1470, 230], [3, 1530, 360], [4, 1600, 470]].forEach(([i, y, off]) => {
    const h = 300 + (y - 1300) * 0.9, x = 1250 + off - dist; if (x < -300 || x > 1500) return;
    fig(c, MAG39[i], { x, y, h, dir: -1, t: T + i, light: 1, wind: 0.4, ink: 0.7, walk: stepOf(dist, h) + i * 0.23, staff: i % 2 === 0 });
    if (i % 2 === 1) ropeCoil(c, x + 8 * h / 300, y - 150 * h / 300, h / 300 * 0.9); }); }
// the day marker (the counter of the story): a small arc from sunrise to sunset with the sun on it; p 0..1
function dayArc39(c, p, a, y = 720) { if (a <= 0) return; const cx = W / 2, r = 120;
  c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(255,240,210,0.55)'; c.lineWidth = 4; c.setLineDash([10, 10]); c.beginPath(); c.arc(cx, y, r, Math.PI, 0); c.stroke(); c.setLineDash([]);
  c.strokeStyle = 'rgba(10,6,4,0.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - r - 40, y); c.lineTo(cx + r + 40, y); c.stroke(); c.strokeStyle = 'rgba(255,240,210,0.7)'; c.lineWidth = 2; c.stroke();
  const an = Math.PI + Math.PI * clamp(p), sx = cx + Math.cos(an) * r, sy = y + Math.sin(an) * r;
  c.globalCompositeOperation = 'lighter'; glow(c, sx, sy, 60, p > 0.8 ? '#ff9a50' : '#ffd890', 0.7); c.globalCompositeOperation = 'source-over';
  c.fillStyle = p > 0.8 ? '#ffb070' : '#fff0c0'; c.beginPath(); c.arc(sx, sy, 16, 0, 6.283); c.fill(); c.restore();
  textGlow(c, 'MATIN', cx - r - 4, y + 34, '600 26px Lora', '#fbe7c6', a * 0.9, '#000', 10); textGlow(c, 'SOIR', cx + r + 4, y + 34, '600 26px Lora', '#fbe7c6', a * 0.9, '#000', 10); }
// sky presets
const DAWN39 = { sky: 'dawn', to: 'day', k: 0.2, sunP: 0.1, haze: '#f6d8c0' };
const MORN39 = { sky: 'day', sunP: 0.3, haze: '#f6e2c0' };
const NOON39 = { sky: 'day', sunP: 0.4, haze: '#f4e4c8' };
const GOLD39 = { sky: 'gold', sunP: 0.82, haze: '#f6d0a0' };
const DUSK39 = { sky: 'dusk', sunP: 0.93, haze: '#e8a080' };
// the hero frame (first and last image): the magicians prostrate in the sand, the serpent with its head raised, Moussa and Harun, the crowd, Pharaoh on his dais
const HERO39 = Object.assign({}, MORN39, { z: 1.12, cx: 560, cy: 1310 });
function hero39(c, T, o = {}) { arena39(c, T, Object.assign({}, HERO39, { crowd: { raise: o.raise === undefined ? 0 : o.raise },
  items: push => { brothers39(c, T, { staff: false, reach: 0.25 }).forEach(it => push(it.y, it.fn));
    MAGP39.forEach((p, i) => push(p.y, () => magician39(c, i, p, T, { bow: o.bow === undefined ? 1 : o.bow })));
    push(1650, () => heroSerpent39(c, T)); } }, o)); }
function heroSerpent39(c, T, o = {}) { const s = hY39(1650) / 300 * 0.85; return serpentTo39(c, 290, 1660, 580 + Math.sin((T + 100) * 0.9) * 14, 1610, s, T, { lift: o.lift === undefined ? 250 : o.lift, open: 0.2 + 0.15 * Math.sin((T + 100) * 2), bend: 0.3 }); }
function seriesTag39(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 39', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText39(c, a) { ctaText29(c, a); }
function hookTexts39(c, a) { if (a <= 0) return; quote2(c, 'ILS ÉTAIENT VENUS', 'POUR VAINCRE MOUSSA…', a, 260, 80, 80); seriesTag39(c, a); }
// faster inked figures for this crowded episode: the soft dark contour is stamped (8 offset copies of the dark silhouette)
// instead of a canvas drop-shadow filter (about 35 ms per figure); same look, ~10x faster. Only this episode's scenes.js redefines it.
const _inkCv39 = document.createElement('canvas');
figure = function (ctx, o) {
  const h = o.h || 300, x = o.x, y = o.y, padX = 0.8 * h + 70, x0 = x - padX, y0 = y - 1.3 * h - 70;
  const w = Math.ceil(padX * 2), hh = Math.ceil(1.3 * h + 70 + 0.15 * h + 30);
  if (_figCv.width < w || _figCv.height < hh) { _figCv.width = Math.max(_figCv.width, w); _figCv.height = Math.max(_figCv.height, hh); }
  const c2 = _figCv.getContext('2d'); c2.setTransform(1, 0, 0, 1, 0, 0); c2.globalAlpha = 1; c2.globalCompositeOperation = 'source-over'; c2.filter = 'none';
  c2.clearRect(0, 0, w, hh); c2.translate(-x0, -y0);
  _veil = null; figureRaw(c2, Object.assign({}, o, { veilOut: true }));
  const ink = o.ink === undefined ? 1 : o.ink;
  if (ink > 0) { if (_inkCv39.width < w || _inkCv39.height < hh) { _inkCv39.width = Math.max(_inkCv39.width, w); _inkCv39.height = Math.max(_inkCv39.height, hh); }
    const k = _inkCv39.getContext('2d'); k.setTransform(1, 0, 0, 1, 0, 0); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; k.clearRect(0, 0, w, hh);
    k.drawImage(_figCv, 0, 0, w, hh, 0, 0, w, hh); k.globalCompositeOperation = 'source-in'; k.fillStyle = 'rgb(28,15,8)'; k.fillRect(0, 0, w, hh);
    ctx.save(); ctx.globalAlpha *= 0.55; const d = 1.3 * ink;
    [[d, 0], [-d, 0], [0, d], [0, -d]].forEach(([dx, dy]) => ctx.drawImage(_inkCv39, 0, 0, w, hh, x0 + dx, y0 + dy, w, hh));
    ctx.restore(); }
  ctx.drawImage(_figCv, 0, 0, w, hh, x0, y0, w, hh);
  if (_veil) { ctx.save(); ctx.globalAlpha *= (o.alpha === undefined ? 1 : o.alpha); faceless(ctx, x0 + _veil.x - 3, y0 + _veil.y, _veil.r, '#000000', true, false, null, o.veilGlow === undefined ? 1 : o.veilGlow); ctx.restore(); }
};
