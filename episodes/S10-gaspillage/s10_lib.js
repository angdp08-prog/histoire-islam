
// =====================================================================================================================
// ---------- série « Mises en situation », épisode 10 : le gaspillage — « Beurk, j'aime pas les légumes ! » (Al-A'raf 31 ; Sahih Muslim 2033)
// Nassim (11: petrol-blue hoodie, dark trousers — never white) and his grandmother Mamie (terracotta abaya, dark olive hijab), who keeps him
// for the evening. Everybody is faceless. No prophet is shown; the Prophet ﷺ is only named. Invented story (said on screen), lesson from the Qur'an.
// Central set: the living room / kitchen of S01 (homeS7 + a dining table with chairs, a pedal bin, a bread board), revisited (evening, next morning).
// Promise / recurring motif: the dry end of baguette (on the board, in the boy's hand over the bin, against Mamie's heart, golden in the pan).
const SEEDS10 = 6000;
const NASSIM10 = { robe: '#1f6273', wrap: '#163f4b', inner: '#34343e', trim: '#f2c14e', band: '#f2c14e', skin: '#b07a58', child: true, agal: false };
const MAMIE10 = { robe: '#7a4636', wrap: '#3e4a30', inner: '#cdb89c', trim: '#d8b070', band: '#d8b070', skin: '#a8724e', covered: true, agal: false };
const BIN10 = { x: 1300, y: 1478 }; // the pedal bin, on the floor in front of the kitchen cabinets
const BOARD10 = { x: 1262, y: CNT.top - 4 }; // the bread board on the counter, above the bin
const TAB10 = { x: 1030, top: 1384, floor: 1562 }; // the dining table (in front of the window)
const SEAT10 = { x: 850, y: 1452, floor: 1548 }; // Nassim's chair (left of the table, facing right): y = the seat
const nH10 = y => hS1(y); // Nassim's height (figure() makes a child 0.82 of it)
const mH10 = y => hS1(y) * 0.93; // Mamie, a little bent

function seriesTagS10(c, a) { textGlow(c, 'MISES EN SITUATION  ·  ÉPISODE 10', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }

// ---------- objects
// the dry end of baguette: lying along x (rounded tip on the left, cut face on the right), centred on (x, y); 300 x 92 units. o: glowK, dry (cracks), cooked
function crustS10(c, x, y, s, rot = 0, o = {}) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  if (o.glowK > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, 0, 230, '#ffcf7a', 0.4 * o.glowK); c.restore(); }
  c.fillStyle = 'rgba(20,10,6,0.28)'; c.beginPath(); c.ellipse(8, 40, 150, 16, 0, 0, 6.283); c.fill(); // shadow
  const g = c.createLinearGradient(0, -46, 0, 46); g.addColorStop(0, '#d89a4e'); g.addColorStop(0.35, '#c07a34'); g.addColorStop(1, '#7a4618'); c.fillStyle = g;
  c.beginPath(); c.moveTo(120, -44); c.lineTo(-100, -40); c.bezierCurveTo(-150, -38, -162, 30, -110, 40); c.lineTo(120, 44); c.closePath(); c.fill(); // the crust body (the tip on the left)
  c.strokeStyle = '#f2c886'; c.lineWidth = 7; c.lineCap = 'round'; for (let k = 0; k < 3; k++) { const sx = -90 + k * 70; c.beginPath(); c.moveTo(sx, -22); c.quadraticCurveTo(sx + 26, -38, sx + 50, -30); c.stroke(); } // the scoring (grignes)
  c.strokeStyle = 'rgba(90,50,20,0.55)'; c.lineWidth = 2.5; for (let k = 0; k < 3; k++) { const sx = -90 + k * 70; c.beginPath(); c.moveTo(sx + 2, -18); c.quadraticCurveTo(sx + 26, -32, sx + 48, -25); c.stroke(); }
  if (o.dry !== false) { c.strokeStyle = 'rgba(70,36,12,0.5)'; c.lineWidth = 2; [[-60, 8, -40, 20], [10, 14, 34, 4], [60, 20, 86, 26], [-20, 26, 4, 34]].forEach(([a, b, e, f]) => { c.beginPath(); c.moveTo(a, b); c.lineTo((a + e) / 2 + 4, (b + f) / 2 - 3); c.lineTo(e, f); c.stroke(); }); }
  c.fillStyle = 'rgba(255,240,210,0.28)'; c.beginPath(); c.ellipse(-20, -30, 90, 7, -0.02, 0, 6.283); c.fill(); // shine
  // the cut face: crumb with holes, ringed by the crust
  c.fillStyle = '#8a5222'; c.beginPath(); c.ellipse(120, 0, 22, 45, 0, 0, 6.283); c.fill();
  c.fillStyle = o.dry !== false ? '#e8d2a4' : '#f2e2bc'; c.beginPath(); c.ellipse(121, 0, 16, 38, 0, 0, 6.283); c.fill();
  c.fillStyle = 'rgba(150,110,60,0.55)'; [[118, -20, 3, 5], [124, -4, 2.5, 4], [117, 10, 3, 4], [124, 22, 2, 4], [120, -30, 2, 3]].forEach(([a, b, w, h]) => { c.beginPath(); c.ellipse(a, b, w, h, 0, 0, 6.283); c.fill(); });
  c.restore(); }
// a slice of pain perdu seen from above (oval baguette slice), cook 0 = pale soaked bread .. 1 = golden, sugar and cinnamon; rot; s
function ppSliceS10(c, x, y, s, rot, cook, T, seed = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); const R = rng(SEEDS10 + seed);
  c.fillStyle = 'rgba(20,10,6,0.3)'; c.beginPath(); c.ellipse(6, 8, 92, 64, 0, 0, 6.283); c.fill();
  const rim = mix('#c89a58', '#7a3e12', cook), face = mix('#f0dca0', '#d8902e', cook), mid = mix('#f6e6b4', '#e8a84a', cook);
  c.fillStyle = rim; c.beginPath(); c.ellipse(0, 0, 90, 62, 0, 0, 6.283); c.fill();
  const g = c.createRadialGradient(-14, -10, 6, 0, 0, 80); g.addColorStop(0, mid); g.addColorStop(1, face); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 80, 53, 0, 0, 6.283); c.fill();
  c.fillStyle = hexA(mix('#b88a4a', '#8a4a14', cook), 0.45); for (let i = 0; i < 16; i++) { const a = R() * 6.283, r = R() * 0.8; c.beginPath(); c.ellipse(Math.cos(a) * 70 * r, Math.sin(a) * 45 * r, 3 + R() * 4, 2 + R() * 3, R() * 3, 0, 6.283); c.fill(); } // holes in the crumb
  if (cook > 0.3) { const k = seg(cook, 0.3, 1); c.fillStyle = hexA('#7a3a10', 0.5 * k); for (let i = 0; i < 26; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * 0.85; c.beginPath(); c.arc(Math.cos(a) * 72 * r, Math.sin(a) * 47 * r, 1.6 + R() * 1.6, 0, 6.283); c.fill(); } // cinnamon
    c.fillStyle = `rgba(255,255,245,${0.85 * k})`; for (let i = 0; i < 30; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * 0.85, tw = 0.6 + 0.4 * Math.sin(T * 3 + i); c.globalAlpha = tw; c.fillRect(Math.cos(a) * 72 * r, Math.sin(a) * 47 * r, 3, 3); } c.globalAlpha = 1; // sugar
    c.fillStyle = `rgba(255,245,210,${0.35 * k})`; c.beginPath(); c.ellipse(-24, -18, 34, 12, -0.3, 0, 6.283); c.fill(); }
  c.restore(); }
// a plate seen in the room (side view, like plateS1). o: food 0..1 (couscous left), pp (slices of pain perdu), steam, crumbs
function plateS10(c, x, y, s, T, o = {}) { const food = o.food === undefined ? 1 : o.food;
  if (food >= 0.99 && !o.pp) { plateS1(c, x, y, s, T, { steam: o.steam }); return; }
  plateS1(c, x, y, s, T, { food: false });
  c.save(); c.translate(x, y); c.scale(s, s);
  if (food > 0.02) { const k = Math.sqrt(food), g = c.createLinearGradient(0, -44 * k, 0, 0); g.addColorStop(0, '#f0cf7a'); g.addColorStop(1, '#c89a48'); c.fillStyle = g;
    c.beginPath(); c.moveTo(-54 * k, -2); c.quadraticCurveTo(-40 * k, -46 * k, 0, -48 * k); c.quadraticCurveTo(40 * k, -46 * k, 54 * k, -2); c.closePath(); c.fill();
    [['#d86a2a', -18, -30], ['#6a9a3a', 0, -40], ['#b8402a', 22, -18]].forEach(([col, a, b]) => { c.fillStyle = col; c.beginPath(); c.ellipse(a * k, b * k, 12 * k, 6 * k, 0.3, 0, 6.283); c.fill(); }); }
  if (o.pp) for (let i = 0; i < o.pp; i++) { const dx = [-24, 22, 0][i % 3], dy = [-6, -8, -18][i % 3]; c.fillStyle = '#8a4614'; c.beginPath(); c.ellipse(dx, dy, 36, 11, 0, 0, 6.283); c.fill(); c.fillStyle = '#e09a3e'; c.beginPath(); c.ellipse(dx, dy - 3, 32, 9, 0, 0, 6.283); c.fill();
    c.fillStyle = 'rgba(255,255,240,0.8)'; for (let j = 0; j < 6; j++) c.fillRect(dx - 20 + j * 7, dy - 6 + (j % 2) * 3, 2, 2); }
  if (o.crumbs) { c.fillStyle = '#c8a050'; [[-30, -4], [18, -2], [36, -6], [-8, 2]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 2.5, 0, 6.283); c.fill(); }); }
  if (o.steam) { c.strokeStyle = `rgba(255,250,240,${0.35 * o.steam})`; c.lineWidth = 5; c.lineCap = 'round'; T += 100;
    for (let k = 0; k < 3; k++) { const ph = (T * 0.45 + k / 3) % 1, sx = -20 + k * 20; c.globalAlpha = Math.sin(ph * Math.PI); c.beginPath(); c.moveTo(sx, -30 - ph * 40); c.bezierCurveTo(sx + 12, -50 - ph * 60, sx - 12, -70 - ph * 70, sx + 6 * Math.sin(T * 2 + k), -100 - ph * 80); c.stroke(); } c.globalAlpha = 1; }
  c.restore(); }
// a plate held tilted (in the boy's hand over the bin): the couscous slides off the low edge. tilt (rad, + = toward dir), food 0..1
function plateTiltS10(c, x, y, s, d, tilt, food, T) { c.save(); c.translate(x, y); c.rotate(d * tilt); plateS10(c, d * 40 * s, 0, s, T, { food }); c.restore(); }
// bits of food falling from (x0, y0) into the bin mouth at y1, continuous stream (k = intensity 0..1)
function fallS10(c, x0, y0, y1, s, T, k, seed = 3) { if (k <= 0) return; T += 100; const R = rng(SEEDS10 + seed); const cols = ['#e8c470', '#d8b060', '#d86a2a', '#6a9a3a', '#e8c470', '#b8402a'];
  for (let i = 0; i < 18; i++) { const ph = (T * 1.6 + R()) % 1, dx = (R() - 0.5) * 30 * s, sz = (3 + R() * 6) * s, yy = y0 + (y1 - y0) * ph * ph; if (yy > y1) continue;
    c.globalAlpha = k * Math.min(1, (1 - ph) * 6); c.fillStyle = cols[i % cols.length]; c.beginPath(); c.ellipse(x0 + dx + ph * 10 * s, yy, sz, sz * 0.7, R() * 3, 0, 6.283); c.fill(); }
  c.globalAlpha = 1; }
// the pedal bin (side view), standing on y; s = 1 for 180 px high. o: open 0..1 (lid lifted on its back hinge), full (food heap seen in the mouth), glow
function binS10(c, x, y, s, o = {}) { const w = 104 * s, h = 180 * s, open = clamp(o.open || 0); c.save();
  c.fillStyle = 'rgba(10,6,4,0.32)'; c.beginPath(); c.ellipse(x, y + 2, w * 0.62, 10 * s, 0, 0, 6.283); c.fill();
  const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#7a8088'); g.addColorStop(0.3, '#d8dde2'); g.addColorStop(0.55, '#a8aeb6'); g.addColorStop(1, '#5a6068'); c.fillStyle = g;
  c.beginPath(); c.moveTo(x - w / 2, y - h + 10 * s); c.lineTo(x + w / 2, y - h + 10 * s); c.lineTo(x + w / 2 - 4 * s, y - 6 * s); c.quadraticCurveTo(x, y + 4 * s, x - w / 2 + 4 * s, y - 6 * s); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(x - w * 0.22, y - h + 20 * s); c.lineTo(x - w * 0.2, y - 16 * s); c.stroke();
  c.fillStyle = '#2a2c30'; c.fillRect(x - w / 2 - 2 * s, y - 14 * s, w + 4 * s, 10 * s); // the base ring
  c.fillStyle = '#3a3c42'; c.beginPath(); c.roundRect(x - 26 * s, y - 16 * s, 52 * s, 12 * s, 4 * s); c.fill(); c.fillStyle = '#6a6e76'; c.fillRect(x - 24 * s, y - 16 * s, 48 * s, 3 * s); // the pedal (front)
  // the mouth (seen a little from above) and the lid
  const ty = y - h + 10 * s;
  if (open > 0.02) { c.fillStyle = '#1a1a1e'; c.beginPath(); c.ellipse(x, ty, w / 2, 12 * s, 0, 0, 6.283); c.fill();
    c.fillStyle = '#2a2a30'; c.beginPath(); c.ellipse(x, ty + 2 * s, w / 2 - 6 * s, 9 * s, 0, 0, Math.PI); c.fill(); // the black bag
    if (o.full) { const k = clamp(o.full); c.fillStyle = '#d8b060'; c.beginPath(); c.ellipse(x - 6 * s, ty + 1 * s, 34 * s * k, 6 * s * k, 0, 0, 6.283); c.fill(); c.fillStyle = '#d86a2a'; c.beginPath(); c.ellipse(x + 10 * s, ty, 8 * s * k, 4 * s * k, 0, 0, 6.283); c.fill(); }
    // the lid, rising around its back hinge: it shows its underside, then stands up behind the mouth
    const a = open * 1.45, lh = w * Math.sin(a), ly = ty - 10 * s; c.fillStyle = '#9aa0a8'; c.beginPath(); c.ellipse(x, ly - lh / 2, w / 2 + 2 * s, Math.max(8 * s, lh / 2 + 6 * s), 0, 0, 6.283); c.fill();
    c.fillStyle = '#5a6068'; c.beginPath(); c.ellipse(x, ly - lh / 2, w / 2 - 6 * s, Math.max(4 * s, lh / 2), 0, 0, 6.283); c.fill();
    c.fillStyle = '#d8dde2'; c.beginPath(); c.ellipse(x, ty - 2 * s, w / 2 + 2 * s, 5 * s, 0, Math.PI, 6.283); c.fill(); }
  else { const lg = c.createLinearGradient(0, ty - 22 * s, 0, ty + 6 * s); lg.addColorStop(0, '#eef0f2'); lg.addColorStop(1, '#8a9098'); c.fillStyle = lg; c.beginPath(); c.ellipse(x, ty - 6 * s, w / 2 + 3 * s, 16 * s, 0, Math.PI, 6.283); c.lineTo(x + w / 2 + 3 * s, ty); c.lineTo(x - w / 2 - 3 * s, ty); c.closePath(); c.fill(); }
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, ty, 140 * s, '#ff9a6a', 0.25 * o.glow); c.restore(); }
  c.restore(); }
// a wooden chair, side view, facing dir; floor y, seat height sh (px), s scale
function chairS10(c, x, y, seatY, s, d = 1) { c.save(); const w = 104 * s, back = x - d * w * 0.48; c.fillStyle = 'rgba(10,6,4,0.25)'; c.beginPath(); c.ellipse(x, y + 2, w * 0.7, 8 * s, 0, 0, 6.283); c.fill();
  c.fillStyle = '#5a3a22'; [x - w * 0.45, x + w * 0.45].forEach(lx => c.fillRect(lx - 5 * s, seatY, 10 * s, y - seatY)); // legs
  c.fillRect(back - 6 * s, seatY - 190 * s, 12 * s, 190 * s); // the back post
  c.fillStyle = '#7a5232'; c.beginPath(); c.roundRect(x - w / 2 - 6 * s, seatY - 6 * s, w + 12 * s, 16 * s, 5 * s); c.fill(); // seat
  c.fillStyle = '#6a4428'; [0, 1, 2].forEach(i => c.fillRect(back - 7 * s, seatY - 180 * s + i * 40 * s, 14 * s, 18 * s)); // back slats (side)
  c.restore(); }
// the cooking pot on the stove (steam) and the frying pan (side views on the counter line)
function potS10(c, x, y, T, k = 1) { c.save(); c.fillStyle = '#4a4c54'; c.beginPath(); c.roundRect(x - 62, y - 84, 124, 84, 10); c.fill(); c.fillStyle = '#6a6e78'; c.fillRect(x - 70, y - 90, 140, 12); c.fillStyle = '#2a2a30'; c.fillRect(x - 84, y - 70, 18, 8); c.fillRect(x + 66, y - 70, 18, 8);
  c.fillStyle = '#3a3c44'; c.beginPath(); c.ellipse(x, y - 96, 56, 9, 0, 0, 6.283); c.fill(); c.fillRect(x - 8, y - 112, 16, 12);
  for (let i = 0; i < 3; i++) { const ph = ((T + 100) * 0.4 + i / 3) % 1; c.strokeStyle = `rgba(255,255,255,${0.35 * k * Math.sin(ph * Math.PI)})`; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 30 + i * 30, y - 110 - ph * 60); c.quadraticCurveTo(x - 10 + i * 30, y - 160 - ph * 80, x - 30 + i * 30 + Math.sin(T + i) * 10, y - 210 - ph * 100); c.stroke(); }
  c.restore(); }
function panS10(c, x, y, T, k = 1) { c.save(); c.fillStyle = '#22242a'; c.beginPath(); c.moveTo(x - 80, y - 30); c.lineTo(x + 80, y - 30); c.lineTo(x + 66, y); c.lineTo(x - 66, y); c.closePath(); c.fill(); c.fillStyle = '#3a3c44'; c.beginPath(); c.ellipse(x, y - 30, 80, 10, 0, 0, 6.283); c.fill();
  c.strokeStyle = '#2a1c14'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 76, y - 26); c.lineTo(x + 170, y - 44); c.stroke();
  c.fillStyle = '#d8902e'; [-36, 0, 36].forEach(dx => { c.beginPath(); c.ellipse(x + dx, y - 34, 18, 5, 0, 0, 6.283); c.fill(); });
  if (k > 0) for (let i = 0; i < 3; i++) { const ph = ((T + 100) * 0.5 + i / 3) % 1; c.strokeStyle = `rgba(255,250,235,${0.32 * k * Math.sin(ph * Math.PI)})`; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 30 + i * 30, y - 44 - ph * 50); c.quadraticCurveTo(x - 10 + i * 30, y - 90 - ph * 70, x - 30 + i * 30 + Math.sin(T * 1.3 + i) * 10, y - 140 - ph * 90); c.stroke(); }
  c.restore(); }

// ---------- the room: homeS7 + the dining table and chair, the pedal bin, the bread board with the crust, the pot / pan on the stove
// o: everything homeS7 takes, plus: bin { open, full, glow }, crust (false = gone) / crustGlow, table { n: Nassim's plate {food, pp, steam, crumbs} | false, m: second plate, basket }, stove 'pot' | 'pan' | false, items
function homeS10(c, T, o = {}) { const ext = o.items, tb = o.table || {}, bn = o.bin || {};
  homeS7(c, T, NXS(o, { items: push => {
    // the bread board (counter, left of the sink) and the crust on it
    push(1441, () => { const bx = BOARD10.x, by = BOARD10.y; c.fillStyle = 'rgba(10,6,4,0.25)'; c.fillRect(bx - 64, by - 2, 132, 6); c.fillStyle = '#a8763e'; c.beginPath(); c.roundRect(bx - 66, by - 12, 132, 12, 4); c.fill(); c.fillStyle = '#c8945a'; c.fillRect(bx - 64, by - 12, 128, 3);
      if (o.crust !== false) crustS10(c, bx + 4, by - 22, 0.27, -0.04, { glowK: o.crustGlow || 0 }); });
    // what is on the stove
    if (o.stove !== false) push(1442, () => (o.stove === 'pan' ? panS10 : potS10)(c, 1840, CNT.top - 8, T, 1));
    // the pedal bin
    push(BIN10.y, () => binS10(c, BIN10.x, BIN10.y, 1, bn));
    // Nassim's chair, the table with its long cloth and what is set on it
    push(SEAT10.floor - 1, () => chairS10(c, SEAT10.x - 30, SEAT10.floor, SEAT10.y + 4, 1.05, 1));
    push(TAB10.floor, () => { const tx = TAB10.x, ty = TAB10.top; c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(tx, TAB10.floor + 2, 200, 18, 0, 0, 6.283); c.fill();
      c.fillStyle = '#5a3a24'; [tx - 140, tx + 140].forEach(x => c.fillRect(x - 9, ty + 40, 18, TAB10.floor - ty - 40));
      const cg = c.createLinearGradient(tx - 220, 0, tx + 220, 0); cg.addColorStop(0, '#d8cbb2'); cg.addColorStop(0.5, '#f2e8d4'); cg.addColorStop(1, '#cfc0a4'); c.fillStyle = cg; // the cloth hanging round the table
      c.beginPath(); c.moveTo(tx - 214, ty); c.lineTo(tx - 206, ty + 96); for (let i = 0; i <= 8; i++) { const xx = tx - 206 + i * 51.5; c.quadraticCurveTo(xx - 26, ty + 112 + (i % 2) * 6, xx, ty + 100); } c.lineTo(tx + 214, ty); c.closePath(); c.fill();
      c.strokeStyle = '#b8443a'; c.lineWidth = 5; c.beginPath(); c.moveTo(tx - 207, ty + 86); c.lineTo(tx + 207, ty + 86); c.stroke(); c.strokeStyle = 'rgba(120,90,60,0.25)'; c.lineWidth = 3; for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(tx - 200 + i * 50, ty + 10); c.lineTo(tx - 204 + i * 51, ty + 98); c.stroke(); }
      c.fillStyle = '#efe4cc'; c.beginPath(); c.ellipse(tx, ty, 216, 36, 0, 0, 6.283); c.fill(); c.strokeStyle = '#b8443a'; c.lineWidth = 4; c.beginPath(); c.ellipse(tx, ty, 200, 30, 0, 0, 6.283); c.stroke();
      if (tb.glass !== false) { c.fillStyle = 'rgba(200,230,255,0.45)'; c.fillRect(tx - 20, ty - 52, 24, 44); c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 2; c.strokeRect(tx - 20, ty - 54, 24, 46); }
      if (tb.basket) { c.fillStyle = '#a8763e'; c.beginPath(); c.ellipse(tx + 40, ty - 14, 46, 12, 0, 0, 6.283); c.fill(); baguetteS5(c, tx + 30, ty - 26, 0.32, 1.45); baguetteS5(c, tx + 50, ty - 22, 0.3, 1.6); }
      if (tb.m) plateS10(c, tx + 110, ty - 4, 0.48, T, tb.m);
      if (tb.n) plateS10(c, tx - 108 + (tb.n.dx || 0), ty - 2, 0.5, T, tb.n); });
    if (ext) ext(push); } }));
}

// ---------- the people
function nassimS10(c, T, o = {}) { const y = o.y, h = o.h || nH10(o.floor || y), d = o.dir || 1;
  const b = NXS({ x: o.x, y, h, dir: d, t: T + 2, light: 1, wind: 0, ink: 0.8, hood: false, pose: o.pose || 'stand', walk: o.walk, reach: o.reach || 0, armUp: o.armUp || 0, dua: o.dua });
  const draw = () => { fig(c, NASSIM10, b); hairS1(c, b); };
  if (o.lean) lean(c, o.x, y, o.lean * d, draw); else draw();
  const s = h / 300 * 0.82;
  if ((o.pose || 'stand') === 'stand') { const [hx, hy] = kidHand4(b);
    if (o.plate) plateTiltS10(c, hx, hy - 4 * s, s * 0.5, d, o.plate.tilt || 0, o.plate.food === undefined ? 1 : o.plate.food, T);
    if (o.crust) crustS10(c, hx + d * 10 * s, hy - 6 * s, s * 0.2, d * (o.crustRot || 0.2), { glowK: o.crustGlow || 0 }); }
  return b; }
function mamieS10(c, T, o = {}) { const b = adultS5(c, T, MAMIE10, NXS({ lean: 0.05, h: o.h || mH10(o.floor || o.y) }, o), 0.93, 3), d = b.dir || 1, s = b.h / 300;
  if ((o.pose || 'stand') === 'stand') { const [hx, hy] = handOf(b);
    if (o.plate) plateS10(c, hx + d * 22 * s, hy - 8 * s, s * 0.42, T, NXS({ steam: 1 }, o.plate));
    if (o.crust) crustS10(c, hx + d * 2 * s, hy - 2 * s, s * 0.2, d * (o.crustRot === undefined ? -0.5 : o.crustRot), { glowK: o.crustGlow || 0 }); }
  return b; }
// an extra arm for a seated figure (sit pose draws only the resting near arm): from the shoulder to a world point (tx, ty)
function seatArmS10(c, b, base, tx, ty, open = false) { const k = b.child ? 0.82 : 1, s = b.h / 300 * k, d = b.dir || 1, X = b.x + d * 26 * s, Y = b.y - 158 * s;
  const ex = (X + tx) / 2 + d * 10 * s, ey = Math.max(Y, ty) + 26 * s; limb(c, [X, Y], [ex, ey], [tx, ty + 4 * s], 21 * s, 16 * s, base.robe);
  c.fillStyle = mix(base.robe, '#000000', 0.3); c.beginPath(); c.ellipse(tx, ty + 4 * s, 11 * s, 6 * s, Math.atan2(ty - ey, tx - ex) + 1.57, 0, 6.283); c.fill();
  hand(c, tx, ty + 6 * s, Math.atan2(ty - ey, tx - ex) - 1.57 + 0.3 * d, base.skin, s, open); }
// Nassim seated at the table (his chair at SEAT10); arm: null (resting) | [tx, ty] (the hand goes there, drawn after the table)
const nassimSeatS10 = (c, T, o = {}) => nassimS10(c, T, NXS({ x: SEAT10.x, y: SEAT10.y, h: nH10(SEAT10.floor), pose: 'sit', dir: 1 }, o));
function nassimTableS10(c, T, o = {}) { return push => { let b; push(SEAT10.floor - 0.5, () => { b = nassimSeatS10(c, T, o); });
  if (o.arm) push(TAB10.floor + 0.5, () => { if (b) { seatArmS10(c, b, NASSIM10, o.arm[0], o.arm[1], !!o.open); if (o.spoon) { c.strokeStyle = '#c8ccd2'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(o.arm[0] + 4, o.arm[1] + 8); c.lineTo(o.arm[0] + 30, o.arm[1] - 14); c.stroke(); c.fillStyle = '#d8dce2'; c.beginPath(); c.ellipse(o.arm[0] + 34, o.arm[1] - 17, 8, 5, -0.7, 0, 6.283); c.fill(); if (o.spoon > 1) { c.fillStyle = '#e8c470'; c.beginPath(); c.arc(o.arm[0] + 35, o.arm[1] - 20, 4, 0, 6.283); c.fill(); } } } }); }; }
// the head (world) of a seated / standing figure, for camera framing and hand targets
const headOf10 = b => { const k = b.child ? 0.82 : 1, s = b.h / 300 * k; return [b.x, b.y + ({ stand: -268, sit: -192, kneel: -205 }[b.pose || 'stand']) * s]; };
// on the sofa: Mamie (left) and Nassim (right), both seated, facing each other
const SOF10 = { m: { x: 250, y: 1340 }, n: { x: 470, y: 1338 } };
function sofaPairS10(c, T, o = {}) { return push => { let bm, bn;
  push(1600, () => { bm = mamieS10(c, T, NXS({ x: SOF10.m.x, y: SOF10.m.y, h: 600, pose: 'sit', dir: 1, lean: 0 }, o.m || {})); bn = nassimS10(c, T, NXS({ x: SOF10.n.x, y: SOF10.n.y, h: 560, pose: 'sit', dir: -1 }, o.n || {}));
    if (o.mArm) { const [hx, hy] = headOf10(bn); seatArmS10(c, bm, MAMIE10, lerp(bm.x + 70, hx + 16, o.mArm), lerp(bm.y - 90, hy + 118, o.mArm), true); }
    if (o.crust) { const s = bm.h / 300; crustS10(c, bm.x + 40 * s, bm.y - 120 * s, s * 0.2, -0.3, { glowK: o.crustGlow || 0 }); } }); }; }

// ---------- cached blurred backgrounds for the close-ups (never a blur filter drawn every frame)
const _bgS10 = {};
function blurBgS10(key, fn, px = 16) { if (_bgS10[key]) return _bgS10[key]; const a = document.createElement('canvas'); a.width = W; a.height = H; const ac = a.getContext('2d'); fn(ac);
  const b = document.createElement('canvas'); b.width = W; b.height = H; const bc = b.getContext('2d'); bc.filter = `blur(${px}px)`; bc.drawImage(a, 0, 0); bc.filter = 'none'; return (_bgS10[key] = b); }
const BG10 = { counter: () => blurBgS10('counter', cc => homeS10(cc, 2, { z: 3.0, cx: 1500, cy: 1010, sun: 1.6, crust: false, stove: false }), 18),
  floor: () => blurBgS10('floor', cc => homeS10(cc, 2, { z: 2.4, cx: 1350, cy: 1560, sun: 1.6, bin: { open: 0 } }), 20),
  stove: () => blurBgS10('stove', cc => homeS10(cc, 2, { z: 2.8, cx: 1700, cy: 1080, sun: 0.1, stove: false }), 18) };

// ---------- close-up: the crust on its board (counter seen from just above). o: z cx cy; glow; lift 0..1 (a child's hand takes it up and away); dim
function kidHandS10(c, x, y, s, ang, grip = 1) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); const sk = NASSIM10.skin, skD = mix(sk, '#000000', 0.22);
  c.fillStyle = NASSIM10.robe; c.beginPath(); c.moveTo(-46, 70); c.lineTo(46, 70); c.lineTo(60, 420); c.lineTo(-60, 420); c.closePath(); c.fill(); c.fillStyle = mix(NASSIM10.robe, '#000000', 0.3); c.fillRect(-48, 62, 96, 22); // the hoodie sleeve and its cuff
  c.fillStyle = sk; c.beginPath(); c.roundRect(-36, -30, 72, 100, 28); c.fill(); // back of the hand
  [-24, -8, 8, 24].forEach((fx, i) => { c.fillStyle = i % 2 ? sk : mix(sk, '#000000', 0.06); c.beginPath(); c.roundRect(fx - 8, -30 - lerp(54, 26, grip) + Math.abs(i - 1.5) * 5, 16, lerp(58, 34, grip), 8); c.fill(); }); // fingers (curled when gripping)
  c.fillStyle = skD; c.save(); c.translate(-34, 20); c.rotate(-0.9 + 0.5 * grip); c.beginPath(); c.roundRect(-9, -48, 18, 50, 9); c.fill(); c.restore();
  c.fillStyle = 'rgba(255,235,210,0.25)'; c.beginPath(); c.ellipse(0, 4, 20, 30, 0, 0, 6.283); c.fill(); c.restore(); }
function counterTopS10(c, y0) { // the counter top in the foreground (laminate, front edge at the bottom)
  const g = c.createLinearGradient(0, y0, 0, 2000); g.addColorStop(0, '#a89878'); g.addColorStop(1, '#c8b896'); c.fillStyle = g; c.fillRect(-400, y0, 1900, 2000 - y0);
  c.strokeStyle = 'rgba(140,120,90,0.12)'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { const yy = y0 + Math.pow(i / 9, 1.6) * (1900 - y0); c.beginPath(); c.moveTo(-400, yy); c.lineTo(1500, yy + 20); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(-400, y0, 1900, 5); }
function crustCloseS10(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(BG10.counter(), 0, 0); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1200, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  counterTopS10(c, 1150);
  // the wooden board (seen from just above), its grain and handle hole
  c.fillStyle = 'rgba(20,10,6,0.3)'; c.beginPath(); c.roundRect(150, 1250, 800, 300, 40); c.fill();
  const bg = c.createLinearGradient(0, 1210, 0, 1520); bg.addColorStop(0, '#c89258'); bg.addColorStop(1, '#9a6834'); c.fillStyle = bg; c.beginPath(); c.roundRect(130, 1220, 800, 300, 40); c.fill();
  c.fillStyle = '#7a4e26'; c.fillRect(130, 1500, 800, 22); c.strokeStyle = 'rgba(90,56,26,0.35)'; c.lineWidth = 3; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(160, 1250 + i * 38); c.bezierCurveTo(400, 1240 + i * 40, 600, 1270 + i * 36, 900, 1252 + i * 38); c.stroke(); }
  c.fillStyle = '#2e2620'; c.beginPath(); c.ellipse(860, 1300, 24, 14, 0, 0, 6.283); c.fill();
  // crumbs
  c.fillStyle = '#c89a58'; [[300, 1440], [340, 1460], [720, 1450], [760, 1420], [560, 1480], [420, 1300]].forEach(([a, b], i) => { c.beginPath(); c.ellipse(a, b, 5 + (i % 3) * 2, 3 + (i % 2) * 2, i, 0, 6.283); c.fill(); });
  // the crust (lifted away by a child's hand when lift > 0)
  const L = clamp(o.lift || 0), cx = 520 + 240 * ease(seg(L, 0.25, 1)), cy = 1360 - 700 * ease(seg(L, 0.25, 1)) * ease(seg(L, 0.25, 1));
  crustS10(c, cx, cy, 1.85, -0.05 - 0.3 * ease(seg(L, 0.25, 1)), { glowK: o.glow || 0 });
  if (L > 0) { const hk = ease(seg(L, 0, 0.25)), hx = lerp(1250, cx + 140, hk), hy = lerp(2100, cy + 40, hk); kidHandS10(c, hx, hy, 1.6, -0.5 + 0.1 * hk, seg(L, 0.18, 0.28)); }
  c.setTransform(1, 0, 0, 1, 0, 0); if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.3 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,6,4,0)'); v.addColorStop(1, 'rgba(10,6,4,0.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- close-up: the mouth of the bin seen from above, the tilted plate, the couscous sliding in. o: z; open 0..1; slide 0..1; heap 0..1 (food already in); dim
function binCloseS10(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(BG10.floor(), 0, 0); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1250, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  const X = 540, Y = 1330, RX = 330, RY = 120, open = clamp(o.open === undefined ? 1 : o.open);
  // the body of the bin (stainless steel), going out of the frame at the bottom
  const g = c.createLinearGradient(X - RX, 0, X + RX, 0); g.addColorStop(0, '#6a7078'); g.addColorStop(0.28, '#dde2e6'); g.addColorStop(0.5, '#a8aeb6'); g.addColorStop(1, '#4e545c'); c.fillStyle = g;
  c.beginPath(); c.moveTo(X - RX, Y); c.lineTo(X - RX + 30, 2100); c.lineTo(X + RX - 30, 2100); c.lineTo(X + RX, Y); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 8; c.beginPath(); c.moveTo(X - RX * 0.45, Y + 40); c.lineTo(X - RX * 0.4, 2100); c.stroke();
  // the lid: standing up behind the mouth when open, its underside facing us
  const a = open * 1.45, lh = 2 * RX * Math.sin(a) * 0.9; c.fillStyle = '#8a9098'; c.beginPath(); c.ellipse(X, Y - RY * 0.6 - lh / 2, RX + 8, Math.max(RY, lh / 2 + RY * 0.4), 0, 0, 6.283); c.fill();
  c.fillStyle = '#5a6068'; c.beginPath(); c.ellipse(X, Y - RY * 0.6 - lh / 2, RX - 20, Math.max(RY * 0.8, lh / 2 + RY * 0.2), 0, 0, 6.283); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.18)'; c.beginPath(); c.ellipse(X - RX * 0.3, Y - RY * 0.6 - lh * 0.75, RX * 0.3, 18, -0.2, 0, 6.283); c.fill();
  // the mouth: the black bag folded over the rim, what is already inside
  c.fillStyle = '#d8dde2'; c.beginPath(); c.ellipse(X, Y, RX, RY, 0, 0, 6.283); c.fill(); c.fillStyle = '#16161a'; c.beginPath(); c.ellipse(X, Y, RX - 18, RY - 10, 0, 0, 6.283); c.fill();
  c.fillStyle = '#26262c'; c.beginPath(); c.moveTo(X - RX + 18, Y); for (let i = 0; i <= 10; i++) { const xx = X - RX + 18 + i * (2 * RX - 36) / 10; c.lineTo(xx, Y + RY - 6 + (i % 2) * 14); } c.lineTo(X + RX - 18, Y); c.closePath(); c.fill(); // the bag folded over the front rim
  c.fillStyle = '#3a3a42'; c.beginPath(); c.ellipse(X + 60, Y + 10, 150, 46, 0.1, 0, 6.283); c.fill(); c.fillStyle = '#e8e0cc'; c.beginPath(); c.roundRect(X - 200, Y - 20, 90, 50, 6); c.fill(); c.fillStyle = '#e8b030'; c.beginPath(); c.ellipse(X + 140, Y - 10, 40, 14, 0.5, 0, 6.283); c.fill(); // old rubbish: a bag, a paper, a peel
  const heap = clamp(o.heap || 0) + 0.9 * ease(seg(o.slide || 0, 0.3, 1)); if (heap > 0) { const k = Math.min(1, heap); c.fillStyle = '#d8b060'; c.beginPath(); c.ellipse(X - 20, Y + 4, 170 * k, 52 * k, 0, 0, 6.283); c.fill();
    [['#d86a2a', -60, -6, 26], ['#6a9a3a', 20, 10, 20], ['#b8402a', 70, -8, 22], ['#e87a32', -10, 18, 18], ['#e8d090', 40, -20, 16]].forEach(([col, dx, dy, r]) => { c.fillStyle = col; c.beginPath(); c.ellipse(X + dx * k, Y + dy * k, r * k, r * 0.55 * k, 0.3, 0, 6.283); c.fill(); }); }
  c.fillStyle = '#e8ecef'; c.beginPath(); c.ellipse(X, Y - RY + 6, RX - 30, 10, 0, Math.PI * 1.05, Math.PI * 1.95); c.fill();
  // the plate held tilted above, its couscous sliding off; the child's hand under the rim
  const sl = clamp(o.slide || 0), tilt = 0.25 + 0.55 * ease(seg(sl, 0, 0.3)), px = 420, py = 760;
  if (o.plate !== false) { c.save(); c.translate(px, py); c.rotate(tilt);
    c.fillStyle = 'rgba(20,10,6,0.25)'; c.beginPath(); c.ellipse(10, 20, 300, 80, 0, 0, 6.283); c.fill();
    c.fillStyle = '#e8e2d8'; c.beginPath(); c.ellipse(0, 0, 300, 74, 0, 0, 6.283); c.fill(); c.fillStyle = '#fbf8f2'; c.beginPath(); c.ellipse(0, -4, 230, 52, 0, 0, 6.283); c.fill();
    const left = 1 - ease(seg(sl, 0.15, 0.85)), off = 160 * ease(seg(sl, 0.1, 0.9)); if (left > 0.02) { const k = Math.sqrt(left), gg = c.createLinearGradient(0, -150 * k, 0, 0); gg.addColorStop(0, '#f0cf7a'); gg.addColorStop(1, '#c89a48'); c.fillStyle = gg;
      c.beginPath(); c.moveTo(off - 190 * k, -6); c.quadraticCurveTo(off - 140 * k, -160 * k, off, -168 * k); c.quadraticCurveTo(off + 140 * k, -160 * k, off + 190 * k, -6); c.closePath(); c.fill();
      [['#d86a2a', -60, -100, 46, 24], ['#e87a32', 50, -120, 40, 20], ['#6a9a3a', 0, -150, 34, 20], ['#b8402a', 90, -60, 34, 20], ['#e8d090', -100, -46, 30, 20]].forEach(([col, a2, b2, w2, h2]) => { c.fillStyle = col; c.beginPath(); c.ellipse(off + a2 * k, b2 * k, w2 * k, h2 * k, 0.3, 0, 6.283); c.fill(); }); }
    c.restore();
    kidHandS10(c, px - 250, py + 150, 1.5, 0.9, 1); }
  // the falling food
  if (sl > 0.12 && sl < 0.95) fallS10(c, px + 250, py + 230, Y + 10, 3.2, T, Math.sin(Math.PI * seg(sl, 0.12, 0.95)), 5);
  c.setTransform(1, 0, 0, 1, 0, 0); if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.3 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,6,4,0)'); v.addColorStop(1, 'rgba(10,6,4,0.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- close-up: Mamie's memory (sepia): the low table of the village, one round bread cut in seven. o: cut 0..1 (the 7 cuts), share 0..1 (each piece goes to its place), empty 0..1 (the bare cloth)
function memoryS10(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#2a1e14'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, 540, o.cy || 1200);
  // the beaten-earth floor, a woven mat, the low round table
  c.fillStyle = '#6a4a2e'; c.fillRect(-500, 300, 2100, 1800); const R = rng(SEEDS10 + 50); c.fillStyle = 'rgba(40,24,12,0.25)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.ellipse(-400 + R() * 1900, 300 + R() * 1700, 20 + R() * 50, 6 + R() * 10, 0, 0, 6.283); c.fill(); }
  c.fillStyle = '#8a6a3a'; c.beginPath(); c.ellipse(540, 1260, 640, 420, 0, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(60,40,16,0.35)'; c.lineWidth = 4; for (let r = 600; r > 100; r -= 50) { c.beginPath(); c.ellipse(540, 1260, r, r * 0.66, 0, 0, 6.283); c.stroke(); }
  c.fillStyle = 'rgba(10,6,4,0.4)'; c.beginPath(); c.ellipse(560, 1300, 440, 270, 0, 0, 6.283); c.fill();
  c.fillStyle = '#5a3a1e'; c.beginPath(); c.ellipse(540, 1290, 430, 262, 0, 0, 6.283); c.fill(); c.fillStyle = '#7a5228'; c.beginPath(); c.ellipse(540, 1260, 430, 262, 0, 0, 6.283); c.fill();
  c.strokeStyle = 'rgba(50,30,12,0.35)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(160, 1140 + i * 50); c.bezierCurveTo(400, 1120 + i * 52, 700, 1160 + i * 48, 920, 1140 + i * 50); c.stroke(); }
  // seven places round the table: seven small cups of water
  const places = [...Array(7)].map((_, i) => { const a = -Math.PI / 2 + (i + 0.5) * 6.283 / 7; return [540 + Math.cos(a) * 340, 1260 + Math.sin(a) * 200]; });
  places.forEach(([px, py]) => { c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(px + 4, py + 6, 26, 10, 0, 0, 6.283); c.fill(); c.fillStyle = '#a8703a'; c.beginPath(); c.ellipse(px, py, 24, 10, 0, 0, 6.283); c.fill(); c.fillStyle = '#5a3a1e'; c.beginPath(); c.ellipse(px, py - 2, 18, 6, 0, 0, 6.283); c.fill(); });
  // the bread: a round flat loaf; its seven pieces; or the bare cloth
  const emp = clamp(o.empty || 0), cut = clamp(o.cut || 0), sh = clamp(o.share || 0);
  if (emp < 1) { c.save(); c.globalAlpha = 1 - emp;
    for (let i = 0; i < 7; i++) { const a0 = -Math.PI / 2 + i * 6.283 / 7, a1 = a0 + 6.283 / 7, am = (a0 + a1) / 2, ki = ease(seg(sh, i / 8, i / 8 + 0.3)), sp = 14 * ease(seg(cut, 0.8, 1));
      const [tx, ty] = places[i], sc = 1 - 0.5 * ki, ox = Math.cos(am) * sp + (tx - 540 - Math.cos(am) * 100 * sc) * 0.8 * ki, oy = Math.sin(am) * sp * 0.62 + (ty - 1250 - Math.sin(am) * 64 * sc) * 0.8 * ki;
      c.save(); c.translate(540 + ox, 1250 + oy); c.scale(sc, sc); c.beginPath(); c.moveTo(0, 0); c.ellipse(0, 0, 230, 150, 0, a0, a1); c.closePath(); c.clip();
      const g = c.createRadialGradient(-40, -40, 20, 0, 0, 240); g.addColorStop(0, '#e8b860'); g.addColorStop(0.7, '#c88a3a'); g.addColorStop(1, '#8a5420'); c.fillStyle = g; c.fillRect(-240, -160, 480, 320);
      c.fillStyle = 'rgba(110,60,20,0.45)'; for (let j = 0; j < 40; j++) { const R2 = rng(SEEDS10 + 60 + j), aa = R2() * 6.283, rr = Math.sqrt(R2()) * 0.85; c.beginPath(); c.arc(Math.cos(aa) * 220 * rr, Math.sin(aa) * 140 * rr, 4 + R2() * 4, 0, 6.283); c.fill(); }
      c.strokeStyle = 'rgba(255,230,170,0.35)'; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 0, 160, 100, 0, 0, 6.283); c.stroke(); c.restore(); }
    // the knife lines, drawn one by one
    c.strokeStyle = '#4a2a10'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 7; i++) { const k = clamp(cut * 7 - i); if (k <= 0 || sh > 0.02) continue; const a = -Math.PI / 2 + i * 6.283 / 7; c.beginPath(); c.moveTo(540, 1250); c.lineTo(540 + Math.cos(a) * 230 * k, 1250 + Math.sin(a) * 150 * k); c.stroke(); }
    c.restore(); }
  if (emp > 0) { c.save(); c.globalAlpha = emp; c.fillStyle = '#d8c8a8'; c.beginPath(); c.ellipse(540, 1250, 250, 160, 0.05, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(120,90,50,0.4)'; c.lineWidth = 4; c.beginPath(); c.ellipse(540, 1250, 230, 146, 0.05, 0, 6.283); c.stroke(); // the empty cloth
    c.fillStyle = '#a8763e'; [[500, 1230], [580, 1270], [610, 1220]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 4, 0, 6.283); c.fill(); }); c.restore(); }
  oilLamp(c, 880, 1060, 1.6, 1 - 0.5 * emp, T);
  // sepia: everything becomes an old photograph; dark edges
  c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = '#a0784a'; c.fillRect(0, 0, W, H); c.restore();
  c.fillStyle = `rgba(30,20,10,${0.15 + 0.25 * emp})`; c.fillRect(0, 0, W, H);
  const v = c.createRadialGradient(W / 2, H * 0.6, H * 0.22, W / 2, H * 0.6, H * 0.75); v.addColorStop(0, 'rgba(20,12,4,0)'); v.addColorStop(1, 'rgba(20,12,4,0.8)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- close-up: the frying pan seen from above on the stove. o: z; cook 0..1 (the slices turn golden); dry (the bread before: pale slices); glow
function panCloseS10(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(BG10.stove(), 0, 0); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1250);
  const bs = c.createLinearGradient(0, -700, 0, 1000); bs.addColorStop(0, '#16141a'); bs.addColorStop(1, '#2e2a2c'); c.fillStyle = bs; c.fillRect(-500, -700, 2100, 1700); // the dark splash-back behind the stove
  c.strokeStyle = 'rgba(255,255,255,0.05)'; c.lineWidth = 3; for (let x = -500; x < 1600; x += 120) { c.beginPath(); c.moveTo(x, -700); c.lineTo(x, 1000); c.stroke(); } for (let y = -700; y < 1000; y += 120) { c.beginPath(); c.moveTo(-500, y); c.lineTo(1600, y); c.stroke(); }
  c.fillStyle = '#1c1c20'; c.fillRect(-500, 1000, 2100, 1200); c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(-500, 1000, 2100, 8); // the cooktop
  c.fillStyle = 'rgba(255,90,30,0.25)'; c.beginPath(); c.ellipse(540, 1420, 420, 200, 0, 0, 6.283); c.fill(); // heat under the pan
  const X = 540, Y = 1400, RX = 380, RY = 250;
  c.strokeStyle = '#2a1c14'; c.lineWidth = 46; c.lineCap = 'round'; c.beginPath(); c.moveTo(X + RX * 0.8, Y + RY * 0.5); c.lineTo(X + RX * 1.5, Y + RY * 1.2); c.stroke(); // handle
  c.fillStyle = '#0e0e12'; c.beginPath(); c.ellipse(X, Y + 18, RX + 8, RY + 10, 0, 0, 6.283); c.fill(); c.fillStyle = '#3a3c44'; c.beginPath(); c.ellipse(X, Y, RX, RY, 0, 0, 6.283); c.fill();
  const pg = c.createRadialGradient(X - 60, Y - 40, 20, X, Y, RX); pg.addColorStop(0, '#34363e'); pg.addColorStop(1, '#1a1b20'); c.fillStyle = pg; c.beginPath(); c.ellipse(X, Y + 8, RX - 24, RY - 18, 0, 0, 6.283); c.fill();
  // butter foaming round the slices
  const ck = clamp(o.cook || 0); c.fillStyle = `rgba(255,220,140,${0.25 + 0.2 * ck})`; for (let i = 0; i < 40; i++) { const R = rng(SEEDS10 + 70 + i), a = R() * 6.283, r = 0.3 + R() * 0.55, ph = ((T + 100) * (1 + R()) + R()) % 1; c.globalAlpha = Math.sin(ph * Math.PI); c.beginPath(); c.arc(X + Math.cos(a) * RX * r, Y + 8 + Math.sin(a) * RY * r, 4 + 6 * ph, 0, 6.283); c.fill(); } c.globalAlpha = 1;
  [[-150, -40, 0.2], [130, -60, -0.3], [-10, 110, 0.1]].forEach(([dx, dy, r], i) => ppSliceS10(c, X + dx, Y + dy, 1.35, r, ck, T, i + 1));
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, X, Y, 420, '#ffc070', 0.3 * o.glow); c.restore(); sparkle(c, T, X, Y - 60, 7, 260, SEEDS10 + 80, 0.6 * o.glow); }
  // steam
  for (let i = 0; i < 4; i++) { const ph = ((T + 100) * 0.35 + i / 4) % 1, sx = X - 180 + i * 120; c.strokeStyle = `rgba(255,250,240,${(0.12 + 0.18 * ck) * Math.sin(ph * Math.PI)})`; c.lineWidth = 22; c.lineCap = 'round';
    c.beginPath(); c.moveTo(sx, Y - 40 - ph * 200); c.bezierCurveTo(sx + 40, Y - 160 - ph * 260, sx - 40, Y - 300 - ph * 300, sx + 20 * Math.sin(T + i), Y - 440 - ph * 340); c.stroke(); }
  c.setTransform(1, 0, 0, 1, 0, 0); const v = c.createRadialGradient(W / 2, H * 0.6, H * 0.3, W / 2, H * 0.6, H * 0.8); v.addColorStop(0, 'rgba(10,6,4,0)'); v.addColorStop(1, 'rgba(10,6,4,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- close-up: Nassim's plate seen from above on the tablecloth. o: z; food 0..1 (couscous left) | pp (slices of pain perdu left, 0..3, eaten in order); crumbs; pick 0..1 (two fingers take the last crumb up); sugar dust
function clothTopS10(c) { c.fillStyle = '#efe4cc'; c.fillRect(-500, 0, 2100, 2400); c.strokeStyle = 'rgba(184,68,58,0.22)'; c.lineWidth = 26; for (let x = -460; x < 1600; x += 160) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 2400); c.stroke(); } for (let y = 40; y < 2400; y += 160) { c.beginPath(); c.moveTo(-500, y); c.lineTo(1600, y); c.stroke(); } }
function plateCloseS10(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#efe4cc'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1250); clothTopS10(c);
  const X = 540, Y = 1300; c.fillStyle = 'rgba(20,10,6,0.25)'; c.beginPath(); c.ellipse(X + 14, Y + 22, 400, 330, 0, 0, 6.283); c.fill();
  c.fillStyle = '#e4ddd0'; c.beginPath(); c.ellipse(X, Y, 400, 330, 0, 0, 6.283); c.fill(); c.fillStyle = '#fbf8f2'; c.beginPath(); c.ellipse(X, Y, 300, 246, 0, 0, 6.283); c.fill();
  c.strokeStyle = 'rgba(120,100,70,0.2)'; c.lineWidth = 4; c.beginPath(); c.ellipse(X, Y, 300, 246, 0, 0, 6.283); c.stroke(); c.strokeStyle = '#c8a050'; c.lineWidth = 3; c.beginPath(); c.ellipse(X, Y, 372, 306, 0, 0, 6.283); c.stroke();
  // a fork beside the plate, a glass of water
  c.fillStyle = '#c8ccd2'; c.beginPath(); c.roundRect(X - 520, Y - 220, 22, 420, 10); c.fill(); [0, 1, 2, 3].forEach(i => c.fillRect(X - 528 + i * 11, Y - 300, 6, 90)); c.fillRect(X - 530, Y - 222, 42, 16);
  c.fillStyle = 'rgba(190,220,240,0.5)'; c.beginPath(); c.arc(X + 460, Y - 330, 90, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 6; c.stroke();
  if (o.pp !== undefined) { const n = o.pp; [[-110, -40, 0.25], [110, -60, -0.3], [0, 110, 0.1]].forEach(([dx, dy, r], i) => { const left = clamp(n - i); if (left > 0) { c.save(); c.globalAlpha = Math.min(1, left * 2); ppSliceS10(c, X + dx, Y + dy, 1.25 * (0.6 + 0.4 * left), r, 1, T, i + 1); c.restore(); } });
    if (o.sugar) { c.fillStyle = 'rgba(255,255,250,0.85)'; const R = rng(SEEDS10 + 90); for (let i = 0; i < 40; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * 0.9; c.fillRect(X + Math.cos(a) * 280 * r, Y + Math.sin(a) * 230 * r, 3, 3); } } }
  if (o.food !== undefined && o.food > 0.02) { const k = Math.sqrt(o.food); c.fillStyle = '#d8b060'; c.beginPath(); c.ellipse(X, Y, 230 * k, 190 * k, 0, 0, 6.283); c.fill(); c.fillStyle = '#f0cf7a'; c.beginPath(); c.ellipse(X - 20 * k, Y - 20 * k, 160 * k, 130 * k, 0, 0, 6.283); c.fill();
    [['#d86a2a', -80, -40, 36], ['#e87a32', 60, -70, 30], ['#6a9a3a', 10, 40, 28], ['#b8402a', 100, 50, 26], ['#e8d090', -60, 70, 24], ['#d86a2a', 30, -10, 22]].forEach(([col, dx, dy, r]) => { c.fillStyle = col; c.beginPath(); c.ellipse(X + dx * k, Y + dy * k, r * k, r * 0.7 * k, 0.4, 0, 6.283); c.fill(); }); }
  // crumbs; the last one taken by two fingers
  const pk = clamp(o.pick || 0); if (o.crumbs) { c.fillStyle = '#c8903a'; [[X - 120, Y + 60], [X + 140, Y - 30], [X + 30, Y + 150]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 7, 0, 6.283); c.fill(); }); }
  if (o.lastCrumb) { const up = ease(seg(pk, 0.45, 1)), cx = X + 40 + 120 * up, cy = Y - 20 - (o.liftH || 520) * up; c.fillStyle = '#c8903a'; c.beginPath(); c.arc(cx, cy, 10, 0, 6.283); c.fill();
    if (pk > 0) { const hk = ease(seg(pk, 0, 0.45)); kidHandS10(c, lerp(1100, cx + 60, hk) + 0 * up, lerp(2200, cy + 130, hk), 1.4, -0.35, seg(pk, 0.38, 0.48)); } }
  c.setTransform(1, 0, 0, 1, 0, 0); if (o.dim) { c.fillStyle = `rgba(20,24,50,${0.3 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.6, H * 0.3, W / 2, H * 0.6, H * 0.8); v.addColorStop(0, 'rgba(10,6,4,0)'); v.addColorStop(1, 'rgba(10,6,4,0.45)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- the hero frame (first and last image): in the kitchen, Nassim tips his full plate into the open bin; Mamie, at the stove, turns round
const HERO10 = { z: 1.2, cx: 1400, cy: 1240, sun: 1.7 };
const NB10 = { x: 1150, y: 1506 }; // where Nassim stands at the bin
const MS10 = { x: 1770, y: 1532 }; // where Mamie stands at the stove
function binPlateS10(c, T, b, tilt, food, k) { const [hx, hy] = kidHand4(b), s = b.h / 300 * 0.82; // the stream of food from the tilted plate into the bin
  fallS10(c, hx + 64 * s, hy + 6 * s, BIN10.y - 172, s * 0.9, T, k, 2); }
function heroItemsS10(c, T, o = {}) { return push => {
  const n = NXS({ x: NB10.x, y: NB10.y, dir: 1, reach: 0.62, plate: { tilt: 0.75, food: 0.45 } }, o.n || {});
  push(NB10.y, () => { const b = nassimS10(c, T, n); if (o.stream !== false) binPlateS10(c, T, b, 0.75, 0.45, o.stream === undefined ? 1 : o.stream); });
  if (o.m !== false) push(MS10.y, () => mamieS10(c, T, NXS({ x: MS10.x, y: MS10.y, dir: -1, reach: 0.3, lean: 0.03 }, o.m || {}))); }; }
function heroS10(c, T, o = {}) { homeS10(c, T, NXS(HERO10, { bin: { open: 1, full: 0.6 }, table: { n: false, m: false }, items: heroItemsS10(c, T, o.g || {}) }, o)); }
function hookTextsS10(c, a) { if (a <= 0) return; quoteS4(c, 'IL A VIDÉ SON ASSIETTE PLEINE', 'DANS LA POUBELLE…', a, 260, 60, 84, 1); seriesTagS10(c, a); }
