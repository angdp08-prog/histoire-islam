
// =====================================================================================================================
// ---------- episode 58: the Trench (al-Khandaq) and the Confederates, Al-Ahzab 9-25 · « Histoires du Coran »
// « O you who believe, remember the favour of Allah upon you when armies came to you and We sent against them a wind and armies you did
// not see » (9); « when they came at you from above you and from below you, and when eyes shifted and hearts reached the throats » (10);
// « and when the believers saw the confederates, they said: This is what Allah and His Messenger promised us… and it only increased them
// in faith and submission » (22); « and Allah turned back those who disbelieved in their rage, having gained no good; and Allah spared the
// believers the fighting » (25). Bukhari 4101 (Jabir: the hard rock in the trench, the Prophet ﷺ with a stone tied on his belly from hunger,
// he struck it and it became loose sand), Bukhari 2834-2837 (digging in the cold, carrying the earth, « O Allah, there is no life but the life
// of the Hereafter »), Bukhari 2933 (« O Allah… defeat the confederates and shake them »), Bukhari 4114 (« … He alone defeated the confederates »),
// Bukhari 1035 (« I was helped by the east wind »). Ibn Ishaq: Salman's idea, ten thousand men, about three thousand believers, the wind that
// overturned the pots, put out the fires and tore the tents (said « selon les récits »).
// The Prophet ﷺ is NEVER depicted, not even as a silhouette or light: his words = calligraphy, the camera never shows him (episodes 25, 52, 53).
// Companions (MED52 palettes, Salman SAL58) and the confederates (COAL58) are faceless. Allah is never depicted; the angels are not drawn
// (« armies you did not see » = the wind only). No fighting is shown: a siege, fires, then the wind and the empty plain.
// Central set revisited: the trench north of Medina seen from the believers' bank (day / night / storm / dawn): Uhud far away, the black lava
// fields, the confederates' camp on the plain beyond the ditch. Motif: the fires of the camp (more and more, then blown out). Marker: the trench
// drawn on the map (map58), then the line of fires.
const SEED58 = 5800;
const NX58 = (...a) => Object.assign({}, ...a);
SKY40.storm = [[0, '#0a0c16'], [0.28, '#1a1c2a'], [0.46, '#3a3438'], [0.56, '#5a4a40']];
function seriesTag58(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 58', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText58(c, a) { ctaText29(c, a); }
const fade58 = (t, t0, t1, d) => ramp(t, t0, 0.25) * (t1 === null ? 1 - seg(t, d - 0.4, d) : 1 - ramp(t, t1 - 0.55, 0.25));
function quote58(c, l1, l2, a, y, s1, s2, k2) { if (a <= 0) return; topShade(c, a * 1.9); quote42(c, l1, l2, a, y, s1, s2, k2); }

// ---------- people
const COMP58 = [FOLK[0], FOLK[1], FOLK[2], FOLK[4], FOLK[5], FOLK[7], FOLK[8], KAB52, QAT52].map(p => Object.assign({}, p, { covered: false }));
const SAL58 = { robe: '#5a3a5e', wrap: '#e2d6c0', skin: '#b4805c', trim: '#c9a35a', band: '#3a2440', inner: '#d8ccb4' }; // Salman (faceless)
const COAL58 = [{ robe: '#2a2228', wrap: '#7a2a24', skin: '#8f5f42', trim: '#c9a35a', band: '#1a1014', inner: '#c8b89c' }, { robe: '#5a2a1e', wrap: '#2a2a32', skin: '#9a6a4c', trim: '#b88a40', inner: '#c0b090' },
  { robe: '#3a3226', wrap: '#8a3a2a', skin: '#94664a', inner: '#c4b494' }, { robe: '#4a1e1e', wrap: '#d0c0a0', skin: '#8f5f42', trim: '#a88040', inner: '#bcae90' }];

// ---------- geometry of the central set (world = depth 1 layer)
const GND58 = 1384;                     // top of the near world ground (the plain just beyond the ditch)
const TF58 = 1452;                      // far lip of the trench
const TM58 = 1516;                      // top of the bank of thrown earth (believers' side) — hides the bottom of the ditch
const hF58 = y => Math.max(30, 58 + (y - GND58) * 1.32);   // height of a standing man by depth
const lipY58 = x => TF58 + Math.sin(x * 0.011) * 3 + Math.sin(x * 0.043) * 1.5;
const bankY58 = x => TM58 + Math.sin(x * 0.006 + 1) * 6 + Math.sin(x * 0.031) * 3;

// a pickaxe: grip at (x, y), handle along angle ang (radians, screen), length L; iron head across the end
function pick58(c, x, y, ang, L, dim = 0, head = 0) {
  const ex = x + Math.cos(ang) * L, ey = y + Math.sin(ang) * L, px = -Math.sin(ang), py = Math.cos(ang), hw = head || L * 0.36, hl = head ? head / 0.36 : L;
  c.save(); c.lineCap = 'round';
  c.strokeStyle = mix('#6a4424', '#18141a', dim); c.lineWidth = Math.max(2, hl * 0.06); c.beginPath(); c.moveTo(x - Math.cos(ang) * L * 0.12, y - Math.sin(ang) * L * 0.12); c.lineTo(ex, ey); c.stroke();
  c.strokeStyle = mix('#a87a4a', '#2a2430', dim); c.lineWidth = Math.max(1, hl * 0.02); c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.stroke();
  // the iron head, curved, one pointed end and one flat blade
  c.fillStyle = mix('#5a5a62', '#141418', dim); c.beginPath();
  c.moveTo(ex + px * hw, ey + py * hw); c.quadraticCurveTo(ex + Math.cos(ang) * hl * 0.1 + px * hw * 0.4, ey + Math.sin(ang) * hl * 0.1 + py * hw * 0.4, ex + Math.cos(ang) * hl * 0.07, ey + Math.sin(ang) * hl * 0.07);
  c.quadraticCurveTo(ex + Math.cos(ang) * hl * 0.1 - px * hw * 0.4, ey + Math.sin(ang) * hl * 0.1 - py * hw * 0.4, ex - px * hw * 0.9 + Math.cos(ang) * hl * 0.02, ey - py * hw * 0.9 + Math.sin(ang) * hl * 0.02);
  c.lineTo(ex - px * hw * 0.95 - Math.cos(ang) * hl * 0.05, ey - py * hw * 0.95 - Math.sin(ang) * hl * 0.05);
  c.quadraticCurveTo(ex - Math.cos(ang) * hl * 0.06, ey - Math.sin(ang) * hl * 0.06, ex + px * hw, ey + py * hw); c.closePath(); c.fill();
  c.strokeStyle = hexA(mix('#d8d8e0', '#3a3a48', dim), 0.6); c.lineWidth = Math.max(1, hl * 0.015); c.beginPath(); c.moveTo(ex + px * hw * 0.9, ey + py * hw * 0.9); c.quadraticCurveTo(ex + Math.cos(ang) * hl * 0.08, ey + Math.sin(ang) * hl * 0.08, ex - px * hw * 0.8, ey - py * hw * 0.8); c.stroke();
  c.restore(); }
// a digger: figure swinging a pickaxe (ph = phase of the swing, k = 0 still), pickaxe drawn in the near hand
function digger58(c, who, f, ph, k = 1, dim = 0) {
  const s = Math.max(0, Math.sin(ph)), up = k * (0.25 + 0.65 * s) + (1 - k) * 0.12, o = NX58(f, { armUp: up });
  fig(c, who, o);
  const [hx, hy] = handOf(o), d = f.dir || 1, sc = (f.h || 300) / 300;
  const ang = d > 0 ? lerp(0.5, -2.2, up) : Math.PI - lerp(0.5, -2.2, up);
  pick58(c, hx, hy, ang, 120 * sc, dim); }
// a carrier: figure walking with a basket of earth on the head (both hands up holding it)
function carrier58(c, who, f, dim = 0) {
  fig(c, who, NX58(f, { armUp: 0.86 }));
  const [hx, hy, hr] = headOf(f); const s = (f.h || 300) / 300;
  c.save(); c.translate(hx + (f.dir || 1) * 4 * s, hy - hr * 1.05); c.scale(s * 0.55, s * 0.55);
  c.fillStyle = mix('#8a6a3a', '#1e1a20', dim); c.beginPath(); c.moveTo(-60, 0); c.lineTo(60, 0); c.lineTo(46, -34); c.lineTo(-46, -34); c.closePath(); c.fill();
  c.strokeStyle = hexA(mix('#4a3418', '#0e0c10', dim), 0.6); c.lineWidth = 3; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(-60 + k * 4, -k * 8.5); c.lineTo(60 - k * 4, -k * 8.5); c.stroke(); }
  c.fillStyle = mix('#9a7a52', '#26222a', dim); c.beginPath(); c.moveTo(-46, -34); c.quadraticCurveTo(0, -66, 46, -34); c.closePath(); c.fill();
  c.restore(); }

// ---------- far layers: Uhud, the lava fields, the confederates' camp on the plain
// camp: 0..1 (tents present); fires 0..1 (fraction lit); wind 0..1 (tents lean, fly away to the left, fires blown out); after 0..1 (empty plain: scars, cloth)
const TENT58 = (() => { const r = rng(SEED58 + 1), L = []; for (let row = 0; row < 4; row++) for (let i = 0; i < 16; i++) { const x = -760 + i * 175 + r() * 90 + row * 50, y = 1246 + row * 22 + r() * 8;
  L.push({ x, y, s: 0.16 + row * 0.035 + r() * 0.03, col: TENTC[Math.floor(r() * 5)], q: r(), seed: row * 30 + i }); } return L.sort((a, b) => a.y - b.y); })();
const FIRE58 = (() => { const r = rng(SEED58 + 2), L = []; for (let i = 0; i < 70; i++) L.push({ x: -780 + r() * 2700, y: 1262 + r() * 80, q: r(), s: 0.5 + r() * 0.6 }); return L.sort((a, b) => a.q - b.q); })();
function camp58(c, T, o) {
  const nt = o.night || 0, w = o.wind || 0, cp = o.camp || 0, fr = o.fires || 0, af = o.after || 0;
  if (af > 0) { const r = rng(SEED58 + 3); for (let i = 0; i < 26; i++) { const x = -700 + r() * 2500, y = 1250 + r() * 90; c.fillStyle = hexA(mix('#2a2018', '#0c0a0e', nt), 0.35 * af); c.beginPath(); c.ellipse(x, y, 16 + r() * 16, 4 + r() * 3, 0, 0, 6.283); c.fill(); } }
  if (cp > 0) TENT58.forEach((tn, i) => { if (tn.q > cp) return; const fly = seg(w, 0.42 + tn.q * 0.35, 0.95 + tn.q * 0.05), lean = Math.min(1, w * 1.6) * (0.25 + 0.2 * Math.sin(T * 7 + i)) * (1 - fly);
    if (fly >= 1) return; const dx = -ease(fly) * 1500, dy = -Math.sin(fly * Math.PI) * 160;
    c.save(); c.translate(tn.x + dx, tn.y + dy); c.rotate(-lean * 0.5 - fly * 0.7); c.translate(-tn.x, -tn.y);
    bedTent(c, tn.x, tn.y, tn.s, mix(tn.col, '#0e0c12', nt * 0.6), tn.seed + 3, { lamp: nt > 0.3 && tn.q < 0.4 ? 0.6 * (1 - w) : 0, light: 1 - nt * 0.6 }); c.restore(); });
  if (fr > 0) FIRE58.forEach((f, i) => { if (f.q > fr) return; const out = seg(w, 0.25 + f.q * 0.3, 0.5 + f.q * 0.3), k = 1 - out; if (k <= 0) { if (w > 0) smoke(c, T + i, f.x, f.y - 6, 3, SEED58 + 40 + i, '#3a3434', 0.18 * (1 - seg(w, 0.85, 1)), 0.5, 14); return; }
    const fl = 0.85 + 0.15 * Math.sin(T * 9 + i * 1.7), lx = -w * 18 * f.s;
    c.save(); c.globalCompositeOperation = 'lighter'; glow(c, f.x, f.y - 8 * f.s, 70 * f.s, '#ff8a3a', (0.35 + 0.25 * nt) * k * fl); c.restore();
    c.fillStyle = hexA('#ffb050', k); c.beginPath(); c.moveTo(f.x - 7 * f.s, f.y); c.quadraticCurveTo(f.x + lx * 0.5, f.y - 22 * f.s * fl, f.x + lx, f.y - 26 * f.s * fl * (1 - w * 0.5)); c.quadraticCurveTo(f.x + 3 * f.s, f.y - 10 * f.s, f.x + 7 * f.s, f.y); c.fill();
    c.fillStyle = hexA('#fff0b0', 0.8 * k); c.beginPath(); c.ellipse(f.x, f.y - 4 * f.s, 3 * f.s, 5 * f.s, 0, 0, 6.283); c.fill(); });
  if (o.army) { const p = clamp(o.army); dustCloud(c, T, 1250 - p * 1100, 1900 - p * 900, 1270, 220, mix('#e8caa2', '#3a3a48', nt), 0.75 * Math.min(1, p * 3), SEED58 + 4);
    caravan(c, p * 1100, 1150 - p * 1000, () => 1288, 0.16, 14, -1, mix('#6a4a32', '#22222c', nt)); }
}
// ---------- the trench and the bank (world layer); dig 0..1 = length dug from the middle outward (+ the end walls)
function trench58(c, T, o) {
  const nt = o.night || 0, dig = o.dig === undefined ? 1 : o.dig, xa = lerp(540, -1500, dig), xb = lerp(540, 2600, dig);
  const earth = mix('#a8845e', '#262430', nt * 0.85), dark = mix('#3a2a1c', '#08080c', nt * 0.6), fresh = mix('#c49a6a', '#2e2c38', nt * 0.85);
  if (dig > 0.01) {
    // the opening (dark) between the far lip and the bank
    c.fillStyle = dark; c.beginPath(); c.moveTo(xa, lipY58(xa)); for (let x = xa; x <= xb; x += 20) c.lineTo(x, lipY58(x)); c.lineTo(xb, TM58 + 30); c.lineTo(xa, TM58 + 30); c.closePath(); c.fill();
    // the far wall face (lit earth with strata and pick marks)
    const g = c.createLinearGradient(0, TF58, 0, TF58 + 44); g.addColorStop(0, mix(earth, '#fff0d8', 0.12 * (1 - nt))); g.addColorStop(1, mix(earth, '#1a1008', 0.55)); c.fillStyle = g;
    c.beginPath(); c.moveTo(xa, lipY58(xa)); for (let x = xa; x <= xb; x += 20) c.lineTo(x, lipY58(x)); for (let x = xb; x >= xa; x -= 20) c.lineTo(x, lipY58(x) + 40 + Math.sin(x * 0.02) * 4); c.closePath(); c.fill();
    const r = rng(SEED58 + 10); c.strokeStyle = hexA(mix('#5a3e24', '#0a0a10', nt), 0.35); c.lineWidth = 2;
    for (let i = 0; i < 90; i++) { const x = -1500 + r() * 4100; if (x < xa || x > xb) continue; const y = lipY58(x) + 6 + r() * 20; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 6 + r() * 8, y + 8 + r() * 6); c.stroke(); }
    c.strokeStyle = hexA(mix('#fff0d8', '#4a4a5a', nt), 0.3); c.lineWidth = 2.5; c.beginPath(); for (let x = xa; x <= xb; x += 20) { const y = lipY58(x) - 1; x === xa ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
    // the ends of the ditch while it is being dug
    [xa, xb].forEach((xe, j) => { if (xe < -1400 || xe > 2500) return; c.fillStyle = mix(earth, '#000000', 0.35); c.beginPath(); c.ellipse(xe, (TF58 + TM58) / 2 + 6, 14, 26, j ? -0.3 : 0.3, 0, 6.283); c.fill(); });
  }
}
// the bank of thrown earth on the believers' side (drawn as an item at TM58 + 60 so that people standing in the ditch are hidden below it)
function bank58(c, T, o) {
  const nt = o.night || 0, dig = o.dig === undefined ? 1 : o.dig, xa = lerp(540, -1500, dig), xb = lerp(540, 2600, dig);
  const fresh = mix('#c49a6a', '#2e2c38', nt * 0.85), near = mix('#a8845e', '#24222c', nt * 0.85);
  const g = c.createLinearGradient(0, TM58 - 20, 0, TM58 + 140); g.addColorStop(0, mix(fresh, '#fff2dc', 0.22 * (1 - nt))); g.addColorStop(1, near); c.fillStyle = g;
  c.beginPath(); c.moveTo(-2600, TM58 + 40);
  for (let x = -2600; x <= 3700; x += 20) { const inD = x > xa && x < xb ? 1 : clamp(1 - Math.min(Math.abs(x - xa), Math.abs(x - xb)) / 140) * (dig > 0.01 ? 1 : 0); c.lineTo(x, lerp(TM58 + 40, bankY58(x), inD)); }
  c.lineTo(3700, H + 900); c.lineTo(-2600, H + 900); c.closePath(); c.fill();
  if (dig > 0.01) { c.strokeStyle = hexA(mix('#fff4dc', '#5a5a70', nt), 0.55); c.lineWidth = 3; c.beginPath(); for (let x = Math.max(-2600, xa); x <= Math.min(3700, xb); x += 20) { const y = bankY58(x); x <= Math.max(-2600, xa) ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
  // clods and stones on the bank
  const r = rng(SEED58 + 12); for (let i = 0; i < 80; i++) { const x = -1500 + r() * 4100, y = TM58 + 4 + r() * 60, sz = 3 + r() * 7; if (x < xa || x > xb) continue; c.fillStyle = hexA(r() > 0.5 ? '#2a1a0e' : '#fff0d8', 0.18 * (1 - nt * 0.5)); c.beginPath(); c.ellipse(x, y, sz * 1.5, sz * 0.7, 0, 0, 6.283); c.fill(); }
}
// the near ground (believers' side, below the bank): beaten earth, stones, dry tufts
function nearGround58(c, T, o) {
  const nt = o.night || 0, r = rng(SEED58 + 14);
  for (let i = 0; i < 60; i++) { const q = r(), y = TM58 + 90 + q * q * 500, x = -1300 + r() * 3700, sz = 6 + q * 22; boulder(c, x, y, sz * 1.8, sz, mix('#8a745a', '#1c1c24', nt * 0.85), i + 9); }
  for (let i = 0; i < 70; i++) { const q = r(), y = TM58 + 70 + q * q * 520, x = -1300 + r() * 3700, s = 0.4 + q * 1.6, sw = Math.sin(T * 1.6 + x * 0.01) * 4 * s * (1 + 3 * (o.wind || 0));
    c.strokeStyle = mix('#8a7a4a', '#1a1c1e', nt * 0.85); c.lineWidth = 2 * s; c.lineCap = 'round'; for (let k = 0; k < 5; k++) { const a = -1.57 + (k - 2) * 0.3; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * 10 * s, y + Math.sin(a) * 12 * s, x + Math.cos(a) * 18 * s + sw, y + Math.sin(a) * 20 * s); c.stroke(); } }
}
// ---------- the central set
// o: z cx cy shake; sky/to/k (sky40); night; moon {x,y}; sun {x,y,a}; dig; camp; fires; wind; after; army; items(push) (world, sorted by y; people in the ditch: y ≈ 1560);
//    fg (blurred foreground on the bank); post(c); dark; tint; storm (sand veil)
function fosse58(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1250 : o.cy, nt = o.night || 0, w = o.wind || 0;
  sky40(c, o.sky || 'day', o.to || null, o.k || 0);
  cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  depth40(c, 0.05, cx, cy, () => { if (nt > 0.2) stars(c, T, 260, SEED58 + 20, [-900, -700, W + 1800, 1050], nt * (1 - 0.7 * w));
    if (o.sun && o.sun.a > 0) bigSun30(c, o.sun.x, o.sun.y, 46, o.sun.col || '#ffd8a8', o.sun.a);
    if (o.moon) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, o.moon.x, o.moon.y, 280, '#c8d8ff', 0.2 * (1 - w * 0.7)); c.restore(); moon(c, o.moon.x, o.moon.y, 32, 0.95 * (1 - w * 0.6), 0.7); }
    cloudBank(c, T * (1 + w * 14), 380, 7, mix('#fff0dc', '#2a3050', nt), 0.07 + 0.12 * w, SEED58 + 21, 8); });
  const hz = mix({ day: '#e8e2d2', gold: '#f2c8a8', dusk: '#c88a7a', night: '#1c2440', dawn: '#e8b8a8', storm: '#4a3a34' }[o.sky || 'day'] || '#e8e2d2', '#1a2036', nt * 0.5);
  depth40(c, 0.15, cx, cy, () => { ridgeW(c, 1160, 110, 0.0021, SEED58 + 22, mix('#a8706a', '#1c1e34', nt)); hazeW(c, 1200, 220, hz, 0.55); });
  depth40(c, 0.32, cx, cy, () => { ridgeW(c, 1222, 16, 0.006, SEED58 + 23, mix('#3a3036', '#0c0c14', nt)); hazeW(c, 1236, 60, hz, 0.3);
    // the plain where the confederates camp
    const g = c.createLinearGradient(0, 1236, 0, 1500); g.addColorStop(0, mix('#c8a47c', '#2a2a36', nt * 0.9)); g.addColorStop(1, mix('#a8845e', '#1e1e28', nt * 0.9)); c.fillStyle = g; c.fillRect(-2600, 1236, 6300, 900); });
  depth40(c, 0.5, cx, cy, () => { camp58(c, T, o); });
  // the world: ground beyond the ditch, the ditch, the bank, people
  { const g = c.createLinearGradient(0, GND58 - 30, 0, TF58); g.addColorStop(0, mix('#b8946c', '#22222c', nt * 0.9)); g.addColorStop(1, mix('#a8845e', '#1e1e28', nt * 0.9)); c.fillStyle = g;
    c.beginPath(); c.moveTo(-2600, GND58); for (let x = -2600; x <= 3700; x += 40) c.lineTo(x, GND58 + Math.sin(x * 0.004) * 6); c.lineTo(3700, TF58 + 60); c.lineTo(-2600, TF58 + 60); c.closePath(); c.fill();
    hazeW(c, GND58 + 16, 40, hz, 0.25); }
  trench58(c, T, o);
  const it = [], push = (y, fn) => it.push({ y, fn });
  push(TM58 + 60, cc => { bank58(cc, T, o); nearGround58(cc, T, o); });
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 9, bc => { const r = rng(SEED58 + 30); [[cx - 620 / z, cy + 1000 / z], [cx + 600 / z, cy + 1020 / z]].forEach(([bx, by], j) => {
    boulder(bc, bx, by + 40 / z, 420 / z, 160 / z, mix('#6a5640', '#121218', nt * 0.85), 80 + j);
    for (let k = 0; k < 12; k++) { const a = -1.57 + (r() - 0.5) * 1.4, l = (120 + r() * 140) / z; bc.strokeStyle = mix('#6a5a32', '#0e0e10', nt * 0.85); bc.lineWidth = 12 / z; bc.lineCap = 'round';
      bc.beginPath(); bc.moveTo(bx + (k - 6) * 16 / z, by); bc.quadraticCurveTo(bx + Math.cos(a) * l * 0.4, by + Math.sin(a) * l * 0.6, bx + Math.cos(a) * l + Math.sin(T * 1.4 + k) * (6 + 30 * w) / z, by + Math.sin(a) * l); bc.stroke(); } }); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (w > 0) { sandVeil(c, 0.16 * w, '#8a6a4a'); blowingSand58(c, T, w); windStreaks(c, T * 1.0, 0.55 * w, SEED58 + 31, 300, 1900); }
  if (nt > 0.3) { c.fillStyle = `rgba(12,18,52,${0.22 * nt})`; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  if (o.dark) { c.fillStyle = `rgba(6,6,12,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.32 + 0.22 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// sand blown from the right (east wind) to the left, in screen space
function blowingSand58(c, T, a) { if (a <= 0) return; T += 100; const r = rng(SEED58 + 32);
  for (let i = 0; i < 90; i++) { const y = 200 + r() * 1700, sp = 900 + r() * 900, l = 40 + r() * 160, x = W + 300 - ((r() * 2400 + T * sp) % 2400);
    c.strokeStyle = `rgba(214,180,140,${a * (0.12 + 0.2 * r())})`; c.lineWidth = 1 + r() * 2.5; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l * 0.5, y - 6, x + l, y + Math.sin(T * 3 + i) * 5); c.stroke(); }
  for (let i = 0; i < 6; i++) { const y = 900 + r() * 900, x = W + 500 - ((r() * 2600 + T * 700) % 2600), rr = 200 + r() * 260; const g = c.createRadialGradient(x, y, 0, x, y, rr);
    g.addColorStop(0, `rgba(170,130,90,${0.14 * a})`); g.addColorStop(1, 'rgba(170,130,90,0)'); c.fillStyle = g; c.fillRect(x - rr, y - rr, rr * 2, rr * 2); } }

// ---------- people of the central set
// diggers in the ditch (feet at 1560, below the bank): [x, palette, dir, phase]
const DIG58 = [[-260, 0, 1, 0.0], [-60, 1, -1, 1.7], [130, 2, 1, 3.1], [330, 3, -1, 0.8], [520, 4, 1, 2.4], [700, 5, -1, 4.0], [880, 6, 1, 1.2], [1080, 7, -1, 2.9], [1260, 8, 1, 0.5]];
function diggers58(push, T, o = {}) { const nt = o.night || 0, dig = o.dig === undefined ? 1 : o.dig, xa = lerp(540, -1500, dig) + 60, xb = lerp(540, 2600, dig) - 60, k = o.k === undefined ? 1 : o.k;
  DIG58.forEach(([x, p, d, ph], i) => { if (x < xa || x > xb) return; const y = 1650, h = hF58(1540);
    push(1550, cc => digger58(cc, COMP58[p], { x, y, h, dir: d, t: T + i, light: 1 - nt * 0.5, wind: 0.25 + (o.wind || 0), ink: 0.62, shadow: false }, T * 3.2 + ph, k, nt * 0.6)); }); }
// carriers walking along the bank top (just behind it, so the feet are hidden: y = TM58 + 30) with baskets, distance-driven steps, cycling off-frame
function carriers58(push, T, o = {}) { const nt = o.night || 0;
  [[0, 1, 0.0], [3, -1, 0.35], [6, 1, 0.62], [1, -1, 0.85]].forEach(([p, d, ph], i) => { const L = 2400, v = 70, q = frac52(T * v / L + ph), dist = q * L, x = d > 0 ? -700 + dist : 1780 - dist, y = TM58 + 70 + i * 6, h = hF58(y);
    push(y, cc => carrier58(cc, COMP58[p], { x, y, h, dir: d, walk: stepOf(dist, h), t: T + i, light: 1 - nt * 0.5, wind: 0.25, ink: 0.62 }, nt * 0.6)); }); }
// the believers standing on the near ground, watching the plain (o.look: lean forward; dua; armUp; cold: hunched)
const WATCH58 = [[70, 1660, 1, 0], [205, 1700, 1, 1], [880, 1670, -1, 2], [1010, 1710, -1, 3], [-90, 1730, 1, 4], [1160, 1740, -1, 5]];
function watchers58(push, T, o = {}) { const nt = o.night || 0, L = o.light === undefined ? 1 - nt * 0.5 : o.light;
  WATCH58.forEach(([x, y, d, p], i) => { if (o.only && !o.only(i)) return; const h = hF58(y) * 0.78;
    push(y, cc => fig(cc, COMP58[p], { x, y, h, dir: d, t: T + i * 1.3, light: L, wind: 0.3 + (o.wind || 0) * 1.4, ink: 0.62, pose: o.sit && i % 2 ? 'sit' : 'stand',
      dua: !!o.dua && i % 2 === 0, armUp: o.armUp && i % 2 ? o.armUp : 0, reach: o.reach ? o.reach * (i % 3 === 1 ? 1 : 0.4) : 0 })); }); }
// the confederates' horsemen arriving on the far bank and stopping before the ditch (k 0..1 = progress; stop at the lip)
const RID58 = [[-120, 1414, 0], [150, 1428, 1], [400, 1410, 2], [660, 1430, 3], [900, 1416, 0], [1140, 1426, 2], [1400, 1412, 1]];
function riders58(push, T, k, o = {}) { const nt = o.night || 0;
  RID58.forEach(([x, y, p], i) => { const prog = clamp(k * 1.25 - i * 0.03), dist = (1 - ease(prog)) * 900, rx = x + dist, moving = prog < 1 ? 1 : 0, s = hF58(y) / 300 * 1.15;
    push(y, cc => { cc.save(); if (nt > 0) cc.filter = `brightness(${1 - nt * 0.45})`; horse(cc, rx, y, s, T * (moving ? 1 : 0.15) + i, -1, ['#3a2a20', '#5a3a26', '#2a2220', '#6a4a30'][i % 4], moving * 0.8);
      fig(cc, COAL58[p], { x: rx + 6 * s, y: y - 108 * s, h: 190 * s, dir: -1, pose: 'sit', t: T + i, light: 0.85 - nt * 0.4, shadow: false, ink: 0.6, reach: moving ? 0 : 0.4 * seg(k, 0.85, 1) });
      cc.restore(); if (moving && prog > 0.05) dust31(cc, T, rx + 90 * s, y, 0.4, 0.5 * (1 - prog), SEED58 + 50 + i, mix('#d8b890', '#4a4858', nt)); }); }); }

// ---------- the rock in the ditch (close-up): hits 0..1 (the companions' blows bouncing, sparks), call (they look left), strike {k: 0..1 the pickaxe comes down from the top-left (no one is shown)},
//            crumble 0..1 (the rock turns into loose sand), blur (promise), night
function rock58(c, T, o = {}) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  const nt = o.night || 0, cr = clamp(o.crumble || 0), z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1300 : o.cy;
  c.save(); if (o.blur) c.filter = `blur(${o.blur}px)`;
  sky40(c, o.sky || 'day', o.to || null, o.k || 0);
  cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  // the far wall of the ditch fills the back of the frame (earth face, strata, pick marks); a strip of sky and the plain above it
  depth40(c, 0.3, cx, cy, () => { ridgeW(c, 520, 60, 0.003, SEED58 + 60, mix('#a8706a', '#1c1e34', nt)); hazeW(c, 560, 120, '#f0dcc0', 0.4); });
  const top = 620, bot = 1520, earth = mix('#a07a54', '#262430', nt * 0.85);
  const g = c.createLinearGradient(0, top, 0, bot); g.addColorStop(0, mix(earth, '#fff0d8', 0.2)); g.addColorStop(0.5, earth); g.addColorStop(1, mix(earth, '#1a1008', 0.5)); c.fillStyle = g;
  c.beginPath(); c.moveTo(-800, top + 20); for (let x = -800; x <= 1900; x += 30) c.lineTo(x, top + Math.sin(x * 0.01) * 10 + Math.sin(x * 0.037) * 4); c.lineTo(1900, bot + 20); c.lineTo(-800, bot + 20); c.closePath(); c.fill();
  { const r = rng(SEED58 + 61); c.strokeStyle = hexA('#3a2614', 0.25); c.lineWidth = 3; for (let k = 0; k < 9; k++) { const yy = top + 80 + k * 90; c.beginPath(); for (let x = -800; x <= 1900; x += 30) c.lineTo(x, yy + Math.sin(x * 0.012 + k) * 8); c.stroke(); }
    c.strokeStyle = hexA('#2a1a0c', 0.4); c.lineWidth = 4; for (let i = 0; i < 70; i++) { const x = -600 + r() * 2400, y = top + 40 + r() * (bot - top - 60); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 12 + r() * 12, y + 18 + r() * 10); c.stroke(); }
    c.fillStyle = hexA('#fff0d8', 0.1); c.fillRect(-800, top - 4, 2700, 10); }
  // the floor of the ditch
  const fg = c.createLinearGradient(0, bot, 0, H + 400); fg.addColorStop(0, mix('#8a6a48', '#1e1c26', nt * 0.85)); fg.addColorStop(1, mix('#5a442e', '#0e0e14', nt * 0.85)); c.fillStyle = fg; c.fillRect(-800, bot, 2700, H + 800);
  { const r = rng(SEED58 + 62); for (let i = 0; i < 50; i++) { const q = r(), y = bot + 10 + q * q * 500, x = -400 + r() * 1900, sz = 4 + q * 14; c.fillStyle = hexA(r() > 0.5 ? '#1a1008' : '#fff0d8', 0.14); c.beginPath(); c.ellipse(x, y, sz * 1.6, sz * 0.6, 0, 0, 6.283); c.fill(); } }
  // the rock (pale, hard, with veins) or the sand heap it becomes
  const RX = 560, RY = 1600;
  if (cr > 0) { // the heap of loose sand grows
    const hh = 150 * ease(cr), sg = c.createLinearGradient(0, RY - hh, 0, RY); sg.addColorStop(0, '#e6d2ae'); sg.addColorStop(1, '#b8986e'); c.fillStyle = sg;
    c.beginPath(); c.moveTo(RX - 360, RY + 6); c.quadraticCurveTo(RX - 120, RY - hh * 1.2, RX, RY - hh); c.quadraticCurveTo(RX + 140, RY - hh * 1.15, RX + 380, RY + 6); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,248,230,0.25)'; c.beginPath(); c.ellipse(RX - 60, RY - hh * 0.8, 90, 16, -0.2, 0, 6.283); c.fill(); }
  if (cr < 1) { c.save(); const sk = 1 - ease(cr), sh = (o.hitShake || 0);
    c.translate(RX + sh * Math.sin(T * 70) * 6, RY); c.scale(1, sk); c.translate(-RX, -RY); c.globalAlpha *= 1 - seg(cr, 0.6, 1);
    boulder(c, RX, RY, 700, 330, '#b4aca0', SEED58 + 63); c.fillStyle = 'rgba(70,60,52,0.18)'; [[RX - 200, RY - 120, 60], [RX + 150, RY - 60, 80], [RX + 40, RY - 230, 40]].forEach(([x, y, r]) => { c.beginPath(); c.ellipse(x, y, r, r * 0.45, 0.2, 0, 6.283); c.fill(); });
    c.strokeStyle = hexA('#fffaf0', 0.35); c.lineWidth = 5; c.beginPath(); c.moveTo(RX - 200, RY - 180); c.quadraticCurveTo(RX - 60, RY - 240, RX + 120, RY - 200); c.moveTo(RX - 80, RY - 90); c.quadraticCurveTo(RX + 40, RY - 130, RX + 220, RY - 80); c.stroke();
    // cracks spreading from the point struck
    const ck = clamp(o.crack || 0); if (ck > 0) { const r = rng(SEED58 + 64); c.strokeStyle = 'rgba(40,30,22,0.75)'; c.lineWidth = 3; c.lineCap = 'round';
      for (let b = 0; b < 9; b++) { let x = RX - 10, y = RY - 250, a = -Math.PI + b * 0.42 + 0.3; c.beginPath(); c.moveTo(x, y); const n = 2 + Math.floor(ck * 6); for (let s = 0; s < n; s++) { a += (r() - 0.5) * 0.9; x += Math.cos(a) * 46; y += Math.abs(Math.sin(a)) * 40 + 10; c.lineTo(x, y); } c.stroke(); } }
    c.restore(); }
  // the companions around the rock (they strike, then step back and look to the left)
  const call = o.call || 0, hits = o.hits || 0;
  [[150, 1700, 1, 0, 0], [960, 1720, -1, 3, 2.2], [-60, 1860, 1, 6, 1.1]].forEach(([x, y, d, p, ph], i) => { const h = 860 + (y - 1700) * 1.6, xx = x - call * d * 120;
    if (i < 2 && hits > 0 && call < 0.5) digger58(c, COMP58[p], { x: xx, y, h, dir: d, t: T + i, light: 1 - nt * 0.5, wind: 0.2, ink: 0.6 }, T * 3.4 + ph, hits, nt * 0.6);
    else fig(c, COMP58[p], { x: xx, y, h, dir: call > 0.5 ? -1 : d, t: T + i, light: 1 - nt * 0.5, wind: 0.2, ink: 0.6, reach: call > 0.5 && i === 1 ? 0.3 : 0 }); });
  // sparks bouncing off the rock at each blow
  if (hits > 0 && call < 0.5) { [0, 2.2].forEach((ph, j) => { const q = ((T * 3.4 + ph) / 6.283) % 1, hit = Math.max(0, 1 - Math.abs(q - 0.97) * 14);
    if (hit > 0) { sparks(c, T * 3, j ? RX + 170 : RX - 160, RY - 200, 14, SEED58 + 65 + j, hit * hits, 1.4); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, j ? RX + 170 : RX - 160, RY - 200, 90, '#fff2c8', 0.5 * hit * hits); c.restore(); } }); }
  // the blow: an iron pickaxe swinging down from beyond the top-left edge of the frame (the one who strikes is never shown)
  const sk = o.strike ? clamp(o.strike) : 0;
  if (sk > 0 && sk < 1 && cr < 0.15) { const gx = RX - 900, gy = RY - 1300, ix = RX - 10, iy = RY - 250, L = Math.hypot(ix - gx, iy - gy), a1 = Math.atan2(iy - gy, ix - gx);
    pick58(c, gx, gy, lerp(a1 - 1.1, a1, easeIn(sk)), L, nt * 0.4, 120); }
  if (o.impact > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, RX - 10, RY - 250, 520, '#fff6dc', 0.6 * o.impact); c.restore(); sparks(c, T * 2, RX - 10, RY - 250, 30, SEED58 + 67, o.impact, 2.2); }
  if (cr > 0 && cr < 1) { smoke(c, T + 3, RX, RY - 60, 10, SEED58 + 68, '#e8d4b0', 0.4 * Math.sin(cr * Math.PI), 2.4, 60); dustBurst(c, T, RX - 380, RX + 380, RY, Math.sin(cr * Math.PI), SEED58 + 69); }
  c.restore();
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dark) { c.fillStyle = `rgba(6,6,12,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.28, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.42)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the camp of the confederates at ground level, at night (the wind scene): tents, a fire under a cooking pot, tethered horses, men
// o: wind 0..1, z cx cy shake
function campClose58(c, T, o = {}) {
  const w = clamp(o.wind || 0), z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1300 : o.cy;
  sky40(c, 'night', 'storm', clamp(w * 1.3));
  cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  depth40(c, 0.05, cx, cy, () => { stars(c, T, 200, SEED58 + 70, [-800, -600, W + 1600, 1000], 1 - w); cloudBank(c, T * (1 + w * 18), 300, 8, '#2a2a3a', 0.12 + 0.3 * w, SEED58 + 71, 10); });
  depth40(c, 0.2, cx, cy, () => { ridgeW(c, 1180, 90, 0.0024, SEED58 + 72, '#1c1e30'); hazeW(c, 1220, 160, '#2a2c40', 0.5); camp58(c, T, { night: 1, camp: 1, fires: 1, wind: w }); });
  const gy = 1420, g = c.createLinearGradient(0, gy, 0, H + 300); g.addColorStop(0, '#3a3236'); g.addColorStop(1, '#141218'); c.fillStyle = g; c.fillRect(-2600, gy, 6300, H + 900);
  const fireK = 1 - seg(w, 0.2, 0.55), out = seg(w, 0.2, 0.55);
  // the big fire with the cooking pot (overturned by the wind)
  const FX = 600, FY = 1640;
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, FX, FY - 60, 700, '#ff8a3a', 0.4 * fireK * (0.9 + 0.1 * Math.sin(T * 9))); c.restore();
  const it = [], push = (y, fn) => it.push({ y, fn });
  // tents (lean, then torn away to the left)
  [[180, 1500, 0.95, 0, 0.2], [960, 1520, 1.1, 1, 0.45], [-200, 1560, 1.25, 2, 0.6], [1300, 1580, 1.2, 3, 0.75]].forEach(([x, y, s, k, q], i) => {
    const fly = seg(w, 0.82 + q * 0.1, 1.0 + q * 0.05), lean = Math.min(1, w * 1.8) * (0.12 + 0.1 * Math.sin(T * 8 + i)) * (1 - fly);
    if (fly >= 1) return;
    push(y, cc => { cc.save(); cc.translate(x - ease(fly) * 1900, y - Math.sin(fly * Math.PI) * 300); cc.rotate(-lean - fly * 0.9); cc.translate(-x, -y);
      bedTent(cc, x, y, s, TENTC[k], 60 + i, { lamp: 0.7 * fireK, light: 0.55 }); cc.restore(); }); });
  // tethered horses rearing in the wind
  [[1060, 1700, -1], [1250, 1760, -1]].forEach(([x, y, d], i) => push(y, cc => { cc.save(); cc.filter = 'brightness(0.62)'; cc.translate(x, y); cc.rotate(-w * 0.12 * (0.6 + 0.4 * Math.sin(T * 5 + i))); cc.translate(-x, -y);
    horse(cc, x, y, 1.05, T * (0.2 + w * 0.8) + i * 3, d, ['#3a2a20', '#5a3a26'][i], 0.3 + w * 0.6); cc.restore(); }));
  // the fire and the pot
  push(FY, cc => { const tip = ease(seg(w, 0.3, 0.6));
    if (fireK > 0) { flame30(cc, FX, FY - 10, 1.1 + 0.3 * fireK, T, fireK); if (w > 0) { cc.save(); cc.translate(FX, FY); cc.transform(1, 0, -0.8 * w, 1, 0, 0); cc.translate(-FX, -FY); flame30(cc, FX, FY - 10, 0.9, T + 1, fireK * w); cc.restore(); } }
    else { smoke(cc, T, FX, FY - 30, 8, SEED58 + 73, '#5a5254', 0.3 * (1 - seg(w, 0.9, 1)), 1.4, 40); [[-40, 0], [10, -6], [50, 2]].forEach(([dx, dy]) => { cc.fillStyle = 'rgba(255,90,30,0.35)'; cc.beginPath(); cc.ellipse(FX + dx, FY + dy, 10, 4, 0, 0, 6.283); cc.fill(); }); }
    // the stones of the hearth
    for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283; boulder(cc, FX + Math.cos(a) * 110, FY + 8 + Math.sin(a) * 26, 50, 30, '#4a4248', 300 + k); }
    cc.save(); cc.translate(FX - tip * 260, FY - 40); cc.rotate(-tip * 1.7); cc.translate(-FX, -(FY - 40)); cauldron46(cc, FX, FY - 40, 0.38, T, { night: 0.6, fire: 0, steam: tip > 0.1 ? 0 : 1 }); cc.restore();
    if (tip > 0.5) { cc.fillStyle = 'rgba(60,40,30,0.5)'; cc.beginPath(); cc.ellipse(FX - 300, FY + 20, 120 * tip, 16, 0, 0, 6.283); cc.fill(); } });
  // men leaving into the wind (bent, cloaks flying) — faceless, walking off to the left
  if (o.leave) [[820, 1800, 0], [1000, 1860, 1], [700, 1900, 2]].forEach(([x0, y, p], i) => { const d = o.leave * 520 + i * 40, x = x0 - d, h = 700 + (y - 1800) * 1.6;
    push(y, cc => { cc.save(); cc.translate(x, y); cc.rotate(-0.12); cc.translate(-x, -y); fig(cc, COAL58[p], { x, y, h, dir: -1, walk: stepOf(d, h), t: T + i, light: 0.55, wind: 1.6, ink: 0.6 }); cc.restore(); }); });
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (w > 0) { sandVeil(c, 0.2 * w, '#6a5040'); blowingSand58(c, T, w); windStreaks(c, T, 0.6 * w, SEED58 + 74, 200, 1900); }
  c.fillStyle = 'rgba(10,14,40,0.12)'; c.fillRect(0, 0, W, H);
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.28, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(6,6,10,0)'); v.addColorStop(1, 'rgba(6,6,10,0.45)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the map: Medina between the two lava fields, Uhud to the north, Sal' ; the trench drawn across the open north side (k);
//            coming: arrows of the confederates (Quraysh from the south-west, the tribes from the east); camps: their camps in the north
function map58(c, T, o = {}) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a2016'); g.addColorStop(1, '#14100c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const z = o.z || 1; c.save(); c.translate(540, 1080); c.scale(z, z); c.translate(-540, -1080);
  // parchment
  const pg = c.createRadialGradient(540, 1080, 100, 540, 1080, 900); pg.addColorStop(0, '#e8d6b0'); pg.addColorStop(1, '#b89a6a'); c.fillStyle = pg; c.beginPath(); c.roundRect(60, 420, 960, 1300, 26); c.fill();
  const r = rng(SEED58 + 80); for (let i = 0; i < 60; i++) { c.fillStyle = hexA('#6a4a24', 0.05); c.beginPath(); c.ellipse(80 + r() * 920, 440 + r() * 1260, 20 + r() * 60, 8 + r() * 20, r() * 3, 0, 6.283); c.fill(); }
  c.save(); c.beginPath(); c.roundRect(60, 420, 960, 1300, 26); c.clip();
  // lava fields (harra): black stippled areas west and east
  const lava = (pts, seed) => { c.save(); c.filter = 'blur(10px)'; c.fillStyle = 'rgba(50,38,34,0.6)'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); c.restore();
    const rr = rng(seed); c.fillStyle = 'rgba(10,8,8,0.5)'; for (let i = 0; i < 120; i++) { const x = pts[0][0] + (rr() - 0.5) * 320, y = 900 + rr() * 700; c.beginPath(); c.arc(x, y, 2 + rr() * 4, 0, 6.283); c.fill(); } };
  c.save(); c.beginPath(); c.rect(60, 420, 960, 1300); c.clip();
  lava([[150, 880], [330, 940], [360, 1200], [300, 1560], [120, 1640], [60, 1300]], SEED58 + 81);
  lava([[930, 900], [770, 960], [740, 1240], [800, 1560], [980, 1640], [1020, 1260]], SEED58 + 82);
  c.restore();
  // Uhud (north) and Sal'
  c.fillStyle = 'rgba(150,80,60,0.85)'; c.beginPath(); c.moveTo(240, 600); c.quadraticCurveTo(420, 470, 560, 560); c.quadraticCurveTo(700, 480, 840, 610); c.quadraticCurveTo(540, 650, 240, 600); c.fill();
  c.fillStyle = 'rgba(70,56,50,0.8)'; c.beginPath(); c.ellipse(480, 1060, 70, 34, 0, 0, 6.283); c.fill();
  // Medina: houses and palms
  for (let i = 0; i < 46; i++) { const x = 380 + r() * 320, y = 1130 + r() * 360; c.fillStyle = r() > 0.3 ? 'rgba(120,84,50,0.8)' : 'rgba(60,100,50,0.7)'; c.fillRect(x, y, 14, 10); }
  c.restore();
  // labels
  const lbl = (t, x, y, s = 30, col = '#3a2410', a = 1) => textGlow(c, t, x, y, `700 ${s}px Lora`, col, a * (o.a === undefined ? 1 : o.a), 'rgba(0,0,0,0)', 0);
  lbl('UHUD', 540, 640, 30); lbl('MÉDINE', 540, 1330, 40); lbl("SAL'", 480, 1020, 24); lbl('LAVE', 210, 1320, 22, '#e8d6b0'); lbl('LAVE', 880, 1320, 22, '#e8d6b0');
  // the trench line across the open north side, between the two lava fields (k = drawn fraction), glowing gold
  const tk = clamp(o.trench || 0);
  if (tk > 0) { c.save(); c.strokeStyle = '#b8860b'; c.lineWidth = 16; c.lineCap = 'round'; c.shadowColor = '#ffcc55'; c.shadowBlur = 18; c.beginPath();
    for (let i = 0; i <= 40 * tk; i++) { const q = i / 40, x = lerp(330, 760, q), y = 900 + Math.sin(q * Math.PI) * -40; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore();
    lbl('LE FOSSÉ', 545, 830, 34, '#7a4a08', clamp(tk * 2 - 1)); }
  // the confederates' arrows (coming) and camps (dots of fire north of the trench)
  const ar = clamp(o.coming || 0);
  if (ar > 0) { const arrow = (x0, y0, x1, y1, lbl2, lx, ly) => { const q = ease(ar), ex = lerp(x0, x1, q), ey = lerp(y0, y1, q);
      c.save(); c.strokeStyle = 'rgba(160,30,20,0.9)'; c.lineWidth = 12; c.setLineDash([22, 14]); c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + ex) / 2 + 60, (y0 + ey) / 2, ex, ey); c.stroke(); c.setLineDash([]);
      const an = Math.atan2(ey - y0, ex - x0); c.fillStyle = 'rgba(160,30,20,0.95)'; c.beginPath(); c.moveTo(ex + Math.cos(an) * 30, ey + Math.sin(an) * 30); c.lineTo(ex + Math.cos(an + 2.5) * 30, ey + Math.sin(an + 2.5) * 30); c.lineTo(ex + Math.cos(an - 2.5) * 30, ey + Math.sin(an - 2.5) * 30); c.closePath(); c.fill(); c.restore();
      lbl(lbl2, lx, ly, 26, '#7a1a10', clamp(ar * 2 - 0.6)); };
    arrow(150, 1690, 330, 760, 'QURAYSH', 220, 1700 - 50); arrow(1000, 1250, 760, 760, 'LES TRIBUS', 860, 1200); }
  const cm = clamp(o.camps || 0); if (cm > 0) { const rr = rng(SEED58 + 83); for (let i = 0; i < 40; i++) { const q = rr(); if (q > cm) continue; const x = 300 + rr() * 480, y = 700 + rr() * 140, f = 0.7 + 0.3 * Math.sin(T * 6 + i);
    c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, 18, '#ff7a2a', 0.6 * f); c.restore(); c.fillStyle = '#ffb050'; c.beginPath(); c.arc(x, y, 4, 0, 6.283); c.fill(); } }
  c.restore();
  const v = c.createRadialGradient(W / 2, H * 0.5, H * 0.3, W / 2, H * 0.5, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the council in Medina (day): companions seated in a half circle under palms, Salman standing, drawing a line in the sand with a stick (line k)
function council58(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1350 : o.cy;
  sky40(c, 'day', 'gold', 0.25);
  cam(c, z, cx, cy);
  depth40(c, 0.2, cx, cy, () => { ridgeW(c, 1150, 80, 0.0022, SEED58 + 90, '#a8806e'); hazeW(c, 1190, 160, '#efe0c8', 0.5); });
  depth40(c, 0.45, cx, cy, () => { for (let i = 0, r = rng(SEED58 + 91); i < 18; i++) palm33(c, -700 + i * 160 + r() * 60, 1290 + r() * 20, 0.7 + r() * 0.2, T, SEED58 + 92 + i, 0, {});
    for (let i = 0, r = rng(SEED58 + 93); i < 10; i++) house(c, -500 + i * 260 + r() * 80, 1330, 180 + r() * 80, 120 + r() * 60, mix('#c49a6a', '#a8805a', r()), {}); });
  const gy = 1380, g = c.createLinearGradient(0, gy, 0, H + 300); g.addColorStop(0, '#d0ac80'); g.addColorStop(1, '#8a6a48'); c.fillStyle = g; c.fillRect(-2600, gy, 6300, H + 900);
  { const r = rng(SEED58 + 94); for (let i = 0; i < 90; i++) { const q = r(), y = gy + 10 + q * q * 600, sz = 2 + q * 10; c.fillStyle = hexA(r() > 0.5 ? '#1a1008' : '#fff4e0', 0.16); c.beginPath(); c.ellipse(-600 + r() * 2300, y, sz * 1.6, sz * 0.5, 0, 0, 6.283); c.fill(); } }
  // the line in the sand (a groove with a lit edge)
  const lk = clamp(o.line || 0); if (lk > 0) { c.strokeStyle = 'rgba(90,60,30,0.7)'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(300, 1660); c.lineTo(lerp(300, 820, lk), 1660 + Math.sin(lk * 3) * 6); c.stroke();
    c.strokeStyle = 'rgba(255,240,210,0.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(300, 1655); c.lineTo(lerp(300, 820, lk), 1655 + Math.sin(lk * 3) * 6); c.stroke(); }
  const it = [], push = (y, fn) => it.push({ y, fn }), hC = y => 300 + (y - 1500) * 1.4;
  [[120, 1520, 1, 0], [300, 1490, 1, 1], [780, 1490, -1, 2], [960, 1520, -1, 3], [40, 1640, 1, 4], [1040, 1650, -1, 5], [180, 1800, 1, 6], [920, 1810, -1, 7]].forEach(([x, y, d, p], i) =>
    push(y, cc => fig(cc, COMP58[p], { x, y, h: hC(y), dir: d, pose: 'sit', t: T + i * 1.2, light: 1, wind: 0.2, ink: 0.62 })));
  // Salman stands in the middle, the stick tracing the line
  { const sx = lerp(330, 800, lk) - 40, sy = 1600, h = hC(sy), f = { x: sx, y: sy, h, dir: 1, t: T, light: 1, wind: 0.25, ink: 0.62, reach: 0.35 + 0.2 * (o.point || 0), walk: lk > 0 && lk < 1 ? stepOf(lk * 470, h) : null };
    push(sy, cc => { fig(cc, SAL58, f); const [hx, hy] = handOf(f); cc.strokeStyle = '#6a4424'; cc.lineWidth = 7; cc.lineCap = 'round'; cc.beginPath(); cc.moveTo(hx, hy); cc.lineTo(hx + 70, 1660); cc.stroke(); }); }
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  c.setTransform(1, 0, 0, 1, 0, 0);
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.36)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the guesses (question) and the answer counter
function guess58(c, ks, a, y = 640) { if (a <= 0) return; const L = ['1 000 ?', '3 000 ?', '5 000 ?'], X = [200, 540, 880];
  L.forEach((s, i) => { const k = clamp(ks[i]); if (k <= 0) return; textGlow(c, s, X[i], y, '700 62px Lora', '#fff6e0', a * k, '#000', 22); }); }
function vs58(c, k, a, y = 700) { if (a <= 0) return; const n = Math.round(3000 * ease(clamp(k))), ns = n >= 1000 ? Math.floor(n / 1000) + ' ' + String(n % 1000).padStart(3, '0') : String(n);
  textGlow(c, '10 000 COALISÉS', W / 2, y, '700 78px Lora', '#ffb070', a, '#000', 22);
  textGlow(c, 'face à', W / 2, y + 70, 'italic 500 40px Lora', '#fff3dc', a, '#000', 10);
  textGlow(c, '≈ ' + ns + ' CROYANTS', W / 2, y + 160, '700 78px Lora', '#f6c453', a * ramp(k, 0, 0.1), '#000', 22); }

// ---------- the hero frame (first and last image): night, the plain full of the confederates' fires beyond the ditch, the believers on the bank; wind 0..1 blows it all
function hero58(c, T, o = {}) {
  fosse58(c, T, NX58({ sky: 'night', night: 1, moon: { x: 820, y: 520 }, camp: 1, fires: 1, z: 1.0, cy: 1250, wind: 0,
    items: push => watchers58(push, T, { night: 1, wind: o.wind || 0, only: i => i < 4 }) }, o)); }
function hookTexts58(c, a, k2 = 1) { if (a <= 0) return; quote58(c, 'DIX MILLE HOMMES', 'ENCERCLAIENT MÉDINE…', a, 260, 84, 66, k2); seriesTag58(c, a); }
