// =====================================================================================================================
// ---------- episode 56: the birth of Maryam, the girl vowed to Allah (Al-Imran 33-37, 42-44) · « Histoires du Coran »
// « When the wife of 'Imran said: My Lord, I have vowed to You what is in my womb, dedicated (to Your service), so accept it from me » (35);
// « My Lord, I have delivered a female… and the male is not like the female. I have named her Maryam, and I seek refuge for her in You,
// and for her descendants, from Satan the expelled » (36); « So her Lord accepted her with a good acceptance, made her grow a good growth,
// and put her in the care of Zakariya. Every time Zakariya entered upon her in the mihrab, he found provision with her. O Maryam, from where
// is this? She said: It is from Allah; Allah provides for whom He wills without account » (37); « O Maryam, Allah has chosen you, purified
// you and chosen you above the women of the worlds » (42); « you were not with them when they cast their pens (to decide) which of them
// would take charge of Maryam » (44). Bukhari 3431 / Muslim 2366: every newborn is touched by Satan at birth, except Maryam and her son.
// Ibn Kathir / al-Tabari / al-Qurtubi: her mother hoped for a boy to serve in the Temple; she brought her to the men of prayer of the Temple
// of Jerusalem; they cast the pens with which they wrote the Torah in the river (the Jordan): the current carried them all away, except
// Zakariya's, which stood against it; Zakariya was the husband of her aunt; summer fruits in winter and winter fruits in summer.
// Maryam and Zakariya = white silhouettes under the veil of light (Maryam: white veil, no turban). Her mother and the men of the Temple are
// faceless. The baby = a swaddled bundle and a soft light. Allah, the angels and Satan are never drawn (light only, calligraphy).
// Central set revisited: the courtyard of the Temple and its great lit door (the vow fulfilled, the gathering, the pens, the return);
// second set: the mihrab (the lamp, the lattice window with the winter outside, the tray of fruit). Motif: the light around Maryam.
// Markers: the pens on the river (all carried away, one stands), the counter 0 -> 34 (her name in the Qur'an).
const SEED56 = 5600;
const NX56 = (...a) => Object.assign({}, ...a);
function seriesTagS56(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 56', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText56(c, a) { ctaText29(c, a); }
const fade56 = (t, t0, t1, d) => ramp(t, t0, 0.25) * (t1 === null ? 1 - seg(t, d - 0.4, d) : 1 - ramp(t, t1 - 0.55, 0.25));
function quote56(c, l1, l2, a, y, s1, s2, k2) { if (a <= 0) return; topShade(c, a * 1.9); quote42(c, l1, l2, a, y, s1, s2, k2); }

// ---------- characters
const MOTHER56 = { robe: '#6a2a34', wrap: '#3a2a30', skin: '#a8714f', trim: '#d0a860', band: '#d0a860', inner: '#d8c8b0', covered: true, agal: false };
const MARYAM56 = { prophet: true, veilGlow: 0.4, robe: '#efe9dc', wrap: '#f8f5ee', skin: '#c49470', trim: '#cdb47e', band: '#b89a5a', inner: '#fcfaf4' };
const ZAK56 = Object.assign({}, ZAK, { veilGlow: 0.32 });
const PRIEST56 = [
  { robe: '#3e4a5e', wrap: '#ece4d2', skin: '#a8714f', trim: '#c8b07a', band: '#2a3a5a', inner: '#e4dcc8', agal: false },
  { robe: '#5a4632', wrap: '#e8dfc8', skin: '#9a6a4c', trim: '#d0b070', band: '#3a2a1a', inner: '#ddd2bc', agal: false },
  { robe: '#2e4a44', wrap: '#f0e8d6', skin: '#b07a58', trim: '#c09a5a', band: '#1e3430', inner: '#e6dcc4', agal: false },
  { robe: '#6a5a3a', wrap: '#e4dac4', skin: '#a07050', trim: '#b8a070', band: '#4a3a24', inner: '#d8ccb0', agal: false },
  { robe: '#4a3a4e', wrap: '#ece2d0', skin: '#a8714f', trim: '#c8aa6a', band: '#2e2434', inner: '#e0d6c2', agal: false },
  { robe: '#3a3a3a', wrap: '#e8e0cc', skin: '#9a6a4c', trim: '#b89a60', band: '#222222', inner: '#dcd2bc', agal: false },
  { robe: '#5e3e2e', wrap: '#efe6d2', skin: '#b07a58', trim: '#d0aa60', band: '#3a2418', inner: '#e2d8c2', agal: false }];
// Maryam's veil: the prophet figure normally wears a turban; for her, a plain white veil falling on the shoulders
const _headCloth56 = headCloth; let NOTURBAN56 = false;
headCloth = function (ctx, hx, hy, r, wrap, light, o) { return _headCloth56(ctx, hx, hy, r, wrap, light, NOTURBAN56 ? Object.assign({}, o, { turban: false }) : o); };
function maryam56(c, o) { NOTURBAN56 = true; try { fig(c, MARYAM56, NX56({ ink: 0.6, wind: 0.3, light: 1.05 }, o)); } finally { NOTURBAN56 = false; } }
// the baby offered on the forearms of a standing figure (reach r 0..1 lifts it forward toward the Temple)
function offerBundle56(c, o, r = 0.5, k = 0.8) { const s = (o.h || 300) / 300, d = o.dir || 1;
  const hx = lerp(48, 100, r) - 18, hy = lerp(-112, -180, r) - 10; bundle(c, o.x + d * hx * s, o.y + hy * s, s * 0.8, d > 0 ? -0.15 - 0.25 * r : Math.PI + 0.15 + 0.25 * r, k); }
// the baby held in the arms of a seated mother
function lapBaby56(c, o, k = 0.7) { const s = o.h / 300, d = o.dir || 1; bundle(c, o.x + d * 34 * s, o.y - 92 * s, s * 0.75, d > 0 ? -0.3 : Math.PI + 0.3, k); }

// ---------- the central set: the courtyard of the Temple of Jerusalem (stone wall, blind arcade, the great lit door, flagstones)
// o: z cx cy, sky/to/k, night, glow (door light), windows, sun, items(push) sorted by y, light {x, a, w} | [..], dark, fg, doves
const FY56 = 1300, DX56 = 620;
const hC56 = y => Math.max(60, 260 + (y - FY56) * 0.98);       // standing figure height by depth on the flagstones
function urn56(c, x, y, s, col = '#a8643a') { c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(0, 2, 80, 12, 0, 0, 6.283); c.fill();
  const g = c.createLinearGradient(-70, 0, 70, 0); g.addColorStop(0, mix(col, '#000000', 0.45)); g.addColorStop(0.55, col); g.addColorStop(1, mix(col, '#fff0d8', 0.25));
  c.fillStyle = g; c.beginPath(); c.moveTo(-34, 0); c.quadraticCurveTo(-80, -70, -54, -150); c.quadraticCurveTo(-30, -190, -36, -210); c.lineTo(36, -210); c.quadraticCurveTo(30, -190, 54, -150); c.quadraticCurveTo(80, -70, 34, 0); c.closePath(); c.fill();
  c.fillStyle = mix(col, '#000000', 0.3); c.fillRect(-44, -222, 88, 14); c.strokeStyle = hexA('#2a1408', 0.35); c.lineWidth = 3; c.beginPath(); c.moveTo(-62, -110); c.quadraticCurveTo(0, -96, 62, -110); c.stroke();
  for (let i = 0; i < 9; i++) { const a = -2.6 + i * 0.4; c.strokeStyle = mix('#3a5a2a', '#6a8a3a', (i % 3) / 2); c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -214); c.quadraticCurveTo(Math.cos(a) * 60, -260 + Math.sin(a) * 40, Math.cos(a) * 120, -230 + Math.sin(a) * 120); c.stroke(); }
  c.restore(); }
function court56(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1250 : o.cy, nt = o.night || 0;
  sky40(c, o.sky || 'dawn', o.to || null, o.k || 0);
  cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  depth40(c, 0.05, cx, cy, () => { if (nt > 0.3) stars(c, T, 160, SEED56 + 1, [-900, -700, W + 1800, 700], nt);
    const sn = o.sun === undefined ? { x: 300, y: 330, a: 0.7 } : o.sun; if (sn && sn.a > 0) bigSun30(c, sn.x, sn.y, 40, sn.col || '#ffe0b0', sn.a);
    if (o.moon) moon(c, o.moon.x, o.moon.y, 30, 0.95, 0.7);
    cloudBank(c, T, 240, 5, mix('#ffe8d0', '#20223a', nt), 0.14, SEED56 + 2, 6); });
  depth40(c, 0.25, cx, cy, () => { ridgeW(c, 520, 70, 0.003, SEED56 + 3, mix('#8a7a96', '#141a2e', nt)); hazeW(c, 540, 120, mix('#f0c8a8', '#1c2440', nt), 0.5);
    for (let i = -8; i < 20; i++) cedar(c, -900 + i * 140 + (i % 3) * 30, 560 + (i % 2) * 10, 0.22 + (i % 3) * 0.04, mix('#3a4034', '#0a0c10', nt), T, SEED56 + 10 + i); });
  templeFacade(c, T, { fy: FY56, doorX: DX56, glow: o.glow === undefined ? 0.7 : o.glow, windows: o.windows || 0 });
  if (nt > 0) { c.fillStyle = `rgba(10,14,40,${0.35 * nt})`; c.fillRect(-1600, -400, 4400, FY56 + 400); }
  if (o.doves) [[-60, 470], [40, 466], [980, 470], [1100, 468]].forEach(([x, y], i) => perchBird(c, x, y, 1.1, T, i, Object.assign({ dir: i % 2 ? -1 : 1 }, BIRDS[0])));
  flagFloor(c, FY56, DX56, mix('#b89a72', '#2a2838', nt * 0.8), { sheen: (o.glow === undefined ? 0.7 : o.glow) * 0.18, sheenX: DX56 });
  if (nt > 0) { c.fillStyle = `rgba(10,14,40,${0.3 * nt})`; c.fillRect(-1800, FY56, 4400, 2000); }
  const it = [], push = (y, fn) => it.push({ y, fn });
  push(FY56 + 40, cc => { urn56(cc, -90, FY56 + 40, 0.8); urn56(cc, 1260, FY56 + 40, 0.8); });
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.light) (Array.isArray(o.light) ? o.light : [o.light]).forEach(l => lightFromAbove(c, T, l.x, l.a, l.w || 420));
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 10, bc => { column(bc, cx - 620 / z, FY56 + 900, 150, 1900, mix(STONE, '#2a1a10', 0.25 + 0.3 * nt)); urn56(bc, cx + 560 / z, cy + 1000 / z, 2.2 / z, mix('#8a4a2a', '#141018', nt * 0.7)); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (nt > 0.3) { c.fillStyle = `rgba(8,14,40,${0.2 * nt})`; c.fillRect(0, 0, W, H); }
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.36 + 0.2 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// the men of prayer of the Temple, gathered in the courtyard; o: point (toward the baby), turn (all face the mother), hands (raise hands, each wants her)
const MEN56 = [[180, 1420, 0, 1], [300, 1395, 1, 1], [880, 1400, 2, -1], [1000, 1425, 3, -1], [120, 1560, 4, 1], [960, 1570, 5, -1], [1080, 1520, 6, -1]];
function men56(push, T, o = {}) { const L = o.light === undefined ? 1 : o.light;
  MEN56.forEach(([x, y, f, d], i) => { if (o.only && !o.only(i)) return; const h = hC56(y);
    push(y, cc => fig(cc, PRIEST56[f], { x, y, h, dir: d, t: T + i * 1.3, light: L, wind: 0.3, ink: 0.65, reach: (o.reach || 0) * (i % 2 ? 0.9 : 0.6), armUp: (o.hands || 0) * (i % 3 === 0 ? 0.7 : 0) })); }); }
// the mother in the courtyard, offering her baby (reach 0..1)
function mother56(push, T, o = {}) { const x = o.x === undefined ? 470 : o.x, y = o.y === undefined ? 1500 : o.y, h = hC56(y), d = o.dir || 1;
  push(y, cc => { fig(cc, MOTHER56, { x, y, h, dir: d, t: T + 2, light: 1, wind: 0.35, ink: 0.65, reach: o.baby === false ? (o.reach0 || 0) : (o.reach === undefined ? 0.45 : o.reach), dua: !!o.dua, walk: o.walk === undefined ? null : o.walk });
    if (o.baby !== false) offerBundle56(cc, { x, y, h, dir: d }, o.reach === undefined ? 0.45 : o.reach, o.bk === undefined ? 0.55 : o.bk); }); }

// ---------- the mother's house: a courtyard under the sky (night of the vow, dawn of the birth)
// o: z cx cy, sky/to/k, night, moon, lamp (window + door lamp), items(push), light, dark
const HY56 = 1500;
const hH56 = y => Math.max(60, (y - 1180) * 1.25);
function home56(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1250 : o.cy, nt = o.night || 0;
  sky40(c, o.sky || 'night', o.to || null, o.k || 0);
  cam(c, z, cx, cy);
  depth40(c, 0.04, cx, cy, () => { if (nt > 0.2) stars(c, T, 220, SEED56 + 30, [-900, -700, W + 1800, 1100], nt);
    if (o.moon) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, o.moon.x, o.moon.y, 260, '#c8d8ff', 0.2); c.restore(); moon(c, o.moon.x, o.moon.y, 30, 0.95, 0.68); }
    if (o.sun) bigSun30(c, o.sun.x, o.sun.y, 40, o.sun.col || '#ffd8a8', o.sun.a);
    cloudBank(c, T, 520, 5, mix('#ffe2c8', '#1c2034', nt), 0.12, SEED56 + 31, 5); });
  depth40(c, 0.12, cx, cy, () => { ridgeW(c, 1080, 90, 0.0026, SEED56 + 32, mix('#8a7a9a', '#121628', nt)); hazeW(c, 1100, 160, mix('#f0b8a0', '#1a2038', nt), 0.5); });
  depth40(c, 0.3, cx, cy, () => { ridgeW(c, 1160, 50, 0.004, SEED56 + 33, mix('#6a6a52', '#0e1210', nt));
    const r = rng(SEED56 + 34); for (let i = 0; i < 40; i++) { const x = -1200 + r() * 3600, y = ridgeY(x, 1160, 50, 0.004, SEED56 + 33) + 10 + r() * 30; oliveTree(c, x, y, 0.1 + r() * 0.05, mix('#5a6a40', '#0a0e0a', nt), mix('#3a4628', '#050705', nt), 0); }
    hazeW(c, 1200, 70, mix('#f0b8a0', '#1a2038', nt), 0.3); });
  // the courtyard wall and the house on the right
  const wall = mix('#c9a882', '#262430', nt * 0.85);
  c.fillStyle = wall; c.fillRect(-1600, 1240, 4400, 180); c.fillStyle = mix(wall, '#fff0d8', 0.25); c.fillRect(-1600, 1232, 4400, 12);
  c.strokeStyle = hexA(mix(wall, '#1a0c06', 0.5), 0.2); c.lineWidth = 2; for (let y = 1262; y < 1420; y += 24) { c.beginPath(); c.moveTo(-1600, y); c.lineTo(2800, y); c.stroke(); }
  house(c, 930, 1440, 560, 560, mix('#c8a47c', '#2a2634', nt * 0.85), { lamp: o.lamp || 0, t: T + 100 });
  if (o.lamp) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 1053, 1100, 160, '#ffb860', 0.4 * o.lamp); c.restore(); }
  // the old olive tree of the courtyard
  tree(c, 120, 1440, 1.0, T, { col: mix('#4a3428', '#0e0a0c', nt * 0.8), leaf: 1, seed: 56, depth: 5, leafCol: mix('#6a7a4a', '#121810', nt * 0.85) });
  // beaten-earth ground
  { const g = c.createLinearGradient(0, 1420, 0, H + 300); g.addColorStop(0, mix('#b8946a', '#1c1a26', nt * 0.85)); g.addColorStop(1, mix('#5a4028', '#0a0a12', nt * 0.85)); c.fillStyle = g; c.fillRect(-1600, 1420, 4400, 1600);
    const r = rng(SEED56 + 35); for (let i = 0; i < 130; i++) { const q = r(), y = 1430 + q * q * 700, x = -900 + r() * 2900, sz = 1.5 + q * 8; c.fillStyle = hexA(r() > 0.5 ? '#000000' : '#fff0d8', 0.1); c.beginPath(); c.ellipse(x, y, sz * 1.9, sz * 0.6, 0, 0, 6.283); c.fill(); } }
  // the woven mat
  c.fillStyle = mix('#8a3a2a', '#1a1018', nt * 0.6); c.beginPath(); c.moveTo(300, 1560); c.lineTo(720, 1560); c.lineTo(800, 1700); c.lineTo(220, 1700); c.closePath(); c.fill();
  c.strokeStyle = hexA('#e0b060', 0.7 - nt * 0.3); c.lineWidth = 4; c.beginPath(); c.moveTo(318, 1572); c.lineTo(702, 1572); c.lineTo(772, 1688); c.lineTo(248, 1688); c.closePath(); c.stroke();
  const it = [], push = (y, fn) => it.push({ y, fn });
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.light) (Array.isArray(o.light) ? o.light : [o.light]).forEach(l => lightFromAbove(c, T, l.x, l.a, l.w || 420));
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 10, bc => { urn56(bc, cx - 560 / z, cy + 1000 / z, 2.0 / z, mix('#8a4a2a', '#141018', nt * 0.7)); shrub(bc, cx + 600 / z, cy + 1040 / z, 3.0 / z, mix('#5a6a34', '#0c0c10', nt * 0.8), T, SEED56 + 36); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (nt > 0.3) { c.fillStyle = `rgba(8,14,40,${0.22 * nt})`; c.fillRect(0, 0, W, H); }
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.36 + 0.2 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the pens (qalam: a cut reed, ink-dark nib)
function calame56(c, x, y, s, ang, o = {}) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, 0, 90, '#ffe2a0', 0.55 * o.glow); c.restore(); }
  const g = c.createLinearGradient(0, -6, 0, 6); g.addColorStop(0, '#f0d8a0'); g.addColorStop(0.5, '#c89a58'); g.addColorStop(1, '#7a5428'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-46, -4); c.lineTo(34, -4); c.lineTo(50, 0); c.lineTo(34, 4); c.lineTo(-46, 4); c.quadraticCurveTo(-50, 0, -46, -4); c.fill();
  c.fillStyle = '#1e140c'; c.beginPath(); c.moveTo(38, -2.5); c.lineTo(50, 0); c.lineTo(38, 2.5); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(90,60,20,0.6)'; c.lineWidth = 1.5; [-22, 4].forEach(k => { c.beginPath(); c.moveTo(k, -4); c.lineTo(k, 4); c.stroke(); });
  c.restore(); }
// the pens thrown into the river and carried by the current; k = seconds since the throw; zak = index of Zakariya's pen (stands against the current)
const PENS56 = [[300, 1300, 0.5], [420, 1250, -0.3], [560, 1330, 0.2], [700, 1270, -0.6], [820, 1320, 0.9], [240, 1370, -0.2], [640, 1390, 0.4]];
const ZPEN56 = 2;
function pens56(c, T, k, o = {}) { if (k < 0) return; const fl = o.flow === undefined ? 70 : o.flow;
  PENS56.forEach(([x, y, a], i) => { const land = clamp(k / 0.7), sx = 540 + (i - 3) * 90, sy = 1760;
    let px, py, ang, s = bS42(y) * 2.1;
    if (land < 1) { px = lerp(sx, x, land); py = lerp(sy, y, land) - Math.sin(land * Math.PI) * 260; ang = a + land * 7; s *= lerp(1.2, 1, land); }
    else { const dt = k - 0.7, zz = i === ZPEN56; px = x + (zz ? -Math.min(dt, 4) * 9 * (o.up || 0) : dt * fl * (0.8 + 0.15 * (i % 3)) * (1 - Math.exp(-dt * 1.5))); py = y + Math.sin(T * 1.6 + i) * 3; ang = a + Math.sin(T + i) * 0.08 + (zz ? 0 : dt * 0.05); }
    if (land >= 1) { c.fillStyle = 'rgba(255,248,230,0.35)'; c.beginPath(); c.ellipse(px, py + 5 * s, 52 * s, 6 * s, 0, 0, 6.283); c.fill(); }
    calame56(c, px, py, s, ang, { glow: i === ZPEN56 ? (o.zglow || 0) : 0 });
    if (i === ZPEN56 && land >= 1 && o.wake) { c.strokeStyle = `rgba(255,250,235,${0.45 * o.wake})`; c.lineWidth = 2; for (let j = 0; j < 3; j++) { const r = (60 + j * 30) * s; c.beginPath(); c.ellipse(px + 30 * s, py + 4, r, r * 0.18, 0, -1.2, 1.2); c.stroke(); } } }); }
// the bank of the Jordan: the river (nile42 set without palace nor village), the men on the near bank
function jordan56(c, T, o = {}) { const it = o.items; nile42(c, T, NX56({ sky: 'gold', sunA: 0.7, sunX: 260, sunY: 900, village: false, flow: 50, haze: '#f0d8b8' }, o, { items: it ? push => it((y, fn) => push(y, () => fn(c))) : null })); }
// the men on the bank (one row along the edge, Zakariya among them at x 540); throw 0..1 = arms up for the throw
function bankMen56(push, T, o = {}) { const L = [[150, 1, 0], [290, 1, 1], [420, 1, 2], [540, 1, 'Z'], [660, -1, 3], [790, -1, 4], [930, -1, 5]];
  L.forEach(([x, d, f], i) => { const y = nbY42(x) + 70 + (i % 2) * 22, h = bS42(y) * 255;
    push(y, cc => fig(cc, f === 'Z' ? ZAK56 : PRIEST56[f], { x, y, h, dir: d, t: T + i, light: 1, wind: 0.4, ink: 0.65, armUp: (o.throw || 0) * 0.8, reach: o.look ? 0.5 * o.look : 0 })); }); }

// ---------- the mihrab: sanctuary() of episode 11 (niche, lattice window, hanging lamps, rug, curtains)
// o: z cx cy, night, lamp, winter (window: snow), age 'girl' | 'young', pose, dua, fruit 0..1 (tray glow), zak {x, reach}, light, rays (angels: light only), dark
const MFY56 = 1380;
function mihrab56(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1250 : o.cy;
  c.fillStyle = '#120a08'; c.fillRect(0, 0, W, H);
  cam(c, z, cx, cy);
  sanctuary(c, T, { fy: MFY56, nx: 540, night: o.night || 0, lamp: o.lamp === undefined ? 1 : o.lamp, out: o.winter ? (cc, wx, wy) => winterOut(cc, wx, wy, T) : (o.night ? (cc, wx, wy) => nightOut(cc, wx, wy, T) : null) });
  const it = [], push = (y, fn) => it.push({ y, fn });
  if (o.fruit !== undefined) push(1625, cc => fruitPlatter(cc, 690, 1625, 1.1, o.fruit, T));
  if (o.maryam !== false) { const y = 1580, girl = o.age === 'girl', h = girl ? 430 : 470;
    push(y, cc => maryam56(cc, { x: o.mx || 460, y, h, dir: 1, t: T + 3, child: girl, pose: o.pose || 'kneel', dua: o.dua === undefined ? true : o.dua, veilGlow: o.vg || 0.38 })); }
  if (o.zak) push(1640, cc => fig(cc, ZAK56, { x: o.zak.x, y: 1640, h: 560, dir: -1, t: T + 6, light: 1.05, wind: 0.2, ink: 0.6, reach: o.zak.reach || 0, walk: o.zak.walk === undefined ? null : o.zak.walk }));
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.light) (Array.isArray(o.light) ? o.light : [o.light]).forEach(l => lightFromAbove(c, T, l.x, l.a, l.w || 380));
  if (o.rays) { rays(c, 540, -200, Math.PI / 2, 0.7, 2000, 14, '#fff4d8', 0.12 * o.rays, T, 57); sparkle(c, T, 520, 700, 16, 300, 58, o.rays * 0.8); }
  if (o.fg !== false) blurLayer(c, 10, bc => { column(bc, cx + 600 / z, MFY56 + 1000, 160, 2100, mix(STONE, '#2a1a10', 0.35)); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.42)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the counter: her name in the Qur'an, 0 -> 34
function count56(c, n, a, y = 300) { if (a <= 0) return; topShade(c, a * 1.6);
  const v = Math.max(0, Math.round(n)); textS(c, String(v), y, a, '700 190px Lora', 190, '#f6c453', 28); bigWord(c, 'FOIS', y + 130, a, 60);
  c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(246,196,83,0.3)'; c.lineWidth = 8; c.beginPath(); c.arc(W / 2, y + 30, 210, 0, 6.283); c.stroke();
  c.strokeStyle = '#f6c453'; c.lineCap = 'round'; c.beginPath(); c.arc(W / 2, y + 30, 210, -Math.PI / 2, -Math.PI / 2 + 6.283 * clamp(n / 34)); c.stroke(); c.restore(); }
// three guesses on the screen (5 ? 10 ? 30 ?), lit one after another
function guessRow56(c, ks, a, y = 400) { if (a <= 0) return; const L = ['5 ?', '10 ?', '30 ?'], X = [250, 540, 830];
  L.forEach((s, i) => { const k = clamp(ks[i]); if (k <= 0) return; textGlow(c, s, X[i], y, '700 104px Lora', '#fff6e0', a * k, '#000', 22); }); }

// ---------- the hero frame (first and last image): the Temple courtyard at dawn, the mother offering her baby to the lit door
function hero56(c, T, o = {}) {
  court56(c, T, NX56({ sky: 'dawn', to: 'gold', k: 0.35, glow: 1, doves: true, z: 1.0, cy: 1250,
    items: push => { men56(push, T, { light: 0.95, only: i => i < 4 }); mother56(push, T, { x: 470, y: 1560, reach: 0.75, bk: 0.75 }); },
    light: { x: 560, a: 0.18, w: 300 } }, o)); }
function hookTexts56(c, a, k2 = 1) { if (a <= 0) return; quote56(c, 'OFFERTE À ALLAH…', 'AVANT SA NAISSANCE', a, 260, 80, 76, k2); seriesTagS56(c, a); }
