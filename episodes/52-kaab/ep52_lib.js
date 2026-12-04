
// =====================================================================================================================
// ---------- episode 52: Ka'b ibn Malik and the fifty days of silence (At-Tawba 117-119) · « Histoires du Coran »
// Sahih al-Bukhari 4418, Sahih Muslim 2769 (the narration of Ka'b himself); Ibn Kathir (tafsir of At-Tawba 117-119).
// The Prophet Muhammad ﷺ is NEVER shown, not even as a silhouette or a light: in the mosque the frame stops before him;
// his words = calligraphy. Ka'b (slate blue), Abu Qatada (olive), the Nabatean merchant (rust), the people of Medina are
// ordinary believers: faceless. Allah is never depicted (soft light, calligraphy). No violence (no battle is shown: the army
// is a far dust cloud).
// Central set revisited: Ka'b's rooftop above Medina (palm groves, flat roofs, black lava fields, Mount Sal' on the left):
// harvest noon -> the army's dust leaving -> nights alone -> the 50th dawn (the crier on Sal', the rider) ; second set: the lane
// of Medina (passers-by who no longer answer, the market, the bread oven). Recurring motif: the date palms and the greeting
// rings that no one answers; marker: the counter of the days (days52, 0 -> 50).
const SEED52 = 5200;
SKY40.dusk = [[0, '#1a1c3a'], [0.28, '#4a3a5e'], [0.46, '#b0685a'], [0.56, '#eaa070']]; // dusk for the lane (episode 52)
const NX52 = (...a) => Object.assign({}, ...a);
const KAB52 = { robe: '#2c4658', wrap: '#e6dcc6', skin: '#a8714f', trim: '#b89a62', band: '#b89a62', inner: '#d8ccb2' };
const QAT52 = { robe: '#4e5a32', wrap: '#ddd2bc', skin: '#9a6a4c', trim: '#a8987a', band: '#a8987a', inner: '#cfc4a8' };
const NAB52 = { robe: '#7a3a26', wrap: '#e8d8b4', skin: '#8f5f42', trim: '#d0a050', band: '#d0a050', inner: '#d8c8a4' };
const MED52 = [FOLK[0], FOLK[1], FOLK[2], FOLK[4], FOLK[5], FOLK[7], FOLK[8], FOLK[3], FOLK[6]].map(p => Object.assign({}, p));
function seriesTag52(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 52', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText52(c, a) { ctaText29(c, a); }
const quote52 = quote42;
const fade52 = (t, t0, t1, d) => ramp(t, t0, 0.25) * (t1 === null ? 1 - seg(t, d - 0.4, d) : 1 - ramp(t, t1 - 0.55, 0.25));
const frac52 = x => x - Math.floor(x);

// ---------- Mount Sal' (Jabal Sal'): a dark basalt hill with a double summit, strata and a pale path; crier = a tiny figure on the top
const SAL52 = { x: 250, y: 1262, w: 760, h: 300 };
function salPts52() { const r = rng(SEED52 + 3), P = [], { x, y, w, h } = SAL52;
  for (let i = 0; i <= 40; i++) { const q = i / 40, u = q * 2 - 1;
    const bump = Math.exp(-Math.pow((q - 0.42) / 0.16, 2)) + 0.82 * Math.exp(-Math.pow((q - 0.66) / 0.12, 2)) + 0.35 * Math.exp(-Math.pow((q - 0.22) / 0.12, 2));
    P.push([x - w / 2 + q * w, y - h * Math.min(1, bump) * (1 - Math.pow(Math.abs(u), 6)) - (r() - 0.5) * 10 * (1 - Math.abs(u))]); }
  return P; }
const SALP52 = salPts52();
const salTop52 = () => SALP52.reduce((m, p) => (p[1] < m[1] ? p : m), SALP52[0]);
function sal52(c, T, dim, o = {}) {
  const col = mix('#5a4a44', '#14141e', dim), lit = mix('#8a6a58', '#2a2a3a', dim), dk = mix(col, '#000000', 0.45);
  const g = c.createLinearGradient(SAL52.x - SAL52.w / 2, 0, SAL52.x + SAL52.w / 2, 0); g.addColorStop(0, lit); g.addColorStop(0.55, col); g.addColorStop(1, dk);
  c.fillStyle = g; c.beginPath(); c.moveTo(SALP52[0][0], SAL52.y + 40); SALP52.forEach(p => c.lineTo(p[0], p[1])); c.lineTo(SALP52[SALP52.length - 1][0], SAL52.y + 40); c.closePath(); c.fill();
  c.save(); c.clip();
  const r = rng(SEED52 + 4); c.strokeStyle = hexA(dk, 0.35); c.lineWidth = 3;
  for (let k = 0; k < 9; k++) { const yy = SAL52.y - 20 - k * 30; c.beginPath(); for (let xx = SAL52.x - 400; xx <= SAL52.x + 400; xx += 20) c.lineTo(xx, yy + Math.sin(xx * 0.02 + k) * 6 + r() * 3); c.stroke(); }
  for (let k = 0; k < 26; k++) { const bx = SAL52.x - 330 + r() * 660, by = SAL52.y - r() * 220; c.fillStyle = hexA(r() > 0.5 ? dk : lit, 0.35); c.beginPath(); c.ellipse(bx, by, 14 + r() * 26, 6 + r() * 10, r() - 0.5, 0, 6.283); c.fill(); }
  c.strokeStyle = hexA(mix('#c8b090', '#3a3a48', dim), 0.45); c.lineWidth = 4; c.setLineDash([12, 10]); c.beginPath(); c.moveTo(SAL52.x + 300, SAL52.y + 10); c.quadraticCurveTo(SAL52.x + 120, SAL52.y - 80, salTop52()[0] + 10, salTop52()[1] + 20); c.stroke(); c.setLineDash([]);
  c.restore();
  if (o.crier) { const [tx, ty] = salTop52(), h = 46, cr = o.crier;
    fig(c, FOLK[1], { x: tx + 4, y: ty + 3, h, dir: 1, t: T, light: 0.9 - dim * 0.5, wind: 0.4, ink: 0.5, armUp: 0.9 * cr });
    if (cr > 0.3) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, tx, ty - 30, 160, '#fff0c8', 0.25 * cr); c.restore(); callRings48(c, tx + 18, ty - 34, T, 0.9 * cr, 260); callRings48(c, tx - 10, ty - 34, T + 0.5, 0.6 * cr, 200); } }
}

// ---------- a low mud-brick parapet (rooftop edge) from x0 to x1, top at y, height h
function parapet52(c, x0, x1, y, h, col, dim = 0, seed = 1) {
  const lt = mix(col, '#fff0d8', 0.22 * (1 - dim)), dk = mix(col, '#140c08', 0.5);
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, lt); g.addColorStop(1, dk); c.fillStyle = g; c.fillRect(x0, y, x1 - x0, h);
  c.fillStyle = mix(col, '#fff2dc', 0.32 * (1 - dim)); c.fillRect(x0, y - 8, x1 - x0, 12);
  c.strokeStyle = hexA(dk, 0.25); c.lineWidth = 2; const r = rng(seed);
  for (let yy = y + 20; yy < y + h; yy += 24) { c.beginPath(); c.moveTo(x0, yy); c.lineTo(x1, yy); c.stroke(); for (let xx = x0 + ((yy / 24) % 2 ? 22 : 0); xx < x1; xx += 46) { c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx, yy - 24); c.stroke(); } }
  for (let k = 0; k < (x1 - x0) / 60; k++) { c.fillStyle = hexA(r() > 0.5 ? '#000000' : '#fff4e0', 0.06); c.beginPath(); c.ellipse(x0 + r() * (x1 - x0), y + r() * h, 30 + r() * 40, 8 + r() * 10, 0, 0, 6.283); c.fill(); }
}

// ---------- the shade on the roof (« 'arish »): two posts, a beam and a roof of palm fronds; dappled light below
function arish52(c, x, y, s, T, dim = 0) {
  const wood = mix('#5a3e26', '#16141c', dim);
  c.strokeStyle = wood; c.lineCap = 'round'; c.lineWidth = 14 * s; [[-190, 0], [190, 0]].forEach(([dx]) => { c.beginPath(); c.moveTo(x + dx * s, y); c.lineTo(x + dx * s, y - 330 * s); c.stroke(); });
  c.lineWidth = 12 * s; c.beginPath(); c.moveTo(x - 230 * s, y - 330 * s); c.lineTo(x + 230 * s, y - 330 * s); c.stroke();
  const r = rng(SEED52 + 9); for (let i = 0; i < 26; i++) { const fx = x - 250 * s + i * 20 * s + r() * 8, ang = (r() - 0.5) * 0.3, L = (90 + r() * 40) * s;
    c.strokeStyle = mix(mix('#8a7a40', '#5a6a2a', r()), '#16161a', dim); c.lineWidth = 4 * s; c.beginPath(); c.moveTo(fx, y - 360 * s); c.quadraticCurveTo(fx + 10 * s, y - 330 * s, fx + Math.sin(ang) * L, y - 330 * s + Math.cos(ang) * 30 * s); c.stroke();
    for (let k = 0; k < 6; k++) { const q = k / 6; c.beginPath(); c.moveTo(fx + q * 10 * s, y - 360 * s + q * 30 * s); c.lineTo(fx + q * 10 * s - 14 * s, y - 360 * s + q * 30 * s + 10 * s); c.stroke(); } }
  c.fillStyle = hexA('#000000', 0.18 * (1 - dim)); c.beginPath(); c.ellipse(x + 40 * s, y + 6 * s, 260 * s, 26 * s, 0, 0, 6.283); c.fill();
  if (dim < 0.5) { const r2 = rng(SEED52 + 10); c.save(); c.globalCompositeOperation = 'lighter'; for (let k = 0; k < 14; k++) { c.fillStyle = `rgba(255,236,190,${0.14 * (0.6 + 0.4 * Math.sin(T * 0.8 + k))})`; c.beginPath(); c.ellipse(x - 200 * s + r2() * 460 * s, y + (r2() - 0.5) * 20 * s, 14 * s, 4 * s, 0, 0, 6.283); c.fill(); } c.restore(); }
}
// a water jar (clay), a palm-fibre mat
function mat52(c, x, y, w, s, dim = 0) { c.fillStyle = mix('#b8985a', '#2a2a30', dim); c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x + w / 2 + 40 * s, y + 60 * s); c.lineTo(x - w / 2 - 40 * s, y + 60 * s); c.closePath(); c.fill();
  c.strokeStyle = hexA(mix('#6a5028', '#121216', dim), 0.5); c.lineWidth = 2; for (let k = 1; k < 8; k++) { const q = k / 8; c.beginPath(); c.moveTo(x - w / 2 - 40 * s * q, y + 60 * s * q); c.lineTo(x + w / 2 + 40 * s * q, y + 60 * s * q); c.stroke(); } }

// ---------- the city of Medina seen from Ka'b's roof (central set)
// o: z cx cy; sky / to / k (sky40); night 0..1; moon {x,y,r,ph}; sunA/sunX/sunY; heat (shimmer); army 0..1 (the column leaving north, far right, with its dust);
//    crier 0..1 (on Mount Sal'); rider {x} (a horseman galloping from Sal' toward the house); lamps; lush; shade (the 'arish on the roof);
//    kab {x, y, pose, dir, dua, armUp, reach, walk, a}; items(push) on the roof (sorted); narrow 0..1 (the walls of darkness closing in); light {x, a}; vision; dark; tint
const ROOF52 = 1590;                       // the far edge of the roof (back parapet base)
const hR52 = y => 330 + (y - 1640) * 1.5;  // height of a standing man on the roof by depth
function medina52(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy || 1300; cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const nt = o.night || 0, dim = clamp(nt * 0.9 + (o.dim || 0));
  sky40(c, o.sky || 'day', o.to || null, o.k || 0);
  depth40(c, 0.1, cx, cy, () => {
    if (nt > 0.3) stars(c, T, 260, SEED52 + 1, [-900, -600, W + 1800, 1150], nt - 0.2);
    if (o.moon) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, o.moon.x, o.moon.y, 300, '#c8d8ff', 0.25); c.restore(); moon(c, o.moon.x, o.moon.y, o.moon.r || 40, 0.95, o.moon.ph || 0.7); }
    if (o.sunA) bigSun30(c, o.sunX === undefined ? 860 : o.sunX, o.sunY === undefined ? 900 : o.sunY, 54, o.sunCol || '#ffe0a0', o.sunA);
    cloudBank(c, T, 420, 6, mix('#fff0dc', '#2a3050', dim), 0.06, SEED52 + 8, 8); });
  const fogC = mix(o.haze || '#f2dcc0', '#26304a', dim);
  depth40(c, 0.25, cx, cy, () => {
    // Uhud, far to the north: a long reddish range
    ridgeW(c, 1150, 120, 0.0022, SEED52 + 5, mix('#a8706a', '#1c1e34', dim)); hazeW(c, 1190, 200, fogC, 0.55);
    if (o.army) { const p = clamp(o.army), x0 = 1500 - p * 700; dustCloud(c, T, x0 - 300, x0 + 200, 1222, 120, mix('#e8c8a0', '#3a3a48', dim), 0.5 * Math.min(1, p * 4) * (1 - clamp((p - 0.85) / 0.15)), SEED52 + 6);
      caravan(c, p * 900, x0, () => 1222, 0.07, 16, -1, mix('#a8784e', '#2a2a34', dim)); }
    hazeW(c, 1230, 80, fogC, 0.35); });
  depth40(c, 0.45, cx, cy, () => {
    // the black lava fields (harra) and Mount Sal' on the left
    ridgeW(c, 1246, 20, 0.006, SEED52 + 7, mix('#3a3036', '#101018', dim));
    sal52(c, T, dim, { crier: o.crier || 0 });
    hazeW(c, 1290, 70, fogC, 0.25);
    // the far palm groves (the oasis)
    for (let i = 0, r = rng(SEED52 + 12); i < 30; i++) { const x = -500 + i * 72 + r() * 40; if (x > -40 && x < 520 && r() > 0.3) continue; palm33(c, x, 1300 + r() * 10, 0.3 + r() * 0.06, T, SEED52 + 13 + i, 0, { night: nt, lush: o.lush || 0 }); } });
  depth40(c, 0.7, cx, cy, () => {
    // the town: flat roofs, mud walls, lamps at night, palms between the houses
    const r = rng(SEED52 + 20), HS = [];
    for (let i = 0; i < 24; i++) HS.push({ x: -560 + i * 100 + r() * 50, y: 1400 + r() * 150, w: 120 + r() * 90, h: 90 + r() * 80, col: mix(mix('#b8946a', '#a07a52', r()), '#2a2a36', dim * 0.9), lamp: r() > 0.45 ? 1 : 0, palm: r() > 0.62, seed: i });
    HS.sort((a, b) => a.y - b.y).forEach(hh => { if (hh.palm) palm33(c, hh.x + hh.w * 0.6, hh.y - 4, 0.5, T, SEED52 + 40 + hh.seed, 0, { night: nt, lush: o.lush || 0 });
      house(c, hh.x, hh.y, hh.w, hh.h, hh.col, { lamp: (o.lamps || 0) * hh.lamp, t: T + hh.seed }); });
    if (o.rider) { const rx = o.rider.x, ry = 1480; c.save(); dust31(c, T, rx + 60, ry, 0.5, 0.6, SEED52 + 22, mix('#d8b890', '#4a4858', dim)); c.restore();
      rider(c, rx, ry, 0.3, T, 1, FOLK[0], { gallop: 1, col: '#3a2a20' }); } });
  // the roof of Ka'b's house: back parapet, clay floor, the side wall going down to the right
  { const col = mix('#c49a6a', '#2a2834', dim * 0.9);
    parapet52(c, -900, 2000, ROOF52 - 52, 60, mix(col, '#000000', 0.06), dim, SEED52 + 30);
    const g = c.createLinearGradient(0, ROOF52, 0, H + 300); g.addColorStop(0, mix(col, '#fff0d8', 0.12 * (1 - dim))); g.addColorStop(1, mix(col, '#140c08', 0.55)); c.fillStyle = g; c.fillRect(-900, ROOF52 + 8, 2900, H + 700);
    const r = rng(SEED52 + 31); for (let i = 0; i < 70; i++) { const q = r(), yy = ROOF52 + 20 + q * 700, sz = 3 + q * 10; c.fillStyle = hexA(r() > 0.5 ? '#1a1008' : '#fff4e0', 0.12 + 0.1 * (1 - dim)); c.beginPath(); c.ellipse(-600 + r() * 2200, yy, sz * 2, sz * 0.5, 0, 0, 6.283); c.fill(); }
    c.strokeStyle = hexA('#1a1008', 0.14); c.lineWidth = 3; for (let k = 0; k < 6; k++) { const yy = ROOF52 + 40 + k * k * 22; c.beginPath(); c.moveTo(-900, yy); c.lineTo(2000, yy + 6); c.stroke(); } }
  const it = [], push = (y, fn) => it.push({ y, fn });
  if (o.shade) push(1660, cc => arish52(cc, 830, 1660, 1.05, T, dim));
  push(1700, cc => jar(cc, 1010, 1700, 1.1, mix('#a8603a', '#2a2430', dim)));
  if (o.mat !== false) push(1655, cc => mat52(cc, 470, 1700, 300, 1, dim));
  if (o.kab && o.kab.a !== 0) { const k = NX52({ x: 470, y: 1730, dir: 1 }, o.kab); push(k.y, cc => fig(cc, KAB52, NX52({ h: hR52(k.y), t: T, light: 1 - dim * 0.45, wind: 0.25, ink: 0.65 }, k))); }
  if (o.lampOn) push(1712, cc => oilLamp(cc, 700, 1712, 1.2, o.lampOn, T));
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.heat) heatShimmer(c, T, 1300, o.heat);
  if (o.light) lightFromAbove(c, T, o.light.x, o.light.a, o.light.w || 420);
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (nt > 0.3) { c.fillStyle = `rgba(14,22,60,${0.24 * nt})`; c.fillRect(0, 0, W, H); }
  if (o.narrow) narrow52(c, o.narrow);
  if (o.vision) visionFx34(c, o.vision);
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.32 + 0.25 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// « the earth, vast as it is, became narrow for them » (At-Tawba 118): soft walls of darkness close in from the sides (k 0..1)
function narrow52(c, k) { if (k <= 0) return; const w = 330 * clamp(k);
  [[0, 1], [W, -1]].forEach(([x0, d]) => { const g = c.createLinearGradient(x0, 0, x0 + d * (w + 260), 0); g.addColorStop(0, `rgba(4,4,10,${0.85 * clamp(k * 1.4)})`); g.addColorStop(w / (w + 260), `rgba(4,4,10,${0.55 * clamp(k * 1.4)})`); g.addColorStop(1, 'rgba(4,4,10,0)');
    c.fillStyle = g; c.fillRect(d > 0 ? 0 : W - w - 260, 0, w + 260, H); });
  const g2 = c.createLinearGradient(0, 0, 0, H); g2.addColorStop(0, `rgba(4,4,10,${0.35 * k})`); g2.addColorStop(0.3, 'rgba(4,4,10,0)'); g2.addColorStop(0.75, 'rgba(4,4,10,0)'); g2.addColorStop(1, `rgba(4,4,10,${0.5 * k})`); c.fillStyle = g2; c.fillRect(0, 0, W, H); }

// ---------- the lane of Medina at ground level: a row of mud-brick houses (doors, beams, a gate), palms above the walls, beaten earth
// o: z cx cy; sky/to/k; night; dim; walkers: [{who, x0, x1, y, v, ph, dir}] (cycle along x0 -> x1 off-frame, so nobody pops);
//    people: [[who, {x, y, dir, ...fig}]] standing; kab {x, y, ...}; greet (time of Ka'b's greeting: rings that no one answers);
//    market (stalls + the Nabatean's camel); oven {x} (the bread oven, smoke); items(push); post; dark; vision; tint
const LANE52 = 1470;
const hL52 = y => Math.max(40, 380 + (y - 1620) * 1.6);
function lane52(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy || 1300; cam(c, z, cx, cy);
  const nt = o.night || 0, dim = clamp(nt * 0.85 + (o.dim || 0));
  sky40(c, o.sky || 'gold', o.to || null, o.k || 0);
  depth40(c, 0.2, cx, cy, () => { if (o.sunA) bigSun30(c, o.sunX === undefined ? 300 : o.sunX, o.sunY === undefined ? 980 : o.sunY, 50, '#ffd890', o.sunA);
    cloudBank(c, T, 520, 5, mix('#fff0dc', '#2a3050', dim), 0.06, SEED52 + 50, 8); sal52(c, T, dim); });
  depth40(c, 0.5, cx, cy, () => { for (let i = 0, r = rng(SEED52 + 51); i < 22; i++) { const x = -900 + i * 150 + r() * 60; palm33(c, x, 1250 + r() * 20, 0.75 + r() * 0.2, T, SEED52 + 52 + i, 0, { night: nt, lush: o.lush || 0 }); } });
  // the row of houses (back of the lane)
  { const r = rng(SEED52 + 60); let x = -1200; let i = 0;
    while (x < 2600) { const w = 230 + r() * 150, h = 300 + r() * 140, col = mix(mix('#c49a6a', '#a8805a', r()), '#2a2834', dim * 0.9);
      house(c, x + w / 2, LANE52, w + 4, h, col, { lamp: (o.lamps || 0) * (r() > 0.4 ? 1 : 0), t: T + i }); x += w; i++; } }
  // the earth of the lane
  { const top = mix('#c8a476', '#2a2a34', dim * 0.9), bot = mix('#8a6a48', '#121218', dim * 0.9), g = c.createLinearGradient(0, LANE52, 0, H + 300);
    g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(-2600, LANE52 - 2, 6300, H + 900);
    c.fillStyle = hexA('#1a1008', 0.18); c.fillRect(-2600, LANE52 - 2, 6300, 10);
    const r = rng(SEED52 + 61); for (let i = 0; i < 120; i++) { const q = r(), yy = LANE52 + 10 + q * q * 700, sz = 2 + q * 12;
      c.fillStyle = hexA(r() > 0.5 ? '#1a1008' : '#fff4e0', 0.18 * (1 - dim * 0.5)); c.beginPath(); c.ellipse(-900 + r() * 2900, yy, sz * 1.6, sz * 0.5, 0, 0, 6.283); c.fill(); } }
  const it = [], push = (y, fn) => it.push({ y, fn });
  if (o.market) { push(LANE52 + 12, cc => stall(cc, 230, LANE52 + 12, 300, 0.9, T, { cloth: '#7a2a22' })); push(LANE52 + 16, cc => stall(cc, 900, LANE52 + 16, 280, 0.85, T, { cloth: '#2a4a6a', cloth2: '#e8d6b0' }));
    push(1560, cc => camel(cc, o.camelX === undefined ? 1240 : o.camelX, 1560, 0.55, '#b0845a', T, -1, '#7a3a2a', { walk: false, head: 0.3 + 0.2 * Math.sin(T * 0.5) })); }
  if (o.oven) push(o.oven.y || 1540, cc => { oven(cc, o.oven.x, o.oven.y || 1540, 1.0, T, 1); });
  (o.walkers || []).forEach(w => { const L = w.x1 - w.x0, p = frac52((T * w.v) / Math.abs(L) + (w.ph || 0)), x = w.x0 + L * p, h = hL52(w.y);
    push(w.y, cc => fig(cc, w.who, { x, y: w.y, h, dir: L > 0 ? 1 : -1, walk: stepOf(p * Math.abs(L), h), t: T + (w.ph || 0) * 9, light: 1 - dim * 0.4, wind: 0.25, ink: 0.65 })); });
  (o.people || []).forEach(([who, f]) => push(f.y, cc => fig(cc, who, NX52({ h: hL52(f.y), t: T, light: 1 - dim * 0.4, wind: 0.2, ink: 0.65 }, f))));
  if (o.kab && o.kab.a !== 0) { const k = NX52({ x: 540, y: 1700, dir: 1 }, o.kab); push(k.y, cc => { fig(cc, KAB52, NX52({ h: hL52(k.y), t: T, light: 1 - dim * 0.35, wind: 0.25, ink: 0.65 }, k));
    if (o.greet !== undefined) { const h = hL52(k.y); soundRings(cc, k.x + 60 * (k.dir || 1), k.y - h * 0.86, T, o.greet, 0.9, 3); } }); }
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 9, bc => { (o.fgWalkers || []).forEach(w => { const L = w.x1 - w.x0, p = frac52((T * w.v) / Math.abs(L) + (w.ph || 0)), x = w.x0 + L * p;
    fig(bc, w.who, { x, y: w.y, h: hL52(w.y), dir: L > 0 ? 1 : -1, walk: stepOf(p * Math.abs(L), hL52(w.y)), t: T, light: 0.7 - dim * 0.3, wind: 0.2, ink: 0.6 }); }); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (nt > 0.3) { c.fillStyle = `rgba(14,22,60,${0.24 * nt})`; c.fillRect(0, 0, W, H); }
  if (o.vision) visionFx34(c, o.vision);
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.34 + 0.25 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// the people of the lane: they walk past Ka'b and do not stop (cycles that wrap off-frame)
const WALK52 = [{ who: MED52[0], x0: -300, x1: 1500, y: 1590, v: 46, ph: 0.1 }, { who: MED52[1], x0: 1450, x1: -350, y: 1630, v: 52, ph: 0.3 }, { who: MED52[2], x0: -350, x1: 1450, y: 1660, v: 40, ph: 0.72 },
  { who: MED52[3], x0: 1500, x1: -300, y: 1560, v: 44, ph: 0.75 }, { who: MED52[4], x0: -300, x1: 1500, y: 1545, v: 38, ph: 0.2 }, { who: MED52[7], x0: 1450, x1: -350, y: 1600, v: 48, ph: 0.9 }];
const FGW52 = [{ who: MED52[5], x0: -500, x1: 1600, y: 1990, v: 60, ph: 0.0 }, { who: MED52[6], x0: 1600, x1: -500, y: 2020, v: 66, ph: 0.05 }];

// ---------- the garden of Abu Qatada: palms heavy with dates, an irrigation channel; the garden wall across the back (Ka'b climbs onto it)
// o: z cx cy; sky; kab {x, pose, a} on the wall top; qat {x, y, dir, ...}; dim
const GW52 = 1460, GWH52 = 250;
function garden52(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy || 1300; cam(c, z, cx, cy);
  const dim = o.dim || 0;
  sky40(c, o.sky || 'gold', o.to || null, o.k || 0);
  depth40(c, 0.2, cx, cy, () => { if (o.sunA) bigSun30(c, o.sunX === undefined ? 820 : o.sunX, o.sunY === undefined ? 950 : o.sunY, 48, '#ffd890', o.sunA); sal52(c, T, dim); });
  depth40(c, 0.5, cx, cy, () => { for (let i = 0, r = rng(SEED52 + 70); i < 14; i++) house(c, -700 + i * 190 + r() * 60, 1290 + r() * 20, 150 + r() * 60, 100 + r() * 60, mix('#b8946a', '#2a2834', dim), {}); });
  // the wall (mud brick, coping), palms on the other side peeking over
  for (let i = 0, r = rng(SEED52 + 71); i < 9; i++) palm33(c, -500 + i * 260 + r() * 80, GW52 - 120, 0.8 + r() * 0.15, T, SEED52 + 72 + i, 0, { lush: 0.4 });
  { const col = mix('#c09468', '#2a2834', dim); parapet52(c, -1200, 2400, GW52 - GWH52, GWH52, col, dim, SEED52 + 73);
    c.fillStyle = hexA('#000000', 0.2); c.fillRect(-1200, GW52 - 6, 3600, 8); }
  // the garden floor, the channel
  { const g = c.createLinearGradient(0, GW52, 0, H + 300); g.addColorStop(0, mix('#8a7a48', '#22262e', dim)); g.addColorStop(1, mix('#4a3a24', '#121218', dim)); c.fillStyle = g; c.fillRect(-2600, GW52, 6300, H + 900);
    c.strokeStyle = hexA('#9ab8c8', 0.55); c.lineWidth = 16; c.beginPath(); c.moveTo(-600, 1560); c.bezierCurveTo(200, 1600, 600, 1540, 1700, 1620); c.stroke();
    c.strokeStyle = hexA('#e8f4ff', 0.4); c.lineWidth = 3; c.beginPath(); c.moveTo(-600, 1556); c.bezierCurveTo(200, 1596, 600, 1536, 1700, 1616); c.stroke();
    const r = rng(SEED52 + 74); for (let i = 0; i < 90; i++) { const q = r(), yy = GW52 + 10 + q * q * 600, sz = 4 + q * 14; c.fillStyle = hexA(r() > 0.4 ? mix('#5a7a30', '#141a14', dim) : '#1a1008', 0.35); c.beginPath(); c.ellipse(-700 + r() * 2500, yy, sz * 1.4, sz * 0.5, 0, 0, 6.283); c.fill(); } }
  const it = [], push = (y, fn) => it.push({ y, fn });
  // palms inside the garden (laden)
  [[90, 1540, 1.05], [960, 1530, 1.1], [-160, 1620, 1.3], [1240, 1640, 1.3]].forEach(([x, y, s], i) => push(y, cc => palm33(cc, x, y, s, T, SEED52 + 80 + i, 0, { lush: 1 })));
  if (o.qat && o.qat.a !== 0) { const q = NX52({ x: 760, y: 1720, dir: 1 }, o.qat); push(q.y, cc => fig(cc, QAT52, NX52({ h: 330 + (q.y - 1640) * 1.6, t: T + 3, light: 1 - dim * 0.4, wind: 0.2, ink: 0.65 }, q))); }
  it.sort((a, b) => a.y - b.y);
  // Ka'b on top of the wall (kneeling on the coping), drawn before the garden items in front
  if (o.kab && o.kab.a !== 0) { const k = NX52({ x: 360, pose: 'kneel', dir: 1 }, o.kab); fig(c, KAB52, NX52({ y: GW52 - GWH52 - 4, h: 280, t: T, light: 1 - dim * 0.4, wind: 0.25, ink: 0.65, shadow: false }, k));
    if (o.greet !== undefined) soundRings(c, k.x + 50, GW52 - GWH52 - 200, T, o.greet, 0.9, 3); }
  it.forEach(e => e.fn(c));
  if (o.post) o.post(c);
  blurLayer(c, 10, bc => { palm33(bc, -260, 2300, 2.4, T, SEED52 + 90, 0, { lush: 1 }); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.36 + 0.25 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the mosque of Medina, inside: palm-trunk pillars in rows, a roof of beams and fronds with thin slits of sun, sand floor;
// seated companions seen from behind (facing left, toward what stays off-frame); Ka'b standing at the right. The Prophet ﷺ is never shown.
// o: z cx cy; kab {x, y, dir, reach, a}; group (the men who make excuses: standing, gesturing) ; seated (bool); dim
function trunk52(c, x, y0, y1, w, dim, seed) { const col = mix('#7a5a3a', '#1a1820', dim), dk = mix(col, '#000000', 0.45), lt = mix(col, '#fff0d8', 0.2);
  const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, lt); g.addColorStop(0.5, col); g.addColorStop(1, dk); c.fillStyle = g; c.fillRect(x - w / 2, y0, w, y1 - y0);
  c.strokeStyle = hexA(dk, 0.5); c.lineWidth = Math.max(1, w * 0.06); for (let yy = y1 - 10; yy > y0; yy -= w * 0.5) { c.beginPath(); c.moveTo(x - w / 2, yy); c.quadraticCurveTo(x, yy + w * 0.16, x + w / 2, yy - 2); c.stroke(); }
  c.fillStyle = 'rgba(10,6,4,0.25)'; c.beginPath(); c.ellipse(x + w * 0.2, y1, w * 0.9, w * 0.14, 0, 0, 6.283); c.fill(); }
function mosque52(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy || 1200; cam(c, z, cx, cy);
  const dim = o.dim || 0, FY = 1250;
  // back wall (mud brick) with a doorway full of daylight
  { const g = c.createLinearGradient(0, 500, 0, FY); g.addColorStop(0, mix('#6a5038', '#14121a', dim)); g.addColorStop(1, mix('#b08a60', '#2a2630', dim)); c.fillStyle = g; c.fillRect(-1200, 300, 3600, FY - 300);
    c.strokeStyle = hexA('#2a1a10', 0.18); c.lineWidth = 2; for (let yy = FY - 20; yy > 600; yy -= 26) { c.beginPath(); c.moveTo(-1200, yy); c.lineTo(2400, yy); c.stroke(); }
    { const dx = 1180, dw = 220, gd = c.createLinearGradient(0, 860, 0, FY); gd.addColorStop(0, mix('#f6e2bc', '#5a5a70', dim)); gd.addColorStop(1, mix('#e8c890', '#4a4a5a', dim));
      c.fillStyle = mix('#5a4028', '#14121a', dim); c.beginPath(); archPath(c, dx, FY, dw + 30, FY - 840); c.fill(); c.fillStyle = gd; c.beginPath(); archPath(c, dx, FY, dw, FY - 860); c.fill();
      c.save(); c.globalCompositeOperation = 'lighter'; glow(c, dx, 1120, 340, '#ffe8b8', 0.22 * (1 - dim)); c.restore(); } }
  // the roof: dark beams and fronds, slits of sun
  { c.fillStyle = mix('#3a2a1a', '#0c0a10', dim); c.fillRect(-1200, 300, 3600, 330);
    const r = rng(SEED52 + 100); c.strokeStyle = mix('#5a4028', '#14121a', dim); c.lineWidth = 22; for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(-1200, 360 + k * 32); c.lineTo(2400, 380 + k * 30); c.stroke(); }
    c.save(); c.globalCompositeOperation = 'lighter'; for (let k = 0; k < 16; k++) { const sx = -400 + r() * 1900, sy = 520 + r() * 100, a = (0.10 + 0.05 * Math.sin(T * 0.5 + k)) * (1 - dim);
      const g = c.createLinearGradient(sx, sy, sx + 140, FY + 300); g.addColorStop(0, `rgba(255,240,200,${a * 1.4})`); g.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = g;
      c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + 14, sy); c.lineTo(sx + 200, FY + 300); c.lineTo(sx + 150, FY + 300); c.closePath(); c.fill();
      c.fillStyle = `rgba(255,240,200,${a * 1.2})`; c.beginPath(); c.ellipse(sx + 175, FY + 260 + r() * 300, 30, 8, 0, 0, 6.283); c.fill(); } c.restore(); }
  // the floor (sand, pebbles)
  { const g = c.createLinearGradient(0, FY, 0, H + 300); g.addColorStop(0, mix('#c8a878', '#2a2832', dim)); g.addColorStop(1, mix('#7a5a3a', '#121216', dim)); c.fillStyle = g; c.fillRect(-1200, FY, 3600, H + 900);
    const r = rng(SEED52 + 101); for (let i = 0; i < 140; i++) { const q = r(), yy = FY + 6 + q * q * 900; c.fillStyle = hexA(r() > 0.5 ? '#3a2a1a' : '#fff4e0', 0.2); c.beginPath(); c.ellipse(-800 + r() * 2600, yy, 2 + q * 5, 1 + q * 2, 0, 0, 6.283); c.fill(); } }
  const it = [], push = (y, fn) => it.push({ y, fn });
  // rows of pillars in perspective (vanishing to the right, the depth of the hall)
  [[FY + 6, 0.34], [FY + 60, 0.46], [FY + 160, 0.66], [FY + 360, 1.0]].forEach(([y, s], j) => { for (let i = -3; i < 9; i++) { const x = 60 + i * 300 * s + j * 40, w = 46 * s;
    push(y, cc => trunk52(cc, x, 300, y, w, dim, j * 10 + i)); } });
  // seated companions (backs, facing left), some turning their heads away from Ka'b
  if (o.seated !== false) { const r = rng(SEED52 + 102); [[FY + 40, 0.42, 7], [FY + 110, 0.56, 6], [FY + 230, 0.78, 5]].forEach(([y, s, n], j) => { for (let i = 0; i < n; i++) { const x = -180 + i * 190 * s * 1.4 + (j % 2) * 60 + r() * 30, who = MED52[(i * 3 + j) % MED52.length];
    push(y + 2, cc => fig(cc, who, { x, y: y + 2, h: 300 * s * 1.1, pose: 'sit', dir: -1, t: T + i + j * 3, light: 0.85 - dim * 0.4, wind: 0, ink: 0.6 })); } }); }
  if (o.group) { const g = o.group; [[640, FY + 300, MED52[0]], [760, FY + 260, MED52[2]], [880, FY + 320, MED52[4]], [560, FY + 360, MED52[8]]].forEach(([x, y, who], i) =>
    push(y, cc => fig(cc, who, { x, y, h: 300 + (y - FY) * 0.9, dir: -1, t: T + i * 2, light: 0.9 - dim * 0.4, wind: 0, ink: 0.65, reach: (g.reach || 0) * (0.5 + 0.5 * Math.sin(T * 2.2 + i * 1.7)), armUp: (g.armUp || 0) * (0.4 + 0.4 * Math.sin(T * 1.7 + i)) }))); }
  if (o.kab && o.kab.a !== 0) { const k = NX52({ x: 760, y: FY + 470, dir: -1 }, o.kab); push(k.y, cc => fig(cc, KAB52, NX52({ h: 300 + (k.y - FY) * 0.95, t: T, light: 1 - dim * 0.4, wind: 0, ink: 0.65 }, k))); }
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.28, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.45)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the letter of the king of Ghassan (close-up): a sheet of parchment with a dark seal; the writing is abstract lines (never readable words)
// o: open 0..1 (unrolls), burn 0..1 (edges blacken, ember line, the sheet shrinks), glow
function letter52(c, x, y, s, T, o = {}) { T += 100; const op = clamp(o.open === undefined ? 1 : o.open), bn = clamp(o.burn || 0);
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.rot || 0);
  const w = 420, h = 40 + 480 * op, top = -h / 2;
  // burnt sheet: a jagged clip that eats the paper from the bottom
  c.save(); if (bn > 0) { c.beginPath(); const lim = h / 2 - bn * (h + 40); c.moveTo(-w / 2 - 10, top - 10); c.lineTo(w / 2 + 10, top - 10);
    for (let xx = w / 2 + 10; xx >= -w / 2 - 10; xx -= 12) c.lineTo(xx, lim + Math.sin(xx * 0.09 + T * 3) * 14 + Math.sin(xx * 0.23) * 10); c.closePath(); c.clip(); }
  const g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#d8c49a'); g.addColorStop(0.5, '#efe0bc'); g.addColorStop(1, '#c8b084'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-w / 2, top); c.quadraticCurveTo(0, top + 10, w / 2, top); c.lineTo(w / 2 - 4, -top); c.quadraticCurveTo(0, -top - 8, -w / 2 + 4, -top); c.closePath(); c.fill();
  c.strokeStyle = hexA('#7a5a30', 0.35); c.lineWidth = 3; c.stroke();
  // abstract lines of writing (right to left strokes)
  if (op > 0.4) { const r = rng(SEED52 + 120); c.strokeStyle = hexA('#3a2414', 0.75 * clamp((op - 0.4) / 0.4)); c.lineWidth = 4; c.lineCap = 'round';
    for (let l = 0; l < 9; l++) { const yy = top + 70 + l * 46; if (yy > -top - 60) break; let xx = w / 2 - 50; while (xx > -w / 2 + 50) { const L = 20 + r() * 60; c.beginPath(); c.moveTo(xx, yy); c.bezierCurveTo(xx - L * 0.3, yy - 10 * r(), xx - L * 0.6, yy + 8 * r(), xx - L, yy); c.stroke(); if (r() > 0.6) { c.beginPath(); c.arc(xx - L * 0.5, yy - 14, 2.5, 0, 6.283); c.fillStyle = c.strokeStyle; c.fill(); } xx -= L + 14; } } }
  // the seal
  { const sy = -top - 46; c.fillStyle = '#5a1a14'; c.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, rr = 30 + (k % 2) * 5; c.lineTo(Math.cos(a) * rr, sy + Math.sin(a) * rr); } c.closePath(); c.fill(); c.strokeStyle = hexA('#2a0806', 0.6); c.lineWidth = 3; c.beginPath(); c.arc(0, sy, 18, 0, 6.283); c.stroke(); }
  // rolled ends
  [top, -top].forEach(yy => { const gr = c.createLinearGradient(0, yy - 16, 0, yy + 16); gr.addColorStop(0, '#a88a5a'); gr.addColorStop(0.5, '#f4e6c4'); gr.addColorStop(1, '#8a6a40'); c.fillStyle = gr; c.beginPath(); c.roundRect(-w / 2 - 8, yy - 16, w + 16, 32, 16); c.fill(); });
  // the ember line
  if (bn > 0 && bn < 1) { c.restore(); c.save(); const lim = h / 2 - bn * (h + 40); c.globalCompositeOperation = 'lighter'; c.strokeStyle = 'rgba(255,150,60,0.9)'; c.lineWidth = 7; c.beginPath();
    for (let xx = w / 2; xx >= -w / 2; xx -= 12) c.lineTo(xx, lim + Math.sin(xx * 0.09 + T * 3) * 14 + Math.sin(xx * 0.23) * 10); c.stroke(); glow(c, 0, lim, 300, '#ff8a3a', 0.35); }
  c.restore();
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, 0, 360, '#ffe8b8', 0.25 * o.glow); c.restore(); }
  c.restore();
}
// close-up in the market: the Nabatean's sleeve hands the letter to Ka'b's sleeve; background = the market, blurred
// o: give 0..1 (the letter passes from the right hand to the left), open 0..1, blur, z
function letterClose52(c, T, o = {}) { const z = o.z || 1; c.setTransform(1, 0, 0, 1, 0, 0);
  blurLayer(c, o.blur === undefined ? 14 : o.blur, bc => lane52(bc, T, { market: true, z: 1.4, cx: 520, cy: 1380, people: [[NAB52, { x: 700, y: 1650, dir: -1, reach: 0.6 }]], fg: false }), 0);
  c.setTransform(1, 0, 0, 1, 0, 0); cam(c, z, 540, 1100);
  const gv = clamp(o.give || 0), op = clamp(o.open || 0), lx = lerp(760, 520, ease(gv)), ly = lerp(1150, 1060, ease(gv)) - 40 * op;
  letter52(c, lx, ly, 1.0 + 0.25 * op, T, { open: op, rot: lerp(0.35, -0.04, ease(gv)), glow: o.glow || 0 });
  if (gv < 0.98) sleeve48(c, 1300, 1500, lx + 150, ly + 30, NAB52.robe, NAB52.skin, 86, { cuff: '#d0a050' });
  if (gv > 0.5) { sleeve48(c, -220, 1500, lx - 190, ly + 40 + 180 * op, KAB52.robe, KAB52.skin, 86, { cuff: '#b89a62' }); if (op > 0.3) sleeve48(c, 1300, 1550, lx + 190, ly + 40 + 180 * op, KAB52.robe, KAB52.skin, 86, { cuff: '#b89a62' }); }
  c.setTransform(1, 0, 0, 1, 0, 0);
  const v = c.createRadialGradient(W / 2, H * 0.5, H * 0.3, W / 2, H * 0.5, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.45)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// close-up: the mouth of the clay bread oven (tannur) seen from above, embers and flames inside; the letter falls in (drop 0..1) and burns (burn 0..1)
function tannur52(c, T, o = {}) { T += 100; const z = o.z || 1; c.setTransform(1, 0, 0, 1, 0, 0);
  // background: a mud wall in the shadow, blurred
  blurLayer(c, 12, bc => { const g = bc.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a2a20'); g.addColorStop(1, '#6a4a30'); bc.fillStyle = g; bc.fillRect(0, 0, W, H);
    bc.strokeStyle = 'rgba(20,10,6,0.3)'; bc.lineWidth = 3; for (let y = 40; y < 900; y += 44) { bc.beginPath(); bc.moveTo(0, y); bc.lineTo(W, y); bc.stroke(); } }, 0);
  c.setTransform(1, 0, 0, 1, 0, 0); cam(c, z, 540, o.cy || 1150);
  const ox = 540, oy = 1240, R = 380, ry = 150;
  // the oven body
  const gb = c.createLinearGradient(ox - R - 60, 0, ox + R + 60, 0); gb.addColorStop(0, '#d8a676'); gb.addColorStop(0.5, '#a8744a'); gb.addColorStop(1, '#4a2c18'); c.fillStyle = gb;
  c.beginPath(); c.moveTo(ox - R - 60, oy); c.bezierCurveTo(ox - R - 90, oy + 500, ox + R + 90, oy + 500, ox + R + 60, oy); c.lineTo(ox + R + 60, H + 400); c.lineTo(ox - R - 60, H + 400); c.closePath(); c.fill();
  // the rim
  c.fillStyle = '#c8946a'; c.beginPath(); c.ellipse(ox, oy, R + 60, ry + 34, 0, 0, 6.283); c.fill();
  c.fillStyle = '#e2b488'; c.beginPath(); c.ellipse(ox, oy - 6, R + 50, ry + 26, 0, Math.PI, 0); c.fill();
  // the inside: dark walls, glowing bottom
  c.save(); c.beginPath(); c.ellipse(ox, oy, R, ry, 0, 0, 6.283); c.clip();
  const gi = c.createRadialGradient(ox, oy + 40, 20, ox, oy + 20, R); gi.addColorStop(0, '#ffb050'); gi.addColorStop(0.35, '#c84a18'); gi.addColorStop(0.7, '#3a1408'); gi.addColorStop(1, '#120604'); c.fillStyle = gi; c.fillRect(ox - R, oy - ry, R * 2, ry * 2);
  const r = rng(SEED52 + 130); for (let k = 0; k < 40; k++) { const ex = ox + (r() - 0.5) * R * 1.2, ey = oy + 20 + (r() - 0.5) * ry * 0.8, a = 0.5 + 0.5 * Math.sin(T * 3 + k); c.fillStyle = `rgba(255,${120 + Math.round(80 * r())},40,${0.6 * a})`; c.beginPath(); c.ellipse(ex, ey, 10 + r() * 16, 5 + r() * 6, 0, 0, 6.283); c.fill(); }
  // the letter inside, burning
  if ((o.drop || 0) >= 0.7) { const dq = ease(clamp(o.drop)); letter52(c, lerp(ox + 60, ox, dq), lerp(oy - 520, oy + 30, dq), lerp(0.9, 0.55, dq), T, { open: 1, rot: lerp(-0.2, 0.9, dq), burn: o.burn || 0 }); }
  c.restore();
  flame30(c, ox - 80, oy + 40, 1.0, T, 0.7 + 0.3 * clamp(o.burn || 0) * 2); flame30(c, ox + 100, oy + 50, 0.8, T + 1.3, 0.6 + 0.4 * clamp(o.burn || 0) * 2);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, ox, oy - 80, 520, '#ff8a3a', 0.28 + 0.2 * clamp(o.burn || 0)); c.restore();
  sparks(c, T, ox, oy - 40, 26, SEED52 + 131, 0.8 + clamp(o.burn || 0), 1.2);
  if ((o.drop || 0) > 0 && (o.drop || 0) < 0.7) { const dq = ease(clamp(o.drop)); c.save(); letter52(c, lerp(ox + 60, ox, dq), lerp(oy - 520, oy + 30, dq), lerp(0.9, 0.55, dq), T, { open: 1, rot: lerp(-0.2, 0.9, dq) }); c.restore(); }
  if (o.ash) { const r2 = rng(SEED52 + 132); for (let k = 0; k < 18; k++) { const ph = frac52(T * 0.25 + r2()), ax = ox + (r2() - 0.5) * 300 + Math.sin(T + k) * 30, ay = oy - ph * 700;
    c.fillStyle = `rgba(40,30,26,${0.7 * o.ash * (1 - ph)})`; c.beginPath(); c.ellipse(ax, ay, 8 + r2() * 8, 3 + r2() * 4, T + k, 0, 6.283); c.fill(); } }
  if (o.hand) sleeve48(c, 1300, 600, lerp(760, 900, clamp(o.drop || 0)), lerp(820, 640, clamp(o.drop || 0)), KAB52.robe, KAB52.skin, 90, { cuff: '#b89a62' });
  c.setTransform(1, 0, 0, 1, 0, 0);
  const v = c.createRadialGradient(W / 2, H * 0.62, H * 0.25, W / 2, H * 0.62, H * 0.8); v.addColorStop(0, 'rgba(8,4,2,0)'); v.addColorStop(1, 'rgba(8,4,2,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- markers
// the days counter: a big number + 50 small bars in five rows of ten (lit up to n); a gold mark at 40
function days52(c, n, a, y = 300, lbl = 'JOURS') { if (a <= 0) return; topShade(c, a * 1.4);
  const v = Math.max(0, Math.min(50, Math.round(n))); textS(c, String(v), y, a, '700 170px Lora', 170, '#f6c453', 28); bigWord(c, lbl, y + 110, a, 56);
  c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(8,10,20,0.5)'; c.beginPath(); c.roundRect(210, y + 160, 660, 190, 22); c.fill();
  for (let i = 0; i < 50; i++) { const row = Math.floor(i / 10), col = i % 10, x = 260 + col * 62, yy = y + 190 + row * 30, on = clamp(n - i);
    c.fillStyle = on > 0 ? hexA(i >= 40 ? '#ffd890' : '#f6c453', 0.35 + 0.65 * on) : 'rgba(251,231,198,0.18)'; c.beginPath(); c.roundRect(x, yy, 40, 16, 6); c.fill(); }
  c.restore(); }
// the route Medina -> Tabuk (to the north)
function route52(c, p, a, y = 640) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.55)'; c.beginPath(); c.roundRect(130, y - 230, 820, 330, 28); c.fill();
  const A = [380, y + 40], B = [700, y - 150]; c.strokeStyle = 'rgba(251,231,198,0.35)'; c.lineWidth = 5; c.setLineDash([14, 12]); c.beginPath(); c.moveTo(...A); c.quadraticCurveTo(470, y - 120, ...B); c.stroke(); c.setLineDash([]);
  const q = clamp(p), mx = (1 - q) * (1 - q) * A[0] + 2 * (1 - q) * q * 470 + q * q * B[0], my = (1 - q) * (1 - q) * A[1] + 2 * (1 - q) * q * (y - 120) + q * q * B[1];
  c.strokeStyle = '#f6c453'; c.lineWidth = 7; c.beginPath(); c.moveTo(...A); for (let k = 0; k <= 20; k++) { const s = q * k / 20; c.lineTo((1 - s) * (1 - s) * A[0] + 2 * (1 - s) * s * 470 + s * s * B[0], (1 - s) * (1 - s) * A[1] + 2 * (1 - s) * s * (y - 120) + s * s * B[1]); } c.stroke();
  [[A, 'MÉDINE', 1], [B, 'TABOUK', q]].forEach(([P, t, k]) => { c.fillStyle = k > 0.95 ? '#f6c453' : '#fbe7c6'; c.beginPath(); c.arc(P[0], P[1], 14, 0, 6.283); c.fill(); textGlow(c, t, P[0] + (P === A ? -10 : 0), P[1] + 56, '700 34px Lora', '#fff3dc', 0.95, '#000', 10); });
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, mx, my, 50, '#ffd890', 0.7); c.restore();
  textGlow(c, '≈ 700 km vers le nord', 640, y + 60, 'italic 500 30px Lora', '#fbe7c6', 0.9, '#000', 10);
  c.restore(); }
// three medallions: the three who stayed behind (Ka'b, Murara, Hilal): k = how many are lit
function three52(c, k, a, y = 640) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.55)'; c.beginPath(); c.roundRect(110, y - 120, 860, 250, 28); c.fill();
  ['KA\'B', 'MURARA', 'HILAL'].forEach((n, i) => { const x = 260 + i * 280, on = clamp(k - i);
    c.strokeStyle = on > 0 ? '#f6c453' : 'rgba(251,231,198,0.45)'; c.lineWidth = 4; c.beginPath(); c.arc(x, y - 20, 62, 0, 6.283); c.stroke();
    if (on > 0) { c.fillStyle = hexA('#f6c453', 0.85 * on); c.beginPath(); c.arc(x, y - 20, 56, 0, 6.283); c.fill(); }
    c.save(); c.translate(x, y + 22); c.fillStyle = on > 0.5 ? '#2a1a08' : '#fbe7c6'; c.beginPath(); c.arc(0, -70, 16, 0, 6.283); c.fill(); c.beginPath(); c.moveTo(-26, -6); c.quadraticCurveTo(0, -58, 26, -6); c.closePath(); c.fill(); c.restore();
    textGlow(c, n, x, y + 90, '700 30px Lora', on > 0 ? '#f6c453' : '#fbe7c6', 0.95, '#000', 8); });
  c.restore(); }
// « +80 »: a row of small figures that light up, the 80 men who made excuses
function eighty52(c, k, a, y = 640) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.55)'; c.beginPath(); c.roundRect(90, y - 110, 900, 230, 28); c.fill();
  for (let i = 0; i < 80; i++) { const row = Math.floor(i / 20), col = i % 20, x = 150 + col * 41, yy = y - 70 + row * 46, on = clamp(k * 80 - i);
    c.fillStyle = on > 0 ? hexA('#f6c453', 0.4 + 0.6 * on) : 'rgba(251,231,198,0.2)'; c.beginPath(); c.arc(x, yy - 10, 7, 0, 6.283); c.fill(); c.beginPath(); c.moveTo(x - 10, yy + 18); c.quadraticCurveTo(x, yy - 8, x + 10, yy + 18); c.closePath(); c.fill(); }
  c.restore(); }

// ---------- the hero frame (first and last image): the lane at dusk, Ka'b alone in the middle, people walking past without a word;
// his greeting rings go out and no one answers
const HERO52 = { sky: 'gold', to: 'dusk', k: 0.0, sunA: 0.55, sunX: 250, sunY: 1050, z: 1.45, cx: 540, cy: 1420 };
function hero52(c, T, o = {}) { lane52(c, T, NX52(HERO52, { walkers: WALK52, fgWalkers: FGW52, kab: { x: 540, y: 1700, dir: 1 }, greet: Math.floor(T / 4) * 4 + 0.6 }, o)); }
function hookTexts52(c, a) { if (a <= 0) return; quote2(c, '50 JOURS', 'SANS UN SEUL MOT', a, 260, 104, 70); seriesTag52(c, a); }
