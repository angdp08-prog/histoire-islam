
// =====================================================================================================================
// ---------- série « Mises en situation », épisode 6 : le voisin — « Tu peux m'aider ? » (An-Nisa 36 ; Bukhari 6014, Muslim 2624)
// Bilal (12: rust jacket, dark trousers, navy school bag, wireless earbuds — never white), his neighbour Madame Simone (80: camel coat,
// lavender headscarf, a cane) and Bilal's mother (teal abaya, dark hijab). Everybody is faceless. No prophet is shown; the Prophet ﷺ is
// only named. Invented story (said on screen), lesson from the Qur'an.
// Central set: the stairwell of the block of flats, drawn as a cutaway (ground-floor hall + five floors, zigzag flights), revisited from
// the hall to the fifth floor. Promise / recurring motif: the flowered shopping bag (and what is at the bottom of it: a packet of madeleines).
// Second motif: the cane on the steps (« toc… toc… »), and the painted floor numbers that count the floors.
const SEEDS6 = 5600;
const BILAL6 = { robe: '#b4582e', wrap: '#5a2a16', inner: '#2a2f3e', trim: '#e8c86a', band: '#e8c86a', skin: '#a8714f', child: true, agal: false };
const SH_BI = { col: '#3a4258', sole: '#e4ded2', accent: '#e8c86a', lace: '#e8e2d6', tab: '#e8c86a' };
const SIMONE6 = { robe: '#a6835e', wrap: '#8a7aae', inner: '#4e4660', trim: '#6e5a44', band: '#6e5a44', skin: '#d4ae94', covered: true, agal: false };
const MERE6 = { robe: '#2e6a6a', wrap: '#2a2434', inner: '#b8c4c0', trim: '#d8b070', band: '#d8b070', skin: '#b07a58', covered: true, agal: false };
const BAGCOL6 = '#2e4a72';

// ---------- the stairwell geometry (world units). Floor k: landing top FY6(k) (right part, x LR0..LR1); half-landing HY6(k) (left, x HL0..HL1).
// Front flight F(k): (LR0, FY6(k)) up-left to (HL1, HY6(k)). Back flight B(k): (HL1, HY6(k)) up-right to (LR0, FY6(k+1)), against the wall.
const LV6 = 600, FY6 = k => 1700 - k * LV6, HY6 = k => FY6(k) - LV6 / 2;
const LR0 = 600, LR1 = 1680, HL0 = -360, HL1 = 160, NST6 = 12, RISE6 = 25, RUN6 = (LR0 - HL1) / (NST6 - 1);
const SLAB6 = 42;
// feet line on a flight (half a riser above the line joining the nosings, so feet sit on the treads)
const fLine6 = (k, x) => FY6(k) - clamp((LR0 - x) / (LR0 - HL1)) * (LV6 / 2) - 11;
const bLine6 = (k, x) => HY6(k) - clamp((x - HL1) / (LR0 - HL1)) * (LV6 / 2) - 11;
const ONL6 = 10; // feet are drawn this much above the front edge of a landing (inside its top band)
// a walking path through the stairwell: list of [x, y, layer] points ('F' front, 'B' back, 'L' landing); returns position at a distance
function pathPts6(pts) { const segs = []; let L = 0; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); segs.push({ a, b, l, L0: L }); L += l; } return { segs, L }; }
function pathAt6(P, d) { d = clamp(d, 0, P.L); let s = P.segs[P.segs.length - 1]; for (const g of P.segs) if (d <= g.L0 + g.l) { s = g; break; }
  const k = s.l ? (d - s.L0) / s.l : 1, x = lerp(s.a[0], s.b[0], k); let y = lerp(s.a[1], s.b[1], k);
  const ly = s.b[2]; if (typeof ly === 'object') y = ly.f(x); // on a flight: follow the step line exactly
  return { x, y, dir: s.b[0] < s.a[0] ? -1 : 1, layer: ly && ly.layer ? ly.layer : 'L', done: d >= P.L }; }
const onF6 = k => ({ layer: 'F', f: x => fLine6(k, x) }), onB6 = k => ({ layer: 'B', f: x => bLine6(k, x) });
// from landing k (at x0) down to the landing below… or up: helpers for the usual routes
function routeUp6(k, x0) { return pathPts6([[x0, FY6(k) - ONL6], [LR0 + 10, FY6(k) - ONL6], [HL1 - 4, HY6(k) - ONL6, onF6(k)], [HL1 - 150, HY6(k) - ONL6], [HL1 + 4, HY6(k) - ONL6], [LR0 - 4, FY6(k + 1) - ONL6, onB6(k)], [LR0 + 60, FY6(k + 1) - ONL6]]); }

function seriesTagS6(c, a) { textGlow(c, 'MISES EN SITUATION  ·  ÉPISODE 6', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }

// ---------- objects
// the flowered shopping bag. (x, y) = middle of its base on the ground; hang: (x, y) = the hand, the bag hangs below it. glowK: the promise glow
function bagS6(c, x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); if (o.rot) c.rotate(o.rot);
  if (o.hang) c.translate(0, 172); // handles top at the hand
  if (o.glowK) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -90, 170, '#ffd890', 0.35 * o.glowK); c.restore(); }
  if (!o.hang) { c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(4, 2, 76, 10, 0, 0, 6.283); c.fill(); }
  // what sticks out: a baguette, leek leaves, a bottle of milk (+ the corner of the packet at the bottom, unseen)
  c.save(); c.translate(-30, -120); c.rotate(-0.25); c.fillStyle = '#d0904a'; c.beginPath(); c.roundRect(-9, -70, 18, 90, 9); c.fill(); c.strokeStyle = '#f4d090'; c.lineWidth = 2.5; for (let j = 0; j < 2; j++) { c.beginPath(); c.moveTo(-4, -58 + j * 22); c.lineTo(5, -62 + j * 22); c.stroke(); } c.restore();
  c.fillStyle = '#4a8a3a'; [[18, -0.2], [30, 0.25], [24, 0.05]].forEach(([lx, r]) => { c.save(); c.translate(lx, -120); c.rotate(r); c.beginPath(); c.moveTo(-7, 6); c.quadraticCurveTo(-10, -50, 0, -78); c.quadraticCurveTo(10, -50, 7, 6); c.closePath(); c.fill(); c.restore(); });
  c.fillStyle = '#f2efe8'; c.beginPath(); c.roundRect(44, -150, 26, 44, 5); c.fill(); c.fillStyle = '#3a7ac8'; c.fillRect(44, -138, 26, 12); c.fillStyle = '#e8e4dc'; c.fillRect(50, -160, 14, 12);
  // the bag: navy canvas, trapezoid, flowers, handles
  const g = c.createLinearGradient(-70, 0, 70, 0); g.addColorStop(0, mix(BAGCOL6, '#000000', 0.25)); g.addColorStop(0.55, BAGCOL6); g.addColorStop(1, mix(BAGCOL6, '#ffffff', 0.12));
  c.fillStyle = g; c.beginPath(); c.moveTo(-58, -132); c.lineTo(58, -132); c.lineTo(68, -4); c.quadraticCurveTo(0, 4, -68, -4); c.closePath(); c.fill();
  const R = rng(SEEDS6 + 3); const pet = ['#f2a0b8', '#f6d070', '#ffffff', '#e87a6a'];
  for (let i = 0; i < 11; i++) { const fx = -52 + R() * 104, fy = -120 + R() * 108, pr = 7 + R() * 5, pc = pet[i % 4]; c.fillStyle = pc; for (let p = 0; p < 5; p++) { const a = p * 1.2566 + i; c.beginPath(); c.arc(fx + Math.cos(a) * pr, fy + Math.sin(a) * pr, pr * 0.62, 0, 6.283); c.fill(); }
    c.fillStyle = '#f6c453'; c.beginPath(); c.arc(fx, fy, pr * 0.45, 0, 6.283); c.fill(); c.fillStyle = '#5a9a5a'; c.beginPath(); c.ellipse(fx + pr * 1.3, fy + pr * 0.9, pr * 0.7, pr * 0.3, 0.6, 0, 6.283); c.fill(); }
  c.strokeStyle = mix(BAGCOL6, '#000000', 0.35); c.lineWidth = 3; c.beginPath(); c.moveTo(-58, -128); c.lineTo(58, -128); c.stroke();
  c.strokeStyle = mix(BAGCOL6, '#000000', 0.2); c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(-36, -130); c.quadraticCurveTo(-30, -176, 0, -176); c.quadraticCurveTo(30, -176, 36, -130); c.stroke();
  c.restore(); }
// the packet of madeleines: cellophane, five shell cakes, a red ribbon, the kraft label « Pour Bilal ». (x, y) = centre; 200 x 120 units
function madeleineS6(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s);
  const g = c.createLinearGradient(0, -40, 0, 40); g.addColorStop(0, '#f2c070'); g.addColorStop(1, '#c8843a'); c.fillStyle = g;
  c.strokeStyle = '#a8662a'; c.lineWidth = 2;
  for (let i = 0; i < 4; i++) { const mx = -66 + i * 44; c.beginPath(); c.moveTo(mx - 24, 26); c.quadraticCurveTo(mx - 26, -26, mx, -32); c.quadraticCurveTo(mx + 26, -26, mx + 24, 26); c.quadraticCurveTo(mx, 34, mx - 24, 26); c.fill();
    for (let r = -2; r <= 2; r++) { c.beginPath(); c.moveTo(mx + r * 3, 24); c.lineTo(mx + r * 9, -22); c.stroke(); } }
  c.fillStyle = 'rgba(235,245,255,0.28)'; c.beginPath(); c.roundRect(-104, -50, 208, 100, 14); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 3; c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.45)'; c.beginPath(); c.moveTo(-80, -48); c.lineTo(-50, -48); c.lineTo(-84, 48); c.lineTo(-100, 48); c.closePath(); c.fill();
  c.fillStyle = '#c8303a'; c.fillRect(-104, -6, 208, 12); c.beginPath(); c.ellipse(-12, -2, 22, 12, 0.5, 0, 6.283); c.ellipse(12, -2, 22, 12, -0.5, 0, 6.283); c.fill();
  c.save(); c.translate(56, 30); c.rotate(-0.12); c.fillStyle = '#d8b484'; c.beginPath(); c.moveTo(-50, -20); c.lineTo(40, -20); c.lineTo(52, 0); c.lineTo(40, 20); c.lineTo(-50, 20); c.closePath(); c.fill();
  c.fillStyle = '#3a2a1a'; c.font = 'italic 600 20px Lora'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Pour Bilal', -4, 1); c.restore();
  c.restore(); }
// a little rotation helper: point (px, py) turned around (ox, oy) by ang
const rotP6 = (px, py, ox, oy, ang) => { const cs = Math.cos(ang), sn = Math.sin(ang); return [ox + (px - ox) * cs - (py - oy) * sn, oy + (px - ox) * sn + (py - oy) * cs]; };

// ---------- the people
// Bilal: school bag on his back, earbuds (buds), bags (the two shopping bags hang from both hands), packet (madeleines in the near hand)
function bilalS6(c, T, o = {}) { const y = o.y, h = o.h || 300, d = o.dir || 1, s = h / 300 * 0.82;
  const walking = o.walk !== undefined && o.walk !== null, S = walking ? Math.sin(o.walk * 6.283) : 0, lg = o.lean || 0;
  // the far-hand bag first (behind the body)
  if (o.bags && (o.pose || 'stand') === 'stand') { const [fx, fy] = rotP6(o.x - d * (46 - S * 15) * s, y - 116 * s, o.x, y, lg * d); bagS6(c, fx, fy, s * 0.62, { hang: 1, rot: d * 0.04 }); }
  const b = kidS3(c, T, BILAL6, SH_BI, NXS({ ph: 6, bag: o.schoolBag === false ? undefined : '#2a3c5a', h }, o, { k: undefined }));
  const hd = (o.pose || 'stand') === 'sit' ? -192 : -268, [hx, hy] = rotP6(o.x, y + hd * s, o.x, y, lg * d);
  if (o.buds !== false && (o.buds === undefined || o.buds > 0)) { const ex = hx - d * 15 * s, ey = hy + 3 * s; c.save(); c.globalAlpha *= o.buds === undefined ? 1 : clamp(o.buds); c.fillStyle = '#f4f4f0'; c.beginPath(); c.ellipse(ex, ey, 4.6 * s, 5.6 * s, 0, 0, 6.283); c.fill(); c.fillRect(ex - 1.6 * s, ey + 3 * s, 3.2 * s, 10 * s);
    c.fillStyle = 'rgba(60,60,70,0.45)'; c.beginPath(); c.arc(ex + d * 1.5 * s, ey - 1 * s, 1.8 * s, 0, 6.283); c.fill(); c.restore(); }
  if (o.bags && (o.pose || 'stand') === 'stand') { const [nx, ny] = kidHand4(NXS(b, { reach: o.reach || 0, armUp: o.armUp || 0 })), [px, py] = rotP6(o.walk != null && !o.reach && !o.armUp ? nx + d * S * 15 * s : nx, ny, o.x, y, lg * d); bagS6(c, px, py + 4 * s, s * 0.62, { hang: 1, rot: -d * 0.04, glowK: o.bagGlow || 0 }); }
  if (o.packet) { const [nx, ny] = kidHand4(b), [px, py] = rotP6(nx, ny, o.x, y, lg * d); madeleineS6(c, px + d * 26 * s, py - 20 * s, s * 0.42); }
  return b; }
// grown-ups (same as adultS5, with a hook drawn inside the lean)
function adultS6(c, T, base, o, ph, extra) { const y = o.y, h = o.h || 290, d = o.dir || 1;
  const b = NXS({ x: o.x, y, h, dir: d, t: T + ph, light: 1, wind: 0, ink: 0.8, hood: !!base.covered, pose: o.pose || 'stand', walk: o.walk, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua });
  const draw = () => { if (extra && extra.before) extra.before(b); fig(c, base, b); if (extra && extra.after) extra.after(b); };
  if (o.lean) lean(c, o.x, y, o.lean * d, draw); else draw(); return b; }
function caneS6(c, x0, y0, x1, y1, s) { c.save(); c.lineCap = 'round'; c.strokeStyle = '#3a2416'; c.lineWidth = 7 * s; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
  c.strokeStyle = '#6a4a2e'; c.lineWidth = 2.5 * s; c.beginPath(); c.moveTo(x0 + 1.5 * s, y0); c.lineTo(x1 + 1.5 * s, y1 - 8 * s); c.stroke();
  const a = Math.atan2(y1 - y0, x1 - x0);
  c.fillStyle = '#1a1410'; c.save(); c.translate(x1, y1); c.rotate(a - 1.57); c.fillRect(-5 * s, -12 * s, 10 * s, 12 * s); c.restore(); c.restore(); }
function crookS6(c, x, y, s, d) { c.save(); c.strokeStyle = '#3a2416'; c.lineWidth = 7 * s; c.lineCap = 'round'; c.beginPath(); c.arc(x + d * 9 * s, y, 9 * s, Math.PI, 0, d < 0); c.stroke(); c.restore(); }
// Madame Simone: a little bent; the cane in the near hand (in front of her) when the hand is free, in the far hand (behind) when she reaches;
// sitting: the cane leans against the step beside her
function simoneS6(c, T, o = {}) { const oo = NXS({ lean: 0.07, h: 268 }, o), d = oo.dir || 1, s = oo.h / 300, sit = (oo.pose || 'stand') === 'sit';
  const busy = oo.reach || oo.armUp || oo.dua || oo.packet, walking = oo.walk !== undefined && oo.walk !== null, S = walking ? Math.sin(oo.walk * 6.283) : 0;
  const tipY = oo.tipY === undefined ? oo.y : oo.tipY;
  const b = adultS6(c, T, SIMONE6, oo, 9, {
    before: bb => { if (sit) { caneS6(c, bb.x - d * 70 * s, bb.y - 150 * s, bb.x - d * 110 * s, bb.y + (oo.sitCane || 0), s); crookS6(c, bb.x - d * 70 * s, bb.y - 150 * s, s, -d); }
      else if (busy && oo.cane !== false) { const hx = bb.x - d * (46 - S * 15) * s, hy = bb.y - 114 * s; caneS6(c, hx, hy, hx - d * 24 * s, tipY, s); crookS6(c, hx, hy - 2 * s, s, d); } },
    after: bb => { if (!sit && !busy && oo.cane !== false) { const hx = bb.x + d * (48 + S * 15) * s, hy = bb.y - 110 * s; caneS6(c, hx, hy, hx + d * 22 * s, tipY + 2, s); crookS6(c, hx, hy - 2 * s, s, d);
      c.fillStyle = SIMONE6.skin; c.beginPath(); c.ellipse(hx, hy + 2 * s, 8 * s, 10 * s, 0, 0, 6.283); c.fill(); } } });
  if (oo.packet) { const [nx, ny] = handOf(b), [px, py] = rotP6(nx, ny, oo.x, oo.y, (oo.lean || 0) * d); madeleineS6(c, px + d * 50 * s, py - 8 * s, s * 0.5); c.fillStyle = SIMONE6.skin; c.beginPath(); c.ellipse(px, py - 2 * s, 9 * s, 11 * s, 0, 0, 6.283); c.fill(); c.fillStyle = mix(SIMONE6.robe, '#000000', 0.15); c.beginPath(); c.ellipse(px - d * 12 * s, py + 2 * s, 9 * s, 12 * s, 0, 0, 6.283); c.fill(); }
  return b; }
function mereS6(c, T, o = {}) { return adultS6(c, T, MERE6, NXS({ h: 292 }, o), 4); }
// floating music notes by Bilal's ear (k = how much music)
function notesS6(c, T, x, y, k, s = 1) { if (k <= 0) return; T += 100; for (let i = 0; i < 4; i++) { const ph = (T * 0.45 + i * 0.25) % 1, nx = x + Math.sin(ph * 6 + i) * 26 * s + i * 12 * s, ny = y - ph * 150 * s;
  c.save(); c.globalAlpha = k * Math.sin(ph * Math.PI) * 0.85; c.fillStyle = '#e8f0ff'; c.font = `700 ${Math.round(34 * s)}px Lora`; c.textAlign = 'center'; c.fillText(i % 2 ? '♪' : '♫', nx, ny); c.restore(); } }
// « TOC » popping by the cane tip (k: 0..1 life of the pop)
function tocS6(c, x, y, k, size = 72, rot = -0.1) { if (k <= 0 || k >= 1) return; const p = 1 + 0.3 * Math.max(0, 1 - k * 4), a = Math.min(1, k * 6) * (1 - seg(k, 0.6, 1));
  c.save(); c.translate(x, y - k * 40); c.scale(p, p); c.rotate(rot); textGlow(c, 'TOC', 0, 0, `800 ${size}px Lora`, '#fff0d8', a, '#000', 18); c.restore(); }

// ---------- the stairwell (central set): cutaway of the building, the hall on the ground floor and five floors.
// o: z cx cy shake; back(push) = people on the back flights (drawn behind the front flights); items(push) = everybody else (sorted by y);
// openA / openB = { k, v } (a flat door opens: A = Bilal's family, B = Madame Simone, on floor k), lamps (0..1, the time-switch light),
// dim, tint, post, sun (afternoon light through the windows)
function wallS6(c, k, x0, x1) { // the wall of one storey (from the slab under floor k+1 down to the floor k)
  const top = FY6(k + 1) + SLAB6, bot = FY6(k);
  const g = c.createLinearGradient(0, top, 0, bot); g.addColorStop(0, '#e4d6bc'); g.addColorStop(1, '#d6c4a4'); c.fillStyle = g; c.fillRect(x0, top, x1 - x0, bot - top);
  // the dado (lower part of the wall, darker paint) follows the floor on the landings and the flights
  c.fillStyle = '#6e8a7a'; c.beginPath(); c.moveTo(x0, bot); c.lineTo(x0, HY6(k) - 150); c.lineTo(HL1, HY6(k) - 150); c.lineTo(LR0, FY6(k + 1) - 150 > top ? FY6(k + 1) - 150 : top); c.lineTo(LR0, bot - 150); c.lineTo(x1, bot - 150); c.lineTo(x1, bot); c.closePath(); c.fill();
  c.strokeStyle = '#4a6456'; c.lineWidth = 5; c.beginPath(); c.moveTo(LR0, bot - 150); c.lineTo(x1, bot - 150); c.moveTo(x0, HY6(k) - 150); c.lineTo(HL1, HY6(k) - 150); c.stroke(); }
function doorS6(c, x, y, open, num, col = '#7a4a2e', mat) { const w = 170, hh = 330; // a flat's front door on the back wall, (x, y) = bottom-left
  c.fillStyle = '#5a4a3a'; c.fillRect(x - 12, y - hh - 12, w + 24, hh + 12); // frame
  if (open > 0) { const g = c.createLinearGradient(0, y - hh, 0, y); g.addColorStop(0, '#ffe2a8'); g.addColorStop(1, '#e8b878'); c.fillStyle = g; c.fillRect(x, y - hh, w, hh);
    c.fillStyle = 'rgba(120,70,40,0.35)'; c.fillRect(x + w * 0.55, y - hh + 40, w * 0.3, 140); // a picture in the flat
    c.fillStyle = 'rgba(90,50,30,0.25)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.lineTo(x + w, y - 30); c.lineTo(x, y - 30); c.fill(); }
  const ow = w * (1 - 0.82 * ease(clamp(open))); // the leaf turns inwards (it narrows towards the hinge on the left)
  const dg = c.createLinearGradient(x, 0, x + ow, 0); dg.addColorStop(0, mix(col, '#000000', 0.15)); dg.addColorStop(1, mix(col, '#ffffff', 0.08)); c.fillStyle = dg; c.fillRect(x, y - hh, ow, hh);
  if (ow > 60) { c.strokeStyle = mix(col, '#000000', 0.3); c.lineWidth = 3; c.strokeRect(x + ow * 0.14, y - hh + 30, ow * 0.72, 120); c.strokeRect(x + ow * 0.14, y - hh + 180, ow * 0.72, 120);
    c.fillStyle = '#d8b060'; c.beginPath(); c.arc(x + ow * 0.86, y - 160, 8, 0, 6.283); c.fill(); c.fillRect(x + ow * 0.86 - 4, y - 160, 22 * ow / w, 6); // handle
    c.fillStyle = '#2a2018'; c.beginPath(); c.arc(x + ow * 0.5, y - hh + 22, 4, 0, 6.283); c.fill(); // peephole
    c.fillStyle = '#e8d8a8'; c.fillRect(x + ow * 0.5 - 18, y - hh + 160, 36, 16); c.fillStyle = '#3a2a1a'; c.font = '700 12px Lora'; c.textAlign = 'center'; c.fillText(num, x + ow * 0.5, y - hh + 172); }
  if (open > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x + w / 2, y - 60, 220, '#ffcf8a', 0.22 * open); c.restore(); }
  c.fillStyle = mat || '#6a3a2a'; c.beginPath(); c.moveTo(x - 4, y + 2); c.lineTo(x + w + 4, y + 2); c.lineTo(x + w - 6, y - 12); c.lineTo(x + 6, y - 12); c.closePath(); c.fill(); }
function liftS6(c, x, y, k, broken = true) { const w = 190, hh = 320; // the lift doors (brushed steel), the floor display, the « EN PANNE » sign
  c.fillStyle = '#4a4a52'; c.fillRect(x - 16, y - hh - 16, w + 32, hh + 16);
  const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#9aa0a8'); g.addColorStop(0.5, '#c8ccd2'); g.addColorStop(1, '#8a9098'); c.fillStyle = g; c.fillRect(x, y - hh, w, hh);
  c.strokeStyle = '#5a5e66'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + w / 2, y - hh); c.lineTo(x + w / 2, y); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 2; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(x + i * 30, y - hh + 10); c.lineTo(x + i * 30 + 6, y - 10); c.stroke(); }
  c.fillStyle = '#1a1a20'; c.fillRect(x + w / 2 - 30, y - hh - 60, 60, 34); c.fillStyle = broken ? '#ff5a4a' : '#7af0a8'; c.font = '700 24px Lora'; c.textAlign = 'center'; c.fillText(broken ? '—' : String(k), x + w / 2, y - hh - 34);
  c.fillStyle = '#3a3a42'; c.fillRect(x + w + 24, y - 190, 26, 50); c.fillStyle = '#b8bcc4'; c.beginPath(); c.arc(x + w + 37, y - 165, 7, 0, 6.283); c.fill(); // call button
  if (broken) { c.save(); c.translate(x + w / 2, y - 200); c.rotate(-0.04); c.fillStyle = 'rgba(20,10,6,0.25)'; c.fillRect(-58, -36, 120, 82); c.fillStyle = '#fbf8ee'; c.fillRect(-62, -40, 120, 82);
    c.fillStyle = '#d8d0b8'; c.fillRect(-20, -46, 40, 12); // the tape
    c.fillStyle = '#c8282a'; c.font = '800 24px Lora'; c.fillText('EN', -2, -6); c.fillText('PANNE', -2, 22); c.fillStyle = 'rgba(40,40,40,0.5)'; c.fillRect(-46, 30, 88, 3); c.restore(); } }
function lampS6(c, x, y, on) { c.fillStyle = '#d8d4cc'; c.fillRect(x - 3, y, 6, 14); c.fillStyle = on > 0.5 ? '#fff6dc' : '#cfcac0'; c.beginPath(); c.ellipse(x, y + 26, 34, 20, 0, 0, 6.283); c.fill();
  if (on > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y + 60, 300, '#ffe2a8', 0.18 * on); c.restore(); } }
function switchS6(c, x, y) { c.fillStyle = '#e8e4dc'; c.fillRect(x - 14, y - 18, 28, 36); c.fillStyle = '#ff9a3a'; c.beginPath(); c.arc(x, y, 6, 0, 6.283); c.fill(); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, 26, '#ff9a3a', 0.5); c.restore(); }
function winS6(c, x0, y0, x1, y1, T, sun) { // a stairwell window: afternoon sky over the roofs of the town
  c.fillStyle = '#e8e2d4'; c.fillRect(x0 - 14, y0 - 14, x1 - x0 + 28, y1 - y0 + 34);
  const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#7aa8d8'); g.addColorStop(1, '#f2d8b0'); c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, y1 - y0);
  const R = rng(SEEDS6 + Math.round(y0)); c.fillStyle = '#8a8aa0'; for (let x = x0; x < x1; x += 34 + R() * 30) { const hh = 40 + R() * 90; c.fillRect(x, y1 - hh, 30 + R() * 26, hh); }
  c.fillStyle = 'rgba(255,255,255,0.8)'; c.beginPath(); c.ellipse(x0 + (x1 - x0) * 0.3 + ((T * 3) % 60), y0 + 50, 46, 14, 0, 0, 6.283); c.fill();
  c.fillStyle = '#e8e2d4'; c.fillRect((x0 + x1) / 2 - 5, y0, 10, y1 - y0); c.fillRect(x0, (y0 + y1) / 2 - 5, x1 - x0, 10);
  c.fillStyle = 'rgba(255,255,255,0.18)'; c.beginPath(); c.moveTo(x0 + 20, y0); c.lineTo(x0 + 70, y0); c.lineTo(x0 + 20, y1); c.lineTo(x0, y1); c.lineTo(x0, y0 + 40); c.fill();
  if (sun) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, (x0 + x1) / 2, y1 + 120, 300, '#ffd8a0', 0.14 * sun); c.restore(); } }
function numS6(c, x, y, k) { c.save(); c.fillStyle = 'rgba(74,100,86,0.9)'; c.font = '800 96px Lora'; c.textAlign = 'center'; c.fillText(k === 0 ? 'RDC' : String(k), x, y); c.font = '700 30px Lora'; if (k > 0) c.fillText(k === 1 ? 'er' : 'e', x + 48, y - 50); c.restore(); }
// a flight of steps: from (xa, ya) to (xb, yb) (xa > xb: going up to the left), NST6 risers; front = lighter + the railing is drawn later
function flightS6(c, xa, ya, xb, yb, front) { const n = NST6, run = (xb - xa) / (n - 1), rise = (yb - ya) / n; // run < 0 when going left; rise < 0 (up)
  const top = front ? '#c8bca8' : '#a89c88', face = front ? '#9a8e7a' : '#7e735f', soff = front ? '#b4a890' : '#8e836e';
  // the slab under the steps
  const sx = xa + Math.sign(xb - xa) * 70; c.fillStyle = soff; c.beginPath(); c.moveTo(xa, ya); c.lineTo(sx, ya); c.lineTo(xb, yb + SLAB6 + 4); c.lineTo(xb, yb); c.closePath(); c.fill();
  // the steps (risers + treads), drawn as a staircase polygon
  c.fillStyle = face; c.beginPath(); c.moveTo(xa, ya); let x = xa, y = ya;
  for (let i = 1; i <= n; i++) { y = ya + rise * i; c.lineTo(x, y); if (i < n) { x = xa + run * i; c.lineTo(x, y); } }
  c.lineTo(xb, yb + SLAB6 + 4); c.lineTo(sx, ya); c.closePath(); c.fill();
  // treads: a lighter top band on each step, nosing line
  x = xa; for (let i = 1; i < n; i++) { const yy = ya + rise * i, x2 = xa + run * i; c.fillStyle = top; c.fillRect(Math.min(x, x2), yy, Math.abs(x2 - x), 7); c.fillStyle = 'rgba(40,30,20,0.25)'; c.fillRect(Math.min(x, x2), yy + 7, Math.abs(x2 - x), 2); x = x2; }
  c.strokeStyle = 'rgba(40,30,20,0.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(sx, ya); c.lineTo(xb, yb + SLAB6 + 4); c.stroke(); }
function railS6(c, xa, ya, xb, yb, h = 150) { // the iron railing of a front flight: handrail + balusters (in front of the people)
  const n = NST6, run = (xb - xa) / (n - 1), rise = (yb - ya) / n;
  c.save(); c.strokeStyle = 'rgba(48,40,36,0.92)'; c.lineWidth = 4; for (let i = 0; i < n - 1; i++) { const x = xa + run * (i + 0.5), yb2 = ya + rise * (i + 1); c.beginPath(); c.moveTo(x, yb2); c.lineTo(x, yb2 - h + rise * 0.5); c.stroke(); }
  c.strokeStyle = '#5a3a24'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(xa + 4, ya - h - 2); c.lineTo(xb, yb - h + 2); c.stroke();
  c.strokeStyle = 'rgba(255,220,170,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(xa + 4, ya - h - 6); c.lineTo(xb, yb - h - 2); c.stroke(); c.restore(); }
function landRailS6(c, xa, xb, y, h = 150) { c.save(); c.strokeStyle = 'rgba(48,40,36,0.92)'; c.lineWidth = 4; for (let x = xa + 20; x < xb; x += 36) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.stroke(); }
  c.strokeStyle = '#5a3a24'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(xa, y - h); c.lineTo(xb, y - h); c.stroke(); c.restore(); }
function slabS6(c, x0, x1, y, k) { // a landing: top band (tiles), concrete edge
  c.fillStyle = k === 0 ? '#cfc4b0' : '#c2b49c'; c.fillRect(x0, y - 22, x1 - x0, 22);
  c.strokeStyle = 'rgba(90,70,50,0.25)'; c.lineWidth = 2; for (let x = x0 - ((x0 % 60) + 60) % 60; x < x1; x += 60) { c.beginPath(); c.moveTo(x, y - 22); c.lineTo(x - 14, y); c.stroke(); }
  c.fillStyle = '#8a7e6a'; c.fillRect(x0, y, x1 - x0, SLAB6); c.fillStyle = 'rgba(30,20,10,0.25)'; c.fillRect(x0, y + SLAB6 - 8, x1 - x0, 8); }
function hallS6(c, T, o) { const y = FY6(0); // ground floor: mailboxes, lift, the entrance door (daylight), a bike under the stairs
  // mailboxes
  c.fillStyle = '#5a6470'; c.fillRect(640, y - 330, 280, 190); for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) { const bx = 650 + q * 54, by = y - 320 + r * 44; c.fillStyle = '#8a94a0'; c.fillRect(bx, by, 48, 38); c.fillStyle = '#2a2e34'; c.fillRect(bx + 8, by + 8, 32, 5); c.fillStyle = '#e8e2d4'; c.fillRect(bx + 10, by + 22, 26, 8); }
  liftS6(c, 1020, y, 0, true);
  // the entrance door: glass, afternoon light from the street
  const dx = 1380, dw = 230, dh = 380; c.fillStyle = '#3a3e44'; c.fillRect(dx - 14, y - dh - 14, dw + 28, dh + 14);
  const g = c.createLinearGradient(0, y - dh, 0, y); g.addColorStop(0, '#bcd8ee'); g.addColorStop(0.6, '#f4dcb4'); g.addColorStop(1, '#c8b494'); c.fillStyle = g; c.fillRect(dx, y - dh, dw, dh);
  c.fillStyle = 'rgba(120,110,100,0.5)'; c.fillRect(dx, y - 120, dw, 120); c.fillStyle = '#3a3e44'; c.fillRect(dx + dw / 2 - 4, y - dh, 8, dh); c.fillRect(dx, y - 200, dw, 8);
  c.fillStyle = 'rgba(255,255,255,0.25)'; c.beginPath(); c.moveTo(dx + 20, y - dh); c.lineTo(dx + 70, y - dh); c.lineTo(dx + 20, y - 210); c.lineTo(dx, y - 210); c.closePath(); c.fill();
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, dx + dw / 2, y - 60, 380, '#ffe0b0', 0.25); c.restore();
  c.fillStyle = '#4a3a30'; c.fillRect(dx - 10, y - 14, dw + 20, 14);
  // under the stairs: a bike and a pram (dark)
  c.save(); c.globalAlpha = 0.85; c.strokeStyle = '#2a2a30'; c.lineWidth = 6; [[250, 1640], [390, 1640]].forEach(([wx, wy]) => { c.beginPath(); c.arc(wx, wy, 44, 0, 6.283); c.stroke(); });
  c.beginPath(); c.moveTo(250, 1640); c.lineTo(310, 1580); c.lineTo(390, 1640); c.moveTo(310, 1580); c.lineTo(370, 1580); c.lineTo(390, 1640); c.moveTo(300, 1560); c.lineTo(330, 1560); c.moveTo(370, 1580); c.lineTo(366, 1554); c.stroke(); c.restore();
  // notices board
  c.fillStyle = '#b8946a'; c.fillRect(1250, y - 340, 90, 120); c.fillStyle = '#f4efe4'; c.fillRect(1260, y - 330, 34, 44); c.fillRect(1300, y - 320, 30, 40); c.fillRect(1262, y - 276, 60, 46); }
function stairsS6(c, T, o = {}) { const z = o.z || 1, cx = o.cx === undefined ? 600 : o.cx, cy = o.cy || 1400;
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#2a2420'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, cx, cy, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  const vy0 = cy - H / 2 / z - 60, vy1 = cy + H / 2 / z + 60, X0 = -900, X1 = 2300;
  const floors = []; for (let k = 0; k <= 5; k++) if (FY6(k) + SLAB6 > vy0 && FY6(k + 1) < vy1) floors.push(k);
  const lampOn = o.lamps === undefined ? 1 : o.lamps;
  // walls, windows, numbers, lamps, doors
  floors.forEach(k => { wallS6(c, k, X0, X1);
    const wy = k < 5 ? HY6(k) : FY6(5); winS6(c, -300, wy - 470, -40, wy - 190, T, o.sun === undefined ? 1 : o.sun);
    if (k > 0) { numS6(c, 1560, FY6(k) - 280, k); switchS6(c, 1560, FY6(k) - 190); } else { numS6(c, 780, FY6(0) - 380, 0); switchS6(c, 962, FY6(0) - 190); }
    lampS6(c, 1100, FY6(k + 1) + SLAB6, lampOn); if (k < 5) lampS6(c, -170, HY6(k + 1) + SLAB6, lampOn);
    // the wooden handrail on the wall along the back flight B(k)
    if (k < 5) { c.strokeStyle = '#6a4a2e'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(HL1 + 10, HY6(k) - 150); c.lineTo(LR0 - 10, FY6(k + 1) - 150); c.stroke(); }
    if (k === 0) hallS6(c, T, o); else {
      const oa = o.openA && o.openA.k === k ? o.openA.v : 0, ob = o.openB && o.openB.k === k ? o.openB.v : 0;
      doorS6(c, 700, FY6(k) - 18, oa, `${k}1`, '#7a4a2e'); liftS6(c, 1000, FY6(k) - 18, k, true); doorS6(c, 1290, FY6(k) - 18, ob, `${k}2`, '#5a3a4a', k === 5 ? '#8a4a5a' : undefined);
      if (k === 5) { c.fillStyle = '#b8643a'; c.beginPath(); c.moveTo(1488, FY6(5) - 16); c.lineTo(1532, FY6(5) - 16); c.lineTo(1526, FY6(5) - 62); c.lineTo(1494, FY6(5) - 62); c.closePath(); c.fill(); // Madame Simone's plant
        c.fillStyle = '#4a8a4a'; for (let i = 0; i < 7; i++) { c.beginPath(); c.ellipse(1510 + Math.cos(i * 1.3) * 24, FY6(5) - 84 - Math.sin(i * 2.1) * 16, 20, 9, i, 0, 6.283); c.fill(); } }
    } });
  // the top floor ceiling (roof slab)
  if (floors.includes(5)) { c.fillStyle = '#8a7e6a'; c.fillRect(X0, FY6(6) - 200, X1 - X0, 200 + SLAB6); }
  // back flights and the people on them
  floors.forEach(k => { if (k < 5) flightS6(c, HL1, HY6(k), LR0, FY6(k + 1), false); });
  if (o.back) { const bl = []; o.back((y, fn) => bl.push({ y, fn })); bl.sort((a, b) => a.y - b.y).forEach(it => it.fn()); }
  // landings, half-landings, front flights
  floors.forEach(k => { slabS6(c, k === 0 ? X0 : LR0 - 40, X1, FY6(k), k); if (k < 5) { slabS6(c, X0, HL1, HY6(k), k); flightS6(c, LR0, FY6(k), HL1, HY6(k), true); } });
  if (floors.includes(0)) { const y0 = FY6(0); // the hall floor seen in front of the cutaway: tiles in perspective, fading into the dark
    const fg = c.createLinearGradient(0, y0, 0, y0 + 900); fg.addColorStop(0, '#c4b8a2'); fg.addColorStop(0.45, '#8a7e6a'); fg.addColorStop(1, '#2e2620'); c.fillStyle = fg; c.fillRect(X0, y0, X1 - X0, 900);
    c.strokeStyle = 'rgba(70,56,40,0.28)'; c.lineWidth = 3; for (let i = -30; i < 40; i++) { c.beginPath(); c.moveTo(600 + i * 60, y0); c.lineTo(600 + i * 150, y0 + 900); c.stroke(); }
    let yy = y0; for (let r = 0; r < 9; r++) { yy += 20 + r * 14; c.beginPath(); c.moveTo(X0, yy); c.lineTo(X1, yy); c.stroke(); }
    c.fillStyle = 'rgba(30,20,12,0.25)'; c.fillRect(X0, y0, X1 - X0, 6); }
  // the building's cut walls at both ends
  c.fillStyle = '#6a6056'; c.fillRect(X0 - 400, vy0, 400 + (-360 - X0), vy1 - vy0); c.fillRect(LR1, vy0, X1 + 400 - LR1, vy1 - vy0);
  c.strokeStyle = 'rgba(40,30,24,0.4)'; c.lineWidth = 3; for (let y = Math.floor(vy0 / 60) * 60; y < vy1; y += 60) { c.beginPath(); c.moveTo(-420, y); c.lineTo(-360, y + 60); c.moveTo(LR1, y); c.lineTo(LR1 + 60, y + 60); c.stroke(); }
  c.fillStyle = '#4e463e'; c.fillRect(-372, vy0, 12, vy1 - vy0); c.fillRect(LR1, vy0, 12, vy1 - vy0);
  // people on landings and front flights, then the railings in front of them
  const items = []; if (o.items) o.items((y, fn) => items.push({ y, fn })); items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
  floors.forEach(k => { if (k < 5) railS6(c, LR0, FY6(k), HL1, HY6(k)); if (k > 0) landRailS6(c, LR0 - 40, LR0 + 110, FY6(k)); });
  // afternoon light from the windows, ambient warmth
  c.save(); c.globalCompositeOperation = 'lighter'; floors.forEach(k => glow(c, -170, HY6(k) - 300, 520, '#ffe0b0', 0.1 * (o.sun === undefined ? 1 : o.sun))); c.restore();
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.32 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,6,4,0)'); v.addColorStop(1, `rgba(10,6,4,${0.42 + 0.2 * (o.dim || 0)})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); } }

// ---------- blurred backgrounds, drawn once into a cache (no blur filter per frame)
const _bgS6 = {};
function blurBgS6(key, fn, px = 14) { if (_bgS6[key]) return _bgS6[key]; const a = document.createElement('canvas'); a.width = W; a.height = H; const ac = a.getContext('2d'); fn(ac);
  const b = document.createElement('canvas'); b.width = W; b.height = H; const bc = b.getContext('2d'); bc.filter = `blur(${px}px)`; bc.drawImage(a, 0, 0); bc.filter = 'none'; return (_bgS6[key] = b); }
const BG6 = { hall: () => blurBgS6('hall', cc => stairsS6(cc, 2, { z: 2.0, cx: 900, cy: 1500 })), top: () => blurBgS6('top', cc => stairsS6(cc, 2, { z: 2.0, cx: 1250, cy: FY6(5) - 200 })),
  steps: () => blurBgS6('steps', cc => stairsS6(cc, 2, { z: 2.4, cx: 300, cy: HY6(2) - 150 }), 18) };

// ---------- close-up: the flowered bag on the floor (o: z cx cy, glowK, bg 'hall' | 'top', pull (0..1: the packet comes out of the bag, held by
// an old hand), hand (false: no hand), dim, shake)
function oldHandS6(c, x, y, s, ang, sleeve = SIMONE6.robe, skin = SIMONE6.skin) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  c.fillStyle = mix(sleeve, '#000000', 0.1); c.beginPath(); c.moveTo(-60, 260); c.lineTo(60, 260); c.lineTo(48, 70); c.lineTo(-44, 70); c.closePath(); c.fill(); // the coat sleeve
  c.fillStyle = mix(sleeve, '#000000', 0.3); c.fillRect(-46, 66, 94, 18);
  c.fillStyle = skin; c.beginPath(); c.roundRect(-34, -20, 68, 96, 26); c.fill(); // back of the hand
  [-24, -8, 8, 24].forEach((fx, i) => { c.beginPath(); c.roundRect(fx - 8, -64 + Math.abs(i - 1.5) * 6, 16, 60, 8); c.fill(); });
  c.save(); c.translate(-36, 30); c.rotate(-0.7); c.beginPath(); c.roundRect(-9, -50, 18, 54, 9); c.fill(); c.restore();
  c.strokeStyle = hexA(mix(skin, '#000000', 0.35), 0.5); c.lineWidth = 1.5; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-22 + i * 14, 10); c.quadraticCurveTo(-20 + i * 14, 40, -24 + i * 15, 66); c.stroke(); } // veins and wrinkles
  [-24, -8, 8, 24].forEach(fx => { c.beginPath(); c.moveTo(fx - 6, -34); c.lineTo(fx + 6, -34); c.moveTo(fx - 5, -18); c.lineTo(fx + 5, -18); c.stroke(); });
  c.restore(); }
function bagCloseS6(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(o.bg === 'top' ? BG6.top() : BG6.hall(), 0, 0); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1150, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  // the floor tiles in the foreground (seen a little from above)
  const fg = c.createLinearGradient(0, 1500, 0, 2300); fg.addColorStop(0, '#b8ac96'); fg.addColorStop(1, '#8a7e6a'); c.fillStyle = fg; c.beginPath(); c.moveTo(-600, 1500); c.lineTo(1700, 1500); c.lineTo(1700, 2400); c.lineTo(-600, 2400); c.fill();
  c.strokeStyle = 'rgba(70,56,40,0.3)'; c.lineWidth = 3; for (let i = -10; i < 12; i++) { c.beginPath(); c.moveTo(540 + i * 120, 1500); c.lineTo(540 + i * 260, 2400); c.stroke(); } [1560, 1660, 1800, 1990, 2240].forEach(y => { c.beginPath(); c.moveTo(-600, y); c.lineTo(1700, y); c.stroke(); });
  const pull = ease(clamp(o.pull || 0)), bx = 540, by = 1720, s = 3.4;
  bagS6(c, bx, by, s, { glowK: o.glowK || 0 });
  if (pull > 0) { const py = lerp(by - 130 * s, by - 250 * s - 120, pull), px = bx + 10;
    c.save(); c.beginPath(); c.rect(-600, -1000, 2400, by - 128 * s + 1000 + (pull > 0.35 ? 3000 : 0)); c.clip(); // inside the bag at first
    madeleineS6(c, px, py, 2.3); if (o.hand !== false) oldHandS6(c, px + 150, py + 40, 2.1, -0.55); c.restore();
    if (o.glowK) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, px, py, 380, '#ffd890', 0.3 * o.glowK * pull); c.restore(); } }
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.32 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.6, H * 0.22, W / 2, H * 0.6, H * 0.72); v.addColorStop(0, 'rgba(10,6,8,0)'); v.addColorStop(1, 'rgba(10,6,8,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- close-up: the cane and the old shoes on the steps, side view (o: step = steps climbed (continuous: the climb is smooth between
// two strikes), z, cy, dim, stop (she stays put), toc = [times of strikes, scene-relative] with t)
function shoeOldS6(c, x, y, s, lift = 0) { c.save(); c.translate(x, y - lift); c.scale(s, s);
  c.fillStyle = '#4e4660'; c.beginPath(); c.moveTo(-26, -150); c.lineTo(22, -150); c.lineTo(20, -30); c.lineTo(-22, -30); c.closePath(); c.fill(); // stocking under the hem
  c.fillStyle = '#c8a890'; c.fillRect(-20, -60, 38, 34);
  const g = c.createLinearGradient(0, -40, 0, 0); g.addColorStop(0, '#6a4a34'); g.addColorStop(1, '#3a2618'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-30, -2); c.lineTo(-28, -36); c.quadraticCurveTo(0, -46, 30, -34); c.quadraticCurveTo(66, -30, 74, -10); c.lineTo(74, -2); c.closePath(); c.fill();
  c.fillStyle = '#1e140c'; c.fillRect(-32, -4, 108, 6); c.fillRect(-30, -2, 22, 4);
  c.fillStyle = 'rgba(255,230,200,0.25)'; c.beginPath(); c.ellipse(36, -30, 20, 5, -0.2, 0, 6.283); c.fill(); c.restore(); }
function caneCloseS6(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(BG6.steps(), 0, 0); c.fillStyle = 'rgba(30,24,20,0.25)'; c.fillRect(0, 0, W, H); c.restore();
  const st = o.step || 0, RS = 150, TS = 260; // big steps: rise, tread (going up to the left)
  const camX = 540 - st * TS * 0.9, camY = (o.cy || 1250) - st * RS * 0.9; cam(c, z, camX, camY);
  // the wall (dado) and the steps
  c.fillStyle = '#6e8a7a'; c.beginPath(); c.moveTo(1600, 900); for (let i = -3; i < 16; i++) c.lineTo(900 - i * TS, 900 - i * RS); c.lineTo(900 - 16 * TS, 3600); c.lineTo(1600, 3600); c.closePath(); c.fill();
  c.strokeStyle = '#4a6456'; c.lineWidth = 8; c.beginPath(); for (let i = -3; i < 16; i++) { const x = 900 - i * TS, y = 900 - i * RS; i === -3 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
  c.fillStyle = '#9a8e7a'; c.beginPath(); c.moveTo(1600, 1500 + 3 * RS); for (let i = -3; i < 16; i++) { const x = 900 - i * TS, y = 1500 - i * RS; c.lineTo(x, y); c.lineTo(x, y - RS); c.lineTo(x - TS, y - RS); } c.lineTo(900 - 16 * TS, 3600); c.lineTo(1600, 3600); c.closePath(); c.fill();
  for (let i = -3; i < 16; i++) { const x = 900 - i * TS, y = 1500 - (i + 1) * RS; c.fillStyle = '#c8bca8'; c.fillRect(x - TS, y, TS, 18); c.fillStyle = 'rgba(40,30,20,0.3)'; c.fillRect(x - TS, y + 18, TS, 5); c.fillStyle = 'rgba(40,30,20,0.18)'; c.fillRect(x - 8, y + 23, 8, RS - 23); }
  // one step per cycle: the cane goes up first (strike at f = 0.18), then the leading foot, then the other foot joins it on the same tread
  const n = Math.floor(st), f = st - n, tread = i => [900 - i * TS - TS * 0.55, 1500 - (i + 1) * RS];
  const [ax, ay] = tread(n), [bx, by] = tread(n + 1);
  const fA = ease(seg(f, 0.22, 0.58)), fB = ease(seg(f, 0.62, 0.98)), fc = ease(seg(f, 0, 0.18));
  const pA = [lerp(ax - 40, bx - 40, fA), lerp(ay, by, fA) - Math.sin(fA * Math.PI) * 70], pB = [lerp(ax + 34, bx + 34, fB), lerp(ay, by, fB) - Math.sin(fB * Math.PI) * 70];
  // the hem of the coat above the feet
  const hx = (pA[0] + pB[0]) / 2, hy = Math.min(pA[1], pB[1]) - 200; c.fillStyle = mix(SIMONE6.robe, '#000000', 0.12); c.beginPath(); c.moveTo(hx - 120, hy - 1400); c.lineTo(hx + 120, hy - 1400); c.lineTo(hx + 180, hy); c.quadraticCurveTo(hx, hy + 22, hx - 180, hy); c.closePath(); c.fill();
  c.strokeStyle = SIMONE6.trim; c.lineWidth = 5; c.beginPath(); c.moveTo(hx - 176, hy - 4); c.quadraticCurveTo(hx, hy + 18, hx + 176, hy - 4); c.stroke();
  c.strokeStyle = 'rgba(0,0,0,0.14)'; c.lineWidth = 5; [-90, -20, 60, 120].forEach(dx => { c.beginPath(); c.moveTo(hx + dx * 0.6, hy - 1300); c.quadraticCurveTo(hx + dx * 0.8, hy - 600, hx + dx, hy + 4); c.stroke(); }); // folds
  shoeOldS6(c, pB[0], pB[1], 1.3); shoeOldS6(c, pA[0], pA[1], 1.3);
  const tipX = lerp(ax - 150, bx - 150, fc), tipY = lerp(ay, by, fc) - Math.sin(fc * Math.PI) * 90; caneS6(c, tipX + 110, tipY - 1000, tipX, tipY, 2.4);
  if (o.post) o.post(c, tipX, tipY);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.32 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.58, H * 0.22, W / 2, H * 0.58, H * 0.72); v.addColorStop(0, 'rgba(10,6,8,0)'); v.addColorStop(1, 'rgba(10,6,8,0.62)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }
// screen position of the cane tip for a given step value (same maths as above), to place the « TOC »
function caneTipS6(st, z = 1, cy = 1250) { const n = Math.floor(st), f = st - n, TS = 260, RS = 150, fc = ease(seg(f, 0, 0.18)), tx = lerp(900 - n * TS - TS * 0.55 - 150, 900 - (n + 1) * TS - TS * 0.55 - 150, fc), ty = lerp(1500 - (n + 1) * RS, 1500 - (n + 2) * RS, fc);
  return [W / 2 + (tx - (540 - st * TS * 0.9)) * z, H / 2 + (ty - (cy - st * RS * 0.9)) * z]; }

// ---------- the hero frame (first and last image): the hall, Madame Simone by her two bags asking for help, Bilal already on the stairs
const HERO6 = { z: 1.22, cx: 640, cy: 1420 }, SIMH = { x: 880, y: FY6(0) - ONL6 }, BILH = { x: 470 };
const heroItemsS6 = (c, T, o = {}) => push => { const by = fLine6(0, BILH.x);
  push(SIMH.y + 1, () => { bagS6(c, SIMH.x + 120, SIMH.y + 4, 0.72, { glowK: o.glow === undefined ? 0.8 : o.glow }); bagS6(c, SIMH.x + 210, SIMH.y + 8, 0.7, {}); });
  push(SIMH.y, () => simoneS6(c, T, NXS(SIMH, { dir: -1, reach: 0.55, lean: 0.06 }, o.s || {})));
  push(by, () => bilalS6(c, T, NXS({ x: BILH.x, y: by, dir: -1, walk: o.walk === undefined ? 0.3 : o.walk, lean: 0.08 }, o.b || {}))); };
function heroS6(c, T, o = {}) { if (o.b && o.b.x !== undefined) o = NXS(o, { b: NXS(o.b, { y: fLine6(0, o.b.x) }) }); stairsS6(c, T, NXS(HERO6, { items: heroItemsS6(c, T, o) }, o)); }
function hookTextsS6(c, a) { if (a <= 0) return; quoteS4(c, 'IL A FAIT SEMBLANT', 'DE NE PAS L\'ENTENDRE…', a, 260, 80, 80, 1); seriesTagS6(c, a); }
