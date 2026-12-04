
// =====================================================================================================================
// ---------- série « Mises en situation », épisode 8 : la médisance — « Elle copie tout sur moi » (Al-Hujurat 12 ; Sahih Muslim 2589)
// Four schoolgirls, all faceless, all in hijab: Sara (12, coral coat, navy hijab — never white), Maya her best friend (mustard coat, plum hijab),
// Kenza (blue coat, charcoal hijab) and Yasmine (green coat, pink hijab). No prophet is shown; the Prophet ﷺ is only named.
// Invented story (said on screen), lesson from the Qur'an.
// Sets: Sara's bedroom at night (roomS8: the room of S01 redone for a girl: mauve walls, fairy lights, the photo of the two friends),
// the group chat « Les filles » on her phone (chatS8), the school yard of S03 the next morning (yardS3), the platane she hides behind.
// Promise / recurring motif: the small red braided bracelet with a gold heart, on Sara's wrist… and the same one on Maya's.
const SEEDS8 = 5800;
const SARA8 = { robe: '#c4553c', wrap: '#22304a', inner: '#2e3440', trim: '#f2c14e', band: '#f2c14e', skin: '#b07a58', child: true, covered: true, agal: false };
const MAYA8 = { robe: '#d29a26', wrap: '#6a2a4a', inner: '#3a3448', trim: '#f4efe6', band: '#f4efe6', skin: '#a8714f', child: true, covered: true, agal: false };
const KENZA8 = { robe: '#4a64a4', wrap: '#2a2a32', inner: '#2a2e3a', trim: '#e8c86a', band: '#e8c86a', skin: '#c08a64', child: true, covered: true, agal: false };
const YASMINE8 = { robe: '#3a8a6a', wrap: '#c0708e', inner: '#34405a', trim: '#f4efe6', band: '#f4efe6', skin: '#9a6444', child: true, covered: true, agal: false };
const SH_SA8 = { col: '#2e3440', sole: '#ece6da', accent: '#c4553c', lace: '#f4efe6', tab: '#c4553c' };
const SH_MA8 = { col: '#f2ece2', sole: '#e0d8cc', accent: '#6a2a4a', lace: '#ffffff', tab: '#6a2a4a' };
const SH_KE8 = { col: '#1e2230', sole: '#e8e4dc', accent: '#e8c86a', lace: '#e8e4dc', tab: '#e8c86a' };
const SH_YA8 = { col: '#c0708e', sole: '#ffffff', accent: '#ffffff', lace: '#ffffff', tab: '#ffffff' };
const BRAID8 = '#d42a36';

function seriesTagS8(c, a) { textGlow(c, 'MISES EN SITUATION  ·  ÉPISODE 8', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }

// ---------- the red braided bracelet (a band seen in perspective: rx across the wrist, ry its thickness), a small gold heart; glowK = it lights up
function braidS8(c, x, y, rx, ry, ang = 0, glowK = 0, heart = 1) { c.save(); c.translate(x, y); c.rotate(ang);
  if (glowK > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, 0, rx * 2.6, '#ff5a5a', 0.4 * glowK); c.restore(); }
  const lw = ry * 1.1; c.lineCap = 'round';
  c.strokeStyle = mix(BRAID8, '#000000', 0.45); c.lineWidth = lw * 0.8; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); // the back of the band
  c.strokeStyle = BRAID8; c.lineWidth = lw; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, -0.05, Math.PI + 0.05); c.stroke(); // the front
  c.strokeStyle = mix(BRAID8, '#000000', 0.4); c.lineWidth = Math.max(1, lw * 0.16); const n = 11; // the braid
  for (let i = 1; i < n; i++) { const a = Math.PI * i / n, ex = Math.cos(a) * rx, ey = Math.sin(a) * ry; c.beginPath(); c.moveTo(ex - lw * 0.3, ey - lw * 0.4); c.lineTo(ex + lw * 0.3, ey + lw * 0.4); c.stroke(); }
  c.strokeStyle = 'rgba(255,210,210,0.45)'; c.lineWidth = Math.max(1, lw * 0.2); c.beginPath(); c.ellipse(0, -lw * 0.25, rx * 0.96, ry, 0, Math.PI * 0.25, Math.PI * 0.55); c.stroke();
  if (heart) { const hr = Math.max(ry * 0.9, rx * 0.16); heartS4(c, rx * 0.08, ry + lw * 0.4 + hr * 0.7, hr, '#e8b84a'); c.fillStyle = 'rgba(255,255,230,0.7)'; c.beginPath(); c.arc(rx * 0.08 - hr * 0.35, ry + lw * 0.4 + hr * 0.45, hr * 0.22, 0, 6.283); c.fill(); }
  c.restore(); }

// the near wrist of a standing child figure (same maths as handOf, scaled 0.82 for children): the bracelet sits a little up the forearm
function wristS8(b) { const s = b.h / 300 * 0.82, d = b.dir || 1; let hp;
  if (b.armUp > 0) hp = [lerp(48, 82, b.armUp), lerp(-112, -300, b.armUp)]; else if (b.reach > 0) hp = [lerp(48, 100, b.reach), lerp(-112, -180, b.reach)]; else hp = [48, -114];
  const sh = [30, -212], k = 0.2, wx = hp[0] + (sh[0] - hp[0]) * k, wy = hp[1] + 4 + (sh[1] - hp[1]) * k, ang = Math.atan2(sh[1] - hp[1], (sh[0] - hp[0]) * d);
  return [b.x + d * wx * s, b.y + wy * s, s, ang]; }

// ---------- the girls. o: x y h k dir pose walk reach armUp dua lean laugh talk (0..1: head and hand move as she speaks) bag bracelet (0..1 glow) phone (0..1) alpha
function girlS8(c, T, base, sh, o = {}) { const y = o.y, h = o.h || hS1(y) * (o.k || 0.97), d = o.dir || 1, s = h / 300 * 0.82, pose = o.pose || 'stand';
  const tk = o.talk ? o.talk * Math.max(0, Math.sin((T + (o.ph || 0)) * 9)) : 0;
  const b = NXS({ x: o.x, y, h, dir: d, t: T + (o.ph || 0), light: o.light || 1, wind: 0, ink: 0.8, hood: true, pose, walk: o.walk, reach: Math.min(1, (o.reach || 0) + tk * 0.12), armUp: o.armUp || 0, dua: o.dua, alpha: o.alpha === undefined ? 1 : o.alpha });
  const lg = (o.lean || 0) - (o.laugh || 0) * (pose === 'sit' ? 0.4 : 1) * (0.04 + 0.05 * Math.abs(Math.sin((T + (o.ph || 0)) * 7.5))) + tk * 0.025;
  const draw = () => {
    if (o.bag && pose === 'stand') { c.save(); c.translate(o.x - d * 30 * s, y - 150 * s); c.scale(d, 1); c.fillStyle = mix(o.bag, '#000000', 0.25); c.beginPath(); c.roundRect(-34 * s, -62 * s, 50 * s, 92 * s, 14 * s); c.fill();
      c.fillStyle = o.bag; c.beginPath(); c.roundRect(-40 * s, -58 * s, 46 * s, 86 * s, 14 * s); c.fill(); c.fillStyle = mix(o.bag, '#ffffff', 0.25); c.fillRect(-36 * s, -10 * s, 36 * s, 4 * s); c.restore(); }
    fig(c, base, b); shoesS3(c, b, sh);
    if (o.bracelet !== undefined && pose === 'stand' && (o.reach || o.armUp)) { const [wx, wy, ss, ang] = wristS8(b); braidS8(c, wx, wy, 10 * ss, 3.2 * ss, ang + Math.PI / 2, o.bracelet, 1); }
    if (o.phone && pose === 'sit') { const hx = b.x + d * 44 * s, hy = b.y - 62 * s; phoneS4(c, hx + d * 4 * s, hy - 22 * s, s * 0.62, -d * 0.35, o.phone); }
    if (o.phone && pose === 'stand') { const [hx, hy] = kidHand4(b); phoneS4(c, hx + d * 2 * s, hy - 16 * s, s * 0.5, -d * 0.25, o.phone); } };
  if (lg) lean(c, o.x, y, lg * d, draw); else draw(); return b; }
const saraS8 = (c, T, o) => girlS8(c, T, SARA8, SH_SA8, NXS({ ph: 1 }, o));
const mayaS8 = (c, T, o) => girlS8(c, T, MAYA8, SH_MA8, NXS({ ph: 2 }, o));
const kenzaS8 = (c, T, o) => girlS8(c, T, KENZA8, SH_KE8, NXS({ ph: 3, k: 0.99 }, o));
const yasmineS8 = (c, T, o) => girlS8(c, T, YASMINE8, SH_YA8, NXS({ ph: 4, k: 0.95 }, o));
const headS8 = b => [b.x, b.y - ((b.pose || 'stand') === 'sit' ? 192 : 268) * b.h / 300 * 0.82];

// ---------- Sara's bedroom at night (the room of S01, redone for a girl). o: z cx cy; items(push); post; dim; tint; lights (fairy lights 0..1); photo (glow on the photo of the two friends)
const BED8 = { x0: -160, x1: 380, seat: 1392 }, PHOTO8 = { x0: 96, x1: 296, y0: 790, y1: 1000 };
function photoS8(c, x0, y0, x1, y1, k = 0) { const w = x1 - x0, h = y1 - y0; // the framed photo: Sara and Maya side by side (faceless), a sunny day
  c.fillStyle = 'rgba(10,6,4,0.35)'; c.fillRect(x0 + 8, y0 + 10, w, h); c.fillStyle = '#f4efe6'; c.fillRect(x0, y0, w, h); c.strokeStyle = '#c8a868'; c.lineWidth = 6; c.strokeRect(x0 + 3, y0 + 3, w - 6, h - 6);
  const ix0 = x0 + 16, iy0 = y0 + 16, iw = w - 32, ih = h - 46; c.save(); c.beginPath(); c.rect(ix0, iy0, iw, ih); c.clip();
  const g = c.createLinearGradient(0, iy0, 0, iy0 + ih); g.addColorStop(0, '#8ac0e8'); g.addColorStop(1, '#dcecf4'); c.fillStyle = g; c.fillRect(ix0, iy0, iw, ih);
  c.fillStyle = '#7ab86a'; c.fillRect(ix0, iy0 + ih * 0.78, iw, ih * 0.3);
  [[SARA8, 0.33], [MAYA8, 0.67]].forEach(([p, f]) => { const cx = ix0 + iw * f, by = iy0 + ih;
    c.fillStyle = p.robe; c.beginPath(); c.moveTo(cx - 34, by); c.quadraticCurveTo(cx - 34, by - 60, cx, by - 66); c.quadraticCurveTo(cx + 34, by - 60, cx + 34, by); c.closePath(); c.fill();
    c.fillStyle = p.wrap; c.beginPath(); c.ellipse(cx, by - 86, 24, 30, 0, 0, 6.283); c.fill(); c.beginPath(); c.moveTo(cx - 24, by - 82); c.quadraticCurveTo(cx, by - 40, cx + 24, by - 82); c.fill();
    c.fillStyle = 'rgba(20,12,8,0.75)'; c.beginPath(); c.ellipse(cx + (f < 0.5 ? 3 : -3), by - 84, 14, 18, 0, 0, 6.283); c.fill(); }); // the face in the shade of the hijab: nothing to read
  c.strokeStyle = BRAID8; c.lineWidth = 5; c.beginPath(); c.moveTo(ix0 + iw * 0.44, iy0 + ih - 30); c.lineTo(ix0 + iw * 0.56, iy0 + ih - 30); c.stroke(); // the two arms joined, two red bracelets
  c.restore();
  c.fillStyle = '#7a5a4a'; c.font = 'italic 600 20px Lora'; c.textAlign = 'center'; c.fillText('Sara & Maya', x0 + w / 2, y1 - 12);
  if (k > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x0 + w / 2, y0 + h / 2, w * 1.1, '#ffd890', 0.35 * k); c.restore(); } }
function fairyS8(c, T, x0, x1, y, sag, k = 1) { T += 100; c.strokeStyle = 'rgba(40,30,30,0.7)'; c.lineWidth = 2; c.beginPath();
  for (let i = 0; i <= 40; i++) { const f = i / 40, x = lerp(x0, x1, f), yy = y + Math.sin(f * Math.PI) * sag; i ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke();
  const cols = ['#ffd27a', '#ffb0c8', '#fff0c0', '#ffc070'];
  for (let i = 1; i < 14; i++) { const f = i / 14, x = lerp(x0, x1, f), yy = y + Math.sin(f * Math.PI) * sag + 10, tw = 0.75 + 0.25 * Math.sin(T * 2.1 + i * 1.7);
    c.fillStyle = cols[i % 4]; c.beginPath(); c.ellipse(x, yy, 6, 9, 0, 0, 6.283); c.fill();
    c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, yy, 46, cols[i % 4], 0.35 * k * tw); c.restore(); } }
function roomS8(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1250, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  const top = 600; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#16121e'; c.fillRect(0, 0, W, H); c.restore();
  c.fillStyle = '#a89cb0'; c.fillRect(-1400, -800, 4200, top - 24 + 800);
  wallS1(c, -1400, 2400, top, '#7a6888', SEEDS8 + 1);
  doorS1(c, BDOOR, 230, 860, o.door || 0, '#d8b888', o.doorLight || 0);
  fairyS8(c, T, -180, 440, 700, 46, o.lights === undefined ? 1 : o.lights);
  photoS8(c, PHOTO8.x0, PHOTO8.y0, PHOTO8.x1, PHOTO8.y1, o.photo || 0);
  c.fillStyle = '#5a3a24'; c.fillRect(-150, 1100, 200, 12); ['#d0607a', '#3a7a6a', '#e0b060', '#8a5ac0'].forEach((col, i) => { c.fillStyle = col; c.fillRect(-140 + i * 36, 1030 - (i % 2) * 12, 28, 70 + (i % 2) * 12); }); // little shelf
  // window over the desk (night, the town)
  const wx0 = 820, wx1 = 1100, wy0 = 760, wy1 = 1080; c.fillStyle = '#e8e0d2'; c.fillRect(wx0 - 12, wy0 - 12, wx1 - wx0 + 24, wy1 - wy0 + 24);
  c.save(); c.beginPath(); c.rect(wx0, wy0, wx1 - wx0, wy1 - wy0); c.clip(); const sg = c.createLinearGradient(0, wy0, 0, wy1); sg.addColorStop(0, '#0a1230'); sg.addColorStop(1, '#2e2c50'); c.fillStyle = sg; c.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  stars(c, T, 26, SEEDS8 + 2, [wx0, wy0, wx1 - wx0, 140], 0.8); c.fillStyle = '#f4ecd0'; c.beginPath(); c.arc(1040, 815, 22, 0, 6.283); c.fill(); c.fillStyle = '#0e1634'; c.beginPath(); c.arc(1050, 808, 20, 0, 6.283); c.fill(); // a crescent
  skyline(c, wx0 - 40, wx1 + 40, wy1 + 10, 0.7, '#121828', SEEDS8 + 3, 0.8, T); c.restore();
  c.fillStyle = '#e8e0d2'; c.fillRect((wx0 + wx1) / 2 - 3, wy0, 6, wy1 - wy0);
  c.fillStyle = '#c87a9a'; c.fillRect(wx0 - 60, wy0 - 30, 50, wy1 - wy0 + 90); c.fillRect(wx1 + 10, wy0 - 30, 50, wy1 - wy0 + 90); // curtains
  floorS1(c, '#7a6a6a');
  c.fillStyle = '#9a4a6a'; c.beginPath(); c.ellipse(560, 1650, 420, 80, 0, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(255,230,240,0.3)'; c.lineWidth = 5; c.beginPath(); c.ellipse(560, 1650, 360, 62, 0, 0, 6.283); c.stroke();
  const items = [];
  // the bed (headboard against the back wall, on the left), a lilac blanket, two pillows, a cushion
  items.push({ y: 1500, fn: () => { const { x0, x1 } = BED8; c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse((x0 + x1) / 2, 1500, 330, 22, 0, 0, 6.283); c.fill();
    c.fillStyle = '#e8e0d4'; c.beginPath(); c.roundRect(x0 - 20, 1060, 60, 440, 18); c.fill(); c.fillStyle = '#d8ccbc'; c.fillRect(x0 - 8, 1080, 10, 400);
    c.fillStyle = '#6a4a3e'; c.fillRect(x0, 1380, x1 - x0, 120);
    c.fillStyle = '#f0ece4'; c.beginPath(); c.roundRect(x0 + 30, 1290, 150, 74, 26); c.fill(); c.fillStyle = '#f2c8d8'; c.beginPath(); c.roundRect(x0 + 70, 1310, 130, 62, 24); c.fill(); // pillows
    const g = c.createLinearGradient(0, 1320, 0, 1430); g.addColorStop(0, '#b88ac8'); g.addColorStop(1, '#7a4a8a'); c.fillStyle = g; c.beginPath(); c.moveTo(x0 + 140, 1332); c.quadraticCurveTo(x0 + 300, 1312, x1 + 10, 1336); c.lineTo(x1 + 20, 1432); c.lineTo(x0 + 120, 1432); c.closePath(); c.fill(); // blanket
    c.fillStyle = 'rgba(255,240,255,0.25)'; for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(x0 + 190 + k * 70, 1380 + (k % 2) * 18, 7, 0, 6.283); c.fill(); }
    c.fillStyle = '#4a2e24'; [x0 + 10, x1 - 10].forEach(x => c.fillRect(x - 8, 1500 - 40, 16, 40)); } });
  // the desk with its lamp, the Qur'an on its stand, a pencil pot
  items.push({ y: 1520, fn: () => { const { x0, x1, top: dt } = DESK; c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse((x0 + x1) / 2, 1522, 260, 18, 0, 0, 6.283); c.fill();
    c.fillStyle = '#e8e0d4'; c.fillRect(x0 + 14, dt, 20, 1520 - dt); c.fillRect(x1 - 34, dt, 20, 1520 - dt); c.fillStyle = '#ddd2c2'; c.fillRect(x1 - 180, dt + 20, 150, 200); c.strokeStyle = 'rgba(0,0,0,0.2)'; c.lineWidth = 3; c.strokeRect(x1 - 170, dt + 40, 130, 70); c.strokeRect(x1 - 170, dt + 120, 130, 80);
    c.fillStyle = '#f0e8dc'; c.fillRect(x0, dt - 16, x1 - x0, 22); c.fillStyle = 'rgba(255,240,210,0.35)'; c.fillRect(x0, dt - 16, x1 - x0, 4);
    c.strokeStyle = '#d87a9a'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1 - 70, dt - 16); c.lineTo(x1 - 90, dt - 150); c.lineTo(x1 - 160, dt - 200); c.stroke();
    c.fillStyle = '#d87a9a'; c.beginPath(); c.moveTo(x1 - 210, dt - 210); c.lineTo(x1 - 130, dt - 230); c.lineTo(x1 - 140, dt - 170); c.closePath(); c.fill();
    c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x1 - 200, dt - 60, 320, '#ffd890', 0.35); c.restore();
    c.save(); c.translate(x0 + 70, dt - 16); c.scale(0.9, 0.9); rehal(c, 0, 0, 1); c.restore();
    c.fillStyle = '#5a8ac0'; c.fillRect(x0 + 150, dt - 70, 46, 54); ['#e05a5a', '#f2c14e', '#5ab86a'].forEach((col, i) => { c.fillStyle = col; c.fillRect(x0 + 156 + i * 13, dt - 104 + i * 6, 7, 40); });
    c.fillStyle = '#3a3a48'; c.fillRect(x0 + 120, 1360, 140, 18); c.fillRect(x0 + 126, 1378, 12, 150); c.fillRect(x0 + 244, 1378, 12, 150); c.fillRect(x0 + 120, 1200, 16, 170); } });
  if (o.items) o.items((y, fn) => items.push({ y, fn }));
  items.sort((a, b) => a.y - b.y).forEach(it => it.fn());
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(14,18,44,${0.32 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(6,6,14,0)'); v.addColorStop(1, 'rgba(6,6,14,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); } }
// Sara sitting cross-legged on her bed, the phone in her hands (its blue light on her)
const SARABED8 = { x: 170, y: 1394, h: 540 };
function saraBedS8(c, T, o = {}) { const b = saraS8(c, T, NXS(SARABED8, { pose: 'sit', dir: 1, phone: 1 }, o));
  const s = b.h / 300 * 0.82; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, b.x + 50 * s, b.y - 150 * s, 150 * s, '#8ac8ff', 0.22 * (o.phone === undefined ? 1 : o.phone)); c.restore(); return b; }

// ---------- blurred backgrounds, drawn once into a cache (blur filters are far too slow per frame)
const _bgS8 = {};
function blurBgS8(key, fn, px = 16) { if (_bgS8[key]) return _bgS8[key]; const a = document.createElement('canvas'); a.width = W; a.height = H; const ac = a.getContext('2d'); fn(ac);
  const b = document.createElement('canvas'); b.width = W; b.height = H; const bc = b.getContext('2d'); bc.filter = `blur(${px}px)`; bc.drawImage(a, 0, 0); bc.filter = 'none'; return (_bgS8[key] = b); }
const BG8 = {
  room: () => blurBgS8('room', cc => roomS8(cc, 2, { z: 1.7, cx: 760, cy: 1150 }), 22),
  yard: () => blurBgS8('yard', cc => yardS3(cc, 2, { z: 1.5, cx: 560, cy: 1250, kids: true }), 18),
  girls: () => blurBgS8('girls', cc => yardS3(cc, 2, { z: 1.5, cx: 640, cy: 1300, items: push => { push(1650, () => kenzaS8(cc, 2, { x: 640, y: 1650, dir: -1, lean: -0.05 })); push(1600, () => yasmineS8(cc, 2, { x: 800, y: 1600, dir: -1 })); } }), 16),
};

// ---------- the group chat « Les filles » on Sara's phone, close. o: z cx cy; bg 'room' | 'yard'; k1 (Kenza's message pops); type (0..1 Sara types), sent (her bubble);
// n (replies: float = pop); del (0..1: her message becomes « Vous avez supprimé ce message »); bk (bracelet glow); hesitate (cursor blinks in the empty field); input (text being typed in the field); shake
const CH8 = { px: 540, py: 1150, pw: 640, ph: 1060 };
function chatS8(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(o.bg === 'yard' ? BG8.yard() : BG8.room(), 0, 0); c.fillStyle = o.bg === 'yard' ? 'rgba(20,18,30,0.2)' : 'rgba(14,10,24,0.35)'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy === undefined ? 1040 : o.cy, ...(o.shake ? shake(T, o.shake, 10) : [0, 0]));
  const { px, py, pw, ph } = CH8; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, px, py, 700, '#8ac8ff', o.bg === 'yard' ? 0.08 : 0.16); c.restore();
  c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.roundRect(px - pw / 2 + 16, py - ph / 2 + 20, pw, ph, 70); c.fill();
  c.fillStyle = '#16181e'; c.beginPath(); c.roundRect(px - pw / 2, py - ph / 2, pw, ph, 70); c.fill();
  const sx = px - pw / 2 + 22, sy = py - ph / 2 + 22, sw = pw - 44, sh = ph - 44; c.save(); c.beginPath(); c.roundRect(sx, sy, sw, sh, 52); c.clip();
  c.fillStyle = '#efe6ee'; c.fillRect(sx, sy, sw, sh);
  c.fillStyle = 'rgba(140,100,130,0.07)'; for (let y = sy; y < sy + sh; y += 60) for (let x = sx + ((y / 60) % 2) * 30; x < sx + sw; x += 60) { c.beginPath(); c.arc(x, y, 8, 0, 6.283); c.fill(); }
  c.fillStyle = '#7a3a6a'; c.fillRect(sx, sy, sw, 150); c.fillStyle = '#f2d8e8'; c.beginPath(); c.arc(sx + 80, sy + 92, 40, 0, 6.283); c.fill();
  c.fillStyle = '#7a3a6a'; c.font = '700 34px Lora'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LF', sx + 80, sy + 94);
  c.textAlign = 'left'; c.fillStyle = '#ffffff'; c.font = '700 38px Lora'; c.fillText('Les filles', sx + 140, sy + 78); c.font = '500 24px Lora'; c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillText('Kenza, Yasmine, Inès, vous', sx + 140, sy + 116);
  c.font = '500 22px Lora'; c.fillStyle = 'rgba(255,255,255,0.6)'; c.textAlign = 'right'; c.fillText(o.bg === 'yard' ? '08:12' : '21:37', sx + sw - 30, sy + 40); c.textAlign = 'left';
  const bub = (x, y, w, h, mine, k) => { c.save(); const p = ease(clamp(k)); c.globalAlpha *= clamp(k * 2); c.translate(mine ? x + w : x, y + h); c.scale(0.6 + 0.4 * p, 0.6 + 0.4 * p); c.translate(mine ? -(x + w) : -x, -(y + h));
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.beginPath(); c.roundRect(x + 3, y + 5, w, h, 26); c.fill(); c.fillStyle = mine ? '#ffd6e2' : '#ffffff'; c.beginPath(); c.roundRect(x, y, w, h, 26); c.fill(); return () => c.restore(); };
  // Kenza's message
  const k1 = o.k1 === undefined ? 1 : o.k1;
  if (k1 > 0) { const y = sy + 168, end = bub(sx + 24, y, 520, 150, false, k1); c.fillStyle = '#3a6ac0'; c.font = '700 26px Lora'; c.fillText('Kenza', sx + 50, y + 34);
    c.fillStyle = '#1e1e26'; c.font = '500 31px Lora'; c.fillText('Maya se la raconte trop depuis', sx + 50, y + 78); c.fillText('qu\'elle est déléguée, non ?', sx + 50, y + 118); end();
    c.font = '500 20px Lora'; c.fillStyle = '#8a8a96'; c.fillText('21:36', sx + 470, y + 140); }
  // Sara's answer (typed in the field, then sent), or deleted
  const msg1 = 'Grave ! Et en plus, elle copie', msg2 = 'tout sur moi.', full = msg1 + ' ' + msg2, ty = clamp(o.type || 0), nT = Math.round(full.length * ty), sent = clamp(o.sent || 0), del = clamp(o.del || 0);
  if (sent > 0) { const y = sy + 336, w = 520, x = sx + sw - 24 - w;
    if (del < 1) { const end = bub(x, y, w, 128, true, sent); c.globalAlpha *= 1 - del; c.fillStyle = '#2a1a22'; c.font = '700 31px Lora'; c.fillText(msg1, x + 26, y + 50); c.fillText(msg2, x + 26, y + 92);
      c.font = '500 20px Lora'; c.fillStyle = '#8a6a7a'; c.fillText('21:37 ✓✓', x + w - 120, y + 116); end(); }
    if (del > 0) { c.save(); c.globalAlpha *= del; c.fillStyle = 'rgba(0,0,0,0.1)'; c.beginPath(); c.roundRect(x + 3, y + 5, w, 92, 26); c.fill(); c.fillStyle = '#f4f0f2'; c.beginPath(); c.roundRect(x, y, w, 92, 26); c.fill();
      c.strokeStyle = '#8a8a96'; c.lineWidth = 3.5; c.beginPath(); c.arc(x + 46, y + 46, 15, 0, 6.283); c.moveTo(x + 36, y + 36); c.lineTo(x + 56, y + 56); c.stroke();
      c.fillStyle = '#6a6a76'; c.font = 'italic 500 28px Lora'; c.fillText('Vous avez supprimé ce message', x + 76, y + 56); c.restore(); } }
  // the replies: laughs, one by one
  const reps = [['Yasmine', '#c0508a', 'MDRRR', 230], ['Kenza', '#3a6ac0', 'Trop vrai hahaha', 360], ['Inès', '#d07a2a', 'ptdr', 200]], n = o.n || 0;
  reps.forEach(([who, col, txt, w], i) => { const k = clamp(n - i); if (k <= 0) return; const y = sy + 484 + i * 92, end = bub(sx + 24, y, w, 82, false, k);
    c.globalAlpha *= 1 - 0.6 * del; c.fillStyle = col; c.font = '700 24px Lora'; c.fillText(who, sx + 48, y + 28); c.fillStyle = '#1e1e26'; c.font = '600 30px Lora'; c.fillText(txt, sx + 48, y + 64); end(); });
  // the input bar: the text being typed, a blinking cursor
  const iy = sy + sh - 112; c.fillStyle = '#f6f0f4'; c.fillRect(sx, iy, sw, 112); c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(sx + 22, iy + 20, sw - 136, 72, 36); c.fill();
  c.fillStyle = '#7a3a6a'; c.beginPath(); c.arc(sx + sw - 60, iy + 56, 36, 0, 6.283); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(sx + sw - 74, iy + 40); c.lineTo(sx + sw - 42, iy + 56); c.lineTo(sx + sw - 74, iy + 72); c.lineTo(sx + sw - 68, iy + 56); c.closePath(); c.fill();
  let field = o.input !== undefined ? o.input : (ty > 0 && sent < 1 ? full.slice(0, nT) : '');
  c.font = '500 28px Lora'; c.fillStyle = '#2a1a22'; let shown = field; while (shown && c.measureText(shown).width > sw - 200) shown = shown.slice(1); c.fillText(shown, sx + 48, iy + 58);
  if (Math.sin((T + 100) * 7) > 0 && (o.hesitate || (ty > 0 && sent < 1) || o.input !== undefined)) { const cx = sx + 50 + c.measureText(shown).width; c.fillStyle = '#7a3a6a'; c.fillRect(cx, iy + 36, 3, 40); }
  if (!field) { c.fillStyle = '#a89aa4'; c.font = 'italic 500 26px Lora'; c.fillText(o.hesitate || o.input !== undefined ? '' : 'Message', sx + 56, iy + 58); }
  c.restore(); c.fillStyle = '#16181e'; c.beginPath(); c.roundRect(px - 70, py - ph / 2 + 30, 140, 30, 15); c.fill(); // camera notch
  // Sara's hand holding the phone: fingers on the left edge, thumb on the right, palm under it, the wrist with the red bracelet, the coral sleeve
  const sk = SARA8.skin, by = py + ph / 2;
  c.fillStyle = SARA8.robe; c.beginPath(); c.moveTo(px - 140, H + 300); c.lineTo(px - 96, by + 150); c.quadraticCurveTo(px + 20, by + 128, px + 130, by + 150); c.lineTo(px + 210, H + 300); c.closePath(); c.fill(); // sleeve
  c.fillStyle = mix(SARA8.robe, '#000000', 0.25); c.beginPath(); c.ellipse(px + 16, by + 148, 116, 22, 0, 0, 6.283); c.fill(); c.strokeStyle = SARA8.trim; c.lineWidth = 6; c.beginPath(); c.ellipse(px + 16, by + 158, 118, 22, 0, 0.1, 3.04); c.stroke();
  c.fillStyle = mix(sk, '#000000', 0.08); c.beginPath(); c.moveTo(px - 100, by + 30); c.lineTo(px + 130, by + 30); c.lineTo(px + 110, by + 150); c.lineTo(px - 80, by + 150); c.closePath(); c.fill(); // wrist
  braidS8(c, px + 15, by + 104, 102, 20, 0, o.bk || 0, 1);
  [0, 1, 2].forEach(i => { const fy = py + 220 + i * 84; c.fillStyle = mix(sk, '#000000', 0.15); c.beginPath(); c.roundRect(px - pw / 2 - 40, fy - 30, 78, 58, 28); c.fill(); c.fillStyle = mix(sk, '#ffffff', 0.25); c.beginPath(); c.ellipse(px - pw / 2 + 22, fy, 12, 16, 0, 0, 6.283); c.fill(); c.strokeStyle = mix(sk, '#000000', 0.4); c.lineWidth = 3; c.beginPath(); c.moveTo(px - pw / 2 - 30, fy + 28); c.lineTo(px - pw / 2 + 30, fy + 28); c.stroke(); });
  c.fillStyle = sk; c.beginPath(); c.ellipse(px + pw / 2 + 4, py + 270, 40, 90, -0.3, 0, 6.283); c.fill();
  c.fillStyle = sk; c.beginPath(); c.ellipse(px + 15, by + 14, 290, 74, -0.04, Math.PI, 0); c.fill(); // the palm under the phone
  c.fillStyle = 'rgba(255,235,210,0.15)'; c.beginPath(); c.ellipse(px - 60, by - 20, 120, 20, 0, 0, 6.283); c.fill();
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(14,10,30,${0.35 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(10,4,8,0)'); v.addColorStop(1, 'rgba(10,4,8,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- close-ups of hands on the blurred yard
// Maya's raised hand, palm out (« Stop »), the bracelet on her wrist. Local frame: palm centre at (0, 0), fingers up, the forearm going down.
function stopHandS8(c, x, y, s, ang, glowK = 0, base = MAYA8) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  const sk = base.skin, skD = mix(sk, '#000000', 0.22), skL = mix(sk, '#ffffff', 0.18);
  const sg = c.createLinearGradient(-120, 0, 120, 0); sg.addColorStop(0, mix(base.robe, '#000000', 0.3)); sg.addColorStop(0.55, base.robe); sg.addColorStop(1, mix(base.robe, '#ffffff', 0.15)); c.fillStyle = sg;
  c.beginPath(); c.moveTo(-86, 300); c.lineTo(96, 300); c.lineTo(150, 1200); c.lineTo(-150, 1200); c.closePath(); c.fill(); // sleeve
  c.fillStyle = mix(base.robe, '#000000', 0.3); c.beginPath(); c.ellipse(5, 300, 92, 20, 0, 0, 6.283); c.fill(); c.strokeStyle = base.trim; c.lineWidth = 6; c.beginPath(); c.ellipse(5, 310, 94, 20, 0, 0.1, 3.04); c.stroke();
  c.fillStyle = skD; c.beginPath(); c.moveTo(-62, 120); c.lineTo(68, 120); c.lineTo(74, 300); c.lineTo(-66, 300); c.closePath(); c.fill(); // forearm / wrist
  braidS8(c, 4, 210, 72, 16, 0, glowK, 1);
  // fingers (palm side), spread a little
  [[-78, 58, 128, -0.16], [-28, 62, 158, -0.05], [24, 60, 150, 0.04], [72, 52, 112, 0.15]].forEach(([fx, w, l, a]) => { c.save(); c.translate(fx, -70); c.rotate(a);
    c.fillStyle = sk; c.beginPath(); c.roundRect(-w / 2, -l, w, l + 30, w / 2); c.fill(); c.strokeStyle = skD; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-w * 0.3, -l * 0.45); c.lineTo(w * 0.3, -l * 0.45); c.moveTo(-w * 0.3, -l * 0.08); c.lineTo(w * 0.3, -l * 0.08); c.stroke();
    c.fillStyle = skL; c.beginPath(); c.ellipse(0, -l + w * 0.42, w * 0.3, w * 0.22, 0, 0, 6.283); c.fill(); c.restore(); });
  c.fillStyle = sk; c.beginPath(); c.moveTo(-104, -74); c.quadraticCurveTo(-112, 60, -64, 130); c.lineTo(70, 130); c.quadraticCurveTo(110, 40, 100, -74); c.quadraticCurveTo(0, -96, -104, -74); c.closePath(); c.fill(); // palm
  c.save(); c.translate(-96, 40); c.rotate(-0.85); c.fillStyle = sk; c.beginPath(); c.roundRect(-30, -128, 60, 150, 30); c.fill(); c.strokeStyle = skD; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-18, -70); c.lineTo(18, -70); c.stroke(); c.restore(); // thumb
  c.strokeStyle = 'rgba(80,40,20,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-70, 0); c.quadraticCurveTo(0, -20, 80, -30); c.moveTo(-60, 40); c.quadraticCurveTo(0, 20, 60, 50); c.moveTo(-40, 110); c.quadraticCurveTo(-60, 40, -20, -60); c.stroke(); // palm lines
  c.fillStyle = 'rgba(255,240,220,0.07)'; c.beginPath(); c.ellipse(20, 20, 60, 50, 0, 0, 6.283); c.fill();
  c.restore(); }
// a fist, back of the hand to the camera, forearm going down. Local frame: knuckles near y = -100, the wrist at y = 120..300
function fistS8(c, x, y, s, ang, base, glowK = 0, thumbSide = 1) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  const sk = base.skin, skD = mix(sk, '#000000', 0.22), skL = mix(sk, '#ffffff', 0.16);
  const sg = c.createLinearGradient(-120, 0, 120, 0); sg.addColorStop(0, mix(base.robe, '#000000', 0.3)); sg.addColorStop(0.55, base.robe); sg.addColorStop(1, mix(base.robe, '#ffffff', 0.15)); c.fillStyle = sg;
  c.beginPath(); c.moveTo(-82, 300); c.lineTo(86, 300); c.lineTo(140, 1300); c.lineTo(-140, 1300); c.closePath(); c.fill();
  c.fillStyle = mix(base.robe, '#000000', 0.3); c.beginPath(); c.ellipse(2, 300, 88, 20, 0, 0, 6.283); c.fill(); c.strokeStyle = base.trim; c.lineWidth = 6; c.beginPath(); c.ellipse(2, 310, 90, 20, 0, 0.1, 3.04); c.stroke();
  c.fillStyle = skD; c.beginPath(); c.moveTo(-60, 100); c.lineTo(64, 100); c.lineTo(70, 300); c.lineTo(-64, 300); c.closePath(); c.fill();
  braidS8(c, 3, 200, 70, 16, 0, glowK, 1);
  c.fillStyle = sk; c.beginPath(); c.roundRect(-86, -118, 172, 236, 48); c.fill(); // back of the hand
  c.fillStyle = skD; [-60, -20, 20, 60].forEach(kx => { c.beginPath(); c.ellipse(kx, -104, 22, 18, 0, 0, 6.283); c.fill(); }); // folded fingers over the top
  c.fillStyle = skL; [-60, -20, 20, 60].forEach(kx => { c.beginPath(); c.ellipse(kx, -82, 15, 9, 0, 0, 6.283); c.fill(); }); // knuckles
  c.strokeStyle = 'rgba(80,40,20,0.25)'; c.lineWidth = 3; [-40, 0, 40].forEach(kx => { c.beginPath(); c.moveTo(kx, -70); c.lineTo(kx * 0.6, 60); c.stroke(); }); // tendons
  c.fillStyle = sk; c.beginPath(); c.ellipse(thumbSide * 86, -10, 26, 70, thumbSide * 0.25, 0, 6.283); c.fill(); c.strokeStyle = skD; c.lineWidth = 2.5; c.stroke(); // the thumb along the side
  c.restore(); }
// the two fists side by side, wrists together, the two bracelets touching. o: z cx cy; k (0..1: they rise and come together); glow; dim; bg ('yard')
function fistsCloseS8(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(BG8.yard(), 0, 0); c.fillStyle = 'rgba(20,16,30,0.2)'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy === undefined ? 960 : o.cy);
  const k = clamp(o.k === undefined ? 1 : o.k), up = (1 - ease(clamp(k * 1.6))) * 900, sep = (1 - ease(clamp(k * 1.6 - 0.6))) * 150, gk = o.glow || 0;
  fistS8(c, 468 - sep, 1080 + up, 1.25, 0.04, SARA8, gk, -1);
  fistS8(c, 612 + sep, 1080 + up, 1.25, -0.04, MAYA8, gk, 1);
  if (gk > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 540, 1330, 380, '#ffb070', 0.35 * gk); glow(c, 540, 1330, 120, '#fff0d0', 0.3 * gk); c.restore(); sparkle(c, T, 540, 1300, 10, 220, SEEDS8 + 9, 0.8 * gk); }
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dim) { c.fillStyle = `rgba(14,10,30,${0.35 * o.dim})`; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.25, W / 2, H * 0.55, H * 0.75); v.addColorStop(0, 'rgba(10,6,8,0)'); v.addColorStop(1, 'rgba(10,6,8,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }
// Maya's raised hand on the blurred yard (Kenza and Yasmine out of focus behind it). o: z; k (the hand rises); glow
function stopCloseS8(c, T, o = {}) { const z = o.z || 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(BG8.girls(), 0, 0); c.fillStyle = 'rgba(20,16,30,0.15)'; c.fillRect(0, 0, W, H); c.restore();
  cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy === undefined ? 960 : o.cy);
  const k = clamp(o.k === undefined ? 1 : o.k); stopHandS8(c, 470, 1060 + (1 - ease(k)) * 900, 1.35, -0.08, o.glow || 0);
  c.setTransform(1, 0, 0, 1, 0, 0);
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.25, W / 2, H * 0.55, H * 0.75); v.addColorStop(0, 'rgba(10,6,8,0)'); v.addColorStop(1, 'rgba(10,6,8,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }

// ---------- the yard: where everybody stands
const POS8 = { sara: { x: -64, y: 1395 }, maya: { x: 250, y: 1700 }, kenza: { x: 580, y: 1650 }, yas: { x: 730, y: 1600 }, saraH: { x: 100, y: 1705 }, mayaH: { x: 376, y: 1700 } };
const PATH8 = (x0, y0, x1, y1, d) => { const L = Math.hypot(x1 - x0, y1 - y0), k = clamp(d / L); return { x: lerp(x0, x1, k), y: lerp(y0, y1, k), done: k >= 1 }; };
// the scene of the defence: Maya facing Kenza and Yasmine, Sara half hidden behind the plane tree. o: maya {}, kenza {}, yas {}, sara {} (false = not drawn)
const defendItemsS8 = (c, T, o = {}) => push => {
  if (o.sara !== false) push(POS8.sara.y, () => saraS8(c, T, NXS(POS8.sara, { dir: 1, bag: '#3a4a7a', light: 0.9 }, o.sara)));
  if (o.yas !== false) push(POS8.yas.y, () => { const b = yasmineS8(c, T, NXS(POS8.yas, { dir: -1, bag: '#7a3a5a' }, o.yas)); if (o.ha) haS3(c, ...headS8(b), o.ha, T + 0.4, 1, 30); });
  if (o.kenza !== false) push(POS8.kenza.y, () => kenzaS8(c, T, NXS(POS8.kenza, { dir: -1, bag: '#2e4a3a' }, o.kenza)));
  if (o.maya !== false) push(POS8.maya.y, () => mayaS8(c, T, NXS(POS8.maya, { dir: 1, bag: '#5a2a3a', bracelet: 0.4 }, o.maya))); };
const HERO8 = { z: 0.98, cx: 290, cy: 1430 };
function heroS8(c, T, o = {}) { yardS3(c, T, NXS(HERO8, { items: defendItemsS8(c, T, NXS({ maya: { armUp: 0.5, bracelet: 0.8 }, kenza: { lean: -0.06 }, yas: { lean: -0.03 } }, o.g || {})) }, o)); }
function hookTextsS8(c, a) { if (a <= 0) return; quoteS4(c, 'ELLE A DIT DU MAL', 'DE SA MEILLEURE AMIE…', a, 260, 84, 74, 1); seriesTagS8(c, a); }
