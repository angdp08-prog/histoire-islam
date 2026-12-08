
// =====================================================================================================================
// ---------- episode 60: Talut and the test of the river (Al-Baqara 246-251) · « Histoires du Coran »
// « Have you not considered the assembly of the Children of Israel after Moussa, when they said to a prophet of theirs: "Send to us a king, and
// we will fight in the way of Allah"… Their prophet said: "Allah has sent to you Talut as a king." They said: "How can he have kingship over us,
// while we are more worthy of it than him, and he has not been given any measure of wealth?" He said: "Allah has chosen him over you and
// increased him abundantly in knowledge and stature." … "A sign of his kingship is that the chest will come to you, in which is tranquillity
// from your Lord and a remnant of what the family of Moussa and the family of Haroun had left, carried by the angels." … When Talut went
// forth with the soldiers, he said: "Allah will test you with a river. Whoever drinks from it is not of me, and whoever does not taste it is
// of me, except one who takes a scoop with his hand." But they drank from it, except a few of them. When he crossed it, he and those who
// believed with him, they said: "There is no power for us today against Jalut and his soldiers." Those who were certain they would meet
// Allah said: "How many a small company has overcome a large company by permission of Allah. And Allah is with the patient." … "Our Lord,
// pour upon us patience, plant firmly our feet and give us victory." So they defeated them by permission of Allah, and Dawud killed Jalut. »
// Bukhari 3957-3959 (al-Bara': the people of Badr were as many as the companions of Talut who crossed the river with him, « three hundred and
// ten and some », and only believers crossed with him). Exegetes (Ibn Kathir, al-Tabari, al-Qurtubi): the prophet = Samwil (Samuel);
// Talut a modest man; the river between Jordan and Palestine; those who drank their fill grew thirstier still; the remnant = fragments of
// the Tablets and the staff of Moussa (not said aloud). Talut (TALUT60, purple and gold, crown) and the soldiers are faceless; the prophet and
// Dawud = white silhouettes with the veil of light. Allah is never depicted; the angels are never drawn (the chest floats in a column of
// light). No violence: the giant falls in the dust after a flash, his army flees.
// Central set revisited: the Jordan running toward us across the valley floor (jordan60): golden hour of the hook, the army arriving, the
// soldiers kneeling at the water's edge, the small band wading across; motif: the cupped hand of water (hands60); markers: the four
// stages (stages60: LE ROI · LE COFFRE · LE FLEUVE · JALOUT) and, for the question, the count of those who crossed.
const SEED60 = 6000;
const NX60 = (...a) => Object.assign({}, ...a);
function seriesTag60(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 60', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText60(c, a) { ctaText29(c, a); }
const fade60 = fade59, quote60 = quote59, shade60 = shade59, card60 = card59;

// ---------- people
const TALUT60 = NX60(TALUT, { covered: false, wrap: '#cdb894', inner: '#ddd2bc' });                  // Talut, the king (faceless, crown)
const SAM60 = NX60(NABI, { veilGlow: 0.3 });                                                           // the prophet (Samwil, according to the exegetes)
const DAW60 = NX60(DAW, { veilGlow: 0.3 });                                                            // Dawud, a young man of the ranks
const SOLD60 = [
  { robe: '#5a4a32', wrap: '#8a3a2a', skin: '#a8714f', trim: '#b89a62', band: '#3a2a1a', inner: '#cfc2a4' },
  { robe: '#3a4a5e', wrap: '#c8b48c', skin: '#8f5f42', trim: '#a08a5a', band: '#2a2a30', inner: '#d4c8ac' },
  { robe: '#6e3a28', wrap: '#3a4a3a', skin: '#b07a58', trim: '#c9a35a', band: '#4a2a1a', inner: '#d8ccb0' },
  { robe: '#4a3a2c', wrap: '#b8a07a', skin: '#94664a', trim: '#8a6a3a', band: '#2a2018', inner: '#ccc0a4' },
  { robe: '#2e4a46', wrap: '#7a4a2a', skin: '#a8714f', trim: '#b89a62', band: '#1e2a28', inner: '#d0c4a8' },
  { robe: '#7a5236', wrap: '#4a3a5a', skin: '#8f5f42', trim: '#c9a35a', band: '#3a2418', inner: '#d6c8aa' },
  { robe: '#3e3a2a', wrap: '#a85a3a', skin: '#b4805c', trim: '#9a7a4a', band: '#2a2618', inner: '#cdc0a0' },
  { robe: '#5a2e2a', wrap: '#c0aa82', skin: '#9a6a4c', trim: '#b89a62', band: '#3a1a18', inner: '#d2c6aa' },
].map(p => NX60(p, { covered: false }));
const ELD60 = ISR55.map(p => NX60(p, { covered: false }));
function soldier60(c, i, f) { const F = NX60({ wind: 0.3, ink: 0.62 }, f); fig(c, SOLD60[((i % SOLD60.length) + SOLD60.length) % SOLD60.length], F);
  if (!F.noSpear && (F.pose || 'stand') === 'stand' && !(F.armUp > 0) && !(F.reach > 0) && !F.dua) spearOf(c, F); }
function talut60(c, T, f) { const F = NX60({ t: T, wind: 0.3, ink: 0.62, light: 1 }, f); fig(c, TALUT60, F);
  const [hx, hy, r] = headOf(F), d = F.dir || 1; crown(c, hx + d * r * 0.08, hy - r * 0.55, r * 1.05, F.crownA === undefined ? 1 : F.crownA);
  if (F.glowK) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, hx, hy - r, r * 9, '#ffd890', 0.22 * F.glowK); c.restore(); } }

// ---------- the river geometry: the Jordan comes from the horizon and widens toward us, curving slightly (left bank = our side)
const HZ60 = 1060;
const xcR60 = y => 700 + (y - HZ60) * 0.40 + 120 * Math.sin((y - HZ60) * 0.0058 - 0.5) + 58;
const hwR60 = y => 10 + (y - HZ60) * 0.5;
const xlR60 = y => xcR60(y) - hwR60(y), xrR60 = y => xcR60(y) + hwR60(y);
const hY60 = y => Math.max(14, (y - HZ60 + 20) * 0.5);   // height of a standing man by depth on the valley floor
function riverPath60(c, y0 = HZ60, y1 = 2700, pad = 0) { c.beginPath(); c.moveTo(xlR60(y0) - pad, y0);
  for (let y = y0; y <= y1; y += 12) c.lineTo(xlR60(y) - pad, y); for (let y = y1; y >= y0; y -= 12) c.lineTo(xrR60(y) + pad, y); c.closePath(); }
// water colours by sky
const WC60 = { gold: ['#f0c89a', '#9a9a80', '#4a5a50'], day: ['#d8e0e0', '#7a9a98', '#3a5450'], dawn: ['#e8b8a8', '#7a7a8a', '#3a4450'],
  dusk: ['#d89070', '#6a5a62', '#2a2c38'], night: ['#3a4660', '#1a2232', '#0a0e18'] };
function wcol60(o, i) { const a = WC60[o.sky || 'gold'] || WC60.gold; let col = a[i]; if (o.to) col = mix(col, (WC60[o.to] || a)[i], clamp(o.k || 0)); return col; }

// the water: gradient (sky reflected far away, deep green-brown near), flow streaks that run toward us, the sun's glitter, wet edges
function water60(c, T, o, dim) {
  T += 100;
  c.save(); riverPath60(c);
  const g = c.createLinearGradient(0, HZ60, 0, 2050); g.addColorStop(0, wcol60(o, 0)); g.addColorStop(0.3, wcol60(o, 1)); g.addColorStop(1, wcol60(o, 2));
  c.fillStyle = g; c.fill(); c.clip();
  // darker water along both banks (shade of the banks)
  c.lineJoin = 'round';
  [[0.32, 0.18], [0.16, 0.12]].forEach(([w, a]) => { c.strokeStyle = `rgba(14,20,16,${a})`; for (const side of [-1, 1]) { c.beginPath();
    for (let y = HZ60; y <= 2700; y += 14) { const x = xcR60(y) + side * hwR60(y) * (1 - w * 0.5); y === HZ60 ? c.moveTo(x, y) : c.lineTo(x, y); } c.lineWidth = 60 * w * 4; c.stroke(); } });
  // the sun's glitter
  if (o.glit && o.glit.a > 0) { const r = rng(SEED60 + 3); c.save(); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 150; i++) { const q = r(), y = HZ60 + 8 + q * q * 700, sp = 30 + q * 160, x = o.glit.x + (r() - 0.5) * sp * 2 + (y - HZ60) * 0.18, fl = 0.5 + 0.5 * Math.sin(T * (3 + r() * 4) + i * 1.7);
      const w = 6 + q * 26; c.fillStyle = `rgba(${o.glit.col || '255,236,190'},${o.glit.a * 0.55 * fl * (1 - q * 0.6)})`; c.beginPath(); c.ellipse(x, y, w, 1.4 + q * 3, 0, 0, 6.283); c.fill(); }
    c.restore(); }
  // flow streaks moving toward the viewer along the river
  { const r = rng(SEED60 + 4), sp = o.flow === undefined ? 1 : o.flow; c.lineCap = 'round';
    for (let i = 0; i < 90; i++) { const u = (r() * 2 - 1) * 0.85, ph = r(), v = (T * 0.035 * sp + ph) % 1, y = HZ60 + 10 + Math.pow(v, 1.7) * 1500;
      const x = xcR60(y) + u * hwR60(y), k = hY60(y) / 300, L = (14 + 60 * k) * (0.6 + r() * 0.8), dx = 0.3 + 0.28 * Math.cos((y - HZ60) * 0.007);
      const a = Math.min(1, v * 8) * Math.min(1, (1 - v) * 4) * (0.16 + r() * 0.16);
      c.strokeStyle = hexA(r() > 0.3 ? mix(wcol60(o, 0), '#ffffff', 0.3) : '#0e1612', a * (1 - dim * 0.6)); c.lineWidth = 1 + 3.2 * k;
      c.beginPath(); c.moveTo(x - dx * L * 0.5, y - L * 0.5); c.quadraticCurveTo(x + 3 * k, y, x + dx * L * 0.5, y + L * 0.5); c.stroke(); } }
  // ripples around the drinkers / waders (o.rings = [[x, y, s]])
  (o.rings || []).forEach(([x, y, s], j) => { for (let k = 0; k < 2; k++) { const q = (T * 0.7 + k * 0.5 + j * 0.31) % 1; c.strokeStyle = `rgba(255,246,226,${0.45 * (1 - q)})`; c.lineWidth = 2.2 * s;
    c.beginPath(); c.ellipse(x, y, (28 + 70 * q) * s, (6 + 15 * q) * s, 0, 0, 6.283); c.stroke(); } });
  c.restore();
  // wet edges: a dark wet band on the banks + a bright foam line at the waterline
  for (const side of [-1, 1]) {
    c.strokeStyle = hexA(mix('#3a2e1e', '#0a0a10', dim), 0.55); c.beginPath(); for (let y = HZ60 + 4; y <= 2700; y += 12) { const x = xcR60(y) + side * (hwR60(y) + hY60(y) * 0.05); y === HZ60 + 4 ? c.moveTo(x, y) : c.lineTo(x, y); }
    c.lineWidth = 5; c.stroke();
    c.strokeStyle = hexA(mix('#fff4e0', '#8a98b8', dim), 0.42); c.lineWidth = 2.2; c.beginPath(); for (let y = HZ60 + 4; y <= 2700; y += 10) { const x = xcR60(y) + side * (hwR60(y) - 2 - hY60(y) * 0.012 * (1 + Math.sin(T * 1.6 + y * 0.05))); y === HZ60 + 4 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
}

// ---------- the central set: the Jordan valley (Moab hills, tamarisk thickets, reeds, the river toward us)
// o: z cx cy shake; sky/to/k; night; sun {x, y, a}; moon; glit; flow; drink {k, n, side}; stand [..]; talut {...}; waders {cross, n}; slumped k;
//    march {dist, n}; rings; items(push); light {x, a, w}; fg; post; vision; tint; dark
const DRINK60 = [ // y, palette, phase (left bank, facing the water)
  [1215, 0, 0.0], [1290, 3, 1.3], [1385, 5, 2.1], [1500, 1, 0.7], [1640, 6, 2.8], [1800, 2, 1.9] ];
const DRINKR60 = [[1170, 2, 0.5], [1230, 4, 1.6], [1310, 7, 2.6]]; // right bank, smaller
function drinker60(c, T, y, p, ph, side, o = {}) {
  const h = hY60(y) * (o.hk || 1), x = side < 0 ? xlR60(y) - h * 0.32 : xrR60(y) + h * 0.32, d = side < 0 ? 1 : -1, bob = Math.sin(T * 2.2 + ph * 2);
  const lit = (o.light === undefined ? 1 : o.light);
  lean(c, x, y, d * (0.16 + 0.05 * bob), () => fig(c, SOLD60[p], { x, y, h, dir: d, pose: 'kneel', t: T + ph, reach: 0.85 + 0.1 * bob, light: lit, wind: 0.25, ink: 0.62 }));
  return [x + d * h * 0.5, y - h * 0.08]; }
function jordan60(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1300 : o.cy, nt = o.night || 0, dim = clamp(nt + (o.dim || 0));
  sky40(c, o.sky || 'gold', o.to || null, o.k || 0);
  cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const hz = mix(o.haze || '#f4caa0', '#1c2440', dim);
  const sn = o.sun === undefined ? { x: 790, y: 830, a: 0.85 } : o.sun;
  depth40(c, 0.04, cx, cy, () => {
    if (nt > 0.3) stars(c, T, 180, SEED60 + 1, [-900, -700, W + 1800, HZ60], nt);
    if (o.moon) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, o.moon.x, o.moon.y, 300, '#c8d8ff', 0.2); c.restore(); moon(c, o.moon.x, o.moon.y, o.moon.r || 30, 0.95, 0.7); }
    if (sn && sn.a > 0) bigSun30(c, sn.x, sn.y, sn.r || 46, sn.col || '#ffd8a0', sn.a);
    cloudBank(c, T, HZ60 - 560, 5, mix('#ffe2c4', '#20223a', nt), 0.1, SEED60 + 2, 6); });
  depth40(c, 0.1, cx, cy, () => { // the hills of Moab beyond the river
    ridgeW(c, HZ60 - 120, 120, 0.0018, SEED60 + 5, mix('#a08aa0', '#141a2e', dim)); hazeW(c, HZ60 - 80, 220, hz, 0.55);
    ridgeW(c, HZ60 - 50, 70, 0.0029, SEED60 + 6, mix('#9a8270', '#121626', dim)); hazeW(c, HZ60 - 20, 140, hz, 0.45); });
  depth40(c, 0.22, cx, cy, () => { // the far valley floor with its green ribbon of thickets along the river
    ridgeW(c, HZ60 - 10, 16, 0.006, SEED60 + 7, mix('#8a8a5a', '#10140e', dim));
    const r = rng(SEED60 + 8); for (let i = 0; i < 60; i++) { const x = -1200 + r() * 3500, y = HZ60 - 6 + r() * 16; c.fillStyle = hexA(mix('#5a6a3a', '#080a08', dim), 0.75); c.beginPath(); c.ellipse(x, y, 10 + r() * 22, 5 + r() * 6, 0, 0, 6.283); c.fill(); }
    hazeW(c, HZ60 + 8, 50, hz, 0.4); });
  // the valley floor (our side and the far side): dry grass with tufts bigger toward us
  { const col = mix(o.ground || '#a8925e', '#16141c', dim * 0.85), g = c.createLinearGradient(0, HZ60, 0, H + 400);
    g.addColorStop(0, mix(col, hz, 0.45)); g.addColorStop(0.12, mix(col, '#fff0d0', 0.12)); g.addColorStop(0.5, col); g.addColorStop(1, mix(col, '#1a1208', 0.45));
    c.fillStyle = g; c.fillRect(-2600, HZ60 - 2, 6300, 2400);
    const r = rng(SEED60 + 9); c.lineCap = 'round';
    for (let i = 0; i < 520; i++) { const q = r(), y = HZ60 + 6 + Math.pow(q, 1.5) * 1500, x = -1700 + r() * 4400, k = hY60(y) / 300, sz = 3 + 26 * k;
      if (x > xlR60(y) - 10 && x < xrR60(y) + 10) continue;
      if (r() < 0.22) { c.fillStyle = hexA(mix(col, '#000000', 0.45), 0.4); c.beginPath(); c.ellipse(x, y, sz * 0.9, sz * 0.32, 0, 0, 6.283); c.fill(); continue; }
      c.strokeStyle = hexA(r() > 0.5 ? mix(col, '#4a5a20', 0.5) : mix(col, '#fff0c0', 0.25), 0.7 * (1 - dim * 0.5)); c.lineWidth = 0.8 + k * 2.6;
      for (let b = -2; b <= 2; b++) { const sw = Math.sin(T * 1.4 + i + b) * sz * 0.18; c.beginPath(); c.moveTo(x + b * sz * 0.2, y); c.quadraticCurveTo(x + b * sz * 0.35, y - sz * 0.8, x + b * sz * 0.6 + sw, y - sz * (1.2 - Math.abs(b) * 0.15)); c.stroke(); } } }
  // greener grass along both banks
  for (const side of [-1, 1]) { c.save(); c.globalAlpha = 0.35; c.strokeStyle = mix('#5a7a3a', '#10160e', dim); c.lineJoin = 'round';
    c.beginPath(); for (let y = HZ60; y <= 2700; y += 14) { const x = xcR60(y) + side * (hwR60(y) + hY60(y) * 0.28); y === HZ60 ? c.moveTo(x, y) : c.lineTo(x, y); } c.lineWidth = 50; c.stroke(); c.restore(); }
  water60(c, T, { sky: o.sky || 'gold', to: o.to, k: o.k, flow: o.flow, rings: o.rings, glit: o.glit !== undefined ? o.glit : (sn && sn.a > 0 ? { x: sn.x + (cx - 540) * 0.96, a: sn.a * 0.9 } : null) }, dim);
  const it = [], push = (y, fn) => it.push({ y, fn });
  // tamarisk thickets and reeds along both banks (the jungle of the Jordan), palms on our side
  { const r = rng(SEED60 + 20);
    for (let i = 0; i < 26; i++) { const y = HZ60 + 14 + Math.pow(i / 26, 1.6) * 640 + r() * 14, side = i % 2 ? 1 : -1, k = hY60(y) / 300;
      const x = xcR60(y) + side * (hwR60(y) + (40 + r() * 140) * k + (side > 0 ? 30 * k : 60 * k));
      if (side < 0 && y > 1250) continue;
      push(y - 1, cc => tamarisk36(cc, x, y, k * (0.85 + r() * 0.3), T, SEED60 + 100 + i, { night: dim })); }
    const PAPL = [[1205, -1, 0.9], [1290, 1, 1.0], [1360, 1, 0.9], [1470, 1, 1.0], [1560, 1, 1.05], [1700, 1, 1.1], [1880, 1, 1.15]];
    PAPL.forEach(([y, side, s], i) => { const k = hY60(y) / 300, x = xcR60(y) + side * (hwR60(y) + 10 * k);
      push(y + 2, cc => papyrus42(cc, x, y + 4 * k, s * k * 0.9, T, SEED60 + 200 + i, { dim, n: 8 })); });
    if (o.palms !== false) [[-260, 1500, 0.95], [-90, 1430, 0.7], [60, 1390, 0.55]].forEach(([x, y, s], i) => push(y, cc => datePalm(cc, x, y, s, mix('#3e5a2a', '#0a0e0a', dim), T, SEED60 + 300 + i)));
    [[120, 1980, 300, 110, 0], [1300, 2000, 320, 120, 1]].forEach(([x, y, w, h, j]) => push(y, cc => boulder(cc, x, y, w, h, mix('#8a7052', '#141218', dim * 0.8), SEED60 + 40 + j))); }
  // the soldiers kneeling at the water's edge (drink.k = how many are down, from the front)
  const rings = [];
  if (o.drink) { const dk = o.drink.k === undefined ? 1 : o.drink.k, L = o.drink.light;
    DRINK60.forEach(([y, p, ph], i) => { if (o.drink.skip && o.drink.skip(i)) return; const h = hY60(y); rings.push([xlR60(y) + h * 0.08, y - h * 0.02, h / 300 * 0.8]); push(y, cc => drinker60(cc, T, y, p, ph, -1, { light: L })); });
    if (o.drink.right !== false) DRINKR60.forEach(([y, p, ph]) => push(y, cc => drinker60(cc, T, y, p, ph, 1, { light: L }))); }
  // the few who did not drink: standing apart, one hand cupped near the mouth
  (o.stand || []).forEach(([x, y, p, d, cup], i) => push(y, cc => soldier60(cc, p, { x, y, h: hY60(y), dir: d, t: T + i * 1.7, light: (o.standLight || 1), armUp: cup ? 0.22 + 0.04 * Math.sin(T * 1.3 + i) : 0, noSpear: !!cup })));
  // those who drank their fill, sitting heavily on the bank (still thirsty)
  if (o.slumped) [[90, 1600, 0, 1], [250, 1660, 3, 1], [420, 1560, 5, 1], [-60, 1700, 6, 1], [330, 1790, 2, -1], [500, 1690, 7, 1]].forEach(([x, y, p, d], i) =>
    push(y, cc => fig(cc, SOLD60[p], { x, y, h: hY60(y), dir: d, pose: 'sit', t: T * 0.6 + i, light: 0.72 * o.slumped + 0.2, wind: 0.2, ink: 0.65, reach: i % 2 ? 0.12 : 0 })));
  // the small band wading across (cross 0..1): the water hides them up to the thigh, deepest in mid-stream
  if (o.waders) { const W0 = o.waders, n = W0.n || 9;
    for (let i = 0; i < n; i++) { const y = 1380 + (i % 3) * 60 + Math.floor(i / 3) * 14, q = clamp((W0.cross || 0) * 1.5 - i * 0.055), h = hY60(y);
      const x0 = xlR60(y) - h * 0.35, x1 = xrR60(y) + h * 0.45, x = lerp(x0, x1, q), inW = clamp(Math.sin(Math.PI * clamp((x - xlR60(y) + h * 0.1) / (xrR60(y) - xlR60(y) + h * 0.2)))), sub = h * 0.3 * inW;
      const dist = (x1 - x0) * q, f = { x, y: y + sub, h, dir: 1, t: T + i, walk: q > 0 && q < 1 ? stepOf(dist, h) : null, light: W0.light || 1, wind: 0.3, ink: 0.62 };
      if (inW > 0.02) rings.push([x, y, h / 300]);
      push(y, cc => { cc.save(); cc.beginPath(); cc.rect(-3000, -3000, 9000, y + 3000 - (inW > 0.02 ? 0 : -400)); cc.clip(); if (i === 1 && W0.talut) talut60(cc, T, NX60(f, { noSpear: true })); else soldier60(cc, i, f); cc.restore();
        if (inW > 0.02) { cc.fillStyle = hexA(mix(wcol60(o, 1), '#ffffff', 0.25), 0.55); cc.beginPath(); cc.ellipse(x, y, h * 0.2, h * 0.035, 0, 0, 6.283); cc.fill(); } }); } }
  // the army arriving along our bank (march.dist): rows walking to the right, distance-driven steps
  if (o.march) { const M = o.march, n = M.n || 12;
    for (let i = 0; i < n; i++) { const row = i % 3, y = 1440 + row * 120 + (i * 37 % 30), h = hY60(y), x = -380 - Math.floor(i / 3) * 230 - row * 70 + (M.dist || 0), dist = (M.dist || 0);
      const lim = xlR60(y) - h * (0.3 + (i % 4) * 0.12) - (M.stopBack || 0), xx = Math.min(x, lim), moving = M.dist && x < lim;
      push(y, cc => soldier60(cc, i + 2, { x: xx, y, h, dir: 1, t: T + i, walk: moving ? stepOf(dist, h) + i * 0.13 : null, light: M.light || 1 })); } }
  if (o.talut) { const tf = NX60({ x: 230, y: 1760, dir: 1 }, o.talut); push(tf.y, cc => talut60(cc, T, NX60(tf, { h: tf.h || hY60(tf.y) * 1.06 }))); }
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (rings.length && !o.noRings) { c.save(); riverPath60(c); c.clip(); rings.forEach(([x, y, s], j) => { for (let k = 0; k < 2; k++) { const q = (T * 0.8 + k * 0.5 + j * 0.37 + 100) % 1;
    c.strokeStyle = `rgba(255,246,226,${0.4 * (1 - q)})`; c.lineWidth = 2 * s; c.beginPath(); c.ellipse(x, y, (40 + 80 * q) * s, (7 + 15 * q) * s, 0, 0, 6.283); c.stroke(); } }); c.restore(); }
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 10, bc => { papyrus42(bc, cx - 600 / z, cy + 1010 / z, 1.5 / z, T, SEED60 + 401, { dim, n: 12 }); shrub(bc, cx + 560 / z, cy + 1000 / z, 3.4 / z, mix('#6a6a30', '#0c0c10', dim), T, SEED60 + 402); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.light) (Array.isArray(o.light) ? o.light : [o.light]).forEach(l => lightFromAbove(c, T, l.x, l.a, l.w || 380));
  if (o.vision) visionFx34(c, o.vision);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  if (o.dark) { c.fillStyle = `rgba(4,6,12,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.52, H * 0.3, W / 2, H * 0.52, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.32 + 0.3 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the close-up: the cupped hands over the river, seen from above (first person). lift 0 = under water .. 1 = raised, full of water
function hands60(c, T, o = {}) {
  T += 100; c.setTransform(1, 0, 0, 1, 0, 0);
  const lift = clamp(o.lift === undefined ? 1 : o.lift), nt = o.night || 0, gold = o.gold === undefined ? 1 : o.gold;
  // the water surface filling the frame
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mix('#b8a888', '#6a7890', 1 - gold)); g.addColorStop(0.35, '#6a7a66'); g.addColorStop(1, '#22302c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  { const r = rng(SEED60 + 60); for (let i = 0; i < 30; i++) { const x = r() * W, y = r() * H, s = 30 + r() * 80; c.fillStyle = `rgba(30,38,28,${0.18 + r() * 0.12})`; c.beginPath(); c.ellipse(x, y, s, s * 0.55, r() * 3, 0, 6.283); c.fill(); } } // pebbles under the water
  c.lineCap = 'round';
  { const r = rng(SEED60 + 61); for (let i = 0; i < 140; i++) { const u = r(), ph = r(), y = ((T * 70 * (0.6 + u * 0.8) + ph * (H + 300)) % (H + 300)) - 150, x = r() * (W + 200) - 100, L = 40 + r() * 120;
    c.strokeStyle = r() > 0.4 ? `rgba(255,240,210,${0.1 + 0.16 * r()})` : `rgba(10,18,14,${0.18 + 0.12 * r()})`; c.lineWidth = 2 + r() * 4;
    c.beginPath(); c.moveTo(x - L * 0.5, y); c.quadraticCurveTo(x, y + 8 * Math.sin(T * 2 + i), x + L * 0.5, y); c.stroke(); } }
  { c.save(); c.globalCompositeOperation = 'lighter'; const r = rng(SEED60 + 62); for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * H * 0.7, fl = 0.5 + 0.5 * Math.sin(T * (3 + r() * 5) + i);
    c.fillStyle = `rgba(255,236,190,${0.4 * fl * gold})`; c.beginPath(); c.ellipse(x, y, 10 + r() * 30, 2 + r() * 3, 0, 0, 6.283); c.fill(); } c.restore(); }
  // the arms: two sleeves from the bottom corners to the wrists
  const s = 1.15 + 0.22 * lift, hx = 540, hy = 1060 - 150 * lift + Math.sin(T * 1.3) * 4;
  const skin = o.skin || '#a8714f', sl = o.sleeve || '#5a4a32', trim = o.trim || '#b89a62';
  [-1, 1].forEach(sd => { const wx = hx + sd * 86 * s, wy = hy + 82 * s, bx = hx + sd * 470, by = H + 120, nx = (wy - by), ny = -(wx - bx), nl = Math.hypot(nx, ny);
    const w0 = 150, w1 = 82 * s, px = nx / nl, py = ny / nl;
    const gg = c.createLinearGradient(bx - px * w0, by - py * w0, bx + px * w0, by + py * w0); gg.addColorStop(0, mix(sl, '#000000', 0.45)); gg.addColorStop(0.55, sl); gg.addColorStop(1, mix(sl, '#fff0d8', 0.18));
    c.fillStyle = gg; c.beginPath(); c.moveTo(bx - px * w0, by - py * w0); c.lineTo(wx - px * w1, wy - py * w1); c.lineTo(wx + px * w1, wy + py * w1); c.lineTo(bx + px * w0, by + py * w0); c.closePath(); c.fill();
    c.strokeStyle = trim; c.lineWidth = 9 * s; c.beginPath(); c.moveTo(wx - px * w1 * 1.02, wy - py * w1 * 1.02); c.lineTo(wx + px * w1 * 1.02, wy + py * w1 * 1.02); c.stroke();
    c.strokeStyle = 'rgba(10,6,4,0.35)'; c.lineWidth = 3; for (let k = 1; k < 4; k++) { const q = k / 4; c.beginPath(); c.moveTo(lerp(bx, wx, q) - px * lerp(w0, w1, q) * 0.7, lerp(by, wy, q) - py * lerp(w0, w1, q) * 0.7); c.lineTo(lerp(bx, wx, q + 0.08) + px * lerp(w0, w1, q) * 0.2, lerp(by, wy, q + 0.08) + py * lerp(w0, w1, q) * 0.2); c.stroke(); } });
  // the two hands, joined at the little fingers, palms up, fingers away from us
  const hand = sd => { c.save(); c.translate(hx + sd * 64 * s, hy); c.scale(sd * s, s * 0.74);
    const lt = mix(skin, '#ffe8cc', 0.3), dk = mix(skin, '#1a0e08', 0.42);
    const pg = c.createRadialGradient(-6, -10, 10, -6, -10, 120); pg.addColorStop(0, mix(skin, '#000000', 0.1)); pg.addColorStop(1, lt);
    c.fillStyle = pg; c.beginPath(); c.moveTo(-30, 120); c.bezierCurveTo(-70, 100, -96, 40, -92, -10);   // wrist -> thumb side
    c.bezierCurveTo(-90, -60, -66, -110, -36, -126); c.bezierCurveTo(-14, -136, 12, -134, 30, -124);     // fingertips across the top
    c.bezierCurveTo(48, -110, 62, -70, 62, -20); c.bezierCurveTo(62, 30, 50, 90, 30, 120); c.closePath(); c.fill();
    c.strokeStyle = dk; c.lineWidth = 3.2; c.stroke();
    // the thumb along the outer edge
    c.fillStyle = lt; c.beginPath(); c.moveTo(-84, 40); c.bezierCurveTo(-122, 10, -126, -40, -104, -64); c.bezierCurveTo(-94, -72, -84, -60, -84, -40); c.closePath(); c.fill(); c.strokeStyle = dk; c.lineWidth = 3; c.stroke();
    c.strokeStyle = hexA(dk, 0.75); c.lineWidth = 2.4; [[-46, -120, -40, -62], [-12, -130, -10, -66], [20, -124, 18, -64]].forEach(([x0, y0, x1, y1]) => { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + 4, (y0 + y1) / 2, x1, y1); c.stroke(); });
    c.fillStyle = 'rgba(40,20,10,0.18)'; c.beginPath(); c.ellipse(-8, -6, 52, 66, 0, 0, 6.283); c.fill();    // the hollow of the palm
    c.restore(); };
  hand(-1); hand(1);
  // the handful of water in the joined palms: sky reflected, a highlight, a trembling rim
  const fill = clamp(o.fill === undefined ? lift : o.fill);
  if (fill > 0.02) { c.save(); const wx = hx, wy = hy - 4 * s, rw = 104 * s * (0.6 + 0.4 * fill), rh = 50 * s * (0.6 + 0.4 * fill);
    const wg = c.createRadialGradient(wx - rw * 0.3, wy - rh * 0.4, 4, wx, wy, rw); wg.addColorStop(0, `rgba(255,244,220,${0.85 * fill})`); wg.addColorStop(0.4, `rgba(160,180,170,${0.75 * fill})`); wg.addColorStop(1, `rgba(60,84,80,${0.85 * fill})`);
    c.fillStyle = wg; c.beginPath(); for (let k = 0; k <= 40; k++) { const a = k / 40 * 6.283, rr = 1 + 0.03 * Math.sin(a * 5 + T * 4); c.lineTo(wx + Math.cos(a) * rw * rr, wy + Math.sin(a) * rh * rr); } c.closePath(); c.fill();
    c.strokeStyle = `rgba(255,250,236,${0.6 * fill})`; c.lineWidth = 3; c.stroke();
    c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,246,220,${0.5 * fill})`; c.beginPath(); c.ellipse(wx - rw * 0.32, wy - rh * 0.35, rw * 0.32, rh * 0.12, -0.3, 0, 6.283); c.fill();
    c.restore();
    // drops running off the edges of the hands, rings where they fall back into the river
    for (let k = 0; k < 6; k++) { const q = (T * 0.9 + k / 6) % 1, sd = k % 2 ? 1 : -1, ex = hx + sd * (130 + 20 * (k % 3)) * s, ey = hy + (40 + 30 * (k % 3)) * s;
      c.fillStyle = `rgba(230,240,236,${0.8 * (1 - q) * lift})`; c.beginPath(); c.ellipse(ex + sd * q * 10, ey + q * 70 * s, 5 * s * (1 - q * 0.5), 8 * s * (1 - q * 0.5), 0, 0, 6.283); c.fill();
      const rq = (q + 0.5) % 1; c.strokeStyle = `rgba(255,246,226,${0.35 * (1 - rq) * lift})`; c.lineWidth = 2.5; c.beginPath(); c.ellipse(ex + sd * 30, ey + 150 * s, 20 + 70 * rq, 8 + 22 * rq, 0, 0, 6.283); c.stroke(); } }
  // under water (lift < 0.5): the surface veils the hands; rings around the wrists
  const sub = clamp(1 - lift * 2.2);
  if (sub > 0) { c.fillStyle = `rgba(70,96,88,${0.55 * sub})`; c.fillRect(0, 0, W, H);
    for (let k = 0; k < 3; k++) { const q = (T * 0.6 + k / 3) % 1; c.strokeStyle = `rgba(255,246,226,${0.5 * (1 - q) * sub})`; c.lineWidth = 3; c.beginPath(); c.ellipse(hx, hy + 120 * s, 260 + 260 * q, 60 + 60 * q, 0, 0, 6.283); c.stroke(); } }
  if (lift > 0 && lift < 1) { c.save(); c.globalAlpha = Math.sin(Math.PI * lift); const r = rng(SEED60 + 63); for (let k = 0; k < 24; k++) { const x = hx + (r() - 0.5) * 360 * s, y0 = hy - 60 * s + r() * 160 * s, L = 30 + r() * 80;
    c.strokeStyle = 'rgba(230,240,236,0.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y0); c.lineTo(x + (r() - 0.5) * 10, y0 + L); c.stroke(); } c.restore(); }
  const vg = c.createRadialGradient(W / 2, H * 0.5, H * 0.25, W / 2, H * 0.5, H * 0.75); vg.addColorStop(0, 'rgba(6,8,10,0)'); vg.addColorStop(1, 'rgba(6,8,10,0.55)'); c.fillStyle = vg; c.fillRect(0, 0, W, H);
}

// ---------- the chest (at-tabut): an acacia chest overlaid with gold, two carrying poles, a lid with a raised rim; glow = the tranquillity
// (sakina) as a soft light from the seam. No image on it. origin = bottom centre of the front face; s = scale
function ark60(c, x, y, s, T, o = {}) {
  T += 100; const gl = o.glow === undefined ? 0.6 : o.glow, dim = o.dim || 0;
  const gold = mix('#d8a848', '#3a3020', dim), gd = mix(gold, '#3a2208', 0.45), gl2 = mix(gold, '#fff4d0', 0.45);
  const w = 220, h = 100, dx = 46, dy = -30;   // front face w x h, depth offset of the top/side
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(10,6,4,0.25)'; c.beginPath(); c.ellipse(dx * 0.3, 6, w * 0.7, 16, 0, 0, 6.283); c.fill();
  if (gl > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, dx / 2, -h - 20, 330, '#ffe2a0', 0.32 * gl); c.restore(); }
  // the back pole (behind the box)
  c.strokeStyle = mix('#7a5a2a', '#1a1410', dim); c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(-w / 2 - 60 + dx, -24 + dy); c.lineTo(w / 2 + 60 + dx, -24 + dy); c.stroke();
  // side face (right) and top
  c.fillStyle = gd; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2 + dx, dy); c.lineTo(w / 2 + dx, dy - h); c.lineTo(w / 2, -h); c.closePath(); c.fill();
  // the front face
  const fg = c.createLinearGradient(-w / 2, 0, w / 2, 0); fg.addColorStop(0, mix(gold, '#5a3a10', 0.25)); fg.addColorStop(0.45, gl2); fg.addColorStop(0.7, gold); fg.addColorStop(1, mix(gold, '#5a3a10', 0.2));
  c.fillStyle = fg; c.fillRect(-w / 2, -h, w, h);
  c.strokeStyle = gd; c.lineWidth = 3; c.strokeRect(-w / 2 + 8, -h + 10, w - 16, h - 18);
  // engraved band: a row of rosettes and a zigzag (geometric only)
  for (let i = 0; i < 5; i++) { const px = -w / 2 + 26 + i * ((w - 52) / 4), py = -h / 2 + 4; c.strokeStyle = hexA(gd, 0.9); c.lineWidth = 2.2; c.beginPath(); c.arc(px, py, 13, 0, 6.283); c.stroke();
    for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(a) * 11, py + Math.sin(a) * 11); c.stroke(); } }
  c.strokeStyle = hexA(gd, 0.8); c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 16; i++) { const px = -w / 2 + 12 + i * (w - 24) / 16, py = -h + 22 + (i % 2) * 8; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
  c.beginPath(); for (let i = 0; i <= 16; i++) { const px = -w / 2 + 12 + i * (w - 24) / 16, py = -18 + (i % 2) * -8; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
  // feet
  c.fillStyle = gd; [-w / 2 + 14, w / 2 - 14].forEach(px => c.fillRect(px - 9, -2, 18, 10));
  // the lid: a slab a little larger, with a rim, the seam glowing
  const lh = 18; c.fillStyle = mix(gold, '#fff0c0', 0.25); c.beginPath(); c.moveTo(-w / 2 - 8, -h); c.lineTo(w / 2 + 8, -h); c.lineTo(w / 2 + 8 + dx, -h + dy); c.lineTo(-w / 2 - 8 + dx, -h + dy); c.closePath(); c.fill();
  c.fillStyle = gold; c.fillRect(-w / 2 - 8, -h - lh, w + 16, lh); c.fillStyle = gd; c.beginPath(); c.moveTo(w / 2 + 8, -h); c.lineTo(w / 2 + 8 + dx, -h + dy); c.lineTo(w / 2 + 8 + dx, -h + dy - lh); c.lineTo(w / 2 + 8, -h - lh); c.closePath(); c.fill();
  c.fillStyle = mix(gold, '#fff6dc', 0.5); c.beginPath(); c.moveTo(-w / 2 - 8, -h - lh); c.lineTo(w / 2 + 8, -h - lh); c.lineTo(w / 2 + 8 + dx, -h - lh + dy); c.lineTo(-w / 2 - 8 + dx, -h - lh + dy); c.closePath(); c.fill();
  c.strokeStyle = gd; c.lineWidth = 2; c.stroke();
  c.strokeStyle = `rgba(255,236,180,${0.7 * gl * (0.85 + 0.15 * Math.sin(T * 2))})`; c.lineWidth = 3.5; c.beginPath(); c.moveTo(-w / 2, -h + 1); c.lineTo(w / 2, -h + 1); c.lineTo(w / 2 + dx, -h + dy + 1); c.stroke();
  // the front pole through two rings
  c.fillStyle = gd; [-w / 2 + 30, w / 2 - 30].forEach(px => { c.beginPath(); c.ellipse(px, -26, 10, 13, 0, 0, 6.283); c.fill(); });
  const pg = c.createLinearGradient(0, -34, 0, -16); pg.addColorStop(0, mix('#c8a060', '#2a2018', dim)); pg.addColorStop(1, mix('#6a4a20', '#140e0a', dim)); c.fillStyle = pg;
  c.beginPath(); c.roundRect(-w / 2 - 70, -33, w + 140, 15, 7); c.fill();
  c.fillStyle = gold; [-w / 2 - 70, w / 2 + 62].forEach(px => c.fillRect(px, -34, 8, 17));
  // a glint sliding over the gold
  const gx = -w / 2 + ((T * 0.25) % 1.6) * w; c.save(); c.beginPath(); c.rect(-w / 2, -h - lh, w, h + lh); c.clip(); c.globalCompositeOperation = 'lighter';
  const sg = c.createLinearGradient(gx - 30, 0, gx + 30, 0); sg.addColorStop(0, 'rgba(255,250,230,0)'); sg.addColorStop(0.5, 'rgba(255,250,230,0.35)'); sg.addColorStop(1, 'rgba(255,250,230,0)'); c.fillStyle = sg; c.fillRect(gx - 30, -h - lh, 60, h + lh); c.restore();
  c.restore(); }
// the chest carried through the air by what is never seen: a column of soft light, rising sparks, a gentle sway
function arkSky60(c, x, y, s, T, a = 1, o = {}) { if (a <= 0) return; T += 100;
  c.save(); c.globalAlpha *= a; c.globalCompositeOperation = 'lighter';
  const cg = c.createLinearGradient(0, y - 1400 * s, 0, y + 40 * s); cg.addColorStop(0, 'rgba(255,236,190,0)'); cg.addColorStop(0.6, 'rgba(255,236,190,0.07)'); cg.addColorStop(1, 'rgba(255,236,190,0.12)');
  c.fillStyle = cg; c.beginPath(); c.ellipse(x, y - 500 * s, 210 * s, 980 * s, 0, 0, 6.283); c.fill();
  glow(c, x, y - 60 * s, 380 * s, '#fff0c8', 0.3);
  const r = rng(SEED60 + 70); for (let i = 0; i < 26; i++) { const q = (T * 0.12 + r()) % 1, px = x + (r() - 0.5) * 300 * s + Math.sin(T + i) * 10 * s, py = y + 60 * s - q * 800 * s;
    c.fillStyle = `rgba(255,240,200,${0.6 * Math.sin(Math.PI * q)})`; c.beginPath(); c.arc(px, py, (2 + r() * 3) * s, 0, 6.283); c.fill(); }
  c.restore();
  c.save(); c.globalAlpha *= a; const sw = Math.sin(T * 0.9) * 0.025; c.translate(x, y + Math.sin(T * 1.2) * 8 * s); c.rotate(sw); ark60(c, 0, 0, s, T, o); c.restore(); }

// ---------- the battlefield: the plain with Jalut's army on the right, the small band of believers on the left
// o: z cx cy shake; sky/to/k; fear 0..1 (the hearts falter: the believers lean back, the giant's shadow); dua 0..1; arm (Talut's raised arm);
//    daw {x, sling 0..1 spin, released, step}; stone q; hit k; fall 0..1; flee 0..1 (the army turns and runs off to the right); after; light; dust; dark
const GX60 = 800, GYB60 = 1540;
const hB60 = y => Math.max(14, (y - 1200) * 0.7);
function battle60(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1300 : o.cy, nt = o.night || 0;
  sky40(c, o.sky || 'day', o.to || null, o.k || 0);
  cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const hz = mix(o.haze || '#f0d8b8', '#1c2440', nt);
  depth40(c, 0.04, cx, cy, () => { const sn = o.sun === undefined ? { x: 300, y: 860, a: 0.6 } : o.sun; if (sn && sn.a > 0) bigSun30(c, sn.x, sn.y, 40, '#fff0c8', sn.a); cloudBank(c, T, 520, 6, '#fff4e4', 0.12, SEED60 + 80, 7); });
  depth40(c, 0.1, cx, cy, () => { ridgeW(c, 1150, 110, 0.002, SEED60 + 81, mix('#9a90a8', '#141a2e', nt)); hazeW(c, 1180, 200, hz, 0.55); });
  depth40(c, 0.22, cx, cy, () => { ridgeW(c, 1235, 60, 0.0034, SEED60 + 82, mix('#8a8a62', '#121812', nt));
    const r = rng(SEED60 + 83); for (let i = 0; i < 50; i++) { const x = -1200 + r() * 3400, y = ridgeY(x, 1235, 60, 0.0034, SEED60 + 82) + 10 + r() * 40; oliveTree(c, x, y, 0.1 + r() * 0.05, mix('#5a6a40', '#0c120c', nt), mix('#3a4628', '#060806', nt), 0); }
    hazeW(c, 1260, 90, hz, 0.4); });
  plain(c, 1270, T, { col: mix('#a89060', '#1a1a20', nt * 0.8), seed: SEED60 + 84, n: 220 });
  // Jalut's army: far ranks (tiny) and two nearer rows, on the right
  const fl = clamp(o.flee || 0), fd = fl * 900;
  if (!o.after) { ranks31(c, T, { gy: () => 1300, x0: 470, x1: 1700, rows: 4, n: 26, h: 34, dy: 22, dir: fl > 0 ? 1 : -1, dist: fl > 0 ? fd * 0.6 : 0, flags: true, light: 0.8 });
    if (o.dust !== false) dust31(c, T, 900, 1290, 1.2, 0.7); }
  const it = [], push = (y, fn) => it.push({ y, fn });
  if (!o.after) {
    [[1400, 9, 560, 1300, 150], [1470, 8, 600, 1260, 190]].forEach(([y, n, x0, x1, h], j) => push(y, cc => enemyRanks(cc, T, x0 + fd, x1 + fd, y, h, n, SEED60 + 90 + j, { dir: fl > 0.05 ? 1 : -1, light: 0.62, f: fl > 0.05 ? (i => ({ walk: stepOf(fd, h) + i * 0.3 })) : null })));
    [[640, 1340], [1080, 1350]].forEach(([x, y], j) => push(y + 1, cc => banner(cc, x + fd * 0.8, y, 0.42, T, j ? '#5a1e1a' : '#3a2a2a', j, 0.8)));
    const gf = clamp(o.fall || 0); push(GYB60, cc => { giant(cc, { x: GX60, y: GYB60, h: 560, dir: -1, t: T, fall: gf, light: 0.78 }); if (gf > 0.6) bigDust(cc, T, GX60 - 280, GYB60, 0.5, (gf - 0.6) * 2.5, SEED60 + 95); });
  } else after31(c, T, 1, () => 1500, nt);
  // the believers: a small band on the left, facing the army
  const fear = o.fear || 0, dua = o.dua || 0;
  const BAND = [[-30, 1700, 0], [90, 1660, 3], [-140, 1640, 5], [200, 1720, 2], [30, 1790, 6], [250, 1630, 4], [-100, 1780, 7], [140, 1840, 1]];
  BAND.forEach(([x, y, p], i) => push(y, cc => { const h = hB60(y), back = fear * (i % 2 ? 1 : 0.4);
    lean(cc, x, y, -back * 0.09, () => soldier60(cc, p, { x: x - back * 20, y, h, dir: 1, t: T + i * 1.3, light: o.bandLight || 0.95, dua: dua > 0.5, armUp: o.cheer ? 0.6 + 0.3 * Math.sin(T * 3 + i) : 0 })); }));
  if (o.talut !== false) { const ty = 1700, tx = 340; push(ty, cc => talut60(cc, T, { x: tx, y: ty, h: hB60(ty) * 1.08, dir: 1, armUp: o.arm || 0, dua: dua > 0.5, glowK: o.talutGlow || 0 })); }
  if (o.daw) { const D = o.daw, dy = D.y || 1680, h = hB60(dy) * 0.96, f = { x: D.x === undefined ? 500 : D.x, y: dy, h, dir: 1, t: T, walk: D.walk === undefined ? null : D.walk, armUp: D.sling ? 1 : 0, dua: D.dua, light: 1.1 };
    push(dy + 1, cc => { fig(cc, DAW60, f); if (D.sling !== undefined) { const [hx, hy] = handOf(f); slingFx(cc, hx, hy - 10, h / 300, T, { spin: D.sling, released: D.released, tilt: 0.36 }); } }); }
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.stone) { const s0 = o.stone; stoneFx(c, s0.x0, s0.y0, s0.x1, s0.y1, s0.q, 1.4); }
  if (o.hit) impact(c, o.hit.x, o.hit.y, o.hit.k, 1.4);
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 9, bc => { shrub(bc, cx - 560 / z, cy + 1000 / z, 3.6 / z, mix('#6a6a30', '#0c0c10', nt), T, SEED60 + 97); boulder(bc, cx + 600 / z, cy + 1060 / z, 340 / z, 130 / z, mix('#8a7052', '#141218', nt * 0.8), SEED60 + 98); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.light) (Array.isArray(o.light) ? o.light : [o.light]).forEach(l => lightFromAbove(c, T, l.x, l.a, l.w || 380));
  if (fear > 0) { const g = c.createLinearGradient(W, 0, 0, 0); g.addColorStop(0, `rgba(8,8,16,${0.35 * fear})`); g.addColorStop(1, 'rgba(8,8,16,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  if (o.dark) { c.fillStyle = `rgba(4,6,12,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.52, H * 0.3, W / 2, H * 0.52, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.34)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the camp of the exiles on the plateau (holy55): the elders around the prophet; Talut among them; the chest landing
// o (holy55 options +): sam {x, y, armUp, reach, dir}; talut {x, y, walk, dir, glowK, crownA}; crowd {...crowd55 options}; ark {x, y, s, a, glow}
function exile60(c, T, o = {}) {
  holy55(c, T, NX60(o, { items: push => {
    if (o.crowd !== false) crowd55(push, T, NX60({ two: false }, o.crowd || {}));
    if (o.sam) { const S = NX60({ x: 760, y: 1640, dir: -1 }, o.sam); push(S.y, cc => fig(cc, SAM60, { x: S.x, y: S.y, h: hS55(S.y), dir: S.dir, t: T + 7, light: 1.05, wind: 0.5, armUp: S.armUp || 0, reach: S.reach || 0, dua: !!S.dua, staff: !S.armUp && !S.reach && !S.dua })); }
    if (o.talut) { const Tt = NX60({ x: 640, y: 1700, dir: -1 }, o.talut); push(Tt.y, cc => talut60(cc, T, NX60(Tt, { h: hS55(Tt.y) * 1.12 }))); }
    if (o.ark) { const A = o.ark; push(A.y, cc => arkSky60(cc, A.x, A.y, A.s || 0.7, T, A.a === undefined ? 1 : A.a, { glow: A.glow })); }
    if (o.items) o.items(push); } }));
}

// ---------- markers
// the four stages of the story (the marker that moves forward): n = how many are lit (fractional = the last fades in)
function stages60(c, n, a, y = 1690) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  const L = ['LE ROI', 'LE COFFRE', 'LE FLEUVE', 'JALOUT'], gap = 236, x0 = W / 2 - 1.5 * gap;
  c.fillStyle = 'rgba(8,8,16,0.42)'; c.beginPath(); c.roundRect(x0 - 110, y - 40, 3 * gap + 220, 104, 26); c.fill();
  c.strokeStyle = 'rgba(251,231,198,0.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + 3 * gap, y); c.stroke();
  c.strokeStyle = '#f6c453'; c.lineWidth = 4; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + clamp((n - 1) / 3) * 3 * gap, y); c.stroke();
  L.forEach((s, i) => { const k = clamp(n - i), x = x0 + i * gap; c.fillStyle = '#1a1410'; c.beginPath(); c.arc(x, y, 16, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(251,231,198,0.7)'; c.lineWidth = 3; c.stroke();
    if (k > 0) { c.fillStyle = hexA('#f6c453', k); c.beginPath(); c.arc(x, y, 12 * k, 0, 6.283); c.fill(); }
    textGlow(c, s, x, y + 46, '700 26px Lora', k > 0.5 ? '#f6c453' : '#fbe7c6', 0.92, '#000', 8); });
  c.restore(); }
// the three guesses of the question
function guess60(c, ks, a, y = 640) { if (a <= 0) return; const L = ['MILLE ?', 'CINQ CENTS ?', 'TROIS CENTS ?'];
  L.forEach((s, i) => { const k = clamp(ks[i]); if (k <= 0) return; textGlow(c, s, W / 2, y + i * 92, '700 64px Lora', i === 2 ? '#f6c453' : '#fff6e0', a * k, '#000', 22); }); }
// the count of those who crossed: 0 -> 310 and « + » (Bukhari 3957: « three hundred and ten and some »)
function count60(c, k, a, y = 620) { if (a <= 0) return; const n = Math.round(310 * ease(clamp(k)));
  textS(c, String(n) + (k >= 1 ? ' ET QUELQUES' : ''), y, a, `700 ${k >= 1 ? 88 : 120}px Lora`, k >= 1 ? 88 : 120, '#f6c453', 22); }

// ---------- the hero frame (first and last image): golden hour on the Jordan; the soldiers kneeling to drink along our bank, Talut standing
// upright on the bank with his crown, a few standing apart; the sun's glitter on the water
function hero60(c, T, o = {}) {
  jordan60(c, T, NX60({ z: 1.12, cx: 470, cy: 1440, drink: {}, talut: { x: 200, y: 1800, dir: 1, glowK: 0.4 + 0.6 * (o.lit || 0) },
    stand: [[300, 1520, 1, 1, 1], [380, 1600, 4, 1, 0]], light: { x: 220, a: 0.06 + 0.12 * (o.lit || 0), w: 300 } }, o)); }
function hookTexts60(c, a, k2 = 1) { if (a <= 0) return; quote60(c, 'UN ROI A INTERDIT', 'DE BOIRE AU FLEUVE…', a, 260, 76, 80, k2); seriesTag60(c, a); }
