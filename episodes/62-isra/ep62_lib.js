
// =====================================================================================================================
// ---------- episode 62: the Night Journey, al-Isra wal-Mi'raj (Al-Isra 1, An-Najm 13-18) · « Histoires du Coran »
// « Glory be to Him who took His servant by night from al-Masjid al-Haram to al-Masjid al-Aqsa, whose surroundings We have blessed, to show
// him some of Our signs » (Al-Isra 1); « And he certainly saw him in another descent, at the Lote Tree of the Utmost Boundary, near it is the
// Garden of Refuge, when there covered the Lote Tree that which covered it. The sight did not swerve, nor did it transgress. He certainly saw
// some of the greatest signs of his Lord » (An-Najm 13-18). Bukhari 3887 / 3207 / 349 (al-Hatim or al-Hijr; al-Buraq, white, « its stride
// reached as far as its sight »; the heavens: Adam, Yahya and 'Issa, Yusuf, Idris, Harun, Musa, Ibrahim leaning against al-Bayt al-Ma'mur;
// the Lote Tree; fifty prayers, Musa: « go back to your Lord and ask Him to lighten it »; « I feel shy before my Lord »; « they are five and
// they are fifty »), Bukhari 3886 / Muslim 170 (Quraysh deny; Allah showed him Jerusalem and he described it while looking at it),
// Muslim 172 (the prophets gathered: he led them in prayer), Muslim 173 (Ibn Mas'ud: golden moths covered the Lote Tree),
// al-Hakim 4407 (Abu Bakr: « if he said it, then he has spoken the truth », hence as-Siddiq). The year of sorrow = historians.
// The Prophet ﷺ is NEVER represented — no silhouette, no light: the camera travels with him (point of view), the place in front of the rows
// in Jerusalem stays empty. Al-Buraq is not drawn (point of view; only the light of each stride on the horizon). Jibril and the angels are
// never drawn (light only). Allah is never depicted: light, calligraphy. The prophets met (Adam, 'Issa, Yahya, Yusuf, Idris, Harun, Musa,
// Ibrahim) = white silhouettes with the veil of light. Abu Bakr is not drawn (calligraphy card). Quraysh men are faceless.
// Central set revisited: the Kaaba at night (mecca62: the departure from al-Hijr, the return before dawn, the morning of the mockery, the
// last frame); recurring motif: the golden trail of the journey (trail62) and the seven heavens (rings62 / heavens62);
// markers that move on: the map Mecca → Jerusalem (map62), the levels 1 → 7 (levels62), the prayers 50 → 5 (prayers62).
const SEED62 = 6200;
const NX62 = (...a) => Object.assign({}, ...a);
function seriesTag62(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 62', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText62(c, a) { ctaText29(c, a); }
const fade62 = fade59, quote62 = quote59, shade62 = shade59;

// ---------- the prophets met in the heavens (white silhouettes, veil of light)
const PROPH62 = { adam: NX62(ADAM, { veilGlow: 0.35 }), isa: NX62(ISA, { veilGlow: 0.35 }), yahya: NX62(YAHA, { veilGlow: 0.35 }), yusuf: NX62(YUSA, { veilGlow: 0.35 }),
  idris: NX62(IDR, { veilGlow: 0.35 }), harun: NX62(HAR, { veilGlow: 0.35 }), musa: NX62(MOU, { veilGlow: 0.35 }), ibrahim: NX62(IBR, { veilGlow: 0.35 }) };
const LEVELS62 = [null, ['adam'], ['isa', 'yahya'], ['yusuf'], ['idris'], ['harun'], ['musa'], ['ibrahim']];
const NAMES62 = [null, 'ADAM', 'ISSA ET YAHYA', 'YOUSSOUF', 'IDRIS', 'HARUN', 'MOUSSA', 'IBRAHIM'];
const QUR62 = [NX62(FOLK[0], { covered: false }), NX62(FOLK[2], { covered: false }), NX62(FOLK[4], { covered: false }), NX62(FOLK[6], { covered: false }), NX62(FOLK[1], { covered: false })];

// ---------- the golden trail of the journey: a smooth curve through pts (world coords), drawn up to k (0..1), soft halo + bright core,
// sparks that run along it. (Only the trail: nobody is drawn on it.)
function trailPts62(pts, n = 120) { const out = [];
  for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const m = Math.ceil(n / (pts.length - 1));
    for (let j = 0; j < m; j++) { const t = j / m, t2 = t * t, t3 = t2 * t;
      out.push([0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]); } }
  out.push(pts[pts.length - 1]); return out; }
function trail62(c, T, pts, k, a = 1, w = 1) { if (a <= 0 || k <= 0) return; const P = trailPts62(pts), N = Math.max(2, Math.round(clamp(k) * (P.length - 1)) + 1);
  c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round';
  const path = () => { c.beginPath(); for (let i = 0; i < N; i++) i ? c.lineTo(P[i][0], P[i][1]) : c.moveTo(P[i][0], P[i][1]); };
  [[46 * w, 'rgba(255,196,96,', 0.07], [20 * w, 'rgba(255,214,140,', 0.16], [7 * w, 'rgba(255,236,190,', 0.5], [2.6 * w, 'rgba(255,252,238,', 0.9]].forEach(([lw, col, al]) => { c.lineWidth = lw; c.strokeStyle = col + (al * a) + ')'; path(); c.stroke(); });
  for (let i = 0; i < 14; i++) { const q = ((((T * 0.16 + i / 14) % 1) + 1) % 1) * (N - 1) / (P.length - 1), j = Math.floor(q * (P.length - 1)); if (j < 0 || j >= N - 1) continue;
    const p = P[j]; star4(c, p[0], p[1], (6 + (i % 3) * 4) * w, '#fff4d0', a * 0.7 * Math.abs(Math.sin(Math.PI * ((T * 0.9 + i * 0.37) % 1)))); }
  const e = P[N - 1]; glow(c, e[0], e[1], 60 * w, '#ffe2a0', 0.5 * a * (k < 1 ? 1 : 0.4));
  c.restore(); }

// ---------- the seven heavens seen from the earth: seven faint luminous ellipses stacked in the sky (lit = 0..7 brighter ones)
function rings62(c, T, x, y, s, a = 1, lit = 0) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const R = (260 + i * 85) * s, on = clamp(lit - i), al = a * (0.16 + 0.26 * on + 0.04 * Math.sin(T * 1.3 + i));
    const g = c.createLinearGradient(0, y - R * 0.8, 0, y); g.addColorStop(0, `rgba(255,230,170,${al})`); g.addColorStop(1, 'rgba(255,230,170,0)');
    c.strokeStyle = g; c.lineWidth = (2.5 + 2 * on) * s; c.beginPath(); c.ellipse(x, y, R, R * 0.8, 0, Math.PI, Math.PI * 2); c.stroke(); }
  glow(c, x, y - 770 * s * 0.8, 150 * s, '#fff2d0', a * 0.35); c.restore(); }
const ringTop62 = (y, s) => y - 770 * s * 0.8;

// ---------- the Kaaba at night (central set): meccaSet seen from the valley + al-Hijr (the low curved wall), the light that comes down
// (Jibril: light only), the golden trail and the seven heavens in the sky. o: z cx cy; night 1 (0 = morning); dawn 0..1; hijr (bool);
// descend 0..1; trail k; heavens a; lit (heavens lit); crowd (tawaf); people(c) (foreground figures); dark; fg
const KAABA62 = [KX25 - 30, KY25];
const TRAIL62 = [[KX25 - 30, KY25 - 200], [640, 1040], [780, 820], [700, 560], [560, 380], [540, 250]];
function mecca62(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1250 : o.cy, nt = o.night === undefined ? 1 : o.night, dn = o.dawn || 0;
  cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  meccaSet(c, T, { night: nt, noIdols: true, market: false, crowd: o.crowd === undefined ? nt < 0.5 : o.crowd, fg: o.fg, dusk: o.dusk === undefined ? 0.15 : o.dusk, sunX: 300, sunY: 1000,
    moonX: 840, moonY: 520, dark: o.dark || 0,
    skyFn: (dn > 0 || o.heavens) ? (cc => { if (dn > 0 || nt > 0.5) sky40(cc, 'night', dn > 0 ? 'dawn' : null, dn); else sky25(cc, 'gold', 'dusk', o.dusk === undefined ? 0.15 : o.dusk);
      if (o.heavens) { cc.save(); cc.setTransform(1, 0, 0, 1, 0, 0); rings62(cc, T, 540, 880, o.ringS || 0.9, o.heavens * (1 - dn * 0.6), o.lit || 0); cc.restore(); } }) : null,
    people: cc => {
      if (o.hijr) { const [kx, ky] = KAABA62, hx = kx - 112 * 0.82 - 4; // al-Hijr: low curved wall on the north side (left of the House)
        cc.save(); const col = mix('#b8a080', '#3a3646', nt * 0.85);
        cc.fillStyle = hexA('#000000', 0.25); cc.beginPath(); cc.ellipse(hx - 60, ky - 6, 108, 26, 0, 0, 6.283); cc.fill();
        cc.lineWidth = 16; cc.strokeStyle = mix(col, '#000000', 0.25); cc.beginPath(); cc.ellipse(hx - 60, ky - 12, 104, 24, 0, Math.PI * 0.05, Math.PI * 1.02); cc.stroke();
        cc.lineWidth = 6; cc.strokeStyle = mix(col, '#ffffff', 0.15); cc.beginPath(); cc.ellipse(hx - 60, ky - 20, 104, 24, 0, Math.PI * 0.05, Math.PI * 1.02); cc.stroke(); cc.restore(); }
      if (o.descend) { cc.save(); lightFromAbove(cc, T, KAABA62[0] - 90, 0.32 * o.descend, 200); cc.globalCompositeOperation = 'lighter'; glow(cc, KAABA62[0] - 90, KAABA62[1] - 60, 220, '#fff4dc', 0.3 * o.descend); cc.restore();
        sparkle(cc, T, KAABA62[0] - 90, KAABA62[1] - 520, 16, 160, SEED62 + 1, o.descend); }
      if (o.people) o.people(cc); } });
  c.setTransform(1, 0, 0, 1, 0, 0);
  { const kx = (KAABA62[0] + 20 - cx) * z + 540, ky = (KAABA62[1] - 196 - cy) * z + 960, rs = o.ringS || 0.9, top = ringTop62(880, rs) + 20;
    if (o.trail) trail62(c, T, [[kx, ky], [kx + 70, ky - 80], [kx + 140, ky - 200], [kx + 130, lerp(ky, top, 0.6)], [lerp(kx + 60, 540, 0.5), lerp(ky, top, 0.82)], [540, top]], o.trail, 1 - dn * 0.5, Math.min(1.3, z)); }
  const v = c.createRadialGradient(W / 2, H * 0.5, H * 0.3, W / 2, H * 0.5, H * 0.8); v.addColorStop(0, 'rgba(4,4,12,0)'); v.addColorStop(1, `rgba(4,4,12,${0.3 + 0.2 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the journey by night, from the rider's point of view (al-Buraq is never drawn): stars, the moon, the desert rushing toward
// us (perspective), speed streaks, and each stride = a flash of light that lands on the horizon (« as far as its sight »).
// o: speed (world units/s), stride (period, s), arrive 0..1 (Jerusalem rises on the horizon), dawn, z
const HZ62 = 1060;
const JOBJ62 = (() => { const r = rng(SEED62 + 10), L = []; for (let i = 0; i < 46; i++) { const sd = r() > 0.5 ? 1 : -1; L.push({ X: sd * (500 + r() * 4200), Z0: r() * 26000, k: r() > 0.55 ? 'acacia' : 'rock', s: 0.8 + r() * 0.8, seed: i }); } return L; })();
function journey62(c, T, o = {}) {
  const V = o.speed === undefined ? 3600 : o.speed, P = o.stride || 1.15, dn = o.dawn || 0, F = 900, Hc = 620, L = 26000;
  const ph = (((T % P) + P) % P) / P, surge = Math.exp(-ph * 5) * (1 - Math.exp(-ph * 60)), z = (o.z || 1) * (1 + 0.035 * surge);
  sky40(c, 'night', dn > 0 ? 'dawn' : null, dn);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); stars(c, T, 260, SEED62 + 11, [-200, -200, W + 400, HZ62 - 40], 1 - dn * 0.7);
  milkyWay(c, T, 0.25 * (1 - dn)); c.globalCompositeOperation = 'lighter'; glow(c, 880, 700, 300, '#c8d8ff', 0.18); c.restore(); moon(c, 880, 700, 30, 0.95, 0.72);
  c.save(); c.translate(540, HZ62); c.scale(z, z); c.translate(-540, -HZ62);
  // far ranges (fixed: infinitely far) and the city of the arrival
  ridgeW(c, HZ62 - 20, 70, 0.0022, SEED62 + 12, mix('#141a34', '#3a3456', dn)); hazeW(c, HZ62 - 10, 120, mix('#283258', '#a88a9a', dn), 0.5);
  if (o.arrive) { const k = ease(clamp(o.arrive)); c.save(); c.globalAlpha = k; city(c, 380, 700, HZ62 + 2, 26 + 30 * k, 0.16 + 0.12 * k, mix('#4a4a66', '#8a7a8a', dn), SEED62 + 13, { walls: true });
    c.globalCompositeOperation = 'lighter'; const r = rng(SEED62 + 14); for (let i = 0; i < 16; i++) { c.fillStyle = `rgba(255,200,120,${0.6 * k})`; c.fillRect(400 + r() * 280, HZ62 - 6 - r() * 40 * k, 3, 3); } c.restore(); }
  // the ground
  { const g = c.createLinearGradient(0, HZ62, 0, H + 300); g.addColorStop(0, mix('#2a2a44', '#6a5a6a', dn)); g.addColorStop(0.2, mix('#3a3448', '#6a5a5a', dn)); g.addColorStop(1, mix('#1a1620', '#3a2e2a', dn));
    c.fillStyle = g; c.fillRect(-1600, HZ62, W + 3200, H + 1200);
    c.lineCap = 'round';
    for (let i = 0; i < 40; i++) { const Z = ((i * 650 - T * V) % L + L) % L + 300, y = HZ62 + Hc * F / Z, a = clamp((Z - 900) / 1800) * clamp(1 - Z / 22000) * 0.5;
      if (a <= 0.01) continue; const w = 2600 * F / Z;
      c.strokeStyle = `rgba(190,180,220,${a * 0.5})`; c.lineWidth = Math.max(1, 5 * F / Z); c.beginPath();
      for (let s = -1; s <= 1.001; s += 0.1) { const x = 540 + s * w, yy = y + Math.sin(s * 4 + i) * 10 * F / Z; s === -1 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); } }
  // acacias and rocks coming toward us
  JOBJ62.map(b => ({ b, Z: ((b.Z0 - T * V) % L + L) % L + 260 })).sort((p, q) => q.Z - p.Z).forEach(({ b, Z }) => {
    const sc = F / Z, x = 540 + b.X * sc, y = HZ62 + Hc * sc, a = clamp((L - Z) / 3000) * clamp((Z - 1300) / 900); if (a <= 0 || x < -600 || x > W + 600) return;
    c.save(); c.globalAlpha = a; const col = mix('#2a3040', '#3a3238', dn);
    if (b.k === 'acacia') acacia(c, x, y, 2.4 * b.s * sc, col, T); else boulder(c, x, y, 420 * b.s * sc, 230 * b.s * sc, mix('#2a2838', '#5a4a48', dn), b.seed);
    c.restore(); });
  // the stride: a flash of light lands on the horizon, a ring runs toward us on the ground
  c.save(); c.globalCompositeOperation = 'lighter';
  glow(c, 540, HZ62, 260, '#ffe8b8', 0.5 * Math.exp(-ph * 4));
  star4(c, 540, HZ62 - 4, 40 * Math.exp(-ph * 3), '#fff6e0', Math.exp(-ph * 3));
  { const Z = 26000 * Math.pow(1 - ph, 2) + 400, y = HZ62 + Hc * F / Z, w = 1900 * F / Z; c.strokeStyle = `rgba(255,226,160,${0.4 * (1 - ph)})`; c.lineWidth = Math.max(1.5, 10 * F / Z);
    c.beginPath(); c.ellipse(540, y, w, w * 0.08, 0, 0, 6.283); c.stroke(); }
  c.restore();
  c.restore();
  // speed streaks from the vanishing point
  c.save(); c.globalCompositeOperation = 'lighter'; const r = rng(SEED62 + 15);
  for (let i = 0; i < 26; i++) { const an = r() * 6.283, q = ((((T * (1.6 + r()) + r()) % 1) + 1) % 1), d0 = 200 + q * 1400, l = 80 + q * 260, sx = Math.cos(an), sy = Math.sin(an) * 0.8;
    if (Math.abs(sy) < 0.15 && r() > 0.3) continue;
    c.strokeStyle = `rgba(230,232,255,${0.18 * Math.sin(q * Math.PI) * (0.5 + surge)})`; c.lineWidth = 1.5 + q * 2; c.beginPath(); c.moveTo(540 + sx * d0, HZ62 + sy * d0); c.lineTo(540 + sx * (d0 + l), HZ62 + sy * (d0 + l)); c.stroke(); }
  c.restore();
  const v = c.createRadialGradient(W / 2, HZ62, H * 0.25, W / 2, HZ62, H * 0.85); v.addColorStop(0, 'rgba(4,4,14,0)'); v.addColorStop(1, 'rgba(4,4,14,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the desert by night, wide: dunes in moonlight, far ranges, the golden trail that streaks across the sky toward the north (k)
function desert62(c, T, o = {}) { const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1250 : o.cy;
  sky40(c, 'night'); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); stars(c, T, 300, SEED62 + 80, [-100, -100, W + 200, 1150], 1); milkyWay(c, T, 0.35); c.restore();
  cam(c, z, cx, cy);
  depth40(c, 0.05, cx, cy, () => { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 860, 640, 280, '#c8d8ff', 0.2); c.restore(); moon(c, 860, 640, 30, 0.95, 0.72); });
  depth40(c, 0.12, cx, cy, () => { ridgeW(c, 1080, 110, 0.0024, SEED62 + 81, '#1a2040'); hazeW(c, 1100, 160, '#2a3258', 0.5); });
  depth40(c, 0.3, cx, cy, () => { ridgeW(c, 1180, 70, 0.004, SEED62 + 82, '#2a2a44'); hazeW(c, 1200, 100, '#3a3a5a', 0.35); });
  [[1240, 140, '#4a4258', '#2a2436'], [1380, 120, '#5a4e62', '#2e2638'], [1560, 160, '#62566a', '#2a2234']].forEach(([y, h, c1, c2], k) => { dune(c, -900 + k * 200, 2000 - k * 150, y, h, c1, c2); });
  { const g = c.createLinearGradient(0, 1500, 0, H + 400); g.addColorStop(0, '#4a4054'); g.addColorStop(1, '#1a1622'); c.fillStyle = g; c.fillRect(-1500, 1540, W + 3000, H + 600); }
  const r = rng(SEED62 + 83); for (let i = 0; i < 8; i++) { const x = -300 + r() * 1700, y = 1230 + r() * 120; acacia(c, x, y, 0.35 + r() * 0.2, '#1e2232', T); }
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.trail) trail62(c, T, [[1180, 1080], [900, 820], [600, 640], [300, 560], [-120, 520]], o.trail, 1, 1.1);
  const v = c.createRadialGradient(W / 2, H * 0.5, H * 0.3, W / 2, H * 0.5, H * 0.8); v.addColorStop(0, 'rgba(4,4,12,0)'); v.addColorStop(1, 'rgba(4,4,12,0.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- Jerusalem by night: the sacred enclosure (the esplanade, ancient walls of large blocks, olive trees and cypresses), the Mount of
// Olives behind; the prophets gathered in rows (white silhouettes, veil of light) facing left; the place in front of them = empty light.
// o: z cx cy; rows (bool); pose 'stand' | 'prostrate', bow 0..1 (crossfade stand -> prostrate); lit (the place in front); arrive (light comes down)
const FY62 = 1300;
const hA62 = y => Math.max(30, (y - 1240) * 1.05);
const ROWS62 = (() => { const keys = ['adam', 'isa', 'yahya', 'yusuf', 'idris', 'harun', 'musa', 'ibrahim'], L = []; let k = 0;
  [[1400, 8], [1480, 7], [1580, 6], [1700, 5]].forEach(([y, n], j) => { for (let i = 0; i < n; i++) L.push({ x: 330 + i * (hA62(y) * 0.62) + j * 34, y, f: PROPH62[keys[(k++) % keys.length]], i, j }); });
  return L; })();
function aqsa62(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1250 : o.cy, dn = o.dawn || 0;
  sky40(c, 'night', dn > 0 ? 'dawn' : null, dn);
  cam(c, z, cx, cy);
  depth40(c, 0.03, cx, cy, () => { stars(c, T, 220, SEED62 + 20, [-900, -700, W + 1800, 1000], 1 - dn); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 260, 480, 300, '#c8d8ff', 0.2); c.restore(); moon(c, 260, 480, 32, 0.95, 0.72); });
  // the Mount of Olives (east), olive trees on its flank, haze
  depth40(c, 0.12, cx, cy, () => { ridgeW(c, 1010, 120, 0.0016, SEED62 + 21, '#1a2038'); const r = rng(SEED62 + 22);
    for (let i = 0; i < 40; i++) { const x = -800 + r() * 2700; oliveTree(c, x, ridgeY(x, 1010, 120, 0.0016, SEED62 + 21) + 30 + r() * 60, 0.12 + r() * 0.05, '#1c2a2a', '#101a1a', 0); }
    hazeW(c, 1120, 200, '#2a3256', 0.45); });
  // the far wall of the enclosure (large ancient blocks) with a double gate
  depth40(c, 0.5, cx, cy, () => { const wy0 = 1080, col = '#5a566a'; ashlar(c, -1400, wy0, 2600, FY62 + 4, col, SEED62 + 23);
    c.fillStyle = mix(col, '#ffffff', 0.08); c.fillRect(-1400, wy0 - 14, 4000, 16);
    [[880, 0], [1040, 1]].forEach(([gx]) => { c.fillStyle = '#14121c'; c.beginPath(); archPath(c, gx, FY62 + 4, 120, 190); c.fill(); c.fillStyle = 'rgba(255,190,120,0.18)'; c.beginPath(); archPath(c, gx, FY62 + 4, 90, 160); c.fill(); });
    cedar(c, -200, 1090, 0.5, '#141e1e', T, SEED62 + 24); cedar(c, 1500, 1090, 0.55, '#141e1e', T, SEED62 + 25);
    const r = rng(SEED62 + 26); c.save(); c.globalCompositeOperation = 'lighter'; [[200, 1150], [560, 1150], [1300, 1150]].forEach(([x, y]) => { glow(c, x, y, 90, '#ffb060', 0.22); c.fillStyle = '#ffd890'; c.fillRect(x - 3, y - 4, 6, 8); }); c.restore(); });
  // the esplanade (flagstones in moonlight)
  flagFloor(c, FY62, 540, mix('#6a6478', '#a89480', dn * 0.5), { sheen: 0.05 });
  const it = [], push = (y, fn) => it.push({ y, fn });
  [[-260, 1360, 0.75, 0], [1340, 1330, 0.7, 1]].forEach(([x, y, s, j]) => push(y, cc => olive57(cc, x, y, s * hA62(y) / 300, T, 0.7, SEED62 + 30 + j)));
  // the place in front of the rows: empty, light (the Prophet ﷺ is never shown)
  const lit = o.lit === undefined ? 1 : o.lit;
  if (o.rows !== false) { const b = clamp(o.bow || 0);
    ROWS62.forEach(p => push(p.y, cc => { const f = { x: p.x, y: p.y, h: hA62(p.y), dir: -1, t: T + p.i + p.j * 2, light: 1.05, wind: 0.15, ink: 0.55 };
      if (b <= 0) fig(cc, p.f, NX62(f, { armUp: o.takbir ? 0.55 * o.takbir : 0 })); else if (b >= 1) fig(cc, p.f, NX62(f, { pose: 'prostrate' }));
      else { fig(cc, p.f, NX62(f, { alpha: 1 - b })); fig(cc, p.f, NX62(f, { pose: 'prostrate', alpha: b })); } })); }
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (lit > 0) { const sx = (170 - cx) * z + 540, sy = (1440 - cy) * z + 960; lightFromAbove(c, T, sx, 0.2 * lit, 240); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, sx, sy, 260 * z, '#fff2d6', 0.16 * lit); c.restore(); }
  if (o.arrive) { lightFromAbove(c, T, 540, 0.25 * o.arrive, 500); }
  c.fillStyle = `rgba(14,20,56,${0.18 * (1 - dn)})`; c.fillRect(0, 0, W, H);
  const v = c.createRadialGradient(W / 2, H * 0.5, H * 0.3, W / 2, H * 0.5, H * 0.8); v.addColorStop(0, 'rgba(4,4,12,0)'); v.addColorStop(1, 'rgba(4,4,12,0.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the seven heavens: seven gates of light stacked one above the other, a platform of luminous cloud under each, the prophet(s)
// of that heaven standing beside the gate and greeting (we are the traveller: point of view). lvl = continuous 0..7 (camera level).
// o: lvl, z, greet (0..1 at the current level), bayt (al-Bayt al-Ma'mur at the 7th, Ibrahim leaning against it), beam {k, trips} (gift scene)
const GAP62 = 1500, PLAT62 = 1240, GH62 = 600;
const gateY62 = i => PLAT62 - i * GAP62;
function heavens62(c, T, o = {}) {
  const lvl = o.lvl || 0, z = o.z || 1, top = clamp(lvl / 7);
  // the sky: deep indigo -> violet -> gold as we rise
  { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mix('#05061a', '#2a1a40', top)); g.addColorStop(0.5, mix('#10163a', '#5a3a62', top)); g.addColorStop(1, mix('#1c2450', '#a07a6a', top)); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  c.save(); stars(c, T, 300, SEED62 + 40, [-100, -((lvl * 300) % 1920) - 1920, W + 200, 3840 + 1920], 0.9); c.restore();
  c.save(); c.translate(0, (lvl * 300) % 1920); stars(c, T, 120, SEED62 + 41, [-100, -1920, W + 200, 3840], 0.6); c.restore();
  // nebulae drifting down past us
  c.save(); c.globalCompositeOperation = 'lighter'; const r = rng(SEED62 + 42);
  for (let i = 0; i < 9; i++) { const yy = ((r() * 2600 + lvl * 700) % 2600) - 340, xx = r() * W, rr = 260 + r() * 300; glow(c, xx, yy, rr, i % 3 ? '#8a6ac8' : '#d8a870', 0.08 + 0.04 * top); }
  c.restore();
  cam(c, z, 540, gateY62(lvl) - 300);
  for (let i = 1; i <= 7; i++) { const gy = gateY62(i); if (Math.abs(i - lvl) > 1.3) continue;
    const near = clamp(1 - Math.abs(i - lvl));
    // the cloud platform
    c.save(); c.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 7; k++) { const kx = 540 + (k - 3) * 150 + Math.sin(T * 0.4 + k + i) * 14; glow(c, kx, gy + 30, 220, '#e8dcff', 0.12); }
    c.restore();
    const pg = c.createLinearGradient(0, gy - 40, 0, gy + 160); pg.addColorStop(0, 'rgba(236,226,250,0.9)'); pg.addColorStop(0.6, 'rgba(200,184,236,0.55)'); pg.addColorStop(1, 'rgba(160,140,210,0)'); c.fillStyle = pg;
    c.beginPath(); c.ellipse(540, gy + 40, 820, 100, 0, 0, 6.283); c.fill();
    { const r2 = rng(SEED62 + 70 + i); for (let k = 0; k < 26; k++) { const an = r2() * Math.PI, px = 540 + Math.cos(an) * 800 * (0.7 + 0.3 * r2()), py = gy + 40 + Math.sin(an) * 96 + Math.sin(T * 0.5 + k) * 4, pr = 50 + r2() * 70;
      const cg = c.createRadialGradient(px, py - pr * 0.3, pr * 0.1, px, py, pr); cg.addColorStop(0, 'rgba(250,244,255,0.75)'); cg.addColorStop(0.7, 'rgba(214,200,240,0.45)'); cg.addColorStop(1, 'rgba(190,170,230,0)');
      c.fillStyle = cg; c.beginPath(); c.ellipse(px, py, pr * 1.4, pr * 0.7, 0, 0, 6.283); c.fill(); } }
    // the gate of light (pointed arch, two pillars, gold outline, a numeral medallion)
    { const gx = 480, gw = 300, gh = GH62; c.save(); c.globalCompositeOperation = 'lighter';
      c.restore(); c.save(); c.beginPath(); archPath(c, gx, gy, gw, gh); c.clip();
      const ig = c.createLinearGradient(0, gy - gh, 0, gy); ig.addColorStop(0, '#9a7aa8'); ig.addColorStop(0.55, '#d8bcb0'); ig.addColorStop(1, '#ead6c0'); c.fillStyle = ig; c.fillRect(gx - gw, gy - gh - 20, gw * 2, gh + 40);
      c.globalCompositeOperation = 'lighter'; glow(c, gx, gy - gh * 0.35, gw * 0.8, '#ffe8c0', 0.08 + 0.08 * near);
      for (let k = -3; k <= 3; k++) { const rg = c.createLinearGradient(0, gy - gh, 0, gy); rg.addColorStop(0, 'rgba(255,250,235,0.08)'); rg.addColorStop(1, 'rgba(255,250,235,0)'); c.fillStyle = rg;
        c.beginPath(); c.moveTo(gx + k * 18, gy - gh); c.lineTo(gx + k * 60 - 14, gy); c.lineTo(gx + k * 60 + 14, gy); c.closePath(); c.fill(); }
      sparkle(c, T + i, gx, gy - gh * 0.5, 10, gw * 0.45, SEED62 + 60 + i, 0.6); c.restore();
      c.strokeStyle = '#f6c453'; c.lineWidth = 10; c.beginPath(); archPath(c, gx, gy, gw + 26, gh + 22); c.stroke();
      c.strokeStyle = 'rgba(255,240,200,0.6)'; c.lineWidth = 3; c.beginPath(); archPath(c, gx, gy, gw + 56, gh + 50); c.stroke();
      [-1, 1].forEach(sd => { const px = gx + sd * (gw / 2 + 40); const g2 = c.createLinearGradient(px - 20, 0, px + 20, 0); g2.addColorStop(0, '#c8a060'); g2.addColorStop(0.5, '#fff0c8'); g2.addColorStop(1, '#a8803a');
        c.fillStyle = g2; c.fillRect(px - 18, gy - gh * 0.62, 36, gh * 0.62); c.fillStyle = '#f6c453'; c.fillRect(px - 26, gy - gh * 0.62 - 16, 52, 16); c.fillRect(px - 26, gy - 10, 52, 12); });
      c.fillStyle = 'rgba(20,14,40,0.75)'; c.beginPath(); c.arc(gx, gy - gh - 62, 40, 0, 6.283); c.fill(); c.strokeStyle = '#f6c453'; c.lineWidth = 4; c.stroke();
      textGlow(c, String(i), gx, gy - gh - 60, '700 46px Lora', '#f6c453', 1, '#ffb300', 12); }
    // al-Bayt al-Ma'mur (7th heaven): a house made of light behind Ibrahim
    if (i === 7 && o.bayt) { c.save(); c.globalCompositeOperation = 'lighter'; const bx = 850, by = gy;
      glow(c, bx + 40, by - 200, 340, '#ffe2a0', 0.28);
      const fg2 = c.createLinearGradient(0, by - 360, 0, by); fg2.addColorStop(0, 'rgba(255,236,200,0.05)'); fg2.addColorStop(1, 'rgba(255,236,200,0.22)'); c.fillStyle = fg2; c.fillRect(bx - 120, by - 340, 280, 340);
      c.fillStyle = 'rgba(255,230,190,0.08)'; c.beginPath(); c.moveTo(bx + 160, by); c.lineTo(bx + 160, by - 340); c.lineTo(bx + 230, by - 370); c.lineTo(bx + 230, by - 26); c.closePath(); c.fill();
      c.fillStyle = 'rgba(246,196,83,0.3)'; c.fillRect(bx - 120, by - 262, 280, 16); c.restore(); }
    // the prophet(s) of this heaven, beside the gate, greeting toward us
    const who = LEVELS62[i], gr = (o.greet === undefined ? 1 : o.greet) * near;
    who.forEach((k, j) => { const x = who.length > 1 ? 790 + j * 170 : 820, y = gy + 10 + j * 14, h = 400 - j * 10;
      const f = { x, y, h, dir: -1, t: T + i * 3 + j, light: 1.1, wind: 0.25, ink: 0.5, reach: 0.5 * gr * (0.85 + 0.15 * Math.sin(T * 1.5 + j)) };
      fig(c, PROPH62[k], f); });
    // the beam of light up from the 6th gate (Musa) toward the light above: chevrons going up and down (the back-and-forth trips)
    if (o.beam && i === 6) { const bm = o.beam, k = clamp(bm.k || 0), bx = 480; c.save(); c.globalCompositeOperation = 'lighter';
      const g = c.createLinearGradient(0, gy - 4000, 0, gy - GH62); g.addColorStop(0, `rgba(255,250,235,${0.55 * k})`); g.addColorStop(1, `rgba(255,236,190,${0.2 * k})`); c.fillStyle = g; c.fillRect(bx - 80, gy - 4000, 160, 4000 - GH62); glow(c, bx, gy - GH62 - 200, 260, '#fff2d0', 0.3 * k);
      const trips = bm.trips || 0, ph = trips % 1, up = Math.floor(trips) % 2 === 0;
      if (trips > 0 && trips < (bm.max || 99)) for (let q = 0; q < 5; q++) { const yy = gy - GH62 - 120 - ((up ? ph : 1 - ph) * 1200 + q * 260) % 1300, sz = 34; c.strokeStyle = `rgba(255,246,220,${0.8 * k})`; c.lineWidth = 7; c.beginPath();
        if (up) { c.moveTo(bx - sz, yy + sz * 0.6); c.lineTo(bx, yy - sz * 0.4); c.lineTo(bx + sz, yy + sz * 0.6); } else { c.moveTo(bx - sz, yy - sz * 0.6); c.lineTo(bx, yy + sz * 0.4); c.lineTo(bx + sz, yy - sz * 0.6); } c.stroke(); }
      c.restore(); }
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
  // light above (no form)
  c.save(); c.globalCompositeOperation = 'lighter'; const lg = c.createLinearGradient(0, 0, 0, 700); lg.addColorStop(0, `rgba(255,236,200,${0.12 + 0.22 * top})`); lg.addColorStop(1, 'rgba(255,236,200,0)'); c.fillStyle = lg; c.fillRect(0, 0, W, 700); c.restore();
  const v = c.createRadialGradient(W / 2, H * 0.5, H * 0.3, W / 2, H * 0.5, H * 0.8); v.addColorStop(0, 'rgba(4,4,12,0)'); v.addColorStop(1, 'rgba(4,4,12,0.45)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the Lote Tree of the Utmost Boundary (as-Sidrat al-Muntaha): an immense lote tree made of light, its crown of small leaves and
// golden fruits; cover 0..1 = « when there covered the Lote Tree that which covered it »: veils of colour sweep over it and golden moths
// (Muslim 173, Ibn Mas'ud) swarm around it. No form of Allah: the light above has no shape. o: z cx cy, cover, glowK
const SIDRA62 = (() => { const r = rng(SEED62 + 50), L = []; for (let i = 0; i < 900; i++) { const an = r() * 6.283, rr = Math.sqrt(r()); const x = 540 + Math.cos(an) * rr * 720, y = 640 + Math.sin(an) * rr * 360 - (1 - rr) * 60;
  L.push([x, y, r() * 6.283, 0.7 + r() * 0.6, r()]); } return L.sort((a, b) => a[1] - b[1]); })();
const MOTHS62 = (() => { const r = rng(SEED62 + 51), L = []; for (let i = 0; i < 90; i++) L.push([r() * 6.283, 0.35 + r() * 0.75, 0.2 + r() * 0.5, r() * 6.283, 0.6 + r() * 0.6]); return L; })();
function moth62(c, x, y, s, ph, a) { const f = 0.35 + 0.65 * Math.abs(Math.sin(ph)); c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha *= a;
  c.fillStyle = '#f0b830'; [-1, 1].forEach(sd => { c.beginPath(); c.ellipse(sd * 9 * f, -3, 10 * f, 7, sd * 0.5, 0, 6.283); c.fill(); c.beginPath(); c.ellipse(sd * 7 * f, 6, 7 * f, 5, -sd * 0.4, 0, 6.283); c.fill(); });
  c.fillStyle = '#8a5a10'; c.fillRect(-1.5, -6, 3, 14); c.restore(); }
function sidra62(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1000 : o.cy, cv = clamp(o.cover || 0);
  { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a1a3a'); g.addColorStop(0.45, '#5a3a5a'); g.addColorStop(1, '#2a2040'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 540, 120, 900, '#ffe8c8', 0.28 + 0.12 * (o.glowK || 0)); glow(c, 540, 0, 500, '#fff4e0', 0.14 + 0.1 * (o.glowK || 0)); c.restore();
  stars(c, T, 140, SEED62 + 52, [-100, -100, W + 200, H], 0.6);
  cam(c, z, cx, cy);
  // mist at the foot
  c.save(); c.globalCompositeOperation = 'lighter'; for (let k = 0; k < 11; k++) glow(c, -200 + k * 150, 1560 + Math.sin(T * 0.3 + k) * 10, 280, '#e8d8ff', 0.14); c.restore();
  // the trunk and the great branches (warm light wood)
  { const tg = c.createLinearGradient(440, 0, 640, 0); tg.addColorStop(0, '#8a6038'); tg.addColorStop(0.45, '#e8c48a'); tg.addColorStop(1, '#6a4422'); c.fillStyle = tg;
    c.beginPath(); c.moveTo(380, 1560); c.quadraticCurveTo(470, 1520, 480, 1400); c.bezierCurveTo(500, 1250, 470, 1100, 500, 900); c.lineTo(580, 900); c.bezierCurveTo(610, 1100, 590, 1250, 610, 1400); c.quadraticCurveTo(620, 1520, 720, 1560); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(60,36,16,0.35)'; c.lineWidth = 4; for (let k = 0; k < 6; k++) { const bx = 492 + k * 18; c.beginPath(); c.moveTo(bx, 1540); c.bezierCurveTo(bx + 10, 1350, bx - 12, 1150, bx + 4, 920); c.stroke(); }
    c.lineCap = 'round';
    [[520, 980, 200, 700, 22], [560, 960, 900, 690, 22], [530, 920, 380, 560, 16], [560, 920, 700, 540, 16], [540, 930, 540, 470, 18], [510, 1040, 40, 800, 16], [580, 1040, 1060, 790, 16]].forEach(([x0, y0, x1, y1, w]) => {
      for (let k = 0; k < 3; k++) { c.strokeStyle = ['#6a4422', '#b88a52', '#e8c48a'][k]; c.lineWidth = w * [2, 1.3, 0.5][k]; c.beginPath(); c.moveTo(x0, y0 - k * 2); c.quadraticCurveTo((x0 + x1) / 2, Math.min(y0, y1) - 40 - k * 3, x1, y1 - k * 2); c.stroke(); } });
    c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 545, 1200, 200, '#ffe8b8', 0.16); c.restore(); }
  // the crown: many small luminous leaves + golden fruits
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 540, 640, 820, '#c8f0b0', 0.12); c.restore();
  const LC = ['#3e6a3a', '#5a8a46', '#7aa858', '#a8c870', '#d0e090'];
  SIDRA62.forEach(([x, y, an, s, k], i) => { const sw = Math.sin(T * 0.8 + i * 0.3) * 0.15, lt = clamp(1 - (y - 300) / 700);
    if (k > 0.93) { c.fillStyle = '#e8b040'; c.beginPath(); c.arc(x, y, 9 * s, 0, 6.283); c.fill(); c.fillStyle = 'rgba(255,240,190,0.8)'; c.beginPath(); c.arc(x - 3 * s, y - 3 * s, 3 * s, 0, 6.283); c.fill(); return; }
    c.fillStyle = LC[Math.min(4, Math.floor(k * 3 + lt * 2.2))]; c.beginPath(); c.ellipse(x, y, 22 * s, 13 * s, an + sw, 0, 6.283); c.fill(); });
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 540, 520, 600, '#fff0c0', 0.16); c.restore();
  // what covered it: veils of colour that sweep over the crown, golden moths
  if (cv > 0) { c.save(); c.globalCompositeOperation = 'lighter';
    const cols = ['#ff9ab0', '#9ad8ff', '#b8ff9a', '#ffd27a', '#c8a0ff'];
    for (let k = 0; k < 5; k++) { const ph = T * 0.35 + k * 1.3, x = 540 + Math.sin(ph) * 420, y = 620 + Math.cos(ph * 0.8) * 200; glow(c, x, y, 420, cols[k], 0.22 * cv); }
    c.globalCompositeOperation = 'source-over';
    MOTHS62.forEach(([a0, rr, sp, wph, s], i) => { const an = a0 + T * sp * (i % 2 ? 1 : -1), x = 540 + Math.cos(an) * rr * 760, y = 640 + Math.sin(an) * rr * 380 + Math.sin(T * 2 + i) * 20;
      moth62(c, x, y, s * 1.3, T * 14 + wph, cv * clamp(cv * 3 - i / 45)); });
    c.restore(); }
  c.setTransform(1, 0, 0, 1, 0, 0);
  const v = c.createRadialGradient(W / 2, H * 0.4, H * 0.3, W / 2, H * 0.45, H * 0.85); v.addColorStop(0, 'rgba(10,4,16,0)'); v.addColorStop(1, 'rgba(10,4,16,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the map: Mecca (south) -> Jerusalem (north), the Red Sea, the Mediterranean; k = the golden line that traces; back = the return
function map62(c, k, a, y = 640, back = 0) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  const x0 = 140, w = 800, h = 560, y0 = y - h / 2;
  c.fillStyle = 'rgba(232,214,176,0.94)'; c.beginPath(); c.roundRect(x0, y0, w, h, 26); c.fill(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 4; c.stroke();
  c.save(); c.beginPath(); c.roundRect(x0, y0, w, h, 26); c.clip();
  c.fillStyle = '#8fb4c4'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + 300, y0); c.quadraticCurveTo(x0 + 330, y0 + 60, x0 + 290, y0 + 110); c.lineTo(x0, y0 + 140); c.closePath(); c.fill(); // the Mediterranean
  c.beginPath(); c.moveTo(x0 + 330, y0 + 170); c.lineTo(x0 + 372, y0 + 200); c.lineTo(x0 + 640, y0 + h + 10); c.lineTo(x0 + 560, y0 + h + 10); c.lineTo(x0 + 300, y0 + 230); c.closePath(); c.fill(); // the Red Sea
  c.fillStyle = 'rgba(90,60,20,0.08)'; for (let i = 0; i < 14; i++) { c.beginPath(); c.ellipse(x0 + 450 + (i % 4) * 80, y0 + 120 + i * 30, 40, 8, 0.3, 0, 6.283); c.fill(); }
  c.restore();
  const J = [x0 + 360, y0 + 120], M = [x0 + 560, y0 + h - 90], C = [x0 + 560, y0 + 250];
  const q = p => { const u = 1 - p; return [u * u * M[0] + 2 * u * p * C[0] + p * p * J[0], u * u * M[1] + 2 * u * p * C[1] + p * p * J[1]]; };
  c.strokeStyle = 'rgba(120,80,30,0.35)'; c.lineWidth = 3; c.setLineDash([10, 10]); c.beginPath(); for (let i = 0; i <= 40; i++) { const p = q(i / 40); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); c.setLineDash([]);
  const kk = clamp(k); if (kk > 0) { c.strokeStyle = '#d89a20'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 60 * kk; i++) { const p = q(i / 60); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke();
    const e = q(kk); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, e[0], e[1], 50, '#ffd070', 0.7); c.restore(); }
  if (back > 0) { c.strokeStyle = 'rgba(216,154,32,0.6)'; c.lineWidth = 4; c.setLineDash([4, 10]); c.beginPath(); for (let i = 0; i <= 60 * clamp(back); i++) { const p = q(1 - i / 60), off = 24; i ? c.lineTo(p[0] + off, p[1]) : c.moveTo(p[0] + off, p[1]); } c.stroke(); c.setLineDash([]); }
  [[M, 'LA MECQUE', 1], [J, 'JÉRUSALEM', kk >= 0.98 ? 1 : 0.55]].forEach(([p, s, on]) => { c.fillStyle = '#6a2a10'; c.beginPath(); c.arc(p[0], p[1], 12, 0, 6.283); c.fill(); c.strokeStyle = '#fff4d8'; c.lineWidth = 3; c.stroke();
    c.globalAlpha = a * on; c.font = '700 38px Lora'; c.fillStyle = '#3a2410'; c.textAlign = p === M ? 'right' : 'left'; c.textBaseline = 'middle'; c.fillText(s, p[0] + (p === M ? -24 : 24), p[1]); c.globalAlpha = a; });
  c.font = 'italic 500 32px Lora'; c.fillStyle = '#5a3a18'; c.textAlign = 'center'; c.fillText('≈ 1 200 km', x0 + 640, y0 + 300);
  c.restore(); }

// ---------- the levels of the heavens 1 -> 7 (a row of medallions, n lit)
function levels62(c, n, a, y = 600) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,8,24,0.5)'; c.beginPath(); c.roundRect(90, y - 64, 900, 128, 64); c.fill();
  for (let i = 1; i <= 7; i++) { const x = 90 + 64 + (i - 1) * 128.7, on = clamp(n - i + 1);
    if (on > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, 70, '#ffd070', 0.45 * on); c.restore(); }
    c.fillStyle = on > 0 ? mix('#3a2a40', '#f6c453', on) : 'rgba(40,36,64,0.9)'; c.beginPath(); c.arc(x, y, 44, 0, 6.283); c.fill(); c.strokeStyle = '#f6c453'; c.lineWidth = 3; c.stroke();
    textGlow(c, String(i), x, y + 2, '700 44px Lora', on > 0.5 ? '#2a1a08' : '#fbe7c6', 1, on > 0.5 ? '#ffe8a0' : '#000', 6); }
  c.restore(); }

// ---------- the prayers: 50 small lamps (5 rows of 10), only n stay lit; the number above. big 0..1 = the 5 that remain grow
function lamp62(c, x, y, s, on) { c.save(); c.translate(x, y); c.scale(s, s);
  if (on > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -10, 44, '#ffc060', 0.55 * on); c.restore(); }
  c.fillStyle = mix('#5a4a3a', '#d8a050', on); c.beginPath(); c.moveTo(-22, 0); c.quadraticCurveTo(0, 18, 22, 0); c.quadraticCurveTo(28, -6, 16, -8); c.lineTo(-16, -8); c.closePath(); c.fill();
  if (on > 0) { c.fillStyle = `rgba(255,230,150,${on})`; c.beginPath(); c.moveTo(14, -8); c.quadraticCurveTo(26, -22, 20, -36); c.quadraticCurveTo(10, -20, 14, -8); c.fill(); }
  c.restore(); }
function prayers62(c, n, a, y = 700, big = 0) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,8,24,0.58)'; c.beginPath(); c.roundRect(70, y - 300, 940, 560, 32); c.fill();
  const N = Math.round(n), bg = ease(clamp(big));
  for (let i = 0; i < 50; i++) { const gx = 170 + (i % 10) * 82, gy = y - 120 + Math.floor(i / 10) * 70;
    if (i < 5 && bg > 0) { const tx = 220 + i * 160, ty = y + 120; lamp62(c, lerp(gx, tx, bg), lerp(gy, ty, bg), lerp(1, 2.2, bg), 1); continue; }
    lamp62(c, gx, gy, 1, i < N ? 1 : 0.12 * (1 - bg)); }
  textGlow(c, String(N), W / 2, y - 220, '700 110px Lora', '#f6c453', 1, '#000', 18);
  c.restore(); }
function guess62(c, ks, a, y = 640) { if (a <= 0) return; const L = ['10 ?', '30 ?', '50 ?'], X = [220, 540, 860];
  L.forEach((s, i) => { const k = clamp(ks[i]); if (k <= 0) return; textGlow(c, s, X[i], y, `700 ${Math.round(96 * (0.9 + 0.1 * k))}px Lora`, i === 2 ? '#f6c453' : '#fff6e0', a * k, '#000', 22); }); }

// ---------- the vision: Jerusalem shown to him in the morning (Bukhari 3886): a round window of light in the sky of Mecca, the sacred
// enclosure inside it (no people). k 0..1
function vision62(c, T, k, x = 540, y = 640, r = 300) { if (k <= 0) return; const kk = ease(clamp(k)), rr = r * (0.6 + 0.4 * kk);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'lighter'; glow(c, x, y, rr * 1.8, '#fff0c8', 0.35 * kk); c.restore();
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = kk; c.beginPath(); c.arc(x, y, rr, 0, 6.283); c.clip();
  c.translate(x, y); c.scale(rr / 520, rr / 520); c.translate(-540, -1000); aqsa62(c, T, { rows: false, lit: 0, dawn: 1, z: 1, cx: 560, cy: 1100 }); c.fillStyle = 'rgba(255,230,200,0.12)'; c.fillRect(0, 0, W, H * 2); c.restore();
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = kk; c.strokeStyle = '#f6c453'; c.lineWidth = 6; c.beginPath(); c.arc(x, y, rr, 0, 6.283); c.stroke();
  c.strokeStyle = 'rgba(255,240,200,0.5)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, rr + 14, 0, 6.283); c.stroke(); c.restore(); }

// ---------- Quraysh in the morning: a group of men in front of the Kaaba (faceless), mocking gestures (laugh 0..1), turning to the vision (look)
function quraysh62(c, T, o = {}) { const L = [[160, 1700, 1], [300, 1660, 1], [780, 1650, -1], [930, 1700, -1], [640, 1760, -1]];
  L.forEach(([x, y, d], i) => { const h = hM59(y), lg = o.laugh || 0, lk = o.look || 0;
    fig(c, QUR62[i], { x, y, h, dir: d, t: T + i * 2, light: 0.95, wind: 0.3, ink: 0.62, armUp: lk > 0 && i % 2 === 0 ? 0.6 * lk : 0,
      reach: lk > 0 ? 0.3 * lk : lg * (0.25 + 0.35 * Math.max(0, Math.sin(T * 3.1 + i * 1.7))) }); }); }

// ---------- the hero frame (first and last image): the Kaaba at night, the golden trail rising toward the north and up through the seven heavens
function hero62(c, T, o = {}) { mecca62(c, T, NX62({ z: 1.12, cx: 540, cy: 1150, night: 1, trail: 1, heavens: 1, lit: 7, hijr: true, crowd: false, fg: false }, o)); }
function hookTexts62(c, a, k2 = 1) { if (a <= 0) return; quote62(c, 'EN UNE SEULE NUIT…', 'DE LA MECQUE AU 7e CIEL', a, 260, 86, 66, k2); seriesTag62(c, a); }
