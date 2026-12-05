
// =====================================================================================================================
// ---------- episode 54: Pharaoh and the sea (Yunus 90-92, Ash-Shu'ara 52-66, Ta-Ha 77-78, Ad-Dukhan 23-24) · « Histoires du Coran »
// « Set out by night with My servants: you will be pursued » (Ash-Shu'ara 52); « these are but a small band » (54); « they overtook them at
// sunrise » (60); « we are overtaken! — Never! My Lord is with me, He will guide me » (61-62); « strike the sea with your staff: it parted,
// and each part was like a great mountain » (63); « a dry path, fearing neither to be overtaken nor to drown » (Ta-Ha 77); « leave the sea
// as it is, open: they are an army to be drowned » (Ad-Dukhan 24); « when drowning overtook him he said: I believe that there is no god
// but the One in whom the Children of Israel believe » (Yunus 90); « Now? When before you disobeyed and were of the corrupters? » (91);
// « Today We will save your body, so that you may be a sign for those after you » (92). At-Tirmidhi 3537 (repentance accepted until the
// death rattle). Ibn Kathir / al-Tabari: twelve paths, one for each tribe; the sea cast his body ashore so that the Children of Israel
// saw that he was dead (Ibn Abbas).
// Moussa (and Harun) = white silhouettes under the veil of light. Pharaoh (nemes), his soldiers and the Children of Israel are faceless.
// Allah is never depicted (light, calligraphy). No violence: the sea closes (walls that curl in, spray, a white flash), nobody is seen
// in the water; the body is never shown: only a golden cuirass and a red cloak washed up on the wet sand.
// Central set revisited: the shore of the sea (night -> dawn -> parted -> closed -> calm morning). Recurring motifs: the staff, the walls
// of water, the sun rising at the end of the path, Pharaoh's golden chariot. Markers: the chase gauge (army -> people -> sea), the 12 paths.
const SEED54 = 5400;
const NX54 = (...a) => Object.assign({}, ...a);
function seriesTagS54(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 54', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText54(c, a) { ctaText29(c, a); }
const fade54 = (t, t0, t1, d) => ramp(t, t0, 0.25) * (t1 === null ? 1 - seg(t, d - 0.4, d) : 1 - ramp(t, t1 - 0.55, 0.25));
const frac54 = x => x - Math.floor(x);
const MUSA54 = Object.assign({}, MUSA, { veilGlow: 0.3 });
const HARUN54 = Object.assign({}, HARUN39, { veilGlow: 0.26 });
const PHAR54 = Object.assign({}, PHAR39);
const ISR54 = ISR47;
const CHSOLD54 = [{ robe: '#3a3430', wrap: '#2a3a5a', skin: '#a8714f', trim: '#c9a35a', band: '#c9a35a', inner: '#d8ccb0', hood: true },
  { robe: '#4a2e22', wrap: '#e0c890', skin: '#94664a', trim: '#a8843a', band: '#7a2a22', inner: '#cdbf9e', hood: true },
  { robe: '#2e3434', wrap: '#3a4a6a', skin: '#8f5f42', trim: '#8a7a5a', band: '#8a2a22', inner: '#c8bc9e', hood: true }];

// ---------- the war chariot (side view): two horses, a light car with a gilded front, six-spoke wheels rolling with the distance
// o: dir, dist (gallop + wheels driven by the distance), rider (figure base) + riderO, nemes (Pharaoh's headdress), gallop, col, rear 0..1 (horses rear up),
//    light, ink, dust, still (no gallop)
function chariot54(c, x, y, s, T, o = {}) {
  const d = o.dir || 1, dist = o.dist || 0, L = o.light === undefined ? 1 : o.light, gal = o.still ? 0 : (o.gallop === undefined ? 1 : o.gallop);
  const ht = o.still ? T * 0.1 : dist / (300 * s) * 0.698 + (o.ph || 0);
  const wr = 52 * s, carX = x - d * 40 * s, floorY = y - 64 * s, wa = dist / wr;
  const gold = mix('#d8a848', '#2a2a36', 1 - L), red = mix('#8a2a1e', '#1a1418', 1 - L), wood = mix('#6a4424', '#16120e', 1 - L);
  const hs = s * 1.3, hx = carX + d * 250 * s, hcol = o.col || '#5a3a24', rear = clamp(o.rear || 0);
  if (o.dust) dust31(c, T, carX - d * 60 * s, y - 20 * s, 1.6 * s, o.dust, SEED54 + 9, '#d8c0a0');
  const wheel = (wx, wy, far) => { c.save(); c.translate(wx, wy - wr); const col = far ? mix(wood, '#000000', 0.45) : wood, gc = far ? mix(gold, '#000000', 0.45) : gold;
    c.strokeStyle = col; c.lineWidth = 8 * s; c.beginPath(); c.arc(0, 0, wr - 4 * s, 0, 6.283); c.stroke();
    c.strokeStyle = gc; c.lineWidth = 2.5 * s; c.beginPath(); c.arc(0, 0, wr - 9 * s, 0, 6.283); c.stroke();
    c.strokeStyle = col; c.lineWidth = 4 * s; for (let k = 0; k < 6; k++) { const a = wa * d + k * Math.PI / 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * (wr - 8 * s), Math.sin(a) * (wr - 8 * s)); c.stroke(); }
    c.fillStyle = gc; c.beginPath(); c.arc(0, 0, 8 * s, 0, 6.283); c.fill(); c.restore(); };
  const horseAt = (px, py, col, ph) => { if (rear > 0) lean(c, px - d * 70 * hs, py, -d * 0.42 * ease(rear), () => horse(c, px, py, hs, ht + ph, d, col, gal * (1 - 0.6 * rear)));
    else horse(c, px, py, hs, ht + ph, d, col, gal); };
  // shadow under the car
  c.fillStyle = 'rgba(10,6,4,0.25)'; c.beginPath(); c.ellipse(carX, y + 2, 70 * s, 9 * s, 0, 0, 6.283); c.fill();
  wheel(carX - d * 2 * s, y - 6 * s, true);
  horseAt(hx + d * 18 * s, y - 8 * s, mix(hcol, '#000000', 0.35), 0.5);
  // the car: floor and back rail
  c.save(); c.translate(carX, floorY); c.scale(d * s, s);
  c.fillStyle = mix(wood, '#000000', 0.2); c.fillRect(-46, -4, 96, 9);
  c.strokeStyle = mix(wood, '#000000', 0.35); c.lineWidth = 4; c.beginPath(); c.moveTo(-44, 0); c.quadraticCurveTo(-48, -50, -20, -68); c.stroke();
  c.restore();
  // the rider stands on the floor
  let ro = null;
  if (o.rider) { ro = NX54({ x: carX - d * 2 * s, y: floorY + 2 * s, h: 285 * s, dir: d, t: T, light: L, wind: 0.6, ink: o.ink === undefined ? 0.7 : o.ink, reach: 0.5 }, o.riderO || {});
    fig(c, o.rider, ro); if (o.nemes) nemes(c, ro); }
  // the gilded front panel (D-shaped), red leather side, rosettes, a quiver
  c.save(); c.translate(carX, floorY); c.scale(d * s, s);
  c.fillStyle = red; c.beginPath(); c.moveTo(-42, 4); c.quadraticCurveTo(-46, -42, -18, -62); c.lineTo(38, -78); c.quadraticCurveTo(56, -40, 50, 4); c.closePath(); c.fill();
  const g = c.createLinearGradient(0, -80, 0, 6); g.addColorStop(0, mix(gold, '#fff6d8', 0.35 * L)); g.addColorStop(1, mix(gold, '#000000', 0.35));
  c.fillStyle = g; c.beginPath(); c.moveTo(20, 4); c.lineTo(38, -78); c.quadraticCurveTo(60, -38, 52, 4); c.closePath(); c.fill();
  c.strokeStyle = gold; c.lineWidth = 4; c.beginPath(); c.moveTo(-42, 4); c.quadraticCurveTo(-46, -42, -18, -62); c.lineTo(38, -78); c.stroke();
  c.fillStyle = mix(gold, '#ffffff', 0.25 * L); for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(-26 + k * 11, -36 - k * 3.5, 3.2, 0, 6.283); c.fill(); }
  c.fillStyle = mix('#5a3a22', '#000000', 1 - L); c.beginPath(); c.moveTo(-38, -8); c.lineTo(-24, -74); c.lineTo(-14, -72); c.lineTo(-27, -6); c.closePath(); c.fill();
  c.strokeStyle = mix(gold, '#000000', 0.2); c.lineWidth = 2; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(-24 + k * 3, -74); c.lineTo(-22 + k * 3, -86); c.stroke(); }
  c.restore();
  horseAt(hx, y, hcol, 0);
  // pole and yoke
  c.strokeStyle = mix(wood, '#000000', 0.15); c.lineWidth = 6 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(carX + d * 50 * s, floorY + 2 * s); c.quadraticCurveTo(hx - d * 40 * hs, y - 80 * hs, hx + d * 60 * hs, y - 128 * hs); c.stroke();
  c.strokeStyle = gold; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(hx + d * 50 * hs, y - 142 * hs); c.lineTo(hx + d * 72 * hs, y - 112 * hs); c.stroke();
  wheel(carX, y, false);
  // reins from the rider's hand to the horses' heads
  if (ro && !(ro.armUp > 0.3)) { const [hhx, hhy] = handOf(ro); c.strokeStyle = 'rgba(40,24,12,0.85)'; c.lineWidth = 2 * s;
    [0, 14].forEach(k => { c.beginPath(); c.moveTo(hhx, hhy); c.quadraticCurveTo((hhx + hx) / 2 + d * 40 * s, hhy + 30 * s, hx + d * (104 + k) * hs, y - (196 + k * 0.4) * hs); c.stroke(); }); }
  return { carX, floorY, ro };
}

// ---------- the parted sea, seen along the path (perspective toward a vanishing point; u = 0 near .. 1 horizon) — after episode 7
const CP54 = u => 1 / (1 + u * 14);
function corrGeo54(o = {}) { const vx = o.vx === undefined ? 540 : o.vx, hy = o.hy || 900, yb = o.yb || 2500, hw = o.hw || 1500; return { vx, hy, yb, hw, Y: u => hy + (yb - hy) * CP54(u) }; }
function seaFlat54(c, t, hy, o = {}) { // open sea from the horizon down: perspective swell lines + glitter under the light
  const G = corrGeo54(NX54(o, { hy })), top = o.top || '#4a7a90', bot = o.bot || '#0e2a38';
  const g = c.createLinearGradient(0, hy, 0, H + 200); g.addColorStop(0, top); g.addColorStop(0.25, mix(top, bot, 0.6)); g.addColorStop(1, bot);
  c.fillStyle = g; c.fillRect(-900, hy, W + 1800, H + 900 - hy);
  for (let j = 0; j < 46; j++) { const u = 1 - j / 46, y = G.Y(u) + Math.sin(t * 1.2 + j) * 2 * CP54(u), a = (0.06 + 0.2 * (1 - u)) * (o.a || 1);
    c.strokeStyle = j % 2 ? `rgba(220,240,250,${a})` : `rgba(0,20,30,${a * 1.2})`; c.lineWidth = 1 + 4 * CP54(u);
    c.beginPath(); for (let x = -900; x <= W + 900; x += 30) { const v = y + Math.sin(x * 0.012 / CP54(u) * 0.2 + t * 1.6 + j * 2.3) * 6 * CP54(u) * 6; x === -900 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); }
  if (o.sunX !== undefined) { c.save(); c.globalCompositeOperation = 'lighter'; const r = rng(SEED54 + 7);
    for (let i = 0; i < 90; i++) { const u = Math.pow(r(), 0.7), y = G.Y(u), w = 40 + 260 * CP54(u) * r(), x = o.sunX + (r() - 0.5) * (30 + 900 * CP54(u));
      c.fillStyle = `rgba(255,238,200,${(o.glit || 0.5) * (0.3 + 0.7 * Math.sin(t * 2.4 + i * 1.3) ** 2)})`; c.fillRect(x - w / 2, y, w, 1 + 4 * CP54(u)); }
    c.restore(); }
}
// k: 0 flat sea .. 1 walls risen (« like a great mountain »); collapse 0..1: the walls fall back in; u0: depth of the near edge (a beach in front)
function corridor54(c, t, k, o = {}) {
  const G = corrGeo54(o), N = 40, u0 = o.u0 || 0, UU = i => u0 + (1 - u0) * Math.pow(i / N, 1.35), open = ease(clamp(k * 1.5)), ratio = (o.ratio || 2.7) * ease(clamp(k)), col = clamp(o.collapse || 0);
  const half = u => G.hw * CP54(u) * open * (1 - col * 0.92);
  const top = (u, side) => G.hy - (ratio - 1) * (G.Y(u) - G.hy) * (1 - col * 0.35) - ((noise1(u * 7 + t * 0.35, side + 3) - 0.5) * 120 + Math.sin(u * 40 - t * 1.5 + side) * 25) * CP54(u) * k;
  const lean = (u, side) => Math.min(half(u) + 6 * CP54(u), col * (G.Y(u) - top(u, side)) * 0.55); // the crest curls inward when the sea closes
  if (open > 0) { // the sea bed: wet sand, ripple marks, pools reflecting the light, shells and weed
    c.save(); c.beginPath();
    for (let i = 0; i <= N; i++) { const u = UU(i); c.lineTo(G.vx - half(u), G.Y(u)); }
    for (let i = N; i >= 0; i--) { const u = UU(i); c.lineTo(G.vx + half(u), G.Y(u)); }
    c.closePath(); c.clip();
    const g = c.createLinearGradient(0, G.hy, 0, H + 300); g.addColorStop(0, o.floorFar || '#d8c0a0'); g.addColorStop(0.12, o.floorMid || '#a08868'); g.addColorStop(1, o.floorNear || '#4e3e2c');
    c.fillStyle = g; c.fillRect(-300, G.hy - 10, W + 600, H + 900);
    for (let j = 0; j < 46; j++) { const u = Math.pow(j / 46, 1.3), y = G.Y(u); c.strokeStyle = `rgba(40,26,12,${0.22 * (1 - u)})`; c.lineWidth = 1 + 3 * CP54(u);
      c.beginPath(); for (let x = G.vx - half(u) * 1.05; x <= G.vx + half(u) * 1.05; x += 12) { const v = y + Math.sin(x * 0.02 / CP54(u) * 0.3 + j * 1.3) * 5 * CP54(u) * 3; x <= G.vx - half(u) * 1.05 + 1 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); }
    const r = rng(SEED54 + 19);
    for (let i = 0; i < 30; i++) { const u = Math.pow(r(), 0.9), f = (r() - 0.5) * 1.6, x = G.vx + f * half(u), y = G.Y(u), pw = 110 * CP54(u) * (0.6 + r());
      const pg = c.createLinearGradient(0, y - 8 * CP54(u), 0, y + 12 * CP54(u)); pg.addColorStop(0, hexA(o.light || '#fff0d0', 0.45)); pg.addColorStop(1, 'rgba(120,170,190,0.35)');
      c.fillStyle = pg; c.beginPath(); c.ellipse(x, y, pw, pw * 0.13, 0, 0, 6.283); c.fill(); }
    for (let i = 0; i < 60; i++) { const u = Math.pow(r(), 0.8), f = (r() - 0.5) * 1.9, x = G.vx + f * half(u), y = G.Y(u) + r() * 30 * CP54(u), sz = (3 + r() * 6) * CP54(u) * 3;
      c.fillStyle = i % 3 ? 'rgba(40,30,20,0.5)' : 'rgba(240,226,200,0.7)'; c.beginPath(); c.ellipse(x, y, sz, sz * 0.6, 0, 0, 6.283); c.fill(); }
    c.strokeStyle = 'rgba(40,70,40,0.55)'; c.lineCap = 'round'; for (let i = 0; i < 14; i++) { const u = Math.pow(r(), 0.7), sd = r() > 0.5 ? 1 : -1, x = G.vx + sd * half(u) * (0.8 + r() * 0.15), y = G.Y(u), l = 60 * CP54(u) * (1 + r());
      c.lineWidth = 3 * CP54(u) * 3; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - sd * l * 0.6, y - l * 0.1, x - sd * l, y + l * 0.05); c.stroke(); }
    if (o.prints) { c.fillStyle = 'rgba(40,26,12,0.32)'; const rp = rng(SEED54 + 23); for (let i = 0; i < 90; i++) { const u = u0 + Math.pow(rp(), 0.8) * 0.7, f = (rp() - 0.5) * 1.3, x = G.vx + f * half(u), y = G.Y(u), sz = 9 * CP54(u) * 3;
      c.beginPath(); c.ellipse(x, y, sz, sz * 0.4, 0, 0, 6.283); c.fill(); } }
    const lg = c.createRadialGradient(G.vx, G.hy, 0, G.vx, G.hy, 900); lg.addColorStop(0, hexA(o.light || '#fff0d0', 0.6)); lg.addColorStop(0.5, hexA(o.light || '#fff0d0', 0.12)); lg.addColorStop(1, hexA(o.light || '#fff0d0', 0));
    c.fillStyle = lg; c.fillRect(-300, G.hy - 10, W + 600, H);
    c.restore();
  }
  if (k <= 0.001) return;
  [-1, 1].forEach(side => {
    const P = []; for (let i = 0; i <= N; i++) { const u = UU(i); P.push([G.vx + side * (half(u) - lean(u, side)), top(u, side), G.vx + side * half(u), G.Y(u), u]); }
    const path = () => { c.beginPath(); c.moveTo(side < 0 ? -900 : W + 900, P[0][1]); P.forEach(p => c.lineTo(p[0], p[1])); [...P].reverse().forEach(p => c.lineTo(p[2], p[3])); c.lineTo(side < 0 ? -900 : W + 900, P[0][3] + (u0 > 0 ? 0 : 300)); c.closePath(); };
    const g = c.createLinearGradient(G.vx, 0, G.vx + side * 900, 0); g.addColorStop(0, o.wallFar || '#0a3446'); g.addColorStop(0.3, o.wallMid || '#0f5a74'); g.addColorStop(1, o.wallNear || '#1f7f96');
    path(); c.fillStyle = g; c.fill();
    c.save(); path(); c.clip();
    const band = (f0, f1, colr, a) => { c.fillStyle = hexA(colr, a); c.beginPath(); P.forEach((p, i) => { const x = lerp(p[2], p[0], f1), y = lerp(p[3], p[1], f1); i ? c.lineTo(x, y) : c.moveTo(x, y); });
      [...P].reverse().forEach(p => c.lineTo(lerp(p[2], p[0], f0), lerp(p[3], p[1], f0))); c.closePath(); c.fill(); };
    const lc = o.glowCol || '#9ff0f0';
    [[0.55, 1, 0.08], [0.7, 1, 0.1], [0.82, 1, 0.12], [0.92, 1, 0.16]].forEach(([f0, f1, a]) => band(f0, f1, lc, a));
    [[0, 0.3, 0.18], [0, 0.15, 0.22], [0, 0.06, 0.25]].forEach(([f0, f1, a]) => band(f0, f1, '#03121c', a));
    for (let f = 0.12; f < 0.95; f += 0.085) { c.strokeStyle = `rgba(200,250,255,${0.05 + 0.04 * Math.sin(t * 1.1 + f * 23)})`; c.lineWidth = 3 + 6 * f;
      c.beginPath(); P.forEach((p, i) => { const x = lerp(p[2], p[0], f), y = lerp(p[3], p[1], f) + Math.sin(t * 0.9 + f * 17 + i * 0.5) * 14 * CP54(p[4]) * 3; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); }
    c.save(); c.globalCompositeOperation = 'lighter'; const rc = rng(SEED54 + side + 11);
    for (let i = 0; i < 46; i++) { const u = u0 + (1 - u0) * Math.pow(rc(), 1.8), f = 0.2 + rc() * 0.75, p = P[Math.min(N, Math.round(Math.pow((u - u0) / (1 - u0), 1 / 1.35) * N))], x = lerp(p[2], p[0], f) + side * Math.sin(t * 0.6 + i) * 40 * CP54(u) * 3, y = lerp(p[3], p[1], f) + Math.cos(t * 0.5 + i) * 30 * CP54(u) * 3, rr = 90 * CP54(u) * 3 * (0.5 + rc());
      const cg = c.createRadialGradient(x, y, 0, x, y, rr); cg.addColorStop(0, `rgba(170,255,250,${0.08 * (0.5 + 0.5 * Math.sin(t * 1.7 + i))})`); cg.addColorStop(1, 'rgba(170,255,250,0)'); c.fillStyle = cg; c.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
    c.restore();
    const r = rng(SEED54 + side + 40);
    for (let i = 0; i < 40; i++) { const u = u0 + (1 - u0) * Math.pow(r(), 1.6), x0 = G.vx + side * (half(u) + r() * 300 * CP54(u) * 3), yT = top(u, side), yB = G.Y(u), Lh = yB - yT;
      const ph = frac54(t * (0.2 + r() * 0.25) + r() + 100), y = yT + ph * Lh, l = Lh * (0.05 + r() * 0.08);
      c.strokeStyle = `rgba(220,250,255,${0.12 * (1 - u) * Math.sin(ph * Math.PI)})`; c.lineWidth = 1 + 3 * CP54(u); c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + side * 2, y + l); c.stroke(); }
    if (o.fish !== false) for (let i = 0; i < 10; i++) { const u = u0 + 0.03 + r() * 0.4, f = 0.2 + r() * 0.6, p = P[Math.min(N, Math.round(Math.pow(Math.max(0, u - u0) / (1 - u0), 1 / 1.35) * N))], fs = 30 * CP54(u) * 3 * (0.5 + r());
      const fx = lerp(p[2], p[0], f) + side * (60 + r() * 260) * CP54(u) * 3 + Math.sin(t * 0.5 + i) * 30 * CP54(u), fy = lerp(p[3], p[1], f);
      c.fillStyle = 'rgba(4,22,32,0.4)'; c.beginPath(); c.ellipse(fx, fy, fs, fs * 0.35, 0, 0, 6.283); c.fill(); c.beginPath(); c.moveTo(fx - side * fs * 0.9, fy); c.lineTo(fx - side * fs * 1.5, fy - fs * 0.45); c.lineTo(fx - side * fs * 1.5, fy + fs * 0.45); c.fill(); }
    c.restore();
    c.strokeStyle = 'rgba(245,252,255,0.9)'; c.lineCap = 'round';
    for (let i = 0; i < N; i++) { const p = P[i], q = P[i + 1]; c.lineWidth = 3 + (22 + col * 30) * CP54(p[4]) * (0.7 + 0.3 * Math.sin(t * 3 + i)); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); }
    c.strokeStyle = 'rgba(235,250,255,0.55)'; for (let i = 0; i < N; i++) { const p = P[i], q = P[i + 1]; c.lineWidth = 2 + 14 * CP54(p[4]); c.beginPath(); c.moveTo(p[2], p[3]); c.lineTo(q[2], q[3]); c.stroke(); }
    const rs = rng(SEED54 + side + 70); c.fillStyle = 'rgb(240,250,255)';
    for (let i = 0; i < 90 + col * 90; i++) { const u = u0 + (1 - u0) * Math.pow(rs(), 1.4), p = P[Math.min(N, Math.round(Math.pow((u - u0) / (1 - u0), 1 / 1.35) * N))], ph = frac54(t * (0.4 + rs()) + rs() + 100), sz = (2 + 6 * rs()) * CP54(u) * 3 * (1 + col);
      c.globalAlpha = 0.7 * (1 - ph); c.beginPath(); c.arc(p[0] + side * (rs() - 0.7) * 80 * CP54(u) * 3 - side * col * ph * 120 * CP54(u) * 3, p[1] - ph * 140 * CP54(u) * 3 + ph * ph * 110 * CP54(u) * 3, sz, 0, 6.283); c.fill(); }
    c.globalAlpha = 1;
  });
}
// people (and chariots) inside the corridor: list of {f (-1..1 across), u (depth), who | chariot: {rider, riderO, nemes, dist, dir, rear}}
function corridorPeople54(c, t, list, o = {}) {
  const G = corrGeo54(o), open = ease(clamp((o.k === undefined ? 1 : o.k) * 1.5)), col = clamp(o.collapse || 0);
  const fa = 1 - seg(col, 0.4, 0.75); if (fa <= 0) return; c.save(); c.globalAlpha *= fa;
  list.slice().sort((a, b) => b.u - a.u).forEach(p => { if (p.u < 0 || p.u > 0.98) return;
    const x = G.vx + p.f * G.hw * CP54(p.u) * open * 0.75 * (1 - col * 0.9), y = G.Y(p.u), h = (p.h || 820) * CP54(p.u);
    if (p.chariot) { chariot54(c, x, y, h / 300 * 0.95, t, NX54({ ink: Math.min(0.7, CP54(p.u) * 2), light: p.light || 0.9 }, p.chariot)); return; }
    fig(c, p.who, NX54({ x, y, h, dir: p.dir || 1, walk: p.walk, light: p.light || 0.8, t, wind: 0.5, ink: Math.min(1, CP54(p.u) * 2) }, p.o || {}));
    if (p.staff) staffAt54(c, NX54({ x, y, h, dir: p.dir || 1 }, p.o || {}), p.staffAng); });
  c.restore();
}
function staffAt54(c, o, ang) { // Moussa's staff held in the near hand (armUp / reach), at angle ang (rad, 0 = upright)
  const [hx, hy] = handOf(o), s = (o.h || 300) / 300, d = o.dir || 1, a = ang === undefined ? 0.1 : ang;
  const L1 = 70 * s, L2 = 250 * s, ux = Math.sin(a) * d, uy = -Math.cos(a);
  c.strokeStyle = '#4a3020'; c.lineWidth = 9 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(hx - ux * L2, hy - uy * L2); c.lineTo(hx + ux * L1, hy + uy * L1); c.stroke();
  c.strokeStyle = '#7a5537'; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(hx - ux * L2 - 2 * s, hy - uy * L2); c.lineTo(hx + ux * L1 - 2 * s, hy + uy * L1); c.stroke();
  return [hx + ux * L1, hy + uy * L1];
}

// ---------- the path view (camera on the shore, looking along the sea): sky, sun rising at the end of the path, far coast, the sea, the corridor, the beach in front
// o: z cx cy shake; sky/to/kk (sky40 night/dawn/day/gold/dusk); sun {x, y, a} (default: dawn sun at the horizon centre); stars; hy (horizon, 900); hw (900);
//    far 'sinai' (mountains beyond the sea) | 'egypt' (the low western shore + armyFar dust); k (open 0..1), collapse; u0 (beach edge depth, 0.11; 0 = no beach);
//    people [{f,u,who,walk,o,staff} | {f,u,chariot}]; items(push) on the beach (sorted); light; spray; prints; dark; tint; vision; post
function beachView54(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 960 : o.cy, HY = o.hy || 900, hw = o.hw || 900, u0 = o.u0 === undefined ? 0.11 : o.u0, k = o.k || 0;
  sky40(c, o.sky || 'dawn', o.to || null, o.kk || 0);
  cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 9) : [0, 0]));
  const G = corrGeo54({ hy: HY, hw }), nt = o.night || 0;
  if (o.stars) stars(c, T, 120, SEED54 + 30, [-600, -800, W + 1200, HY + 600], o.stars);
  const sn = o.sun === undefined ? { x: 540, y: HY + 6, a: 0.85 } : o.sun;
  if (sn && sn.a > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, sn.x, sn.y, 620, '#ffd8a0', 0.5 * sn.a); rays(c, sn.x, sn.y, -Math.PI / 2, 1.2, 1500, 10, '#ffe0b0', 0.05 * sn.a, T, SEED54 + 31); c.restore(); sun(c, sn.x, sn.y + 10, 46, '#fff0c8', 0.9 * sn.a); }
  if (o.moon) moon(c, o.moon.x, o.moon.y, o.moon.r || 34, 0.95, 0.7);
  // the far coast beyond the sea
  if ((o.far || 'sinai') === 'sinai') { ridgeW(c, HY + 6, 46, 0.006, SEED54 + 32, mix(o.farCol || '#5a4a62', '#10142a', nt)); hazeW(c, HY + 8, 40, mix('#f0c8b0', '#1c2440', nt), 0.5); }
  else { c.fillStyle = mix('#7a6a5a', '#141824', nt); c.fillRect(-2600, HY - 6, 6300, 14); const r = rng(SEED54 + 33); for (let i = 0; i < 26; i++) { const x = -600 + r() * 2300; datePalm(c, x, HY + 4, 0.08 + r() * 0.05, mix('#3a4a2e', '#0e120e', nt), T, i); }
    if (o.armyFar) { dustCloud(c, T, 380, 760, HY - 2, 90, '#e0c8a8', 0.45 * o.armyFar, SEED54 + 34); spearLine(c, T, 420, 700, HY + 4, 14, 26, '#2a2420', SEED54 + 35); } }
  seaFlat54(c, T, HY + 4, { hy: HY, sunX: sn && sn.a > 0 ? sn.x : undefined, top: o.seaTop || '#7a90a8', bot: o.seaBot || '#0e2a38', glit: 0.5 * (sn ? sn.a : 0) });
  if (u0 > 0) beachFront54(c, T, G, u0, k, o);
  corridor54(c, T, k, { hy: HY, hw, u0, collapse: o.collapse || 0, light: o.lightCol || '#ffe8c0', prints: o.prints, wallNear: o.wallNear, wallMid: o.wallMid, wallFar: o.wallFar });
  if (o.people) corridorPeople54(c, T, o.people, { hy: HY, hw, k, collapse: o.collapse || 0 });
  if (o.spray) spray54(c, T, o.spray, G);
  const it = [], push = (y, fn) => it.push({ y, fn });
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.light) lightFromAbove(c, T, o.light.x, o.light.a, o.light.w || 420);
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (nt > 0) { c.fillStyle = `rgba(8,14,40,${0.3 * nt})`; c.fillRect(0, 0, W, H); }
  if (o.vision) visionFx34(c, o.vision);
  if (o.dark) { c.fillStyle = `rgba(4,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.52, H * 0.3, W / 2, H * 0.52, H * 0.82); v.addColorStop(0, 'rgba(6,8,12,0)'); v.addColorStop(1, 'rgba(6,8,12,0.42)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
const beachY54 = (o = {}) => corrGeo54({ hy: o.hy || 900, hw: o.hw || 900 }).Y(o.u0 === undefined ? 0.11 : o.u0);
// the beach in front of the sea (from the water line Y(u0) down): wet sand, foam that comes and goes, ripples, shells
function beachFront54(c, T, G, u0, k, o) {
  const yw = G.Y(u0), nt = o.night || 0, sand = mix(o.sand || '#c8a47a', '#1a1a26', nt * 0.85);
  const g = c.createLinearGradient(0, yw, 0, H + 600); g.addColorStop(0, mix(sand, '#3a4a50', 0.45)); g.addColorStop(0.08, mix(sand, '#5a5a50', 0.25)); g.addColorStop(0.25, sand); g.addColorStop(1, mix(sand, '#140c06', 0.5));
  c.fillStyle = g; c.beginPath(); c.moveTo(-1200, H + 900); c.lineTo(-1200, yw); for (let x = -1200; x <= W + 1200; x += 30) c.lineTo(x, yw + 4 * Math.sin(x * 0.01 + 1)); c.lineTo(W + 1200, H + 900); c.closePath(); c.fill();
  // foam sliding up and back (only where the sea still touches the beach)
  const sw = 0.5 + 0.5 * Math.sin(T * 0.9), mouth = G.hw * CP54(u0) * ease(clamp(k * 1.5));
  [[0, 0.85], [22, 0.5], [44, 0.25]].forEach(([dy, a], i) => { c.strokeStyle = `rgba(245,252,255,${a * (0.6 + 0.4 * sw)})`; c.lineWidth = 6 - i * 1.5; c.beginPath(); let on = false;
    for (let x = -1200; x <= W + 1200; x += 16) { const inside = Math.abs(x - G.vx) < mouth; const y = yw + 6 + dy * sw + 6 * Math.sin(x * 0.02 + T * 1.3 + i);
      if (inside) { on = false; continue; } on ? c.lineTo(x, y) : c.moveTo(x, y); on = true; } c.stroke(); });
  c.fillStyle = `rgba(200,220,230,${0.18 * (1 - nt * 0.5)})`; c.beginPath(); c.moveTo(-1200, yw); for (let x = -1200; x <= W + 1200; x += 30) c.lineTo(x, yw + 30 + 26 * sw + 8 * Math.sin(x * 0.015 + T)); c.lineTo(W + 1200, yw); c.closePath(); c.fill();
  const r = rng(SEED54 + 40); for (let i = 0; i < 120; i++) { const q = r(), y = yw + 40 + q * q * (H + 300 - yw), x = -400 + r() * (W + 800), sz = 2 + q * 8;
    c.fillStyle = hexA(r() > 0.6 ? '#000000' : mix('#fff4dc', '#8a98c0', nt), 0.16); c.beginPath(); c.ellipse(x, y, sz * 1.8, sz * 0.6, 0, 0, 6.283); c.fill(); }
  c.strokeStyle = hexA('#3a2a18', 0.15); c.lineWidth = 2; for (let j = 0; j < 10; j++) { const y = yw + 70 + j * j * 9; c.beginPath(); for (let x = -400; x <= W + 400; x += 20) { const v = y + 4 * Math.sin(x * 0.03 + j); x === -400 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); }
}
// spray thrown up where the walls crash (0..1), drawn in screen-ish space over the corridor
function spray54(c, T, a, G) { if (a <= 0) return; c.save(); const r = rng(SEED54 + 50);
  for (let i = 0; i < 140; i++) { const ph = frac54((T + 100) * (0.3 + r() * 0.5) + r()), x = G.vx + (r() - 0.5) * 1500, y0 = G.hy + 200 + r() * 700, y = y0 - ph * 500 + ph * ph * 380, sz = 3 + r() * 10;
    c.fillStyle = `rgba(240,250,255,${0.6 * a * (1 - ph)})`; c.beginPath(); c.arc(x, y, sz, 0, 6.283); c.fill(); }
  c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 8; i++) glow(c, G.vx + (r() - 0.5) * 900, G.hy + 300 + r() * 600, 300, '#e8faff', 0.12 * a);
  c.restore(); }

// ---------- the shore (side view): the land of the Egyptian side on the left, the sea on the right, the far coast across, the beach in front
// o: z cx cy shake; sky/to/k (sky40), night, stars, moon {x,y}, sun {x,y,a}; army 0..1 (dust + chariots on the left horizon, closer with army), armyX;
//    items(push) on the beach (sorted by y; hS54(y) = figure height); glint {x, y, a} (something golden on the waterline); calm; light {x,a}; dark; tint; vision; post
const HZ54 = 1000;
const shoreX54 = y => 640 + (y - HZ54) * 0.62;      // the waterline (sea to the right)
const hS54 = y => Math.max(30, (y - 965) * 0.66);   // standing figure height by depth
function shore54(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1250 : o.cy, nt = o.night || 0;
  sky40(c, o.sky || 'dawn', o.to || null, o.k || 0);
  cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const hz = mix(o.haze || '#f0c8a8', '#1c2440', nt);
  depth40(c, 0.05, cx, cy, () => {
    if (o.stars || nt > 0.4) stars(c, T, 160, SEED54 + 60, [-800, -600, W + 1600, HZ54 + 400], o.stars || nt);
    if (o.moon) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, o.moon.x, o.moon.y, 300, '#c8d8ff', 0.25); c.restore(); moon(c, o.moon.x, o.moon.y, o.moon.r || 34, 0.95, 0.7); }
    if (o.sun && o.sun.a > 0) bigSun30(c, o.sun.x, o.sun.y, 50, o.sun.col || '#ffe0a0', o.sun.a);
    cloudBank(c, T, 520, 5, mix('#ffe6c8', '#22243c', nt), 0.1, SEED54 + 61, 6); });
  depth40(c, 0.15, cx, cy, () => { // far ranges: the Egyptian desert hills (left) and the mountains of the far coast (right)
    ridgeW(c, HZ54 - 4, 70, 0.0028, SEED54 + 62, mix('#9a7a8a', '#141a2e', nt)); hazeW(c, HZ54 + 6, 160, hz, 0.55);
    if (o.army) { const ak = clamp(o.army), ax = o.armyX === undefined ? 120 : o.armyX;
      dustCloud(c, T, ax - 620, ax + 300, HZ54 - 4 + ak * 12, 200 + 200 * ak, mix('#a88468', '#3a3448', nt), 0.55 + 0.2 * ak, SEED54 + 63);
      spearLine(c, T, ax - 480, ax + 200, HZ54 + 10 + ak * 20, 20 + 26 * ak, 44, mix('#2a2018', '#08080e', nt), SEED54 + 64);
      c.save(); c.globalCompositeOperation = 'lighter'; const r = rng(SEED54 + 65); for (let i = 0; i < 26; i++) { const x = ax - 420 + r() * 600, y = HZ54 + ak * 18 - 12 - r() * (20 + 26 * ak); c.fillStyle = `rgba(255,236,190,${0.7 * (0.4 + 0.6 * Math.sin(T * 4 + i) ** 2)})`; c.fillRect(x, y, 2, 2); } c.restore(); } });
  // the sea (right of the waterline)
  { const sx = o.sun && o.sun.a > 0 ? o.sun.x : null, top = mix(o.seaTop || '#86a0b4', '#1a2a48', nt), bot = mix(o.seaBot || '#123448', '#04101c', nt);
    c.save(); c.beginPath(); c.moveTo(shoreX54(HZ54) - 4, HZ54); c.lineTo(W + 2000, HZ54); c.lineTo(W + 2000, H + 900); c.lineTo(shoreX54(H + 900), H + 900); c.closePath();
    const g = c.createLinearGradient(0, HZ54, 0, H + 200); g.addColorStop(0, top); g.addColorStop(0.3, mix(top, bot, 0.6)); g.addColorStop(1, bot); c.fillStyle = g; c.fill(); c.clip();
    for (let j = 0; j < 44; j++) { const q = j / 44, y = HZ54 + 4 + Math.pow(q, 1.9) * (H + 300 - HZ54), dk = 0.2 + q * 2.6, a = 0.05 + 0.16 * q;
      c.strokeStyle = j % 2 ? `rgba(220,240,250,${a})` : `rgba(0,20,30,${a * 1.2})`; c.lineWidth = 1 + 3 * q;
      c.beginPath(); for (let x = shoreX54(y) - 40; x <= W + 1600; x += 26) { const v = y + Math.sin(x * 0.01 / dk + T * 1.5 + j * 2.1) * 4 * dk; x <= shoreX54(y) - 39 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); }
    if (sx !== null) { c.globalCompositeOperation = 'lighter'; const r = rng(SEED54 + 66); for (let i = 0; i < 90; i++) { const q = Math.pow(r(), 0.8), y = HZ54 + 4 + q * q * 900, w = 20 + 200 * q * r(), x = sx + (r() - 0.5) * (40 + 700 * q);
      c.fillStyle = `rgba(255,236,196,${0.45 * o.sun.a * (0.3 + 0.7 * Math.sin(T * 2.4 + i * 1.3) ** 2)})`; c.fillRect(x - w / 2, y, w, 1 + 3 * q); } }
    if (o.moon && nt > 0.4) { c.globalCompositeOperation = 'lighter'; const r = rng(SEED54 + 67); for (let i = 0; i < 60; i++) { const q = Math.pow(r(), 0.8), y = HZ54 + 4 + q * q * 900, w = 16 + 160 * q * r(), x = o.moon.x + 60 + (r() - 0.5) * (40 + 600 * q);
      c.fillStyle = `rgba(200,215,255,${0.35 * (0.3 + 0.7 * Math.sin(T * 2 + i) ** 2)})`; c.fillRect(x - w / 2, y, w, 1 + 3 * q); } }
    c.restore(); }
  // the land (left of the waterline): sand, ripples, stones, tufts
  { const lc = mix(o.sand || '#c8a274', '#1a1a26', nt * 0.85);
    c.save(); c.beginPath(); c.moveTo(-2000, HZ54 - 2); c.lineTo(shoreX54(HZ54), HZ54 - 2); for (let y = HZ54; y <= H + 900; y += 20) c.lineTo(shoreX54(y) + 3 * Math.sin(y * 0.05), y); c.lineTo(-2000, H + 900); c.closePath();
    const g = c.createLinearGradient(0, HZ54, 0, H + 300); g.addColorStop(0, mix(lc, hz, 0.5)); g.addColorStop(0.25, lc); g.addColorStop(1, mix(lc, '#140c06', 0.5)); c.fillStyle = g; c.fill(); c.clip();
    // wet strip along the water
    c.fillStyle = hexA(mix('#5a5040', '#0a0a14', nt), 0.35); c.beginPath(); c.moveTo(shoreX54(HZ54) - 6, HZ54); for (let y = HZ54; y <= H + 900; y += 30) c.lineTo(shoreX54(y) - 10 - (y - HZ54) * 0.12, y); c.lineTo(shoreX54(H + 900) + 10, H + 900); c.lineTo(shoreX54(HZ54) + 4, HZ54); c.closePath(); c.fill();
    const r = rng(SEED54 + 68); for (let i = 0; i < 170; i++) { const q = r(), y = HZ54 + 10 + q * q * (H + 200 - HZ54), x = -1400 + r() * (shoreX54(y) + 1400 - 30), sz = 1.5 + q * 9;
      if (r() > 0.85) shrub(c, x, y, 0.1 + q * 0.32, mix('#6a6a3a', '#101410', nt), T, SEED54 + 70 + i); else { c.fillStyle = hexA(r() > 0.5 ? '#000000' : mix('#fff0d8', '#8a98c0', nt), 0.14); c.beginPath(); c.ellipse(x, y, sz * 1.9, sz * 0.6, 0, 0, 6.283); c.fill(); } }
    c.strokeStyle = hexA(mix('#3a2a18', '#000000', nt), 0.12); c.lineWidth = 2; for (let j = 0; j < 16; j++) { const y = HZ54 + 30 + j * j * 4.5; c.beginPath(); for (let x = -1400; x <= shoreX54(y); x += 20) { const v = y + 3 * Math.sin(x * 0.02 + j * 1.7); x === -1400 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); }
    c.restore(); }
  // foam lapping on the waterline
  { const sw = T * 0.8; [[0, 0.8, 5], [1.7, 0.45, 3]].forEach(([ph, a, lw]) => { c.strokeStyle = `rgba(245,252,255,${a * (1 - nt * 0.4)})`; c.lineWidth = lw; c.beginPath();
      for (let y = HZ54 + 2; y <= H + 300; y += 12) { const q = (y - HZ54) / 900, x = shoreX54(y) - (8 + 30 * q) * (0.5 + 0.5 * Math.sin(sw + ph + y * 0.004)) + 4 * Math.sin(y * 0.05 + T); y === HZ54 + 2 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }); }
  if (o.glint && o.glint.a > 0) { const gx = o.glint.x, gy = o.glint.y, s = hS54(gy) / 300, a = o.glint.a; c.save(); c.globalAlpha = a;
    c.fillStyle = '#7a1e18'; c.beginPath(); c.ellipse(gx - 14 * s, gy, 70 * s, 12 * s, -0.05, 0, 6.283); c.fill();
    c.fillStyle = '#d8a848'; c.beginPath(); c.ellipse(gx + 10 * s, gy - 6 * s, 34 * s, 10 * s, -0.05, 0, 6.283); c.fill();
    c.globalCompositeOperation = 'lighter'; glow(c, gx + 10 * s, gy - 8 * s, 90 * s, '#ffd890', 0.6 * (0.7 + 0.3 * Math.sin(T * 3))); c.restore(); }
  const it = [], push = (y, fn) => it.push({ y, fn });
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.light) lightFromAbove(c, T, o.light.x, o.light.a, o.light.w || 420);
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 9, bc => { [[-40, 2010, 4.0, 1], [120, 2060, 3.2, 2]].forEach(([x, y, k, sd]) => shrub(bc, x, y, k, mix('#6a5a30', '#0c0c10', nt * 0.8), T, SEED54 + sd));
    boulder(bc, 60, 2080, 300, 120, mix('#8a6a4a', '#141218', nt * 0.8), SEED54 + 5); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (nt > 0.3) { c.fillStyle = `rgba(8,14,40,${0.24 * nt})`; c.fillRect(0, 0, W, H); }
  if (o.vision) visionFx34(c, o.vision);
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.34 + 0.2 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// the Children of Israel on the beach (side view): [x, y, f, dir, mode]; mode: 0 stand, 1 points back (to the army), 2 hands up, 3 child, 4 holds a lantern
const CROWD54 = [[150, 1480, 0, 1, 0], [300, 1500, 8, 1, 3], [420, 1460, 2, -1, 1], [90, 1560, 5, 1, 0], [250, 1590, 9, -1, 0], [390, 1570, 3, 1, 2], [520, 1540, 6, 1, 0],
  [60, 1680, 1, 1, 2], [210, 1700, 4, -1, 1], [360, 1690, 7, 1, 0], [500, 1660, 8, 1, 0], [640, 1640, 0, 1, 2], [150, 1800, 2, 1, 0], [330, 1820, 9, -1, 2], [480, 1790, 5, 1, 0]];
function crowd54(push, T, o = {}) { const fear = o.fear || 0, joy = o.joy || 0, L = o.light === undefined ? 1 : o.light, ex = o.ex || 0;
  CROWD54.forEach(([x, y, f, dr, m], i) => { if (o.only && !o.only(i)) return; const xx = x + ex, h = hS54(y), w = ISR54[f % ISR54.length];
    const turn = fear > 0 && m === 1 ? -1 : dr;
    push(y, cc => fig(cc, w, { x: xx, y, h, dir: turn, t: T + i * 1.3, light: L, wind: 0.4, ink: 0.65, child: m === 3,
      armUp: (m === 2 ? 0.55 * fear : 0) + joy * (i % 2 ? 0.8 : 0.5) * (0.85 + 0.15 * Math.sin(T * 4 + i)), reach: m === 1 ? 0.9 * fear : 0, dua: o.dua && i % 3 === 0, lantern: o.lanterns && m === 4 })); }); }

// ---------- the golden cuirass washed up on the wet sand (the body itself is never shown): close-up, waves sliding in from the top
// o: z cx cy; glint; blur (the promise: blurred); wave 0..1 (how far the foam slides); light (morning)
function armor54(c, x, y, s, T, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || -0.12); c.scale(s, s);
  // the red cloak spread under it (folds)
  c.fillStyle = 'rgba(20,10,6,0.35)'; c.beginPath(); c.ellipse(10, 30, 330, 90, 0, 0, 6.283); c.fill();
  const cg = c.createLinearGradient(-300, -80, 300, 80); cg.addColorStop(0, '#5a1410'); cg.addColorStop(0.5, '#8a2a1e'); cg.addColorStop(1, '#4a100c'); c.fillStyle = cg;
  c.beginPath(); c.moveTo(-320, 40); c.quadraticCurveTo(-260, -70, -120, -90); c.quadraticCurveTo(60, -110, 250, -60); c.quadraticCurveTo(340, 10, 300, 90); c.quadraticCurveTo(80, 130, -150, 110); c.quadraticCurveTo(-300, 100, -320, 40); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(20,4,2,0.5)'; c.lineWidth = 5; [[-250, 30, -120, -40], [-80, 100, 40, -70], [120, 100, 220, -30], [-200, 90, -60, 40]].forEach(([a, b, e, f]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo((a + e) / 2 + 30, (b + f) / 2, e, f); c.stroke(); });
  c.strokeStyle = '#c89a40'; c.lineWidth = 6; c.beginPath(); c.moveTo(-320, 40); c.quadraticCurveTo(-300, 100, -150, 110); c.quadraticCurveTo(80, 130, 300, 90); c.stroke();
  // the cuirass: a torso-shaped plate of golden scales, broad collar of gold and lapis on top, a belt below
  const body = () => { c.beginPath(); c.moveTo(-120, -70); c.quadraticCurveTo(-150, 10, -110, 90); c.lineTo(110, 90); c.quadraticCurveTo(150, 10, 120, -70); c.quadraticCurveTo(0, -95, -120, -70); c.closePath(); };
  body(); const g = c.createLinearGradient(-140, -80, 140, 90); g.addColorStop(0, '#f6d27a'); g.addColorStop(0.45, '#c8922e'); g.addColorStop(1, '#6a4410'); c.fillStyle = g; c.fill();
  c.save(); body(); c.clip();
  for (let row = 0; row < 9; row++) for (let i = -8; i <= 8; i++) { const sx = i * 22 + (row % 2) * 11, sy = -70 + row * 20; const lit = 0.5 + 0.5 * Math.sin(i * 0.6 - row * 0.3 + 1);
    c.fillStyle = mix('#8a5a18', '#ffe39a', lit * 0.8); c.beginPath(); c.moveTo(sx - 11, sy); c.quadraticCurveTo(sx - 11, sy + 18, sx, sy + 22); c.quadraticCurveTo(sx + 11, sy + 18, sx + 11, sy); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(60,34,6,0.55)'; c.lineWidth = 1.5; c.stroke(); }
  c.restore();
  c.strokeStyle = '#5a3a0a'; c.lineWidth = 3; body(); c.stroke();
  c.fillStyle = '#2a4a8a'; c.fillRect(-112, 74, 224, 16); c.fillStyle = '#e0b85a'; c.fillRect(-112, 72, 224, 4); c.fillRect(-112, 88, 224, 4);
  c.fillStyle = '#e0b85a'; c.beginPath(); c.ellipse(0, -74, 150, 52, 0, Math.PI, 0); c.fill();
  c.strokeStyle = '#2a4a8a'; c.lineWidth = 7; for (let k = 1; k < 4; k++) { c.beginPath(); c.ellipse(0, -74, 150 * (1 - k * 0.2), 52 * (1 - k * 0.2), 0, Math.PI + 0.1, -0.1); c.stroke(); }
  c.fillStyle = '#c8922e'; c.beginPath(); c.ellipse(0, -74, 46, 16, 0, Math.PI, 0); c.fill();
  // sand grains and a film of water
  const r = rng(SEED54 + 80); c.fillStyle = 'rgba(220,196,150,0.6)'; for (let i = 0; i < 70; i++) { c.beginPath(); c.arc(-200 + r() * 400, -100 + r() * 220, 1 + r() * 2.5, 0, 6.283); c.fill(); }
  if (o.glint) { c.save(); c.globalCompositeOperation = 'lighter'; const gx = -60 + 120 * frac54((T + 100) * 0.25); glow(c, gx, -10, 120, '#fff0c0', 0.5 * o.glint); star4(c, gx + 30, -30, 26, '#fff6dc', 0.8 * o.glint * (0.6 + 0.4 * Math.sin(T * 5))); c.restore(); }
  c.restore(); }
function bodyClose54(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1150 : o.cy;
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); cam(c, z, cx, cy);
  const draw = cc => {
    const sg = cc.createLinearGradient(0, 300, 0, H + 300); sg.addColorStop(0, '#8a7a62'); sg.addColorStop(0.4, '#b89a72'); sg.addColorStop(1, '#6a5238'); cc.fillStyle = sg; cc.fillRect(-900, -900, W + 1800, H + 1800);
    // the sea at the top, foam sheets that slide down and back
    const wv = o.wave === undefined ? 0.5 + 0.5 * Math.sin((T + 100) * 0.7) : o.wave, edge = 520 + 260 * wv;
    const wg = cc.createLinearGradient(0, -400, 0, edge); wg.addColorStop(0, '#1e4a5e'); wg.addColorStop(0.7, '#4a8090'); wg.addColorStop(1, 'rgba(160,200,210,0.6)');
    cc.fillStyle = wg; cc.beginPath(); cc.moveTo(-900, -900); cc.lineTo(W + 900, -900); cc.lineTo(W + 900, edge); for (let x = W + 900; x >= -900; x -= 30) cc.lineTo(x, edge + 22 * Math.sin(x * 0.01 + T * 0.8) + 14 * Math.sin(x * 0.027)); cc.closePath(); cc.fill();
    cc.strokeStyle = 'rgba(245,252,255,0.85)'; cc.lineWidth = 9; cc.beginPath(); for (let x = -900; x <= W + 900; x += 30) { const v = edge + 22 * Math.sin(x * 0.01 + T * 0.8) + 14 * Math.sin(x * 0.027); x === -900 ? cc.moveTo(x, v) : cc.lineTo(x, v); } cc.stroke();
    cc.fillStyle = 'rgba(200,225,235,0.25)'; cc.beginPath(); cc.moveTo(-900, edge); for (let x = -900; x <= W + 900; x += 30) cc.lineTo(x, edge + 120 + 30 * Math.sin(x * 0.012 + T)); cc.lineTo(W + 900, edge); cc.closePath(); cc.fill();
    const r = rng(SEED54 + 81); for (let i = 0; i < 160; i++) { const x = -200 + r() * 1480, y = 700 + r() * 1300; cc.fillStyle = hexA(r() > 0.5 ? '#3a2a18' : '#f0dcb8', 0.25); cc.beginPath(); cc.ellipse(x, y, 3 + r() * 9, 1.5 + r() * 3, 0, 0, 6.283); cc.fill(); }
    [[180, 1700, 0.8], [900, 1500, 0.6], [760, 1880, 0.9]].forEach(([x, y, s2]) => { cc.fillStyle = '#e8dcc8'; cc.beginPath(); cc.ellipse(x, y, 14 * s2, 9 * s2, 0.4, 0, 6.283); cc.fill(); cc.strokeStyle = 'rgba(120,90,60,0.5)'; cc.lineWidth = 1.5; cc.stroke(); });
    armor54(cc, 540, 1180, 1.25, T, { glint: o.glint || 0 });
    // a thin sheet of water sliding over the lower part when the wave comes
    if (wv > 0.75) { cc.fillStyle = `rgba(210,235,245,${0.22 * (wv - 0.75) * 4})`; cc.fillRect(-900, edge, W + 1800, 260); }
    if (o.light) { cc.save(); cc.globalCompositeOperation = 'lighter'; glow(cc, 700, 300, 900, '#ffe0b0', 0.3 * o.light); cc.restore(); } };
  if (o.blur) blurLayer(c, o.blur, draw, 1); else draw(c);
  c.restore();
  c.setTransform(1, 0, 0, 1, 0, 0);
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.25, W / 2, H * 0.55, H * 0.75); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
}

// ---------- markers
// the chase: ÉGYPTE (left) … the army … the people … LA MER (right); p = how close the army is (0 far .. 1 caught up)
function chase54(c, p, a, y = 1720) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.6)'; c.beginPath(); c.roundRect(110, y - 100, 860, 200, 28); c.fill();
  const x0 = 190, x1 = 890, px = 760, ax = lerp(250, 690, clamp(p));
  c.strokeStyle = 'rgba(251,231,198,0.35)'; c.lineWidth = 5; c.setLineDash([12, 12]); c.beginPath(); c.moveTo(x0, y); c.lineTo(x1 - 50, y); c.stroke(); c.setLineDash([]);
  const sg = c.createLinearGradient(x1 - 60, 0, x1 + 40, 0); sg.addColorStop(0, 'rgba(60,130,170,0)'); sg.addColorStop(1, 'rgba(60,140,180,0.95)'); c.fillStyle = sg; c.fillRect(x1 - 60, y - 70, 120, 140);
  c.strokeStyle = 'rgba(230,248,255,0.8)'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); for (let yy = y - 60; yy <= y + 60; yy += 6) c.lineTo(x1 - 20 + k * 18 + 5 * Math.sin(yy * 0.15 + k), yy); c.stroke(); }
  c.strokeStyle = '#c84a2a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y); c.lineTo(ax, y); c.stroke();
  c.fillStyle = '#c84a2a'; c.beginPath(); c.arc(ax, y, 16, 0, 6.283); c.fill(); c.fillStyle = '#f6c453'; c.beginPath(); c.arc(px, y, 16, 0, 6.283); c.fill();
  textGlow(c, 'ÉGYPTE', x0 + 20, y - 52, '700 28px Lora', '#fbe7c6', 0.9, '#000', 8); textGlow(c, 'L\'ARMÉE', ax, y + 52, '700 26px Lora', '#ff9a7a', 0.95, '#000', 8);
  textGlow(c, 'MOUSSA', px, y - 52, '700 26px Lora', '#f6c453', 0.95, '#000', 8); textGlow(c, 'LA MER', x1 + 2, y + 56, '700 26px Lora', '#bfe6ff', 0.95, '#000', 8);
  c.restore(); }
// the twelve paths (according to the exegetes): a schematic sea seen from above, twelve dry strips that open one after the other (n fractional)
function paths54(c, n, a, y = 1720) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.6)'; c.beginPath(); c.roundRect(110, y - 110, 860, 220, 28); c.fill();
  const g = c.createLinearGradient(0, y - 80, 0, y + 80); g.addColorStop(0, '#2a7a96'); g.addColorStop(1, '#0e3a52'); c.fillStyle = g; c.beginPath(); c.roundRect(150, y - 80, 780, 160, 16); c.fill();
  for (let i = 0; i < 12; i++) { const x = 190 + i * 64, k = clamp(n - i); if (k <= 0) continue;
    c.fillStyle = hexA('#e8d0a0', 0.4 + 0.6 * k); c.fillRect(x - 9 * k, y - 80, 18 * k, 160); c.strokeStyle = hexA('#ffffff', 0.7 * k); c.lineWidth = 2; c.strokeRect(x - 9 * k, y - 80, 18 * k, 160); }
  textGlow(c, Math.min(12, Math.floor(n + 0.001)) + ' / 12', 540, y - 132, '700 34px Lora', '#f6c453', 0.95, '#000', 10);
  c.restore(); }

// ---------- the hero frame (first and last image): inside the parted sea at sunrise, the walls starting to curl in over Pharaoh's chariot
// T continuous (hook 0.., cta, outro) ; o: z cx cy, crash (0..1 more collapse), arm (Pharaoh's arm raised)
function heroPeople54(T, o = {}) { const arm = o.arm || 0, crash = o.crash || 0;
  return [{ f: 0.05, u: 0.2, chariot: { rider: PHAR54, nemes: true, riderO: { armUp: arm * 0.95, reach: arm > 0 ? 0 : 0.5 }, dist: 40 * T, dir: 1, rear: 0.25 + 0.55 * crash, col: '#8a5a34', ph: 0.2 } },
    { f: -0.6, u: 0.34, chariot: { rider: CHSOLD54[0], dist: 40 * T + 30, dir: 1, rear: 0.5 * crash, col: '#3a2418' } },
    { f: 0.65, u: 0.4, chariot: { rider: CHSOLD54[1], dist: 40 * T + 60, dir: -1, rear: 0.4 * crash, col: '#5a3a24' } },
    { f: -0.2, u: 0.52, chariot: { rider: CHSOLD54[2], dist: 40 * T + 90, dir: 1, col: '#2a1c14' } },
    { f: 0.35, u: 0.62, chariot: { rider: CHSOLD54[0], dist: 40 * T + 120, dir: -1, col: '#4a3020' } }]; }
function hero54(c, T, o = {}) { const crash = o.crash || 0;
  beachView54(c, T, NX54({ sky: 'dawn', to: 'gold', kk: 0.3, k: 1, u0: 0, collapse: 0.22 + 0.05 * Math.sin((T + 100) * 0.6) + 0.5 * crash, hw: 1100,
    people: heroPeople54(T, o), spray: 0.25 + 0.6 * crash, z: 1.0, cy: 960, shake: 0.12 + 0.4 * crash, wallNear: '#1a7088', wallMid: '#0e5068' }, o)); }
function hookTexts54(c, a) { if (a <= 0) return; quote2(c, 'LA MER SE REFERME…', '« JE CROIS ! »', a, 260, 70, 84); seriesTagS54(c, a); }
