
// =====================================================================================================================
// ---------- episode 44: the believer of Pharaoh's family (Ghafir 23-46; Abu Dawud 4344) · « Histoires du Coran »
// The believer (deep green, faceless), Pharaoh (nemes), Haman (dark plum and gold), the courtiers and the guards are faceless.
// Moussa is only named. Allah is never depicted (light, calligraphy). No violence: the threat = a pointing arm, a red tint;
// the punishment of Pharaoh's people = a storm darkening the palace. « he took refuge in the mountains » = according to the exegetes.
// Central set: Pharaoh's throne hall full of courtiers, revisited in most scenes; recurring motif: the believer standing up alone,
// lit, in the middle of the court; marker: his four speeches (« ses paroles » 1 -> 4) and Haman's tower rising outside.
const NX44 = (...a) => Object.assign({}, ...a);
const BEL44 = { robe: '#2e5a4a', wrap: '#e8e0cc', skin: '#a8714f', trim: '#d8b45a', band: '#d8b45a', inner: '#ece4d0' };
const HAMAN44 = { robe: '#3a2236', wrap: '#2a1e2a', skin: '#94664a', trim: '#e0b85a', band: '#e0b85a', inner: '#d8c8b8' };
const COURT44 = [ // the courtiers on the left of the hall, facing the throne: [x, y, h, look]
  [70, 1700, 440, { robe: '#7a5a2a', wrap: '#e8dcc0', skin: '#9a6a4c', trim: '#c9a35a' }], [190, 1612, 392, { robe: '#5a3a4e', wrap: '#e0d2bc', skin: '#b07a58', trim: '#b89a62' }],
  [300, 1650, 410, { robe: '#3a4a62', wrap: '#e6dfcf', skin: '#a8714f', trim: '#a8b0c0' }], [440, 1600, 384, { robe: '#6e3a28', wrap: '#e8dcc4', skin: '#94664a', trim: '#c08a5a' }]];
const BX44 = 330, BY44 = 1680; // where the believer stands among them

// the hall full of people. o: z cx cy; phStand point armUp (Pharaoh); bel {x, y, reach, armUp, dir, light, walk}; haman {reach}; lightBel; tint; dim; people(c) extra
function court44(c, T, o = {}) {
  hall39(c, T, { z: o.z || 1, cx: o.cx === undefined ? 540 : o.cx, cy: o.cy || 1150, phStand: o.phStand, point: o.point || 0, armUp: o.armUp || 0, guards: false,
    people: c2 => {
      const it = [];
      COURT44.forEach(([x, y, h, look], i) => it.push({ y, fn: () => fig(c2, look, { x, y, h, dir: 1, t: T + i, light: o.dim ? 0.75 : 0.95, wind: 0.05, ink: 0.7, reach: o.courtReach ? o.courtReach * (i % 2) : 0 }) }));
      it.push({ y: 1600, fn: () => fig(c2, HAMAN44, { x: 930, y: 1600, h: 384, dir: -1, t: T + 7, light: 0.95, wind: 0.05, ink: 0.7, reach: (o.haman && o.haman.reach) || 0 }) });
      it.push({ y: 1660, fn: () => soldier(c2, { x: 1040, y: 1660, h: 420, dir: -1, t: T + 8, light: 0.85, wind: 0.05, ink: 0.6 }) });
      if (o.bel !== false) { const b = NX44({ x: BX44, y: BY44, h: 424, dir: 1, light: 1, reach: 0, armUp: 0 }, o.bel || {});
        it.push({ y: b.y + 0.5, fn: () => { if (o.lightBel) { c2.save(); c2.globalCompositeOperation = 'lighter'; glow(c2, b.x, b.y - b.h * 0.55, b.h * 0.9, '#ffe6b0', 0.28 * o.lightBel); c2.restore(); }
          fig(c2, BEL44, { x: b.x, y: b.y, h: b.h, dir: b.dir, t: T + 3, light: b.light, wind: 0.1, ink: 0.75, reach: b.reach, armUp: b.armUp, walk: b.walk, pose: b.pose || 'stand', dua: b.dua }); } }); }
      it.sort((a, b) => a.y - b.y).forEach(i => i.fn());
      if (o.people) o.people(c2); },
    post: o.post });
  if (o.lightBel && o.beam) { lightFromAbove(c, T, o.beam.x, o.beam.a, o.beam.w || 300); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  if (o.dark) { c.fillStyle = `rgba(4,6,12,${o.dark})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.5, H * 0.3, W / 2, H * 0.5, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.45)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- Haman's tower (Ghafir 36, Al-Qasas 38: « kindle fire on the clay »): baked-brick tower in stepped stages, scaffolding, kiln smoke.
// origin = base centre; build 0..1 = height reached
function tower44(c, x, y, s, T, build, o = {}) { T += 100; const dim = o.dim || 0, brick = mix('#b8643a', '#2a2030', dim * 0.8), dk = mix(brick, '#1a0a06', 0.45), lt = mix(brick, '#ffe0c0', 0.25);
  const stages = [[260, 180], [220, 170], [184, 160], [150, 150], [118, 140], [90, 130], [64, 120]], total = stages.reduce((a, b) => a + b[1], 0);
  c.save(); c.translate(x, y); c.scale(s, s);
  let yy = 0, hDone = build * total;
  stages.forEach(([w, h]) => { if (hDone <= 0) return; const hh = Math.min(h, hDone); hDone -= hh;
    const g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, lt); g.addColorStop(0.55, brick); g.addColorStop(1, dk); c.fillStyle = g; c.fillRect(-w / 2, yy - hh, w, hh);
    c.strokeStyle = hexA(dk, 0.35); c.lineWidth = 1.2; for (let k = 8; k < hh; k += 10) { c.beginPath(); c.moveTo(-w / 2, yy - k); c.lineTo(w / 2, yy - k); c.stroke(); }
    c.fillStyle = mix(brick, '#1a0a06', 0.6); c.fillRect(-10, yy - hh * 0.6, 20, hh * 0.3); // window slit
    yy -= hh; });
  // scaffolding around the top stage, kiln smoke at the foot
  if (build < 1) { const tw = stages[Math.min(stages.length - 1, Math.floor(build * stages.length))][0] + 40; c.strokeStyle = '#5a3a20'; c.lineWidth = 4;
    for (let k = -1; k <= 1; k += 2) { c.beginPath(); c.moveTo(k * tw / 2, yy + 160); c.lineTo(k * tw / 2, yy - 50); c.stroke(); }
    for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(-tw / 2, yy + 160 - j * 52); c.lineTo(tw / 2, yy + 160 - j * 52); c.stroke(); } }
  c.restore();
  smoke(c, T, x - 220 * s, y - 20 * s, 5, 4411, mix('#5a4a44', '#1a1820', dim), 0.3, s * 1.2, 70 * s);
}
// the palace forecourt seen from outside (day / storm): Haman's tower rising behind the palace
function outside44(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy || 1250; cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const st = o.storm || 0, dim = clamp(st * 0.8 + (o.dim || 0));
  sky0(c, skyStops(o.sky || 'gold', st > 0 ? 'grey' : o.to, st > 0 ? st : (o.k || 0)));
  if (o.sunA) depthX42(c, 0.03, cx, () => bigSun30(c, o.sunX || 260, o.sunY || 900, 50, '#ffd890', o.sunA * (1 - st)));
  depthX42(c, 0.08, cx, () => { cloudBank(c, T, 300, 7, mix('#fff0dc', '#2a2c38', st), 0.08 + 0.5 * st, 4402, 8 + st * 30); if (st > 0) cloudBank(c, T * 1.4, 160, 9, '#1e2030', 0.55 * st, 4403, 40); });
  if (o.bolt) lightning(c, o.boltX || 300, 300, 1000, o.bolt, 4404);
  depthX42(c, 0.15, cx, () => { ridgeW(c, 1180, 70, 0.0022, 4405, mix('#c8a88a', '#1c2034', dim)); hazeW(c, 1210, 180, mix('#f4d8b8', '#2a3048', dim), 0.55); });
  depthX42(c, 0.4, cx, () => tower44(c, 880, 1250, 1.0, T, o.build === undefined ? 1 : o.build, { dim }));
  depthX42(c, 0.55, cx, () => palace42(c, 480, 1260, 1.05, T, { dim, lamp: o.lamp || 0 }));
  { const stone = mix('#d2b486', '#2c2a3a', dim * 0.8); const g = c.createLinearGradient(0, 1270, 0, 2200); g.addColorStop(0, mix(stone, '#fff0d0', 0.12)); g.addColorStop(1, mix(stone, '#3a2a1a', 0.4)); c.fillStyle = g; c.fillRect(-2600, 1270, 6300, 1400);
    c.strokeStyle = hexA(mix(stone, '#3a2410', 0.5), 0.35); c.lineWidth = 1.5; for (let k = 0; k < 14; k++) { const yy = 1280 + Math.pow(k / 14, 1.6) * 900; c.beginPath(); c.moveTo(-2600, yy); c.lineTo(3700, yy); c.stroke(); }
    for (let x = -2600; x < 3700; x += 90) { c.beginPath(); c.moveTo(540 + (x - 540) * 0.2, 1280); c.lineTo(540 + (x - 540) * 1.6, 2200); c.stroke(); } }
  const it = []; if (o.items) o.items((y, fn) => it.push({ y, fn })); it.sort((a, b) => a.y - b.y).forEach(i => i.fn());
  if (o.post) o.post(c);
  if (o.rain) rain41(c, T, o.rain);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (st > 0) { c.fillStyle = `rgba(20,22,34,${0.35 * st})`; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.52, H * 0.3, W / 2, H * 0.52, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.35 + 0.3 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// workers carrying bricks toward the tower (walk driven by the distance)
function workers44(c, T, dist, y = 1760) { [0, 1, 2].forEach(i => { const x = -200 + i * 230 + dist, h = 430 + i * 10, o = { x, y: y + i * 12, h, dir: 1, t: T + i, light: 0.95, wind: 0.2, ink: 0.7, walk: stepOf(dist, h) + i * 0.3, armUp: 0.55 };
  fig(c, WORK41[i], o); const [hx, hy] = handOf(o); c.fillStyle = '#a8542e'; c.fillRect(hx - 30, hy - 30, 60, 22); c.fillStyle = '#7a3a1e'; c.fillRect(hx - 30, hy - 10, 60, 4); }); }

// ---------- markers
// his four speeches (Ghafir 28, 29, 38, 41): n = how many he has spoken (fractional = the dot fills)
function words44(c, n, a, y = 600) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.5)'; c.beginPath(); c.roundRect(250, y - 70, 580, 150, 28); c.fill();
  textGlow(c, 'SES PAROLES DEVANT PHARAON', W / 2, y - 34, '600 28px Lora', '#fbe7c6', 0.95, '#000', 10);
  for (let i = 0; i < 4; i++) { const x = 360 + i * 120, k = clamp(n - i); c.strokeStyle = k > 0 ? '#f6c453' : 'rgba(251,231,198,0.45)'; c.lineWidth = 3; c.beginPath(); c.arc(x, y + 30, 26, 0, 6.283); c.stroke();
    if (k > 0) { c.fillStyle = hexA('#f6c453', 0.85 * k); c.beginPath(); c.arc(x, y + 30, 22 * k, 0, 6.283); c.fill(); }
    textGlow(c, String(i + 1), x, y + 32, '700 26px Lora', k > 0.5 ? '#2a1a08' : '#fbe7c6', 1, k > 0.5 ? '#f6c453' : '#000', 4); }
  c.restore(); }
function seriesTag44(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 44', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText44(c, a) { ctaText29(c, a); }
const quote44 = quote42;
// promise / payoff: « wa ufawwidu amri ila Llah » (Ghafir 44)
function ufawwid44(c, a, y, size, blur = 0) { if (a <= 0) return; c.save(); if (blur > 0) c.filter = `blur(${blur}px)`; arabic(c, 'وأفوض أمري إلى الله', y, a, size); c.restore(); }

// ---------- the hero frame (first and last image): the believer has stepped out of the row of courtiers, alone in a column of light,
// his arm toward Pharaoh who stands pointing on his dais
const HERO44 = { z: 1.12, cx: 560, cy: 1220 };
function hero44(c, T, o = {}) { court44(c, T, NX44(HERO44, { phStand: true, point: 0.7, bel: { x: 500, y: 1700, reach: 0.7, light: 1.08 }, lightBel: 1, beam: { x: 470, a: 0.4, w: 260 } }, o)); }
function hookTexts44(c, a) { if (a <= 0) return; quote2(c, 'IL CACHAIT SA FOI…', 'CHEZ PHARAON', a, 260, 80, 96); seriesTag44(c, a); }
