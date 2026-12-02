
// =====================================================================================================================
// ---------- série « Mises en situation », épisode 5 : rendre la monnaie — « Dix euros de trop » (Al-Baqara 188 ; At-Tirmidhi 2518)
// Lina (10: olive coat, burgundy hijab, burgundy sneakers — never white), her grandmother Mamie (slate-blue abaya, mauve hijab) and a young
// baker's assistant on her first day (green cardigan, beige apron, plum hijab). Everybody is faceless. No prophet is shown; the Prophet ﷺ is
// only named. Invented story (said on screen), lesson from the Qur'an.
// Central set: the bakery — outside (streetS3, at dusk, with a stationer's shop next door) and inside (bakeryS5), revisited.
// Promise / recurring motif: the red ten-euro note (in the palm, the fist closing on it, on the counter).
const SEEDS5 = 5500;
const LINA5 = { robe: '#6b7a3a', wrap: '#7a2438', inner: '#3a3448', trim: '#e8c86a', band: '#e8c86a', skin: '#b07a58', child: true, covered: true, agal: false };
const SH_LI = { col: '#8a2e44', sole: '#ece6da', accent: '#f2c14e', lace: '#f4efe6', tab: '#f2c14e' };
const MAMIE5 = { robe: '#55607a', wrap: '#8a6a8e', inner: '#c8bca8', trim: '#c8a868', band: '#c8a868', skin: '#a8724e', covered: true, agal: false };
const VEND5 = { robe: '#2e5a4c', wrap: '#3e2a4c', inner: '#dcc69c', trim: '#d8b060', band: '#d8b060', skin: '#b88462', covered: true, agal: false };
const CLA5 = { robe: '#5a4a3a', wrap: '#2a2420', inner: '#4a5060', trim: '#8a7a62', band: '#8a7a62', skin: '#9a6a4c', agal: false };
const CLB5 = { robe: '#8a3a3a', wrap: '#2a2a3a', inner: '#c8b8a8', trim: '#d8a860', band: '#d8a860', skin: '#c08a64', covered: true, agal: false };
const VPX5 = 520, VPY5 = 860, B5 = 1180; // the bakery: vanishing point, base of the back wall
const CT5 = { x0: -420, x1: 700, top: 1238, base: 1500, k: 0.897 }; // the counter: front top edge, front base; k = depth ratio of its back edge
const DOOR5 = { x0: 960, x1: 1200, top: 760 }; // the shop door (back wall, right)

function seriesTagS5(c, a) { textGlow(c, 'MISES EN SITUATION  ·  ÉPISODE 5', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }

// ---------- objects
// a banknote (generic design, not a real note): centred on (x, y), 150 x 78 units. val 10 = red, 5 = grey-blue
function billS5(c, x, y, s, rot = 0, val = 10, glowK = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  if (glowK > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, 0, 150, val === 10 ? '#ff7a5a' : '#9ad0ff', 0.35 * glowK); c.restore(); }
  const base = val === 10 ? '#d0604e' : '#8a9aa6', dk = mix(base, '#000000', 0.3), lt = mix(base, '#ffffff', 0.35);
  c.fillStyle = 'rgba(20,10,6,0.25)'; c.fillRect(-73, -35, 150, 78);
  const g = c.createLinearGradient(-75, -39, 75, 39); g.addColorStop(0, lt); g.addColorStop(0.5, base); g.addColorStop(1, dk); c.fillStyle = g; c.fillRect(-75, -39, 150, 78);
  c.strokeStyle = hexA(mix(base, '#ffffff', 0.55), 0.8); c.lineWidth = 2; c.strokeRect(-70, -34, 140, 68);
  c.fillStyle = hexA(mix(base, '#ffffff', 0.6), 0.5); c.beginPath(); c.moveTo(-10, 30); c.lineTo(-10, -4); c.arc(14, -4, 24, Math.PI, 0); c.lineTo(38, 30); c.closePath(); c.fill(); // an arch (generic motif)
  c.strokeStyle = hexA(dk, 0.6); c.lineWidth = 1.5; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(14, -4, 6 + i * 4, Math.PI, 0); c.stroke(); }
  c.fillStyle = mix(base, '#ffffff', 0.8); c.font = '700 34px Lora'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(val), -46, -12);
  c.font = '700 16px Lora'; c.fillText(String(val), 56, 22); c.font = '600 14px Lora'; c.fillText('EURO', -46, 18);
  c.fillStyle = 'rgba(255,240,200,0.55)'; c.beginPath(); c.arc(-54, 26, 6, 0, 6.283); c.fill(); // the hologram dot
  c.restore(); }
// a coin (r = radius): kind 2 = bicolour 2 €, 1 = 1 €, 'c' = small gold cents
function coinS5(c, x, y, r, kind = 'c', tilt = 0.55) { c.save(); c.translate(x, y); c.scale(1, tilt);
  c.fillStyle = 'rgba(20,10,6,0.3)'; c.beginPath(); c.arc(3, 5, r, 0, 6.283); c.fill();
  const outer = kind === 2 ? '#e8c45a' : kind === 1 ? '#c8ccd2' : '#d8a848', inner = kind === 2 ? '#c8ccd2' : kind === 1 ? '#e8c45a' : '#e8bc58';
  c.fillStyle = mix(outer, '#000000', 0.25); c.beginPath(); c.arc(0, 3, r, 0, 6.283); c.fill();
  c.fillStyle = outer; c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.fill(); c.fillStyle = inner; c.beginPath(); c.arc(0, 0, r * 0.66, 0, 6.283); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.45)'; c.beginPath(); c.ellipse(-r * 0.3, -r * 0.35, r * 0.35, r * 0.15, -0.4, 0, 6.283); c.fill(); c.restore(); }
// the baguette in its paper sleeve (tip at the top when a = 0)
function baguetteS5(c, x, y, s, a = -0.4) { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s);
  const g = c.createLinearGradient(-14, 0, 14, 0); g.addColorStop(0, '#b8742e'); g.addColorStop(0.45, '#e0a456'); g.addColorStop(1, '#a8662a'); c.fillStyle = g; c.beginPath(); c.roundRect(-13, -120, 26, 200, 13); c.fill();
  c.strokeStyle = '#f4d090'; c.lineWidth = 3; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-7, -104 + k * 28); c.lineTo(7, -112 + k * 28); c.stroke(); }
  c.fillStyle = '#f2ead8'; c.beginPath(); c.moveTo(-16, 10); c.lineTo(16, 10); c.lineTo(17, 84); c.lineTo(-17, 84); c.closePath(); c.fill(); c.strokeStyle = 'rgba(120,90,60,0.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-16, 22); c.lineTo(16, 22); c.stroke(); c.restore(); }

// ---------- the people
function linaS5(c, T, o = {}) { const y = o.y, h = o.h || hS1(y) * 0.95, d = o.dir || 1, s = h / 300 * 0.82;
  const b = NXS({ x: o.x, y, h, dir: d, t: T + 1, light: o.light || 1, wind: 0, ink: 0.8, hood: true, pose: o.pose || 'stand', walk: o.walk, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua });
  const draw = () => {
    if (o.bread && (o.pose || 'stand') === 'stand') baguetteS5(c, b.x - d * 16 * s, b.y - 160 * s, s * 0.6, -d * 0.32); // tucked under the far arm: behind the body, both ends show
    fig(c, LINA5, b); shoesS3(c, b, SH_LI); };
  if (o.lean) lean(c, o.x, y, o.lean * d, draw); else draw();
  if (o.bill) { const [hx, hy] = kidHand4(b); billS5(c, hx + d * 4 * s, hy - 12 * s, s * (o.billS || 0.3), d * (o.billRot || -0.3), o.bill === 5 ? 5 : 10, o.billGlow || 0); }
  return b; }
function adultS5(c, T, base, o, k, ph, hair) { const y = o.y, h = o.h || hS1(y) * k, d = o.dir || 1;
  const b = NXS({ x: o.x, y, h, dir: d, t: T + ph, light: 1, wind: 0, ink: 0.8, hood: !!base.covered, pose: o.pose || 'stand', walk: o.walk, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua });
  if (!base.covered) b.hood = false;
  const draw = () => { fig(c, base, b); if (hair) hairS4(c, b, hair); };
  if (o.lean) lean(c, o.x, y, o.lean * d, draw); else draw(); return b; }
function mamieS5(c, T, o = {}) { const b = adultS5(c, T, MAMIE5, NXS({ lean: 0.05 }, o), 0.93, 3), d = b.dir || 1, s = b.h / 300;
  if (o.bill) { const [hx, hy] = handOf(b); billS5(c, hx + d * 10 * s, hy - 12 * s, s * 0.3, d * 0.3, 5); } return b; }
function vendS5(c, T, o = {}) { const b = adultS5(c, T, VEND5, o, 0.96, 5), d = b.dir || 1, s = b.h / 300;
  if (o.bread) { const [hx, hy] = handOf(b); baguetteS5(c, hx + d * 6 * s, hy - 20 * s, s * 0.5, d * 1.15); }
  if (o.bill) { const [hx, hy] = handOf(b); billS5(c, hx + d * 14 * s, hy - 10 * s, s * 0.28, d * 0.2, 10); coinS5(c, hx + d * 2 * s, hy - 16 * s, 4.5 * s, 2); }
  return b; }
const custAS5 = (c, T, o) => adultS5(c, T, CLA5, o, 1.02, 7, { beard: 1, col: '#2a1c14' });
const custBS5 = (c, T, o) => adultS5(c, T, CLB5, o, 0.95, 8);
// Mamie holds Lina close (both standing)
function hugS5(c, T, x, y, k = 1, o = {}) { const mx = x + 40, lx = mx - lerp(270, 165, k);
  mamieS5(c, T, { x: mx, y, dir: -1, reach: 0.6 * k, lean: 0.05 + 0.12 * k });
  linaS5(c, T, { x: lx, y: y + 8, dir: 1, reach: 0.55 * k, lean: 0.08 * k });
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, (lx + mx) / 2, y - hS1(y) * 0.55, hS1(y) * 0.9, '#ffd8a0', 0.25 * o.glow); c.restore(); } }

// ---------- the stationer's shop next door (drawn on the street, right of the bakery): its window, the glitter notebook
function papeterieS5(c, T, nt = 0) { const x0 = 1290, x1 = 1990, top = 1030, base = 1400;
  c.fillStyle = '#25407a'; c.fillRect(x0, top, x1 - x0, base - top); c.fillStyle = '#1a2e5a'; c.fillRect(x0, top, x1 - x0, 14);
  c.fillStyle = '#2e4e92'; c.fillRect(x0 + 16, top + 18, x1 - x0 - 32, 74); c.strokeStyle = '#e8d8a8'; c.lineWidth = 3; c.strokeRect(x0 + 26, top + 26, x1 - x0 - 52, 58);
  textGlow(c, 'PAPETERIE', (x0 + x1) / 2, top + 66, '700 46px Lora', '#f6e6b8', 1, '#000', 5);
  const wx0 = x0 + 30, wx1 = x1 - 230, wy0 = top + 120, wy1 = base - 40; const g = c.createLinearGradient(0, wy0, 0, wy1); g.addColorStop(0, '#fff0d0'); g.addColorStop(1, '#f0c890'); c.fillStyle = g; c.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  // the display: notebooks on little easels, pencils, the glitter notebook in the middle
  const nb = [[wx0 + 60, '#3a8ad8'], [wx0 + 150, '#e8c040'], [wx1 - 140, '#4ab07a'], [wx1 - 60, '#e86a4a']]; nb.forEach(([x, col]) => { c.fillStyle = col; c.save(); c.translate(x, wy1 - 20); c.rotate(-0.08); c.fillRect(-34, -100, 68, 96); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(-28, -86, 40, 6); c.restore(); });
  const cx = (wx0 + wx1) / 2; c.save(); c.translate(cx, wy1 - 18); c.rotate(0.03); const pg = c.createLinearGradient(-50, -150, 50, 0); pg.addColorStop(0, '#f08ac8'); pg.addColorStop(0.5, '#b86ae0'); pg.addColorStop(1, '#7a5ad8'); c.fillStyle = pg; c.fillRect(-52, -150, 104, 146);
  c.fillStyle = '#ffe890'; starS5(c, 0, -80, 22, 0); c.restore();
  sparkle(c, T, cx, wy1 - 100, 6, 60, SEEDS5 + 3, 0.8);
  c.fillStyle = '#ffffff'; c.save(); c.translate(cx + 56, wy1 - 150); c.rotate(0.2); c.fillRect(-4, 0, 44, 26); c.fillStyle = '#c83a3a'; c.font = '700 14px Lora'; c.textAlign = 'center'; c.fillText('9,90 €', 18, 18); c.restore();
  c.fillStyle = 'rgba(255,255,255,0.22)'; c.beginPath(); c.moveTo(wx0 + 40, wy0); c.lineTo(wx0 + 140, wy0); c.lineTo(wx0 + 30, wy1); c.lineTo(wx0, wy1); c.lineTo(wx0, wy0 + 80); c.closePath(); c.fill();
  c.strokeStyle = '#e8d8a8'; c.lineWidth = 5; c.strokeRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  const dx0 = x1 - 190, dx1 = x1 - 30; c.fillStyle = '#e8c890'; c.fillRect(dx0, top + 120, dx1 - dx0, base - top - 120); c.strokeStyle = '#1a2e5a'; c.lineWidth = 10; c.strokeRect(dx0 + 6, top + 126, dx1 - dx0 - 12, base - top - 126); c.fillStyle = '#e8d8a8'; c.fillRect(dx0 + 20, top + 250, 10, 50);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, cx, wy0 + 120, 320, '#ffc880', 0.18 + 0.1 * nt); c.restore(); }
function starS5(c, x, y, r, rot) { c.beginPath(); for (let i = 0; i < 16; i++) { const a = rot + i * Math.PI / 8, rr = i % 2 ? r * 0.5 : r; i ? c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fill(); }
// the street of S03 with the stationer's next door
function streetS5(c, T, o = {}) { const it = o.items; streetS3(c, T, NXS(o, { items: push => { push(1399, () => papeterieS5(c, T, o.night || 0)); if (it) it(push); } })); }

// the shop window close-up: the glitter notebook, its price tag (o: z cx cy, dim, glowK, tag (0..1 highlight of the price))
function vitrineS5(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#1a2440'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1100, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  const g = c.createLinearGradient(0, -200, 0, 2200); g.addColorStop(0, '#f6e2bc'); g.addColorStop(1, '#d8a868'); c.fillStyle = g; c.fillRect(-400, -400, W + 800, H + 800);
  c.fillStyle = 'rgba(120,80,40,0.12)'; for (let x = -400; x < W + 400; x += 90) c.fillRect(x, -400, 4, H + 800); // wallpaper stripes at the back of the window
  c.fillStyle = '#8a5a34'; c.fillRect(-400, 1500, W + 800, 40); const sg = c.createLinearGradient(0, 1540, 0, 2400); sg.addColorStop(0, '#b07a4a'); sg.addColorStop(1, '#6a4428'); c.fillStyle = sg; c.fillRect(-400, 1540, W + 800, 900); // the display shelf
  // pencils in a pot, notebooks on easels, a ruler
  c.fillStyle = '#3a6ad8'; c.beginPath(); c.roundRect(860, 1340, 150, 170, 18); c.fill(); ['#e84a4a', '#f2c14e', '#4ab07a', '#7a5ad8', '#e86ab0'].forEach((col, i) => { c.save(); c.translate(880 + i * 28, 1350); c.rotate(-0.2 + i * 0.1); c.fillStyle = col; c.fillRect(-9, -190, 18, 200); c.fillStyle = '#e8c89a'; c.beginPath(); c.moveTo(-9, -190); c.lineTo(9, -190); c.lineTo(0, -222); c.closePath(); c.fill(); c.restore(); });
  [[90, '#3a8ad8', -0.1], [1000, '#4ab07a', 0.1]].forEach(([x, col, r]) => { c.save(); c.translate(x, 1500); c.rotate(r); c.fillStyle = 'rgba(20,10,6,0.3)'; c.fillRect(-110, -290, 230, 300); c.fillStyle = col; c.fillRect(-120, -300, 230, 300); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(-100, -260, 120, 14); c.fillRect(-100, -230, 80, 10); c.restore(); });
  // the glitter notebook on its easel, in the light
  const cx = 540, cy = 1180; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, cx, cy, 520, '#ffc8f0', 0.3 * (o.glowK === undefined ? 1 : o.glowK)); c.restore();
  c.fillStyle = '#5a3a24'; c.save(); c.translate(cx, 1500); c.fillRect(-150, -20, 300, 20); c.rotate(0.15); c.fillRect(-10, -420, 20, 420); c.restore();
  c.save(); c.translate(cx, cy); c.rotate(-0.04); c.fillStyle = 'rgba(20,10,6,0.35)'; c.fillRect(-196, -246, 400, 520);
  const pg = c.createLinearGradient(-200, -260, 200, 260); pg.addColorStop(0, '#f6a0d8'); pg.addColorStop(0.5, '#c070e8'); pg.addColorStop(1, '#6a58d8'); c.fillStyle = pg; c.fillRect(-206, -262, 400, 520);
  c.fillStyle = '#4a3aa8'; c.fillRect(-206, -262, 34, 520); for (let i = 0; i < 12; i++) { c.fillStyle = '#d8d0e8'; c.beginPath(); c.arc(-189, -236 + i * 42, 8, 0, 6.283); c.fill(); } // the spiral
  const R = rng(SEEDS5 + 9); for (let i = 0; i < 160; i++) { const px = -160 + R() * 340, py = -250 + R() * 500, tw = 0.5 + 0.5 * Math.sin((T + 100) * 4 + i * 1.7); c.fillStyle = `rgba(255,${200 + R() * 55 | 0},${220 + R() * 35 | 0},${0.25 + 0.55 * tw})`; c.fillRect(px, py, 4, 4); } // glitter
  c.fillStyle = '#fff2a8'; starS5(c, 10, -40, 90, (T + 100) * 0.1); c.fillStyle = '#ffffff'; c.globalAlpha = 0.6; starS5(c, 10, -40, 40, (T + 100) * 0.1); c.globalAlpha = 1;
  c.fillStyle = 'rgba(255,255,255,0.85)'; c.font = 'italic 700 46px Lora'; c.textAlign = 'center'; c.fillText('Mes secrets', 10, 150); c.restore();
  sparkle(c, T, cx, cy - 40, 14, 300, SEEDS5 + 11, 0.9);
  // the price tag on its string
  const tx = 780, ty = 860, sw = Math.sin((T + 100) * 1.2) * 0.06; c.strokeStyle = '#8a6a4a'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx + 150, cy - 230); c.lineTo(tx, ty); c.stroke();
  c.save(); c.translate(tx, ty); c.rotate(0.25 + sw); c.fillStyle = 'rgba(20,10,6,0.3)'; c.fillRect(-6, 6, 200, 104); c.fillStyle = '#fffaf0'; c.beginPath(); c.moveTo(-10, 50); c.lineTo(20, 0); c.lineTo(190, 0); c.lineTo(190, 100); c.lineTo(20, 100); c.closePath(); c.fill();
  c.fillStyle = '#d8c8b0'; c.beginPath(); c.arc(16, 50, 7, 0, 6.283); c.fill(); c.fillStyle = '#c83a3a'; c.font = '700 54px Lora'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('9,90 €', 108, 52);
  if (o.tag) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 100, 50, 160, '#ffd890', 0.4 * o.tag); c.restore(); } c.restore();
  // the glass: reflections of the street (a lamp, streaks)
  c.fillStyle = 'rgba(255,255,255,0.12)'; c.beginPath(); c.moveTo(-100, -400); c.lineTo(160, -400); c.lineTo(-180, 2400); c.lineTo(-440, 2400); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.07)'; c.beginPath(); c.moveTo(700, -400); c.lineTo(780, -400); c.lineTo(500, 2400); c.lineTo(420, 2400); c.closePath(); c.fill();
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 980, 420, 160, '#ffcf8a', 0.3); c.restore();
  c.fillStyle = '#1a2e5a'; c.fillRect(-400, -400, W + 800, 330); c.fillRect(-400, -400, 120, H + 800); // the blue frame of the window
  c.fillStyle = '#e8d8a8'; c.fillRect(-400, -78, W + 800, 8); c.fillRect(-288, -400, 8, H + 800);
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.32 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.25, W / 2, H * 0.55, H * 0.75); v.addColorStop(0, 'rgba(10,6,10,0)'); v.addColorStop(1, 'rgba(10,6,10,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- a blurred copy of a set, drawn ONCE into a cache (blur filters are far too slow per frame) — backgrounds of the close-ups
const _bgS5 = {};
function blurBgS5(key, fn) { if (_bgS5[key]) return _bgS5[key]; const a = document.createElement('canvas'); a.width = W; a.height = H; const ac = a.getContext('2d'); fn(ac);
  const b = document.createElement('canvas'); b.width = W; b.height = H; const bc = b.getContext('2d'); bc.filter = 'blur(14px)'; bc.drawImage(a, 0, 0); bc.filter = 'none'; return (_bgS5[key] = b); }

// ---------- the open hand (palm up, seen from above), the change in it: coins + the red note. o: close (0..1 the fingers close on the note),
// glowK (the note glows), bg 'street' | 'shop', z cx cy, dim, shake, coins (false: only the note)
function sleeveS5(c) { const sk = LINA5.skin; // the wrist and the olive sleeve coming from the bottom right
  c.fillStyle = mix(sk, '#000000', 0.08); c.beginPath(); c.moveTo(90, 60); c.quadraticCurveTo(170, 90, 230, 190); c.lineTo(120, 290); c.quadraticCurveTo(60, 190, -10, 150); c.closePath(); c.fill();
  c.fillStyle = mix(LINA5.robe, '#000000', 0.15); c.beginPath(); c.moveTo(220, 170); c.lineTo(900, 640); c.lineTo(900, 1200); c.lineTo(60, 330); c.closePath(); c.fill();
  c.fillStyle = mix(LINA5.robe, '#000000', 0.38); c.beginPath(); c.ellipse(150, 250, 66, 112, -0.85, 0, 6.283); c.fill(); c.strokeStyle = LINA5.trim; c.lineWidth = 8; c.beginPath(); c.ellipse(168, 264, 64, 110, -0.85, -1.5, 1.6); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.08)'; c.beginPath(); c.moveTo(260, 230); c.lineTo(900, 700); c.lineTo(900, 760); c.lineTo(230, 280); c.closePath(); c.fill(); }
function palmS5(c) { const sk = LINA5.skin, skD = mix(sk, '#000000', 0.22), skL = mix(sk, '#ffffff', 0.18);
  sleeveS5(c);
  const pg = c.createRadialGradient(-20, -10, 20, 0, 0, 230); pg.addColorStop(0, skL); pg.addColorStop(1, sk); c.fillStyle = pg; c.beginPath(); c.ellipse(0, 0, 200, 170, -0.5, 0, 6.283); c.fill();
  c.strokeStyle = hexA(skD, 0.5); c.lineWidth = 4; c.beginPath(); c.moveTo(-120, -40); c.quadraticCurveTo(0, 40, 110, 10); c.moveTo(-90, -100); c.quadraticCurveTo(10, -60, 120, -80); c.stroke(); // palm lines
  c.fillStyle = sk; c.save(); c.translate(-150, 70); c.rotate(-2.35); c.beginPath(); c.roundRect(-36, 0, 72, 170, 36); c.fill(); c.restore(); // thumb
  // fingers, gently curled (a little shorter, the tips lighter: palm up)
  [[-118, -118, -2.05, 150], [-40, -160, -1.8, 175], [48, -165, -1.55, 165], [124, -136, -1.3, 130]].forEach(([fx, fy, a, L], i) => { c.save(); c.translate(fx, fy); c.rotate(a);
    c.fillStyle = mix(sk, '#000000', 0.05 * i); c.beginPath(); c.roundRect(-32, -32, L + 32, 64, 32); c.fill(); c.fillStyle = hexA(skL, 0.6); c.beginPath(); c.ellipse(L - 14, 0, 18, 22, 0, 0, 6.283); c.fill();
    c.strokeStyle = hexA(skD, 0.45); c.lineWidth = 3; [0.35, 0.7].forEach(u => { c.beginPath(); c.moveTo(L * u, -18); c.lineTo(L * u, 18); c.stroke(); }); c.restore(); }); }
// the fist closed on the note (the note sticks out between the thumb and the fingers)
function fistS5(c, glowK = 0) { const sk = LINA5.skin, skD = mix(sk, '#000000', 0.25), skL = mix(sk, '#ffffff', 0.15);
  sleeveS5(c);
  c.save(); c.translate(-60, -150); c.rotate(-0.75); billS5(c, 0, 0, 1.5, 0, 10, glowK); c.restore(); // the corner of the note, out of the top of the fist
  c.save(); c.rotate(-0.5); const g = c.createLinearGradient(0, -150, 0, 150); g.addColorStop(0, skL); g.addColorStop(1, mix(sk, '#000000', 0.12)); c.fillStyle = g; c.beginPath(); c.roundRect(-190, -130, 360, 250, 110); c.fill();
  c.fillStyle = skD; for (let i = 0; i < 3; i++) { c.fillRect(-100 + i * 80, -120, 5, 150); } // the gaps between the folded fingers
  c.fillStyle = skL; for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(-140 + i * 80, -118, 34, 16, 0, 0, 6.283); c.fill(); } // knuckles
  c.fillStyle = mix(sk, '#000000', 0.04); c.beginPath(); c.roundRect(-200, 10, 250, 74, 37); c.fill(); c.strokeStyle = hexA(skD, 0.5); c.lineWidth = 3; c.beginPath(); c.moveTo(-60, 20); c.lineTo(-60, 76); c.stroke(); // the thumb across
  c.fillStyle = hexA(skL, 0.7); c.beginPath(); c.ellipse(-170, 46, 24, 26, 0, 0, 6.283); c.fill(); c.restore(); }
function handCloseS5(c, T, o = {}) { const z = o.z || 1, k = clamp(o.close || 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  const bg = o.bg === 'shop' ? blurBgS5('shop', cc => bakeryS5(cc, 2, { z: 1.4, cx: 600, cy: 1350, people: false })) : blurBgS5('street', cc => streetS5(cc, 2, { z: 1.6, cx: 900, cy: 1500, night: 0.4 }));
  c.drawImage(bg, 0, 0); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1150, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  const kf = ease(clamp((k - 0.25) / 0.5)); c.save(); c.translate(560, 1260); c.rotate(-0.12); c.scale(1.35, 1.35);
  if (kf < 1) { c.save(); c.globalAlpha *= 1 - kf; palmS5(c);
    if (o.coins !== false) { coinS5(c, -60, 70, 46, 2, 0.75); coinS5(c, 40, 100, 40, 1, 0.75); coinS5(c, 100, 30, 30, 'c', 0.75); coinS5(c, -10, 10, 26, 'c', 0.75); coinS5(c, 130, 110, 22, 'c', 0.75); }
    billS5(c, 10, -40, 2.4, -0.35, 10, o.glowK || 0); c.restore(); }
  if (kf > 0) { c.save(); c.globalAlpha *= kf; fistS5(c, o.glowK || 0); c.restore(); }
  c.restore();
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.32 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.6, H * 0.22, W / 2, H * 0.6, H * 0.72); v.addColorStop(0, 'rgba(10,6,8,0)'); v.addColorStop(1, 'rgba(10,6,8,0.62)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- the counter close-up (seen from above): the marble top, a tray of croissants, Lina's hand slides the note, the assistant's hand
const _mbS5 = {};
function marbleS5() { if (_mbS5.c) return _mbS5.c; const cv = document.createElement('canvas'); cv.width = 1400; cv.height = 2400; const c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, 1400, 2400); g.addColorStop(0, '#ece4d8'); g.addColorStop(1, '#d4c8b6'); c.fillStyle = g; c.fillRect(0, 0, 1400, 2400);
  const R = rng(SEEDS5 + 21); c.lineCap = 'round'; for (let i = 0; i < 26; i++) { let x = R() * 1400, y = R() * 2400; c.strokeStyle = `rgba(120,110,100,${0.08 + R() * 0.16})`; c.lineWidth = 1 + R() * 3; c.beginPath(); c.moveTo(x, y);
    for (let k = 0; k < 8; k++) { x += (R() - 0.3) * 160; y += (R() - 0.5) * 160; c.lineTo(x, y); } c.stroke(); }
  return (_mbS5.c = cv); }
function counterCloseS5(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#2a1a10'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1150, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  c.drawImage(marbleS5(), -160, -240);
  c.fillStyle = '#5a3a22'; c.fillRect(-160, 2150, 1400, 260); c.fillStyle = '#d8b060'; c.fillRect(-160, 2146, 1400, 8); // the front edge of the counter (wood + brass)
  // tray of croissants (top left), paper bags (top right), the base of the till (top)
  c.fillStyle = 'rgba(20,10,6,0.25)'; c.beginPath(); c.roundRect(-110, 330, 560, 380, 30); c.fill(); c.fillStyle = '#9a6a3a'; c.beginPath(); c.roundRect(-120, 310, 560, 380, 30); c.fill(); c.fillStyle = '#b8844a'; c.beginPath(); c.roundRect(-96, 334, 512, 332, 22); c.fill();
  for (let i = 0; i < 6; i++) { const x = -20 + (i % 3) * 160, y = 420 + Math.floor(i / 3) * 150; c.save(); c.translate(x, y); c.rotate(0.3);
    const g = c.createRadialGradient(-10, -20, 10, 0, 0, 80); g.addColorStop(0, '#f4c070'); g.addColorStop(1, '#b8702a'); c.fillStyle = g; c.beginPath(); c.moveTo(-80, 20); c.quadraticCurveTo(0, -70, 80, 20); c.quadraticCurveTo(0, 0, -80, 20); c.fill();
    c.strokeStyle = '#8a4a1a'; c.lineWidth = 3; [-30, 0, 30].forEach(dx => { c.beginPath(); c.moveTo(dx - 4, -34); c.lineTo(dx + 6, 10); c.stroke(); }); c.restore(); }
  c.fillStyle = '#c8a878'; [[820, 280], [860, 300], [900, 320]].forEach(([x, y]) => { c.save(); c.translate(x, y); c.rotate(0.1); c.fillStyle = 'rgba(20,10,6,0.2)'; c.fillRect(-90, -50, 200, 300); c.fillStyle = '#d8b888'; c.fillRect(-100, -60, 200, 300); c.fillStyle = '#b89868'; c.fillRect(-100, -60, 200, 26); c.restore(); });
  c.fillStyle = '#3a3a40'; c.beginPath(); c.roundRect(300, -300, 420, 380, 30); c.fill(); c.fillStyle = '#4a4a52'; c.beginPath(); c.roundRect(320, -280, 380, 330, 22); c.fill(); // the till
  c.fillStyle = '#2a2a30'; c.fillRect(380, 60, 260, 40);
  // the note (and Lina's hand pinching it), sliding up from the bottom; the assistant's hand coming down to it
  const sl = ease(clamp(o.slide === undefined ? 1 : o.slide)), bx = 560, by = lerp(1900, 1320, sl);
  billS5(c, bx, by, 3.6, -0.08, 10, o.glowK || 0);
  if (o.lina !== false) handPinchS4(c, bx + 40, by + 160, 1.25, 1.45, LINA5.robe, LINA5.skin, LINA5.trim);
  if (o.vend) { const v = ease(clamp(o.vend)); handPinchS4(c, bx - 80, lerp(-200, by - 150, v), 1.2, -1.7, VEND5.robe, VEND5.skin, VEND5.trim); }
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 540, 700, 900, '#ffd890', 0.16); c.restore();
  if (o.dim) { c.fillStyle = `rgba(14,10,30,${0.35 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.58, H * 0.25, W / 2, H * 0.58, H * 0.75); v.addColorStop(0, 'rgba(10,4,2,0)'); v.addColorStop(1, 'rgba(10,4,2,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- the bakery, inside (central set). o: z cx cy shake; door (0..1 open) ; items(push); post; dim; tint; people (false: no default queue)
const gx5 = (x, y) => VPX5 + (x - VPX5) * (y - VPY5) / (B5 - VPY5); // a point drawn at x on the back line, slid to the depth y
function loafS5(c, x, y, s, col = '#c8803a') { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, 40 * s, 26 * s, 0, Math.PI, 0); c.fill(); c.fillStyle = mix(col, '#000000', 0.25); c.fillRect(x - 40 * s, y - 2, 80 * s, 4);
  c.strokeStyle = '#f0c080'; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(x - 20 * s, y - 14 * s); c.lineTo(x - 6 * s, y - 20 * s); c.moveTo(x + 2 * s, y - 16 * s); c.lineTo(x + 18 * s, y - 20 * s); c.stroke(); }
function bakeryS5(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx === undefined ? 520 : o.cx, o.cy || 1200, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#2a1a12'; c.fillRect(0, 0, W, H); c.restore();
  // ceiling + beam, back wall (warm paint above, cream tiles below), skirting
  c.fillStyle = '#5a3a26'; c.fillRect(-1600, -1000, 4600, 1380); c.fillStyle = '#3e2618'; c.fillRect(-1600, 340, 4600, 40);
  const wg = c.createLinearGradient(0, 380, 0, B5); wg.addColorStop(0, '#c89a6a'); wg.addColorStop(0.4, '#e2c294'); wg.addColorStop(1, '#d8b888'); c.fillStyle = wg; c.fillRect(-1600, 380, 4600, B5 - 380);
  c.fillStyle = '#efe6d4'; c.fillRect(-1600, 880, 4600, B5 - 880); c.strokeStyle = 'rgba(140,120,90,0.25)'; c.lineWidth = 2; for (let x = -1600; x < 3000; x += 60) { c.beginPath(); c.moveTo(x, 880); c.lineTo(x, B5); c.stroke(); } for (let y = 880; y < B5; y += 30) { c.beginPath(); c.moveTo(-1600, y); c.lineTo(3000, y); c.stroke(); }
  c.fillStyle = '#8a5a34'; c.fillRect(-1600, 868, 4600, 14);
  // pendant lamps
  [[60, 560], [540, 590], [1500, 560]].forEach(([x, y]) => { c.strokeStyle = '#2a1a10'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 380); c.lineTo(x, y - 40); c.stroke(); c.fillStyle = '#2e4a3e'; c.beginPath(); c.moveTo(x - 60, y); c.quadraticCurveTo(x, y - 80, x + 60, y); c.closePath(); c.fill(); c.fillStyle = '#ffe8b0'; c.beginPath(); c.ellipse(x, y, 40, 8, 0, 0, 6.283); c.fill(); });
  // the bread shelves on the back wall (behind the counter): baskets of baguettes, round loaves, crowns
  const sx0 = -440, sx1 = 720; [820, 960, 1100].forEach(y => { c.fillStyle = '#7a4a28'; c.fillRect(sx0, y, sx1 - sx0, 18); c.fillStyle = 'rgba(30,14,6,0.3)'; c.fillRect(sx0, y + 18, sx1 - sx0, 12); });
  c.fillStyle = '#5a3420'; c.fillRect(sx0 - 20, 640, 22, B5 - 640); c.fillRect(sx1, 640, 22, B5 - 640);
  for (let i = 0; i < 7; i++) { const bx = sx0 + 90 + i * 160; for (let k = 0; k < 4; k++) { c.save(); c.translate(bx - 30 + k * 20, 820); c.rotate(-0.25 + k * 0.17); const g = c.createLinearGradient(-10, 0, 10, 0); g.addColorStop(0, '#b8742e'); g.addColorStop(0.5, '#e0a456'); g.addColorStop(1, '#a8662a'); c.fillStyle = g; c.beginPath(); c.roundRect(-10, -170, 20, 170, 10); c.fill(); c.strokeStyle = '#f4d090'; c.lineWidth = 2.5; for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(-5, -150 + j * 34); c.lineTo(5, -156 + j * 34); c.stroke(); } c.restore(); }
    c.fillStyle = '#a8784a'; c.beginPath(); c.moveTo(bx - 66, 820); c.lineTo(bx + 66, 820); c.lineTo(bx + 56, 770); c.lineTo(bx - 56, 770); c.closePath(); c.fill(); c.strokeStyle = '#7a5030'; c.lineWidth = 2; for (let j = 0; j < 3; j++) { c.beginPath(); c.moveTo(bx - 60, 780 + j * 14); c.lineTo(bx + 60, 780 + j * 14); c.stroke(); } } // wicker baskets
  for (let i = 0; i < 12; i++) loafS5(c, sx0 + 60 + i * 96, 960, 0.95, i % 3 ? '#c8803a' : '#a8642a');
  for (let i = 0; i < 9; i++) { const x = sx0 + 80 + i * 126; c.strokeStyle = '#c88a40'; c.lineWidth = 16; c.beginPath(); c.ellipse(x, 1084, 46, 16, 0, Math.PI, 0); c.stroke(); } // crowns
  // the blackboard, the door (street at dusk behind the glass, a bell), the shop window
  c.fillStyle = '#6a4a2a'; c.fillRect(752, 812, 176, 236); c.fillStyle = '#26302c'; c.fillRect(764, 824, 152, 212);
  c.fillStyle = 'rgba(240,240,230,0.85)'; c.font = 'italic 600 22px Lora'; c.textAlign = 'left'; c.fillText('Baguette', 776, 864); c.fillText('Croissant', 776, 930); c.fillText('Pain choc.', 776, 996);
  c.font = '700 22px Lora'; c.textAlign = 'right'; c.fillText('1,20', 906, 892); c.fillText('1,10', 906, 958); c.fillText('1,30', 906, 1024); c.textAlign = 'left';
  const D = DOOR5, dop = clamp(o.door || 0); c.fillStyle = '#2e4a3e'; c.fillRect(D.x0 - 18, D.top - 18, D.x1 - D.x0 + 36, B5 - D.top + 18);
  const streetG = (x0, y0, x1, y1) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#3a3a6a'); g.addColorStop(0.55, '#b0706a'); g.addColorStop(1, '#5a4a4a'); c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    c.fillStyle = 'rgba(30,26,40,0.8)'; c.fillRect(x0, y0 + (y1 - y0) * 0.28, x1 - x0, (y1 - y0) * 0.5); const R = rng(SEEDS5 + x0); for (let i = 0; i < 8; i++) { c.fillStyle = `rgba(255,${190 + R() * 50 | 0},110,0.75)`; c.fillRect(x0 + R() * (x1 - x0 - 30), y0 + (y1 - y0) * (0.32 + R() * 0.3), 22, 30); } };
  streetG(D.x0, D.top, D.x1, B5);
  c.save(); c.translate(D.x0, 0); c.scale(1 - 0.75 * dop, 1); c.fillStyle = 'rgba(46,74,62,0.95)'; c.fillRect(0, D.top, D.x1 - D.x0, 40); c.fillRect(0, B5 - 70, D.x1 - D.x0, 70); c.fillRect(0, D.top, 20, B5 - D.top); c.fillRect(D.x1 - D.x0 - 20, D.top, 20, B5 - D.top);
  c.fillStyle = 'rgba(200,220,240,0.12)'; c.fillRect(20, D.top + 40, D.x1 - D.x0 - 40, B5 - D.top - 110); c.fillStyle = '#d8b060'; c.fillRect(D.x1 - D.x0 - 50, 980, 12, 70);
  c.fillStyle = '#f4efe6'; c.fillRect(60, 880, 120, 44); c.fillStyle = '#2e7a4a'; c.font = '700 22px Lora'; c.textAlign = 'center'; c.fillText('OUVERT', 120, 910); c.textAlign = 'left'; c.restore();
  const bsw = Math.sin((T + 100) * 9) * 0.5 * dop * (1 - dop) * 4; c.save(); c.translate(D.x1 - 30, D.top - 18); c.rotate(bsw); c.strokeStyle = '#8a6a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 22); c.stroke(); c.fillStyle = '#e0b84a'; c.beginPath(); c.moveTo(-16, 50); c.quadraticCurveTo(-14, 20, 0, 20); c.quadraticCurveTo(14, 20, 16, 50); c.closePath(); c.fill(); c.restore(); // the bell
  const wx0 = 1290, wx1 = 1900, wy0 = 720, wy1 = 1120; c.fillStyle = '#2e4a3e'; c.fillRect(wx0 - 16, wy0 - 16, wx1 - wx0 + 32, wy1 - wy0 + 32); streetG(wx0, wy0, wx1, wy1);
  for (let x = wx0, i = 0; x < wx1; x += 60, i++) { c.fillStyle = i % 2 ? '#f2e8d4' : '#b8343a'; c.fillRect(x, wy0, 60, 36); } // the awning seen from inside
  c.fillStyle = 'rgba(255,255,255,0.12)'; c.beginPath(); c.moveTo(wx0 + 60, wy0); c.lineTo(wx0 + 180, wy0); c.lineTo(wx0 + 60, wy1); c.lineTo(wx0 - 30 + 60, wy1); c.closePath(); c.fill();
  c.fillStyle = '#7a4a28'; c.fillRect(wx0 - 30, wy1 + 16, wx1 - wx0 + 60, 18); // sill with a plant
  c.fillStyle = '#b8643a'; c.beginPath(); c.moveTo(1780, wy1 + 16); c.lineTo(1850, wy1 + 16); c.lineTo(1840, wy1 - 40); c.lineTo(1790, wy1 - 40); c.closePath(); c.fill(); c.fillStyle = '#4a8a4a'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(1815 + Math.cos(i) * 30, wy1 - 70 - Math.sin(i * 2) * 20, 26, 12, i, 0, 6.283); c.fill(); }
  // floor: terracotta and cream tiles in perspective
  c.fillStyle = '#e0d2bc'; c.fillRect(-1600, B5, 4600, 1600); const rows = []; for (let k = 0, y = B5; y < 2700; k++) { rows.push(y); y += 26 + k * 16; }
  for (let r = 0; r < rows.length - 1; r++) for (let i = -16; i < 26; i++) { if ((i + r) % 2) continue; const xa = i * 110, xb = xa + 110, ya = rows[r], yb = rows[r + 1];
    c.fillStyle = '#b8806a'; c.beginPath(); c.moveTo(gx5(xa, ya), ya); c.lineTo(gx5(xb, ya), ya); c.lineTo(gx5(xb, yb), yb); c.lineTo(gx5(xa, yb), yb); c.closePath(); c.fill(); }
  const fsh = c.createLinearGradient(0, B5, 0, 2700); fsh.addColorStop(0, 'rgba(40,20,10,0.28)'); fsh.addColorStop(0.4, 'rgba(40,20,10,0.05)'); fsh.addColorStop(1, 'rgba(30,14,6,0.35)'); c.fillStyle = fsh; c.fillRect(-1600, B5, 4600, 1520);
  c.fillStyle = '#6a4228'; c.fillRect(-1600, B5 - 18, 4600, 18);
  const items = [];
  // the assistant behind the counter is pushed by the scene (items) at y < counter back; the counter itself at y = CT5.base - 80
  items.push({ y: CT5.base - 81, fn: () => counterS5(c, T, o) });
  if (o.people !== false && o.queue) { items.push({ y: 1645, fn: () => custAS5(c, T, { x: 830, y: 1645, dir: -1, armUp: 0.3 }) }); items.push({ y: 1690, fn: () => custBS5(c, T, { x: 990, y: 1690, dir: -1, lean: -0.02 }) }); }
  if (o.items) o.items((y, fn) => items.push({ y, fn }));
  items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 60, 640, 520, '#ffcf8a', 0.22); glow(c, 540, 680, 560, '#ffcf8a', 0.22); glow(c, 1500, 640, 420, '#ffcf8a', 0.15); glow(c, 0, 1250, 600, '#ffd890', 0.12); c.restore();
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.3 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,6,4,0)'); v.addColorStop(1, `rgba(10,6,4,${0.45 + 0.2 * (o.dim || 0)})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); } }
// the counter: wooden front, marble top, a glass display of pastries, the till, paper bags; o.coins = coins spread on the top (counting)
function counterS5(c, T, o = {}) { const { x0, x1, top, base, k } = CT5, bt = VPY5 + (top - VPY5) * 1, yb = base - 80, ytb = yb - (base - top) * k, X = x => VPX5 + (x - VPX5) * k;
  c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse((x0 + x1) / 2, base + 6, (x1 - x0) * 0.56, 22, 0, 0, 6.283); c.fill();
  // marble top (front edge y = top, back edge y = ytb)
  const mg = c.createLinearGradient(0, ytb, 0, top); mg.addColorStop(0, '#d8cebe'); mg.addColorStop(1, '#efe8dc'); c.fillStyle = mg; c.beginPath(); c.moveTo(X(x0 - 14), ytb); c.lineTo(X(x1 + 14), ytb); c.lineTo(x1 + 14, top); c.lineTo(x0 - 14, top); c.closePath(); c.fill();
  // the glass display (left part)
  const gx0 = x0 + 20, gx1 = 200, gh = 150; c.fillStyle = 'rgba(60,40,30,0.35)'; c.fillRect(X(gx0), ytb - gh * k, X(gx1) - X(gx0), gh * k);
  c.fillStyle = '#e8dcc8'; c.fillRect(X(gx0), ytb - 72 * k, X(gx1) - X(gx0), 6); // shelf
  for (let i = 0; i < 6; i++) { const px = gx0 + 50 + i * 96; c.save(); c.translate(px, top - 14); const g = c.createRadialGradient(-6, -12, 4, 0, 0, 36); g.addColorStop(0, '#f4c070'); g.addColorStop(1, '#b8702a'); c.fillStyle = g; c.beginPath(); c.moveTo(-36, 6); c.quadraticCurveTo(0, -34, 36, 6); c.quadraticCurveTo(0, -2, -36, 6); c.fill(); c.restore(); } // croissants
  for (let i = 0; i < 5; i++) { const px = gx0 + 70 + i * 116, py = top - 96; c.fillStyle = '#e8c07a'; c.beginPath(); c.ellipse(px, py, 34, 12, 0, 0, 6.283); c.fill(); c.fillStyle = i % 2 ? '#c83a4a' : '#e8a030'; c.beginPath(); c.ellipse(px, py - 6, 26, 8, 0, 0, 6.283); c.fill(); } // tartlets
  c.fillStyle = 'rgba(220,236,245,0.16)'; c.fillRect(gx0, top - gh, gx1 - gx0, gh); c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 3; c.strokeRect(gx0, top - gh, gx1 - gx0, gh); c.beginPath(); c.moveTo(gx0, top - gh); c.lineTo(X(gx0), ytb - gh * k); c.lineTo(X(gx1), ytb - gh * k); c.lineTo(gx1, top - gh); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.22)'; c.beginPath(); c.moveTo(gx0 + 60, top - gh); c.lineTo(gx0 + 140, top - gh); c.lineTo(gx0 + 90, top); c.lineTo(gx0 + 10, top); c.closePath(); c.fill();
  // the till (back towards us) + the little customer display
  const tx = 300; c.fillStyle = '#3a3a40'; c.beginPath(); c.moveTo(tx - 70, top - 6); c.lineTo(tx + 70, top - 6); c.lineTo(tx + 60, top - 70); c.lineTo(tx - 60, top - 70); c.closePath(); c.fill(); c.fillStyle = '#4a4a52'; c.fillRect(tx - 60, top - 140, 120, 74); c.fillStyle = '#2a2a30'; c.fillRect(tx - 6, top - 170, 12, 34);
  c.fillStyle = '#1a2a22'; c.fillRect(tx - 44, top - 214, 88, 46); c.fillStyle = '#7af0a8'; c.font = '700 26px Lora'; c.textAlign = 'center'; c.fillText(o.till || '1,20', tx, top - 182); c.textAlign = 'left';
  // paper bags + a basket of baguettes at the right end
  c.fillStyle = '#d8b888'; c.fillRect(470, top - 90, 70, 84); c.fillStyle = '#b89868'; c.fillRect(470, top - 90, 70, 14);
  if (o.coins) { const R = rng(SEEDS5 + 31); for (let i = 0; i < 9; i++) coinS5(c, tx + 90 + R() * 160 - 40, top - 10 - R() * 30, 9, i % 3 ? 'c' : 2, 0.45); }
  if (o.billTop) billS5(c, 640, top - 18, 0.55, -0.15, 10, o.billGlow || 0); // the note lying on the counter
  // the wooden front
  const fg = c.createLinearGradient(0, top, 0, base); fg.addColorStop(0, '#8a5a34'); fg.addColorStop(1, '#5a3820'); c.fillStyle = fg; c.fillRect(x0, top, x1 - x0, base - top);
  c.strokeStyle = 'rgba(30,14,6,0.35)'; c.lineWidth = 3; for (let x = x0 + 70; x < x1; x += 70) { c.beginPath(); c.moveTo(x, top + 24); c.lineTo(x, base - 30); c.stroke(); }
  c.fillStyle = '#d8b060'; c.fillRect(x0, top + 6, x1 - x0, 8); c.fillStyle = '#3a2412'; c.fillRect(x0, base - 30, x1 - x0, 30);
  c.fillStyle = '#efe8dc'; c.fillRect(x0 - 14, top - 4, x1 - x0 + 28, 12); }

// ---------- the hero frame (first and last image): the street at dusk, Lina in front of the bakery, the change in her open hand, the red note glowing
const HERO5 = { z: 1.3, cx: 930, cy: 1330, night: 0.35 }, LIHERO = { x: 1060, y: 1700 };
const heroItemsS5 = (c, T, o = {}) => push => push(LIHERO.y, () => linaS5(c, T, NXS(LIHERO, { dir: 1, reach: 0.5, bread: 1, bill: 10, billS: 0.42, billGlow: 0.8, billRot: -0.15, lean: 0.03 }, o)));
function heroS5(c, T, o = {}) { streetS5(c, T, NXS(HERO5, { items: heroItemsS5(c, T, o.l || {}) }, o)); }
function hookTextsS5(c, a) { if (a <= 0) return; quoteS4(c, 'ON LUI A RENDU', '10 € DE TROP…', a, 260, 80, 104, 1); seriesTagS5(c, a); }
