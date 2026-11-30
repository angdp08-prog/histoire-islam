
// =====================================================================================================================
// ---------- episode 40: Moussa and the fire of the sacred valley (Ta-Ha 9-36, Al-Qasas 29-35, An-Naml 7-12) · « Histoires du Coran »
// Moussa is a prophet: white silhouette, face hidden by the veil of light (prophet: true). His wife and the people of Madyan are
// faceless (the old man of Madyan is never shown: some scholars identify him with Shu'ayb). Allah is never depicted: the call is
// light and calligraphy only; the « fire » is a light in a green tree that does not burn (according to the exegetes).
// Central set: the valley of Tuwa at night, at the foot of Mount Tur, revisited in almost every scene; recurring motif: the light
// in the tree (a far spark at first, then a great light); markers that move forward: the route Madyan -> Tur -> Egypt, the 10 years.
const SEED40 = 4000, HZ40 = 1236;
const hY40 = y => Math.max(24, (y - HZ40) * 0.98); // height of a standing man by depth on the valley floor
const NX40 = (...a) => Object.assign({}, ...a);
const MUSA40 = Object.assign({}, MUSA, { veilGlow: 0.34 });
const WIFE40 = Object.assign({}, MOTHER35, { robe: '#4a3446', wrap: '#2e2430', inner: '#6a5660', trim: '#b89a5a', band: '#b89a5a' });
const TREE40 = { x: 770, y: 1392 }, MOUSA40 = { x: 430, y: 1612 }, CAMP40 = { x: 330, y: 1468 };

// ---------- sky (night, with an optional move toward dawn)
const SKY40 = { night: [[0, '#03050e'], [0.28, '#0a1230'], [0.46, '#1a2648'], [0.56, '#2c3456']],
  dawn: [[0, '#1c2852'], [0.28, '#5a5a86'], [0.46, '#d0989a'], [0.56, '#f4c296']],
  day: [[0, '#4f7fb4'], [0.28, '#86aacc'], [0.46, '#cfdbe2'], [0.56, '#f2dfbe']],
  gold: [[0, '#3e5288'], [0.28, '#b8909a'], [0.46, '#f2b888'], [0.56, '#ffd49a']] };
function sky40(c, a = 'night', b = null, k = 0) { let st = SKY40[a]; if (b) st = st.map((s, i) => [s[0], mix(s[1], SKY40[b][i][1], clamp(k))]); sky0(c, st); }
// parallax inside a cam(): a layer at depth f (0 = infinitely far, 1 = the ground plane) follows the camera only partly
function depth40(c, f, cx, cy, fn) { c.save(); c.translate((cx - 540) * (1 - f), (cy - 1250) * (1 - f) * 0.6); fn(); c.restore(); }

// ---------- the light in the green tree (« a fire », Ta-Ha 10; « from the tree », Al-Qasas 30; the tree does not burn: exegetes)
function bush40(c, T, x, y, s, k, o = {}) { T += 100; const lit = clamp(k);
  if (lit > 0) { c.save(); c.globalCompositeOperation = 'lighter';
    glow(c, x, y - 230 * s, 820 * s, '#ffcf80', 0.30 * lit); glow(c, x, y - 240 * s, 380 * s, '#fff2c8', 0.42 * lit);
    c.save(); c.translate(x, y); c.scale(1, 0.22); glow(c, 0, 0, 620 * s, '#ffd890', 0.4 * lit); c.restore(); // pool of light on the ground
    c.restore(); }
  // the tree itself: green, alive (its greenness grows with the light)
  tree(c, x, y, s, T, { leaf: 1, seed: 4040, depth: 5, leafCol: mix(o.night ? '#22402c' : '#2e5a36', '#6ab85a', lit * 0.75), col: mix('#2a1e18', '#5a4028', lit * 0.5), wind: 0.5 });
  if (lit <= 0) return;
  c.save(); c.globalCompositeOperation = 'lighter';
  glow(c, x, y - 300 * s, 230 * s, '#fffbe8', 0.5 * lit); // the heart of the light, inside the crown
  // the light lives inside the crown: soft glows among the leaves (light that does not consume), breathing slowly
  const r = rng(4043); for (let j = 0; j < 16; j++) { const an = r() * 6.283, rr = Math.sqrt(r()), gx = x + Math.cos(an) * rr * 190 * s, gy = y - 330 * s + Math.sin(an) * rr * 95 * s;
    glow(c, gx, gy, (50 + r() * 50) * s, '#fff2c0', 0.22 * lit * (0.75 + 0.25 * Math.sin(T * (1.5 + r()) + j))); }
  rays(c, x, y - 320 * s, -Math.PI / 2, 2.2, 700 * s, 12, '#fff2d0', 0.05 * lit, T, 4041);
  c.restore();
  if (o.sparks !== false) sparkle(c, T, x, y - 560 * s, 9, 170 * s, 4042, 0.55 * lit);
}
// the same light, seen far away on the flank of the valley (a small spark that breathes)
function spark40(c, T, x, y, k, r = 1) { if (k <= 0) return; T += 100; const f = 0.85 + 0.15 * Math.sin(T * 3.1) * Math.sin(T * 1.7 + 1);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, 260 * r, '#ffc070', 0.32 * k * f); glow(c, x, y, 70 * r, '#fff0c0', 0.75 * k * f); glow(c, x, y, 22 * r, '#ffffff', 0.9 * k); c.restore(); }

// ---------- rocks and plants of the valley floor (all standing on the ground line y)
const BOULD40 = [[-260, 1300, 150, 60], [120, 1330, 110, 44], [1010, 1318, 160, 60], [1300, 1360, 220, 80], [-120, 1560, 260, 110], [1180, 1640, 300, 120], [620, 1290, 70, 26], [930, 1450, 120, 46]];
const TUFTS40 = (() => { const r = rng(SEED40 + 21), L = []; for (let i = 0; i < 34; i++) { const y = HZ40 + 20 + Math.pow(r(), 1.5) * 640; L.push([-500 + r() * 2100, y, r()]); } return L; })();
function rock40(c, x, y, w, h, nt, lit) { // a granite block with a lit top and the warm light of the tree on its right face
  boulder(c, x, y, w, h, mix('#6a5a5a', '#262230', nt), SEED40 + Math.round(x));
  if (lit > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x + w * 0.2, y - h * 0.6, w * 0.6, '#ffc880', 0.18 * lit); c.restore(); } }

// ---------- the valley of Tuwa (central set). o: z cx cy shake; dawn (0..1) day; fire (light in the tree 0..1); tree (bool); spark [x, y, k];
//   camp (bool | {lamp, wife: fn}); items(push) = actors sorted by depth; ground(c); post(c); dark; tint; wind
function tuwa40(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy || 1250; cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const dw = o.dawn || 0, nt = 1 - dw * 0.75, fire = o.fire || 0;
  if (o.day) sky40(c, 'day'); else sky40(c, 'night', 'dawn', dw);
  depth40(c, 0.02, cx, cy, () => { if (nt > 0.3) { stars(c, T, 280, SEED40 + 1, [-800, -400, W + 1600, HZ40 + 100], (nt - 0.25)); milkyWay(c, T, 0.7 * (nt - 0.3)); }
    if (dw > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, -100, HZ40 - 40, 900, '#ffb080', 0.3 * dw); c.restore(); } });
  depth40(c, 0.1, cx, cy, () => { ridgeW(c, HZ40 - 70, 120, 0.0025, SEED40 + 2, mix('#5a5a7a', '#141a30', nt)); hazeW(c, HZ40 - 40, 260, mix('#d8a8a0', '#1c2648', nt), 0.5); });
  depth40(c, 0.2, cx, cy, () => { turMount(c, 600, HZ40 - 36, 0.8, T, { col: mix('#7a5048', '#2e2434', nt), light: lerp(0.9, 0.25, nt), litCol: mix('#ffc8a0', '#8a98d0', nt), haze: mix('#e0a888', '#1e2848', nt), cloud: 0 });
    hazeW(c, HZ40 - 10, 220, mix('#d8a8a0', '#1c2648', nt), 0.45); });
  depth40(c, 0.45, cx, cy, () => { crags(c, HZ40 + 4, 96, SEED40 + 3, mix('#6a4a44', '#221c2e', nt), { rim: `rgba(150,170,230,${0.25 * nt})`, light: 0.3, litCol: '#8a9ad0', gullies: 26, blocks: 36 });
    hazeWide(c, HZ40 + 10, 90, mix('#d8a8a0', '#1c2648', nt), 0.35);
    for (let i = 0; i < 7; i++) acacia(c, -700 + i * 380 + (i % 2) * 90, HZ40 + 14 + (i % 3) * 4, 0.3 + (i % 3) * 0.05, mix('#4a4a32', '#161a1c', nt), T + i);
    if (o.spark) spark40(c, T, o.spark[0], o.spark[1], o.spark[2], o.spark[3] || 1); });
  // the valley floor
  sandW(c, HZ40, mix('#a8805a', '#3c323e', nt), SEED40 + 7, { pebbles: 150 });
  if (fire > 0 && o.tree !== false) { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(TREE40.x, TREE40.y); c.scale(1, 0.26); glow(c, 0, 0, 1500, '#ffb060', 0.16 * fire); c.restore(); }
  if (o.ground) o.ground(c);
  const items = [];
  BOULD40.forEach(([x, y, w, h]) => items.push({ y, fn: () => rock40(c, x, y, w * hY40(y) / 200, h * hY40(y) / 200, nt, fire * clamp(1 - Math.hypot(x - TREE40.x, y - TREE40.y) / 900)) }));
  TUFTS40.forEach(([x, y, k]) => items.push({ y, fn: () => shrub(c, x, y, hY40(y) / 300 * (0.6 + k * 0.6), mix('#7a6a3a', '#2a2a26', nt * 0.85), T, Math.round(k * 50)) }));
  if (o.tree !== false) items.push({ y: TREE40.y, fn: () => bush40(c, T, TREE40.x, TREE40.y, o.treeS || 0.7, fire, { night: nt > 0.5 }) });
  if (o.camp) items.push({ y: CAMP40.y, fn: () => camp40(c, T, NX40({ night: nt }, typeof o.camp === 'object' ? o.camp : {})) });
  if (o.items) o.items((y, fn) => items.push({ y, fn }));
  items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
  if (o.wind) blowingSand(c, T, HZ40 + 120, 0.18 * o.wind, SEED40 + 8);
  // cool night air over everything, the warm light of the tree on top
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = `rgba(10,16,40,${0.22 * nt})`; c.fillRect(0, 0, W, H); c.restore();
  if (fire > 0 && o.tree !== false) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, TREE40.x, TREE40.y - 200, 1100, '#ffc078', 0.12 * fire); c.restore(); }
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dark) { c.fillStyle = `rgba(4,6,14,${o.dark})`; c.fillRect(0, 0, W, H); }
  if (o.vignette !== false) { const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.25, W / 2, H * 0.55, H * 0.78); v.addColorStop(0, 'rgba(2,4,12,0)'); v.addColorStop(1, `rgba(2,4,12,${0.55 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
}
// the family's halt in the dark: goat-hair tent, the donkey lying down, a few sheep, a ring of cold stones (no fire), the wife
function camp40(c, T, o = {}) { const { x, y } = CAMP40, s = hY40(y) / 300, nt = o.night === undefined ? 1 : o.night;
  bedTent(c, x - 40 * s, y - 6 * s, s * 0.95, mix('#5a4434', '#241c1c', nt * 0.7), 41, { lamp: o.lamp || 0, light: 1 - nt * 0.6 });
  [[-150, 30, 1], [-90, 46, -1], [150, 36, 1]].forEach(([dx, dy, d], i) => sheep(c, x + dx * s, y + dy * s, s * 0.55, T + i, d, { col: mix('#e8e0d0', '#5a5866', nt * 0.7) }));
  donkey(c, x + 200 * s, y + 24 * s, s * 0.9, T, { dir: -1, head: 0.5, col: mix(DONK, '#3a3640', nt * 0.6), blanket: mix('#8a2a22', '#3a1a1c', nt * 0.6), halter: '#3a2414' });
  const rx = x + 60 * s, ry = y + 70 * s; c.fillStyle = mix('#6a6060', '#2a2830', nt * 0.7); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; c.beginPath(); c.ellipse(rx + Math.cos(a) * 34 * s, ry + Math.sin(a) * 9 * s, 9 * s, 6 * s, 0, 0, 6.283); c.fill(); }
  c.fillStyle = 'rgba(20,16,18,0.6)'; c.beginPath(); c.ellipse(rx, ry, 22 * s, 5 * s, 0, 0, 6.283); c.fill(); // cold ashes
  if (o.wife !== false) { const wy = y + 64 * s, wx = x + (o.wifeX || -10) * s; if (typeof o.wife === 'function') o.wife(wx, wy); else fig(c, WIFE40, { x: wx, y: wy, h: hY40(wy) * 0.92, dir: o.wifeDir || 1, t: T + 3, light: 1 - nt * 0.5, wind: 0.3, ink: 0.7, reach: o.wifeReach || 0 }); }
}

// ---------- the road (night or day): the family walking to the left, the ground scrolls under them (driven by the distance)
// o: sky ('night' | 'day' | 'gold'), wind, people: [ ['M'|'W'|'D', dx] ], spark [x, y, k], stop (people stand), look
function trek40(c, T, dist, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1250);
  const night = o.sky === 'night' || !o.sky, nt = night ? 1 : 0, fy = 1330, dir = o.dir || -1, px = dist * dir;
  if (night) sky40(c, 'night'); else sky40(c, o.sky === 'gold' ? 'gold' : 'day');
  if (night) { stars(c, T, 240, SEED40 + 31, [-500, -300, W + 1000, fy], 0.8); milkyWay(c, T, 0.5); }
  else { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 860, 620, 520, '#fff0c8', 0.35); c.restore(); sun(c, 860, 620, 44, '#fff0c0', 0.9); }
  par(c, 0.04, px, 0, () => { ridgeW(c, fy - 150, 130, 0.0022, SEED40 + 32, night ? '#141a32' : '#b8a0a0'); hazeW(c, fy - 120, 240, night ? '#1e2848' : '#f4dcc0', 0.5);
    if (o.mount) turMount(c, 300, fy - 90, 0.62, T, { col: night ? '#2c2232' : '#8a5a4a', light: night ? 0.25 : 0.9, litCol: night ? '#8a98d0' : '#ffc8a0', haze: night ? '#1e2848' : '#f0c8a0', cloud: 0 });
    if (o.spark) spark40(c, T, o.spark[0], o.spark[1], o.spark[2], o.spark[3] || 1); });
  par(c, 0.25, px, 0, () => { crags(c, fy - 40, 110, SEED40 + 33, night ? '#221c2e' : '#9a6a52', { rim: night ? 'rgba(150,170,230,0.22)' : 'rgba(255,220,180,0.4)', light: night ? 0.3 : 1, litCol: night ? '#8a9ad0' : '#ffd8b0', gullies: 26, blocks: 36, x0: -2600, x1: W + 3600 });
    hazeWide(c, fy - 20, 100, night ? '#1c2648' : '#f4dcc0', 0.35); });
  par(c, 1, px, 0, () => { sandW(c, fy, night ? '#3c323e' : '#c8a070', SEED40 + 34, { pebbles: 220, tufts: 14 });
    const r = rng(SEED40 + 35); for (let i = 0; i < 14; i++) { const bx = -2400 + i * 340 + r() * 120, by = fy + 30 + r() * 80; boulder(c, bx, by, 50 + r() * 60, 22 + r() * 24, night ? '#2a2632' : '#9a7a5a', SEED40 + 36 + i); } });
  // the walkers (on the ground at fixed screen positions; feet planted by stepOf / donkeyStep)
  const ppl = o.people || [['M', 0], ['D', 190], ['W', 330]];
  ppl.forEach(([k, dx], i) => { const x = (o.x0 || 380) - dir * dx - (dir > 0 ? 0 : 0), y = fy + 250 + (i % 2) * 18, h = 330 - (i % 2) * 6, st = o.stop ? null : stepOf(dist, h) + i * 0.31;
    if (k === 'M') fig(c, MUSA40, { x, y, h, dir, t: T, light: night ? 0.65 : 1, wind: 0.4 + (o.wind || 0) * 0.4, ink: 0.7, staff: true, walk: st, turn: o.look || 0 });
    else if (k === 'W') fig(c, WIFE40, { x, y, h: h * 0.93, dir, t: T + 2, light: night ? 0.6 : 1, wind: 0.5 + (o.wind || 0) * 0.4, ink: 0.7, walk: st, dua: o.wrap ? true : false });
    else if (k === 'D') donkey(c, x, y - 4, h / 300 * 0.95, T, { dir, walk: o.stop ? undefined : donkeyStep(dist, h / 300 * 0.95), blanket: night ? '#5a2220' : '#8a2a22', halter: '#5a3a22', col: night ? mix(DONK, '#3a3640', 0.5) : DONK }); });
  if (o.wind) blowingSand(c, T, fy + 60, 0.35 * o.wind, SEED40 + 37);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (night) { c.fillStyle = 'rgba(10,16,40,0.2)'; c.fillRect(0, 0, W, H); const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.25, W / 2, H * 0.55, H * 0.78); v.addColorStop(0, 'rgba(2,4,12,0)'); v.addColorStop(1, 'rgba(2,4,12,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
}

// ---------- Madyan: the town, the well, the flock (day); o: z cx cy, dusk, flock, wife (bool), moussa {x, y, reach, staff}
function madyan40(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1250);
  madyan(c, T, { fy: 1250, sunX: 860, sunY: 520, dusk: o.dusk || 0, lamp: o.lamp || 0 });
  const items = [];
  items.push({ y: 1480, fn: () => well(c, 660, 1480, 0.9, T) });
  const sh = [[180, 1560, 1], [300, 1600, -1], [420, 1540, 1], [860, 1600, -1], [980, 1560, 1], [760, 1660, 1], [120, 1680, -1], [520, 1700, 1]];
  if (o.flock !== false) sh.forEach(([x, y, d], i) => items.push({ y, fn: () => sheep(c, x, y, hY40(y) / 300 * 0.7, T + i, d, { graze: true }) }));
  if (o.wife) items.push({ y: 1500, fn: () => fig(c, WIFE40, { x: 800, y: 1500, h: 250, dir: -1, t: T + 2, light: 1, wind: 0.3, ink: 0.7, reach: o.wifeReach || 0 }) });
  const m = NX40({ x: 330, y: 1640 }, o.moussa || {}); items.push({ y: m.y, fn: () => fig(c, MUSA40, { x: m.x, y: m.y, h: hY40(m.y) * 0.95, dir: m.dir || 1, t: T, light: 1, wind: 0.3, ink: 0.7, staff: m.staff !== false, reach: m.reach || 0, walk: m.walk }) });
  items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dusk) { c.fillStyle = `rgba(40,20,40,${0.18 * o.dusk})`; c.fillRect(0, 0, W, H); }
}
// the memory of the staff: Moussa beats down leaves from a tree for his sheep (Ta-Ha 18), warm daylight
function leaves40(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1250);
  madyan(c, T, { fy: 1250, sunX: 900, sunY: 480 });
  tree(c, 700, 1560, 1.05, T, { leaf: 1, seed: 4060, depth: 5, leafCol: '#5a8a3a', col: '#4a3428', wind: 1 + (o.hit || 0) * 4 });
  const m = { x: 400, y: 1700, h: 430, dir: 1, t: T, light: 1, wind: 0.3, ink: 0.7, armUp: o.arm || 0 };
  [[560, 1690, 1], [820, 1720, -1], [940, 1660, -1], [640, 1760, 1]].forEach(([x, y, d], i) => sheep(c, x, y, 0.85, T + i, d, { graze: true }));
  fig(c, MUSA40, m); const [hx, hy] = handOf(m), a = -1.25 + 0.5 * (o.arm || 0), L = 330;
  c.strokeStyle = '#4a2e18'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(hx - Math.cos(a) * 60, hy - Math.sin(a) * 60); c.lineTo(hx + Math.cos(a) * L, hy + Math.sin(a) * L); c.stroke();
  c.strokeStyle = '#8a5a34'; c.lineWidth = 5; c.stroke();
  fallingLeaves(c, T, o.leaves || 0, 720, 1000, 26, SEED40 + 61);
  c.setTransform(1, 0, 0, 1, 0, 0); visionFx34(c, 0.35);
}

// ---------- close-up: the white hem, the feet, the sandals that come off (Ta-Ha 12). off 0..1; lit = the light of the valley
function sandal40(c, x, y, s, rot = 0, a = 1, open = 0) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.scale(s, s);
  const w = lerp(20, 58, open), hw = u => w * (u < 0.3 ? lerp(0.62, 0.5, u / 0.3) : u < 0.72 ? lerp(0.5, 1, (u - 0.3) / 0.42) : Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.72) / 0.29, 2)))); // heel, arch, ball, round toe
  const outline = (dy = 0) => { c.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30; c.lineTo(lerp(-125, 130, u), dy - hw(u)); } for (let i = 30; i >= 0; i--) { const u = i / 30; c.lineTo(lerp(-125, 130, u), dy + hw(u)); } c.closePath(); };
  c.fillStyle = 'rgba(10,6,4,0.35)'; c.save(); c.translate(8, 12); c.scale(1.05, 1.1); outline(); c.restore(); c.fill();
  c.fillStyle = '#2e1c10'; outline(lerp(10, 7, open)); c.fill(); // the thick sole edge
  const g = c.createLinearGradient(0, -w, 0, w); g.addColorStop(0, '#a87444'); g.addColorStop(1, '#5a3820'); c.fillStyle = g; outline(); c.fill(); // the worn top of the sole
  c.fillStyle = 'rgba(30,16,8,0.25)'; c.beginPath(); c.ellipse(-80, 0, 24, w * 0.4, 0, 0, 6.283); c.ellipse(70, 0, 34, w * 0.6, 0, 0, 6.283); c.fill(); // where the heel and the ball pressed
  c.strokeStyle = '#4a2c16'; c.lineCap = 'round';
  if (open > 0.3) { c.lineWidth = 12; c.beginPath(); c.moveTo(-20, -w * 0.62); c.bezierCurveTo(10, -w * 0.9, 40, w * 0.9, 50, w * 0.86); c.moveTo(-20, w * 0.62); c.bezierCurveTo(10, w * 0.4, 30, -w * 0.4, 50, -w * 0.86); c.stroke(); // crossed straps
    c.lineWidth = 7; c.beginPath(); c.moveTo(96, -w * 0.2); c.quadraticCurveTo(112, 0, 96, w * 0.2); c.stroke(); // toe loop
    c.strokeStyle = 'rgba(240,200,150,0.35)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-20, -w * 0.66); c.bezierCurveTo(10, -w * 0.94, 40, w * 0.86, 50, w * 0.82); c.stroke(); }
  else { c.lineWidth = 9; c.beginPath(); c.moveTo(-60, -w * 0.4); c.quadraticCurveTo(-30, -w * 2.2, 0, -w * 0.5); c.moveTo(40, -w * 0.6); c.quadraticCurveTo(60, -w * 2.0, 86, -w * 0.5); c.stroke(); }
  c.restore(); }
function foot40(c, x, y, s, lift, skin) { c.save(); c.translate(x, y - lift); c.scale(s, s);
  const g = c.createLinearGradient(-40, 0, 140, 0); g.addColorStop(0, mix(skin, '#000000', 0.35)); g.addColorStop(0.45, skin); g.addColorStop(1, mix(skin, '#fff0d8', 0.15));
  c.fillStyle = g; c.beginPath(); c.moveTo(-22, -170); c.bezierCurveTo(-26, -120, -30, -80, -40, -50); // back of the ankle down to the heel
  c.bezierCurveTo(-50, -22, -40, -4, -18, -4); c.lineTo(104, -6); c.bezierCurveTo(140, -6, 150, -22, 136, -34); // sole, toes
  c.bezierCurveTo(110, -46, 70, -52, 40, -70); c.bezierCurveTo(22, -84, 20, -120, 22, -170); c.closePath(); c.fill(); // instep, front of the ankle
  c.fillStyle = mix(skin, '#000000', 0.3); c.beginPath(); c.ellipse(-12, -62, 7, 9, 0, 0, 6.283); c.fill(); // ankle bone shadow
  c.fillStyle = mix(skin, '#fff0d8', 0.12); for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(124 - k * 15, -18 + k * 2, 9 - k, 7 - k * 0.6, 0.2, 0, 6.283); c.fill(); } // toes
  c.strokeStyle = 'rgba(60,30,20,0.35)'; c.lineWidth = 2; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(117 - k * 15, -26 + k * 2); c.lineTo(117 - k * 15, -12 + k * 2); c.stroke(); }
  c.restore(); }
function feet40(c, T, o = {}) { T += 100; const off = clamp(o.off || 0), lit = o.lit === undefined ? 1 : o.lit, skin = '#c49470';
  const z = o.z || 1; c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -(o.cy || 960));
  // sand in the light of the valley (warm from the right)
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a2e34'); g.addColorStop(0.5, '#5a4436'); g.addColorStop(1, '#2a2026'); c.fillStyle = g; c.fillRect(-400, -400, W + 800, H + 800);
  const r = rng(SEED40 + 71); for (let i = 0; i < 260; i++) { const x = -300 + r() * (W + 600), y = -200 + r() * (H + 400), sz = 2 + r() * 9; c.fillStyle = hexA(r() > 0.6 ? '#1a1214' : '#c8a880', 0.35); c.beginPath(); c.ellipse(x, y, sz, sz * 0.5, 0, 0, 6.283); c.fill(); }
  c.strokeStyle = 'rgba(255,220,170,0.08)'; c.lineWidth = 3; for (let i = 0; i < 14; i++) { const yy = 200 + i * 130; c.beginPath(); for (let x = -300; x <= W + 300; x += 30) { const v = yy + Math.sin(x * 0.008 + i * 2) * 10; x === -300 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); }
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 1050, 700, 1100, '#ffc880', 0.28 * lit); glow(c, 900, 900, 500, '#fff0c8', 0.12 * lit); c.restore();
  // the two sandals: under the feet, then slipped off and set side by side to the left
  const fx = [300, 600], fy = [1330, 1250], sp = ease(seg(off, 0.1, 0.9)), FS = 1.75;
  [1, 0].forEach(i => { const lift = Math.sin(Math.PI * seg(off, 0.05 + i * 0.25, 0.55 + i * 0.25)) * 70;
    const sx = lerp(fx[i] + 50 * FS, 330 + i * 330, sp), sy = lerp(fy[i] + 2, 1620 + i * 40, sp);
    sandal40(c, sx, sy, lerp(FS, 1.35, sp), lerp(0, -0.12, sp), 1, sp);
    c.save();
    foot40(c, fx[i], fy[i], FS, lift, i === 0 ? mix(skin, '#000000', 0.12) : skin);
    if (off < 0.5) { c.strokeStyle = '#5a3820'; c.lineWidth = 11; c.lineCap = 'round'; c.globalAlpha *= 1 - seg(off, 0.1 + i * 0.2, 0.3 + i * 0.2); c.beginPath(); const lx = fx[i], ly = fy[i] - lift, k = FS; c.lineWidth = 11 * k; c.moveTo(lx - 36 * k, ly - 64 * k); c.lineTo(lx + 60 * k, ly - 28 * k); c.moveTo(lx + 70 * k, ly - 50 * k); c.lineTo(lx + 86 * k, ly - 20 * k); c.stroke(); }
    c.restore(); });
  // the white hem of the robe falling over the ankles
  const hg = c.createLinearGradient(160, 0, 1000, 0); hg.addColorStop(0, '#4a4650'); hg.addColorStop(0.5, '#8a8484'); hg.addColorStop(1, '#e8dcc4');
  const sw = Math.sin(T * 2.6) * 8, hem = []; for (let i = 0; i <= 14; i++) { const q = i / 14; hem.push([lerp(1000, 120, q) + (i % 2 ? 0 : sw), 1000 + Math.sin(q * Math.PI * 3 + T * 2) * 12 + (i % 2) * 18 - q * 50]); }
  c.fillStyle = hg; c.beginPath(); c.moveTo(220, -400); c.lineTo(900, -400); c.quadraticCurveTo(960, 500, 1000 + sw, 1000); hem.forEach(p => c.lineTo(p[0], p[1])); c.quadraticCurveTo(140, 500, 220, -400); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(20,16,24,0.22)'; c.lineWidth = 8; c.beginPath(); [260, 400, 540, 690, 840].forEach((fx2, k) => { c.moveTo(fx2 * 0.9 + 60, -300); c.quadraticCurveTo(fx2 + Math.sin(T + k) * 6, 400, fx2 * 1.06 - 20 + sw * 0.5, 990); }); c.stroke();
  c.strokeStyle = 'rgba(255,236,200,0.5)'; c.lineWidth = 4; c.beginPath(); hem.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 980, 800, 420, '#ffd8a0', 0.16 * lit); c.restore();
  c.restore(); c.setTransform(1, 0, 0, 1, 0, 0);
  const v = c.createRadialGradient(W / 2, H * 0.6, H * 0.25, W / 2, H * 0.6, H * 0.75); v.addColorStop(0, 'rgba(2,4,12,0)'); v.addColorStop(1, 'rgba(2,4,12,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- Moussa in the valley (depth-sorted item). o: x y dir staff reach armUp dua pose walk back light hk
function moussa40(c, T, o = {}) { const x = (o.x === undefined ? MOUSA40.x : o.x) - (o.back || 0) * 60, y = o.y === undefined ? MOUSA40.y : o.y, h = hY40(y) * (o.hk || 1);
  const lt = o.light === undefined ? 0.75 : o.light;
  fig(c, MUSA40, { x, y, h, dir: o.dir || 1, t: T, light: lt, wind: o.wind === undefined ? 0.35 : o.wind, ink: 0.7, staff: o.staff, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua, pose: o.pose || 'stand', walk: o.walk });
  if (o.rim) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x + 30 * h / 300, y - 170 * h / 300, 130 * h / 300, '#ffd8a0', 0.22 * o.rim); c.restore(); }
  return { x, y, h }; }
// walking path toward the tree: from (x0, y0) to (x1, y1); returns position + walk phase for a walked distance d
function pathAt40(x0, y0, x1, y1, d) { const L = Math.hypot(x1 - x0, y1 - y0), k = clamp(d / L); return { x: lerp(x0, x1, k), y: lerp(y0, y1, k) }; }

// ---------- markers
// the route (Madyan -> Mount Tur -> Egypt): a dashed line with a dot that advances; p 0 = Madyan, 0.5 = Tur, 1 = Egypt
function route40(c, p, a, y = 660) { if (a <= 0) return; const x0 = 900, x1 = 180;
  c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(10,6,4,0.55)'; c.lineWidth = 7; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke();
  c.strokeStyle = 'rgba(255,240,210,0.65)'; c.lineWidth = 3; c.setLineDash([12, 10]); c.stroke(); c.setLineDash([]);
  [[x0, 'MADYAN'], [(x0 + x1) / 2, 'MONT TOUR'], [x1, 'ÉGYPTE']].forEach(([x, t], i) => { c.fillStyle = i === 1 ? '#f6c453' : '#fbe7c6'; c.beginPath(); c.arc(x, y, i === 1 ? 10 : 8, 0, 6.283); c.fill();
    textGlow(c, t, x, y + 42, '600 26px Lora', i === 1 ? '#f6c453' : '#fbe7c6', 0.95, '#000', 10); });
  const px = lerp(x0, x1, clamp(p)); c.globalCompositeOperation = 'lighter'; glow(c, px, y, 50, '#ffd890', 0.7); c.globalCompositeOperation = 'source-over';
  c.fillStyle = '#fff4d8'; c.beginPath(); c.arc(px, y, 13, 0, 6.283); c.fill(); c.restore(); }
// the years counter (0 -> 10, a tick at 8: « eight years, and if you complete ten… », Al-Qasas 27)
function yearCount40(c, n, a, y = 300) { if (a <= 0) return; topShade(c, a * 1.4);
  const v = Math.max(1, Math.round(n)); textS(c, String(v), y, a, '700 190px Lora', 190, '#f6c453', 28); bigWord(c, 'ANS', y + 130, a, 64);
  c.save(); c.globalAlpha = a; c.lineCap = 'round';
  for (let k = 0; k < 10; k++) { const a0 = -Math.PI / 2 + k * 6.283 / 10 + 0.05, a1 = a0 + 6.283 / 10 - 0.1, f = clamp(n - k);
    c.strokeStyle = 'rgba(246,196,83,0.3)'; c.lineWidth = 10; c.beginPath(); c.arc(W / 2, y + 30, 210, a0, a1); c.stroke();
    if (f > 0) { c.strokeStyle = k >= 8 ? '#ffe9a8' : '#f6c453'; c.beginPath(); c.arc(W / 2, y + 30, 210, a0, a0 + (a1 - a0) * f); c.stroke(); } }
  const a8 = -Math.PI / 2 + 8 * 6.283 / 10; textGlow(c, '8', W / 2 + Math.cos(a8) * 262, y + 30 + Math.sin(a8) * 262 + 12, '600 34px Lora', '#fbe7c6', 0.9, '#000', 10);
  c.restore(); }

// ---------- the hero frame (first and last image): Moussa before the tree of light in the valley of Tuwa, under the stars
const HERO40 = { z: 1.12, cx: 610, cy: 1400, fire: 1 };
function heroItems40(c, T, o = {}) { return push => push(MOUSA40.y, () => moussa40(c, T, { staff: true, rim: 1, light: 0.8, reach: o.reach || 0 })); }
function hero40(c, T, o = {}) { tuwa40(c, T, NX40(HERO40, { items: heroItems40(c, T, o) }, o)); }
function seriesTag40(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 40', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText40(c, a) { ctaText29(c, a); }
function hookTexts40(c, a) { if (a <= 0) return; quote2(c, 'IL CHERCHAIT', 'UN PEU DE FEU…', a, 260, 80, 92); seriesTag40(c, a); }
