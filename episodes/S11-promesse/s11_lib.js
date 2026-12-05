
// =====================================================================================================================
// ---------- série « Mises en situation », épisode 11 : la promesse — « Promis. Demain, au parc. » (Al-Isra 34 ; Bukhari 33, Muslim 59)
// Amine (13: khaki hoodie, dark trousers, short hair — never white) promised his little sister Safa (6: mustard-yellow coat, navy hijab) to
// teach her to fly the red kite she made. On Saturday he goes to play football instead. Everybody is faceless. No prophet is shown; the
// Prophet ﷺ is only named. Invented story (said on screen), lesson from the Qur'an.
// Central set: the living room of S01/S07 turned toward the window (the pouf under the window where Safa waits; the clock and the sun that go
// down), revisited (Friday evening, Saturday noon, the afternoon, the night, Sunday morning) + a new park (the football match, the kite flying).
// Promise / recurring motif: the red kite (hugged at the window, held up, on her chest asleep, turned over: « Samedi, avec mon grand frère »).
const SEEDS11 = 6100;
const AMINE11 = { robe: '#5a6a36', wrap: '#22160f', inner: '#2a2e38', trim: '#e8d9a0', band: '#e8d9a0', skin: '#a8724e', child: true, agal: false };
const SAFA11 = { robe: '#d99a2c', wrap: '#22305a', inner: '#7a3448', trim: '#f6e6c0', band: '#f6e6c0', skin: '#b07a58', child: true, covered: true, agal: false };
const SH_AM11 = { col: '#3a3e48', sole: '#e8e4dc', accent: '#d84a3a', lace: '#e8e4dc', tab: '#d84a3a' };
const SH_SF11 = { col: '#f2d0d8', sole: '#ffffff', accent: '#e05a8a', velcro: '#e05a8a', tab: '#e05a8a', fresh: 1, kid: 1 };
const KITE11 = { red: '#d8343a', dark: '#8e1c24', lt: '#f05a50', yellow: '#f6c84a', blue: '#2a5ab8', back: '#f2c4b8', spar: '#9a6a3a', ink: '#23379a' };
const POUF11 = { x: 975, y: 1478, top: 1388 }; // the leather pouf under the window (Safa stands on it to look out)
const aH11 = y => hS1(y) * 1.06, sH11 = y => hS1(y) * 0.66; // Amine (13) and Safa (6), before figure()'s 0.82 child scale
function seriesTagS11(c, a) { textGlow(c, 'MISES EN SITUATION  ·  ÉPISODE 11', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }

// ---------- the kite: a big diamond (top (0,-130), sides (±110,-40), bottom (0,150)) on two wooden spars; s scale, rot (rad).
// o: back (the back face: pale paper, the spars, Safa's writing), write 0..1 (the writing appears), glowK, tail 0..1 (length), tA (tail angle, 0 = hanging down), T (tail flutter), wave
const KPTS11 = [[0, -130], [110, -40], [0, 150], [-110, -40]];
function kitePath11(c) { c.beginPath(); KPTS11.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath(); }
function kiteFront11(c, T) { // red paper, a blue border tape, a child-painted yellow sun, the four panels shaded
  kitePath11(c); const g = c.createLinearGradient(-110, -130, 110, 150); g.addColorStop(0, KITE11.lt); g.addColorStop(0.5, KITE11.red); g.addColorStop(1, KITE11.dark); c.fillStyle = g; c.fill();
  c.fillStyle = 'rgba(0,0,0,0.12)'; c.beginPath(); c.moveTo(0, -130); c.lineTo(110, -40); c.lineTo(0, -40); c.closePath(); c.fill(); c.beginPath(); c.moveTo(0, -40); c.lineTo(-110, -40); c.lineTo(0, 150); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -126); c.lineTo(0, 146); c.moveTo(-106, -40); c.lineTo(106, -40); c.stroke(); // the spars seen through the paper
  c.save(); c.translate(0, 8); c.fillStyle = KITE11.yellow; c.beginPath(); c.arc(0, 0, 34, 0, 6.283); c.fill(); c.strokeStyle = KITE11.yellow; c.lineWidth = 7; c.lineCap = 'round';
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + 0.1; c.beginPath(); c.moveTo(Math.cos(a) * 44, Math.sin(a) * 44); c.lineTo(Math.cos(a) * (60 + (i % 2) * 8), Math.sin(a) * (60 + (i % 2) * 8)); c.stroke(); } c.restore();
  c.strokeStyle = KITE11.blue; c.lineWidth = 9; c.lineJoin = 'round'; kitePath11(c); c.stroke(); }
function kiteBack11(c, write = 1) { // the back: the paper seen from behind, the wooden cross, Safa's words in blue felt pen
  kitePath11(c); const g = c.createLinearGradient(110, -130, -110, 150); g.addColorStop(0, '#f8d6cc'); g.addColorStop(1, '#e8aea2'); c.fillStyle = g; c.fill();
  c.strokeStyle = 'rgba(150,40,40,0.25)'; c.lineWidth = 2; kitePath11(c); c.stroke();
  c.strokeStyle = KITE11.blue; c.lineWidth = 9; c.lineJoin = 'round'; kitePath11(c); c.stroke();
  c.lineCap = 'round'; c.strokeStyle = '#6a4424'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -126); c.lineTo(0, 146); c.moveTo(-106, -40); c.lineTo(106, -40); c.stroke();
  c.strokeStyle = '#b8864e'; c.lineWidth = 4; c.beginPath(); c.moveTo(-1, -124); c.lineTo(-1, 144); c.moveTo(-104, -41); c.lineTo(104, -41); c.stroke();
  c.strokeStyle = '#e8e0d0'; c.lineWidth = 3; c.beginPath(); c.moveTo(-8, -48); c.lineTo(8, -32); c.moveTo(8, -48); c.lineTo(-8, -32); c.stroke(); // the string tying the cross
  if (write <= 0) return;
  const lines = [['SAMEDI,', -72, 25], ['AVEC MON', -12, 25], ['GRAND', 22, 27], ['FRÈRE', 56, 27]], total = lines.reduce((n, l) => n + l[0].length, 0); let shown = Math.round(total * clamp(write) * 1.25), k = 0;
  c.fillStyle = KITE11.ink; c.textAlign = 'center'; c.textBaseline = 'middle';
  lines.forEach(([txt, y, sz], li) => { c.font = `700 ${sz}px Lora`; const wd = c.measureText(txt).width; let x = -wd / 2;
    for (const ch of txt) { const cw = c.measureText(ch).width; if (k < shown) { c.save(); c.translate(x + cw / 2, y + Math.sin(k * 1.7) * 1.6); c.rotate(Math.sin(k * 2.3 + li) * 0.08); c.fillText(ch, 0, 0); c.restore(); } x += cw; k++; } });
  const wk = clamp(write * 1.25 - 1) * 4; if (wk <= 0) return; c.save(); c.globalAlpha *= clamp(wk);
  heartS4(c, 0, 82, 9, '#e0303a');
  c.strokeStyle = KITE11.ink; c.lineWidth = 3; c.lineCap = 'round'; // two stick people holding hands (round heads, no face): the big brother and the little sister
  const stick = (x, hy, hr, bh, dress) => { c.beginPath(); c.arc(x, hy, hr, 0, 6.283); c.stroke(); c.beginPath(); c.moveTo(x, hy + hr); if (dress) { c.lineTo(x - 7, hy + hr + bh); c.lineTo(x + 7, hy + hr + bh); c.closePath(); } else c.lineTo(x, hy + hr + bh); c.stroke();
    c.beginPath(); c.moveTo(x - 4, hy + hr + bh); c.lineTo(x - 6, hy + hr + bh + 10); c.moveTo(x + 4, hy + hr + bh); c.lineTo(x + 6, hy + hr + bh + 10); c.stroke(); };
  stick(-13, 100, 6, 16, false); stick(12, 106, 5, 11, true); c.beginPath(); c.moveTo(-13, 112); c.lineTo(-2, 118); c.lineTo(12, 116); c.stroke(); c.restore(); }
function kiteTail11(c, bx, by, s, T, o = {}) { const n = Math.round(9 * (o.tail === undefined ? 1 : o.tail)); if (n < 1) return; T += 100;
  const tA = o.tA || 0, L = 24 * s, wav = (o.wave === undefined ? 1 : o.wave) * 9 * s; let px = bx, py = by; const pts = [[px, py]];
  for (let i = 1; i <= n; i++) { const w = Math.sin(T * 3.2 - i * 0.8) * wav * i / n; px += Math.sin(tA) * L + Math.cos(tA) * w * 0.35; py += Math.cos(tA) * L - Math.sin(tA) * w * 0.35; pts.push([px + Math.cos(tA) * w, py - Math.sin(tA) * w]); }
  c.strokeStyle = '#f4ece0'; c.lineWidth = 2.2 * s; c.lineCap = 'round'; c.beginPath(); pts.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.stroke();
  const cols = [KITE11.yellow, '#3aa0e0', '#5ab85a', '#f07ab0']; pts.forEach(([a, b], i) => { if (i === 0 || i % 2) return; c.save(); c.translate(a, b); c.rotate(Math.sin(T * 4 + i) * 0.4 - tA); c.fillStyle = cols[(i / 2) % 4 | 0];
    c.beginPath(); c.moveTo(0, 0); c.lineTo(-13 * s, -7 * s); c.lineTo(-13 * s, 7 * s); c.closePath(); c.moveTo(0, 0); c.lineTo(13 * s, -7 * s); c.lineTo(13 * s, 7 * s); c.closePath(); c.fill(); c.restore(); }); }
function kiteS11(c, x, y, s, rot = 0, T = 0, o = {}) {
  if (o.glowK > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, 260 * s, '#ffb070', 0.4 * o.glowK); c.restore(); }
  const bx = x - Math.sin(rot) * 150 * s, by = y + Math.cos(rot) * 150 * s;
  if (o.tailFirst !== false) kiteTail11(c, bx, by, s, T, o);
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  if (o.shadow) { c.save(); c.translate(10, 14); c.fillStyle = 'rgba(10,6,4,0.25)'; kitePath11(c); c.fill(); c.restore(); }
  if (o.back) kiteBack11(c, o.write === undefined ? 1 : o.write); else kiteFront11(c, T);
  c.restore(); return [bx, by]; }

// ---------- the football (pentagons), radius r, rotation rot
function ballS11(c, x, y, r, rot = 0, shadowY) { if (shadowY !== undefined) { c.fillStyle = 'rgba(10,6,4,0.28)'; c.beginPath(); c.ellipse(x, shadowY + 2, r * 1.05, r * 0.25, 0, 0, 6.283); c.fill(); }
  c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#b8bcc4'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.fill();
  c.save(); c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.clip(); c.rotate(rot); c.fillStyle = '#1e2026';
  const pent = (cx, cy, rr, a0) => { c.beginPath(); for (let i = 0; i < 5; i++) { const a = a0 + i * 1.2566; c.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } c.closePath(); c.fill(); };
  pent(0, 0, r * 0.34, -1.57); for (let i = 0; i < 5; i++) { const a = -1.57 + 0.628 + i * 1.2566; pent(Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86, r * 0.3, a + 0.628); }
  c.strokeStyle = 'rgba(30,32,38,0.55)'; c.lineWidth = Math.max(1, r * 0.05); for (let i = 0; i < 5; i++) { const a = -1.57 + i * 1.2566; c.beginPath(); c.moveTo(Math.cos(a) * r * 0.34, Math.sin(a) * r * 0.34); c.lineTo(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62); c.stroke(); }
  c.restore(); c.strokeStyle = 'rgba(40,40,50,0.5)'; c.lineWidth = Math.max(1, r * 0.04); c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.stroke(); c.restore(); }
const ballR11 = y => hS1(y) * 0.062; // the ball's radius on the living-room floor (or a lawn using the same depth scale)

// ---------- the people
// Amine: o: everything kidS3 takes + ball ('hand' = under the arm), ballRot, kite (held: { rot, back, glowK }), phone (0..1 screen light)
function amineS11(c, T, o = {}) { const b = kidS3(c, T, AMINE11, SH_AM11, NXS({ ph: 1, k: 1.06 }, o)), d = b.dir || 1, s = b.h / 300 * 0.82, pose = o.pose || 'stand';
  if (pose === 'stand') { const [hx, hy] = kidHand4(b);
    if (o.ball === 'hand') ballS11(c, hx + d * 14 * s, hy - 14 * s, 21 * s, o.ballRot || 0.4);
    if (o.phone !== undefined) phoneS4(c, hx + d * 2 * s, hy - 16 * s, s * 0.5, -d * 0.25, o.phone);
    if (o.kite) kiteS11(c, hx + d * 6 * s, hy - 70 * s, s * 0.62, (o.kite.rot || 0) * d, T, NXS({ tA: 0, wave: 0.4 }, o.kite)); }
  if (pose === 'kneel' && o.kite) { const hx = b.x + d * 62 * s, hy = b.y - 80 * s; kiteS11(c, hx + d * 4 * s, hy - 60 * s, s * 0.6, (o.kite.rot || 0) * d, T, NXS({ tA: 0, wave: 0.3, tail: 0.7 }, o.kite)); c.fillStyle = AMINE11.skin; c.beginPath(); c.ellipse(hx, hy - 2 * s, 8 * s, 7 * s, 0, 0, 6.283); c.fill(); }
  if (pose === 'sit' && o.phone !== undefined) { const hx = b.x + d * 44 * s, hy = b.y - 62 * s; phoneS4(c, hx + d * 4 * s, hy - 22 * s, s * 0.62, -d * 0.35, o.phone); }
  return b; }
// Safa: o: everything girlS8 takes + kite: 'hug' (pressed against her) | 'up' (held up to show it) | 'low' (hanging from her hand) | false; kiteGlow; string ([x, y] of the flying kite: the line goes from her hand)
function safaS11(c, T, o = {}) { const kite = o.kite, pose = o.pose || 'stand';
  const extra = kite === 'up' ? { reach: o.reach === undefined ? 0.85 : o.reach } : kite === 'hug' ? { armUp: 0.22 } : {};
  const b = girlS8(c, T, SAFA11, SH_SF11, NXS({ ph: 2, k: 0.66 }, o, extra)), d = b.dir || 1, s = b.h / 300 * 0.82;
  if (pose === 'stand' && kite) { const [hx, hy] = kidHand4(b), kg = o.kiteGlow || 0;
    if (kite === 'hug') { kiteS11(c, b.x + d * 26 * s, b.y - 168 * s, s * 0.5, d * 0.12, T, { tA: 0, wave: 0.25, tail: 1, glowK: kg }); c.fillStyle = SAFA11.skin; c.beginPath(); c.ellipse(hx - d * 2 * s, hy + 4 * s, 9 * s, 8 * s, 0, 0, 6.283); c.fill(); } // her small hand over the kite
    else if (kite === 'up') kiteS11(c, hx + d * 16 * s, hy - 86 * s, s * 0.52, d * 0.18, T, { tA: -0.1 * d, wave: 0.5, glowK: kg });
    else if (kite === 'low') kiteS11(c, hx + d * 4 * s, hy + 50 * s, s * 0.45, d * 0.5, T, { tA: 0, wave: 0.2, tail: 0.6, glowK: kg }); }
  if (o.string && pose === 'stand') { const [hx, hy] = kidHand4(b); stringS11(c, hx, hy - 4 * s, o.string[0], o.string[1], o.sag === undefined ? 0.12 : o.sag); c.fillStyle = SAFA11.skin; c.beginPath(); c.ellipse(hx, hy, 9 * s, 8 * s, 0, 0, 6.283); c.fill(); }
  return b; }
// the kite line: from the hand (x0, y0) to the kite (x1, y1), a gentle sag
function stringS11(c, x0, y0, x1, y1, sag = 0.12) { const L = Math.hypot(x1 - x0, y1 - y0); c.strokeStyle = 'rgba(250,246,236,0.85)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x0, y0);
  c.quadraticCurveTo((x0 + x1) / 2 + L * sag * 0.3, (y0 + y1) / 2 + L * sag, x1, y1); c.stroke(); }
// Safa asleep on the sofa (lying on her side, head on the left armrest), the kite on her chest
const SLEEP11 = { x: 330, y: 1326 };
function safaSleepS11(c, T, o = {}) { const h = 420, s = h / 300 * 0.82, x = SLEEP11.x, y = SLEEP11.y, br = Math.sin((T + 100) * 1.4) * 1.5 * s;
  fig(c, SAFA11, { x, y, h, dir: 1, t: T + 2, light: 0.9, wind: 0, ink: 0.8, hood: true, pose: 'lie', shadow: false });
  if (o.kite !== false) kiteS11(c, x + 6 * s, y - 64 * s + br, s * 0.42, -1.45, T, { tA: 1.25, wave: 0.15, tail: 0.75, glowK: o.kiteGlow || 0 });
  if (o.arm !== false) { c.fillStyle = SAFA11.robe; c.beginPath(); c.ellipse(x - 10 * s, y - 60 * s + br, 30 * s, 11 * s, -0.15, 0, 6.283); c.fill(); c.fillStyle = SAFA11.skin; c.beginPath(); c.ellipse(x + 20 * s, y - 64 * s + br, 9 * s, 7 * s, 0, 0, 6.283); c.fill(); } // her arm over the kite
  if (o.zz) { const k = o.zz; T += 100; for (let i = 0; i < 3; i++) { const ph = (T * 0.35 + i / 3) % 1; textGlow(c, 'z', x - 120 * s + ph * 40 * s, y - 120 * s - ph * 110 * s - i * 6, `italic 700 ${28 + i * 8}px Lora`, '#e8e0ff', k * Math.sin(ph * Math.PI) * 0.8, '#000', 8); } } }

// ---------- the living room (homeS7) + the pouf under the window, a football on the floor, a throw on the sofa
// o: everything homeS7 takes, plus: pouf (true), ball { x, y } | false, throw (a folded blanket on the sofa arm), items
function poufS11(c, x, y, s = 1) { const w = 120 * s, h = y - POUF11.top; c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(x, y + 2, w * 0.62, 12 * s, 0, 0, 6.283); c.fill();
  const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#7a3e22'); g.addColorStop(0.4, '#c0703e'); g.addColorStop(1, '#6a3420'); c.fillStyle = g;
  c.beginPath(); c.moveTo(x - w / 2, y - h + 8 * s); c.quadraticCurveTo(x - w / 2 - 8 * s, y - h / 2, x - w / 2 + 4 * s, y - 6 * s); c.quadraticCurveTo(x, y + 8 * s, x + w / 2 - 4 * s, y - 6 * s); c.quadraticCurveTo(x + w / 2 + 8 * s, y - h / 2, x + w / 2, y - h + 8 * s); c.closePath(); c.fill();
  c.strokeStyle = '#f2c86a'; c.lineWidth = 3 * s; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x + i * 22 * s, y - h + 14 * s); c.quadraticCurveTo(x + i * 26 * s, y - h / 2, x + i * 22 * s, y - 6 * s); c.stroke(); } // stitched seams
  c.fillStyle = '#d88a50'; c.beginPath(); c.ellipse(x, y - h + 8 * s, w / 2, 14 * s, 0, 0, 6.283); c.fill(); c.strokeStyle = '#f2c86a'; c.beginPath(); c.ellipse(x, y - h + 8 * s, w / 2 - 14 * s, 9 * s, 0, 0, 6.283); c.stroke(); }
function homeS11(c, T, o = {}) { const ext = o.items;
  homeS7(c, T, NXS(o, { items: push => {
    if (o.pouf !== false) push(POUF11.y, () => poufS11(c, POUF11.x, POUF11.y, 1));
    if (o.throw !== false) push(1440, () => { c.fillStyle = '#c8a058'; c.beginPath(); c.roundRect(SOFA.x1 - 62, SOFA.seat - 128, 64, 44, 10); c.fill(); c.strokeStyle = '#8a3a2a'; c.lineWidth = 4; c.beginPath(); c.moveTo(SOFA.x1 - 60, SOFA.seat - 112); c.lineTo(SOFA.x1, SOFA.seat - 112); c.stroke(); });
    if (o.ball) push(o.ball.y, () => ballS11(c, o.ball.x, o.ball.y - ballR11(o.ball.y), ballR11(o.ball.y), 0.3, o.ball.y));
    if (ext) ext(push); } }));
}

// ---------- the park (new set): spring sky and drifting clouds, the far town, a line of trees, the lawn in perspective (mowing stripes), a gravel path,
// two big leafy trees, benches, a lamp post, a small football goal. o: z cx cy shake; tod (0 morning .. 1 late afternoon); goal (true); items; post; dim; tint
const VPP11 = { x: 560, y: 1080 }, YBP11 = 1230; // vanishing point and back edge of the lawn
const hP11 = y => Math.max(30, (y - 1060) * 0.95); // adult height by depth on the lawn
const gxP11 = (x, y) => VPP11.x + (x - VPP11.x) * (y - VPP11.y) / (YBP11 - VPP11.y); // a point drawn at x on the back line, slid to the depth y
function leafyTreeS11(c, x, yb, T, s = 1, seed = 1) { T += 100; const R = rng(SEEDS11 + seed);
  c.fillStyle = 'rgba(20,40,10,0.25)'; c.beginPath(); c.ellipse(x, yb + 4, 190 * s, 30 * s, 0, 0, 6.283); c.fill();
  const g = c.createLinearGradient(x - 36 * s, 0, x + 36 * s, 0); g.addColorStop(0, '#5a4430'); g.addColorStop(0.5, '#8a6a4a'); g.addColorStop(1, '#4a3626'); c.fillStyle = g;
  c.beginPath(); c.moveTo(x - 38 * s, yb); c.quadraticCurveTo(x - 22 * s, yb - 300 * s, x - 26 * s, yb - 520 * s); c.lineTo(x + 24 * s, yb - 520 * s); c.quadraticCurveTo(x + 20 * s, yb - 300 * s, x + 40 * s, yb); c.closePath(); c.fill();
  c.strokeStyle = '#6a5038'; c.lineWidth = 16 * s; c.lineCap = 'round'; [[-160, -700], [150, -740], [-20, -820]].forEach(([ex, ey]) => { c.beginPath(); c.moveTo(x, yb - 480 * s); c.quadraticCurveTo(x + ex * 0.4 * s, yb - 600 * s, x + ex * s, yb + ey * s); c.stroke(); });
  const cols = ['#3e7a34', '#4e8e3c', '#5aa046', '#356a2c', '#6ab04e'];
  for (let i = 0; i < 30; i++) { const a = R() * 6.283, r = Math.sqrt(R()), px = x + Math.cos(a) * r * 280 * s, py = yb - 780 * s + Math.sin(a) * r * 190 * s, rr = (70 + R() * 60) * s, sw = Math.sin(T * 0.9 + i) * 3 * s;
    c.fillStyle = cols[i % cols.length]; c.beginPath(); c.ellipse(px + sw, py, rr, rr * 0.82, 0, 0, 6.283); c.fill(); }
  c.fillStyle = 'rgba(230,255,190,0.16)'; c.beginPath(); c.ellipse(x - 70 * s, yb - 900 * s, 160 * s, 70 * s, -0.3, 0, 6.283); c.fill(); }
function goalS11(c, x0, x1, yb, s = 1) { const h = 210 * s, dp = 70 * s; // a small 5-a-side goal, front posts at x0 / x1 on the line yb, net going back
  c.fillStyle = 'rgba(10,30,10,0.22)'; c.beginPath(); c.moveTo(x0, yb); c.lineTo(x1, yb); c.lineTo(x1 + dp * 0.6, yb - dp); c.lineTo(x0 + dp * 0.6, yb - dp); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 1.5; const bx0 = x0 + dp * 0.6, bx1 = x1 + dp * 0.6, by = yb - dp; // the net
  for (let i = 0; i <= 14; i++) { const q = i / 14; c.beginPath(); c.moveTo(lerp(x0, x1, q), yb - h); c.lineTo(lerp(bx0, bx1, q), by - h * 0.7); c.lineTo(lerp(bx0, bx1, q), by); c.stroke(); }
  for (let j = 0; j <= 8; j++) { const q = j / 8; c.beginPath(); c.moveTo(bx0, by - h * 0.7 * q); c.lineTo(bx1, by - h * 0.7 * q); c.stroke(); c.beginPath(); c.moveTo(x0, yb - h * q); c.lineTo(bx0, by - h * 0.7 * q); c.moveTo(x1, yb - h * q); c.lineTo(bx1, by - h * 0.7 * q); c.stroke(); }
  c.strokeStyle = '#f4f4f0'; c.lineWidth = 8 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, yb); c.lineTo(x0, yb - h); c.lineTo(x1, yb - h); c.lineTo(x1, yb); c.stroke(); }
function lampS11(c, x, yb, s = 1, on = 0) { c.fillStyle = '#2a3430'; c.fillRect(x - 6 * s, yb - 420 * s, 12 * s, 420 * s); c.fillRect(x - 14 * s, yb - 20 * s, 28 * s, 20 * s);
  c.beginPath(); c.moveTo(x - 26 * s, yb - 420 * s); c.lineTo(x + 26 * s, yb - 420 * s); c.lineTo(x + 16 * s, yb - 470 * s); c.lineTo(x - 16 * s, yb - 470 * s); c.closePath(); c.fill();
  c.fillStyle = on ? '#ffe0a0' : '#c8d0c8'; c.fillRect(x - 18 * s, yb - 462 * s, 36 * s, 34 * s); }
function parkS11(c, T, o = {}) { const z = o.z || 1, tod = clamp(o.tod || 0); cam(c, z, o.cx === undefined ? 560 : o.cx, o.cy || 1250, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = mix('#6aa2dc', '#e0a878', tod * 0.4); c.fillRect(0, 0, W, H); c.restore();
  const sg = c.createLinearGradient(0, -2600, 0, 1180); sg.addColorStop(0, mix('#2e6cc0', '#3a5aa0', tod)); sg.addColorStop(0.65, mix('#7ab0e2', '#c8a0a0', tod * 0.6)); sg.addColorStop(1, mix('#d8eaf4', '#f6d0a0', tod)); c.fillStyle = sg; c.fillRect(-1600, -2600, 4600, 3800);
  if (tod > 0.2) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 1700, 700, 700, '#ffc080', 0.25 * tod); c.restore(); }
  [[200, 140, 1.3], [1000, -60, 1.0], [1700, 220, 1.2], [-500, 20, 1.1], [500, -500, 1.6], [1400, -800, 1.4], [-200, -1100, 1.5], [900, -1500, 1.7], [300, -2000, 1.6]].forEach(([x, y, s], i) => cloudS3(c, -1600 + ((x + 1600 + (T + 100) * (5 + i * 1.5)) % 4600), y, s, 0.85 - tod * 0.15));
  skyline(c, -1600, 3000, 1150, 1.0, mix('#9fb2c6', '#a89aa8', tod), SEEDS11 + 1, 0, T);
  const R = rng(SEEDS11 + 2); for (let i = 0; i < 46; i++) { const x = -1600 + i * 100 + R() * 40, r = 70 + R() * 50, yb = 1200 + R() * 20; c.fillStyle = ['#4a7a40', '#3e6e38', '#5a8a48'][i % 3]; // the far line of trees
    c.beginPath(); c.ellipse(x, yb - r * 0.9, r, r * 1.05, 0, 0, 6.283); c.fill(); }
  c.fillStyle = 'rgba(210,230,240,0.25)'; c.fillRect(-1600, 1080, 4600, 140); // haze over the far trees
  const lg = c.createLinearGradient(0, YBP11 - 30, 0, 2700); lg.addColorStop(0, '#8ab858'); lg.addColorStop(0.3, '#6aa244'); lg.addColorStop(1, '#3e7a2e'); c.fillStyle = lg; c.fillRect(-1600, YBP11 - 30, 4600, 1500);
  c.fillStyle = 'rgba(255,255,220,0.07)'; for (let i = -12; i < 14; i += 2) { const x0 = VPP11.x + i * 160; c.beginPath(); c.moveTo(gxP11(x0, YBP11 - 30), YBP11 - 30); c.lineTo(gxP11(x0 + 160, YBP11 - 30), YBP11 - 30); c.lineTo(gxP11(x0 + 160, 2700), 2700); c.lineTo(gxP11(x0, 2700), 2700); c.closePath(); c.fill(); } // mowing stripes
  // the gravel path: from the bottom left, curving to the back on the right
  c.fillStyle = '#d8c8a4'; c.beginPath(); c.moveTo(-1600, 2400); c.bezierCurveTo(-200, 2000, 300, 1500, 1300, YBP11 + 20); c.lineTo(1560, YBP11 + 20); c.bezierCurveTo(800, 1500, 600, 2100, 400, 2700); c.lineTo(-1600, 2700); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(120,100,70,0.3)'; c.lineWidth = 6; c.beginPath(); c.moveTo(-1600, 2400); c.bezierCurveTo(-200, 2000, 300, 1500, 1300, YBP11 + 20); c.stroke();
  const RG = rng(SEEDS11 + 3); c.fillStyle = 'rgba(140,120,90,0.3)'; for (let i = 0; i < 160; i++) { const q = RG(), y = YBP11 + 20 + q * q * 1400, x = lerp(1300, -600, Math.sqrt(q)) + RG() * lerp(260, 1500, q); c.beginPath(); c.arc(x, y, 1.5 + q * 3, 0, 6.283); c.fill(); }
  // tufts and small flowers on the lawn
  const RF = rng(SEEDS11 + 4); for (let i = 0; i < 90; i++) { const q = RF(), y = YBP11 + 10 + q * q * 1300, x = -1400 + RF() * 4000, s = 0.4 + q * 1.4; c.strokeStyle = 'rgba(40,80,20,0.5)'; c.lineWidth = 2 * s; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 4 * s, y - 12 * s); c.moveTo(x, y); c.lineTo(x + 3 * s, y - 14 * s); c.stroke();
    if (i % 4 === 0) { c.fillStyle = ['#ffffff', '#f6d84a', '#f0a0c0'][i % 3]; c.beginPath(); c.arc(x + 2 * s, y - 14 * s, 3 * s, 0, 6.283); c.fill(); } }
  const items = [];
  items.push({ y: 1268, fn: () => leafyTreeS11(c, -260, 1268, T, 0.72, 5) });
  items.push({ y: 1290, fn: () => leafyTreeS11(c, 2050, 1290, T, 0.8, 6) });
  items.push({ y: 1252, fn: () => { benchS3(c, 240, 1252, 0.5); lampS11(c, 420, 1250, 0.5, tod > 0.85 ? 1 : 0); } });
  items.push({ y: 1262, fn: () => benchS3(c, 1540, 1262, 0.52) });
  if (o.goal !== false) items.push({ y: 1380, fn: () => goalS11(c, 1290, 1590, 1380, 0.95) });
  if (o.items) o.items((y, fn) => items.push({ y, fn }));
  items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (tod > 0) { c.fillStyle = `rgba(255,150,70,${0.07 * tod})`; c.fillRect(0, 0, W, H); }
  if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.32 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,12,8,0)'); v.addColorStop(1, `rgba(10,12,8,${0.35 + 0.2 * (o.dim || 0)})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); } }

// ---------- cached blurred backgrounds for the close-ups (never a blur filter drawn every frame)
const _bgS11 = {};
function blurBgS11(key, fn, px = 16) { if (_bgS11[key]) return _bgS11[key]; const a = document.createElement('canvas'); a.width = W; a.height = H; const ac = a.getContext('2d'); fn(ac);
  const b = document.createElement('canvas'); b.width = W; b.height = H; const bc = b.getContext('2d'); bc.filter = `blur(${px}px)`; bc.drawImage(a, 0, 0); bc.filter = 'none'; return (_bgS11[key] = b); }
const BG11 = { day: () => blurBgS11('day', cc => homeS11(cc, 2, { z: 2.3, cx: 930, cy: 1060, sun: 0.5, clock: 150 }), 18),
  dusk: () => blurBgS11('dusk', cc => homeS11(cc, 2, { z: 2.3, cx: 930, cy: 1060, sun: 1.05, clock: 300 }), 18),
  night: () => blurBgS11('night', cc => homeS11(cc, 2, { z: 2.4, cx: 380, cy: 1180, sun: 2, clock: 560, lamp: 1.3 }), 20),
  noon: () => blurBgS11('noon', cc => homeS11(cc, 2, { z: 2.4, cx: 420, cy: 1100, sun: 0.25, clock: 5 }), 20) };

// a child's hand (back of the hand toward us) coming from below with its sleeve: x, y = the knuckles; ang; grip 0 open .. 1 closed
function handS11(c, x, y, s, ang, P, grip = 1) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); const sk = P.skin, skD = mix(sk, '#000000', 0.22);
  c.fillStyle = P.robe; c.beginPath(); c.moveTo(-46, 70); c.lineTo(46, 70); c.lineTo(64, 520); c.lineTo(-64, 520); c.closePath(); c.fill(); c.fillStyle = mix(P.robe, '#000000', 0.3); c.fillRect(-48, 62, 96, 22);
  c.fillStyle = sk; c.beginPath(); c.roundRect(-36, -30, 72, 100, 28); c.fill();
  [-24, -8, 8, 24].forEach((fx, i) => { c.fillStyle = i % 2 ? sk : mix(sk, '#000000', 0.06); c.beginPath(); c.roundRect(fx - 8, -30 - lerp(54, 26, grip) + Math.abs(i - 1.5) * 5, 16, lerp(58, 34, grip), 8); c.fill(); });
  c.fillStyle = skD; c.save(); c.translate(-34, 20); c.rotate(-0.9 + 0.5 * grip); c.beginPath(); c.roundRect(-9, -48, 18, 50, 9); c.fill(); c.restore();
  c.fillStyle = 'rgba(255,235,210,0.22)'; c.beginPath(); c.ellipse(0, 4, 20, 30, 0, 0, 6.283); c.fill(); c.restore(); }

// ---------- close-up: the kite held in two hands (or lying), over a blurred room. o: bg ('day' | 'dusk' | 'night' | 'noon'); flip 0..1 (turned over: front -> back); write 0..1; glow; hands (P = whose sleeves: AMINE11 | SAFA11 | false); z cx cy; dim; rot
function kiteCloseS11(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(BG11[o.bg || 'day'](), 0, 0); c.fillStyle = o.bg === 'night' ? 'rgba(10,12,30,0.35)' : 'rgba(20,14,10,0.12)'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1220);
  const X = 540, Y = 1180, S = 3.1, fl = clamp(o.flip || 0), sx = Math.cos(Math.PI * fl), back = sx < 0, rot = (o.rot || 0) + 0.06 * Math.sin(Math.PI * fl);
  if (o.glow > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, X, Y, 760, back ? '#ffe0b0' : '#ffb070', 0.32 * o.glow); c.restore(); }
  kiteTail11(c, X + Math.sin(-rot) * 150 * S * 0.3, Y + 150 * S, S * 0.85, T, { tA: 0.15, wave: 0.6, tail: 0.6 });
  c.save(); c.translate(X, Y); c.rotate(rot); c.scale(Math.max(0.02, Math.abs(sx)), 1); c.scale(S, S);
  c.save(); c.translate(8, 14); c.fillStyle = 'rgba(10,6,4,0.3)'; kitePath11(c); c.fill(); c.restore();
  if (back) kiteBack11(c, o.write === undefined ? 1 : o.write); else kiteFront11(c, T);
  if (Math.abs(sx) < 0.98) { c.fillStyle = `rgba(0,0,0,${0.25 * (1 - Math.abs(sx))})`; kitePath11(c); c.fill(); } // the paper darkens as it turns
  c.restore();
  if (o.hands) { const ex = 110 * S * Math.abs(sx), ey = -40 * S; [[-1, -0.5], [1, 0.5]].forEach(([sd, a]) => { const px = X + Math.cos(rot) * sd * ex - Math.sin(rot) * ey, py = Y + Math.sin(rot) * sd * ex + Math.cos(rot) * ey;
    handS11(c, px + sd * 20, py + 30, 1.0, -sd * 0.6, o.hands, 0.85); }); }
  if (o.sparkle) sparkle(c, T, X, Y - 200, 9, 420, SEEDS11 + 9, o.sparkle);
  c.setTransform(1, 0, 0, 1, 0, 0); if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.32 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,6,4,0)'); v.addColorStop(1, 'rgba(10,6,4,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- close-up: Amine's phone, the group « Les gars » (football). o: n (messages that arrive 0..3), vib (the phone buzzes), z; seen (Amine's « J'arrive ! » typed 0..1)
function chatS11(c, T, o = {}) { const z = o.z || 1, vb = o.vib ? Math.sin((T + 100) * 70) * 7 * o.vib : 0;
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(BG11.noon(), 0, 0); c.fillStyle = 'rgba(14,10,24,0.3)'; c.fillRect(0, 0, W, H); c.translate(540 + vb, 1200); c.scale(z, z); c.translate(-540, -1200);
  const px = 540, py = 1180, pw = 640, ph = 1160; c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.roundRect(px - pw / 2 + 16, py - ph / 2 + 20, pw, ph, 70); c.fill();
  c.fillStyle = '#16181e'; c.beginPath(); c.roundRect(px - pw / 2, py - ph / 2, pw, ph, 70); c.fill();
  const sx = px - pw / 2 + 22, sy = py - ph / 2 + 22, sw = pw - 44, sh = ph - 44; c.save(); c.beginPath(); c.roundRect(sx, sy, sw, sh, 52); c.clip();
  c.fillStyle = '#e8eef0'; c.fillRect(sx, sy, sw, sh);
  c.fillStyle = 'rgba(80,110,120,0.07)'; for (let y = sy; y < sy + sh; y += 60) for (let x = sx + ((y / 60) % 2) * 30; x < sx + sw; x += 60) { c.beginPath(); c.arc(x, y, 8, 0, 6.283); c.fill(); }
  c.fillStyle = '#1e5a8a'; c.fillRect(sx, sy, sw, 150); ballS11(c, sx + 80, sy + 92, 38, 0.2);
  c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff'; c.font = '700 38px Lora'; c.fillText('Les gars du foot', sx + 140, sy + 78); c.font = '500 24px Lora'; c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillText('Yanis, Rayan, Ilyès, toi', sx + 140, sy + 116);
  const bub = (x, y, w, h, mine, k) => { c.save(); const p = ease(clamp(k)); c.globalAlpha *= clamp(k * 2); c.translate(mine ? x + w : x, y + h); c.scale(0.6 + 0.4 * p, 0.6 + 0.4 * p); c.translate(mine ? -(x + w) : -x, -(y + h));
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.beginPath(); c.roundRect(x + 3, y + 5, w, h, 26); c.fill(); c.fillStyle = mine ? '#cfe8ff' : '#ffffff'; c.beginPath(); c.roundRect(x, y, w, h, 26); c.fill(); return () => c.restore(); };
  const msgs = [['Yanis', '#c8501e', 'Match de foot à 14 h !'], ['Rayan', '#2a8a4a', 'T\'es là, Amine ?'], ['Ilyès', '#7a3aa8', 'On t\'attend au parc']], n = o.n || 0;
  msgs.forEach(([who, col, txt], i) => { const k = clamp(n - i); if (k <= 0) return; const y = sy + 190 + i * 150, end = bub(sx + 26, y, 470, 126, false, k);
    c.fillStyle = col; c.font = '700 26px Lora'; c.fillText(who, sx + 52, y + 34); c.fillStyle = '#1e1e26'; c.font = '600 36px Lora'; c.fillText(txt, sx + 52, y + 84); end();
    c.font = '500 20px Lora'; c.fillStyle = '#7a8a90'; c.globalAlpha = k; c.fillText('12:0' + (i + 2), sx + 420, y + 112); c.globalAlpha = 1; });
  c.fillStyle = '#f2f4f6'; c.fillRect(sx, sy + sh - 120, sw, 120); c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(sx + 24, sy + sh - 96, sw - 140, 72, 36); c.fill(); c.fillStyle = '#1e5a8a'; c.beginPath(); c.arc(sx + sw - 62, sy + sh - 60, 38, 0, 6.283); c.fill();
  c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(sx + sw - 76, sy + sh - 76); c.lineTo(sx + sw - 42, sy + sh - 60); c.lineTo(sx + sw - 76, sy + sh - 44); c.closePath(); c.fill();
  const tp = clamp(o.seen || 0), msg = 'J\'arrive !'; if (tp > 0) { c.fillStyle = '#1e1e26'; c.font = '500 34px Lora'; c.fillText(msg.slice(0, Math.round(msg.length * tp)), sx + 52, sy + sh - 60); if (Math.sin((T + 100) * 8) > 0) c.fillRect(sx + 56 + c.measureText(msg.slice(0, Math.round(msg.length * tp))).width, sy + sh - 78, 3, 36); }
  else { c.fillStyle = '#9aa4aa'; c.font = 'italic 500 30px Lora'; c.fillText('Message', sx + 52, sy + sh - 60); }
  c.restore(); c.fillStyle = '#16181e'; c.beginPath(); c.roundRect(px - 70, py - ph / 2 + 30, 140, 30, 15); c.fill();
  // Amine's hand holding the phone (fingers on the left edge, thumb on the right), his khaki sleeve
  const sk = AMINE11.skin; [0, 1, 2].forEach(i => { const fy = py + 250 + i * 86; c.fillStyle = mix(sk, '#000000', 0.15); c.beginPath(); c.roundRect(px - pw / 2 - 40, fy - 30, 78, 58, 28); c.fill(); c.fillStyle = mix(sk, '#ffffff', 0.25); c.beginPath(); c.ellipse(px - pw / 2 + 22, fy, 12, 16, 0, 0, 6.283); c.fill(); });
  c.fillStyle = sk; c.beginPath(); c.ellipse(px + pw / 2 + 4, py + 300, 40, 90, -0.3, 0, 6.283); c.fill();
  c.fillStyle = AMINE11.robe; c.beginPath(); c.moveTo(px - pw / 2 - 60, H + 300); c.lineTo(px - pw / 2 - 40, py + 470); c.quadraticCurveTo(px, py + 420, px + pw / 2 + 60, py + 380); c.lineTo(px + pw / 2 + 120, H + 300); c.closePath(); c.fill();
  c.fillStyle = sk; c.beginPath(); c.ellipse(px + 40, py + ph / 2 + 10, 300, 90, -0.08, Math.PI, 0); c.fill();
  if (o.vib) { c.strokeStyle = `rgba(255,255,255,${0.6 * o.vib})`; c.lineWidth = 6; c.lineCap = 'round'; [-1, 1].forEach(d => { for (let k = 0; k < 2; k++) { c.beginPath(); c.arc(px + d * (pw / 2 + 30 + k * 26), py - 360, 30 + k * 16, d > 0 ? -0.6 : Math.PI - 0.6, d > 0 ? 0.6 : Math.PI + 0.6); c.stroke(); } }); }
  c.restore();
  const v = c.createRadialGradient(W / 2, H * 0.6, H * 0.3, W / 2, H * 0.6, H * 0.8); v.addColorStop(0, 'rgba(10,4,2,0)'); v.addColorStop(1, 'rgba(10,4,2,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- close-up: the kite high in the sky (for the verse): sky, clouds, the kite, its line going down out of the frame. o: z; dim; glow
function skyKiteS11(c, T, o = {}) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a62b4'); g.addColorStop(0.7, '#7ab0e0'); g.addColorStop(1, '#cfe2f0'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
  cam(c, o.z || 1, 540, 960);
  [[100, 300, 1.6], [800, 650, 1.3], [300, 1200, 2.0], [900, 1500, 1.7], [-200, 1700, 1.5]].forEach(([x, y, s], i) => cloudS3(c, -600 + ((x + 600 + (T + 100) * (14 + i * 4)) % 2300), y, s, 0.8));
  const kx = 620 + Math.sin((T + 100) * 0.9) * 22, ky = 1000 + Math.sin((T + 100) * 1.3) * 18, rot = 0.25 + 0.08 * Math.sin((T + 100) * 1.1);
  stringS11(c, kx - Math.sin(rot) * 20, ky + 40, 160, 2300, -0.05);
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, kx, ky, 520, '#fff0c0', 0.3 * o.glow); c.restore(); }
  kiteS11(c, kx, ky, 2.0, rot, T, { tA: 0.45 + 0.1 * Math.sin((T + 100) * 1.7), wave: 1.4, tail: 1 });
  c.setTransform(1, 0, 0, 1, 0, 0); if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.32 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,12,20,0)'); v.addColorStop(1, 'rgba(10,12,20,0.4)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- the hero frame (first and last image): the setting sun in the window, Safa standing on the pouf, her kite hugged, the clock at five
const HERO11 = { z: 1.45, cx: 930, cy: 1190, sun: 1.02, clock: 300, lamp: 0.6 };
const safaPoufS11 = (c, T, o = {}) => push => push(POUF11.y + 0.5, () => safaS11(c, T, NXS({ x: POUF11.x - 6, y: POUF11.top + 2, h: sH11(POUF11.y), dir: 1, kite: 'hug' }, o)));
function heroS11(c, T, o = {}) { homeS11(c, T, NXS(HERO11, { items: safaPoufS11(c, T, o.s || {}) }, o)); }
function hookTextsS11(c, a) { if (a <= 0) return; quoteS4(c, 'IL AVAIT PROMIS', 'À SA PETITE SŒUR…', a, 260, 84, 84, 1); seriesTagS11(c, a); }
