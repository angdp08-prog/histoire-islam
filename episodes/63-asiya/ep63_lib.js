
// =====================================================================================================================
// ---------- episode 63: Asiya, the wife of Pharaoh — « My Lord, build for me near You a house in Paradise » (At-Tahrim 11) · « Histoires du Coran »
// Asiya is not a prophet: faceless, dark veil, teal robe with gold trim (ASIYA42 of episode 42; never a light veil, which would read as a
// prophet's veil of light). Moussa = white silhouette with the veil of light. Pharaoh, his guards, the maids, the magicians are faceless.
// Allah is never depicted (light, calligraphy only); the angels who shaded her (narrations) are never drawn: only a soft cool shade.
// No violence: her punishment is only the burning sun over an empty courtyard (no pegs, no rock, nothing shown).
// Central set, revisited: the terrace-courtyard of Pharaoh's palace, open on the Nile (court63): golden hour of the palace life,
// the night of her secret prayer, the white noon of the trial. Recurring motif: the house of light in the sky (house63), a little
// brighter each time. Marker: the five stages of her life (stages63) LE PALAIS · LE BÉBÉ · LA FOI · L'ÉPREUVE · LA MAISON.
const SEED63 = 6300;
const NX63 = (...a) => Object.assign({}, ...a);
function seriesTag63(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 63', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText63(c, a) { ctaText29(c, a); }
const fade63 = fade59, quote63 = quote59, shade63 = shade59;
const ASIYA63 = NX63(ASIYA42, {});
const MAIDS63 = [MAIDS42[0], MAIDS42[1], { robe: '#7a4a5a', wrap: '#3a2a34', skin: '#a8714f', trim: '#c89a6a', inner: '#e4d6c4', covered: true, agal: false }];
const all63 = (...fs) => push => fs.forEach(f => f && f(push));
const who63 = (c, base, o) => { fig(c, base, NX63({ t: o.T || 0, light: 1, wind: 0.3, ink: 0.75, dir: 1 }, o)); return o; };

// ---------- skies of the courtyard (white noon of the trial, golden hour of the palace, night of the secret prayer)
const SKY63 = { noon: [[0, '#3c74b4'], [0.25, '#78a6ce'], [0.42, '#c8dce8'], [0.5, '#f2e8d4']],
  day: [[0, '#4f7fb4'], [0.25, '#86aacc'], [0.42, '#cfdbe2'], [0.52, '#f2dfbe']],
  gold: [[0, '#3e5288'], [0.25, '#b8909a'], [0.42, '#f2b888'], [0.52, '#ffd49a']],
  night: [[0, '#03050e'], [0.25, '#0a1230'], [0.42, '#1a2648'], [0.52, '#2c3456']] };
function sky63(c, a, b, k) { let st = SKY63[a] || SKY63.noon; if (b) st = st.map((s, i) => [s[0], mix(s[1], SKY63[b][i][1], clamp(k))]); sky0(c, st); }

// ---------- the house of light in Paradise (never a figure): a pavilion of pearl and gold — arcade of three pointed arches, a dome on
// a drum, two side pavilions with small domes, two slender towers, on a soft cloud. k = 0..1 (appears), open = inner light
function house63(c, x, y, s, k, T, open = 0) { if (k <= 0) return; const kk = clamp(k);
  c.save(); c.translate(x, y); c.scale(s, s);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -60, 330, '#fff0cc', 0.2 * kk); glow(c, 0, -70, 150, '#fff6e0', 0.16 * kk * (0.85 + 0.15 * Math.sin(T * 1.3))); c.restore();
  c.globalAlpha *= kk;
  // the soft cloud it rests on
  [[-150, 30, 90, 30], [-60, 40, 110, 36], [60, 38, 120, 34], [160, 28, 80, 26], [0, 52, 170, 30]].forEach(([cx, cy, rx, ry], i) => {
    const g = c.createRadialGradient(cx, cy - ry * 0.4, 4, cx, cy, rx); g.addColorStop(0, 'rgba(255,250,238,0.85)'); g.addColorStop(1, 'rgba(255,236,206,0)');
    c.fillStyle = g; c.beginPath(); c.ellipse(cx + Math.sin(T * 0.5 + i) * 3, cy, rx, ry, 0, 0, 6.283); c.fill(); });
  const pearl = '#fff4dc', pearlD = '#e8c888', gold = '#c8962e', inner = (a) => { const g = c.createLinearGradient(0, -150, 0, 0); g.addColorStop(0, `rgba(255,226,160,${a})`); g.addColorStop(1, `rgba(244,184,92,${a})`); return g; };
  const body = (x0, y0, w, h) => { const g = c.createLinearGradient(x0, 0, x0 + w, 0); g.addColorStop(0, pearl); g.addColorStop(0.6, pearl); g.addColorStop(1, pearlD); c.fillStyle = g; c.fillRect(x0, y0, w, h); };
  // platform
  c.fillStyle = pearlD; c.fillRect(-190, 4, 380, 14); c.fillStyle = pearl; c.fillRect(-200, -6, 400, 12); c.fillStyle = gold; c.fillRect(-200, 5, 400, 2.5);
  // towers
  [-178, 178].forEach(tx => { body(tx - 9, -210, 18, 204); c.fillStyle = gold; c.fillRect(tx - 11, -150, 22, 4); c.fillRect(tx - 11, -212, 22, 5);
    c.fillStyle = pearl; c.beginPath(); c.moveTo(tx - 10, -212); c.quadraticCurveTo(tx - 10, -238, tx, -252); c.quadraticCurveTo(tx + 10, -238, tx + 10, -212); c.fill();
    c.strokeStyle = gold; c.lineWidth = 2; c.beginPath(); c.moveTo(tx, -252); c.lineTo(tx, -266); c.stroke(); });
  // side pavilions
  [-112, 112].forEach(px => { body(px - 44, -104, 88, 98); c.fillStyle = inner(0.9); c.beginPath(); archPath(c, px, -10, 44, 74); c.fill();
    c.strokeStyle = gold; c.lineWidth = 2.5; c.beginPath(); archPath(c, px, -10, 48, 78); c.stroke();
    c.fillStyle = gold; c.fillRect(px - 48, -110, 96, 7);
    c.fillStyle = pearl; c.beginPath(); c.moveTo(px - 32, -110); c.bezierCurveTo(px - 34, -150, px - 6, -160, px, -170); c.bezierCurveTo(px + 6, -160, px + 34, -150, px + 32, -110); c.fill();
    c.strokeStyle = hexA(gold, 0.8); c.lineWidth = 2; c.stroke(); c.beginPath(); c.moveTo(px, -170); c.lineTo(px, -182); c.stroke(); });
  // central hall: arcade of three arches
  body(-70, -150, 140, 144);
  [-42, 0, 42].forEach((ax, i) => { c.fillStyle = inner(0.92 + 0.08 * open); c.beginPath(); archPath(c, ax, -10, 30, i === 1 ? 104 : 86); c.fill();
    c.strokeStyle = gold; c.lineWidth = 2.5; c.beginPath(); archPath(c, ax, -10, 34, i === 1 ? 108 : 90); c.stroke(); });
  c.fillStyle = gold; c.fillRect(-76, -158, 152, 9);
  for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? hexA(gold, 0.9) : pearl; c.fillRect(-72 + i * 12, -168, 10, 10); } // crenel frieze
  // drum + dome + finial
  body(-46, -200, 92, 32); c.fillStyle = gold; c.fillRect(-48, -202, 96, 5);
  for (let i = 0; i < 5; i++) { c.fillStyle = inner(0.9); c.beginPath(); archPath(c, -32 + i * 16, -172, 8, 22); c.fill(); }
  { const g = c.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, '#fffaf0'); g.addColorStop(0.55, pearl); g.addColorStop(1, '#ecd2a0'); c.fillStyle = g; }
  c.beginPath(); c.moveTo(-50, -200); c.bezierCurveTo(-56, -262, -10, -284, 0, -306); c.bezierCurveTo(10, -284, 56, -262, 50, -200); c.closePath(); c.fill();
  c.strokeStyle = hexA(gold, 0.85); c.lineWidth = 2.5; c.stroke();
  c.strokeStyle = hexA(gold, 0.45); c.lineWidth = 1.5; c.beginPath(); c.moveTo(-24, -204); c.quadraticCurveTo(-22, -262, 0, -300); c.moveTo(24, -204); c.quadraticCurveTo(22, -262, 0, -300); c.stroke();
  c.strokeStyle = gold; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -306); c.lineTo(0, -326); c.stroke(); c.fillStyle = gold; c.beginPath(); c.arc(0, -330, 5, 0, 6.283); c.fill();
  c.restore();
  if (open > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y - 40 * s, 120 * s, '#fff2d0', 0.25 * open * kk); c.restore(); }
  sparkle(c, T, x, y - 140 * s, 10, 260 * s, SEED63 + 7, 0.6 * kk); }

// ---------- the courtyard-terrace of Pharaoh's palace, open on the Nile (central set). World = screen at z 1 (cx 540, cy 960).
// Parapet at the back (floor starts at FY63), the Nile and its far bank beyond, colonnades on both sides in perspective (columns are items,
// sorted with the people), a pool with lotus in the middle. o: z cx cy sky to k sunA sunX sunY night moon house {x,y,s,k,open}
// items(push) light {x,k} (soft column of light, no form) shade {x,y,k} (cool soft shade over her) heat (white noon glare) lamp {x,y,k}
// guards (two soldiers by the far door) fg (blurred column at the edge) dark tint vignette
const FY63 = 1000, HZ63 = 905;
const hC63 = y => Math.max(30, (y - 930) * 0.8); // standing height of an adult at depth y on the terrace
const edge63 = y => 330 + (y - FY63) * 1.3; // half-width of the free terrace between the colonnades
const COLS63 = [1004, 1026, 1056, 1098, 1158, 1246, 1380, 1590];
const colH63 = y => hC63(y) * 2.55;
function court63(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 960 : o.cy; cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const nt = o.night || 0, nm = (col, k = 0.82) => mix(col, '#141828', nt * k);
  sky63(c, o.sky || (nt > 0.5 ? 'night' : 'noon'), o.to, o.k || 0);
  // the sky layer (screen space-ish: far away, follows the camera a little)
  depth40(c, 0.02, cx, cy + 290, () => {
    if (nt > 0) { stars(c, T, 170, SEED63 + 1, [-600, -300, W + 1200, 900], 0.8 * nt); }
    if (o.moon) moon(c, o.moon.x, o.moon.y, 38, nt);
    if (o.sunA) bigSun30(c, o.sunX === undefined ? 860 : o.sunX, o.sunY === undefined ? 330 : o.sunY, 52, o.sunCol || '#fff2d0', o.sunA);
    if (!nt) cloudBank(c, T, 520, 4, '#fff6ea', 0.07, SEED63 + 2, 5);
    if (o.house) house63(c, o.house.x === undefined ? 540 : o.house.x, o.house.y === undefined ? 760 : o.house.y, o.house.s || 1, o.house.k, T, o.house.open || 0);
  });
  // the far bank of the Nile: desert hills, pyramids in the haze, palm groves, a village
  depth40(c, 0.12, cx, cy + 290, () => {
    ridgeW(c, HZ63 - 10, 34, 0.003, SEED63 + 3, nm('#d8b48c', 0.85));
    pyramid39(c, 170, HZ63 - 8, 230, 130, nm('#ecd0a0'), nm('#b89068'), 0.85); pyramid39(c, 330, HZ63 - 6, 140, 80, nm('#e6c898'), nm('#ac8460'), 0.8);
    hazeW(c, HZ63 - 4, 120, nm(o.haze || '#f6e6c8', 0.9), 0.55);
  });
  depth40(c, 0.22, cx, cy + 290, () => { const r = rng(SEED63 + 4);
    c.fillStyle = nm('#b49a6a', 0.88); c.fillRect(-2600, HZ63 - 8, 6300, 14);
    for (let i = -16; i < 30; i++) { const x = i * 92 + r() * 40; datePalm(c, x, HZ63 + 4, 0.34 + r() * 0.14, nm('#55663a', 0.9), T, i + 80); }
    for (let i = 0; i < 9; i++) { const x = 560 + i * 46 + r() * 20, h = 10 + r() * 10; c.fillStyle = nm(i % 2 ? '#d8c09a' : '#ccb08a', 0.9); c.fillRect(x, HZ63 - h, 30 + r() * 14, h); }
    hazeW(c, HZ63 + 6, 50, nm(o.haze || '#f6e6c8', 0.9), 0.3);
  });
  // the Nile (a strip seen above the parapet), reflecting the sky / the sun / the moon
  depth40(c, 0.4, cx, cy + 290, () => { const wy = HZ63 + 4, g = c.createLinearGradient(0, wy, 0, FY63);
    const top = nt ? '#26304e' : (o.sky === 'gold' ? '#c8a888' : '#9ab8c8'), bot = nt ? '#141a30' : (o.sky === 'gold' ? '#8a6a5a' : '#5a8296');
    g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(-2600, wy, 6300, FY63 - wy);
    const r = rng(SEED63 + 5); for (let i = 0; i < 70; i++) { const yy = wy + 3 + r() * 40, x = ((r() * 6300 + (T + 100) * 14) % 6300) - 2600, L = 16 + r() * 50;
      c.strokeStyle = `rgba(255,248,230,${0.1 + 0.12 * r()})`; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + L, yy); c.stroke(); }
    if (o.moon) { c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 20; i++) { c.fillStyle = `rgba(220,230,255,${0.2 * nt * (0.5 + 0.5 * Math.sin(T * 2 + i))})`; c.fillRect(o.moon.x - 30 + r() * 60, wy + 4 + i * 2.2, 20 + r() * 30, 1.6); } c.restore(); }
  });
  const stone = nm('#e0c49a'), stoneD = mix(stone, '#3a2410', 0.4), lit = mix(stone, '#fff6e0', 0.3);
  // the floor of the terrace (flagstones in perspective) + a long shaded band under each portico
  flagFloor(c, FY63, 540, nm('#d6b88c'), { sheen: nt ? 0.05 : 0.16, sheenCol: nt ? '#a0b0ff' : '#ffe0b0' });
  // the parapet across the back, with small obelisks on it
  { const py = FY63, ph = 46; c.fillStyle = stoneD; c.fillRect(-2600, py - ph, 6300, ph); c.fillStyle = lit; c.fillRect(-2600, py - ph - 6, 6300, 8);
    c.fillStyle = hexA(mix(stone, '#000000', 0.5), 0.35); for (let x = -2600; x < 3700; x += 54) c.fillRect(x, py - ph + 4, 2, ph - 6);
    c.fillStyle = LAPIS; c.fillRect(-2600, py - ph + 3, 6300, 3);
    [[300, 1], [780, 1]].forEach(([ox]) => obelisk39(c, ox, py - ph - 2, 16, 120, nm('#c88a5a'))); }
  // the portico shadow outside each colonnade (dark interior), then the beam and ceiling over it
  [-1, 1].forEach(sd => { const xf = 540 + sd * edge63(1000), xn = 540 + sd * edge63(2100), tf = 1000 - colH63(1000), tn = 2100 - colH63(2100);
    const g = c.createLinearGradient(xf, 0, xf + sd * 600, 0); g.addColorStop(0, nm('#5a3e26', 0.7)); g.addColorStop(1, nm('#2a1a10', 0.7));
    c.fillStyle = g; c.beginPath(); c.moveTo(xf, 1000); c.lineTo(xn, 2100); c.lineTo(540 + sd * 4000, 2100); c.lineTo(540 + sd * 4000, tf - 40); c.lineTo(xf, tf - 6); c.closePath(); c.fill();
    c.fillStyle = hexA('#1a0e06', 0.35); c.beginPath(); c.moveTo(xf, 1000); c.lineTo(xn, 2100); c.lineTo(xn + sd * 260, 2100); c.lineTo(xf + sd * 26, 1000); c.closePath(); c.fill(); // floor shade under the portico
    // ceiling slab and the beam (architrave) along the column tops
    c.fillStyle = nm('#b08c62', 0.75); c.beginPath(); c.moveTo(xf, tf); c.lineTo(xn, tn); c.lineTo(540 + sd * 4000, tn - 900); c.lineTo(540 + sd * 4000, tf - 40); c.closePath(); c.fill();
    const bw = y => hC63(y) * 0.26;
    c.fillStyle = stone; c.beginPath(); c.moveTo(xf - sd * 6, tf + 2); c.lineTo(xn - sd * 40, tn + 20); c.lineTo(xn - sd * 40, tn - bw(2100)); c.lineTo(xf - sd * 6, tf - bw(1000)); c.closePath(); c.fill();
    c.fillStyle = LAPIS; c.beginPath(); c.moveTo(xf - sd * 6, tf - bw(1000) * 0.55); c.lineTo(xn - sd * 40, tn - bw(2100) * 0.55); c.lineTo(xn - sd * 40, tn - bw(2100) * 0.4); c.lineTo(xf - sd * 6, tf - bw(1000) * 0.4); c.closePath(); c.fill();
    c.fillStyle = lit; c.beginPath(); c.moveTo(xf - sd * 6, tf - bw(1000)); c.lineTo(xn - sd * 40, tn - bw(2100)); c.lineTo(xn - sd * 40, tn - bw(2100) - 6); c.lineTo(xf - sd * 6, tf - bw(1000) - 2); c.closePath(); c.fill(); });
  // the pool in the middle (reflects the sky), lotus pads
  { const y0 = 1040, y1 = 1112, w0 = 150, w1 = 196, rim = 10;
    c.fillStyle = lit; c.beginPath(); c.moveTo(540 - w0 - rim, y0 - 5); c.lineTo(540 + w0 + rim, y0 - 5); c.lineTo(540 + w1 + rim * 1.3, y1 + 7); c.lineTo(540 - w1 - rim * 1.3, y1 + 7); c.closePath(); c.fill();
    const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, nt ? '#1c2440' : '#7aa6c0'); g.addColorStop(1, nt ? '#0e1426' : '#3e6a84'); c.fillStyle = g;
    c.beginPath(); c.moveTo(540 - w0, y0); c.lineTo(540 + w0, y0); c.lineTo(540 + w1, y1); c.lineTo(540 - w1, y1); c.closePath(); c.fill();
    c.fillStyle = hexA(stoneD, 0.6); c.fillRect(540 - w1 - rim * 1.3, y1 + 4, (w1 + rim * 1.3) * 2, 4);
    if (o.sunA && !nt) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,240,200,${0.25 * o.sunA})`; c.beginPath(); c.ellipse(540 + ((o.sunX === undefined ? 860 : o.sunX) - 540) * 0.25, 1076, 34, 8, 0, 0, 6.283); c.fill(); c.restore(); }
    const r = rng(SEED63 + 6); for (let i = 0; i < 9; i++) { const q = r(), yy = lerp(y0 + 8, y1 - 8, q), xx = 540 + (r() - 0.5) * 2 * lerp(w0, w1, q) * 0.8, s = 0.6 + q * 0.6;
      c.fillStyle = nm('#4a7a3a', 0.85); c.beginPath(); c.ellipse(xx, yy, 13 * s, 4.5 * s, 0, 0.3, 6.0); c.lineTo(xx, yy); c.fill();
      if (i % 3 === 0) { c.fillStyle = nm('#f4c8d4', 0.8); c.beginPath(); c.ellipse(xx + 3, yy - 4 * s, 4 * s, 5 * s, 0, 0, 6.283); c.fill(); } } }
  // far door between the parapet ends: guards (small)
  const it = [];
  COLS63.forEach(y => [-1, 1].forEach(sd => it.push({ y, fn: () => { const h = colH63(y), w = hC63(y) * 0.11, x = 540 + sd * edge63(y);
    c.fillStyle = 'rgba(20,10,4,0.25)'; c.beginPath(); c.ellipse(x + sd * w * 0.6, y + 2, w * 1.6, w * 0.35, 0, 0, 6.283); c.fill();
    egColumn39(c, x, y + 2, w, h, stone); } })));
  if (o.guards) [[452, 1012, 1], [628, 1012, -1]].forEach(([gx, gy, d], i) => it.push({ y: gy, fn: () => soldier(c, { x: gx, y: gy, h: hC63(gy) * 1.05, dir: d, t: T + i, light: 0.9, wind: 0.1, ink: 0.4 }) }));
  if (o.lamp) it.push({ y: o.lamp.y, fn: () => oilLamp63(c, o.lamp.x, o.lamp.y, hC63(o.lamp.y) / 300, T, o.lamp.k === undefined ? 1 : o.lamp.k) });
  if (o.items) o.items((y, fn) => it.push({ y, fn }));
  if (o.light) { const L = o.light; c.save(); c.globalCompositeOperation = 'lighter'; const lg = c.createLinearGradient(0, 0, 0, 1500); lg.addColorStop(0, `rgba(255,244,214,${0.16 * L.k})`); lg.addColorStop(1, `rgba(255,244,214,0)`);
    c.fillStyle = lg; c.beginPath(); c.moveTo(L.x - 60, 0); c.lineTo(L.x + 60, 0); c.lineTo(L.x + 210, 1500); c.lineTo(L.x - 210, 1500); c.closePath(); c.fill(); c.restore(); }
  it.sort((a, b) => a.y - b.y).forEach(i => i.fn());
  if (o.post) o.post(c);
  if (o.fg) blurLayer(c, 12, bc => { const s = 1 / z; egColumn39(bc, cx - 560 * s, cy + 1100 * s, 70 * s, 2600 * s, stone); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.heat) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(255,246,222,${0.12 * o.heat})`); g.addColorStop(0.5, `rgba(255,236,200,${0.08 * o.heat})`); g.addColorStop(1, `rgba(255,220,170,${0.05 * o.heat})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  if (o.dark) { c.fillStyle = `rgba(6,6,14,${o.dark})`; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  if (o.vignette !== false) { const v = c.createRadialGradient(W / 2, H * 0.52, H * 0.3, W / 2, H * 0.52, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.3 + 0.3 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H); }
}
// a small clay oil lamp on the floor (night prayer)
function oilLamp63(c, x, y, s, T, k = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  if (k > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -26, 220, '#ffb860', 0.35 * k * (0.9 + 0.1 * Math.sin(T * 9))); glow(c, 0, -26, 50, '#fff0c0', 0.5 * k); c.restore(); }
  c.fillStyle = 'rgba(10,6,4,0.35)'; c.beginPath(); c.ellipse(0, 1, 40, 6, 0, 0, 6.283); c.fill();
  c.fillStyle = '#8a5a34'; c.beginPath(); c.moveTo(-32, -4); c.quadraticCurveTo(-30, -20, 0, -20); c.quadraticCurveTo(26, -20, 40, -14); c.lineTo(42, -8); c.quadraticCurveTo(20, 2, -28, 0); c.closePath(); c.fill();
  c.fillStyle = '#5a3a20'; c.beginPath(); c.ellipse(-4, -18, 10, 3, 0, 0, 6.283); c.fill();
  if (k > 0) { const f = 1 + 0.12 * Math.sin(T * 11); c.fillStyle = `rgba(255,200,90,${k})`; c.beginPath(); c.moveTo(36, -14); c.quadraticCurveTo(30, -30 * f, 40, -44 * f); c.quadraticCurveTo(48, -30 * f, 44, -14); c.closePath(); c.fill();
    c.fillStyle = `rgba(255,250,220,${k})`; c.beginPath(); c.ellipse(40, -22, 3, 7 * f, 0, 0, 6.283); c.fill(); }
  c.restore(); }

// ---------- Asiya on the terrace. o: x y pose (stand | kneel) dua armUp reach walk dir glow (warm peace around her) shade (cool shade over her)
function asiya63(c, T, o = {}) { const y = o.y === undefined ? 1330 : o.y, x = o.x === undefined ? 540 : o.x, h = (o.h || hC63(y)) * (o.pose === 'kneel' ? 1.02 : 1);
  if (o.shade) { c.save(); const g = c.createRadialGradient(x, y - h * 0.4, 10, x, y - h * 0.3, h * 1.2); g.addColorStop(0, `rgba(170,200,235,${0.28 * o.shade})`); g.addColorStop(1, 'rgba(170,200,235,0)');
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y - h * 0.3, h * 1.2, h * 1.0, 0, 0, 6.283); c.fill();
    c.restore(); }
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y - h * 0.62, h * 0.9, '#ffe2a8', 0.22 * o.glow); c.restore(); }
  const p = { x, y, h, dir: o.dir || 1, T: T + 1, light: o.light === undefined ? 1 : o.light, wind: o.wind === undefined ? 0.3 : o.wind, pose: o.pose || 'stand',
    dua: o.dua, armUp: o.armUp || 0, reach: o.reach || 0, walk: o.walk === undefined ? null : o.walk, alpha: o.alpha === undefined ? 1 : o.alpha };
  who63(c, ASIYA63, p); if (o.glow) sparkle(c, T, x, y - h * 0.9, 6, h * 0.5, SEED63 + 9, 0.5 * o.glow); return p; }
const asiyaAt63 = (c, T, o) => push => push(o.y === undefined ? 1330 : o.y, () => asiya63(c, T, o));
// maids standing / kneeling along the terrace (the life of the palace)
function maids63(c, T, k = 1) { return push => [[300, 1180, 1, 0], [800, 1200, -1, 1], [210, 1290, 1, 2], [880, 1310, -1, 0]].forEach(([x, y, d, m], i) =>
  push(y, () => who63(c, MAIDS63[m], { x, y, h: hC63(y), dir: d, T: T + i * 1.3, light: 1, alpha: k, reach: i === 1 ? 0.25 : 0 }))); }
// a gold vessel on a stand (wealth of the palace)
function vessel63(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(0, 1, 40, 6, 0, 0, 6.283); c.fill();
  c.fillStyle = '#6a4a26'; c.fillRect(-26, -40, 6, 40); c.fillRect(20, -40, 6, 40); c.fillRect(-30, -44, 60, 6);
  const g = c.createLinearGradient(-34, 0, 34, 0); g.addColorStop(0, '#8a5a1a'); g.addColorStop(0.4, '#f0c860'); g.addColorStop(0.55, '#fff0b0'); g.addColorStop(1, '#7a4a14');
  c.fillStyle = g; c.beginPath(); c.moveTo(-14, -44); c.quadraticCurveTo(-40, -70, -22, -100); c.lineTo(-12, -112); c.lineTo(12, -112); c.lineTo(22, -100); c.quadraticCurveTo(40, -70, 14, -44); c.closePath(); c.fill();
  c.fillStyle = LAPIS; c.fillRect(-26, -84, 52, 6); c.restore(); }

// ---------- Pharaoh's hall (hall39) + people; Asiya standing (o.asiya) facing him
function hall63(c, T, o = {}) { hall39(c, T, { z: o.z || 1, cx: o.cx, cy: o.cy || 1100, phStand: o.phStand, point: o.point || 0, armUp: o.armUp || 0, guards: o.guards, people: o.people, post: o.post });
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.5, H * 0.3, W / 2, H * 0.5, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.45)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }
const asiyaH63 = (c, T, o) => { const p = NX63({ x: 360, y: 1610, h: 400, dir: 1, T: T + 1, light: 1, wind: 0.1 }, o); who63(c, ASIYA63, p); if (o.baby) babyIn42(c, p, o.baby, o.cry || 0, T); return p; };
// soldiers with torches at night along the Nile (episode 42), feet driven by the distance
function soldiers63(c, T, dist, y = 1800) { [0, 1, 2].forEach(i => { const x = 1150 + i * 210 - dist, h = hY42(y) * (0.96 + i * 0.03), o = { x, y: y + i * 6, h, dir: -1, t: T + i, light: 0.45, wind: 0.2, ink: 0.7, walk: stepOf(dist, h) + i * 0.33, reach: 0.35 };
  fig(c, SOLDIER, o); heldTorch(c, o, T, i); }); }
// the arena of episode 39: Moussa and Harun, the magicians (bow 0..1 = they fall prostrate), Pharaoh on his dais
function arena63(c, T, o = {}) { arena39(c, T, NX63({ sky: 'day', sunP: 0.3, haze: '#f6e2c0' }, o, { items: push => { brothers39(c, T, { staff: true }).forEach(it => push(it.y, it.fn));
  MAGP39.forEach((p, i) => push(p.y, () => magician39(c, i, p, T, { bow: clamp((o.bow || 0) * 1.3 - i * 0.06) }))); } })); }

// ---------- the calligraphy of her prayer (At-Tahrim 11): « rabbi-bni lî ʿindaka baytan fî l-janna » laid out right to left, word by word.
// hl = the word ʿindaka (« near You ») lit in gold, before baytan (« a house »); hide = the word hidden (the promise); blur = whole line blurred
const DUA63 = ['رَبِّ', 'ابْنِ', 'لِي', 'عِندَكَ', 'بَيْتًا', 'فِي', 'الْجَنَّةِ'];
function dua63(c, a, y, o = {}) { if (a <= 0) return; const size = o.size || 84, gap = size * 0.36, hl = o.hl || 0, hide = o.hide || 0, ks = o.ks || null;
  c.save(); c.globalAlpha = a; if (o.blur) c.filter = `blur(${o.blur}px)`;
  const fnt = i => `700 ${Math.round(size * (i === 3 ? 1 + 0.25 * hl : 1))}px Amiri`;
  const ws = DUA63.map((w, i) => { c.font = fnt(i); return c.measureText(w).width; }), tot = ws.reduce((s, w) => s + w, 0) + gap * (DUA63.length - 1);
  let x = W / 2 + tot / 2; const pos = [];
  DUA63.forEach((w, i) => { const cxw = x - ws[i] / 2; pos.push([cxw, ws[i]]); const k = ks ? clamp(ks[i]) : 1;
    if (i === 3 && hide > 0) { c.save(); c.globalAlpha = a * hide; c.fillStyle = 'rgba(20,14,8,0.7)'; c.strokeStyle = '#f6c453'; c.lineWidth = 4; c.beginPath(); c.roundRect(cxw - ws[i] / 2 - 10, y - size * 0.62, ws[i] + 20, size * 1.15, 18); c.fill(); c.stroke();
      textGlow(c, '?', cxw, y - 2, `700 ${Math.round(size * 0.8)}px Lora`, '#f6c453', 1, '#000', 14); c.restore();
      if (hide < 1) { c.save(); c.globalAlpha = a * (1 - hide); c.direction = 'rtl'; textGlow(c, w, cxw, y, fnt(i), '#fff1d0', 1, '#000', 16); c.restore(); } }
    else if (k > 0) { c.save(); c.direction = 'rtl'; c.globalAlpha = a * k;
      if (i === 3 && hl > 0) textGlow(c, w, cxw, y, fnt(i), mix('#fff1d0', '#ffd25a', hl), 1, '#ffb300', 20 + 16 * hl);
      else textGlow(c, w, cxw, y, fnt(i), hl > 0 && i !== 4 ? mix('#fff1d0', '#bba98c', hl * 0.6) : '#fff1d0', 1, '#000', 16);
      c.restore(); }
    x -= ws[i] + gap; });
  c.filter = 'none'; c.restore(); return pos; }
// the French reading under it, with the arrow: AUPRÈS DE TOI → UNE MAISON (k = draws itself)
function duaFr63(c, a, y, k = 1, k2 = 1) { if (a <= 0) return;
  textGlow(c, 'AUPRÈS DE TOI', 260, y, '700 44px Lora', '#f6c453', a * clamp(k * 2), '#000', 18);
  textGlow(c, 'UNE MAISON', 835, y, '700 44px Lora', '#fff6e0', a * clamp(k2), '#000', 18);
  textGlow(c, '1', 260, y - 58, '700 30px Lora', '#f6c453', a * clamp(k * 2), '#000', 10); textGlow(c, '2', 835, y - 58, '700 30px Lora', '#fbe7c6', a * clamp(k2), '#000', 10);
  const q = clamp(k2); if (q > 0) { c.save(); c.globalAlpha = a; c.strokeStyle = '#f6c453'; c.lineWidth = 5; c.lineCap = 'round'; const x0 = 440, x1 = lerp(440, 655, q);
    c.beginPath(); c.moveTo(x0, y - 10); c.lineTo(x1, y - 10); c.stroke(); if (q > 0.9) { c.beginPath(); c.moveTo(x1 - 14, y - 22); c.lineTo(x1, y - 10); c.lineTo(x1 - 14, y + 2); c.stroke(); } c.restore(); } }

// ---------- markers
function stages63(c, n, a, y = 1690) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  const L = ['LE PALAIS', 'LE BÉBÉ', 'LA FOI', 'L\'ÉPREUVE', 'LA MAISON'], gap = 196, x0 = W / 2 - 2 * gap;
  c.fillStyle = 'rgba(8,8,16,0.42)'; c.beginPath(); c.roundRect(x0 - 100, y - 40, 4 * gap + 200, 104, 26); c.fill();
  c.strokeStyle = 'rgba(251,231,198,0.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + 4 * gap, y); c.stroke();
  c.strokeStyle = '#f6c453'; c.lineWidth = 4; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + clamp((n - 1) / 4) * 4 * gap, y); c.stroke();
  L.forEach((s, i) => { const k = clamp(n - i), x = x0 + i * gap; c.fillStyle = '#1a1410'; c.beginPath(); c.arc(x, y, 16, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(251,231,198,0.7)'; c.lineWidth = 3; c.stroke();
    if (k > 0) { c.fillStyle = hexA('#f6c453', k); c.beginPath(); c.arc(x, y, 12 * k, 0, 6.283); c.fill(); }
    textGlow(c, s, x, y + 46, '700 23px Lora', k > 0.5 ? '#f6c453' : '#fbe7c6', 0.92, '#000', 8); });
  c.restore(); }
function guess63(c, ks, a, y = 660) { if (a <= 0) return; const L = ['UNE ?', 'DEUX ?', 'QUATRE ?'];
  L.forEach((s, i) => { const k = clamp(ks[i]); if (k <= 0) return; textGlow(c, s, W / 2, y + i * 96, `700 ${Math.round(72 * (0.9 + 0.1 * k))}px Lora`, i === 1 ? '#f6c453' : '#fff6e0', a * k, '#000', 22); }); }
// the two women named in the hadith (Bukhari 3411): two lamps that light up, MARYAM · ASIYA
function names63(c, k1, k2, a, y = 700) { if (a <= 0) return;
  [[k1, 'MARYAM', 'مريم', 320], [k2, 'ASIYA', 'آسية', 760]].forEach(([k, n, ar, x]) => { const kk = clamp(k); if (kk <= 0) return;
    c.save(); c.globalAlpha = a * kk; lamp62(c, x, y, 2.2, kk); c.restore();
    c.save(); c.direction = 'rtl'; textGlow(c, ar, x, y + 120, '700 64px Amiri', '#f6c453', a * kk, '#ffb300', 22); c.restore();
    textGlow(c, n, x, y + 200, '700 60px Lora', '#fff6e0', a * kk, '#000', 18); }); }

// ---------- the hero frame (first and last image): the white noon of the trial — Asiya kneeling alone in the middle of the terrace,
// hands raised, the burning sun high on the right, and the house of light in the sky above the Nile
const HERO63 = { sky: 'noon', sunA: 0.75, sunX: 820, sunY: 420, heat: 0.6, z: 1.41, cx: 540, cy: 1018 };
function hero63(c, T, o = {}) { const hk = o.houseK === undefined ? 1 : o.houseK;
  court63(c, T, NX63(HERO63, { house: { x: 540, y: 785, s: 0.58, k: hk, open: 0.5 * hk }, items: asiyaAt63(c, T, { x: 540, y: 1330, dua: true, dir: 1, glow: 0.4 * hk }), fg: true }, o)); }
function hookTexts63(c, a, k2 = 1) { if (a <= 0) return; quote63(c, 'DANS LE PALAIS DE PHARAON…', 'UNE MAISON AU PARADIS', a, 220, 60, 70, k2); seriesTag63(c, a); }
