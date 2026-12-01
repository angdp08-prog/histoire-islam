
// =====================================================================================================================
// ---------- episode 45: Luqman and his son (Luqman 12-19) · « Histoires du Coran »
// Luqman (a sage, not a prophet for most scholars: no veil of light) and his son are faceless; his wife (the mother) too.
// Allah is never depicted (light, calligraphy). « a shepherd », « he spoke little » = according to the reports (Ibn Kathir).
// Central set: the pastoral valley of episode 38 (land38: snowy range, river, path, flock) with a great leafy tree on the knoll,
// where father and son sit; revisited in most scenes. Recurring motif: « Ô mon fils » (يا بني) in gold; marker: the six counsels (1 -> 6),
// and the mustard seed (a tiny golden light) in the rock, the heavens and the earth.
const NX45 = (...a) => Object.assign({}, ...a);
const LUQ45 = { robe: '#5a4a2e', wrap: '#e8dcc0', skin: '#5a3a26', trim: '#b8954a', band: '#8a6a3a', inner: '#e0d4b8' };
const SON45 = { robe: '#3a5a6e', wrap: '#e6dfcf', skin: '#6a4430', trim: '#a8b8c0', band: '#a8b8c0', inner: '#e8e2d4', child: true, agal: false };
const WIFE45 = { robe: '#6a3a4a', wrap: '#2e2230', skin: '#6a4430', trim: '#c09060', band: '#c09060', inner: '#c8b4a8', covered: true, agal: false };
const TX45 = 820; // the great tree on the knoll
const LX45 = 900, SX45 = 985; // where father and son sit (on the knoll, under the tree)
const kY45 = x => rockTop38(x) + 4;
// the leafy tree on the knoll (the dead tree of episode 38 is replaced)
function bigTree45(c, T, nt = 0) { tree(c, TX45, kY45(TX45), 0.62, T, { leaf: 1, seed: 4511, col: mix('#4a3428', '#141018', nt * 0.8), leafCol: nt > 0.5 ? '#1a2620' : undefined, wind: 0.5 }); }
// father and son on the knoll. o: lReach lArm lDua sPose ('sit' | 'prostrate' | 'stand') sDua sLight lLight
function pair45(c, T, o = {}) { const lh = hY38(1300) * 1.0, sh = hY38(1300) * 0.92;
  fig(c, LUQ45, { x: LX45, y: kY45(LX45), h: lh, pose: o.lPose || 'sit', dir: 1, t: T, light: o.lLight || 1, wind: 0.3, ink: 0.6, reach: o.lReach || 0, armUp: o.lArm || 0, dua: o.lDua, staff: o.lStaff });
  const sp = o.sPose || 'sit'; fig(c, SON45, { x: SX45 + (sp === 'prostrate' ? 20 : 0), y: kY45(SX45), h: sh, pose: sp, dir: -1, t: T + 2, light: o.sLight || 1, wind: 0.3, ink: 0.6, dua: o.sDua, reach: o.sReach || 0 }); }
// the valley (land38) with the tree, the pair, options; o: same as land38 + pair {…} + extra(c) drawn in world space
function vale45(c, T, o = {}) {
  land38(c, T, NX45({ altar: false, tree: false, sky: 'gold', sunA: 0.8, sunX: 280, sunY: 930 }, o, {
    props: c2 => { bigTree45(c2, T, o.night || 0); if (o.pair !== false) pair45(c2, T, o.pair || {}); if (o.extra) o.extra(c2);
      if (o.glowPair) { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, (LX45 + SX45) / 2, kY45(940) - 60, 160, '#ffe6b0', 0.3 * o.glowPair); c2.restore(); } } }));
}
// « Ô mon fils » — the refrain of the counsels
function bunayya45(c, a, y = 250, size = 120) { if (a <= 0) return; arabic(c, 'يا بني', y, a, size); }
// the six counsels (Luqman 13-19): n = how many given (fractional = the dot fills); cur highlighted
const CONS45 = ['ALLAH SEUL', 'TES PARENTS', 'LE GRAIN', 'LA PRIÈRE', 'L\'HUMILITÉ', 'LA VOIX BASSE'];
function counsels45(c, n, a, y = 620) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.5)'; c.beginPath(); c.roundRect(70, y - 66, 940, 150, 28); c.fill();
  textGlow(c, 'LES CONSEILS DE LUQMAN', W / 2, y - 34, '600 28px Lora', '#fbe7c6', 0.95, '#000', 10);
  for (let i = 0; i < 6; i++) { const x = 160 + i * 152, k = clamp(n - i), on = k > 0;
    c.strokeStyle = on ? '#f6c453' : 'rgba(251,231,198,0.4)'; c.lineWidth = 3; c.beginPath(); c.arc(x, y + 14, 20, 0, 6.283); c.stroke();
    if (on) { c.fillStyle = hexA('#f6c453', 0.85 * k); c.beginPath(); c.arc(x, y + 14, 17 * k, 0, 6.283); c.fill(); }
    textGlow(c, String(i + 1), x, y + 16, '700 22px Lora', k > 0.5 ? '#2a1a08' : '#fbe7c6', 1, k > 0.5 ? '#f6c453' : '#000', 4);
    textGlow(c, CONS45[i], x, y + 58, on ? '700 19px Lora' : '600 18px Lora', on ? '#f6c453' : '#fbe7c6', on ? 1 : 0.7, '#000', 6); }
  c.restore(); }

// ---------- the mustard seed (Luqman 16): a tiny golden light. where: 'rock' (inside a boulder split open), 'sky' (among the stars), 'earth' (in the soil)
function seedLight45(c, x, y, k, T, s = 1) { if (k <= 0) return; T += 100; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, 120 * s, '#ffd890', 0.45 * k); glow(c, x, y, 26 * s, '#fff6dc', 0.8 * k); c.restore();
  c.fillStyle = hexA('#e8b84a', k); c.beginPath(); c.arc(x, y, 5 * s, 0, 6.283); c.fill(); c.fillStyle = hexA('#fff4c8', k); c.beginPath(); c.arc(x - 1.5 * s, y - 1.5 * s, 2 * s, 0, 6.283); c.fill();
  sparkle(c, T, x, y - 30 * s, 6, 70 * s, 4521, 0.5 * k); }
function seed45(c, T, o = {}) {
  const where = o.where || 'rock', open = clamp(o.open === undefined ? 1 : o.open), k = o.k === undefined ? 1 : o.k, z = o.z || 1;
  c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2);
  if (where === 'sky') { sky0(c, [[0, '#02040c'], [0.3, '#0a1230'], [0.5, '#1a2448']]); stars(c, T, 260, 4530, [0, 0, W, H], 1); milkyWay(c, T, 0.8); seedLight45(c, 640, 760, k, T, 0.9); }
  else if (where === 'earth') { sky0(c, [[0, '#8ab0d0'], [0.3, '#d8d0b8'], [0.5, '#e8d8b0']]);
    const g = c.createLinearGradient(0, 700, 0, H); g.addColorStop(0, '#7a5a3a'); g.addColorStop(1, '#2a1a10'); c.fillStyle = g; c.fillRect(-200, 700, W + 400, H);
    c.fillStyle = '#6a8a3a'; c.fillRect(-200, 690, W + 400, 16); const r = rng(4531); for (let i = 0; i < 140; i++) { const x = r() * W, y = 720 + r() * 1200, sz = 3 + r() * 14; c.fillStyle = hexA(r() > 0.5 ? '#3a2614' : '#a8845a', 0.55); c.beginPath(); c.ellipse(x, y, sz, sz * 0.6, r(), 0, 6.283); c.fill(); }
    c.strokeStyle = hexA('#c8a878', 0.4); c.lineWidth = 2; for (let i = 0; i < 12; i++) { const x = r() * W; c.beginPath(); c.moveTo(x, 700); c.quadraticCurveTo(x + 40, 900, x + (r() - 0.5) * 120, 1100 + r() * 300); c.stroke(); } // roots
    seedLight45(c, 480, 1240, k, T, 1); }
  else { // the rock
    const g = c.createRadialGradient(540, 900, 100, 540, 960, 1200); g.addColorStop(0, '#3a3030'); g.addColorStop(1, '#0a0808'); c.fillStyle = g; c.fillRect(-200, -200, W + 400, H + 400);
    const gap = 70 * open;
    [-1, 1].forEach(sd => { c.save(); c.translate(sd * gap, 0); c.beginPath(); c.moveTo(540, 300); for (let k2 = 0; k2 <= 20; k2++) { const yy = 300 + k2 * 60; c.lineTo(540 + Math.sin(k2 * 1.7) * 26, yy); }
      c.lineTo(540 + sd * 700, 1500); c.lineTo(540 + sd * 640, 360); c.closePath();
      const rg = c.createLinearGradient(540, 0, 540 + sd * 600, 0); rg.addColorStop(0, sd < 0 ? '#8a7a6a' : '#5a4c40'); rg.addColorStop(1, sd < 0 ? '#5a4c40' : '#2a221c'); c.fillStyle = rg; c.fill();
      c.save(); c.clip(); c.strokeStyle = 'rgba(20,14,10,0.35)'; c.lineWidth = 3; for (let j = 0; j < 14; j++) { c.beginPath(); c.moveTo(540 + sd * 700, 400 + j * 80); c.quadraticCurveTo(540 + sd * 300, 380 + j * 80, 540, 420 + j * 76); c.stroke(); }
      const r = rng(4532 + sd); for (let i = 0; i < 200; i++) { c.fillStyle = hexA(r() > 0.5 ? '#c8b8a0' : '#1a1410', 0.18); c.fillRect(540 + sd * r() * 680, 320 + r() * 1180, 3, 3); } c.restore(); c.restore(); });
    if (open > 0.05) { c.save(); c.globalCompositeOperation = 'lighter'; const lg = c.createLinearGradient(540, 300, 540, 1500); lg.addColorStop(0, `rgba(255,220,150,${0.15 * open})`); lg.addColorStop(0.6, `rgba(255,220,150,${0.35 * open})`); lg.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = lg; c.fillRect(540 - gap, 300, gap * 2, 1200); c.restore();
      seedLight45(c, 540 + Math.sin(14 * 1.7) * 10, 1150, k * open, T, 1); } }
  c.restore();
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.25, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// the donkey's bray (Luqman 19), a light touch: a donkey in the pasture, head up, sound arcs
function bray45(c, T, x, y, s, k) { donkey(c, x, y, s, T, { dir: -1, head: -0.4 }); if (k > 0) cryRings(c, x - 150 * s, y - 230 * s, T, k); }

function seriesTag45(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 45', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText45(c, a) { ctaText29(c, a); }
const quote45 = quote42;
// ---------- the hero frame (first and last image): the knoll at the golden hour, the great tree, Luqman speaking to his son
const HERO45 = { z: 2.4, cx: 900, cy: 1250 };
function hero45(c, T, o = {}) { vale45(c, T, NX45(HERO45, { pair: { lReach: 0.55 + 0.1 * Math.sin(T * 1.2) } }, o)); }
function hookTexts45(c, a) { if (a <= 0) return; quote2(c, '« Ô MON FILS… »', 'LES CONSEILS D\'UN PÈRE', a, 260, 92, 70); seriesTag45(c, a); }
