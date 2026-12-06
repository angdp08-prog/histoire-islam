// =====================================================================================================================
// ---------- episode 55: the gates of the Holy Land, forty years in the wilderness (Al-Ma'ida 20-26) · « Histoires du Coran »
// « O my people, enter the Holy Land which Allah has prescribed for you, and do not turn back » (21); « O Moussa, there is a people of
// giants in it; we will never enter it until they leave it » (22); « two men among those who feared, whom Allah had favoured, said: enter
// upon them through the gate; once you enter it, you will be victorious. And upon Allah rely, if you are believers » (23); « O Moussa, we
// will never enter it as long as they are in it: so go, you and your Lord, and fight; we are sitting right here » (24); « My Lord, I have no
// power except over myself and my brother: so separate us from this defiantly disobedient people » (25); « it is forbidden to them for
// forty years; they will wander in the land » (26). Bukhari 1339 / Muslim 2372: Moussa asked Allah to bring him near the Holy Land, a
// stone's throw away (his grave by the road, near the red sand dune). Bukhari 3124 / Muslim 1747 (a prophet for whom the sun was held back,
// identified by the exegetes as Yusha'). Ibn Kathir / al-Tabari / al-Qurtubi: twelve scouts; the two men = Yusha' ibn Nun and Kalib ibn
// Yufanna; in the wilderness (at-Tih) they walked all day and found themselves in the evening where they had started; Moussa and Harun died
// during these years; Yusha' led the new generation into the land.
// Moussa, Harun and Yusha' = white silhouettes under the veil of light (Yusha': a prophet for many scholars, as in episode 27). Kalib, the
// scouts, the giants (helmeted, faces in shadow) and the Children of Israel are faceless. Allah is never depicted (light, calligraphy).
// No violence: there is no battle; the gate opens on light.
// Central set revisited: the camp on the edge of the desert plateau, overlooking the green land and the walled city with its gate
// (dusk -> fear -> sitting -> night -> years -> the gate opens). Motifs: the gate (its light), the two who stand among the seated, the
// ring of footprints around the same rock. Marker: the years counter 0 -> 40.
const SEED55 = 5500;
const NX55 = (...a) => Object.assign({}, ...a);
function seriesTagS55(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 55', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText55(c, a) { ctaText29(c, a); }
const fade55 = (t, t0, t1, d) => ramp(t, t0, 0.25) * (t1 === null ? 1 - seg(t, d - 0.4, d) : 1 - ramp(t, t1 - 0.55, 0.25));
function quote55(c, l1, l2, a, y, s1, s2, k2) { if (a <= 0) return; topShade(c, a * 1.9); quote42(c, l1, l2, a, y, s1, s2, k2); }
const MUSA55 = Object.assign({}, MUSA, { veilGlow: 0.3 });
const HARUN55 = Object.assign({}, HARUN39, { veilGlow: 0.26 });
const YUSHA55 = Object.assign({}, YUSHA, { veilGlow: 0.28 });
const KALIB55 = { robe: '#2e5a4a', wrap: '#e8dfc8', skin: '#a8714f', trim: '#d0b070', band: '#d0b070', inner: '#e6dcc4' };
const ISR55 = ISR47;
const GIANT55 = { light: 0.75 };

// ---------- the central set: the camp on the edge of the desert plateau, the green land below, the walled city on its hill
const HZ55 = 1150, PLT55 = 1430;
const hS55 = y => Math.max(40, (y - 1370) * 1.15);       // standing figure height by depth on the plateau
const CITYX55 = 720;
const cityY55 = () => ridgeY(CITYX55, HZ55 + 10, 46, 0.003, SEED55 + 3) + 18;
function holy55(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1250 : o.cy, nt = o.night || 0;
  sky40(c, o.sky || 'gold', o.to || null, o.k || 0);
  cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const hz = mix(o.haze || '#f4c8a0', '#1c2440', nt);
  depth40(c, 0.04, cx, cy, () => {
    if (nt > 0.3) stars(c, T, 180, SEED55 + 1, [-900, -700, W + 1800, HZ55 + 200], nt);
    if (o.moon) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, o.moon.x, o.moon.y, 300, '#c8d8ff', 0.22); c.restore(); moon(c, o.moon.x, o.moon.y, o.moon.r || 32, 0.95, 0.7); }
    const sn = o.sun === undefined ? { x: 300, y: HZ55 - 150, a: 0.85 } : o.sun;
    if (sn && sn.a > 0) bigSun30(c, sn.x, sn.y, sn.r || 46, sn.col || '#ffd8a0', sn.a);
    cloudBank(c, T, HZ55 - 520, 5, mix('#ffe2c4', '#20223a', nt), 0.12, SEED55 + 2, 6); });
  depth40(c, 0.1, cx, cy, () => { // far ranges beyond the land
    ridgeW(c, HZ55 - 70, 110, 0.0022, SEED55 + 4, mix('#8f86a6', '#141a2e', nt)); hazeW(c, HZ55 - 40, 200, hz, 0.6); });
  depth40(c, 0.2, cx, cy, () => { // the green hills of the land, the walled city and its gate
    ridgeW(c, HZ55 + 10, 46, 0.003, SEED55 + 3, mix('#71805a', '#121a16', nt));
    const r = rng(SEED55 + 5); for (let i = 0; i < 70; i++) { const x = -1300 + r() * 3700; if (Math.abs(x - CITYX55) < 260) continue; const y = ridgeY(x, HZ55 + 10, 46, 0.003, SEED55 + 3) + 14 + r() * 60;
      oliveTree(c, x, y, 0.12 + r() * 0.05, mix('#5a6a40', '#0c120c', nt), mix('#3a4628', '#060806', nt), 0); }
    const cyy = cityY55(); sodomCity(c, T, CITYX55, cyy, 0.3, { night: nt, lamp: o.lamp || 0, gateLit: o.gate || 0, seed: SEED55 + 6 });
    if (o.gate > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, CITYX55, cyy - 26, 70 + 60 * o.gate, '#ffd890', 0.55 * o.gate * (0.9 + 0.1 * Math.sin(T * 2))); c.restore(); }
    hazeW(c, HZ55 + 40, 110, hz, 0.35); });
  depth40(c, 0.38, cx, cy, () => blurLayer(c, o.valleyBlur || 0, c => { // the valley: fields, olive groves (blurred in the close-ups on the city)
    ridgeW(c, HZ55 + 120, 26, 0.0042, SEED55 + 7, mix('#7a8a56', '#10160e', nt));
    c.fillStyle = hexA(mix('#9aa66a', '#141a12', nt), 0.5); for (let j = 0; j < 7; j++) { const y = HZ55 + 150 + j * 22; c.fillRect(-1600, y, 4400, 6 + j); }
    const r = rng(SEED55 + 8); for (let i = 0; i < 90; i++) { const x = -1500 + r() * 4200, y = HZ55 + 130 + r() * 150;
      oliveTree(c, x, y, 0.16 + (y - HZ55 - 130) / 150 * 0.12, mix('#566a3a', '#0a100a', nt), mix('#34421f', '#050705', nt), 0); }
    hazeW(c, HZ55 + 290, 90, hz, 0.28); }, 4));
  // the plateau: sand, the rim where it drops to the valley, ripples, stones, tents
  { const sand = mix(o.sand || '#d2a874', '#1c1a26', nt * 0.85);
    c.save(); c.beginPath(); c.moveTo(-2400, PLT55 + 30); for (let x = -2400; x <= 3600; x += 40) c.lineTo(x, PLT55 + Math.sin(x * 0.006 + 1) * 10 + Math.sin(x * 0.021) * 4 - (x - 540) * 0.012);
    c.lineTo(3600, H + 1200); c.lineTo(-2400, H + 1200); c.closePath();
    const g = c.createLinearGradient(0, PLT55, 0, H + 300); g.addColorStop(0, mix(sand, '#fff0d8', 0.18)); g.addColorStop(0.18, sand); g.addColorStop(1, mix(sand, '#2a1a0c', 0.5)); c.fillStyle = g; c.fill(); c.clip();
    c.strokeStyle = hexA(mix('#fff2dc', '#7a88b0', nt), 0.35); c.lineWidth = 3; c.beginPath(); for (let x = -2400; x <= 3600; x += 40) { const y = PLT55 + 2 + Math.sin(x * 0.006 + 1) * 10 + Math.sin(x * 0.021) * 4 - (x - 540) * 0.012; x === -2400 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
    c.strokeStyle = hexA(mix('#4a3018', '#000000', nt), 0.12); c.lineWidth = 2; for (let j = 0; j < 14; j++) { const y = PLT55 + 30 + j * j * 4; c.beginPath(); for (let x = -2400; x <= 3600; x += 24) { const v = y + 4 * Math.sin(x * 0.018 + j * 1.9); x === -2400 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); }
    const r = rng(SEED55 + 9); for (let i = 0; i < 160; i++) { const q = r(), y = PLT55 + 16 + q * q * 760, x = -1600 + r() * 3800, sz = 1.4 + q * 8;
      if (r() > 0.9) shrub(c, x, y, 0.08 + q * 0.26, mix('#7a7040', '#101410', nt), T, SEED55 + 20 + i); else { c.fillStyle = hexA(r() > 0.5 ? '#000000' : mix('#fff0d8', '#8a98c0', nt), 0.13); c.beginPath(); c.ellipse(x, y, sz * 1.9, sz * 0.6, 0, 0, 6.283); c.fill(); } }
    c.restore(); }
  const it = [], push = (y, fn) => it.push({ y, fn });
  if (o.tents !== false) [[-120, 1470, 0.62, '#4a3a2c'], [130, 1452, 0.42, '#5a4632'], [1080, 1462, 0.5, '#3e3226'], [1250, 1500, 0.7, '#54402e'], [-330, 1530, 0.85, '#433326']].forEach(([x, y, s, col], i) =>
    push(y - 1, cc => { bedTent(cc, x, y, s, mix(col, '#0c0c14', nt * 0.7), SEED55 + 40 + i, { light: 1 - nt }); if (o.lampOn) { cc.save(); cc.globalCompositeOperation = 'lighter'; glow(cc, x, y - 40 * s, 120 * s, '#ffb860', 0.35 * o.lampOn); cc.restore(); } }));
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.light) (Array.isArray(o.light) ? o.light : [o.light]).forEach(l => lightFromAbove(c, T, l.x, l.a, l.w || 420));
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 9, bc => { [[-60, 2040, 3.8, 1], [1150, 2060, 3.4, 2]].forEach(([x, y, k, sd]) => shrub(bc, x, y, k, mix('#6a5a30', '#0c0c10', nt * 0.8), T, SEED55 + sd));
    boulder(bc, 1060, 2100, 320, 120, mix('#9a7650', '#141218', nt * 0.8), SEED55 + 11); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (nt > 0.3) { c.fillStyle = `rgba(8,14,40,${0.22 * nt})`; c.fillRect(0, 0, W, H); }
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.34 + 0.2 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// the camp: [x, y, f, dir, mode]; mode: 0 stand, 1 child, 2 hands up in fear, 3 always standing (back rows), 4 points at the city, 5 lantern
const CROWD55 = [[60, 1500, 0, 1, 3], [210, 1490, 3, 1, 4], [340, 1510, 9, 1, 0], [470, 1485, 5, 1, 0], [-40, 1580, 1, 1, 2], [130, 1600, 8, 1, 1], [270, 1570, 10, 1, 0],
  [400, 1590, 2, 1, 2], [520, 1560, 6, 1, 4], [20, 1700, 4, 1, 0], [180, 1720, 11, 1, 2], [340, 1690, 7, 1, 5], [480, 1710, 9, 1, 1], [80, 1840, 3, 1, 0], [280, 1830, 10, 1, 2], [-80, 1760, 6, 1, 0]];
const TWO55 = [[430, 1650, 'Y'], [585, 1640, 'K']];         // the two men, among the crowd
function crowd55(push, T, o = {}) { const fear = o.fear || 0, L = o.light === undefined ? 1 : o.light;
  CROWD55.forEach(([x, y, f, dr, m], i) => { if (o.only && !o.only(i)) return; const h = hS55(y), w = ISR55[f % ISR55.length], sit = o.sit && m !== 3;
    const dir = o.away ? turnDir(o.away, 0, dr, -dr, 1) : dr;
    push(y, cc => fig(cc, w, { x: x + (o.ex || 0), y, h, dir, t: T + i * 1.3, light: L, wind: 0.4, ink: 0.65, child: m === 1, pose: sit ? 'sit' : 'stand',
      armUp: sit ? 0 : (m === 2 ? 0.55 * fear : 0) + (o.joy || 0) * (i % 2 ? 0.8 : 0.5), reach: !sit && m === 4 ? Math.max(0.85 * (o.point || 0), 0.6 * fear) : 0, lantern: o.lanterns && m === 5 })); });
  if (o.two !== false) TWO55.forEach(([x, y, w], i) => { const h = hS55(y), st = o.twoStand !== undefined ? o.twoStand : !o.sit;
    push(y, cc => fig(cc, w === 'Y' ? YUSHA55 : KALIB55, { x, y, h, dir: 1, t: T + 3 + i, light: (o.twoLight || 1) * L, wind: 0.5, ink: 0.65, pose: st ? 'stand' : 'sit',
      armUp: st ? (o.twoArm || 0) * (i ? 0.7 : 0.9) : 0, reach: st ? (o.twoReach || 0) : 0 })); }); }
// Moussa (and Harun) on the rim of the plateau, facing the camp (dir -1) or the land
function musa55(push, T, o = {}) { const x = o.x === undefined ? 820 : o.x, y = o.y === undefined ? 1600 : o.y, h = hS55(y);
  if (o.harun) push(y - 30, cc => fig(cc, HARUN55, { x: x + 120, y: y - 30, h: hS55(y - 30), dir: o.dir || -1, t: T + 4, light: 1.05, wind: 0.5, dua: !!o.dua }));
  push(y, cc => { fig(cc, MUSA55, { x, y, h, dir: o.dir || -1, t: T + 7, light: 1.05, wind: 0.5, armUp: o.armUp || 0, reach: o.reach || 0, dua: !!o.dua, staff: !o.armUp && !o.reach && !o.dua }); }); }

// ---------- the walls of the city, close: ashlar fortress, gate (light inside, doors close / open), the giants standing guard
// o: z cx cy, close 0..1, giants 0..1 (visible), scouts (crouching behind the rocks in the foreground), walkers (fn), light, dark, night
const GY55 = 1460;
const hG55 = y => Math.max(40, (y - 1400) * 1.5);           // figure height by depth in front of the walls
function gate55(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1250 : o.cy, nt = o.night || 0;
  sky40(c, o.sky || 'gold', o.to || null, o.k || 0);
  cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const hz = mix('#f4c8a0', '#1c2440', nt);
  depth40(c, 0.05, cx, cy, () => { if (nt > 0.3) stars(c, T, 140, SEED55 + 60, [-800, -600, W + 1600, 1200], nt);
    bigSun30(c, 880, 1010, 44, '#ffd8a0', 0.8 * (1 - nt)); cloudBank(c, T, 640, 5, mix('#ffe2c4', '#20223a', nt), 0.12, SEED55 + 61, 6); });
  depth40(c, 0.15, cx, cy, () => { ridgeW(c, 1150, 90, 0.0026, SEED55 + 62, mix('#8a8aa2', '#141a2e', nt)); hazeW(c, 1180, 180, hz, 0.55);
    ridgeW(c, 1300, 40, 0.004, SEED55 + 63, mix('#7a8a5a', '#121a16', nt)); hazeW(c, 1320, 80, hz, 0.3); });
  // houses of the city behind the wall
  depth40(c, 0.7, cx, cy, () => { const r = rng(SEED55 + 64); for (let i = 0; i < 16; i++) { const hx = -300 + i * 110 + r() * 40, w = 110 + r() * 50, hh = 140 + r() * 140;
    house(c, hx, GY55 - 420, w, hh, mix(mix('#c9a57c', '#fff0d8', r() * 0.2), '#2a2632', nt * 0.85), { lamp: nt * (r() > 0.5 ? 1 : 0), t: T + 100 + i }); }
    for (let i = 0; i < 4; i++) datePalm(c, -100 + i * 380, GY55 - 380, 0.6, mix('#3a4a24', '#06080a', nt), T + i, SEED55 + 70 + i); });
  // ground in front of the walls
  c.save(); const g = c.createLinearGradient(0, GY55 - 20, 0, H + 300); g.addColorStop(0, mix('#c8a272', '#1a1a26', nt * 0.85)); g.addColorStop(1, mix('#7a5a38', '#0c0c14', nt * 0.85));
  c.fillStyle = g; c.fillRect(-1600, GY55 - 20, 4400, 1600); c.restore();
  const r = rng(SEED55 + 65); for (let i = 0; i < 110; i++) { const q = r(), y = GY55 + q * q * 640, x = -900 + r() * 2900, sz = 1.5 + q * 9; c.fillStyle = hexA(r() > 0.5 ? '#000000' : '#fff0d8', 0.12); c.beginPath(); c.ellipse(x, y, sz * 1.9, sz * 0.6, 0, 0, 6.283); c.fill(); }
  // the road to the gate (light on the ground when the gate is open)
  c.fillStyle = hexA(mix('#e8cfa0', '#2a2a3a', nt), 0.45); c.beginPath(); c.moveTo(470, GY55); c.lineTo(610, GY55); c.lineTo(900, H + 300); c.lineTo(180, H + 300); c.closePath(); c.fill();
  const op = 1 - (o.close || 0);
  if (op > 0.02) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,214,150,${0.22 * op})`; c.beginPath(); c.moveTo(480, GY55); c.lineTo(600, GY55); c.lineTo(820, H + 300); c.lineTo(260, H + 300); c.closePath(); c.fill(); c.restore(); }
  // walls on both sides of the fortress block (so the edge is never visible), then the fortress (towers + gate)
  ashlar(c, -1600, GY55 - 400, 120, GY55, mix('#bfa078', '#1a1822', nt * 0.85), SEED55 + 66); ashlar(c, 960, GY55 - 400, 2600, GY55, mix('#bfa078', '#1a1822', nt * 0.85), SEED55 + 67);
  for (let xx = -1600; xx < 2600; xx += 56) { if (xx > 100 && xx < 980) continue; c.fillStyle = mix('#a88a64', '#141018', nt * 0.85); c.fillRect(xx, GY55 - 440, 32, 44); }
  fortress(c, 540, GY55, 1.0, T, { close: o.close || 0, col: mix('#c8a87e', '#24202c', nt * 0.85), flag: false });
  if (nt > 0) { c.fillStyle = `rgba(10,14,40,${0.3 * nt})`; c.fillRect(-1600, GY55 - 700, 4400, 700); }
  const it = [], push = (y, fn) => it.push({ y, fn });
  if (o.giants) { [[300, 1478, 1], [780, 1478, -1]].forEach(([x, y, d], i) => push(y, cc => { cc.save(); cc.globalAlpha *= o.giants; giant(cc, { x, y, h: 380, dir: d, t: T + i * 2, light: 0.7 * (1 - nt * 0.6) }); cc.restore(); })); }
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (op > 0.02 && o.gateGlow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 540, GY55 - 150, 380, '#ffe2a8', 0.5 * op * o.gateGlow); c.restore(); }
  if (o.light) lightFromAbove(c, T, o.light.x, o.light.a, o.light.w || 420);
  if (o.scouts) blurLayer(c, o.scoutBlur || 0, bc => { // the rocks the scouts hide behind, and the scouts kneeling (backs to us is impossible in profile: they face right)
    [[60, 1830, 4, 1], [360, 1860, 1, 1]].forEach(([x, y, f, d], i) => fig(bc, ISR55[f], { x, y, h: 430, dir: d, t: T + i, light: 0.8, wind: 0.4, ink: 0.7, pose: 'kneel', reach: i === 0 ? 0.6 * (o.point || 0) : 0 }));
    boulder(bc, 180, 1900, 520, 170, mix('#8a6a4a', '#141218', nt), SEED55 + 68); boulder(bc, 980, 1920, 420, 200, mix('#7a5c40', '#141218', nt), SEED55 + 69); }, 1);
  else if (o.fg !== false) blurLayer(c, 9, bc => { boulder(bc, 40, 2080, 360, 140, mix('#8a6a4a', '#141218', nt), SEED55 + 68); shrub(bc, 1080, 2060, 3.4, mix('#6a5a30', '#0c0c10', nt), T, SEED55 + 3); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.36 + 0.2 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
const roadPos55 = u => { const y = lerp(1960, GY55 + 14, Math.pow(u, 0.75)); return { x: lerp(300, 540, u), y, h: hG55(y) }; };
// the column walking up the road toward the gate (u 0 = foreground, 1 = at the gate); d = distance walked (0..1 along the road)
function road55(T, d, o = {}) { const L = []; const n = o.n || 12;
  const OFF = [0, 250, -250, 360, -360, 120, -120];
  for (let i = 0; i < n; i++) { const u = d - i * 0.09 + (o.u0 || 0); if (u < 0.22 || u > 0.94) continue;
    const of = OFF[i % 7], y = lerp(1960, GY55 + 14, Math.pow(u, 0.75)), x = lerp(300 + of, 540 + of * 0.08, u), h = hG55(y);
    const who = i === 0 && o.lead ? YUSHA55 : (i === 2 && o.kalib ? KALIB55 : ISR55[(i * 5 + 1) % ISR55.length]);
    L.push({ y, fn: cc => fig(cc, who, { x, y, h, dir: 1, t: T + i, light: o.light || 0.95, wind: 0.4, ink: 0.6, walk: stepOf(u * 1600, Math.max(h, 60)) + i * 0.37, child: o.child && i % 4 === 3 }) }); }
  return L; }

// ---------- the wilderness (at-Tih): the same rock, the ring of footprints, the column walking round and round; days racing by
// o: ph = days elapsed (fractional, sky cycle), d = distance along the ring, n walkers, ring (prints alpha), z cx cy, kids (children among them), grow
const RING55 = { x: 540, y: 1560, rx: 450, ry: 130 };
function wander55(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1300 : o.cy;
  const sk = o.ph !== undefined ? daySky(c, o.ph) : (sky40(c, o.sky || 'day', o.to || null, o.k || 0), { day: 1, gold: 0, el: 1 });
  const nt = o.ph !== undefined ? 1 - sk.day : (o.night || 0);
  cam(c, z, cx, cy);
  depth40(c, 0.04, cx, cy, () => { if (nt > 0.3) stars(c, T, 160, SEED55 + 80, [-800, -600, W + 1600, 1200], nt);
    if (o.ph !== undefined) { const a = (o.ph % 1) * 6.283 - Math.PI / 2, sx = 540 + Math.cos(a - Math.PI / 2) * 620, sy = 1230 - Math.sin(a + Math.PI / 2) * -560; // sun arc
      if (sk.el > -0.15) bigSun30(c, 540 - Math.cos((o.ph % 1) * 6.283 - Math.PI / 2 + Math.PI / 2) * 640, 1200 - Math.max(-0.2, sk.el) * 760, 40, '#ffe0a0', clamp(sk.el * 4 + 0.6));
      else moon(c, 540 + Math.cos((o.ph % 1) * 6.283) * 500, 1200 + Math.min(0.2, sk.el) * 760, 30, clamp(-sk.el * 4), 0.7); }
    else if (o.sun !== false) bigSun30(c, 860, 900, 44, '#ffe0a0', 0.8); });
  const sand = mix('#d8b07c', '#1a1a28', nt * 0.85), dk = mix('#b08454', '#12121c', nt * 0.85);
  depth40(c, 0.12, cx, cy, () => { ridgeW(c, 1180, 80, 0.0024, SEED55 + 81, mix('#b49a8a', '#141a2e', nt)); hazeW(c, 1200, 160, mix('#f4d4b0', '#1c2440', nt), 0.5); });
  depth40(c, 0.3, cx, cy, () => { dune(c, -900, 400, 1260, 120, mix('#d4a874', '#1a1a28', nt * 0.85), dk); dune(c, 300, 1700, 1250, 150, mix('#dcb07a', '#1a1a28', nt * 0.85), dk); dune(c, -300, 900, 1300, 80, sand, dk); });
  c.save(); const g = c.createLinearGradient(0, 1290, 0, H + 300); g.addColorStop(0, sand); g.addColorStop(1, mix(sand, '#2a1a0c', 0.5)); c.fillStyle = g; c.fillRect(-1600, 1290, 4400, 1700); c.restore();
  c.strokeStyle = hexA(mix('#5a3a18', '#000000', nt), 0.12); c.lineWidth = 2; for (let j = 0; j < 16; j++) { const y = 1310 + j * j * 3.6; c.beginPath(); for (let x = -1600; x <= 2800; x += 24) { const v = y + 4 * Math.sin(x * 0.016 + j * 2.1); x === -1600 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); }
  const R = RING55;
  // the ring of footprints (pressed again and again)
  if (o.ring) { const ra = o.ring; for (let k = 0; k < 120; k++) { const a = k / 120 * 6.283, x = R.x + Math.cos(a) * R.rx, y = R.y + Math.sin(a) * R.ry, s = 0.5 + (y - R.y + R.ry) / (2 * R.ry) * 0.9, sd = k % 2 ? 1 : -1;
    const tx = -Math.sin(a), ty = Math.cos(a) * R.ry / R.rx, nx = -ty, ny = tx, ox = nx * 7 * s * sd, oy = ny * 3 * s * sd;
    c.save(); c.translate(x + ox, y + oy); c.rotate(Math.atan2(ty, tx)); c.fillStyle = hexA(mix('#5a3818', '#000000', nt), 0.45 * ra); c.beginPath(); c.ellipse(0, 0, 7 * s, 3 * s, 0, 0, 6.283); c.fill(); c.restore(); }
    c.strokeStyle = hexA(mix('#6a4220', '#000000', nt), 0.3 * ra); c.lineWidth = 34; c.beginPath(); c.ellipse(R.x, R.y, R.rx, R.ry, 0, 0, 6.283); c.stroke();
    if (o.ringGlow) { c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(255,214,140,${0.35 * o.ringGlow})`; c.lineWidth = 8; c.beginPath(); c.ellipse(R.x, R.y, R.rx, R.ry, 0, 0, 6.283); c.stroke(); c.restore(); } }
  const it = [], push = (y, fn) => it.push({ y, fn });
  push(R.y, cc => { // the rock in the middle of the ring (always the same) and a dry acacia
    acacia50(cc, R.x + 70, R.y - 4, 0.36, T, { nt });
    boulder(cc, R.x - 40, R.y + 6, 230, 150, mix('#9a7454', '#16141c', nt * 0.85), SEED55 + 82); boulder(cc, R.x + 70, R.y + 10, 120, 70, mix('#8a6a4a', '#16141c', nt * 0.85), SEED55 + 83); });
  const n = o.n === undefined ? 10 : o.n;
  for (let i = 0; i < n; i++) { const a = (o.d || 0) - i * (6.283 / (n + 2)), x = R.x + Math.cos(a) * R.rx, y = R.y + Math.sin(a) * R.ry, h = Math.max(50, (y - 1290) * 0.95);
    const vx = -Math.sin(a), dir = clamp(vx * 3, -1, 1) || 1, kid = o.kids && i % 3 === 1, who = o.musa && i === 0 ? MUSA55 : (o.musa && i === 1 ? HARUN55 : ISR55[(i * 7 + 2) % ISR55.length]);
    push(y + 0.5, cc => fig(cc, who, { x, y, h: kid ? h * (o.grow ? lerp(0.82, 1, o.grow) : 1) : h, dir: Math.abs(dir) < 0.25 ? (dir < 0 ? -0.25 : 0.25) : dir, t: T + i, light: lerp(0.55, 1, 1 - nt), wind: 0.5, ink: 0.6,
      walk: stepOf(Math.abs((o.d || 0)) * R.rx * 1.1, h) + i * 0.41, child: kid && !(o.grow > 0.5), staff: o.musa && i === 0 })); }
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  blurLayer(c, 9, bc => { shrub(bc, -40, 2060, 3.6, mix('#7a6a38', '#0c0c10', nt), T, SEED55 + 84); boulder(bc, 1100, 2090, 360, 130, mix('#9a7650', '#141218', nt), SEED55 + 85); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (nt > 0.3) { c.fillStyle = `rgba(8,14,40,${0.25 * nt})`; c.fillRect(0, 0, W, H); }
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.34 + 0.2 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// the years counter 0 -> 40
function count55(c, n, a, y = 300) { if (a <= 0) return; topShade(c, a * 1.5);
  const v = Math.max(0, Math.round(n)); textS(c, String(v), y, a, '700 190px Lora', 190, '#f6c453', 28); bigWord(c, v > 1 ? 'ANS' : 'AN', y + 130, a, 64);
  c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(246,196,83,0.35)'; c.lineWidth = 8; c.beginPath(); c.arc(W / 2, y + 30, 210, 0, 6.283); c.stroke();
  c.strokeStyle = '#f6c453'; c.lineCap = 'round'; c.beginPath(); c.arc(W / 2, y + 30, 210, -Math.PI / 2, -Math.PI / 2 + 6.283 * clamp(n / 40)); c.stroke(); c.restore(); }

function redDune55(c, x0, x1, y, h, c1, c2) { // a soft dune: long windward slope on the left, crest, steeper shaded lee face on the right
  const pk = 0.6, P = q => [lerp(x0, x1, q), y - h * (q < pk ? Math.pow(Math.sin(Math.PI / 2 * q / pk), 1.8) : Math.exp(-Math.pow((q - pk) / 0.2, 2)))];
  const path = (q0, q1) => { for (let q = q0; q <= q1 + 1e-4; q += 0.01) { const [x, yy] = P(q); c.lineTo(x, yy); } };
  const g = c.createLinearGradient(0, y - h, 0, y + 60); g.addColorStop(0, mix(c1, '#ffd8b0', 0.25)); g.addColorStop(1, c1);
  c.fillStyle = g; c.beginPath(); c.moveTo(x0, y + 60); path(0, 1); c.lineTo(x1, y + 60); c.closePath(); c.fill();
  c.save(); c.beginPath(); c.moveTo(x0, y + 60); path(0, 1); c.lineTo(x1, y + 60); c.closePath(); c.clip();
  const [px, py] = P(pk), sh = c.createLinearGradient(px, 0, px + (x1 - x0) * 0.25, 0); sh.addColorStop(0, hexA(c2, 0.95)); sh.addColorStop(1, hexA(c2, 0.35));
  c.fillStyle = sh; c.beginPath(); c.moveTo(px, py); path(pk, 1); c.lineTo(x1, y + 60); c.lineTo(px + (x1 - x0) * 0.05, y + 60); c.quadraticCurveTo(px + (x1 - x0) * 0.02, y - h * 0.5, px, py); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(120,40,20,0.12)'; c.lineWidth = 3; for (let j = 0; j < 8; j++) { const yy = y - h * 0.8 + j * h * 0.13; c.beginPath(); for (let x = x0; x <= px; x += 20) { const v = yy + 6 * Math.sin(x * 0.02 + j); x === x0 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); }
  c.restore();
  c.strokeStyle = 'rgba(255,226,190,0.45)'; c.lineWidth = 3; c.beginPath(); for (let q = pk * 0.5; q <= pk; q += 0.01) { const [x, yy] = P(q); q === pk * 0.5 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); }
// ---------- by the road, near the red dune: the grave a stone's throw from the Holy Land (Bukhari 1339). Moussa's death is not shown.
// o: z cx cy, arc 0..1 (the dotted stone's-throw arc), glow, walker (Moussa walking with his staff toward the dune: distance), dusk
function grave55(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1250 : o.cy;
  sky40(c, 'dusk', 'gold', o.k === undefined ? 0.4 : o.k);
  cam(c, z, cx, cy);
  depth40(c, 0.04, cx, cy, () => { bigSun30(c, 860, 1080, 50, '#ffb878', 0.85); cloudBank(c, T, 620, 5, '#ffcaa0', 0.14, SEED55 + 90, 6); });
  depth40(c, 0.12, cx, cy, () => { ridgeW(c, 1140, 80, 0.0026, SEED55 + 91, '#8a7a96'); hazeW(c, 1160, 160, '#f2b890', 0.55); });
  depth40(c, 0.22, cx, cy, () => { // the green hills of the Holy Land, on the right
    c.save(); c.beginPath(); c.rect(560, 0, 3000, H); c.clip(); ridgeW(c, 1210, 40, 0.0036, SEED55 + 92, '#6f7e56');
    const r = rng(SEED55 + 93); for (let i = 0; i < 40; i++) { const x = 600 + r() * 1400, y = ridgeY(x, 1210, 40, 0.0036, SEED55 + 92) + 10 + r() * 40; oliveTree(c, x, y, 0.12 + r() * 0.06, '#566a3a', '#34421f', 0); }
    c.restore(); hazeW(c, 1250, 70, '#f2b890', 0.3); });
  // the red dune (left) and the sand
  c.save(); const g = c.createLinearGradient(0, 1240, 0, H + 300); g.addColorStop(0, '#c8946a'); g.addColorStop(1, '#5a3424'); c.fillStyle = g; c.fillRect(-1600, 1240, 4400, 1700); c.restore();
  redDune55(c, -520, 1400, 1400, 300, '#c46446', '#8a3a26'); redDune55(c, -900, 260, 1420, 170, '#cf7650', '#934630');
  c.save(); const gs = c.createLinearGradient(0, 1400, 0, 1560); gs.addColorStop(0, 'rgba(200,148,106,0)'); gs.addColorStop(1, 'rgba(196,140,100,1)'); c.fillStyle = gs; c.fillRect(-1600, 1400, 4400, 1600); c.restore();
  // the border of the land: on the right the sand turns to grass (soft, irregular edge)
  c.save(); const gg = c.createLinearGradient(700, 0, 1300, 0); gg.addColorStop(0, 'rgba(112,130,82,0)'); gg.addColorStop(0.5, 'rgba(112,130,82,0.75)'); gg.addColorStop(1, 'rgba(104,124,76,0.95)'); c.fillStyle = gg;
  c.beginPath(); c.moveTo(560, 1260); for (let y = 1260; y <= H + 300; y += 40) c.lineTo(560 + (y - 1260) * 0.55 + 30 * Math.sin(y * 0.03), y); c.lineTo(2800, H + 300); c.lineTo(2800, 1260); c.closePath(); c.fill();
  const rr = rng(SEED55 + 97); for (let i = 0; i < 60; i++) { const y = 1300 + rr() * 700, x = 760 + (y - 1260) * 0.55 + rr() * 900; shrub(c, x, y, 0.1 + (y - 1300) / 700 * 0.3, '#5a6a34', T, SEED55 + 200 + i); }
  c.restore();
  // the road
  c.fillStyle = 'rgba(255,226,186,0.25)'; c.beginPath(); c.moveTo(-1600, 1640); c.quadraticCurveTo(400, 1560, 2800, 1420); c.lineTo(2800, 1470); c.quadraticCurveTo(400, 1640, -1600, 1760); c.closePath(); c.fill();
  // the grave: a low mound of stones, by the road
  const gx = 330, gy = 1620;
  if (!o.noGrave) {
  c.fillStyle = 'rgba(20,8,4,0.3)'; c.beginPath(); c.ellipse(gx, gy + 8, 170, 26, 0, 0, 6.283); c.fill();
  const mg = c.createLinearGradient(0, gy - 60, 0, gy); mg.addColorStop(0, '#a87a58'); mg.addColorStop(1, '#6a4430'); c.fillStyle = mg; c.beginPath(); c.ellipse(gx, gy, 155, 52, 0, Math.PI, 0); c.fill();
  const r = rng(SEED55 + 94); for (let i = 0; i < 34; i++) { const a = r() * Math.PI, rr = 0.3 + 0.7 * r(); c.fillStyle = mix('#b8a090', '#5a4030', r()); c.beginPath(); c.ellipse(gx - Math.cos(a) * 140 * rr, gy - Math.sin(a) * 44 * rr, 11 + r() * 9, 7 + r() * 4, 0, 0, 6.283); c.fill(); }
  [[-150, 78], [150, 58]].forEach(([dx, hh]) => { c.fillStyle = '#b8a490'; c.beginPath(); c.roundRect(gx + dx - 14, gy - hh, 28, hh + 4, [12, 12, 2, 2]); c.fill(); c.fillStyle = 'rgba(0,0,0,0.22)'; c.fillRect(gx + dx + 2, gy - hh + 6, 12, hh - 2); });
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, gx, gy - 30, 220, '#ffe2b0', 0.35 * o.glow); c.restore(); } }
  // the stone's throw: a dotted arc from the grave to the edge of the land
  if (o.arc > 0) { const ex = 820, ey = 1560, k = clamp(o.arc); c.save(); c.strokeStyle = 'rgba(255,236,190,0.9)'; c.lineWidth = 6; c.setLineDash([4, 18]); c.lineCap = 'round'; c.beginPath();
    for (let q = 0; q <= k; q += 0.02) { const x = lerp(gx + 20, ex, q), y = lerp(gy - 40, ey, q) - Math.sin(q * Math.PI) * 260; q === 0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); c.setLineDash([]);
    const x = lerp(gx + 20, ex, k), y = lerp(gy - 40, ey, k) - Math.sin(k * Math.PI) * 260; c.fillStyle = '#d8c8b0'; c.beginPath(); c.ellipse(x, y, 11, 8, 0.3, 0, 6.283); c.fill(); c.restore(); }
  const it = [], push = (y, fn) => it.push({ y, fn });
  if (o.walk !== undefined) { const x = 980 - o.walk, y = 1500 + (980 - x) * 0.02, h = (y - 1290) * 1.1; push(y, cc => fig(cc, MUSA55, { x, y, h, dir: -1, t: T + 7, light: 1, wind: 0.6, staff: true, walk: stepOf(o.walk, h) })); }
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  blurLayer(c, 9, bc => { shrub(bc, 1080, 2060, 3.2, '#5a4a28', T, SEED55 + 95); boulder(bc, 20, 2090, 340, 120, '#7a4a34', SEED55 + 96); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.4)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the phrase (5:24) word by word: « Go, you and your Lord, and fight. We are sitting right here »
const WORDS55 = ['فاذهب', 'أنت', 'وربك', 'فقاتلا', 'إنا', 'هاهنا', 'قاعدون'];
function phraseAr55(c, n, a, y, size = 70, blur = 0) { if (a <= 0) return; c.save(); if (blur) c.filter = `blur(${blur}px)`; c.direction = 'rtl'; c.font = `700 ${size}px Amiri`;
  const sp = size * 0.32, ws = WORDS55.map(w => c.measureText(w).width), tot = ws.reduce((s, w) => s + w, 0) + sp * (WORDS55.length - 1); let x = W / 2 + tot / 2;
  WORDS55.forEach((w, i) => { const k = clamp(n - i); const cx = x - ws[i] / 2; x -= ws[i] + sp; if (k <= 0) { textGlow(c, w, cx, y, `700 ${size}px Amiri`, '#fbe7c6', a * 0.18, '#000', 8); return; }
    textGlow(c, w, cx, y, `700 ${size}px Amiri`, i >= 4 ? '#ffb070' : '#f6c453', a * (0.3 + 0.7 * k), '#ffb300', 22 * k); }); c.restore(); }

// ---------- the hero frame (first and last image): the camp at dusk, everybody looking at the far gate glowing in the green land
function hero55(c, T, o = {}) {
  holy55(c, T, NX55({ sky: 'dusk', to: 'gold', k: 0.45, sun: { x: 250, y: HZ55 - 120, a: 0.75, col: '#ffb070' }, gate: 0.9, lampOn: 0.6, z: 1.0, cy: 1250,
    items: push => { crowd55(push, T, { light: 0.95, point: 0.6 }); musa55(push, T, { x: 860, y: 1590, dir: 1, reach: 0.7 }); } }, o)); }
function hookTexts55(c, a, k2 = 1) { if (a <= 0) return; quote55(c, 'AUX PORTES DE LA TERRE SAINTE…', '40 ANS DANS LE DÉSERT', a, 260, 54, 74, k2); seriesTagS55(c, a); }
// camera that centres the far city (depth 0.2 layer of holy55) at zoom z
const cityCam55 = () => ({ cx: (CITYX55 - 432) / 0.2, cy: (cityY55() - 40 - 600) / 0.52 });
