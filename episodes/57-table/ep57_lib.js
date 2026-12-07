// =====================================================================================================================
// ---------- episode 57: the Table spread (al-Ma'ida), Al-Ma'ida 111-115 · « Histoires du Coran »
// « And when I inspired the apostles: Believe in Me and in My messenger. They said: We believe; bear witness that we are Muslims » (111);
// « When the apostles said: O 'Issa son of Maryam, can your Lord send down to us a table spread from the sky? He said: Fear Allah, if you are
// believers » (112); « They said: We wish to eat from it, that our hearts be reassured, that we know you have told us the truth, and that we be
// among its witnesses » (113); « 'Issa son of Maryam said: O Allah, our Lord, send down to us a table spread from the sky, to be a festival for
// us, for the first of us and the last of us, and a sign from You; and provide for us, You are the best of providers » (114); « Allah said:
// I am sending it down to you; but whoever of you disbelieves afterwards, I will punish him with a punishment with which I punish no one
// among the worlds » (115). At-Tirmidhi 3061 (report of 'Ammar ibn Yasir, judged more correct as his own words): the table came down with
// bread and meat; they were told not to betray and not to store for the next day; some betrayed and stored, and were punished.
// Ibn Kathir / al-Tabari / al-Qurtubi: most say it came down (Mujahid and al-Hasan: they withdrew their request after the warning);
// it came down between two clouds while they watched; 'Issa asked that it be a mercy, not a trial; contents: bread and fish (several reports).
// 'Issa = white silhouette under the veil of light (ISA of episode 13). The apostles are faceless (no light veil, no white).
// Allah is never depicted (light, calligraphy); the angels are not drawn. The punishment is never shown (a lamp that goes out).
// Central set revisited: the hilltop meadow above the lake of Galilee (day -> gold -> dusk -> night -> dawn), the apostles in an arc,
// 'Issa at the back, the place in the middle where the table lands. Motif: the two clouds and the gap of light between them, which opens a
// little more in each scene (the marker that moves on), then the covered table in its light. Second set: the close-up of the table.
const SEED57 = 5700;
const NX57 = (...a) => Object.assign({}, ...a);
const FY57 = 1380, TX57 = 640, TY57 = 1610;
const hG57 = y => Math.max(60, 250 + (y - FY57) * 1.05);        // figure height by depth on the meadow
function seriesTag57(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 57', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText57(c, a) { ctaText29(c, a); }
const fade57 = (t, t0, t1, d) => ramp(t, t0, 0.25) * (t1 === null ? 1 - seg(t, d - 0.4, d) : 1 - ramp(t, t1 - 0.55, 0.25));
function quote57(c, l1, l2, a, y, s1, s2, k2) { if (a <= 0) return; topShade(c, a * 1.9); quote42(c, l1, l2, a, y, s1, s2, k2); }

// ---------- characters
const ISSA57 = Object.assign({}, ISA, { veilGlow: 0.34 });
const APAL57 = [
  { robe: '#3e5a6e', wrap: '#d8ccb4', skin: '#a8714f', trim: '#c8b07a', band: '#2a3a4a', inner: '#e0d6c0' },
  { robe: '#7a4a2a', wrap: '#cfc2a4', skin: '#9a6a4c', trim: '#d0a860', band: '#4a2a14', inner: '#d8ccb0' },
  { robe: '#4e5a34', wrap: '#d4c8ae', skin: '#b07a58', trim: '#b8a070', band: '#2e3a1c', inner: '#ddd2ba' },
  { robe: '#6a3438', wrap: '#d0c4ac', skin: '#a07050', trim: '#c9a35a', band: '#3a1a1c', inner: '#d8ccb4' },
  { robe: '#5a4a6a', wrap: '#d6cab2', skin: '#a8714f', trim: '#c0a070', band: '#34284a', inner: '#ddd2bc' },
  { robe: '#2e5250', wrap: '#ccc0a6', skin: '#9a6a4c', trim: '#b89a60', band: '#1a3230', inner: '#d6cab2' },
  { robe: '#8a6a3a', wrap: '#d2c6ac', skin: '#b07a58', trim: '#5a3a1a', band: '#5a4020', inner: '#dcd0b8' },
  { robe: '#44506a', wrap: '#cabea4', skin: '#a07050', trim: '#c8aa6a', band: '#283048', inner: '#d4c8b0' },
  { robe: '#6e4e3e', wrap: '#d6cab0', skin: '#a8714f', trim: '#d0b070', band: '#3e2a1e', inner: '#ded2ba' },
  { robe: '#3a4a3a', wrap: '#cec2a8', skin: '#9a6a4c', trim: '#b8a070', band: '#1e2a1e', inner: '#d6cab2' },
  { robe: '#7a5a5a', wrap: '#d0c4aa', skin: '#b07a58', trim: '#c9a35a', band: '#4a3030', inner: '#dacebc' },
  { robe: '#4a4a58', wrap: '#ccc0a8', skin: '#a07050', trim: '#c0a070', band: '#2a2a36', inner: '#d4c8b2' }].map(p => Object.assign({ agal: false, covered: false }, p, { wrap: mix(p.wrap, p.robe, 0.32) }));

// ---------- the sky: two big cumulus clouds with a gap between them (open 0..1); the light of the gap (gap 0..1)
const CLOUD57 = {
  day: ['#e8ecf2', '#ffffff', '#9aa8bc'], gold: ['#e6b4a0', '#ffe6c4', '#8a6e86'], dusk: ['#a86a6a', '#f2b08a', '#3e3050'],
  night: ['#2e344c', '#5a6488', '#12162a'], dawn: ['#c89aa6', '#ffd8bc', '#5a5070'] };
function cumulus57(c, x, y, w, h, seed, col, lit, shade, a = 1) {
  const r = rng(seed), P = [];
  for (let i = 0; i < 26; i++) { const q = r(), top = Math.sin(q * Math.PI); P.push([x + (q - 0.5) * w * 0.92, y - top * h * (0.35 + 0.55 * r()), (0.16 + 0.2 * r()) * h * (0.7 + 0.6 * top) + 0.12 * w * top * 0.3]); }
  c.save(); c.globalAlpha *= a;
  // flat dark base
  c.fillStyle = shade; c.beginPath(); c.ellipse(x, y + h * 0.08, w * 0.5, h * 0.2, 0, 0, 6.283); c.fill();
  P.forEach(([px, py, rr]) => { c.fillStyle = col; c.beginPath(); c.arc(px, py + rr * 0.25, rr, 0, 6.283); c.fill(); });
  P.forEach(([px, py, rr]) => { const g = c.createRadialGradient(px - rr * 0.25, py - rr * 0.5, rr * 0.05, px, py - rr * 0.2, rr * 0.95); g.addColorStop(0, lit); g.addColorStop(1, hexA(lit, 0)); c.fillStyle = g; c.beginPath(); c.arc(px, py - rr * 0.1, rr * 0.9, 0, 6.283); c.fill(); });
  const g = c.createLinearGradient(0, y - h * 0.2, 0, y + h * 0.3); g.addColorStop(0, hexA(shade, 0)); g.addColorStop(1, hexA(shade, 0.85)); c.fillStyle = g;
  c.beginPath(); c.ellipse(x, y + h * 0.05, w * 0.5, h * 0.3, 0, 0, 6.283); c.fill();
  c.restore(); }
// cumulus pre-rendered once (and blurred once) per palette: per-shape blur filters made each frame take seconds
const CLOUDC57 = new Map();
function cloudImg57(c, key, x, y, w, h, seed, col, lit, shade, a) {
  let e = CLOUDC57.get(key);
  if (!e) { const pad = 40, cw = Math.ceil(w + pad * 2), ch = Math.ceil(h * 1.5 + pad * 2), raw = document.createElement('canvas'); raw.width = cw; raw.height = ch;
    const rc = raw.getContext('2d'); cumulus57(rc, cw / 2, h * 1.1 + pad, w, h, seed, col, lit, shade, 1);
    const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch; const cc = cv.getContext('2d'); cc.filter = 'blur(5px)'; cc.drawImage(raw, 0, 0);
    e = { cv, ox: cw / 2, oy: h * 1.1 + pad }; CLOUDC57.set(key, e); }
  c.save(); c.globalAlpha *= a; c.drawImage(e.cv, x - e.ox, y - e.oy); c.restore(); }
// o: sky (palette key), open 0..1, gap 0..1 (light), storm 0..1 (darker), y
function clouds57(c, T, o = {}) {
  const pal = CLOUD57[o.sky] || CLOUD57.gold, st = o.storm || 0;
  const col = mix(pal[0], '#3a3440', st * 0.7), lit = mix(pal[1], '#7a7080', st * 0.7), shade = mix(pal[2], '#16141e', st * 0.6);
  const y = o.y || 760, gap = lerp(70, 760, ease(clamp(o.open || 0))), drift = Math.sin(T * 0.07) * 14;
  if (o.gap > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 540, y + 10, 300 + 220 * o.gap, '#fff2d6', 0.2 * o.gap); glow(c, 540, y - 40, 140 + 80 * o.gap, '#fffaf0', 0.14 * o.gap); c.restore(); }
  const sq = Math.round(st * 8) / 8, key = (o.sky || 'gold') + '|' + sq;
  cloudImg57(c, key + '|7', 540 - gap / 2 - 620 + drift, y, 1240, 330, SEED57 + 7, col, lit, shade, 1);
  cloudImg57(c, key + '|8', 540 + gap / 2 + 620 - drift, y + 20, 1240, 310, SEED57 + 8, col, lit, shade, 1);
  cloudImg57(c, key + '|9', -700 + drift * 0.5, y - 160, 900, 200, SEED57 + 9, col, lit, shade, 0.7);
  cloudImg57(c, key + '|10', 1800 - drift * 0.5, y - 140, 900, 200, SEED57 + 10, col, lit, shade, 0.7);
  if (o.gap > 0) { c.save(); c.globalCompositeOperation = 'lighter';
    const g = c.createLinearGradient(0, y - 120, 0, y + 1200); g.addColorStop(0, `rgba(255,248,226,${0.13 * o.gap})`); g.addColorStop(1, 'rgba(255,248,226,0)'); c.fillStyle = g;
    c.beginPath(); c.moveTo(540 - gap * 0.32, y - 120); c.lineTo(540 + gap * 0.32, y - 120); c.lineTo(540 + gap * 0.62 + 120, y + 1200); c.lineTo(540 - gap * 0.62 - 120, y + 1200); c.closePath(); c.fill(); c.restore();
    rays(c, 540, y - 60, Math.PI / 2, 0.5, 1300, 10, '#fff6dc', 0.07 * o.gap, T, 571); } }

// ---------- the lake of Galilee seen from the hill (far shore plateau, water, sails, near slope with olive trees and a few houses)
const LAKE57 = { day: ['#9cbcd4', '#4a7a9a'], gold: ['#e8c0a0', '#6a6a8a'], dusk: ['#c08a80', '#3a3a5a'], night: ['#2a3450', '#0e1428'], dawn: ['#d0a8b0', '#4a5a7a'] };
function lake57(c, T, o) {
  const pal = LAKE57[o.sky] || LAKE57.gold, top = 1150, bot = 1390;
  const g = c.createLinearGradient(0, top, 0, bot); g.addColorStop(0, pal[0]); g.addColorStop(1, pal[1]); c.fillStyle = g; c.fillRect(-2600, top, 6300, bot - top + 40);
  const r = rng(SEED57 + 20);
  for (let i = 0; i < 140; i++) { const q = r(), y = top + 6 + q * q * (bot - top - 20), x = -1800 + r() * 4400, l = 10 + q * 60, f = 0.5 + 0.5 * Math.sin(T * (1.2 + r()) + i);
    c.fillStyle = `rgba(255,248,232,${(0.08 + 0.14 * f) * (o.night ? 0.5 : 1)})`; c.fillRect(x, y, l, 1.5 + q * 1.5); }
  const sx = o.sunX === undefined ? null : o.sunX;
  if (sx !== null) { c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 40; i++) { const q = r(), y = top + 4 + q * (bot - top - 10), w = 30 + q * 90, f = 0.5 + 0.5 * Math.sin(T * 3 + i * 1.7);
    c.fillStyle = `rgba(255,236,190,${(0.15 + 0.3 * f) * (o.sunA || 0.6)})`; c.fillRect(sx - w / 2 + (r() - 0.5) * 40, y, w, 2 + q * 2); } c.restore(); }
  // a few sails far away
  [[-260, 1215, 0.8], [180, 1240, 1], [1180, 1225, 0.9], [1500, 1260, 1.1]].forEach(([x0, y, s], i) => { const x = x0 + Math.sin(T * 0.05 + i) * 30 + T * 2;
    c.fillStyle = mix('#2a2420', '#0a0a10', o.night || 0); c.beginPath(); c.moveTo(x - 16 * s, y); c.lineTo(x + 16 * s, y); c.lineTo(x + 11 * s, y + 5 * s); c.lineTo(x - 11 * s, y + 5 * s); c.closePath(); c.fill();
    c.fillStyle = mix('#f4e6cc', '#3a4060', o.night || 0); c.beginPath(); c.moveTo(x - 2 * s, y - 2 * s); c.lineTo(x - 2 * s, y - 34 * s); c.lineTo(x + 14 * s, y - 4 * s); c.closePath(); c.fill(); }); }
// a detailed olive tree: gnarled split trunk, silver-green leaf masses with lit tops
function olive57(c, x, y, s, T, nt, seed) {
  const r = rng(seed), bark = mix('#5a4a3a', '#0c0a0e', nt), lf = mix('#7a8a5a', '#141a16', nt), lf2 = mix('#4e5e3a', '#0a0e0a', nt), lt = mix('#b8c49a', '#2a3448', nt), sw = Math.sin(T * 0.9 + seed) * 3 * s;
  c.save(); c.fillStyle = 'rgba(10,6,4,0.28)'; c.beginPath(); c.ellipse(x, y + 2, 120 * s, 16 * s, 0, 0, 6.283); c.fill();
  c.fillStyle = bark; c.beginPath(); c.moveTo(x - 30 * s, y); c.bezierCurveTo(x - 16 * s, y - 60 * s, x - 50 * s, y - 120 * s, x - 70 * s, y - 190 * s); c.lineTo(x - 50 * s, y - 196 * s);
  c.bezierCurveTo(x - 20 * s, y - 140 * s, x - 6 * s, y - 120 * s, x + 4 * s, y - 150 * s); c.bezierCurveTo(x + 20 * s, y - 180 * s, x + 50 * s, y - 190 * s, x + 74 * s, y - 210 * s);
  c.lineTo(x + 86 * s, y - 198 * s); c.bezierCurveTo(x + 40 * s, y - 160 * s, x + 30 * s, y - 80 * s, x + 34 * s, y); c.closePath(); c.fill();
  c.strokeStyle = hexA('#000000', 0.25); c.lineWidth = 3 * s; c.beginPath(); c.moveTo(x - 8 * s, y - 10 * s); c.bezierCurveTo(x - 4 * s, y - 60 * s, x - 20 * s, y - 100 * s, x - 34 * s, y - 150 * s); c.moveTo(x + 18 * s, y - 20 * s); c.quadraticCurveTo(x + 14 * s, y - 90 * s, x + 40 * s, y - 170 * s); c.stroke();
  const M = []; for (let i = 0; i < 30; i++) M.push([x + (r() - 0.5) * 330 * s, y - 200 * s - (r() - 0.3) * 130 * s, (26 + r() * 30) * s]);
  M.forEach(([mx, my, rr]) => { c.fillStyle = lf2; c.beginPath(); c.ellipse(mx + sw, my + rr * 0.2, rr * 1.35, rr * 0.9, 0, 0, 6.283); c.fill(); });
  M.forEach(([mx, my, rr], i) => { if (i % 3 === 2) return; c.fillStyle = lf; c.beginPath(); c.ellipse(mx + sw - rr * 0.1, my - rr * 0.15, rr * 1.1, rr * 0.7, 0, 0, 6.283); c.fill(); });
  M.forEach(([mx, my, rr], i) => { if (i % 2) return; c.fillStyle = hexA(lt, 0.55); c.beginPath(); c.ellipse(mx + sw - rr * 0.25, my - rr * 0.4, rr * 0.6, rr * 0.3, -0.2, 0, 6.283); c.fill(); });
  c.restore(); }
// grass tufts and anemones of the meadow, fixed once (perspective: bigger toward the viewer)
const TUFT57 = (() => { const r = rng(SEED57 + 30), L = []; for (let i = 0; i < 340; i++) { const q = r(); L.push([-1400 + r() * 3900, FY57 + 8 + q * q * 900, r(), r() < 0.16]); } return L.sort((a, b) => a[1] - b[1]); })();
const MEAD57 = { day: ['#9aa858', '#4a5a2a'], gold: ['#b8a45a', '#4e4a26'], dusk: ['#8a6a4e', '#2e2620'], night: ['#2a3030', '#0c0e10'], dawn: ['#9a9a6a', '#3e4030'] };
function meadow57(c, T, o) {
  const pal = MEAD57[o.sky] || MEAD57.gold, nt = o.night || 0, wind = o.wind === undefined ? 1 : o.wind;
  // the crest of the hill (the lake shore is below, hidden)
  const crest = x => FY57 - 8 + Math.sin(x * 0.0021 + 1.3) * 10 + Math.sin(x * 0.006) * 4;
  const g = c.createLinearGradient(0, FY57 - 20, 0, H + 600); g.addColorStop(0, mix(pal[0], '#fff0d0', 0.12)); g.addColorStop(0.35, pal[0]); g.addColorStop(1, pal[1]); c.fillStyle = g;
  c.beginPath(); c.moveTo(-2600, H + 900); for (let x = -2600; x <= 3700; x += 40) c.lineTo(x, crest(x)); c.lineTo(3700, H + 900); c.closePath(); c.fill();
  c.strokeStyle = hexA(mix('#fff2cc', '#5a6488', nt), 0.35); c.lineWidth = 3; c.beginPath(); for (let x = -2600; x <= 3700; x += 40) { const y = crest(x); x === -2600 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
  // soft patches of light and shade on the grass
  const r = rng(SEED57 + 31); for (let i = 0; i < 26; i++) { const q = r(), y = FY57 + 30 + q * 700, x = -1400 + r() * 3900; c.fillStyle = hexA(r() > 0.5 ? '#fff4d0' : '#1a1408', 0.06); c.beginPath(); c.ellipse(x, y, (120 + q * 400), (14 + q * 50), 0, 0, 6.283); c.fill(); }
  // stones
  const r2 = rng(SEED57 + 32); for (let i = 0; i < 24; i++) { const q = r2(), y = FY57 + 20 + q * q * 760, x = -1300 + r2() * 3700; if (Math.abs(x - TX57) < 280 && y > 1500 && y < 1740) continue; const sz = 10 + q * 46;
    boulder(c, x, y, sz * 1.8, sz, mix('#9a8a72', '#1e1e24', nt * 0.85), i + 3); }
  // tufts + anemones
  const bl = mix(pal[0], '#2a3a14', 0.35), bl2 = mix(pal[0], '#e8e0a0', 0.25);
  TUFT57.forEach(([x, y, q, fl], i) => { const s = hG57(y) / 300, sw = Math.sin(T * 1.3 + x * 0.008) * 5 * s * wind;
    c.lineCap = 'round'; for (let k = 0; k < 6; k++) { const a = -1.57 + (k - 2.5) * 0.22, l = (16 + ((k * 7 + i) % 5) * 5) * s;
      c.strokeStyle = k % 2 ? bl : bl2; c.lineWidth = 2.2 * s; c.beginPath(); c.moveTo(x + (k - 2.5) * 2 * s, y); c.quadraticCurveTo(x + Math.cos(a) * l * 0.5, y + Math.sin(a) * l * 0.6, x + Math.cos(a) * l + sw, y + Math.sin(a) * l); c.stroke(); }
    if (fl) { const fx = x + 6 * s + sw, fy = y - 22 * s; c.fillStyle = mix(q > 0.5 ? '#c8242a' : '#e8e0d8', '#2a1a24', nt * 0.85); for (let p = 0; p < 5; p++) { const a = p * 1.2566 + q; c.beginPath(); c.ellipse(fx + Math.cos(a) * 4 * s, fy + Math.sin(a) * 4 * s, 4 * s, 3 * s, a, 0, 6.283); c.fill(); }
      c.fillStyle = '#1a1010'; c.beginPath(); c.arc(fx, fy, 2.2 * s, 0, 6.283); c.fill(); } }); }

// ---------- the central set: the hilltop meadow above the lake
// o: z cx cy shake, sky/to/k (sky40), night, sun {x, y, a}, moon {x, y}, open / gap / storm (clouds), table {k (0 high in the gap .. 1 landed), cover, glow, food},
//    items(push) sorted by y, light {x, a, w} | [..], dark, tint, fg, wind, post(c)
function galilee57(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1250 : o.cy, nt = o.night || 0, sk = o.sky || 'gold';
  sky40(c, sk, o.to || null, o.k || 0);
  cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  depth40(c, 0.03, cx, cy, () => { if (nt > 0.2) stars(c, T, 200, SEED57 + 1, [-900, -700, W + 1800, 1000], nt);
    if (o.sun && o.sun.a > 0) bigSun30(c, o.sun.x, o.sun.y, 42, o.sun.col || '#ffd8a8', o.sun.a);
    if (o.moon) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, o.moon.x, o.moon.y, 260, '#c8d8ff', 0.2); c.restore(); moon(c, o.moon.x, o.moon.y, 30, 0.95, 0.68); } });
  depth40(c, 0.07, cx, cy, () => clouds57(c, T, { sky: o.cloudSky || sk, open: o.open === undefined ? 0.15 : o.open, gap: o.gap || 0, storm: o.storm || 0 }));
  const hz = { day: '#e8eef2', gold: '#f2c8a8', dusk: '#c88a7a', night: '#1c2440', dawn: '#e8b8a8' }[sk] || '#f2c8a8';
  depth40(c, 0.16, cx, cy, () => { ridgeW(c, 1150, 26, 0.0016, SEED57 + 3, mix({ day: '#8a98aa', gold: '#9a8296', dusk: '#6a4e62', night: '#141a2c', dawn: '#8a7a94' }[sk] || '#9a8296', '#121828', nt * 0.4));
    hazeW(c, 1160, 80, hz, 0.6); });
  depth40(c, 0.26, cx, cy, () => lake57(c, T, { sky: sk, night: nt, sunX: o.sun && o.sun.a > 0 ? o.sun.x : null, sunA: o.sun ? o.sun.a : 0 }));
  depth40(c, 0.45, cx, cy, () => { ridgeW(c, 1340, 22, 0.003, SEED57 + 4, mix('#5e6440', '#0c100e', nt)); hazeW(c, 1350, 40, hz, 0.25);
    [[-520, 1332], [-430, 1338], [-360, 1330]].forEach(([x, y], i) => house(c, x, y, 70, 54, mix('#c8a884', '#262430', nt * 0.85), { lamp: nt > 0.3 ? 0.8 : 0, t: T + 100 }));
    for (let i = 0; i < 26; i++) { const x = -1300 + i * 150 + (i % 3) * 40; olive57(c, x, ridgeY(x, 1340, 22, 0.003, SEED57 + 4) + 6, 0.16 + (i % 3) * 0.03, T, nt, SEED57 + 40 + i); } });
  meadow57(c, T, { sky: sk, night: nt, wind: o.wind });
  // two old olive trees framing the meadow (behind the people)
  olive57(c, -170, 1430, 1.5, T, nt, SEED57 + 70); olive57(c, 1260, 1440, 1.6, T, nt, SEED57 + 71);
  if (nt > 0) { c.fillStyle = `rgba(10,14,40,${0.3 * nt})`; c.fillRect(-2600, -800, 6300, 4000); }
  const it = [], push = (y, fn) => it.push({ y, fn });
  const tb = o.table;
  if (tb && tb.k >= 1) push(TY57, cc => sufra57(cc, TX57, TY57, tableS57(), tb));
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (tb && tb.k < 1) tableSky57(c, T, tb);
  if (o.light) (Array.isArray(o.light) ? o.light : [o.light]).forEach(l => lightFromAbove(c, T, l.x, l.a, l.w || 420));
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 9, bc => { const r = rng(SEED57 + 80);
    [[cx - 600 / z, cy + 1010 / z], [cx + 600 / z, cy + 1030 / z]].forEach(([bx, by], j) => { for (let k = 0; k < 16; k++) { const a = -1.57 + (r() - 0.5) * 1.6, l = (160 + r() * 200) / z;
      bc.strokeStyle = mix(j ? '#4a5226' : '#5e6430', '#0a0c0a', nt * 0.85); bc.lineWidth = 16 / z; bc.lineCap = 'round'; bc.beginPath(); bc.moveTo(bx + (k - 8) * 14 / z, by); bc.quadraticCurveTo(bx + Math.cos(a) * l * 0.4, by + Math.sin(a) * l * 0.6, bx + Math.cos(a) * l + Math.sin(T * 1.2 + k) * 8 / z, by + Math.sin(a) * l); bc.stroke(); } }); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (nt > 0.3) { c.fillStyle = `rgba(8,14,40,${0.18 * nt})`; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  if (o.dark) { c.fillStyle = `rgba(6,6,12,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.34 + 0.2 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the table: a low round wooden table under a red cloth (gold border), bread and a grilled fish on it (récits), covered by a white napkin
const tableS57 = () => hG57(TY57) / 300 * 0.62;
function loaf57(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(40,20,8,0.3)'; c.beginPath(); c.ellipse(2, 5, 30, 9, 0, 0, 6.283); c.fill();
  const g = c.createRadialGradient(-8, -10, 2, 0, -4, 32); g.addColorStop(0, '#f2c478'); g.addColorStop(0.6, '#c8803a'); g.addColorStop(1, '#7a4418'); c.fillStyle = g;
  c.beginPath(); c.ellipse(0, -4, 30, 13, 0, 0, 6.283); c.fill();
  c.fillStyle = 'rgba(90,44,14,0.55)'; for (let i = 0; i < 8; i++) { const a = i * 0.785; c.beginPath(); c.arc(Math.cos(a) * 15, -5 + Math.sin(a) * 6, 1.8, 0, 6.283); c.fill(); }
  c.fillStyle = 'rgba(255,236,190,0.45)'; c.beginPath(); c.ellipse(-8, -10, 12, 4, -0.2, 0, 6.283); c.fill(); c.restore(); }
function grilledFish57(c, x, y, s, ang = 0) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  c.fillStyle = 'rgba(40,20,8,0.3)'; c.beginPath(); c.ellipse(4, 8, 74, 12, 0, 0, 6.283); c.fill();
  c.fillStyle = '#6a3a18'; c.beginPath(); c.moveTo(-62, 0); c.lineTo(-92, -20); c.quadraticCurveTo(-82, 0, -92, 20); c.closePath(); c.fill();
  const g = c.createLinearGradient(0, -22, 0, 20); g.addColorStop(0, '#8a5424'); g.addColorStop(0.5, '#d89a4a'); g.addColorStop(1, '#f0d8a0'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-64, 0); c.bezierCurveTo(-40, -24, 34, -26, 70, -3); c.quadraticCurveTo(76, 2, 68, 7); c.bezierCurveTo(30, 22, -40, 20, -64, 0); c.fill();
  c.save(); c.clip(); c.strokeStyle = 'rgba(50,24,8,0.6)'; c.lineWidth = 4; for (let k = -4; k <= 4; k++) { c.beginPath(); c.moveTo(k * 15 - 8, -28); c.lineTo(k * 15 + 8, 28); c.stroke(); } c.restore();
  c.fillStyle = '#7a4a1e'; c.beginPath(); c.moveTo(-22, -18); c.quadraticCurveTo(0, -34, 22, -20); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(60,30,10,0.6)'; c.lineWidth = 2; c.beginPath(); c.arc(46, -1, 11, -1.3, 1.3); c.stroke();
  c.fillStyle = '#2a1408'; c.beginPath(); c.arc(56, -5, 3, 0, 6.283); c.fill();
  c.fillStyle = 'rgba(255,240,200,0.4)'; c.beginPath(); c.ellipse(10, -12, 30, 4, -0.05, 0, 6.283); c.fill();
  // a few green herbs and a lemon-less garnish (olives)
  [[-30, 14], [6, 16], [36, 12]].forEach(([hx, hy], i) => { c.fillStyle = i % 2 ? '#4a7a2a' : '#6a9a3a'; c.beginPath(); c.ellipse(hx, hy, 9, 4, 0.3 * i, 0, 6.283); c.fill(); });
  c.restore(); }
// o: cover 0..1 (white napkin over the food), lift 0..1 (the napkin rises and fades), food 0..1, glow, dim
function sufra57(c, x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s, s);
  const Ht = 50, rx = 170, ry = 46, dim = o.dim || 0;
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -Ht - 20, 300, '#fff0c8', 0.2 * o.glow); c.restore(); }
  if (!o.air) { c.fillStyle = 'rgba(14,8,4,0.38)'; c.beginPath(); c.ellipse(6, 4, 210, 34, 0, 0, 6.283); c.fill(); }
  // legs
  const wood = mix('#7a4a26', '#1a1014', dim), woodD = mix('#3e2410', '#0a0608', dim);
  [[-120, 1], [120, 1]].forEach(([lx]) => { c.fillStyle = woodD; c.fillRect(lx - 9, -Ht + 10, 18, Ht - 10); c.fillStyle = wood; c.fillRect(lx - 9, -Ht + 10, 7, Ht - 12); });
  // top edge (thickness)
  c.fillStyle = woodD; c.beginPath(); c.ellipse(0, -Ht + 12, rx, ry, 0, 0, Math.PI); c.fill();
  // the red cloth: top + draped skirt with scalloped hem and gold border
  const cloth = mix('#a8262a', '#2a1418', dim), clothD = mix('#5e1216', '#140a0c', dim), gold = mix('#e0b860', '#3a3020', dim);
  const hem = k => -Ht + 34 + Math.sin(k * 9) * 6;
  c.fillStyle = clothD; c.beginPath(); c.moveTo(-rx - 8, -Ht); for (let k = 0; k <= 1.0001; k += 0.05) { const a = Math.PI - k * Math.PI; c.lineTo(Math.cos(a) * (rx + 8), -Ht + Math.sin(a) * (ry + 4) + 30 + Math.sin(k * 26) * 6); }
  c.lineTo(rx + 8, -Ht); c.closePath(); c.fill();
  const cg = c.createLinearGradient(-rx, 0, rx, 0); cg.addColorStop(0, mix(cloth, '#000000', 0.3)); cg.addColorStop(0.45, cloth); cg.addColorStop(1, mix(cloth, '#ffd0b0', 0.15));
  c.fillStyle = cg; c.beginPath(); c.moveTo(-rx - 8, -Ht); for (let k = 0; k <= 1.0001; k += 0.05) { const a = Math.PI - k * Math.PI; c.lineTo(Math.cos(a) * (rx + 8), -Ht + Math.sin(a) * (ry + 4) + 24 + Math.sin(k * 26) * 6); }
  c.lineTo(rx + 8, -Ht); c.closePath(); c.fill();
  c.strokeStyle = hexA('#000000', 0.22); c.lineWidth = 3; for (let k = 1; k < 12; k++) { const a = Math.PI - k / 12 * Math.PI, px = Math.cos(a) * (rx + 4), py = -Ht + Math.sin(a) * ry; c.beginPath(); c.moveTo(px, py); c.lineTo(px * 1.02, py + 26); c.stroke(); }
  c.strokeStyle = gold; c.lineWidth = 4; c.beginPath(); for (let k = 0; k <= 1.0001; k += 0.05) { const a = Math.PI - k * Math.PI, px = Math.cos(a) * (rx + 8), py = -Ht + Math.sin(a) * (ry + 4) + 20 + Math.sin(k * 26) * 6; k ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
  const tg = c.createLinearGradient(0, -Ht - ry, 0, -Ht + ry); tg.addColorStop(0, mix(cloth, '#ffd8b8', 0.12)); tg.addColorStop(1, mix(cloth, '#000000', 0.12)); c.fillStyle = tg;
  c.beginPath(); c.ellipse(0, -Ht, rx + 6, ry + 3, 0, 0, 6.283); c.fill();
  c.strokeStyle = hexA(gold, 0.8); c.lineWidth = 3; c.beginPath(); c.ellipse(0, -Ht, rx - 10, ry - 7, 0, 0, 6.283); c.stroke();
  // food
  const fd = o.food === undefined ? 1 : o.food, cv = clamp(o.cover || 0), lift = clamp(o.lift || 0);
  if (fd > 0 && cv * (1 - lift) < 0.98) { c.save(); c.globalAlpha *= fd;
    c.fillStyle = mix('#e8e0d0', '#2a2830', dim); c.beginPath(); c.ellipse(0, -Ht + 2, 96, 24, 0, 0, 6.283); c.fill(); c.strokeStyle = mix('#3a6a8a', '#14181e', dim); c.lineWidth = 3; c.beginPath(); c.ellipse(0, -Ht + 2, 88, 20, 0, 0, 6.283); c.stroke();
    [[-120, -Ht - 6], [-70, -Ht - 26], [70, -Ht - 26], [122, -Ht - 6]].forEach(([lx, ly]) => loaf57(c, lx, ly, 0.9));
    grilledFish57(c, 2, -Ht - 6, 0.95, -0.04);
    [[-128, -Ht + 18], [126, -Ht + 18]].forEach(([lx, ly]) => loaf57(c, lx, ly, 0.85));
    [[-30, -Ht - 34], [24, -Ht - 36], [-2, -Ht - 40]].forEach(([dx, dy]) => { c.fillStyle = '#5a2010'; c.beginPath(); c.ellipse(dx, dy, 7, 4.5, 0.3, 0, 6.283); c.fill(); }); // dates
    c.restore(); }
  // the white napkin over the food (embroidered border), rising away when lifted
  if (cv > 0 && lift < 1) { c.save(); c.globalAlpha *= cv * (1 - ease(lift)); c.translate(0, -lift * 90);
    const ng = c.createLinearGradient(-150, 0, 150, 0); ng.addColorStop(0, mix('#c8c0b0', '#2a2a34', dim)); ng.addColorStop(0.5, mix('#fbf8f0', '#3a3a46', dim)); ng.addColorStop(1, mix('#d8d0c0', '#2a2a34', dim)); c.fillStyle = ng;
    c.beginPath(); c.moveTo(-158, -Ht + 6); c.bezierCurveTo(-150, -Ht - 70, -60, -Ht - 86, 0, -Ht - 86); c.bezierCurveTo(60, -Ht - 86, 150, -Ht - 70, 158, -Ht + 6);
    for (let k = 0; k <= 1.0001; k += 0.1) c.lineTo(lerp(158, -158, k), -Ht + 10 + Math.sin(k * 20) * 4 + Math.sin(k * Math.PI) * 14); c.closePath(); c.fill();
    c.strokeStyle = mix('#c8a050', '#3a3020', dim); c.lineWidth = 3; c.beginPath(); for (let k = 0; k <= 1.0001; k += 0.1) { const px = lerp(152, -152, k), py = -Ht + 2 + Math.sin(k * 20) * 4 + Math.sin(k * Math.PI) * 12; k ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
    c.strokeStyle = 'rgba(120,110,90,0.25)'; c.lineWidth = 3; [[-90, -40], [-30, -20], [40, -26], [100, -44]].forEach(([fx]) => { c.beginPath(); c.moveTo(fx * 0.6, -Ht - 80); c.quadraticCurveTo(fx * 0.9, -Ht - 40, fx, -Ht + 4); c.stroke(); });
    c.fillStyle = 'rgba(255,255,255,0.4)'; c.beginPath(); c.ellipse(-40, -Ht - 70, 50, 10, -0.15, 0, 6.283); c.fill();
    c.restore(); }
  c.restore(); }
// the table in the air: k 0 = high in the gap of the clouds -> 1 = landed in the middle of the meadow; a small cloud under it, light around it
function tablePt57(k) { const q = ease(clamp(k)); return { x: lerp(560, TX57, q), y: lerp(880, TY57, q), s: lerp(0.45, 1, q) * tableS57() }; }
function tableSky57(c, T, tb) { const p = tablePt57(tb.k), sway = Math.sin(T * 0.8) * 0.02 * (1 - tb.k), bob = Math.sin(T * 1.1) * 6 * (1 - tb.k);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, p.x, p.y - 60 * p.s, 300 * p.s + 80, '#fff2cc', 0.2 * (tb.glow === undefined ? 1 : tb.glow)); c.restore();
  if (tb.k > 0.05) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(0, 300, 0, p.y); g.addColorStop(0, 'rgba(255,248,226,0)'); g.addColorStop(1, `rgba(255,248,226,${0.08 * (1 - tb.k * 0.6)})`); c.fillStyle = g;
    c.beginPath(); c.moveTo(540 - 90, 300); c.lineTo(540 + 90, 300); c.lineTo(p.x + 260 * p.s, p.y); c.lineTo(p.x - 260 * p.s, p.y); c.closePath(); c.fill(); c.restore(); }
  c.save(); c.translate(p.x, p.y + bob); c.rotate(sway);
  // the cloud carrying it (récits: a cloud above it and a cloud under it)
  const ca = 1 - seg(tb.k, 0.82, 1);
  if (ca > 0) (() => { const pal = CLOUD57[tb.sky] || CLOUD57.gold; c.save(); c.globalAlpha *= ca * 0.9; for (let i = 0; i < 9; i++) { const px = (i - 4) * 46 * p.s, py = 10 * p.s + Math.sin(i * 1.7) * 8 * p.s, rr = (46 + (i % 3) * 14) * p.s;
    const g = c.createRadialGradient(px, py - rr * 0.4, rr * 0.1, px, py, rr); g.addColorStop(0, pal[1]); g.addColorStop(1, hexA(pal[0], 0)); c.fillStyle = g; c.beginPath(); c.arc(px, py, rr, 0, 6.283); c.fill(); } c.restore(); })();
  sufra57(c, 0, 0, p.s, NX57(tb, { air: true }));
  c.restore();
  if (tb.k > 0.9) { const land = seg(tb.k, 0.9, 1); c.fillStyle = `rgba(14,8,4,${0.38 * land})`; c.beginPath(); c.ellipse(p.x + 6 * p.s, TY57 + 4 * p.s, 210 * p.s, 34 * p.s, 0, 0, 6.283); c.fill(); }
  sparkle(c, T, p.x, p.y - 230 * p.s - 60, 12, 160 * p.s + 60, 573, 0.6 * (tb.glow === undefined ? 1 : tb.glow)); }

// ---------- the people: 'Issa at the back of the arc, the apostles around the place where the table lands
// [x, y, dir, palette, pose]
const APOS57 = [[200, 1452, 1, 0, 'stand'], [830, 1450, -1, 1, 'stand'], [80, 1488, 1, 2, 'stand'], [960, 1486, -1, 3, 'stand'], [300, 1418, 1, 4, 'stand'], [720, 1418, -1, 5, 'stand'],
  [260, 1600, 1, 6, 'sit'], [930, 1600, -1, 7, 'sit'], [100, 1668, 1, 8, 'sit'], [1030, 1680, -1, 9, 'sit'], [190, 1775, 1, 10, 'sit'], [985, 1785, -1, 11, 'sit']];
const IX57 = 420, IY57 = 1492;
// o: look 0..1 (lean toward the table / sky: reach and raised arms), dua (hands raised in prayer), light, only(i), ask (index of the one who speaks, reach toward 'Issa), sitAll
function apostles57(push, T, o = {}) { const L = o.light === undefined ? 1 : o.light, lk = o.look || 0;
  APOS57.forEach(([x, y, d, p, pose], i) => { if (o.only && !o.only(i)) return; const h = hG57(y), ps = o.sitAll && pose === 'stand' ? 'kneel' : pose;
    const askMe = o.ask === i ? (o.askK === undefined ? 1 : o.askK) : 0;
    push(y, cc => fig(cc, APAL57[p], { x, y, h, dir: d, t: T + i * 1.37, light: L, wind: 0.3, ink: 0.62, pose: ps,
      reach: ps === 'stand' ? Math.max(askMe * 0.75, lk * (i % 2 ? 0.55 : 0.35)) : 0, armUp: ps === 'stand' && !askMe ? lk * (i % 3 === 0 ? 0.55 : 0) : 0,
      dua: !!o.dua || (ps !== 'stand' && lk > 0.5) })); }); }
// o: dua, armUp, reach, rim (light around him), pose, x, y
function issa57(push, T, o = {}) { const x = o.x === undefined ? IX57 : o.x, y = o.y === undefined ? IY57 : o.y, h = hG57(y);
  push(y, cc => { if (o.rim) { cc.save(); cc.globalCompositeOperation = 'lighter'; glow(cc, x, y - h * 0.55, h * 0.9, '#fff2d0', 0.18 * o.rim); cc.restore(); }
    fig(cc, ISSA57, { x, y, h, dir: o.dir || 1, t: T + 4, light: 1.08, wind: 0.32, ink: 0.55, pose: o.pose || 'stand', dua: !!o.dua, armUp: o.armUp || 0, reach: o.reach || 0, walk: o.walk === undefined ? null : o.walk, veilGlow: o.vg || 0.28 }); }); }
// the group walking along the meadow ('Issa leading): dist = distance walked; returns nothing (pushes figures)
function walkers57(push, T, dist, o = {}) { const lead = (o.x0 === undefined ? 100 : o.x0) + dist;
  issa57(push, T, { x: lead, y: 1520, dir: 1, walk: stepOf(dist, hG57(1520)), vg: 0.3 });
  [[150, 1480, 0], [260, 1560, 1], [380, 1470, 2], [470, 1550, 3], [600, 1490, 5], [700, 1575, 7], [830, 1480, 9], [930, 1560, 11]].forEach(([off, y, p], i) => { const x = lead - off, h = hG57(y);
    if (x < -400 || x > 1500) return;
    push(y, cc => fig(cc, APAL57[p], { x, y, h, dir: 1, t: T + i * 1.1, light: 1, wind: 0.3, ink: 0.62, walk: stepOf(dist + i * 23, h) })); }); }

// ---------- the close-up of the table (background = the meadow, blurred)
// o: sky, night, cover, lift, food, glow, sleeve {k (0..1 reach under the napkin), back (0..1 pulls back with the bundle)}, dim, z (zoom of the table), y
function tableClose57(c, T, o = {}) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  blurLayer(c, 10, bc => galilee57(bc, T, { sky: o.sky || 'gold', night: o.night || 0, z: 2.0, cx: 540, cy: 1420, open: o.open === undefined ? 0.9 : o.open, gap: o.gap || 0, fg: false,
    items: push => apostles57(push, T, { only: i => i >= 6, look: 0.2 }) }), 2);
  c.setTransform(1, 0, 0, 1, 0, 0);
  const s = (o.s || 2.5) * (1 + 0.015 * Math.sin(T * 0.4)), x = 540, y = o.y || 1300;
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y - 180, 700, '#fff0c8', 0.22 * o.glow); c.restore(); }
  // ground under the table
  const gg = c.createRadialGradient(x, y + 10, 40, x, y + 10, 620); gg.addColorStop(0, 'rgba(30,22,10,0.35)'); gg.addColorStop(1, 'rgba(30,22,10,0)'); c.fillStyle = gg; c.fillRect(0, y - 300, W, 700);
  sufra57(c, x, y, s, o);
  const sl = o.sleeve;
  if (sl && sl.k > 0) { const k = ease(clamp(sl.k)), bk = ease(clamp(sl.back || 0));
    const tx = lerp(1260, 760, k) + bk * 420, ty = lerp(1480, y - 92, k) + bk * 260;
    if (k > 0.9 || bk > 0) bundle34(c, tx - 30, ty + 10, 2.6);
    sleeve48(c, 1300, 1720, tx, ty, '#5a4632', '#a8714f', 74); }
  if (o.dim) { c.fillStyle = `rgba(6,8,18,${0.45 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.4)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the room at night: what was hidden for the next day (a covered basket, the small bundle); out = the lamp goes out
function store57(c, T, o = {}) {
  dkRoom(c, T, { z: o.z || 1.6, cx: o.cx || 700, cy: o.cy || 1340, night: 0.8, lamp: 1 - (o.out || 0), shaft: 0, winShadow: 0 });
  const out = o.out || 0;
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 640, 1500, 420, '#ffc070', 0.22 * (1 - out)); c.restore();
  basket33(c, 820, 1612, 1.25, { col: '#a8824a' });
  // a cloth thrown over the basket
  c.fillStyle = '#d8ccb0'; c.beginPath(); c.moveTo(752, 1540); c.quadraticCurveTo(820, 1500, 892, 1536); c.lineTo(900, 1590); c.quadraticCurveTo(860, 1576, 822, 1592); c.quadraticCurveTo(786, 1578, 746, 1590); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(90,70,40,0.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(790, 1530); c.quadraticCurveTo(796, 1560, 786, 1584); c.moveTo(850, 1528); c.quadraticCurveTo(846, 1560, 856, 1586); c.stroke();
  bundle34(c, 700, 1616, 1.6);
  oilLamp(c, 600, 1610, 1.5, 1 - out, T, out);
  dkRoomFg(c, T, { night: 0.8 });
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (out > 0) { c.fillStyle = `rgba(4,4,10,${0.45 * out})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.25, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(6,4,10,0)'); v.addColorStop(1, 'rgba(6,4,10,0.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// ---------- the daily provision (lesson): a small loaf, a bowl of dates and a cup of water on a cloth, morning sun through the window
function daily57(c, T, o = {}) {
  dkRoom(c, T, { z: o.z || 2.0, cx: o.cx || 700, cy: o.cy || 1420, night: 0, lamp: 0, shaft: 1, winShadow: 0 });
  c.fillStyle = '#efe6d2'; c.beginPath(); c.moveTo(560, 1580); c.lineTo(860, 1580); c.lineTo(880, 1640); c.lineTo(540, 1640); c.closePath(); c.fill();
  c.strokeStyle = '#c8a050'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(568, 1588); c.lineTo(852, 1588); c.lineTo(870, 1632); c.lineTo(550, 1632); c.closePath(); c.stroke();
  loaf57(c, 640, 1612, 1.15);
  c.fillStyle = '#7a4a26'; c.beginPath(); c.ellipse(740, 1606, 34, 10, 0, 0, 6.283); c.fill(); c.fillStyle = '#5a3418'; c.beginPath(); c.moveTo(706, 1606); c.quadraticCurveTo(740, 1636, 774, 1606); c.closePath(); c.fill();
  [[-14, -4], [0, -8], [14, -4], [-6, 2], [8, 2]].forEach(([dx, dy]) => { c.fillStyle = '#5a2010'; c.beginPath(); c.ellipse(740 + dx, 1600 + dy, 7, 4.5, 0.3, 0, 6.283); c.fill(); });
  // a clay cup of water
  c.fillStyle = '#b06a3a'; c.beginPath(); c.moveTo(800, 1576); c.lineTo(830, 1576); c.lineTo(826, 1614); c.lineTo(804, 1614); c.closePath(); c.fill(); c.fillStyle = '#7a8aa0'; c.beginPath(); c.ellipse(815, 1577, 15, 4, 0, 0, 6.283); c.fill();
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 700, 1590, 260, '#fff0c8', 0.25 * (o.glow === undefined ? 1 : o.glow)); c.restore();
  c.setTransform(1, 0, 0, 1, 0, 0);
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.4)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- markers: the four reasons (113), lit one by one; the three guesses (question)
function four57(c, ks, a, y = 640) { if (a <= 0) return; const L = [['MANGER', 'en manger'], ['CŒURS', 'rassurés'], ['VÉRITÉ', 'tu as dit vrai'], ['TÉMOINS', 'en être témoins']], X = [165, 415, 665, 915];
  L.forEach(([w1, w2], i) => { const k = clamp(ks[i] || 0); c.save(); c.globalAlpha = a * (0.35 + 0.65 * k);
    c.fillStyle = 'rgba(8,10,20,0.6)'; c.beginPath(); c.arc(X[i], y, 92, 0, 6.283); c.fill();
    c.strokeStyle = k > 0.5 ? '#f6c453' : 'rgba(246,196,83,0.4)'; c.lineWidth = 5; c.beginPath(); c.arc(X[i], y, 92, -Math.PI / 2, -Math.PI / 2 + 6.283 * Math.max(0.0001, k)); c.stroke(); c.restore();
    textGlow(c, String(i + 1), X[i], y - 28, '700 44px Lora', k > 0.5 ? '#f6c453' : '#d8cbb0', a * (0.4 + 0.6 * k), '#000', 10);
    textGlow(c, w1, X[i], y + 22, `700 ${w1.length > 6 ? 30 : 34}px Lora`, '#fff6e0', a * (0.4 + 0.6 * k), '#000', 10);
    textGlow(c, w2, X[i], y + 58, 'italic 500 22px Lora', '#f3e7d0', a * (0.3 + 0.7 * k), '#000', 8); }); }
function guess57(c, ks, a, y = 640) { if (a <= 0) return; const L = ['PAIN ?', 'FRUITS ?', 'POISSON ?'], X = [220, 540, 860];
  L.forEach((s, i) => { const k = clamp(ks[i]); if (k <= 0) return; textGlow(c, s, X[i], y, '700 64px Lora', '#fff6e0', a * k, '#000', 22); }); }
// the condition (115) as calligraphy, blurred while it is only promised
function cond57(c, a, blur = 0, y = 250) { if (a <= 0) return; c.save(); if (blur > 0.3) c.filter = `blur(${blur}px)`; arabic(c, 'فمن يكفر بعد منكم فإني أعذبه', y, a, 66); c.restore(); }

// ---------- the hero frame (first and last image): gold dusk, the gap of light, the covered table coming down, 'Issa praying, the apostles looking up
function hero57(c, T, o = {}) {
  galilee57(c, T, NX57({ sky: 'gold', to: 'dusk', k: 0.3, open: 0.85, gap: 1, z: 1.0, cy: 1250, sun: { x: 140, y: 1090, a: 0.55 },
    table: { k: o.tk === undefined ? 0.42 : o.tk, cover: 1, glow: 1, sky: 'gold' },
    items: push => { apostles57(push, T, { look: 0.85 }); issa57(push, T, { dua: true, rim: 1 }); } }, o)); }
function hookTexts57(c, a, k2 = 1) { if (a <= 0) return; quote57(c, 'UNE TABLE SERVIE…', 'DESCENDUE DU CIEL', a, 260, 84, 76, k2); seriesTag57(c, a); }
