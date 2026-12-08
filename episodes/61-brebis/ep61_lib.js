
// =====================================================================================================================
// ---------- episode 61: Dawud and the two litigants, the 99 ewes (Sad 17-26) · « Histoires du Coran »
// « Remember Our servant Dawud, the man of strength; he was always turning back (awwab) » (17); « We strengthened his kingdom and gave him
// wisdom and decisive speech » (20); « Has the story of the litigants reached you, when they climbed over the wall of the sanctuary (mihrab)?
// When they entered upon Dawud and he was alarmed by them. They said: Fear not. We are two litigants, one of us has wronged the other, so
// judge between us with truth » (21-22); « This is my brother: he has ninety-nine ewes and I have one ewe. He said: Entrust her to me, and
// he overpowered me in speech » (23); « He said: He has certainly wronged you in demanding your ewe in addition to his ewes. And indeed many
// partners wrong one another, except those who believe and do righteous deeds, and how few are they. And Dawud realised that We had tested
// him, so he asked forgiveness of his Lord, fell down bowing, and turned back » (24); « So We forgave him that; and he has nearness to Us and
// a good place of return » (25); « O Dawud, We have made you a successor upon the earth, so judge between the people in truth and do not
// follow desire » (26). Bukhari 1069 (Ibn Abbas: Sad is not among the binding prostrations, but I saw the Prophet ﷺ prostrate in it),
// Bukhari 3421 / 4807; an-Nasa'i 957 (« Dawud made it in repentance, and we make it in gratitude »). Exegetes (Ibn Kathir, al-Tabari,
// al-Qurtubi): his days of worship alone in the mihrab with guards at the door; the two litigants = two angels in human form (many of them);
// the Israelite tales about the « fault » are rejected (never told). Dawud = white silhouette with the veil of light (DAW61). The two
// litigants are faceless men in pale robes (their light only shows when, according to the exegetes, they are said to be angels: they
// dissolve into light; angels are never drawn). The rich brother, the poor brother and the guards are faceless. Allah is never depicted.
// The Prophet ﷺ is never shown: the companions prostrate in rows, the place before them is empty light.
// Central set revisited: the mihrab of Dawud (sanctuary() of episode 11 via mihrab56: niche, lattice window, hanging lamps, rug) — night
// prayer, the intrusion, the judgment, the prostration, dawn; second set: the meadow of the parable (pasture61: the flock of 99 and the
// lone ewe with her red collar = the recurring motif); third: the guarded gate and the wall at night (wall61). Marker that moves on: the
// counter of the ewes (count61: a 10 x 10 grid, 99 lit + the empty slot, the lone ewe that slides into it = « ajouter ta brebis »).
const SEED61 = 6100;
const NX61 = (...a) => Object.assign({}, ...a);
function seriesTag61(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 61', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText61(c, a) { ctaText29(c, a); }
const fade61 = fade59, quote61 = quote59, shade61 = shade59;

// ---------- people
const DAW61 = NX61(DAW, { veilGlow: 0.3 });
const LITA61 = { robe: '#b9c2c8', wrap: '#e6e2da', skin: '#a8805e', trim: '#d8cfae', band: '#8a96a0', inner: '#eef0ee', covered: false };   // the first litigant (the wronged one)
const LITB61 = { robe: '#c8b48e', wrap: '#ece4d2', skin: '#9a7252', trim: '#e0d0a0', band: '#9a8460', inner: '#f2ecdc', covered: false };   // his « brother »
const RICH61 = { robe: '#5a2e4a', wrap: '#d8c8a8', skin: '#a8714f', trim: '#d8b060', band: '#d8b060', inner: '#e2d6bc', covered: false }; // the man of the 99
const POOR61 = { robe: '#6a5a44', wrap: '#cfc2a4', skin: '#8f5f42', trim: '#8a7a5a', band: '#4a3a28', inner: '#d4c8ac', covered: false }; // the man of the one ewe
const GUARD61 = [NX61(SOLDIER, { covered: false }), NX61(SOLDIER, { robe: '#3a2a1e', wrap: '#4a2a2a', covered: false })];

// ---------- the lone ewe: sheep51 + a red woollen collar (the recurring motif)
function ewe61(c, x, y, s, T, dir = 1, o = {}) {
  sheep51(c, x, y, s, T, dir, NX61({ col: '#f6efe0' }, o));
  const bob = o.walk === undefined || o.walk === null ? 0 : Math.abs(Math.sin(o.walk * Math.PI)) * 2.5;
  c.save(); c.translate(x, y); c.scale(s * dir, s); c.translate(0, -bob);
  c.strokeStyle = '#b02a22'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(44, -84); c.quadraticCurveTo(58, -64, 50, -50); c.stroke();
  c.fillStyle = '#d8b050'; c.beginPath(); c.arc(51, -50, 5, 0, 6.283); c.fill();
  if (o.glow) { c.globalCompositeOperation = 'lighter'; glow(c, 10, -60, 150, '#ffe8b8', 0.3 * o.glow); }
  c.restore(); }

// ---------- the meadow of the parable (golden hour): far hills, a town on its hill, olive trees, the flock of the 99, the stone fold,
// the poor man and his lone ewe in front. o: z cx cy; sky/to/k; sun; flock (bool); rich {x, y, dir, walk, reach, staff}; poor {x, y, dir, reach, hand};
// ewe {x, y, dir, walk, glow}; light; fg; dim; vision (sepia veil of the account); tint
const HZ61 = 1180;
const hP61 = y => Math.max(16, (y - HZ61) * 1.0);
const FLOCK61 = (() => { const r = rng(SEED61 + 1), L = [];
  for (let i = 0; i < 99; i++) { const q = Math.sqrt(r()), y = 1214 + q * 330, x = -380 + r() * (980 + q * 220) + (y - 1214) * 0.25; L.push([x, y, r() > 0.45 ? 1 : -1, r(), r()]); }
  return L.sort((a, b) => a[1] - b[1]); })();
function pasture61(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1260 : o.cy, dim = o.dim || 0;
  sky40(c, o.sky || 'gold', o.to || null, o.k || 0);
  cam(c, z, cx, cy);
  const hz = mix('#f4caa0', '#1c2440', dim);
  depth40(c, 0.04, cx, cy, () => { const sn = o.sun === undefined ? { x: 820, y: 900, a: 0.85 } : o.sun; if (sn && sn.a > 0) bigSun30(c, sn.x, sn.y, 46, '#ffd8a0', sn.a);
    cloudBank(c, T, HZ61 - 620, 5, mix('#ffe2c4', '#20223a', dim), 0.12, SEED61 + 2, 6); });
  depth40(c, 0.1, cx, cy, () => { ridgeW(c, HZ61 - 150, 130, 0.0017, SEED61 + 3, mix('#a08aa0', '#141a2e', dim)); hazeW(c, HZ61 - 110, 220, hz, 0.55);
    city(c, 640, 1240, HZ61 - 60, 130, 0.4, mix('#d8c4a0', '#3a3a50', dim), SEED61 + 4, { walls: true, palace: true }); hazeW(c, HZ61 - 40, 160, hz, 0.4); });
  depth40(c, 0.22, cx, cy, () => { ridgeW(c, HZ61 - 20, 40, 0.004, SEED61 + 5, mix('#8a8a58', '#121812', dim));
    const r = rng(SEED61 + 6); for (let i = 0; i < 34; i++) { const x = -1100 + r() * 3200, y = HZ61 - 12 + r() * 14; oliveTree(c, x, y, 0.14 + r() * 0.06, mix('#6a7a4a', '#0c120c', dim), mix('#46562e', '#060806', dim), 0); }
    hazeW(c, HZ61 + 6, 70, hz, 0.35); });
  // the meadow
  { const g = c.createLinearGradient(0, HZ61, 0, H + 500); g.addColorStop(0, mix(mix('#a8a05a', hz, 0.4), '#1a1c22', dim)); g.addColorStop(0.25, mix('#94904e', '#16181c', dim)); g.addColorStop(1, mix('#4e4a28', '#0c0c10', dim));
    c.fillStyle = g; c.fillRect(-2600, HZ61 - 4, 6300, 2500);
    const r = rng(SEED61 + 7); c.lineCap = 'round';
    for (let i = 0; i < 460; i++) { const q = r(), y = HZ61 + 6 + Math.pow(q, 1.5) * 1300, x = -1600 + r() * 4300, k = hP61(y) / 300, sz = 3 + 22 * k;
      if (r() < 0.12) { c.fillStyle = hexA(r() > 0.5 ? '#f0e0a0' : '#e8a0a0', 0.55 * (1 - dim)); c.beginPath(); c.arc(x, y - sz * 0.5, 1.5 + 2.5 * k, 0, 6.283); c.fill(); continue; }
      c.strokeStyle = hexA(r() > 0.5 ? mix('#5a6a2a', '#0e1210', dim) : mix('#c8c080', '#2a2c30', dim), 0.7); c.lineWidth = 0.8 + k * 2.2;
      for (let b = -2; b <= 2; b++) { const sw = Math.sin(T * 1.3 + i + b) * sz * 0.16; c.beginPath(); c.moveTo(x + b * sz * 0.2, y); c.quadraticCurveTo(x + b * sz * 0.35, y - sz * 0.8, x + b * sz * 0.6 + sw, y - sz * (1.15 - Math.abs(b) * 0.15)); c.stroke(); } } }
  const it = [], push = (y, fn) => it.push({ y, fn });
  // two big olive trees and the low stone fold on the right
  [[-140, 1330, 0.95, 0], [1180, 1290, 0.8, 1]].forEach(([x, y, s, j]) => push(y, cc => olive57(cc, x, y, s * hP61(y) / 300, T, dim, SEED61 + 20 + j)));
  push(1262, cc => { const y = 1262, k = hP61(y) / 300; for (let i = 0; i < 26; i++) { const x = 760 + i * 22 * k * 1.6; if (x > 1500) break; cc.fillStyle = mix(i % 3 ? '#9a8a70' : '#8a7a62', '#16141c', dim);
    cc.beginPath(); cc.ellipse(x, y - 10 * k, 20 * k * 1.3, 13 * k * 1.3, 0, 0, 6.283); cc.fill(); cc.fillStyle = hexA('#fff0d0', 0.25 * (1 - dim)); cc.beginPath(); cc.ellipse(x - 4 * k, y - 16 * k, 10 * k, 4 * k, 0, 0, 6.283); cc.fill(); } });
  // the flock of the 99 (fixed places, grazing)
  if (o.flock !== false) FLOCK61.forEach(([x, y, d, ph, cv], i) => push(y, cc => sheep51(cc, x, y, hP61(y) / 300 * 0.62, T + ph * 9, d, { graze: cv > 0.35, night: dim, col: cv > 0.9 ? '#3a302a' : (cv > 0.5 ? '#ebe3d2' : '#dcd0b8') })));
  if (o.rich) { const R = NX61({ x: 300, y: 1470, dir: 1 }, o.rich); push(R.y, cc => fig(cc, RICH61, { x: R.x, y: R.y, h: hP61(R.y), dir: R.dir, t: T, light: 1, wind: 0.4, ink: 0.62, walk: R.walk === undefined ? null : R.walk, reach: R.reach || 0, staff: R.staff !== false && !R.reach })); }
  if (o.ewe) { const E = NX61({ x: 690, y: 1650, dir: -1 }, o.ewe); push(E.y, cc => ewe61(cc, E.x, E.y, hP61(E.y) / 300 * 0.62, T + 3, E.dir, { graze: !E.walk && E.graze !== false, walk: E.walk, glow: E.glow || 0, night: dim })); }
  if (o.poor) { const P = NX61({ x: 840, y: 1660, dir: -1 }, o.poor); push(P.y + 1, cc => fig(cc, POOR61, { x: P.x, y: P.y, h: hP61(P.y), dir: P.dir, t: T + 5, light: 1, wind: 0.4, ink: 0.62, reach: P.reach || 0, pose: P.pose || 'stand', walk: P.walk === undefined ? null : P.walk })); }
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.fg !== false) blurLayer(c, 10, bc => { shrub(bc, cx - 560 / z, cy + 980 / z, 3.2 / z, mix('#5a6a2a', '#0c0c10', dim), T, SEED61 + 30); shrub(bc, cx + 600 / z, cy + 1010 / z, 3.6 / z, mix('#6a6a30', '#0c0c10', dim), T, SEED61 + 31); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.light) (Array.isArray(o.light) ? o.light : [o.light]).forEach(l => lightFromAbove(c, T, l.x, l.a, l.w || 360));
  if (o.vision) visionFx34(c, o.vision);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.52, H * 0.3, W / 2, H * 0.52, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.32 + 0.3 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the guarded gate and the wall of the mihrab at night (outside). o: z cx cy; moon; climb 0..1 (the two men: one already astride the
// coping, the other reaching up for it), guards (bool), dawn 0..1, fg
const GY61 = 1500, WT61 = 1050;
function wall61(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1250 : o.cy, dn = o.dawn || 0;
  sky40(c, 'night', dn > 0 ? 'dawn' : null, dn);
  cam(c, z, cx, cy);
  depth40(c, 0.03, cx, cy, () => { stars(c, T, 220, SEED61 + 40, [-900, -700, W + 1800, 1000], 1 - dn);
    const mx = 820, my = 470; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, mx, my, 320, '#c8d8ff', 0.22 * (1 - dn)); c.restore(); moon(c, mx, my, 34, 0.95 * (1 - dn * 0.6), 0.72); });
  depth40(c, 0.12, cx, cy, () => { ridgeW(c, 930, 90, 0.002, SEED61 + 41, mix('#1e2440', '#5a5070', dn * 0.5));
    city(c, -500, 1600, 1010, 150, 0.46, mix('#3a3a52', '#8a7a8a', dn * 0.4), SEED61 + 42, { walls: true });
    const r = rng(SEED61 + 43); c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 30; i++) { const lx = -400 + r() * 1900, ly = 880 + r() * 120;
      c.fillStyle = `rgba(255,200,120,${0.55 * (1 - dn) * (0.6 + 0.4 * Math.sin(T * 2 + i))})`; c.fillRect(lx, ly, 3, 4); } c.restore();
    hazeW(c, 1030, 140, mix('#2a3050', '#c8a0a0', dn), 0.45); });
  // the street (flagstones in moonlight)
  flagFloor(c, GY61, 600, mix('#4a4a5a', '#9a8478', dn * 0.6), { sheen: 0.05 });
  const stoneN = mix('#6a6478', '#b8a08a', dn * 0.6);
  // inside the enclosure, above the wall: the dome of the mihrab, a cypress, a palm, a lit lattice window
  { const dx = 1020; c.fillStyle = mix('#3e3a4e', '#9a8a8a', dn * 0.5); c.fillRect(dx - 170, 820, 340, 260); c.beginPath(); c.ellipse(dx, 822, 170, 150, 0, Math.PI, 0); c.fill();
    c.fillStyle = hexA('#fff0d0', 0.08); c.beginPath(); c.ellipse(dx - 50, 760, 60, 90, -0.3, 0, 6.283); c.fill();
    c.fillStyle = '#e0b85a'; c.fillRect(dx - 3, 640, 6, 34); c.beginPath(); c.arc(dx, 636, 8, 0, 6.283); c.fill();
    c.fillStyle = '#2a1a10'; c.beginPath(); archPath(c, dx, 1000, 70, 130); c.fill(); c.save(); c.beginPath(); archPath(c, dx, 996, 60, 122); c.clip(); c.fillStyle = '#ffcf80'; c.fillRect(dx - 40, 860, 80, 140); lattice(c, dx - 32, 870, 64, 130, '#3a2410', 0.9, 16); c.restore();
    c.save(); c.globalCompositeOperation = 'lighter'; glow(c, dx, 940, 200, '#ffb060', 0.3 * (1 - dn * 0.5)); c.restore();
    cedar(c, 640, 1060, 0.55, mix('#1a2a22', '#3a4a3a', dn * 0.5), T, SEED61 + 44); datePalm(c, 1420, 1060, 0.62, mix('#1e2a1c', '#3e4a2e', dn * 0.5), T, SEED61 + 45); }
  // the enclosure wall (right) with its coping
  ashlar(c, 380, WT61, 2200, GY61, stoneN, SEED61 + 46);
  c.fillStyle = mix(stoneN, '#ffffff', 0.12); c.fillRect(380, WT61 - 26, 1820, 30); c.fillStyle = hexA('#000000', 0.25); c.fillRect(380, WT61 + 4, 1820, 8);
  // the gate tower (left): taller, crenellated, with the arched door, studs, two torches
  const tx0 = -300, tx1 = 400, tt = 640;
  ashlar(c, tx0, tt, tx1, GY61, mix(stoneN, '#2a2a3a', 0.1), SEED61 + 47);
  for (let x = tx0; x < tx1; x += 70) { c.fillStyle = mix(stoneN, '#2a2a3a', 0.1); c.fillRect(x, tt - 50, 44, 52); }
  c.fillStyle = hexA('#000000', 0.25); c.fillRect(tx1 - 12, tt - 50, 12, GY61 - tt + 50);
  { const gx = 60, gw = 250, gh = 470; c.fillStyle = '#1a120e'; c.beginPath(); archPath(c, gx, GY61, gw + 40, gh + 24); c.fill();
    const dg = c.createLinearGradient(gx - gw / 2, 0, gx + gw / 2, 0); dg.addColorStop(0, '#3a2414'); dg.addColorStop(0.5, '#5a3a20'); dg.addColorStop(1, '#2a1a0e'); c.fillStyle = dg; c.beginPath(); archPath(c, gx, GY61, gw, gh); c.fill();
    c.strokeStyle = 'rgba(10,6,4,0.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(gx, GY61); c.lineTo(gx, GY61 - gh); c.stroke(); for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(gx - gw / 2 + k * gw / 5, GY61); c.lineTo(gx - gw / 2 + k * gw / 5, GY61 - gh + 60); c.stroke(); }
    c.fillStyle = '#c8a060'; for (let k = 0; k < 4; k++) for (let j = -2; j <= 2; j++) { if (!j) continue; c.beginPath(); c.arc(gx + j * 44, GY61 - 80 - k * 90, 4, 0, 6.283); c.fill(); }
    c.strokeStyle = '#c8a060'; c.lineWidth = 4; [-1, 1].forEach(sd => { c.beginPath(); c.arc(gx + sd * 22, GY61 - 230, 12, 0, 6.283); c.stroke(); }); }
  [[-110, 1260], [230, 1260]].forEach(([x, y], k) => torch(c, x, y, T + 100, k, 0.9));
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 60, 1300, 520, '#ff9040', 0.16); c.restore();
  const it = [], push = (y, fn) => it.push({ y, fn });
  if (o.guards !== false) [[-60, GY61 + 30, 1], [190, GY61 + 30, -1]].forEach(([x, y, d], i) => push(y, cc => { fig(cc, GUARD61[i], { x, y, h: 340, dir: d, t: T + i * 3, light: 0.85, wind: 0.2, ink: 0.6, hood: true }); spearOf(cc, { x, y, h: 340, dir: d }); }));
  // the two men going over the wall (far from the gate): A astride the coping, B on the ground reaching for it
  if (o.climb !== undefined) { const q = clamp(o.climb), ax = 900, bx = 1060;
    const aw = 90 * ease(q); push(WT61 - 26, cc => fig(cc, LITA61, { x: ax + aw, y: WT61 - 26, h: 380, dir: 1, t: T, light: 0.85, wind: 0.4, ink: 0.6, walk: aw > 0 && aw < 89 ? stepOf(aw, 380) : null, armUp: 0.25 }));
    push(GY61 + 10, cc => { fig(cc, LITB61, { x: bx, y: GY61 + 10, h: 400, dir: -1, t: T + 2, light: 0.85, wind: 0.3, ink: 0.6, armUp: 0.85 + 0.15 * q }); }); }
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.fg !== false) blurLayer(c, 10, bc => { column(bc, cx + 620 / z, GY61 + 980, 150, 2100, mix('#3a3a4a', '#8a7a7a', dn * 0.5)); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = `rgba(14,24,64,${0.22 * (1 - dn)})`; c.fillRect(0, 0, W, H);
  const v = c.createRadialGradient(W / 2, H * 0.52, H * 0.3, W / 2, H * 0.52, H * 0.8); v.addColorStop(0, 'rgba(6,6,12,0)'); v.addColorStop(1, 'rgba(6,6,12,0.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- the mihrab of Dawud (central set): mihrab56 (sanctuary of episode 11) without Maryam + the low book stand with the Zabour,
// Dawud on his knees before it, the two litigants. o: z cx cy; night; lamp; dawn (the window lightens); dk {pose 'kneel'|'sit'|'prostrate', dua, reach,
// armUp, fear 0..1 (leans back), x}; lits {a: {x, y, walk, reach, dir}, b: {...}, vanish 0..1, glow}; light; rays; dark
const DKX61 = 430, DKY61 = 1600;
function mihrab61(c, T, o = {}) {
  const dk = NX61({ pose: 'kneel', x: DKX61 }, o.dk || {});
  mihrab56(c, T, { z: o.z, cx: o.cx, cy: o.cy, maryam: false, night: o.win === 'day' ? 0 : (o.night === undefined ? 1 : o.night), lamp: o.lamp, light: o.light, rays: o.rays, dark: o.dark, fg: o.fg,
    items: push => {
      push(1560, cc => { rehal(cc, 640, 1560, 2.0); if (o.book) { cc.save(); cc.globalCompositeOperation = 'lighter'; glow(cc, 640, 1440, 160, '#ffe2a0', 0.25 * o.book); cc.restore(); } });
      push(DKY61, cc => { const f = { x: dk.x, y: DKY61, h: 470, dir: 1, t: T + 3, pose: dk.pose, dua: !!dk.dua, reach: dk.reach || 0, armUp: dk.armUp || 0, light: 1.05, wind: 0.1, ink: 0.6 };
        if (dk.pose === 'prostrate' && dk.mix !== undefined && dk.mix < 1) { fig(cc, DAW61, NX61(f, { pose: 'kneel', alpha: 1 - dk.mix })); fig(cc, DAW61, NX61(f, { alpha: dk.mix })); return; }
        if (dk.fear) lean(cc, dk.x, DKY61, -0.12 * dk.fear, () => fig(cc, DAW61, f)); else fig(cc, DAW61, f); });
      if (o.lits) { const L = o.lits, v = clamp(L.vanish || 0);
        [[LITA61, NX61({ x: 800, y: 1640, dir: -1 }, L.a || {})], [LITB61, NX61({ x: 960, y: 1690, dir: -1 }, L.b || {})]].forEach(([who, p], i) => {
          if (p.off) return;
          push(p.y, cc => { const h = 500 + (p.y - 1640) * 1.1;
            if (L.glow || v > 0) { cc.save(); cc.globalCompositeOperation = 'lighter'; glow(cc, p.x, p.y - h * 0.55, h * 0.8, '#fff2d6', 0.14 * (L.glow || 0) + 0.3 * Math.sin(Math.PI * Math.min(1, v * 1.2))); cc.restore(); }
            if (v < 1) fig(cc, who, { x: p.x, y: p.y, h, dir: p.dir, t: T + 6 + i * 2, light: 1 + 0.3 * v, wind: 0.1, ink: 0.6 * (1 - v), reach: p.reach || 0, armUp: p.armUp || 0, walk: p.walk === undefined ? null : p.walk, alpha: 1 - v });
            if (v > 0) { lightFromAbove(cc, T, p.x, 0.25 * Math.sin(Math.PI * Math.min(1, v)), 160); sparkle(cc, T, p.x, p.y - h * 0.5, 14, h * 0.4, SEED61 + 50 + i, Math.sin(Math.PI * Math.min(1, v))); } }); }); }
      if (o.items) o.items(push); } });
  if (o.win === 'day' && o.night) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = `rgba(30,20,30,${0.3 * o.night})`; c.fillRect(0, 0, W, H); c.restore(); }
  if (o.dawn) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(255,214,170,${0.1 * o.dawn})`); g.addColorStop(1, 'rgba(255,214,170,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); }
}

// ---------- the counter of the ewes: a 10 x 10 grid, n lit (0..99), the 100th slot empty; the lone ewe on the right (one 0..1);
// merge 0..1 = it slides into the empty slot (« ajouter ta brebis à ses brebis »)
function count61(c, n, one, merge, a, y = 700) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  const gap = 56, x0 = 120, y0 = y - 4.5 * gap, N = Math.round(clamp(n / 99) * 99), mg = ease(clamp(merge || 0));
  c.fillStyle = 'rgba(8,10,20,0.6)'; c.beginPath(); c.roundRect(x0 - 50, y0 - 120, 940, 10 * gap + 170, 30); c.fill();
  for (let i = 0; i < 100; i++) { const gx = x0 + (i % 10) * gap, gy = y0 + Math.floor(i / 10) * gap;
    if (i === 99) { c.strokeStyle = `rgba(246,196,83,${0.5 + 0.3 * Math.sin(Date.now() * 0)})`; c.setLineDash([6, 6]); c.lineWidth = 2.5; c.beginPath(); c.arc(gx, gy, 20, 0, 6.283); c.stroke(); c.setLineDash([]); continue; }
    sheepIcon51(c, gx, gy, 1.15, i < N ? '#f2e8d4' : 'rgba(251,231,198,0.16)'); }
  textGlow(c, String(Math.min(99, N) + (mg >= 0.99 ? 1 : 0)), x0 + 4.5 * gap, y0 - 60, '700 72px Lora', '#f6c453', 1, '#000', 16);
  // the lone ewe and her « 1 »
  if (one > 0) { const sx = lerp(870, x0 + 9 * gap, mg), sy = lerp(y, y0 + 9 * gap, mg), sc = lerp(2.4, 1.15, mg);
    c.globalAlpha = a * clamp(one); if (mg < 0.99) { textGlow(c, '1', 870, y - 90, '700 72px Lora', '#fff6e0', 1, '#000', 16); }
    sheepIcon51(c, sx, sy, sc, '#fffaf0'); c.strokeStyle = '#b02a22'; c.lineWidth = 3 * sc; c.beginPath(); c.arc(sx + 15 * sc, sy - 3 * sc, 5 * sc, 0.6, 2.6); c.stroke(); }
  c.restore(); }

// ---------- the close-up of the open mushaf on its stand, by lamplight: abstract lines of writing (never readable) and ONE real line:
// the end of verse 24 with the sign of prostration ۩ that lights up. o: glow 0..1, z
function mushaf61(c, T, o = {}) { T += 100; c.setTransform(1, 0, 0, 1, 0, 0); const gl = clamp(o.glow || 0), z = o.z || 1;
  const g = c.createRadialGradient(540, 820, 100, 540, 900, 1300); g.addColorStop(0, '#5a3a22'); g.addColorStop(1, '#120a06'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 860, 260, 700, '#ffb060', 0.18 + 0.02 * Math.sin(T * 7)); c.restore();
  cam(c, z, 540, 980);
  // the wooden stand under the book
  c.fillStyle = '#4a2a14'; c.beginPath(); c.moveTo(60, 1520); c.lineTo(1020, 1520); c.lineTo(1100, 1700); c.lineTo(-20, 1700); c.closePath(); c.fill();
  c.strokeStyle = '#6a4222'; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); c.moveTo(160, 1900); c.lineTo(860, 1560); c.moveTo(920, 1900); c.lineTo(220, 1560); c.stroke();
  // two pages, curved toward the spine
  [-1, 1].forEach(sd => { const pg = c.createLinearGradient(540, 0, 540 + sd * 470, 0); pg.addColorStop(0, '#c8b48a'); pg.addColorStop(0.12, '#efe2c2'); pg.addColorStop(1, '#e6d6b2');
    c.fillStyle = pg; c.beginPath(); c.moveTo(540, 520); c.quadraticCurveTo(540 + sd * 230, 470, 540 + sd * 470, 500); c.lineTo(540 + sd * 470, 1480); c.quadraticCurveTo(540 + sd * 230, 1450, 540, 1520); c.closePath(); c.fill();
    c.strokeStyle = hexA('#7a5a30', 0.5); c.lineWidth = 3; c.stroke();
    c.strokeStyle = hexA('#b08a40', 0.7); c.lineWidth = 3; c.beginPath(); c.moveTo(540 + sd * 40, 570); c.quadraticCurveTo(540 + sd * 230, 540, 540 + sd * 430, 560); c.lineTo(540 + sd * 430, 1430); c.quadraticCurveTo(540 + sd * 230, 1410, 540 + sd * 40, 1450); c.stroke(); });
  // abstract lines (right to left), skipping the real line
  const r = rng(SEED61 + 60); c.strokeStyle = hexA('#2a1a0c', 0.7); c.lineWidth = 4; c.lineCap = 'round';
  for (const sd of [-1, 1]) for (let l = 0; l < 13; l++) { const yy = 620 + l * 62; if (sd > 0 && (l === 7 || l === 8)) continue; let xx = 540 + (sd > 0 ? 420 : -60);
    const xEnd = 540 + (sd > 0 ? 70 : -410); while (xx > xEnd + 30) { const L = 20 + r() * 56; c.beginPath(); c.moveTo(xx, yy); c.bezierCurveTo(xx - L * 0.3, yy - 10 * r(), xx - L * 0.6, yy + 8 * r(), xx - L, yy); c.stroke();
      if (r() > 0.6) { c.fillStyle = c.strokeStyle; c.beginPath(); c.arc(xx - L * 0.5, yy - 14, 2.6, 0, 6.283); c.fill(); } xx -= L + 10 + r() * 14; } }
  // the real line: end of Sad 24, and the sign of prostration
  const ly = 620 + 7.5 * 62;
  if (gl > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 760, ly, 300, '#ffe2a0', 0.22 * gl); c.restore(); }
  c.save(); c.direction = 'rtl'; c.textAlign = 'right'; c.textBaseline = 'middle'; c.font = '700 40px Amiri'; c.fillStyle = '#2a1608'; const lw = c.measureText('فَٱسْتَغْفَرَ رَبَّهُۥ وَخَرَّ رَاكِعًا وَأَنَابَ').width; c.fillText('فَٱسْتَغْفَرَ رَبَّهُۥ وَخَرَّ رَاكِعًا وَأَنَابَ', 960, ly);
  c.strokeStyle = hexA('#c89a30', 0.5 + 0.4 * gl); c.lineWidth = 3; c.beginPath(); c.moveTo(960, ly + 30); c.lineTo(960 - lw, ly + 30); c.stroke(); c.restore();
  { const sx = 960 - lw - 44, k = 0.5 + 0.5 * gl; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, sx, ly, 90 + 40 * gl, '#ffd070', 0.5 * k); c.restore();
    c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 64px Amiri'; c.fillStyle = mix('#8a5a10', '#f6c453', gl); c.fillText('۩', sx, ly + 4); c.restore(); }
  c.setTransform(1, 0, 0, 1, 0, 0);
  const v = c.createRadialGradient(W / 2, H * 0.5, H * 0.25, W / 2, H * 0.5, H * 0.75); v.addColorStop(0, 'rgba(6,4,2,0)'); v.addColorStop(1, 'rgba(6,4,2,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- rows of worshippers in prostration (the mosque of Medina, mosque52): seen from behind, facing left (the qibla wall);
// the place before the rows is empty light (the Prophet ﷺ is never shown). bow 0..1: sitting -> prostrate (crossfade); o.light
function rows61(c, T, o = {}) { const b = clamp(o.bow === undefined ? 1 : o.bow);
  mosque52(c, T, NX61({ seated: false, cy: 1220, items: push => {
    [[1300, 0.46, 7], [1390, 0.6, 6], [1520, 0.8, 5], [1690, 1.04, 4]].forEach(([y, s, n], j) => { for (let i = 0; i < n; i++) { const x = 220 + i * 230 * s + j * 36, who = FOLK[(i * 3 + j * 5) % FOLK.length], f = { x, y, h: 330 * s, dir: -1, t: T + i + j * 2, light: 0.9, wind: 0, ink: 0.6, covered: false };
      push(y, cc => { if (b >= 1) fig(cc, who, NX61(f, { pose: 'prostrate' })); else if (b <= 0) fig(cc, who, NX61(f, { pose: 'kneel' })); else { fig(cc, who, NX61(f, { pose: 'kneel', alpha: 1 - b })); fig(cc, who, NX61(f, { pose: 'prostrate', alpha: b })); } }); } }); } }, o));
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); lightFromAbove(c, T, 80, 0.16 * (o.lit === undefined ? 1 : o.lit), 300); c.restore(); }

// ---------- the guesses of the question
function guess61(c, ks, a, y = 640) { if (a <= 0) return; const L = ['DE VRAIS PLAIDEURS ?', 'DEUX ANGES ?'];
  L.forEach((s, i) => { const k = clamp(ks[i]); if (k <= 0) return; textGlow(c, s, W / 2, y + i * 100, '700 70px Lora', i === 1 ? '#f6c453' : '#fff6e0', a * k, '#000', 22); }); }
// the two words of the hadith (an-Nasa'i 957): DAWUD · REPENTIR | NOUS · RECONNAISSANCE
function two61(c, k1, k2, a, y = 640) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.55)'; c.beginPath(); c.roundRect(70, y - 100, 940, 220, 28); c.fill();
  [[300, k1, 'DAWUD', 'PAR REPENTIR'], [780, k2, 'NOUS', 'PAR RECONNAISSANCE']].forEach(([x, k, l1, l2]) => { const on = clamp(k); if (on <= 0) return;
    textGlow(c, l1, x, y - 20, '700 52px Lora', '#fff6e0', on, '#000', 12); textGlow(c, l2, x, y + 52, '700 38px Lora', '#f6c453', on, '#000', 12); });
  c.strokeStyle = 'rgba(251,231,198,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(540, y - 70); c.lineTo(540, y + 90); c.stroke(); c.restore(); }

// ---------- the hero frame (first and last image): the meadow at golden hour, the flock of the 99 behind, the rich man among them,
// the poor man with his lone ewe (red collar) in front
function hero61(c, T, o = {}) {
  pasture61(c, T, NX61({ z: 1.1, cx: 560, cy: 1330, rich: { x: 260, y: 1440, dir: 1 }, poor: { x: 860, y: 1640, dir: -1 }, ewe: { x: 700, y: 1620, dir: -1, glow: o.lit || 0 },
    light: { x: 640, a: 0.06 + 0.1 * (o.lit || 0), w: 280 } }, o)); }
function hookTexts61(c, a, k2 = 1) { if (a <= 0) return; quote61(c, '99 BREBIS…', 'ET IL VOULAIT LA SEULE DE SON FRÈRE', a, 260, 100, 50, k2); seriesTag61(c, a); }
