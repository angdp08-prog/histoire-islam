
// =====================================================================================================================
// ---------- episode 59: the blind man and the sura 'Abasa (80:1-11) · « Histoires du Coran »
// « He frowned and turned away, because the blind man came to him. And what would make you know? Perhaps he would purify himself, or be
// reminded and the reminder would benefit him. As for him who thinks himself without need, to him you give attention… But as for he who
// came to you striving, while he fears [Allah], from him you are distracted. No! Indeed, it is a reminder » ('Abasa 1-11).
// At-Tirmidhi 3331 ('A'isha: revealed about Ibn Umm Maktum, the blind man, who came saying « O Messenger of Allah, guide me », while a man
// among the great of the polytheists was with him); Abu Dawud 595, 2931 (he left him in charge of Medina, leading the prayer, though blind);
// Bukhari 617 (« Bilal calls at night: eat and drink until Ibn Umm Maktum calls » — he was blind and only called when told « it is dawn »);
// Al-Hujurat 13 (« the noblest of you with Allah is the most pious »). « Welcome to the one for whom my Lord reproached me » = al-Qurtubi /
// al-Baghawi (said « selon les exégètes »). The Prophet ﷺ is NEVER depicted, not even as a silhouette or a light: the camera stops before
// him (the nobles face left, toward what stays off-frame), his words = calligraphy cards over a blurred background with nobody in it.
// Ibn Umm Maktum (IUM59, dusty brown, never white), the nobles of Quraysh (NOB59) and the people are faceless. Allah is never depicted (light).
// Central set revisited: the majlis in the shade of a striped awning on the floor of the valley of Mecca, the Kaaba behind (majlis59);
// motif: the blind man's cane tapping the ground (rings) and his outstretched hand; second set: the roofs of Medina at dawn (adhan59);
// marker: the verses of 'Abasa lighting one by one (verses59, 1 -> 11).
const SEED59 = 5900;
const NX59 = (...a) => Object.assign({}, ...a);
function seriesTag59(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 59', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText59(c, a) { ctaText29(c, a); }
const fade59 = (t, t0, t1, d) => ramp(t, t0, 0.25) * (t1 === null ? 1 - seg(t, d - 0.4, d) : 1 - ramp(t, t1 - 0.55, 0.25));
function quote59(c, l1, l2, a, y, s1, s2, k2) { if (a <= 0) return; topShade(c, a * 1.9); quote42(c, l1, l2, a, y, s1, s2, k2); }
// a taller dark shade behind long quotes (4 lines) over a busy background
function shade59(c, a, h = 780) { if (a <= 0) return; const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(10,6,4,${0.6 * a})`); g.addColorStop(0.7, `rgba(10,6,4,${0.42 * a})`); g.addColorStop(1, 'rgba(10,6,4,0)'); c.fillStyle = g; c.fillRect(0, 0, W, h); }
// a calligraphy card over a blurred background (words of the Prophet ﷺ: he is never shown)
function card59(c, bg, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; blurLayer(c, 14, bc => bg(bc), 2); c.restore(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = `rgba(8,8,16,${0.38 * a})`; c.fillRect(0, 0, W, H); }

// ---------- people
const IUM59 = { robe: '#6b5a44', wrap: '#c9b994', skin: '#a8714f', band: '#4a3a2a', inner: '#c4b698', covered: false };           // Abdallah ibn Umm Maktum (faceless)
const NOB59 = [{ robe: '#7a1e24', wrap: '#2c2428', skin: '#9a6a4c', trim: '#d8b050', band: '#d8b050', inner: '#e0d0b0' },               // the nobles of Quraysh (faceless)
  { robe: '#4a2a5e', wrap: '#8a2a24', skin: '#b07a58', trim: '#d8b050', band: '#8a2a24', inner: '#d8ccb4' },
  { robe: '#1e3e3a', wrap: '#b89a58', skin: '#8f5f42', trim: '#e0c060', band: '#e0c060', inner: '#d0c4a8' },
  { robe: '#2a2e5a', wrap: '#7a3a2a', skin: '#a8714f', trim: '#c9a35a', band: '#c9a35a', inner: '#ccc0a4' }].map(p => NX59(p, { covered: false }));
const BEL59 = MED52.map(p => NX59(p, { covered: false }));   // believers / people of Medina

// ---------- the cane of the blind man: from the near hand to the ground ahead; tap = phase of the sweep (rings on the ground at each touch)
function cane59(c, f, tap = null, a = 1) {
  const [hx, hy] = handOf(f), s = (f.h || 300) / 300, d = f.dir || 1, sw = tap === null ? 0 : Math.sin(tap);
  const tx = hx + d * (58 + 34 * sw) * s, ty = f.y - 2 * s - Math.max(0, -Math.cos(tap === null ? 3.14 : tap)) * 10 * s * (tap === null ? 0 : 1);
  c.save(); c.globalAlpha *= a; c.lineCap = 'round';
  c.strokeStyle = mix('#4a3420', '#0e0c10', 1 - (f.light === undefined ? 1 : f.light)); c.lineWidth = 7 * s; c.beginPath(); c.moveTo(hx - d * 6 * s, hy - 22 * s); c.lineTo(tx, ty); c.stroke();
  c.strokeStyle = hexA('#c8a070', 0.5 * (f.light === undefined ? 1 : f.light)); c.lineWidth = 2.2 * s; c.beginPath(); c.moveTo(hx - d * 5 * s, hy - 20 * s); c.lineTo(tx - d * 2 * s, ty - 4 * s); c.stroke();
  c.fillStyle = f.skin || IUM59.skin; c.beginPath(); c.ellipse(hx, hy - 4 * s, 9 * s, 11 * s, 0, 0, 6.283); c.fill();   // the hand closed on the cane
  c.restore();
  return [tx, ty]; }
// rings where the cane touches the ground (the motif): k 0..1 = age of the ring
function tapRings59(c, x, y, s, k, a = 1) { if (a <= 0 || k <= 0 || k >= 1) return; c.save(); c.strokeStyle = `rgba(255,240,210,${0.55 * a * (1 - k)})`; c.lineWidth = 3 * s;
  [0, 0.35].forEach(o => { const q = clamp(k - o) / (1 - o); if (q <= 0) return; c.beginPath(); c.ellipse(x, y, 20 * s + 90 * s * q, 5 * s + 20 * s * q, 0, 0, 6.283); c.stroke(); }); c.restore(); }
// the blind man: figure + cane; f = fig options (x y h dir walk reach armUp dua light); o.tap = phase (null = still), o.cane false, o.rings
function ium59(c, T, f, o = {}) {
  const F = NX59({ t: T, wind: 0.22, ink: 0.62, light: 1 }, f);
  fig(c, IUM59, F);
  if (o.cane !== false && !F.dua && !(F.armUp > 0)) { const s = (F.h || 300) / 300, [tx, ty] = cane59(c, F, o.tap === undefined ? null : o.tap, 1);
    if (o.tap !== undefined && o.tap !== null) { const q = frac52(o.tap / 6.283 + 0.25); tapRings59(c, tx, ty, s, q * 1.6, 0.9); } }
  if (o.call) callOut59(c, F, T, o.call); }
// « guide me! »: small arcs in front of the head (never dots)
function callOut59(c, f, T, a) { if (a <= 0) return; const [hx, hy, hr] = headOf(f), d = f.dir || 1; T += 100; c.save(); c.lineCap = 'round';
  for (let k = 0; k < 3; k++) { const q = (T * 1.1 + k / 3) % 1; c.strokeStyle = `rgba(255,242,216,${a * 0.8 * (1 - q)})`; c.lineWidth = Math.max(2, hr * 0.16);
    c.beginPath(); c.arc(hx + d * hr * 1.2, hy + hr * 0.2, hr * (0.8 + 2.2 * q), d > 0 ? -0.6 : Math.PI - 0.6, d > 0 ? 0.6 : Math.PI + 0.6); c.stroke(); } c.restore(); }
// the voice of the call to prayer spreading over the city: wide soft rings from a point (both sides)
function voiceRings59(c, x, y, T, a, R = 900) { if (a <= 0) return; T += 100; c.save(); c.lineCap = 'round';
  for (let k = 0; k < 4; k++) { const q = (T * 0.32 + k / 4) % 1; c.strokeStyle = `rgba(255,236,200,${a * 0.42 * (1 - q) * Math.min(1, q * 6)})`; c.lineWidth = 3 + 3 * (1 - q);
    c.beginPath(); c.ellipse(x, y, 40 + R * q, (40 + R * q) * 0.32, 0, Math.PI * 1.02, Math.PI * 1.98); c.stroke(); } c.restore(); }

// ---------- the central set: the majlis in the shade of an awning, on the floor of the valley of Mecca (Kaaba behind, people walking around it)
// o: z cx cy shake; dusk (sky); crowd (tawaf); majlis (false = nobody under the awning); nobles 'sit' | 'stand' | 'none'; nob {fn(i) -> extra fig options};
//    ium {x, y, dir, walk, reach, armUp, dua, light, tap, call, a}; light {x, a, w}; glowNob (highlight the nobles), glowIum; items(push); fg; dark; tint; vision
const AW59 = [-170, 492, 1400, 1722];                    // awning x0, x1, y of the cloth, ground under the poles
// the awning: two poles standing on the ground (gy) and a striped cloth at y, its front edge rippling (cast shade on the ground)
function awning59(c, x0, x1, y, gy, T) {
  c.fillStyle = 'rgba(30,16,8,0.18)'; c.beginPath(); c.ellipse((x0 + x1) / 2 + 30, gy + 6, (x1 - x0) * 0.55, 50, 0, 0, 6.283); c.fill();
  c.strokeStyle = '#4a3020'; c.lineWidth = 13; c.lineCap = 'round'; [x0, x1].forEach(x => { c.beginPath(); c.moveTo(x, y - 30); c.lineTo(x, gy); c.stroke(); });
  c.strokeStyle = 'rgba(255,230,190,0.25)'; c.lineWidth = 3; [x0, x1].forEach(x => { c.beginPath(); c.moveTo(x - 4, y - 20); c.lineTo(x - 4, gy - 4); c.stroke(); });
  const n = 10, w = (x1 - x0) / n;
  for (let i = 0; i < n; i++) { const xa = x0 + i * w, sag = q => y + 26 + Math.sin(T * 1.4 + (i + q) * 0.8) * 4;
    c.fillStyle = i % 2 ? '#efe0c0' : '#8a3a2a'; c.beginPath(); c.moveTo(xa, y - 44); c.lineTo(xa + w, y - 44); c.lineTo(xa + w, sag(1)); c.quadraticCurveTo(xa + w / 2, sag(0.5) + 14, xa, sag(0)); c.closePath(); c.fill(); }
  const g = c.createLinearGradient(0, y - 44, 0, y + 40); g.addColorStop(0, 'rgba(30,16,8,0.25)'); g.addColorStop(1, 'rgba(30,16,8,0)'); c.fillStyle = g; c.fillRect(x0, y - 44, x1 - x0, 84);
  c.strokeStyle = '#3a2416'; c.lineWidth = 8; c.beginPath(); c.moveTo(x0 - 10, y - 44); c.lineTo(x1 + 10, y - 44); c.stroke(); }
const hM59 = y => 300 + (y - 1640) * 1.25;               // height of a standing man by depth on the valley floor
const NOBX59 = [[215, 1716], [328, 1740], [440, 1712]];  // seated nobles (facing left: toward what stays off-frame)
function majlis59(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1290 : o.cy;
  cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  meccaSet(c, T, { noIdols: true, market: false, fg: false, crowd: o.crowd !== false, dusk: o.dusk === undefined ? 0.3 : o.dusk, sunX: 760, sunY: 1060 });
  // soft sand ripples and pebbles on the near floor
  { const r = rng(SEED59 + 1); for (let i = 0; i < 90; i++) { const q = r(), y = 1560 + q * q * 600, sz = 2 + q * 9; c.fillStyle = hexA(r() > 0.5 ? '#3a2414' : '#fff4e0', 0.13); c.beginPath(); c.ellipse(-700 + r() * 2500, y, sz * 1.7, sz * 0.5, 0, 0, 6.283); c.fill(); } }
  const it = [], push = (y, fn) => it.push({ y, fn });
  if (o.majlis !== false) {
    push(1500, cc => awning59(cc, AW59[0], AW59[1], AW59[2], AW59[3], T));
    push(1690, cc => { cc.fillStyle = 'rgba(30,16,8,0.16)'; cc.beginPath(); cc.ellipse(210, 1745, 380, 60, 0, 0, 6.283); cc.fill(); rug(cc, 320, 1792, 580, 150, '#7a2420'); cushion(cc, 286, 1746, 0.9, '#3a4a6a'); cushion(cc, 400, 1722, 0.85, '#8a5a2a'); });
    push(1730, cc => { jar(cc, 590, 1738, 1.0, '#a8643a'); datesBasket(cc, 540, 1768, 0.9); });
    const nb = o.nobles || 'sit';
    if (nb !== 'none') NOBX59.forEach(([x, y], i) => { const st = nb === 'stand', yy = st ? y + 4 : y, h = hM59(yy) * (st ? 1 : 1.02), ex = o.nob ? o.nob(i) || {} : {};
      push(yy + 1, cc => fig(cc, NOB59[i], NX59({ x: st ? x - 20 : x, y: yy, h, dir: -1, pose: st ? 'stand' : 'sit', t: T + i * 1.7, light: (o.nobLight === undefined ? 0.92 : o.nobLight), wind: 0.18, ink: 0.62,
        reach: !st && i === 1 ? 0.25 + 0.15 * Math.sin(T * 1.6) : 0 }, ex))); });
  }
  if (o.ium && o.ium.a !== 0) { const u = NX59({ x: 830, y: 1724, dir: -1 }, o.ium), h = u.h || hM59(u.y);
    push(u.y, cc => { cc.save(); if (u.a !== undefined) cc.globalAlpha = u.a; ium59(cc, T, NX59(u, { h }), { tap: u.tap, call: u.call || 0, cane: u.cane }); cc.restore(); }); }
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.glowNob) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 328, 1600, 300, '#ffc890', 0.16 * o.glowNob); c.restore(); }
  if (o.glowIum) { const u = NX59({ x: 830, y: 1724 }, o.ium || {}); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, u.x, u.y - 160, 300, '#fff0c8', 0.2 * o.glowIum); c.restore(); }
  if (o.light) lightFromAbove(c, T, o.light.x, o.light.a, o.light.w || 380);
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 9, bc => { [[cx + 600 / z, cy + 1000 / z], [cx - 640 / z, cy + 1040 / z]].forEach(([bx, by], j) => {
    boulder(bc, bx, by + 40 / z, 380 / z, 150 / z, '#6a5038', 90 + j);
    for (let k = 0; k < 10; k++) { const a = -1.57 + (k - 5) * 0.16, l = (110 + (k * 37) % 120) / z; bc.strokeStyle = '#6a5a32'; bc.lineWidth = 11 / z; bc.lineCap = 'round';
      bc.beginPath(); bc.moveTo(bx + (k - 5) * 18 / z, by); bc.quadraticCurveTo(bx + Math.cos(a) * l * 0.4, by + Math.sin(a) * l * 0.6, bx + Math.cos(a) * l + Math.sin(T * 1.3 + k) * 7 / z, by + Math.sin(a) * l); bc.stroke(); } }); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.vision) visionFx34(c, o.vision);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  if (o.dark) { c.fillStyle = `rgba(6,6,12,${o.dark})`; c.fillRect(0, 0, W, H); }
}

// ---------- the few believers of the early days: a room at night, a lamp, five men seated close together (one recites), the blind man among them
function few59(c, T, o = {}) {
  dkRoom(c, T, { night: 1, lamp: 1, z: o.z || 1.2, cx: o.cx || 640, cy: o.cy || 1330, bar: false, shaft: 0 });
  oilLamp(c, 660, 1664, 1.3, 1, T);
  const M = [[440, 1622, 0, 1, 'sit'], [820, 1606, 1, -1, 'sit'], [540, 1704, 2, 1, 'kneel'], [730, 1712, 3, -1, 'sit']];
  M.sort((a, b) => a[1] - b[1]).forEach(([x, y, p, d, pose], i) => fig(c, BEL59[p], { x, y, h: 330 + (y - 1600) * 1.2, dir: d, pose, t: T + i * 1.3, light: 0.68, wind: 0, ink: 0.65, reach: i === 2 ? 0.3 + 0.1 * Math.sin(T * 1.3) : 0 }));
  ium59(c, T, { x: 905, y: 1690, h: 330 + 90 * 1.2, dir: -1, pose: 'sit', light: 0.78, wind: 0 }, { cane: false });
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 660, 1620, 440, '#ffb060', 0.24); c.restore();
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0); const v = c.createRadialGradient(W / 2, H * 0.6, H * 0.2, W / 2, H * 0.6, H * 0.75); v.addColorStop(0, 'rgba(6,4,4,0)'); v.addColorStop(1, 'rgba(6,4,4,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- the roofs of Medina before dawn (medina52): a family eats on the mat by a lamp; the blind man stands near the back parapet,
// a companion points at the first light (« it is dawn! », Bukhari 617); he calls: the voice spreads over the city, lamps come on.
// o: sky/to/k, night, call 0..1, point 0..1, stop 0..1 (the family stops eating), lamps, z cx cy, dark, blur (handled by the caller)
function adhan59(c, T, o = {}) {
  const call = o.call || 0, stop = o.stop || 0, kk = o.k === undefined ? 0.35 : o.k, nt = o.night === undefined ? 0.95 - 0.45 * kk : o.night, dim = clamp(nt * 0.9);
  medina52(c, T, NX59({ sky: 'night', to: 'dawn', k: kk, night: nt, moon: { x: 250, y: 560, r: 30, ph: 0.75 }, lamps: 0.55 + 0.45 * call, mat: false, z: 1.0, cy: 1450,
    items: push => {
      // the family on the mat (suhoor): bowl, dates, a lamp; they eat (reach) until the call, then stop and listen
      push(1655, cc => { mat52(cc, 330, 1700, 330, 1, dim); });
      push(1706, cc => { bowl(cc, 330, 1716, 1.4); datesBasket(cc, 392, 1720, 0.8); oilLamp(cc, 440, 1712, 1.1, 1, T); });
      [[205, 1712, 0, 1], [455, 1722, 4, -1], [320, 1770, 7, 1]].forEach(([x, y, p, d], i) => push(y, cc => fig(cc, BEL59[p], { x, y, h: hR52(y) * 0.86, dir: d, pose: 'sit', t: T + i * 1.5, light: 0.62 + 0.25 * call, wind: 0.1, ink: 0.65,
        reach: (1 - stop) * (0.3 + 0.25 * Math.max(0, Math.sin(T * 1.7 + i * 2.1))) })));
      // the companion who watches the horizon and tells him (« it is dawn! »)
      const gx = 680, gy = 1648; push(gy, cc => fig(cc, BEL59[1], { x: gx, y: gy, h: hR52(gy) * 0.95, dir: 1, t: T + 4, light: 0.6 + 0.3 * call, wind: 0.2, ink: 0.62, reach: 0.75 * (o.point || 0) * (1 - 0.6 * call) }));
      // the blind man, standing at the parapet, facing the city and the dawn
      const ux = 860, uy = 1640, uh = hR52(uy) * 0.95; push(uy, cc => { ium59(cc, T, { x: ux, y: uy, h: uh, dir: 1, light: 0.62 + 0.35 * call, armUp: 0.55 * ramp(call, 0, 0.3) }, { cane: call < 0.05 });
        if (call > 0) { const [hx, hy] = headOf({ x: ux, y: uy, h: uh }); voiceRings59(cc, hx, hy, T, call, 1300); } });
    } }, o));
  if (call > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(0, 600, 0, 1200); g.addColorStop(0, 'rgba(255,200,150,0)'); g.addColorStop(1, `rgba(255,200,150,${0.1 * call})`); c.fillStyle = g; c.fillRect(0, 600, W, 600); c.restore(); }
}

// ---------- the mosque of Medina: the blind man leads the prayer (Abu Dawud 595, 2931), rows of men standing behind him (facing left)
function mosque59(c, T, o = {}) {
  const FY = 1250, hY = y => 230 + (y - FY) * 0.75;
  mosque52(c, T, NX59({ seated: false, z: 1.0, cy: 1150, items: push => {
    const ix = 250, iy = FY + 190; push(iy, cc => ium59(cc, T, { x: ix, y: iy, h: hY(iy), dir: -1, light: 1, wind: 0, armUp: o.raise || 0 }, { cane: false }));
    [480, 680, 880].forEach((x, j) => [FY + 50, FY + 140, FY + 250].forEach((y, i) => { const p = (i * 3 + j * 2) % BEL59.length;
      push(y, cc => fig(cc, BEL59[p], { x: x + i * 26, y, h: hY(y), dir: -1, t: T + i + j * 2, light: 0.9, wind: 0, ink: 0.62, armUp: o.raise ? o.raise * 0.9 : 0 })); })); } }, o));
}

// ---------- markers
// the verses of 'Abasa (1 -> 11), lit one by one: n = how many are lit (fractional = the last one fades in)
function verses59(c, n, a, y = 1660) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  const N = 11, gap = 66, x0 = W / 2 - (N - 1) * gap / 2;
  c.fillStyle = 'rgba(8,8,16,0.42)'; c.beginPath(); c.roundRect(x0 - 50, y - 46, (N - 1) * gap + 100, 120, 26); c.fill();
  for (let i = 0; i < N; i++) { const k = clamp(n - i), x = x0 + i * gap; c.strokeStyle = 'rgba(251,231,198,0.65)'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 17, 0, 6.283); c.stroke();
    if (k > 0) { c.fillStyle = hexA('#f6c453', k); c.beginPath(); c.arc(x, y, 14 * k, 0, 6.283); c.fill(); }
    textGlow(c, String(i + 1), x, y + 9, '700 22px Lora', k > 0.5 ? '#1a1008' : '#fbe7c6', 0.9, k > 0.5 ? '#f6c453' : '#000', 4); }
  textGlow(c, 'SOURATE \'ABASA · VERSETS 1 À 11', W / 2, y + 56, '600 26px Lora', '#fbe7c6', 0.9, '#000', 10);
  c.restore(); }
// the two answers of the question: two labels over the two groups
function guess59(c, ks, a, y = 640) { if (a <= 0) return; const L = ['LES CHEFS ?', 'L\'AVEUGLE ?'], X = [275, 805];
  L.forEach((s, i) => { const k = clamp(ks[i]); if (k <= 0) return; textGlow(c, s, X[i], y, '700 62px Lora', i ? '#f6c453' : '#fff6e0', a * k, '#000', 22); }); }

// ---------- the hero frame (first and last image): golden hour, the nobles seated under the awning turned away (left), the blind man standing
// at the edge of the carpet, his hand held out, a soft light from above on him
function hero59(c, T, o = {}) {
  majlis59(c, T, NX59({ z: 1.15, cx: 545, cy: 1430, ium: { x: 820, y: 1726, reach: 0.55, call: o.call || 0 }, light: { x: 820, a: 0.1 + 0.2 * (o.lit || 0), w: 300 }, glowIum: 0.6 + 0.6 * (o.lit || 0) }, o)); }
function hookTexts59(c, a, k2 = 1) { if (a <= 0) return; quote59(c, 'UN AVEUGLE A DEMANDÉ :', '« GUIDE-MOI »…', a, 260, 70, 92, k2); seriesTag59(c, a); }
