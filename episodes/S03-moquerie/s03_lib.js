
// =====================================================================================================================
// ---------- série « Mises en situation », épisode 3 : la moquerie — « Elles tiennent avec du scotch ! » (Al-Hujurat 11 ; Sahih Muslim 2564)
// Two schoolboys: Ilyès (12, burgundy jacket, brand-new white sneakers) and Sofiane (12, the new boy: slate hoodie, worn sneakers held together
// with grey tape — never white) + Nour, Sofiane's little sister (7, pink coat, rose scarf) + two friends. Everybody is faceless. No prophet is
// shown; the Prophet ﷺ is only named. Invented story (said on screen), lesson from the Qur'an.
// Central set: the school yard (yardS3, morning), revisited the next day; second set: the street with the bakery (streetS3, evening).
// Promise / recurring motif: the sneakers (Sofiane's taped ones; Nour's brand-new ones; Ilyès's white ones side by side with Sofiane's at the end).
const SEEDS3 = 5300, YB3 = 1330, VPX3 = 560, VPY3 = 900; // base line of the school building; vanishing point of the yard / street
const ILYES = { robe: '#8e2a34', wrap: '#4a1a20', inner: '#2e3a52', trim: '#e8e0d0', band: '#e8e0d0', skin: '#b07a58', child: true, agal: false };
const SOFIANE = { robe: '#55606e', wrap: '#2e343c', inner: '#34405a', trim: '#8a9aa8', band: '#8a9aa8', skin: '#a8714f', child: true, agal: false };
const NOUR3 = { robe: '#d0607a', wrap: '#8a2e4c', inner: '#6a4a7a', trim: '#f2c14e', band: '#f2c14e', skin: '#b07a58', child: true, covered: true, agal: false };
const KIDA3 = { robe: '#3a7a4a', wrap: '#1e3a26', inner: '#3a3a48', trim: '#e8c050', band: '#e8c050', skin: '#c08a64', child: true, agal: false };
const KIDB3 = { robe: '#d8803a', wrap: '#6a3a18', inner: '#2a3a5a', trim: '#2a3a5a', band: '#2a3a5a', skin: '#9a6444', child: true, agal: false };
// the shoes of each one (sneakerS3 options)
const SH_IL = { col: '#f4f2ee', sole: '#e8e4dc', accent: '#c8343a', lace: '#ffffff', tab: '#c8343a', fresh: 1 };
const SH_SO = { col: '#6a6f78', sole: '#cfc8bc', accent: '#4a4f58', lace: '#d8d0c0', tab: '#3a3f48', tape: 1, worn: 1 };
const SH_NO = { col: '#f6d8e0', sole: '#ffffff', accent: '#e05a8a', velcro: '#e05a8a', tab: '#e05a8a', fresh: 1, kid: 1 };
const SH_KA = { col: '#2a2a30', sole: '#e8e4dc', accent: '#e8c050', lace: '#e8e4dc', tab: '#e8c050' };
const SH_KB = { col: '#3a5a9a', sole: '#e8e4dc', accent: '#f2f2f2', lace: '#f2f2f2', tab: '#f2f2f2' };

function seriesTagS3(c, a) { textGlow(c, 'MISES EN SITUATION  ·  ÉPISODE 3', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }

// ---------- the sneaker (side view, toe toward +x, sole on y = 0; unit length ~104). o: col sole accent lace tab; tape (grey tape round the toe), worn, fresh (shine), velcro, kid
function sneakerS3(c, x, y, s, dir, o = {}) { c.save(); c.translate(x, y); c.scale(s * dir, s);
  const col = o.col || '#888', dk = mix(col, '#000000', 0.3), lt = mix(col, '#ffffff', 0.35);
  // sole (rubber), a little toe spring
  c.fillStyle = o.sole || '#eee'; c.beginPath(); c.moveTo(-44, -14); c.lineTo(52, -14); c.quadraticCurveTo(66, -12, 64, -4); c.quadraticCurveTo(60, 1, 50, 0); c.lineTo(-40, 0); c.quadraticCurveTo(-47, -2, -44, -14); c.closePath(); c.fill();
  c.strokeStyle = mix(o.sole || '#eee', '#000000', 0.3); c.lineWidth = 1.6; c.beginPath(); c.moveTo(-42, -7); c.lineTo(58, -7); c.stroke();
  c.fillStyle = mix(o.sole || '#eee', '#000000', 0.45); c.fillRect(-40, -2, 92, 2);
  // the upper: heel, collar, tongue, lace slope, rounded toe
  const g = c.createLinearGradient(0, -52, 0, -12); g.addColorStop(0, lt); g.addColorStop(0.5, col); g.addColorStop(1, dk); c.fillStyle = g;
  c.beginPath(); c.moveTo(-42, -14); c.quadraticCurveTo(-48, -34, -38, -46); c.quadraticCurveTo(-24, -40, -10, -44); c.quadraticCurveTo(-4, -56, 4, -52);
  c.quadraticCurveTo(28, -40, 44, -30); c.quadraticCurveTo(64, -24, 62, -14); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(20,14,10,0.55)'; c.lineWidth = 2; c.stroke();
  c.fillStyle = mix(col, '#000000', 0.5); c.beginPath(); c.ellipse(-24, -43, 15, 4, -0.15, 0, 6.283); c.fill(); // the opening
  c.fillStyle = lt; c.beginPath(); c.moveTo(38, -14); c.quadraticCurveTo(40, -30, 48, -29); c.quadraticCurveTo(64, -24, 62, -14); c.closePath(); c.fill(); // toe cap
  c.fillStyle = o.tab || dk; c.beginPath(); c.roundRect(-46, -40, 9, 24, 3); c.fill(); // heel tab
  c.strokeStyle = o.accent || dk; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-30, -20); c.quadraticCurveTo(4, -22, 24, -36); c.stroke(); // side band
  if (o.velcro) { c.fillStyle = o.velcro; [[-2, -42], [16, -34]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a - 6, b - 8); c.lineTo(a + 12, b - 2); c.lineTo(a + 10, b + 8); c.lineTo(a - 8, b + 2); c.closePath(); c.fill(); }); }
  else { c.strokeStyle = o.lace || '#fff'; c.lineWidth = 2.6; for (let i = 0; i < 4; i++) { const lx = 2 + i * 9, ly = -50 + i * 5; c.beginPath(); c.moveTo(lx - 4, ly - 2); c.lineTo(lx + 5, ly + 3); c.stroke(); } }
  if (o.fresh) { c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.ellipse(46, -26, 7, 2.5, -0.4, 0, 6.283); c.fill(); c.beginPath(); c.ellipse(-30, -36, 6, 2, 0.2, 0, 6.283); c.fill(); }
  if (o.worn) { c.fillStyle = 'rgba(40,30,20,0.28)'; [[-20, -24, 7, 4], [10, -18, 9, 3], [30, -30, 5, 3], [-36, -30, 4, 6]].forEach(([a, b, w, h]) => { c.beginPath(); c.ellipse(a, b, w, h, 0.3, 0, 6.283); c.fill(); });
    c.strokeStyle = 'rgba(30,20,14,0.5)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-8, -30); c.lineTo(-2, -26); c.lineTo(4, -29); c.moveTo(-30, -26); c.lineTo(-24, -22); c.stroke(); // creases
    c.fillStyle = 'rgba(20,12,8,0.75)'; c.beginPath(); c.moveTo(42, -14); c.quadraticCurveTo(54, -15, 63, -12); c.lineTo(62, -9); c.quadraticCurveTo(52, -11, 42, -12); c.closePath(); c.fill(); } // the sole coming off at the toe
  if (o.tape) { // grey duct tape wound twice round the toe, crinkled, a torn end
    const tg = c.createLinearGradient(0, -40, 0, -8); tg.addColorStop(0, '#d8dce0'); tg.addColorStop(0.45, '#a8aeb6'); tg.addColorStop(1, '#7a8088'); c.fillStyle = tg;
    c.beginPath(); c.moveTo(22, -40); c.lineTo(36, -33); c.lineTo(37, -6); c.lineTo(24, -7); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(40, -31); c.lineTo(52, -26); c.lineTo(54, -21); c.lineTo(51, -17); c.lineTo(55, -13); c.lineTo(52, -6); c.lineTo(40, -6); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(60,64,70,0.6)'; c.lineWidth = 1.4; [[25, -34, 34, -10], [29, -36, 30, -9], [44, -28, 46, -8], [48, -25, 43, -12]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); });
    c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(25, -36, 3, 26); c.fillRect(42, -28, 2, 20);
    c.fillStyle = '#b8bec6'; c.beginPath(); c.moveTo(36, -12); c.lineTo(44, -2); c.lineTo(41, 1); c.lineTo(38, -3); c.lineTo(35, 0); c.closePath(); c.fill(); } // the loose end
  c.restore(); }

// the sneakers drawn over the feet of a standing figure (same maths as the sandals of figureRaw)
function shoesS3(c, b, sh) { if ((b.pose || 'stand') !== 'stand' || !sh) return;
  const s = b.h / 300 * 0.82, d = b.dir || 1, walking = b.walk !== undefined && b.walk !== null, ph = walking ? b.walk * 6.283 : 0, S = Math.sin(ph), st = walking ? 22 : 9;
  const l1 = walking ? Math.max(0, Math.cos(ph)) * 7 : 0, l2 = walking ? Math.max(0, -Math.cos(ph)) * 7 : 0;
  c.save(); c.translate(b.x, b.y); c.scale(d, 1); c.scale(s, s); c.translate(0, walking ? -Math.abs(S) * 3 : 0);
  [[-st * S - (walking ? 0 : 9), l2], [st * S + (walking ? 6 : 12), l1]].forEach(([fx, lift]) => sneakerS3(c, fx + 2, -lift, 0.34, 1, sh));
  c.restore(); }
const headS3 = b => [b.x, b.y - 268 * b.h / 300 * 0.82]; // the (faceless) head of a standing child

// ---------- the kids. o: x y h dir pose walk reach armUp lean laugh (0..1: they rock back laughing) bag (school bag on the back)
function kidS3(c, T, base, sh, o = {}) { const y = o.y, h = o.h || hS1(y) * (o.k || 0.98), d = o.dir || 1;
  const b = NXS({ x: o.x, y, h, dir: d, t: T + (o.ph || 0), light: o.light || 1, wind: 0, ink: 0.8, hood: false, pose: o.pose || 'stand', walk: o.walk, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua });
  const lg = (o.lean || 0) - (o.laugh || 0) * (0.05 + 0.05 * Math.abs(Math.sin((T + (o.ph || 0)) * 7.5)));
  const draw = () => {
    if (o.bag) { const s = h / 300 * 0.82; c.save(); c.translate(o.x - d * 30 * s, y - 150 * s); c.scale(d, 1); c.fillStyle = mix(o.bag, '#000000', 0.25); c.beginPath(); c.roundRect(-34 * s, -62 * s, 50 * s, 92 * s, 14 * s); c.fill();
      c.fillStyle = o.bag; c.beginPath(); c.roundRect(-40 * s, -58 * s, 46 * s, 86 * s, 14 * s); c.fill(); c.fillStyle = mix(o.bag, '#ffffff', 0.25); c.fillRect(-36 * s, -10 * s, 36 * s, 4 * s); c.restore(); } // the school bag, behind the back
    fig(c, base, b); if (!base.covered) hairS1(c, b); shoesS3(c, b, sh); };
  if (lg) lean(c, o.x, y, lg * d, draw); else draw(); return b; }
const ilyesS3 = (c, T, o) => kidS3(c, T, ILYES, SH_IL, NXS({ ph: 1 }, o));
const sofianeS3 = (c, T, o) => kidS3(c, T, SOFIANE, SH_SO, NXS({ ph: 2, bag: '#3a5a8a' }, o));
const nourS3 = (c, T, o) => kidS3(c, T, NOUR3, SH_NO, NXS({ ph: 3, k: 0.74 }, o));
const kidAS3 = (c, T, o) => kidS3(c, T, KIDA3, SH_KA, NXS({ ph: 4, k: 0.96 }, o));
const kidBS3 = (c, T, o) => kidS3(c, T, KIDB3, SH_KB, NXS({ ph: 5, k: 0.93 }, o));
// « HA ! HA ! » rising beside a laughing head (never dots near a face)
function haS3(c, x, y, k, T, side = 1, size = 34) { if (k <= 0) return; T += 100;
  for (let i = 0; i < 2; i++) { const ph = (T * 0.9 + i * 0.5) % 1, a = k * Math.sin(ph * Math.PI); c.save(); c.translate(x + side * (40 + ph * 50 + i * 10), y - 30 - ph * 90); c.rotate(side * (0.15 + 0.1 * i));
    textGlow(c, i ? 'HA !' : 'HA', 0, 0, `italic 700 ${size}px Lora`, '#fff1d6', a * 0.95, '#000', 10); c.restore(); } }

// ---------- perspective helpers (ground plane)
function groundLinesS3(c, y0, x0, x1, step, col, a) { const yb = 2600, k = (yb - VPY3) / (y0 - VPY3); c.strokeStyle = hexA(col, a); c.lineWidth = 2;
  for (let x = x0; x <= x1; x += step) { c.beginPath(); c.moveTo(x, y0); c.lineTo(VPX3 + (x - VPX3) * k, yb); c.stroke(); } }
const gxS3 = (x, y) => VPX3 + (x - VPX3) * (y - VPY3) / (YB3 - VPY3); // a point drawn at x on the back line, slid to the depth y

// ---------- the school yard (central set). o: z cx cy shake; items(push); post; dim; next (the next morning: a little brighter, leaves swept); kids (background kids) ; memory (bluish, blurred flashback)
function cloudS3(c, x, y, s, a) { c.fillStyle = `rgba(255,255,255,${a})`; c.beginPath(); c.ellipse(x, y, 120 * s, 34 * s, 0, 0, 6.283); c.ellipse(x - 60 * s, y - 20 * s, 60 * s, 36 * s, 0, 0, 6.283); c.ellipse(x + 40 * s, y - 30 * s, 70 * s, 44 * s, 0, 0, 6.283); c.fill(); }
function treeS3(c, x, yb, T, s = 1) { T += 100; // a plane tree in autumn, its round grate
  c.fillStyle = 'rgba(10,6,4,0.25)'; c.beginPath(); c.ellipse(x, yb + 4, 170 * s, 26 * s, 0, 0, 6.283); c.fill();
  c.fillStyle = '#4a4a50'; c.beginPath(); c.ellipse(x, yb, 150 * s, 22 * s, 0, 0, 6.283); c.fill(); c.strokeStyle = '#2a2a2e'; c.lineWidth = 3; for (let i = 1; i < 4; i++) { c.beginPath(); c.ellipse(x, yb, 150 * s * i / 4, 22 * s * i / 4, 0, 0, 6.283); c.stroke(); }
  const g = c.createLinearGradient(x - 40 * s, 0, x + 40 * s, 0); g.addColorStop(0, '#8a7a62'); g.addColorStop(0.5, '#b8a888'); g.addColorStop(1, '#6a5a48'); c.fillStyle = g;
  c.beginPath(); c.moveTo(x - 40 * s, yb); c.quadraticCurveTo(x - 26 * s, yb - 400 * s, x - 30 * s, yb - 640 * s); c.lineTo(x + 26 * s, yb - 640 * s); c.quadraticCurveTo(x + 22 * s, yb - 400 * s, x + 40 * s, yb); c.closePath(); c.fill();
  c.fillStyle = 'rgba(90,100,70,0.35)'; [[-10, -200, 16, 30], [12, -330, 12, 24], [-14, -460, 14, 20]].forEach(([a, b, w, h]) => { c.beginPath(); c.ellipse(x + a * s, yb + b * s, w * s, h * s, 0, 0, 6.283); c.fill(); }); // bark patches
  c.strokeStyle = '#7a6a52'; c.lineWidth = 18 * s; c.lineCap = 'round'; [[-1, -620, -170, -820], [1, -600, 160, -860], [0, -640, -20, -940]].forEach(([d, b, ex, ey]) => { c.beginPath(); c.moveTo(x, yb + b * s); c.quadraticCurveTo(x + ex * 0.4 * s, yb + (b - 120) * s, x + ex * s, yb + ey * s); c.stroke(); });
  const R = rng(SEEDS3 + 7), cols = ['#d88a2a', '#e8a83a', '#c86a2a', '#b8902a', '#e0b24a', '#a85a24'];
  for (let i = 0; i < 26; i++) { const a = R() * 6.283, r = Math.sqrt(R()), px = x + Math.cos(a) * r * 300 * s, py = yb - 880 * s + Math.sin(a) * r * 200 * s, rr = (70 + R() * 60) * s, sw = Math.sin(T * 0.8 + i) * 4 * s;
    c.fillStyle = cols[i % cols.length]; c.globalAlpha = 0.92; c.beginPath(); c.ellipse(px + sw, py, rr, rr * 0.8, 0, 0, 6.283); c.fill(); }
  c.globalAlpha = 1; c.fillStyle = 'rgba(255,240,200,0.18)'; c.beginPath(); c.ellipse(x - 80 * s, yb - 1000 * s, 160 * s, 70 * s, -0.3, 0, 6.283); c.fill();
  // a few leaves falling (they come out of the crown and fade before the ground)
  for (let i = 0; i < 6; i++) { const ph = (T * 0.07 + i / 6) % 1, lx = x + (R() - 0.5) * 500 * s + Math.sin(T * 1.3 + i) * 40 * s, ly = yb - 760 * s + ph * 640 * s; c.save(); c.globalAlpha = Math.sin(ph * Math.PI) * 0.9;
    c.translate(lx, ly); c.rotate(Math.sin(T * 2 + i) * 1.2); c.fillStyle = cols[i % 4]; c.beginPath(); c.ellipse(0, 0, 12 * s, 6 * s, 0, 0, 6.283); c.fill(); c.restore(); } }
function benchS3(c, x, y, s = 1) { c.fillStyle = 'rgba(10,6,4,0.25)'; c.beginPath(); c.ellipse(x, y + 2, 170 * s, 14 * s, 0, 0, 6.283); c.fill();
  c.fillStyle = '#2e4a3a'; [-130, 130].forEach(d => { c.fillRect(x + d * s - 7 * s, y - 90 * s, 14 * s, 90 * s); c.fillRect(x + d * s - 7 * s, y - 190 * s, 14 * s, 100 * s); });
  ['#b87a44', '#a86a38', '#b87a44'].forEach((col, i) => { c.fillStyle = col; c.fillRect(x - 160 * s, y - (92 + i * 0) * s - i * 14 * s, 320 * s, 12 * s); }); // seat slats
  ['#b87a44', '#a86a38'].forEach((col, i) => { c.fillStyle = col; c.fillRect(x - 160 * s, y - (170 + i * 26) * s, 320 * s, 18 * s); }); }
function hoopS3(c, x, yb, s = 1) { c.fillStyle = 'rgba(10,6,4,0.25)'; c.beginPath(); c.ellipse(x, yb + 2, 60 * s, 10 * s, 0, 0, 6.283); c.fill();
  c.fillStyle = '#3a4a6a'; c.fillRect(x - 9 * s, yb - 620 * s, 18 * s, 620 * s); c.fillRect(x - 9 * s, yb - 620 * s, -90 * s, 14 * s);
  c.fillStyle = '#f4f2ec'; c.fillRect(x - 200 * s, yb - 720 * s, 180 * s, 120 * s); c.strokeStyle = '#c84a3a'; c.lineWidth = 5 * s; c.strokeRect(x - 150 * s, yb - 680 * s, 80 * s, 60 * s); c.strokeStyle = '#3a4a6a'; c.strokeRect(x - 200 * s, yb - 720 * s, 180 * s, 120 * s);
  c.strokeStyle = '#e8702a'; c.lineWidth = 6 * s; c.beginPath(); c.ellipse(x - 110 * s, yb - 612 * s, 40 * s, 9 * s, 0, 0, 6.283); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2 * s; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(x - 110 * s + i * 12 * s, yb - 608 * s); c.lineTo(x - 110 * s + i * 8 * s, yb - 560 * s); c.stroke(); } }
function yardS3(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx === undefined ? 560 : o.cx, o.cy || 1250, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#8ab4d8'; c.fillRect(0, 0, W, H); c.restore();
  // morning sky, clouds drifting, the far city
  const sg = c.createLinearGradient(0, -900, 0, 520); sg.addColorStop(0, '#4a86c8'); sg.addColorStop(0.7, '#9cc4e4'); sg.addColorStop(1, '#d8e8f0'); c.fillStyle = sg; c.fillRect(-1500, -900, 4400, 1500);
  [[200, 120, 1.2], [900, 40, 0.9], [1700, 160, 1.1], [-600, 80, 1]].forEach(([x, y, s], i) => cloudS3(c, -1500 + ((x + 1500 + (T + 100) * (6 + i * 2)) % 4400), y, s, 0.8));
  skyline(c, -1500, 2900, 470, 1.1, '#9aaabb', SEEDS3 + 1, 0, T);
  // the school: two floors of windows, the entrance with its canopy and sign, the clock
  const top = 400; c.fillStyle = '#7a5a4a'; c.fillRect(-1500, top - 30, 4400, 30); c.fillStyle = '#5a4034'; c.fillRect(-1500, top - 40, 4400, 12); // roof edge, gutter
  const fg = c.createLinearGradient(0, top, 0, YB3); fg.addColorStop(0, '#e8dcc4'); fg.addColorStop(1, '#d8c8aa'); c.fillStyle = fg; c.fillRect(-1500, top, 4400, YB3 - top);
  c.fillStyle = '#c8b494'; c.fillRect(-1500, 720, 4400, 22); c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(-1500, 720, 4400, 4); // floor band
  c.fillStyle = '#a8644a'; c.fillRect(-1500, YB3 - 90, 4400, 90); c.strokeStyle = 'rgba(60,30,20,0.35)'; c.lineWidth = 2; // brick plinth
  for (let y = YB3 - 90; y < YB3; y += 18) { c.beginPath(); c.moveTo(-1500, y); c.lineTo(2900, y); c.stroke(); for (let x = -1500 + ((y / 18) % 2) * 24; x < 2900; x += 48) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 18); c.stroke(); } }
  const winS3 = (x, y0, w, h, art) => { c.fillStyle = '#f4f0e6'; c.fillRect(x - 8, y0 - 8, w + 16, h + 16); const wg = c.createLinearGradient(x, y0, x + w, y0 + h); wg.addColorStop(0, '#a8c8e0'); wg.addColorStop(0.5, '#6a8aa8'); wg.addColorStop(1, '#4a6a88'); c.fillStyle = wg; c.fillRect(x, y0, w, h);
    c.fillStyle = 'rgba(255,255,255,0.22)'; c.beginPath(); c.moveTo(x + w * 0.1, y0); c.lineTo(x + w * 0.35, y0); c.lineTo(x + w * 0.05, y0 + h * 0.6); c.lineTo(x, y0 + h * 0.6); c.lineTo(x, y0 + h * 0.12); c.closePath(); c.fill();
    c.fillStyle = '#f4f0e6'; c.fillRect(x + w / 2 - 4, y0, 8, h); c.fillRect(x, y0 + h * 0.35, w, 7); c.fillStyle = '#b8a888'; c.fillRect(x - 14, y0 + h + 6, w + 28, 10);
    if (art) { const R = rng(art); for (let i = 0; i < 3; i++) { c.fillStyle = ['#f2c14e', '#e86a5a', '#7ac06a', '#6aa0e8'][Math.floor(R() * 4)]; const ax = x + 10 + R() * (w - 60), ay = y0 + h * 0.45 + R() * (h * 0.4); c.fillRect(ax, ay, 34, 28); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(ax + 6, ay + 6, 10, 8); } } };
  for (let x = -1380; x < 2800; x += 270) { if (Math.abs(x + 90 - 560) < 200) continue; winS3(x, 470, 180, 200, (x / 270) % 2 ? SEEDS3 + x : 0); winS3(x, 860, 180, 300, ((x / 270) + 1) % 3 ? 0 : SEEDS3 + x * 2); }
  // entrance
  const ex = 560; c.fillStyle = '#6a4a3a'; c.fillRect(ex - 160, 990, 320, YB3 - 990); c.fillStyle = '#2a3a4a'; c.fillRect(ex - 140, 1010, 280, YB3 - 1010);
  const dg = c.createLinearGradient(ex - 140, 1010, ex + 140, YB3); dg.addColorStop(0, '#6a8aa0'); dg.addColorStop(1, '#2a3a4a'); c.fillStyle = dg; c.fillRect(ex - 132, 1018, 128, YB3 - 1018); c.fillRect(ex + 4, 1018, 128, YB3 - 1018);
  c.fillStyle = '#c8c8cc'; c.fillRect(ex - 22, 1150, 8, 60); c.fillRect(ex + 14, 1150, 8, 60);
  c.fillStyle = '#3a5a8a'; c.beginPath(); c.moveTo(ex - 230, 990); c.lineTo(ex + 230, 990); c.lineTo(ex + 200, 940); c.lineTo(ex - 200, 940); c.closePath(); c.fill(); c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(ex - 160, 990, 320, 16); // canopy
  c.fillStyle = '#2e4a7a'; c.fillRect(ex - 200, 952, 400, 34); c.fillStyle = '#c8d4e8'; c.font = '700 26px Lora'; c.textAlign = 'center'; c.fillText('É C O L E', ex, 978); // lettering on the canopy fascia
  c.fillStyle = '#f4efe6'; c.beginPath(); c.arc(ex, 560, 62, 0, 6.283); c.fill(); c.strokeStyle = '#3a3a40'; c.lineWidth = 8; c.stroke(); // the clock (8 h 25)
  c.strokeStyle = '#2a2020'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(ex, 560); c.lineTo(ex - 28, 574); c.moveTo(ex, 560); c.lineTo(ex + 16, 604); c.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.fillStyle = '#3a3a40'; c.beginPath(); c.arc(ex + Math.cos(a) * 50, 560 + Math.sin(a) * 50, 3.5, 0, 6.283); c.fill(); }
  // the yard: asphalt in perspective, painted court lines, hopscotch, leaves
  const ag = c.createLinearGradient(0, YB3, 0, 2600); ag.addColorStop(0, '#8a8a90'); ag.addColorStop(0.35, '#76767e'); ag.addColorStop(1, '#55555c'); c.fillStyle = ag; c.fillRect(-1500, YB3, 4400, 1400);
  c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(-1500, YB3, 4400, 10);
  const Rg = rng(SEEDS3 + 9); c.fillStyle = 'rgba(30,30,34,0.18)'; for (let i = 0; i < 260; i++) { const y = YB3 + Math.pow(Rg(), 1.4) * 1200, x = -1400 + Rg() * 4200, r = 2 + (y - YB3) / 160; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); } // grain of the asphalt
  c.strokeStyle = 'rgba(250,250,240,0.7)'; c.lineWidth = 6; const cy0 = 1420, cy1 = 2600; c.beginPath(); c.moveTo(gxS3(1150, cy0), cy0); c.lineTo(gxS3(1150, cy1), cy1); c.moveTo(gxS3(1150, cy0), cy0); c.lineTo(gxS3(2600, cy0), cy0); c.stroke(); // court
  c.strokeStyle = 'rgba(242,193,78,0.75)'; c.beginPath(); c.ellipse(gxS3(1900, 1560), 1560, 320, 60, 0, Math.PI * 0.95, Math.PI * 2.05); c.stroke();
  // hopscotch (marelle) on the left, flat on the ground
  c.save(); c.translate(-170, 1980); c.transform(1, 0, -0.35, 0.32, 0, 0); c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 8; c.font = '700 70px Lora'; c.fillStyle = 'rgba(255,255,255,0.8)'; c.textAlign = 'center';
  [[0, 0, 1], [0, -160, 2], [-80, -320, 3], [80, -320, 4], [0, -480, 5], [-80, -640, 6], [80, -640, 7]].forEach(([x, y, n]) => { c.strokeRect(x - 80, y - 160, 160, 160); c.fillText(String(n), x, y - 55); });
  c.beginPath(); c.arc(0, -880, 120, Math.PI, 0); c.lineTo(80, -800); c.lineTo(-80, -800); c.closePath(); c.stroke(); c.restore();
  const RL = rng(SEEDS3 + 11), lc = ['#d88a2a', '#c86a2a', '#e0b24a', '#a85a24']; if (!o.next) for (let i = 0; i < 40; i++) { const y = YB3 + 30 + Math.pow(RL(), 1.2) * 1100, x = -500 + RL() * 1400 * (1 + (y - YB3) / 900), s = 0.4 + (y - YB3) / 700; c.save(); c.translate(x, y); c.rotate(RL() * 6); c.fillStyle = lc[i % 4]; c.globalAlpha = 0.85; c.beginPath(); c.ellipse(0, 0, 14 * s, 6 * s, 0, 0, 6.283); c.fill(); c.restore(); }
  const items = [];
  items.push({ y: 1410, fn: () => treeS3(c, -120, 1410, T, 1) });
  items.push({ y: 1395, fn: () => benchS3(c, 250, 1395, 0.9) });
  items.push({ y: 1430, fn: () => hoopS3(c, 1640, 1430, 1) });
  if (o.kids !== false) { // background kids by the door and under the hoop (one bounces a ball)
    const bk = [[KIDB3, SH_KB, 800, 1365, -1, 0.82], [NXS(NOUR3, { robe: '#3a8a9a', wrap: '#1e3a4a' }), SH_KA, 880, 1372, -1, 0.86], [NXS(KIDA3, { robe: '#a84a6a' }), SH_KB, 1310, 1400, 1, 0.86], [NXS(SOFIANE, { robe: '#e0b84a' }), SH_KA, 1470, 1385, -1, 0.84], [NXS(ILYES, { robe: '#4a6aa8' }), SH_KA, 1230, 1380, 1, 0.82]];
    bk.forEach(([b, sh, x, y, d, k], i) => items.push({ y, fn: () => kidS3(c, T, b, sh, { x, y, dir: d, k, light: 0.9, ph: 10 + i, reach: i === 4 ? 0.3 + 0.2 * Math.abs(Math.sin((T + 100) * 3.2)) : 0 }) }));
    items.push({ y: 1402, fn: () => { const hb = hS1(1380) * 0.82, bx = 1230 + 70 * hb / 300, by = 1400 - 12 - Math.abs(Math.sin((T + 100) * 3.2)) * 120 * hb / 300; c.fillStyle = 'rgba(10,6,4,0.25)'; c.beginPath(); c.ellipse(bx, 1402, 14, 4, 0, 0, 6.283); c.fill();
      c.fillStyle = '#d8702a'; c.beginPath(); c.arc(bx, by, 13, 0, 6.283); c.fill(); c.strokeStyle = '#4a2010'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(bx - 13, by); c.lineTo(bx + 13, by); c.moveTo(bx, by - 13); c.lineTo(bx, by + 13); c.stroke(); } }); }
  if (o.items) o.items((y, fn) => items.push({ y, fn }));
  items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 1100, 300, 1200, '#fff0c8', 0.12); c.restore();
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.32 * o.dim})`; c.fillRect(0, 0, W, H); }
  if (o.memory) { c.fillStyle = `rgba(40,60,110,${0.35 * o.memory})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,8,12,0)'); v.addColorStop(1, `rgba(10,8,12,${0.4 + 0.25 * (o.dim || 0) + 0.3 * (o.memory || 0)})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); } }

// ---------- the street with the bakery, at the end of the afternoon. o: z cx cy; items; post; dim; night (0..1: the light goes, the lamps come on)
function streetS3(c, T, o = {}) { const z = o.z || 1, nt = clamp(o.night || 0); cam(c, z, o.cx === undefined ? 560 : o.cx, o.cy || 1250, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#2a2030'; c.fillRect(0, 0, W, H); c.restore();
  const sg = c.createLinearGradient(0, -900, 0, 700); sg.addColorStop(0, mix('#3a4a7a', '#1a1e3a', nt)); sg.addColorStop(0.6, mix('#d88a6a', '#4a3a5a', nt)); sg.addColorStop(1, mix('#f6c47a', '#8a5a5a', nt)); c.fillStyle = sg; c.fillRect(-1500, -900, 4400, 1700);
  // apartment blocks: cream stone, wrought-iron balconies, windows lighting up
  const RB = rng(SEEDS3 + 30), blocks = [[-1500, -380, 180, '#d8c8a8'], [-380, 1180, 120, '#e4d6bc'], [1180, 2100, 220, '#cdbb9a'], [2100, 2900, 160, '#dccaa8']];
  blocks.forEach(([x0, x1, tp, col]) => { const g = c.createLinearGradient(0, tp, 0, 1400); g.addColorStop(0, mix(col, '#f6c47a', 0.25 * (1 - nt))); g.addColorStop(1, mix(col, '#000000', 0.15 + 0.3 * nt)); c.fillStyle = g; c.fillRect(x0, tp, x1 - x0, 1400 - tp);
    c.fillStyle = mix(col, '#000000', 0.3); c.fillRect(x0, tp - 18, x1 - x0, 18); c.strokeStyle = hexA(mix(col, '#000000', 0.25), 0.4); c.lineWidth = 2; for (let y = tp + 60; y < 860; y += 60) { c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); }
    for (let y = tp + 70; y < 760; y += 230) for (let x = x0 + 60; x < x1 - 140; x += 220) { const lit = RB() < 0.25 + 0.5 * nt;
      c.fillStyle = lit ? mix('#ffcf7a', '#ffb050', RB()) : mix('#4a5a7a', '#2a3048', nt); c.fillRect(x, y, 110, 150); c.fillStyle = mix(col, '#ffffff', 0.2); c.fillRect(x + 52, y, 6, 150); c.fillRect(x - 8, y - 10, 126, 10);
      if (lit) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x + 55, y + 75, 110, '#ffb050', 0.25); c.restore(); }
      c.strokeStyle = '#2a2420'; c.lineWidth = 3; c.strokeRect(x - 14, y + 104, 138, 46); for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(x - 14 + k * 17, y + 104); c.lineTo(x - 14 + k * 17, y + 150); c.stroke(); } } });
  // the bakery: green wooden front, gold sign, striped awning, lit window with bread, glass door
  const bx0 = -330, bx1 = 1120; c.fillStyle = '#1e4a3a'; c.fillRect(bx0, 880, bx1 - bx0, 1400 - 880); c.fillStyle = '#163a2e'; c.fillRect(bx0, 880, bx1 - bx0, 18);
  c.fillStyle = '#245a46'; c.fillRect(bx0 + 20, 900, bx1 - bx0 - 40, 110); c.strokeStyle = '#d8b060'; c.lineWidth = 4; c.strokeRect(bx0 + 34, 912, bx1 - bx0 - 68, 86);
  textGlow(c, 'BOULANGERIE', (bx0 + bx1) / 2, 975, '700 66px Lora', '#f2d080', 1, '#000', 6);
  const wx0 = bx0 + 50, wx1 = 640, wy0 = 1110, wy1 = 1360; const wg = c.createLinearGradient(0, wy0, 0, wy1); wg.addColorStop(0, '#ffe2a8'); wg.addColorStop(1, '#e8a860'); c.fillStyle = wg; c.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  c.fillStyle = '#b88a50'; c.fillRect(wx0, 1200, wx1 - wx0, 8); c.fillRect(wx0, 1290, wx1 - wx0, 8); // shelves
  for (let i = 0; i < 9; i++) { const x = wx0 + 30 + i * 74; c.save(); c.translate(x, 1196); c.rotate(-0.5); c.fillStyle = '#d89a48'; c.beginPath(); c.roundRect(-8, -70, 18, 76, 9); c.fill(); c.strokeStyle = '#f4d090'; c.lineWidth = 2; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(-4, -56 + k * 20); c.lineTo(6, -60 + k * 20); c.stroke(); } c.restore(); } // baguettes
  for (let i = 0; i < 7; i++) { const x = wx0 + 50 + i * 95; c.fillStyle = '#c8803a'; c.beginPath(); c.ellipse(x, 1272, 34, 20, 0, Math.PI, 0); c.fill(); c.strokeStyle = '#f0c080'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 16, 1262); c.lineTo(x + 16, 1262); c.stroke(); } // round loaves
  for (let i = 0; i < 8; i++) { const x = wx0 + 40 + i * 84; c.fillStyle = '#e0a050'; c.beginPath(); c.moveTo(x - 30, 1350); c.quadraticCurveTo(x, 1310, x + 30, 1350); c.quadraticCurveTo(x, 1340, x - 30, 1350); c.fill(); c.strokeStyle = '#a86a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 10, 1328); c.lineTo(x - 6, 1346); c.moveTo(x + 8, 1328); c.lineTo(x + 4, 1346); c.stroke(); } // croissants
  c.fillStyle = 'rgba(255,255,255,0.2)'; c.beginPath(); c.moveTo(wx0 + 40, wy0); c.lineTo(wx0 + 160, wy0); c.lineTo(wx0 + 30, wy1); c.lineTo(wx0 - 4, wy1); c.closePath(); c.fill(); // reflection
  c.strokeStyle = '#d8b060'; c.lineWidth = 6; c.strokeRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  const dx0 = 720, dx1 = 1000; c.fillStyle = '#d8a060'; c.fillRect(dx0, 1080, dx1 - dx0, 320); const dg = c.createLinearGradient(dx0, 0, dx1, 0); dg.addColorStop(0, '#ffe0a0'); dg.addColorStop(1, '#e8b070'); c.fillStyle = dg; c.fillRect(dx0 + 16, 1096, dx1 - dx0 - 32, 300);
  c.strokeStyle = '#1e4a3a'; c.lineWidth = 12; c.strokeRect(dx0 + 10, 1090, dx1 - dx0 - 20, 310); c.fillStyle = '#d8b060'; c.fillRect(dx1 - 60, 1220, 12, 70);
  c.fillStyle = 'rgba(120,70,30,0.35)'; c.fillRect(dx0 + 60, 1180, 90, 150); c.fillRect(dx0 + 170, 1200, 60, 130); // shelves seen through the door
  // awning
  const aw0 = bx0 + 10, aw1 = 1110; for (let x = aw0, i = 0; x < aw1; x += 60, i++) { c.fillStyle = i % 2 ? '#f2e8d4' : '#b8343a'; c.beginPath(); c.moveTo(x, 1020); c.lineTo(x + 60, 1020); c.lineTo(x + 64, 1080); c.lineTo(x + 4, 1080); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + 4, 1080); c.lineTo(x + 64, 1080); c.quadraticCurveTo(x + 34, 1104, x + 4, 1080); c.fill(); }
  c.fillStyle = 'rgba(0,0,0,0.2)'; c.fillRect(aw0, 1020, aw1 - aw0, 8);
  // the neighbour: a greengrocer's crates outside on the left, the next door on the right
  [[-760, '#e8852a'], [-620, '#c83a2a'], [-480, '#7ab83a']].forEach(([x, col]) => { c.fillStyle = '#a8784a'; c.fillRect(x - 60, 1300, 120, 80); c.strokeStyle = '#7a5430'; c.lineWidth = 3; c.strokeRect(x - 60, 1300, 120, 80);
    for (let k = 0; k < 7; k++) { c.fillStyle = col; c.beginPath(); c.arc(x - 46 + k * 15, 1296 - (k % 2) * 8, 13, 0, 6.283); c.fill(); } });
  c.fillStyle = '#4a3a2a'; c.fillRect(1300, 1050, 220, 350); c.fillStyle = '#6a5038'; c.fillRect(1316, 1066, 188, 334); c.fillStyle = '#d8b060'; c.fillRect(1480, 1220, 10, 40);
  // pavement in perspective, kerb, road
  const pg = c.createLinearGradient(0, 1400, 0, 2000); pg.addColorStop(0, mix('#a89c90', '#5a5058', nt)); pg.addColorStop(1, mix('#7a7068', '#3a3440', nt)); c.fillStyle = pg; c.fillRect(-1500, 1400, 4400, 600);
  groundLinesS3(c, 1400, -1500, 2900, 150, '#3a3028', 0.25); [1450, 1530, 1640, 1790].forEach(y => { c.strokeStyle = 'rgba(58,48,40,0.22)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-1500, y); c.lineTo(2900, y); c.stroke(); });
  c.fillStyle = 'rgba(255,210,140,0.18)'; c.beginPath(); c.moveTo(wx0, 1400); c.lineTo(dx1, 1400); c.lineTo(dx1 + 180, 1700); c.lineTo(wx0 - 160, 1700); c.closePath(); c.fill(); // light of the shop on the pavement
  c.fillStyle = '#b8b0a4'; c.fillRect(-1500, 2000, 4400, 26); c.fillStyle = '#3a3a40'; c.fillRect(-1500, 2026, 4400, 800); c.fillStyle = 'rgba(255,255,255,0.6)'; for (let x = -1500; x < 2900; x += 260) c.fillRect(x, 2200, 140, 14);
  const items = [];
  items.push({ y: 1560, fn: () => { const lx = 1240; c.fillStyle = 'rgba(10,6,4,0.25)'; c.beginPath(); c.ellipse(lx, 1562, 40, 8, 0, 0, 6.283); c.fill(); // lamppost
    c.fillStyle = '#2a2a30'; c.fillRect(lx - 9, 600, 18, 960); c.fillRect(lx - 16, 1500, 32, 60); c.beginPath(); c.moveTo(lx, 600); c.quadraticCurveTo(lx - 10, 540, lx - 80, 540); c.lineTo(lx - 80, 552); c.quadraticCurveTo(lx, 556, lx + 9, 610); c.fill();
    c.fillStyle = '#2a2a30'; c.beginPath(); c.moveTo(lx - 120, 560); c.lineTo(lx - 40, 560); c.lineTo(lx - 56, 590); c.lineTo(lx - 104, 590); c.closePath(); c.fill();
    const lk = 0.25 + 0.75 * nt; c.fillStyle = `rgba(255,220,150,${0.5 + 0.5 * lk})`; c.fillRect(lx - 100, 590, 40, 10); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, lx - 80, 610, 260, '#ffcf8a', 0.35 * lk); c.restore(); } });
  if (o.items) o.items((y, fn) => items.push({ y, fn }));
  items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 300, 1250, 700, '#ffc070', 0.16 + 0.1 * nt); glow(c, 860, 1250, 360, '#ffc070', 0.14); c.restore();
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.32 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,6,10,0)'); v.addColorStop(1, `rgba(10,6,10,${0.45 + 0.2 * (o.dim || 0)})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); } }

// ---------- the close-up at the height of the shoes. o: z cx cy; bg 'yard' | 'street'; pairs: [{x, y, s, dir, sh, leg (trouser colour), hop (0..1), cuff}]; post; dim; glow
function pairS3(c, T, p) { const s = p.s || 3, d = p.dir || 1, hop = p.hop ? Math.abs(Math.sin((T + 100) * 6.5)) * 70 * p.hop : 0;
  c.fillStyle = `rgba(10,6,4,${0.35 - hop / 400})`; c.beginPath(); c.ellipse(p.x + 8 * s * d, p.y + 2, (75 - hop * 0.2) * s, 9 * s, 0, 0, 6.283); c.fill(); // shadow stays on the ground
  const legC = p.leg || '#34405a', y = p.y - hop;
  [[p.x + d * 34 * s, y - 26 * s, 0.92, 0], [p.x - d * 6 * s, y, 1, 1]].forEach(([x, yy, k, front]) => { const ss = s * k; // back foot, then front foot
    const lx = x - d * 20 * ss, lw = 26 * ss, g = c.createLinearGradient(lx - lw, 0, lx + lw, 0); g.addColorStop(0, mix(legC, '#000000', front ? 0.15 : 0.35)); g.addColorStop(0.6, mix(legC, '#ffffff', front ? 0.1 : 0)); g.addColorStop(1, mix(legC, '#000000', 0.3));
    c.fillStyle = g; c.beginPath(); c.moveTo(lx - lw * 1.05, yy - 1600); c.lineTo(lx + lw * 1.05, yy - 1600); c.lineTo(lx + lw, yy - 40 * ss); c.lineTo(lx - lw, yy - 40 * ss); c.closePath(); c.fill();
    c.strokeStyle = hexA(mix(legC, '#000000', 0.5), 0.5); c.lineWidth = 2 * ss; c.beginPath(); c.moveTo(lx - lw * 0.3, yy - 300 * ss); c.quadraticCurveTo(lx - lw * 0.1, yy - 160 * ss, lx - lw * 0.4, yy - 46 * ss); c.stroke();
    c.fillStyle = mix(legC, '#000000', 0.25); c.fillRect(lx - lw * 1.04, yy - 52 * ss, lw * 2.08, 12 * ss); // hem
    sneakerS3(c, x, yy, ss, d, p.sh); }); }
const _bgS3 = {};
function shoeBgS3(st) { const key = st ? 's' : 'y'; if (_bgS3[key]) return _bgS3[key]; const cv = document.createElement('canvas'), K = 0.6; cv.width = Math.round(2900 * K); cv.height = Math.round(3200 * K);
  const c = cv.getContext('2d'); c.scale(K, K); c.translate(900, 900);
  const hz = 720; // the far background, out of focus
  c.save(); c.filter = 'blur(11px)';
  if (st) { const g = c.createLinearGradient(0, -600, 0, hz); g.addColorStop(0, '#3a3048'); g.addColorStop(1, '#8a5a4a'); c.fillStyle = g; c.fillRect(-900, -900, 2900, hz + 900);
    c.fillStyle = '#1e4a3a'; c.fillRect(-900, 120, 2900, hz - 120); c.fillStyle = '#ffd8a0'; c.fillRect(-300, 260, 700, 380); c.fillRect(560, 200, 300, 470); c.fillStyle = '#b8343a'; c.fillRect(-900, 120, 2900, 60);
    c.fillStyle = '#2a2a30'; c.fillRect(1240, -900, 26, hz + 900); }
  else { const g = c.createLinearGradient(0, -600, 0, hz); g.addColorStop(0, '#e2d6be'); g.addColorStop(1, '#cfbf9f'); c.fillStyle = g; c.fillRect(-900, -900, 2900, hz + 900);
    [[-260, 0], [160, 0], [640, 0], [1060, 0]].forEach(([x]) => { c.fillStyle = '#6a8aa8'; c.fillRect(x, -200, 260, 520); }); c.fillStyle = '#a8644a'; c.fillRect(-900, hz - 120, 2900, 120);
    const kk = [[KIDB3.robe, 120], [NXS(KIDA3).robe, 860], ['#e0b84a', 1000]]; kk.forEach(([col, x]) => { c.fillStyle = col; c.beginPath(); c.roundRect(x - 50, 260, 100, 440, 40); c.fill(); c.fillStyle = '#2a1a12'; c.beginPath(); c.arc(x, 220, 44, 0, 6.283); c.fill(); }); }
  c.restore();
  // the ground in perspective (asphalt / pavement), sharp near the shoes
  const gg = c.createLinearGradient(0, hz, 0, 2200); gg.addColorStop(0, st ? '#6a5e58' : '#8a8a90'); gg.addColorStop(1, st ? '#3a3236' : '#4a4a52'); c.fillStyle = gg; c.fillRect(-900, hz, 2900, 1600);
  c.save(); c.filter = 'blur(2px)'; const R = rng(SEEDS3 + (st ? 50 : 51)); c.fillStyle = st ? 'rgba(30,24,20,0.18)' : 'rgba(30,30,34,0.22)';
  for (let i = 0; i < 400; i++) { const k = Math.pow(R(), 1.3), y = hz + k * 1500, x = -900 + R() * 2900, r = 1.5 + k * 9; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); } c.restore();
  if (st) { c.strokeStyle = 'rgba(40,30,26,0.35)'; c.lineWidth = 3; for (let x = -900; x < 2000; x += 240) { c.beginPath(); c.moveTo(540 + (x - 540) * 0.25, hz); c.lineTo(540 + (x - 540) * 2.2, 2200); c.stroke(); } [820, 1000, 1300, 1750].forEach(y => { c.beginPath(); c.moveTo(-900, y); c.lineTo(2000, y); c.stroke(); });
    c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 300, 760, 900, '#ffb860', 0.22); c.restore(); }
  else { c.strokeStyle = 'rgba(250,250,240,0.55)'; c.lineWidth = 14; c.beginPath(); c.moveTo(-900, 980); c.lineTo(2000, 900); c.stroke();
    const RL = rng(SEEDS3 + 52); for (let i = 0; i < 14; i++) { const y = hz + 80 + RL() * 1100, x = -200 + RL() * 1500, s = 0.6 + (y - hz) / 500; c.save(); c.translate(x, y); c.rotate(RL() * 6); c.fillStyle = ['#d88a2a', '#c86a2a', '#e0b24a'][i % 3]; c.beginPath(); c.ellipse(0, 0, 16 * s, 7 * s, 0, 0, 6.283); c.fill(); c.restore(); } }
  return (_bgS3[key] = cv); }
function shoeCloseS3(c, T, o = {}) { const z = o.z || 1, st = o.bg === 'street'; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = st ? '#2a2026' : '#6a7a8a'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1100, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  const bgc = shoeBgS3(st); c.drawImage(bgc, -900, -900, 2900, 3200); // the background, drawn once into a cache (blur filters are far too slow per frame)
  const hz = 720;
  (o.pairs || []).slice().sort((a, b) => a.y - b.y).forEach(p => pairS3(c, T, p));
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, W / 2, 1150, 700, '#ffc870', 0.25 * o.glow); c.restore(); }
  if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.32 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.25, W / 2, H * 0.55, H * 0.75); v.addColorStop(0, 'rgba(10,6,8,0)'); v.addColorStop(1, 'rgba(10,6,8,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); } }
// the pairs used in the close-ups
const PSO = (o = {}) => NXS({ x: 540, y: 1300, s: 3.2, dir: -1, sh: SH_SO, leg: SOFIANE.inner }, o);
const PNO = (o = {}) => NXS({ x: 860, y: 1330, s: 2.5, dir: -1, sh: SH_NO, leg: NOUR3.inner }, o);
const PIL = (o = {}) => NXS({ x: 200, y: 1320, s: 3.2, dir: 1, sh: SH_IL, leg: ILYES.inner }, o);

// ---------- the hero frame (first and last image): the yard, Ilyès points at Sofiane's shoes laughing, the friends laugh, Sofiane bows his head
const HEROS3 = { z: 1.25, cx: 600, cy: 1480 };
const POS3 = { so: { x: 330, y: 1740 }, il: { x: 700, y: 1680 }, ka: { x: 880, y: 1625 }, kb: { x: 540, y: 1600 } };
function groupS3(c, T, o = {}) { return push => { const lf = o.laugh === undefined ? 1 : o.laugh;
  push(POS3.kb.y, () => { const b = kidBS3(c, T, NXS(POS3.kb, { dir: -1, laugh: lf, armUp: 0.15 * lf }, o.kb)); if (o.ha !== false) haS3(c, ...headS3(b), lf * (o.ha || 1), T, 1, 30); });
  push(POS3.ka.y, () => { const b = kidAS3(c, T, NXS(POS3.ka, { dir: -1, laugh: lf }, o.ka)); if (o.ha !== false) haS3(c, ...headS3(b), lf * (o.ha || 1), T + 0.4, 1, 32); });
  if (o.il !== false) push(POS3.il.y, () => { const b = ilyesS3(c, T, NXS(POS3.il, { dir: -1, laugh: lf, reach: 0.85 * (o.point === undefined ? 1 : o.point) }, o.il)); if (o.ha !== false) haS3(c, ...headS3(b), lf * (o.ha || 1), T + 0.2, -1, 34); });
  if (o.so !== false) push(POS3.so.y, () => sofianeS3(c, T, NXS(POS3.so, { dir: 1, lean: 0.1 }, o.so))); }; }
function heroS3(c, T, o = {}) { yardS3(c, T, NXS(HEROS3, { items: groupS3(c, T, o.g || {}) }, o)); }
function hookTextsS3(c, a) { if (a <= 0) return; quoteS1(c, 'TOUTE LA CLASSE A RIGOLÉ', 'DE SES BASKETS SCOTCHÉES…', a, 260, 66, 64, 1); seriesTagS3(c, a); }
