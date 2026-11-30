
// =====================================================================================================================
// ---------- série « Mises en situation », épisode 1 : « Ouf ! » — le respect de la mère (Al-Isra 23-24, Bukhari 5971)
// A modern family at home, evening. Everybody is faceless (series rule). The boy (Yanis, blue hoodie: never white, so he is never
// read as a prophet) and his mother (plum abaya, dark hijab). No prophet is shown; the Prophet ﷺ is only named.
// Central set: the main room (bedroom door | sofa | window | kitchen), revisited; second set: the boy's bedroom.
// Recurring motif: the plates (the stack she carries, the hot plate on his desk, the table set at the end).
const SEEDS1 = 5100, WALLB = 1440; // base of the back wall
const hS1 = y => Math.max(40, (y - 900) * 0.882); // standing adult height by depth on the floor
const NXS = (...a) => Object.assign({}, ...a);
const YANIS = { robe: '#2f5d8a', wrap: '#24405e', inner: '#dfe6ee', trim: '#f2c14e', band: '#f2c14e', skin: '#b07a58', child: true, agal: false };
const MAMA = { robe: '#7a4a5e', wrap: '#4a2e3c', inner: '#c9aeb6', trim: '#d8b070', band: '#d8b070', skin: '#b07a58', covered: true, agal: false };
const SOFA = { x0: 30, x1: 650, seat: 1352 }, DOORX1 = -380, TABLEX = 1030, CNT = { x0: 1180, x1: 2160, top: 1180 };

function seriesTagS1(c, a) { textGlow(c, 'MISES EN SITUATION  ·  ÉPISODE 1', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaTextS1(c, a) { if (a <= 0) return; overlayBox(c, 80, 320, 920, 450, a);
  textGlow(c, 'Quelle situation', W / 2, 410, '700 62px Lora', '#fff6e0', a, '#000', 12); textGlow(c, 'veux-tu voir dans le', W / 2, 490, '700 62px Lora', '#fff6e0', a, '#000', 12);
  textGlow(c, 'prochain épisode ?', W / 2, 570, '700 62px Lora', '#fff6e0', a, '#000', 12); textGlow(c, 'Dis-le en commentaire', W / 2, 680, 'italic 500 54px Lora', '#f6c453', a, '#000', 12); }
function quoteS1(c, l1, l2, a, y, s1, s2, k2) { if (a <= 0) return; topShade(c, a * 1.3); bigWord(c, l1, y, a, s1); if (l2 && k2 > 0) bigWord(c, l2, y + 104, a * k2, s2 * (0.88 + 0.12 * k2), '#f6c453'); }

// ---------- objects
function plateS1(c, x, y, s, T, o = {}) { T += 100; c.save(); c.translate(x, y); c.scale(s, s); // a white plate, a mound of couscous with vegetables and sauce, steam
  c.fillStyle = 'rgba(20,10,6,0.3)'; c.beginPath(); c.ellipse(4, 6, 86, 18, 0, 0, 6.283); c.fill();
  c.fillStyle = '#e8e2d8'; c.beginPath(); c.ellipse(0, 0, 84, 20, 0, 0, 6.283); c.fill(); c.fillStyle = '#fbf8f2'; c.beginPath(); c.ellipse(0, -2, 64, 14, 0, 0, 6.283); c.fill();
  if (o.food !== false) { const g = c.createLinearGradient(0, -44, 0, 0); g.addColorStop(0, '#f0cf7a'); g.addColorStop(1, '#c89a48'); c.fillStyle = g;
    c.beginPath(); c.moveTo(-54, -2); c.quadraticCurveTo(-40, -46, 0, -48); c.quadraticCurveTo(40, -46, 54, -2); c.closePath(); c.fill();
    [['#d86a2a', -18, -30, 14, 7], ['#e87a32', 14, -36, 12, 6], ['#6a9a3a', 0, -44, 10, 6], ['#b8402a', 26, -18, 10, 6], ['#e8d090', -30, -14, 9, 6], ['#6a9a3a', -6, -20, 8, 5]].forEach(([col, a, b, w, h]) => { c.fillStyle = col; c.beginPath(); c.ellipse(a, b, w, h, 0.3, 0, 6.283); c.fill(); });
    c.fillStyle = 'rgba(255,250,230,0.35)'; c.beginPath(); c.ellipse(-18, -38, 16, 5, -0.3, 0, 6.283); c.fill(); }
  if (o.steam) { c.strokeStyle = `rgba(255,250,240,${0.35 * o.steam})`; c.lineWidth = 5; c.lineCap = 'round';
    for (let k = 0; k < 3; k++) { const ph = (T * 0.45 + k / 3) % 1, sx = -20 + k * 20; c.globalAlpha = Math.sin(ph * Math.PI); c.beginPath(); c.moveTo(sx, -50 - ph * 40);
      c.bezierCurveTo(sx + 12, -70 - ph * 60, sx - 12, -90 - ph * 70, sx + 6 * Math.sin(T * 2 + k), -120 - ph * 80); c.stroke(); } c.globalAlpha = 1; }
  c.restore(); }
function stackS1(c, x, y, s, n = 4) { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? '#e0d8cc' : '#f6f2ea'; c.beginPath(); c.ellipse(0, -i * 7, 60, 13, 0, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(80,60,40,0.25)'; c.lineWidth = 1.5; c.stroke(); } c.restore(); }
function tabletS1(c, x, y, s, T, k = 1) { c.save(); c.translate(x, y); c.rotate(-0.25); c.scale(s, s); // the tablet in the boy's hands; its blue light on him
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -30, 160, '#5aa0ff', 0.28 * k); c.restore();
  c.fillStyle = '#1a1c22'; c.beginPath(); c.roundRect(-46, -34, 92, 62, 8); c.fill();
  const g = c.createLinearGradient(-40, -28, 40, 22); g.addColorStop(0, '#5ac8ff'); g.addColorStop(0.5, '#7a5aff'); g.addColorStop(1, '#ff7aa8'); c.fillStyle = g; c.fillRect(-40, -28, 80, 50);
  c.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 4; i++) { const px = -30 + ((T * 40 + i * 23) % 60), py = -18 + (i % 3) * 12; c.beginPath(); c.arc(px, py, 4, 0, 6.283); c.fill(); }
  c.restore(); }
function bamS1(c, x, y, k) { if (k <= 0) return; c.save(); c.strokeStyle = `rgba(255,240,210,${0.8 * k})`; c.lineWidth = 6; c.lineCap = 'round'; // impact lines of the slammed door
  for (let i = 0; i < 7; i++) { const a = -1.2 + i * 0.4, r0 = 60 + (1 - k) * 30, r1 = r0 + 50 * k; c.beginPath(); c.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); c.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); c.stroke(); } c.restore(); }
function bigOufS1(c, x, y, k, T) { if (k <= 0) return; const p = 1 + 0.25 * Math.max(0, 1 - k * 3), sh = Math.sin(T * 40) * 4 * Math.max(0, 1 - k * 2);
  c.save(); c.translate(x + sh, y); c.scale(p, p); c.rotate(-0.08); textGlow(c, '« OUF ! »', 0, 0, '800 120px Lora', '#ff9a7a', Math.min(1, k * 3), '#000', 24); c.restore(); }

// ---------- floor and ceiling in perspective (vanishing point VP)
const VPX = 560, VPY = 760;
function floorS1(c, col, x0 = -1400, x1 = 2800) { const g = c.createLinearGradient(0, WALLB, 0, 2300); g.addColorStop(0, mix(col, '#000000', 0.25)); g.addColorStop(0.3, col); g.addColorStop(1, mix(col, '#000000', 0.35));
  c.fillStyle = g; c.fillRect(x0, WALLB, x1 - x0, 1200);
  c.strokeStyle = hexA(mix(col, '#000000', 0.45), 0.5); c.lineWidth = 2; const yb = 2400, k = (yb - VPY) / (WALLB - VPY);
  for (let x = x0; x <= x1; x += 110) { c.beginPath(); c.moveTo(x, WALLB); c.lineTo(VPX + (x - VPX) * k, yb); c.stroke(); } // boards toward the viewer
  for (let j = 1; j < 9; j++) { const y = WALLB + Math.pow(j / 9, 1.8) * 900; c.strokeStyle = hexA(mix(col, '#000000', 0.4), 0.18); c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); }
  c.fillStyle = 'rgba(255,240,210,0.05)'; c.fillRect(x0, WALLB, x1 - x0, 6); }
function wallS1(c, x0, x1, top, col, seed, lamp = 1) { const g = c.createLinearGradient(0, top, 0, WALLB); g.addColorStop(0, mix(col, '#000000', 0.25)); g.addColorStop(0.5, col); g.addColorStop(1, mix(col, '#000000', 0.12));
  c.fillStyle = g; c.fillRect(x0, top - 900, x1 - x0, WALLB - top + 900);
  c.fillStyle = hexA(mix(col, '#ffffff', 0.25), 0.18); for (let y = top + 40; y < WALLB - 60; y += 70) for (let x = x0 + ((y / 70) % 2) * 35; x < x1; x += 70) { c.beginPath(); c.moveTo(x, y - 9); c.lineTo(x + 6, y); c.lineTo(x, y + 9); c.lineTo(x - 6, y); c.closePath(); c.fill(); } // wallpaper
  c.fillStyle = mix(col, '#3a2818', 0.35); c.fillRect(x0, WALLB - 46, x1 - x0, 46); c.fillStyle = hexA('#ffffff', 0.18); c.fillRect(x0, WALLB - 46, x1 - x0, 4); // skirting
  c.fillStyle = mix(col, '#000000', 0.3); c.fillRect(x0, top - 24, x1 - x0, 24); } // cornice line

// a panel door in the back wall (hinged on the left). open 0..1; inside = colour of the room behind; light = light coming through
function doorS1(c, x, w, top, open, inside, light = 0) { const h = WALLB - top;
  c.fillStyle = '#6a4a32'; c.fillRect(x - 14, top - 16, w + 28, h + 16); // frame
  c.fillStyle = inside; c.fillRect(x, top, w, h);
  if (light > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x + w / 2, top + h * 0.6, h * 0.7, '#ffd8a0', 0.35 * light); c.restore(); }
  const vw = w * (1 - 0.82 * clamp(open)); if (vw > 2) { const g = c.createLinearGradient(x, 0, x + vw, 0); g.addColorStop(0, '#9a7048'); g.addColorStop(1, mix('#9a7048', '#000000', 0.25 * open));
    c.fillStyle = g; c.beginPath(); c.moveTo(x, top); c.lineTo(x + vw, top - 18 * open); c.lineTo(x + vw, WALLB + 14 * open); c.lineTo(x, WALLB); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(40,24,12,0.35)'; c.lineWidth = 3; [[0.12, 0.08, 0.76, 0.36], [0.12, 0.52, 0.76, 0.4]].forEach(([a, b, ww, hh]) => c.strokeRect(x + vw * a, top + h * b, vw * ww, h * hh));
    c.fillStyle = '#e0c070'; c.beginPath(); c.arc(x + vw * 0.86, top + h * 0.52, 8, 0, 6.283); c.fill(); } }

// ---------- the main room. o: z cx cy shake; door (0..1 open), doorLight; lamp; items(push); post; tint; dim (darker, sadder); table (plates set 0..n)
function homeS1(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx === undefined ? 560 : o.cx, o.cy || 1250, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  const top = 560, dim = o.dim || 0;
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#1a1416'; c.fillRect(0, 0, W, H); c.restore();
  // ceiling in perspective
  c.fillStyle = '#d8ccb8'; c.fillRect(-1400, -800, 4200, top - 24 + 800); c.strokeStyle = 'rgba(60,40,20,0.12)'; c.lineWidth = 3; for (let x = -1400; x <= 2800; x += 220) { c.beginPath(); c.moveTo(x, top - 24); c.lineTo(VPX + (x - VPX) * 3, -900); c.stroke(); }
  wallS1(c, -1400, 1180, top, '#e6d6bc', SEEDS1);
  wallS1(c, 1180, 2800, top, '#dcd2c2', SEEDS1 + 1);
  // bedroom door (left)
  doorS1(c, DOORX1, 250, 820, o.door || 0, '#2a2630', o.doorLight || 0);
  // framed calligraphy above the sofa, a clock
  const fx = 340, fy = 820; c.fillStyle = '#b8903a'; c.fillRect(fx - 170, fy - 70, 340, 140); c.fillStyle = '#1e4a3a'; c.fillRect(fx - 156, fy - 56, 312, 112);
  c.save(); c.direction = 'rtl'; textGlow(c, 'الحمد لله', fx, fy + 18, '700 64px Amiri', '#f0d080', 1, '#000', 4); c.restore();
  c.fillStyle = '#f4efe6'; c.beginPath(); c.arc(770, 700, 46, 0, 6.283); c.fill(); c.strokeStyle = '#5a4030'; c.lineWidth = 6; c.stroke();
  c.strokeStyle = '#2a2020'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(770, 700); c.lineTo(770, 668); c.moveTo(770, 700); c.lineTo(796, 712); c.stroke();
  // window (night city) with curtains
  const wx0 = 860, wx1 = 1090, wy0 = 800, wy1 = 1170; c.fillStyle = '#5a4430'; c.fillRect(wx0 - 14, wy0 - 14, wx1 - wx0 + 28, wy1 - wy0 + 28);
  c.save(); c.beginPath(); c.rect(wx0, wy0, wx1 - wx0, wy1 - wy0); c.clip(); const sg = c.createLinearGradient(0, wy0, 0, wy1); sg.addColorStop(0, '#0a1230'); sg.addColorStop(1, '#3a3458'); c.fillStyle = sg; c.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  stars(c, T, 30, SEEDS1 + 3, [wx0, wy0, wx1 - wx0, 160], 0.8); moon(c, wx1 - 50, wy0 + 60, 18, 1); skyline(c, wx0 - 40, wx1 + 40, wy1 + 10, 0.8, '#141a2e', SEEDS1 + 4, 0.8, T); c.restore();
  c.fillStyle = '#e8e0d2'; c.fillRect(wx0 + (wx1 - wx0) / 2 - 3, wy0, 6, wy1 - wy0); c.fillRect(wx0, wy0 + (wy1 - wy0) * 0.45, wx1 - wx0, 6);
  [[wx0 - 50, 1], [wx1 + 50, -1]].forEach(([cx, d]) => { c.fillStyle = '#a8443a'; c.beginPath(); c.moveTo(cx - 40, wy0 - 40); c.lineTo(cx + 40, wy0 - 40); c.quadraticCurveTo(cx + 20 * d, wy0 + 200, cx + 50 * d, wy1 + 90); c.lineTo(cx - 30 * d, wy1 + 90); c.quadraticCurveTo(cx - 40 * d, wy0 + 200, cx - 40, wy0 - 40); c.fill();
    c.strokeStyle = 'rgba(60,10,10,0.3)'; c.lineWidth = 4; for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(cx + k * 20, wy0 - 30); c.lineTo(cx + k * 24 + 10 * d, wy1 + 80); c.stroke(); } });
  c.fillStyle = '#4a3020'; c.fillRect(wx0 - 110, wy0 - 52, wx1 - wx0 + 220, 12);
  // kitchen: upper cabinets, tiled splash-back, counter, sink, stove with a pot
  c.fillStyle = '#f0ece6'; c.fillRect(CNT.x0, 900, CNT.x1 - CNT.x0, CNT.top - 900); c.strokeStyle = 'rgba(80,100,130,0.25)'; c.lineWidth = 2;
  for (let x = CNT.x0; x <= CNT.x1; x += 46) { c.beginPath(); c.moveTo(x, 900); c.lineTo(x, CNT.top); c.stroke(); } for (let y = 900; y <= CNT.top; y += 46) { c.beginPath(); c.moveTo(CNT.x0, y); c.lineTo(CNT.x1, y); c.stroke(); }
  c.fillStyle = 'rgba(40,90,140,0.25)'; for (let x = CNT.x0 + 23; x < CNT.x1; x += 92) for (let y = 923; y < CNT.top; y += 92) { c.beginPath(); c.moveTo(x, y - 10); c.lineTo(x + 10, y); c.lineTo(x, y + 10); c.lineTo(x - 10, y); c.fill(); }
  for (let x = CNT.x0; x < CNT.x1; x += 196) { c.fillStyle = '#8aa08a'; c.fillRect(x + 4, 640, 188, 250); c.strokeStyle = 'rgba(30,40,30,0.3)'; c.lineWidth = 3; c.strokeRect(x + 20, 660, 156, 210); c.fillStyle = '#d8c070'; c.fillRect(x + 160, 830, 6, 30); }
  c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(CNT.x0, 890, CNT.x1 - CNT.x0, 14);
  // stove and pot (steam), sink with tap
  const sx = 1840; c.fillStyle = '#2a2a2e'; c.fillRect(sx - 110, CNT.top - 8, 220, 10); c.fillStyle = '#6a6a72'; c.beginPath(); c.roundRect(sx - 70, CNT.top - 100, 140, 92, 8); c.fill(); c.fillStyle = '#8a8a92'; c.fillRect(sx - 76, CNT.top - 106, 152, 14);
  c.fillStyle = '#2a2a2e'; c.fillRect(sx - 92, CNT.top - 80, 22, 8); c.fillRect(sx + 70, CNT.top - 80, 22, 8);
  for (let k = 0; k < 3; k++) { const ph = ((T + 100) * 0.4 + k / 3) % 1; c.strokeStyle = `rgba(255,255,255,${0.35 * Math.sin(ph * Math.PI)})`; c.lineWidth = 6; c.beginPath(); c.moveTo(sx - 30 + k * 30, CNT.top - 120 - ph * 60); c.quadraticCurveTo(sx - 10 + k * 30, CNT.top - 170 - ph * 80, sx - 30 + k * 30 + Math.sin(T + k) * 10, CNT.top - 220 - ph * 100); c.stroke(); }
  c.fillStyle = '#b8c0c8'; c.fillRect(1380, CNT.top - 6, 200, 10); c.strokeStyle = '#a0a8b0'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(1480, CNT.top - 6); c.lineTo(1480, CNT.top - 90); c.quadraticCurveTo(1480, CNT.top - 120, 1520, CNT.top - 110); c.stroke();
  if (o.counterStack !== false) stackS1(c, 1660, CNT.top - 4, 0.8, 4);
  // lower cabinets and counter top
  c.fillStyle = '#e8dcc4'; c.fillRect(CNT.x0 - 10, CNT.top - 4, CNT.x1 - CNT.x0 + 20, 26); c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(CNT.x0 - 10, CNT.top + 20, CNT.x1 - CNT.x0 + 20, 6);
  for (let x = CNT.x0; x < CNT.x1; x += 196) { c.fillStyle = '#7a9078'; c.fillRect(x + 4, CNT.top + 26, 188, WALLB - CNT.top - 30); c.strokeStyle = 'rgba(30,40,30,0.3)'; c.lineWidth = 3; c.strokeRect(x + 20, CNT.top + 50, 156, WALLB - CNT.top - 80); c.fillStyle = '#d8c070'; c.fillRect(x + 90, CNT.top + 40, 20, 6); }
  // pendant lamp over the table, floor lamp by the sofa
  c.strokeStyle = '#2a2020'; c.lineWidth = 3; c.beginPath(); c.moveTo(TABLEX, top - 24); c.lineTo(TABLEX, 860); c.stroke();
  c.fillStyle = '#c8a050'; c.beginPath(); c.moveTo(TABLEX - 70, 940); c.quadraticCurveTo(TABLEX, 840, TABLEX + 70, 940); c.closePath(); c.fill();
  c.fillStyle = '#4a3a2a'; c.fillRect(712, 1000, 10, WALLB - 990); c.fillStyle = '#efe0c0'; c.beginPath(); c.moveTo(680, 1000); c.lineTo(754, 1000); c.lineTo(738, 930); c.lineTo(696, 930); c.closePath(); c.fill();
  // the sofa
  const s0 = SOFA.x0, s1 = SOFA.x1, st = SOFA.seat; c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse((s0 + s1) / 2, WALLB + 30, (s1 - s0) * 0.55, 24, 0, 0, 6.283); c.fill();
  const sc = '#3f6f6a', sd = mix(sc, '#000000', 0.3), sl = mix(sc, '#ffffff', 0.15);
  c.fillStyle = sd; c.beginPath(); c.roundRect(s0 + 20, st - 200, s1 - s0 - 40, 210, 30); c.fill(); // back
  c.fillStyle = sc; [0, 1, 2].forEach(i => { const w = (s1 - s0 - 80) / 3; c.beginPath(); c.roundRect(s0 + 40 + i * w + 4, st - 186, w - 8, 150, 22); c.fill(); });
  c.fillStyle = sl; c.beginPath(); c.roundRect(s0 + 20, st - 30, s1 - s0 - 40, 46, 14); c.fill(); // seat
  c.fillStyle = sc; c.beginPath(); c.roundRect(s0 + 20, st + 14, s1 - s0 - 40, 70, 10); c.fill();
  c.fillStyle = sd; [s0, s1 - 60].forEach(x => { c.beginPath(); c.roundRect(x, st - 110, 60, 200, 24); c.fill(); });
  c.fillStyle = '#2a1a10'; [s0 + 30, s1 - 30].forEach(x => c.fillRect(x - 8, st + 84, 16, WALLB + 18 - st - 84));
  c.fillStyle = '#e0b060'; c.beginPath(); c.roundRect(s0 + 70, st - 150, 110, 90, 24); c.fill(); c.fillStyle = '#c86a4a'; c.beginPath(); c.roundRect(s1 - 190, st - 146, 110, 86, 24); c.fill(); // cushions
  floorS1(c, '#9a6e48');
  // rug
  c.fillStyle = '#8a2e2a'; c.beginPath(); c.ellipse(360, 1640, 520, 90, 0, 0, 6.283); c.fill(); c.strokeStyle = '#e0b060'; c.lineWidth = 6; c.beginPath(); c.ellipse(360, 1640, 470, 76, 0, 0, 6.283); c.stroke(); c.strokeStyle = 'rgba(30,10,10,0.4)'; c.lineWidth = 3; c.beginPath(); c.ellipse(360, 1640, 380, 58, 0, 0, 6.283); c.stroke();
  const items = [];
  // the dining table (in front of the window) with plates set on it (o.table = number of plates already set)
  items.push({ y: 1560, fn: () => { const tx = TABLEX, ty = 1380; c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(tx, 1562, 190, 18, 0, 0, 6.283); c.fill();
    c.fillStyle = '#5a3a24'; [tx - 140, tx + 140].forEach(x => c.fillRect(x - 8, ty, 16, 1560 - ty)); c.fillStyle = '#7a5232'; c.beginPath(); c.ellipse(tx, ty, 200, 34, 0, 0, 6.283); c.fill();
    c.fillStyle = '#f2ece0'; c.beginPath(); c.ellipse(tx, ty - 4, 180, 28, 0, 0, 6.283); c.fill(); // table cloth
    const n = o.table || 0; [[-100, 0], [100, 0], [-40, 12], [40, -10]].forEach(([dx, dy], i) => { if (i < n) plateS1(c, tx + dx, ty - 6 + dy * 0.4, 0.42, T, { food: false }); });
    if (o.feast) { plateS1(c, tx, ty - 10, 0.6, T, { steam: 1 }); } } });
  // coffee table with a glass of tea
  items.push({ y: 1700, fn: () => { const tx = 380, ty = 1600; c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(tx, 1702, 190, 16, 0, 0, 6.283); c.fill();
    c.fillStyle = '#4a3020'; [tx - 150, tx + 150].forEach(x => c.fillRect(x - 7, ty, 14, 100)); c.fillStyle = '#6a4630'; c.fillRect(tx - 180, ty - 18, 360, 26); c.fillStyle = '#8a5e3e'; c.fillRect(tx - 180, ty - 22, 360, 8);
    c.fillStyle = 'rgba(200,120,60,0.8)'; c.fillRect(tx + 60, ty - 62, 26, 40); c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 2; c.strokeRect(tx + 60, ty - 66, 26, 44); } });
  if (o.items) o.items((y, fn) => items.push({ y, fn }));
  items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
  // warm interior light
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 717, 970, 520, '#ffcf8a', 0.22 * (o.lamp === undefined ? 1 : o.lamp)); glow(c, TABLEX, 960, 620, '#ffd890', 0.18); c.restore();
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (dim) { c.fillStyle = `rgba(20,24,50,${0.3 * dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,6,4,0)'); v.addColorStop(1, `rgba(10,6,4,${0.45 + 0.2 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
}

// ---------- the boy's bedroom. o: z cx cy; door (open), doorLight; plate (0..1 visible), steam; book (glow of the Qur'an on its stand); items; dim
const BEDX0 = -160, BEDX1 = 380, DESK = { x0: 740, x1: 1180, top: 1250 }, BDOOR = 470;
function roomS1(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1250, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  const top = 600; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#141420'; c.fillRect(0, 0, W, H); c.restore();
  c.fillStyle = '#9aa6b8'; c.fillRect(-1400, -800, 4200, top - 24 + 800);
  wallS1(c, -1400, 2400, top, '#6a7c98', SEEDS1 + 20);
  doorS1(c, BDOOR, 230, 860, o.door || 0, '#d8b888', o.doorLight || 0);
  // poster (geometric star), shelf with books
  c.fillStyle = '#1e2a44'; c.fillRect(80, 760, 220, 280); star8(c, 190, 900, 80, '#f2c14e', 10); star8(c, 190, 900, 44, '#e07a3a', 6);
  c.fillStyle = '#5a3a24'; c.fillRect(-120, 1060, 400, 14); ['#c0503a', '#3a7a6a', '#e0b060', '#5a5aa0', '#a04a6a', '#3a6a9a'].forEach((col, i) => { c.fillStyle = col; c.fillRect(-100 + i * 40, 980 - (i % 2) * 14, 30, 80 + (i % 2) * 14); });
  // window over the desk
  const wx0 = 820, wx1 = 1100, wy0 = 760, wy1 = 1080; c.fillStyle = '#e8e0d2'; c.fillRect(wx0 - 12, wy0 - 12, wx1 - wx0 + 24, wy1 - wy0 + 24);
  c.save(); c.beginPath(); c.rect(wx0, wy0, wx1 - wx0, wy1 - wy0); c.clip(); const sg = c.createLinearGradient(0, wy0, 0, wy1); sg.addColorStop(0, '#0a1230'); sg.addColorStop(1, '#2e2c50'); c.fillStyle = sg; c.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  stars(c, T, 26, SEEDS1 + 21, [wx0, wy0, wx1 - wx0, 140], 0.8); skyline(c, wx0 - 40, wx1 + 40, wy1 + 10, 0.7, '#121828', SEEDS1 + 22, 0.8, T); c.restore();
  c.fillStyle = '#e8e0d2'; c.fillRect((wx0 + wx1) / 2 - 3, wy0, 6, wy1 - wy0);
  floorS1(c, '#7a6a6a');
  c.fillStyle = '#3a5a8a'; c.beginPath(); c.ellipse(560, 1650, 420, 80, 0, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 5; c.beginPath(); c.ellipse(560, 1650, 360, 62, 0, 0, 6.283); c.stroke();
  const items = [];
  // the bed (headboard against the back wall, on the left)
  items.push({ y: 1500, fn: () => { c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse((BEDX0 + BEDX1) / 2, 1500, 330, 22, 0, 0, 6.283); c.fill();
    c.fillStyle = '#5a3a24'; c.beginPath(); c.roundRect(BEDX0 - 20, 1080, 60, 420, 10); c.fill(); c.fillStyle = '#6a4a2e'; c.fillRect(BEDX0, 1380, BEDX1 - BEDX0, 120);
    c.fillStyle = '#f0ece4'; c.beginPath(); c.roundRect(BEDX0 + 30, 1300, 150, 70, 26); c.fill(); // pillow
    const g = c.createLinearGradient(0, 1320, 0, 1420); g.addColorStop(0, '#e07a3a'); g.addColorStop(1, '#a84a2a'); c.fillStyle = g; c.beginPath(); c.moveTo(BEDX0 + 140, 1330); c.quadraticCurveTo(BEDX0 + 300, 1310, BEDX1 + 10, 1334); c.lineTo(BEDX1 + 20, 1430); c.lineTo(BEDX0 + 120, 1430); c.closePath(); c.fill(); // blanket
    c.strokeStyle = 'rgba(255,230,180,0.35)'; c.lineWidth = 4; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(BEDX0 + 170 + k * 60, 1334); c.lineTo(BEDX0 + 180 + k * 60, 1428); c.stroke(); }
    c.fillStyle = '#4a2e1c'; [BEDX0 + 10, BEDX1 - 10].forEach(x => c.fillRect(x - 8, 1500 - 40, 16, 40)); } });
  // the desk with its lamp, the Qur'an on its stand, the plate
  items.push({ y: 1520, fn: () => { const { x0, x1, top: dt } = DESK; c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse((x0 + x1) / 2, 1522, 260, 18, 0, 0, 6.283); c.fill();
    c.fillStyle = '#5a3e28'; c.fillRect(x0 + 14, dt, 20, 1520 - dt); c.fillRect(x1 - 34, dt, 20, 1520 - dt); c.fillStyle = '#6a4a30'; c.fillRect(x1 - 180, dt + 20, 150, 200); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3; c.strokeRect(x1 - 170, dt + 40, 130, 70); c.strokeRect(x1 - 170, dt + 120, 130, 80);
    c.fillStyle = '#8a6040'; c.fillRect(x0, dt - 16, x1 - x0, 22); c.fillStyle = 'rgba(255,240,210,0.25)'; c.fillRect(x0, dt - 16, x1 - x0, 4);
    // lamp
    c.strokeStyle = '#2a2a30'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1 - 70, dt - 16); c.lineTo(x1 - 90, dt - 150); c.lineTo(x1 - 160, dt - 200); c.stroke();
    c.fillStyle = '#2a2a30'; c.beginPath(); c.moveTo(x1 - 210, dt - 210); c.lineTo(x1 - 130, dt - 230); c.lineTo(x1 - 140, dt - 170); c.closePath(); c.fill();
    c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x1 - 200, dt - 60, 320, '#ffd890', 0.35); c.restore();
    // books + the Qur'an on its stand
    c.save(); c.translate(x0 + 70, dt - 16); c.scale(0.9, 0.9); rehal(c, 0, 0, 1); c.restore();
    if (o.book) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x0 + 70, dt - 70, 200, '#ffe6a0', 0.45 * o.book); c.restore(); sparkle(c, T, x0 + 70, dt - 170, 6, 70, SEEDS1 + 30, 0.7 * o.book); }
    c.fillStyle = '#3a6a9a'; c.fillRect(x0 + 140, dt - 40, 80, 24); c.fillStyle = '#c0503a'; c.fillRect(x0 + 146, dt - 60, 70, 20);
    if (o.plate) { c.save(); c.globalAlpha *= clamp(o.plate); plateS1(c, x0 + 300, dt - 22, 0.75, T, { steam: o.steam === undefined ? 1 : o.steam }); c.fillStyle = 'rgba(200,230,255,0.5)'; c.fillRect(x0 + 380, dt - 90, 30, 70); c.restore(); }
    // chair
    c.fillStyle = '#3a3a48'; c.fillRect(x0 + 120, 1360, 140, 18); c.fillRect(x0 + 126, 1378, 12, 150); c.fillRect(x0 + 244, 1378, 12, 150); c.fillRect(x0 + 120, 1200, 16, 170); } });
  if (o.items) o.items((y, fn) => items.push({ y, fn }));
  items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(14,18,44,${0.3 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(6,6,14,0)'); v.addColorStop(1, 'rgba(6,6,14,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
}

// ---------- the people
function hairS1(c, b) { // short dark hair on the boy's (featureless) head
  const s = b.h / 300 * 0.82, d = b.dir || 1, ph = b.walk !== undefined && b.walk !== null ? b.walk * 6.283 : 0, bob = (b.pose || 'stand') === 'stand' && b.walk != null ? -Math.abs(Math.sin(ph)) * 4 - Math.abs(Math.sin(ph)) * 3 : 0;
  const hy = ({ stand: -268, sit: -192, kneel: -205 }[b.pose || 'stand'] || -268) + bob, r = 25 * s, X = b.x, Y = b.y + hy * s;
  c.save(); c.fillStyle = '#2a1a12'; c.beginPath(); c.ellipse(X - d * r * 0.12, Y - r * 0.18, r * 1.08, r * 0.95, 0, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(X - d * r * 0.55, Y - r * 0.05, r * 0.55, r * 0.75, 0, 0, 6.283); c.fill(); // the back of the head
  c.fillStyle = 'rgba(255,230,200,0.18)'; c.beginPath(); c.ellipse(X + d * r * 0.1, Y - r * 0.75, r * 0.5, r * 0.16, 0, 0, 6.283); c.fill(); c.restore(); }
function boyS1(c, T, o = {}) { const y = o.y, h = o.h || hS1(y); const b = NXS({ x: o.x, y, h, dir: o.dir || 1, t: T, light: 1, wind: 0, ink: 0.8, hood: false, pose: o.pose || 'stand', walk: o.walk, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua });
  const draw = () => { fig(c, YANIS, b); hairS1(c, b); };
  if (o.lean) lean(c, o.x, y, o.lean * (o.dir || 1), draw); else draw(); return b; }
function mamaS1(c, T, o = {}) { const y = o.y, h = o.h || hS1(y); const b = NXS({ x: o.x, y, h, dir: o.dir || 1, t: T + 3, light: 1, wind: 0, ink: 0.8, pose: o.pose || 'stand', walk: o.walk, reach: o.reach || 0, armUp: o.armUp || 0 });
  if (o.lean) lean(c, o.x, y, o.lean * (o.dir || 1), () => fig(c, MAMA, b)); else fig(c, MAMA, b);
  if (o.stack) { const [hx, hy] = handOf(b); stackS1(c, hx + (o.dir || 1) * 10, hy - 6, h / 600 * 0.9, 4); }
  if (o.plate) { const [hx, hy] = handOf(b); plateS1(c, hx + (o.dir || 1) * 16, hy - 6, h / 600 * 0.7, T, { steam: 1 }); }
  return b; }
// the boy on the sofa with his tablet (sit pose: the hand rests at (44, -62))
const BOYSOFA = { x: 470, y: 1338, h: 560 }, MAMAP = { x: 1150, y: 1610 };
function boySofaS1(c, T, o = {}) { const b = boyS1(c, T, NXS(BOYSOFA, { pose: 'sit', dir: o.dir || 1 }, o)); if (o.tablet !== false) { const s = b.h / 300; tabletS1(c, b.x + (o.dir || 1) * 50 * s, b.y - 74 * s, s * 0.55, T, 1); } return b; }
// the reconciliation: the mother holds her son (both standing, leaning toward each other)
function hugS1(c, T, x, y, k = 1, o = {}) { const hm = hS1(y), hb = hm * 1.04, mx = x + 30, bx = mx - lerp(230, 105, k), s = hm / 300;
  const mo = { x: mx, y, h: hm, dir: -1, reach: 0.6 * k, lean: 0.16 * k };
  mamaS1(c, T, mo); // the mother, facing her son
  boyS1(c, T, { x: bx, y: y + 8, h: hb, dir: 1, reach: 0.6 * k, lean: 0.08 * k }); // the boy, in front of her, leaning into her
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, (bx + mx) / 2, y - hm * 0.6, hm * 0.9, '#ffd8a0', 0.25 * o.glow); c.restore(); } }
