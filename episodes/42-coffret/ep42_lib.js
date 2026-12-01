
// =====================================================================================================================
// ---------- episode 42: the baby Moussa and the chest on the river (Al-Qasas 4-13, Ta-Ha 37-40) · « Histoires du Coran »
// The baby Moussa is a future prophet: only a white swaddled bundle and a soft light, never a face. His mother (indigo, dark veil),
// his sister (a girl in ochre), Asiya the wife of Pharaoh (teal and gold, dark veil), the maids, the nurses, Pharaoh (nemes) and the
// soldiers are faceless. Allah is never depicted (light, calligraphy). The killing of the newborns is never shown: torches passing in
// the night, a lamp put out. « the Nile », « Asiya opened the chest » = according to the exegetes.
// Central set: the Nile in front of the mother's house (dawn, day, golden hour, dusk, night), revisited in most scenes;
// recurring motif: the chest floating with a light in its seam, and the sister following along the bank among the papyrus;
// marker that moves forward: the river map MAISON -> PALAIS (and back), and the two promises of Al-Qasas 7 (« We will return him »).
const SEED42 = 4200, HZ42 = 1060, FB42 = 1118;
const NX42 = (...a) => Object.assign({}, ...a);
const nbY42 = x => 1700 + 14 * Math.sin(x * 0.004 + 0.6) + 6 * Math.sin(x * 0.011 + 2.1); // the near bank edge (water above, mud below)
const hY42 = y => Math.max(30, (y - 1040) * 0.62); // standing height of an adult by depth on the near bank
const bS42 = y => (y - 1040) / 600; // scale of the chest / papyrus by depth on the water
const depthX42 = (c, f, cx, fn) => { c.save(); c.translate((cx - 540) * (1 - f), 0); fn(); c.restore(); }; // horizontal parallax inside a cam()
const MOTHER42 = { robe: '#2e3e6a', wrap: '#2a2234', skin: '#a8714f', trim: '#c9a35a', band: '#c9a35a', inner: '#5a6688', covered: true, agal: false };
const SISTER42 = { robe: '#a0622e', wrap: '#3a2a26', skin: '#b07a58', trim: '#e0b060', band: '#e0b060', inner: '#d8c4a0', covered: true, agal: false, child: true };
const ASIYA42 = { robe: '#1f5a62', wrap: '#2c2440', skin: '#b4805c', trim: '#e6c060', band: '#e6c060', inner: '#d8ccb0', covered: true, agal: false };
const MAIDS42 = [{ robe: '#b8a27a', wrap: '#4a3a30', skin: '#a8714f', trim: '#7a5a3a', inner: '#e0d4bc', covered: true, agal: false },
  { robe: '#8a6a52', wrap: '#3a2e2a', skin: '#94664a', trim: '#c8a060', inner: '#dccfb6', covered: true, agal: false }];
const NURSES42 = [{ robe: '#6a3a4a', wrap: '#2e2230', skin: '#9a6a4c', trim: '#c09060', inner: '#c8b4a8', covered: true, agal: false },
  { robe: '#4a5a3a', wrap: '#2a2a22', skin: '#b07a58', trim: '#a8a070', inner: '#ccc6a8', covered: true, agal: false },
  { robe: '#7a5a2a', wrap: '#3a2c1e', skin: '#8f5f42', trim: '#d8a850', inner: '#d6c6a0', covered: true, agal: false }];

// ---------- the chest (al-tabut, Ta-Ha 39): acacia planks, dark seams (sealed with pitch, according to the exegetes), a lid.
// origin = bottom centre of the front face. o.lid 0 closed .. 1 open (hinged at the back); o.glow = the light of the baby inside (never a face)
function chest42(c, x, y, s, T, o = {}) {
  T += 100; const dim = o.dim || 0, lid = clamp(o.lid || 0), gl = o.glow === undefined ? 0.5 : o.glow;
  const wood = mix('#8a5a30', '#24202a', dim * 0.8), dk = mix(wood, '#1a0a04', 0.5), lt = mix(wood, '#ffe0b0', 0.28), pitch = mix('#2a1a10', '#08060a', dim);
  const w = 180, h = 70, d = 34, inset = 16;
  c.save(); c.translate(x, y); c.scale(s, s); if (o.rot) c.rotate(o.rot);
  const top = () => { c.beginPath(); c.moveTo(-w / 2, -h); c.lineTo(w / 2, -h); c.lineTo(w / 2 - inset, -h - d); c.lineTo(-w / 2 + inset, -h - d); c.closePath(); };
  // the open top: the dark inside, the swaddled baby lying in it, its light
  if (lid > 0.02) { top(); c.fillStyle = mix('#2a160a', '#0a0608', dim); c.fill();
    c.save(); top(); c.clip(); bundle(c, 6, -h - d * 0.5 + 2, 1.15, 0, 0); c.restore();
    if (gl > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, -20, -h - d * 0.5, 150, '#fff2cc', 0.5 * gl * lid); glow(c, -20, -h - d * 0.5, 50, '#ffffff', 0.5 * gl * lid); c.restore(); } }
  // the front face (planks, pitch seams, nails, a rope handle)
  const g = c.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, lt); g.addColorStop(0.45, wood); g.addColorStop(1, dk);
  c.fillStyle = g; c.beginPath(); c.moveTo(-w / 2, -h); c.lineTo(w / 2, -h); c.lineTo(w / 2 - 4, 0); c.lineTo(-w / 2 + 4, 0); c.closePath(); c.fill();
  c.strokeStyle = hexA(pitch, 0.85); c.lineWidth = 3; for (let k = 1; k < 4; k++) { const yy = -h + k * h / 4; c.beginPath(); c.moveTo(-w / 2 + 2, yy); c.lineTo(w / 2 - 2, yy); c.stroke(); }
  c.strokeStyle = hexA(lt, 0.35); c.lineWidth = 1.2; for (let k = 1; k < 4; k++) { const yy = -h + k * h / 4 + 2.5; c.beginPath(); c.moveTo(-w / 2 + 4, yy); c.lineTo(w / 2 - 4, yy); c.stroke(); }
  c.fillStyle = mix(wood, '#1a0a04', 0.3); c.fillRect(-w / 2 + 10, -h, 12, h); c.fillRect(w / 2 - 22, -h, 12, h); // corner battens
  c.fillStyle = '#c8a060'; [-w / 2 + 16, w / 2 - 16].forEach(nx => [-h + 10, -h / 2, -8].forEach(ny => { c.beginPath(); c.arc(nx, ny, 2.2, 0, 6.283); c.fill(); }));
  c.strokeStyle = '#7a6040'; c.lineWidth = 3; c.beginPath(); c.arc(0, -h * 0.52, 12, 0.2, Math.PI - 0.2); c.stroke(); // rope handle
  // the lid: closed = covers the top (light leaks through the seam); opening = swings up around the back edge
  const th = lid * 1.95, hingeY = -h - d, fy = hingeY + d * Math.cos(th) - 100 * Math.sin(th), lw = w + 8, lw2 = lw - 2 * inset;
  const lidCol = mix(wood, '#ffe8c0', 0.16), lidIn = mix(wood, '#1a0a04', 0.25);
  c.fillStyle = Math.cos(th) > 0 ? lidCol : lidIn; c.beginPath(); c.moveTo(-lw2 / 2, hingeY); c.lineTo(lw2 / 2, hingeY);
  c.lineTo(lw / 2 * lerp(1, 0.94, lid), fy); c.lineTo(-lw / 2 * lerp(1, 0.94, lid), fy); c.closePath(); c.fill();
  c.strokeStyle = hexA(pitch, 0.6); c.lineWidth = 2; c.beginPath(); for (let k = 1; k < 4; k++) { const q = k / 4; c.moveTo(lerp(-lw2 / 2, -lw / 2, q), lerp(hingeY, fy, q)); c.lineTo(lerp(lw2 / 2, lw / 2, q), lerp(hingeY, fy, q)); } c.stroke();
  if (lid < 0.3) { c.fillStyle = mix(wood, '#1a0a04', 0.15); c.fillRect(-lw / 2, fy - 1, lw, 9); // lid edge over the front
    const seam = gl * (1 - lid / 0.3) * (0.85 + 0.15 * Math.sin(T * 2.1));
    if (seam > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(255,236,190,${0.75 * seam})`; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-w / 2 + 8, fy + 9); c.lineTo(w / 2 - 8, fy + 9); c.stroke();
      glow(c, 0, fy + 8, 120, '#ffe6b0', 0.32 * seam); c.restore(); } }
  c.restore();
}
// the chest afloat: bobbing, slight roll, the bottom third under water (tinted by the local water colour), ripples, reflection
function floatChest42(c, x, y, s, T, o = {}) {
  T += 100; const bob = Math.sin(T * 1.6 + x * 0.01) * 3 * s, rot = Math.sin(T * 1.1 + x * 0.02) * 0.03 + (o.rot || 0), wc = o.wc || '#5a6a60';
  c.save(); c.globalAlpha *= 0.35; c.fillStyle = mix(wc, '#000000', 0.5); c.beginPath(); c.ellipse(x, y + 8 * s, 104 * s, 14 * s, 0, 0, 6.283); c.fill(); c.restore(); // dark reflection
  chest42(c, x, y + 24 * s + bob, s, T, Object.assign({}, o, { rot }));
  c.fillStyle = hexA(wc, 0.82); c.beginPath(); c.moveTo(x - 110 * s, y + bob * 0.3); for (let k = 0; k <= 12; k++) { const q = k / 12, xx = x - 110 * s + q * 220 * s; c.lineTo(xx, y + Math.sin(q * 9 + T * 3) * 1.6 * s + bob * 0.3); }
  c.lineTo(x + 110 * s, y + 34 * s); c.lineTo(x - 110 * s, y + 34 * s); c.closePath(); c.fill();
  c.strokeStyle = `rgba(255,248,230,${0.55 * (o.light === undefined ? 1 : o.light)})`; c.lineWidth = 2 * s; c.beginPath(); c.moveTo(x - 92 * s, y + bob * 0.3); c.lineTo(x + 92 * s, y + bob * 0.3); c.stroke();
  for (let k = 0; k < 3; k++) { const ph = (T * 0.45 + k / 3) % 1; c.strokeStyle = `rgba(255,248,230,${0.35 * (1 - ph) * (o.light === undefined ? 1 : o.light)})`; c.lineWidth = 1.6 * s;
    c.beginPath(); c.ellipse(x, y + 3 * s, (100 + ph * 120) * s, (10 + ph * 14) * s, 0, 0, 6.283); c.stroke(); }
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y + 10 * s, 90 * s, '#ffe6b0', 0.18 * o.glow); c.restore(); } // its light on the water
}

// ---------- papyrus (clump of tall stems with umbrella heads), water-lily pads
function papyrus42(c, x, y, s, T, seed, o = {}) {
  T += 100; const r = rng(seed), nt = o.dim || 0, n = o.n || 9, wind = o.wind === undefined ? 1 : o.wind;
  const stemC = mix('#4e6a2e', '#121820', nt * 0.85), headC = mix('#86a04a', '#18221e', nt * 0.85), headL = mix('#c0d078', '#26302a', nt * 0.85);
  c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round';
  const st = []; for (let i = 0; i < n; i++) { const bx = (r() - 0.5) * 80, hh = 210 + r() * 170; st.push({ bx, hh, lean: (r() - 0.5) * 0.3 + bx / 80 * 0.35, ph: r() * 6, hr: 26 + r() * 18, k: r() }); }
  st.sort((a, b) => a.k - b.k);
  st.forEach(p => { const sw = Math.sin(T * 0.9 + p.ph) * 7 * wind, tx = p.bx + Math.sin(p.lean) * p.hh + sw, ty = -p.hh * Math.cos(p.lean);
    c.strokeStyle = p.k > 0.5 ? stemC : mix(stemC, '#000000', 0.25); c.lineWidth = 5; c.beginPath(); c.moveTo(p.bx, 0); c.quadraticCurveTo(p.bx + (tx - p.bx) * 0.25, ty * 0.5, tx, ty); c.stroke();
    c.strokeStyle = p.k > 0.5 ? headL : headC; c.lineWidth = 1.7;
    for (let j = 0; j < 24; j++) { const a = -Math.PI / 2 + (j / 23 - 0.5) * 3.2, L = p.hr * (0.78 + 0.22 * Math.sin(j * 2.3 + p.ph));
      const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.65 + L * 0.42; c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(a) * L * 0.55, ty + Math.sin(a) * L * 0.6 - 7, ex, ey); c.stroke(); }
    c.fillStyle = headC; c.beginPath(); c.arc(tx, ty, 3.5, 0, 6.283); c.fill(); });
  c.fillStyle = mix('#3e5426', '#0e1216', nt * 0.85); c.beginPath(); c.ellipse(0, -4, 48, 12, 0, 0, 6.283); c.fill(); // sheaths at the base
  c.restore();
}
function lily42(c, x, y, s, flower, nt = 0) { c.save(); c.translate(x, y); c.scale(s, s * 0.42);
  c.fillStyle = mix('#4a6a2a', '#101818', nt * 0.85); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 30, 0.3, 6.0); c.closePath(); c.fill();
  c.fillStyle = hexA(mix('#9ab060', '#1a2420', nt * 0.85), 0.5); c.beginPath(); c.arc(-6, -6, 16, 0, 6.283); c.fill(); c.restore();
  if (flower) { c.save(); c.translate(x + 8 * s, y - 4 * s); c.scale(s, s); [[-10, -0.5], [0, 0], [10, 0.5], [-5, -0.25], [5, 0.25]].forEach(([dx, a]) => { c.fillStyle = mix(a === 0 ? '#e8eef8' : '#a8b8e8', '#2a3040', nt * 0.85);
    c.save(); c.rotate(a); c.beginPath(); c.ellipse(0, -10, 5, 13, 0, 0, 6.283); c.fill(); c.restore(); }); c.fillStyle = '#f0d060'; c.beginPath(); c.arc(0, -2, 3, 0, 6.283); c.fill(); c.restore(); } }

// ---------- water colours (far -> near) by sky
const WCOL42 = { day: ['#bccccc', '#7a9a90', '#3a5a54'], gold: ['#f2d0a0', '#a8906c', '#46463c'], dusk: ['#d89a86', '#7a6070', '#232838'],
  night: ['#2a3452', '#141c30', '#070a14'], dawn: ['#ecc6b2', '#9a9aa6', '#32465a'], grey: ['#c8c8c4', '#8a9090', '#3a4448'] };
function wcol42(o, q) { const A = WCOL42[o.sky || 'gold'], B = o.to ? WCOL42[o.to] : null, k = clamp(o.k || 0), p = i => B ? mix(A[i], B[i], k) : A[i];
  return q < 0.5 ? mix(p(0), p(1), clamp(q * 2)) : mix(p(1), p(2), clamp((q - 0.5) * 2)); }
const WY0 = FB42, WY1 = 1820, wq42 = y => clamp((y - WY0) / (WY1 - WY0));
function water42(c, T, o) {
  T += 100; const nt = o.night || 0;
  const g = c.createLinearGradient(0, WY0, 0, WY1); [0, 0.25, 0.5, 0.75, 1].forEach(q => g.addColorStop(q, wcol42(o, q)));
  c.fillStyle = g; c.fillRect(-2600, WY0, 6300, WY1 - WY0 + 300);
  const rc = mix(wcol42(o, 0), '#1a2418', 0.55), rg = c.createLinearGradient(0, WY0, 0, WY0 + 50); rg.addColorStop(0, hexA(rc, 0.75)); rg.addColorStop(1, hexA(rc, 0));
  c.fillStyle = rg; c.fillRect(-2600, WY0, 6300, 50); // the far bank mirrored in the river
  const r = rng(SEED42 + 30), flow = o.flow === undefined ? 34 : o.flow, span = 6300, col = nt > 0.5 ? '190,205,240' : '255,248,230';
  for (let i = 0; i < 280; i++) { const q = Math.pow(r(), 1.25), y = WY0 + 8 + q * (WY1 - WY0), L = 14 + q * 130 * (0.4 + r()), x = ((r() * span + T * flow * (0.25 + q)) % span) - 2600, sh = 0.5 + 0.5 * Math.sin(T * (0.8 + r() * 1.6) + i);
    c.strokeStyle = `rgba(${col},${(0.05 + 0.2 * q) * sh})`; c.lineWidth = 0.8 + q * 2.6; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + L / 2, y - 1.5 - q * 2, x + L, y); c.stroke(); }
  if (o.glit && o.glit.a > 0) { const gx = o.glit.x, a = o.glit.a; c.save(); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 170; i++) { const q = Math.pow(r(), 1.1), y = WY0 + 4 + q * (WY1 - WY0), sp = 24 + q * 230, x = gx + (r() - 0.5) * sp * 2, l = 6 + q * 50, f = 1 - Math.abs(x - gx) / (sp * 1.05);
      if (f <= 0) continue; c.fillStyle = `rgba(${o.glit.col || '255,232,180'},${a * 0.6 * f * Math.pow(Math.sin(T * (1.5 + r() * 2) + i * 1.7), 2)})`; c.fillRect(x, y, l, 1.5 + q * 2.5); } c.restore(); }
}

// ---------- the palace of Pharaoh (two pylons, the gate, a colonnade, obelisks, masts with pennants, palms behind). origin = base centre
function palace42(c, x, y, s, T, o = {}) {
  const dim = o.dim || 0, stone = mix('#dcbc8c', '#2c2a3a', dim * 0.8), pc = mix('#4e6a34', '#141a1c', dim * 0.85);
  c.save(); c.translate(x, y); c.scale(s, s);
  for (let i = 0; i < 10; i++) datePalm(c, -700 + i * 155 + (i % 2) * 30, -30, 1.05 + (i % 3) * 0.14, pc, T, 4230 + i);
  c.fillStyle = mix(stone, '#1a0c06', 0.12); c.fillRect(-600, -300, 1200, 300); c.fillStyle = mix(stone, '#000000', 0.3); c.fillRect(-600, -300, 1200, 12);
  c.fillStyle = '#3a6a72'; c.fillRect(-600, -288, 1200, 10); c.fillStyle = '#d8a850'; c.fillRect(-600, -278, 1200, 5);
  for (let i = 0; i < 14; i++) { const cx2 = -580 + i * 89; if (Math.abs(cx2) < 380) continue; egColumn39(c, cx2, 0, 26, 290, stone); }
  obelisk39(c, -470, 0, 48, 440, stone); obelisk39(c, 470, 0, 48, 440, stone);
  mast39(c, -350, 0, 600, T, '#c8503a', 1.1); mast39(c, 90, 0, 600, T, '#3a6a72', 1.1);
  pylon39(c, -215, 0, 300, 480, stone, 4211); pylon39(c, 215, 0, 300, 480, stone, 4212);
  c.fillStyle = mix(stone, '#1a0c06', 0.08); c.fillRect(-72, -330, 144, 330); // the gate
  c.fillStyle = mix('#2a1a10', '#06060a', dim); c.fillRect(-46, -262, 92, 262);
  if (o.lamp) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -110, 160, '#ffb060', 0.45 * o.lamp); c.restore(); c.fillStyle = hexA('#ffc070', 0.55 * o.lamp); c.fillRect(-40, -250, 80, 250); }
  c.fillStyle = mix(stone, '#000000', 0.2); c.fillRect(-88, -352, 176, 26); c.fillStyle = '#d8a850'; c.fillRect(-88, -330, 176, 5);
  c.fillStyle = mix(stone, '#ffffff', 0.1); c.fillRect(-700, 0, 1400, 30); c.fillStyle = mix(stone, '#000000', 0.32); c.fillRect(-700, 26, 1400, 10);
  c.restore();
}
// ---------- the far bank: a strip of land with palm groves, a village and (downstream) the palace
function farBank42(c, T, o, dim) {
  const land = mix('#9a8a58', '#1c1c26', dim * 0.85), pc = mix('#4e6a34', '#121820', dim * 0.85);
  c.fillStyle = land; c.beginPath(); c.moveTo(-2600, FB42 + 220); for (let x = -2600; x <= 3700; x += 30) c.lineTo(x, FB42 - 12 + 4 * Math.sin(x * 0.01)); c.lineTo(3700, FB42 + 220); c.closePath(); c.fill();
  const r = rng(SEED42 + 40), px = o.palace ? o.palace.x : 99999;
  if (o.palace) palace42(c, px, FB42 - 6, o.palace.s || 0.3, T, { dim, lamp: o.palace.lamp || 0 });
  for (let i = -36; i < 52; i++) { const x = i * 68 + r() * 40, s = 0.22 + r() * 0.09, sd = SEED42 + 50 + i; if (Math.abs(x - px) < 260 * (o.palace ? o.palace.s / 0.3 : 1)) continue;
    datePalm(c, x, FB42 - 8 + r() * 6, s, mix(pc, '#7a8a5a', r() * 0.25), T, sd); }
  if (o.village !== false) { const rv = rng(SEED42 + 41); for (let i = 0; i < 9; i++) { const x = -520 + i * 92 + rv() * 30, w = 54 + rv() * 30, hh = 34 + rv() * 22;
    house(c, x, FB42 - 4 + rv() * 4, w, hh, mix(mix('#c8a478', '#b0906a', rv()), '#2a2836', dim * 0.85), { lamp: (o.lamp || 0) * (rv() > 0.4 ? 1 : 0.3), t: T + 100 + i }); } }
  c.fillStyle = hexA(mix('#3a3a24', '#0a0a10', dim), 0.5); c.fillRect(-2600, FB42 - 4, 6300, 8); // the bank lip
}
// ---------- the near bank: wet mud edge, grass, reeds, pebbles
function bank42(c, T, o, dim) {
  const top = mix('#7a6a44', '#1c1a22', dim * 0.85), bot = mix('#3a2e1e', '#0a0a10', dim * 0.85);
  const g = c.createLinearGradient(0, 1680, 0, 2400); g.addColorStop(0, top); g.addColorStop(1, bot);
  c.fillStyle = g; c.beginPath(); c.moveTo(-2600, 2900); for (let x = -2600; x <= 3700; x += 20) c.lineTo(x, nbY42(x)); c.lineTo(3700, 2900); c.closePath(); c.fill();
  c.strokeStyle = hexA(mix('#2a1e12', '#05050a', dim), 0.7); c.lineWidth = 5; c.beginPath(); for (let x = -2600; x <= 3700; x += 20) x === -2600 ? c.moveTo(x, nbY42(x) + 3) : c.lineTo(x, nbY42(x) + 3); c.stroke();
  c.strokeStyle = hexA(mix('#fff0d0', '#8090b0', dim), 0.28); c.lineWidth = 2; c.beginPath(); for (let x = -2600; x <= 3700; x += 20) x === -2600 ? c.moveTo(x, nbY42(x) - 2) : c.lineTo(x, nbY42(x) - 2); c.stroke();
  const r = rng(SEED42 + 60); c.lineCap = 'round';
  for (let i = 0; i < 900; i++) { const x = -1400 + r() * 3900, q = Math.pow(r(), 1.5), y = nbY42(x) + 8 + q * 600, hh = 6 + q * 34, b = (r() - 0.5) * 10 + Math.sin(T * 1.2 + x * 0.02) * 2 * (o.wind === undefined ? 1 : o.wind);
    c.strokeStyle = hexA(mix(mix(r() > 0.5 ? '#8a9a44' : '#5a6a2a', '#a08a5a', 0.25), '#161a1c', dim * 0.85), 0.75); c.lineWidth = 1.2 + q * 2.2; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + b * 0.3, y - hh * 0.6, x + b, y - hh); c.stroke(); }
  for (let i = 0; i < 70; i++) { const x = -1400 + r() * 3900, q = Math.pow(r(), 1.4), y = nbY42(x) + 14 + q * 560, sz = 3 + q * 14;
    c.fillStyle = hexA(mix(r() > 0.5 ? '#2a1e14' : '#d8c8a0', '#101018', dim * 0.85), 0.45); c.beginPath(); c.ellipse(x, y, sz, sz * 0.42, 0, 0, 6.283); c.fill(); }
  for (let x = -2200; x < 3400; x += 260) { const xx = x + (rng(Math.round(x + 5000))() - 0.5) * 120; reeds(c, xx, xx + 120, nbY42(xx + 60) + 4, 90, mix('#5a6a34', '#141a1c', dim * 0.85), T + 100, Math.round(xx + 3000)); }
}
// the papyrus clumps on the river (far side small, near side tall), lily pads near the bank
const PAP42 = (() => { const L = [], r = rng(SEED42 + 70);
  for (let x = -2400; x < 3600; x += 150 + r() * 120) L.push({ x, y: FB42 + 12 + r() * 16, seed: SEED42 + 100 + L.length });
  [-1180, -820, -470, -140, 130, 860, 1190, 1520, 1880, 2260, 2640, 3000].forEach(x => L.push({ x: x + (r() - 0.5) * 60, y: nbY42(x) - 10 - r() * 14, seed: SEED42 + 200 + L.length, near: true }));
  return L; })();
const LILY42 = (() => { const L = [], r = rng(SEED42 + 71); for (let i = 0; i < 34; i++) { const x = -1600 + r() * 4600, y = 1560 + r() * 110; L.push([x, y, 0.6 + r() * 0.6, r() > 0.75]); } return L; })();

// ---------- the Nile in front of the mother's house (central set)
// o: z cx cy shake; sky/to/k; night (0..1 lights, stars); sunA sunX sunY; moon; palace {x, s, lamp}; village; lamp (far lamps); house {x, y, w, h, lamp};
//    chests [{x, y, s, lid, glow}]; items(push) sorted by y; hide [[x, y, s]] = papyrus on the bank in front of people; fg; post; light {x, a, w}; vision; tint; dark; flow; glit
function nile42(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy || 1250; cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const nt = o.night || 0, dim = clamp(nt + (o.dim || 0));
  sky0(c, skyStops(o.sky || 'gold', o.to, o.k || 0));
  if (nt > 0) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); stars(c, T, 160, SEED42 + 1, [0, 0, W, 1000], nt); c.restore(); }
  const sx = o.sunX === undefined ? 820 : o.sunX, sy = o.sunY === undefined ? 930 : o.sunY;
  if (o.moon) depthX42(c, 0.03, cx, () => moon(c, o.moon.x, o.moon.y, 40, o.moon.a === undefined ? 0.9 : o.moon.a));
  if (o.sunA) depthX42(c, 0.03, cx, () => bigSun30(c, sx, sy, 52, o.sunCol || '#ffd890', o.sunA));
  depthX42(c, 0.08, cx, () => cloudBank(c, T, 340, 6, nt > 0.5 ? '#3a4466' : '#fff0dc', nt > 0.5 ? 0.12 : 0.08, SEED42 + 2, 6));
  const fog = mix(o.haze || '#f4d8b8', '#2a3048', dim);
  depthX42(c, 0.15, cx, () => { ridgeW(c, HZ42 - 20, 80, 0.0021, SEED42 + 5, mix('#c8a88a', '#1c2034', dim)); hazeW(c, HZ42 + 10, 200, fog, 0.6); });
  depthX42(c, 0.5, cx, () => { farBank42(c, T, o, dim); hazeW(c, FB42 + 2, 70, fog, 0.25); });
  water42(c, T, { sky: o.sky, to: o.to, k: o.k, night: nt, flow: o.flow, glit: o.glit || (o.sunA ? { x: sx + (cx - 540) * 0.97, a: o.sunA * 0.9 } : (o.moon ? { x: o.moon.x + (cx - 540) * 0.97, a: 0.4, col: '210,220,255' } : null)) });
  LILY42.forEach(([x, y, s, f]) => lily42(c, x, y, s * bS42(y), f, dim));
  bank42(c, T, o, dim);
  const it = [];
  PAP42.forEach(p => it.push({ y: p.y, fn: () => papyrus42(c, p.x, p.y, (p.near ? 0.9 : 0.85) * bS42(p.y), T, p.seed, { dim, n: p.near ? 10 : 7 }) }));
  if (o.house) { const hs = o.house; it.push({ y: hs.y, fn: () => house(c, hs.x, hs.y, hs.w || 560, hs.h || 500, mix('#c8a478', '#2a2836', dim * 0.8), { lamp: hs.lamp || 0, t: T + 100, doorOpen: hs.open }) }); }
  (o.chests || []).forEach(ch => it.push({ y: ch.y, fn: () => floatChest42(c, ch.x, ch.y, ch.s || bS42(ch.y), T, { lid: ch.lid, glow: ch.glow, dim, wc: wcol42(o, wq42(ch.y)), light: 1 - dim * 0.6 }) }));
  (o.hide || []).forEach(([x, y, s, sd]) => it.push({ y, fn: () => papyrus42(c, x, y, s, T, sd || SEED42 + 300 + Math.round(x), { dim, n: 11 }) }));
  if (o.items) o.items((y, fn) => it.push({ y, fn }));
  it.sort((a, b) => a.y - b.y).forEach(i => i.fn());
  if (o.post) o.post(c);
  if (o.fg) blurLayer(c, 12, bc => { papyrus42(bc, cx - 560 / z, cy + 980 / z, 1.5 / z, T, SEED42 + 401, { dim, n: 12 }); papyrus42(bc, cx + 600 / z, cy + 1000 / z, 1.4 / z, T, SEED42 + 402, { dim, n: 12 }); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.light) lightFromAbove(c, T, o.light.x, o.light.a, o.light.w || 360);
  if (o.vision) visionFx34(c, o.vision);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  if (o.dark) { c.fillStyle = `rgba(4,6,12,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.52, H * 0.3, W / 2, H * 0.52, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.35 + 0.3 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the palace landing: the river steps below Pharaoh's palace (the chest drifts into the papyrus at the foot of the steps)
const STEP42 = [1330, 1372, 1414, 1456, 1498], WL42 = 1532;
const hL42 = y => Math.max(30, (y - 1100) * 0.62), bL42 = y => (y - 1100) / 550;
const LPAP42 = [[-60, 1560, 0.9], [150, 1600, 1.0], [960, 1570, 0.95], [1150, 1620, 1.05], [-260, 1640, 1.1]];
function landing42(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy || 1250; cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const dim = o.dim || 0;
  sky0(c, skyStops(o.sky || 'gold', o.to, o.k || 0));
  if (o.sunA) depthX42(c, 0.03, cx, () => bigSun30(c, o.sunX === undefined ? 250 : o.sunX, o.sunY === undefined ? 900 : o.sunY, 50, '#ffd890', o.sunA));
  depthX42(c, 0.08, cx, () => cloudBank(c, T, 300, 6, '#fff0dc', 0.08, SEED42 + 3, 6));
  depthX42(c, 0.15, cx, () => { ridgeW(c, 1180, 70, 0.0022, SEED42 + 6, mix('#c8a88a', '#1c2034', dim)); hazeW(c, 1210, 180, mix('#f4d8b8', '#2a3048', dim), 0.55); });
  depthX42(c, 0.55, cx, () => palace42(c, 540, 1252, 1.2, T, { dim, lamp: o.lamp || 0 }));
  // the terrace (flagstones), then the steps down into the river
  const stone = mix('#d2b486', '#2c2a3a', dim * 0.8), sd = mix(stone, '#3a2410', 0.42);
  { const g = c.createLinearGradient(0, 1262, 0, 1330); g.addColorStop(0, mix(stone, '#fff0d0', 0.12)); g.addColorStop(1, stone); c.fillStyle = g; c.fillRect(-2600, 1262, 6300, 70);
    c.strokeStyle = hexA(sd, 0.4); c.lineWidth = 1.5; [1278, 1298, 1318].forEach(y => { c.beginPath(); c.moveTo(-2600, y); c.lineTo(3700, y); c.stroke(); });
    for (let x = -2600; x < 3700; x += 70) { c.beginPath(); c.moveTo(x, 1262); c.lineTo(540 + (x - 540) * 1.18, 1330); c.stroke(); } }
  STEP42.forEach((y, i) => { const tr = 10, ny = i + 1 < STEP42.length ? STEP42[i + 1] : WL42 + 40;
    c.fillStyle = mix(stone, '#fff4dc', 0.18); c.fillRect(-2600, y, 6300, tr); // tread
    const g = c.createLinearGradient(0, y + tr, 0, ny); g.addColorStop(0, sd); g.addColorStop(1, mix(sd, '#000000', 0.25)); c.fillStyle = g; c.fillRect(-2600, y + tr, 6300, ny - y - tr); // riser
    c.strokeStyle = hexA(mix(sd, '#000000', 0.4), 0.45); c.lineWidth = 1.5; for (let x = -2600 + (i % 2) * 60; x < 3700; x += 120) { c.beginPath(); c.moveTo(x, y + tr); c.lineTo(x, ny); c.stroke(); } });
  // the river below the steps
  { const ws = { sky: o.sky || 'gold', to: o.to, k: o.k }; const g = c.createLinearGradient(0, WL42, 0, 2100); g.addColorStop(0, hexA(wcol42(ws, 0.35), 0.88)); g.addColorStop(0.3, wcol42(ws, 0.7)); g.addColorStop(1, wcol42(ws, 1));
    c.fillStyle = g; c.fillRect(-2600, WL42, 6300, 1400);
    c.strokeStyle = 'rgba(255,248,230,0.45)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-2600, WL42 + 1); c.lineTo(3700, WL42 + 1); c.stroke();
    const r = rng(SEED42 + 80); for (let i = 0; i < 160; i++) { const q = r(), y = WL42 + 6 + q * q * 560, L = 20 + q * 160, x = ((r() * 6300 + (T + 100) * 26 * (0.3 + q)) % 6300) - 2600, sh = 0.5 + 0.5 * Math.sin(T * (1 + r()) + i);
      c.strokeStyle = `rgba(255,248,230,${(0.08 + 0.2 * q) * sh})`; c.lineWidth = 1 + q * 3; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + L / 2, y - 2, x + L, y); c.stroke(); }
    if (o.sunA) { c.save(); c.globalCompositeOperation = 'lighter'; const gx = (o.sunX === undefined ? 250 : o.sunX) + (cx - 540) * 0.97;
      for (let i = 0; i < 90; i++) { const q = r(), y = WL42 + 6 + q * 500, sp = 40 + q * 200, x = gx + (r() - 0.5) * sp * 2, f = 1 - Math.abs(x - gx) / (sp * 1.05); if (f <= 0) continue;
        c.fillStyle = `rgba(255,232,180,${0.5 * o.sunA * f * Math.pow(Math.sin((T + 100) * (1.5 + r() * 2) + i), 2)})`; c.fillRect(x, y, 8 + q * 40, 2 + q * 2); } c.restore(); }
    [[300, 1600, 0.9, true], [760, 1640, 1.1, false], [880, 1700, 1.2, true], [120, 1720, 1.0, false], [1010, 1610, 0.8, false]].forEach(([x, y, s, f]) => lily42(c, x, y, s, f, dim)); }
  const it = [];
  LPAP42.forEach(([x, y, s], i) => it.push({ y, fn: () => papyrus42(c, x, y, s, T, SEED42 + 500 + i, { dim, n: 11 }) }));
  (o.chests || []).forEach(ch => it.push({ y: ch.y, fn: () => ch.onStep ? chest42(c, ch.x, ch.y, ch.s || bL42(ch.y), T, { lid: ch.lid, glow: ch.glow, dim })
    : floatChest42(c, ch.x, ch.y, ch.s || bL42(ch.y), T, { lid: ch.lid, glow: ch.glow, dim, wc: wcol42({ sky: o.sky || 'gold' }, 0.75) }) }));
  if (o.items) o.items((y, fn) => it.push({ y, fn }));
  it.sort((a, b) => a.y - b.y).forEach(i => i.fn());
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 12, bc => papyrus42(bc, cx + 620 / z, cy + 1020 / z, 1.5 / z, T, SEED42 + 403, { dim, n: 12 }), 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.vision) visionFx34(c, o.vision);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.52, H * 0.3, W / 2, H * 0.52, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.35 + 0.3 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- people
function who42(c, base, o) { fig(c, base, NX42({ t: o.T || 0, light: 1, wind: 0.35, ink: 0.75, dir: 1 }, o)); return o; }
// the baby in someone's arms (stand / kneel) or on the lap (sit); k = its light; cry = small cries (refusing the nurses)
function babyIn42(c, o, k = 0.7, cry = 0, T = 0) {
  const s = (o.h || 300) / 300, d = o.dir || 1, pose = o.pose || 'stand'; let bx, by, ang;
  if (pose === 'sit') { bx = o.x + d * 30 * s; by = o.y - 70 * s; ang = d > 0 ? -0.35 : Math.PI + 0.35; }
  else if (pose === 'kneel') { bx = o.x + d * 34 * s; by = o.y - 128 * s; ang = d > 0 ? -0.3 : Math.PI + 0.3; }
  else { bx = o.x + d * 30 * s; by = o.y - 172 * s; ang = d > 0 ? -0.25 : Math.PI + 0.25; }
  bundle(c, bx, by, s * 0.95, ang, k);
  if (cry > 0) cryRings(c, bx - d * 26 * s, by - 26 * s, T, cry);
  return [bx, by];
}

// ---------- markers
// the river map: MAISON (left) ~ the river ~ PALAIS (right); the gold dot = the chest; p 0 = at the house, 1 = at the palace
const waveY42 = (x, y) => y + Math.sin((x - 190) * 0.028) * 10;
function route42(c, p, a, y = 650) { if (a <= 0) return; const x0 = 200, x1 = 880;
  c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.5)'; c.beginPath(); c.roundRect(110, y - 70, 860, 160, 30); c.fill();
  const path = () => { c.beginPath(); for (let x = x0; x <= x1; x += 6) x === x0 ? c.moveTo(x, waveY42(x, y)) : c.lineTo(x, waveY42(x, y)); };
  path(); c.strokeStyle = 'rgba(10,6,4,0.6)'; c.lineWidth = 16; c.lineCap = 'round'; c.stroke(); path(); c.strokeStyle = '#6aa8c8'; c.lineWidth = 8; c.stroke();
  path(); c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2; c.setLineDash([10, 12]); c.stroke(); c.setLineDash([]);
  // the house and the palace icons
  c.fillStyle = '#fbe7c6'; c.fillRect(x0 - 28, y - 46, 40, 30); c.fillStyle = '#2a1a10'; c.fillRect(x0 - 16, y - 30, 12, 14);
  c.fillStyle = '#f6c453'; c.beginPath(); c.moveTo(x1 - 34, y - 14); c.lineTo(x1 - 28, y - 56); c.lineTo(x1 - 6, y - 56); c.lineTo(x1 - 2, y - 14); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x1 + 4, y - 14); c.lineTo(x1 + 8, y - 56); c.lineTo(x1 + 30, y - 56); c.lineTo(x1 + 36, y - 14); c.closePath(); c.fill();
  textGlow(c, 'MAISON', x0, y + 48, '600 26px Lora', '#fbe7c6', 0.95, '#000', 10); textGlow(c, 'PALAIS', x1, y + 48, '600 26px Lora', '#f6c453', 0.95, '#000', 10);
  const px = lerp(x0, x1, clamp(p)), py = waveY42(px, y); c.globalCompositeOperation = 'lighter'; glow(c, px, py, 56, '#ffd890', 0.75); c.globalCompositeOperation = 'source-over';
  c.fillStyle = '#8a5a30'; c.fillRect(px - 15, py - 9, 30, 16); c.fillStyle = '#fff2cc'; c.fillRect(px - 15, py - 11, 30, 3);
  c.restore(); }
// the two promises of Al-Qasas 7; done = how many are fulfilled (fractional = the tick draws itself)
function promises42(c, done, a, y = 560, show2 = 1) { if (a <= 0) return; const L = ['NOUS TE LE RENDRONS', 'NOUS FERONS DE LUI UN MESSAGER'];
  c.save(); c.globalAlpha = a; L.forEach((t, i) => { if (i === 1 && show2 <= 0) return; const yy = y + i * 72, k = clamp(done - i), on = k > 0;
    c.globalAlpha = a * (i === 1 ? show2 : 1);
    c.fillStyle = on ? 'rgba(40,26,8,0.72)' : 'rgba(10,8,14,0.62)'; c.beginPath(); c.roundRect(130, yy - 30, 820, 58, 29); c.fill();
    c.strokeStyle = on ? '#f6c453' : 'rgba(251,231,198,0.4)'; c.lineWidth = on ? 3 : 1.5; c.stroke();
    textGlow(c, `${i + 1}.  ${t}`, W / 2 + 20, yy + 2, on ? '700 32px Lora' : '600 30px Lora', on ? '#f6c453' : '#fbe7c6', 0.95, '#000', 10);
    c.strokeStyle = 'rgba(251,231,198,0.5)'; c.lineWidth = 2; c.beginPath(); c.arc(178, yy, 16, 0, 6.283); c.stroke();
    if (k > 0) { c.strokeStyle = '#f6c453'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); const p1 = [170, yy], p2 = [177, yy + 8], p3 = [190, yy - 9];
      c.moveTo(...p1); if (k < 0.4) c.lineTo(lerp(p1[0], p2[0], k / 0.4), lerp(p1[1], p2[1], k / 0.4)); else { c.lineTo(...p2); c.lineTo(lerp(p2[0], p3[0], (k - 0.4) / 0.6), lerp(p2[1], p3[1], (k - 0.4) / 0.6)); } c.stroke(); } });
  c.restore(); }
function seriesTag42(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 42', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText42(c, a) { ctaText29(c, a); }
function quote42(c, l1, l2, a, y, s1, s2, k2) { if (a <= 0) return; topShade(c, a * 1.3); bigWord(c, l1, y, a, s1); if (l2 && k2 > 0) bigWord(c, l2, y + 104, a * k2, s2 * (0.88 + 0.12 * k2), '#f6c453'); }

// ---------- the hero frame (first and last image): the chest on the Nile at the golden hour, its light in the seam; the sister hidden
// in the papyrus on the near bank, watching; the palace of Pharaoh far downstream
const HERO42 = { sky: 'gold', sunA: 0.85, sunX: 800, sunY: 940, z: 1.0, cx: 540, cy: 1330, palace: { x: 1220, s: 0.34 } };
const HCH42 = { x: 560, y: 1460 };
function heroItems42(c, T, o = {}) { return push => push(1840, () => who42(c, SISTER42, { x: 175, y: 1840, h: hY42(1840) * 0.86, dir: 1, T: T + 3, light: 0.95, reach: o.reach || 0 })); }
function hero42(c, T, o = {}) { const ch = NX42(HCH42, { glow: 1 }, o.ch || {}); nile42(c, T, NX42(HERO42, { fg: true, chests: [ch], items: heroItems42(c, T, o), hide: [[300, 1880, 1.05, SEED42 + 601], [-30, 1900, 1.1, SEED42 + 602]] }, o)); }
function hookTexts42(c, a) { if (a <= 0) return; quote2(c, 'UN BÉBÉ DANS UN COFFRE,', 'SUR LE FLEUVE…', a, 260, 70, 92); seriesTag42(c, a); }
