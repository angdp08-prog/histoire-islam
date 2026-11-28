
// =====================================================================================================================
// ---------- episode 37: the people of the Sabbath (Al-A'raf 163-166, Al-Baqara 65) · « Histoires du Coran »
// The fishermen of the village, those who broke the Sabbath, those who warned them and those who kept silent are ordinary
// people, faceless. No prophet appears. Allah is never depicted (light, calligraphy only). Ayla (Aqaba / Eilat) = according to
// the exegetes; the nets set on Friday and lifted on Sunday, the wall, the closed doors, the apes recognising their relatives =
// « according to the exegetes / the reports » (Ibn Kathir, al-Tabari, from Ibn Abbas). The transformed people are only ever seen
// as small dark silhouettes of macaques, never grotesque, never hurt: no violence is shown.
function seriesTag37(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 37', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText37(c, a) { ctaText29(c, a); }
const SEED37 = 3700;
const NX37 = (...a) => Object.assign({}, ...a);
// the bay of Ayla seen from the village: land on the left, the gulf on the right; the waterline runs from the horizon to the viewer
const shoreX37 = y => 330 + (y - SEAY) * 0.62 + (noise1(y * 0.004, 3711) * 60 + Math.sin(y * 0.011) * 10) * clamp((y - SEAY) / 200);
const hY37 = y => Math.max(24, (y - SEAY) * 0.8);   // figure height by depth on the flat land of the bay
const WY37 = 1236;                                  // depth of the dividing wall in the wide shot
const FISHER37 = [
  { robe: '#3a5a6a', wrap: '#e8dcc4', skin: '#a8714f', trim: '#c9a35a', band: '#c9a35a', inner: '#e2d8c0' },
  { robe: '#6a4a2e', wrap: '#ece2cc', skin: '#9a6a4c', trim: '#3a2210', band: '#3a2210', inner: '#e0d6c0' },
  { robe: '#2e5a52', wrap: '#dccfb2', skin: '#b07a58', trim: '#d8b070', band: '#d8b070', inner: '#d8ccb0' },
  { robe: '#5a4a6a', wrap: '#e6dcc8', skin: '#94664a', trim: '#b8a070', band: '#b8a070', inner: '#ddd4c0' },
  { robe: '#7a5a2a', wrap: '#efe6d2', skin: '#a8714f', trim: '#4a3018', band: '#4a3018', inner: '#e6dcc6' },
  { robe: '#3a4a5e', wrap: '#d8ccb4', skin: '#8f5f42', trim: '#a89070', band: '#a89070', inner: '#cfc4aa' }];
// those who broke the Sabbath (warm dark reds and browns), those who warned (blue, green, white), those who kept silent (greys)
const TRANS37 = [
  { robe: '#6a2a22', wrap: '#d8c8aa', skin: '#9a6a4c', trim: '#3a1a10', band: '#3a1a10', inner: '#cdbf9e' },
  { robe: '#5a3420', wrap: '#e0d0b0', skin: '#a8714f', trim: '#2a160a', band: '#2a160a', inner: '#d6c8a8' },
  { robe: '#7a3a2a', wrap: '#d4c4a4', skin: '#8f5f42', trim: '#4a2214', band: '#4a2214', inner: '#cabb9a' },
  { robe: '#4a2a26', wrap: '#dccdb0', skin: '#b07a58', trim: '#2a1410', band: '#2a1410', inner: '#d2c4a6' }];
const WARN37 = [
  { robe: '#2a4a7a', wrap: '#f2ead8', skin: '#a8714f', trim: '#e2c27a', band: '#e2c27a', inner: '#f0e8d6' },
  { robe: '#2e6a5a', wrap: '#f4ecdc', skin: '#9a6a4c', trim: '#e8d08a', band: '#e8d08a', inner: '#efe8d8' },
  { robe: '#3a5a8a', wrap: '#efe6d2', skin: '#b07a58', trim: '#d8c080', band: '#d8c080', inner: '#ece4d2' }];
const SILENT37 = [
  { robe: '#6a6a6e', wrap: '#d8d2c6', skin: '#9a6a4c', trim: '#4a4a4e', band: '#4a4a4e', inner: '#cfc9bd' },
  { robe: '#5a5a5e', wrap: '#ccc6ba', skin: '#a8714f', trim: '#3e3e42', band: '#3e3e42', inner: '#c6c0b4' },
  { robe: '#74706a', wrap: '#ddd6ca', skin: '#8f5f42', trim: '#4e4a44', band: '#4e4a44', inner: '#d4cec2' }];
const WOMAN37 = { robe: '#3a4a6e', wrap: '#2e2a3e', skin: '#a8714f', trim: '#d8b45a', band: '#d8b45a', inner: '#5a5a7a', covered: true, agal: false };
const GOLD37 = { sky: 'gold', to: 'day', k: 0.2, sunX: 820, sunY: 860, sunA: 0.9 };
const MORN37 = { sky: 'dawn', to: 'gold', k: 0.45, sunX: 860, sunY: 930, sunA: 0.85 };
const DAY37 = { sky: 'day', to: 'gold', k: 0.2, sunX: 860, sunY: 700, sunA: 0.6 };
const DUSK37 = { sky: 'dusk', to: 'gold', k: 0.3, sunX: 250, sunY: 940, sunA: 0.8, lamp: 0.5 };
const GREY37 = { sky: 'grey', to: 'dawn', k: 0.25, sunA: 0, glit: 0.15 };

// ---------- the mountains of the gulf (red granite of Edom behind the village, the far coast of Sinai across the water)
function ranges37(c, T, nt = 0, px = 0) {
  // a range = profile top(x) on [xa, xb], filled down to the horizon; shaded faces = the same profile shifted right, clipped inside
  const range = (xa, xb, top, col, shade, lit) => { const path = () => { c.beginPath(); c.moveTo(xa, SEAY + 2); for (let x = xa; x <= xb; x += 8) c.lineTo(x, Math.min(SEAY + 2, top(x))); c.lineTo(xb, SEAY + 2); c.closePath(); };
    const g = c.createLinearGradient(0, SEAY - 420, 0, SEAY); g.addColorStop(0, mix(col, '#ffffff', 0.08)); g.addColorStop(1, mix(col, '#000000', 0.12)); c.fillStyle = g; path(); c.fill();
    c.save(); path(); c.clip(); c.fillStyle = shade; c.beginPath(); c.moveTo(xa, SEAY + 2); for (let x = xa; x <= xb; x += 8) c.lineTo(x, top(x - 26) + 18 + noise1(x * 0.02, 77) * 10); c.lineTo(xb, SEAY + 2); c.closePath(); c.fill();
    c.fillStyle = lit; for (let x = xa + 40; x < xb; x += 140) { const y0 = top(x); if (y0 > SEAY - 30) continue; c.beginPath(); c.moveTo(x, y0 + 2); c.quadraticCurveTo(x - 30, (y0 + SEAY) / 2, x - 50, SEAY); c.lineTo(x - 20, SEAY); c.quadraticCurveTo(x - 8, (y0 + SEAY) / 2, x, y0 + 2); c.fill(); } c.restore(); };
  par(c, 0.05, px, 0, () => { // across the gulf (right): long ridge, hazy
    const top = x => SEAY - 14 - ease(clamp((x - 520) / 700)) * (90 + 50 * noise1(x * 0.004, SEED37 + 1)) - noise1(x * 0.02, SEED37 + 2) * 12 * clamp((x - 520) / 200);
    const far = mix('#a07a8a', '#20223a', nt); range(500, 2600, top, far, hexA(mix(far, '#3a2440', 0.4), 0.5), `rgba(255,230,210,${0.06 * (1 - nt)})`);
    haze(c, SEAY + 4, 110, mix('#f4d8c0', '#2a2c48', nt), 0.55); });
  par(c, 0.12, px, 0, () => { // behind the village (left): the red granite of Edom, dropping into the sea
    const top = x => SEAY - 330 * ease(clamp((560 - x) / 1000)) - noise1(x * 0.006, SEED37 + 3) * 90 * clamp((560 - x) / 400) - noise1(x * 0.03, SEED37 + 4) * 14 * clamp((560 - x) / 120) + 4;
    const col = mix('#b0706a', '#22223a', nt); range(-2400, 600, top, col, hexA(mix(col, '#40202a', 0.45), 0.55), `rgba(255,220,190,${0.1 * (1 - nt)})`);
    haze(c, SEAY + 6, 170, mix('#f2d2b8', '#262842', nt), 0.5); });
}
// ---------- fish breaking the surface (« their fish came to them, visible on the surface », Al-A'raf 163)
// one fish: (x, y) = waterline, L = length, q 0..1 = phase of one surfacing (back, then fin, then gone), dir
function surfFish37(c, x, y, L, q, dir, nt = 0) { if (q <= 0 || q >= 1) return;
  const a = Math.sin(Math.PI * q), s = L / 100, xx = x + dir * (q - 0.5) * 40 * s;
  c.save(); c.translate(xx, y); c.scale(dir * s, s);
  c.strokeStyle = `rgba(235,248,255,${0.5 * (1 - q * 0.6) * (1 - nt * 0.5)})`; c.lineWidth = 2.2 / s * Math.max(0.6, s); // rings on the water
  c.beginPath(); c.ellipse(-10, 2, 40 + q * 70, (40 + q * 70) * 0.22, 0, 0, 6.283); c.stroke();
  c.strokeStyle = `rgba(235,248,255,${0.3 * (1 - q) * (1 - nt * 0.5)})`; c.beginPath(); c.ellipse(-10, 2, 20 + q * 120, (20 + q * 120) * 0.22, 0, 0, 6.283); c.stroke();
  c.save(); c.beginPath(); c.rect(-200, -200, 400, 202); c.clip(); // only what is above the water
  const up = 20 * a - 12, body = mix('#3e5e70', '#0c1420', nt), lt = mix('#cfe4ec', '#3a4a5a', nt);
  const g = c.createLinearGradient(0, -up - 18, 0, -up + 18); g.addColorStop(0, body); g.addColorStop(0.55, mix(body, lt, 0.6)); g.addColorStop(1, lt);
  c.fillStyle = g; c.beginPath(); c.moveTo(-50, -up + 4); c.bezierCurveTo(-30, -up - 20, 30, -up - 22, 52, -up - 2); c.quadraticCurveTo(56, -up + 4, 50, -up + 8); c.bezierCurveTo(20, -up + 18, -30, -up + 16, -50, -up + 4); c.fill();
  c.fillStyle = mix(body, '#000000', 0.2); c.beginPath(); c.moveTo(-12, -up - 16); c.quadraticCurveTo(0, -up - 34 * a, 16, -up - 17); c.closePath(); c.fill(); // dorsal fin
  c.beginPath(); c.moveTo(-50, -up + 4); c.lineTo(-72, -up - 12 - 6 * Math.sin(q * 30)); c.quadraticCurveTo(-64, -up + 4, -72, -up + 18); c.closePath(); c.fill(); // tail
  c.strokeStyle = `rgba(255,255,255,${0.45 * (1 - nt * 0.6)})`; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-30, -up - 10); c.quadraticCurveTo(10, -up - 18, 44, -up - 4); c.stroke(); // wet highlight
  c.restore();
  c.fillStyle = `rgba(250,252,255,${0.65 * a * (1 - nt * 0.5)})`; for (let k = 0; k < 5; k++) { const ang = -0.3 - k * 0.6, rr = 30 + 26 * q; c.beginPath(); c.arc(Math.cos(ang) * rr * 1.4, -Math.abs(Math.sin(ang)) * rr * 0.8 * a, 2.6, 0, 6.283); c.fill(); } // spray
  c.restore();
}
const FISH37 = (() => { const r = rng(SEED37 + 20), L = []; for (let i = 0; i < 160; i++) L.push({ u: r(), v: r(), ph: r(), sp: 0.28 + r() * 0.3, dir: r() < 0.5 ? -1 : 1 }); return L; })();
// a field of fish; map(u, v) -> [x, y, L] or null; k = how many (0..1)
function fishField37(c, T, k, map, o = {}) { if (k <= 0) return; T += 100; const n = Math.round(FISH37.length * clamp(k)), list = [];
  for (let i = 0; i < n; i++) { const f = FISH37[i], p = map(f.u, f.v); if (p) list.push([p, f]); }
  list.sort((a, b) => a[0][1] - b[0][1]).forEach(([[x, y, L], f]) => { const q = ((T * f.sp + f.ph) % 1) / 0.62; surfFish37(c, x, y, L, q, f.dir, o.night || 0); });
}

// ---------- the bay and the village (wide). o: z cx cy px shake sky to k sunX sunY sunA night lamp fish wall (0..1 built) nets (0..1 staked) catch (fish in the nets)
//            boats (fishing boats out at sea) beached walkers post fg tint light lightX lightW
const VILL37 = (() => { const r = rng(SEED37 + 30), L = [];
  [1046, 1066, 1090, 1118, 1150, 1186, 1226, 1272, 1324, 1384].forEach((y, row) => { const s = hY37(y) / 400, w0 = 300 * s;
    for (let x = shoreX37(y) - 230 * s - 60 * s - r() * 80 * s; x > -1500; x -= w0 * (1.05 + r() * 0.35)) {
      if (row >= 8 && x > -120 && x < 360) continue; // a clearing at the front (the village square)
      L.push({ x, y: y + r() * 6, w: w0 * (0.8 + r() * 0.4), h: 230 * s * (0.75 + r() * 0.5), col: mix('#c8a47e', '#e6d6b8', r()), lw: r(), palm: r() < 0.22, ps: r() }); } });
  return L.sort((a, b) => a.y - b.y); })();
function house37(c, p, T, nt, lamp, o = {}) { house(c, p.x, p.y, p.w, p.h, mix(p.col, '#22222e', nt * 0.75), { lamp: p.lw > 0.45 ? lamp : 0, t: T + 100 + p.x * 0.01, doorOpen: o.doorOpen }); }
function bay37(c, T, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1150, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const nt = o.night || 0, px = o.px || 0;
  seaSet27(c, T, { sky: o.sky || 'gold', to: o.to, k: o.k, sunX: o.sunX === undefined ? 820 : o.sunX, sunY: o.sunY === undefined ? 860 : o.sunY, sunA: o.sunA === undefined ? 0.8 : o.sunA, night: nt, sails: false, birds: o.birds, glit: o.glit, px });
  if (o.stars) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); stars(c, T, 160, SEED37 + 5, [0, 0, W, 900], o.stars); c.restore(); }
  if (o.moon) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); moon(c, o.moonX || 840, o.moonY || 380, 40, o.moon); c.restore(); }
  ranges37(c, T, nt, px);
  if (o.boats) { [[880, 1060, 0.09, 1], [1180, 1120, 0.13, 2], [700, 1030, 0.06, 3]].forEach(([x, y, s, i]) => { boat27(c, x - (T * 4 * i) % 60, y, s, T + i, { night: nt, crew: (cc, dy) => fig(cc, FISHER37[i], { x: -60, y: dy(-60), h: 300, dir: 1, t: T + i, light: 0.8, ink: 0.5 }) }); seaFront27(c, T, y + 4, x - 500 * s, x + 500 * s, { sky: o.sky || 'gold', to: o.to, k: o.k, night: nt }); }); }
  // the land of the village
  const land = mix('#d2b48a', '#2a2834', nt * 0.8), landD = mix('#a88a64', '#1c1c26', nt * 0.8);
  const g = c.createLinearGradient(0, SEAY, 0, H + 300); g.addColorStop(0, mix(land, '#e8d8c0', 0.3)); g.addColorStop(0.4, land); g.addColorStop(1, landD);
  c.fillStyle = g; c.beginPath(); c.moveTo(-2400, SEAY - 2); for (let y = SEAY - 2; y <= H + 700; y += 10) c.lineTo(shoreX37(y), y); c.lineTo(-2400, H + 700); c.closePath(); c.fill();
  c.fillStyle = hexA(mix('#8a7458', '#141420', nt * 0.8), 0.35); c.beginPath(); for (let y = SEAY; y <= H + 700; y += 10) c.lineTo(shoreX37(y), y); for (let y = H + 700; y >= SEAY; y -= 10) c.lineTo(shoreX37(y) - 8 - (y - SEAY) * 0.12, y); c.closePath(); c.fill(); // wet sand
  const sw = Math.sin(T * 0.9) * 0.5 + 0.5; c.strokeStyle = `rgba(245,250,255,${0.7 * (1 - nt * 0.5)})`; c.lineCap = 'round'; // foam
  for (let y = SEAY + 4; y < H + 600; y += 8) { const q = (y - SEAY) / 900; c.lineWidth = 1 + q * 5; c.beginPath(); c.moveTo(shoreX37(y) + 2 + sw * q * 14, y); c.lineTo(shoreX37(y + 8) + 2 + sw * q * 14, y + 8); c.stroke(); }
  const r = rng(SEED37 + 40); // pebbles and tufts on the land
  for (let i = 0; i < 90; i++) { const y = SEAY + 40 + Math.pow(r(), 0.7) * (H + 200 - SEAY), x = shoreX37(y) - 30 - r() * 1600, sz = 1 + (y - SEAY) * 0.012; c.fillStyle = hexA(mix(land, r() > 0.5 ? '#000000' : '#fff4dc', 0.3), 0.55); c.beginPath(); c.ellipse(x, y, sz * 3, sz, 0, 0, 6.283); c.fill(); }
  // the village: rows of flat-roofed houses and palms; the wall (if any) between the rows
  const wall = o.wall || 0;
  const drawRow = p => { if (wall > 0 && p.y >= WY37 && p.y < WY37 + 70 && p.x > -900) return; house37(c, p, T, nt, o.lamp || 0); if (p.palm) datePalm(c, p.x + p.w * 0.6, p.y + 2, hY37(p.y) / 400 * (0.9 + p.ps * 0.3), mix('#3e5a2e', '#141a1a', nt * 0.8), T, SEED37 + 50 + Math.round(p.x)); };
  VILL37.filter(p => p.y < WY37).forEach(drawRow);
  if (o.farProps) o.farProps(c);
  if (wall > 0) wallWide37(c, T, wall, nt);
  VILL37.filter(p => p.y >= WY37).forEach(drawRow);
  if (o.beached !== false) [[1300, 0.11], [1420, 0.15]].forEach(([y, s], i) => { const x = shoreX37(y) - 130 * s * 4 - 20; boat27(c, x, y - 60 * s, s, T, { still: true, sail: 0, night: nt, wood: i ? '#8a5a32' : '#7a4a2a' }); });
  if (o.nets) nets37(c, T, o.nets, o.catch || 0, nt);
  if (o.fish) fishField37(c, T, o.fish, (u, v) => { const y = lerp(1040, 1900, Math.pow(u, 1.3)), x = shoreX37(y) + 40 + v * (120 + (y - SEAY) * 0.75); return [x, y, hY37(y) * 0.2]; }, { night: nt });
  if (o.light) lightFromAbove(c, T, o.lightX || 540, o.light, o.lightW || 380);
  if (o.walkers) o.walkers(c);
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 9, bc => { bc.save(); fgShore(bc, T); bc.restore(); }, 3);
  if (nt && o.vignette !== false) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.2, W / 2, H * 0.55, H * 0.75); v.addColorStop(0, 'rgba(4,4,12,0)'); v.addColorStop(1, `rgba(4,4,12,${0.5 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H); c.restore(); }
  if (o.tint) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = o.tint; c.fillRect(0, 0, W, H); c.restore(); }
  c.setTransform(1, 0, 0, 1, 0, 0);
}
// the dividing wall seen from afar: mud brick on a stone footing, from the left edge to the water; k 0..1 = built
function wallWide37(c, T, k, nt) { const y = WY37, s = hY37(y) / 400, h = 200 * s * clamp(k * 1.15), x1 = shoreX37(y) - 14;
  if (h <= 0) return; const col = mix('#b88a5e', '#24222e', nt * 0.8);
  const g = c.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, mix(col, '#fff0d8', 0.2)); g.addColorStop(1, mix(col, '#2a1a10', 0.3));
  c.fillStyle = g; c.beginPath(); c.moveTo(-1600, y); for (let x = -1600; x <= x1; x += 8) { const built = clamp((k * 1.15 - 0.15) * 1.0 + (x1 - x) / 3000); c.lineTo(x, y - h * (0.6 + 0.4 * built) - (Math.floor(x / (12 * s + 1)) % 2) * 0 ); } c.lineTo(x1, y); c.closePath(); c.fill();
  c.strokeStyle = hexA(mix(col, '#000000', 0.5), 0.3); c.lineWidth = 1; for (let yy = y - 6 * s; yy > y - h; yy -= 9 * s) { c.beginPath(); c.moveTo(-1600, yy); c.lineTo(x1, yy); c.stroke(); }
  c.fillStyle = mix(col, '#fff4e0', 0.4); c.fillRect(-1600, y - h - 3 * s, x1 + 1600, 4 * s); // coping
  c.fillStyle = 'rgba(10,6,4,0.25)'; c.fillRect(-1600, y, x1 + 1600, 6 * s);
}
// stakes and nets in the shallows along the waterline of the wide shot (k = staked, ca = fish caught in them)
function nets37(c, T, k, ca, nt) { T += 100;
  const ys = [1210, 1290, 1380, 1480, 1590, 1710].filter((y, i) => i < Math.round(6 * k));
  ys.forEach((y, i) => { const s = hY37(y) / 400, x0 = shoreX37(y) + 40 * s, x1 = x0 + 360 * s, top = y - 70 * s, col = mix('#4a3420', '#141018', nt * 0.7);
    if (ca > 0) fishField37(c, T, ca * 0.25, (u, v) => { const yy = y + 4 * s + u * 8 * s; return [x0 + 20 * s + v * (x1 - x0 - 40 * s), yy, hY37(y) * 0.18]; }, { night: nt });
    c.strokeStyle = hexA(mix('#3a3024', '#101018', nt * 0.7), 0.7); c.lineWidth = Math.max(1, 1.3 * s);
    for (let x = x0; x <= x1; x += 18 * s) { c.beginPath(); c.moveTo(x, top + 8 * s); c.lineTo(x, y + 3 * s); c.stroke(); }
    for (let yy = top + 12 * s; yy < y; yy += 14 * s) { c.beginPath(); c.moveTo(x0, yy); c.lineTo(x1, yy + Math.sin(T * 1.2 + yy) * 1); c.stroke(); }
    c.strokeStyle = col; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(x0, top + 6 * s); c.quadraticCurveTo((x0 + x1) / 2, top + 22 * s, x1, top + 6 * s); c.stroke();
    [x0, (x0 + x1) / 2, x1].forEach(x => { c.lineWidth = 6 * s; c.beginPath(); c.moveTo(x, top - 10 * s); c.lineTo(x, y + 4 * s); c.stroke(); c.strokeStyle = `rgba(240,250,255,${0.5 * (1 - nt * 0.5)})`; c.lineWidth = 2 * s; c.beginPath(); c.ellipse(x, y + 4 * s, 10 * s, 3 * s, 0, 0, 6.283); c.stroke(); c.strokeStyle = col; });
    c.fillStyle = mix('#d8a050', '#3a3030', nt * 0.7); for (let x = x0 + 30 * s; x < x1; x += 50 * s) { c.beginPath(); c.ellipse(x, top + 6 * s + Math.sin(Math.PI * (x - x0) / (x1 - x0)) * 15 * s, 5 * s, 3 * s, 0, 0, 6.283); c.fill(); } }); // cork floats
}

// ---------- the beach at the waterline, close (eye level): sea to the horizon, sand at the bottom (shore27 / sandY27)
// o: sky to k sunX sunY sunA night fish (surfacing near the shore) empty net (0..1 staked) catch haul (net pulled onto the sand with its fish) walkers post z cx cy
const NETY37 = 1420, NETX0 = 120, NETX1 = 980;
function beach37(c, T, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1200, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const nt = o.night || 0, sk = o.sky || 'gold';
  seaSet27(c, T, { sky: sk, to: o.to, k: o.k, sunX: o.sunX === undefined ? 820 : o.sunX, sunY: o.sunY === undefined ? 860 : o.sunY, sunA: o.sunA === undefined ? 0.8 : o.sunA, night: nt, sails: false, birds: o.birds, glit: o.glit });
  if (o.stars) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); stars(c, T, 160, SEED37 + 6, [0, 0, W, 900], o.stars); c.restore(); }
  ranges37(c, T, nt, o.px || 0);
  if (o.boatsFar) [[860, 1050, 0.08, 1], [300, 1070, 0.1, 2]].forEach(([x, y, s, i]) => { boat27(c, x, y, s, T + i, { night: nt, crew: (cc, dy) => fig(cc, FISHER37[i], { x: -60, y: dy(-60), h: 300, dir: 1, t: T + i, light: 0.8, ink: 0.5 }) }); seaFront27(c, T, y + 4, x - 500 * s, x + 500 * s, { sky: sk, to: o.to, k: o.k, night: nt }); });
  const fishMap = (u, v) => { const y = lerp(SEAY + 40, 1470, Math.pow(u, 0.6)), s = (y - SEAY) / 460; return [-200 + v * 1480, y, 160 * s]; };
  if (o.fish) fishField37(c, T, o.fish, fishMap, { night: nt });
  if (o.net) netClose37(c, T, o.net, o.catch || 0, nt);
  shore27(c, T, { rock: false, sand: o.sand || '#d6b486', night: nt, seed: SEED37 + 60 });
  if (o.haul) haul37(c, T, o.haul, nt);
  if (o.props) o.props(c);
  if (o.light) lightFromAbove(c, T, o.lightX || 540, o.light, o.lightW || 360);
  if (o.walkers) o.walkers(c);
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 9, bc => { bc.save(); fgShore(bc, T); bc.restore(); }, 3);
  if (nt && o.vignette !== false) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.2, W / 2, H * 0.55, H * 0.75); v.addColorStop(0, 'rgba(4,4,12,0)'); v.addColorStop(1, `rgba(4,4,12,${0.5 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H); c.restore(); }
  if (o.tint) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = o.tint; c.fillRect(0, 0, W, H); c.restore(); }
  c.setTransform(1, 0, 0, 1, 0, 0);
}
// the staked net in the shallows, close: stakes, top rope with cork floats, mesh down to the water; k = how many stakes are planted
function netClose37(c, T, k, ca, nt) { T += 100; const n = 7, xs = [...Array(n).keys()].map(i => lerp(NETX0, NETX1, i / (n - 1))), m = Math.round(clamp(k) * n), wl = NETY37;
  if (m <= 0) return; const xe = xs[m - 1], top = x => wl - 150 + Math.sin(Math.PI * ((x - NETX0) / (NETX1 - NETX0)) * (n - 1)) * 0;
  const rope = x => { const i = Math.min(n - 2, Math.floor((x - NETX0) / ((NETX1 - NETX0) / (n - 1)))), q = (x - xs[i]) / (xs[1] - xs[0]); return wl - 150 + Math.sin(Math.PI * q) * 22; };
  if (ca > 0) { const r = rng(SEED37 + 70); for (let i = 0; i < Math.round(26 * ca); i++) { const x = NETX0 + 30 + r() * (xe - NETX0 - 60), ph = r(), q = ((T * (0.9 + r() * 0.8) + ph) % 1); surfFish37(c, x, wl - 2 + r() * 10, 70 + r() * 30, q, r() < 0.5 ? -1 : 1, nt); } // fish thrashing inside the net
    c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(240,250,255,${0.18 * ca})`; c.fillRect(NETX0, wl - 14, xe - NETX0, 18); c.restore(); }
  if (m > 1) { c.strokeStyle = hexA(mix('#3a3024', '#101018', nt * 0.7), 0.75); c.lineWidth = 1.6;
    for (let x = NETX0; x <= xe; x += 16) { c.beginPath(); c.moveTo(x, rope(x) + 4); c.lineTo(x + Math.sin(T + x) * 1.5, wl + 2); c.stroke(); }
    for (let j = 0; j < 9; j++) { c.beginPath(); for (let x = NETX0; x <= xe; x += 12) { const v = lerp(rope(x) + 8, wl, j / 8); x === NETX0 ? c.moveTo(x, v) : c.lineTo(x, v); } c.stroke(); }
    c.strokeStyle = mix('#5a4028', '#141018', nt * 0.7); c.lineWidth = 4; c.beginPath(); for (let x = NETX0; x <= xe; x += 8) x === NETX0 ? c.moveTo(x, rope(x)) : c.lineTo(x, rope(x)); c.stroke();
    c.fillStyle = mix('#d8a050', '#3a3030', nt * 0.7); for (let x = NETX0 + 40; x < xe; x += 62) { c.beginPath(); c.ellipse(x, rope(x), 9, 5, 0, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(60,30,10,0.5)'; c.lineWidth = 1.5; c.stroke(); } }
  for (let i = 0; i < m; i++) { const x = xs[i], wood = mix('#6a4a2a', '#141018', nt * 0.7);
    c.fillStyle = 'rgba(10,20,30,0.25)'; c.beginPath(); c.ellipse(x + 4, wl + 30, 9, 26, 0, 0, 6.283); c.fill(); // reflection
    c.strokeStyle = wood; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, wl - 190); c.lineTo(x + 2, wl + 4); c.stroke();
    c.strokeStyle = mix(wood, '#ffe0b0', 0.3); c.lineWidth = 3; c.beginPath(); c.moveTo(x - 3, wl - 186); c.lineTo(x - 1, wl); c.stroke();
    c.strokeStyle = `rgba(240,250,255,${0.6 * (1 - nt * 0.5)})`; c.lineWidth = 2.5; c.beginPath(); c.ellipse(x + 1, wl + 4, 18 + Math.sin(T * 2 + i) * 3, 5, 0, 0, 6.283); c.stroke(); }
}
// the full net pulled up on the sand: a heap of mesh with silver fish (k 0..1 = how full / how far up the beach)
function haul37(c, T, k, nt) { T += 100; const cx = 560, cy = sandY27(560) + 170, r = rng(SEED37 + 80), n = Math.round(46 * k);
  c.fillStyle = 'rgba(30,20,10,0.25)'; c.beginPath(); c.ellipse(cx, cy + 30, 300 * k + 60, 40 * k + 10, 0, 0, 6.283); c.fill();
  for (let i = 0; i < n; i++) { const a = r() * 6.283, rr = Math.sqrt(r()), x = cx + Math.cos(a) * rr * 260 * k, y = cy + Math.sin(a) * rr * 40 * k - (1 - rr) * 60 * k;
    fish27(c, x, y, 0.42 + r() * 0.2, r() * 6.283, T + i, { alive: 0.4 * (r() < 0.3 ? 1 : 0) }); }
  c.strokeStyle = 'rgba(50,36,22,0.6)'; c.lineWidth = 1.5; for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(cx + i * 22 * k - 60, cy - 80 * k); c.quadraticCurveTo(cx + i * 24 * k, cy - 10, cx + i * 26 * k + 40, cy + 40 * k); c.stroke(); c.beginPath(); c.moveTo(cx + i * 22 * k + 60, cy - 80 * k); c.quadraticCurveTo(cx + i * 24 * k, cy - 10, cx + i * 26 * k - 40, cy + 40 * k); c.stroke(); }
  c.strokeStyle = '#7a5a34'; c.lineWidth = 5; c.beginPath(); c.moveTo(cx - 280 * k, cy - 20); c.quadraticCurveTo(cx - 400, cy - 60, cx - 520, cy - 40); c.stroke(); // the hauling rope
}

// ---------- the macaque (the transformed people: « be apes, despised », Al-A'raf 166 / Al-Baqara 65): small, dark, never grotesque
// (x, y) = ground, s = scale (~110 px tall sitting at s = 1), o.pose sit / walk, o.dir, o.look 0..1 (head raised), o.bow 0..1 (head lowered), o.rim (light from behind), o.walk (phase)
function ape37(c, x, y, s, T, o = {}) { T += 100; const dir = o.dir || 1, col = o.col || '#3a2a22', dk = mix(col, '#000000', 0.45), lt = mix(col, o.rimCol || '#ffd8a0', 0.45 * (o.rim === undefined ? 0.6 : o.rim)), br = Math.sin(T * 1.6 + x) * 0.8;
  c.save(); c.translate(x, y); c.scale(dir * s, s); c.lineCap = 'round'; c.lineJoin = 'round';
  c.fillStyle = 'rgba(10,6,4,0.28)'; c.beginPath(); c.ellipse(0, 1, 44, 6, 0, 0, 6.283); c.fill();
  if ((o.pose || 'sit') === 'sit') { const lk = o.look || 0, bw = o.bow || 0, hx = 18 + lk * 2 - bw * 2, hy = -86 - lk * 6 + bw * 16 + br;
    c.strokeStyle = dk; c.lineWidth = 6; c.beginPath(); c.moveTo(-26, -10); c.quadraticCurveTo(-60, -2, -70, -14 + Math.sin(T * 0.8) * 3); c.stroke(); // tail
    const g = c.createLinearGradient(-40, 0, 30, 0); g.addColorStop(0, lt); g.addColorStop(0.35, col); g.addColorStop(1, dk);
    c.fillStyle = g; c.beginPath(); c.ellipse(-8, -44 + br * 0.5, 26, 36, -0.28 + bw * 0.2, 0, 6.283); c.fill(); // body
    c.beginPath(); c.ellipse(-2, -14, 26, 15, 0.1, 0, 6.283); c.fill(); // haunch
    c.fillStyle = dk; c.beginPath(); c.ellipse(18, -3, 12, 5, 0, 0, 6.283); c.fill(); // foot
    c.strokeStyle = col; c.lineWidth = 11; c.beginPath(); c.moveTo(8, -64 + br * 0.5); c.quadraticCurveTo(22, -38, 18 + bw * 4, -6); c.stroke(); // arm
    c.fillStyle = dk; c.beginPath(); c.ellipse(20 + bw * 4, -4, 7, 5, 0, 0, 6.283); c.fill();
    c.fillStyle = g; c.beginPath(); c.arc(hx, hy, 17, 0, 6.283); c.fill(); // head
    c.fillStyle = col; c.beginPath(); c.arc(hx - 13, hy - 4, 6, 0, 6.283); c.fill(); // ear
    c.fillStyle = mix(col, '#6a4a3a', 0.5); c.beginPath(); c.ellipse(hx + 12, hy + 4 + lk * 1, 9, 7.5, 0.2 + bw * 0.5 - lk * 0.4, 0, 6.283); c.fill(); // muzzle (no features)
    c.fillStyle = hexA(dk, 0.6); c.beginPath(); c.ellipse(hx + 8, hy - 7, 10, 3.5, 0.15, 0, 6.283); c.fill(); // brow in shadow
    c.strokeStyle = hexA(lt, 0.5); c.lineWidth = 2; c.beginPath(); c.arc(hx, hy, 17, 3.3, 4.6); c.stroke(); // rim
  } else { const ph = (o.walk || 0) * Math.PI * 2, S = Math.sin(ph), C = Math.cos(ph);
    c.strokeStyle = dk; c.lineWidth = 6; c.beginPath(); c.moveTo(-38, -50); c.quadraticCurveTo(-60, -80, -52, -98 + Math.sin(T) * 3); c.stroke(); // tail up
    const leg = (hx, hy, p, near) => { c.strokeStyle = near ? col : dk; c.lineWidth = near ? 9 : 8; const fx = hx + Math.sin(p) * 14, lift = Math.max(0, Math.cos(p)) * 6; c.beginPath(); c.moveTo(hx, hy); c.quadraticCurveTo(hx + 6, (hy - lift) * 0.5, fx, -lift); c.stroke(); };
    leg(-24, -44, ph + Math.PI, false); leg(26, -46, ph, false);
    const g = c.createLinearGradient(0, -80, 0, -20); g.addColorStop(0, lt); g.addColorStop(0.4, col); g.addColorStop(1, dk);
    c.fillStyle = g; c.beginPath(); c.ellipse(0, -50 + Math.abs(S) * 1.5, 42, 20, -0.08, 0, 6.283); c.fill();
    leg(-20, -42, ph, true); leg(28, -44, ph + Math.PI, true);
    c.beginPath(); c.arc(46, -64, 15, 0, 6.283); c.fill(); c.fillStyle = mix(col, '#6a4a3a', 0.5); c.beginPath(); c.ellipse(58, -60, 8, 6.5, 0.2, 0, 6.283); c.fill();
    c.fillStyle = col; c.beginPath(); c.arc(36, -70, 5, 0, 6.283); c.fill(); }
  c.restore();
}

// ---------- the wall that separated the two halves of the village, close (seen from the side of those who warned)
// o: z cx cy sky to k sunX sunY build (0..1 the wall rising) roofs (houses beyond) apes (0..1 how many on the roofs) silence (no smoke) smoke ladder walkers post
const WT37 = 1240, WB37 = 1630; // wall top / foot (close)
const ROOFS37 = [[-260, 300, 420], [90, 260, 330], [380, 300, 470], [700, 250, 360], [960, 320, 440], [1260, 280, 380]];
const APES37 = [[120, 1, 0.9, 1, 0.2], [330, 2, 1.0, -1, 0], [450, 2, 0.8, 1, 0.5], [900, 4, 1.05, -1, 0.3], [700, 3, 0.85, 1, 0], [-220, 0, 0.95, 1, 0.4], [1030, 4, 0.8, 1, 0]];
function roofTop37(i) { const [x, w, h] = ROOFS37[i]; return [x, 1360 - h - 6]; }
function wallClose37(c, T, x0, x1, top, foot, o = {}) { const col = o.col || '#b98a5c', nt = o.night || 0, cw = mix(col, '#262430', nt * 0.75), r = rng(SEED37 + 90);
  const g = c.createLinearGradient(0, top, 0, foot); g.addColorStop(0, mix(cw, '#fff0d8', 0.22)); g.addColorStop(0.7, cw); g.addColorStop(1, mix(cw, '#2a1a10', 0.35));
  c.fillStyle = g; c.fillRect(x0, top, x1 - x0, foot - top);
  c.save(); c.beginPath(); c.rect(x0, top, x1 - x0, foot - top); c.clip();
  for (let y = top + 6, row = 0; y < foot; y += 34, row++) { // mud bricks with mortar, each a little different
    for (let x = x0 - (row % 2) * 40; x < x1; x += 80) { c.fillStyle = hexA(mix(cw, r() > 0.5 ? '#fff0d8' : '#3a2214', 0.12 + r() * 0.12), 0.7); c.fillRect(x + 3, y + 3, 74, 28); } }
  c.strokeStyle = hexA(mix(cw, '#000000', 0.5), 0.28); c.lineWidth = 2; for (let y = top + 6; y < foot; y += 34) { c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); }
  const sb = foot - 120; c.fillStyle = mix('#8a7a68', '#22222c', nt * 0.75); c.fillRect(x0, sb, x1 - x0, foot - sb); // stone footing
  for (let x = x0, k = 0; x < x1; k++) { const w = 70 + r() * 70; c.fillStyle = hexA(mix('#9a8a76', r() > 0.5 ? '#ffffff' : '#000000', 0.15), 0.9); c.beginPath(); c.roundRect(x + 3, sb + 4 + (k % 2) * 6, w - 6, 50, 8); c.fill(); c.beginPath(); c.roundRect(x + 3 + w * 0.3, sb + 62, w - 6, 50, 8); c.fill(); x += w; }
  const gs = c.createLinearGradient(0, top, 0, top + 60); gs.addColorStop(0, 'rgba(255,240,210,0.25)'); gs.addColorStop(1, 'rgba(255,240,210,0)'); c.fillStyle = gs; c.fillRect(x0, top, x1 - x0, 60);
  c.restore();
  c.fillStyle = mix(cw, '#fff4e0', 0.35); c.fillRect(x0, top - 10, x1 - x0, 14); c.fillStyle = hexA(mix(cw, '#000000', 0.4), 0.5); c.fillRect(x0, top + 4, x1 - x0, 4); // coping
  c.fillStyle = 'rgba(10,6,4,0.3)'; c.fillRect(x0, foot - 4, x1 - x0, 14);
}
// the wall being built (k = height reached): the top is a ragged line of bricks, a little higher on the left
function wallBuilding37(c, T, k, o = {}) { const topY = x => lerp(WB37 - 30, WT37, clamp(k * 1.25 - (x + 300) / 2400 * 0.25)), r = rng(SEED37 + 91);
  c.save(); c.beginPath(); c.moveTo(-900, WB37 + 10); for (let x = -900; x <= 2000; x += 80) { const y = topY(x) + (Math.floor(x / 80) % 3 === 0 ? 34 : 0); c.lineTo(x, y); c.lineTo(x + 80, y); } c.lineTo(2000, WB37 + 10); c.closePath(); c.clip();
  wallClose37(c, T, -900, 2000, WT37, WB37, o); c.restore();
}
function ladder37(c, x0, y0, x1, y1, s = 1, nt = 0) { const wood = mix('#7a5432', '#1a1820', nt * 0.7), w = 34 * s, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L * w, ny = dx / L * w;
  c.strokeStyle = 'rgba(10,6,4,0.25)'; c.lineWidth = 10 * s; c.beginPath(); c.moveTo(x0 + 18, y0); c.lineTo(x1 + 30, y1 + 10); c.stroke();
  c.strokeStyle = wood; c.lineCap = 'round'; c.lineWidth = 7 * s; for (let k = 1; k < 12; k++) { const q = k / 12; c.beginPath(); c.moveTo(lerp(x0, x1, q) - nx, lerp(y0, y1, q) - ny); c.lineTo(lerp(x0, x1, q) + nx, lerp(y0, y1, q) + ny); c.stroke(); }
  c.lineWidth = 10 * s; [-1, 1].forEach(sd => { c.beginPath(); c.moveTo(x0 + sd * nx, y0 + sd * ny); c.lineTo(x1 + sd * nx, y1 + sd * ny); c.stroke(); });
  c.strokeStyle = mix(wood, '#ffe0b0', 0.3); c.lineWidth = 3 * s; c.beginPath(); c.moveTo(x0 - nx - 3, y0 - ny); c.lineTo(x1 - nx - 3, y1 - ny); c.stroke(); }
// ladder rung position: q 0..1 along the ladder
const rungAt37 = (x0, y0, x1, y1, q) => [lerp(x0, x1, q), lerp(y0, y1, q)];
function wallSet37(c, T, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1200, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const nt = o.night || 0, sk = o.sky || 'dawn';
  sky27(c, sk, o.to, o.k);
  if (o.sunA !== 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, o.sunX || 760, o.sunY || 1040, 560, '#ffd8a0', 0.35 * (o.sunA || 1)); c.restore(); sun(c, o.sunX || 760, o.sunY || 1040, 44, '#ffe2a8', o.sunA || 1); }
  cloudBank(c, T, 300, 5, mix('#ffe6c8', '#2a2a44', nt), 0.12, SEED37 + 7, 5);
  par(c, -0.8, 0, 0, () => { ridgeW(c, 1120, 160, 0.0024, SEED37 + 8, mix('#b07a74', '#1c1e30', nt)); hazeW(c, 1150, 200, mix('#f6d6b8', '#262842', nt), 0.55); });
  const gg = c.createLinearGradient(0, 1150, 0, H + 200); gg.addColorStop(0, mix('#c8a882', '#24222e', nt * 0.8)); gg.addColorStop(1, mix('#8a6a4a', '#14121a', nt * 0.8)); c.fillStyle = gg; c.fillRect(-1600, 1150, 4300, H + 600);
  // the other half of the village beyond the wall (roofs only above the wall): no smoke, no lamp
  ROOFS37.forEach(([x, w, h], i) => { house(c, x, 1360, w, h, mix(mix('#c8a47e', '#e2d0b0', (i % 3) / 2), '#24222e', nt * 0.75), { lamp: o.lamp ? 0.6 : 0, t: T + 100 + i });
    if (o.smoke) smoke(c, T + 100, x + w * 0.3, 1360 - h - 10, 4, SEED37 + 92 + i, '#b8aaa0', 0.18, 0.6, 50);
    if (false) { c.strokeStyle = 'rgba(60,44,30,0.55)'; c.lineWidth = 1.5; for (let k = 0; k < 14; k++) { c.beginPath(); c.moveTo(x - w * 0.4 + k * 12, 1360 - h - 4); c.lineTo(x - w * 0.42 + k * 12 + 6, 1360 - h + 70); c.stroke(); } } }); // a net drying over the parapet
  if (o.apes) APES37.forEach(([x, i, s, d, lk], k) => { if (k >= Math.round(o.apes * APES37.length)) return; const [, ry] = roofTop37(i); ape37(c, x, ry, 0.62 * s, T + k, { dir: d, look: lk, rim: 0.9, rimCol: '#ffd8a0', col: mix('#3a2a22', '#14101a', nt * 0.5) }); });
  if (o.farProps) o.farProps(c);
  if (o.build !== undefined) wallBuilding37(c, T, o.build, { night: nt }); else wallClose37(c, T, -900, 2000, WT37, WB37, { night: nt });
  const fg = c.createLinearGradient(0, WB37, 0, H + 200); fg.addColorStop(0, mix('#b8946a', '#22202a', nt * 0.8)); fg.addColorStop(1, mix('#7a5a3a', '#121018', nt * 0.8)); c.fillStyle = fg; c.fillRect(-900, WB37, 2900, H + 400);
  const r = rng(SEED37 + 93); for (let i = 0; i < 50; i++) { const y = WB37 + 20 + Math.pow(r(), 0.8) * 420, x = -300 + r() * 1700, sz = 2 + (y - WB37) * 0.02; c.fillStyle = hexA(r() > 0.5 ? '#3a2814' : '#f0dcc0', 0.3); c.beginPath(); c.ellipse(x, y, sz * 3, sz, 0, 0, 6.283); c.fill(); }
  if (o.ladder) ladder37(c, ...o.ladder, 1.1, nt);
  if (o.props) o.props(c);
  if (o.light) lightFromAbove(c, T, o.lightX || 540, o.light, o.lightW || 360);
  if (o.walkers) o.walkers(c);
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 9, bc => { bc.save(); fgBrush(bc, T, { col: '#7a6a3a', stone: '#8a7258' }); bc.restore(); }, 3);
  if (o.tint) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = o.tint; c.fillRect(0, 0, W, H); c.restore(); }
  c.setTransform(1, 0, 0, 1, 0, 0);
}
// ---------- the silent street on the other side (the side of those who broke the Sabbath), the morning after:
// doors shut, a net heap left on the ground, the wall at the end of the street with the faces of those who climbed (heads above the top)
const WT37b = 1250, WB37b = 1560;
function streetSet37(c, T, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1200, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const nt = o.night || 0;
  sky27(c, o.sky || 'dawn', o.to || 'grey', o.k === undefined ? 0.35 : o.k);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 560, 1120, 600, '#ffd8b0', 0.25); c.restore();
  par(c, -0.8, 0, 0, () => { ridgeW(c, 1130, 150, 0.0024, SEED37 + 9, mix('#a8807a', '#1c1e30', nt)); hazeW(c, 1160, 200, '#f2d6c0', 0.5); });
  const gg = c.createLinearGradient(0, 1160, 0, H + 200); gg.addColorStop(0, mix('#c0a080', '#24222e', nt * 0.8)); gg.addColorStop(1, mix('#7a5c40', '#121018', nt * 0.8)); c.fillStyle = gg; c.fillRect(-1600, 1160, 4300, H + 600);
  [[160, 220, 300], [520, 260, 340], [860, 240, 300]].forEach(([x, w, h], i) => house(c, x, 1330, w, h, mix('#c8a47e', '#e6d6b8', i / 2), { t: T + 100 + i })); // roofs of the warners' side beyond the wall
  if (o.watchers) o.watchers(c); // figures standing behind the wall (feet hidden): heads and shoulders above its top
  wallClose37(c, T, -900, 2000, WT37b, WB37b, { night: nt, col: '#b08458' });
  // the street: ground, a gutter, the houses on both sides in perspective, doors shut
  const sg = c.createLinearGradient(0, WB37b, 0, H + 200); sg.addColorStop(0, '#b49070'); sg.addColorStop(1, '#5a4430'); c.fillStyle = sg; c.fillRect(-900, WB37b, 2900, H + 400);
  c.strokeStyle = 'rgba(60,40,24,0.25)'; c.lineWidth = 3; for (let k = -6; k <= 6; k++) { c.beginPath(); c.moveTo(540 + k * 40, WB37b); c.lineTo(540 + k * 260, H + 200); c.stroke(); }
  [-1, 1].forEach(sd => { const xn = sd < 0 ? 210 : 870, xf = sd < 0 ? -500 : 1580, col = sd < 0 ? '#c6a07a' : '#b8936c'; // side walls of the street
    c.fillStyle = col; c.beginPath(); c.moveTo(xn, WB37b - 10); c.lineTo(xn, WB37b - 330); c.lineTo(xf, 600); c.lineTo(xf, H + 300); c.closePath(); c.fill();
    c.fillStyle = 'rgba(30,18,10,0.22)'; c.beginPath(); c.moveTo(xn, WB37b - 10); c.lineTo(xn, WB37b - 330); c.lineTo(xf, 600); c.lineTo(xf, H + 300); c.closePath(); if (sd > 0) c.fill();
    c.strokeStyle = 'rgba(70,46,26,0.25)'; c.lineWidth = 2; for (let k = 1; k < 14; k++) { const q = k / 14; c.beginPath(); c.moveTo(xn, lerp(WB37b - 10, WB37b - 330, q)); c.lineTo(xf, lerp(H + 300, 600, q)); c.stroke(); }
    [0.25, 0.62].forEach((q, j) => { const xd = lerp(xn, xf, q), yb = lerp(WB37b - 10, H + 300, q), hd = lerp(200, 900, q) * 0.62, wd = hd * 0.45 * (1 - q * 0.3); // shut doors (plank doors seen at an angle)
      c.fillStyle = '#4a2e1a'; c.beginPath(); c.moveTo(xd, yb - hd * 0.02); c.lineTo(xd, yb - hd); c.lineTo(xd + sd * wd, yb - hd * 1.08 - q * 30); c.lineTo(xd + sd * wd, yb + q * 40); c.closePath(); c.fill();
      c.strokeStyle = '#2a180c'; c.lineWidth = 3; for (let k = 1; k < 4; k++) { const xx = xd + sd * wd * k / 4; c.beginPath(); c.moveTo(xx, yb - hd * (1 + 0.08 * k / 4)); c.lineTo(xx, yb + q * 40 * k / 4); c.stroke(); }
      c.fillStyle = '#8a6a3a'; c.beginPath(); c.arc(xd + sd * wd * 0.8, yb - hd * 0.5, 4 + q * 6, 0, 6.283); c.fill(); }); });
  if (o.netHeap !== false) { const hx = 700, hy = 1760; c.fillStyle = 'rgba(30,20,10,0.25)'; c.beginPath(); c.ellipse(hx, hy + 14, 150, 24, 0, 0, 6.283); c.fill(); // a net left on the ground, a few dry fish
    c.fillStyle = '#6a5034'; c.beginPath(); c.ellipse(hx, hy - 10, 130, 36, 0, Math.PI, 0); c.fill(); c.strokeStyle = 'rgba(40,28,16,0.7)'; c.lineWidth = 1.5;
    for (let k = -8; k <= 8; k++) { c.beginPath(); c.moveTo(hx + k * 15, hy - 44 + Math.abs(k) * 3); c.lineTo(hx + k * 17 + 10, hy); c.stroke(); c.beginPath(); c.moveTo(hx + k * 15, hy - 44 + Math.abs(k) * 3); c.lineTo(hx + k * 17 - 10, hy); c.stroke(); }
    [[-60, -6, 0.3], [40, -2, -0.4], [110, 4, 2.9]].forEach(([dx, dy, a]) => fish27(c, hx + dx, hy + dy, 0.35, a, T, {})); }
  if (o.walkers) o.walkers(c);
  if (o.post) o.post(c);
  if (o.tint) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = o.tint; c.fillRect(0, 0, W, H); c.restore(); }
  c.setTransform(1, 0, 0, 1, 0, 0);
}

// ---------- the week (the counter of the story): L M M J V S D, the current day in gold with its name; d can be fractional (the highlight slides)
const DAYS37 = ['LUNDI', 'MARDI', 'MERCREDI', 'JEUDI', 'VENDREDI', 'SAMEDI', 'DIMANCHE'];
function week37(c, d, a, y = 620) { if (a <= 0) return; c.save(); c.globalAlpha *= a; const sp = 112, x0 = W / 2 - sp * 3, cur = Math.round(d);
  c.fillStyle = 'rgba(8,6,10,0.42)'; c.beginPath(); c.roundRect(x0 - 70, y - 56, sp * 6 + 140, 112, 56); c.fill();
  const hx = x0 + d * sp; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, hx, y, 110, '#ffc860', 0.35); c.restore();
  c.fillStyle = '#f6c453'; c.beginPath(); c.arc(hx, y, 46, 0, 6.283); c.fill();
  'LMMJVSD'.split('').forEach((l, i) => { const x = x0 + i * sp, on = Math.max(0, 1 - Math.abs(d - i)); c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `700 ${Math.round(40 + 14 * on)}px Lora`; c.fillStyle = on > 0.5 ? '#2a1a08' : (i === 5 ? '#ffe2a0' : 'rgba(255,246,224,0.85)'); c.fillText(l, x, y + 2); });
  c.restore(); textGlow(c, DAYS37[cur], W / 2, y + 100, '700 58px Lora', '#f6c453', a, '#000', 18);
}

// ---------- the hero shot (hook, cta, outro): the bay on a Saturday morning, the sea alive with fish at the surface, the nets waiting, the village
const HERO37 = Object.assign({}, MORN37, { z: 1.18, cx: 600, cy: 1230, fish: 1, nets: 1, catch: 0.8, boats: false });
const hero37 = (c, T, o = {}) => bay37(c, T, Object.assign({}, HERO37, { walkers: heroPeople37(T, o.people || 0) }, o));
// figures on the beach of the wide shot (by the nets), k = how many
function heroPeople37(T, k) { return c => { if (k <= 0) return; [[1270, -70, 0, 1], [1310, -170, 1, 1], [1370, -110, 3, 1]].forEach(([y, dx, i, d], j) => { if (j >= Math.round(3 * k)) return;
  const x = shoreX37(y) + dx, h = hY37(y); fig(c, TRANS37[i], { x, y, h, dir: d, t: T + j, light: 1, wind: 0.3, ink: 0.6 }); }); }; }
function hookTexts37(c, a) { if (a <= 0) return; quote2(c, 'ILS ONT PÊCHÉ LE SEUL JOUR', 'OÙ C\'ÉTAIT INTERDIT…', a, 260, 62, 76); seriesTag37(c, a); }
