
// =====================================================================================================================
// ---------- série « Mises en situation », épisode 9 : la jalousie — « Pourquoi c'est toujours lui ? » (An-Nisa 32 ; Sahih Muslim 2963)
// A family of today, all faceless: Hiba (12, mauve cardigan, dark teal hijab — never white), her little brother Ilyan (8, forest-green
// sweatshirt, short hair), their father (brown jacket, grey qamis, short beard). No prophet is shown; the Prophet ﷺ is only named.
// Invented story (said on screen), lesson from the Qur'an.
// Sets: the living room of S01 / S07 (the new red bike with its ribbon), the stairwell hall of S06 (Hiba's old blue bike, central set,
// visited three times), the street of S03 at dusk (Ilyan rides round and round; at the end, both ride side by side).
// Promise / recurring motif: the small golden bell on the red handlebar… which ends up on Hiba's old blue bike.
const SEEDS9 = 5900;
const HIBA9 = { robe: '#8a5a8a', wrap: '#1e4a4e', inner: '#2e3440', trim: '#e8c86a', band: '#e8c86a', skin: '#b07a58', child: true, covered: true, agal: false };
const ILYAN9 = { robe: '#2f6a52', wrap: '#1e3a2e', inner: '#2a2e3a', trim: '#f2c14e', band: '#f2c14e', skin: '#b07a58', child: true, agal: false };
const PAPA9 = { robe: '#6a4a34', wrap: '#3a281c', inner: '#a8a49a', trim: '#c8a070', band: '#c8a070', skin: '#9a6a4c', agal: false };
const SH_HI9 = { col: '#4a3a5a', sole: '#ece6da', accent: '#e8c86a', lace: '#f4efe6', tab: '#e8c86a' };
const SH_IL9 = { col: '#e8e4dc', sole: '#d8d2c6', accent: '#2f6a52', lace: '#ffffff', tab: '#c8343a' };
const RED9 = '#c8303a', BLUE9 = '#4a6a9a', GOLD9 = '#e8b84a';

function seriesTagS9(c, a) { textGlow(c, 'MISES EN SITUATION  ·  ÉPISODE 9', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }

// ---------- the golden bell (side view: clamp + dome + lever). x, y = where it clamps on the bar; r = radius of the dome; glowK = it shines; ring 0..1 = the lever is pressed
function bellS9(c, x, y, r, glowK = 0, ring = 0, d = 1) { c.save(); c.translate(x, y); c.scale(d, 1);
  if (glowK > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -r * 0.6, r * 4.2, '#ffd870', 0.45 * glowK); c.restore(); }
  c.fillStyle = '#8a8a92'; c.fillRect(-r * 0.25, -r * 0.35, r * 0.5, r * 0.6); // the clamp around the bar
  const g = c.createLinearGradient(-r, -r * 1.6, r, -r * 0.2); g.addColorStop(0, '#fff2b8'); g.addColorStop(0.45, GOLD9); g.addColorStop(1, '#9a6a1a');
  c.fillStyle = g; c.beginPath(); c.moveTo(-r, -r * 0.35); c.quadraticCurveTo(-r * 0.98, -r * 1.55, 0, -r * 1.6); c.quadraticCurveTo(r * 0.98, -r * 1.55, r, -r * 0.35); c.closePath(); c.fill(); // the dome
  c.fillStyle = '#b8862a'; c.beginPath(); c.ellipse(0, -r * 0.35, r, r * 0.18, 0, 0, 6.283); c.fill(); // its rim
  c.fillStyle = '#fff6d0'; c.beginPath(); c.arc(0, -r * 1.62, r * 0.16, 0, 6.283); c.fill(); // the knob on top
  c.strokeStyle = 'rgba(255,250,220,0.8)'; c.lineWidth = Math.max(1, r * 0.12); c.beginPath(); c.arc(-r * 0.15, -r * 0.9, r * 0.6, Math.PI * 1.1, Math.PI * 1.45); c.stroke(); // highlight
  c.save(); c.rotate(-0.5 * ring); c.fillStyle = '#c0c0c8'; c.beginPath(); c.roundRect(r * 0.3, -r * 0.5, r * 1.1, r * 0.26, r * 0.13); c.fill(); c.restore(); // the lever
  c.restore(); }
// « DRING ! » popping beside a bell (k 0..1 over the pop)
function dringS9(c, x, y, k, size = 64, rot = -0.12) { if (k <= 0 || k >= 1) return; const p = 1 + 0.3 * Math.max(0, 1 - k * 4), a = Math.min(1, k * 6) * (1 - seg(k, 0.6, 1));
  c.save(); c.translate(x, y - k * 40); c.scale(p, p); c.rotate(rot); textGlow(c, 'DRING !', 0, 0, `800 italic ${size}px Lora`, '#ffe6a0', a, '#000', 18); c.restore(); }
// small sound text (« criii… »)
function squeakS9(c, x, y, k, size = 40) { if (k <= 0 || k >= 1) return; const a = Math.min(1, k * 5) * (1 - seg(k, 0.6, 1));
  c.save(); c.translate(x, y - k * 24); c.rotate(-0.08); textGlow(c, 'criii…', 0, 0, `italic 600 ${size}px Lora`, '#e8dcc8', a * 0.9, '#000', 12); c.restore(); }
// the ribbon bow (gift)
function bowS9(c, x, y, s, col = '#e8b84a') { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = mix(col, '#000000', 0.25);
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-60, -50, -70, -6); c.quadraticCurveTo(-60, 30, 0, 0); c.fill(); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(60, -50, 70, -6); c.quadraticCurveTo(60, 30, 0, 0); c.fill();
  c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-52, -40, -60, -6); c.quadraticCurveTo(-50, 20, 0, 0); c.fill(); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(52, -40, 60, -6); c.quadraticCurveTo(50, 20, 0, 0); c.fill();
  c.beginPath(); c.moveTo(-6, 4); c.lineTo(-30, 70); c.lineTo(-16, 66); c.lineTo(-2, 8); c.fill(); c.beginPath(); c.moveTo(6, 4); c.lineTo(26, 74); c.lineTo(38, 66); c.lineTo(4, 8); c.fill();
  c.fillStyle = mix(col, '#ffffff', 0.3); c.beginPath(); c.arc(0, 0, 12, 0, 6.283); c.fill(); c.restore(); }
// the folded note « Pour Hiba », hanging from a string (small, seen in the wide shots)
function noteS9(c, x, y, s, swing = 0) { c.save(); c.translate(x, y); c.rotate(swing); c.scale(s, s);
  c.strokeStyle = '#c8303a'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 22); c.stroke();
  c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(-20, 24, 44, 32); c.fillStyle = '#fbf6ea'; c.fillRect(-22, 22, 44, 32); c.strokeStyle = 'rgba(80,80,140,0.6)'; c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(-16, 34); c.lineTo(14, 34); c.moveTo(-16, 44); c.lineTo(8, 44); c.stroke(); c.restore(); }
// a screwdriver (handle at the hand, the blade going away along ang)
function screwS9(c, x, y, s, ang) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  c.fillStyle = '#e8b830'; c.beginPath(); c.roundRect(-26, -9, 52, 18, 8); c.fill(); c.fillStyle = '#c8303a'; c.fillRect(-10, -9, 8, 18); c.fillRect(6, -9, 8, 18);
  c.strokeStyle = '#c8ccd4'; c.lineWidth = 5; c.lineCap = 'butt'; c.beginPath(); c.moveTo(26, 0); c.lineTo(78, 0); c.stroke(); c.fillStyle = '#9aa0a8'; c.fillRect(76, -4, 8, 8); c.restore(); }

// ---------- the bike (side view). o: x (bottom bracket x), gy (ground y), R (wheel radius), dir (+1 faces right), col, worn (scratches, rust, dull),
// roll (wheel angle), crank (crank angle), kick (parked on its stand), bell (0..1 shown; glow), bellGlow, ring, bow (the gift ribbon), note (the folded paper),
// grip: [x, y] = force the near grip there (the rider's hand). Returns the useful points.
function bikeGeomS9(o) { const R = o.R, d = o.dir || 1, X = (u) => o.x + d * u * R, Y = (v) => o.gy - v * R;
  const P = { rear: [X(-1.5), Y(1)], front: [X(1.62), Y(1)], bb: [X(0), Y(0.98)], seat: [X(-0.42), Y(2.28)], saddle: [X(-0.52), Y(2.5)], headT: [X(1.18), Y(2.2)], headB: [X(1.3), Y(1.75)], stem: [X(1.12), Y(2.72)] };
  P.grip = o.grip || [X(0.84), Y(2.86)]; return P; }
function bikeS9(c, T, o) { const R = o.R, d = o.dir || 1, col = o.col || RED9, worn = o.worn || 0, P = bikeGeomS9(o), roll = o.roll || 0, cr = o.crank === undefined ? 0.6 : o.crank;
  const fc = mix(col, '#7a7a80', 0.35 * worn), fcD = mix(fc, '#000000', 0.3), fcL = mix(fc, '#ffffff', 0.35);
  // shadow on the ground
  c.fillStyle = 'rgba(10,6,4,0.28)'; c.beginPath(); c.ellipse(o.x + d * 0.06 * R, o.gy + 2, 2.9 * R, 0.16 * R, 0, 0, 6.283); c.fill();
  const line = (a, b, w, s) => { c.strokeStyle = s; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };
  // the far crank and pedal (behind everything)
  const pd = (k) => [P.bb[0] + d * Math.cos(cr + k) * 0.38 * R, P.bb[1] + Math.sin(cr + k) * 0.38 * R];
  const pf = pd(Math.PI); line(P.bb, pf, 0.09 * R, '#3a3a40'); c.fillStyle = '#2a2a30'; c.fillRect(pf[0] - 0.16 * R, pf[1] - 0.05 * R, 0.32 * R, 0.1 * R);
  // wheels: tyre, rim, spokes turning, hub
  [P.rear, P.front].forEach(([wx, wy], i) => {
    c.strokeStyle = '#1e1e22'; c.lineWidth = 0.16 * R; c.beginPath(); c.arc(wx, wy, R * 0.93, 0, 6.283); c.stroke();
    c.strokeStyle = worn ? '#8a8a84' : '#c8ccd4'; c.lineWidth = 0.05 * R; c.beginPath(); c.arc(wx, wy, R * 0.82, 0, 6.283); c.stroke();
    c.strokeStyle = 'rgba(200,204,212,0.55)'; c.lineWidth = Math.max(1, 0.018 * R); c.beginPath();
    for (let k = 0; k < 12; k++) { const a = roll * d + k * Math.PI / 6 + i * 0.13; c.moveTo(wx, wy); c.lineTo(wx + Math.cos(a) * R * 0.8, wy + Math.sin(a) * R * 0.8); } c.stroke();
    c.fillStyle = '#9aa0a8'; c.beginPath(); c.arc(wx, wy, 0.1 * R, 0, 6.283); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.beginPath(); c.arc(wx, wy, R * 0.98, Math.PI * 1.15, Math.PI * 1.5); c.arc(wx, wy, R * 0.88, Math.PI * 1.5, Math.PI * 1.15, true); c.fill(); });
  // mudguards
  c.strokeStyle = fcD; c.lineWidth = 0.08 * R; c.lineCap = 'butt'; c.beginPath(); c.arc(P.rear[0], P.rear[1], R * 1.08, d > 0 ? Math.PI * 1.0 : Math.PI * 1.55, d > 0 ? Math.PI * 1.45 : Math.PI * 2.0); c.stroke();
  c.beginPath(); c.arc(P.front[0], P.front[1], R * 1.08, d > 0 ? Math.PI * 1.45 : Math.PI * 1.15, d > 0 ? Math.PI * 1.85 : Math.PI * 1.55); c.stroke();
  // chain and chainring
  c.strokeStyle = worn ? '#7a5a3a' : '#4a4a50'; c.lineWidth = 0.05 * R; c.beginPath(); c.moveTo(P.bb[0], P.bb[1] - 0.3 * R); c.lineTo(P.rear[0], P.rear[1] - 0.14 * R); c.moveTo(P.bb[0], P.bb[1] + 0.3 * R); c.lineTo(P.rear[0], P.rear[1] + 0.14 * R); c.stroke();
  if (worn) { c.fillStyle = 'rgba(168,92,40,0.8)'; for (let k = 0; k < 6; k++) { const f = k / 6; c.beginPath(); c.arc(lerp(P.bb[0], P.rear[0], f), lerp(P.bb[1] - 0.3 * R, P.rear[1] - 0.14 * R, f), 0.035 * R, 0, 6.283); c.fill(); } }
  c.strokeStyle = '#5a5a62'; c.lineWidth = 0.06 * R; c.beginPath(); c.arc(P.bb[0], P.bb[1], 0.3 * R, 0, 6.283); c.stroke();
  // frame: chain stays, seat stays, seat tube, down tube, top tube, fork
  line(P.bb, P.rear, 0.09 * R, fcD); line(P.seat, P.rear, 0.08 * R, fcD);
  line(P.bb, P.seat, 0.13 * R, fc); line(P.bb, P.headB, 0.15 * R, fc); line([lerp(P.seat[0], P.bb[0], 0.08), lerp(P.seat[1], P.bb[1], 0.08)], P.headT, 0.12 * R, fc);
  line(P.headB, P.front, 0.09 * R, mix(fc, '#c8ccd4', 0.5)); line(P.headT, P.headB, 0.17 * R, fcD);
  c.strokeStyle = hexA(fcL, 0.6); c.lineWidth = 0.03 * R; c.beginPath(); c.moveTo(P.bb[0] + d * 0.05 * R, P.bb[1] - 0.1 * R); c.lineTo(P.headB[0] - d * 0.05 * R, P.headB[1] - 0.06 * R); c.stroke(); // highlight
  if (worn) { c.strokeStyle = 'rgba(230,230,220,0.7)'; c.lineWidth = Math.max(1, 0.02 * R); const R9 = rng(SEEDS9 + 7); c.beginPath(); // scratches
    for (let k = 0; k < 9; k++) { const f = 0.15 + R9() * 0.7, a = [lerp(P.bb[0], P.headB[0], f), lerp(P.bb[1], P.headB[1], f)]; c.moveTo(a[0] - 0.08 * R, a[1] - 0.03 * R); c.lineTo(a[0] + 0.07 * R, a[1] + 0.04 * R); } c.stroke();
    c.fillStyle = 'rgba(160,90,40,0.75)'; [[0.3, 0], [0.62, 1]].forEach(([f, j]) => { const a = j ? [lerp(P.bb[0], P.seat[0], f), lerp(P.bb[1], P.seat[1], f)] : [lerp(P.bb[0], P.headB[0], f), lerp(P.bb[1], P.headB[1], f)]; c.beginPath(); c.arc(a[0], a[1], 0.05 * R, 0, 6.283); c.fill(); }); }
  else { c.fillStyle = 'rgba(255,255,255,0.85)'; c.save(); c.translate(lerp(P.bb[0], P.headB[0], 0.45), lerp(P.bb[1], P.headB[1], 0.45)); c.rotate(Math.atan2(P.headB[1] - P.bb[1], P.headB[0] - P.bb[0]) + (d < 0 ? Math.PI : 0)); c.font = `700 ${Math.round(0.16 * R)}px Lora`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SPEED', 0, 0); c.restore(); }
  // seat post and saddle
  line(P.seat, [P.saddle[0] + d * 0.08 * R, P.saddle[1]], 0.07 * R, '#9aa0a8');
  c.fillStyle = worn ? '#3a3230' : '#1e1e22'; c.beginPath(); c.ellipse(P.saddle[0], P.saddle[1] - 0.04 * R, 0.4 * R, 0.1 * R, 0, 0, 6.283); c.fill();
  if (worn) { c.strokeStyle = 'rgba(200,190,170,0.6)'; c.lineWidth = Math.max(1, 0.02 * R); c.beginPath(); c.moveTo(P.saddle[0] - 0.2 * R, P.saddle[1] - 0.08 * R); c.lineTo(P.saddle[0] - 0.05 * R, P.saddle[1] - 0.01 * R); c.stroke(); }
  // kickstand
  if (o.kick) line([P.bb[0] - d * 0.25 * R, P.bb[1] + 0.05 * R], [P.bb[0] - d * 0.55 * R, o.gy], 0.06 * R, '#6a6a70');
  // the near crank and pedal
  const pn = pd(0); line(P.bb, pn, 0.1 * R, '#5a5a62'); c.fillStyle = '#2a2a30'; c.fillRect(pn[0] - 0.17 * R, pn[1] - 0.05 * R, 0.34 * R, 0.1 * R);
  c.fillStyle = '#9aa0a8'; c.beginPath(); c.arc(P.bb[0], P.bb[1], 0.08 * R, 0, 6.283); c.fill();
  return P; }
// the handlebar (stem + bar + grip + bell + bow + note): drawn after the rider so that the hand sits on the grip
function barS9(c, T, o, P) { const R = o.R, d = o.dir || 1;
  const line = (a, b, w, s) => { c.strokeStyle = s; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };
  line(P.headT, P.stem, 0.08 * R, '#9aa0a8');
  line(P.stem, P.grip, 0.07 * R, o.worn ? '#8a8a84' : '#b8bec8');
  const ga = Math.atan2(P.grip[1] - P.stem[1], P.grip[0] - P.stem[0]); c.save(); c.translate(P.grip[0], P.grip[1]); c.rotate(ga);
  c.fillStyle = o.worn ? '#3a3a3a' : '#1e1e22'; c.beginPath(); c.roundRect(-0.28 * R, -0.07 * R, 0.36 * R, 0.14 * R, 0.06 * R); c.fill(); c.restore(); // the grip
  const bp = [lerp(P.stem[0], P.grip[0], 0.42), lerp(P.stem[1], P.grip[1], 0.42)];
  if (o.bell) { c.save(); c.globalAlpha *= clamp(o.bell); bellS9(c, bp[0], bp[1] - 0.02 * R, 0.15 * R, o.bellGlow || 0, o.ring || 0, -d); c.restore(); }
  if (o.bow) { c.save(); c.globalAlpha *= clamp(o.bow); bowS9(c, P.stem[0], P.stem[1] - 0.02 * R, 0.006 * R); c.restore(); }
  if (o.note) { c.save(); c.globalAlpha *= clamp(o.note); noteS9(c, lerp(P.stem[0], P.grip[0], 0.7), lerp(P.stem[1], P.grip[1], 0.7) + 0.04 * R, 0.012 * R, 0.08 * Math.sin((T + 100) * 1.7)); c.restore(); }
  return bp; }
// a parked bike, complete
function parkedS9(c, T, o) { const P = bikeS9(c, T, NXS({ kick: true }, o)); const bp = barS9(c, T, o, P); P.bell = bp; return P; }
const bikeR9 = (h) => 0.168 * h; // wheel radius for a child of figure height h

// ---------- the people
function papaS9(c, T, o = {}) { const y = o.y, h = o.h || hS1(y) * 1.03, d = o.dir || 1;
  const b = NXS({ x: o.x, y, h, dir: d, t: T + 5, light: 1, wind: 0, ink: 0.8, hood: false, pose: o.pose || 'stand', walk: o.walk, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua });
  const draw = () => { fig(c, PAPA9, b); hairS4(c, b, { beard: 1, col: '#1e140e' }); };
  if (o.lean) lean(c, o.x, y, o.lean * d, draw); else draw(); return b; }
const hibaS9 = (c, T, o) => girlS8(c, T, o.noShadow ? NXS(HIBA9, { shadow: false }) : HIBA9, SH_HI9, NXS({ ph: 1 }, o));
// Ilyan: o.hop (0..1: he jumps for joy), o.screw (the screwdriver in his hand)
function ilyanS9(c, T, o = {}) { const hop = o.hop ? Math.abs(Math.sin((T + 100) * 7)) * 34 * o.hop * (o.h || hS1(o.y) * 0.78) / 500 : 0;
  if (hop > 0) { const h = o.h || hS1(o.y) * 0.78; c.fillStyle = 'rgba(10,6,4,0.25)'; c.beginPath(); c.ellipse(o.x, o.y + 1, h * 0.26 * 0.82, h * 0.03, 0, 0, 6.283); c.fill(); }
  const base = (o.noShadow || hop > 0) ? NXS(ILYAN9, { shadow: false }) : ILYAN9;
  const b = kidS3(c, T, base, SH_IL9, NXS({ ph: 2, k: 0.78 }, o, { y: o.y - hop }));
  if (o.screw) { const [hx, hy] = kidHand4(b), s = b.h / 300 * 0.82; screwS9(c, hx, hy + 2 * s, s * 0.9, (b.dir || 1) > 0 ? -0.5 : Math.PI + 0.5); }
  return b; }
// a child riding, standing on the pedals (robe over the frame): who 'hiba' | 'ilyan'. o: x (bottom bracket) gy h dir dist (distance ridden: wheels + pedals) bike {}
function riderS9(c, T, who, o) { const d = o.dir || 1, h = o.h, R = bikeR9(h), dist = o.dist || 0, roll = dist / R, crank = roll * 0.55;
  const bo = NXS({ x: o.x, gy: o.gy, R, dir: d, roll, crank, col: who === 'hiba' ? BLUE9 : RED9, worn: who === 'hiba' ? 1 : 0 }, o.bike || {});
  const P = bikeS9(c, T, bo);
  const fy = P.bb[1] + 0.02 * R, walk = crank / 6.283, rk = o.reach === undefined ? 0.18 : o.reach;
  const fo = { x: o.x - d * 0.05 * R, y: fy, h, dir: d, walk, reach: rk, noShadow: true, lean: o.lean || 0.03, ph: who === 'hiba' ? 1 : 2, armUp: o.armUp || 0 };
  const b = who === 'hiba' ? hibaS9(c, T, NXS(fo, { k: 1 })) : ilyanS9(c, T, fo);
  const [hx, hy] = kidHand4(b); bo.grip = [hx + d * 0.06 * R, hy + 0.02 * R]; const P2 = bikeGeomS9(bo);
  if (!o.armUp) barS9(c, T, bo, P2); else barS9(c, T, NXS(bo, { grip: undefined }), bikeGeomS9(NXS(bo, { grip: undefined })));
  if (!o.armUp) { const ph = mix(who === 'hiba' ? HIBA9.skin : ILYAN9.skin, '#000000', 0.05); c.fillStyle = ph; c.beginPath(); c.ellipse(hx, hy, 0.09 * R, 0.07 * R, 0, 0, 6.283); c.fill(); } // the fingers wrapped round the grip
  return { b, P: P2 }; }

// the big sister kneels and holds her little brother tight
function hugS9(c, T, x, y, k = 1, o = {}) { const hh = o.h || hS1(y) * 0.97, sc = hh / 560, hx = x + 40 * sc, ix = hx - lerp(250, 140, k) * sc;
  hibaS9(c, T, { x: hx, y, h: hh, dir: -1, pose: 'kneel', lean: 0.1 * k });
  ilyanS9(c, T, { x: ix, y: y + 6 * sc, h: o.hi || hh * 0.8, dir: 1, reach: 0.65 * k, lean: 0.12 * k, screw: o.screw });
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, (hx + ix) / 2, y - hh * 0.55, hh * 0.9, '#ffd8a0', 0.25 * o.glow); c.restore(); } }
// where to stand (x) and how far to reach so that a standing child's near hand lands on (hx, hy). Returns { x, reach, armUp }
function reachToS9(hx, hy, y, h, d) { const s = h / 300 * 0.82, v = (y - hy) / s - 4; // height of the hand above the feet, in figure units
  let reach = 0, armUp = 0, hp; if (v <= 114) hp = [48, -114]; else if (v <= 180) { reach = (v - 112) / 68; hp = [lerp(48, 100, reach), -v]; } else { armUp = clamp((v - 112) / 188); hp = [lerp(48, 82, armUp), -v]; }
  return { x: hx - d * hp[0] * s, reach, armUp }; }

// ---------- blurred backgrounds, drawn once into a cache (no blur filter per frame)
const _bgS9 = {};
function blurBgS9(key, fn, px = 16) { if (_bgS9[key]) return _bgS9[key]; const a = document.createElement('canvas'); a.width = W; a.height = H; const ac = a.getContext('2d'); fn(ac);
  const b = document.createElement('canvas'); b.width = W; b.height = H; const bc = b.getContext('2d'); bc.filter = `blur(${px}px)`; bc.drawImage(a, 0, 0); bc.filter = 'none'; return (_bgS9[key] = b); }
const BG9 = {
  hall: () => blurBgS9('hall', cc => stairsS6(cc, 2, { z: 1.9, cx: 900, cy: 1560 }), 18),
  salon: () => blurBgS9('salon', cc => homeS7(cc, 2, { z: 1.6, cx: 700, cy: 1250, sun: 0.3 }), 18),
  street: () => blurBgS9('street', cc => streetS3(cc, 2, { z: 1.6, cx: 700, cy: 1250, night: 0.6 }), 18),
};

// ---------- close-up: the handlebar seen from above the front wheel. o: z cx cy; bg 'hall' | 'salon' | 'street'; col; worn; bell (0..1), glow, ring (thumb presses the lever: 0..1),
// note (0..1: the paper « Pour Hiba »), bow; hand (0..1: a hand on the grip, its thumb on the lever); skin; sleeve; dring (0..1 pop); dim
function barCloseS9(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(BG9[o.bg || 'hall'](), 0, 0); c.fillStyle = 'rgba(14,10,20,0.18)'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy === undefined ? 1080 : o.cy, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  const col = o.col || BLUE9, worn = o.worn || 0, fc = mix(col, '#7a7a80', 0.35 * worn), cy = 1120;
  // the front wheel and the fork going down (out of focus a little)
  c.strokeStyle = '#1a1a1e'; c.lineWidth = 70; c.beginPath(); c.moveTo(500, 1560); c.lineTo(520, 2300); c.stroke(); c.strokeStyle = '#2a2a30'; c.lineWidth = 22; c.beginPath(); c.moveTo(500, 1600); c.lineTo(515, 2300); c.stroke();
  c.fillStyle = mix(col, '#000000', 0.35); c.beginPath(); c.moveTo(430, 1500); c.quadraticCurveTo(510, 1440, 590, 1500); c.lineTo(600, 1720); c.quadraticCurveTo(510, 1680, 420, 1720); c.closePath(); c.fill(); // mudguard
  [[440, 1], [580, -1]].forEach(([fx]) => { const g = c.createLinearGradient(fx - 22, 0, fx + 22, 0); g.addColorStop(0, '#8a9098'); g.addColorStop(0.5, '#e0e4ea'); g.addColorStop(1, '#6a7078'); c.fillStyle = g; c.beginPath(); c.moveTo(fx - 18, cy + 120); c.lineTo(fx + 18, cy + 120); c.lineTo(fx + 14 + (fx < 510 ? 16 : -16), 1560); c.lineTo(fx - 14 + (fx < 510 ? 16 : -16), 1560); c.closePath(); c.fill(); });
  // the head tube (frame colour) and the stem
  const hg = c.createLinearGradient(440, 0, 580, 0); hg.addColorStop(0, mix(fc, '#000000', 0.35)); hg.addColorStop(0.5, mix(fc, '#ffffff', 0.15)); hg.addColorStop(1, mix(fc, '#000000', 0.3)); c.fillStyle = hg; c.beginPath(); c.moveTo(452, cy + 30); c.lineTo(568, cy + 30); c.lineTo(556, cy + 200); c.lineTo(464, cy + 200); c.closePath(); c.fill(); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(458, cy + 186, 104, 14);
  if (worn) { c.strokeStyle = 'rgba(235,235,225,0.75)'; c.lineWidth = 3; [[460, cy + 60, 500, cy + 76], [520, cy + 110, 560, cy + 100], [470, cy + 130, 490, cy + 150]].forEach(([a, b, e, f]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(e, f); c.stroke(); });
    c.fillStyle = 'rgba(160,90,40,0.8)'; c.beginPath(); c.arc(548, cy + 140, 9, 0, 6.283); c.arc(470, cy + 96, 6, 0, 6.283); c.fill(); }
  const sg = c.createLinearGradient(470, 0, 550, 0); sg.addColorStop(0, '#7a8088'); sg.addColorStop(0.5, '#eef0f4'); sg.addColorStop(1, '#6a7078'); c.fillStyle = sg; c.beginPath(); c.roundRect(468, cy - 40, 84, 90, 14); c.fill();
  // the bar across the screen (chrome), the grips at both ends
  const bg = c.createLinearGradient(0, cy - 26, 0, cy + 26); bg.addColorStop(0, worn ? '#8a8a84' : '#9aa0a8'); bg.addColorStop(0.35, worn ? '#d8d6cc' : '#f4f6fa'); bg.addColorStop(1, worn ? '#5a5a54' : '#6a7078');
  c.fillStyle = bg; c.beginPath(); c.moveTo(60, cy - 60); c.quadraticCurveTo(300, cy - 10, 510, cy - 22); c.quadraticCurveTo(720, cy - 10, 1020, cy - 60); c.lineTo(1020, cy - 12); c.quadraticCurveTo(720, cy + 34, 510, cy + 24); c.quadraticCurveTo(300, cy + 34, 60, cy - 12); c.closePath(); c.fill();
  if (worn) { c.fillStyle = 'rgba(150,90,50,0.6)'; [[260, cy - 4], [330, cy + 2], [790, cy + 2]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 6, 0, 6.283); c.fill(); }); }
  c.fillStyle = mix(col, '#000000', 0.4); c.beginPath(); c.roundRect(468, cy - 34, 84, 26, 8); c.fill(); // the clamp of the stem
  [[-1, 60], [1, 1020]].forEach(([s, gx]) => { c.save(); c.translate(gx, cy - 36); c.rotate(s * -0.18); const gg = c.createLinearGradient(0, -34, 0, 34); gg.addColorStop(0, worn ? '#4a4a48' : '#2a2a30'); gg.addColorStop(0.4, worn ? '#6a6a66' : '#4a4a54'); gg.addColorStop(1, '#141418'); c.fillStyle = gg;
    c.beginPath(); c.roundRect(-s * 30 - 120, -34, 240, 68, 30); c.fill(); c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 3; for (let k = -4; k <= 4; k++) { c.beginPath(); c.moveTo(-s * 30 + k * 24, -30); c.lineTo(-s * 30 + k * 24, 30); c.stroke(); }
    if (worn) { c.fillStyle = '#9a9a92'; c.fillRect(-s * 30 - 40, -34, 50, 68); c.strokeStyle = 'rgba(60,60,60,0.5)'; c.strokeRect(-s * 30 - 40, -34, 50, 68); } // tape on a torn grip
    c.restore(); });
  // the bell, clamped on the right of the stem
  const bx = 720, by = cy - 6;
  if (o.bell) { c.save(); c.globalAlpha *= clamp(o.bell); bellS9(c, bx, by, 64, o.glow || 0, o.ring || 0, 1); c.restore(); if (o.glow) sparkle(c, T, bx, by - 80, 8, 150, SEEDS9 + 3, 0.8 * o.glow); }
  // the bow (gift)
  if (o.bow) { c.save(); c.globalAlpha *= clamp(o.bow); bowS9(c, 510, cy - 40, 1.6); c.restore(); }
  // the note « Pour Hiba », tied with red string, hanging in front of the bar
  if (o.note) { c.save(); c.globalAlpha *= clamp(o.note); const nx = 620, sw = 0.05 * Math.sin((T + 100) * 1.4); c.translate(nx, cy + 14); c.rotate(sw);
    c.strokeStyle = '#c8303a'; c.lineWidth = 4; c.beginPath(); c.ellipse(0, -8, 22, 12, 0, 0, 6.283); c.stroke(); c.beginPath(); c.moveTo(0, 2); c.lineTo(0, 70); c.stroke();
    c.fillStyle = 'rgba(0,0,0,0.3)'; c.beginPath(); c.roundRect(-128, 78, 260, 170, 6); c.fill(); c.fillStyle = '#fbf6ea'; c.beginPath(); c.roundRect(-134, 70, 260, 170, 6); c.fill();
    c.strokeStyle = 'rgba(120,140,200,0.45)'; c.lineWidth = 2; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-124, 110 + k * 34); c.lineTo(116, 110 + k * 34); c.stroke(); }
    c.strokeStyle = 'rgba(0,0,0,0.12)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-134, 155); c.lineTo(126, 155); c.stroke(); // the fold
    c.fillStyle = '#2a3a8a'; c.font = 'italic 700 50px Lora'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.save(); c.rotate(-0.05); c.fillText('Pour Hiba', -4, 140); c.restore();
    heartS4(c, 80, 200, 16, '#d0303a'); c.restore(); }
  // a hand on the right grip, the thumb on the lever
  if (o.hand) { const k = ease(clamp(o.hand)), ox = (1 - k) * 600, sk = o.skin || HIBA9.skin, sl = o.sleeve || HIBA9.robe, ring = o.ring || 0;
    c.save(); c.translate(ox, 0);
    const slg = c.createLinearGradient(0, cy - 100, 0, cy + 200); slg.addColorStop(0, mix(sl, '#ffffff', 0.1)); slg.addColorStop(1, mix(sl, '#000000', 0.35)); c.fillStyle = slg;
    c.beginPath(); c.moveTo(1010, cy + 40); c.lineTo(1180, cy - 30); c.lineTo(1400, cy + 500); c.lineTo(1100, cy + 600); c.closePath(); c.fill(); // the sleeve going off the right edge
    c.fillStyle = mix(sk, '#000000', 0.1); c.beginPath(); c.ellipse(990, cy - 40, 92, 70, -0.3, 0, 6.283); c.fill(); // back of the hand over the grip
    c.fillStyle = sk; [[920, cy - 92], [962, cy - 100], [1004, cy - 98], [1044, cy - 88]].forEach(([fx, fy]) => { c.beginPath(); c.ellipse(fx, fy + 26, 22, 40, 0.1, 0, 6.283); c.fill(); }); // fingers curled over the grip
    c.strokeStyle = mix(sk, '#000000', 0.35); c.lineWidth = 2.5; [[920, cy - 92], [962, cy - 100], [1004, cy - 98]].forEach(([fx, fy]) => { c.beginPath(); c.moveTo(fx + 21, fy + 2); c.lineTo(fx + 21, fy + 50); c.stroke(); });
    const tx = lerp(880, 800, ring), ty = lerp(cy - 30, cy - 20, ring); c.fillStyle = sk; c.save(); c.translate(940, cy - 20); c.rotate(Math.atan2(ty - (cy - 20), tx - 940)); c.beginPath(); c.roundRect(-10, -22, Math.hypot(tx - 940, ty - cy + 20) + 30, 44, 22); c.fill(); c.restore(); // the thumb toward the lever
    c.restore(); }
  if (o.dring) dringS9(c, bx + 140, by - 200, o.dring, 88);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(14,10,30,${0.35 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.25, W / 2, H * 0.55, H * 0.78); v.addColorStop(0, 'rgba(10,6,8,0)'); v.addColorStop(1, 'rgba(10,6,8,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- the hall (stairsS6, ground floor): where the bikes stand
const HY9 = FY6(0) - ONL6; // the floor line of the hall
const POS9 = { blue: { x: 720 }, red: { x: 300 }, hiba: { x: 990 }, ilyan: { x: 1140 } };
const HH9 = 330, HI9 = 270; // heights in the hall (the cutaway is at a smaller scale than the living room)
function hallBikesS9(c, T, o = {}) { return push => {
  push(HY9 - 600, () => liftS6(c, 1020, FY6(0), 0, false)); // the lift works again: drawn over the hall's one, without the « EN PANNE » sign
  if (o.red) push(HY9 + 2, () => parkedS9(c, T, NXS({ x: POS9.red.x, gy: HY9 + 2, R: bikeR9(HI9), dir: 1, col: RED9, worn: 0 }, o.red || {})));
  push(HY9 + 3, () => parkedS9(c, T, NXS({ x: POS9.blue.x, gy: HY9 + 3, R: bikeR9(HH9), dir: 1, col: BLUE9, worn: 1 }, o.blue || {}))); }; }
const HERO9 = { z: 1.75, cx: 880, cy: 1520 };
function heroItemsS9(c, T, o = {}) { return push => { hallBikesS9(c, T, { blue: NXS({ bell: 1, bellGlow: 0.8, note: 1 }, o.blue || {}), red: o.red })(push);
  if (o.hiba !== false) push(HY9 + 5, () => hibaS9(c, T, NXS({ x: POS9.hiba.x, y: HY9 + 5, h: HH9, dir: -1, lean: 0.03 }, o.hiba || {})));
  if (o.ilyan !== false) push(HY9 + 4, () => ilyanS9(c, T, NXS({ x: POS9.ilyan.x, y: HY9 + 4, h: HI9, dir: -1, screw: 1 }, o.ilyan || {}))); }; }
function heroS9(c, T, o = {}) { stairsS6(c, T, NXS(HERO9, { items: heroItemsS9(c, T, o.g || {}) }, o)); }
function hookTextsS9(c, a) { if (a <= 0) return; quoteS4(c, 'ELLE ÉTAIT JALOUSE', 'DU VÉLO DE SON PETIT FRÈRE…', a, 260, 84, 66, 1); seriesTagS9(c, a); }

// ---------- the street: the doorstep of the building (the wooden door of streetS3, x 1300..1520) and its two steps
function stepsS9(c) { c.fillStyle = '#8a8076'; c.fillRect(1270, 1400, 280, 34); c.fillStyle = '#a89c90'; c.fillRect(1270, 1396, 280, 8);
  c.fillStyle = '#7a7068'; c.fillRect(1250, 1434, 320, 34); c.fillStyle = '#9a9084'; c.fillRect(1250, 1430, 320, 8); c.fillStyle = 'rgba(10,6,4,0.25)'; c.fillRect(1250, 1468, 320, 8); }
const STEP9 = { x: 1400, y: 1436 };
